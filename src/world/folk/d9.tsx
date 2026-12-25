// Realm 9, Trời: what each of the ninety wears, carries or sits in. Box 120 x 130 as in soul/rig.tsx.
import type { ReactNode } from 'react'
import { Grip } from '../../mascot/cast/look/kit'
import { BODY } from '../../mascot/shape'
import type { LookPart } from '../../mascot/cast/types'
import type { FolkLook } from '../types'
import './d9.css'

/** A stroke with no fill (the attribute keeps it a line in the silhouette sheets too). */
const L = ({ d, c = 'f9-line', w }: { d: string; c?: string; w?: number }) => <path className={c} fill="none" d={d} style={w ? { strokeWidth: w } : undefined} />
const P = ({ d, c, t }: { d: string; c: string; t?: string }) => <path className={c} d={d} transform={t} />
const C = ({ x, y, r, c }: { x: number; y: number; r: number; c: string }) => <circle className={c} cx={x} cy={y} r={r} />
/** The same thing on the other side of the squid. */
const Pair = ({ children }: { children: ReactNode }) => <>{children}<g transform="translate(120 0) scale(-1 1)">{children}</g></>

/** Something in the right hand; while that arm is busy it stands on the ground beside it. */
const held = (art: ReactNode, grip = 'M99 100q9 8 18 0') => ({ free }: LookPart) =>
  free ? <g>{art}<Grip d={grip} /></g> : <g transform="translate(10 12)">{art}</g>
const still = (art: ReactNode) => () => <g>{art}</g>

const hand = (art: ReactNode, size?: number, grip?: string): FolkLook => ({ slot: 'hand', size, Item: held(art, grip) })
const head = (art: ReactNode, size?: number): FolkLook => ({ slot: 'head', size, Item: still(art) })
const around = (art: ReactNode, size?: number): FolkLook => ({ slot: 'around', size, Item: still(art) })
const Nothing = () => null
const back = (art: ReactNode, size?: number): FolkLook => ({ slot: 'back', size, Back: still(art), Item: Nothing })

const star = (x: number, y: number, r: number) => `M${x} ${y - r}q${r * 0.2} ${r * 0.8} ${r} ${r}q${-r * 0.8} ${r * 0.2} ${-r} ${r}q${-r * 0.2} ${-r * 0.8} ${-r} ${-r}q${r * 0.8} ${-r * 0.2} ${r} ${-r}Z`
const drop = (x: number, y: number) => `M${x} ${y}c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13Z`
const puff = (cx: number, cy: number) => `M${cx - 9} ${cy}c-6 0-6-9 1-9 1-7 11-8 14-2 7-2 10 8 3 11Z`
const flower = (x: number, y: number, r: number) => (
  <g key={`${x} ${y}`}>
    {[0, 72, 144, 216, 288].map((a) => <circle key={a} className="f9-pink" cx={x + r * Math.sin((a * Math.PI) / 180)} cy={y - r * Math.cos((a * Math.PI) / 180)} r={r * 0.78} />)}
    <circle className="f9-yellow" cx={x} cy={y} r={r * 0.55} />
  </g>
)

/** A very small squid, feet at (x, y). */
const mini = (x: number, y: number, s = 0.3) => (
  <g transform={`translate(${x - 60 * s} ${y - 120 * s}) scale(${s})`}>
    <path className="cast-ink" d={BODY} />
    <path d="M38 98l-10 20M52 102l-3 21M68 102l3 21M82 98l10 20" fill="none" stroke="var(--muc-ink)" strokeWidth="10" strokeLinecap="round" />
    <C x={44} y={66} r={13} c="f9-white" /><C x={76} y={66} r={13} c="f9-white" /><C x={46} y={68} r={7} c="f9-dark" /><C x={74} y={68} r={7} c="f9-dark" />
  </g>
)

