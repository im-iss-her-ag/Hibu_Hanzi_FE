// Pinyin-driven word segmentation of example sentences, used by the "Sắp xếp câu" question.
// An example's pinyin is space-separated word tokens ("Wǒ bǎozhèng yǐhòu bú zài chídào le."); every
// token covers as many Han chars as it has syllables, so zh can be cut into words without a dictionary.

const INITIALS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w', '']
// 'v' stands for ü after normalisation. Permissive on purpose (any initial + any final): we only count.
const FINALS = [
  'a', 'o', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'er',
  'i', 'ia', 'ie', 'iao', 'iu', 'ian', 'in', 'iang', 'ing', 'iong',
  'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ueng', 'ue',
  'v', 've', 'van', 'vn',
].sort((a, b) => b.length - a.length)

export interface TokenParse {
  /** Syllables, not counting a trailing erhua "r". */
  syllables: number
  /** True when the token ends in an erhua "r" (yìdiǎnr, Zhèr). */
  erhua: boolean
}

function normalize(token: string): string {
  return token
    .toLowerCase()
    .replace(/[üǖǘǚǜ]/g, 'v')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}

function parsePiece(s: string): TokenParse | null {
  const memo = new Map<number, TokenParse | null>()
  const go = (i: number): TokenParse | null => {
    if (i === s.length) return { syllables: 0, erhua: false }
    const hit = memo.get(i)
    if (hit !== undefined) return hit
    let res: TokenParse | null = null
    outer: for (const ini of INITIALS) {
      if (!s.startsWith(ini, i)) continue
      for (const fin of FINALS) {
        if (!s.startsWith(fin, i + ini.length)) continue
        if (fin === 'er' && ini) continue // "zher" is zhe + erhua r, never zh + er
        const rest = go(i + ini.length + fin.length)
        if (rest) {
          res = { syllables: rest.syllables + 1, erhua: rest.erhua }
          break outer
        }
      }
    }
    if (!res && i > 0 && s.slice(i) === 'r') res = { syllables: 0, erhua: true }
    memo.set(i, res)
    return res
  }
  return go(0)
}

/** Parses one pinyin token (tone marks, apostrophes and punctuation allowed). null if it is not pinyin. */
export function parseToken(token: string): TokenParse | null {
  const pieces = normalize(token).split(/[^a-z]+/).filter(Boolean)
  if (!pieces.length) return null
  let syllables = 0
  let erhua = false
  for (let i = 0; i < pieces.length; i++) {
    const p = parsePiece(pieces[i])
    if (!p || p.syllables === 0) return null
    // erhua only counts at the very end of the token
    if (p.erhua && i < pieces.length - 1) return null
    syllables += p.syllables
    erhua = p.erhua
  }
  return { syllables, erhua }
}

/** Syllables in one pinyin token ("xuésheng" → 2, "nǚ'ér" → 2); 0 when it is not valid pinyin. An erhua "r" is not counted. */
export function countSyllables(pinyinToken: string): number {
  return parseToken(pinyinToken)?.syllables ?? 0
}

const HAN = /\p{Script=Han}/u
const ALNUM = /[A-Za-z0-9０-９Ａ-Ｚａ-ｚ]/
const OPENERS = '“‘《（(【「『〈[“'
const SENT_END = /[。！？!?.…\s]+$/u

export function stripTrailingPunct(zh: string): string {
  return zh.replace(SENT_END, '')
}

const isHan = (ch: string) => HAN.test(ch)
const isPunct = (ch: string) => !isHan(ch) && !ALNUM.test(ch)

/**
 * Splits zh into words by the pinyin tokens. Punctuation attaches to the preceding word (opening quotes and
 * brackets to the following one), so the pieces always concatenate to zh. null when counts do not line up.
 */
