// Realm 3, Công ty: a name card printed wrong, a bar chart, a glass of trà đá, a red tie longer than its wearer, a
// guard's cap and torch, a potted bonsai, an abacus, a travel pillow and a locked leather diary.
import type { LookPart } from '../types'
import type { SoulMood } from '../../soul/rig'
import { DOWN_L, DOWN_R, type Arm } from '../../shape'
import { HIP_L, HIP_R, HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import { Grip, inWind, oneOf } from './kit'
import './r3.css'

/** Moods that lift the left tentacle away from the side: what it held is tucked behind instead. */
const leftBusy = (mood: SoulMood) =>
  oneOf(mood, 'cheer', 'oops', 'scorn', 'nag', 'pout', 'back', 'scared', 'zoom', 'splat', 'charge', 'proud', 'shy', 'munch', 'read', 'angry', 'sad')

/** Something else is in the lap: what usually sits there is put down. */
const lapTaken = (mood: SoulMood) => oneOf(mood, 'write', 'munch', 'sip', 'read')

/** A tentacle crooked up to the face. */
const arm = (d: string, x: number, y: number): Arm => [d, x, y]

// ---------- 021 Thực Tập Sinh Run ----------

/** The card says MỤC. Only a close friend ever fixes it, in red pen. */
function Card({ fixed }: { fixed?: boolean }) {
  return (
    <g>
      <rect className="cast-paper" x="-9" y="96" width="42" height="36" rx="5" />
      <path className="r3-blue" d="M-9 107v-6q0-5 5-5h32q5 0 5 5v6Z" />
      <path className="r3-clip" d="M7 92h10v9H7z" />
      <text className="r3-name" x="12" y="124">{fixed ? 'MỰC' : 'MỤC'}</text>
      {fixed && <path className="rig-red-line" d="M16 112q7 2 10-4" />}
    </g>
  )
}
const Pen = () => (
  <g transform="translate(5 -5) rotate(46 96 20)">
    <rect className="r3-blue" x="91" y="-8" width="10" height="42" rx="4" />
    <path className="cast-silver" d="M91 34h10l-5 11ZM93-14h6v6h-6ZM99-6h6v22h-4V-1h-2Z" />
    <path className="cast-streak" d="M94-2v22" />
  </g>
)
/** The notebook it writes everything in, open, one line circled twice. */
const Pad = () => (
  <g>
    <path className="cast-paper" d="M30 98q15-6 30 1 15-7 30-1v24q-15-5-30 1-15-6-30-1Z" />
    <path className="cast-rule" d="M60 100v22M37 105h16M37 112h13M67 105h16M67 118h12" />
    <path className="r3-write" d="M68 112q3-3 6 0t6 0" />
    <ellipse className="rig-red-line" cx="75" cy="111.500" rx="11" ry="5.500" />
    <Grip d="M29 96c-6 9-2 17 8 18M91 96c6 9 2 17-8 18" />
  </g>
)
function Lanyard({ mood }: LookPart) {
  if (mood === 'back') return <path className="r3-lanyard" d="M31 92q29 10 58 0" />
  return (
    <g>
      {mood === 'near' ? (
        <>
          <g transform="translate(104 2) rotate(9 12 114)"><Card fixed /></g>
          <Pad />
        </>
      ) : (
        <g className={inWind(mood) ? 'cast-whip' : oneOf(mood, 'oops', 'scared', 'own', 'sad') ? 'r3-quake' : 'r3-swing'}>
          <path className="r3-lanyard" d="M27 84Q22 98 12 96M93 86Q62 114 12 96" />
          <Card />
        </g>
      )}
    </g>
  )
}

/** Wet, enormous, and begging. */
const Pleading = () => (
  <g>
    {[42, 78].map((cx) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="64" r="15" />
        <g className="r3-jitter">
          <circle className="muc-dark" cx={cx} cy="62" r="10.500" />
          <circle className="muc-white" cx={cx + 4} cy="57.500" r="4" />
          <circle className="muc-white" cx={cx - 4} cy="66" r="2.200" />
        </g>
      </g>
    ))}
  </g>
)
/** A smile that will not hold still, and the sweat that goes with it. */
const Quiver = () => (
  <g>
    <path className="r3-grin" d="M40 82q5 4 10 1t10 2 10-2 10-2c-2 11-10 17-20 17s-18-6-20-16Z" />
    <path className="r3-drop" d="M100 36c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15Z" />
  </g>
)

