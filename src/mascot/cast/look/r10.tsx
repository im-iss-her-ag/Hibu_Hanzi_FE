// Realm 10, Vũ Trụ: Ngôi Sao Nhỏ Xíu, a star set on the forehead.
import type { LookPart } from '../types'
import { DOWN_L, DOWN_R } from '../../shape'
import type { RigLook } from '../../soul/rig'
import { oneOf } from './kit'

const spark = (x: number, y: number, r: number) => `M${x} ${y - r}q${r * 0.18} ${r * 0.82} ${r} ${r}q${-r * 0.82} ${r * 0.18} ${-r} ${r}q${-r * 0.18} ${-r * 0.82} ${-r} ${-r}q${r * 0.82} ${-r * 0.18} ${r} ${-r}Z`

function Star({ mood }: LookPart) {
  const dim = oneOf(mood, 'sleep', 'sleepy', 'sad', 'bored')
  const blaze = oneOf(mood, 'cheer', 'proud', 'own')
  // Low enough not to poke into what is written above his seat.
  return (
    <g className={dim ? 'cast-dim' : undefined} transform="translate(4.8 11) scale(.92)">
      <g className={blaze ? 'cast-blaze' : 'cast-shimmer'}>
        <path className="cast-star" d="M60-24 70-3l23 3-17 16 5 23-21-11-21 11 5-23L27 0l23-3Z" />
        <path className="cast-glint" d="M51 5q1-7 5-12" />
      </g>
      {!dim && <path className="rig-gold cast-sparks" d={spark(103, -10, 8) + spark(14, 2, 6)} />}
    </g>
  )
}

/** Four-petalled eyes, twinkling. */
const Sparkle = () => (
  <g>
    {[43, 77].map((cx) => (
      <g key={cx}>
        <circle className="muc-dark" cx={cx} cy="65" r="13.500" />
        <g className="cast-twinkle" style={{ transformOrigin: `${cx}px 65px` }}>
          <path className="muc-white" d={spark(cx, 65, 15.5)} />
        </g>
        <circle className="rig-gold" cx={cx} cy="65" r="3.500" />
      </g>
    ))}
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  91: {
    id: 91,
    slot: 'head',
    tweak: { slant: -2.500, gaze: [0, -0.75], tempo: 1.3 },
    face: { eyes: 'none', mouth: 'grin', arms: [DOWN_L, DOWN_R], blush: 'big', Eyes: Sparkle },
    Item: Star,
  },
}
