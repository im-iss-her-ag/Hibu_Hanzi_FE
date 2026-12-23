// Pure text helpers for the insight blocks.
import type { Word } from '../core'

/** The text before the first separator that is not inside brackets: "từ (nơi, lúc); theo" cut at ";" or "," → "từ (nơi, lúc)". */
export function firstPart(text: string, separators: string): string {
  let depth = 0
  for (let i = 0; i < text.length; i++) {
    if ('(（'.includes(text[i])) depth++
    else if (')）'.includes(text[i])) depth = Math.max(0, depth - 1)
    else if (depth === 0 && separators.includes(text[i])) return text.slice(0, i).trim()
  }
  return text.trim()
}

/** First sense without parenthetical examples, for small captions. A meaning that is only a bracket keeps it. */
export function shortSense(meaning: string | null | undefined): string {
  const first = firstPart(meaning ?? '', ';；')
  return first.replace(/[(（][^()（）]*[)）]/g, ' ').replace(/\s+/g, ' ').replace(/ (?=[,，])/g, '').trim() || first
}

/** 学生 + "học sinh" -> 学 học, 生 sinh. null when the syllables do not line up with the characters. */
export function wordPairs(w: Pick<Word, 'word' | 'hanViet'>): { glyph: string; hanViet: string }[] | null {
  const chars = Array.from(w.word)
  const hv = (w.hanViet ?? '').trim().split(/\s+/).filter(Boolean)
  if (chars.length < 2 || hv.length !== chars.length) return null
  return chars.map((glyph, i) => ({ glyph, hanViet: hv[i] }))
}
