// Realm 8, Đất: rice terraces going down to a windy grassland. Left to right: terraces, felt tents, the sheepfold, the
// windmill in its sunflowers, the bee tree and log bridge, a cut through the earth, the mine, the pine wood.
import type { Scene, Thing } from '../types'
import './r8.css'

const many = (xs: readonly number[], f: (x: number, i: number) => React.ReactNode) => xs.map(f)

// ---------- pieces used more than once ----------

const Pine = ({ x, y, w, h, c = 'c8' }: { x: number; y: number; w: number; h: number; c?: string }) => (
  <path className={c} d={`M${x} ${y - h}l${w * 0.3} ${h * 0.3}h${-w * 0.12}l${w * 0.25} ${h * 0.28}h${-w * 0.14}l${w * 0.21} ${h * 0.28}H${x - w / 2}l${w * 0.21} ${-h * 0.28}h${-w * 0.14}l${w * 0.25} ${-h * 0.28}h${-w * 0.12}Z`} />
)

/** A clump of grass, roots at (x, y). */
const tuft = (x: number, y: number, s: number) => `M${x} ${y}q${-3 * s} ${-22 * s} ${-16 * s} ${-34 * s}q${18 * s} ${6 * s} ${21 * s} ${22 * s}q0 ${-24 * s} ${8 * s} ${-44 * s}q${6 * s} ${22 * s} ${1 * s} ${42 * s}q${7 * s} ${-18 * s} ${22 * s} ${-24 * s}q${-13 * s} ${16 * s} ${-12 * s} ${38 * s}Z`

/** Felt is paper with the far colour over it, so that it dims with the hour. */
function Felt({ d }: { d: string }) {
  return (
    <>
      <path className="paper" d={d} />
      <path className="c1" style={{ opacity: 0.32 }} d={d} />
    </>
  )
}

/** A door for a squid, its foot at (0, 0). */
const Door = () => (
  <>
    <path className="c9" d="M-36 0v-104q36 -16 72 0V0Z" />
    <path className="c7" d="M-28 0v-96q28 -10 56 0V0Z" />
    <path className="lamp" d="M-12 -74h24v20h-24Z" />
    <path className="k9" style={{ strokeWidth: 3 }} d="M0 -74v20M-12 -64h24" />
  </>
)

/** A round felt tent in a box w x h, door and all. */
function Tent({ w, h }: { w: number; h: number }) {
  const wall = h * 0.55
  return (
    <g>
      <Felt d={`M${w * 0.06} ${h - wall}q${-w * 0.05} ${wall * 0.5} 0 ${wall}h${w * 0.88}q${w * 0.05} ${-wall * 0.5} 0 ${-wall}Z`} />
      <Felt d={`M0 ${h - wall + 6}Q${w * 0.16} ${h * 0.14} ${w * 0.4} ${h * 0.07}h${w * 0.2}Q${w * 0.84} ${h * 0.14} ${w} ${h - wall + 6}q${-w / 2} ${h * 0.09} ${-w} 0Z`} />
      <path className="c7" d={`M${w * 0.38} ${h * 0.09}q${w * 0.12} ${-h * 0.13} ${w * 0.24} 0Z`} />
      <path className="k6" style={{ strokeWidth: 9 }} d={`M3 ${h - wall + 7}q${w / 2 - 3} ${h * 0.09} ${w - 6} 0M${w * 0.06} ${h - 14}h${w * 0.88}`} />
      <path className="k7" style={{ strokeWidth: 3 }} d={`M${w * 0.5} ${h * 0.09}L${w * 0.14} ${h - wall + 8}M${w * 0.5} ${h * 0.09}L${w * 0.33} ${h - wall + 14}M${w * 0.5} ${h * 0.09}L${w * 0.67} ${h - wall + 14}M${w * 0.5} ${h * 0.09}L${w * 0.86} ${h - wall + 8}`} />
      {/* The door is cut for a 196 tent and shrinks with a smaller one. */}
      <g transform={`translate(${w / 2} ${h}) scale(${Math.min(1, h / 190)})`}><Door /></g>
    </g>
  )
}

