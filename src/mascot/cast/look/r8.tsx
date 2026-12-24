// Realm 8, Đất: Ngựa Non Háu Chạy, a mane of ink blown back.
import type { LookPart } from '../types'
import { DOWN_L, DOWN_R } from '../../shape'
import type { RigLook } from '../../soul/rig'
import { inWind, oneOf } from './kit'

const streaming = (mood: LookPart['mood']) => (inWind(mood) || oneOf(mood, 'cheer', 'own') ? 'cast-gallop' : 'cast-mane')

/** Three locks flung back from the forehead. Hair takes the ink like the rest of him. */
const Mane = ({ mood }: LookPart) => (
  <g className={streaming(mood)}>
    <path className="muc-fin" d="M76 12C66-13 38-24 8-17c13 3 20 8 22 13C16-9 0-4-13 10c14-4 25-2 31 4C6 17-5 29-8 46c11-11 21-15 33-12-9 6-13 14-12 24 8-12 18-18 29-18Z" />
  </g>
)
/** The forelock over his brow. */
const Forelock = ({ mood }: LookPart) => (
  <g className={streaming(mood)}>
    <path className="cast-ink-2" d="M83 20C76-5 50-14 25-5c11 1 18 4 20 8C32 2 20 8 15 19c11-5 21-4 27 1-9 2-15 8-16 16 9-9 20-12 31-10 6-8 15-10 26-6Z" />
    <path className="cast-streak" d="M70 9C61-2 49-6 38-4M50 18c-8-4-15-4-22 0" />
  </g>
)

/** Neighing: eyes screwed up, lips flapping, every tooth on show. */
const Neigh = () => (
  <g>
    <ellipse className="cast-nostril" cx="52" cy="74" rx="3" ry="2.200" />
    <ellipse className="cast-nostril" cx="68" cy="74" rx="3" ry="2.200" />
    <g className="cast-neigh">
      <path className="muc-mouth-open" d="M36 82q6-6 12-2t12 0 12 0 12 2c0 16-10 24-24 24S36 98 36 82Z" />
      <path className="rig-teeth" d="M40 83q20-4 40 0v6q-20 4-40 0ZM47 100q13-5 26 0c-3 3-8 5-13 5s-10-2-13-5Z" />
      <path className="rig-gums" d="M50 82v8M60 82v9M70 82v8M60 98v7" />
    </g>
  </g>
)
const Squeeze = () => <path className="muc-line" d="m32 68 12-10 12 10M64 68l12-10 12 10" />

export const LOOKS: Record<number, RigLook> = {
  72: {
    id: 72,
    slot: 'head',
    tweak: { slant: 2.500, gaze: [0.75, -0.15], tempo: 2 },
    mouths: { smile: 'grin', grin: 'open' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], brows: [[-6, -12], [-6, 12]], blush: 'none', Eyes: Squeeze, Extra: Neigh, lift: -2 },
    Item: Forelock,
    Skin: Mane,
  },
}
