// Realm 2, Xóm: one squid, one street. Cô Giáo's ruler, the doctor's stethoscope, the driver's helmet, the barber's
// scissors and comb, the singer's cart speaker, the shipper's boxes, Dì's steelyard and the neighbour's door curtain.
import type { LookPart } from '../types'
import { CHEEK_L, CHEEK_R, CHIN_R, DOWN_L, DOWN_R, UP_L, type Arm } from '../../shape'
import { HIP_L, HIP_R, HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import { Grip, inWind, oneOf } from './kit'
import './r2.css'

/** Hands in front of what they hold: the lighter ink. */
const Palms = ({ at }: { at: readonly (readonly [number, number])[] }) => (
  <g className="r2-palms">{at.map(([x, y]) => <circle key={x} cx={x} cy={y} r="7.500" />)}</g>
)

// ---------- 011 Cô Giáo Phấn ----------

function Ruler() {
  return (
    <g>
      <rect className="cast-board" x="101" y="-8" width="15" height="122" rx="2.500" />
      <path className="cast-tick" d={Array.from({ length: 11 }, (_, i) => `M101 ${8 + i * 8}h${i % 2 ? 5 : 8}`).join('')} />
      <rect className="rig-red" x="101" y="-8" width="15" height="9" rx="2.500" />
    </g>
  )
}

/** In hand, and a tap of it when she nags. At her ease: glasses up, and a cake somebody left on the desk. */
function Held({ mood, free }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <path className="rig-glasses cast-frame" d="M32 33a11.500 9 0 0 1 23 0 11.500 9 0 0 1-23 0ZM65 33a11.500 9 0 0 1 23 0 11.500 9 0 0 1-23 0ZM55 32q5-4 10 0" />
        <g transform="translate(0 5)">
          <path className="rig-cream r2-edge" d="M41 105c2-9 36-9 38 0q3 3-1 6H42q-4-3-1-6Z" />
          <path className="rig-straw r2-straw-edge" d="M44 111h32l-4 17H48Z" />
          <path className="rig-red-line" d="M51 114v11M60 114v11M69 114v11" />
          <path className="r2-candle" d="M60 98v-9" />
          <path className="r2-flame" d="M60 75c5 6 6 10 0 12-6-2-5-6 0-12Z" />
        </g>
        <Palms at={[[39, 119], [81, 119]]} />
      </g>
    )
  }
  return free ? (
    <g transform="rotate(9 108 100)">
      <g className={oneOf(mood, 'nag', 'angry') ? 'cast-tap' : 'cast-held'}>
        <Ruler />
        <Grip d="M94 96c8-3 18-1 22 7" />
      </g>
    </g>
  ) : null
}
/** Hands busy: stuck down the back of her collar, like a sword. */
const Slung = ({ free }: LookPart) => (free ? null : <g transform="rotate(36 76 66) translate(-32 -4)"><Ruler /></g>)

/** The glasses have slid down her nose; the look comes over the top of them. */
const Slipped = () => (
  <g>
    <path className="cast-lens" d="M31 75h25v6a12.500 11 0 0 1-25 0ZM64 75h25v6a12.500 11 0 0 1-25 0Z" />
    <path className="rig-glasses cast-frame" d="M31 75h25v6a12.500 11 0 0 1-25 0ZM64 75h25v6a12.500 11 0 0 1-25 0ZM56 77q4-4 8 0M31 76l-9-9M89 76l9-9" />
  </g>
)

// ---------- 012 Bác Sĩ Ngòi ----------

function Scope({ mood }: LookPart) {
  const near = mood === 'near'
  return (
    <g>
      {/* In the ears, or at his ease round the neck. */}
      <path className="r2-tube" d={near ? 'M31 82c2 14 14 22 29 22s27-8 29-22' : 'M14 34c2 30 8 68 46 69 38-1 44-39 46-69'} />
      {!near && <g className="r2-eartip"><circle cx="15" cy="31" r="7" /><circle cx="105" cy="31" r="7" /></g>}
      {near ? (
        <g>
          {/* His own prescription, held out for you to read to him. */}
          <g transform="translate(0 5) rotate(-6 60 108)">
            <path className="cast-paper" d="M34 92h52v36H34z" />
            <path className="r2-scrawl" d="M40 100q3-7 6 0t6-2q3-4 4 3t8-3q4-6 5 2t10-3M41 110q5 4 8-2t7 3q4 4 6-4t6 3q2 3 9-3M42 120q4-6 7 0t9-2q3 5 8-1" />
          </g>
          <Palms at={[[37, 117], [83, 115]]} />
        </g>
      ) : (
        <g className={oneOf(mood, 'cheer', 'happy', 'think', 'own') ? 'r2-listen' : inWind(mood) ? 'r2-whirl' : 'r2-hang'}>
          <path className="r2-tube" d="M60 103c4 21 34 27 59-2" />
          <circle className="cast-silver" cx="120" cy="96" r="15" />
          <circle className="r2-drum" cx="120" cy="96" r="8" />
        </g>
      )}
    </g>
  )
}