const Sheep = ({ flip }: { flip?: boolean }) => (
  <g transform={flip ? 'translate(100 0) scale(-1 1)' : undefined}>
    <path className="k7" style={{ strokeWidth: 7 }} d="M32 56v18M62 56v18" />
    <Felt d="M16 52c-12-4-10-22 2-22 0-14 18-18 26-9 8-11 28-7 28 7 14-1 18 18 6 23 2 12-16 17-25 9-9 8-24 7-28-1-4 2-9-1-9-7Z" />
    <path className="c7" d="M68 28c-14-4-20 8-16 14 8 0 14-4 18-10ZM92 28c12-4 16 6 13 12-7 0-12-4-15-9Z" />
    <ellipse className="c7" cx="80" cy="40" rx="14" ry="19" />
    <Felt d="M68 26c-4-12 8-16 12-9 5-8 18-3 12 9q-12-5-24 0Z" />
    <g className="paper"><circle cx="74" cy="36" r="3.500" /><circle cx="87" cy="36" r="3.500" /></g>
    <path className="ink" d="M75 51q5 3 10 0" />
  </g>
)

/** A sunflower 90 x h, face and two leaves. */
const Sunflower = ({ h }: { h: number }) => (
  <g>
    <path className="k8" style={{ strokeWidth: 7 }} d={`M45 ${h}Q38 ${h * 0.6} 45 44`} />
    <path className="c8" d={`M42 ${h * 0.68}q-32 6-38-20 30-6 38 20ZM43 ${h * 0.5}q30-2 36-28-30 0-36 28Z`} />
    <path className="c9" d="M45 0l9 17 18-9-2 20 19 7-16 12 12 17-20 1-1 20-19-11-19 11-1-20-20-1 12-17L1 35l19-7-2-20 18 9Z" />
    <circle className="c7" cx="45" cy="44" r="19" />
    <path className="k9" style={{ strokeWidth: 3 }} d="M37 39l1 1M50 36l1 1M45 47l1 1M55 49l1 1M36 52l1 1" />
  </g>
)

/** Ripe wheat, 100 x h. */
const Wheat = ({ h }: { h: number }) => (
  <g>
    {([[20, -16, 34], [36, -6, 10], [52, 2, 0], [66, 10, 14], [80, 18, 40]] as const).map(([x, a, d]) => (
      <g key={x} transform={`rotate(${a} 50 ${h})`}>
        <path className="k9" style={{ strokeWidth: 5 }} d={`M${x} ${h}V${d + 34}`} />
        <path className="c9" d={`M${x} ${d}q13 14 0 38-13-24 0-38Z`} />
      </g>
    ))}
  </g>
)

const Mushroom = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="paper" d="M-12 0q4-20 2-34h20q-2 14 2 34q-12 6-24 0Z" />
    <path className="c6" d="M-38-30C-36-78 36-78 38-30q-38 12-76 0Z" />
    <g className="paper"><circle cx="-16" cy="-48" r="6" /><circle cx="6" cy="-58" r="5" /><circle cx="20" cy="-42" r="6" /></g>
  </g>
)

// ---------- the four layers ----------

const Far = () => (
  <>
    <path className="c1" d="M0 900V486C150 420 330 396 520 452S900 540 1180 466 1560 372 1760 414 1940 470 2000 452V900Z" />
    <path className="c2" style={{ opacity: 0.45 }} d="M120 470q190-70 330-4-150-10-330 4ZM1280 446q200-90 420-40-220-10-420 40Z" />
    <path className="c2" d="M0 900V556C220 500 420 590 700 572S1100 470 1390 532 1780 610 2000 540V900Z" />
    <path className="c9" style={{ opacity: 0.4 }} d="M180 560q130-22 290 24-160-6-260 16ZM1240 524q150-30 290 40-170-30-330-6Z" />
    {many([520, 548, 572, 604, 1620, 1648, 1680, 1960], (x, i) => <Pine key={x} x={x} y={x < 1000 ? 584 - (i % 2) * 4 : 578} w={24} h={38 + (i % 3) * 8} c="c8" />)}
  </>
)

