// Realm 7, Biển: under the sea. Bright surface above, a coral town, a sunken ship, a drowned living room, the jellyfish
// market, a pearl cave, warm vents and, far off, a whale asleep.
import type { Scene, Thing } from '../types'
import './r7.css'

const every = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i))
const line = (width: number) => ({ strokeWidth: width })

/** A round hump standing on y. */
const hump = (x: number, y: number, w: number, h: number) => `M${x} ${y}C${x} ${y - h * 1.34} ${x + w} ${y - h * 1.34} ${x + w} ${y}Z`
/** A ridge through humps [width, height] from x, filled to the bottom. */
const ridge = (y: number, humps: readonly (readonly [number, number])[]) => {
  let x = 0
  const d = humps.map(([w, h]) => { x += w; return `q${-0} 0 0 0C${x - w * 0.8} ${y - h} ${x - w * 0.2} ${y - h} ${x} ${y}` }).join('')
  return `M0 900V${y}${d}V900Z`
}
/** A kelp blade: a wavy ribbon from its foot (x, y), h tall. */
const blade = (x: number, y: number, h: number, w: number) => {
  const s = h / 4
  return `M${x - w / 2} ${y}c${-w * 1.6} ${-s} ${w * 1.6} ${-s} 0 ${-s * 2}s${w * 1.2} ${-s * 1.3} ${w * 0.5} ${-s * 2}c${w * 1.3} ${s * 0.7} ${-w * 1.2} ${s} ${w * 0.4} ${s * 2}s${-w * 1.2} ${s} ${-w * 0.4} ${s * 2}Z`
}
/** A fish swimming left, nose at (x, y), l long. */
const fish = (x: number, y: number, l: number) =>
  `M${x} ${y}q${l * 0.35} ${-l * 0.38} ${l * 0.75} ${-l * 0.04}l${l * 0.25} ${-l * 0.22}v${l * 0.52}l${-l * 0.25} ${-l * 0.22}q${-l * 0.4} ${l * 0.34} ${-l * 0.75} ${-l * 0.04}Z`
/** A branching coral, foot at (x, y), h tall: strokes. */
const coral = (x: number, y: number, h: number) =>
  `M${x} ${y}v${-h * 0.55}q0 ${-h * 0.2} ${-h * 0.25} ${-h * 0.3}v${-h * 0.15}M${x} ${y - h * 0.4}q${h * 0.3} ${-h * 0.05} ${h * 0.3} ${-h * 0.35}M${x} ${y - h * 0.55}v${-h * 0.45}M${x - h * 0.02} ${y - h * 0.22}q${-h * 0.34} 0 ${-h * 0.38} ${-h * 0.3}M${x + h * 0.26} ${y - h * 0.62}l${h * 0.18} ${-h * 0.12}`

/** Surface of the water seen from below. */
const waves = (width: number, y: number) => `M0 0H${width}V${y}${every(width / 100, () => 'q-25 20 -50 0t-50 0').join('')}Z`

const Far = () => (
  <>
    <path className="paper" fillOpacity=".3" d={waves(2000, 58)} />
    <path className="paper" fillOpacity=".16" d={waves(2000, 100)} />
    <g className="paper" fillOpacity=".09">
      {every(8, (i) => {
        const x = 90 + i * 262 + (i % 3) * 34
        const w = 40 + (i % 3) * 26
        return <path key={i} d={`M${x} 0h${w}l${-150} 760h${-w * 2.4}Z`} />
      })}
    </g>
    <path className="c1" d={ridge(650, [[180, 130], [120, 60], [260, 190], [200, 70], [160, 110], [240, 50], [200, 170], [180, 80], [260, 140], [200, 60]])} />
    <g className="c1">
      <path d="M1390 640V470q0-40 30-40t30 40v170ZM1462 640V420q0-48 34-48t34 48v220ZM1544 640V500q0-34 26-34t26 34v140Z" />
      <path d={hump(1475, 376, 42, 34)} />
    </g>
    <path className="c2" fillOpacity=".55" d={ridge(712, [[240, 60], [300, 110], [180, 40], [320, 90], [220, 50], [340, 120], [180, 60], [220, 80]])} />
    <g className="c2" fillOpacity=".5">
      <path d={[[250, 300], [290, 322], [322, 286], [352, 318], [1180, 200], [1215, 222], [1250, 196], [1760, 330], [1792, 352]].map(([x, y]) => fish(x, y, 30)).join('')} />
    </g>
  </>
)

