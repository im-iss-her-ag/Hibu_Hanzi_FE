import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fall, shaker, SPLAT, swim, swing, turn, type Body, type Hit, type Room } from './motion'
import { createTemper } from './temper'

const room: Room = { left: 40, top: 40, right: 350, bottom: 740 }
const run = (b: Body, seconds: number, dt = 1 / 60) => {
  const hits: Hit[] = []
  for (let t = 0; t < seconds; t += dt) {
    const h = fall(b, room, dt)
    if (h) hits.push(h)
    assert.ok(b.x >= room.left && b.x <= room.right && b.y >= room.top && b.y <= room.bottom, `left the room: ${b.x}, ${b.y}`)
  }
  return hits
}

test('however hard he is thrown, he stays in the room and comes to rest on the floor', () => {
  for (const [vx, vy] of [[9000, 0], [-9000, -9000], [0, -9000], [0, 9000], [3000, -200], [0, 0]]) {
    for (const dt of [1 / 120, 1 / 60, 1 / 20]) {
      const b = { x: 200, y: 400, vx, vy }
      run(b, 6, dt)
      assert.ok(b.y > room.bottom - 60, `still at ${b.y} for ${vx}, ${vy}`)
    }
  }
})

test('a hard throw reports the wall it hit first, hard enough to stick', () => {
  const first = (vx: number, vy: number) => run({ x: 200, y: 400, vx, vy }, 1)[0]
  assert.equal(first(2500, 0).side, 'right')
  assert.equal(first(-2500, 0).side, 'left')
  assert.equal(first(0, -2500).side, 'ceiling')
  assert.equal(first(0, 2500).side, 'floor')
  assert.ok(first(2500, 0).speed > SPLAT.right)
  assert.ok(first(0, 2500).speed > SPLAT.floor)
  assert.equal(first(0, 0).side, 'floor')
  assert.ok(first(0, 0).speed < SPLAT.floor) // just dropped: he bounces
})

test('the swing lags behind the hand and settles upright', () => {
  const s = { angle: 0, spin: 0 }
  swing(s, 6000, 1 / 60)
  assert.ok(s.angle > 0) // pulled right: the body trails to the left, which is clockwise
  for (let i = 0; i < 240; i++) swing(s, 0, 1 / 60)
  assert.ok(Math.abs(s.angle) < 1, `${s.angle}`)
})

test('a swim starts where he is, ends exactly on a goal that moved, head up', () => {
  const s = swim({ x: 50, y: 700 }, { x: 300, y: 100 }, { tilt: -66 })
  const a = s.at(0, { x: 300, y: 100 })
  assert.ok(Math.hypot(a.x - 50, a.y - 700) < 0.01)
  const z = s.at(1, { x: 310, y: 140 })
  assert.deepEqual([Math.round(z.x), Math.round(z.y)], [310, 140])
  assert.ok(Math.abs(turn(z.angle, -66)) < 0.01)
  assert.ok(s.ms > 300 && s.ms <= 960)
})

test('shaking needs quick turns, not one long pull', () => {
  const calm = shaker()
  for (let t = 0; t < 2000; t += 16) assert.equal(calm(900, t), false)
  const wild = shaker()
  let shook = false
  for (let i = 0; i < 8; i++) shook ||= wild(i % 2 ? 1200 : -1200, i * 110)
  assert.ok(shook)
  const slow = shaker()
  for (let i = 0; i < 12; i++) assert.equal(slow(i % 2 ? 1200 : -1200, i * 700), false)
})

test('temper: a few throws are a game, many are not, a lesson wipes it', () => {
  const t = createTemper()
  assert.equal(t.add('grab', 0), 'fun')
  assert.equal(t.add('throw', 0), 'fun')
  for (let i = 0; i < 4; i++) t.add('splat', 1000)
  assert.equal(t.mood(1000), 'cross')
  t.add('shake', 1000)
  assert.equal(t.mood(1000), 'fed-up')
  assert.equal(t.mood(1000 + 60_000), 'fun') // forgets
  t.add('shake', 61_000)
  t.add('lesson', 61_000)
  assert.equal(t.level(61_000), 0)
})
