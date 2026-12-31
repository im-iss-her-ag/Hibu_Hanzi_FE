/**
 * Where the learner's line is drawn against the sample wave. Judging forgives some height (a voice
 * is never exactly the warm-up's), so the line is moved by the same slack; otherwise "Chuẩn rồi"
 * could sit a whole step off its wave, or a mistake named in the sentence could not be seen. Pure.
 */
import type { SurfSyllable, Verdict } from '../../tour/surf/types'
// the very shapes the sea draws: one source, so the two cannot drift apart
import { shapeOfTone, wavesOf } from '../../tour/surf/waves'
import { contourAt } from '../scoring/nativeTemplates'
import type { Tone } from '../types'
import { PTS } from './tones'

/** A gap the eye reads as "off the wave" (the screen puts its arrow from here). */
export const VISIBLE = 0.75
/** How far a measured voice is moved when no syllable was right. */
const SLACK = 0.4

/** The sample wave of syllable k, sampled like a contour. */
export function waveFor(syllables: SurfSyllable[], k: number, detected: Tone | null): number[] {
  const alt = syllables[k].alt
  const shape = alt && detected === alt ? shapeOfTone(alt) : wavesOf(syllables)[k].shape
  return Array.from({ length: PTS }, (_, i) => contourAt(shape, i / (PTS - 1)))
}

const clamp = (v: number) => Math.min(5.5, Math.max(0.5, v))

/** Largest gap, ignoring the very edges of the syllable. */
export function gapOf(line: number[], wave: number[]): number {
  let out = 0
  for (let i = 1; i < PTS - 1; i++) out = Math.max(out, Math.abs(line[i] - wave[i]))
  return out
}

/** The move that brings a line closest to its wave. */
function fit(y: number[], wave: number[]): number {
  let low = Infinity
  let high = -Infinity
  for (let i = 1; i < PTS - 1; i++) {
    low = Math.min(low, y[i] - wave[i])
    high = Math.max(high, y[i] - wave[i])
  }
  return (low + high) / 2
}

export function place(
  contours: number[][],
  waves: number[][],
  verdicts: Verdict[],
  tones: Tone[],
  offset: number,
  measured: boolean,
): { shown: number[][]; verdicts: Verdict[] } {
  const fits = contours.map((y, k) => fit(y, waves[k]))
  const good = fits.filter((_, k) => verdicts[k] === 'good')
  // One move for the word, taken from what was right, so what was wrong stays wrong on screen. With
  // nothing right to lean on, the judged slack is only a guess that flatters the mistake: a measured
  // voice keeps nearly its true height.
  const common = good.length
    ? good.reduce((a, b) => a + b, 0) / good.length
    : measured ? Math.min(SLACK, Math.max(-SLACK, offset)) : offset
  const out: Verdict[] = [...verdicts]
  const shown = contours.map((y, k) => {
    const moved = (by: number) => y.map((v) => clamp(v - by))
    if (verdicts[k] === 'good') return moved(fits[k])
    let line = moved(common)
    // a neutral syllable is wrong by its length, which a line cannot show
    if (verdicts[k] === 'again' && tones[k] !== 5 && gapOf(line, waves[k]) < VISIBLE) {
      // the mistake is one of height: show the true height, or admit that it is close
      if (measured && gapOf(moved(0), waves[k]) >= VISIBLE) line = moved(0)
      else out[k] = 'near'
    }
    return line
  })
  return { shown, verdicts: out }
}
