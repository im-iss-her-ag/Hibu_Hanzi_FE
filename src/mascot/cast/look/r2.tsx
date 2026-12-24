// Realm 2, Xóm: Cô Giáo Phấn, with the long ruler she points at the board.
import type { LookPart } from '../types'
import { DOWN_L, DOWN_R } from '../../shape'
import type { RigLook } from '../../soul/rig'
import { Grip, oneOf } from './kit'

function Ruler() {
  return (
    <g>
      <rect className="cast-board" x="101" y="-8" width="15" height="122" rx="2.500" />
      <path className="cast-tick" d={Array.from({ length: 11 }, (_, i) => `M101 ${8 + i * 8}h${i % 2 ? 5 : 8}`).join('')} />
      <rect className="rig-red" x="101" y="-8" width="15" height="9" rx="2.500" />
    </g>
  )
}

/** In hand, and a tap of it when she nags. */
const Held = ({ mood, free }: LookPart) => (free ? (
  <g transform="rotate(9 108 100)">
    <g className={oneOf(mood, 'nag', 'angry') ? 'cast-tap' : 'cast-held'}>
      <Ruler />
      <Grip d="M94 96c8-3 18-1 22 7" />
    </g>
  </g>
) : null)
/** Hands busy: stuck down the back of her collar, like a sword. */
const Slung = ({ free }: LookPart) => (free ? null : <g transform="rotate(36 76 66) translate(-32 -4)"><Ruler /></g>)

/** The glasses have slid down her nose; the look comes over the top of them. */
const Slipped = () => (
  <g>
    <path className="cast-lens" d="M31 75h25v6a12.500 11 0 0 1-25 0ZM64 75h25v6a12.500 11 0 0 1-25 0Z" />
    <path className="rig-glasses cast-frame" d="M31 75h25v6a12.500 11 0 0 1-25 0ZM64 75h25v6a12.500 11 0 0 1-25 0ZM56 77q4-4 8 0M31 76l-9-9M89 76l9-9" />
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  11: {
    id: 11,
    slot: 'hand',
    tweak: { lid: 0.12, slant: 2, tempo: 0.95 },
    face: { eyes: 'open', lid: 0.14, gaze: [0, -1], pupil: 7, brows: [[-2, -4], [-7, 8]], mouth: 'flat', arms: [DOWN_L, DOWN_R], blush: 'none', lift: -4, Extra: Slipped },
    Item: Held,
    Back: Slung,
  },
}
