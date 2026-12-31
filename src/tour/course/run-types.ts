/**
 * What the show (src/tour/stage/) draws: one lesson, step by step. `useLessonRun` (./useLessonRun)
 * returns a LessonRun; draw `step` by its `kind` and call the matching action.
 *
 *   open → (guess → reveal, with 'quiz' recall after the 2nd and 4th character)
 *        → quiz drill → word (2 to 4) → book (one per character) → surf (optional) → curtain
 */
import type { BundleCharacter, Word } from '../../core'
import type { Chapter } from '../types'

export interface CharCard {
  hanzi: string
  /** Lower case, as in the dictionary ('nhân'); '' when it has none. */
  hanViet: string
  pinyin: string
  /** Short, one idea: for buttons and the reveal. */
  meaning: string
  fullMeaning: string
  /**
   * Second of the acting (the engine's `ta`, after the character has turned into squids) that shows
   * the meaning best, for a still picture or for the 'scene-to-char'
   * question. null: the scene writes the answer (speech bubble) or does not tell it, so it is never
   * used as a question.
   */
  still: number | null
  /** The scene draws words (a bubble) that give the answer away: hide or cover them while guessing. */
  spoils: boolean
}

export interface Option {
  /** Whose scene to act when this one is picked. */
  hanzi: string
  /** What the button says: a short meaning, or the character itself. */
  text: string
}

interface Base {
  /** Changes whenever a new screen starts: use as React key or animation trigger. */
  key: string
}

/** The curtain opens on the lesson title. `next()`. */
export interface OpenStep extends Base {
  kind: 'open'
  title: string
}

/** The scene plays without words; three meanings. `choose(i)` goes to the reveal. Never scored. */
export interface GuessStep extends Base {
  kind: 'guess'
  hanzi: string
  /** 0-based, among the characters taught in this show. */
  index: number
  total: number
  options: Option[]
  answer: number
}

/** The scene flows back into the character; hanzi, Hán Việt, pinyin, sound. `next()`. */
export interface RevealStep extends Base {
  kind: 'reveal'
  hanzi: string
  index: number
  total: number
  options: Option[]
  answer: number
  /** What was guessed. */
  chosen: number
}

/**
 * 'char-to-meaning': the character, four meanings.
 * 'scene-to-char': the scene (or its still at CharCard.still), four characters.
 * `choose(i)` sets `chosen`: show right or wrong (wrong: act `options[chosen].hanzi`), then `next()`.
 */
export interface QuizStep extends Base {
  kind: 'quiz'
  /** 'recall' right after two new characters; 'drill' is "nhắc vở". */
  phase: 'recall' | 'drill'
  mode: 'char-to-meaning' | 'scene-to-char'
  /** The character asked. */
  hanzi: string
  options: Option[]
  answer: number
  chosen: number | null
  /** This question came back because it was missed. */
  retry: boolean
  /** Set with a wrong `chosen`: this character was missed before, show its memory aid. */
  remind?: boolean
}

/** Prompt is Hán Việt + meaning; tap the tiles in order with `pick(tileIndex)`; once `solved`, `next()`. */
export interface WordStep extends Base {
  kind: 'word'
  word: string
  pinyin: string
  hanViet: string
  meaning: string
  tiles: string[]
  /** Tiles already in place. */
  used: boolean[]
  /** One slot per character of the word; null = still empty. */
  slots: (string | null)[]
  /** The tile just tapped wrongly (shake it); null after a right tap. */
  wrong: number | null
  /** Wrong taps so far: a change replays the shake even on the same tile. */
  misses: number
  /** A wrong tile was tapped at some point: show each character's Hán Việt as help. */
  missed: boolean
  solved: boolean
  index: number
  total: number
}

/** Close the notebook: only the character. `flip()`, then `grade(remembered)`, which makes the review card. */
export interface BookStep extends Base {
  kind: 'book'
  hanzi: string
  flipped: boolean
  index: number
  total: number
}

/**
 * "Lướt sóng một chút không?": one character or two-character word of the lesson, said aloud if the
 * learner wants to. `next()` once tried or passed over; nothing depends on it.
 */
export interface SurfStep extends Base {
  kind: 'surf'
  /** The character or word to say. */
  hanzi: string
  pinyin: string
  hanViet: string
  meaning: string
  /** As on the curtain call: leaving here still hands them over. */
  learned: string[]
}

/** Curtain call. The view calls ShowProps.onFinish(step.learned). */
export interface CurtainStep extends Base {
  kind: 'curtain'
  /** Characters that got their review card in this show (empty for a replay). */
  learned: string[]
  /** Words built in this show. */
  words: string[]
}

export type LessonStep = OpenStep | GuessStep | RevealStep | QuizStep | WordStep | BookStep | SurfStep | CurtainStep

export interface LessonRun {
  step: LessonStep
  /** 0..1, never goes back. */
  progress: number
  /** Characters taught in this show: the missing ones of the lesson, or all five on a replay. */
  chars: string[]
  /** The lesson was already done: nothing is written to the review cards. */
  replay: boolean
  /** Text for any character named by a step or an option. */
  card: (hanzi: string) => CharCard
  /** Scenes to build ahead, the one on screen (if any) first. */
  scenes: string[]
  /** 'guess' and 'quiz'. */
  choose: (option: number) => void
  /** 'open', 'reveal', answered 'quiz', solved 'word', 'surf'. */
  next: () => void
  /** 'word'. */
  pick: (tile: number) => void
  /** 'book'. */
  flip: () => void
  /** 'book', after flip(). */
  grade: (remembered: boolean) => void
}

export interface LessonRunOptions {
  /** The chapter of the lesson: words may use the characters of its earlier lessons. */
  chapter: Chapter
  characters: ReadonlyMap<string, BundleCharacter>
  words: readonly Word[]
  /** For tests. */
  rng?: () => number
}
