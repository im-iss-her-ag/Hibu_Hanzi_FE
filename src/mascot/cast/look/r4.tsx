// Realm 4, Tiên Môn: a bamboo broom, a scarf that streams against the wind, the horsetail whisk, a pill furnace worn
// on the head, a tube of fortune sticks, a mossy meditation cushion, a yellow talisman and a lightning rod.
import type { LookPart } from '../types'
import type { SoulMood } from '../../soul/rig'
import { DOWN_L, DOWN_R, type Arm } from '../../shape'
import { FIST_L, FIST_R, type RigLook } from '../../soul/rig'
import { Grip, inWind, oneOf } from './kit'
import './r4.css'

/** A tentacle drawn some place of its own. */
const arm = (d: string, x: number, y: number): Arm => [d, x, y]

// ---------- 031 Đệ Tử Quét Sân ----------

/** A bamboo broom taller than the one who sweeps; drawn upright, handle at x = 0, twigs reaching y = 134. */
function Broom() {
  return (
    <g>
      <path className="r4-bamboo" d="M0-18V98" />
      <path className="r4-node" d="M-5 6H5M-5 40H5M-5 72H5" />
      <path className="rig-straw r4-twigs" d="M-8 94H8l15 36-7-3-3 8-6-6-5 8-5-8-6 6-3-8-7 3Z" />
      <path className="rig-straw-line" d="M-2 104-9 125M2 104l7 21M0 106v19" />
      <path className="r4-tie" d="M-9 95H9M-10 102h20" />
    </g>
  )
}
/** The one leaf it has not noticed. */
const Leaf = ({ x, y, turn }: { x: number; y: number; turn: number }) => (
  <path className="r4-leaf" transform={`translate(${x} ${y}) rotate(${turn})`} d="M0 0q8-10 19 0-11 10-19 0Zm0 0h-5" />
)
function Sweeper({ mood, free }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <path className="r4-bamboo" d="M60 90v24" />
        <path className="r4-node" d="M55 103h10" />
        <path className="rig-straw r4-twigs" d="M52 114h16l15 18-9-2-4 6-6-4-6 5-5-7-9 2Z" />
        <path className="r4-tie" d="M52 115h16" />
        <Grip d="M29 90c6 8 18 8 31 6M91 90c-6 8-18 8-31 6" />
        <Leaf x={96} y={130} turn={-8} />
        <Leaf x={104} y={123} turn={-32} />
        <Leaf x={112} y={130} turn={10} />
        <Leaf x={33} y={20} turn={-24} />
      </g>
    )
  }
  return (
    <g>
      <Leaf x={33} y={20} turn={-24} />
      {free && (
        <g className={oneOf(mood, 'happy', 'wave', 'proud') ? 'r4-sweep' : 'cast-held'}>
          <g transform="translate(117 0) rotate(3 0 98)"><Broom /></g>
          <Grip d="M94 95c10 8 22 8 30 0" />
        </g>
      )}
    </g>
  )
}
const Back31 = ({ mood, free }: LookPart) => (free || mood === 'near' ? null : <g transform="translate(74 -2) rotate(34 0 70)"><Broom /></g>)

/** Holding it in with everything it has. */
const Strain = () => (
  <g>
    <path className="muc-line" d="m33 56 18 9-18 8M87 56l-18 9 18 8" />
    <path className="muc-line muc-line-thin" d="m34 49 14 4M86 49l-14 4" />
  </g>
)
const Cheeks = () => (
  <g>
    {[24, 96].map((cx) => (
      <g key={cx}>
        <circle className="cast-ink" cx={cx} cy="83" r="14" />
        <circle className="muc-cheek" cx={cx} cy="83" r="10" />
      </g>
    ))}
    <path className="muc-line muc-line-thin" d="M53 87q3-4 7 0t7 0" />
    <g className="r4-steam">
      <circle cx="56" cy="-4" r="7" />
      <circle cx="68" cy="-10" r="9" />
      <circle cx="46" cy="-16" r="6" />
    </g>
  </g>
)

// ---------- 032 Vô Ảnh Khách ----------

