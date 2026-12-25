// Realm 5, Hai Cửa: what each of the ninety wears, carries or sits in. Box 120 x 130 as in soul/rig.tsx.
import type { ReactNode } from 'react'
import type { SoulMood } from '../../mascot/soul/rig'
import type { FolkLook } from '../types'
import './d5.css'

// ---------- shared ----------

/** Where the tip of the right arm is under each face. Faces that bring it to the chin or cheek set the thing down. */
function hand(mood: SoulMood): readonly [number, number, boolean] {
  if (mood === 'wave' || mood === 'cheer' || mood === 'yawn' || mood === 'scared') return [111, 55, true]
  if (mood === 'nag' || mood === 'angry') return [106, 61, true]
  if (mood === 'idle' || mood === 'happy' || mood === 'sleep' || mood === 'sleepy' || mood === 'dizzy' || mood === 'tender') return [108, 101, true]
  if (mood === 'proud' || mood === 'scorn') return [90, 98, true]
  return [116, 106, false]
}

/** A thing in the right tentacle, drawn around its grip at 0,0. */
function Hold({ mood, children }: { mood: SoulMood; children: ReactNode }) {
  const [x, y, held] = hand(mood)
  return (
    <g transform={`translate(${x} ${y})`}>
      {children}
      {held && <path className="cast-grip" d="M-12-2c2 9 11 11 18 3" />}
    </g>
  )
}

/** A line of one of the f5 colours. `fill` is an attribute so that the black-silhouette sheet stays honest. */
const L = ({ d, c, w = 3 }: { d: string; c: string; w?: number }) => <path className={`f5-l f5-l${c}`} fill="none" strokeWidth={w} d={d} />

/** A small four-point sparkle. */
const Spark = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path className="rig-gold" d={`M${x} ${y - 9 * s}q${2 * s} ${7 * s} ${9 * s} ${9 * s}q${-7 * s} ${2 * s} ${-9 * s} ${9 * s}q${-2 * s} ${-7 * s} ${-9 * s} ${-9 * s}q${7 * s} ${-2 * s} ${9 * s} ${-9 * s}Z`} />

