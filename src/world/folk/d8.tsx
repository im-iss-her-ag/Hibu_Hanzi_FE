// Realm 8, Đất: what each of the ninety wears, carries or sits in. Box 120 x 130 as in soul/rig.tsx.
import type { ReactNode } from 'react'
import { BODY } from '../../mascot/shape'
import type { SoulMood } from '../../mascot/soul/rig'
import type { FolkLook } from '../types'
import './d8.css'

/** Where a held thing goes when the right hand is not down: by the face that moved it. */
const HAND_AT: Partial<Record<SoulMood, string>> = {
  cheer: 'translate(3 -47)', wave: 'translate(3 -47)', scared: 'translate(3 -47)', yawn: 'translate(3 -47)',
  proud: 'translate(-19 -4)', scorn: 'translate(-19 -4)', nag: 'translate(-2 -41)', angry: 'translate(2 -41)', sad: 'translate(-10 13)',
}
const Hold = ({ mood, children }: { mood: SoulMood; children: ReactNode }) => (
  <g transform={HAND_AT[mood]}>
    {children}
    <path className="cast-grip" d="M99 100q8-4 15 2" />
  </g>
)

/** A smaller squid: family, a baby, a friend. */
const Mini = ({ x, y, s, band }: { x: number; y: number; s: number; band?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(-60 -65)`}>
    <path className="cast-ink" d={BODY} />
    {[42, 78].map((cx) => <g key={cx}><circle className="muc-white" cx={cx} cy="66" r="14" /><circle className="muc-dark" cx={cx} cy="67" r="8" /></g>)}
    {band && <path className="f8-l-red" style={{ strokeWidth: 11 }} d="M32 42q28-10 56 0" />}
  </g>
)

const Pine = ({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="f8-wood2" d={`M-4 ${-h * 0.2}h8V0h-8Z`} />
    <path className={c} d={`M0 ${-h}L${w * 0.32} ${-h * 0.68}H${w * 0.18}L${w * 0.42} ${-h * 0.42}H${w * 0.25}L${w / 2} ${-h * 0.14}H${-w / 2}L${-w * 0.25} ${-h * 0.42}H${-w * 0.42}L${-w * 0.18} ${-h * 0.68}H${-w * 0.32}Z`} />
  </g>
)

/** The inchworm: head at the right end. */
const WORM: readonly (readonly [number, number])[] = [[26, 30], [31, 16], [42, 6], [55, 3], [68, 7], [78, 16], [88, 24]]

export const DRAW: Readonly<Record<string, FolkLook>> = {
  // A sickle that has just gone through a rice stalk.
  利: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-l-wood" d="M108 116V88" />
        <path className="cast-silver" d="M103 92C94 58 124 34 150 46 126 48 113 64 114 90Z" />
        <path className="f8-l-steel" style={{ strokeWidth: 3.5 }} d="M104 86C98 58 124 38 148 46" />
        <path className="cast-twinkles" d="M141 56q2 9 10 10-8 2-10 11-2-9-10-11 8-1 10-10Z" />
        <path className="f8-l-gold" d="M130 122l6-30M126 98q7-1 9 6M143 93q-8-1-9 7" />
        <path className="f8-gold" d="M136 74c7 3 7 12 1 18-6-5-7-14-1-18Z" />
      </Hold>
    ),
  },
  // A thick book left face down on his head, bookmark and all.
  本: {
    slot: 'head',
    Item: () => (
      <g transform="rotate(-6 60 20)">
        <path className="rig-red" d="M60-18L4 24q-3 7 5 12L60 2l51 34q8-5 5-12Z" />
        <path className="cast-paper" d="M60 0L13 33q14-1 20 3Q44 20 60 16q16 4 27 20 6-4 20-3Z" />
        <path className="f8-l" d="M60 0v16M28 29q12-12 24-17M92 29Q80 17 68 12" />
        <path className="rig-gold" d="M92 17h9v34l-4.500-6-4.500 6Z" />
        <path className="f8-l-gold" d="M22 19l16-12" />
      </g>
    ),
  },
  // A head of bok choy, held like a bouquet.
  菜: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-leaf2" d="M108 86C86 82 80 56 96 52c2-12 20-14 24-2 14-10 32 6 24 16 10 10-6 26-22 20Z" />
        <path className="f8-leaf" d="M113 84c-14-6-16-34-2-34s14 24 8 34ZM120 86c0-22 14-30 22-20s-6 24-14 24ZM106 84C90 84 82 72 90 64s20 4 20 16Z" />
        <path className="f8-white" d="M102 118c-8-12-2-30-10-44 12 4 16 14 17 22 0-14 1-24 5-32 5 10 5 20 3 30 3-10 10-18 22-20-12 14-10 30-17 44q-10 6-20 0Z" />
        <path className="f8-l" d="M102 118c-8-12-2-30-10-44M122 118c7-14 5-30 17-44" />
      </Hold>
    ),
  },
  // Arms flung wide: it was THIS big. The character is a person doing exactly that.
  大: {
    slot: 'around',
    size: 1.12,
    Skin: () => (
      <g>
        <path className="muc-limb" d="M32 86Q4 90-18 66M88 86q28 4 50-20" fill="none" stroke="var(--muc-ink)" strokeWidth="13" strokeLinecap="round" />
        <path className="cast-ink" d="M-30 64a11 11 0 1 0 22 0 11 11 0 1 0-22 0ZM128 64a11 11 0 1 0 22 0 11 11 0 1 0-22 0Z" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f8-l-red" style={{ strokeWidth: 6 }} d="M-6 26L-28 14M-28 14l3 15M-28 14l15-2M126 26l22-12M148 14l-3 15M148 14l-15-2" />
        <path className="f8-l-red" style={{ strokeWidth: 6 }} d="M60-12v-22M60-34l-10 10M60-34l10 10" />
      </g>
    ),
  },
  // Just out of the shell: the bottom half to stand in, the top still on.
  蛋: {
    slot: 'around',
    size: 0.8,
    Item: () => (
      <g>
        <path className="cast-paper" d="M30 26C32 0 46-14 60-14S90 4 90 28l-9-8-7 10-12-11-11 10-9-9-6 9Z" />
        <path className="cast-paper" d="M4 88l14 11 13-11 14 12 15-12 15 12 14-12 13 11 14-11c3 28-18 46-56 46S1 116 4 88Z" />
        <path className="f8-l" d="M26 112l8 4-2 8M92 108l-6 8" />
      </g>
    ),
  },
  // A square of ground cut out whole: grass, soil, a pebble, and a stake that says it is taken.
  地: {
    slot: 'head',
    Item: () => (
      <g transform="rotate(5 60 20)">
        <path className="f8-soil" d="M16 6h88l-6 20q-40 12-76 0Z" />
        <path className="f8-wood2" d="M22 26q38 12 76 0l-4 9q-34 10-68 0Z" />
        <path className="f8-leaf" d="M12-4q4-6 12-4l4-8 5 8h54q13-2 21 4l-2 12q-7-3-11 4-7-7-13 0-8-7-15 0-8-7-15 0-9-6-15 1-7-7-13-1-5-5-11-3Z" />
        <circle className="f8-stone" cx="40" cy="21" r="5" /><circle className="f8-stone" cx="76" cy="19" r="3.500" />
        <path className="f8-l-wood" style={{ strokeWidth: 4.5 }} d="M84-6v-28" />
        <path className="rig-red" d="M85-35l24 7-24 9Z" />
      </g>
    ),
  },
  // An anvil, and the sweat of holding it there.
  重: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f8-stone2" d="M-4-18H98q2-1 6 0h16q-6 14-30 15l-6 11h12v14H26V8h12L32-3C14-4 0-8-4-18Z" />
        <path className="f8-stone" d="M-4-18h124l-4 6H1Z" />
        <path className="cast-glint" d="M14-7q14 4 26 4" />
        <path className="rig-sweat" d="M11 26c5 7 6 9 6 12a6 6 0 0 1-12 0c0-3 1-5 6-12ZM112 20c5 7 6 9 6 12a6 6 0 0 1-12 0c0-3 1-5 6-12Z" />
        <path className="f8-l" d="M-14 0q-5 10 0 20M134 0q5 10 0 20" />
      </g>
    ),
  },
  // Comb, beak, wattle and a fan of tail feathers.
  鸡: {
    slot: 'around',
    size: 0.9,
    Back: () => (
      <g>
        <path className="f8-leaf2" d="M84 96c10-40 40-62 60-52-22 6-30 30-40 56Z" />
        <path className="rig-red" d="M86 102c18-28 44-34 60-18-22-2-36 14-52 28Z" />
        <path className="f8-gold" d="M84 90c-2-36 18-60 40-62-16 18-18 38-22 64Z" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="rig-red" d="M38 18C26 2 40-10 48 2c-4-22 20-24 20-6 6-16 28-8 16 10 10-2 14 10 2 16-18-10-32-10-48-4Z" />
        <path className="f8-orange" d="M45 77q15-6 30 0L60 98Z" />
        <path className="f8-l" d="M48 80q12 4 24 0" />
        <path className="rig-red" d="M54 96c-8 8-7 18 0 18 5 0 5-6 6-10 1 4 1 10 6 10 7 0 8-10 0-18Z" />
      </g>
    ),
  },
  // All hair, standing on end, with the comb still in it.
  毛: {
    slot: 'head',
    Skin: () => <path d="M60-16L67 10 82-9 83 20 106 3 95 34 122 27 101 52 128 58 103 70 126 86 99 90 116 112 91 106 96 128 75 114 60 126 45 114 24 128 29 106 4 112 21 90-6 86 17 70-8 58 19 52-2 27 25 34 14 3 37 20 38-9 53 10Z" />,
    Item: () => (
      <g transform="rotate(32 100 20)">
        <rect className="f8-pink" x="80" y="4" width="44" height="14" rx="6" />
        <path className="f8-pink" d="M82 16h5v17h-5zM91 16h5v17h-5zM100 16h5v17h-5zM109 16h5v17h-5zM118 16h5v17h-5z" />
        <path className="cast-glint" d="M88 9h20" />
      </g>
    ),
  },
  // Wide horns, side ears, a ring in the nose.
  牛: {
    slot: 'around',
    size: 1.1,
    Skin: () => <path d="M32 46C18 34 0 38-10 52 4 64 22 62 32 56ZM88 46c14-12 32-8 42 6-14 12-32 10-42 4Z" />,
    Item: () => (
      <g>
        <path className="cast-paper" d="M42 26C18 30-2 16 0-12q14 22 46 20ZM78 26c24 4 44-10 42-38q-14 22-46 20Z" />
        <ellipse className="cast-nostril" cx="52" cy="76" rx="3" ry="2.400" /><ellipse className="cast-nostril" cx="68" cy="76" rx="3" ry="2.400" />
        <circle className="f8-l-gold" style={{ strokeWidth: 4.5 }} cx="60" cy="94" r="10" />
      </g>
    ),
  },
  // A joint of roast meat as long as his arm.
  肉: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path style={{ fill: 'none', stroke: 'var(--cast-edge)', strokeWidth: 13, strokeLinecap: 'round' }} d="M101 114L139 62" />
        <path style={{ fill: 'none', stroke: 'var(--rig-cream)', strokeWidth: 8.5, strokeLinecap: 'round' }} d="M101 114L139 62" />
        <path className="cast-paper" d="M134 58c0-10 12-10 12-2 9-1 9 11-1 12ZM96 112c-10 0-10 12-1 12-1 9 11 9 12-1Z" />
        <ellipse className="f8-clay" cx="121" cy="86" rx="20" ry="27" transform="rotate(37 121 86)" />
        <path className="f8-l" style={{ stroke: '#8d3a22', strokeWidth: 3.5 }} d="M108 82q10 2 14 10M118 72q10 2 14 10" />
        <path className="cast-glint" d="M112 74q5-7 13-9" />
      </Hold>
    ),
  },
  // The pictograph itself on his head: three peaks, the middle one the tallest.
  山: {
    slot: 'head',
    size: 1.05,
    Item: () => (
      <g>
        <path className="f8-stone2" d="M-6 40L20-8 38 18 60-30 82 18 100-8 126 40Q94 22 60 24T-6 40Z" />
        <path className="f8-white" d="M20-8L30 7l-6-2-5 7-4-6-6 3ZM60-30l13 23-8-3-5 9-6-8-7 4ZM100-8l11 20-6-3-4 6-5-7-6 2Z" />
        <path className="f8-leaf2" d="M32 26l8-16 8 16ZM76 24l7-13 7 13Z" />
      </g>
    ),
  },
  // A birthday cake with its candles lit.
  生: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="rig-cream" d="M28 2h64v24q-32 10-64 0Z" />
        <path className="f8-pink" d="M27 0q33-8 66 0v8c-5 0-4 10-9 10s-4-8-9-8-3 6-8 6-4-7-10-7-4 11-10 11-4-9-9-9-3 7-7 7-4-5-4-10Z" />
        <path className="f8-l" d="M28 26q32 10 64 0" />
        <path className="f8-blue" d="M38-20h7v22h-7zM75-20h7v22h-7z" /><path className="f8-teal" d="M56-26h8v28h-8z" />
        <path className="f8-orange" d="M41.500-36q8 8 0 13-8-5 0-13ZM60-43q9 9 0 14-9-5 0-14ZM78.500-36q8 8 0 13-8-5 0-13Z" />
      </g>
    ),
  },
  // A whole fruit tree at his back.
  树: {
    slot: 'back',
    size: 1.08,
    Back: () => (
      <g>
        <path className="f8-wood2" d="M50 120L54 30h12l4 90Z" />
        <path className="f8-leaf" d="M18 62C-8 60-10 30 10 22 6 0 30-10 40-2 44-32 80-32 84-4c18-12 36 8 28 24 20 6 20 40-8 42-14 14-30 8-34 0-12 10-32 10-38-2-4 6-10 6-14 2Z" />
        <path className="f8-l-leaf" d="M22 22q8-8 18-4M84 16q10-2 16 8M50-10q8-8 18-2" />
        <g className="rig-red"><circle cx="8" cy="42" r="6" /><circle cx="30" cy="12" r="6" /><circle cx="90" cy="6" r="6" /><circle cx="112" cy="40" r="6" /></g>
      </g>
    ),
    Item: () => (
      <g>
        <path className="f8-gold" d="M70-20c2-10 18-10 18 0l8 2-9 4c-3 8-16 6-17-6Z" />
        <circle className="muc-dark" cx="82" cy="-21" r="1.800" />
      </g>
    ),
  },
  // Small enough to bathe in a teacup.
  小: {
    slot: 'around',
    size: 0.72,
    Item: () => (
      <g>
        <ellipse className="cast-paper" cx="60" cy="130" rx="66" ry="9" />
        <path className="f8-l" style={{ stroke: '#3f7fb2', strokeWidth: 9 }} d="M108 96c26-6 28 22-4 24" />
        <path className="f8-blue" d="M4 84q56 14 112 0c0 32-22 46-56 46S4 116 4 84Z" />
        <path className="f8-white" d="M9 100q51 14 102 0l-3 9q-48 14-96 0Z" />
        <path className="f8-l-white" style={{ strokeWidth: 5 }} d="M4 84q56 14 112 0" />
      </g>
    ),
  },
  // A pitchfork with the straw still on it: the character, very nearly.
  干: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-l-wood" d="M106 126L118 52" />
        <path className="f8-gold" d="M100 14l8 8 3-14 8 12 9-13 2 15 14-5-8 13 12 6-16 6q-16 8-30-4l-12-2 12-7Z" />
        <path className="f8-l-steel" d="M102 24q-4 28 17 27 22 0 22-27M119 51l4-32" />
        <path className="f8-l-gold" style={{ strokeWidth: 3 }} d="M104 38l-12 8M138 40l12 6" />
      </Hold>
    ),
  },
  // A hammock between two posts.
  休: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f8-l-wood" style={{ strokeWidth: 8 }} d="M-18 130L-14 62M138 130l-4-68" />
        <path className="f8-l-rope" style={{ strokeWidth: 3 }} d="M-14 68L2 88M134 68l-16 20" />
        <path className="f8-teal" d="M0 85q60 30 120 0-12 40-60 42T0 85Z" />
        <path className="f8-l-white" style={{ strokeWidth: 4 }} d="M10 100q50 22 100 0M25 116q35 11 70 0" />
        <path className="f8-l-leaf" style={{ strokeWidth: 3 }} d="M-14 62c-12-2-14-12-10-16 8 0 12 8 10 16ZM134 62c12-2 14-12 10-16-8 0-12 8-10 16Z" />
      </g>
    ),
  },
  // Floppy ears, a curled tail, a wet nose and a tongue.
  狗: {
    slot: 'around',
    size: 0.9,
    Skin: () => <path d="M40 24C18 10-6 24-4 58c1 14 18 16 22 4 4-14 8-22 24-26ZM80 24c22-14 46 0 44 34-1 14-18 16-22 4-4-14-8-22-24-26ZM90 108c20 2 30-10 26-28 16 10 16 46-22 42Z" />,
    Item: () => (
      <g>
        <ellipse className="cast-nostril" cx="60" cy="75" rx="9" ry="6.500" />
        <circle className="muc-white" cx="57" cy="73" r="2" />
        <path className="f8-pink" d="M53 87h14c3 14-1 21-7 21s-10-7-7-21Z" /><path className="f8-l" style={{ stroke: '#c96a62' }} d="M60 89v11" />
        <path className="rig-red" d="M27 96q14 9 24 10l-1 9q-14-2-25-10ZM93 96q-14 9-24 10l1 9q14-2 25-10Z" />
        <circle className="rig-gold" cx="86" cy="115" r="7" />
      </g>
    ),
  },
  // In the sack, waiting for the whistle: the village race has one more.
  参: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f8-sack" d="M8 90q52 16 104 0l8 36q-22 10-60 8-38 2-60-8Z" />
        <path className="f8-wood" d="M6 86q54 16 108 0l-1 10q-53 16-106 0Z" />
        <circle className="cast-paper" cx="60" cy="117" r="13" />
        <path className="f8-l-red" d="M56 113l5-4v17" />
        <g className="cast-ink"><circle cx="16" cy="90" r="8" /><circle cx="104" cy="90" r="8" /></g>
        <path className="f8-l" d="M-12 112q-6 8-2 18M132 112q6 8 2 18" />
      </g>
    ),
  },
  // Grass grown wild, and the snail that lives in it.
  草: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f8-leaf" d="M24 38C20 20 8 14-8 18 2 2 20 4 30 16 26 0 18-8 6-12c18-6 32 4 38 18 0-18 6-30 18-38 6 12 6 24 4 36 6-16 18-26 36-24-10 6-16 14-18 28 10-12 26-16 40-6-18 0-28 12-32 36Q62 20 24 38Z" />
        <path className="f8-leaf2" d="M38 28c-2-16-10-24-18-28 14 0 24 10 28 24ZM66 24c2-16 10-26 22-30-6 10-10 20-10 32Z" />
        <path className="f8-gold2" d="M95 2c0-18 26-18 26 0 0 14-18 16-18 2 0-8 10-8 10-1-2 6-6 3-5 1" />
        <path className="f8-sack" d="M121 4q12 0 14-10l5 3q-2 16-22 15h-26q2-10 12-9Z" />
      </g>
    ),
  },
  // A scarf that goes round once and then crosses the whole field.
  长: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="rig-red" d="M96 96c34-10 48 34 8 36-32 2-60-18-128-6l-4-15c62-14 98 8 126 8 20 0 14-20-6-10Z" />
        <path className="f8-l-white" style={{ strokeWidth: 5 }} d="M-8 112l3 12M20 112v12M50 116l-3 13M82 122l-2 11M118 108l8 10" />
        <path className="f8-l-red" style={{ strokeWidth: 3 }} d="M-26 112l-12-4M-24 119l-14 2M-22 126l-11 6" />
        <path className="rig-red" d="M25 90q35 18 70 0l5 13q-40 22-80 0Z" />
      </g>
    ),
  },
  // Ducking under the bar.
  低: {
    slot: 'around',
    size: 0.84,
    Item: () => (
      <g>
        <path className="f8-l-wood" style={{ strokeWidth: 8 }} d="M-16 130V8M136 130V8" />
        <rect className="cast-paper" x="-26" y="10" width="172" height="17" rx="7" />
        <path className="rig-red" d="M-8 11h17l-6 15h-17ZM28 11h17l-6 15H22ZM64 11h17l-6 15H58ZM100 11h17l-6 15H94Z" />
        <path className="cast-twinkles" d="M80-24l4 9 9 3-9 4-4 9-4-9-9-4 9-3Z" />
      </g>
    ),
  },
  // Shorts that stop almost as soon as they start.
  短: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f8-blue" d="M22 91q38 9 76 0l14 24q-22 8-44 4l-8-12-8 12q-22 4-44-4Z" />
        <path className="f8-white" d="M8 115q22 8 44 4l-2 8q-22 4-46-4ZM112 115q-22 8-44 4l2 8q22 4 46-4Z" />
        <path className="f8-wood2" d="M22 89q38 11 76 0l4 9q-42 12-84 0Z" />
        <rect className="rig-gold" x="52" y="93" width="16" height="12" rx="3" />
        <path className="f8-l-white" style={{ strokeWidth: 2.6 }} d="M60 105v5M29 101l-8 10M91 101l8 10" />
        <path className="f8-l-red" style={{ strokeWidth: 5 }} d="M-2 132v-22M-2 110l-8 9M-2 110l8 9M122 132v-22M122 110l-8 9M122 110l8 9" />
      </g>
    ),
  },
  // Antlers. Somebody has already hung things on them.
  角: {
    slot: 'head',
    Skin: () => <path d="M44 28C28 18 24 8 24-2L4 2C-4 2-4-9 4-9L20-11C14-18 14-28 21-28S28-16 30-13C32-20 34-30 42-28S40-12 38-6C38 4 44 10 54 18ZM76 28c16-10 20-20 20-30l20 4c8 0 8-11 0-11l-16-2c6-7 6-17-1-17s-7 12-9 15c-2-7-4-17-12-15s2 16 4 22c0 10-6 16-16 24Z" />,
    Item: () => (
      <g>
        <path className="f8-l" d="M8 1v14M112 0v10" />
        <path className="rig-red" d="M-4 15h24l-4 20H0Z" />
        <circle className="rig-gold" cx="112" cy="17" r="8" />
      </g>
    ),
  },
  // Halfway up a ladder, not coming down.
  爬: {
    slot: 'back',
    size: 0.9,
    Back: () => (
      <g>
        <path className="f8-l-wood" style={{ strokeWidth: 9 }} d="M9 132V-28M111 132V-28" />
        <path className="f8-l-wood" style={{ strokeWidth: 7 }} d="M9-16h102M9 10h102M9 36h102M9 62h102M9 88h102M9 114h102" />
      </g>
    ),
    Item: ({ mood }) => (
      <g>
        {(mood === 'cheer' || mood === 'scared') && <path className="cast-grip" d="M3 54q6-5 13 0M104 54q6-5 13 0" />}
        <path className="f8-l" d="M36 128v8M84 128v8" />
      </g>
    ),
  },
  // A spirit level, the bubble dead in the middle.
  平: {
    slot: 'head',
    Item: () => (
      <g>
        <rect className="f8-gold" x="-22" y="-10" width="164" height="25" rx="6" />
        <path className="f8-stone2" d="M-22-4q0-6 6-6h8v25h-8q-6 0-6-6ZM142-4q0-6-6-6h-8v25h8q6 0 6-6Z" />
        <rect className="f8-lime" x="38" y="-5" width="44" height="15" rx="7.500" />
        <circle className="f8-white" cx="60" cy="2.500" r="6" />
        <path className="f8-l" d="M50-5v15M70-5v15M10 3h16M94 3h16" />
      </g>
    ),
  },
  // “Xanh” is one word for two colours: a palette with a blue and a green, and a brush that cannot choose.
  青: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="cast-board" d="M123 44c24-2 36 16 33 34s-22 32-36 26c-8-3-3-11-10-15s-20 2-21-13 11-30 34-32Z" />
        <path className="f8-blue" d="M111 56q14-6 17 6t-10 15-16-6 9-15Z" />
        <path className="f8-leaf" d="M139 70q14 2 13 14t-15 12-10-13 12-13Z" />
        <path className="f8-l-wood" d="M106 116l26-40" />
        <path className="f8-blue" d="M128 74q4-14 16-18 0 14-10 22Z" />
      </Hold>
    ),
  },
  // Hanging from a dandelion seed, feet off the ground.
  轻: {
    slot: 'head',
    size: 0.82,
    Item: () => (
      <g>
        <path className="f8-l" style={{ strokeWidth: 3.5 }} d="M60 8q-6-14 0-30" />
        <path className="f8-l" d="M60-22L24-30M60-22L30-48M60-22L48-58M60-22L72-58M60-22L90-48M60-22L96-30M60-22L40-12M60-22L80-12" />
        <g className="cast-paper"><circle cx="22" cy="-30" r="7" /><circle cx="30" cy="-48" r="8" /><circle cx="48" cy="-58" r="8" /><circle cx="72" cy="-58" r="8" /><circle cx="90" cy="-48" r="8" /><circle cx="98" cy="-30" r="7" /><circle cx="40" cy="-12" r="5" /><circle cx="80" cy="-12" r="5" /><circle cx="60" cy="-22" r="10" /></g>
        <path className="f8-wood2" d="M57-2q3-5 6 0l-3 12Z" />
        <path className="f8-l" d="M34 132v8M60 134v10M86 132v8" />
      </g>
    ),
  },
  // One domino goes, and then, and then.
  然: {
    slot: 'around',
    Item: () => {
      const tile = (x: number, turn: number) => (
        <g transform={`rotate(${turn} ${x + 8} 128)`}>
          <rect className="cast-paper" x={x} y="90" width="17" height="38" rx="3.500" />
          <path className="f8-l" d={`M${x + 3} 109h11`} />
          <g className="muc-dark"><circle cx={x + 8.5} cy="99" r="3" /><circle cx={x + 5} cy="117" r="2.500" /><circle cx={x + 12} cy="122" r="2.500" /></g>
        </g>
      )
      return (
        <g>
          {tile(-22, 0)}{tile(4, 0)}
          {tile(100, 26)}{tile(128, 50)}
          <path className="f8-l-red" d="M-12 78q14-18 34-12M17 58l8 8-10 5" />
        </g>
      )
    },
  },
  // A spotlight that follows one squid about: the special one.
  特: {
    slot: 'around',
    Back: () => (
      <g>
        <path className="f8-beam" d="M114-20l22 14-12 142H-18Z" />
        <ellipse className="f8-beam" cx="53" cy="134" rx="72" ry="10" />
      </g>
    ),
    Item: () => (
      <g>
        <g transform="rotate(38 128 -14)">
          <path className="f8-stone2" d="M116-32h24l6 30h-36Z" />
          <rect className="f8-stone" x="120" y="-40" width="16" height="9" rx="3" />
          <path className="f8-gold" d="M110-2h36q-6 10-18 10t-18-10Z" />
        </g>
        <path className="cast-twinkles" d={'M-8 20q2 10 11 12-9 2-11 12-2-10-11-12 9-2 11-12ZM140 62q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Z'} />
      </g>
    ),
  },
  // A shaker going, and the tip of a tongue out to check.
  味: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <path className="f8-pink" d="M62 84c8 0 14 3 13 9s-12 4-13-9Z" />
        <Hold mood={mood}>
          <g transform="translate(6 3) rotate(-62 118 76)">
            <path className="cast-glass" style={{ fill: 'var(--rig-cream)', fillOpacity: 1 }} d="M103 62h30l2 48q-17 9-34 0Z" />
            <path className="f8-clay" d="M102 82q16 7 32 0l1 28q-17 9-34 0Z" />
            <path className="cast-silver" d="M100 64q0-24 18-24t18 24Z" />
            <path className="f8-stone2" d="M99 60h38v8H99Z" />
            <g className="muc-dark"><circle cx="111" cy="52" r="2.400" /><circle cx="118" cy="47" r="2.400" /><circle cx="125" cy="52" r="2.400" /></g>
          </g>
          <g className="f8-clay"><circle cx="72" cy="56" r="3.500" /><circle cx="80" cy="44" r="3" /><circle cx="66" cy="44" r="2.500" /><circle cx="60" cy="56" r="2" /></g>
        </Hold>
      </g>
    ),
  },
  // A box of odds and ends: a ball, a spoon, a sock, an umbrella handle.
  物: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-l-steel" d="M134 96V54q0-12 12-12t10 12" />
        <path className="f8-l-wood" d="M112 96L102 60" />
        <ellipse className="f8-wood" cx="100" cy="52" rx="9" ry="12" />
        <path className="f8-teal" d="M112 64h14v22l12 8q-4 10-14 6l-12-10Z" />
        <circle className="f8-red" cx="139" cy="90" r="13" />
        <path className="f8-l-white" d="M130 86q8-6 17 0" />
        <path className="cast-board" d="M90 94h60l-6 36H96Z" />
        <path className="cast-board" d="M90 94l-12 10 14 6ZM150 94l12 10-14 6Z" />
        <path className="f8-l" d="M90 94h60l-6 36H96Z" />
      </Hold>
    ),
  },
  // A nest on the head, two mouths to feed.
  养: {
    slot: 'head',
    Item: () => (
      <g>
        {[36, 80].map((x, i) => (
          <g key={x} transform={`rotate(${i ? 10 : -10} ${x} 0)`}>
            <circle className="f8-gold" cx={x} cy="-6" r="15" />
            <g className="muc-dark"><circle cx={x - 6} cy="-10" r="2.500" /><circle cx={x + 6} cy="-10" r="2.500" /></g>
            <path className="f8-orange" d={`M${x - 7} -4l7-9 7 9-7 9Z`} />
            <path className="f8-l" d={`M${x - 7} -4h14`} />
          </g>
        ))}
        <path className="f8-wood" d="M6 6q54 14 108 0c-4 30-30 30-54 30S10 36 6 6Z" />
        <path className="f8-l-wood" style={{ strokeWidth: 3.5 }} d="M2 10q30 2 52 18M118 8Q86 12 58 30M20 26q40-8 84-10M-4 2l20 10M124 0l-22 14" />
      </g>
    ),
  },
  // The long-spouted can that cures a squeak.
  油: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-l" style={{ stroke: '#a93325', strokeWidth: 5 }} d="M100 94c-16-2-14 20 0 18" />
        <path className="f8-red" d="M98 90q14-10 30 0l6 24q-20 10-42 0Z" />
        <path className="cast-silver" d="M106 84h14v7h-14ZM114 85L148 50l5 4-31 35Z" />
        <path className="f8-gold" d="M113 100q8 10 0 13-8-3 0-13ZM153 62c5 8 6 10 6 13a6 6 0 0 1-12 0c0-3 1-5 6-13Z" />
      </Hold>
    ),
  },
  // A mortarboard with its tassel: brought up well, and not shy about it.
  育: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g transform="rotate(-8 60 10)">
        <path className="f8-blue" d="M30 6q30 16 60 0v22q-30 15-60 0Z" />
        <path className="f8-blue" d="M60-28L116-2 60 24 4-2Z" />
        <path className="f8-l" d="M60-28L116-2 60 24 4-2ZM30 11v17q30 15 60 0V11" />
        <path className="f8-l-gold" d="M60-3q40 0 46 10v28" />
        <circle className="rig-gold" cx="60" cy="-3" r="6" />
        <path className="f8-gold" d="M100 32h12l5 22q-11 6-22 0Z" />
      </g>
    ),
  },
  // A little garden, fenced, in bloom.
  园: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f8-l-leaf" d="M-12 100V76M132 100V70M12 100l-2-14" />
        <g className="f8-pink"><circle cx="-12" cy="66" r="7" /><circle cx="-4" cy="75" r="7" /><circle cx="-12" cy="84" r="7" /><circle cx="-20" cy="75" r="7" /></g>
        <g className="f8-purple"><circle cx="132" cy="60" r="7" /><circle cx="140" cy="69" r="7" /><circle cx="132" cy="78" r="7" /><circle cx="124" cy="69" r="7" /></g>
        <g className="rig-gold"><circle cx="-12" cy="75" r="6" /><circle cx="132" cy="69" r="6" /><circle cx="10" cy="84" r="7" /></g>
        <path className="cast-paper" d="M-18 106h156v8H-18Z" />
        <path className="cast-paper" d="M-16 130V98l8-8 8 8v32ZM10 130V98l8-8 8 8v32ZM36 130V98l8-8 8 8v32ZM68 130V98l8-8 8 8v32ZM94 130V98l8-8 8 8v32ZM120 130V98l8-8 8 8v32Z" />
      </g>
    ),
  },
  // A shield held up, and a chick behind it.
  保: {
    slot: 'hand',
    size: 1.05,
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <circle className="f8-gold" cx="144" cy="66" r="13" />
        <circle className="muc-dark" cx="147" cy="63" r="2.500" />
        <path className="f8-orange" d="M155 65l9 4-9 5Z" />
        <path className="cast-silver" d="M90 64q25 10 50 0v26q0 30-25 46-25-16-25-46Z" />
        <path className="f8-blue" d="M98 76q17 6 34 0v15q0 20-17 32-17-12-17-32Z" />
        <path className="f8-red" d="M115 108c-20-12-10-28 0-16 10-12 20 4 0 16Z" />
      </Hold>
    ),
  },
  // A load of timber roped on his back.
  材: {
    slot: 'back',
    Back: () => (
      <g>
        {[-52, -30, 27, 50].map((a) => (
          <g key={a} transform={`rotate(${a} 60 100)`}>
            <rect className="cast-board" x="51" y="-8" width="18" height="116" rx="3" />
            <path className="cast-tick" fill="none" d="M60 4v30M55-1h10" />
          </g>
        ))}
      </g>
    ),
    Item: () => (
      <g>
        <path className="f8-l-red" style={{ strokeWidth: 6 }} d="M31 90q30 22 62 6" />
        <path className="f8-l-red" d="M88 97l12 12M88 97l3 18" />
      </g>
    ),
  },
  // A picking pole with the ripe one already in the cup.
  采: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-l-wood" d="M104 126L138 12" />
        <path className="f8-pink" d="M141-20c12-7 27 4 18 18l-12 10c-20-6-20-23-6-28Z" />
        <path className="f8-l" style={{ stroke: '#d76d6a' }} d="M149-18q-5 9-1 20" />
        <path className="f8-leaf" d="M148-20q4-14 18-12-2 12-18 12Z" />
        <path className="f8-l-rope" style={{ strokeWidth: 3.5 }} d="M124-4q0 28 17 26 18 0 20-22M132 16l24-12M128 4l22 16M123-4l13 8" />
        <ellipse className="f8-l-steel" style={{ strokeWidth: 4 }} cx="142" cy="-3" rx="20" ry="4" transform="rotate(8 142 -3)" />
      </Hold>
    ),
  },
  // The bee: wings, feelers, and a jar of what it made.
  产: {
    slot: 'back',
    size: 0.85,
    Skin: () => (
      <g>
        <path d="M46 24C40 8 32 0 22-2l2-7c14 2 22 12 28 30ZM74 24c6-16 14-24 24-26l-2-7c-14 2-22 12-28 30Z" />
        <circle cx="22" cy="-7" r="7.500" /><circle cx="98" cy="-7" r="7.500" />
      </g>
    ),
    Back: () => (
      <g>
        <path className="f8-wing" d="M38 62C10 20-28 24-22 50c4 22 34 26 58 20ZM82 62c28-42 66-38 60-12-4 22-34 26-58 20Z" />
        <path className="f8-l" style={{ stroke: '#6d9ab8' }} d="M28 62Q4 52-12 44M92 62q24-10 40-18" />
        <path className="f8-gold" d="M30 92c-24 0-40 14-40 32 18 6 42-4 52-18Z" />
        <path className="muc-dark" d="M16 93l-14 34-9 0 14-32ZM32 98l-12 24-8 4 12-30Z" />
      </g>
    ),
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-gold2" d="M94 88q18-7 36 0c6 8 6 22-2 28q-16 7-32 0c-8-6-8-20-2-28Z" />
        <path className="cast-paper" d="M96 80h32v9H96Z" />
        <path className="f8-gold" d="M98 90h28v5c-5 0-3 12-8 12s-3-9-8-9-4 6-8 6-4-8-4-14Z" />
      </Hold>
    ),
  },
  // A factory roof for a hat, chimney going.
  厂: {
    slot: 'head',
    size: 1.08,
    Item: () => (
      <g>
        <path className="f8-clay" d="M84 2V-28h16V14Z" />
        <path className="f8-wood2" d="M81-33h22v8H81Z" />
        <g className="cast-paper"><circle cx="106" cy="-42" r="8" /><circle cx="119" cy="-49" r="10" /><circle cx="135" cy="-48" r="7" /></g>
        <path className="f8-clay" d="M4 36V4l30-20V4L64-16V4L94-16V4q10 0 20 6v26Q60 14 4 36Z" />
        <path className="f8-stone2" d="M2 4l32-22v7L2 11ZM34 4l30-22v7L34 11ZM64 4l30-22v7L64 11Z" />
        <path className="f8-gold" d="M17 12h13v10l-13 4ZM44 8h13v10l-13 1ZM70 8h13v11l-13-1ZM96 13h11v13l-11-4Z" />
      </g>
    ),
  },
  // A wooden column standing on its stone drum: what a house is put on.
  础: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f8-red" d="M106-18h30v128h-30Z" />
        <path className="f8-gold" d="M96-30h50v14H96Z" />
        <path className="f8-l" d="M106-16v126M136-16v126M96-30h50v14H96Z" />
        <path className="f8-stone" d="M100 100q21-7 42 0 18 14 6 28-27 10-54 0-12-14 6-28Z" />
        <path className="f8-l" d="M100 100q21-7 42 0 18 14 6 28-27 10-54 0-12-14 6-28ZM97 110q24 9 48 0" />
        <path className="f8-stone2" d="M84 128h74v16H84Z" />
        <path className="f8-l" d="M84 128h74v16H84Z" />
        <path className="f8-l-red" style={{ strokeWidth: 5 }} d="M72 116h16M88 116l-8-7M88 116l-8 7" />
      </g>
    ),
  },
  // He is the money box: the slot is on top and a coin is going in.
  存: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <circle className="rig-gold" cx="60" cy="-10" r="25" />
        <circle className="f8-l" style={{ stroke: '#a8741a', strokeWidth: 3 }} cx="60" cy="-10" r="18" />
        <path className="f8-gold2" d="M52-18h16V-2H52Z" />
        <path className="f8-white" d="M24 14q36-12 72 0-36 13-72 0Z" />
        <path className="muc-dark" d="M31 13q29-7 58 0-29 8-58 0Z" />
        <circle className="rig-gold" cx="112" cy="-4" r="11" /><path className="f8-gold2" d="M108-8h8v8h-8Z" />
        <path className="f8-l" d="M100-27l5 7M123-29l-3 9M10-22l8 6M20-34l4 7" />
      </g>
    ),
  },
  // The whole harvest in sheaves behind him.
  丰: {
    slot: 'back',
    size: 1.05,
    Back: () => (
      <g>
        {[-78, -55, -33, -11, 11, 33, 55, 78].map((a) => (
          <g key={a} transform={`rotate(${a} 60 96)`}>
            <path className="f8-l-gold" d="M60 96V0" />
            <path className="f8-gold" d="M60-30c9 8 11 22 0 34-11-12-9-26 0-34Z" />
            <path className="f8-l-gold" style={{ strokeWidth: 2.6 }} d="M60 10l-10-10M60 10l10-10" />
          </g>
        ))}
      </g>
    ),
    Item: () => (
      <g>
        <path className="f8-l-red" style={{ strokeWidth: 6 }} d="M26 92q34 20 68 0" />
        <path className="f8-l-red" d="M88 96l14 8M88 96l8 16" />
      </g>
    ),
  },
  // A square trellis, squares and nothing but squares.
  格: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f8-l-wood" d="M-16-12H136M-16 22H136M-16 56H136M-16 90H136M-16 122H136M-16-12v134M22-12v134M60-12v134M98-12v134M136-12v134" />
        <path className="f8-leaf" d="M-16-12c14-16 34-8 30 6-12 8-26 4-30-6ZM136 56c18-6 26 12 16 20-12 0-18-8-16-20ZM22 122c-18 8-32-4-28-16 14-2 24 4 28 16Z" />
        <circle className="rig-red" cx="134" cy="-10" r="7" />
      </g>
    ),
    Item: () => <path className="f8-l-wood" style={{ strokeWidth: 4 }} d="M22 100v26M98 100v26" />,
  },
  // Roots right out from under him: he is staying.
  根: {
    slot: 'around',
    size: 1.05,
    Item: () => (
      <g>
        <path className="f8-wood" d="M26 98q34 16 68 0c4 10 18 14 34 12 10-2 18 6 18 18-6-10-14-10-22-8-14 2-24 0-30-6 0 10 8 18 18 24-16 0-26-10-32-20-2 8 0 16 6 24-12-2-18-12-20-22-6 12-16 22-32 20 10-6 18-14 18-26-6 8-16 10-30 6-8-2-16 0-22 8 0-12 8-20 18-18 14 2 24-2 28-12Z" />
        <path className="f8-l-wood" style={{ strokeWidth: 3 }} d="M4 112l-10-12M118 110l8-14M30 130l-8 8M92 132l12 6M52 122v16" />
        <path className="f8-l" style={{ stroke: '#7d5028' }} d="M36 106q20 6 44 0M12 118q14-2 20-8M108 118q-14-2-18-8" />
      </g>
    ),
  },
  // Fruit of every kind, piled and balanced.
  果: {
    slot: 'head',
    Item: () => (
      <g>
        <circle className="f8-orange" cx="28" cy="12" r="18" />
        <path className="f8-pink" d="M94-4c14-6 26 8 18 22-6 10-18 14-26 8-12-12-6-30 8-30Z" />
        <g className="f8-purple"><circle cx="52" cy="4" r="10" /><circle cx="70" cy="4" r="10" /><circle cx="61" cy="17" r="10" /><circle cx="61" cy="-9" r="10" /></g>
        <path className="rig-red" d="M42-30c8-8 30-8 36 0 0 14-10 26-18 26s-18-12-18-26Z" />
        <path className="f8-leaf" d="M46-30l8-10 6 7 6-7 8 10q-14 5-28 0ZM28-6q-2-12 12-14 0 12-12 14ZM98-4q0-14 16-14-2 14-16 14Z" />
        <g className="f8-white"><circle cx="54" cy="-22" r="1.600" /><circle cx="66" cy="-22" r="1.600" /><circle cx="60" cy="-14" r="1.600" /></g>
        <path className="cast-paper" d="M-2 26h124q-10 12-62 12T-2 26Z" />
      </g>
    ),
  },
  // A bowl of rice, heaped, and one grain that got away.
  米: {
    slot: 'hand',
    size: 0.9,
    Item: ({ mood }) => (
      <g>
        <path className="cast-paper" d="M82 82c6-4 10 0 8 4s-10 2-8-4Z" />
        <Hold mood={mood}>
          <path className="f8-white" d="M92 92C90 62 142 58 144 92Z" />
          <path className="f8-l" d="M92 92C90 62 142 58 144 92M104 78l4 3M118 70l5 2M128 82l4-3M114 84l3 3" />
          <path className="f8-l-wood" style={{ strokeWidth: 4 }} d="M90 70l62 4M92 62l58 18" />
          <path className="f8-blue" d="M88 90h60c-2 22-14 30-30 30S90 112 88 90Z" />
          <path className="f8-l-white" style={{ strokeWidth: 4 }} d="M93 100q25 8 50 0" />
        </Hold>
      </g>
    ),
  },
  // A wall going up in front, lowest course first.
  基: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f8-clay" d="M-20 132V78h44v18h36v18h84v18Z" />
        <path style={{ fill: 'none', stroke: 'var(--rig-cream)', strokeWidth: 3 }} d="M-20 96h44M-20 114h80M2 78v18M-8 96v18M20 96v18M42 96v18M2 114v18M36 114v18M70 114v18M106 114v18" />
        <path className="cast-silver" d="M110 100l34-8-6 20-20 2Z" />
        <path className="f8-l-wood" d="M110 102l-4-12-12-4" />
      </g>
    ),
  },
  // A tower crane, mid-lift.
  建: {
    slot: 'head',
    size: 1.08,
    Item: () => (
      <g>
        <path className="f8-l-gold" style={{ strokeWidth: 6 }} d="M70 22v-70M84 22v-70M-10-34h152M10-48h104M-10-34l20-14M142-34l-28-14" />
        <path className="f8-l-gold" style={{ strokeWidth: 3 }} d="M70 14l14-14-14-14 14-14M10-48l14 14 14-14 14 14 18-14M84-48l15 14 15-14" />
        <path className="f8-gold2" d="M56 14h42v12q-21-6-42 0Z" />
        <path className="f8-stone2" d="M122-34h22v18h-22Z" />
        <path className="f8-l" d="M4-34v28M4-6l-12 8M4-6l12 8" />
        <path className="f8-clay" d="M-14 2h36v18h-36Z" />
      </g>
    ),
  },
  // Looking out of a banana, peel down all round.
  蕉: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f8-gold" d="M30 96C14 92 6 72-12 70c-8 30 12 56 44 58ZM90 96c16-4 24-24 42-26 8 30-12 56-44 58Z" />
        <path className="f8-gold" d="M20 88q14 14 40 14t40-14c4 30-12 46-40 46S16 118 20 88Z" />
        <path className="f8-white" d="M20 88q14 14 40 14t40-14l-3 12q-17 10-37 10t-37-10Z" />
        <path className="f8-l" style={{ stroke: '#b98a1c' }} d="M60 112v20M-10 74c4 28 18 46 42 50M130 74c-4 28-18 46-42 50" />
        <path className="f8-wood2" d="M54 131h12l-2 10h-8Z" />
      </g>
    ),
  },
  // Bitter melon, warts and all, one bite in and no further.
  苦: {
    slot: 'hand',
    size: 0.95,
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-l" style={{ stroke: '#2f7040', strokeWidth: 30 }} d="M108 108Q116 74 142 56" />
        <path style={{ fill: 'none', stroke: '#86bf4a', strokeWidth: 24, strokeLinecap: 'round' }} d="M108 108Q116 74 142 56" />
        <g className="f8-lime">
          {([[104, 96], [118, 98], [108, 82], [123, 84], [116, 70], [131, 73], [128, 58], [141, 64], [100, 108], [112, 110]] as const).map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" />)}
        </g>
        <path className="f8-l" style={{ stroke: '#3d8a45', strokeWidth: 2.4 }} d="M110 106q6-32 32-50" />
        <path className="f8-white" d="M160 44q-18-6-18 8-12-2-8 10 6 10 18 6 12-6 8-24Z" />
        <g className="f8-red"><circle cx="143" cy="58" r="3" /><circle cx="150" cy="55" r="3" /></g>
        <path className="f8-l-leaf" style={{ strokeWidth: 3.5 }} d="M108 122q-10 6-8 14" />
      </Hold>
    ),
  },
  // A basket of plums, each with its crease and its stalk.
  李: {
    slot: 'hand',
    size: 0.95,
    Item: ({ mood }) => (
      <Hold mood={mood}>
        {([[104, 87], [137, 87], [121, 70]] as const).map(([x, y]) => (
          <g key={x}>
            <circle className="f8-purple" cx={x} cy={y} r="17" />
            <path className="f8-l" d={`M${x + 3} ${y - 16}q-11 14-3 32`} />
            <path className="cast-glint" d={`M${x - 11} ${y - 2}q1-9 9-10`} />
          </g>
        ))}
        <path className="f8-l-leaf" d="M123 54q1-8 8-10" />
        <path className="f8-leaf" d="M129 48q14-14 30-2-14 14-30 2Z" />
        <path className="f8-sack" d="M90 96h62l-9 30q-22 7-44 0Z" />
        <path className="f8-l" d="M90 96h62l-9 30q-22 7-44 0ZM96 111h50" />
      </Hold>
    ),
  },
  // Tangled in hemp rope, with a long loose end.
  麻: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f8-l-rope" style={{ strokeWidth: 7 }} d="M20 40Q54 20 100 46M28 30q36 10 66 20M22 80q42 24 84 6M20 96q44-10 78 16M30 114q40-4 66-22M100 108c24 2 38 14 26 24s-26-14-4-22 28 0 26-10M22 84C0 82-12 96 0 104s22-6 8-14-24 8-20 20" />
        <path className="f8-l" style={{ stroke: '#7d5028', strokeWidth: 2 }} d="M38 30l4 6M62 33l2 7M82 40l-1 7M40 92l5 5M66 95l5 5M50 106l6-3M76 103l5-4" />
      </g>
    ),
  },
  // Her baby in a swaddle, dummy and all, rocked in the right arm.
  母: {
    slot: 'hand',
    size: 1.08,
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-pink" d="M80 96c-2-36 36-56 62-36s18 56-10 74-50 0-52-38Z" />
        <Mini x={112} y={82} s={0.5} />
        <path className="cast-paper" d="M82 90q28 24 60 0 2 36-24 48-34 4-36-48Z" />
        <path className="f8-l" d="M88 114q24 16 48-2" />
        <circle className="f8-teal" cx="112" cy="94" r="7.500" />
        <circle className="f8-white" cx="112" cy="94" r="3" />
      </Hold>
    ),
  },
  // A log across his shoulders, rings showing.
  木: {
    slot: 'back',
    size: 1.05,
    Back: () => (
      <g transform="rotate(-9 60 56)">
        <path className="f8-wood2" d="M-24 38h160v34H-24Z" />
        <ellipse className="f8-sack" cx="136" cy="55" rx="11" ry="17" />
        <ellipse className="f8-wood2" cx="-24" cy="55" rx="11" ry="17" />
        <path className="f8-l" style={{ stroke: '#8a5e2c' }} d="M136 46c-7 4-7 14 0 18s6-12 0-11-2 6 0 4" />
        <path className="f8-l" style={{ stroke: '#5a381a', strokeWidth: 3 }} d="M-16 48h26M106 62h20M-6 63h18" />
        <path className="f8-l-wood" d="M-4 39l-8-14" />
        <path className="f8-leaf" d="M-12 27q-16-2-14-16 14 0 14 16Z" />
      </g>
    ),
    Item: () => null,
  },
  // A hoe, with the clod still on it.
  农: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-l-wood" d="M104 126L134 36" />
        <path className="f8-stone2" d="M128 30q14-8 22 4l-6 36q-14 4-22-4l14-26Z" />
        <path className="f8-soil" d="M124 62q2-12 12-8 8-6 12 4 10 4 4 12-14 8-28-8Z" />
        <g className="f8-soil"><circle cx="150" cy="86" r="4" /><circle cx="134" cy="84" r="3" /></g>
      </Hold>
    ),
  },
  // A board on a stick, pointing somewhere.
  牌: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-l-wood" d="M108 120V54" />
        <rect className="cast-board" x="90" y="26" width="58" height="38" rx="5" />
        <path className="f8-red" d="M98 40h22v-8l20 13-20 13v-8H98Z" />
        <g className="f8-wood2"><circle cx="96" cy="32" r="2.500" /><circle cx="142" cy="32" r="2.500" /></g>
      </Hold>
    ),
  },
  // Three parcels stacked the way the character is.
  品: {
    slot: 'head',
    Item: () => (
      <g>
        {([[17, -2], [63, -2], [40, -38]] as const).map(([x, y], i) => (
          <g key={i}>
            <rect className="cast-board" x={x} y={y} width="40" height="34" rx="4" />
            <path className={i === 2 ? 'f8-red' : i ? 'f8-teal' : 'f8-blue'} d={`M${x + 15} ${y}h10v34h-10Z`} />
          </g>
        ))}
      </g>
    ),
  },
  // An apple on the head, and an arrow that nearly missed.
  苹: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f8-red" d="M60-22c10-10 34-6 34 16 0 18-14 30-22 30-6 0-8-4-12-4s-6 4-12 4c-8 0-22-12-22-30 0-22 24-26 34-16Z" />
        <path className="f8-wood2" d="M58-20q-2-12 6-18l4 3q-6 6-5 15Z" />
        <path className="f8-leaf" d="M66-30q12-12 24-4-12 10-24 4Z" />
        <path className="cast-glint" d="M36-4q2-10 10-13" />
        <path className="f8-l-wood" style={{ strokeWidth: 4 }} d="M-12-2h36M96-2h40" />
        <path className="cast-silver" d="M134-9l18 7-18 7Z" />
        <path className="rig-red" d="M-12-2l-14-10h10l12 10-12 10h-10Z" />
      </g>
    ),
  },
  // Cleaver, board and a carrot becoming coins.
  切: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <path className="cast-board" d="M62 118h88v14H62Z" />
        <path className="f8-orange" d="M66 118l8-14 30 4v10Z" />
        <path className="f8-l-leaf" d="M68 112l-12-4M70 106l-8-10" />
        <g className="f8-orange"><ellipse cx="128" cy="114" rx="5" ry="8" /><ellipse cx="141" cy="115" rx="5" ry="8" /></g>
        <Hold mood={mood}>
          <path className="f8-l-wood" style={{ strokeWidth: 8 }} d="M108 110V94" />
          <path className="cast-silver" d="M102 62h46q6 24-2 38h-34v-8h-10Z" />
          <circle className="f8-stone2" cx="139" cy="70" r="3.500" />
          <path className="cast-glint" d="M112 94h28" />
          <path className="f8-l" d="M152 58l8-6M154 74h10" />
        </Hold>
      </g>
    ),
  },
  // Three ducklings who think he is their mother.
  群: {
    slot: 'around',
    Item: () => (
      <g>
        {([[-12, 116, 1], [22, 126, 0.9], [118, 120, 1]] as const).map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
            <path className="f8-gold" d="M-18-4q-2 18 18 18t18-16q-6 6-12 2 8-18-8-20t-12 16q-2 4-4 0Z" />
            <path className="f8-orange" d="M5-12l13 3-12 6ZM-6 13h5v6h-8ZM5 13h5l3 6h-8Z" />
            <circle className="muc-dark" cx="-2" cy="-12" r="2.400" />
          </g>
        ))}
      </g>
    ),
  },
  // The wrong tin tipped over: green all the way down.
  绿: {
    slot: 'head',
    Item: () => (
      <g>
        <g transform="rotate(-14 60 6)">
          <path className="cast-silver" d="M36-24h48l8 42H28Z" />
          <path className="f8-l-steel" style={{ strokeWidth: 3.5 }} d="M32-4C10-30 40-44 60-40" />
          <path className="f8-leaf" d="M39-12h42l3 14H36Z" />
        </g>
        <path className="f8-leaf" d="M20 22Q60 0 100 14c10 8 10 18 8 30-2 10-10 9-10-2 0-8-4-10-8-8s0 16-8 16-6-18-12-18-4 8-10 8-6-12-12-12-2 20-12 22-6-20-12-18-2 22-10 24-10-24-4-40Z" />
        <g className="f8-leaf"><circle cx="8" cy="78" r="5" /><circle cx="112" cy="66" r="4" /></g>
      </g>
    ),
  },
  // The broad knife that clears the path.
  刀: {
    slot: 'hand',
    size: 1.05,
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="cast-silver" d="M104 90L112 22Q114 6 150-6L136 30 126 92Z" />
        <path className="f8-stone" d="M150-6L136 30 126 92h-7l9-64Z" />
        <path className="cast-glint" d="M111 78l6-50" />
        <path className="f8-wood2" d="M96 88h38v10H96Z" />
        <path className="f8-l-wood" style={{ stroke: '#7d5028', strokeWidth: 10 }} d="M113 98l-3 22" />
        <path className="f8-l-red" d="M108 123q-4 8-14 8M110 124q2 8-2 14" />
      </Hold>
    ),
  },
  // A phone, and hearts pouring out of it: the social network.
  社: {
    slot: 'hand',
    Item: ({ mood }) => {
      const heart = (x: number, y: number, r: number) => (
        <g>
          <circle className="f8-red" cx={x} cy={y} r={r} />
          <path className="f8-white" d={`M${x} ${y + r * 0.55}c${-r} ${-r * 0.55} ${-r * 0.55} ${-r * 1.4} 0 ${-r * 0.75} ${r * 0.55} ${-r * 0.65} ${r} ${r * 0.2} 0 ${r * 0.75}Z`} />
        </g>
      )
      return (
        <Hold mood={mood}>
          <rect className="f8-stone2" x="100" y="66" width="36" height="58" rx="8" />
          <rect className="f8-wing" x="104" y="73" width="28" height="42" rx="3" />
          <path className="f8-l" d="M109 82h18M109 90h18M109 98h11" />
          {heart(138, 42, 17)}{heart(110, 36, 10)}{heart(150, 74, 9)}
        </Hold>
      )
    },
  },
  // Supper on the head, lid half off.
  汤: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f8-l" style={{ stroke: 'var(--ink-3)', strokeWidth: 4 }} d="M34-18c-10-10 8-14-2-26M56-24c-10-10 8-14-2-24" />
        <path className="f8-l-wood" d="M78-4l24-36" />
        <path className="f8-clay" d="M14 0h92c0 24-14 34-46 34S14 24 14 0Z" />
        <path className="f8-l" style={{ stroke: '#8d3a22', strokeWidth: 8 }} d="M16 8C0 6 0 22 20 20M104 8c16-2 16 14-4 12" />
        <path className="f8-l-white" style={{ strokeWidth: 4 }} d="M22 14q38 10 76 0" />
        <path className="f8-wood2" d="M9-4h102v9H9Z" />
        <g transform="rotate(-13 46 -12)"><path className="f8-clay" d="M14-7q32-20 64 0Z" /><circle className="f8-wood2" cx="46" cy="-18" r="6" /></g>
      </g>
    ),
  },
  // A lollipop bigger than his head would allow.
  甜: {
    slot: 'hand',
    size: 0.85,
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path style={{ fill: 'none', stroke: 'var(--cast-edge)', strokeWidth: 9, strokeLinecap: 'round' }} d="M106 122l16-52" />
        <path style={{ fill: 'none', stroke: 'var(--rig-cream)', strokeWidth: 5, strokeLinecap: 'round' }} d="M106 122l16-52" />
        <circle className="f8-pink" cx="128" cy="46" r="31" />
        <path className="f8-l-white" style={{ strokeWidth: 6.5 }} d="M128 46c6-4 10 6 2 10s-18-4-14-14 22-14 28-2 0 30-18 32-32-14-26-30" />
        <path className="rig-red" d="M119 80l-14-8v18ZM119 80l16-4-4 16Z" />
      </Hold>
    ),
  },
  // A roast sweet potato split open, smelling for miles.
  香: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-purple" d="M94 100c-6-12 6-26 24-28s34-12 36 4-14 22-24 28-28 12-36-4Z" />
        <path className="f8-gold" d="M104 88c6-10 22-6 32-14s18-4 14 4-14 12-24 16-18 4-22-6Z" />
        <path className="f8-l" style={{ stroke: '#c98a1c' }} d="M112 88q10-2 18-8" />
        <path className="f8-l" style={{ stroke: '#d9822b', strokeWidth: 4 }} d="M128 66c-12-10 8-16-4-28M145 62c-10-10 8-14-1-26M108 70c-6-10-18-2-26-8" />
      </Hold>
    ),
  },
  // Ears like fans, a trunk and two tusks.
  象: {
    slot: 'around',
    size: 1.12,
    Skin: () => (
      <g>
        <path d="M36 34C14 14-28 22-26 54c2 34 28 44 56 24ZM84 34c22-20 64-12 62 20-2 34-28 44-56 24Z" />
        <path className="cast-pink" style={{ opacity: 0.55 }} d="M22 42c-20-12-38 0-34 18 4 16 18 22 34 12ZM98 42c20-12 38 0 34 18-4 16-18 22-34 12Z" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="cast-paper" d="M47 82c-4 16-16 24-28 22 8-4 12-14 16-24ZM73 82c4 16 16 24 28 22-8-4-12-14-16-24Z" />
        <path className="f8-trunk" d="M50 71q10-6 20 0c-2 18-4 32 8 38 6 3 12-2 10-9l10-3c8 16-6 32-22 28-22-6-28-28-26-54Z" />
        <path className="f8-l" style={{ stroke: 'var(--muc-line)', opacity: 0.6 }} d="M54 86q7 3 13 0M54 97q7 3 12 0M58 109q6 1 10-3" />
      </g>
    ),
  },
  // A very full mosquito, and the plaster where it has been.
  血: {
    slot: 'around',
    Item: () => (
      <g>
        <g transform="rotate(38 42 34)"><rect className="f8-sack" x="24" y="28" width="36" height="13" rx="6" /><path className="cast-paper" d="M36 28h12v13H36Z" /></g>
        <path className="f8-wing" d="M124 4c-16-30 8-36 10-6ZM136 2c2-30 28-28 6 2Z" />
        <ellipse className="f8-red" cx="142" cy="20" rx="19" ry="13" transform="rotate(28 142 20)" />
        <path className="f8-l" style={{ stroke: '#8d2a22' }} d="M140 8l-6 23M150 13l-6 23" />
        <circle className="muc-dark" cx="120" cy="8" r="10" /><circle className="muc-white" cx="117" cy="6" r="3" />
        <path className="f8-l" d="M112 12L96 22M126 18l-6 20M136 32l-2 16M152 34l6 12" />
      </g>
    ),
  },
  // Ears of his own, a pink snout, and mud up to the hips.
  猪: {
    slot: 'around',
    Skin: () => <path d="M30 34C16 24 12 10 18 2c12 0 24 8 28 20ZM90 34c14-10 18-24 12-32-12 0-24 8-28 20Z" />,
    Item: () => (
      <g>
        <ellipse className="f8-snout" cx="60" cy="80" rx="15" ry="10.500" />
        <ellipse className="f8-snout-2" cx="54" cy="80" rx="2.800" ry="4" /><ellipse className="f8-snout-2" cx="66" cy="80" rx="2.800" ry="4" />
        <path className="f8-mud" d="M-12 122c0-12 20-9 26-17 8-9 20-1 30-7 11-6 20 6 32 1 13-5 18 6 28 8 9 2 26 4 26 15 0 9-28 12-71 12s-71-3-71-12Z" />
        <circle className="f8-mud" cx="26" cy="60" r="4.500" /><circle className="f8-mud" cx="96" cy="50" r="3.500" />
      </g>
    ),
  },
  // Caught: a claw from the machine has him by the tip.
  抓: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f8-l-steel" style={{ strokeWidth: 4 }} d="M60-48v24" />
        <path className="f8-l-steel" style={{ strokeWidth: 9 }} d="M54-20C24-18 14 4 30 26l12-4M66-20c30 2 40 24 24 46l-12-4M60-18v18" />
        <rect className="f8-red" x="42" y="-30" width="36" height="17" rx="6" />
        <circle className="rig-gold" cx="60" cy="-21.500" r="4.500" />
        <path className="f8-l" d="M26 132v10M60 134v12M94 132v10" />
      </g>
    ),
  },
  // Football boots, several sizes of feet.
  足: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f8-red" d="M16 102c12-4 22 0 26 8l12 6q10 10-2 16H-8q-18-2-14-16t38-14ZM104 102c-12-4-22 0-26 8l-12 6q-10 10 2 16h60q18-2 14-16t-38-14Z" />
        <path className="f8-l-white" style={{ strokeWidth: 4 }} d="M14 108l10 8M24 104l10 10M106 108l-10 8M96 104l-10 10M-20 126h74M66 126h74" />
        <circle className="cast-paper" cx="138" cy="86" r="17" />
        <path className="muc-dark" d="M138 78l8 6-3 9h-10l-3-9ZM124 76l7 1-6 9ZM152 76l-7 1 6 9Z" />
      </g>
    ),
  },
  // The family: all in the same red band, the little ones up top.
  族: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="rig-band" d="M31 45c16-7 42-7 58 0" />
        <g className="rig-tails"><path className="rig-red-2" d="m88 42 17-7c2 4 1 7-2 9l-13 3Z" /></g>
        <Mini x={31} y={6} s={0.44} band />
        <Mini x={89} y={6} s={0.44} band />
        <Mini x={60} y={-30} s={0.38} band />
      </g>
    ),
  },
  // A citizen's ID card, photo and chip, shown to anybody who will look.
  民: {
    slot: 'hand',
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <g transform="rotate(8 120 80)">
          <rect className="cast-paper" x="92" y="56" width="58" height="44" rx="7" />
          <path className="f8-blue" d="M93 69v-6q0-6 6-6h44q6 0 6 6v6Z" />
          <rect className="f8-wing" x="98" y="73" width="20" height="22" rx="3" />
          <path className="muc-dark" d="M108 75q8 6 8 12t-8 6-8-1-0-5 8-12Z" />
          <path className="f8-l" d="M125 77h18M125 85h18M125 93h10" />
          <circle className="rig-gold" cx="103" cy="63" r="4" />
          <path className="f8-l-white" d="M113 63h28" />
        </g>
      </Hold>
    ),
  },
  // A ruler down the back: nobody stands straighter.
  直: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f8-gold" d="M48-44h24v180H48Z" />
        <path className="f8-l" style={{ stroke: '#7d5028', strokeWidth: 3 }} d="M48-36h12M48-27h7M48-18h7M48-9h12M48 0h7" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f8-l-red" d="M26 94q34 16 68 0" />
        <path className="f8-gold" d="M48 122h24v18H48Z" />
      </g>
    ),
  },
  // An inchworm measuring the top of his head.
  虫: {
    slot: 'head',
    size: 0.8,
    Item: () => (
      <g>
        {WORM.map(([x, y], i) => <circle key={x} className={i % 2 ? 'f8-leaf' : 'f8-lime'} cx={x} cy={y} r="12" />)}
        <circle className="f8-lime" cx="96" cy="20" r="17" />
        <path className="f8-l-leaf" style={{ strokeWidth: 3.5 }} d="M90 6q-6-14-14-16M102 6q4-14 14-16" />
        <g className="rig-red"><circle cx="75" cy="-11" r="5" /><circle cx="117" cy="-11" r="5" /></g>
        <g className="muc-white"><circle cx="91" cy="17" r="5.500" /><circle cx="105" cy="19" r="5.500" /></g>
        <g className="muc-dark"><circle cx="92" cy="18" r="3" /><circle cx="106" cy="20" r="3" /></g>
        <path className="f8-l" d="M92 27q5 4 10 1" />
      </g>
    ),
  },
  // Half a melon for a helmet, the stalk still on.
  瓜: {
    slot: 'head',
    size: 0.86,
    Item: () => (
      <g transform="rotate(-7 60 30)">
        <path className="f8-rind" d="M14 46C12 6 34-14 60-14s48 20 46 60c-10 6-20 1-31 5-10 3-20 3-30 0-11-4-21 1-31-5Z" />
        <path className="f8-rind-2" d="M60-13v62M42-9C32 8 30 28 33 48M78-9c10 17 12 37 9 57" />
        <path className="f8-rind-2" d="M60-14c-2-10 6-14 14-12" />
      </g>
    ),
  },
  // A pod on the head, open, three in a row.
  豆: {
    slot: 'head',
    size: 0.8,
    Item: () => (
      <g transform="rotate(-10 60 14)">
        <path className="f8-leaf2" d="M-6 2Q60-8 134-22q-14 26-72 26Q14 8-6 2Z" />
        <g className="f8-lime"><circle cx="30" cy="0" r="17" /><circle cx="62" cy="-4" r="18" /><circle cx="95" cy="-10" r="16" /></g>
        <path className="cast-glint" d="M22-6q4-7 11-6M54-11q4-7 12-6M87-17q4-6 11-5" />
        <path className="f8-leaf" d="M-10 0Q50 22 138-26q-6 44-70 52Q12 30-10 0Z" />
        <path className="f8-l-leaf" d="M-10 0q-14-4-12-16t12-6" />
      </g>
    ),
  },
  // Two trees make a wood.
  林: {
    slot: 'head',
    size: 1.05,
    Item: () => (
      <g>
        <Pine x={31} y={28} w={50} h={68} c="f8-leaf2" />
        <Pine x={90} y={28} w={46} h={60} c="f8-leaf" />
      </g>
    ),
  },
  // Three great firs crowding round, and him peering out between.
  森: {
    slot: 'around',
    size: 1.1,
    Item: () => (
      <g>
        <Pine x={0} y={134} w={52} h={104} c="f8-leaf2" />
        <Pine x={122} y={134} w={56} h={122} c="f8-leaf2" />
        <Pine x={60} y={138} w={70} h={48} c="f8-leaf" />
      </g>
    ),
  },
  // One leaf held over the head, the way you do when it pours.
  叶: {
    slot: 'hand',
    size: 0.9,
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-l-leaf" style={{ strokeWidth: 6 }} d="M109 118Q126 50 82-6" />
        <path className="f8-leaf" d="M-10 24C-6-18 40-40 76-30c34-10 62 16 66 44-16-8-26-6-34 2-10-12-24-10-34 0-12-10-28-10-36 2-10-10-26-6-48 6Z" />
        <path className="f8-l-white" style={{ strokeWidth: 3, opacity: 0.6 }} d="M80-10Q50-20 16 4M80-10q-14-12-18-18M80-10Q64 0 58 10M80-10q22-10 40 4M80-10q14 6 18 16" />
      </Hold>
    ),
  },
  // Down the track in a cart of ore.
  矿: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f8-stone" d="M2 92l12-22 16 8 8 16ZM84 94l12-18 18-4 8 22Z" />
        <path className="f8-teal" d="M20 90l4-28 12 8v22ZM96 92l8-30 10 12-6 20Z" />
        <path className="f8-wood2" d="M-8 90h136l-12 34H4Z" />
        <path className="f8-l-steel" style={{ strokeWidth: 8 }} d="M-10 91h140" />
        <path className="f8-l-steel" style={{ strokeWidth: 4 }} d="M26 93l4 30M94 93l-4 30" />
        <g className="f8-stone2"><circle cx="28" cy="126" r="11" /><circle cx="92" cy="126" r="11" /></g>
        <g className="rig-gold"><circle cx="28" cy="126" r="4" /><circle cx="92" cy="126" r="4" /></g>
        <path className="f8-l" d="M-14 138h148M-22 104h-12M-24 116h-16" />
      </g>
    ),
  },
  // A sack of grain on the back, leaking a little.
  粮: {
    slot: 'back',
    size: 1.05,
    Back: () => (
      <g>
        <path className="f8-sack" d="M94 22c-4-10 0-16 6-20 6 6 14 6 22 0 4 6 4 14-2 20 24 14 36 44 28 68-8 20-48 24-66 4-14-20-8-54 12-72Z" />
        <path className="f8-l-red" d="M94 21q13 6 26 1" />
        <path className="f8-l-wood" style={{ strokeWidth: 3 }} d="M126 92V58M126 66l-9-8M126 66l9-8M126 78l-9-8M126 78l9-8" />
        <g className="f8-gold"><circle cx="138" cy="112" r="4" /><circle cx="128" cy="124" r="4" /><circle cx="142" cy="128" r="3.500" /><circle cx="116" cy="130" r="3.500" /></g>
      </g>
    ),
    Item: () => <path className="f8-l-rope" d="M97 34Q74 62 30 92" />,
  },
  // One milk tooth, on its last thread.
  牙: {
    slot: 'around',
    size: 0.78,
    Item: () => (
      <g>
        <path className="cast-paper" d="M97 58c7-5 11-1 15 0s9-4 15 1c7 6 2 17 0 25-1 7-3 13-7 13s-3-13-8-13-4 13-8 13-6-6-7-13c-2-8-7-20 0-26Z" />
        <path className="rig-red-line" fill="none" d="M97 62C86 60 74 74 66 84" />
      </g>
    ),
  },
  // A jade ring on a red cord.
  玉: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="f8-l-red" d="M24 84q16 26 70 18M96 84q6 8 2 14" />
        <path className="f8-jade" fillRule="evenodd" d="M76 108a24 24 0 1 0 48 0 24 24 0 1 0-48 0ZM92 108a8 8 0 1 0 16 0 8 8 0 1 0-16 0Z" />
        <path className="cast-glint" d="M84 104q2-11 12-14" />
        <path className="rig-red" d="M94 134h12l6 16H88Z" />
        <circle className="rig-gold" cx="100" cy="132" r="5" />
      </g>
    ),
  },
  // One sapling, roots bundled, tagged number one.
  棵: {
    slot: 'hand',
    size: 0.9,
    Item: ({ mood }) => (
      <Hold mood={mood}>
        <path className="f8-l-wood" d="M112 98V50" />
        <path className="f8-leaf" d="M112 62c-28 4-34-24-16-28-6-22 26-30 30-10 22-4 24 30-2 30 0 8-8 10-12 8Z" />
        <path className="f8-l-leaf" d="M112 56V40M112 50l10-8" />
        <path className="f8-sack" d="M96 94h32q4 28-16 28T96 94Z" />
        <path className="f8-l-red" style={{ strokeWidth: 3 }} d="M97 100h30M116 74l18 4" />
        <rect className="cast-paper" x="130" y="72" width="20" height="26" rx="3" transform="rotate(12 140 85)" />
        <path className="f8-l-red" style={{ strokeWidth: 3.5 }} d="M138 81l4-3-2 15" />
      </Hold>
    ),
  },
  // Watering what he has just put in.
  植: {
    slot: 'hand',
    Item: ({ mood }) => (
      <g>
        <path className="f8-soil" d="M128 130q18-22 40 0Z" />
        <path className="f8-l-leaf" d="M148 120v-16" />
        <path className="f8-leaf" d="M148 108q-16 2-16-12 14-2 16 12ZM148 106q0-16 16-14 0 14-16 14Z" />
        <Hold mood={mood}>
          <path className="f8-l-steel" style={{ stroke: '#3c6f99' }} d="M100 88q8-22 28-2" />
          <path className="f8-blue" d="M96 86h36v32q-18 7-36 0Z" />
          <path className="f8-blue" d="M130 100l22-18 6 8-26 24Z" />
          <path className="f8-l-white" d="M100 100h28" />
          <ellipse className="f8-stone2" cx="156" cy="85" rx="5" ry="9" transform="rotate(-38 156 85)" />
          <path className="f8-l" style={{ stroke: '#4d8ec4', strokeWidth: 3.5 }} d="M162 90q6 4 6 10M157 96q3 3 3 8" />
        </Hold>
      </g>
    ),
  },
  // Up out of the treasure chest, lid and all.
  宝: {
    slot: 'around',
    size: 0.9,
    Back: () => (
      <g>
        <path className="f8-wood2" d="M-6 92V60C-6 20 126 20 126 60v32Z" />
        <path className="f8-l-gold" style={{ strokeWidth: 6 }} d="M-6 92V60C-6 20 126 20 126 60v32M14 40v50M106 40v50" />
      </g>
    ),
    Item: () => (
      <g>
        <g className="rig-gold"><circle cx="14" cy="92" r="9" /><circle cx="30" cy="96" r="9" /><circle cx="94" cy="96" r="9" /></g>
        <path className="f8-teal" d="M100 84l8-10h14l8 10-15 16Z" />
        <path className="f8-wood" d="M-8 96h136v36H-8Z" />
        <path className="f8-gold" d="M-10 92h140v10H-10ZM8 102h11v30H8ZM101 102h11v30h-11Z" />
        <rect className="rig-gold" x="48" y="96" width="24" height="24" rx="5" />
        <path className="muc-dark" d="M57 106a3.500 3.500 0 1 1 6 0l2 9h-10Z" />
        <path className="cast-twinkles" d="M132 58l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" />
      </g>
    ),
  },
  // What the fertiliser did: a radish as big as its grower.
  肥: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f8-l-leaf" style={{ strokeWidth: 6 }} d="M130 76q-4-24-18-30M132 74q2-28 2-36M136 76q8-22 22-28" />
        <path className="f8-leaf" d="M112 52c-20 0-20-22-4-22 2-14 24-2 8 18ZM134 46c-16-14-6-32 6-22 14 2 6 20-6 22ZM154 54c0-20 22-22 20-8 8 14-12 18-20 8Z" />
        <path className="f8-white" d="M134 72c24-4 36 12 32 30-4 16-18 22-28 24l-6 10-2-10c-16-2-30-12-30-28 0-18 16-30 34-26Z" />
        <path className="f8-pink" d="M134 72c24-4 34 10 33 24-20-8-44-8-66 2-1-18 15-30 33-26Z" />
        <path className="f8-l" d="M110 108q8 2 14 0M144 112q8 0 14-4M122 120h10" />
      </g>
    ),
  },
}