const Mid = () => (
  <>
    <path className="c3" d="M0 900V652C210 582 430 612 650 646S1040 574 1320 606 1790 686 2090 612 2400 590 2500 622V900Z" />
    {/* Fields laid out like cloth. */}
    <path className="c9" d="M90 660q130-40 300-16l-40 60H40ZM1120 622q170-32 340 14l-20 70h-360ZM2140 626q120-34 250-10l40 70h-330Z" />
    <path className="k3" style={{ strokeWidth: 4 }} d="M110 668q130-32 260-14M90 682q130-30 260-12M1120 640q160-28 320 12M1110 662q160-24 310 10M2150 644q110-24 250-8M2140 664q120-20 270-4" />
    <path className="c4" d="M430 660q160-36 330 6l20 40H420ZM1680 672q150-30 290-24l-10 60h-280Z" />
    {many([560, 596, 630, 668, 1750, 1790, 1826, 2440, 2470], (x, i) => <Pine key={x} x={x} y={660 + (i % 3) * 6} w={34} h={56 + (i % 2) * 18} />)}
    <g transform="translate(850 570)"><Tent w={96} h={78} /></g>
    <g transform="translate(952 596)"><Tent w={70} h={56} /></g>
    {/* A windmill a long walk off. */}
    <path className="c6" d="M1925 660l14-96h32l14 96Z" /><path className="c7" d="M1931 566q24-30 48 0Z" />
    <path className="k7" style={{ strokeWidth: 5 }} d="M240 650v-24M270 648v-24M300 646v-24M236 634l70-6" />
  </>
)

const rice = (x: number, y: number, n: number, gap: number) => Array.from({ length: n }, (_, i) => `M${x + i * gap} ${y + (i % 2) * 5}l-6-13M${x + i * gap} ${y + (i % 2) * 5}l1-17M${x + i * gap} ${y + (i % 2) * 5}l8-12`).join('')

/** Six steps of paddy, each lower one laid over the one above. */
function Terraces() {
  const steps = [['c1', 150], ['c4', 226], ['c9', 292], ['c1', 360], ['c5', 424], ['c1', 488]] as const
  return (
    <g>
      {steps.map(([c, end], i) => {
        const y = 420 + i * 49
        const top = `M-20 ${y}C${end * 0.3} ${y - 22} ${end * 0.62} ${y + 14} ${end - 40} ${y - 2}S${end + 26} ${y + 24} ${end + 14} ${y + 52}`
        return (
          <g key={i}>
            <path className={c} d={`${top}V900H-20Z`} />
            <path className="k6" style={{ strokeWidth: 13 }} d={top} />
            {c === 'c1' && <path className="k8" style={{ strokeWidth: 3.5 }} d={rice(24, y + 30, Math.floor((end - 30) / 38), 38)} />}
            {c === 'c1' && <path className="paper" style={{ opacity: 0.5 }} d={`M${end - 110} ${y + 14}h54v4h-54ZM34 ${y + 40}h38v3H34Z`} />}
          </g>
        )
      })}
    </g>
  )
}

