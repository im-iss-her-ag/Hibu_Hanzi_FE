// Part of speech (loại từ) for word meanings.
//
// words.meaning_vi holds sense groups separated by "; ", and words.pos holds one code per group,
// separated by "|", in the same order (data-tools/apply-examples.mts writes both together):
//   meaning_vi = "một bên, một phía; vừa… vừa…"   pos = "n|conj"
// Within a group, close meanings are separated by ", ". A word without pos (null/empty), or whose
// group count does not match, is shown as a single group with no label.

export const POS_LABEL = {
  n: 'danh từ',
  v: 'động từ',
  adj: 'tính từ',
  adv: 'phó từ',
  pron: 'đại từ',
  num: 'số từ',
  mw: 'lượng từ',
  loc: 'phương vị từ',
  prep: 'giới từ',
  conj: 'liên từ',
  part: 'trợ từ',
  aux: 'động từ năng nguyện',
  int: 'thán từ',
  ono: 'từ tượng thanh',
  idiom: 'thành ngữ',
  phrase: 'cụm từ',
  affix: 'phụ tố',
} as const

export type PosCode = keyof typeof POS_LABEL

export const isPosCode = (s: string): s is PosCode => Object.prototype.hasOwnProperty.call(POS_LABEL, s)

export interface SenseGroup {
  /** null when the word has no (valid) part-of-speech data. */
  pos: PosCode | null
  text: string
}

/** Splits a meaning into its part-of-speech groups. Consecutive groups with the same pos are merged
 *  ("đánh, đập" + "gọi (điện thoại)" under one "động từ" label, joined by "; "). */
export function senseGroups(meaningVi: string, pos: string | null | undefined): SenseGroup[] {
  const meaning = meaningVi.trim()
  if (!meaning) return []
  const codes = (pos ?? '').split('|').map((c) => c.trim()).filter(Boolean)
  const parts = meaning.split(';').map((p) => p.trim()).filter(Boolean)
  if (!codes.length || codes.length !== parts.length || !codes.every(isPosCode)) return [{ pos: null, text: meaning }]
  const out: SenseGroup[] = []
  parts.forEach((text, i) => {
    const code = codes[i] as PosCode
    const last = out[out.length - 1]
    if (last && last.pos === code) last.text += '; ' + text
    else out.push({ pos: code, text })
  })
  return out
}

/** Distinct labels in order, for compact places (search rows, tooltips): "động từ, danh từ". */
export function posSummary(pos: string | null | undefined): string {
  const seen: string[] = []
  for (const c of (pos ?? '').split('|').map((x) => x.trim())) {
    if (isPosCode(c) && !seen.includes(POS_LABEL[c])) seen.push(POS_LABEL[c])
  }
  return seen.join(', ')
}
