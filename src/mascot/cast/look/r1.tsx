// Realm 1, Nhà: one squid, one house. Ông's ink-tipped beard, Bà's silver bun, Bố's newspaper, Mẹ's apron, Cu Út's
// paper boat, Bé Muội's two bows, Anh Cả's jacket, Chị Cả's red pen, and Cô's ring of keys.
import type { LookPart } from '../types'
import { CHEEK_L, CHEEK_R, DOWN_L, DOWN_R, UP_L, UP_R, type Arm } from '../../shape'
import { FOLD_L, FOLD_R, HIP_L, HIP_R, HOLD_L, HOLD_R, LIFT_R, type RigLook } from '../../soul/rig'
import { Grip, inWind, oneOf } from './kit'
import './r1.css'

/** A tentacle in front of his own things: the lighter ink, so that it reads against the body. */
const Hand = ({ d }: { d: string }) => <path className="r1-hand" d={d} />

// ---------- 001 Ông Nội ----------

/** Two whiskers that droop out past his sides and a beard down past his feet, dipped at the end like a brush. */
function Beard({ mood }: LookPart) {
  const near = mood === 'near'
  const motion = inWind(mood) || mood === 'cheer' ? 'r1-whip' : oneOf(mood, 'sleep', 'sleepy', 'yawn') ? 'r1-snore' : 'r1-sway'
  return (
    <>
      {near && (
        <g transform="rotate(-6 76 110)">
          <path className="cast-paper" d="M50 98h50v28H50z" />
          <path className="cast-print" d="M92 103v18M85 103v18M78 103v14M71 103v18M64 103v10" />
          <path className="muc-brush-stick" d="m104 108 8-26" />
          <path className="muc-brush-tip" d="m100 106 8 2-7 13c-3-4-3-10-1-15Z" />
          <Hand d="M31 88c-4 18 8 28 24 24M91 88c10 6 14 12 12 20" />
        </g>
      )}
      <g className={motion}>
        {/* Writing, he throws the beard aside to keep it off the page. */}
        <g transform={near ? 'translate(-8 -2) rotate(42 60 96)' : mood === 'sad' ? 'translate(0 2)' : undefined}>
          <path className="cast-silver" d="M45 97c8-4 22-4 30 0 5 12 2 19 8 25 8 8 22 5 26-9 12 17-4 33-25 30-20-2-31-12-37-24-5-9-6-15-2-22Z" />
          <path className="cast-ink r1-dip" d="M109 113c12 17-4 33-25 30-8-1-14-3-19-6 12 1 17-2 17-8 4 8 14 9 20 3 6-5 8-11 7-19Z" />
          <path className="cast-hair" d="M52 103c1 9 6 18 15 25M64 102c1 9 4 17 11 23 6 6 13 9 21 8" />
        </g>
        <path className="cast-silver" d="M61 95c-10-4-18 2-27 7-10 6-20 3-24-6-3-8-8-13-18-14-4 0-5 5-1 6 7 1 8 8 11 15 7 14 24 15 36 8 9-6 16-9 23-10ZM59 95c10-4 18 2 27 7 10 6 20 3 24-6 3-8 8-13 18-14 4 0 5 5 1 6-7 1-8 8-11 15-7 14-24 15-36 8-9-6-16-9-23-10Z" />
        <path className="cast-hair" d="M49 100c-10 8-22 11-31 5M71 100c10 8 22 11 31 5" />
      </g>
    </>
  )
}

/** No teeth: the eyes go to two strokes and the whole mouth is drawn in like the neck of a pouch. */
const Gums = () => (
  <g>
    <path className="muc-line" d="M33 66q11-4 22 0M65 66q11-4 22 0" />
    <path className="muc-line r1-crows" d="m30 60-6-4m6 14-6 3M90 60l6-4m-6 14 6 3" />
    <g className="r1-gum">
      <path className="muc-line muc-line-thin" d="M47 79q-6 5 0 11M73 79q6 5 0 11M50 84q10 4 20 0M54 79l1.500 5M60 79v6M66 79l-1.500 5M54 90l1.500-4M66 90l-1.500-4" />
    </g>
  </g>
)

