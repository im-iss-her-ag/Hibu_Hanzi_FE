import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { ChevronDown } from 'lucide-react'
import type { BundleCharacter, Word } from '../../core'
import { primaryReading } from '../../core/lookup'
import { buildTodayPlan, computeStreak, getDaily, isActive, retention, useDaily, useNow } from '../../learn/daily'
import { knownWords } from '../../learn/knownWords'
import { dayKey, dueCount, getLearnData, isKnown, useLearnData } from '../../learn/srs'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { sfx } from '../../motion/sfx'
import { findHomophones } from '../../utils/homophones'
import { cachedStrokeData } from '../../utils/strokeData'
import { isModalOpen } from '../../utils/useModalA11y'
import { MucSeat, type Poke } from '../seat'
import { onMuc } from '../bus'
import { getDeeds, useDeeds } from '../cast/deeds'
import { ACTS } from '../cast/book/acts'
import { useCast } from '../cast/duty'
import type { Person } from '../cast/people'
import { getSoul, useSeated } from '../seats'
import { AWAY_DAYS, DWELL, isNight } from '../soul/brain'
import type { SoulMood } from '../soul/rig'
import { dayNumber, daysAway, todayInk, type Line } from './lines'
import { choose, greet, greeted, linesOf, remember as keepLine } from './persona'
import { createBrowseWatch, dwellLine } from './reactions'
import { libraryLines, statsLines, studyLines, unsaid } from './screenLines'
import { fill, type Facts } from './speak'
import { useMind } from './useMind'
import './companion.css'

export interface CompanionProps {
  /** Which screen is showing. Hôm nay has its own Mực, so the companion is never mounted there. */
  view: 'studio' | 'library' | 'stats'
  /** A dialog, the menu or a session is open: step out of the way at once. */
  hidden: boolean
  /** Phone shell (bottom tab bar). */
  phone: boolean
  /** The character on screen (studio only). */
  character: BundleCharacter | null
  characters: BundleCharacter[]
  words: readonly Word[]
  onReview: () => void
  onToday: () => void
  onOpenHomophones: () => void
}

type Side = 'left' | 'right'

/** Somebody hides in the strokes, for whoever has learnt the word he was born from. */
const NinjaEyes = lazy(() => import('../cast/ninja/Eyes').catch(() => ({ default: () => null })))
const NINJA = { id: 58, chars: ['秘', '密'] }

const SIDE_KEY = 'hibu_companion_v1'
const SAID_KEY = 'hibu_companion_said'
const ARRIVE_MS = 1500
const BUBBLE_MS = 7000
/** A passing remark is shorter than an answer to a question. */
const REMARK_MS = 5000
/** How long a peeking Mực comes out to show what he thinks. */
const LEAN_MS = 2800
/** Flicking through characters is remarked on once the pressing pauses. */
const BROWSE_PAUSE_MS = 900
/** Faces over which a line may put its own. */
const CALM: readonly SoulMood[] = ['idle', 'happy', 'proud']
const EVERY_N_CHARS = 8
/** Peeking: he leans in sideways, so only the forehead and eyes show (same angle in companion.css). */
const PEEK_TILT = 66

// Screen visits remount this component, so the pacing lives outside it.
let sinceSpoke = EVERY_N_CHARS
let lastHanzi = ''
const browsing = createBrowseWatch()

function savedSide(): Side {
  try {
    return (JSON.parse(localStorage.getItem(SIDE_KEY) ?? 'null') as { side?: string } | null)?.side === 'left' ? 'left' : 'right'
  } catch {
    return 'right'
  }
}
function saveSide(side: Side) {
  try {
    localStorage.setItem(SIDE_KEY, JSON.stringify({ side }))
  } catch {
    // storage blocked: the side holds until the screen changes
  }
}
function saidLines(): Set<string> {
  try {
    return new Set(JSON.parse(sessionStorage.getItem(SAID_KEY) ?? '[]') as string[])
  } catch {
    return new Set()
  }
}
function remember(text: string) {
  try {
    sessionStorage.setItem(SAID_KEY, JSON.stringify([...saidLines(), text].slice(-60)))
  } catch {
    // ignore: at worst a line is said again
  }
}

