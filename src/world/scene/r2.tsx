// Realm 2, Xóm: a market street between narrow tube houses, from the tea house to the bridge.
import type { ReactNode } from 'react'
import type { Scene, Thing } from '../types'
import './r2.css'

const times = (n: number, f: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => f(i))

// ---------- far: roofs, water tanks, antennas ----------

const Tank = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g>
    <path className={c} d={`M${x + 6} ${y}h6v26h-6zM${x + 42} ${y}h6v26h-6zM${x} ${y - 30}q0-8 27-8t27 8v30q0 6-27 6t-27-6Z`} />
  </g>
)
const Aerial = ({ x, y, k }: { x: number; y: number; k: string }) => <path className={k} d={`M${x} ${y}v-66M${x - 18} ${y - 58}h36M${x - 12} ${y - 44}h24M${x - 7} ${y - 30}h14`} strokeWidth="4" />

/** A row of flat-roofed houses as one shape: [width, top] each. */
const row = (list: readonly (readonly [number, number])[], times2: number) => {
  let x = 0
  let d = 'M0 900'
  for (let n = 0; n < times2; n++) for (const [w, top] of list) { d += `V${top}H${(x += w)}` }
  return `${d}V900Z`
}
/** A few small lit windows under every other roof of a row. */
const windows = (list: readonly (readonly [number, number])[], times2: number) => {
  let x = 0
  let d = ''
  for (let n = 0; n < times2; n++) list.forEach(([w, top], i) => {
    if ((i + n) % 3 !== 2) d += `M${x + 14} ${top + 18}h9v12h-9zM${x + w - 28} ${top + 18 + (i % 2) * 24}h9v12h-9zM${x + w / 2 - 4} ${top + 62}h9v12h-9z`
    x += w
  })
  return d
}
const FAR1 = [[120, 420], [70, 350], [130, 455], [90, 385], [60, 430], [150, 400], [80, 340], [110, 445], [95, 375], [95, 420]] as const
const FAR2 = [[90, 520], [130, 470], [60, 540], [140, 500], [80, 455], [120, 525], [70, 480], [160, 535], [50, 465], [100, 510]] as const

const Far = () => (
  <>
    <path className="c1" d={row(FAR1, 2)} />
    {[150, 560, 980, 1400, 1750].map((x, i) => <Tank key={x} x={x} y={[324, 314, 318, 320, 350][i]} c="c1" />)}
    {[60, 340, 720, 1130, 1290, 1620, 1930].map((x, i) => <Aerial key={x} x={x} y={[420, 455, 340, 400, 455, 400, 420][i]} k="k1" />)}
    <path className="c2" d={row(FAR2, 2)} />
    {[260, 640, 1180, 1540, 1880].map((x, i) => <Tank key={x} x={x} y={[454, 438, 454, 420, 444][i]} c="c2" />)}
    <path className="lamp w2-far" d={windows(FAR2, 2)} />
  </>
)

// ---------- mid: the houses one street back ----------

/** Plain back-street house: gable or flat, two rows of little windows. */
const Back = ({ x, w, top, c, roof }: { x: number; w: number; top: number; c: string; roof?: boolean }) => (
  <g>
    <path className={c} d={`M${x} 900V${top}h${w}V900Z`} />
    {roof ? <path className="c6" d={`M${x - 10} ${top + 4}L${x + w / 2} ${top - 46}L${x + w + 10} ${top + 4}Z`} /> : <path className="c7" d={`M${x - 6} ${top - 8}h${w + 12}v12h-${w + 12}z`} />}
    {times(2, (r) => times(Math.floor((w - 20) / 46), (i) => <path key={`${r}-${i}`} className="lamp" d={`M${x + 20 + i * 46} ${top + 28 + r * 70}h22v32h-22z`} />))}
    {times(Math.floor((w - 20) / 46), (i) => <path key={i} className="c9" d={`M${x + 14 + i * 46} ${top + 28}h6v32h-6zM${x + 42 + i * 46} ${top + 28}h6v32h-6z`} />)}
  </g>
)
// One street back: the same colours, half faded into the air.
const Mid = () => (
  <g opacity="0.62">
    {([[0, 160, 500, 'c3', 1], [170, 120, 455, 'c4', 0], [300, 180, 530, 'c9', 1], [500, 150, 440, 'c3', 0], [660, 210, 510, 'c4', 1], [880, 130, 470, 'c3', 0],
      [1020, 170, 535, 'c3', 1], [1200, 130, 450, 'c9', 0], [1340, 190, 505, 'c4', 0], [1540, 150, 465, 'c3', 1], [1700, 200, 520, 'c4', 0],
      [1910, 140, 480, 'c3', 1], [2060, 170, 540, 'c9', 0], [2240, 130, 500, 'c4', 1], [2380, 130, 560, 'c3', 0]] as const).map(([x, w, top, c, r]) => <Back key={x} x={x} w={w} top={top} c={c} roof={!!r} />)}
    <Tank x={196} y={430} c="c2" /><Tank x={1232} y={424} c="c2" /><Tank x={1735} y={496} c="c2" />
    {[550, 910, 1400, 2100].map((x, i) => <Aerial key={x} x={x} y={[436, 466, 500, 536][i]} k="k7" />)}
  </g>
)

