// Hôm nay's side of Mực's soul. Loaded after the page is usable, so it draws nothing: it works out the face and the
// words and hands them to TodayView, which keeps the one seat (swapping seats would make him blink).
import { useEffect, useImperativeHandle, useMemo, useRef, useState, type Ref, type RefObject } from 'react'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { useNow } from '../../learn/daily'
import { dayKey } from '../../learn/srs'
import { inkBurst } from '../../motion/fx'
import { lastSession } from '../bus'
import { warm } from '../cast/intent'
import { useSeated } from '../seats'
import { AWAY_DAYS, isNight } from '../soul/brain'
import { badSession } from './lines'
import { shiftTold } from '../cast/duty'
import { choose, decide, greet, greeted, linesOf, remember, shiftRemark } from './persona'
import { fill, todayMoment, type Facts } from './speak'
import { useMind, type Mind, type MindInput } from './useMind'

export interface TodayFace {
  mood: Mind['mood']
  wear: Mind['wear']
  prop: Mind['prop']
  look: Mind['look']
  /** A passing remark that takes the bubble's place for a few seconds. */
  said: { text: string; asked: boolean } | null
  /** A persona's headline, in place of Mực's. '' while there is none. */
  head: string
}

export type TodayHands = Pick<Mind, 'poke' | 'grab' | 'land'>

const SAID_MS = 5000
/** The own face waits for the arrival (and for the cheer, on the day's last character). */
const OWN_AFTER_MS = { hello: 900, done: 2800 }

type Props = Omit<MindInput, 'view' | 'talking' | 'say' | 'subject' | 'stage' | 'left' | 'due'> & {
  left: number
  due: number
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
    stage: () => seat.current?.querySelector<HTMLElement>('.seat') ?? null,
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

  // ---------- a persona's headline ----------

  const who = useSeated()
  const id = who?.persona.id ?? 0
  const now = useNow()
  const hour = new Date(now).getHours()
  const day = dayKey(now)
  const { done, left, due, daysAway, paused } = facts
  // Somebody else sat here until just now: that is said first, when nothing more pressing is.
  const shift = useMemo(() => (who ? shiftRemark(who) : null), [id])
  const numbers: Facts = { hour, done, left, due, away: daysAway, who: shift?.who }
  const [opened] = useState(done)
  const toGreet = useMemo(() => !!id && !greeted(id), [id, day])
  const moment = todayMoment({
    hour, night: isNight(hour), done, left, away: daysAway >= AWAY_DAYS, learnedNow: done > opened,
    forgot: badSession(lastSession, now), greet: toGreet,
  })
  const remarking = !!shift && (moment === 'hello' || moment === 'idle')
  // Drawn by lot once per moment, then only its numbers change.
  const headline = useMemo(() => (who ? choose(remarking ? shift.lines : linesOf(who, moment), numbers) : null), [id, moment, !left, !due])
  const head = (headline && fill(headline, numbers)) || ''
  useEffect(() => {
    if (headline) remember(headline)
  }, [headline])
  useEffect(() => {
    setSaid(null)
    if (!id || paused) return
    if (moment === 'hello') greet(id)
    if (remarking) shiftTold()
    if (moment !== 'hello' && moment !== 'done') return
    const t = window.setTimeout(mind.showOwn, OWN_AFTER_MS[moment])
    return () => window.clearTimeout(t)
  }, [id, moment, paused])

  /** A tap asks for another one: from this moment, or passing the time. */
  const another = () => {
    if (!who) return
    const intent = decide(who, { hour, back: moment === 'back' })
    const line = choose([...linesOf(who, moment), ...(moment === 'idle' ? [] : linesOf(who, 'idle'))].filter((l) => l !== headline), numbers, { warm: warm(intent) })
    if (!line) return
    remember(line)
    setSaid({ text: fill(line, numbers)!, asked: true })
  }
  useImperativeHandle(ref, () => ({
    poke: (how) => {
      const dealt = mind.poke(how)
      if (dealt || !id || how !== 'tap') return dealt
      another()
      return true
    },
    grab: mind.grab,
    land: mind.land,
  }))

  useEffect(() => {
    if (!said) return
    const t = window.setTimeout(() => setSaid(null), SAID_MS)
    return () => window.clearTimeout(t)
  }, [said])
  useEffect(() => {
    if (facts.paused) setSaid(null)
  }, [facts.paused])

  const face: TodayFace = { mood: mind.mood, wear: mind.wear, prop: mind.prop, look: mind.look, said, head }
  const key = JSON.stringify(face)
  const latest = useRef(face)
  latest.current = face
  useEffect(() => onFace(latest.current), [key, onFace])
  useEffect(() => () => onFace(null), [onFace])
  return null
}
