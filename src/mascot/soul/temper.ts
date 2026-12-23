// How much teasing Mực has had. 0 = a game, 1 = that is enough. Forgets on its own, faster after a lesson or a pat.

export type Tease = 'poke' | 'grab' | 'throw' | 'splat' | 'shake' | 'pet' | 'lesson'
export type Mood3 = 'fun' | 'cross' | 'fed-up'

const WEIGHT: Record<Tease, number> = { poke: 0.05, grab: 0.05, throw: 0.1, splat: 0.13, shake: 0.18, pet: -0.35, lesson: -1 }
/** Half of it is forgotten in this time. */
const HALF_LIFE_MS = 25_000

export interface Temper {
  add: (t: Tease, now?: number) => Mood3
  level: (now?: number) => number
  mood: (now?: number) => Mood3
  /** After an outburst: back to merely cross. */
  vent: (now?: number) => void
}

export const moodOf = (level: number): Mood3 => (level < 0.35 ? 'fun' : level < 0.72 ? 'cross' : 'fed-up')

export function createTemper(): Temper {
  let value = 0
  let at = 0
  const level = (now = Date.now()) => value * 0.5 ** ((now - at) / HALF_LIFE_MS)
  const set = (v: number, now: number) => {
    value = Math.max(0, Math.min(1, v))
    at = now
  }
  return {
    level,
    mood: (now = Date.now()) => moodOf(level(now)),
    add(t, now = Date.now()) {
      set(level(now) + WEIGHT[t], now)
      return moodOf(value)
    },
    vent(now = Date.now()) {
      set(0.4, now)
    },
  }
}

/** One squid, one temper. */
export const temper = createTemper()