// ---------- ground: the street itself ----------

/** A window thrown open: light inside, a turquoise shutter each side. */
const Win = ({ x, y, w = 56, h = 78 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <rect className="c7" x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx="4" />
    <rect className="lamp" x={x} y={y} width={w} height={h} />
    <path className="k7" strokeWidth="4" d={`M${x + w / 2} ${y}v${h}M${x} ${y + h * 0.4}h${w}`} />
    <path className="c9" d={`M${x - 6} ${y - 2}l-22 6v${h - 8}l22 6ZM${x + w + 6} ${y - 2}l22 6v${h - 8}l-22 6Z`} />
    <path className="k3" strokeWidth="3" d={`M${x - 24} ${y + 20}h14M${x - 24} ${y + 36}h14M${x - 24} ${y + 52}h14M${x + w + 10} ${y + 20}h14M${x + w + 10} ${y + 36}h14M${x + w + 10} ${y + 52}h14`} />
    <rect className="c6" x={x - 10} y={y + h + 3} width={w + 20} height="9" rx="3" />
  </g>
)
const Rail = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <g>
    <path className="k7" strokeWidth="5" d={`M${x} ${y}h${w}${times2(Math.floor(w / 22) + 1, (i) => `M${x + Math.min(w, i * 22)} ${y}v32`)}`} />
    <rect className="c7" x={x - 8} y={y + 30} width={w + 16} height="12" rx="3" />
  </g>
)
const times2 = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('')
/** Striped cloth awning with a scalloped hem. */
const Awning = ({ x, y, w }: { x: number; y: number; w: number }) => {
  const n = Math.round(w / 44)
  const s = w / n
  return (
    <g>
      {times(n, (i) => <path key={i} className={i % 2 ? 'paper' : 'c6'} d={`M${x + 18 + i * (s - 36 / n)} ${y}h${s - 36 / n}L${x + (i + 1) * s} ${y + 44}q${-s / 2} 22 ${-s} 0Z`} />)}
      <rect className="c7" x={x + 12} y={y - 8} width={w - 24} height="10" rx="4" />
    </g>
  )
}
/** A doorway or shop front: warm inside whatever the hour. */
const Door = ({ x, w, top, bottom = 716 }: { x: number; w: number; top: number; bottom?: number }) => (
  <g>
    <path className="c7" d={`M${x - 10} ${bottom}V${top - 6}q0-6 6-6h${w + 8}q6 0 6 6v${bottom - top + 6}Z`} />
    <path className="lamp" d={`M${x} ${bottom}V${top}h${w}v${bottom - top}Z`} />
  </g>
)
const Sign = ({ x, y, w, h, text, c = 'c7', size }: { x: number; y: number; w: number; h: number; text: string; c?: string; size?: number }) => (
  <g>
    <rect className={c} x={x} y={y} width={w} height={h} rx="8" />
    <rect className="k3" x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx="4" strokeWidth="3" />
    <text className="han paper" x={x + w / 2} y={y + h / 2 + (size ?? h * 0.6) * 0.36} fontSize={size ?? h * 0.6}>{text}</text>
  </g>
)
/** Paint tin with something green that nobody planted on purpose. */
const Tin = ({ x, y, c = 'c9', s = 1 }: { x: number; y: number; c?: string; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="c8" d="M-4-34c-18-6-22-26-8-24-2-18 18-18 16-4 10-14 28-4 14 8 14 0 8 20-8 20Z" />
    <path className={c} d="M-18-34h36l-4 34h-28Z" />
    <path className="paper" d="M-16-24h32l-1 8h-30Z" />
  </g>
)

const TeaHouse = () => (
  <g>
    <path className="c4" d="M46 724V360h372v364Z" />
    <path className="c6" d="M6 372q30-6 46-46l30-36h300l30 36q16 40 46 46-20 14-52 8H58Q26 386 6 372Z" />
    <path className="k7" strokeWidth="4" d={`M82 296h300${times2(9, (i) => `M${92 + i * 35} 300l${-14 + i * 3.5} 74`)}`} />
    <path className="c7" d="M70 290q-6-18 10-22h304q16 4 10 22Z" />
    <Win x={116} y={406} /><Win x={292} y={406} />
    <circle className="c3" cx="232" cy="444" r="30" /><path className="k7" strokeWidth="4" d="M232 414v60M202 444h60" />
    <Rail x={66} y={492} w={332} />
    <Sign x={172} y={538} w={120} h={58} text="茶" />
    <Door x={104} w={256} top={608} />
    <path className="c6" d="M104 608h44q-6 40-30 62l-14 4ZM360 608h-44q6 40 30 62l14 4Z" />
    <path className="c7" d="M176 650h112v8H176zM196 626h72v6h-72z" />
    <path className="c9" d="M200 626q0-22 14-22t14 22ZM236 626q0-18 11-18t11 18Z" />
  </g>
)

/** The side alley: a low wall, tins of green things, a way through to the back street. */
const Alley = () => (
  <g>
    <path className="c3" d="M418 724V604h238v120Z" />
    <path className="c6" d="M416 596h242v14H416z" />
    <path className="k7" strokeWidth="3" d="M432 640h50M470 672h44M560 636h56M596 690h40M440 700h34" />
    <Tin x={452} y={597} c="c6" s={0.9} /><Tin x={620} y={597} c="c9" />
    <path className="k8" strokeWidth="7" d="M656 724q-24-70 4-130t-6-120" />
    <path className="c8" d="M654 486q-30 4-28-22 28-6 28 22ZM660 540q30 2 30-26-30-4-30 26ZM650 600q-28 6-30-20 28-10 30 20Z" />
    <Tin x={470} y={722} c="c4" s={1.1} /><Tin x={522} y={722} c="c9" s={0.8} />
  </g>
)

const NoodleHouse = () => (
  <g>
    <path className="c3" d="M656 724V334h372v390Z" />
    <path className="c7" d="M646 320h392v18H646z" />
    <Tank x={944} y={296} c="c2" />
    <path className="k7" strokeWidth="4" d="M712 320v-74M692 254h40M700 270h24" />
    <Win x={702} y={366} w={50} h={72} /><Win x={828} y={366} w={50} h={72} /><Win x={938} y={366} w={50} h={72} />
    <Rail x={676} y={450} w={332} />
    <Awning x={646} y={520} w={392} />
    <Door x={690} w={304} top={590} />
    <path className="k7" strokeWidth="4" d="M690 626h304" />
    {times(6, (i) => <path key={i} className={i % 2 ? 'c9' : 'c6'} d={`M${708 + i * 48} 626h28c0 18-28 18-28 0Z`} />)}
    <Sign x={694} y={468} w={96} h={48} text="面" c="c6" />
  </g>
)

/** The barber's patch under the big tree: a mirror on the trunk and one good chair. */
const Barber = () => (
  <g>
    <path className="c3" d="M1042 724V560h62v164ZM1350 724V540h70v184Z" />
    <path className="c6" d="M1036 552h74v12h-74zM1344 532h82v12h-82z" />
    <path className="c7" d="M1188 724q10-90 2-190-4-50-50-100l20-10q34 34 44 66 2-60 32-100l20 10q-34 50-28 110 4 120 22 214Z" />
    <ellipse className="c6" cx="1210" cy="604" rx="30" ry="40" />
    <ellipse className="paper" cx="1210" cy="604" rx="22" ry="32" />
    <path className="k2" strokeWidth="5" d="M1198 600l18-22M1204 620l24-30" />
    <path className="c7" d="M1168 650h84v10h-84z" />
    <path className="c9" d="M1178 650v-18h10v18ZM1194 650v-26h9v26ZM1228 650l4-16h10l2 16Z" />
    <path className="c6" d="M1278 612q-4-30 18-30t18 30l4 40h34q10 0 8 10t-12 10h-70Z" />
    <path className="k7" strokeWidth="7" d="M1310 674v34M1282 716h58M1346 668l14 34h16" />
  </g>
)

/** Narrow tube houses, each with its own idea about colour. */
const TubeHouses = () => (
  <g>
    <path className="c9" d="M1416 724V308h108v416Z" />
    <path className="c4" d="M1524 724V258h104v466Z" />
    <path className="c3" d="M1628 724V376h108v348Z" />
    <path className="c7" d="M1408 296h122v16h-122zM1518 244h116v18h-116zM1622 362h120v18h-120z" />
    <path className="c6" d="M1542 246l34-40 34 40Z" />
    <Tank x={1440} y={270} c="c2" /><Tank x={1656} y={336} c="c2" />
    <Win x={1448} y={342} w={44} h={64} /><Win x={1552} y={292} w={48} h={66} /><Win x={1660} y={408} w={44} h={60} />
    <Rail x={1424} y={424} w={92} /><Rail x={1532} y={378} w={88} /><Rail x={1636} y={484} w={92} />
    <Win x={1448} y={486} w={44} h={64} /><Win x={1552} y={444} w={48} h={66} />
    <path className="c6" d="M1524 560h104l10 30h-124Z" />
    <Door x={1546} w={60} top={606} /><Door x={1442} w={56} top={590} /><Door x={1652} w={60} top={586} />
    <path className="k7" strokeWidth="4" d="M1682 586v130M1652 640h60" />
    <path className="c8" d="M1618 560q-10 30 8 44 22-6 12-30t-20-14ZM1420 560q22 8 16 34-20 8-24-12Z" />
  </g>
)

const Shop = () => (
  <g>
    <path className="c4" d="M1748 724V390h346v334Z" />
    <path className="c6" d="M1736 396l24-44h322l24 44Z" />
    <path className="k7" strokeWidth="4" d={`${times2(10, (i) => `M${1776 + i * 32} 356l${-6 + i * 1.3} 36`)}`} />
    <Win x={1800} y={422} w={52} h={64} /><Win x={1984} y={422} w={52} h={64} />
    <Sign x={1868} y={426} w={100} h={56} text="商店" size={32} />
    <Awning x={1744} y={502} w={354} />
    <Door x={1776} w={188} top={572} />
    <path className="k7" strokeWidth="5" d="M1776 618h188M1776 666h188" />
    {times(5, (i) => <path key={i} className={['c9', 'c6', 'c8', 'c4', 'c9'][i]} d={`M${1788 + i * 36} 618v-22q0-6 4-7v-6h12v6q4 1 4 7v22Z`} />)}
    {times(4, (i) => <path key={i} className={['c6', 'c9', 'c4', 'c8'][i]} d={`M${1790 + i * 44} 666v-28h28v28Z`} />)}
    <Door x={1996} w={66} top={560} />
    <path className="c9" d="M1996 560h66v44l-11-8-11 8-11-8-11 8-11-8-11 8Z" />
  </g>
)

/** The little court: a wire fence, one hoop, paint on the ground. */
const Court = () => (
  <g>
    <path className="k2" strokeWidth="4" d={`M2108 522h398M2108 716v-196${times2(9, (i) => `M${2108 + i * 50} 522v194`)}${times2(12, (i) => `M${2108 + i * 34} 524l34 34-34 34M${2142 + i * 34} 524l-34 34 34 34`)}`} />
    <path className="c7" d="M2402 724V452h16v272Z" />
    <rect className="c7" x="2342" y="388" width="136" height="92" rx="8" />
    <rect className="paper" x="2350" y="396" width="120" height="76" rx="4" />
    <path className="k6" strokeWidth="7" d="M2390 466v-34h40v34" />
    <ellipse className="k6" cx="2410" cy="478" rx="28" ry="7" strokeWidth="7" />
    <path className="ink" d="M2384 480l10 34h32l10-34M2396 484l14 30 14-30M2390 500h40" opacity="0.55" />
  </g>
)

/** The canal behind the last house, and the red bridge over it. */
const Bridge = () => (
  <g>
    <path className="c9" d="M2512 648h488v82h-488Z" />
    <path className="k3" strokeWidth="4" d="M2540 674h40M2624 696h56M2700 668h30M2800 692h62M2900 672h44M2950 700h30" />
    <path className="c6" d="M2544 724v-36q196-176 392 0v36h-30q-166-146-332 0Z" />
    <path className="k6" strokeWidth="9" d={`M2552 634q188-164 376 0${times2(7, (i) => { const t = i / 6; const x = 2552 + 376 * t; const y = 634 - 328 * t * (1 - t); return `M${x} ${y}v${54}` })}`} />
    {[2552, 2740, 2928].map((x, i) => <circle key={x} className="c4" cx={x} cy={i === 1 ? 546 : 628} r="11" />)}
    <path className="c7" d="M2964 724V420h18v304ZM2900 424h100v14h-100Z" />
    <path className="c6" d="M2888 424q40-10 56-36h56v36Z" />
  </g>
)

const Pole = () => (
  <g>
    <path className="ink" strokeWidth="3" d="M1020 330Q1220 420 1392 270M1020 348Q1230 470 1392 300M1392 270Q1580 380 1760 392M1392 300Q1540 360 1530 258M1392 286Q1620 440 1752 420M1392 270Q1460 340 1420 308M1392 312Q1300 400 1352 520M1392 300q60 50 4 70t-4-40q30-30 26 10t-26 20" />
    <path className="c7" d="M1384 724l4-488h12l8 488Z" />
    <path className="c7" d="M1346 262h96v10h-96zM1356 296h76v9h-76z" />
    {[1352, 1372, 1410, 1432].map((x) => <circle key={x} className="c9" cx={x} cy="258" r="6" />)}
    <rect className="c2" x="1366" y="330" width="56" height="50" rx="8" />
    <path className="c6" d="M1380 356l16-18-4 14h10l-18 20 5-16Z" />
  </g>
)

/** A string of small bulbs hung from one roof to the next. */
const Bulbs = ({ x1, y1, x2, y2, sag }: { x1: number; y1: number; x2: number; y2: number; sag: number }) => {
  const at = (t: number) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + 4 * sag * t * (1 - t) * 0.5] as const
  return (
    <g>
      <path className="ink" opacity="0.6" d={`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag} ${x2} ${y2}`} />
      {times(7, (i) => { const [x, y] = at((i + 1) / 8); return <circle key={i} className={['lamp', 'c6', 'lamp', 'c9'][i % 4]} cx={x} cy={y + 9} r="8" /> })}
    </g>
  )
}

