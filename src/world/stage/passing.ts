// What happens in the land and when, and which days the land is dressed for. Pure: no DOM.
import type { Sky, Weather } from '../types'

export type Dress = 'tet' | 'trungthu' | 'noel' | 'tetduong' | 'xuan' | 'ha' | 'thu' | 'dong'

/** id, realm, seconds, flags: d = not in the rain, l = by daylight, f = comes to every realm on feast days. */
export const ACTS: readonly (readonly [string, number, number, string?])[] = [
  ['ga', 1, 16], ['dieu', 1, 15, 'dl'], ['meo', 1, 12],
  ['lan', 2, 18, 'f'], ['cam', 2, 15],
  ['may', 3, 15, 'd'], ['thang', 3, 13],
  ['kiem', 4, 13], ['lo', 4, 12],
  ['chuong', 5, 15], ['cua', 5, 14],
  ['phim', 6, 15], ['giay', 6, 12],
  ['voi', 7, 18], ['ca', 7, 15], ['chai', 7, 17],
  ['oc', 8, 20], ['chuot', 8, 14],
  ['ngong', 9, 17], ['khi', 9, 17], ['mua', 9, 16],
  ['ufo', 10, 18], ['sao', 10, 14], ['day', 10, 16],
]

let chinese: Intl.DateTimeFormat | null | undefined
/** Lunar "month/day" (a leap month reads "6bis/1"); empty where the engine has no Chinese calendar. */
function lunar(d: Date): string {
  if (chinese === undefined) {
    const f = new Intl.DateTimeFormat('en-u-ca-chinese', { month: 'numeric', day: 'numeric' })
    chinese = f.resolvedOptions().calendar === 'chinese' ? f : null
  }
  const parts = chinese?.formatToParts(d)
  return parts ? `${parts.find((p) => p.type === 'month')!.value}/${parts.find((p) => p.type === 'day')!.value}` : ''
}

/** Mùng 1 Tết in Vietnam, MMDD from 2026 on: the engine's calendar is reckoned for China and is a day late in 2027. */
const MUNG_MOT = '0217 0206 0126 0213 0202 0123 0211 0131 0219 0208'.split(' ')
function isMungMot(d: Date): boolean {
  const known = MUNG_MOT[d.getFullYear() - 2026]
  return known ? known === `${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}` : lunar(d) === '1/1'
}

/** Lập xuân, hạ, thu, đông: [dress, month, constant of the solar-term formula for this century]. */
const TERMS = [['xuan', 2, 3.87], ['ha', 5, 5.52], ['thu', 8, 7.5], ['dong', 11, 7.438]] as const

/** Tết is three days before mùng 1 to seven after; a season is dressed for on its first day. */
export function dressOf(d: Date): Dress[] {
  const y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate()
  const noon = (k: number) => new Date(y, m - 1, day + k, 12)
  const out: Dress[] = []
  // Only January and February can be near mùng 1.
  if (m <= 2) for (let k = -7; k <= 3; k++) if (isMungMot(noon(k))) { out.push('tet'); break }
  const l = lunar(noon(0))
  if (l === '8/14' || l === '8/15') out.push('trungthu')
  if (m === 12 && (day === 24 || day === 25)) out.push('noel')
  if ((m === 1 && day === 1) || (m === 12 && day === 31 && d.getHours() >= 19)) out.push('tetduong')
  const n = y % 100
  const term = TERMS.find(([, month, c]) => month === m && Math.floor(n * 0.2422 + c) - Math.floor((m <= 2 ? n - 1 : n) / 4) === day)
  if (term && !out.length) out.push(term[0])
  return out
}

export interface LandState {
  realm: number
  sky: Sky
  weather: Weather
  /** What has happened here, the latest last. */
  past: readonly string[]
}

/** The next thing: how long to wait, what, and how long it lasts. The one not seen for longest goes first. */
export function nextEvent(s: LandState, now: Date, roll: () => number): { id: string; wait: number; ms: number } | null {
  const feast = dressOf(now).some((d) => d === 'tet' || d === 'trungthu')
  const wet = s.weather === 'rain' || s.weather === 'storm'
  const can = ACTS.filter(([, realm, , f = '']) =>
    (realm === s.realm || (feast && f.includes('f'))) && !(wet && f.includes('d')) && !(f.includes('l') && s.sky === 'night'))
  if (!can.length) return null
  const age = (id: string) => s.past.lastIndexOf(id)
  const oldest = Math.min(...can.map(([id]) => age(id)))
  const pool = can.filter(([id]) => age(id) === oldest)
  const [id, , secs] = pool[Math.floor(roll() * pool.length)]
  // Somebody who has just come should not have to wait a minute for the first one.
  return { id, ms: secs * 1000, wait: Math.round(s.past.length ? 40_000 + roll() * 50_000 : 12_000 + roll() * 12_000) }
}

/** [time 0..1, x from the middle of the view, y of the bottom, turn in degrees, scale, opacity] */
export type Key = readonly [number, number, number, number?, number?, number?]

/** Where something is along x at a moment: what the squids turn their eyes to. */
export function xAt(keys: readonly Key[], t: number): number {
  const i = keys.findIndex((k) => k[0] >= t)
  if (i <= 0) return keys[i === 0 ? 0 : keys.length - 1][1]
  const [a, x0] = keys[i - 1], [b, x1] = keys[i]
  return x0 + ((x1 - x0) * (t - a)) / (b - a || 1)
}