// ---------- 002 Bà Nội ----------

function Bun({ mood }: LookPart) {
  const near = mood === 'near'
  // Nodding off, or at her ease, the bun slides to one side.
  const slipped = near || oneOf(mood, 'sleep', 'sleepy', 'yawn', 'splat', 'dizzy')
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
      {/* The bowl too many, still waiting for whoever comes home late. */}
      {near && (
        <g>
          <path className="rig-cream r1-edge" d="M38 98h44c0 14-10 22-22 22s-22-8-22-22Z" />
          <path className="r1-blue-line" d="M41 104q19 6 38 0" />
          <path className="muc-brush-stick r1-thin" d="M30 95 92 90M31 101l62-6" />
          <g className="r1-palms"><circle cx="39" cy="111" r="7.500" /><circle cx="81" cy="111" r="7.500" /></g>
        </g>
      )}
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

/** A child's squared copybook, one character in red: he is reading ahead. */
const Copybook = () => (
  <g>
    <path className="cast-paper" d="M30 92q15-5 30 2 15-7 30-2v30q-15-5-30 2-15-7-30-2Z" />
    <path className="cast-rule" d="M60 94v28" />
    <path className="r1-square" d="M36 99h18v18H36zM45 99v18M36 108h18M66 99h18v18H66zM75 99v18M66 108h18" />
    <path className="r1-stroke" d="M40 104q5 1 10-1M45 100q1 8-6 15M46 107q3 6 8 8" />
    <Hand d="M29 86c-6 12-2 22 8 22M91 86c6 12 2 22-8 22" />
    <path className="rig-glasses" d="M33 71a11 8 0 0 0 22 0ZM65 71a11 8 0 0 0 22 0ZM55 72q5-4 10 0" />
  </g>
)

/** Behind it he is smiling: raised to the nose for shyness, held to read for the nod. */
function News({ mood, free }: LookPart) {
  if (mood === 'near') return <Copybook />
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
/** Hands busy: tucked under the other arm. At his ease: put down and forgotten. */
const Tucked = ({ mood, free }: LookPart) => {
  if (mood === 'near') return <Paper x={88} y={66} w={34} h={42} turn={16} />
  return free || mood === 'shy' ? null : <Paper x={-8} y={76} w={34} h={44} turn={-17} />
}

/** One nod. The face does not change; only the chin moves. */
const Chin = () => (
  <g>
    <path className="muc-line muc-line-thin cast-chin" d="M53 96h14" />
    <path className="cast-nod-marks" d="M42-3q18-11 36 0M50-11q10-5 20 0" />
  </g>
)

// ---------- 004 Mẹ ----------

/** A small child's painted hand. */
const Print = ({ x, y, turn, s = 1 }: { x: number; y: number; turn: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
    <circle className="rig-red" cy="2" r="5.500" />
    <path className="r1-fingers" d="M-4-1-7-5M-1.500-3-2.500-9M2-3 3-9M4.500-.5 8.500-4" />
  </g>
)
/** The front arms of the moods that have them, drawn again over the apron. */
const OVER: Partial<Record<string, string>> = { pout: FOLD_L[0] + FOLD_R[0], charge: CHEEK_L[0] + CHEEK_R[0] }

function Apron({ mood }: LookPart) {
  if (mood === 'near') {
    // Taken off, folded small and held close, the little hand uppermost.
    return (
      <g>
        <path className="r1-tie r1-strings" d="M36 108C18 110 14 122 4 122M84 108c18 2 22 14 30 12" />
        <path className="cast-paper" d="M34 90q26-7 52 0l2 28q-28 8-56 0Z" />
        <path className="r1-fold" d="M34 100q26 6 52 0" />
        <Print x={60} y={109} turn={-12} />
        <Hand d="M29 86c-8 16 0 28 20 24M91 86c8 16 0 28-20 24" />
      </g>
    )
  }
  return (
    <g className={inWind(mood) || mood === 'cheer' ? 'r1-flare' : undefined}>
      <path className="r1-tie" d="M30 99q30 6 60 0" />
      <path className="cast-paper" d="M32 99q28 7 56 0l26 22q-6 8-13 3-7 8-15 3-8 8-16 2-10 8-20 0-8 6-16-2-8 5-15-3-7 5-13-3Z" />
      <path className="r1-fold" d="m42 104-9 17M78 104l9 17" />
      <Print x={47} y={113} turn={-18} />
      <Print x={76} y={115} turn={22} s={0.85} />
      {/* The knot sits out on her hip, its ends flying. */}
      <g className="r1-knot">
        <path className="rig-red" d="M93 98c6-17 27-20 27-6 0 9-14 10-27 6ZM93 100c18-3 31 8 23 16-7 6-18-4-23-16ZM92 100l5 28 6-6 6 4-9-28Z" />
        <circle className="rig-red-2" cx="93" cy="99" r="6" />
      </g>
      {OVER[mood] && <Hand d={OVER[mood]!} />}
    </g>
  )
}

/** One eye narrowed at you, the other already smiling. */
const Askance = () => (
  <g>
    <path className="muc-white" d="M30 61 57 70c0 8-6 12-13 12-9 0-15-9-14-21Z" />
    <circle className="muc-dark" cx="50" cy="73.500" r="6" />
    <circle className="muc-white" cx="52" cy="71.500" r="1.800" />
    <path className="rig-lid" d="M28 60.500 59 71" />
    <path className="muc-line" d="M65 68c3-12 19-12 22 0" />
    <path className="muc-line" d="m30 46 27 11M64 45q10-12 24-4" />
  </g>
)
const Crooked = () => <path className="muc-line muc-line-thin" d="M49 87q11 5 23-7m-3-3 5 5" />

// ---------- 005 Cu Út ----------

/** A boat folded from a page of his copybook, too big for him. */
function Hat({ mood }: LookPart) {
  const sheet = (
    <>
      <path className="cast-paper" d="M58-7 100 30q-40-8-80 0Z" />
      <path className="r1-fold" d="M58-7 52 24" />
      <path className="r1-square" d="M50 7h17v17H50zM58.5 7v17M50 15.5h17" />
      <path className="r1-stroke" d="M54 12q4 0 8-2M58 10q1 7-5 11M59 15q3 5 7 5" />
      <path className="cast-paper" d="M-1 20q61 22 122 0l-19 22q-42-11-84 0Z" />
      <path className="r1-fold" d="M18 37q42-11 84 0" />
    </>
  )
  if (mood === 'near') {
    // In his lap, and on it his own drawing of the one he wants to be.
    return (
      <g transform="translate(9 96) rotate(-7 51 16) scale(.86)">
        <path className="cast-paper" d="M58-24 100 30q-41-9-82 0Z" />
        <path className="r1-doodle" d="M58-6c6 7 10 12 10 17 0 6-4 8-10 8s-10-2-10-8c0-5 4-10 10-17ZM52 18l-3 7M58 19v8M64 18l3 7" />
        <path className="r1-eyes" d="M54 10h.1M62 10h.1" />
        <path className="cast-paper" d="M-1 20q61 22 122 0l-19 22q-42-11-84 0Z" />
        <Grip d="M14 28c-2 10 2 16 12 16M106 28c2 10-2 16-12 16" />
      </g>
    )
  }
  const tipped = mood === 'sad' ? 'translate(5 8) rotate(12 60 20)' : inWind(mood) ? 'translate(6 -16) rotate(16 60 20)' : 'rotate(-6 60 30)'
  return (
    <g transform={tipped}>
      <g className={oneOf(mood, 'cheer', 'own', 'proud') ? 'r1-hop' : 'cast-bob'}>{sheet}</g>
    </g>
  )
}

/** Everything he has, one tooth short. */
const Gap = () => (
  <g>
    <path className="muc-line" d="M32 66c3-13 21-13 24 0M64 66c3-13 21-13 24 0" />
    <path className="muc-mouth-open" d="M35 74h50c0 17-11 28-25 28S35 91 35 74Z" />
    <path className="muc-white" d="M38 74h11v11h-8c-2-3-3-7-3-11ZM50 74h10v11H50ZM72 74h10c0 4-1 8-3 11h-7Z" />
    <path className="rig-tongue" d="M47 97c3-9 23-9 26 0q-13 9-26 0Z" />
  </g>
)

// ---------- 006 Bé Muội ----------

function Bow({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 20)${flip ? ' scale(-1 1)' : ''}`}>
      <g className="r1-bow">
        <path className="rig-red" d="M-2 2-15 27l8-2 5 8L5 4ZM2 2l8 23 3-7 8 2L7 0Z" />
        <path className="rig-red" d="M0 0C-8-18-27-18-25-2c1 14 16 12 25 2ZM0 0c6-19 26-21 26-5 0 14-16 14-26 5Z" />
        <circle className="rig-red-2" r="7" />
        <path className="r1-dots" d="M-17-6h.1M-13 3h.1M-10-9h.1M15-9h.1M19 0h.1M10 1h.1" />
      </g>
    </g>
  )
}
function Bows({ mood }: LookPart) {
  return (
    <>
      <g className={oneOf(mood, 'sad', 'sleepy', 'sleep', 'near') ? 'r1-limp' : oneOf(mood, 'cheer', 'happy', 'scared', 'angry') ? 'r1-perk' : undefined}>
        <Bow x={16} />
        <Bow x={104} flip />
      </g>
      {/* Her own stickers, and one she has forgotten is there. */}
      {mood === 'near' && (
        <g>
          <path className="cast-star" d="m58 24 4 8 9 1-6.500 6.500 2 9-8.500-4.500-8 4.500 1.500-9L45 33l9-1Z" />
          <path className="rig-red r1-sticker" d="M96 100c-9-6-11-10-8-13 3-2 6-1 8 2 2-3 5-4 8-2 3 3 1 7-8 13Z" />
          <circle className="cast-jade r1-sticker" cx="30" cy="102" r="7" />
          <circle className="rig-gold r1-sticker" cx="84" cy="40" r="5" />
        </g>
      )}
    </>
  )
}
/** One cheek blown out twice as far as the other. It is part of her, so it takes the ink. */
const Cheeks = ({ mood }: LookPart) => (mood === 'own' ? (
  <g className="r1-sulk">
    <circle cx="24" cy="83" r="10" />
    <circle cx="98" cy="81" r="23" />
  </g>
) : null)
const Sulk = () => (
  <g>
    <ellipse className="muc-cheek" cx="23" cy="84" rx="6" ry="4.500" />
    <g className="r1-sulk">
      <ellipse className="muc-cheek" cx="104" cy="85" rx="12" ry="9" />
      <path className="r1-gloss" d="M104 65q11 4 13 15" />
    </g>
    <path className="muc-line muc-line-thin" d="M63 88q3-6 7-2 4-4 7 1" />
  </g>
)

// ---------- 007 Anh Cả ----------

/** Over one shoulder: the back of it hangs behind, an empty sleeve swings out on its own. */
const Coat = ({ mood }: LookPart) => (mood === 'near' ? null : (
  <g className={inWind(mood) ? 'r1-flare' : undefined}>
    <path className="r1-denim-2" d="M78 28c22-6 33 10 34 32l1 50-10-5-8 9c0-24-6-58-23-70Z" />
  </g>
))
function Sleeve({ mood }: LookPart) {
  if (mood === 'near') {
    // Spread over his knees, and held out sideways: the sweet he says he does not care for.
    return (
      <g>
        <path className="r1-denim" d="M14 116c8-22 26-22 46-19 24-4 40 0 48 21q-24 9-48 3-22 8-46-5Z" />
        <path className="rig-cream" d="m46 98 14 11 14-11-6-2-8 5-8-5Z" />
        <path className="r1-seam" d="M60 109v13M30 112q6-7 14-8M92 112q-6-7-14-8" />
        <g transform="translate(116 66) rotate(-20)">
          <path className="rig-red" d="m-9 0-11-8 1 8-1 8ZM9 0l11-8-1 8 1 8Z" />
          <ellipse className="rig-red" rx="11" ry="9" />
          <path className="rig-gold-line" d="M-4-6q6 6 0 12M3-6q6 6 0 12" />
        </g>
      </g>
    )
  }
  return (
    <g className={inWind(mood) ? 'r1-flare' : 'r1-drape'}>
      {/* The collar stands up. */}
      <path className="r1-denim" d="m82 27 23-21 1 30Z" />
      <path className="r1-denim" d="M76 27c18-12 38-6 46 10 8 17 7 39 15 62l-17 5c-5-20-5-38-14-50-6-9-14-13-28-15Z" />
      <path className="rig-cream" d="m116 102 20-6 2 9-19 6Z" />
      <path className="rig-cream" d="m80 29 20-3-6 17Z" />
      <path className="r1-seam" d="M104 34c10 7 14 16 17 27l8 34" />
      <g className="rig-gold"><circle cx="105" cy="46" r="3" /><circle cx="127" cy="103" r="2.200" /></g>
    </g>
  )
}

/** One brow all the way up; nothing else moves at all. */
const Arch = () => (
  <g>
    <path className="muc-line" d="M31 53h25" />
    <path className="muc-line r1-arch" d="M56 34q11-19 26-5" />
  </g>
)

// ---------- 008 Chị Cả ----------

const PEN = (
  <g>
    <path className="rig-red r1-edge" d="M-7-30h14v52c0 4-3 6-7 6s-7-2-7-6Z" />
    <path className="rig-cream" d="M-7-30h14v7H-7Z" />
    <path className="rig-gold" d="m-6-30 6-17 6 17Z" />
    <path className="muc-dark" d="m-2-41 2-6 2 6Z" />
    <path className="r1-clip" d="M7-10h3c3 0 3 3 3 6v20" />
    <path className="r1-gloss" d="M-3-17v30" />
  </g>
)
/** A side ponytail: hers, so it takes the ink. Let down when she writes. */
const Tail = ({ mood }: LookPart) => (
  <g className={mood === 'near' ? undefined : 'r1-pony'}>
    <path d={mood === 'near' ? 'M68 14c24-8 42 6 44 28 2 20-4 36 8 58-18-2-27-18-27-34 0-14 0-28-8-34-5-4-12-6-19-6Z' : 'M68 14c14-22 46-24 55-2 8 19-5 34 7 52-22 3-31-15-29-29 2-13-6-18-14-14l-13 7Z'} />
  </g>
)
function Pen({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <path className="rig-red" d="M26 94q17-6 34 2 17-8 34-2v30q-17-5-34 2-17-7-34-2Z" />
        <path className="rig-cream" d="M31 96q14-3 29 3 15-6 29-3v23q-14-3-29 2-15-5-29-2Z" />
        <path className="cast-print" d="M37 104h17M37 110h13M66 104h17" />
        <path className="rig-red-line" d="M60 99v21M67 112q4 3 8-1" />
        {/* The lock, undone and left hanging. */}
        <path className="r1-shackle" d="M22 108v-5a5 5 0 0 1 10 0" />
        <rect className="rig-gold" x="17" y="107" width="12" height="11" rx="2" />
        <Hand d="M29 86c-6 12-1 22 9 22" />
        <g transform="translate(95 92) rotate(214) scale(.62)">{PEN}</g>
        <Hand d="M91 85c10 6 10 14-2 17" />
      </g>
    )
  }
  return (
    <g transform={mood === 'sad' ? 'translate(78 16) rotate(48)' : 'translate(77 14) rotate(20)'}>
      <g className={oneOf(mood, 'nag', 'angry') ? 'r1-jab' : undefined}>{PEN}</g>
      <path className="r1-band" d="M-12 4q12 8 24 0" />
    </g>
  )
}

/** All the way round, at great length, under heavy lids. */
const Roll = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <path className="muc-white" d={`M${cx - 14} 58h28c3 14-4 23-14 23s-17-9-14-23Z`} />
        <g className="r1-roll">
          <circle className="muc-dark" cx={cx + 4} cy="63" r="6" />
          <circle className="muc-white" cx={cx + 6} cy="61" r="1.800" />
        </g>
        <path className="rig-lid" d={`M${cx - 15} 57.500h30`} />
      </g>
    ))}
    <path className="muc-line" d="M32 45q12-7 24-2M64 42q12-6 24 2" />
  </g>
)
const Tsk = () => <path className="muc-line muc-line-thin" d="M51 89q8-5 13-1t9 0" />

// ---------- 010 Cô Giữ Gia Phả ----------

const Key = ({ turn, long }: { turn: number; long: number }) => (
  <g transform={`rotate(${turn})`}>
    <path className="r1-shank" d={`M0 12v${long}M0 ${12 + long - 1}h8M0 ${12 + long - 8}h6`} />
    <circle className="r1-bow-ring" cy="15" r="4.500" />
  </g>
)
function Keys({ mood }: LookPart) {
  const near = mood === 'near'
  return (
    <g>
      {near && (
        <g>
          {/* The family book, open at the page with a name missing. */}
          <path className="rig-red" d="M20 94q20-6 40 2 20-8 40-2v31q-20-5-40 2-20-7-40-2Z" />
          <path className="rig-cream" d="M25 96q17-4 35 3 18-7 35-3v24q-17-3-35 2-18-5-35-2Z" />
          <path className="cast-print" d="M32 102v14M40 103v14M48 104v12" />
          <path className="r1-blank" d="M68 103h19v13H68z" />
          <Hand d="M29 86c-8 12-6 24 6 24M91 86c8 12 6 24-6 24" />
        </g>
      )}
      <path className="r1-cord" d={near ? 'M28 88q10 8 8 14' : 'M27 88q28 24 75 11'} />
      <g transform={near ? 'translate(8 96) scale(.72)' : 'translate(103 101)'}>
        <g className={inWind(mood) || oneOf(mood, 'cheer', 'nag') ? 'r1-jingle' : 'r1-sway'}>
          <Key turn={38} long={17} />
          <Key turn={-4} long={23} />
          <Key turn={-48} long={19} />
          <circle className="r1-ring" r="13" />
        </g>
      </g>
    </g>
  )
}

/** Looking anywhere but at you, lips pressed on it. */
const Aside = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <path className="muc-white" d={`M${cx - 13} 62h26c2 12-6 16-13 16s-15-4-13-16Z`} />
        <circle className="muc-dark" cx={cx - 7} cy="67" r="5.500" />
        <circle className="muc-white" cx={cx - 5.5} cy="65" r="1.600" />
        <path className="rig-lid" d={`M${cx - 15} 61h30`} />
      </g>
    ))}
    <path className="muc-line" d="M33 47q11-6 22-1M65 46q11-5 22 1" />
  </g>
)
const Sealed = () => <path className="muc-line" d="M47 82q1 6 6 4 7-3 14 0 5 2 6-4" />

// ---------- the faces ----------

const BEHIND: Arm = ['M31 86c4 8 10 10 16 8', 47, 94]
const BEHIND_R: Arm = ['M89 86c-4 8-10 10-16 8', 73, 94]

export const LOOKS: Record<number, RigLook> = {
  1: {
    id: 1,
    slot: 'neck',
    tweak: { lid: 0.32, slant: -3, gaze: [0, 0.3], tempo: 0.6 },
    brows: [[1, -11], [1, 11]],
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[-5, -10], [-5, 10]], blush: 'big', Eyes: Gums },
    near: { eyes: 'open', lid: 0.3, gaze: [0.2, 0.9], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both' },
    Item: Beard,
  },
  2: {
    id: 2,
    slot: 'head',
    tweak: { lid: 0.08, slant: -2.5, tempo: 0.8 },
    brows: [[-1, -7], [-1, 7]],
    face: { eyes: 'happy', brows: [[-4, -13], [-4, 13]], mouth: 'grin', arms: [DOWN_L, CHEEK_R], front: 'right', blush: 'big', Extra: Welling },
    near: { eyes: 'closed', brows: [[-2, -10], [-2, 10]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Bun,
  },
  3: {
    id: 3,
    slot: 'hand',
    tweak: { lid: 0.26, gaze: [0, 0.15], tempo: 0.65 },
    brows: [[2, 0], [2, 0]],
    mouths: { smile: 'flat', grin: 'smile', open: 'grin' },
    face: { eyes: 'open', lid: 0.42, gaze: [0, 0.2], brows: [[3.500, 0], [3.500, 0]], mouth: 'flat', arms: [DOWN_L, DOWN_R], lift: 1, motion: 'cast-nod', Extra: Chin },
    near: { eyes: 'open', lid: 0.2, gaze: [0, 0.8], brows: [[-2, -5], [-2, 5]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both' },
    Item: News,
    Back: Tucked,
  },
  4: {
    id: 4,
    slot: 'neck',
    tweak: { lid: 0.12, slant: 2.5, tempo: 1.2 },
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, HIP_R], Eyes: Askance, Extra: Crooked },
    near: { eyes: 'closed', brows: [[-2, -8], [-2, 8]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Apron,
  },
  5: {
    id: 5,
    slot: 'head',
    tweak: { slant: -1, tempo: 1.5 },
    face: { eyes: 'none', mouth: 'none', arms: [UP_L, UP_R], blush: 'big', Eyes: Gap },
    near: { eyes: 'open', pupil: 9.5, gaze: [0, -0.4], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Hat,
  },
  6: {
    id: 6,
    slot: 'head',
    tweak: { slant: 0.5, tempo: 1.25 },
    mouths: { flat: 'puff', frown: 'puff' },
    face: { eyes: 'open', lid: 0.3, slant: 4, gaze: [1, 0.3], brows: [[2, 18], [2, -18]], mouth: 'none', arms: [HIP_L, HIP_R], blush: 'none', Extra: Sulk },
    near: { eyes: 'closed', mouth: 'grin', arms: [CHEEK_L, CHEEK_R], front: 'both', blush: 'big' },
    Skin: Cheeks,
    Item: Bows,
  },
  7: {
    id: 7,
    slot: 'neck',
    handsFull: true,
    tweak: { lid: 0.2, slant: 0.5, tempo: 0.8 },
    brows: [[2, 0], [-2, 4]],
    mouths: { grin: 'smirk' },
    face: { eyes: 'open', lid: 0.4, gaze: [0, 0], pupil: 6.5, mouth: 'flat', arms: [DOWN_L, DOWN_R], blush: 'none', Extra: Arch },
    near: { eyes: 'open', lid: 0.34, gaze: [-1, 0.2], mouth: 'smirk', arms: [DOWN_L, LIFT_R] },
    Item: Sleeve,
    Back: Coat,
  },
  8: {
    id: 8,
    slot: 'head',
    tweak: { lid: 0.2, slant: 4, tempo: 1.1 },
    brows: [[1, 8], [-3, -4]],
    mouths: { grin: 'smirk' },
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, HIP_R], Eyes: Roll, Extra: Tsk, lift: -3 },
    near: { eyes: 'open', lid: 0.3, gaze: [0, 0.9], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Skin: Tail,
    Item: Pen,
  },
  10: {
    id: 10,
    slot: 'neck',
    tweak: { lid: 0.22, gaze: [-0.8, 0], tempo: 0.8 },
    face: { eyes: 'none', mouth: 'none', arms: [BEHIND, BEHIND_R], Eyes: Aside, Extra: Sealed },
    near: { eyes: 'open', lid: 0.3, gaze: [0.5, 0.9], brows: [[-2, -10], [-2, 10]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both' },
    Item: Keys,
  },
}
