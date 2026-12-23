import { memo, useId } from 'react'
import './mascot.css'

export type MucMood = 'idle' | 'happy' | 'cheer' | 'think' | 'oops' | 'sleep' | 'write' | 'wave'

export interface MucProps {
  mood?: MucMood
  /** Rendered height in px (width follows). Omit to size it from CSS (`--muc-h`). */
  size?: number
  /** 0..1: how full of ink the body is. Mực is pale when empty and dark when full. Default: full. */
  ink?: number
  /** Which way the pupils look, -1..1 on each axis. */
  look?: { x: number; y: number }
  /** Stop every idle loop (off-screen, many on one page). */
  still?: boolean
  className?: string
}

const BODY = 'M60 5c6 0 10.5 5 16 14 12 19 21 33 21 52 0 22-16 34-37 34S23 93 23 71c0-19 9-33 21-52C49.5 10 54 5 60 5Z'
const FIN_L = 'M44 21C33 15 19 19 13 31c-2 4 0 8 4 9 9 2 17 0 23-5Z'
const FIN_R = 'M76 21c11-6 25-2 31 10 2 4 0 8-4 9-9 2-17 0-23-5Z'
const LEGS = ['M36 97c-1 9-6 12-9 18', 'M48 101c0 9-3 13-4 20', 'M60 102v22', 'M72 101c0 9 3 13 4 20', 'M84 97c1 9 6 12 9 18']

/** Arms per mood: [left, right] as [path, tip x, tip y]. The tip is the paddle at the end of the arm. */
type Arm = [string, number, number]
const DOWN_L: Arm = ['M29 84C18 87 13 93 12 101', 12, 102]
const DOWN_R: Arm = ['M91 84c11 3 16 9 17 17', 108, 102]
const UP_L: Arm = ['M29 82C16 80 9 70 9 57', 9, 55]
const UP_R: Arm = ['M91 82c13-2 20-12 20-25', 111, 55]
const ARMS: Record<MucMood, [Arm, Arm]> = {
  idle: [DOWN_L, DOWN_R],
  happy: [DOWN_L, DOWN_R],
  cheer: [UP_L, UP_R],
  think: [DOWN_L, ['M90 88c8 5 6 12-6 9-4-1-7-3-9-5', 74, 91]],
  oops: [['M29 82C19 80 15 84 21 88c4 3 9 3 13 1', 35, 88], ['M91 82c10-2 14 2 8 6-4 3-9 3-13 1', 85, 88]],
  sleep: [DOWN_L, DOWN_R],
  write: [DOWN_L, ['M91 83c10-1 16-6 18-14', 109, 68]],
  wave: [DOWN_L, UP_R],
}

function Eyes({ mood, look }: { mood: MucMood; look: { x: number; y: number } }) {
  if (mood === 'happy' || mood === 'cheer') {
    return <path className="muc-line" d="M34 67c2-9 17-9 19 0M67 67c2-9 17-9 19 0" />
  }
  if (mood === 'sleep') return <path className="muc-line" d="M34 66c3 6 15 6 18 0M68 66c3 6 15 6 18 0" />
  const at = mood === 'think' ? { x: 0.7, y: -0.9 } : mood === 'write' ? { x: 0.9, y: 0.1 } : mood === 'oops' ? { x: 0, y: 0.5 } : look
  const r = mood === 'oops' ? 5.5 : 8
  return (
    <g className="muc-eyes">
      {[44, 76].map((cx) => (
        <g key={cx}>
          <circle className="muc-white" cx={cx} cy="65" r="13" />
          <g className="muc-pupil" style={{ translate: `${at.x * 3.6}px ${at.y * 3.6}px` }}>
            <circle className="muc-dark" cx={cx} cy="65" r={r} />
            <circle className="muc-white" cx={cx + 2.8} cy="62" r="2.6" />
          </g>
        </g>
      ))}
    </g>
  )
}

