// Realm 8, Đất: the torn cloak, the mane, the wild flowers, the sledgehammer, the wool, the sprout, the miner's lamp and
// the bones. Wind and grass above, fire and stone below.
import { useId } from 'react'
import type { LookPart } from '../types'
import { BODY, CHEEK_L, CHEEK_R, DOWN_L, DOWN_R, FIN_L, FIN_R, UP_R } from '../../shape'
import { HOLD_L, HOLD_R, LIFT_R, type RigLook } from '../../soul/rig'
import { Grip, inWind, oneOf } from './kit'
import './r8.css'

// ---------- 071 Gió Không Nhà ----------

const Gusts = () => <path className="r8-gust" d="M-16 38h24c9 0 10-13 1-12M-12 52h28M-18 66h18c9 0 9 12 0 11" />
function Cloak({ mood }: LookPart) {
  // Come to rest: it hangs like anybody's blanket.
  if (mood === 'near') {
    return (
      <g>
        <path className="r8-cloak" d="M34 48C18 66 8 102-6 126q12-5 20 3 9-9 19-1 9-7 16 1 12-7 22 0 8-8 17-1 9-8 18-2 9-8 20 0C112 102 102 66 86 48Z" />
        <path className="r8-patch" d="m4 108 13-4 4 13-13 4ZM101 94l11 4-4 12-11-4Z" />
      </g>
    )
  }
  return (
    <g className={inWind(mood) || oneOf(mood, 'cheer', 'own') ? 'r8-storm' : mood === 'sad' ? 'r8-droop' : 'r8-flap'}>
      <path className="r8-cloak" d="M34 58C54 30 82 26 102 14c12-6 24-6 38-18-1 12-6 20-14 24 7 1 11 0 16-3-5 15-14 22-27 24 8 4 13 4 19 3-9 12-21 17-34 17 6 6 11 8 17 8-12 12-24 13-34 15 2 9 6 12 12 15-18 5-33-1-41-13Z" />
      <path className="r8-patch" d="m108 22 10-4 3 9-10 4ZM102 62l12 2-3 10-11-3Z" />
      <path className="r8-hole" d="M112 43q8-6 11 1-4 7-11-1ZM96 30q4-5 8-1-3 6-8 1Z" />
    </g>
  )
}
function Collar({ mood }: LookPart) {
  return (
    <g>
      {mood !== 'near' && <Gusts />}
      <path className="r8-cloak" d="M27 89q33 15 66 0l2 10q-35 19-70 0Z" />
      <circle className="rig-straw" cx="60" cy="103" r="5.500" />
      <path className="r8-seam" d="M34 98q26 11 52 0" />
    </g>
  )
}

/** The whole face has gone off to one side with the wind. */
const Blown = () => (
  <g>
    <ellipse className="muc-white" cx="58" cy="61" rx="15" ry="9.500" transform="rotate(-8 58 61)" />
    <ellipse className="muc-dark" cx="64" cy="60.500" rx="8" ry="6.500" />
    <circle className="muc-white" cx="67" cy="58" r="2.200" />
    <ellipse className="muc-white" cx="87" cy="66" rx="11" ry="7" transform="rotate(14 87 66)" />
    <ellipse className="muc-dark" cx="91" cy="66.500" rx="6" ry="5" />
    <path className="muc-line rig-brow" d="M44 47q12-4 26 3M80 52q9-1 18 8" />
  </g>
)
const Flapping = () => (
  <g>
    <g className="r8-cheek">
      <path className="cast-ink" d="M86 70c14-2 24 2 34 0-2 6-6 8-6 10 5 1 8 0 11-1-4 12-20 15-35 8Z" />
      <ellipse className="muc-cheek" cx="105" cy="81" rx="7" ry="4" />
    </g>
    <path className="muc-mouth-open" d="M63 79c13 0 24-3 38-1-7 4-5 10-13 13-11 3-22-3-25-12Z" />
    <path className="r8-tongue" d="M80 90c6-4 13-2 20 1 4 2 8 2 11-1 0 8-9 11-16 9s-12-4-15-9Z" />
    <path className="r8-gust" d="M-14 58h30M-8 72h36M-2 86h24" />
  </g>
)