const Ground = () => (
  <>
    <path className="c4" d="M0 900V684Q300 650 620 668T1200 660T1820 672T2400 658T3000 666V900Z" />
    <Terraces />
    {/* The watch hut at the top of the paddies. */}
    <path className="k7" style={{ strokeWidth: 9 }} d="M34 418v-44M104 420v-46" />
    <path className="c7" d="M24 376h92v-46H24Z" /><path className="c6" d="M6 338L70 290l64 48Z" /><path className="lamp" d="M52 342h34v24H52Z" />

    {/* Felt tents stand on a trodden ring; the fold has its own. */}
    <g className="c9" style={{ opacity: 0.45 }}><ellipse cx="640" cy="706" rx="190" ry="24" /><ellipse cx="946" cy="702" rx="130" ry="18" /></g>
    <path className="k7" style={{ strokeWidth: 9 }} d="M832 700v-78M884 694v-74M936 692v-74M988 694v-76M1040 698v-76" />
    <path className="k7" style={{ strokeWidth: 7 }} d="M826 640q110-18 222 0M826 668q110-16 222 0" />

    <g transform="translate(490 508)"><Tent w={210} h={196} /></g>
    <g transform="translate(706 546)"><Tent w={140} h={148} /></g>

    {/* The windmill's tower; its sails are a thing of their own. */}
    <path className="c6" d="M1150 706l30-262h86l32 262Z" />
    <path className="k7" style={{ strokeWidth: 4 }} d="M1174 500h98M1168 556h110M1162 614h122M1156 668h134M1210 500v56M1246 556v58M1196 614v54M1252 668v34" />
    <path className="c7" d="M1166 450q10-68 58-72t58 72Z" />
    <path className="c9" d="M1190 706V610q33-30 66 0v96Z" /><path className="c7" d="M1198 706v-92q25-20 50 0v92Z" />
    <circle className="lamp" cx="1223" cy="536" r="19" /><path className="k7" style={{ strokeWidth: 4 }} d="M1223 517v38M1204 536h38" />
    <path className="k7" style={{ strokeWidth: 8 }} d="M1150 586h146M1158 586v-24M1290 586v-24M1154 562h24M1270 562h24" />

    {/* The way to the grassland. */}
    <path className="k7" style={{ strokeWidth: 10 }} d="M1420 704v-108" />
    <path className="paper" d="M1376 588h84l24 22-24 22h-84Z" /><path className="c1" style={{ opacity: 0.3 }} d="M1376 588h84l24 22-24 22h-84Z" />
    <text className="han" x="1422" y="621" fontSize="30" fill="#2e2823">草原</text>

    {/* The bee tree: trunk and the branch the hive hangs from. */}
    <path className="c7" d="M1532 712q34-14 32-90l-8-156h40l4 58q40 10 86-6l6 18q-42 26-90 18l2 70q0 70 36 88-54-14-108 0Z" />
    <ellipse className="c8" style={{ opacity: 0.55 }} cx="1580" cy="600" rx="9" ry="15" />

    {/* The stream, and the two banks the log rests on. */}
    <path className="c1" d="M1636 676q56-20 100-6t92-14q-12 28-46 32t-22 26l-76 4q18-28-12-28t-36-14Z" />
    <path className="paper" style={{ opacity: 0.55 }} d="M1668 680h40v4h-40ZM1730 700h34v4h-34Z" />

    {/* One trunk laid across it, with a rope to hold. */}
    <g transform="translate(1620 628)">
      <path className="k7" style={{ strokeWidth: 8 }} d="M22 62V16M112 50V4M206 62V16" />
      <path className="k9" style={{ strokeWidth: 4 }} d="M22 22q45 24 90-12M112 10q47 36 94 12" />
      <path className="c7" d="M6 56q108-24 216 0v24q-108-22-216 0Z" />
      <ellipse className="c9" cx="220" cy="68" rx="8" ry="12" />
      <path className="k9" style={{ strokeWidth: 3, opacity: 0.7 }} d="M34 60q30-6 52-7M128 55q30 0 60 8" />
    </g>

    {/* The cut: turf on top, the layers of the earth below, and what sleeps in them. */}
    <path className="c6" d="M1812 716l16-196q22-42 96-44h170q66 6 74 62l24 178Z" />
    <path className="c7" style={{ opacity: 0.6 }} d="M1824 574q90 26 170 0t182 6l5 34q-100-24-184 2t-177-6ZM1815 674q100-22 190 0t182-8l4 30H1813Z" />
    <path className="k9" style={{ strokeWidth: 3.5, opacity: 0.8 }} d="M1836 632q70 16 130-2t150 4" />
    <path className="c4" d="M1806 532q10-58 118-62h174q78 6 86 72-24-10-30 12-10-30-28-6-12-24-30-2-10-28-32-4-12-20-28 0-12-24-34 2-10-20-30 2-10-22-30 2-14-24-30 4-14-22-30 6-16-20-22-26Z" />
    <path className="k9" style={{ strokeWidth: 4 }} d="M2112 636c-20-2-22 26-2 28s32-22 16-36-48-8-46 20 34 40 56 24" />
    <g className="paper" style={{ opacity: 0.6 }}><circle cx="1856" cy="668" r="6" /><circle cx="1874" cy="690" r="4" /><circle cx="2150" cy="596" r="5" /></g>

    {/* The mine: a green back, a red face, timber and rails. */}
    <path className="c4" d="M2160 718c10-150 80-224 160-224s150 70 176 224Z" />
    <path className="c6" d="M2212 714l14-128 48-40h84l52 42 20 126Z" />
    <path className="c7" d="M2262 714V606q52-34 108 0v108Z" />
    <path className="c8" style={{ opacity: 0.55 }} d="M2278 714V620q38-22 76 0v94Z" />
    <path className="k9" style={{ strokeWidth: 16 }} d="M2262 714V592M2372 714V592M2244 590h148" />
    <path className="k7" style={{ strokeWidth: 3.5 }} d="M2262 600v110M2372 600v110M2250 590h136" />
    <rect className="paper" x="2290" y="542" width="54" height="42" rx="6" /><text className="han" x="2317" y="575" fontSize="32" fill="#2e2823">矿</text>
    <path className="k7" style={{ strokeWidth: 6 }} d="M2296 702l-12 16M2340 702v16M2388 702v16M2434 702v16M2480 702v16M2526 702v16" />
    <path className="k7" style={{ strokeWidth: 5 }} d="M2300 704h252M2288 716h264" />

    {/* The pine wood, the trees behind first. */}
    {many([2500, 2580, 2650, 2740, 2826, 2900, 2972], (x, i) => <Pine key={x} x={x} y={690} w={100} h={170 + ((i * 47) % 90)} c="c2" />)}
    <path className="c4" d="M2440 900V700q130-50 280-30t280-10v240Z" />
    <Mushroom x={2618} y={712} s={1.3} /><Mushroom x={2666} y={714} s={0.7} /><Mushroom x={2956} y={708} s={1} />
    <path className="c7" d="M2838 712l6-44h58l8 44Z" /><ellipse className="c9" cx="2873" cy="668" rx="29" ry="9" /><path className="k7" style={{ strokeWidth: 3 }} d="M2860 668q13 6 26 0" />

    {/* The ground they walk on, and the cart track through it. */}
    <path className="c5" d="M0 900V734Q200 718 400 724T800 712T1200 718T1600 726T2000 718T2400 726T3000 716V900Z" />
    <path className="c9" style={{ opacity: 0.32 }} d="M0 806C300 776 520 836 860 812S1420 770 1800 806 2420 846 3000 796v34C2420 884 2140 838 1800 840S1220 812 860 846 320 812 0 844Z" />
    <path className="k4" style={{ strokeWidth: 4 }} d={[[120, 760], [470, 880], [700, 752], [1010, 868], [1300, 764], [1610, 872], [1900, 756], [2200, 868], [2520, 762], [2810, 874]].map(([x, y]) => `M${x} ${y}l-8-14M${x} ${y}l2-18M${x} ${y}l11-12`).join('')} />
    <g className="paper"><circle cx="300" cy="756" r="4" /><circle cx="318" cy="766" r="4" /><circle cx="1090" cy="750" r="4" /><circle cx="1745" cy="760" r="4" /><circle cx="2080" cy="876" r="4" /><circle cx="2740" cy="748" r="4" /></g>
    <g className="c9"><circle cx="560" cy="742" r="5" /><circle cx="576" cy="752" r="4" /><circle cx="1500" cy="750" r="5" /><circle cx="2380" cy="756" r="5" /></g>
  </>
)