/** A tower of the coral town: foot (x, 720), with a dome and round windows. */
const Tower = ({ x, w, h, top, lit = 2 }: { x: number; w: number; h: number; top: string; lit?: number }) => (
  <g>
    <path className="c3" d={`M${x} 720V${720 - h}h${w}v${h}Z`} />
    <path className={top} d={`M${x - 10} ${724 - h}q${w * 0.1} ${-w * 0.8} ${w / 2 + 10} ${-w * 0.84}q${w * 0.4 + 10} ${w * 0.04} ${w / 2 + 10} ${w * 0.84}Z`} />
    <circle className={top} cx={x + w / 2} cy={720 - h - w * 0.86} r="9" />
    {every(lit, (i) => <circle key={i} className="lamp" cx={x + w / 2 + (i % 2 ? 1 : -1) * w * 0.14} cy={750 - h + i * 58} r={w * 0.14} />)}
  </g>
)

const Mid = () => (
  <>
    {/* coral town */}
    <Tower x={130} w={84} h={240} top="c4" />
    <Tower x={226} w={66} h={330} top="c7" lit={3} />
    <Tower x={306} w={110} h={190} top="c4" />
    <Tower x={430} w={56} h={270} top="c4" />
    <path className="k4" style={line(16)} d={coral(100, 640, 170) + coral(520, 650, 130)} />
    {/* arch of rock */}
    <path className="c3" d="M640 720C650 500 700 410 790 400s150 70 170 320h-74c-6-120-40-180-94-178s-78 60-80 178Z" />
    <path className="k7" style={line(14)} d={coral(704, 468, 90) + coral(912, 520, 76)} />
    {/* kelp forest, far trunks */}
    <path className="c8" fillOpacity=".7" d={every(11, (i) => blade(1040 + i * 34 + (i % 3) * 10, 720, 250 + ((i * 7) % 5) * 70, 20 + (i % 3) * 6)).join('')} />
    {/* second town, by the market */}
    <Tower x={1650} w={92} h={220} top="c7" />
    <Tower x={1756} w={60} h={300} top="c4" lit={3} />
    <Tower x={1830} w={120} h={170} top="c7" />
    <path className="k4" style={line(15)} d={coral(1990, 660, 150) + coral(1610, 660, 110)} />
    {/* a broken column of an older town */}
    <g className="c3">
      <path d="M2190 720V470l24 14 18-22 22 16v242ZM2300 720V580h58v140ZM2284 560h90v24h-90ZM2160 706h130v30h-130Z" />
    </g>
    <path className="k7" style={line(14)} d={coral(2420, 660, 160)} />
    <path className="c3" d={ridge(676, [[200, 40], [260, 90], [180, 30], [240, 60], [300, 110], [200, 40], [220, 70], [280, 50], [320, 90], [300, 60]])} />
  </>
)

/** A sign board of the sea, on its own post. */
const Board = ({ w, h, text, face = 'c9', size = 34 }: { w: number; h: number; text: string; face?: string; size?: number }) => (
  <>
    <path className="c6" d={`M${w / 2 - 6} 40h12v${h - 40}h-12Z`} />
    <rect className={face} x="2" y="4" width={w - 4} height="52" rx="12" />
    <path className="paper" fillOpacity=".35" d={`M12 10h${w - 24}v5H12Z`} />
    <text className="han paper" x={w / 2} y="42" fontSize={size}>{text}</text>
  </>
)

