import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parsePrefs } from './prefs'

test('sound is on until the learner turns it off', () => {
  assert.deepEqual(parsePrefs(null), { sound: true })
  assert.deepEqual(parsePrefs('{"sound":false}'), { sound: false })
  assert.deepEqual(parsePrefs('{"mascot":false,"extra":1}'), { sound: true })
})

test('damaged storage falls back to the defaults', () => {
  for (const raw of ['', 'null', '{', '[]', '"x"', '{"sound":"no"}']) assert.deepEqual(parsePrefs(raw), { sound: true })
})
