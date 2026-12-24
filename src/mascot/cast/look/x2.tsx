// Xóm, its darkest two. Đầu Bếp's hat, taller than good sense; Bác Họ Xa's Tết bag, bigger than he is.
import type { LookPart } from '../types'
import { DOWN_L, DOWN_R, type Arm } from '../../shape'
import { HIP_L, HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import { inWind, oneOf } from './kit'
import './x2.css'

const Palms = ({ at }: { at: readonly (readonly [number, number])[] }) => (
  <g className="x2-palms">{at.map(([x, y]) => <circle key={x} cx={x} cy={y} r="7.500" />)}</g>
)

// ---------- 019 Đầu Bếp Lửa Lớn ----------

const Toque = () => (
  <g>
    <path className="x2-linen" d="M40 14C18 16 8-8 29-15c-4-17 23-25 34-11 13-16 42-6 34 12 21 6 13 31-16 28Z" />
    <path className="x2-pleat" d="M45 13q-4-12-13-17M60 13q1-16-1-28M75 13q5-12 14-18" />
    <path className="x2-linen" d="M36 12q24-7 48 0l2 19q-26-9-52 0Z" />
    <path className="x2-band" d="M36 23q24-8 48 0" />
  </g>
)
/** It puffs and steams when the pot does, and folds over when he is let down. At his ease he has it off. */
function Hat({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <g transform="translate(-22 113) rotate(-24 60 0) scale(.42)"><Toque /></g>
        {/* The one pot he never sends out: porridge, stirred slowly, and never quite right. */}
        <path className="x2-steam" d="M38 92c-7-8 6-13-1-22M84 93c7-8-6-13 1-23" />
        <path className="rig-straw x2-clay" d="M32 100h56c0 18-10 27-28 27s-28-9-28-27Z" />
        <ellipse className="rig-cream x2-clay" cx="60" cy="100" rx="29" ry="7" />
        <path className="x2-spoon" d="M66 100 92 82" />
        <Palms at={[[34, 115], [86, 115]]} />
      </g>
    )
  }
  const hot = oneOf(mood, 'angry', 'nag', 'charge', 'cheer', 'proud')
  const flat = oneOf(mood, 'sad', 'sleep', 'sleepy', 'yawn', 'splat')
  return (
    <g transform={flat ? 'translate(9 8) rotate(26 60 24)' : inWind(mood) ? 'translate(5 -6) rotate(17 60 24)' : 'rotate(-7 60 24)'}>
      <g className={hot ? 'x2-boil' : 'x2-rise'}><Toque /></g>
      {hot && <path className="x2-steam x2-jet" d="M20-12c-9-4-4-11-13-15M100-13c9-4 4-11 13-15M62-33c-6-6 4-9 0-15" />}
    </g>
  )
}

/** Cheeks drawn in, eyes on the ceiling, the ladle still at his lips. Nobody in the kitchen breathes. */
const Taste = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="63" r="14" />
        <g className="x2-ponder">
          <circle className="muc-dark" cx={cx + 3} cy="55.500" r="6" />
          <circle className="muc-white" cx={cx + 5} cy="53.500" r="1.700" />
        </g>
      </g>
    ))}
    <path className="muc-line" d="M29 47q13 1 26-3M63 37q15-8 27 5" />
    <path className="muc-line muc-line-thin" d="M27 75q10 8 1 18M93 75q-10 8-1 18" />
  </g>
)
const Sip = () => (
  <g>
    <path className="x2-spoon" d="M70 87 98 99" />
    <path className="rig-straw x2-clay" d="M53 84h23c0 8-5 12-11.500 12S53 92 53 84Z" />
    <ellipse className="rig-cream x2-clay" cx="64.500" cy="84" rx="11.500" ry="3.500" />
    <path className="x2-lips x2-smack" d="M54 81q6-6 11 0 5-6 11 0" />
  </g>
)

// ---------- 020 Bác Họ Xa ----------

