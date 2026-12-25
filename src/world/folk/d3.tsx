// Realm 3, Công ty Trách nhiệm Vô hạn Mực: what each of the ninety wears, carries or sits in. Box 120 x 130 as in
// soul/rig.tsx. Every abstract word of the office turned into one absurd object.
import type { ReactNode } from 'react'
import { BODY } from '../../mascot/shape'
import { Grip } from '../../mascot/cast/look/kit'
import type { LookPart } from '../../mascot/cast/types'
import type { SoulMood } from '../../mascot/soul/rig'
import type { FolkLook } from '../types'
import './d3.css'

type P = readonly [number, number]
/** Where the right tip is for the faces that move it clear of the body; the others cross the chest or the chin. */
const TIP: Partial<Record<SoulMood, P>> = {
  idle: [108, 102], happy: [108, 102], sleep: [108, 102], sleepy: [108, 102], dizzy: [108, 102], tender: [108, 102],
  cheer: [111, 55], scared: [111, 55], wave: [111, 55], yawn: [111, 55], nag: [106, 61], angry: [110, 61], sad: [98, 115],
}
/** A thing in the right hand, drawn as if the hand were at `at`: it follows the hand, or grows a tentacle of its own. */
function Hand({ mood, at = [108, 102], children }: LookPart & { at?: P; children: ReactNode }) {
  const tip = TIP[mood]
  const [x, y] = tip ?? at
  return (
    <g>
      <g transform={`translate(${x - at[0]} ${y - at[1]})`}>{children}</g>
      <Grip d={tip ? `M${x - 3} ${y + 2}l6-4` : `M91 87Q${x - 2} ${y - 12} ${x} ${y}`} />
    </g>
  )
}
/** The two tips, for what takes both hands. */
const both = (mood: SoulMood): readonly [P, P] => {
  const [x, y] = TIP[mood] ?? [108, 102]
  return [[120 - x, y], [x, y]]
}