const Ground = () => (
  <>
    <path className="c5" d="M0 900V648C140 626 240 662 380 646S640 636 760 668s300 30 440-8 230 16 360-4 220-34 350 2 230 44 370 4 230-20 340-6 220 6 380-14V900Z" />
    <g className="k6" opacity=".26" style={line(5)}>
      {every(30, (i) => {
        const x = 40 + ((i * 397) % 2920)
        const y = 690 + ((i * 53) % 180)
        return <path key={i} style={line(5)} d={`M${x} ${y}q28-10 56 0t56 0`} />
      })}
    </g>
    <path className="c3" d={[[90, 760, 34], [700, 712, 46], [1180, 820, 30], [1500, 720, 26], [2370, 700, 60], [2620, 800, 36], [2960, 730, 40]].map(([x, y, w]) => hump(x, y, w, w * 0.45)).join('')} />
    <path className="c4" d={[[330, 800], [1010, 764], [1880, 790], [2520, 748]].map(([x, y]) => `M${x} ${y - 16}l5 10 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z`).join('')} />

    {/* the seahorse bus stop */}
    <path className="c6" d="M92 470h14v182H92ZM300 470h14v182h-14Z" />
    <path className="c9" d="M66 478q20-62 138-62t138 62q-12 16-34 0-18 18-36 0-18 18-35 0-18 18-34 0-18 18-35 0-18 18-34 0-16 14-34 0Z" />
    <path className="c6" d="M112 586h180v18H112ZM130 604h12v44h-12ZM262 604h12v44h-12Z" />

    {/* coral house */}
    <path className="k4" style={line(18)} d={coral(380, 640, 190) + coral(676, 652, 150)} />
    <path className="c7" d="M404 656C396 500 440 432 522 430s134 66 124 226Z" />
    <path className="c4" d="M430 470q92-64 182-2-20 18-40 2-22 20-44 2-22 20-46 0-22 18-52-2Z" />
    <path className="c6" d="M486 656v-78q0-38 36-38t36 38v78Z" />
    <circle className="lamp" cx="448" cy="552" r="22" /><circle className="lamp" cx="598" cy="548" r="22" />
    <path className="ink" opacity=".5" d="M426 552h44M448 530v44M576 548h44M598 526v44" />
    <circle className="paper" cx="546" cy="604" r="6" />

    {/* the sunken ship */}
    <g>
      <path className="c6" d="M846 520 858 196h16l8 324ZM1038 520l16-276h16l-4 276Z" />
      <path className="paper" fillOpacity=".92" d="M874 226q96 20 122 112l-30-8 8 40-34-22-8 46-22-34-30 30Z" />
      <path className="ink" opacity=".4" d="M874 226q70 40 92 104M858 208h150M1024 270h70" />
      <path className="c7" d="M870 200q28 2 44 14l-42 18Z" />
      <path className="c7" d="M1084 520v-88q50-30 108 0v88Z" />
      <circle className="lamp" cx="1116" cy="474" r="14" /><circle className="lamp" cx="1160" cy="474" r="14" />
      <path className="c6" d="M736 500q26 18 62 18h402q14 0 8 18-30 122-134 158H884Q784 646 736 500Z" />
      <path className="ink" opacity=".3" d="M766 562q200 26 436-2M806 624q160 26 362-6M960 528v30M884 578v40M1076 572v36M1000 640v48" />
      <path className="c9" d="m930 620 22-14 8 16 26-6-10 24 16 18-30 2-10 18-14-22-22-4 18-14Z" />
      <circle className="lamp" cx="1040" cy="592" r="17" /><circle className="lamp" cx="1108" cy="578" r="17" />
      <path className="k6" style={line(7)} d="M1040 575a17 17 0 1 0 1 0M1108 561a17 17 0 1 0 1 0" />
      <path className="k6" style={line(9)} d="M760 486h70M776 486v30M812 486v32" />
    </g>

    {/* a drowned living room */}
    <path className="c4" fillOpacity=".8" d="M1222 690q120-34 262 0-130 36-262 0Z" />
    <path className="k9" style={line(9)} d="M1204 654V476" />
    <path className="c9" d="M1176 486q4-42 28-42t30 42Z" />
    <path className="c3" d="M1350 470h58v48h-58Z" />
    <path className="paper" d="M1356 476h46v36h-46Z" />
    <path className="c8" d={fish(1366, 494, 26)} />

    {/* the jellyfish market */}
    <g>
      <path className="c6" d="M1536 430h12v228h-12ZM1694 430h12v228h-12ZM1746 448h12v212h-12ZM1900 448h12v212h-12Z" />
      <path className="c9" d="M1518 440q12-58 102-60t104 60q-16 22-34 2-18 22-36 0-16 22-34 0-18 22-34 0-18 20-36 0-16 16-32-2Z" />
      <path className="paper" d="M1590 382q-22 24-28 58l20 2q2-34 26-60ZM1650 382q22 24 28 58l-20 2q-2-34-26-60Z" />
      <path className="c7" d="M1732 458q10-50 96-52t98 52q-14 20-32 2-18 20-34 0-16 20-32 0-18 20-34 0-16 20-32 0-14 14-30-2Z" />
      <path className="paper" d="M1798 408q-20 20-24 50l18 2q2-30 24-52ZM1858 408q20 20 24 50l-18 2q-2-30-24-52Z" />
      <path className="c6" d="M1758 590h142v16h-142ZM1766 606h126v52h-126Z" />
      <path className="c8" d={[[1776, 580], [1810, 578], [1846, 582]].map(([x, y]) => fish(x, y, 30)).join('')} />
      <circle className="c4" cx="1874" cy="578" r="13" /><circle className="c7" cx="1890" cy="582" r="9" />
      <path className="ink" opacity=".35" d="M1620 442v34M1828 460v30" />
    </g>

    {/* the pearl cave */}
    <path className="c3" d="M1948 668C1940 520 1990 428 2090 420q30-44 92-30t76 58q94 40 100 220Z" />
    <path className="c9" d="M2052 668c-6-116 34-174 106-176s114 58 112 176Z" />
    <path className="c3" d="M2080 494l14 40 16-44ZM2152 488l14 52 14-52ZM2222 510l12 34 12-30Z" />
    <g className="lamp"><circle cx="2096" cy="596" r="9" /><circle cx="2230" cy="578" r="11" /><circle cx="2250" cy="622" r="7" /><circle cx="2074" cy="640" r="6" /></g>
    <path className="k3" style={line(3)} d="M2110 500v34M2160 496v56M2212 506v26" />
    <g className="lamp"><circle cx="2110" cy="540" r="10" /><circle cx="2160" cy="560" r="14" /><circle cx="2212" cy="540" r="9" /></g>
    <path className="k4" style={line(13)} d={coral(1984, 600, 110)} />
    <path className="k7" style={line(13)} d={coral(2318, 620, 120)} />

    {/* warm vents */}
    <path className="c6" d="M2392 672l26-130h30l30 130ZM2470 668l24-186h34l32 186ZM2566 676l18-96h28l24 96Z" />
    <path className="c7" d="M2412 542h42v12h-42ZM2488 482h46v13h-46ZM2578 580h40v11h-40Z" />
    <path className="ink" opacity=".3" d="M2414 596h40M2492 560h38M2498 620h44M2582 632h32" />
    <path className="c4" d="M2376 668q60-26 140-6t132 4q-40 32-140 30t-132-28Z" />

    {/* where the sea bikes are left */}
    <path className="c6" d="M2668 560h16v100h-16ZM2958 540h16v112h-16ZM2668 586h306v12h-306Z" />
    <path className="k3" style={line(14)} d="M2900 420v196M2862 456h76M2842 566q6 54 58 54t58-54" />
    <circle className="k3" style={line(12)} cx="2900" cy="404" r="18" />
  </>
)

