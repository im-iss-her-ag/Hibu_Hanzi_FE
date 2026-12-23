// Hôm nay's side of Mực's soul. Loaded after the page is usable, so it draws nothing: it works out the face and the
// words and hands them to TodayView, which keeps the one seat (swapping seats would make him blink).
import { useEffect, useImperativeHandle, useRef, useState, type Ref, type RefObject } from 'react'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { inkBurst } from '../../motion/fx'
import { useMind, type Mind, type MindInput } from './useMind'

export interface TodayFace {
  mood: Mind['mood']
  wear: Mind['wear']
  prop: Mind['prop']
  look: Mind['look']
  /** A passing remark that takes the bubble's place for a few seconds. */
  said: { text: string; asked: boolean } | null
}

export type TodayHands = Pick<Mind, 'poke' | 'grab' | 'land'>

const SAID_MS = 5000

type Props = Omit<MindInput, 'view' | 'talking' | 'say' | 'subject'> & {
  ref: Ref<TodayHands>
  onFace: (face: TodayFace | null) => void
  /** Where he sits, for the burst and the swelling when he comes back to life. */
  seat: RefObject<HTMLDivElement | null>
}

export default function TodayMind({ ref, onFace, seat, ...facts }: Props) {
  const [said, setSaid] = useState<TodayFace['said']>(null)
  const mind = useMind({
    ...facts,
    view: 'today',
    talking: !!said,
    say: (text, asked) => setSaid({ text, asked }),
    onRevive: () => {
      const el = seat.current
      if (!el || prefersReducedMotion()) return
      // From flat and dry to plump, past it, and back.
      el.querySelector('.seat-pose')?.animate(
        [{ scale: '1.3 0.45' }, { scale: '0.86 1.2', offset: 0.45 }, { scale: '1.08 0.93', offset: 0.72 }, { scale: '1 1' }],
        { duration: 620, easing: 'ease-out' },
      )
      inkBurst(el, { count: 20, spread: 120 })
    },
  })
  useImperativeHandle(ref, () => ({ poke: mind.poke, grab: mind.grab, land: mind.land }))

  useEffect(() => {
    if (!said) return
    const t = window.setTimeout(() => setSaid(null), SAID_MS)
    return () => window.clearTimeout(t)
  }, [said])
  useEffect(() => {
    if (facts.paused) setSaid(null)
  }, [facts.paused])

  const face: TodayFace = { mood: mind.mood, wear: mind.wear, prop: mind.prop, look: mind.look, said }
  const key = JSON.stringify(face)
  const latest = useRef(face)
  latest.current = face
  useEffect(() => onFace(latest.current), [key, onFace])
  useEffect(() => () => onFace(null), [onFace])
  return null
}
