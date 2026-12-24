// Trời, its darkest two. 89 is a typhoon that has picked up somebody's tin roof, 90 an arc of ink in its five shades.
import { CHEEK_L, CHEEK_R, DOWN_L, DOWN_R, UP_L, UP_R } from '../../shape'
import type { RigLook } from '../../soul/rig'
import type { LookPart } from '../types'
import { Grip, inWind, oneOf } from './kit'
import './x9.css'

// ---------- 089 Bão Cấp Mười Hai ----------

/** The two hooked arms of the storm sign on every weather map, with him for the dot in the middle. */
const BANDS = [
  'M18 78C-6 44 8 3 54-13c36-12 70-3 88 23-22-11-44-10-62 1C54 27 40 50 42 74Z',
  'M102 50c24 34 10 75-36 91-36 12-70 3-88-23 22 11 44 10 62-1 26-16 40-39 38-63Z',
]
const GUSTS = 'M14 54C10 28 26 7 56-4M106 74c4 26-12 47-42 58'

/** Somebody's whole roof: corrugated, red, the aerial still on it. */
const Roof = () => (
  <g>
    <path className="x9-aerial" d="M9-12v-16M2-26h14M4-20h10" />
    <path className="x9-tin" d="M-19-13H19L31 12q-3.900 6-7.750 0t-7.750 0-7.750 0-7.750 0-7.750 0-7.750 0-7.750 0-7.750 0Z" />
    <path className="x9-ridge" d="M-11-11-18 9M-4-11-6 9M4-11 6 9M11-11 18 9" />
    <path className="x9-cap" d="M-19-13h38" />
  </g>
)

function Gale({ mood }: LookPart) {
  // In the eye of it, at last: the wall of the storm a long way off, and nothing turning close by but a toy.
  if (mood === 'near') return <path className="x9-eye" d="M-18 70a78 72 0 0 1 100-69M138 58a78 72 0 0 1-42 76" />
  const spent = oneOf(mood, 'sad', 'sleep', 'sleepy', 'yawn', 'bored', 'dry')
  const rage = inWind(mood) || oneOf(mood, 'own', 'cheer', 'angry', 'charge', 'nag')
  return (
    <g className={spent ? 'x9-spent' : rage ? 'x9-rage' : 'x9-turn'}>
      {BANDS.map((d) => <path key={d} className="x9-wind" d={d} />)}
      <path className="x9-gust" d={GUSTS} />
    </g>
  )
}

function Storm({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        {/* Somebody's roof, set down level and left to be called for. */}
        <g transform="translate(9 122) scale(.9)"><Roof /></g>
        <path className="x9-stick" d="M95 118 110 74" />
        <g transform="translate(111 70)">
          <g className="x9-pinwheel">
            {[0, 90, 180, 270].map((at, i) => <path key={at} className={i % 2 ? 'x9-blade' : 'x9-tin'} transform={`rotate(${at})`} d="M0 0V-21C11-21 17-10 15-1Z" />)}
          </g>
          <circle className="rig-gold" r="4" />
        </g>
        <Grip d="M93 96q5 10 15 8" />
      </g>
    )
  }
  const spent = oneOf(mood, 'sad', 'sleep', 'sleepy', 'bored', 'dry')
  return (
    <g>
      {!spent && <path className="x9-scarf-edge" d="M-8 104c24 24 86 24 134-10" />}
      {!spent && <path className="x9-scarf" d="M-8 104c24 24 86 24 134-10" />}
      <g transform={spent ? 'translate(3 121) rotate(-14)' : 'translate(121 3) rotate(21) scale(1.1)'}>
        <g className={spent ? undefined : inWind(mood) || oneOf(mood, 'own', 'cheer', 'angry') ? 'x9-rattle' : 'x9-flap'}><Roof /></g>
      </g>
    </g>
  )
}

/** The whole face caught in it, going round and round the nose. */
const Whirl = () => (
  <g>
    <g className="x9-whirl">
      <path className="x9-coil" d="M60 70c3-3 9 0 6 5-4 7-15 4-14-5s13-16 23-8 8 27-7 32-33-5-32-24 20-35 41-28" />
      <circle className="muc-white" cx="73" cy="53" r="12" />
      <ellipse className="muc-dark" cx="77" cy="56" rx="7" ry="3.500" transform="rotate(38 77 56)" />
      <circle className="muc-white" cx="45" cy="84" r="8.500" />
      <ellipse className="muc-dark" cx="42" cy="81.500" rx="5" ry="2.600" transform="rotate(38 42 81.5)" />
      <path className="muc-mouth-open" d="M89 69c1 16-13 30-34 29l-1-13c14 1 24-7 23-17Z" />
      <path className="muc-white" d="M78 68c2 12-10 21-23 19v-4c11 2 20-5 18-15Z" />
      <path className="muc-line muc-line-thin" d="M67 37q16 1 23 15M29 79q0 13 11 20" />
      <ellipse className="muc-cheek" cx="39" cy="61" rx="8" ry="4" transform="rotate(-50 39 61)" />
      <circle className="muc-cheek" cx="60" cy="70" r="3" />
    </g>
  </g>
)

