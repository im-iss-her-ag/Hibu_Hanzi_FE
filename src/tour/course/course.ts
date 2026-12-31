/** The curriculum: levels → chapters → lessons of five characters. Loaded on demand (its own chunk). */
import type { Chapter } from '../types'

export interface Level {
  level: number
  title: string
  chapters: Chapter[]
}

/** As written by docs/ban-moi/cong-cu/xuat-giao-trinh.mjs: a lesson is [id, title, chars, ...[zh, vi]]. */
export type RawCourse = { level: number; title: string; chapters: { id: string; title: string; lessons: unknown[][] }[] }[]

export function parseCourse(raw: RawCourse): Level[] {
  return raw.map((l) => ({
    level: l.level,
    title: l.title,
    chapters: l.chapters.map((c) => ({
      id: c.id,
      title: c.title,
      lessons: c.lessons.map((row) => {
        const [id, title, chars, ...sentences] = row as [string, string, string, ...[string, string][]]
        return { id, title, chars: Array.from(chars), sentences: sentences.map(([zh, vi]) => ({ zh, vi })) }
      }),
    })),
  }))
}

let course: Promise<Level[]> | null = null

export function loadCourse(): Promise<Level[]> {
  return (course ??= import('./course.json').then(
    (m) => parseCourse(m.default as unknown as RawCourse),
    (error: unknown) => {
      course = null // offline: try again next time
      throw error
    },
  ))
}

/** 'level.chapter', e.g. '1.1'. */
export async function loadChapter(id: string): Promise<Chapter | null> {
  for (const level of await loadCourse()) for (const chapter of level.chapters) if (chapter.id === id) return chapter
  return null
}