/** The facts for the screen, gathered only when Mực is about to speak. */
function linesFor({ view, character, characters, words }: CompanionProps): Line[] {
  const learn = getLearnData()
  const learned = (h: string) => isKnown(h, learn) || (learn.cards[h]?.reps ?? 0) > 0
  if (view === 'studio') {
    if (!character) return []
    const reading = primaryReading(character)
    const hanViet = reading?.hanViet?.split(/[,;/]/)[0].trim() || null
    const word = knownWords(character.hanzi, words, hanViet, 1)[0]
    return studyLines({
      hanViet,
      known: word?.hanViet ? { word: word.word, hanViet: word.hanViet } : null,
      homophones: reading && hanViet ? findHomophones(characters, character, 'hv', reading).length : 0,
      strokes: strokesOf(character),
      due: dueCount(learn),
      day: dayNumber(dayKey()),
      ...(character.hanzi === '墨' && { his: getDeeds().story >= ACTS.length ? 'named' as const : 'unknown' as const }),
    })
  }
  if (view === 'library') {
    let level = 0
    try {
      level = Number(localStorage.getItem('hibu_hsk_level'))
    } catch {
      // fall back to the study plan's level
    }
    if (!(level >= 1 && level <= 6)) level = getDaily().level
    const inLevel = characters.filter((c) => c.hsk3Level === level)
    return libraryLines({ level, total: inLevel.length, known: inLevel.filter((c) => learned(c.hanzi)).length })
  }
  const r = retention(learn)
  return statsLines({
    streak: computeStreak(getDaily().days).current,
    learned: characters.filter((c) => learned(c.hanzi)).length,
    retention: r.pct !== null && r.total >= 10 ? Math.round(r.pct * 100) : null,
  })
}

/**
 * A persona's side of the corner: its words, and the same buttons Mực's lines offer (the fact is on the button).
 */
function personaLines(who: Person, props: CompanionProps, facts: Facts): Line[] {
  // Mực's labels point back at what Mực just said: these stand on their own.
  const actions = linesFor(props).flatMap(({ action }): NonNullable<Line['action']>[] => {
    if (!action) return []
    if (action.to === 'review') return [{ ...action, label: `Ôn ${facts.due} thẻ` }]
    return [action.to === 'homophones' ? { ...action, label: 'Xem chữ đồng âm' } : action]
  })
  const id = who.persona.id
  const first = !greeted(id) ? 'hello' : isNight(facts.hour) ? 'late' : (facts.away ?? 0) >= AWAY_DAYS ? 'back' : 'idle'
  const idle = linesOf(who, 'idle')
  const out: string[] = []
  for (const list of [linesOf(who, first), idle, idle, idle]) {
    const line = choose(list.filter((l) => !out.includes(l)), facts)
    if (line) out.push(line)
  }
  return out.map((line, i) => ({ text: fill(line, facts)!, action: actions[i] }))
}

/** Said out loud: not again soon, and a hello counts as today's. */
function heard(who: Person, text: string, facts: Facts) {
  const hello = linesOf(who, 'hello')
  const line = [...hello, ...who.voice.late, ...who.voice.back, ...who.voice.idle].find((l) => fill(l, facts) === text)
  if (!line) return
  keepLine(line)
  if (hello.includes(line)) greet(who.persona.id)
}

const strokesOf = (c: BundleCharacter | null) => (c ? (c.strokeCount ?? cachedStrokeData(c.hanzi)?.strokes.length ?? null) : null)

/** The column Mực lives in, and whether there is free paper beside the content for a whole squid. */
interface Geo {
  left: number
  top: number
  width: number
  height: number
  /** Bottom edge Mực stands on, from the top of the column. */
  floor: number
  size: number
  /** Distance from the column edge when out. */
  gap: number
  roomy: boolean
  bubble: number
  /** The bubble sits next to Mực (on the empty part of the prev / next row) instead of over the page. */
  beside: boolean
}

