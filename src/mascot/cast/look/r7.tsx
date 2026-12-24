// Realm 7, Biển: the net, the bowl, the tricorn, the conch, the cuttlebone board, the lure, the salt jar, the clam and
// the walking island. Each is the same squid with one thing from the sea.
import { useId } from 'react'
import type { LookPart } from '../types'
import { CHEEK_R, CHIN_R, DOWN_L, DOWN_R } from '../../shape'
import { FOLD_L, FOLD_R, HIP_L, HOLD_L, HOLD_R, LIFT_R, type RigLook } from '../../soul/rig'
import { Grip, inWind, oneOf } from './kit'
import './r7.css'

// ---------- 061 Mực Mắc Lưới ----------

/** Head to hem, then the hole his face looks out of (even-odd). */
const NET = 'M60-7C42 6 28 26 17 48 7 68-2 88-9 106q13 14 26 5 12 14 26 6 17 12 34 0 14 8 26-6 13 9 26-5c-7-18-16-38-26-58C92 26 78 6 60-7Z'
const HOLE = 'M20 70c0-22 17-33 40-33s40 11 40 33-15 33-40 33-40-11-40-33Z'
const MESH = Array.from({ length: 11 }, (_, i) => `M${-90 + i * 23}-12l150 150M${-44 + i * 23}-12l-150 150`).join('')
const FLOATS = [[-9, 106], [17, 111], [43, 117], [77, 117], [103, 111], [129, 106], [60, -8]] as const
const HEAP = 'M-6 122c4-12 20-16 34-9 14-9 50-9 64 0 14-7 30-3 34 9-20 12-112 12-132 0Z'

function Scissors() {
  return (
    <g transform="translate(108 92) rotate(24)">
      <path className="r7-blade" d="M-3 2 8-25l4 2L3 4ZM3 2-8-25l-4 2L-3 4Z" />
      <g className="rig-red-line"><circle cx="-6" cy="11" r="5.500" /><circle cx="6" cy="11" r="5.500" /></g>
    </g>
  )
}

function Net({ mood }: LookPart) {
  const id = useId()
  // Slipped off him like a blanket, and cut: somebody lent him the scissors.
  if (mood === 'near') {
    return (
      <g>
        <clipPath id={id}><path d={HEAP} /></clipPath>
        <g clipPath={`url(#${id})`}><path className="r7-mesh" d={MESH} /></g>
        <path className="r7-rope" d={HEAP} />
        {[[-2, 122], [28, 113], [122, 122]].map(([x, y]) => <circle key={x} className="rig-red" cx={x} cy={y} r="6.500" />)}
        <Scissors />
      </g>
    )
  }
  return (
    <g className={inWind(mood) || oneOf(mood, 'cheer', 'dizzy') ? 'r7-thrash' : 'r7-net'}>
      <clipPath id={id}><path clipRule="evenodd" d={NET + HOLE} /></clipPath>
      <g clipPath={`url(#${id})`}><path className="r7-mesh" d={MESH} /></g>
      <path className="r7-rope" d={NET} />
      <path className="r7-rope r7-rope-thin" d={HOLE} />
      {FLOATS.map(([x, y]) => (
        <g key={x + y}>
          <circle className="rig-red" cx={x} cy={y} r="7.500" />
          <path className="cast-glint" d={`M${x - 3.500} ${y - 1}q1-3 4-3.500`} />
        </g>
      ))}
    </g>
  )
}

/** The feed goes up and up: pupils sliding, never arriving. */
function Feed() {
  const id = useId()
  return (
    <g>
      {[43, 77].map((cx) => (
        <g key={cx}>
          <clipPath id={`${id}${cx}`}><circle cx={cx} cy="63" r="15.500" /></clipPath>
          <circle className="cast-eyeball" cx={cx} cy="63" r="16" />
          <g clipPath={`url(#${id}${cx})`}>
            <g className="r7-scroll">
              {[63, 99].map((y) => (
                <g key={y}>
                  <circle className="muc-dark" cx={cx} cy={y - 9} r="9.500" />
                  <rect className="muc-white" x={cx - 5} y={y - 14} width="5" height="6.500" rx="1.500" />
                </g>
              ))}
            </g>
          </g>
          <path className="rig-lid" d={`M${cx - 15} 54q15-7 30 0`} />
        </g>
      ))}
    </g>
  )
}
const Slack = () => <ellipse className="muc-mouth-open" cx="60" cy="87" rx="5.500" ry="4" />

