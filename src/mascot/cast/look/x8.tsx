import type { LookPart } from '../types'
import { DOWN_L, DOWN_R } from '../../shape'
import { HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import { oneOf } from './kit'
import './x8.css'

const MIRROR = 'matrix(-1 0 0 1 120 0)'


type Mood = LookPart['mood']
const wags = (mood: Mood) => (oneOf(mood, 'happy', 'cheer', 'proud', 'shy', 'tender', 'wave', 'munch') ? 'x8-wag' : oneOf(mood, 'sad', 'sleep', 'sleepy', 'splat') ? undefined : 'x8-flick')

const Ears = ({ mood }: LookPart) => {
  const turn = oneOf(mood, 'own', 'sad', 'shy', 'sleep', 'scared', 'zoom', 'splat') ? -38 : oneOf(mood, 'think', 'cheer') ? 7 : 0
  return (
    <g>
      {[undefined, MIRROR].map((t) => (
        <g key={t ?? 'l'} transform={t}>
          <g transform={`rotate(${turn} 42 24)`}>
            <path d="M28 34C22 14 23 0 26-13Q42-4 55 17Z" />
            <path className="x8-ear-in" d="M32 21C30 11 30 4 31-2Q40 4 46 15Z" />
          </g>
        </g>
      ))}
    </g>
  )
}

const BRUSH = 'M86 112C112 124 138 112 136 86C135 72 128 62 136 46C114 52 108 68 112 84C114 96 102 104 90 98Z'
const TIP = 'M136 46C122 50 114 58 112 70l7-4 1 8 7-7 3 6c-2-10 0-17 6-27Z'
const Tail = ({ mood }: LookPart) => (mood === 'near' ? null : (
  <g className={wags(mood)}>
    <path className="x8-fur" d={BRUSH} />
    <path className="x8-pale" d={TIP} />
  </g>
))

const RUFF = 'M24 82C14 80 4 76-6 68C-4 80-1 86 4 90C-4 92-12 92-18 90C-10 102 0 106 10 106C6 112 0 116-4 118C10 122 22 118 30 114C30 122 30 126 28 130C40 128 48 124 52 119C55 126 58 130 60 134C62 130 65 126 68 119C72 124 80 128 92 130C90 126 90 122 90 114C98 118 110 122 124 118C120 116 114 112 110 106C120 106 130 102 138 90C132 92 124 92 116 90C121 86 124 80 126 68C116 76 106 80 96 82C86 92 74 96 60 96S34 92 24 82Z'
const BIB = 'M34 93q9 8 26 8t26-8l-5 12-7-3-3 12-7-7-4 11-4-11-7 7-3-12-7 3Z'
const Moon = ({ x, y, asleep }: { x: number; y: number; asleep?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="x8-moon" d="M4-15C-16-14-20 14 4 15C13 15 17 9 18 6C4 12-6-5 4-15Z" />
    {asleep && <path className="x8-moon-eye" d="M-9 0q3 3 6 0" />}
  </g>
)

function Wolf({ mood }: LookPart) {
  return (
    <g>
      <path className="x8-fur x8-ruff" d={RUFF} />
      <path className="x8-pale" d={BIB} />
      {mood === 'near' && (
        <g>
          <path className="x8-fur x8-ruff" d="M112 86C136 104 122 134 84 134C54 136 24 132 6 116C28 112 46 112 68 114C90 116 100 104 96 90Z" />
          <path className="x8-pale" d="M6 116c10-2 18-3 25-3l-4 6 9 2-6 5 8 4C24 128 13 123 6 116Z" />
          <Moon x={106} y={110} asleep />
        </g>
      )}
      {mood === 'own' && (
        <g>
          <Moon x={0} y={4} />
          <g className="x8-howl"><path d="M86 6q11 7 10 20M96-4q17 11 15 30M106-14q23 15 20 42" /></g>
        </g>
      )}
    </g>
  )
}

const Howl = () => (
  <g className="x8-bay">
    <path className="muc-line" d="M24 58q9-13 19-4M96 58q-9-13-19-4" />
    <ellipse className="x8-muzzle" cx="60" cy="68" rx="18" ry="27" />
    <path className="x8-nose" d="M50 45q10-6 20 0c-1 7-6 11-10 11s-9-4-10-11Z" />
    <ellipse className="muc-mouth-open" cx="60" cy="74" rx="10" ry="15" />
    <path className="rig-teeth" d="M53 64l3.500 7 3.500-6 3.500 6 3.500-7q-7-3-14 0Z" />
  </g>
)
const Fang = () => (
  <g>
    <path className="muc-line muc-line-thin" d="M50 83q9 8 22-1" />
    <path className="muc-white" d="m64 86 4.500 9 3.500-11Z" />
  </g>
)


const BLADES = [
  'M14 24C8 6-2 0-14 2C-2 6 2 14 4 26Z', 'M22 22C22 2 12-14 2-18C12-6 12 8 12 24Z', 'M34 18C38 0 34-14 26-26C40-16 46-2 44 18Z',
  'M50 16C50-4 56-18 68-24C62-12 61 2 62 16Z', 'M70 18C72 0 82-14 96-18C86-8 82 4 82 20Z', 'M90 22C96 6 106-4 120-4C108 2 102 12 102 24Z',
  'M102 26C112 16 122 14 134 20C122 20 116 26 112 32Z',
]
const Bloom = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="x8-petals">{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx="0" cy="-5" r="4.500" transform={`rotate(${a})`} />)}</g>
    <circle className="rig-gold" r="3.500" />
  </g>
)
function Basket({ mood }: LookPart) {
  return (
    <g>
      <g className={oneOf(mood, 'cheer', 'proud', 'own', 'zoom') ? 'x8-sway-fast' : oneOf(mood, 'sad', 'sleep', 'sleepy') ? 'x8-droop' : 'x8-sway'}>
        <g className="x8-grass">{BLADES.map((d) => <path key={d} d={d} />)}</g>
        {mood !== 'sad' && <g><Bloom x={8} y={4} /><Bloom x={108} y={8} />{oneOf(mood, 'cheer', 'proud', 'own') && <g><Bloom x={36} y={-14} /><Bloom x={86} y={-4} /></g>}</g>}
      </g>
      <path className="x8-mound" d="M-4 32C4 12 30 2 60 2s56 10 64 30Z" />
      <path className="x8-weave" d="M-8 30 14 112q46 16 92 0l22-82Z" />
      <path className="x8-weave-line" d="M-3 48q63 14 126 0M3 70q57 14 114 0M9 92q51 14 102 0M14 36l18 82M106 36l-18 82M38 38l10 82M82 38l-10 82" />
      <rect className="x8-rim" x="-13" y="25" width="146" height="11" rx="5.500" />
    </g>
  )
}
function Gran({ mood }: LookPart) {
  return (
    <g>
      <path className="x8-strap" d="M36 37C22 56 18 80 26 98M84 37c14 19 18 43 10 61" />
      {!oneOf(mood, 'back', 'own') && (
        <g className="x8-brow">
          <path d="M53 48q-8-9-19-4c-8 4-9 12-14 17 9 1 9-6 16-9q8-4 17-4Z" />
          <path d="M53 48q-8-9-19-4c-8 4-9 12-14 17 9 1 9-6 16-9q8-4 17-4Z" transform={MIRROR} />
        </g>
      )}
    </g>
  )
}

