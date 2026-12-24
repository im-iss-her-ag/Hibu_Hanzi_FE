// What a persona wants to do about a moment (bible, section 6). Pure; the random source is passed in.
import type { Dna } from './types'

export type Intent = 'khen' | 'do' | 'day' | 'gheo' | 'tro' | 'giuc' | 'than' | 'im'

export interface Situation {
  /** Local hour 0..23. */
  hour: number
  /** The learner has just got something wrong. */
  struggling?: boolean
  /** A question is waiting for an answer. */
  asking?: boolean
  /** Back after days away. */
  back?: boolean
}

export function intentScores([v, n, u, t, k, l]: Dna): Record<Intent, number> {
  return {
    khen: v + t,
    do: t + (6 - u),
    day: k + t,
    gheo: u + (6 - t),
    tro: l + n,
    giuc: n + k,
    than: 6 - v + (6 - u),
    im: 6 - n + k,
  }
}

/** The filters that stand above the scores. */
export function allowed(intent: Intent, s: Situation): boolean {
  if (s.asking) return intent === 'im'
  if (s.struggling && (intent === 'gheo' || intent === 'giuc')) return false
  if (intent === 'giuc' && (s.hour >= 23 || s.hour < 5)) return false
  return !(intent === 'than' && s.back)
}

/** One of the two highest that fit, never the one just used (unless nothing else fits). */
export function chooseIntent(dna: Dna, s: Situation, last: Intent | null, random: () => number): Intent {
  const scores = intentScores(dna)
  const fit = (Object.keys(scores) as Intent[]).filter((i) => allowed(i, s))
  const fresh = fit.filter((i) => i !== last)
  const top = (fresh.length ? fresh : fit).sort((a, b) => scores[b] - scores[a]).slice(0, 2)
  return top[Math.floor(random() * top.length)] ?? 'im'
}

/** Which half of a moment's lines suits it: the gentle first half, or the livelier second. */
export const warm = (intent: Intent): boolean => intent === 'khen' || intent === 'do' || intent === 'day'
