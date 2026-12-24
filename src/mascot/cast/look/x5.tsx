// Hai Cửa, its darkest two: 46 and 50.
import { DOWN_L, DOWN_R, type Arm } from '../../shape'
import { FIST_L, FIST_R, HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import type { LookPart } from '../types'
import { Grip, inWind, oneOf } from './kit'
import './x5.css'

// ---------- 046 Tu La Nộ ----------

/** When he is at ease the blaze is down to a candle. */
const low = (mood: LookPart['mood']) => oneOf(mood, 'near', 'sleep', 'sleepy', 'yawn', 'sad', 'tender', 'shy', 'sip')
const BLAZE = 'M32 42C13 30 11 10 25-9c0 12 6 19 14 18C33-8 45-22 66-31c-7 15-3 26 9 29 1-13 10-22 25-23-10 10-9 19-3 27 7 1 12-3 14-12 11 20 3 42-22 54Z'
const WICK = 'M50 15C41 5 46-9 63-20c-3 11 11 13 11 24 0 6-3 9-6 12Z'
const EMBER = 'M58 9c-5-6-1-12 5-17 0 7 9 9 6 17-2 4-9 4-11 0Z'

/** Hair of a kind, so it takes the ink; two drops of it have jumped clean off. */
const Flame = ({ mood }: LookPart) => (
  <g className={inWind(mood) ? 'x5-bent' : low(mood) ? 'x5-calm' : 'x5-blaze'}>
    <path d={low(mood) ? WICK : BLAZE} />
    {!low(mood) && <path d="M5-2c6 7 9 11 6 15s-10 3-11-2 1-8 5-13ZM116-29c4 6 7 9 5 12s-8 3-9-1 1-7 4-11Z" />}
  </g>
)

/** A knuckle wrapped in gauze: he has hit a great many characters. */
const Wrap = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle className="cast-paper" r="9" />
    <path className="x5-tape" d="M-7-3 4 7M-6-7 8 5M2-8l5 4" />
  </g>
)

/** Where the left hand is, mood by mood. */
function knuckle(mood: LookPart['mood']): readonly [number, number] | null {
  if (oneOf(mood, 'own', 'angry')) return [10, 61]
  if (oneOf(mood, 'cheer', 'scared')) return [9, 55]
  return oneOf(mood, 'idle', 'happy', 'think', 'sleep', 'sleepy', 'write', 'wave', 'yawn', 'bored', 'dizzy', 'bubble', 'tender', 'sip') ? [12, 102] : null
}

function Fury({ mood }: LookPart) {
  const fist = knuckle(mood)
  return (
    <g>
      <g className={inWind(mood) ? 'x5-bent' : 'x5-lick'}>
        <path className="rig-red" d={low(mood) ? EMBER : 'M43 33C34 22 38 8 47-1c1 8 5 12 9 12-4-13 3-24 13-30-4 13 1 21 8 25 4-2 7-6 7-11 10 13 8 30-5 38-11-7-25-7-36 0Z'} />
      </g>
      {/* Steam out of both fins. */}
      {oneOf(mood, 'own', 'angry', 'charge', 'nag', 'cheer') && (
        <>
          {[1, -1].map((side) => (
            <g key={side} transform={side < 0 ? 'translate(120 0) scale(-1 1)' : undefined}>
              <g className="x5-jet">
                <path className="cast-paper" d="M10 27C7 13-12 12-15 23c-12-5-23 6-16 16-9 9 4 23 15 15 8 11 27 5 25-7 10-4 11-15 1-20Z" />
              </g>
            </g>
          ))}
        </>
      )}
      {mood === 'near' ? <Wrap x={88} y={90} /> : fist && <Wrap x={fist[0]} y={fist[1]} />}
    </g>
  )
}

/** Brows in one great V, pinprick eyes, and a mouth that is mostly teeth. */
const Roar = () => (
  <g className="x5-quake">
    <path className="muc-white" d="M26 55 58 72c-5 10-29 9-32-17ZM94 55 62 72c5 10 29 9 32-17Z" />
    <circle className="muc-dark" cx="46" cy="70" r="3.400" />
    <circle className="muc-dark" cx="74" cy="70" r="3.400" />
    <path className="muc-line x5-brow" d="M22 44 57 66M98 44 63 66" />
    <path className="muc-mouth-open" d="M35 81q25-11 50 0l-5 14q-20 15-40 0Z" />
    <path className="rig-teeth" d="M38 82q22-9 44 0l-2 6q-20-8-40 0ZM43 95q17 7 34 0l-2 4q-15 9-30 0Z" />
    <path className="rig-vein" d="M88 24v6q0 4-4 4h-6M98 24v6q0 4 4 4h6M78 42h6q4 0 4 4v6M108 42h-6q-4 0-4 4v6" />
  </g>
)

