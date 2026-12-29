import { useEffect, useRef, useState } from 'react'
import { haptic } from '../../utils/haptic'
import { inkBurst } from '../../motion/fx'
import { sfx } from '../../motion/sfx'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { MARKS, SealMark, type MarkKind } from './SealMark'
import { Companion } from '../../companion/Companion'

/** When the seal touches the paper: 37% of the 900ms seal-in keyframes. */
const LAND_MS = 333

export interface FinaleProps {
  kind: MarkKind
  /** Fired when the seal lands (start your own reveal, e.g. count up numbers). */
  onLand?: () => void
}

/**
 * The end of a session: a seal stamps the mark. One per screen, plays once on mount, never blocks the buttons
 * below it. The caption teaches the mark itself (优 = ưu).
 */
export function Finale({ kind, onLand }: FinaleProps) {
  const [calm] = useState(prefersReducedMotion)
  const print = useRef<HTMLSpanElement>(null)
  const land = useRef(onLand)
  land.current = onLand
  const [landed, setLanded] = useState(false)
  const good = kind !== 'push'

  useEffect(() => {
    if (calm) {
      setLanded(true)
      land.current?.()
      return
    }
    const timers = [
      window.setTimeout(() => {
        sfx.stamp()
        haptic.stamp()
        if (print.current) inkBurst(print.current, good ? { count: 22, spread: 130 } : { count: 8, spread: 70, colors: ['var(--seal)'] })
        setLanded(true)
        land.current?.()
      }, LAND_MS),
      window.setTimeout(() => { if (good) sfx.finish() }, LAND_MS + 260),
    ]
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [calm, good])

  const m = MARKS[kind]
  return (
    <div className="finale">
      <div className="finale-stage">
        <span className="finale-print" ref={print}>
          <SealMark kind={kind} size={84} animate={!calm} />
        </span>
        <Companion at="finale" mark={kind} landed={landed} />
      </div>
      <p className="finale-cap" aria-hidden="true">
        <span lang="zh">{m.han}</span> <b>{m.hanViet}</b>, {m.meaning}
      </p>
    </div>
  )
}
