// Who can be met, worked out from the lessons alone. This wave has only Thanh personas: learn every character of the
// word it was born from. Pure; loaded with the book, never with the first screen.
import type { LearnData } from '../../learn/srs'
import type { CastSave } from './duty'
import { READY, ROSTER } from './roster'

type Learnt = Pick<LearnData, 'cards' | 'known'>
export interface Candidate { id: number; hanzi: string }
/** Everybody who can be met so far, with what they were born from. */
export const PEOPLE: readonly Candidate[] = READY.map((id) => ({ id, hanzi: ROSTER[id - 1].hanzi }))
export type Unlock = Candidate & (
  | { state: 'met' }
  | { state: 'ready' }
  /** `missing`: the characters still to learn, in the order they are written. */
  | { state: 'locked'; missing: string[] }
)

/** Each character once, in the order written: 奶奶 is learnt and written as 奶. */
export const charsOf = (hanzi: string): string[] => [...new Set(Array.from(hanzi))]

/** "Learned" as Hôm nay counts it: reviewed or introduced at least once, or marked known. */
export const isLearned = (h: string, d: Learnt): boolean => (d.cards[h]?.reps ?? 0) > 0 || Object.hasOwn(d.known, h)

/** Once met they stay met, whatever happens to the lessons. */
export function unlocks(learn: Learnt, cast: Pick<CastSave, 'met'>, people: readonly Candidate[]): Unlock[] {
  return people.map(({ id, hanzi }) => {
    if (cast.met[id]) return { id, hanzi, state: 'met' }
    const missing = charsOf(hanzi).filter((h) => !isLearned(h, learn))
    return missing.length ? { id, hanzi, state: 'locked', missing } : { id, hanzi, state: 'ready' }
  })
}

/** Whether one of the characters of `hanzi` was learnt for the first time at or after `since`. */
export const learnedSince = (hanzi: string, learn: Learnt, since: number): boolean =>
  charsOf(hanzi).some((h) => isLearned(h, learn) && Math.max(learn.cards[h]?.added ?? 0, learn.known[h] ?? 0) >= since)
