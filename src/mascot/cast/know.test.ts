import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { SrsCard } from '../../learn/srs'
import { whatIsTrue } from './know'

const DAY = 86_400_000
const now = new Date(2026, 11, 24, 20).getTime()
const card = (age: number, dueIn: number, more: Partial<SrsCard> = {}): SrsCard => ({
  state: 'review', due: now + dueIn * DAY, interval: 1, step: 0, reps: 1, lapses: 0, lastReview: now, added: now - age * DAY, ...more,
})
const cast = { met: { 2: 1, 3: 1 }, days: { 2: 4 } }

test('nothing learned: nothing claimed', () => {
  const k = whatIsTrue({ cards: {}, known: {} }, cast, 2, now)
  assert.deepEqual(k, { char: null, chars: [], learned: 0, due: 0, days: 4, met: 2, hour: 20, old: null, next: null, hard: null, pace: 0, faded: null })
})

test('only real cards count, one character at a time', () => {
  const cards = {
    好: card(31, 3), 人: card(2, -1), 学生: card(1, 1), 新: card(0, 5, { reps: 0 }), 难: card(24, 9, { lapses: 3 }), 天: card(3, 2),
  }
  const k = whatIsTrue({ cards, known: { 大: now, 好: now } }, cast, 3, now)
  assert.equal(k.char, '人')
  assert.deepEqual(k.chars, ['人', '天', '难', '好'])
  assert.equal(k.learned, 5)
  assert.equal(k.due, 1)
  assert.deepEqual(k.old, { hanzi: '好', days: 31 })
  assert.deepEqual(k.next, { hanzi: '天', days: 2 })
  assert.equal(k.hard, '难')
  assert.equal(k.faded, null)
  assert.equal(k.days, 0)
})

test('faded: the one not seen for longest, once that is a week', () => {
  const cards = { 好: card(40, 3, { lastReview: now - 9 * DAY }), 人: card(40, 3, { lastReview: now - 30 * DAY }), 天: card(2, 3) }
  assert.deepEqual(whatIsTrue({ cards, known: {} }, cast, 3, now).faded, { hanzi: '人', days: 30 })
})