// ---------- 072 Ngựa Non Háu Chạy ----------

const streaming = (mood: LookPart['mood']) => (inWind(mood) || oneOf(mood, 'cheer', 'own') ? 'cast-gallop' : 'cast-mane')

/** Three locks flung back from the forehead. Hair takes the ink like the rest of him. */
const Mane = ({ mood }: LookPart) => (mood === 'near' ? (
  // Standing still long enough for it to fall.
  <path className="muc-fin" d="M66 10C40 2 18 14 12 36 7 55 10 72 0 88c13-4 18-13 20-22-1 11 1 20 7 27 1-17 7-29 15-37 10-9 24-18 24-46Z" />
) : (
  <g className={streaming(mood)}>
    <path className="muc-fin" d="M76 12C66-13 38-24 8-17c13 3 20 8 22 13C16-9 0-4-13 10c14-4 25-2 31 4C6 17-5 29-8 46c11-11 21-15 33-12-9 6-13 14-12 24 8-12 18-18 29-18Z" />
  </g>
))
/** The forelock over his brow. */
const Forelock = ({ mood }: LookPart) => (mood === 'near' ? (
  <g>
    <path className="cast-ink-2" d="M84 20C72 2 46 2 32 18 21 31 25 49 16 63c11-2 17-9 20-17-1 9 1 16 7 21-1-13 4-23 13-29 9-6 22-8 28-18Z" />
    <path className="cast-streak" d="M68 12c-10-4-22-2-30 6" />
  </g>
) : (
  <g className={streaming(mood)}>
    <path className="cast-ink-2" d="M83 20C76-5 50-14 25-5c11 1 18 4 20 8C32 2 20 8 15 19c11-5 21-4 27 1-9 2-15 8-16 16 9-9 20-12 31-10 6-8 15-10 26-6Z" />
    <path className="cast-streak" d="M70 9C61-2 49-6 38-4M50 18c-8-4-15-4-22 0" />
  </g>
))

/** Neighing: eyes screwed up, lips flapping, every tooth on show. */
const Neigh = () => (
  <g>
    <ellipse className="cast-nostril" cx="52" cy="74" rx="3" ry="2.200" />
    <ellipse className="cast-nostril" cx="68" cy="74" rx="3" ry="2.200" />
    <g className="cast-neigh">
      <path className="muc-mouth-open" d="M36 82q6-6 12-2t12 0 12 0 12 2c0 16-10 24-24 24S36 98 36 82Z" />
      <path className="rig-teeth" d="M40 83q20-4 40 0v6q-20 4-40 0ZM47 100q13-5 26 0c-3 3-8 5-13 5s-10-2-13-5Z" />
      <path className="rig-gums" d="M50 82v8M60 82v9M70 82v8M60 98v7" />
    </g>
  </g>
)
const Squeeze = () => <path className="muc-line" d="m32 68 12-10 12 10M64 68l12-10 12 10" />

// ---------- 073 Hoa Khôi Đồng Nội ----------

