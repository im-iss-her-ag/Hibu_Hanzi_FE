// Realm 6, Xưởng Truyện: the stock types of comics, each its own squid. Hair, a scarf, a ball, a cat's ears, a wand,
// headphones, a stage jacket, a hood and a magnifying glass.
import type { LookPart } from '../types'
import { DOWN_L, DOWN_R, UP_L, type Arm } from '../../shape'
import { FIST_L, FIST_R, FOLD_L, HIP_L, HIP_R, HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import { Grip, inWind, oneOf } from './kit'
import './r6.css'

const HOLDING = { arms: [HOLD_L, HOLD_R], front: 'both' } as const

// ---------- 051 Thiếu Niên Nhiệt Huyết ----------

/** Three thick tufts, flung up. They droop when he does, and once he is at ease. */
const droops = (mood: LookPart['mood']) => oneOf(mood, 'near', 'sad', 'sleep', 'sleepy', 'bored')
const SPIKES = ['M31 37C27 16 15 3-9-3c20-10 46-4 58 17Z', 'M42 19C40-1 49-15 70-22c-8 13-4 22 8 34Z', 'M66 14C78-3 96-12 119-9c-17 8-24 22-28 40Z']
const FLOPS = ['M33 35C18 22 1 27-7 52c-2-35 24-48 51-33Z', 'M43 18C47-4 68-14 87-6c-13 2-17 10-13 21Z', 'M68 14c24-6 44 8 46 39-10-18-18-22-28-18Z']
function Spikes({ mood }: LookPart) {
  return (
    <g className={inWind(mood) || oneOf(mood, 'own', 'cheer', 'charge') ? 'r6-blown' : undefined}>
      {(droops(mood) ? FLOPS : SPIKES).map((d) => <path key={d} d={d} />)}
    </g>
  )
}
/** The light that runs along each tuft, and the plaster from the last match. */
function Shine({ mood }: LookPart) {
  return (
    <g>
      <path className="cast-streak" d={droops(mood) ? 'M28 20C14 20 4 28 1 39M56 4c6-5 13-7 19-6M84 18c10 0 18 8 21 18' : 'M33 16C24 6 13 0 4-2M50 3c2-9 7-13 13-17M84 7c7-8 16-12 26-13'} />
      {mood !== 'back' && (
        <g transform="rotate(-24 91 90)">
          <rect className="r6-plaster" x="80" y="85" width="22" height="10" rx="5" />
          <path className="r6-gauze" d="M88 88h6m-6 4h6" />
        </g>
      )}
    </g>
  )
}

const flame = (x: number) => `M${x} 51c3 6 11 9 11 18a11 10 0 0 1-22 0c0-4 2-6 4-9 0 4 2 5 4 5-1-5 0-9 3-14Z`
/** The pupils have caught fire. */
const Blaze = () => (
  <g>
    {[43, 77].map((cx) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="65" r="16" />
        <g className="r6-burn">
          <path className="rig-red" d={flame(cx)} />
          <path className="rig-gold" d={`M${cx} 63c2 4 6 5 6 10a6 5 0 0 1-12 0c0-4 4-5 6-10Z`} />
        </g>
      </g>
    ))}
    <path className="muc-line r5-thick" d="M28 41l27 9M92 41l-27 9" />
    <path className="muc-mouth-open" d="M42 83q18 6 36 0c0 11-8 19-18 19s-18-8-18-19Z" />
    <path className="rig-teeth" d="M45 85q15 4 30 0l-2 5q-13 3-26 0Z" />
  </g>
)

// ---------- 052 Nàng Lạnh Lùng ----------

/** How far the wool sits below her nose: up to it when she is being cool, down when a mouth is needed. */
const slack = (mood: LookPart['mood']) => (mood === 'near' ? 19 : oneOf(mood, 'idle', 'own', 'think', 'bored', 'pout', 'sleepy', 'sleep', 'scorn', 'nag', 'back') ? 5 : 13)

