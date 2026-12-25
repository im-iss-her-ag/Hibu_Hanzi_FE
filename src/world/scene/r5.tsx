// Realm 5, Hai Cửa. Left to right: the bell tower, the very old ginkgo, the meditation hall and its raked sand, the lotus
// pond and the temple's moon gate, the river with the arched bridge and the tea stall both sides rest at, then the
// Asura town: the spiked gate, the drums, the river of fire that only grills corn, the training yard and the red tower.
// c1 far pale · c2 sage · c3 rose · c4 stone · c5 sand · c6 ember · c7 plum wood · c8 garden green · c9 ginkgo gold.
import type { ReactNode } from 'react'
import type { Scene, Thing } from '../types'
import './r5.css'

const many = <T,>(xs: readonly T[], f: (x: T, i: number) => ReactNode) => xs.map(f)

// ---------- pieces used more than once ----------

/** A temple roof with its eaves turned up: ridge at y - h, eaves at y. */
function Roof({ x, y, w, h, c = 'c8' }: { x: number; y: number; w: number; h: number; c?: string }) {
  const l = x - w / 2, r = x + w / 2
  return (
    <g>
      <path className={c} d={`M${l - 26} ${y - 22}Q${l - 4} ${y + 2} ${l + 26} ${y - 6}Q${x - w * 0.3} ${y - h * 0.35} ${x - w * 0.24} ${y - h}H${x + w * 0.24}Q${x + w * 0.3} ${y - h * 0.35} ${r - 26} ${y - 6}Q${r + 4} ${y + 2} ${r + 26} ${y - 22}Q${r + 10} ${y + 16} ${r - 14} ${y + 14}H${l + 14}Q${l - 10} ${y + 16} ${l - 26} ${y - 22}Z`} />
      <path className="k7" style={{ strokeWidth: 3, opacity: 0.55 }} d={Array.from({ length: 7 }, (_, i) => { const t = (i - 3) / 3; return `M${x + t * w * 0.2} ${y - h + 8}Q${x + t * w * 0.28} ${y - h * 0.3} ${x + t * w * 0.42} ${y + 6}` }).join('')} />
      <path className="k7" style={{ strokeWidth: 11 }} d={`M${x - w * 0.27} ${y - h}H${x + w * 0.27}`} />
      <circle className="c9" cx={x - w * 0.27} cy={y - h - 4} r="8" /><circle className="c9" cx={x + w * 0.27} cy={y - h - 4} r="8" />
    </g>
  )
}

/** A roof with horns, for the loud side of the river. */
function Spiky({ x, y, w, h, c = 'c7' }: { x: number; y: number; w: number; h: number; c?: string }) {
  const l = x - w / 2, r = x + w / 2
  return (
    <g>
      <path className={c} d={`M${l - 22} ${y - 34}L${l + 8} ${y - 14}L${x - w * 0.22} ${y - h * 0.8}L${x - w * 0.14} ${y - h * 1.3}L${x - w * 0.07} ${y - h * 0.92}L${x} ${y - h * 1.55}L${x + w * 0.07} ${y - h * 0.92}L${x + w * 0.14} ${y - h * 1.3}L${x + w * 0.22} ${y - h * 0.8}L${r - 8} ${y - 14}L${r + 22} ${y - 34}L${r + 6} ${y + 12}H${l - 6}Z`} />
      <path className="k9" style={{ strokeWidth: 5 }} d={`M${l} ${y + 5}H${r}`} />
    </g>
  )
}

/** A raked line round a stone, ring by ring. */
const rake = (x: number, y: number, n: number) => Array.from({ length: n }, (_, i) => `M${x - 40 - i * 22} ${y}a${40 + i * 22} ${10 + i * 6} 0 0 0 ${80 + i * 44} 0`).join('')

const Rock = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="c4" d="M-44 0C-46-26-20-44 6-40s40 20 40 40Z" />
    <path className="paper" style={{ opacity: 0.35 }} d="M-30-18c6-14 22-20 36-18-12 4-22 10-28 22Z" />
  </g>
)

/** A stone lantern, its foot on (x, y). The window wakes at dusk. */
const StoneLamp = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="c4" d="M-22 0h44l-8-14H-14ZM-7-14h14v-34H-7ZM-20-48h40l-6-10h-28ZM-18-58h36v-30h-36ZM-32-86q32-12 32-30 0 18 32 30Z" />
    <path className="lamp" d="M-10-82h20v18h-20Z" />
    <circle className="c4" cx="0" cy="-119" r="6" />
  </g>
)

/** Bamboo, foot at (x, 0 offset y). */
const bamboo = (x: number, y: number, h: number) => `M${x} ${y}q6 ${-h / 2} -2 ${-h}M${x + 24} ${y}q-4 ${-h / 2} 6 ${-h * 0.82}M${x - 22} ${y}q-6 ${-h / 2} -10 ${-h * 0.7}`
const leafs = (x: number, y: number) => `M${x} ${y}q-30-4-44 14q30 6 44-14M${x} ${y}q28-10 44 4q-26 14-44-4M${x} ${y}q-6-28-28-34q0 26 28 34M${x} ${y}q10-30 34-32q-6 26-34 32`

const fan = 'M-1.200 4V-3C-7-4-17-9-19-17Q-11-25-2-21L0-17L2-21Q11-25 19-17C17-9 7-4 1.200-3V4Z'
const Leaf = ({ x, y, a, s = 1 }: { x: number; y: number; a: number; s?: number }) => <path className="c9" transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} d={fan} />

// ---------- the four layers ----------