/** Two loose ends and the wrap round the neck. `.cast-scarf` can be left behind by its trick (trick/r4.ts). */
function Scarf({ mood }: LookPart) {
  return (
    <g className="cast-scarf">
      {mood === 'near' ? (
        // For once nothing is moving: the tails lie on the floor on both sides.
        <>
          <path className="cast-violet-2" d="M84 98c10 8 12 24 24 27l16-2-7 8 8 7c-14 3-28 1-36-8-8-10-14-20-13-30Z" />
          <path className="cast-violet" d="M36 96C30 112 26 124 8 124l-18-4 6 10-10 6c14 6 32 6 42-2 12-9 20-22 24-34Z" />
        </>
      ) : (
        <g className={inWind(mood) ? 'cast-whip' : 'cast-flow'}>
          {inWind(mood) ? (
            <path className="cast-violet" d="M36 90C14 86-6 96-40 84l8 11-10 8c28 8 52-1 78 4Z" />
          ) : (
            <>
              <path className="cast-violet-2" d="M35 98c-11 4-17 14-29 13l-17 4 9 8-3 11c14-2 19-10 29-9 10-1 18-10 22-19Z" />
              <path className="cast-violet" d="M36 89C20 92 13 73-3 74c-9 0-16 6-27 0l7 13-10 10c14 4 19-4 29 0 12 5 19 17 40 12Z" />
            </>
          )}
        </g>
      )}
      <path className="cast-violet" d="M27 90q33 14 66 0l3 11q-36 19-72 0Z" />
      <path className="cast-fold" d="M30 98q30 13 60 0" />
    </g>
  )
}

/** Here first: two narrow eyes out of the smoke. */
const Eyes32 = () => (
  <g className="cast-first">
    <path className="muc-white" d="M30 58q15-1 26 10-15 8-26-10ZM90 58q-15-1-26 10 15 8 26-10Z" />
    <circle className="muc-dark" cx="46" cy="66" r="4.500" />
    <circle className="muc-dark" cx="78" cy="66" r="4.500" />
  </g>
)
/** ...and the mouth 400 ms behind them, out of the last of it. */
const Mouth32 = () => (
  <g className="cast-late">
    <path className="muc-line muc-line-thin" d="M55 83q10 4 17-5" />
    <path className="cast-wisp" d="M76 84q7-3 5-9M46 85q-6 0-7-5" />
  </g>
)

// ---------- 033 Đạo Trưởng Tuỳ Duyên ----------

/** Drawn a little in from the hand's side: on Hôm nay the words start right beside the seat. */
function Whisk() {
  return (
    <g transform="translate(-6 0)">
      <path className="muc-brush-stick" d="M99 113 110 36" />
      <g className="cast-plume">
        <path className="cast-paper" d="M106 34c0-19 17-24 24-11 6 12 0 26 1 45 1 15 3 23 7 32-9-1-13-7-15-15 0 8 0 14 3 21-9-5-13-17-13-30 0-11 1-19-1-28-1-6-3-10-6-14Z" />
        <path className="cast-rule" d="M113 33c10-5 15 5 14 20-1 15 0 27 4 38M112 36c5 1 8 9 7 20-1 12-1 21 1 31" />
      </g>
      <path className="cast-jade" d="m104 31 13 2-1 9-13-2Z" />
    </g>
  )
}
function Held33({ mood, free }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <g transform="translate(8 6) rotate(-82 108 108)"><Whisk /></g>
        <Grip d="M29 93c-2 12 6 18 18 16" />
      </g>
    )
  }
  return free ? (
    <g className={oneOf(mood, 'nag', 'angry') ? 'cast-tap' : 'cast-held'}>
      <Whisk />
      <Grip d="M93 97c6-3 11-1 15 6" />
    </g>
  ) : null
}
/** Hands busy: over the other shoulder. */
const Shouldered = ({ mood, free }: LookPart) => (free || mood === 'near' ? null : <g transform="translate(120 -2) scale(-1 1) rotate(20 100 80)"><Whisk /></g>)

