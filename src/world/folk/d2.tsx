// Realm 2, Xóm: what each of the ninety wears, carries or sits in. Box 120 x 130 as in soul/rig.tsx.
import type { ReactNode } from 'react'
import type { LookPart } from '../../mascot/cast/types'
import type { FolkLook } from '../types'
import './d2.css'

/** A thing in the right hand; when the face needs the hand, it is set down beside him. */
const Held = ({ free, children }: { free: boolean; children: ReactNode }) =>
  free ? <g>{children}<path className="cast-grip" d="M97 98c7-4 15-3 18 5" /></g> : <g transform="translate(12 18)">{children}</g>
const held = (draw: ReactNode) => ({ free }: LookPart) => <Held free={free}>{draw}</Held>
const hand = (draw: ReactNode, size?: number): FolkLook => ({ slot: 'hand', size, Item: held(draw) })
const Coin = ({ x, y, r = 11 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle className="rig-gold" cx={x} cy={y} r={r} />
    <rect className="f2-wood2" x={x - r / 4} y={y - r / 4} width={r / 2} height={r / 2} />
  </g>
)

/** A very small squid of his own kind. */
const Mini = () => (
  <g>
    <path className="cast-ink f2-rim" d="M60 5c6 0 10.5 5 16 14 12 19 21 33 21 52 0 22-16 34-37 34S23 93 23 71c0-19 9-33 21-52C49.5 10 54 5 60 5ZM44 21C33 15 19 19 13 31c-2 4 0 8 4 9 9 2 17 0 23-5ZM76 21c11-6 25-2 31 10 2 4 0 8-4 9-9 2-17 0-23-5Z" />
    <path className="cast-grip f2-fat" d="M42 100l-10 22M60 104v22M78 100l10 22M28 84 8 96M92 84l20 12" />
    <path className="muc-line" d="M32 66c3-10 18-10 21 0M67 66c3-10 18-10 21 0M49 83c5 9 17 9 22 0" />
    <ellipse className="muc-cheek" cx="32" cy="81" rx="9" ry="6" /><ellipse className="muc-cheek" cx="88" cy="81" rx="9" ry="6" />
  </g>
)

export const DRAW: Readonly<Record<string, FolkLook>> = {
  // A piggy bank riding on top, being fed.
  钱: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f2-pink" d="M38 16h11v14H38zM70 16h11v14H70z" />
        <ellipse className="f2-pink" cx="58" cy="6" rx="34" ry="21" />
        <path className="f2-pink" d="m72-10 14-12 2 19Z" />
        <ellipse className="f2-pink f2-e" cx="94" cy="7" rx="8" ry="11" />
        <path className="muc-dark" d="M92 3h4v5h-4zM77-1a3 3 0 1 0 .1 0Z" />
        <path className="f2-l-red f2-thin" d="M24 6q-12-4-8-12t7 0" />
        <Coin x={52} y={-22} r={12} />
        <path className="f2-l-wood" d="M40-12h26" />
      </g>
    ),
  },
  // Tea poured before you have even sat down.
  请: hand(
    <g>
      <path className="f2-l-teal" d="M112 84c-12-4-14 18 0 17" />
      <ellipse className="f2-teal" cx="124" cy="93" rx="18" ry="16" />
      <path className="f2-teal" d="M136 92c8-1 8-11 14-13l4 5c-6 3-5 17-17 18Z" />
      <path className="f2-teal2" d="M111 80q13-9 26 0Z" />
      <circle className="rig-gold" cx="124" cy="72" r="4.5" />
      <circle className="rig-cream" cx="124" cy="94" r="5" />
      <path className="f2-l-wood f2-thin" d="M152 84q3 16-4 30" />
      <path className="cast-paper" d="M136 114h22c0 9-5 13-11 13s-11-4-11-13Z" />
    </g>,
  ),
  // A travelling bundle bigger than he is, knotted on top.
  包: {
    slot: 'back',
    size: 0.9,
    Back: () => (
      <g>
        <path className="f2-blue" d="M52 8C44-6 30-22 14-20c2 16 16 28 34 30ZM68 8c8-14 22-30 38-28-2 16-16 28-34 30Z" />
        <path className="f2-blue" d="M60 0C16 0-10 34-10 70s24 52 70 52 70-16 70-52S104 0 60 0Z" />
        <g className="rig-cream">
          <circle cx="12" cy="44" r="6" /><circle cx="2" cy="80" r="7" /><circle cx="24" cy="108" r="5" />
          <circle cx="106" cy="42" r="6" /><circle cx="118" cy="78" r="7" /><circle cx="96" cy="108" r="5" />
        </g>
      </g>
    ),
    Item: () => <g><rect className="f2-blue f2-e" x="49" y="-3" width="22" height="13" rx="6" /></g>,
  },
  // Waited at the stop so long that a spider moved in.
  等: hand(
    <g>
      <path className="f2-l-edge" d="M112 22 70 6M112 42 78 17M112 66 96 36M97 16q-1 9 4 14 0 9 6 13M82 10q0 6 4 10" fill="none" />
      <path className="f2-l-edge" d="M86 20v18" fill="none" />
      <circle className="muc-dark" cx="86" cy="40" r="4.5" />
      <rect className="cast-silver" x="109" y="20" width="7" height="108" rx="3" />
      <circle className="f2-blue" cx="113" cy="8" r="20" />
      <rect className="rig-cream" x="101" y="-1" width="24" height="15" rx="4" />
      <path className="f2-blue" d="M104 2h8v6h-8zM114 2h8v6h-8z" />
      <path className="muc-dark" d="M103 13h6v5h-6zM117 13h6v5h-6z" />
    </g>,
  ),
  // The shop front travels with him: awning, sign, lantern.
  店: {
    slot: 'head',
    size: 1.08,
    Item: () => (
      <g>
        <rect className="f2-wood" x="34" y="-28" width="52" height="18" rx="4" />
        <circle className="rig-gold" cx="48" cy="-19" r="4" /><path className="f2-l-cream f2-thin" d="M58-19h20" />
        <path className="rig-cream" d="M22-12h76l34 36H-12Z" />
        <path className="rig-red" d="M22-12h16L27 24H-12ZM53-12h14l3 36H50ZM82-12h16l34 36H93Z" />
        <path className="rig-red" d="M-12 24h39q-4 16-19.5 14T-12 24ZM50 24h20q0 14-10 14T50 24ZM93 24h39q-4 12-19.5 14T93 24Z" />
        <path className="rig-cream f2-e" d="M27 24h23q-1 14-11.5 14T27 24ZM70 24h23q-1 14-11.5 14T70 24Z" />
        <path className="f2-l-wood f2-thin" d="M122 26v10" />
        <ellipse className="rig-red-2" cx="122" cy="49" rx="11" ry="13" />
        <path className="rig-gold-line" fill="none" d="M115 37h14M115 61h14M122 63v8" />
      </g>
    ),
  },
  // A spare hand, for lending.
  帮: {
    slot: 'around',
    Item: () => (
      <g>
        <g transform="translate(99 56) scale(.6)"><Mini /></g>
        <path className="f2-wood" d="M58 98h82v40H58Z" />
        <path className="f2-l-edge" d="M58 98h82v40H58ZM58 110h82M76 98l46 40M122 98l-46 40" />
        <circle className="cast-ink" cx="60" cy="112" r="6.5" /><circle className="cast-ink" cx="138" cy="112" r="6.5" />
        <path className="f2-l-gold" d="M52 146l-8 6M148 146l8 6M100 148v8" />
      </g>
    ),
  },
  // The alarm clock that gave up all at once.
  坏: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g transform="rotate(-9 60 8)">
        <path className="f2-l-wood" d="M42 22 34 34M78 22l8 12" />
        <circle className="rig-red-2" cx="34" cy="-18" r="12" />
        <circle className="rig-red" cx="60" cy="0" r="28" />
        <circle className="rig-cream" cx="60" cy="0" r="20" />
        <path className="muc-dark" d="m58 2-12-12 3-2 13 10 6 12-4 1Z" />
        <path className="f2-l-wood f2-thin" d="m64-19-7 10 8 5-5 9" />
        <path className="f2-l-gray" d="M78-16q12 4 6-6t8-6q12 4 6-6t10-4" />
        <circle className="cast-silver" cx="111" cy="-35" r="9" />
        <path className="rig-gold" d="m14 4 6-4 2 6 7 1-4 5 2 6-6-1-4 5-2-7-6-2 5-4Z" />
      </g>
    ),
  },
  // Binoculars far longer than needed: nothing escapes.
  见: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="f2-teal2" d="M82 50 142 36c7-2 12 50 4 52L82 80Z" />
        <ellipse className="f2-teal" cx="145" cy="62" rx="10" ry="27" />
        <ellipse className="f2-sky" cx="147" cy="62" rx="5" ry="19" />
        <path className="f2-l-teal f2-fat" d="M56 62h8" />
        <circle className="f2-teal2" cx="42" cy="65" r="19" /><circle className="f2-teal2" cx="78" cy="65" r="19" />
        <circle className="f2-sky" cx="42" cy="65" r="12" /><circle className="f2-sky" cx="78" cy="65" r="12" />
        <circle className="muc-dark" cx="46" cy="66" r="6" /><circle className="muc-dark" cx="82" cy="66" r="6" />
      </g>
    ),
  },
  // The opera crown with two pheasant plumes.
  京: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f2-l-orange f2-fat" d="M44 8C32-30 0-36-20-6M76 8c12-38 44-44 64-14" />
        <path className="f2-l-wood f2-thin" d="M29-22l5 7M14-27l2 8M-2-24l1 8M91-22l-5 7M106-27l-2 8M122-24l-1 8" />
        <path className="rig-red" d="M27 30c0-18 10-30 33-32 23 2 33 14 33 32-20-8-46-8-66 0Z" />
        <path className="rig-gold" d="m42 6 6-16 12 10 12-10 6 16-18 6Z" />
        <circle className="f2-blue" cx="60" cy="10" r="6" />
        <circle className="rig-gold" cx="23" cy="32" r="7" /><circle className="rig-gold" cx="97" cy="32" r="7" />
        <path className="rig-red-line" d="M22 40v26M98 40v26" />
        <circle className="rig-red" cx="22" cy="68" r="6" /><circle className="rig-red" cx="98" cy="68" r="6" />
      </g>
    ),
  },
  // Just arrived, suitcase and all.
  客: hand(
    <g>
      <path className="f2-l-gray f2-fat" d="M108 110V82h24v10" />
      <rect className="f2-teal" x="110" y="90" width="40" height="35" rx="7" />
      <path className="f2-l-cream f2-thin" d="M119 93v29M141 93v29" />
      <circle className="rig-gold" cx="130" cy="103" r="6" />
      <path className="rig-cream" d="m124 112 12 2-2 8-12-2Z" />
      <circle className="muc-dark" cx="118" cy="128" r="4.5" /><circle className="muc-dark" cx="143" cy="128" r="4.5" />
    </g>,
  ),
  // One fine cube of tofu, carried on the crown.
  块: {
    slot: 'head',
    size: 0.96,
    Item: () => (
      <g transform="rotate(5 60 10)">
        <rect className="cast-board" x="10" y="12" width="100" height="11" rx="4" />
        <path className="cast-paper" d="M27-14q0-4 4-4l16-11h47q4 0 4 4v26L82 12H31q-4 0-4-4Z" />
        <path className="f2-l-edge" d="M29-16h50q4 0 4 4v22M82-15l14-12" />
        <path className="cast-jade" d="M50-24c8-12 22-8 22-8-2 10-14 14-22 8Z" />
        <circle className="rig-red" cx="48" cy="-22" r="4" />
      </g>
    ),
  },
  // A whole narrow tube house, laundry out.
  楼: {
    slot: 'head',
    size: 1.12,
    Item: () => (
      <g>
        <path className="f2-mustard" d="M38-30h44v54H38Z" />
        <path className="rig-red-2" d="M32-30 60-48l28 18Z" />
        <path className="lamp rig-cream" d="M45-23h12v12H45zM64-23h11v12H64zM45-3h12v13H45z" />
        <path className="f2-teal" d="M64-3h11v22H64z" />
        <path className="f2-l-wood f2-thin" d="M34 14h52M82-12h26v4" />
        <path className="f2-sky" d="M88-11h12v14l-6-3-6 3Z" />
        <path className="f2-pink" d="M102-11h9v17h-9z" />
        <path className="f2-leaf" d="M30 14c-2-14 14-14 12 0Z" />
      </g>
    ),
  },
  // The road, wound right round him, with one small car still on it.
  路: {
    slot: 'around',
    Back: () => (
      <g>
        <path className="f2-l-road" d="M14 96C-10 80 6 58 34 62M86 62c34-6 62 4 56 26" />
        <path className="f2-l-gold f2-thin" d="M14 96C-10 80 6 58 34 62M86 62c34-6 62 4 56 26" strokeDasharray="6 8" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f2-l-road" d="M142 88C134 112 96 108 60 100S12 98 2 122" />
        <path className="f2-l-gold f2-thin" d="M142 88C134 112 96 108 60 100S12 98 2 122" strokeDasharray="6 8" />
        <path className="rig-red" d="M18 98v-7q0-4 5-4l4-7h11l4 7q5 0 5 4v7Z" />
        <path className="f2-sky" d="M29 83h8l3 5H26Z" />
        <circle className="muc-dark" cx="25" cy="99" r="4" /><circle className="muc-dark" cx="40" cy="99" r="4" />
      </g>
    ),
  },
  // Both arms full and still looking.
  买: {
    slot: 'hand',
    Item: ({ free }) => (
      <g>
        <path className="f2-l-wood f2-thin" d="M2 112c0-18 20-18 20 0M104 114c0-18 20-18 20 0" />
        <path className="f2-mustard" d="M122 92 138 84l8 22-14 6Z" />
        <path className="f2-l-wood" d="M-6 108-16 78" />
        <path className="rig-straw" d="M-22 72c6-6 12 4 14 16l-8 4c-4-8-10-16-6-20Z" />
        <path className="rig-red" d="M-18 108h40l5 24h-50Z" />
        <circle className="rig-cream" cx="2" cy="120" r="7" />
        <path className="f2-teal" d="M96 108h40l6 24H90Z" />
        <path className="rig-cream" d="m116 113 3 6 7 1-5 4 1 6-6-3-6 3 1-6-5-4 7-1Z" />
        {free && <path className="cast-grip" d="M101 103c4-4 10-4 13 1M9 103c4-4 10-4 13 1" />}
      </g>
    ),
  },
  // Nothing is left unheld.
  拿: {
    slot: 'around',
    size: 1.04,
    Item: () => (
      <g>
        <path className="f2-l-wood" d="M14 100-2 68" /><ellipse className="cast-silver" cx="-7" cy="59" rx="11" ry="15" transform="rotate(-27 -7 59)" />
        <path className="f2-l-leaf" d="M108 101l16-34" />
        <path className="f2-pink" d="M126 44c10-4 16 4 11 11 9 4 3 16-6 13-2 10-15 8-14-2-10 1-12-12-2-14-3-10 7-15 11-8Z" /><circle className="rig-gold" cx="126" cy="59" r="6" />
        <circle className="rig-red" cx="12" cy="122" r="13" /><path className="f2-l-leaf" d="M12 110q0-8 8-9" />
        <circle className="rig-gold-line" cx="42" cy="125" r="7" fill="none" /><path className="rig-gold-line" d="M48 129h14v-6M56 129v-5" fill="none" />
        <path className="f2-orange" d="M72 126q12-13 24 0-12 13-24 0ZM94 126l11-8v16Z" /><circle className="muc-dark" cx="79" cy="123" r="2.2" />
        <path className="f2-teal" d="M104 108h20v12c0 12-20 12-20 0Z" /><path className="f2-l-teal" d="M124 112c10-1 9 13-2 11" />
      </g>
    ),
  },
  // Two moons side by side, which is how the character is put together.
  朋: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="rig-gold" d="M40-30C14-30 0-14 0 2s14 30 38 28C22 20 18 10 18 0s6-24 22-30ZM100-30C74-30 60-14 60 2s14 30 38 28C82 20 78 10 78 0s6-24 22-30Z" />
        <path className="f2-l-wood f2-thin" d="M5 0q4 4 8 0M65 0q4 4 8 0" />
        <path className="rig-red-line" fill="none" d="M20 22q20 16 52 1" />
        <path className="rig-red" d="m46 32-6-7q0-5 6-2 6-3 6 2Z" />
      </g>
    ),
  },
  // One noodle. It has not ended yet.
  条: hand(
    <g>
      <path className="f2-l-noodle" d="M129 20q-18 8-2 18t0 18q-18 8-2 18t0 18q-10 6-4 14M136 24q12 12-2 22t2 22q12 12-2 24" />
      <path className="f2-l-wood" d="M106 108 143 8M113 108 150 16" />
      <path className="f2-teal" d="M106 106h44c0 14-10 22-22 22s-22-8-22-22Z" />
      <path className="f2-l-cream f2-thin" d="M112 114q16 7 32 0" />
      <path className="f2-l-noodle" d="M112 105q8-9 16 0t16 0" />
    </g>,
  ),
  // In a doorway of his own, knocking.
  问: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f2-wood" d="M-12 0h15v128h-15zM117 0h15v128h-15z" />
        <path className="rig-red-2" d="M-20-10h160v15H-20Z" />
        <circle className="rig-gold" cx="-4" cy="70" r="4" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="rig-cream f2-e" d="M108-42c26 0 44 14 44 33s-18 33-44 33q-8 0-14-2l-18 14 6-22q-18-10-18-23c0-19 18-33 44-33Z" />
        <path className="f2-ask" d="M94-16c0-20 30-20 28-2-1 10-13 10-13 20" />
        <circle className="f2-askdot" cx="109" cy="13" r="5.500" />
      </g>
    ),
  },
  // Lifts his whole hat clean off to say thank you.
  谢: hand(
    <g>
      <g transform="rotate(8 114 92)">
        <path className="cast-paper" d="M84 62h62v52H84Z" />
        <path className="f2-l-edge" d="M84 62l31 24 31-24" />
        <path className="rig-red" d="M115 110c-20-13-17-30-7-28q5 1 7 8 2-7 7-8c10-2 13 15-7 28Z" />
      </g>
      <path className="f2-l-gold" d="M138 50l7-10M152 62l11-6M122 46v-10" />
    </g>,
  ),
  // Never goes anywhere without his little mate.
  友: {
    slot: 'around',
    size: 0.96,
    Item: () => (
      <g>
        <g transform="translate(100 56) scale(.66)"><Mini /></g>
        <path className="cast-grip f2-fat" d="M104 100q10-2 18-8" />
        <circle className="cast-ink f2-rim" cx="120" cy="91" r="9" />
        <path className="rig-gold" d="m112 50 4 10 10-4-5 10 10 5-11 3 2 10-9-7-7 8v-11l-11 1 9-7-7-9 11 3Z" />
      </g>
    ),
  },
  // A whole courtyard gate, round as a moon.
  院: {
    slot: 'back',
    size: 1.02,
    Back: () => (
      <g>
        <path className="rig-cream f2-e" fillRule="evenodd" d="M-22 2h164v126H-22ZM60 4a62 62 0 1 0 .1 0Z" />
        <circle className="f2-l-wood f2-fat" cx="60" cy="66" r="63" fill="none" />
        <path className="f2-teal2" d="M-32 6q10-4 16-18h152q6 14 16 18Z" />
        <path className="f2-l-teal f2-thin" d="M-4-10v14M18-11v15M40-11v15M80-11v15M102-11v15M124-10v14" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f2-leaf" d="M-22 128c-6-16 8-26 16-18 8-10 22-2 18 8 10 0 10 10 6 10Z" />
        <circle className="f2-pink" cx="-6" cy="112" r="4" /><circle className="f2-pink" cx="6" cy="120" r="3.5" />
      </g>
    ),
  },
  // Instant noodles, worn while they steep.
  便: {
    slot: 'head',
    size: 0.96,
    Item: () => (
      <g>
        <path className="f2-l-noodle" d="M36-6q-18-2-18 12t-6 16M84-6q18-2 18 10t8 12" />
        <path className="rig-red" d="M28-10h64L81 26H39Z" />
        <path className="rig-cream" d="M32 2h56l-3 12H35Z" />
        <ellipse className="rig-gold" cx="60" cy="8" rx="9" ry="5" />
        <ellipse className="rig-cream f2-e" cx="60" cy="-10" rx="34" ry="7" />
        <path className="f2-l-noodle" d="M36-11q6-9 12 0t12 0 12 0 12 0" />
        <path className="cast-paper" d="M88-12q20-6 24-22-20-2-32 16Z" />
        <path className="f2-l-wood" d="M46-12 34-34M29-36l5 10M36-41l5 11" />
        <path className="rig-steam" d="M60-20c-6-7 6-10 0-18M72-20c-6-7 6-10 0-18" />
      </g>
    ),
  },
  // Scarf upon scarf upon scarf.
  层: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="rig-cream f2-e" d="M14 30h92v-4H14Z" />
        <path className="f2-pink f2-e" d="M18 4h84v24H18Z" />
        <path className="f2-mustard f2-e" d="M27-20h66V4H27Z" />
        <path className="f2-teal f2-e" d="M36-44h48v24H36Z" />
        <path className="rig-cream" d="M18 4h84v7q-7 8-14 0t-14 0-14 0-14 0-14 0-14 0ZM27-20h66v6q-8 8-16 0t-17 0-17 0-16 0ZM36-44h48v6q-8 8-16 0t-16 0-16 0Z" />
        <circle className="rig-red" cx="60" cy="-51" r="7.500" />
      </g>
    ),
  },
  // One full set meal, nothing missing.
  份: {
    slot: 'head',
    Item: () => (
      <g transform="rotate(-4 60 10)">
        <path className="cast-silver" d="M-2 2h124l-10 22H8Z" />
        <path className="rig-cream" d="M10 4c0-28 42-28 42 0Z" />
        <circle className="muc-dark" cx="30" cy="-12" r="2" />
        <path className="f2-leaf" d="M54 4c-6-14 8-20 12-10 6-12 20-4 14 10Z" />
        <path className="rig-cream f2-e" d="M80 4c-2-16 12-22 22-16s14 16 4 16Z" />
        <circle className="rig-gold" cx="96" cy="-6" r="6" />
        <path className="f2-l-wood" d="M18-18 2-34M26-20 12-38" />
      </g>
    ),
  },
  // Half out of the envelope, seal still on the flap.
  封: {
    slot: 'around',
    size: 0.86,
    Back: () => <path className="cast-paper" d="M-18 76 60 26l78 50Z" />,
    Item: () => (
      <g>
        <path className="cast-paper" d="M-18 76 60 112l78-36v54H-18Z" />
        <path className="f2-l-edge" d="M-18 130 42 104M138 130 78 104" />
        <circle className="rig-red" cx="60" cy="114" r="14" />
        <path className="rig-red-2" d="m60 106 3 5 5 1-4 4 1 6-5-3-5 3 1-6-4-4 5-1Z" />
      </g>
    ),
  },
  // Sweet for marble, round they go.
  换: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f2-l-red" d="M36-22q24-18 48 0M76-25l10 4-2-11" />
        <path className="f2-l-teal" d="M84 6q-24 18-48 0M44 9l-10-4 2 11" />
        <path className="f2-l-wood" d="M8 4l12 20" />
        <circle className="f2-pink" cx="4" cy="-8" r="17" />
        <path className="f2-l-red f2-thin" d="M4-8q6 0 4 5t-10 2-4-11 11-9 13 8" />
        <circle className="f2-blue" cx="116" cy="-8" r="16" />
        <path className="f2-l-cream" d="M107-12q4-9 13-8" />
      </g>
    ),
  },
  // One shirt, freshly pressed.
  件: hand(
    <g>
      <path className="f2-l-gray" d="M108 100V62q0-10 9-9t6 9" />
      <path className="f2-l-wood" d="M90 82l24-14 28 14" />
      <path className="f2-sky" d="m102 76 12-6 12 6 22 10-8 17-8-4v30H96V99l-8 4-8-17Z" />
      <path className="rig-cream" d="m106 74 8 12 10-12-9-4Z" />
      <path className="f2-l-blue f2-thin" d="M114 88v38" />
    </g>,
  ),
  // Runs the crossroads from the top of his head.
  交: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f2-gray" d="M54 6h12v16H54z" />
        <rect className="f2-teal2" x="0" y="-30" width="120" height="40" rx="18" />
        <circle className="rig-red" cx="24" cy="-10" r="13" /><circle className="rig-gold" cx="60" cy="-10" r="13" /><circle className="f2-leaf" cx="96" cy="-10" r="13" />
      </g>
    ),
  },
  // A giant in a street of dolls' houses.
  街: {
    slot: 'around',
    size: 1.1,
    Item: () => (
      <g>
        <path className="f2-gray" d="M-24 126h168v8H-24z" />
        <path className="f2-mustard" d="M-22 92h26v34h-26zM118 100h24v26h-24z" />
        <path className="f2-teal" d="M6 106h24v20H6zM94 90h22v36H94z" />
        <path className="rig-red" d="m-25 92 16-14 16 14ZM4 106l14-12 14 12ZM91 90l14-16 14 16ZM116 100l14-13 14 13Z" />
        <path className="lamp rig-cream" d="M-16 99h7v8h-7zM-5 99h7v8h-7zM12 111h11v9H12zM100 96h10v9h-10zM100 112h10v9h-10zM125 106h10v9h-10z" />
      </g>
    ),
  },
  // The neighbour's ladder, not yet returned.
  借: hand(
    <g>
      <path className="f2-blue" d="M92 98h38q8 0 8 8v34q0 6-8 6H92Z" />
      <path className="rig-cream" d="M96 104h36v36H96Z" />
      <path className="f2-l-blue f2-thin" d="M103 113h22M103 121h22M103 129h14" />
      <path className="rig-red" d="M120 98h9v24l-4.500-5-4.500 5Z" />
      <path className="f2-l-orange f2-fat" d="M146 126c22-18 16-58-14-66s-46 8-44 24" />
      <path className="f2-orange" d="m76 76 24-2-10 22Z" />
    </g>,
  ),
  // The market dial, weighing itself a melon.
  斤: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f2-brick" d="M36 24 42 0h36l6 24Z" />
        <circle className="f2-brick" cx="60" cy="0" r="24" />
        <circle className="rig-cream" cx="60" cy="0" r="17" />
        <path className="cast-tick" d="M60-15v5M47-9l4 3M73-9l-4 3M44 3h5M76 3h-5" />
        <path className="f2-l-red f2-thin" d="M60 1 71-8" />
        <path className="cast-silver" d="M22-28h76q-6 10-38 10T22-28Z" />
        <g className="f2-orange"><circle cx="44" cy="-35" r="8" /><circle cx="76" cy="-35" r="8" /><circle cx="60" cy="-40" r="10" /></g>
        <path className="f2-l-leaf" d="M60-48q2-6 9-6" />
      </g>
    ),
  },
  // A gourd of sweet rice wine nearly his own size.
  酒: {
    slot: 'back',
    Back: () => (
      <g transform="rotate(24 92 70)">
        <path className="cast-board" d="M100 4c18 0 24 20 14 34 26 10 36 30 36 50 0 26-24 42-50 42S50 114 50 88c0-20 10-40 36-50-10-14-4-34 14-34Z" />
        <path className="rig-red" d="M84 36h32v10H84z" />
        <path className="f2-wood2" d="M93-10h14V6H93z" />
        <path className="rig-red-line" fill="none" d="M116 42q20 4 20 22M112 44q8 12 4 24" />
      </g>
    ),
    Item: () => <path className="rig-red-line" fill="none" d="M26 90q30 22 72 4" />,
  },
  // A bank card held like a shield.
  卡: hand(
    <g transform="rotate(-12 122 76)">
      <rect className="f2-blue" x="94" y="52" width="58" height="40" rx="6" />
      <path className="muc-dark" d="M94 61h58v8H94z" />
      <rect className="rig-gold" x="101" y="73" width="13" height="10" rx="2.5" />
      <path className="f2-l-cream f2-thin" d="M121 76h23M121 84h15" />
      <path className="f2-l-gold f2-thin" d="M148 44l5-9M157 54l9-5M136 41v-10" />
    </g>,
  ),
  // One gram. Heaviest gram anyone ever met.
  克: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <circle className="rig-gold" cx="60" cy="-42" r="12" />
        <path className="rig-gold" d="M50-34h20v12H50z" />
        <path className="rig-gold" d="M30-24h60q8 0 9 8l4 30q-43-10-86 0l4-30q1-8 9-8Z" />
        <text className="f2-gram" x="60" y="-7">1g</text>
        <path className="f2-l-edge" d="M4 4 16 14M0 24l14 2M116 4l-12 10M120 24l-14 2" />
      </g>
    ),
  },
  // A hoop worn as a crown, waiting for somebody to score.
  篮: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="cast-paper" d="M22-36h76v42H22z" />
        <path className="f2-l-red" d="M46-24h28v20H46z" />
        <path className="f2-l-edge" d="m30 14 8 22M46 15l4 21M60 15v22M74 15l-4 21M90 14l-8 22M33 24q27 8 54 0" />
        <ellipse className="f2-l-orange f2-fat" cx="60" cy="13" rx="34" ry="8" fill="none" />
        <circle className="f2-orange" cx="116" cy="-24" r="18" />
        <path className="f2-l-wood f2-thin" d="M98-24h36M116-42v36M104-37q10 13 0 26M128-37q-10 13 0 26" />
      </g>
    ),
  },
  // Surprise: the present is him.
  礼: {
    slot: 'around',
    size: 0.84,
    Item: () => (
      <g>
        <path className="rig-red" d="M0 96h120v36H0z" />
        <path className="rig-red-2" d="M-6 94h132v12H-6z" />
        <path className="rig-gold" d="M50 94h20v38H50z" />
        <g transform="rotate(-14 60 0)">
          <path className="rig-red" d="M24-8h72v16H24z" />
          <path className="rig-gold" d="M52-8h16v16H52zM60-8C48-34 22-30 30-18q8 12 30 10c22 2 34-4 30-12S68-34 60-8Z" />
        </g>
        <path className="f2-l-gold" d="M-10 60l-10-6M-8 76h-12M130 60l10-6M128 76h12" />
      </g>
    ),
  },
  // The candied-fruit pole, every skewer a sales pitch.
  卖: hand(
    <g>
      <path className="f2-l-wood f2-fat" d="M108 126 122 10" />
      <path className="rig-straw cast-board" d="M108 16q14-20 30 0l-6 28q-10 8-22 0Z" />
      <path className="f2-l-wood f2-thin" d="M114 28 90-6M122 20 116-30M132 24l22-28M134 38l20-4" />
      <g className="rig-red">
        <circle cx="94" cy="0" r="8" /><circle cx="103" cy="13" r="8" />
        <circle cx="117" cy="-22" r="8" /><circle cx="119" cy="-6" r="8" />
        <circle cx="149" cy="2" r="8" /><circle cx="139" cy="15" r="8" />
        <circle cx="150" cy="35" r="7" />
      </g>
    </g>,
  ),
  // Wanted to see how the yarn works. Found out.
  弄: {
    slot: 'around',
    size: 0.86,
    Item: () => (
      <g>
        <path className="f2-l-teal" d="M20 98q40 26 82-6M24 112q34-28 76 4M30 94q28 36 66 24M8 72Q-6 44 22 36M100 34q30 6 16 40M30 36Q60-24 92 30M102 92q34 4 26 24" />
        <circle className="f2-teal" cx="132" cy="116" r="15" />
      </g>
    ),
  },
  // Three ducklings who were told to queue here.
  排: {
    slot: 'around',
    Item: () => (
      <g>
        {[-30, 16, 62, 108].map((x) => (
          <g key={x} transform={`translate(${x} 116)`}>
            <path className="rig-gold f2-e" d="M0 12c0-8 8-10 12-8C10-8 30-10 30 4q0 6-4 8c4 14-26 14-26 0Z" />
            <path className="f2-orange" d="m29 1 11 4-11 6Z" />
            <circle className="muc-dark" cx="22" cy="1" r="2.400" />
          </g>
        ))}
        <path className="f2-l-red" d="M-32 144h180" />
      </g>
    ),
  },
  // Both hands off the handlebar.
  骑: {
    slot: 'around',
    size: 0.96,
    Item: () => (
      <g>
        {[-2, 122].map((x) => (
          <g key={x}>
            <circle className="f2-l-gray f2-fat" cx={x} cy="112" r="21" fill="none" />
            <path className="f2-l-edge f2-thin" d={`M${x - 17} 112h34M${x} 95v34`} />
            <circle className="rig-red" cx={x} cy="112" r="5" />
          </g>
        ))}
        <path className="f2-l-red f2-fat" d="M-2 112 24 98h74l24 14M24 98l20 20h32l22-20" />
        <path className="f2-l-red" d="M98 98 94 78h16M24 98v-8" />
        <circle className="rig-gold" cx="112" cy="78" r="6" />
        <path className="muc-dark" d="M14 90h20v7H18Z" />
      </g>
    ),
  },
  // Just his head above the neighbour's wall.
  墙: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f2-brick" d="M-24 95h168v37H-24z" />
        <path className="rig-cream" d="M-26 93h172v7H-26z" />
        <path className="f2-l-cream f2-thin" d="M-24 111h168M-24 122h168M-4 100v11M32 100v11M68 100v11M104 100v11M14 111v11M50 111v11M86 111v11M122 111v11M-4 122v10M32 122v10M68 122v10M104 122v10" />
        <path className="f2-leaf" d="M112 94c-8-16 8-22 14-14 8-10 22 2 16 14Z" />
        <circle className="f2-pink" cx="124" cy="82" r="4" />
      </g>
    ),
  },
  // Helmet on, ring on, nothing left out.
  全: {
    slot: 'hand',
    Item: held(
      <g>
        <path className="f2-l-wood f2-fat" d="M108 116V62" />
        <rect className="rig-cream f2-e" x="70" y="6" width="84" height="58" rx="12" />
        <rect className="f2-num" x="78" y="42" width="68" height="14" rx="7" />
        <text className="f2-pct" x="112" y="27">100%</text>
        <path className="f2-l-gold" d="M62 14 52 8M60 34H48M160 16l10-6M162 38h12" />
      </g>,
    ),
  },
  // Rides the trolley instead of pushing it.
  市: {
    slot: 'around',
    size: 0.86,
    Item: () => (
      <g>
        <path className="f2-leaf" d="M110 90c-10-22 6-30 12-18 8-12 24 0 10 18Z" />
        <path className="f2-mustard" d="M2 90V66h18v24Z" />
        <path className="f2-l-gray" d="M-10 92h140l-16 28H8ZM16 92l6 28M40 92l2 28M64 92v28M88 92l-2 28M110 92l-8 28M-2 106h122M-10 92-26 76" />
        <path className="f2-l-red f2-fat" d="M-30 74h12" />
        <circle className="muc-dark" cx="18" cy="129" r="6.5" /><circle className="muc-dark" cx="102" cy="129" r="6.5" />
      </g>
    ),
  },
  // A full bucket, and somebody in it who objects.
  提: {
    slot: 'hand',
    size: 0.96,
    Item: held(
      <g>
        <g transform="translate(0 12)">
        <path className="f2-orange f2-e" d="M108 112c-10-10-6-22-6-22l12 8 12-12s6 16-8 26Z" />
        <path className="f2-l-gray f2-fat" d="M84 114c0-34 48-34 48 0" />
        <path className="f2-teal" d="M78 112h60l-8 40H86Z" />
        <path className="f2-sky" d="M74 108h68v10H74z" />
        <path className="f2-l-cream" d="M84 128h48M87 142h42" />
        <path className="f2-l-blue" d="M148 100l8-8M150 114h12M68 100l-8-8" />
        </g>
      </g>,
    ),
  },
  // Judge of who took whose slipper.
  庭: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f2-l-wood f2-fat" d="M148 120V70" />
        <path className="f2-leaf" d="M148 30c16 0 24 12 20 22 10 6 6 24-8 24h-26c-14 0-16-20-6-24-2-12 6-22 20-22Z" />
        <g transform="translate(-34 74) scale(.42)"><Mini /></g>
        <path className="rig-cream f2-e" d="M-30 114l7-10 7 10v32h-14ZM-6 114l7-10 7 10v32H-6ZM18 114l7-10 7 10v32H18ZM42 114l7-10 7 10v32H42ZM66 114l7-10 7 10v32H66ZM90 114l7-10 7 10v32H90ZM114 114l7-10 7 10v32h-14ZM138 114l7-10 7 10v32h-14Z" />
        <path className="f2-l-edge" d="M-34 126h190" />
      </g>
    ),
  },
  // Half price, stuck right on the forehead.
  宜: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g transform="rotate(-10 60 2)">
        <path className="rig-red" d="m60-34 10 12 15-6 2 16 16 3-9 13 11 12-16 5 1 16-15-5-8 14-7-12-7 12-8-14-15 5 1-16-16-5 11-12-9-13 16-3 2-16 15 6Z" />
        <path className="rig-cream" d="M52-18h16V2h12L60 24 40 2h12Z" />
      </g>
    ),
  },
  // Banner up before the guest is even off the bus.
  迎: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f2-l-wood f2-fat" d="M-14 120-6-20M134 120l-8-140" />
        <path className="rig-red" d="M-8-22q34 14 68 0t68 0l-2 34q-34-14-66 0t-66 0Z" />
        <path className="rig-cream" d="m16-8 3 6 7 1-5 4 1 7-6-4-6 4 1-7-5-4 7-1ZM60-12l3 6 7 1-5 4 1 7-6-4-6 4 1-7-5-4 7-1ZM104-8l3 6 7 1-5 4 1 7-6-4-6 4 1-7-5-4 7-1Z" />
        <circle className="rig-gold" cx="-6" cy="-25" r="7" /><circle className="rig-gold" cx="126" cy="-25" r="7" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="rig-gold" d="M-18 40h8v8h-8zM132 60h7v7h-7z" />
        <path className="f2-teal" d="M-24 76h7v7h-7zM140 34h8v8h-8z" />
      </g>
    ),
  },
  // The roof light says it all: free for hire.
  租: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="muc-dark" d="M22 12h76v10H22z" />
        <path className="f2-mustard" d="M30 12 40-18q2-6 8-6h24q6 0 8 6l10 30Z" />
        <path className="rig-cream" d="M44-14h32l5 16H39Z" />
        <path className="muc-dark" d="M32 6h8v6h-8zM48 6h8v6h-8zM64 6h8v6h-8zM80 6h8v6h-8z" />
        <path className="f2-l-teal" d="M50-6h20" />
        <path className="f2-l-gold" d="M22-12-4-18M98-12l26-6M26-24 8-36M94-24l18-12" />
      </g>
    ),
  },
  // A whole fistful of things with handles.
  把: hand(
    <g>
      <path className="f2-l-wood f2-fat" d="M104 116 94 40M108 116l20-84M112 116l34-50" />
      <ellipse className="cast-silver" cx="91" cy="22" rx="15" ry="19" transform="rotate(-9 91 22)" />
      <ellipse className="f2-gray" cx="91" cy="24" rx="8" ry="11" transform="rotate(-9 91 24)" />
      <path className="f2-teal" d="m118 4 30 6-5 28-30-6Z" />
      <path className="f2-l-cream f2-thin" d="m122 14 19 4M121 22l19 4" />
      <path className="rig-straw cast-board" d="m138 56 18 8-2 26-30-16Z" />
      <path className="f2-l-wood f2-thin" d="m136 74 8-10M142 80l8-10M149 85l5-8" />
    </g>,
  ),
  // Money got in his eyes.
  币: {
    slot: 'eyes',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f2-l-wood" d="M58 58h4" />
        <Coin x={-9} y={28} r={10} /><Coin x={127} y={18} r={13} /><Coin x={136} y={96} r={8} />
        {[36, 84].map((x) => (
          <g key={x}>
            <circle className="rig-gold" cx={x} cy="60" r="27" />
            <circle className="f2-l-wood f2-thin" cx={x} cy="60" r="20" fill="none" />
            <rect className="muc-dark" x={x - 9} y="51" width="18" height="18" rx="2" />
            <circle className="muc-white" cx={x + 3} cy="56" r="3.5" />
                      </g>
        ))}
      </g>
    ),
  },
  // A needle as long as he is, and patches everywhere.
  补: hand(
    <g>
      <path className="cast-silver" d="M96 134 136 6q4-12 12-9t4 14l-48 118Z" />
      <ellipse className="muc-dark" cx="143" cy="9" rx="2.5" ry="7" transform="rotate(20 143 9)" />
      <path className="rig-red-line" fill="none" d="M143 10C130-30 80-30 90 0s50 6 24-16" />
      <path className="rig-red-line" fill="none" d="M143 10c14 22-2 34 8 48s-4 26-8 30" />
      <path className="f2-mustard f2-e" d="m14 16 26-6 5 22-25 7Z" />
      <path className="f2-l-wood f2-thin" d="m18 24 6-2M24 34l5-2M36 16l5-1M38 27l5-1" />
      <path className="f2-teal" d="m82 98 20-4 3 18-20 4Z" />
      <path className="f2-l-cream f2-thin" d="m86 104 5-1M94 110l5-1" />
    </g>,
    0.94,
  ),
  // A bolt of flowered cloth, unrolling behind him.
  布: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f2-teal" d="M-20 98h116v42q-14 10-29 0t-29 0-29 0-29 0Z" />
        <g className="rig-cream"><circle cx="0" cy="114" r="6" /><circle cx="28" cy="128" r="6" /><circle cx="50" cy="112" r="6" /><circle cx="76" cy="126" r="6" /></g>
        <rect className="f2-teal2" x="-28" y="88" width="132" height="18" rx="9" />
        <ellipse className="rig-cream f2-e" cx="-20" cy="97" rx="8" ry="11" />
        <path className="cast-silver f2-e" d="m96 108 46-28 4 7-42 30ZM98 86l44 34-6 6-42-32Z" />
        <circle className="f2-l-red" cx="152" cy="80" r="9" fill="none" /><circle className="f2-l-red" cx="146" cy="130" r="9" fill="none" />
      </g>
    ),
  },
  // Two brass lids and absolutely no mercy.
  吵: {
    slot: 'around',
    Item: () => (
      <g>
        {[[2, 58, -22], [118, 58, 22]].map(([x, y, a]) => (
          <g key={x} transform={`rotate(${a} ${x} ${y})`}>
            <ellipse className="rig-gold" cx={x} cy={y} rx="15" ry="30" />
            <ellipse className="f2-l-wood f2-thin" cx={x} cy={y} rx="8" ry="19" fill="none" />
            <circle className="rig-red" cx={x} cy={y} r="6" />
          </g>
        ))}
        <path className="f2-l-orange" d="m-20 8 10 8-2 8 14 8M140 8l-10 8 2 8-14 8M-26 58h12M146 58h-12M-18 100l12-8M138 100l-12-8" />
      </g>
    ),
  },
  // The whole citadel, gate, flag and all.
  城: {
    slot: 'head',
    size: 1.06,
    Item: () => (
      <g>
        <path className="f2-l-wood f2-thin" d="M60-30v-18" />
        <path className="rig-red" d="M60-48h24l-7 8 7 8H60Z" />
        <path className="f2-brick" d="M6-4h14V4h8v-8h14v22H6ZM78-4h14V4h8v-8h14v22H78ZM36-28h12v8h6v-8h12v8h6v-8h12v46H36Z" />
        <path className="f2-mustard" d="M2 16h116v16q-58-14-116 0Z" />
        <path className="muc-dark" d="M52 18v-12q0-8 8-8t8 8v12ZM16 6h8v9h-8zM96 6h8v9h-8z" />
      </g>
    ),
  },
  // The village loudspeaker, on since six.
  村: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f2-l-wood f2-fat" d="M100 118 104-24M104 4 92 14" />
        <path className="f2-l-edge" d="M104-20q-60 0-124 40" />
        {[[104, -8, 1], [104, 24, -1]].map(([x, y, side]) => (
          <g key={y} transform={`translate(${side > 0 ? x : x - 6} ${y}) scale(${side} 1)`}>
            <path className="cast-silver" d="M2-7 40-24q10 24 0 48L2 7Z" />
            <ellipse className="f2-gray" cx="40" cy="0" rx="7" ry="23" />
            <path className="f2-l-orange" d="M54-12q8 12 0 24M64-18q12 18 0 36" />
          </g>
        ))}
        <path className="f2-leaf" d="M104-24c-6-16 12-22 20-16-2 12-10 16-20 16Z" />
      </g>
    ),
    Item: () => <path className="f2-l-wood f2-thin" d="M96 60h14" />,
  },
  // Your thoughts, straight into the microphone.
  访: hand(
    <g>
      <path className="f2-l-gray f2-fat" d="M108 110 122 62" />
      <path className="muc-dark" d="M108 36h32v26h-32z" transform="rotate(16 124 49)" />
      <rect className="rig-red" x="108" y="42" width="30" height="24" rx="4" transform="rotate(16 123 54)" />
      <circle className="rig-cream" cx="123" cy="54" r="7" />
      <circle className="f2-gray" cx="131" cy="24" r="19" />
      <path className="cast-silver" d="M118 36q14 8 28-2l-2 8q-12 8-24 1Z" />
      <path className="f2-l-cream f2-thin" d="M117 18h28M115 27h32M124 9v30M137 9v30" />
    </g>,
  ),
  // A phin filter on the head, one drop at a time.
  啡: {
    slot: 'head',
    size: 0.94,
    Item: () => (
      <g>
        <path className="cast-silver" d="M30-2h60l-6 28H36Z" />
        <path className="cast-silver" d="M18 24h84v8H18z" />
        <path className="cast-silver" d="M26-12h68v12H26z" />
        <path className="f2-wood2" d="M50-22h20v10H50z" />
        <path className="f2-l-gray" d="M32 4q-18 0-16 10t18 6" />
        <path className="f2-l-edge" d="M44 8v12M60 8v12M76 8v12" />
        <path className="f2-wood2" d="M101 40c5 7 6 9 6 12a6 6 0 0 1-12 0c0-3 1-5 6-12ZM20 46c3 5 4 6 4 8a4 4 0 0 1-8 0c0-2 1-3 4-8Z" />
        <path className="rig-steam" d="M48-26c-6-7 6-10 0-18M72-26c-6-7 6-10 0-18" />
      </g>
    ),
  },
  // A gold ingot worn as a hat, with great dignity.
  富: {
    slot: 'head',
    size: 1.08,
    Item: () => (
      <g>
        <ellipse className="rig-gold" cx="60" cy="-2" rx="30" ry="22" />
        <path className="rig-gold" d="M-10-18c18 12 36 16 70 16s52-4 70-16c4 30-22 46-38 46H28C12 28-14 12-10-18Z" />
        <path className="f2-l-wood f2-thin" d="M-4-6q16 14 64 14T124-6" />
        <path className="f2-l-cream" d="M46-16q4-7 14-8M10 14q6 6 14 8" />
        <path className="rig-gold" d="m-20-40 3 8 8 3-8 3-3 8-3-8-8-3 8-3ZM132-42l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" />
      </g>
    ),
  },
  // Stuck between two stacks he meant to return.
  馆: {
    slot: 'back',
    Back: () => (
      <g>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <g key={i} className={['rig-red', 'f2-teal', 'f2-mustard', 'f2-blue'][i % 4]}>
            <rect x={-30 + [0, 5, -2, 3, 6, -1, 4, 1][i]} y={115 - i * 16} width="42" height="14" rx="2.5" />
            <rect x={108 + [3, -2, 4, 0, -3, 5, 1, -1][i]} y={115 - i * 16} width="42" height="14" rx="2.5" />
          </g>
        ))}
        <path className="f2-l-cream f2-thin" d="M-20 122h18M-18 90h18M-16 58h18M-20 26h18M118 122h18M120 90h18M116 58h18M118 26h18" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="rig-red" d="M28-14 60-6l32-8 3 15-35 9-35-9Z" />
        <path className="cast-paper" d="M30-18q18-6 30 6 12-12 30-6l-1 13q-17-4-29 6-12-10-29-6Z" />
        <path className="f2-l-edge" d="M60-12V1" />
      </g>
    ),
  },
  // Too precious to touch. Kept under glass.
  贵: {
    slot: 'around',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f2-glassdome" d="M-8 116V52C-8 8 22-20 60-20s68 28 68 72v64Z" />
        <circle className="rig-gold" cx="60" cy="-28" r="9" />
        <path className="rig-gold" d="M-18 112h156v14q0 6-6 6H-12q-6 0-6-6Z" />
        <path className="f2-l-wood f2-thin" d="M-18 120h156" />
        <path className="f2-l-cream" d="M4 58c0-28 14-48 30-56M2 76v10" />
        <path className="rig-gold" d="m112 4 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" />
      </g>
    ),
  },
  // Hung up on a nail to wait out the afternoon.
  挂: {
    slot: 'head',
    size: 0.9,
    Item: () => (
      <g>
        <path className="f2-wood" d="M14-44h92v15H14Z" />
        <circle className="muc-dark" cx="26" cy="-36" r="3" /><circle className="muc-dark" cx="94" cy="-36" r="3" />
        <path className="f2-l-gray f2-fat" d="M60-36v10q0 9 8 7t6-10" />
        <ellipse className="f2-l-red f2-fat" cx="60" cy="-6" rx="9" ry="14" fill="none" />
        <rect className="rig-red" x="49" y="4" width="22" height="10" rx="4" />
        <path className="f2-l-edge" d="M-6 40q-8 14 0 28M126 40q8 14 0 28" />
      </g>
    ),
  },
  // Goalkeeper, with his back to a very big net.
  场: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f2-l-edge" d="M-20 36h160M-20 60h160M-20 84h160M-20 108h160M0 14v114M22 14v114M44 14v114M76 14v114M98 14v114M120 14v114" />
        <path className="f2-l-red f2-fat" d="M-24 128V12h168v116" />
        <path className="rig-cream" d="M-28 40h8v16h-8zM-28 80h8v16h-8zM140 40h8v16h-8zM140 80h8v16h-8z" />
      </g>
    ),
    Item: () => (
      <g>
        <circle className="rig-cream f2-e" cx="136" cy="6" r="17" />
        <path className="muc-dark" d="m136-2 8 6-3 9h-10l-3-9Z" />
        <path className="f2-l-edge" d="M160-8h-9M162 6h-6M110-10l6 5" />
      </g>
    ),
  },
  // Put a price on himself, then could not decide it.
  价: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="rig-red-line" fill="none" d="M28 80q14 24 46 22M92 80q-4 14-16 22" />
        <g transform="rotate(14 92 108)">
          <path className="rig-straw cast-board" d="M70 108 84 90h48v40H84Z" />
          <circle className="rig-cream f2-e" cx="83" cy="109" r="5" />
          <path className="f2-l-wood f2-thin" d="M96 101h26M96 110h18" />
          <path className="rig-red-line" d="M96 121h26" fill="none" />
        </g>
      </g>
    ),
  },
  // Carries the whole shelf, jars included.
  架: {
    slot: 'back',
    size: 1.04,
    Back: () => (
      <g>
        <path className="f2-wood2" d="M-16-4h9v132h-9zM127-4h9v132h-9z" />
        <path className="f2-wood" d="M-22 6h164v10H-22zM-22 50h164v10H-22zM-22 94h164v10H-22z" />
        <path className="f2-teal" d="M-6-22h22V6H-6z" /><path className="rig-red" d="M114-14h12l8 20h-28Z" />
        <rect className="rig-gold" x="-6" y="28" width="22" height="22" rx="7" />
        <path className="f2-leaf" d="M108 50c-10-28 8-22 8-14 0-14 16-10 8 0 12-4 10 14 0 14Z" />
        <circle className="f2-pink" cx="4" cy="81" r="13" /><path className="f2-sky" d="M104 70h8v24h-8zM115 64h9v30h-9z" />
      </g>
    ),
    Item: () => <path className="f2-l-wood" d="M44 101h32" opacity="0" />,
  },
  // Saves the spot beside him for somebody.
  旁: {
    slot: 'around',
    Item: () => (
      <g>
        <g transform="translate(92 44) scale(.8)">
          <path fill="none" stroke="var(--cast-edge)" strokeWidth="7" strokeDasharray="12 10" strokeLinecap="round" d="M44 21C49 10 54 5 60 5s11 5 16 16c11-6 25-2 31 10 3 9-6 14-16 11 4 10 6 19 6 29 0 22-16 34-37 34S23 93 23 71c0-10 2-19 6-29-10 3-19-2-16-11 6-12 20-16 31-10Z" />
        </g>
        <path className="rig-red" d="M128-6h24v30h12l-24 28-24-28h12Z" />
      </g>
    ),
  },
  // Cap, paddle, whistle: move along, please.
  警: {
    slot: 'head',
    size: 1.04,
    Item: () => (
      <g>
        <path className="f2-blue" d="M14 6C6-22 34-30 60-30s54 8 46 36C92 14 28 14 14 6Z" />
        <path className="f2-teal2" d="M24 8h72l-3 16H27Z" />
        <path className="muc-dark" d="M24 22q36-9 72 0-4 12-36 12T24 22Z" />
        <path className="rig-gold" d="m60-22 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" />
        <path className="f2-l-wood f2-fat" d="M130 112V58" />
        <circle className="rig-red" cx="130" cy="42" r="21" />
        <path className="rig-cream" d="M116 38h28v9h-28z" />
        <path className="f2-l-gold" d="M-6 96q14 12 34 4" />
        <path className="cast-silver" d="M-18 82h20v8h-6q0 12-12 10t-9-10Z" />
      </g>
    ),
  },
  // An old shoe he will not throw away. Something sprouted.
  旧: {
    slot: 'head',
    size: 0.96,
    Item: () => (
      <g transform="rotate(-8 60 6)">
        <path className="f2-wood" d="M38-28h34l2 26q34 2 40 18 2 8-4 10H32q-6-2-4-12Z" />
        <path className="f2-wood2" d="M28 18h84q4 12-6 12H34q-8 0-6-12Z" />
        <ellipse className="f2-wood2" cx="55" cy="-28" rx="17" ry="5" />
        <path className="f2-l-cream f2-thin" d="m66-20 14 8M68-8l16 6M80-18l-12 6M84-6l-14 4" />
        <path className="f2-mustard" d="m88 8 16 2-3 14-15-3Z" />
        <path className="f2-l-leaf" d="M54-28q-4-12 2-20" />
        <path className="f2-leaf" d="M56-46c-18 2-20-10-20-10 12-4 20 2 20 10ZM57-46c2-14 16-14 20-12-2 12-10 14-20 12Z" />
        <path className="f2-l-edge" d="M16-18q14 2 18 14M112-20q-16 8-24 18M118-6l-22 8" />
      </g>
    ),
  },
  // Everything you need, except what you came for.
  具: hand(
    <g>
      <path className="cast-silver" d="m96 100-14-44 14-6 14 46Z" />
      <path className="f2-l-edge f2-thin" d="m86 60 5 3-2 6 5 3-2 6 5 3-2 6 5 3" />
      <path className="f2-l-wood f2-fat" d="M128 100l8-44" />
      <path className="f2-gray" d="m122 46 30 7-3 13-10-3-2 6-9-2 2-7-11-2Z" />
      <path className="f2-l-gray" d="M118 98V70m-7-12q-1 12 7 12t7-12" />
      <path className="f2-l-wood" d="M104 98c0-16 30-16 30 0" />
      <path className="rig-red" d="M86 96h66l-5 32H91Z" />
      <path className="rig-red-2" d="M84 94h70v9H84Z" />
      <rect className="rig-gold" x="112" y="105" width="14" height="10" rx="2" />
    </g>,
  ),
  // The largest cup the shop owns, filled to the brim.
  咖: hand(
    <g>
      <path className="f2-l-teal f2-fat" d="M108 84c-18-6-18 28 4 24" />
      <path className="f2-teal" d="M106 72h50c0 30-8 48-25 48s-25-18-25-48Z" />
      <ellipse className="f2-wood2" cx="131" cy="72" rx="25" ry="7" />
      <ellipse className="cast-paper" cx="131" cy="124" rx="28" ry="6" />
      <path className="rig-cream" d="M131 90c6-6 14 2 0 14-14-12-6-20 0-14Z" />
      <path className="rig-steam" d="M120 60c-8-10 8-14 0-26M135 58c-8-10 8-14 0-26M148 60c-6-8 6-12 0-20" />
    </g>,
  ),
  // A beard of pure froth.
  啤: hand(
    <g>
      <path className="f2-l-gold f2-fat" d="M134 80c24-2 24 36 0 36" />
      <path className="f2-mustard f2-e" d="M90 66h46v60q0 8-8 8H98q-8 0-8-8Z" />
      <path className="f2-l-cream" d="M100 80v42M112 80v42M124 80v42" />
      <path className="rig-cream f2-e" d="M86 68c-10-4-6-20 6-18 0-14 20-16 24-4 10-10 28-2 22 12 10 2 8 14-2 12-2 12-14 10-14 2H98c0 6-12 6-12-4Z" />
      <circle className="rig-cream f2-e" cx="142" cy="40" r="6" /><circle className="rig-cream f2-e" cx="128" cy="28" r="4" />
    </g>,
  ),
  // Clockwork: wind him up and off he goes.
  器: {
    slot: 'back',
    Back: () => (
      <g>
        <path className="f2-l-gray f2-fat" d="M92 62 132 40" />
        <path className="rig-gold" d="M128 40c-12-20 4-36 14-24 10-12 28 2 14 20-8 8-18-4-14-10 4 6-4 24-14 14Z" />
        {[[4, 96, 26], [-6, 44, 19]].map(([x, y, r]) => (
          <g key={x}>
            <circle className="f2-l-gray" cx={x} cy={y} r={r} fill="none" strokeDasharray="8 7" style={{ strokeWidth: 11, strokeLinecap: 'butt' }} />
            <circle className="cast-silver" cx={x} cy={y} r={r - 3} />
            <circle className="f2-gray" cx={x} cy={y} r={r / 3} />
          </g>
        ))}
      </g>
    ),
    Item: () => (
      <g>
        <path className="f2-l-gray" d="M60 6v-18" />
        <circle className="rig-red" cx="60" cy="-19" r="8" />
        <path className="f2-l-gold f2-thin" d="M44-22l-8-4M76-22l8-4M60-34v-7" />
      </g>
    ),
  },
  // Napping as a bridge. Boats pass under.
  桥: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f2-sky" d="M-22 122q11-7 22 0t22 0 22 0 22 0 22 0 22 0 22 0v10H-22Z" />
        <path className="rig-red" d="M-26 122Q4 90 60 90t86 32h-24c-14-16-34-20-62-20s-48 4-62 20Z" />
        <path className="f2-l-red" d="M-16 92Q10 74 60 74t76 18M-16 92v18M12 80v16M108 80v16M136 92v18" />
        <path className="f2-l-cream f2-thin" d="M8 108l8-8M112 100l8 8" />
      </g>
    ),
  },
  // The lion dance head: it is always a festival.
  庆: {
    slot: 'head',
    size: 1.04,
    Item: () => (
      <g>
        <path className="rig-gold" d="M2 34c-10-8-4-16 2-14-8-10 2-18 8-14h96c6-4 16 4 8 14 6-2 12 6 2 14-8-10-18 4-26-4-8 10-22 2-32 8-10-6-24 2-32-8-8 8-18-6-26 4Z" />
        <path className="rig-red" d="M10 14C0-18 20-32 40-26q4-16 20-16t20 16c20-6 40 8 30 40Z" />
        <circle className="rig-cream f2-e" cx="36" cy="-8" r="13" /><circle className="rig-cream f2-e" cx="84" cy="-8" r="13" />
        <circle className="muc-dark" cx="39" cy="-6" r="6" /><circle className="muc-dark" cx="81" cy="-6" r="6" />
        <path className="f2-teal" d="M48 6q12-10 24 0-12 10-24 0Z" />
        <path className="rig-cream" d="M26 14h68l-6 9-6-7-6 7-6-7-6 7-4-7-4 7-6-7-6 7-6-7-6 7Z" />
        <circle className="f2-teal" cx="60" cy="-36" r="6" />
        <path className="f2-l-orange" d="M-10-30l8 9M-14-6H-2M130-30l-8 9M134-6h-12" />
      </g>
    ),
  },
  // This patch is taken. There is a rope.
  区: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f2-l-red f2-fat" d="M-18 92q32 26 78 24t78-24" />
        {[-18, 60, 138].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i === 1 ? 16 : 0})`}>
            <path className="rig-gold" d="M-5 90h10v36H-5z" />
            <circle className="rig-gold" cy="86" r="8" />
            <ellipse className="f2-wood2" cy="128" rx="14" ry="5" />
          </g>
        ))}
      </g>
    ),
  },
  // Flip-flop search, night shift.
  找: {
    slot: 'hand',
    size: 0.94,
    Item: held(
      <g>
        <path className="f2-beam" d="M132 90 172 50q14 34-4 72l-36-18Z" />
        <path className="f2-gray" d="m98 100 22-10 6 14-22 10Z" />
        <path className="rig-red" d="m116 86 16-8 9 22-16 7Z" />
        <circle className="rig-gold" cx="114" cy="96" r="3" />
      </g>,
    ),
  },
  // Captain of a tower of three.
  队: {
    slot: 'head',
    size: 0.96,
    Item: () => (
      <g>
        <path className="f2-l-red f2-fat" d="M40 33q20-7 40 0" />
        <g transform="translate(20 -28) scale(.66) rotate(-9 60 60)"><Mini /><path className="f2-l-gold f2-fat" d="M38 34q22-9 44 0" /></g>
        <g transform="translate(46 -72) scale(.46) rotate(15 60 60)"><Mini /><path className="f2-l-teal f2-fat" d="M38 34q22-9 44 0" /></g>
      </g>
    ),
  },
  // First prize, never takes it off.
  元: {
    slot: 'neck',
    Item: () => (
      <g>
        <path className="rig-red" d="M22 76 40 76 66 100l-12 8Z" />
        <path className="f2-blue" d="M98 76H80L54 100l12 8Z" />
        <circle className="rig-gold" cx="60" cy="115" r="23" />
        <circle className="f2-l-wood f2-thin" cx="60" cy="115" r="17" fill="none" />
        <path className="rig-cream" d="M57 103h9v24h-9V113l-6 4-4-6Z" />
      </g>
    ),
  },
  // Bangs the old wheel rim: lunch.
  堂: {
    slot: 'around',
    Item: () => (
      <g>
        <path className="f2-wood" d="M-26 108h172v36H-26Z" />
        <path className="f2-wood2" d="M-30 102h180v10H-30Z" />
        {[-20, 26, 72].map((x, i) => (
          <g key={x}>
            <path className="cast-silver f2-e" d={`M${x} 86h38l-5 17h-28Z`} />
            <path className={['f2-orange', 'f2-leaf', 'rig-cream'][i]} d={`M${x + 4} 87q6-12 15-6 9-8 15 6Z`} />
          </g>
        ))}
        <path className="f2-l-edge" d="M-4 72q-6-8 0-16M42 70q-6-8 0-16M90 70q-6-8 0-16" />
        <path className="f2-l-wood f2-fat" d="M116 96 138 46" />
        <ellipse className="cast-silver f2-e" cx="142" cy="36" rx="13" ry="11" />
      </g>
    ),
  },
  // Pitched his tent wherever he happened to be.
  营: {
    slot: 'back',
    size: 0.92,
    Back: () => (
      <g>
        <path className="f2-leaf" d="M60-18 150 126H-30Z" />
        <path className="f2-leaf2" d="M60-18 92 126H28Z" />
        <path className="rig-cream" d="m60-4 8 14H52Z" />
        <path className="f2-l-wood f2-thin" d="M60-18v-16M-2 82-28 120M122 82l28 38" />
        <path className="rig-red" d="M60-34h22l-7 6 7 6H60Z" />
      </g>
    ),
    Item: () => (
      <g>
        <path className="f2-l-wood f2-fat" d="m-22 128 24-8M-20 118l20 12" />
        <path className="f2-orange" d="M-10 120c-12-8-2-16 0-26 10 8 16 20 0 26Z" />
        <path className="rig-gold" d="M-10 120c-6-4 0-8 0-13 5 4 8 10 0 13Z" />
      </g>
    ),
  },
  // Looks at one speck of dust all morning.
  察: {
    slot: 'eyes',
    Item: () => (
      <g>
        <path className="f2-l-gray f2-fat" d="M128 122V86q0-30-30-36" />
        <path className="f2-teal2" d="M94 122h54v10H94z" />
        <path className="f2-teal" d="m68 56 14-20 44 30-14 20Z" />
        <path className="f2-teal2" d="m62 52 18-24 8 6-18 24Z" />
        <circle className="rig-gold" cx="120" cy="80" r="7" />
        <ellipse className="muc-dark" cx="76" cy="64" rx="13" ry="13" />
        <ellipse className="f2-sky" cx="76" cy="64" rx="8" ry="8" />
        <circle className="muc-white" cx="79" cy="61" r="3" />
        <path className="f2-l-gray" d="M92 108h34" />
        <path className="rig-cream f2-e" d="M94 100h28v6H94z" />
      </g>
    ),
  },
  // Bought every flower at once.
  束: {
    slot: 'hand',
    size: 0.9,
    Item: held(
      <g>
        <path className="f2-l-leaf" d="M108 104 98 66M110 104l8-50M112 104l26-38" />
        <path className="f2-leaf" d="M96 62c-22 2-20-22-4-20 0-18 26-16 26-4 16-14 36 0 26 12 20 4 10 28-10 18-4 12-30 8-38-6Z" />
        <g className="f2-pink"><circle cx="92" cy="42" r="13" /><circle cx="141" cy="56" r="12" /></g>
        <g className="rig-red"><circle cx="118" cy="26" r="14" /><circle cx="112" cy="56" r="11" /></g>
        <circle className="rig-gold" cx="142" cy="30" r="12" />
        <g className="rig-cream"><circle cx="92" cy="42" r="4" /><circle cx="118" cy="26" r="4.5" /><circle cx="141" cy="56" r="4" /><circle cx="142" cy="30" r="4" /></g>
        <path className="rig-straw cast-board" d="M86 68l54 4-26 48Z" />
        <path className="rig-red" d="M108 106c-14-10-16 6-2 4l-4 14 10-12 8 12-2-14c14 2 6-16-4-4Z" />
      </g>,
    ),
  },
  // Two shoes, both the same, very proud of it.
  双: {
    slot: 'around',
    Item: () => (
      <g>
        {[-26, 82].map((x) => (
          <g key={x} transform={`translate(${x} 96)`}>
            <path className="rig-red" d="M4 4q10-8 26-2l4 12q30 2 30 16v2H0V14Z" />
            <path className="rig-cream f2-e" d="M-2 30h66v8q0 4-6 4H2q-4 0-4-4Z" />
            <path className="f2-l-cream" d="m16 4 14 8M14 11l14 8M10 18l14 7" />
            <circle className="rig-cream" cx="12" cy="24" r="4" />
          </g>
        ))}
      </g>
    ),
  },
  // Homesick, in the hat from home.
  乡: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="cast-board" d="M60-28C40-10 8 14-18 28q78 14 156 0C112 14 80-10 60-28Z" />
        <path className="f2-l-edge f2-thin" d="M60-26 30 30M60-26l30 56M60-26v60M30 2q30 8 60 0M10 16q50 10 100 0" />
        <path className="f2-l-red f2-thin" d="M14 30q-4 36 24 62M106 30q4 36-24 62" />
        <path className="f2-l-leaf f2-thin" d="M68 86q30 2 48-24" />
        <path className="rig-gold" d="M112 68c-4-12 6-18 14-18 0 10-4 18-14 18ZM106 74c6 2 14 0 16-6-8-4-14 0-16 6Z" />
      </g>
    ),
  },
  // A small chimney, always on.
  烟: {
    slot: 'head',
    size: 0.92,
    Item: () => (
      <g>
        <path className="f2-brick" d="M42-8h36l4 30H38Z" />
        <path className="f2-wood2" d="M36-18h48V-7H36Z" />
        <path className="f2-l-cream f2-thin" d="M41 2h38M39 13h42M54-7v9M68 2v11M50 13v9" />
        <g className="cast-silver">
          <circle cx="68" cy="-31" r="9" /><circle cx="86" cy="-40" r="12" /><circle cx="110" cy="-37" r="15" /><circle cx="135" cy="-26" r="11" />
        </g>
      </g>
    ),
  },
  // Mail straight into the head.
  邮: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f2-wood" d="M52 8h16v14H52z" />
        <path className="f2-leaf2" d="M18 14v-22q0-22 22-22h40q22 0 22 22v22Z" />
        <path className="f2-leaf" d="M18 14v-22q0-22 21-22t21 22v22Z" />
        <path className="muc-dark" d="M26-6h26v6H26z" />
        <path className="cast-paper" d="M24-22h30v18H24Z" />
        <path className="f2-l-edge" d="m24-22 15 11 15-11" />
        <path className="f2-l-red f2-fat" d="M102-2h14v-40" />
        <path className="rig-red" d="M116-44h24v18h-24z" />
      </g>
    ),
  },
  // Dressed for a date, far too early.
  约: {
    slot: 'neck',
    Item: () => (
      <g transform="translate(0 5)">
        <path className="rig-red" d="M60 101C44 90 22 82 18 90s-4 30 2 34 24-6 40-15c16 9 34 19 40 15s6-26 2-34-26 0-42 11Z" />
        <rect className="rig-red-2" x="50" y="92" width="20" height="20" rx="6" />
        <g className="rig-cream"><circle cx="31" cy="99" r="3" /><circle cx="34" cy="113" r="3" /><circle cx="89" cy="99" r="3" /><circle cx="86" cy="113" r="3" /></g>
        <path className="f2-l-leaf" d="M104 96q18-8 24-32" />
        <path className="rig-red" d="M128 66c-14 0-16-16-10-20l6 6 6-10 6 10 6-4c4 8-2 18-14 18Z" />
      </g>
    ),
  },
  // Juggles whatever was lying about.
  杂: {
    slot: 'head',
    Item: () => (
      <g>
        <path className="f2-l-edge f2-thin" d="M-4 38C-20-44 140-44 124 38" strokeDasharray="3 10" />
        <path className="f2-orange" d="M-18 18q14-18 30 0-16 16-30 0ZM10 18l12-10v20Z" />
        <path className="f2-teal" d="M10-28h20v14c0 12-20 12-20 0Z" />
        <path className="rig-gold" d="m60-52 5 12 13 2-10 9 3 13-11-7-11 7 3-13-10-9 13-2Z" />
        <path className="f2-blue" d="M92-30h12l2 12q16 2 16 10v4H90Z" />
        <circle className="rig-red" cx="128" cy="18" r="13" />
      </g>
    ),
  },
  // A glass of fresh orange, taller than it should be.
  汁: hand(
    <g>
      <path className="f2-glassdome" d="M94 62h50l-7 62h-36Z" />
      <path className="f2-orange" d="M97 76h44l-6 45h-32Z" />
      <path className="f2-l-red" d="M118 108 136 36h16" />
      <circle className="rig-gold" cx="94" cy="62" r="17" />
      <path className="f2-l-cream f2-thin" d="M94 48v28M80 62h28M84 52l20 20M104 52 84 72" />
      <circle className="f2-l-orange" cx="94" cy="62" r="17" fill="none" />
      <path className="rig-cream" d="M104 88q4-4 8 0M122 100q4-4 8 0" />
    </g>,
    0.9,
  ),
  // Holds the umbrella for someone smaller.
  助: {
    slot: 'hand',
    size: 1.04,
    Item: held(
      <g>
        <path className="f2-l-wood" d="M108 108V100L134 44" />
        <path className="f2-mustard" d="M92 34C100-4 164 4 176 56q-11-10-21 0-10-12-21-3-9-12-21-4-10-10-21-15Z" />
        <path className="f2-l-wood f2-thin" d="m136 18-2 26" />
        <circle className="rig-gold" cx="138" cy="14" r="4.5" />
        <path className="f2-l-leaf" d="M146 122v-20" />
        <path className="f2-leaf" d="M146 106c-16 0-18-12-18-12 12-4 18 2 18 12ZM146 102c0-14 16-12 18-10-2 10-10 12-18 10Z" />
        <path className="f2-brick" d="M132 120h28l-5 14h-18Z" />
        <path className="f2-l-blue f2-thin" d="m166 68-3 9M172 86l-3 9M122 20l-2-8" />
      </g>,
    ),
  },
  // Beep. Paid.
  付: hand(
    <g>
      <rect className="muc-dark" x="99" y="58" width="40" height="62" rx="8" />
      <rect className="cast-paper" x="104" y="66" width="30" height="42" rx="2" />
      <path className="muc-dark" d="M108 70h9v9h-9zM122 70h8v8h-8zM108 86h8v8h-8zM121 83h4v4h-4zM126 90h5v5h-5zM119 94h5v7h-5zM109 98h6v5h-6zM127 100h4v4h-4z" />
      <path className="f2-l-teal" d="M146 70q8 12 0 24M156 62q14 20 0 40" />
    </g>,
  ),
}