/** One eye screwed up; the other one, to make up for it, twice the size. */
const Loupe = () => (
  <g>
    <path className="muc-line" d="m33 62 20 6-19 3" />
    <circle className="muc-white" cx="78" cy="62" r="20" />
    <circle className="muc-dark" cx="76" cy="64" r="11" />
    <circle className="muc-white" cx="80" cy="59" r="3.800" />
    <path className="muc-line" d="m31 50 24 8M62 38q16-13 33 1" />
  </g>
)
const SayAh = () => (
  <g>
    <ellipse className="muc-mouth-open r2-ah" cx="50" cy="88" rx="6.500" ry="8" />
    <path className="rig-tongue" d="M45.500 92c2-4 7-4 9 0q-4 6-9 0Z" />
  </g>
)

// ---------- 013 Tài Xế Vòng Vèo ----------

const Dome = () => (
  <g>
    <path className="rig-red r2-edge" d="M16 37C13 6 34-13 60-13s47 19 44 50C90 28 76 25 60 25S30 28 16 37Z" />
    <path className="r2-stripe" d="M27 9q33-20 66 0" />
    <path className="rig-red-2 r2-edge" d="M97 24c17 0 28 7 31 19-11-4-20-4-28-4Z" />
    <circle className="rig-cream" cx="27" cy="26" r="3.500" />
    <circle className="rig-cream" cx="93" cy="26" r="3.500" />
  </g>
)
/** Half a helmet, never buckled: the strap swings. */
function Helmet({ mood }: LookPart) {
  if (mood === 'near') {
    // Off, on the ground; and a street map with his own door marked on it, sought again.
    return (
      <g>
        <g transform="translate(-14 90) rotate(-14 30 20) scale(.5)"><Dome /></g>
        <path className="cast-paper" d="m26 96 23-6 22 6 23-6v32l-23 6-22-6-23 6Z" />
        <path className="r2-fold" d="M49 90v32M71 96v32" />
        <path className="r2-road" d="M33 104q10 8 22 0t16 8 18-6M40 120q4-10 18-9" />
        <path className="r2-route" d="M34 118q18-2 24-10t20-4" />
        <path className="rig-red" d="m74 104 9-8 9 8h-2.500v8h-13v-8Z" />
        <Palms at={[[31, 112], [90, 116]]} />
      </g>
    )
  }
  return (
    <g>
      <g className={inWind(mood) ? 'r2-whirl' : 'r2-swing'}>
        <path className="r2-strap" d="M21 33c-9 20-9 36-1 50" />
        <rect className="rig-gold" x="14" y="80" width="12" height="9" rx="2.500" />
      </g>
      <g transform={inWind(mood) ? 'translate(-4 -9) rotate(-13 60 20)' : mood === 'sad' ? 'translate(0 5)' : 'rotate(4 60 20)'}><Dome /></g>
    </g>
  )
}

/** Face to the front, both eyes on what is behind. */
const Behind = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="65" r="13" />
        <circle className="muc-dark" cx={cx + 6.500} cy="64" r="6.500" />
        <circle className="muc-white" cx={cx + 8.500} cy="62" r="1.800" />
        <path className="rig-lid" d={`M${cx - 11} 56.500h22`} />
      </g>
    ))}
    <path className="muc-line" d="M32 49h22M66 46q12-7 23-1" />
    <path className="muc-line muc-line-thin" d="M46 82q7 8 22 4" />
    {/* The wing mirror, and what is in it. */}
    <g className="r2-mirror">
      <path className="r2-stalk" d="m102 80 14-18" />
      <ellipse className="cast-silver" cx="122" cy="52" rx="19" ry="14" />
      <ellipse className="r2-glass" cx="122" cy="52" rx="14.500" ry="9.500" />
      <g className="muc-white"><circle cx="116" cy="52" r="4.500" /><circle cx="128" cy="52" r="4.500" /></g>
      <g className="muc-dark"><circle cx="118" cy="52" r="2.400" /><circle cx="130" cy="52" r="2.400" /></g>
    </g>
  </g>
)

