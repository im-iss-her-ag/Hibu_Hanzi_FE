// Realm 5, Hai Cửa: the Thiền side (novice, lamp nun, water monk, dish washer, door keeper) and the Tu La side
// (grabber, doubter, proud one, lost one). One thing each, big enough to tell them apart in solid black.
import type { LookPart } from '../types'
import { CHEEK_R, CHIN_R, DOWN_L, DOWN_R, UP_L, UP_R, type Arm } from '../../shape'
import { FLAT_L, HIP_L, HIP_R, HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import { Grip, inWind, oneOf } from './kit'
import './r5.css'

/** Eyes shut in two content arcs, the same for everybody dozing beside a friend. */
const REST_FACE = { eyes: 'closed', mouth: 'smile', arms: [DOWN_L, DOWN_R] } as const

// ---------- 041 Tiểu Hoà Thượng Cho Hết ----------

/** The tuft a novice keeps. Hair, so it takes the ink. */
const Tuft = () => <path d="M53 13C45-3 50-21 69-22c13 0 21 9 16 18-4 7-15 6-15-2 6 1 9-4 4-7-7-3-12 4-7 16Z" />

/** A wooden bowl, always with something in it for you: a sweet, a bun, a smooth pebble. Rim centred on 0,0. */
const Bowl = () => (
  <g>
    <ellipse className="r5-wood-in" cx="0" cy="0" rx="24" ry="7" />
    <path className="rig-red" d="m-16-8 7 4c3-4 9-3 10 2l7-2-4 8-4-3c-3 4-9 3-10-2l-7 2Z" />
    <path className="rig-cream cast-bun-edge" d="M0 2c0-9 5-13 10-13s10 4 10 13Z" />
    <circle className="cast-silver" cx="-1" cy="2" r="5" />
    <path className="r5-wood" d="M-25 0q25 12 50 0c-1 17-11 27-25 27S-24 17-25 0Z" />
    <path className="r5-grain" d="M-19 10q19 9 38 0M-9 21q9 3 18 0" />
  </g>
)

/** The master's old sandals, held to the chest: the one thing he never gave away. */
const Sandals = () => (
  <g>
    {[[47, -14], [73, 14]].map(([x, turn]) => (
      <g key={x} transform={`translate(${x} 104) rotate(${turn})`}>
        <path className="r5-dep" d="M-11-16c0-10 22-10 22 0l-2 30c0 10-18 10-18 0Z" />
        <ellipse className="r5-worn" cx="0" cy="13" rx="5" ry="6" />
        <path className="r5-strap" d="M-8 2 0-13 8 2" />
      </g>
    ))}
    <Grip d="M27 101c4 14 18 17 28 9" />
    <Grip d="M93 101c-4 14-18 17-28 9" />
  </g>
)

function Alms({ mood, free }: LookPart) {
  return (
    <g>
      <path className="cast-streak" d="M58 2c-5-10 0-19 10-20" />
      {mood === 'near' && <Sandals />}
      {free && mood !== 'near' ? (
        <g className="cast-held r5-held">
          <g transform="translate(112 82)"><Bowl /></g>
          <Grip d="M95 96c3 9 10 13 20 12" />
        </g>
      ) : (
        <g className="r5-held" transform="translate(120 108) scale(.68)"><Bowl /></g>
      )}
    </g>
  )
}

const PALM_L: Arm = ['M29 86c3 20 24 24 28 6', 57, 91]
const PALM_R: Arm = ['M91 86c-3 20-24 24-28 6', 63, 91]
/** Palms together, eyes two high arches, cheeks all pushed up. */
const Beam = () => (
  <g>
    <path className="muc-line r5-thick" d="M30 68q13-19 27 0M63 68q13-19 27 0" />
    <path className="muc-mouth-open" d="M49 75h22c0 8-5 12-11 12s-11-4-11-12Z" />
    <ellipse className="muc-cheek" cx="30" cy="80" rx="9" ry="6" />
    <ellipse className="muc-cheek" cx="90" cy="80" rx="9" ry="6" />
  </g>
)

// ---------- 043 Sư Cô Thắp Đèn ----------

/** An oil lamp with a glass chimney, its foot centred on 0,0. */
function Lamp({ flame }: { flame: number }) {
  return (
    <g>
      <path className="r5-glass" d="M-10-7c-10-4-10-15 0-19h20c10 4 10 15 0 19Z" />
      <path className="r5-oil" d="M-15-16h30c0 4-2 7-5 9h-20c-3-2-5-5-5-9Z" />
      <path className="rig-gold" d="M-17 1c1-5 4-8 8-9h18c4 1 7 4 8 9Z" />
      <path className="r5-glass" d="M-9-31c-7-8-7-17 0-24 1-4 2-9 1-13h16c-1 4 0 9 1 13 7 7 7 16 0 24Z" />
      <rect className="rig-gold" x="-12" y="-32" width="24" height="7" rx="2.500" />
      <g transform={`translate(0 -33) scale(${flame})`}>
        <g className="r5-flicker">
          <path className="r5-flame" d="M0-23c6 8 9 12 9 15a9 8 0 0 1-18 0c0-3 3-7 9-15Z" />
          <path className="rig-gold" d="M0-12c3 4 4 6 4 7a4 4 0 0 1-8 0c0-1 1-3 4-7Z" />
        </g>
      </g>
      {flame >= 1 && <path className="r5-rays" d="M17-44h9M15-57l8-6M15-31l8 5" />}
    </g>
  )
}

const flameFor = (mood: LookPart['mood']) => (oneOf(mood, 'cheer', 'own', 'proud', 'wave') ? 1.3 : oneOf(mood, 'sleep', 'sleepy', 'yawn', 'sad', 'near') ? 0.55 : 1)

function NunLamp({ mood, free }: LookPart) {
  // Beside a friend the lamp is turned low and set down: the one she was waiting for is in.
  if (mood === 'near') return <g className="r5-held" transform="translate(-2 118) scale(.78)"><Lamp flame={0.55} /></g>
  return free ? (
    <g className="r5-held">
      <g transform="translate(120 107) scale(1.18)"><Lamp flame={flameFor(mood)} /></g>
      <Grip d="M93 97c4 9 12 13 26 10" />
    </g>
  ) : (
    <g className="r5-held" transform="translate(123 118) scale(.78)"><Lamp flame={flameFor(mood)} /></g>
  )
}

/** Straight at you, not blinking, the flame standing in both of them. */
const Still = () => (
  <g>
    {[43, 77].map((cx) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="64" r="15.500" />
        <circle className="muc-dark" cx={cx} cy="64" r="12.500" />
        <g className="r5-flicker">
          <path className="rig-gold" d={`M${cx} 54c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13Z`} />
          <circle className="muc-white" cx={cx} cy="68" r="2.800" />
        </g>
      </g>
    ))}
    <path className="muc-line muc-line-thin" d="M53 87q7 4 14 0" />
  </g>
)

