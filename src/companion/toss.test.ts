import { test } from 'node:test'
import assert from 'node:assert/strict'
import { letGo, pickUp, reach, step, STICKS, type Phase, type Toss, type World } from './toss'

const DT = 1 / 120
const world = (w: number, h: number, size: number): World => ({ w, h, size, foot: size * 0.1 })
const home: [number, number] = [60, 180]

/** Picks him up at home, holds him a moment at `to`, throws him with `v`, and follows him until he is home. */
function fly(w: World, to: [number, number], v: [number, number], grip: [number, number] = [0, -20]) {
  const s = pickUp({ x: home[0], y: home[1] }, [home[0] + grip[0], home[1] + grip[1]])
  s.finger = to
  for (let i = 0; i < 40; i++) step(s, w, home, DT)
  s.pull = v
  letGo(s, w, home)
  const seen = new Set<Phase>()
  let t = 0
  for (; s.phase !== 'home' && t < 12; t += DT) {
    step(s, w, home, DT)
    seen.add(s.phase)
    check(s, w)
  }
  return { s, t, seen }
}
function check(s: Toss, w: World) {
  for (const n of [s.x, s.y, s.a, s.q, s.va]) assert.ok(Number.isFinite(n))
  if (s.phase !== 'air' && s.phase !== 'stuck' && s.phase !== 'floor') return
  const r = reach(s.a, w)
  assert.ok(s.x >= r.x - 12 && s.x <= w.w - r.x + 12 && s.y >= r.y - 12 && s.y <= w.h - r.down + 12, `${s.phase} ${s.x} ${s.y}`)
}

test('however he is thrown, he stays on the screen and is home within 7 seconds', () => {
  for (const w of [world(360, 640, 72), world(844, 390, 44), world(1440, 900, 92)])
    for (let a = 0; a < 12; a++)
      for (const speed of [0, 400, 1500, 6000]) {
        const v: [number, number] = [Math.cos((a * Math.PI) / 6) * speed, Math.sin((a * Math.PI) / 6) * speed]
        const { s, t } = fly(w, [w.w / 2, w.h / 2], v, [(a % 3) * 12 - 12, a * 4 - 24])
        assert.equal(s.phase, 'home')
        assert.ok(t < 7, `${t}`)
        assert.deepEqual([Math.round(s.x), Math.round(s.y)], home)
        assert.ok(Math.abs(s.a) < 1e-6)
      }
})

test('a hard throw at a wall sticks, a soft one does not', () => {
  const w = world(1440, 900, 92)
  assert.ok(fly(w, [900, 300], [STICKS * 2.4, -300]).seen.has('stuck'))
  assert.ok(!fly(w, [900, 300], [500, -300]).seen.has('stuck'))
})

test('put back near his place, he does not fall', () => {
  const { seen, t } = fly(world(390, 844, 72), [home[0] + 20, home[1] - 40], [0, 0])
  assert.deepEqual([...seen], ['leap', 'home'])
  assert.ok(t < 0.5)
})

test('held by a tentacle he hangs head down, held by the head he stays upright', () => {
  for (const [grip, down] of [[[0, 34], true], [[0, -34], false]] as const) {
    const s = pickUp({ x: 200, y: 200 }, [200 + grip[0] + 1, 200 + grip[1]])
    for (let i = 0; i < 480; i++) step(s, world(390, 844, 72), home, DT)
    assert.equal(Math.cos(s.a) < -0.9, down)
  }
})
