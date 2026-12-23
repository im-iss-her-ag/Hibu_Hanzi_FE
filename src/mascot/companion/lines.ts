// What Mực says. Pure: every number comes in through the context, so each line can be tested and is true.
// Voice: "mình" and "bạn", short, warm, never guilt. Variants rotate by day so a line does not flicker.
import type { MucMood } from '../Muc'

export interface Line {
  text: string
  mood?: MucMood
  /** Offered as a button in the bubble. */
  action?: { label: string; to: 'review' | 'today' | 'homophones' }
}

export const pick = <T,>(variants: T[], day: number): T => variants[day % variants.length]

/** Calendar number of a "YYYY-MM-DD" day key (picks the variant, measures gaps). */
export const dayNumber = (key: string): number => Math.round(Date.parse(`${key}T00:00:00Z`) / 86_400_000)

/** Days since the last active day; 0 when today is active or nothing was ever done. */
export function daysAway(activeDays: readonly string[], today: string): number {
  let last = ''
  for (const k of activeDays) if (k <= today && k > last) last = k
  return last ? dayNumber(today) - dayNumber(last) : 0
}

// ---------- Hôm nay ----------

export interface TodayCtx {
  /** Nothing learned yet. */
  firstVisit: boolean
  /** Review cards waiting. */
  due: number
  streak: number
  /** Yesterday was missed and today is not active yet. */
  atRisk: boolean
  daysAway: number
  /** Local hour 0..23. */
  hour: number
  day: number
  /** New characters learned today / still to learn today. */
  done: number
  left: number
}

function byHour(hour: number): string[] {
  if (hour >= 5 && hour < 11) return ['Chào buổi sáng. Mở đầu ngày bằng vài chữ nhé.', 'Sáng nay mình học cùng nhau nhé.']
  if (hour >= 11 && hour < 14) return ['Nghỉ trưa vài phút, mình thêm vài chữ nhé.', 'Trưa rồi, mình học một chút cho vui nhé.']
  if (hour >= 14 && hour < 18) return ['Chiều rồi, đổi gió với vài chữ Hán nhé.', 'Mình sẵn sàng rồi, bạn thì sao?']
  return ['Tối nay dành cho mình vài phút nhé.', 'Buổi tối yên tĩnh, hợp để học chữ lắm.']
}

const isNight = (hour: number) => hour >= 23 || hour < 5

/**
 * Everything worth saying on Hôm nay, most urgent first: the bubble shows [0], a tap walks down the list.
 * No number that the big line already shows ("Còn N chữ", "N thẻ cần ôn").
 */
export function todayLines(c: TodayCtx): Line[] {
  const out: Line[] = []
  const say = (variants: string[], mood?: MucMood) => out.push({ text: pick(variants, c.day), mood })
  const complete = c.left === 0 && c.done > 0

  if (c.firstVisit) say(['Chào bạn, mình là Mực. Bạn học thêm chữ, mình thêm đậm.', 'Mình đang cạn mực đây. Học chữ đầu tiên cùng mình nhé.'], 'wave')
  if (c.due > 0) {
    say(c.left > 0
      ? ['Mấy chữ cũ đang đợi bạn. Ôn trước cho chắc nhé.', 'Ôn vài thẻ trước, rồi mình học chữ mới.']
      : ['Mấy chữ cũ đang đợi bạn. Ôn một lượt nhé.', 'Ôn nốt mấy thẻ này là hôm nay tròn trịa.'])
  }
  if (c.atRisk && c.hour >= 18) {
    const one = c.left > 0 ? 'Học một chữ' : 'Ôn một thẻ'
    say([`Chuỗi ${c.streak} ngày đang chờ bạn. ${one} thôi là giữ được.`, `Còn kịp nối tiếp chuỗi ${c.streak} ngày. ${one} thôi nhé.`])
  }
  if (c.daysAway >= 3) say(['Lâu rồi mới gặp, mình mừng lắm. Bắt đầu nhẹ nhàng nhé.', 'Bạn quay lại rồi. Mình vẫn ở đây, học tiếp thôi.'], 'wave')
  if (isNight(c.hour)) {
    say(complete
      ? ['Khuya rồi, bạn học xong cả rồi. Ngủ ngon nhé.', 'Xong cả rồi, mình đi ngủ đây. Bạn cũng nghỉ nhé.']
      : ['Khuya rồi, học vài chữ rồi ngủ cho ngon nhé.', 'Mình buồn ngủ quá. Học nhẹ thôi rồi nghỉ nha.'], 'sleep')
  }
  if (c.left > 0 && c.done >= c.left) say(['Mực dâng được nửa người rồi, mình thích lắm.', 'Nhìn này, mình đậm lên một nửa rồi.'])
  if (complete) say(['Mình đầy mực rồi, cảm ơn bạn nhé.', 'No mực rồi. Mai mình gặp lại nhé.'])

  if (!out.length) say(c.left > 0 ? byHour(c.hour) : ['Rảnh thì mở một chữ bất kỳ, mình xem cùng.', 'Hôm nay nhẹ nhàng thôi, mình ở đây nhé.'])
  // Extra small talk for taps.
  if (!complete) say(['Mỗi chữ mới bạn học, mực trong mình dâng thêm một nấc.'])
  say(['Âm Hán Việt là lối tắt của bạn: nghe quen là nhớ nhanh.'])
  return out
}

export const todayLine = (c: TodayCtx): Line => todayLines(c)[0]
