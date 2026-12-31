import { frequencyRank, type BundleCharacter, type Word } from '../core'

const PINYIN_TONE_STRIP_MAP: Record<string, string> = {
  ā: 'a', á: 'a', ǎ: 'a', à: 'a',
  ō: 'o', ó: 'o', ǒ: 'o', ò: 'o',
  ē: 'e', é: 'e', ě: 'e', è: 'e',
  ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
  ū: 'u', ú: 'u', ǔ: 'u', ù: 'u',
  ǖ: 'u', ǘ: 'u', ǚ: 'u', ǜ: 'u', ü: 'u',
  ń: 'n', ň: 'n', ǹ: 'n',
  ḿ: 'm',
}

/**
 * Strip Pinyin tone marks and Vietnamese diacritics so "hao" matches "hǎo" and "nhan" matches "nhân".
 */
export function normalizeFolded(text: string): string {
  let out = folded.get(text)
  if (out === undefined) {
    if (folded.size >= 60_000) folded.clear()
    folded.set(text, (out = fold(text)))
  }
  return out
}

/** A search folds the same few thousand readings and meanings on every keystroke. */
const folded = new Map<string, string>()

function fold(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜüńňǹḿ]/g, (ch) => PINYIN_TONE_STRIP_MAP[ch] ?? ch)
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

const escapeRe = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const WORD_CHAR = '\\p{L}\\p{N}'

interface MeaningMatch {
  /** A whole comma/semicolon-separated gloss equals the query ("nhà, gia đình" for "nhà"). */
  segment: boolean
  /** The query appears as whole word(s) inside the meaning. */
  word: boolean
  /** The query starts a word inside the meaning ("nhà" in "nhà cửa", "nhàn"). */
  prefix: boolean
}

/** How a Vietnamese meaning matches a query; both sides must already be in the same form (raw or folded). */
function matchMeaning(meaning: string, q: string): MeaningMatch {
  const none = { segment: false, word: false, prefix: false }
  if (!meaning.includes(q)) return none
  const segment = meaning
    .replace(/\([^)]*\)/g, '')
    .split(/[;,，；/]/)
    .some((s) => s.trim() === q)
  const e = escapeRe(q)
  const word = new RegExp(`(^|[^${WORD_CHAR}])${e}($|[^${WORD_CHAR}])`, 'u').test(meaning)
  const prefix = word || new RegExp(`(^|[^${WORD_CHAR}])${e}`, 'u').test(meaning)
  return { segment, word, prefix }
}

/**
 * Score a character against a raw search query; returns 0 if it does not match.
 * Higher score = closer match. Accented queries ("nhà", "bắn") rank exact accented matches
 * (Hán Việt, or the meaning as a whole gloss / word) above accent-stripped ones (牙 "nha" for "nhà").
 */
export function scoreCharacterMatch(c: BundleCharacter, rawQuery: string): number {
  const q = rawQuery.trim().toLowerCase()
  if (!q) return 1
  const qFold = normalizeFolded(q)
  // Pinyin-only variant: "v" typed for ü (nv, lv) and tone digits (hao3, ni3hao3) are dropped.
  // Hán Việt and meanings keep the v (việt, viễn, văn).
  const qPy = qFold.replace(/v/g, 'u').replace(/([a-z])[1-5]/g, '$1')
  // The user typed diacritics/tone marks: treat accented matches as stronger than folded ones.
  const accented = q.normalize('NFC') !== qFold
  const qNfc = q.normalize('NFC')

  if (c.hanzi === q || c.traditional === q) return 100
  if (c.hanzi.includes(q) || (c.traditional && c.traditional.includes(q))) return 85

  let best = 0
  const bump = (n: number) => {
    if (n > best) best = n
  }
  for (const r of c.readings) {
    const pyRaw = r.pinyin.toLowerCase()
    const pyFold = normalizeFolded(pyRaw)
    const hvRaw = (r.hanViet ?? '').toLowerCase().normalize('NFC')
    const hvFold = normalizeFolded(hvRaw)
    const meanRaw = r.meaningVi.toLowerCase().normalize('NFC')
    const meanFold = normalizeFolded(meanRaw)

    if (accented) {
      const m = matchMeaning(meanRaw, qNfc)
      if (m.segment || (hvRaw && hvRaw === qNfc)) bump(97)
      if (pyRaw === q) bump(95)
      if (m.word) bump(92)
      if (m.prefix) bump(80)
      if (hvRaw.startsWith(qNfc)) bump(75)
      if (pyRaw.startsWith(q)) bump(70)
      if (hvRaw.includes(qNfc) || pyRaw.includes(q)) bump(60)
      // Accent-stripped matches come last.
      if (hvFold && hvFold === qFold) bump(55)
      if (hvFold && hvFold.startsWith(qFold)) bump(50)
      const f = matchMeaning(meanFold, qFold)
      if (f.segment) bump(48)
      else if (f.word) bump(45)
      else if (f.prefix) bump(42)
      if (pyFold === qPy) bump(40)
      else if (pyFold.startsWith(qPy)) bump(38)
      if (hvFold && hvFold.includes(qFold)) bump(35)
      if (meanRaw.includes(qNfc)) bump(34)
      if (pyFold.includes(qPy)) bump(33)
      if (meanFold.includes(qFold)) bump(30)
    } else {
      if (pyRaw === q || hvRaw === q || pyFold === qPy || (hvFold && hvFold === qFold)) bump(90)
      else if (pyFold.startsWith(qPy) || (hvFold && hvFold.startsWith(qFold))) bump(75)
      else if (pyRaw.includes(q) || hvRaw.includes(q)) bump(60)
      else if (pyFold.includes(qPy) || (hvFold && hvFold.includes(qFold))) bump(50)
      // Plain typing ("nha", "nuoc"): a meaning that is exactly / contains the folded word still beats a loose substring.
      const f = matchMeaning(meanFold, qFold)
      if (f.segment) bump(72)
      else if (f.word) bump(62)
      else if (f.prefix) bump(52)
      else if (meanFold.includes(qFold)) bump(30)
    }
  }

  return best
}

