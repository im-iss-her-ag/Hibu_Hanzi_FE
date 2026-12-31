// The squid on his board. Two drawings on top of each other: the one behind, fattened in cream, is his rim.
import { forwardRef, useImperativeHandle, useRef } from 'react'
import { Figure } from '../../companion/figure/Figure'
import type { Act, Drive, FigureHandle, Mood } from '../../companion/types'

export interface RiderHandle {
  drive: (now: Drive, dt: number) => void
  act: (what: Act) => void
  /** Moved on the course. */
  root: HTMLDivElement | null
  /** Jumps, dives and flips, on top of wherever the course put him. */
  hop: HTMLDivElement | null
}

export const Rider = forwardRef<RiderHandle, { size: number; mood: Mood }>(function Rider({ size, mood }, ref) {
  const root = useRef<HTMLDivElement>(null)
  const hop = useRef<HTMLDivElement>(null)
  const front = useRef<FigureHandle>(null)
  const back = useRef<FigureHandle>(null)
  useImperativeHandle(
    ref,
    () => ({
      drive: (now, dt) => {
        front.current?.drive(now, dt)
        back.current?.drive(now, dt)
      },
      act: (what) => {
        front.current?.act(what)
        back.current?.act(what)
      },
      get root() {
        return root.current
      },
      get hop() {
        return hop.current
      },
    }),
    [],
  )
  return (
    <div className="tr-surf-rider" ref={root} style={{ width: size, height: size }} aria-hidden="true">
      <div className="tr-surf-hop" ref={hop}>
        <div className="tr-surf-bob">
          <svg className="tr-surf-board" viewBox="0 0 130 30">
            <path d="M3 13C20 3 96 1 127 8C122 22 96 27 62 27C32 27 8 23 3 13Z" fill="#ffc53d" stroke="#fff3d6" strokeWidth="4" strokeLinejoin="round" />
            <path d="M12 14C40 9 90 8 118 11" fill="none" stroke="#e0503e" strokeWidth="5" strokeLinecap="round" />
            <path d="M26 27L32 30L40 27Z" fill="#c07c10" />
          </svg>
          <div className="tr-surf-squid">
            <span className="tr-surf-rimmed">
              <Figure ref={back} size={size} mood={mood} />
            </span>
            <Figure ref={front} size={size} mood={mood} />
          </div>
        </div>
      </div>
    </div>
  )
})