// ---------- 022 Quản Lý Kế Hoạch ----------

/** Three columns and an arrow that only ever goes up; it goes down when the plan does. */
function Chart({ mood }: { mood: SoulMood }) {
  const down = oneOf(mood, 'sad', 'bored', 'sleep', 'sleepy', 'yawn', 'oops')
  const tall = down ? [42, 26, 10] : [18, 34, 52]
  return (
    <g>
      <g className={oneOf(mood, 'cheer', 'proud', 'happy') ? 'r3-grow' : undefined}>
        {tall.map((h, i) => <rect key={i} className={i === 2 ? 'cast-jade r3-edge' : 'cast-paper'} x={91 + i * 13} y={104 - h} width="12" height={h} rx="2" />)}
      </g>
      <path className="r3-base" d="M86 106h46" />
      <path className="r3-arrow" d={down ? 'M92 46l12 10 8-4 18 28M130 68v12h-12' : 'M90 70l13-17 9 7 19-27M119 33h12v13'} />
    </g>
  )
}
/** Marks in fives: how many times it has smiled this week. */
const Tally = () => (
  <g>
    <rect className="cast-paper" x="34" y="97" width="52" height="28" rx="4" />
    <path className="cast-tick" d="M43 103v16M50 103v16M57 103v16M64 103v16M39 116l30-10" />
    <path className="cast-tick r3-one" d="M75 103v16" />
    <Grip d="M31 95c-6 9-1 17 8 17M89 95c6 9 1 17-8 17" />
  </g>
)
function Held22({ mood, free }: LookPart) {
  if (mood === 'near') return <><g transform="translate(-92 16) rotate(-12 110 100)"><Chart mood="idle" /></g><Tally /></>
  return free ? (
    <g className={oneOf(mood, 'nag', 'angry') ? 'cast-tap' : 'cast-held'}>
      <Chart mood={mood} />
      <Grip d="M92 97c4 8 12 12 24 9" />
    </g>
  ) : null
}
const Shoulder22 = ({ mood, free }: LookPart) => (free || mood === 'near' ? null : <g transform="translate(122 -6) scale(-1 1) rotate(16 110 90)"><Chart mood={mood} /></g>)

/** Flat on top, one dot each, no shine: nobody home. */
const Vacant = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <path className="muc-white" d={`M${cx - 14} 60h28c0 10-6 17-14 17s-14-7-14-17Z`} />
        <circle className="muc-dark" cx={cx} cy="66" r="3" />
        <path className="rig-lid" d={`M${cx - 15} 59.500h30`} />
      </g>
    ))}
  </g>
)
/** The office smile: it is switched on, and every so often somebody forgets to. */
const Corporate = () => (
  <g>
    <g className="r3-on">
      <path className="rig-teeth" d="M36 80h48c-2 13-11 20-24 20s-22-7-24-20Z" />
      <path className="rig-gums" d="M38 88h44M48 80v18M60 80v20M72 80v18" />
    </g>
    <path className="muc-line muc-line-thin r3-off" d="M48 87h24" />
  </g>
)
/** A real one, small and crooked. */
const Crooked = () => <path className="muc-line muc-line-thin" d="M50 83q7 10 18 4 3-2 4-5" />

// ---------- 023 Đồng Nghiệp Trà Đá ----------

