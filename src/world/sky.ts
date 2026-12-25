// What hour it is over Xứ Mực, and what falls from its sky. The same for everybody who looks at the same time: no
// location is asked for, the weather follows from the date, the season and the realm.
import type { Sky, Weather } from './types'

/** Small, fast, and the same everywhere: a row of numbers 0..1 from one seed. */
export function dice(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), a | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export const dayNumber = (d: Date): number => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000)

export function skyAt(d: Date): Sky {
  const h = d.getHours() + d.getMinutes() / 60
  return h < 5 || h >= 19 ? 'night' : h < 7 ? 'dawn' : h < 16.75 ? 'day' : 'dusk'
}
/** An hour that shows each sky at its best, for whoever turns the day by hand. */
export const HOUR: Record<Sky, number> = { dawn: 5.8, day: 10.5, dusk: 17.8, night: 21.5 }

/** Hours one weather lasts, and one shift of people stays out. */
export const SPELL = 2
export const SHIFT = 3

/** Months in which a weather is more itself: the north of Vietnam, roughly. */
const SEASON: Partial<Record<Weather, readonly number[]>> = {
  petals: [1, 2, 3], drizzle: [1, 2, 3], rain: [5, 6, 7, 8], storm: [5, 6, 7, 8], fireflies: [4, 5, 6, 7], leaves: [9, 10, 11], fog: [10, 11, 12, 1], snow: [12, 1, 2],
}
/** Only at some hours. */
const HOURS: Partial<Record<Weather, readonly Sky[]>> = { fireflies: ['dusk', 'night'], meteors: ['night', 'dawn'] }

export function weatherAt(realm: number, odds: Partial<Record<Weather, number>>, d: Date): Weather {
  const sky = skyAt(d)
  const roll = dice(dayNumber(d) * 131 + Math.floor(d.getHours() / SPELL) * 17 + realm * 1009)
  const list = Object.entries({ clear: 1, ...odds } as Record<Weather, number>)
    .map(([w, n]) => {
      const season = SEASON[w as Weather]
      return [w as Weather, !HOURS[w as Weather] || HOURS[w as Weather]!.includes(sky) ? n * (season ? (season.includes(d.getMonth() + 1) ? 2 : 0.5) : 1) : 0] as const
    })
  let left = roll() * list.reduce((sum, [, n]) => sum + n, 0)
  for (const [w, n] of list) if ((left -= n) < 0) return w
  return 'clear'
}

/** How hard it blows, 0..2.4: everything that bends reads this. */
export const WIND: Record<Weather, number> = {
  clear: 0.4, cloudy: 0.6, wind: 2.2, drizzle: 0.6, rain: 1, storm: 2.4, fog: 0.15, snow: 0.5, petals: 0.8, leaves: 1.2, fireflies: 0.25, meteors: 0.3,
}
/** How much the sky closes over the land, 0..1. */
export const GLOOM: Record<Weather, number> = {
  clear: 0, cloudy: 0.4, wind: 0.1, drizzle: 0.45, rain: 0.7, storm: 1, fog: 0.3, snow: 0.3, petals: 0, leaves: 0.05, fireflies: 0, meteors: 0,
}
export const WEATHERS: Record<Weather, string> = {
  clear: 'Trời trong', cloudy: 'Nhiều mây', wind: 'Gió lớn', drizzle: 'Mưa bụi', rain: 'Mưa rào', storm: 'Giông', fog: 'Sương mù', snow: 'Tuyết', petals: 'Hoa rơi', leaves: 'Lá rụng', fireflies: 'Đom đóm', meteors: 'Sao băng',
}
export const SKIES: Record<Sky, string> = { dawn: 'Bình minh', day: 'Ban ngày', dusk: 'Hoàng hôn', night: 'Đêm' }
