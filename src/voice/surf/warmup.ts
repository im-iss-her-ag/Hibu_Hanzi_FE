/** The shortest warm-up that still places a voice: what to say and the range it gives. Pure. */
import type { PitchFrame, SpeakerRange } from '../types'
import { extractContour } from '../scoring/chao'
import { percentile } from '../engine/range'

export const WARMUP = ['mā', 'mǎ']

const REF: SpeakerRange = { lowHz: 100, highHz: 400, source: 'default' }
const median = (a: number[]) => percentile([...a].sort((x, y) => x - y), 0.5)

/** mā gives the top of the voice, mǎ the bottom. Null when they cannot be read. */
export function rangeFromWarmup(utterances: PitchFrame[][]): SpeakerRange | null {
  if (utterances.length < 2) return null
  const [high, low] = utterances.map((u) => extractContour(u, REF, { points: 32 }).semis)
  if (high.length < 8 || low.length < 8) return null
  const top = median(high)
  let bottom = Math.min(...low)
  let span = top - bottom
  // a voice that barely moved still gets a usable scale
  if (!(span >= 7)) span = 7
  if (span > 24) span = 24
  bottom = top - span
  const toHz = (x: number) => Math.round(REF.lowHz * Math.pow(2, x / 12))
  return { lowHz: toHz(bottom), highHz: toHz(top), source: 'calibrated' }
}
