// "Đọc được rồi": the real words made only of characters the learner has studied (学 + 生 → 学生).
import type { Word } from '../core'
import { isWordKey, type LearnData } from './srs'
import { meaningIsHanViet } from './knownWords'

type Studied = Pick<LearnData, 'cards' | 'known'>

/** Studied character → when it was first met: cards graded or introduced at least once, plus "đã thuộc". */
export function studiedSince(learn: Studied): Map<string, number> {
  const since = new Map<string, number>()
  for (const [h, c] of Object.entries(learn.cards)) if (c.reps > 0 && !isWordKey(h)) since.set(h, c.added)
  for (const [h, t] of Object.entries(learn.known)) if (!isWordKey(h)) since.set(h, Math.min(t, since.get(h) ?? t))
  return since
}

export const studiedChars = (learn: Studied): Set<string> => new Set(studiedSince(learn).keys())

const everyGlyph = (word: string, ok: (g: string) => boolean): boolean => {
  let n = 0
  for (const g of word) {
    if (!ok(g)) return false
    n++
  }
  return n > 1
}

interface Rank {
  length: number
  /** The meaning is the Hán Việt reading itself: the easiest kind of word for a Vietnamese reader. */
  hv: boolean
  /** 大大, 妈妈: one character twice. True, but a poor first example of reading a word. */
  twin: boolean
}

// Normalising a meaning is the slow part, and only matched words need it: rank them once each, on demand.
const ranks = new WeakMap<Word, Rank>()
function rankOf(w: Word): Rank {
  let r = ranks.get(w)
  if (!r) ranks.set(w, (r = { length: Array.from(w.word).length, hv: meaningIsHanViet(w), twin: new Set(w.word).size === 1 }))
  return r
}

/** Level first; inside a level: doubled characters last, words that are already Vietnamese first, then short ones. */
const order = (a: Word, b: Word) =>
  (a.hsk3Level ?? 9) - (b.hsk3Level ?? 9) ||
  Number(rankOf(a).twin) - Number(rankOf(b).twin) ||
  Number(rankOf(b).hv) - Number(rankOf(a).hv) ||
  rankOf(a).length - rankOf(b).length ||
  a.id - b.id

const allStudied = (chars: ReadonlySet<string>, words: readonly Word[]): Word[] =>
  chars.size === 0 ? [] : words.filter((w) => everyGlyph(w.word, (g) => chars.has(g)))

/** How many words are readable: one pass, no sorting (this runs on Hôm nay). */
export const countReadable = (chars: ReadonlySet<string>, words: readonly Word[]): number => allStudied(chars, words).length

/** Every word of two or more characters whose characters have all been studied. */
export const readableWords = (chars: ReadonlySet<string>, words: readonly Word[]): Word[] => allStudied(chars, words).sort(order)

/** Words that became readable by studying `added` on top of `before`. */
export function newlyReadable(before: ReadonlySet<string>, added: Iterable<string>, words: readonly Word[]): Word[] {
  const extra = new Set<string>()
  for (const h of added) if (!before.has(h)) extra.add(h)
  if (extra.size === 0) return []
  return words
    .filter((w) => {
      let fresh = false
      return everyGlyph(w.word, (g) => {
        if (extra.has(g)) return (fresh = true)
        return before.has(g)
      }) && fresh
    })
    .sort(order)
}

/**
 * The next word within reach: it lacks exactly one character, and that character is coming up (`candidates`, in
 * the order they will be offered). The earliest candidate wins. null when no candidate completes a word.
 */
export function nextUnlock(chars: ReadonlySet<string>, candidates: readonly string[], words: readonly Word[]): { hanzi: string; word: Word } | null {
  for (const hanzi of candidates) {
    if (chars.has(hanzi)) continue
    // A word made only of the missing character (大大) is not built on anything the learner knows yet.
    const found = words.filter(
      (w) => w.word.includes(hanzi) && everyGlyph(w.word, (g) => g === hanzi || chars.has(g)) && !everyGlyph(w.word, (g) => g === hanzi),
    )
    if (found.length) return { hanzi, word: found.sort(order)[0] }
  }
  return null
}
