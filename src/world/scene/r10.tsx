// Realm 10, Vũ Trụ: the face of a small moon. Left to right: the tea house, the greenhouse, the crater pond under its
// belt of stepping rocks, the station with round windows, the teapot rocket on its pad, the star train halt, the radio
// dish, the amusement park round a small friendly black hole, and the flag on the last hill.
import type { ReactNode } from 'react'
import type { Scene, Thing } from '../types'
import './r10.css'

const every = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i))
const line = (width: number) => ({ strokeWidth: width })
const soft = (o: number) => ({ opacity: o })

const dot = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`
const oval = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`
const star = (x: number, y: number, r: number) => `M${x} ${y - r}q${r * 0.18} ${r * 0.82} ${r} ${r}q${-r * 0.82} ${r * 0.18} ${-r} ${r}q${-r * 0.18} ${-r * 0.82} ${-r} ${-r}q${r * 0.82} ${-r * 0.18} ${r} ${-r}Z`
/** A boulder standing on y. */
const rock = (x: number, y: number, w: number, h: number) => `M${x} ${y}q${-w * 0.04} ${-h * 0.7} ${w * 0.24} ${-h * 0.82}q${w * 0.14} ${-h * 0.34} ${w * 0.42} ${-h * 0.1}q${w * 0.34} ${h * 0.06} ${w * 0.34} ${h * 0.92}Z`

/** A crater in the dust: its shade, then the lit lip below. */
const Crater = ({ x, y, r, c = 'c4' }: { x: number; y: number; r: number; c?: string }) => (
  <g>
    <path className={c} d={oval(x, y, r, r * 0.24)} />
    <path className="paper" style={soft(0.45)} d={`M${x - r} ${y}q${r} ${r * 0.5} ${r * 2} 0q${-r * 0.1} ${r * 0.42} ${-r} ${r * 0.4}t${-r} ${-r * 0.4}Z`} />
  </g>
)

/** A white wall that dims with the hour. */
const Wall = ({ d }: { d: string }) => (
  <>
    <path className="paper" d={d} />
    <path className="c4" style={soft(0.3)} d={d} />
  </>
)

/** A porthole, lit from inside. */
const Port = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g>
    <circle className="c7" cx={x} cy={y} r={r + 7} />
    <circle className="lamp" cx={x} cy={y} r={r} />
    <path className="k7" style={line(3.5)} d={`M${x - r} ${y}h${r * 2}M${x} ${y - r}v${r * 2}`} />
  </g>
)

// ---------- far: the ringed planet, the paper nebula, the Earth ----------

const Far = () => (
  <>
    {/* The ringed one. */}
    <g transform="translate(330 250) rotate(-16)">
      <path className="k9" style={line(16)} d="M-168 0a168 40 0 0 1 336 0" />
      <circle className="c6" r="96" />
      <path className="c9" style={soft(0.8)} d="M-93-24q93 32 186 0l3 18q-95 36-192 0ZM-84 46q84 26 168 0l-10 18q-74 24-148 0Z" />
      <path className="paper" style={soft(0.25)} d="M-72-60q34-36 80-34-48 14-62 52-14 4-18-18Z" />
      <path className="k9" style={line(16)} d="M-168 0a168 40 0 0 0 336 0" />
      <path className="k8" style={line(6)} d="M-196 4a196 52 0 0 0 392 0" />
    </g>
    {/* A nebula cut out of paper, three sheets of it. */}
    <path className="c3" style={soft(0.55)} d="M720 330c-40-60 20-120 90-100 10-80 130-110 180-40 60-40 150 0 130 70 70 0 90 80 30 100-90 20-100-30-170 0s-90 50-150 20c-60 0-90-10-110-50Z" />
    <path className="c8" style={soft(0.55)} d="M790 310c-20-50 40-80 90-60 20-60 110-60 130 0 50-20 110 20 70 60-60 20-70-10-130 20s-110 30-160-20Z" />
    <path className="c6" style={soft(0.8)} d="M868 296c-6-34 42-56 72-30 30-22 84 2 58 34-40 22-60-6-90 10s-40 6-40-14Z" />
    <path className="c9" d="M908 290q18-22 40-4-4 18-24 16t-16-12Z" />
    <path className="paper" d={[[760, 200, 14], [1010, 150, 10], [1150, 310, 12], [690, 370, 8], [940, 262, 9], [1420, 160, 13], [130, 420, 9], [1900, 330, 11], [560, 130, 8]].map(([x, y, r]) => star(x, y, r)).join('')} />
    {/* The Earth, home of most of the people who read this. */}
    <circle className="c1" cx="1610" cy="240" r="104" style={soft(0.25)} />
    <circle className="c1" cx="1610" cy="240" r="90" />
    <path className="c8" d="M1556 178q34-20 58 0t-8 30q-20 6-16 26t-24 26q-24-2-22-26t-18-24q4-22 30-32ZM1644 244q30-18 48 4-6 40-38 54-22-6-18-24t8-34Z" />
    <path className="paper" style={soft(0.7)} d="M1524 222q30-14 62-2 18 2 16 10-40 4-78-8ZM1610 186q24-8 56 6-20 12-56-6ZM1562 306q30-10 70 0-34 14-70 0Z" />
    <circle className="c2" cx="1150" cy="140" r="24" />
    <path className="c4" style={soft(0.5)} d={dot(1140, 132, 6) + dot(1160, 150, 4)} />
    {/* Far mountains of the moon. */}
    <path className="c2" d="M0 900V560q90-90 170-40t150-10q100-80 190 10 80 40 160-4 90-110 180-6 90 50 170 4 110-70 210 14 90 36 170-20 100-90 190 0 80 40 170-6 130-60 240 50V900Z" />
    <path className="c3" style={soft(0.5)} d="M110 516q30-40 62-18l-20 24ZM670 516q50-66 90-30l-40 10ZM1240 532q50-44 92-4l-40 2ZM1790 500q36-30 70-6l-30 12Z" />
  </>
)