/** A small squid: a colleague, a puppet, a copy. */
const Mini = ({ x, y, s, c = 'cast-ink f3-twin' }: { x: number; y: number; s: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(-60 -66)`}>
    <path className={c} d={BODY} />
    <circle className="muc-white" cx="44" cy="68" r="13" /><circle className="muc-white" cx="76" cy="68" r="13" />
    <circle className="muc-dark" cx="46" cy="69" r="7" /><circle className="muc-dark" cx="74" cy="69" r="7" />
  </g>
)
/** A pipe with an edge: one path drawn twice. */
const Pipe = ({ d, c, w }: { d: string; c: string; w: number }) => (
  <>
    <path className="f3-pipe" stroke="var(--cast-edge)" strokeWidth={w + 5} d={d} />
    <path className="f3-pipe" stroke={c} strokeWidth={w} d={d} />
  </>
)
const Carrot = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="f3-green" d="M0-34c-14-4-18-16-12-20 8 0 12 8 12 14 0-10 6-20 14-18 4 8-2 20-14 24Z" />
    <path className="f3-coral" d="M-13-34c8-6 20-6 26 0C10-12 4 8 0 14c-4-6-10-26-13-48Z" />
    <path className="f3-thin" d="M-8-22l7 3M2-8l6 1" />
  </g>
)
const Glove = ({ x, y, flip }: { x: number; y: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path className="rig-red" d="M-8 10C-20-6-16-30 6-30s28 20 18 34c-4 6-10 8-18 8Z" />
    <path className="rig-red-2" d="M-6-4c-12-2-14 14-2 16s14-8 8-12Z" />
    <rect className="f3-white" x="-12" y="9" width="24" height="10" rx="3" />
    <path className="cast-glint" d="M4-23q10 1 12 11" />
  </g>
)
const Cards = () => (
  <g>
    {[-52, -18, 16, 50].map((a, i) => (
      <g key={a} transform={`translate(110 102) rotate(${a})`}>
        <rect className="cast-paper" x="-10" y="-46" width="20" height="36" rx="3" />
        <rect className={i % 2 ? 'f3-teal' : 'f3-coral'} x="-7" y="-43" width="14" height="9" rx="2" />
        <path className="f3-thin" d="M-5-27h10M-5-20h7" />
      </g>
    ))}
  </g>
)
const Note = ({ x, y, a, c }: { x: number; y: number; a: number; c: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path className={c} d="M-12-12h24v17l-7 7h-17Z" />
    <path className="f3-thin" d="M-6-4h12M-6 3h8" />
  </g>
)
const Bubble = ({ x, y, c, children }: { x: number; y: number; c: string; children: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className={c} d="M-19-4c0-20 38-20 38 0 0 12-10 16-20 15l-12 10 3-12c-6-2-9-6-9-13Z" />
    <text className="f3-num" y="3">{children}</text>
  </g>
)
const Coin = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="f3-white" d="M-8-2c-6-12-18-10-20-6 6 0 4 6 10 6-4 4 2 8 10 6ZM8-2c6-12 18-10 20-6-6 0-4 6-10 6 4 4-2 8-10 6Z" />
    <circle className="f3-yellow" r="10" />
    <path className="f3-thin" d="M-3-3h6v6h-6Z" />
  </g>
)
const Pom = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="f3-pipe" stroke="var(--cast-edge)" strokeWidth="9" d={STRANDS} />
    <path className="f3-pipe" stroke={c} strokeWidth="5.500" d={STRANDS} />
    <circle fill={c} r="14" />
    <path className="cast-glint" d="M-9-3q2-7 9-9" />
  </g>
)
const STRANDS = 'M0 0l26 0M0 0l20 7M0 0l20 17M0 0l11 18M0 0l5 26M0 0l-4 21M0 0l-13 23M0 0l-16 13M0 0l-24 9M0 0l-21 0M0 0l-24 -9M0 0l-16 -13M0 0l-13 -23M0 0l-4 -21M0 0l5 -26M0 0l11 -18M0 0l20 -17M0 0l20 -7'

export const DRAW: Readonly<Record<string, FolkLook>> = {
  // One piece of the whole: a jigsaw piece as big as a desk drawer.
  部: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <g transform="rotate(8 118 80)">
          <path className="f3-teal" d="M98 58h13c-5-15 18-15 13 0h16v16c15-5 15 18 0 13v18H98V91c15 5 15-18 0-13Z" />
          <path className="cast-glint" d="M103 64h8M103 64v8" />
        </g>
      </Hand>
    ),
  },
  // In such a hurry it brought its own siren.
  急: {
    slot: 'head',
    size: 0.86,
    Item: () => (
      <g>
        <path className="rig-red" d="M42 8c0-34 36-34 36 0Z" />
        <path className="cast-glint" d="M50 0q0-11 9-14" />
        <rect className="cast-silver" x="36" y="6" width="48" height="11" rx="4" />
        <path className="f3-ray" d="M30-2 12-6M36-16 22-27M90-2l18-4M84-16l14-11M60-22v-8" />
      </g>
    ),
  },
  // Numbers that never stand still; it has lost count.
  数: {
    slot: 'around',
    Item: () => (
      <g>
        <circle className="f3-coral" cx="4" cy="30" r="17" /><text className="f3-num" x="4" y="37">7</text>
        <circle className="f3-yellow" cx="108" cy="6" r="19" /><text className="f3-num" x="108" y="14">3</text>
        <circle className="f3-teal" cx="128" cy="68" r="15" /><text className="f3-num" x="128" y="76">9</text>
        <circle className="f3-sky" cx="-8" cy="78" r="11" /><text className="f3-tag" x="-8" y="82">1</text>
      </g>
    ),
  },
  // The office air conditioner, worn as a hat, so that nobody else can touch it.
  调: {
    slot: 'head',
    Item: () => (
      <g>
        <rect className="f3-white" x="6" y="-24" width="108" height="36" rx="11" />
        <path className="f3-line" d="M16-4h88M20 4h80" />
        <circle className="f3-green" cx="100" cy="-14" r="4" />
        <text className="f3-tag" x="32" y="-10">18°</text>
        <path className="f3-air" d="M14 18q-12 8-4 16t-6 18M2 16q-12 8-6 16t-8 14M106 18q12 8 4 16t6 18M118 16q12 8 6 16t8 14" />
      </g>
    ),
  },
  // The punch clock it drags to every shift.
  班: {
    slot: 'around',
    Item: () => (
      <g>
        <rect className="cast-paper" x="-19" y="50" width="22" height="34" rx="3" />
        <path className="rig-red-line" d="M-14 59h12M-14 66h9" />
        <rect className="f3-teal" x="-28" y="70" width="46" height="62" rx="8" />
        <path className="f3-dark" d="M-22 70h34v7h-34Z" />
        <circle className="f3-white" cx="-5" cy="101" r="16" />
        <path className="f3-thin" d="M-5 90v11l8 5" />
      </g>
    ),
  },
  // Packed for every possible disaster, including the ones that cannot happen indoors.
  备: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f3-pipe" stroke="#b98450" strokeWidth="5" d="M92 50 104-26M112 52l8-74M95 28h19M98 9h19M101-10h19" />
        <path className="rig-red" d="M28 46 6 6l-12-22L4-8l20 14 14 34Z" />
        <path className="f3-thin" d="M-6-16c-4-12-18-6-14 2" />
        <circle className="f3-dark" cx="132" cy="64" r="17" /><path className="f3-pipe" stroke="#57514b" strokeWidth="7" d="M122 50 110 34" />
        <rect className="f3-green" x="-10" y="38" width="138" height="88" rx="28" />
        <rect className="f3-yellow" x="-18" y="72" width="30" height="38" rx="10" />
        <rect className="f3-yellow" x="108" y="78" width="30" height="34" rx="10" />
      </g>
    ),
    Item: () => <path className="f3-pipe" stroke="#b98450" strokeWidth="5" d="M33 46q-9 22-3 52M87 46q9 22 3 52" />,
  },
  // One tiny, one enormous: somebody has to say which is bigger.
  比: {
    slot: 'hand',
    Item: ({ mood }) => {
      const [[lx, ly], [rx, ry]] = both(mood)
      return (
        <g>
          <Carrot x={lx - 6} y={ly - 2} s={0.5} />
          <Carrot x={rx + 17} y={ry - 2} s={1.45} />
          <Grip d={`M${lx - 3} ${ly + 2}l6-4M${rx - 3} ${ry + 2}l6-4`} />
        </g>
      )
    },
  },
  // Gloves on, and now somebody has to make a phone call.
  打: {
    slot: 'hand',
    size: 1.05,
    Item: ({ mood }) => {
      const [[lx, ly], [rx, ry]] = both(mood)
      return (
        <g>
          <Glove x={lx} y={ly - 2} />
          <Glove x={rx} y={ry - 2} flip />
          <rect className="f3-dark" x="49" y="-24" width="22" height="30" rx="5" transform="rotate(14 60 -9)" />
          <path className="f3-ray" d="M40-16q-5 8 0 16M80-16q5 8 0 16" />
        </g>
      )
    },
  },
  // Now serving number eight; nobody has number eight.
  号: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="cast-silver" d="M52 8h16v12H52Z" />
        <rect className="f3-dark" x="25" y="-27" width="70" height="38" rx="8" />
        <text className="f3-red-num" x="60" y="0">08</text>
        <path className="cast-paper" d="M82 9h16l2 22-5-4-5 4-5-4-4 4Z" />
      </g>
    ),
  },
  // Wears the meeting table round its middle, so every chat is a meeting.
  会: {
    slot: 'around',
    size: 1.08,
    Back: () => <ellipse className="f3-wood" cx="60" cy="103" rx="80" ry="15" />,
    Item: () => (
      <g>
        <path className="f3-wood" d="M-20 103c0 8 36 15 80 15s80-7 80-15v12c0 8-36 15-80 15s-80-7-80-15Z" />
        <path className="f3-white" d="M-10 90h18l-2 14q-1 3-7 3t-7-3ZM110 96h24l4 12h-24Z" />
        <path className="f3-line" d="M8 94q9 0 6 7h-7M116 101h13" />
        <path className="rig-steam" d="M-3 84q-4-5 1-10M5 84q-4-5 1-10" />
      </g>
    ),
  },
  // Clockwork: it runs as long as somebody winds it.
  机: {
    slot: 'back',
    size: 0.86,
    Back: () => (
      <g>
        <path className="f3-pipe" stroke="#d9d3c6" strokeWidth="10" d="M88 58h38" />
        <path className="f3-yellow" fillRule="evenodd" d="M122 58c-6-10-4-32 10-32s16 24 4 32c12 8 10 32-4 32s-16-22-10-32ZM130 40c-4 0-5 8 0 10s7-10 0-10ZM130 76c-5 2-4 10 0 10s7-8 0-10Z" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f3-pipe" stroke="#d9d3c6" strokeWidth="4" d="M60 8V-14" />
        <circle className="rig-red" cx="60" cy="-19" r="8" />
        <rect className="cast-silver" x="49" y="4" width="22" height="8" rx="3" />
      </g>
    ),
  },
  // Stands between two who have not been introduced, and does the voices.
  介: {
    slot: 'around',
    Item: () => (
      <g>
        <Mini x={122} y={114} s={0.4} c="f3-yellow" />
        <path className="f3-ray" d="M102 96l-8-6M112 88l-2-10M134 88l3-9" />
        <path className="f3-red" d="M84 0h62v140h-4q-10-30-4-48-42-22-54-92Z" />
        <path className="f3-thin" d="M108 6q4 40 32 66M128 6q0 30 12 48" />
        <path className="f3-yellow" d="M128 88h18v10h-18Z" />
        <rect className="f3-wood" x="70" y="-10" width="80" height="11" rx="5" />
        <Grip d="M94 46l10-6" />
      </g>
    ),
  },
  // Four more tentacles, and still not enough.
  忙: {
    slot: 'around',
    Skin: () => (
      <g>
        <path className="muc-limb" d="M32 60C14 62 2 50-2 36M88 60c18 2 30-10 34-24M27 80C10 84-2 82-10 74M93 80c17 4 29 2 37-6" />
      </g>
    ),
    Item: () => (
      <g>
        <rect className="f3-blue" x="-14" y="10" width="20" height="30" rx="5" transform="rotate(-20 -4 25)" />
        <path className="f3-white" d="M110 18h26l-4 22q-1 3-5 3h-8q-4 0-5-3Z" /><path className="f3-line" d="M136 22q10 2 4 12l-7 1" />
        <path className="cast-paper" d="M-28 56l24-4 5 30-24 4Z" /><path className="f3-thin" d="M-21 62l14-2M-19 70l14-2" />
        <circle className="f3-coral" cx="132" cy="70" r="15" /><circle className="f3-white" cx="132" cy="70" r="9" /><path className="f3-thin" d="M132 64v6h5M122 56l-5-5M142 56l5-5" />
      </g>
    ),
  },
  // A shop awning for a hat: open wherever it stands.
  商: {
    slot: 'head',
    size: 1.05,
    Item: () => (
      <g>
        <path className="f3-pipe" stroke="#b98450" strokeWidth="4" d="M14 16 22 58M106 16 98 58" />
        <path className="rig-cream" d="M26-22h68l20 30H6Z" />
        <path className="f3-coral" d="M26-22h14L30 8H6ZM53-22h14l4 30H49ZM80-22h14l20 30H90Z" />
        <path className="f3-coral" d="M6 8h22q0 13-11 13T6 8ZM49 8h22q0 13-11 13T49 8ZM92 8h22q0 13-11 13T92 8Z" />
        <path className="rig-cream" d="M28 8h21q0 12-10 12T28 8ZM71 8h21q0 12-11 12T71 8Z" />
        <path className="f3-line" d="M26-22h68l20 30H6Z" />
      </g>
    ),
  },
  // A fan of name cards, one for everybody, twice.
  绍: {
    slot: 'hand',
    size: 0.9,
    Item: (p) => <Hand {...p}><g transform="translate(110 102) scale(1.25) translate(-110 -102)"><Cards /></g></Hand>,
  },
  // Every little matter written down and stuck where it cannot be lost.
  事: {
    slot: 'around',
    Item: () => (
      <g>
        <Note x={52} y={2} a={-14} c="f3-yellow" />
        <Note x={94} y={20} a={18} c="f3-pink" />
        <Note x={18} y={36} a={-24} c="f3-sky" />
        <Note x={110} y={60} a={-8} c="f3-yellow" />
        <Note x={10} y={74} a={12} c="f3-pink" />
        <Note x={20} y={114} a={-12} c="f3-yellow" />
        <Note x={102} y={112} a={14} c="f3-sky" />
      </g>
    ),
  },
  // The colleague who is exactly the same, bow and all.
  同: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f3-coral" d="M60 12 42 0v22ZM60 12 78 0v22Z" /><circle className="f3-yellow" cx="60" cy="12" r="5" />
        <Mini x={122} y={100} s={0.55} />
        <path className="f3-coral" d="M122 69l-12-8v15ZM122 69l12-8v15Z" /><circle className="f3-yellow" cx="122" cy="69" r="3.500" />
      </g>
    ),
  },
  // Cuts everything into two honest halves.
  分: {
    slot: 'hand',
    Item: ({ mood }) => {
      const [[lx, ly], [rx, ry]] = both(mood)
      return (
        <g>
          {[[lx, -1], [rx, 1]].map(([x, s]) => (
            <g key={s} transform={`translate(${x + s * 4} ${(s < 0 ? ly : ry) - 2}) scale(${s} 1) rotate(9)`}>
              <path className="cast-board" d="M0-24h14c14 0 22 6 22 12v24H0Z" />
              <path className="f3-coral" d="M0-24h14c14 0 22 6 22 12v5q-4 6-7 0-4 8-8 0-4 6-8 0-4 9-7 0L0-8Z" />
              <path className="f3-white" d="M0 0h36v5H0Z" />
              <circle className="rig-red" cx="14" cy="-28" r="6" />
            </g>
          ))}
          <Grip d={`M${lx - 3} ${ly + 2}l6-4M${rx - 3} ${ry + 2}l6-4`} />
          <path className="f3-ray" d="M60-6v-16M50-4 44-16M70-4l6-12" />
        </g>
      )
    },
  },
  // Announces that lunch has arrived, and everything else at the same volume.
  告: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p} at={[111, 55]}>
        <path className="f3-coral" d="M98 46l36-24v56L98 60Z" />
        <ellipse className="f3-white" cx="134" cy="50" rx="7" ry="28" />
        <rect className="cast-silver" x="88" y="45" width="12" height="17" rx="3" />
        <path className="f3-ray" d="M144 32q8 4 8 10M145 52h9M144 70q8-4 8-10" />
      </Hand>
    ),
  },
  // A file page holds a whole roof: an open book, upside down.
  页: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f3-blue" d="M60-26 4 14l8 14 48-30 48 30 8-14Z" />
        <path className="cast-paper" d="M60-18 14 17q6 12 17 13L60 6l29 24q11-1 17-13Z" />
        <path className="f3-thin" d="M60-16V4M50-4 26 15M52 3 34 18M70-4l24 19M68 3l18 15" />
      </g>
    ),
  },
  // One tool for every job, including the jobs that need no tool.
  用: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <path className="f3-pipe" stroke="#8a7a62" strokeWidth="6" d="M108 90 92 60M118 88l2-44M126 92l20-26" />
        <path className="f3-teal" d="M86 64 80 44l13-3 6 18Z" />
        <path className="cast-silver" d="M110 48c-4-28 24-28 20 0ZM136 62l12-20 12 14-16 16Z" />
        <rect className="rig-red" x="96" y="86" width="42" height="28" rx="12" />
        <path className="f3-white" d="M113 92h8v5h5v8h-5v5h-8v-5h-5v-8h5Z" />
      </Hand>
    ),
  },
  // Dead centre, on the first try, on top of its own head.
  准: {
    slot: 'head',
    Item: () => (
      <g>
        <circle className="rig-red" cx="58" cy="-4" r="25" />
        <circle className="f3-white" cx="58" cy="-4" r="16" />
        <circle className="rig-red" cx="58" cy="-4" r="7" />
        <path className="f3-pipe" stroke="#b98450" strokeWidth="4.500" d="M60-6 98-24" />
        <path className="f3-teal" d="M92-25l8-9 8 2-7 9ZM99-21l12-1 4 6-12 3Z" />
      </g>
    ),
  },
  // Its first work of art. It is very fond of it.
  作: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <path className="f3-pipe" stroke="#b98450" strokeWidth="5" d="M124 96 140 46" />
        <path className="f3-coral" d="M137 48c-2-10 4-18 10-22 3 8 3 18-3 24Z" />
        <path className="cast-board" d="M92 96c-2-22 44-28 52-6 6 18-10 34-26 28-6-3 0-9-6-12-8-2-19 0-20-10Z" />
        <circle className="rig-red" cx="107" cy="85" r="6" /><circle className="f3-blue" cx="123" cy="83" r="6" /><circle className="f3-green" cx="134" cy="94" r="6" /><circle className="f3-yellow" cx="127" cy="108" r="6" />
      </Hand>
    ),
  },
  // Frying an egg between two meetings, very high.
  做: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <path className="f3-pipe" stroke="#b98450" strokeWidth="8" d="M106 103l18-4" />
        <path className="f3-dark" d="M118 92h38q-2 16-19 16t-19-16Z" />
        <path className="f3-white" d="M120 58c2-12 16-8 20-12 10-8 20 6 12 12 4 8-8 12-14 8s-20 4-18-8Z" />
        <circle className="f3-yellow" cx="137" cy="56" r="7" />
        <path className="f3-line" d="M126 80v-6M140 82v-8M150 78v-5" />
      </Hand>
    ),
  },
  // The idea has arrived.
  办: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f3-yellow" d="M51 4c0-8-13-12-12-24 1-13 11-19 21-19s20 6 21 19c1 12-12 16-12 24Z" transform="translate(0 6)" />
        <rect className="cast-silver" x="50" y="8" width="20" height="14" rx="4" />
        <path className="f3-thin" d="M51 15h18M55-2l5-9 5 9" />
        <path className="f3-ray" d="M28-16 14-20M34-31l-9-9M92-16l14-4M86-31l9-9" />
      </g>
    ),
  },
  // A wristwatch chosen for reading from across the floor.
  表: {
    slot: 'hand',
    size: 0.86,
    Item: (p) => (
      <Hand {...p}>
        <path className="f3-coral" d="M108 60h24l4 20h-32ZM106 118h30l-4 22h-22Z" />
        <circle className="cast-silver" cx="121" cy="99" r="28" />
        <circle className="f3-white" cx="121" cy="99" r="20" />
        <path className="f3-thin" d="M121 83v4M121 111v4M105 99h4M133 99h4M121 88v11l9 6" />
        <rect className="rig-gold" x="147" y="94" width="6" height="11" rx="2" />
      </Hand>
    ),
  },
  // Inspects everything very, very closely: one eye does most of the work.
  查: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="f3-pipe" stroke="#b98450" strokeWidth="11" d="M76 90v24" />
        <circle className="f3-sky" cx="76" cy="64" r="27" />
        <circle className="muc-white" cx="76" cy="65" r="20" />
        <circle className="muc-dark" cx="74" cy="67" r="12" />
        <circle className="muc-white" cx="79" cy="61" r="4.500" />
        <circle className="f3-pipe" stroke="#b98450" strokeWidth="6" cx="76" cy="64" r="28" />
        <path className="cast-glint" d="M56 54q5-12 17-15" />
      </g>
    ),
  },
  // A security gate it carries round, in case somebody has something on them.
  检: {
    slot: 'around',
    size: 1.08,
    Item: () => (
      <g>
        <path className="cast-silver" d="M-24 136V-8q0-16 16-16h136q16 0 16 16v144h-18V-6H-6v142Z" />
        <rect className="f3-teal" x="-28" y="122" width="26" height="14" rx="4" /><rect className="f3-teal" x="122" y="122" width="26" height="14" rx="4" />
        <path className="rig-red" d="M46-24c0-16 28-16 28 0Z" />
        <circle className="f3-green" cx="-15" cy="20" r="5" /><circle className="f3-green" cx="135" cy="20" r="5" />
        <path className="f3-ray" d="M-4 40h12M-4 56h8M124 40h-12M124 56h-8" />
      </g>
    ),
  },
  // Round again, and again.
  复: {
    slot: 'around',
    Back: () => (
      <g>
        <Pipe c="#3ba39b" w={11} d="M2 48C8 16 32-6 60-6c24 0 44 14 56 36" />
        <Pipe c="#3ba39b" w={11} d="M118 82c-6 30-30 52-58 52-24 0-44-14-56-36" />
        <path className="f3-teal" d="M100 40l34 6 2-34ZM20 88l-34-6-2 34Z" />
      </g>
    ),
    Item: () => <text className="f3-num" x="128" y="120">x3</text>,
  },
  // An eraser as big as itself, for a life with many drafts.
  改: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <g transform="rotate(24 118 80)">
          <rect className="f3-pink" x="102" y="42" width="34" height="72" rx="9" />
          <path className="f3-blue" d="M102 72h34v33q0 9-9 9h-16q-9 0-9-9Z" />
          <path className="f3-white" d="M102 72h34v12h-34Z" />
        </g>
        <path className="f3-thin" d="M86 126q4-4 8 0M100 132q4-4 8 0M76 134q3-3 6 0" />
      </Hand>
    ),
  },
  // Everybody is welcome aboard: the bus belongs to all of us.
  公: {
    slot: 'around',
    size: 1.05,
    Item: () => (
      <g>
        <rect className="f3-yellow" x="-22" y="90" width="164" height="38" rx="12" />
        <path className="f3-sky" d="M-14 96h24v15h-24ZM16 96h24v15H16ZM80 96h24v15H80ZM110 96h24v15h-24Z" />
        <path className="cast-ink" d="M20 111c0-16 16-16 16 0ZM114 111c0-16 16-16 16 0Z" />
        <path className="f3-coral" d="M-22 115h164v6H-22Z" />
        <circle className="f3-dark" cx="6" cy="128" r="11" /><circle className="f3-dark" cx="114" cy="128" r="11" />
        <circle className="cast-silver" cx="6" cy="128" r="4" /><circle className="cast-silver" cx="114" cy="128" r="4" />
      </g>
    ),
  },
  // Box below, lid above, and it fits to the millimetre.
  合: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f3-coral" d="M54 96C45 82 18 84 18 106c0 18 20 28 38 40l-6-16 12-11-12-10Z" />
        <path className="f3-pink" d="M68 96c9-14 36-12 36 10 0 18-20 28-38 40l-6-16 12-11-12-10Z" />
        <path className="cast-glint" d="M26 104q2-9 12-9" />
        <Grip d="M20 92q-4 14 8 20M100 92q4 14-8 20" />
        <path className="f3-ray" d="M61 86V76M49 84l-5-7M73 84l5-7" />
      </g>
    ),
  },
  // Standing on the middle step, looking at the next one.
  级: {
    slot: 'around',
    size: 0.86,
    Item: () => (
      <g>
        <path className="f3-pipe" stroke="#b98450" strokeWidth="4" d="M134 92V36" />
        <path className="f3-coral" d="M134 36h-26l8 9-8 9h26Z" />
        <path className="cast-silver" d="M-28 138v-14h34v-12h102V92h40v46Z" />
        <path className="f3-line" d="M6 124v14M108 112v26" />
        <text className="f3-tag" x="-11" y="136">1</text><text className="f3-tag" x="57" y="130">2</text><text className="f3-tag" x="128" y="118">3</text>
      </g>
    ),
  },
  // A calculator for large hands, of which it has two small ones.
  计: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <rect className="f3-blue" x="96" y="50" width="48" height="66" rx="8" />
        <rect className="f3-sky" x="102" y="56" width="36" height="16" rx="3" />
        <path className="f3-thin" d="M122 60v8M128 60h5v4h-5v4h5" />
        {[0, 1, 2].map((i) => [0, 1, 2].map((j) => <rect key={`${i}${j}`} className={i === 2 && j === 2 ? 'f3-coral' : 'f3-white'} x={102 + i * 13} y={77 + j * 12} width="10" height="9" rx="2" />))}
      </Hand>
    ),
  },
  // Employee of the hour. It was a good hour.
  绩: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f3-pipe" stroke="#e0ad52" strokeWidth="6" d="M38-20C14-24 16 4 46 0M82-20c24-4 22 24-8 20" />
        <path className="rig-gold" d="M34-30h52c0 26-10 38-26 38S34-4 34-30Z" />
        <path className="rig-gold" d="M54 6h12v10H54Z" />
        <rect className="f3-wood" x="40" y="14" width="40" height="11" rx="3" />
        <path className="f3-white" d="m60-24 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" />
      </g>
    ),
  },
  // Carries a plus, so there is always one more.
  加: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g transform="rotate(-6 60 -6)">
        <path className="f3-green" d="M46-30q0-3 3-3h22q3 0 3 3v17h17q3 0 3 3v22q0 3-3 3H74v5q0 3-3 3H49q-3 0-3-3v-5H29q-3 0-3-3v-22q0-3 3-3h17Z" />
        <path className="cast-glint" d="M52-27h8M32-7h8" />
      </g>
    ),
  },
  // A suitcase that has been everywhere and is tired of it.
  经: {
    slot: 'hand',
    size: 1.05,
    Item: (p) => (
      <Hand {...p}>
        <g transform="translate(120 132) scale(1.18) translate(-120 -132)">
        <path className="f3-pipe" stroke="#a59a86" strokeWidth="5" d="M108 104V86h26v16" />
        <rect className="f3-wood" x="98" y="96" width="50" height="38" rx="7" />
        <path className="f3-thin" d="M108 96v38M138 96v38" />
        <circle className="f3-coral" cx="120" cy="108" r="7" /><rect className="f3-sky" x="120" y="117" width="17" height="11" rx="2" transform="rotate(-12 128 122)" /><path className="f3-yellow" d="m132 99 5 10h-11Z" />
        <circle className="f3-dark" cx="108" cy="138" r="5" /><circle className="f3-dark" cx="138" cy="138" r="5" />
        </g>
      </Hand>
    ),
  },
  // Science: it stands very still and lets the electrons do the work.
  科: {
    slot: 'around',
    Back: () => (
      <g>
        {[-30, 30].map((a) => <ellipse key={a} className="f3-pipe" stroke="#3ba39b" strokeWidth="5" cx="60" cy="66" rx="84" ry="24" transform={`rotate(${a} 60 66)`} />)}
        <circle className="f3-coral" cx="-12" cy="25" r="9" /><circle className="f3-yellow" cx="134" cy="25" r="9" /><circle className="f3-blue" cx="130" cy="109" r="9" />
      </g>
    ),
    Item: () => <circle className="f3-coral" cx="60" cy="-14" r="8" />,
  },
  // For example: say you have three apples.
  例: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <rect className="f3-white" x="86" y="48" width="62" height="54" rx="7" />
        <text className="f3-num" x="111" y="72">VD:</text>
        <path className="f3-red" d="M128 82c6-7 13-2 12 6-1 7-7 11-12 8-5 3-11-1-12-8-1-8 6-13 12-6Z" />
        <path className="f3-thin" d="M128 82q0-6 4-8M96 88h12" />
      </Hand>
    ),
  },
  // Never leaves the chair for anything it can reach from here.
  取: {
    slot: 'around',
    size: 0.92,
    Item: () => (
      <g>
        <rect className="f3-blue" x="98" y="34" width="50" height="108" rx="9" />
        <rect className="f3-sky" x="106" y="44" width="34" height="26" rx="4" />
        <path className="f3-pipe" stroke="#fffdf8" strokeWidth="4" d="M113 54h20M113 61h12" />
        <g className="f3-white"><circle cx="112" cy="120" r="4" /><circle cx="123" cy="120" r="4" /><circle cx="134" cy="120" r="4" /><circle cx="112" cy="131" r="4" /><circle cx="123" cy="131" r="4" /><circle cx="134" cy="131" r="4" /></g>
        <rect className="f3-dark" x="104" y="80" width="38" height="9" rx="4" />
        <path className="f3-green" d="M108 86h30v26h-30Z" /><circle className="f3-white" cx="123" cy="99" r="6" />
        <Grip d="M94 92q8 14 16 12" />
      </g>
    ),
  },
  // Certain. Ticked. No further questions.
  确: {
    slot: 'head',
    Item: () => <Pipe c="#6bb260" w={15} d="M32-4 52 14 96-26" />,
  },
  // Catches whatever is sent, sometimes before it is sent.
  收: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <Pipe c="#b98450" w={5} d="M106 108 126 54" />
        <path className="f3-sky" d="M108 40c4 36 34 40 42 2Z" />
        <path className="f3-thin" d="M116 46l18 24M140 46l-20 22M129 43v30" />
        <g transform="rotate(-14 130 32)"><path className="cast-paper" d="M116 22h30v22h-30Z" /><path className="rig-red-line" d="m116 22 15 12 15-12" /></g>
        <ellipse className="f3-pipe" stroke="#3ba39b" strokeWidth="5" cx="129" cy="42" rx="22" ry="7" />
      </Hand>
    ),
  },
  // Head office, literally.
  司: {
    slot: 'head',
    size: 1.08,
    Item: () => (
      <g>
        <path className="f3-thin" d="M60-30v-10" /><path className="rig-red" d="M60-42h16l-5 5 5 5H60Z" />
        <path className="f3-teal" d="M34 18v-44q0-4 4-4h44q4 0 4 4v44q-26-8-52 0Z" />
        <path className="f3-sky" d="M41-23h9v9h-9ZM55-23h9v9h-9ZM69-23h9v9h-9ZM41-8h9v9h-9ZM69-8h9v9h-9Z" />
        <path className="f3-coral" d="M54 13V-7h12v20Z" />
      </g>
    ),
  },
  // Through the finish tape at five o clock sharp.
  完: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f3-pipe" stroke="#a59a86" strokeWidth="6" d="M-24 136V44M144 136V44" />
        {[-24, 116].map((x) => (
          <g key={x}>
            <path className="f3-white" d={`M${x} 40h28v22h-28Z`} />
            <path className="cast-ink" d={`M${x} 40h9v11h-9ZM${x + 18} 40h10v11H${x + 18}ZM${x + 9} 51h9v11h-9Z`} />
          </g>
        ))}
        <Pipe c="#ee7a63" w={10} d="M-24 96C0 98 18 96 30 104s-2 16 8 30M144 96c-24 2-42 0-54 8s2 16-8 30" />
        <path className="f3-ray" d="M46 112 38 104M60 114v-8M74 112l8-8" />
      </g>
    ),
  },
  // Ting. Somebody needs something.
  务: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <circle className="rig-gold" cx="60" cy="-22" r="7" />
        <path className="cast-silver" d="M28 10c0-42 64-42 64 0Z" />
        <rect className="f3-dark" x="20" y="9" width="80" height="11" rx="5" />
        <path className="cast-glint" d="M40 0q2-14 14-18" />
        <path className="f3-ray" d="M20-10 8-16M24-24l-8-10M100-10l12-6M96-24l8-10" />
      </g>
    ),
  },
  // Two roads, both on its head.
  选: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f3-pipe" stroke="#b98450" strokeWidth="7" d="M60 12v-50" />
        <path className="f3-coral" d="M14-28 28-39h46v22H28Z" />
        <path className="f3-teal" d="M106-6 92-17H46V5h46Z" />
        <text className="f3-tag" x="47" y="-24">A</text><text className="f3-tag" x="74" y="-2">B</text>
      </g>
    ),
  },
  // Homework from every course it ever signed up for.
  业: {
    slot: 'head',
    Item: (p) => (
      <g>
        <path className="f3-dark" d="M34-8h52v24q-26-10-52 0Z" />
        <path className="f3-dark" d="M60-34 114-14 60 6 6-14Z" />
        <path className="f3-pipe" stroke="#f4c542" strokeWidth="4.500" d="M60-14 100-8v22" /><path className="f3-yellow" d="M95 14h10l3 16H92Z" />
        <Hand {...p}>
          <g transform="rotate(-50 118 88)">
            <rect className="cast-paper" x="90" y="78" width="56" height="20" rx="4" />
            <path className="f3-red" d="M112 77h12v22h-12ZM115 99l-6 14h8l1-8 4 8h7l-8-14Z" />
          </g>
        </Hand>
      </g>
    ),
  },
  // The printer, and the sheet that will not stop.
  印: {
    slot: 'head',
    Item: () => (
      <g>
        <Pipe c="#fffdf8" w={20} d="M58 0C54-42 116-38 118-4s-6 40 14 46" />
        <path className="f3-thin" d="M66-23l12-6M88-31l13 2M112-13l5 10M113 16l1 11" />
        <rect className="cast-silver" x="24" y="-6" width="72" height="28" rx="7" />
        <path className="f3-dark" d="M38-6h40v7H38Z" />
        <circle className="rig-red" cx="86" cy="9" r="4" /><circle className="f3-green" cx="75" cy="9" r="4" />
      </g>
    ),
  },
  // A team of four that travels as one.
  组: {
    slot: 'head',
    Back: () => (
      <g>
        <Mini x={1} y={92} s={0.46} c="f3-teal" />
        <Mini x={119} y={92} s={0.46} c="f3-yellow" />
        <path className="f3-pipe" stroke="#d9483b" strokeWidth="7" d="M-19 79Q1 68 21 79M99 79q20-11 40 0" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f3-red" d="M22 28Q60 8 98 28l-4 12Q60 22 26 40Z" />
        <path className="f3-red" d="m96 30 26-8-8 12 10 10-28-4Z" />
      </g>
    ),
  },
  // Drawn so tight that everybody is holding their breath.
  张: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f3-thin" d="M2 62 60 16l58 46" />
        <Pipe c="#b98450" w={8} d="M2 62C6 14 30-10 60-10s54 24 58 72" />
        <Pipe c="#d9d3c6" w={4} d="M60 16v-48" />
        <path className="rig-red" d="m60-44-11 18h22ZM52 14l8-10 8 10-8-4Z" />
      </g>
    ),
  },
  // The button. It is not allowed to press the button.
  按: {
    slot: 'hand',
    size: 0.9,
    Item: (p) => (
      <Hand {...p}>
        <path className="rig-red" d="M100 108c0-34 46-34 46 0Z" />
        <path className="cast-glint" d="M109 95q4-9 14-10" />
        <rect className="f3-yellow" x="92" y="106" width="60" height="28" rx="6" />
        <path className="f3-dark" d="M102 106h10l-14 28h-6v-8ZM128 106h10l-14 28h-10Z" />
        <path className="f3-ray" d="M123 68v-12M104 74l-7-9M142 74l7-9" />
      </Hand>
    ),
  },
  // Marks its spot so that nobody moves its things.
  标: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <ellipse className="f3-line" cx="60" cy="14" rx="30" ry="8" />
        <path className="rig-red" d="M60 16C50 2 37-6 37-18c0-30 46-30 46 0 0 12-13 20-23 34Z" />
        <circle className="f3-white" cx="60" cy="-18" r="9" />
      </g>
    ),
  },
  // Step one, step two, a decision, step one again.
  程: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f3-line" d="M2 30h56v-40h62v30M120 46v52H96M2 46v50" />
        <rect className="f3-teal" x="-24" y="20" width="42" height="26" rx="6" />
        <path className="f3-yellow" d="m120-2 25 24-25 24-25-24Z" />
        <rect className="f3-coral" x="40" y="-28" width="40" height="24" rx="12" />
        <rect className="f3-blue" x="-24" y="88" width="42" height="26" rx="6" />
        <rect className="f3-green" x="104" y="86" width="42" height="26" rx="6" />
      </g>
    ),
    Item: () => <g><text className="f3-tag" x="-3" y="37">1</text><text className="f3-tag" x="60" y="-12">2</text><text className="f3-tag" x="120" y="26">?</text></g>,
  },
  // Sweeps away everything except what it was asked to.
  除: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <Pipe c="#b98450" w={6} d="M128 42 106 108" />
        <path className="cast-board" d="M94 104l26 9 4 26q-20 2-42-10Z" />
        <path className="f3-thin" d="M98 116l-6 12M108 118l-2 16M116 120l2 16" />
        <path className="rig-red-line" d="M95 109l24 9" />
        <path className="f3-thin" d="M66 134q4-5 8 0M140 136q5-4 8 1" />
      </Hand>
    ),
  },
  // Booked three months ahead, and checked daily since.
  订: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <g transform="rotate(14 120 74)">
          <path className="f3-yellow" d="M102 36h38v24a7 7 0 0 0 0 14v40h-38V74a7 7 0 0 0 0-14Z" />
          <path className="f3-thin" strokeDasharray="3 5" d="M109 67h26" />
          <path className="rig-red" d="m121 42 3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" />
          <path className="f3-thin" d="M110 80h22M110 89h16M110 98h20" />
        </g>
      </Hand>
    ),
  },
  // A hoop to show exactly how far its job goes.
  范: {
    slot: 'around',
    Item: () => (
      <g>
        <Pipe c="#e0ad52" w={11} d="M-18-14H138V136H-18Z" />
        <path className="f3-thin" d="M-18-14-6-2M138-14 126-2" />
        <path className="f3-teal" d="M30 124h60v28H30Z" />
        <path className="f3-yellow" d="m60 127 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" />
      </g>
    ),
  },
  // Sees the general shape of things. Only the general shape.
  概: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <path className="f3-pipe" stroke="#b98450" strokeWidth="7" d="M108 112 118 82" />
        <rect className="f3-white" x="90" y="30" width="58" height="56" rx="10" />
        <path className="f3-pipe" stroke="#3ba39b" strokeWidth="7.500" d="M101 50q9-10 18 0t18 0M101 68q9-10 18 0t18 0" />
      </Hand>
    ),
  },
  // Fixes anything, given one wrench and one afternoon.
  工: {
    slot: 'head',
    size: 1.05,
    Item: ({ mood }) => {
      const [[lx, ly]] = both(mood)
      return (
        <g>
          <path className="f3-yellow" d="M26 26c0-58 68-58 68 0Z" />
          <path className="f3-yellow" d="M51-17h18v28H51Z" />
          <rect className="f3-yellow" x="16" y="22" width="88" height="10" rx="5" />
          <g transform={`translate(${lx - 12} ${ly - 102})`}>
            <path className="cast-silver" d="M-8 66c-14 4-14 26-2 30l12 38 14-4-12-38c8-8 4-26-4-26v14l-10 2Z" />
          </g>
          <Grip d={`M${lx - 4} ${ly}l8 2`} />
        </g>
      )
    },
  },
  // Almost there. Always almost.
  差: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <Pipe c="#b98450" w={6} d="M94 56C128 30 128-32 62-34" />
        <path className="f3-thin" d="M62-34v14" />
        <circle className="f3-wood" cx="60" cy="-6" r="17" />
        <path className="f3-pink" d="M45-7c2-22 30-20 30-2-5 4-8-2-12 3s-8-1-10 2-6 0-8-3Z" />
        <circle className="f3-white" cx="60" cy="-6" r="5" />
      </g>
    ),
  },
  // Watches the whole floor through a pipe of its own.
  管: {
    slot: 'back',
    Back: () => (
      <g>
        <Pipe c="#3ba39b" w={20} d="M76 92h52V-12h-30" />
        <rect className="cast-silver" x="116" y="24" width="26" height="12" rx="3" /><rect className="cast-silver" x="116" y="62" width="26" height="12" rx="3" />
        <rect className="f3-dark" x="80" y="-28" width="20" height="32" rx="6" />
        <ellipse className="f3-sky" cx="80" cy="-12" rx="6" ry="14" />
      </g>
    ),
    Item: () => null,
  },
  // Draws the line, then a perfect circle round it.
  规: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <path className="f3-thin" strokeDasharray="4 6" d="M92 134c18 8 46 8 62-2" />
        <Pipe c="#3ba39b" w={7} d="M126 44 98 128M126 44l24 80" />
        <path className="f3-dark" d="m96 124-6 16 12-10Z" /><path className="f3-yellow" d="m144 122 10 18 2-20Z" />
        <circle className="rig-gold" cx="126" cy="44" r="10" /><path className="f3-pipe" stroke="#e0ad52" strokeWidth="6" d="M126 36V22" />
      </Hand>
    ),
  },
  // Which bin does a square go in? Which bin does anything go in?
  类: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f3-teal" d="M-30 92H6l-4 44h-28ZM114 92h36l-4 44h-28Z" />
        <path className="f3-teal" d="M-32 86H8v8h-40ZM112 86h40v8h-40Z" />
        <circle className="f3-white" cx="-12" cy="113" r="10" /><path className="f3-white" d="m132 101 12 22h-24Z" />
        <path className="f3-yellow" d="M46-24h24v24H46Z" transform="rotate(16 58 -12)" />
        <path className="f3-thin" d="M32-16q-8 4-8 14M86-20q10 2 12 12" />
      </g>
    ),
  },
  // Keeps in touch by the most reliable technology it owns.
  联: {
    slot: 'hand',
    size: 0.86,
    Item: (p) => (
      <g>
        <path className="rig-red-line" fill="none" d="M-12 32C14-48 118-40 138 34c8 30-4 48-16 58" />
        <g transform="translate(-10 44) rotate(-28) scale(1.3) translate(10 -44)"><path className="cast-silver" d="M-22 30h24v30h-24Z" /><path className="f3-coral" d="M-22 39h24v12h-24Z" /></g>
        <Hand {...p}>
          <path className="cast-silver" d="M105 86h28v34h-28Z" />
          <path className="f3-teal" d="M105 96h28v13h-28Z" />
          <ellipse className="f3-dark" cx="119" cy="86" rx="14" ry="5" />
        </Hand>
      </g>
    ),
  },
  // Order. Order. The break is over.
  判: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p} at={[106, 61]}>
        <Pipe c="#b98450" w={7} d="M104 68 126 34" />
        <g transform="rotate(33 128 30)">
          <rect className="f3-wood" x="104" y="14" width="48" height="30" rx="8" />
          <path className="rig-gold" d="M114 14h6v30h-6ZM136 14h6v30h-6Z" />
        </g>
        <path className="f3-ray" d="M148 58l8 6M138 66l2 10M156 46h9" />
      </Hand>
    ),
  },
  // Bow on top and bow below, cut from the same roll.
  配: {
    slot: 'head',
    size: 0.86,
    Item: () => (
      <g>
        {[[6, 1], [100, 0.9]].map(([y, s]) => (
          <g key={y} transform={`translate(60 ${y}) scale(${s})`}>
            <path className="f3-coral" d="M0 0C-24-26-56-30-58-8S-24 24 0 0ZM0 0c24-26 56-30 58-8S24 24 0 0Z" />
            <circle className="f3-white" cx="-40" cy="-10" r="5" /><circle className="f3-white" cx="-22" cy="4" r="4" /><circle className="f3-white" cx="40" cy="-10" r="5" /><circle className="f3-white" cx="22" cy="4" r="4" />
            <rect className="f3-yellow" x="-10" y="-10" width="20" height="20" rx="7" />
          </g>
        ))}
      </g>
    ),
  },
  // A rolled scroll, sealed: the mission is milk tea for twelve.
  任: {
    slot: 'head',
    Item: (p) => (
      <g>
        <path className="rig-gold" d="M50-34q10-8 20 0l-5 36q-5 4-10 0Z" /><circle className="rig-gold" cx="60" cy="14" r="8" />
        <path className="f3-ray" d="M36-18 24-24M84-18l12-6" />
        <Hand {...p}>
          <rect className="cast-paper" x="102" y="54" width="40" height="56" />
          <rect className="f3-wood" x="96" y="46" width="52" height="12" rx="6" /><rect className="f3-wood" x="96" y="106" width="52" height="12" rx="6" />
          <path className="f3-thin" d="M110 68h24M110 78h24M110 88h10" />
          <circle className="f3-red" cx="130" cy="93" r="8" />
        </Hand>
      </g>
    ),
  },
  // Brings the blackboard, in case somebody needs a diagram.
  板: {
    slot: 'back',
    Back: () => (
      <g>
        <rect className="f3-wood" x="-28" y="6" width="176" height="100" rx="8" />
        <path className="f3-green" d="M-20 14h160v84h-160Z" />
        <path className="f3-pipe" stroke="#f4f8ee" strokeWidth="3" d="M-12 30h24M-12 42h16M-8 76l12-18 10 10 8-14M106 30a12 12 0 1 0 1 0M104 68h28M104 80h20M122 58v0" />
      </g>
    ),
    Item: () => <path className="f3-white" d="M112 92l22-12 5 9-22 12Z" />,
  },
  // A starched collar so grand it needs its own doorway.
  领: {
    slot: 'hand',
    Item: (p) => (
      <g>
        <Mini x={-8} y={118} s={0.3} c="f3-teal" />
        <Mini x={20} y={134} s={0.3} c="f3-coral" />
        <Hand {...p}>
          <path className="f3-pipe" stroke="#b98450" strokeWidth="6" d="M108 112V4" />
          <path className="f3-yellow" d="m111 4 36 16-36 18Z" />
          <circle className="rig-red" cx="108" cy="3" r="5" />
        </Hand>
      </g>
    ),
  },
  // Five pencils, sharpened to one height, of course.
  齐: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        {[32, 46, 60, 74, 88].map((x, i) => (
          <g key={x}>
            <path className={['f3-yellow', 'f3-coral', 'f3-teal', 'f3-blue', 'f3-green'][i]} d={`M${x - 6}-20h12v${[50, 40, 34, 40, 50][i]}h-12Z`} />
            <path className="cast-board" d={`M${x - 6}-20 ${x}-36l6 16Z`} />
          </g>
        ))}
        <path className="f3-dark" d="M27 8q33-10 66 0v8q-33-9-66 0Z" />
      </g>
    ),
  },
  // Where did it all go? There it goes.
  费: {
    slot: 'around',
    Item: () => (
      <g>
        <Coin x={0} y={28} />
        <Coin x={112} y={6} />
        <Coin x={132} y={66} />
        <path className="f3-thin" d="M14 40q4 10 14 14M104 22q-6 8-6 16M120 80q-8 6-12 14" />
      </g>
    ),
  },
  // A crane on the head, assembling a desk it has not read the manual for.
  设: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f3-pipe" stroke="#f4c542" strokeWidth="9" d="M48 14v-48M18-30h104" />
        <path className="f3-thin" d="m48-34 30 4M48-34l-18 4M44-24l9 10-9 10 9 10M108-30v34" />
        <rect className="f3-dark" x="14" y="-30" width="18" height="16" rx="2" />
        <path className="f3-wood" d="M92 4h34v8h-5v14h-6V12h-12v14h-6V12h-5Z" />
        <rect className="f3-yellow" x="36" y="10" width="24" height="10" rx="3" />
      </g>
    ),
  },
  // Formal. For the closing ceremony of the Tuesday meeting.
  式: {
    slot: 'around',
    Item: (p) => (
      <g>
        <Pipe c="#d9483b" w={9} d="M-22 112Q60 140 142 112" />
        <g transform="translate(58 126)">
          <path className="f3-red" d="M-4 4-16 28l8-2 5 8 9-26ZM4 4l12 24-8-2-5 8-9-26Z" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <circle key={a} className="f3-red" r="8" cx="0" cy="-11" transform={`rotate(${a})`} />)}
          <circle className="f3-yellow" r="9" />
        </g>
        <Hand {...p}>
          <path className="cast-silver" d="M110 80 94 24q14 6 24 50ZM118 80l24-52q4 18-14 58Z" />
          <circle className="f3-pipe" stroke="#e0ad52" strokeWidth="7" cx="108" cy="100" r="11" /><circle className="f3-pipe" stroke="#e0ad52" strokeWidth="7" cx="136" cy="98" r="11" />
          <path className="f3-pipe" stroke="#e0ad52" strokeWidth="7" d="M112 90 122 76 130 88" />
          <circle className="muc-dark" cx="120" cy="77" r="3.500" />
        </Hand>
      </g>
    ),
  },
  // The scarf it started in winter and cannot find the end of.
  线: {
    slot: 'hand',
    Item: (p) => (
      <g>
        <path className="f3-pipe" stroke="#ee7a63" strokeWidth="4.500" d="M104 112C60 150-22 134-14 108S60 100 84 112" />
        <Hand {...p}>
          <path className="f3-pipe" stroke="#a59a86" strokeWidth="5" d="M146 24 132 70" />
          <rect className="f3-coral" x="100" y="62" width="40" height="46" rx="4" />
          <path className="f3-thin" d="M100 73l40 5M100 84l40 5M100 95l40 5" />
          <rect className="f3-wood" x="93" y="52" width="54" height="13" rx="6" /><rect className="f3-wood" x="93" y="105" width="54" height="13" rx="6" />
        </Hand>
      </g>
    ),
  },
  // Efficiency, strapped on.
  效: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <rect className="f3-white" x="90" y="42" width="58" height="62" rx="6" />
        <path className="f3-teal" d="M97 82h11v16H97ZM113 72h11v26h-11ZM129 60h11v38h-11Z" />
        <path className="f3-pipe" stroke="#d9483b" strokeWidth="5.500" d="M96 70 112 58l8 6 22-30M130 33h13v13" />
      </Hand>
    ),
  },
  // Three opinions, one head.
  议: {
    slot: 'around',
    Item: () => (
      <g>
        <Bubble x={-6} y={14} c="f3-sky">...</Bubble>
        <Bubble x={62} y={-19} c="f3-yellow">?</Bubble>
        <g transform="translate(130 10) scale(-1 1)"><path className="f3-pink" d="M-19-4c0-20 38-20 38 0 0 12-10 16-20 15l-12 10 3-12c-6-2-9-6-9-13Z" /></g>
        <text className="f3-num" x="130" y="13">!</text>
      </g>
    ),
  },
  // Tomorrow: sunny, with a chance of meetings.
  预: {
    slot: 'head',
    Item: () => (
      <g>
        <circle className="f3-yellow" cx="86" cy="-20" r="17" />
        <path className="f3-ray" d="M86-44v-4M106-34l5-5M112-18h6M105-3l5 4" />
        <path className="f3-white" d="M28 14c-18 0-18-24 2-24 0-20 30-26 38-8 14-10 34 4 26 18 10 2 8 14-4 14Z" />
        <path className="f3-air" d="M24 22l-4 10M106 20l4 10M16 8 8 16" />
      </g>
    ),
  },
  // Carries six drinks above its head and has never spilled a drop it admits to.
  员: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p} at={[111, 55]}>
        <path className="f3-coral" d="M84 46 90 14h18l-5 32Z" /><path className="f3-pipe" stroke="#3ba39b" strokeWidth="4" d="M99 16l8-18" />
        <path className="f3-sky" d="M110 46l-2-22h18l-3 22Z" />
        <path className="cast-silver" d="M126 46c0-30 36-30 36 0Z" /><circle className="rig-gold" cx="144" cy="21" r="5" />
        <ellipse className="f3-wood" cx="120" cy="49" rx="48" ry="7" />
      </Hand>
    ),
  },
  // Building something. It will know what when it is finished.
  造: {
    slot: 'around',
    size: 0.78,
    Item: () => (
      <g>
        <path className="f3-coral" d="M102 104h30v30h-30Z" />
        <path className="f3-teal" d="M112 74h28v30h-28Z" transform="rotate(5 126 89)" />
        <path className="f3-yellow" d="M106 46h28v28h-28Z" transform="rotate(-9 120 60)" />
        <path className="f3-blue" d="m106 45 16-24 14 22Z" />
        <path className="f3-green" d="M-26 108h26v26h-26ZM4 118h16v16H4Z" />
        <circle className="f3-white" cx="117" cy="119" r="6" /><circle className="f3-white" cx="126" cy="89" r="5" />
      </g>
    ),
  },
  // Volunteers to carry the blame, lid and all.
  责: {
    slot: 'back',
    size: 0.92,
    Back: () => (
      <g>
        <path className="f3-thin" d="M-12 56-25 108M-12 56 4 108M132 56l-16 52M132 56l13 52" />
        <Pipe c="#b98450" w={8} d="M-24 60Q-12 48 4 48H116q16 0 28 12" />
        {[-11, 131].map((x) => (
          <g key={x} transform={`translate(${x} 108)`}>
            <circle className="cast-silver" cx="-7" cy="-2" r="10" /><circle className="cast-silver" cx="8" cy="-4" r="11" />
            <path className="f3-yellow" d="M-18 0h36l-5 24q-13 6-26 0Z" />
            <path className="f3-thin" d="M-15 9h30M-13 18h26" />
          </g>
        ))}
      </g>
    ),
    Item: () => <Grip d="M10 46l10 4M110 50l-10-4" />,
  },
  // One more cup on the pile. And one more.
  增: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        {[[58, 10, 'f3-teal'], [66, -8, 'f3-coral'], [54, -26, 'f3-yellow'], [64, -44, 'f3-blue']].map(([x, y, c]) => (
          <g key={y} transform={`translate(${x} ${y})`}>
            <path className="f3-line" d="M17 2q14 0 8 10l-9 1" />
            <path className={c as string} d="M-19 0h38q0 17-13 18H-6q-13-1-13-18Z" />
          </g>
        ))}
      </g>
    ),
  },
  // The big seal, waiting for the one signature that is on leave.
  章: {
    slot: 'hand',
    size: 1.05,
    Item: (p) => (
      <Hand {...p}>
        <circle className="f3-wood" cx="126" cy="54" r="17" />
        <path className="f3-wood" d="M118 66h16l4 28h-24Z" />
        <rect className="f3-wood" x="100" y="90" width="52" height="20" rx="6" />
        <path className="rig-red" d="M103 110h46v10h-46Z" />
        <path className="rig-red-line" fill="none" d="M108 130h36v10h-36Z" />
      </Hand>
    ),
  },
  // A parting drawn with a ruler, and the comb kept handy.
  整: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f3-wood" d="M28 40C20 8 38-10 62-8c30-4 52 16 34 46-4-16-14-22-30-24l-8-12-4 12c-14 2-22 10-26 26Z" />
        <path className="f3-thin" d="M54 4Q38 10 32 28M50-2Q34 4 27 20M66 4q18 4 24 20M70-2q22 2 28 18M61-4v14" />
        <g transform="rotate(32 100 0)"><path className="f3-teal" d="M82-10h40v11H82Z" /><path className="f3-pipe" stroke="#3ba39b" strokeWidth="3" d="M86 1v11M93 1v11M100 1v11M107 1v11M114 1v11" /></g>
      </g>
    ),
  },
  // Framed proof that it slept eight hours, once.
  证: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <rect className="rig-gold" x="92" y="52" width="62" height="52" rx="4" />
        <path className="cast-paper" d="M98 58h50v40H98Z" />
        <path className="f3-thin" d="M108 66h30M104 74h38M104 82h20" />
        <path className="f3-coral" d="m128 90-5 26 9-6 7 8 2-28Z" />
        <circle className="rig-red" cx="134" cy="88" r="10" />
      </Hand>
    ),
  },
  // The whole cheering section, in one.
  支: {
    slot: 'hand',
    size: 0.86,
    Item: ({ mood }) => {
      const [[lx, ly], [rx, ry]] = both(mood)
      return (
        <g>
          <Pom x={lx - 2} y={ly - 8} c="#ee7a63" />
          <Pom x={rx + 2} y={ry - 8} c="#f4c542" />
        </g>
      )
    },
  },
  // Worth it. Every single facet.
  值: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f3-sky" d="M24-14 40-34h40l16 20-36 36Z" />
        <path className="f3-line" d="M24-14h72M40-34l8 20 12-20 12 20 8-20M48-14l12 36 12-36" />
        <path className="f3-ray" d="M14-34v10M9-29h10M108-6v12M102 0h12" />
      </g>
    ),
  },
  // The boss chair. It came with the position and it will not give it back.
  职: {
    slot: 'back',
    size: 1.12,
    Back: () => (
      <g>
        <path className="f3-pipe" stroke="#a59a86" strokeWidth="9" d="M60 110v24M22 142l38-10 38 10" />
        <circle className="f3-dark" cx="20" cy="144" r="7" /><circle className="f3-dark" cx="100" cy="144" r="7" />
        <path className="f3-blue" d="M4 104V6q0-32 56-32t56 32v98q0 12-14 12H18q-14 0-14-12Z" />
        <path className="f3-line" d="M14 12q46-18 92 0" />
        <rect className="f3-dark" x="-24" y="82" width="28" height="16" rx="8" /><rect className="f3-dark" x="116" y="82" width="28" height="16" rx="8" />
      </g>
    ),
    Item: () => null,
  },
  // Controls every screen in the building except its own life.
  制: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <path className="f3-pipe" stroke="#a59a86" strokeWidth="4" d="M124 46l12-30" /><circle className="rig-red" cx="137" cy="13" r="6" />
        <rect className="f3-dark" x="98" y="44" width="38" height="76" rx="12" />
        <circle className="rig-red" cx="117" cy="58" r="7" />
        <path className="f3-white" d="M113 70h8v7h7v8h-7v7h-8v-7h-7v-8h7Z" />
        <circle className="f3-yellow" cx="109" cy="104" r="5" /><circle className="f3-teal" cx="125" cy="104" r="5" />
        <path className="f3-ray" d="M144 34q8 6 8 14M151 24q12 10 11 24" />
      </Hand>
    ),
  },
  // Knows one thing, to a depth nobody has checked.
  专: {
    slot: 'eyes',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f3-pipe" stroke="#b98450" strokeWidth="5" d="M20 58 2 52M100 58l18-6M96 48C118 30 118 8 100-2" />
        {[38, 82].map((x) => (
          <g key={x}>
            <circle className="f3-wood" cx={x} cy="65" r="22" />
            <circle className="f3-sky" cx={x} cy="65" r="16" />
            <circle className="f3-line" cx={x} cy="65" r="9" />
            <circle className="muc-dark" cx={x} cy="65" r="4" />
          </g>
        ))}
        <path className="f3-thin" d="M58 62h4" />
        <circle className="f3-wood" cx="96" cy="-8" r="17" /><circle className="f3-sky" cx="96" cy="-8" r="11" /><path className="cast-glint" d="M90-10q2-6 8-6" />
      </g>
    ),
  },
  // Start-up capital, carried where it can be watched.
  资: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f3-pipe" stroke="#b98450" strokeWidth="9" d="M60 18V-4" />
        <path className="f3-green" d="M34 0C16 0 14-22 30-24c-2-18 22-22 30-10 10-14 34-8 30 10 18 2 16 24-2 24Z" />
        {[[38, -12], [62, -22], [84, -10], [60, -3]].map(([x, y]) => (
          <g key={x}><circle className="rig-gold" cx={x} cy={y} r="8.500" /><path className="f3-thin" d={`M${x - 2.5} ${y - 2.5}h5v5h-5Z`} /></g>
        ))}
      </g>
    ),
  },
  // All of them, added up: seven, plus or minus the one that popped.
  总: {
    slot: 'hand',
    Item: (p) => (
      <Hand {...p}>
        <path className="f3-pipe" stroke="#b98450" strokeWidth="6" d="M108 112 116 96" />
        <Pipe c="#ee7a63" w={12} d="M142 40V30H98l24 33-24 33h44V86" />
      </Hand>
    ),
  },
}