export const DRAW: Readonly<Record<string, FolkLook>> = {
  // A whole bucket of white paint, worn.
  白: head(
    <g>
      <g transform="rotate(-9 60 18)">
        <P c="cast-silver" d="M42-22h36l11 44H31Z" />
        <P c="rig-red" d="M38-6h44l3 12H35Z" />
      </g>
      <P c="f9-white" d="M25 22q35-16 70 2 6 8 5 20c-1 10 6 14 5 22a6 6 0 0 1-12 0c0-7 3-10 1-18-2-7-8-4-9-12-4 0-5 7-11 6-7-2-6-9-13-8s-4 10-10 10-5-8-11-7-2 10-5 18-10 6-9-2c1-6 1-10-1-16s-4-8 1-15Z" />
    </g>,
  ),
  // A fur cap with flaps: the north wind has arrived.
  北: head(
    <g>
      <P c="f9-brown" d="M26 34C24 0 40-16 60-16s36 16 34 50Z" />
      <Pair><P c="f9-brown" d="M28 28C10 30 0 46 2 66c1 14 18 18 22 6 3-12 0-28 10-38Z" /><L d="M12 80v12" /><C x={12} y={97} r={6} c="f9-fur" /></Pair>
      <P c="f9-fur" d="M22 26q38-18 76 0 8 14-4 20-34-14-68 0-12-6-4-20Z" />
      <L c="f9-blue-line" d="M60-6v18M52-2l16 10M68-2 52 8" />
    </g>,
  ),
  // A stack of tiffin tins still warm.
  午: hand(
    <g>
      <C x={60} y={-20} r={12} c="f9-yellow" /><L c="f9-gold-line" w={3.4} d="M60-38v-2M40-20h-4M80-20h4M46-33l-3-3M74-33l3-3M46-8l-3 3M74-8l3 3" />
      <L c="f9-line" w={4} d="M94 140V106q0-12 22-12t22 12v34" />
      <P c="cast-silver" d="M98 106h36v13H98Z" /><P c="f9-teal" d="M98 119h36v13H98Z" /><P c="cast-silver" d="M98 132h36v9q-18 7-36 0Z" />
      <L c="rig-steam" d="M118 86q-6-6 0-12t0-12M132 94q-4-5 1-10t0-9" />
    </g>,
    undefined,
    'M90 102q9 8 22 -2',
  ),
  // The sun coming up behind the right shoulder, over a green hill.
  东: back(
    <g>
      <L c="f9-gold-line" w={6} d="M107 16V2M128 24l11-11M87 23 79 11M138 46l14-3" />
      <P c="f9-orange" d="M72 62a34 34 0 0 1 68 0Z" />
      <P c="f9-yellow" d="M88 62a18 18 0 0 1 36 0Z" />
      <P c="f9-leaf" d="M62 62q24-12 48-2 20 8 36 0l-6 28q-40 10-74 0Z" />
    </g>,
  ),
  // Dead centre, every time.
  中: hand(
    <g>
      <L c="f9-wood" w={6} d="M108 100 98 140M140 100l10 40" />
      <C x={124} y={78} r={36} c="f9-red" />
      <C x={124} y={78} r={25} c="f9-white" />
      <C x={124} y={78} r={14} c="f9-red" />
      <C x={124} y={78} r={4} c="f9-yellow" />
      <L c="f9-line" w={5} d="M126 76 158 40" />
      <P c="f9-blue" d="m152 46 1-16 9-8 0 14 14 1-9 9Z" />
    </g>,
    0.96,
  ),
  // A present hidden behind the back, not very well.
  后: back(
    <g transform="rotate(9 100 100)">
      <P c="f9-blue" d="M70 74h66v58H70Z" />
      <P c="rig-red" d="M108 74h13v58h-13ZM70 94h66v11H70Z" />
      <P c="f9-red" d="M114 72c-6-20-30-22-26-8 3 9 16 9 26 8Zm0 0c6-20 30-22 26-8-3 9-16 9-26 8Z" />
      <C x={114} y={72} r={6} c="f9-gold" />
    </g>,
  ),
  // Loading. Still loading.
  候: head(
    <g>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle key={i} className="f9-blue" cx={60 + 27 * Math.sin((i * Math.PI) / 4)} cy={-20 - 27 * Math.cos((i * Math.PI) / 4)} r={10 - i * 0.8} opacity={1 - i * 0.1} />
      ))}
    </g>,
  ),
  // Standing in a doorway with the sun caught between the posts.
  间: around(
    <g>
      <P c="f9-red" d="M-12 138V-12h-6V-26h156v14h-6v150h-16V-12H4v150Z" />
      <C x={96} y={8} r={11} c="f9-yellow" /><L c="f9-gold-line" w={3} d="M96-8v-2M82 8h-3M110 8h3M86-2l-3-3M106 18l3 3M86 18l-3 3" />
    </g>,
  ),
  // Live, right now, on a stick.
  今: hand(
    <g>
      <L c="f9-line" w={6} d="M106 114 122 78" />
      <P c="cast-silver" d="M102 22h46q6 0 6 6v50q0 6-6 6h-46q-6 0-6-6V28q0-6 6-6Z" />
      <P c="f9-sky" d="M101 34h48v44h-48Z" />
      {mini(125, 80, 0.3)}
      <P c="f9-red" d="M108 4h46v24h-46Z" />
      <text className="f9-sign" x="131" y="17" style={{ fill: '#fff', fontSize: 15 }}>LIVE</text>
    </g>,
  ),
  // A headband with the sun on one spring and the moon on the other.
  明: head(
    <g>
      <L w={5} d="M36 30q24-18 48 0" />
      <L w={3} d="M46 20c-12-4 0-12-12-16s-2-12-12-16M74 20c12-4 0-12 12-16s2-12 12-16" />
      <L c="f9-gold-line" w={3.4} d="M20-36v-4M4-20H0M36-20h4M8-32l-3-3M32-32l3-3M8-8l-3 3" />
      <C x={20} y={-20} r={13} c="f9-yellow" />
      <P c="cast-paper" d="M101-36a17 17 0 1 0 15 27 14 14 0 0 1-15-27Z" />
    </g>,
    0.86,
  ),
  // A young coconut with a straw, the way the south drinks.
  南: hand(
    <g>
      <C x={116} y={100} r={20} c="f9-leaf" />
      <P c="f9-fur" d="M100 88q16-10 32 0-16 8-32 0Z" />
      <L c="f9-red-line" w={4.5} d="M116 86V58l14-10" />
      <P c="f9-orange" d="M90 62q14-16 30-4Z" /><L d="M105 56l8 30" />
    </g>,
  ),
  // A string of crackers: the new year, any second now.
  年: hand(
    <g>
      <L c="f9-wood" d="M96 106 124 52" />
      <L d="M124 52v84" />
      {[62, 76, 90, 104, 118].map((y, i) => <path key={y} className="rig-red" transform={`rotate(${i % 2 ? -38 : 38} 124 ${y})`} d={`M${i % 2 ? 104 : 124} ${y - 5}h20v10h-20Z`} />)}
      <P c="f9-yellow" d={star(124, 140, 9)} />
    </g>,
  ),
  // A carton with its date stamped on it, and the date is near.
  期: hand(
    <g>
      <g transform="rotate(7 122 90)">
        <P c="f9-white" d="M100 58h44v72h-44Z" />
        <P c="f9-blue" d="M100 58l10-20h24l10 20Z" />
        <P c="cast-silver" d="M110 30h24v8h-24Z" />
        <path className="f9-red-line" fill="none" d="M104 82h36v26h-36Z" />
        <text className="f9-sign" x="122" y="96" style={{ fill: '#c5392f', fontSize: 15 }}>HSD</text>
        <P c="f9-blue" d="M101 116q11-8 22 0t20 0v13h-42Z" />
      </g>
    </g>,
  ),
  // A dumpling on a rod, always just in front.
  前: around(
    <g>
      <P c="f9-red" d="M28 34q32-14 64 0l-2 9q-30-12-60 0Z" />
      <L c="f9-wood" w={5} d="M64 26C76-26 130-28 142 10" />
      <L w={2} d="M142 10q2 40-14 74" />
      <C x={122} y={96} r={17} c="f9-pink" /><C x={122} y={96} r={5} c="cast-paper" />
      <L c="f9-white-line" d="M112 88l4-3M130 90l-1 4M124 108l3-2M114 104l-2-4" />
    </g>,
  ),
  // Whoever is on top is a cat.
  上: head(
    <g>
      <L c="f9-line" w={11} d="M80 10c24-2 26 22 14 34" /><path fill="none" stroke="#e88d4a" strokeWidth="6.500" strokeLinecap="round" d="M80 10c24-2 26 22 14 34" />
      <P c="f9-orange" d="M40 22c-6-18 8-30 26-30s32 12 26 30q-26 8-52 0Z" />
      <P c="f9-orange" d="M26-8 24-34l13 10q7-2 14 0l13-10-2 26c0 22-36 22-36 0Z" />
      <L c="cast-tick" d="M31-7q5 4 9 0M48-7q5 4 9 0M42 0l2 2 2-2M66-6l2 8M76-4l2 8" />
      <P c="f9-white" d="M42 16a6 6 0 1 0 12 2ZM60 20a6 6 0 1 0 12-2Z" />
    </g>,
    0.84,
  ),
  // A cuckoo clock that goes off on the hour, over his head.
  时: head(
    <g>
      <P c="f9-brown" d="M38-14h44v46H38Z" />
      <P c="f9-red" d="M28-10 60-36l32 26-6 7-26-20-26 20Z" />
      <C x={60} y={12} r={14} c="cast-paper" /><L c="cast-tick" w={3} d="M60 3v9l8 4" />
      <L d="M38-2l-6 3 6 3-6 3" />
      <C x={22} y={2} r={11} c="f9-yellow" /><P c="f9-orange" d="M12 1 0 5l12 4Z" /><C x={21} y={-1} r={2} c="f9-dark" />
    </g>,
  ),
  // One more year, one more candle.
  岁: head(
    <g>
      <P c="cast-silver" d="M24 26h72l-6 9H30Z" />
      <P c="f9-pink" d="M30 4h60v22H30Z" /><P c="f9-white" d="M30 4h60v7q-5 8-10 0-5 8-10 0-5 8-10 0-5 8-10 0-5 8-10 0-5 8-10 0Z" />
      {[40, 60, 80].map((x) => <g key={x}><P c="f9-blue" d={`M${x - 4}-18h8v22h-8Z`} /><P c="f9-flame" d={`M${x}-36c7 8 8 15 0 16-8-1-7-8 0-16Z`} /></g>)}
    </g>,
    0.92,
  ),
  // The whole sky, carried on the head like a basket.
  天: head(
    <g>
      <P c="f9-sky" d="M-10 30C-10-12 22-32 60-32s70 20 70 62Z" />
      <C x={90} y={-4} r={11} c="f9-yellow" />
      <P c="f9-white" d="M10 16c-9-1-8-13 2-12 0-11 17-13 20-3 11-3 14 13 4 15Z" />
      <P c="f9-white" d="M56 0c-8-1-6-11 2-10 2-9 15-9 17 0 8-1 9 9 2 10Z" />
      <P c="cast-silver" d="M-14 28h148v7H-14Z" />
    </g>,
    1.1,
  ),
  // A suitcase covered in somewhere else.
  外: hand(
    <g>
      <L c="f9-line" w={5} d="M100 108V98h18v10" />
      <P c="f9-brown" d="M88 108h46q6 0 6 6v24q0 6-6 6H88q-6 0-6-6v-24q0-6 6-6Z" />
      <L c="cast-tick" d="M94 108v36M128 108v36" />
      <C x={103} y={121} r={7} c="f9-sky" /><P c="rig-red" d="M110 128h14v11h-14Z" /><P c="f9-yellow" d={star(120, 116, 7)} />
    </g>,
    undefined,
    'M99 100q9 6 18 0',
  ),
  // A long nightcap: said goodnight at seven.
  晚: head(
    <g>
      <P c="f9-navy" d="M24 36C24 0 46-18 68-16c30 2 52 28 58 62l-14 4c-8-22-16-28-24-22l8 14q-32-12-64 4Z" />
      <L c="f9-white-line" d="M44-6q18 6 18 26M76-14q14 10 14 26" />
      <P c="f9-fur" d="M22 30q38-16 76 0l-2 12q-36-14-72 0Z" />
      <P c="f9-yellow" d={star(119, 58, 14)} />
    </g>,
    0.9,
  ),
  // Cowboy from the far west.
  西: head(
    <g>
      <P c="f9-brown" d="M34 24 38-18q4-14 22-2 18-12 22 2l4 42Z" />
      <P c="f9-red" d="M35 12h50l1 10H34Z" /><P c="f9-gold" d={star(60, 16, 8)} />
      <P c="f9-brown" d="M-14 8C4 12 16 24 36 24h48c20 0 32-12 50-16 6 16-16 34-46 34q-28-8-56 0C2 42-20 24-14 8Z" />
    </g>,
    1.04,
  ),
  // A private cloud, raining on nobody else.
  下: around(
    <g>
      <P c="f9-cloud" d="M14 6C-4 6-2-18 16-18 18-36 46-40 56-26c14-16 42-10 44 8 22-4 26 24 6 24Z" />
      <P c="f9-drop" d={drop(10, 16)} /><P c="f9-drop" d={drop(-4, 44)} /><P c="f9-drop" d={drop(14, 66)} />
      <P c="f9-drop" d={drop(108, 14)} /><P c="f9-drop" d={drop(122, 42)} /><P c="f9-drop" d={drop(106, 64)} />
    </g>,
    0.95,
  ),
  // Glasses with corners: everything seen through them is square.
  方: {
    slot: 'eyes',
    Item: still(
      <g>
        <path className="cast-lens" d="M14 46h42v38H14ZM64 46h42v38H64Z" />
        <L c="f9-red-line" w={6} d="M12 44h44v40H12ZM64 44h44v40H64ZM56 56h8M12 52 0 46M108 52l12-6" />
      </g>,
    ),
  },
  // Cardboard wings, taped on.
  飞: back(
    <Pair>
      <P c="cast-board" d="M38 58C16 30-6 24-28 24l8 16-12 6 14 10-10 10 18 6-4 14c14 0 38 4 52 6Z" />
      <L c="cast-tick" d="M-14 40 22 66M-14 58l34 14M-4 76l28 2" />
      <P c="f9-sky" d="m2 40 14-10 6 8-14 10Z" />
    </Pair>,
    0.9,
  ),
  // A hat nobody can see over.
  高: head(
    <g>
      <P c="f9-navy" d="M38 20 34-42q26-9 52 0l-4 62Z" />
      <P c="f9-red" d="M37 2h46l-1 12H38Z" /><P c="f9-gold" d="M36-20h48l-1 8H37Z" />
      <P c="f9-navy" d="M20 16q40-10 80 0 8 8-2 12-38-10-76 0-10-4-2-12Z" />
      <P c="f9-red" d="M86-42 104-52l-4 16Z" />
    </g>,
    1.12,
  ),
  // Right hand, chopsticks, dumpling: the mouth is waiting.
  右: hand(
    <g>
      <P c="cast-paper" d="M114 58c0-16 34-20 34 0 0 12-34 14-34 0Z" /><L c="cast-print" d="M122 50q4 6 2 10M132 46q3 8 1 14" />
      <L c="f9-wood" w={4.5} d="M94 116 134 54M104 122l40-58" />
      <L c="rig-steam" d="M130 38q-5-6 0-12M142 40q-4-5 1-10" />
    </g>,
    undefined,
    'M99 104q10 8 18 -2',
  ),
  // A telescope long enough to reach tomorrow's clouds.
  远: {
    slot: 'eyes',
    Item: still(
      <g>
        <P c="f9-gold" d="m80 54 30-10 8 22-30 10Z" />
        <P c="f9-red" d="m110 42 24-8 9 26-24 8Z" />
        <P c="f9-gold" d="m134 30 18-6 12 34-18 6Z" />
        <C x={76} y={66} r={15} c="cast-silver" /><C x={76} y={66} r={8} c="f9-dark" /><C x={79} y={62} r={2.6} c="f9-white" />
      </g>,
    ),
  },
  // Toothbrush, foam, and hair that has not woken up.
  早: {
    slot: 'hand',
    size: 0.86,
    Skin: () => <path d="M54 12C40 6 34-8 40-18c4 10 12 12 20 8 0-10 8-18 18-18-6 6-8 14-6 22-4 8-10 10-18 6Z" />,
    Item: held(
      <g>
        <L c="f9-blue-line" w={10} d="M128 100 82 88" />
        <P c="f9-white" d="m66 68 28 6-3 14-28-6Z" />
        <L c="cast-tick" d="m71 70-3 12M78 71l-3 12M85 73l-3 12" />
        {[[58, 88, 9], [72, 94, 8], [46, 92, 6], [86, 96, 5], [50, 82, 5]].map(([x, y, r]) => <C key={x} x={x} y={y} r={r} c="f9-white" />)}
        {[[22, 40, 6], [10, 60, 4], [30, 22, 3]].map(([x, y, r]) => <C key={x} x={x} y={y} r={r} c="f9-white" />)}
      </g>,
      'M106 92q8 12 20 6',
    ),
  },
  // Yesterday's leaf, still stuck to the head.
  昨: head(
    <g>
      <g transform="rotate(14 66 4)">
        <P c="f9-yellow" d="M22 20C24-6 46-24 74-20q22 2 42-18c2 30-10 58-42 60-22 2-34-10-52-2Z" />
        <P c="f9-brown" d="M96-14c10 0 16-8 20-24 1 16-2 28-8 34-2-6-6-10-12-10Z" />
        <L c="cast-tick" w={3} d="M22 20q44-6 74-40M48 14l-4-16M66 6l-4-18M80-4l18 6M58 11l14 8" />
        <L c="f9-wood" w={4} d="M24 20 8 30" />
      </g>
      <L d="M128 30q6 6 2 14M138 18q10 12 2 28" />
    </g>,
  ),
  // One enormous arrow, and it points left.
  左: head(
    <g>
      <P c="f9-orange" d="M-30-2 18-36v18h88v32H18v18Z" />
      <L c="f9-white-line" w={4} d="M20-9h74" />
    </g>,
  ),
  // A super cape, collar up.
  超: back(
    <g>
      <P c="f9-red" d="M30 58 18 26q18 8 30 22h24q12-14 30-22L90 58c22 14 40 46 56 74-18-10-24 2-34 6-8-12-18-6-24 4-10-12-20-12-28 0-10-12-20-8-28 0-6-12-16-14-30-6C18 108 14 78 30 58Z" />
      <P c="f9-gold" d={star(20, 112, 10)} />
    </g>,
    1.08,
  ),
  // Comb, wattle and tail: dawn is announced.
  晨: {
    slot: 'head',
    size: 0.95,
    Back: still(
      <g>
        <P c="f9-teal" d="M30 104C-4 110-22 84-16 52 0 70 16 76 34 84Z" />
        <P c="f9-navy" d="M30 108C2 128-22 120-30 96c18 8 34 2 52-6Z" />
        <P c="f9-orange" d="M32 92C10 78 6 56 14 34c6 24 18 34 30 42Z" />
      </g>,
    ),
    Item: still(
      <g>
        <P c="f9-red" d="M36 24C20 14 24-8 40-4c-2-22 22-26 26-8 8-18 30-10 22 8 14-4 16 18 0 24-18-10-36-6-52 4Z" />
        <P c="f9-red" d="M54 92c-10 8-8 22 2 20 4 0 6-4 4-10 0 6 2 12 8 10 8-4 4-16-4-20Z" />
      </g>,
    ),
  },
  // A party horn and enough hot air for a tall tale.
  吹: hand(
    <g>
      <L c="f9-gold-line" w={8} d="M66 88q30 18 56 2" />
      <P c="f9-gold" d="M118 82 146 68q8 20-4 40l-22-12Z" />
      <P c="f9-white" d={puff(150, 60)} /><P c="f9-white" d={puff(152, 120)} />
      <L d="M152 86h8M148 72l6-4" />
    </g>,
    0.9,
  ),
  // A peach branch has decided the head is a good place for spring.
  春: head(
    <g>
      <L c="f9-wood" d="M60 14C56-6 44-12 22-16M56 2c-6-14-2-24 2-32M60 10c10-16 22-20 44-24M82-6c4-10 8-16 18-20" />
      <P c="f9-leaf" d="M36-10c-6 12-16 12-20 6 6-8 12-8 20-6ZM88-8c4 12 16 14 22 8-6-8-14-10-22-8Z" />
      {flower(20, -18, 9)}{flower(58, -32, 9)}{flower(106, -12, 9)}{flower(96, -30, 7)}{flower(40, 4, 7)}
    </g>,
    0.94,
  ),
  // A lampshade with its pull cord.
  灯: head(
    <g>
      <P c="f9-yellow" d="M42-22h36l24 54H18Z" />
      <L c="cast-tick" d="M50-20 38 30M70-20l12 50M60-20v50" />
      <P c="f9-red" d="M16 28h88v9H16ZM40-27h40v8H40Z" />
      <L d="M100 36v26" /><C x={100} y={68} r={7} c="rig-red" />
      <L c="f9-gold-line" w={4} d="M6 46l-12 8M14 56l-6 12" />
    </g>,
  ),
  // One scarf, three turns, chin gone.
  冬: {
    slot: 'neck',
    Item: still(
      <g>
        <P c="f9-red" d="M86 100l20-8 26 36-22 14Z" />
        <L c="f9-white-line" w={4} d="m100 112 18-10M110 128l18-10" />
        <L c="f9-red-line" w={4} d="m112 143 1 10M120 139l4 9M128 133l8 7" />
        <P c="f9-red" d="M14 90C-4 96 0 122 18 120q42 10 84 0c18 2 22-24 4-30q-46 18-92 0Z" />
        <L c="f9-white-line" w={4} d="M28 96v24M52 101v23M76 101v22M98 96l2 22M12 106q48 14 96 0" />
      </g>,
    ),
  },
  // A thermometer as tall as the one holding it.
  度: hand(
    <g>
      <P c="f9-white" d="M104 40q0-10 10-10t10 10v68a17 17 0 1 1-20 0Z" />
      <C x={114} y={121} r={10} c="f9-red" /><L c="f9-red-line" w={6} d="M114 116V62" />
      <L c="cast-tick" d="M124 46h8M124 58h5M124 70h8M124 82h5M124 94h8" />
    </g>,
    undefined,
    'M99 100q12 8 28 0',
  ),
  // Just this second out of the egg.
  刚: head(
    <g>
      <P c="f9-white" d="M24 36C22 2 40-20 60-20s38 22 36 56l-10-10-8 12-9-14-9 14-9-14-9 14-8-12Z" />
      <P c="f9-white" d="M8 108l12 8 9-12 10 12 10-12 11 12 11-12 10 12 10-12 9 12 12-8c2 26-22 38-52 38S6 134 8 108Z" />
      <L d="M44-8l8 8-6 6M80 2l-6 6" />
    </g>,
    0.74,
  ),
  // Popcorn for the show in the sky.
  观: hand(
    <g>
      {[[100, 92], [113, 84], [127, 91], [108, 98], [121, 99], [93, 100], [133, 101]].map(([x, y]) => <C key={x} x={x} y={y} r={8.5} c="cast-paper" />)}
      <P c="f9-white" d="M90 102h48l-7 40H97Z" />
      <P c="rig-red" d="M97 102h9l3 40h-8ZM118 102h9l-5 40h-7Z" />
    </g>,
    undefined,
    'M92 108q9 10 22 4',
  ),
  // The village loudspeaker on its pole, one horn each way.
  广: head(
    <g>
      <L c="f9-wood" w={7} d="M60 8v-44" />
      <Pair>
        <P c="f9-red" d="M52-30 12-48v48l40-14Z" />
        <P c="cast-silver" d="M12-48q-18 24 0 48 12-24 0-48Z" />
        <L d="M-10-34q-8 10 0 20M-22-42q-14 18 0 36" />
      </Pair>
      <P c="f9-teal" d="M50-34h20v24H50Z" />
    </g>,
  ),
  // One ball of red thread and nowhere it has not been.
  红: {
    slot: 'around',
    size: 0.92,
    Back: still(<L c="f9-red-line" w={4} d="M104 112C150 70 128 0 74 4 40 8 56-28 30-20S2 4 16 22-20 54-6 74" />),
    Item: still(
      <g>
        <L c="f9-red-line" w={4} d="M-6 74c14 22 34 2 56 22s16 30 46 24M14 104c32 6 60-20 96-14" />
        <C x={112} y={116} r={23} c="rig-red" />
        <L c="f9-white-line" w={2.2} d="M95 108q18-6 34 6M92 118q20-2 32 16M104 96q18 10 22 36M118 95q-16 14-20 40" />
      </g>,
    ),
  },
  // Wound too tight: out it jumps.
  忽: hand(
    <g>
      <L d="M114 98 102 90l24-8-22-8 20-8" w={3.4} />
      <C x={122} y={52} r={15} c="f9-yellow" />
      <P c="f9-violet" d="M108 46q-14-2-16-16 16 0 22 8 0-14 10-20 8 10 3 18 10-8 18-2-4 12-17 14Z" />
      <C x={117} y={52} r={2.4} c="f9-dark" /><C x={128} y={52} r={2.4} c="f9-dark" /><L c="cast-tick" d="M116 58q6 6 12 0" />
      <P c="f9-teal" d="M96 100h36v36H96Z" /><P c="f9-yellow" d={star(114, 118, 11)} />
      <P c="f9-red" d="m96 100-14-12 6-6 16 14Z" />
    </g>,
    0.9,
  ),
  // Two tins and a long red string: talking between two places.
  际: around(
    <g>
      <L c="f9-red-line" w={3} d="M126 58C130-4 40-32 6 6S-22 68-10 94" />
      <g transform="rotate(14 118 72)"><P c="cast-silver" d="M104 56h28v34h-28Z" /><P c="f9-red" d="M104 66h28v13h-28Z" /><ellipse className="cast-silver" cx="118" cy="56" rx="14" ry="5" /></g>
      <g transform="rotate(-20 -6 108)"><P c="cast-silver" d="M-20 92H8v34h-28Z" /><P c="f9-blue" d="M-20 102H8v13h-28Z" /><ellipse className="cast-silver" cx="-6" cy="92" rx="14" ry="5" /></g>
      <L d="M140 46l8-6M146 62h10" />
    </g>,
  ),
  // The lion dance head: it must be a holiday.
  节: head(
    <g>
      <Pair><P c="f9-yellow" d="M20 14 4-8q18-6 32 6Z" /></Pair>
      <P c="f9-white" d="M48-24q12-30 30-14-14 0-16 16Z" />
      <P c="f9-red" d="M14 32C8-4 30-26 60-26s52 22 46 58q-46-18-92 0Z" />
      <Pair><C x={39} y={2} r={13} c="f9-white" /><C x={41} y={4} r={6.5} c="f9-dark" /><L c="f9-gold-line" w={7} d="M24-12q14-12 30-2" /></Pair>
      <C x={60} y={15} r={8} c="f9-gold" />
      <L c="f9-white-line" w={9} d="M14 34q8-10 16-4t15-4 15 4 15-4 15 4 16 4" />
    </g>,
    1.02,
  ),
  // Magnifying glass: one eye has come very close.
  近: {
    slot: 'eyes',
    size: 0.96,
    Item: still(
      <g>
        <L c="f9-wood" w={11} d="M24 90-10 124" />
        <C x={42} y={64} r={29} c="f9-white" />
        <C x={45} y={66} r={17} c="f9-dark" /><C x={52} y={58} r={6} c="f9-white" /><C x={38} y={74} r={3} c="f9-white" />
        <circle className="f9-gold-line" fill="none" cx="42" cy="64" r="30" style={{ strokeWidth: 6.5 }} />
      </g>,
    ),
  },
  // Waited so long that a spider has moved in.
  久: head(
    <g>
      <L w={2.4} d="M-14-20 50 24M-14-20l20 68M-14-20 70-6M-14-20 34 40M-14-20l6 82" />
      <L w={2.4} d="M26-13q-12 8-7 16-12 2-9 13-10 2-9 12-8 1-8 10M44-10q-12 10-8 22-14 2-12 18-12 2-12 16-10 0-12 12" />
      <L w={2.4} d="M106 28v42" />
      <L w={3.4} d="m98 74-10-6-4 6M98 80l-12 2-2 8M100 86l-6 8M114 74l10-6 4 6M114 80l12 2 2 8M112 86l6 8" />
      <C x={106} y={80} r={10} c="f9-violet" /><C x={102} y={78} r={2.6} c="f9-white" /><C x={110} y={78} r={2.6} c="f9-white" />
    </g>,
  ),
  // A jar of fireflies: enough light to read by.
  亮: hand(
    <g>
      <L c="f9-gold-line" w={3.4} d="M112 68V56M134 76l9-9M140 100h12M92 76l-8-9M138 126l9 7" />
      <P c="f9-navy" d="M100 82h26v6q12 6 12 16v30q0 8-8 8H96q-8 0-8-8v-30q0-10 12-16Z" />
      <P c="f9-brown" d="M98 74h30v9H98Z" />
      {[[102, 104, 6], [122, 114, 7], [106, 130, 5], [126, 96, 4.5]].map(([x, y, r]) => <C key={x} x={x} y={y} r={r} c="f9-yellow" />)}
    </g>,
    0.88,
    'M90 108q9 10 22 4',
  ),
  // The sand has run out: the very end.
  末: hand(
    <g>
      <P c="f9-ice" d="M100 46h44q0 22-18 40 18 18 18 40h-44q0-22 18-40-18-18-18-40Z" />
      <P c="f9-yellow" d="M104 124q2-22 18-24 16 2 18 24Z" />
      <L c="f9-gold-line" w={2.6} d="M122 86v14" />
      <P c="f9-brown" d="M94 34h56v13H94ZM94 125h56v13H94Z" />
    </g>,
  ),
  // Speaks the common tongue, and only says hello in it.
  普: head(
    <g>
      <P c="f9-white" d="M62-36c32 0 56 9 56 24s-24 24-56 24c-4 0-9 0-13-1L30 22l5-16C17 1 6-5 6-12c0-15 24-24 56-24Z" />
      <text className="f9-sign" x="62" y="-11" style={{ fontSize: 24 }}>nǐ hǎo</text>
    </g>,
  ),
  // A little cloth doll that asks the sky to stay dry.
  晴: hand(
    <g>
      <L c="f9-wood" w={5} d="M104 112 124 12" />
      <L d="M124 12h14v12" />
      <P c="f9-white" d="M128 50c-6 12-22 20-18 42q8-8 15 0 8-8 16 0 7-8 15 0c3-24-14-30-18-42Z" />
      <C x={138} y={40} r={19} c="f9-white" />
      <L c="cast-tick" w={3} d="M128 38q4-4 8 0M141 38q4-4 8 0M132 47q6 6 12 0" />
      <L c="f9-red-line" w={5} d="M128 58h20" />
    </g>,
    0.88,
  ),
  // Raking up what the season dropped.
  秋: hand(
    <g>
      <L c="f9-wood" w={5} d="M102 70 120 130" />
      <L c="f9-wood" w={5} d="M120 130 98 142M120 130l-8 16M120 130l8 16M120 130l22 8" />
      <P c="f9-orange" d="M126 70c2-12 16-14 20-8-2 12-14 16-20 8ZM134 104c10-8 20-2 20 4-8 8-18 4-20-4Z" />
      <P c="f9-yellow" d="M140 36c8-10 20-6 20 0-6 10-18 8-20 0Z" />
      <P c="f9-red" d="M86 134c6-10 18-6 18 0-6 10-16 8-18 0Z" />
    </g>,
    undefined,
    'M98 98q10 10 20 0',
  ),
  // A fat piggy bank, fed one coin at a time.
  省: hand(
    <g>
      <C x={118} y={62} r={11} c="f9-gold" /><L c="cast-tick" d="M118 56v12M112 78l-3 5M126 76l3 6" />
      <P c="f9-pink" d="M94 100l-2-16 16 8q14-6 26 2 14 10 6 28l-4 4v12h-10v-8h-14v8h-10v-12q-12-6-8-26Z" />
      <ellipse className="f9-pink" cx="142" cy="110" rx="9" ry="10" /><C x={140} y={108} r={2} c="f9-dark" /><C x={144} y={113} r={2} c="f9-dark" />
      <C x={124} y={102} r={2.6} c="f9-dark" /><L c="cast-tick" w={3} d="M108 95h14" />
    </g>,
    0.9,
    'M88 108q9 10 22 4',
  ),
  // Standing exactly in first place.
  位: around(
    <g>
      <P c="cast-silver" d="M-24 122h38v24h-38Z" /><P c="f9-brown" d="M106 130h38v16h-38Z" />
      <P c="f9-gold" d="M14 106h92v40H14Z" />
      <L c="cast-tick" w={6} d="m52 118 10-6v26M52 138h20" />
      <P c="f9-red" d="M10 100h100v9H10Z" />
    </g>,
  ),
  // A duck swim ring, summer or not.
  夏: around(
    <g>
      <P c="f9-yellow" d="M-10 98c0-14 30-18 36-12 10 14 58 14 68 0 8-8 36-4 36 12 0 24-32 40-70 40s-70-16-70-40Z" />
      <L c="f9-white-line" w={7} d="M8 112q10 14 26 16" />
      <P c="f9-yellow" d="M108 90c-6-28 6-42 20-40 18 2 20 30 4 40Z" />
      <P c="f9-orange" d="M138 64q18 0 18 8-10 8-20 4Z" /><C x={130} y={62} r={3.6} c="f9-dark" />
    </g>,
    0.9,
  ),
  // A sunflower on a stalk, all of it facing one way.
  向: head(
    <g>
      <L c="f9-leaf-line" w={7} d="M58 14c-4-20 6-28 22-30" />
      <P c="f9-leaf" d="M54 4C38 8 24-2 24-14c16-2 28 4 30 18Z" />
      <g transform="rotate(34 88 -14)">
        {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a) => <ellipse key={a} className="f9-yellow" cx="88" cy="-37" rx="7" ry="13" transform={`rotate(${a} 88 -14)`} />)}
        <C x={88} y={-14} r={16} c="f9-brown" />
        <L c="cast-tick" d="M80-18h2M90-22h2M94-12h2M84-8h2M88-15h1" />
      </g>
    </g>,
    0.9,
  ),
  // A balcony rail, a pot of flowers and nothing to do.
  阳: around(
    <g>
      <L c="f9-wood" w={5} d="M-14 108v36M6 108v36M26 108v36M46 108v36M66 108v36M86 108v36M106 108v36M126 108v36" />
      <P c="f9-brown" d="M-22 100h164v11H-22ZM-20 138h160v8H-20Z" />
      {flower(130, 68, 9)}
      <L c="f9-leaf-line" w={4} d="M130 78v12" />
      <P c="f9-red" d="M116 86h28l-5 16h-18Z" />
    </g>,
  ),
  // A cloak with the night sewn on it, moon and all.
  夜: back(
    <g>
      <P c="f9-night" d="M60-28C22-28-2 12-4 56c-2 32-8 56-24 80 12-4 18 0 22 8 10-10 22-8 28 2 10-12 24-12 38 0 14-12 28-12 38 0 6-10 18-12 28-2 4-8 10-12 22-8-16-24-22-48-24-80-2-44-26-84-64-84Z" />
      <P c="f9-yellow" d="M16-2a15 15 0 1 0 14 24A12 12 0 0 1 16-2Z" />
      <P c="f9-yellow" d={star(108, 24, 10)} /><P c="f9-yellow" d={star(4, 90, 8)} /><P c="f9-yellow" d={star(120, 94, 7)} /><P c="f9-white" d={star(86, -8, 5)} />
    </g>,
    1.04,
  ),
  // Done before anybody asked: a tick as big as the head.
  已: hand(
    <g>
      <L c="f9-wood" w={6} d="M104 112 122 60" />
      <C x={128} y={42} r={27} c="f9-leaf" />
      <L c="f9-white-line" w={8} d="m114 42 10 11 19-22" />
    </g>,
    0.96,
  ),
  // A grey cloud round the neck, the moon hiding in it.
  阴: {
    slot: 'neck',
    Item: still(
      <g>
        <P c="f9-yellow" d="M126 62a26 26 0 1 0 14 46 21 21 0 0 1-14-46Z" />
        <P c="f9-cloud" d="M4 122c-18 0-22-24-2-26-2-12 20-18 28-6 4 10 16 14 30 14s28-4 32-14c10-12 34-4 30 10 18-2 24 24 4 24-2 12-24 16-32 8-8 10-26 10-32 2-10 8-26 6-30-2-10 6-26 0-28-10Z" />
        <L d="M20 112q8 8 18 4M80 118q10 4 16-6" />
      </g>,
    ),
  },
  // A golden loop that never gets to the end.
  永: head(
    <g>
      <L c="f9-gold-line" w={12} d="M60-10C46-34 10-34 10-10s36 24 50 0c14-24 50-24 50 0s-36 24-50 0Z" />
      <L c="f9-white-line" w={2} d="M20-18q8-10 20-6M82 0q12 4 20-4" />
      <P c="f9-gold" d={star(118, -34, 9)} />
    </g>,
  ),
  // Over the hurdle, and a higher one next.
  越: around(
    <g>
      <L c="f9-line" w={8} d="M-10 144v-44M130 144v-44" />
      <L c="f9-line" w={6} d="M-22 144h24M118 144h24" />
      <P c="f9-white" d="M-18 92h156v18H-18Z" />
      <P c="rig-red" d="M0 92h20l-10 18h-20ZM48 92h20l-10 18H38ZM96 92h20l-10 18H86Z" />
      <L d="M-18 66l-12-6M-18 80h-14M138 66l12-6" />
    </g>,
  ),
  // Brought its own chair, legs in the air.
  座: {
    slot: 'back',
    size: 1.08,
    Back: still(
      <g transform="rotate(20 98 54)">
        <L c="f9-wood" w={8} d="M84 44V-16M126 44V-16M84 44v52M126 44v52M106 50l30 36" />
        <P c="f9-brown" d="M80-18h50v12H80ZM84 2h42v9H84ZM76 40h60v13H76Z" />
      </g>,
    ),
    Item: still(<L c="f9-red-line" w={5} d="M27 66q18 28 60 36" />),
  },
  // One lollipop for every single one of them.
  每: around(
    <g>
      {([[-12, 140, 'f9-pink'], [58, 154, 'f9-yellow'], [132, 140, 'f9-blue']] as const).map(([x, y, c]) => (
        <g key={x}>
          {mini(x, y, 0.36)}
          <L c="f9-wood" w={4} d={`M${x + 12} ${y - 8}l8-34`} />
          <C x={x + 21} y={y - 46} r={11} c={c} />
          <L c="f9-white-line" w={2.6} d={`M${x + 16} ${y - 46}a5 5 0 1 1 5 5`} />
        </g>
      ))}
    </g>,
  ),
  // A framed picture of the time it was small.
  曾: hand(
    <g transform="rotate(6 116 100)">
      <P c="f9-gold" d="M94 72h48v56H94Z" /><P c="cast-paper" d="M100 78h36v44h-36Z" />
      <path className="cast-ink" d="M118 84c3 0 11 10 11 18 0 7-4 10-11 10s-11-3-11-10c0-8 8-18 11-18Z" />
      <C x={114} y={101} r={2.6} c="f9-white" /><C x={122} y={101} r={2.6} c="f9-white" />
      <L c="f9-red-line" w={2.6} d="M110 117h16" />
    </g>,
    undefined,
    'M92 108q9 10 22 4',
  ),
  // Emperor for a dynasty: flat crown, curtains of beads.
  朝: head(
    <g>
      <P c="f9-navy" d="M32 28V-4h56v32q-28-10-56 0Z" />
      <P c="f9-red" d="M33 10q27-8 54 0v8q-27-8-54 0Z" />
      <P c="f9-navy" d="M-8-18h136v14H-8Z" /><L c="f9-gold-line" w={3} d="M-6-18h132" />
      <Pair>{[-4, 14].map((x) => <g key={x}><L d={`M${x}-4v44`} />{[6, 20, 34].map((y) => <C key={y} x={x} y={y} r={4.6} c="f9-gold" />)}<C x={x} y={44} r={5} c="f9-red" /></g>)}</Pair>
      <C x={60} y={-23} r={6} c="f9-gold" />
    </g>,
    1.08,
  ),
  // Somebody else's face on a stick: standing in for them today.
  代: hand(
    <g>
      <L c="f9-wood" w={5} d="M106 116 122 76" />
      <P c="cast-paper" d="M102 34q26-14 48 2 4 36-22 46-28-8-26-48Z" />
      <L c="cast-tick" w={3} d="M110 48q6-7 13 0M131 49q6-7 13 0M115 62q11 12 24 0" />
      <C x={111} y={61} r={4} c="f9-pink" /><C x={143} y={62} r={4} c="f9-pink" />
      <L d="M106 32q6-12 20-8 10-10 22 6" />
    </g>,
  ),
  // The regular's stamp card, one stamp short.
  常: hand(
    <g>
      <g transform="rotate(8 124 80)">
        <P c="f9-teal" d="M92 46h64v70h-64Z" />
        <P c="f9-white" d="M97 62h54v49H97Z" />
        <L c="f9-white-line" w={4} d="M104 54h40" />
        {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <C key={`${r}${c}`} x={108 + c * 16} y={72 + r * 15} r={5.5} c={r === 2 && c === 2 ? 'f9-white' : 'f9-red'} />))}
      </g>
    </g>,
  ),
  // A snow globe brought home to remember it by.
  纪: hand(
    <g>
      <C x={124} y={76} r={32} c="f9-ice" />
      <P c="f9-red" d="M108 80l16-16 16 16ZM113 80h22v16h-22Z" />
      <P c="f9-white" d="M97 92q27 14 54 0l-4 8q-23 14-46 0Z" />
      <L c="f9-white-line" w={4} d="M108 58h.1M140 60h.1M124 52h.1M102 74h.1M147 76h.1" />
      <P c="f9-brown" d="M100 102h48l8 20h-64Z" />
      <L c="f9-gold-line" w={3} d="M112 112h24" />
    </g>,
  ),
  // Carries the view behind it, in case there is none.
  景: back(
    <g>
      <P c="f9-sky" d="M-24 122V30L-6 8l20 26 30-44 30 34 24-18 46 52v64Z" />
      <P c="f9-teal" d="M-24 122V70l24-30 30 40 26-24 34 34 24-28 30 28v32Z" />
      <P c="f9-white" d="m36 0 8-10 10 11-7-2-5 6ZM-10 13l4-5 6 7Z" />
      <C x={120} y={38} r={9} c="f9-orange" />
      <P c="f9-brown" d="M-28 118h152v9H-28Z" />
    </g>,
  ),
  // A garden plot on the head: tree, hut and fence.
  境: head(
    <g>
      <L c="f9-wood" w={5} d="M32 14V-10" /><C x={32} y={-20} r={17} c="f9-leaf" /><C x={38} y={-26} r={4} c="f9-red" />
      <P c="f9-white" d="M62-4h28v22H62Z" /><P c="f9-red" d="m56-2 20-20 20 20Z" /><P c="f9-brown" d="M71 6h10v12H71Z" />
      <P c="f9-brown" d="M12 18q48-10 96 0-6 20-20 16-26-10-56 0-16 2-20-16Z" />
      <P c="f9-leaf" d="M12 18q6-10 12-2 6-10 14-2 10-10 18 0 10-8 18 0 10-8 18 2 10-6 16 2-48-8-96 0Z" />
    </g>,
    1.05,
  ),
  // Inside the television, reading the situation out.
  况: around(
    <g>
      <path fill="none" d="M-12-4h144v132H-12Z" style={{ stroke: '#a8703f', strokeWidth: 13, strokeLinejoin: 'round' }} />
      <L c="f9-line" w={4} d="M60-10 34-38M60-10l26-28" />
      <C x={34} y={-38} r={5} c="f9-red" /><C x={86} y={-38} r={5} c="f9-red" />
      <P c="f9-red" d="M-6 106h132v18H-6Z" />
      <L c="f9-white-line" w={4} d="M4 115h64M82 115h16" />
    </g>,
    0.9,
  ),
  // A thick tear-off calendar, one page halfway off.
  历: head(
    <g>
      <P c="cast-silver" d="M30-18h64v54H30Z" />
      <P c="f9-white" d="M26-20h62v52H26Z" />
      <P c="f9-red" d="M26-24h62v16H26Z" />
      <Pair><L w={4} d="M40-30v12" /></Pair>
      <L c="cast-tick" w={5} d="M46 0h20L52 24" />
      <P c="f9-white" d="M88 8c10 2 22-6 30-16 4 18-6 34-30 32Z" />
    </g>,
  ),
  // Coming down under a parachute.
  落: back(
    <g>
      <L w={2} d="M-28 14 30 76M14 8l24 54M106 8 82 62M148 14 90 76" />
      <P c="f9-red" d="M-30 16C-24-26 14-40 60-40s84 14 90 56q-15-14-30 0-15-14-30 0-15-14-30 0-15-14-30 0-15-14-30 0-15-14-30 0Z" />
      <P c="f9-white" d="M60-40C40-32 28-12 30 16q15-14 30 0 15-14 30 0c2-28-10-48-30-56Z" />
    </g>,
    0.86,
  ),
  // A roast sweet potato, too hot to hold, held anyway.
  暖: hand(
    <g>
      <L c="rig-steam" d="M108 62q-8-8 0-16t0-14M124 62q-8-8 0-16t0-14M139 70q-5-6 1-12" />
      <g transform="rotate(-24 118 90)">
        <ellipse className="f9-violet" cx="118" cy="88" rx="17" ry="27" />
        <ellipse className="f9-yellow" cx="118" cy="72" rx="12" ry="12" />
      </g>
      <P c="cast-paper" d="M94 92l20 8 18-12-10 44h-18Z" />
    </g>,
    undefined,
    'M97 110q10 8 24-2',
  ),
  // Head of the queue, ticket in hand, two more behind.
  先: hand(
    <g>
      {mini(-20, 140, 0.34)}
      {mini(14, 148, 0.34)}
      <L c="f9-wood" w={5} d="M146 140V104M-42 140v-36" />
      <L c="f9-red-line" w={4} d="M-42 108q94 46 188 0" />
      <g transform="rotate(10 118 82)">
        <P c="f9-fur" d="M100 60h36v10a6 6 0 0 0 0 12v18h-36V82a6 6 0 0 0 0-12Z" />
        <P c="f9-red" d={star(118, 80, 11)} />
      </g>
    </g>,
    0.9,
  ),
  // The world on a stand, spun until it is dizzy.
  界: hand(
    <g>
      <L c="f9-line" w={5} d="M98 66c-10 28 12 52 40 36" />
      <C x={120} y={82} r={24} c="f9-blue" />
      <P c="f9-leaf" d="M104 70q10-10 18-4l-4 10 8 6-6 10-8-4-2-10ZM132 70l8 8-4 6-6-6ZM126 96l10-2-4 8Z" />
      <L c="f9-line" w={5} d="M118 110v16" /><P c="f9-brown" d="M100 126h36v10h-36Z" />
      <L d="M150 58q8 8 8 20" />
    </g>,
    undefined,
    'M106 114q10 8 20 0',
  ),
  // Three balloons, and the ground is getting further off.
  升: around(
    <g>
      <L w={2} d="M22 0q4 22 28 30M62-10q-6 20 0 20M100 0q-4 22-28 30" />
      {[[18, -20, 'f9-red'], [62, -30, 'f9-yellow'], [106, -18, 'f9-blue']].map(([x, y, c]) => (
        <g key={c as string}>
          <ellipse className={c as string} cx={x as number} cy={y as number} rx="19" ry="22" />
          <path className={c as string} d={`M${x} ${(y as number) + 21}l-6 9h12Z`} />
          <L c="f9-white-line" d={`M${(x as number) - 10} ${(y as number) - 6}q2-9 10-11`} />
        </g>
      ))}
      <P c="f9-brown" d="M47 26h26v8H47Z" />
      <L d="M-6 128v-16M6 140v-16M114 140v-16M126 128v-16" />
    </g>,
    0.86,
  ),
  // Three dolls, one out of the other: this generation and the next two.
  世: hand(
    <g>
      {([[108, 1], [142, 0.76], [166, 0.54]] as const).map(([x, k]) => (
        <g key={x} transform={`translate(${x} 140) scale(${k})`}>
          <P c="f9-red" d="M0-74c14 0 18 12 16 24 10 8 10 20 10 30 0 14-10 20-26 20s-26-6-26-20c0-10 0-22 10-30-2-12 2-24 16-24Z" />
          <C x={0} y={-53} r={11} c="f9-fur" />
          <L d="M-6-54h.1M6-54h.1M-3-48q3 3 6 0" w={3.4} />
          <C x={0} y={-20} r={10} c="f9-yellow" />
        </g>
      ))}
    </g>,
    0.9,
  ),
  // A rocket strapped on and lit.
  速: {
    slot: 'back',
    size: 0.96,
    Back: still(
      <g transform="rotate(32 100 70)">
        <P c="f9-flame" d="M84 108c-4 20 4 34 16 46 12-12 20-26 16-46Z" /><P c="f9-yellow" d="M92 108c-2 12 2 20 8 28 6-8 10-16 8-28Z" />
        <P c="f9-red" d="m82 76-18 36h24ZM118 76l18 36h-24Z" />
        <P c="f9-white" d="M100-18c24 24 24 80 16 126H84C76 62 76 6 100-18Z" />
        <P c="f9-red" d="M100-18c10 10 16 22 17 34H83c1-12 7-24 17-34Z" />
        <C x={100} y={44} r={11} c="f9-sky" />
      </g>,
    ),
    Item: still(<g><L c="f9-red-line" w={5} d="M30 62q22 36 68 40" /><L d="M-18 66h-18M-10 86h-24M-16 106h-18" /></g>),
  },
  // One button and it is all easy, or so they say.
  易: hand(
    <g>
      <P c="cast-silver" d="M92 108h66l8 24H84Z" />
      <P c="f9-red" d="M98 108q0-36 27-36t27 36Z" />
      <text className="f9-sign" x="125" y="95" style={{ fill: '#fff', fontSize: 20 }}>DỄ</text>
      <L c="f9-gold-line" d="M125 62V48M104 68 94 58M146 68l10-10" />
    </g>,
  ),
  // A temple bell for a helmet. Still ringing.
  钟: head(
    <g>
      <L w={6} d="M50-28q10-18 20 0" />
      <P c="f9-gold" d="M26 24C28-12 38-30 60-30s32 18 34 54l14 12q-48-14-96 0Z" />
      <L c="cast-tick" d="M32 6q28-10 56 0M36-12q24-8 48 0" />
      <L w={2.4} d="M104 34v16" /><C x={104} y={55} r={7} c="f9-brown" />
      <L d="M10-8q-10 14 0 28M-4-16q-18 22 0 44M110-8q10 14 0 28M124-16q18 22 0 44" />
    </g>,
  ),
  // A hoop going round and round, all week.
  周: {
    slot: 'around',
    Back: still(<g transform="rotate(-10 60 98)"><L c="f9-blue-line" w={8} d="M-24 98a84 22 0 0 1 168 0" /></g>),
    Item: still(
      <g transform="rotate(-10 60 98)">
        <L c="f9-blue-line" w={9} d="M-24 98a84 22 0 0 0 168 0" />
        <L c="f9-white-line" w={5} d="M-10 112q10 4 20 5M44 120q10 1 22 0M100 116q12-2 20-6" />
        <L d="M-36 82q-6 12 0 24M156 90q6 12-2 24" />
      </g>,
    ),
  },
  // A tiny fan against a very big summer.
  暑: hand(
    <g>
      <P c="f9-pink" d="M104 96h14v34q-7 6-14 0Z" />
      <C x={120} y={68} r={28} c="f9-white" />
      {[0, 120, 240].map((a) => <path key={a} className="f9-teal" d="M120 68c-6-12-2-24 8-22s6 16-8 22Z" transform={`rotate(${a} 120 68)`} />)}
      <C x={120} y={68} r={6} c="f9-pink" />
      <L d="M154 54q6 8 4 16M154 82q0 6-4 10" />
      <P c="f9-drop" d={drop(14, 20)} /><P c="f9-drop" d={drop(2, 44)} /><P c="f9-drop" d={drop(92, -2)} />
    </g>,
  ),
  // The washing out on a line, grabbing the sun.
  晒: {
    slot: 'around',
    Back: still(<g><L c="f9-wood" w={6} d="M-24-6v140M144-6v140" /><L w={3} d="M-24-2q84 14 168 0" /></g>),
    Item: still(
      <g>
        <P c="f9-red" d="M-22 2h20v26l10 8-6 10-24-16Z" /><L c="f9-white-line" d="M-22 12h20" />
        <P c="f9-blue" d="m106 4 16 2 16-4 14 14-9 8-5-5v27h-32V19l-5 5-9-9Z" />
        <P c="f9-yellow" d="M44 5h32l-2 26H63l-3-14-3 14H46Z" />
        {[[-14, 2], [122, 3], [60, 5]].map(([x, y]) => <P key={x} c="cast-board" d={`M${x - 3} ${y - 8}h6v14h-6Z`} />)}
      </g>,
    ),
  },
  // A film projector: the clouds are the screen.
  映: hand(
    <g>
      <path className="cast-lit" d="m140 106 26-22v48Z" />
      <C x={104} y={78} r={14} c="f9-teal" /><C x={134} y={74} r={17} c="f9-teal" />
      <C x={104} y={78} r={5} c="f9-white" /><C x={134} y={74} r={6} c="f9-white" />
      <P c="f9-brown" d="M92 92h42v32H92Z" /><P c="cast-silver" d="M134 98h10v18h-10Z" />
      <L w={4} d="M100 124l-6 16M124 124l6 16" />
    </g>,
    undefined,
    'M90 108q9 10 22 4',
  ),
  // Hiding under an upturned basket, in the dark.
  暗: {
    slot: 'eyes',
    size: 0.9,
    Item: still(
      <g>
        <P c="cast-board" d="M6 86C4 24 28-12 60-12s56 36 54 98q-54 14-108 0Z" />
        <L c="cast-tick" d="M22 22q38-14 76 0M14 42q46-14 92 0M40-4q-8 20-8 42M80-4q8 20 8 42M60-12v48" />
        <P c="f9-dark" d="M22 54q38-12 76 0 8 14-2 24-36-10-72 0-10-10-2-24Z" />
        <Pair><ellipse className="f9-white" cx="43" cy="64" rx="9" ry="8" /><C x={45} y={65} r={4} c="f9-dark" /></Pair>
        <P c="f9-brown" d="M2 82q58 14 116 0l2 9q-60 16-120 0Z" />
      </g>,
    ),
  },
  // A wheel of the four seasons: blossom, sun, leaf, snow.
  季: hand(
    <g>
      <L c="f9-wood" w={6} d="M108 130 120 100" />
      <C x={126} y={68} r={38} c="f9-white" />
      <L d="M126 30v76M88 68h76" />
      {flower(108, 50, 8)}
      <C x={145} y={50} r={7} c="f9-yellow" /><L c="f9-gold-line" w={3} d="M145 37v3M145 60v3M132 50h3M155 50h3M136 41l2 2M152 57l2 2M154 41l-2 2M138 57l-2 2" />
      <P c="f9-orange" d="M136 96q0-18 22-20 0 20-22 20Z" /><L d="M136 96l12-12" w={2.4} />
      <L c="f9-blue-line" w={3.4} d="M107 74v24M97 80l20 12M97 92l20-12" />
    </g>,
    0.92,
  ),
  // Frozen up to the middle in one large ice cube.
  寒: around(
    <g>
      <P c="f9-ice" d="M-4 92l14-8h104l10 10v44q-2 8-10 8H4q-8 0-8-8Z" />
      <P c="f9-ice" d="m8 140-2 14-6-14ZM40 146l-4 12-6-12ZM98 146l-5 16-5-16Z" />
      <L c="f9-white-line" w={5} d="M10 100l18-6M8 114l8-4M92 132l14-12" />
      <P c="f9-ice" d="M30 10q4-20 16-12 12-14 26-2 18-8 20 14l-7 14-4-12-7 16-4-14-8 10-6-12-8 12-6-14-6 12Z" />
    </g>,
    0.94,
  ),
  // Flash photography, a lot of it.
  闪: hand(
    <g>
      <P c="f9-yellow" d="m120 56 3-34 8 20 17-22-3 27 24-6-19 17 18 12-28 2Z" />
      <P c="f9-dark" d="M94 76h14l5-8h16l5 8h8v34H94Z" />
      <P c="cast-silver" d="M94 82h48v8H94Z" />
      <C x={118} y={95} r={13} c="cast-silver" /><C x={118} y={95} r={7} c="f9-blue" />
    </g>,
    undefined,
    'M92 106q9 10 22 4',
  ),
  // Sealed up in one perfectly round bubble.
  圆: {
    slot: 'around',
    size: 0.9,
    Item: still(
      <g>
        <circle className="cast-glass" fill="none" cx="60" cy="59" r="74" style={{ strokeWidth: 4.5 }} />
        <L c="cast-shine" d="M0 38q8-28 34-40" />
        <circle className="cast-glass" cx="134" cy="-6" r="10" /><circle className="cast-glass" cx="-12" cy="118" r="7" />
      </g>,
    ),
  },
}
