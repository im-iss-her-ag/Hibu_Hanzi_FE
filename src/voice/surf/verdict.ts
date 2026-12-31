/**
 * One try → a level and one sentence. Every syllable is compared with all the tones, not only the
 * wanted one. A false "try again" costs more than a kind "close", so doubt goes to "near", and what
 * cannot be heard is "unheard", never wrong. Pure.
 */
import type { SurfResult, SurfSyllable, SyllableResult, Verdict } from '../../tour/surf/types'
import type { PitchFrame, SpeakerRange, Tone } from '../types'
import { distances, PTS } from './tones'
import { splitUtterance, type Split } from './split'
import { tipFor, unheardTip } from './tips'
import { place, waveFor } from './place'

export interface Heard {
  range: SpeakerRange
  /** loudness of the background between tries, 0..1 */
  noise?: number
}

export const RULES = {
  /** how quickly the likeness to a tone fades with distance (Chao) */
  sigma: 0.45,
  /** how far off the assumed voice range may be (Chao), measured or guessed */
  offsetMeasured: 0.8,
  offsetGuessed: 1.4,
  good: { p: 0.42, d: 0.85 },
  /** too little voice in a syllable is never proof of a mistake */
  again: { p: 0.12, margin: 0.3, other: 1.1, far: 1.7, ms: 160 },
  /**
   * A word is never told "again": on real speakers 2 of 12 correct words were (luot-thanh-cham.md).
   * The line and the tip still say what to mend. Turn on once measured on enough learners.
   */
  againInWords: false,
  neutral: { short: 0.72, p: 0.55, fairly: 1, fairlyP: 0.3, long: 1.35 },
}

export interface ToneReading {
  /** likeness of each tone, sums to 1 (index 1..5) */
  p: number[]
  /** distance to each tone (index 1..5) */
  d: number[]
}

export interface Reading {
  tones: ToneReading[]
  /** contour of each syllable in the likeliest cut */
  contours: number[][]
  /** length of each syllable against the mean of the others, 1 = same */
  ratio: number[]
  /** voiced time of each syllable */
  ms: number[]
  /** how far the voice sits from the assumed range */
  offset: number
}

const offsetsFor = (sigma: number) => {
  const out: number[] = []
  for (let o = -2 * sigma; o <= 2 * sigma + 1e-9; o += sigma / 3) out.push(o)
  return out
}

/** How much each syllable sounds like each tone, over all plausible cuts. */
export function read(splits: Split[], tones: Tone[], measured: boolean): Reading {
  const n = tones.length
  const sigmaO = measured ? RULES.offsetMeasured : RULES.offsetGuessed
  const offsets = offsetsFor(sigmaO)
  const out: ToneReading[] = tones.map(() => ({ p: [0, 0, 0, 0, 0, 0], d: [0, 0, 0, 0, 0, 0] }))
  const ratio = tones.map(() => 0)
  const ms = tones.map(() => 0)
  let offset = 0
  splits.forEach((split) => {
    const dur = split.pieces.map((x) => x.voicedMs)
    const rel = dur.map((v) => (n > 1 ? v / Math.max(1, (dur.reduce((a, b) => a + b, 0) - v) / (n - 1)) : 1))
    const dist = split.pieces.map((piece, k) => {
      const at = { inner: k < n - 1, prev: k ? tones[k - 1] : null }
      const list = (tones[k] === 5 ? [1, 2, 3, 4, 5] : [1, 2, 3, 4]) as Tone[]
      return list.map((t) => {
        let d = piece.y.length === PTS ? distances(piece.y, t, at, offsets) : offsets.map(() => 2)
        // a neutral syllable is short; a long one is some full tone
        if (t === 5) d = d.map((v) => v + Math.max(0, rel[k] - 0.85) * 1.6)
        else if (tones[k] === 5) d = d.map((v) => v + Math.max(0, 0.85 - rel[k]) * 0.8)
        return { t, d }
      })
    })
    const like = dist.map((per) => per.map((x) => ({ ...x, l: x.d.map((v) => Math.exp(-(v * v) / (2 * RULES.sigma ** 2)) + 1e-9) })))
    const totals = like.map((per) => offsets.map((_, o) => per.reduce((a, x) => a + x.l[o], 0)))
    // one shift for the whole word: the same voice said every syllable
    const w = offsets.map((v, o) => Math.exp(-(v * v) / (2 * sigmaO ** 2)) * totals.reduce((a, t) => a * t[o], 1))
    const sum = w.reduce((a, b) => a + b, 0)
    const post = w.map((v) => v / sum)
    offsets.forEach((v, o) => (offset += split.weight * post[o] * v))
    like.forEach((per, k) => {
      ratio[k] += split.weight * rel[k]
      ms[k] += split.weight * dur[k]
      for (const x of per) {
        offsets.forEach((_, o) => {
          out[k].p[x.t] += split.weight * post[o] * (x.l[o] / totals[k][o])
          out[k].d[x.t] += split.weight * post[o] * x.d[o]
        })
      }
    })
  })
  return { tones: out, contours: splits[0].pieces.map((p) => p.y), ratio, ms, offset }
}

const FULL = [1, 2, 3, 4] as const

