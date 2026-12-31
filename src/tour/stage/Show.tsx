// One lesson of five characters, from the curtain opening to the curtain call.
import { useLessonRun } from '../course/useLessonRun'
import type { ShowProps } from '../types'
import { ShowView } from './ShowView'

function OneShow({ chapter, lesson, characters, words, onExit, onFinish }: ShowProps) {
  const run = useLessonRun(lesson, { chapter, characters, words })
  return <ShowView run={run} title={lesson.title} lessonId={lesson.id} words={words} onExit={onExit} onFinish={onFinish} />
}

/** The script of a run is written once: another lesson starts another one. */
export function Show(props: ShowProps) {
  return <OneShow key={props.lesson.id} {...props} />
}

export default Show