function measure(view: CompanionProps['view'], phone: boolean, side: Side): Geo | null {
  const col = document.querySelector<HTMLElement>('.main-col')
  if (!col) return null
  const r = col.getBoundingClientRect()
  if (!r.width) return null
  const nav = view === 'studio' ? col.querySelector<HTMLElement>('.study-nav') : null
  const navRect = nav?.getBoundingClientRect()
  const content = col.querySelector<HTMLElement>(view === 'studio' ? '.sheet' : view === 'stats' ? '.main-scroll .pg' : '.lib-page')
  const c = content?.getBoundingClientRect()
  const margin = c ? Math.floor(Math.min(r.right - c.right, c.left - r.left)) : 0
  const roomy = !phone && margin >= 64
  const size = phone ? 60 : roomy ? Math.min(88, Math.floor(((margin - 6) * 130) / 120)) : 72
  const w = (size * 120) / 130
  const gap = roomy ? Math.max(4, Math.min(24, (margin - w) / 2)) : 10
  // What is written on the prev / next row. Mực stands above the row rather than on any of it.
  const items = [...(nav?.querySelectorAll('button, .sn-pos') ?? [])].map((b) => b.getBoundingClientRect()).filter((b) => b.width)
  const from = side === 'right' ? r.right - gap - w : r.left + gap
  const covers = items.some((b) => b.right > from - 4 && b.left < from + w + 4)
  const floor = ((phone || covers) && navRect?.height ? navRect.top : r.bottom) - r.top
  let bubble = Math.min(250, r.width - 24)
  let beside = false
  if (roomy && margin >= 180) bubble = Math.min(250, margin - 12)
  else if (roomy && items.length && !covers) {
    const space = side === 'right' ? from - 8 - Math.max(...items.map((b) => b.right)) - 12 : Math.min(...items.map((b) => b.left)) - (from + w + 8) - 12
    if (space >= 200) {
      beside = true
      bubble = Math.min(280, space)
    }
  }
  return { left: r.left, top: r.top, width: r.width, height: r.height, floor, size, gap, roomy, bubble, beside }
}

const sameGeo = (a: Geo | null, b: Geo | null) => JSON.stringify(a) === JSON.stringify(b)

