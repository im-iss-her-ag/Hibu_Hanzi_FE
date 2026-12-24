// The part of Mực that is the same on every screen: how he rests (brain), his small habits, and what he does when he
// is poked, petted, picked up or thrown. The screen owns the bubble; this hands it the words.
import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { useNow } from '../../learn/daily'
import { lastSession, onMuc } from '../bus'
import { baseline, faceFor, halfLife, moved, restingMood, type Happening, type Point } from '../cast/feel'
import { warm } from '../cast/intent'
import { playTrick } from '../cast/tricks'
import type { Moment } from '../cast/types'
import type { Poke } from '../seat'
import { getSoul, useSeated, type Trip } from '../seats'
import { AWAY_DAYS, DWELL, isNight, NAP, restingLook, type Rest, type View } from '../soul/brain'
import { festival } from '../soul/calendar'
import { useFidget } from '../soul/fidgets'
import type { SoulMood, Wear } from '../soul/rig'
import { badSession } from './lines'
import { bondWith, decide, speak, takeOwnFace, tricked, trickRested } from './persona'
import { createTeller, tripReaction, type Reaction } from './reactions'

/** One teller for the whole visit: a line heard on Hôm nay is not repeated in the corner. */
const tell = createTeller()

const PEEK_MS = 8000
const SULK_MS = 8000
const TICKLE_WINDOW_MS = 5000
const TICKLE = 5
const ANNOYED = 10
const OWN_MS = 2600
/** Now and then, in the middle of nothing, a persona shows off: its trick one idle moment in five, its face rarer. */
const TRICK_CHANCE = 0.2
const OWN_CHANCE = 0.08

/** Which of a persona's moments stands in for Mực's reaction, and whether it has to be said. The rest: face only. */
const CUE: Partial<Record<Reaction, { moment: Moment; always?: boolean }>> = {
  grab: { moment: 'thrown', always: true },
  pet: { moment: 'idle' },
  wake: { moment: 'late', always: true },
  wakeDone: { moment: 'late', always: true },
  dry: { moment: 'back', always: true },
  revive: { moment: 'learned', always: true },
  forgot: { moment: 'slips', always: true },
}

export interface MindInput {
  view: View
  ink: number
  done: number
  daysAway: number
  firstVisit: boolean
  /** New characters still to learn today / review cards waiting: a persona may name them. */
  left?: number
  due?: number
  /** Study view: the character on screen. Staring at it too long is noticed. */
  subject?: string | null
  /** The seat's element, for a persona's trick. */
  stage?: () => HTMLElement | null
  /** Covered by a dialog or a session: nothing moves and nobody is staring. */
  paused: boolean
  /** A passing remark is showing: no habits on top of it. */
  talking: boolean
  /** Words for the bubble. `asked` = the learner tapped for them. */
  say: (text: string, asked: boolean) => void
  /** A small jump for joy, where the face alone is too quiet. */
  onHop?: () => void
  /** Back from dried out, and sitting on his seat again. */
  onRevive?: () => void
}

export interface Mind {
  mood: SoulMood
  wear: readonly Wear[]
  prop: Rest['prop']
  look: { x: number; y: number } | undefined
  /** A reaction face is on: it beats the mood of whatever line is showing. */
  acting: boolean
  /** How far up the dwell ladder: 0, 90, 150, 240 or 300. */
  dwell: number
  /** Seconds on the character so far. */
  dwellSeconds: () => number
  /** Returns true when he had something of his own to say about it. */
  poke: (how: Poke) => boolean
  grab: () => void
  land: (trip: Trip) => void
  /** The persona's own face, if it has not worn it too often lately. */
  showOwn: () => void
}

/** A flag that drops by itself. */
function useBrief(): [boolean, (ms: number) => void] {
  const [on, setOn] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const set = useCallback((ms: number) => {
    window.clearTimeout(timer.current)
    setOn(ms > 0)
    if (ms > 0) timer.current = window.setTimeout(() => setOn(false), ms)
  }, [])
  return [on, set]
}

