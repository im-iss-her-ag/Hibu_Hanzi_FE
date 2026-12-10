import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildPhases, fnv1a32, levelWords, phaseKey, splitPhases } from './phases'
import type { Word } from './types'

const mk = (id: number, level: 1 | 2 | 3 | null): Word => ({
  id, word: `w${id}`, traditional: null, pinyin: '', hanViet: null, meaningVi: 'x', pos: null, hsk2Level: null, hsk3Level: level,
})

test('506 words → 26 slices of 19–20, order preserved', () => {
  const items = Array.from({ length: 506 }, (_, i) => i)
  const slices = splitPhases(items)
  assert.equal(slices.length, 26)
  for (const s of slices) assert.ok(s.length === 19 || s.length === 20)
  assert.equal(slices.reduce((a, s) => a + s.length, 0), 506)
  assert.deepEqual(slices.flat(), items)
  assert.ok(slices[0].length >= slices[25].length)
})

test('slice sizes differ by at most 1 for every n', () => {
  for (let n = 1; n <= 300; n++) {
    const s = splitPhases(Array.from({ length: n }, (_, i) => i))
    assert.equal(s.length, Math.ceil(n / 20))
    const sizes = s.map((x) => x.length)
    assert.ok(Math.max(...sizes) - Math.min(...sizes) <= 1, `n=${n}`)
    assert.ok(Math.max(...sizes) <= 20)
  }
})

test('empty and tiny inputs', () => {
  assert.deepEqual(splitPhases([]), [])
  assert.deepEqual(splitPhases([1, 2, 3]), [[1, 2, 3]])
  assert.equal(splitPhases(Array.from({ length: 20 }, (_, i) => i)).length, 1)
  assert.equal(splitPhases(Array.from({ length: 21 }, (_, i) => i)).length, 2)
})

test('fnv1a32 matches the reference vectors (UTF-8 bytes)', () => {
  assert.equal(fnv1a32(''), 0x811c9dc5)
  assert.equal(fnv1a32('a'), 0xe40c292c)
  assert.equal(fnv1a32('foobar'), 0xbf9cf968)
})

test('levelWords filters by level, is a stable hash order independent of input order, and does not mutate', () => {
  const all = [mk(9, 1), mk(2, 2), mk(5, 1), mk(1, 1), mk(7, null), mk(3, 3), mk(4, 1)]
  const snapshot = all.map((w) => w.id)
  const a = levelWords(all, 1).map((w) => w.id)
  assert.deepEqual([...a].sort((x, y) => x - y), [1, 4, 5, 9])
  assert.deepEqual(levelWords([...all].reverse(), 1).map((w) => w.id), a)
  assert.deepEqual(levelWords(all, 3).map((w) => w.id), [3])
  assert.deepEqual(all.map((w) => w.id), snapshot)
  const hashes = levelWords(all, 1).map((w) => fnv1a32(w.word))
  assert.deepEqual(hashes, [...hashes].sort((x, y) => x - y))
})

test('levelWords breaks hash ties by id and does not keep id order for many words', () => {
  const same = [{ ...mk(8, 1), word: 'x' }, { ...mk(3, 1), word: 'x' }, { ...mk(5, 1), word: 'x' }]
  assert.deepEqual(levelWords(same, 1).map((w) => w.id), [3, 5, 8])
  const many = Array.from({ length: 200 }, (_, i) => mk(i + 1, 2))
  const ids = levelWords(many, 2).map((w) => w.id)
  assert.notDeepEqual(ids, [...ids].sort((x, y) => x - y))
})

test('buildPhases numbers phases from 1 with keys', () => {
  const all = Array.from({ length: 45 }, (_, i) => mk(100 - i, 2))
  const hashed = levelWords(all, 2)
  const phases = buildPhases(all, 2)
  assert.deepEqual(phases.map((p) => p.index), [1, 2, 3])
  assert.deepEqual(phases.map((p) => p.key), ['2:1', '2:2', '2:3'])
  assert.deepEqual(phases.flatMap((x) => x.words).map((w) => w.id), hashed.map((w) => w.id))
  assert.equal(phaseKey(1, 3), '1:3')
  assert.deepEqual(buildPhases(all, 1), [])
})
