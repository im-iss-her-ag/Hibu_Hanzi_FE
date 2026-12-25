// Realm 4, Tiên Môn: the sect above the sea of clouds. Far, ranges fading one behind the other like an ink painting cut
// from paper; mid, rocks that hang in the air; ground, the sect itself: crane's pine, mountain gate, the thousand steps,
// the furnace, the herb garden, the sword terrace, the rope bridge and the pavilion on a needle of rock.
import type { Scene, Thing } from '../types'
import './r4.css'

// ---------- shapes ----------

/** One crag: a rounded head, a shoulder, straight down into the clouds. */
const crag = (x: number, top: number, w: number) =>
  `M${x - w} 900C${x - w * 0.82} ${top + 230} ${x - w * 0.5} ${top + 46} ${x - w * 0.2} ${top + 10}Q${x} ${top - 16} ${x + w * 0.18} ${top + 16}C${x + w * 0.3} ${top + 96} ${x + w * 0.52} ${top + 54} ${x + w * 0.62} ${top + 132}C${x + w * 0.74} ${top + 250} ${x + w * 0.94} ${top + 300} ${x + w} 900Z`
/** `list` = x, top, half width. */
const Range = ({ list, c, o }: { list: readonly (readonly number[])[]; c: string; o?: number }) => (
  <path className={c} opacity={o} d={list.map(([x, t, w]) => crag(x, t, w)).join('')} />
)
/** A bank of cloud, bumps on top, down to the bottom of the picture. */
function sea(width: number, y: number, step: number, lift: number, seed: number) {
  let d = `M-40 900V${y}`
  for (let x = -40, i = seed; x < width; i++) {
    const w = step * (0.7 + ((i * 37) % 10) / 14)
    d += `q${w / 2} ${-lift * (0.6 + ((i * 53) % 9) / 10)} ${w} ${((i * 29) % 3) * 6 - 6}`
    x += w
  }
  return `${d}V900Z`
}
const Mist = ({ d, o }: { d: string; o: number }) => <path className="paper w4-mist" opacity={o} d={d} />
/** A long flat wisp. */
const wisp = (x: number, y: number, w: number) =>
  `M${x} ${y}q${w * 0.04} ${-w * 0.07} ${w * 0.22} ${-w * 0.05}q${w * 0.1} ${-w * 0.11} ${w * 0.3} ${-w * 0.05}q${w * 0.13} ${-w * 0.04} ${w * 0.22} ${w * 0.04}q${w * 0.2} ${-w * 0.01} ${w * 0.26} ${w * 0.06}Z`

