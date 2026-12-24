// Realm 9, Trời. 81 rays all round, 82 a crescent to sit in, 83 boots and a raincoat far too big, 84 a plug on a lightning cord,
// 85 a body of cloud, 86 a mail bag, 87 an ice crown and a quilt, 88 an umbrella twice his size.
import { useId, type ReactNode } from 'react'
import { BODY, DOWN_L, DOWN_R, UP_L, UP_R, type Arm } from '../../shape'
import { HOLD_L, HOLD_R, LIMP_L, LIMP_R, type RigLook } from '../../soul/rig'
import type { LookPart } from '../types'
import { Grip, inWind, oneOf } from './kit'
import { litShare, moonPhase } from './moon'
import './r9.css'

const Nothing = () => null
const EYES = [44, 76] as const

// ---------- 081 Mặt Trời Dậy Sớm ----------

/** A ray pointing right, from radius 50 to `to`. */
const ray = (to: number) => `M50-9.500L${to - 4}-3.500q6 3.500 0 7L50 9.500q-4-9.500 0-19Z`
const RAYS = [-180, -150, -120, -90, -60, -30, 0, 30, 150].map((at, i) => ({ at, long: i % 2 === 1 || at === 150 }))

function Rays({ mood }: LookPart) {
  if (mood === 'near') {
    // Sunset: half of him gone behind the edge of the day.
    return (
      <g className="r9-dusk">
        <path className="r9-sun" d="M0 112a60 60 0 0 1 120 0Z" />
        {[-180, -148, -32, 0].map((at) => <path key={at} className="r9-ray" transform={`translate(60 112) rotate(${at}) scale(1.06)`} d={ray(64)} />)}
        <path className="r9-horizon" d="M-16 114h44M92 114h44M-6 126h24M104 126h20" />
      </g>
    )
  }
  const flare = oneOf(mood, 'own', 'cheer', 'proud', 'wave')
  const set = oneOf(mood, 'sad', 'sleep', 'sleepy', 'yawn', 'bored')
  return (
    <g className={set ? 'r9-set' : undefined}>
      <g className={flare ? 'r9-flare' : 'r9-sway'}>
        <circle className="r9-sun" cx="60" cy="63" r="45" />
        {RAYS.map(({ at, long }) => <path key={at} className="r9-ray" transform={`translate(60 63) rotate(${at})`} d={ray(flare ? (long ? 80 : 72) : long ? 74 : 65)} />)}
      </g>
    </g>
  )
}

/** The one star it has ever seen, and only with you, past its bedtime. */
const FirstStar = ({ mood }: LookPart) => (mood === 'near'
  ? <path className="cast-star r9-wink-star" d="M116-6q2 11 12 13-10 2-12 13-2-11-12-13 10-2 12-13Z" />
  : null)

/** Dawn all over: a grin from cheek to cheek, and little rays fanning off it. */
const Dawn = () => (
  <g>
    <path className="muc-line" d="M31 66q12-20 24 0M65 66q12-20 24 0" />
    <path className="muc-mouth-open" d="M34 75q26 7 52 0c0 17-11 29-26 29S34 92 34 75Z" />
    <path className="muc-white" d="M37 77q23 6 46 0l-1.500 6q-22 5-43 0Z" />
    <path className="rig-tongue" d="M47 99c3-9 23-9 26 0-7 6-19 6-26 0Z" />
    <path className="r9-beam" d="M27 50l-9-8M38 42l-4-11M93 50l9-8M82 42l4-11M60 39V28" />
  </g>
)

// ---------- 082 Chị Nguyệt ----------

/** Behind her: the whole crescent, one horn high. Her legs dangle over the front of it. */
const Crescent = ({ mood }: LookPart) => (
  <g className={mood === 'near' ? 'r9-cradle' : 'cast-rock'}>
    <path className="rig-gold" d="M-9 78C-7 118 24 139 62 139c41 0 70-36 63-103-4 40-28 68-61 70C32 108 6 98-9 78Z" />
    <g className="cast-crater">
      <circle cx="14" cy="111" r="4" />
      <circle cx="27" cy="128" r="5.500" />
      <circle cx="96" cy="126" r="6" />
      <circle cx="115" cy="96" r="4" />
    </g>
  </g>
)