// ---------- 014 Thợ Cắt Lẹm ----------

const CAP = (
  <g>
    <path className="r2-jade" d="M25 26C20 2 44-12 68-10c22 2 36 16 30 30-14-6-32-7-48-3-11 3-18 8-25 9Z" />
    <path className="r2-jade-2" d="M26 25c-11-1-20 4-23 12 12 1 24-3 34-12Z" />
    <path className="r2-seam" d="M62-9q-9 10-10 25M62-9q14 8 20 23" />
    <circle className="r2-jade-2" cx="62" cy="-11" r="4.500" />
  </g>
)
/** A cap (since the one time he did his own), the scissors on one fin, the comb in the other. */
function Kit({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <g transform="translate(14 102) scale(.76)">{CAP}</g>
        <Palms at={[[34, 112], [87, 112]]} />
      </g>
    )
  }
  const busy = oneOf(mood, 'cheer', 'own', 'happy', 'nag', 'zoom') ? ' r2-snip' : ''
  return (
    <g>
      {CAP}
      {/* Comb */}
      <g transform="translate(13 30) rotate(-52)">
        <path className="rig-gold r2-straw-edge" d="M-24-7h40c4 0 6 3 6 7h-46Z" />
        <path className="r2-teeth" d="M-21 1v12M-15 1v12M-9 1v12M-3 1v12M3 1v12M9 1v12M15 1v12" />
      </g>
      {/* Scissors, ready. */}
      <g transform="translate(108 26) rotate(32)">
        <g className={`r2-blade${busy}`}>
          <path className="cast-silver" d="M-4 2-13-40c7 3 14 16 18 40Z" />
          <path className="r2-shank" d="m1 2 7 11" />
          <circle className="r2-loop" cx="11" cy="21" r="8" />
        </g>
        <g className={`r2-blade r2-blade-2${busy}`}>
          <path className="cast-silver" d="M4 2 13-40C6-37-1-24-5 2Z" />
          <path className="r2-shank" d="m-1 2-7 11" />
          <circle className="r2-loop" cx="-11" cy="21" r="8" />
        </g>
        <circle className="rig-gold" r="3.500" />
      </g>
    </g>
  )
}
/** What the cap has been hiding. His own, so it takes the ink. */
const Botch = ({ mood }: LookPart) => (mood === 'near' ? <path d="M44 24C43 10 40 1 31-4c12-2 20 3 22 13 0-11 5-21 17-24-7 8-8 15-7 22h7v10h9V5c5 5 6 12 5 19Z" /> : null)

/** Weighing it up: one eye shut, the tip of the tongue out. */
const Sizing = () => (
  <g>
    <path className="muc-line" d="M33 66q11 6 21-1M31 49q12-1 24 7" />
    <circle className="muc-white" cx="77" cy="64" r="15" />
    <circle className="muc-dark" cx="73" cy="67" r="8" />
    <circle className="muc-white" cx="76" cy="64" r="2.600" />
    <path className="muc-line" d="M64 41q13-10 27 0" />
    <path className="rig-tongue" d="M63 84c2 10 6 14 11 11s3-10-1-15Z" />
    <path className="muc-line muc-line-thin" d="M46 84q14 5 28-4" />
  </g>
)

// ---------- 015 Ca Sĩ Kẹo Kéo ----------

