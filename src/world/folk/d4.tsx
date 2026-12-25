// Realm 4, Tiên Môn: what each of the ninety wears, carries or sits in. Box 120 x 130 as in soul/rig.tsx.
import type { ReactNode } from 'react'
import { BODY, FIN_L, FIN_R } from '../../mascot/shape'
import type { LookPart } from '../../mascot/cast/types'
import type { SoulMood } from '../../mascot/soul/rig'
import type { FolkLook } from '../types'
import './d4.css'

// ---------- shared ----------

/** Where the right hand is when a face has raised it; any other busy face sets the thing down beside. */
const RAISED: Partial<Record<SoulMood, readonly [number, number]>> = { cheer: [3, -46], wave: [3, -46], scared: [3, -46], yawn: [3, -46], nag: [-2, -41], angry: [2, -41] }
function Held({ mood, free, children }: LookPart & { children: ReactNode }) {
  const at = free ? ([0, 0] as const) : RAISED[mood]
  return (
    <g transform={`translate(${at ? at[0] : 10} ${at ? at[1] : 14})`}>
      {children}
      {at && <path className="cast-grip" d="M98 99q9-4 15 5" />}
    </g>
  )
}
const hand = (thing: ReactNode, size?: number, more?: Partial<FolkLook>): FolkLook => ({ slot: 'hand', size, ...more, Item: (p) => <Held {...p}>{thing}</Held> })

