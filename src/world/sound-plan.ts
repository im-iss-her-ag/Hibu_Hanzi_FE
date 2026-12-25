// What a place of Xứ Mực sounds like, as data: which layers of air lie under it and what happens now and then. Pure,
// so it can be tested without ears; world/sound.ts turns it into WebAudio.
import { dice, WIND } from './sky'
import type { Scene, Sky, Weather } from './types'

export interface Spot {
  /** 1..10; 0 = the map. */
  realm: number
  sky: Sky
  weather: Weather
  air?: Scene['air']
}
export type Kind =
  | 'chirp' | 'cricket' | 'owl' | 'rooster' | 'cluck' | 'chop' | 'clink' | 'bikebell' | 'call' | 'coin' | 'type'
  | 'bell' | 'chime' | 'mo' | 'drum' | 'tune' | 'scale' | 'roll' | 'clap' | 'bubble' | 'whale' | 'drip' | 'pick'
  | 'coo' | 'flap' | 'snip' | 'ping' | 'drop' | 'rustle' | 'shimmer' | 'whoosh'
/** A layer that never stops: shape, pitch, Q, level, how deep it swells 0..1, seconds per swell. */
export type Bed = readonly [BiquadFilterType | 'pad', number, number, number, number, number]
/** What, seconds between two on average, level. */
export type Ev = readonly [Kind, number, number]
export interface Mix {
  beds: Bed[]
  events: Ev[]
}

const REALMS: readonly (readonly [Bed, ...Ev[]])[] = [
  // the map
  [['lowpass', 600, 0.5, 0.2, 0.6, 5], ['chime', 14, 0.2]],
  // Nhà: chickens and the kitchen, far away
  [['bandpass', 250, 1.2, 0.55, 0.45, 6], ['cluck', 6, 0.3], ['chop', 13, 0.35], ['clink', 11, 0.12]],
  // Xóm: the market murmurs
  [['bandpass', 520, 1.6, 0.85, 0.6, 0.35], ['bikebell', 15, 0.14], ['call', 12, 0.16], ['coin', 9, 0.1]],
  // Công ty: hum, and somebody typing down the corridor
  [['lowpass', 230, 8, 0.4, 0.08, 4], ['type', 5.5, 0.17]],
  // Tiên Môn: mountain air, bell, wind chime
  [['bandpass', 720, 3, 0.55, 0.7, 4], ['bell', 17, 0.3], ['chime', 8, 0.15]],
  // Hai Cửa: bell and wooden fish on one side, drum on the other
  [['lowpass', 280, 0.5, 0.14, 0.3, 7], ['bell', 20, 0.3], ['mo', 9, 0.4], ['drum', 17, 0.55]],
  // Xưởng Truyện: a theatre warming up
  [['bandpass', 340, 0.8, 0.42, 0.5, 2], ['tune', 12, 0.09], ['scale', 8, 0.16], ['roll', 21, 0.2], ['clap', 18, 0.3]],
  // Biển: waves over the roofs
  [['lowpass', 480, 0.6, 0.6, 0.92, 3.6], ['bubble', 3.2, 0.14], ['whale', 26, 0.2]],
  // Đất: grass outside, drips inside the mine
  [['bandpass', 1100, 0.7, 0.3, 0.85, 2.6], ['drip', 3, 0.35], ['pick', 11, 0.18]],
  // Trời: thin air that whistles, pigeons, scissors cutting snowflakes
  [['bandpass', 2900, 14, 0.9, 0.6, 5], ['coo', 10, 0.2], ['flap', 14, 0.25], ['snip', 9, 0.2]],
  // Vũ Trụ
  [['pad', 55, 0, 0.09, 0.4, 11], ['ping', 8, 0.12]],
]
const AIR: Partial<Record<number, Scene['air']>> = { 7: 'water', 9: 'sky', 10: 'space' }

export function mixOf({ realm, sky, weather, air = AIR[realm] ?? 'land' }: Spot): Mix {
  const [own, ...events] = REALMS[realm] ?? REALMS[0]
  const rain = weather === 'rain' || weather === 'storm' || weather === 'drizzle'
  const blow = WIND[weather]
  const beds: Bed[] = [own]
  const more: Ev[] = []
  if (weather === 'rain') {
    beds.push(['bandpass', 2400, 0.4, 0.45, 0.25, 3])
    more.push(['drop', 0.09, 0.22])
  } else if (weather === 'drizzle') {
    beds.push(['highpass', 3800, 0.5, 0.06, 0.3, 3])
    more.push(['drop', 0.4, 0.12])
  } else if (weather === 'storm') {
    // The place itself is drowned: a howl takes its layer.
    beds[0] = ['bandpass', 340, 1.6, 0.8, 0.9, 1.8]
    beds.push(['bandpass', 1900, 0.35, 0.65, 0.3, 2])
    more.push(['drop', 0.07, 0.25])
  } else beds.push(['bandpass', 430, 1.3, blow * 0.34, Math.min(0.9, 0.4 + blow * 0.22), 5 - blow * 1.3])
  if (weather === 'leaves' || weather === 'wind') more.push(['rustle', weather === 'wind' ? 3 : 1.7, 0.1])
  if (weather === 'petals') more.push(['chime', 7, 0.1])
  if (weather === 'fireflies') more.push(['shimmer', 1.3, 0.05])
  if (weather === 'meteors') more.push(['whoosh', 8, 0.25], ['shimmer', 4, 0.04])
  // Birds and insects: out of doors, in fair weather.
  if (!rain && weather !== 'snow' && air !== 'water' && air !== 'space') {
    if (sky === 'night') {
      if (air === 'land') more.push(['cricket', 0.8, 0.07], ['owl', 14, 0.22])
      else more.push(['owl', 20, 0.16])
    } else {
      more.push(['chirp', sky === 'dawn' ? 1.6 : sky === 'day' ? 6 : 10, sky === 'dawn' ? 0.12 : 0.09])
      if (sky === 'dawn' && (realm === 1 || realm === 2)) more.push(['rooster', 19, 0.16])
      if (sky === 'dusk' && air === 'land') more.push(['cricket', 2, 0.05])
    }
  }
  const all = [...events, ...more]
  // Snow hushes, fog muffles.
  const hush = weather === 'snow' ? 0.4 : weather === 'fog' ? 0.65 : 1
  if (hush === 1) return { beds, events: all }
  return {
    beds: beds.map(([t, f, q, v, d, s]) => [t, t === 'pad' ? f : f * hush ** 0.5 * (t === 'lowpass' ? hush : 1), q, v * hush, d, s]),
    events: all.map(([k, n, v]) => [k, n / hush ** 0.5, v * hush]),
  }
}

/** How one squid sounds when it speaks: small ones high and quick, big ones low. The same squid, the same voice. */
export function voiceOf(id: number, text: string, size = 1) {
  const own = dice(id * 7919)
  const base = 440 * size ** -2.6 * (0.84 + own() * 0.32)
  const gap = (0.055 + own() * 0.035) * size
  const type: OscillatorType = (['triangle', 'sine', 'square'] as const)[Math.floor(own() * 3)]
  const say = dice(id * 31 + text.length)
  const count = Math.max(3, Math.min(7, Math.round(text.length / 8)))
  const notes = Array.from({ length: count }, () => base * [1, 1.125, 1.25, 1.5, 1.667][Math.floor(say() * 5)])
  return { type, gap, notes }
}
