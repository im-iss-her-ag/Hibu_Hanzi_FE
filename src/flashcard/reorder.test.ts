import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dropIndex, type Box } from './reorder'

const box = (left: number, top: number, width = 60): Box => ({ left, top, width, height: 40 })

test('a tile entering the row goes before the first tile whose middle is past the pointer', () => {
  const row = [box(0, 0), box(70, 0)]
  assert.equal(dropIndex(row, -1, 10, 20), 0)
  assert.equal(dropIndex(row, -1, 60, 20), 1)
  assert.equal(dropIndex(row, -1, 200, 20), 2)
  assert.equal(dropIndex(row, -1, 30, 90), 2)
  assert.equal(dropIndex([], -1, 5, 5), 0)
})

test('moving inside the row needs the middle of a tile to be crossed', () => {
  // Dragged tile sits first; a wide tile follows it.
  const before = [box(70, 0, 120)]
  assert.equal(dropIndex(before, 0, 100, 20), 0)
  assert.equal(dropIndex(before, 0, 140, 20), 1)
  // After the swap the wide tile starts at 0; the pointer is past its middle, so nothing flips back.
  assert.equal(dropIndex([box(0, 0, 120)], 1, 140, 20), 1)
  assert.equal(dropIndex([box(0, 0, 120)], 1, 90, 20), 1)
  assert.equal(dropIndex([box(0, 0, 120)], 1, 30, 20), 0)
})

test('empty space goes to the nearest end, and wrapped lines are read in order', () => {
  const rows = [box(0, 0), box(70, 0), box(0, 50)]
  assert.equal(dropIndex(rows, 1, 100, 70), 3)
  assert.equal(dropIndex(rows, 3, 20, 70), 2)
  assert.equal(dropIndex(rows, 2, -20, 20), 0)
  assert.equal(dropIndex(rows, 1, 65, 20), 1)
})