/** Tonight's moon over her face: lit on the right while it waxes, on the left while it wanes. */
function Phase() {
  const id = useId()
  const phase = moonPhase(Date.now())
  // Never quite full or new: there is always a side to tell this face by.
  const lit = Math.max(0.24, Math.min(0.76, litShare(phase)))
  const x = 60 + (1 - 2 * lit) * 48
  return (
    <g transform={phase > 0.5 ? 'translate(120 0) scale(-1 1)' : undefined}>
      <clipPath id={id}><path d={BODY} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path className="cast-lit" d={`M60-6h70v122H60C${x} 92 ${x} 18 60-6Z`} />
        <path className="cast-shade" d={`M60-6h-70v122h70C${x} 92 ${x} 18 60-6Z`} />
      </g>
    </g>
  )
}

/** The borrowed light, gathered up to be handed back: she shows it to nobody else. */
const Borrowed = ({ mood }: LookPart) => (mood === 'near' ? (
  <g className="r9-held-light">
    <circle className="r9-light" cx="60" cy="100" r="12" />
    <path className="cast-shine" d="M53 99q1-6 7-7" />
    <path className="r9-glimmer" d="M60 81v-4M45 88l-4-3M75 88l4-3" />
    <Grip d="M42 97q5 7 10 6M78 97q-5 7-10 6" />
  </g>
) : null)

// ---------- 083 Bé Mưa Mít Ướt ----------

/** A rain boot two sizes too many, toe out. Drawn for the left foot. */
const Boot = () => (
  <g>
    <path className="r9-boot" d="M28 103h28v23c0 7-5 11-13 11H15c-12 0-15-15-4-20 8-3 15-3 17-8Z" />
    <path className="r9-sole" d="M6 131q4 6 11 6h26c7 0 11-2 13-7v4c-2 5-7 7-13 7H17c-7 0-11-4-11-10Z" />
    <ellipse className="r9-sole" cx="42" cy="103" rx="17" ry="5.500" />
    <path className="r9-band" d="M29 113q13 5 26 0" />
    <path className="cast-shine" d="M15 125q4-5 11-6" />
  </g>
)
/** A sole, seen from in front: how a small child sits down. */
const Sole = () => (
  <g>
    <ellipse className="r9-boot" cx="24" cy="120" rx="19" ry="23" />
    <ellipse className="r9-sole" cx="24" cy="121" rx="14" ry="18" />
    <path className="r9-tread" d="M15 111h18M13 119h22M13 127h22M17 135h14" />
  </g>
)
const flip = 'translate(120 0) scale(-1 1)'

function Boots({ mood }: LookPart) {
  const wet = oneOf(mood, 'sad', 'own', 'near')
  if (mood === 'near') {
    return (
      <g>
        <ellipse className="r9-puddle" cx="66" cy="141" rx="72" ry="7" />
        <g transform="rotate(-14 24 120)"><Sole /></g>
        <g transform={flip}><g transform="rotate(-14 24 120)"><Sole /></g></g>
        {/* What she has been crying for. */}
        <g className="r9-sprout">
          <path className="r9-stem" d="M128 139v-17" />
          <path className="r9-leaf" d="M128 124c-13 1-17-8-16-13 9-2 17 3 16 13ZM128 122c0-11 7-16 15-15 1 8-4 16-15 15Z" />
        </g>
      </g>
    )
  }
  return (
    <g>
      {wet && <ellipse className="r9-puddle" cx="60" cy="139" rx="68" ry="7" />}
      <g className={oneOf(mood, 'cheer', 'happy') ? 'r9-stomp' : undefined}><Boot /></g>
      <g transform={flip}><g className={oneOf(mood, 'cheer', 'happy') ? 'r9-stomp r9-stomp-2' : undefined}><Boot /></g></g>
      {oneOf(mood, 'cheer', 'zoom') && <path className="r9-splash" d="M1 118l-10-9M9 110l-3-11M119 118l10-9M111 110l3-11" />}
      {!wet && <path className="r9-drip r9-fall" d="M112 108c4 6 5 8 5 10a5 5 0 0 1-10 0c0-2 1-4 5-10Z" />}
    </g>
  )
}