export function alignWords(zh: string, pinyin: string): string[] | null {
  const chars = Array.from(zh)
  const tokens = pinyin.split(/\s+/).filter((t) => /\p{L}/u.test(t))
  if (!tokens.length) return null
  const words: string[] = []
  let pos = 0
  let prefix = ''

  // Between words: openers (and anything before the first word) wait for the next word, the rest closes the previous one.
  const eatPunct = () => {
    while (pos < chars.length && isPunct(chars[pos])) {
      const ch = chars[pos++]
      if (OPENERS.includes(ch) || !words.length) prefix += ch
      else words[words.length - 1] += ch
    }
  }

  for (const token of tokens) {
    eatPunct()
    const parsed = parseToken(token)
    let chunk = ''
    if (parsed) {
      let need = parsed.syllables
      while (need > 0) {
        if (pos >= chars.length) return null
        const ch = chars[pos]
        if (isHan(ch)) {
          chunk += ch
          pos++
          need--
        } else if (ALNUM.test(ch)) {
          // a digit/latin run standing for one syllable ("3点" → sān diǎn is not supported: run = one unit)
          let run = ''
          while (pos < chars.length && ALNUM.test(chars[pos])) run += chars[pos++]
          chunk += run
          need--
        } else return null
      }
      if (parsed.erhua && chars[pos] === '儿') chunk += chars[pos++]
    } else {
      // latin/number token (KTV, WiFi, 3) ↔ the same kind of run in zh
      if (pos >= chars.length || !ALNUM.test(chars[pos])) return null
      while (pos < chars.length && ALNUM.test(chars[pos])) chunk += chars[pos++]
    }
    words.push(prefix + chunk)
    prefix = ''
    // closing punctuation after this word
    while (pos < chars.length && isPunct(chars[pos]) && !OPENERS.includes(chars[pos])) words[words.length - 1] += chars[pos++]
  }
  eatPunct()
  if (pos < chars.length) return null
  if (prefix) words[words.length - 1] += prefix
  return words.join('') === zh ? words : null
}

const NUM_CHARS = '一二三四五六七八九十百千两几0123456789０１２３４５６７８９这那哪每'
const MEASURE_CHARS = '个本只张件位条次块元口岁天年分点双杯期种家辆台套部份篇首封节层场斤碗瓶盒把对座间门名支片幅头棵朵句遍趟顿些'
const PIVOTS = new Set(['是', '有', '在', '没有', '要', '想', '会', '能', '可以', '喜欢'])
const hanOnly = (s: string) => s.replace(/[^\p{Script=Han}A-Za-z0-9]/gu, '')
const endsPunct = (s: string) => /[^\p{Script=Han}A-Za-z0-9]$/u.test(s)
const isNumeric = (s: string) => s !== '' && Array.from(s).every((c) => NUM_CHARS.includes(c))
const isNumMeasure = (s: string) => {
  const c = Array.from(s)
  return c.length >= 2 && MEASURE_CHARS.includes(c[c.length - 1]) && isNumeric(c.slice(0, -1).join(''))
}

/** Cost of cutting between two adjacent atoms; negative = a good place to cut. */
function cutCost(a: string, b: string): number {
  if (endsPunct(a)) return -100 // a comma ends a tile
  const ha = hanOnly(a)
  const hb = hanOnly(b)
  let c = 0
  if (isNumMeasure(ha)) c -= 12 // "二十个 | 学生": the measure word stays with its number, not the noun
  const verbZai = hb === '在' && Array.from(ha).length === 1 && '放坐住站躺挂写停睡留藏贴摆'.includes(ha) // 放在, 住在: a complement, not a pivot
  if (PIVOTS.has(hb) && !verbZai) c -= 15 // pivots start a tile, never glue to a preceding noun ("班有")
  if (PIVOTS.has(ha)) c += 3 // …and prefer to carry what follows
  if (Array.from(ha).length === 1 && !PIVOTS.has(ha)) c += 8 // lone syllables join a neighbour
  if (Array.from(hb).length === 1 && !PIVOTS.has(hb)) c += 8
  return c
}

/** Partition atoms into k consecutive groups: cut at the weakest bonds, length balance as a secondary cost. */
function balancedSplit(atoms: string[], k: number): string[] {
  const m = atoms.length
  const pre = [0]
  for (const a of atoms) pre.push(pre[pre.length - 1] + Array.from(a).length)
  const INF = Number.POSITIVE_INFINITY
  const cost: number[][] = Array.from({ length: k + 1 }, () => new Array<number>(m + 1).fill(INF))
  const cut: number[][] = Array.from({ length: k + 1 }, () => new Array<number>(m + 1).fill(0))
  cost[0][0] = 0
  for (let j = 1; j <= k; j++) {
    for (let i = j; i <= m; i++) {
      for (let p = j - 1; p < i; p++) {
        if (cost[j - 1][p] === INF) continue
        const len = pre[i] - pre[p]
        const c = cost[j - 1][p] + len * len + (p > 0 ? cutCost(atoms[p - 1], atoms[p]) : 0)
        if (c < cost[j][i]) {
          cost[j][i] = c
          cut[j][i] = p
        }
      }
    }
  }
  const tiles: string[] = []
  let i = m
  for (let j = k; j >= 1; j--) {
    const p = cut[j][i]
    tiles.unshift(atoms.slice(p, i).join(''))
    i = p
  }
  return tiles
}