// ---------- 044 Tu La Đa Nghi ----------

/** A padlock hung from its shackle; 0,0 is the top of the shackle. */
function Lock({ x, y, size = 1, turn = 0, open, late }: { x: number; y: number; size?: number; turn?: number; open: boolean; late?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <g className={late ? 'r5-dangle r5-late' : 'r5-dangle'}>
        <path className="r5-shackle" d={open ? 'M-9 8V3c0-12 18-12 18 0v17' : 'M-9 18V10c0-13 18-13 18 0v8'} />
        <rect className="r5-brass" x="-16" y="16" width="32" height="27" rx="7" />
        <circle className="muc-dark" cx="0" cy="27" r="4.500" />
        <path className="r5-keyhole" d="M0 28v8" />
      </g>
    </g>
  )
}

/** Hung all over with them; beside a friend every one stands open. */
function Locks({ mood }: LookPart) {
  const open = mood === 'near'
  return (
    <g className={inWind(mood) || oneOf(mood, 'dizzy', 'angry') ? 'r5-jangle' : undefined}>
      <path className="r5-chain" d="M24 94q36 22 72 0" />
      <Lock x={60} y={104} size={0.66} open={open} />
      <Lock x={8} y={31} turn={9} open={open} late />
      <Lock x={112} y={31} turn={-9} open={open} />
      <Lock x={60} y={-17} size={0.86} open={open} />
    </g>
  )
}

