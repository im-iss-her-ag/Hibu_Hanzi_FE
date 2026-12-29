// The contract between the drawing (figure/) and the app (everything else in this folder). See docs/muc-dong-hanh.md.

/** What his eyes say while nothing happens. */
export type Mood = 'idle' | 'happy' | 'sleepy' | 'oops' | 'calm'
/** Sitting: y = 0 is the edge he sits on, his tentacles hang below it. */
export type Pose = 'stand' | 'sit'
export type Outfit = 'scarf' | 'night' | 'crown'
/** Played once, then back to rest. */
export type Act = 'hop' | 'cheer' | 'nod' | 'oops' | 'wave' | 'stir'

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

export interface FigureHandle {
  act: (what: Act) => void
}
