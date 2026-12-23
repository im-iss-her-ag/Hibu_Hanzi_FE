import { test } from 'node:test'
import assert from 'node:assert/strict'
import { festival } from './calendar'

const on = (y: number, m: number, d: number) => festival(new Date(y, m - 1, d, 12))

test('Noel is 20 to 26 December', () => {
  assert.equal(on(2026, 12, 19), null)
  assert.equal(on(2026, 12, 20), 'noel')
  assert.equal(on(2026, 12, 26), 'noel')
  assert.equal(on(2026, 12, 27), null)
})

test('Tết runs from ông Táo to mùng 7 (Tết 2027 is 6 February)', () => {
  assert.equal(on(2027, 1, 29), null)
  assert.equal(on(2027, 1, 30), 'tet')
  assert.equal(on(2027, 2, 6), 'tet')
  assert.equal(on(2027, 2, 12), 'tet')
  assert.equal(on(2027, 2, 15), null)
})

test('Trung thu is the 14th and 15th of the 8th lunar month (15 September 2027)', () => {
  assert.equal(on(2027, 9, 13), null)
  assert.equal(on(2027, 9, 14), 'trungthu')
  assert.equal(on(2027, 9, 15), 'trungthu')
  assert.equal(on(2027, 9, 16), null)
})

test('an engine without the Chinese calendar knows no lunar festival', (t) => {
  t.mock.method(Intl.DateTimeFormat.prototype, 'resolvedOptions', () => ({ calendar: 'gregory' }) as Intl.ResolvedDateTimeFormatOptions)
  assert.equal(on(2027, 9, 15), null)
  assert.equal(on(2026, 12, 24), 'noel')
})
