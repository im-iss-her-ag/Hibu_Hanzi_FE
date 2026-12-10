import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PASS_PERCENT, applyOutcome, emptyStore, loadStore, phasePassed, saveStore, scorePercent, wrongWords } from './store'
import type { KVStorage, PointResult } from './types'
import { FLASH_STORE_KEY } from './types'

const mem = (initial?: string): KVStorage & { data: Map<string, string> } => {
  const data = new Map<string, string>()
  if (initial !== undefined) data.set(FLASH_STORE_KEY, initial)
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) }
}
const pt = (word: string, correct: boolean, questionId = 'q'): PointResult => ({ questionId, word, correct })

test('empty / missing storage gives an empty store', () => {
  assert.deepEqual(loadStore(mem()), emptyStore())
  assert.deepEqual(loadStore(null), emptyStore())
  assert.equal(emptyStore().level, 1)
})

test('save then load round-trips', () => {
  const s = applyOutcome(emptyStore(), { level: 2, phase: 3, points: [pt('学', true), pt('校', false)] }, 1000)
  const st = mem()
  saveStore(s, st)
  assert.deepEqual(loadStore(st), s)
})

test('corruption resets to an empty store', () => {
  const good = { v: 1, level: 1, phases: { '1:1': { best: 90, last: 80, at: 5 } }, words: { 学: { right: 1, wrong: 0, at: 5 } } }
  assert.equal(loadStore(mem(JSON.stringify(good))).phases['1:1'].best, 90)
  const bad: unknown[] = [
    '{not json', 'null', '[]', '42', '""',
    { ...good, v: 2 }, { ...good, v: undefined }, { ...good, level: 4 }, { ...good, level: '1' },
    { ...good, phases: [] }, { ...good, words: null },
    { ...good, phases: { '1:1': { best: 'x', last: 1, at: 1 } } },
    { ...good, phases: { '1:1': { best: 120, last: 1, at: 1 } } },
    { ...good, phases: { '1:1': null } },
    { ...good, words: { 学: { right: -1, wrong: 0, at: 1 } } },
    { ...good, words: { 学: { right: 1.5, wrong: 0, at: 1 } } },
    { ...good, words: { 学: { right: 1, wrong: 0 } } },
  ]
  for (const b of bad) {
    const raw = typeof b === 'string' ? b : JSON.stringify(b)
    assert.deepEqual(loadStore(mem(raw)), emptyStore(), raw)
  }
  assert.deepEqual(loadStore(mem('{"v":1,"level":1,"phases":{"__proto__":{"best":1,"last":1,"at":1}},"words":{}}')), emptyStore())
})

test('storage that throws is survived', () => {
  const boom: KVStorage = { getItem: () => { throw new Error('denied') }, setItem: () => { throw new Error('quota') } }
  assert.deepEqual(loadStore(boom), emptyStore())
  assert.doesNotThrow(() => saveStore(emptyStore(), boom))
})

test('scorePercent, wrongWords, phasePassed', () => {
  assert.equal(scorePercent([]), 0)
  assert.equal(scorePercent([pt('a', true), pt('a', true), pt('b', false)]), 67)
  assert.deepEqual(wrongWords([pt('b', false), pt('a', true), pt('c', false), pt('b', false)]), ['b', 'c'])
  assert.equal(PASS_PERCENT, 80)
  assert.equal(phasePassed(undefined), false)
  assert.equal(phasePassed({ best: 79, last: 79, at: 1 }), false)
  assert.equal(phasePassed({ best: 80, last: 10, at: 1 }), true)
})

test('applyOutcome is pure and counts per word', () => {
  const before = emptyStore()
  const frozen = JSON.stringify(before)
  const points = [pt('a', true, 'q1'), pt('a', false, 'q2'), pt('b', true, 'q3'), pt('b', true, 'q4')]
  const after = applyOutcome(before, { level: 1, phase: 2, points }, 500)
  assert.equal(JSON.stringify(before), frozen)
  assert.deepEqual(after.words.a, { right: 0, wrong: 1, at: 500 })
  assert.deepEqual(after.words.b, { right: 1, wrong: 0, at: 500 })
  assert.deepEqual(after.phases['1:2'], { best: 75, last: 75, at: 500 })
})

test('phase best only grows; random sets write no phase record', () => {
  let s = applyOutcome(emptyStore(), { level: 1, phase: 1, points: [pt('a', true), pt('b', true)] }, 1)
  s = applyOutcome(s, { level: 1, phase: 1, points: [pt('a', true), pt('b', false)] }, 2)
  assert.deepEqual(s.phases['1:1'], { best: 100, last: 50, at: 2 })
  assert.deepEqual(s.words.a, { right: 2, wrong: 0, at: 2 })
  assert.deepEqual(s.words.b, { right: 1, wrong: 1, at: 2 })
  const r = applyOutcome(s, { level: 3, phase: null, points: [pt('z', false)] }, 3)
  assert.deepEqual(Object.keys(r.phases), ['1:1'])
  assert.equal(r.words.z.wrong, 1)
})