// ---------- mid: the near hills, domes and masts of the other side of town ----------

/** A small dome home on y, r wide, with a door light. */
const Pod = ({ x, y, r, c }: { x: number; y: number; r: number; c: string }) => (
  <g>
    <path className="k7" style={line(5)} d={`M${x} ${y - r}v-22`} />
    <circle className={c} cx={x} cy={y - r - 24} r="7" />
    <path className={c} d={`M${x - r} ${y}a${r} ${r} 0 0 1 ${r * 2} 0Z`} />
    <path className="paper" style={soft(0.4)} d={`M${x - r * 0.72} ${y - r * 0.4}q${r * 0.14} ${-r * 0.4} ${r * 0.52} ${-r * 0.5}`} />
    <path className="lamp" d={dot(x - r * 0.42, y - r * 0.32, r * 0.14) + dot(x, y - r * 0.44, r * 0.14) + dot(x + r * 0.42, y - r * 0.32, r * 0.14)} />
  </g>
)

const Mid = () => (
  <>
    <path className="c3" d="M0 900V604q140-70 300-34t300-6q150-40 320 12t330-10q170-52 330 2t310-4q160-44 320 8t290-8V900Z" />
    <Pod x={170} y={580} r={52} c="c6" /><Pod x={260} y={576} r={32} c="c9" />
    <Pod x={1010} y={576} r={44} c="c8" />
    <Pod x={1830} y={574} r={60} c="c9" /><Pod x={1930} y={578} r={34} c="c6" />
    {/* Balanced rocks a long walk off, and two masts. */}
    <path className="c4" d={rock(590, 600, 130, 44) + rock(630, 566, 70, 62) + rock(606, 512, 116, 48) + rock(2200, 600, 140, 74) + rock(2232, 530, 66, 44)} />
    <path className="c6" d={dot(664, 456, 8)} /><path className="k7" style={line(4)} d="M664 464v12" />
    <path className="k7" style={line(5)} d="M1320 590l26-150 26 150M1330 530h32M1336 494h20M2420 586v-120" />
    <path className="c6" d={dot(1346, 434, 9) + dot(2420, 460, 8)} />
    <path className="c9" d="M2420 470l46 10-46 16Z" />
    {/* A little rocket somebody forgot to take in. */}
    <path className="paper" d="M760 572v-60q16-42 32 0v60Z" /><path className="c6" d="M760 550l-18 30h18ZM792 550l18 30h-18ZM764 500q12-26 24 0Z" /><circle className="c1" cx="776" cy="522" r="8" />
    <Crater x={420} y={636} r={70} c="c2" /><Crater x={1180} y={628} r={54} c="c2" /><Crater x={1600} y={636} r={90} c="c2" /><Crater x={2100} y={630} r={60} c="c2" />
    <path className="c4" d="M0 900V660q200-30 420 4t440-12q230 30 450-6t440 12q220-30 440 4t310-10V900Z" />
  </>
)

// ---------- ground ----------

const TeaHouse = () => (
  <g>
    <Wall d="M84 690V560q0-12 12-12h210q12 0 12 12v130Z" />
    {/* Two roofs with their tips turned up, a teapot lid on top. */}
    <path className="c6" d="M36 548q52-6 76-60 90-30 180 0 24 54 76 60-10 22-44 18-120-30-244 0-34 4-44-18Z" />
    <path className="c6" d="M96 478q40-4 56-44 50-22 98 0 16 40 56 44-8 18-34 14-72-20-142 0-26 4-34-14Z" />
    <path className="k7" style={line(8)} d="M118 488q84-24 168 0M160 434q40-14 82 0" />
    <path className="c8" d="M184 428q0-20 17-22t17 22Z" /><circle className="c9" cx="201" cy="400" r="8" />
    <path className="k9" style={line(4)} d={every(9, (i) => `M${76 + i * 31} ${560 - (i > 1 && i < 7 ? 8 : 0)}v10`).join('')} />
    {/* The round doorway. */}
    <circle className="c7" cx="168" cy="626" r="66" />
    <circle className="lamp" cx="168" cy="626" r="54" />
    <path className="k7" style={line(5)} d="M168 572v108M118 610q50 22 100 0" />
    <path className="c6" d="M112 578q22 28 0 100v-70ZM224 578q-22 28 0 100v-70Z" />
    <Port x={272} y={610} r={20} />
    <path className="c7" d="M76 678h254v18H76Z" />
    <rect className="c9" x="170" y="512" width="62" height="42" rx="8" />
    <text className="han c7" x="201" y="545" style={{ fontSize: 32 }}>茶</text>
    {/* A bench for whoever waits their turn. */}
    <path className="k9" style={line(11)} d="M14 658h62M24 660v28M66 660v28" />
  </g>
)

