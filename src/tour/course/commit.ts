/** The only place a lesson writes: one review card per character, never a second time. */
import { learnNewToday } from '../../learn/daily'
import { getLearnData } from '../../learn/srs'
import { isStudied } from './progress'
import { reduce, type Action, type RunState } from './engine'

/** reduce(), plus the card when the notebook question is answered. */
export function play(s: RunState, a: Action): RunState {
  const next = reduce(s, a)
  const step = s.queue[0]
  if (next !== s && a.type === 'grade' && step.kind === 'book' && !s.replay && !isStudied(step.hanzi, getLearnData())) {
    learnNewToday(step.hanzi, a.remembered)
  }
  return next
}
