// Realm 9, Trời: above the clouds. Left to right: the pigeons' post office, the ladder down through a hole, the wind
// mills, the weather workshop, the balloon at its mooring, the rainbow slide, the sundial and the swings on the moon's
// hook, and the nest where a lightning sleeps.
import type { ReactNode } from 'react'
import type { Scene, Thing } from '../types'
import './r9.css'

const P = ({ d, c, t }: { d: string; c: string; t?: string }) => <path className={c} d={d} transform={t} />
const L = ({ d, c, w }: { d: string; c: string; w?: number }) => <path className={c} d={d} style={w ? { strokeWidth: w } : undefined} />
const C = ({ x, y, r, c }: { x: number; y: number; r: number; c: string }) => <circle className={c} cx={x} cy={y} r={r} />
const R = ({ x, y, w, h, c, r = 0 }: { x: number; y: number; w: number; h: number; c: string; r?: number }) => <rect className={c} x={x} y={y} width={w} height={h} rx={r} />

/** A cloud with a flat foot, 200 x 90, its foot's middle at (x, y). */
const CLOUD = 'M24 90C2 90-4 62 20 58c-2-24 30-36 48-20C74 6 130-2 144 36c22-14 54 0 48 24 20 4 14 30-8 30Z'
const Cloud = ({ x, y, w, c, flip }: { x: number; y: number; w: number; c: string; flip?: boolean }) => (
  <path className={c} d={CLOUD} transform={`translate(${x - w / 2} ${y - w * 0.45}) scale(${w / 200})${flip ? ' translate(200 0) scale(-1 1)' : ''}`} />
)
const Clouds = ({ at, c }: { at: readonly (readonly [number, number, number])[]; c: string }) => <>{at.map(([x, y, w], i) => <Cloud key={i} x={x} y={y} w={w} c={c} flip={i % 2 === 1} />)}</>