/** A thin bat-wing raincoat, hood and all, bought to be grown into. */
const Poncho = () => (
  <g className="r9-poncho">
    <path d="M16 74C16 44 34 22 48 9 45-2 36-5 23 1 34-17 59-17 71 2 88 22 104 45 104 74Z" />
    <path d="M24 66C8 84-4 100-16 118q9 7 17 0 8 9 18 1 9 8 19 0 11 7 22 0 11 7 22 0 10 8 19 0 10 8 18-1 8 7 17 0C124 100 112 84 96 66Z" />
    <path className="r9-crease" d="M22 92 8 112M98 92l14 20" />
  </g>
)

/** Bawling: two fountains, one mouth. */
const Wail = () => (
  <g>
    <path className="muc-line" d="M34 66q10-13 20 0M66 66q10-13 20 0" />
    <path className="muc-line muc-line-thin" d="M33 52q9-2 19-11M87 52q-9-2-19-11" />
    <path className="muc-mouth-open" d="M43 85c2-15 32-15 34 0 1 9-4 14-10 11q-7-5-14 0c-6 3-11-2-10-11Z" />
    <path className="rig-tongue" d="M50 94c3-8 17-8 20 0q-10-4-20 0Z" />
    {['', flip].map((t) => (
      <g key={t} transform={t || undefined}>
        {/* Narrow at the eye, fat where it lands. */}
        <g className="r9-gush">
          <path className="r9-drip" d="M38 66C26 32-4 32-15 78c-5 20 20 22 18 3C5 56 22 52 34 73Z" />
          <path className="r9-foam" d="M27 52C14 44 0 52-6 74" />
        </g>
        <g className="r9-drops">
          <path className="r9-drip" d="M-10 101c4 6 5 8 5 10a5 5 0 0 1-10 0c0-2 1-4 5-10ZM4 112c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8Z" />
        </g>
      </g>
    ))}
  </g>
)

// ---------- 084 Tia Chớp Nói Nhanh ----------

const BOLT = 'M80 102l30 17-4-26 27 9-14-28 8-9'
const LIMP = 'M80 102c20 22 36 36 52 30'

function Plug({ x, y, turn }: { x: number; y: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path className="cast-silver" d="M-8-11v-15q3-4 6 0v15ZM3-11v-15q3-4 6 0v15Z" />
      <path className="cast-paper" d="M-13-12h27v14c0 9-6 13-13.500 13S-13 11-13 2Z" />
      <path className="cast-rule" d="M-7-3h15M-6 3h13" />
    </g>
  )
}

function Cord({ mood }: LookPart) {
  const socket = mood === 'near'
  const dead = oneOf(mood, 'sad', 'sleep', 'sleepy', 'bored', 'dry')
  const d = socket ? 'M80 102l26 24 2-22 18 8 0-8' : dead ? LIMP : BOLT
  return (
    <g>
      {socket && (
        <g>
          <path className="cast-paper" d="M108 62h36a5 5 0 0 1 5 5v30a5 5 0 0 1-5 5h-36a5 5 0 0 1-5-5V67a5 5 0 0 1 5-5Z" transform="translate(-9 -4)" />
          <circle className="cast-print-box" cx="107" cy="68" r="2.800" />
          <circle className="cast-print-box" cx="127" cy="68" r="2.800" />
        </g>
      )}
      <g className={socket || dead ? undefined : inWind(mood) || oneOf(mood, 'cheer', 'nag', 'own') ? 'r9-crackle' : 'r9-hum'}>
        <path className="r9-cord-edge" d={d} />
        <path className="r9-cord" d={d} />
        {socket ? <Plug x={117} y={92} turn={0} /> : dead ? <Plug x={135} y={127} turn={100} /> : <Plug x={125} y={60} turn={18} />}
        {oneOf(mood, 'cheer', 'proud', 'own', 'zoom', 'charge') && <path className="r9-beam" d="M118 24l-5-9M135 27l2-11M145 41l9-6" />}
      </g>
    </g>
  )
}

/** It cannot hold one face long enough to be seen: two of them, swapping. Still, the first one shows. */
const Jolt = () => (
  <g>
    <g className="r9-flick-a">
      <circle className="muc-white" cx="43" cy="63" r="16" />
      <circle className="muc-dark" cx="46" cy="65" r="4.500" />
      <path className="muc-line" d="m89 55-20 10 20 9" />
      <path className="muc-mouth-open" d="M38 80l8 6 7-6 7 6 7-6 7 6 8-7c0 13-10 22-22 22s-21-8-22-21Z" />
    </g>
    <g className="r9-flick-b">
      <path className="muc-line" d="m31 55 20 10-20 9" />
      <circle className="muc-white" cx="77" cy="63" r="16" />
      <circle className="muc-dark" cx="74" cy="65" r="4.500" />
      <ellipse className="muc-mouth-open" cx="60" cy="90" rx="10" ry="12" />
    </g>
    <path className="r9-spark" d="M28 34l7 6-6 3 7 7M92 34l-7 6 6 3-7 7" />
  </g>
)

