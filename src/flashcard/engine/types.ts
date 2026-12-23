// Shared contracts for the Flashcard mode. Engine (pure TS, no React) and UI both import from here.
// Spec: /tmp/.../flashcard-spec.md. Implementations live in phases.ts / pick.ts / segment.ts /
// questions.ts / store.ts; the signatures below are the exact exports each file must provide.
import type { Word, WordExample } from '../../core/types'

export type { Word, WordExample }

// ---------------------------------------------------------------- app mode (header switch, chooser)

export type AppMode = 'classic' | 'flash'
/** localStorage key holding 'classic' | 'flash'. Absent = first visit → full-page chooser. */
export const APP_MODE_KEY = 'hibu_app_mode_v1'

// ---------------------------------------------------------------- levels and phases (phases.ts)

/** Flashcard covers HSK 3.0 levels 1–6 (Word.hsk3Level; the 7–9 band is left out). */
export type FlashLevel = 1 | 2 | 3 | 4 | 5 | 6
export const FLASH_LEVELS: readonly FlashLevel[] = [1, 2, 3, 4, 5, 6]
export const PHASE_SIZE = 20

/**
 * phases.ts exports:
 *   levelWords(all: Word[], level: FlashLevel): Word[]
 *     words with hsk3Level === level in a stable pseudo-random order: sorted by FNV-1a 32-bit hash of
 *     Word.word (UTF-8 bytes), ties by id. Same on every reload/device; avoids clustering near-homophones.
 *   splitPhases<T>(items: T[], size = PHASE_SIZE): T[][]
 *     ceil(n/size) slices of near-equal size (sizes differ by at most 1, larger ones first),
 *     consecutive and order-preserving. 506 → 26 slices of 19–20. n = 0 → [].
 *   phaseKey(level: FlashLevel, index: number): string      // "1:3" (index is 1-based)
 *   buildPhases(all: Word[], level: FlashLevel): Phase[]
 */
export interface Phase {
  level: FlashLevel
  /** 1-based, shown as "Chặng 3". */
  index: number
  key: string
  words: Word[]
}

// ---------------------------------------------------------------- randomness (pick.ts)

/** Returns a float in [0, 1), like Math.random. Every random engine function takes one for tests. */
export type Rng = () => number

/**
 * pick.ts exports:
 *   shuffle<T>(items: readonly T[], rng: Rng): T[]                 // new array, Fisher–Yates
 *   seededRng(seed: number): Rng                                    // deterministic (e.g. mulberry32), for tests/scripts
 *   pickRandomSet(words: Word[], stats: Record<string, WordStat>, rng: Rng, size = PHASE_SIZE): Word[]
 *     From one level's words: first up to ~8 "weak" words (stats wrong > right, most wrong first,
 *     ties random), then unseen words (no stats entry), then random others; final result shuffled.
 *     Returns min(size, words.length) distinct words.
 */

// ---------------------------------------------------------------- segmentation (segment.ts)

/**
 * segment.ts exports:
 *   countSyllables(pinyinToken: string): number
 *     Syllables in one pinyin token (e.g. "xuésheng" → 2, "Zhōngguó" → 2, "nǚ'ér" → 2). Punctuation stripped.
 *     Erhua: a token ending in a final + "r" (e.g. "yìdiǎnr", "nǎr") covers one extra Han char 儿
 *     when the next zh char is 儿 — alignWords must handle that.
 *   alignWords(zh: string, pinyin: string): string[] | null
 *     Splits the Chinese sentence into words by pinyin tokens: each whitespace-separated pinyin token
 *     = one word, its syllable count = how many Han chars it covers. Punctuation in zh attaches to the
 *     preceding word (so concatenating the result === zh exactly). null when counts do not line up.
 *   orderTiles(zh: string, pinyin: string, target: string): string[] | null
 *     Tiles in correct order for "Sắp xếp câu": trailing sentence punctuation (。！？!?.…) removed,
 *     commas stay glued to the tile before them, aligned words merged into 3–5 tiles; the word(s)
 *     containing `target` are never split. tiles.join('') === zh minus trailing punctuation.
 *     null when alignment fails or fewer than 3 tiles are possible.
 *   stripTrailingPunct(zh: string): string
 */

// ---------------------------------------------------------------- test questions (questions.ts)

/** Sentence-type kinds use an example sentence; word-type kinds use the word alone. */
export type SentenceKind = 'cloze' | 'order'
export type WordKind = 'match' | 'listen' | 'meaning'
export type QuestionKind = SentenceKind | WordKind

interface QuestionBase {
  /** Unique within a test, stable for React keys. */
  id: string
  kind: QuestionKind
  /** Points this question is worth: 1, or the number of rows for 'match'. */
  points: number
}

export interface ClozeQuestion extends QuestionBase {
  kind: 'cloze'
  word: Word
  /** examples[1] (falls back to examples[0] only if there is no second example). */
  sentence: WordExample
  /** sentence.zh split at EVERY occurrence of word.word; blanks sit between consecutive segments
   *  (segments.length === blanks + 1, segments may be ''). */
  segments: string[]
  /** 4 distinct Chinese words, shuffled; exactly one === word.word. */
  options: string[]
  answer: string
}

export interface OrderTile {
  /** Unique within the question (tiles may share text). */
  id: string
  text: string
}

