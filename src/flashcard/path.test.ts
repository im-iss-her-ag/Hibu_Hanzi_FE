import { test } from 'node:test'
import assert from 'node:assert/strict'
import { brushStroke, CURRENT_ROW_H, dryStreak, labelSide, ROW_H, rows, waveAt } from './path'

test('the wave stays within one amplitude and repeats', () => {
  for (let i = 0; i < 40; i++) {
    assert.ok(Math.abs(waveAt(i)) <= 1)
    assert.equal(waveAt(i), waveAt(i + 8))
    assert.ok(Math.abs(waveAt(i + 1) - waveAt(i)) <= 0.7, 'neighbours are close: the curve is gentle')
  }
})

test('labels go to the side with room', () => {
  for (let i = 0; i < 16; i++) {
    if (waveAt(i) > 0) assert.equal(labelSide(i), 'left')
    if (waveAt(i) < 0) assert.equal(labelSide(i), 'right')
  }
  assert.equal(labelSide(0), 'left') // centred, heading right
  assert.equal(labelSide(4), 'right') // centred, heading left
})

test('rows stack, and the current stop takes more room', () => {
  const r = rows(3, 1)
  assert.deepEqual(r.heights, [ROW_H, CURRENT_ROW_H, ROW_H])
  assert.deepEqual(r.centres, [ROW_H / 2, ROW_H + CURRENT_ROW_H / 2, ROW_H + CURRENT_ROW_H + ROW_H / 2])
  assert.equal(r.total, 2 * ROW_H + CURRENT_ROW_H)
  assert.equal(rows(3, -1).total, 3 * ROW_H)
  assert.equal(rows(0, -1).total, 0)
})

test('the stroke starts and ends at its two nodes', () => {
  const d = brushStroke({ x: 0, y: 50 }, { x: 40, y: 160 })
  assert.ok(d.startsWith('M') && d.endsWith('Z'))
  assert.ok(!d.includes('NaN'))
  const pts = d.slice(1, -1).split('L').map((p) => p.split(' ').map(Number))
  assert.ok(Math.hypot(pts[0][0], pts[0][1] - 50) < 6)
  assert.ok(Math.hypot(pts[16][0] - 40, pts[16][1] - 160) < 6)
  assert.ok(!dryStreak({ x: 0, y: 0 }, { x: 0, y: 100 }, 1).includes('NaN'))
})
