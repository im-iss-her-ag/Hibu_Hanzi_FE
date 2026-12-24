import assert from 'node:assert/strict'
import { test } from 'node:test'
import { litShare, moonPhase } from './moon.ts'

test('new and full moons that happened', () => {
  // Solar eclipse of 8 April 2024: new moon.
  assert.ok(litShare(moonPhase(Date.UTC(2024, 3, 8, 18, 21))) < 0.01)
  // Lunar eclipse of 14 March 2025: full moon.
  assert.ok(litShare(moonPhase(Date.UTC(2025, 2, 14, 6, 55))) > 0.99)
})

test('waxing before the full moon, waning after', () => {
  const full = Date.UTC(2025, 2, 14, 6, 55)
  assert.ok(moonPhase(full - 5 * 86_400_000) < 0.5)
  assert.ok(moonPhase(full + 5 * 86_400_000) > 0.5)
  assert.ok(moonPhase(Date.UTC(1999, 0, 1)) >= 0)
})