/** One eye narrowed, the other wide; then the other way round. */
function Look({ side }: { side: 1 | -1 }) {
  const shut = side === 1 ? 43 : 77
  const wide = side === 1 ? 77 : 43
  return (
    <g>
      <path className="muc-white" d={`M${shut - 15} 66h30c-4 9-26 9-30 0Z`} />
      <circle className="muc-dark" cx={shut + 4 * side} cy="68.500" r="3.400" />
      <path className="rig-lid r5-thick" d={`M${shut - 17} 66h34`} />
      <circle className="muc-white" cx={wide} cy="63" r="16.500" />
      <circle className="muc-dark" cx={wide - 3 * side} cy="63" r="4" />
      <path className="muc-line" d={`M${shut - 13 * side} 51l${24 * side} 7M${wide - 12 * side} 42q${12 * side}-10 ${24 * side}-1`} />
      <path className="muc-line muc-line-thin" d={`M${60 - 16 * side} 87q${10 * side}-7 ${24 * side}-1`} />
    </g>
  )
}
const Doubt = () => (
  <g>
    <g className="r5-one"><Look side={1} /></g>
    <g className="r5-other"><Look side={-1} /></g>
  </g>
)

// ---------- 045 Võ Tăng Nhẫn ----------

/** A wooden pail, the middle of its rim at 0,0. */
const Pail = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="r5-bail" d="M-14 0q14-19 28 0" />
    <path className="r5-wood" d="M-17 0h34l-4 29h-26Z" />
    <path className="r5-hoop" d="M-15 9h30M-14 22h28" />
    <ellipse className="r5-water" cx="0" cy="0" rx="17" ry="5" />
  </g>
)

/** The shoulder pole and its two pails, across his back. Beside a friend he has put it all down. */
function Yoke({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <path className="r5-pole" d="M-6 126h132" />
        <Pail x={-4} y={97} />
        <Pail x={124} y={97} />
      </g>
    )
  }
  return (
    <g className={inWind(mood) || oneOf(mood, 'angry', 'cheer', 'dizzy') ? 'r5-slosh' : 'r5-yoke'}>
      <path className="r5-pole" d="M-12 53Q60 29 132 53" />
      <path className="r5-rope" d="M-5 51v9M125 51v9" />
      <Pail x={-5} y={69} />
      <Pail x={125} y={69} />
    </g>
  )
}
/** Two tentacles up to the pole; near, one drop he did not spill, looked after on the tip of one. */
const Hands = ({ mood }: LookPart) => {
  if (mood === 'near') return <g className="r5-bead"><path className="r5-drop" d="M104 27c8 11 13 17 13 23a13 13 0 0 1-26 0c0-6 5-12 13-23Z" /><circle className="muc-white" cx="99" cy="48" r="3.500" /></g>
  return mood === 'back' ? null : (
    <g>
      <Grip d="M29 76C16 75 9 64 11 47" />
      <Grip d="M91 76c13-1 20-12 18-29" />
    </g>
  )
}

/** The vein is up and the smile is still on. */
const Bear = () => (
  <g>
    <path className="muc-line r5-thick" d="M31 67q13-13 26 0M63 67q13-13 26 0" />
    <path className="muc-line muc-line-thin" d="M35 73l19 2M66 75l19-2" />
    <path className="rig-teeth" d="M40 79q20 8 40 0c-1 12-10 19-20 19s-19-7-20-19Z" />
    <path className="rig-gums" d="M42 88q18 6 36 0M51 83v14M60 84v14M69 83v14" />
    <g className="r5-throb">
      <path className="r5-vein" d="M84 22v8q0 4-4 4h-8M96 22v8q0 4 4 4h8M72 45h8q4 0 4 4v8M108 45h-8q-4 0-4 4v8" />
    </g>
    <path className="rig-sweat" d="M22 46c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15Z" />
  </g>
)

