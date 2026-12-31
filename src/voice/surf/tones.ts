/** What each tone looks like, alone or inside a word, and how far a contour is from it. Pure. */
import type { Tone } from '../types'

export const PTS = 16

export interface Place {
  /** another syllable follows */
  inner: boolean
  /** tone of the syllable before, if any */
  prev: Tone | null
}

type Knots = [number, number][]
const line = (a: number, b: number): Knots => [[0, a], [1, b]]

// Chao [x, y] knots. Several realizations each; a syllable only has to match one.
const FINAL: Record<1 | 2 | 3 | 4, Knots[]> = {
  1: [line(5, 5), line(4.4, 4.4), line(3.9, 3.9)],
  2: [line(3, 5), [[0, 3], [0.3, 2.7], [1, 5]], [[0, 2.5], [0.35, 2.3], [1, 4.5]], line(2.3, 3.8)],
  3: [
    [[0, 2], [0.5, 1], [1, 4]],
    [[0, 2.2], [0.6, 1], [1, 2.5]],
    [[0, 2.5], [0.7, 1], [1, 1.5]],
    [[0, 2.2], [0.55, 1], [1, 3.2]],
  ],
  4: [line(5, 1), line(5, 2), [[0, 5], [0.2, 5], [1, 1.5]]],
}
// Inside a word: third tone stays low ("half third"), fourth stops higher, second rises less.
const INNER: Record<1 | 2 | 3 | 4, Knots[]> = {
  1: [line(5, 5), line(4.4, 4.4), line(3.9, 3.9)],
  2: [line(3, 5), [[0, 3], [0.4, 2.8], [1, 4.5]], line(2.5, 4), line(2.2, 3.5)],
  3: [line(2.4, 1), [[0, 2.2], [0.5, 1], [1, 1.2]], line(1.5, 1.2), [[0, 2.4], [0.6, 1], [1, 1.8]]],
  4: [line(5, 2), line(5, 3), [[0, 5], [0.3, 5], [1, 2.5]], line(5, 1), line(4.4, 2.5)],
}
// A neutral syllable takes its height from the one before.
const NEUTRAL: Record<Tone, Knots[]> = {
  1: [line(3.5, 2), line(2.5, 2)],
  2: [line(3.7, 2.8), line(3, 3)],
  3: [line(2.5, 3.6), line(3.5, 3.5)],
  4: [line(2, 1), line(2.8, 1.5)],
  5: [line(2.5, 2)],
}

function sample(k: Knots): number[] {
  return Array.from({ length: PTS }, (_, i) => {
    const x = i / (PTS - 1)
    let j = 0
    while (j < k.length - 2 && k[j + 1][0] < x) j++
    const [x0, y0] = k[j]
    const [x1, y1] = k[j + 1]
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0 || 1)
  })
}
const sampled = (o: Record<number, Knots[]>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.map(sample)])) as Record<number, number[][]>
const T_FINAL = sampled(FINAL)
const T_INNER = sampled(INNER)
const T_NEUTRAL = sampled(NEUTRAL)

export function templates(tone: Tone, at: Place): number[][] {
  if (tone === 5) return T_NEUTRAL[at.prev ?? 5]
  return (at.inner ? T_INNER : T_FINAL)[tone]
}

/** Weight of the height mismatch against the shape mismatch. */
export const FIT = { level: 0.35 }

/**
 * RMS distance in Chao to the closest realization, the voice moved by `offsets` (how wrong the
 * assumed range may be). Returns one distance per offset.
 */
export function distances(y: number[], tone: Tone, at: Place, offsets: number[]): number[] {
  const out = offsets.map(() => Infinity)
  for (const t of templates(tone, at)) {
    let md = 0
    for (let i = 0; i < PTS; i++) md += y[i] - t[i]
    md /= PTS
    let e = 0
    for (let i = 0; i < PTS; i++) e += (y[i] - t[i] - md) ** 2
    const shape = e / PTS
    for (let k = 0; k < offsets.length; k++) {
      const d = Math.sqrt(shape + FIT.level * (md - offsets[k]) ** 2)
      if (d < out[k]) out[k] = d
    }
  }
  return out
}
