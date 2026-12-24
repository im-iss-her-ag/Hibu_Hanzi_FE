// What a persona keeps count of on the screens that have room for it: hello once a day, how often it may show off,
// the days spent together. Loaded with those screens, never in the first load.
import { dayKey } from '../../learn/srs'
import { onMuc } from '../bus'
import { countDay, getCast } from '../cast/duty'
import { keep, memory } from './actor'

export { choose, decide, remember, speak } from './actor'

const HOUR_MS = 3_600_000
const OWN_PER_HOUR = 2
const TRICK_GAP_MS = 5 * 60_000

/** Already greeted today, or met today: the meeting was the greeting. */
export function greeted(id: number): boolean {
  const today = dayKey()
  const met = getCast().met[id]
  return memory.greeted[id] === today || (!!met && dayKey(met) === today)
}
export const greet = (id: number): void => keep({ greeted: { ...memory.greeted, [id]: dayKey() } })

/** The face nobody else makes is worth something because it is rare. true = now is one of those times. */
export function takeOwnFace(now = Date.now()): boolean {
  const own = memory.own.filter((t) => now - t < HOUR_MS)
  if (own.length >= OWN_PER_HOUR) return false
  keep({ own: [...own, now] })
  return true
}
export const trickRested = (now = Date.now()): boolean => now - memory.trick >= TRICK_GAP_MS
export const tricked = (now = Date.now()): void => keep({ trick: now })

// ---------- days together ----------

// Once for the whole visit: something real was done with this one on the seat. A session counts for itself
// (SessionMuc). With the Mực switch off none of the screens that load this file are up.
onMuc((e) => {
  if (e.type === 'answer' || e.type === 'learned') countDay(dayKey())
})
