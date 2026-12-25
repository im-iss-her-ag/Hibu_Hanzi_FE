// Công ty Trách nhiệm Vô hạn Mực: the office cut open like a doll's house. The squids walk on the ground floor, whose
// rooms run reception, open office, meeting room, pantry, lift, server room and the boss; then the yard with the
// bicycle shed, the bench, the billboard and a little house with a water tank. Somebody always stays late.
import type { ReactNode } from 'react'
import type { Scene } from '../types'
import './r3.css'

const every = (n: number, f: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => f(i))
const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`
/** A block of windows as two paths: the dark ones and the lit ones, by a fixed pattern. */
function Windows({ x, y, cols, rows, w = 12, h = 14, gx = 24, gy = 30, seed = 0, off }: { x: number; y: number; cols: number; rows: number; w?: number; h?: number; gx?: number; gy?: number; seed?: number; off: string }) {
  let dark = '', lit = ''
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const d = box(x + c * gx, y + r * gy, w, h)
      if ((c * 7 + r * 13 + seed * 5) % 11 < 4) lit += d
      else dark += d
    }
  }
  return <><path className={off} d={dark} /><path className="lamp" d={lit} /></>
}

// ---------- far and middle: a city where somebody is still working ----------

/** [x, width, top] */
const TOWERS = [[0, 110, 300], [130, 90, 170], [240, 130, 250], [395, 70, 110], [480, 150, 330], [650, 100, 190], [770, 120, 280], [910, 80, 130], [1010, 140, 240], [1170, 100, 320], [1290, 90, 150], [1400, 140, 230], [1560, 80, 110], [1660, 130, 270], [1810, 110, 190], [1930, 70, 300]] as const
function Far() {
  return (
    <>
      {TOWERS.map(([x, w, top], i) => (
        <g key={x}>
          <path className="c1" d={i % 3 === 0 ? `M${x} 900V${top + 30}l${w / 2}-34 ${w / 2} 34V900z` : box(x, top, w, 900 - top)} />
          {i % 4 === 1 && <path className="k1" strokeWidth="5" d={`M${x + w / 2} ${top}v-44`} />}
          <Windows x={x + 14} y={top + 36} cols={Math.floor((w - 16) / 24)} rows={9} seed={i} off="c2" w={10} h={12} />
        </g>
      ))}
    </>
  )
}

const BLOCKS = [[0, 190, 420], [230, 130, 340], [420, 240, 470], [700, 160, 300], [900, 220, 430], [1160, 150, 260], [1350, 260, 460], [1650, 130, 330], [1820, 200, 250], [2070, 170, 440], [2280, 220, 350]] as const
function Mid() {
  return (
    <>
      {BLOCKS.map(([x, w, top], i) => (
        <g key={x}>
          <path className="c2" d={box(x, top, w, 900 - top)} />
          <path className="c1" d={box(x - 6, top - 12, w + 12, 14)} />
          <Windows x={x + 18} y={top + 24} cols={Math.floor((w - 20) / 34)} rows={7} gx={34} gy={40} w={20} h={22} seed={i + 3} off="c1" />
        </g>
      ))}
      {/* A water tank and an antenna up on the roofs, a cafe sign that never closes. */}
      <path className="c7" d="M262 300h56v32h-56zM268 332h8v10h-8zM304 332h8v10h-8z" /><path className="c6" d="M260 302l30-20 30 20z" />
      <path className="k6" strokeWidth="5" d="M1905 250v-80M1885 190h40M1892 215h26" />
      <path className="c9" d="M1190 210h92v38h-92z" /><text className="han paper" x="1236" y="238" fontSize="28">咖啡</text>
      {[80, 640, 1100, 1600, 2250, 2400].map((x, i) => {
        const y = 610 - (i % 3) * 30
        return <g key={x}><path className="c7" d={box(x - 7, y, 14, 300)} /><circle className="c8" cx={x - 34} cy={y} r="42" /><circle className="c8" cx={x + 34} cy={y - 8} r="46" /><circle className="c8" cx={x} cy={y - 44} r="50" /></g>
      })}
    </>
  )
}

// ---------- the office, cut open ----------

/** Wall of a room: a flat fill from the slab above to the slab below. */
const Room = ({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) => <path className={c} d={box(x, y, w, h)} />
/** A floor slab, the thick teal line of the doll's house. */
const Slab = ({ x, y, w }: { x: number; y: number; w: number }) => <path className="c6" d={box(x, y, w, 18)} />
/** A desk with a screen, seen from the side. */
const Desk = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="c7" d="M0-52h96v10H0zM8-42h8v42H8zM80-42h8v42h-8z" />
    <path className="c6" d="M26-94h44v34H26zM44-60h8v8h-8zM34-54h28v3H34z" />
    <path className="lamp" d="M31-89h34v24H31z" />
  </g>
)
const Chair = ({ x, y }: { x: number; y: number }) => <path className="c9" d={`M${x} ${y - 66}q0-10 10-10h14q10 0 10 10v30H${x}zM${x - 4} ${y - 34}h42v10H${x - 4}zM${x + 14} ${y - 24}h6v18h-6zM${x + 2} ${y - 8}h30v8h-30z`} />
const Pot = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="c8" d="M-4-30c-30-4-34-36-22-44 8 6 14 14 18 26-6-26 4-48 14-48 10 8 8 32 0 48 6-16 18-24 28-24 2 18-10 38-30 42z" />
    <path className="c9" d="M-18-32h36l-6 32h-24z" />
  </g>
)

function Ground() {
  return (
    <>
      {/* The yard outside, then the floor of the office. */}
      <path className="c5" d="M0 660h3000v240H0z" />
      <path className="c3" opacity="0.55" d="M2150 672h850v60H2150z" />
      <path className="k6" strokeWidth="3" opacity="0.35" d="M0 704h2150M0 764h2150M0 830h2150M120 660l-60 240M420 660l-40 240M740 660l-10 240M1060 660l20 240M1400 660l40 240M1720 660l60 240M2040 660l80 240" />
      <ellipse className="c9" opacity="0.45" cx="180" cy="678" rx="130" ry="12" />

      {/* Back walls, storey by storey. */}
      <Room x={0} y={470} w={350} h={190} c="c3" />
      <Room x={350} y={470} w={350} h={190} c="c4" />
      <Room x={700} y={470} w={340} h={190} c="c3" />
      <Room x={1040} y={470} w={290} h={190} c="c4" />
      <Room x={1330} y={150} w={150} h={510} c="c2" />
      <Room x={1480} y={470} w={290} h={190} c="c2" />
      <Room x={1770} y={470} w={380} h={190} c="c3" />

      <Room x={0} y={312} w={350} h={140} c="c4" />
      <Room x={350} y={312} w={350} h={140} c="c3" />
      <Room x={700} y={312} w={340} h={140} c="c4" />
      <Room x={1040} y={330} w={290} h={122} c="c3" />
      <Room x={1480} y={312} w={290} h={140} c="c4" />
      <Room x={1770} y={330} w={380} h={122} c="c4" />

      <Room x={0} y={188} w={350} h={106} c="c3" />
      <Room x={350} y={166} w={350} h={128} c="c4" />
      <Room x={1480} y={166} w={290} h={128} c="c3" />

      {/* Reception: the coral wall with the company name, a sofa, the glass front door. */}
      <path className="c9" d="M76 660V486q0-8 8-8h164q8 0 8 8v174z" />
      <path className="c7" d="M80 592h176v68H80z" /><path className="c3" d="M72 582h192v14H72z" /><path className="k6" strokeWidth="4" d="M104 610v34M140 610v34M176 610v34M212 610v34" />
      <path className="c6" d="M14 620q0-24 16-24h28q4 0 4 12v24h-48zM14 632h58v20H14zM20 652h8v8h-8zM58 652h8v8h-8z" />
      <path className="k6" strokeWidth="6" d="M278 660V496h66v164" /><path className="c4" opacity="0.8" d="M282 500h58v156h-58z" /><path className="paper" opacity="0.6" d="m288 540 20-30h10l-30 46zM312 640l24-40v20l-12 20z" />

      {/* Open office: windows onto the city, two desks, stacks of paper on the floor. */}
      {[372, 480, 588].map((x) => <g key={x}><path className="c1" d={box(x, 488, 90, 82)} /><path className="c2" d={`M${x + 6} 570v-42h22v42zm34 0v-60h24v60zm32 0v-30h16v30z`} /><path className="k6" strokeWidth="5" d={`${box(x, 488, 90, 82)}M${x + 45} 488v82`} /></g>)}
      <Desk x={372} y={660} />
      <Chair x={470} y={660} />
      <Desk x={560} y={660} />

      {/* Meeting room: glass walls, a long table, chairs at both ends. */}
      <path className="k6" strokeWidth="5" opacity="0.7" d="M706 660V480h328v180M788 480v36M952 480v36" />
      <path className="paper" opacity="0.5" d="m712 540 44-56h20l-64 82zM980 660l48-70v30l-28 40z" />
      <Chair x={722} y={660} /><Chair x={982} y={660} />
      <path className="c7" d="M762 606q0-8 10-8h196q10 0 10 8t-10 8H772q-10 0-10-8zM804 614h14v46h-14zM920 614h14v46h-14z" />
      <path className="paper" d="M790 590h34v8h-34zM900 588h26v10h-26z" /><path className="c9" d="M862 582h14v16h-14z" />

      {/* Pantry: tiles, shelf of mugs, counter. */}
      <path className="k3" strokeWidth="3" d="M1040 500h290M1040 530h290M1040 560h290M1070 470v110M1110 470v110M1150 470v110M1190 470v110M1230 470v110M1270 470v110M1310 470v110" />
      <path className="c7" d="M1052 522h120v10h-120z" />
      {[1064, 1094, 1124, 1154].map((x, i) => <path key={x} className={i % 2 ? 'c9' : 'c6'} d={`M${x} 498h16v24h-16zM${x + 16} 504h6v10h-6z`} />)}
      <path className="c7" d="M1052 592h172v68h-172z" /><path className="c3" d="M1046 582h184v12h-184z" /><path className="k6" strokeWidth="3" d="M1096 604v44M1138 604v44M1180 604v44" />

      {/* Lift shaft: cables, rails, the doors downstairs. */}
      <path className="c6" d="M1318 150l20-34h134l20 34z" /><circle className="c7" cx="1405" cy="134" r="14" />
      <path className="ink" opacity="0.6" d="M1394 150v336M1416 150v336" />
      <path className="k6" strokeWidth="4" d="M1348 150v510M1462 150v510M1348 232h114M1348 342h114" />
      <path className="c6" d="M1350 488h110v172h-110z" /><path className="c4" d="M1360 498h44v162h-44zM1408 498h44v162h-44z" /><circle className="lamp" cx="1406" cy="478" r="6" />

      {/* Server room: racks with rows of small lights. */}
      {[1500, 1592, 1684].map((x, k) => (
        <g key={x}>
          <path className="c6" d={box(x, 492, 68, 168)} />
          <path className="c2" d={every(6, (i) => box(x + 8, 502 + i * 26, 52, 14)) && Array.from({ length: 6 }, (_, i) => box(x + 8, 502 + i * 26, 52, 14)).join('')} />
          <path className="lamp" d={Array.from({ length: 6 }, (_, i) => box(x + 14 + ((i * 3 + k) % 4) * 6, 507 + i * 26, 4, 4) + box(x + 46, 507 + i * 26, 4, 4)).join('')} />
        </g>
      ))}
      <path className="ink" opacity="0.5" d="M1568 640q12 20 24 0M1660 650q12 14 24 0" />

      {/* The boss: a wide window, a big chair, a rug. */}
      <path className="c1" d="M1796 486h200v110h-200z" />
      <path className="c2" d="M1808 596v-52h30v52zM1848 596v-78h36v78zM1896 596v-40h28v40zM1934 596v-66h40v66z" />
      <path className="k6" strokeWidth="6" d="M1796 486h200v110h-200zM1896 486v110" />
      <path className="c6" d="M1856 660v-66q0-16 16-16h48q16 0 16 16v66z" />
      <path className="c7" d="M1812 608h170v14h-170zM1826 622h142v38h-142z" />
      <path className="paper" d="M1830 600h28v8h-28zM1940 596h24v12h-24z" />

      {/* Upstairs: archive, a nap, late work, a little kitchen, the printing corner. */}
      <path className="c7" d="M24 446h150v6H24zM24 408h150v6H24zM24 370h150v6H24z" />
      {[30, 48, 66, 92, 114, 140, 154].map((x, i) => <path key={x} className={['c6', 'c9', 'c8', 'c2', 'c6', 'c9', 'c8'][i]} d={`M${x} 370h14v-36h-14zM${x + 6} 408h16v-30h-16zM${x} 446h15v-34h-15z`} />)}
      <path className="c6" d="M366 452v-42h16v18h110v-12h14v36h-10v-12H376v12z" /><path className="paper" d="M384 414h38v14h-38z" /><path className="c9" d="M424 414h68v14h-68z" />
      <text className="han ink" x="460" y="372" fontSize="26" style={{ fill: '#2e2823', stroke: 'none' }}>Zzz</text>
      <Desk x={566} y={452} s={0.8} />
      <Desk x={720} y={452} s={0.8} /><Desk x={830} y={452} s={0.8} />
      <path className="paper" d="M940 340h72v52h-72z" /><path className="ink" d="M950 376l14-16 12 8 22-18M950 384h48" />
      <Desk x={1500} y={452} s={0.8} />
      <Desk x={1780} y={452} s={0.8} /><Chair x={1866} y={452} />
      <path className="c7" d="M2000 452h120v-56h-120z" /><path className="c3" d="M2006 402h52v20h-52zM2064 402h50v20h-50zM2006 428h52v18h-52zM2064 428h50v18h-50z" />
      {/* Top storey: a corner office that never turns its light off, and boxes of last year. */}
      <Desk x={36} y={294} s={0.78} />
      <path className="c7" d="M210 294v-40h54v40zM270 294v-30h46v30zM230 254v-34h40v34z" /><path className="k3" strokeWidth="4" d="M226 274h22M285 279h18M242 238h16" />
      <path className="paper" d="M372 194h90v60h-90z" /><path className="k9" strokeWidth="5" d="M384 240l18-18 14 10 30-28M446 204v14h-14" />
      <Desk x={600} y={294} s={0.78} />
      <path className="c7" d="M1500 294v-72h80v72z" /><path className="k3" strokeWidth="4" d="M1508 246h64M1508 270h64" />
      <path className="c9" d="M1510 230h10v14h-10zM1524 232h10v12h-10zM1540 230h10v14h-10zM1514 254h10v14h-10z" />
      <Desk x={1650} y={294} s={0.78} />

      {/* Lamps hung from every ceiling: pale by day, warm by night. Then what people pin up. */}
      {[[60, 470], [318, 470], [760, 470], [1012, 470], [1800, 470], [2030, 470], [120, 312], [640, 312], [760, 312], [1000, 312], [1090, 330], [1560, 312], [1900, 330], [290, 188], [690, 166], [1610, 166]].map(([x, y]) => (
        <g key={`${x} ${y}`}><path className="lamp" opacity="0.2" d={`M${x - 10} ${y + 26}h20l34 ${y < 400 ? 76 : 104}h-88z`} /><path className="ink" opacity="0.5" d={`M${x} ${y}v14`} /><path className="c6" d={`M${x - 14} ${y + 24}q0-12 14-12t14 12z`} /><path className="lamp" d={`M${x - 9} ${y + 24}q9 12 18 0z`} /></g>
      ))}
      <path className="c7" d="M262 336h56v44h-56zM1900 190h0z" /><path className="c3" d="M268 342h44v32h-44z" /><circle className="c9" cx="290" cy="358" r="9" />
      <path className="paper" d="M1190 346h48v36h-48zM1796 346h40v52h-40zM300 212h36v44h-36zM1710 348h40v30h-40z" /><path className="k9" strokeWidth="4" d="M1796 356h40M1806 370h8M1822 370h6M1806 384h8M308 226h20M308 238h14" />
      <path className="k2" strokeWidth="4" d="M1200 374l10-16 10 9 10-14M1718 366h24M1718 358h16" />
      {/* A coat somebody forgot, on its stand, and the wet floor sign nobody ever puts away. */}
      <g transform="translate(80 -208)"><path className="k7" strokeWidth="6" d="M1016 660V556M1016 566l-14-10M1016 566l14-10M1002 660h28" /><path className="c9" d="M1004 560q14-8 26 2l6 52h-22l-2-30-6 24h-10z" /></g>
      <path className="c9" opacity="0.9" d="M1262 700l18-44 18 44z" /><path className="ink" d="M1280 672v12M1280 692v1" />

      {/* Slabs, roofs and walls: the frame of the doll's house. */}
      <Slab x={0} y={452} w={1340} /><Slab x={1470} y={452} w={680} />
      <Slab x={0} y={294} w={1040} /><Slab x={1480} y={294} w={290} />
      <Slab x={0} y={170} w={350} /><Slab x={350} y={148} w={350} /><Slab x={700} y={294} w={340} />
      <Slab x={1040} y={312} w={290} /><Slab x={1480} y={148} w={290} /><Slab x={1770} y={312} w={380} />
      {[0, 346, 696, 1036, 1326, 1478, 1766, 2144].map((x) => <path key={x} className="c6" d={box(x, x === 1036 || x === 2144 ? 312 : x === 696 ? 294 : x === 1326 || x === 1478 ? 150 : x === 0 ? 170 : 148, 8, x === 1036 || x === 2144 ? 348 : x === 696 ? 366 : x === 1326 || x === 1478 ? 510 : x === 0 ? 490 : 512)} />)}

      {/* On the roofs: air conditioners, pipes, a dish, the terrace rail. */}
      <path className="c2" d="M60 130h70v40H60zM150 142h46v28h-46zM420 110h80v38h-80z" /><path className="k6" strokeWidth="4" d="M70 140h50M70 150h50M70 160h50M430 120h60M430 132h60M196 156h40v14" />
      <circle className="c3" cx="640" cy="112" r="22" /><path className="k6" strokeWidth="5" d="M640 112l16-20M640 134v14" />
      <path className="k6" strokeWidth="4" d="M700 270h340M704 270v24M760 270v24M816 270v24M872 270v24M928 270v24M984 270v24M1040 290h290M1044 290v22M1108 290v22M1172 290v22M1236 290v22M1300 290v22M1776 290h370M1780 290v22M1850 290v22M1920 290v22M1990 290v22M2060 290v22M2140 290v22" />
      <Pot x={730} y={294} s={0.6} /><Pot x={1010} y={294} s={0.7} /><Pot x={1070} y={312} s={0.55} /><Pot x={2120} y={312} s={0.9} />
      <path className="c9" d="M1520 120h60v28h-60z" />

      {/* The bicycle shed. */}
      <path className="c6" d="M2162 540l280-24v22l-280 24z" /><path className="k6" strokeWidth="8" d="M2182 556v104M2420 536v124M2300 546v60" />
      <path className="c4" opacity="0.7" d="M2182 562l238-20v38l-238 8z" />

      {/* The garden: hedge, the bench, the no smoking sign. */}
      <path className="c8" d="M2430 660v-30q20-24 46-8 20-22 48-6 24-18 48 2 24-16 48 6v36z" />
      <path className="c7" d="M2488 612h104v12h-104zM2488 590h104v12h-104zM2486 638h108v12h-108zM2498 624h8v36h-8zM2574 624h8v36h-8z" />
      <circle className="paper" cx="2630" cy="580" r="20" /><path className="k9" strokeWidth="5" d="M2630 560a20 20 0 1 0 .1 0M2616 566l28 28" /><path className="ink" d="M2620 582h20M2636 574v-6" /><path className="k7" strokeWidth="5" d="M2630 602v58" />

      {/* The billboard: two posts, a board with a cup, and a catwalk. */}
      <path className="k6" strokeWidth="10" d="M2672 660V400M2790 660V400" />
      <path className="c7" d="M2640 396h180v14h-180z" />
      <path className="c9" d="M2646 244h168v152h-168z" /><path className="paper" d="M2656 254h148v132h-148z" />
      <path className="c6" d="M2676 300h54v40q0 22-27 22t-27-22z" /><path className="k6" strokeWidth="8" d="M2732 308q22 2 16 20t-20 14" />
      <path className="k7" strokeWidth="4" d="M2690 288q-8-10 2-20M2712 288q-8-10 2-20" />
      <path className="c9" d="M2756 270h38v12h-38zM2756 290h30v8h-30zM2756 306h36v8h-36z" />

      {/* A little house with a roof terrace and a water tank up on stilts. */}
      <path className="c3" d="M2846 420h154v240h-154z" />
      <path className="c6" d="M2838 418h162v18h-162z" />
      <path className="k6" strokeWidth="4" d="M2846 388h154M2850 388v30M2890 388v30M2930 388v30M2970 388v30" />
      <path className="c7" d="M2900 660v-112q0-10 10-10h50q10 0 10 10v112z" /><circle className="c3" cx="2958" cy="602" r="5" />
      <path className="c4" d="M2862 462h60v52h-60zM2938 462h50v52h-50z" /><path className="k6" strokeWidth="4" d="M2862 462h60v52h-60zM2892 462v52M2938 462h50v52h-50z" />
      <path className="k7" strokeWidth="7" d="M2900 418l10-86M2980 418l-10-86M2905 380h70" />
    </>
  )
}

// ---------- the front edge: what one walks past ----------

function Front() {
  return (
    <>
      {[40, 700, 1380, 2000].map((x, i) => <Pot key={x} x={x} y={900} s={1.5 + (i % 2) * 0.4} />)}
      {/* Paper towers that have been on the floor since spring. */}
      {[[330, 7], [1150, 5], [1720, 8]].map(([x, n]) => (
        <g key={x}>
          {every(n, (i) => <path key={i} className={i % 3 === 2 ? 'c9' : 'paper'} d={`M${x + ((i * 13) % 11) - 5} ${900 - i * 12 - 12}h86v10h-86z`} />)}
        </g>
      ))}
      <path className="c7" d="M880 900v-56h150v56zM900 844l12-18h90l12 18z" /><path className="k7" strokeWidth="3" d="M896 870h120" />
      <path className="c6" d="M520 900v-34q0-24 24-24h80q24 0 24 24v34z" /><path className="k4" strokeWidth="5" d="M536 866h96" />
      <Pot x={2290} y={900} s={1.4} />
      {/* The yard: a low picket fence and grass. */}
      {[2440, 2930, 3280].map((x) => <path key={x} className="c8" d={`M${x} 900q4-40 14-52 4 24 10 34 6-48 18-60 6 30 8 56 10-28 24-36-4 28-2 58z`} />)}
      <path className="c3" d={Array.from({ length: 9 }, (_, i) => `M${2500 + i * 46} 900v-52l12-12 12 12v52z`).join('')} />
      <path className="k7" strokeWidth="8" d="M2494 868h390" />
    </>
  )
}

// ---------- things: what moves, and what has a word ----------

/** A stack of paper taller than whoever made it. */
function Tower({ n, h }: { n: number; h: number }) {
  return (
    <>
      {every(n, (i) => <path key={i} className={i % 4 === 3 ? 'c9' : 'paper'} d={`M${8 + ((i * 17) % 13) - 6} ${h - 9 - i * ((h - 8) / n)}h56v7h-56z`} />)}
      <path className="ink" opacity="0.45" d={Array.from({ length: n }, (_, i) => `M${9 + ((i * 17) % 13) - 6} ${h - 2 - i * ((h - 8) / n)}h54`).join('')} />
    </>
  )
}
const Bird = () => <path className="ink" d="M4 18q10-14 20 0 10-14 20 0M58 36q8-10 14 0 8-10 14 0" />

export const SCENE: Scene = {
  Far,
  Mid,
  Ground,
  Front,
  floor: [[0, 662], [2150, 662], [2330, 670], [3000, 668]],
  things: [
    // The company name over the desk.
    { x: 96, y: 562, w: 140, h: 62, word: '公司', Draw: () => <><path className="c3" d="M0 0h140v62H0z" /><path className="c6" d="M6 6h128v50H6z" /><text className="han paper" x="70" y="45" fontSize="38">公司</text></> },
    { x: 22, y: 662, w: 70, h: 110, move: 'sway', word: '花', Draw: () => <><path className="k8" strokeWidth="6" d="M35 76C28 50 18 40 14 24M36 76c2-32 6-48 4-62M38 76c10-26 22-30 20-46" /><circle className="c9" cx="14" cy="22" r="14" /><circle className="paper" cx="14" cy="22" r="5" /><circle className="c9" cx="40" cy="14" r="13" /><circle className="paper" cx="40" cy="14" r="5" /><circle className="c9" cx="58" cy="30" r="12" /><circle className="paper" cx="58" cy="30" r="4" /><path className="c6" d="M18 74h40l-6 36H24z" /></> },
    { x: 276, y: 540, w: 70, h: 62, word: '门', Draw: () => <><path className="c6" d="M2 8h66v46H2z" /><text className="han paper" x="35" y="47" fontSize="34">门</text></> },
    // Paper towers in the open office.
    { x: 466, y: 660, w: 72, h: 150, on: 'ground', move: 'sway', Draw: () => <Tower n={11} h={150} /> },
    { x: 650, y: 662, w: 72, h: 118, move: 'sway', Draw: () => <Tower n={9} h={118} /> },
    { x: 383, y: 608, w: 76, h: 66, word: '电脑', Draw: () => <><path className="c6" d="M6 0h64v46H6z" /><path className="lamp" d="M12 6h52v34H12z" /><path className="c6" d="M32 46h12v12h12v6H20v-6h12z" /><path className="k9" strokeWidth="4" d="M20 30l12-10 10 6 14-14" /></> },
    // Meeting room: the board and the clock.
    { x: 806, y: 576, w: 128, h: 88, word: '会议', Draw: () => <><path className="c6" d="M0 0h128v88H0z" /><path className="paper" d="M6 6h116v72H6z" /><text className="han" x="64" y="32" fontSize="24" style={{ fill: '#2e2823' }}>会议</text><path className="ink" d="M16 44h38M16 56h28M16 68h34" /><circle className="k9" strokeWidth="4" cx="90" cy="56" r="14" /><path className="k9" strokeWidth="4" d="M90 42v14h14" /><path className="c6" d="M40 80h50v6H40z" /></> },
    { x: 966, y: 560, w: 62, h: 62, word: '钟', Draw: () => <><circle className="c9" cx="31" cy="31" r="30" /><circle className="paper" cx="31" cy="31" r="23" /><path className="ink" d="M31 31V14M31 31l12 8M31 10v4M31 48v4M10 31h4M48 31h4" /></> },
    // Pantry.
    { x: 1142, y: 582, w: 66, h: 84, word: '咖啡', Draw: () => <><path className="c6" d="M4 4q0-4 4-4h50q4 0 4 4v80H4z" /><path className="c9" d="M10 8h46v24H10z" /><text className="han paper" x="33" y="26" fontSize="18">咖啡</text><path className="c2" d="M14 40h38v34H14z" /><path className="c6" d="M26 40h14v10H26z" /><path className="paper" d="M23 56h20v18H23z" /><circle className="lamp" cx="16" cy="36" r="4" /></> },
    { x: 1152, y: 498, w: 44, h: 52, move: 'puff', Draw: () => <path className="k3" strokeWidth="6" d="M16 50q-10-12 0-24t-2-22M32 48q-8-10 0-20t-2-18" /> },
    { x: 1244, y: 662, w: 72, h: 170, word: '冰箱', Draw: () => <><path className="c3" d="M4 6q0-6 6-6h52q6 0 6 6v164H4z" /><path className="k6" strokeWidth="4" d="M4 6q0-6 6-6h52q6 0 6 6v164H4zM4 70h64M16 36v22M16 84v34" /><path className="c9" d="M34 18h22v22H34z" /><text className="han paper" x="45" y="36" fontSize="17">冰</text><path className="c7" d="M38 96h18v24H38z" /></> },
    // Lift: the cabin goes up and down a little, waiting for nobody in particular.
    { x: 1356, y: 420, w: 98, h: 150, move: 'bob', Draw: () => <><path className="ink" opacity="0.6" d="M38 0v14M60 0v14" /><path className="c9" d="M4 14q0-6 6-6h78q6 0 6 6v134H4z" /><path className="lamp" d="M14 26h70v110H14z" /><path className="k6" strokeWidth="4" d="M49 26v110M14 26h70v110H14z" /><circle className="paper" cx="49" cy="17" r="5" /></> },
    { x: 1358, y: 492, w: 92, h: 62, word: '电梯', Draw: () => <><path className="c6" d="M0 2h92v58H0z" /><path className="paper" d="M5 7h82v48H5z" /><text className="han" x="46" y="43" fontSize="30" style={{ fill: '#2e2823' }}>电梯</text></> },
    // The little lights of the servers, blinking at night.
    { x: 1500, y: 660, w: 252, h: 160, move: 'glow', Draw: () => <path className="lamp" d={[0, 92, 184].map((x, k) => Array.from({ length: 6 }, (_, i) => box(x + 28 + ((i + k) % 3) * 8, 13 + i * 26, 6, 6)).join('')).join('')} /> },
    // The boss: the fish tank and the plaque.
    { x: 2016, y: 662, w: 124, h: 150, word: '鱼', Draw: () => <><path className="c7" d="M6 100h112v50H6z" /><path className="c6" d="M2 26h120v78H2z" /><path className="c4" d="M8 34h108v64H8z" /><path className="k8" strokeWidth="5" d="M24 98c-8-16 8-26 0-44M36 98c6-10-2-20 6-30M98 98c-6-14 8-22 2-36" /><path className="c5" d="M8 90h108v8H8z" /><circle className="paper" cx="86" cy="46" r="3" /><circle className="paper" cx="92" cy="58" r="4" /></> },
    { x: 2040, y: 663, w: 62, h: 108, move: 'bob', Draw: () => <><path className="c9" d="M6 17q12-18 32-8l16-9v34l-16-9q-20 10-32-8z" /><circle className="paper" cx="16" cy="14" r="3.500" /></> },
    { x: 2012, y: 532, w: 70, h: 62, word: '经理', Draw: () => <><path className="c7" d="M0 4h70v54H0z" /><path className="paper" d="M5 9h60v44H5z" /><text className="han" x="35" y="40" fontSize="26" style={{ fill: '#2e2823' }}>经理</text></> },
    // Upstairs.
    { x: 176, y: 452, w: 78, h: 104, word: '书架', Draw: () => <><path className="c7" d="M2 4h74v100H2z" /><path className="c3" d="M8 10h62v26H8zM8 42h62v26H8zM8 74h62v24H8z" /><path className="c6" d="M12 14h9v22h-9zM24 18h9v18h-9z" /><path className="c9" d="M40 46h9v22h-9zM52 50h14v18H52z" /><path className="c8" d="M14 78h12v20H14zM30 82h9v16h-9z" /></> },
    { x: 1190, y: 452, w: 90, h: 76, word: '打印机', Draw: () => <><path className="paper" d="M22 0h46v30H22z" /><path className="ink" d="M30 10h30M30 20h20" /><path className="c2" d="M6 26h78v38H6z" /><path className="c6" d="M16 34h58v7H16zM12 64h66v12H12z" /><circle className="c9" cx="70" cy="52" r="4" /></> },
    { x: 620, y: 374, w: 76, h: 60, word: '空调', Draw: () => <><path className="paper" d="M2 4q0-4 4-4h64q4 0 4 4v30H2z" /><path className="k6" strokeWidth="4" d="M10 26h56M2 34h72" /><circle className="c8" cx="62" cy="12" r="4" /><path className="k4" strokeWidth="5" d="M16 42q-6 8 2 16M38 42q-6 8 2 16M60 42q-6 8 2 16" /></> },
    { x: 1700, y: 410, w: 60, h: 60, word: '电话', Draw: () => <><path className="c9" d="M8 34h44l6 24H2z" /><path className="c6" d="M4 22q26-22 52 0l-8 12-8-8H20l-8 8z" /><circle className="paper" cx="30" cy="46" r="8" /></> },
    // The one who stays late has a lamp on.
    { x: 560, y: 260, w: 90, h: 90, move: 'glow', Draw: () => <><path className="lamp" opacity="0.5" d="M46 30 6 88h80z" /><path className="c6" d="M32 32q0-18 16-18t16 18z" /></> },
    // Roof: a flag with a tie on it, and laundry from somebody who slept here.
    { x: 236, y: 172, w: 80, h: 70, move: 'flap', Draw: () => <><path className="k6" strokeWidth="5" d="M2 70V2" /><path className="c9" d="M4 4h62l-12 18 12 18H4z" /><circle className="paper" cx="28" cy="22" r="9" /></> },
    { x: 836, y: 260, w: 140, h: 64, move: 'flap', Draw: () => <><path className="ink" d="M0 4q70 14 140 0" /><path className="paper" d="M14 8h30l10 10-8 8v32H20V26l-8-8z" /><path className="c9" d="M72 14h10l3 8-3 26-5 8-5-8-3-26z" /><path className="c6" d="M100 10h28v22l-8 24h-10l2-24h-12z" /></> },
    // The yard.
    { x: 2196, y: 668, w: 112, h: 88, word: '自行车', Draw: () => <><circle className="ink" cx="24" cy="62" r="22" style={{ strokeWidth: 6 }} /><circle className="ink" cx="88" cy="62" r="22" style={{ strokeWidth: 6 }} /><path className="k9" strokeWidth="7" d="M24 62l20-34h34l10 34M44 28l14 34 20-34M24 62h34" /><path className="k6" strokeWidth="6" d="M38 22h16M78 28l-4-16h14" /></> },
    { x: 2330, y: 662, w: 90, h: 70, move: 'hop', Draw: () => <><path className="c7" d="M10 30h66l-6 40H16z" /><path className="c6" d="M6 22h74v10H6z" /><path className="paper" d="M28 8h16v14H28zM48 2h18v20H48z" /></> },
    { x: 2374, y: 650, w: 110, h: 190, on: 'ground', move: 'sway', word: '树', Draw: () => <><path className="c7" d="M49 110h14v80H49z" /><path className="k7" strokeWidth="6" d="M56 140l-22-26M56 126l20-22" /><circle className="c8" cx="34" cy="78" r="32" /><circle className="c8" cx="76" cy="72" r="34" /><circle className="c8" cx="54" cy="40" r="38" /><circle className="c4" opacity="0.35" cx="44" cy="30" r="14" /></> },
    { x: 2600, y: 668, w: 62, h: 60, move: 'sway', Draw: () => <><path className="k8" strokeWidth="4" d="M14 60V26M32 60V18M50 60V28" /><circle className="c9" cx="14" cy="22" r="10" /><circle className="paper" cx="32" cy="14" r="11" /><circle className="c9" cx="50" cy="24" r="9" /></> },
    // The billboard.
    { x: 2668, y: 386, w: 124, h: 60, word: '广告', Draw: () => <><path className="c6" d="M0 2h124v56H0z" /><text className="han paper" x="62" y="43" fontSize="36">广告</text></> },
    { x: 2890, y: 340, w: 100, h: 100, word: '水', Draw: () => <><path className="c4" d="M8 26h84v62q0 12-12 12H20q-12 0-12-12z" /><path className="c6" d="M2 26q48-36 96 0z" /><path className="k6" strokeWidth="4" d="M8 46h84M8 80h84" /><text className="han" x="50" y="75" fontSize="30" style={{ fill: '#2e2823' }}>水</text></> },
    // Birds and a paper plane that somebody folded out of a report.
    { x: 200, y: 110, w: 100, h: 50, on: 'mid', move: 'drift', Draw: Bird },
    { x: 1200, y: 150, w: 100, h: 50, on: 'far', move: 'drift', Draw: Bird },
    { x: 900, y: 140, w: 66, h: 40, move: 'drift', Draw: () => <><path className="paper" d="M0 14 66 0 26 40l-4-16z" /><path className="ink" d="M22 24 66 0" /></> },
  ],
  spots: [
    { x: 180, y: 170, scale: 0.85 },
    { x: 540, y: 148, scale: 0.8 },
    { x: 290, y: 452, scale: 0.85 },
    { x: 880, y: 294, scale: 0.8 },
    { x: 940, y: 452, scale: 0.85 },
    { x: 1180, y: 312, scale: 0.85 },
    { x: 1610, y: 452, scale: 0.85 },
    { x: 1920, y: 312, scale: 0.9 },
    { x: 2540, y: 650, as: 'sit', scale: 0.85 },
    { x: 2730, y: 244, as: 'sit', scale: 0.85 },
    { x: 2865, y: 420, scale: 0.85 },
  ],
  weather: { cloudy: 4, rain: 3, storm: 1.5, wind: 2, drizzle: 1 },
  thumb: 0,
}
