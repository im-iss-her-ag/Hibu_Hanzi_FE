import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ROSTER } from '../../mascot/cast/roster'
import { firstSentence, CAST, realmToday, skyLine, squidOf } from './lookup'

test('the written list is the roster', () => {
  assert.deepEqual(CAST, ROSTER.map((p) => p.hanzi))
})
test('cast first, then neighbours, else nobody', () => {
  assert.equal(squidOf('爷爷'), 1)
  assert.equal(squidOf('爷') > 100, true)
  assert.equal(squidOf('无'), 100)
  assert.equal(squidOf('碗'), 101)
  for (const no of ['', ' ', '爸妈', 'a', '龘']) assert.equal(squidOf(no), 0, no)
})
test('ten days go through the ten realms', () => {
  const days = Array.from({ length: 10 }, (_, i) => realmToday(new Date(2026, 11, 25 + i)))
  assert.deepEqual([...days].sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  assert.equal(realmToday(new Date(2026, 11, 25, 0, 1)), realmToday(new Date(2026, 11, 25, 23, 59)))
})
test('the line about the sky', () => {
  assert.equal(skyLine(new Date(2026, 0, 1, 15), 'wind'), 'Chiều nay có gió.')
  assert.equal(skyLine(new Date(2026, 0, 1, 2), 'clear'), 'Đêm nay trời trong.')
  assert.equal(skyLine(new Date(2026, 0, 1, 8), 'rain'), 'Sáng nay mưa rào.')
})
test('first sentence', () => {
  assert.equal(firstSentence('Một câu. Câu nữa.'), 'Một câu.')
  assert.equal(firstSentence('Không chấm'), 'Không chấm')
})