/** Glue a number to its measure word first ("二十" + "个" → "二十个"). */
function mergeNumberMeasure(atoms: string[]): string[] {
  const out: string[] = []
  for (const a of atoms) {
    const prev = out[out.length - 1]
    const ha = hanOnly(a)
    if (prev !== undefined && !endsPunct(prev) && isNumeric(hanOnly(prev)) && Array.from(ha).length === 1 && MEASURE_CHARS.includes(ha)) out[out.length - 1] = prev + a
    else out.push(a)
  }
  return out.length >= 3 ? out : atoms
}

// Single-char function words that read as part of their neighbour: never start/end a tile on them
// ("放久了 | 会变黑", not "放久 | 了会 | 变黑"). Applied only while ≥3 atoms remain.
const GLUE_BACK = new Set([
  '的', '了', '着', '过', '吗', '呢', '吧', '啊', '得', '地', '们',
  // localizers follow their noun phrase: 在比赛中, 桌子上, 学校里
  '上', '下', '中', '里', '外', '前', '后', '边', '旁',
  '上边', '里边', '前面', '后面', '旁边', '中间', '以前', '以后',
])
const GLUE_FORWARD = new Set(['不', '没', '别', '很', '太', '最', '也', '都', '还', '就', '才', '再', '又', '这', '那', '哪'])

function glueFunctionWords(atoms: string[]): string[] {
  let out: string[] = []
  for (let i = 0; i < atoms.length; i++) {
    const a = atoms[i]
    const prev = out[out.length - 1]
    const han = a.replace(/[^\p{Script=Han}]/gu, '')
    // "得" followed by 了/着/过 is the verb 得 (获得了), not the complement particle: it keeps its own start
    const verbDe = han === '得' && i + 1 < atoms.length && '了着过'.includes(atoms[i + 1].replace(/[^\p{Script=Han}]/gu, ''))
    // a trailing comma on prev is a natural break: never glue across it
    if (prev !== undefined && !verbDe && GLUE_BACK.has(han) && !/[^\p{Script=Han}]$/u.test(prev)) {
      out[out.length - 1] = prev + a
    } else out.push(a)
  }
  if (out.length < 3) out = atoms.slice()
  const fwd: string[] = []
  let carry = ''
  for (let i = 0; i < out.length; i++) {
    const a = out[i]
    if (i < out.length - 1 && GLUE_FORWARD.has(a) && fwd.length + (out.length - i - 1) >= 3) carry += a
    else {
      fwd.push(carry + a)
      carry = ''
    }
  }
  if (carry) fwd.push(carry)
  return fwd.length >= 3 ? fwd : out
}

/** Tiles in correct order for the sentence-ordering question, or null if not alignable / fewer than 3 tiles. */
export function orderTiles(zh: string, pinyin: string, target: string): string[] | null {
  const aligned = alignWords(zh, pinyin)
  if (!aligned) return null
  const words = aligned.slice()
  while (words.length) {
    const stripped = stripTrailingPunct(words[words.length - 1])
    if (stripped === words[words.length - 1]) break
    if (stripped) words[words.length - 1] = stripped
    else words.pop()
  }
  if (!words.length) return null

  // Words overlapping an occurrence of the target are fused into one atom.
  const starts: number[] = []
  let off = 0
  for (const w of words) {
    starts.push(off)
    off += w.length
  }
  const joined = words.join('')
  const fuse = new Array<boolean>(words.length).fill(false) // fuse[i]: word i is glued to word i-1
  if (target) {
    for (let at = joined.indexOf(target); at !== -1; at = joined.indexOf(target, at + 1)) {
      const end = at + target.length
      let first = -1
      for (let i = 0; i < words.length; i++) {
        if (starts[i] < end && starts[i] + words[i].length > at) {
          if (first === -1) first = i
          else fuse[i] = true
        }
      }
    }
  }
  const atoms: string[] = []
  words.forEach((w, i) => {
    if (fuse[i] && atoms.length) atoms[atoms.length - 1] += w
    else atoms.push(w)
  })
  if (atoms.length < 3) return null
  const merged = mergeNumberMeasure(atoms)
  atoms.splice(0, atoms.length, ...merged)
  const glued = glueFunctionWords(atoms)
  if (glued.length >= 3) atoms.splice(0, atoms.length, ...glued)
  const chars = Array.from(joined).length
  let k = atoms.length >= 5 && chars >= 18 ? 5 : atoms.length >= 4 ? 4 : 3
  const commas = atoms.slice(0, -1).filter(endsPunct).length
  k = Math.min(atoms.length, 5, Math.max(k, commas + 1)) // a comma ends a tile
  return balancedSplit(atoms, k)
}
