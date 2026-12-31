/**
 * What the scenes can be asked about. Checked by eye (frames of docs/muc-nhan-vat) for chapter 1.1
 * only: a character with no entry is never used in a 'scene-to-char' question.
 */

/** Second of the acting that shows the meaning best. */
export const STILL: Record<string, number> = {
  大: 4.4, 家: 4.1, 人: 4.3, 一: 4.1,
  爸: 4.1, 妈: 4.1, 爱: 6.7,
  明: 4.1, 天: 2.3, 月: 4.1, 看: 2.4, 见: 4.7,
  女: 4.1,
  中: 4.1, 国: 7.7, 火: 4.8, 山: 5.3, 车: 4.1,
  水: 2.2, 果: 4.1, 花: 4.1, 茶: 4.1, 喝: 4.1,
}

/** Speech bubbles that say the meaning. */
export const SPOILS = new Set(['我', '你', '他'])

/** Scenes that look alike or show each other's subject: not offered against one another. */
const ALIKE = ['大果', '爸子儿家', '妈女好儿家', '爱好', '人口子儿他', '明月天', '看见', '水喝茶', '我你他']

export function alikeScenes(a: string, b: string): boolean {
  return ALIKE.some((g) => g.includes(a) && g.includes(b))
}