const Far = () => (
  <>
    {/* Soft hills on the quiet side, growing teeth towards the right. */}
    <path className="c1" d="M0 900V478C90 420 190 402 290 446s170 30 250-22 190-50 268 12 160 30 232-6q40-14 70 4l38-66 30 40 46-116 44 92 28-34 36 70 40-132 30 62 26-18 46 98 34-70 28 30 52-112 38 84 32-28 48 96 30-58 40 46 36-70 44 82 40-44 30 20 80 36V900Z" />
    <path className="c2" style={{ opacity: 0.6 }} d="M0 900V560c120-70 220-50 320 0s210 20 300-30 210-36 300 30 220 40 420 190l90 150Z" />
    <path className="c3" style={{ opacity: 0.62 }} d="M880 900L1000 660L1110 556l44-64 40 60 30-24 62 40 46-100 34 70 30-16 56 54 60-70 40 40 34-24 70 64 52-96 36 66 48-28 58 56 46-60 56 40 66-34V900Z" />
    {/* A pagoda on the soft side, a fort on the sharp one. */}
    <g className="c2">
      <path d="M430 316h40v230h-40ZM396 394l54-30 54 30ZM404 360l46-28 46 28ZM412 328l38-28 38 28ZM446 262h8v50h-8Z" />
    </g>
    <g className="c3">
      <path d="M1560 476v-90h24v18h20v-18h24v-40h14l10-38 10 38h14v40h24v18h20v-18h24v90Z" />
    </g>
    <path className="lamp" d="M444 372h12v14h-12ZM1642 412h16v18h-16ZM1598 430h12v14h-12ZM1694 430h12v14h-12Z" />
  </>
)

const Mid = () => (
  <>
    {/* The garden side: a long grey wall, round trees behind it. */}
    <path className="c2" d="M0 900V560c40-30 100-30 130 4 20-60 130-70 160-6 40-28 110-16 118 30 50-50 160-30 158 36 60-20 120 0 130 30l140 10 80-40c60-40 140-20 150 30c30 60 120 70 220 130l60 180Z" />
    <path className="c8" style={{ opacity: 0.55 }} d="M70 590c-30-80 90-104 104-24 46-20 66 44 30 60H80ZM610 604c-20-60 70-80 84-22 36-10 50 40 20 52H624Z" />
    <path className="k8" style={{ strokeWidth: 6, opacity: 0.8 }} d={bamboo(780, 640, 170) + bamboo(340, 636, 130)} />
    <path className="k8" style={{ strokeWidth: 5, opacity: 0.8 }} d={leafs(778, 472) + leafs(810, 510) + leafs(752, 548) + leafs(338, 508) + leafs(362, 540)} />
    {/* The three-storied stupa. */}
    <g transform="translate(500 640) scale(1.3) translate(-500 -640)">
      <path className="paper" style={{ opacity: 0.85 }} d="M462 640v-86h76v86ZM472 544v-56h56v56ZM482 478v-38h36v38Z" />
      <path className="c4" d="M438 560q22 4 30-18h64q8 22 30 18l-6 12H444ZM450 496q20 4 26-14h48q6 18 26 14l-6 11h-88ZM462 448q18 2 22-12h32q4 14 22 12l-5 10h-66ZM495 438l5-46 5 46Z" />
      <path className="lamp" d="M490 590h20v30h-20ZM492 506h16v20h-16Z" />
    </g>
    {/* The middle: the river comes down from far off. */}
    <path className="c1" d="M1180 900V640c60 0 90-20 80-44s40-30 60-52l18 2c-22 30-48 36-36 60s10 60 90 66l80 8v220Z" />
    {/* The Asura town, terraced roofs climbing to the right. */}
    <path className="c3" d="M1300 900L1340 700C1360 660 1390 648 1380 650c80-20 140-60 220-46s90-58 180-46 90-54 180-42 90-50 190-38 100-34 180-20l170 12V900Z" />
    {many([[1530, 630, 90], [1650, 590, 110], [1790, 610, 80], [1890, 560, 120], [2040, 590, 90], [2150, 530, 130], [2310, 560, 100], [2430, 500, 110]] as const, ([x, y, w], i) => (
      <g key={x}>
        <path className={i % 2 ? 'c6' : 'paper'} style={{ opacity: i % 2 ? 0.8 : 0.7 }} d={`M${x - w * 0.36} ${y}v-46h${w * 0.72}v46Z`} />
        <path className={i % 2 ? 'c7' : 'c6'} d={`M${x - w / 2 - 12} ${y - 54}l20 8 ${w * 0.22} -28h${w * 0.56 - 16}l${w * 0.22} 28 20-8-14 18h${-w + 14}Z`} />
        <path className="lamp" d={`M${x - 16} ${y - 34}h13v16h-13ZM${x + 6} ${y - 34}h13v16h-13Z`} />
      </g>
    ))}
    <path className="c7" d="M1970 530l8-110h34l8 110ZM1958 424l37-44 37 44ZM2360 470l8-120h34l8 120ZM2348 354l37-48 37 48Z" />
    <path className="lamp" d="M1987 440h16v20h-16ZM2377 372h16v20h-16Z" />
    <path className="k7" style={{ strokeWidth: 4 }} d="M1995 382v-36M2385 308v-36" />
    <path className="c6" d="M1997 346l44 10-12 10 14 10-46-4ZM2387 272l44 10-12 10 14 10-46-4Z" />
    <path className="c2" style={{ opacity: 0.7 }} d="M0 900V668c200-30 420-6 640-24s400 20 640 66l80 190Z" />
  </>
)

/** The bell tower: stone foot, red-brown posts, a roof that keeps the rain off the bronze. */
const BellTower = () => (
  <g transform="translate(142 672) scale(1.16) translate(-142 -672)">
    <path className="c4" d="M32 672v-30h220v30ZM50 642v-24h184v24Z" />
    <path className="k4" style={{ strokeWidth: 3 }} d="M32 657h220M90 643v14M170 658v14" />
    <path className="c7" d="M66 620V448h18v172ZM200 620V448h18v172ZM60 470h164v12H60ZM60 596h164v9H60Z" />
    <path className="c7" style={{ opacity: 0.5 }} d="M84 596l24-34h-24ZM200 596l-24-34h24Z" />
    <Roof x={142} y={448} w={220} h={78} />
    <Roof x={142} y={372} w={112} h={44} />
  </g>
)