/** True once there has been no input of any kind for `ms`. */
function useIdle(ms: number): boolean {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    let last = Date.now()
    let timer = 0
    let dozing = false
    const wait = (left: number) => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const quiet = Date.now() - last
        if (quiet < ms) return wait(ms - quiet)
        dozing = true
        setIdle(true)
      }, left)
    }
    const input = () => {
      last = Date.now()
      if (!dozing) return
      dozing = false
      setIdle(false)
      wait(ms)
    }
    const visibility = () => {
      window.clearTimeout(timer)
      if (document.hidden) return
      input()
      wait(ms)
    }
    const events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'scroll'] as const
    events.forEach((e) => window.addEventListener(e, input, { capture: true, passive: true }))
    document.addEventListener('visibilitychange', visibility)
    wait(ms)
    return () => {
      window.clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, input, { capture: true }))
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [ms])
  return idle
}

/** Keys that only move around what is being read. */
const READING_KEYS = new Set(['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'Escape', 'PageUp', 'PageDown', 'Home', 'End'])

/**
 * How long one subject has been stared at. Reading and scrolling do not count as doing something; a click, a tap, a
 * pen stroke or a key does (a finger that scrolls ends in pointercancel, never pointerup). Poking Mực does not either.
 */
function useDwell(subject: string | null | undefined, paused: boolean, onBreak: () => void) {
  const [stage, setStage] = useState(0)
  const since = useRef(Date.now())
  const reached = useRef(0)
  const broke = useRef(onBreak)
  broke.current = onBreak
  useEffect(() => {
    if (!subject || paused) return
    let timers: number[] = []
    const stop = () => {
      timers.forEach((t) => window.clearTimeout(t))
      timers = []
    }
    const start = () => {
      stop()
      since.current = Date.now()
      reached.current = 0
      setStage(0)
      if (document.hidden) return
      timers = Object.values(DWELL).map((s) =>
        window.setTimeout(() => {
          reached.current = s
          setStage(s)
        }, s * 1000),
      )
    }
    const act = (e: Event) => {
      if ((e.target as Element | null)?.closest?.('.seat, .cp, .fly') || (e instanceof KeyboardEvent && READING_KEYS.has(e.key))) return
      if (reached.current) broke.current()
      start()
    }
    start()
    window.addEventListener('pointerup', act, true)
    window.addEventListener('keydown', act, true)
    // Away from the tab is not looking at the character.
    document.addEventListener('visibilitychange', start)
    return () => {
      stop()
      window.removeEventListener('pointerup', act, true)
      window.removeEventListener('keydown', act, true)
      document.removeEventListener('visibilitychange', start)
    }
  }, [subject, paused])
  // Another character: the ladder starts again, with a hop if he had already started to judge.
  useEffect(
    () => () => {
      if (reached.current) broke.current()
      reached.current = 0
      setStage(0)
    },
    [subject],
  )
  const seconds = useCallback(() => (Date.now() - since.current) / 1000, [])
  return { stage: subject && !paused ? stage : 0, seconds }
}

export function useMind({ view, ink, done, daysAway, firstVisit, left, due, subject, paused, talking, stage, say, onHop, onRevive }: MindInput): Mind {
  const now = useNow()
  // null = Mực himself; undefined = somebody else is on the way, so not a word from Mực.
  const who = useSeated()
  const facts = useRef({ hour: 0, done, left, due, away: daysAway })
  facts.current = { hour: new Date(now).getHours(), done, left, due, away: daysAway }
  const seated = useRef(who)
  seated.current = who
  const scene = useRef(stage)
  scene.current = stage
  const idle = useIdle(NAP[view] * 1000)
  const [sulking, sulk] = useBrief()
  const [peeked, peek] = useBrief()
  const [act, setAct] = useState<SoulMood | null>(null)
  const actTimer = useRef(0)
  const face = useCallback((mood: SoulMood, ms: number) => {
    window.clearTimeout(actTimer.current)
    setAct(mood)
    actTimer.current = window.setTimeout(() => setAct(null), ms)
  }, [])
  useEffect(() => () => window.clearTimeout(actTimer.current), [])

  // ---------- how a persona feels about it ----------

  /** Where the last event pushed it; it cools from there. */
  const [felt, setFelt] = useState<{ id: number; at: Point; since: number } | null>(null)
  const stir = useCallback((event: Happening) => {
    const p = seated.current
    if (!p) return null
    setFelt({ id: p.persona.id, at: moved(p.persona, event), since: Date.now() })
    return faceFor(p.persona, event)
  }, [])
  // Look again as it wears off.
  const [, setCooling] = useState(0)
  useEffect(() => {
    if (!felt || !who) return
    let times = 0
    const timer = window.setInterval(() => {
      setCooling((n) => n + 1)
      if (++times === 8) window.clearInterval(timer)
    }, (halfLife(who.persona) * 1000) / 2)
    return () => window.clearInterval(timer)
  }, [felt, who])

  const [pose, setPose] = useState<SoulMood | null>(null)
  const words = useRef(say)
  words.current = say
  const showOwn = useCallback(() => {
    if (seated.current && takeOwnFace()) face('own', OWN_MS)
  }, [face])
  /** Its trick, or failing that its own face. */
  const showOff = useCallback((): boolean => {
    const p = seated.current
    const el = scene.current?.()
    if (p && el && trickRested() && !prefersReducedMotion() && playTrick(p.persona.id, { seat: el, pose: setPose, say: (text) => words.current(text, false) })) {
      tricked()
      return true
    }
    if (!p || !takeOwnFace()) return false
    face('own', OWN_MS)
    return true
  }, [face])
  const idleMoment = useCallback(() => {
    if (!seated.current) return false
    const roll = Math.random()
    if (roll < TRICK_CHANCE) return trickRested() && showOff()
    if (roll > 1 - OWN_CHANCE && takeOwnFace()) {
      face('own', OWN_MS)
      return true
    }
    return false
  }, [face, showOff])

  /** True when it has been dealt with, even by keeping quiet. */
  const remark = useCallback((kind: Reaction, asked = false, n = 0): boolean => {
    const p = seated.current
    if (p === null) {
      const text = tell(kind, n)
      if (text) words.current(text, asked)
      return !!text
    }
    const cue = CUE[kind]
    if (!p || !cue) return true
    const { moment, always } = cue
    const intent = decide(p, { hour: facts.current.hour, struggling: moment === 'slips', back: moment === 'back' })
    if (!always && intent === 'im') return true
    if (!always && !asked && intent === 'tro') {
      showOff()
      return true
    }
    const text = speak(p, moment, facts.current, { warm: warm(intent) })
    if (text) words.current(text, asked)
    return true
  }, [showOff])

  const jump = useRef(onHop)
  jump.current = onHop
  // Something happened at last: a small hop.
  const hop = useCallback(() => {
    face('happy', 1200)
    jump.current?.()
  }, [face])
  const { stage: dwell, seconds: dwellSeconds } = useDwell(view === 'studio' ? subject : null, paused, hop)

  // A lesson or a finished session changes how he sees the day; learning also makes up for everything.
  const [, setNews] = useState(0)
  useEffect(
    () =>
      onMuc((e) => {
        if (e.type === 'learned') {
          sulk(0)
          stir('learned')
        }
        if (e.type === 'session') stir(badSession(lastSession) ? 'slips' : 'done')
        if (e.type === 'learned' || e.type === 'session') setNews((n) => n + 1)
      }),
    [sulk, stir],
  )

  const at = new Date(now)
  const hour = at.getHours()
  const rest = restingLook({
    view, hour, festival: festival(at), ink, done, firstVisit, daysAway,
    idle: idle ? NAP[view] : 0,
    dwell,
    temper: sulking ? 'fed-up' : 'fun',
    forgot: badSession(lastSession),
    peeked,
  })

  // Dried out, then a lesson: he swells back.
  const gone = useRef(daysAway)
  const revived = useRef(onRevive)
  revived.current = onRevive
  const [reviving, setReviving] = useState(false)
  useEffect(() => {
    const was = gone.current
    gone.current = daysAway
    if (was >= AWAY_DAYS && daysAway < AWAY_DAYS) setReviving(true)
  }, [daysAway])
  useEffect(() => {
    if (!reviving) return
    let timer = 0
    // The lesson's own screen may still have him: not before he has swum back.
    const greet = () => {
      if (getSoul()?.flyer.busy) {
        timer = window.setTimeout(greet, 80)
        return
      }
      setReviving(false)
      face(stir('back') ?? 'cheer', 2200)
      remark('revive')
      revived.current?.()
    }
    timer = window.setTimeout(greet, 80)
    return () => window.clearTimeout(timer)
  }, [reviving, face, remark, stir])

  const touched = useRef(0)
  const touchedAt = useCallback(() => touched.current, [])
  const fidget = useFidget(!paused && !talking && !act && !pose && !idle, rest.fidgets, touchedAt, idleMoment)

  const nightAsleep = isNight(hour) && !peeked && rest.mood === 'sleep'
  // Dried stays dried, and a sleeper does not pull faces.
  const acting = (pose ?? act) && rest.mood !== 'dry' && !nightAsleep ? (pose ?? act) : null
  // With nothing going on, a persona wears what is left of its last feeling.
  const mine = who && felt?.id === who.persona.id ? felt : null
  const calm = who ? restingMood(who.persona, mine?.at ?? baseline(who.persona), mine ? (Date.now() - mine.since) / 1000 : Infinity) : 'idle'
  const own = !who ? rest.mood
    // At ease with a closest friend it sits the way it does for nobody else.
    : rest.mood === 'idle' ? (!mine && bondWith(who) === 'triky' ? 'near' : calm)
    // Mực nags in the evening and sneers at a long stare. Each of the others takes that in its own way.
    : rest.mood === 'nag' ? faceFor(who.persona, 'evening')
    : dwell && dwell < DWELL.nap && !sulking ? faceFor(who.persona, 'stuck')
    : rest.mood
  const mood = acting ?? fidget?.mood ?? own
  const wear = fidget?.wear && !acting ? [...rest.wear, fidget.wear] : rest.wear

  const taps = useRef<number[]>([])
  const poke = (how: Poke): boolean => {
    touched.current = Date.now()
    if (how === 'pet') {
      sulk(0)
      face(stir('petted') ?? 'shy', 2600)
      return remark('pet')
    }
    if (how === 'squirt') {
      face('happy', 1600)
      return remark('squirt')
    }
    getSoul()?.temper.add('poke')
    if (rest.mood === 'dry') return remark('dry', true)
    if (isNight(hour) && !firstVisit) {
      peek(PEEK_MS)
      return remark(ink >= 1 ? 'wakeDone' : 'wake', true)
    }
    if (sulking) return remark('sulk', true)
    if (dwell >= DWELL.back && !seated.current) return remark('turned', true)
    // Hôm nay already says this in its own bubble.
    if (view !== 'today' && badSession(lastSession) && remark('forgot', true)) return true
    taps.current = [...taps.current.filter((t) => Date.now() - t < TICKLE_WINDOW_MS), Date.now()]
    const n = taps.current.length
    if (n >= TICKLE) {
      face('pout', 2000)
      return remark(n >= ANNOYED ? 'annoyed' : 'tickle', true, n)
    }
    // While he is judging the learner, a tap gets the verdict, not a smile.
    if (dwell < DWELL.bored) face('happy', 1200)
    return false
  }

  const grab = () => {
    touched.current = Date.now()
    remark('grab')
  }

  const land = (trip: Trip) => {
    const kind = tripReaction(trip)
    if (!kind) return
    touched.current = Date.now()
    if (kind === 'ink') sulk(SULK_MS)
    else if (kind === 'shaken') face('dizzy', 2200)
    else if (kind === 'splat') face('dizzy', 1600)
    else {
      // A persona takes a throw in its own way; put down gently, it is as glad as Mực.
      const thrown = kind === 'thrown' || kind === 'thrownCross' ? stir('thrown') : undefined
      if (kind === 'thrownCross') face(thrown ?? 'pout', 2600)
      else face(thrown ?? (kind === 'thrown' ? 'cheer' : 'happy'), 1800)
    }
    remark(kind)
  }

  return { mood, wear, prop: rest.prop, look: fidget?.look, acting: !!acting, dwell, dwellSeconds, poke, grab, land, showOwn }
}
