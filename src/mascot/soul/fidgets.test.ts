import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FIDGETS, fidgetGap, nextFidget, type FidgetName } from './fidgets'

test('a habit comes every 9 to 20 seconds and lasts 1.5 to 4', () => {
  assert.equal(fidgetGap(0), 9000)
  assert.equal(fidgetGap(1), 20_000)
  for (const f of Object.values(FIDGETS)) assert.ok(f.ms >= 1500 && f.ms <= 4000, f.name)
})

test('never the same habit twice in a row', () => {
  const list: FidgetName[] = ['sip', 'sip', 'wave']
  for (const r of [0, 0.3, 0.6, 0.99]) {
    assert.equal(nextFidget(list, 'sip', r), 'wave')
    assert.equal(nextFidget(list, 'wave', r), 'sip')
  }
})

test('one habit is all he has: it repeats; none: nothing', () => {
  assert.equal(nextFidget(['yawn'], 'yawn', 0.5), 'yawn')
  assert.equal(nextFidget([], null, 0.5), null)
})