/** A tall glass, sweating. */
function Glass({ mood }: { mood: SoulMood }) {
  return (
    <g>
      <path className="r3-straw" d="M104 80 122 24l10-2" />
      <path className="r3-tea" d="M93 66h33l-4 38q-1 5-6 5h-13q-5 0-6-5Z" />
      <g className={oneOf(mood, 'cheer', 'dizzy', 'zoom', 'scared') ? 'cast-slosh' : undefined}>
        <rect className="r3-ice" x="97" y="66" width="13" height="13" rx="3" transform="rotate(-14 103 72)" />
        <rect className="r3-ice" x="110" y="70" width="12" height="12" rx="3" transform="rotate(18 116 76)" />
        <rect className="r3-ice" x="102" y="82" width="11" height="11" rx="3" transform="rotate(9 108 88)" />
      </g>
      <path className="r3-glass" d="M91 52h37l-5 52q-1 6-7 6h-13q-6 0-7-6Z" />
      <path className="cast-shine" d="M97 59l3 40" />
      <circle className="r3-lime" cx="92" cy="52" r="9" />
      <path className="r3-pith" d="M92 45v14M85 52h14" />
      <path className="r3-dew" d="M119 86c2 3 3 5 3 6a3 3 0 0 1-6 0c0-1 1-3 3-6ZM104 96c2 2 2 4 2 5a2 2 0 0 1-4 0c0-1 0-3 2-5Z" />
    </g>
  )
}
/** The low red plastic stool of every pavement. */
const Stool = () => (
  <g>
    <path className="r3-stool-leg" d="M32 116 22 138M88 116l10 22M46 118l-4 19M74 118l4 19" />
    <path className="rig-red" d="M20 108q40-8 80 0 4 1 3 6l-2 5q-41 7-82 0l-2-5q-1-5 3-6Z" />
  </g>
)
function Held23({ mood, free }: LookPart) {
  // The glass put down on the floor, for once: nothing to hide behind.
  if (mood === 'near') return <g transform="translate(62 74) scale(.55)"><Glass mood="idle" /></g>
  return free ? (
    <g className={mood === 'cheer' ? 'cast-tap' : 'cast-held'}>
      <Glass mood={mood} />
      <Grip d="M93 98c10 7 22 5 30-4" />
    </g>
  ) : null
}
const Back23 = ({ mood, free }: LookPart) => {
  if (mood === 'near') return <Stool />
  return free ? null : <g transform="translate(-102 14) rotate(-8 108 100)"><Glass mood={mood} /></g>
}

/** Half shut, one way then the other: is anybody from the office about? */
const Shifty = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <path className="muc-white" d={`M${cx - 14} 61h28c0 9-6 15-14 15s-14-6-14-15Z`} />
        <circle className="muc-dark r3-shift" cx={cx} cy="67" r="6" />
        <path className="rig-lid" d={`M${cx - 15} 60.500h30`} />
      </g>
    ))}
  </g>
)
/** A whisper, behind the flat of a tentacle. */
const Psst = () => (
  <g>
    <ellipse className="muc-mouth-open r3-talk" cx="72" cy="86" rx="4.500" ry="5" />
    <path className="r3-reach-edge" d="M29 92q12 12 26-1" />
    <path className="r3-reach" d="M29 92q12 12 26-1" />
    <ellipse className="r3-cup" cx="58" cy="85" rx="8.500" ry="13" transform="rotate(28 57 85)" />
    <path className="cast-wisp r3-hiss" d="M82 80q5 6 0 13M90 76q8 10 0 21" />
  </g>
)

// ---------- 024 Sếp Tổng ----------

/** A takeaway cup with a lid: it went for coffee itself, and came back with two. */
const Coffee = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="rig-steam" d="M-4-5c-3-4 3-6 0-10M5-5c-3-4 3-6 0-10" />
    <path className="cast-paper" d="M-10 2h20L7 25q0 3-3 3H-4q-3 0-3-3Z" />
    <path className="rig-red" d="M-9 9h18l-1 8H-8Z" />
    <rect className="cast-silver" x="-12" y="-3" width="24" height="6" rx="3" />
  </g>
)

function Tie({ mood }: LookPart) {
  // From behind there is nothing of it to see (a line across there reads as a mouth).
  if (mood === 'back') return null
  if (mood === 'near') {
    // Knot pulled down and askew, collar open, and two coffees: one of them is yours.
    return (
      <g>
        <path className="rig-red" d="M56 108c-2 8-8 14-20 17l4 13c18-3 28-12 29-27Z" />
        <path className="cast-stripe" d="m53 116 10 6M41 126l6 9" />
        <path className="cast-paper" d="M36 90q10 5 16 3l-4 16c-7-5-11-11-12-19ZM84 90q-10 5-16 3l4 16c7-5 11-11 12-19Z" />
        <path className="cast-knot" d="M55 105l14-3-1 11-9 1Z" />
        <Coffee x={8} y={99} />
        <Coffee x={114} y={66} />
        <Grip d="M2 112q8 5 14-1M108 80q9 4 13-5" />
      </g>
    )
  }
  // In a hurry it flies over the shoulder.
  const flying = inWind(mood)
  return (
    <g>
      <g className={oneOf(mood, 'cheer', 'proud') ? 'cast-flap' : 'cast-dangle'}>
        {flying ? (
          <path className="rig-red" d="M56 102c14 6 30 0 38-14 6-11 16-17 30-15l5 16c-11-2-16 3-21 12-11 19-35 24-55 9Z" />
        ) : (
          // Too long to wear: the rest runs along the floor and ends out past one side, where a silhouette keeps it.
          <>
            <path className="rig-red" d="M55 103h10c1 12 6 20 16 20s20-1 31-5l20 8-15 15c-17-5-35 2-51-7-13-7-12-19-11-31Z" />
            <path className="cast-stripe" d="m55 113 11 5M60 130l10-9M90 136l-4-10M107 137l-7-14" />
          </>
        )}
      </g>
      <path className="cast-paper" d="M42 91q10 7 18 8l-11 10c-5-6-7-12-7-18ZM78 91q-10 7-18 8l11 10c5-6 7-12 7-18Z" />
      <path className="cast-knot" d="M52.500 97h15l-4 11h-7Z" />
    </g>
  )
}

