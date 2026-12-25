import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bondOf, countDay, getCast, meet, parseCast, setOnDuty, shiftTold } from './duty'

test('a broken or foreign save falls back to Mực', () => {
  for (const raw of [null, '', '{', 'null', '[]', '7', '{"on":101}', '{"on":-1}', '{"on":"5","met":{"5":1}}']) assert.equal(parseCast(raw).on, 0, String(raw))
  assert.deepEqual(parseCast('{"on":2,"met":{"2":9,"0":1,"101":1,"x":1,"3":"a"},"days":{"2":-1}}'), { on: 2, met: { 2: 9 }, days: {}, day: '' })
  assert.equal(parseCast('{"met":{"2":9},"was":2}').was, 2)
  assert.equal(parseCast('{"on":5}').on, 5, 'nobody has to be earned')
  for (const was of ['101', '"2"', 'null', '-1']) assert.equal('was' in parseCast(`{"met":{"2":9},"was":${was}}`), false, was)
})

test('anybody may take the seat; a day counts once', () => {
  setOnDuty(101)
  assert.equal(getCast().on, 0)
  assert.equal(meet(2, 100), true)
  assert.equal(meet(2, 200), false)
  assert.equal(getCast().met[2], 100)
  countDay('2026-12-23')
  assert.deepEqual(getCast().days, {})
  setOnDuty(2)
  countDay('2026-12-24')
  countDay('2026-12-24')
  assert.equal(getCast().days[2], 1)
  assert.equal(getCast().was, 0)
  shiftTold()
  assert.equal('was' in getCast(), false)
  setOnDuty(0)
  assert.equal(getCast().on, 0)
})

test('friendship grows at 3, 10 and 30 days', () => {
  assert.deepEqual([0, 2, 3, 9, 10, 29, 30].map(bondOf), ['la', 'la', 'quen', 'quen', 'than', 'than', 'triky'])
})
