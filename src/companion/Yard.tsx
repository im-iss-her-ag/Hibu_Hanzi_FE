// Mực off his place: a layer over the page where he can be carried and thrown about, until he is home again.
// The physics are in toss.ts; the only frames that run are the ones of this layer, and it goes when he lands.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Figure } from './figure/Figure'
import { SIT, tallness } from './figure/engine'
import { TOSS } from './lines'
import { eyes, letGo, pickUp, step, turn, wobble, type Phase, type World } from './toss'
import type { Drive, FigureHandle, FigureProps } from './types'

export interface Grab { x: number; y: number; id: number }

/** Throws in a row; a pause makes him forget. */
let thrown = 0
let thrownAt = 0
const FORGETS = 20_000
const ENOUGH = 5

const pick = (lines: readonly string[]) => lines[Math.floor(Math.random() * lines.length)]
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Drops of ink flung from a point. */
function ink(layer: HTMLElement, x: number, y: number, n: number, far: number, big: number) {
  for (let i = 0; i < n; i++) {
    const drop = layer.appendChild(document.createElement('i'))
    drop.className = 'mk-drop'
    const r = big * (0.5 + Math.random())
    const a = Math.random() * Math.PI * 2
    const d = far * (0.4 + Math.random() * 0.6)
    drop.style.cssText = `width:${r}px;height:${r}px;left:${x - r / 2}px;top:${y - r / 2}px`
    const to = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px)`
    drop
      .animate([{ transform: 'scale(.3)' }, { transform: `${to} scale(1)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `${to} translateY(26px) scale(.7)`, opacity: 0 }], { duration: 620 + big * 14, easing: 'cubic-bezier(.1,.7,.3,1)' })
      .finished.then(() => drop.remove(), () => drop.remove())
  }
}

interface Props extends Pick<FigureProps, 'pose' | 'outfit' | 'mood'> {
  size: number
  grab: Grab
  /** his own place, empty meanwhile */
  home: () => DOMRect
  onHome: () => void
}

export function Yard({ size, grab, home, onHome, pose = 'stand', outfit, mood }: Props) {
  const layer = useRef<HTMLDivElement>(null)
  const toy = useRef<HTMLDivElement>(null)
  const bubble = useRef<HTMLSpanElement>(null)
  const figure = useRef<FigureHandle>(null)
  const [shout, setShout] = useState('')
  const done = useRef(onHome)
  useLayoutEffect(() => void (done.current = onHome))

  useLayoutEffect(() => {
    const box = home()
    const still = calm()
    const unit = tallness(pose) / size
    const world: World = { w: 0, h: 0, size, foot: pose === 'sit' ? (SIT - 4) / unit : 0 }
    const measure = () => {
      world.w = document.documentElement.clientWidth
      world.h = window.innerHeight
    }
    measure()
    let s = pickUp({ x: box.x + size / 2, y: box.y + size / 2 }, [grab.x, grab.y])
    let id = grab.id
    let trail = [{ x: grab.x, y: grab.y, t: performance.now() }]
    let said: Phase | null = null
    let frame = 0
    let last = performance.now()

    /** The finger's speed over the last moment, in px/s. */
    const speed = (now: number): [number, number] => {
      trail = trail.filter((p) => now - p.t < 90)
      const a = trail[0]
      const b = trail[trail.length - 1]
      return a && b.t - a.t > 8 ? [((b.x - a.x) / (b.t - a.t)) * 1000, ((b.y - a.y) / (b.t - a.t)) * 1000] : [0, 0]
    }
    const at = (): [number, number] => {
      const r = home()
      return [r.x + size / 2, r.y + size / 2]
    }

    const draw = (dt: number) => {
      toy.current!.style.transform = `translate(${s.x - size / 2}px, ${s.y - size / 2}px) rotate(${s.a + wobble(s)}rad)`
      // His tentacles trail behind him, and hang when something holds him.
      const v = s.phase === 'held' ? s.pull : s.phase === 'air' ? [s.vx, s.vy] : [0, 0]
      const fast = Math.hypot(v[0], v[1])
      const k = -Math.min(0.02, 22 / (fast || 1))
      const hang = s.phase === 'held' ? 11 : 0
      const tip = turn([v[0] * k, v[1] * k + hang], -s.a)
      const legs: Drive['legs'] = s.phase === 'floor' || s.phase === 'stuck' ? 'stand' : s.phase === 'leap' && s.t > s.from.last * 0.6 ? pose : 'loose'
      figure.current?.drive({ legs, tip, q: s.q, eye: eyes(s) }, dt)
      const b = bubble.current
      if (b?.firstChild) {
        const [w, h] = [b.offsetWidth, b.offsetHeight]
        const above = s.y - size * 0.62 - h
        b.style.transform = `translate(${Math.min(world.w - w - 8, Math.max(8, s.x - w / 2))}px, ${above < 8 ? s.y + size * 0.72 : above}px)`
      }
    }

    const run = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000))
      last = now
      if (s.phase === 'held') {
        const v = speed(now)
        s.pull = [s.pull[0] + (v[0] - s.pull[0]) * 0.35, s.pull[1] + (v[1] - s.pull[1]) * 0.35]
      }
      // Two half steps: he is fast and small.
      const where = at()
      const hits = [...step(s, world, where, dt / 2), ...step(s, world, where, dt / 2)]
      if (still) s.a = s.va = 0
      for (const hit of hits) ink(layer.current!, hit.x, hit.y, 3 + Math.round(hit.power * 6), size * (0.5 + hit.power * 0.6), 7)
      if (s.phase === 'home') return done.current()
      draw(dt)
      if (s.phase !== said) {
        if (s.phase === 'held' && s.t > 0.5 && Math.abs(s.va) < 3) {
          said = s.phase
          setShout(Math.cos(s.a) < -0.5 ? TOSS.upsideDown : pick(TOSS.held))
        } else if (s.phase === 'stuck' || s.phase === 'floor') {
          said = s.phase
          setShout(s.phase === 'stuck' ? TOSS.stuck : thrown === ENOUGH - 1 ? TOSS.warning : pick(TOSS.landed))
        } else if (s.phase === 'leap' || (s.phase === 'air' && said === 'held')) {
          said = null
          setShout('')
        }
      }
      frame = requestAnimationFrame(run)
    }

    const move = (e: PointerEvent) => {
      if (e.pointerId !== id || s.phase !== 'held') return
      s.finger = [e.clientX, e.clientY]
      trail.push({ x: e.clientX, y: e.clientY, t: performance.now() })
    }
    const release = (e: PointerEvent) => {
      if (e.pointerId !== id || s.phase !== 'held') return
      if (still) return done.current()
      const now = performance.now()
      s.pull = e.type === 'pointercancel' ? [0, 0] : speed(now)
      const hard = Math.hypot(...s.pull) > 700
      letGo(s, world, at())
      if (!hard) return
      thrown = now - thrownAt < FORGETS ? (thrown % ENOUGH) + 1 : 1
      thrownAt = now
      if (thrown === ENOUGH) {
        // He did warn.
        ink(layer.current!, s.x, s.y, 22, size * 2.4, 26)
        setShout(TOSS.ink)
      }
    }
    const again = (e: PointerEvent) => {
      if (s.phase === 'held' || !e.isPrimary || e.button) return
      e.preventDefault()
      const { vq, q } = s
      s = Object.assign(pickUp(s, [e.clientX, e.clientY]), { vq, q })
      id = e.pointerId
      trail = [{ x: e.clientX, y: e.clientY, t: performance.now() }]
      said = null
    }

    const caught = toy.current!
    caught.addEventListener('pointerdown', again)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', release)
    window.addEventListener('pointercancel', release)
    window.addEventListener('resize', measure)
    draw(0.001)
    frame = requestAnimationFrame(run)
    return () => {
      cancelAnimationFrame(frame)
      caught.removeEventListener('pointerdown', again)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', release)
      window.removeEventListener('pointercancel', release)
      window.removeEventListener('resize', measure)
    }
    // One grab, one flight: what he wears or how big he is does not change under way.
  }, [])

  return createPortal(
    <div className="mk-yard" ref={layer} aria-hidden="true">
      <div className="mk-toy" ref={toy} style={{ width: size, height: size }}>
        <Figure ref={figure} size={size} pose={pose} outfit={outfit} mood={mood} />
      </div>
      <span className="mk-bubble mk-shout" ref={bubble} hidden={!shout}>
        {shout}
      </span>
    </div>,
    document.body,
  )
}

