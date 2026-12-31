// What Mực says. Pure: the same facts on the same day give the same lines. The words are the ones in
// docs/muc-dong-hanh.md, section 7; add none. Every number is one the learner can check.
import type { DayActivity } from '../learn/daily'
import { dayKey } from '../learn/srs'

export const MAX_LINE = 60

export interface TodayFacts {
  now: number
  /** nothing studied ever */
  fresh: boolean
  days: Record<string, DayActivity>
  /** days in the current chain */
  streak: number
  /** one more missed day ends the chain */
  atRisk: boolean
  /** nothing left to learn or review today */
  done: boolean
  /** cards the page asks the learner to review first */
  due: number
  /** new characters learned / still waiting today */
  learned: number
  left: number
}

export const isNight = (hour: number): boolean => hour >= 22 || hour < 5

const dayNumber = (key: string) => Date.parse(key) / 86_400_000

/** Whole days without any study since the last active one (0 when today or yesterday was active). */
export function daysAway(days: Record<string, DayActivity>, now: number): number {
  const today = dayKey(now)
  const last = Object.keys(days)
    // the same test as isActive in learn/daily, which this later chunk does not import
    .filter((k) => k <= today && days[k].r + days[k].n + days[k].k > 0)
    .sort()
    .pop()
  return last ? Math.max(0, dayNumber(today) - dayNumber(last) - 1) : 0
}

/** In order of priority; a tap moves to the next one. */
export function todayLines(f: TodayFacts): string[] {
  const hour = new Date(f.now).getHours()
  const day = dayNumber(dayKey(f.now))
  const night = isNight(hour)
  const out: string[] = []
  const say = (a: string, b: string) => out.push(day % 2 ? b : a)

  if (f.fresh) say('Chào bạn, mình là Mực. Mình ngồi đây xem bạn học.', 'Mình là Mực. Học chữ đầu tiên cùng mình nhé.')
  const away = daysAway(f.days, f.now)
  if (away >= 3) say(`Bạn vắng ${away} ngày, mình thành mực khô rồi.`, `${away} ngày rồi nhỉ. Mình vẫn giữ chỗ cho bạn.`)
  if (f.atRisk && hour >= 18) {
    // With no new character left, the way to keep the chain is a card.
    const card = f.left === 0
    say(
      `Chuỗi ${f.streak} ngày đang chờ. ${card ? 'Ôn một thẻ' : 'Học một chữ'} là nối được.`,
      `Còn kịp nối chuỗi ${f.streak} ngày. ${card ? 'Một thẻ' : 'Một chữ'} thôi nhé.`,
    )
  }
  if (night) {
    if (f.done) say('Xong cả rồi, mình ngủ đây. Bạn cũng ngủ đi.', 'Khuya rồi, chữ đủ rồi. Đi ngủ thôi bạn.')
    else say('Giờ này còn thức? Mình đội mũ ngủ rồi đấy.', 'Khuya lắm rồi. Một chữ thôi rồi ngủ nha.')
  }
  if (f.due >= 30) say(`${f.due} thẻ chờ ôn. Bạn nuôi thẻ làm cảnh à?`, `${f.due} thẻ chờ ôn. Mình đếm mỏi cả tua rồi.`)
  else if (f.due > 0) say('Chữ cũ đang xếp hàng. Ôn trước cho chắc nhé.', 'Ôn vài thẻ đã, rồi mình tính tiếp.')
  // At night he wears the nightcap, so no line about the crown he has on.
  if (f.learned > 0 && f.left === 0 && !night) say('Đủ chữ hôm nay rồi. Vương miện này là nhờ bạn.', 'Xong rồi! Hôm nay trông mình bảnh chưa?')
  if (f.learned > 0 && f.left > 0) say(`${f.learned} chữ rồi. Còn ${f.left} chữ nữa là mình đội vương miện.`, `Được ${f.learned} chữ rồi đấy. Đi tiếp nhé.`)
  if (f.learned === 0 && hour >= 18 && !night) say('Hôm nay chưa có chữ nào. Mở một chữ thôi nhé.', 'Tối rồi mà mình chưa được xem chữ nào.')

  if (!out.length) {
    if (hour < 11) say('Sáng rồi. Mình pha trà, bạn mở chữ nhé.', 'Mình ngáp xong rồi. Tới lượt bạn học.')
    else if (hour < 14) say('Trưa rồi. Một chữ tráng miệng không?', 'Mình ăn bánh bao, bạn ăn vài chữ nhé.')
    else say('Chiều rồi. Học một chữ cho tỉnh nhé.', 'Mình đọc sách, bạn đọc chữ Hán. Công bằng nhé.')
  }

  const always = ['Chữ nào có nút Tượng hình thì bấm thử, vui lắm.', 'Âm Hán Việt nghe quen là nhớ nhanh.', 'Gần mực thì đen, gần chữ thì sáng.', 'Nhấc mình lên ném thử đi. Mình dai lắm.']
  for (let i = 0; i < always.length; i++) out.push(always[(day + i) % always.length])
  return out
}

/** Carried, thrown, tickled. */
export const TOSS = {
  held: ['Ơ, nhấc mình đi đâu đấy?', 'Nhẹ tay thôi, mình trơn lắm.', 'Cao quá, cao quá!'],
  upsideDown: 'Dốc ngược rồi, bạn ơi!',
  stuck: 'Giác hút đấy. Dính chưa?',
  landed: ['Choáng quá. Mình về chỗ đây.', 'Bay được đấy. Nữa không?', 'Đếm lại tua đã. Còn đủ.'],
  warning: 'Ném nữa là mình phun mực đấy.',
  ink: 'Đã bảo rồi mà!',
  tickle: 'Nhột, nhột!',
} as const

export interface StudyFacts {
  /** the character has a Tượng hình scene */
  scene: boolean
  /** how many characters the Đồng âm / Gần âm button offers, and which of the two it is */
  near: { count: number; exact: boolean }
  strokes: number | null
  known: boolean
}

/** Only what is true for the open character. */
export function studyLines(f: StudyFacts): string[] {
  const out: string[] = []
  if (f.scene) out.push('Bấm Tượng hình đi, mình thích diễn chữ này.')
  if (f.near.count > 0) out.push(`Chữ này có ${f.near.count} chữ ${f.near.exact ? 'đồng âm' : 'gần âm'}. Đừng nhầm nhé.`)
  if (f.strokes && f.strokes >= 12) out.push(`${f.strokes} nét. Viết chậm thôi, mình đợi.`)
  if (f.strokes && f.strokes < 5) out.push(`Có ${f.strokes} nét thôi. Viết thử luôn đi.`)
  if (f.known) out.push('Chữ này bạn thuộc rồi. Khoe chút đi.')
  out.push('Đọc to lên một lần là nhớ lâu hơn đấy.')
  return out
}
