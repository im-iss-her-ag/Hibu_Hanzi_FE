// What Mực says. Pure: every number comes in through the context, so each line can be tested and is true.
// Voice: "mình" and "bạn", cheeky, dry, short, loving. He teases habits, never ability, and never threatens.
// Variants rotate by day so a line does not flicker.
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

/** Today's ink, the same wherever Mực sits: the share of today's new characters already learned. */
export function todayInk(plan: { newDone: number; goal: number; newQueue: readonly string[] }): { done: number; ink: number } {
  const done = Math.min(plan.newDone, plan.goal)
  return { done, ink: plan.newQueue.length === 0 ? 1 : done / (done + plan.newQueue.length) }
}

/** The session that just ended went badly (under 60 % right, within ten minutes). */
export const badSession = (s: { right: number; total: number; at: number } | null, now = Date.now()): boolean =>
  !!s && s.total > 0 && now - s.at < 10 * 60_000 && s.right / s.total < 0.6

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
  /** Cards graded today. */
  reviewed: number
  /** The last session went badly. */
  forgot: boolean
}

/** Daytime only: the evening has its own lines, from the real numbers. */
function byHour(hour: number): string[] {
  if (hour < 11) return ['Sáng rồi. Mình pha trà, bạn mở chữ nhé.', 'Mình ngáp xong rồi. Tới lượt bạn học.']
  if (hour < 13) return ['Mình ăn bánh bao, bạn ăn vài chữ nhé.', 'Trưa rồi. Một chữ tráng miệng không?']
  if (hour < 14) return ['Mình díp mắt rồi. Học một chữ cho tỉnh đi.', 'Buồn ngủ ghê. Bạn học, mình gật gù theo.']
  return ['Chiều rồi mà mình vẫn cạn mực đây.', 'Mình đọc sách, bạn đọc chữ Hán. Công bằng nhé.']
}

/**
 * Everything worth saying on Hôm nay, most urgent first: the bubble shows [0], a tap walks down the list.
 */
export function todayLines(c: TodayCtx): Line[] {
  const out: Line[] = []
  const say = (variants: string[], mood?: MucMood) => out.push({ text: pick(variants, c.day), mood })
  const complete = c.left === 0 && c.done > 0
  const night = c.hour >= 23 || c.hour < 5
  const little = c.left > 0 && c.done < c.left

  if (c.firstVisit) say(['Chào bạn, mình là Mực. Bạn học thêm chữ, mình thêm đậm.', 'Mình đang cạn mực đây. Học chữ đầu tiên cùng mình nhé.'], 'wave')
  if (c.daysAway >= 3) say([`Bạn vắng ${c.daysAway} ngày, mình thành mực khô rồi.`, `Vắng ${c.daysAway} ngày. Mình khô tới mức phơi được rồi.`])
  if (c.atRisk && c.hour >= 18) {
    const one = c.left > 0 ? 'Học một chữ' : 'Ôn một thẻ'
    say([`Chuỗi ${c.streak} ngày đang chờ bạn. ${one} là nối được.`, `Còn kịp nối chuỗi ${c.streak} ngày. ${one} thôi nhé.`])
  }
  if (night) {
    say(complete
      ? ['Xong cả rồi, mình ngủ đây. Bạn cũng ngủ đi.', 'Khuya rồi, chữ đủ rồi. Đi ngủ thôi bạn.']
      : ['Giờ này còn thức? Mình bịt mắt ngủ đây.', 'Khuya lắm rồi. Một chữ thôi rồi ngủ nha.'], 'sleep')
  }
  if (c.due >= 30) say([`${c.due} thẻ chờ ôn. Bạn nuôi thẻ làm cảnh à?`, `${c.due} thẻ chờ ôn. Mình đếm mỏi cả tua rồi.`])
  else if (c.due > 0) {
    say(c.left > 0
      ? ['Chữ cũ đang xếp hàng. Ôn trước cho chắc nhé.', 'Ôn vài thẻ đã, rồi mình học chữ mới.']
      : ['Còn mấy chữ cũ ngóng bạn. Ôn một lượt nhé.', 'Ôn nốt mấy thẻ này là hôm nay tròn trịa.'])
  }
  if (complete) say(['No mực rồi. Đậm như mực, đẹp như mực.', 'No mực. Hôm nay trông mình bảnh chưa?'])
  if (c.hour >= 21 && !night) say([`Hơn ${c.hour - 12} giờ rồi, mình đeo sẵn bịt mắt đây.`, 'Mình ngáp rồi đấy. Còn học thì học nhanh nhé.'])
  if (c.forgot) say(['Học trước quên sau, y như mình. Ôn lại là nhớ.', 'Vừa rồi hơi trơn tay. Mình cũng hay thế.'])
  if (c.left > 0 && c.done > 0 && !little) say(['Đậm nửa người thế này trông mình kỳ lắm.', 'Mới đậm nửa người. Làm nốt cho mình đẹp đi.'])
  if (little && c.done === 0 && c.hour >= 18 && !night) {
    say(c.reviewed > 0
      ? ['Ôn thì ôn rồi, chữ mới vẫn 0. Mình còn nhạt lắm.', 'Chữ mới hôm nay: 0. Mình vẫn nhạt thếch.']
      : ['Hôm nay 0 chữ. Mình nhạt như nước ốc.', 'Cả ngày chưa chữ nào. Mình nhạt thếch đây này.'])
  }
  if (little && c.done > 0) {
    const where = c.done / (c.done + c.left) < 0.3 ? 'được cái chân' : 'tới cái bụng'
    say([`Có ${c.done} chữ thôi á? Mình mới đậm ${where}.`, `${c.done} chữ rồi. Mình mới đậm ${where} thôi đấy.`])
  }

  if (!out.length) say(c.left > 0 ? byHour(c.hour) : ['Rảnh thì mở một chữ bất kỳ, mình xem cùng.', 'Hôm nay nhẹ nhàng thôi, mình ở đây nhé.'])
  // Extra small talk for taps.
  if (!complete) say(['Mỗi chữ mới bạn học, mực trong mình dâng một nấc.'])
  say(['Kéo mình thử xem. Mà nhẹ tay thôi nhé.'])
  say(['Âm Hán Việt là lối tắt của bạn: nghe quen là nhớ nhanh.'])
  say(['Gần mực thì đen, gần chữ thì sáng.'])
  return out
}

export const todayLine = (c: TodayCtx): Line => todayLines(c)[0]