const Front = () => (
  <>
    <path className="c8" d={[[40, 1.5], [96, 1], [420, 1.1], [468, 0.7], [860, 1.3], [1260, 0.8], [1310, 1.2], [1960, 1], [2380, 1.4], [2436, 0.9], [2900, 1.1], [3300, 1.5], [3360, 1]].map(([x, s]) => tuft(x, 905, s * 1.5)).join('')} />
    <path className="c4" d={[[160, 1], [560, 1.2], [930, 0.8], [1680, 1.1], [2050, 0.7], [2660, 1], [3100, 1.2]].map(([x, s]) => tuft(x, 910, s * 1.3)).join('')} />
    <path className="c6" d="M640 900q4-48 56-52t66 52ZM2140 900q10-36 50-36t48 36Z" />
    <path className="c7" d="M1420 900v-74h18v74ZM1500 900v-66h18v66ZM1580 900v-78h18v78ZM1404 846l212-14v13l-212 14Z" />
    <g className="c9"><circle cx="250" cy="872" r="9" /><circle cx="1030" cy="880" r="8" /><circle cx="2790" cy="874" r="9" /></g>
    <g className="paper"><circle cx="1830" cy="876" r="8" /><circle cx="3180" cy="880" r="8" /></g>
  </>
)

// ---------- what moves, and what teaches ----------

const flags = () => (
  <g>
    <path className="ink" d="M0 4q80 26 160 0" />
    {([[14, 9, 'c6'], [40, 14, 'c9'], [66, 17, 'paper'], [92, 17, 'c8'], [118, 13, 'c6'], [142, 8, 'c9']] as const).map(([x, y, c]) => <path key={x} className={c} d={`M${x - 9} ${y}h20l-10 30Z`} />)}
  </g>
)

