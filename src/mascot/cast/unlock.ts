// Who can be met. Always by learning, never by paying, by luck or by coming every day (docs/vu-tru-muc.md, section 11):
//   Thanh: learn every character of the word it was born from.
//   Đạm:   and still know them after a week.
//   Trọng: and one more real thing, each its own.
//   Nồng:  and through the gate of the realm, which opens to whoever has met seven there.
//   Tiêu:  a riddle, or something found: until then the book shows no character, only a hint.
// Pure; loaded with the book, never with the first screen.
import type { LearnData, SrsCard } from '../../learn/srs'
import type { Deeds } from './deeds'
import type { CastSave } from './duty'
import { ACTS } from './book/acts'
import { REALMS, ROSTER } from './roster'
import { realmOf, type Tier } from './types'

type Learnt = Pick<LearnData, 'cards' | 'known' | 'revlog'>
export interface Candidate { id: number; hanzi: string; tier: Tier }
/** Everybody, with what they were born from. */
export const PEOPLE: readonly Candidate[] = ROSTER.map(({ id, hanzi, tier }) => ({ id, hanzi, tier }))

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
  /** Days on which anything was learnt, however far apart. */
  studied: number
  /** Something was learnt or reviewed on one of the days of Tết, whatever the year and the way. */
  tet: boolean
  now: number
}
/** How far along: `have` of `of`, in the words of `text`. `go`: there is a door to it in the book itself. */
export interface Need { text: string; have: number; of: number; go?: 'gate' | 'riddle' }
export type Unlock = Candidate & (
  | { state: 'met' }
  | { state: 'ready' }
  /** `missing`: the characters still to learn, in the order they are written; `need`: what is asked besides; `hint`: nobody
   * is named yet, this is all the book says; `or`: another way to them. */
  | { state: 'locked'; missing: string[]; need?: Need; hint?: string; or?: string }
)

/** Each character once, in the order written: 奶奶 is learnt and written as 奶. */
export const charsOf = (hanzi: string): string[] => [...new Set(Array.from(hanzi))]
/** In words of the dictionary, but without a page of their own yet: nobody can be asked to learn these. Take one out once
 * it is in the data (docs/vu-tru-muc.md, section 15). */
const UNTAUGHT = '宙戚虹'
/** What has to be learnt of it. */
export const lessonsOf = (hanzi: string): string[] => charsOf(hanzi).filter((h) => !UNTAUGHT.includes(h))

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

/** The characters of the earth radical in the app's data, and earth itself. */
const EARTH = '土地坏块在坐场墙堂城基坚境增堵圾均垃培塑填型址壁堆坦域塔埋墨墓坡塞圣垫坑塌'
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
/** People met in this realm besides this one; how many open its gate. */
const near = (id: number, l: Life) => Object.keys(l.cast.met).filter((k) => +k !== id && realmOf(+k) === realmOf(id)).length
export const GATE_AT = 7
/** The five shades, each worn by somebody met (the rainbow herself does not count). */
const shades = (l: Life) => new Set(Object.keys(l.cast.met).filter((k) => +k !== 90).map((k) => ROSTER[+k - 1].tier)).size

