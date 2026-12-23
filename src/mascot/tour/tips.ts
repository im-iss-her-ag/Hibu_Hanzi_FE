// What the tour remembers on this device, and which tip (if any) is due. Pure: the caller watches the page and
// passes in what it sees. Each tip once in a lifetime, one a day at most.
import type { Screen } from './steps'

export const TOUR_KEY = 'hibu_tour_v1'
/** A brand-new learner gets to look around in peace first. */
export const QUIET_MS = 3 * 60_000
const MOST_SEEN = 200

export type TipId = 'review' | 'homophone' | 'write' | 'sound'

export interface Memory {
  /** Answer to "shall I show you round?". Unset = not asked yet. */
  offer?: 'yes' | 'later'
  /** When this device was first noticed. */
  since: number
  /** Tips already given. */
  tips: Partial<Record<TipId, true>>
  /** Day key of the last tip. */
  lastTip: string
  /** Characters looked at -> how many times. */
  seen: Record<string, number>
  wrote: boolean
  heard: boolean
  compared: boolean
  reviewed: boolean
  /** The last two days that had cards due. */
  dueDays: string[]
}

export type Flag = 'wrote' | 'heard' | 'compared' | 'reviewed'

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

/** Read what was saved. Anything odd (hand-edited, older, blocked storage) falls back to "nothing yet". */
export function recall(raw: string | null, now: number): Memory {
  let o: Record<string, unknown> = {}
  try {
    const v: unknown = JSON.parse(raw ?? '{}')
    if (isObject(v)) o = v
  } catch {
    // start over
  }
  const tips = isObject(o.tips) ? o.tips : {}
  const seen = isObject(o.seen) ? o.seen : {}
  return {
    offer: o.offer === 'yes' || o.offer === 'later' ? o.offer : undefined,
    since: typeof o.since === 'number' && o.since <= now ? o.since : now,
    tips: Object.fromEntries(Object.keys(tips).map((k) => [k, true])),
    lastTip: typeof o.lastTip === 'string' ? o.lastTip : '',
    seen: Object.fromEntries(Object.entries(seen).filter((e): e is [string, number] => typeof e[1] === 'number').slice(0, MOST_SEEN)),
    wrote: o.wrote === true,
    heard: o.heard === true,
    compared: o.compared === true,
    reviewed: o.reviewed === true,
    dueDays: Array.isArray(o.dueDays) ? o.dueDays.filter((d): d is string => typeof d === 'string').slice(-2) : [],
  }
}

export function viewed(m: Memory, hanzi: string): Memory {
  if (!(hanzi in m.seen) && Object.keys(m.seen).length >= MOST_SEEN) return m
  return { ...m, seen: { ...m.seen, [hanzi]: (m.seen[hanzi] ?? 0) + 1 } }
}

/** Note that cards were waiting today. */
export function dueOn(m: Memory, day: string, due: number): Memory {
  if (due <= 0 || m.dueDays.includes(day)) return m
  return { ...m, dueDays: [...m.dueDays, day].slice(-2) }
}

export const given = (m: Memory, id: TipId, day: string): Memory => ({ ...m, tips: { ...m.tips, [id]: true }, lastTip: day })

export interface Now {
  now: number
  day: string
  screen: Screen
  /** The character on the study screen. */
  hanzi: string | null
  /** Cards due right now. */
  due: number
}

export interface Tip {
  id: TipId
  say: string
  target: readonly string[]
}

/** Every tip that is owed here, best first. The caller takes the first whose button is on screen. */
export function owed(m: Memory, at: Now): Tip[] {
  if (m.lastTip === at.day || at.now - m.since < QUIET_MS || at.screen === 'flash') return []
  const out: Tip[] = []
  const add = (id: TipId, say: string, ...target: string[]) => {
    if (!m.tips[id]) out.push({ id, say, target })
  }
  if (!m.reviewed && at.due > 0 && m.dueDays.length >= 2) {
    add('review', `${at.due} thẻ đến hạn mà Ôn tập chưa được mở lần nào.`, '.tabbar [data-tour="tab-review"]', 'button.rv-entry[aria-label^="Ôn tập"]')
  }
  if (at.screen !== 'studio') return out
  const looked = Object.keys(m.seen).length
  const times = at.hanzi ? (m.seen[at.hanzi] ?? 0) : 0
  if (!m.compared && times >= 5) add('homophone', `Chữ này bạn ghé ${times} lần rồi. Nó có anh em cùng âm đấy.`, '.sheet .hp-trigger')
  if (!m.wrote && looked >= 8) add('write', `Ngắm ${looked} chữ mà chưa bấm “Viết” lần nào. Thử chữ này?`, '.sheet .st-segmented button:nth-child(3)')
  if (!m.heard && looked >= 10) add('sound', `${looked} chữ rồi mà loa vẫn im. Nghe thử một tiếng đi.`, '.sheet .st-audio button[aria-label="Phát âm"]')
  return out
}