/** Blowing on his sore hand, brows let go for once. */
const BLOW: Arm = ['M91 84c10 6 9 15-3 6', 88, 90]
const Blown = () => (
  <g>
    <path className="muc-line" d="M33 64q10 8 20 0M67 64q10 8 20 0" />
    <circle className="muc-mouth-open" cx="68" cy="84" r="4.500" />
    <path className="muc-line x5-breath" d="M75 82l8-2M76 87l7 2" />
  </g>
)

// ---------- 050 Người Gác Hai Cửa ----------

/** A key taller than he is, stood on its bit. */
const Staff = ({ mood }: LookPart) => (mood === 'near' ? null : (
  <g>
    <path className="x5-shaft" d="M-5 14v110M-5 100h-13M-5 112h-9M-5 123h-13" />
    <circle className="x5-bow" cx="-5" cy="0" r="13" />
    <circle className="x5-knob" cx="-5" cy="-19" r="5.500" />
  </g>
))

/** One sleeve of daylight, one of night. */
function Robe({ mood }: LookPart) {
  return (
    <g>
      <path className="cast-paper" d="M60 106 38 91C22 91 3 100-12 116l5 15c10-9 19-14 29-15l-4 13c13 4 28 4 42 2Z" />
      <path className="x5-dusk" d="m60 106 22-15c16 0 35 9 50 25l-5 15c-10-9-19-14-29-15l4 13c-13 4-28 4-42 2Z" />
      <path className="rig-gold-line" d="m37 92 23 15 23-15M60 109v20" />
      {mood === 'near' ? (
        <g>
          {/* The key at rest for once, and an old map he still holds the wrong way up. */}
          <g transform="rotate(-10 60 116)">
            <circle className="x5-bow x5-small" cx="30" cy="117" r="9" />
            <path className="x5-shaft" d="M39 117h56M82 117v10M94 117v10" />
          </g>
          <g transform="rotate(14 104 112)">
            <path className="cast-paper" d="m88 100 11-4 11 4 11-4v28l-11 4-11-4-11 4Z" />
            <path className="rig-red-line" d="M92 116q8-10 12-2t12-6" />
            <path className="cast-jade" d="M93 101h11l-5.500 9Z" />
          </g>
        </g>
      ) : (
        mood !== 'back' && <Grip d="M31 94C18 96 8 84-5 82" />
      )}
    </g>
  )
}

/** Painted down the middle: one half is laughing, the other has no need to. */
const Halves = () => (
  <g>
    <path className="x5-half" d="M60 5C54 5 49.500 10 44 19 32 38 23 52 23 71c0 22 16 34 37 34Z" />
    <path className="x5-halfline" d="M29 68q13-21 27 0M29 45q12-13 26-5" />
    <path className="muc-mouth-open" d="M60 80c-8 0-15-1-22-4 1 12 11 20 22 20Z" />
    <ellipse className="muc-cheek" cx="31" cy="79" rx="6.500" ry="4.500" />
    <path className="muc-white" d="M64 64h27c0 9-6 14-13.500 14S64 73 64 64Z" />
    <circle className="muc-dark" cx="77" cy="68" r="5.500" />
    <circle className="muc-white" cx="79" cy="66.500" r="1.800" />
    <path className="rig-lid" d="M62 64h31" />
    <path className="muc-line muc-line-thin" d="M66 50h22M60 87h19" />
  </g>
)

export const LOOKS: Record<number, RigLook> = {
  46: {
    id: 46,
    slot: 'head',
    underHeld: true,
    tweak: { lid: 0.2, slant: 7, tempo: 1.5 },
    brows: [[3, 20], [3, -20]],
    mouths: { smile: 'frown', grin: 'grit' },
    face: { eyes: 'none', mouth: 'none', arms: [FIST_L, FIST_R], blush: 'none', Eyes: Roar },
    near: { eyes: 'none', mouth: 'none', arms: [DOWN_L, BLOW], front: 'right', brows: [[-3, -12], [-3, 12]], blush: 'big', Eyes: Blown },
    Item: Fury,
    Skin: Flame,
  },
  50: {
    id: 50,
    slot: 'neck',
    tweak: { lid: 0.42, gaze: [0, 0.15], tempo: 0.45 },
    // Half a smile: the other half is busy keeping still.
    mouths: { smile: 'smirk', grin: 'smile', open: 'o' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Eyes: Halves },
    // The only time both halves agree.
    near: { eyes: 'happy', mouth: 'grin', arms: [HOLD_L, HOLD_R], front: 'both', brows: [[-3, -8], [-3, 8]], blush: 'big' },
    Item: Robe,
    Back: Staff,
  },
}