// ---------- 062 Cá Vàng Mười Giây ----------

function Bowl({ mood }: LookPart) {
  return (
    <g>
      <path className="cast-glass" d="M32 97C14 89 4 72 4 52 4 20 29-7 60-7s56 27 56 59c0 20-10 37-28 45Z" />
      <g className={oneOf(mood, 'dizzy', 'scared', 'zoom', 'splat', 'cheer') ? 'cast-slosh' : mood === 'near' ? undefined : 'cast-water'}>
        <path className="cast-sea" d="M13 24q9-6 19 0t19 0 19 0 19 0 18 0c6 9 9 18 9 28 0 20-10 37-28 45H32C14 89 4 72 4 52c0-10 3-19 9-28Z" />
        <path className="cast-surface" d="M13 24q9-6 19 0t19 0 19 0 19 0 18 0" />
      </g>
      <path className="cast-shine" d="M15 44c2-17 13-31 28-37M13 56v5" />
      <path className="cast-rim" d="M29 99h62" />
      {mood !== 'near' && (
        <g className="cast-bubbles">
          <circle cx="101" cy="62" r="4.500" />
          <circle cx="106" cy="45" r="3" />
          <circle cx="96" cy="78" r="2.500" />
        </g>
      )}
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
/** The one thing that stays: your face, kept in a bubble. */
const Kept = () => (
  <g className="cast-bob">
    <circle className="r7-keep" cx="95" cy="33" r="16.500" />
    <path className="r7-keep-face" d="M88 30q2.500-3.500 5 0M97 30q2.500-3.500 5 0M89 37q6 6 12 0" />
    <path className="cast-glint" d="M83.500 28q2-6 8-8.500" />
  </g>
)

// ---------- 063 Thuyền Trưởng Say Sóng ----------

function Tricorn() {
  return (
    <g>
      <path className="r7-felt" d="M27 32C26 3 41-13 60-13s34 16 33 45Z" />
      <g className="cast-plume"><path className="rig-red" d="M88 22c3-22 17-34 36-34-3 6-6 8-10 9 4 1 8 0 11-1-4 9-10 11-15 12 3 2 6 2 9 1-7 10-18 12-31 13Z" /></g>
      <path className="r7-felt" d="M-4 22c14 6 28 4 37-6C43 4 52-1 60-2s17 6 27 18c9 10 23 12 37 6-6 17-31 25-64 25S2 39-4 22Z" />
      <path className="rig-gold-line" d="M-1 25c14 6 26 2 35-8C43 7 52 2 60 2s17 5 26 15c9 10 21 14 35 8" />
      <path className="r7-badge" d="M60 16v19M53 22h14M50 29c1 9 19 9 20 0" />
      <circle className="rig-gold" cx="60" cy="13" r="3.500" />
    </g>
  )
}
/** A little bottle of the green oil every Vietnamese traveller carries. */
const Balm = () => (
  <g transform="rotate(14 110 92)">
    <rect className="r7-balm" x="103" y="84" width="15" height="21" rx="4" />
    <rect className="rig-gold" x="106" y="77" width="9" height="9" rx="2" />
    <rect className="rig-cream" x="105" y="91" width="11" height="7" rx="1" />
  </g>
)
const Captain = ({ mood }: LookPart) => (mood === 'near' ? (
  <g>
    <g transform="translate(9 107) rotate(-18) scale(.5) translate(-60 -18)"><Tricorn /></g>
    <Grip d="M27 90c-9 3-14 8-16 14" />
    <Balm />
  </g>
) : (
  <g className={oneOf(mood, 'dizzy', 'scared', 'splat') ? 'r7-askew' : 'cast-bob'}><Tricorn /></g>
))

/** One eye screwed shut, the other still in command; green about the cheeks. */
const Queasy = () => (
  <g>
    <path className="muc-line" d="m34 58 14 8-14 8" />
    <circle className="muc-white" cx="77" cy="65" r="13" />
    <circle className="muc-dark" cx="75" cy="66" r="6.500" />
    <circle className="muc-white" cx="77.500" cy="63.500" r="2.200" />
    <path className="rig-lid" d="M62 57l30 3" />
    <path className="muc-line rig-brow" d="M67 50q9-9 20-4M33 52l18 3" />
  </g>
)
const Seasick = () => (
  <g>
    <g className="r7-queasy"><ellipse cx="31" cy="83" rx="11" ry="8" /><ellipse cx="89" cy="83" rx="11" ry="8" /></g>
    <path className="r7-sick-lines" d="M25 80v7M31 79v8M37 80v7M83 80v7M89 79v8M95 80v7" />
    {/* Smiling on the right, giving way on the left. */}
    <path className="muc-line muc-line-thin" d="M47 89q3-6 6-2t6 0q5 1 13-7" />
    <path className="rig-sweat" d="M100 52c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13Z" />
  </g>
)

// ---------- 064 Nàng Lam ----------

function Conch() {
  return (
    <g>
      <path className="r7-shell" d="M26 41C16 31 4 34-9 16c-6 15-8 27-5 40C-10 76 6 86 21 80c13-6 16-26 5-39Z" />
      <path className="r7-shell-rib" d="M-9 27q9 7 17 6M-13 42q13 10 28 3M-13 56q14 12 30 5M-7 70q10 7 20 3" />
      <ellipse className="r7-shell-lip" cx="21" cy="61" rx="8.500" ry="18" transform="rotate(8 21 61)" />
      <ellipse className="r7-shell-hole" cx="22.500" cy="62" rx="4" ry="11.500" transform="rotate(8 22.500 62)" />
    </g>
  )
}
function Shell({ mood }: LookPart) {
  // Taken from her ear and held out, so that you can listen too.
  if (mood === 'near') return <g><g transform="translate(108 94) scale(-.68 .68) translate(-6 -50)"><Conch /></g><Grip d="M93 90c5 9 10 13 19 13" /></g>
  return <g className={oneOf(mood, 'sad', 'own', 'sleep') ? 'r7-hush' : 'cast-bob'}><Conch /></g>
}

/** Lids low, brows up in the middle, and one tear that gets no further. */
const Blue = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <path className="muc-white" d={`M${cx - 13} 63q13-4 26 0c0 19-26 19-26 0Z`} />
        <circle className="muc-dark" cx={cx} cy="68.500" r="7" />
        <circle className="muc-white" cx={cx + 2.500} cy="66" r="2.400" />
        <path className="rig-lid" d={`M${cx - 15} 64q15-7 30 0`} />
      </g>
    ))}
    <path className="muc-line muc-line-thin" d="M31 62l-6-4M89 62l6-4M33 52q9-2 17-9M87 52q-9-2-17-9" />
    <g className="r7-welled">
      <path className="r7-tear" d="M92 60c6 8 10 12 10 17a10 10 0 0 1-20 0c0-5 4-9 10-17Z" />
      <circle className="muc-white" cx="88" cy="77" r="3" />
    </g>
  </g>
)
const Hum = () => <ellipse className="muc-mouth-open" cx="58" cy="87" rx="4" ry="5" />