export function decide(r: ToneReading, want: Tone, alt: Tone | null, ratio: number): { verdict: Verdict; detected: Tone } {
  const all = (want === 5 ? [1, 2, 3, 4, 5] : FULL) as readonly Tone[]
  const detected = all.reduce((a, b) => (r.p[b] > r.p[a] ? b : a))
  const ok = alt ? [want, alt] : [want]
  const p = ok.reduce((a, t) => a + r.p[t], 0)
  const d = Math.min(...ok.map((t) => r.d[t]))
  const others = all.filter((t) => !ok.includes(t))
  const other = others.reduce((a, b) => (r.p[b] > r.p[a] ? b : a))
  if (want === 5) {
    // short and light is what counts; it is only wrong when held long like a full tone
    const n = RULES.neutral
    if (ratio <= n.short || p >= n.p || (ratio <= n.fairly && p >= n.fairlyP)) return { verdict: 'good', detected: 5 }
    if (ratio > n.long && p < 0.08 && r.d[other] <= 0.6) return { verdict: 'again', detected }
    return { verdict: 'near', detected }
  }
  // detected may be the accepted second reading: the screen draws that wave then
  if (p >= RULES.good.p && d <= RULES.good.d) return { verdict: 'good', detected: alt && r.p[alt] > r.p[want] ? alt : want }
  const clear = p <= RULES.again.p && r.d[other] <= RULES.again.other && d - r.d[other] >= RULES.again.margin
  const far = p <= RULES.again.p * 2 && d >= RULES.again.far
  return { verdict: clear || far ? 'again' : 'near', detected }
}

/** Voiced stretches separated by at least `gap` ms. */
function stretches(frames: PitchFrame[], gap: number): number[] {
  const out: number[] = []
  let last = -Infinity
  for (const f of frames) {
    if (f.hz == null) continue
    if (f.t - last > gap) out.push(0)
    out[out.length - 1] += 20
    last = f.t
  }
  return out
}

export type Unheard = 'quiet' | 'noisy' | 'short' | 'count' | 'long'

/** Reasons not to judge at all. */
export function notHeard(frames: PitchFrame[], n: number, noise = 0): Unheard | null {
  const voiced = frames.filter((f) => f.hz != null)
  const ms = voiced.length * 20
  if (ms < 120) return 'short'
  const level = voiced.map((f) => f.level).sort((a, b) => a - b)[voiced.length >> 1]
  if (level < 0.006) return 'quiet'
  if (noise > 0.004 && level < noise * 2.2) return 'noisy'
  const clarity = voiced.reduce((a, f) => a + f.clarity, 0) / voiced.length
  if (clarity < 0.65) return 'noisy'
  if (ms > n * 900 + 500) return 'long'
  const parts = stretches(frames, 280).filter((x) => x >= 100)
  if (n === 1 && parts.length > 1 && parts.filter((x) => x >= 160).length > 1) return 'count'
  if (n > 1 && ms < n * 80) return 'short'
  if (n > 1 && parts.length > n + 1) return 'count'
  return null
}

const RANK: Verdict[] = ['good', 'near', 'again', 'unheard']

/** Middle of this try against middle of the measured range, in octaves. */
const FAR_VOICE = 0.65

/** Without a measured range, this try is its own yardstick: an octave around its middle pitch. */
function around(frames: PitchFrame[]): SpeakerRange {
  const hz = frames.flatMap((f) => (f.hz != null ? [f.hz] : [])).sort((a, b) => a - b)
  const mid = hz[hz.length >> 1]
  return { lowHz: mid / Math.SQRT2, highHz: mid * Math.SQRT2, source: 'default' }
}

export function judge(frames: PitchFrame[], syllables: SurfSyllable[], heard: Heard): SurfResult {
  const tones = syllables.map((s) => s.tone)
  const fail = (why: Unheard): SurfResult => ({
    verdict: 'unheard',
    syllables: syllables.map((): SyllableResult => ({ verdict: 'unheard', detected: null, contour: [] })),
    tip: unheardTip(why, syllables),
  })
  if (!syllables.length) return fail('short')
  const why = notHeard(frames, tones.length, heard.noise)
  if (why) return fail(why)
  // A range picked up in passing may be lopsided; only the warm-up is trusted, and not when this voice
  // is nowhere near it (someone else took the phone).
  const own = around(frames)
  const octaves = Math.abs(Math.log2(Math.sqrt((own.lowHz * own.highHz) / (heard.range.lowHz * heard.range.highHz))))
  const measured = heard.range.source === 'calibrated' && octaves < FAR_VOICE
  const range = measured ? heard.range : own
  const splits = splitUtterance(frames, tones, range)
  if (!splits.length || splits[0].pieces.some((p) => !p.y.length)) return fail(tones.length > 1 ? 'count' : 'short')
  const reading = read(splits, tones, measured)
  const decided = syllables.map((s, k) => {
    const x = decide(reading.tones[k], s.tone, s.alt, reading.ratio[k])
    const soft = (s.tone !== 5 && reading.ms[k] < RULES.again.ms) || (syllables.length > 1 && !RULES.againInWords)
    return x.verdict === 'again' && soft ? { ...x, verdict: 'near' as const } : x
  })

  // the line handed to the screen is moved by the slack the judging allowed, so picture and words agree
  const waves = syllables.map((_, k) => waveFor(syllables, k, decided[k].detected))
  const placed = place(reading.contours, waves, decided.map((x) => x.verdict), syllables.map((s) => s.tone), reading.offset, measured)
  const results: SyllableResult[] = decided.map((x, k) => ({
    verdict: placed.verdicts[k],
    detected: x.detected,
    contour: placed.shown[k].map((y, i) => ({ x: i / (PTS - 1), y })),
  }))
  const verdict = results.reduce<Verdict>((a, r) => (RANK.indexOf(r.verdict) > RANK.indexOf(a) ? r.verdict : a), 'good')
  // mend first: the first of the worst
  const worst = results.findIndex((r) => r.verdict === verdict)
  return { verdict, syllables: results, tip: tipFor(syllables, results, waves, worst, verdict) }
}
