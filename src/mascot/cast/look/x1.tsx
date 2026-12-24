// Nhà, its darkest two. Chú Vui Tính's party shades, pushed so far up they stand off his head; Cô Giữ Gia Phả's keys
// to drawers nobody else can find.
import type { LookPart } from '../types'
import { DOWN_L, DOWN_R, UP_R, type Arm } from '../../shape'
import { HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import { inWind, oneOf } from './kit'
import './x1.css'

const Palms = ({ at }: { at: readonly (readonly [number, number])[] }) => (
  <g className="x1-palms">{at.map(([x, y]) => <circle key={x} cx={x} cy={y} r="7.500" />)}</g>
)

// ---------- 009 Chú Vui Tính ----------

/** One half of the shades, wing tip and all; the other is its mirror. */
const Lens = () => (
  <g>
    <path className="x1-frame" d="M11-19C24-13 42-16 57-11c5 2 3 14-1 20-4 7-10 9-18 9-13 0-20-8-20-18 0-6-4-13-7-19Z" />
    <path className="x1-glass" d="M24-8c10-3 21-2 29 1 1 7-4 18-15 18S23 2 24-8Z" />
    <path className="x1-glint" d="m29-3 8-4M30 3l3-1.500" />
  </g>
)
const Shades = () => (
  <g>
    <g transform="translate(-3 0)"><Lens /></g>
    <g transform="matrix(-1 0 0 1 123 0)"><Lens /></g>
    <path className="x1-bridge" d="M52-7q8-8 16 0M9-18C-4-16-8-4-5 6M111-18c13 2 17 14 14 24" />
  </g>
)

/**
 * Up on his forehead, both wings in the air. When it gets to him they come down over his eyes, and that is the only
 * sign he gives. At his ease they lie folded and a small lamp is on: the one at home.
 */
function Specs({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <g transform="translate(-19 118) rotate(-9 60 0) scale(.55)"><Shades /></g>
        <path className="x1-light" d="m104 86-13 39h54l-13-39Z" />
        <path className="x1-pole" d="M118 84v41M108 126h20" />
        <path className="rig-gold x1-edge" d="M106 62h24l10 24H96Z" />
        <path className="x1-chain" d="M107 86v15" />
        <circle className="rig-red" cx="107" cy="103" r="4" />
      </g>
    )
  }
  if (oneOf(mood, 'sad', 'shy')) return <g transform="translate(0 64)"><Shades /></g>
  const fly = inWind(mood) || mood === 'own'
  return (
    <g transform={fly ? 'translate(5 4) rotate(-27 60 8)' : 'translate(0 12) rotate(-14 60 0)'}>
      <g className={oneOf(mood, 'cheer', 'happy', 'proud', 'own') ? 'x1-bounce' : 'cast-bob'}><Shades /></g>
    </g>
  )
}

/** Head right back, eyes screwed shut with it, and a mouth that takes half the face. */
const Roar = () => (
  <g>
    <path className="muc-line x1-squeeze" d="m30 66 14-10 13 9M63 65l13-9 14 10" />
    <path className="muc-line muc-line-thin" d="m28 58-7-5m6 13-9 1M92 58l7-5m-6 13 9 1" />
    <path className="muc-line" d="M32 45q10-11 23-4M65 41q13-7 23 4" />
    <path className="muc-mouth-open x1-guffaw" d="M32 73h56c0 19-12 30-28 30S32 92 32 73Z" />
    <path className="muc-white" d="M35 73h50l-1 7q-24 5-48 0Z" />
    <path className="rig-tongue" d="M45 98c3-11 27-11 30 0q-15 10-30 0Z" />
    {/* Laughed till it came out of his eyes. */}
    <g className="x1-fling"><path className="rig-sweat" d="M14 62c-7 0-11 3-11 7a6 6 0 0 0 11 2c2-3 1-6 0-9ZM106 62c7 0 11 3 11 7a6 6 0 0 1-11 2c-2-3-1-6 0-9Z" /></g>
  </g>
)

// ---------- 010 Cô Giữ Gia Phả ----------