const Greenhouse = () => (
  <g>
    <path className="paper" style={soft(0.22)} d="M398 680C398 420 648 420 648 680Z" />
    <path className="c8" style={soft(0.3)} d="M398 680C398 420 648 420 648 680Z" />
    {/* What grows inside. */}
    <path className="k7" style={line(9)} d="M500 680q-6-60 8-108" />
    <path className="c8" d={dot(508, 548, 34) + dot(478, 576, 24) + dot(540, 574, 26)} />
    <path className="c6" d={dot(496, 540, 7) + dot(524, 560, 7) + dot(478, 574, 6) + dot(544, 582, 6)} />
    <path className="c8" d="M566 680q-30-40-8-70 10 26 12 44 0-52 24-66 10 34-8 58 14-26 36-24-6 36-34 58Z" />
    <path className="c9" d="M424 680l-6-34h44l-6 34ZM566 680l-4-24h54l-4 24Z" />
    <path className="c8" d="M440 646q-28-8-24-36 22 4 24 24 0-34 22-40 8 30-14 46Z" />
    {/* The frame of the dome. */}
    <path className="k7" style={line(6)} d="M398 680C398 420 648 420 648 680M523 486V680M456 510q-34 70-26 170M590 510q34 70 26 170M410 604h226" />
    <circle className="c6" cx="523" cy="480" r="13" />
    <path className="c7" d="M388 676h270v16H388Z" />
  </g>
)

const Pond = () => (
  <g>
    <path className="c4" d={oval(815, 704, 176, 40)} />
    <path className="c8" d={oval(815, 708, 152, 28)} />
    <path className="k8" style={line(3)} d="M700 706q30 8 60 0M850 720q30 6 54-2" />
    <path className="paper" style={soft(0.5)} d={oval(774, 698, 40, 5) + oval(880, 710, 24, 3)} />
    <path className="c3" d={rock(640, 710, 56, 34) + rock(952, 718, 70, 42)} />
    {/* Reeds of the moon: balls on stalks. */}
    <path className="k7" style={line(4)} d="M668 694q-4-30-14-46M680 694q2-36 10-58M966 690q0-34 14-50" />
    <path className="c9" d={dot(653, 644, 7) + dot(691, 632, 8) + dot(981, 637, 7)} />
  </g>
)

const Station = () => (
  <g>
    <path className="k7" style={line(7)} d="M1070 506l-22-64M1220 500v-86" />
    <path className="c6" d={dot(1048, 440, 11) + dot(1220, 410, 9)} />
    <Wall d="M1006 690V576q0-84 140-84t140 84v114Z" />
    <path className="c6" d="M1006 574q4-24 26-40 114-36 228 0 22 16 26 40-140-36-280 0Z" />
    <path className="c8" d="M1090 496q10-40 56-40t56 40q-56-12-112 0Z" />
    <path className="c3" d="M1006 646h280v18h-280Z" />
    <Port x={1056} y={606} r={26} /><Port x={1236} y={606} r={26} />
    <rect className="c9" x="1116" y="522" width="60" height="38" rx="8" />
    <text className="han c7" x="1146" y="552" style={{ fontSize: 29 }}>站</text>
    {/* Arms of solar glass. */}
    <path className="k7" style={line(8)} d="M1006 560h-34M1286 560h34" />
    <path className="c1" d="M928 540h48v66h-48ZM1316 540h48v66h-48Z" />
    <path className="k7" style={line(3)} d="M928 562h48M928 584h48M952 540v66M1316 562h48M1316 584h48M1340 540v66" />
    <path className="c7" d="M994 680h304v16H994Z" />
  </g>
)

const Pad = () => (
  <g>
    <path className="c7" d={oval(1500, 692, 148, 30)} />
    <path className="c3" d={oval(1500, 684, 148, 27)} />
    <path className="k9" style={{ strokeWidth: 8, strokeDasharray: '22 20' }} d={oval(1500, 684, 120, 19)} />
    {/* The gantry: a ladder with a lamp on it. */}
    <path className="k7" style={line(7)} d="M1362 684V486M1394 684V486M1362 516h32M1362 552h32M1362 588h32M1362 624h32M1362 660h32M1394 500h44" />
    <circle className="lamp" cx="1378" cy="472" r="13" />
  </g>
)

const Halt = () => (
  <g>
    {/* The line comes in from the dark and goes out again. */}
    <path className="k7" style={line(6)} d="M1660 690q180-22 420 0M1660 712q180-22 420 0" />
    <path className="k7" style={line(5)} d={every(11, (i) => `M${1676 + i * 38} ${681 - Math.round(Math.sin((i / 10) * Math.PI) * 9)}l-6 34`).join('')} />
    <path className="k7" style={line(10)} d="M1722 676V520M1952 676V520" />
    <path className="c8" d="M1684 532q10-50 60-52 30 26 62 0 30 26 62 0 30 26 62 0 50 2 60 52Z" />
    <path className="c6" d={every(5, (i) => `M${1688 + i * 62} 532h56q-4 24-28 24t-28-24Z`).join('')} />
    <circle className="c7" cx="1836" cy="458" r="27" /><circle className="paper" cx="1836" cy="458" r="20" />
    <path className="ink" d="M1836 446v12l9 5" />
    <path className="c9" d={star(1724, 478, 14) + star(1950, 478, 14)} />
  </g>
)

