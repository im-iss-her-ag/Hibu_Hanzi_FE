// Realm 9, Trời: Chị Nguyệt, sitting in the crescent, half her face in tonight's shadow.
import { useId } from 'react'
import { BODY, DOWN_L, DOWN_R } from '../../shape'
import type { RigLook } from '../../soul/rig'
import { litShare, moonPhase } from './moon'

/** Behind her: the whole crescent, one horn high. Her legs dangle over the front of it. */
const Crescent = () => (
  <g className="cast-rock">
    <path className="rig-gold" d="M-9 78C-7 118 24 139 62 139c41 0 70-36 63-103-4 40-28 68-61 70C32 108 6 98-9 78Z" />
    <g className="cast-crater">
      <circle cx="14" cy="111" r="4" />
      <circle cx="27" cy="128" r="5.500" />
      <circle cx="96" cy="126" r="6" />
      <circle cx="115" cy="96" r="4" />
    </g>
  </g>
)
const Nothing = () => null

/** Tonight's moon over her face: lit on the right while it waxes, on the left while it wanes. */
function Phase() {
  const id = useId()
  const phase = moonPhase(Date.now())
  // Never quite full or new: there is always a side to tell this face by.
  const lit = Math.max(0.24, Math.min(0.76, litShare(phase)))
  const x = 60 + (1 - 2 * lit) * 48
  return (
    <g transform={phase > 0.5 ? 'translate(120 0) scale(-1 1)' : undefined}>
      <clipPath id={id}><path d={BODY} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path className="cast-lit" d={`M60-6h70v122H60C${x} 92 ${x} 18 60-6Z`} />
        <path className="cast-shade" d={`M60-6h-70v122h70C${x} 92 ${x} 18 60-6Z`} />
      </g>
    </g>
  )
}

export const LOOKS: Record<number, RigLook> = {
  82: {
    id: 82,
    slot: 'back',
    tweak: { lid: 0.2, slant: -2, gaze: [0, 0.35], tempo: 0.65 },
    face: { eyes: 'open', lid: 0.34, slant: -2, gaze: [0, 0.5], mouth: 'smile', arms: [DOWN_L, DOWN_R], Extra: Phase },
    Item: Nothing,
    Back: Crescent,
  },
}
