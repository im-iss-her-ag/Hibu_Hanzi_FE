import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parsePrefs } from './prefs'

test('sound and the squid are on until the learner turns them off', () => {
  assert.deepEqual(parsePrefs(null), { sound: true, mascot: true })
  assert.deepEqual(parsePrefs('{"sound":false}'), { sound: false, mascot: true })
  assert.deepEqual(parsePrefs('{"mascot":false,"extra":1}'), { sound: true, mascot: false })
})

test('damaged storage falls back to the defaults', () => {
  for (const raw of ['', 'null', '{', '[]', '"x"', '{"sound":"no"}']) assert.deepEqual(parsePrefs(raw), { sound: true, mascot: true })
})
