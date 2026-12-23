import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dueOn, given, owed, QUIET_MS, recall, viewed, type Memory, type Now } from './tips'

const at = (patch: Partial<Now> = {}): Now => ({ now: 10 * QUIET_MS, day: '2026-12-23', screen: 'studio', hanzi: '好', due: 0, ...patch })
const fresh = (): Memory => recall(null, 0)
const looked = (n: number, m = fresh()) => Array.from({ length: n }, (_, i) => String.fromCodePoint(0x4e00 + i)).reduce(viewed, m)
const ids = (m: Memory, n = at()) => owed(m, n).map((t) => t.id)

test('whatever is in storage, there is a usable memory', () => {
  for (const raw of [null, '', 'nope', '[]', 'null', '{"seen":5,"tips":[1],"dueDays":"x","since":"now"}']) {
    const m = recall(raw, 1000)
    assert.equal(m.since, 1000)
    assert.deepEqual(m.seen, {})
    assert.deepEqual(m.dueDays, [])
    assert.equal(m.offer, undefined)
  }
  const kept = viewed({ ...recall(null, 500), offer: 'later' }, '好')
  assert.deepEqual(recall(JSON.stringify(kept), 9999), kept)
})

test('eight characters without writing earns the writing tip, with the real number', () => {
  assert.deepEqual(ids(looked(7)), [])
  assert.deepEqual(ids(looked(8)), ['write'])
  assert.match(owed(looked(8), at())[0].say, /Ngắm 8 chữ/)
  assert.deepEqual(ids({ ...looked(8), wrote: true }), [])
  assert.deepEqual(ids(looked(8), at({ screen: 'today' })), [])
})

test('the loudspeaker and the homophones have their own counts', () => {
  assert.deepEqual(ids({ ...looked(10), wrote: true }), ['sound'])
  assert.deepEqual(ids({ ...looked(10), wrote: true, heard: true }), [])
  let m = fresh()
  for (let i = 0; i < 4; i++) m = viewed(m, '好')
  assert.deepEqual(ids(m), [])
  m = viewed(m, '好')
  assert.deepEqual(ids(m), ['homophone'])
  assert.deepEqual(ids({ ...m, compared: true }), [])
})

test('due cards count from the second day, and only for someone who never reviewed', () => {
  let m = dueOn(fresh(), '2026-12-22', 3)
  m = dueOn(m, '2026-12-22', 3)
  assert.deepEqual(ids(m, at({ screen: 'today', due: 3 })), [])
  m = dueOn(m, '2026-12-23', 3)
  assert.deepEqual(ids(m, at({ screen: 'today', due: 3 })), ['review'])
  assert.deepEqual(ids(m, at({ screen: 'today', due: 0 })), [])
  assert.deepEqual(ids({ ...m, reviewed: true }, at({ due: 3 })), [])
})

test('once in a lifetime, one a day, and not in the first three minutes', () => {
  const m = looked(12)
  assert.deepEqual(ids(m, at({ now: QUIET_MS - 1 })), [])
  assert.deepEqual(ids(m), ['write', 'sound'])
  const after = given(m, 'write', '2026-12-23')
  assert.deepEqual(ids(after), [])
  assert.deepEqual(ids(after, at({ day: '2026-12-24' })), ['sound'])
})

test('every tip fits a bubble', () => {
  let m = looked(200)
  for (let i = 0; i < 999; i++) m = viewed(m, '一')
  m = dueOn(dueOn(m, 'a', 1), 'b', 1)
  for (const t of owed(m, at({ due: 999, hanzi: '一' }))) assert.ok(t.say.length <= 62, `${t.id}: ${t.say.length}`)
})