const DishHill = () => (
  <g>
    <path className="k7" style={line(9)} d="M2112 690l40-108 40 108M2126 652h52" />
    <path className="c7" d="M2090 682h124v14h-124Z" />
    <path className="k7" style={line(4)} d="M2040 690q-20-18-60-10" />
  </g>
)

/** The park: a tent of a merry-go-round, the legs of the big wheel, a garland of lights. */
const Park = () => (
  <g>
    <path className="k7" style={line(6)} d="M2290 690V560M2474 690V560M2382 690V548" />
    <path className="c9" d="M2334 650q10-22 30-14l8-16 8 20q14 12 2 22h-10l-4 16h-6l-2-16h-14l-6 16h-6l2-18ZM2418 632q10-22 30-14l8-16 8 20q14 12 2 22h-10l-4 16h-6l-2-16h-14l-6 16h-6l2-18Z" />
    <path className="c6" d="M2270 562q70-20 112-88 42 68 112 88Z" />
    <path className="paper" d="M2342 544q26-28 40-70-6 46-4 66ZM2422 544q-24-28-40-70 24 38 68 74Z" />
    <path className="c8" d={every(8, (i) => `M${2270 + i * 28} 562h28q-2 18-14 18t-14-18Z`).join('')} />
    <circle className="c9" cx="2382" cy="466" r="11" />
    <path className="c7" d="M2268 674h228v18h-228Z" />
    <path className="k7" style={line(10)} d="M2596 690l74-190 74 190" />
    <path className="c7" d="M2580 678h180v16h-180Z" />
    <path className="ink" style={line(2.5)} d="M2494 566q52 40 104-20" />
    <path className="lamp" d={[[2510, 578], [2532, 586], [2556, 584], [2578, 570]].map(([x, y]) => dot(x, y + 6, 7)).join('')} />
  </g>
)

const Ground = () => (
  <>
    <path className="c5" d="M0 900V668q190-44 420-14t430 20q200-34 420-10t440-16q200 14 430 24t440-18q200-18 420 14V900Z" />
    <path className="k4" style={line(7)} d="M0 668q190-44 420-14t430 20q200-34 420-10t440-16q200 14 430 24t440-18q200-18 420 14" />
    <Crater x={90} y={770} r={54} /><Crater x={430} y={730} r={40} /><Crater x={610} y={820} r={66} /><Crater x={1020} y={762} r={34} />
    <Crater x={1300} y={812} r={78} /><Crater x={1660} y={750} r={46} /><Crater x={2040} y={800} r={62} /><Crater x={2320} y={750} r={32} />
    <Crater x={2620} y={806} r={70} /><Crater x={2930} y={752} r={44} />
    <path className="c4" d={[[240, 800, 9], [262, 812, 5], [790, 790, 8], [1160, 832, 10], [1500, 770, 6], [1880, 824, 9], [2240, 826, 6], [2440, 772, 9], [2800, 830, 8]].map(([x, y, r]) => oval(x, y, r, r * 0.6)).join('')} />
    {/* More of the belt, drifting up out of reach. */}
    <path className="c3" d={rock(648, 560, 34, 22) + rock(748, 488, 26, 16) + rock(868, 418, 40, 24) + rock(958, 444, 22, 15) + rock(985, 378, 30, 18)} />
    <path className="paper" d={star(722, 520, 9) + star(852, 462, 7) + star(940, 366, 10)} />
    <TeaHouse />
    <Greenhouse />
    <Pond />
    <Station />
    <Pad />
    <Halt />
    <DishHill />
    <Park />
    {/* The last hill, where the flag went up. */}
    <path className="c4" d="M2780 690q40-108 120-112t100 92v24Z" />
    <path className="paper" style={soft(0.35)} d="M2838 608q28-30 64-28-30 10-40 34Z" />
    <path className="c3" d={rock(2956, 700, 44, 34) + rock(968, 690, 34, 22)} />
  </>
)

// ---------- front: rocks and crystals along the near edge ----------

