// What the looks share. Same 120 x 130 box as the rig; flat shapes, soft corners, colours from the tokens (rig.css).
import type { SoulMood } from '../../soul/rig'

export const oneOf = (mood: SoulMood, ...moods: SoulMood[]) => moods.includes(mood)
/** Going fast, or blown about. */
export const inWind = (mood: SoulMood) => oneOf(mood, 'zoom', 'scared', 'splat')

/** A tentacle wrapped round something he is holding. */
export const Grip = ({ d }: { d: string }) => <path className="cast-grip" d={d} />