/** Three quarters shut, on something very far away. */
const Far = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <path className="muc-white" d={`M${cx - 13} 65h26c-3 12-23 12-26 0Z`} />
        <circle className="muc-dark" cx={cx} cy="67.500" r="3.400" />
        <path className="rig-lid" d={`M${cx - 15} 64.500h30`} />
      </g>
    ))}
  </g>
)
/** An old sage's brows: long, white, and hanging past the eyes. */
const Brows33 = () => <path className="cast-brows" d="M56 52c-9-8-23-8-29 1-4 6-5 13-11 17M64 52c9-8 23-8 29 1 4 6 5 13 11 17" />
/** Not a clue which way: a wobbly smile and the drop that goes with it. */
const Lost = () => (
  <g>
    <Brows33 />
    <path className="muc-line muc-line-thin" d="M50 85q5 4 10 0t11-1" />
    <path className="rig-sweat" d="M22 36c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13Z" />
    <path className="r4-scratch" d="M72 17l-5-6M82 13l-1-8M93 15l4-7" />
  </g>
)

// ---------- 034 Đan Sư Nổ Lò ----------

/** A three-legged bronze furnace, gone green, its own little fire under it. */
function Furnace({ candy }: { candy?: boolean }) {
  return (
    <g>
      {!candy && <path className="r4-flame" d="M45 21q2-9 7-10 0 6 4 7 1-9 7-13 0 8 5 10 3-4 5-6 4 8 1 13Z" />}
      <path className="r4-bronze-leg" d="M38 8l-6 16M60 14v10M82 8l6 16" />
      <path className="r4-bronze" d="M30-14h60c4 12 0 30-14 33q-16 4-32 0C30 16 26-2 30-14Z" />
      <path className="r4-bronze-ear" d="M33-15q-15-4-10 9 3 5 9 3M87-15q15-4 10 9-3 5-9 3" />
      {candy && (
        <g>
          {[[42, -19, 'rig-red'], [55, -23, 'rig-gold'], [68, -20, 'rig-cream'], [79, -18, 'rig-red'], [49, -14, 'rig-cream'], [62, -14, 'rig-red'], [73, -13, 'rig-gold']].map(([cx, cy, c]) => <circle key={cx as number} className={`${c} r4-candy`} cx={cx} cy={cy} r="6.500" />)}
        </g>
      )}
      <path className="r4-rim" d="M28-14h64" />
      <path className="rig-gold-line" d="M32-3q28 7 56 0" />
      <circle className="rig-gold" cx="60" cy="9" r="4.500" />
    </g>
  )
}
function Alchemist({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <g transform="translate(0 108)"><Furnace candy /></g>
        <Grip d="M29 92c-8 14-2 24 12 24M91 92c8 14 2 24-12 24" />
      </g>
    )
  }
  const boom = oneOf(mood, 'own', 'angry', 'scared', 'splat', 'dizzy')
  return (
    <g>
      <g className={boom ? 'r4-rattle' : 'cast-bob'} transform={mood === 'sad' ? 'rotate(-9 60 20)' : undefined}>
        <Furnace />
        {boom && <path className="r4-lidflies" d="M36-32q24-14 48 0ZM55-39q5-8 10 0" />}
      </g>
      {mood !== 'back' && (
        <g className={boom ? 'r4-smoke r4-smoke-big' : 'r4-smoke'}>
          <circle cx="72" cy="-25" r="6" />
          <circle cx="83" cy="-32" r="8" />
          <circle cx="46" cy="-27" r="5" />
        </g>
      )}
    </g>
  )
}
/** Black with soot, all but the eyes. */
const Soot = () => (
  <g>
    <path className="r4-soot" d="M27 62l5-10-6-6 12-1 1-12 9 8 7-12 6 11 10-8 2 12 12-2-4 11 13 4-8 8 10 9-11 4 6 12-13-1-1 11-11-7-7 10-7-9-10 7-2-11-13 1 6-11-11-5 9-7Z" />
    <g className="muc-eyes">
      {[45, 75].map((cx) => (
        <g key={cx}>
          <circle className="muc-white" cx={cx} cy="63" r="12.500" />
          <circle className="muc-dark" cx={cx} cy="63" r="4" />
        </g>
      ))}
    </g>
    <path className="r4-teeth" d="M52 85q8-4 16 0-2 8-8 8t-8-8Z" />
    <g className="r4-cough">
      <circle cx="84" cy="84" r="4" />
      <circle cx="96" cy="76" r="6" />
    </g>
  </g>
)
/** One candy stored in the cheek. */
const InCheek = () => (
  <g>
    <circle className="cast-ink" cx="28" cy="83" r="12" />
    <circle className="muc-cheek" cx="28" cy="83" r="8.500" />
    <path className="muc-line muc-line-thin" d="M50 84q8 8 17-2" />
  </g>
)