function Scarf({ mood }: LookPart) {
  return (
    <g transform={`translate(60 ${slack(mood)}) scale(1.08 1) translate(-60 0)`}>
      <g className={inWind(mood) ? 'cast-whip' : 'r6-tail'}>
        <path className="r6-wool-2" d="M86 96c13 0 19 8 29 5l19-12 3 23-17 8c-14 5-25 0-34-7Z" />
        <path className="r6-stripe" d="m114 102 4 18M124 96l4 20M137 93l6-3M138 101l7 0M139 108l6 3" />
      </g>
      <path className="r6-wool" d="M18 86c14 2 24-8 42-8s28 10 42 8c10 6 10 18 0 23-13 6-27 9-42 9s-29-3-42-9c-10-5-10-17 0-23Z" />
      <path className="r6-stripe" d="M15 96q45 17 90 0M26 108q34 9 68 0" />
    </g>
  )
}
/** Scarf down, something warm held out that she "had left over". */
const Cup = () => (
  <g transform="translate(0 9)">
    <path className="rig-steam" d="M54 89c-3-4 3-6 0-10M66 89c-3-4 3-6 0-10" />
    <path className="cast-paper" d="M47 94h26l-3 25c-2 4-18 4-20 0Z" />
    <path className="r6-wool-line" d="M49 103h22" />
    <Grip d="M37 101c4 11 12 14 22 10" />
  </g>
)
const Wool = (p: LookPart) => (
  <g>
    <Scarf {...p} />
    {p.mood === 'near' && <Cup />}
  </g>
)

/** Head turned right away: one shut eye at the edge of the face, and one burning cheek. */
const Turned = () => (
  <g>
    <path className="muc-line r5-thick" d="M27 64q10 9 21 1" />
    <path className="muc-line muc-line-thin" d="m29 69-6 5M37 72l-2 6M26 49q10-6 24 1" />
    <ellipse className="muc-cheek" cx="38" cy="78" rx="15" ry="8" />
    <path className="r6-hatch" d="m30 81 5-7M38 82l5-8M46 81l4-6" />
    <path className="r6-huff" d="M97 60q9-2 12 5M99 70q7 0 9 5" />
  </g>
)

// ---------- 053 Át Chủ Bài ----------

/** The ball, spinning; centred on 0,0. */
const Ball = () => (
  <g>
    <circle className="r6-ball" r="19" />
    <g className="r6-spin">
      <path className="r6-seam" d="M-19 0h38M0-19v38M-13-14c8 8 8 20 0 28M13-14c-8 8-8 20 0 28" />
    </g>
  </g>
)
const Whirl = () => <path className="r6-whirl" d="M-25-8c-3 8-2 15 2 20M25 8c3-8 2-15-2-20" />

function Hoops({ mood, free }: LookPart) {
  // Last one out of the gym: the ball in his lap and a towel round his neck.
  if (mood === 'near') {
    return (
      <g>
        <path className="cast-paper" d="M28 87q32 18 64 0l6 8-7 26-13-3 5-17q-23 9-46 0l5 17-13 3-7-26Z" />
        <path className="rig-red-line" d="m26 112 13-3M94 112l-13-3" />
        <g transform="translate(60 109)"><Ball /></g>
        <Grip d="M33 101c0 12 6 18 16 18" />
        <Grip d="M87 101c0 12-6 18-16 18" />
      </g>
    )
  }
  // Asleep, the ball is allowed to stop.
  if (mood === 'sleep') return <g transform="translate(114 108) scale(.85)"><Ball /></g>
  if (!free || mood === 'back') return <g transform="translate(60 -6)"><g className="r6-bounce"><Ball /></g></g>
  return (
    <g>
      <Grip d="M91 82c17-2 25-16 24-34" />
      <g transform="translate(116 27)">
        <g className={inWind(mood) || oneOf(mood, 'cheer', 'own') ? 'r6-bounce' : undefined}><Ball /></g>
        <Whirl />
      </g>
    </g>
  )
}

