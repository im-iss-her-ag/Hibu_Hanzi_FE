import assert from 'node:assert/strict'
import test from 'node:test'
import type { Plays } from './acts/kit'
import r1 from './acts/r1'
import r2 from './acts/r2'
import r3 from './acts/r3'
import r4 from './acts/r4'
import r5 from './acts/r5'
import r6 from './acts/r6'
import r7 from './acts/r7'
import r8 from './acts/r8'
import r9 from './acts/r9'
import r10 from './acts/r10'
import { DRESS } from './dress'
import { ACTS, dressOf, nextEvent, xAt, type LandState } from './passing'

const REALMS = [r1, r2, r3, r4, r5, r6, r7, r8, r9, r10]
const PLAY: Plays = Object.assign({}, ...REALMS)

const day = (y: number, m: number, d: number, h = 12) => dressOf(new Date(y, m - 1, d, h))
const roll = () => 0.5
const state = (more: Partial<LandState> = {}): LandState => ({ realm: 1, sky: 'day', weather: 'clear', past: [], ...more })

test('two or three things for each realm, 24 in all, each 6 to 20 seconds and drawn', () => {
  assert.equal(ACTS.length, 24)
  assert.deepEqual(Object.keys(PLAY).sort(), ACTS.map((a) => a[0]).sort())
  for (let r = 1; r <= 10; r++) {
    const here = ACTS.filter((a) => a[1] === r).map((a) => a[0])
    assert.ok([2, 3].includes(here.length), `realm ${r}`)
    // Each is drawn in the file of its own realm: that is where Passing looks for it.
    assert.deepEqual(Object.keys(REALMS[r - 1]).sort(), here.sort(), `realm ${r}`)
  }
  for (const [id, , secs] of ACTS) assert.ok(secs >= 6 && secs <= 20, id)
})

test('every choreography is well formed, on a phone and on a wide screen', () => {
  for (const [id] of ACTS)
    for (const half of [200, 720, 1000]) {
      const [name, tap, cast, says] = PLAY[id](half)
      assert.ok(name && tap && cast.length, id)
      for (const [, w, h, keys] of cast) {
        assert.ok(w > 0 && h > 0, id)
        assert.equal(keys[0][0], 0, id)
        assert.equal(keys.at(-1)![0], 1, id)
        keys.forEach((k, i) => assert.ok((!i || k[0] >= keys[i - 1][0]) && k.every((n) => n === undefined || Number.isFinite(n)), `${id} key ${i}`))
      }
      for (const [t, who] of says) assert.ok(t >= 0 && t < 1 && cast[who], id)
    }
})

test('Tết is dressed from three days before to seven after (mùng 1 is 6 February 2027)', () => {
  assert.ok(!day(2027, 2, 2).includes('tet'))
  assert.ok(day(2027, 2, 3).includes('tet'))
  assert.ok(day(2027, 2, 6).includes('tet'))
  assert.ok(day(2027, 2, 13).includes('tet'))
  assert.ok(!day(2027, 2, 14).includes('tet'))
})

test('Trung thu, Giáng sinh, Tết dương and the first days of the seasons', () => {
  assert.deepEqual(day(2027, 9, 15), ['trungthu'])
  assert.deepEqual(day(2026, 12, 24), ['noel'])
  assert.deepEqual(day(2026, 12, 25), ['noel'])
  assert.deepEqual(day(2026, 12, 26), [])
  assert.deepEqual(day(2027, 1, 1), ['tetduong'])
  assert.deepEqual(day(2026, 12, 31, 12), [])
  assert.deepEqual(day(2026, 12, 31, 22), ['tetduong'])
  assert.deepEqual(day(2027, 5, 6), ['ha'])
  assert.deepEqual(day(2027, 8, 8), ['thu'])
  assert.deepEqual(day(2027, 11, 7), ['dong'])
  // 4 February 2027 is lập xuân but already inside Tết.
  assert.deepEqual(day(2027, 2, 4), ['tet'])
  assert.deepEqual(day(2029, 2, 3), ['xuan'])
  for (const d of ['tet', 'trungthu', 'noel', 'tetduong', 'xuan', 'ha', 'thu', 'dong']) assert.ok(DRESS[d], d)
})

test('the first thing comes soon, the rest every 40 to 90 seconds, never the same twice in a row', () => {
  const now = new Date(2026, 5, 10, 12)
  const first = nextEvent(state(), now, roll)!
  assert.ok(first.wait >= 12_000 && first.wait <= 24_000)
  const past: string[] = []
  for (let i = 0; i < 30; i++) {
    const e = nextEvent(state({ past }), now, Math.random)!
    if (i) assert.ok(e.wait >= 40_000 && e.wait <= 90_000)
    assert.notEqual(e.id, past.at(-1))
    past.push(e.id)
  }
  assert.equal(new Set(past.slice(0, 3)).size, 3)
})

test('rain keeps the kite in, night too; the lion goes everywhere on feast days', () => {
  const now = new Date(2026, 5, 10, 12)
  const ids = (s: LandState, d = now) => new Set(Array.from({ length: 100 }, (_, i) => nextEvent(s, d, () => (i % 100) / 100)!.id))
  assert.ok(ids(state()).has('dieu'))
  assert.ok(!ids(state({ weather: 'rain' })).has('dieu'))
  assert.ok(!ids(state({ sky: 'night' })).has('dieu'))
  assert.ok(!ids(state()).has('lan'))
  assert.ok(ids(state(), new Date(2027, 1, 6, 12)).has('lan'))
})

test('where to look follows the keys', () => {
  const keys = [[0, 100, 0], [0.5, 0, 0], [1, 50, 0]] as const
  assert.equal(xAt(keys, 0), 100)
  assert.equal(xAt(keys, 0.25), 50)
  assert.equal(xAt(keys, 2), 50)
})