// ---------- 065 Dân Lướt Sóng ----------

/** A board cut from cuttlebone: the white bone, its growth lines, one red stripe. Upright, round 106 58. */
function Board() {
  return (
    <g>
      <path className="cast-ink" d="M118 96q14 2 16 18l-16-2Z" />
      <path className="cast-paper" d="M106-16c13 8 20 36 20 72s-8 66-20 76c-12-10-20-40-20-76s7-64 20-72Z" />
      <path className="r7-stripe" d="M108-10v134" />
      <path className="cast-rule" d="M95 16q11 9 24 0M91 34q15 11 31 0M90 52q16 11 32 0M90 70q16 11 32 0M91 88q15 11 30 0M95 106q11 8 22 0" />
    </g>
  )
}
const flat = 'translate(60 115) rotate(-93) scale(.6 .98) translate(-106 -58)'
function Behind({ mood }: LookPart) {
  if (mood === 'near') return null
  if (inWind(mood)) return <g className="r7-ride"><g transform={flat}><Board /></g></g>
  return <g className={oneOf(mood, 'cheer', 'proud', 'own') ? 'r7-wave-it' : 'r7-lean'}><Board /></g>
}
/** At rest it is a bench, and he is on it. */
const Bench = ({ mood }: LookPart) => (mood === 'near' ? <g transform="translate(0 6)"><g transform={flat}><Board /></g></g> : null)

