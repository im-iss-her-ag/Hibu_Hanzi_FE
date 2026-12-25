import assert from 'node:assert/strict'
import { test } from 'node:test'
import { countIn, hasSeal, nearestUnsealed, parseSeals, seal, sealed, sealsIn } from './seals'

test('a tolerant parser keeps only neighbours with a day', () => {
  assert.deepEqual(parseSeals('{"101":"2026-12-24","5":"2026-12-24","1001":"2026-12-24","102":7,"103":"hôm qua"}'), { 101: '2026-12-24' })
  for (const raw of [null, '', '{', 'null', '7', '"x"']) assert.deepEqual(parseSeals(raw), {})
})
test('a seal is given once; the hundred get the book’s own', () => {
  assert.equal(seal(742, new Date(2026, 11, 24)), true)
  assert.equal(seal(742), false)
  assert.equal(seal(3), true)
  assert.equal(seal(3), false)
  assert.equal(seal(0), false)
  assert.equal(seal(1001), false)
  assert.equal(hasSeal(742) && hasSeal(3) && !hasSeal(101), true)
  assert.deepEqual([...sealed()].sort((a, b) => a - b), [3, 742])
  assert.equal(sealed(), sealed(), 'a steady snapshot')
  assert.equal(sealsIn(1), 1)
  assert.equal(sealsIn(8), 1)
})
test('counting by realm: ten of the cast and ninety neighbours', () => {
  assert.equal(countIn([1, 10, 11, 101, 190, 191, 1000], 1), 4)
  assert.equal(countIn([1, 10, 11, 101, 190, 191, 1000], 2), 2)
  assert.equal(countIn([1000, 91, 100], 10), 3)
})
test('the nearest one without a seal', () => {
  const at = (id: number, x: number) => ({ who: { id }, x })
  const out = [at(1, 100), at(2, 400), at(3, 450), at(4, 900)]
  assert.equal(nearestUnsealed(out, 2, () => false)?.who.id, 3)
  assert.equal(nearestUnsealed(out, 2, (id) => id === 3)?.who.id, 1)
  assert.equal(nearestUnsealed(out, 2, () => true), undefined)
})