/** An old cabinet key: ring, shank, and a bit cut like a comb. */
const Key = ({ turn, long }: { turn: number; long: number }) => (
  <g transform={`rotate(${turn})`}>
    <circle className="x1-bow" cy="20" r="6" />
    <path className="x1-shank" d={`M0 26v${long}`} />
    <path className="rig-gold x1-edge" d={`M2 ${26 + long - 14}h13v5h-6v3h6v7H2Z`} />
  </g>
)
function Keys({ mood }: LookPart) {
  const near = mood === 'near'
  return (
    <g>
      {near && (
        <g>
          {/* The family book, open at the page with no name; the brush has been hovering there a long while. */}
          <path className="rig-red" d="M18 92q22-6 42 3 20-9 42-3v34q-22-5-42 3-20-8-42-3Z" />
          <path className="rig-cream" d="M23 95q19-4 37 4 18-8 37-4v26q-19-3-37 3-18-6-37-3Z" />
          <path className="cast-print" d="M30 101v15M38 102v15M46 103v13" />
          <path className="x1-blank" d="M67 103h23v15H67z" />
          <g className="x1-hover">
            <path className="muc-brush-stick" d="M100 72 84 96" />
            <path className="muc-brush-tip" d="m81 93 7 5-11 10c-1-5 0-11 4-15Z" />
          </g>
          <Palms at={[[30, 122], [92, 92]]} />
        </g>
      )}
      <path className="x1-cord" d={near ? 'M28 88q8 8 4 14' : 'M26 87q28 30 76 12'} />
      <g transform={near ? 'translate(2 98) scale(.6)' : 'translate(104 97)'}>
        <g className={inWind(mood) || oneOf(mood, 'cheer', 'nag', 'own') ? 'x1-jingle' : 'x1-sway'}>
          <Key turn={34} long={16} />
          <Key turn={-6} long={22} />
          <Key turn={-52} long={18} />
          <circle className="x1-ring" r="15" />
        </g>
      </g>
    </g>
  )
}

/** Both eyes gone as far away from you as they will go, and a finger laid across what she is not saying. */
const Hush = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <path className="muc-white" d={`M${cx - 15} 60h30c2 13-7 19-15 19s-17-6-15-19Z`} />
        <circle className="muc-dark" cx={cx - 9} cy="67" r="6.500" />
        <circle className="muc-white" cx={cx - 7} cy="64.500" r="1.900" />
        <path className="rig-lid" d={`M${cx - 17} 59.500h34`} />
      </g>
    ))}
    <path className="muc-line" d="M31 50q12-3 23 1M64 43q12-11 27-1" />
  </g>
)
const Shush = () => (
  <g>
    <path className="muc-line" d="M42 86q8 6 16 1t20-3m-37-2-2 5m40-8 3 5" />
    <path className="x1-finger-edge" d="M62 101 60 79" />
    <path className="x1-finger" d="M62 101 60 79" />
  </g>
)

// ---------- the faces ----------

const SHH: Arm = ['M91 85c2 16-14 24-29 16', 62, 101]

export const LOOKS: Record<number, RigLook> = {
  9: {
    id: 9,
    slot: 'head',
    tweak: { slant: -1, tempo: 1.35 },
    brows: [[-4, -7], [-1, 3]],
    mouths: { smile: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [HOLD_L, UP_R], front: 'both', blush: 'big', lift: -5, Eyes: Roar },
    near: { eyes: 'open', lid: 0.14, pupil: 9.5, gaze: [0.9, 0.35], brows: [[-1, -10], [-1, 10]], mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'none' },
    Item: Specs,
  },
  10: {
    id: 10,
    slot: 'neck',
    tweak: { lid: 0.24, gaze: [-0.8, 0], tempo: 0.75 },
    mouths: { grin: 'smile', open: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, SHH], front: 'right', Eyes: Hush, Extra: Shush },
    near: { eyes: 'open', lid: 0.3, gaze: [0.5, 0.9], brows: [[-2, -13], [-2, 13]], mouth: 'wobble', arms: [HOLD_L, HOLD_R], front: 'both' },
    Item: Keys,
  },
}
