// What the corner companion says on the study, library and stats screens. Apart from lines.ts so that only
// Hôm nay's words are in the first load; same voice, same rule: every number is real.
import { pick, type Line } from './lines'

// ---------- study view ----------

export interface StudyCtx {
  /** Primary Hán Việt reading of the character on screen. */
  hanViet: string | null
  /** A word with this character whose Vietnamese meaning is its Hán Việt reading. */
  known: { word: string; hanViet: string } | null
  /** Other characters read with the same Hán Việt. */
  homophones: number
  strokes: number | null
  due: number
  day: number
  /** 墨 is on the screen, his own character: whether the learner has already written it for him (the last act). */
  his?: 'unknown' | 'named'
}

/** One true thing each, about the character on screen. Empty: say nothing. */
export function studyLines(c: StudyCtx): Line[] {
  const out: Line[] = []
  if (c.his) out.push(c.his === 'named' ? { text: 'Chữ này là mình đấy. Nét đầu hơi run, đẹp nhất.', mood: 'happy' } : { text: 'Chữ này nhìn quen quen… Thôi, trời đẹp nhỉ?', mood: 'think' })
  if (c.known) {
    const hv = c.known.hanViet.toLowerCase()
    out.push({ text: pick([`Bạn biết từ “${hv}” rồi đấy, viết ra là ${c.known.word}.`, `Chữ này nằm trong ${c.known.word}, chính là “${hv}”.`], c.day), mood: 'happy' })
  }
  if (c.due > 0) out.push({ text: c.due >= 30 ? `${c.due} thẻ chờ ôn. Bạn nuôi thẻ làm cảnh à?` : `Có ${c.due} thẻ đang đợi ôn.`, action: { label: 'Ôn ngay', to: 'review' } })
  if (c.hanViet && c.homophones > 0) {
    out.push({
      text: `Còn ${c.homophones} chữ khác cũng đọc là ${c.hanViet.toUpperCase()}.`,
      mood: 'think',
      action: { label: 'Xem các chữ đó', to: 'homophones' },
    })
  }
  if (c.strokes) out.push({ text: `Chữ này có ${c.strokes} nét. Bấm “Viết” để thử tay nhé.` })
  return out
}

// ---------- library and stats ----------

export interface LibraryCtx {
  level: number
  known: number
  total: number
}

export function libraryLines(c: LibraryCtx): Line[] {
  const toToday = { label: 'Mở Hôm nay', to: 'today' as const }
  if (!c.total) return []
  if (!c.known) return [{ text: `HSK\u00a0${c.level} có ${c.total} chữ. Mình học cùng từ chữ đầu nhé.`, action: toToday, mood: 'wave' }]
  return [
    { text: `Bạn đã biết ${c.known}/${c.total} chữ HSK\u00a0${c.level} rồi.`, mood: 'happy' },
    { text: 'Ngắm kho thì chưa thuộc được đâu. Sang Hôm nay nhé.', action: toToday },
  ]
}

export interface StatsCtx {
  streak: number
  learned: number
  /** Share of "Nhớ" over 30 days in percent; null with too few reviews to tell. */
  retention: number | null
}

export function statsLines(c: StatsCtx): Line[] {
  const out: Line[] = []
  if (c.streak > 1) out.push({ text: `Chuỗi ${c.streak} ngày. Mình bắt đầu nể bạn rồi đấy.`, mood: 'happy' })
  if (c.learned > 0) out.push({ text: `Bạn đã học ${c.learned} chữ. Chữ nào cũng là công của bạn.`, mood: 'happy' })
  if (c.retention !== null) out.push({ text: `30 ngày qua bạn nhớ được ${c.retention}% số lần ôn.` })
  if (!out.length) out.push({ text: 'Học chữ đầu tiên là trang này có số ngay.', action: { label: 'Mở Hôm nay', to: 'today' } })
  return out
}

/** The next unsolicited line: the first one not said yet in this session. */
export const unsaid = (lines: readonly Line[], said: ReadonlySet<string>): Line | null => lines.find((l) => !said.has(l.text)) ?? null
