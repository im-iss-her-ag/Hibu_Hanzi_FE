import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type Ref } from 'react'
import { prefersReducedMotion } from '../hooks/useSwipe'
import { sfx } from '../motion/sfx'
import { haptic } from '../utils/haptic'
import { Muc, type MucMood } from './Muc'
import { getSoul, openSeat, PLAIN, useSoul, type Box, type Seat, type Trip } from './seats'
import type { RigProps, SoulMood } from './soul/rig'

export type Poke = 'tap' | 'pet' | 'squirt'

export interface MucSeatProps extends RigProps {
  /** Tap (or Enter), stroked with a mouse, or squeezed and let go. */
  onPoke?: (how: Poke) => void
  /** Picked up. */
  onGrab?: () => void
  /** Back on the seat after a trip. */
  onLand?: (trip: Trip) => void
  /** Let go at a point, before he swims back: the moment to move this seat to another corner. */
  onDrop?: Seat['drop']
  /** Where he will sit, when that is not simply this element's box (it may still be sliding). */
  rect?: () => Box | null
  /** Leaning at rest, in degrees. The seat's CSS does the leaning. */
  tilt?: number
  /** Decoration only: no button, cannot be picked up. */
  quiet?: boolean
  seatRef?: Ref<HTMLButtonElement>
  button?: ButtonHTMLAttributes<HTMLButtonElement> & { 'data-testid'?: string }
}

const HOLD_MS = 430
const MOVE_PX = 8

/**
 * A place where Mực sits. He is drawn here while at rest, so he scrolls with the page and costs nothing; pull him off
 * and the flyer takes over until he is back. The newest seat on screen is the one he uses (seats.ts).
 */
export function MucSeat({ onPoke, onGrab, onLand, onDrop, rect, tilt = 0, quiet = false, seatRef, button, className = '', ...rig }: MucSeatProps) {
  const soul = useSoul()
  const host = useRef<HTMLElement>(null)
  const pose = useRef<HTMLSpanElement>(null)
  useImperativeHandle(seatRef, () => host.current as HTMLButtonElement)
  const [away, setAway] = useState(false)
  const [charging, setCharging] = useState(false)
  const now = useRef({ onPoke, onGrab, onLand, onDrop, rect, tilt, rig })
  now.current = { onPoke, onGrab, onLand, onDrop, rect, tilt, rig }

  const squash = (deep = 1) => {
    if (prefersReducedMotion()) return
    pose.current?.animate(
      [{ scale: '1 1' }, { scale: `${1 + 0.16 * deep} ${1 - 0.2 * deep}`, offset: 0.25 }, { scale: `${1 - 0.06 * deep} ${1 + 0.08 * deep}`, offset: 0.58 }, { scale: '1 1' }],
      { duration: 360, easing: 'ease-out' },
    )
  }

  const [seat] = useState<Seat>(() => ({
    rect: () => {
      if (now.current.rect) return now.current.rect()
      const r = host.current?.getBoundingClientRect()
      return r?.width ? r : null
    },
    tilt: () => now.current.tilt,
    rig: () => now.current.rig,
    setAway,
    land: (trip) => {
      squash()
      now.current.onLand?.(trip)
    },
    drop: (at, thrown) => now.current.onDrop?.(at, thrown),
  }))
  useLayoutEffect(() => openSeat(seat), [seat])

  // ---------- hands ----------

  const press = useRef<{ id: number; x: number; y: number; timer: number; full: boolean } | null>(null)
  const eaten = useRef(false)
  const release = () => {
    const p = press.current
    press.current = null
    if (p) window.clearTimeout(p.timer)
    setCharging(false)
    return p
  }
  useEffect(() => () => window.clearTimeout(press.current?.timer), [])

  const onPointerDown = (e: React.PointerEvent) => {
    eaten.current = false
    if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return
    // Squeezed: he puffs up. Letting go lets the ink out.
    const timer = window.setTimeout(() => {
      if (!press.current || !getSoul()) return
      press.current.full = true
      setCharging(true)
      haptic.tap()
    }, HOLD_MS)
    press.current = { id: e.pointerId, x: e.clientX, y: e.clientY, timer, full: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const stroke = useRef({ x: 0, dir: 0, turns: [] as number[] })
  const onPointerMove = (e: React.PointerEvent) => {
    const p = press.current
    if (!p) {
      if (e.pointerType === 'mouse') pet(e)
      return
    }
    if (p.id !== e.pointerId || Math.hypot(e.clientX - p.x, e.clientY - p.y) < MOVE_PX) return
    release()
    eaten.current = true
    const s = getSoul()
    if (!s || s.flyer.busy) return
    s.flyer.grab(seat, e)
    now.current.onGrab?.()
  }
  /** A mouse going back and forth over him, without a button: stroking. */
  const pet = (e: React.PointerEvent) => {
    const s = stroke.current
    const d = e.clientX - s.x
    if (Math.abs(d) < 5) return
    s.x = e.clientX
    if (Math.sign(d) === s.dir) return
    s.dir = Math.sign(d)
    s.turns = [...s.turns.filter((t) => e.timeStamp - t < 1400), e.timeStamp]
    if (s.turns.length < 5) return
    s.turns = []
    getSoul()?.temper.add('pet')
    now.current.onPoke?.('pet')
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const p = press.current
    if (!p || p.id !== e.pointerId) return
    release()
    if (!p.full || e.type !== 'pointerup') return
    eaten.current = true
    const r = seat.rect()
    if (r) getSoul()?.ink.squirt(r.left + r.width / 2, r.top + r.height * 0.86, now.current.tilt ? (now.current.tilt < 0 ? 170 : 10) : 90, r.height / 90)
    sfx.squirt()
    haptic.stamp()
    squash(1.3)
    now.current.onPoke?.('squirt')
  }

  const mood: SoulMood = charging ? 'charge' : (rig.mood ?? 'idle')
  const still = rig.still || away
  const plain: MucMood = PLAIN[mood] ?? (mood in ({ idle: 1, happy: 1, cheer: 1, think: 1, oops: 1, sleep: 1, write: 1, wave: 1 }) ? (mood as MucMood) : 'idle')
  const body = (
    <span ref={pose} className="seat-pose">
      {soul ? <soul.LivingMuc {...rig} mood={mood} still={still} /> : <Muc mood={plain} size={rig.size} ink={rig.ink} look={rig.look} still={still} />}
    </span>
  )
  if (quiet) return <span ref={host} className={`seat ${className}`} data-away={away || undefined} aria-hidden="true">{body}</span>
  return (
    <button
      ref={host as Ref<HTMLButtonElement>}
      type="button"
      {...button}
      className={`seat ${className}`}
      data-away={away || undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onContextMenu={(e) => press.current && e.preventDefault()}
      onClick={(e) => {
        if (e.detail !== 0 && eaten.current) return
        if (getSoul()?.flyer.busy) return
        squash(0.7)
        now.current.onPoke?.('tap')
      }}
    >
      {body}
    </button>
  )
}