const Note = ({ x, y, late }: { x: number; y: number; late?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className={late ? 'r2-note r2-late' : 'r2-note'}>
      <path className="r2-note-stem" d="M4 8V-10l12 4" />
      <ellipse className="rig-gold" cy="9" rx="6" ry="4.500" />
    </g>
  </g>
)
const Mic = ({ x, y, turn }: { x: number; y: number; turn: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <path className="r2-mic-grip" d="M0 5v19" />
    <circle className="cast-silver" r="9.500" />
    <path className="r2-mesh" d="M-8-3h16M-8 3h16M-3-8v16M3-8v16" />
  </g>
)
/** The cart speaker, everywhere it goes. */
function Speaker({ mood, free }: LookPart) {
  const near = mood === 'near'
  const loud = oneOf(mood, 'cheer', 'own', 'angry')
  return (
    <g>
      <g className={loud ? 'r2-thump' : undefined}>
        <path className="r2-rod" d="M-10 84V60M16 84V60M-13 60h32" />
        <rect className="rig-red r2-edge" x="-20" y="82" width="44" height="42" rx="6" />
        <circle className="rig-cream" cx="2" cy="106" r="13" />
        <circle className="r2-cone" cx="2" cy="106" r="6.500" />
        <circle className="rig-gold" cx="2" cy="88" r="3.200" />
        <circle className="r2-wheel" cx="-12" cy="126" r="6" />
        <circle className="r2-wheel" cx="16" cy="126" r="6" />
      </g>
      {near ? (
        // Unplugged: the lead lies where it fell.
        <g>
          <path className="r2-cable" d="M24 116c22 4 24 14 46 10" />
          <path className="rig-cream r2-edge" d="m70 121 10 1-1 9-10-1Z" />
          <path className="r2-cable" d="m80 124 6 .5M80 128l6 .5" />
          <Note x={98} y={46} />
          <Palms at={[[4, 80]]} />
        </g>
      ) : mood === 'own' ? (
        <g>
          <path className="r2-cable" d="M24 118c34 20 66 6 68-14" />
          <Mic x={83} y={88} turn={-30} />
          <Palms at={[[89, 103]]} />
          <Note x={4} y={28} />
          <Note x={106} y={20} late />
          <Note x={112} y={60} />
        </g>
      ) : (
        <g>
          {free && (
            <g className="cast-held">
              <path className="r2-cable" d="M24 118c24 18 72 16 86-6" />
              <Mic x={116} y={81} turn={17} />
              <Grip d="M101 101c5-4 11-3 15 2" />
            </g>
          )}
          {loud && <><Note x={-14} y={40} /><Note x={8} y={22} late /></>}
        </g>
      )}
    </g>
  )
}

/** The high one: eyes screwed shut, everything else wide open. */
const HighNote = () => (
  <g>
    <path className="muc-line" d="M33 62q11 9 22 1M65 63q11 8 22-1M31 52q8-11 23-12M89 52q-8-11-23-12" />
    <g className="r2-vibrato">
      <ellipse className="muc-mouth-open" cx="60" cy="90" rx="12" ry="15" />
      <path className="rig-tongue" d="M51 99c3-8 15-8 18 0q-9 9-18 0Z" />
    </g>
  </g>
)

// ---------- 016 Shipper Hoả Tốc ----------

const Box = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g>
    <rect className="rig-straw r2-straw-edge" x={x} y={y} width={w} height={h} rx="3" />
    <path className="rig-cream" d={`M${x + w / 2 - 6} ${y}h12v${h * 0.34}l-6-3-6 3Z`} />
  </g>
)
const Label = ({ x, y }: { x: number; y: number }) => (
  <g>
    <path className="cast-paper" d={`M${x} ${y}h20v15h-20z`} />
    <path className="rig-red-line" d={`M${x + 4} ${y + 5}h12M${x + 4} ${y + 10}h7`} />
  </g>
)
/** Taller than he is, and on his back all day. Set down, he leans on it. */
function Load({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g transform="rotate(-5 0 120)">
        <Box x={-24} y={88} w={52} h={36} />
        <Box x={-16} y={56} w={42} h={32} />
        <Label x={-12} y={66} />
      </g>
    )
  }
  const sway = inWind(mood) ? 'r2-lean' : oneOf(mood, 'sad', 'sleepy', 'bored') ? 'r2-slump' : 'r2-stack'
  return (
    <g className={sway}>
      <Box x={2} y={18} w={116} h={76} />
      <Label x={5} y={44} />
      <path className="r2-up" d="M106 62V46m-6 6 6-7 6 7" />
      <g className={oneOf(mood, 'cheer', 'own', 'scared') ? 'r2-hop' : undefined}>
        <g transform="rotate(-6 58 0)"><Box x={24} y={-13} w={68} h={33} /><Label x={29} y={-5} /></g>
      </g>
    </g>
  )
}
function Straps({ mood }: LookPart) {
  if (mood !== 'near') return <path className="r2-webbing" d="M46 17C31 32 22 52 23 76M74 17c15 15 24 35 23 59" />
  // The first small one with his name on it, or without.
  return (
    <g>
      <path className="rig-red r2-edge" d="M43 98h34v25H43z" />
      <path className="r2-ribbon" d="M60 98v25M43 109h34M60 98c-4-10-16-8-11-2q4 3 11 2c4-10 16-8 11-2q-4 3-11 2" />
      <path className="cast-paper" d="m76 111 17 4-3 13-17-4Z" />
      <Palms at={[[40, 115], [79, 121]]} />
    </g>
  )
}

