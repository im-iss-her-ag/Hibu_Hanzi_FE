import type { Rng, Word, WordStat } from './types'
import { PHASE_SIZE } from './types'

/** Fisher–Yates; returns a new array. */
export function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const a = items.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    const t = a[i]
    a[i] = a[j]
    a[j] = t
  }
  return a
}

/** mulberry32: small deterministic generator for tests and scripts. */
export function seededRng(seed: number): Rng {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const MAX_WEAK = 8

const statOf = (stats: Record<string, WordStat>, word: string): WordStat | undefined =>
  Object.prototype.hasOwnProperty.call(stats, word) ? stats[word] : undefined

/** Weak words first (wrong > right, at most 8, most wrong first), then unseen, then the rest; shuffled. */
export function pickRandomSet(words: Word[], stats: Record<string, WordStat>, rng: Rng, size: number = PHASE_SIZE): Word[] {
  const want = Math.min(size, words.length)
  if (want <= 0) return []
  const shuffled = shuffle(words, rng)
  const wrongOf = (w: Word) => statOf(stats, w.word)?.wrong ?? 0
  const weak = shuffled
    .filter((w) => {
      const s = statOf(stats, w.word)
      return !!s && s.wrong > s.right
    })
    .sort((a, b) => wrongOf(b) - wrongOf(a)) // stable: ties keep their shuffled order
    .slice(0, Math.min(MAX_WEAK, want))
  const taken = new Set(weak.map((w) => w.word))
  const unseen = shuffled.filter((w) => !taken.has(w.word) && !statOf(stats, w.word))
  const out = weak.slice()
  for (const w of unseen) {
    if (out.length >= want) break
    out.push(w)
    taken.add(w.word)
  }
  for (const w of shuffled) {
    if (out.length >= want) break
    if (!taken.has(w.word)) {
      out.push(w)
      taken.add(w.word)
    }
  }
  return shuffle(out, rng)
}
