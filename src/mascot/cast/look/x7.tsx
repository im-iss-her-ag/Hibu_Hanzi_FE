import type { LookPart } from '../types'
import { DOWN_L, DOWN_R } from '../../shape'
import { FIST_L, FIST_R, type RigLook } from '../../soul/rig'
import { oneOf } from './kit'
import './x7.css'

const MIRROR = 'matrix(-1 0 0 1 120 0)'


const ANTLER = 'M46 17C42 1 30-6 14-9C6-11 1-18 2-25M32-4C33-12 30-19 24-24M17-9C10-4 3-3-4-6'
const WHISKERS = {
  rest: 'M51 76C36 70 30 86 14 84C0 82 1 66-10 64C-20 63-21 76-12 76C-8 76-7 71-10 70',
  lively: 'M51 76C36 66 28 82 12 74C0 68 2 50-10 48C-20 47-22 60-13 60C-9 60-8 55-11 54',
  slack: 'M51 77C38 76 32 92 22 100C14 107 18 120 6 122C-3 123-5 112 3 112C7 112 8 116 5 117',
  stiff: 'M51 74C40 66 34 70 24 56L15 58L8 38L-2 41L-9 20C-12 13-19 17-16 23',
}
const Cloudlet = () => (
  <g className="x7-drizzle">
    <path className="x7-rain" d="M47 2l-3 9M60 4l-3 11M73 2l-3 9" />
    <path className="x7-cloud" d="M42-6c-8 0-9-11 0-12 0-9 12-12 17-5 7-7 19-2 18 6 9 0 9 11 0 11Z" />
  </g>
)
const Snout = ({ up }: { up?: boolean }) => (
  <g className={up ? 'x7-inhale' : undefined}>
    <ellipse className="x7-nose" cx="60" cy={up ? 73 : 76} rx={up ? 11 : 9} ry={up ? 6 : 5.5} />
    <path className="x7-nostril" d={up ? 'M53 74q2-4 5 0M62 74q3-4 5 0M55 66q5 3 10 0M57 62q3 2 6 0' : 'M55 77q1.5-2 3 0M62 77q1.5-2 3 0'} />
  </g>
)

function Dragon({ mood }: LookPart) {
  const own = mood === 'own'
  const way = own || oneOf(mood, 'charge', 'angry', 'scared') ? 'stiff' : oneOf(mood, 'sad', 'sleep', 'sleepy', 'near', 'bored', 'splat') ? 'slack' : oneOf(mood, 'cheer', 'happy', 'proud', 'zoom', 'dizzy') ? 'lively' : 'rest'
  return (
    <g>
      {[undefined, MIRROR].map((t) => (
        <g key={t ?? 'l'} transform={t}>
          <path className="x7-antler-edge" d={ANTLER} />
          <path className="x7-antler" d={ANTLER} />
          <g className={own ? 'x7-quiver' : way === 'slack' ? undefined : 'x7-waft'}>
            <path className="x7-whisker-edge" d={WHISKERS[way]} />
            <path className="x7-whisker" d={WHISKERS[way]} />
          </g>
        </g>
      ))}
      {mood !== 'back' && <Snout up={own} />}
      {mood === 'near' && <Cloudlet />}
    </g>
  )
}

const Sneeze = () => (
  <g className="x7-inhale">
    <path className="muc-line" d="M29 51l20 9-20 7" />
    <circle className="muc-white" cx="80" cy="56" r="13" />
    <circle className="muc-dark" cx="79" cy="48" r="6.5" />
    <circle className="muc-white" cx="81.5" cy="46" r="2.2" />
    <path className="rig-lid" d="M65 62q15-10 30-2" />
    <path className="muc-line rig-brow" d="M26 42q12-6 24 2M68 38q14-12 26-2" />
    <path className="rig-sweat" d="M96 56c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13Z" />
  </g>
)
const Gasp = () => (
  <g className="x7-inhale">
    <path className="muc-mouth-open" d="M41 82q5 5 9 0t10 0 10 0 9 0c1 15-7 26-19 26S40 97 41 82Z" />
    <path className="rig-tongue" d="M50 103c3-9 17-9 20 0-5 5-15 5-20 0Z" />
    <path className="rig-teeth" d="M47 85h7l-3.500 7ZM66 85h7l-3.500 7Z" />
  </g>
)


const FRONDS = [
  'M86-10C90-22 84-29 74-31l4 8-10-2 4 8c6 0 10 5 14 7Z',
  'M86-10C96-24 110-26 118-18l-10 1 7 7-11-2 1 7c-8-3-14 2-19-5Z',
  'M86-10C70-28 48-26 34-12l13-1-3 8 11-5-1 8c10-7 20-2 32-8Z',
  'M86-10c22-12 42 0 50 20l-12-8 1 10-11-9-2 9C107 1 100-7 86-10Z',
  'M86-10C66-14 48-4 42 14l11-8 1 9 9-10 3 8c3-12 10-16 20-23Z',
  'M86-10c18 2 28 14 30 34l-9-10-3 8-5-12-6 6C96 4 93-6 86-10Z',
]
const TRUNK = 'M54 17C52-2 68-14 86-10'
function Palm({ lean }: { lean?: string }) {
  return (
    <g transform={lean}>
      <g className="x7-palm">
        <path className="x7-trunk" d={TRUNK} />
        <path className="x7-ring" d="M48 10l12 1M48 0l12 4M54-8l9 8M64-13l5 11M75-15l1 11" />
        <g className="cast-jade">{FRONDS.map((d) => <path key={d} d={d} />)}</g>
        <path className="x7-rib" d="M86-10Q64-22 40-10M86-10q20-10 44 12M86-10q-24 0-40 20M86-10q16-12 28-7" />
        <g className="x7-coco"><circle cx="79" cy="-1" r="7.500" /><circle cx="92" cy="-2" r="7" /></g>
      </g>
    </g>
  )
}

