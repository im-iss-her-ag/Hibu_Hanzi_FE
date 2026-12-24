// Realm 1, Nhà: Bà Nội (a silver bun with a writing brush through it) and Bố (the folded newspaper).
import type { LookPart } from '../types'
import { DOWN_L, DOWN_R, CHEEK_R } from '../../shape'
import type { RigLook } from '../../soul/rig'
import { oneOf } from './kit'

// ---------- 002 Bà Nội ----------

function Bun({ mood }: LookPart) {
  // Nodding off, the bun slides to one side.
  const slipped = oneOf(mood, 'sleep', 'sleepy', 'yawn', 'splat', 'dizzy')
  return (
    <g>
      <path className="cast-silver" d="M60 4c6 0 10.500 5 16 14 3.500 5.500 7 11 9.500 16.500C76 32.500 66 27 60 17c-6 10-16 15.500-25.500 17.500C37 29 40.500 23.500 44 18 49.500 9 54 4 60 4Z" />
      <path className="cast-hair" d="M52 13c-3 6-8 11-13 14M68 13c3 6 8 11 13 14" />
      <g transform={slipped ? 'translate(7 3) rotate(19 60 12)' : undefined}>
        <g className="cast-bob">
          <path className="muc-brush-stick" d="M36 9 93-19" />
          <path className="rig-red" d="M39 5c-6-3-15 2-21 13 9 0 18-1 23-6Z" />
          <circle className="rig-gold" cx="95" cy="-20" r="5" />
          <circle className="cast-silver" cx="60" cy="-1" r="16" />
          <path className="cast-hair" d="M50-6c7-7 19-4 20 4 1 7-8 11-13 6-3-4 0-9 5-7M47 6c6 7 19 7 25 1" />
          <path className="cast-strand" d="M73 7c9 1 11 9 5 12" />
        </g>
      </g>
    </g>
  )
}

/** Wet at both outer corners, and shining. */
const Welling = () => (
  <g>
    <path className="rig-water" d="M36 70q7 4 14 1M70 71q7 3 14-1" />
    <path className="rig-sweat" d="M31 68c4 4 6 7 6 9.500a5.500 5.500 0 0 1-11 0c0-2.500 1-5.500 5-9.500ZM89 68c4 4 5 7 5 9.500a5.500 5.500 0 0 1-11 0c0-2.500 2-5.500 6-9.500Z" />
    <path className="cast-twinkles" d="M24 57q1.500 6 7 7-5.500 1-7 7-1.500-6-7-7 5.500-1 7-7ZM96 57q1.500 6 7 7-5.500 1-7 7-1.500-6-7-7 5.500-1 7-7Z" />
  </g>
)

// ---------- 003 Bố ----------

/** The paper, folded in four: a mast, a picture, columns of small print. */
function Paper({ x, y, w, h, turn = 0 }: { x: number; y: number; w: number; h: number; turn?: number }) {
  const col = (w - 17) / 2
  return (
    <g transform={`rotate(${turn} ${x + w / 2} ${y + h / 2})`}>
      <rect className="cast-paper" x={x + 3} y={y - 3} width={w} height={h} rx="2.500" />
      <rect className="cast-paper" x={x} y={y} width={w} height={h} rx="2.500" />
      <rect className="rig-red" x={x + 5} y={y + 5} width={w - 10} height="7" rx="1.500" />
      <rect className="cast-print-box" x={x + 6} y={y + 17} width={col} height={col * 0.8} rx="1" />
      <path className="cast-print" d={[0, 1, 2].map((i) => `M${x + w - 6 - col} ${y + 18 + i * 6}h${col}`).join('') + [0, 1].map((i) => `M${x + 6} ${y + 21 + col * 0.8 + i * 6}h${w - 12}`).join('')} />
    </g>
  )
}

/** Behind it he is smiling: raised to the nose for shyness, held to read for the nod. */
function News({ mood, free }: LookPart) {
  if (mood === 'shy') {
    return (
      <g>
        <Paper x={28} y={74} w={64} h={44} />
        <g className="cast-ink"><circle cx="28" cy="94" r="7.500" /><circle cx="93" cy="94" r="7.500" /></g>
      </g>
    )
  }
  return free ? <g className="cast-held"><Paper x={90} y={70} w={36} h={46} turn={9} /><circle className="cast-ink" cx="92" cy="100" r="6.500" /></g> : null
}
/** Hands busy: tucked under the other arm. */
const Tucked = ({ mood, free }: LookPart) => (free || mood === 'shy' ? null : <Paper x={-8} y={76} w={34} h={44} turn={-17} />)

/** One nod. The face does not change; only the chin moves. */
const Chin = () => (
  <g>
    <path className="muc-line muc-line-thin cast-chin" d="M53 96h14" />
    <path className="cast-nod-marks" d="M42-3q18-11 36 0M50-11q10-5 20 0" />
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  2: {
    id: 2,
    slot: 'head',
    tweak: { lid: 0.08, slant: -2.5, tempo: 0.8 },
    brows: [[-1, -7], [-1, 7]],
    face: { eyes: 'happy', brows: [[-4, -13], [-4, 13]], mouth: 'grin', arms: [DOWN_L, CHEEK_R], front: 'right', blush: 'big', Extra: Welling },
    Item: Bun,
  },
  3: {
    id: 3,
    slot: 'hand',
    tweak: { lid: 0.26, gaze: [0, 0.15], tempo: 0.65 },
    brows: [[2, 0], [2, 0]],
    mouths: { smile: 'flat', grin: 'smile', open: 'grin' },
    face: { eyes: 'open', lid: 0.42, gaze: [0, 0.2], brows: [[3.500, 0], [3.500, 0]], mouth: 'flat', arms: [DOWN_L, DOWN_R], lift: 1, motion: 'cast-nod', Extra: Chin },
    Item: News,
    Back: Tucked,
  },
}
