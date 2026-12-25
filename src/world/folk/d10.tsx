// Realm 10, Vũ Trụ: what each of the ninety wears, carries or sits in. Box 120 x 130 as in soul/rig.tsx.
// Numbers, pronouns, question words and particles: every thing has to act its word out, none of them wears a digit.
import { Grip } from '../../mascot/cast/look/kit'
import { BODY } from '../../mascot/shape'
import type { SoulMood } from '../../mascot/soul/rig'
import type { FolkLook } from '../types'
import './d10.css'

const spark = (x: number, y: number, r: number) => `M${x} ${y - r}q${r * 0.2} ${r * 0.8} ${r} ${r}q${-r * 0.8} ${r * 0.2} ${-r} ${r}q${-r * 0.2} ${-r * 0.8} ${-r} ${-r}q${r * 0.8} ${-r * 0.2} ${r} ${-r}Z`
const dot = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`
/** The right arm curled round a handle that stands at (108, 101). */
const HOLD = 'M97 98q9-3 18 5'
/** The tentacle round a held thing; when the face has taken that arm elsewhere, one more arm reaches for it. */
const Hold = ({ free, d = HOLD }: { free: boolean; d?: string }) => <Grip d={free ? d : `M86 86q4 16 20 14${d}`} />
/** The same for a thing held up high, by whoever's right arm is not up. */
const High = ({ mood, d }: { mood: SoulMood; d: string }) => <Grip d={mood === 'cheer' || mood === 'wave' ? d : `M90 84c13-2 20-12 21-28${d}`} />

/** A very small squid, feet at (x, y). */
const Mini = ({ x, y, s = 0.3 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x - 60 * s} ${y - 120 * s}) scale(${s})`}>
    <path className="cast-ink" d={BODY} />
    <path d="M38 98l-10 20M52 102l-3 21M68 102l3 21M82 98l10 20" fill="none" stroke="var(--muc-ink)" strokeWidth="10" strokeLinecap="round" />
    <path className="f10-white" d={dot(44, 66, 13) + dot(76, 66, 13)} />
    <path className="f10-dot" d={dot(46, 68, 7) + dot(74, 68, 7)} />
  </g>
)