/** Chin up, looking all the way down it. */
const Chin = () => <path className="muc-line muc-line-thin" d="M49 95q11 6 22 0" />

// ---------- 025 Chú Bảo Vệ ----------

function Cap({ mood }: { mood: SoulMood }) {
  return (
    <g transform={mood === 'near' ? 'translate(9 -7) rotate(16 60 8)' : oneOf(mood, 'sleep', 'sleepy') ? 'translate(0 8) rotate(-6 60 12)' : undefined}>
      <path className="r3-navy" d="M32 4c-2-16 58-16 56 0l-8 14H40Z" />
      <path className="r3-navy-2" d="M40 13h40v10H40Z" />
      <path className="r3-visor" d="M37 22q23-6 46 0-5 11-23 11t-23-11Z" />
      <path className="rig-gold" d="M60-4l8 3q0 9-8 13-8-4-8-13Z" />
    </g>
  )
}
/** A long torch; drawn lying level with its head at x = 0, the beam going out from there. */
function Torch({ on }: { on?: boolean }) {
  return (
    <g>
      {on && <path className="r3-beam" d="M-2-10-30-24v48L-2 10Z" />}
      <path className="r3-torch" d="M0-11h13l6 4h32q4 0 4 4v6q0 4-4 4H19l-6 4H0Z" />
      <rect className="cast-silver" x="-4" y="-12" width="7" height="24" rx="2.500" />
      <path className="cast-streak" d="M22-3h26" />
      <circle className="rig-red" cx="33" cy="-7" r="2.500" />
    </g>
  )
}
function Guard({ mood }: LookPart) {
  const slung = leftBusy(mood) || mood === 'near'
  return (
    <g>
      <Cap mood={mood} />
      {mood === 'near' && (
        <g>
          <g transform="translate(20 108) rotate(-6)"><Torch /></g>
          <Grip d="M30 93c-6 10-2 18 8 18M90 93c6 10 2 18-12 14" />
        </g>
      )}
      {!slung && (
        <g className="cast-held">
          <g transform="translate(-6 76) rotate(28)"><Torch on={!oneOf(mood, 'sleep', 'sleepy', 'yawn')} /></g>
          <Grip d="M28 96c-6 6-14 4-16-5" />
        </g>
      )}
    </g>
  )
}
const Back25 = ({ mood }: LookPart) => (leftBusy(mood) ? <g transform="translate(-12 66) rotate(38)"><Torch /></g> : null)

/** One eye on the gate, one asleep, and a bubble on the sleeping side. */
const HalfAwake = () => (
  <g>
    <path className="muc-line" d="M32 67q12 9 24 0" />
    <circle className="muc-white" cx="78" cy="63" r="15" />
    <g className="r3-scan">
      <circle className="muc-dark" cx="78" cy="64" r="6" />
      <circle className="muc-white" cx="80" cy="62" r="2" />
    </g>
  </g>
)
const Snore = () => (
  <g>
    <path className="muc-line muc-line-thin" d="M45 86c4 7 11 7 14 0h13" />
    <circle className="r3-bubble" cx="34" cy="86" r="11" />
    <path className="r3-zz" d="M20 24h10l-10 11h10M6 8h8l-8 8h8" />
  </g>
)

// ---------- 026 Bác Sắp Hưu ----------

