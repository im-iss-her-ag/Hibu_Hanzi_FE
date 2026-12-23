import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { ChevronDown } from 'lucide-react'
import type { BundleCharacter, Word } from '../../core'
import { primaryReading } from '../../core/lookup'
import { computeStreak, getDaily, retention } from '../../learn/daily'
import { knownWords } from '../../learn/knownWords'
import { dayKey, dueCount, getLearnData, isKnown } from '../../learn/srs'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { sfx } from '../../motion/sfx'
import { findHomophones } from '../../utils/homophones'
import { cachedStrokeData } from '../../utils/strokeData'
import { isModalOpen } from '../../utils/useModalA11y'
import { Muc, type MucMood } from '../Muc'
import { dayNumber, type Line } from './lines'
import { libraryLines, statsLines, studyLines, unsaid } from './screenLines'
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

const SIDE_KEY = 'hibu_companion_v1'
const SAID_KEY = 'hibu_companion_said'
const ARRIVE_MS = 1500
const BUBBLE_MS = 7000
const SLEEP_MS = 60_000
const EVERY_N_CHARS = 8

// Screen visits remount this component, so the pacing lives outside it.
let sinceSpoke = EVERY_N_CHARS
let lastHanzi = ''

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
      strokes: character.strokeCount ?? cachedStrokeData(character.hanzi)?.strokes.length ?? null,
      due: dueCount(learn),
      day: dayNumber(dayKey()),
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

interface Drag {
  id: number
  x: number
  y: number
  fromX: number
  fromY: number
  lastX: number
  lastT: number
  vx: number
  at: { x: number; y: number }
  moved: boolean
}

