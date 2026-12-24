import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { haptic } from '../utils/haptic'
import { inkBurst } from '../motion/fx'
import { sfx } from '../motion/sfx'
import { prefersReducedMotion } from '../hooks/useSwipe'
import { usePlayPrefs } from '../motion/prefs'
import { DoorRow } from './cast/book/Door'
import { useCast } from './cast/duty'
import { Muc, type MucMood } from './Muc'
import { MucSeat } from './seat'
import { PLAIN, useSeated } from './seats'
import { useDress } from './session/useDress'
import type { SoulMood } from './soul/rig'
import { Son } from './Son'
import { MARKS, SealMark, type MarkKind } from './SealMark'

/** When the seal touches the paper: 37% of the 900ms son-stamp / seal-in keyframes. */
const LAND_MS = 333

const FULL_MARKS = ['band'] as const

export interface FinaleProps {
  kind: MarkKind
  /** Fired when the seal lands (start your own reveal, e.g. count up numbers). */
  onLand?: () => void
  className?: string
}

/**
 * The end of a session: Son drops in and stamps the mark, Mực reacts. One per screen, plays once on mount, never
 * blocks the buttons below it. The caption teaches the mark itself (优 = ưu).
 */
export function Finale({ kind, onLand, className = '' }: FinaleProps) {
  const [calm] = useState(prefersReducedMotion)
  const [landed, setLanded] = useState(calm)
  const [settled, setSettled] = useState(calm)
  const print = useRef<HTMLSpanElement>(null)
  const land = useRef(onLand)
  land.current = onLand
  const good = kind !== 'push'

  useEffect(() => {
    if (calm) {
      land.current?.()
      return
    }
    const timers = [
      window.setTimeout(() => {
        setLanded(true)
        sfx.stamp()
        haptic.stamp()
        if (print.current) inkBurst(print.current, good ? { count: 22, spread: 130 } : { count: 8, spread: 70, colors: ['var(--seal)'] })
        land.current?.()
      }, LAND_MS),
      window.setTimeout(() => { if (good) sfx.finish() }, LAND_MS + 260),
      window.setTimeout(() => setSettled(true), LAND_MS + 1900),
    ]
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [calm, good])

  const { mascot } = usePlayPrefs()
  const cast = useCast()
  const who = useSeated()
  // A hard session: he yawns first, like you, then waves you on.
  const mood: SoulMood = !landed ? 'idle' : !good ? (settled ? 'sleepy' : 'yawn') : settled ? (kind === 'full' ? 'proud' : 'happy') : 'cheer'
  const look = { x: 0.8, y: landed ? 0.4 : -0.6 }
  const { ink, wear } = useDress(kind === 'full' && landed ? FULL_MARKS : undefined)
  const m = MARKS[kind]
  return (
    <div className={`finale ${className}`}>
      <div className="finale-stage">
        {mascot
          ? <MucSeat mood={mood} wear={wear} ink={ink} className="finale-muc" look={look} button={{ 'aria-label': who?.persona.name ?? 'Mực', tabIndex: -1 }} />
          : <Muc mood={PLAIN[mood] ?? (mood as MucMood)} className="finale-muc" look={look} />}
        <span className="finale-print" ref={print}>
          <SealMark kind={kind} size={84} animate={!calm} />
          <Son mood={landed ? 'proud' : 'stamp'} className={calm ? 'finale-son is-parked' : 'finale-son'} />
        </span>
      </div>
      <p className="finale-cap" aria-hidden="true">
        <span lang="zh">{m.han}</span> <b>{m.hanViet}</b>, {m.meaning}
      </p>
      {mascot && <Suspense fallback={null}><DoorRow cast={cast} lesson /></Suspense>}
    </div>
  )
}

/** Mực with a speech bubble. The text is real content (read by screen readers); the squid is not. */
export function MucSays({ children, mood = 'idle', size = 64, ink, side = 'right', className = '' }: { children: ReactNode; mood?: MucMood; size?: number; ink?: number; side?: 'right' | 'top'; className?: string }) {
  return (
    <div className={`says says-${side} ${className}`}>
      <Muc mood={mood} size={size} ink={ink} />
      <div className="says-bubble">{children}</div>
    </div>
  )
}
