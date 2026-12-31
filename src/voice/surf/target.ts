/** hanzi + pinyin → what to say: one SurfSyllable per spoken syllable, sandhi applied. Pure. */
import type { SurfSyllable } from '../../tour/surf/types'
import type { Tone } from '../types'
import { toneOf } from '../../utils/tone'
import { sandhiTone } from '../../components/toneSandhi'

const HAN = /\p{Script=Han}/u
const INITIAL = '(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?'
// longest first; 'ue'/'u:' style spellings of ü are accepted because some data writes lue/nue
const FINAL =
  '(?:iang|iong|uang|ueng|ang|eng|ing|ong|iao|ian|uai|uan|üan|üe|ai|ei|ao|ou|an|en|er|ia|ie|iu|in|ua|uo|ui|un|ue|ün|a|o|e|i|u|ü|ê)'
const SYLLABLE = new RegExp(`^(?:${INITIAL}${FINAL}r?|hng|hm|ng|n|m)$`)

const MARK_VOWELS = ['āáǎà', 'ēéěè', 'īíǐì', 'ōóǒò', 'ūúǔù', 'ǖǘǚǜ']
const PLAIN_VOWELS = 'aeiouü'

/** Lower case, tone marks removed. */
function bare(s: string): string {
  let out = ''
  for (const ch of s.normalize('NFC').toLowerCase()) {
    const i = MARK_VOWELS.findIndex((set) => set.includes(ch))
    out += i >= 0 ? PLAIN_VOWELS[i] : ch === 'v' ? 'ü' : 'ńňǹ'.includes(ch) ? 'n' : ch === 'ḿ' ? 'm' : ch
  }
  return out
}

/** The same syllable carrying another tone: the mark stays on the same vowel. */
export function retone(syllable: string, tone: Tone): string {
  let out = ''
  for (const ch of syllable.normalize('NFC')) {
    const lower = ch.toLowerCase()
    const i = MARK_VOWELS.findIndex((set) => set.includes(lower))
    if (i < 0) { out += ch; continue }
    const next = tone === 5 ? PLAIN_VOWELS[i] : MARK_VOWELS[i][tone - 1]
    out += ch === lower ? next : next.toUpperCase()
  }
  return out
}

/** All ways to cut one written word into syllables. Standard spelling: a non-first syllable never starts with a, o, e. */
function cuts(word: string): string[][] {
  const plain = bare(word)
  if (plain.length !== word.length) return [[word]]
  const out: string[][] = []
  const walk = (from: number, parts: string[]) => {
    if (out.length > 50) return
    if (from === plain.length) { out.push(parts); return }
    for (let to = Math.min(plain.length, from + 7); to > from; to--) {
      const piece = plain.slice(from, to)
      if (!SYLLABLE.test(piece)) continue
      if (from > 0 && /^[aoe]/.test(piece)) continue
      // one tone mark at most per syllable
      let marks = 0
      for (const ch of word.slice(from, to).toLowerCase()) if (MARK_VOWELS.some((s) => s.includes(ch))) marks++
      if (marks > 1) continue
      walk(to, [...parts, word.slice(from, to)])
    }
  }
  walk(0, [])
  return out.length ? out : [[word]]
}

/** Written syllables of a pinyin string; `want` = expected count (0 = unknown). */
export function splitPinyin(pinyin: string, want = 0): string[] {
  const words = pinyin.normalize('NFC').split(/[^\p{L}]+/u).filter(Boolean)
  if (want && words.length === want) return words
  const options = words.map(cuts)
  const fewest = options.map((o) => o.reduce((a, b) => (b.length < a.length ? b : a)))
  if (!want) return fewest.flat()
  // pick one cut per word so that the total matches `want`
  let best: string[][] = [[]]
  for (const opts of options) {
    const next = new Map<number, string[]>()
    for (const have of best) for (const o of opts) {
      const n = have.length + o.length
      if (n <= want && !next.has(n)) next.set(n, [...have, ...o])
    }
    best = [...next.values()]
  }
  return best.find((b) => b.length === want) ?? fewest.flat()
}

const KIN = new Set(Array.from('姐奶姥'))

export function buildTarget(hanzi: string, pinyin: string): SurfSyllable[] {
  let chars = Array.from(hanzi).filter((c) => HAN.test(c))
  let written = splitPinyin(pinyin, chars.length)
  // erhua: 哪儿 "nǎr" is one syllable written with two characters
  if (chars.length > written.length) {
    const merged: string[] = []
    for (const c of chars) {
      const host = written[merged.length - 1]
      if (c === '儿' && merged.length && host && /r$/i.test(host) && bare(host) !== 'er') merged[merged.length - 1] += c
      else merged.push(c)
    }
    chars = merged
  }
  const tones = written.map((w) => toneOf(w))
  const heads = written.map((_, i) => Array.from(chars[i] ?? '')[0] ?? '')
  return written.map((w, i) => {
    let { tone, alt } = sandhiTone(heads, tones, i) as { tone: Tone; alt: Tone | null }
    const next = heads[i + 1]
    // 一个 is said "yí ge" even when 个 is written neutral
    if (heads[i] === '一' && next === '个' && tone === 1 && tones[i + 1] === 5) tone = 2
    // a third tone before a neutral syllable that was itself a third tone: 哪里, 小姐, 想想
    if (tone === 3 && tones[i + 1] === 5) {
      const pair = heads[i] + next
      if (pair === '哪里' || pair === '小姐') { tone = 2; alt = 3 }
      else if (heads[i] === next && !KIN.has(next)) { tone = 2; alt = 3 }
    }
    return {
      hanzi: chars[i] ?? '',
      written: w,
      spoken: tone === tones[i] ? w : retone(w, tone),
      tone,
      alt: alt && alt !== tone ? alt : null,
    }
  })
}