const MOSS = 'M54 49q-1-7-9-7-10-3-17 3-6 4-8 16 5-7 10-8l-1 5q6-7 11-7l1 3q6-6 14-5Z'
const Moss = ({ droop }: { droop?: boolean }) => (
  <g className="x7-moss">
    <path d={MOSS} transform={droop ? 'rotate(-14 41 46)' : undefined} />
    <path d={MOSS} transform={droop ? `${MIRROR} rotate(-14 41 46)` : MIRROR} />
  </g>
)
const Crab = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="x7-crab-legs" d="M-8 2l-5 4M-7-2l-6-1M8 2l5 4M7-2l6-1M-5-5l-3-6M5-5l3-6" />
    <ellipse className="rig-red" rx="9" ry="6.500" />
    <circle className="muc-white" cx="-3" cy="-1.500" r="1.800" />
    <circle className="muc-white" cx="3" cy="-1.500" r="1.800" />
  </g>
)

const Shore = () => (
  <g>
    <path className="x7-sea" d="M-22 124q9-7 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0v5q-72 9-144 0Z" />
    <path className="rig-straw" d="M-16 122c3-14 20-19 36-15 8-8 22-6 30-3 12-4 28-3 38 3 22-4 42 4 48 15-24 8-124 9-152 0Z" />
    <path className="rig-straw-line" d="M12 117q8-4 16 0M70 119q9-5 18 0M104 115q6-2 10 1" />
    <path className="x7-rock" d="M1 118c0-9 14-12 18-3l1 6H2ZM110 120c-1-7 8-11 14-5l3 6Z" />
  </g>
)

function Island({ mood }: LookPart) {
  const near = mood === 'near'
  const low = oneOf(mood, 'sad', 'sleep', 'sleepy', 'bored')
  return (
    <g>
      <Shore />
      {mood !== 'own' && mood !== 'back' && <Moss droop={low} />}
      <Palm lean={near ? 'rotate(30 54 16)' : low ? 'rotate(-15 54 16)' : undefined} />
      {near ? (
        <g>
          <path className="x7-straw-red" d="M15 101 27 80l8-2" />
          <path className="x7-husk" d="M2 101h28c0 24-28 24-28 0Z" />
          <ellipse className="rig-cream" cx="16" cy="101" rx="14" ry="4.500" />
          <Crab x={104} y={113} />
        </g>
      ) : (
        mood !== 'own' && <Crab x={24} y={110} />
      )}
    </g>
  )
}

const Dunes = () => (
  <g>
    {[41, 79].map((cx) => (
      <g key={cx}>
        <circle className="cast-eyeball" cx={cx} cy="66" r="17.500" />
        <circle className="muc-dark" cx={cx} cy="67" r="13" />
        <circle className="muc-white" cx={cx + 4.500} cy="62" r="4.800" />
        <circle className="muc-white" cx={cx - 5} cy="72" r="2.600" />
        <path className="x7-welling" d={`M${cx - 11} 77q11 8 22 0`} />
        <g className="x7-dune">
          <path className="rig-straw" d={`M${cx - 21} 66c2-14 10-26 21-26s19 12 21 26q-21-10-42 0Z`} />
          <path className="rig-straw-line" d={`M${cx - 11} 53q10-6 21-1`} />
          <path className="x7-tuft" d={`M${cx - 6} 42q-2-9-9-10 10-2 12 6 0-10 6-13 3 7-2 15 5-7 12-5-8 2-9 9Z`} />
        </g>
      </g>
    ))}
    <g className="x7-tumble"><Crab x={110} y={52} /></g>
  </g>
)
const Holding = () => (
  <g>
    <path className="muc-line muc-line-thin" d="M45 87q2 7 7 3 4-3 8-2t8 2q5 4 7-3" />
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  69: {
    id: 69,
    slot: 'head',
    tweak: { lid: 0.26, slant: 3.500, gaze: [0, 0.6], tempo: 0.85 },
    brows: [[-2, 16], [-2, -16]],
    mouths: { smile: 'flat', grin: 'smile', open: 'o' },
    face: { eyes: 'none', mouth: 'none', arms: [FIST_L, FIST_R], blush: 'big', Eyes: Sneeze, Extra: Gasp },
    near: { eyes: 'closed', mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Dragon,
  },
  70: {
    id: 70,
    slot: 'head',
    tweak: { lid: 0.34, slant: -2.500, gaze: [-0.25, 0.3], tempo: 0.45 },
    mouths: { grin: 'smile', open: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'big', Eyes: Dunes, Extra: Holding },
    near: { eyes: 'happy', mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Island,
    underHeld: true,
  },
}