/** A low rock on the bottom edge with its lit face. */
const Rock = ({ x, w }: { x: number; w: number }) => (
  <g>
    <path className="c9" d={`M${x} 900l${w * 0.08} ${-w * 0.14} ${w * 0.18} ${-w * 0.04} ${w * 0.1} ${-w * 0.1} ${w * 0.24} ${w * 0.03} ${w * 0.14} ${w * 0.12} ${w * 0.18} ${w * 0.02} ${w * 0.08} ${w * 0.11}Z`} />
    <path className="paper" fillOpacity=".16" d={`M${x + w * 0.26} ${900 - w * 0.18}l${w * 0.1} ${-w * 0.1} ${w * 0.24} ${w * 0.03} ${-w * 0.12} ${w * 0.08}Z`} />
  </g>
)

const Front = () => (
  <>
    {[[-30, 230], [540, 170], [1170, 260], [1960, 200], [2540, 240], [3170, 260]].map(([x, w]) => <Rock key={x} x={x} w={w} />)}
    <path className="c8" d={[[150, 6], [700, 5], [1420, 7], [2120, 5], [2760, 6], [3330, 4]].flatMap(([x, n]) => every(n, (i) => blade(x + i * 26, 900, 70 + ((i * 3 + x) % 4) * 22, 15))).join('')} />
    <path className="c7" d={[[430, 872], [1700, 876], [2420, 870], [3080, 874]].map(([x, y]) => `M${x} ${y - 30}l9 19 21 3-16 15 5 22-19-12-20 12 5-22-16-15 21-3Z`).join('')} />
    <path className="k4" style={line(17)} d={coral(900, 900, 120) + coral(2990, 904, 140)} />
  </>
)

