// Tiên Môn, its darkest two: a brush bigger than its bearer slung across the back; horns, candied haws and a cape.
import type { LookPart } from '../types'
import { DOWN_L, DOWN_R } from '../../shape'
import { HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import { Grip, inWind, oneOf } from './kit'
import './x4.css'

// ---------- 039 Kiếm Tu Một Nét ----------

/** Drawn upright about its middle: tip at y = -103, the end of the handle at y = 80. */
export const BRUSH =
  '<path class="x4-shaft" d="M0-38V72"/><path class="x4-node" d="M-8-8H8M-8 30H8"/><path class="rig-red" d="M-9 70H9v10H-9z"/><path class="rig-red-line" d="M0 80q-12 12-4 24M0 80q4 14 14 18"/><path class="x4-hair" d="M2-103C5-88 25-82 23-68 22-59 14-56 11-52H-11C-14-56-23-60-23-69-23-82-9-87 2-103Z"/><path class="x4-gleam" d="M-4-88C-12-81-15-74-12-64M4-89c2 12 11 14 10 25"/><path class="cast-silver" d="M-13-53h26l-3 17h-20Z"/>'
const Brush = () => <g dangerouslySetInnerHTML={{ __html: BRUSH }} />

/** One horizontal stroke, 一: in on a needle point, out on a hard press. */
const Stroke = ({ className }: { className: string }) => (
  <path className={className} d="M0 14C18 7 42 9 60 3l8-6q12 5 14 15l-9 8q-7-7-17-8C36 11 20 14 0 14Z" />
)

function Sheathed({ mood }: LookPart) {
  if (mood === 'near') {
    // The old sheet: one stroke of its own, and somebody's small red circle beside it.
    return (
      <g>
        <g transform="rotate(-4 60 114)">
          <path className="x4-old" d="M20 95h80v39H20Z" />
          <g transform="translate(34 108) scale(.62)"><Stroke className="x4-mark" /></g>
          <circle className="rig-red-line" cx="86" cy="107" r="5.500" />
        </g>
        <Grip d="M27 93c-9 7-9 15-1 18M93 93c9 9 9 24-2 29" />
      </g>
    )
  }
  return mood === 'back' ? <path className="x4-cord" d="M29 70 92 102" /> : (
    <g>
      <path className="x4-cord" d="M95 82Q70 112 30 101" />
      <circle className="rig-gold" cx="79" cy="99" r="4.500" />
    </g>
  )
}
const Slung = ({ mood }: LookPart) =>
  mood === 'near' ? (
    <g transform="translate(58 126) rotate(84) scale(.86)"><Brush /></g>
  ) : (
    <g className="x4-slung">
      <g transform="translate(74 58) rotate(38)">
        <g className={inWind(mood) || oneOf(mood, 'angry', 'nag') ? 'x4-rattle' : oneOf(mood, 'cheer', 'proud') ? 'x4-lift' : 'x4-breathe'}><Brush /></g>
      </g>
    </g>
  )

/** Both eyes gone into one stroke, 一, sharp at one end and pressed at the other. */
const OneStroke = () => (
  <g>
    <g className="x4-cut"><g transform="translate(18 56) scale(1.080 1.150)"><Stroke className="x4-eye" /></g></g>
    <path className="x4-spark" d="M109 48q1.500 9 10 10.500-8.500 1.500-10 10.500-1.500-9-10-10.500 8.500-1.500 10-10.500Z" />
  </g>
)
const Level = () => <path className="muc-line muc-line-thin" d="M53 88h14" />

// ---------- 040 Ma Đầu Thích Kẹo ----------

const HORN = 'M44 20C27 22 12 8 13-16c8 16 22 17 37 16Z'
const Horns = () => (
  <g>
    {[undefined, 'matrix(-1 0 0 1 120 0)'].map((flip) => (
      <g key={flip ?? 'l'} transform={flip}>
        <path className="x4-horn" d={HORN} />
        <path className="x4-ridge" d="M19-2q5 16 22 19" />
      </g>
    ))}
  </g>
)
/** Four haws on a stick; drawn upright, held at y = 0. */
function Haws() {
  return (
    <g>
      <path className="x4-stick" d="M0 16V-86" />
      {[-21, -39, -57, -75].map((y) => (
        <g key={y}>
          <circle className="x4-haw" cx="0" cy={y} r="11" />
          <path className="cast-glint" d={`M-6 ${y - 1}q1-5 6-6`} />
        </g>
      ))}
    </g>
  )
}
/** Too long by a long way: the hem lies about on the floor, where feet go. */
const Cape = ({ mood }: LookPart) => (
  <g className={inWind(mood) ? 'cast-flap' : 'x4-cape-sway'}>
    <path className="x4-cape" d="M38 68C16 80 4 104-18 126q14-4 18 6 8-10 18-1 8-10 20-1 9-9 19 1 11-9 23-3l19-7C92 106 98 86 82 68Z" />
    <path className="x4-fold" d="M32 90Q20 112 6 124M50 100q-6 18-12 27" />
  </g>
)
const Storybook = () => (
  <g>
    <g transform="translate(104 112) rotate(22) scale(.62)"><Haws /></g>
    <path className="x4-cover" d="M19 96q21-7 41 3 20-10 41-3v31q-20-5-41 3-21-8-41-3Z" />
    <path className="cast-paper" d="M24 96q19-4 36 5 17-9 36-5v26q-19-3-36 4-17-7-36-4Z" />
    <path className="cast-tick" d="M32 104q10-1 20 3M32 111q10-1 20 3M68 108h20M68 115q8-2 14-1" />
    <Grip d="M22 92c-8 11-5 21 5 24M98 92c8 11 5 21-5 24" />
  </g>
)
function Demon({ mood, free }: LookPart) {
  return (
    <g>
      <g className={oneOf(mood, 'sad', 'sleepy', 'sleep') ? 'x4-horns-low' : undefined}><Horns /></g>
      {mood === 'near' ? <Storybook /> : mood !== 'back' && <circle className="rig-gold" cx="60" cy="104" r="5" />}
      {free && mood !== 'near' && (
        <g className={oneOf(mood, 'happy', 'wave') ? 'cast-tap' : 'cast-held'}>
          <g transform="translate(111 98) rotate(9)"><Haws /></g>
          <Grip d="M93 97c6 8 15 9 25 3" />
        </g>
      )}
    </g>
  )
}
/** Cape, and the haws stuck out behind while the hand is busy. */
const Back40 = ({ mood, free }: LookPart) => (
  <g>
    {!free && mood !== 'near' && <g transform="translate(94 92) rotate(46)"><Haws /></g>}
    <Cape mood={mood} free={free} />
  </g>
)

const LIDS = 'M28 55 57 68q-5 9-16 6T28 55ZM92 55 63 68q5 9 16 6t13-19Z'
/** Two seconds of pure evil, then the laugh he actually has gets out. The fang stays for both. */
const Wicked = () => (
  <g>
    <g className="x4-evil">
      <path className="x4-gloom" d="M46 26v17M54 22v24M62 24v19M70 28v13" />
      <path className="muc-white" d={LIDS} />
      <circle className="muc-dark" cx="45" cy="68" r="3.400" />
      <circle className="muc-dark" cx="75" cy="68" r="3.400" />
      <path className="rig-teeth" d="M38 80q22 9 46-6-3 20-24 21-18 0-22-15Z" />
      <path className="rig-gums" d="M45 84l5 4 6-2 5 4 6-4 6 1 6-5" />
      <path className="x4-fang" d="m68 85 5 12 5-14Z" />
    </g>
    <g className="x4-good">
      <path className="muc-line x4-arc" d="M32 68q11-17 23 0M65 68q12-17 23 0" />
      <path className="muc-mouth-open" d="M42 77h36q-1 20-18 20T42 77Z" />
      <path className="rig-tongue" d="M51 93q9-9 19 0-9 7-19 0Z" />
      <path className="x4-fang" d="m66 77 5 11 5-11Z" />
      <ellipse className="muc-cheek" cx="29" cy="80" rx="9" ry="6" />
      <ellipse className="muc-cheek" cx="91" cy="80" rx="9" ry="6" />
      <path className="rig-sweat" d="M27 56c-6 2-9 6-7 9 3 3 8-1 7-9ZM93 56c6 2 9 6 7 9-3 3-8-1-7-9Z" />
    </g>
  </g>
)
/** The end of a story got to him: brimming, and one over the edge. */
const Teary = () => (
  <g>
    <path className="rig-water" d="M33 75q11 6 22 0M65 75q11 6 22 0" />
    <path className="rig-tear rig-sweat" d="M83 76c5 7 7 11 7 14a7 7 0 0 1-14 0c0-3 2-7 7-14Z" />
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  39: {
    id: 39,
    slot: 'back',
    tweak: { lid: 0.3, slant: 4, tempo: 0.7 },
    brows: [[2, 11], [2, -11]],
    mouths: { smile: 'flat', grin: 'smile', open: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[-2, 8], [-2, -8]], blush: 'none', Eyes: OneStroke, Extra: Level },
    near: { eyes: 'open', lid: 0.42, slant: -3, gaze: [0, 0.9], brows: [[1, -6], [1, 6]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both' },
    Item: Sheathed,
    Back: Slung,
  },
  40: {
    id: 40,
    slot: 'head',
    tweak: { lid: 0.18, slant: 5 },
    brows: [[0, 17], [0, -17]],
    mouths: { smile: 'smirk' },
    face: { eyes: 'none', mouth: 'none', arms: [['M29 84C12 80 8 97 29 98', 31, 98], DOWN_R], blush: 'none', Eyes: Wicked },
    near: { eyes: 'open', pupil: 10.5, gaze: [0, 0.8], brows: [[-3, -18], [-3, 18]], mouth: 'wobble', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big', Extra: Teary },
    Item: Demon,
    Back: Back40,
  },
}