/** Biting the lip, both eyes on the ball, the last three seconds running. */
const Clutch = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="65" r="14" />
        <circle className="muc-dark" cx={cx + 6} cy="58" r="7" />
        <circle className="muc-white" cx={cx + 8} cy="56" r="2.400" />
      </g>
    ))}
    <path className="muc-line r5-thick" d="m30 44 24 8M90 40 66 50" />
    <path className="muc-line muc-line-thin" d="M46 85q7 7 14 1t14-1" />
    <path className="rig-teeth" d="M50 85h9v7h-9ZM61 85h9v7h-9Z" />
    <path className="rig-sweat" d="M22 52c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13Z" />
    <g className="r6-count">
      <text x="6" y="14">3</text>
      <text x="6" y="14">2</text>
      <text x="6" y="14">1</text>
    </g>
  </g>
)

// ---------- 054 Mèo Không Phải Mực ----------

/** Ears flat when he is frightened or sorry for himself. */
const flat = (p: LookPart) => oneOf(p.mood, 'scared', 'sad', 'splat', 'oops', 'angry')
const turn = (p: LookPart, deg: number, x: number) => (flat(p) ? `rotate(${deg} ${x} 26)` : undefined)

/** Ears and tail are him, so they take the ink. Curled up, the tail comes round the front instead (see Ears). */
function Skin(p: LookPart) {
  return (
    <g>
      {p.mood !== 'near' && <path className={`muc-limb ${oneOf(p.mood, 'scared', 'angry') ? 'cast-puffed' : 'cast-tail'}`} d={oneOf(p.mood, 'scared', 'angry') ? 'M88 98c22 8 38-8 38-34 0-9-2-14-6-18' : 'M86 101c18 10 38 4 38-14 0-13-12-18-8-31 3-9 11-9 15-3'} />}
      <g transform={turn(p, -48, 40)}><path d="M28 40C23 22 18 3 21-9c1-5 6-6 10-3C41-4 52 6 58 15Z" /></g>
      <g transform={turn(p, 48, 80)}><path d="M92 40c5-18 10-37 7-49-1-5-6-6-10-3C79-4 68 6 62 15Z" /></g>
    </g>
  )
}
/** Pink inside the ears, and whiskers past both cheeks. */
const Ears = (p: LookPart) => (
  <g>
    <g transform={turn(p, -48, 40)}><path className="cast-pink" d="M31 21 27-3l19 16Z" /></g>
    <g transform={turn(p, 48, 80)}><path className="cast-pink" d="M89 21l4-24-19 16Z" /></g>
    {p.mood !== 'back' && <path className="cast-whisker" d="M25 76 3 71M25 84 4 88M95 76l22-5M95 84l21 4" />}
    {p.mood === 'near' && (
      // A loaf: paws folded under, tail all the way round.
      <g>
        <path className="r6-curl" d="M97 92c18 6 16 26-4 28-22 3-42 3-62-4" />
        <path className="r6-paw" d="M44 106q0-8 7-8t7 8M62 106q0-8 7-8t7 8" />
      </g>
    )}
  </g>
)

/** Amber, narrowed, the pupil a thread. */
const Slits = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <path className="rig-gold" d={`M${cx - 15} 66q15-17 30 0q-15 12-30 0Z`} />
        <ellipse className="muc-dark" cx={cx} cy="64.500" rx="2" ry="7.500" />
        <path className="rig-lid" d={`M${cx - 15} 64q15-13 30 0`} />
      </g>
    ))}
  </g>
)

// ---------- 055 Chiến Binh Biến Hình ----------