export interface OrderQuestion extends QuestionBase {
  kind: 'order'
  word: Word
  /** examples[0]. */
  sentence: WordExample
  /** Shuffled, never in the correct order. */
  tiles: OrderTile[]
  /** Correct concatenation (zh without trailing punctuation). Grade by joined string, not tile ids. */
  answer: string
}

export interface MatchQuestion extends QuestionBase {
  kind: 'match'
  /** 3–5 words (normally 5); points === words.length. */
  words: Word[]
  /** Each column is an independent shuffle of indexes into `words`. */
  hanziOrder: number[]
  pinyinOrder: number[]
  meaningOrder: number[]
  /** Short meaning per word (first sense group text, trimmed to its first comma-part if long), same
   *  index as `words`. */
  meanings: string[]
}

export interface ListenQuestion extends QuestionBase {
  kind: 'listen'
  word: Word
  /** 4 distinct words (by .word), shuffled; one is `word`. */
  options: Word[]
}

export interface MeaningQuestion extends QuestionBase {
  kind: 'meaning'
  word: Word
  options: Word[]
}

export type Question = ClozeQuestion | OrderQuestion | MatchQuestion | ListenQuestion | MeaningQuestion

export interface BuildTestInput {
  /** The session's words (normally 19–20; "Ôn lại từ sai" may pass as few as 1). */
  words: Word[]
  /** Example sentences by word (Word.word → examples). null = examples failed to load (offline):
   *  every word then gets 2 word-type questions. A word missing from the map is treated the same way. */
  examples: Map<string, WordExample[]> | null
  /** All words of the level: distractor source when the session has too few words for 4 options. */
  pool: Word[]
  rng: Rng
}

export interface TestPlan {
  questions: Question[]
  /** Sum of points (2 × words.length). */
  total: number
  /** True when examples were unavailable, so the UI shows the one-line notice. */
  offline: boolean
}

/**
 * questions.ts exports:
 *   buildTest(input: BuildTestInput): TestPlan
 *     Each word gets exactly 2 points: 1 sentence-type (cloze|order) + 1 word-type (a row in a
 *     match, or listen, or meaning). For 20 words: 14 cloze + 6 order, 2 matches × 5 + 5 listen +
 *     5 meaning (scale proportionally for other sizes; order only for words whose orderTiles() works,
 *     others become cloze). Without examples a word gets 2 DIFFERENT word-type kinds.
 *     Final order shuffled with the two questions touching the same word ≥3 positions apart
 *     (|i − j| ≥ 3) whenever feasible (best effort for tiny sets).
 *   clozeDistractors(answer: Word, sentence: WordExample, candidates: Word[], sessionExamples: string[], rng: Rng): string[]
 *     3 distractor strings; prefer different first-group pos and no shared Han char with the answer;
 *     never a word that occurs in the sentence; never one that, filled into every blank, yields
 *     exactly another example sentence in `sessionExamples`.
 *   gradeOrder(q: OrderQuestion, picked: OrderTile[]): boolean       // joined text === q.answer
 *   shortMeaning(w: Word): string
 */

// ---------------------------------------------------------------- answers and results

/** One scored point. A match question yields one per row; other questions yield one. */
export interface PointResult {
  questionId: string
  /** Word.word this point belongs to. */
  word: string
  correct: boolean
}

// ---------------------------------------------------------------- persistence (store.ts)

export const FLASH_STORE_KEY = 'hibu_flash_v1'
export const FLASH_STORE_VERSION = 1

export interface PhaseRecord {
  /** Best and last score in percent (0–100, integer). */
  best: number
  last: number
  /** Epoch ms of the last attempt. */
  at: number
}

export interface WordStat {
  right: number
  wrong: number
  at: number
}

export interface FlashStore {
  v: typeof FLASH_STORE_VERSION
  /** Last chosen level on the Home screen. */
  level: FlashLevel
  /** Keyed by phaseKey(), e.g. "1:3". */
  phases: Record<string, PhaseRecord>
  /** Keyed by Word.word. */
  words: Record<string, WordStat>
}

/** Minimal storage surface so tests can pass an in-memory fake. */
export interface KVStorage {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

export interface SessionOutcome {
  level: FlashLevel
  /** 1-based phase index, or null for a random set / wrong-word review (no phase record written). */
  phase: number | null
  points: PointResult[]
}

/**
 * store.ts exports:
 *   emptyStore(): FlashStore                                         // level 1, no records
 *   loadStore(storage?: KVStorage | null): FlashStore                // safe parse; any corruption / wrong version → emptyStore()
 *   saveStore(store: FlashStore, storage?: KVStorage | null): void   // swallows quota errors
 *   applyOutcome(store: FlashStore, outcome: SessionOutcome, now = Date.now()): FlashStore
 *     pure; per word: right += 1 if ALL its points correct else wrong += 1; phase record
 *     best = max(best, pct), last = pct, at = now (only when outcome.phase !== null).
 *   scorePercent(points: PointResult[]): number                      // round(100 × correct / total), 0 for empty
 *   wrongWords(points: PointResult[]): string[]                      // distinct Word.word with any wrong point, first-seen order
 *   phasePassed(r: PhaseRecord | undefined): boolean                 // best ≥ 80
 *   PASS_PERCENT = 80
 * The default storage is window.localStorage when available (guard typeof window / try-catch).
 */