// ---------- 035 Thầy Toán Số ----------

function Sticks() {
  return (
    <g>
      <g className="r4-fan">
        {[-28, -14, 0, 14, 28].map((a, i) => (
          <g key={a} transform={`rotate(${a} 10 92)`}>
            <path className="r4-stick" d={`M10 92V${i === 3 ? 26 : 42}`} />
            <path className="r4-stick-tip" d={`M10 ${i === 3 ? 26 : 42}v7`} />
          </g>
        ))}
      </g>
      <path className="r4-tube" d="M-7 70h34l-3 48q-1 5-6 5H2q-5 0-6-5Z" />
      <path className="r4-tube-rim" d="M-8 70h36" />
      <path className="r4-band" d="M-6 88h32v14H-5Z" />
      <text className="r4-gua" x="10" y="100">卦</text>
    </g>
  )
}
/** Moods that lift the left tentacle: the tube is tucked behind instead. */
const leftBusy = (mood: SoulMood) =>
  oneOf(mood, 'own', 'cheer', 'oops', 'scorn', 'nag', 'pout', 'back', 'scared', 'zoom', 'splat', 'charge', 'proud', 'shy', 'munch', 'read', 'angry', 'sad')
function Seer({ mood }: LookPart) {
  if (mood === 'near') {
    // Pick-up sticks with its own oracle.
    return (
      <g>
        <path className="r4-stick" d="M16 132 74 114M34 112l52 22M50 134l20-26M68 130l46-12M26 122l60 4M80 110l18 24" />
        <path className="r4-stick-tip" d="m16 132 7-2M34 112l7 3M114 118l-7 2M98 134l-4-6" />
        <path className="r4-stick" d="M62 86 98 78" />
        <path className="r4-stick-tip" d="m98 78-8 2" />
      </g>
    )
  }
  return leftBusy(mood) ? null : (
    <g className="cast-held">
      <g transform="rotate(-9 10 96)"><Sticks /></g>
      <Grip d="M30 93c-10 10-24 16-38 8" />
    </g>
  )
}
const Back35 = ({ mood }: LookPart) => (leftBusy(mood) && mood !== 'near' ? <g transform="translate(96 -16) rotate(28 10 92)"><Sticks /></g> : null)

/** Eyes shut, lips going, the sum running down the joints of a tentacle. */
const Reckon = () => (
  <g>
    <path className="muc-line" d="M35 65q9 7 18 0M67 65q9 7 18 0" />
    <ellipse className="muc-mouth-open r4-mutter" cx="62" cy="85" rx="5" ry="4" />
    <g className="r4-joints">
      <circle cx="15" cy="92" r="3.600" />
      <circle cx="8" cy="82" r="3.600" />
      <circle cx="10" cy="70" r="3.600" />
      <circle cx="17" cy="60" r="3.600" />
    </g>
    <path className="cast-wisp" d="M76 82q7-2 6-9M82 89q8 0 11-6" />
  </g>
)

// ---------- 036 Lão Tổ Bế Quan ----------

