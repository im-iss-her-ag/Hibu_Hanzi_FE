import { test } from 'node:test'
import assert from 'node:assert/strict'
import { splitUtterance } from './split'
import { Endpoint } from './endpoint'
import { say, TONE, RANGE } from './synth.test-data'
import type { PitchFrame, Tone } from '../types'

const boundary = (frames: PitchFrame[], tones: Tone[]) => {
  const best = splitUtterance(frames, tones, RANGE)[0]
  return best.pieces.slice(1).map((p) => frames[p.from].t)
}
const near = (got: number[], want: number[], slack = 80) => got.forEach((g, i) => assert.ok(Math.abs(g - want[i]) <= slack, `cut at ${g}, expected about ${want[i]}`))

test('cuts at a silence', () => {
  near(boundary(say([{ knots: TONE.t2, ms: 260 }, { gap: 100 }, { knots: TONE.t3, ms: 340 }]), [2, 3]), [360])
})

test('cuts where the pitch jumps, with no silence', () => {
  near(boundary(say([{ knots: TONE.t1, ms: 260 }, { knots: TONE.half3, ms: 300 }]), [1, 3]), [260])
  near(boundary(say([{ knots: TONE.t4, ms: 240 }, { knots: TONE.t4, ms: 300 }]), [4, 4]), [240])
})

test('four syllables', () => {
  const f = say([{ knots: TONE.t4, ms: 220 }, { gap: 60 }, { knots: TONE.t2, ms: 220 }, { gap: 60 }, { knots: TONE.t4, ms: 220 }, { knots: TONE.t4, ms: 300 }])
  near(boundary(f, [4, 2, 4, 4]), [280, 560, 780])
})

test('the cut does not depend on the wanted tones', () => {
  const f = say([{ knots: TONE.t1, ms: 260 }, { knots: TONE.half3, ms: 300 }])
  assert.deepEqual(boundary(f, [1, 3]), boundary(f, [4, 2]))
})

test('one syllable ends soon, a word waits for the rest', () => {
  const ended = (frames: PitchFrame[], tones: Tone[]) => {
    const e = new Endpoint()
    return frames.find((f) => e.push(f, tones))?.t ?? null
  }
  const one = say([{ knots: TONE.t2, ms: 600 }, { gap: 600 }, { knots: TONE.t3, ms: 300 }])
  assert.ok((ended(one, [2]) as number) < 1000)
  // a long, slow first syllable is not yet the whole word
  assert.equal(ended(one, [2, 3]), null)
  assert.ok((ended(say([{ knots: TONE.t2, ms: 300 }, { gap: 100 }, { knots: TONE.t3, ms: 300 }, { gap: 900 }]), [2, 3]) as number) <= 1120)
})
