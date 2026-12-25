// Realm 1, Nhà: what each of the ninety wears, carries or sits in. Box 120 x 130 as in soul/rig.tsx.
import type { ReactNode } from 'react'
import { BODY, FIN_L, FIN_R } from '../../mascot/shape'
import type { SoulMood } from '../../mascot/soul/rig'
import type { FolkLook } from '../types'
import './d1.css'

// ---------- shared ----------

type Pt = readonly [number, number]
/** Where the two arm tips are, by mood (soul/rig.tsx FACES), for whatever is held or worn on them. */
const TIPS: Partial<Record<SoulMood, readonly [Pt, Pt]>> = {
  cheer: [[9, 55], [111, 55]], scared: [[9, 55], [111, 55]], wave: [[12, 102], [111, 55]], yawn: [[12, 102], [111, 55]],
  scorn: [[31, 98], [89, 98]], proud: [[31, 98], [89, 98]], nag: [[31, 98], [106, 61]], think: [[12, 102], [74, 91]], bored: [[12, 102], [74, 91]],
  pout: [[73, 95], [47, 92]], charge: [[35, 88], [85, 88]], oops: [[35, 88], [85, 88]], shy: [[35, 88], [85, 88]],
  angry: [[10, 61], [110, 61]], sad: [[22, 115], [98, 115]], splat: [[-1, 70], [121, 70]], zoom: [[28, 117], [92, 117]],
}
const tips = (mood: SoulMood) => TIPS[mood] ?? ([[12, 102], [108, 102]] as const)

/** Drawn around a right hand at (108, 102); follows the hand wherever the mood puts it. */
function Held({ mood, children }: { mood: SoulMood; children: ReactNode }) {
  const [x, y] = tips(mood)[1]
  return (
    <g transform={`translate(${x - 108} ${y - 102})`}>
      {children}
      <circle className="cast-ink" cx="108" cy="102" r="6.5" />
    </g>
  )
}

/** A stroke with no fill: `c` is one of the f1 line classes. */
const Ln = ({ c, w, d }: { c: string; w: number; d: string }) => <path className={c} fill="none" strokeWidth={w} d={d} />

/** A very small squid: somebody's child, or a face in a photo. */
const Tot = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="f1-tot" d={BODY + FIN_L + FIN_R} />
    <path className="muc-line" d="M33 68q11-14 22 0M65 68q11-14 22 0M50 84q10 9 20 0" />
  </g>
)

const Heart = ({ c = 'rig-red' }: { c?: string }) => <path className={c} d="M60 116C8 82-22 52-18 22-12-10 36-16 60 14 84-16 132-10 138 22c4 30-26 60-78 94Z" />

