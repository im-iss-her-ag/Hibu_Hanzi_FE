// Mực, the one with the red scarf, beside what he has to say on a page of the character sheet.
import { useEffect, useRef } from 'react'
import { Figure } from '../../companion/figure/Figure'
import type { Act, FigureHandle, Mood } from '../../companion/types'

export function Muc({ size, mood = 'idle', act, beat }: { size: number; mood?: Mood; act?: Act; beat?: string | number }) {
  const figure = useRef<FigureHandle>(null)
  useEffect(() => {
    if (!act) return
    // The squid is set up in the figure's own layout effects; give the page a moment to arrive.
    const t = setTimeout(() => figure.current?.act(act), 220)
    return () => clearTimeout(t)
  }, [act, beat])
  return <Figure ref={figure} size={size} mood={mood} />
}

export function Host({ children, mood, act, beat, size = 62 }: { children: React.ReactNode; mood?: Mood; act?: Act; beat?: string | number; size?: number }) {
  return (
    <div className="tr-show-sheet-host">
      <div className="tr-show-sheet-muc">
        <Muc size={size} mood={mood} act={act} beat={beat} />
      </div>
      <div className="tr-show-sheet-say">{children}</div>
    </div>
  )
}