/** A crystal, foot at (x, y), h tall, leaning a (degrees). */
const Shard = ({ x, y, h, a = 0, c }: { x: number; y: number; h: number; a?: number; c: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path className={c} d={`M${-h * 0.18} 0l${-h * 0.03} ${-h * 0.74}L0 ${-h}l${h * 0.21} ${h * 0.26}l${-h * 0.03} ${h * 0.74}Z`} />
    <path className="paper" style={soft(0.35)} d={`M0 ${-h}l${h * 0.21} ${h * 0.26}l${-h * 0.03} ${h * 0.74}H${h * 0.04}Z`} />
  </g>
)

const Front = () => (
  <>
    <Shard x={96} y={900} h={180} a={-12} c="c8" /><Shard x={140} y={905} h={120} a={14} c="c6" />
    <path className="c3" d={rock(-30, 910, 190, 110) + rock(470, 920, 220, 96) + rock(1090, 915, 150, 84) + rock(1690, 920, 260, 112) + rock(2360, 918, 180, 90) + rock(2920, 920, 240, 116)} />
    <path className="c4" d={rock(60, 915, 110, 66) + rock(620, 920, 120, 58) + rock(1180, 920, 96, 50) + rock(1640, 920, 110, 60) + rock(2480, 920, 120, 56) + rock(3250, 915, 190, 90)} />
    <Shard x={1140} y={900} h={96} a={-8} c="c9" />
    <Shard x={2110} y={905} h={120} a={8} c="c6" /><Shard x={2066} y={905} h={80} a={-18} c="c9" />
    <Shard x={3120} y={900} h={190} a={10} c="c8" /><Shard x={3070} y={906} h={110} a={-14} c="c1" />
    <Crater x={320} y={892} r={90} /><Crater x={1420} y={896} r={120} /><Crater x={2700} y={890} r={100} />
  </>
)

// ---------- things ----------

/** A lantern on a short string, in a 64 x 90 box. */
const Lantern = () => (
  <g>
    <path className="ink" d="M32 0v18" />
    <path className="c9" d="M20 16h24v8H20ZM22 66h20v8H22Z" />
    <path className="c6" d="M14 45q0-24 18-24t18 24-18 24-18-24Z" />
    <path className="lamp" d="M24 45q0-18 8-20 8 2 8 20t-8 20q-8-2-8-20Z" />
    <path className="k9" style={line(3)} d="M32 74v14" />
  </g>
)

const Glow = () => <path className="lamp" style={soft(0.3)} d={dot(45, 45, 44) + dot(45, 45, 28)} />

const Puffs = () => <path className="paper" style={soft(0.75)} d={dot(30, 52, 17) + dot(48, 36, 20) + dot(30, 22, 13) + dot(54, 56, 12)} />

const TeaSign = () => (
  <g>
    <path className="ink" d="M36 0v16M12 16h48" />
    <path className="c7" d="M6 20h60v60H6Z" />
    <path className="paper" d="M16 46q0-14 18-14t18 14q0 20-18 20T16 46ZM26 28h16v6H26Z" />
    <path className="k9" style={line(5)} d="M52 44q10-2 10-12M16 46q-10 0-6 14" />
    <circle className="c6" cx="34" cy="49" r="6" />
  </g>
)

const Flower = () => (
  <g>
    <path className="k8" style={line(6)} d="M36 66V30M36 56q-14-2-18-14M36 50q14-2 18-14" />
    <path className="c6" d={[0, 60, 120, 180, 240, 300].map((a) => dot(36 + Math.cos(a * 0.01745) * 13, 22 + Math.sin(a * 0.01745) * 13, 10)).join('')} />
    <circle className="c9" cx="36" cy="22" r="9" />
    <path className="c9" d="M14 66h44l-8 24H22Z" /><path className="c7" d="M10 62h52v9H10Z" />
  </g>
)

const Cabbages = () => (
  <g>
    <path className="c7" d="M2 44h96l-6 18H8Z" />
    <path className="c8" d={dot(22, 36, 18) + dot(52, 32, 20) + dot(80, 36, 17)} />
    <path className="paper" style={soft(0.6)} d={dot(22, 34, 8) + dot(52, 30, 9) + dot(80, 34, 7)} />
    <path className="c8" d={dot(22, 35, 4) + dot(52, 31, 5) + dot(80, 35, 4)} />
  </g>
)

const Sapling = () => (
  <g>
    <path className="k7" style={line(8)} d="M40 100V54M40 74L22 60" />
    <path className="c8" d={dot(40, 36, 26) + dot(20, 54, 15) + dot(62, 52, 17)} />
    <path className="c9" d={dot(32, 30, 5) + dot(52, 40, 5) + dot(20, 56, 4)} />
    <path className="c6" d="M20 96h40l-5 22H25Z" />
  </g>
)

const Fish = () => (
  <g>
    <path className="c9" d="M8 34q22-30 46-2l18-16v38L54 40Q30 66 8 34Z" />
    <circle className="paper" cx="22" cy="31" r="6" /><circle className="c7" cx="21" cy="31" r="3" />
    <path className="k6" style={line(3.5)} d="M34 26q6 8 0 16M44 27q5 7 0 13" />
    <path className="c8" d={dot(12, 64, 4) + dot(36, 68, 6) + dot(60, 64, 3.5)} />
  </g>
)

const Bucket = () => (
  <g>
    <path className="k7" style={line(4)} d="M14 34q22-38 44 0" />
    <path className="c9" d="M10 32h52l-8 38H18Z" />
    <path className="c1" d={oval(36, 32, 26, 7)} />
    <path className="c6" d="M13 46h46l-2 10H15Z" />
  </g>
)

/** A stepping rock floating in the belt, in a w x h box. */
const Stone = ({ w, h, moss }: { w: number; h: number; moss?: boolean }) => (
  <g>
    <path className="c3" d={`M2 ${h * 0.34}Q${w * 0.1} 4 ${w * 0.5} 8T${w - 2} ${h * 0.34}q${-w * 0.1} ${h * 0.6} ${-w * 0.46} ${h * 0.64}Q${w * 0.12} ${h * 0.86} 2 ${h * 0.34}Z`} />
    <path className="c4" d={oval(w / 2, h * 0.3, w * 0.48, h * 0.2)} />
    <path className="c2" d={dot(w * 0.34, h * 0.64, h * 0.1) + dot(w * 0.66, h * 0.72, h * 0.07)} />
    {moss && <path className="c8" d={`M${w * 0.6} ${h * 0.26}q4-22 18-18-2 14-18 18 -6-18 -20-18 2 16 20 18Z`} />}
  </g>
)

const Door = () => (
  <g>
    <path className="c7" d="M0 140V44Q0 0 46 0t46 44v96Z" />
    <path className="c8" d="M10 140V46q0-36 36-36t36 36v94Z" />
    <circle className="c7" cx="46" cy="52" r="20" /><circle className="lamp" cx="46" cy="52" r="14" />
    <path className="k7" style={line(5)} d="M46 82v58" />
    <path className="c9" d={dot(36, 104, 5) + dot(56, 104, 5)} />
  </g>
)

const Laundry = () => (
  <g>
    <path className="ink" d="M0 10q65 16 130 0" />
    {/* A space suit, washed and hung out by the shoulders. */}
    <path className="paper" d="M14 18h36l14 24-12 6-7-10 3 44H38l-4-24-4 24H20l3-44-7 10-12-6Z" />
    <path className="c6" d="M22 36h20v10H22Z" />
    <path className="c9" d="M76 20h22v30q12 2 12 12H78q-4-8-2-16Z" />
    <path className="c8" d="M108 16h20l-2 44h-16Z" />
    <path className="c7" d="M22 14h5v10h-5ZM40 16h5v10h-5ZM84 16h5v10h-5ZM115 12h5v10h-5Z" />
  </g>
)

const Teapot = () => (
  <g>
    {/* A rocket that is mostly a teapot: the spout steers, the handle is for carrying it home. */}
    <path className="c6" d="M62 168 34 214h30l20-30ZM158 168l28 46h-30l-20-30ZM98 180h24l-4 36h-16Z" />
    <path className="k6" style={line(18)} d="M46 92Q4 92 8 128t50 42" />
    <path className="c9" d="M162 126q30-6 36-40l-6-20 26-8 4 22q-4 56-54 82Z" />
    <ellipse className="c9" cx="110" cy="124" rx="74" ry="66" />
    <path className="c6" d="M37 112q73 28 146 0l1 22q-74 30-148 0Z" />
    <path className="c7" d="M70 62q40-22 80 0l-4 10q-36-10-72 0Z" />
    <path className="c8" d="M74 60q4-40 36-40t36 40q-36-14-72 0Z" />
    <circle className="c6" cx="110" cy="14" r="13" />
    <circle className="c7" cx="110" cy="124" r="29" /><circle className="lamp" cx="110" cy="124" r="21" />
    <path className="paper" style={soft(0.5)} d="M56 96q12-24 36-28-20 16-26 40-10 2-10-12Z" />
    <path className="c7" d="M82 182h56v10H82Z" />
  </g>
)

const Train = () => (
  <g>
    <path className="c6" d="M4 76q0-56 62-58h24v70H16q-12 0-12-12Z" />
    <path className="c9" d="M98 24h82v64H98ZM188 24h80q10 0 10 10v54h-90Z" />
    <path className="c7" d="M90 50h8v16h-8ZM180 50h8v16h-8ZM30 6h20v16H30Z" />
    <path className="c7" d="M24 34h52v26H20q0-18 4-26Z" /><path className="lamp" d="M30 38h42v18H26q0-12 4-18Z" />
    <path className="lamp" d="M108 36h26v26h-26ZM144 36h26v26h-26ZM198 36h26v26h-26ZM234 36h26v26h-26Z" />
    <path className="paper" d="M98 70h180v7H98ZM6 70h84v7H6Z" />
    <path className="c7" d={dot(28, 92, 11) + dot(68, 92, 11) + dot(116, 92, 11) + dot(160, 92, 11) + dot(208, 92, 11) + dot(254, 92, 11)} />
    <path className="c9" d={star(138, 10, 12) + star(232, 12, 9) + star(14, 24, 9)} />
  </g>
)

const HaltSign = () => (
  <g>
    <path className="k7" style={line(8)} d="M45 110V40" />
    <path className="c7" d="M2 4h86v50H2Z" />
    <path className="paper" d="M8 10h74v38H8Z" />
    <text className="han c7" x="45" y="40" style={{ fontSize: 30 }}>车站</text>
  </g>
)

const Lamp = () => (
  <g>
    <path className="k7" style={line(8)} d="M32 150V40q0-24 18-24" />
    <path className="c7" d="M18 142h28v8H18ZM38 14h28l-4 10H42Z" />
    <circle className="lamp" cx="52" cy="32" r="13" />
  </g>
)

const Dish = () => (
  <g>
    <path className="paper" d="M10 40q10 84 92 78 40-4 54-30Z" />
    <path className="c4" d="M10 40q70-6 146 48-86 6-146-48Z" />
    <path className="k7" style={line(5)} d="M46 72 112 22M110 88l2-66" />
    <circle className="c6" cx="114" cy="18" r="12" />
    <path className="k8" style={line(4)} d="M128 6q14 8 14 24M140-2q22 14 20 42" />
  </g>
)

const Flag = () => (
  <g>
    <path className="k7" style={line(6)} d="M8 120V6" />
    <path className="c6" d="M10 10q24-12 46 2t40-2v52q-20 14-42 0T10 66Z" />
    <path className="paper" d={star(52, 38, 15)} />
    <circle className="c9" cx="8" cy="6" r="6" />
  </g>
)

const Mailbox = () => (
  <g>
    <path className="k7" style={line(8)} d="M34 90V48" />
    <path className="c8" d="M4 20q0-18 30-18t30 18v34H4Z" />
    <path className="c7" d="M14 22h40v7H14Z" />
    <path className="paper" d="M20 36h28v14H20Z" /><path className="ink" style={line(2)} d="m20 36 14 9 14-9" />
    <path className="c6" d="M62 14h8v24h-4V22h-4Z" />
  </g>
)

const Windsock = () => (
  <g>
    <path className="k7" style={line(5)} d="M10 100V8" />
    <path className="c6" d="M12 8l22 4v28l-22 6ZM56 17l20 4v15l-20 5Z" />
    <path className="paper" d="M34 12l22 5v24l-22-1Z" /><path className="paper" d="M76 21l16 4v8l-16 3Z" />
  </g>
)

/** The smallest black hole there is, and the best behaved. */
const Hole = () => (
  <g>
    <path className="k9" style={line(11)} d="M14 80a76 22 0 0 1 152 0" />
    <circle className="c7" cx="90" cy="76" r="56" />
    <circle className="c2" style={soft(0.5)} cx="90" cy="76" r="44" />
    <circle className="c7" cx="90" cy="78" r="38" />
    <path className="paper" d={dot(72, 64, 9) + dot(108, 64, 9)} />
    <path className="c7" d={dot(74, 66, 4.5) + dot(106, 66, 4.5)} />
    <path className="c6" d={oval(58, 80, 9, 5) + oval(122, 80, 9, 5)} />
    <path className="paper" d="M76 84q14 20 28 0Z" />
    <path className="k9" style={line(11)} d="M14 80a76 22 0 0 0 152 0" />
    <path className="c9" d={star(20, 30, 9) + star(158, 122, 8) + star(152, 30, 6)} />
  </g>
)

const Wheel = () => (
  <g>
    <circle className="k7" style={line(8)} cx="130" cy="130" r="104" />
    <circle className="k9" style={line(4)} cx="130" cy="130" r="82" />
    <path className="k7" style={line(4)} d="M130 26v208M26 130h208M56 56l148 148M204 56 56 204" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => <circle key={a} className={['c6', 'c8', 'c9', 'paper'][i % 4]} cx={130 + Math.round(Math.cos(a * 0.01745) * 104)} cy={130 + Math.round(Math.sin(a * 0.01745) * 104)} r="21" />)}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <circle key={a} className="lamp" cx={130 + Math.round(Math.cos(a * 0.01745) * 104)} cy={130 + Math.round(Math.sin(a * 0.01745) * 104)} r="8" />)}
    <circle className="c6" cx="130" cy="130" r="18" />
  </g>
)

