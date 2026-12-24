// Realm 6, Xưởng Truyện: Mèo Không Phải Mực. Ears and a tail on the same squid.
import type { LookPart } from '../types'
import { DOWN_L, DOWN_R } from '../../shape'
import type { RigLook } from '../../soul/rig'
import { oneOf } from './kit'

/** Ears flat when he is frightened or sorry for himself. */
const flat = (p: LookPart) => oneOf(p.mood, 'scared', 'sad', 'splat', 'oops', 'angry')
const turn = (p: LookPart, deg: number, x: number) => (flat(p) ? `rotate(${deg} ${x} 26)` : undefined)

/** Ears and tail are him, so they take the ink. */
function Skin(p: LookPart) {
  return (
    <g>
      <path className={`muc-limb ${oneOf(p.mood, 'scared', 'angry') ? 'cast-puffed' : 'cast-tail'}`} d={oneOf(p.mood, 'scared', 'angry') ? 'M88 98c22 8 38-8 38-34 0-9-2-14-6-18' : 'M86 101c18 10 38 4 38-14 0-13-12-18-8-31 3-9 11-9 15-3'} />
      <g transform={turn(p, -48, 40)}><path d="M28 40C23 22 18 3 21-9c1-5 6-6 10-3C41-4 52 6 58 15Z" /></g>
      <g transform={turn(p, 48, 80)}><path d="M92 40c5-18 10-37 7-49-1-5-6-6-10-3C79-4 68 6 62 15Z" /></g>
    </g>
  )
}
/** Pink inside the ears, and whiskers past both cheeks. */
const Ears = (p: LookPart) => (
  <g>
    <g transform={turn(p, -48, 40)}><path className="cast-pink" d="M31 21 27-3l19 16Z" /></g>
    <g transform={turn(p, 48, 80)}><path className="cast-pink" d="M89 21l4-24-19 16Z" /></g>
    {p.mood !== 'back' && <path className="cast-whisker" d="M25 76 3 71M25 84 4 88M95 76l22-5M95 84l21 4" />}
  </g>
)

/** Amber, narrowed, the pupil a thread. */
const Slits = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <path className="rig-gold" d={`M${cx - 15} 66q15-17 30 0q-15 12-30 0Z`} />
        <ellipse className="muc-dark" cx={cx} cy="64.500" rx="2" ry="7.500" />
        <path className="rig-lid" d={`M${cx - 15} 64q15-13 30 0`} />
      </g>
    ))}
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  54: {
    id: 54,
    slot: 'head',
    tweak: { lid: 0.24, slant: 3, gaze: [-0.55, 0.15], tempo: 0.9 },
    mouths: { smile: 'cat', grin: 'cat' },
    face: { eyes: 'none', mouth: 'cat', arms: [DOWN_L, DOWN_R], Eyes: Slits },
    Item: Ears,
    Skin,
  },
}
