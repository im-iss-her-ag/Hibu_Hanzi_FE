// "Bạn đã biết": words whose Vietnamese meaning IS their Hán Việt reading (学生 = học sinh).
import type { Word } from '../core'

// Old/new tone placement (hoà/hòa, thuỷ/thủy) is the same spelling to a Vietnamese reader.
const PLACEMENT: Record<string, string> = {
  òa: 'oà', óa: 'oá', ỏa: 'oả', õa: 'oã', ọa: 'oạ', òe: 'oè', óe: 'oé', ỏe: 'oẻ', õe: 'oẽ', ọe: 'oẹ', ùy: 'uỳ', úy: 'uý', ủy: 'uỷ', ũy: 'uỹ', ụy: 'uỵ',
}
const fold = (s: string) =>
  s.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim().replace(/[òóỏõọùúủũụ][aey](?!\p{L})/gu, (m) => PLACEMENT[m] ?? m)

/** True when one of the meanings (split on ";" and ",", parentheses removed) is the Hán Việt reading itself. */
export function meaningIsHanViet(w: Pick<Word, 'hanViet' | 'meaningVi'>): boolean {
  if (!w.hanViet) return false
  const hv = fold(w.hanViet)
  return w.meaningVi
    .replace(/[(（][^()（）]*[)）]/g, ' ')
    .split(/[;,；，]/)
    .some((s) => fold(s) === hv)
}

/** Does `hanzi` read as `reading` inside this word? True when unknown (no reading given, or syllables do not line up). */
function readsAs(w: Word, hanzi: string, reading: string | null | undefined): boolean {
  if (!reading || !w.hanViet) return true
  const syllables = fold(w.hanViet).split(' ')
  const glyphs = Array.from(w.word)
  return syllables.length !== glyphs.length || glyphs.some((g, i) => g === hanzi && syllables[i] === fold(reading))
}

/**
 * Up to `max` multi-character words containing `hanzi` that the learner already knows as Vietnamese; low HSK first.
 * With `hanViet` (the reading on screen), words using another reading are left out: 好 HẢO must not show 好奇 hiếu kỳ.
 */
export function knownWords(hanzi: string, words: readonly Word[], hanViet?: string | null, max = 3): Word[] {
  return words
    .filter((w) => w.word !== hanzi && w.word.includes(hanzi) && Array.from(w.word).length > 1 && meaningIsHanViet(w) && readsAs(w, hanzi, hanViet))
    .sort((a, b) => (a.hsk3Level ?? 9) - (b.hsk3Level ?? 9) || a.word.length - b.word.length || a.id - b.id)
    .slice(0, max)
}