/** The ginkgo that was already old when the gates were hung. */
const Ginkgo = () => (
  <g transform="translate(426 654) scale(1.18) translate(-426 -690)">
    <g className="c9" style={{ opacity: 0.85 }}>
      <circle cx="330" cy="352" r="74" /><circle cx="414" cy="304" r="96" /><circle cx="514" cy="346" r="80" /><circle cx="456" cy="398" r="70" /><circle cx="352" cy="420" r="58" /><circle cx="568" cy="410" r="46" />
    </g>
    <path className="c7" d="M376 684c34-12 40-60 36-122-4-50-30-84-76-108l12-16c34 14 56 34 68 60 0-54-8-88-22-122l20-8c22 36 32 74 32 112 14-40 40-62 74-76l10 16c-42 24-62 58-66 104-4 60-2 122 4 180 6 30 22 46 58 54l-48-4-24 10-22-14-20 8Z" />
    <path className="k4" style={{ strokeWidth: 4, opacity: 0.6 }} d="M426 672c10-40 8-100 4-150M452 660c-4-60-6-110 6-160M404 650c14-20 16-46 16-74" />
    {/* A rope round the trunk, hung with folded paper. */}
    <path className="k9" style={{ strokeWidth: 9 }} d="M414 566q22 12 62 0" />
    <path className="c6" d="M424 572h10l2 30-7-6-7 6ZM450 576h10l2 36-7-6-7 6Z" /><path className="paper" d="M437 576h10l1 24-6-5-7 5Z" />
    <g className="c9"><circle cx="286" cy="400" r="34" /><circle cx="386" cy="272" r="40" /><circle cx="478" cy="264" r="46" /><circle cx="556" cy="316" r="36" /></g>
    {many([[300, 330, 20], [370, 300, -30], [430, 240, 40], [500, 290, -10], [545, 362, 30], [340, 390, -45], [448, 350, 10], [398, 372, 60], [508, 400, -35], [580, 424, 15], [290, 438, 40], [412, 452, -20]] as const, ([x, y, a]) => <path key={x} className="paper" style={{ opacity: 0.3 }} transform={`translate(${x} ${y}) rotate(${a}) scale(1.3)`} d={fan} />)}
    <g className="c9" style={{ opacity: 0.55 }}><ellipse cx="420" cy="686" rx="170" ry="14" /><ellipse cx="300" cy="676" rx="66" ry="8" /></g>
    {many([[262, 700, 70], [318, 686, -30], [356, 712, 110], [486, 690, 45], [540, 712, -80], [592, 686, 20], [456, 724, -10], [232, 678, 130]] as const, ([x, y, a]) => <Leaf key={x} x={x} y={y} a={a} />)}
  </g>
)

/** The meditation hall, doors open, two round windows. */
const Hall = () => (
  <g transform="translate(754 672) scale(1.1) translate(-754 -672)">
    <path className="c4" d="M604 672v-22h300v22ZM628 650v-18h252v18Z" />
    <path className="paper" d="M634 632V492h240v140Z" />
    <path className="c2" style={{ opacity: 0.35 }} d="M634 492h240v34H634Z" />
    <path className="c7" d="M634 632V492h16v140ZM858 632V492h16v140ZM706 632V504h96v128Z" />
    <path className="lamp" d="M716 632V514h76v118Z" />
    <path className="c7" d="M716 632V514h20v118ZM772 632V514h20v118Z" />
    <circle className="lamp" cx="678" cy="564" r="24" /><circle className="lamp" cx="830" cy="564" r="24" />
    <path className="k7" style={{ strokeWidth: 5 }} d="M678 540v48M654 564h48M830 540v48M806 564h48M678 540a24 24 0 1 0 .1 0M830 540a24 24 0 1 0 .1 0" />
    <Roof x={754} y={490} w={270} h={94} />
    <path className="c7" d="M724 474h60v34h-60Z" /><text className="han paper" x="754" y="500" fontSize="28">静</text>
    <path className="c8" d="M866 632c-4-24 34-30 36-6l-6 6Z" />
  </g>
)

/** The lotus pond, stones round its edge. */
const Pond = () => (
  <g>
    <ellipse className="c4" cx="1012" cy="660" rx="142" ry="34" />
    <ellipse className="c1" cx="1012" cy="656" rx="128" ry="26" />
    <path className="paper" style={{ opacity: 0.6 }} d="M920 648h46v4h-46ZM1054 668h52v4h-52ZM990 672h24v3h-24Z" />
    <g className="c8"><path d="M930 660a30 9 0 1 0 30-9l-4 9ZM1060 648a28 8 0 1 0 28-8l-4 8ZM1008 672a22 6 0 1 0 22-6l-3 6ZM990 640a18 5 0 1 0 18-5l-2 5Z" /></g>
    <path className="k8" style={{ strokeWidth: 4 }} d="M898 640q-4-34 8-52M1122 642q8-28-2-48M1112 646q14-20 28-22" />
    <path className="c8" d="M882 590q24-22 48 0-24 10-48 0ZM1100 596q20-20 40 0-20 8-40 0Z" />
  </g>
)

/** The temple's own gate: a grey wall with a round opening. */
const MoonGate = () => (
  <g>
    <path className="c4" d="M1146 672V478h140v194Z" />
    <path className="paper" style={{ opacity: 0.8 }} d="M1156 660V488h120v172Z" />
    <path className="c2" d="M1216 520a54 54 0 0 1 38 92v48h-76v-48a54 54 0 0 1 38-92Z" />
    <path className="c8" style={{ opacity: 0.7 }} d="M1180 640c10-30 30-30 36-8 10-24 34-10 38 8v20h-76Z" />
    <path className="k7" style={{ strokeWidth: 9 }} d="M1216 520a54 54 0 0 1 38 92v48M1216 520a54 54 0 0 0-38 92v48" />
    <Roof x={1216} y={478} w={132} h={42} c="c4" />
  </g>
)

/** The bridge between the two: stone below, red-brown rails above, a river that keeps going. */
const Bridge = () => (
  <g>
    <path className="c1" d="M1270 672c0-40 30-62 80-66h240c50 4 80 26 80 66Z" />
    <path className="paper" style={{ opacity: 0.55 }} d="M1304 644h60v4h-60ZM1560 660h72v4h-72ZM1420 668h50v3h-50Z" />
    <path className="c4" d="M1256 660C1300 536 1380 512 1470 512s170 24 214 148h-52c-26-64-84-92-162-92s-136 28-162 92Z" />
    <path className="k7" style={{ strokeWidth: 3, opacity: 0.45 }} d="M1326 608l-24-30M1376 574l-12-42M1470 566v-52M1564 574l12-42M1614 608l24-30" />
    <path className="k6" style={{ strokeWidth: 10 }} d="M1246 612C1298 492 1376 466 1470 466s172 26 224 146" />
    <path className="k6" style={{ strokeWidth: 8 }} d="M1262 646v-66M1308 570v-54M1370 540v-58M1470 526v-60M1570 540v-58M1632 570v-54M1678 646v-66" />
    <g className="c9"><circle cx="1262" cy="576" r="9" /><circle cx="1470" cy="460" r="10" /><circle cx="1678" cy="576" r="9" /></g>
  </g>
)

