// Công ty, its darkest two: a locked diary bristling with index tabs, and a paper crown that says VIP.
import type { LookPart } from '../types'
import type { SoulMood } from '../../soul/rig'
import { DOWN_L, DOWN_R } from '../../shape'
import { HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import { Grip, oneOf } from './kit'
import './x3.css'

// ---------- 029 Thư Ký Biết Tuốt ----------

/** Moods that lift the left tentacle away from the side: what it held is tucked behind instead. */
const leftBusy = (mood: SoulMood) =>
  oneOf(mood, 'cheer', 'oops', 'scorn', 'nag', 'pout', 'back', 'scared', 'zoom', 'splat', 'charge', 'proud', 'shy', 'munch', 'read', 'angry', 'sad')

/** Everything filed already: tabs stick out like teeth, a ribbon trails, and a combination lock holds it shut. */
function Diary() {
  return (
    <g>
      {[[50, -28], [66, -23], [82, -28], [98, -21]].map(([y, x], i) => (
        <path key={y} className={i % 2 ? 'x3-tab-gold' : 'x3-tab'} d={`M-10 ${y}H${x + 4}q-4 0-4 4v4q0 4 4 4h${-14 - x}Z`} />
      ))}
      <path className="x3-ribbon" d="M2 116h11v27l-5.500-6-5.500 6Z" />
      <rect className="cast-paper" x="-9" y="47" width="42" height="72" rx="4" />
      <rect className="x3-leather" x="-14" y="43" width="42" height="73" rx="5" />
      <path className="x3-spine" d="M-6 45v69M3 56h17M3 64h11" />
      <path className="x3-strap" d="M-14 89h48" />
      <rect className="x3-lock" x="3" y="80" width="33" height="19" rx="4" />
      {[10, 19.500, 29].map((x, i) => (
        <g key={x}>
          <rect className="x3-wheel" x={x - 3.500} y="82.500" width="7" height="14" rx="2" />
          <path className="x3-dial" style={{ animationDelay: `${i * 260}ms` }} d={`M${x - 2} 87h4M${x - 2} 92h4`} />
        </g>
      ))}
    </g>
  )
}
/** The one page she never fills in, with a palm tree doodled on it. */
const OpenDiary = () => (
  <g>
    <path className="x3-leather" d="M20 95q20-6 40 2 20-8 40-2v33q-20-5-40 2-20-7-40-2Z" />
    <path className="cast-paper" d="M25 97q18-4 35 3 17-7 35-3v26q-18-3-35 3-17-6-35-3Z" />
    <path className="cast-rule" d="M60 101v23" />
    <path className="cast-tick" d="M32 105h20M32 111h20M32 117h13" />
    <path className="x3-doodle" d="M77 121q3-9 0-15M77 106q-8-6-13-1M77 106q8-6 13-1M77 106q-2-8-9-7M77 106q2-8 9-7M66 122q11-4 23 0M89 100a3 3 0 1 0 .1 0" />
    <Grip d="M23 91c-7 10-4 21 5 25M97 91c7 10 4 21-5 25" />
  </g>
)
function Secretary({ mood }: LookPart) {
  if (mood === 'near') return <OpenDiary />
  if (leftBusy(mood)) return null
  return (
    <g className={oneOf(mood, 'happy', 'wave') ? 'cast-tap' : 'cast-held'}>
      <g transform="translate(-4 1) rotate(-6 8 84)"><Diary /></g>
      <Grip d="M31 93c-8 12-21 15-34 10" />
    </g>
  )
}
const Back29 = ({ mood }: LookPart) => (leftBusy(mood) ? <g transform="translate(-4 -14) rotate(-20 8 84)"><Diary /></g> : null)

/** Eyes shut, serene, with a flick of lash: she has seen this already. Now and then they open a sliver to check. */
const Knowing = () => (
  <g>
    {[44, 76].map((cx) => {
      const out = cx < 60 ? -1 : 1
      return (
        <g key={cx}>
          <g className="x3-peek">
            <path className="muc-white" d={`M${cx - 13} 64h26q-1 12-13 12t-13-12Z`} />
            <circle className="muc-dark" cx={cx + 6} cy="69" r="5" />
            <circle className="muc-white" cx={cx + 8} cy="67" r="1.600" />
            <path className="rig-lid" d={`M${cx - 14} 63.500h28`} />
          </g>
          <path className="muc-line x3-shut" d={`M${cx - 12} 63q12 14 24 0M${cx + 12 * out} 63l${8 * out}-7`} />
        </g>
      )
    })}
  </g>
)
/** A long smile hooked into a dimple, and the tick she had ready. */
const Ticked = () => (
  <g>
    <path className="muc-line muc-line-thin" d="M46 82q13 13 27 0M77 77q4 5 0 10" />
    <path className="x3-tick-edge" d="m94 44 9 10 19-26" />
    <path className="x3-tick" d="m94 44 9 10 19-26" />
  </g>
)

// ---------- 030 Khách Hàng Khó Tả ----------

/** Cut by hand, never quite even, one point already folded over from all the changes. */
function Crown({ plain }: { plain?: boolean }) {
  return (
    <g>
      <path className="x3-crown" d="M28 36 21-6 40 12 49-23 62 9 74-19 81 10q12-22 31-4l5 16-20-11-6 25q-31-9-63 0Z" />
      <path className="x3-fold" d="m112 6 5 16-20-11Z" />
      {plain
        ? <path className="x3-tape" d="m76 12 9 23M72 24l18-7" />
        : <><text className="x3-vip" x="59" y="29">VIP</text><path className="x3-tape" d="m82 17 11 13" /></>}
    </g>
  )
}
function Client({ mood }: LookPart) {
  if (mood === 'near') {
    // Off his head at last: in the lap, with the only thing they cannot draw.
    return (
      <g>
        <g transform="translate(-25 94) rotate(-18 40 20) scale(.66)"><Crown /></g>
        <g transform="translate(80 87) rotate(10)">
          <path className="cast-paper" d="M-17 0h34v41h-34Z" />
          <text className="x3-ask" y="29">?</text>
        </g>
        <Grip d="M28 93c-9 10-7 18 4 21M92 93c10 9 11 17 3 24" />
      </g>
    )
  }
  const droop = oneOf(mood, 'sad', 'oops', 'splat', 'dizzy')
  const slid = oneOf(mood, 'sleep', 'sleepy', 'yawn')
  return (
    <g className={oneOf(mood, 'cheer', 'proud', 'happy') ? 'x3-hop' : oneOf(mood, 'angry', 'nag') ? 'x3-shake' : undefined}>
      <g transform={slid ? 'translate(-5 9) rotate(-19 60 24)' : droop ? 'translate(5 15) rotate(9 60 34) scale(1 .7)' : 'rotate(-5 60 30)'}>
        <Crown plain={mood === 'back'} />
      </g>
    </g>
  )
}

/** One eye narrowed to a slit, the other wide: two storeys of doubt. */
const Weighing = () => (
  <g>
    <path className="muc-white" d="M29 68q15-11 30 0-15 9-30 0Z" />
    <circle className="muc-dark x3-weigh" cx="49" cy="66" r="4" />
    <path className="rig-lid" d="M28 66q16-9 32 0" />
    <circle className="muc-white" cx="78" cy="61" r="15.500" />
    <g className="x3-weigh">
      <circle className="muc-dark" cx="82" cy="57" r="6.500" />
      <circle className="muc-white" cx="84" cy="55" r="2" />
    </g>
  </g>
)
/** Lips bunched right over to one cheek, trying it on one side; and the words that will not come. */
const Hmm = () => (
  <g>
    <g className="x3-hmm">
      <path className="muc-line muc-line-thin" d="M55 90q13 3 23-6" />
      <path className="muc-line x3-pout" d="M80 74q14 0 3 8q12 7-4 11" />
    </g>
    {[105, 116, 127].map((x, i) => <circle key={x} className="x3-dot" style={{ animationDelay: `${i * 240}ms` }} cx={x} cy={52 - i * 5} r="4" />)}
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  29: {
    id: 29,
    slot: 'around',
    tweak: { lid: 0.2, gaze: [0.5, -0.1], tempo: 0.75 },
    brows: [[-1, 0], [-4, 8]],
    mouths: { grin: 'smirk' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[1, -4], [-10, 14]], Eyes: Knowing, Extra: Ticked },
    near: { eyes: 'open', lid: 0.24, gaze: [0.5, -1], brows: [[-4, -8], [-4, 8]], mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Secretary,
    Back: Back29,
  },
  30: {
    id: 30,
    slot: 'head',
    tweak: { lid: 0.14, gaze: [-0.6, -0.4], tempo: 1.15 },
    brows: [[2, 7], [-5, -7]],
    mouths: { smile: 'flat', grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [['M30 90c-9 6-7 14 6 11 6-1 10-3 13-6', 50, 94], DOWN_R], front: 'both', brows: [[11, 9], [-13, -10]], Eyes: Weighing, Extra: Hmm },
    near: { eyes: 'open', lid: 0.2, slant: -5, gaze: [0.4, 0.8], brows: [[-2, -14], [-2, 14]], mouth: 'wobble', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Client,
  },
}