/** A round straw cushion nobody has lifted in five hundred years. */
const Cushion = () => (
  <g>
    <path className="rig-straw r4-mat" d="M-8 118c0-9 30-15 68-15s68 6 68 15v7c0 9-30 15-68 15s-68-6-68-15Z" />
    <path className="rig-straw-line" d="M-8 119c10 18 126 18 136 0M18 116c18 7 66 7 84 0M0 128l8-9M24 136l5-10M96 136l-5-10M120 128l-8-9" />
    <path className="r4-moss" d="M-9 117q1-12 12-9 4-9 13-3 9-2 9 8-7 1-9 6-6-3-10 1-5-4-15-3ZM94 108q3-8 11-4 7-6 12 3 12 0 11 11-9-1-13 4-4-6-10-3-4-7-11-11Z" />
    <path className="r4-stalk" d="M116 108v-10M10 110l-3-9" />
    <path className="rig-red" d="M107 99q2-12 11-11t8 12Z" />
    <circle className="rig-cream" cx="113" cy="94" r="2" />
    <circle className="rig-cream" cx="120" cy="96" r="1.600" />
    <Leaf x={6} y={101} turn={-115} />
    <Leaf x={8} y={103} turn={-55} />
  </g>
)
const Moss = () => (
  <g>
    <path className="r4-moss" d="M40 22q-3-10 8-10 0-10 12-9 12-1 12 9 11 0 8 10-6-3-9 3-5-5-11 0-6-6-11-1-4-4-9-2Z" />
    <path className="r4-stalk" d="M60 5V-7" />
    <Leaf x={60} y={-6} turn={-150} />
    <Leaf x={60} y={-8} turn={-28} />
  </g>
)
function Elder({ mood }: LookPart) {
  return (
    <g>
      <Moss />
      {mood === 'near' && (
        // The one who kept it company all along.
        <g>
          <g className="r4-spider">
            <path className="cast-wisp" d="M104 34v30" />
            <circle className="muc-dark" cx="104" cy="70" r="7" />
            <path className="r4-legs" d="m98 68-7-5M98 72l-8 2M99 75l-6 7M110 68l7-5M110 72l8 2M109 75l6 7" />
            <circle className="muc-white" cx="101.500" cy="69" r="2" />
            <circle className="muc-white" cx="106.500" cy="69" r="2" />
          </g>
          <path className="rig-steam" d="M32 92c-3-4 3-6 0-10M41 92c-3-4 3-6 0-10" />
          <path className="rig-cream" d="M24 98h25q-1 16-12.500 16T24 98Z" />
          <Grip d="M29 93c-8 14 2 22 12 20" />
        </g>
      )}
    </g>
  )
}
/** One eye has not come out of seclusion yet, and a spider has moved in. */
const Cobweb = () => (
  <g>
    <path className="muc-line" d="M33 66h21" />
    <circle className="muc-white" cx="76" cy="66" r="12" />
    <circle className="muc-dark" cx="75" cy="69" r="6" />
    <path className="r4-heavy" d="M63 66a13 13 0 0 1 26 0Z" />
    <path className="rig-lid" d="M62 66h28M31 66h25" />
    <path className="r4-web" d="M112 14 62 58M112 14 96 92M112 14 82 52M112 14 108 74M94 30q4 8 13 9t3 11M82 41q5 13 20 14t4 17M71 50q7 17 26 18t3 18" />
    <path className="muc-line muc-line-thin" d="M50 88q5-4 10 0t10 0" />
    <g className="r4-dust">
      <circle cx="24" cy="30" r="3" />
      <circle cx="44" cy="12" r="2.400" />
      <circle cx="98" cy="54" r="2.600" />
      <circle cx="14" cy="58" r="2" />
      <circle cx="66" cy="36" r="2" />
    </g>
  </g>
)

// ---------- 037 Phù Sư Tay Mực ----------

/** Yellow paper with the only charm it knows: its own character. */
function Charm({ up }: { up?: boolean }) {
  return (
    <g transform={up ? 'translate(16 -10) rotate(26 60 14)' : undefined}>
      <g className={up ? undefined : 'r4-charm'}>
        <path className="r4-paper" d="M45-17q9-6 16-1t15-2l-2 63q-7 4-14 1t-13 2Z" />
        <path className="rig-red-line" d="M51-11h19M60-11v-5M52 37q8 5 17 0" />
        <text className="r4-fu" x="60" y="25">符</text>
      </g>
    </g>
  )
}
/** Spare slips tucked in at the side. */
const Slips = () => (
  <g>
    {[-34, -12, 10].map((a) => (
      <g key={a} transform={`rotate(${a - 58} 28 98)`}>
        <path className="r4-paper" d="M21 58h14v40H21Z" />
        <path className="rig-red-line" d="M28 63v14M24 67h8" />
      </g>
    ))}
  </g>
)
function Talisman({ mood }: LookPart) {
  return (
    <g>
      <Charm up={oneOf(mood, 'near', 'wave', 'cheer', 'zoom', 'scared')} />
      {mood === 'near' ? (
        // The first one it ever wrote, creased and crooked, kept.
        <g transform="rotate(-6 60 108)">
          <path className="r4-paper" d="M41 93l9 2 8-3 9 3 12-2-2 16 3 17-11-2-9 3-10-3-9 2 2-16Z" />
          <path className="r4-shaky" d="M49 103q6 3 12-1t9 2M58 99q4 9-1 21M49 114q9-4 14 1t8-2" />
          <Grip d="M30 93c-6 14 2 22 14 18M90 93c6 14-2 22-14 18" />
        </g>
      ) : <Slips />}
    </g>
  )
}
/** A brush clamped crosswise, both eyes on the tip of it. */
const BrushBite = () => (
  <g>
    {[[44, 1], [76, -1]].map(([cx, side]) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="64" r="13" />
        <circle className="muc-dark" cx={cx + side * 6} cy="68" r="6.500" />
        <circle className="muc-white" cx={cx + side * 6 + 2} cy="66" r="2" />
      </g>
    ))}
    <path className="muc-brush-stick" d="M6 89h94" />
    <path className="muc-brush-ferrule" d="M97 89h8" />
    <path className="r4-tip" d="M104 82c10 0 17 4 24 7-7 3-14 7-24 7q-5-7 0-14Z" />
    <path className="r4-drip" d="M126 92c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8Z" />
    <path className="r4-lips" d="M48 89q5-8 12-3 7-5 12 3-5 9-12 6-7 3-12-6Z" />
    <path className="rig-red-line" d="M50 89h20" />
  </g>
)

