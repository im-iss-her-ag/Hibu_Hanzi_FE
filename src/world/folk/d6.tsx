// Realm 6, Xưởng Truyện: what each of the ninety wears, carries or stands among. Box 120 x 130 as in soul/rig.tsx.
import { Fragment, type ReactNode } from 'react'
import { BODY } from '../../mascot/shape'
import { Grip } from '../../mascot/cast/look/kit'
import type { FolkLook } from '../types'
import './d6.css'

const P = (c: string, d: string) => <path className={c} d={d} />
const L = (c: string, d: string, w?: number) => <path className={`f6-l ${c}`} d={d} strokeWidth={w ?? 3} />
const O = (c: string, cx: number, cy: number, r: number) => <circle className={c} cx={cx} cy={cy} r={r} />
const R = (c: string, x: number, y: number, width: number, height: number, rx = 3) => <rect className={c} x={x} y={y} width={width} height={height} rx={rx} />
/** A fourth arm for what he holds, when the face has taken the right one elsewhere. */
const Hold = ({ free }: { free: boolean }) => (free ? null : <Grip d="M88 96c6 9 13 10 20 5" />)
/** Something held in the right hand. */
const hand = (draw: () => ReactNode, size?: number): FolkLook => ({ slot: 'hand', size, Item: ({ free }) => <g><Hold free={free} />{draw()}</g> })
const head = (draw: () => ReactNode, size?: number): FolkLook => ({ slot: 'head', size, Item: () => <g>{draw()}</g> })
const around = (draw: () => ReactNode, size?: number): FolkLook => ({ slot: 'around', size, Item: () => <g>{draw()}</g> })
const back = (draw: () => ReactNode, size?: number): FolkLook => ({ slot: 'back', size, Back: () => <g>{draw()}</g>, Item: () => null })

/** A pencil lying from (0,0) upwards, l long. */
const pencil = (x: number, y: number, deg: number, l: number, w: number) => (
  <g transform={`translate(${x} ${y}) rotate(${deg})`}>
    {R('f6-pink', -w / 2, -4, w, w, 4)}
    {R('f6-sun', -w / 2, -l, w, l - 2, 1)}
    {P('f6-cream', `M${-w / 2} ${-l}L0 ${-l - w * 1.3} ${w / 2} ${-l}Z`)}
    {P('f6-dark', `M${-w / 6} ${-l - w * 0.87}L0 ${-l - w * 1.3} ${w / 6} ${-l - w * 0.87}Z`)}
  </g>
)
/** A small squid: a friend, a statue, a reflection. */
const mini = (x: number, y: number, s: number, c = 'f6-mini') => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className={c} d={BODY} strokeWidth={2.4 / s} />
    {O('muc-white', 44, 66, 12)}{O('muc-white', 76, 66, 12)}{O('muc-dark', 46, 67, 7)}{O('muc-dark', 74, 67, 7)}
  </g>
)
const star = (x: number, y: number, r: number, c = 'f6-sun') => P(c, `M${x} ${y - r}Q${x + r / 5} ${y - r / 5} ${x + r} ${y}Q${x + r / 5} ${y + r / 5} ${x} ${y + r}Q${x - r / 5} ${y + r / 5} ${x - r} ${y}Q${x - r / 5} ${y - r / 5} ${x} ${y - r}Z`)

