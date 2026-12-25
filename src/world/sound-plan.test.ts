import assert from 'node:assert/strict'
import test from 'node:test'
import { SKIES, WEATHERS } from './sky'
import { mixOf, voiceOf, type Kind } from './sound-plan'
import type { Sky, Weather } from './types'

const skies = Object.keys(SKIES) as Sky[]
const weathers = Object.keys(WEATHERS) as Weather[]
const kinds = (realm: number, sky: Sky, weather: Weather) => new Set<Kind>(mixOf({ realm, sky, weather }).events.map((e) => e[0]))
const loud = (realm: number, weather: Weather) => mixOf({ realm, sky: 'day', weather }).events.reduce((s, e) => s + e[2], 0)

test('every place sounds, with at most two layers', () => {
  for (let realm = 0; realm <= 10; realm++) for (const sky of skies) for (const weather of weathers) {
    const m = mixOf({ realm, sky, weather })
    assert.ok(m.beds.length >= 1 && m.beds.length <= 2 && m.events.length >= 1, `${realm} ${sky} ${weather}`)
    for (const b of m.beds) assert.ok(b.slice(1).every((n) => Number.isFinite(n) && (n as number) >= 0))
    for (const [, every, level] of m.events) assert.ok(every > 0 && level > 0 && level < 1)
  }
})

test('no two realms sound alike', () => {
  const seen = new Set(Array.from({ length: 10 }, (_, i) => JSON.stringify(mixOf({ realm: i + 1, sky: 'day', weather: 'clear' }))))
  assert.equal(seen.size, 10)
})

test('birds and insects keep their hours and stay dry', () => {
  assert.ok(kinds(1, 'night', 'clear').has('owl') && kinds(1, 'night', 'clear').has('cricket'))
  assert.ok(kinds(1, 'dawn', 'clear').has('chirp') && kinds(1, 'dawn', 'clear').has('rooster'))
  for (const weather of ['rain', 'storm', 'drizzle', 'snow'] as const) for (const sky of skies) assert.ok(!['chirp', 'owl', 'cricket'].some((k) => kinds(4, sky, weather).has(k as Kind)))
  for (const realm of [7, 10]) for (const sky of skies) assert.ok(!['chirp', 'owl', 'cricket'].some((k) => kinds(realm, sky, 'clear').has(k as Kind)))
})

test('snow is a hush and wind blows harder than clear air', () => {
  for (let realm = 1; realm <= 10; realm++) assert.ok(loud(realm, 'snow') < loud(realm, 'clear'))
  const wind = (weather: Weather) => mixOf({ realm: 2, sky: 'day', weather }).beds[1][3]
  assert.ok(wind('wind') > wind('clear') * 3 && wind('clear') > wind('fog'))
})

test('a voice: the same squid the same, small ones higher than big ones', () => {
  for (let id = 1; id <= 1000; id++) {
    const small = voiceOf(id, 'Chào bạn.', 0.72)
    const big = voiceOf(id, 'Chào bạn.', 1.12)
    assert.deepEqual(small, voiceOf(id, 'Chào bạn.', 0.72))
    assert.ok(Math.min(...small.notes) > Math.max(...big.notes) && small.gap < big.gap)
    assert.ok(small.notes.length >= 3 && small.notes.length <= 7)
  }
  assert.equal(voiceOf(5, 'x'.repeat(200)).notes.length, 7)
  assert.ok(new Set(Array.from({ length: 50 }, (_, i) => Math.round(voiceOf(i + 1, 'Ừ.').notes[0]))).size > 25)
})
