import type { FlashLevel, Phase, Word } from './types'
import { PHASE_SIZE } from './types'

/** FNV-1a 32-bit over the UTF-8 bytes of s. */
export function fnv1a32(s: string): number {
  let h = 0x811c9dc5
  for (const b of new TextEncoder().encode(s)) {
    h ^= b
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h >>> 0
}

/**
 * Words of one HSK 3.0 level in a stable pseudo-random order (FNV-1a hash of Word.word, ties by id), so phases are
 * the same on every reload and device but do not cluster near-homophones. Input untouched.
 */
export function levelWords(all: Word[], level: FlashLevel): Word[] {
  const h = new Map<Word, number>()
  const list = all.filter((w) => w.hsk3Level === level)
  for (const w of list) h.set(w, fnv1a32(w.word))
  return list.sort((a, b) => h.get(a)! - h.get(b)! || a.id - b.id)
}

/** ceil(n/size) consecutive slices whose sizes differ by at most 1 (larger ones first). */
export function splitPhases<T>(items: T[], size: number = PHASE_SIZE): T[][] {
  const n = items.length
  if (n === 0 || size < 1) return []
  const k = Math.ceil(n / size)
  const base = Math.floor(n / k)
  const extra = n % k
  const out: T[][] = []
  let at = 0
  for (let i = 0; i < k; i++) {
    const len = base + (i < extra ? 1 : 0)
    out.push(items.slice(at, at + len))
    at += len
  }
  return out
}

/** "1:3" — level and 1-based phase index. */
export function phaseKey(level: FlashLevel, index: number): string {
  return `${level}:${index}`
}

export function buildPhases(all: Word[], level: FlashLevel): Phase[] {
  return splitPhases(levelWords(all, level)).map((words, i) => ({
    level,
    index: i + 1,
    key: phaseKey(level, i + 1),
    words,
  }))
}
