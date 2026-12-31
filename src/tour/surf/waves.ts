// The shape of each tone's wave and where it sits on the stage. Pure: no React, no DOM.
import { NATIVE_TEMPLATES, contourAt } from '../../voice/scoring/nativeTemplates'
import type { ContourPoint, Tone } from '../../voice/types'
import type { SurfSyllable } from './types'

export interface Wave {
  tone: Tone
  shape: ContourPoint[]
  /** Only the low half of tone 3, inside a word. */
  half: boolean
}

const HALF_THIRD: ContourPoint[] = [{ x: 0, y: 2.5 }, { x: 0.25, y: 1.75 }, { x: 0.5, y: 1.25 }, { x: 0.75, y: 1.02 }, { x: 1, y: 1.05 }]
/** Where a light syllable sits after each tone. */
const LIGHT: Record<Tone, number> = { 1: 2.4, 2: 3, 3: 3.9, 4: 1.7, 5: 2.6 }

function lightShape(after: Tone | undefined): ContourPoint[] {
  const h = after ? LIGHT[after] : 2.8
  return [{ x: 0, y: h - 0.15 }, { x: 0.2, y: h + 0.35 }, { x: 0.42, y: h + 0.48 }, { x: 0.68, y: h + 0.12 }, { x: 1, y: h - 0.55 }]
}

export function shapeOfTone(tone: Tone, after?: Tone, half = false): ContourPoint[] {
  if (tone === 5) return lightShape(after)
  if (tone === 3 && half) return HALF_THIRD
  return NATIVE_TEMPLATES[tone]
}

export function wavesOf(syllables: SurfSyllable[]): Wave[] {
  return syllables.map((s, i) => {
    const next = syllables[i + 1]
    const half = s.tone === 3 && !!next && next.tone !== 3
    return { tone: s.tone, half, shape: shapeOfTone(s.tone, syllables[i - 1]?.tone, half) }
  })
}

export const heightAt = contourAt

export interface Geo {
  w: number
  h: number
  /** Height of the squid. */
  s: number
  left: number
  width: number
  segs: { x0: number; x1: number }[]
  /** How far the foot of a wave sweeps out. */
  flare: number
  top: number
  bottom: number
  cardH: number
  seaH: number
  y: (chao: number) => number
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

export function layout(w: number, h: number, n: number): Geo {
  const count = Math.max(1, n)
  /** A low stage (inside a word page on a small phone): flat cards, smaller squid. */
  const low = h < 330
  const s = Math.round(clamp(Math.min(w * 0.23, h * 0.2), low ? 48 : 54, 136))
  const pad = Math.round(s * 0.62 + 6)
  const max = count === 1 ? clamp(h * 0.9, 300, 540) : Math.min(count * 340, 1040)
  const width = Math.max(120, Math.min(w - pad * 2, max))
  const left = (w - width) / 2
  const gap = count > 1 ? clamp(width * 0.05, 10, 34) : 0
  const segW = (width - gap * (count - 1)) / count
  const segs = Array.from({ length: count }, (_, i) => {
    const x0 = left + i * (segW + gap)
    return { x0, x1: x0 + segW }
  })
  const cardH = low ? (count > 2 ? 44 : 38) : count > 3 || h < 420 ? 54 : h > 560 ? 76 : 62
  const seaH = low ? 9 : h < 420 ? 14 : 22
  const bottom = h - cardH - seaH - (low ? 8 : 14)
  // The squid stands on the line, and the chip with the microphone sits above him.
  const headroom = s * 1.1 + (low ? 32 : 40)
  const avail = Math.max(70, bottom - headroom)
  // Tall waves, but capped: on a tall screen they would turn into towers.
  const chaoH = Math.min(avail, Math.max(240, count === 1 ? Math.min(width * 1.45, 480) : Math.min(segW * 2.6, 400)))
  const top = bottom - chaoH
  return {
    w,
    h,
    s,
    left,
    width,
    segs,
    flare: count > 1 ? Math.min(segW * 0.2, 36) : Math.min(72, width * 0.24),
    top,
    bottom,
    cardH,
    seaH,
    y: (c) => bottom - ((clamp(c, 0.3, 5.7) - 0.5) / 5) * chaoH,
  }
}

const f = (v: number) => Math.round(v * 10) / 10

/** A smooth line through the points (Catmull-Rom). */
export function smooth(p: [number, number][]): string {
  if (!p.length) return ''
  let d = `M${f(p[0][0])} ${f(p[0][1])}`
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i]
    const b = p[i]
    const c = p[i + 1]
    const e = p[i + 2] ?? c
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`
  }
  return d
}

export function points(geo: Geo, i: number, shape: ContourPoint[], n = 16, dy = 0): [number, number][] {
  const { x0, x1 } = geo.segs[i]
  return Array.from({ length: n + 1 }, (_, k) => {
    const u = k / n
    return [x0 + (x1 - x0) * u, geo.y(contourAt(shape, u)) + dy]
  })
}

/** The water under a crest: the wave itself, down to the bottom of the stage. */
export function body(geo: Geo, i: number, shape: ContourPoint[], dy = 0): string {
  const p = points(geo, i, shape, 16, dy)
  const [a, b] = [p[0], p[p.length - 1]]
  const k = geo.flare
  const low = geo.h + 4
  const at = (y: number, u: number) => f(y + (low - y) * u)
  // Concave sides, like a swell rising out of the sea.
  return `${smooth(p)}C${f(b[0] + k * 0.05)} ${at(b[1], 0.4)} ${f(b[0] + k * 0.2)} ${at(b[1], 0.82)} ${f(b[0] + k)} ${f(low)}L${f(a[0] - k)} ${f(low)}C${f(a[0] - k * 0.2)} ${at(a[1], 0.82)} ${f(a[0] - k * 0.05)} ${at(a[1], 0.4)} ${f(a[0])} ${f(a[1])}Z`
}

/** How long a syllable lasts when the learner says it, for placing the squid along the course. */
const SAY_MS = 520
const BETWEEN_MS = 130

/** 0..1 along the course for a voice that began t ms ago. Slows near the end, never turns back. */
export function progress(t: number, n: number): number {
  const u = t / (n * SAY_MS + Math.max(0, n - 1) * BETWEEN_MS)
  const knee = 0.84
  return u < knee ? Math.max(0, u) : knee + (1 - knee) * (1 - Math.exp(-(u - knee) / (1 - knee)))
}
