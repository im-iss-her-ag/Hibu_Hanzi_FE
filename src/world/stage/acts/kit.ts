// The drawings and the choreography of what passes by (../Passing.tsx), a file for each realm so that a visit fetches
// only its own. A drawing is "class path|class path|…"; "@x,y,r" in a path is a circle, "q cls x y s" a small squid,
// "t cls x y size text" writing.
import type { Key } from '../passing'

/** drawing, width, height, keys, idle motion (a class), z (default: y of the first key). */
export type Actor = readonly [string, number, number, readonly Key[], string?, number?]
export type Act = readonly [name: string, tap: string, cast: readonly Actor[], says: readonly (readonly [t: number, who: number, text: string])[]]
export type Plays = Record<string, (half: number) => Act>

/** The line the walkers cross on, in front of everybody. */
export const G = 874
