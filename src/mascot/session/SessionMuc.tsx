// Mực in the header of a session: he watches the card, reacts to the answers, and now and then says a few words.
// The screen only tells him which card is up; the answers reach him over the bus.
import { useCallback, useEffect, useRef, useState } from 'react'
import { dayKey } from '../../learn/srs'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { usePlayPrefs } from '../../motion/prefs'
import { onMuc, type Where } from '../bus'
import { MucSeat, type Poke } from '../seat'
import { getSoul, useSeated, type Trip } from '../seats'
import { advance, LINE_MAX, newSession, nextChange, view, type Noun, type SessionEvent } from './session'
import { countDay } from '../cast/duty'
import type { Actor } from '../companion/actor'
import { useDress } from './useDress'
import './session.css'

export interface SessionMucProps {
  where: Where
  noun: Noun
  /** Position of the card on screen. Going back means the last answer was undone. */
  card: number
  /** Cards still to answer, this one included. */
  left: number
}

/** The card is below him and to the left. */
const AT_CARD = { x: -0.6, y: 0.8 }
/** Somebody else is on the way: no words of Mực's in their place. */
const QUIET: Actor = { words: () => null, face: (mood) => mood }

export function SessionMuc(props: SessionMucProps) {
  return usePlayPrefs().mascot ? <Seated {...props} /> : null
}

function Seated({ where, noun, card, left }: SessionMucProps) {
  const [session, setSession] = useState(() => newSession(noun, Date.now()))
  // undefined = Mực himself.
  const who = useSeated()
  const [actor, setActor] = useState<Actor>()
  useEffect(() => {
    let on = true
    setActor(who === null ? undefined : QUIET)
    if (who) void import('../companion/actor').then((m) => on && setActor(m.sessionActor(who, LINE_MAX)), () => {})
    return () => {
      on = false
    }
  }, [who])
  const acting = useRef(actor)
  acting.current = who === null ? undefined : (actor ?? QUIET)
  // Not an updater: a persona draws its words by lot, once.
  const latest = useRef(session)
  const send = useCallback((e: SessionEvent) => {
    latest.current = advance(latest.current, e, Date.now(), new Date().getHours(), acting.current?.words)
    setSession(latest.current)
  }, [])
  const host = useRef<HTMLSpanElement>(null)
  /** Off his seat in the learner's hand: no words over an empty chair. */
  const [out, setOut] = useState(false)

  // The first card waits for a persona's voice: what it has to say comes with that card.
  const ready = who === null || (!!actor && actor !== QUIET)
  const seen = useRef<number | null>(null)
  useEffect(() => {
    const was = seen.current
    if (!ready || was === card) return
    seen.current = card
    if (was !== null && card < was) send({ type: 'undo' })
    else send({ type: 'card', left })
  }, [card, left, send, ready])

  useEffect(() => onMuc((e) => {
    // A day with whoever is on the seat.
    if (acting.current && (e.type === 'answer' || e.type === 'learned')) countDay(dayKey())
    if (e.type === 'answer' && e.where === where) send({ type: 'answer', right: e.right })
    else if (e.type === 'learned' && where === 'learn') send({ type: 'added' })
  }), [where, send])

  useEffect(() => {
    const act = () => send({ type: 'act' })
    // The stroke box has its own "Viết" switch: look at it after the click has landed.
    let check = 0
    const click = () => {
      window.clearTimeout(check)
      check = window.setTimeout(() => send({ type: 'write', on: !!host.current?.closest('[role="dialog"]')?.querySelector('.st-writer[data-mode="quiz"]') }))
    }
    const back = () => {
      if (!document.hidden) send({ type: 'back' })
    }
    const opts = { capture: true, passive: true }
    const actions = ['pointerdown', 'keydown', 'wheel'] as const
    actions.forEach((t) => window.addEventListener(t, act, opts))
    if (where === 'learn') window.addEventListener('click', click, opts)
    document.addEventListener('visibilitychange', back)
    return () => {
      window.clearTimeout(check)
      actions.forEach((t) => window.removeEventListener(t, act, opts))
      window.removeEventListener('click', click, opts)
      document.removeEventListener('visibilitychange', back)
    }
  }, [where, send])

  // One timer for the next change of face or words; none while nobody can see.
  useEffect(() => {
    if (document.hidden) return
    const at = nextChange(session, Date.now())
    if (at === null) return
    const t = window.setTimeout(() => send({ type: 'tick' }), at - Date.now() + 16)
    return () => window.clearTimeout(t)
  }, [session, send])

  const { hops } = session
  useEffect(() => {
    if (!hops || prefersReducedMotion()) return
    host.current?.animate?.(
      [{ translate: '0', scale: '1' }, { translate: '0 2px', scale: '1.1 0.88', offset: 0.2 }, { translate: '0 -12px', scale: '0.94 1.08', offset: 0.55 }, { translate: '0', scale: '1.08 0.92', offset: 0.82 }, { translate: '0', scale: '1' }],
      { duration: 560, easing: 'ease-out' },
    )
  }, [hops])

  const onPoke = (how: Poke) => {
    const temper = getSoul()?.temper
    // Stroking is counted by the seat itself.
    const mood = how === 'tap' ? temper?.add('poke') : temper?.mood()
    send({ type: 'poke', how, cross: !!mood && mood !== 'fun' })
  }
  const onLand = (trip: Trip) => {
    setOut(false)
    send({ type: 'landed', thrown: trip.kind === 'thrown', splats: trip.splats, cross: trip.mood !== 'fun' })
  }

  const look = view(session, Date.now(), new Date().getHours())
  // In a lesson he darkens with every character learned.
  const { ink, wear } = useDress(look.wear)
  const mood = acting.current?.face(look.mood) ?? look.mood
  return (
    <span ref={host} className="smuc" data-mood={mood} data-tilt={look.tilt ? '' : undefined}>
      {look.say && !out && <span key={look.say} className="smuc-say" aria-hidden="true">{look.say}</span>}
      <MucSeat
        mood={mood}
        wear={wear}
        ink={ink}
        look={AT_CARD}
        tilt={look.tilt}
        className="smuc-seat"
        onPoke={onPoke}
        onGrab={() => setOut(true)}
        onLand={onLand}
        // Keep the focus where it was: Space and Enter go on answering the card.
        button={{ 'aria-label': who?.persona.name ?? 'Mực', onMouseDown: (e) => e.preventDefault(), 'data-testid': 'session-muc' }}
      />
    </span>
  )
}
