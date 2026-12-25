// Realm 1, Nhà: the yard of an old country house seen from the side. Left to right: brick gate under areca palms, the
// tiled house, the open kitchen, the well, the loofah trellis, the washing line, the old tree with its swing, the straw
// stack, the pond with its little bridge. Behind: bamboo hedges and rice fields.
import type { ReactNode } from 'react'
import type { Scene, Thing } from '../types'
import './r1.css'

const many = <T,>(xs: readonly T[], f: (x: T, i: number) => ReactNode) => xs.map(f)
const line = (c: string, w: number, d: string, o?: number) => <path className={c} fill="none" d={d} style={{ strokeWidth: w, opacity: o }} />

// ---------- pieces used more than once ----------

/** A leaf from its stem at (x, y), l long, turned a degrees. */
const leaf = (x: number, y: number, l: number, a: number) => {
  const r = (a * Math.PI) / 180, dx = Math.cos(r) * l, dy = Math.sin(r) * l
  return `M${x} ${y}q${(dx / 2 - dy / 3).toFixed(1)} ${(dy / 2 + dx / 3).toFixed(1)} ${dx.toFixed(1)} ${dy.toFixed(1)}q${(-dx / 2 + dy / 3).toFixed(1)} ${(-dy / 2 - dx / 3).toFixed(1)} ${(-dx).toFixed(1)} ${(-dy).toFixed(1)}Z`
}

/** A clump of bamboo, feet at (x, y): bowed canes and narrow leaves. */
function Bamboo({ x, y, h, c, k }: { x: number; y: number; h: number; c: string; k: string }) {
  const canes = [[-44, -70, 0.86], [-16, -28, 1], [8, 30, 0.93], [34, 80, 0.74]] as const
  return (
    <g>
      {many(canes, ([d, bend, s]) => <path key={d} className={k} fill="none" style={{ strokeWidth: 7 }} d={`M${x + d} ${y}q${d / 4} ${-h * s * 0.7} ${bend} ${-h * s}`} />)}
      <path className={c} d={canes.map(([d, bend, s]) => [[0, 30, 46], [0, 150, 46], [6, 80, 38], [12, 195, 34], [30, 20, 40], [34, 165, 44], [62, 110, 34]].map(([down, a, l]) => leaf(Math.round(x + d + bend * (1 - down / 140)), Math.round(y - h * s + down), l, a)).join('')).join('')} />
    </g>
  )
}

/** Grass, roots at (x, y). */
const tuft = (x: number, y: number, s: number) => `M${x} ${y}q${-3 * s} ${-22 * s} ${-18 * s} ${-32 * s}q${18 * s} ${5 * s} ${23 * s} ${21 * s}q${-2 * s} ${-24 * s} ${8 * s} ${-44 * s}q${6 * s} ${22 * s} ${1 * s} ${42 * s}q${8 * s} ${-18 * s} ${23 * s} ${-23 * s}q${-13 * s} ${16 * s} ${-13 * s} ${36 * s}Z`

/** A tiled roof between x0 and x1: ridge at `top`, eave at `eave`, ends curled up. */
function Roof({ x0, x1, top, eave, inset = 56 }: { x0: number; x1: number; top: number; eave: number; inset?: number }) {
  const n = Math.round((x1 - x0) / 34)
  const step = (x1 - x0) / n
  return (
    <g>
      <path className="c6" d={`M${x0 + inset} ${top}H${x1 - inset}Q${x1 - inset * 0.55} ${eave - 26} ${x1 + 16} ${eave - 14}Q${x1 + 6} ${eave + 6} ${x1 - 14} ${eave}H${x0 + 14}Q${x0 - 6} ${eave + 6} ${x0 - 16} ${eave - 14}Q${x0 + inset * 0.55} ${eave - 26} ${x0 + inset} ${top}Z`} />
      {line('k7', 4, Array.from({ length: n - 2 }, (_, i) => {
        const at = x0 + step * (i + 1.5), k = (at - (x0 + x1) / 2) / ((x1 - x0) / 2)
        return `M${(at - k * inset).toFixed(0)} ${top + 8}Q${(at - k * inset * 0.4).toFixed(0)} ${(top + eave) / 2} ${at.toFixed(0)} ${eave - 12}`
      }).join(''), 0.34)}
      <path className="c6" d={Array.from({ length: n }, (_, i) => `M${(x0 + i * step).toFixed(1)} ${eave - 4}h${step.toFixed(1)}a${(step / 2).toFixed(1)} 12 0 0 1 ${(-step).toFixed(1)} 0Z`).join('')} />
      {line('k7', 3, `M${x0 + 4} ${eave - 5}H${x1 - 4}`, 0.5)}
      {line('k7', 15, `M${x0 + inset - 12} ${top}H${x1 - inset + 12}`)}
      {line('k7', 9, `M${x0 + inset - 8} ${top}q-22 0 -22 -22M${x1 - inset + 8} ${top}q22 0 22 -22`)}
    </g>
  )
}