/** One eye shut in joy, one half open, and a grin all on one side with the light on a tooth. */
const Cool = () => (
  <g>
    <path className="muc-line" d="M34 68c2-10 17-10 19 0" />
    <circle className="muc-white" cx="76" cy="64" r="13" />
    <circle className="muc-dark" cx="78" cy="66" r="7.500" />
    <circle className="muc-white" cx="80.500" cy="63" r="2.400" />
    <path className="rig-lid" d="M61 59.500l31-3M32 54l19 2M65 47q11-10 26-6" />
  </g>
)
const Grin = () => (
  <g>
    <path className="muc-mouth-open" d="M44 84c14 3 30-1 43-12-1 18-11 27-24 27-10 0-17-6-19-15Z" />
    <path className="rig-teeth" d="M47 85c13 2 26-1 37-10l-2 8c-11 8-22 9-33 7Z" />
    <path className="rig-gums" d="M59 86v6M70 83v7" />
    <path className="r7-flash" d="M80 66q2 11 12 13-10 2-12 13-2-11-12-13 10-2 12-13Z" />
  </g>
)

// ---------- 066 Đèn Đáy Sâu ----------

function Lamp({ x, y, out }: { x: number; y: number; out: boolean }) {
  return (
    <g>
      {!out && <circle className="r7-halo" cx={x} cy={y} r="21" />}
      <circle className={out ? 'r7-bulb-out' : 'r7-bulb'} cx={x} cy={y} r="11.500" />
      {!out && <path className="cast-glint" d={`M${x - 6} ${y - 1}q1-5 6-6`} />}
    </g>
  )
}
function Lure({ mood }: LookPart) {
  // Bent right round to light its own face, for once.
  if (mood === 'near') {
    return (
      <g>
        <path className="r7-stalk" d="M58 12C50-28-10-22-2 30c2 16 6 28 14 40" />
        <circle className="r7-lit-face" cx="50" cy="72" r="38" />
        <Lamp x={13} y={76} out={false} />
      </g>
    )
  }
  const droop = oneOf(mood, 'sad', 'sleep', 'sleepy', 'bored', 'splat')
  return (
    <g className={inWind(mood) ? 'r7-jerk' : 'r7-lure'}>
      <g transform={droop ? 'rotate(17 58 12)' : oneOf(mood, 'cheer', 'proud') ? 'rotate(-9 58 12)' : undefined}>
        <path className="r7-stalk" d="M58 12C52-26 100-30 108 2l1 8" />
        <Lamp x={109} y={20} out={mood === 'own'} />
      </g>
    </g>
  )
}

/** The face goes into the dark: two points of light and nothing else. */
const Dark = () => (
  <g>
    <path className="r7-gloom" d="M60 24c17 0 33 24 33 48 0 19-14 30-33 30S27 91 27 72c0-24 16-48 33-48Z" />
    {[45, 75].map((cx) => (
      <g key={cx} className="r7-ember">
        <circle className="r7-halo" cx={cx} cy="66" r="12" />
        <circle className="r7-bulb" cx={cx} cy="66" r="6.500" />
        <circle className="muc-white" cx={cx + 2} cy="64" r="2.200" />
      </g>
    ))}
  </g>
)

// ---------- 067 Bà Muối Mặn Mà ----------