/** Out of breath and very pleased about it. */
const Panting = () => (
  <g>
    <path className="muc-line" d="M32 66q11-13 22 0M66 66q11-13 22 0M33 49q9-7 20-4M87 49q-9-7-20-4" />
    <path className="muc-mouth-open" d="M45 78h30c0 10-6 17-15 17s-15-7-15-17Z" />
    <g className="r2-tongue"><path className="rig-tongue r2-tongue-edge" d="M52 89c0-4 17-4 17 0 0 3 4 9 2 14-2 6-11 7-15 3-4-5-4-12-4-17Z" /><path className="r2-groove" d="M61 90q1 7 2 11" /></g>
    <g className="rig-sweat r2-drops">
      <path d="M22 46c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13ZM101 56c4 6 6 8 6 10a6 6 0 0 1-12 0c0-2 2-4 6-10Z" />
    </g>
  </g>
)

// ---------- 017 Dì Chợ ----------

/** The steelyard across her back: greens on one end, the iron weight on the other. */
function Beam({ mood }: LookPart) {
  if (mood === 'near') {
    return <g><path className="r2-beam" d="M-12 123 128 116" /><circle className="r2-iron" cx="126" cy="118" r="9" /></g>
  }
  const tip = oneOf(mood, 'think', 'bored', 'own', 'nag') ? 'r2-weigh' : oneOf(mood, 'cheer', 'angry', 'scared', 'dizzy', 'zoom') ? 'r2-teeter' : 'r2-level'
  return (
    <g className={tip}>
      <path className="r2-beam" d="M-12 50h146" />
      <path className="r2-marks" d="M94 45v10M103 45v10M112 45v10" />
      <path className="r2-cord" d="M-5 50-21 82M-5 50 13 82M-5 50l-3 28M128 50v20" />
      <g className="cast-jade"><ellipse cx="-13" cy="78" rx="6" ry="11" transform="rotate(-34 -13 78)" /><ellipse cx="6" cy="76" rx="6" ry="12" transform="rotate(30 6 76)" /></g>
      <g className="rig-red"><circle cx="-6" cy="79" r="8" /><circle cx="9" cy="82" r="6.500" /></g>
      <path className="rig-gold r2-straw-edge" d="M-27 83h46c-3 12-12 18-23 18s-20-6-23-18Z" />
      <path className="r2-iron" d="M122 70h12l6 19h-24Z" />
      <circle className="r2-knot" cx="60" cy="50" r="5" />
    </g>
  )
}
function Goods({ mood }: LookPart) {
  if (mood !== 'near') return null
  // Filling a bag to take home, one bunch more than was paid for.
  return (
    <g>
      <g className="cast-jade">
        <ellipse cx="45" cy="92" rx="8" ry="16" transform="rotate(-32 45 92)" />
        <ellipse cx="60" cy="88" rx="8" ry="17" />
        <ellipse cx="76" cy="92" rx="8" ry="16" transform="rotate(32 76 92)" />
      </g>
      <g className="rig-red"><circle cx="52" cy="100" r="8" /><circle cx="72" cy="101" r="7" /></g>
      <path className="rig-straw r2-straw-edge" d="M36 101h48l-5 27H41Z" />
      <path className="r2-weave" d="M41 110h38M43 119h34" />
      <Palms at={[[35, 113], [85, 113]]} />
    </g>
  )
}