/** Courses of brick showing through, w x h from (x, y). */
const bricks = (x: number, y: number, w: number, rows: number) =>
  Array.from({ length: rows }, (_, i) => `M${x} ${y + i * 22}h${w}` + Array.from({ length: Math.floor(w / 36) }, (_, j) => `M${x + 18 + j * 36 + (i % 2) * 14} ${y + i * 22}v${-22}`).slice(0, i ? undefined : 0).join('')).join('')

/** A lime-washed yard wall with a tiled coping and a window of green bricks. */
function Wall({ x, w, holes = [] }: { x: number; w: number; holes?: readonly number[] }) {
  return (
    <g>
      <path className="c4" d={`M${x} 612h${w}v92h${-w}Z`} />
      <path className="c6" d={`M${x - 8} 614v-12q0-8 8-8h${w}q8 0 8 8v12Z`} />
      {line('k7', 3, `M${x} 614h${w}`, 0.45)}
      <path className="c8" style={{ opacity: 0.45 }} d={`M${x + 14} 704q4-20 26-14 16-12 28 4 22-2 22 10ZM${x + w - 70} 704q10-16 28-8 22-8 30 8Z`} />
      {many(holes, (hx) => (
        <g key={hx}>
          <rect className="c8" x={hx} y="630" width="58" height="42" rx="8" />
          {line('k4', 6, `M${hx + 15} 630v42M${hx + 29} 630v42M${hx + 43} 630v42M${hx} 651h58`)}
        </g>
      ))}
    </g>
  )
}

// ---------- the four layers ----------

const Far = () => (
  <>
    <path className="c2" style={{ opacity: 0.5 }} d="M0 900V500Q120 440 250 486T520 462Q640 420 780 478T1120 470Q1290 400 1470 472T2000 450V900Z" />
    {/* Rice fields as far as the eye goes, each with its dyke. */}
    <path className="c1" d="M0 900V540Q500 512 1000 536T2000 528V900Z" />
    <path className="c3" style={{ opacity: 0.55 }} d="M0 574q260-22 520-6l-60 26H0ZM640 566q300-22 560 2l40 28H600ZM1380 560q300-18 620 4v34H1440ZM180 640q380-30 760 6l-40 50H120ZM1150 650q360-34 700-6l60 46H1090Z" />
    {line('paper', 3, 'M20 612q300-26 640-4M720 624q320-30 600 0M1340 618q300-22 640 2', 0.55)}
    <path className="c2" d={Array.from({ length: 26 }, (_, i) => `M${40 + i * 78 + (i % 3) * 12} 538q${-4} -34 ${18} -40q6 -22 24 -4q24 -10 26 16q14 8 6 28Z`).filter((_, i) => i % 7 > 1).join('')} />
    {/* A temple roof among the trees. */}
    <path className="c6" style={{ opacity: 0.55 }} d="M1288 506q30-8 36-28h72q6 20 36 28l-22 4v22h-100v-22Z" />
  </>
)

const Mid = () => (
  <>
    <path className="c3" d="M0 900V628C240 590 420 636 700 614S1180 596 1500 630 2060 596 2500 616V900Z" />
    {/* Neighbours' roofs behind the hedge. */}
    {many([[170, 590, 180], [760, 580, 220], [1510, 596, 170]] as const, ([x, y, w]) => (
      <g key={x} style={{ opacity: 0.8 }}>
        <path className="c4" d={`M${x + 20} ${y}h${w - 40}v70h${40 - w}Z`} />
        <path className="c6" d={`M${x} ${y + 6}l${w * 0.22} -52h${w * 0.56}l${w * 0.22} 52Z`} />
        <path className="lamp" d={`M${x + w * 0.3} ${y + 14}h22v18h-22ZM${x + w * 0.62} ${y + 14}h22v18h-22Z`} />
      </g>
    ))}
    <Bamboo x={60} y={650} h={190} c="c2" k="k2" />
    <Bamboo x={460} y={650} h={220} c="c2" k="k2" />
    <Bamboo x={1180} y={640} h={200} c="c2" k="k2" />
    <Bamboo x={1860} y={646} h={230} c="c2" k="k2" />
    <path className="c2" d="M330 660q20-60 80-48 34-44 90-6 60-8 60 54ZM1040 660q10-48 60-44 40-40 86-4 56-4 54 48ZM1960 660q30-56 90-38 44-36 88 0 50 2 52 38Z" />
    {/* A buffalo dozing in the field, egret on its back. */}
    <path className="c7" d="M2296 650q-4-36 40-38h66q20-2 26-20l26 4q16 14 4 30l-22 6q0 18-14 22l-2 22h-12l-4-18h-58l-6 18h-12v-22q-16-2-20-4Z" />
    {line('k7', 8, 'M2430 594q4-26 32-24M2298 624q-18 10-14 32')}
    <path className="paper" d="M2344 612q-6-20 12-22 6-14 16-6l12 2-12 4q4 18-12 22Z" />
  </>
)