/** The tea stall on the near bank: one awning, one table, stools for whoever is tired, from either side. */
const TeaStall = () => (
  <g>
    <path className="c7" d="M1376 672V548h10v124ZM1562 672V548h10v124Z" />
    <path className="c9" d="M1352 556l26-42h192l26 42Z" />
    <path className="paper" d="M1406 514l-12 42h36l4-42ZM1474 514v42h36l-4-42ZM1546 514l12 42h30l-22-36Z" />
    <path className="c9" d="M1352 556q18 24 36 0q18 24 36 0q18 24 36 0q18 24 36 0q18 24 36 0q18 24 36 0q14 20 28 0Z" />
    <path className="c6" d="M1402 672v-44h144v44h-12v-32h-120v32Z" />
    <path className="c7" d="M1394 618h160v14h-160Z" />
    <path className="c4" d="M1476 618c0-30 40-30 40 0Z" /><path className="k4" style={{ strokeWidth: 5 }} d="M1482 592q14-14 28 0M1516 606l16-10" />
    <path className="paper" d="M1418 618v-16h20v16ZM1446 618v-12h16v12ZM1530 618v-12h14v12Z" />
    <path className="c7" d="M1330 672v-24h40v24h-7v-15h-26v15ZM1580 672v-24h40v24h-7v-15h-26v15Z" />
  </g>
)