// ---------- things ----------

const Whale = () => (
  <g opacity=".86" transform="scale(.82)">
    <path className="c2" d="M20 150C20 62 130 18 262 26c130 8 204 56 236 98q34 6 56-22 10-44-18-70 34-8 56 24 12-36 48-34-4 44-38 62-6 56-50 82-30 18-62 12-56 70-214 76-200 6-256-104Z" />
    <path className="c1" d="M34 176q92 30 196 22t170-44q-36 78-166 86T34 176Z" />
    <path className="k1" style={line(7)} d="M94 134q22 18 46 0M40 190q70 20 130 8" />
    <path className="k1" style={line(4)} d="M80 214q70 30 160 16M120 236q60 16 110 6" />
    <path className="c1" d="M236 176q18 52-30 70-6-44-10-58Z" />
    <g className="paper" fillOpacity=".5"><circle cx="66" cy="26" r="9" /><circle cx="44" cy="2" r="13" /><circle cx="72" cy="-30" r="7" /></g>
  </g>
)

/** A small boat seen from below, at the surface: keel, rope and hook. */
const Keel = () => (
  <>
    <path className="c6" d="M6 8h238q-14 62-118 66T6 8Z" />
    <path className="c7" d="M22 36q104 22 208 0-8 14-20 22-84 18-168 0Z" />
    <path className="c6" d="m118 72 14 22h-24Z" />
    <path className="ink" opacity=".6" d="M196 52q14 70-6 118q-6 16 8 18t12-14" />
    <path className="paper" fillOpacity=".5" d="M0 2q60 12 125 0t125 0v8q-62-8-125 4T0 10Z" />
  </>
)

const School = ({ tint }: { tint: string }) => (
  <path className={tint} d={[[2, 40], [42, 18], [48, 62], [90, 38], [96, 80], [136, 14], [140, 58]].map(([x, y]) => fish(x, y, 34)).join('')} />
)

const Jelly = ({ tint }: { tint: string }) => (
  <>
    <path className={tint} d="M6 50C6-12 84-12 84 50q-10 12-20 0-9 12-19 0-10 12-19 0-10 12-20 0Z" />
    <path className={tint.replace('c', 'k')} style={line(5)} d="M18 60q-10 16 0 32t-2 26M38 62q10 18 0 36t4 32M58 62q-8 16 2 32t-4 28M74 58q10 14 2 30t4 22" />
    <path className="paper" fillOpacity=".55" d="M18 34q4-22 24-28-14 12-16 30Z" />
    <path className="ink" d="M30 36q5-5 10 0M52 36q5-5 10 0" />
  </>
)

