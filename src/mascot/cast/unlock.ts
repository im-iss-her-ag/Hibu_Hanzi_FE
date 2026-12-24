// Who can be met. Always by learning, never by paying, by luck or by coming every day (docs/vu-tru-muc.md, section 11):
//   Thanh: learn every character of the word it was born from.
//   Đạm:   and still know them after a week.
//   Trọng: and one more real thing, each its own.
// Pure; loaded with the book, never with the first screen.
import type { LearnData, SrsCard } from '../../learn/srs'
import type { Deeds } from './deeds'
import type { CastSave } from './duty'
import { READY, ROSTER } from './roster'
import { realmOf, type Tier } from './types'

type Learnt = Pick<LearnData, 'cards' | 'known' | 'revlog'>
export interface Candidate { id: number; hanzi: string; tier: Tier }
/** Everybody who can be met so far, with what they were born from. */
export const PEOPLE: readonly Candidate[] = READY.map((id) => ({ id, hanzi: ROSTER[id - 1].hanzi, tier: ROSTER[id - 1].tier }))

/** Everything a condition may look at. */
export interface Life {
  learn: Learnt
  cast: Pick<CastSave, 'met'>
  deeds: Deeds
  /** A Flashcard phase was passed. */
  passed: boolean
  /** Days on which the daily goal was met. */
  goals: number
  /** Words the learner can read by now. */
  words: number
  now: number
}
/** How far along: `have` of `of`, in the words of `text`. */
export interface Need { text: string; have: number; of: number }
export type Unlock = Candidate & (
  | { state: 'met' }
  | { state: 'ready' }
  /** `missing`: the characters still to learn, in the order they are written; `need`: what is asked besides. */
  | { state: 'locked'; missing: string[]; need?: Need }
)

/** Each character once, in the order written: 奶奶 is learnt and written as 奶. */
export const charsOf = (hanzi: string): string[] => [...new Set(Array.from(hanzi))]

/** "Learned" as Hôm nay counts it: reviewed or introduced at least once, or marked known. */
export const isLearned = (h: string, d: Pick<Learnt, 'cards' | 'known'>): boolean => (d.cards[h]?.reps ?? 0) > 0 || Object.hasOwn(d.known, h)

// ---------- Đạm: still there after a week ----------

const DAY = 86_400_000
export const KEEP_DAYS = 7
const isOne = (h: string) => Array.from(h).length === 1

/** Remembered at least a week after it was first learnt. A long interval says so too when the log no longer does. */
const kept = (h: string, d: Learnt): boolean => {
  if (Object.hasOwn(d.known, h)) return true
  const c = d.cards[h]
  return !!c && ((c.reps > 0 && c.interval >= 14) || d.revlog.some((e) => e.h === h && e.g === 2 && e.t - c.added >= KEEP_DAYS * DAY))
}

// ---------- Trọng: one thing each ----------

/** Characters with the rain or the ice radical, among those the app teaches first. */
const COLD = '雨雪雷雾露霞霜零需震霸霉霍雹冰冬冷冻净准决况凉凝冲减凑凌冶'

const learnt = (d: Learnt): string[] => [...new Set([...Object.keys(d.cards), ...Object.keys(d.known)])].filter((h) => isOne(h) && isLearned(h, d))
/** Some character was forgotten at least this many times, and the last time it was remembered. */
function comeback(d: Learnt, least: number): boolean {
  const last = new Map(d.revlog.map((e) => [e.h, e.g]))
  return Object.entries(d.cards).some(([h, c]: [string, SrsCard]) => isOne(h) && c.lapses >= least && last.get(h) === 2)
}
function recovered(d: Learnt): number {
  const fell = new Set<string>()
  const rose = new Set<string>()
  for (const e of d.revlog) {
    if (!isOne(e.h)) continue
    if (e.g === 1) fell.add(e.h)
    else if (fell.has(e.h)) rose.add(e.h)
  }
  return rose.size
}
const sum = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0)
const once = (yes: boolean) => (yes ? 1 : 0)