/** With a friend there is time, at last, for one comma. */
const Comma = () => (
  <g>
    <ellipse className="muc-mouth-open" cx="50" cy="85" rx="3.500" ry="4" />
    <g className="r9-comma">
      <path className="r9-comma-ink" d="M12 63c8 0 12 5 12 12 0 10-6 18-15 22-3-2-3-5 0-6 4-2 7-6 7-10-6 2-12-2-12-9 0-5 3-9 8-9Z" />
    </g>
  </g>
)

// ---------- 085 Mây Lười ----------

/** [cx, cy, r]: lumpy, flat underneath, trailing off to one side. */
const CLOUD: readonly (readonly [number, number, number])[] = [
  [16, 98, 22], [-4, 116, 14], [32, 114, 20], [62, 118, 19], [92, 112, 21], [113, 102, 16], [130, 117, 10], [27, 80, 13], [100, 84, 12],
]
const puffs = (grow: number) => (
  <>
    {CLOUD.map(([cx, cy, r]) => <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r={r + grow} />)}
    <path d={`M-4 ${110 - grow}H130a${10 + grow} ${10 + grow} 0 0 1 0 ${20 + 2 * grow}H-4a${10 + grow} ${10 + grow} 0 0 1 0 ${-20 - 2 * grow}Z`} />
  </>
)

/** The back of the cloud is part of him, so it takes the ink as his fins do. */
const Cloud = ({ mood }: LookPart) => (
  <g className={`${mood === 'angry' ? 'r9-storm ' : ''}${inWind(mood) ? 'r9-streamed' : 'r9-drift'}`}>
    <g className="r9-fluff-edge">{puffs(2.6)}</g>
    <g className="r9-fluff">{puffs(0)}</g>
  </g>
)

/** A front bank of it, over his feet; up to his chin when he is among friends. */
function Bank({ mood }: LookPart) {
  const up = mood === 'near'
  const d = up
    ? 'M-12 122c-6-14 6-24 18-21-1-12 17-19 27-10 5-7 17-6 20 2 8-9 24-8 28 2 9-10 28-5 28 8 14-3 24 9 18 20-3 7-10 9-16 9H6c-9 0-15-3-18-10Z'
    : 'M-8 126c-5-10 4-18 14-15 0-10 17-15 24-5 6-9 22-9 26 2 7-10 24-9 28 1 8-8 24-5 25 6 11-4 22 5 18 14-2 4-6 5-10 5H4c-6 0-10-3-12-8Z'
  // Low enough to leave the mouth alone, and lower still when the face runs off the edge.
  return (
    <g className={mood === 'angry' ? 'r9-storm' : undefined} transform={`translate(0 ${up ? 5 : mood === 'own' ? 15 : 9})`}>
      <g className="cast-hug">
        <path className="r9-fluff r9-fluff-front" d={d} />
        <path className="r9-curl" d={up ? 'M12 117q6-10 17-6M80 112q10-7 17 2' : 'M14 122q5-7 13-4M78 121q8-6 14 1'} />
      </g>
      {/* A bit of him that has wandered off and not come back. */}
      <g className="r9-stray">
        <path className="r9-fluff r9-fluff-front" d="M-4 42c-9 0-11-12-2-14-1-9 12-12 15-4 8-3 14 7 8 12-3 5-9 6-21 6Z" />
      </g>
      {mood === 'sad' && <path className="r9-splash r9-fall" d="M10 136l-3 8M44 138l-3 8M78 138l-3 8M112 136l-3 8" />}
    </g>
  )
}

