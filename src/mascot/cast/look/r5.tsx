// Realm 5, Hai Cửa: Tu La Tranh Phần, with something gripped in every tentacle.
import type { LookPart } from '../types'
import { UP_L, UP_R } from '../../shape'
import type { RigLook } from '../../soul/rig'
import { Grip, oneOf } from './kit'

/** A gift box, a gourd of wine, a coin, a dumpling: each held tight. */
function Armful({ mood }: LookPart) {
  const jig = oneOf(mood, 'cheer', 'own', 'angry', 'scared', 'dizzy')
  return (
    <g className={jig ? 'cast-jig' : undefined}>
      <g className="cast-hug">
        <g transform="rotate(-13 7 89)">
          <rect className="rig-red" x="-10" y="74" width="33" height="31" rx="3.500" />
          <path className="rig-gold-line cast-ribbon" d="M6 74v31M-10 87h33M6 74c-3-9-12-8-9-2 2 3 6 3 9 2 3-9 12-8 9-2-2 3-6 3-9 2" />
        </g>
        <Grip d="M31 87C18 82 2 88-5 99" />
      </g>
      <g className="cast-hug cast-hug-2">
        <circle className="rig-gold" cx="114" cy="92" r="15.500" />
        <circle className="rig-gold" cx="115" cy="69" r="9.500" />
        <path className="muc-brush-stick" d="M115 60c0-5 3-7 7-8" />
        <path className="rig-red-line" d="M107 78q8 4 16 0" />
        <Grip d="M90 90c10 11 28 12 42 0" />
      </g>
      <g className="cast-hug cast-hug-3">
        <circle className="rig-gold" cx="33" cy="120" r="11.500" />
        <path className="cast-coin-hole" d="M29.500 116.500h7v7h-7Z" />
        <Grip d="M39 100c2 16-7 26-19 21" />
      </g>
      <g className="cast-hug">
        <path className="rig-cream cast-bun-edge" d="M75 121c0-10 7-16 15-16s15 6 15 16c0 5-3 7-8 7H83c-5 0-8-2-8-7Z" />
        <path className="rig-crease" d="M85 111q5 3 10 0M90 108v8" />
        <circle className="rig-red" cx="90" cy="108" r="3.500" />
        <Grip d="M80 101c-1 14 9 25 24 22" />
      </g>
    </g>
  )
}
/** And a scroll he has no tentacle left for, down the back. */
const Scroll = () => (
  <g transform="rotate(34 88 22)">
    <rect className="cast-paper" x="80" y="-14" width="16" height="62" rx="3" />
    <path className="cast-rod" d="M77-14h22" />
    <path className="rig-red-line" d="M80 4h16" />
  </g>
)

/** Eyes popping out to both sides. */
const Bulge = () => (
  <g className="cast-bulge">
    {[[35, -1], [85, 1]].map(([cx, side]) => (
      <g key={cx}>
        <circle className="cast-eyeball" cx={cx} cy="62" r="17" />
        <circle className="muc-dark" cx={cx + side * 6} cy="62" r="5.500" />
        <circle className="muc-white" cx={cx + side * 6 + 2} cy="60" r="1.800" />
      </g>
    ))}
  </g>
)
/** A grin of square teeth, all of it. */
const Teeth = () => (
  <g>
    <rect className="rig-teeth" x="37" y="80" width="46" height="17" rx="3" />
    <path className="rig-gums" d="M37 88.500h46M48.500 80v17M60 80v17M71.500 80v17" />
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  42: {
    id: 42,
    slot: 'hand',
    tweak: { lid: 0.1, slant: 6.500, tempo: 1.5 },
    brows: [[2, 13], [2, -13]],
    mouths: { smile: 'smirk', grin: 'grit' },
    face: { eyes: 'none', mouth: 'none', arms: [UP_L, UP_R], brows: [[-7, 24], [-7, -24]], blush: 'none', Eyes: Bulge, Extra: Teeth },
    Item: Armful,
    Back: Scroll,
  },
}