/** A wand ending in a brush, with a pair of little wings: nothing else looks like it in the dark. */
const Wand = () => (
  <g className="r6-wand">
    <path className="r6-rod" d="M14 66-1 28" />
    <path className="r6-wing" d="M1 28c-9 6-19 4-23-6 5 1 8 0 9-3-5 0-9-4-9-10 8 7 18 4 23 12ZM4 26c2-11 10-18 21-16-4 3-5 6-3 9-4-1-9 1-10 5 4 0 7 1 8 4-7 4-13 2-16-2Z" />
    <circle className="rig-gold" cx="1" cy="27" r="7.500" />
    <path className="r6-tip" d="M-4 24C-18 12-13-3-12-16 1-7 12 6 8 20 6 24 0 27-4 24Z" />
    <Grip d="M28 82C14 80 5 72 7 57" />
  </g>
)

/** Out of costume: a towel wound round wet hair and the toothbrush that did duty as a wand. */
const Bath = () => (
  <g>
    <path className="r6-towel" d="M28 39C20 18 34 1 60 1s40 17 32 38c-20-11-44-11-64 0Z" />
    <path className="r6-towel" d="M50 5C45-12 62-24 80-19c16 5 20 24 6 30-9 3-15-5-8-10-3-9-18-8-16 3Z" />
    <path className="r6-terry" d="M33 24c17-9 37-9 54 0M37 13c14-7 32-7 46 0M56-9c9-8 24-6 30 3" />
    <g transform="rotate(32 98 90)">
      <rect className="r6-brush" x="93" y="58" width="10" height="60" rx="5" />
      <rect className="rig-red" x="93" y="84" width="10" height="9" />
      <path className="r6-bristle" d="M104 61h10m-10 6h10m-10 6h10" />
    </g>
    <Grip d="M88 92c6 9 11 9 15 3" />
    <g className="r6-suds"><circle cx="13" cy="60" r="7" /><circle cx="5" cy="43" r="4.500" /><circle cx="112" cy="38" r="5.500" /></g>
  </g>
)
const Magic = (p: LookPart) => (p.mood === 'near' ? <Bath /> : <Wand />)

const star = (x: number, y: number, r: number) => `M${x} ${y - r}l${r * 0.3} ${r * 0.66} ${r * 0.72} ${r * 0.08}-${r * 0.54} ${r * 0.5} ${r * 0.14} ${r * 0.72}-${r * 0.62}-${r * 0.36}-${r * 0.62} ${r * 0.36} ${r * 0.14}-${r * 0.72}-${r * 0.54}-${r * 0.5} ${r * 0.72}-${r * 0.08}Z`
/** A wink that throws off a star. */
const Wink = () => (
  <g>
    <circle className="muc-white" cx="43" cy="65" r="15" />
    <circle className="muc-dark" cx="43" cy="65" r="11" />
    <path className="muc-white" d="M46 55q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7Z" />
    <circle className="muc-white" cx="39" cy="70" r="2" />
    <path className="muc-line r5-thick" d="M63 67q13-13 27-2M90 65l8-5M88 71l9 0" />
    <path className="muc-line muc-line-thin" d="M31 45q11-8 24-2M66 48q12-5 24 3" />
    <path className="muc-mouth-open" d="M46 81q14 6 30-3c0 11-7 17-15 17s-14-6-15-14Z" />
    <g className="r6-shoot">
      <path className="cast-star" d={star(105, 41, 15)} />
    </g>
  </g>
)

// ---------- 056 Game Thủ Ván Cuối ----------