/** Everything has slid: one eye lower than the other, the mouth running off the edge. */
const Melt = () => (
  <g className="r9-ooze">
    <path className="muc-white" d="M30 68c0-11 8-15 15-14s12 8 11 17c-1 8-4 8-5 17-1 6-7 5-7-1 0-5-2-7-5-8-5-2-9-4-9-11Z" />
    <path className="muc-white" d="M64 75c0-10 8-14 15-13s11 7 11 15c0 7-2 9-3 13-1 5-6 4-6 0s-2-6-7-6c-6 0-10-3-10-9Z" />
    <circle className="muc-dark" cx="43" cy="73" r="6" />
    <circle className="muc-dark" cx="78" cy="80" r="6" />
    <path className="rig-lid r9-droop" d="M27 70q10-12 30-9M63 71q19-6 30 12" />
    <path className="muc-mouth-open" d="M46 93c8-5 20-3 28 4 2 5-3 6-4 11-1 9-2 13-7 13s-4-6-3-12-3-8-7-7c-7 1-11-4-7-9Z" />
    <ellipse className="muc-cheek" cx="31" cy="92" rx="7" ry="4" transform="rotate(30 31 92)" />
    <ellipse className="muc-cheek" cx="90" cy="100" rx="7" ry="4" transform="rotate(60 90 100)" />
  </g>
)

// ---------- 086 Bồ Câu Đưa Thư Muộn ----------

function Letter({ x, y, turn, old }: { x: number; y: number; turn: number; old?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path className={old ? 'r9-old' : 'cast-paper'} d="M-17-12h34v24h-34Z" />
      <path className="cast-print" d="M-17-12 0 2 17-12" />
      <circle className="rig-red" cx="0" cy="3" r="4.500" />
    </g>
  )
}

const Satchel = ({ children }: { children?: ReactNode }) => (
  <g>
    {children}
    <path className="r9-leather" d="M-16 98h50c4 0 6 3 6 7l-3 22c-1 6-5 9-11 9H-8c-6 0-10-3-11-9l-3-22c0-4 2-7 6-7Z" />
    <path className="r9-flap" d="M-21 98h60l-3 13c-9 8-44 8-54 0Z" />
    <path className="rig-gold" d="M5 108h8v10H5Z" />
  </g>
)

function Mail({ mood }: LookPart) {
  if (mood === 'back') return <path className="r9-strap" d="M26 70q36 28 68 30" />
  if (mood === 'near') {
    return (
      <g>
        {/* Set down, the strap gone slack and the rest of the post still in it. */}
        <g transform="translate(-3 3)">
          <path className="r9-strap" d="M-12 100c-10-18 16-24 26-9s20 12 24 8" />
          <Satchel><Letter x={-4} y={90} turn={-16} /></Satchel>
        </g>
        {/* The one that took three years, held a little longer before it goes. */}
        <g className="r9-held-light"><Letter x={64} y={103} turn={-7} old /></g>
        <Grip d="M42 98q4 9 10 9M87 96q-4 10-10 10" />
      </g>
    )
  }
  const flying = inWind(mood)
  return (
    <g>
      <path className="r9-strap" d="M97 76Q70 104 24 104" />
      <Satchel>
        <g className={flying ? 'r9-scatter' : oneOf(mood, 'cheer', 'proud', 'own') ? 'r9-pop-up' : 'cast-hug'}>
          <Letter x={-4} y={88} turn={-22} />
          <Letter x={22} y={91} turn={13} old />
        </g>
      </Satchel>
      {flying && <><Letter x={-18} y={40} turn={-35} /><Letter x={132} y={62} turn={28} old /></>}
    </g>
  )
}

/** One eye on you, one asleep, turn and turn about; and a beak made of its own lips. */
const Coo = () => (
  <g>
    {EYES.map((cx, i) => (
      <g key={cx}>
        <g className={i ? 'r9-blink-b' : 'r9-blink-a'}>
          <circle className="rig-gold" cx={cx} cy="63" r="15.500" />
          <circle className="muc-white" cx={cx} cy="63" r="9.500" />
          <circle className="muc-dark" cx={cx + (i ? 1.500 : -1.500)} cy="63" r="6" />
        </g>
        <path className={`muc-line ${i ? 'r9-shut-b' : 'r9-shut-a'}`} d={`M${cx - 12} 63q12 8 24 0`} />
      </g>
    ))}
    <path className="r9-beak" d="M46 80q14-9 28 0l-14 19Z" />
    <path className="r9-beak-line" d="M47 81q13 5 26 0" />
    <circle className="cast-nostril" cx="55" cy="77" r="1.800" />
    <circle className="cast-nostril" cx="65" cy="77" r="1.800" />
  </g>
)

