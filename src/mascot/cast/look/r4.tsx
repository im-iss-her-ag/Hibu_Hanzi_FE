// Realm 4, Tiên Môn: Vô Ảnh Khách (a scarf that streams against the wind) and Đạo Trưởng (the horsetail whisk).
import type { LookPart } from '../types'
import { DOWN_L, DOWN_R } from '../../shape'
import type { RigLook } from '../../soul/rig'
import { Grip, inWind, oneOf } from './kit'

// ---------- 032 Vô Ảnh Khách ----------

/** Two loose ends and the wrap round his neck. `.cast-scarf` can be left behind by his trick (tricks.ts). */
function Scarf({ mood }: LookPart) {
  return (
    <g className="cast-scarf">
      <g className={inWind(mood) ? 'cast-whip' : 'cast-flow'}>
        {inWind(mood) ? (
          <path className="cast-violet" d="M36 90C14 86-6 96-40 84l8 11-10 8c28 8 52-1 78 4Z" />
        ) : (
          <>
            <path className="cast-violet-2" d="M35 98c-11 4-17 14-29 13l-17 4 9 8-3 11c14-2 19-10 29-9 10-1 18-10 22-19Z" />
            <path className="cast-violet" d="M36 89C20 92 13 73-3 74c-9 0-16 6-27 0l7 13-10 10c14 4 19-4 29 0 12 5 19 17 40 12Z" />
          </>
        )}
      </g>
      <path className="cast-violet" d="M27 90q33 14 66 0l3 11q-36 19-72 0Z" />
      <path className="cast-fold" d="M30 98q30 13 60 0" />
    </g>
  )
}

/** Here first: two narrow eyes out of the smoke. */
const Eyes = () => (
  <g className="cast-first">
    <path className="muc-white" d="M30 58q15-1 26 10-15 8-26-10ZM90 58q-15-1-26 10 15 8 26-10Z" />
    <circle className="muc-dark" cx="46" cy="66" r="4.500" />
    <circle className="muc-dark" cx="78" cy="66" r="4.500" />
  </g>
)
/** ...and the mouth 400 ms behind them, out of the last of it. */
const Mouth = () => (
  <g className="cast-late">
    <path className="muc-line muc-line-thin" d="M55 83q10 4 17-5" />
    <path className="cast-wisp" d="M76 84q7-3 5-9M46 85q-6 0-7-5" />
  </g>
)

// ---------- 033 Đạo Trưởng Tuỳ Duyên ----------

/** Drawn a little in from the hand's side: on Hôm nay the words start right beside him. */
function Whisk() {
  return (
    <g transform="translate(-6 0)">
      <path className="muc-brush-stick" d="M99 113 110 36" />
      <g className="cast-plume">
        <path className="cast-paper" d="M106 34c0-19 17-24 24-11 6 12 0 26 1 45 1 15 3 23 7 32-9-1-13-7-15-15 0 8 0 14 3 21-9-5-13-17-13-30 0-11 1-19-1-28-1-6-3-10-6-14Z" />
        <path className="cast-rule" d="M113 33c10-5 15 5 14 20-1 15 0 27 4 38M112 36c5 1 8 9 7 20-1 12-1 21 1 31" />
      </g>
      <path className="cast-jade" d="m104 31 13 2-1 9-13-2Z" />
    </g>
  )
}
const Held = ({ mood, free }: LookPart) => (free ? (
  <g className={oneOf(mood, 'nag', 'angry') ? 'cast-tap' : 'cast-held'}>
    <Whisk />
    <Grip d="M93 97c6-3 11-1 15 6" />
  </g>
) : null)
/** Hands busy: over the other shoulder. */
const Shouldered = ({ free }: LookPart) => (free ? null : <g transform="translate(120 -2) scale(-1 1) rotate(20 100 80)"><Whisk /></g>)

/** Three quarters shut, on something very far away. */
const Far = () => (
  <g>
    {[44, 76].map((cx) => (
      <g key={cx}>
        <path className="muc-white" d={`M${cx - 13} 65h26c-3 12-23 12-26 0Z`} />
        <circle className="muc-dark" cx={cx} cy="67.500" r="3.400" />
        <path className="rig-lid" d={`M${cx - 15} 64.500h30`} />
      </g>
    ))}
  </g>
)
/** An old sage's brows: long, white, and hanging past the eyes. */
const Brows = () => <path className="cast-brows" d="M56 52c-9-8-23-8-29 1-4 6-5 13-11 17M64 52c9-8 23-8 29 1 4 6 5 13 11 17" />

export const LOOKS: Record<number, RigLook> = {
  32: {
    id: 32,
    slot: 'neck',
    tweak: { lid: 0.22, slant: 3.500, gaze: [0.9, 0], tempo: 1.7 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Eyes, Extra: Mouth },
    Item: Scarf,
    blink: true,
  },
  33: {
    id: 33,
    slot: 'hand',
    tweak: { lid: 0.26, slant: -1, gaze: [0.15, -0.65], tempo: 0.55 },
    face: { eyes: 'none', mouth: 'smile', arms: [DOWN_L, DOWN_R], Eyes: Far, Extra: Brows },
    Item: Held,
    Back: Shouldered,
  },
}