/** The loud gate: iron studs, teeth along the lintel, two horns on top. */
const SpikeGate = () => (
  <g transform="translate(1868 672) scale(1.18) translate(-1868 -672)">
    <path className="c4" d="M1730 672v-26h276v26Z" />
    <path className="c6" d="M1744 646V452h66v194ZM1926 646V452h66v194Z" />
    <path className="c7" d="M1810 646V496q58-52 116 0v150Z" />
    <path className="c3" d="M1820 646V500q48-40 96 0v146Z" />
    <path className="k7" style={{ strokeWidth: 5 }} d="M1868 470v176" />
    <g className="c9">{many([520, 556, 592, 628], (y) => [1836, 1852, 1884, 1900].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" />))}</g>
    <path className="c7" d="M1728 456h280v-30h-280Z" />
    <path className="paper" d="M1752 456l10 22 10-22ZM1794 456l10 22 10-22ZM1836 456l10 22 10-22ZM1878 456l10 22 10-22ZM1920 456l10 22 10-22ZM1962 456l10 22 10-22Z" />
    <Spiky x={1868} y={418} w={270} h={54} />
    <path className="c9" d="M1754 358q-34-30-14-68 0 34 36 48ZM1982 358q34-30 14-68 0 34-36 48Z" />
    <circle className="c9" cx="1868" cy="400" r="24" />
    <path className="k7" style={{ strokeWidth: 5 }} d="M1856 394l8 5M1880 394l-8 5M1858 412q10-8 20 0" />
    <path className="k9" style={{ strokeWidth: 4 }} d="M1764 500v120M1790 500v120M1946 500v120M1972 500v120" />
  </g>
)

/** A drum frame and a row of little drums waiting their turn. */
const Drums = () => (
  <g>
    <path className="k7" style={{ strokeWidth: 12 }} d="M2030 672l14-150M2168 672l-14-150M2028 524h142" />
    <Spiky x={2099} y={506} w={140} h={26} c="c6" />
    <path className="c6" d="M2150 668v-46h44v46Z" /><ellipse className="paper" cx="2172" cy="622" rx="22" ry="7" />
    <path className="k7" style={{ strokeWidth: 3 }} d="M2150 640l22 18 22-18" />
  </g>
)

/** The river of fire: a stone trough of low flames, a grill across it, and corn. It burns nobody. */
const FireRiver = () => (
  <g>
    <path className="c7" d="M2212 672c-6-22 16-32 40-30h240c26-2 40 14 32 30Z" />
    <path className="c6" d="M2224 664q20-30 36-10q14-36 34-6q18-28 34 0q16-40 40-4q14-28 34 0q18-30 34 0q22-26 40 4q14-18 36 16Z" />
    <path className="c9" d="M2244 666q16-22 28-4q18-30 34 0q16-24 30 0q20-28 38 0q14-22 30 0q18-20 34 0q10-12 20 8Z" />
    <path className="k4" style={{ strokeWidth: 8 }} d="M2222 672v-58M2510 672v-58M2214 616h306" />
    <path className="c4" d="M2196 676q20-14 40 0ZM2500 676q22-16 46 0Z" />
  </g>
)

/** The training yard: a rack of harmless sticks, straw bales, a target that has been missed a lot. */
const Yard = () => (
  <g>
    <path className="k7" style={{ strokeWidth: 9 }} d="M2524 672v-96M2580 672v-96M2516 596h72M2516 640h72" />
    <path className="k9" style={{ strokeWidth: 6 }} d="M2532 664l8-118M2550 664V538M2570 664l-8-126" />
    <circle className="paper" cx="2742" cy="552" r="44" /><circle className="c6" cx="2742" cy="552" r="30" /><circle className="paper" cx="2742" cy="552" r="16" /><circle className="c6" cx="2742" cy="552" r="6" />
    <path className="k7" style={{ strokeWidth: 7 }} d="M2742 596v30M2720 672l22-46 22 46" />
    <path className="c9" d="M2620 672v-30q28-10 56 0v30Z" /><path className="k7" style={{ strokeWidth: 3 }} d="M2638 636v34M2658 636v34" />
    <path className="k9" style={{ strokeWidth: 4 }} d="M2760 540l34-24M2734 530l8-40" />
  </g>
)

/** The Asura watch tower: three red floors, somebody always at a window. */
const Tower = () => (
  <g transform="translate(2900 672) scale(1.18) translate(-2900 -672)">
    <path className="c4" d="M2800 672v-22h200v22Z" />
    <path className="c6" d="M2830 650V524h150v126ZM2846 520V420h118v100Z" />
    <path className="c3" d="M2830 560h150v12h-150Z" />
    <path className="c7" d="M2878 650v-66q28-24 56 0v66Z" />
    <path className="lamp" d="M2852 474q18-22 36 0v24h-36ZM2922 474q18-22 36 0v24h-36ZM2846 596h22v26h-22ZM2946 596h22v26h-22Z" />
    <path className="k7" style={{ strokeWidth: 4 }} d="M2870 462v36M2940 462v36" />
    <Spiky x={2905} y={522} w={180} h={28} />
    <Spiky x={2905} y={418} w={150} h={50} />
  </g>
)

const Ground = () => (
  <>
    <path className="c5" d="M0 900V668q300-10 620 0t600-4 500 6 660-4 620 2V900Z" />
    {/* The ground warms towards the Asura side. */}
    <path className="c6" style={{ opacity: 0.16 }} d="M1600 900C1710 830 1630 740 1724 672q300-12 636-4t640-2V900Z" />
    {/* Sand raked round three stones, and nobody may walk on it (they all do). */}
    <path className="k4" style={{ strokeWidth: 3.5, opacity: 0.55 }} d={rake(664, 724, 4) + rake(958, 756, 3) + rake(120, 744, 3)} />
    <Rock x={664} y={718} s={0.66} /><Rock x={958} y={750} s={0.5} /><Rock x={126} y={738} s={0.42} />
    <path className="k4" style={{ strokeWidth: 3.5, opacity: 0.4 }} d="M0 812q180-14 340 0t360 0M760 830q160-12 300 0" />
    {/* Flagstones up to the bridge, then red clay. */}
    <g className="c4" style={{ opacity: 0.45 }}>
      <path d="M1180 700h60l8 20h-72ZM1252 736h70l10 22h-84ZM1350 704h64l4 18h-66ZM1520 712h70l10 20h-78ZM1608 748h72l12 22h-82ZM1688 704h58l8 18h-64Z" />
    </g>
    <path className="k7" style={{ strokeWidth: 3, opacity: 0.25 }} d="M2060 760l40 8 20-10M2440 790l50-6M2780 744l30 10 24-6M1900 806l60 4" />

    <BellTower />
    <Ginkgo />
    <Hall />
    <Pond />
    <StoneLamp x={916} y={672} />
    <MoonGate />
    <Bridge />
    <TeaStall />
    <StoneLamp x={1704} y={672} />
    <SpikeGate />
    <Drums />
    <FireRiver />
    <Yard />
    <Tower />
  </>
)

const reeds = (x: number, y: number) => `M${x} ${y}q-4-50-24-76q24 18 30 46q0-54 14-96q8 46 2 94q12-40 40-56q-26 36-26 90Z`

const Front = () => (
  <>
    <g className="c8">
      <path d={reeds(40, 910) + reeds(96, 920) + reeds(430, 930) + reeds(1150, 915) + reeds(1210, 930) + reeds(1780, 930)} />
      <path d="M520 900q30-44 90-40t80 40ZM850 900a90 26 0 0 1 180 0Z" />
    </g>
    {/* Two tall bamboos frame the start. */}
    <path className="k8" style={{ strokeWidth: 12 }} d="M-6 900q20-200 4-420M46 900q-6-160 10-290" />
    <path className="k8" style={{ strokeWidth: 9 }} d={leafs(0, 484) + leafs(56, 612) + leafs(8, 590)} />
    <g className="c4">
      <path d="M180 900c0-50 40-70 86-62s62 34 60 62ZM296 900c4-28 30-40 54-34s30 20 28 34ZM1310 900c0-34 30-52 70-48s54 26 54 48Z" />
    </g>
    <g className="c9">
      <path d="M560 900q50-40 130-36t110 36ZM640 866l14-12 10 14-12 8Z" />
      <Leaf x={728} y={868} a={50} s={1.6} /><Leaf x={590} y={882} a={-40} s={1.5} /><Leaf x={770} y={892} a={10} s={1.4} />
    </g>
    {/* Where the sides meet, a low fence half one kind, half the other. */}
    <path className="k7" style={{ strokeWidth: 9 }} d="M1520 900v-80M1590 900v-92M1660 900v-84M1500 846q90-14 190-2" />
    <g className="c7">
      <path d="M1830 900l16-96 16 96ZM1874 900l18-126 18 126ZM1922 900l16-90 16 90ZM2560 900l16-90 16 90ZM2606 900l18-118 18 118Z" />
    </g>
    <g className="c6">
      <path d="M2120 900c-4-40 34-66 76-58s50 36 46 58ZM2230 900c8-24 30-34 50-28s28 16 26 28ZM2860 900q-6-48 50-60t92 14 46 46Z" />
    </g>
    <g className="c3">
      <path d={reeds(2040, 930) + reeds(2420, 915) + reeds(2470, 935) + reeds(3060, 920)} />
      <path d="M2720 900q20-40 70-36t62 36Z" />
    </g>
    <path className="k7" style={{ strokeWidth: 12 }} d="M3352 900V660" />
    <path className="c6" d="M3348 664h-92l18 40-22 38h96Z" /><circle className="c9" cx="3352" cy="654" r="13" /><circle className="c9" cx="3298" cy="703" r="16" />
    <path className="c4" d="M3120 900c0-40 40-58 82-50s52 30 50 50Z" />
  </>
)

// ---------- what moves, and what teaches ----------

const Bell = () => (
  <g>
    <path className="k7" style={{ strokeWidth: 6 }} d="M46 0v20" />
    <path className="c9" d="M20 92c2-44 4-72 26-72s24 28 26 72q8 4 8 12H12q0-8 8-12Z" />
    <path className="k7" style={{ strokeWidth: 3, opacity: 0.6 }} d="M22 78h48M24 48h44M46 48v30" />
    <path className="paper" style={{ opacity: 0.45 }} d="M30 40q4-12 12-14-8 14-8 44-6-8-4-30Z" />
    <circle className="c7" cx="46" cy="106" r="5" />
  </g>
)

/** The low bough that the wind gets hold of. */
const Bough = () => (
  <g>
    <path className="k7" style={{ strokeWidth: 10 }} d="M0 150q50-10 100-60t100-58" />
    <g className="c9">
      <circle cx="140" cy="62" r="38" /><circle cx="188" cy="44" r="34" /><circle cx="206" cy="84" r="30" /><circle cx="104" cy="92" r="28" /><circle cx="162" cy="96" r="28" />
    </g>
    {many([[130, 62, 30], [172, 30, -20], [198, 70, 50], [156, 98, -40], [108, 90, 10]] as const, ([x, y, a]) => <path key={x} className="paper" style={{ opacity: 0.35 }} transform={`translate(${x} ${y}) rotate(${a}) scale(1.2)`} d={fan} />)}
    <g className="c9"><path transform="translate(214 128) rotate(20)" d={fan} /><path transform="translate(120 140) rotate(-30)" d={fan} /></g>
  </g>
)

const Drifting = () => (
  <g className="c9">
    <path transform="translate(14 22) rotate(30)" d={fan} /><path transform="translate(46 40) rotate(-50)" d={fan} /><path transform="translate(24 62) rotate(80) scale(.8)" d={fan} />
  </g>
)

const Pile = () => (
  <g>
    <path className="c9" d="M2 60q14-30 40-34q14-20 32-4q28 2 34 38Z" />
    <Leaf x={30} y={40} a={-40} s={1.3} /><Leaf x={66} y={26} a={20} s={1.3} /><Leaf x={88} y={46} a={60} s={1.3} />
    <path className="k7" style={{ strokeWidth: 2.5, opacity: 0.5 }} d="M32 42l6 8M64 28l-2 10M86 48l-10 4M50 48l8 6" />
  </g>
)

/** A paper lantern on its cord, 44 x 70. */
const Hanging = ({ c }: { c: string }) => (
  <g>
    <path className="k7" style={{ strokeWidth: 3 }} d="M22 0v18M22 56v12" />
    <ellipse className="lamp" cx="22" cy="37" rx="18" ry="20" />
    <path className={c.replace('c', 'k')} style={{ strokeWidth: 4 }} d="M22 18c-12 8-12 30 0 38M22 18c12 8 12 30 0 38M8 26h28M8 49h28" />
    <path className={c} d="M12 16h20v7H12ZM14 54h16v6H14Z" />
  </g>
)

const Chime = () => (
  <g>
    <path className="c4" d="M6 24q14-30 28 0Z" />
    <path className="k7" style={{ strokeWidth: 2.5 }} d="M20 0v8M20 24v34" />
    <path className="k4" style={{ strokeWidth: 4 }} d="M11 26v24M29 26v30" />
    <path className="paper" d="M12 58h16v32H12Z" /><path className="k6" style={{ strokeWidth: 2.5 }} d="M20 64v20" />
  </g>
)

const Lotus = ({ s = 1 }: { s?: number }) => (
  <g transform={`scale(${s})`}>
    <path className="c3" d="M40 52C24 50 6 40 2 24c16-2 30 8 34 16ZM40 52c16-2 34-12 38-28-16-2-30 8-34 16Z" />
    <path className="paper" d="M40 52C22 46 16 30 20 14c14 4 22 18 20 38ZM40 52c18-6 24-22 20-38-14 4-22 18-20 38Z" />
    <path className="c3" d="M40 52C28 38 28 18 40 2c12 16 12 36 0 50Z" />
    <circle className="c9" cx="40" cy="50" r="6" />
    <path className="c8" d="M6 58q34-12 68 0q-34 8-68 0Z" />
  </g>
)

const Koi = () => (
  <g>
    <path className="c6" d="M14 34c10-18 34-22 46-8l10-10-2 34-10-10c-14 14-36 12-44-6Z" />
    <path className="paper" d="M26 24q12-8 22-2-6 8-20 6ZM34 44q10-6 16 0-6 6-16 0Z" />
    <circle className="c7" cx="24" cy="32" r="3.5" />
    <path className="k4" style={{ strokeWidth: 3 }} d="M6 56q10-6 20 0t20 0 20 0" />
  </g>
)

const Glow = () => (
  <g>
    <circle className="lamp" cx="35" cy="35" r="34" style={{ opacity: 0.28 }} />
    <circle className="lamp" cx="35" cy="35" r="18" style={{ opacity: 0.45 }} />
  </g>
)

const TeaSign = () => (
  <g>
    <path className="k7" style={{ strokeWidth: 5 }} d="M4 4h52M30 4v10" />
    <path className="c6" d="M8 14h44v66l-11-8-11 8-11-8-11 8Z" />
    <circle className="paper" cx="30" cy="42" r="18" />
    <text className="han c7" x="30" y="52" fontSize="28">茶</text>
  </g>
)

const Steam = () => (
  <g className="paper" style={{ opacity: 0.8 }}>
    <circle cx="24" cy="56" r="9" /><circle cx="34" cy="38" r="12" /><circle cx="22" cy="18" r="10" />
  </g>
)

/** Lanterns strung under the arch of the bridge, 360 x 100. */
const Festoon = () => (
  <g>
    <path className="k7" style={{ strokeWidth: 3 }} d="M4 70Q180-40 356 70" />
    {([[54, 46], [110, 24], [180, 16], [250, 24], [306, 46]] as const).map(([x, y], i) => (
      <g key={x}>
        <path className="k7" style={{ strokeWidth: 2.5 }} d={`M${x} ${y}v8`} />
        <ellipse className="lamp" cx={x} cy={y + 22} rx="13" ry="15" />
        <path className={i % 2 ? 'c9' : 'c6'} d={`M${x - 10} ${y + 6}h20v6h-20ZM${x - 8} ${y + 33}h16v5h-16ZM${x - 2} ${y + 38}h4v12h-4Z`} />
      </g>
    ))}
  </g>
)

const Boat = () => (
  <g>
    <path className="c7" d="M2 36q48 14 96 0l-14 22H18Z" />
    <path className="k9" style={{ strokeWidth: 4 }} d="M50 36V6" />
    <path className="paper" d="M52 6q28 8 30 26H52Z" />
    <path className="c6" d="M50 4l-20 6 20 8Z" />
    <path className="k4" style={{ strokeWidth: 3 }} d="M0 60q12-6 24 0t24 0 24 0 24 0" />
  </g>
)

/** The knocker on the loud gate: a round iron face that looks fierce and is only hungry. */
const Knocker = () => (
  <g>
    <circle className="c9" cx="48" cy="42" r="34" />
    <path className="c9" d="M20 24L12 2l26 12ZM76 24L84 2 58 14Z" />
    <path className="k7" style={{ strokeWidth: 5 }} d="M28 30l14 8M68 30l-14 8" />
    <circle className="c7" cx="36" cy="44" r="4.5" /><circle className="c7" cx="60" cy="44" r="4.5" />
    <path className="c7" d="M32 56h32q-4 14-16 14t-16-14Z" />
    <path className="paper" d="M36 56l4 8 4-8ZM52 56l4 8 4-8Z" />
    <path className="k4" style={{ strokeWidth: 7 }} d="M26 62q-4 44 22 44t22-44" />
  </g>
)

const Drum = () => (
  <g>
    <circle className="c6" cx="60" cy="60" r="58" />
    <circle className="c9" cx="60" cy="60" r="47" />
    <circle className="paper" cx="60" cy="60" r="39" />
    <path className="k6" style={{ strokeWidth: 8 }} d="M60 40a20 20 0 1 1-18 28a12 12 0 1 1 22 0" />
    <g className="c7">{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={60 + 52.5 * Math.cos(i * 0.628)} cy={60 + 52.5 * Math.sin(i * 0.628)} r="3.5" />)}</g>
  </g>
)

/** A torch: iron basket on a post, the flame swaying. 44 x 120. */
const Torch = () => (
  <g>
    <path className="c7" d="M18 62h8v58h-8ZM6 54h32l-6 16H12Z" />
    <path className="c6" d="M22 2c8 14 18 22 18 36a18 18 0 0 1-36 0c0-8 4-14 8-18 0 8 3 10 6 10 2-10 0-18 4-28Z" />
    <path className="c9" d="M22 24c4 8 10 12 10 20a10 10 0 0 1-20 0c0-6 6-10 10-20Z" />
  </g>
)

const Flames = () => (
  <g>
    <path className="c6" d="M4 70q4-26 18-34 0 14 8 18 0-30 18-50 0 26 14 36 6-12 4-22 22 20 20 52Z" />
    <path className="c9" d="M24 70q0-18 14-28 0 12 8 14 4-16 14-22-2 18 8 24 4-4 4-10 10 12 6 22Z" />
  </g>
)

/** Corn on sticks, turning brown in peace. */
const Corn = () => (
  <g>
    {[14, 40, 66].map((x, i) => (
      <g key={x} transform={`rotate(${(i - 1) * 8} ${x} 40)`}>
        <path className="k7" style={{ strokeWidth: 4 }} d={`M${x} 58V44`} />
        <path className="c9" d={`M${x} 4c10 4 12 30 8 42q-8 6-16 0c-4-12-2-38 8-42Z`} />
        <path className="k7" style={{ strokeWidth: 1.8, opacity: 0.55 }} d={`M${x - 7} 18h14M${x - 8} 28h16M${x - 7} 38h14M${x} 8v38`} />
      </g>
    ))}
  </g>
)

const Smoke = () => (
  <g className="paper" style={{ opacity: 0.6 }}>
    <circle cx="34" cy="74" r="13" /><circle cx="48" cy="50" r="18" /><circle cx="34" cy="24" r="16" />
  </g>
)

/** A straw man who has been hit kindly many times. 90 x 130. */
const Dummy = ({ face }: { face: boolean }) => (
  <g>
    <path className="c7" d="M40 92h10v38H40ZM28 126h34v4H28Z" />
    <path className="k7" style={{ strokeWidth: 8 }} d="M10 58h70" />
    <path className="k9" style={{ strokeWidth: 4 }} d="M10 58L0 46M10 58H-2M10 58L1 70M80 58l10-12M80 58h12M80 58l9 12M30 92l-8 16M40 94l-3 17M50 94l3 17M60 92l8 16" />
    <path className="c9" d="M30 44h30l8 50H22Z" />
    <path className="k7" style={{ strokeWidth: 2, opacity: 0.45 }} d="M34 52l-4 40M45 52v42M56 52l4 40" />
    <path className="k7" style={{ strokeWidth: 6 }} d="M27 74h36" />
    <path className="paper" d="M45 2c16 0 24 10 24 24S58 46 45 46 21 40 21 26 29 2 45 2Z" />
    <path className="c6" d="M22 18q23-9 46 0l-2 7q-21-8-42 0Z" />
    <path className="k9" style={{ strokeWidth: 4 }} d="M36 4l-4-10M45 2v-10M54 4l5-9M32 46l-6 6M58 46l6 6" />
    <path className="k7" style={{ strokeWidth: 2.6 }} d={face ? 'M33 28l7 6M40 28l-7 6M50 28l7 6M57 28l-7 6M38 40h14' : 'M32 32q4-6 9 0M49 32q4-6 9 0M38 38q7 6 14 0'} />
  </g>
)

/** A war banner on a pole, 70 x 180, hung from the top. */
const Banner = ({ c }: { c: string }) => (
  <g>
    <path className="k7" style={{ strokeWidth: 7 }} d="M6 6v174M6 10h56" />
    <path className={c} d="M10 10h50v96l-13-14-12 16-12-16-13 14Z" />
    <circle className="c9" cx="35" cy="48" r="16" />
    <path className="k7" style={{ strokeWidth: 4 }} d="M26 44l7 4M44 44l-7 4M28 57q7-6 14 0" />
    <circle className="c9" cx="6" cy="4" r="6" />
  </g>
)

const Birds = () => (
  <path className="k7" style={{ strokeWidth: 4, opacity: 0.6 }} d="M4 22q12-14 20 0q8-14 20 0M58 40q9-11 15 0q6-11 15 0M40 8q6-8 11 0q5-8 11 0" />
)

/** A paper lantern let go of from the pond, 46 x 60. */
const SkyLamp = () => (
  <g>
    <path className="c6" d="M8 6q15-10 30 0l-5 38H13Z" />
    <path className="lamp" d="M14 10q9-6 18 0l-3 30H17Z" />
    <path className="c7" d="M12 44h22v5H12Z" /><circle className="c9" cx="23" cy="54" r="4" />
  </g>
)

/** A kite with a face that means to look fierce, 120 x 190. */
const Kite = () => (
  <g>
    <path className="c6" d="M60 2l52 50-52 66L8 52Z" />
    <path className="c9" d="M60 2v116L8 52Z" />
    <path className="k7" style={{ strokeWidth: 4 }} d="M34 44l18 9M86 44l-18 9M46 80q14-12 28 0" />
    <path className="k7" style={{ strokeWidth: 2.5 }} d="M60 118c-18 24 20 30-4 68" />
    <path className="c3" d="M52 138l-16-6v16ZM62 160l18-8v18ZM54 180l-16-5 2 14Z" />
  </g>
)

const THINGS: readonly Thing[] = [
  { x: 89, y: 572, w: 107, h: 132, move: 'flap', word: '钟', Draw: Bell },
  { x: 433, y: 426, w: 276, h: 192, move: 'sway', Draw: Bough },
  { x: 233, y: 529, w: 82, h: 99, move: 'bob', Draw: Drifting },
  { x: 617, y: 479, w: 82, h: 99, move: 'bob', Draw: Drifting },
  { x: 300, y: 678, w: 110, h: 62, word: '叶子', Draw: Pile },
  { x: 607, y: 544, w: 48, h: 77, move: 'sway', Draw: () => <Hanging c="c6" /> },
  { x: 855, y: 544, w: 48, h: 77, move: 'sway', Draw: () => <Hanging c="c6" /> },
  { x: 882, y: 549, w: 44, h: 99, move: 'sway', Draw: Chime },
  { x: 884, y: 664, w: 80, h: 66, move: 'bob', word: '花', Draw: () => <Lotus /> },
  { x: 1074, y: 674, w: 60, h: 50, move: 'bob', Draw: () => <Lotus s={0.75} /> },
  { x: 972, y: 672, w: 74, h: 62, move: 'hop', word: '鱼', Draw: Koi },
  { x: 881, y: 626, w: 70, h: 70, move: 'glow', Draw: Glow },
  { x: 1669, y: 626, w: 70, h: 70, move: 'glow', Draw: Glow },
  { x: 1296, y: 548, w: 360, h: 100, move: 'sway', word: '灯', Draw: Festoon },
  { x: 1344, y: 640, w: 60, h: 84, move: 'flap', word: '茶', Draw: TeaSign },
  { x: 1500, y: 592, w: 50, h: 70, move: 'puff', Draw: Steam },
  { x: 1590, y: 668, w: 100, h: 66, move: 'bob', word: '船', Draw: Boat },
  { x: 1776, y: 613, w: 113, h: 132, word: '门', Draw: Knocker },
  { x: 1688, y: 668, w: 44, h: 120, move: 'sway', Draw: Torch },
  { x: 2006, y: 668, w: 44, h: 120, move: 'sway', Draw: Torch },
  { x: 2040, y: 656, w: 120, h: 120, move: 'hop', word: '鼓', Draw: Drum },
  { x: 2244, y: 660, w: 90, h: 70, move: 'bob', word: '火', Draw: Flames },
  { x: 2408, y: 662, w: 90, h: 70, move: 'bob', Draw: Flames },
  { x: 2324, y: 626, w: 80, h: 62, move: 'bob', word: '玉米', Draw: Corn },
  { x: 2330, y: 560, w: 80, h: 90, move: 'puff', Draw: Smoke },
  { x: 2596, y: 676, w: 90, h: 130, move: 'sway', Draw: () => <Dummy face /> },
  { x: 2672, y: 668, w: 76, h: 110, move: 'sway', Draw: () => <Dummy face={false} /> },
  { x: 2792, y: 660, w: 70, h: 180, move: 'flap', Draw: () => <Banner c="c6" /> },
  { x: 2962, y: 668, w: 44, h: 120, move: 'sway', Draw: Torch },
  { x: 2984, y: 440, w: 70, h: 180, move: 'flap', Draw: () => <Banner c="c3" /> },
  { x: 640, y: 320, w: 46, h: 60, on: 'mid', move: 'bob', Draw: SkyLamp },
  { x: 1000, y: 260, w: 34, h: 44, on: 'mid', move: 'bob', Draw: () => <g transform="scale(.74)"><SkyLamp /></g> },
  { x: 1840, y: 320, w: 120, h: 190, on: 'mid', move: 'bob', Draw: Kite },
  { x: 900, y: 300, w: 100, h: 50, on: 'mid', move: 'drift', Draw: Birds },
]

export const SCENE: Scene = {
  Far,
  Mid,
  Ground,
  Front,
  things: THINGS,
  floor: [[0, 676], [240, 680], [600, 674], [900, 690], [1150, 690], [1250, 678], [1700, 680], [2000, 684], [2500, 688], [2760, 680], [3000, 678]],
  spots: [
    { x: 246, y: 637, scale: 0.82 },
    { x: 142, y: 278, as: 'sit', scale: 0.8 },
    { x: 1216, y: 434, as: 'sit', scale: 0.74 },
    { x: 798, y: 368, as: 'sit', scale: 0.8 },
    { x: 754, y: 628, as: 'sit', scale: 0.86 },
    { x: 1100, y: 660, as: 'float', scale: 0.74 },
    { x: 1420, y: 468, as: 'sit', scale: 0.76 },
    { x: 1470, y: 620, as: 'peek', scale: 0.84 },
    { x: 1636, y: 652, as: 'sit', scale: 0.8 },
    { x: 1788, y: 382, as: 'sit', scale: 0.8 },
    { x: 2172, y: 620, as: 'sit', scale: 0.74 },
    { x: 2552, y: 598, as: 'sit', scale: 0.78 },
    { x: 2906, y: 346, as: 'sit', scale: 0.76 },
  ],
  weather: { leaves: 3, fog: 2, storm: 1.2, drizzle: 1, fireflies: 1.6, cloudy: 0.6 },
  thumb: 920,
}
