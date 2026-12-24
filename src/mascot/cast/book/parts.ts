// The parts of the book that are their own chunks. Fetched a little ahead: loaded on the tap itself, each would show
// a third of a second late (React holds a first fallback that long).
import { preloadable } from '../../../data/preloadable'

export const Story = preloadable(() => import('./Story').then((m) => m.default))
export const Gate = preloadable(() => import('./Gate').then((m) => m.default))
export const Riddle = preloadable(() => import('./Riddle').then((m) => m.default))
export const Sticker = preloadable(() => import('./Sticker').then((m) => m.default))
/** Time for the screen underneath to settle first. */
export const AHEAD_MS = 1500
