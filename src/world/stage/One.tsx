// One squid out in the land: it strolls, pulls faces, says things to nobody, can be picked up and dropped. What the
// director of the stage wants of it (walk there, say this) comes through its handle.
import { memo, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type PointerEvent as Press, type Ref } from 'react'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { puff } from '../../mascot/soul/ink'
import { LivingMuc, type SoulMood } from '../../mascot/soul/rig'
import { sfx } from '../../motion/sfx'
import type { Placed } from '../people'
import { SealMark } from '../write/Stamp'
import { GearPart, type Gear } from './gear'

export interface Hand {
  id: number
  x: () => number
  /** In sight, idle, and not in anybody's hands. */
  free: () => boolean
  walkTo: (x: number) => number
  say: (text: string, ms?: number) => void
  face: (mood: SoulMood, ms: number) => void
  hop: () => void
  /** Turns its eyes to x (ground units) for a while. */
  look: (x: number, ms: number) => void
  /** The one thing only it can do. Resolves false when it cannot now. */
  trick: () => Promise<boolean>
}
export interface OneProps {
  ref: Ref<Hand>
  placed: Placed
  /** y of its feet at x. */
  ground: (x: number, depth: number) => number
  floats: boolean
  /** In or near what can be seen. */
  live: boolean
  chosen: boolean
  gear: Gear
  /** What the weather does to its face while it lasts. */
  under: SoulMood | null
  onTap: (id: number) => void
  /** What a screen reader calls it; its name and character unless said otherwise. */
  label?: string
}

/** What moves inside a drawing is painted again on every frame, for as long as one of them does it. On a small machine
 * only whoever is spoken to moves inside; the others change their faces and hop. */
const SMALL = (navigator.hardwareConcurrency ?? 8) <= 4
/** Units per second at a stroll. */
const PACE = 58
const FACES: readonly SoulMood[] = ['happy', 'think', 'wave', 'cheer', 'yawn', 'proud', 'shy', 'bored', 'oops', 'happy', 'tender', 'bubble']
const readFor = (s: string) => Math.min(5200, 1500 + s.length * 42)

/** Its words, kept inside the screen; the tail stays over the one who speaks. */
function Said({ text }: { text: string }) {
  const el = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const b = el.current!
    b.style.setProperty('--shift', '0px')
    const r = b.getBoundingClientRect()
    const room = b.closest('.w-stage')!.getBoundingClientRect()
    const shift = r.left < room.left + 8 ? room.left + 8 - r.left : r.right > room.right - 8 ? room.right - 8 - r.right : 0
    // Half gone from the screen: the bubble is not dragged after its speaker.
    b.style.setProperty('--shift', `${Math.max(-r.width / 2 + 18, Math.min(r.width / 2 - 18, shift))}px`)
  }, [text])
  return <span ref={el} className="w-said" role="status">{text}</span>
}