export const DRAW: Readonly<Record<string, FolkLook>> = {
  // ---------- 101-110 ----------
  碗: {
    slot: 'head',
    Item: () => (
      <g>
        {([[60, 6, -3], [64, -9, 7], [57, -23, -9]] as const).map(([x, y, turn]) => (
          <g key={y} transform={`translate(${x} ${y}) rotate(${turn})`}>
            <path className="f1-china" d="M-27 0h54C27 13 15 19 0 19S-27 13-27 0Z" />
            <Ln c="f1-l-blue" w={4} d="M-24 6q24 8 48 0" />
          </g>
        ))}
      </g>
    ),
  },
  爸: {
    slot: 'head',
    size: 1.12,
    Item: () => (
      <g>
        <Ln c="f1-l-denim" w={9} d="M46 14C36 14 30 24 31 38M75 14c10 0 16 10 15 24" />
        <ellipse className="rig-red" cx="31" cy="39" rx="7" ry="5" /><ellipse className="rig-red" cx="90" cy="39" rx="7" ry="5" />
        <Tot x={29} y={-40} s={0.52} />
        <path className="f1-yellow" d="M41-23c1-13 9-20 19-20s18 7 19 20q-19-6-38 0Z" />
        <circle className="rig-red" cx="60" cy="-45" r="5.5" />
      </g>
    ),
  },
  杯: {
    slot: 'around',
    size: 0.94,
    Item: () => (
      <g>
        <Ln c="f1-l-teal" w={11} d="M104 98c28-4 30 30-2 28" />
        <path className="f1-teal" d="M10 90h100v26c0 12-9 18-20 18H30c-11 0-20-6-20-18Z" />
        <ellipse className="f1-china" cx="60" cy="91" rx="50" ry="6" />
        <path className="f1-roast-2" d="M18 91c14-5 70-5 84 0-14 4-70 4-84 0Z" />
        <Ln c="f1-l-cream" w={5} d="M14 108q46 12 92 0" />
      </g>
    ),
  },
  病: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g>
        <g transform="rotate(-12 56 12)">
          <path className="f1-sky" d="M28 16C26 0 40-8 58-8s32 8 30 24c-1 14-20 18-32 16-14 1-27-4-28-16Z" />
          <path className="f1-blue" d="M48-8 44-22q14-6 28 0l-4 14Z" />
          <Ln c="f1-l-white" w={4} d="M37 10q3-8 12-10" />
        </g>
        <Ln c="f1-l-edge" w={9} d="m66 86 45 14" />
        <Ln c="f1-l-white" w={5} d="m66 86 45 14" />
        <Ln c="f1-l-red" w={3} d="m94 95 17 5" />
        <circle className="rig-red" cx="113" cy="101" r="5.5" />
      </g>
    ),
  },
  吃: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Held mood={mood}>
          <Ln c="f1-l-cream" w={8} d="m108 108 2-24" />
          <circle className="f1-egg" cx="103" cy="111" r="5.5" /><circle className="f1-egg" cx="112" cy="112" r="5.5" />
          <path className="f1-roast" d="M103 86C88 78 86 54 98 44c10-9 27-6 31 4q-11 1-8 11 3 7 12 5c0 16-9 27-22 26Z" />
          <Ln c="f1-l-shine" w={4} d="M96 63q0-10 8-15" />
        </Held>
        <circle className="f1-roast" cx="72" cy="91" r="3" /><circle className="f1-roast" cx="46" cy="94" r="2.4" />
      </g>
    ),
  },
  穿: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f1-orange" d="M22 92q38-12 76 0l48-40 12 18-44 44 2 34q-56 12-112 0l2-30-30 24-12-16 36-30Z" />
        <Ln c="f1-l-ribbed" w={9} d="M24 93q36 16 72 0M8 144q52 10 104 0M148 55l9 15M-20 122l10 14" />
        <Ln c="f1-l-cream" w={5} d="M14 122q46 10 92 0" />
      </g>
    ),
  },
  床: {
    slot: 'around',
    Back: () => (
      <g>
        <Ln c="f1-l-wood" w={8} d="M-12 130V38M-12 52h22M-12 72h22" />
        <circle className="f1-wood" cx="-12" cy="34" r="8" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="cast-paper" d="M-10 96c4-14 26-14 30-1l-2 12h-28Z" />
        <path className="f1-teal" d="M-10 106c30-16 50-2 76-8 22-5 40-6 62 4v16H-10Z" />
        <Ln c="f1-l-cream" w={4} d="M14 112h.1M40 108h.1M66 112h.1M92 108h.1M116 113h.1" />
        <path className="f1-wood" d="M-16 116h150v10h-7v10h-9v-10H2v10h-9v-10h-9Z" />
        <Ln c="f1-l-wood" w={9} d="M132 120V82" />
        <circle className="f1-wood" cx="132" cy="80" r="7" />
      </g>
    ),
  },
  开: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="rig-red" d="M-20-16h52C28 18 14 44-2 58c14 12 18 40 20 72h-38ZM140-16H88c4 34 18 60 34 74-14 12-18 40-20 72h38Z" />
        <Ln c="f1-l-fold" w={4} d="M2-10Q4 20-10 46M-8 70q4 30 4 56M118-10q-2 30 12 56M128 70q-4 30-4 56" />
        <Ln c="f1-l-gold" w={6} d="M-24-17h168M-16 58h16M120 58h16" />
        <circle className="rig-gold" cx="-25" cy="-17" r="6" /><circle className="rig-gold" cx="145" cy="-17" r="6" />
      </g>
    ),
  },
  弟: {
    slot: 'head',
    size: 0.74,
    Item: () => (
      <g transform="rotate(-6 60 20)">
        <path className="f1-blue" d="M28 34C28 12 42 1 60 1s32 11 32 33q-32-12-64 0Z" />
        <path className="rig-gold" d="M46 5c-7 6-9 15-9 24q11-3 23-3V1q-8 0-14 4Z" />
        <Ln c="f1-l-wood" w={5} d="M60 1v-13" />
        <path className="rig-red" d="M60-13C50-28 24-29 20-18c-2 9 22 9 40 5ZM60-13c10-15 36-16 40-5 2 9-22 9-40 5Z" />
        <circle className="rig-gold" cx="60" cy="-13" r="6" />
      </g>
    ),
  },
  饿: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <circle className="cast-paper" cx="90" cy="36" r="4" /><circle className="cast-paper" cx="99" cy="24" r="6.5" />
        <path className="cast-paper" d="M88 12c-18-1-19-28 0-29-1-20 24-24 33-12 13-12 37-4 32 12 18 3 17 27-2 28 1 15-23 18-33 9-11 11-31 6-30-8Z" />
        <path className="f1-roast" d="M96-2c2-15 20-19 33-11 11 7 9 21-5 23-15 2-29-1-28-12Z" />
        <path className="f1-roast-2" d="M101 4c5-13 20-9 18 4-5 7-15 4-18-4Z" />
        <Ln c="f1-l-cream" w={5} d="m130-12 10-9M124 6l13 2" />
        <Ln c="f1-l-edge" w={3} d="M34 100q6-5 12 0t12 0 12 0 12 0M42 111q6-5 12 0t12 0 12 0" />
      </g>
    ),
  },
  // ---------- 111-120 ----------
  儿: {
    slot: 'neck',
    size: 0.72,
    Item: () => (
      <g>
        <Ln c="f1-l-ink" w={6} d="M60 7c-2-14 4-24 16-23 11 2 12 17 2 19-7 1-10-6-6-10" />
        <circle className="f1-ring" fill="none" cx="60" cy="97" r="9" />
        <path className="f1-pink" d="M42 84c0-9 10-8 18-4 8-4 18-5 18 4s-8 11-18 8c-10 3-18 1-18-8Z" />
        <circle className="rig-gold" cx="60" cy="86" r="5" />
      </g>
    ),
  },
  饭: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Held mood={mood}>
          <path className="f1-rice" d="M88 92c-4-12 4-20 12-20 1-12 15-18 24-10 12-4 22 6 18 16 6 3 8 9 6 14Z" />
          <Ln c="f1-l-grain" w={3} d="m101 80 3 3M116 68l-1 4M130 78l4 1M112 84l1 3M140 85l2 3M122 80l3-2" />
          <path className="f1-china" d="M84 90h68c-2 18-16 28-34 28S86 108 84 90Z" />
          <path className="f1-china" d="M106 116h24l3 8h-30Z" />
          <Ln c="f1-l-blue" w={4.5} d="M89 98q29 9 58 0" />
          <Ln c="f1-l-edge" w={3.5} d="M106 56q-6-7 0-14t0-13M128 52q-5-6 0-12t0-10" />
        </Held>
        <ellipse className="f1-rice" cx="80" cy="91" rx="5" ry="3.5" transform="rotate(-25 80 91)" />
        <ellipse className="f1-rice" cx="31" cy="90" rx="3.5" ry="2.6" transform="rotate(30 31 90)" />
      </g>
    ),
  },
  孩: {
    slot: 'hand',
    size: 0.76,
    Item: ({ mood }) => (
      <Held mood={mood}>
        <Ln c="f1-l-edge" w={2.6} d="M108 102c-8-20 20-28 16-58" />
        <path className="rig-red" d="M124 40c-14-8-23-20-22-36C104-12 113-22 126-22s23 11 22 27c-1 17-12 28-24 35ZM119 46l5-8 6 8Z" />
        <Ln c="f1-l-shine" w={5} d="M112 0q2-11 12-13" />
      </Held>
    ),
  },
  好: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <path className="f1-yellow" d="M98 72c2-4 8-4 11-5 3-10 1-28 10-30s14 10 9 30h8c9 0 9 12 2 13 7 2 6 13-2 13 6 3 3 13-6 13H104c-8 0-9-5-9-12Z" />
        <Ln c="f1-l-wood" w={3} d="M136 80h-16M136 93h-15" />
        <rect className="rig-red" x="94" y="103" width="32" height="12" rx="4" />
      </Held>
    ),
  },
  喝: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Held mood={mood}>
          <circle className="f1-leaf" cx="116" cy="92" r="20" />
          <path className="f1-green" d="M100 80c4-11 26-13 33-1l-6-1-5-5-7 4-7-3Z" />
          <Ln c="f1-l-shine" w={4} d="M103 94q1 9 9 12" />
        </Held>
        <Ln c="f1-l-white" w={7} d={`M${tips(mood)[1][0] + 6} ${tips(mood)[1][1] - 26}L96 62 66 84`} />
        <Ln c="f1-l-red-dash" w={7} d={`M${tips(mood)[1][0] + 6} ${tips(mood)[1][1] - 26}L96 62 66 84`} />
      </g>
    ),
  },
  家: {
    slot: 'head',
    size: 1.05,
    Item: () => (
      <g>
        <path className="f1-brick-2" d="M84-6v-22h14V4Z" />
        <circle className="cast-silver" cx="94" cy="-35" r="5" /><circle className="cast-silver" cx="103" cy="-43" r="6.5" />
        <path className="f1-brick" d="M22-6q38-12 76 0c6 16 17 27 36 31-4 7-12 9-18 8H4c-6 1-14-1-18-8 19-4 30-15 36-31Z" />
        <Ln c="f1-l-brick" w={3.5} d="M32-2Q28 18 14 30M48-6q-1 20-8 38M60-8v40M72-6q1 20 8 38M88-2q4 20 18 32" />
        <Ln c="f1-l-wood" w={6} d="M18-8q42-13 84 0M-14 25c-4-3-4-9 0-12M134 25c4-3 4-9 0-12" />
      </g>
    ),
  },
  姐: {
    slot: 'head',
    Item: () => (
      <g>
        {([[30, 23, -46], [60, 3, 0], [90, 23, 46]] as const).map(([x, y, turn]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`}>
            <rect className="f1-pink" x="-17" y="-11" width="34" height="21" rx="9" />
            <Ln c="f1-l-white" w={3.5} d="M-7-10v19M5-10v19" />
            <circle className="cast-ink-2" cx="-17" cy="-.5" r="4" /><circle className="cast-ink-2" cx="17" cy="-.5" r="4" />
          </g>
        ))}
      </g>
    ),
  },
  口: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="muc-mouth-open" d="M28 92q32-14 64 0-10 24-32 24T28 92Z" />
        <path className="rig-tongue" d="M44 109q16-14 32 0-16 12-32 0Z" />
        <path className="f1-lips" d="M12 90C28 82 36 68 48 70q8 1 12 7 4-6 12-7c12-2 20 12 36 20-12 3-26-6-48-6s-36 9-48 6ZM12 90c14 2 24 34 48 34s34-32 48-34c-4 28-22 48-48 48S16 118 12 90Z" />
        <Ln c="f1-l-shine" w={4} d="M30 110q8 14 20 18M36 80q6-5 12-4" />
      </g>
    ),
  },
  老: {
    slot: 'hand',
    size: 0.92,
    Item: ({ mood }) => (
      <g>
        <Ln c="f1-l-grain" w={5} d="M52 48C36 36 20 44 12 62c-4 10-10 14-18 14M68 48c16-12 32-4 40 14 4 10 10 14 18 14" />
        <Held mood={mood}>
          <Ln c="f1-l-wood" w={8} d="M112 140 106 62c-2-22 12-32 22-26 9 6 6 18-3 18" />
          <path className="f1-yellow" d="M128 56c6 0 8 8 3 11 11 5 10 24-4 24s-15-19-4-24c-5-3-1-11 5-11Z" />
          <Ln c="f1-l-red" w={3.5} d="M122 66h11M125 54l-3-4" />
        </Held>
      </g>
    ),
  },
  妈: {
    slot: 'around',
    size: 1.05,
    Item: () => (
      <g>
        <path className="f1-pink" d="M-16 88c2-16 18-22 30-17 20 3 40 24 42 40 2 14-18 22-36 17C0 122-18 108-16 88Z" />
        <circle className="f1-tot" cx="4" cy="89" r="15" />
        <path className="muc-line muc-line-thin" d="M-5 88q4 4 8 0M9 89q4 4 8 0M3 96q2 2 4 0" />
        <Ln c="f1-l-cream" w={4} d="M20 80q14 14 14 44M-12 104q18 14 44 8" />
        <Ln c="cast-grip" w={7.5} d="M46 110c-6 12-24 14-34 8" />
      </g>
    ),
  },
  // ---------- 121-130 ----------
  奶: {
    slot: 'hand',
    size: 0.9,
    Item: ({ mood }) => (
      <g>
        <path className="f1-milk" d="M42 77c6-6 13-4 18-1 5-3 12-5 18 1 2 5-4 8-7 5-2 5-9 4-11-1-2 5-9 6-11 1-3 3-9 0-7-5Z" />
        <Held mood={mood}>
          <path className="f1-glass" d="M108 54h18v10c8 5 9 10 9 18v32q0 6-6 6h-24q-6 0-6-6V82c0-8 1-13 9-18Z" />
          <path className="f1-milk" d="M103 84q16 5 28 0v30q0 3-3 3h-22q-3 0-3-3Z" />
          <rect className="rig-red" x="106" y="45" width="22" height="11" rx="3" />
          <Ln c="f1-l-red" w={4} d="M104 98q15 4 27 0" />
        </Held>
      </g>
    ),
  },
  男: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <g transform="rotate(8 62 16)">
          <path className="f1-navy" d="M39 17 37-27q23-9 48 0l-3 44Z" />
          <path className="rig-red" d="M38 4q22 7 45 0l-1 12q-21 6-42 0Z" />
          <path className="f1-navy" d="M20 19q41-12 82 0 2 8-6 9-35-10-70 0-8-1-6-9Z" />
        </g>
        <path className="rig-red" d="M60 106 24 90c-10-4-12 36 0 32ZM60 106l36-16c10-4 12 36 0 32Z" />
        <circle className="rig-red-2" cx="60" cy="106" r="9" />
      </g>
    ),
  },
  脑: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f1-brain" d="M22 30c-14-2-16-22-2-26-4-16 14-26 24-18 4-14 28-16 34-2 12-10 30 0 26 16 16 2 16 28 0 30-18-9-64-9-82 0Z" />
        <Ln c="f1-l-brain" w={3.5} d="M60-24q-8 10 2 18t-4 22M22 6q10-4 16 4t-4 12M44-12q-10 4-6 12M80-14q-4 8 4 12t14-2M76 10q10-6 14 4t12 6" />
      </g>
    ),
  },
  女: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f1-leaf" d="M78 30c-4 18 4 30 18 32 6-16-2-30-18-32ZM74 18C62 2 46 2 38 10c10 14 24 16 36 8Z" />
        <g transform="translate(92 20)">
          {[0, 72, 144, 216, 288].map((a) => <path key={a} className="f1-bloom" transform={`rotate(${a})`} d="M0 0C-16-8-20-30-8-32q5 0 8 5 3-5 8-5c12 2 8 24-8 32Z" />)}
          <circle className="rig-gold" r="8" />
          <Ln c="f1-l-red" w={3} d="m0 0 10-16" />
          <circle className="rig-red" cx="11" cy="-18" r="4" />
        </g>
      </g>
    ),
  },
  人: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <Ln c="f1-l-wood" w={6} d="M108 116V88" />
        <path className="f1-china" d="M84 14h58v78H84Z" />
        <circle className="f1-blue" cx="113" cy="31" r="10" />
        <path className="f1-blue" d="M103 44h20q8 0 9 8l4 18-7 2-5-17v31h-8V66h-6v20h-8V55l-5 17-7-2 4-18q1-8 9-8Z" />
      </Held>
    ),
  },
  身: {
    slot: 'around',
    Back: () => <path className="f1-l-hoop" fill="none" strokeWidth="7" d="M-20 100c2-28 158-34 160-4" />,
    Item: () => (
      <g>
        <path className="f1-l-hoop" fill="none" strokeWidth="7" d="M-20 100c2 30 156 24 160-4" />
        <Ln c="f1-l-cream" w={7} d="M-4 113l7 3M38 122l9 1M80 121l9-2M122 111l7-4" />
        <Ln c="f1-l-edge" w={3} d="M-22 82q-8 8-6 18M144 116q8-8 5-18" />
      </g>
    ),
  },
  手: {
    slot: 'around',
    Skin: ({ mood }) => (
      <>
        {tips(mood).map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})${i ? '' : ' scale(-1 1)'}`}>
            <path className="muc-limb" d="M8-4 10-30M16-1l13-24M20 7l24-9M19 16l22 6M2 16l-6 18" />
            <circle cx="9" cy="6" r="17" />
          </g>
        ))}
      </>
    ),
    Item: () => <Ln c="f1-l-edge" w={3} d="M140 50q8 8 8 18M-20 50q-8 8-8 18" />,
  },
  睡: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f1-blue" d="M28 34C30 8 46-12 70-12c36 0 62 30 60 74l-12 2c-4-24-14-36-30-36-16-8-42-6-60 6Z" />
        <Ln c="f1-l-cream" w={5} d="M50-6q10 10 9 24M94-4q-6 12-6 30M126 36q-10 0-17 8" />
        <Ln c="f1-l-cream" w={10} d="M29 35c18-12 44-13 61-7" />
        <circle className="rig-cream rig-pom" cx="125" cy="70" r="11" />
        <circle className="f1-bubble" cx="82" cy="92" r="12" />
        <Ln c="f1-l-shine" w={3} d="M76 89q2-5 7-6" />
      </g>
    ),
  },
  体: {
    slot: 'hand',
    size: 1.08,
    Item: ({ mood }) => (
      <Held mood={mood}>
        <Ln c="f1-l-edge" w={7} d="M100 102h42" />
        <path className="f1-navy" d="M98 78h14v48H98ZM132 78h14v48h-14ZM88 88h10v28H88ZM146 88h10v28h-10Z" />
        <Ln c="f1-l-shine" w={3} d="M102 83v12M136 83v12" />
      </Held>
    ),
  },
  服: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <ellipse className="cast-silver" cx="116" cy="92" rx="34" ry="8" />
        <path className="f1-china" d="M120 66h22c0 16-4 24-11 24s-11-8-11-24Z" />
        <Ln c="f1-l-blue" w={4} d="M122 74h18" />
        <path className="f1-orange" d="M90 88c0-12 4-26 10-26s10 14 10 26Z" />
        <Ln c="f1-l-green" w={4} d="M100 62q0-10 9-12" />
        <Ln c="f1-l-edge" w={2.6} d="M128 60q-5-6 0-11t0-11M138 58q-4-5 0-9" />
        <path className="cast-paper" d="M96 108h22l4 26q-13 6-28 0Z" />
      </Held>
    ),
  },
  // ---------- 131-140 ----------
  爷: {
    slot: 'hand',
    size: 0.96,
    Item: ({ mood }) => (
      <g>
        <Ln c="f1-l-white" w={8} d="M32 52q10-9 23-3M88 52q-10-9-23-3" />
        <path className="f1-milk" d="M60 75c-10-6-24-2-28 12-2 8-6 12-12 12 8 10 28 2 40-13 12 15 32 23 40 13-6 0-10-4-12-12-4-14-18-18-28-12Z" />
        <Held mood={mood}>
          <path className="f1-cage" d="M98 142v-28c0-34 52-34 52 0v28Z" />
          <ellipse className="f1-yellow" cx="124" cy="126" rx="13" ry="10" /><circle className="f1-yellow" cx="133" cy="115" r="8" />
          <path className="f1-orange" d="m139 112 10 3-9 5ZM113 124l-13-7 1 13Z" />
          <circle className="muc-dark" cx="134" cy="113" r="2.2" />
          <Ln c="f1-l-wood" w={3.5} d="M98 142v-28c0-34 52-34 52 0v28M111 94v48M124 89v17M137 94v48M98 113h52" />
          <Ln c="f1-l-wood" w={7} d="M94 143h60" />
          <Ln c="f1-l-wood" w={4} d="M124 89q0-10-16 9" />
        </Held>
      </g>
    ),
  },
  衣: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f1-green" d="M-20 70 4 62c8 16 18 24 28 28l28 24 28-24c10-4 20-12 28-28l24 8c-4 18-14 28-26 34v30q-54 8-108 0v-30C-6 98-16 88-20 70Z" />
        <path className="f1-rice" d="m32 90 28 24-22 8ZM88 90l-28 24 22 8Z" />
        <circle className="rig-gold" cx="60" cy="124" r="3.5" /><circle className="rig-gold" cx="60" cy="133" r="3.5" />
        <Ln c="f1-l-wood" w={7} d="M-16 68 52 3q8-6 16 0l68 65" />
        <Ln c="f1-l-edge" w={5} d="M60 0v-12c0-5 9-5 9-13 0-11-18-12-18-1" />
      </g>
    ),
  },
  医: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <Ln c="f1-l-navy" w={6} d="M100 112v-8c0-7 16-7 16 0v8" />
        <path className="f1-china" d="M88 116c2-8 8-6 20-6s18-2 20 6l6 24q-26 6-52 0Z" />
        <path className="rig-red" d="M104 116h9v6h6v9h-6v6h-9v-6h-6v-9h6Z" />
      </Held>
    ),
  },
  住: {
    slot: 'back',
    size: 0.95,
    Back: () => (
      <g>
        <path className="f1-roast-2" d="M70 122C34 122-24 112-24 66c0-44 36-70 74-70 40 0 70 24 76 56 7 40-18 70-56 70Z" />
        <Ln c="f1-l-shell" w={5} d="M108 108c14-16 20-38 12-58C110 24 82 8 50 10 14 12-10 36-10 68c0 24 18 42 42 40M2 70C0 42 20 24 46 24c22 0 40 10 46 26M16 70c0-16 12-30 28-32" />
      </g>
    ),
    Item: () => <path className="f1-leaf" d="M14 122q-14-14-28-6 10 14 28 6Zm0 0q2-14 18-16-2 16-18 16Z" />,
  },
  桌: {
    slot: 'around',
    Item: () => (
      <g>
        <Ln c="f1-l-wood" w={9} d="M-8 106v30M128 106v30M14 108v18M106 108v18" />
        <rect className="f1-wood" x="-20" y="96" width="160" height="13" rx="4" />
        <path className="f1-china" d="M38 109h44l-22 18Z" />
        <Ln c="f1-l-red" w={3} d="m46 112 14 11 14-11" />
        <path className="f1-blue" d="M-10 96c-1-10 5-15 13-15s14 5 13 15ZM16 86l8-5-1 8Z" />
        <path className="rig-gold" d="M-2 80h10v3H-2Z" />
        <path className="f1-china" d="M108 84h16l-3 12h-10Z" />
      </g>
    ),
  },
  子: {
    slot: 'around',
    size: 0.74,
    Item: () => (
      <g>
        <g transform="rotate(14 66 14)">
          <path className="f1-egg" d="M32 30C32 6 46-10 63-10s31 16 31 40l-10-7-9 10-11-11-12 11-10-10Z" />
        </g>
        <path className="f1-egg" d="m4 94 18 10 14-13 12 14 13-13 12 14 14-14 13 12 16-10c0 28-24 44-56 44S4 122 4 94Z" />
        <Ln c="f1-l-grain" w={3} d="M24 116q6 10 16 12M84 8l6 8" />
      </g>
    ),
  },
  坐: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="rig-red" d="M18 100h84l18 42h-19l-8-20H27l-8 20H0Z" />
        <rect className="rig-red-2" x="10" y="97" width="100" height="11" rx="5" />
        <ellipse className="f1-shade" cx="60" cy="102.5" rx="13" ry="2.5" />
        <Ln c="f1-l-shine" w={3.5} d="m22 113-11 23" />
      </g>
    ),
  },
  喂: {
    slot: 'hand',
    Item: ({ mood }) => {
      const [x, y] = tips(mood)[1]
      return (
        <g>
          <path className="f1-l-ink" fill="none" strokeWidth="3.5" d={`M${x + 12} ${y + 16}q14 8 2 13t4 12-4 9q-10 6-24 2`} />
          <path className="rig-red" d="M-10 140c0-14 6-20 14-22h26c10 3 16 9 16 22Z" />
          <circle className="rig-cream" cx="18" cy="130" r="8" />
          <path className="rig-red" d="M0 114c4-8 32-8 36 0l-8 4c-4-4-16-4-20 0Z" />
          <Held mood={mood}>
            <Ln c="f1-l-red" w={9} d="M111 80c12 8 14 28 2 42" />
            <path className="rig-red" d="M98 74c6-9 22-6 24 4l-10 12c-8-2-16-8-14-16ZM98 128c4 10 20 9 24 0l-8-12c-9 0-17 5-16 12Z" />
          </Held>
        </g>
      )
    },
  },
  饱: {
    slot: 'around',
    Item: () => (
      <g>
        {[132, 122, 113, 104, 96].map((y, i) => (
          <g key={y} transform={`translate(${-6 + (i % 2) * 4} ${y})`}>
            <path className="f1-china" d="M-24 0h48c-3 8-13 9-24 9S-21 8-24 0Z" />
            <Ln c="f1-l-blue" w={2.6} d="M-18 3h36" />
          </g>
        ))}
        <Ln c="f1-l-wood" w={3.5} d="m64 85 40-9" />
        <path className="rig-red" d="m98 74 10-6-1 11Z" />
      </g>
    ),
  },
  背: {
    slot: 'back',
    size: 0.92,
    Back: () => (
      <g>
        <path className="f1-green" d="M-8 24C-8 2 12-6 60-6s68 8 68 30l6 88q0 16-18 16H4q-18 0-18-16Z" />
        <path className="f1-leaf" d="M-10 68h20v40h-24ZM110 68h20l4 40h-24Z" />
        <rect className="f1-orange" x="-6" y="-28" width="132" height="24" rx="12" />
        <Ln c="f1-l-wood" w={5} d="M24-29V4M96-29V4" />
        <circle className="rig-gold" cx="-2" cy="-16" r="6" /><circle className="rig-gold" cx="122" cy="-16" r="6" />
        <Ln c="f1-l-edge" w={3} d="M130 58v10" />
        <path className="cast-silver" d="M118 68h26v12c0 8-6 10-13 10s-13-2-13-10Z" />
      </g>
    ),
    Item: () => <Ln c="f1-l-wood" w={6} d="M34 38C22 60 22 90 30 106M86 38c12 22 12 52 4 68" />,
  },
  // ---------- 141-150 ----------
  餐: {
    slot: 'neck',
    Item: ({ mood }) => {
      const [[lx, ly], [rx, ry]] = tips(mood)
      return (
        <g>
          <path className="cast-paper" d="M32 93 8 82l4 20ZM88 93l24-11-4 20Z" />
          <path className="cast-paper" d="M28 90q32 12 64 0l-8 26q-24 20-48 0Z" />
          <path className="rig-red" d="M52 108c4-6 8-2 8 0 0-2 4-6 8 0 1 5-5 9-8 11-3-2-9-6-8-11Z" />
          <g transform={`translate(${lx} ${ly})`}>
            <Ln c="f1-l-steel" w={5} d="M0 10v-44M-9-58v16q0 8 9 8t9-8v-16M0-56v20" />
          </g>
          <g transform={`translate(${rx} ${ry})`}>
            <Ln c="f1-l-wood" w={8} d="M0 10v-20" />
            <path className="cast-silver" d="M-5-10v-44c0-6 6-8 9-4 7 12 7 34 3 48Z" />
          </g>
          <circle className="cast-ink" cx={lx} cy={ly} r="6.5" /><circle className="cast-ink" cx={rx} cy={ry} r="6.5" />
        </g>
      )
    },
  },
  饺: {
    slot: 'head',
    Item: () => (
      <g transform="rotate(-6 60 20)">
        <path className="f1-dough" d="M-2 34C-4 22 0 14 8 10q1-14 16-14 5-13 20-9 8-12 20-5 14-7 22 5 16-4 19 10 15 0 15 14c8 5 10 14 2 23-18 6-38-8-62-8s-44 14-62 8Z" />
        <Ln c="f1-l-dough" w={3.5} d="M16 14q8 1 11 9M34 2q6 5 6 15M58-5v17M82 0q-6 6-5 15M104 11q-8 2-11 11" />
        <Ln c="f1-l-edge" w={3} d="M36-24q-7-6 0-13M60-30q-7-6 0-13M84-24q-7-6 0-13" />
      </g>
    ),
  },
  脚: {
    slot: 'around',
    Skin: () => (
      <>
        <path d="M40 98C28 100 6 108-4 116c-18 6-20 28 0 30 18 3 46-4 52-16 4-12-2-26-8-32ZM80 98c12 2 34 10 44 18 18 6 20 28 0 30-18 3-46-4-52-16-4-12 2-26 8-32Z" />
        <circle cx="-17" cy="121" r="7" /><circle cx="-22" cy="133" r="6" /><circle cx="137" cy="121" r="7" /><circle cx="142" cy="133" r="6" />
      </>
    ),
    Item: () => (
      <g>
        <g className="f1-pink"><ellipse cx="16" cy="134" rx="13" ry="8" /><ellipse cx="104" cy="134" rx="13" ry="8" /><circle cx="-4" cy="125" r="4" /><circle cx="-8" cy="136" r="3.5" /><circle cx="124" cy="125" r="4" /><circle cx="128" cy="136" r="3.5" /></g>
      </g>
    ),
  },
  睛: {
    slot: 'eyes',
    Item: ({ mood }) => {
      const [x, y] = tips(mood)[1]
      return (
        <g>
          <Ln c="f1-l-wood" w={8} d={`M${x} ${y + 4}L106 84`} />
          <circle className="f1-china" cx="90" cy="59" r="31" />
          <circle className="muc-dark" cx="89" cy="61" r="20" />
          <circle className="muc-white" cx="97" cy="52" r="7.5" /><circle className="muc-white" cx="82" cy="70" r="3.5" />
          <circle className="f1-lens" fill="none" cx="90" cy="59" r="32" />
          <circle className="cast-ink" cx={x} cy={y} r="6.5" />
        </g>
      )
    },
  },
  脸: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f1-mask" fillRule="evenodd" d="M60 36c28 0 46 20 46 44S88 122 60 122 14 104 14 80s18-44 46-44ZM44 52a14 15 0 1 0 .1 0ZM76 52a14 15 0 1 0 .1 0ZM48 88q12 14 24 0-12 6-24 0Z" />
        <Ln c="f1-l-edge" w={2.4} d="M60 66v10q-1 5-7 5M14 80h10M96 80h10" />
        <circle className="f1-cuke" cx="34" cy="28" r="14" /><circle className="f1-cuke" cx="92" cy="32" r="12" />
        <Ln c="f1-l-green" w={2.4} d="M34 20v16M27 24l14 8M41 24l-14 8" />
      </g>
    ),
  },
  目: {
    slot: 'eyes',
    Item: () => (
      <g transform="rotate(-24 76 66)">
        <circle className="f1-wood" cx="76" cy="66" r="15" />
        <path className="rig-gold" d="M84 56h28v20H84Z" />
        <path className="f1-wood" d="M110 52h26v28h-26Z" />
        <path className="rig-gold" d="M134 49h20v34h-20Z" />
        <Ln c="f1-l-gold" w={5} d="M85 52v28M110 51v30" />
        <ellipse className="f1-sky" cx="154" cy="66" rx="5" ry="17" />
        <Ln c="f1-l-shine" w={3} d="M140 56h10" />
      </g>
    ),
  },
  瓶: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="cast-glass" d="M44-16h32v14c0 12 46 18 46 56v64q0 16-16 16H14q-16 0-16-16V54c0-38 46-44 46-56Z" />
        <rect className="f1-sky" x="39" y="-24" width="42" height="10" rx="4" />
        <path className="f1-nest" d="M46-38h28l-3 15H49Z" />
        <Ln c="cast-shine" w={5} d="M9 60v44M16 40q6-10 14-15" />
        <path className="rig-cream" d="M28 116h64v18H28Z" />
        <Ln c="f1-l-red" w={3} d="M40 125h40" />
      </g>
    ),
  },
  食: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <Ln c="f1-l-edge" w={5} d="M98 104h-8v44h58v-44h-8M98 104c0-20 42-20 42 0" />
        {[101, 118, 135].map((y) => <path key={y} className="f1-enamel" d={`M96 ${y}h46v7q0 7-7 7h-32q-7 0-7-7Z`} />)}
        <path className="f1-china" d="M98 101c3-15 39-15 42 0Z" />
        <circle className="rig-red" cx="119" cy="87" r="5" />
        <Ln c="f1-l-red" w={3.5} d="M101 107h36M101 124h36M101 141h36" />
      </Held>
    ),
  },
  室: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f1-lime" d="M-4-4h128v116H-4Z" />
        <path className="f1-quilt" d="M-28-22-4-4v116l-24 30ZM148-22 124-4v116l24 30Z" />
        <path className="f1-wood" d="M-4 112h128l24 30H-28Z" />
        <path className="f1-sky" d="M4 8h32v30H4Z" />
        <Ln c="f1-l-wood" w={3.5} d="M4 8h32v30H4ZM20 8v30M4 23h32" />
        <path className="f1-glow" d="M88 10h26v22H88Z" />
        <Ln c="f1-l-green" w={3} d="m92 28 7-10 5 6 4-4 4 8" />
      </g>
    ),
    Item: () => <g />,
  },
  熟: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <path className="f1-skin" d="M92 108c-4-14 8-28 24-32s30-2 28 8c-4 18-18 32-32 34-10 2-18-2-20-10Z" />
        <path className="f1-yellow" d="M100 90c6-12 26-18 40-12-2 10-14 18-26 20-8 1-13-2-14-8Z" />
        <Ln c="f1-l-orange" w={4} d="M108 90q10-9 22-9" />
        <Ln c="f1-l-edge" w={3.5} d="M106 70q-7-8 0-15t0-15M122 66q-6-7 0-13t0-13M136 70q-5-6 0-11" />
      </Held>
    ),
  },
  // ---------- 151-160 ----------
  套: {
    slot: 'around',
    size: 0.9,
    Item: ({ mood }) => {
      const [[lx, ly], [rx, ry]] = tips(mood)
      return (
        <g>
          <path className="f1-l-red" fill="none" strokeWidth="3.5" d={`M${lx + 4} ${ly - 10}C-6 ${ly - 50} 24 96 60 96s66 0 ${rx - 64} ${ry - 106}`} />
          {([[lx, ly, -1], [rx, ry, 1]] as const).map(([x, y, side]) => (
            <g key={side} transform={`translate(${x} ${y}) scale(${side} 1)`}>
              <path className="rig-red" d="M-12 12v-20c0-12 7-20 17-20s15 8 15 18v4q12-10 17-1t-17 22v4q-16 8-32-7Z" />
              <path className="rig-cream" d="M-15 12q18 9 36 0l1 13q-19 9-38 0Z" />
              <Ln c="f1-l-cream" w={3.5} d="m-4-14 8 8 8-8" />
            </g>
          ))}
        </g>
      )
    },
  },
  疼: {
    slot: 'head',
    size: 0.85,
    Item: () => (
      <g>
        <path className="f1-bump" d="M36 24C28 0 34-26 58-28s36 18 28 46c-16-8-34-7-50 6Z" />
        <g transform="rotate(38 62-8)">
          <rect className="f1-plaster" x="42" y="-15" width="40" height="13" rx="6" />
          <rect className="f1-plaster" x="55.5" y="-28" width="13" height="40" rx="6" />
        </g>
        <path className="cast-star" d="m14 2 4 9 10 2-8 6 2 10-8-6-9 4 3-10-6-7 10 0ZM106-12l3 7 8 1-6 5 2 8-7-4-7 3 2-8-5-5 8-1Z" />
      </g>
    ),
  },
  头: {
    slot: 'head',
    Item: () => (
      <g>
        <Ln c="f1-l-red" w={11} d="M136-10C122-40 90-42 74-16" />
        <path className="rig-red" d="M62 6 62-30 90-14Z" />
        <Ln c="f1-l-gold" w={4} d="M38 2 24-4M42-12 32-24M80 6l14-2" />
      </g>
    ),
  },
  腿: {
    slot: 'around',
    Item: () => (
      <g>
        <Ln c="f1-l-edge" w={20} d="M46 110 10 118 6 146M76 110l38 6 26-28" />
        <Ln c="f1-l-skin" w={15} d="M46 110 10 118 6 146M76 110l38 6 26-28" />
        <Ln c="f1-l-cream" w={16} d="M7 135 6 144M132 97l8-9" />
        <Ln c="f1-l-red" w={3} d="M-1 137h17M129 92l9 10" />
        <path className="f1-denim" d="M36 98h48l8 20-22 5-10-9-10 9-22-5Z" />
        <path className="rig-red" d="M15 142c4 8 2 14-8 14l-26-2c-5-10 6-12 14-12ZM133 82c6-10 12-12 20-6l8 20c-7 8-13 0-13-8Z" />
        <Ln c="f1-l-white" w={2.4} d="M-15 151h26M152 82l7 15" />
      </g>
    ),
  },
  鞋: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f1-blue" d="M-10 70c12-10 24 0 30 16 14 16 36 12 52 2 14 14 34 16 56 20 16 4 24 12 22 24H-12q-8-30 2-62Z" />
        <path className="f1-china" d="M-14 128h166q0 18-20 18H4q-18 0-18-18Z" />
        <path className="f1-china" d="M114 106c22 2 36 12 36 24h-34Z" />
        <Ln c="f1-l-cream" w={5} d="m66 94-10 18M82 100l-10 16M98 104l-9 15M58 100l26 14" />
        <Ln c="f1-l-red" w={5} d="M-6 116q40 8 110-2" />
      </g>
    ),
  },
  心: {
    slot: 'back',
    Back: () => (
      <g>
        <Heart />
        <Ln c="f1-l-shine" w={7} d="M-6 28q0-22 22-24" />
      </g>
    ),
    Item: () => <path className="rig-red" d="M132 82c-12-8-14-14-9-18 4-3 8-1 9 3 1-4 5-6 9-3 5 4 3 10-9 18Z" />,
  },
  姓: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <Ln c="f1-l-wood" w={7} d="m108 124v-56" />
        <rect className="cast-board" x="88" y="34" width="54" height="38" rx="7" />
        <text className="f1-sign" x="115" y="54">Họ?</text>
      </Held>
    ),
  },
  眼: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="f1-l-red" fill="none" strokeWidth="8" d="M26 46h24q10 0 9 12l-3 22q-2 10-14 10H24q-12 0-14-10L7 58q-1-12 10-12ZM70 46h24q10 0 9 12l-3 22q-2 10-14 10H68q-12 0-14-10l-3-22q-1-12 10-12Z" transform="translate(5 -1)" />
        <Ln c="f1-l-red" w={8} d="M12 56-14 46q-6-2-8 8M108 56l26-10q6-2 8 8" />
        <Ln c="f1-l-shine" w={4} d="M22 55l8-4M84 55l8-4" />
      </g>
    ),
  },
  椅: {
    slot: 'head',
    Item: () => (
      <g transform="rotate(-9 60 10)">
        <Ln c="f1-l-wood" w={8} d="M38 8 33 36M82 8l5 28M42-48V8M78-48V8" />
        <Ln c="f1-l-wood" w={5} d="M54-40V4M66-40V4M36 24h48" />
        <path className="f1-wood" d="M36-52q24-14 48 0v14q-24-10-48 0Z" />
        <rect className="f1-wood" x="28" y="0" width="64" height="12" rx="5" />
        <Ln c="f1-l-shine" w={3} d="M36 5h30M46-52q10-5 22-3" />
      </g>
    ),
  },
  嘴: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="f1-orange" d="M50 90c22 4 48 6 68 4-18 16-52 16-68-4Z" />
        <path className="f1-yellow" d="M42 82c6-12 24-12 40-8 26 2 52 6 66 16-26 4-70 4-94 2-8 0-13-3-12-10Z" />
        <circle className="muc-dark" cx="66" cy="80" r="2" /><circle className="muc-dark" cx="76" cy="81" r="2" />
      </g>
    ),
  },
  // ---------- 161-170 ----------
  被: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f1-quilt" fillRule="evenodd" d="M60-18C10-14-2 30-6 70c-4 30-10 50-6 62 24 14 120 14 144 0 4-12-2-32-6-62-4-40-16-84-66-88ZM60 35c24 0 40 14 40 33s-16 32-40 32-40-13-40-32 16-33 40-33Z" />
        <Ln c="f1-l-cream" w={5} d="M60 35c24 0 40 14 40 33s-16 32-40 32-40-13-40-32 16-33 40-33Z" />
        <Ln c="f1-l-cream" w={6} d="M58 4v12M52 10h12M10 56v12M4 62h12M110 46v12M104 52h12M18 112v12M12 118h12M62 114v12M56 120h12M102 106v12M96 112h12" />
      </g>
    ),
  },
  衬: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="f1-china" d="M36 95 -16 80c2 16 10 34 24 40l48-20ZM84 95l52-15c-2 16-10 34-24 40l-48-20Z" />
        <path className="f1-blue" d="m52 96 8-4 8 4-4 10 8 28-12 14-12-14 8-28Z" />
        <Ln c="f1-l-cream" w={3.5} d="m53 118 16-8M51 130l18-9" />
      </g>
    ),
  },
  顿: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <Ln c="f1-l-wood" w={8} d="m109 126 6-58" />
        <path className="rig-red" d="m104 24 26 0 18 18v26l-18 18h-26L86 68V42Z" />
        <path className="rig-cream" d="M103 40h9v30h-9ZM122 40h9v30h-9Z" />
      </Held>
    ),
  },
  夫: {
    slot: 'hand',
    size: 1.05,
    Item: () => (
      <g>
        <path className="rig-red" d="M36 24C38 4 48-6 60-6s22 10 24 30q-24-7-48 0Z" />
        <path className="rig-gold" d="M34 24q26-9 52 0l-1 8q-25-8-50 0ZM55-8a5 5 0 1 1 10 0 5 5 0 1 1-10 0ZM38 10 20-4l3 12 14 10ZM82 10l18-14-3 12-14 10Z" />
        <path className="rig-red" d="M96 120c0-30 14-48 28-48s28 18 28 48q-6-8-12-6l-32 0q-6-2-12 6Z" />
        <Tot x={99} y={80} s={0.42} />
        <path className="rig-gold" d="M108 88q16-10 32 0l-1 6q-15-7-30 0Z" />
        <Ln c="f1-l-red" w={6} d="M89 100q-6 30 18 30t22-12" />
        <circle className="rig-red" cx="104" cy="130" r="12" />
        <Ln c="f1-l-gold" w={3} d="M96 126q8-6 16 0M104 119v22" />
        <circle className="cast-ink" cx="89" cy="99" r="6.5" />
      </g>
    ),
  },
  父: {
    slot: 'hand',
    size: 1.08,
    Item: () => (
      <g>
        <Ln c="f1-l-frame" w={3.5} d="M31 76h24q0 12-12 12T31 76ZM65 76h24q0 12-12 12T65 76ZM55 78q5-4 10 0" />
        <path className="f1-china" d="M6 94q27-8 54 4 27-12 54-4v44q-27-8-54 4-27-12-54-4Z" />
        <Ln c="f1-l-edge" w={2.4} d="M60 98v44" />
        <Ln c="f1-l-ink" w={5} d="M14 102q17-4 38 3" />
        <path className="f1-sky" d="M15 110h18v17q-9-2-18-1Z" />
        <Ln c="f1-l-edge" w={2.4} d="M39 112l13 3M39 119l13 3M16 133q18-2 36 3M69 106q17-6 37-3M69 114q17-6 37-3M69 122q17-6 37-3M69 130q17-6 37-3" />
        <circle className="cast-ink" cx="8" cy="112" r="6.5" /><circle className="cast-ink" cx="112" cy="112" r="6.5" />
      </g>
    ),
  },
  哥: {
    slot: 'head',
    size: 1.08,
    Item: () => (
      <g>
        <path className="f1-blue" d="M30 32C30 6 42-6 60-6s30 12 30 38q-30-8-60 0Z" />
        <path className="f1-navy" d="M32 24Q10 20-4 34q18 4 36-1ZM54-9h12v7H54Z" />
        <Ln c="f1-l-cream" w={3} d="M45 27q15-12 30 0" />
        <Tot x={103} y={106} s={0.4} />
        <path className="f1-yellow" d="M116 117q1-9 11-9t11 9q-11-3-22 0Z" />
        <Ln c="f1-l-red" w={4.5} d="M127 108v-9M115 97q12-6 24 4" />
        <Ln c="cast-grip" w={8} d="M108 102q14 2 17 12" />
      </g>
    ),
  },
  关: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <path className="f1-l-steel" fill="none" strokeWidth="10" d="M98 92V72c0-28 38-28 38 0v20" />
        <rect className="rig-gold" x="86" y="86" width="62" height="50" rx="10" />
        <path className="muc-dark" d="M117 102a7 7 0 0 1 4 13l3 11h-14l3-11a7 7 0 0 1 4-13Z" />
        <Ln c="f1-l-shine" w={4} d="M93 96q1-4 6-4" />
      </Held>
    ),
  },
  姑: {
    slot: 'head',
    Item: ({ mood }) => (
      <g>
        <g className="f1-perm">
          {([[24, 44, 13], [30, 24, 14], [46, 9, 15], [66, 4, 15], [84, 13, 15], [94, 31, 13], [98, 50, 11], [18, 62, 10]] as const).map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </g>
        <Ln c="f1-l-gold" w={3.5} d="M19 72a7 7 0 1 0 .1 0M101 61a7 7 0 1 0 .1 0" />
        <Held mood={mood}>
          <Ln c="f1-l-wood" w={5} d="M98 112c0-18 24-18 24 0" />
          <path className="f1-bloom" d="M90 110h42l6 30q0 4-5 4H89q-5 0-5-4Z" />
          <circle className="rig-gold" cx="111" cy="117" r="5" />
        </Held>
      </g>
    ),
  },
  茶: {
    slot: 'head',
    Item: () => (
      <g transform="rotate(-8 60 16)">
        <path className="f1-l-brick" fill="none" strokeWidth="8" d="M90-2c22-14 30 18 2 22" />
        <path className="f1-roast" d="M34 6C20 4 16-10 2-18l10-6c10 8 16 14 28 16Z" />
        <path className="f1-roast" d="M26 8c0-18 14-27 34-27s34 9 34 27c0 16-14 26-34 26S26 24 26 8Z" />
        <path className="f1-roast" d="M42-17q18-9 36 0l-3 6q-15-5-30 0Z" />
        <circle className="rig-gold" cx="60" cy="-25" r="6" />
        <path className="f1-leaf" d="M50 14q12-14 26-4-12 14-26 4Z" />
        <Ln c="f1-l-edge" w={3} d="M4-30q-8-7 0-14t0-13M17-34q-6-6 0-12" />
      </g>
    ),
  },
  妹: {
    slot: 'around',
    size: 0.76,
    Item: ({ mood }) => {
      const [[lx, ly], [rx, ry]] = tips(mood)
      return (
        <g>
          <path className="f1-l-orange" fill="none" strokeWidth="6" d={`M${lx} ${ly}C-70 -62 190 -62 ${rx} ${ry}`} />
          <Ln c="f1-l-pink" w={11} d={`M${lx} ${ly - 7}v17M${rx} ${ry - 7}v17`} />
          <circle className="cast-ink" cx={lx} cy={ly} r="6" /><circle className="cast-ink" cx={rx} cy={ry} r="6" />
        </g>
      )
    },
  },
  // ---------- 171-180 ----------
  门: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f1-brick" d="m110-8 40 14v112l-40 12Z" />
        <circle className="rig-gold" cx="140" cy="66" r="5" />
        <Ln c="f1-l-wood" w={11} d="M-2 130V-10h112v140" />
        <path className="f1-brick-2" d="M-18-14h144v-12H-18Z" />
      </g>
    ),
    Item: () => <Ln c="f1-l-edge" w={3} d="M148 130q8-4 10-12" />,
  },
  面: {
    slot: 'head',
    Item: () => (
      <g>
        <Ln c="f1-l-noodle-edge" w={8} d="M42 18C10 14 22 44 6 54s6 24-8 40M46 14C24 22 30 36 20 52s8 24-2 36M78 18c32-4 20 26 36 36s-6 24 8 40M74 14c22 8 16 22 26 38s-8 24 2 36M36 30q-2 12-10 16M84 30q2 12 10 16" />
        <Ln c="f1-l-noodle" w={5} d="M42 18C10 14 22 44 6 54s6 24-8 40M46 14C24 22 30 36 20 52s8 24-2 36M78 18c32-4 20 26 36 36s-6 24 8 40M74 14c22 8 16 22 26 38s-8 24 2 36M36 30q-2 12-10 16M84 30q2 12 10 16" />
        <path className="f1-noodle" d="M24 34C18 6 36-12 60-12s42 18 36 46q-8-10-14 2-6-14-14-2-6-14-14-2-8-12-14 0-8-12-16 2Z" />
        <ellipse className="f1-china" cx="46" cy="-8" rx="17" ry="13" /><circle className="f1-orange" cx="46" cy="-8" r="7" />
        <Ln c="f1-l-green" w={5} d="M68-10l8-8M76-2l10-4M70-4l2 1M86-14l2 1" />
        <Ln c="f1-l-wood" w={4.5} d="M82 6 126-38M92 8l44-34" />
      </g>
    ),
  },
  房: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f1-brick-2" d="M-8 8v-22H8V0Z" />
        <path className="f1-lime" d="M-18 34h70v86h-70Z" />
        <path className="f1-brick" d="M-34 42 16-10q6-4 12 0l48 52Z" />
        <path className="f1-glow" d="M-9 52h22v24H-9Z" />
        <Ln c="f1-l-wood" w={3} d="M-9 52h22v24H-9ZM2 52v24M-9 64h22" />
        <path className="f1-wood" d="M-6 120V98q0-8 9-8t9 8v22Z" />
      </g>
    ),
    Item: () => <Ln c="f1-l-wood" w={6} d="M36 36C24 64 24 84 32 102" />,
  },
  裤: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <Ln c="f1-l-red" w={5.5} d="M32 98q-4-12-2-22M88 98q4-12 2-22" />
        <path className="f1-denim" d="M12 96h96l6 52H70l-7-28h-6l-7 28H6Z" />
        <path className="f1-navy" d="M11 94h98l1 11H10Z" />
        <Ln c="f1-l-gold" w={2.4} d="M60 106v13M20 108q2 14 18 14M100 108q-2 14-18 14M10 140h38M72 140h38" />
        <circle className="rig-gold" cx="33" cy="99" r="4.5" /><circle className="rig-gold" cx="87" cy="99" r="4.5" />
      </g>
    ),
  },
  内: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <circle className="cast-glass" cx="60" cy="54" r="76" />
        <path className="f1-wood" d="M2 108q58 24 116 0l12 34q-70 16-140 0Z" />
        <path className="rig-gold" d="M42 126h36v12H42Z" />
        <Ln c="cast-shine" w={6} d="M-4 44q6-34 36-50" />
        <g className="f1-snow"><circle cx="12" cy="30" r="4" /><circle cx="108" cy="22" r="5" /><circle cx="36" cy="-4" r="3.5" /><circle cx="90" cy="-6" r="3" /><circle cx="116" cy="68" r="3.5" /><circle cx="4" cy="76" r="3" /><circle cx="66" cy="-14" r="4" /></g>
      </g>
    ),
  },
  胖: {
    slot: 'head',
    size: 1.12,
    Skin: () => <circle cx="60" cy="84" r="56" />,
    Item: () => (
      <g>
        <path className="f1-orange" d="M46 11 60-28l14 39q-14 7-28 0Z" />
        <circle className="rig-cream rig-pom" cx="60" cy="-30" r="7" />
        <Ln c="f1-l-cream" w={4} d="m51 0 18 6M55-12l10 4" />
        <Ln c="f1-l-shine" w={6} d="M11 74q2-16 14-25" />
        <circle className="cast-ink-2" cx="4" cy="100" r="9" /><circle className="cast-ink-2" cx="116" cy="100" r="9" />
      </g>
    ),
  },
  亲: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <path className="rig-red" d="M24 86q4-7 8-2 4-5 8 2-8 10-16 0Z" />
        <Held mood={mood}>
          <rect className="f1-wood" x="80" y="56" width="68" height="54" rx="6" />
          <path className="f1-sky" d="M87 63h54v40H87Z" />
          <Tot x={82} y={72} s={0.27} />
          <Tot x={117} y={74} s={0.25} />
          <Tot x={100} y={63} s={0.33} />
        </Held>
      </g>
    ),
  },
  哭: {
    slot: 'eyes',
    size: 0.8,
    Item: () => (
      <g>
        <Ln c="f1-l-tear" w={10} d="M34 72C18 40-10 40-18 70q-4 16-4 38M86 72c16-32 44-32 52-2q4 16 4 38" />
        <Ln c="f1-l-shine" w={3} d="M22 57C10 46-6 48-13 62M98 57c12-11 28-9 35 5" />
        <path className="f1-drop" d="M-22 112q8 12 8 16a8 8 0 0 1-16 0q0-5 8-16ZM142 112q8 12 8 16a8 8 0 0 1-16 0q0-5 8-16ZM-30 74q4 7 4 9a4 4 0 0 1-8 0q0-3 4-9ZM150 72q4 7 4 9a4 4 0 0 1-8 0q0-3 4-9Z" />
        <ellipse className="f1-drop" cx="60" cy="130" rx="70" ry="7" />
      </g>
    ),
  },
  筷: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <Ln c="f1-l-red" w={7} d="M96 122 136 36M110 122l46-74" />
        <Ln c="f1-l-gold" w={7} d="m99 115 3-7M114 115l4-7" />
        <circle className="f1-roast" cx="145" cy="38" r="15" />
        <Ln c="f1-l-shine" w={3} d="M137 34q3-7 10-7" />
        <Ln c="f1-l-red" w={7} d="m134 41 2-5M153 52l3-4" />
      </Held>
    ),
  },
  娘: {
    slot: 'head',
    Back: () => <path className="f1-veil" d="M60-6C14-4 4 34-6 70-12 98-26 116-32 126q22 14 42 2 8 10 22 4l28-20 28 20q14 6 22-4 20 12 42-2c-6-10-20-28-26-56C116 34 106-4 60-6Z" />,
    Item: () => (
      <g>
        <Ln c="f1-l-green" w={5} d="M26 24q34-30 68 0" />
        {([[28, 21, 8], [42, 8, 10], [61, 3, 12], [80, 9, 10], [93, 22, 8]] as const).map(([x, y, r]) => (
          <g key={x}><circle className="f1-bloom" cx={x} cy={y} r={r} /><circle className="rig-gold" cx={x} cy={y} r={r / 3} /></g>
        ))}
      </g>
    ),
  },
  // ---------- 181-190 ----------
  皮: {
    slot: 'head',
    size: 0.82,
    Item: () => (
      <g>
        <path className="f1-yellow" d="M52-18C30-12 24 10 20 26c-6 14-20 16-34 12 6 18 34 22 46 4 8-12 8-24 18-30 0 12-2 30 10 40 10-8 10-24 10-38 12 4 10 20 20 32 12 14 34 14 44-6-14 4-24-2-30-18-4-20-14-36-36-40Z" />
        <path className="f1-banana-2" d="M52-18c0-8-2-12 2-18l12 2c-4 6-2 10-2 16Z" />
        <Ln c="f1-l-banana" w={3} d="M56-14C40-4 34 14 30 28M64-14c14 10 22 26 26 36M60-12v36" />
        <Ln c="f1-l-wood" w={4} d="M44 4l1 2M80 8l1 1M-2 40l2 1M108 38l2-1" />
      </g>
    ),
  },
  衫: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <Ln c="f1-l-wood" w={6} d="M108 116V8" />
        <path className="f1-china" d="m110 16 16-4q8 10 16 0l18 4 14 20-14 10-6-8 2 40q-22 8-44 0l2-40-4 8Z" />
        <Ln c="f1-l-blue" w={6} d="M114 46q20 6 38 0M113 60q20 6 40 0M112 72q21 6 42 0" />
        <circle className="rig-gold" cx="108" cy="6" r="4.5" />
      </Held>
    ),
  },
  伤: {
    slot: 'hand',
    size: 0.95,
    Item: ({ mood }) => (
      <g>
        <g transform="rotate(-28 90 84)"><rect className="f1-plaster" x="80" y="79" width="24" height="10" rx="5" /></g>
        <Held mood={mood}>
          <Ln c="f1-l-wood" w={7} d="M104 66 117 140M122 64l-5 76M108 102h11" />
          <path className="rig-red" d="M95 66q1-10 19-12t17 8q-18-3-36 4Z" />
          <Ln c="f1-l-edge" w={8} d="M117 138v7" />
        </Held>
        <g transform="rotate(14 66 12)">
          <Ln c="f1-l-cream" w={12} d="M42 27q22-10 44-4" />
          <Ln c="f1-l-red" w={3} d="M62 16v10M57 21h10" />
        </g>
      </g>
    ),
  },
  婚: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <circle className="f1-l-gold" fill="none" strokeWidth="11" cx="120" cy="82" r="24" />
        <path className="f1-gem" d="m102 46 8-13h20l8 13-18 20Z" />
        <Ln c="f1-l-white" w={2.4} d="M102 46h36M112 33l-3 13 11 20 11-20-3-13" />
        <path className="cast-twinkles" d="M146 30q2 8 10 10-8 2-10 10-2-8-10-10 8-2 10-10ZM90 22q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7Z" />
      </Held>
    ),
  },
  裙: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f1-bloom" d="M26 92q34 10 68 0c14 18 34 30 54 38q-11 12-24 4-10 12-24 4-10 12-22 3-9 10-18 3-9 7-18-3-12 9-22-3-14 8-24-4-13 8-24-4c20-8 40-20 54-38Z" />
        <path className="f1-china" d="M26 90q34 10 68 0l4 10q-38 11-76 0Z" />
        <g className="f1-snow"><circle cx="18" cy="120" r="4" /><circle cx="42" cy="112" r="4" /><circle cx="50" cy="132" r="4" /><circle cx="76" cy="118" r="4" /><circle cx="100" cy="128" r="4" /><circle cx="108" cy="112" r="4" /><circle cx="-4" cy="129" r="3.5" /></g>
      </g>
    ),
  },
  糖: {
    slot: 'hand',
    size: 0.85,
    Item: ({ mood }) => (
      <Held mood={mood}>
        <Ln c="f1-l-wood" w={5} d="M107 118 124 0" />
        {([[121, 20, 13], [117.5, 44, 15], [114, 70, 16]] as const).map(([x, y, r]) => (
          <g key={y}>
            <circle className="f1-candy" cx={x} cy={y} r={r} />
            <Ln c="f1-l-shine" w={4} d={`M${x - r + 5} ${y - 2}q2-7 9-8`} />
          </g>
        ))}
      </Held>
    ),
  },
  痛: {
    slot: 'head',
    size: 0.9,
    Skin: () => <circle cx="95" cy="82" r="20" />,
    Item: () => (
      <g>
        <path className="cast-paper" d="M55 2C36-2 24-28 36-30s22 14 24 28c2-14 12-30 24-28s0 32-19 32Z" />
        <Ln c="f1-l-edge" w={15} d="M58 8C30 30 18 62 24 92q10 24 36 20 42-2 52-28c6-30-20-62-50-76" />
        <Ln c="f1-l-cream" w={11} d="M58 8C30 30 18 62 24 92q10 24 36 20 42-2 52-28c6-30-20-62-50-76" />
        <circle className="cast-paper" cx="60" cy="5" r="9" />
        <ellipse className="muc-cheek" cx="103" cy="79" rx="8" ry="6" />
        <Ln c="f1-l-red" w={4} d="m124 62 12-7M127 79h14M123 95l11 7" />
      </g>
    ),
  },
  屋: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f1-wood" d="M-12 36h144v92H-12Z" />
        <Ln c="f1-l-dough" w={3} d="M-4 62h20M104 62h20M-4 92h22M102 92h22" />
        <path className="f1-shade" d="M20 128V56q40-20 80 0v72Z" />
        <path className="f1-nest" d="M-36 46 54-34q6-6 12 0l90 80q-8 6-14-2-7 9-16 0-7 9-16 0-10 9-18-2-30 4-64 0-8 11-18 2-9 9-16 0-9 9-16 0-6 8-14 2Z" />
        <Ln c="f1-l-dough" w={3.5} d="M50-20 8 34M58-22 36 36M62-22l22 58M70-20l42 54M60-26v30" />
      </g>
    ),
    Item: () => <path className="f1-leaf" d="M-30 130q8-22 16 0 6-16 14 0ZM118 130q8-18 14 0 8-24 18 0Z" />,
  },
  箱: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Held mood={mood}>
        <Ln c="f1-l-steel" w={5.5} d="M108 110V90h30v16" />
        <rect className="f1-teal" x="94" y="102" width="62" height="42" rx="9" />
        <Ln c="f1-l-cream" w={3.5} d="M108 105v36M142 105v36" />
        <circle className="rig-gold" cx="125" cy="115" r="7.5" />
        <path className="rig-red" d="M115 127h17v10h-17Z" />
        <circle className="muc-dark" cx="106" cy="149" r="5.5" /><circle className="muc-dark" cx="144" cy="149" r="5.5" />
      </Held>
    ),
  },
  困: {
    slot: 'eyes',
    Item: () => (
      <g>
        <Ln c="f1-l-match" w={5} d="M46 79 8 8M74 79l38-71" />
        <path className="rig-red" d="M10 13C2 9-2-4 4-7s14 6 13 15ZM110 13c8-4 12-17 6-20s-14 6-13 15Z" />
      </g>
    ),
  },
}
