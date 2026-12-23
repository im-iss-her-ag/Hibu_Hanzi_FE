// The same Mực away from Hôm nay: as pale or as dark as today's lessons made him, and still in his festival hat.
import { useMemo } from 'react'
import { useDaily, useNow } from '../../learn/daily'
import { dayKey, useLearnData } from '../../learn/srs'
import { dressed } from '../soul/brain'
import { festival } from '../soul/calendar'
import type { Wear } from '../soul/rig'

const NONE: readonly Wear[] = []

/** `wear` = what this screen puts on him. A headband he has earned stays on, whatever the season. */
export function useDress(wear: readonly Wear[] = NONE): { ink: number; wear: readonly Wear[] } {
  const learn = useLearnData()
  const { goal } = useDaily()
  const now = useNow()
  const day = dayKey(now)
  const season = useMemo(() => festival(new Date(now)), [day])
  const ink = Math.min(1, (learn.newIntroduced[day] ?? 0) / goal)
  return { ink, wear: wear.includes('band') ? wear : dressed(wear, season).wear }
}