const Booth = () => (
  <g>
    <Wall d="M10 110V36h60v74Z" />
    <path className="c6" d="M2 40 40 4l38 36Z" />
    <path className="c7" d="M20 52h40v28H20Z" /><path className="lamp" d="M24 56h32v20H24Z" />
    <path className="c9" d="M16 80h48v8H16Z" />
    <path className="c8" d="M22 94h36v12H22Z" />
  </g>
)

const ParkSign = () => (
  <g>
    <path className="k7" style={line(8)} d="M14 100V30M106 100V30" />
    <path className="c9" d="M2 40q58-42 116 0v30q-58-30-116 0Z" />
    <text className="han c7" x="60" y="46" style={{ fontSize: 27 }}>公园</text>
    <path className="c6" d={star(14, 22, 11) + star(106, 22, 11)} />
  </g>
)

const Balloons = () => (
  <g>
    <path className="ink" style={line(2)} d="M24 58q10 30 16 72M58 44q-12 40-18 86M46 80q-4 24-6 50" />
    <ellipse className="c6" cx="22" cy="36" rx="18" ry="22" />
    <ellipse className="c8" cx="58" cy="24" rx="18" ry="22" />
    <ellipse className="c9" cx="46" cy="60" rx="16" ry="20" />
    <path className="paper" style={soft(0.55)} d={oval(15, 28, 4, 7) + oval(51, 16, 4, 7) + oval(40, 52, 3, 6)} />
  </g>
)

