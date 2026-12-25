// Xứ Mực: the land the squids live in, open to everybody from the first visit. Ten realms, a hundred squids each: the
// ten of the cast (mascot/cast) and ninety neighbours, every one born from a character of its own. The plan and the
// rules of drawing and writing: docs/xu-muc.md.
import type { ReactNode } from 'react'
import type { LookPart } from '../mascot/cast/types'
import type { SoulMood } from '../mascot/soul/rig'

// ---------- the neighbours ----------

/** One neighbour in words. Its id is its place: 101 + 90 × (realm − 1) + index. */
export type FolkRow = readonly [
  /** The character it was born from. */
  hanzi: string,
  name: string,
  /** What it is up to, in the app's own voice; reads on after the name. At most 60 characters. */
  does: string,
  /** The face it wears when nothing happens. */
  mood: SoulMood,
  /** Said when tapped. At most 60. */
  hi: string,
  /** Its character in use, true to the dictionary. At most 90. */
  chu: string,
  /** Said to nobody in particular, about the weather or the day. At most 60. */
  idle: string,
]
/** Two of the same realm talking: who starts, who answers, then lines in turn (2 to 4, at most 44 characters each). */
export type Chat = readonly [a: string, b: string, ...lines: string[]]

export interface FolkLook {
  /** Where its thing sits, as in `CastLook`. 'head' leaves no room for a hat. */
  slot: 'head' | 'eyes' | 'neck' | 'back' | 'hand' | 'around'
  Item: (p: LookPart) => ReactNode
  Back?: (p: LookPart) => ReactNode
  /** Parts of the body itself: ears, tail, horns. They take the colour of the ink. */
  Skin?: (p: LookPart) => ReactNode
  /** 0.72 (a child) .. 1.12 (a giant). Left out = 1. */
  size?: number
}

// ---------- the land ----------

export type Sky = 'dawn' | 'day' | 'dusk' | 'night'
export type Weather = 'clear' | 'cloudy' | 'wind' | 'drizzle' | 'rain' | 'storm' | 'fog' | 'snow' | 'petals' | 'leaves' | 'fireflies' | 'meteors'

/**
 * How a thing moves. The motion is on the element itself, never inside its drawing, so that the compositor does it.
 * sway: bends with the wind, foot fixed · flap: a flag, a banner, hung from its top · bob: up and down on water or air ·
 * drift: slowly across the whole layer, again and again · turn: round and round · puff: rises and fades (smoke, steam) ·
 * glow: a light that is only there from dusk to dawn · hop: a small jump now and then
 */
export type Move = 'sway' | 'flap' | 'bob' | 'drift' | 'turn' | 'puff' | 'glow' | 'hop'

export interface Thing {
  /** Left and bottom edge, in the units of its layer. */
  x: number
  y: number
  w: number
  h: number
  /** Which layer it stands in; default 'ground'. */
  on?: 'far' | 'mid' | 'ground' | 'front'
  move?: Move
  /** Drawn in its own box, 0 0 w h. */
  Draw: () => ReactNode
  /** A word of the dictionary it teaches when tapped (ground only), at least 44 × 44. */
  word?: string
}

/** A place where somebody always is: on a roof, in a boat, on a swing. Feet at (x, y), in ground units. */
export interface Spot {
  x: number
  y: number
  /** What it does there. Default 'stand'. */
  as?: 'stand' | 'sit' | 'float' | 'swim' | 'peek'
  /** Hidden up to the waist by what is in front: draw that as a `Thing` of the front of the ground. */
  scale?: number
}

export interface Scene {
  /** Contents of four pictures, each 900 high and 2000, 2500, 3000 and 3400 wide, bottom at 900. Flat shapes in c1..c9. */
  Far: () => ReactNode
  Mid: () => ReactNode
  Ground: () => ReactNode
  Front: () => ReactNode
  things: readonly Thing[]
  /** The back edge of where they walk, left to right from x = 0 to 3000; they walk between it and y = 850. */
  floor: readonly (readonly [x: number, y: number])[]
  spots: readonly Spot[]
  /** No feet on the ground: they float (sea, sky, space). Default 'land'. */
  air?: 'land' | 'water' | 'sky' | 'space'
  /** How likely each weather is here, 0 = never. Left out = 0; 'clear' is always possible. */
  weather: Partial<Record<Weather, number>>
  /** Left edge, in ground units, of the best 1100 units: the picture on the map. */
  thumb: number
}
export const WIDTH = { far: 2000, mid: 2500, ground: 3000, front: 3400 } as const
export const HEIGHT = 900

export const FOLK = 1000
/** 1..100 are the cast, ten to a realm; 101..1000 their neighbours, ninety to a realm. */
export const realmOfFolk = (id: number): number => (id <= 100 ? Math.ceil(id / 10) : Math.ceil((id - 100) / 90))
export const firstOf = (realm: number): number => 101 + (realm - 1) * 90
