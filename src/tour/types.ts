/**
 * The new app ("Gánh hát Mực", docs/ban-moi/ke-hoach.md): the contract between its parts.
 *   course/  the lessons, the run of one lesson, progress (pure logic)
 *   cast/    still pictures of what each character leaves behind in the land
 *   land/    the home screen: one land per chapter
 *   stage/   the show: one lesson of five characters
 */
import type { BundleCharacter, Word } from '../core'

/** 'level.chapter.lesson', as in docs/ban-moi/bai-hoc.json. */
export type LessonId = string

export interface Lesson {
  id: LessonId
  title: string
  /** Five characters, in teaching order. */
  chars: string[]
  /** Short sentences made of known characters only. */
  sentences: { zh: string; vi: string }[]
}

export interface Chapter {
  /** 'level.chapter' */
  id: string
  title: string
  lessons: Lesson[]
}

/** What the learner's cards say about a lesson: nothing of it is stored apart. */
export interface LessonProgress {
  /** Characters that have a card (studied) or are marked known. */
  learned: string[]
  done: boolean
}

export interface LandProps {
  chapter: Chapter
  progress: Record<LessonId, LessonProgress>
  /** The lesson to play next; null once the chapter is done. */
  current: LessonId | null
  streak: number
  /** Characters of this land that are due for review. */
  due: string[]
  /** Set right after a show: these grow while the learner watches. */
  growing: string[]
  onGrown: () => void
  onPlay: (id: LessonId) => void
  /** A thing in the land was tapped: its scene plays again. */
  onOpenChar: (hanzi: string) => void
}

export interface ShowProps {
  chapter: Chapter
  lesson: Lesson
  characters: ReadonlyMap<string, BundleCharacter>
  words: readonly Word[]
  /** Left before the end. Cards already made stay. */
  onExit: () => void
  /** After the curtain call: the characters learned in this show. */
  onFinish: (learned: string[]) => void
}