const Ground = () => (
  <>
    {/* The swept yard: warm brick, laid in a herringbone that only shows here and there. */}
    <path className="c5" d="M0 900V692Q340 678 700 690T1420 688T2100 692T2560 686L2660 700Q2640 776 2760 780T3000 772V900Z" />
    <g style={{ opacity: 0.2 }}>
      {line('k7', 3, [[110, 748], [430, 812], [860, 752], [1210, 826], [1600, 768], [2030, 822], [2400, 746], [2720, 832], [640, 856], [1880, 880], [300, 882], [1040, 886]].map(([x, y]) => `M${x} ${y}h46M${x + 60} ${y}h46M${x + 30} ${y + 18}h46M${x + 90} ${y + 18}h30`).join(''))}
    </g>
    <path className="c4" style={{ opacity: 0.35 }} d="M560 702h440l60 40H500Z" />

    {/* Walls between the buildings. */}
    <Wall x={352} w={150} holes={[398]} />
    <Wall x={1336} w={262} holes={[1372, 1506]} />
    <Wall x={1906} w={330} holes={[1950, 2070]} />

    {/* The gate: two brick pillars under their own little roof. */}
    <path className="c4" d="M128 700V530q86-70 172 0v170h-22V546q-64-44-128 0v154Z" />
    <path className="c6" d="M62 700V480h72v220ZM294 700V480h72v220Z" />
    {line('paper', 2.5, bricks(62, 502, 72, 9) + bricks(294, 502, 72, 9), 0.4)}
    <path className="c7" d="M52 700v-14h92v14ZM284 700v-14h92v14Z" />
    <Roof x0={52} x1={376} top={420} eave={494} inset={50} />
    <path className="c8" d="M54 492q-4 40 12 62 4-24 22-22-10-24 6-40ZM366 494q10 30-4 54-4-22-20-18 6-22-4-36Z" />
    <path className="c9" d="M70 548a6 6 0 1 0 .1 0ZM86 520a5 5 0 1 0 .1 0ZM354 530a6 6 0 1 0 .1 0Z" />

    {/* The house: three bays, a porch on four wooden columns, on a low plinth. */}
    <path className="c4" d="M508 488h544v204H508Z" />
    <path className="c6" style={{ opacity: 0.22 }} d="M508 660h544v26H508Z" />
    <path className="c7" d="M482 682h596v22H482Z" />
    {line('paper', 3, 'M490 688h580', 0.3)}
    <path className="c7" d="M712 692V532h136v160Z" />
    <path className="lamp" d="M724 690V544h112v146Z" />
    <path className="c7" d="M752 690v-52h56v52h-8v-30h-40v30ZM762 638l6-24h24l6 24Z" />
    <path className="c9" d="M772 612q8-22 16 0Z" />
    <path className="c6" d="M716 516h128v16H716Z" />
    <Roof x0={470} x1={1090} top={364} eave={506} inset={88} />
    <circle className="c9" cx="780" cy="352" r="15" />
    {line('k9', 6, 'M756 362q-26-24 -52-4M804 362q26-24 52-4')}
    <path className="c7" d="M906 554h100v92H906Z" /><path className="lamp" d="M916 564h80v72h-80Z" />
    {line('k7', 6, 'M956 564v72M916 588h80M916 612h80')}
    {/* Shade under the eave, then the columns. */}
    <path className="c7" style={{ opacity: 0.28 }} d="M508 516h544v18H508Z" />
    {many([512, 684, 862, 1034], (x) => (
      <g key={x}>
        <path className="c7" d={`M${x} 514h16v170h-16Z`} />
        <path className="c7" d={`M${x - 6} 684h28l4 12h-36ZM${x - 14} 514h44l-10 16h-24Z`} />
      </g>
    ))}

    {/* The kitchen: open to the yard, soot on the wall, a little roof with its chimney. */}
    <path className="c4" d="M1108 534h216v168h-216Z" />
    <path className="c7" style={{ opacity: 0.3 }} d="M1140 690q-22-92 30-130t82 18q40 60-6 112Z" />
    <path className="c6" d="M1256 520v-60h34v60Z" /><path className="c7" d="M1250 462v-12h46v12Z" />
    <Roof x0={1090} x1={1342} top={492} eave={560} inset={40} />
    <path className="c7" d="M1108 558h14v144h-14ZM1310 558h14v144h-14Z" />
    {line('k7', 5, 'M1200 560v30M1226 560v20M1270 562v34')}
    <path className="c9" d="M1194 590q6-10 12 0l-2 22q-4 6-8 0ZM1220 580q6-10 12 0l-2 20q-4 6-8 0Z" />
    <path className="c6" d="M1256 596h30l-4 24h-22Z" />
    {/* Firewood. */}
    <g className="c7">{many([[1262, 690], [1286, 690], [1310, 690], [1274, 670], [1298, 670]], ([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="12" />)}</g>
    <g className="c9">{many([[1262, 690], [1286, 690], [1310, 690], [1274, 670], [1298, 670]], ([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />)}</g>

    {/* The loofah trellis: bamboo posts, a lattice, leaves thick enough to nap on. */}
    {line('k7', 10, 'M1608 704V494M1736 700V494M1886 704V494')}
    {line('k7', 8, 'M1588 502h320M1592 524l312-4')}
    {line('k7', 5, 'M1608 560l40-40M1736 560l-40-40M1736 560l40-40M1886 560l-40-40')}
    <path className="c3" d="M1582 508q-16-40 30-48 16-34 62-16 30-30 76-6 40-28 82 4 50-18 62 20 36 14 14 46-40 18-70-4-30 26-70 2-36 24-78 0-40 22-72-2-26 14-36 4Z" />
    <path className="c8" d={[[1610, 488, 150], [1640, 470, 20], [1700, 498, 80], [1740, 464, 190], [1792, 490, 40], [1840, 470, 160], [1872, 500, 60], [1668, 500, 120], [1820, 508, 100], [1600, 510, 70]].map(([x, y, a]) => leaf(x, y, 46, a) + leaf(x, y, 34, a + 110)).join('')} />
    <g className="c9">{many([[1630, 490], [1712, 468], [1764, 502], [1868, 480]], ([x, y]) => <path key={x} d={`M${x} ${y - 12}l5 8 10-2-6 8 6 8-10-1-5 8-4-9-10 1 7-7-6-9 9 3Z`} />)}</g>
    {line('k8', 3, 'M1660 524q-6 20 6 26t-2 16M1810 522q8 18-4 24t6 14')}

    {/* The washing line. */}
    {line('k7', 9, 'M1950 700V520M2196 698V520M1950 534l-12-18M2196 534l12-18')}
    {line('ink', 3, 'M1950 532q122 26 246 0')}

    {/* The old tree; the swing hangs from its long arm. */}
    <path className="c7" d="M2236 706q28-20 26-70l-8-130q-4-44-36-70l18-14 34 44 8-76h24l2 88q24-26 66-32l90-6 2 18-86 14q-58 12-60 66l2 98q0 52 34 68-60-14-116 2Z" />
    <ellipse className="c6" style={{ opacity: 0.35 }} cx="2278" cy="610" rx="10" ry="17" />

    {/* The straw stack round its pole. */}
    {line('k7', 9, 'M2532 580v-60')}
    <path className="c9" d="M2460 704q-6-30 8-48 0-78 64-88 68 6 68 84 18 22 8 52Z" />
    {line('k7', 4, 'M2486 640q18 8 30 30M2532 586q-4 30 6 46M2570 626q-16 18-18 44M2500 596q4 18 18 28M2476 682l18 14M2580 672l-10 20M2524 660v30', 0.4)}
    <path className="c9" d={tuft(2462, 706, 0.7) + tuft(2598, 706, 0.6)} />

    {/* The pond: a brick rim, water, the sky in it. */}
    <path className="c2" d="M2650 700q10-30 80-32t140 6q90-6 130 6V772q-60 8-130-2t-140 4q-86-4-80-78Z" />
    {line('paper', 4, 'M2690 704h54M2790 734h70M2900 708h44M2712 750h30M2930 754h50', 0.55)}
    {line('k6', 12, 'M2650 704q-4 68 80 70t140-4q70 10 130 0')}
    <g className="c4">{many([[2646, 706, 17], [2668, 748, 14], [2710, 772, 16], [2870, 772, 12]], ([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.7} />)}</g>
    <path className="c8" d={tuft(2952, 690, 1.3) + tuft(2990, 700, 1) + tuft(2652, 690, 0.9)} />
    {line('k8', 4, 'M2934 690l-6-72M2968 688l8-60')}
    <path className="c7" d="M2922 626q-2-28 7-28t8 28ZM2970 636q-2-28 8-28t6 28Z" />

    {/* Little things lying about. */}
    <path className="c8" d={[[96, 700, 0.6], [470, 702, 0.8], [1090, 700, 0.6], [1568, 702, 0.7], [1915, 704, 0.6], [2420, 704, 0.7]].map(([x, y, s]) => tuft(x, y, s)).join('')} />
    <g className="paper">{many([[318, 728], [340, 741], [1452, 724], [2180, 718]], ([x, y]) => <ellipse key={x} cx={x} cy={y} rx="7" ry="4" />)}</g>
  </>
)

/** A broad banana leaf from (x, y), tip at (x + dx, y + dy). */
const banana = (x: number, y: number, dx: number, dy: number) =>
  `M${x} ${y}C${x + dx * 0.1} ${y + dy * 0.8} ${x + dx * 0.6} ${y + dy * 1.15} ${x + dx} ${y + dy}C${x + dx * 0.95} ${y + dy * 0.45} ${x + dx * 0.55} ${y + dy * 0.1} ${x} ${y}Z`

const Front = () => (
  <>
    <path className="c8" d={banana(20, 940, -30, -250) + banana(30, 940, 130, -185) + banana(1660, 940, -120, -100) + banana(1680, 945, 90, -150) + banana(3390, 940, -150, -190)} />
    {line('k3', 4, 'M20 932q-20-120-30-234M34 932q40-110 122-170M1678 938q20-74 80-138M3386 934q-50-124-142-178', 0.8)}
    <path className="c3" d={[[300, 0.9], [330, 1.2], [860, 0.8], [1210, 1.1], [1246, 0.8], [2260, 1.2], [2300, 0.8], [2980, 1]].map(([x, s]) => tuft(x, 912, s * 1.35)).join('')} />
    <path className="c8" d={[[560, 1.1], [1440, 0.9], [1950, 1], [2620, 1.2], [2660, 0.8], [3180, 1.1]].map(([x, s]) => tuft(x, 915, s * 1.3)).join('')} />
    {/* A stretch of bamboo fence, and river stones. */}
    {line('k7', 15, 'M640 900v-48M686 900v-60M732 900v-44M778 900v-56')}
    {line('k9', 7, 'M620 871l180-9M620 892l180-6')}
    <path className="c6" d="M2420 900q4-42 52-46t62 46ZM2510 900q10-28 40-28t40 28Z" />
    <g className="c9">{many([[352, 850], [1262, 862], [2282, 848], [3000, 866], [884, 872]], ([x, y]) => <path key={x} d={`M${x} ${y - 14}q14-10 14 6 16 4 2 14 4 16-12 10-10 14-16-2-18 0-8-12-8-16 8-12 4-16 12-4Z`} />)}</g>
    <g className="c7">{many([[352, 852], [1262, 864], [2282, 850], [3000, 868], [884, 874]], ([x, y]) => <circle key={x} cx={x} cy={y} r="4" />)}</g>
  </>
)

// ---------- what moves, and what teaches ----------

/** An areca palm: a thin ringed trunk and a head of fronds, 170 x h. */
function Areca({ h }: { h: number }) {
  return (
    <g>
      {line('k2', 17, `M88 ${h}Q80 ${h * 0.5} 85 100`)}
      {line('k7', 4, Array.from({ length: Math.floor((h - 150) / 34) }, (_, i) => `M76 ${146 + i * 34}h18`).join(''), 0.5)}
      {line('k3', 17, 'M85 112V72')}
      <path className="c8" d="M85 76Q56 16-26 46q28 4 40 14-34 6-48 56 36-44 119-40ZM85 76q29-60 111-30-28 4-40 14 34 6 48 56-36-44-119-40ZM85 78Q52 34 52-6q18 26 30 22 0-22 14-30 18 40-11 92ZM85 80q-44 6-52 62 24-34 52-48 28 14 52 48-8-56-52-62Z" />
      <g className="c9">{many([[68, 108], [80, 122], [97, 114], [86, 106], [103, 101], [74, 125]], ([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="8" />)}</g>
    </g>
  )
}

const Cloth = ({ w, children }: { w: number; children: ReactNode }) => (
  <g>
    {children}
    <path className="c7" d={`M${w * 0.18} 0h9v18h-9ZM${w * 0.7} 0h9v18h-9Z`} />
  </g>
)

const smoke = () => <path className="paper" style={{ opacity: 0.8 }} d="M18 60c-18-4-14-28 4-24-4-22 30-30 36-10 18-6 24 22 6 26-4 16-24 18-30 8-6 8-14 8-16 0Z" />

const egret = () => (
  <g>
    <path className="paper" d="M2 28q26-4 36 4Q42 6 66 0q-8 20-6 30 16-2 26-8l12 2-12 3q-12 18-32 14Q30 46 2 28Z" />
  </g>
)

const things: readonly Thing[] = [
  // Far off: a kite on its string, egrets crossing the fields.
  { on: 'far', x: 620, y: 420, w: 110, h: 190, move: 'bob', Draw: () => <><path className="c6" d="M55 0 96 40 55 92 14 40Z" /><path className="c9" d="M55 0v92L14 40Z" />{line('ink', 2, 'M55 92q-10 40 8 58t-6 40', 0.6)}<path className="c6" d="M52 126l14-8v16ZM66 152l-14-8v16Z" /></> },
  { on: 'far', x: 300, y: 330, w: 106, h: 46, move: 'drift', Draw: egret },
  { on: 'mid', x: 1360, y: 660, w: 190, h: 300, move: 'sway', Draw: () => <Bamboo x={95} y={300} h={240} c="c8" k="k8" /> },
  { on: 'mid', x: 2120, y: 660, w: 190, h: 260, move: 'sway', Draw: () => <Bamboo x={95} y={260} h={200} c="c8" k="k8" /> },

  // The gate: its plaque, its open leaf, the dog who guards it by sleeping.
  { x: 166, y: 566, w: 96, h: 62, word: '家', Draw: () => <><rect className="c7" width="96" height="62" rx="8" /><rect className="c9" x="6" y="6" width="84" height="50" rx="4" /><text className="han" x="48" y="45" fontSize="40" fill="#5a2418">家</text></> },
  {
    x: 208, y: 700, w: 72, h: 146, word: '大门',
    Draw: () => (
      <g>
        <path className="c7" d="M70 18 8 0v146l62-14Z" />
        {line('k9', 4, 'M54 20v110M38 16v118M22 10v128', 0.5)}
        <circle className="c9" cx="20" cy="76" r="7" />
      </g>
    ),
  },
  { x: 388, y: 704, w: 170, h: 420, move: 'sway', word: '树叶', Draw: () => <Areca h={420} /> },
  { x: 1012, y: 690, w: 170, h: 400, move: 'sway', Draw: () => <Areca h={400} /> },
  {
    x: 330, y: 716, w: 104, h: 64, word: '狗',
    Draw: () => (
      <g>
        <path className="c9" d="M10 62q-14-4-6-18 6 8 14 4 6-22 38-22 20 0 24 12 2-22 20-20l8-12 6 18q12 6 8 22l-18 6q4 10-6 12Z" />
        <path className="c7" d="M78 16 68 28l12 6ZM100 36a5 5 0 1 0 .1 0Z" />
        {line('ink', 3, 'M84 34q4 4 9 0')}
      </g>
    ),
  },

  // The house: shutters, window lamps, lanterns, a pot of flowers, the cat on the ridge.
  {
    x: 560, y: 646, w: 100, h: 92, word: '窗户',
    Draw: () => (
      <g>
        <rect className="c7" width="100" height="92" rx="6" />
        <rect className="lamp" x="10" y="10" width="80" height="72" />
        {line('k7', 6, 'M30 10v72M50 10v72M70 10v72M10 46h80')}
      </g>
    ),
  },
  {
    x: 646, y: 692, w: 136, h: 148, word: '房子',
    Draw: () => (
      <g>
        <path className="c6" d="M66 0 22 16v126l44 6ZM136 0v148l-6-1V3Z" />
        {line('k7', 4, 'M34 20v116M50 14v128M22 46l44-4M22 110l44 4', 0.55)}
        <circle className="c9" cx="56" cy="80" r="6" />
      </g>
    ),
  },
  { x: 620, y: 576, w: 44, h: 66, move: 'flap', Draw: () => <><path className="c9" d="M18 0h8v10h-8Z" /><ellipse className="c6" cx="22" cy="34" rx="22" ry="25" /><ellipse className="lamp" cx="22" cy="34" rx="9" ry="19" />{line('k9', 5, 'M22 59v6')}</> },
  { x: 934, y: 576, w: 44, h: 66, move: 'flap', Draw: () => <><path className="c9" d="M18 0h8v10h-8Z" /><ellipse className="c6" cx="22" cy="34" rx="22" ry="25" /><ellipse className="lamp" cx="22" cy="34" rx="9" ry="19" />{line('k9', 5, 'M22 59v6')}</> },
  { x: 892, y: 712, w: 74, h: 80, move: 'sway', word: '花', Draw: () => <><path className="c6" d="M16 46h42l-7 34H23Z" />{line('k8', 5, 'M37 48V22M37 40 18 24M37 38l20-18')}<g className="c9"><circle cx="18" cy="20" r="11" /><circle cx="57" cy="17" r="12" /><circle cx="37" cy="12" r="12" /></g><g className="c6"><circle cx="18" cy="20" r="4" /><circle cx="57" cy="17" r="4" /><circle cx="37" cy="12" r="4" /></g></> },
  {
    x: 954, y: 366, w: 84, h: 62, word: '猫',
    Draw: () => (
      <g>
        <path className="paper" d="M14 60q-16-30 14-40 14-4 26 2l2-18 10 12h8l8-12 2 24q2 20-20 22l-2 10Z" />
        <path className="c9" d="M14 60q-12-22 6-36 14 6 10 36ZM60 20l8 8 6-10Z" />
        {line('k9', 8, 'M16 56q-18-2-12-24')}
        {line('ink', 3, 'M62 34q4-4 8 0M76 34q4-4 8 0')}
      </g>
    ),
  },

  // The kitchen: the pot on its three stones, the fire under it, smoke from the chimney.
  {
    x: 1132, y: 700, w: 112, h: 104, word: '饭',
    Draw: () => (
      <g>
        <path className="c6" d="M10 104q-4-40 18-46h56q22 6 18 46H80q4-28-24-28t-24 28Z" />
        <path className="c9" d="M40 102q-6-18 8-28 0 12 8 12-2-14 10-22 0 16 8 22t0 16q-18 8-34 0Z" />
        <path className="c7" d="M20 30h72q8 28-10 34H30Q12 58 20 30Z" />
        <path className="c4" d="M16 32q4-18 40-20t40 20Z" />
        <circle className="c7" cx="56" cy="10" r="8" />
      </g>
    ),
  },
  { x: 1158, y: 690, w: 60, h: 52, move: 'hop', Draw: () => <path className="lamp" d="M10 52q-10-20 8-30 0 12 8 12-2-18 12-34 0 20 14 30 8 14-2 22Z" /> },
  { x: 1236, y: 446, w: 80, h: 100, move: 'puff', Draw: smoke },

  // The well, its roller and bucket.
  {
    x: 1400, y: 708, w: 150, h: 170, word: '水',
    Draw: () => (
      <g>
        {line('k7', 9, 'M20 130V16M130 130V16M8 16h134')}
        <ellipse className="c7" cx="75" cy="30" rx="15" ry="11" />
        {line('ink', 3, 'M75 38v30')}
        <path className="c9" d="M58 68h34l-5 32H63Z" />
        {line('k7', 3, 'M59 68q16-18 32 0')}
        <path className="c4" d="M8 112h134v46q-67 24-134 0Z" />
        {line('k7', 2.5, 'M8 134q67 20 134 0M40 118v22M108 118v22M72 146v22', 0.6)}
        <ellipse className="c6" cx="75" cy="112" rx="72" ry="14" />
        <ellipse className="c2" cx="75" cy="112" rx="55" ry="8" />
        <path className="c8" d="M12 156q8-18 22-6 10-4 14 14-22 2-36-8Z" />
      </g>
    ),
  },

  // Loofahs, hanging from the lattice.
  ...([[1626, 522, 108, '菜'], [1776, 520, 92, undefined], [1838, 524, 122, undefined]] as const).map(([x, y, h, word]): Thing => ({
    x, y: y + h, w: 60, h, move: 'flap', word,
    Draw: () => (
      <g>
        {line('k8', 4, 'M30 0v16')}
        <path className="c8" d={`M24 14h12q18 ${h * 0.45} 12 ${h - 34}q-6 22-24 18t-12-30q10-24 12-${h * 0.55}Z`} />
        {line('k3', 3, `M30 22q6 ${h * 0.4} -2 ${h - 34}M36 ${h * 0.45}q4 16-1 34`)}
        <path className="c9" d={`M30 ${h - 4}l8 6-8 2-8-2Z`} />
      </g>
    ),
  })),
  // A low table under the leaves, tea going cold.
  {
    x: 1650, y: 722, w: 150, h: 76, word: '茶',
    Draw: () => (
      <g>
        {line('k7', 9, 'M24 46l-6 30M126 46l6 30')}
        <path className="c7" d="M4 34h142v14H4Z" />
        <path className="c6" d="M46 34q-10-26 20-28 30 2 20 28Z" />
        {line('k6', 6, 'M48 22Q34 20 28 8M86 16q16 0 4 16')}
        <circle className="c9" cx="66" cy="4" r="5" />
        <path className="paper" d="M98 22h20l-3 12h-14ZM122 24h18l-3 10h-12Z" />
        <rect className="paper" x="10" y="26" width="24" height="8" rx="4" />
      </g>
    ),
  },

  // Washing: shirt, trousers, a little skirt.
  { x: 1966, y: 634, w: 80, h: 96, move: 'flap', word: '衣服', Draw: () => <Cloth w={80}><path className="paper" d="M14 8h16q10 14 20 0h16l14 24-13 9-5-9v62H18V32l-5 9L0 32Z" />{line('k6', 5, 'M20 54h40M20 70h40')}</Cloth> },
  { x: 2058, y: 644, w: 66, h: 104, move: 'flap', word: '裤子', Draw: () => <Cloth w={66}><path className="c2" d="M8 8h50l8 96H42L33 44l-9 60H0Z" />{line('k8', 4, 'M9 20h48')}</Cloth> },
  { x: 2132, y: 624, w: 64, h: 80, move: 'flap', word: '裙子', Draw: () => <Cloth w={64}><path className="c6" d="M16 8h32l16 66q-32 12-64 0Z" /><g className="paper"><circle cx="24" cy="40" r="5" /><circle cx="42" cy="58" r="5" /><circle cx="16" cy="62" r="4" /><circle cx="40" cy="28" r="4" /></g></Cloth> },

  // The crown of the old tree, and the swing.
  {
    x: 2146, y: 496, w: 370, h: 260, move: 'sway', word: '树',
    Draw: () => (
      <g>
        <path className="c8" d="M60 216C6 226-22 156 30 134-2 86 56 40 100 62q4-58 80-56 54-6 76 44 56-20 80 26 52 24 26 76 16 58-52 62-24 40-80 14-36 34-80 4-44 24-90-16Z" />
        <path className="c3" d="M92 98q18-44 70-32-44 2-70 32ZM216 84q40-24 70 8-34-22-70-8ZM50 172q0-30 30-40-22 20-30 40ZM276 178q36-6 44-36 8 34-44 36Z" />
        <g className="c9"><circle cx="96" cy="140" r="9" /><circle cx="196" cy="110" r="9" /><circle cx="292" cy="124" r="9" /><circle cx="150" cy="196" r="9" /><circle cx="250" cy="182" r="9" /></g>
      </g>
    ),
  },
  {
    x: 2342, y: 676, w: 90, h: 232,
    Draw: () => (
      <g>
        {line('k7', 5, 'M14 0v206M76 0v206')}
        <rect className="c6" x="0" y="204" width="90" height="15" rx="6" />
        <path className="c8" d={leaf(14, 40, 26, 30) + leaf(76, 92, 26, 150) + leaf(14, 130, 24, 20)} />
      </g>
    ),
  },

  // The rooster by the straw.
  {
    x: 2420, y: 712, w: 76, h: 84, move: 'hop', word: '鸡',
    Draw: () => (
      <g>
        {line('k9', 5, 'M34 62v20M48 62v20M28 82h14M42 82h14')}
        <path className="c8" d="M22 46Q-4 40 6 10q6 18 16 18-4-14 6-24 2 20 14 28Z" />
        <path className="c6" d="M16 38q14 6 22 0 2-28 20-26t10 22q6 30-22 32-28 2-30-28Z" />
        <path className="c9" d="M66 22l10 6-10 4ZM52 14q-2-14 8-8 8-8 8 8ZM34 44q14-8 22 4-12 14-22-4Z" />
        <circle className="paper" cx="58" cy="24" r="4" />
      </g>
    ),
  },

  // On the water: the bridge, lotus, a duck, a fish that will not stay under.
  {
    x: 2668, y: 706, w: 240, h: 104, word: '桥',
    Draw: () => (
      <g>
        {line('k7', 9, 'M42 62v42M120 44v56M198 62v42')}
        <path className="c7" d="M0 92Q120-4 240 92l-8 12Q120 22 8 104Z" />
        {line('k9', 7, 'M16 58Q120-14 224 58')}
        {line('k9', 6, 'M16 58v24M68 32v26M120 22v26M172 32v26M224 58v24')}
      </g>
    ),
  },
  { x: 2862, y: 762, w: 110, h: 76, move: 'bob', Draw: () => <><path className="c8" d="M2 66q24-14 54-2-6 14-30 12Q8 76 2 66ZM58 56q28-10 50 4-20 12-50-4Z" />{line('k8', 4, 'M30 62V34M82 56V42')}<path className="paper" d="M30 40Q8 36 10 12q12 2 14 12 0-18 8-24 8 8 8 24 4-10 14-10 0 24-24 26Z" /><circle className="c9" cx="31" cy="32" r="7" /><path className="c6" d="M82 44q-14-4-10-20 8 4 10 10 2-8 10-10 4 16-10 20Z" /></> },
  { x: 2724, y: 760, w: 92, h: 62, move: 'bob', Draw: () => <><path className="paper" d="M6 40q-8-18 14-18 12 8 30 4-6-24 14-26t18 20q-4 10-8 14 4 22-30 24-28 2-38-18Z" /><path className="c9" d="M80 14l12 6-12 6ZM26 34q18 16 34 2-6 20-34-2Z" /><circle className="c7" cx="68" cy="12" r="3.500" />{line('paper', 3, 'M0 58q46 8 90 0', 0.7)}</> },
  { x: 2832, y: 696, w: 64, h: 60, move: 'hop', word: '鱼', Draw: () => <><path className="c9" d="M10 50Q6 22 34 12t30 6L52 28q-6 22-28 22l-4 10Z" /><path className="c6" d="M34 12q-2-12 12-12-2 8 2 14ZM30 36q10-2 12 8Z" /><circle className="c7" cx="50" cy="20" r="3.500" />{line('paper', 3, 'M0 56h24', 0.8)}</> },
  // Butterflies over the loofah flowers.
  { x: 1544, y: 586, w: 64, h: 60, move: 'bob', word: '蝴蝶', Draw: () => <><path className="c9" d="M30 30Q4-8 2 20q0 14 24 14Q8 44 16 56q12 6 16-18 4 24 16 18 8-12-10-22 24 0 24-14-2-28-28 10Z" />{line('ink', 3.5, 'M31 24v24M31 24l-8-12M31 24l8-12')}</> },
]

export const SCENE: Scene = {
  Far, Mid, Ground, Front, things,
  floor: [[0, 704], [480, 710], [1100, 708], [1900, 710], [2440, 712], [2640, 770], [2720, 786], [3000, 782]],
  spots: [
    { x: 214, y: 436, scale: 0.85 },
    { x: 700, y: 366, as: 'sit', scale: 0.85 },
    { x: 1196, y: 492, as: 'sit', scale: 0.85 },
    { x: 1352, y: 602, as: 'sit', scale: 0.85 },
    { x: 1740, y: 484, as: 'sit', scale: 0.85 },
    { x: 2032, y: 602, as: 'sit', scale: 0.8 },
    { x: 2387, y: 660, as: 'sit', scale: 0.9 },
    { x: 2532, y: 580, scale: 0.85 },
    { x: 2790, y: 650, scale: 0.85 },
    { x: 2946, y: 748, as: 'float', scale: 0.8 },
  ],
  weather: { cloudy: 2, wind: 2, drizzle: 4, rain: 1, petals: 3, leaves: 1, fireflies: 3, fog: 1 },
  thumb: 300,
}