// ---------- 087 Công Chúa Tuyết Sợ Lạnh ----------

function Crown({ at }: { at?: string }) {
  return (
    <g transform={at}>
      <path className="r9-ice" d="M36 22 31-6l16 11 13-27 13 27 16-11-5 28q-24-9-48 0Z" />
      <path className="r9-ice-shine" d="M38 4l4 11M60-12l-5 14M79 6l-2 8" />
      <circle className="r9-gem" cx="60" cy="10" r="4.500" />
    </g>
  )
}

const Quilt = () => (
  <g>
    <path className="r9-quilt" d="M24 68C6 80-8 106-4 126q4 10 20 9h88q16 1 20-9C128 106 114 80 96 68Z" />
    <path className="r9-stitch" d="M-2 116l24-30M2 133l38-46M122 116 98 86M118 133 80 87M22 86l-18-2M98 86l18-2" />
  </g>
)

/** The fold of the quilt drawn up round her, with its thick white edge. */
const Wrap = () => (
  <g>
    <path className="r9-quilt" d="M-5 128C-6 106 12 91 30 90c6 13 18 18 30 18s24-5 30-18c18 1 36 16 35 38q-1 10-15 9-22 7-50-2-28 9-50 2-14 1-15-9Z" />
    <path className="r9-stitch" d="M4 127l22-28M14 135l27-32M116 127 94 99M106 135 79 103M8 108l24 27M112 108 88 135M50 111l18 24M70 111l-18 24" />
    <path className="r9-trim" d="M30 90c6 13 18 18 30 18s24-5 30-18" />
  </g>
)

/** A six-armed flake. */
const flake = (x: number, y: number, r: number) => `M${x} ${y - r}v${2 * r}M${x - 0.87 * r} ${y - r / 2}l${1.74 * r} ${r}M${x - 0.87 * r} ${y + r / 2}l${1.74 * r} ${-r}M${x - 3} ${y - r + 1}l3 3 3-3M${x - 3} ${y + r - 1}l3-3 3 3`

function Snow({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        {/* Drawn up over her head: warm, and nobody to be a princess for. */}
        <path className="r9-quilt" fillRule="evenodd" d="M60-4C16-4-6 40-6 126q2 11 18 10 20 6 48-2 28 8 48 2 16 1 18-10C126 40 104-4 60-4ZM60 36c25 0 41 17 41 38s-16 32-41 32-41-11-41-32 16-38 41-38Z" />
        <path className="r9-trim" d="M60 36c25 0 41 17 41 38s-16 32-41 32-41-11-41-32 16-38 41-38Z" />
        <path className="r9-stitch" d="M0 112l20 20M2 76l16 18M16 34l14 14M120 112l-20 20M118 76l-16 18M104 34 90 48" />
        <g transform="rotate(16 74 6)"><Crown at="translate(33 -6) scale(.66)" /></g>
        {/* One flake, watched to the end. */}
        <Grip d="M104 112q9-6 7-15" />
        <path className="r9-flake r9-melt" d={flake(110, 86, 13)} />
      </g>
    )
  }
  const up = oneOf(mood, 'scared', 'zoom', 'splat', 'cheer')
  const tilted = oneOf(mood, 'sleep', 'sleepy', 'sad', 'yawn', 'dizzy', 'shy')
  return (
    <g>
      <Wrap />
      <g className={up ? 'r9-hop' : 'cast-bob'}><Crown at={tilted ? 'rotate(17 74 14)' : undefined} /></g>
      <path className="r9-flake r9-fall" d={flake(116, 30, 7)} />
      <path className="r9-flake r9-fall r9-fall-2" d={flake(4, 56, 5.5)} />
    </g>
  )
}