function Crock() {
  return (
    <g>
      <path className="r7-handle" d="M24 5C6-2 4 24 25 23M96 5c18-7 20 19-1 18" />
      <path className="r7-crock" d="M38-4C24 0 17 10 23 22c6 10 20 13 37 13s31-3 37-13c6-12 1-22-15-26Z" />
      <path className="r7-glaze" d="M23 8q37 13 74 0l1 7q-38 14-76 0Z" />
      <path className="r7-salt" d="M36-7c4-9 12-14 21-12 8-4 20 1 27 12Z" />
      <path className="muc-brush-stick" d="M70-6 99-18" />
      <ellipse className="rig-straw" cx="103" cy="-19.500" rx="7" ry="5" transform="rotate(-22 103 -19.500)" />
      <rect className="r7-crock-rim" x="32" y="-10" width="56" height="9" rx="4.500" />
      <path className="rig-red" d="m60 14 11 11-11 10-11-10Z" />
      <text className="r7-label" x="60" y="25">盐</text>
      <path className="cast-streak" d="M30 4q-4 7-1 14" />
    </g>
  )
}
function Jar({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <g transform="translate(6 103) scale(.72) translate(-60 -14)"><Crock /></g>
        <Grip d="M27 90c-8 4-12 8-13 14" />
      </g>
    )
  }
  return <g className={oneOf(mood, 'dizzy', 'splat', 'scared', 'charge') ? 'r7-askew' : 'cast-bob'}><Crock /></g>
}

/** So salty: everything screwed up to the middle and the tongue out to get rid of it. */
const Puckered = () => (
  <g className="r7-shudder">
    <path className="muc-line" d="m31 57 19 11-19 8M89 57 70 68l19 8" />
    <path className="muc-line muc-line-thin" d="M32 48l18 8M88 48l-18 8M55 63q5 3 10 0M57 70q3 2 6 0" />
  </g>
)
const Tongue = () => (
  <g className="r7-shudder">
    <path className="r7-tongue" d="M51 84h18v13c0 12-18 12-18 0Z" />
    <path className="r7-tongue-line" d="M60 88v13" />
    <path className="muc-line muc-line-thin" d="M46 82q4 6 9 3t10 0 9-3" />
    <g className="r7-salt cast-twinkles"><path d="m14 50 5 5-5 5-5-5ZM106 46l4 4-4 4-4-4ZM104 78l5 5-5 5-5-5Z" /></g>
  </g>
)

// ---------- 068 Tiểu Thư Ngọc Trai ----------

const FAN = 'M60 92-6 58c-3-22 8-36 24-39C22 2 36-7 48-3c6-12 18-12 24 0 12-4 26 5 30 22 16 3 27 17 24 39Z'
const RIBS = 'M60 80 8 29M60 80 36 6M60 80V-5M60 80 84 6M60 80l52-51'
const DISH = 'M2 103c10 8 19 8 29 1 9 9 19 9 29 1 10 8 20 8 29-1 10 7 19 7 29-1-5 19-27 29-58 29S7 122 2 103Z'

function Pearl({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle className="r7-pearl" cx={x} cy={y} r={r} />
      <path className="cast-glint" d={`M${x - r * 0.55} ${y - r * 0.1}q${r * 0.1}-${r * 0.5} ${r * 0.55}-${r * 0.6}`} />
    </g>
  )
}
const Upper = ({ mood }: LookPart) => (mood === 'own' ? null : (
  <g transform={mood === 'near' ? 'translate(0 8)' : undefined}>
    <g className={mood === 'near' ? undefined : 'r7-gape'}>
      <path className="r7-clam" d={FAN} />
      <path className="r7-clam-rib" d={RIBS} />
    </g>
  </g>
))
function Lower({ mood }: LookPart) {
  // Shut on her: only the slit is left to look out of.
  if (mood === 'own') {
    return (
      <g className="r7-shut">
        <path className="r7-slit" d="M2 52h22v29H2ZM96 52h22v29H96Z" />
        <path className="r7-clam" d="M-4 54C-4 14 24-12 60-12s64 26 64 66q-11 9-21 1-11 9-22 0-10 9-21 0-11 9-22 0-10 9-21 0-11 8-21-1Z" />
        <path className="r7-clam-rib" d="M60-8v52M60-8 36 4 18 46M60-8 84 4l18 42M36 4l4 42M84 4l-4 42" />
        <path className="r7-clam" d="M-2 77q11-8 21 0 10-9 21 0 11-9 22 0 10-9 21 0 11-9 22 0 10-8 17-1c-2 34-28 56-62 56S0 110-2 77Z" />
        <path className="r7-clam-rib" d="M60 130V82M60 130 39 82M60 130 81 82M60 130 18 84M60 130l42-46" />
        <Pearl x={60} y={28} r={8} />
      </g>
    )
  }
  return (
    <g>
      <path className="r7-clam" d={DISH} />
      <path className="r7-clam-rib" d="M60 132v-24M60 132l-28-23M60 132l28-23" />
      {mood === 'near' ? (
        <g>
          <Pearl x={60} y={103} r={12} />
          <g className="cast-ink"><circle cx="46" cy="106" r="7" /><circle cx="74" cy="106" r="7" /></g>
        </g>
      ) : (
        <Pearl x={60} y={106} r={9} />
      )}
    </g>
  )
}