type Kind = 'daisy' | 'peach' | 'poppy'
function Bloom({ x, y, r, kind }: { x: number; y: number; r: number; kind: Kind }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`r8-${kind}`}>
        {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={(r * 0.62 * Math.sin((a * Math.PI) / 180)).toFixed(1)} cy={(-r * 0.62 * Math.cos((a * Math.PI) / 180)).toFixed(1)} r={r * 0.56} />)}
      </g>
      <circle className={kind === 'peach' ? 'rig-cream' : 'rig-gold'} r={r * 0.36} />
    </g>
  )
}
const RING: readonly (readonly [number, number, number, Kind])[] = [
  [16, 87, 11, 'daisy'], [104, 87, 11, 'peach'], [28, 101, 10, 'poppy'], [92, 101, 10, 'daisy'], [43, 108, 11, 'peach'], [77, 108, 11, 'poppy'], [60, 111, 12, 'daisy'],
]
function Garland({ mood }: LookPart) {
  return (
    <g>
      <path className="r8-vine" d="M19 84q11 27 41 27t41-27" />
      <path className="r8-leaf" d="M10 96q-12 2-15 12 12 1 18-7ZM110 96q12 2 15 12-12 1-18-7ZM36 114q-2 10-12 13-2-10 6-16ZM84 114q2 10 12 13 2-10-6-16Z" />
      {RING.map(([x, y, r, kind]) => <Bloom key={x} x={x} y={y} r={r} kind={kind} />)}
      {mood === 'near' ? (
        // The one from behind her ear, held out to you.
        <g>
          <path className="r8-vine" d="M111 76q2 16-3 26" />
          <Bloom x={112} y={66} r={16} kind="peach" />
          <circle className="cast-ink" cx="108" cy="92" r="6.500" />
        </g>
      ) : (
        <g className={oneOf(mood, 'sad', 'sleep', 'sleepy') ? 'r8-wilt' : 'r8-nod'}>
          <path className="r8-leaf" d="M96 30q14-4 24 6-13 8-24-6Z" />
          <Bloom x={96} y={27} r={17} kind="peach" />
        </g>
      )}
    </g>
  )
}

/** Five great petals open round the face: cut to fall behind him, though they are part of the face. */
function Petals() {
  const id = useId()
  const around = 'M-60-60h240v250H-60Z'
  return (
    <g>
      <clipPath id={`${id}b`}><path clipRule="evenodd" d={around + BODY} /></clipPath>
      <clipPath id={`${id}f`}><path clipRule="evenodd" d={around + FIN_L + FIN_R} /></clipPath>
      <clipPath id={`${id}l`}><path clipRule="evenodd" d={`${around}M28 94h64v36H28Z`} /></clipPath>
      <g clipPath={`url(#${id}b)`}>
        <g clipPath={`url(#${id}f)`}>
          <g clipPath={`url(#${id}l)`}>
            <g className="r8-open">
              {[0, 72, 144, 216, 288].map((a) => (
                <g key={a} transform={`rotate(${a} 60 66)`}>
                  <path className="r8-petal" d="M60 66C24 56 24 4 48-8q6-2 12 7 6-9 12-7c24 12 24 64-12 74Z" />
                  <path className="r8-petal-vein" d="M60 30V9M52 33 45 17M68 33l7-16" />
                </g>
              ))}
            </g>
          </g>
        </g>
      </g>
    </g>
  )
}
const Charmed = () => (
  <g>
    <path className="muc-line" d="M33 68c3-11 18-11 21 0M66 68c3-11 18-11 21 0" />
    <path className="muc-line muc-line-thin" d="M34 64l-7-4M38 60l-4-6M86 64l7-4M82 60l4-6" />
  </g>
)

// ---------- 074 Thợ Rèn Ba Búa ----------

function Sledge() {
  return (
    <g>
      <path className="r8-haft" d="M105 118 112 42" />
      <g transform="rotate(5 112 35)">
        <rect className="r8-steel" x="87" y="19" width="50" height="33" rx="8" />
        <path className="r8-steel-line" d="M97 20v31M127 20v31" />
        <path className="cast-shine" d="M103 26h15" />
      </g>
    </g>
  )
}
const Lens = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g>
    <circle className="r8-lens" cx={x} cy={y} r={r} />
    <path className="cast-glint" d={`M${x - r * 0.6} ${y - r * 0.1}q1-${r * 0.5} ${r * 0.55}-${r * 0.6}`} />
  </g>
)
const Pushed = () => (
  <g>
    <path className="r8-strap" d="M29 45q31-17 62 0" />
    <Lens x={46} y={37} r={11} />
    <Lens x={74} y={37} r={11} />
  </g>
)
function Smith({ mood, free }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <Pushed />
        {/* The one thing kept of ten thousand. */}
        <g transform="rotate(16 108 86)">
          <path className="cast-silver" d="M105 76h6l-1 28h-4ZM108 52c7 0 11 6 11 14s-4 13-11 13-11-5-11-13 4-14 11-14Z" />
          <path className="cast-glint" d="M102 66q1-6 6-8" />
        </g>
        <path className="rig-red" d="M99 84q10-6 20 1l-3 9q-8-4-15 0Z" />
        <circle className="cast-ink" cx="108" cy="96" r="7" />
        <path className="cast-twinkles cast-sparks" d="M126 46q1.500 6 7 7-5.500 1-7 7-1.500-6-7-7 5.500-1 7-7Z" />
      </g>
    )
  }
  return (
    <g>
      {mood !== 'own' && <Pushed />}
      {free && (
        <g className={oneOf(mood, 'nag', 'angry', 'own') ? 'cast-tap' : 'cast-held'}>
          <Sledge />
          <Grip d="M93 96c6-3 11 0 15 6" />
        </g>
      )}
    </g>
  )
}
/** Hands busy: slung over the other shoulder. */
const Slung = ({ mood, free }: LookPart) => {
  // Laid down, it is something to sit on.
  if (mood === 'near') {
    return (
      <g>
        <path className="r8-haft" d="M84 122h50" />
        <rect className="r8-steel" x="6" y="110" width="88" height="28" rx="9" />
        <path className="r8-steel-line" d="M22 111v26M78 111v26" />
      </g>
    )
  }
  return free ? null : <g transform="translate(118 4) scale(-1 1) rotate(16 105 100)"><Sledge /></g>
}