/** A click of the tongue, and the eyes are already in the basket. */
const Click = () => (
  <g>
    <path className="muc-white" d="M31 62h26c1 10-5 16-13 16s-14-6-13-16ZM63 62h26c1 10-5 16-13 16s-14-6-13-16Z" />
    <g className="muc-dark"><circle cx="38.500" cy="69" r="6.500" /><circle cx="70.500" cy="69" r="6.500" /></g>
    <path className="rig-lid" d="M29 61h30M61 61h30" />
    <path className="muc-line" d="M31 53h23M66 46q13-12 24-1" />
    <g className="r2-tsk">
      <path className="muc-mouth-open" d="M66 82c6-3 12 0 13 5-4 5-12 5-15 1 3-2 3-4 2-6Z" />
      <path className="muc-line muc-line-thin" d="M55 86q5 3 9 1" />
      <path className="r2-clicks" d="m84 80 8-6M87 88h10M83 95l7 6" />
    </g>
  </g>
)

// ---------- 018 Hàng Xóm Hóng ----------

/** Fold by fold, from the rod to the scalloped hem, as wide as `to`. */
function Drape({ to }: { to: number }) {
  const w = (to + 16) / 3
  const right = -16 + w * 3
  return (
    <g>
      <path className="r2-curtain" d={`M-16 4H${right}C${right - 6} 34 ${right + 5} 62 ${right - 2} 114${[0, 1, 2].map(() => `q${-w / 2} 11 ${-w} 0`).join('')}C-12 76-22 44-16 4Z`} />
      <path className="r2-pleat" d={`M${-16 + w} 8q-6 50 0 104M${-16 + w * 2} 8q6 52-1 104`} />
      <g className="r2-flowers">
        {[[-7, 30], [w - 4, 62], [-8, 90], [w * 2 - 8, 24], [w * 2 - 6, 96]].map(([x, y]) => <path key={y} d={`M${x} ${y - 5}v10M${x - 5} ${y}h10`} />)}
      </g>
    </g>
  )
}
const RailRod = ({ to }: { to: number }) => (
  <g>
    <path className="r2-rail" d={`M-20 3H${to}`} />
    <g className="rig-red"><circle cx="-21" cy="3" r="6" /><circle cx={to + 1} cy="3" r="6" /></g>
    <g className="r2-rings">{[-8, 6, 20].map((x) => <circle key={x} cx={x} cy="5" r="4" />)}</g>
  </g>
)
/** The door curtain he never leaves home without. In `own`, drawn across. */
function Curtain({ mood }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <RailRod to={40} />
        <path className="r2-curtain" d="M-16 4h38C18 34-2 46-1 58c1 14 20 26 24 56q-8 9-14 0-8 9-13 0-7 9-13 0c2-28 18-44 16-56S-12 30-16 4Z" />
        <path className="r2-tieback" d="M-8 56q10 8 17 2" />
        {/* Left on the step by the neighbours, lid on to keep it warm. */}
        <path className="rig-cream r2-edge" d="M86 112h38c0 10-8 16-19 16s-19-6-19-16Z" />
        <path className="rig-cream r2-edge" d="M84 112c2-14 40-14 42 0Z" />
        <circle className="rig-red" cx="105" cy="100" r="4" />
        <path className="r2-blue-line" d="M91 118q14 5 28 0" />
        <path className="rig-steam r2-warm" d="M97 93c-3-4 3-6 0-10M113 93c-3-4 3-6 0-10" />
      </g>
    )
  }
  const across = mood === 'own' || mood === 'shy' || mood === 'scared'
  return (
    <g>
      <RailRod to={across ? 62 : 46} />
      <g className={inWind(mood) ? 'r2-billow' : 'r2-breeze'}>
        <Drape to={across ? 57 : 26} />
      </g>
      <Grip d={across ? 'M62 88c-7-2-12 2-13 7' : 'M31 90c-6-4-13-2-15 4'} />
    </g>
  )
}

/** Half a face in the dark of the doorway and one round eye. */
const Peek = () => (
  <g>
    <path className="r2-shade" d="M60 5c-6 0-10.500 5-16 14C32 38 23 52 23 71c0 22 16 34 37 34Z" />
    <circle className="muc-white" cx="79" cy="63" r="18" />
    <circle className="muc-dark" cx="72" cy="65" r="8.500" />
    <circle className="muc-white" cx="75" cy="62" r="2.800" />
    <path className="muc-line" d="M67 38q13-9 25 3" />
    <ellipse className="muc-mouth-open r2-psst" cx="74" cy="89" rx="3.800" ry="4.200" />
  </g>
)

