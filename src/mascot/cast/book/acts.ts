// How far the story of Mực's missing character goes. Light: the lines are in story.ts, fetched when it is opened.
import { realmOf } from '../types'

export const ACTS = ['Trang trắng', 'Đêm có mùi đất', 'Đang chờ duyệt', 'Lá bùa không gọi được', 'Hai cánh cửa', 'Vụ án hai mảnh', 'Dấu tua trên lưng đảo', 'Người đỡ không kêu', 'Năm sắc đen', 'Thứ hố đen không nuốt', 'Người cầm bút'] as const

/** The act that can be read next; null when the next realm has no friend yet, or the story is told. */
export function nextAct(met: Readonly<Record<number, number>>, read: number): number | null {
  const act = read + 1
  if (act > ACTS.length) return null
  const ids = Object.keys(met)
  // It starts with the very first meeting, wherever that was; after that, one friend in each realm on the way. The
  // last act needs nobody else: it is between Mực and the learner.
  if (act === 1 || act === ACTS.length) return ids.length ? act : null
  return ids.some((id) => realmOf(+id) === act) ? act : null
}