export const DRAW: Readonly<Record<string, FolkLook>> = {
  // Very: a bow, and then three times that bow.
  很: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f10-coral" d="M52 18 34 44l13-2 5 10 14-30ZM68 18l18 26-13-2-5 10-14-30Z" />
        <path className="f10-coral" d="M58 8C38-20 4-42-18-30c-14 9-14 44 0 53 20 9 54-1 76-9ZM62 8c20-28 54-50 76-38 14 9 14 44 0 53-20 9-54-1-76-9Z" />
        <path className="f10-white" d={dot(-10, -14, 5) + dot(10, 6, 4) + dot(16, -18, 4) + dot(130, -14, 5) + dot(110, 6, 4) + dot(104, -18, 4)} />
        <rect className="f10-coral" x="47" y="-6" width="26" height="28" rx="10" />
      </g>
    ),
  },
  // Eight legs: one spider who likes the view.
  八: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f10-l" d="M60-22v-20" />
        <path className="f10-lc" d="M50-6 24-30 4-8M48 1 18-14-10 12M50 8 20 8 4 36M54 13 36 24 34 42M70-6l26-24 20 22M72 1l30-15 28 26M70 8l30 0 16 28M66 13l18 11 2 18" />
        <ellipse className="f10-coral" cx="60" cy="-8" rx="17" ry="15" />
        <path className="f10-coral" d={dot(60, 10, 11)} />
        <path className="f10-white" d={dot(55.5, 9, 4.2) + dot(64.5, 9, 4.2)} />
        <path className="f10-dot" d={dot(56, 10, 2.2) + dot(64, 10, 2.2)} />
      </g>
    ),
  },
  // “Nước nhé?”: a tall glass, a straw, a paper umbrella.
  吧: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="f10-lt" d="m104 80-10-38-12-2" />
        <path className="cast-glass" d="M90 62h38l-5 46q-14 6-28 0Z" />
        <path className="f10-mustard" d="M93 74q8-5 16 0t16 0l-3.500 31q-12.500 5-25 0Z" />
        <path className="f10-l" d="m117 76 8-36" />
        <path className="f10-coral" d="M104 40q22-32 44 8-11-6-15 0-7-7-15-4-6-7-14-4Z" />
        <circle className="f10-mint" cx="92" cy="63" r="9" />
        <Hold free={free} d="M92 96q14 8 32 0" />
      </g>
    ),
  },
  // A hundredth birthday.
  百: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f10-lt" d="M25 8v-24M35 6v-30M45 4v-26M55 4v-33M65 4v-28M75 4v-33M85 6v-26M95 8v-28" />
        <path className="f10-mustard" d={[[25, -16], [35, -24], [45, -22], [55, -29], [65, -24], [75, -29], [85, -20], [95, -20]].map(([x, y]) => `M${x} ${y - 14}q9 11 0 14-9-3 0-14Z`).join('')} />
        <path className="f10-pink" d="M18 6q42-12 84 0v20q-42 12-84 0Z" />
        <path className="cast-paper" d="M18 6q42-12 84 0v7q-4 8-10 1-4 9-11 2-5 10-12 3-6 9-13 1-6 8-12 0-7 8-12-1-6 4-14-3Z" />
      </g>
    ),
  },
  // Half an umbrella: the left fin stays dry, the rest is on its own.
  半: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="muc-brush-stick" d="M108 104V-14" />
        <path className="f10-teal" d="M108-12C58-12 6 6-2 46q13-12 27 0 13-12 28 0 13-12 27 0 14-12 28 0Z" />
        <path className="f10-mustard" d="M108-12C76-10 56 10 53 46q13-12 27 0C78 14 90-6 108-12Z" />
        <path className="f10-lw" d="M108-4v10m0 9v10m0 9v10" />
        <path className="f10-sky" d="M128 8c5 8 8 12 8 15a8 8 0 0 1-16 0c0-3 3-7 8-15ZM140 48c5 8 8 12 8 15a8 8 0 0 1-16 0c0-3 3-7 8-15Z" />
        <Hold free={free} />
      </g>
    ),
  },
  // I: a portrait of me, by me, round me.
  我: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f10-l" d="M14-14 60-36l46 22" />
        <circle className="f10-coral" cx="60" cy="-36" r="6" />
        <path className="f10-mustard" fillRule="evenodd" d="M-6-16h132q8 0 8 8v134q0 8-8 8H-6q-8 0-8-8V-8q0-8 8-8ZM0 0v118h120V0Z" />
        <path className="f10-coral" d={dot(-7, -8, 7) + dot(127, -8, 7) + dot(-7, 126, 7) + dot(127, 126, 7)} />
        <path className="f10-lw" d="M36-8h48M36 126h48M-7 38v44M127 38v44" />
      </g>
    ),
  },
  // Five fingers, held out for a high five.
  五: {
    slot: 'hand',
    Item: () => (
      <g>
        <path className="f10-mustard" d="M98 92c-4-10-4-18-2-24l-12-17c-4-7 5-13 11-7l9 10-1-31c0-9 13-9 14 0l3 24 7-27c3-9 15-5 13 3l-6 29 11-18c5-8 15-1 11 6l-11 22 9-6c8-4 13 6 6 11l-19 17c-3 9-9 17-18 18-10 1-18-2-23-10Z" />
        <path className="f10-coral" d="M97 92q13 11 31 2l5 12q-18 12-35 1Z" />
        <path className="f10-lm" d="m86 24-7-8M148 36l8-6M112-4v-9" />
      </g>
    ),
  },
  // Once, twice, ninety-nine times: a skipping rope.
  次: {
    slot: 'around',
    size: 0.85,
    Item: () => (
      <g>
        <path className="f10-lc" d="M9 55C-28 104-12 143 60 143s88-39 51-88" />
        <path className="f10-mustard" d="m2 40 13-4 6 22-13 4ZM118 40l-13-4-6 22 13 4Z" />
        <path className="f10-l" d="M-14 118q6 14 20 22M134 118q-6 14-20 22" />
      </g>
    ),
  },
  // A flag with its own face, stuck in the cake: mine.
  的: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="muc-brush-stick" style={{ strokeWidth: 4 }} d="M126 80V14" />
        <path className="f10-mustard" d="M126 14h46l-10 20 10 20h-46Z" />
        <Mini x={144} y={52} s={0.3} />
        <path className="f10-pink" d="M96 100q-6-22 16-22 4-10 16-10t16 10q22 0 16 22Z" />
        <path className="f10-wood" d="M98 100h60l-8 30h-44Z" />
        <path className="f10-l" style={{ stroke: '#86562a', strokeWidth: 2 }} d="M112 102v26M128 102v26M144 102v26" />
        <Hold free={free} d="M94 108q8 10 22 6" />
      </g>
    ),
  },
  // A die for a hat: the side facing you says six.
  六: {
    slot: 'head',
    Item: () => (
      <g transform="rotate(-9 60 10)">
        <path className="f10-mint" d="m34-24 14-12h50l-12 12Z" />
        <path className="f10-teal" d="m86-24 12-12v46L86 24Z" />
        <rect className="cast-paper" x="32" y="-24" width="54" height="50" rx="7" />
        <path className="f10-coral" d={[-12, 1, 14].map((y) => dot(46, y, 5.2) + dot(72, y, 5.2)).join('')} />
      </g>
    ),
  },
  // Ordinal: it has a place, and the place is the middle step.
  第: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f10-teal" d="M-18 124h48v26h-48Z" />
        <path className="f10-coral" d="M90 134h48v16H90Z" />
        <path className="f10-mustard" d="M28 112q32-8 64 0v38H28Z" />
        <path className="f10-lw" d="M51 142q-9-7-8-19M69 142q9-7 8-19M44 130l-6-4M76 130l6-4M46 138l-8-1M74 138l8-1" />
        <path className="f10-white" d={spark(60, 128, 9)} />
      </g>
    ),
  },
  // Hours and dots: a twin-bell alarm going off on its head.
  点: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f10-l" d="m42 24-10 9M78 24l10 9M60-28v-10M52-38h16" />
        <path className="f10-teal" d="M24-10q-6-24 22-26ZM96-10q6-24-22-26Z" />
        <circle className="f10-coral" cx="60" cy="0" r="30" />
        <circle className="cast-paper" cx="60" cy="0" r="21" />
        <path className="f10-lk" d="M60-15V0l12 7" />
        <path className="f10-dot" d={dot(60, 14, 2) + dot(45, 0, 2) + dot(75, 0, 2)} />
        <path className="f10-lm" d="m12-26-10-6M14-10H1M108-26l10-6M106-10h13" />
      </g>
    ),
  },
  // Right in the middle of doing it: the plate must not stop.
  着: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="muc-brush-stick" d="M108 108 120 26" />
        <ellipse className="f10-teal" cx="121" cy="22" rx="36" ry="10" />
        <ellipse className="f10-mint" cx="121" cy="19" rx="22" ry="5" />
        <path className="f10-lm" d="M82 6q14-14 40-14M160 36q-12 13-34 12M148 0q10 4 12 12" />
        <Hold free={free} />
      </g>
    ),
  },
  // Got it!
  得: {
    slot: 'hand',
    size: 0.96,
    Item: ({ free }) => (
      <g>
        <path className="muc-brush-stick" d="M106 108 122 42" />
        <path className="cast-paper" d="M97 24q0 54 26 52 28-2 28-52Z" />
        <path className="f10-l" d="M107 30q4 30 18 44M141 30q-4 30-18 44M101 46q23 14 47 0M108 62q16 8 30 0" />
        <path className="f10-mustard" d="M112 48q14-14 26-2l10-8v22l-10-7q-12 11-26-5Z" />
        <path className="f10-dot" d={dot(119, 47, 2.4)} />
        <ellipse className="f10-lm" cx="124" cy="24" rx="28" ry="9" />
        <path className="rig-gold cast-sparks" d={spark(90, 6, 8) + spark(148, 4, 6)} />
        <Hold free={free} />
      </g>
    ),
  },
  // All of it, all together, all in one sack.
  都: {
    slot: 'back',
    size: 1.05,
    Back: () => (
      <g>
        <path className="muc-brush-stick" d="M14 48-16 0M112 40l18-44" />
        <ellipse className="f10-coral" cx="-18" cy="-4" rx="9" ry="14" transform="rotate(-32 -18 -4)" />
        <path className="f10-teal" d="M118-6q4-24 26-16l-4 9q-10-4-12 10Z" />
        <path className="f10-mint" d="m136 44 22-12-4 16 8 14-24-2Z" />
        <path className="cast-board" d="M46 20C24 30-22 50-20 98c2 36 38 42 80 42s78-6 80-42c2-48-44-68-66-78l10-26q-12 8-24 0-12 8-24 0Z" />
        <path className="f10-pink" d="M-14 68h-18v20l14 10 10-10-6-6Z" />
        <path className="f10-lc" d="M42 18q18 8 36 0" />
        <path className="f10-l" d="M-6 100q6 18 22 24M126 100q-6 18-22 24" />
      </g>
    ),
    Item: () => <path className="f10-lc" d="M26 80q10 24 34 22 24 2 34-22" />,
  },
  // Many: and another one on top, and another.
  多: {
    slot: 'head',
    Item: () => (
      <g>
        {([[60, 12, 'f10-pink'], [52, -4, 'f10-mint'], [66, -20, 'f10-coral'], [57, -36, 'f10-plum']] as const).map(([x, y, icing]) => (
          <g key={y}>
            <ellipse className="f10-mustard" cx={x} cy={y} rx="29" ry="11" />
            <path className={icing} d={`M${x - 26} ${y - 2}c0-15 52-15 52 0q-5 7-11 2-6 8-13 1-7 8-13 1-9 4-15-4Z`} />
            <ellipse className="f10-dot" cx={x} cy={y - 4} rx="7" ry="3" />
          </g>
        ))}
      </g>
    ),
  },
  // Two, joined at the stalk.
  二: {
    slot: 'head',
    size: 0.85,
    Item: () => (
      <g>
        <path className="f10-lt" d="M26 2q10-26 34-36 24 10 34 36" />
        <path className="f10-mint" d="M60-34q20-18 36-4-16 16-36 4Z" />
        <path className="f10-coral" d={dot(25, 14, 18) + dot(95, 14, 18)} />
        <path className="f10-white" d={dot(18, 7, 4.5) + dot(88, 7, 4.5)} />
        <circle className="f10-wood" cx="60" cy="-34" r="4" />
      </g>
    ),
  },
  // Over it. More or less.
  过: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="muc-brush-stick" d="M-10 146v-40M130 146v-40M-22 148h24M118 148h24" />
        <path className="cast-paper" d="M-18 108h156v15H-18Z" />
        <path className="f10-coral" d="M-2 108h18l-10 15H-12ZM34 108h18l-10 15H24ZM70 108h18l-10 15H60ZM106 108h18l-10 15H96Z" />
        <path className="f10-l" d="M-16 80q8-18 22-24M136 80q-8-18-22-24" />
      </g>
    ),
  },
  // The bowl is empty and there is still room.
  还: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="muc-brush-stick" style={{ strokeWidth: 5 }} d="M134 68l22-42M122 68l20-44" />
        <path className="f10-teal" d="M90 72h72q-2 42-36 42T90 72Z" />
        <ellipse className="cast-paper" cx="126" cy="72" rx="36" ry="10" />
        <path className="f10-lw" d="M100 90q26 14 52 0" />
        <path className="f10-mustard" d="M116 112h20l4 10h-28Z" />
        <path className="f10-l" style={{ stroke: '#eab446' }} d="M96 52l-6-10M112 46v-12" />
        <Hold free={free} d="M92 96q12 10 28 6" />
      </g>
    ),
  },
  // How many, do you think?
  几: {
    slot: 'hand',
    size: 0.9,
    Item: ({ free }) => (
      <g>
        <path className="cast-glass" d="M96 58h32q10 4 10 16v28q0 10-10 10H96q-10 0-10-10V74q0-12 10-16Z" />
        <path className="f10-coral" d={dot(98, 102, 7) + dot(126, 86, 7) + dot(112, 73, 7)} />
        <path className="f10-mustard" d={dot(113, 101, 7) + dot(99, 84, 7)} />
        <path className="f10-teal" d={dot(128, 102, 7) + dot(113, 86, 7)} />
        <path className="f10-wood" d="M94 46h36v13H94Z" />
        <Hold free={free} d="M84 92q14 14 34 8" />
      </g>
    ),
  },
  // Nine tails. Count them: four, four, and the tall one.
  九: {
    slot: 'back',
    size: 0.92,
    Back: () => (
      <g>
        {[-207, 27, -182, 2, -157, -23, -132, -48, -90].map((a, i) => (
          <g key={a} transform={`translate(60 88) rotate(${a})`}>
            <path className={i % 4 < 2 ? 'f10-coral' : 'f10-mustard'} d={a === -90 ? 'M0-8C40-20 90-18 112 0 90 18 40 20 0 8Z' : 'M0-4C24-17 62-17 86 0 62 17 24 17 0 4Z'} />
            <path className="cast-paper" d={a === -90 ? 'M90-12q16 4 22 12-6 8-22 12 8-12 0-24Z' : 'M66-10q14 3 20 10-6 7-20 10 7-10 0-20Z'} />
          </g>
        ))}
      </g>
    ),
    Skin: () => <path d="M34 34 22-10 56 14ZM86 34 98-10 64 14Z" />,
    Item: () => <path className="f10-coral" d="m34 22-6-22 16 14ZM86 22l6-22-16 14Z" />,
  },
  // Then, at once: one touch and there they go.
  就: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g transform="translate(60 142) scale(1.12 1.22) translate(-60 -142)">
        {([[-18, 78], [-3, 58], [14, 36], [32, 15]] as const).map(([x, a]) => (
          <g key={x} transform={`rotate(${a} ${x + 11} 142)`}>
            <rect className="cast-paper" x={x} y="108" width="11" height="34" rx="3" />
            <path className="f10-plum" d={dot(x + 5.5, 117, 2.4) + dot(x + 5.5, 133, 2.4)} />
          </g>
        ))}
        {[82, 104, 126].map((x) => (
          <g key={x}>
            <rect className="cast-paper" x={x} y="108" width="11" height="34" rx="3" />
            <path className="f10-coral" d={dot(x + 5.5, 117, 2.4) + dot(x + 5.5, 133, 2.4)} />
          </g>
        ))}
        <path className="f10-lm" d="M-16 96q12-4 20 6M10 92q10 0 14 10" />
      </g>
    ),
  },
  // Done. Stamped. Next.
  了: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="f10-wood" d="M102 74c8-6 8-14 4-20a14 14 0 1 1 24 0c-4 6-4 14 4 20Z" />
        <path className="f10-wood" d="M94 74h48v18H94Z" />
        <path className="f10-coral" d="M97 92h42v9H97Z" />
        <g transform="rotate(-16 0 36)">
          <circle className="cast-paper" cx="0" cy="36" r="25" />
          <circle className="f10-lc" cx="0" cy="36" r="20" />
          <text className="f10-sign" x="0" y="35" style={{ fill: '#c2402f' }}>xong</text>
        </g>
        <Hold free={free} d="M95 92q14 12 40 6" />
      </g>
    ),
  },
  // Two of them, one on each side, and they had better match.
  两: {
    slot: 'back',
    size: 1.05,
    Back: () => (
      <g>
        <path className="muc-brush-stick" d="M-18 66Q60 44 138 66" />
        <path className="f10-l" d="M-18 66-30 90M-18 66-6 90M138 66l-12 24M138 66l12 24" />
        <path className="f10-wood" d="M-34 90h32l-5 34h-22ZM122 90h32l-5 34h-22Z" />
        <ellipse className="f10-sky" cx="-18" cy="90" rx="16" ry="5" />
        <ellipse className="f10-sky" cx="138" cy="90" rx="16" ry="5" />
        <path className="f10-lw" d="M-30 108h24M126 108h24" />
      </g>
    ),
    Item: () => <path className="f10-lc" d="M22 66q8-7 14-6M98 66q-8-7-14-6" />,
  },
  // A party balloon in the shape of nought.
  零: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="f10-l" d="M110 100q22-12 16-30t6-18" />
        <path className="f10-mustard" fillRule="evenodd" d="M134-34c20 0 32 20 32 44s-12 44-32 44-32-20-32-44 12-44 32-44ZM134-12c-7 0-11 10-11 22s4 22 11 22 11-10 11-22-4-22-11-22Z" />
        <path className="f10-lw" d="M112 0q2-18 14-24" />
        <path className="f10-mustard" d="m134 34-6 10h12Z" />
        <Hold free={free} />
      </g>
    ),
  },
  // Hooks the end of any sentence and up it goes, a question.
  吗: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="muc-brush-stick" d="M108 112V74" />
        <path d="M95 8c0-18 16-26 28-24s21 17 11 30-23 13-24 34" fill="none" stroke="#b4473a" strokeWidth="14" strokeLinecap="round" />
        <path d="M95 8c0-18 16-26 28-24s21 17 11 30-23 13-24 34" fill="none" stroke="#f07a62" strokeWidth="9" strokeLinecap="round" />
        <circle className="f10-coral" cx="108" cy="68" r="8" />
        <Hold free={free} />
      </g>
    ),
  },
  // An ear trumpet, and still: what?
  么: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="muc-brush-stick" d="M108 106 118 62" />
        <path className="f10-mustard" d="M96 62q26-4 48-32l20 56q-36-16-68-12Z" />
        <ellipse className="f10-wood" cx="154" cy="58" rx="11" ry="30" transform="rotate(-18 154 58)" />
        <path className="f10-lt" d="M172 42q8 12 2 24" />
        <path className="f10-white" d="M20-34h56q10 0 10 11v18q0 11-10 11H62L54 22 46 6H20q-10 0-10-11v-18q0-11 10-11Z" />
        <text className="f10-sign" x="48" y="-13">Hả?</text>
        <Hold free={free} />
      </g>
    ),
  },
  // Which way? All of them, apparently.
  哪: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="muc-brush-stick" d="M60 20v-56" />
        <path className="f10-coral" d="M62-36h38l14 10-14 10H62Z" />
        <path className="f10-teal" d="M58-18H18L4-7l14 11h40Z" />
        <path className="f10-mustard" d="M62 2h30l14 9-14 9H62Z" />
        <path className="f10-lw" d="M72-26h22M24-7h24M72 11h16" />
        <circle className="f10-wood" cx="60" cy="-38" r="5" />
      </g>
    ),
  },
  // Over there! No, further.
  那: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="f10-l" d="M6 92q6 34 54 34t54-34" />
        <path className="f10-plum" d="M50 56h20v13H50Z" />
        {[false, true].map((right) => (
          <g key={String(right)} transform={right ? 'translate(120 0) scale(-1 1)' : undefined}>
            <path className="f10-plum" d="M34 52q14-6 22 8L34 101q-30 6-38-24Z" />
            <path className="f10-mustard" d="m21 63 24 17-7 10-27-13Z" />
            <ellipse className="f10-plum" cx="14" cy="89" rx="23" ry="17" transform="rotate(32 14 89)" />
            <ellipse className="f10-sky" cx="14" cy="89" rx="16" ry="11" transform="rotate(32 14 89)" />
            <path className="cast-shine" d="M5 85q4-6 12-4" style={{ strokeWidth: 3.5 }} />
          </g>
        ))}
        <path className="rig-gold cast-sparks" d={spark(134, 62, 8)} />
      </g>
    ),
  },
  // The microphone turned round: and you?
  呢: {
    slot: 'hand',
    size: 0.95,
    Item: ({ free }) => (
      <g>
        <path className="f10-l" d="M108 108q6 24-20 30t-52-2" />
        <path className="f10-plum" d="M100 104 122 92l8 11-22 14Z" />
        <circle className="cast-silver" cx="140" cy="88" r="21" />
        <path className="f10-lk" style={{ strokeWidth: 1.8 }} d="M124 76l32 24M132 70l27 20M121 90l26 18M126 98l28-30" />
        <path className="f10-white" d="M112-8h46q10 0 10 11v22q0 11-10 11h-14l-6 18-10-18h-16q-10 0-10-11V3q0-11 10-11Z" />
        <text className="f10-sign" x="135" y="15">Bạn?</text>
        <Hold free={free} />
      </g>
    ),
  },
  // Tea, offered with both hands, bowing a little too low.
  您: {
    slot: 'hand',
    Item: () => (
      <g>
        <path className="rig-steam" d="M14 80c-4-6 4-8 0-15M26 80c-4-6 4-8 0-15" />
        <path className="cast-paper" d="M6 84h28q0 20-14 20T6 84Z" />
        <path className="f10-coral" d="M82 84q0-18 20-18t20 18q0 20-20 20T82 84Z" />
        <path className="f10-l" d="M121 78q12 0 8 14l-9 3" />
        <path className="f10-coral" d="m84 80-16-14 8-4 14 12ZM92 66h20v-5H92Z" />
        <path className="f10-mustard" d={dot(102, 57, 5)} />
        <path className="f10-wood" d="M-8 104h136l-8 11H0Z" />
        <path className="rig-heart" d="M60 92c-9-7-11-11-8-15 3-3 7-2 8 2 1-4 5-5 8-2 3 4 1 8-8 15Z" />
        <Grip d="M30 96q-12 14 2 18M90 96q12 14-2 18" />
      </g>
    ),
  },
  // A white glove with one finger pointed straight out of the screen: you.
  你: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="cast-paper" d="M112 62h26q22 4 22 28v10q-2 22-24 22h-20q-20-2-22-22V86q2-22 18-24Z" />
        <path className="cast-paper" d="M128 90h26a8 8 0 0 1 0 16h-26ZM126 106h24a8 8 0 0 1 0 16h-24Z" />
        <circle className="cast-paper" cx="116" cy="84" r="23" />
        <path className="f10-pink" d="M105 80q0-13 11-13t11 13q0 11-11 11t-11-11Z" />
        <path className="f10-lc" d="M116 48V32M142 54l10-13M166 74l14-5M92 56 80 44" />
        <Hold free={free} d="M94 104q8 10 22 8" />
      </g>
    ),
  },
  // Seven spots: three, three, and one for the forehead.
  七: {
    slot: 'back',
    size: 0.82,
    Back: () => (
      <g>
        <path className="f10-coral" d="M58 38C24 18-22 44-20 84c2 34 34 48 78 26ZM62 38c34-20 80 6 78 46-2 34-34 48-78 26Z" />
        <path className="f10-dot" d={dot(9, 52, 10) + dot(-3, 87, 10) + dot(21, 108, 9) + dot(111, 52, 10) + dot(123, 87, 10) + dot(99, 108, 9)} />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f10-lk" d="M46 14Q40-10 24-16M74 14Q80-10 96-16" />
        <path className="f10-coral" d={dot(22, -17, 7) + dot(98, -17, 7)} />
        <path className="f10-coral" d={dot(60, 34, 10)} />
        <path className="f10-white" d={dot(57, 30, 3)} />
      </g>
    ),
  },
  // A pinch: thumb and finger with next to nothing between them.
  少: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <g transform="translate(16 -6)">
        <path className="cast-paper" d="M174 84C173 56 138 44 108 66q-11 9-1 14 4 2 9-2c14-10 29-5 29 8s-16 14-29 7q-10-4-11 5 0 5 6 10c20 16 48 14 60 2q10-10 10-26Z" />
        <path className="f10-l" style={{ strokeWidth: 2.4 }} d="M150 62q16 4 18 22M148 74q10 2 12 14M126 100q12 4 22-2" />
        <circle className="f10-mint" cx="109" cy="86" r="4.500" />
        <path className="f10-lc" d="M104 54l-4-12M116 50l4-12" />
        </g>
        <Hold free={free} d="M94 108q18 14 46 2" />
      </g>
    ),
  },
  // One arm in the mystery box. What is it?
  什: {
    slot: 'around',
    Skin: () => <path className="muc-limb" d="M90 88q24-4 30 16" fill="none" stroke="var(--muc-ink)" strokeWidth="11" strokeLinecap="round" />,
    Item: () => (
      <g>
        <path className="f10-plum" d="M92 92h66v48H92Z" />
        <path className="f10-mustard" d="M92 92l12-14h66l-12 14Z" />
        <path className="f10-plum" d="M158 92l12-14v48l-12 14Z" />
        <ellipse className="f10-dot" cx="120" cy="106" rx="14" ry="10" />
        <path className="muc-limb" d="M108 94q8 6 12 12" fill="none" stroke="var(--muc-ink)" strokeWidth="10" strokeLinecap="round" />
        <path className="f10-lw" style={{ strokeWidth: 5 }} d="M137 112q0-9 8-9t8 7q0 5-5 7-3 2-3 6" />
        <path className="f10-white" d={dot(145, 132, 3.4)} />
      </g>
    ),
  },
  // Ten pins, set up four, three, two, one.
  十: {
    slot: 'around',
    Item: () => (
      <g>
        {([[0, 4], [1, 3], [2, 2], [3, 1]] as const).flatMap(([row, n]) => Array.from({ length: n }, (_, i) => {
          const x = 132 - (n - 1) * 9 + i * 18
          const y = 90 + row * 18
          return (
            <g key={`${row}${i}`} transform={`translate(${x} ${y})`}>
              <path className="cast-paper" d="M0-34c5 0 7 4 5 9-1 4 0 6 3 10 4 7 3 19-2 23H-6c-5-4-6-16-2-23 3-4 4-6 3-10-2-5 0-9 5-9Z" />
              <path className="f10-lc" style={{ strokeWidth: 3.5 }} d="M-4-19h8" />
            </g>
          )
        }))}
      </g>
    ),
  },
  // Yes. Correct. That is so.
  是: {
    slot: 'head',
    Item: () => (
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="m34-6 20 20 50-48" stroke="#1f6764" strokeWidth="23" />
        <path d="m34-6 20 20 50-48" stroke="#43b59a" strokeWidth="17" />
        <path d="m38-8 16 15 40-38" stroke="#a6e0c6" strokeWidth="4" />
      </g>
    ),
  },
  // Blindfolded: who goes there?
  谁: {
    slot: 'eyes',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f10-coral" d="M102 62c16-14 30-6 48-16l-2 18c-16 8-28-4-42 8ZM102 70c14 6 22 20 40 22l-12 12c-16-4-18-20-32-24Z" />
        <path className="f10-coral" d="M20 56q40-10 80 0 6 10 0 20-16 6-28-1-12-8-24 0-12 7-28 1-6-10 0-20Z" />
        <circle className="f10-coral" cx="102" cy="68" r="9" />
        <path className="f10-lw" d="m32 62 6 8m0-8-6 8M82 62l6 8m0-8-6 8" />
      </g>
    ),
  },
  // Four leaves, which is luck.
  四: {
    slot: 'head',
    size: 0.88,
    Item: () => (
      <g>
        <path className="f10-lt" style={{ strokeWidth: 6 }} d="M60 16q-8-18 0-36" />
        <g transform="translate(60 -26)">
          {[45, 135, 225, 315].map((a) => <path key={a} className="f10-mint" style={{ strokeWidth: 3.5 }} transform={`rotate(${a})`} d="M0-5C-9-14-19-22-19-33c0-11 15-13 19-3 4-10 19-8 19 3 0 11-10 19-19 28Z" />)}
          <circle className="f10-mustard" r="6" />
        </g>
      </g>
    ),
  },
  // He: the one in the cap, who has just left.
  他: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f10-teal" d="M14 34C6 4 30-18 60-16c32 0 56 14 52 38q-24-12-52-10T14 34Z" />
        <path className="f10-plum" d="M96 14q28-2 44 14-6 10-30 6-12-6-14-20Z" />
        <path className="f10-lw" d="M26 14q14-22 40-22M62-14q18 8 22 24" />
        <circle className="f10-mustard" cx="62" cy="-17" r="6" />
      </g>
    ),
  },
  // She: the bun, the pin, the little bell at the end of it.
  她: {
    slot: 'head',
    Skin: () => <path d={dot(60, -2, 23)} />,
    Item: () => (
      <g>
        <path className="f10-lm" d="m14-24 92 36" />
        <path className="f10-coral" d={[0, 72, 144, 216, 288].map((a) => dot(14 + Math.cos(a * 0.01745) * 11, -24 + Math.sin(a * 0.01745) * 11, 8)).join('')} />
        <circle className="f10-mustard" cx="14" cy="-24" r="6" />
        <path className="f10-l" d="M106 12q10 12 8 28" />
        <path className="f10-mint" d={dot(112, 23, 4.5)} />
        <path className="f10-mustard" d="M106 40q8-10 16 0l3 12h-22Z" />
        <path className="f10-lc" d="M42 16q18 8 36 0" />
      </g>
    ),
  },
  // Too much scarf. Much too much.
  太: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="f10-coral" d="M22 112C0 110-4 90-26 92l-6-22c28-8 34 16 58 20Z" />
        <path className="f10-lw" style={{ strokeWidth: 6 }} d="m-16 74 4 19M2 82l-2 20" />
        <path className="f10-l" d="m-31 72-10-4M-29 82l-11 1M-26 91l-9 6" />
        <path className="f10-coral" d="M24 74q36 14 72 0 14 6 8 14-44 20-88 0-6-8 8-14Z" />
        <path className="f10-mustard" d="M14 86q46 22 92 0 14 8 8 17-54 24-108 0-6-9 8-17Z" />
        <path className="f10-coral" d="M10 101q50 22 100 0 12 9 4 18-54 24-108 0-8-9 4-18Z" />
        <path className="f10-mustard" d="M20 117q40 16 80 0 12 8 0 16-40 16-80 0-12-8 0-16Z" />
      </g>
    ),
  },
  // A scoop of a few marbles.
  些: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <circle className="f10-coral" cx="108" cy="88" r="15" />
        <circle className="f10-mustard" cx="141" cy="89" r="15" />
        <circle className="f10-mint" cx="125" cy="66" r="15" />
        <path className="f10-white" d={dot(103, 83, 4) + dot(136, 84, 4) + dot(120, 61, 4)} />
        <path className="f10-wood" d="M84 96q40 14 82 0-8 30-41 30T84 96Z" />
        <Hold free={free} d="M90 104q12 14 32 8" />
      </g>
    ),
  },
  // Wants it so much. It stays exactly one step ahead.
  要: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="muc-brush-stick" d="M46 20 134-26" />
        <path className="f10-lc" style={{ strokeWidth: 5 }} d="M36 26q14-8 26-12" />
        <path className="f10-l" style={{ strokeWidth: 2 }} d="M134-26v24" />
        <path className="f10-mint" d="M134 8c-18-4-18-16-8-18 0 6 6 8 8 10 0-12 16-14 14-4q-2 8-14 12Z" />
        <path className="f10-coral" d="M121 8q14-8 27 2-4 30-18 50-6 2-7-4-6-28-2-48Z" />
        <path className="f10-lw" d="m126 20 8 3M142 30l-8 2M126 40l6 2" />
      </g>
    ),
  },
  // Me too. Whatever it was.
  也: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="cast-paper" d="M24-36h72q18 0 18 18v4q0 18-18 18H62L44 18l2-14H24Q6 4 6-14v-4q0-18 18-18Z" />
        <text className="f10-sign" x="60" y="-15" style={{ fontSize: 32, fill: '#c2402f' }}>+1</text>
      </g>
    ),
  },
  // Again, see you again: the handkerchief does not stop.
  再: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <g className="cast-plume" style={{ transformOrigin: '111px 55px' }}>
          <path className="cast-paper" d="M108 58q-4-30 6-48 14 10 24 2t22 0q-10 14-4 26t-6 24q-12-10-22-4t-20 0Z" />
          <path className="f10-lc" d="M118 22q10 5 18 1t16-2M116 36q10 5 18 1t15-1M117 50q9 3 16 0t12 0" style={{ strokeWidth: 3.5 }} />
        </g>
        <path className="f10-l" d="M150 62q14-12 14-30M84 8q6-14 20-18" />
        <High mood={mood} d="M102 50q9-2 14 10" />
      </g>
    ),
  },
  // At home, wherever that is.
  在: {
    slot: 'back',
    size: 0.95,
    Back: () => (
      <g>
        <path className="f10-wood" d="M104 10V-18h18v36Z" />
        <circle className="f10-teal" cx="92" cy="62" r="56" />
        <path className="f10-l" style={{ stroke: '#a6e0c6', strokeWidth: 7 }} d="M92 62c-8 2-12-10-2-14 14-6 26 10 20 24-10 20-42 18-50-4-10-28 16-54 46-48 26 6 40 34 30 60" />
        <path className="f10-coral" d="m80-20 24-14 26 16v6H80Z" />
        <rect className="f10-glow" x="112" y="76" width="22" height="22" rx="11" />
        <path className="f10-l" d="M123 76v22M112 87h22" />
        <path className="f10-wood" d="M118 126v-12q10-14 20 0v12Z" />
      </g>
    ),
    Item: () => <path className="f10-mint" d="M-4 126q64 18 132 0 6 8-6 12-62 12-120 0-12-4-6-12Z" />,
  },
  // How? How did this happen, and how does one get out?
  怎: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f10-lc" d="M22 92c22 22 72 20 82-4S80 72 56 92s-46 30-40 6 56-18 82 2 2 30-22 22M36 36c14-22 62-30 66-12S74 46 40 34 24 8 48 10M98 26c30 6 34 40 22 54s-30 14-22 24 30 8 34 20" />
        <circle className="f10-coral" cx="134" cy="128" r="17" />
        <path className="f10-lw" d="M123 120q14 2 22 14M120 130q10 0 16 10M132 113q10 6 13 14" style={{ strokeWidth: 2 }} />
        <path className="muc-brush-stick" style={{ strokeWidth: 4 }} d="m-14 62 42 54M-20 100l52-6" />
      </g>
    ),
  },
  // This one. Here. Right here.
  这: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f10-coral" d="M60 24C42 0 32-10 32-26a28 28 0 0 1 56 0C88-10 78 0 60 24Z" />
        <circle className="cast-paper" cx="60" cy="-27" r="11" />
        <path className="f10-lm" d="M30 24q-14 4-16 10M90 24q14 4 16 10M20 4 6 2M100 4l14-2" />
      </g>
    ),
  },
  // The most. Of what? To be announced.
  最: {
    slot: 'hand',
    size: 1.05,
    Item: ({ mood }) => (
      <g>
        <path className="f10-l" style={{ stroke: '#a9741f', strokeWidth: 6 }} d="M99-2C78-4 80 24 104 26M141-2c21-2 19 26-5 28" />
        <path className="f10-mustard" d="M96-12h48c0 30-10 42-19 46v8h10v12h-30V42h10v-8c-9-4-19-16-19-46Z" />
        <path className="f10-white" d={spark(120, 8, 11)} />
        <path className="rig-gold cast-sparks" d={spark(76, -16, 8) + spark(158, 36, 7)} />
        <High mood={mood} d="M103 49q9-4 17 8" />
      </g>
    ),
  },
  // One wheel, one rider.
  单: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <circle cx="60" cy="134" r="21" fill="none" stroke="#3b2f3a" strokeWidth="8" />
        <path className="f10-l" d="M60 116v36M42 134h36M47 121l26 26M73 121l-26 26" style={{ strokeWidth: 2 }} />
        <path className="muc-brush-stick" d="M60 134v-26" />
        <path className="f10-coral" d="M36 104q24-8 48 0 2 10-10 10H46q-12 0-10-10Z" />
        <path className="f10-lt" d="M60 134 82 144M60 134 40 126" />
        <path className="f10-mustard" d="M76 141h18v7H76ZM26 122h18v7H26Z" />
        <path className="f10-l" d="M-6 126h18M0 140h14M108 126h20M106 140h14" />
      </g>
    ),
  },
  // Lovely ice cream. But.
  但: {
    slot: 'around',
    size: 0.85,
    Item: ({ free }) => (
      <g>
        <path className="f10-pink" d="M24 32C16 10 34-22 62-22s46 28 36 52q-6 8-12-2-2 18-10 16t-4-18q-8 10-16 2-6 14-13 10t-1-14q-10 4-18 8Z" />
        <path className="f10-white" d={dot(46, -2, 4) + dot(74, -8, 3) + dot(82, 10, 3.5)} />
        <path className="f10-wood" d="M92 92h36l-18 44Z" />
        <path className="f10-l" style={{ stroke: '#86562a', strokeWidth: 2 }} d="m98 98 18 24M108 94l12 14M122 98l-18 24M112 94 99 108" />
        <path className="f10-pink" d="M96 92q14-7 28 0Z" />
        <Hold free={free} d="M94 102q10 8 30 4" />
      </g>
    ),
  },
  // Even bigger. Even more. Do not stop.
  更: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f10-lk" d="M-6 132q40 26 90 6t44-76" />
        <circle className="f10-coral" cx="130" cy="24" r="35" />
        <path className="f10-coral" d="m122 56 16 0-8 10Z" />
        <path className="cast-shine" d="M108 20q4-17 20-21" />
        <path className="f10-teal" d="M-18 92h24v46h-24Z" />
        <path className="muc-brush-stick" d="M-6 92V74M-18 74h24" />
        <path className="f10-wood" d="M-28 138h44v8h-44Z" />
        <path className="f10-l" d="M160-6l8-8M166 24h10M100-12l-6-9" />
      </g>
    ),
  },
  // Everybody in one bus.
  共: {
    slot: 'around',
    size: 1.05,
    Item: () => (
      <g>
        <path className="f10-mustard" d="M-20 100q0-10 10-10h132q18 2 22 22v24q0 6-6 6H-14q-6 0-6-6Z" />
        <path className="f10-teal" d="M-20 126h164v9H-20Z" />
        <path className="cast-paper" d="M-12 96h30v24h-30ZM26 96h30v24H26ZM64 96h30v24H64ZM102 96h22q10 6 12 24h-34Z" />
        <Mini x={3} y={120} s={0.22} />
        <Mini x={41} y={120} s={0.2} />
        <Mini x={79} y={120} s={0.23} />
        <path className="f10-dot" d={dot(12, 142, 11) + dot(108, 142, 11)} />
        <path className="f10-white" d={dot(12, 142, 4) + dot(108, 142, 4)} />
        <path className="f10-glow" d={dot(140, 128, 4.5)} />
      </g>
    ),
  },
  // Enough. Full. No thank you.
  够: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="cast-silver" d="M102-8h22v12h-22Z" />
        <rect className="cast-silver" x="76" y="2" width="68" height="122" rx="14" />
        <path className="f10-mint" d="M106 14h30v20h-30ZM106 40h30v20h-30ZM106 66h30v20h-30ZM106 92h30v20h-30Z" />
      </g>
    ),
    Item: () => <path className="f10-lk" style={{ strokeWidth: 4 }} d="M29 72q-4 22 14 30M91 72q4 22-14 30" />,
  },
  // This one, or this one?
  或: {
    slot: 'hand',
    size: 0.85,
    Item: ({ free }) => (
      <g>
        <path className="f10-l" style={{ strokeWidth: 6 }} d="M12 104-4 60M108 104l16-44" />
        <circle className="f10-coral" cx="-10" cy="42" r="26" />
        <path className="f10-lw" d="M-10 42c4-2 6 4 2 7-7 4-13-4-9-11 5-9 20-7 22 4 2 13-14 22-26 14" />
        <rect className="f10-mint" x="106" y="12" width="38" height="52" rx="18" transform="rotate(20 125 38)" />
        <path className="f10-lw" d="m118 24-10 28M132 28l-10 29" />
        <Grip d={free ? 'M3 98q9-4 18 6M99 104q9-10 18-6' : 'M31 86Q14 88 12 101M89 86q18 2 19 15M3 98q9-4 18 6M99 104q9-10 18-6'} />
      </g>
    ),
  },
  // Permitted. Go ahead.
  可: {
    slot: 'hand',
    size: 0.95,
    Item: ({ free }) => (
      <g>
        <path className="muc-brush-stick" d="M107 112 122 54" />
        <circle className="f10-teal" cx="128" cy="28" r="31" />
        <circle className="cast-paper" cx="128" cy="28" r="23" />
        <text className="f10-sign" x="128" y="29" style={{ fontSize: 22, fill: '#1f6764' }}>OK</text>
        <Hold free={free} />
      </g>
    ),
  },
  // A thousand cranes, give or take nine hundred and ninety-three.
  千: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="f10-l" style={{ strokeWidth: 2.4 }} d="M6 64Q10 118 60 120t54-56" />
        {([[2, 70, 'f10-coral', -28], [24, 108, 'f10-mustard', -12], [62, 122, 'f10-mint', 0], [99, 108, 'f10-pink', 12], [119, 70, 'f10-sky', 28]] as const).map(([x, y, c, a]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${a}) scale(1.15)`}>
            <path className={c} d="M-22-16-7-4 2-24 8-4 17-18 27-11 19-12 12 4 0 10-10 4Z" />
            <path className="f10-lw" style={{ strokeWidth: 1.8 }} d="M-7-4 0 8 8-4" />
          </g>
        ))}
      </g>
    ),
  },
  // Not one present but one more tied on top.
  且: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="f10-teal" d="M92 76h70v52H92Z" />
        <path className="f10-mustard" d="M121 76h12v52h-12Z" />
        <path className="f10-coral" d="M108 44h40v32h-40Z" />
        <path className="cast-paper" d="M123 44h10v32h-10Z" />
        <path className="f10-mustard" d="M128 44c-22 2-22-22-8-16q6 4 8 14 2-10 8-14c14-6 14 18-8 16Z" />
        <path className="rig-gold cast-sparks" d={spark(166, 56, 11) + spark(92, 52, 7)} />
        <Hold free={free} d="M86 100q10 10 24 4" />
      </g>
    ),
  },
  // Bobble hat, scarf, chattering teeth: and still the ice lolly.
  虽: {
    slot: 'around',
    size: 0.9,
    Item: ({ free }) => (
      <g>
        <path className="f10-coral" d="M20 34Q22-10 60-12t40 46Z" />
        <path className="cast-paper" d="M14 30h92v13H14Z" />
        <circle className="cast-paper" cx="60" cy="-18" r="11" />
        <path className="f10-teal" d="M20 92q40 18 80 0l4 14q-44 20-88 0ZM30 106l-8 30 16 3 6-28Z" />
        <path className="muc-brush-stick" style={{ strokeWidth: 6 }} d="M122 108V86" />
        <path className="f10-sky" d="M108 88V46q0-18 16-18t16 18v42Z" />
        <path className="f10-lw" d="M118 44v36M130 44v36" />
        <Hold free={free} d="M100 100q14-4 28 4" />
        <path className="f10-l" style={{ stroke: '#4f8fae' }} d="M-14 48v22M-25 59h22M-22 51l16 16M-6 51l-16 16M160 12v18M151 21h18" />
      </g>
    ),
  },
  // A place: and if there is none free, bring your own.
  所: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="muc-brush-stick" style={{ strokeWidth: 6 }} d="m0 84 108 62M120 84 12 146M0 92V-12M120 92V-12" />
        <path className="f10-teal" d="M-4-14q64 9 128 0v30q-64 9-128 0Z" />
        <path className="f10-lw" d="M8-3q52 7 104 0" />
        <path className="f10-teal" d="M-6 80h132v13H-6Z" />
      </g>
    ),
    Item: () => <path className="f10-mustard" d={dot(0, -14, 6) + dot(120, -14, 6)} />,
  },
  // It: the cat has chosen.
  它: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path fill="none" stroke="#a9741f" strokeWidth="14" strokeLinecap="round" d="M86 8q26 0 24 26t14 30" />
        <path fill="none" stroke="#eab446" strokeWidth="10" strokeLinecap="round" d="M86 8q26 0 24 26t14 30" />
        <path className="f10-mustard" d="M38 22C30-6 56-20 76-16s32 22 22 34q-28-8-60 4Z" />
        <path className="f10-mustard" d="m16-4-2-28 18 14 14-2 16-12 2 28q2 24-22 26T16-4Z" />
        <path className="f10-pink" d="m19-22 2 12 8-4ZM57-22l-2 12-8-6Z" />
        <path className="f10-lk" d="M24 0q5 4 10 0M45 0q5 4 10 0M36 9q3 4 4 0 1 4 4 0" style={{ strokeWidth: 2.4 }} />
        <path className="f10-l" style={{ stroke: '#a9741f' }} d="M70-14q-4 10 2 16M86-9q-6 9-2 18" />
      </g>
    ),
  },
  // Ten thousand flowers down one tube.
  万: {
    slot: 'eyes',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f10-plum" d="M71 55 130 20l24 40-72 20Z" />
        <path className="f10-mustard" d="m92 43 10-6 16 33-12 3ZM114 30l8-5 21 38-9 3Z" />
        <circle className="f10-plum" cx="76" cy="67" r="15" />
        <g transform="translate(143 39)">
          <circle className="cast-paper" r="27" />
          {[0, 60, 120, 180, 240, 300].map((a, i) => <path key={a} className={i % 2 ? 'f10-mint' : 'f10-coral'} transform={`rotate(${a})`} d="M0-4-9-18 0-24l9 6Z" />)}
          <circle className="f10-mustard" r="6" />
        </g>
        <path className="rig-gold cast-sparks" d={spark(172, 8, 7) + spark(128, 0, 6) + spark(168, 72, 5)} />
      </g>
    ),
  },
  // For you! All of it is for you!
  为: {
    slot: 'hand',
    size: 0.85,
    Item: ({ mood }) => (
      <g>
        <path className="f10-coral" transform="translate(-2 44) scale(.76) translate(-12 -56)" d="m9 26 7 15 14-9-3 17 17 1-12 11 13 11-17 3 6 16-16-7-3 17-9-15-12 12v-17l-17 4 9-14-15-8 16-6-9-14 17 2v-17l11 12Z" />
        <path className="f10-mint" transform="translate(122 44) scale(.76) translate(-114 -56)" d="m111 26 7 15 14-9-3 17 17 1-12 11 13 11-17 3 6 16-16-7-3 17-9-15-12 12v-17l-17 4 9-14-15-8 16-6-9-14 17 2v-17l11 12Z" />
        {mood !== 'cheer' && <Grip d="M30 84C16 80 9 70 9 57M90 84c14-4 21-14 21-27" />}
        <circle className="f10-mustard" cx="-2" cy="44" r="8" />
        <circle className="f10-mustard" cx="122" cy="44" r="8" />
      </g>
    ),
  },
  // Using this, anything can be fixed.
  以: {
    slot: 'hand',
    size: 1.08,
    Item: ({ free }) => (
      <g>
        <path className="cast-silver" d="m100 108 15-70c-14-8-18-26-10-40 3-5 8-9 14-10l-3 22 14 9 17-13c5 12 3 26-7 34-5 4-11 6-17 5l-11 66c-2 8-14 5-12-3Z" />
        <path className="f10-coral" d="m104 90 3-14 13 3-3 14Z" />
        <Hold free={free} />
      </g>
    ),
  },
  // A hundred million, on an abacus, with a short memory.
  亿: {
    slot: 'back',
    size: 1.05,
    Back: () => (
      <g>
        <path className="f10-l" style={{ stroke: '#86562a', strokeWidth: 3 }} d="M-18 24h156M-18 50h156M-18 76h156M-18 102h156" />
        <path className="f10-wood" fillRule="evenodd" d="M-24 4h168v116H-24ZM-14 14v96h148V14Z" />
        <path className="f10-coral" d={[[-6, 24], [8, 24], [128, 24], [-6, 76], [8, 76], [22, 76], [114, 76], [128, 76]].map(([x, y]) => `M${x - 7} ${y}a7 11 0 1 0 14 0a7 11 0 1 0 -14 0Z`).join('')} />
        <path className="f10-mustard" d={[[100, 50], [114, 50], [128, 50], [-6, 102], [100, 102], [128, 102], [-6, 50]].map(([x, y]) => `M${x - 7} ${y}a7 11 0 1 0 14 0a7 11 0 1 0 -14 0Z`).join('')} />
      </g>
    ),
    Item: () => <path className="f10-lk" d="M26 76 44 102M94 76 76 102" style={{ strokeWidth: 4 }} />,
  },
  // Rain again. Only here.
  又: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f10-sky" d={[[34, 8], [58, 14], [84, 6], [20, -2], [102, 0]].map(([x, y]) => `M${x} ${y}q7 10 6 14a6 6 0 0 1-12 0q-1-4 6-14Z`).join('')} />
        <path className="cast-silver" d="M20-6C0-6-2-30 18-32c-2-20 26-28 40-16 10-14 38-10 38 10 24-2 30 30 6 32q-42 6-82 0Z" />
        <path className="f10-lk" d="M40-24q6 5 12 0M70-24q6 5 12 0M55-12q6-5 12 0" style={{ strokeWidth: 2.6 }} />
      </g>
    ),
  },
  // At last. At long, long last.
  于: {
    slot: 'neck',
    size: 0.95,
    Item: () => (
      <g>
        <path className="muc-brush-stick" d="M-28 146V74M148 146V74" />
        <path className="cast-paper" d="M-28 88q34 24 66 12l-4 17q-32 12-62-12ZM148 80q-24 36-70 20l2 17q40 14 68-20Z" />
        <path className="f10-coral" d="m-14 96 13 6-2 17-12-7ZM14 104l13 1-3 17-13-2ZM104 105l13-5 2 18-13 3ZM130 92l12-9 4 16-11 10Z" />
        <circle className="f10-mustard" cx="-28" cy="72" r="6" />
        <circle className="f10-mustard" cx="148" cy="72" r="6" />
        <path className="f10-lm" d="m52 108-6 14M68 108l6 14" />
      </g>
    ),
  },
  // Two sheets, now one thing.
  并: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f10-mint" d="m22-22 56-10 8 56-56 10Z" />
        <path className="cast-paper" d="m48-30 54 12-12 56-54-12Z" />
        <path className="cast-rule" d="m56-12 34 8M53 2l34 8M50 16l24 5" />
        <path fill="none" stroke="#1f6764" strokeWidth="9" strokeLinecap="round" d="M72-12v-24a13 13 0 0 0-26 0v48a9 9 0 0 0 18 0v-42" />
        <path fill="none" stroke="#43b59a" strokeWidth="5" strokeLinecap="round" d="M72-12v-24a13 13 0 0 0-26 0v48a9 9 0 0 0 18 0v-42" />
      </g>
    ),
  },
  // The treasure map: it is exactly HERE.
  此: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <g transform="rotate(7 126 76)">
          <path className="cast-paper" d="M90 48l24-7 24 7 24-7v62l-24 7-24-7-24 7Z" />
          <path className="f10-l" style={{ strokeWidth: 2 }} d="M114 41v62M138 48v62" />
          <path className="f10-lt" style={{ strokeWidth: 3.5, strokeDasharray: '2 8' }} d="M98 98q4-24 20-22t18-12" />
          <path className="f10-lc" style={{ strokeWidth: 7 }} d="m137 55 18 18M155 55l-18 18" />
        </g>
        <Hold free={free} d="M94 96q10-6 20 6" />
      </g>
    ),
  },
  // A box of chocolates, no two the same.
  各: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <g transform="rotate(-6 128 84)">
          <path className="f10-plum" d="M90 54h80v62H90Z" />
          <path className="cast-paper" d="M96 60h68v50H96Z" />
          <path className="f10-wood" d={dot(108, 73, 9)} />
          <path className="f10-coral" d="M130 82c-16-9-8-22 0-13 8-9 16 4 0 13Z" />
          <path className="f10-mint" d="M145 65h16v16h-16Z" />
          <path className="f10-mustard" d="m108 88 10 18H98Z" />
          <path className="f10-sky" d="m130 87 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" />
          <ellipse className="f10-pink" cx="152" cy="98" rx="10" ry="7" />
        </g>
        <Hold free={free} d="M84 98q10 10 24 4" />
      </g>
    ),
  },
  // The plural: there is never just the one.
  们: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <Mini x={-8} y={134} s={0.52} />
        <Mini x={128} y={134} s={0.52} />
        <path className="f10-coral" d="m-8 74-16-10v20ZM-8 74l16-10v20Z" />
        <path className="f10-teal" d="M111 80q0-16 17-16t17 16l12 4q-7 7-22 1-12-4-24-5Z" />
      </g>
    ),
  },
  // A crystal ball, and the question nobody can answer.
  何: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <circle className="f10-sky" cx="126" cy="70" r="32" />
        <path className="f10-lw" d="M104 60q4-14 18-18" />
        <path className="f10-lp" style={{ strokeWidth: 7 }} d="M116 64q0-12 11-12t11 10q0 7-7 10-4 3-4 9" />
        <path className="f10-plum" d={dot(127, 92, 4.5)} />
        <path className="f10-mustard" d="M100 100h52l8 18H92Z" />
        <path className="rig-gold cast-sparks" d={spark(160, 40, 8) + spark(92, 32, 6)} />
        <Hold free={free} d="M94 108q14 6 30-2" />
      </g>
    ),
  },
  // Just in time, as usual, only just.
  及: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="cast-paper" d="M20 116C-2 118-20 106-26 90q16 4 24 2-10-6-14-16 30 4 42 30ZM100 116c22 2 40-10 46-26q-16 4-24 2 10-6 14-16-30 4-42 30Z" />
        <path className="f10-coral" d="M18 110h26v14q10 2 10 12H16q-8-12 2-26ZM102 110H76v14q-10 2-10 12h38q8-12-2-26Z" />
        <path className="f10-lw" d="M22 130h24M74 130h24" />
        <path className="f10-l" d="M-30 122H-6M-24 136h28M-18 56h18" />
      </g>
    ),
  },
  // The very top, the very end: there is a flag on it.
  极: {
    slot: 'head',
    size: 1.05,
    Item: () => (
      <g>
        <path className="muc-brush-stick" style={{ strokeWidth: 3.5 }} d="M60-20v-28" />
        <path className="f10-coral" d="M62-48q14-4 28 8-14 2-28 10Z" />
        <path className="f10-teal" d="M4 40 46-16q14-18 28 0l42 56q-20-10-36 0-20-12-40 0-18-10-36 0Z" />
        <path className="cast-paper" d="m31 4 15-20q14-18 28 0l15 20-12-6-7 9-10-9-10 9-7-9Z" />
      </g>
    ),
  },
  // Compared: this side is heavier. That side has complaints.
  较: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="muc-brush-stick" d="M60 12v-38M46 12h28" />
        <path className="f10-l" style={{ stroke: '#a9741f', strokeWidth: 5 }} d="M8-10 112-40" />
        <path className="f10-l" style={{ strokeWidth: 2 }} d="M8-10-10 24M8-10l18 34M112-40 94-14M112-40l18 26" />
        <path className="f10-teal" d="M-16 24h48q-4 14-24 14t-24-14ZM88-14h48q-4 14-24 14t-24-14Z" />
        <path className="f10-coral" d="M8 24c-16 0-20-22-6-24q4-1 6 3 2-4 6-3c14 2 10 24-6 24Z" />
        <path className="f10-mint" d={dot(112, -18, 5)} />
        <circle className="f10-mustard" cx="60" cy="-26" r="6" />
      </g>
    ),
  },
  // Only one leaf, and it is enough to be proud of.
  仅: {
    slot: 'head',
    size: 0.72,
    Item: () => (
      <g>
        <path fill="none" stroke="#4f9c84" strokeWidth="7" strokeLinecap="round" d="M60 8c0-18-6-24 0-38" />
        <path className="f10-mint" d="M60-28c6-30 44-34 58-20-8 28-36 38-58 20Z" />
        <path className="f10-l" style={{ stroke: '#4f9c84', strokeWidth: 3 }} d="M64-30q20-14 42-14" />
        <path className="f10-wood" d="M42 14q4-12 18-12t18 12q-18-6-36 0Z" />
        <path className="f10-sky" d="M106-34q6 9 6 12a6 6 0 0 1-12 0q0-3 6-12Z" />
      </g>
    ),
  },
  // Counting them off one at a time: this one, this one, this one.
  个: {
    slot: 'around',
    Item: () => (
      <g>
        {([[-6, 'f10-coral'], [60, 'f10-mustard'], [126, 'f10-mint']] as const).map(([x, c], i) => (
          <g key={x}>
            <path className={c} d={`M${x} 118c10-10 26-2 22 14s-14 20-22 14c-8 6-18 2-22-14s12-24 22-14Z`} />
            <path className="f10-l" d={`M${x} 118q0-8 6-10`} />
            <path className="f10-lc" style={{ strokeWidth: 5 }} d={Array.from({ length: i + 1 }, (_, k) => `M${x - i * 5 + k * 10} 92v12`).join('')} />
          </g>
        ))}
      </g>
    ),
  },
  // The other one, just in case.
  另: {
    slot: 'back',
    Back: () => (
      <g>
        <circle cx="94" cy="76" r="44" fill="none" stroke="#5d5870" strokeWidth="24" />
        <circle cx="94" cy="76" r="44" fill="none" stroke="#a39db8" strokeWidth="7" strokeDasharray="5 13" />
        <circle className="cast-silver" cx="94" cy="76" r="31" />
        <path className="f10-mustard" d={[0, 72, 144, 216, 288].map((a) => dot(94 + Math.cos(a * 0.01745) * 21, 76 + Math.sin(a * 0.01745) * 21, 4)).join('')} />
      </g>
    ),
    Item: () => <path className="f10-lc" style={{ strokeWidth: 5 }} d="M35 42q38 24 61 62" />,
  },
  // Somebody. Never mind who.
  某: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="cast-board" fillRule="evenodd" d="m16 90 4-92-8-22 16 8 10-10 11 10 11-10 11 10 11-10 10 10 16-8-8 22 4 92q-12-8-22 0-11-8-22 0-11-8-22 0-11-8-22 0ZM29 65a15 15 0 1 0 30 0 15 15 0 1 0-30 0ZM61 65a15 15 0 1 0 30 0 15 15 0 1 0-30 0Z" />
        <path className="f10-l" d="M22 6q38 8 76 0M28 18l-2 22M92 18l2 22" style={{ stroke: '#c79f5c' }} />
        <ellipse className="cast-pink" cx="31" cy="82" rx="6" ry="4" />
        <ellipse className="cast-pink" cx="89" cy="82" rx="6" ry="4" />
      </g>
    ),
  },
  // The same bear, patched, as ever.
  仍: {
    slot: 'hand',
    size: 0.8,
    Item: ({ free }) => (
      <g>
        <path className="f10-wood" d={dot(108, 50, 10) + dot(146, 50, 10)} />
        <circle className="f10-wood" cx="127" cy="66" r="22" />
        <path className="f10-wood" d="M110 84q-12 8-8 24-4 16 10 18l9-10h12l9 10q14-2 10-18 4-16-8-24Z" />
        <ellipse className="cast-paper" cx="127" cy="74" rx="10" ry="8" />
        <path className="f10-dot" d={dot(119, 63, 3) + dot(135, 63, 3) + dot(127, 71, 3)} />
        <path className="f10-mustard" d="m130 92 14 3-3 15-14-4Z" />
        <path className="f10-lk" style={{ strokeWidth: 1.8 }} d="m130 97-4-1M129 103l-4-1M139 91l1-4M135 90v-4M127 76v5" />
        <Hold free={free} d="M94 96q12 8 30 4" />
      </g>
    ),
  },
  // One. One horn, one mane, one of a kind.
  一: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f10-pink" d="M68 14c20-14 46-2 46 18 14 6 18 26 4 36q6-16-10-18 4-16-14-18-4-14-26-18Z" />
        <path className="f10-mint" d="M84 20c22-4 40 14 30 32q-2-20-30-32Z" />
        <path className="f10-mustard" d="M43 16 62-48l15 62q-17-8-34 2Z" />
        <path className="f10-lw" d="m49-2 23-9M53-17l16-7M57-31l9-4" style={{ strokeWidth: 4 }} />
        <path className="f10-coral" d="M32 22q8-20 28-10 20-10 28 10-14-6-28 2-14-8-28-2Z" />
        <path className="rig-gold cast-sparks" d={spark(20, -18, 9) + spark(100, -30, 7)} />
      </g>
    ),
  },
  // Ah! Got it.
  啊: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f10-glow" style={{ stroke: '#e2ac3c', strokeWidth: 3.5 }} d="M48 4q0-9-9-17a27 27 0 1 1 42 0q-9 8-9 17Z" />
        <path className="cast-silver" d="M47 4h26v9q-3 9-13 9t-13-9Z" />
        <path className="f10-lk" d="M48 11h24M52-30l4 12 4-6 4 6 4-12M60-18V4" style={{ strokeWidth: 2 }} />
        <path className="f10-lm" d="M22-32H6M30-58 19-69M60-68v-11M90-58l11-11M98-32h16" />
      </g>
    ),
  },
  // And: the piece that joins the two.
  而: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="f10-teal" d="M96 38h16c-6-18 24-18 18 0h18v18c18-6 18 24 0 18v20h-18c6-16-24-16-18 0H96V76c18 4 18-24 0-18Z" />
        <path className="f10-lw" d="M104 46h10M104 46v8" />
        <Hold free={free} d="M92 96q8-14 24-6" />
      </g>
    ),
  },
  // Three hats, three scoops, three of everything.
  三: {
    slot: 'around',
    size: 0.95,
    Item: ({ free }) => (
      <g>
        {([[-40, 'f10-teal', 34, 20], [40, 'f10-mustard', 86, 20], [0, 'f10-coral', 60, 6]] as const).map(([a, c, x, y]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
            <path className={c} d="M-15 2 0-36 15 2q-15 7-30 0Z" />
            <circle className="cast-paper" cy="-39" r="6.5" />
            <path className="f10-white" d={dot(-3, -8, 2.6) + dot(3, -18, 2.6) + dot(5, -5, 2.6)} />
          </g>
        ))}
        <path className="f10-wood" d="m99 90h22l-11 36Z" />
        <circle className="f10-mint" cx="110" cy="84" r="14" />
        <circle className="f10-pink" cx="111" cy="64" r="13" />
        <circle className="f10-mustard" cx="110" cy="46" r="12" />
        <Hold free={free} d="M96 100q10 8 26 0" />
      </g>
    ),
  },
  // A false nose and moustache. In fact it is only Mực.
  其: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="f10-wood" d="M22 48q12-22 38-6-20-2-38 6ZM98 48q-12-22-38-6 20-2 38 6Z" />
        <circle className="f10-l" style={{ stroke: '#eab446', strokeWidth: 5 }} cx="42" cy="64" r="18" />
        <circle className="f10-l" style={{ stroke: '#eab446', strokeWidth: 5 }} cx="78" cy="64" r="18" />
        <path className="f10-l" style={{ stroke: '#eab446', strokeWidth: 5 }} d="M24 62 8 56M96 62l16-6" />
        <path className="f10-pink" d="M55 64q10 0 12 14 4 14-7 16t-11-10q0-6 3-10Z" />
        <path className="f10-wood" d="M60 94q-10-10-24-4-8 4-12-2 0 18 18 16 12-1 18-10 6 9 18 10 18 2 18-16-4 6-12 2-14-6-24 4Z" />
      </g>
    ),
  },
  // Three of them make a crowd, stacked like the character: one on two.
  众: {
    slot: 'head',
    size: 1.08,
    Item: () => (
      <g>
        <path className="f10-mustard" d="M4 8q56-10 112 0l-3 9q-53-9-106 0Z" />
        <Mini x={30} y={7} s={0.32} />
        <Mini x={90} y={7} s={0.32} />
        <path className="f10-coral" d="M14-30q46-12 92 0l-3 8q-43-10-86 0Z" />
        <Mini x={60} y={-30} s={0.32} />
      </g>
    ),
  },
  // We, you included: the other collar is yours.
  咱: {
    slot: 'around',
    size: 1.05,
    Item: () => (
      <g>
        <path className="f10-coral" d="M-6 100q10-12 40-12 26 16 52 0l20-2h34q30 2 36 20l12 34-20 6-10-20v24H4v-24L-8 146l-20-6 12-30q2-6 10-10Z" />
        <path className="f10-lw" d="M8 118h146M8 134h146" style={{ strokeWidth: 5 }} />
        <path className="f10-mustard" d="M32 84q28 22 56 0l4 10q-32 26-64 0Z" />
        <path className="f10-mustard" d="M108 68h40l-3 26q-17 7-34 0Z" />
        <path className="f10-l" d="M117 76v17M128 77v18M139 76v17" style={{ stroke: '#a9741f', strokeWidth: 2 }} />
        <ellipse className="f10-dot" cx="128" cy="68" rx="19" ry="6" />
        <path className="rig-heart" d="M128 56c-11-8-13-13-9-17 3-3 8-2 9 2 1-4 6-5 9-2 4 4 2 9-9 17Z" />
      </g>
    ),
  },
  // The one who does the reporting.
  者: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="f10-lk" style={{ strokeWidth: 4 }} d="M26 70q2 24 18 30M94 70q-2 24-18 30" />
        <path className="f10-plum" d="M22 98h18l6-9h24l6 9h28q6 0 6 6v26q0 6-6 6H22q-6 0-6-6v-26q0-6 6-6Z" />
        <circle className="cast-silver" cx="58" cy="117" r="17" />
        <circle className="f10-sky" cx="58" cy="117" r="10" />
        <path className="f10-white" d={dot(62, 112, 3.5)} />
        <path className="cast-silver" d="M94 74h28v20H94Z" />
        <path className="f10-glow" d="M98 78h20v12H98Z" />
        <path className="f10-l" d="M104 94v6" />
        <path className="rig-gold cast-sparks" d={spark(134, 68, 14) + spark(116, 56, 6)} />
      </g>
    ),
  },
  // Only the one. Where the other went is not known.
  只: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g transform="rotate(6 60 20)">
        <path className="cast-paper" d="M30 40V-4q0-28 30-28h60q22 0 22 20T120 8H92q-4 2-4 8v24q-29-9-58 0Z" />
        <path className="f10-teal" d="M31 6q29-7 57 0v12q-28-7-57 0ZM30 24q29-8 58 0v10q-29-8-58 0Z" />
        <path className="f10-coral" d="M30-6q2-26 30-26-2 22-30 26ZM122-32q22 1 20 20T120 8q-10-20 2-40Z" />
        <path className="f10-l" d="M30 40q29-9 58 0M40 36v6M52 34v7M66 34v7M78 36v6" />
      </g>
    ),
  },
}
