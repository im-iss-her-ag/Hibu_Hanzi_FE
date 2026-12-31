/** Short meanings for buttons, and which two are too close to be offered together. */

/** Chosen by hand against the scenes of chapter 1.1. */
const SHORT: Record<string, string> = {
  大: 'to lớn', 家: 'nhà', 人: 'người', 口: 'miệng', 一: 'một',
  爸: 'bố', 妈: 'mẹ', 我: 'tôi', 爱: 'yêu', 你: 'bạn',
  明: 'sáng', 天: 'trời', 月: 'mặt trăng', 看: 'nhìn', 见: 'thấy',
  女: 'con gái', 子: 'con', 好: 'tốt', 他: 'anh ấy', 儿: 'con trai',
  中: 'ở giữa', 国: 'đất nước', 火: 'lửa', 山: 'núi', 车: 'xe',
  水: 'nước', 果: 'quả', 花: 'hoa', 茶: 'trà', 喝: 'uống',
  // Outside the chapter, offered as wrong answers early on.
  牛: 'bò', 羊: 'dê',
}

const noNotes = (s: string) => s.replace(/[(（][^()（）]*[)）]/g, '').replace(/\s+/g, ' ').trim()

/** The first sense of a dictionary meaning, one idea. */
export function shortMeaning(hanzi: string, full: string): string {
  return SHORT[hanzi] ?? (noNotes(full).split(/[;；,，]/)[0].trim() || full.trim())
}

/** A word's first group of senses, cut to what fits a line. */
export function wordMeaning(full: string): string {
  const group = noNotes(full).split(/[;；]/)[0].trim() || full.trim()
  return group.length <= 40 ? group : group.split(/[,，]/)[0].trim()
}

const norm = (s: string) => ` ${s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `
const senses = (s: string) => noNotes(s).split(/[;；,，]/).map(norm).filter((x) => x.trim())

export interface Meaning {
  meaning: string
  fullMeaning: string
}

/** Synonyms, or one short meaning inside the other ('con' / 'con trai'): never both among the answers. */
export function tooClose(a: Meaning, b: Meaning): boolean {
  const x = norm(a.meaning)
  const y = norm(b.meaning)
  if (x.includes(y) || y.includes(x)) return true
  const other = new Set([...senses(b.fullMeaning), y])
  return [...senses(a.fullMeaning), x].some((s) => other.has(s))
}
