import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ACTS, nextAct } from './acts'

test('the story goes on act by act, and ends', () => {
  assert.equal(nextAct(0), 1)
  assert.equal(nextAct(6), 7)
  assert.equal(nextAct(ACTS.length - 1), ACTS.length)
  assert.equal(nextAct(ACTS.length), null)
})