/** Goggles down, peering hard, and the fire from below. */
const Welder = () => (
  <g>
    <path className="r8-strap" d="M24 63h10M86 63h10M57 61q3-3 6 0" />
    <Lens x={42} y={65} r={15.5} />
    <Lens x={78} y={65} r={15.5} />
    <path className="r8-weld" d="M33 68q9-10 18 0M69 68q9-10 18 0" />
  </g>
)
const Sparks = () => (
  <g>
    <g className="r8-ember-light"><ellipse cx="34" cy="83" rx="10" ry="6" /><ellipse cx="86" cy="83" rx="10" ry="6" /></g>
    <path className="rig-teeth" d="M49 88q11-4 23-2-1 9-11 9t-12-7Z" />
    <path className="rig-gums" d="M55 87v7M61 86v9M67 86v7" />
    <g className="r8-sparks"><path d="M14 108 2 92M24 114 18 94M8 120l-16-6M100 112l12-20M112 118l16-10M96 104l5-12" /></g>
    <g className="rig-gold cast-sparks"><circle cx="0" cy="82" r="3.500" /><circle cx="17" cy="84" r="2.500" /><circle cx="116" cy="82" r="3.500" /><circle cx="130" cy="96" r="2.500" /></g>
  </g>
)

// ---------- 075 Cừu Đếm Người ----------

type Puffs = readonly (readonly [number, number, number])[]
/** One cloud: every ball outlined, then filled again so only the outer line is left. */
const Cloud = ({ at }: { at: Puffs }) => (
  <g>
    {at.map(([x, y, r]) => <circle key={`${x},${y}`} className="r8-wool-edge" cx={x} cy={y} r={r} />)}
    {at.map(([x, y, r]) => <circle key={`${x},${y}`} className="r8-wool" cx={x} cy={y} r={r} />)}
  </g>
)
const FLEECE: Puffs = [[60, 10, 21], [36, 21, 19], [84, 21, 19], [18, 41, 18], [102, 41, 18], [11, 66, 17], [109, 66, 17], [19, 90, 17], [101, 90, 17], [36, 105, 14], [84, 105, 14], [60, 60, 46]]
const Fleece = () => <Cloud at={FLEECE} />
const CROWN: Puffs = [[60, 8, 12], [47, 17, 13], [73, 17, 13], [60, 27, 15], [38, 32, 11], [82, 32, 11], [31, 41, 8], [89, 41, 8]]
const CHEST: Puffs = [[29, 99, 9], [43, 106, 10], [60, 108, 11], [77, 106, 10], [91, 99, 9]]
function Wool({ mood }: LookPart) {
  return (
    <g>
      <Cloud at={CROWN} />
      <path className="r8-curl" d="M52 20q6-6 9 0t-3 6M70 27q6-3 6 3M40 30q5-4 7 1M58 8q4-3 6 1" />
      {mood !== 'back' && (
        <g transform="translate(0 7)">
          <path className="cast-ink" d="M29 55C16 53 3 60 0 75c12 6 25 0 33-13ZM91 55c13-2 26 5 29 20-12 6-25 0-33-13Z" />
          <path className="cast-pink" d="M24 60c-8 1-15 6-18 12 8 2 16-3 20-10ZM96 60c8 1 15 6 18 12-8 2-16-3-20-10Z" />
        </g>
      )}
      <Cloud at={CHEST} />
      <path className="r8-curl" d="M42 104q5-5 8 0M64 107q5-5 8 0M80 101q4-3 6 1" />
    </g>
  )
}