const Peek = () => (
  <g>
    <ellipse className="r7-slit" cx="60" cy="66" rx="45" ry="15" />
    <g className="muc-eyes">
      {[44, 76].map((cx, i) => (
        <g key={cx}>
          <ellipse className="muc-white" cx={cx} cy="66" rx="11" ry="8.500" />
          <circle className="muc-dark" cx={cx - 3} cy="66" r="6" />
          <circle className="muc-white" cx={cx - 1} cy="63.500" r="2" />
          <path className="r7-lash" d={i ? 'M87 61l6-4' : 'M33 61l-6-4'} />
        </g>
      ))}
    </g>
  </g>
)

// ---------- 070 Đảo Hoang Biết Đi (story only) ----------

const LEAVES = [
  'M70-8C60-22 40-20 28-6l12-2-3 7 11-4-1 6c6-7 14-11 23-11Z',
  'M70-8C64-24 52-28 40-24l9 3-5 5 10 0-2 5c6 0 12 1 18 3Z',
  'M70-8c6-16 20-20 34-14l-10 2 4 6-10-2 1 6c-6-2-12-1-19 2Z',
  'M70-8c14-10 34-6 42 10l-11-5 1 8-10-6v8c-5-8-13-13-22-15Z',
  'M70-8c12 0 22 8 24 22l-7-7-2 6-5-8-3 5c-1-8-3-14-7-18Z',
]
function Palm({ mood }: LookPart) {
  // Leaning over, to keep the sun off whoever stopped by.
  const lean = mood === 'near' ? 'rotate(38 60 16)' : oneOf(mood, 'sad', 'sleep', 'sleepy') ? 'rotate(-16 60 16)' : undefined
  return (
    <g transform={lean}>
      <g className="r7-palm">
        <path className="r7-trunk" d="M58 15C56 3 61-6 70-8" />
        <path className="r7-trunk-ring" d="M52 8l11 1M54 0l10 3M59-6l8 7" />
        <g className="cast-jade">{LEAVES.map((d) => <path key={d} d={d} />)}</g>
        <path className="r7-leaf-rib" d="M70-8Q52-20 34-6M70-8q-10-12-24-14M70-8q12-12 28-12M70-8q22-6 38 6" />
        <g className="r7-coco"><circle cx="64" cy="-1" r="6.500" /><circle cx="76" cy="-1" r="6.500" /></g>
      </g>
    </g>
  )
}
const Beach = () => (
  <g>
    <path className="rig-straw" d="M-12 119c10-16 30-14 42-10 18-7 42-7 60 0 12-4 32-6 42 10-20 13-124 13-144 0Z" />
    <path className="cast-surface" d="M-14 129q9-6 18 0t18 0M82 129q9-6 18 0t18 0 16-1" />
  </g>
)