/** A cloud of leaves, the way a bonsai is clipped. */
const Pad26 = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path className="r3-leaf" transform={`translate(${x} ${y}) scale(${s})`} d="M-19 6q-6-11 7-12 1-10 13-8 10-5 13 6 12 2 8 11-2 5-10 4-6 6-13 1-8 5-12 0-4 1-6-2Z" />
)
function Bonsai({ mood }: { mood: SoulMood }) {
  const droop = oneOf(mood, 'sad', 'angry', 'oops')
  return (
    <g>
      <path className="r3-trunk" d="M66 112c2-12 18-10 22-22 3-9 12-8 18-18M84 101c10 3 16-2 24-2" />
      <g className={droop ? 'r3-droop' : 'r3-sway'}>
        <Pad26 x={111} y={66} />
        <Pad26 x={118} y={96} s={0.7} />
        <Pad26 x={91} y={86} s={0.55} />
        <path className="r3-bud" d="M100 50q9-10 16-6-3 10-16 6Z" />
      </g>
      <path className="r3-pot" d="M32 108h58l-7 21q-1 4-6 4H45q-5 0-6-4Z" />
      <path className="r3-pot-rim" d="M31 108h60" />
    </g>
  )
}
/** The tear-off calendar, with the last page taped back on. */
const Calendar = () => (
  <g transform="rotate(-9 4 104)">
    <rect className="cast-paper" x="-14" y="86" width="34" height="38" rx="3" />
    <path className="rig-red" d="M-14 97v-8q0-3 3-3h28q3 0 3 3v8Z" />
    <path className="cast-tick" d="M-6 106h18M-6 113h12" />
    <path className="r3-tape" d="M-10 93l12 9M10 91l-5 12" />
  </g>
)
function Held26({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <Calendar />
        <g transform="translate(6 1)"><Bonsai mood="idle" /></g>
        <Grip d="M34 96c-6 12 4 20 18 19M92 92c8 10 0 24-14 24" />
      </g>
    )
  }
  return lapTaken(mood) ? null : (
    <g>
      <Bonsai mood={mood} />
      <Grip d="M30 97c-6 12 4 20 18 19M90 97c6 12-4 20-18 19" />
    </g>
  )
}
const Back26 = ({ mood }: LookPart) => (lapTaken(mood) ? <g transform="translate(-34 40) scale(.7)"><Bonsai mood={mood} /></g> : null)

/** Not a care: eyes curved shut high up, lips off to one side, a tune coming out. */
const Whistle = () => (
  <g>
    <circle className="r3-pucker" cx="72" cy="86" r="6" />
    <g className="r3-note">
      <path className="r3-tune" d="M101 41V22l14-4v19" />
      <circle className="r3-head" cx="97" cy="41" r="5" />
      <circle className="r3-head" cx="111" cy="37" r="5" />
    </g>
    <g className="r3-note r3-note-2">
      <path className="r3-tune" d="M120 63V44q10 2 8 12" />
      <circle className="r3-head" cx="116" cy="63" r="5" />
    </g>
  </g>
)

// ---------- 027 Kế Toán Hai Số Lẻ ----------