const Yawning = () => (
  <g>
    <path className="muc-line" d="M33 62q10 10 21 1M66 63q11 9 21-1" />
    <path className="muc-line muc-line-thin" d="M34 52q8-7 17-4M86 52q-8-7-17-4" />
    <path className="rig-sweat" d="M31 66c4 5 5 7 5 9a5 5 0 0 1-10 0c0-2 1-4 5-9Z" />
  </g>
)
/** Catching: whatever is near him is at it too, one after another. */
function Catching() {
  const at = [[-9, 110, 11, 'r8-catch'], [130, 26, 9, 'r8-catch r8-catch-2'], [128, 108, 7.5, 'r8-catch r8-catch-3']] as const
  return (
    <g>
      {at.map(([x, y, r, cls]) => (
        <g key={x + y} className={cls} style={{ transformOrigin: `${x}px ${y}px` }}>
          <circle className="cast-ink" cx={x} cy={y} r={r} />
          <path className="r8-tiny" d={`M${x - r * 0.65} ${y - r * 0.2}q${r * 0.25} ${r * 0.3} ${r * 0.5} 0M${x + r * 0.15} ${y - r * 0.2}q${r * 0.25} ${r * 0.3} ${r * 0.5} 0`} />
          <ellipse className="muc-mouth-open" cx={x} cy={y + r * 0.42} rx={r * 0.24} ry={r * 0.34} />
        </g>
      ))}
    </g>
  )
}
const Dozing = () => <g className="r8-zz"><path d="M113 24h9l-9 10h9M126 8h7l-7 7h7" /></g>

// ---------- 076 Hạt Mầm Nói Nhiều ----------

function Sprout({ mood }: LookPart) {
  const droop = oneOf(mood, 'sad', 'sleep', 'sleepy', 'near', 'bored')
  const perk = oneOf(mood, 'cheer', 'proud', 'scared', 'zoom')
  const turn = droop ? 24 : perk ? -12 : 0
  return (
    <g className={oneOf(mood, 'cheer', 'proud', 'own') ? 'r8-sprout r8-sprout-fast' : 'r8-sprout'}>
      <path className="r8-stem" d="M60 10C61 2 58-2 60-8" />
      <g transform={`rotate(${-turn} 60 -8)`}>
        <path className="r8-leaf" d="M60-8C51-28 24-30 13-14c13 12 34 17 47 6Z" />
        <path className="r8-rib" d="M55-10Q40-17 23-15" />
      </g>
      <g transform={`rotate(${turn} 60 -8)`}>
        <path className="r8-leaf" d="M60-8c6-22 30-30 46-18-9 16-28 25-46 18Z" />
        <path className="r8-rib" d="M65-11q14-10 30-13" />
      </g>
    </g>
  )
}

