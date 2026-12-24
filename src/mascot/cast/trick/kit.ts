// What the tricks share: what a trick is given to play with, the places round the seat, a few small drawings. The
// machinery that plays them is in ../tricks.ts.
import type { SoulMood } from '../../soul/rig'

export type Spot = readonly [dx: number, dy: number]

/** What is true about this learner right now. A trick that shows a fact shows a real one, or does something else. */
export interface Know {
  /** The character learned last; null = none yet. */
  char: string | null
  /** The last ones learned, newest first (up to 12). */
  chars: readonly string[]
  /** Characters learned in all. */
  learned: number
  /** Cards waiting. */
  due: number
  /** Days this one and the learner have studied together. */
  days: number
  /** People met so far, this one included. */
  met: number
  /** Local hour 0..23. */
  hour: number
  /** A character learned about a month ago (20 to 45 days), and how many days ago that was. */
  old: { hanzi: string; days: number } | null
  /** The next card to come up again, and in how many days (1 or more). */
  next: { hanzi: string; days: number } | null
  /** A character that keeps slipping away (forgotten twice or more). */
  hard: string | null
  /** Characters learned per week lately; 0 = too early to tell. */
  pace: number
  /** The character not seen for longest (a week or more), and for how many days. */
  faded: { hanzi: string; days: number } | null
}

/** What a trick is given to play with. Every `await` on it ends the trick there if it has been cut short. */
export interface Act {
  /** The height he is drawn at, over the usual 96 px: distances and props follow it. */
  k: number
  pose: (mood: SoulMood | null) => void
  wait: (ms: number) => Promise<void>
  /** Animate and wait for the end; the last frame stays until the trick is over. */
  move: (el: Element, frames: Keyframe[], ms: number, easing?: string) => Promise<void>
  /** The persona's drawing on the seat. */
  body: Element
  seat: HTMLElement
  /**
   * The first of these places (of his centre, in px from the middle of the seat, at 96 px tall) where a box this big
   * covers nothing to read or press. null = nowhere: do it on the spot.
   */
  room: (width: number, height: number, spots: readonly Spot[]) => Spot | null
  /** A small drawing on the page (viewBox 40 x 40), centred at a place measured like `room`. */
  put: (at: Spot, width: number, height: number, svg: string) => HTMLElement
  smoke: (at: Spot) => void
  /** Something to say with it, in the bubble (60 characters at most). Once per trick, at the point of the joke. */
  say: (text: string) => void
  know: Know
}
export type Trick = (act: Act) => Promise<void>

export const px = ([x, y]: Spot) => `${x}px ${y}px`
export const HOME: Spot = [0, 0]
/** Beside the seat, a little up or down: where there is usually air. */
export const BESIDE: readonly Spot[] = [[-62, 6], [62, 6], [-54, -40], [54, -40], [0, -66]]
export const LOW: readonly Spot[] = [[62, 30], [-62, 30], [60, -6], [-60, -6], [-44, 22], [44, 26]]

/** Held up before him, under the face: where a thing goes when there is no air round the seat (a phone). */
export const FRONT: Spot = [0, 30]
const SHEET = '<rect class="cast-paper" x="3" y="3" width="34" height="34" rx="5"/>'
/** A place for a character, and how to draw it: in the air, or else on a sheet he holds up (ink on ink cannot be read). */
export function hold(a: Act, width: number, height: number, spots: readonly Spot[]): { at: Spot; cls: string; front: boolean } {
  const at = a.room(width, height, spots)
  if (at) return { at, cls: '', front: false }
  const sheet = a.put(FRONT, 46, 46, SHEET)
  void a.move(sheet, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 220).catch(() => {})
  return { at: FRONT, cls: ' cast-on-sheet', front: true }
}

/** One character, inked, for `put`. */
export const glyph = (hanzi: string, cls = 'cast-glyph'): string => `<text class="${cls}" x="20" y="21">${hanzi}</text>`
export const CARD = '<rect class="cast-paper" x="6" y="4" width="28" height="34" rx="4"/><path class="rig-red-line" d="M13 14h14M13 22h14M13 30h8"/>'
export const BUBBLE = '<circle class="cast-drop-bubble" cx="20" cy="20" r="12"/><path class="cast-shine" d="M13 17q2-5 7-6"/>'
export const STAR = '<path class="cast-star" d="m20 5 4.500 9.500 10.500 1.500-7.500 7.500 2 10.500-9.500-5-9.500 5 2-10.500L5 16l10.500-1.500Z"/>'
