/** Progress is read off the review cards: nothing about lessons is stored. */
import type { LearnData } from '../../learn/srs'
import type { Chapter, Lesson, LessonId, LessonProgress } from '../types'

/** Studied (graded or introduced) or marked known. A card only added by hand does not count. */
export function isStudied(hanzi: string, learn: Pick<LearnData, 'cards' | 'known'>): boolean {
  if (Object.hasOwn(learn.known, hanzi)) return true
  const c = learn.cards[hanzi]
  return !!c && (c.reps > 0 || c.state === 'review')
}

export function lessonProgress(lesson: Lesson, learn: LearnData): LessonProgress {
  const learned = lesson.chars.filter((h) => isStudied(h, learn))
  return { learned, done: learned.length === lesson.chars.length }
}

export function chapterProgress(chapter: Chapter, learn: LearnData): Record<LessonId, LessonProgress> {
  return Object.fromEntries(chapter.lessons.map((l) => [l.id, lessonProgress(l, learn)]))
}

/** The first lesson that is not done; null once the chapter is. */
export function currentLesson(chapter: Chapter, learn: LearnData): LessonId | null {
  return chapter.lessons.find((l) => !lessonProgress(l, learn).done)?.id ?? null
}

/** The chapter's characters that are due today, most overdue first. */
export function dueInChapter(chapter: Chapter, learn: LearnData, now = Date.now()): string[] {
  const end = new Date(now)
  end.setHours(23, 59, 59, 999)
  const due: [string, number][] = []
  for (const lesson of chapter.lessons)
    for (const h of lesson.chars) {
      const c = learn.cards[h]
      if (c && !(c.state === 'new' && c.reps === 0) && c.due <= end.getTime()) due.push([h, c.due])
    }
  return due.sort((a, b) => a[1] - b[1]).map((x) => x[0])
}