/** Perfectly composed from the nose up. */
const Chatter = () => (
  <g>
    <path className="muc-line muc-line-thin" d="M32 46q9-8 22-3M66 37q14-6 22 7" />
    {EYES.map((cx) => (
      <g key={cx}>
        <path className="muc-white" d={`M${cx - 13} 62h26c0 9-6 14-13 14s-13-5-13-14Z`} />
        <circle className="muc-dark" cx={cx + 3} cy="67" r="5.500" />
        <path className="rig-lid" d={`M${cx - 14} 61h28`} />
      </g>
    ))}
    <g className="r9-chatter">
      <path className="rig-teeth" d="M44 81q16-4 32 0v15q-16 4-32 0Z" />
      <path className="rig-gums" d="M45 88l5-4 5 8 5-8 5 8 5-8 5 4" />
    </g>
    <ellipse className="r9-frostbite" cx="30" cy="80" rx="7" ry="5" />
    <ellipse className="r9-frostbite" cx="90" cy="80" rx="7" ry="5" />
    <path className="r9-breath" d="M88 93c4-5 12-3 11 2 7-2 10 8 3 9-1 5-10 5-11 0-7 1-9-8-3-11Z" />
  </g>
)

// ---------- 088 Quý Ông Che Ô ----------

/** Twice as wide as it needs to be. The shaft comes down on the right, clear of his eye. */
function Brolly({ shaft = true }: { shaft?: boolean }) {
  return (
    <g>
      {shaft && (
        <g>
          <path className="r9-shaft-edge" d="M72-6l35 104v18c0 9-13 9-13 1" />
          <path className="r9-shaft" d="M72-6l35 104v18c0 9-13 9-13 1" />
        </g>
      )}
      {/* A little lower than the shaft allows for: any higher and it covers what is being said above him. */}
      <g transform="translate(0 6)">
        <path className="r9-brolly-tip" d="M62-22v-8" />
        <path className="r9-brolly" d="M-9 26C-5-6 26-24 62-24s66 18 70 50q-11-9-23.500 0-11.500-10-23.500 0-11.500-10-23 0-11.500-10-23 0-12-10-23.500 0Q2 17-9 26Z" />
        <path className="r9-rib" d="M62-22C38-14 27 4 27 24M62-22C86-14 97 4 97 24M62-22v44" />
      </g>
    </g>
  )
}

function Umbrella({ mood, free }: LookPart) {
  if (!free) return null
  if (mood === 'near') {
    return (
      <g>
        {/* Held over the place beside him; the rain can have his own head. */}
        <g transform="translate(20 7) rotate(21 100 60) translate(14 2) scale(.8)"><Brolly shaft={false} /></g>
        <path className="r9-shaft-edge" d="M118 16 106 100v14c0 9-13 9-13 1" />
        <path className="r9-shaft" d="M118 16 106 100v14c0 9-13 9-13 1" />
        <path className="r9-rain" d="M8 0l-3 10M30 10l-3 10M2 32l-3 10M22 40l-3 10M46-6l-3 10" />
        <Grip d="M94 96q7-3 16 6" />
      </g>
    )
  }
  const tipped = mood === 'own'
  return (
    <g className={tipped ? 'r9-doff' : inWind(mood) ? 'r9-gust' : oneOf(mood, 'sad', 'sleep', 'sleepy') ? 'r9-low' : 'r9-brolly-bob'}>
      <Brolly />
      <Grip d="M94 98q7-3 15 6" />
    </g>
  )
}
/** Hands busy: propped behind him. */
const Propped = ({ free }: LookPart) => (free ? null : (
  <g transform="translate(-4 14) rotate(-24 60 60)">
    <path className="r9-shaft-edge" d="M62-20v96" />
    <path className="r9-shaft" d="M62-20v96" />
    <Brolly shaft={false} />
  </g>
))

/** One slow wink over a waxed moustache. */
const Wink = () => (
  <g>
    <g className="r9-wink-open">
      <circle className="muc-white" cx="76" cy="65" r="13" />
      <circle className="muc-dark" cx="76" cy="66" r="8" />
      <circle className="muc-white" cx="78.800" cy="63" r="2.600" />
    </g>
    <path className="muc-line r9-wink-shut" d="M66 66q10-10 20 0" />
    <path className="muc-white" d="M31 64h26c0 8-6 13-13 13s-13-5-13-13Z" />
    <circle className="muc-dark" cx="45" cy="68" r="6" />
    <path className="rig-lid" d="M30 63h28" />
    <path className="muc-line muc-line-thin" d="M33 47q10-5 20 0M66 43q11-9 22 2" />
    <path className="r9-tache" d="M60 81c-4-4-12-3-15 2-3 4-9 5-14-2 0 11 9 16 17 13 6-2 10-6 12-8 2 2 6 6 12 8 8 3 17-2 17-13-5 7-11 6-14 2-3-5-11-6-15-2Z" />
    <path className="muc-line muc-line-thin" d="M54 99q6 3 12-1" />
  </g>
)