/** Just the eyes over the top of the soil, two hands on the edge. */
const Peeping = () => (
  <g className="muc-eyes">
    {[43, 77].map((cx) => (
      <g key={cx}>
        <circle className="cast-eyeball" cx={cx} cy="60" r="16.500" />
        <circle className="muc-dark" cx={cx} cy="57" r="11" />
        <circle className="muc-white" cx={cx + 3.5} cy="52.500" r="3.800" />
        <circle className="muc-white" cx={cx - 4} cy="60.500" r="1.800" />
      </g>
    ))}
  </g>
)
const Soil = () => (
  <g className="r8-rise">
    <path className="r8-soil" d="M-12 122C-8 98 6 90 16 86q12-12 24-7 10-9 21-3 12-7 22 3 13-4 22 7c12 4 23 14 27 36-24 14-116 14-144 0Z" />
    <path className="r8-clod" d="M14 106q5-5 11 0-5 6-11 0ZM88 112q6-6 13 0-6 6-13 0ZM52 120q4-4 9 0-4 4-9 0ZM70 96q4-4 8 0-4 4-8 0ZM34 92q3-3 6 0-3 3-6 0Z" />
    <g className="cast-ink"><circle cx="27" cy="83" r="8" /><circle cx="93" cy="83" r="8" /></g>
  </g>
)
/** What he cannot see from where he stands: how far down he has got. */
const Roots = ({ mood }: LookPart) => (mood === 'near' ? (
  <g className="r8-roots">
    <path d="M46 106C36 122 14 118-12 136M58 108c0 16-10 26-8 42M72 107c8 18 28 18 36 34M84 100c20 14 34 8 50 22M34 100C18 112 2 104-16 112" />
    <path className="r8-root-hair" d="M16 123l-4 16M38 118l-13 24M54 130l14 15M92 125l18 2M112 112l8-9M2 109l-6-12M106 139l-4 12" />
  </g>
) : null)

// ---------- 077 Thợ Mỏ Mắt Vàng ----------

function Helmet() {
  return (
    <g>
      <path className="r8-helmet" d="M23 43C20 9 39-8 60-8s40 17 37 51q-37-13-74 0Z" />
      <path className="r8-helmet-ridge" d="M60-8v12M39 0q-8 10-9 24M81 0q8 10 9 24" />
      <path className="r8-helmet r8-brim" d="M13 44q47-20 94 0l-3 8q-44-16-88 0Z" />
      <circle className="cast-silver" cx="60" cy="15" r="14" />
      <circle className="r8-light" cx="60" cy="15" r="9" />
      <path className="cast-glint" d="M54 13q1-5 6-6" />
    </g>
  )
}
const Pick = () => (
  <g>
    <path className="r8-haft" d="M15 114 4 36" />
    <path className="r8-steel" d="M-20 58C-14 30 14 20 40 36 24 33 14 35 8 40L2 41C-6 43-12 48-20 58Z" />
    <rect className="r8-steel" x="-2" y="28" width="13" height="16" rx="3" transform="rotate(-9 4 36)" />
  </g>
)
function Miner({ mood, free }: LookPart) {
  // Off his head and into his arms: the dearest thing he has.
  if (mood === 'near') {
    return (
      <g>
        <circle className="r8-glow" cx="60" cy="96" r="34" />
        <g transform="translate(60 108) scale(.64) translate(-60 -20)"><Helmet /></g>
        <g className="cast-ink"><circle cx="31" cy="112" r="7.500" /><circle cx="89" cy="112" r="7.500" /></g>
      </g>
    )
  }
  return (
    <g>
      {!oneOf(mood, 'sleep', 'back') && <path className="r8-beam" d="M60-15v-6M76-10l6-6M44-10l-6-6" />}
      <g className={oneOf(mood, 'dizzy', 'splat', 'scared') ? 'r8-askew' : undefined}><Helmet /></g>
      {free && (
        <g className={oneOf(mood, 'nag', 'angry', 'own', 'cheer') ? 'r8-dig' : undefined}>
          <Pick />
          <Grip d="M28 96c-6-3-11 0-15 6" />
        </g>
      )}
    </g>
  )
}
const Stowed = ({ mood, free }: LookPart) => (free || mood === 'near' ? null : <g transform="translate(120 0) scale(-1 1) rotate(-12 8 90)"><Pick /></g>)

