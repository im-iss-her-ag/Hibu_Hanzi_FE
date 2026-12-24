// Vũ Trụ, its darkest two. 99 carries the characters people left behind, in a basket on his back. 100 is not there:
// a squid-shaped gap in the paper (its outline is drawn in x10.css) and one smile.
import { DOWN_L, DOWN_R } from '../../shape'
import { HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import type { LookPart } from '../types'
import { Grip, oneOf } from './kit'
import './x10.css'

// ---------- 099 Vong ----------

/** A slip of paper with a character gone pale on it, standing or leaning: [x, y, degrees, character]. */
function Slip({ x, y, turn, han }: { x: number; y: number; turn: number; han: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <rect className="cast-paper" x="-9.500" y="-18" width="19" height="38" rx="3" />
      <text className="x10-faded" y="-6">{han}</text>
    </g>
  )
}
const SLIPS = [[76, 8, -24, '书'], [95, -4, -5, '雨'], [115, 0, 13, '家'], [133, 15, 31, '友']] as const

/** A gùi: woven, wide at the mouth, and full. Its mouth is at y 24, from x 68 to 142. */
function Basket({ mood }: { mood?: string }) {
  return (
    <g>
      {SLIPS.map(([x, y, turn, han], i) => (
        <g key={han} className={mood && oneOf(mood as LookPart['mood'], 'cheer', 'happy', 'proud', 'scared') ? 'x10-flutter' : undefined} style={{ animationDelay: `${i * -140}ms` }}>
          <Slip x={x} y={y} turn={turn} han={han} />
        </g>
      ))}
      <path className="x10-basket" d="M68 24h74l-15 79q-2 9-12 10H95q-10-1-12-10Z" />
      <path className="x10-weave" d="M73 48q32 9 64 0M78 72q27 9 54 0M82 94q23 8 46 0M87 30l7 76M105 30v80M123 30l-7 76" />
      <path className="x10-rim" d="M66 25h78" />
    </g>
  )
}

const OnHisBack = ({ mood }: LookPart) => (mood === 'near' || mood === 'back' ? null : <g className="x10-load"><Basket mood={mood} /></g>)

function Carried({ mood }: LookPart) {
  // Turned away, what he carries is all there is to see of him.
  if (mood === 'back') return <g transform="translate(-34 10) scale(.9)"><Basket /></g>
  if (mood === 'near') {
    return (
      <g>
        {/* Set down for once. */}
        <g transform="translate(58 51) scale(.64)"><Basket /></g>
        {/* The one he holds longest, and what he wipes it with. */}
        <g className="x10-held">
          <rect className="cast-paper" x="39" y="84" width="42" height="44" rx="4" />
          <text className="x10-heart" x="60" y="104">心</text>
          <g className="x10-wipe"><path className="x10-cloth" d="M32 118q10-7 20-2l-2 12q-9-3-17 2Z" /></g>
          <Grip d="M36 100q-1 14 9 17M84 100q2 10-6 13" />
        </g>
      </g>
    )
  }
  return (
    <g>
      {/* The band of the basket, across his middle. */}
      <path className="x10-band" d="M27 93q33 17 66 0" />
      {oneOf(mood, 'sad', 'sleep', 'sleepy') && <g transform="translate(10 122) rotate(-78) scale(.8)"><Slip x={0} y={0} turn={0} han="记" /></g>}
    </g>
  )
}

/** Wiped sideways: every part of him there three times over, and none of them sharp. */
const Blur = () => (
  <g className="x10-blur">
    {([[-11, 0.2], [10, 0.32], [0, 0.75]] as const).map(([dx, o]) => (
      <g key={dx} transform={`translate(${dx} 0)`} opacity={o} className={dx ? 'x10-ghost' : undefined}>
        <ellipse className="muc-white" cx="43" cy="65" rx="13" ry="10" />
        <ellipse className="muc-white" cx="77" cy="65" rx="13" ry="10" />
        <ellipse className="muc-dark" cx="44" cy="66" rx="7" ry="5" />
        <ellipse className="muc-dark" cx="78" cy="66" rx="7" ry="5" />
        <path className="muc-line muc-line-thin" d="M52 86q4-5 8-1t9-2" />
      </g>
    ))}
    <path className="x10-smear" d="M24 60h30M66 70h32M40 87h22" />
  </g>
)

// ---------- 100 Vô ----------

/** A smile with nobody behind it: one touch of the brush. */
const Floating = () => (
  <g className="x10-float">
    <path className="x10-grin" d="M24 68q6 34 40 31 27-3 35-35-15 22-38 23-23 2-37-19Z" />
    <path className="muc-line muc-line-thin" d="M19 73q5-2 9-9M93 59q5 7 11 8" />
  </g>
)

/** 八, one stroke to each side: the gap he is has a shape once the strokes are back. */
const Strokes = ({ mood }: LookPart) => (mood === 'near' ? (
  <g>
    <path className="x10-stroke x10-stroke-1" d="M28-6c2 8 3 12 1 24C25 56 8 100-18 128q-7 3-9-1C-4 96 10 58 14 24q2-12-1-18-1-6 5-9t10-3Z" />
    <path className="x10-stroke x10-stroke-2" d="M93-2c0 46 18 92 53 114q3 6-4 8l-20 3C96 100 80 56 80 12q0-10 6-13t7-1Z" />
  </g>
) : null)

const Nothing = () => null

export const LOOKS: Record<number, RigLook> = {
  99: {
    id: 99,
    slot: 'back',
    tweak: { lid: 0.24, slant: -3.500, gaze: [0, 0.45], tempo: 0.55 },
    brows: [[-1, -13], [-1, 13]],
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Extra: Blur },
    near: { eyes: 'open', lid: 0.1, gaze: [-0.2, 0.9], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both' },
    Back: OnHisBack,
    Item: Carried,
  },
  100: {
    id: 100,
    slot: 'around',
    tweak: { tempo: 0.5 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Extra: Floating },
    near: { eyes: 'none', mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'none' },
    Back: Strokes,
    Item: Nothing,
  },
}
