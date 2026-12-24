import { memo, useEffect, useId, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import type { MucMood } from '../Muc'
import { usePersona } from '../cast/people'
import type { CastLook, LookPart } from '../cast/types'
import { BODY, CHEEK_L, CHEEK_R, CHIN_R, DOWN_L, DOWN_R, FIN_L, FIN_R, LEGS, PEN_R, UP_L, UP_R, type Arm } from '../shape'
import '../mascot.css'
import './rig.css'

/** The whole cast. The first eight are the ones Muc.tsx can also draw. */
export type SoulMood =
  | MucMood
  | 'sleepy' | 'yawn' | 'scorn' | 'nag' | 'bored' | 'pout' | 'back'
  | 'dizzy' | 'scared' | 'zoom' | 'splat' | 'charge'
  | 'proud' | 'shy' | 'point'
  | 'munch' | 'sip' | 'read' | 'bubble'
  | 'tender' | 'angry' | 'sad'
  /** The face only this persona makes. */
  | 'own'
  /** How it sits with its closest friend. */
  | 'near'
  | 'dry'

/** Things worn. One mask at a time: pushed up, over the eyes, or lifted on one side. */
export type Wear = 'mask-up' | 'mask-on' | 'mask-peek' | 'leafhat' | 'band' | 'glasses' | 'santa' | 'turban'
/** Things held when the mood does not bring its own. */
export type Prop = 'lantern' | 'envelope'

export interface RigProps {
  mood?: SoulMood
  wear?: readonly Wear[]
  prop?: Prop | null
  /** Who he is. Leave out for whoever is on the seat, null for Mực himself. */
  cast?: CastLook | null
  /** Rendered height in px (width follows). Omit to size it from CSS (`--muc-h`). */
  size?: number
  /** 0..1: how full of ink the body is. */
  ink?: number
  /** Which way the pupils look, -1..1 on each axis. */
  look?: { x: number; y: number }
  /** `point` only: where to, in degrees. 0 = right, 90 = down, 180 = left. */
  aim?: number
  still?: boolean
  className?: string
}

// ---------- parts ----------

export const HIP_L: Arm = ['M29 84C12 80 8 97 29 98', 31, 98]
export const HIP_R: Arm = ['M91 84c17-4 21 13 0 14', 89, 98]
export const FOLD_L: Arm = ['M27 87c6 14 26 16 44 9', 73, 95]
export const FOLD_R: Arm = ['M93 87c-6 13-26 14-44 6', 47, 92]
export const WAG_R: Arm = ['M91 84c13 1 18-8 16-20', 106, 61]
export const FLAT_L: Arm = ['M29 82C18 82 9 78 1 71', -1, 70]
export const FLAT_R: Arm = ['M91 82c11 0 20-4 28-11', 121, 70]
const TRAIL_L: Arm = ['M31 86c-5 12-5 20-3 29', 28, 117]
const TRAIL_R: Arm = ['M89 86c5 12 5 20 3 29', 92, 117]
export const HOLD_L: Arm = ['M29 85c-3 10 6 14 16 12', 47, 97]
export const HOLD_R: Arm = ['M91 85c3 10-6 14-16 12', 73, 97]
export const LIFT_R: Arm = ['M91 84c12 2 18-3 20-12', 112, 71]
export const FIST_L: Arm = ['M29 84C14 88 5 78 9 63', 10, 61]
export const FIST_R: Arm = ['M91 84c15 4 24-6 20-21', 110, 61]
export const LIMP_L: Arm = ['M30 87c-8 6-10 16-8 27', 22, 115]
export const LIMP_R: Arm = ['M90 87c8 6 10 16 8 27', 98, 115]

export type EyeKind = 'open' | 'happy' | 'closed' | 'squint' | 'spiral' | 'soft' | 'none'
export type Mouth = 'smile' | 'grin' | 'open' | 'o' | 'flat' | 'frown' | 'smirk' | 'tut' | 'wobble' | 'yawn' | 'puff' | 'chew' | 'blow' | 'grit' | 'pity' | 'kiss' | 'cat' | 'none'

export interface Face {
  eyes: EyeKind
  /** Upper eyelid, 0 open .. 1 shut. */
  lid?: number
  /** Slope of the lids in px: + inner corners lower (cross), - outer corners lower (tired). */
  slant?: number
  pupil?: number
  /** Fixed gaze; default is `look`. 'side' = out of the corner of the eye, toward `look`. */
  gaze?: readonly [number, number] | 'side'
  /** Each brow as [dy, degrees], left then right. */
  brows?: readonly [readonly [number, number] | null, readonly [number, number]]
  mouth: Mouth
  arms: readonly [Arm, Arm]
  /** Arms in front of the body, in the lighter ink. */
  front?: 'both' | 'right'
  blush?: 'big' | 'none'
  /** Drawn in place of `eyes`; a mask over the eyes hides it too. */
  Eyes?: () => ReactNode
  /** Whatever else is on the face: tears, slipped glasses, a shadow. */
  Extra?: () => ReactNode
  /** The whole face moved down (or up, negative): a chin raised or dropped. */
  lift?: number
  /** Class on the face, for a face that moves as one. */
  motion?: string
}

/** What the rig can take from a persona on top of `CastLook`. */
export interface RigLook extends CastLook {
  /** Parts of the body itself (ears, tail, mane): they take the ink like the fins do. */
  Skin?: (p: LookPart) => ReactNode
  /** Its own way of drawing a shared mouth. */
  mouths?: Partial<Record<Mouth, Mouth>>
  /** Its hands are taken as well as its `slot`: no envelope, no lantern. */
  handsFull?: true
  /** Brows it always has when the shared face brings none. */
  brows?: Face['brows']
  /** In flight it does not swim: gone here, there again. */
  blink?: boolean
  /** Its thing goes over what he wears but under what he holds (a neck piece goes under both). */
  underHeld?: boolean
}

const REST = [DOWN_L, DOWN_R] as const

/** Sad is not sad without one: a fat tear welling under one eye and another on its way down. */
function Tear() {
  return (
    <g>
      <path className="rig-water" d="M33 74c5 6 17 6 22 0" />
      <g className="rig-tear">
        <path className="rig-sweat" d="M37 76c5 7 7.5 11 7.5 14.500a7.500 7.500 0 0 1-15 0c0-3.500 2.500-7.500 7.500-14.500Z" />
        <circle className="muc-white" cx="34.5" cy="89" r="2.2" />
      </g>
    </g>
  )
}

const FACES: Record<Exclude<SoulMood, 'dry' | 'own' | 'near'>, Face> = {
  idle: { eyes: 'open', mouth: 'smile', arms: REST },
  happy: { eyes: 'happy', mouth: 'grin', arms: REST },
  cheer: { eyes: 'happy', mouth: 'open', arms: [UP_L, UP_R] },
  think: { eyes: 'open', gaze: [0.7, -0.9], mouth: 'frown', arms: [DOWN_L, CHIN_R], front: 'right' },
  oops: { eyes: 'open', pupil: 5.5, gaze: [0, 0.5], mouth: 'o', arms: [CHEEK_L, CHEEK_R], front: 'both' },
  sleep: { eyes: 'closed', mouth: 'o', arms: REST },
  write: { eyes: 'open', gaze: [0.9, 0.1], mouth: 'smile', arms: [DOWN_L, PEN_R] },
  wave: { eyes: 'open', mouth: 'grin', arms: [DOWN_L, UP_R] },

  sleepy: { eyes: 'open', lid: 0.56, slant: -4, gaze: [0, 0.7], mouth: 'flat', arms: REST },
  yawn: { eyes: 'closed', brows: [[-3, -8], [-3, 8]], mouth: 'yawn', arms: [DOWN_L, UP_R] },
  scorn: { eyes: 'open', lid: 0.48, gaze: 'side', brows: [null, [-5, 9]], mouth: 'smirk', arms: [HIP_L, HIP_R] },
  nag: { eyes: 'open', lid: 0.36, slant: 5, mouth: 'tut', arms: [HIP_L, WAG_R] },
  bored: { eyes: 'open', lid: 0.46, slant: -1, gaze: 'side', mouth: 'flat', arms: [DOWN_L, CHIN_R], front: 'right' },
  pout: { eyes: 'closed', brows: [[5, 16], [5, -16]], mouth: 'puff', arms: [FOLD_L, FOLD_R], front: 'both', blush: 'big' },
  back: { eyes: 'none', mouth: 'none', arms: [HIP_L, HIP_R], blush: 'none' },
  dizzy: { eyes: 'spiral', mouth: 'wobble', arms: REST },
  scared: { eyes: 'open', pupil: 4.6, brows: [[-5, -14], [-5, 14]], mouth: 'wobble', arms: [UP_L, UP_R] },
  zoom: { eyes: 'open', lid: 0.24, slant: 5, gaze: [0, -0.8], mouth: 'grin', arms: [TRAIL_L, TRAIL_R] },
  splat: { eyes: 'squint', mouth: 'wobble', arms: [FLAT_L, FLAT_R] },
  charge: { eyes: 'squint', mouth: 'puff', arms: [CHEEK_L, CHEEK_R], front: 'both', blush: 'big' },
  proud: { eyes: 'happy', brows: [[-4, 0], [-4, 0]], mouth: 'open', arms: [HIP_L, HIP_R], blush: 'big' },
  shy: { eyes: 'happy', mouth: 'smile', arms: [CHEEK_L, CHEEK_R], front: 'both', blush: 'big' },
  point: { eyes: 'open', mouth: 'grin', arms: REST },
  munch: { eyes: 'happy', mouth: 'chew', arms: [HOLD_L, HOLD_R], front: 'both', blush: 'big' },
  sip: { eyes: 'closed', mouth: 'smile', arms: [DOWN_L, HOLD_R], front: 'right' },
  read: { eyes: 'open', lid: 0.2, gaze: [0, 0.9], mouth: 'smile', arms: [HOLD_L, HOLD_R], front: 'both' },
  bubble: { eyes: 'open', lid: 0.16, gaze: [1, 0], mouth: 'blow', arms: REST },
  tender: { eyes: 'soft', mouth: 'smile', arms: REST, blush: 'big' },
  angry: { eyes: 'open', lid: 0.34, slant: 9, pupil: 5.5, brows: [[6, 26], [6, -26]], mouth: 'grit', arms: [FIST_L, FIST_R], blush: 'none' },
  sad: { eyes: 'open', lid: 0.14, slant: -6, pupil: 10, gaze: [0, 0.7], brows: [[-3, -24], [-3, 24]], mouth: 'pity', arms: [LIMP_L, LIMP_R], Extra: Tear },
}

/** A shared face, the way this one wears it. Shut or drawn-on eyes stay as they are. */
function worn(face: Face, look: RigLook | null): Face {
  if (!look) return face
  const mouth = look.mouths?.[face.mouth] ?? face.mouth
  const brows = face.brows ?? (face.eyes === 'open' || face.eyes === 'happy' ? look.brows : undefined)
  if (face.eyes !== 'open') return { ...face, mouth, brows }
  const { lid = 0, slant = 0, gaze } = look.tweak
  return { ...face, mouth, brows, lid: Math.min(0.85, Math.max(0, (face.lid ?? 0) + lid)), slant: (face.slant ?? 0) + slant, gaze: face.gaze ?? gaze }
}

/** Everything that takes ink, drawn twice: pale underneath, dark on top and clipped at the ink level. */
function Shape({ arms, front, skin }: { arms: readonly [Arm, Arm]; front?: Face['front']; skin?: ReactNode }) {
  return (
    <>
      {skin}
      <g className="muc-legs">{LEGS.map((d, i) => <path key={i} className="muc-leg" style={{ animationDelay: `${i * -370}ms` }} d={d} />)}</g>
      <path className="muc-fin muc-fin-l" d={FIN_L} />
      <path className="muc-fin muc-fin-r" d={FIN_R} />
      <path d={BODY} />
      {arms.map(([d, x, y], i) => (
        <g key={i} className={`muc-arm muc-arm-${i ? 'r' : 'l'}${front === 'both' || (front === 'right' && i) ? ' rig-front' : ''}`}>
          <path className="muc-limb" d={d} />
          <circle cx={x} cy={y} r="7" />
        </g>
      ))}
    </>
  )
}

const EYE_X = [44, 76] as const

function Eyes({ face, look, id }: { face: Face; look: { x: number; y: number }; id: string }) {
  switch (face.eyes) {
    case 'none': return null
    case 'happy': return <path className="muc-line" d="M34 67c2-9 17-9 19 0M67 67c2-9 17-9 19 0" />
    case 'closed': return <path className="muc-line" d="M34 66c3 6 15 6 18 0M68 66c3 6 15 6 18 0" />
    case 'squint': return <path className="muc-line" d="m37 57 14 8-14 8M83 57l-14 8 14 8" />
    // Open, with the cheeks pushing up from under: wet, wide and very fond.
    case 'soft':
      return (
        <g className="muc-eyes">
          {EYE_X.map((cx, i) => {
            const d = `M${cx - 13.5} 70c-2-25 29-25 27 0q-13.500-9-27 0Z`
            return (
              <g key={cx}>
                <clipPath id={`${id}s${i}`}><path d={d} /></clipPath>
                <path className="muc-white" d={d} />
                <g clipPath={`url(#${id}s${i})`}>
                  <circle className="muc-dark" cx={cx} cy="62" r="9.500" />
                </g>
                <circle className="muc-white" cx={cx + 3.4} cy="58" r="3.400" />
                <circle className="muc-white" cx={cx - 3.6} cy="63.500" r="1.800" />
              </g>
            )
          })}
        </g>
      )
    case 'spiral':
      return (
        <g>
          {EYE_X.map((cx) => (
            <g key={cx}>
              <circle className="muc-white" cx={cx} cy="65" r="13" />
              <path className="rig-spiral" style={{ transformOrigin: `${cx}px 65px` }} d={`M${cx} 65c2-3 5 0 4 3-2 5-9 4-10-2-1-7 7-11 13-7 6 5 5 13 0 16`} />
            </g>
          ))}
        </g>
      )
  }
  const { lid = 0, slant = 0, pupil = 8, gaze } = face
  const at = gaze === 'side' ? { x: look.x > 0 ? 1 : -1, y: 0.25 } : gaze ? { x: gaze[0], y: gaze[1] } : look
  const y = 52 + lid * 26
  return (
    <g className="muc-eyes">
      {EYE_X.map((cx, i) => {
        // Height of the lid at the outer and inner end of this eye.
        const [a, b] = i ? [y + slant, y - slant] : [y - slant, y + slant]
        const half = Math.sqrt(Math.max(0, 169 - (y - 65) ** 2))
        const k = half / 15
        const m = (a + b) / 2
        return (
          <g key={cx}>
            {lid > 0 && <clipPath id={`${id}e${i}`}><path d={`M${cx - 15} ${a}L${cx + 15} ${b}V82H${cx - 15}Z`} /></clipPath>}
            <g clipPath={lid > 0 ? `url(#${id}e${i})` : undefined}>
              <circle className="muc-white" cx={cx} cy="65" r="13" />
              <g className="muc-pupil" style={{ translate: `${at.x * 3.6}px ${at.y * 3.6}px` }}>
                <circle className="muc-dark" cx={cx} cy="65" r={pupil} />
                <circle className="muc-white" cx={cx + 2.8} cy="62" r="2.6" />
              </g>
            </g>
            {lid > 0 && <path className="rig-lid" d={`M${cx - half} ${m + (a - m) * k}L${cx + half} ${m + (b - m) * k}`} />}
          </g>
        )
      })}
    </g>
  )
}

function MouthPart({ kind }: { kind: Mouth }) {
  switch (kind) {
    case 'none': return null
    case 'open': return <path className="muc-mouth-open" d="M52 80h16c0 6-3 10-8 10s-8-4-8-10Z" />
    case 'o': return <ellipse className="muc-mouth-open" cx="60" cy="84" rx="3.5" ry="4" />
    case 'yawn': return <g className="rig-yawn"><ellipse className="muc-mouth-open" cx="60" cy="85" rx="7.5" ry="8.5" /><path className="rig-tongue" d="M54.5 89.5c1-4 10-4 11 0-1 5-10 5-11 0Z" /></g>
    case 'puff': return <path className="muc-line muc-line-thin" d="M56 86c2-4 6-4 8 0" />
    case 'chew': return <ellipse className="muc-mouth-open rig-chew" cx="60" cy="82" rx="4.5" ry="3" />
    case 'blow': return <circle className="muc-mouth-open" cx="70" cy="83" r="3.2" />
    case 'tut': return <ellipse className="muc-mouth-open rig-tut" cx="59" cy="84" rx="5" ry="4" />
    case 'grit': return <g><path className="rig-teeth" d="M46 83c0-3 2-5 5-4q9 3 18 0c3-1 5 1 5 4v6c0 3-2 5-5 4q-9-3-18 0c-3 1-5-1-5-4Z" /><path className="rig-gums" d="M48 86l5-3 5 6 4-6 5 6 5-3" /></g>
    case 'kiss': return <circle className="rig-kiss" cx="60" cy="84" r="4.2" />
  }
  const d = {
    smile: 'M55 82c2 3 8 3 10 0', grin: 'M53 81c3 5 11 5 14 0', flat: 'M55 84h10', frown: 'M56 84c3-2 6-2 9 0', smirk: 'M53 85c6 1 11-1 14-6', wobble: 'M50 85q2.5-5 5 0t5 0 5 0 5 0',
    pity: 'M51 89c3-7 7-7 9-5s6 0 9 5', cat: 'M50 81q5 7 10 0q5 7 10 0',
  }[kind]
  return <path className="muc-line muc-line-thin" d={d} />
}

const LASH = (x: number) => `M${x} 63c3 5.5 13 5.5 16 0m-13.5 4.5-2 4m7.5-3v4.5m5.5-5.5 2 4`

/** A satin sleeping mask with two sleeping eyes stitched on it: the joke is that they show when his own do not. */
function Mask({ at }: { at: 'up' | 'on' | 'peek' }) {
  return (
    <g className={`rig-mask rig-mask-${at}`}>
      <path className="rig-strap" d="M25 61c-3 1-3 6 0 7M95 61c3 1 3 6 0 7" />
      <path className="rig-red" d="M26 62c0-10 12-13 34-9 22-4 34-1 34 9 0 11-9 19-19 19-8 0-11-6-15-6s-7 6-15 6c-10 0-19-8-19-19Z" />
      <path className="rig-stitch" d={LASH(36) + LASH(68)} />
    </g>
  )
}

function Worn({ item }: { item: Wear }): ReactNode {
  switch (item) {
    case 'mask-up': return <Mask at="up" />
    case 'mask-on': return <Mask at="on" />
    case 'mask-peek': return <Mask at="peek" />
    // Nón lá: his head was made for it.
    case 'leafhat':
      return (
        <g className="rig-hat">
          <path className="rig-straw" d="M60-10c2 0 3 1 5 3l45 30c4 3 2 7-3 8-26 6-68 6-94 0-5-1-7-5-3-8L55-7c2-2 3-3 5-3Z" />
          <path className="rig-straw-line" d="M45 0c9 4 21 4 30 0M29 11c18 7 44 7 62 0" />
        </g>
      )
    case 'band':
      return (
        <g>
          <g className="rig-tails"><path className="rig-red-2" d="m88 42 17-7c2 4 1 7-2 9l-13 3ZM88 45l15 7c0 4-3 6-6 6l-10-9Z" /></g>
          <path className="rig-band" d="M31 45c16-7 42-7 58 0" />
          <circle className="rig-red-2" cx="89" cy="45" r="4.5" />
        </g>
      )
    case 'glasses':
      return <path className="rig-glasses" d="M44 50a15 15 0 1 1 0 30 15 15 0 0 1 0-30ZM76 50a15 15 0 1 1 0 30 15 15 0 0 1 0-30ZM59 63q1-1.5 2 0M29 62l-6-3M91 62l6-3" />
    case 'santa':
      return (
        <g className="rig-hat">
          <path className="rig-red" d="M41 24C43 4 54-12 72-13c13-1 22 8 25 19-6-4-13-3-17 2 1 6 1 11 0 16-12-6-27-6-39 0Z" />
          <circle className="rig-cream rig-pom" cx="98" cy="8" r="7" />
          <path className="rig-fluff" d="M41 25c12-6 27-6 38 0" />
        </g>
      )
    // Khăn đóng, for Tết: wound in rings, open at the top.
    case 'turban':
      return (
        <g>
          <path className="rig-red" d="M30 35C27 20 44 12 60 12s33 8 30 23c-1 6-8 6-13 3-10-5-24-5-34 0-5 3-12 3-13-3Z" />
          <path className="rig-gold-line" d="M35 29c14-9 36-9 50 0M41 21c11-6 27-6 38 0" />
        </g>
      )
  }
}

const HATS: ReadonlySet<Wear> = new Set(['leafhat', 'band', 'santa', 'turban'])

function Held({ mood, prop }: { mood: SoulMood; prop: Prop | null }) {
  if (mood === 'write') {
    return (
      <g className="muc-brush">
        <path className="muc-brush-stick" d="M112 40 104 88" />
        <path className="muc-brush-ferrule" d="m104.5 85 -.8 6" />
        <path className="muc-brush-tip" d="M99.5 90.5 107.5 91.800C107 98 104 102 100.5 106 99 101 98.5 96 99.5 90.500Z" />
      </g>
    )
  }
  if (mood === 'munch') {
    // Bánh bao, one bite gone.
    return <g className="rig-bun"><path className="rig-cream" d="M42 103c0-10 8-15 18-15s18 5 18 15c0 5-4 7-9 7H51c-5 0-9-2-9-7Z" /><path className="rig-crease" d="M54 93c2 3 2 5 1 7M60 91v8M66 93c-2 3-2 5-1 7" /></g>
  }
  if (mood === 'sip') {
    return (
      <g>
        <path className="rig-steam" d="M66 78c-3-4 3-6 0-10M74 78c-3-4 3-6 0-10" />
        <path className="rig-cream" d="M58 86h24c0 11-4 18-12 18s-12-7-12-18Z" />
        <path className="rig-red-line" d="M59.5 91h21" />
      </g>
    )
  }
  if (mood === 'read') {
    return (
      <g>
        <path className="rig-red" d="M34 91c9-4 19-3 26 1 7-4 17-5 26-1v22c-9-4-19-3-26 1-7-4-17-5-26-1Z" />
        <path className="rig-cream-line" d="M60 93v20" />
        <path className="rig-cream" d="M42 97h10v11H42z" />
      </g>
    )
  }
  if (mood === 'bubble') return <g><circle className="rig-ink-bubble" cx="98" cy="79" r="3.5" /><g className="rig-bubble"><circle className="rig-ink-bubble" cx="116" cy="66" r="13" /><path className="rig-bubble-shine" d="M108 64c1-4 4-6 7-6" /></g></g>
  if (prop === 'lantern') {
    return (
      <g className="rig-lantern">
        <path className="muc-brush-stick" d="M112 72 122 34" />
        <path className="rig-gold-line" d="M122 34v8" />
        <path className="rig-red" d="m122 40 5.5 11.5 12.5 1.7-9.2 8.7 2.3 12.5-11.1-6.1-11.1 6.1 2.3-12.5-9.2-8.7 12.5-1.700Z" />
        <circle className="rig-gold" cx="122" cy="58" r="5" />
      </g>
    )
  }
  if (prop === 'envelope') return <g transform="rotate(10 112 62)"><rect className="rig-red" x="99" y="42" width="24" height="34" rx="4" /><path className="rig-gold-line" d="M99 53c8 5 16 5 24 0" /><circle className="rig-gold" cx="111" cy="57" r="4" /></g>
  return null
}

/** Small signs around the head. */
function Mark({ mood }: { mood: SoulMood }) {
  switch (mood) {
    case 'sleep': return <g className="muc-zzz"><path d="M99 15h8l-8 9h8" /><path d="M113 0h6l-6 7h6" /></g>
    case 'bored': return <g className="rig-dots"><circle cx="98" cy="30" r="3.5" /><circle cx="109" cy="30" r="3.5" /><circle cx="120" cy="30" r="3.5" /></g>
    case 'dizzy': return <g className="rig-orbit"><g><circle cx="24" cy="14" r="4" /><circle cx="60" cy="2" r="3" /><circle cx="96" cy="14" r="4" /></g></g>
    case 'scared': return <path className="rig-sweat" d="M20 38c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13Z" />
    case 'pout': case 'nag': return <path className="rig-huff" d="M107 19v5q0 3-3 3h-5M114 19v5q0 3 3 3h5M99 34h5q3 0 3 3v5M122 34h-5q-3 0-3 3v5" />
    case 'shy': return <path className="rig-heart" d="M106 34c-9-7-11-11-8-15 3-3 7-2 8 2 1-4 5-5 8-2 3 4 1 8-8 15Z" />
    case 'proud': return <g className="rig-glint"><path d="M104 18v12M98 24h12" /><path d="M17 32v8M13 36h8" /></g>
    // Two small hearts going up: fond of you, not bashful.
    case 'tender': return <g className="rig-fond"><path className="rig-heart-2" d="M17 33c-8-6-9-10-6-13 2-2 5-2 6 1 1-3 4-3 6-1 3 3 2 7-6 13Z" /><path className="rig-heart-2" d="M7 13c-5-4-6-6-4-8 1.500-1.500 3-1.300 4 .6 1-1.900 2.500-2.100 4-.6 2 2 1 4-4 8Z" /></g>
    // Steam from both sides and the vein that says it.
    case 'angry':
      return (
        <g>
          <path className="rig-vein" d="M100 8v6q0 4-4 4h-6M110 8v6q0 4 4 4h6M90 28h6q4 0 4 4v6M120 28h-6q-4 0-4 4v6" />
          <g className="rig-fume"><circle cx="9" cy="40" r="6" /><circle cx="1" cy="31" r="4.5" /><circle cx="14" cy="28" r="3.5" /></g>
        </g>
      )
    default: return null
  }
}

/** Three days without a lesson: the same Mực, dried flat and pegged to a line. One new character brings him back. */
function Dry({ className, style, who }: { className: string; style?: CSSProperties; who: RigLook | null }) {
  return (
    <svg className={`muc rig rig-dry ${className}`} viewBox="0 0 120 130" style={style} data-cast={who?.id} aria-hidden="true" focusable="false">
      <path className="rig-line-rope" d="M-14 4c40 8 108 8 148 0" />
      <g className="rig-swing">
        <g transform="translate(8.4 12) scale(.86 .9)">
          {who?.Back && <who.Back mood="dry" free />}
          <g className="rig-dried">
            {LEGS.map((d, i) => <path key={i} className="muc-leg" d={d} />)}
            <path className="rig-dried-2" d={FIN_L} />
            <path className="rig-dried-2" d={FIN_R} />
            <path d={BODY} />
            <path className="muc-limb" d="M29 84c-5 6-6 14-5 22M91 84c5 6 6 14 5 22" />
          </g>
          <path className="rig-wrinkle" d="M50 30c6 3 14 3 20 0M46 42c9 4 19 4 28 0M52 96c5 2 11 2 16 0" />
          <Eyes face={{ eyes: 'open', lid: 0.5, slant: -3, mouth: 'flat', arms: REST }} look={{ x: 0, y: 0.6 }} id="dry" />
          <path className="muc-line muc-line-thin" d="M54 84c3-3 9-3 12 0" />
          {who && <who.Item mood="dry" free />}
        </g>
        <path className="rig-peg" d="M52-2h6v24h-6zM62-2h6v24h-6z" />
        <path className="rig-peg-spring" d="M51 9h18" />
      </g>
    </svg>
  )
}

// ---------- who he is ----------

/** While Mực shows the way, every seat that follows the duty roster shows him. */
let leading = false
const watchers = new Set<() => void>()
export function setLead(on: boolean): void {
  if (leading === on) return
  leading = on
  watchers.forEach((l) => l())
}
export const isLeading = () => leading
const watchLead = (l: () => void) => {
  watchers.add(l)
  return () => void watchers.delete(l)
}

/** The change of shift: a puff of ink over the swap, so that nobody just blinks into somebody else. */
const PUFF_MS = 480
// One cloud (the group fades as a whole, so overlaps leave no seams) and a few drops flung out of it.
const PUFFS = [
  [60, 66, 33, 0, -3], [35, 52, 21, -13, -9], [86, 48, 23, 14, -9], [58, 32, 22, 1, -14], [36, 90, 22, -13, 8], [83, 92, 21, 13, 9], [60, 101, 18, 0, 11],
  [12, 30, 5, -15, -10], [112, 62, 4, 17, -2], [17, 108, 3.5, -12, 9], [101, 14, 4.5, 11, -13],
] as const
function Puff() {
  return (
    <g className="rig-puffs">
      {PUFFS.map(([cx, cy, r, x, y], i) => <circle key={i} cx={cx} cy={cy} r={r} style={{ '--x': `${x}px`, '--y': `${y}px`, transformOrigin: `${cx}px ${cy}px` } as CSSProperties} />)}
    </g>
  )
}

/** Mực with his whole range of faces, hats and habits. Same body as Muc.tsx. Decorative: screen readers skip it. */
export const LivingMuc = memo(function LivingMuc({ mood = 'idle', wear = [], prop = null, cast, size, ink = 1, look = { x: 0, y: 0 }, aim = 0, still = false, className = '' }: RigProps) {
  const id = useId()
  const seated = usePersona()
  const led = useSyncExternalStore(watchLead, isLeading, isLeading)
  const who: RigLook | null = cast === undefined ? (led ? null : seated?.look ?? null) : cast
  // Who is shown, as a number; -1 = somebody the caller chose, whose comings and goings are the caller's affair.
  const shown = cast === undefined ? who?.id ?? 0 : cast === null ? 0 : -1
  const [shift, setShift] = useState({ id: shown, n: 0 })
  if (shown >= 0 && shift.id !== shown) setShift({ id: shown, n: shift.n + 1 })
  // Taken down once played: a `still` that comes and goes would otherwise play it again.
  const [settled, setSettled] = useState(0)
  useEffect(() => {
    if (!shift.n) return
    const t = window.setTimeout(() => setSettled(shift.n), PUFF_MS)
    return () => window.clearTimeout(t)
  }, [shift.n])
  const fresh = shift.n > settled
  const box = size ? { height: size, width: (size * 120) / 130 } : undefined
  if (mood === 'dry') return <Dry className={`${still ? 'muc-still ' : ''}${className}`} style={box} who={who} />

  const face = mood === 'own' ? who?.face ?? FACES.proud : mood === 'near' ? who?.near ?? FACES.idle : worn(FACES[mood], who)
  // Pointing uses the arm on that side, so it never crosses his face.
  const a = ((aim % 360) + 360) % 360
  const leftward = a > 90 && a < 270
  const free = face.arms[1] === DOWN_R && !(mood === 'point' && !leftward)
  const holds = prop && free && who?.slot !== 'hand' && !who?.handsFull ? prop : null
  const arms: readonly [Arm, Arm] = mood === 'point'
    ? leftward ? [['M29 82H-9', 0, 82], DOWN_R] : [DOWN_L, ['M91 82h38', 120, 82]]
    : holds ? [face.arms[0], LIFT_R] : face.arms
  const level = Math.max(0, Math.min(1, ink))
  const full = level >= 1
  // Lines are light on ink and dark on the pale part; the surface of the ink decides for each part of the face.
  const surface = full ? -20 : (1 - level) * 116 + 6
  const on = (y: number) => (surface > y ? 'rig-on-pale' : 'rig-on-ink')
  const eyesHidden = wear.includes('mask-on')
  const tempo = who?.tweak.tempo ?? 1
  const vars = mood === 'point' ? ({ '--aim': `${leftward ? a - 180 : a > 180 ? a - 360 : a}deg` } as CSSProperties) : undefined
  const skin = who?.Skin && <who.Skin mood={mood} free={free} />
  // Round the neck it goes under everything he puts on or picks up.
  const item = who && <who.Item mood={mood} free={free} />
  return (
    <svg
      className={`muc rig muc-${mood}${still ? ' muc-still' : ''}${leftward ? ' rig-left' : ''}${tempo === 1 ? '' : ' rig-tempo'} ${className}`}
      viewBox="0 0 120 130"
      style={{ ...box, ...vars, ...(tempo === 1 ? null : ({ '--tempo': tempo } as CSSProperties)) }}
      data-cast={who?.id}
      aria-hidden="true"
      focusable="false"
    >
      <g key={shift.n} className={fresh ? 'rig-pop' : undefined}>
        <g className="muc-body">
          {who?.Back && <who.Back mood={mood} free={free} />}
          {!full && <g className="muc-empty"><Shape arms={arms} front={face.front} skin={skin} /></g>}
          {!full && (
            <clipPath id={id}>
              <path className="muc-surf" style={{ translate: `0 ${(1 - level) * 116 + 6}px` }} d="M-60 0q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0v150H-60Z" />
            </clipPath>
          )}
          <g className="muc-ink" clipPath={full ? undefined : `url(#${id})`}><Shape arms={arms} front={face.front} skin={skin} /></g>
          <path className="muc-shine" d={mood === 'back' ? 'M81 47c-3-9-8-17-13-24' : 'M39 47c3-9 8-17 13-24'} />
          <g className={face.motion} transform={face.lift ? `translate(0 ${face.lift})` : undefined}>
            {!eyesHidden && <g className={`rig-eyes ${on(66)}`}>{face.Eyes ? <face.Eyes /> : <Eyes face={face} look={look} id={id} />}</g>}
            {face.brows && !eyesHidden && face.brows.map((b, i) => b && (
              <path key={i} className={`muc-line rig-brow ${on(46)}`} style={{ transform: `translateY(${b[0]}px) rotate(${b[1]}deg)`, transformOrigin: `${EYE_X[i]}px 46px` }} d={`M${EYE_X[i] - 9} 47q9-4 18 0`} />
            ))}
            {face.blush !== 'none' && [32, 88].map((cx) => <ellipse key={cx} className="muc-cheek" cx={cx} cy="81" rx={face.blush === 'big' ? 7.5 : 5.5} ry={face.blush === 'big' ? 5 : 3.8} />)}
            <g className={on(84)}><MouthPart kind={face.mouth} />{face.Extra && <face.Extra />}</g>
          </g>
          {who?.slot === 'neck' && item}
          {wear.map((worn) => (who?.slot === 'head' && HATS.has(worn) ? null : <Worn key={worn} item={worn} />))}
          {who?.underHeld && item}
          <Held mood={mood} prop={holds} />
          {who?.slot !== 'neck' && !who?.underHeld && item}
        </g>
      </g>
      <Mark mood={mood} />
      {fresh && <Puff key={`puff${shift.n}`} />}
    </svg>
  )
})