const Moonrock = () => (
  <g>
    <path className="c3" d={rock(2, 70, 100, 62)} />
    <path className="c4" d={rock(10, 70, 46, 32)} />
    <path className="c2" d={dot(62, 40, 8) + dot(78, 56, 5) + dot(48, 24, 4)} />
    <path className="c9" d={star(92, 14, 9)} />
  </g>
)

const Saucer = () => (
  <g>
    <path className="c8" d="M28 30q4-24 27-24t27 24Z" />
    <ellipse className="c6" cx="55" cy="34" rx="53" ry="14" />
    <path className="lamp" d={dot(24, 35, 4) + dot(45, 39, 4) + dot(66, 39, 4) + dot(87, 35, 4)} />
  </g>
)

const Satellite = () => (
  <g>
    <path className="k7" style={line(4)} d="M30 30h60" />
    <path className="c1" d="M0 16h34v28H0ZM86 16h34v28H86Z" />
    <path className="k7" style={line(2.5)} d="M11 16v28M23 16v28M97 16v28M109 16v28" />
    <rect className="paper" x="44" y="12" width="32" height="36" rx="8" />
    <circle className="c9" cx="60" cy="30" r="9" />
    <path className="k7" style={line(3)} d="M60 12V0" /><circle className="c6" cx="60" cy="3" r="4" />
  </g>
)