const Cup56 = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <rect className="r6-cup" x="-13" y="44" width="26" height="42" rx="11" />
    <rect className="r6-glow" x="-6" y="53" width="12" height="24" rx="6" />
  </g>
)
/** Big ones, over the fins; near, they come off his ears and hang round his neck: he is listening. */
function Phones({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <path className="r6-band" d="M24 92q36 34 72 0" />
        <g transform="translate(18 90) rotate(-28) translate(-14 -65) scale(.82)"><Cup56 x={17} /></g>
        <g transform="translate(102 90) rotate(28) translate(-14 -65) scale(.82)"><Cup56 x={17} /></g>
      </g>
    )
  }
  return (
    <g>
      <path className="r6-band" d="M13 50C10 6 33-15 60-15s50 21 47 65" />
      <Cup56 x={13} />
      <Cup56 x={107} />
      {mood !== 'back' && (
        <>
          <path className="r6-boom" d="M10 83c2 14 12 18 27 16" />
          <rect className="r6-cup" x="34" y="94" width="13" height="10" rx="5" />
        </>
      )}
      {mood === 'own' && (
        <g className="r6-mash">
          <path className="r6-pad" d="M45 96h30c11 0 17 22 9 25-6 2-9-8-14-8H50c-5 0-8 10-14 8-8-3-2-25 9-25Z" />
          <path className="r6-cross" d="M46 101v10m-5-5h10" />
          <circle className="rig-red" cx="75" cy="103" r="3.200" />
          <circle className="rig-gold" cx="68" cy="108" r="3.200" />
          <Grip d="M29 90c1 10 6 15 14 16" />
          <Grip d="M91 90c-1 10-6 15-14 16" />
        </g>
      )}
    </g>
  )
}

/** Two lit screens, one in each eye. */
const Screens = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="65" r="14" />
        <circle className="muc-dark" cx={cx} cy="65" r="12" />
        <g className="r6-screen">
          <rect className="r6-pixel" x={cx - 7} y="59" width="14" height="11" rx="1.500" />
          <path className="r6-scan" d={`M${cx - 5} 63h7M${cx - 5} 66.500h10`} />
        </g>
      </g>
    ))}
    <path className="muc-line muc-line-thin" d="m30 45 24 4M90 45l-24 4M52 84h15" />
    <path className="rig-tongue" d="M62 85h9c0 5-2 8-5 8s-4-3-4-8Z" />
  </g>
)

// ---------- 057 Thần Tượng Một Fan ----------

/** A stick of light. `.r6-wave` is the arm that swings it. */
const Stick = () => (
  <g className="r6-wave">
    <Grip d="M93 92c12-3 17-14 18-24" />
    <path className="r6-handle" d="m109 74 3-12" />
    <path className="r6-light" d="m114 56 8-40" />
    <path className="r6-rays" d="M129 12l7-5M131 24l9 0M113 9l-5-7" />
  </g>
)
const Epaulette = ({ flip }: { flip?: boolean }) => (
  <g transform={flip ? 'translate(120 0) scale(-1 1)' : undefined}>
    <path className="r6-glam" d="M36 85C22 76 6 78-7 94c14-2 26 0 36 8 5-3 9-9 7-17Z" />
    <path className="r6-fringe" d="m-4 95-4 13M5 95l-3 15M14 97l-1 15M23 100v14" />
    <path className="rig-gold-line" d="M-7 94c14-2 26 0 36 8" />
  </g>
)
/** Stage jacket: all shoulders, fringe and sequins. Near, it has slid off and she holds one old ticket. */
function Stage({ mood, free }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <g transform="translate(-3 20)"><Epaulette /></g>
        <g transform="translate(3 20)"><Epaulette flip /></g>
        <g transform="rotate(-7 60 104)">
          <path className="cast-paper" d="M39 93h42v8a6 6 0 0 0 0 11v8H39v-8a6 6 0 0 0 0-11Z" />
          <path className="r6-perf" d="M70 95v23" />
          <text className="r6-seat" x="54" y="108">1</text>
        </g>
        <Grip d="M29 93c-2 12 3 17 12 16" />
        <Grip d="M91 93c2 12-3 17-12 16" />
      </g>
    )
  }
  return (
    <g>
      <path className="r6-glam" d="M36 87c2 11 7 19 17 26l-9 7c-11-8-17-18-18-31ZM84 87c-2 11-7 19-17 26l9 7c11-8 17-18 18-31Z" />
      <Epaulette />
      <Epaulette flip />
      <g className="cast-sparks">
        <path className="muc-white" d="M21 85q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6ZM99 85q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6ZM42 103q1 3 4 4-3 1-4 4-1-3-4-4 3-1 4-4Z" />
      </g>
      {free && !oneOf(mood, 'back', 'sleep', 'yawn') && <Stick />}
    </g>
  )
}