const Ground = () => (
  <>
    <Bridge />
    <Court />
    <path className="c5" d="M0 900V712H2512v-4l32 20h392l20-18h44V900Z" />
    <TeaHouse />
    <Alley />
    <NoodleHouse />
    <Barber />
    <TubeHouses />
    <Shop />
    <Pole />
    {([[232, 560, 90], [423, 622, 44], [489, 520, 44], [608, 534, 44], [1020, 610, 46], [1778, 610, 46], [2064, 602, 46], [2559, 668, 46], [2919, 668, 46], [2930, 476, 46]] as const).map(([x, y, r]) => <circle key={x} className="lamp w2-halo" cx={x} cy={y} r={r} />)}
    <Bulbs x1={1028} y1={336} x2={1200} y2={300} sag={90} />
    <Bulbs x1={2094} y1={420} x2={2352} y2={392} sag={120} />
    {/* The kerb and a few loose paving stones; nothing that competes with feet. */}
    <path className="k3" strokeWidth="6" d="M0 726h2510" />
    <path className="k3" strokeWidth="4" d={times2(24, (i) => `M${60 + i * 124 + ((i * 37) % 60)} ${792 + ((i * 29) % 4) * 26}h${26 + ((i * 13) % 22)}`)} />
    <path className="k3" strokeWidth="6" d="M2160 760h320M2160 760v100M2480 760v100M2268 760a52 30 0 0 0 104 0" />
  </>
)

