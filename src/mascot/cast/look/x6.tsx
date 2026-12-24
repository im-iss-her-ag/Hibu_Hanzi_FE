// Xưởng Truyện, its darkest two: 59 and 60.
import { DOWN_L, DOWN_R } from '../../shape'
import { HIP_L, HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import type { LookPart } from '../types'
import { Grip, oneOf } from './kit'
import './x6.css'

// ---------- 059 Thám Tử Bộ Thủ ----------

/** A felt hat, brim low over one side. */
const Hat = () => (
  <g>
    <path className="x6-felt" d="M31 17C29-8 37-25 48-22c5 1 7 6 12 6s7-5 12-6c11-3 19 14 17 39Z" />
    <path className="x6-band" d="M31 7q29-9 58 0v10q-29-8-58 0Z" />
    <path className="x6-felt" d="M-2 24c12-12 37-13 62-13s50 1 62 13c5 6-3 10-13 7-14-5-30-7-49-7s-35 2-49 7c-10 3-18-1-13-7Z" />
  </g>
)
/** Coat collar turned up against the weather, and the evidence still down the front of it. */
const Collar = () => (
  <g>
    <path className="x6-coat" d="M47 99 13 89c1 12 8 20 19 25l26-5ZM73 99l34-10c-1 12-8 20-19 25l-26-5Z" />
    <path className="x6-seam" d="m21 96 24 9M99 96l-24 9" />
    <path className="x6-crumb" d="M47 98l5-2 3 4-5 3ZM62 102l4-1 2 4-5 2ZM69 94l6 1-1 5-5-1ZM55 108l4 1-2 4ZM78 105l4-2 1 4Z" />
  </g>
)

function Sleuth({ mood }: LookPart) {
  // The case of the missing cake, closed: hat pushed back, glass put by, the culprit's mouth full.
  if (mood === 'near') {
    return (
      <g>
        <g transform="translate(8 -9) rotate(17 60 20)"><Hat /></g>
        <g transform="translate(0 9)">
        <ellipse className="cast-paper" cx="60" cy="118" rx="36" ry="8" />
        <path className="x6-sponge" d="m34 98 44-8 6 20-46 8Z" />
        <path className="x6-icing" d="m34 98 44-8 2 7c-4 6-8 1-11 5s-9-1-12 4-10-1-13 3-8 0-8-3Z" />
        <circle className="rig-red" cx="66" cy="89" r="5.5" />
        </g>
        <path className="x6-crumb" d="M41 88l5-1 1 4-5 2ZM73 87l4 1-2 4ZM93 120l5-2 1 5ZM24 118l4 1-3 3Z" />
        <Grip d="M31 94c-4 14 0 24 10 25" />
        <Grip d="M89 94c6 12 4 22-6 23" />
        <g transform="translate(120 104) rotate(58)">
          <path className="x6-handle" d="M0 14v18" />
          <circle className="x6-rim" r="14" />
        </g>
      </g>
    )
  }
  const shut = oneOf(mood, 'happy', 'cheer', 'shy', 'proud', 'munch', 'sleep', 'yawn', 'pout', 'sip', 'charge')
  return (
    <g>
      <Collar />
      {mood !== 'back' && (
        <g>
          <path className="x6-handle" d="m113 83 19 35" />
          <circle className="x6-lens" cx="93" cy="62" r="28" />
          {shut ? (
            <path className="muc-line x6-thick" d="M74 68q19-21 38 0" />
          ) : mood === 'own' ? (
            <g>
              <path className="muc-white" d="M68 62q25-30 50 0-25 24-50 0Z" />
              <circle className="muc-dark" cx="88" cy="62" r="7" />
              <path className="rig-gold x6-ping" d="M101 40q2 13 15 15-13 2-15 15-2-13-15-15 13-2 15-15Z" />
            </g>
          ) : (
            <g className="muc-eyes">
              <circle className="muc-white" cx="93" cy="62" r="22" />
              <circle className="muc-dark" cx="93" cy="62" r="14" />
              <circle className="muc-white" cx="99" cy="55" r="5.5" />
            </g>
          )}
          <circle className="x6-rim" cx="93" cy="62" r="28" />
          <path className="cast-shine" d="M73 51c3-7 8-11 15-13" />
          <Grip d="M93 98c10 9 21 12 32 7" />
        </g>
      )}
      <g transform="rotate(-6 60 20)"><Hat /></g>
    </g>
  )
}

/** Light through a blind, the whole face in stripes, and one eye has found something. */
const Noir = () => (
  <g>
    <path className="x6-blind" d="M30 36 87 28l4 8-64 9ZM24 56l71-10 2 9-74 11ZM23 78l74-11v9l-73 11ZM27 97l67-10-4 8-57 8Z" />
    <path className="muc-white" d="M29 62l27 7c-3 8-22 7-27-7Z" />
    <circle className="muc-dark" cx="47" cy="68" r="2.8" />
    <path className="muc-line" d="m27 52 30 13" />
    <path className="muc-white" d="M64 65q12-15 27-3-14 13-27 3Z" />
    <circle className="muc-dark" cx="76" cy="63.5" r="3.8" />
    <path className="muc-line" d="M45 87q18 9 32-7M77 76l5 6" />
  </g>
)

// ---------- 060 Người Máy Tập Cười ----------

type Pixels = 'open' | 'happy' | 'shut' | 'cross' | 'sad' | 'dizzy'
const EYE: Record<Exclude<Pixels, 'open'>, string> = {
  happy: 'M-9 0h6v6h-6zM-3-6h6v6h-6zM3 0h6v6h-6z',
  shut: 'M-9-3h18v6h-18z',
  cross: 'M-9-9h6v6h-6zM-3-3h6v6h-6zM3 3h6v6h-6z',
  sad: 'M-9 3h6v6h-6zM-3-3h6v6h-6zM3-9h6v6h-6z',
  dizzy: 'M-9-9h6v6h-6zM-3-3h6v6h-6zM3 3h6v6h-6zM-9 3h6v6h-6zM3-9h6v6h-6z',
}
const LIPS = { smile: 'M50 80h5v5h-5zM55 85h10v5h-10zM65 80h5v5h-5z', flat: 'M52 82h16v5h-16z', open: 'M51 79h18v13h-18z', frown: 'M50 87h5v-5h10v5h5v-5h-5v-5h-10v5h-5z' }
const pixelsFor = (mood: LookPart['mood']): [Pixels, keyof typeof LIPS] =>
  oneOf(mood, 'happy', 'cheer', 'proud', 'shy', 'munch', 'tender', 'near') ? ['happy', mood === 'cheer' || mood === 'proud' ? 'open' : 'smile']
  : oneOf(mood, 'sleep', 'sleepy', 'sip', 'yawn', 'pout', 'charge', 'splat', 'bored') ? ['shut', mood === 'yawn' ? 'open' : 'flat']
  : oneOf(mood, 'angry', 'nag', 'scorn', 'zoom') ? ['cross', 'frown']
  : oneOf(mood, 'sad', 'oops', 'scared') ? ['sad', 'frown']
  : mood === 'dizzy' ? ['dizzy', 'flat']
  : ['open', oneOf(mood, 'wave', 'point') ? 'smile' : 'flat']

/** The screen it wears for a face, bolted on at the sides. */
const Glass = () => (
  <g>
    <path className="x6-tin" d="M25 62H11a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14ZM95 62h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H95Z" />
    <path className="x6-wire" d="M8 72H0M112 72h8" />
    <rect className="x6-glass" x="24" y="49" width="72" height="47" rx="11" />
  </g>
)
const Blush = () => <path className="x6-pink" d="M28 78h5v5h-5zM33 83h5v5h-5zM87 78h5v5h-5zM82 83h5v5h-5z" />

function Screen({ mood }: Pick<LookPart, 'mood'>) {
  const [eyes, lips] = pixelsFor(mood)
  return (
    <g>
      <Glass />
      {[44, 76].map((cx, i) => (
        <g key={cx} transform={`translate(${cx} 65)`}>
          <g className={eyes === 'open' ? 'muc-eyes x6-own-origin' : undefined}>
            {eyes === 'open' ? (
              <>
                <path className="x6-lit" d="M-9-9h18v18h-18z" />
                <path className="muc-dark" d="M-3-5h8v8h-8z" />
              </>
            ) : (
              // The slanted ones lean toward each other.
              <path className="x6-lit" d={EYE[eyes]} transform={i ? 'scale(-1 1)' : undefined} />
            )}
          </g>
        </g>
      ))}
      <path className="x6-lit" d={LIPS[lips]} />
      {eyes === 'sad' && <path className="x6-tear" d="M33 76h6v6h-6zM33 84h6v6h-6z" />}
      {mood !== 'angry' && <Blush />}
    </g>
  )
}

/** Two square eyes, a mouth that is one dash, and a bar that has hardly started. */
const Booting = () => (
  <g>
    <Glass />
    <path className="x6-lit" d="M31 53h24v24h-24zM65 53h24v24h-24z" />
    <path className="muc-dark" d="M43 54h11v11h-11zM66 65h11v11h-11z" />
    <path className="x6-lit" d="M50 85h20v5h-20z" />
    <Blush />
    <path className="x6-led x6-glitch" d="M65 68h24v4h-24z" />
    <path className="x6-slot" d="M37 36h46v9h-46z" />
    <path className="x6-led x6-load" d="M39 38h7v5h-7z" />
  </g>
)
const Friendly = () => <Screen mood="near" />

/** An aerial with a bulb on it, and a tin box to be box-shaped in. Its face is the screen. */
function Robot({ mood }: LookPart) {
  return (
    <g>
      {mood !== 'back' && !oneOf(mood, 'own', 'near') && <g className="x6-screen"><Screen mood={mood} /></g>}
      <path className="x6-tin" d="M13 98h94v14a5 5 0 0 1-5 5H18a5 5 0 0 1-5-5Z" />
      <path className="x6-tin" d="M13 102H5v11h8ZM107 102h8v11h-8Z" />
      <path className="x6-slot" d="M36 102h48v11H36z" />
      <g className="x6-bar">
        {[0, 1, 2, 3].map((i) => <path key={i} className="x6-led" style={{ animationDelay: `${i * 400}ms` }} d={`M${39 + i * 11} 104.5h9v6h-9z`} />)}
      </g>
      <circle className="x6-led" cx="24" cy="107.5" r="4.5" />
      <circle className="x6-slot" cx="96" cy="107.5" r="4.5" />
      <g className={oneOf(mood, 'sad', 'sleep', 'sleepy', 'bored', 'splat') ? 'x6-droop' : 'x6-aerial'}>
        <path className="x6-wire" d="M60 8V1l-9-5 18-6-18-6 9-5v-5" />
        <circle className="x6-bulb" cx="60" cy="-25" r="9" />
      </g>
      {mood === 'near' && (
        // The file called "vui", which it has not yet found the way to open.
        <g transform="rotate(-9 60 108)">
          <path className="cast-paper" d="M43 93h26l9 9v24H43Z" />
          <path className="x6-fold" d="M69 93v9h9" />
          <text className="x6-vui" x="60" y="115">vui</text>
          <Grip d="M27 102c4 12 10 15 18 10" />
          <Grip d="M93 102c-4 12-10 15-18 10" />
        </g>
      )}
    </g>
  )
}

export const LOOKS: Record<number, RigLook> = {
  59: {
    id: 59,
    slot: 'head',
    underHeld: true,
    handsFull: true,
    tweak: { lid: 0.3, slant: 3, gaze: [0.7, 0.35], tempo: 0.8 },
    brows: [[3, 10], [-3, -10]],
    mouths: { smile: 'smirk' },
    face: { eyes: 'none', mouth: 'none', arms: [HIP_L, DOWN_R], blush: 'none', Eyes: Noir },
    near: { eyes: 'happy', mouth: 'chew', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
    Item: Sleuth,
  },
  60: {
    id: 60,
    slot: 'head',
    underHeld: true,
    tweak: { tempo: 0.9 },
    mouths: { grin: 'smile' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Eyes: Booting },
    near: { eyes: 'none', mouth: 'none', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'none', Eyes: Friendly },
    Item: Robot,
  },
}
