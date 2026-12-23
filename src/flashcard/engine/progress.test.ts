import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mergeProgress, sanitizeProgress, type FlashProgress } from './progress'
import { emptyStore, loadStore, saveStore } from './store'
import { FLASH_STORE_KEY, type KVStorage } from './types'

const a: FlashProgress = { phases: { '1:1': { best: 90, last: 60, at: 10 } }, words: { 爱: { right: 3, wrong: 1, at: 10 } } }
const b: FlashProgress = { phases: { '1:1': { best: 70, last: 70, at: 20 }, '4:2': { best: 50, last: 50, at: 1 } }, words: { 爱: { right: 1, wrong: 2, at: 20 }, 八: { right: 1, wrong: 0, at: 2 } } }
const none: FlashProgress = { phases: {}, words: {} }

test('merge keeps the best score, the newer last score and the larger counters', () => {
  const m = mergeProgress(a, b)
  assert.deepEqual(m.phases['1:1'], { best: 90, last: 70, at: 20 })
  assert.deepEqual(m.words['爱'], { right: 3, wrong: 2, at: 20 })
  assert.deepEqual(mergeProgress(b, a), m)
  assert.deepEqual(mergeProgress(m, m), m)
  assert.deepEqual(mergeProgress(m, b), m)
  assert.deepEqual(mergeProgress(a, none), a)
})

test('sanitize drops what is not progress', () => {
  assert.equal(sanitizeProgress(undefined), undefined)
  assert.equal(sanitizeProgress({ phases: {}, words: {} }), undefined)
  assert.deepEqual(sanitizeProgress({ ...b, extra: 1 }), b)
})

test('levels 4–6 survive a reload, and an older build still reads the store', () => {
  const data = new Map<string, string>()
  const st: KVStorage = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) }
  saveStore({ ...emptyStore(), level: 5, ...a }, st)
  const raw = JSON.parse(data.get(FLASH_STORE_KEY)!)
  assert.equal(raw.level, 3) // the value an older build accepts
  assert.equal(loadStore(st).level, 5)
  assert.deepEqual(loadStore(st).phases, a.phases)
  saveStore({ ...loadStore(st), level: 2 }, st)
  assert.equal(loadStore(st).level, 2)
})