const dot = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`
/** Five round petals. */
const blossom = (x: number, y: number, r: number) =>
  [0, 1, 2, 3, 4].map((i) => dot(x + Math.round(Math.cos(i * 1.257 - 1.57) * r * 0.62), y + Math.round(Math.sin(i * 1.257 - 1.57) * r * 0.62), r * 0.52)).join('')

/** A flat pad of pine needles. */
const pad = (x: number, y: number, r: number) =>
  `M${x - r} ${y}q${r * 0.06} ${-r * 0.4} ${r * 0.5} ${-r * 0.36}q${r * 0.3} ${-r * 0.36} ${r * 0.8} ${-r * 0.08}q${r * 0.62} ${-r * 0.02} ${r * 0.7} ${r * 0.44}q${-r} ${r * 0.16} ${-r * 2} 0Z`
/** A leaning pine, foot at (x, y). */
const Pine = ({ x, y, s = 1, c = 'c8' }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="k7" strokeWidth="11" d="M0 0q-4-40 14-66t6-62M10-60q-18-2-34-18M18-92q18 0 30-12" />
    <path className={c} d={pad(-30, -74, 36) + pad(48, -102, 34) + pad(16, -130, 46)} />
  </g>
)

/** A roof of grey-jade tiles with its eaves turned up. (x, y) = middle of the eaves. */
const Roof = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g>
    <path className="c7" d={`M${x - w / 2 - 22} ${y - 20}Q${x - w / 2 + 6} ${y + 6} ${x - w / 2 + 44} ${y}H${x + w / 2 - 44}Q${x + w / 2 - 6} ${y + 6} ${x + w / 2 + 22} ${y - 20}Q${x + w * 0.3} ${y - h * 0.3} ${x + w * 0.24} ${y - h}H${x - w * 0.24}Q${x - w * 0.3} ${y - h * 0.3} ${x - w / 2 - 22} ${y - 20}Z`} />
    <path className="k4" strokeWidth="3" d={`M${x - w * 0.14} ${y - h + 6}L${x - w * 0.24} ${y - 8}M${x} ${y - h + 6}V${y - 8}M${x + w * 0.14} ${y - h + 6}L${x + w * 0.24} ${y - 8}`} />
    <path className="k6" strokeWidth="9" d={`M${x - w * 0.27} ${y - h}H${x + w * 0.27}`} />
  </g>
)

/** A rock that hangs in the air, flat on top at y, a tooth underneath. */
function Isle({ x, y, w, deep }: { x: number; y: number; w: number; deep: number }) {
  const h = w / 2
  return (
    <g>
      <path className="c3" d={`M${x - h} ${y}H${x + h}q4 ${deep * 0.2} ${-w * 0.14} ${deep * 0.3}l${-w * 0.03} ${deep * 0.24} ${-w * 0.12} ${-deep * 0.06} ${-w * 0.1} ${deep * 0.36} ${-w * 0.09} ${deep * 0.16} ${-w * 0.08} ${-deep * 0.3} ${-w * 0.14} ${-deep * 0.1} ${-w * 0.05} ${-deep * 0.24}Q${x - h - 6} ${y + deep * 0.22} ${x - h} ${y}Z`} />
      <path className="c4" d={`M${x - h - 8} ${y + 4}q6-20 34-18q${w * 0.2}-14 ${w * 0.4}-4q${w * 0.3}-8 ${w - 40} 8q18 4 4 16q-${w * 0.2} 12 ${-w * 0.3} 0q-${w * 0.2} 16 ${-w * 0.36} 2q-${w * 0.2} 14 ${-w * 0.3}-4Z`} />
    </g>
  )
}

const Far = () => (
  <g>
    <Range c="c1" o={0.55} list={[[90, 330, 170], [360, 420, 210], [700, 300, 150], [1000, 410, 230], [1330, 280, 160], [1640, 400, 220], [1930, 320, 180]]} />
    <Mist o={0.5} d={sea(2000, 500, 190, 44, 3)} />
    <Range c="c1" list={[[200, 250, 92], [285, 360, 120], [590, 470, 200], [880, 215, 86], [965, 345, 110], [1215, 490, 180], [1520, 235, 96], [1600, 385, 120], [1830, 480, 170]]} />
    {[[200, 252], [880, 217], [1520, 237]].map(([x, y]) => <path key={x} className="c2" d={pad(x + 8, y - 8, 30) + pad(x - 14, y + 10, 24) + `M${x - 3} ${y + 34}V${y - 10}h6v44Z`} />)}
    <Mist o={0.62} d={sea(2000, 585, 230, 52, 8)} />
    <Range c="c2" list={[[30, 440, 190], [440, 565, 150], [760, 540, 170], [1100, 450, 120], [1420, 575, 190], [1760, 420, 110], [1990, 540, 160]]} />
    <Mist o={0.7} d={sea(2000, 668, 260, 56, 5)} />
  </g>
)

const Mid = () => (
  <g>
    <Mist o={0.45} d={wisp(20, 300, 420) + wisp(980, 215, 360) + wisp(1880, 330, 460)} />
    {/* the hall on the first hanging rock */}
    <Isle x={230} y={455} w={300} deep={200} />
    <path className="c6" d="M180 450v-62h14v62zM262 450v-62h14v62z" /><path className="c5" d="M192 450v-58h72v58Z" /><path className="c7" d="M214 450v-38q14-14 28 0v38Z" />
    <Roof x={228} y={394} w={130} h={58} />
    <Pine x={330} y={450} s={0.8} />
    {/* the waterfall into nothing */}
    <Isle x={1010} y={400} w={420} deep={250} />
    <Pine x={860} y={392} s={1.05} /><Pine x={1150} y={396} s={0.7} />
    <path className="c3" d="M930 396q10-86 62-104t74 40q34 14 40 64Z" /><path className="c8" d={pad(990, 298, 56) + pad(1052, 336, 40)} />
    <path className="paper" opacity="0.92" d="M1118 396h54q34 14 34 80l8 250h-64l-10-250q-2-60-22-80Z" />
    <path className="k2" strokeWidth="5" opacity="0.8" d="M1150 420q22 24 22 90v80M1168 440q20 30 22 120v70M1158 620v70" />
    <path className="c3" d="M1180 398q20-30 44-8 12 4 6 12ZM1096 400q8-20 30-6v10Z" />
    <path className="k2" strokeWidth="4" d="M1136 402q14 8 16 40M1132 440v60M1186 500v90M1140 560v40" />
    <path className="paper" opacity="0.95" d={dot(1146, 640, 26) + dot(1184, 652, 34) + dot(1216, 640, 20) + dot(1128, 668, 18) + dot(1200, 610, 7) + dot(1124, 612, 5)} />
    {/* two rocks and the bridge between */}
    <Isle x={1570} y={470} w={190} deep={180} />
    <Isle x={2010} y={430} w={230} deep={220} />
    <path className="k7" strokeWidth="6" d="M1650 466Q1780 548 1912 428M1650 432Q1780 508 1912 392" />
    <path className="k7" strokeWidth="3" d="M1680 450v34M1712 466v36M1746 474v38M1780 474v38M1814 466v36M1848 451v35M1880 430v34" />
    <Pine x={1530} y={464} s={0.75} />
    <path className="c6" d="M1976 424v-86h12v86zM2040 424v-86h12v86z" />
    <Roof x={2014} y={346} w={110} h={46} /><Roof x={2014} y={304} w={64} h={40} />
    {/* a needle far off to the right */}
    <path className="c3" d="M2290 900q30-200 20-330 2-90 30-150 22-24 40 6 12 50 8 90 34 30 28 90-6 80 44 294Z" />
    <Pine x={2352} y={420} s={0.9} />
    <Mist o={0.55} d={sea(2500, 590, 170, 62, 1)} />
    <path className="c3" opacity="0.6" d={crag(520, 570, 90) + crag(1390, 540, 70) + crag(2230, 610, 100)} />
    <Mist o={0.72} d={sea(2500, 650, 210, 58, 6)} />
  </g>
)

/** Back edge of the terrace; the floor below follows it. */
const FLOOR = [[0, 700], [300, 682], [560, 672], [900, 668], [1200, 686], [1600, 676], [2000, 668], [2350, 682], [2650, 666], [3000, 692]] as const
const edge = FLOOR.map(([x, y]) => `${x} ${y}`).join('L')

/** A run of stone balustrade standing on the back edge. */
const Rail = ({ x, n, y }: { x: number; n: number; y: number }) => (
  <g>
    <path className="c4" d={`M${x} ${y - 36}h${n * 40}v10h-${n * 40}zM${x} ${y - 16}h${n * 40}v6h-${n * 40}z`} />
    <path className="c5" d={Array.from({ length: n + 1 }, (_, i) => `M${x + i * 40 - 6} ${y + 6}v-50q6-12 12 0v50z`).join('')} />
  </g>
)

/** The thousand steps: flights that narrow as they climb, turning back and forth up the peak. */
function Steps() {
  const flights = [[952, 668, 116, 1070, 566, 74], [1070, 566, 70, 968, 472, 50], [968, 472, 46, 1062, 396, 32], [1062, 396, 30, 1014, 340, 22]]
  return (
    <g>
      {flights.map(([x0, y0, w0, x1, y1, w1]) => (
        <g key={y0}>
          <path className="c5" d={`M${x0 - w0 / 2} ${y0}h${w0}L${x1 + w1 / 2} ${y1}h-${w1}Z`} />
          <path className="k4" strokeWidth="3.5" d={Array.from({ length: 8 }, (_, i) => {
            const t = (i + 0.7) / 8.4, w = w0 + (w1 - w0) * t
            return `M${x0 + (x1 - x0) * t - w / 2} ${y0 + (y1 - y0) * t}h${w}`
          }).join('')} />
        </g>
      ))}
    </g>
  )
}

const Ground = () => (
  <g>
    {/* ---- behind the back edge ---- */}
    {/* the crane's rock */}
    <path className="c3" d="M-20 720V520q30-40 66-20 20-60 62-40 34 18 26 70 44 30 40 90l30 100Z" />
    <path className="c4" d="M-20 560q40-20 56 14t-6 60l20 86h-70Z" />
    {/* the peak with the thousand steps */}
    <path className="c3" d="M860 690q34-120 66-190 8-70 40-110 6-90 46-116 36-14 54 34 4 40 34 62 2 60 40 100 40 80 66 220Z" />
    <path className="c4" d="M1100 690q-6-90 30-130 6-40 34-50 30 40 20 80 30 40 40 100ZM866 690q20-80 56-110 20 30 10 60 20 10 14 50Z" />
    <Steps />
    <path className="c6" d="M984 342v-44h9v44zM1036 342v-44h9v44z" /><path className="c5" d="M993 342v-40h43v40Z" /><path className="c7" d="M1005 342v-24q9-12 19 0v24Z" />
    <Roof x={1014} y={304} w={92} h={44} />
    <Pine x={928} y={440} s={0.62} /><Pine x={1126} y={470} s={0.7} />
    <Mist o={0.78} d={wisp(830, 540, 190) + wisp(1070, 438, 170)} />

    <Rail x={330} n={5} y={682} />
    <Rail x={1180} n={3} y={688} />
    <Rail x={1960} n={1} y={670} />

    {/* the mountain gate */}
    <path className="c6" d="M582 674V452h26v222zM656 674V392h30v282zM768 674V392h30v282zM846 674V452h26v222z" />
    <path className="c6" d="M572 468h122v20H572zM760 468h122v20H760zM646 406h162v22H646zM656 476h142v16H656z" />
    <path className="c5" d="M574 676v-24h42v24zM646 676v-30h50v30zM758 676v-30h50v30zM838 676v-24h42v24z" />
    <Roof x={622} y={456} w={104} h={48} /><Roof x={832} y={456} w={104} h={48} />
    <Roof x={727} y={392} w={190} h={72} />
    <circle className="c6" cx="727" cy="312" r="10" />

    {/* the furnace's own platform */}
    <path className="c4" d="M1270 690q10-26 34-26h172q26 0 34 26Z" />

    {/* herb garden: a bamboo screen and two raised beds */}
    <path className="k4" strokeWidth="7" d={`${Array.from({ length: 12 }, (_, i) => `M${1590 + i * 28} 678v-${60 + (i % 2) * 10}`).join('')}M1580 640h336`} />
    <path className="c7" d="M1600 682v-26h140v26zM1768 680v-26h140v26z" />

    {/* the sword terrace: a round stone dais */}
    <path className="c4" d="M2010 650v28q150 40 330 0v-28Z" />
    <ellipse className="c5" cx="2175" cy="650" rx="165" ry="22" />
    <ellipse className="k4" strokeWidth="4" cx="2175" cy="650" rx="110" ry="13" />

    {/* across the gap: the rope bridge to the needle */}
    <path className="c3" d="M2356 690q6-120 30-148 24-20 34 8 16 60 8 140Z" />
    <path className="k7" strokeWidth="5" d="M2400 548Q2560 640 2742 522M2400 500Q2560 590 2742 470" />
    <path className="k7" strokeWidth="3" d="M2432 518v48M2468 535v48M2506 545v48M2546 546v48M2588 541v47M2630 529v46M2672 510v48M2710 489v48" />
    <path className="k8" strokeWidth="9" d="M2414 560l30 17m10 4 32 11m12 2 34 4m12 0 34-3m12-2 32-9m12-4 34-15m10-6 34-20" />

    {/* the pavilion on a needle of rock */}
    <path className="c3" d="M2736 700q26-60 20-120-18-40 0-66l-8-22q40-20 130-4l10 30q-20 30 4 66-10 60 40 116Z" />
    <path className="c4" d="M2756 514q26 30 8 70 22 30 0 106h-28q30-70 14-110-10-40 6-66ZM2880 520q24 40 4 66 30 50 30 104h-40q14-60-10-100 20-30 16-70Z" />
    <path className="c6" d="M2766 490v-92h12v92zM2858 490v-92h12v92zM2760 456h116v8h-116z" />
    <Roof x={2818} y={402} w={150} h={66} />
    <path className="k7" strokeWidth="4" d="M2818 336v-24" /><circle className="c6" cx="2818" cy="308" r="9" />

    {/* ---- the terrace itself ---- */}
    <path className="c5" d={`M0 900V700L${edge}V900Z`} />
    <path className="k4" strokeWidth="16" opacity="0.55" transform="translate(0 12)" d={`M${edge}`} />
    <path className="k4" strokeWidth="7" d={`M${edge}`} />
    {/* the eight-sided seal the whole sect meditates on */}
    <path className="k4" strokeWidth="6" opacity="0.7" d="M640 772l40-30h96l40 30-40 30h-96ZM692 772a36 12 0 1 0 72 0a36 12 0 1 0-72 0" />
    <path className="k4" strokeWidth="6" opacity="0.7" d="M2140 744l26-18h62l26 18-26 18h-62Z" />
    <path className="k4" strokeWidth="3" d="M40 746h90M96 800h70M330 742h60M470 812h120M880 764h90M1050 724h60M1150 806h100M1290 748h56M1430 716h150M1520 790h80M1700 730h110M1880 808h70M1990 742h100M2140 800h150M2310 722h60M2470 800h90M2580 736h110M2780 776h80M2900 724h70" />
    <path className="c4" d="M0 872q200-18 400 2t420-4 440 8 400-12 460 10 420-6 460 4v26H0Z" />
    {/* moss and fallen petals */}
    <path className="c4" d="M300 690q30-10 66-2-30 14-66 2ZM1530 684q40-12 90-2-40 16-90 2ZM2680 672q30-10 70 0-36 14-70 0Z" />
    <path className="k9" strokeWidth="7" d="M360 730h2M398 758h2M1760 716h2M1798 742h2M1840 712h2M452 700h2M2040 716h2M2925 752h2M2860 716h2M300 800h2" />
  </g>
)

const Front = () => (
  <g>
    <Mist o={0.6} d={wisp(-60, 900, 420) + wisp(820, 912, 520) + wisp(1900, 906, 470) + wisp(2900, 910, 520)} />
    {[[80, 1], [720, 0.8], [1420, 0.65], [2240, 0.9], [2760, 0.7], [3330, 1]].map(([x, s]) => (
      <g key={x} transform={`translate(${x} 900) scale(${s})`}>
        <path className="c3" d="M-120 0q6-64 56-70 24-42 74-20 40-6 48 30 46 12 52 60Z" />
        <path className="k8" strokeWidth="11" d="M-78 0q-8-60-40-96M-56 0q4-70 2-118M-34 0q14-56 46-86M84 0q6-48 36-74M62 0q-6-40 4-84" />
      </g>
    ))}
    {[[400, 872], [1800, 882], [2500, 868], [3060, 880]].map(([x, y]) => (
      <g key={x}>
        <path className="c8" d={pad(x, y, 70) + pad(x + 76, y + 20, 52)} />
        <path className="k9" strokeWidth="14" d={`M${x - 34} ${y - 34}h.1M${x + 8} ${y - 48}h.1M${x + 60} ${y - 26}h.1`} />
      </g>
    ))}
    {/* two boughs of blossom that lean in from below */}
    {[[1150, 1], [3180, -1]].map(([x, k]) => (
      <g key={x} transform={`translate(${x} 914) scale(${k * 0.7} 0.7)`}>
        <path className="k7" strokeWidth="13" d="M0 0q-16-90 24-132t104-56M42-148q-36-14-52-46" />
        <path className="c9" d={blossom(128, -190, 30) + blossom(-12, -196, 26) + blossom(76, -168, 22) + blossom(38, -144, 17)} />
        <path className="k6" strokeWidth="8" d="M128-190h.1M-12-196h.1M76-168h.1M38-144h.1" />
        <path className="paper" d={dot(150, -160, 7) + dot(100, -206, 6) + dot(14, -172, 6)} />
      </g>
    ))}
  </g>
)

// ---------- things ----------

const peach = (word?: string, x = 0, y = 0, w = 190): Thing => ({
  x, y, w, h: w * 1.1, move: 'sway', word,
  Draw: () => (
    <g transform={`scale(${w / 190})`}>
      <path className="k7" strokeWidth="13" d="M96 204q8-50-6-76t10-52M90 128q-30-6-48-40M96 108q30-8 46-42" />
      <path className="c9" d="M20 92a30 30 0 0 1 22-48 34 34 0 0 1 52-24 34 34 0 0 1 54 10 30 30 0 0 1 24 46 26 26 0 0 1-32 30 28 28 0 0 1-40-8 32 32 0 0 1-48 4 24 24 0 0 1-32-10Z" />
      <path className="paper" opacity="0.75" d="M46 64a9 9 0 1 0 .1 0ZM92 40a11 11 0 1 0 .1 0ZM138 58a9 9 0 1 0 .1 0ZM70 96a7 7 0 1 0 .1 0ZM120 90a8 8 0 1 0 .1 0Z" />
      <path className="k6" strokeWidth="6" d="M46 73h.1M92 51h.1M138 67h.1M120 98h.1" />
    </g>
  ),
})
const lantern = (x: number, y: number, word?: string): Thing => ({
  x, y, w: 60, h: 92, move: 'flap', word,
  Draw: () => (
    <g>
      <path className="ink" d="M30 0v18" />
      <path className="c6" d="M30 16c36 0 36 52 0 52S-6 16 30 16Z" />
      <path className="lamp" d="M30 22c18 0 18 40 0 40s-18-40 0-40Z" />
      <path className="c7" d="M18 12h24v8H18zM18 64h24v8H18z" />
      <path className="k6" strokeWidth="4" d="M30 72v18M22 72v12M38 72v12" />
    </g>
  ),
})
const glow = (x: number, y: number, s = 90, on: Thing['on'] = 'ground'): Thing => ({
  x, y, w: s, h: s, on, move: 'glow',
  Draw: () => <g className="lamp"><circle cx={s / 2} cy={s / 2} r={s / 2} opacity="0.2" /><circle cx={s / 2} cy={s / 2} r={s / 4} opacity="0.4" /></g>,
})
const smoke = (x: number, y: number, s: number): Thing => ({
  x, y, w: s, h: s, move: 'puff',
  Draw: () => <path className="paper" opacity="0.85" transform={`scale(${s / 100})`} d="M22 84c-24 0-24-32-4-36-6-26 26-36 38-20 14-18 42-6 36 16 18 6 10 38-12 34-8 18-32 16-38 4-4 6-12 6-20 2Z" />,
})
const charm = (x: number, y: number): Thing => ({
  x, y, w: 30, h: 66, move: 'flap',
  Draw: () => (
    <g>
      <path className="ink" d="M15 0v10" />
      <path className="c6" d="M5 9h20v48L15 50 5 57Z" />
      <path className="k9" strokeWidth="3" d="M15 16l6 9-6 9-6-9zM15 40h.1" />
    </g>
  ),
})
const herbs = (x: number, y: number, word?: string): Thing => ({
  x, y, w: 132, h: 76, move: 'sway', word,
  Draw: () => (
    <g>
      <path className="c8" d="M14 76C0 56 2 40 8 34q14 14 14 42ZM22 76Q16 42 30 26q10 22 0 50ZM50 76C34 60 32 44 36 38q18 12 20 38ZM58 76q-4-40 12-52 10 24-2 52ZM92 76C80 58 78 46 82 38q16 14 16 38ZM98 76q0-36 20-46 6 24-10 46Z" />
      <path className="c9" d="M30 16a9 9 0 1 0 .1 0ZM70 12a11 11 0 1 0 .1 0Z" />
      <path className="c6" d="M118 20a8 8 0 1 0 .1 0Z" />
    </g>
  ),
})
const banner = (x: number, y: number, word?: string): Thing => ({
  x, y, w: 70, h: 210, move: 'sway', word,
  Draw: () => (
    <g>
      <path className="k7" strokeWidth="7" d="M10 208V8M10 18h46" />
      <path className="c6" d="M18 20h42v108l-21-18-21 18Z" />
      <path className="k9" strokeWidth="4" d="M28 66q-8-2-4-10 4-4 8-2 0-14 12-12t10 14q8 0 4 8-4 4-10 2H30" />
      <circle className="c4" cx="10" cy="8" r="8" />
    </g>
  ),
})
/** A crane: white, black at the neck and tail, a red cap. */
const Crane = () => (
  <g>
    <path className="ink" d="M58 76v24M70 76l6 24M50 100h12M72 100h12" />
    <path className="paper" d="M30 62q14-24 48-16 22 8 26 20-20 16-48 12-22 0-26-16Z" />
    <path className="c7" d="M92 58q18 4 26 22-20-2-30-12Z" />
    <path className="k7" strokeWidth="9" d="M40 58Q20 44 28 22" />
    <path className="paper" d="M28 10a12 12 0 1 0 .1 0Z" />
    <path className="c6" d="M22 12q6-8 14 0Z" />
    <path className="k9" strokeWidth="4" d="M18 24 0 34" />
    <path className="ink" d="M24 20h.1M50 60q20-4 36 6" />
  </g>
)
const flyer = (x: number, y: number, s: number, on: Thing['on']): Thing => ({
  x, y, w: 150 * s, h: 80 * s, on, move: 'drift',
  Draw: () => (
    <g transform={`scale(${s})`}>
      <path className="paper" d="M56 44C40 18 18 8 2 10q22 14 34 42ZM70 42C80 16 108 0 140 4q-34 18-48 46Z" />
      <path className="paper" d="M20 50q26-14 58-10l34 6q-30 16-58 12Z" />
      <path className="k7" strokeWidth="4" d="M2 10q10 2 16 10M140 4q-14 2-24 10M112 46l30 6M20 50 4 46" />
      <path className="c6" d="M10 42a5 5 0 1 0 .1 0Z" />
    </g>
  ),
})
const cloud = (x: number, y: number, w: number, on: Thing['on'] = 'mid', move: Thing['move'] = 'drift'): Thing => ({
  x, y, w, h: w * 0.3, on, move,
  Draw: () => <path className="paper w4-mist" opacity="0.85" d={wisp(0, w * 0.27, w)} />,
})

const things: readonly Thing[] = [
  flyer(500, 250, 0.7, 'far'), flyer(1300, 300, 1, 'mid'),
  cloud(200, 380, 260), cloud(1600, 330, 320),
  { x: 1114, y: 760, w: 110, h: 90, on: 'mid', move: 'bob', Draw: () => <path className="paper" opacity="0.85" d="M10 70a22 22 0 0 1 16-36 26 26 0 0 1 44-10 24 24 0 0 1 32 30 18 18 0 0 1-14 30H24Z" /> },
  // The crane and its nest on an old pine.
  {
    x: 60, y: 690, w: 240, h: 300, move: 'sway', word: '松树',
    Draw: () => (
      <g>
        <path className="k7" strokeWidth="24" d="M100 300q-16-80 20-130t-6-110" />
        <path className="k7" strokeWidth="13" d="M122 176q40-6 70-30M112 120Q70 116 50 86" />
        <path className="c8" d={pad(52, 90, 58) + pad(184, 148, 54) + pad(160, 208, 40) + pad(70, 200, 44)} />
      </g>
    ),
  },
  { x: 108, y: 456, w: 130, h: 108, move: 'hop', word: '鸟', Draw: () => (
    <g>
      <g transform="translate(6 -8)"><Crane /></g>
      <path className="c7" d="M14 88h104q-12 22-52 20T14 88Z" />
      <path className="k4" strokeWidth="4" d="M10 90l30 10M50 92l-22 12M70 94l28 8M118 88l-32 12M56 106l26-10" />
    </g>
  ) },
  // The mountain gate.
  { x: 660, y: 472, w: 134, h: 62, word: '欢迎', Draw: () => (
    <g>
      <path className="c7" d="M2 4h130v54H2z" /><path className="k9" strokeWidth="3" d="M9 11h116v40H9z" />
      <text className="han paper" x="67" y="43" fontSize="34">欢迎</text>
    </g>
  ) },
  lantern(586, 580, '灯笼'), lantern(808, 580), glow(571, 572), glow(793, 572),
  peach('桃花', 396, 684, 180),
  // A great bell beside the steps.
  { x: 1190, y: 684, w: 100, h: 150, word: '钟', Draw: () => (
    <g>
      <path className="k7" strokeWidth="9" d="M10 150V14M90 150V14M0 18q50-22 100 0" />
      <path className="ink" d="M50 8v22" />
      <path className="c4" d="M50 28c26 0 28 30 28 50l8 30H14l8-30c0-20 2-50 28-50Z" />
      <path className="k7" strokeWidth="4" d="M26 62h48M22 96h56M50 70v18" />
    </g>
  ) },
  // The alchemy furnace, and it never stops smoking.
  { x: 1310, y: 678, w: 160, h: 170, word: '药', Draw: () => (
    <g>
      <path className="k7" strokeWidth="16" d="M44 124 30 164M116 124l14 40M80 134v28" />
      <path className="c6" d="M56 164q4-30 14-30 0 16 10 18 0-22 14-28 2 24 10 40Z" /><path className="lamp" d="M68 164q4-18 12-18 6 4 6 18Z" />
      <path className="c7" d="M20 62h120q8 70-60 76-68-6-60-76Z" />
      <path className="k7" strokeWidth="10" d="M22 72C-2 60 0 100 28 100M138 72c24-12 22 28-6 28" />
      <path className="c4" d="M12 50h136v16H12zM36 50q6-30 44-30t44 30Z" />
      <circle className="c6" cx="80" cy="16" r="10" />
      <path className="k4" strokeWidth="5" d="M28 76h104M80 90a16 16 0 1 0 .1 0M80 99a7 7 0 1 0 7 7" />
      <path className="k4" strokeWidth="9" d="M44 92h.1M116 92h.1M48 112h.1M112 112h.1" />
    </g>
  ) },
  smoke(1360, 520, 70), smoke(1384, 462, 96), smoke(1352, 404, 120), glow(1335, 690, 110),
  herbs(1616, 662, '草'), herbs(1762, 660, '菜'),
  peach(undefined, 1886, 674, 140),
  // The rack of practice swords.
  { x: 2030, y: 646, w: 130, h: 124, word: '剑', Draw: () => (
    <g>
      <path className="k7" strokeWidth="9" d="M12 122V46M118 122V46M4 62h122M4 104h122" />
      {[34, 65, 96].map((x) => (
        <g key={x}>
          <path className="c1" d={`M${x - 6} 40h12v62l-6 16-6-16z`} />
          <path className="k7" strokeWidth="3" d={`M${x - 6} 40h12v62l-6 16-6-16zM${x} 44v56`} />
          <path className="k7" strokeWidth="9" d={`M${x} 14v20`} />
          <path className="k6" strokeWidth="10" d={`M${x - 13} 36h26`} />
          <path className="k6" strokeWidth="4" d={`M${x} 10q10 2 9 18`} />
          <circle className="c6" cx={x} cy="9" r="6" />
        </g>
      ))}
    </g>
  ) },
  banner(1986, 672, '旗'), banner(2304, 672),
  // The drum that ends the lesson.
  { x: 2236, y: 652, w: 90, h: 100, word: '鼓', Draw: () => (
    <g>
      <path className="k7" strokeWidth="9" d="m18 98 18-40M72 98 54 58" />
      <path className="c6" d="M16 14q29-16 58 0 14 28 0 56-29 16-58 0-14-28 0-56Z" />
      <ellipse className="paper" cx="45" cy="42" rx="24" ry="29" />
      <path className="k4" strokeWidth="4" d="M45 27a15 15 0 1 0 .1 0" />
    </g>
  ) },
  charm(2480, 610), charm(2660, 590),
  // A stone to read, a table to drink at.
  { x: 2350, y: 688, w: 76, h: 96, word: '石头', Draw: () => (
    <g>
      <path className="c4" d="M8 96V30Q12 4 40 6t30 30l-2 60Z" />
      <path className="c8" d="M10 30q4-20 24-22-2 16-12 16t-12 6Z" />
      <path className="k7" strokeWidth="4" d="M28 36h24M26 50h28M30 64h20M28 78h22" />
    </g>
  ) },
  { x: 2650, y: 690, w: 96, h: 72, word: '茶', Draw: () => (
    <g>
      <path className="k7" strokeWidth="8" d="M18 70 26 44M78 70l-8-26" />
      <path className="c7" d="M2 36h92v12H2z" />
      <path className="c4" d="M30 36c-12-30 36-30 24 0ZM54 24l16-10-6 18ZM66 36v-12h16v12Z" />
      <path className="k9" strokeWidth="4" d="M36 20q10 6 18 0" />
    </g>
  ) },
  peach(undefined, 2844, 694, 150),
  lantern(2788, 488),
  // The little cloud somebody is riding.
  cloud(330, 326, 150, 'ground', 'bob'), cloud(1668, 392, 170, 'ground', 'bob'),
]

export const SCENE: Scene = {
  Far, Mid, Ground, Front,
  things,
  floor: FLOOR,
  spots: [
    { x: 405, y: 300, as: 'float', scale: 0.82 },
    { x: 250, y: 560, as: 'sit', scale: 0.85 },
    { x: 622, y: 410, as: 'sit', scale: 0.75 },
    { x: 832, y: 410, as: 'sit', scale: 0.75 },
    { x: 1040, y: 520, scale: 0.72 },
    { x: 1066, y: 394, scale: 0.5 },
    { x: 1752, y: 366, as: 'float', scale: 0.85 },
    { x: 2180, y: 656, scale: 1 },
    { x: 2566, y: 594, scale: 0.8 },
    { x: 2812, y: 490, as: 'sit', scale: 0.85 },
    { x: 2388, y: 600, as: 'sit', scale: 0.75 },
  ],
  weather: { petals: 3, fog: 1.2, wind: 2, meteors: 3, cloudy: 1, snow: 0.6 },
  thumb: 450,
}