const shadow = () => <path className="c8" style={{ opacity: 0.16 }} d="M10 40c10-30 70-22 100-34 46-16 80 10 120 6s92 6 80 28-90 6-150 18S-4 66 10 40Z" />

const things: readonly Thing[] = [
  // Cloud shadows walking over the long hills.
  { on: 'far', x: 240, y: 620, w: 320, h: 70, move: 'drift', Draw: shadow },
  { on: 'far', x: 1250, y: 560, w: 260, h: 58, move: 'drift', Draw: shadow },
  { on: 'mid', x: 1893, y: 626, w: 124, h: 124, move: 'turn', Draw: () => <><path className="k7" style={{ strokeWidth: 6 }} d="M62 62L20 20M62 62l42-42M62 62l42 42M62 62l-42 42" /><Felt d="M20 20l22 8 16 30-30-16ZM104 20l-8 22-30 16 16-30ZM104 104l-22-8-16-30 30 16ZM20 104l8-22 30-16-16 30Z" /></> },

  // The scarecrow, sleeves flying.
  {
    x: 306, y: 650, w: 130, h: 170, move: 'sway', word: '田',
    Draw: () => (
      <g>
        <path className="k7" style={{ strokeWidth: 9 }} d="M65 170V62M16 78h98" />
        <path className="c6" d="M42 68l-30 2v20l30 4v36l12-8 11 12 11-12 12 8V94l30-4V70L88 68Z" />
        <circle className="paper" cx="65" cy="48" r="20" />
        <path className="ink" d="M57 44l6 6M63 44l-6 6M69 44l6 6M75 44l-6 6M56 58q9 6 18 0" />
        <path className="c9" d="M25 36L65 4l40 32q-40 12-80 0ZM12 70L0 60l1 14-1 14 12-8ZM118 70l12-10-1 14 1 14-12-8Z" />
      </g>
    ),
  },
  { x: 40, y: 530, w: 100, h: 74, move: 'sway', Draw: () => <Wheat h={74} /> },
  { x: 250, y: 630, w: 100, h: 82, move: 'sway', Draw: () => <Wheat h={82} /> },

  { x: 557, y: 704, w: 76, h: 114, word: '帐篷', Draw: () => <g transform="translate(38 114)"><Door /></g> },
  { x: 572, y: 520, w: 60, h: 100, move: 'puff', Draw: () => <Felt d="M16 92c-14-8-4-28 8-22-4-20 24-28 28-10 14 2 8 28-8 22-4 12-22 16-28 10Z" /> },
  { x: 648, y: 556, w: 160, h: 50, move: 'flap', Draw: flags },

  { x: 842, y: 682, w: 118, h: 92, move: 'hop', word: '羊', Draw: () => <g transform="scale(1.18)"><Sheep /></g> },
  { x: 962, y: 692, w: 100, h: 78, move: 'hop', Draw: () => <Sheep flip /> },

  // The sails: the box is centred on the hub.
  {
    x: 1048, y: 621, w: 350, h: 350, move: 'turn', word: '风',
    Draw: () => (
      <g>
        {[14, 104, 194, 284].map((a) => (
          <g key={a} transform={`rotate(${a} 175 175)`}>
            <Felt d="M182 148V14h38l-6 134Z" />
            <path className="k7" style={{ strokeWidth: 7 }} d="M175 175V10M182 14h38l-6 134h-32M182 48h36M182 82h35M182 116h34" />
          </g>
        ))}
        <circle className="c9" cx="175" cy="175" r="18" /><circle className="c7" cx="175" cy="175" r="7" />
      </g>
    ),
  },

  { x: 1052, y: 712, w: 90, h: 150, move: 'sway', Draw: () => <Sunflower h={150} /> },
  { x: 1296, y: 706, w: 90, h: 178, move: 'sway', word: '太阳', Draw: () => <Sunflower h={178} /> },
  { x: 1474, y: 710, w: 90, h: 130, move: 'sway', Draw: () => <Sunflower h={130} /> },

  {
    x: 1446, y: 506, w: 270, h: 210, move: 'sway',
    Draw: () => (
      <g>
        <path className="c8" d="M44 180C2 184-10 122 34 110 14 66 66 40 92 56 96-2 188-10 200 46c46-18 84 34 52 66 34 30 6 82-38 68-18 30-62 30-78 8-20 24-66 20-92-8Z" />
        <path className="c4" d="M108 60q22-34 62-22-34-2-62 22ZM40 128q4-24 30-28-22 12-30 28ZM204 98q22-12 40 2-24-6-40-2Z" />
        <g className="c9"><circle cx="70" cy="90" r="7" /><circle cx="150" cy="104" r="7" /><circle cx="218" cy="140" r="7" /><circle cx="96" cy="150" r="7" /></g>
      </g>
    ),
  },
  {
    x: 1632, y: 616, w: 70, h: 100, move: 'flap', word: '蜜蜂',
    Draw: () => (
      <g>
        <path className="k7" style={{ strokeWidth: 4 }} d="M35 0v20" />
        <path className="c9" d="M35 16c18 0 24 10 22 20 12 4 14 18 4 24 8 8 4 22-8 24-4 16-32 16-36 0-12-2-16-16-8-24-10-6-8-20 4-24-2-10 4-20 22-20Z" />
        <path className="k7" style={{ strokeWidth: 3.5 }} d="M15 36q20 6 40 0M10 60q25 7 50 0M17 84q18 5 36 0" />
        <ellipse className="c7" cx="35" cy="70" rx="8" ry="9" />
      </g>
    ),
  },
  {
    x: 1690, y: 570, w: 64, h: 46, move: 'bob',
    Draw: () => (
      <g>
        <g className="paper"><ellipse cx="22" cy="10" rx="8" ry="11" transform="rotate(-24 22 10)" /><ellipse cx="34" cy="9" rx="8" ry="11" transform="rotate(20 34 9)" /></g>
        <ellipse className="c9" cx="30" cy="27" rx="19" ry="13" /><path className="k7" style={{ strokeWidth: 5 }} d="M25 17v21M36 16v22" /><circle className="c7" cx="50" cy="26" r="8" />
      </g>
    ),
  },

  // The name of the bridge, nailed to its middle post.
  {
    x: 1700, y: 650, w: 64, h: 60, word: '桥',
    Draw: () => (
      <g>
        <rect className="paper" x="6" y="8" width="52" height="46" rx="6" />
        <rect className="c1" style={{ opacity: 0.3 }} x="6" y="8" width="52" height="46" rx="6" />
        <text className="han" x="32" y="43" fontSize="34" fill="#2e2823">桥</text>
      </g>
    ),
  },

  // Roots coming down from the turf.
  {
    x: 1838, y: 666, w: 130, h: 150, word: '根',
    Draw: () => (
      <g>
        <path className="k9" style={{ strokeWidth: 10 }} d="M64 0c2 36-16 46-10 76s-10 40-8 68" />
        <path className="k9" style={{ strokeWidth: 6 }} d="M58 34c-28 8-22 34-48 44M62 52c24 10 14 36 40 48s14 26 26 40M55 92c-18 10-12 28-30 36" />
        <path className="k9" style={{ strokeWidth: 3 }} d="M28 62L12 56M100 98l20-8M48 118l20 16M22 74l2 20" />
      </g>
    ),
  },
  // The pocket of crystals: they give their own light after dark.
  {
    x: 1976, y: 690, w: 120, h: 92, word: '宝石',
    Draw: () => (
      <g>
        <path className="c7" d="M4 60C0 24 34 2 66 8s56 24 52 52-34 30-62 30S8 86 4 60Z" />
        <path className="lamp" d="M26 76L16 40l12-12 12 14v34ZM46 78V26L60 8l14 20-4 50ZM80 76l6-34 14-10 6 18-12 26Z" />
        <path className="c1" style={{ opacity: 0.75 }} d="M60 8l14 20-4 50H60ZM28 28l12 14v34h-8ZM100 32l6 18-12 26h-6Z" />
        <path className="c6" d="M12 78q46-18 98 0l-8 10q-42 8-80 0Z" />
      </g>
    ),
  },
  {
    x: 2012, y: 484, w: 140, h: 170, move: 'sway',
    Draw: () => (
      <g>
        <path className="k7" style={{ strokeWidth: 13 }} d="M70 168q-6-50 4-92M72 118l-30-30" />
        <path className="c8" d="M30 100C0 100-4 62 26 56 16 22 60 4 80 22c24-18 66 6 48 38 26 16 4 54-26 40-16 22-58 20-72 0Z" />
        <g className="c6"><circle cx="40" cy="62" r="6" /><circle cx="82" cy="46" r="6" /><circle cx="104" cy="80" r="6" /></g>
      </g>
    ),
  },

  { x: 2380, y: 626, w: 30, h: 44, move: 'glow', Draw: () => <g><circle className="lamp" style={{ opacity: 0.3 }} cx="15" cy="24" r="22" /><path className="lamp" d="M7 14h16l4 22H3Z" /><path className="ink" d="M15 2v10M7 14h16M3 36h24" /></g> },
  {
    x: 2424, y: 716, w: 126, h: 98, move: 'hop', word: '车',
    Draw: () => (
      <g>
        <path className="c9" d="M20 40l10-24 22 10 16-22 22 24 16-4 8 16Z" />
        <path className="lamp" d="M58 22l10-16 10 18-8 12ZM30 26l8-14 8 20Z" />
        <path className="c7" d="M6 36h114l-12 44H18Z" /><path className="k9" style={{ strokeWidth: 7 }} d="M6 38h114" /><path className="k9" style={{ strokeWidth: 3 }} d="M36 40l4 40M90 40l-4 40" />
        <g className="c8"><circle cx="34" cy="82" r="15" /><circle cx="92" cy="82" r="15" /></g><g className="paper"><circle cx="34" cy="82" r="5" /><circle cx="92" cy="82" r="5" /></g>
      </g>
    ),
  },

  { x: 2462, y: 700, w: 130, h: 290, move: 'sway', word: '松树', Draw: () => <><path className="c7" d="M57 250h16v40H57Z" /><Pine x={65} y={262} w={128} h={260} /></> },
  { x: 2676, y: 690, w: 180, h: 370, move: 'sway', word: '森林', Draw: () => <><path className="c7" d="M80 320h20v50H80Z" /><Pine x={90} y={334} w={170} h={330} /></> },
  { x: 2898, y: 696, w: 140, h: 300, move: 'sway', Draw: () => <><path className="c7" d="M62 260h16v40H62Z" /><Pine x={70} y={272} w={136} h={268} /></> },
  { x: 2704, y: 722, w: 60, h: 66, move: 'hop', Draw: () => <Mushroom x={30} y={64} s={0.75} /> },
  {
    x: 2760, y: 722, w: 74, h: 70, word: '火',
    Draw: () => (
      <g>
        <path className="c6" d="M37 4c4 18 24 20 20 40-2 14-38 16-40 0-2-12 6-14 8-24 6 8 8 8 8 8s-6-10 4-24Z" />
        <path className="lamp" d="M37 26c10 12 12 16 8 24-5 8-18 6-18-4 0-8 6-10 10-20Z" />
        <path className="k7" style={{ strokeWidth: 9 }} d="M10 52l54 12M64 52L10 64" />
      </g>
    ),
  },

  // Tall things nearest the eye, one at each end and one between.
  { on: 'front', x: 20, y: 900, w: 90, h: 190, move: 'sway', Draw: () => <Sunflower h={190} /> },
  { on: 'front', x: 1760, y: 904, w: 100, h: 140, move: 'sway', Draw: () => <Wheat h={140} /> },
  { on: 'front', x: 3240, y: 904, w: 100, h: 170, move: 'sway', Draw: () => <Wheat h={170} /> },
]

export const SCENE: Scene = {
  Far,
  Mid,
  Ground,
  Front,
  things,
  floor: [[0, 736], [400, 724], [800, 714], [1200, 718], [1600, 728], [2000, 718], [2400, 728], [3000, 716]],
  spots: [
    { x: 78, y: 300, as: 'sit' },
    { x: 214, y: 566, as: 'sit' },
    { x: 596, y: 526, as: 'sit', scale: 0.82 },
    { x: 1178, y: 586, scale: 0.72 },
    { x: 1596, y: 522, as: 'sit', scale: 0.72 },
    { x: 1808, y: 690, as: 'sit', scale: 0.82 },
    { x: 1920, y: 480, scale: 0.8 },
    { x: 2388, y: 540, as: 'sit', scale: 0.8 },
    { x: 2624, y: 624, as: 'sit', scale: 0.8 },
    { x: 2872, y: 670, as: 'sit', scale: 0.85 },
  ],
  weather: { wind: 5, clear: 3, rain: 1.2, leaves: 1.8, fireflies: 1, drizzle: 1, storm: 0.5 },
  thumb: 500,
}
