/** Tone sandhi for a target syllable inside a word.
 *  Returns the tone to practise plus, when the spoken form is uncertain, an `alt` tone that is also accepted.
 *  Rules: 3+3 → 2+3 (runs of ≥3 third tones: both readings accepted for non-final syllables),
 *  不 before tone 4 → bú, 一 before tone 4 → yí / before 1-3 → yì — except ordinal/number/date uses
 *  (after 第/十/初/星期, next to another numeral, before 月/号/日/楼/级, or word-final) which keep yī. */
export type SandhiTone = 1 | 2 | 3 | 4 | 5

const NUMERALS = new Set(Array.from('零一二两三四五六七八九十百千万亿'))
const YI_KEEP_BEFORE = new Set(Array.from('月号日楼级'))
const YI_KEEP_AFTER = new Set(Array.from('第十初'))

export function sandhiTone(chars: string[], tones: SandhiTone[], i: number): { tone: SandhiTone; alt: SandhiTone | null } {
  const t = tones[i]
  const next = tones[i + 1]
  const han = chars[i] ?? ''
  if (tones.length < 2 || !next) return { tone: t, alt: null }

  if (t === 3 && next === 3) {
    let s = i; while (s > 0 && tones[s - 1] === 3) s--
    let e = i; while (e + 1 < tones.length && tones[e + 1] === 3) e++
    // Run of exactly two: certain. Longer runs depend on word structure → accept both.
    return e - s + 1 === 2 ? { tone: 2, alt: null } : { tone: 2, alt: 3 }
  }
  if (han === '不' && t === 4 && next === 4) return { tone: 2, alt: null }
  if (han === '一' && t === 1) {
    const prev = chars[i - 1] ?? ''
    const nxt = chars[i + 1] ?? ''
    const before2 = chars.slice(Math.max(0, i - 2), i).join('')
    if (YI_KEEP_AFTER.has(prev) || before2 === '星期' || NUMERALS.has(prev) || NUMERALS.has(nxt) || YI_KEEP_BEFORE.has(nxt)) return { tone: 1, alt: null }
    if (nxt === '年') return { tone: 1, alt: 4 } // 一年级 (yī) vs 一年 (yì): accept both
    if (next === 5) return { tone: 1, alt: null }
    return { tone: next === 4 ? 2 : 4, alt: null }
  }
  return { tone: t, alt: null }
}