function Mouth({ mood }: { mood: MucMood }) {
  if (mood === 'cheer') return <path className="muc-mouth-open" d="M52 80h16c0 6-3 10-8 10s-8-4-8-10Z" />
  if (mood === 'oops') return <ellipse className="muc-mouth-open" cx="60" cy="85" rx="3.5" ry="4.5" />
  if (mood === 'sleep') return <ellipse className="muc-mouth-open muc-breathe" cx="60" cy="83" rx="3" ry="2.5" />
  if (mood === 'think') return <path className="muc-line muc-line-thin" d="M56 84c3-2 6-2 9 0" />
  return <path className="muc-line muc-line-thin" d={mood === 'happy' || mood === 'wave' ? 'M53 81c3 5 11 5 14 0' : 'M55 82c2 3 8 3 10 0'} />
}

/** Everything that takes ink, drawn twice: pale underneath, dark on top and clipped at the ink level. */
function Shape({ arms }: { arms: [Arm, Arm] }) {
  return (
    <>
      <g className="muc-legs">{LEGS.map((d, i) => <path key={i} className="muc-leg" style={{ animationDelay: `${i * -370}ms` }} d={d} />)}</g>
      <path className="muc-fin muc-fin-l" d={FIN_L} />
      <path className="muc-fin muc-fin-r" d={FIN_R} />
      <path d={BODY} />
      {arms.map(([d, x, y], i) => (
        <g key={i} className={`muc-arm muc-arm-${i ? 'r' : 'l'}`}>
          <path className="muc-limb" d={d} />
          <circle cx={x} cy={y} r="7" />
        </g>
      ))}
    </>
  )
}

/** Mực: a small squid ("mực" is both the animal and the ink). Decorative: screen readers skip it. */
export const Muc = memo(function Muc({ mood = 'idle', size, ink = 1, look = { x: 0, y: 0 }, still = false, className = '' }: MucProps) {
  const id = useId()
  const arms = ARMS[mood]
  const level = Math.max(0, Math.min(1, ink))
  const full = level >= 1
  // Below half the face is still on the pale part: its lines switch to the dark ink.
  const pale = level < 0.5
  return (
    <svg
      className={`muc muc-${mood}${pale ? ' muc-pale' : ''}${still ? ' muc-still' : ''} ${className}`}
      viewBox="0 0 120 130"
      style={size ? { height: size, width: (size * 120) / 130 } : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <g className="muc-body">
        {!full && <g className="muc-empty"><Shape arms={arms} /></g>}
        {!full && (
          <clipPath id={id}>
            {/* The surface: one wave is 60 wide and slides by one period (transform); `translate` sets the level,
                0 under the feet and 1 above the head. A clipPath may not contain a <g>, so both sit on the path. */}
            <path className="muc-surf" style={{ translate: `0 ${(1 - level) * 116 + 6}px` }} d="M-60 0q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0v150H-60Z" />
          </clipPath>
        )}
        <g className="muc-ink" clipPath={full ? undefined : `url(#${id})`}><Shape arms={arms} /></g>
        <path className="muc-shine" d="M39 47c3-9 8-17 13-24" />
        <Eyes mood={mood} look={look} />
        <ellipse className="muc-cheek" cx="32" cy="81" rx="5.5" ry="3.8" />
        <ellipse className="muc-cheek" cx="88" cy="81" rx="5.5" ry="3.8" />
        <Mouth mood={mood} />
        {mood === 'write' && (
          <g className="muc-brush">
            <path className="muc-brush-stick" d="M112 40 104 88" />
            <path className="muc-brush-ferrule" d="m104.5 85 -.8 6" />
            <path className="muc-brush-tip" d="M99.5 90.5 107.5 91.8C107 98 104 102 100.5 106 99 101 98.5 96 99.5 90.5Z" />
          </g>
        )}
      </g>
      {mood === 'sleep' && (
        <g className="muc-zzz">
          <path d="M99 15h8l-8 9h8" />
          <path d="M113 0h6l-6 7h6" />
        </g>
      )}
    </svg>
  )
})
