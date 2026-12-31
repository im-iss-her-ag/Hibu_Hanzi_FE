/**
 * Where does one syllable end and the next begin? Judged from the sound (gaps, dips in loudness,
 * breaks in the pitch) and from how long syllables usually are. It never asks whether a piece has the
 * WANTED tone: only whether it looks like some tone, so a wrong tone cannot be cut into a right one.
 * Several plausible cuts come back, with weights. Pure.
 */
import type { PitchFrame, SpeakerRange, Tone } from '../types'
import { extractContour } from '../scoring/chao'
import { distances, PTS } from './tones'

export interface Piece {
  /** frame indices, to exclusive */
  from: number
  to: number
  /** Chao values over PTS points; empty when the piece has too little voice */
  y: number[]
  voicedMs: number
}

export interface Split {
  pieces: Piece[]
  weight: number
}

export const SPLIT = {
  cut: 1.2,
  gap: 1.5,
  duration: 1.4,
  fit: 0.9,
  /** splits this much worse than the best are no longer considered */
  margin: 0.9,
  temperature: 0.35,
  keep: 8,
}

const HOP = 20

export function pieceOf(frames: PitchFrame[], from: number, to: number, range: SpeakerRange): Piece {
  const part = frames.slice(from, to)
  const c = extractContour(part, range, { points: PTS })
  let voiced = 0
  for (const f of part) if (f.hz != null) voiced += HOP
  return { from, to, y: c.yWide, voicedMs: voiced }
}

/** How much longer or shorter a syllable tends to be, by tone and place. */
const length = (tone: Tone, inner: boolean) => (tone === 5 ? 0.55 : inner ? (tone === 3 ? 0.85 : 1) : 1.2)

export function splitUtterance(frames: PitchFrame[], tones: Tone[], range: SpeakerRange): Split[] {
  const n = tones.length
  const voiced: number[] = []
  frames.forEach((f, i) => { if (f.hz != null) voiced.push(i) })
  const nv = voiced.length
  if (n === 1) return nv ? [{ pieces: [pieceOf(frames, voiced[0], voiced[nv - 1] + 1, range)], weight: 1 }] : []
  if (nv < n * 3) return []

  const semi = (i: number) => 12 * Math.log2((frames[i].hz as number) / 100)
  const gapAt = (c: number) => Math.max(0, frames[voiced[c]].t - frames[voiced[c - 1]].t - HOP)

  /** 0 = the sound clearly breaks here, 1 = nothing happens here. */
  const cutCost = (c: number): number => {
    const a = voiced[c - 1]
    const b = voiced[c]
    const level = (from: number, to: number, pick: (x: number, y: number) => number) => {
      let v = frames[Math.max(0, from)].level
      for (let i = Math.max(0, from); i <= Math.min(frames.length - 1, to); i++) v = pick(v, frames[i].level)
      return v
    }
    const low = level(a - 1, b + 1, Math.min)
    const side = Math.min(level(a - 9, a, Math.max), level(b, b + 9, Math.max))
    const dip = side > 0 ? Math.max(0, 1 - low / side) : 0
    const jump = Math.abs(semi(b) - semi(a))
    const slope = (i: number, j: number) => (j > i ? (semi(voiced[j]) - semi(voiced[i])) / (j - i) : 0)
    const bend = Math.abs(slope(Math.max(0, c - 4), c - 1) - slope(c, Math.min(nv - 1, c + 3)))
    const evidence = Math.min(1, gapAt(c) / 80) + 0.9 * dip + 0.3 * Math.min(1, jump / 4) + 0.25 * Math.min(1, bend / 1.5)
    return 1 - Math.min(1, evidence)
  }

  // candidate cut points: an even grid plus every silence
  const step = Math.max(1, Math.round(nv / 60))
  const cuts: number[] = []
  for (let c = 1; c < nv; c++) if (c % step === 0 || gapAt(c) >= 40) cuts.push(c)
  const costOfCut = new Map(cuts.map((c) => [c, cutCost(c)]))

  const total = nv * HOP
  const weightSum = tones.reduce((a, t, k) => a + length(t, k < n - 1), 0)
  const cache = new Map<string, { piece: Piece; inside: number; fit: number[] }>()
  /** the piece made of voiced frames a..b-1 */
  const get = (a: number, b: number) => {
    const key = `${a}:${b}`
    let v = cache.get(key)
    if (!v) {
      const piece = pieceOf(frames, voiced[a], voiced[b - 1] + 1, range)
      let inside = 0
      for (let c = a + 1; c < b; c++) { const g = gapAt(c); if (g >= 80) inside += Math.min(1, g / 200) }
      v = { piece, inside, fit: [] }
      cache.set(key, v)
    }
    return v
  }
  const pieceCost = (a: number, b: number, k: number): number => {
    if (b - a < 3) return Infinity
    const v = get(a, b)
    if (!v.piece.y.length) return Infinity
    const inner = k < n - 1
    const share = ((b - a) * HOP) / total
    const expected = length(tones[k], inner) / weightSum
    const dur = Math.log(share / expected) ** 2
    // fit to the closest tone, whichever it is
    const slot = (inner ? 0 : 1) + (tones[k] === 5 ? 2 : 0)
    if (v.fit[slot] == null) {
      const at = { inner, prev: k ? tones[k - 1] : null }
      let best = Infinity
      for (const t of (tones[k] === 5 ? [1, 2, 3, 4, 5] : [1, 2, 3, 4]) as Tone[]) best = Math.min(best, distances(v.piece.y, t, at, [-0.5, 0, 0.5]).reduce((x, y) => Math.min(x, y)))
      v.fit[slot] = best
    }
    return SPLIT.duration * dur + SPLIT.gap * v.inside + SPLIT.fit * Math.min(2, v.fit[slot])
  }

  // k-best dynamic programme: paths[c] = the cheapest ways to have used voiced frames 0..c-1
  interface Path { cost: number; at: number[] }
  let paths = new Map<number, Path[]>([[0, [{ cost: 0, at: [0] }]]])
  const minLeft = 3
  for (let k = 0; k < n; k++) {
    const next = new Map<number, Path[]>()
    const ends = k === n - 1 ? [nv] : cuts.filter((c) => c <= nv - (n - 1 - k) * minLeft)
    for (const b of ends) {
      const found: Path[] = []
      for (const [a, list] of paths) {
        if (b - a < 3) continue
        const cost = pieceCost(a, b, k)
        if (!Number.isFinite(cost)) continue
        const cut = k === n - 1 ? 0 : SPLIT.cut * (costOfCut.get(b) as number)
        for (const p of list) found.push({ cost: p.cost + cost + cut, at: [...p.at, b] })
      }
      if (!found.length) continue
      found.sort((x, y) => x.cost - y.cost)
      next.set(b, found.slice(0, SPLIT.keep * 3))
    }
    paths = next
  }
  const all = paths.get(nv) ?? []
  if (!all.length) return []

  const chosen: Path[] = []
  for (const p of all) {
    if (p.cost > all[0].cost + SPLIT.margin) break
    if (chosen.some((q) => q.at.every((c, i) => Math.abs(c - p.at[i]) < 3))) continue
    chosen.push(p)
    if (chosen.length >= SPLIT.keep) break
  }
  const weights = chosen.map((p) => Math.exp(-(p.cost - chosen[0].cost) / SPLIT.temperature))
  const sum = weights.reduce((a, b) => a + b, 0)
  return chosen.map((p, i) => ({
    pieces: p.at.slice(1).map((b, k) => get(p.at[k], b).piece),
    weight: weights[i] / sum,
  }))
}
