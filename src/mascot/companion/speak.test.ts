import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fill, pickLine, todayMoment, type Day } from './speak'

test('numbers are real ones, and a line without its number stays unsaid', () => {
  assert.equal(fill('Còn {left} chữ.', { hour: 9, left: 1 }), 'Còn 1 chữ.')
  assert.equal(fill('Còn {left} chữ.', { hour: 9, left: 0 }), null)
  assert.equal(fill('Có {due} thẻ.', { hour: 9 }), null)
  assert.equal(fill('{done} chữ là {done} ngôi sao.', { hour: 9, done: 3 }), '3 chữ là 3 ngôi sao.')
})

test('the hour is said from 1 to 12', () => {
  assert.deepEqual([0, 1, 12, 13, 23].map((hour) => fill('{hour}', { hour })), ['12', '1', '12', '1', '11'])
})

test('a line comes from the half asked for and is not the last one said', () => {
  const lines = ['a', 'b', 'c', 'd']
  const facts = { hour: 9 }
  assert.equal(pickLine(lines, facts, { avoid: [], warm: true, random: () => 0 }), 'a')
  assert.equal(pickLine(lines, facts, { avoid: [], warm: false, random: () => 0 }), 'c')
  assert.equal(pickLine(lines, facts, { avoid: ['a'], warm: true, random: () => 0 }), 'b')
  // The half is used up: rather the other half than a repeat.
  assert.equal(pickLine(lines, facts, { avoid: ['a', 'b'], warm: true, random: () => 0 }), 'c')
  assert.equal(pickLine(lines, facts, { avoid: lines, random: () => 0.99 }), 'd')
})

test('a line that is too long or has no number is never picked', () => {
  const lines = ['Có {due} thẻ.', 'Một câu dài hơn mười ký tự.', 'Ngắn.']
  assert.equal(pickLine(lines, { hour: 9 }, { avoid: [], max: 10, random: () => 0 }), 'Ngắn.')
  assert.equal(pickLine(['{due}'], { hour: 9 }, { avoid: [], random: () => 0 }), null)
})

test('the moment of the day', () => {
  const day: Day = { hour: 9, night: false, done: 0, left: 5, away: false, learnedNow: false, forgot: false, greet: true }
  const at = (patch: Partial<Day>) => todayMoment({ ...day, ...patch })
  assert.equal(at({}), 'hello')
  assert.equal(at({ greet: false }), 'idle')
  assert.equal(at({ away: true, night: true, hour: 23 }), 'back')
  assert.equal(at({ night: true, hour: 23 }), 'late')
  assert.equal(at({ done: 5, left: 0 }), 'done')
  assert.equal(at({ done: 2, learnedNow: true }), 'learned')
  assert.equal(at({ forgot: true }), 'slips')
  assert.equal(at({ hour: 20 }), 'evening')
  assert.equal(at({ hour: 20, done: 1 }), 'hello')
})