// ---------- together ----------

// Tucked inside the outline: the arm that shows is drawn with the face.
// A hand on his chest, under the moustache.
const ON_CHEST: Arm = ['M32 94q2 16 22 10', 54, 104]
const CLOSE: readonly [Arm, Arm] = [HOLD_L, HOLD_R]

export const LOOKS: Record<number, RigLook> = {
  81: {
    id: 81,
    slot: 'around',
    tweak: { lid: -0.1, gaze: [0, -0.35], tempo: 1.25 },
    mouths: { smile: 'grin' },
    brows: [[-4, -6], [-4, 6]],
    face: { eyes: 'none', mouth: 'none', arms: [UP_L, UP_R], brows: [[-13, -8], [-13, 8]], blush: 'big', Extra: Dawn },
    near: { eyes: 'open', lid: 0.34, slant: -3, gaze: [1, -1], mouth: 'smile', arms: [LIMP_L, LIMP_R] },
    Back: Rays,
    Item: FirstStar,
  },
  82: {
    id: 82,
    slot: 'back',
    tweak: { lid: 0.2, slant: -2, gaze: [0, 0.35], tempo: 0.65 },
    face: { eyes: 'open', lid: 0.34, slant: -2, gaze: [0, 0.5], mouth: 'smile', arms: [DOWN_L, DOWN_R], Extra: Phase },
    near: { eyes: 'closed', mouth: 'smile', arms: CLOSE, front: 'both' },
    Item: Borrowed,
    Back: Crescent,
  },
  83: {
    id: 83,
    slot: 'around',
    underHeld: true,
    tweak: { slant: -3.500, gaze: [0, 0.3], tempo: 1.1 },
    brows: [[-2, -20], [-2, 20]],
    mouths: { smile: 'pity', flat: 'wobble' },
    face: { eyes: 'none', mouth: 'none', arms: [LIMP_L, LIMP_R], blush: 'big', Extra: Wail },
    near: { eyes: 'open', lid: 0.22, gaze: [1, 0.9], mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Back: Poncho,
    Item: Boots,
  },
  84: {
    id: 84,
    slot: 'back',
    handsFull: true,
    tweak: { gaze: [0.5, -0.1], tempo: 2.2 },
    mouths: { smile: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [UP_L, UP_R], blush: 'none', Extra: Jolt },
    near: { eyes: 'closed', mouth: 'none', arms: [LIMP_L, LIMP_R], Extra: Comma },
    Back: Cord,
    Item: Nothing,
  },
  85: {
    id: 85,
    slot: 'around',
    underHeld: true,
    tweak: { lid: 0.36, slant: -3, gaze: [0, 0.45], tempo: 0.45 },
    mouths: { grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [LIMP_L, LIMP_R], blush: 'none', Extra: Melt },
    near: { eyes: 'happy', mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Skin: Cloud,
    Item: Bank,
  },
  86: {
    id: 86,
    slot: 'neck',
    tweak: { slant: -1.500, gaze: [-0.8, 0.1], tempo: 1.35 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], motion: 'r9-peck', Extra: Coo },
    near: { eyes: 'closed', mouth: 'smile', arms: CLOSE, front: 'both' },
    Item: Mail,
  },
  87: {
    id: 87,
    slot: 'head',
    underHeld: true,
    tweak: { lid: 0.3, slant: 1.500, gaze: [0.35, 0.25], tempo: 0.7 },
    brows: [[-5, -10], [-5, 10]],
    mouths: { grin: 'smirk' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', lift: -6, Extra: Chatter },
    near: { eyes: 'open', lid: 0.2, gaze: [1, 0.8], mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Back: Quilt,
    Item: Snow,
  },
  88: {
    id: 88,
    slot: 'hand',
    tweak: { lid: 0.18, gaze: [-0.2, 0.15], tempo: 0.7 },
    brows: [[-3, -4], [-3, 4]],
    face: { eyes: 'none', mouth: 'none', arms: [ON_CHEST, DOWN_R], front: 'both', lift: 3, Extra: Wink },
    near: { eyes: 'happy', mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Back: Propped,
    Item: Umbrella,
  },
}