const Halo = () => (
  <>
    <circle className="lamp" cx="60" cy="60" r="58" fillOpacity=".16" />
    <circle className="lamp" cx="60" cy="60" r="36" fillOpacity=".24" />
  </>
)

const Kelp = ({ h, n }: { h: number; n: number }) => (
  <>
    <path className="c8" d={every(n, (i) => blade(24 + i * 30, h, h * (i % 2 ? 0.74 : 0.98), 22)).join('')} />
    <path className="k8" style={line(3)} d={every(n, (i) => `M${24 + i * 30} ${h}v${-h * 0.4}`).join('')} />
  </>
)

const Fan = ({ tint }: { tint: string }) => (
  <>
    <path className={tint} fillOpacity=".55" d="M50 100C8 84-6 46 14 22q14-4 18 6 2-22 20-24t20 20q8-12 20-4c14 30-4 66-42 80Z" />
    <path className={tint.replace('c', 'k')} style={line(6)} d="M50 108V40M50 80Q28 66 20 34M50 70q22-12 30-40M50 56 34 24M50 50l14-30" />
  </>
)

const Wheel = () => (
  <>
    <path className="k6" style={line(8)} d="M35 2v66M2 35h66M12 12l46 46M58 12 12 58" />
    <circle className="k6" style={line(9)} cx="35" cy="35" r="22" />
    <circle className="c7" cx="35" cy="35" r="8" />
  </>
)

const Lantern = () => (
  <>
    <path className="ink" d="M32 0v16" />
    <rect className="c6" x="14" y="14" width="36" height="10" rx="4" />
    <rect className="lamp" x="17" y="24" width="30" height="34" rx="9" />
    <path className="ink" d="M24 26v30M40 26v30" />
    <rect className="c6" x="14" y="57" width="36" height="10" rx="4" />
  </>
)

const Sofa = () => (
  <>
    <path className="c7" d="M22 18q0-16 18-16h120q18 0 18 16v52H22Z" />
    <rect className="c7" x="2" y="44" width="34" height="62" rx="15" />
    <rect className="c7" x="164" y="44" width="34" height="62" rx="15" />
    <path className="c4" d="M32 66h68v30H32ZM100 66h68v30h-68Z" />
    <path className="c7" d="M28 94h144v14H28Z" />
    <path className="c6" d="M20 106h10v10H20ZM170 106h10v10h-10Z" />
    <path className="ink" opacity=".3" d="M100 14v50" />
  </>
)

const Fridge = () => (
  <>
    <rect className="paper" x="4" y="2" width="72" height="146" rx="14" />
    <path className="ink" d="M4 54h72M62 24v18M62 66v30" />
    <path className="c7" d={fish(18, 100, 30)} />
    <circle className="c9" cx="30" cy="26" r="9" />
    <path className="c6" d="M12 146h10v8H12ZM58 146h10v8H58Z" />
  </>
)

const Counter = () => (
  <>
    <path className="c6" d="M0 0h172v18H0Z" />
    <path className="c9" d="M10 16h152v62H10Z" />
    <path className="paper" fillOpacity=".8" d="M10 16q19 30 38 0 19 30 38 0 19 30 38 0 19 30 38 0Z" />
  </>
)

const Clam = () => (
  <>
    <path className="c4" d="M54 62 4 34Q0 8 28 8q6-12 24-6 14-8 28 2 22-4 26 14 16 6 4 22L60 62Z" />
    <path className="k7" style={line(4)} d="M52 58 18 22M55 56 46 10M60 56l12-46M64 58l28-36" />
    <path className="c4" d="M4 62q52-12 104 0-8 28-52 28T4 62Z" />
    <path className="paper" fillOpacity=".5" d="M14 66q42-8 84 0-42 6-84 0Z" />
  </>
)

const Pearl = () => (
  <>
    <circle className="lamp" cx="32" cy="34" r="30" fillOpacity=".3" />
    <path className="c6" d="M10 56q22-12 44 0l-4 10H14Z" />
    <circle className="paper" cx="32" cy="36" r="20" />
    <path className="ink" opacity=".25" d="M20 34q2-10 12-12" />
  </>
)