const heart = (x: number) => `M${x} 78c-13-8-18-15-17-22 1-9 13-11 17-2 4-9 16-7 17 2 1 7-4 14-17 22Z`
/** Two hearts, taking turns. */
const Hearts = () => (
  <g>
    {[43, 77].map((cx, i) => (
      <g key={cx} className={i ? 'r6-beat r6-late' : 'r6-beat'} style={{ transformOrigin: `${cx}px 66px` }}>
        <path className="r6-heart" d={heart(cx)} />
        <circle className="muc-white" cx={cx - 7} cy="57" r="3.500" />
      </g>
    ))}
    <path className="muc-mouth-open" d="M48 82h24c0 9-5 14-12 14s-12-5-12-14Z" />
  </g>
)

// ---------- 058 Nhẫn Giả Lộ Liễu ----------

const HOOD = 'M60-2c10 0 14 8 21 19 14 21 24 36 24 55 0 26-20 39-45 39S15 98 15 72c0-19 10-34 24-55C46 6 50-2 60-2Z'
/** The window for the eyes: it gapes whenever he gets excited. */
const slit = (low: boolean) => (low ? 'M42 44h36c22 0 22 54-6 54H48c-28 0-28-54-6-54Z' : 'M42 46h36c21 0 21 34 0 34H42c-21 0-21-34 0-34Z')

function Hood({ mood }: LookPart) {
  const tails = (
    <g className={inWind(mood) || oneOf(mood, 'cheer') ? 'cast-whip' : 'r6-knot'}>
      <path className="r6-cloth" d="M93 42c15-13 31-16 49-10l-10 7 8 9c-17-5-29-1-42 9Z" />
      <path className="r6-cloth" d="M97 50c16 2 29 11 37 27l-12-3 1 13c-9-14-20-21-32-24Z" />
    </g>
  )
  // Telling you something: the hood is pushed back and lies round his neck.
  if (mood === 'near') {
    return (
      <g>
        <g transform="translate(0 46)">{tails}</g>
        <path className="r6-cloth" d="M20 84q40 24 80 0c6 8 7 18 0 25-12 9-26 12-40 12s-28-3-40-12c-7-7-6-17 0-25Z" />
        <path className="r6-seam-line" d="M24 98q36 17 72 0" />
      </g>
    )
  }
  return (
    <g>
      {tails}
      <path className="r6-cloth" fillRule="evenodd" d={mood === 'back' ? HOOD : HOOD + slit(!oneOf(mood, 'idle', 'own', 'think', 'bored', 'scorn', 'sleep', 'sleepy', 'pout', 'sad', 'angry', 'nag', 'proud'))} />
      <path className="r6-seam-line" d="M33 36c16-8 38-8 54 0" />
      <circle className="r6-cloth" cx="98" cy="46" r="8" />
      {/* Camouflage. */}
      <g className="r6-twig">
        <path className="r6-stem" d="M2 106C4 88 8 74 16 62" />
        <path className="r6-leaf" d="M16 62c-2-12 4-21 15-22 2 12-4 21-15 22ZM9 77C-3 77-10 70-10 59c12 0 20 6 19 18ZM5 92c9-9 19-9 25-2-7 9-17 9-25 2Z" />
        <Grip d="M30 95c-10 8-20 8-27-1" />
      </g>
    </g>
  )
}