const Spark = ({ x, y, r = 7 }: { x: number; y: number; r?: number }) => (
  <path className="rig-gold" d={`M${x} ${y - r}q${r / 5} ${r * 0.8} ${r} ${r}q${-r * 0.8} ${r / 5} ${-r} ${r}q${-r / 5} ${-r * 0.8} ${-r} ${-r}q${r * 0.8} ${-r / 5} ${r} ${-r}Z`} />
)
const Star = ({ x, y, on = true }: { x: number; y: number; on?: boolean }) => (
  <path className={on ? 'f4-gold' : 'f4-white'} d={`M${x} ${y - 12}l3.500 7.500 8.500 1-6.500 6 2 8.500-7.500-4.500-7.500 4.500 2-8.500-6.500-6 8.500-1Z`} />
)
export const DRAW: Readonly<Record<string, FolkLook>> = {
  // Half the hair combed flat, half still a bird's nest: order is on the way.
  理: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f4-scrib" d="M56 4C44 2 22 10 24-6s30-12 24 4-38 8-30-10 34-18 30-2-30 22-34 6 6-26 20-20M20 12q-14-2-10 10" />
        <path className="f4-hair" d="M58 0C76-10 100-4 108 18q4 10 16 10c-14 10-28 2-30-10C86 6 74 4 60 10Z" />
        <path className="f4-d" d="M68 0q22-2 32 18M66 5q18 0 26 14" style={{ stroke: '#5c2c17' }} />
        <g transform="rotate(20 88 -12)">
          <path className="f4-wood" d="M68-22h42v11H68z" />
          <path className="f4-pole" d="M72-11V3M81-11V3M90-11V3M99-11V3M106-11V3" style={{ strokeWidth: 4 }} />
        </g>
      </g>
    ),
  },
  // The box it came in, flaps open.
  出: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="cast-board" d="M6 92 -18 74l28-9 24 27ZM114 92l24-18-28-9-24 27Z" />
        <path className="f4-wood" d="M6 91h108l-7 45H13Z" />
        <path className="cast-board" d="M52 91h16v19H52z" />
        <path className="f4-d" d="M24 124h16M24 116l8-8 8 8M32 108v14" />
      </g>
    ),
  },
  // A lesson in progress: the board, the pointer, one plus one.
  教: {
    slot: 'around',
    size: 1.02,
    Item: (p) => (
      <g>
        <path className="f4-pole" d="M104 74 96 132M130 74l10 58" />
        <path className="f4-wood" d="M90 26h54v50H90z" />
        <path className="f4-jade" d="M95 31h44v40H95z" />
        <path className="f4-w" d="M101 43h10M106 38v10M119 39v10M101 59h12M101 65h12M122 62l5 5 8-11" />
        <Held {...p}><path className="f4-d" d="m106 104 16-42" style={{ strokeWidth: 4 }} /></Held>
      </g>
    ),
  },
  // Goal. In it goes.
  进: {
    slot: 'back',
    size: 0.95,
    Back: () => (
      <g>
        <path className="f4-net" d="M-6-14V122M18-14V122M42-14V122M66-14V122M90-14V122M114-14V122M-22 10H142M-22 36H142M-22 62H142M-22 88H142" />
        <path className="f4-post-o" d="M-24 128V-16h168v144" />
        <path className="f4-post" d="M-24 128V-16h168v144" />
      </g>
    ),
    Item: () => (
      <g>
        <circle className="f4-white" cx="122" cy="16" r="19" />
        <path className="f4-ink" d="m122 7 9 7-4 10h-10l-4-10Z" />
        <path className="f4-d" d="M148 2l12-7M150 18h13M146 34l11 8" />
      </g>
    ),
  },
  // Not so much got up as launched.
  起: {
    slot: 'around',
    size: 0.86,
    Item: () => (
      <g>
        <path className="f4-pole" d="M38 116q22 13 44 0M38 127q22 13 44 0M38 138q22 13 44 0" style={{ stroke: '#7f8391', strokeWidth: 6 }} />
        <path className="f4-iron" d="M30 147h60v8H30z" />
        <path className="f4-arrow" d="M4 118V76m-9 11 9-12 9 12M116 118V76m-9 11 9-12 9 12" style={{ strokeWidth: 5 }} />
      </g>
    ),
  },
  // A lifetime of beard. He steps on it.
  师: {
    slot: 'neck',
    size: 1.04,
    Item: () => (
      <g>
        <path className="f4-white" d="M38 91q22 10 44 0c2 16 22 14 18 30-4 12 16 10 44-4-4 22-44 28-66 12-6 14-30 14-34-2-12 10-30 8-24-8-14-2-8-20 8-18 2-4 6-6 10-10Z" />
        <path className="f4-d" d="M52 106q4 12-4 20M70 106q-2 12 10 20M90 132q18 4 38-6M32 112q-6 4-10 10" style={{ opacity: 0.45 }} />
        <path className="f4-white" d="M60 87q-6 6-16 5T22 104q0-20 20-20 9-1 16 3 7-4 16-3 20 0 20 20-10-13-20-12t-16-5Z" />
      </g>
    ),
  },
  // Arrived this very second, smoke and all.
  现: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f4-mist" d="M-6 126c-14-2-14-24 3-24-1-16 24-20 29-7 10-8 24 2 19 13 10-10 26-8 30 3 6-15 34-14 33 3 18-4 24 20 9 24 8 12-14 18-24 10-6 10-24 10-31 1-9 10-28 9-33-2-9 9-32 5-35-21Z" />
        <path className="f4-w" d="M6 116q8-8 18-3M84 122q10-8 20-2" />
        <Spark x={8} y={22} r={11} /><Spark x={108} y={6} r={8} /><Spark x={124} y={52} r={6} />
      </g>
    ),
  },
  // This spot. Right here.
  处: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f4-red" d="M60 24C48 8 38 0 38-11a22 22 0 0 1 44 0C82 0 72 8 60 24Z" />
        <circle className="f4-white" cx="60" cy="-12" r="9" />
        <path className="f4-r" d="M38 24q-10 4-10 8M82 24q10 4 10 8" />
      </g>
    ),
  },
  // Acting magistrate, hat and all.
  当: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f4-navy" d="M38 16-18 4q-8 8-2 18l58 4ZM82 16l56-12q8 8 2 18l-58 4Z" />
        <path className="f4-navy" d="M32 30c0-14 4-20 10-22 0-26 36-26 36 0 6 2 10 8 10 22q-28-10-56 0Z" />
        <path className="f4-g" d="M34 24q26-9 52 0" />
        <circle className="f4-jade" cx="60" cy="6" r="5.500" />
      </g>
    ),
  },
  // It keeps growing. That is development.
  发: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f4-hair" d="M60-14C30-16 12 6 14 36c2 20-18 28-10 50s-14 32-28 36c18 10 40 2 44-18 2-16-2-30 4-48 2-22 10-34 36-35 26 1 34 13 36 35 6 18 2 32 4 48 4 20 26 28 44 18-14-4-36-14-28-36s-12-30-10-50C108 6 90-16 60-14Z" />
        <path className="f4-d" d="M36 4Q18 20 22 48M84 4q18 16 16 44M10 84q4 14-8 28M110 84q-4 14 8 28" style={{ opacity: 0.55 }} />
      </g>
    ),
  },
  // The mallet of the discipline hall.
  法: hand(
    <g>
      <path className="f4-pole" d="M104 110 118 68" />
      <path className="f4-wood" d="m97 50 40 14-8 22-40-14Z" />
      <path className="f4-g" d="m105 53-8 22M129 62l-8 22" />
    </g>,
    1.04,
  ),
  // The umbrella is for the chick; its own head can get wet.
  护: hand(
    <g>
      <path className="f4-pole" d="M106 108 122 54" style={{ strokeWidth: 5 }} />
      <path className="f4-mist" d="M94 62c2-36 54-36 56 0q-7-7-14 0-7-7-14 0-7-7-14 0-7-7-14 0Z" />
      <circle className="f4-gold" cx="122" cy="26" r="3.500" />
      <circle className="f4-duck" cx="130" cy="113" r="12" />
      <path className="f4-tiger" d="m140 112 9 3-9 4Z" />
      <circle className="f4-ink" cx="133" cy="110" r="2.200" />
    </g>,
    1,
  ),
  // Looking at number one.
  己: hand(
    <g>
      <path className="f4-pole" d="M106 108 116 88" />
      <circle className="f4-gold" cx="122" cy="68" r="24" />
      <circle className="f4-mist" cx="122" cy="68" r="18" />
      <path className="f4-ink" d="M122 54c4 0 11 11 11 18s-5 10-11 10-11-3-11-10 7-18 11-18Z" />
      <circle className="f4-dot" cx="118" cy="71" r="3" /><circle className="f4-dot" cx="126" cy="71" r="3" />
      <path className="f4-w" d="M110 60q3-5 8-6" />
    </g>,
    0.9,
  ),
  // Running all morning, not one step further.
  健: {
    slot: 'around',
    size: 0.9,
    Back: () => (
      <g>
        <path className="f4-pole" d="M128 128 140 52h-20" />
        <path className="f4-navy" d="M108 38h34v22h-34Z" />
        <path className="f4-w" d="M114 49h8l3-6 5 12 3-6h4" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f4-iron" d="M-22 124h164q10 9 0 18H-22q-10-9 0-18Z" />
        <circle className="f4-white" cx="-16" cy="133" r="4" /><circle className="f4-white" cx="136" cy="133" r="4" />
        <path className="f4-d" d="M-18 68h-22M-12 86h-22M-16 104h-18" />
      </g>
    ),
  },
  // Hand still up. Nobody has called on it since morning.
  举: {
    slot: 'hand',
    size: 0.95,
    Skin: () => (
      <g>
        <path className="muc-limb" d="M84 52C112 40 96 12 110-14" />
        <circle cx="111" cy="-18" r="10" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f4-r" d="m98 2 16 4" style={{ strokeWidth: 8 }} />
        <path className="f4-d" d="M126-26q6 6 5 14M95-28q-6 5-6 13" style={{ stroke: '#8d857a', strokeWidth: 3 }} />
      </g>
    ),
  },
  // A longevity peach of one's own.
  康: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f4-jade" d="M56 18Q30 34 14 14q22-10 42 4ZM64 18q26 16 42-4-22-10-42 4Z" />
        <path className="f4-peach" d="M60 22C34 22 24 6 30-8c5-12 20-14 30-4 0-8 6-12 12-14-2 8 0 10 6 10 14 2 18 16 10 26-6 8-16 12-28 12Z" />
        <path className="f4-d" d="M60-11q-10 14 2 31" style={{ stroke: '#d3727c' }} />
        <path className="f4-w" d="M38-3q2-8 9-9" />
      </g>
    ),
  },
  // Carving its own statue; the nose is on its ninth attempt.
  刻: hand(
    <g>
      <path className="f4-wood" d="M112 66h46v72h-46Z" />
      <path className="f4-ink" d="M135 76c10 8 14 18 13 28 0 8-5 10-5 10l4 14-7-8-3 12-4-12-6 10 1-16s-7-4-6-14c2-10 8-18 19-24Z" />
      <path className="f4-dot" d="M128 100a3 3 0 1 0 6 0 3 3 0 0 0-6 0M140 100a3 3 0 1 0 6 0 3 3 0 0 0-6 0" />
      <path className="f4-iron" d="m130 62 9-24 8 3-10 24-8 5Z" />
      <path className="f4-pole" d="m102 108 14-58" />
      <path className="f4-wood" d="m98 28 36 9-6 22-36-9Z" />
      <path className="f4-d" d="M150 56l12-8M152 70l13 1M144 26l5-12" />
    </g>,
    0.9,
  ),
  // All the iron in the sect, over its head.
  力: {
    slot: 'head',
    size: 1.1,
    Item: () => (
      <g>
        <path className="f4-pole" d="M-12 2h144" style={{ stroke: '#7f8391', strokeWidth: 8 }} />
        <path className="f4-iron" d="M-24-24h15v54h-15zM129-24h15v54h-15z" />
        <path className="f4-red" d="M-9-14H3v34H-9zM117-14h12v34h-12z" />
      </g>
    ),
  },
  // The wooden man: it never hits back, mostly.
  练: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f4-pole" d="M120 52 96 44M120 66l-20 6M120 98l-22 8" style={{ strokeWidth: 8 }} />
        <path className="f4-wood" d="M114 32c0-12 24-12 24 0v98h-24ZM106 128h40v9h-40z" />
        <path className="f4-d" d="M114 44h24M114 88h24" />
        <Spark x={92} y={36} r={11} />
      </g>
    ),
  },
  // Headband, third all-nighter.
  努: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f4-red" d="M22 26q38-14 76 0l-2 14q-36-12-72 0ZM96 28l30-14-4 16 14 6-38 2Z" />
        <circle className="f4-white" cx="60" cy="28" r="7" />
        <path className="f4-jade" d="M100 114h52v13h-52Z" />
        <path className="f4-peach" d="M106 101h48v13h-48Z" />
        <path className="f4-navy" d="M98 88h50v13H98Z" />
        <path className="f4-gold" d="M104 75h46v13h-46Z" />
        <path className="rig-sweat" d="M12 30c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12Z" />
      </g>
    ),
  },
  // Eyes this big have never been told no.
  求: {
    slot: 'eyes',
    size: 0.76,
    Item: () => (
      <g>
        {[43, 77].map((cx) => (
          <g key={cx}>
            <circle className="muc-white" cx={cx} cy="65" r="17" />
            <circle className="muc-dark" cx={cx} cy="67" r="13" />
            <circle className="muc-white" cx={cx + 5} cy="60" r="5.500" />
            <circle className="muc-white" cx={cx - 5} cy="72" r="2.800" />
          </g>
        ))}
        <path className="f4-wood" d="M96 104h46q-3 24-23 24t-23-24Z" />
        <path className="f4-d" d="M104 112q14 5 30 0" />
        <path className="f4-w" d="M26 84q17 8 34 0M60 84q17 8 34 0" style={{ stroke: '#8fc6e8' }} />
      </g>
    ),
  },
  // Everything goes in through the top.
  入: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f4-iron" d="M14-32h92L72 4v20H48V4Z" />
        <ellipse className="f4-stone" cx="60" cy="-32" rx="46" ry="9" />
        <circle className="f4-red" cx="42" cy="-52" r="10" /><circle className="f4-jade" cx="74" cy="-44" r="10" />
        <path className="f4-gold" d="M112-56h13v20h10l-16.500 18L102-36h10Z" />
      </g>
    ),
  },
  // Somebody has to do what it says, so it made somebody.
  使: hand(
    <g>
      <path className="f4-pole" d="M104 70h38M122 58v22" />
      <path className="f4-d" d="M107 72 116 108M140 72l-8 36M122 80v12" />
      <circle className="f4-wood" cx="124" cy="100" r="9" />
      <path className="f4-red" d="M116 109h16l4 16h-24Z" />
      <path className="f4-pole" d="m119 125-5 12M129 125l7 11M116 112l-9 4M132 112l9-5" style={{ strokeWidth: 4.500 }} />
    </g>,
  ),
  // An iron head: the cooking pot of the whole kitchen, riveted.
  铁: {
    slot: 'head',
    size: 1.06,
    Item: () => (
      <g>
        <path className="f4-iron" d="M22 40C16 4 36-16 60-16s44 20 38 56q-7 4-10-6-28-9-56 0-3 10-10 6Z" />
        <path className="f4-iron" d="M54-24h12v10H54zM24 24q36-14 72 0l-1 11q-35-12-70 0Z" style={{ fill: '#80838f' }} />
        <path className="f4-w" d="M34 8q4-14 16-18M28 29h.1M44 26h.1M60 25h.1M76 26h.1M92 29h.1" />
        <path className="f4-d" d="m74-6-6 7 8 3-4 7" />
      </g>
    ),
  },
  // Everything on the mountain gets three stars out of five.
  挺: {
    slot: 'head',
    Item: () => (
      <g>
        <Star x={6} y={24} /><Star x={26} y={-2} /><Star x={60} y={-13} /><Star x={94} y={-2} on={false} /><Star x={114} y={24} on={false} />
      </g>
    ),
  },
  // The bead curtain of an emperor, king of one flat rock.
  王: {
    slot: 'head',
    size: 1.05,
    Item: () => (
      <g>
        <path className="f4-gold" d="M40 22c0-18 8-28 20-28s20 10 20 28q-20-8-40 0Z" />
        <path className="f4-red" d="M14-18h92l8 12H6Z" />
        <path className="f4-d" d="M14-6v42M28-6v34M92-6v34M106-6v42" style={{ stroke: '#e3ae3f' }} />
        {[14, 28, 92, 106].map((x) => (
          <g key={x}>
            <circle className="f4-jade" cx={x} cy="8" r="4.500" />
            <circle className="f4-red" cx={x} cy={x === 14 || x === 106 ? 36 : 28} r="5" />
          </g>
        ))}
        <circle className="f4-jade" cx="60" cy="8" r="6" />
      </g>
    ),
  },
  // Silver by the boatload, counted and recounted.
  银: {
    slot: 'around',
    Item: () => (
      <g>
        {[[-20, 120], [10, 126], [86, 126], [116, 120], [-6, 106], [102, 106], [118, 90]].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path className="cast-silver" d="M7 4q9-15 18 0ZM-4-1q8 8 20 5t20-5q0 19-20 18T-4-1Z" />
          </g>
        ))}
        <Spark x={-10} y={82} r={8} /><Spark x={136} y={72} r={9} />
      </g>
    ),
  },
  // The two pheasant plumes of a stage hero.
  英: {
    slot: 'head',
    Item: () => (
      <g>
        {[1, -1].map((k) => (
          <g key={k} transform={k < 0 ? 'translate(120 0) scale(-1 1)' : undefined}>
            <path className="f4-tiger" d="M54 16C46-26 10-42-32-2-20-8-10-10-2-8 18-22 38-10 46 18Z" />
            <path className="f4-d" d="M50 16C40-20 8-30-28-4M30-18l-2 10M14-22l-4 11M-2-21l-8 12M42-6l-7 8" />
          </g>
        ))}
        <path className="f4-red" d="M32 30q28-16 56 0l-4-13q-24-13-48 0Z" />
        <circle className="f4-gold" cx="60" cy="13" r="8.500" />
      </g>
    ),
  },
  // Step nine hundred and something of a thousand.
  步: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f4-stone" d="M44 142v-14h24v-20h24V88h24V68h30v74Z" />
        <path className="f4-w" d="M46 129h20M70 109h20M94 89h20M118 69h26" />
        <path className="f4-stone" d="M-26 142v-12h28v12Z" />
        <path className="f4-r" d="M-20 118h.1M-4 108h.1M-22 96h.1" style={{ strokeWidth: 8 }} />
      </g>
    ),
  },
  // The first of the month, again and proud of it.
  初: {
    slot: 'hand',
    Item: ({ mood, free }) => (
      <Held mood={mood} free={free}>
        <path className="cast-paper" d="M90 46h58v62H90Z" />
        <path className="f4-red" d="M90 46h58v18H90Z" />
        <path className="f4-d" d="M104 38v16M134 38v16" style={{ strokeWidth: 5 }} />
        <path className="rig-red" d="m106 76 14-8h8v32h-11V79l-11 5Z" />
      </Held>
    ),
  },
  // News by pigeon, delivered to the top of the head.
  传: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f4-mist" d="M34-2q-8-30 24-32 2-22 24-22 18 2 18 18l12 5-13 4q-2 24-22 29Q48 10 34-2ZM34-2-4-10l12-10-18-10 40-2Z" />
        <path className="f4-white" d="M52-22q16-26 40-20-4 24-30 30Z" />
        <circle className="f4-ink" cx="86" cy="-44" r="3.5" />
        <g transform="rotate(12 112 -18)">
          <path className="cast-paper" d="M96-30h40v26H96Z" />
          <path className="f4-r" d="m96-30 20 14 20-14" />
        </g>
      </g>
    ),
  },
  // Snapped clean in two, still performing.
  断: hand(
    <g>
      <path className="f4-iron" d="m104 80-2-26 8 6 4-9 6 10 6-5v24Z" />
      <path className="f4-gold" d="M94 80h38v10H94Z" />
      <path className="f4-wood" d="M108 90h11v28h-11Z" />
      <g transform="rotate(34 134 20)">
        <path className="f4-iron" d="M121 38V4l13-20 13 20v34l-6-6-6 9-6-10Z" />
      </g>
      <path className="f4-d" d="M100 40 88 30M98 56l-14 1M140 56l13 7" />
    </g>,
    0.95,
  ),
  // Sun-proof from head to tentacle, for three steps across the yard.
  防: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="f4-peach" d="M2 96C-8 30 22-14 60-14s68 44 58 110l-18 12 2-48C100 34 84 20 60 20S18 34 18 60l2 48Z" />
        <path className="f4-peach" d="M8 28q52-44 104 0-52-18-104 0Z" />
        <path className="f4-dot" d="M16 50a4 4 0 1 0 8 0 4 4 0 0 0-8 0M34 4a4 4 0 1 0 8 0 4 4 0 0 0-8 0M82 6a4 4 0 1 0 8 0 4 4 0 0 0-8 0M100 54a4 4 0 1 0 8 0 4 4 0 0 0-8 0M6 82a4 4 0 1 0 8 0 4 4 0 0 0-8 0M106 82a4 4 0 1 0 8 0 4 4 0 0 0-8 0" />
        <path className="f4-mist" d="M24 74q36-10 72 0-4 30-36 32T24 74Z" />
        <path className="f4-w" d="M38 86q22 6 44 0M42 95q18 5 36 0" />
        <path className="f4-navy" d="M24 48h31q2 22-15 22T24 48ZM65 48h31q1 22-16 22T65 48Z" />
        <path className="f4-d" d="M55 52q5-5 10 0" />
        <path className="f4-w" d="M31 54q2-3 7-3M72 54q2-3 7-3" />
      </g>
    ),
  },
  // A sack of small blessings.
  福: {
    slot: 'back',
    size: 1.05,
    Back: () => (
      <g>
        <path className="f4-red" d="M94 24C84 10 78-2 86-10l12 8 10-14 8 15 14-5c4 10-6 22-14 30 28 10 40 40 30 66-8 22-40 30-62 18L68 60c4-18 14-30 26-36Z" />
        <path className="f4-g" d="M90 24q16 8 30 0M106 28l12 18M106 28l-2 18" />
        <circle className="f4-gold" cx="122" cy="78" r="13" />
        <path className="f4-d" d="M117 73h10v10h-10z" />
      </g>
    ),
    Item: () => <g><Spark x={-2} y={40} r={9} /><Spark x={12} y={8} r={6} /></g>,
  },
  // Carries the whole team, which is asleep.
  负: {
    slot: 'head',
    size: 1,
    Item: () => (
      <g>
        {[[-12, -40], [36, -52], [84, -40]].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(.4)`}>
            <path className="f4-tot" d={BODY + FIN_L + FIN_R} />
            <path className="muc-line" d="M32 68q11 10 22 0M66 68q11 10 22 0M52 88q8 6 16 0" />
          </g>
        ))}
        <path className="f4-wood" d="M-20 4h160v12H-20Z" />
      </g>
    ),
  },
  // Head in the tiger's mouth (it is a cloth tiger).
  敢: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f4-tiger" d="M14 56C-2 14 24-18 60-18s62 32 46 74L96 48C94 30 80 22 60 22S26 30 24 48Z" />
        <path className="f4-tiger" d="M26-4 14-24l24 8ZM94-4l12-20-24 8Z" />
        <path className="f4-white" d="m27 40 9-10 2 15ZM41 26l8-3-1 14ZM93 40l-9-10-2 15ZM79 26l-8-3 1 14Z" />
        <circle className="f4-white" cx="44" cy="3" r="7" /><circle className="f4-white" cx="76" cy="3" r="7" />
        <path className="f4-ink" d="M44-1v8h-3v-8ZM79-1v8h-3v-8ZM53 11h14l-7 8ZM56-18l4 12 4-12ZM12 24l14 2-12 6ZM108 24l-14 2 12 6Z" />
      </g>
    ),
  },
  // A cup awarded by itself to itself.
  功: hand(
    <g>
      <path className="f4-g" d="M101 78c-14 0-12 18 6 18M135 78c14 0 12 18-6 18" />
      <path className="f4-gold" d="M100 68h36c0 22-7 32-18 32s-18-10-18-32ZM113 99h10v12h-10zM103 110h30v11h-30z" />
      <path className="f4-w" d="M107 75q0 10 5 16" />
      <Spark x={142} y={56} r={8} />
    </g>,
  ),
  // As old as the mossy tablet it lives against.
  古: {
    slot: 'back',
    size: 1.05,
    Back: () => (
      <g>
        <path className="f4-stone" d="M2 130V18C2-10 40-14 60-14s58 4 58 32v112Z" />
        <path className="f4-d" d="M10 40h10M10 56h12M10 72h8M100 40h10M98 56h12M102 72h8m-4-40-8 14 6 8" />
        <path className="f4-jade" d="M10 6c4-14 22-20 34-14-2 10-12 8-16 16s-18 8-18-2ZM84 118c10-10 28-8 34 4v10H86q-10-6-2-14Z" />
        <path className="f4-wood" d="M-14 130h148v10H-14z" style={{ fill: '#a9a49a', stroke: '#69645a' }} />
      </g>
    ),
    Item: () => <path className="f4-jade" d="M44 10c2-10 16-12 20-4s12 4 12 10c-8 4-10-2-16 2s-18 2-16-8Z" />,
  },
  // Two spare eyes, on duty.
  怪: {
    slot: 'head',
    size: 0.95,
    Skin: () => <path className="muc-limb" d="M46 20C38 6 20 10 24-10M74 20C78 0 98 6 96-14" style={{ strokeWidth: 6 }} />,
    Item: () => (
      <g>
        <circle className="cast-eyeball" cx="24" cy="-12" r="14" />
        <circle className="cast-eyeball" cx="96" cy="-16" r="11" />
        <circle className="f4-ink" cx="28" cy="-10" r="6" /><circle className="f4-ink" cx="93" cy="-14" r="4.500" />
      </g>
    ),
  },
  // Festival night, wherever it stands.
  华: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f4-pole" d="M-14 130V-6q74-40 148 0v136" />
        {[-14, 134].map((x) => (
          <g key={x}>
            <path className="f4-d" d={`M${x} -4v14`} />
            <ellipse className="f4-red" cx={x} cy="34" rx="25" ry="23" />
            <path className="f4-g" d={`M${x} 14q-14 20 0 40M${x} 14q14 20 0 40M${x} 60v18M${x - 7} 60l-3 16M${x + 7} 60l3 16`} style={{ strokeWidth: 3 }} />
            <path className="f4-gold" d={`M${x - 13} 7h26v9h-26ZM${x - 13} 53h26v9h-26Z`} />
          </g>
        ))}
      </g>
    ),
    Item: () => <g><Spark x={60} y={-34} r={10} /></g>,
  },
  // Turning into a butterfly; one wing is still loading.
  化: {
    slot: 'back',
    size: 0.9,
    Back: () => (
      <g>
        <path className="f4-peach" d="M36 62C20 8-34-4-30 34c2 22 18 30 36 32-24 6-28 32-10 38 18 6 34-12 40-26Z" />
        <circle className="f4-white" cx="-10" cy="28" r="9" /><circle className="f4-white" cx="2" cy="84" r="6" />
        <path className="f4-mist" d="M90 66c6-18 34-28 36-12 2 14-14 16-24 18 14 2 16 18 4 18s-18-10-20-16Z" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f4-d" d="M50 10Q44-14 30-16M70 10q6-24 20-26" style={{ stroke: '#d9697a', strokeWidth: 3.500 }} />
        <circle className="f4-peach" cx="30" cy="-16" r="5" /><circle className="f4-peach" cx="90" cy="-16" r="5" />
        <path className="cast-board" d="M8 122q10-12 26-6l-6 6 8 4-14 10q-16 0-14-14Z" />
      </g>
    ),
  },
  // One pebble a day, none ever put down.
  积: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <ellipse className="f4-stone" cx="60" cy="14" rx="30" ry="9" />
        <ellipse className="f4-jade" cx="66" cy="0" rx="22" ry="7.500" />
        <ellipse className="f4-stone" cx="54" cy="-13" rx="18" ry="7" />
        <ellipse className="f4-peach" cx="65" cy="-25" rx="14" ry="6.500" />
        <ellipse className="f4-mist" cx="55" cy="-36" rx="10" ry="6" />
        <circle className="f4-gold" cx="62" cy="-46" r="5" />
        <path className="f4-d" d="M94-30q8 4 8 12M28-22q-8 4-9 12" style={{ stroke: '#8d857a', strokeWidth: 3 }} />
      </g>
    ),
  },
  // Birds on a tree; the tree was not asked.
  集: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f4-pole" d="M-12 28 40 8M80 8l52 18M52 8 46-4" style={{ strokeWidth: 6 }} />
        {([['f4-mist', 2, 8, 1], ['f4-duck', 60, -12, 1], ['f4-peach', 118, 8, -1]] as const).map(([c, x, y, k]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${k} 1)`}>
            <path className={c} d="M-18 2-12-4C-10-18 12-20 14-4c2 16-18 20-24 8Z" />
            <path className="f4-tiger" d="m14-8 10 3-10 5Z" />
            <circle className="f4-ink" cx="6" cy="-7" r="2.400" />
            <path className="f4-d" d="M-3 13v6M5 13v6" />
          </g>
        ))}
      </g>
    ),
  },
  // Three balls, sometimes four on the floor.
  技: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f4-d" d="M8 58Q4-20 60-16t52 74" style={{ stroke: '#a89f8f', strokeDasharray: '2 10', strokeWidth: 4 }} />
        <circle className="f4-red" cx="8" cy="34" r="13" />
        <circle className="f4-gold" cx="60" cy="-16" r="13" />
        <circle className="f4-jade" cx="114" cy="30" r="13" />
        <path className="f4-w" d="M3 29q2-4 6-4M55-21q2-4 6-4M109 25q2-4 6-4" />
      </g>
    ),
  },
  // Carries its patience on its back.
  坚: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f4-jade" d="M-20 98C-20 30 16 6 60 6s80 24 80 92q-80 24-160 0Z" style={{ fill: '#4f9d7d' }} />
        <path className="f4-d" d="m2 40 22 12-4 28-30 6M118 40 96 52l4 28 30 6M24 52l-2-32M96 52l2-32M20 80l8 26M100 80l-8 26" style={{ stroke: '#1f4a3a', strokeWidth: 3.500 }} />
        <path className="f4-wood" d="M-24 94q84 26 168 0v12q-84 28-168 0Z" style={{ fill: '#d9c48a' }} />
      </g>
    ),
    Item: () => <path className="f4-r" d="M32 36q28-10 56 0" style={{ strokeWidth: 6 }} />,
  },
  // The future, in a ball.
  将: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <circle className="f4-orb" cx="116" cy="92" r="30" />
        <path className="f4-w" d="M96 88q2-16 18-20" />
        <Star x={122} y={94} />
        <Spark x={108} y={106} r={6} />
        <path className="f4-gold" d="M92 116h48l8 18H84Z" />
        <Spark x={150} y={62} r={9} />
      </g>
    ),
  },
  // One grain of rice, examined with full attention.
  精: {
    slot: 'eyes',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f4-pole" d="M28 82 8 104" style={{ strokeWidth: 9 }} />
        <circle className="muc-white" cx="42" cy="64" r="24" />
        <circle className="muc-dark" cx="45" cy="66" r="15" />
        <circle className="muc-white" cx="51" cy="59" r="6" />
        <circle cx="42" cy="64" r="25" fill="none" stroke="#c98f2c" strokeWidth="6.500" />
        <path className="f4-white" d="M110 112c-8-6-4-22 6-26 8 6 6 22-6 26Z" />
        <Spark x={132} y={82} r={8} />
      </g>
    ),
  },
  // Exhibit A: one tentacle print.
  据: hand(
    <g>
      <path className="cast-paper" d="M94 36h56v74H94Z" />
      <path className="f4-print" d="M113 96c-12-24-2-44 10-44s20 16 14 36M121 96c-9-20-3-35 3-35 7 0 10 11 6 25M130 96c-2-6 3-12 0-20q-4-8-7 2t4 16M106 88q-8-24 6-38M138 50q12 14 6 40" />
    </g>,
  ),
  // Eat or sleep: the flower will tell.
  决: hand(
    <g>
      <path className="f4-d" d="M106 108q8-18 14-36" style={{ stroke: '#4d8b3c', strokeWidth: 4.500 }} />
      {[0, 45, 90, 135, 180, 225, 315].map((a) => (
        <ellipse key={a} className="f4-white" cx="122" cy="43" rx="7" ry="13" transform={`rotate(${a} 122 58)`} />
      ))}
      <circle className="f4-gold" cx="122" cy="58" r="9" />
      <ellipse className="f4-white" cx="140" cy="102" rx="6" ry="11" transform="rotate(50 140 102)" />
      <ellipse className="f4-white" cx="130" cy="128" rx="6" ry="11" transform="rotate(100 130 128)" />
    </g>,
    0.88,
  ),
  // Snip. Nothing drags on.
  绝: hand(
    <g>
      <path className="f4-r" d="M66 30q22 14 40 6M140 36q18 10 34-6" />
      <path className="f4-iron" d="M110 22l8-2 14 52-8 6ZM146 26l7 5-26 46-9-5Z" />
      <circle className="f4-gold" cx="123" cy="74" r="5" />
      <path className="f4-loop" d="m121 76-12 14M125 76l12 14" style={{ stroke: '#e3ae3f' }} />
      <circle className="f4-loop" cx="103" cy="99" r="11" style={{ stroke: '#e3ae3f' }} />
      <circle className="f4-loop" cx="143" cy="99" r="11" style={{ stroke: '#e3ae3f' }} />
    </g>,
    0.95,
  ),
  // Standing on a single post, asleep, not falling.
  立: {
    slot: 'around',
    size: 0.95,
    Back: () => (
      <g>
        <path className="f4-wood" d="M36 122h48v34H36Z" />
        <path className="f4-wood" d="M22 154h76v10H22Z" />
        <ellipse className="f4-wood" cx="60" cy="122" rx="27" ry="7" style={{ fill: '#ecc894' }} />
        <path className="f4-r" d="M36 140h48" />
      </g>
    ),
    Item: () => <path className="f4-d" d="M-8 100q-6 10-2 22M128 100q6 10 2 22" />,
  },
  // Cheering so hard the back of it caught fire.
  烈: {
    slot: 'back',
    size: 1.05,
    Back: () => (
      <g className="f4-flame">
        <path className="f4-red" d="M20 108C-16 96-20 64-2 40c0 14 6 20 12 22C0 34 14 14 30 4c-2 16 6 22 12 24C36 4 48-18 70-26c-8 20 8 28 14 42 8-4 10-14 8-24 18 14 24 34 18 50 8 0 14-10 14-18 20 28 20 66-24 84Z" />
        <path className="f4-tiger" d="M24 104C2 92 4 72 12 60c2 10 8 14 14 14-6-22 6-34 14-40 0 14 6 16 12 20-2-18 8-30 18-34-4 18 16 26 14 44 8-2 12-8 12-16 14 20 18 44-6 56Z" />
      </g>
    ),
    Item: () => <path className="f4-g" d="M-20 100l-10 4M140 104l10 2M134 20l8-8" />,
  },
  // Its soul lamp, which it takes everywhere, out of the draught.
  命: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <circle className="f4-glow" cx="60" cy="-12" r="24" />
        <path className="f4-gold" d="M36 4h48q-6 16-24 16T36 4ZM48 18h24l6 8H42Z" />
        <g className="f4-flame">
          <path className="f4-tiger" d="M60-34c14 16 18 34 0 36-18-2-14-20 0-36Z" />
          <path className="f4-duck" d="M60-18c7 8 8 17 0 18-8-1-7-10 0-18Z" />
        </g>
        <path className="f4-d" d="M92-20q10 0 14-6M90-6h18M30-18q-8 0-12-5" style={{ stroke: '#8fb8d8', strokeWidth: 3.500 }} />
      </g>
    ),
  },
  // The top of the hat went long ago; the hat did not.
  破: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="cast-board" d="M-14 40 40-6l4 12 8-4 2 14 10-6 6 10 6-16 6 6 2-14 50 44q-66 16-148 0Z" />
        <path className="f4-d" d="M-2 36 34 6M24 40l16-24M122 36 90 6M98 40 84 18" style={{ stroke: '#b9925a' }} />
        <path className="f4-red" d="m92 20 20 4-4 16-20-4Z" />
        <path className="f4-w" d="m95 24-2 8m8-7-2 9m8-7-2 8" style={{ strokeWidth: 2.4 }} />
        <path className="f4-rope" d="m34-8 8 14M30 4l12 8M86-4l-6 12" />
      </g>
    ),
  },
  // Hat, rabbit, applause.
  奇: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f4-white" d="M50-14C36-22 34-52 44-52s16 20 14 36ZM70-14c14-6 24-32 14-36s-20 18-22 34Z" />
        <path className="f4-r" d="M47-42q0 14 7 22M80-40q-2 14-10 20" style={{ stroke: '#f2a0a6' }} />
        <circle className="f4-white" cx="60" cy="-10" r="17" />
        <circle className="f4-ink" cx="53" cy="-13" r="2.800" /><circle className="f4-ink" cx="67" cy="-13" r="2.800" />
        <path className="f4-d" d="M56-6q4 4 8 0" />
        <path className="f4-navy" d="M36-4h48l-4 24H40ZM20 16h80q6 6 0 12H20q-6-6 0-12Z" />
        <path className="f4-g" d="M39 11h42" />
        <Spark x={4} y={-8} r={9} /><Spark x={116} y={-18} r={11} />
      </g>
    ),
  },
  // The arms of somebody who has done nothing else all year.
  强: {
    slot: 'around',
    size: 1.12,
    Skin: () => (
      <g>
        {[1, -1].map((k) => (
          <path key={k} transform={k < 0 ? 'translate(120 0) scale(-1 1)' : undefined} d="M30 70C18 70 12 80 4 76c-4-8-6-20-4-28l-6-6c-6-10 0-20 10-20s16 8 14 18l-4 6c0 8 1 13 4 16 6-10 20-10 28 2 6 14-4 30-16 26Z" />
        ))}
      </g>
    ),
    Item: () => (
      <g>
        <path className="f4-w" d="M5 84q9 8 20 2M115 84q-9 8-20 2M2 60q-2-8 1-13M118 60q2-8-1-13" style={{ opacity: 0.6 }} />
        <path className="f4-r" d="m-4 42 18-4M124 42l-18-4" style={{ strokeWidth: 9 }} />
      </g>
    ),
  },
  // Chocolate, broken into perfectly even squares.
  巧: hand(
    <g transform="rotate(14 118 84)">
      <path className="f4-wood" d="M102 50h34l-6 6 4 6-4 3v35h-28Z" style={{ fill: '#7a4a2a', stroke: '#452613' }} />
      <path className="f4-d" d="M119 58v34M102 70h28M102 84h28" style={{ stroke: '#c08a5c' }} />
      <path className="f4-red" d="M99 90h34v28H99z" />
      <path className="f4-gold" d="M99 88h34v8H99z" />
    </g>,
    0.8,
  ),
  // Standing by for anybody who slips in the pond.
  救: hand(
    <g>
      <path className="f4-rope" d="M106 102Q112 130 134 120" />
      <circle className="f4-buoy-o" cx="138" cy="94" r="26" />
      <circle className="f4-buoy" cx="138" cy="94" r="26" />
      <circle className="f4-buoy f4-stripes" cx="138" cy="94" r="26" style={{ strokeDasharray: '20 20.8' }} />
    </g>,
    0.95,
  ),
  // A thousand catties on one thread.
  危: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f4-pole" d="M142-50H52M104-50l-12-10" style={{ strokeWidth: 8 }} />
        <path className="f4-d" d="M60-46v18M57-40l-8 4M63-36l7 5" />
        <path className="f4-stone" d="m32-10 14-16 24-4 22 12-4 18-20 8-26-4Z" />
        <path className="f4-d" d="m46-14 12 6-2 10M70-20l6 10" />
        <path className="f4-d" d="M24 4q-6 4-5 10M98 6q6 4 5 10" style={{ stroke: '#8d857a', strokeWidth: 3 }} />
      </g>
    ),
  },
  // Ribbons of an apprentice immortal; it has not learnt to steer them.
  神: {
    slot: 'back',
    size: 1.02,
    Back: () => (
      <g>
        <path className="f4-ribbon" d="M-24 120C14 110 8 88-6 72S-8 32 18 30C0-10 36-36 60-34s60 24 42 64c26 2 38 26 24 42s-20 38 18 48" />
        <path className="f4-ribbon f4-blue" d="M-8 130c30-6 30-24 20-38M128 130c-30-6-30-24-20-38" />
        <circle className="f4-glow" cx="60" cy="30" r="56" />
      </g>
    ),
    Item: () => <g><Spark x={-18} y={16} r={8} /><Spark x={132} y={4} r={10} /></g>,
  },
  // Laurels for the one board game it has ever won.
  胜: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        {[[18, 30, -10], [20, 15, 18], [28, 3, 42], [40, -6, 62]].map(([x, y, a]) => (
          <g key={a}>
            <ellipse className="f4-jade" cx={x} cy={y} rx="7" ry="13" transform={`rotate(${a - 24} ${x} ${y})`} style={{ fill: '#7cb45a', stroke: '#3f6b2a' }} />
            <ellipse className="f4-jade" cx={120 - x} cy={y} rx="7" ry="13" transform={`rotate(${24 - a} ${120 - x} ${y})`} style={{ fill: '#7cb45a', stroke: '#3f6b2a' }} />
          </g>
        ))}
        <path className="f4-red" d="m18 36-20 22 12-2 2 12 14-28ZM102 36l20 22-12-2-2 12-14-28Z" />
        <circle className="f4-gold" cx="60" cy="-12" r="11" />
        <path className="f4-d" d="m56-13 4-4v10" />
      </g>
    ),
  },
  // Moved into a boulder, rent free.
  石: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f4-stone" d="M-18 134C-24 108-10 86 10 90c10 2 10 10 26 12 16 4 30 4 48 0 14-4 14-18 30-16 22 4 32 28 24 48Z" />
        <path className="f4-stone" d="m112 80 8-16 18 2 4 16-14 6Z" />
        <path className="f4-d" d="m2 112 14 6-4 12M106 108l-10 10 6 14M54 116h16" />
        <path className="f4-jade" d="M-10 98c4-12 20-14 24-6 6 0 12 6 6 10-8-2-10 4-18 2s-14 0-12-6Z" style={{ fill: '#8bbb6a', stroke: '#4d7a36' }} />
      </g>
    ),
  },
  // Every beginning gets a gong.
  始: hand(
    <g>
      <path className="f4-pole" d="M104 132V46h44v86" />
      <path className="f4-rope" d="m112 48 4 16M140 48l-4 16" />
      <circle className="f4-gold" cx="126" cy="82" r="21" />
      <circle className="f4-gold" cx="126" cy="82" r="8" style={{ fill: '#d99a2e' }} />
      <path className="f4-pole" d="m104 108 10-16" style={{ strokeWidth: 5 }} />
      <circle className="f4-red" cx="115" cy="90" r="6" />
    </g>,
  ),
  // Waits for the big one and rides it.
  势: {
    slot: 'back',
    size: 0.95,
    Back: () => (
      <g>
        <path className="f4-sea" d="M-44 132C-38 58 2-20 70-28c46-4 82 22 74 50-4 18-30 16-28-2 1-8 8-10 8-10-14-12-44 0-42 28 2 40 34 76 80 94Z" />
        <path className="f4-w" d="M-20 90Q-8 24 40 0M46-12q34-14 66 0M-26 118q4-12 12-22" />
      </g>
    ),
    Item: () => <path className="f4-warn" d="M-30 122q90 26 182-4-20 30-92 30t-90-26Z" />,
  },
  // First in line; the line is three ducklings.
  首: {
    slot: 'around',
    size: 0.9,
    Back: () => (
      <g>
        {[[-30, 118], [-2, 104], [134, 116]].map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path className="f4-duck" d="M-16 6c-2 16 30 20 32 2 2-10-6-10-8-6 4-12-4-20-12-18s-10 12-4 18c-2 2-6 1-8 4Z" />
            <path className="f4-tiger" d={i === 2 ? 'm-10-10-11 3 11 5Z' : 'm6-10 11 3-11 5Z'} />
            <circle className="f4-ink" cx={i === 2 ? -3 : 0} cy="-10" r="2.400" />
          </g>
        ))}
      </g>
    ),
    Item: () => (
      <g>
        <path className="f4-pole" d="M60 8v-44" style={{ strokeWidth: 5 }} />
        <path className="f4-red" d="M62-36h36l-10 11 10 11H62Z" />
      </g>
    ),
  },
  // Year of the dog, and proud of it.
  属: {
    slot: 'neck',
    size: 0.82,
    Skin: () => (
      <g>
        <path d="M40 22C18 0-8 14-8 42c0 20 8 30 18 24 8-6 6-20 14-28ZM80 22c22-22 48-8 48 20 0 20-8 30-18 24-8-6-6-20-14-28Z" />
        <path className="muc-limb" d="M92 98c26 4 38-14 30-32" style={{ strokeWidth: 10 }} />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f4-r" d="M27 92q33 18 66 0" style={{ strokeWidth: 8 }} />
        <path className="f4-white" d="M48 108c-8-8 2-18 7-9h10c5-9 15 1 7 9 8 8-2 18-7 9H55c-5 9-15-1-7-9Z" />
        <path className="f4-r" d="M4 38q-2 10 3 18M116 38q2 10-3 18" style={{ stroke: '#f2a0a6', strokeWidth: 6 }} />
      </g>
    ),
  },
  // Pick a card. No, another one.
  术: hand(
    <g>
      {[-30, 0, 30, 60].map((a, i) => (
        <g key={a} transform={`rotate(${a} 108 104)`}>
          <path className="f4-white" d="M96 50h24v42H96z" />
          <path className={i % 2 ? 'f4-ink' : 'rig-red'} d="m108 60 6 9-6 9-6-9Z" />
        </g>
      ))}
    </g>,
    0.95,
  ),
  // Broke through to the next stage in the middle of a meal.
  突: {
    slot: 'around',
    size: 0.95,
    Back: () => (
      <g>
        <ellipse cx="60" cy="100" rx="86" ry="24" fill="none" stroke="#efbe52" strokeWidth="9" />
        <ellipse cx="60" cy="100" rx="60" ry="14" fill="none" stroke="#ffd97a" strokeWidth="5" />
        <path className="f4-g" d="M-8 62V8M128 62V8m-145 11 9-15 9 15m94 0 9-15 9 15M36-4V-22M84-4v-18" style={{ strokeWidth: 6 }} />
        <path className="f4-stone" d="m38 4-10-18 16 4ZM84 6l14-16-2 18ZM60-12l-8-20 18 8Z" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f4-stone" d="m-22 134 12-20 22 6-4 16ZM110 136l-4-18 26-8 10 22ZM30 138l10-12 14 6-2 8ZM-20 80l14-4 2 14ZM126 66l16 6-12 12Z" />
      </g>
    ),
  },
  // A scarf that goes round nine times.
  围: {
    slot: 'neck',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f4-mist" d="M90 100l16 40 22-6-14-40Z" />
        <path className="f4-d" d="m106 140-2 10m10-12-1 10m10-12 1 10" />
        <path className="f4-mist" d="M16 92q44 24 88 0l6 14q-50 30-100 0ZM10 108q50 30 100 0l2 12q-52 30-104 0Z" />
        <path className="f4-mist" d="M22 88q38 16 76 0 8 6 4 12-42 22-84 0-4-6 4-12Z" />
        <path className="f4-r" d="M26 98q34 14 68 0M20 115q40 20 80 0M112 122l10-4" style={{ strokeWidth: 3.500 }} />
      </g>
    ),
  },
  // Could not wait for posterity to put up the statue.
  伟: {
    slot: 'around',
    size: 1.1,
    Item: () => (
      <g>
        <path className="f4-stone" d="M6 118h108v12H6ZM18 130h84l6 24H12Z" />
        <path className="f4-gold" d="M40 135h40v13H40z" />
        <path className="f4-stone" d="M0 154h120v8H0z" />
        <path className="f4-d" d="M50 141.500h20" />
        <Spark x={-8} y={20} r={12} /><Spark x={128} y={40} r={10} /><Spark x={118} y={2} r={7} />
      </g>
    ),
  },
  // A sentry box with candy stripes: somebody is on guard.
  卫: {
    slot: 'around',
    size: 0.9,
    Back: () => (
      <g>
        {[-24, 122].map((x) => (
          <g key={x}>
            <path className="f4-white" d={`M${x} 10h22v126h-22Z`} />
            <path className="rig-red" d={`M${x} 28l22-12v18l-22 12ZM${x} 66l22-12v18l-22 12ZM${x} 104l22-12v18l-22 12Z`} />
          </g>
        ))}
        <path className="f4-red" d="M-36 14 60-36l96 50Z" />
        <circle className="f4-gold" cx="60" cy="-34" r="7" />
      </g>
    ),
    Item: () => <path className="f4-wood" d="M-32 130h184v10H-32Z" />,
  },
  // Has been shaking this hand since breakfast.
  握: hand(
    <g>
      <g transform="matrix(1.3 0 0 1.3 -29 -30)">
      <path className="f4-navy" d="m128 84 34 2v34l-34 2Z" />
      <path className="f4-white" d="M122 82h11v42h-11Z" />
      <path className="f4-skin" d="M124 86c-10-6-22-4-30 6-4 6 2 10 8 6l8-4-10 14c-4 7 3 11 8 6l-2 5c-1 6 6 8 10 3 1 5 8 6 12 1l6-7Z" />
      <path className="f4-skin" d="M112 84c-10 0-20 8-22 16s6 10 10 3l12-9Z" />
      <path className="f4-d" d="M86 76l-7-10M106 70l-2-12M92 130l-8 9M110 136l-1 12" />
      </g>
    </g>,
  ),
  // Nunchaku: the other end always finds its owner.
  武: hand(
    <g>
      <path className="f4-pole" d="m105 112 12-38" style={{ stroke: '#8a3f2a', strokeWidth: 10 }} />
      <path className="f4-d" d="M119 68c18-28 4-52-14-58" style={{ stroke: '#83858f', strokeDasharray: '1 8', strokeWidth: 6 }} />
      <path className="f4-pole" d="m103 8-36-8" style={{ stroke: '#8a3f2a', strokeWidth: 10 }} />
      <Spark x={58} y={-12} r={13} /><Spark x={38} y={6} r={7} />
    </g>,
  ),
  // Hiding, with three arrows pointing at it.
  显: {
    slot: 'around',
    size: 0.92,
    Item: () => (
      <g>
        {[[2, 22, -48], [60, -6, 0], [118, 22, 48]].map(([x, y, a]) => (
          <path key={x} className="f4-red" d="M-9-44h18v24h13L0 4l-22-24h13Z" transform={`translate(${x} ${y}) rotate(${a})`} />
        ))}
      </g>
    ),
  },
  // A warning sign, for a puddle.
  险: hand(
    <g>
      <path className="f4-pole" d="M106 114 120 76" />
      <path className="f4-warn" d="M122 14 162 86H82Z" />
      <path className="f4-ink" d="M117 40h11l-2 24h-7Z" />
      <circle className="f4-ink" cx="122.500" cy="73" r="6" />
    </g>,
    0.95,
  ),
  // Trying out life as a square.
  形: {
    slot: 'around',
    Skin: () => <path d="M8 18q0-10 10-10h84q10 0 10 10v82q0 10-10 10H18q-10 0-10-10Z" />,
    Item: () => (
      <g>
        <path className="f4-w" d="M19 40V23q0-4 4-4h17" style={{ opacity: 0.6 }} />
        <circle className="f4-red" cx="-14" cy="26" r="12" />
        <path className="f4-gold" d="m134-4 15 26h-30Z" />
        <path className="f4-jade" d="m-20 92h18v18h-18z" />
      </g>
    ),
  },
  // Under a small mountain, like someone famous.
  压: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f4-jade" d="M-20 36C-2 30 8 6 26 6l8 8 22-48 18 34 12-10c16 10 24 40 50 46-30 6-44-4-76-6s-60 14-80 6Z" style={{ fill: '#6da77f' }} />
        <path className="f4-white" d="m44-8 12-26 11 21-8-3-4 7-5-6Z" />
        <path className="f4-wood" d="M95-6h5v10h-5z" /><path className="f4-jade" d="m97-30 12 25H85Z" style={{ fill: '#3f7a52' }} />
        <path className="f4-d" d="M16 22l10-6M100 24l12 4" style={{ stroke: '#3f6b4d' }} />
      </g>
    ),
  },
  // A new recipe, not yet tried on anybody.
  验: hand(
    <g>
      <path className="f4-white" d="M108 62h16v18l18 30q4 10-8 10h-36q-12 0-8-10l18-30Z" />
      <path className="f4-jade" d="M100 101h32l7 12q2 5-5 5h-36q-7 0-5-5Z" style={{ stroke: 'none' }} />
      <path className="f4-wood" d="M105 58h22v8h-22z" />
      <circle className="f4-jade" cx="112" cy="47" r="6" /><circle className="f4-peach" cx="126" cy="34" r="8" /><circle className="f4-mist" cx="113" cy="20" r="5" />
    </g>,
    0.95,
  ),
  // Halving a bun to the last sesame seed.
  义: hand(
    <g>
      <path className="f4-pole" d="M108 112 118 36" style={{ strokeWidth: 5 }} />
      <path className="f4-g" d="M88 46 146 34" style={{ strokeWidth: 5 }} />
      <path className="f4-d" d="M90 46 78 72M90 46l12 26M145 35l-12 29M145 35l11 29" />
      <path className="f4-gold" d="M76 72h28q-2 12-14 12t-14-12ZM131 64h28q-2 12-14 12t-14-12Z" />
      <path className="f4-white" d="M81 72q0-14 9-14t9 14ZM136 64q0-14 9-14t9 14Z" />
      <circle className="f4-gold" cx="118" cy="36" r="6" />
    </g>,
    1.04,
  ),
  // Halt. Yes, the snail too.
  止: hand(
    <g>
      <path className="f4-pole" d="M104 132 120 70" />
      <circle className="f4-red" cx="122" cy="48" r="28" />
      <path className="f4-white" d="M112 62c-6-6-10-14-6-16 3-1 6 3 8 5V34q3-5 6 0v12-16q3-5 6 0v16-13q3-5 6 0v13-8q3-4 6 0v16c0 16-16 20-26 8Z" style={{ stroke: 'none' }} />
    </g>,
  ),
  // The same finger, many sizes up.
  指: hand(
    <g transform="rotate(14 114 90)">
      <path className="f4-pole" d="M108 122v-24" style={{ strokeWidth: 8 }} />
      <path className="f4-white" d="M96 98c-8-10-10-22-2-24 4-1 6 3 8 6V30c0-10 16-10 16 0v32q10-6 13 3 10-3 11 7 8 1 7 9c0 14-8 22-18 22h-22Z" />
      <path className="f4-d" d="M118 62v14M131 65v13M142 73v9" />
      <path className="f4-red" d="M99 100h34v10H99z" />
    </g>,
  ),
  // Dead centre.
  至: hand(
    <g>
      <path className="f4-pole" d="M106 114 120 84" />
      <circle className="f4-white" cx="126" cy="58" r="36" />
      <circle className="rig-red" cx="126" cy="58" r="26" />
      <circle className="f4-white" cx="126" cy="58" r="16" />
      <circle className="rig-red" cx="126" cy="58" r="7" />
      <path className="f4-pole" d="M126 58 160 22" />
      <path className="f4-jade" d="m150 30 4-22 12-2-2 18ZM156 36l22-2 6-12-20-2Z" />
    </g>,
    0.95,
  ),
  // Waving at a finish line nobody else has reached.
  终: hand(
    <g>
      <path className="f4-pole" d="M106 114 112 22" />
      <path className="f4-white" d="M112 22q13-8 24 0t22 0v40q-11 8-22 0t-24 0Z" />
      <path className="f4-ink" d="M112 22q6-4 12-4v14q-6 0-12 4ZM136 22q6 4 11 4v14q-5 0-11-4ZM124 32q6 0 12 4v14q-6-4-12-4ZM147 40q6 0 11-4v14q-5 4-11 4ZM112 50q6-4 12-4v14q-6 0-12 2ZM136 50q6 4 11 4v12q-5 0-11-4Z" />
    </g>,
  ),
  // Congratulations on whatever it is.
  祝: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f4-white" d="M26 22V0q34-10 68 0v22q-34-12-68 0Z" />
        <path className="f4-peach" d="M26 0q34-12 68 0v5q-6 8-11 0-6 10-12 0-5 8-11 0-6 9-12 0-5 8-11 0-6 6-11 0Z" />
        <path className="f4-r" d="M40-6v-14M60-8v-16M80-6v-14" style={{ strokeWidth: 6 }} />
        <path className="f4-duck" d="M40-35q8 9 0 12-8-3 0-12ZM60-41q8 9 0 12-8-3 0-12ZM80-35q8 9 0 12-8-3 0-12Z" />
        <path className="f4-r" d="M-4 8l-10-6M122 6l12-8" /><path className="f4-g" d="M2-16l-6-8M116-18l8-8" />
      </g>
    ),
  },
  // Round and round until nobody knows which way home is.
  转: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f4-arrow" d="M-8 78C-30 30 4-22 56-24" />
        <path className="f4-jade" d="m52-38 24 14-24 13Z" />
        <path className="f4-arrow" d="M128 56c22 48-12 90-64 94" />
        <path className="f4-jade" d="m68 137-24 13 24 14Z" />
      </g>
    ),
  },
  // Hourly report on the state of the clouds.
  状: hand(
    <g>
      <path className="f4-wood" d="M92 58h52v68H92z" />
      <path className="f4-white" d="M97 67h42v54H97z" />
      <path className="f4-iron" d="M108 53h20v13h-20z" />
      <path className="f4-r" d="m102 106 9-14 8 7 7-20 8 6" style={{ strokeWidth: 3.500 }} />
      <path className="f4-d" d="M103 76h16M102 113h32" />
    </g>,
  ),
  // The bun is always one step ahead.
  追: {
    slot: 'head',
    size: 0.88,
    Item: () => (
      <g>
        <path className="f4-pole" d="M26 54Q8-36 72-32t70 24" style={{ strokeWidth: 5 }} />
        <path className="f4-d" d="M142-8v28" />
        <path className="f4-white" d="M112 46c0-12 18-14 30-24 12 10 30 12 30 24s-13 18-30 18-30-6-30-18Z" />
        <path className="f4-d" d="M142 28q-12 6-14 16M142 28q12 6 14 16M142 28v14" style={{ stroke: '#b9a58a' }} />
        <circle className="rig-red" cx="142" cy="24" r="4.500" />
        <path className="f4-d" d="M128 16q-5-6 0-12M158 16q-5-6 0-12" style={{ stroke: '#a89f8f' }} />
      </g>
    ),
  },
  // Retreating with dignity, backwards.
  退: hand(
    <g>
      <path className="f4-pole" d="M106 116 118 26" style={{ strokeWidth: 5 }} />
      <path className="f4-white" d="M118 26q14-8 26 2t20 0l-4 36q-10 8-20 0t-26-2Z" />
      <path className="f4-d" d="M128 40q10 4 22 6" style={{ stroke: '#c9bda4' }} />
    </g>,
    0.9,
  ),
  // The seat is taken, says the sign.
  占: {
    slot: 'around',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f4-wood" d="M86 108h66v11H86ZM91 119h10l-4 20h-9ZM137 119h10l3 20h-9Z" />
        <path className="f4-pole" d="M119 108V84" />
        <path className="f4-warn" d="M92 52h54v34H92Z" />
        <text className="f4-sign" x="119" y="70">XÍ!</text>
      </g>
    ),
  },
  // Keys to every door, memory of none.
  主: {
    slot: 'neck',
    size: 1.02,
    Item: () => (
      <g>
        <path className="f4-r" d="M27 90q38 24 72 8" style={{ strokeWidth: 6 }} />
        <circle cx="103" cy="102" r="14" fill="none" stroke="#c98f2c" strokeWidth="5.500" />
        {[[-24, 'f4-gold'], [10, 'f4-iron'], [44, 'f4-gold']].map(([a, c]) => (
          <path key={a} className={c as string} d="M100 114h8v26h9v7h-9v4h6v7h-14Z" transform={`rotate(${-(a as number)} 104 104)`} />
        ))}
      </g>
    ),
  },
}