/** Tiêu: what the book lets slip about whoever is not found yet, then one thing after another. */
const FOUND: Record<number, [hint: string, ...steps: [text: string, have: (l: Life) => number, of: number, go?: 'riddle'][]]> = {
  10: ['Có người giữ chùm chìa khoá của cả họ, biết một chuyện mà chưa dám nói.', ['Giải câu đố của người giữ sổ', (l) => once(l.deeds.riddle.includes(10)), 1, 'riddle']],
  30: ['Có người bắt sửa bảy lần, rồi chọn lại đúng bản đầu tiên.', ['Viết xong cùng một chữ 7 lần trong một buổi', (l) => l.deeds.again, 7]],
  40: ['Khói đen, tiếng cười nham hiểm, và mùi kẹo hồ lô.', ['Ném Mực trúng cả bốn mép màn hình trong một buổi', (l) => l.deeds.edges, 4]],
  50: ['Giữa hai cánh cửa có người ngồi. Hỏi gì cũng chỉ đáp một tiếng.', ['Gặp đủ chín người kia của Hai Cửa', (l) => near(50, l), 9]],
  60: ['Có một cái máy đang tập cười. Nó tập lâu lắm rồi.', ['Học đủ 100 ngày, cộng dồn, nghỉ giữa chừng không sao', (l) => l.studied, 100]],
  70: ['Hôm qua chỗ này chưa có đảo.', ['Giải câu đố của hòn đảo', (l) => once(l.deeds.riddle.includes(70)), 1, 'riddle']],
  80: ['Dưới cùng của mọi thứ có một người đỡ, mà chưa bao giờ kêu nặng.',
    ['Học 10 chữ có bộ Thổ 土', (l) => learnt(l.learn).filter((h) => EARTH.includes(h)).length, 10],
    ['Đặt Mực xuống sát đáy màn hình, thật nhẹ tay', (l) => once(l.deeds.laid), 1]],
  90: ['Mưa vừa tạnh. Trên kia có một vòng cung, toàn màu đen.', ['Gặp người của cả năm sắc mực', shades, 5]],
  100: ['Có một chỗ trống mà ai đi ngang cũng mỉm cười.',
    ['Đọc hết truyện Mực Mất Chữ', (l) => l.deeds.story, ACTS.length],
    ['Mở app rồi không làm gì trong một phút', (l) => once(l.deeds.calm), 1]],
}
/** He comes by himself once a year; whoever cannot wait learns his name. */
const VISITOR = 20

export const hasExtra = (id: number): boolean => Object.hasOwn(EXTRA, id)

function need(p: Candidate, l: Life): Need | null {
  if (p.tier === 'dam') {
    const chars = lessonsOf(p.hanzi)
    const left = chars.filter((h) => !kept(h, l.learn))
    if (!left.length) return null
    // Not learnt yet = day nothing. The week is counted from the one learnt last.
    const age = Math.min(...left.map((h) => (isLearned(h, l.learn) ? Math.floor((l.now - (l.learn.cards[h]?.added ?? l.now)) / DAY) : 0)))
    return { text: `Còn nhớ ${left.join('、')} sau ${KEEP_DAYS} ngày`, have: Math.max(0, Math.min(KEEP_DAYS - 1, age)), of: KEEP_DAYS }
  }
  if (p.tier === 'nong') {
    const have = near(p.id, l)
    const realm = realmOf(p.id)
    if (have < GATE_AT) return { text: `Gặp ${GATE_AT} người ở vực ${REALMS[realm - 1]}`, have, of: GATE_AT }
    return l.deeds.gate.includes(realm) ? null : { text: `Qua cửa vực ${REALMS[realm - 1]}: 10 câu, đúng 8`, have: 0, of: 1, go: 'gate' }
  }
  if (p.tier === 'tieu') {
    const [, ...steps] = FOUND[p.id] ?? ['']
    for (const [text, count, of, go] of steps) {
      const have = count(l)
      if (have < of) return { text, have, of, ...(go && { go }) }
    }
    return null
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
    const missing = p.id === VISITOR && life.tet ? [] : lessonsOf(p.hanzi).filter((h) => !isLearned(h, life.learn))
    const more = need(p, life)
    if (!missing.length && !more) return { ...p, state: 'ready' }
    return {
      ...p, state: 'locked', missing,
      ...(more && { need: more }),
      ...(more && p.tier === 'tieu' && { hint: FOUND[p.id][0] }),
      ...(p.id === VISITOR && { or: 'Hoặc học hay ôn một chữ trong mấy ngày Tết: bác sẽ tự tới chơi.' }),
    }
  })
}

/** Whether one of the characters of `hanzi` was learnt for the first time at or after `since`. */
export const learnedSince = (hanzi: string, learn: Learnt, since: number): boolean =>
  lessonsOf(hanzi).some((h) => isLearned(h, learn) && Math.max(learn.cards[h]?.added ?? 0, learn.known[h] ?? 0) >= since)