/** id → [what to do, how far along, out of how much]. The text follows "để gặp". */
const EXTRA: Record<number, [text: string, have: (l: Life) => number, of: number]> = {
  7: ['Nhớ lại một chữ từng quên 3 lần', (l) => once(comeback(l.learn, 3)), 1],
  8: ['Tự tay viết xong 10 chữ', (l) => l.deeds.write.length, 10],
  17: ['Có 20 từ đọc được', (l) => l.words, 20],
  18: ['Mở ô “Đồng âm” của 10 chữ', (l) => l.deeds.homo.length, 10],
  27: ['Ôn hết thẻ đến hạn trong 5 ngày bất kỳ', (l) => l.deeds.clear.length, 5],
  28: ['Học xong trước 20 giờ trong 3 ngày bất kỳ', (l) => l.deeds.early.length, 3],
  37: ['Tự tay viết xong 20 chữ, có cả chữ 符', (l) => Math.min(l.deeds.write.length, l.deeds.write.includes('符') ? 20 : 19), 20],
  38: ['Đạt từ 80% một chặng Flashcard', (l) => once(l.passed), 1],
  47: ['Nhớ lại 10 chữ từng quên', (l) => recovered(l.learn), 10],
  48: ['Đúng 15 câu liền trong một phiên', (l) => l.deeds.run, 15],
  57: ['Đạt mục tiêu ngày 10 lần', (l) => l.goals, 10],
  58: ['Tìm ra cậu ta trong màn Học: có một nét chữ biết chớp mắt', (l) => once(l.deeds.found), 1],
  67: ['Đọc 10 câu ví dụ', (l) => sum(l.deeds.read), 10],
  68: ['Nhớ lại một chữ từng quên 4 lần', (l) => once(comeback(l.learn, 4)), 1],
  77: ['Có 50 từ đọc được', (l) => l.words, 50],
  78: ['Xem chiết tự của 15 chữ', (l) => l.deeds.parts.length, 15],
  87: ['Học 5 chữ có bộ Vũ 雨 hoặc bộ Băng 冫', (l) => learnt(l.learn).filter((h) => COLD.includes(h)).length, 5],
  88: ['Sai 3 câu liền mà vẫn làm hết phiên', (l) => once(l.deeds.rain), 1],
  97: ['Học được 100 chữ', (l) => learnt(l.learn).length, 100],
  98: ['Gặp người ở cả mười vực', (l) => new Set(Object.keys(l.cast.met).map((id) => realmOf(+id))).size, 10],
}
export const hasExtra = (id: number): boolean => Object.hasOwn(EXTRA, id)

function need(p: Candidate, l: Life): Need | null {
  if (p.tier === 'dam') {
    const chars = charsOf(p.hanzi)
    const left = chars.filter((h) => !kept(h, l.learn))
    if (!left.length) return null
    // Not learnt yet = day nothing. The week is counted from the one learnt last.
    const age = Math.min(...left.map((h) => (isLearned(h, l.learn) ? Math.floor((l.now - (l.learn.cards[h]?.added ?? l.now)) / DAY) : 0)))
    return { text: `Còn nhớ ${left.join('、')} sau ${KEEP_DAYS} ngày`, have: Math.max(0, Math.min(KEEP_DAYS - 1, age)), of: KEEP_DAYS }
  }
  const x = EXTRA[p.id]
  if (!x) return null
  const have = x[1](l)
  return have >= x[2] ? null : { text: x[0], have, of: x[2] }
}

/** Once met they stay met, whatever happens to the lessons. */
export function unlocks(life: Life, people: readonly Candidate[]): Unlock[] {
  return people.map((p) => {
    if (life.cast.met[p.id]) return { ...p, state: 'met' }
    const missing = charsOf(p.hanzi).filter((h) => !isLearned(h, life.learn))
    const more = need(p, life)
    return missing.length || more ? { ...p, state: 'locked', missing, ...(more && { need: more }) } : { ...p, state: 'ready' }
  })
}

/** Whether one of the characters of `hanzi` was learnt for the first time at or after `since`. */
export const learnedSince = (hanzi: string, learn: Learnt, since: number): boolean =>
  charsOf(hanzi).some((h) => isLearned(h, learn) && Math.max(learn.cards[h]?.added ?? 0, learn.known[h] ?? 0) >= since)