const Comet = () => (
  <g>
    <path className="c9" style={soft(0.55)} d="M150 6Q70 14 14 46l6 14q60-22 130-54Z" />
    <path className="paper" style={soft(0.7)} d="M110 20Q60 30 16 48l3 7q40-13 91-35Z" />
    <path className="paper" d={star(16, 54, 16)} />
  </g>
)

const thing = (x: number, y: number, w: number, h: number, Draw: () => ReactNode, more?: Partial<Thing>): Thing => ({ x, y, w, h, Draw, ...more })

const things: readonly Thing[] = [
  // Passing by overhead.
  thing(200, 210, 150, 60, Comet, { on: 'far', move: 'drift' }),
  thing(1300, 340, 110, 50, Saucer, { on: 'far', move: 'drift' }),
  thing(700, 330, 120, 60, Satellite, { on: 'mid', move: 'drift' }),
  // Tea house.
  thing(48, 650, 64, 90, Lantern, { move: 'flap' }),
  thing(286, 650, 64, 90, Lantern, { move: 'flap' }),
  thing(328, 612, 72, 84, TeaSign, { move: 'flap', word: '茶' }),
  thing(240, 470, 72, 76, Puffs, { move: 'puff' }),
  // Greenhouse.
  thing(362, 700, 72, 90, Flower, { move: 'sway', word: '花' }),
  thing(596, 700, 100, 64, Cabbages, { word: '菜' }),
  thing(440, 672, 80, 118, Sapling, { move: 'sway', word: '树' }),
  // The pond and the belt of rocks over it.
  thing(760, 716, 76, 76, Fish, { move: 'hop', word: '鱼' }),
  thing(912, 730, 72, 72, Bucket, { word: '水' }),
  thing(668, 602, 92, 56, () => <Stone w={92} h={56} />, { move: 'bob' }),
  thing(780, 540, 112, 66, () => <Stone w={112} h={66} moss />, { move: 'bob', word: '石头' }),
  thing(894, 468, 84, 50, () => <Stone w={84} h={50} />, { move: 'bob' }),
  // The station.
  thing(1100, 690, 92, 140, Door, { word: '门' }),
  thing(1194, 694, 130, 100, Laundry, { move: 'flap', word: '太空' }),
  // The pad.
  thing(1390, 690, 220, 218, Teapot, { move: 'hop', word: '飞' }),
  thing(1404, 706, 72, 76, Puffs, { move: 'puff' }),
  thing(1530, 704, 72, 76, Puffs, { move: 'puff' }),
  thing(1310, 700, 66, 150, Lamp, { word: '灯' }),
  thing(1317, 597, 90, 90, Glow, { move: 'glow' }),
  // The star train.
  thing(1980, 690, 92, 112, HaltSign, { word: '车站' }),
  thing(1710, 678, 282, 104, Train, { move: 'bob', word: '火车' }),
  // The dish talks to home.
  thing(2066, 610, 164, 124, Dish, { move: 'sway', word: '电话' }),
  // The park.
  thing(2196, 702, 80, 112, Booth, { word: '票' }),
  thing(2484, 700, 120, 100, ParkSign, { word: '公园' }),
  thing(2540, 630, 260, 260, Wheel, { move: 'turn' }),
  thing(2390, 436, 180, 144, Hole, { move: 'bob', word: '黑' }),
  thing(2250, 520, 80, 130, Balloons, { move: 'bob' }),
  // The last hill.
  thing(2890, 590, 100, 120, Flag, { move: 'flap', word: '旗' }),
  thing(2800, 706, 72, 90, Mailbox, { word: '信' }),
  thing(2928, 716, 92, 100, Windsock, { move: 'sway', word: '风' }),
  thing(20, 850, 104, 72, Moonrock, { on: 'front' }),
]

export const SCENE: Scene = {
  Far,
  Mid,
  Ground,
  Front,
  things,
  floor: [[0, 686], [200, 668], [420, 672], [640, 690], [850, 696], [1060, 678], [1280, 682], [1500, 690], [1720, 686], [2000, 694], [2150, 698], [2380, 704], [2590, 696], [2790, 686], [3000, 694]],
  spots: [
    { x: 118, y: 492, as: 'sit', scale: 0.86 },
    { x: 46, y: 658, as: 'sit' },
    { x: 590, y: 520, as: 'sit', scale: 0.9 },
    { x: 836, y: 508, as: 'float', scale: 0.86 },
    { x: 1248, y: 516, as: 'sit', scale: 0.86 },
    { x: 1378, y: 462, as: 'sit', scale: 0.84 },
    { x: 1900, y: 586, as: 'sit', scale: 0.86 },
    { x: 1776, y: 482, as: 'sit', scale: 0.82 },
    { x: 2340, y: 512, as: 'sit', scale: 0.84 },
    { x: 2670, y: 400, as: 'float', scale: 0.82 },
    { x: 2900, y: 590, as: 'stand', scale: 0.9 },
  ],
  air: 'space',
  weather: { meteors: 4, clear: 3, fireflies: 3, wind: 1.5, fog: 1 },
  thumb: 1080,
}