/** Cash coins for pupils, turning. */
const Coins = () => (
  <g>
    {[42, 78].map((cx) => (
      <g key={cx}>
        <circle className="cast-eyeball" cx={cx} cy="64" r="16.500" />
        <g className="r8-coin" style={{ transformOrigin: `${cx}px 64px` }}>
          <circle className="r8-gold" cx={cx} cy="64" r="12" />
          <circle className="r8-gold-ring" cx={cx} cy="64" r="8.500" />
          <path className="cast-coin-hole" d={`M${cx - 4} 60h8v8h-8Z`} />
        </g>
      </g>
    ))}
  </g>
)
const Strike = () => (
  <g>
    <path className="muc-mouth-open" d="M46 83h28c0 11-6 17-14 17s-14-6-14-17Z" />
    <path className="rig-tongue" d="M52 96c3-6 13-6 16 0-4 4-12 4-16 0Z" />
    <path className="cast-twinkles cast-sparks" d="M14 56q1.500 7 8 8.500-6.500 1.500-8 8.500-1.500-7-8-8.500 6.500-1.500 8-8.500ZM108 60q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6Z" />
  </g>
)

// ---------- 078 Bộ Xương Khảo Cổ ----------

/** The knot-ended bone across his head. */
function Bone() {
  const ends = [[24, 3], [22, 16], [96, 3], [98, 16]] as const
  return (
    <g>
      {ends.map(([x, y]) => <circle key={`${x},${y}`} className="r8-bone-edge" cx={x} cy={y} r="8.500" />)}
      <rect className="r8-bone-edge" x="26" y="4" width="68" height="11" />
      {ends.map(([x, y]) => <circle key={`${x},${y}`} className="r8-bone" cx={x} cy={y} r="8.500" />)}
      <rect className="r8-bone" x="25" y="4" width="70" height="11" />
      <path className="cast-rule" d="M46 7h13" />
    </g>
  )
}
/** Chổi lông gà, for the dust of three thousand years. */
function Duster() {
  return (
    <g>
      <path className="r8-haft" d="M107 112 111 60" />
      <g className="cast-plume">
        <g className="r8-feather-2">{[-62, -32, 0, 32, 62].map((a) => <path key={a} d="M112 62c-9-8-11-24 0-36 11 12 9 28 0 36Z" transform={`rotate(${a} 112 60)`} />)}</g>
        <g className="r8-feather">{[-44, -15, 15, 44].map((a) => <path key={a} d="M112 62c-7-6-9-18 0-28 9 10 7 22 0 28Z" transform={`rotate(${a} 112 60)`} />)}</g>
        <rect className="rig-red" x="106" y="58" width="11" height="8" rx="3" />
      </g>
    </g>
  )
}
const Ribs = () => <path className="r8-ribs" d="M60 94v18M43 96q8 5 14 2M77 96q-8 5-14 2M44 104q7 5 13 2M76 104q-7 5-13 2M49 111q5 3 8 1M71 111q-5 3-8 1" />
const Stele = () => (
  <g>
    <path className="cast-silver" d="M-18 132V78c0-12 9-20 19-20s19 8 19 20v54Z" />
    <path className="cast-print" d="M-7 78h17M-4 90h10M-7 100h6M-2 112h12" />
    <path className="cast-hair" d="m10 64-4 9 5 6" />
  </g>
)
const Skeleton = ({ mood, free }: LookPart) => (
  <g>
    {mood !== 'back' && <Ribs />}
    <g transform={oneOf(mood, 'near', 'sleep', 'sleepy', 'dizzy') ? 'rotate(17 60 10)' : 'rotate(-9 60 10)'}><Bone /></g>
    {mood === 'near' ? (
      // Resting across his lap.
      <g>
        <g transform="translate(62 108) rotate(84) scale(.82) translate(-111 -68)"><Duster /></g>
        <g className="cast-ink"><circle cx="40" cy="106" r="7" /><circle cx="76" cy="108" r="7" /></g>
      </g>
    ) : (
      free && (
        <g className={oneOf(mood, 'nag', 'angry', 'own') ? 'cast-tap' : 'cast-held'}>
          <Duster />
          <Grip d="M93 96c6-3 11 0 15 6" />
        </g>
      )
    )}
  </g>
)
function Dusty({ mood, free }: LookPart) {
  if (mood === 'near') return <Stele />
  return free ? null : <g transform="translate(118 0) scale(-1 1) rotate(14 108 90)"><Duster /></g>
}

