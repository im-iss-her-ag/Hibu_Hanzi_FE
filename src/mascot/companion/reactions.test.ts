import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { Trip } from '../seats'
import { createBrowseWatch, createTeller, dwellLine, REACTIONS, tripReaction, type Reaction } from './reactions'

const trip = (patch: Partial<Trip> = {}): Trip => ({ kind: 'thrown', splats: 0, shaken: false, caught: 0, heldMs: 400, mood: 'fun', ...patch })

test('a trip is answered by the worst thing that happened on it', () => {
  assert.equal(tripReaction(trip({ kind: 'moved' })), null)
  assert.equal(tripReaction(trip({ kind: 'led' })), null)
  assert.equal(tripReaction(trip({ mood: 'fed-up', shaken: true, splats: 2 })), 'ink')
  assert.equal(tripReaction(trip({ shaken: true, caught: 1, splats: 1 })), 'shaken')
  assert.equal(tripReaction(trip({ caught: 1, splats: 1 })), 'caught')
  assert.equal(tripReaction(trip({ splats: 1 })), 'splat')
  assert.equal(tripReaction(trip({ mood: 'cross' })), 'thrownCross')
  assert.equal(tripReaction(trip()), 'thrown')
  assert.equal(tripReaction(trip({ kind: 'carried' })), 'carried')
})

test('each line once per visit, in turn, then silence', () => {
  const tell = createTeller()
  const heard = REACTIONS.grab.map(() => tell('grab'))
  assert.deepEqual(heard, [...REACTIONS.grab])
  assert.equal(tell('grab'), null)
  assert.equal(tell('pet'), REACTIONS.pet[0])
  assert.match(tell('annoyed', 11)!, /11 cái/)
})

test('every reaction fits the bubble and stays kind', () => {
  for (const kind of Object.keys(REACTIONS) as Reaction[]) {
    for (const text of REACTIONS[kind]) {
      const full = text.replace('{n}', '99')
      assert.ok(full.length <= 62, `${full.length}: ${full}`)
      assert.ok((full.match(/!/g) ?? []).length <= 1)
      assert.doesNotMatch(full, /mất chuỗi|ngốc|dốt|chậm hiểu|kém|đần|béo|nghèo|xấu/i)
    }
  }
})

test('the dwell line says the real strokes and minutes', () => {
  assert.equal(dwellLine(6, 150), 'Chữ này 6 nét, bạn ngắm 2 phút rồi. Viết thử đi.')
  assert.equal(dwellLine(null, 95), 'Chữ này bạn ngắm 1 phút rồi. Viết thử đi.')
  assert.ok(dwellLine(24, 3600).length <= 62)
})

test('eight random presses in 25 seconds, or more than twelve steps in a minute', () => {
  const watch = createBrowseWatch()
  for (let i = 0; i < 7; i++) watch.push('random', i * 1000)
  assert.equal(watch.line(7000), null)
  watch.push('random', 7000)
  assert.equal(watch.line(7900), 'Bấm ngẫu nhiên 8 lần liền, bạn quay số à?')

  const slow = createBrowseWatch()
  for (let i = 0; i < 8; i++) slow.push('random', i * 4000)
  assert.equal(slow.line(33_000), null)

  const steps = createBrowseWatch()
  for (let i = 0; i < 12; i++) steps.push('step', i * 2000)
  assert.equal(steps.line(23_000), null)
  steps.push('step', 24_000)
  assert.match(steps.line(25_000)!, /^13 chữ trong một phút/)
})

test('a step breaks the random run, and one remark per three minutes', () => {
  const watch = createBrowseWatch()
  for (let i = 0; i < 7; i++) watch.push('random', i)
  watch.push('step', 8)
  watch.push('random', 9)
  assert.equal(watch.line(10), null)
  for (let i = 0; i < 8; i++) watch.push('random', 100 + i)
  assert.ok(watch.line(200))
  for (let i = 0; i < 8; i++) watch.push('random', 1000 + i)
  assert.equal(watch.line(2000), null)
  for (let i = 0; i < 8; i++) watch.push('random', 180_300 + i)
  assert.ok(watch.line(180_400))
})
