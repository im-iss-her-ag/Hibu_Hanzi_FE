// The contract between the drawing (figure/) and the app (everything else in this folder). See docs/muc-dong-hanh.md.

/** What his eyes say while nothing happens. */
/** squint: > <, thrown against something. */
export type Mood = 'idle' | 'happy' | 'sleepy' | 'oops' | 'calm' | 'squint'
/** Sitting: y = 0 is the edge he sits on, his tentacles hang below it. */
export type Pose = 'stand' | 'sit'
export type Outfit = 'scarf' | 'night' | 'crown'
/** Played once, then back to rest. */
/** land: only the give of touching down. */
export type Act = 'hop' | 'cheer' | 'nod' | 'oops' | 'wave' | 'stir' | 'land'

export interface FigureProps {
  /** Height from the top of his head to the ground or the edge he sits on, in px. */
  size: number
  mood?: Mood
  pose?: Pose
  outfit?: Outfit
  /** Where he looks: -1..1 each way. */
  look?: { x: number; y: number }
  className?: string
}

/** Moved from outside, frame by frame (Yard.tsx): what the body does then. */
export interface Drive {
  /** loose: hanging free; stand, sit: as in that pose */
  legs: 'loose' | Pose
  /** how far the tips are swept, in drawing units, in his own directions */
  tip: [number, number]
  /** squash, 0 at rest */
  q: number
  eye: Mood
}

export interface FigureHandle {
  act: (what: Act) => void
  /** From the first call on, his own frames stop. */
  drive: (now: Drive, dt: number) => void
}
