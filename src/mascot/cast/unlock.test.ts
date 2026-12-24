import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { SrsCard } from '../../learn/srs'
import { charsOf, isLearned, learnedSince, PEOPLE, unlocks } from './unlock'

const card = (reps: number, added = 1): SrsCard => ({ state: 'review', step: 0, interval: 1, due: 0, reps, lapses: 0, lastReview: null, added })
const data = (cards: Record<string, SrsCard> = {}, known: Record<string, number> = {}) => ({ cards, known })
const nobody = { met: {} }

test('a word is learnt one distinct character at a time', () => {
  assert.deepEqual(charsOf('奶奶'), ['奶'])
  assert.deepEqual(charsOf('老板'), ['老', '板'])
})

test('learnt means reviewed once or marked known', () => {
  assert.equal(isLearned('影', data({ 影: card(0) })), false)
  assert.equal(isLearned('影', data({ 影: card(1) })), true)
  assert.equal(isLearned('影', data({}, { 影: 5 })), true)
  assert.equal(isLearned('constructor', data()), false)
})

test('met, ready, or locked with what is missing', () => {
  const people = [{ id: 2, hanzi: '奶奶' }, { id: 24, hanzi: '老板' }, { id: 32, hanzi: '影' }]
  const got = unlocks(data({ 奶: card(2), 老: card(1) }), { met: { 32: 1 } }, people)
  assert.deepEqual(got.map((u) => u.state), ['ready', 'locked', 'met'])
  assert.deepEqual(got[1].state === 'locked' && got[1].missing, ['板'])
})

test('once met, forgetting the lessons takes nobody away', () => {
  assert.equal(unlocks(data(), { met: { 2: 1 } }, [{ id: 2, hanzi: '奶奶' }])[0].state, 'met')
})

test('everybody drawn so far can be unlocked from an empty start, and nobody is ready before a lesson', () => {
  assert.ok(unlocks(data(), nobody, PEOPLE).every((u) => u.state === 'locked'))
  const all = Object.fromEntries(PEOPLE.flatMap((p) => charsOf(p.hanzi)).map((h) => [h, card(1)]))
  assert.ok(unlocks(data(all), nobody, PEOPLE).every((u) => u.state === 'ready'))
})

test('learnt in this lesson, not long ago', () => {
  assert.equal(learnedSince('老板', data({ 老: card(1, 10), 板: card(1, 100) }), 50), true)
  assert.equal(learnedSince('老板', data({ 老: card(1, 10), 板: card(0, 100) }), 50), false)
  assert.equal(learnedSince('影', data({ 影: card(3, 10) }, { 影: 60 }), 50), true)
})