// ---------- front: what is nearest of all ----------

const Bush = ({ x, s = 1, c = 'c6' }: { x: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} 900) scale(${s})`}>
    <path className="c8" d="M-70-50c-30-10-30-44 0-40-6-36 40-44 46-14 12-34 62-24 50 8 30-14 56 18 26 38Z" />
    <path className={c} d="M-52-58h104l-12 62h-80Z" />
    <path className="paper" d="M-46-40h92l-3 12h-86Z" />
  </g>
)
const Front = () => (
  <>
    <path className="c7" d="M0 900v-26q850-20 1700 0t1700 0v26Z" />
    <Bush x={90} /><Bush x={176} s={0.7} c="c9" />
    <Bush x={760} s={0.85} c="c4" />
    <path className="k7" strokeWidth="9" d="M980 900v-70M1100 900v-70M1220 900v-70M980 842q60 26 120 0t120 0" />
    <Bush x={1560} c="c9" /><Bush x={1650} s={0.65} c="c6" />
    <path className="c8" d="M2150 900q-10-60-76-84 62-4 86 40-8-70 36-104 26 50-10 112 28-48 90-54-44 30-56 90Z" />
    <Bush x={2640} s={0.8} c="c4" />
    <path className="k7" strokeWidth="9" d="M2860 900v-70M2990 900v-70M3120 900v-70M2860 842q65 26 130 0t130 0" />
    <Bush x={3330} s={1.05} c="c6" />
  </>
)

// ---------- what moves, and what can be asked about ----------

const lantern = (x: number, y: number): Thing => ({
  x, y, w: 46, h: 76, move: 'flap',
  Draw: () => (
    <g>
      <path className="ink" d="M23 0v14" />
      <ellipse className="c6" cx="23" cy="38" rx="21" ry="22" />
      <ellipse className="lamp" cx="23" cy="38" rx="10" ry="17" />
      <path className="c4" d="M12 13h22v7H12zM12 56h22v7H12zM20 63h6v13h-6z" />
    </g>
  ),
})
const sparrow = (x: number, y: number, left = false): Thing => ({
  x, y, w: 34, h: 28, move: 'hop',
  Draw: () => (
    <g transform={left ? 'matrix(-1 0 0 1 34 0)' : undefined}>
      <path className="c7" d="M2 12q6 0 10 4 0-14 12-14t9 14q-3 10-14 10T2 12Z" />
      <circle className="paper" cx="26" cy="9" r="3" />
      <path className="c4" d="M32 9l5 3-6 3Z" />
    </g>
  ),
})
const washing = (x: number, y: number, w: number): Thing => ({
  x, y, w, h: 74, move: 'flap',
  Draw: () => (
    <g>
      <path className="ink" d={`M0 4Q${w / 2} 20 ${w} 4`} />
      <path className="c9" d={`M${w * 0.08} 9l14 4 14-2 12 14-9 8-5-5v30h-24V26l-6 4-7-11Z`} />
      <path className="paper" d={`M${w * 0.44} 12h30l-2 50h-9l-4-30-4 30h-9Z`} />
      <path className="c6" d={`M${w * 0.7} 11l34-4 2 42q-9 6-18 0t-18 2Z`} />
    </g>
  ),
})
const steam = (x: number, y: number): Thing => ({
  x, y, w: 50, h: 70, move: 'puff',
  Draw: () => <path className="paper" d="M14 68c-14-6-6-18 2-20-12-12 0-28 12-22-2-18 22-22 20-4 8 8 0 20-10 18 8 14-6 34-24 28Z" />,
})
const pool = (x: number, y: number, w: number): Thing => ({
  x, y, w, h: 44, move: 'glow',
  Draw: () => <ellipse className="lamp" cx={w / 2} cy="22" rx={w / 2} ry="18" opacity="0.34" />,
})

const things: readonly Thing[] = [
  // Light spilling out of the shop fronts after dark.
  pool(100, 748, 264), pool(696, 748, 292), pool(1540, 748, 180), pool(1772, 748, 300),

  // The tea house banner.
  {
    x: 30, y: 640, w: 64, h: 150, move: 'flap', word: '茶',
    Draw: () => (
      <g>
        <path className="k7" strokeWidth="6" d="M2 8h60" />
        <path className="c9" d="M10 10h44v130l-22-14-22 14Z" />
        <circle className="paper" cx="32" cy="58" r="18" />
        <text className="han" x="32" y="68" fontSize="28" fill="#2e2823">茶</text>
      </g>
    ),
  },
  // Noodle cart with its pot.
  {
    x: 726, y: 724, w: 170, h: 110, word: '面条儿',
    Draw: () => (
      <g>
        <path className="c7" d="M6 40h158v12H6z" />
        <path className="c9" d="M14 52h142v36H14z" />
        <path className="paper" d="M26 60h50v20H26zM94 60h50v20H94z" />
        <path className="k4" strokeWidth="4" d="M36 66q8 10 16 0t16 0M104 66q8 10 16 0t16 0" />
        <path className="c2" d="M26 8h64v32H26z" /><path className="c7" d="M20 4h76v8H20z" />
        <path className="c6" d="M106 26h50c0 20-50 20-50 0Z" />
        <path className="k4" strokeWidth="4" d="M110 24q8-12 18-2t24-2M118 8l30 16M128 4l28 16" />
        <circle className="c7" cx="38" cy="96" r="13" /><circle className="c7" cx="132" cy="96" r="13" />
        <circle className="c3" cx="38" cy="96" r="5" /><circle className="c3" cx="132" cy="96" r="5" />
      </g>
    ),
  },
  steam(752, 618), steam(838, 640),
  // The crown of the big tree.
  {
    x: 1070, y: 512, w: 300, h: 250, move: 'sway', word: '树',
    Draw: () => (
      <g>
        <path className="c8" d="M60 210C10 214-10 170 24 148-6 118 18 70 62 78 60 30 120 6 156 36c32-30 98-12 94 34 44-6 66 46 36 74 32 26 4 80-44 68-16 34-70 44-96 16-22 26-78 22-86-18Z" />
        <path className="k3" strokeWidth="4" opacity="0.5" d="M70 120q14-16 32-6M178 80q18-8 30 8M206 164q16 4 22-12M110 174q12 14 30 6" />
        <g className="c4"><circle cx="96" cy="90" r="7" /><circle cx="212" cy="118" r="7" /><circle cx="154" cy="150" r="7" /><circle cx="54" cy="170" r="7" /></g>
      </g>
    ),
  },
  // The barber's board.
  {
    x: 1076, y: 716, w: 92, h: 128, word: '理发',
    Draw: () => (
      <g>
        <path className="k7" strokeWidth="7" d="M22 122 40 70M70 122 52 70" />
        <rect className="c7" x="4" y="4" width="84" height="82" rx="10" />
        <rect className="paper" x="11" y="11" width="70" height="68" rx="6" />
        <text className="han" x="46" y="43" fontSize="28" fill="#2e2823">理发</text>
        <path className="k6" strokeWidth="5" d="M30 54l30 16M60 54 30 70" />
        <circle className="k6" cx="27" cy="72" r="5" strokeWidth="4" /><circle className="k6" cx="63" cy="72" r="5" strokeWidth="4" />
      </g>
    ),
  },
  // Fruit on a pushcart.
  {
    x: 1692, y: 724, w: 150, h: 112, word: '水果',
    Draw: () => (
      <g>
        <path className="k7" strokeWidth="7" d="M122 66 148 40h-10" />
        <g className="c4"><circle cx="28" cy="40" r="14" /><circle cx="54" cy="38" r="15" /><circle cx="40" cy="22" r="14" /></g>
        <path className="c8" d="M68 46c0-34 52-34 52 0Z" /><path className="k5" strokeWidth="3" d="M82 24q-8 10-6 22M98 18v28M110 26q6 8 4 20" />
        <g className="c6"><circle cx="66" cy="44" r="9" /><circle cx="14" cy="46" r="9" /></g>
        <path className="c7" d="M2 48h132l-10 34H14Z" />
        <path className="paper" d="M40 56h54v18H40Z" /><text className="han" x="67" y="71" fontSize="16" fill="#2e2823">水果</text>
        <circle className="c9" cx="36" cy="94" r="17" /><circle className="c9" cx="104" cy="94" r="17" />
        <circle className="paper" cx="36" cy="94" r="6" /><circle className="paper" cx="104" cy="94" r="6" />
      </g>
    ),
  },
  // The green post box.
  {
    x: 2074, y: 724, w: 72, h: 118, word: '邮箱',
    Draw: () => (
      <g>
        <path className="c7" d="M28 92h16v26H28z" />
        <path className="c8" d="M8 96V34Q8 4 36 4t28 30v62Z" />
        <path className="ink" d="M20 36h32" strokeWidth="7" />
        <path className="paper" d="M18 50h36v26H18Z" />
        <text className="han" x="36" y="71" fontSize="24" fill="#2e2823">邮</text>
      </g>
    ),
  },
  // A bicycle left against the fence.
  {
    x: 2150, y: 722, w: 150, h: 104, word: '自行车',
    Draw: () => (
      <g>
        <circle className="k9" cx="32" cy="72" r="28" strokeWidth="7" /><circle className="k9" cx="118" cy="72" r="28" strokeWidth="7" />
        <path className="k6" strokeWidth="7" d="M32 72 56 36h46l-26 36H32M56 36l20 36M118 72 98 24h18M56 36l-5-14" />
        <path className="c7" d="M38 18h26v8H42Z" />
        <circle className="c7" cx="76" cy="72" r="7" />
      </g>
    ),
  },
  // The ball nobody put away.
  {
    x: 2318, y: 716, w: 64, h: 62, move: 'hop', word: '篮球',
    Draw: () => (
      <g>
        <circle className="c4" cx="32" cy="32" r="28" />
        <path className="ink" d="M4 32h56M32 4v56M13 12q16 20 0 40M51 12q-16 20 0 40" />
      </g>
    ),
  },
  // The bridge, asked about from its lantern post.
  {
    x: 2708, y: 560, w: 64, h: 76, word: '桥',
    Draw: () => (
      <g>
        <rect className="c7" x="6" y="6" width="52" height="48" rx="8" />
        <text className="han paper" x="32" y="43" fontSize="34">桥</text>
        <path className="c7" d="M28 54h8v22h-8z" />
      </g>
    ),
  },
  // Cat asleep on the tea house roof.
  {
    x: 310, y: 300, w: 84, h: 62, word: '猫',
    Draw: () => (
      <g>
        <path className="c3" d="M16 58q-20-2-14-22 4 14 18 12 4-22 30-22l2-18 12 12h8l10-12 2 22q8 28-24 28Z" />
        <path className="ink" d="M58 36q4 4 8 0M72 36q4 4 8 0M68 44v3" />
      </g>
    ),
  },

  // Washing over the alley and on the balconies.
  washing(420, 470, 236), washing(822, 530, 190), washing(1530, 454, 98),
  // Lanterns.
  lantern(400, 660), lantern(996, 648), lantern(1754, 648), lantern(2040, 640), lantern(2906, 514),
  // Lanterns strung over the alley and the bridge.
  lantern(466, 556), lantern(584, 570), lantern(2536, 706), lantern(2896, 706),

  sparrow(1096, 392), sparrow(1148, 402, true), sparrow(1620, 374, true),

  // A kite somebody is flying from a roof behind.
  {
    x: 1180, y: 280, w: 90, h: 150, on: 'far', move: 'bob',
    Draw: () => (
      <g>
        <path className="c6" d="M45 4l30 36-30 48-30-48Z" /><path className="c4" d="M45 4l30 36H15Z" />
        <path className="ink" d="M45 4v84M15 40h60M45 88q18 20-4 34t4 28" />
      </g>
    ),
  },
  { x: 400, y: 190, w: 110, h: 34, on: 'far', move: 'drift', Draw: () => <path className="ink" d="M4 20q10-14 20 0 10-14 20 0M60 10q8-10 16 0 8-10 16 0" /> },
]

export const SCENE: Scene = {
  Far,
  Mid,
  Ground,
  Front,
  things,
  floor: [[0, 724], [1000, 726], [2000, 724], [2500, 724], [2740, 728], [3000, 718]],
  spots: [
    { x: 150, y: 292, as: 'sit' },
    { x: 232, y: 528, as: 'peek', scale: 0.8 },
    { x: 560, y: 600, as: 'sit', scale: 0.86 },
    { x: 866, y: 488, as: 'peek', scale: 0.78 },
    { x: 1318, y: 666, as: 'sit' },
    { x: 1150, y: 300, as: 'sit', scale: 0.86 },
    { x: 1576, y: 418, as: 'peek', scale: 0.7 },
    { x: 1910, y: 352, as: 'sit' },
    { x: 2410, y: 390, as: 'sit', scale: 0.9 },
    { x: 2646, y: 588, as: 'stand', scale: 0.9 },
    { x: 2834, y: 588, as: 'stand', scale: 0.86 },
    { x: 990, y: 322, as: 'sit', scale: 0.86 },
  ],
  weather: { rain: 5, cloudy: 2, wind: 2, drizzle: 1, storm: 1 },
  thumb: 620,
}
