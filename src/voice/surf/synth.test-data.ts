/** Made-up voices for the tests: Chao shapes → pitch frames, 50 per second. */
import type { PitchFrame, SpeakerRange } from '../types'
import { chaoToHz } from '../scoring/chao'

export const RANGE: SpeakerRange = { lowHz: 120, highHz: 280, source: 'calibrated' }

export type Part = { knots: [number, number][]; ms: number; level?: number } | { gap: number }

export const TONE: Record<string, [number, number][]> = {
  t1: [[0, 5], [1, 5]],
  t2: [[0, 3], [0.3, 2.8], [1, 5]],
  t3: [[0, 2.2], [0.5, 1], [1, 3.5]],
  half3: [[0, 2.3], [1, 1]],
  t4: [[0, 5], [1, 1.2]],
}

export function say(parts: Part[], range: SpeakerRange = RANGE): PitchFrame[] {
  const out: PitchFrame[] = []
  let t = 0
  for (const part of parts) {
    if ('gap' in part) {
      for (let i = 0; i < part.gap / 20; i++, t += 20) out.push({ t, hz: null, clarity: 0.1, level: 0.003 })
      continue
    }
    const n = Math.round(part.ms / 20)
    for (let i = 0; i < n; i++, t += 20) {
      const x = i / (n - 1)
      const k = part.knots
      let j = 0
      while (j < k.length - 2 && k[j + 1][0] < x) j++
      const y = k[j][1] + ((k[j + 1][1] - k[j][1]) * (x - k[j][0])) / (k[j + 1][0] - k[j][0])
      // a syllable swells and fades a little
      const level = (part.level ?? 0.12) * (0.7 + 0.3 * Math.sin(Math.PI * x))
      out.push({ t, hz: chaoToHz(y, range), clarity: 0.93, level })
    }
  }
  return out
}
