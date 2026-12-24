// Everything meeting people may depend on, gathered from where it is kept.
import { useEffect, useMemo } from 'react'
import type { Word } from '../../core'
import { useFlash } from '../../flashcard/engine/live'
import { phasePassed } from '../../flashcard/engine/store'
import { useDaily } from '../../learn/daily'
import { countReadable, studiedChars } from '../../learn/readable'
import { useLearnData } from '../../learn/srs'
import { note, useDeeds } from './deeds'
import { useCast } from './duty'
import type { Life } from './unlock'

/** `words`: the dictionary, where it is at hand; elsewhere the most ever counted stands in. */
export function useLife(words?: readonly Word[]): Life {
  const learn = useLearnData()
  const cast = useCast()
  const deeds = useDeeds()
  const daily = useDaily()
  const flash = useFlash()
  const readable = useMemo(() => (words?.length ? countReadable(studiedChars(learn), words) : 0), [learn, words])
  useEffect(() => {
    if (readable > deeds.words) note({ words: readable })
  }, [readable, deeds.words])
  return useMemo(() => {
    const reached = Object.entries(daily.days).filter(([, a]) => a.n >= daily.goal).map(([k]) => k)
    return {
      learn, cast, deeds,
      passed: Object.values(flash.phases).some(phasePassed),
      // Days counted when they happened too: a goal raised later takes none of them back.
      goals: new Set([...deeds.goal, ...reached]).size,
      words: Math.max(readable, deeds.words),
      now: Date.now(),
    }
  }, [learn, cast, deeds, daily, flash, readable])
}