/** One bead above the bar, three below, seven rods. `spilt` = the sum has gone wrong. */
function Abacus({ spilt }: { spilt?: boolean }) {
  return (
    <g>
      <rect className="r3-frame" x="6" y="98" width="108" height="32" rx="5" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 18 + i * 14
        const up = spilt ? (i % 2 ? 5 : 0) : [0, 4, 0, 4, 4, 0, 0][i]
        return (
          <g key={i}>
            <path className="r3-wire" d={`M${x} 100v28`} />
            <ellipse className="r3-bead" cx={x} cy={103 + (up ? 2 : 0)} rx="5.500" ry="3" />
            <g className={i === 2 || i === 5 ? 'r3-click' : undefined}>
              <ellipse className="r3-bead" cx={x} cy={118 - up} rx="5.500" ry="3" />
              <ellipse className="r3-bead" cx={x} cy={124 - up} rx="5.500" ry="3" />
            </g>
          </g>
        )
      })}
      <path className="r3-beam-bar" d="M8 110h104" />
    </g>
  )
}
/** Reading glasses slid low, so it can look at you over them. */
const Specs = () => (
  <g>
    <path className="r3-specs" d="M29 72h28v6q0 6-7 6h-14q-7 0-7-6ZM63 72h28v6q0 6-7 6H70q-7 0-7-6ZM57 74q3-3 6 0M29 73l-6-7M91 73l6-7" />
    <path className="cast-glint" d="M34 76l4-2M68 76l4-2" />
  </g>
)
/** Lunch for two, and it does not keep accounts of this. */
const Lunch = () => (
  <g>
    <path className="r3-tin" d="M32 104h56l-3 22q-1 5-6 5H41q-5 0-6-5Z" />
    <path className="cast-paper" d="M37 104q4-12 12-7 6-9 14-2 11-5 18 9Z" />
    <circle className="rig-red" cx="72" cy="99" r="4" />
    <path className="r3-sticks" d="M76 98 104 74M82 100l28-22" />
    <Grip d="M30 96c-6 10-1 19 8 19M90 96c6 10 1 19-8 19" />
  </g>
)
function Held27({ mood }: LookPart) {
  const specs = !oneOf(mood, 'own', 'back', 'near', 'sleep')
  return (
    <g>
      {specs && <Specs />}
      {mood === 'near' && <><path className="r3-specs" d="M36 30h20v9q-10 5-20 0ZM64 30h20v9q-10 5-20 0ZM56 33h8" /><Lunch /></>}
      {!lapTaken(mood) && mood !== 'near' && (
        <g className={oneOf(mood, 'cheer', 'proud') ? 'r3-shake' : undefined}>
          <Abacus spilt={oneOf(mood, 'sad', 'oops', 'scared', 'dizzy', 'angry', 'splat')} />
          <Grip d="M27 93c-9 4-13 10-11 18M93 93c9 4 13 10 11 18" />
        </g>
      )}
    </g>
  )
}
const Back27 = ({ mood }: LookPart) => (lapTaken(mood) || mood === 'near' ? <g transform="translate(14 -62) rotate(-12 60 110)"><Abacus /></g> : null)

/** Two blank panes with the light sliding across them. Nothing behind. */
const Flash = () => (
  <g>
    {[29, 63].map((x, i) => (
      <g key={x}>
        <rect className="r3-pane" x={x} y="54" width="28" height="21" rx="4" />
        <path className={`r3-glare r3-glare-${i}`} d={`M${x + 7} 71l11-13M${x + 16} 71l6-7`} />
      </g>
    ))}
    <path className="r3-specs" d="M57 60q3-3 6 0M29 60l-7-3M91 60l7-3" />
  </g>
)
const Smirk27 = () => <path className="muc-line muc-line-thin" d="M51 86h13q5 0 8-5" />

// ---------- 028 Mực Tăng Ca ----------

/** Round the neck, fat, and never taken off. */
function Pillow({ mood }: LookPart) {
  const up = oneOf(mood, 'sleep', 'sleepy', 'yawn')
  const d = 'M13 73C-7 92 8 111 46 105M107 73c20 19 5 38-33 32'
  return (
    <g>
      <g className={inWind(mood) ? 'cast-flap' : 'cast-bob'} transform={up ? 'translate(0 -5)' : undefined}>
        <path className="r3-pillow-edge" d={d} />
        <path className="r3-pillow" d={d} />
        <path className="r3-stitch" d="M9 82q-3 20 30 23M111 82q3 20-30 23" />
        <circle className="rig-gold" cx="46" cy="105" r="3" />
      </g>
      {mood === 'near' && <Lamp />}
    </g>
  )
}
/** The warm one, on the desk, late. */
const Lamp = () => (
  <g>
    <path className="r3-light" d="M119 46 62 126h70Z" />
    <path className="r3-lamp-arm" d="M136 130h-22M126 130l10-48-18-38" />
    <path className="rig-gold" d="M106 46q0-16 14-16t14 12l-14 8Z" />
    <circle className="cast-silver" cx="136" cy="82" r="3.500" />
  </g>
)
/** Two storeys of rings under each eye, and one lid with a mind of its own. */
const Bags = () => (
  <g>
    {[44, 76].map((cx, i) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="62" r="12" />
        <circle className="muc-dark" cx={cx} cy="66" r="5" />
        <path className={`r3-lid${i ? ' r3-twitch' : ''}`} d={`M${cx - 13} 62a13 13 0 0 1 26 0v1h-26Z`} />
        <path className="rig-lid" d={`M${cx - 13} 63h26`} />
        <path className="r3-bag" d={`M${cx - 13} 74q13 10 26 0`} />
        <path className="r3-bag r3-bag-2" d={`M${cx - 10} 82q10 8 20 0`} />
      </g>
    ))}
  </g>
)
const Weak = () => <path className="muc-line muc-line-thin" d="M52 94q4-3 8 0t8 0" />