/** Nothing shows but the eyes, and the eyes are extremely pleased with themselves. */
const Sure = () => (
  <g>
    <path className="muc-white" d="M28 62q14-11 29 4-7 12-20 9-8-3-9-13ZM92 62q-14-11-29 4 7 12 20 9 8-3 9-13Z" />
    <circle className="muc-dark" cx="44" cy="67" r="7" />
    <circle className="muc-dark" cx="76" cy="67" r="7" />
    <circle className="muc-white" cx="47" cy="64" r="2.500" />
    <circle className="muc-white" cx="79" cy="64" r="2.500" />
    <path className="rig-lid r5-thick" d="M26 63q15-9 32 3M94 57q-15-4-31 9" />
    <path className="rig-gold cast-sparks" d="M93 68q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8Z" />
  </g>
)
/** A tentacle beside the mouth: psst. */
const PSST: Arm = ['M91 84c6 12-4 16-14 6', 77, 89]

// ---------- 059 Thám Tử Bộ Thủ (in the story only) ----------

/** The glass, over one eye, which it makes enormous. */
function Glass({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        {/* The case of the missing cake. */}
        <g transform="rotate(8 60 108)">
          <path className="cast-paper" d="m40 118 2-18c12-9 28-9 38-1l1 19Z" />
          <path className="rig-red-line" d="M42 109q19 5 39 0" />
          <circle className="rig-red" cx="63" cy="94" r="5.500" />
        </g>
        <path className="rig-cream cast-bun-edge" d="M72 87a3.500 3.500 0 1 0 1 0ZM46 90a2.600 2.600 0 1 0 1 0Z" />
        <Grip d="M31 98c0 12 6 18 16 16" />
        <Grip d="M89 98c0 12-6 18-14 17" />
        <g transform="translate(112 112) rotate(64)">
          <path className="r6-handle" d="M0 16v18" />
          <circle className="r6-rim" r="15" />
        </g>
      </g>
    )
  }
  const shut = oneOf(mood, 'happy', 'cheer', 'shy', 'proud', 'munch', 'sleep', 'yawn', 'pout', 'sip', 'charge')
  return (
    <g>
      <path className="r6-handle" d="m110 82 20 34" />
      <circle className="r6-lens" cx="93" cy="62" r="27" />
      {mood === 'back' ? null : shut ? (
        <path className="muc-line r5-thick" d="M75 68q17-19 34 0" />
      ) : (
        <g className={mood === 'own' ? undefined : 'muc-eyes'}>
          <circle className="muc-white" cx="93" cy="62" r="20" />
          <circle className="muc-dark" cx="93" cy="62" r="13" />
          <circle className="muc-white" cx="99" cy="55" r="5" />
        </g>
      )}
      <circle className="r6-rim" cx="93" cy="62" r="27" />
      <path className="cast-shine" d="M74 51c3-7 8-11 15-13" />
      <Grip d="M93 97c10 9 20 12 31 8" />
    </g>
  )
}

