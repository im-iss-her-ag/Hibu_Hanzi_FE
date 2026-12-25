// Realm 7, Biển: what each of the ninety wears, carries or sits in. Box 120 x 130 as in soul/rig.tsx.
import { BODY } from '../../mascot/shape'
import type { FolkLook } from '../types'
import './d7.css'

/** A drop, tip at (x, y), belly of radius r below. */
const drop = (x: number, y: number, r: number) =>
  `M${x} ${y}c${r * 0.3} ${r * 0.8} ${r} ${r * 1.2} ${r} ${r * 2}a${r} ${r} 0 0 1 ${-2 * r} 0c0 ${-r * 0.8} ${r * 0.7} ${-r * 1.2} ${r} ${-r * 2}Z`
/** A four-pointed glint. */
const glint = (x: number, y: number, r: number) =>
  `M${x} ${y - r}q${r * 0.2} ${r * 0.8} ${r} ${r}q${-r * 0.8} ${r * 0.2} ${-r} ${r}q${-r * 0.2} ${-r * 0.8} ${-r} ${-r}q${r * 0.8} ${-r * 0.2} ${r} ${-r}Z`
/** A five-pointed star. */
const star = (x: number, y: number, r: number) =>
  `M${Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2
    const k = i % 2 ? r * 0.48 : r
    return `${(x + k * Math.cos(a)).toFixed(1)} ${(y + k * Math.sin(a)).toFixed(1)}`
  }).join('L')}Z`
const Glints = ({ at }: { at: readonly (readonly [number, number, number])[] }) => <path className="rig-gold" d={at.map(([x, y, r]) => glint(x, y, r)).join('')} />
const Grip = ({ d }: { d: string }) => <path className="cast-grip" d={d} />
/** The right arm reaching from the body to what it holds. */
const Hold = ({ to }: { to: string }) => <path className="cast-grip" d={`M93 90${to}`} />

const Sneaker = ({ at }: { at: string }) => (
  <g transform={at}>
    <path className="rig-red" d="M-13-8h10c3 5 7 6 12 7 8 1 10 6 8 10h-30Z" />
    <path className="f7-white f7-o" d="M-14 8h32c0 4-2 6-6 6h-22c-4 0-5-2-4-6Z" />
  </g>
)

/** A toy car, middle of its wheels at (x, y). */
const Toy = ({ x, y, c, w }: { x: number; y: number; c: string; w: number }) => (
  <g>
    <path className={c} d={`M${x - w * 0.3} ${y - 9}q2-10 8-10h${w * 0.3}q6 0 9 10h${w * 0.12}q4 0 4 4v7h${-w}v-8q0-3 4-3Z`} />
    <path className="f7-pale" d={`M${x - w * 0.17} ${y - 15}h${w * 0.26}l3 6h${-w * 0.33}Z`} />
    <circle className="f7-dark" cx={x - w * 0.27} cy={y + 2} r="5.500" />
    <circle className="f7-dark" cx={x + w * 0.27} cy={y + 2} r="5.500" />
  </g>
)

/** A little fish facing left, nose at (x, y). */
const Fry = ({ x, y, c, flip }: { x: number; y: number; c: string; flip?: boolean }) => (
  <g transform={`translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}`}>
    <path className={c} d="M-10 0c5-10 17-10 22-2l9-7v18l-9-7c-5 8-17 8-22-2Z" />
    <circle className="f7-dark" cx="-3" cy="-2" r="2" />
  </g>
)

const Squidlet = () => (
  <g>
    <path className="cast-ink-2" d={BODY} />
    <path className="cast-grip" d="M38 96l-7 18M54 102l-3 20M68 102l3 20M82 96l7 18" />
    <circle className="muc-white" cx="46" cy="64" r="11" /><circle className="muc-white" cx="76" cy="64" r="11" />
    <circle className="muc-dark" cx="42" cy="65" r="6" /><circle className="muc-dark" cx="72" cy="65" r="6" />
  </g>
)

