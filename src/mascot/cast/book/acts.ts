// How far the story of Mực's missing character goes. Light: the lines are in story.ts, fetched when it is opened.
import { realmOf } from '../types'

export const ACTS = ['Trang trắng', 'Đêm có mùi đất', 'Đang chờ duyệt', 'Lá bùa không gọi được', 'Hai cánh cửa', 'Vụ án hai mảnh', 'Dấu tua trên lưng đảo'] as const

/** The act that can be read next; null when the next realm has no friend yet, or nothing more is written. */
export function nextAct(met: Readonly<Record<number, number>>, read: number): number | null {
  const act = read + 1
  if (act > ACTS.length) return null
  const ids = Object.keys(met)
  // It starts with the very first meeting, wherever that was; after that, one friend in each realm on the way.
  return act === 1 ? (ids.length ? 1 : null) : ids.some((id) => realmOf(+id) === act) ? act : null
}