/** The lights are out and one eye has found something. */
const Glint = () => (
  <g>
    <path className="r6-dark" d="M24 50c20-14 52-14 72 0l5 20c-18 16-64 16-82 0Z" />
    <path className="muc-line" d="m31 63 24 7" />
    <path className="muc-line muc-line-thin" d="M50 88q12 4 22-7" />
    <path className="rig-gold r6-ping" d="M100 36q2 13 15 15-13 2-15 15-2-13-15-15 13-2 15-15Z" />
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  51: {
    id: 51,
    slot: 'head',
    tweak: { lid: 0.08, slant: 5, gaze: [0.2, -0.5], tempo: 1.7 },
    brows: [[0, 11], [0, -11]],
    mouths: { smile: 'grin', grin: 'open' },
    face: { eyes: 'none', mouth: 'none', arms: [FIST_L, FIST_R], blush: 'big', Eyes: Blaze, motion: 'r6-fired' },
    near: { eyes: 'happy', mouth: 'grin', arms: [DOWN_L, DOWN_R], brows: [[-3, -6], [-3, 6]] },
    Item: Shine,
    Skin: Spikes,
  },
  52: {
    id: 52,
    slot: 'neck',
    tweak: { lid: 0.34, slant: 1.500, gaze: [-0.85, 0.15], tempo: 0.8 },
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, HIP_R], blush: 'none', Eyes: Turned, lift: -6 },
    near: { eyes: 'soft', brows: [[-2, -8], [-2, 8]], mouth: 'smile', ...HOLDING },
    Item: Wool,
  },
  53: {
    id: 53,
    slot: 'hand',
    tweak: { lid: 0.16, slant: 3, gaze: [0.7, -0.6], tempo: 1.4 },
    brows: [[1, 6], [-2, -9]],
    face: { eyes: 'none', mouth: 'none', arms: [FOLD_L, DOWN_R], front: 'both', blush: 'none', Eyes: Clutch },
    near: { eyes: 'closed', mouth: 'smile', ...HOLDING, blush: 'big' },
    Item: Hoops,
  },
  54: {
    id: 54,
    slot: 'head',
    tweak: { lid: 0.24, slant: 3, gaze: [-0.55, 0.15], tempo: 0.9 },
    mouths: { smile: 'cat', grin: 'cat' },
    face: { eyes: 'none', mouth: 'cat', arms: [DOWN_L, DOWN_R], Eyes: Slits },
    // No arms to speak of: they are under him.
    near: { eyes: 'closed', mouth: 'cat', arms: [['M44 96h1', 46, 96], ['M76 96h-1', 74, 96]], blush: 'big', lift: 3 },
    Item: Ears,
    Skin,
  },
  55: {
    id: 55,
    slot: 'hand',
    tweak: { slant: 2, gaze: [-0.3, -0.6], tempo: 1.25 },
    brows: [[-2, 5], [-2, -5]],
    face: { eyes: 'none', mouth: 'none', arms: [UP_L, ['M91 84c14-4 18-18 11-30', 101, 53]], blush: 'big', Eyes: Wink },
    near: { eyes: 'closed', brows: [[-3, -6], [-3, 6]], mouth: 'o', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Magic,
  },
  56: {
    id: 56,
    slot: 'head',
    handsFull: true,
    tweak: { lid: 0.22, gaze: [0, 0.85], tempo: 1.6 },
    mouths: { grin: 'smirk' },
    face: { eyes: 'none', mouth: 'none', arms: [HOLD_L, HOLD_R], front: 'both', Eyes: Screens },
    near: { eyes: 'open', lid: 0.14, gaze: [0, 0], brows: [[-3, -7], [-3, 7]], mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Phones,
  },
  57: {
    id: 57,
    slot: 'hand',
    tweak: { slant: -2, gaze: [0, -0.15], tempo: 1.3 },
    mouths: { smile: 'grin', grin: 'open' },
    face: { eyes: 'none', mouth: 'none', arms: [UP_L, DOWN_R], blush: 'big', Eyes: Hearts },
    near: { eyes: 'open', lid: 0.2, slant: -3, gaze: [0, -0.1], brows: [[-1, -9], [-1, 9]], mouth: 'smile', ...HOLDING },
    Item: Stage,
  },
  58: {
    id: 58,
    slot: 'head',
    tweak: { lid: 0.2, slant: 2, gaze: [0.9, 0.1], tempo: 1.15 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Eyes: Sure },
    near: { eyes: 'happy', brows: [[-3, -6], [-3, 6]], mouth: 'o', arms: [DOWN_L, PSST], front: 'right', blush: 'big' },
    Item: Hood,
    underHeld: true,
  },
  59: {
    id: 59,
    slot: 'eyes',
    handsFull: true,
    tweak: { lid: 0.24, slant: 2, gaze: [0.6, 0.3], tempo: 0.85 },
    brows: [[2, 8], [-4, -8]],
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, DOWN_R], blush: 'none', Eyes: Glint },
    near: { eyes: 'happy', mouth: 'chew', ...HOLDING, blush: 'big' },
    Item: Glass,
  },
}
