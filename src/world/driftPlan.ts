// The sums behind "Ngắm cảnh" (Drift.tsx): how the land slides, where stills are taken, which weather comes next and
// which corner is free for an introduction.
import { weatherAt } from './sky'
import type { Weather } from './types'

/** Units of the land per second. */
export const SPEED = 12
const EASE = 50, REST = 3

export interface Glide {
  x: number
  dir: 1 | -1
  /** Ends reached: 1 the left, 2 the right. Both = the whole land has gone by. */
  ends: number
  /** Seconds left standing at an end. */
  rest: number
}
/** `end` is the largest left edge. Heads for the nearer end first, so that less of the land is seen twice. */
export function start(x: number, end: number): Glide {
  const at = Math.max(0, Math.min(end, x))
  return { x: at, dir: at < end / 2 ? -1 : 1, ends: 0, rest: 0 }
}
/** Moves `g` on by `dt` seconds, in place: it is called every frame. */
export function step(g: Glide, dt: number, end: number): Glide {
  if (g.rest > 0) g.rest -= dt
  else if (g.ends !== 3) {
    // Slower near both ends: it turns, it does not bounce.
    g.x = Math.max(0, Math.min(end, g.x + g.dir * SPEED * dt * Math.max(0.15, Math.min(1, Math.min(g.x, end - g.x) / EASE))))
    if (g.dir < 0 ? g.x <= 0 : g.x >= end) {
      g.ends |= g.dir < 0 ? 1 : 2
      g.dir = g.dir < 0 ? 1 : -1
      g.rest = REST
    }
  }
  return g
}
export const passed = (g: Glide): boolean => g.ends === 3 && g.rest <= 0

export const isNight = (d: Date): boolean => d.getHours() >= 22 || d.getHours() < 5

/** Another weather than `now`, as likely here at this hour and season as the realm says. No storm late at night. */
export function nextWeather(realm: number, odds: Partial<Record<Weather, number>>, d: Date, now: string | undefined, turn: number): Weather {
  for (let k = 1; k < 40; k++) {
    // weatherAt seeds by realm: another number is another roll of the same dice.
    let w = weatherAt(realm + 10 * (turn * 40 + k), odds, d)
    if (w === 'storm' && isNight(d)) w = 'rain'
    if (w !== now) return w
  }
  return 'clear'
}

export interface Box { left: number; top: number; right: number; bottom: number }
/** 0 top left, 1 top right, 2 bottom left, 3 bottom right: where a w × h card covers the fewest, then nearest to `to`.
 *  The top left one starts `drop` lower, under the clock. */
export function freeCorner(taken: readonly Box[], to: { x: number; y: number }, W: number, H: number, w: number, h: number, drop = 0): number {
  let best = 1, least = Infinity
  for (let c = 0; c < 4; c++) {
    const left = c & 1 ? W - w : 0, top = c & 2 ? H - h : c ? 0 : drop
    let cost = Math.hypot(left + w / 2 - to.x, top + h / 2 - to.y)
    for (const b of taken) cost += Math.max(0, Math.min(b.right, left + w) - Math.max(b.left, left)) * Math.max(0, Math.min(b.bottom, top + h) - Math.max(b.top, top))
    if (cost < least) { least = cost; best = c }
  }
  return best
}

/** Somebody not yet introduced; when all have been, anybody. */
export function choose<T extends { id: number }>(list: readonly T[], told: ReadonlySet<number>, roll: number): T | undefined {
  const fresh = list.filter((p) => !told.has(p.id))
  const pool = fresh.length ? fresh : list
  return pool[Math.floor(roll * pool.length)]
}