/** Mực in the corner: speaks a little, peeks when space is tight, can be carried to the other side. */
export default function Companion(props: CompanionProps) {
  const { view, hidden, phone, character } = props
  const latest = useRef(props)
  latest.current = props
  const [side, setSide] = useState<Side>(savedSide)
  /** Pushed past the edge (or "Thu gọn"): only peeks until the next screen. */
  const [tucked, setTucked] = useState(false)
  const [bubble, setBubble] = useState<{ line: Line; asked: boolean } | null>(null)
  const [held, setHeld] = useState(false)
  const [geo, setGeo] = useState<Geo | null>(null)
  const [dragging, setDragging] = useState(false)
  const [reacting, setReacting] = useState(false)
  const [asleep, setAsleep] = useState(false)
  const [away, setAway] = useState(() => document.hidden)
  const [look, setLook] = useState({ x: 0, y: 0 })
  const actor = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const pose = useRef<HTMLSpanElement>(null)
  const drag = useRef<Drag | null>(null)
  const dragged = useRef(false)
  const asked = useRef(0)
  const reactTimer = useRef(0)

  const roomy = !!geo?.roomy && !tucked
  const out = !!bubble || roomy
  const state = useRef({ roomy, hidden, bubble: false })
  state.current = { roomy, hidden, bubble: !!bubble }

  // Follow the column: screen changes, the rail folding, the window, late content.
  const hanzi = character?.hanzi ?? null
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
    asked.current = 0
    if (view === 'studio') {
      if (!hanzi) return
      if (hanzi !== lastHanzi) sinceSpoke++
      lastHanzi = hanzi
    }
    const t = window.setTimeout(() => {
      const s = state.current
      if (s.hidden || s.bubble || drag.current || document.hidden || isModalOpen()) return
      if (view === 'studio' && sinceSpoke < EVERY_N_CHARS) return
      const line = unsaid(linesFor(latest.current), saidLines())
      if (!line) return
      sinceSpoke = 0
      if (s.roomy) {
        remember(line.text)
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
  }, [view, hanzi])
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
    const t = held ? 0 : window.setTimeout(close, BUBBLE_MS)
    document.addEventListener('pointerdown', outside, true)
    window.addEventListener('keydown', esc)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener('pointerdown', outside, true)
      window.removeEventListener('keydown', esc)
    }
  }, [bubble, held])

  // Dozes off after a minute without any input; nothing runs while the tab is hidden.
  useEffect(() => {
    let last = Date.now()
    let dozing = false
    let timer = 0
    const wait = (ms: number) => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const idle = Date.now() - last
        if (idle < SLEEP_MS) return wait(SLEEP_MS - idle)
        dozing = true
        setAsleep(true)
      }, ms)
    }
    const input = () => {
      last = Date.now()
      if (!dozing) return
      dozing = false
      setAsleep(false)
      wait(SLEEP_MS)
    }
    const visibility = () => {
      setAway(document.hidden)
      if (document.hidden) {
        window.clearTimeout(timer)
        setBubble(null)
      } else {
        input()
        wait(SLEEP_MS)
      }
    }
    const events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'scroll'] as const
    events.forEach((e) => window.addEventListener(e, input, { capture: true, passive: true }))
    document.addEventListener('visibilitychange', visibility)
    wait(SLEEP_MS)
    return () => {
      window.clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, input, { capture: true }))
      document.removeEventListener('visibilitychange', visibility)
    }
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
  useEffect(() => () => window.clearTimeout(reactTimer.current), [])

  const react = () => {
    setReacting(true)
    window.clearTimeout(reactTimer.current)
    reactTimer.current = window.setTimeout(() => setReacting(false), 1200)
  }

  const speak = () => {
    const lines = linesFor(latest.current)
    sfx.right(1)
    react()
    if (!lines.length) return
    if (bubble && lines.length === 1) return close()
    let line = lines[asked.current++ % lines.length]
    if (line.text === bubble?.line.text) line = lines[asked.current++ % lines.length]
    remember(line.text)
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

  const w = (geo.size * 120) / 130
  const peekShows = phone ? 30 : 34
  const restAt = (at: Side, fully: boolean) =>
    fully
      ? { x: at === 'right' ? geo.width - w - geo.gap : geo.gap, y: geo.floor - geo.size - 6 }
      : { x: at === 'right' ? geo.width - peekShows : peekShows - w, y: geo.floor - geo.size - 14 }
  const home = restAt(side, out)
  const shownAt = (dragging && drag.current?.at) || home

  const onPointerDown = (e: React.PointerEvent) => {
    dragged.current = false
    if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, fromX: home.x, fromY: home.y, lastX: e.clientX, lastT: e.timeStamp, vx: 0, at: home, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 8) return
      d.moved = true
      setBubble(null)
      setDragging(true)
    }
    const dt = e.timeStamp - d.lastT
    if (dt > 0) d.vx = d.vx * 0.4 + ((e.clientX - d.lastX) / dt) * 0.6
    d.lastX = e.clientX
    d.lastT = e.timeStamp
    d.at = { x: Math.max(-w * 0.7, Math.min(geo.width - w * 0.3, d.fromX + dx)), y: Math.max(8, Math.min(geo.floor - geo.size, d.fromY + dy)) }
    actor.current!.style.translate = `${d.at.x}px ${d.at.y}px`
    if (!prefersReducedMotion()) pose.current!.style.rotate = `${Math.max(-20, Math.min(20, d.vx * 16))}deg`
  }
  const onPointerEnd = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (!d.moved) return
    dragged.current = true
    setDragging(false)
    pose.current!.style.rotate = ''
    const centre = d.at.x + w / 2
    const next: Side = centre < geo.width / 2 ? 'left' : 'right'
    const toEdge = next === 'right' ? geo.width - centre : centre
    const outward = next === 'right' ? d.vx : -d.vx
    const flung = e.type === 'pointerup' && (toEdge < 12 || (outward > 1.1 && toEdge < 110 && e.timeStamp - d.lastT < 80))
    setTucked(flung)
    moveTo(next)
    // Glide home now. React's last written style may already equal the new home, so it would not write it again.
    actor.current!.parentElement!.classList.remove('is-dragging')
    const { x, y } = restAt(next, geo.roomy && !flung)
    actor.current!.style.translate = `${x}px ${y}px`
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    // Keep the study shortcuts (arrows, space) away while Mực has focus.
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      moveTo(e.key === 'ArrowLeft' ? 'left' : 'right')
    } else if (e.key !== 'Enter' && e.key !== ' ') return
    e.stopPropagation()
  }

  const mood: MucMood = dragging ? 'cheer' : asleep && !bubble ? 'sleep' : reacting ? 'happy' : (bubble?.line.mood ?? 'idle')
  const stage: CSSProperties = { left: geo.left, top: geo.top, width: geo.width, height: geo.height }

  return (
    <div className={`cp${out ? ' is-out' : ' is-peek'}${dragging ? ' is-dragging' : ''}`} data-side={side} data-testid="companion" style={stage} data-hidden={hidden || undefined} inert={hidden || undefined}>
      <div
        ref={actor}
        className="cp-actor"
        style={{ translate: `${shownAt.x}px ${shownAt.y}px`, width: w, height: geo.size, '--cp-out': `${(side === 'right' ? -1 : 1) * (w - peekShows + geo.gap)}px` } as CSSProperties}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
      >
        <button
          ref={button}
          type="button"
          className="cp-muc"
          aria-label="Trò chuyện với Mực"
          aria-expanded={!!bubble}
          title="Mực (kéo để đổi chỗ)"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onClick={(e) => {
            if (e.detail !== 0 && dragged.current) return
            speak()
          }}
          onKeyDown={onKeyDown}
        >
          <span ref={pose} className="cp-pose">
            <Muc mood={mood} size={geo.size} look={look} still={hidden || away} />
          </span>
        </button>
        {bubble && !dragging && (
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
      <span className="sr-only" role="status">{bubble?.asked ? bubble.line.text : ''}</span>
    </div>
  )
}
