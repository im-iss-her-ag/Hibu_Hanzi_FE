import { useCallback, useMemo, useRef, useState } from 'react'
import { getLearnData } from '../../learn/srs'
import type { Lesson } from '../types'
import { play } from './commit'
import { charCard, scenesAhead, startRun, type Action } from './engine'
import { micRefused, watchMic } from './mic'
import type { LessonRun, LessonRunOptions } from './run-types'

export type { LessonRun, LessonRunOptions } from './run-types'

watchMic()

/**
 * Runs one lesson. The script is written once, when the component mounts (from the cards as they are
 * then): key the component by lesson.id to start another.
 */
export function useLessonRun(lesson: Lesson, options: LessonRunOptions): LessonRun {
  const [state, setState] = useState(() => startRun({ ...options, lesson, learn: getLearnData(), surf: !micRefused() }))
  // Two taps before React renders again must see each other: the ref moves first.
  const live = useRef(state)
  const act = useCallback((a: Action) => {
    const next = play(live.current, a)
    if (next === live.current) return
    live.current = next
    setState(next)
  }, [])

  const actions = useMemo(
    () => ({
      choose: (option: number) => act({ type: 'choose', option }),
      next: () => act({ type: 'next' }),
      pick: (tile: number) => act({ type: 'pick', tile }),
      flip: () => act({ type: 'flip' }),
      grade: (remembered: boolean) => act({ type: 'grade', remembered }),
    }),
    [act],
  )
  const card = useCallback((hanzi: string) => charCard(options.characters, hanzi), [options.characters])
  const scenes = useMemo(() => scenesAhead(state), [state])

  return { step: state.queue[0], progress: state.progress, chars: state.chars, replay: state.replay, card, scenes, ...actions }
}
