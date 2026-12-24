// Realm 3, Công ty: Sếp Tổng, and a red tie longer than he is.
import type { LookPart } from '../types'
import { HIP_L, HIP_R, type RigLook } from '../../soul/rig'
import { inWind, oneOf } from './kit'

function Tie({ mood }: LookPart) {
  // From behind there is nothing of it to see (a line across there reads as a mouth).
  if (mood === 'back') return null
  // In a hurry it flies over his shoulder.
  const flying = inWind(mood)
  return (
    <g>
      <g className={oneOf(mood, 'cheer', 'proud') ? 'cast-flap' : 'cast-dangle'}>
        {flying ? (
          <path className="rig-red" d="M56 102c14 6 30 0 38-14 6-11 16-17 30-15l5 16c-11-2-16 3-21 12-11 19-35 24-55 9Z" />
        ) : (
          // Too long for him: the rest runs along the floor and ends out past his side, where a silhouette keeps it.
          <>
            <path className="rig-red" d="M55 103h10c1 12 6 20 16 20s20-1 31-5l20 8-15 15c-17-5-35 2-51-7-13-7-12-19-11-31Z" />
            <path className="cast-stripe" d="m55 113 11 5M60 130l10-9M90 136l-4-10M107 137l-7-14" />
          </>
        )}
      </g>
      <path className="cast-paper" d="M42 91q10 7 18 8l-11 10c-5-6-7-12-7-18ZM78 91q-10 7-18 8l11 10c5-6 7-12 7-18Z" />
      <path className="cast-knot" d="M52.500 97h15l-4 11h-7Z" />
    </g>
  )
}

/** Chin up, looking all the way down it. */
const Chin = () => <path className="muc-line muc-line-thin" d="M49 95q11 6 22 0" />

export const LOOKS: Record<number, RigLook> = {
  24: {
    id: 24,
    slot: 'neck',
    tweak: { lid: 0.24, slant: 1.500, gaze: [0, 0.6], tempo: 0.85 },
    mouths: { smile: 'smirk', grin: 'smirk' },
    face: { eyes: 'open', lid: 0.5, gaze: [0, 1.15], brows: [[-7, -9], [-7, 9]], mouth: 'frown', arms: [HIP_L, HIP_R], blush: 'none', lift: -8, Extra: Chin },
    Item: Tie,
  },
}