/** Paper bag, rope handles, a gold lozenge for luck; the kite he means to ask about sticks out of the top. */
const Bag = () => (
  <g>
    <path className="x2-rope" d="M70 30c0-34 36-35 37-2M87 30c2-32 36-31 36-3" />
    <path className="x2-kite" d="m122-10 20 17-13 25-20-17Z" />
    <path className="x2-spar" d="m122-10 7 42m-20-17 33-8" />
    <path className="x2-rope x2-tail" d="M142 7c10 4 0 12 9 18" />
    <path className="x2-bag" d="M50 30h84l10 95q0 6-6 6H46q-6 0-6-6Z" />
    <path className="x2-fold" d="m50 30 4 10h76l4-10M126 42l8 86" />
    <path className="rig-gold" d="m116 63 19 19-19 19-19-19Z" />
    <path className="x2-seal" d="m116 73 9 9-9 9-9-9Z" />
  </g>
)
const Carried = ({ mood }: LookPart) => (mood === 'near'
  ? <g transform="translate(47 58) scale(.55)"><Bag /></g>
  : <g className={inWind(mood) || oneOf(mood, 'cheer', 'happy') ? 'x2-swing' : 'x2-lean'}><Bag /></g>)

const Cup = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="x2-steam" d="M-4-4c-4-5 4-8 0-13M6-4c-4-5 4-8 0-13" />
    <path className="rig-cream x2-porcelain" d="M-12 0h24c0 11-5 18-12 18S-12 11-12 0Z" />
    <path className="rig-red-line" d="M-10 6h20" />
  </g>
)
/** At his ease: the tea goes undrunk, his and yours, because an empty cup means going home. */
const Tea = ({ mood }: LookPart) => (mood === 'near' ? (
  <g>
    <Cup x={60} y={104} />
    <Palms at={[[45, 117], [75, 117]]} />
    <Cup x={-4} y={108} />
  </g>
) : null)

/** Both brows as high as they go and not a blink: he has asked, and he can wait all day. */
const Expect = () => (
  <g>
    {[43, 77].map((cx) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="65" r="15.500" />
        <circle className="muc-dark" cx={cx} cy="66" r="7" />
        <circle className="muc-white" cx={cx + 3} cy="62.500" r="2.800" />
      </g>
    ))}
    <path className="muc-line x2-high" d="M28 40q14-15 28-4M64 36q14-11 28 4" />
  </g>
)
const Waiting = () => (
  <g>
    <path className="muc-mouth-open" d="M48 86q12-4 24 0c0 8-5 12-12 12s-12-4-12-12Z" />
    <path className="rig-tongue" d="M53 95q7-6 14 0-7 6-14 0Z" />
    {/* Three, one after another. */}
    {[[22, 34, 1], [7, 14, 0.85], [0, -12, 0.7]].map(([x, y, s], i) => (
      <g key={y} className="x2-ask" style={{ animationDelay: `${i * 260}ms` }}>
        <path className="x2-quest" transform={`translate(${x} ${y}) scale(${s})`} d="M-7-9c0-9 15-9 15 0 0 6-8 5-8 12M0 12v.1" />
      </g>
    ))}
  </g>
)

// ---------- the faces ----------

const LADLE: Arm = ['M91 84c10 2 12 9 8 15', 98, 100]

export const LOOKS: Record<number, RigLook> = {
  19: {
    id: 19,
    slot: 'head',
    tweak: { lid: 0.08, slant: 4, tempo: 1.45 },
    brows: [[3, 17], [3, -17]],
    mouths: { smile: 'flat' },
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, LADLE], front: 'right', blush: 'none', Eyes: Taste, Extra: Sip },
    near: { eyes: 'closed', brows: [[-4, -14], [-4, 14]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Hat,
  },
  20: {
    id: 20,
    slot: 'back',
    handsFull: true,
    tweak: { slant: -1.5, tempo: 0.95 },
    brows: [[-5, -8], [-5, 8]],
    mouths: { smile: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'big', Eyes: Expect, Extra: Waiting },
    near: { eyes: 'open', lid: 0.34, gaze: [-0.9, 0.3], brows: [[-2, -7], [-2, 7]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both' },
    Back: Carried,
    Item: Tea,
  },
}
