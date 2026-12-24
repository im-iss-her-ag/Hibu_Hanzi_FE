import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ACTS, nextAct } from './acts'

test('the story starts with the first meeting and goes on with a friend in the next realm', () => {
  assert.equal(nextAct({}, 0), null)
  assert.equal(nextAct({ 91: 1 }, 0), 1)
  assert.equal(nextAct({ 91: 1 }, 1), null)
  assert.equal(nextAct({ 91: 1, 20: 1 }, 1), 2)
  assert.equal(nextAct({ 61: 1 }, 6), 7)
  assert.equal(nextAct({ 91: 1 }, 10), 11)
  assert.equal(nextAct({ 71: 1 }, ACTS.length), null)
})