/** Two sandbanks lift, and they were lids. */
const Dunes = () => (
  <g>
    {[42, 78].map((cx) => (
      <g key={cx}>
        <circle className="cast-eyeball" cx={cx} cy="67" r="14" />
        <circle className="muc-dark" cx={cx} cy="69" r="8.500" />
        <circle className="muc-white" cx={cx + 3} cy="66" r="3" />
        <g className="r7-dune">
          <path className="rig-straw" d={`M${cx - 19} 68c3-10 9-25 19-25s16 15 19 25q-19-7-38 0Z`} />
          <path className="rig-straw-line" d={`M${cx - 9} 55q8-5 17-1`} />
        </g>
      </g>
    ))}
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  61: {
    id: 61,
    slot: 'around',
    tweak: { lid: 0.1, gaze: [0.2, 0.8], tempo: 1.1 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, LIFT_R], blush: 'none', Eyes: Feed, Extra: Slack },
    // Looking at you, not at a screen.
    near: { eyes: 'open', gaze: [0, 0], lid: 0.12, mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Item: Net,
  },
  62: {
    id: 62,
    slot: 'head',
    tweak: { slant: -1.500, tempo: 1.15 },
    mouths: { smile: 'kiss' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'big', Eyes: Round, Extra: Blub },
    near: { eyes: 'soft', mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big', Extra: Kept },
    Item: Bowl,
    // What he holds is outside the glass.
    underHeld: true,
  },
  63: {
    id: 63,
    slot: 'head',
    tweak: { slant: 3, gaze: [0.45, -0.35], tempo: 1.1 },
    brows: [[-2, 8], [-4, -10]],
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, CHEEK_R], front: 'right', blush: 'none', motion: 'r7-heave', Eyes: Queasy, Extra: Seasick },
    near: { eyes: 'closed', mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Item: Captain,
  },
  64: {
    id: 64,
    slot: 'around',
    tweak: { lid: 0.3, slant: -3.500, gaze: [-0.3, 0.55], tempo: 0.7 },
    brows: [[-1, -13], [-1, 13]],
    mouths: { grin: 'smile', open: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], Eyes: Blue, Extra: Hum },
    near: { eyes: 'soft', mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Item: Shell,
  },
  65: {
    id: 65,
    slot: 'back',
    tweak: { lid: 0.2, gaze: [0.5, -0.1], tempo: 1.3 },
    brows: [null, [-4, -8]],
    mouths: { smile: 'smirk', flat: 'smirk' },
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, DOWN_R], motion: 'r7-cool', Eyes: Cool, Extra: Grin },
    near: { eyes: 'happy', mouth: 'grin', arms: [DOWN_L, DOWN_R] },
    Back: Behind,
    Item: Bench,
  },
  66: {
    id: 66,
    slot: 'head',
    tweak: { lid: 0.3, gaze: [0.1, -0.2], tempo: 0.5 },
    mouths: { smile: 'flat', grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Eyes: Dark },
    near: { eyes: 'closed', mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Lure,
  },
  67: {
    id: 67,
    slot: 'head',
    tweak: { lid: 0.14, gaze: [0.35, 0], tempo: 0.95 },
    mouths: { smile: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [FOLD_L, FOLD_R], front: 'both', blush: 'big', Eyes: Puckered, Extra: Tongue },
    near: { eyes: 'open', lid: 0.34, slant: -3, gaze: [0, 0.2], mouth: 'smile', arms: [DOWN_L, CHIN_R], front: 'right', blush: 'big' },
    Item: Jar,
  },
  68: {
    id: 68,
    slot: 'around',
    tweak: { lid: 0.3, slant: 2, gaze: [-0.7, -0.2], tempo: 0.8 },
    brows: [[-3, -4], [-3, 4]],
    mouths: { smile: 'smirk', grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [HOLD_L, HOLD_R], blush: 'none', Eyes: Peek },
    near: { eyes: 'closed', mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Back: Upper,
    Item: Lower,
  },
  70: {
    id: 70,
    slot: 'head',
    tweak: { lid: 0.3, slant: -2, tempo: 0.45 },
    face: { eyes: 'none', mouth: 'smile', arms: [DOWN_L, DOWN_R], Eyes: Dunes },
    near: { eyes: 'happy', mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Back: Beach,
    Item: Palm,
  },
}