const Puff = () => (
  <g>
    <g className="paper" fillOpacity=".75"><circle cx="26" cy="92" r="13" /><circle cx="44" cy="62" r="17" /><circle cx="24" cy="32" r="11" /><circle cx="48" cy="12" r="7" /></g>
    <path className="k9" style={line(3)} opacity=".5" d="M18 90q0-8 8-10M34 60q2-10 12-12" />
  </g>
)

const Tub = () => (
  <>
    <g className="paper"><circle cx="20" cy="30" r="14" /><circle cx="44" cy="22" r="18" /><circle cx="72" cy="28" r="15" /><circle cx="94" cy="32" r="12" /></g>
    <path className="c4" d="M2 32h106q0 42-34 46H36Q2 74 2 32Z" />
    <path className="c7" d="M0 30h110v10H0ZM28 76l-8 12h14l4-12ZM82 76l8 12H76l-4-12Z" />
    <path className="ink" opacity=".3" d="M55 44v24M32 46l6 20M78 46l-6 20" />
  </>
)

const Bike = () => (
  <>
    <circle className="k9" style={line(9)} cx="28" cy="66" r="25" />
    <circle className="k9" style={line(9)} cx="112" cy="66" r="25" />
    <path className="k7" style={line(8)} d="M28 66 52 30h44L70 66H28M52 30l18 36M96 30l16 36M96 30l-6-18h16M52 30l-4-12" />
    <path className="c6" d="M34 12h28v9H38Z" />
    <path className="c8" d={blade(110, 92, 70, 12)} />
  </>
)

const Chest = () => (
  <>
    <path className="c6" d="M8 34q0-30 46-30t46 30Z" />
    <g className="lamp"><circle cx="30" cy="36" r="10" /><circle cx="48" cy="32" r="11" /><circle cx="68" cy="36" r="10" /><circle cx="84" cy="38" r="7" /></g>
    <path className="c6" d="M6 38h96l-6 40H12Z" />
    <path className="c7" d="M4 38h100v9H4ZM22 47h9v31h-9ZM77 47h9v31h-9ZM46 44h16v18H46Z" />
  </>
)

const Sign = ({ text, w, h, face, size }: { text: string; w: number; h: number; face?: string; size?: number }) => () => <Board w={w} h={h} text={text} face={face} size={size} />
const jelly = (tint: string) => () => <Jelly tint={tint} />
const fan = (tint: string) => () => <Fan tint={tint} />