// ---------- 047 Lão Tăng Rửa Bát ----------

/** One bowl of the blue-rimmed kind, the middle of its mouth at x,y. */
const Dish = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="r5-china" d="M-26 0h52c-1 9-8 13-15 14h-22c-7-1-14-5-15-14Z" />
    <path className="r5-blue" d="M-23 4.500q23 6 46 0" />
  </g>
)
/** Four high, chopsticks and all. */
const Stack = () => (
  <g>
    <path className="muc-brush-stick r5-thin" d="m30-7 62-16M33 0l61-14" />
    <Dish x={60} y={12} />
    <Dish x={63} y={3} />
    <Dish x={57} y={-6} />
    <Dish x={61} y={-15} />
  </g>
)
/** The drying cloth, thrown over one side. */
const Towel = () => (
  <g>
    <path className="cast-paper" d="M42 31C33 22 17 24 10 36L1 78l24 5 6-40c3-4 7-7 12-7Z" />
    <path className="rig-red-line" d="m6 61 22 5M8 53l22 5" />
    <path className="r5-fringe" d="m4 80-1 8M11 82l-1 8M18 83l-1 8" />
  </g>
)
/** Carried on his head and never dropped; beside a friend they are put down and he simply sits. */
function Bowls({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <Towel />
        <g transform="translate(65 100) scale(.82)"><Dish x={60} y={20} /><Dish x={62} y={11} /><Dish x={58} y={2} /><Dish x={61} y={-7} /></g>
      </g>
    )
  }
  return (
    <g>
      <Towel />
      <g className={oneOf(mood, 'scared', 'dizzy', 'splat', 'zoom', 'cheer') ? 'r5-totter' : 'r5-stack'}><Stack /></g>
    </g>
  )
}

/** Bowed so low there is only the crown of his head, and under it a smile. */
const Bowed = () => (
  <g>
    <path className="r5-pate" d="M34 58c4-18 17-27 30-26M40 66c1-5 2-9 4-12" />
    <path className="muc-line r5-thick" d="M43 85q17 19 34 0" />
    <ellipse className="muc-cheek" cx="31" cy="87" rx="8" ry="5" />
    <ellipse className="muc-cheek" cx="89" cy="87" rx="8" ry="5" />
  </g>
)

// ---------- 048 Tu La Ngạo ----------

/** A collar that stands higher than he does. Beside a friend it has been folded down. */
function Cape({ mood }: LookPart) {
  if (oneOf(mood, 'near', 'sad', 'splat')) {
    return (
      <path className="r5-cape" d="M60 66C46 52 22 46-14 56c13 7 21 17 24 29C2 98-2 110-9 122c24-7 47-1 69-7 22 6 45 0 69 7-7-12-11-24-19-37 3-12 11-22 24-29-36-10-60-4-74 10Z" />
    )
  }
  return (
    <g className="r5-swell">
      <path className="r5-cape" d="M60 45C52 24 32 0-4-19c3 33 8 60 19 85C5 86-1 106-11 122c25-7 49-1 71-7 22 6 46 0 71 7-10-16-16-36-26-56 11-25 16-52 19-85C88 0 68 24 60 45Z" />
      <path className="r5-lining" d="M5-6c15 12 29 28 37 45L22 58C13 38 8 17 5-6ZM115-6c-15 12-29 28-37 45l20 19c9-20 14-41 17-64Z" />
    </g>
  )
}
const Clasp = ({ mood }: LookPart) => (mood === 'back' ? null : (
  <g>
    <path className="r5-chain" d="M33 97q27 17 54 0" />
    <circle className="rig-gold" cx="32" cy="96" r="7" />
    <circle className="rig-gold" cx="88" cy="96" r="7" />
  </g>
))

