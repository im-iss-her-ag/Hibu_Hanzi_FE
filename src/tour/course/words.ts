/** The words a lesson can build: worked out from the dictionary, only characters the learner has met. */
import type { Word } from '../../core'

export const WORDS_PER_LESSON = 4

/** At least two words to build when the dictionary has them: the level cap gives way. */
export function lessonWords(words: readonly Word[], known: ReadonlySet<string>, fresh: readonly string[], maxLevel = 7): Word[] {
  const near = pickWords(words, known, fresh, maxLevel)
  return near.length >= 2 || maxLevel >= 7 ? near : pickWords(words, known, fresh, 7)
}

/**
 * `known`: every character met up to and including this lesson. `fresh`: the ones of this lesson; a
 * word must use at least one. Lowest HSK level first (none above `maxLevel`), then the word that uses
 * more of this lesson.
 */
function pickWords(words: readonly Word[], known: ReadonlySet<string>, fresh: readonly string[], maxLevel: number): Word[] {
  const inLesson = new Set(fresh)
  const found: { w: Word; level: number; uses: number; size: number }[] = []
  for (const w of words) {
    if (w.hsk3Level == null || w.hsk3Level > maxLevel || !w.hanViet?.trim() || !w.meaningVi?.trim()) continue
    const chars = Array.from(w.word)
    if (chars.length < 2 || chars.length > 4 || !chars.every((c) => known.has(c))) continue
    const uses = new Set(chars.filter((c) => inLesson.has(c))).size
    if (uses) found.push({ w, level: w.hsk3Level, uses, size: chars.length })
  }
  found.sort((a, b) => a.level - b.level || b.uses - a.uses || a.size - b.size || a.w.id - b.w.id)
  const out: Word[] = []
  for (const { w } of found) {
    if (out.length === WORDS_PER_LESSON) break
    if (!out.some((o) => o.word === w.word)) out.push(w)
  }
  return out
}
