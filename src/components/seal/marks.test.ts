import { test } from 'node:test'
import assert from 'node:assert/strict'
import { MARKS, markFor } from './marks'

test('markFor: the same bands the flashcard result uses (80 passes, 60 is fair)', () => {
  assert.deepEqual([100, 99, 80, 79, 60, 59, 0].map(markFor), ['full', 'great', 'great', 'good', 'good', 'push', 'push'])
})

test('every mark is one or two Han characters with one Hán Việt syllable each', () => {
  for (const m of Object.values(MARKS)) {
    const n = Array.from(m.han).length
    assert.ok(n <= 2 && /^\p{Script=Han}+$/u.test(m.han))
    assert.equal(m.hanViet.split(' ').length, n)
  }
})
