import { test } from 'node:test'
import assert from 'node:assert/strict'
import { POS_LABEL, isPosCode, posSummary, senseGroups } from './wordSenses'
// @ts-expect-error data-tools script, not part of the FE program
import { POS_CODES } from '../../../data-tools/content/tools/pos-rules.mts'

test('groups match their pos codes', () => {
  assert.deepEqual(senseGroups('một bên, một phía; vừa… vừa…', 'n|conj'), [
    { pos: 'n', text: 'một bên, một phía' },
    { pos: 'conj', text: 'vừa… vừa…' },
  ])
})

test('single group', () => {
  assert.deepEqual(senseGroups('yêu', 'v'), [{ pos: 'v', text: 'yêu' }])
})

test('consecutive same-pos groups are merged, non-consecutive are not', () => {
  assert.deepEqual(senseGroups('đánh, đập; gọi (điện thoại); cái đánh', 'v|v|n'), [
    { pos: 'v', text: 'đánh, đập; gọi (điện thoại)' },
    { pos: 'n', text: 'cái đánh' },
  ])
  assert.equal(senseGroups('a; b; c', 'v|n|v').length, 3)
})

test('count mismatch falls back to one unlabeled group', () => {
  assert.deepEqual(senseGroups('a; b', 'v'), [{ pos: null, text: 'a; b' }])
  assert.deepEqual(senseGroups('a', 'v|n'), [{ pos: null, text: 'a' }])
})

test('unknown code falls back to one unlabeled group', () => {
  assert.deepEqual(senseGroups('a; b', 'v|xyz'), [{ pos: null, text: 'a; b' }])
  assert.deepEqual(senseGroups('a', 'toString'), [{ pos: null, text: 'a' }])
  assert.equal(isPosCode('constructor'), false)
  assert.equal(isPosCode('__proto__'), false)
})

test('empty or null pos means one unlabeled group', () => {
  for (const p of [null, undefined, '', '  ', '|']) assert.deepEqual(senseGroups('xin chào', p), [{ pos: null, text: 'xin chào' }])
})

test('empty meaning gives no groups', () => {
  assert.deepEqual(senseGroups('', 'n'), [])
  assert.deepEqual(senseGroups('   ', null), [])
})

test('whitespace is trimmed', () => {
  assert.deepEqual(senseGroups('  a ;  b  ', ' v | n '), [
    { pos: 'v', text: 'a' },
    { pos: 'n', text: 'b' },
  ])
})

test('empty segments between ";" are ignored when counting', () => {
  assert.deepEqual(senseGroups('a;; b;', 'v|n'), [
    { pos: 'v', text: 'a' },
    { pos: 'n', text: 'b' },
  ])
})

test('posSummary dedupes in order', () => {
  assert.equal(posSummary('v|n|v'), 'động từ, danh từ')
  assert.equal(posSummary(' adj | adj '), 'tính từ')
})

test('posSummary skips unknown codes and handles empty', () => {
  assert.equal(posSummary('v|zzz|n'), 'động từ, danh từ')
  assert.equal(posSummary(null), '')
  assert.equal(posSummary(undefined), '')
  assert.equal(posSummary(''), '')
})

test('POS_LABEL keys are identical to POS_CODES in data-tools/pos-rules', () => {
  assert.deepEqual([...Object.keys(POS_LABEL)].sort(), [...(POS_CODES as readonly string[])].sort())
  assert.equal(new Set(Object.values(POS_LABEL)).size, Object.keys(POS_LABEL).length, 'labels must be unique')
})