export const DRAW: Readonly<Record<string, FolkLook>> = {
  // ---- 1 to 15 ----
  // Two springy feelers that find things out before the eyes do.
  觉: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g>
        <L c="i" w={4.5} d="M50 13C36 8 44-8 28-8S16-22 6-20M70 13c14-5 6-21 22-21s12-14 22-12" />
        <circle className="f5-gold" cx="4" cy="-21" r="10" /><circle className="f5-gold" cx="116" cy="-21" r="10" />
        <L c="g" d="M-13-28q-5 7 0 14M133-28q5 7 0 14M-3-38q8-5 15 0M108-38q8-5 15 0" />
      </g>
    ),
  },
  // One tin can here, one far off, and a string that carries the news.
  诉: {
    slot: 'hand',
    size: 0.9,
    Item: ({ mood }) => (
      <g>
        <L c="k" w={2.6} d="M108 90C92 58 150 62 128 22" />
        <g transform="translate(130 10) rotate(32)"><rect className="f5-grey" x="-11" y="-13" width="22" height="26" rx="4" /><path className="rig-red" d="M-11-4h22v8h-22Z" /></g>
        <Hold mood={mood}><rect className="f5-grey" x="-13" y="-17" width="26" height="30" rx="4" /><path className="rig-red" d="M-13-7h26v9h-26Z" /><ellipse className="cast-silver" cx="0" cy="-17" rx="13" ry="4" /></Hold>
        <L c="g" d="M130-12l3-10M144-2l9-6M147 14l10 2" />
      </g>
    ),
  },
  // Brushing with eyes half shut: the hand knows the way.
  惯: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}><L c="b" w={8} d="M27 12-29-9" /></Hold>
        <g transform="translate(73 95) rotate(27)">
          <path className="cast-paper" d="M-14-2v-11h4v5h3v-5h4v5h3v-5h4v5h3v-5h4v11Z" />
          <rect className="f5-sky" x="-16" y="-3" width="34" height="9" rx="4" />
        </g>
        <g className="f5-foam">
          <circle cx="51" cy="94" r="9" /><circle cx="63" cy="99" r="7" /><circle cx="42" cy="88" r="5" /><circle cx="22" cy="80" r="10" /><circle cx="14" cy="65" r="5.500" /><circle cx="128" cy="44" r="8" /><circle cx="119" cy="30" r="4.500" />
        </g>
      </g>
    ),
  },
  // A heart bigger than he is, mended once and better for it.
  爱: {
    slot: 'back',
    size: 1.06,
    Back: () => (
      <g>
        <path className="rig-red" d="M60 124C20 98-22 72-22 32c0-27 18-42 40-42 18 0 33 10 42 24C69 0 84-10 102-10c22 0 40 15 40 42 0 40-42 66-82 92Z" />
        <L c="c" w={4} d="M-10 28c1-17 12-27 26-28" />
      </g>
    ),
    Item: () => (
      <g transform="rotate(14 120 18)">
        <rect className="cast-paper" x="108" y="8" width="24" height="22" rx="4" />
        <L c="k" w={2.4} d="M104 13h8M104 24h8M128 13h8M128 24h8M116 4v8M125 4v8M116 26v8M125 26v8" />
      </g>
    ),
  },
  // Waving a handkerchief, because some goodbyes need a flag.
  别: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <path className="cast-paper" d="M-4-4C10-30 28-2 48-26c2 18-7 25 5 42-17-5-24 12-40 5-5-10-7-15-17-23Z" />
          <L c="r" w={3.5} d="M5-7c12-7 21 5 34-9M13 8c10 4 19-9 29-5" />
        </Hold>
        <L c="s" d="M144 2q9 9 6 21M155-6q13 14 8 34" />
      </g>
    ),
  },
  // No. A whole big no, sticking out on four sides.
  不: {
    slot: 'back',
    size: 0.84,
    Back: () => (
      <g>
        <L c="e" w={24} d="M-8-6 128 114M128-6-8 114" />
        <L c="r" w={17} d="M-8-6 128 114M128-6-8 114" />
      </g>
    ),
    Item: () => <g />,
  },
  // Put a shoe on the wrong end. It happens to the best of us.
  错: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g transform="rotate(-8 60 14)">
        <path className="rig-red" d="M24 24V-2c0-8 8-10 14-6 4 10 18 10 24 0l18 14c10 8 34 6 34 20v2Z" />
        <path className="cast-paper" d="M22 24h94c2 10-6 12-14 12H30c-9 0-10-6-8-12Z" />
        <L c="c" w={3.6} d="M64 0 54 10M73 7 63 17M82 12l-9 9" />
        <L c="c" w={2.6} d="M56 4c-10-20 14-24 10-8M62 0c14-20 30-6 12 2" />
        <path className="cast-paper" d="M102 14c8 2 12 6 12 10h-16Z" />
      </g>
    ),
  },
  // Hand on the buzzer before the question ends.
  答: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f5-grey" d="M80 118h72l8 22H72Z" />
        <path className="rig-red" d="M88 118q0-28 28-28t28 28Z" />
        <L c="c" w={5} d="M98 108q3-9 13-11" />
        <L c="g" w={5} d="M86 80 74 68M116 74V58M146 80l12-12" />
      </g>
    ),
  },
  // A whole string going off at once.
  喜: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}><L c="w" w={6} d="M-8 8 24-32" /></Hold>
        <L c="k" w={2.4} d="M135 23c8 26-2 50 4 78" />
        {([[128, 34, 40], [148, 44, -40], [128, 54, 40], [149, 64, -40], [129, 75, 40], [150, 85, -40], [130, 96, 40]] as const).map(([x, y, a]) => (
          <g key={y} transform={`translate(${x} ${y}) rotate(${a})`}><rect className="rig-red" x="-6" y="-11" width="12" height="22" rx="3" /><path className="rig-gold" d="M-6-11h12v5h-12Z" /></g>
        ))}
        <Spark x={139} y={116} s={1.5} /><Spark x={124} y={123} s={0.7} /><Spark x={156} y={104} s={0.8} />
      </g>
    ),
  },
  // Bites the coin first. You cannot be too sure.
  真: {
    slot: 'hand',
    size: 0.96,
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <path className="f5-gold" d="M2-42c6 0 11 1 15 4q-8 3-3 9-6 5 2 9-2 8 8 6c2 16-8 28-22 28s-24-11-24-27S-12-42 2-42Z" />
          <path className="f5-gold-in" d="M-8-21h14v14H-8Z" />
          <L c="c" w={3} d="M-15-20c2-8 8-13 14-15" />
        </Hold>
        <Spark x={136} y={52} /><Spark x={122} y={38} s={0.6} />
      </g>
    ),
  },
  // Dead level. Not a hair to either side.
  正: {
    slot: 'head',
    Item: () => (
      <g>
        <rect className="f5-gold" x="-2" y="-12" width="124" height="20" rx="5" />
        <rect className="cast-paper" x="44" y="-9" width="32" height="14" rx="7" />
        <ellipse className="f5-leaf" cx="60" cy="-2" rx="6.500" ry="4.500" />
        <L c="k" w={2.4} d="M52-9v14M68-9v14M10-12v8M20-12v5M100-12v5M110-12v8" />
      </g>
    ),
  },
  // A little bird who has heard everything.
  知: {
    slot: 'head',
    size: 0.94,
    Item: () => (
      <g>
        <path className="f5-sky" d="M50-2c0-16 12-26 26-24 12 2 18 10 18 18l20-12-6 22c-4 12-16 18-30 16-18-2-28-8-28-20Z" />
        <circle className="muc-white" cx="66" cy="-11" r="6" /><circle className="muc-dark" cx="64" cy="-10" r="3.400" />
        <path className="f5-gold" d="m50-9-18 5 17 8Z" />
        <path className="f5-sage" d="M74-4c8-6 18-4 24 4-10 6-20 4-24-4Z" />
        <L c="w" w={3} d="M66 14v8M78 14v8" />
        <L c="s" w={3} d="M26-12l-12-6M24 2H10M30 14l-10 8" />
      </g>
    ),
  },
  // A tick grew out of its head and stayed.
  对: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g>
        <L c="J" w={22} d="M38-6 58 9 104-28" />
        <L c="j" w={15} d="M38-6 58 9 104-28" />
        <Spark x={28} y={-22} s={0.8} /><Spark x={116} y={0} s={0.6} />
      </g>
    ),
  },
  // One scarf, two friends, nobody left out in the cold.
  和: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="f5-plum" d="M25 92q35 14 70 0l3 12q-38 16-76 0Z" />
        <path className="f5-plum" d="M40 102 30 130l14 2 8-28ZM88 98c14 6 24 16 38 6l6 10c-18 14-36 0-48-4Z" />
        <path className="f5-leaf" d="M118 122c0-22 34-22 34 0Z" /><L c="c" w={2.400} d="M126 107l6 7h8l5-6M132 114l-3 8M140 114l3 8" />
        <circle className="f5-sage" cx="125" cy="107" r="9" /><circle className="muc-dark" cx="123" cy="105" r="2.400" />
        <path className="f5-plum" d="M119 112q9 7 17 0l1 6q-10 7-19 0Z" />
        <path className="f5-sage" d="M118 122h8v7h-8ZM144 122h8v7h-8Z" />
      </g>
    ),
  },
  // A banner for whoever comes over the bridge.
  欢: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g>
        <L c="w" w={6} d="M-18 62-8-22M138 62l-10-84" />
        <path className="f5-ember" d="M-12-36h144l-10 16 10 18H-12l10-18Z" />
        <text className="f5-word" x="60" y="-19">CHÀO!</text>
        <Spark x={-22} y={-42} /><Spark x={144} y={14} s={0.8} />
      </g>
    ),
  },
  // ---- 16 to 30 ----
  // Notes to itself, stuck wherever there is room.
  记: {
    slot: 'around',
    size: 0.96,
    Item: () => (
      <g>
        {([[42, -18, -10, 'f5-gold'], [104, 8, 14, 'cast-pink'], [-16, 44, -12, 'f5-sage'], [112, 74, -8, 'f5-gold'], [-6, 96, 10, 'cast-pink'], [28, 18, -18, 'f5-sky']] as const).map(([x, y, a, c]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
            <path className={c} d="M0 0h26v18l-7 7H0Z" />
            <L c="k" w={2.4} d="M5 7h16M5 13h12" />
          </g>
        ))}
      </g>
    ),
  },
  // School is out: a duck ring round the middle and nowhere to be.
  假: {
    slot: 'around',
    size: 0.86,
    Back: () => <L c="g" w={19} d="M2 104C2 78 118 78 118 104" />,
    Item: () => (
      <g>
        <L c="g" w={19} d="M2 104C2 132 118 132 118 104" />
        <L c="c" w={4} d="M20 116q14 9 34 8M98 116q8-4 9-9" />
        <path className="f5-gold" d="M-14 90c-6-26 34-28 32 0-2 8-6 14 2 20l-22 4c-10-6-6-16-12-24Z" />
        <path className="f5-ember" d="M-13 84l-15 3 5 8 12 1Z" />
        <circle className="muc-dark" cx="-1" cy="80" r="3.200" />
      </g>
    ),
  },
  // So tired that its soul has stepped out for air.
  累: {
    slot: 'around',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f5-soul" d="M92 44c-2-16 6-20 14-28-2-22 8-46 30-44s30 22 24 40-24 24-36 18c-8 10-20 8-32 14Z" />
        <L c="k" w={3} d="M120-4q5 5 10 0M140-4q5 5 10 0" />
        <ellipse className="muc-dark" cx="135" cy="11" rx="5" ry="7" />
        <path className="rig-sweat" d="M8 22c6 9 9 13 9 17a9 9 0 0 1-18 0c0-4 3-8 9-17Z" />
      </g>
    ),
  },
  // All afternoon, and the hook is still as clean as it started.
  没: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}><L c="w" w={5.5} d="M-10 14Q10-50 44-106" /></Hold>
        <L c="s" w={2.2} d="M152-5v80" />
        <L c="k" w={3} d="M152 72v12a7 7 0 0 1-14 0l4 3" />
        <L c="b" w={3} d="M128 106q8-6 16 0t16 0M136 116q8-6 16 0" />
        <circle className="rig-red" cx="152" cy="44" r="5" />
      </g>
    ),
  },
  // Twisted it every which way. Not one side matches yet.
  难: {
    slot: 'hand',
    size: 0.92,
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(11 -15)">
            <path className="cast-paper" d="M-20-17l10-11h38l-10 11ZM18-17l10-11v38L18 21Z" />
            <rect className="muc-dark" x="-20" y="-17" width="38" height="38" rx="3" />
            {['rig-red', 'f5-gold', 'f5-sky', 'f5-leaf', 'rig-red', 'cast-paper', 'f5-gold', 'f5-sky', 'f5-leaf'].map((c, i) => <rect key={i} className={c} x={-17 + (i % 3) * 12} y={-14 + Math.floor(i / 3) * 12} width="10" height="10" rx="2" />)}
          </g>
        </Hold>
        <path className="rig-sweat" d="M14 34c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13Z" />
      </g>
    ),
  },
  // Mask on: there is nothing it cannot do.
  能: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="rig-red" d="M14 52q22-16 46-2 24-14 46 2l18-14-6 32q-10 22-32 20-18 0-26-14-8 14-26 14-22 2-32-20Z" />
        <ellipse className="cast-paper" cx="42" cy="66" rx="12" ry="9" /><ellipse className="cast-paper" cx="78" cy="66" rx="12" ry="9" />
        <circle className="muc-dark" cx="43" cy="66" r="6" /><circle className="muc-dark" cx="77" cy="66" r="6" />
        <path className="f5-gold" d="M126-30 100 8h16l-10 34 36-48h-18l14-24Z" />
      </g>
    ),
  },
  // A whole shelf on its head, and it has read them all.
  识: {
    slot: 'head',
    Item: () => (
      <g>
        <g transform="rotate(-4 60 6)"><rect className="f5-plum" x="14" y="-4" width="92" height="18" rx="3" /><path className="cast-paper" d="M26-1h76v11H26Z" /></g>
        <g transform="rotate(5 60-12)"><rect className="f5-sage" x="24" y="-21" width="80" height="17" rx="3" /><path className="cast-paper" d="M24-18h66v11H24Z" /></g>
        <g transform="rotate(-9 56-28)"><rect className="rig-red" x="22" y="-38" width="66" height="16" rx="3" /><path className="cast-paper" d="M34-35h52v10H34Z" /><path className="rig-gold" d="M68-38h8v26l-4-5-4 5Z" /></g>
      </g>
    ),
  },
  // Strung between two posts, rocking itself. Breathe in, breathe out.
  息: {
    slot: 'around',
    Back: () => <g><L c="w" w={8} d="M-22 126V34M142 126V34" /><circle className="f5-gold" cx="-22" cy="32" r="6" /><circle className="f5-gold" cx="142" cy="32" r="6" /></g>,
    Item: () => (
      <g>
        <L c="k" w={2.4} d="M-22 50 4 82M142 50l-26 32" />
        <path className="f5-plum" d="M2 82c30 14 86 14 116 0-8 32-30 42-58 42s-50-10-58-42Z" />
        <L c="c" w={4} d="M14 100c28 11 64 11 92 0M28 114c18 7 46 7 64 0" />
      </g>
    ),
  },
  // Somebody is in that cloud.
  想: {
    slot: 'head',
    Item: () => (
      <g>
        <circle className="cast-paper" cx="88" cy="16" r="4" /><circle className="cast-paper" cx="100" cy="6" r="6" />
        <path className="cast-paper" d="M96-4c-14 0-18-18-4-22-2-16 20-22 28-12 14-10 34 2 26 16 12 8 4 24-10 20-8 10-28 8-30-2Z" />
        <path d="M112-28c6 6 12 12 12 19 0 6-6 9-12 9s-12-3-12-9c0-7 6-13 12-19Z" className="cast-ink" />
        <circle className="muc-white" cx="108" cy="-9" r="2.600" /><circle className="muc-white" cx="116" cy="-9" r="2.600" />
        <path className="rig-red" d="M134-12c-7-5-8-8-6-11 2-2 5-2 6 1 1-3 4-3 6-1 2 3 1 6-6 11Z" />
      </g>
    ),
  },
  // Opens the tentacle and lets the little light go up.
  放: {
    slot: 'around',
    Item: ({ mood }) => (
      <g>
        <path className="f5-ember" d="M110-16c2-16 38-16 40 0l-7 34h-26Z" />
        <path className="f5-gold" d="M118-14c2-8 22-8 24 0l-5 30h-14Z" />
        <rect className="f5-wood" x="115" y="17" width="30" height="7" rx="3" />
        <path className="rig-gold" d="M130 25c4 5 5 7 5 9a5 5 0 0 1-10 0c0-2 2-4 5-9Z" />
        <L c="g" w={2.6} d={mood === 'wave' || mood === 'cheer' ? 'M122 40l-3 9M138 40l3 9M130 42v11' : 'M122 40v12M138 40v12M130 44v14'} />
        <Spark x={102} y={-18} s={0.6} />
      </g>
    ),
  },
  // Not a squid. A cat. Obviously.
  非: {
    slot: 'head',
    size: 0.94,
    Item: () => (
      <g>
        <path className="f5-grey" d="M14 26 12-26l34 26ZM106 26l2-52-34 26Z" />
        <path className="f5-pink" d="m20 8-1-22 15 15ZM100 8l1-22-15 15Z" />
        <L c="k" w={3} d="M26 74-6 68M26 84l-32 6M94 74l32-6M94 84l32 6" />
        <path className="f5-pink" d="M53 72h14l-7 8Z" />
      </g>
    ),
  },
  // So pleased that something had to go off.
  兴: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <path className="f5-plum" d="M-10 8 4-36 30-16Z" />
          <ellipse className="f5-gold" cx="17" cy="-26" rx="17" ry="7" transform="rotate(37 17 -26)" />
          <L c="r" w={5} d="M14-36q-8-12 2-22t-2-18M24-30q14-4 14-18t14-14" />
          <L c="j" w={5} d="M30-22q14 4 22-6M6-40q-14-8-10-22" />
          <circle className="f5-ember" cx="40" cy="-60" r="6" /><circle className="f5-sky" cx="-12" cy="-72" r="6" /><circle className="f5-gold" cx="20" cy="-84" r="6" />
          <Spark x={50} y={-34} />
        </Hold>
      </g>
    ),
  },
  // Has a fish. Would like you to know.
  有: {
    slot: 'hand',
    size: 0.9,
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(10 -12)">
            <path className="f5-sky" d="M-13-22h26c24 10 20 46-13 46s-37-36-13-46Z" />
            <path className="f5-ember" d="M-11 2c6-10 16-9 20-1l9-7v15l-9-6c-4 8-14 9-20-1Z" />
            <circle className="muc-dark" cx="-5" cy="1" r="2.200" />
            <rect className="cast-paper" x="-16" y="-27" width="32" height="7" rx="3.500" />
            <L c="c" d="M-18-6q0-8 6-12" />
          </g>
        </Hold>
        <circle className="f5-foam" cx="130" cy="50" r="5" /><circle className="f5-foam" cx="120" cy="36" r="3" />
      </g>
    ),
  },
  // The bells go. There is no arguing with them.
  必: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f5-gold" d="M28-20c-4-18 20-26 24-10ZM92-20c4-18-20-26-24-10Z" />
        <circle className="rig-red" cx="60" cy="-5" r="27" /><circle className="cast-paper" cx="60" cy="-5" r="19" />
        <L c="k" w={3.6} d="M60-18v13l10 5" />
        <L c="k" w={4} d="M60-31v-9M54-40h12M42 16l-6 7M78 16l6 7" />
        <L c="g" d="M16-30 4-38M14-12H0M104-30l12-8M106-12h14" />
      </g>
    ),
  },
  // Just out of the cocoon, wings still a bit creased.
  成: {
    slot: 'back',
    size: 0.9,
    Back: () => (
      <g>
        <path className="f5-plum" d="M46 62C20 2-30-12-34 18c-3 24 16 40 36 46-28 4-34 26-20 40 16 14 46-4 58-24ZM74 62c26-60 76-74 80-44 3 24-16 40-36 46 28 4 34 26 20 40-16 14-46-4-58-24Z" />
        <circle className="f5-gold" cx="-10" cy="24" r="11" /><circle className="f5-gold" cx="130" cy="24" r="11" />
        <circle className="rig-cream" cx="-6" cy="90" r="7" /><circle className="rig-cream" cx="126" cy="90" r="7" />
      </g>
    ),
    Item: () => (
      <g>
        <L c="i" w={3.5} d="M50 12C44-6 34-14 24-14M70 12c6-18 16-26 26-26" />
        <circle className="f5-gold" cx="22" cy="-14" r="5.500" /><circle className="f5-gold" cx="98" cy="-14" r="5.500" />
        <path className="f5-wood" d="M20 114c10 2 16-6 22 0l8-8 8 10 10-8 6 8c8-8 16 2 26-2-4 18-20 24-40 24s-36-8-40-24Z" />
      </g>
    ),
  },
  // ---- 31 to 45 ----
  // Wipes its own window until everything is perfectly plain.
  楚: {
    slot: 'around',
    Item: ({ mood }) => (
      <g>
        <g className="f5-fog"><circle cx="-2" cy="-2" r="20" /><circle cx="20" cy="-8" r="13" /><circle cx="-6" cy="20" r="12" /><circle cx="4" cy="120" r="14" /></g>
        <path className="f5-l f5-lw" fill="none" strokeWidth="10" d="M-16-18h152v146H-16Z" />
        <L c="c" w={5} d="M10 30 34 6M10 48 50 8" />
        <Hold mood={mood}>
          <L c="k" w={7} d="M0 8 14-20" />
          <rect className="f5-sky" x="-3" y="-36" width="40" height="10" rx="4" transform="rotate(28 14 -30)" />
        </Hold>
      </g>
    ),
  },
  // Dropped anchor. That is the decision, and that is that.
  定: {
    slot: 'hand',
    size: 1.04,
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(14 -26)">
            <circle className="f5-l f5-lk" fill="none" strokeWidth="6" cx="0" cy="-6" r="9" />
            <L c="k" w={9} d="M0 4v50M-16 12h32" />
            <path className="f5-grey" d="M-30 30 -19 34c1 14 9 20 19 21 10-1 18-7 19-21l11-4 2 20-8-3c-4 14-13 20-24 20s-20-6-24-20l-8 3Z" />
          </g>
        </Hold>
      </g>
    ),
  },
  // The question mark just straightened out.
  懂: {
    slot: 'head',
    Item: () => (
      <g>
        <L c="s" w={6} d="M-8-12q0-18 16-18t14 14q-2 8-14 14v8" />
        <circle className="f5-grey" cx="8" cy="20" r="5" />
        <L c="k" w={4} d="M34-12h20m-8-8 8 8-8 8" />
        <path className="f5-gold" d="M82-52h30l-7 50H89Z" />
        <circle className="f5-gold" cx="97" cy="14" r="10" />
        <L c="g" w={4} d="M128-40l12-8M130-16h14M68-44l-10-8" />
      </g>
    ),
  },
  // Time for your medicine. It is always time.
  该: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(16 -34) rotate(42)">
            <path className="rig-red" d="M-19 0v-17a19 19 0 0 1 38 0V0Z" />
            <path className="cast-paper" d="M-19 0v17a19 19 0 0 0 38 0V0Z" />
            <L c="c" w={5} d="M-9-24q3-7 9-7" />
          </g>
          <L c="g" w={5} d="M36-62l8-10M48-44l13-3M14-72l-2-12" />
        </Hold>
      </g>
    ),
  },
  // It was only a film. It was such a good film.
  感: {
    slot: 'eyes',
    size: 0.95,
    Item: ({ mood }) => (
      <g>
        <g className="f5-tear"><path d="M33 77c-3 10-6 16-12 21 3 8 14 7 16-1 2-8 1-14-4-20ZM87 77c3 10 6 16 12 21-3 8-14 7-16-1-2-8-1-14 4-20Z" /></g>
        <Hold mood={mood}>
          <g transform="translate(14 8)">
            <path className="cast-paper" d="M-8-13c-4-14 6-24 8-12 4-8 14-6 10 2 8-2 8 8 0 11Z" />
            <rect className="f5-plum" x="-20" y="-14" width="40" height="28" rx="5" />
            <L c="c" w={2.4} d="M-12 0h24" />
          </g>
        </Hold>
        <path className="cast-paper" d="M-12 122l6-10 10 3 6 8-9 7H-7ZM14 130l5-8 9 2 3 7-7 4Z" />
      </g>
    ),
  },
  // Still beeping.
  活: {
    slot: 'back',
    Back: () => (
      <g>
        <L c="r" w={8} d="M-34 62h24l8-18 12 40 10-22h8M112 62h10l8-48 12 80 8-32h14" />
        <path className="rig-red" d="M60-12c-32-20-22-42-8-40q6 1 8 9 2-8 8-9c14-2 24 20-8 40Z" />
      </g>
    ),
    Item: () => <g />,
  },
  // Sits on a lotus and lets the noise go by.
  静: {
    slot: 'around',
    Back: () => (
      <g>
        <path className="f5-pink2" d="M60 130C28 122-8 104-20 76c22-4 40 6 48 18 2-18 14-30 32-36 18 6 30 18 32 36 8-12 26-22 48-18-12 28-48 46-80 54Z" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f5-pink" d="M-26 110c22-4 36 4 42 12-22 8-36 2-42-12ZM146 110c-22-4-36 4-42 12 22 8 36 2 42-12ZM6 134c-6-20 4-28 26-16 4 12-8 20-26 16ZM114 134c6-20-4-28-26-16-4 12 8 20 26 16ZM60 110c16 10 20 20 0 28-20-8-16-18 0-28Z" />
        <L c="v" w={4} d="M-4 140q64 10 128 0" />
      </g>
    ),
  },
  // Left the little door open. Whoever it was has gone.
  空: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(17 -24)">
            <L c="g" w={3.6} d="M0-10a6 6 0 1 1 .1 0M-23 44V16C-23-8 23-8 23 16v28M-11 44V0M0 44V-3M11 44V0" />
            <rect className="f5-gold" x="-27" y="42" width="54" height="9" rx="3" />
            <path className="f5-l f5-lg" fill="none" strokeWidth="3" d="M23 18l20-6v26l-20 4M33 15v25" />
          </g>
        </Hold>
        <path className="f5-sky" d="M150 22c12 2 16 14 12 24-10-2-16-12-12-24Z" /><L c="k" w={2} d="m152 26 10 24" />
      </g>
    ),
  },
  // Plucks the moon lute, mostly the same three notes.
  乐: {
    slot: 'hand',
    Item: () => (
      <g>
        <L c="w" w={9} d="M104 96 140 40" />
        <L c="k" w={4} d="M132 40l14 9M136 34l14 9" />
        <circle className="f5-wood" cx="98" cy="104" r="24" /><circle className="cast-board" cx="98" cy="104" r="15" />
        <circle className="muc-dark" cx="94" cy="111" r="3.500" />
        <L c="c" w={1.6} d="M90 108 136 40M96 112 141 45" />
        <path className="cast-grip" d="M82 92c6 12 16 18 30 14" />
        <g className="f5-note"><circle cx="-4" cy="34" r="6" /><circle cx="14" cy="28" r="6" /><circle cx="128" cy="12" r="5" /></g>
        <L c="p" w={3} d="M2 34V8l18-6v26M133 12v-22q9 2 9 12" />
      </g>
    ),
  },
  // The kettle is on. You are not leaving yet.
  留: {
    slot: 'hand',
    size: 1.04,
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(16 -10)">
            <L c="c" w={3} d="M24-20c-6-6 6-10 0-18M32-22c-4-4 4-8 0-13" />
            <path className="f5-sky" d="M-22-2c0-28 34-28 34 0 0 6-6 9-17 9s-17-3-17-9Z" />
            <path className="f5-sky" d="M-21-6c-12-2-10-12-18-16l6-3c8 4 8 8 16 10Z" />
            <L c="b" w={3.6} d="M11-14c12-2 10 14-1 12M-9-23h8" />
            <path className="cast-paper" d="M17-13h18c0 12-4 17-9 17s-9-5-9-17Z" />
            <rect className="f5-wood" x="-36" y="6" width="76" height="8" rx="4" />
          </g>
        </Hold>
      </g>
    ),
  },
  // Under the quilt, only the face showing. It is safe in here.
  怕: {
    slot: 'head',
    size: 0.8,
    Item: () => (
      <g>
        <path className="f5-plum" fillRule="evenodd" d="M60-12C22-12 2 30-2 68c-2 26-6 44-18 56 16 10 34 2 46 8l12-24c-12-8-19-22-19-40 0-24 17-38 41-38s41 14 41 38c0 18-7 32-19 40l12 24c12-6 30 2 46-8-12-12-16-30-18-56C118 30 98-12 60-12Z" />
        <path className="f5-gold" d="m40-4 14 2-3 17-15-3ZM98 34l15-5 4 17-15 4ZM-4 90l17 2-3 18-18-4ZM106 102l17-4 4 17-17 5Z" />
        <path className="f5-sage" d="m78 0 15 9-9 14-13-9ZM10 40l13 6-7 15-12-6Z" />
        <path className="f5-l f5-lc" fill="none" strokeWidth="2.400" strokeDasharray="5 7" d="M60-5C28-5 6 30 6 66c-1 24-7 40-14 50M60-5c32 0 54 35 54 71 1 24 7 40 14 50" />
      </g>
    ),
  },
  // Sun on one side, a little rain on the other. Feelings.
  情: {
    slot: 'head',
    size: 0.96,
    Item: () => (
      <g>
        <circle className="f5-gold" cx="28" cy="-8" r="17" />
        <L c="g" w={3.6} d="M28-31v-10M10-24l-8-8M4-8H-8M11 9l-7 8M46-24l8-8" />
        <path className="f5-grey" d="M70 8c-12 0-14-16-2-19-2-16 18-22 26-11 12-8 28 3 21 15 13 2 10 17-3 15Z" />
        <L c="b" w={4} d="M76 16l-3 9M92 17l-3 9M108 15l-3 9" />
      </g>
    ),
  },
  // Gives way, even to snails.
  让: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <L c="s" w={7} d="M4 14 14-24" />
          <path className="f5-yield" d="M-18-72h70L17-14Z" />
          <path className="f5-yield-in" d="M-4-64h42L17-29Z" />
        </Hold>
      </g>
    ),
  },
  // What if it comes up six. What if it does not.
  如: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g transform="rotate(-12 60 0)">
        <path className="cast-silver" d="M36-24 50-40h46L82-24Z" /><path className="cast-silver" d="m82-24 14-16v36L82 14Z" />
        <rect className="cast-paper" x="36" y="-24" width="46" height="38" rx="5" />
        <g className="f5-pip"><circle cx="47" cy="-14" r="4.200" /><circle cx="59" cy="-5" r="4.200" /><circle cx="71" cy="4" r="4.200" /><circle cx="66" cy="-32" r="3.500" /><circle cx="89" cy="-24" r="3" /><circle cx="89" cy="-6" r="3" /></g>
      </g>
    ),
  },
  // A cob with not one kernel missing.
  实: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(14 -18) rotate(24)">
            <path className="f5-gold" d="M-13 8c-2-26 4-48 13-48s15 22 13 48c-3 12-23 12-26 0Z" />
            <L c="k" w={1.8} d="M-11-20h22M-13-8h26M-13 4h26M-4-36v48M5-36v48" />
            <path className="f5-leaf" d="M-2 26c-18-2-24-22-18-40 4 14 10 22 20 26 8-6 14-14 16-28 8 20 2 40-18 42Z" />
          </g>
        </Hold>
      </g>
    ),
  },
  // ---- 46 to 60 ----
  // The last piece, and it goes in without a push.
  适: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f5-sky" d="M30-28h20c-6-16 26-16 20 0h20v16c16-6 16 24 0 18v14H70L60 6 50 20H30V6c16 6 16-24 0-18Z" />
        <L c="c" w={3.6} d="M37-9v-11h10" />
        <Spark x={8} y={-10} s={0.9} /><Spark x={116} y={-22} s={0.7} />
      </g>
    ),
  },
  // Catches whatever you throw. Keeps it, too.
  受: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(14 -10)">
            <path className="f5-wood" d="M-16 16c-14-14-12-38-4-40 6-2 8 6 9 10 0-12 2-22 9-22s8 10 8 20c2-10 4-18 10-16s5 12 3 22c4-6 9-9 12-5 4 6-6 28-18 36-10 6-21 4-29-5Z" />
            <circle className="cast-paper" cx="3" cy="-2" r="12" />
            <L c="r" w={2.2} d="M-5-10q7 8 0 17M11-10q-7 8 0 17" />
          </g>
        </Hold>
        <L c="s" w={3} d="M148 8l-8 12M158 24l-12 7M132 2l-2 12" />
      </g>
    ),
  },
  // Warm water up to the chin, or nearly.
  舒: {
    slot: 'around',
    Item: () => (
      <g>
        <ellipse className="f5-water" cx="60" cy="96" rx="68" ry="12" />
        <path className="f5-wood" d="M-8 96c14 16 122 16 136 0l-10 40c-14 14-102 14-116 0Z" />
        <L c="k" w={2.4} d="M20 107l3 36M46 111l1 37M74 111l-1 37M100 107l-3 36" />
        <L c="k" w={5} d="M-3 116q63 17 126 0" />
        <g className="f5-foam"><circle cx="8" cy="94" r="8" /><circle cx="22" cy="100" r="5" /><circle cx="110" cy="96" r="7" /></g>
        <path className="cast-paper" d="M36 16c4-14 44-14 48 0l-4 10H40Z" /><L c="b" w={3} d="M41 20h38" />
        <L c="s" w={3} d="M-6 70c-8-10 8-14 0-26M128 74c-8-10 8-14 0-26" />
      </g>
    ),
  },
  // The little wheels are turning. Give it a minute.
  思: {
    slot: 'head',
    Item: () => (
      <g>
        {([[38, -6, 19, 'f5-gold'], [79, -18, 15, 'f5-grey']] as const).map(([x, y, r, c]) => (
          <g key={x}>
            <path className={c} d={Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; const q = i % 2 ? r : r + 7; return `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}` }).join('') + 'Z'} />
            <circle className="cast-paper" cx={x} cy={y} r={r / 3} />
          </g>
        ))}
        <L c="g" d="M10-30l8 6M104-36l-7 8M110-6h-9" />
      </g>
    ),
  },
  // Cross underneath, and holding up a perfectly pleasant face.
  态: {
    slot: 'hand',
    size: 0.95,
    Item: () => (
      <g>
        <L c="w" w={6} d="M104 102 134 58" />
        <path className="cast-paper" d="M134 6c17 0 27 10 27 27s-12 29-27 29-27-12-27-29 10-27 27-27Z" />
        <L c="k" w={3.6} d="M119 28q6-8 12 0M138 28q6-8 12 0M121 43q13 14 26 0" />
        <g className="f5-blush"><circle cx="117" cy="40" r="4.500" /><circle cx="152" cy="40" r="4.500" /></g>
        <path className="cast-grip" d="M94 94c4 10 14 12 20 4" />
      </g>
    ),
  },
  // Say cheese. Both of you.
  相: {
    slot: 'hand',
    size: 0.95,
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(14 -16)">
            <path className="f5-plum" d="M-22-12h10l4-9h16l4 9h10c3 0 4 2 4 5v24c0 3-1 5-4 5h-40c-3 0-4-2-4-5v-24c0-3 1-5 4-5Z" />
            <circle className="cast-silver" cx="0" cy="5" r="12" /><circle className="muc-dark" cx="0" cy="5" r="7" /><circle className="muc-white" cx="3" cy="2" r="2.400" />
            <rect className="f5-gold" x="12" y="-8" width="9" height="6" rx="2" />
          </g>
        </Hold>
        <path className="rig-gold" d="M149 34l5 11 12-5-5 12 11 5-12 4 4 12-11-6-5 11-3-12-12 3 8-9-9-8 12-1Z" />
      </g>
    ),
  },
  // Young, and very pleased with this enormous beard.
  须: {
    slot: 'neck',
    size: 1.05,
    Item: () => (
      <g>
        <path className="cast-silver" d="M60 80c-6 8-20 6-30-4 0 10 2 16 8 20-12 2-22-2-28-10 0 24 16 34 26 36-4 6-12 8-18 6 8 14 28 14 34 6 2 8 6 12 8 18 2-6 6-10 8-18 6 8 26 8 34-6-6 2-14 0-18-6 10-2 26-12 26-36-6 8-16 12-28 10 6-4 8-10 8-20-10 10-24 12-30 4Z" />
        <L c="s" w={2.4} d="M40 104q8 12 16 14M80 104q-8 12-16 14M60 100v30" />
      </g>
    ),
  },
  // Maybe. Maybe not. One petal at a time.
  许: {
    slot: 'hand',
    size: 0.9,
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <L c="v" w={5} d="M0 10Q4-12 18-30" />
          <g transform="translate(20 -36)">
            {[0, 51, 103, 154, 206].map((a) => <path key={a} className="cast-paper" transform={`rotate(${a})`} d="M-6-6c-8-22 20-22 12 0Z" />)}
            <circle className="f5-gold" r="8" />
          </g>
        </Hold>
        <path className="cast-paper" d="M146 90c10-2 12 6 4 10-8 0-10-8-4-10ZM134 116c10 0 8 10 0 10-6-2-6-10 0-10Z" />
      </g>
    ),
  },
  // Every opinion goes in the box. Every single one gets read.
  意: {
    slot: 'head',
    Item: () => (
      <g>
        <g transform="rotate(14 66-30)"><path className="cast-paper" d="M52-46h28v30H52Z" /><path className="rig-red" d="M66-29c-7-5-8-8-6-11 2-2 5-2 6 1 1-3 4-3 6-1 2 3 1 6-6 11Z" /></g>
        <path className="rig-red" d="M28-18h64v32H28Z" />
        <path className="f5-gold" d="M24-24h72v9H24Z" />
        <rect className="muc-dark" x="42" y="-22" width="36" height="4" rx="2" />
        <rect className="cast-paper" x="44" y="-7" width="32" height="13" rx="3" /><L c="k" w={2.4} d="M50 0h20" />
      </g>
    ),
  },
  // Nudged one. Watch what happens to the rest.
  因: {
    slot: 'around',
    size: 0.94,
    Item: () => (
      <g>
        {([[-24, 0], [-6, 0], [104, 16], [122, 38], [142, 66]] as const).map(([x, a]) => (
          <g key={x} transform={`translate(${x} 126) rotate(${a})`}>
            <rect className="cast-paper" x="-6" y="-38" width="13" height="38" rx="3" />
            <path className="f5-l f5-lr" fill="none" strokeWidth="2.400" d="M-6-19h13" />
            <g className="f5-pip"><circle cx=".5" cy="-29" r="2.600" /><circle cx=".5" cy="-10" r="2.600" /></g>
          </g>
        ))}
        <L c="s" w={3} d="M150 68q10 8 10 20M130 72l10 6" />
      </g>
    ),
  },
  // Yes! Before hearing the question.
  应: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g>
        <path className="cast-paper" d="M64-52h70q14 0 14 14v24q0 14-14 14H98L78 16l4-16H64q-14 0-14-14v-24q0-14 14-14Z" />
        <text className="f5-word f5-word-dark" x="99" y="-25">DẠ!</text>
        <L c="g" w={5} d="M36-6 24-20M46-16 42-34M26 8 10 2" />
      </g>
    ),
  },
  // Original model: one bone, one club.
  原: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <path className="f5-bone" d="M34 2q-10-12 0-16t10 8h32q0-12 10-8t0 16q10 12 0 16t-10-8H44q0 12-10 8t0-16Z" />
        <Hold mood={mood}>
          <path className="f5-wood" d="M-7 14 8-24C-2-44 6-72 28-72s30 24 14 40q-10 10-24 6L6 16Z" />
          <circle className="f5-gold-in" cx="22" cy="-54" r="5" /><circle className="f5-gold-in" cx="34" cy="-42" r="4" />
        </Hold>
      </g>
    ),
  },
  // Watching the sand. There is still quite a lot of sand.
  待: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(14 -12)">
            <path className="f5-sky" d="M-16-24h32c0 14-12 18-12 24s12 10 12 24h-32c0-14 12-18 12-24s-12-10-12-24Z" />
            <path className="f5-gold-in" d="M-10-13h20c-4 7-8 8-10 13-2-5-6-6-10-13ZM0 8c6 6 11 8 12 15h-24c1-7 6-9 12-15Z" />
            <L c="k" w={1.8} d="M0 0v10" />
            <rect className="f5-wood" x="-20" y="-32" width="40" height="9" rx="3" /><rect className="f5-wood" x="-20" y="23" width="40" height="9" rx="3" />
          </g>
        </Hold>
      </g>
    ),
  },
  // Swats and swats. They keep coming back with friends.
  烦: {
    slot: 'around',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <L c="w" w={5} d="M0 6 24-32" />
          <path className="f5-sage" d="M14-52c6-12 36 2 32 14l-10 16c-6 10-34-6-28-16Z" />
          <L c="k" w={2} d="M22-49 14-31M31-48 21-26M39-42l-9 17M15-38l24 14M20-47l24 13" />
        </Hold>
        <path className="f5-l f5-ls" fill="none" strokeWidth="2.400" strokeDasharray="2 7" d="M-18 66C-30 20 30 44 22 8S-6-8 2 10M42-18c30-20 56 16 34 22s-6-28 16-22" />
        {([[2, 10], [94, -16], [-18, 68]] as const).map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path className="f5-foam" d="M-1-2c-14-12-16 4-2 5ZM1-2c14-12 16 4 2 5Z" />
            <ellipse className="muc-dark" cx="0" cy="3" rx="5" ry="7" />
            <circle className="rig-red" cx="-2" cy="-1" r="1.600" /><circle className="rig-red" cx="2" cy="-1" r="1.600" />
          </g>
        ))}
      </g>
    ),
  },
  // Umbrella inside out, and insists that was the plan.
  反: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <L c="k" w={5} d="M2 12 24-86" />
          <g transform="translate(24 -68) rotate(12)">
            <path className="f5-plum" d="M-50-42c4 36 24 54 50 54s46-18 50-54c-9 10-17 10-25 0-7 12-18 12-25 0-7 12-18 12-25 0-8 10-16 10-25 0Z" />
            <L c="k" w={2.8} d="M0 4-50-42M0 4-25-42M0 4v-52M0 4l25-46M0 4l50-46" />
          </g>
          <L c="k" w={4.5} d="M2 12c-4 12 10 16 13 5" />
        </Hold>
        <L c="s" w={3} d="M-14 10q16-10 30-4M-20 26q12-6 22-3" />
      </g>
    ),
  },
  // ---- 61 to 75 ----
  // Weighs yes against no and takes all day about it.
  否: {
    slot: 'head',
    Item: () => (
      <g>
        <L c="k" w={5} d="M60 6v-34M8-22 112-34" />
        <circle className="f5-gold" cx="60" cy="-28" r="7" />
        <L c="k" w={2.2} d="M8-22-6 8M8-22 22 8M112-34 98-6M112-34l14 28" />
        <path className="f5-gold" d="M-12 8h40c-2 10-10 13-20 13S-10 18-12 8ZM92-6h40c-2 10-10 13-20 13S94 4 92-6Z" />
        <L c="j" w={5} d="M0-1l6 6 12-12" /><L c="r" w={5} d="M106-19l13 11M119-19l-13 11" />
      </g>
    ),
  },
  // A very bright mushroom for somebody who blushes this easily.
  害: {
    slot: 'head',
    size: 0.86,
    Item: () => (
      <g>
        <path className="cast-paper" d="M36 30c8 8 40 8 48 0l-3 12c-10 6-32 6-42 0Z" />
        <path className="rig-red" d="M-8 34C-6-4 28-28 60-28s66 24 68 62c-10 10-30 4-68 4S2 44-8 34Z" />
        <g className="f5-spot"><circle cx="32" cy="-4" r="10" /><circle cx="68" cy="-16" r="7" /><circle cx="94" cy="6" r="11" /><circle cx="60" cy="16" r="6" /><circle cx="10" cy="24" r="5" /></g>
      </g>
    ),
  },
  // High five. The crab has been practising.
  互: {
    slot: 'around',
    size: 0.96,
    Item: ({ mood }) => {
      const [x, y] = hand(mood)
      return (
        <g>
          <path className="f5-grey" d="M112 130c2-18 16-24 30-22s22 12 22 22Z" />
          <L c="r" w={5} d={`M128 96 ${x + 14} ${y + 6}M146 104l14 4M130 106l-8 8M146 106l10 10`} />
          <path className="rig-red" d="M122 92c0-20 40-20 40 0 0 18-40 18-40 0Z" />
          <path className="rig-red" d={`M${x + 14} ${y + 10}c-16 0-18-22-4-28l2 12 8-10c10 8 8 24-6 26Z`} />
          <L c="r" w={3} d="M136 80v-10M150 80v-10" />
          <circle className="cast-paper" cx="136" cy="68" r="5" /><circle className="cast-paper" cx="150" cy="68" r="5" />
          <circle className="muc-dark" cx="136" cy="68" r="2.400" /><circle className="muc-dark" cx="150" cy="68" r="2.400" />
          <L c="c" w={2.8} d="M134 96q8 5 16 0" />
          <Spark x={x - 2} y={y - 24} s={1.2} />
          {/* there and back: each other */}
          <path className="f5-ember" d="M6-24h70v-12l30 20-30 20V-8H6ZM114 14H44v-12L14 22l30 20V30h70Z" transform="translate(0 -12) scale(1 .9)" />
        </g>
      )
    },
  },
  // Holds the jar upside down and waits for the very last drop.
  尽: {
    slot: 'hand',
    Item: () => (
      <g>
        <g transform="translate(106 -6) rotate(-128)">
          <path className="f5-sky" d="M-20-30h40v6c8 4 10 10 10 18v30c0 8-6 12-14 12h-32c-8 0-14-4-14-12V-6c0-8 2-14 10-18Z" />
          <path className="f5-gold-in" d="M-24-18c6 4 10 4 14 0v-4h-10Z" />
          <L c="c" w={5} d="M-20-4v26" />
          <rect className="f5-sky" x="-23" y="-37" width="46" height="8" rx="4" />
        </g>
        <path className="f5-gold" d="M64 18c6 9 9 13 9 17a9 9 0 0 1-18 0c0-4 3-8 9-17Z" />
        <path className="cast-grip" d="M98 46c6 10 18 10 22-2" />
        <L c="g" w={3} d="M56 54l-4 8M72 54l4 8" />
      </g>
    ),
  },
  // One foot in front of the other. Do not look down.
  紧: {
    slot: 'around',
    size: 0.95,
    Back: () => <g><L c="w" w={7} d="M-28 150v-20M148 150v-20" /></g>,
    Item: () => (
      <g>
        <L c="k" w={4} d="M-32 128Q60 138 152 128" />
        <L c="w" w={6} d="M-32 108 152 98" />
        <circle className="rig-red" cx="-32" cy="108" r="11" /><circle className="rig-red" cx="152" cy="98" r="11" />
        <path className="cast-grip" d="M32 90c-10 2-14 10-12 18M88 90c10 2 14 6 12 14" />
        <path className="rig-sweat" d="M18 34c5 8 8 12 8 16a8 8 0 0 1-16 0c0-4 3-8 8-16ZM104 24c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12Z" />
      </g>
    ),
  },
  // Holds on to the bear, and the bear holds on back.
  恐: {
    slot: 'around',
    size: 0.8,
    Item: () => (
      <g>
        <g className="f5-wood">
          <circle cx="88" cy="80" r="10" /><circle cx="124" cy="80" r="10" />
          <ellipse cx="106" cy="120" rx="22" ry="18" /><circle cx="86" cy="134" r="9" /><circle cx="126" cy="134" r="9" />
          <circle cx="106" cy="94" r="21" />
        </g>
        <ellipse className="cast-paper" cx="106" cy="102" rx="11" ry="8" />
        <circle className="muc-dark" cx="98" cy="91" r="3" /><circle className="muc-dark" cx="114" cy="91" r="3" /><circle className="muc-dark" cx="106" cy="99" r="3.200" />
        <path className="cast-grip" d="M72 104c6 14 26 20 46 14" />
      </g>
    ),
  },
  // Takes a very close look. Ah, it is you.
  认: {
    slot: 'eyes',
    size: 0.96,
    Item: () => (
      <g>
        <L c="w" w={11} d="M99 82 136 120" />
        <circle className="f5-wood" cx="137" cy="121" r="8" />
        <circle className="f5-glass" cx="80" cy="62" r="29" />
        <circle className="muc-white" cx="79" cy="62" r="20" /><circle className="muc-dark" cx="81" cy="63" r="13" />
        <circle className="muc-white" cx="86" cy="57" r="5" /><circle className="muc-white" cx="76" cy="69" r="2.400" />
        <circle className="f5-l f5-lg" fill="none" strokeWidth="7" cx="80" cy="62" r="29" />
        <path className="cast-grip" d="M108 101c4 12 16 14 22 2" />
      </g>
    ),
  },
  // The yarn got away. All of it.
  乱: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <L c="p" w={3.6} d="M-6 118C40 82 100 140 118 92S70 92 96 56s36-22 22-42S90 4 72-12 24-20 32-2 4 4 10 26-18 34-8 56s30 8 18 34 4 24 28 14 42 30 72 10 26 8 30 14" />
        <circle className="f5-plum" cx="-10" cy="114" r="18" />
        <L c="c" w={2.2} d="M-25 108q15 16 31 2M-22 124q14-22 26-22M-12 97q-8 20 6 34" />
        <circle className="f5-plum" cx="118" cy="20" r="7" />
      </g>
    ),
  },
  // One bead for each person it is thinking of.
  念: {
    slot: 'neck',
    size: 0.95,
    Item: () => (
      <g>
        {Array.from({ length: 17 }, (_, i) => { const a = (-8 + i * 12.25) * (Math.PI / 180); return <circle key={i} className="f5-wood" cx={(60 + 56 * Math.cos(a)).toFixed(1)} cy={(89 + 36 * Math.sin(a)).toFixed(1)} r="8.500" /> })}
        <circle className="rig-red" cx="60" cy="127" r="10" />
        <path className="f5-gold" d="M54 136h12l4 14H50Z" />
      </g>
    ),
  },
  // There is a piece missing, and it cannot think where it went.
  缺: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g transform="rotate(-12 60 -8)">
        <path className="f5-gold" d="M50-42c-20 8-30 28-22 44 9 19 40 24 66 6l4-12-8 2C68 6 48-4 46-18c-2-10 0-18 4-24Z" />
        <g className="f5-gold-in"><circle cx="37" cy="-14" r="4.500" /><circle cx="49" cy="4" r="3.500" /></g>
        <path className="f5-gold" d="m104-16 10 4-8 8ZM114 4l8 2-5 6Z" />
        <Spark x={84} y={-30} s={0.8} />
      </g>
    ),
  },
  // Fits in the jar, with room for a friend.
  容: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f5-glass" d="M8 36h104c14 10 24 24 24 54 0 34-24 48-76 48s-76-14-76-48c0-30 10-44 24-54Z" />
        <rect className="f5-glass" x="2" y="26" width="116" height="13" rx="6" />
        <L c="c" w={6} d="M-4 70c-6 18-4 32 6 44" /><L c="c" w={4} d="M124 76q6 12 2 24" />
        <g transform="rotate(-12 148 126)"><rect className="f5-wood" x="130" y="120" width="40" height="13" rx="5" /><rect className="f5-wood" x="144" y="113" width="12" height="8" rx="3" /></g>
      </g>
    ),
  },
  // Its own little roof. Nothing gets in here tonight.
  安: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f5-wood" d="M86-12h13v20H86Z" />
        <path className="f5-tile" d="M-24 34C8 30 34 6 46-24h28c12 30 38 54 70 58l-6 10c-26 2-52-8-78-8s-52 10-78 8Z" />
        <path className="rig-red" d="M40-30h40v10H40Z" />
        <L c="c" w={2.4} d="M46-12Q36 16 10 34M60-18v50M74-12q10 28 36 46" />
        <circle className="f5-gold" cx="-18" cy="47" r="5" /><circle className="f5-gold" cx="138" cy="47" r="5" />
      </g>
    ),
  },
  // Waters the seedling, a little at a time, every day.
  顾: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(6 -20) rotate(24)">
            <path className="f5-sky" d="M-18-12h30v28h-30Z" />
            <path className="f5-l f5-lb" fill="none" strokeWidth="5" d="M-18-10c-18 0-18 26 0 22M12 12l22-18" />
            <path className="f5-sky" d="m28-12 14 0-2 14Z" />
          </g>
        </Hold>
        <L c="b" w={2.8} d="M152 82l2 8M159 86l3 8M147 90l1 8" />
        <path className="f5-ember" d="M136 108h34l-5 22h-24Z" />
        <L c="v" w={4} d="M153 108v-10" /><path className="f5-leaf" d="M153 101c-10 2-14-6-14-10 8-2 14 2 14 10ZM153 98c0-9 8-12 14-11 0 8-6 12-14 11Z" />
      </g>
    ),
  },
  // One great knot, tied for good luck and to stay tied.
  结: {
    slot: 'back',
    Back: () => (
      <g>
        <L c="r" w={6} d="M-10 44v30M130 44v30" />
        <path className="f5-gold" d="M-18 70h16l4 40h-24ZM122 70h16l4 40h-24Z" />
        <path className="rig-red" d="M60-34 134 40 60 114-14 40Z" />
        <L c="c" w={3} d="M42-4l60 60M24 14l58 58M78-4 18 56M96 14 38 72" />
        <g className="f5-loop"><circle cx="60" cy="-34" r="11" /><circle cx="-12" cy="40" r="11" /><circle cx="132" cy="40" r="11" /><circle cx="23" cy="3" r="9" /><circle cx="97" cy="3" r="9" /></g>
      </g>
    ),
    Item: () => <g />,
  },
  // Goes wherever the wind decides. So does the hat.
  由: {
    slot: 'head',
    size: 0.86,
    Item: () => (
      <g>
        <path className="f5-sky" d="M30 30c0-20 12-30 30-30s30 10 30 30c-20-6-40-6-60 0Z" />
        <path className="f5-gold" d="M48 2c2 8 2 16 0 24h24c-2-8-2-16 0-24-8-3-16-3-24 0Z" />
        <L c="k" w={3.6} d="M60 1v-17" />
        <path className="rig-red" d="M60-18C44-34 16-32 14-22s28 14 46 4Z" /><path className="f5-leaf" d="M60-18c16-16 44-14 46-4s-28 14-46 4Z" />
        <circle className="f5-gold" cx="60" cy="-18" r="5" />
        <L c="s" w={2.6} d="M8-34q-10 8-8 18M112-34q10 8 8 18" />
      </g>
    ),
  },
  // ---- 76 to 90 ----
  // Loop by loop. No knot here is in a hurry.
  解: {
    slot: 'around',
    Item: () => (
      <g>
        <L c="w" w={8.5} d="M-30 72C-20 112-2 104 12 103c14 0 20 6 36 18s40 28 46 10-24-34-44-20-14 26 4 22 30-32 54-30 26 2 40-30" />
        <L c="k" w={2} d="M-24 92l8-4M26 108l4 8M84 128l8 4M126 98l5 6" />
        <path className="cast-grip" d="M6 96c-2 8 8 14 16 8M114 96c2 8-8 14-16 8" />
      </g>
    ),
  },
  // Ties a wish to the bamboo and then pretends not to have.
  愿: {
    slot: 'hand',
    Item: () => (
      <g>
        <L c="v" w={7} d="M128 134Q138 60 126-22" />
        <L c="c" w={2} d="M130 98h8M134 62h8M131 28h8" />
        <path className="f5-leaf" d="M127-16c-12-14-28-10-32-4 10 8 22 10 32 4ZM128-20c4-16 18-20 28-16-4 10-14 18-28 16ZM134 46c14-10 26-6 28 0-8 8-20 8-28 0ZM133 84c-12-10-24-6-28 0 8 8 20 8 28 0Z" />
        {([[104, -2, 'cast-pink'], [146, 4, 'f5-gold'], [110, 52, 'f5-sky'], [144, 64, 'rig-red']] as const).map(([x, y, c]) => (
          <g key={x}><L c="k" w={1.8} d={`M128 ${y - 10}L${x + 6} ${y}`} /><rect className={c} x={x} y={y} width="13" height="30" rx="2" /><L c="c" w={2} d={`M${x + 6.5} ${y + 7}v16`} /></g>
        ))}
      </g>
    ),
  },
  // A halo it earned on the snail crossing.
  善: {
    slot: 'back',
    Back: () => (
      <g>
        <ellipse className="f5-halo-o" cx="60" cy="-24" rx="34" ry="11" />
        <ellipse className="f5-halo" cx="60" cy="-24" rx="34" ry="11" />
        {[1, -1].map((k) => <path key={k} className="cast-paper" d="M22 60C-2 26-34 22-38 40q10 2 10 10-12 2-10 12 10 0 12 8-8 6-4 12 24 6 62-10Z" transform={`translate(${k < 0 ? 120 : 0} 0) scale(${k} 1)`} />)}
      </g>
    ),
    Item: () => <Spark x={106} y={-30} />,
  },
  // Up and away it goes. Some things just slip.
  失: {
    slot: 'around',
    size: 0.82,
    Item: () => (
      <g>
        <path className="rig-red" d="M126-46c16 0 26 13 26 27 0 16-14 29-26 33-12-4-26-17-26-33 0-14 10-27 26-27Z" />
        <path className="rig-red" d="m126 13-6 10h12Z" />
        <L c="c" w={4} d="M112-24q2-10 11-13" />
        <L c="k" w={2.4} d="M126 23c-14 12 10 16-4 30s6 16-8 28" />
        <L c="s" w={3} d="M96 14l-8 8M100 30l-10 4M154 26l8 8" />
      </g>
    ),
  },
  // Lost the card game, wears the paper.
  输: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="cast-paper" d="M26 24h17l5 68-9-5-9 7ZM76 28h17l2 46-9-5-8 7ZM2 52l16-2 4 46-8-6-9 8ZM106 50l16 4-6 50-7-8-10 6Z" />
        <L c="r" w={3} d="M32 36h6M34 48h6M82 40h6M9 64h6M111 66h5" />
      </g>
    ),
  },
  // Sound asleep under one great golden leaf. Do not wake it.
  死: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <L c="g" w={6} d="M60 138q4 14 20 14" />
        <path className="f5-gold" d="M60 140C42 120 6 126-24 108c4-18 34-24 62-18l22 18 22-18c28-6 58 0 62 18-30 18-66 12-84 32Z" />
        <path className="f5-l f5-lk" fill="none" strokeWidth="1.800" d="M60 136 2 108M60 136 26 100M60 136l-12-32M60 136l12-32M60 136l34-36M60 136l58-28" opacity=".5" />
        <path className="f5-gold" d="M-14 36c-12-8-10-20 0-22l4 12 10-8c4 12-4 20-14 18ZM134 70c12-8 10-20 0-22l-4 12-10-8c-4 12 4 20 14 18Z" />
      </g>
    ),
  },
  // Watching the far bank for a boat.
  望: {
    slot: 'eyes',
    Item: () => (
      <g transform="translate(77 64) rotate(-22)">
        <path className="f5-plum" d="M-2-11h30v22H-2Z" />
        <path className="f5-gold" d="M28-14h24v28H28Z" />
        <path className="f5-plum" d="M52-17h24v34H52Z" />
        <rect className="f5-gold" x="72" y="-20" width="10" height="40" rx="3" />
        <ellipse className="f5-sky" cx="82" cy="0" rx="5" ry="17" />
        <circle className="f5-gold" cx="-2" cy="0" r="13" /><circle className="muc-dark" cx="-2" cy="0" r="7" /><circle className="muc-white" cx="1" cy="-3" r="2.400" />
        <path className="cast-grip" d="M30 30c-4-10 0-20 10-18" />
        <Spark x={98} y={-10} s={0.8} />
      </g>
    ),
  },
  // Heard that quite differently. Was that a duck or a hen?
  误: {
    slot: 'head',
    size: 1.02,
    Item: () => (
      <g>
        <path className="f5-gold" d="M30 52C12 54 0 46-6 30l-22 8c-4-16 0-34 12-42l16 18c0 14 14 24 30 24Z" />
        <ellipse className="f5-gold-in" cx="-19" cy="14" rx="7" ry="23" transform="rotate(-28 -19 14)" />
        <path className="f5-spot" d="M118 112c-4-20 22-22 20-4 14-4 20 2 16 12-4 8-24 12-34 6s-6-10-2-14Z" />
        <path className="f5-ember" d="m118 108-12 2 11 6Z" /><circle className="muc-dark" cx="126" cy="105" r="2.400" />
        <L c="k" w={2.6} d="M104 96l-8-6M112 90l-3-10M140 130v6M130 130v6" />
      </g>
    ),
  },
  // Folded very carefully, with the whole hope inside.
  希: {
    slot: 'hand',
    size: 0.92,
    Item: ({ mood }) => (
      <g>
        <Hold mood={mood}>
          <g transform="translate(20 -18)">
            <path className="f5-crane2" d="M-6 4 0-46 20 2Z" />
            <path className="f5-crane" d="M-20 6 8 26 36 2l22-28-30 22-14-2L-26-24l-14-2 12 8Z" />
            <path className="f5-crane2" d="M-4 6 22-36l8 40-22 22Z" />
          </g>
        </Hold>
        <Spark x={108} y={30} s={0.8} /><Spark x={152} y={46} />
      </g>
    ),
  },
  // Found one with four leaves and has told everybody twice.
  幸: {
    slot: 'head',
    size: 0.84,
    Item: () => (
      <g>
        <L c="v" w={5} d="M58 6q-6-16 4-28" />
        <g transform="translate(64 -24) rotate(10)">
          {[0, 90, 180, 270].map((a) => <path key={a} className="f5-leaf" transform={`rotate(${a})`} d="M0-2C-22-8-24-30-10-30c6 0 9 4 10 8 1-4 4-8 10-8C24-30 22-8 0-2Z" />)}
          <circle className="f5-gold" r="5" />
        </g>
        <Spark x={16} y={-14} /><Spark x={112} y={4} s={0.8} />
      </g>
    ),
  },
  // Hair exactly how it likes it, and no questions taken.
  性: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="rig-red" d="M38 20C16 12 12-4 14-12c14 2 26 8 32 20Z" />
        <path className="f5-ember" d="M42 14C30-6 30-24 36-32c14 10 20 24 20 38Z" />
        <path className="f5-gold" d="M50 8c-2-20 4-38 16-44 6 14 6 30 2 44Z" />
        <path className="f5-leaf" d="M64 10c2-18 14-34 28-36-2 16-8 30-16 40Z" />
        <path className="f5-sky" d="M74 16c10-14 22-22 36-20-6 12-16 22-28 28Z" />
      </g>
    ),
  },
  // One bar left and still says it is fine.
  需: {
    slot: 'back',
    Back: () => (
      <g transform="rotate(16 112 50)">
        <rect className="f5-grey" x="98" y="-22" width="24" height="12" rx="3" />
        <rect className="cast-paper" x="80" y="-12" width="60" height="112" rx="10" />
        <rect className="rig-red" x="88" y="74" width="44" height="18" rx="3" />
        <path className="rig-red" d="M108 4h12l-6 14h9l-18 24 4-18h-8Z" />
      </g>
    ),
    Item: () => (
      <g>
        <L c="k" w={3.6} d="M128 108c14 24-20 30-44 22" />
        <path className="f5-grey" d="M70 122h16v14H70Z" /><L c="k" w={3} d="M70 126h-8M70 132h-8" />
      </g>
    ),
  },
  // Top step.
  赢: {
    slot: 'around',
    size: 0.86,
    Back: () => (
      <g>
        <path className="f5-gold" d="M26 122h68v34H26Z" />
        <path className="f5-grey" d="M-26 134h52v22h-52Z" />
        <path className="f5-ember" d="M94 140h52v16H94Z" />
      </g>
    ),
    Item: () => (
      <g>
        <text className="f5-word f5-word-dark" x="60" y="141">1</text>
        {[[-12, 10, 'f5-ember'], [134, 2, 'f5-sky'], [6, -26, 'f5-gold'], [112, -30, 'f5-plum']].map(([x, y, c]) => <path key={x} className={c as string} d={`M${x} ${y}l12-4 4 11-12 4Z`} />)}
      </g>
    ),
  },
  // That summit is spoken for.
  志: {
    slot: 'around',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f5-sage" d="M80 138 128 40l34 98Z" />
        <path className="cast-paper" d="m128 40-14 29 9-5 7 9 6-9 8 5Z" />
        <L c="w" w={5} d="M128 40V-2" />
        <path className="rig-red" d="M128-4h34l-9 11 9 11h-34Z" />
        <path className="rig-gold" d="m128-36 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z" />
      </g>
    ),
  },
  // Who did it? Me. All by myself.
  自: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f5-gold" d="M10-56h100q8 0 8 8v30q0 8-8 8H74L60 6 46-10H10q-8 0-8-8v-30q0-8 8-8Z" />
        <text className="f5-word f5-word-dark" x="60" y="-32">TUI!</text>
        <Spark x={128} y={-40} />
      </g>
    ),
  },
}