const FAR = 6
const TICKLE_MS = 420

/**
 * Lets him be picked up from his button: spread `press` on it, render `yard` beside it, and ask `tapped`
 * in its onClick (false: that was the end of a drag; 'tickle': the third quick tap).
 */
export function useYard(size: number, look: Pick<FigureProps, 'pose' | 'outfit' | 'mood'>, shown: boolean, figure: { current: FigureHandle | null }) {
  const [grab, setGrab] = useState<Grab | null>(null)
  const button = useRef<HTMLElement | null>(null)
  const stop = useRef<() => void>(() => {})
  const dragged = useRef(false)
  const taps = useRef<number[]>([])
  useEffect(() => () => stop.current(), [])
  // A dialog has opened with its own squid: he cannot be in two places.
  if (grab && !shown) setGrab(null)

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    dragged.current = false
    if (!e.isPrimary || e.button || grab) return
    stop.current()
    const from = { x: e.clientX, y: e.clientY, id: e.pointerId }
    button.current = e.currentTarget
    const move = (m: PointerEvent) => {
      if (m.pointerId !== from.id || Math.hypot(m.clientX - from.x, m.clientY - from.y) < FAR) return
      stop.current()
      dragged.current = true
      // Outlives the click that may follow the release, and no longer.
      window.addEventListener('pointerup', () => window.setTimeout(() => (dragged.current = false)), { once: true })
      setGrab(from)
    }
    const end = () => stop.current()
    stop.current = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
  }

  return {
    away: !!grab,
    press: { onPointerDown },
    tapped: (): boolean | 'tickle' => {
      if (dragged.current) return (dragged.current = false)
      const now = performance.now()
      taps.current = [...taps.current.filter((t) => now - t < TICKLE_MS * 2), now]
      if (taps.current.length < 3) return true
      taps.current = []
      return 'tickle'
    },
    yard: grab && shown && (
      <Yard
        {...look}
        size={size}
        grab={grab}
        home={() => button.current!.getBoundingClientRect()}
        onHome={() => {
          setGrab(null)
          figure.current?.act('land')
        }}
      />
    ),
  }
}