/** Chin to the sky: the eyes ride high under heavy lids and look down past the nose. */
const Down = () => (
  <g>
    {[41, 79].map((cx) => (
      <g key={cx}>
        <path className="muc-white" d={`M${cx - 14} 50h28c0 9-6 15-14 15s-14-6-14-15Z`} />
        <circle className="muc-dark" cx={cx + (60 - cx) / 4} cy="57" r="5" />
        <path className="rig-lid r5-thick" d={`M${cx - 13} 50h26`} />
      </g>
    ))}
    <path className="muc-line" d="M28 39q12-12 26-5M66 34q14-7 26 5" />
    <ellipse className="cast-nostril" cx="54" cy="72" rx="2.600" ry="3.400" />
    <ellipse className="cast-nostril" cx="66" cy="72" rx="2.600" ry="3.400" />
    <path className="muc-line r5-thick" d="M47 88q13-10 26 0" />
    <path className="rig-gold cast-sparks" d="M106 38q2 10 11 11-9 2-11 11-2-9-11-11 9-1 11-11Z" />
  </g>
)

// ---------- 049 Tu La Lạc Lối ----------

/** A folded map, held the wrong way up: north is at the bottom and the mountains hang from the sky. */
const Chart = () => (
  <g transform="translate(111 88) scale(1.14) translate(-111 -88)">
    {/* The panel that would not fold back. */}
    <path className="cast-paper" d="m124 52 9-23 18 8-13 29Z" />
    <path className="cast-paper" d="m84 66 13-14 14 14 13-14 14 14v52l-14-14-13 14-14-14-13 14Z" />
    <path className="r5-crease" d="m97 52 14 14v52l-14-14ZM124 52l14 14v52l-14-14Z" />
    <path className="cast-jade" d="M88 65h22L99 83Z" />
    <path className="muc-white" d="m95 77 4 6 4-6Z" />
    <path className="r5-route" d="M92 100c9-13 18 7 26-7 3-5 6-7 9-12" />
    <path className="rig-red-line" d="m126 70 9 9m0-9-9 9" />
    <text className="r5-north" transform="rotate(180 120 100)" x="120" y="100">北</text>
  </g>
)
function Wrong({ mood, free }: LookPart) {
  if (mood === 'near') {
    // Spread over his knees for a blanket: wherever this is, he has stopped looking.
    return (
      <g>
        <path className="cast-paper" d="m2 98 19-7 20 7 19-7 20 7 19-7 19 7v26l-19-7-19 7-20-7-19 7-20-7-19 7Z" />
        <path className="r5-crease" d="m21 91 20 7v26l-20-7ZM60 91l20 7v26l-20-7ZM99 91l19 7v26l-19-7Z" />
        <path className="r5-route" d="M12 112c14-14 24 6 40-4s26 8 44-4" />
        <path className="rig-red-line" d="m103 104 9 9m0-9-9 9" />
        <path className="cast-jade" d="M28 100h16l-8 12Z" />
        <Grip d="M31 88c0 6 3 9 8 9" />
        <Grip d="M89 88c0 6-3 9-8 9" />
      </g>
    )
  }
  return free ? (
    <g className="cast-held">
      <Chart />
      <Grip d="M92 92c5 8 11 10 19 5" />
    </g>
  ) : null
}
/** Hands busy: rolled up behind him. */
const Rolled = ({ mood, free }: LookPart) => (free || mood === 'near' ? null : (
  <g transform="rotate(-38 14 40)">
    <rect className="cast-paper" x="4" y="2" width="20" height="84" rx="8" />
    <path className="rig-red-line" d="M4 30h20M4 38h20" />
  </g>
))

/** Both eyes going round, one each way, and a grin that is perfectly sure. */
const Lost = () => (
  <g>
    {[43, 77].map((cx, i) => (
      <g key={cx} transform={i ? `translate(${2 * cx} 0) scale(-1 1)` : undefined}>
        <circle className="muc-white" cx={cx} cy="64" r="16" />
        <path className="rig-spiral" style={{ transformOrigin: `${cx}px 64px` }} d={`M${cx} 64c2-4 7-1 5 3-3 7-13 4-13-3 1-9 9-14 16-9 8 6 8 18-3 22`} />
      </g>
    ))}
    <path className="muc-mouth-open" d="M42 83h36c0 10-8 16-18 16s-18-6-18-16Z" />
    <path className="rig-teeth" d="M45 84h30v4H45Z" />
  </g>
)

