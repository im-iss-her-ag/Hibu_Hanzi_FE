import { test } from 'node:test'
import assert from 'node:assert/strict'
import { aimFrom, holePath, MARGIN, overlap, place, STEEPEST, type PlaceInput } from './place'
import type { Box } from '../seats'

const box = (left: number, top: number, width: number, height: number): Box => ({ left, top, width, height })

const check = (input: PlaceInput) => {
  const spot = place(input)
  assert.ok(spot, `no spot for ${JSON.stringify(input.target)} on ${input.view.width}x${input.view.height}`)
  for (const b of [spot.muc, spot.bubble]) {
    assert.ok(b.left >= MARGIN - 1 && b.top >= MARGIN - 1 && b.left + b.width <= input.view.width - MARGIN + 1 && b.top + b.height <= input.view.height - MARGIN + 1, `off screen: ${JSON.stringify(b)}`)
    assert.equal(overlap(b, input.target), 0, `covers the target: ${JSON.stringify(b)}`)
  }
  assert.equal(overlap(spot.muc, spot.bubble), 0, 'the bubble sits on Mực')
  return spot
}

test('at every size, neither Mực nor the bubble covers the target or leaves the screen', () => {
  for (const [w, h] of [[360, 640], [390, 844], [820, 1180], [844, 390], [1440, 900]]) {
    const view = { width: w, height: h }
    const muc = h < 500 ? { width: 59, height: 64 } : { width: 81, height: 88 }
    const bubble = { width: 250, height: 130 }
    const targets = [
      box(16, 20, 44, 44),
      box(w - 60, 8, 44, 44),
      box(16, h - 64, w / 4, 56),
      box(w - 100, h - 64, 84, 56),
      box(20, h * 0.4, Math.min(w - 40, 600), 48),
      box(w / 2 - 90, h / 2 - 40, 180, 80),
    ]
    for (const target of targets) check({ view, target, muc, bubble })
  }
})

test('with room below, he floats below the target and off to one side, so his arm reads', () => {
  const view = { width: 390, height: 844 }
  const target = box(36, 300, 318, 48)
  const spot = check({ view, target, muc: { width: 81, height: 88 }, bubble: { width: 250, height: 130 } })
  assert.ok(spot.muc.top >= 348)
  const { aim, look } = aimFrom(spot.muc, target)
  const fromLevel = Math.min(Math.abs(aim), Math.abs(180 - aim))
  assert.ok(fromLevel <= STEEPEST, `aim ${aim}`)
  assert.ok(look.y < 0, 'he looks up at it')
})

test('seated, only the bubble moves', () => {
  const view = { width: 390, height: 844 }
  const seat = box(36, 180, 107, 116)
  const spot = place({ view, target: seat, muc: seat, bubble: { width: 250, height: 130 }, seated: seat })
  assert.ok(spot)
  assert.deepEqual(spot.muc, seat)
  assert.equal(overlap(spot.bubble, seat), 0)
})

test('a button he is told to leave alone stays clear', () => {
  const view = { width: 390, height: 844 }
  const target = box(36, 180, 107, 116)
  const button = box(36, 310, 318, 48)
  const spot = check({ view, target, muc: { width: 81, height: 88 }, bubble: { width: 250, height: 110 }, block: [button] })
  assert.equal(overlap(spot.muc, button) + overlap(spot.bubble, button), 0)
})

test('nowhere to go is said, not faked', () => {
  assert.equal(place({ view: { width: 360, height: 640 }, target: box(0, 0, 360, 640), muc: { width: 81, height: 88 }, bubble: { width: 250, height: 130 } }), null)
})

test('the hole stays inside what clip-path understands', () => {
  const d = holePath({ width: 100, height: 100 }, box(10, 10, 40, 20), 999)
  assert.match(d, /^path\(evenodd, 'M0 0H100V100H0Z M20 10H40A10 10 0 0 1 50 20/)
})