export const One = memo(function One({ ref, placed, ground, floats, live, chosen, gear, under, onTap, label }: OneProps) {
  const { who } = placed
  const el = useRef<HTMLButtonElement>(null)
  const gait = useRef<HTMLSpanElement>(null)
  const [at, setAt] = useState(placed.x)
  const [trip, setTrip] = useState<{ ms: number; left: boolean } | null>(null)
  const [mood, setMood] = useState<SoulMood | null>(null)
  const [said, setSaid] = useState<string | null>(null)
  const [gaze, setGaze] = useState<{ x: number; y: number }>()
  const [hop, setHop] = useState(0)
  const [held, setHeld] = useState(false)
  /** Its place on a roof or a boat, until somebody takes it down from there. */
  const [spot, setSpot] = useState(placed.spot)
  const depth = placed.spot ? 60 + (who.id % 5) * 12 : placed.depth
  const timers = useRef<{ walk?: number; face?: number; say?: number; look?: number }>({})
  const now = useRef({ at, busy: false })
  now.current.busy = !!trip || held || !!said
  now.current.at = at

  const unit = () => Number.parseFloat(getComputedStyle(el.current!).getPropertyValue('--u')) || 1
  /** Where it is this moment, also half way. */
  const x = () => {
    const t = el.current && getComputedStyle(el.current).translate
    return t && t !== 'none' ? Number.parseFloat(t) / unit() : now.current.at
  }
  const face = (m: SoulMood, ms: number) => {
    window.clearTimeout(timers.current.face)
    setMood(m)
    timers.current.face = window.setTimeout(() => setMood(null), ms)
  }
  const say = (text: string, ms = readFor(text)) => {
    window.clearTimeout(timers.current.say)
    setSaid(text)
    timers.current.say = window.setTimeout(() => setSaid(null), ms)
  }
  const look = (to: number, ms: number) => {
    window.clearTimeout(timers.current.look)
    setGaze({ x: Math.max(-1, Math.min(1, (to - x()) / 160)), y: -0.2 })
    timers.current.look = window.setTimeout(() => setGaze(undefined), ms)
  }
  const walkTo = (to: number) => {
    if (spot || prefersReducedMotion()) return 0
    const from = now.current.at
    const goal = Math.max(50, Math.min(2950, to))
    const ms = (Math.abs(goal - from) / PACE) * 1000
    window.clearTimeout(timers.current.walk)
    setTrip({ ms, left: goal < from })
    setAt(goal)
    timers.current.walk = window.setTimeout(() => setTrip(null), ms)
    return ms
  }
  const trick = async () => {
    const seat = gait.current
    if (!seat || !who.cast) return false
    const { playTrick } = await import('../../mascot/cast/tricks')
    return playTrick(who.id, { seat, pose: setMood, say })
  }
  useImperativeHandle(ref, () => ({ id: who.id, x, free: () => !now.current.busy, walkTo, say, face, hop: () => setHop((n) => n + 1), look, trick }))
  useEffect(() => () => Object.values(timers.current).forEach((t) => window.clearTimeout(t)), [])

  // Left alone, it lives.
  useEffect(() => {
    if (!live || chosen || held) return
    let t = 0
    const next = () => {
      t = window.setTimeout(() => {
        if (!now.current.busy && !document.hidden) {
          const r = Math.random()
          if (r < 0.42 && !spot) walkTo(now.current.at + (Math.random() < 0.5 ? -1 : 1) * (60 + Math.random() * 170))
          else if (r < 0.72) face(FACES[Math.floor(Math.random() * FACES.length)], 1800 + Math.random() * 1600)
          else if (r < 0.8) setHop((n) => n + 1)
        }
        next()
      }, 2600 + Math.random() * 7200)
    }
    next()
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, chosen, held])

  // ---------- in somebody's hands ----------
  const grab = useRef<{ id: number; x0: number; y0: number; up: boolean; trail: [number, number, number][] } | null>(null)
  const skip = useRef(false)
  const raf = useRef(0)
  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  const y = spot ? spot.y : ground(at, depth)
  const place = (px: number, py: number, turn = 0) => {
    const s = el.current!.style
    s.setProperty('transition', 'none')
    s.setProperty('translate', `${px}px ${py}px`)
    s.setProperty('rotate', `${turn}deg`)
  }
  const settle = () => {
    const s = el.current?.style
    s?.removeProperty('rotate')
    s?.removeProperty('transition')
  }
  // React writes the same `translate` again only when it changes: put it back by hand after a fall.
  useLayoutEffect(() => {
    if (!held && el.current) el.current.style.translate = `calc(${at} * var(--u)) calc(${y} * var(--u))`
  }, [held, at, y])

  const down = (e: Press) => {
    if (e.button) return
    grab.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, up: false, trail: [[e.clientX, e.clientY, e.timeStamp]] }
  }
  const move = (e: Press) => {
    const g = grab.current
    if (!g || g.id !== e.pointerId || !el.current) return
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0
    if (!g.up) {
      // A finger sideways moves the land; upwards, it picks up.
      if (e.pointerType === 'mouse' ? Math.hypot(dx, dy) < 6 : dy > -10 || Math.abs(dy) < Math.abs(dx)) return
      g.up = true
      cancelAnimationFrame(raf.current)
      const here = x()
      window.clearTimeout(timers.current.walk)
      setTrip(null)
      setAt(here)
      setHeld(true)
      setMood('scared')
      setSaid(null)
      g.x0 = e.clientX - here * unit()
      g.y0 = e.clientY - y * unit()
      setSpot(undefined)
      el.current.setPointerCapture(e.pointerId)
      sfx.squeak()
    }
    g.trail = [...g.trail.slice(-5), [e.clientX, e.clientY, e.timeStamp]]
    place(e.clientX - g.x0, e.clientY - g.y0 + 24, Math.max(-24, Math.min(24, (e.clientX - g.trail[0][0]) * 0.5)))
  }
  const release = (e: Press) => {
    const g = grab.current
    grab.current = null
    if (!g?.up || !el.current) return
    skip.current = true
    window.setTimeout(() => (skip.current = false), 60)
    const u = unit()
    const [ax, ay, at0] = g.trail[0]
    const span = Math.max(16, e.timeStamp - at0) / 1000
    let px = e.clientX - g.x0, py = e.clientY - g.y0 + 24
    let vx = Math.max(-1500, Math.min(1500, (e.clientX - ax) / span)), vy = Math.max(-1700, Math.min(1200, (e.clientY - ay) / span))
    let turn = 0, last = performance.now(), hits = 0
    const spin = vx * 0.35
    const fall = (t: number) => {
      const dt = Math.max(0, Math.min(0.034, (t - last) / 1000))
      last = t
      vy += (floats ? 700 : 2300) * dt
      if (floats) { vx *= 1 - 1.4 * dt; vy *= 1 - 1.6 * dt }
      px += vx * dt; py += vy * dt; turn += spin * dt
      if (px < 40 * u || px > 2960 * u) { px = Math.max(40 * u, Math.min(2960 * u, px)); vx *= -0.6 }
      const land = ground(px / u, depth) * u
      if (py >= land && vy > 0) {
        py = land
        if (!hits++) {
          const r = el.current!.getBoundingClientRect()
          if (vy > 500) { puff(r.left + r.width / 2, r.bottom - 8, r.width * 0.6); sfx.splat() }
          turn = 0
        }
        if (vy < 420 || hits > 2) return stand(px / u)
        vy *= -0.32; vx *= 0.5
      }
      place(px, py, hits ? 0 : turn)
      raf.current = requestAnimationFrame(fall)
    }
    const stand = (to: number) => {
      settle()
      setAt(to)
      setHeld(false)
      setHop((n) => n + 1)
      face('dizzy', 1700)
      window.clearTimeout(timers.current.say)
      timers.current.say = window.setTimeout(() => {
        const list = who.thrown
        if (list.length) say(list[Math.floor(Math.random() * list.length)])
        face('pout', 2200)
      }, 1500)
    }
    if (prefersReducedMotion()) return stand(px / u)
    raf.current = requestAnimationFrame(fall)
  }

  const pose = spot?.as ?? (floats ? 'float' : 'stand')
  return (
    <button
      ref={el}
      type="button"
      className="w-one"
      data-who={who.id}
      data-as={held ? 'held' : pose}
      data-walk={trip ? (trip.left ? 'left' : 'right') : undefined}
      data-off={live ? undefined : ''}
      data-chosen={chosen || undefined}
      tabIndex={live ? 0 : -1}
      aria-label={label ?? `${who.name}, ${who.hanzi}`}
      style={{ zIndex: held ? 2000 : Math.round(y), ['--s' as string]: (spot?.scale ?? 1) * who.size * (0.8 + (depth / 160) * 0.16), ['--d' as string]: `${-(who.id % 17) * 0.23}s`, transitionDuration: trip ? `${trip.ms}ms` : undefined }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onClick={() => !skip.current && onTap(who.id)}
      onDragStart={(e) => e.preventDefault()}
    >
      {!held && !floats && !spot && <span className="w-shadow" />}
      <span key={hop} className={hop ? 'w-hop' : undefined}>
        <span ref={gait} className="w-gait">
          <LivingMuc cast={who.look} look={gaze} mood={mood ?? (chosen ? 'happy' : under ?? who.mood)} still={!live || (!chosen && !held && (SMALL || !mood))} className="w-muc" />
          {!held && <GearPart gear={gear} />}
          <SealMark id={who.id} />
        </span>
      </span>
      {said && <Said text={said} />}
    </button>
  )
})