// ---------- 050 Người Gác Hai Cửa (in the story only) ----------

/** One sleeve of daylight, one of night. */
function Robe({ mood }: LookPart) {
  return (
    <g>
      <path className="cast-paper" d="M60 101 37 87C24 89 8 98-10 116l14 4c9-9 16-13 20-13l-6 18c12 5 27 5 45 3Z" />
      <path className="r5-dusk" d="m60 101 23-14c13 2 29 11 47 29l-14 4c-9-9-16-13-20-13l6 18c-12 5-27 5-45 3Z" />
      <path className="rig-gold-line" d="m36 88 24 15 24-15M60 103v24" />
      {mood === 'near' && (
        // The key, at rest in his lap for once.
        <g transform="rotate(-18 60 115)">
          <circle className="r5-key" cx="42" cy="115" r="8" />
          <path className="r5-key" d="M50 115h33M74 115v9M83 115v9" />
        </g>
      )}
    </g>
  )
}

/** Half of the face laughs; the other half has no need to. */
const Halves = () => (
  <g>
    <path className="muc-line r5-thick" d="M30 68q13-19 27 0" />
    <path className="muc-line muc-line-thin" d="M31 46q12-11 24-4M66 50q11-4 22 0" />
    <path className="muc-white" d="M63 63h28c0 9-6 15-14 15s-14-6-14-15Z" />
    <circle className="muc-dark" cx="77" cy="68" r="6" />
    <circle className="muc-white" cx="79" cy="66" r="2" />
    <path className="rig-lid" d="M61 63h32" />
    <path className="muc-mouth-open" d="M40 79c6 2 13 3 20 3v13c-10 0-19-7-20-16Z" />
    <path className="muc-line muc-line-thin" d="M60 82q10 3 18 0" />
    <ellipse className="muc-cheek" cx="29" cy="80" rx="8" ry="5.500" />
  </g>
)

// ---------- 042 Tu La Tranh Phần ----------