// ---------- 029 Thư Ký Biết Tuốt ----------

/** A leather diary with a combination lock and a tab for every meeting. */
function Diary({ open }: { open?: boolean }) {
  if (open) {
    // The one page that stays empty, with a palm tree doodled on it.
    return (
      <g>
        <path className="r3-leather" d="M22 96q19-6 38 2 19-8 38-2v32q-19-5-38 2-19-7-38-2Z" />
        <path className="cast-paper" d="M27 98q17-4 33 3 16-7 33-3v25q-17-3-33 3-16-6-33-3Z" />
        <path className="cast-rule" d="M60 102v23" />
        <path className="cast-tick" d="M34 106h18M34 112h18M34 118h12" />
        <path className="r3-doodle" d="M77 121q2-9 0-14M77 107q-7-6-12-1M77 107q7-6 12-1M77 107q-2-8-8-7M77 107q2-8 8-7M66 121q11-4 22 0" />
        <Grip d="M25 92c-7 10-4 20 4 24M95 92c7 10 4 20-4 24" />
      </g>
    )
  }
  return (
    <g>
      <path className="rig-gold" d="M-16 70h10v9h-10ZM-16 98h10v9h-10Z" />
      <path className="cast-paper" d="M-16 84h10v9h-10Z" />
      <rect className="cast-paper" x="-6" y="62" width="40" height="56" rx="4" />
      <rect className="r3-leather" x="-11" y="59" width="40" height="57" rx="5" />
      <path className="r3-spine" d="M22 60v55" />
      <path className="r3-strap" d="M-11 89h40" />
      <rect className="rig-gold" x="3" y="81" width="24" height="17" rx="3.500" />
      <path className="r3-dial" d="M9 85v9M15 85v9M21 85v9" />
    </g>
  )
}
function Secretary({ mood }: LookPart) {
  if (mood === 'near') return <Diary open />
  if (leftBusy(mood)) return null
  return (
    <g className="cast-held">
      <g transform="rotate(-7 10 88)"><Diary /></g>
      <Grip d="M31 92c-9 12-22 14-31 8" />
    </g>
  )
}
const Back29 = ({ mood }: LookPart) => (leftBusy(mood) && mood !== 'near' ? <g transform="translate(-6 -8) rotate(-24 10 88)"><Diary /></g> : null)

/** One long, unhurried blink; then the look of somebody who has read tomorrow. */
const Knowing = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <g className="r3-slow">
          <circle className="muc-white" cx={cx} cy="65" r="13" />
          <circle className="muc-dark" cx={cx + 3} cy="66" r="6.500" />
          <circle className="muc-white" cx={cx + 5} cy="63" r="2.200" />
          <path className="rig-lid" d={`M${cx - 13} 61q13-5 26 0`} />
        </g>
        <path className="muc-line r3-slow-shut" d={`M${cx - 11} 64q11 9 22 0`} />
        <path className="rig-lid" d={`M${cx + (cx > 60 ? 12 : -12)} 61l${cx > 60 ? 7 : -7}-5`} />
      </g>
    ))}
  </g>
)
const Dimple = () => <path className="muc-line muc-line-thin" d="M51 84q9 7 19-1m-2-4 4 7" />