// ---------- 038 Kẻ Độ Kiếp ----------

function Rod({ mood }: { mood: SoulMood }) {
  const hit = oneOf(mood, 'own', 'scared', 'angry', 'dizzy', 'splat', 'charge')
  return (
    <g>
      <path className="r4-wire" d="M62 4c30 2 50 30 46 62s6 40 8 58" />
      <path className="r4-clip" d="M110 126h13M113 131h7" />
      <g transform={mood === 'sad' ? 'rotate(24 60 12)' : mood === 'near' ? 'rotate(-20 60 12)' : undefined}>
        <path className="r4-rod" d="M60 12v-28" />
        <circle className="cast-silver" cx="60" cy="-19" r="6" />
        <path className="r4-coil" d="M52-6q8 5 16 0M52 2q8 5 16 0" />
        <path className="r4-base" d="M48 16q12-12 24 0Z" />
        {hit ? (
          <g className="r4-zap">
            <path className="r4-bolt" d="M38-30 49-21h-7l10 8M82-30 71-21h7L68-13M30-10l12 2M90-10l-12 2" />
          </g>
        ) : <path className="r4-spark" d="m76-22 7-4-3 7 8-2" />}
      </g>
    </g>
  )
}
function Tribulation({ mood }: LookPart) {
  return (
    <g>
      <Rod mood={mood} />
      {mood === 'near' && (
        // The tree it keeps apologising to, bandaged, under its arm.
        <g>
          <path className="r4-trunk" d="M14 132V92M14 110 2 98M14 100l10-9" />
          <path className="r4-leafball" d="M-6 92q-10-12 3-18 0-14 16-12 14-6 18 8 12 6 2 18-8-2-11 3-8-5-13 2-7-6-15-1Z" />
          <path className="r4-bandage" d="m8 112 12 8M20 111 8 121" />
          <Grip d="M32 96c-4 10-16 14-26 6" />
        </g>
      )}
    </g>
  )
}
/** Every hair on end, and a firework in each eye, never both at once. */
const Zapped = () => (
  <g>
    <path className="r4-hair" d="M38 30 20 14M46 20 36-4M74 20 84-4M82 30l18-16M31 44 10 36M89 44l21-8" />
    {[44, 76].map((cx, i) => (
      <path key={cx} className={`r4-star r4-star-${i}`} d={`M${cx} 49l4.500 9 10-3-6 9 7 8-11-1-3 11-4-10-10 4 6-10-8-7 11-1Z`} />
    ))}
    <path className="muc-mouth-open" d="m42 84 7-4 6 5 6-5 6 5 7-4 4 4q-4 12-19 12T42 84Z" />
    <g className="r4-steam">
      <circle cx="20" cy="4" r="6" />
      <circle cx="100" cy="6" r="7" />
    </g>
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  31: {
    id: 31,
    slot: 'hand',
    tweak: { slant: -1, tempo: 1.45 },
    brows: [[-3, 7], [-3, -7]],
    mouths: { smile: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [FIST_L, FIST_R], blush: 'none', Eyes: Strain, Extra: Cheeks, motion: 'r4-strain' },
    near: { eyes: 'closed', brows: [[-2, -8], [-2, 8]], mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big', lift: -4 },
    Item: Sweeper,
    Back: Back31,
  },
  32: {
    id: 32,
    slot: 'neck',
    tweak: { lid: 0.22, slant: 3.500, gaze: [0.9, 0], tempo: 1.7 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Eyes: Eyes32, Extra: Mouth32 },
    // Standing still, all here at once, a hand half up: waiting for somebody to say hello first.
    near: { eyes: 'open', gaze: [0, 0.1], brows: [[-4, -10], [-4, 10]], mouth: 'smile', arms: [DOWN_L, arm('M91 84c12 0 19-7 18-18', 109, 64)], blush: 'big' },
    Item: Scarf,
    blink: true,
  },
  33: {
    id: 33,
    slot: 'hand',
    tweak: { lid: 0.26, slant: -1, gaze: [0.15, -0.65], tempo: 0.55 },
    face: { eyes: 'none', mouth: 'smile', arms: [DOWN_L, DOWN_R], Eyes: Far, Extra: Brows33 },
    // Scratching its head over which way it is.
    near: { eyes: 'open', lid: 0.18, gaze: [-0.9, -0.4], mouth: 'none', arms: [DOWN_L, arm('M92 80c22-12 18-48-6-52', 85, 27)], front: 'right', Extra: Lost },
    Item: Held33,
    Back: Shouldered,
  },
  34: {
    id: 34,
    slot: 'head',
    tweak: { slant: -2, tempo: 1.55 },
    mouths: { smile: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [arm('M29 82C15 82 7 74 8 62', 8, 60), arm('M91 82c14 0 22-8 21-20', 112, 60)], blush: 'none', Eyes: Soot },
    near: { eyes: 'happy', mouth: 'none', arms: [DOWN_L, DOWN_R], Extra: InCheek },
    Item: Alchemist,
  },
  35: {
    id: 35,
    slot: 'around',
    tweak: { lid: 0.3, slant: 1, gaze: [0.35, -0.6], tempo: 0.7 },
    brows: [[0, -4], [-3, 10]],
    face: { eyes: 'none', mouth: 'none', arms: [arm('M29 88C12 100 2 80 17 60', 18, 58), DOWN_R], brows: [[-6, -10], [-6, 10]], Eyes: Reckon },
    near: { eyes: 'open', lid: 0.45, gaze: [-0.2, 1], mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Seer,
    Back: Back35,
  },
  36: {
    id: 36,
    slot: 'head',
    tweak: { lid: 0.42, slant: -2, tempo: 0.45 },
    brows: [[1, -9], [1, 9]],
    mouths: { smile: 'flat', grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Eyes: Cobweb },
    near: { eyes: 'open', lid: 0.2, slant: -3, gaze: [1, 0.1], brows: [[-3, -10], [-3, 10]], mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Item: Elder,
    Back: Cushion,
  },
  37: {
    id: 37,
    slot: 'head',
    tweak: { lid: 0.18, slant: 2.500, gaze: [0, 0.3], tempo: 0.85 },
    brows: [[0, 9], [0, -9]],
    mouths: { smile: 'flat', grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[1, 14], [1, -14]], Eyes: BrushBite },
    near: { eyes: 'closed', brows: [[-2, -8], [-2, 8]], mouth: 'smile', arms: [DOWN_L, DOWN_R], blush: 'big' },
    Item: Talisman,
  },
  38: {
    id: 38,
    slot: 'head',
    tweak: { lid: 0.08, slant: -4, gaze: [0.1, -1], tempo: 1.5 },
    brows: [[-2, -16], [-2, 16]],
    mouths: { smile: 'wobble' },
    face: { eyes: 'none', mouth: 'none', arms: [arm('M29 82C14 84 4 78 3 66', 3, 64), arm('M91 82c15 2 25-4 26-16', 117, 64)], blush: 'none', Eyes: Zapped, motion: 'r4-jolt' },
    near: { eyes: 'open', lid: 0.2, slant: -4, gaze: [-1, 0.4], brows: [[-2, -16], [-2, 16]], mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Item: Tribulation,
  },
}