const things: readonly Thing[] = [
  // far off
  { on: 'far', x: 760, y: 390, w: 526, h: 222, move: 'bob', Draw: Whale },
  { on: 'far', x: 100, y: 250, w: 176, h: 100, move: 'drift', Draw: () => <School tint="c2" /> },
  // behind the town
  { on: 'mid', x: 420, y: 252, w: 250, h: 190, move: 'bob', Draw: Keel },
  { on: 'mid', x: 1960, y: 236, w: 250, h: 190, move: 'bob', Draw: Keel },
  { on: 'mid', x: 1300, y: 380, w: 176, h: 100, move: 'drift', Draw: () => <School tint="c7" /> },
  { on: 'mid', x: 560, y: 370, w: 90, h: 130, move: 'bob', Draw: jelly('c4') },
  { on: 'mid', x: 1480, y: 300, w: 90, h: 130, move: 'bob', Draw: jelly('c7') },
  { on: 'mid', x: 2240, y: 370, w: 90, h: 130, move: 'bob', Draw: jelly('c4') },
  { on: 'mid', x: 990, y: 724, w: 150, h: 380, move: 'sway', Draw: () => <Kelp h={380} n={4} /> },
  { on: 'mid', x: 2380, y: 724, w: 120, h: 300, move: 'sway', Draw: () => <Kelp h={300} n={3} /> },
  // on the sand
  { x: 196, y: 562, w: 100, h: 172, word: '车站', Draw: Sign({ text: '车站', w: 100, h: 172 }) },
  { x: 14, y: 668, w: 100, h: 108, move: 'sway', Draw: fan('c7') },
  { x: 758, y: 506, w: 70, h: 70, word: '船', Draw: Wheel },
  { x: 964, y: 456, w: 64, h: 68, word: '灯', Draw: Lantern },
  { x: 936, y: 484, w: 120, h: 120, move: 'glow', Draw: Halo },
  { x: 1236, y: 612, w: 200, h: 112, word: '沙发', Draw: Sofa },
  { x: 1436, y: 640, w: 80, h: 154, word: '冰箱', Draw: Fridge },
  { x: 1556, y: 380, w: 130, h: 132, word: '海鲜', Draw: Sign({ text: '海鲜', w: 130, h: 132, face: 'c7' }) },
  { x: 1538, y: 668, w: 172, h: 78, Draw: Counter },
  { x: 1776, y: 406, w: 108, h: 118, word: '水果', Draw: Sign({ text: '水果', w: 108, h: 118, face: 'c8' }) },
  { x: 1702, y: 500, w: 60, h: 86, move: 'bob', Draw: () => <svg viewBox="0 0 90 130" width="60" height="86"><Jelly tint="c4" /></svg> },
  { x: 1672, y: 520, w: 120, h: 120, move: 'glow', Draw: Halo },
  { x: 1996, y: 668, w: 110, h: 90, word: '贝壳', Draw: Clam },
  { x: 2136, y: 634, w: 64, h: 66, word: '珍珠', Draw: Pearl },
  { x: 2400, y: 540, w: 66, h: 106, move: 'puff', Draw: Puff },
  { x: 2478, y: 480, w: 66, h: 106, move: 'puff', Draw: Puff },
  { x: 2386, y: 440, w: 96, h: 96, word: '泉', Draw: Sign({ text: '泉', w: 96, h: 96, face: 'c9', size: 38 }) },
  { x: 2560, y: 676, w: 110, h: 90, word: '洗澡', Draw: Tub },
  { x: 2704, y: 660, w: 140, h: 94, word: '自行车', Draw: Bike },
  { x: 2710, y: 490, w: 130, h: 140, word: '停车场', Draw: Sign({ text: '停车场', w: 130, h: 140, size: 33 }) },
  { x: 2868, y: 668, w: 108, h: 80, word: '宝贝', Draw: Chest },
  // close to the glass
  { on: 'front', x: 30, y: 906, w: 120, h: 340, move: 'sway', Draw: () => <Kelp h={340} n={3} /> },
  { on: 'front', x: 1720, y: 906, w: 90, h: 250, move: 'sway', Draw: () => <Kelp h={250} n={2} /> },
  { on: 'front', x: 3300, y: 906, w: 90, h: 260, move: 'sway', Draw: () => <Kelp h={260} n={2} /> },
]

export const SCENE: Scene = {
  Far,
  Mid,
  Ground,
  Front,
  things,
  air: 'water',
  floor: [[0, 664], [320, 668], [600, 660], [760, 694], [1000, 712], [1200, 678], [1500, 682], [1800, 668], [2000, 690], [2300, 692], [2600, 696], [2800, 680], [3000, 668]],
  spots: [
    { x: 150, y: 590, as: 'sit' },
    { x: 522, y: 434, as: 'sit' },
    { x: 900, y: 514, as: 'stand' },
    { x: 1012, y: 300, as: 'swim', scale: 0.9 },
    { x: 1300, y: 618, as: 'sit' },
    { x: 1420, y: 360, as: 'float' },
    { x: 1630, y: 650, as: 'peek' },
    { x: 1850, y: 300, as: 'float' },
    { x: 2182, y: 402, as: 'sit' },
    { x: 2200, y: 650, as: 'stand', scale: 0.85 },
    { x: 2620, y: 380, as: 'swim' },
    { x: 2920, y: 420, as: 'sit' },
  ],
  weather: { wind: 3, rain: 2, storm: 1, fog: 2, fireflies: 3, snow: 2 },
  thumb: 620,
}