// ---------- the faces ----------

const SING_R: Arm = ['M91 86c6 8 4 16-4 18', 87, 104]
const GRIP_EDGE: Arm = ['M29 86c6 10 14 14 24 8', 54, 93]
const WHISPER: Arm = ['M90 87c10 6 6 14-6 11', 84, 97]
const ON_CART: Arm = ['M29 85C18 86 8 84 4 80', 4, 80]

export const LOOKS: Record<number, RigLook> = {
  11: {
    id: 11,
    slot: 'hand',
    tweak: { lid: 0.12, slant: 2, tempo: 0.95 },
    face: { eyes: 'open', lid: 0.14, gaze: [0, -1], pupil: 7, brows: [[-2, -4], [-7, 8]], mouth: 'flat', arms: [DOWN_L, DOWN_R], blush: 'none', lift: -4, Extra: Slipped },
    near: { eyes: 'open', lid: 0.3, gaze: [0, 0.9], brows: [[-2, -8], [-2, 8]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Held,
    Back: Slung,
  },
  12: {
    id: 12,
    slot: 'neck',
    tweak: { lid: 0.3, slant: 1, gaze: [0, 0.3], tempo: 0.75 },
    mouths: { grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, CHIN_R], front: 'right', blush: 'none', Eyes: Loupe, Extra: SayAh },
    near: { eyes: 'open', gaze: [0, -0.2], pupil: 9, brows: [[-4, -16], [-4, 16]], mouth: 'wobble', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Scope,
  },
  13: {
    id: 13,
    slot: 'head',
    tweak: { slant: -1, gaze: [0.8, 0], tempo: 1.25 },
    mouths: { smile: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, HIP_R], Eyes: Behind },
    near: { eyes: 'open', lid: 0.26, gaze: [0, 0.9], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both' },
    Item: Helmet,
  },
  14: {
    id: 14,
    slot: 'head',
    handsFull: true,
    tweak: { slant: -0.5, gaze: [-0.4, -0.3], tempo: 1.3 },
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, ['M91 82c14 0 22-10 20-24', 111, 55]], Eyes: Sizing },
    near: { eyes: 'open', pupil: 9.5, gaze: [0, -0.8], brows: [[-2, -14], [-2, 14]], mouth: 'wobble', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Skin: Botch,
    Item: Kit,
  },
  15: {
    id: 15,
    slot: 'hand',
    tweak: { slant: -2, tempo: 1.4 },
    brows: [[-2, -10], [-2, 10]],
    mouths: { smile: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [UP_L, SING_R], front: 'right', blush: 'big', Eyes: HighNote, lift: -4 },
    near: { eyes: 'closed', mouth: 'o', arms: [ON_CART, DOWN_R], blush: 'big' },
    Item: Speaker,
  },
  16: {
    id: 16,
    slot: 'back',
    tweak: { slant: -1, tempo: 1.6 },
    mouths: { smile: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, HIP_R], blush: 'big', Eyes: Panting },
    near: { eyes: 'closed', brows: [[-2, -8], [-2, 8]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Straps,
    Back: Load,
  },
  17: {
    id: 17,
    slot: 'back',
    tweak: { lid: 0.14, slant: 1.5, tempo: 1.2 },
    brows: [[0, 4], [-4, -4]],
    mouths: { flat: 'tut' },
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, HIP_R], Eyes: Click },
    near: { eyes: 'happy', brows: [[-3, -8], [-3, 8]], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Goods,
    Back: Beam,
  },
  18: {
    id: 18,
    slot: 'hand',
    tweak: { gaze: [0.95, 0.1], tempo: 0.8 },
    mouths: { grin: 'smirk' },
    face: { eyes: 'none', mouth: 'none', arms: [GRIP_EDGE, WHISPER], front: 'right', blush: 'none', Eyes: Peek },
    near: { eyes: 'open', lid: 0.24, gaze: [0.9, 0.5], mouth: 'smile', arms: [CHEEK_L, CHEEK_R], front: 'both', blush: 'big' },
    Item: Curtain,
  },
}