/** Lowest HSK level across both standards; unlevelled items (bộ thủ, components) go last. */
function levelRank(item: { hsk2Level?: number | null; hsk3Level?: number | null }): number {
  return Math.min(item.hsk3Level ?? 99, item.hsk2Level ?? 99)
}

export function filterAndSortCharacters(
  characters: readonly BundleCharacter[],
  rawQuery: string,
): BundleCharacter[] {
  const q = rawQuery.trim()
  if (!q) return [...characters]

  // A multi-character Hanzi query (e.g. "你好") also lists each distinct character it contains, in query order.
  const queryHan = Array.from(new Set(Array.from(q).filter((ch) => /\p{Script=Han}/u.test(ch))))
  if (queryHan.length > 1) {
    const hanIndex = new Map(queryHan.map((ch, i) => [ch, i]))
    const found = characters
      .filter((c) => hanIndex.has(c.hanzi))
      .sort((a, b) => (hanIndex.get(a.hanzi) ?? 0) - (hanIndex.get(b.hanzi) ?? 0))
    const rest = characters.filter((c) => !hanIndex.has(c.hanzi) && scoreCharacterMatch(c, q) > 0)
    return [...found, ...rest]
  }

  return characters
    .map((char) => ({ char, score: scoreCharacterMatch(char, q) }))
    .filter((entry) => entry.score > 0)
    // Same match quality: easier (lower HSK) first, so "hao" shows 好 before 耗.
    .sort((a, b) => b.score - a.score || levelRank(a.char) - levelRank(b.char) || frequencyRank(a.char.hanzi) - frequencyRank(b.char.hanzi))
    .map((entry) => entry.char)
}

export function filterAndSortWords(words: readonly Word[], rawQuery: string): Word[] {
  const q = rawQuery.trim().toLowerCase()
  if (!q) return [...words]
  // Compact pinyin form: tone digits dropped (ni3hao3 -> nihao)
  const qFold = normalizeFolded(q).replace(/\s+/g, '').replace(/([a-z])[1-5]/g, '$1')
  const qFoldSpaced = normalizeFolded(q)

  const scored: { word: Word; score: number }[] = []
  for (const w of words) {
    const pyRaw = w.pinyin.toLowerCase()
    const pyFold = normalizeFolded(pyRaw)
    const pyCompact = pyFold.replace(/\s+/g, '')
    const hvRaw = (w.hanViet ?? '').toLowerCase()
    const hvFold = normalizeFolded(hvRaw)
    const meanRaw = w.meaningVi.toLowerCase()
    const meanFold = normalizeFolded(meanRaw)

    let score = 0
    if (w.word === q || w.traditional === q) score = 100
    else if (w.word.includes(q) || (w.traditional && w.traditional.includes(q))) score = 85
    else if (pyCompact === qFold || hvFold === qFoldSpaced) score = 90
    else if (pyFold.startsWith(qFoldSpaced) || pyCompact.startsWith(qFold) || hvFold.startsWith(qFoldSpaced)) score = 75
    else if (pyRaw.includes(q) || hvRaw.includes(q)) score = 60
    else if (pyFold.includes(qFoldSpaced) || pyCompact.includes(qFold) || hvFold.includes(qFoldSpaced)) score = 50
    else if (meanRaw.includes(q)) score = 40
    else if (meanFold.includes(qFoldSpaced)) score = 30

    if (score > 0) scored.push({ word: w, score })
  }

  return scored
    .sort((a, b) => b.score - a.score || levelRank(a.word) - levelRank(b.word))
    .map((entry) => entry.word)
}