export const DRAW: Readonly<Record<string, FolkLook>> = {
  // A scroll so long that it has reached the floor and gone on.
  读: hand(() => (
    <>
      {P('f6-cream', 'M96 82h26v22c0 16-10 24-28 24H0c-9 0-9-16 0-16h84c8 0 12-3 12-10Z')}
      {R('f6-wood', 90, 76, 38, 11, 5)}{O('f6-wood', 1, 120, 8)}
      {L('f6-ld', 'M102 94h14M102 103h14M101 112h11M14 120h14m8 0h18m8 0h12', 2.6)}
      <path className="rig-glasses" d="M44 50a15 15 0 1 1 0 30 15 15 0 0 1 0-30ZM76 50a15 15 0 1 1 0 30 15 15 0 0 1 0-30ZM59 63q1-2 2 0" />
    </>
  )),
  // A rooster on his head, at full volume.
  叫: head(() => (
    <>
      {P('f6-sky', 'M48 4C28 6 16-6 20-24c6 10 14 10 20 8-4-8-2-14 2-18 0 12 10 16 18 20Z')}
      {P('f6-red', 'M68-24c-2-8 6-10 8-4 2-8 12-6 9 2 6-3 11 3 5 7Z')}
      {P('f6-cream', 'M40 2c2-14 14-20 26-18 0-10 8-14 16-12 10 3 10 14 6 20-2 14-12 20-26 20S42 10 40 2Z')}
      {P('f6-sun', 'M88-21l18-7-12 10 11 8-18-3Z')}
      {O('f6-dark', 79, -18, 2.8)}{O('f6-red', 86, -7, 4)}
      {L('f6-lsun', 'M56 11v5m14-5v5', 4)}{L('f6-lred', 'M110-30l10-6M114-18h12M110-6l10 5', 3.5)}
    </>
  )),
  // A Han topknot, pinned.
  汉: {
    slot: 'head',
    Skin: () => <path d="M42 14C38-6 46-18 60-18S82-6 78 14Z" />,
    Item: () => (
      <g>
        {P('f6-red', 'M41 12q19-9 38 0l2 9q-21-9-42 0Z')}
        {L('f6-lsun', 'M22-4l76-4', 5)}{O('f6-leaf', 101, -8, 7)}{O('f6-leaf', 19, -4, 4)}
        {L('f6-lred', 'M101-1c-2 10 6 12 2 24', 3)}{P('f6-red', 'M103 20l7 16h-13Z')}
      </g>
    ),
  },
  // On the phone since this morning.
  话: hand(() => (
    <>
      {L('f6-lred', 'M118 106q18 2 8 14t4 14 0 14-20 4', 4)}
      {L('', 'M104 40q36 24 10 60', 18)}{L('f6-lred', 'M104 40q36 24 10 60', 13)}
      <ellipse className="f6-red" cx="98" cy="38" rx="17" ry="13" transform="rotate(-24 98 38)" />
      <ellipse className="f6-red" cx="108" cy="104" rx="17" ry="13" transform="rotate(30 108 104)" />
      {L('f6-lsky', 'M138 28q10 8 8 20M150 20q16 14 12 34', 4.5)}
    </>
  ), 0.95),
  // A hand over the eyes: now it can see for miles.
  看: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="cast-grip" d="M94 92q34-8 30-56" />
        <path d="M128 36q-4-14-22-12L40 30q-12 1-11 9t13 7l-16 3q-9 3-6 10t13 4l20-4q-8 5-4 10t13 3q30-10 46-12 22-4 20-24Z" style={{ fill: '#f8c9a8', stroke: '#a9744f', strokeWidth: 3, strokeLinejoin: 'round' }} />
        {L('', 'M42 46l26-5M46 59l18-5', 2.4)}
        {L('f6-lsky', 'M0 74h-18M6 88l-16 8', 4)}
      </g>
    ),
  },
  // Tied for the big day, two sharpened pencils stuck in like horns.
  考: head(() => (
    <>
      {pencil(36, 34, -28, 40, 11)}{pencil(84, 34, 28, 40, 11)}
      {P('cast-paper', 'M27 46c20-11 46-11 66 0l-2-16c-20-10-42-10-62 0Z')}
      {O('rig-red', 60, 30, 7.5)}
      {P('cast-paper', 'M92 34l32-12-7 12 11 6-35 4Z')}
    </>
  )),
  // The whole lesson on his back, with an apple for the teacher on top.
  课: {
    slot: 'back',
    Back: () => (
      <g>
        {R('f6-board', 0, -6, 120, 82)}
        {L('f6-lw', 'M10 8h22M10 20h14M10 40l8 8m0-8-8 8M96 8h16M100 22h12M104 40v14m-7-7h14', 3)}
      </g>
    ),
    Item: () => (
      <g transform="translate(92 -8)">
        {P('f6-red', 'M0-8c10-7 20 0 17 12-2 11-9 17-17 13-8 4-15-2-17-13C-20-8-10-15 0-8Z')}
        {L('f6-lwood', 'M0-8l2-10', 4)}{P('f6-leaf', 'M2-14q8-12 17-6-6 11-17 6Z')}
      </g>
    ),
  },
  // Just a taste. To be sure. Again.
  试: hand(() => (
    <>
      {L('f6-lwood', 'M108 108 118 74', 10)}
      {P('f6-stone', 'M94 50c0-12 56-12 56 0 0 20-12 32-28 32S94 70 94 50Z')}
      <ellipse className="f6-red" cx="122" cy="50" rx="22" ry="7" />
      {O('f6-sun', 114, 49, 4)}{O('f6-leaf', 130, 50, 4)}
      {L('f6-lgrey', 'M110 34c-6-8 6-12 0-22M132 34c-6-8 6-12 0-22', 4)}
    </>
  ), 0.9),
  // A little television that has taken over the top of his head.
  视: head(() => (
    <>
      {L('f6-lgrey', 'M52-16 34-32M68-16l18-16', 4)}{O('f6-red', 33, -33, 5)}{O('f6-red', 87, -33, 5)}
      {R('f6-sun', 22, -18, 76, 52, 11)}
      {R('f6-glass', 29, -11, 48, 37, 9)}
      {P('f6-cream', 'M37 8q16-19 32 0-16 19-32 0Z')}{O('f6-blue', 53, 8, 7)}{O('muc-white', 56, 5, 2.4)}
      {O('f6-red', 88, -4, 4)}{O('f6-sky', 88, 12, 4)}
    </>
  )),
  // An open book for a roof.
  书: head(() => (
    <>
      {P('f6-blue', 'M60-18 0 32l8 14 52-34 52 34 8-14Z')}
      {P('f6-cream', 'M60-14 11 30l6 7 43-27 43 27 6-7Z')}
      {L('f6-ld', 'M54-2 30 18M46-4 34 6M66-2l24 20M74-4l12 10', 2.4)}
      {L('f6-lred', 'M60-16v-6q0-8 12-8', 4)}
    </>
  )),
  // A speech balloon bigger than he is, still filling up.
  说: around(() => (
    <>
      {P('cast-paper', 'M84 34c-14-6-18-24-8-36 12-16 46-16 60-2 12 14 4 34-14 40-8 3-18 3-24 1L84 52Z')}
      {L('f6-ld', 'M86 6q5-8 10 0t10 0 10 0 10 0M86 18q5-8 10 0t10 0 10 0M96-6q5-8 10 0t10 0', 2.8)}
    </>
  )),
  // Listening to the sea in a conch.
  听: hand(() => (
    <>
      <Grip d="M90 90c16 2 24-8 22-22" />
      <g transform="translate(6 -2)">
      {P('f6-pink', 'M90 66c-4-16 6-28 20-30l20-18-2 20c10 10 10 26 0 34-12 10-34 10-38-6Z')}
      {L('f6-lw', 'M112 38c8 2 14 8 16 14M118 30l8 6M106 46c10 2 16 10 16 20', 2.8)}
      <ellipse className="f6-cream" cx="94" cy="66" rx="7" ry="13" />
      </g>
      {L('f6-lsky', 'M14 50q-9 13 0 26M2 42q-16 20 0 42', 4)}
    </>
  ), 0.95),
  // A treasure map with the way dotted on it.
  图: hand(() => (
    <>
      {P('f6-cream', 'M66 76l22-10 22 10 24-10v48l-24 10-22-10-22 10Z')}
      {P('f6-leaf', 'M70 80q14-6 14 6t-12 12ZM114 80q14-6 16 6-2 10-14 6Z')}
      {L('', 'M88 66v48M110 76v48', 2)}
      <path className="f6-l f6-lred" d="M76 108q8-18 22-12t20 6" strokeWidth="3.4" strokeDasharray="2 7" />
      {L('f6-lred', 'M116 100l10 10m0-10-10 10', 4)}
    </>
  )),
  // One more level, then bed.
  玩: around(() => (
    <>
      {P('f6-violet', 'M22 92q38-10 76 0 18 6 20 32t-16 16q-10-4-16-16H34q-6 12-16 16T2 124q2-26 20-32Z')}
      {P('f6-dark', 'M27 100h8v8h8v8h-8v8h-8v-8h-8v-8h8Z')}
      {O('f6-sun', 90, 100, 6)}{O('f6-red', 101, 110, 6)}{O('f6-sky', 79, 110, 6)}{O('f6-leaf', 90, 120, 6)}
      {L('f6-lsun', 'M136 82l12-10M142 100h14M-16 82-28 72', 4)}
    </>
  ), 0.95),
  // A hanging scroll of fine writing behind, seal and all.
  文: back(() => (
    <>
      {R('f6-cream', -16, -18, 152, 136, 4)}
      {R('f6-wood', -24, -28, 168, 13, 6)}{R('f6-wood', -24, 112, 168, 13, 6)}
      {[-8, 14, 108, 128].map((x, i) => (
        <Fragment key={x}>{[-4, 24, 52, 80].map((y, j) => <Fragment key={y}>{L('f6-ld', `M${x} ${y + 3}h13M${x + 6} ${y - 3}v${(i + j) % 2 ? 12 : 18}M${x + 1} ${y + 16}q6-3 ${(i + j) % 3 ? 11 : 7}-9M${x + 4} ${y + 10}l8 6`, 2.8)}</Fragment>)}</Fragment>
      ))}
      {R('f6-red', 52, -10, 16, 16, 2)}
    </>
  ), 0.95),
  // Copybook, line after line, getting rounder.
  习: around(() => (
    <>
      {R('f6-cream', 74, 62, 80, 76, 4)}
      {L('f6-lsky', 'M74 82h80M74 100h80M74 118h80M94 62v76M114 62v76M134 62v76', 1.6)}
      {L('f6-ld', 'M80 76q10-14 8 2M99 77q4-14 10-6t-6 8 10 0M80 95q8-12 10-2t-8 4 12-1M100 95q10-16 10-4t-10 4 14-1M122 95q10-16 10-4t-10 4 14-1M80 113q10-16 10-4t-10 4 14-1', 2.6)}
      {pencil(146, 128, 38, 46, 11)}
    </>
  ), 0.95),
  // The school goes where he goes: clock, flag and all.
  校: head(() => (
    <>
      {L('f6-lwood', 'M60-24v-20', 3)}{P('f6-sun', 'M61-44h20l-5 7 5 7H61Z')}
      {R('f6-cream', 26, 2, 68, 30, 2)}
      {P('f6-red', 'M16 6 60-28 104 6Z')}
      {O('f6-glass', 60, -6, 10)}{L('f6-ld', 'M60-12v6h5', 2.4)}
      {R('f6-sky', 32, 10, 11, 10, 1)}{R('f6-sky', 77, 10, 11, 10, 1)}{P('f6-wood', 'M52 32V18q8-9 16 0v14Z')}
    </>
  ), 1.08),
  // A balloon that cannot stop grinning.
  笑: hand(() => (
    <>
      {L('', 'M108 100c10-10-2-22 10-38', 2.6)}
      {O('f6-sun', 120, 34, 27)}{P('f6-sun', 'M115 64l4-6 6 6Z')}
      {L('f6-ld', 'M106 28q5-9 10 0M124 28q5-9 10 0', 3.4)}
      {P('f6-red', 'M105 39h30c0 10-7 16-15 16s-15-6-15-16Z')}
    </>
  ), 0.86),
  // A goose quill, and the line it has just written.
  写: hand(() => (
    <>
      {P('cast-paper', 'M40 116h88v14H40Z')}
      {L('f6-ld', 'M48 124q5-8 10 0t10 0 10-1 8 1 10 0', 2.6)}
      {P('f6-cream', 'M101 106c-4-36 8-64 36-84 8 28 0 50-22 58l8 4-18 8 2 8Z')}
      {P('f6-sky', 'M137 22c-10 6-18 16-24 26l14-4-4 10 14-6c3-9 2-18 0-26Z')}
      {L('f6-lwood', 'M128 36c-18 24-25 52-29 84', 3)}
    </>
  )),
  // Fresh from the shop: the tag is still on.
  新: around(() => (
    <>
      {L('', 'M60 6C62-14 76-16 86-8', 2.4)}
      <g transform="rotate(22 86 -8)">
        {P('f6-sun', 'M78-8l12-14h36v28H90Z')}
        {O('f6-cream', 89, -8, 3.5)}
        {L('f6-lred', 'M100-14h18M100-4h12', 4)}
      </g>
      {star(8, 32, 14)}{star(122, 66, 11, 'f6-sky')}{star(6, 112, 9, 'f6-pink')}
    </>
  )),
  // A mortarboard two sizes too big.
  学: head(() => (
    <>
      {P('f6-blue', 'M32 16v18c16-9 40-9 56 0V16Z')}
      {P('f6-blue', 'M60-18 126 8 60 34-6 8Z')}
      {L('f6-lsun', 'M60 8C86 6 106 14 110 24v20', 3.6)}{O('f6-sun', 60, 8, 5)}
      {P('f6-sun', 'M104 40h12l5 22h-22Z')}
    </>
  ), 0.78),
  // Dots, stripes or checks: which style today?
  样: hand(() => (
    <>
      <g transform="rotate(-30 110 104)">
        {R('f6-sun', 94, 30, 32, 70, 5)}
        {[44, 62, 80].map((y) => <Fragment key={y}>{O('f6-red', 102, y, 4)}{O('f6-red', 117, y + 8, 4)}</Fragment>)}
      </g>
      <g transform="rotate(4 110 104)">
        {R('f6-sky', 94, 26, 32, 74, 5)}
        {L('f6-lw', 'M97 42l26-10M97 58l26-10M97 74l26-10M97 90l26-10', 5)}
      </g>
      <g transform="rotate(38 110 104)">
        {R('f6-pink', 94, 30, 32, 70, 5)}
        {L('f6-lred', 'M103 34v62M117 34v62M97 48h26M97 66h26M97 84h26', 3)}
      </g>
      {O('f6-wood', 110, 102, 6)}
    </>
  )),
  // A parrot that repeats it all in another tongue.
  语: around(() => (
    <>
      {P('f6-leaf', 'M92 34c-6-16 2-32 18-32 14 0 20 12 18 26-2 14-6 22-10 28l12 24-18-6-6 6-2-22c-6-6-10-14-12-24Z')}
      {P('f6-sun', 'M112 28c12 2 14 18 6 28-10-6-12-18-6-28Z')}
      {P('f6-red', 'M94 10c-10-2-18 6-14 18 2-8 8-10 16-8Z')}
      {O('muc-white', 102, 14, 5)}{O('muc-dark', 101, 14, 2.6)}
      {P('cast-paper', 'M-12-14h44v28H20L18 26 8 14h-20Z')}
      <path className="f6-l f6-ld" d="M-5-6v12m10-12v12M-5 0H5M14-1v7m0-12v1M22-6v8m0 4v.5" strokeWidth="3" />
    </>
  )),
  // Toy blocks, stacked higher than is wise.
  字: head(() => (
    <>
      <g transform="rotate(-8 44 18)">{R('f6-sun', 26, -2, 36, 34, 4)}{L('f6-ld', 'M35 25 44 6l9 19M39 18h10', 3.6)}</g>
      <g transform="rotate(7 78 14)">{R('f6-pink', 64, 0, 30, 29, 4)}{L('f6-ld', 'M86 8c-12-4-16 15 0 13', 3.6)}</g>
      <g transform="rotate(-4 62 -18)">{R('f6-sky', 46, -34, 32, 31, 4)}{L('f6-ld', 'M56-28v19h5q9-2 5-8t-10-2', 3.6)}</g>
    </>
  ), 0.86),
  // Today's paper, folded into a hat.
  报: head(() => (
    <>
      {P('cast-paper', 'M60-32 4 34h112Z')}
      {P('cast-paper', 'M2 34h116l-9 13H11Z')}
      {L('f6-ld', 'M48-4h24', 7)}
      {L('cast-print', 'M38 8h18M38 16h18M38 24h18M64 8h18M64 16h18M64 24h18M22 28h10M90 28h8')}
      {L('f6-lred', 'M24 41h72', 3)}
    </>
  )),
  // A pencil as tall as two of him, slung like a great sword.
  笔: {
    slot: 'back',
    size: 0.9,
    Back: () => <g>{pencil(0, 108, 50, 144, 22)}</g>,
    Item: () => <path className="f6-l f6-lwood" d="M32 100 90 62" strokeWidth="6" />,
  },
  // Round again, from the top: the loop, and the count.
  遍: {
    slot: 'around',
    Back: () => <g>{L('f6-lsky', 'M-8 80C-8 68 6 60 28 56M128 80c0-12-14-20-36-24', 9)}</g>,
    Item: () => (
      <g>
        {L('f6-lsky', 'M-8 80c0 22 30 36 68 36s68-14 68-36', 9)}
        {P('f6-sky', 'M128 64l16 22-30 2Z')}
        {O('f6-sun', 112, 8, 18)}
        {L('f6-ld', 'M101 4l10 10m0-10-10 10M116 2h10l-6 7c10 0 8 12-4 9', 3)}
      </g>
    ),
  },
  // Talent, just come up.
  才: head(() => (
    <>
      {L('f6-lwood', 'M60 8C58-4 60-10 60-18', 5)}
      {P('f6-leaf', 'M59-16C44-6 26-12 22-30c18-6 32 0 37 14ZM61-18c4-18 20-24 38-18-4 18-20 24-38 18Z')}
      {star(104, 0, 12)}{star(20, 6, 8)}
    </>
  ), 0.74),
  // A pair of scales, weighing before it names.
  称: hand(() => (
    <>
      {L('f6-lwood', 'M108 108V40', 6)}
      {L('f6-lwood', 'M78 52l60-12', 6)}{O('f6-sun', 108, 40, 7)}
      {L('', 'M80 52 68 82m12-30 12 30M136 40l-12 24m12-24 12 24', 2)}
      {P('f6-sun', 'M64 82h32q-4 14-16 14T64 82ZM120 64h32q-4 14-16 14t-16-14Z')}
      {O('f6-red', 80, 76, 8)}{R('f6-stone', 130, 52, 12, 12)}
    </>
  )),
  // The big dictionary, strapped on: page tabs, ribbon and all.
  典: {
    slot: 'back',
    size: 1.06,
    Back: () => (
      <g>
        {R('f6-red', -12, 14, 136, 96, 8)}
        {P('f6-cream', 'M114 20h14v84h-14Z')}
        {L('cast-print', 'M118 22v80M123 22v80')}
        {R('f6-sun', 128, 28, 10, 14)}{R('f6-sky', 128, 48, 10, 14)}{R('f6-leaf', 128, 68, 10, 14)}
        {P('f6-sun', 'M-2 14h14v96H-2Z')}
        {P('f6-blue', 'M100 110h13v22l-6.500-6-6.500 6Z')}
      </g>
    ),
    Item: () => <path className="f6-l f6-lwood" d="M30 62c-5 18-3 28 8 38M90 62c5 18 3 28-8 38" strokeWidth="5" />,
  },
  // Bamboo, in three, before it knew.
  段: around(() => (
    <>
      <g transform="rotate(34 116 96)">{R('f6-leaf', 107, 74, 18, 38, 4)}{L('', 'M107 92h18')}</g>
      <g transform="rotate(20 130 54)">{R('f6-leaf', 121, 36, 18, 34, 4)}{L('', 'M121 52h18')}</g>
      <g transform="rotate(-12 122 8)">{R('f6-leaf', 113, -8, 18, 32, 4)}{L('', 'M113 6h18')}</g>
      {L('f6-lsky', 'M92 80l46-4M98 36l46-6', 3.6)}
    </>
  )),
  // A white beard to the floor and a fan to tap with.
  故: {
    slot: 'neck',
    Item: ({ free }) => (
      <g>
        {P('cast-paper', 'M26 80c10 8 22 10 34 10s24-2 34-10c10 16 2 28-8 32 2 8-4 14-12 12 0 8-10 14-14 14s-14-6-14-14c-8 2-14-4-12-12-10-4-18-16-8-32Z')}
        {L('cast-rule', 'M46 100q4 12 2 18M74 100q-4 12-2 18M60 104v22')}
        {L('f6-lw', 'M32 48q10-8 22-1M66 47q12-7 22 1', 5)}
        <Hold free={free} />
        {P('f6-sun', 'M108 104 90 66q20-16 46-4Z')}
        {L('f6-lred', 'M108 104 102 61m6 43 16-45m-16 45-12-40', 2.4)}
      </g>
    ),
  },
  // A megaphone as big as his voice.
  喊: hand(() => (
    <>
      {P('f6-sun', 'M70 80 126 54c12 8 12 56 0 64L70 92Z')}
      <ellipse className="f6-red" cx="127" cy="86" rx="9" ry="32" />
      {R('f6-red', 62, 79, 11, 15)}
      {L('f6-lred', 'M142 66l10-8M144 86h12M142 106l10 8', 4)}
    </>
  ), 1.05),
  // He is the picture, frame, nail and all.
  画: around(() => (
    <>
      {L('', 'M14 2 60-30l46 32', 2.6)}{O('f6-stone', 60, -30, 5)}
      <path fill="none" stroke="#e9ae2c" strokeWidth="11" d="M-8 4h136v126H-8z" />
      <path className="f6-l" d="M-13-1h146v136H-13zM-2 10h124v114H-2z" strokeWidth="2.4" />
      {O('f6-red', -8, 4, 7)}{O('f6-red', 128, 4, 7)}{O('f6-red', -8, 130, 7)}{O('f6-red', 128, 130, 7)}
    </>
  )),
  // A whole bucket of yellow, over the head.
  黄: head(() => (
    <>
      {P('f6-sun', 'M24 34C24 8 46-2 66 2c22 4 32 16 32 30 0 8-10 8-10 0s-6-8-7 0v18c0 9-11 9-11 0l-1-18c0-7-7-7-8 0 0 8-9 8-9 0s-8-8-9 1l-1 9c0 9-11 9-11 0v-8c-4 8-7 6-7 0Z')}
      <g transform="rotate(-24 50 -16)">
        {P('f6-stone', 'M30-32h44l-5 36H35Z')}
        {L('f6-lsun', 'M32-24h40', 7)}
        {L('', 'M30-30C20-46 66-54 74-30')}
      </g>
      {O('f6-sun', 108, 56, 5)}{O('f6-sun', 12, 50, 4)}
    </>
  )),
  // The long pointer, and it taps.
  讲: hand(() => (
    <>
      {L('f6-lwood', 'M104 112 136 34', 6)}
      {P('f6-cream', 'M128 34c-4-10 2-16 8-16l8-18c3-6 12-2 9 4l-7 16c6 4 4 12 0 18-6 8-16 4-18-4Z')}
      <path className="rig-glasses" d="M44 50a15 15 0 1 1 0 30 15 15 0 0 1 0-30ZM76 50a15 15 0 1 1 0 30 15 15 0 0 1 0-30ZM59 63q1-2 2 0" />
    </>
  )),
  // Words threaded one after another, and a full stop to end.
  句: around(() => (
    <>
      {L('f6-lwood', 'M-6 108C20 132 100 134 122 106s12-60 2-76', 3)}
      {R('f6-sun', -12, 92, 30, 24, 7)}{R('f6-sky', 24, 110, 30, 24, 7)}{R('f6-pink', 66, 110, 30, 24, 7)}{R('f6-leaf', 104, 88, 30, 24, 7)}
      {L('f6-ld', 'M-5 104q4-7 8 0t8 0M31 118v9m8-9v9m-12-4h16M72 124l8-9 8 9M112 98h14l-12 9h12', 2.8)}
      <circle className="f6-l f6-lred" cx="123" cy="28" r="11" strokeWidth="7" />
    </>
  ), 0.92),
  // Pages of the essay, clipped to his head.
  篇: head(() => (
    <>
      <g transform="rotate(-16 50 10)">{R('cast-paper', 24, -28, 46, 58)}</g>
      <g transform="rotate(8 70 10)">
        {R('cast-paper', 46, -30, 48, 60)}
        {L('cast-print', 'M54-8h32M54 2h32M54 12h22')}
      </g>
      {L('f6-lsky', 'M50 24v-52c0-14 24-14 24 0v42c0 8-13 8-13 0v-36', 5.5)}
    </>
  )),
  // A reel of film on his back, the end running loose.
  片: back(() => (
    <>
      {P('f6-blue', 'M112 46c26 8 30 34 14 50s-10 26 8 28l-4 12c-32-2-34-22-16-40 12-12 12-32-10-36Z')}
      <path className="f6-l f6-lw" d="M118 54c16 8 16 24 4 36s-12 30 6 38" strokeWidth="5" strokeDasharray="4 7" />
      {O('f6-stone', 102, 30, 38)}
      {[0, 72, 144, 216, 288].map((a) => <circle key={a} className="f6-dark" cx={102 + 23 * Math.cos((a * Math.PI) / 180 - 0.6)} cy={30 + 23 * Math.sin((a * Math.PI) / 180 - 0.6)} r="9" />)}
    </>
  )),
  // The palette, thumb through the hole.
  色: hand(() => (
    <>
      {P('f6-wood', 'M76 96c-2-20 20-34 44-30s30 24 20 36c-8 10-18 2-22 10s-4 18-20 14-20-14-22-30Z')}
      {O('f6-red', 90, 88, 7)}{O('f6-sun', 106, 79, 7)}{O('f6-sky', 124, 81, 7)}{O('f6-leaf', 130, 96, 6)}{O('f6-violet', 93, 107, 7)}
      <ellipse className="f6-dark" cx="110" cy="101" rx="6" ry="4.500" />
    </>
  )),
  // Sound, coming off him in rings.
  声: around(() => (
    <>
      {L('f6-lpink', 'M12 46q-12 18 0 36M108 46q12 18 0 36', 6)}
      {L('f6-lsky', 'M0 32q-22 32 0 64M120 32q22 32 0 64', 6)}
      {L('f6-lviolet', 'M-12 18q-32 46 0 92M132 18q32 46 0 92', 6)}
    </>
  ), 0.94),
  // Lifts the lid: here, look.
  示: hand(() => (
    <>
      {P('f6-stone', 'M80 108h68q-4 12-34 12t-34-12Z')}
      {P('f6-clay', 'M100 108q0-22 14-22t14 22Z')}
      {P('f6-sun', 'M108 92q6-10 12 0-6 6-12 0Z')}
      <g transform="rotate(24 130 40)">
        {P('f6-stone', 'M96 56c0-46 68-46 68 0Z')}
        {O('f6-sun', 130, 19, 6)}
        {L('f6-lw', 'M106 46q4-18 18-20', 4)}
      </g>
      {L('f6-lsun', 'M88 76l-12-8M92 62l-6-14M148 84l12-6', 4)}
    </>
  ), 0.95),
  // The swatter, and the one fly that will not leave.
  讨: hand(() => (
    <>
      {L('f6-lwood', 'M106 112 124 60', 6)}
      <g transform="rotate(20 130 38)">{R('f6-red', 112, 16, 36, 44, 9)}{L('f6-lw', 'M124 20v36M136 20v36M116 30h28M116 44h28', 2.6)}</g>
      <path className="f6-l f6-lgrey" d="M38 2C14 20 46 32 28 40S-10 30 4 12" strokeDasharray="1 8" strokeWidth="3.4" />
      <ellipse className="f6-glass" cx="0" cy="-1" rx="10" ry="7" transform="rotate(-30 0 -1)" /><ellipse className="f6-glass" cx="17" cy="-1" rx="10" ry="7" transform="rotate(30 17 -1)" />
      {O('f6-blue', 9, 8, 8)}{O('muc-white', 6, 6, 2.2)}{O('muc-white', 12, 6, 2.2)}
    </>
  )),
  // The question itself, standing on his head.
  题: head(() => (
    <>
      {L('', 'M38-12c0-30 48-34 46-6-2 18-24 16-24 34', 17)}
      {L('f6-lred', 'M38-12c0-30 48-34 46-6-2 18-24 16-24 34', 12)}
      {O('f6-red', 60, 33, 8.500)}
      {star(102, 6, 10)}{star(18, 14, 8, 'f6-sky')}
    </>
  )),
  // Sniffing the flower before anybody else may.
  闻: {
    slot: 'around',
    Item: () => (
      <g>
        {L('f6-lwood', 'M112 130q8-22 8-44', 5)}
        {P('f6-leaf', 'M118 112q22-16 30-4-10 16-30 4Z')}
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} className="f6-pink" cx="122" cy="48" rx="13" ry="18" transform={`rotate(${a} 122 66)`} />)}
        {O('f6-sun', 122, 66, 11)}
        {L('f6-lviolet', 'M100 62q-8-8-16 0t-14 0M102 78q-8 8-16 0t-14 0', 4)}
      </g>
    ),
  },
  // A gong on its cord, and the beater in the other hand.
  响: hand(() => (
    <>
      {L('f6-lred', 'M108 102 106 62m2 40 34-38', 3)}
      {O('f6-sun', 126, 58, 32)}{O('f6-wood', 126, 58, 22)}{O('f6-sun', 126, 58, 10)}
      {L('f6-lwood', 'M12 102 30 66', 6)}{O('f6-red', 31, 63, 10)}
      {L('f6-lsky', 'M120 18q12-6 24 2M116 8q18-10 36 3M148 88q8-10 10-22', 4)}
    </>
  ), 1.04),
  // Doing his very best impression of an elephant.
  像: {
    slot: 'head',
    size: 1.08,
    Back: () => (
      <g>
        {P('f6-stone', 'M40 34C6-10-30 8-24 46c4 30 28 46 56 30ZM80 34c34-44 70-26 64 12-4 30-28 46-56 30Z')}
        {P('f6-pink', 'M26 36C6 14-14 24-12 46c2 18 14 26 30 20ZM94 36c20-22 40-12 38 10-2 18-14 26-30 20Z')}
      </g>
    ),
    Item: () => (
      <g>
        {L('', 'M60 76c-2 24 2 40 18 42s22-10 14-18', 18)}
        {L('f6-lgrey', 'M60 76c-2 24 2 40 18 42s22-10 14-18', 13.5)}
        {L('', 'M55 92q6 3 11 0M57 103q6 3 10-1', 2.4)}
      </g>
    ),
  },
  // Standing up to say a few words, at a lectern with two microphones.
  言: around(() => (
    <>
      {L('f6-ld', 'M36 102C28 96 28 90 34 86M84 102c8-6 8-12 2-16', 4)}
      {O('f6-stone', 36, 84, 8)}{O('f6-stone', 84, 84, 8)}
      {P('f6-wood', 'M14 100h92l-10 32H24Z')}{R('f6-wood', 8, 94, 104, 11, 4)}
      {P('f6-red', 'M46 105h28v22l-14 6-14-6Z')}
      {L('f6-lsun', 'M52 114h16M52 121h10', 3)}
    </>
  )),
  // A crown of wax crayons.
  颜: head(() => (
    <>
      {(['f6-violet', 'f6-sky', 'f6-red', 'f6-sun', 'f6-leaf'] as const).map((c, i) => (
        <g key={c} transform={`rotate(${(i - 2) * 24} 60 54)`}>
          {R(c, 53, -16, 14, 40, 2)}{P(c, 'M55-16l5-15 5 15Z')}{L('f6-ld', 'M55-6h10', 2)}
        </g>
      ))}
      {P('f6-cream', 'M25 40c20-14 50-14 70 0l2-14c-22-14-52-14-74 0Z')}
    </>
  ), 0.9),
  // Two quavers on one beam, stuck in like a hair pin.
  音: head(() => (
    <>
      {L('', 'M46 14v-44l42-10v40', 9)}{L('f6-lsun', 'M46 14v-44l42-10v40', 5)}
      {L('', 'M46-30l42-10', 16)}{L('f6-lsun', 'M46-30l42-10', 11)}
      <ellipse className="f6-sun" cx="35" cy="16" rx="14" ry="10.500" transform="rotate(-20 35 16)" />
      <ellipse className="f6-sun" cx="77" cy="6" rx="14" ry="10.500" transform="rotate(-20 77 6)" />
      {L('f6-lpink', 'M110 4v-18l10 6M10-8v-16', 3.6)}{O('f6-pink', 105, 5, 6)}{O('f6-pink', 5, -7, 6)}
    </>
  ), 0.94),
  // A rainbow of his own, one foot in a cloud on each side.
  彩: around(() => (
    <>
      {([['f6-lred', 74], ['f6-lsun', 66], ['f6-lsky', 58], ['f6-lviolet', 50]] as const).map(([c, r]) => (
        <Fragment key={c}>{L(c, `M${60 - r} 62a${r} ${r + 8} 0 0 1 ${r * 2} 0`, 8.4)}</Fragment>
      ))}
      {P('cast-paper', 'M-28 76c-12-2-10-18 2-16 0-12 18-14 22-4 8-8 22 0 16 10 10 0 8 12-2 12ZM104 76c-12-2-10-18 2-16 0-12 18-14 22-4 8-8 22 0 16 10 10 0 8 12-2 12Z')}
    </>
  ), 0.94),
  // It has just come to him.
  创: head(() => (
    <>
      {P('f6-sun', 'M50-2c0-7-14-10-13-25 1-12 11-18 23-18s22 6 23 18c1 15-13 18-13 25Z')}
      {P('f6-stone', 'M49-3h22v14q-11 7-22 0Z')}
      {L('', 'M49 3h22', 2)}{L('f6-lwood', 'M54-6l-4-18 10 8 10-8-4 18', 2.6)}
      {L('f6-lsun', 'M26-28H10M32-44 22-54M94-28h16M88-44l10-10M60-52v-10', 4.5)}
    </>
  )),
  // Follow the little yellow flag.
  导: hand(() => (
    <>
      {L('f6-lwood', 'M108 108V-8', 5.5)}{O('f6-red', 108, -10, 5.5)}
      {P('f6-sun', 'M111-4 158 14 111 34Z')}
      {O('f6-red', 126, 14, 7)}
    </>
  )),
  // A stave of music winding round him, notes and all.
  歌: around(() => (
    <>
      {L('', 'M-18 78C6 56 30 122 64 114s40-48 74-66', 22)}{L('f6-lw', 'M-18 78C6 56 30 122 64 114s40-48 74-66', 18)}
      {L('cast-print', 'M-16 74C8 52 32 118 64 109s38-48 72-65M-15 82C6 62 30 126 66 119s40-48 74-66')}
      {O('f6-dark', 8, 84, 6)}{O('f6-dark', 40, 108, 6)}{O('f6-dark', 94, 96, 6)}{O('f6-dark', 122, 62, 6)}
      {L('f6-ld', 'M13 84V66m32 42V92m54 4V78m28-16V44', 2.8)}
    </>
  )),
  // A country of one, walls and gate included.
  国: {
    slot: 'around',
    Item: () => (
      <g>
        {P('f6-stone', 'M-14 130V84h10v9h9v-9h10v20h90V84h10v9h9v-9h10v46Z')}
        {L('', 'M-8 114h14M108 114h16M20 116h14M86 116h14', 2.4)}
        {P('f6-wood', 'M46 130v-12q14-16 28 0v12Z')}
        {P('f6-leaf', 'M60 92l10 11-10 9-10-9Z')}
        {L('f6-lwood', 'M128 84V54', 3.4)}{P('f6-red', 'M130 54h22l-6 8 6 8h-22Z')}
      </g>
    ),
  },
  // Mouth wide, microphone close.
  唱: hand(() => (
    <>
      <ellipse className="muc-mouth-open" cx="60" cy="85" rx="7.500" ry="8.500" />
      {L('f6-ld', 'M108 104 82 92', 9)}
      {O('f6-stone', 77, 90, 11.500)}{L('', 'M70 86l13 10M76 80l11 10', 2)}
      {L('f6-lsky', 'M110 108c20 6 14 24-10 20', 3)}
      {L('f6-lpink', 'M8 40V16l16-5v22M118 34V10l12 8', 4)}{O('f6-pink', 3, 40, 7)}{O('f6-pink', 19, 34, 7)}{O('f6-pink', 113, 35, 7)}
    </>
  )),
  // HA, out of one side, and HA out of the other.
  哈: around(() => (
    <>
      <g transform="rotate(-14 4 28)">
        {L('', 'M-18 12v30M-2 12v30M-18 27h16M6 42l9-30 9 30M9 33h12', 10)}
        {L('f6-lsun', 'M-18 12v30M-2 12v30M-18 27h16M6 42l9-30 9 30M9 33h12', 6)}
      </g>
      <g transform="translate(108 -26) rotate(16 12 27)">
        {L('', 'M-18 12v30M-2 12v30M-18 27h16M6 42l9-30 9 30M9 33h12', 10)}
        {L('f6-lpink', 'M-18 12v30M-2 12v30M-18 27h16M6 42l9-30 9 30M9 33h12', 6)}
      </g>
    </>
  ), 0.86),
  // A name board on a stick, starred, for the fans to come.
  名: hand(() => (
    <>
      {L('f6-lwood', 'M108 108l8-44', 5.5)}
      {R('cast-paper', 86, 28, 62, 40, 6)}
      {L('f6-ld', 'M95 54c6-22 12-22 10-6s10 6 12-4 0 14 8 8 6-12 8-2 6 4 8 0', 3)}
      {P('f6-sun', 'M146 4l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1Z')}
    </>
  )),
  // Bamboo slips tied in a row, the old way to keep it short.
  简: back(() => (
    <>
      {Array.from({ length: 10 }, (_, i) => <Fragment key={i}>{R('f6-wood', -18 + i * 15, 20 + (i % 2) * 3, 13, 84, 4)}</Fragment>)}
      {L('f6-lred', 'M-20 38h154M-20 86h154', 4)}
      {L('f6-ld', 'M-11 48v7m0 8v10M4 52v12m0 8v4M109 50v4m0 8v14M124 48v12m0 8v8', 3)}
      {R('f6-wood', 130, 14, 20, 96, 10)}{L('f6-lred', 'M130 38h20M130 86h20', 4)}
    </>
  )),
  // Two masks pushed up, between scenes.
  剧: head(() => (
    <>
      <g transform="rotate(-22 34 8)">
        {P('f6-sun', 'M8-18q26-14 52 0c4 28-10 48-26 48S4 10 8-18Z')}
        {L('f6-ld', 'M19-4q6-8 12 0M39-4q6-8 12 0', 3.4)}{P('f6-dark', 'M20 8h28c-2 10-8 14-14 14S22 18 20 8Z')}
      </g>
      <g transform="rotate(20 88 4)">
        {P('f6-sky', 'M64-20q24-14 48 0c4 26-9 46-24 46S60 6 64-20Z')}
        {O('f6-dark', 77, -5, 4.5)}{O('f6-dark', 99, -5, 4.5)}<ellipse className="f6-dark" cx="88" cy="11" rx="6" ry="7" />
      </g>
    </>
  )),
  // The full tail, every eye of it, all the time.
  丽: back(() => (
    <>
      {[-84, -56, -28, 0, 28, 56, 84].map((a) => (
        <g key={a} transform={`rotate(${a} 60 82)`}>
          {P('f6-leaf', 'M60 84C36 52 32-4 60-8c28 4 24 60 0 92Z')}
          <ellipse className="f6-sun" cx="60" cy="14" rx="11" ry="13" />{O('f6-blue', 60, 16, 6)}
        </g>
      ))}
    </>
  ), 1.02),
  // A cassette, with the red light on.
  录: head(() => (
    <>
      {R('f6-blue', 22, -22, 76, 50, 7)}
      {R('f6-cream', 29, -16, 62, 28, 4)}
      {O('f6-dark', 44, -2, 8)}{O('f6-dark', 76, -2, 8)}{O('f6-cream', 44, -2, 3)}{O('f6-cream', 76, -2, 3)}
      {L('f6-ld', 'M52-2h16', 2.4)}
      {P('f6-stone', 'M38 28l6-12h32l6 12Z')}
      {O('f6-red', 110, -20, 9)}<circle className="f6-l f6-lred" cx="110" cy="-20" r="15" strokeWidth="2.6" />
    </>
  )),
  // The matchmaker: one red thread, two hearts, and a knot in the middle.
  媒: around(() => (
    <>
      {L('f6-lred', 'M0 40C-34 100 24 134 58 110s10-28 4-10c0 32 54 34 70-2s2-56-6-68', 3.6)}
      {P('f6-pink', 'M0 44C-22 28-24 14-14 8c6-4 12 0 14 6 2-6 8-10 14-6 10 6 8 20-14 36Z')}
      {P('f6-pink', 'M126 36c-20-14-22-28-12-33 6-3 10 1 12 6 2-5 6-9 12-6 10 5 8 19-12 33Z')}
    </>
  ), 0.94),
  // A big sheep (羊 over 大), curled horns and a flower: very pretty, it knows.
  美: head(() => (
    <>
      {L('', 'M40 20C28-16-18-8-14 26c3 24 36 24 34 4-2-14-18-12-17-2', 15)}
      {L('', 'M80 20c12-36 58-28 54 6-3 24-36 24-34 4 2-14 18-12 17-2', 15)}
      {L('f6-lstraw', 'M40 20C28-16-18-8-14 26c3 24 36 24 34 4-2-14-18-12-17-2', 10.5)}
      {L('f6-lstraw', 'M80 20c12-36 58-28 54 6-3 24-36 24-34 4 2-14 18-12 17-2', 10.5)}
      {O('cast-paper', 46, 6, 10)}{O('cast-paper', 74, 6, 10)}{O('cast-paper', 60, -1, 13)}
      {[0, 72, 144, 216, 288].map((a) => <circle key={a} className="f6-pink" cx="84" cy="-18" r="7" transform={`rotate(${a} 84 -9)`} />)}
      {O('f6-sun', 84, -9, 5.500)}
    </>
  )),
  // The clapper, about to clap.
  拍: hand(() => (
    <>
      {R('f6-blue', 84, 80, 56, 40, 4)}
      {L('f6-lw', 'M92 94h38M92 106h24', 3)}
      <g transform="rotate(-24 86 78)">{R('f6-cream', 84, 62, 60, 15, 3)}{P('f6-dark', 'M94 63h11l-8 13h-11ZM116 63h11l-8 13h-11ZM136 63h7v4l-6 9h-9Z')}</g>
      {R('f6-cream', 84, 77, 56, 10, 2)}
      {L('f6-lsun', 'M124 26l4-12M140 36l10-8M148 54h12', 3.6)}
    </>
  )),
  // The red pen: circled, and ticked.
  批: hand(() => (
    <>
      <path className="f6-l f6-lred" d="M128 2c-30-6-42 36-14 42s48-32 20-40c-10-3-20 0-24 4" strokeWidth="4.500" />
      {L('f6-lred', 'M114 22l9 9 17-20', 5.5)}
      <g transform="rotate(24 108 100)">
        {R('f6-red', 99, 62, 19, 56, 4)}{R('f6-cream', 99, 76, 19, 9, 1)}
        {P('f6-stone', 'M101 62l3-10h9l3 10Z')}{P('f6-red', 'M104 52l4.500-13 4.500 13Z')}
      </g>
    </>
  )),
  // The judge holds it up: nine and a half.
  评: hand(() => (
    <>
      {L('f6-lwood', 'M108 108l10-40', 5.5)}
      {R('cast-paper', 88, 22, 64, 48, 7)}
      {L('f6-ld', 'M112 38c-1-12-18-10-17 0s16 9 17 0c0 14-4 22-14 22M122 60v1M146 34h-13l-2 12c20-6 20 18 0 14', 4.5)}
      {star(150, 8, 9)}{star(86, 6, 7)}
    </>
  )),
  // Through the tape first, by one tentacle.
  赛: around(() => (
    <>
      {L('f6-lwood', 'M-20 76v54M142 76v54', 6)}{O('f6-sun', -20, 74, 6)}{O('f6-sun', 142, 74, 6)}
      {P('f6-red', 'M-20 94c24 8 50 8 72 2l-4 8 8 4c-22 8-52 8-76 2ZM142 94c-24 8-46 6-68 0l4 8-8 5c22 8 48 7 72-1Z')}
      {P('f6-sky', 'M27 46c20-10 46-10 66 0l-2-11c-20-9-42-9-62 0Z')}
      {L('f6-lgrey', 'M4 40l-20-4M6 56h-18', 3.6)}
    </>
  )),
  // Flash cards, a new one every day.
  词: hand(() => (
    <>
      {([['f6-sky', -34], ['f6-sun', -4], ['f6-pink', 28]] as const).map(([c, a], i) => (
        <g key={c} transform={`rotate(${a} 108 108)`}>
          {R(c, 92, 40, 32, 48, 5)}{L('f6-ld', ['M100 52h16M100 62h10', 'M100 54q4-8 8 0t8 0M100 64h16', 'M100 52h16M108 52v16'][i], 3)}
        </g>
      ))}
    </>
  ), 0.9),
  // Both sides of the argument, one in each hand.
  论: around(() => (
    <>
      {L('f6-lwood', 'M12 102 -2 66M108 102l14-36', 6)}
      {O('f6-leaf', -8, 46, 23)}{O('f6-red', 128, 46, 23)}
      {L('f6-lw', 'M-18 46l8 9 14-17M119 37l18 18m0-18-18 18', 6)}
    </>
  )),
  // The ward loudspeaker, on a pole, at dawn.
  播: head(() => (
    <>
      {R('f6-wood', 54, -18, 12, 36, 3)}
      {P('f6-sky', 'M52-26 14-46v48l38-14Z')}<ellipse className="f6-cream" cx="14" cy="-22" rx="8" ry="24" />
      {P('f6-stone', 'M68-24l28-12v32L68-12Z')}<ellipse className="f6-cream" cx="96" cy="-20" rx="6" ry="16" />
      {R('f6-blue', 49, -30, 22, 22, 5)}
      {L('f6-lred', 'M-2-38q-10 16 0 32M-14-48q-18 26 0 52M110-32q8 12 0 24M122-40q14 20 0 40', 4)}
    </>
  )),
  // Spot the difference: there is none.
  似: around(() => (
    <>
      {mini(96, 56, 0.66)}
      {P('f6-red', 'M118 72q2-18 24-16t18 20q-20-8-42-4Z')}{O('f6-cream', 140, 55, 7)}
      {P('f6-red', 'M30 14q4-26 30-26t30 26q-30-10-60 0Z')}{O('f6-cream', 60, -13, 9)}
      {L('f6-lviolet', 'M98 18h22M98 30h22', 5)}
    </>
  ), 0.9),
  // A stage of his own, with footlights.
  台: around(() => (
    <>
      {P('f6-wood', 'M-14 108h148l-4 12H-10Z')}
      {P('f6-red', 'M-10 120h140v14H-10Z')}
      {[0, 30, 60, 90, 120].map((x) => <Fragment key={x}>{P('f6-sun', `M${x - 9} 121a9 9 0 0 1 18 0Z`)}{L('f6-lsun', `M${x} 106v-7`, 3)}</Fragment>)}
    </>
  )),
  // Two voices, one squid between.
  谈: around(() => (
    <>
      {P('f6-pink', 'M-30-16q0-14 16-14h40q16 0 16 14v18q0 14-16 14h-6l8 18-24-18h-18q-16 0-16-14Z')}
      {P('f6-sky', 'M150-30q0-14-16-14H92q-16 0-16 14v18q0 14 16 14h8l-8 20 26-20h16q16 0 16-14Z')}
      {O('f6-cream', -14, -8, 4)}{O('f6-cream', 6, -8, 4)}{O('f6-cream', 26, -8, 4)}
      {L('f6-lw', 'M94-26h38M94-14h26', 4)}
    </>
  ), 0.85),
  // Clears the bar, or takes it with it.
  跳: around(() => (
    <>
      {[-24, 134].map((x) => <Fragment key={x}>{R('f6-wood', x, 60, 10, 80, 4)}{O('f6-sun', x + 5, 60, 7)}</Fragment>)}
      {R('f6-cream', -20, 112, 160, 11, 5)}
      {L('f6-lred', 'M-2 117.5h14M32 117.5h14M66 117.5h14M100 117.5h14', 11)}
      {L('f6-lsky', 'M30 136v14M60 134v20M90 136v14', 4.5)}
    </>
  ), 0.86),
  // Never one of him without the other two.
  团: around(() => (
    <>
      {mini(37, -38, 0.39)}
      {mini(-30, 74, 0.44)}
      {mini(98, 74, 0.44)}
      {L('f6-lpink', 'M106-6l8-10M116 6l12-4', 3.6)}
    </>
  )),
  // Sleeves as long as the song.
  舞: {
    slot: 'around',
    Item: ({ free }) => {
      const right = free ? 'M108 102c34 4 40-22 22-34s-10-34 16-32' : 'M111 55c30 0 36-28 20-40s-4-30 18-24'
      const left = free ? 'M12 102c-34 4-40-22-22-34s10-34-16-32' : 'M9 55c-30 4-40 30-22 40s10 34-18 30'
      return (
        <g>
          {L('', right + left, 16)}{L('f6-lpink', right + left, 12)}{L('f6-lw', right + left, 3)}
          {L('f6-lred', 'M46 12q14-10 28 0', 5)}{O('f6-red', 79, 10, 7)}{O('f6-sun', 79, 10, 3)}
        </g>
      )
    },
  },
  // Three floppy points, three bells.
  戏: head(() => (
    <>
      {P('f6-red', 'M28 40C28 16 16 8-6 34-8 0 24-14 50 8Z')}
      {P('f6-sky', 'M92 40c0-24 12-32 34-6 2-34-30-48-56-26Z')}
      {P('f6-sun', 'M36 30c-4-28 8-52 40-60-10 14-2 30 8 60Z')}
      {P('f6-blue', 'M26 44c20-18 48-18 68 0l-2-14c-20-14-44-14-64 0Z')}
      {O('f6-sun', -6, 39, 7.5)}{O('f6-sun', 126, 39, 7.5)}{O('f6-red', 79, -31, 7.5)}
    </>
  ), 0.95),
  // The herald's long trumpet, banner and all.
  宣: hand(() => (
    <>
      {P('f6-sun', 'M64 82l68-28c2-10 14-16 22-18l8 38c-10 0-20-2-26-10L68 90Z')}
      {O('f6-wood', 64, 87, 5)}
      {P('f6-red', 'M90 76l30-12 4 38-10-5-8 12-10-5Z')}
      {O('f6-sun', 107, 86, 6)}
      {L('f6-lred', 'M166 38l8-6M170 54h10M168 72l8 5', 3.6)}
    </>
  )),
  // A barbell across the shoulders and a whistle: one more.
  训: {
    slot: 'back',
    size: 1.12,
    Back: () => (
      <g>
        {L('', 'M-20 62h160', 9)}{L('f6-lgrey', 'M-20 62h160', 5)}
        {R('f6-blue', -30, 34, 17, 56, 7)}{R('f6-red', -14, 42, 12, 40, 5)}
        {R('f6-blue', 133, 34, 17, 56, 7)}{R('f6-red', 122, 42, 12, 40, 5)}
      </g>
    ),
    Item: () => (
      <g>
        {L('f6-lred', 'M34 90q26 20 52 0', 3.4)}
        {P('f6-stone', 'M54 100h24v10H66a10 10 0 1 1-12-10Z')}{O('f6-dark', 60, 108, 3)}
      </g>
    ),
  },
  // Curtain up: velvet either side and along the top.
  演: around(() => (
    <>
      {P('f6-red', 'M-22-14h40C16 30 4 56-6 66c10 14 18 40 20 66h-36ZM142-14h-40c2 44 14 70 24 80-10 14-18 40-20 66h36Z')}
      {L('f6-lpink', 'M-12-8C-12 26-14 46-16 60M132-8c0 34 2 54 4 68M-14 74l-2 52M134 74l2 52', 3.4)}
      {P('f6-red', 'M-24-26h168v14q-14 16-28 0-14 16-28 0-14 16-28 0-14 16-28 0-14 16-28 0-14 16-28 0Z')}
      {O('f6-sun', -6, 66, 7)}{O('f6-sun', 126, 66, 7)}
    </>
  ), 1.02),
  // The big beret and the moustache that goes with the job.
  艺: head(() => (
    <>
      {P('f6-red', 'M22 36C2 24 16-4 52-14c38-10 72 8 66 26-4 12-14 8-24 24-22-14-50-14-72 0Z')}
      {L('f6-lred', 'M62-15q2-10 12-13', 6)}
      {P('f6-wood', 'M60 75c-8-6-18-2-22 2s-14 4-18-4c-2 14 14 20 26 14 6-2 10-6 14-6s8 4 14 6c12 6 28 0 26-14-4 8-14 8-18 4s-14-8-22-2Z')}
    </>
  )),
  // A gold star as big as itself.
  优: back(() => (
    <>
      {P('f6-sun', 'M60-46 83 8l58 5-44 38 13 57-50-30-50 30 13-57-44-38 58-5Z')}
      {L('f6-lw', 'M44 12l14-34', 6)}
      {star(128, -26, 12)}{star(-10, 96, 9)}
    </>
  ), 0.95),
  // A folding screen, opened out with three pictures on it.
  展: back(() => (
    <>
      {P('f6-cream', 'M-26 16 18 4v96l-44 14ZM18 4l84 0v96H18ZM102 4l44 12v98l-44-14Z')}
      {P('f6-leaf', 'M-20 80l16-30 16 26Z')}{O('f6-red', -6, 34, 7)}
      {P('f6-sky', 'M112 62q14-14 24 0-10 14-24 0l-8 8V54Z')}{P('f6-leaf', 'M108 96l6-16 6 14 8-20 10 28Z')}
      {O('f6-sun', 26, 20, 9)}{O('f6-pink', 94, 20, 8)}
    </>
  )),
  // Camera up, flash gone.
  照: hand(() => (
    <>
      {R('f6-blue', 82, 76, 62, 42, 8)}{R('f6-blue', 92, 68, 20, 10)}
      {R('f6-red', 126, 70, 10, 8, 2)}
      {O('f6-stone', 114, 97, 17)}{O('f6-glass', 114, 97, 10)}{O('f6-blue', 114, 97, 5)}
      {P('f6-sun', 'M134 24l6 16 16-8-6 18 18 4-16 9 10 15-18-4-2 17-9-16-12 11 2-18-18-2 16-9-11-14 17 3Z')}
    </>
  ), 0.92),
  // Cleared for take-off.
  纸: hand(() => (
    <>
      <Grip d="M91 86c14-2 22-10 24-20" />
      {P('cast-paper', 'M88 46l74-36-28 66-16-16Z')}
      {P('f6-sky', 'M118 60l44-50-52 42-2 20Z')}
      {L('f6-lgrey', 'M84 62l-14 6M92 74l-10 8', 3)}
      {P('cast-paper', 'M-22 6l40-8-24 26-4-12Z')}
      <path className="f6-l f6-lgrey" d="M22 8q14 10 4 22" strokeDasharray="2 7" />
    </>
  ), 0.84),
  // The moon, four lines, a long sigh.
  诗: around(() => (
    <>
      {P('f6-sun', 'M12-34c-30 4-40 42-16 58 16 10 36 6 46-8-30 4-46-24-30-50Z')}
      {star(104, -18, 11)}{star(126, 10, 7)}
      {R('f6-cream', 98, 50, 54, 74, 3)}
      {R('f6-wood', 92, 44, 66, 10, 5)}{R('f6-wood', 92, 120, 66, 10, 5)}
      {L('f6-ld', 'M108 66h34M108 79h34M108 92h34M108 105h34', 4)}
    </>
  ), 0.92),
  // Tracing, stroke by dotted stroke.
  描: hand(() => (
    <>
      {R('f6-cream', 86, 34, 70, 80, 4)}
      <path className="f6-l f6-lgrey" d="m121 46 8 20 22 2-17 14 5 22-18-12-18 12 5-22-17-14 22-2Z" strokeDasharray="4 7" strokeWidth="3.4" />
      {L('f6-lred', 'M121 46l8 20 22 2-17 14 5 22', 5)}
      {pencil(143, 108, 40, 40, 11)}
    </>
  ), 0.95),
  // Asleep, and the dream shows: two trees and an evening moon.
  梦: head(() => (
    <>
      {O('cast-paper', 36, 18, 5)}{O('cast-paper', 26, 6, 7)}
      {P('cast-paper', 'M30-4c-18 0-22-22-6-26-4-20 22-28 32-16 10-14 36-12 40 4 20-6 34 16 20 26 8 14-10 24-22 16-10 10-30 8-36-2-10 8-24 6-28-2Z')}
      {P('f6-leaf', 'M36-8 48-32 60-8ZM54-6 66-28 78-6Z')}
      {P('f6-sun', 'M96-34c-12 2-14 20 0 24-18 6-28-20 0-24Z')}
    </>
  ), 0.9),
  // A little clay likeness, nearly finished.
  塑: hand(() => (
    <>
      {mini(86, 38, 0.52, 'f6-clay')}
      {R('f6-wood', 90, 102, 58, 10, 4)}
      {L('f6-lwood', 'M12 102l18-30', 5)}{P('f6-stone', 'M28 74l4-16 10 8-6 12Z')}
      {O('f6-clay', 140, 98, 5)}{O('f6-clay', 90, 100, 4)}
    </>
  )),
}