export const DRAW: Readonly<Record<string, FolkLook>> = {
  // Legs going so fast they are a wheel of shoes.
  跑: {
    slot: 'around',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f7-le" d="M28 112a34 30 0 0 0 16 30M93 112a34 30 0 0 1-12 28M-20 98h24M-14 112h16" />
        <Sneaker at="translate(33 122) rotate(58)" />
        <Sneaker at="translate(62 139)" />
        <Sneaker at="translate(92 118) rotate(-62)" />
        <path className="f7-white f7-o" d="M-2 136c-10 2-16-6-10-12-4-9 9-14 13-7 8-5 16 5 9 10 3 7-5 11-12 9Z" />
      </g>
    ),
  },
  // Toes on the very edge: a ledge that stops right under it.
  边: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f7-slate" d="M-22 118h88l-6 9 5 10-8 14h-79Z" />
        <path className="f7-sand" d="M-23 111h90v10h-90Z" />
        <path className="rig-red" d="M55 111h12v10H55Z" />
        <path className="f7-slate" d="m74 118 9 2-2 9-9-3ZM84 137l7 1-3 7-6-3Z" />
        <path className="f7-le" d="M78 104v8M89 122v9" />
      </g>
    ),
  },
  // A little open car of its own.
  车: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f7-ld" d="M84 96l6-24 10-2" />
        <path className="rig-red" d="M-6 122v-14c0-8 6-10 14-10h16c4 0 6 6 12 6h50c6 0 8-10 14-10 16 0 28 10 28 22v6Z" />
        <path className="rig-gold" d="M112 104a7 6 0 1 0 14 3 7 6 0 0 0-14-3Z" />
        <circle className="f7-dark" cx="22" cy="127" r="15" /><circle className="cast-silver" cx="22" cy="127" r="5.500" />
        <circle className="f7-dark" cx="98" cy="127" r="15" /><circle className="cast-silver" cx="98" cy="127" r="5.500" />
      </g>
    ),
  },
  // One after another: a small one doing whatever it does.
  从: {
    slot: 'back',
    size: 0.95,
    Item: () => null,
    Back: () => (
      <g>
        <path className="f7-le" strokeDasharray="1 8" d="M96 66q18-14 32-4" />
        <g transform="translate(98 68) scale(.5)"><Squidlet /></g>
      </g>
    ),
  },
  // "You have arrived."
  到: {
    slot: 'head',
    Item: () => (
      <g>
        <g className="cast-bob">
          <path className="rig-red" d="M60 14C48-4 36-14 36-27a24 24 0 0 1 48 0c0 13-12 23-24 41Z" />
          <circle className="f7-white" cx="60" cy="-27" r="9" />
        </g>
      </g>
    ),
  },
  // A big knot tying two little ones to it.
  系: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="rig-red-line" d="M56 4C34 16 10 6 6 46M64 4c22 12 46 2 50 42" />
        <path className="rig-red" d="M60 2C46-4 32-30 44-34s18 16 16 28C58-18 64-38 76-34s-2 30-16 36Z" />
        <circle className="f7-coral" cx="60" cy="1" r="9" />
        <Fry x={2} y={54} c="f7-yellow" />
        <Fry x={118} y={54} c="f7-blue" flip />
      </g>
    ),
  },
  // A wind-up toy: off it goes.
  动: {
    slot: 'back',
    size: 0.9,
    Item: () => null,
    Back: () => (
      <g>
        <path className="cast-silver" d="M86 66h34v12H86Z" />
        <path className="rig-gold" fillRule="evenodd" d="M128 72c-16 0-20-34-4-34s20 26 4 34c16 8 12 34-4 34s-12-34 4-34ZM126 47c-5 0-5 14 1 17 7-3 6-17-1-17Zm1 33c-6 3-6 17-1 17s8-14 1-17Z" />
        <path className="f7-le" d="M140 36q8 8 7 20M141 108q8-8 7-20" />
      </g>
    ),
  },
  // Thrown, and already on its way back.
  回: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f7-le" strokeDasharray="7 8" d="M112 104c34-6 40-56 26-80C118-10 40-26 4 6-14 24-12 52-2 66" />
        <path className="f7-le" d="M-12 56l10 12 8-12" />
        <g transform="rotate(14 122 12)">
          <path className="cast-board" d="M96-8q28-8 50 6 8 6 4 24l-4 22q-10 6-14-2l1-24q-1-8-9-9l-26-3q-9-9-2-14Z" />
          <path className="rig-red-line" d="M108-7l-2 16M134 30l15 2" />
        </g>
      </g>
    ),
  },
  // A squeegee: one pull and it shines.
  净: {
    slot: 'hand',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f7-pale" d="M92 36 100-8l46 8-10 38q-22 4-44-2Z" opacity=".75" />
        <path className="f7-lwood" d="M108 112l12-66" />
        <path className="f7-teal" d="M96 40l50 8-2 11-50-8Z" />
        <Hold to="q8 10 17 13" />
        <Glints at={[[108, 14, 12], [132, 24, 8], [124, -6, 6], [-4, 30, 9]]} />
      </g>
    ),
  },
  // The last drop, and it is taking its time.
  渴: {
    slot: 'head',
    Item: () => (
      <g>
        <g transform="rotate(32 60 -10)">
          <path className="f7-glass" d="M46-44q14-4 28 0v26c0 6-8 8-8 14v8H54v-8c0-6-8-8-8-14Z" />
          <path className="rig-red" d="M46-38q14-4 28 0v12q-14 4-28 0Z" />
          <path className="f7-teal" d="M54 3h12v7H54Z" />
        </g>
        <path className="f7-blue" d={drop(36, 14, 6.500)} />
      </g>
    ),
  },
  // A rocket on the back.
  快: {
    slot: 'back',
    size: 0.9,
    Item: () => null,
    Back: () => (
      <g transform="rotate(14 112 70)">
        <path className="rig-red" d="M96 78 78 104v10l20-6ZM128 78l18 26v10l-20-6Z" />
        <path className="f7-yellow" d="M98 108q2 24 14 38 12-14 14-38Z" />
        <path className="f7-coral" d="M105 108q1 14 7 22 6-8 7-22Z" />
        <path className="cast-silver" d="M96 40c0-4 32-4 32 0v70H96Z" />
        <path className="rig-red" d="M96 42C96 16 106 2 112-4c6 6 16 20 16 46Z" />
        <circle className="f7-glass" cx="112" cy="54" r="8" />
      </g>
    ),
  },
  // "Come here, come here": one finger crooked, over and over.
  来: {
    slot: 'hand',
    Item: () => (
      <g>
        <g className="cast-held">
          {/* The crooked finger: drawn twice, so that it has an edge. */}
          <path fill="none" stroke="#8a7a62" strokeWidth="18" strokeLinecap="round" d="M126 70V34q-2-20-18-16-10 4-9 17" />
          <path fill="none" stroke="#fff6e6" strokeWidth="13" strokeLinecap="round" d="M126 70V34q-2-20-18-16-10 4-9 17" />
          <path className="cast-paper" d="M112 70c4-12 30-14 40-4s10 32-4 40-32 4-36-10c-10-2-12-12-4-14Z" />
          <path className="cast-print" d="M134 74q12-2 18 4M135 86q11-2 16 4M112 86q10-2 18 4" />
          <path className="rig-red" d="M116 104h36l-4 16h-28Z" />
        </g>
        <path className="f7-lc" d="M82 16q-4 16 4 28M86 44l-12-6M86 44l4-13" />
        <Hold to="q10 14 28 18" />
      </g>
    ),
  },
  // Inside, and very comfortable there.
  里: {
    slot: 'around',
    size: 1.05,
    Item: () => (
      <g>
        <path className="f7-teal" d="M60-24-20 134h40C2 100 8 86 24 78 44 56 54 28 60-2 66 28 76 56 96 78c16 8 22 22 4 56h40Z" />
        <path className="f7-pale" d="M60-10 48 16q8 0 12-14 4 14 12 14Z" />
        <path className="rig-gold-line" d="M8 76q10 8 20 1M92 77q10 7 20-1" />
        <path className="f7-lwood" d="M60-22v-16" />
        <path className="rig-red" d="M61-40l24 6-24 9Z" />
      </g>
    ),
  },
  // A house on its back and no hurry at all.
  慢: {
    slot: 'back',
    size: 1.05,
    Skin: () => (
      <g>
        <path className="cast-ink" d="M44 18 27-12l7-4 18 27ZM64 10l17-28 7 4-15 31Z" />
        <circle className="cast-ink" cx="29" cy="-15" r="8.500" /><circle className="cast-ink" cx="86" cy="-17" r="8.500" />
      </g>
    ),
    Item: () => null,
    Back: () => (
      <g>
        <path className="f7-sand f7-o" d="M106 22c26 0 40 24 40 50s-16 50-46 50H62V72c0-28 20-50 44-50Z" />
        <path className="f7-lwood" d="M104 74c6-6 17 0 14 9-4 12-24 10-26-6-2-20 19-32 34-22 18 12 14 46-10 54-12 4-28 2-38-4" />
      </g>
    ),
  },
  // A ticket bigger than its owner's patience.
  票: {
    slot: 'hand',
    size: 0.95,
    Item: () => (
      <g>
        <g transform="rotate(-16 118 74)">
          <path className="f7-yellow f7-o" d="M90 50h56v16a9 9 0 0 0 0 18v16H90V84a9 9 0 0 0 0-18Z" />
          <path className="f7-le" strokeDasharray="4 5" d="M130 53v45" />
          <path className="rig-red" d={star(111, 68, 10)} />
          <path className="rig-red-line" d="M100 87h22" />
        </g>
        <Hold to="q6 8 14 9" />
      </g>
    ),
  },
  // Steam with a whistle in it.
  汽: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f7-lwood" d="M38 0c0-34 44-34 44 0" />
        <path className="f7-teal" d="M32 20c-6-24 8-32 28-32s34 8 28 32q-28 8-56 0ZM86 6l18-20 8 5-20 30Z" />
        <path className="rig-gold" d="M52-14q8-6 16 0l-2 4H54ZM34 17q26 7 52 0l1 6q-28 8-54 0Z" />
        <g className="f7-white f7-o">
          <circle cx="113" cy="-22" r="7" /><circle cx="126" cy="-32" r="10" /><circle cx="139" cy="-44" r="6" />
        </g>
      </g>
    ),
  },
  // Bundle on a stick: off to somewhere else.
  去: {
    slot: 'back',
    size: 0.95,
    Item: () => null,
    Back: () => (
      <g>
        <path className="f7-lwood" d="M58 98 124 14" />
        <path className="rig-red" d="M122 14c-18-2-22-22-10-32 10-8 30-6 36 6s-4 26-20 26Z" />
        <path className="rig-red" d="M122 16l-4 20 12-12 14 6-10-18Z" />
        <g className="f7-white"><circle cx="118" cy="-9" r="3.500" /><circle cx="134" cy="-13" r="3.500" /><circle cx="131" cy="2" r="3.500" /></g>
        <path className="f7-le" d="M-22 112h20M-14 98h14M-18 126h12" />
      </g>
    ),
  },
  // One whole drop, worn as a hat.
  水: {
    slot: 'head',
    size: 0.8,
    Item: () => (
      <g>
        <path className="f7-blue" d="M64-42c6 20 40 36 40 62 0 16-10 22-20 16-8-5-14-4-24 0s-16-6-24-4c-12 6-22 0-20-14 3-28 38-30 48-60Z" />
        <path className="f7-lw" d="M32 14c0-12 9-21 18-27" />
        <circle className="f7-white" cx="30" cy="25" r="3.500" />
        <path className="f7-blue" d={drop(112, 40, 6)} />
        <path className="f7-blue" d={drop(10, 46, 4.500)} />
      </g>
    ),
  },
  // Flowers held out at the gate.
  送: {
    slot: 'hand',
    size: 0.95,
    Item: () => (
      <g>
        <g transform="rotate(14 114 90)">
          <path className="f7-lg" d="M112 88 98 52M113 88l5-42M114 88l20-32" />
          <g className="f7-coral"><circle cx="96" cy="48" r="11" /><circle cx="135" cy="52" r="11" /></g>
          <circle className="f7-pink" cx="118" cy="36" r="13" />
          <g className="f7-yellow"><circle cx="96" cy="48" r="4" /><circle cx="135" cy="52" r="4" /><circle cx="118" cy="36" r="4.500" /></g>
          <path className="f7-green" d="M104 66q-18-2-20-14 16-2 20 14ZM124 66q16-2 20 8-14 8-20-8Z" />
          <path className="cast-paper" d="M92 62l22 8 24-8-18 52h-10Z" />
          <path className="rig-red" d="M106 94l-12-7v15ZM120 94l12-7v15ZM106 90h14v9h-14Z" />
        </g>
        <Hold to="q8 10 18 10" />
      </g>
    ),
  },
  // One wheel, and it works fine.
  行: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f7-ls" d="M60 108v26M60 116v36M42 134h36M47 121l26 26M73 121l-26 26" />
        <circle fill="none" stroke="#46506a" strokeWidth="8" cx="60" cy="134" r="20" />
        <path className="rig-red-line" d="M60 134 46 142M60 134l14-8" />
        <path className="rig-red" d="M38 140h16v7H38ZM66 120h16v7H66ZM36 103q24 10 48 0 2 12-12 12H48q-14 0-12-12Z" />
        <circle className="rig-gold" cx="60" cy="134" r="4.500" />
      </g>
    ),
  },
  // A bus stop of its own.
  站: {
    slot: 'hand',
    Item: () => (
      <g>
        <path className="f7-ls" d="M116 130V12" />
        <path className="f7-slate" d="M102 126h28l4 8h-36Z" />
        <rect className="f7-deep f7-o" x="96" y="-30" width="42" height="44" rx="7" />
        <path className="f7-white" d="M103-20q0-4 4-4h20q4 0 4 4V2h-28Z" />
        <path className="f7-deep" d="M107-19h20v10h-20Z" />
        <circle className="f7-dark" cx="109" cy="3" r="3.500" /><circle className="f7-dark" cx="125" cy="3" r="3.500" />
        <circle className="rig-gold" cx="108" cy="-3" r="2" /><circle className="rig-gold" cx="126" cy="-3" r="2" />
        <Hold to="q10 12 24 10" />
      </g>
    ),
  },
  // Up on stilts, one long step at a time.
  走: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f7-lwood" d="M6 66 33 150M114 66 100 146" />
        <path className="f7-wood f7-o" d="M20 120h26l-4 11H24ZM84 116h26l-4 11H88Z" />
        <path className="rig-red" d="M27 148h13v7H27ZM94 144h13v7H94Z" />
        <circle className="cast-ink" cx="12" cy="98" r="8" /><circle className="cast-ink" cx="108" cy="98" r="8" />
      </g>
    ),
  },
  // Takes everything along.
  带: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="f7-lwood" d="M26 82c14 24 54 24 68 0" />
        <path className="f7-le" d="M36 93 20 104M52 100v14M74 99l6 15M88 91l20 6" />
        <circle className="f7-teal f7-o" cx="12" cy="114" r="15" /><path className="rig-gold" d="M7 93h11v9H7Z" />
        <path className="f7-ly" d="M52 118v20h8M52 130h6" /><circle className="f7-ly" cx="52" cy="112" r="6" />
        <path className="cast-silver" d="M76 116q10-4 12 8t-8 10q-6 0-7-8l-2-4ZM82 132l6 16-5 2-6-17Z" />
        <path className="rig-red" d="M100 96h24l4 30q-16 8-32 0Z" /><path className="rig-gold-line" d="M104 96q8-16 16 0M97 108h30" />
      </g>
    ),
  },
  // Pouring, pot tipped right over.
  倒: {
    slot: 'hand',
    Item: () => (
      <g>
        <path className="f7-lb" d="M141 66q12 18 6 56" />
        <g transform="rotate(38 114 62)">
          <path className="f7-lwood" d="M98 50c-22-4-22 30 2 28" />
          <path className="f7-coral" d="M96 62c0-28 40-28 40 0 0 16-8 22-20 22s-20-6-20-22ZM132 58l20-12 5 8-22 20Z" />
          <path className="rig-gold" d="M106 38h20v7h-20Z" /><circle className="rig-gold" cx="116" cy="34" r="5" />
        </g>
        <Hold to="q6 2 10-10" />
        <path className="cast-paper" d="M132 124h28q-2 22-14 22t-14-22Z" />
        <path className="f7-blue" d="M134 124q12-7 24 0-12 6-24 0Z" />
      </g>
    ),
  },
  // The scoop has left the cone.
  掉: {
    slot: 'around',
    size: 0.85,
    Item: () => (
      <g>
        <g transform="rotate(24 124 54)">
          <path className="cast-board" d="M108 40h32l-16 46Z" />
          <path className="cast-tick" fill="none" d="m114 48 18 14M134 48l-18 14" />
          <path className="f7-pink" d="M108 41q16-10 32 0-4 8-10 3-6 8-12 1-6 4-10-4Z" />
        </g>
        <path className="f7-pink" d="M128 136c-12 0-16-10-10-18 0-16 30-16 30 0 8 8 2 20-8 18-2 8-8 8-12 0Z" />
        <path className="f7-lw" d="M125 122q2-6 9-7" />
        <path className="f7-le" d="M118 88v16M132 90v18M146 96v12" />
      </g>
    ),
  },
  // A whole sea rolling up behind.
  海: {
    slot: 'back',
    size: 1.12,
    Item: () => null,
    Back: () => (
      <g>
        <path className="f7-deep" d="M-26 132C-30 62 0-4 56-30c40-18 82 0 84 30 1 14-14 20-24 12-6-6-2-16 8-14-8-16-38-12-40 8 0 14 14 20 26 16 30 14 40 62 38 110Z" />
        <path className="f7-blue" d="M-14 132C-18 76 6 22 52-6c-18 24-18 46-8 62C20 66 2 92 4 132Z" />
        <g className="f7-white"><circle cx="58" cy="-31" r="7" /><circle cx="80" cy="-37" r="9" /><circle cx="103" cy="-36" r="7" /><circle cx="122" cy="-27" r="8" /><circle cx="137" cy="-9" r="6" /></g>
      </g>
    ),
  },
  // A river round its neck, one paper boat on it.
  河: {
    slot: 'neck',
    size: 0.95,
    Item: () => (
      <g>
        <path fill="none" stroke="#62bcd9" strokeWidth="17" strokeLinecap="round" d="M28 86c16 18 48 16 64 2 14-12 32 0 26 16s-28 8-30 20 10 18 28 14 30 2 32 8" />
        <path className="f7-lw" d="M40 98q6 4 12 4M72 101l10-4M108 92q8 4 7 11M90 128q4 7 14 8" />
        <path className="cast-paper" d="M118 76h38l-9 14h-19ZM137 56l12 20h-24Z" />
      </g>
    ),
  },
  // Sitting in a still pond, a duck for company.
  湖: {
    slot: 'around',
    size: 1.05,
    Item: () => (
      <g>
        <ellipse className="f7-sand f7-o" cx="60" cy="122" rx="86" ry="27" />
        <ellipse className="f7-blue" cx="60" cy="121" rx="75" ry="20" />
        <path className="f7-lw" d="M16 118h20M54 133h24M30 130h8" />
        <path className="f7-green" d="M2 122a14 7 0 1 0 14-7l-2 7Z" />
        <path className="f7-yellow f7-o" d="M96 116q-2-12 10-12-6-18 10-20t14 16q14 0 18-10 4 30-22 34-24 2-30-8Z" />
        <path className="f7-coral" d="m105 89-13 3 12 6Z" />
        <circle className="f7-dark" cx="115" cy="91" r="2.800" />
      </g>
    ),
  },
  // In a kayak, paddle across both hands.
  划: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f7-coral" d="M-28 112q88 14 176 0-24 34-88 34t-88-34Z" />
        <path className="rig-gold-line" d="M-14 120q74 13 148 0" />
        <path className="f7-lwood" d="M-14 78 134 116" />
        <path className="f7-yellow f7-o" d="M-12 80c-10 6-26-2-28-18-2-10 6-18 14-16 16 4 24 22 14 34ZM132 114c10-6 26 2 28 18 2 10-6 18-14 16-16-4-24-22-14-34Z" />
        <circle className="cast-ink" cx="15" cy="86" r="8" /><circle className="cast-ink" cx="102" cy="108" r="8" />
        <path className="f7-lb" d="M-30 144q12-8 24 0t24 0M96 148q12-8 24 0t24 0" />
      </g>
    ),
  },
  // Catches anything that comes its way.
  接: {
    slot: 'hand',
    Item: () => (
      <g>
        <path className="f7-wood" d="M104 112c-16-8-18-28-8-38 6-4 10 2 10 8-4-16-2-30 8-30 8 0 8 12 8 20 2-14 6-22 14-20s6 14 2 24c6-10 12-12 16-8s0 14-6 22c8-4 14 0 10 8-8 16-30 22-54 14Z" />
        <path className="f7-wood-2" d="M106 98c6-14 26-14 32-2-4 12-24 14-32 2Z" />
        <circle className="f7-white f7-o" cx="124" cy="88" r="13" />
        <path className="rig-red-line" d="M116 79q7 9 0 18M132 79q-7 9 0 18" />
        <path className="f7-le" d="M136 70l16-18M124 68l8-22M141 82l18-10" />
      </g>
    ),
  },
  // Propped against a post, going nowhere.
  靠: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f7-wood" d="M112 8c0-8 28-8 28 0v140h-28Z" />
        <path className="f7-wood-2" d="M112 8c0 8 28 8 28 0 0-8-28-8-28 0Z" />
        <path className="cast-tick" fill="none" d="M120 30v26M132 88v30M118 108v20" />
        <path className="f7-lc" d="M111 66q15 7 30 0M111 75q15 7 30 0" />
        <path className="f7-pink f7-o" d="M90 48q14 8 28-2-8 28 0 56-14-10-28-2 8-26 0-52Z" />
      </g>
    ),
  },
  // Pulled out as wide as it goes.
  拉: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f7-sand f7-o" d="M-10 92 2 98l12-6 12 6 12-6 12 6 10-6 10 6 12-6 12 6 12-6 12 6 12-6v32l-12 6-12-6-12 6-12-6-12 6-10-6-10 6-12-6-12 6-12-6-12 6-12-6Z" />
        <path className="f7-le" d="M2 98v32M26 98v32M50 98v32M70 98v32M94 98v32M118 98v32" />
        <path className="rig-red" d="M-30 86h20v46h-20ZM130 86h20v46h-20Z" />
        <g className="f7-white"><circle cx="-20" cy="96" r="3.500" /><circle cx="-20" cy="109" r="3.500" /><circle cx="-20" cy="122" r="3.500" /><circle cx="140" cy="96" r="3.500" /><circle cx="140" cy="109" r="3.500" /><circle cx="140" cy="122" r="3.500" /></g>
        <circle className="cast-ink" cx="-10" cy="110" r="7.500" /><circle className="cast-ink" cx="130" cy="110" r="7.500" />
      </g>
    ),
  },
  // So far from here to there.
  离: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f7-le" d="M-18 32v-66M138 32v-66" />
        <path className="rig-red" d="M-18-34 8-25l-26 10Z" />
        <path className="f7-teal" d="m138-34-26 9 26 10Z" />
        <path className="f7-lc" strokeDasharray="7 8" d="M-6 2h132" />
        <path className="rig-red" d="m-16 2 17-10V12ZM136 2l-17-10V12Z" />
        <circle className="f7-le" cx="-18" cy="34" r="4" /><circle className="f7-le" cx="138" cy="34" r="4" />
      </g>
    ),
  },
  // One, two, three of them.
  辆: {
    slot: 'head',
    size: 0.85,
    Item: () => (
      <g>
        <Toy x={60} y={12} w={66} c="rig-red" />
        <Toy x={64} y={-16} w={52} c="f7-yellow" />
        <Toy x={57} y={-42} w={40} c="f7-teal" />
      </g>
    ),
  },
  // Weighing it up, one pan against the other.
  量: {
    slot: 'hand',
    Item: () => (
      <g>
        <path className="f7-lwood" d="M110 114V22" />
        <path className="rig-gold-line" d="M76 36 146 22M78 36 64 64M78 36l14 28M144 23l-12 46M144 23l14 46" />
        <circle className="rig-gold" cx="110" cy="21" r="7" />
        <path className="rig-gold" d="M60 63h36q-4 14-18 14t-18-14ZM128 69h34q-3 14-17 14t-17-14Z" />
        <path className="f7-coral" d="M68 63q0-14 10-14t10 14Z" />
        <path className="f7-teal" d="M134 69v-9h22v9Z" />
        <Hold to="q8 10 16 10" />
      </g>
    ),
  },
  // Hair that will not stop flowing.
  流: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f7-blue" d="M30 34C28 8 40-10 62-8c22 2 30 18 46 18s18-14 36-10c-10 4-12 12-6 16 6 2 12 0 14-4-2 18-16 24-28 20 6 8 18 10 28 6-8 16-34 16-44 4-2 14 8 28 22 30-22 10-40-6-42-26C78 24 60 16 30 34Z" />
        <path className="f7-lw" d="M42 6c12-12 30-6 40 4s22 14 34 8M74 18c10 4 14 18 26 24" />
        <path className="f7-blue" d={drop(148, 40, 5)} />
        <path className="f7-blue" d={drop(130, 70, 4)} />
      </g>
    ),
  },
  // Packed for a month on the road.
  旅: {
    slot: 'back',
    size: 0.95,
    Item: () => null,
    Back: () => (
      <g>
        <path className="f7-teal" d="M72 40c0-12 8-20 24-20h18c20 0 26 14 26 34v58c0 8-6 12-14 12H72Z" />
        <rect className="f7-sand f7-o" x="68" y="-2" width="78" height="24" rx="12" />
        <path className="rig-red-line" d="M88-2v24M126-2v24" />
        <path className="f7-coral" d="M112 70h24v30q-12 8-24 0Z" />
        <path className="f7-ls" d="M142 40v16" />
        <circle className="f7-slate f7-o" cx="145" cy="70" r="14" /><circle className="f7-dark" cx="145" cy="70" r="6" />
      </g>
    ),
  },
  // So full the lid will never shut.
  满: {
    slot: 'around',
    size: 1.05,
    Item: () => (
      <g>
        <g className="rig-gold"><circle cx="4" cy="103" r="10" /><circle cx="20" cy="94" r="10" /><circle cx="36" cy="104" r="11" /><circle cx="86" cy="102" r="11" /><circle cx="104" cy="93" r="10" /><circle cx="118" cy="104" r="10" /><circle cx="60" cy="108" r="11" /></g>
        <g className="f7-white f7-o"><circle cx="12" cy="86" r="6" /><circle cx="112" cy="80" r="7" /></g>
        <path className="f7-teal" d="m22 82 8-8 8 8-8 10Z" /><path className="rig-red" d="m92 80 7-8 8 8-8 9Z" />
        <path className="f7-wood" d="M-10 108h140l-6 36H-4Z" />
        <path className="rig-gold" d="M-12 106h144v9H-12ZM12 115h10v29H12ZM98 115h10v29H98ZM50 110h20v20H50Z" />
        <circle className="f7-wood-2" cx="60" cy="119" r="4" />
      </g>
    ),
  },
  // Met something head first.
  碰: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f7-pink" d="M42 16C34-6 40-30 62-30s28 24 16 46q-18-8-36 0Z" />
        <path className="cast-paper" d="m47-18 8-7 26 24-8 8ZM72-25l8 7-25 25-8-7Z" />
        <g className="rig-gold"><path d={star(18, -10, 11)} /><path d={star(102, -20, 9)} /><path d={star(112, 12, 7)} /></g>
      </g>
    ),
  },
  // Admiring itself, quite rightly.
  漂: {
    slot: 'hand',
    size: 0.95,
    Item: () => (
      <g>
        <g transform="rotate(16 124 62)">
          <path className="rig-gold" d="M119 82h10v34q-5 6-10 0Z" />
          <ellipse className="rig-gold" cx="124" cy="56" rx="26" ry="30" />
          <ellipse className="f7-pale" cx="124" cy="56" rx="19" ry="23" />
          <path className="f7-lw" d="M112 48q4-10 12-12" />
          <path className="f7-ld" d="M114 58q4-5 8 0M129 58q4-5 8 0M119 68q6 5 12 0" />
          <circle className="f7-coral" cx="124" cy="25" r="7" />
        </g>
        <Hold to="q6 8 16 10" />
        <Glints at={[[148, 24, 9], [142, 92, 6], [6, 20, 8]]} />
      </g>
    ),
  },
  // A diving mask, wiped spotless.
  清: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="f7-lc" d="M22 62H8M98 62h10" />
        <path fill="none" stroke="#f4c344" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" d="M76 92q34 4 36-28V-2q0-12 10-12" />
        <path className="rig-red" d="M118-24h16v18h-16Z" />
        <path className="cast-lens" d="M22 58c0-18 20-13 38-8 18-5 38-10 38 8s-6 26-22 26c-10 0-10-8-16-8s-6 8-16 8c-16 0-22-8-22-26Z" />
        <path fill="none" stroke="#ee7a68" strokeWidth="6.500" strokeLinejoin="round" d="M22 58c0-18 20-13 38-8 18-5 38-10 38 8s-6 26-22 26c-10 0-10-8-16-8s-6 8-16 8c-16 0-22-8-22-26Z" />
        <path className="f7-lw" d="M31 57q2-6 9-6M87 76q5-2 6-8" />
        <Glints at={[[108, 36, 10], [12, 42, 6]]} />
      </g>
    ),
  },
  // A full sail and the current behind it.
  顺: {
    slot: 'back',
    Item: () => null,
    Back: () => (
      <g>
        <path className="f7-lwood" d="M88 116V-26" />
        <path className="cast-paper" d="M90-20c40 14 66 50 62 112-18-10-40-10-62-4Z" />
        <path className="f7-coral" d="M90 6c28 8 48 22 57 40l3 22c-18-12-38-16-60-12Z" />
        <path className="rig-red" d="M88-26l30-7-10 9 10 9-30-3Z" />
        <path className="f7-ld" d="M-24 30h24M-18 46h14" />
      </g>
    ),
  },
  // Wherever the jellyfish goes.
  随: {
    slot: 'hand',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f7-le" d="M108 100q22-20 22-58" />
        <g className="cast-bob">
          <path className="f7-pink" d="M102 14c0-42 58-42 58 0q-7 8-15 0-7 8-14 0-7 8-14 0-7 8-15 0Z" />
          <path fill="none" stroke="#f4a9b4" strokeWidth="4" strokeLinecap="round" d="M110 20q-7 9 0 18M122 22q7 10 0 20M140 22q-7 10 0 20M152 20q8 9 1 18" />
          <path className="f7-lw" d="M111 4q3-13 16-17" />
          <path className="f7-ld" d="M122 5q4-4 8 0M138 5q4-4 8 0" />
        </g>
      </g>
    ),
  },
  // Red means stop.
  停: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f7-ls" d="M60 16V2" />
        <rect className="f7-dark" x="40" y="-54" width="40" height="62" rx="12" />
        <circle className="rig-red" cx="60" cy="-38" r="11" />
        <circle fill="#8a7440" cx="60" cy="-20" r="7" /><circle fill="#4f7354" cx="60" cy="-4" r="7" />
        <path className="f7-lc" d="M31-38H16M34-50 23-58M34-26l-11 8M89-38h15M86-50l11-8M86-26l11 8" />
      </g>
    ),
  },
  // Unblocks anything.
  通: {
    slot: 'head',
    Item: () => (
      <g transform="rotate(14 60 14)">
        <path className="f7-lwood" d="M60 0v-48" />
        <circle className="f7-wood" cx="60" cy="-48" r="6" />
        <path className="rig-red" d="M34 20c0-18 12-20 18-20v-8h16v8c6 0 18 2 18 20 0 7-52 7-52 0Z" />
        <path className="rig-red-line" d="M34 20q26 9 52 0" />
        <path className="f7-lw" d="M42 12q3-6 10-7" />
      </g>
    ),
  },
  // Shoving a boulder that started it.
  推: {
    slot: 'around',
    size: 1.05,
    Item: () => (
      <g>
        <path className="f7-slate f7-o" d="M92 82 112 60l26 2 16 22-2 28-18 20-28 2-18-22Z" />
        <path className="f7-le" d="m116 66-6 18 12 10M140 90l-12 4" />
        <Grip d="M86 84q10-8 20-4M86 96q10 8 20 8" />
        <circle className="cast-ink" cx="108" cy="80" r="7.500" /><circle className="cast-ink" cx="108" cy="104" r="7.500" />
        <g className="f7-white f7-o"><circle cx="0" cy="126" r="8" /><circle cx="-14" cy="129" r="6" /><circle cx="-25" cy="124" r="4" /></g>
      </g>
    ),
  },
  // This way. Definitely this way.
  往: {
    slot: 'head',
    Item: () => (
      <g transform="rotate(-6 60 -18)">
        <path className="f7-lwood" d="M54 14v-24" />
        <path className="f7-yellow f7-o" d="M6-38h90v-13l40 28-40 28V-8H6l12-15Z" />
        <path className="f7-le" d="m42-32 10 9-10 9M62-32l10 9-10 9M82-32l10 9-10 9" />
      </g>
    ),
  },
  // A thermometer nearly its own height.
  温: {
    slot: 'hand',
    size: 0.95,
    Item: () => (
      <g>
        <g transform="rotate(14 116 96)">
          <path className="f7-white f7-o" d="M108 2a9 9 0 0 1 18 0v78a18 18 0 1 1-18 0Z" />
          <circle className="rig-red" cx="117" cy="96" r="12" />
          <path fill="none" stroke="#c9362c" strokeWidth="7" strokeLinecap="round" d="M117 94V30" />
          <path className="f7-le" d="M126 14h-6M126 30h-6M126 46h-6M126 62h-6" />
        </g>
        <Hold to="q6 8 16 8" />
        <circle className="f7-yellow" cx="10" cy="4" r="10" />
        <path className="f7-ly" d="M10-14v-5M10 22v5M-8 4h-5M28 4h5M-3-9l-4-4M23-9l4-4" />
      </g>
    ),
  },
  // A duck ring, and off to play.
  游: {
    slot: 'around',
    size: 0.85,
    Item: () => (
      <g>
        <path className="f7-yellow f7-o" fillRule="evenodd" d="M60 82c42 0 72 12 72 28s-30 28-72 28-72-12-72-28 30-28 72-28Zm0 10c-24 0-42 6-42 13s18 13 42 13 42-6 42-13-18-13-42-13Z" />
        <path className="f7-yellow f7-o" d="M106 100c-4-16 8-20 8-28-10-10-6-30 12-30s22 18 12 28c0 14 2 24-6 34Z" />
        <path className="f7-coral" d="M138 58l20 4-18 10Z" />
        <circle className="f7-dark" cx="129" cy="55" r="3.500" />
      </g>
    ),
  },
  // Moving house, one chair at a time.
  搬: {
    slot: 'head',
    size: 1.05,
    Item: () => (
      <g transform="rotate(-6 60 10)">
        <path className="f7-lwood" d="M30 4v-44M90 4v-44M42 4v-30M78 4v-30M94 8l12 40M112 4l14 44M100 26l15-4M104 40l18-5" />
        <path className="f7-wood f7-o" d="M22 0h94v14H22Z" />
        <path className="cast-paper" d="M20-52h24q-1 14-12 14t-12-14Z" />
        <path className="f7-teal" d="M80-58h18l-4 18h-10Z" />
        <path className="f7-lg" d="M89-58q-8-10-2-16M90-60q10-4 14-12" />
      </g>
    ),
  },
  // Holds it up and will not let go.
  持: {
    slot: 'head',
    size: 1.05,
    Item: () => (
      <g>
        <Grip d="M10 62C2 40 2 14 10-4M110 62c8-22 8-48 0-66" />
        <path className="f7-ls" d="M-20-7h160" />
        <path className="f7-dark" d="M-26-30h16v46h-16ZM-38-21h12v28h-12ZM130-30h16v46h-16ZM146-21h12v28h-12Z" />
        <circle className="cast-ink" cx="10" cy="-6" r="8" /><circle className="cast-ink" cx="110" cy="-6" r="8" />
      </g>
    ),
  },
  // Plugged in and filling up.
  充: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f7-le" d="M92-16c30-2 38 18 38 40s4 28 14 34" />
        <path className="f7-white f7-o" d="M28-34h62v42H28ZM90-24h8v20h-8Z" />
        <g className="f7-green"><path d="M34-28h13v30H34ZM51-28h13v30H51ZM68-28h13v30H68Z" /></g>
        <path className="rig-gold f7-o" d="M62-46 46-12h12l-5 24 20-36H61l9-22Z" />
        <path className="f7-slate f7-o" d="M134 56h22v20q-11 10-22 0Z" />
        <path className="f7-ls" d="M140 80v12M150 80v12" />
      </g>
    ),
  },
  // Got there first: the gold.
  达: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="rig-red" d="M24 76 56 118l10-10-26-38Z" />
        <path className="f7-teal" d="M96 76 64 118l-10-10 26-38Z" />
        <circle className="rig-gold f7-o" cx="60" cy="126" r="23" />
        <path className="f7-white" d={star(60, 126, 13)} />
        <g className="f7-lg"><path d="M-2 40q-14 30 6 60M122 40q14 30-6 60" /></g>
        <g className="f7-green"><path d="M-6 52q-16-2-16-14 14 0 16 14ZM-10 74q-16 2-20-10 14-4 20 10ZM-6 96q-14 8-22-2 12-10 22 2ZM126 52q16-2 16-14-14 0-16 14ZM130 74q16 2 20-10-14-4-20 10ZM126 96q14 8 22-2-12-10-22 2Z" /></g>
      </g>
    ),
  },
  // Under the table, where nobody looks.
  底: {
    slot: 'around',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f7-wood" d="M-8 6h13v136H-8ZM115 6h13v136h-13Z" />
        <path className="f7-wood-2" d="M-22-8h164V8H-22Z" />
        <path className="rig-red" d="M14-10h92l-6 30-14-8-12 10-14-10-14 10-12-10-14 8Z" />
        <path className="cast-paper" d="M28-10q4-16 16-16t16 16ZM72-10v-22h18v22Z" />
        <path className="f7-le" d="M90-26q10 2 0 10" />
      </g>
    ),
  },
  // The alarm has been ringing for a while.
  赶: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g className="cast-bob">
        <path className="f7-ls" d="M44 6 36 16M76 6l8 10M60-42v-10" />
        <path className="rig-gold" d="M26-30c-6-14 14-30 24-18ZM94-30c6-14-14-30-24-18Z" />
        <circle className="rig-red" cx="60" cy="-16" r="29" />
        <circle className="f7-white" cx="60" cy="-16" r="21" />
        <path className="f7-ld" d="M60-30v14l11 7" />
        <path className="f7-lc" d="M20-16H6M22 0 10 6M100-16h14M98 0l12 6" />
      </g>
    ),
  },
  // Two high heels, clack clack.
  跟: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        {['', 'matrix(-1 0 0 1 120 0)'].map((at) => (
          <g key={at} transform={at || undefined}>
            <path className="rig-red" d="M49 110q10 8 6 24l-3 22h-5l-2-21q-10 2-17 14H-2q-14-3-8-13 7-7 24-9 12-8 17-22 8 10 18 5Z" />
            <path className="f7-lw" d="M-6 141q4-5 12-6" />
          </g>
        ))}
      </g>
    ),
  },
  // Round and round the middle.
  环: {
    slot: 'around',
    Item: () => (
      <g transform="rotate(-9 60 102)">
        <path fill="none" stroke="#ee7a68" strokeWidth="10" strokeLinecap="round" d="M-24 102c0 14 38 26 84 26s84-12 84-26" />
        <path fill="none" stroke="#f4c344" strokeWidth="10" strokeDasharray="14 18" d="M-24 102c0 14 38 26 84 26s84-12 84-26" />
      </g>
    ),
    Back: () => <path fill="none" stroke="#c9604f" strokeWidth="10" transform="rotate(-9 60 102)" d="M-24 102c0-14 38-26 84-26s84 12 84 26" />,
  },
  // Saving up, coin by coin: the household economy.
  济: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f7-pink f7-o" d="M36-4v18h12V2h24v12h12V-4c10-4 14-10 16-12h10v-16h-12c-4-8-10-12-16-14l2-14-18 10C40-46 24-34 24-22c0 8 4 14 12 18Z" />
        <circle className="f7-dark" cx="84" cy="-30" r="3" />
        <path className="f7-le" d="M50-40h18M24-24q-12-2-8-12" />
        <circle className="rig-gold f7-o" cx="55" cy="-60" r="11" />
      </g>
    ),
  },
  // Here, your turn.
  继: {
    slot: 'hand',
    Item: () => (
      <g>
        <g transform="rotate(34 124 74)">
          <path className="rig-red" d="M115 34q9-7 18 0v80q-9 7-18 0Z" />
          <path className="f7-white" d="M115 48h18v12h-18ZM115 74h18v12h-18Z" />
        </g>
        <Hold to="q6 8 14 6M170 30q-10 8-24 12" />
        <circle className="cast-ink" cx="145" cy="43" r="8.500" />
        <path className="f7-le" d="M132 6q14 4 20 14M-6 70h-18M-4 86h-14" />
      </g>
    ),
  },
  // Caught a cold, in the sea of all places.
  冒: {
    slot: 'neck',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f7-coral" d="M22 86q38 22 76 0l6 18q-44 24-88 0Z" />
        <path className="f7-coral" d="M26 98 4 128l20 8 20-28Z" />
        <path className="f7-lw" d="M34 96l-3 14M54 104l-1 15M76 103l2 15M94 95l4 13M14 118l18 9" />
        <path className="f7-blue" d={drop(67, 78, 4)} />
        <path className="f7-lb" d="M106 80l18-6M108 90l24 4M102 70l12-14" />
        <path className="f7-blue" d={drop(136, 62, 6)} />
        <path className="f7-blue" d={drop(146, 90, 5)} />
      </g>
    ),
  },
  // Sends the seahorse; stays in the dry office, so to speak.
  派: {
    slot: 'hand',
    Item: () => (
      <g>
        <g className="cast-bob">
          <path className="f7-yellow f7-o" d="M122 40c-4-18 8-30 22-28l20 4-2 10-18 2c14 10 16 34 2 46-8 8-8 18 2 20 10 0 10-14 2-14 12-8 22 10 8 22s-32 2-30-14c2-14 14-16 14-28-12-2-18-10-20-20Z" />
          <circle className="f7-dark" cx="140" cy="23" r="3.200" />
          <path className="f7-coral" d="M122 30l-10-6 8 14-10 4 12 6Z" />
          <path className="f7-wood f7-o" d="M134 52h22v18h-22Z" /><path className="rig-red-line" d="M140 40l6 12" />
        </g>
        <path className="f7-le" d="M90 24h18M84 44h22M96 62h14" />
        <Hold to="q10 2 14-8" />
      </g>
    ),
  },
  // Three stars out of five: so-so, the usual.
  般: {
    slot: 'hand',
    Item: () => (
      <g>
        <path className="f7-lwood" d="M109 108 118 62" />
        <g transform="rotate(8 122 40)">
          <rect className="cast-paper" x="86" y="14" width="72" height="50" rx="9" />
          <path className="rig-gold" d={star(100, 30, 10) + star(122, 30, 10) + star(144, 30, 10)} />
          <path className="f7-le" d={star(111, 51, 9) + star(133, 51, 9)} />
        </g>
        <Hold to="q6 8 16 10" />
      </g>
    ),
  },
  // Elbow deep in suds.
  洗: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f7-wood" d="M-6 102h132l-12 44H6Z" />
        <path className="f7-wood-2" d="M-2 114h124l-2 7H0ZM5 134h110l-2 7H7Z" />
        <g className="f7-white f7-o"><circle cx="-2" cy="102" r="10" /><circle cx="14" cy="96" r="13" /><circle cx="34" cy="103" r="10" /><circle cx="54" cy="105" r="8" /><circle cx="86" cy="101" r="12" /><circle cx="106" cy="95" r="14" /><circle cx="122" cy="104" r="9" /></g>
        <g className="f7-glass"><circle cx="130" cy="60" r="9" /><circle cx="-12" cy="70" r="7" /><circle cx="142" cy="38" r="5" /></g>
        <path className="f7-teal" d="M62 94h16v20q0 8 10 10t4 14q-10 6-22-4-8-6-8-14Z" />
      </g>
    ),
  },
  // Fanning itself, eyes shut.
  凉: {
    slot: 'hand',
    Item: () => (
      <g>
        <g className="cast-held">
          <path className="f7-teal f7-o" d="M108 100 64 54q20-22 50-22t46 20Z" />
          <path className="f7-pale" d="m108 100-32-55 18-10ZM108 100l8-68 20 4Z" />
          <path className="rig-gold-line" d="M108 100 76 45M108 100 94 35M108 100l8-68M108 100l28-64M64 54l44 46 52-48" />
          <circle className="rig-gold" cx="108" cy="101" r="5" />
        </g>
        <path className="f7-lb" d="M-24 46h30q10-2 8-10t-10-3M-28 62h20M-20 76h24q10 2 8 10" />
      </g>
    ),
  },
  // Out for a stroll, scattering a dandelion.
  散: {
    slot: 'hand',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f7-lg" d="M108 108q14-20 12-58" />
        <path className="f7-le" d="M120 46 98 34M120 46l-10-28M120 46l8-30M120 46l26-18M120 46l28 6M120 46l18 22" />
        <g className="f7-white f7-o"><circle cx="97" cy="33" r="6.500" /><circle cx="109" cy="16" r="6.500" /><circle cx="129" cy="13" r="6.500" /><circle cx="148" cy="26" r="6.500" /><circle cx="150" cy="53" r="6.500" /><circle cx="139" cy="70" r="6.500" /><circle cx="162" cy="-2" r="5" /><circle cx="140" cy="-24" r="4" /></g>
        <circle className="rig-gold" cx="120" cy="46" r="7" />
        <Hold to="q6 10 16 16" />
      </g>
    ),
  },
  // A castle of sand, and nobody may sneeze.
  沙: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f7-sand f7-o" d="M20 22 30 2h6v-32h6v7h6v-7h6v18h12v-30h7v7h6v-7h7v42h4l10 22q-20 8-50-8-16 14-30 8Z" />
        <path className="f7-wood-2" d="M55 2q6-10 12 0v10H55ZM39-14h6v9h-6ZM75-28h6v10h-6Z" />
        <path className="f7-le" d="M78-44v-14" />
        <path className="rig-red" d="m79-59 20 6-20 8Z" />
        <g className="f7-sand"><circle cx="8" cy="34" r="3.500" /><circle cx="112" cy="30" r="4" /><circle cx="106" cy="46" r="2.500" /></g>
      </g>
    ),
  },
  // A whole string of them holding hands.
  连: {
    slot: 'neck',
    Item: () => (
      <g>
        {[[-22, 86], [14, 108], [60, 116], [106, 108], [142, 86]].map(([x, y], i) => (
          <path key={x} className={i % 2 ? 'f7-yellow f7-o' : 'cast-paper'} d={`M${x} ${y - 16}c10 6 12 14 11 20l9-1v7l-12 2 5 14-8 2-5-10-5 10-8-2 5-14-12-2v-7l9 1c-1-6 1-14 11-20Z`} />
        ))}
        <path className="rig-red-line" d="M-6 93 0 100M28 112l18 4M74 116l18-4M120 100l8-8" />
      </g>
    ),
  },
  // A shoulder pole, a basket at each end.
  运: {
    slot: 'back',
    size: 1.08,
    Item: () => null,
    Back: () => (
      <g>
        <path className="f7-lwood" d="M-34 72q94-22 188 0" />
        <path className="f7-le" d="m-30 72-16 34M-30 72l18 34M150 72l-18 34M150 72l16 34" />
        <g className="f7-coral"><circle cx="-40" cy="103" r="9" /><circle cx="-22" cy="99" r="10" /></g>
        <path className="f7-green" d="M136 106q-2-22 14-22t18 22ZM146 90l-6-12 12 6 8-10v14Z" />
        <path className="cast-board" d="M-54 104h48l-8 30h-32ZM126 104h48l-8 30h-32Z" />
        <path className="cast-tick" fill="none" d="M-49 115h38M131 115h38M-30 104v30M150 104v30" />
      </g>
    ),
  },
  // Rubbing it out until there was never anything there.
  消: {
    slot: 'hand',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f7-ld" strokeDasharray="4 7" d="M124 44c10-18 28-18 36-4l14-12v32l-14-10" />
        <path fill="none" stroke="#2f74a8" strokeWidth="3" d="M124 44q4 10 14 13" />
        <circle className="f7-deep" cx="134" cy="38" r="2.500" />
        <g transform="rotate(34 112 84)">
          <rect className="f7-pink f7-o" x="100" y="58" width="26" height="52" rx="6" />
          <path className="f7-deep" d="M100 80h26v30q-13 6-26 0Z" />
          <path className="f7-white" d="M100 86h26v7h-26Z" />
        </g>
        <path className="f7-lc" d="M126 108h8M140 100l6 4M136 118l8 3" />
        <Hold to="q6 6 14 6" />
      </g>
    ),
  },
  // Still not finished: the roll goes on.
  续: {
    slot: 'hand',
    Item: () => (
      <g>
        <path className="cast-paper" d="M100 64h34v34l22 14-18 16 26 14-12 14-40-22 20-16-24-14-8-14Z" />
        <path className="f7-le" d="M108 76h18M108 86h18M114 100l20 10M126 130l22 12" />
        <circle className="f7-dark" cx="142" cy="156" r="2.800" /><circle className="f7-dark" cx="154" cy="160" r="2.800" /><circle className="f7-dark" cx="166" cy="161" r="2.800" />
        <rect className="f7-wood f7-o" x="92" y="54" width="50" height="14" rx="7" />
        <path className="f7-lwood" d="M88 61h-4M146 61h4" />
        <Hold to="q6-4 10-24" />
      </g>
    ),
  },
  // Cap on, goggles up, ready at the line.
  泳: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f7-coral" d="M27 46c-4-36 9-58 33-58s37 22 33 58q-33-18-66 0Z" />
        <path className="f7-lw" d="M60-10c-6 6-9 16-9 34M70-7c6 10 9 20 9 34" />
        <path className="f7-lwood" d="M28 32q32-10 64 0" />
        <g className="f7-glass"><ellipse cx="34" cy="28" rx="19" ry="14" /><ellipse cx="86" cy="28" rx="19" ry="14" /></g>
        <path className="f7-ly" d="M15 28Q2 30-8 46M105 28q13 2 20-10" />
        <path fill="none" stroke="#f4c344" strokeWidth="5" d="M15 28a19 14 0 1 0 38 0 19 14 0 1 0-38 0M67 28a19 14 0 1 0 38 0 19 14 0 1 0-38 0" />
      </g>
    ),
  },
  // Every drop goes into the funnel, so pay attention.
  注: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f7-lb" d="M112-66c-30-4-52 10-52 40" strokeWidth="7" />
        <path className="rig-gold f7-o" d="M22-30h76L68 4v12H52V4Z" />
        <ellipse className="f7-blue f7-o" cx="60" cy="-30" rx="38" ry="7" />
        <path className="f7-teal" d="M106-78h24v24h-24Z" transform="rotate(18 118 -66)" />
        <path className="f7-blue" d={drop(30, -54, 4.500)} /><path className="f7-blue" d={drop(86, -52, 3.500)} />
      </g>
    ),
  },
  // Three days in the same sock, on its head.
  脏: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f7-sand f7-o" d="M28 24c-2-24 18-34 38-30 24 2 36 14 40 34l8 30q2 16-14 16-14 0-14-16l-4-26q-4-10-14-10-20-4-40 2Z" />
        <path className="f7-lt" d="M87 36l25-6M90 50l25-6M36 2l4 20" />
        <path className="f7-wood" d="M58 0q14-6 18 6t-12 12q-12-4-6-18ZM96 58q12-4 14 8-4 10-14 6Z" />
        <path className="f7-lg" d="M20 0q-10-10 0-20t0-20M42-16q-8-8 0-16t0-16M122 14q-10-10 0-20t0-18" />
        <ellipse className="f7-dark" cx="90" cy="-28" rx="6" ry="4.500" />
        <path className="f7-glass" d="M88-32q-12-14-2-14t2 14ZM92-32q10-16 16-8t-16 8Z" />
      </g>
    ),
  },
  // The shower has been running since morning.
  澡: {
    slot: 'back',
    size: 0.95,
    Back: () => (
      <g>
        <path className="f7-ls" strokeWidth="8" d="M128 134V-20q0-24-26-24T78-28" />
        <path className="cast-silver" d="M58-14q2-20 20-20t22 18Z" />
        <path className="rig-gold f7-o" d="M122 40h12v18h-12Z" />
        <path className="f7-blue" d={drop(56, -8, 3.500) + drop(80, -6, 3.500) + drop(102, -8, 3.500) + drop(26, 22, 4) + drop(108, 26, 4) + drop(12, 52, 3.500)} />
      </g>
    ),
    Item: () => (
      <g className="f7-white f7-o">
        <circle cx="34" cy="36" r="10" /><circle cx="46" cy="21" r="12" /><circle cx="62" cy="12" r="13" /><circle cx="77" cy="22" r="11" /><circle cx="87" cy="37" r="9" />
      </g>
    ),
  },
  // A disguise that fools nobody.
  装: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="f7-lwood" strokeWidth="6" d="M28 65a16 16 0 1 0 32 0 16 16 0 1 0-32 0M60 65a16 16 0 1 0 32 0 16 16 0 1 0-32 0M28 62 10 56M92 62l18-6" />
        <path className="f7-wood-2" d="M26 48q8-16 30-6-16 0-30 6ZM94 48q-8-16-30-6 16 0 30 6Z" />
        <path className="f7-pink f7-o" d="M60 62c6 0 8 8 10 14 8 6 2 14-10 12-12 2-18-6-10-12 2-6 4-14 10-14Z" />
        <path className="f7-wood-2" d="M60 86c14-10 34-6 44 2 10 6 20 0 20-10 10 10 2 28-20 22-14 4-32-2-44-8-12 6-30 12-44 8-22 6-30-12-20-22 0 10 10 16 20 10 10-8 30-12 44-2Z" />
      </g>
    ),
  },
  // A stone bridge over the longest river there is.
  江: {
    slot: 'back',
    size: 1.08,
    Item: () => null,
    Back: () => (
      <g>
        <path className="f7-slate" d="M-36 124V84C-10 14 130 14 156 84v40h-22c0-32-20-42-34-42s-28 16-28 42H48c0-26-14-42-28-42s-34 10-34 42Z" />
        <path className="f7-le" strokeWidth="5" d="M-36 70C-10 0 130 0 156 70M-36 70v14M-10 40v14M22 23v14M60 17v14M98 23v14M130 40v14M156 70v14" />
        <path className="f7-lb" d="M-44 130q12-8 24 0t24 0M92 132q12-8 24 0t24 0t24 0" />
      </g>
    ),
  },
  // Frozen up to the chin, more or less.
  冰: {
    slot: 'around',
    size: 0.95,
    Item: () => (
      <g>
        <path fill="#bfe8f4" fillOpacity=".72" stroke="#5aa9c9" strokeWidth="3" strokeLinejoin="round" d="M-6 96 14 84l20 10 18-4 24 6 22-12 28 10 4 46-18 8H-2l-10-10Z" />
        <path className="f7-lw" d="M4 106v24M14 104v10M108 124l12-20" />
        <path className="f7-pale f7-o" d="m-6 96 8-26 10 16ZM114 90l12-30 6 34Z" />
        <path className="f7-lb" strokeWidth="3" d="M-20 40v20M-30 50h20M-27 43l14 14M-13 43l-14 14M138 20v16M130 28h16M132 22l12 12M144 22l-12 12" />
      </g>
    ),
  },
  // Sinking, anchor first, lost in thought.
  沉: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f7-lwood" d="M30 98q30 14 62 0 34-8 36 8" />
        <path fill="none" stroke="#46506a" strokeWidth="9" strokeLinecap="round" d="M128 108v44M112 118h32M104 136q4 20 24 20t24-20" />
        <circle fill="none" stroke="#46506a" strokeWidth="7" cx="128" cy="106" r="7" />
        <path className="f7-dark" d="m96 138 14-6 2 16ZM160 138l-14-6-2 16Z" />
        <g className="f7-glass"><circle cx="138" cy="72" r="7" /><circle cx="126" cy="50" r="5" /><circle cx="136" cy="30" r="9" /></g>
      </g>
    ),
  },
  // The towel never dries down here.
  湿: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f7-pale f7-o" d="M22 14c8-30 68-30 76 0l18 62q-10 8-22 0L84 30q-24-10-48 0L26 76q-12 8-22 0Z" />
        <path className="f7-lt" d="M9 60l22 7M14 46l22 7M111 60l-22 7M106 46l-22 7" />
        <path className="f7-blue" d={drop(14, 84, 5.500) + drop(108, 86, 5.500) + drop(2, 106, 4) + drop(122, 110, 4) + drop(60, 34, 3.500)} />
      </g>
    ),
  },
  // First on the reef to wear them.
  潮: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="f7-coral f7-o" d={star(41, 66, 25) + star(79, 66, 25)} />
        <path className="f7-dark" d={star(41, 66, 14) + star(79, 66, 14)} />
        <path className="f7-lw" d="M36 66l7-7M74 66l7-7" />
        <path className="rig-gold-line" strokeWidth="5" d="M22 62 6 54M98 62l16-8" />
        <Glints at={[[114, 32, 11], [8, 26, 8]]} />
      </g>
    ),
  },
  // A spring bubbling up on top.
  泉: {
    slot: 'head',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f7-lb" strokeWidth="7" d="M60 4v-44M60-34c-6-22-36-16-36 8M60-34c6-22 36-16 36 8" />
        <path className="f7-blue" d={drop(22, -20, 6) + drop(98, -20, 6) + drop(60, -62, 6.500) + drop(6, 6, 4) + drop(114, 6, 4)} />
        <path className="f7-slate f7-o" d="M24 16q0-14 14-14 6-10 22-6 18-6 24 6 14 0 14 14-6 10-20 6-16 8-34 0-16 4-20-6Z" />
      </g>
    ),
  },
  // Paddling where it barely covers the toes.
  浅: {
    slot: 'around',
    size: 0.76,
    Item: () => (
      <g>
        <path fill="#62bcd9" fillOpacity=".7" d="M-26 122h172l-6 10H-20Z" />
        <path className="cast-board" d="M-32 118h10l6 16h152l6-16h10l-8 26H-24Z" />
        <path className="f7-yellow f7-o" d="M128 46h18v86h-18Z" />
        <path className="f7-le" d="M128 60h9M128 74h6M128 88h9M128 102h6" />
        <path className="rig-red-line" strokeWidth="5" d="M122 120h30" />
        <path className="f7-lw" d="M-14 125h16M100 126h14" />
      </g>
    ),
  },
  // Wings and a propeller, cleared for take-off.
  航: {
    slot: 'back',
    Item: () => (
      <g>
        <path className="f7-ls" d="M60 8v-14" />
        <ellipse className="f7-coral" cx="40" cy="-8" rx="21" ry="6" /><ellipse className="f7-coral" cx="80" cy="-8" rx="21" ry="6" />
        <circle className="f7-dark" cx="60" cy="-8" r="6" />
      </g>
    ),
    Back: () => (
      <g>
        <path className="cast-silver" d="M60 62-30 76q-14 4-12 14l2 8 100-6 100 6 2-8q2-10-12-14Z" />
        <path className="rig-red" d="M-30 76q-14 4-12 14l2 8 16-1-2-22ZM150 76q14 4 12 14l-2 8-16-1 2-22Z" />
      </g>
    ),
  },
  // A pail of shells picked up one by one: treasure.
  贝: {
    slot: 'hand',
    size: 0.76,
    Item: () => (
      <g transform="translate(108 100) scale(1.22) translate(-108 -100)">
        <path className="f7-le" d="M94 100q22-38 46 0" />
        <path className="f7-pink f7-o" d="M96 100 88 80q6-14 18-8 8-10 18 0 14-4 14 10l-14 18Z" />
        <path className="f7-le" d="M108 98l-12-18M112 96l-2-22M118 96l12-16" />
        <ellipse className="f7-white f7-o" cx="133" cy="90" rx="9" ry="13" transform="rotate(30 133 90)" /><path className="f7-le" d="m129 99 9-18" />
        <path className="f7-teal" d="M90 98h54l-8 36h-38Z" />
        <path className="rig-gold" d="M87 95h60v8H87Z" />
        <path className="f7-lw" d="M106 114q10 10 20 0M116 109v14" />
        <path className="f7-pink f7-o" d="M8 124q-6-18 12-20t14 20q-13 8-26 0Z" />
        <Hold to="q8 6 16 8" />
        <Glints at={[[148, 66, 9], [84, 62, 6]]} />
      </g>
    ),
  },
  // Just caught and still flapping; horns borrowed from a sheep.
  鲜: {
    slot: 'hand',
    Skin: () => <path d="M42 22C22 22 4 10 8-6c3-14 24-16 28-4 3 10-10 16-14 8 3-2 6-2 5-6-2-4-11-1-9 5 2 10 18 14 30 8ZM78 22c20 0 38-12 34-28-3-14-24-16-28-4-3 10 10 16 14 8-3-2-6-2-5-6 2-4 11-1 9 5-2 10-18 14-30 8Z" />,
    Item: () => (
      <g>
        <g className="cast-tap">
          <path className="cast-silver" d="M106 100c-18-22-10-58 16-72 24 18 26 54 4 70l12 18-22-6-18 8Z" />
          <path className="f7-blue" d="M122 28c24 18 26 54 4 70 8-28 6-48-4-70Z" />
          <circle className="f7-white f7-o" cx="117" cy="46" r="7" /><circle className="f7-dark" cx="117" cy="45" r="3.500" />
          </g>
        <Glints at={[[148, 34, 10], [90, 40, 7], [144, 90, 6]]} />
        <Hold to="q6 10 18 10" />
      </g>
    ),
  },
  // A salted egg, cut in half: yolk and all.
  咸: {
    slot: 'hand',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f7-white f7-o" d="M124 40c18 0 32 30 32 48s-14 28-32 28-32-10-32-28 14-48 32-48Z" />
        <circle className="f7-coral" cx="124" cy="86" r="19" />
        <circle className="f7-yellow" cx="120" cy="82" r="9" />
        <g className="f7-pale f7-o"><path d="M138 8h13v13h-13zM112 16h9v9h-9zM158 34h9v9h-9z" /></g>
        <Hold to="q8 20 26 25" />
      </g>
    ),
  },
  // The last in line has the finest tail.
  尾: {
    slot: 'back',
    Item: () => null,
    Back: () => (
      <g className="cast-tail">
        <path className="f7-teal" d="M68 104c30 14 50-4 52-30 2-20-4-34-10-50 24 4 36 18 36 30 6-12 22-18 34-14-12 14-16 26-18 42-6 32-40 56-92 36Z" />
        <path className="f7-lw" d="M132 40q8 8 9 20M170 52q-8 8-12 20M108 104q14-6 22-18" />
      </g>
    ),
  },
  // A little more every day.
  渐: {
    slot: 'head',
    size: 0.8,
    Item: () => (
      <g>
        <path className="f7-lg" d="M30 24v-14M60 8v-32M94 24v-70" />
        <path className="f7-green" d="M30 12q-14 0-14-12 14-2 14 12ZM30 12q12-2 12-12-12-2-12 12ZM60-18q-20 0-22-18 20-4 22 18ZM60-18q18-2 20-18-18-4-20 18ZM94-38q-28 2-30-24 26-4 30 24ZM94-38q26 0 30-24-26-6-30 24Z" />
        <circle className="f7-coral" cx="94" cy="-58" r="10" /><circle className="f7-yellow" cx="94" cy="-58" r="4" />
      </g>
    ),
  },
  // Draws a stick: a winner, surely this time.
  抽: {
    slot: 'hand',
    size: 0.95,
    Item: () => (
      <g>
        <path className="f7-lwood" d="M106 68 98 32M114 68V30M128 68l10-34" />
        <path className="cast-board" d="M120-24h13v80h-13Z" transform="rotate(12 126 16)" />
        <circle className="rig-red" cx="135" cy="-20" r="10" />
        <path className="rig-red" d="M96 62h40l-4 54q-16 8-32 0Z" />
        <path className="rig-gold-line" d="M98 74h36M101 106h30" />
        <circle className="rig-gold" cx="116" cy="90" r="9" />
        <path className="f7-le" d="M152-12v-22M146-28l6-8 6 8" />
        <Hold to="q6 8 16 8" />
      </g>
    ),
  },
  // Laughing until it squirts.
  泪: {
    slot: 'eyes',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f7-lb" strokeWidth="8" d="M32 70C14 40-20 50-22 88M88 70c18-30 52-20 54 18" />
        <path className="f7-blue" d={drop(-22, 92, 8) + drop(142, 92, 8) + drop(-34, 62, 4.500) + drop(154, 62, 4.500) + drop(-4, 108, 4) + drop(124, 108, 4)} />
        <path className="f7-lw" strokeWidth="2.500" d="M26 62C14 52 0 52-8 58M94 62c12-10 26-10 34-4" />
      </g>
    ),
  },
}