/** Mực in the corner: speaks a little, peeks when space is tight, can be carried to the other side. */
export default function Companion(props: CompanionProps) {
  const { view, hidden, phone, character } = props
  const latest = useRef(props)
  latest.current = props
  const [side, setSide] = useState<Side>(savedSide)
  /** Pushed past the edge (or "Thu gọn"): only peeks until the next screen. */
  const [tucked, setTucked] = useState(false)
  const [bubble, setBubble] = useState<{ line: Line; asked: boolean; remark?: boolean } | null>(null)
  const [held, setHeld] = useState(false)
  const [geo, setGeo] = useState<Geo | null>(null)
  /** Peeking, but out for a moment to show his face. */
  const [leaning, setLeaning] = useState(false)
  const [away, setAway] = useState(() => document.hidden)
  const [look, setLook] = useState({ x: 0, y: 0 })
  const actor = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const pose = useRef<HTMLSpanElement>(null)
  const asked = useRef(0)
  const leanTimer = useRef(0)
  /** Something he has to say but may not put over the page: told on the next tap. */
  const pending = useRef<string | null>(null)
  /** Just pushed past the edge: no remarks, or he would come straight out again. */
  const putAway = useRef(false)

  // The same creature as on Hôm nay: today's ink, the same clothes and habits.
  const learn = useLearnData()
  const daily = useDaily()
  const now = useNow()
  const plan = useMemo(() => buildTodayPlan(learn, daily, props.characters, now), [learn, daily, props.characters, now])
  const { done, ink } = todayInk(plan)
  const { found } = useDeeds()
  const { met: friends } = useCast()
  const hiding = view === 'studio' && !hidden && !found && !friends[NINJA.id] && NINJA.chars.every((h) => isKnown(h, learn) || (learn.cards[h]?.reps ?? 0) > 0)
  const hanzi = character?.hanzi ?? null
  const gone = daysAway(Object.keys(daily.days).filter((k) => isActive(daily.days[k])), dayKey(now))
  // null = Mực himself; undefined = a persona is on the way: nothing is said meanwhile.
  const who = useSeated()
  const facts: Facts = { hour: new Date(now).getHours(), done, left: plan.newQueue.length, due: plan.dueLeft, away: gone }
  const self = useRef({ who, facts })
  self.current = { who, facts }
  /** What can be said on this screen, by whoever is here. */
  const sayings = (): Line[] => {
    const { who: here, facts: f } = self.current
    return here === null ? linesFor(latest.current) : here ? personaLines(here, latest.current, f) : []
  }
  /** Something about the character being stared at. */
  const verdict = (): string | null => {
    const { who: here, facts: f } = self.current
    if (here === null) return dwellLine(strokesOf(latest.current.character), mind.dwellSeconds())
    const line = here ? choose(linesOf(here, 'idle'), f) : null
    return line && fill(line, f)
  }
  const mind = useMind({
    view,
    ink,
    done,
    left: facts.left,
    due: facts.due,
    stage: () => button.current,
    daysAway: gone,
    firstVisit: !Object.keys(learn.cards).length && !Object.keys(learn.known).length && !Object.keys(daily.days).length,
    subject: hanzi,
    paused: hidden,
    talking: !!bubble || leaning,
    say: (text, byTap) => {
      if (byTap || !putAway.current) setBubble({ line: { text }, asked: byTap, remark: true })
    },
    onHop: () => {
      if (!prefersReducedMotion()) pose.current?.animate([{ translate: '0 0' }, { translate: '0 -12px' }, { translate: '0 0' }], { duration: 360, easing: 'ease-out' })
    },
  })

  // Mounted behind an open session (a link straight to a review): his seat is in there, so none is offered here yet.
  const [met, setMet] = useState(!hidden)
  if (!hidden && !met) setMet(true)

  const roomy = !!geo?.roomy && !tucked
  const out = !!bubble || roomy || leaning
  const state = useRef({ roomy, hidden, tucked, bubble: false, calm: true })
  state.current = { roomy, hidden, tucked, bubble: !!bubble, calm: CALM.includes(mind.mood) }

  const lean = () => {
    if (state.current.roomy || state.current.tucked || prefersReducedMotion()) return
    setLeaning(true)
    window.clearTimeout(leanTimer.current)
    leanTimer.current = window.setTimeout(() => setLeaning(false), LEAN_MS)
  }
  useEffect(() => () => window.clearTimeout(leanTimer.current), [])

  /** A line nobody asked for: spoken where there is room, otherwise only a face until he is tapped. */
  const volunteer = (text: string) => {
    const s = state.current
    if (s.hidden || s.bubble || getSoul()?.flyer.busy || document.hidden || isModalOpen()) return
    if (s.roomy) return setBubble({ line: { text }, asked: false })
    pending.current = text
    lean()
  }
  const speakUp = useRef(volunteer)
  speakUp.current = volunteer

  // Staring at one character: bored, then a word about it, then he turns away.
  useEffect(() => {
    if (mind.dwell < DWELL.bored || mind.dwell >= DWELL.nap) return
    const text = mind.dwell === DWELL.scorn ? verdict() : null
    if (text) speakUp.current(text)
    else lean()
  }, [mind.dwell])

  useEffect(() => {
    let timer = 0
    const off = onMuc((e) => {
      if (e.type !== 'browse') return
      browsing.push(e.how, Date.now())
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const line = browsing.line(Date.now())
        // Mực's own joke about flicking through; a persona keeps quiet.
        if (line && self.current.who === null) speakUp.current(line)
      }, BROWSE_PAUSE_MS)
    })
    return () => {
      off()
      window.clearTimeout(timer)
    }
  }, [])

  // Follow the column: screen changes, the rail folding, the window, late content.
  useLayoutEffect(() => {
    const update = () => {
      const next = measure(view, phone, side)
      setGeo((g) => (sameGeo(g, next) ? g : next))
    }
    update()
    const late = [window.setTimeout(update, 80), window.setTimeout(update, 450)]
    const ro = new ResizeObserver(update)
    const col = document.querySelector('.main-col')
    if (col) ro.observe(col)
    window.addEventListener('resize', update)
    return () => {
      late.forEach((t) => window.clearTimeout(t))
      ro.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [view, phone, side, hanzi])

  // A new screen or character: the old words are stale. Then, at most one line of its own accord.
  useEffect(() => {
    setBubble(null)
    setLeaning(false)
    asked.current = 0
    pending.current = null
    if (view === 'studio') {
      if (!hanzi) return
      if (hanzi !== lastHanzi) sinceSpoke++
      lastHanzi = hanzi
    }
    const t = window.setTimeout(() => {
      const s = state.current
      if (s.hidden || s.bubble || !s.calm || getSoul()?.flyer.busy || document.hidden || isModalOpen()) return
      if (view === 'studio' && sinceSpoke < EVERY_N_CHARS) return
      const line = unsaid(sayings(), saidLines())
      if (!line) return
      sinceSpoke = 0
      if (s.roomy) {
        remember(line.text)
        if (self.current.who) heard(self.current.who, line.text, self.current.facts)
        setBubble({ line, asked: false })
      } else if (!prefersReducedMotion()) {
        // No room to speak without covering the page: only lean in, a tap tells the rest.
        pose.current?.animate(
          [{ translate: '0 0' }, { translate: 'var(--cp-lean) 0' }, { translate: '0 0' }, { translate: 'var(--cp-lean) 0' }, { translate: '0 0' }],
          { duration: 1100, easing: 'ease-in-out' },
        )
      }
    }, ARRIVE_MS)
    return () => window.clearTimeout(t)
  }, [view, hanzi, who?.persona.id])
  useEffect(() => setTucked(false), [view])
  useEffect(() => {
    if (hidden) setBubble(null)
  }, [hidden])

  const close = () => {
    if (actor.current?.querySelector('.cp-bubble')?.contains(document.activeElement)) button.current?.focus({ preventScroll: true })
    setBubble(null)
    setHeld(false)
  }

  // The bubble leaves by itself (not while it is being read), on a tap elsewhere and on Esc.
  useEffect(() => {
    if (!bubble) return
    const outside = (e: PointerEvent) => {
      if (!actor.current?.contains(e.target as Node)) close()
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented || isModalOpen()) return
      e.preventDefault()
      close()
    }
    const t = held ? 0 : window.setTimeout(close, bubble.remark ? REMARK_MS : BUBBLE_MS)
    document.addEventListener('pointerdown', outside, true)
    window.addEventListener('keydown', esc)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener('pointerdown', outside, true)
      window.removeEventListener('keydown', esc)
    }
  }, [bubble, held])

  // Nothing runs while the tab is hidden.
  useEffect(() => {
    const visibility = () => {
      setAway(document.hidden)
      if (document.hidden) setBubble(null)
    }
    document.addEventListener('visibilitychange', visibility)
    return () => document.removeEventListener('visibilitychange', visibility)
  }, [])

  // Eyes: follow a mouse (one update per frame, only while it moves); glance at a finger's last tap.
  useEffect(() => {
    if (hidden) return
    let frame = 0
    let back = 0
    let x = 0
    let y = 0
    const aim = () => {
      frame = 0
      const r = button.current?.getBoundingClientRect()
      if (!r) return
      const step = (d: number) => Math.round(Math.max(-1, Math.min(1, d / 160)) * 5) / 5
      const next = { x: step(x - r.left - r.width / 2), y: step(y - r.top - r.height / 2) }
      setLook((l) => (l.x === next.x && l.y === next.y ? l : next))
    }
    const at = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      frame ||= requestAnimationFrame(aim)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') at(e)
    }
    const tap = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      at(e)
      window.clearTimeout(back)
      back = window.setTimeout(() => setLook({ x: 0, y: 0 }), 1600)
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', tap, { capture: true, passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(back)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', tap, { capture: true })
    }
  }, [hidden])
  const speak = () => {
    // What is on his mind comes first: the line he held back, or how long this has gone on.
    const own = pending.current ?? (mind.dwell >= DWELL.bored ? verdict() : null)
    pending.current = null
    if (own && bubble?.line.text !== own) asked.current = 0
    const lines: Line[] = [...(own ? [{ text: own }] : []), ...sayings()]
    if (!lines.length) return
    if (bubble && lines.length === 1) return close()
    let line = lines[asked.current++ % lines.length]
    if (line.text === bubble?.line.text) line = lines[asked.current++ % lines.length]
    remember(line.text)
    if (who) heard(who, line.text, facts)
    setBubble({ line, asked: true })
  }

  const moveTo = (next: Side) => {
    saveSide(next)
    setSide(next)
  }

  const act = (to: NonNullable<Line['action']>['to']) => {
    // Focus moves to Mực first, so the dialog this opens has somewhere to hand it back to.
    button.current?.focus({ preventScroll: true })
    close()
    if (to === 'review') latest.current.onReview()
    else if (to === 'today') latest.current.onToday()
    else {
      document.querySelector('.main-scroll')?.scrollTo({ top: 0 })
      latest.current.onOpenHomophones()
    }
  }

  if (!geo) return null
  const name = who?.persona.name ?? 'Mực'

  const w = (geo.size * 120) / 130
  const peekShows = phone ? 30 : 34
  // What he wears or holds sticks out past his side (a lantern, an envelope, a scarf): he steps in to make room for it.
  const jut = who ? { left: 0.34, right: 0.2 }[side] : mind.prop && side === 'right' ? 0.16 : 0
  const room = Math.round(w * jut)
  // Dried on its line he cannot lean: at the edge he just hangs there, half in view.
  const dry = mind.mood === 'dry'
  const restAt = (at: Side, fully: boolean) =>
    fully
      ? { x: at === 'right' ? geo.width - w - geo.gap - room : geo.gap + room, y: geo.floor - geo.size - 6 }
      : { x: at === 'right' ? geo.width - peekShows : peekShows - w, y: geo.floor - geo.size - 14 }
  const home = restAt(side, out)
  const tilt = out || dry ? 0 : side === 'right' ? -PEEK_TILT : PEEK_TILT

  /** Put down: he moves to that side of the screen; right at the edge he tucks himself away. A throw changes nothing. */
  const onDrop = ({ x }: { x: number }, thrown: boolean) => {
    if (thrown) return
    const at = x - geo.left
    moveTo(at < geo.width / 2 ? 'left' : 'right')
    const edge = Math.min(at, geo.width - at) < 28
    setTucked(edge)
    putAway.current = edge
    if (edge) setBubble(null)
  }
  const onPoke = (how: Poke) => {
    putAway.current = false
    const remarked = mind.poke(how)
    if (how !== 'tap') return
    sfx.right(1)
    if (!remarked) speak()
  }
  const onGrab = () => {
    putAway.current = false
    setLeaning(false)
    mind.grab()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    // Keep the study shortcuts (arrows, space) away while Mực has focus.
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      moveTo(e.key === 'ArrowLeft' ? 'left' : 'right')
    } else if (e.key !== 'Enter' && e.key !== ' ') return
    e.stopPropagation()
  }

  const mood: SoulMood = (!mind.acting && CALM.includes(mind.mood) ? bubble?.line.mood : undefined) ?? mind.mood
  // Judging a character: he looks over at it.
  const eyes = mind.look ?? (mind.dwell >= DWELL.bored ? { x: side === 'right' ? -1 : 1, y: -0.6 } : look)
  const stage: CSSProperties = { left: geo.left, top: geo.top, width: geo.width, height: geo.height }

  return (
    <div className={`cp${out ? ' is-out' : ' is-peek'}`} data-side={side} data-beside={geo.beside && roomy ? '' : undefined} data-dry={dry || undefined} data-testid="companion" style={stage} data-hidden={hidden || undefined} inert={hidden || undefined}>
      <div
        ref={actor}
        className="cp-actor"
        style={{ translate: `${home.x}px ${home.y}px`, width: w, height: geo.size, '--cp-out': `${(side === 'right' ? -1 : 1) * (w - peekShows + geo.gap)}px` } as CSSProperties}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
      >
        <span ref={pose} className="cp-pose">
          {met && <MucSeat
            seatRef={button}
            className="cp-muc"
            mood={mood}
            wear={mind.wear}
            prop={mind.prop}
            ink={ink}
            size={geo.size}
            look={eyes}
            still={hidden || away}
            tilt={tilt}
            rect={() => ({ left: geo.left + home.x, top: geo.top + home.y, width: w, height: geo.size })}
            onDrop={onDrop}
            onPoke={onPoke}
            onGrab={onGrab}
            onLand={mind.land}
            button={{ 'aria-label': `Trò chuyện với ${name}`, 'aria-expanded': !!bubble, title: `${name} (kéo, ném thử xem)`, onKeyDown }}
          />}
        </span>
        {bubble && (
          <div key={bubble.line.text} className={`cp-bubble${geo.beside && roomy ? ' is-beside' : ''}`} style={{ width: geo.bubble }}>
            <div className="cp-card">
              <p>{bubble.line.text}</p>
              <button
                type="button"
                className="cp-tuck"
                aria-label="Thu gọn"
                title="Thu gọn"
                onClick={() => {
                  close()
                  setTucked(true)
                }}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              {bubble.line.action && (
                <button type="button" className="cp-act" onClick={() => act(bubble.line.action!.to)}>
                  {bubble.line.action.label}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      {hiding && hanzi && <Suspense fallback={null}><NinjaEyes key={hanzi} hanzi={hanzi} /></Suspense>}
      <span className="sr-only" role="status">{bubble?.asked ? bubble.line.text : ''}</span>
    </div>
  )
}