/** A gift box, a gourd of wine, a coin, a dumpling: each held tight. */
function Armful({ mood }: LookPart) {
  // Among friends it is all laid out on the floor, and there turns out to be far too much.
  if (mood === 'near') return <Spread />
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
const Spread = () => (
  <g>
    <rect className="rig-red" x="-14" y="106" width="24" height="22" rx="3" />
    <path className="rig-gold-line" d="M-2 106v22M-14 116h24" />
    <g transform="translate(20 -1)">
      <circle className="rig-gold" cx="2" cy="118" r="11" />
      <circle className="rig-gold" cx="2" cy="103" r="7" />
      <path className="rig-red-line" d="M-4 109q6 3 12 0" />
    </g>
    <circle className="rig-gold" cx="44" cy="123" r="8" />
    <path className="cast-coin-hole" d="M41.500 120.500h5v5h-5Z" />
    {/* The dumpling, broken in two. */}
    <path className="rig-cream cast-bun-edge" d="M62 129c0-9 5-14 13-15l-3 5 3 4-3 6ZM82 129l3-6-3-4 3-5c8 1 13 6 13 15Z" />
    <rect className="cast-paper" x="102" y="113" width="32" height="15" rx="3" />
    <path className="rig-red-line" d="M112 113v15" />
  </g>
)

/** And a scroll he has no tentacle left for, down the back. */
const Scroll = ({ mood }: LookPart) => (mood === 'near' ? null : (
  <g transform="rotate(34 88 22)">
    <rect className="cast-paper" x="80" y="-14" width="16" height="62" rx="3" />
    <path className="cast-rod" d="M77-14h22" />
    <path className="rig-red-line" d="M80 4h16" />
  </g>
))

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
  41: {
    id: 41,
    slot: 'hand',
    tweak: { slant: -2.500, gaze: [0, -0.5], tempo: 0.95 },
    brows: [[-2, -9], [-2, 9]],
    face: { eyes: 'none', mouth: 'none', arms: [PALM_L, PALM_R], front: 'both', blush: 'none', Eyes: Beam, lift: 3 },
    near: { ...REST_FACE, arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Alms,
    Skin: Tuft,
  },
  42: {
    id: 42,
    slot: 'hand',
    tweak: { lid: 0.1, slant: 6.500, tempo: 1.5 },
    brows: [[2, 13], [2, -13]],
    mouths: { smile: 'smirk', grin: 'grit' },
    face: { eyes: 'none', mouth: 'none', arms: [UP_L, UP_R], brows: [[-7, 24], [-7, -24]], blush: 'none', Eyes: Bulge, Extra: Teeth },
    near: { eyes: 'happy', mouth: 'smile', arms: [DOWN_L, DOWN_R], brows: [[-1, -6], [-1, 6]] },
    Item: Armful,
    Back: Scroll,
  },
  43: {
    id: 43,
    slot: 'hand',
    tweak: { lid: 0.2, slant: -1.500, tempo: 0.6 },
    brows: [[-1, -5], [-1, 5]],
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[-5, -7], [-5, 7]], Eyes: Still },
    near: { ...REST_FACE, arms: [DOWN_L, CHEEK_R], front: 'right', blush: 'big' },
    Item: NunLamp,
  },
  44: {
    id: 44,
    slot: 'around',
    handsFull: true,
    underHeld: true,
    tweak: { lid: 0.3, slant: 4, gaze: [0.95, 0.1], tempo: 1.35 },
    mouths: { smile: 'flat', grin: 'smirk' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, CHIN_R], front: 'right', blush: 'none', Eyes: Doubt },
    near: { ...REST_FACE, brows: [[-3, -10], [-3, 10]] },
    Item: Locks,
  },
  45: {
    id: 45,
    slot: 'back',
    handsFull: true,
    tweak: { lid: 0.14, slant: 1, tempo: 0.75 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[-7, -6], [-7, 6]], blush: 'none', Eyes: Bear, motion: 'r5-strain' },
    near: { eyes: 'open', lid: 0.3, slant: -2, gaze: [0.95, -0.55], mouth: 'smile', arms: [DOWN_L, ['M91 86c12 0 16-8 12-18', 103, 67]], front: 'right' },
    Item: Hands,
    Back: Yoke,
  },
  47: {
    id: 47,
    slot: 'head',
    tweak: { lid: 0.3, slant: -3, tempo: 0.55 },
    mouths: { grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'none', Eyes: Bowed },
    near: { eyes: 'closed', brows: [[-5, -4], [-5, 4]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', lift: -3 },
    Item: Bowls,
  },
  48: {
    id: 48,
    slot: 'back',
    underHeld: true,
    tweak: { lid: 0.34, slant: 4, gaze: [0.5, 0.75], tempo: 0.8 },
    brows: [[-5, -4], [1, -10]],
    mouths: { smile: 'smirk', grin: 'smirk', open: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, HIP_R], blush: 'none', Eyes: Down },
    near: { eyes: 'closed', brows: [[-2, -12], [-2, 12]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big', lift: 5 },
    Item: Clasp,
    Back: Cape,
  },
  49: {
    id: 49,
    slot: 'hand',
    tweak: { slant: -1, gaze: [-0.8, -0.3], tempo: 1.2 },
    brows: [[-4, -6], [-4, 6]],
    face: { eyes: 'none', mouth: 'none', arms: [FLAT_L, DOWN_R], brows: [[-9, -12], [-9, 12]], Eyes: Lost },
    near: { ...REST_FACE, arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Wrong,
    Back: Rolled,
  },
  50: {
    id: 50,
    slot: 'neck',
    tweak: { lid: 0.3, gaze: [0, 0.1], tempo: 0.5 },
    mouths: { grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [UP_L, DOWN_R], blush: 'none', Eyes: Halves },
    near: { ...REST_FACE, brows: [[-2, -5], [-2, 5]] },
    Item: Robe,
  },
}