/** A bank of cloud across the layer: rounded humps along (x, y) points, filled to the bottom. */
const bank = (pts: readonly (readonly [number, number])[], lift: number) => {
  let d = `M${pts[0][0]} 900V${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x, y] = pts[i]
    const up = lift * (i % 3 === 0 ? 1.5 : i % 3 === 1 ? 0.8 : 1.1)
    d += `C${x0 + (x - x0) * 0.1} ${y0 - up} ${x - (x - x0) * 0.1} ${y - up} ${x} ${y}`
  }
  return `${d}V900Z`
}
const humps = (from: number, to: number, step: number, y: (i: number) => number) =>
  Array.from({ length: Math.ceil((to - from) / step) + 1 }, (_, i) => [from + i * step, y(i)] as const)

const star = (x: number, y: number, r: number) => `M${x} ${y - r}q${r * 0.2} ${r * 0.8} ${r} ${r}q${-r * 0.8} ${r * 0.2} ${-r} ${r}q${-r * 0.2} ${-r * 0.8} ${-r} ${-r}q${r * 0.8} ${-r * 0.2} ${r} ${-r}Z`
const flake = (x: number, y: number, r: number) =>
  `M${x} ${y - r}v${2 * r}M${x - 0.87 * r} ${y - r / 2}l${1.74 * r} ${r}M${x - 0.87 * r} ${y + r / 2}l${1.74 * r} ${-r}M${x - r / 4} ${y - r * 0.75}l${r / 4} ${r / 4} ${r / 4}${-r / 4}M${x - r / 4} ${y + r * 0.75}l${r / 4} ${-r / 4} ${r / 4} ${r / 4}`

/** A little floating island: grass on top, cloud hanging under it. */
const Isle = ({ x, y, w, children }: { x: number; y: number; w: number; children?: ReactNode }) => (
  <g>
    <Cloud x={x} y={y + w * 0.2} w={w * 1.25} c="c3" />
    <P c="c7" d={`M${x - w / 2} ${y}h${w}q${-w * 0.12} ${w * 0.3} ${-w * 0.36} ${w * 0.34}q${-w * 0.1} ${w * 0.18} ${-w * 0.22} 0q${-w * 0.32} ${-w * 0.06} ${-w * 0.42} ${-w * 0.34}Z`} />
    <P c="c8" d={`M${x - w / 2 - 6} ${y + 6}q4-18 24-14q${w * 0.2}-14 ${w * 0.4}-2q${w * 0.25}-12 ${w * 0.38} 2q18 0 ${18 - w * 0.02} 14Z`} />
    {children}
  </g>
)

function Far() {
  return (
    <g>
      <Clouds c="c1" at={[[140, 560, 380], [620, 590, 300], [1010, 540, 440], [1530, 575, 340], [1910, 550, 320]]} />
      <path className="c1" d={bank(humps(0, 2000, 130, (i) => 560 + ((i * 37) % 5) * 8), 40)} />
      {/* Far towers of cloud, and a mill and a balloon very small. */}
      <Clouds c="c1" at={[[330, 500, 190], [360, 455, 110], [1250, 505, 200], [1290, 450, 120]]} />
      <g>
        <P c="c2" d="M772 548l8-70h20l8 70Z" /><L c="k2" w={7} d="m766 456 48 44M814 456l-48 44" />
        <C x={1735} y={430} r={30} c="c2" /><L c="k2" w={3} d="m1715 452 14 32M1755 452l-14 32" /><R x={1724} y={484} w={22} h={14} c="c2" />
      </g>
      <path className="c2" d={bank(humps(0, 2000, 170, (i) => 640 + ((i * 53) % 7) * 7), 52)} />
    </g>
  )
}

function Mid() {
  return (
    <g>
      {/* A rainbow a long way off, and the thunderhead at the far end. */}
      <g opacity="0.55">{(['k6', 'k3', 'k8', 'k9'] as const).map((c, i) => <L key={c} c={c} w={14} d={`M${760 + i * 16} 700a${300 - i * 16} ${270 - i * 16} 0 0 1 ${600 - i * 32} 0`} />)}</g>
      <Clouds c="c2" at={[[2180, 600, 440], [2230, 510, 300], [2150, 440, 190]]} />
      <Clouds c="c3" at={[[190, 660, 340], [820, 650, 280], [1430, 670, 420], [1990, 660, 300]]} />
      <Isle x={450} y={470} w={170}>
        <R x={420} y={420} w={14} h={48} c="c7" /><C x={427} y={408} r={34} c="c8" /><C x={452} y={425} r={22} c="c8" />
        <C x={418} y={398} r={7} c="c6" /><C x={444} y={420} r={7} c="c6" />
        <P c="c5" d="M470 466v-34h38v34Z" /><P c="c6" d="m464 434 25-26 25 26Z" /><R x={481} y={446} w={14} h={14} c="lamp" />
      </Isle>
      <Isle x={1180} y={430} w={120}>
        <P c="c5" d="m1165 428 6-62h18l6 62Z" /><P c="c9" d="m1166 368 14-20 14 20Z" />
        <L c="k4" w={8} d="m1148 340 64 52M1212 340l-64 52" />
      </Isle>
      <Isle x={1760} y={500} w={190}>
        <P c="c5" d="M1700 496v-44q60-46 120 0v44Z" /><P c="c9" d="M1690 456q70-70 140 0Z" /><R x={1748} y={464} w={24} h={32} c="lamp" r={12} />
        <L c="k7" w={4} d="M1760 402v-36" /><P c="c6" d="m1760 366 40 12-40 12Z" />
      </Isle>
      <path className="c3" d={bank(humps(0, 2500, 150, (i) => 672 + ((i * 41) % 5) * 9), 56)} />
      <L c="k4" w={9} d="M90 730q34-30 70-4M520 752q40-34 82-2M1010 734q30-28 64-2M1520 750q40-32 80 0M2040 736q34-28 70 0M2330 756q30-22 60 0" />
    </g>
  )
}

/** The back edge of the walked cloud. */
const FLOOR = [[0, 726], [200, 716], [420, 724], [590, 738], [760, 724], [1000, 708], [1300, 728], [1600, 712], [1900, 730], [2100, 716], [2400, 704], [2700, 730], [3000, 714]] as const
const TOP = bank([[0, 712], [90, 704], [190, 700], [300, 704], [400, 708], [470, 696], [560, 686], [660, 694], [760, 710], [880, 696], [1000, 694], [1100, 704], [1220, 712], [1310, 714], [1420, 700], [1520, 696], [1620, 698], [1740, 708], [1860, 716], [1960, 712], [2060, 702], [2180, 706], [2290, 692], [2400, 690], [2500, 700], [2620, 714], [2720, 716], [2820, 700], [2920, 700], [3000, 700]], 24)

/** The pigeons' post office: a dovecote in the gable, a red door. */
function PostOffice() {
  return (
    <g>
      <Cloud x={196} y={728} w={360} c="c4" />
      <R x={84} y={532} w={226} h={184} c="paper" />
      <R x={84} y={532} w={226} h={14} c="c4" />
      <P c="c9" d="M58 542 197 420l139 122Z" />
      <L c="k5" w={10} d="M58 542 197 420l139 122" />
      {[[197, 468], [163, 506], [231, 506]].map(([x, y]) => <g key={x}><C x={x} y={y} r={18} c="c7" /><R x={x - 20} y={y + 14} w={40} h={6} c="c7" /></g>)}
      <R x={284} y={430} w={28} h={76} c="c7" /><R x={278} y={424} w={40} h={12} c="c6" />
      {/* A flat ledge to sit on, under the chimney. */}
      <R x={232} y={520} w={116} h={14} c="c7" r={5} />
      <R x={162} y={594} w={70} h={122} c="c6" r={35} /><C x={218} y={660} r={5} c="lamp" />
      <R x={102} y={606} w={42} h={50} c="lamp" r={21} /><R x={252} y={606} w={42} h={50} c="lamp" r={21} />
      <L c="ink" d="M123 606v50M102 632h42M273 606v50M252 632h42" />
    </g>
  )
}

/** A hole clean through the cloud, the tiny world far below, and the ladder that goes down to it. */
function Hole() {
  return (
    <g>
      <Clouds c="c4" at={[[506, 690, 170], [678, 694, 180], [590, 590, 200]]} />
      <ellipse className="c4" cx="590" cy="636" rx="142" ry="100" />
      <ellipse className="c9" cx="590" cy="632" rx="118" ry="80" />
      {/* Fields, a river, roofs and a road, all very small. */}
      <P c="c8" d="M480 604q30-44 90-52 62-4 96 24l-28 18-42-8-30 20-44-10Z" />
      <P c="c3" d="m492 650 40-22 30 14-36 30q-24-6-34-22ZM636 616l38 4 24 24-36 12Z" />
      <P c="c8" d="M556 710q4-34 40-44t88-6q-20 46-72 52-32 4-56-2Z" />
      <L c="k1" w={9} d="M478 626q52-4 80 16t64 2q30-20 84-10" />
      <L c="k5" w={3} d="M520 690q30-30 34-52t40-44q20-10 24-36" />
      {[[522, 606], [540, 612], [640, 584], [656, 592], [620, 678], [508, 660]].map(([x, y]) => <g key={x}><R x={x} y={y} w={11} h={8} c="paper" /><P c="c6" d={`m${x - 3} ${y} 9-9 9 9Z`} /></g>)}
      <Cloud x={520} y={690} w={60} c="c1" /><Cloud x={668} y={576} w={54} c="c1" />
      <ellipse className="k5" cx="590" cy="636" rx="128" ry="88" style={{ strokeWidth: 26 }} />
      <Clouds c="c5" at={[[474, 690, 110], [722, 670, 100], [650, 730, 130], [520, 736, 120]]} />
      {/* The ladder gets narrower as it goes down. */}
      <L c="k7" w={9} d="M552 462 576 668M628 462 604 668" />
      <L c="k7" w={6} d="M556 494h68M559 522h62M562 550h56M566 578h48M569 604h42M572 628h36M574 650h32" />
      <Cloud x={590} y={484} w={130} c="c5" />
    </g>
  )
}

/** Flags on a string from the post office chimney to the first wind sock. */
function Bunting() {
  return (
    <g>
      <L c="k7" w={3} d="M312 426Q514 540 720 530" />
      {([['c6', 342, 439], ['c8', 390, 462], ['lamp', 438, 484], ['c9', 640, 529], ['c3', 686, 529]] as const).map(([c, x, y]) => <P key={x} c={c} d={`M${x} ${y}l26 8-18 28Z`} />)}
    </g>
  )
}

function Mill({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <g>
      <P c="paper" d={`M${x - 38} ${y}l14 ${-h}h48l14 ${h}Z`} />
      <P c="c4" d={`M${x + 8} ${y}l-2 ${-h}h18l14 ${h}Z`} />
      <P c="c6" d={`M${x - 34} ${y - h}q34-44 68 0Z`} />
      <R x={x - 11} y={y - 40} w={22} h={40} c="c7" r={11} />
      <R x={x - 8} y={y - h + 40} w={16} h={18} c="lamp" r={8} />
    </g>
  )
}

/** The weather workshop: a striped awning, a shelf of bottled weather, a long table. */
function Workshop() {
  const stripes = Array.from({ length: 8 }, (_, i) => 1052 + i * 42)
  return (
    <g>
      <Cloud x={1210} y={730} w={420} c="c4" />
      <R x={1062} y={538} w={318} h={178} c="c2" />
      <R x={1062} y={586} w={318} h={9} c="c7" /><R x={1062} y={640} w={318} h={9} c="c7" />
      {[1082, 1124, 1166, 1208].map((x, i) => (
        <g key={x}>
          <R x={x} y={552} w={30} h={34} c="paper" r={9} /><R x={x + 6} y={545} w={18} h={8} c="c7" />
          {i === 0 ? <C x={x + 15} y={571} r={9} c="lamp" /> : i === 1 ? <Cloud x={x + 15} y={578} w={24} c="c1" /> : i === 2 ? <L c="k9" w={4} d={`M${x + 9} 564l-3 10M${x + 19} 562l-3 10M${x + 26} 570l-2 8`} /> : <P c="lamp" d={`M${x + 17} 558l-9 14h8l-3 11 11-16h-8Z`} />}
        </g>
      ))}
      <L c="k7" w={10} d="M1060 716V520M1380 716V520" />
      <P c="paper" d="M1040 526q180-52 360 0v8H1040Z" />
      {stripes.map((x, i) => <P key={x} c={i % 2 ? 'paper' : 'c9'} d={`M${x} 510h42v30q-21 24-42 0Z`} />)}
      <R x={1150} y={474} w={136} h={48} c="paper" r={10} /><text className="han c7" x="1218" y="511" fontSize="38">天气</text>
      <R x={1090} y={654} w={220} h={14} c="c7" r={4} /><L c="k7" w={8} d="M1104 668v46M1296 668v46" />
      <P c="paper" d="M1130 654l8-18 20 6 2 12Z" />
      <L c="k9" w={3} d={`${flake(1195, 640, 13)}${flake(1228, 646, 8)}`} />
      <R x={1336} y={468} w={24} h={44} c="c7" />
    </g>
  )
}

/** The rainbow slide, from a high cloud down to the walk. */
function Slide() {
  const BANDS = ['k6', 'k3', 'k5', 'k8', 'k9'] as const
  return (
    <g>
      <L c="k7" w={8} d="M1706 718 1736 500M1760 718 1788 500" />
      <L c="k7" w={5} d="M1712 678h53M1718 636h53M1724 594h53M1730 552h52" />
      {BANDS.map((c, i) => <L key={c} c={c} w={c === 'k5' ? 13 : 14} d={`M1782 ${500 + i * 13}C${1888 - i * 4} ${500 + i * 13} ${1890 - i * 4} ${680 + i * 9} ${1988} ${680 + i * 9}`} />)}
      <Cloud x={1756} y={520} w={150} c="c5" />
      <Cloud x={1984} y={738} w={120} c="c4" />
      <L c="k7" w={6} d="M1700 500v-44M1812 494v-38" />
      <C x={1700} y={452} r={9} c="lamp" /><C x={1812} y={452} r={9} c="lamp" />
    </g>
  )
}

/** The hook of the moon, high up, with two swings. */
function Swings() {
  return (
    <g>
      <L c="k4" w={3} d="M2236 0v196" />
      <L c="k7" w={5} d="M2176 318 2156 652M2222 338l-14 314M2262 340l20 254M2306 322l26 272" />
      <R x={2140} y={652} w={86} h={13} c="c6" r={6} /><R x={2268} y={594} w={80} h={13} c="c9" r={6} />
    </g>
  )
}

/** Sticks, storm cloud and one very tired lightning's bed. */
function Nest() {
  return (
    <g>
      <Cloud x={2640} y={742} w={470} c="c4" />
      <Clouds c="c3" at={[[2500, 700, 190], [2790, 704, 200], [2650, 676, 230]]} />
      <P c="c7" d="M2506 640q134 108 284 0-8 70-70 90h-140q-64-22-74-90Z" />
      <L c="k4" w={6} d="M2524 664q80 40 160 30M2560 704q90 24 190-20M2494 632l62 40M2800 628l-60 46M2530 690l-30-4M2770 692l30-8M2600 722l80-14" />
      <ellipse className="c2" cx="2648" cy="648" rx="132" ry="26" />
      <L c="k7" w={8} d="M2506 642q140 56 286-2M2520 628l-34-26M2780 626l36-30M2540 652l-44 8" />
      <L c="k7" w={7} d="M2900 716V556" />
      <L c="k7" w={4} d="M2900 566h46" />
    </g>
  )
}

function Ground() {
  return (
    <g>
      <path className="c4" d={TOP} transform="translate(0 -10)" />
      <path className="c5" d={TOP} />
      <PostOffice />
      {/* A low roll of cloud in front of the doorsteps. */}
      <Clouds c="c5" at={[[70, 742, 170], [350, 738, 130], [800, 738, 180], [1010, 732, 130], [1420, 736, 150], [2090, 734, 140], [2420, 736, 180], [2960, 738, 190]]} />
      <Hole />
      <Bunting />
      <Cloud x={800} y={722} w={170} c="c4" />
      <Mill x={800} y={706} h={186} /><Mill x={962} y={712} h={132} />
      <Cloud x={962} y={728} w={130} c="c5" />
      <L c="k7" w={7} d="M720 718V528M1024 712V560" />
      <Workshop />
      {/* The balloon's ropes and mooring post. */}
      <L c="k7" w={3.4} d="M1520 498 1478 646M1520 498l42 148" />
      <L c="k7" w={4} d="M1568 690q34 36 74 6" /><R x={1636} y={660} w={16} h={60} c="c7" r={5} />
      <Cloud x={1520} y={736} w={190} c="c4" />
      <Slide />
      {/* The sundial's pedestal. */}
      <P c="c2" d="M2046 716l12-44h36l12 44Z" /><R x={2034} y={712} w={84} h={12} c="c3" r={4} />
      <Swings />
      <Nest />
      <L c="k4" w={7} d="M40 776q26-18 54-2M320 790q30-22 62 0M770 772q24-16 52 0M930 800q30-20 60-2M1130 764q28-18 56 0M1360 796q30-22 62 0M1660 770q24-16 50 0M1860 800q30-20 60-2M2140 780q30-22 62 0M2400 786q24-16 50 0M2830 780q28-18 58 0" />
    </g>
  )
}

function Front() {
  return (
    <g>
      <Clouds c="c3" at={[[40, 930, 340], [560, 940, 250], [1120, 936, 300], [1780, 934, 260], [2360, 942, 320], [3000, 928, 300], [3380, 934, 260]]} />
      <Clouds c="c4" at={[[230, 950, 280], [860, 952, 260], [1450, 956, 320], [2080, 954, 250], [2680, 954, 300], [3190, 950, 240]]} />
      <L c="k3" w={6} d="M170 896q22-16 46 0M820 900q22-16 46 0M1420 902q26-18 54 0M2040 900q22-14 44 0M2650 898q22-16 46 0" />
    </g>
  )
}

// ---------- things ----------

const Pigeon = ({ flip }: { flip?: boolean }) => () => (
  <g transform={flip ? 'translate(64 0) scale(-1 1)' : undefined}>
    <L c="k6" w={4} d="M28 48v12M40 48v12" />
    <P c="c9" d="M8 34q4-10 14-8 2-20 18-20t18 18q0 24-24 26-22 0-26-16Z" />
    <P c="c1" d="M16 32q18-6 30 4-12 16-30-4Z" />
    <P c="c3" d="m56 18 8 4-9 5Z" /><C x={46} y={18} r={3.4} c="paper" /><C x={47} y={18} r={1.8} c="c7" />
  </g>
)
const Envelope = () => (
  <g>
    <P c="paper" d="M20 14Q4 0 2 8q4 14 20 18ZM56 14q16-14 18-6-4 14-20 18Z" />
    <R x={18} y={14} w={40} h={28} c="paper" r={3} /><L c="ink" d="M18 16l20 15 20-15" /><C x={38} y={32} r={5} c="c6" />
  </g>
)
const Mailbox = () => (
  <g>
    <R x={28} y={50} w={12} h={50} c="c7" />
    <P c="c6" d="M8 60V30Q8 6 34 6t26 24v30Z" /><R x={18} y={30} w={32} h={6} c="paper" r={3} />
    <text className="han paper" x="34" y="56" fontSize="18">信</text>
  </g>
)
const PostSign = () => (
  <g>
    <R x={2} y={6} w={100} h={52} c="c7" r={10} /><R x={8} y={12} w={88} h={40} c="paper" r={6} />
    <text className="han c7" x="52" y="44" fontSize="34">邮局</text>
  </g>
)
/** The blades turn about the middle of their box. */
const Sails = ({ s, cloth }: { s: number; cloth: string }) => () => (
  <g transform={`scale(${s / 160})`}>
    {[0, 90, 180, 270].map((a) => (
      <g key={a} transform={`rotate(${a} 80 80)`}><L c="k7" w={6} d="M80 80V6" /><P c={cloth} d="M84 10h26l-4 52H84Z" /></g>
    ))}
    <C x={80} y={80} r={11} c="c7" />
  </g>
)
const Sock = ({ c }: { c: string }) => () => (
  <g>
    <P c={c} d="M4 4l72 14v24L4 56Z" /><P c="paper" d="M22 8l18 4v36l-18 4ZM58 15l18 3v24l-18 3Z" />
    <L c="k7" w={4} d="M4 2v56" />
  </g>
)
const Vane = () => (
  <g>
    <C x={32} y={34} r={6} c="c7" /><L c="k7" w={5} d="M32 34v28M8 34h44" />
    <P c="c6" d="m48 24 16 10-16 10ZM2 22h16v24H2l8-12Z" />
    <P c="c9" d="M32 8q14 8 0 22-14-14 0-22Z" />
  </g>
)
const Scissors = () => (
  <g>
    <P c="paper" d="M18 6 58 62l-8 8L8 14ZM76 6 36 62l8 8 42-56Z" />
    <L c="k7" w={3} d="m14 10 40 56M80 10 40 66" />
    <circle className="k6" cx="30" cy="88" r="14" style={{ strokeWidth: 9 }} /><circle className="k6" cx="64" cy="88" r="14" style={{ strokeWidth: 9 }} />
    <L c="k6" w={9} d="m38 76 14-14M56 76 42 62" /><C x={47} y={61} r={5} c="c7" />
  </g>
)
const Flake = ({ r }: { r: number }) => () => (
  <g>
    <L c="k9" w={2} d={`M${r + 6} 0v12`} />
    <C x={r + 6} y={r + 12} r={r + 4} c="paper" />
    <L c="k9" w={4} d={flake(r + 6, r + 12, r)} />
  </g>
)
const Puff = () => <Cloud x={35} y={44} w={66} c="paper" />
const Balloon = () => (
  <g>
    <P c="c6" d="M120 4C190 4 236 52 236 118c0 62-60 106-90 142H94C64 224 4 180 4 118 4 52 50 4 120 4Z" />
    <P c="paper" d="M120 4c-42 0-66 52-66 114s28 104 52 142h28c24-38 52-80 52-142S162 4 120 4Z" />
    <P c="c3" d="M120 4c-18 0-30 52-30 114s14 108 22 142h16c8-34 22-80 22-142S138 4 120 4Z" />
    <L c="k9" w={12} d="M10 140q110 46 220 0" />
    <R x={92} y={256} w={56} h={14} c="c7" r={4} />
    <L c="k7" w={3} d="M98 270l22 26M142 270l-22 26" />
  </g>
)
const Basket = () => (
  <g>
    <P c="c7" d="M6 14h108l-10 56H16Z" />
    <L c="k4" w={4} d="M14 32h92M18 50h84M34 18l4 48M60 18v48M86 18l-4 48" />
    <R x={0} y={6} w={120} h={14} c="c3" r={7} />
    <C x={20} y={48} r={11} c="c2" /><C x={100} y={48} r={11} c="c2" />
  </g>
)
const Pennant = ({ c }: { c: string }) => () => (
  <g>
    <P c={c} d="M4 2h52L30 62Z" /><C x={30} y={18} r={9} c="paper" />
  </g>
)
const RainbowSign = () => (
  <g transform="scale(0.89)">
    <R x={50} y={44} w={12} h={46} c="c7" />
    <R x={4} y={2} w={104} h={50} c="paper" r={12} />
    <text className="han c7" x="56" y="39" fontSize="32">彩虹</text>
  </g>
)
const Sundial = () => (
  <g>
    <ellipse className="c3" cx="56" cy="56" rx="54" ry="22" /><ellipse className="paper" cx="56" cy="50" rx="54" ry="22" />
    <L c="ink" d="M56 32v7M24 40l8 4M10 54h10M24 66l8-4M88 40l-8 4M102 54H92M88 66l-8-4M56 70v-6" />
    <P c="c7" d="M56 50V4l30 48Z" />
  </g>
)
const MoonHook = () => (
  <g>
    <P c="lamp" d="M96 6C40 4 4 46 8 94s52 76 100 60c24-8 40-26 46-46-20 18-52 22-76 6C42 92 44 36 96 6Z" />
    <C x={38} y={74} r={8} c="c3" /><C x={58} y={130} r={11} c="c3" />
    <L c="ink" d="M24 96q8 8 18 0M26 112q8 6 14 0" />
  </g>
)
/** Sound asleep, mouth open, in yellow. */
const Sleeper = () => (
  <g>
    <P c="lamp" d="M74 6 140 4l-28 46h36L42 126l24-58H32Z" />
    <L c="ink" w={4} d="M70 34q8 8 16 0M100 32q8 8 16 0" />
    <ellipse className="c7" cx="94" cy="49" rx="7" ry="8" />
    <ellipse className="c6" cx="64" cy="46" rx="7" ry="4" /><ellipse className="c6" cx="122" cy="44" rx="7" ry="4" />
  </g>
)
const Zed = () => <L c="k5" w={6} d="M6 40h24L6 64h24M36 8h22L36 30h22" />
const StormCloud = () => (
  <g>
    <Cloud x={110} y={104} w={216} c="c2" />
    <Cloud x={124} y={104} w={140} c="c3" />
    <L c="ink" d="M82 80q8 6 16 0M126 80q8 6 16 0M104 94q8-6 16 0" />
  </g>
)
const Lantern = () => (
  <g transform="scale(1.28)">
    <L c="k7" w={3} d="M24 0v12" />
    <ellipse className="c6" cx="24" cy="36" rx="22" ry="24" /><L c="k3" w={3} d="M24 12v48M13 15q-9 21 0 42M35 15q9 21 0 42" />
    <R x={13} y={8} w={22} h={8} c="c7" r={2} /><R x={13} y={57} w={22} h={8} c="c7" r={2} />
    <L c="k3" w={4} d="M24 65v12" />
  </g>
)
const Glow = () => <><ellipse className="lamp" cx="30" cy="30" rx="30" ry="30" opacity="0.28" /><ellipse className="lamp" cx="30" cy="30" rx="16" ry="16" opacity="0.5" /></>
const Twinkles = () => <><P c="lamp" d={star(20, 24, 16)} /><P c="lamp" d={star(66, 58, 11)} /><P c="lamp" d={star(94, 16, 13)} /></>
const Wisp = () => (
  <g>
    <Cloud x={90} y={76} w={170} c="paper" />
    <L c="ink" d="M62 56q8 6 16 0M104 56q8 6 16 0M86 66q5 5 10 0" />
  </g>
)
/** A paper kite on its way up. */
const Kite = () => (
  <g>
    <L c="k7" w={2} d="M50 70Q40 150 4 196" />
    <P c="c6" d="M50 4 90 40 50 92 10 40Z" /><P c="c3" d="M50 4 90 40H10Z" />
    <L c="k7" w={3} d="M50 4v88M10 40h80" />
    <L c="k9" w={3} d="M52 92q20 18 4 34t6 34" /><P c="c9" d="m48 116 18 8-16 8ZM54 146l18 6-14 10Z" />
  </g>
)

const Birds = () => (
  <g>
    {([[0, 18, 1], [46, 4, 0.8], [58, 40, 0.9], [104, 22, 0.7]] as const).map(([x, y, k]) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
        <L c="k2" w={7} d="M2 14q14-18 24 0 10-18 24 0" />
      </g>
    ))}
  </g>
)
/** Somebody built a snowman out of cloud. */
const CloudMan = () => (
  <g>
    <C x={36} y={72} r={28} c="paper" /><C x={36} y={34} r={20} c="paper" />
    <C x={29} y={30} r={3} c="c7" /><C x={43} y={30} r={3} c="c7" /><P c="c3" d="m36 36 22 4-22 5Z" />
    <L c="k6" w={8} d="M20 50q16 10 32 0M46 54l6 18" />
    <P c="c9" d="M20 18 26 2h20l6 16Z" />
    <L c="k7" w={4} d="M10 70 0 52M62 70l10-18" />
  </g>
)
const PaperPlane = () => (
  <g>
    <P c="paper" d="M4 26 96 4 46 56 38 36Z" /><P c="c2" d="M38 36 96 4 46 56Z" />
  </g>
)
const Spark = () => <><P c="lamp" d="m28 2-18 30h14L12 58l34-36H30L42 2Z" /><P c="lamp" d={star(60, 46, 9)} /></>

const things: Thing[] = [
  { x: 146, y: 592, w: 104, h: 60, Draw: PostSign, word: '邮局' },
  { x: 332, y: 726, w: 68, h: 100, Draw: Mailbox, word: '信箱' },
  { x: 100, y: 478, w: 64, h: 62, move: 'hop', Draw: Pigeon({}), word: '鸟' },
  { x: 370, y: 724, w: 64, h: 62, move: 'hop', Draw: Pigeon({ flip: true }) },
  { x: 372, y: 416, w: 76, h: 48, move: 'bob', Draw: Envelope, word: '信' },
  { x: 36, y: 372, w: 76, h: 48, move: 'bob', Draw: Envelope },
  { x: 528, y: 680, w: 124, h: 72, Draw: () => null, word: '世界' },
  { x: 706, y: 614, w: 188, h: 188, move: 'turn', Draw: Sails({ s: 188, cloth: 'c9' }) },
  { x: 896, y: 646, w: 132, h: 132, move: 'turn', Draw: Sails({ s: 132, cloth: 'c6' }) },
  { x: 720, y: 588, w: 80, h: 60, move: 'flap', Draw: Sock({ c: 'c6' }), word: '风' },
  { x: 1024, y: 620, w: 80, h: 60, move: 'flap', Draw: Sock({ c: 'c8' }) },
  { x: 990, y: 562, w: 64, h: 62, move: 'sway', Draw: Vane },
  { x: 1320, y: 716, w: 92, h: 104, Draw: Scissors, word: '剪刀' },
  { x: 1074, y: 618, w: 64, h: 70, move: 'bob', Draw: Flake({ r: 24 }), word: '雪' },
  { x: 1290, y: 612, w: 50, h: 56, move: 'bob', Draw: Flake({ r: 17 }) },
  { x: 1313, y: 470, w: 70, h: 52, move: 'puff', Draw: Puff },
  { x: 1400, y: 500, w: 240, h: 298, move: 'sway', Draw: Balloon, word: '气球' },
  { x: 1460, y: 712, w: 120, h: 70, Draw: Basket },
  { x: 1614, y: 660, w: 60, h: 64, move: 'flap', Draw: Pennant({ c: 'c8' }) },
  { x: 1794, y: 730, w: 100, h: 80, Draw: RainbowSign, word: '彩虹' },
  { x: 2020, y: 678, w: 112, h: 80, Draw: Sundial, word: '时间' },
  { x: 2160, y: 346, w: 160, h: 166, Draw: MoonHook, word: '月亮' },
  { x: 2566, y: 634, w: 160, h: 130, move: 'hop', Draw: Sleeper, word: '闪电' },
  { x: 2714, y: 500, w: 62, h: 68, move: 'puff', Draw: Zed },
  { x: 2430, y: 392, w: 220, h: 108, move: 'bob', Draw: StormCloud, word: '云' },
  { x: 2914, y: 646, w: 62, h: 98, move: 'sway', Draw: Lantern, word: '灯笼' },
  { x: 290, y: 612, w: 60, h: 60, move: 'glow', Draw: Glow },
  { x: 2070, y: 420, w: 110, h: 76, move: 'glow', Draw: Twinkles },
  { x: 760, y: 330, w: 180, h: 90, on: 'mid', move: 'drift', Draw: Wisp },
  { x: 1900, y: 360, w: 100, h: 200, on: 'mid', move: 'bob', Draw: Kite },
  { x: 180, y: 300, w: 160, h: 64, on: 'mid', move: 'drift', Draw: Birds },
  { x: 1030, y: 716, w: 74, h: 102, move: 'hop', Draw: CloudMan },
  { x: 1660, y: 300, w: 100, h: 60, move: 'bob', Draw: PaperPlane },
  { x: 2780, y: 610, w: 72, h: 62, move: 'glow', Draw: Spark },
]

export const SCENE: Scene = {
  Far,
  Mid,
  Ground,
  Front,
  things,
  floor: FLOOR,
  spots: [
    { x: 306, y: 524, as: 'sit' },
    { x: 590, y: 448, as: 'sit' },
    { x: 1105, y: 508, as: 'sit' },
    { x: 1520, y: 690, as: 'peek' },
    { x: 1752, y: 488, as: 'stand' },
    { x: 1900, y: 592, as: 'sit' },
    { x: 2183, y: 658, as: 'sit' },
    { x: 2308, y: 600, as: 'sit' },
    { x: 2515, y: 642, as: 'sit' },
    { x: 2540, y: 318, as: 'float' },
    { x: 440, y: 330, as: 'float' },
    { x: 860, y: 330, as: 'float' },
  ],
  air: 'sky',
  weather: { wind: 4, snow: 1.5, storm: 1, rain: 0.8, petals: 1, meteors: 1.5 },
  thumb: 1060,
}
