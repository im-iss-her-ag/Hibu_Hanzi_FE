// Realm 7, Biển: Cá Vàng Mười Giây, who wears the bowl.
import type { LookPart } from '../types'
import { DOWN_L, DOWN_R } from '../../shape'
import type { RigLook } from '../../soul/rig'
import { oneOf } from './kit'

function Bowl({ mood }: LookPart) {
  return (
    <g>
      <path className="cast-glass" d="M32 97C14 89 4 72 4 52 4 20 29-7 60-7s56 27 56 59c0 20-10 37-28 45Z" />
      <g className={oneOf(mood, 'dizzy', 'scared', 'zoom', 'splat', 'cheer') ? 'cast-slosh' : 'cast-water'}>
        <path className="cast-sea" d="M13 24q9-6 19 0t19 0 19 0 19 0 18 0c6 9 9 18 9 28 0 20-10 37-28 45H32C14 89 4 72 4 52c0-10 3-19 9-28Z" />
        <path className="cast-surface" d="M13 24q9-6 19 0t19 0 19 0 19 0 18 0" />
      </g>
      <path className="cast-shine" d="M15 44c2-17 13-31 28-37M13 56v5" />
      <path className="cast-rim" d="M29 99h62" />
      <g className="cast-bubbles">
        <circle cx="101" cy="62" r="4.500" />
        <circle cx="106" cy="45" r="3" />
        <circle cx="96" cy="78" r="2.500" />
      </g>
    </g>
  )
}

/** Eyes as big as they go. */
const Round = () => (
  <g className="muc-eyes">
    {[41, 79].map((cx) => (
      <g key={cx}>
        <circle className="cast-eyeball" cx={cx} cy="61" r="18" />
        <circle className="muc-dark" cx={cx} cy="61" r="12.500" />
        <circle className="muc-white" cx={cx + 4.500} cy="56" r="4.500" />
        <circle className="muc-white" cx={cx - 5} cy="66" r="2.200" />
      </g>
    ))}
  </g>
)
/** Lips out, letting bubbles go. */
const Blub = () => (
  <g>
    <circle className="cast-lips" cx="60" cy="87" r="6" />
    <g className="cast-blub">
      <circle cx="75" cy="83" r="4" />
      <circle cx="86" cy="72" r="6" />
      <circle cx="96" cy="56" r="8" />
    </g>
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  62: {
    id: 62,
    slot: 'head',
    tweak: { slant: -1.500, tempo: 1.15 },
    mouths: { smile: 'kiss' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'big', Eyes: Round, Extra: Blub },
    Item: Bowl,
    // What he holds is outside the glass.
    underHeld: true,
  },
}