// ---------- 090 Cầu Vồng Một Màu ----------

/** Part of a circle round (60, 72), clockwise from `a` to `b` degrees. */
function arc(r: number, a: number, b: number): string {
  const at = (deg: number) => `${(60 + r * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(72 + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`
  return `M${at(a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${at(b)}`
}
/** Scorched, thick, heavy, pale, clear: [radius, from, to], darkest outside. One stroke of the brush each. */
const SHADES = ([[81, 156, 370], [73, 165, 382], [65, 152, 374], [57, 170, 386], [49, 158, 368]] as const).map(([r, a, b]) => arc(r, a, b))
const BRISTLES = arc(83, 371, 382) + arc(80, 373, 387) + arc(77.500, 371, 378) + arc(82.500, 147, 154) + arc(78.500, 149, 155)

function Arc({ mood }: LookPart) {
  const chorus = oneOf(mood, 'own', 'happy', 'cheer', 'proud', 'wave', 'tender')
  return (
    <g className={oneOf(mood, 'sad', 'sleep', 'sleepy', 'dry') ? 'x9-droop' : inWind(mood) ? 'x9-blown' : mood === 'near' ? 'x9-rest' : 'x9-breathe'}>
      {SHADES.map((d, i) => <path key={d} className={`x9-shade x9-k${i + 1}${chorus ? ' x9-sing' : ''}`} style={chorus ? { animationDelay: `${i * 110}ms` } : undefined} d={d} />)}
      <path className="x9-bristle" d={BRISTLES} />
    </g>
  )
}

/** [x, y, size, shade]: the five of them, out of the arc and asleep round him. */
const DROPS = [[11, 119, 1.2, 1], [35, 134, 1.05, 2], [60, -4, 0.8, 5], [87, 135, 1, 3], [110, 121, 0.9, 4]] as const

const Siblings = ({ mood }: LookPart) => (mood === 'near' ? (
  <g>
    {DROPS.map(([x, y, s, k], i) => (
      <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
        <g className="cast-hug" style={{ animationDelay: `${i * -470}ms` }}>
          <path className="x9-drop-under" d="M0-17c6 9 12 13 12 19a12 12 0 0 1-24 0c0-6 6-10 12-19Z" />
          <path className={`x9-drop x9-k${k}`} d="M0-17c6 9 12 13 12 19a12 12 0 0 1-24 0c0-6 6-10 12-19Z" />
          <path className={k > 3 ? 'x9-doze-dark' : 'x9-doze'} d="M-7 1q3 3 6 0M2 1q3 3 6 0M-2 7q2 2 4 0" />
        </g>
      </g>
    ))}
  </g>
) : null)

/** Ring inside ring inside ring, down to the black in the middle. */
const Rings = () => (
  <g>
    {[43, 77].map((cx) => (
      <g key={cx}>
        {[16.500, 13.200, 9.900, 6.700, 3.600].map((r, i) => (
          <circle key={r} className={`x9-ring x9-w${i + 1}`} style={{ transformOrigin: `${cx}px 64px`, animationDelay: `${i * 130}ms` }} cx={cx} cy="64" r={r} />
        ))}
        <circle className="muc-white" cx={cx + 6} cy="58" r="2.800" />
      </g>
    ))}
    <path className="muc-line muc-line-thin" d="M30 40q11-8 24-3M66 37q13-5 24 3" />
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  89: {
    id: 89,
    slot: 'around',
    tweak: { slant: 3.500, gaze: [0.7, -0.15], tempo: 1.8 },
    brows: [[1, 17], [-5, -12]],
    mouths: { smile: 'open' },
    face: { eyes: 'none', mouth: 'none', arms: [UP_L, UP_R], blush: 'none', Extra: Whirl },
    near: { eyes: 'open', lid: 0.42, slant: -4, gaze: [1, -0.35], mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Back: Gale,
    Item: Storm,
  },
  90: {
    id: 90,
    slot: 'back',
    tweak: { lid: 0.14, gaze: [-0.45, -0.1], tempo: 0.8 },
    brows: [[-3, -3], [-3, 3]],
    face: { eyes: 'none', mouth: 'cat', arms: [CHEEK_L, CHEEK_R], front: 'both', blush: 'big', Extra: Rings },
    near: { eyes: 'closed', mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Back: Arc,
    Item: Siblings,
  },
}