/** Laughing so hard the jaw drops off; picked up, clicked back, carry on. */
const Jawless = () => (
  <g>
    <path className="rig-teeth" d="M43 78q17 5 34 0l-1 8q-16 5-32 0Z" />
    <path className="rig-gums" d="M51 81v7M60 82v8M69 81v7" />
    <path className="muc-mouth-open" d="M46 88q14 5 28 0-2 8-14 8t-14-8Z" />
    <g className="r8-jaw">
      <path className="r8-bone-jaw" d="M39 93c2 2 3 4 7 5q14 4 28 0c4-1 5-3 7-5 3 11-7 21-21 21s-24-10-21-21Z" />
      <path className="rig-gums" d="M49 99v6M57 101v6M63 101v6M71 99v6" />
    </g>
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  71: {
    id: 71,
    slot: 'neck',
    tweak: { lid: 0.12, slant: -1, gaze: [0.95, -0.15], tempo: 1.6 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', motion: 'r8-blow', Eyes: Blown, Extra: Flapping },
    near: { eyes: 'closed', mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Back: Cloak,
    Item: Collar,
  },
  72: {
    id: 72,
    slot: 'head',
    tweak: { slant: 2.500, gaze: [0.75, -0.15], tempo: 2 },
    mouths: { smile: 'grin', grin: 'open' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[-6, -12], [-6, 12]], blush: 'none', Eyes: Squeeze, Extra: Neigh, lift: -2 },
    // A horse only lies down where it feels safe.
    near: { eyes: 'soft', mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Item: Forelock,
    Skin: Mane,
  },
  73: {
    id: 73,
    slot: 'neck',
    tweak: { slant: -2, gaze: [-0.45, -0.25], tempo: 1.05 },
    brows: [[-2, -5], [-2, 5]],
    face: { eyes: 'none', mouth: 'open', arms: [CHEEK_L, CHEEK_R], front: 'both', blush: 'big', Eyes: Charmed, Extra: Petals },
    near: { eyes: 'soft', mouth: 'smile', arms: [DOWN_L, LIFT_R] },
    Item: Garland,
  },
  74: {
    id: 74,
    slot: 'hand',
    tweak: { lid: 0.18, slant: 2.500, gaze: [0, 0.3], tempo: 0.95 },
    brows: [[2, 9], [2, -9]],
    mouths: { grin: 'smile', open: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[1, 15], [1, -15]], blush: 'none', Eyes: Welder, Extra: Sparks },
    near: { eyes: 'open', lid: 0.4, slant: -2, gaze: [1, 0.3], mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Back: Slung,
    Item: Smith,
  },
  75: {
    id: 75,
    // Wool up to the top: a hat would only peek out from behind it.
    slot: 'head',
    tweak: { lid: 0.4, slant: -3.500, gaze: [-0.2, 0.3], tempo: 0.55 },
    mouths: { grin: 'smile' },
    face: { eyes: 'none', mouth: 'yawn', arms: [DOWN_L, UP_R], Eyes: Yawning, Extra: Catching },
    near: { eyes: 'closed', mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big', Extra: Dozing },
    Skin: Fleece,
    Item: Wool,
  },
  76: {
    id: 76,
    slot: 'head',
    tweak: { slant: -2.500, gaze: [0, -0.7], tempo: 1.5 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Eyes: Peeping, Extra: Soil },
    near: { eyes: 'happy', mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Back: Roots,
    Item: Sprout,
  },
  77: {
    id: 77,
    slot: 'head',
    tweak: { lid: 0.08, slant: 1.500, gaze: [0.6, 0.55], tempo: 1.2 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'big', Eyes: Coins, Extra: Strike },
    near: { eyes: 'open', lid: 0.36, slant: -3, gaze: [0, 0.9], mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Back: Stowed,
    Item: Miner,
  },
  78: {
    id: 78,
    slot: 'head',
    handsFull: true,
    tweak: { lid: 0.16, slant: -1.500, gaze: [-0.6, 0.35], tempo: 0.7 },
    mouths: { smile: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], Eyes: Charmed, Extra: Jawless },
    near: { eyes: 'closed', mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Back: Dusty,
    Item: Skeleton,
  },
}
