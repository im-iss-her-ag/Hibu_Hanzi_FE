import assert from 'node:assert/strict'
import { test } from 'node:test'
import { choose, freeCorner, isNight, nextWeather, passed, SPEED, start, step, type Glide } from './driftPlan.ts'

const run = (g: Glide, end: number) => {
  let t = 0, low = g.x, high = g.x, turns = 0
  while (!passed(g) && t < 2000) {
    const was = g.dir
    g = step(g, 0.1, end)
    if (g.dir !== was) turns++
    low = Math.min(low, g.x)
    high = Math.max(high, g.x)
    t += 0.1
  }
  return { g, t, low, high, turns }
}

test('a pass covers the whole land and takes about its length at the walking speed', () => {
  for (const x of [0, 300, 1080, 1560, 9000]) {
    const r = run(start(x, 1560), 1560)
    assert.ok(passed(r.g), `from ${x}`)
    assert.equal(r.low, 0)
    assert.equal(r.high, 1560)
  }
  const r = run(start(0, 1560), 1560)
  assert.ok(r.t > 1560 / SPEED && r.t < 1560 / SPEED + 60, String(r.t))
})

test('it slows down at an end and rests before turning back', () => {
  assert.equal(Math.abs(step(start(700, 1560), 1, 1560).x - 700), SPEED)
  assert.ok(Math.abs(step(start(5, 1560), 1, 1560).x - 5) < SPEED / 4)
  const at = step(start(1, 1560), 1, 1560)
  assert.equal(at.x, 0)
  assert.equal(at.dir, 1)
  assert.equal(step(at, 1, 1560).x, 0)
})

test('night is from ten to five', () => {
  const at = (h: number) => isNight(new Date(2026, 6, 1, h, 30))
  assert.deepEqual([21, 22, 23, 0, 4, 5, 12].map(at), [false, true, true, true, true, false, false])
})

test('the next weather is another one, and never a storm late at night', () => {
  const odds = { rain: 3, storm: 6, fog: 1 }
  for (let turn = 0; turn < 200; turn++) {
    const night = nextWeather(2, odds, new Date(2026, 6, 1, 23), 'rain', turn)
    assert.ok(night !== 'rain' && night !== 'storm', night)
    assert.notEqual(nextWeather(2, odds, new Date(2026, 6, 1, 11), 'storm', turn), 'storm')
  }
  const seen = new Set(Array.from({ length: 60 }, (_, i) => nextWeather(2, odds, new Date(2026, 6, 1, 11), 'clear', i)))
  assert.ok(seen.size >= 3)
})

test('the card goes where nobody stands', () => {
  const box = (left: number, top: number) => ({ left, top, right: left + 100, bottom: top + 120 })
  const at = (taken: ReturnType<typeof box>[], drop?: number) => freeCorner(taken, { x: 500, y: 300 }, 1000, 640, 240, 170, drop)
  assert.equal(at([box(850, 480), box(880, 20), box(20, 500)]), 0)
  assert.equal(at([box(20, 20), box(880, 20), box(20, 500)]), 3)
  assert.equal(at([box(20, 500), box(850, 480), box(880, 20)]), 0)
  // Under the clock the top left card reaches somebody who stands lower, so it goes elsewhere.
  assert.equal(at([box(20, 500), box(850, 480), box(20, 200)], 100), 1)
  // Nothing in the way anywhere: the nearest.
  assert.equal(freeCorner([], { x: 10, y: 630 }, 1000, 640, 240, 170), 2)
})

test('nobody is introduced twice before everybody has been', () => {
  const list = [{ id: 1 }, { id: 2 }, { id: 3 }]
  for (const roll of [0, 0.5, 0.99]) assert.equal(choose(list, new Set([1, 3]), roll)!.id, 2)
  assert.ok(choose(list, new Set([1, 2, 3]), 0.5))
  assert.equal(choose([], new Set(), 0.5), undefined)
})