const Sprig = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="x8-pop">
      <path className="x8-stem" d="M0 0q-1-6 0-10" />
      <path className="x8-leaf" d="M0-9C-3-18-12-19-16-15C-12-9-6-6 0-9ZM0-9c3-9 12-10 16-6-4 6-10 9-16 6Z" />
    </g>
  </g>
)
const Cracking = () => (
  <g>
    <path className="muc-line" d="M27 62q12-16 25 0M68 62q13-16 25 0" />
    <path className="muc-line muc-line-thin" d="M24 62l-8-2M25 68l-7 4M96 62l8-2M95 68l7 4M34 46q10-6 19-1M86 46q-10-6-19-1" />
    <path className="muc-mouth-open" d="M35 76q25 8 50 0c-1 17-12 26-25 26S36 93 35 76Z" />
    <path className="rig-teeth" d="M63 80h9l-1 8q-4 3-7 0Z" />
    <path className="rig-tongue" d="M48 98c4-8 20-8 24 0-7 5-17 5-24 0Z" />
  </g>
)
const Cracks = () => (
  <g>
    {['x8-crack-edge', 'x8-crack'].map((c) => <path key={c} className={c} d="M35 76 24 81l3 8-11 7 2 10-12 8 3 12M24 81l-8-8M85 76l11 5-3 8 11 7-2 10 12 8-3 12M96 81l8-8M50 101l-6 9 7 7-5 9M70 101l7 8-6 8 5 9" />)}
    <path className="x8-soil" d="M-20 134c6-12 30-18 80-18s74 6 80 18Z" />
    <path className="x8-fissure" d="M60 118l-6 6 4 5-5 5M30 121l-8 5-12 0-8 7M92 121l9 4 10-1 10 8M43 120l-6 10M78 119l7 11" />
    <Sprig x={2} y={122} />
    <Sprig x={118} y={122} />
    <Sprig x={96} y={130} />
  </g>
)
const Keeping = () => (
  <g>
    <path className="x8-leaf x8-cup" d="M26 100c10 24 58 24 68 0-20 9-48 9-68 0Z" />
    <path className="x8-rib" d="M33 107q27 13 54 0" />
    <path className="x8-drop" d="M60 88c7 9 11 14 11 19a11 11 0 0 1-22 0c0-5 4-10 11-19Z" />
    <circle className="muc-white" cx="55.500" cy="105" r="2.800" />
    <circle className="muc-white" cx="59" cy="111" r="1.300" />
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  79: {
    id: 79,
    slot: 'neck',
    tweak: { lid: 0.32, slant: 4, gaze: [-0.85, 0.15], tempo: 1.05 },
    brows: [[1, 12], [1, -12]],
    mouths: { smile: 'flat', grin: 'smirk', open: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Eyes: Howl },
    near: { eyes: 'open', lid: 0.45, slant: -2, gaze: [1, 0.2], mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'big', Extra: Fang },
    Skin: Ears,
    Back: Tail,
    Item: Wolf,
    underHeld: true,
  },
  80: {
    id: 80,
    slot: 'back',
    tweak: { lid: 0.42, slant: -3, gaze: [0, 0.45], tempo: 0.4 },
    mouths: { grin: 'smile', open: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'big', Eyes: Cracking, Extra: Cracks },
    near: { eyes: 'closed', mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big', Extra: Keeping },
    Back: Basket,
    Item: Gran,
  },
}
