// Mực, the one companion with the red scarf, in the prompter box, with what he says.
import { useEffect, useRef } from 'react'
import { Figure } from '../../companion/figure/Figure'
import type { Act, FigureHandle, Mood } from '../../companion/types'

export interface PrompterProps {
  title: string
  children?: React.ReactNode
  mood?: Mood
  /** Played each time it (or `beat`) changes. */
  act?: Act
  beat?: string
}

export function Prompter({ title, children, mood = 'idle', act, beat }: PrompterProps) {
  const figure = useRef<FigureHandle>(null)
  useEffect(() => {
    if (!act) return
    // The squid is set up in the figure's own layout effects; give the box a moment to arrive.
    const t = setTimeout(() => figure.current?.act(act), 180)
    return () => clearTimeout(t)
  }, [act, beat])
  return (
    <div className="tr-show-prompter">
      <div className="tr-show-hutch">
        <Figure ref={figure} size={62} mood={mood} />
        <i />
      </div>
      <div className="tr-show-say" role="status">
        <b>{title}</b>
        {children && <span>{children}</span>}
      </div>
    </div>
  )
}