export const LOOKS: Record<number, RigLook> = {
  21: {
    id: 21,
    slot: 'neck',
    tweak: { slant: -3, gaze: [0, 0.35], tempo: 1.6 },
    brows: [[-2, -13], [-2, 13]],
    mouths: { smile: 'wobble' },
    face: { eyes: 'none', mouth: 'none', arms: [HOLD_L, HOLD_R], front: 'both', brows: [[-8, -25], [-8, 25]], blush: 'big', Eyes: Pleading, Extra: Quiver, motion: 'r3-tremble' },
    near: { eyes: 'happy', mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Lanyard,
    Back: Pen,
  },
  22: {
    id: 22,
    slot: 'hand',
    tweak: { lid: 0.1, tempo: 1.1 },
    brows: [[-1, 0], [-1, 0]],
    face: { eyes: 'none', mouth: 'none', arms: [arm('M29 84C14 84 8 76 9 68', 9, 66), DOWN_R], brows: [[-2, 0], [-2, 0]], blush: 'none', Eyes: Vacant, Extra: Corporate },
    near: { eyes: 'closed', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'big', Extra: Crooked },
    Item: Held22,
    Back: Shoulder22,
  },
  23: {
    id: 23,
    slot: 'hand',
    tweak: { lid: 0.24, slant: -2, gaze: [0.6, 0.2], tempo: 0.75 },
    face: { eyes: 'none', mouth: 'none', arms: [arm('M29 90C22 94 22 98 30 94', 31, 92), DOWN_R], brows: [[-5, -8], [-5, 8]], Eyes: Shifty, Extra: Psst },
    near: { eyes: 'closed', brows: [[2, -10], [2, 10]], mouth: 'o', arms: [DOWN_L, DOWN_R] },
    Item: Held23,
    Back: Back23,
  },
  24: {
    id: 24,
    slot: 'neck',
    tweak: { lid: 0.24, slant: 1.500, gaze: [0, 0.6], tempo: 0.85 },
    mouths: { smile: 'smirk', grin: 'smirk' },
    face: { eyes: 'open', lid: 0.5, gaze: [0, 1.15], brows: [[-7, -9], [-7, 9]], mouth: 'frown', arms: [HIP_L, HIP_R], blush: 'none', lift: -8, Extra: Chin },
    // Shy, for once: it holds one cup out and looks somewhere else.
    near: { eyes: 'open', lid: 0.22, slant: -3, gaze: [-0.9, 0.3], brows: [[-2, -12], [-2, 12]], mouth: 'smile', arms: [DOWN_L, arm('M91 84c10 2 18-1 21-9', 112, 75)], blush: 'big' },
    Item: Tie,
  },
  25: {
    id: 25,
    slot: 'head',
    tweak: { lid: 0.3, slant: -1, tempo: 0.55 },
    brows: [[1, 5], [1, -5]],
    mouths: { smile: 'flat', grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[2, -4], [-8, 12]], Eyes: HalfAwake, Extra: Snore },
    near: { eyes: 'open', lid: 0.3, slant: -3, gaze: [0, 0.2], brows: [[-2, -9], [-2, 9]], mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Item: Guard,
    Back: Back25,
  },
  26: {
    id: 26,
    slot: 'hand',
    tweak: { lid: 0.28, slant: -3, tempo: 0.6 },
    brows: [[-3, -7], [-3, 7]],
    face: { eyes: 'happy', brows: [[-8, -12], [-8, 12]], mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'big', Extra: Whistle, motion: 'r3-whistle' },
    near: { eyes: 'closed', brows: [[-2, -8], [-2, 8]], mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Held26,
    Back: Back26,
  },
  27: {
    id: 27,
    slot: 'hand',
    tweak: { lid: 0.16, slant: 2.500, gaze: [0, 0.4], tempo: 0.8 },
    brows: [[1, 8], [1, -8]],
    mouths: { smile: 'flat', grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[-2, 10], [-2, -10]], blush: 'none', Eyes: Flash, Extra: Smirk27 },
    near: { eyes: 'closed', brows: [[-3, -6], [-3, 6]], mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Held27,
    Back: Back27,
  },
  28: {
    id: 28,
    slot: 'neck',
    tweak: { lid: 0.36, slant: -4, tempo: 0.65 },
    brows: [[0, -10], [0, 10]],
    mouths: { smile: 'flat', grin: 'smile', open: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[-2, -14], [-2, 14]], blush: 'none', Eyes: Bags, Extra: Weak },
    near: { eyes: 'happy', mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Pillow,
  },
  29: {
    id: 29,
    slot: 'around',
    tweak: { lid: 0.2, gaze: [0.5, -0.1], tempo: 0.75 },
    brows: [[-1, 0], [-4, 8]],
    mouths: { grin: 'smirk' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[0, -4], [-7, 12]], Eyes: Knowing, Extra: Dimple },
    near: { eyes: 'open', lid: 0.24, gaze: [0.5, -1], brows: [[-4, -8], [-4, 8]], mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Secretary,
    Back: Back29,
  },
}
