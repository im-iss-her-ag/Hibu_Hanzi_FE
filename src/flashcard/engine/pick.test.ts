import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pickRandomSet, seededRng, shuffle } from './pick'
import type { Word, WordStat } from './types'

const words: Word[] = Array.from({ length: 100 }, (_, i) => ({
  id: i, word: `w${i}`, traditional: null, pinyin: '', hanViet: null, meaningVi: 'x', pos: null, hsk2Level: null, hsk3Level: 1,
}))
const stat = (right: number, wrong: number): WordStat => ({ right, wrong, at: 1 })

test('seededRng is deterministic and in [0,1)', () => {
  const a = seededRng(7)
  const b = seededRng(7)
  for (let i = 0; i < 50; i++) {
    const x = a()
    assert.equal(x, b())
    assert.ok(x >= 0 && x < 1)
  }
  assert.notEqual(seededRng(1)(), seededRng(2)())
})

test('shuffle returns a permutation and leaves the input alone', () => {
  const src = [1, 2, 3, 4, 5, 6, 7, 8]
  const out = shuffle(src, seededRng(3))
  assert.deepEqual([...out].sort(), src)
  assert.deepEqual(src, [1, 2, 3, 4, 5, 6, 7, 8])
})

test('20 distinct words are picked', () => {
  const r = pickRandomSet(words, {}, seededRng(1))
  assert.equal(r.length, 20)
  assert.equal(new Set(r.map((w) => w.word)).size, 20)
})

test('weak words come first but at most 8; unseen before seen-and-fine', () => {
  const stats: Record<string, WordStat> = {}
  for (let i = 0; i < 12; i++) stats[`w${i}`] = stat(0, 5 + i) // 12 weak
  for (let i = 12; i < 70; i++) stats[`w${i}`] = stat(3, 0) // seen and fine
  // w70..w99 unseen (30)
  for (let seed = 1; seed <= 30; seed++) {
    const r = pickRandomSet(words, stats, seededRng(seed))
    const names = r.map((w) => w.word)
    const weak = names.filter((n) => Number(n.slice(1)) < 12)
    const unseen = names.filter((n) => Number(n.slice(1)) >= 70)
    assert.equal(weak.length, 8)
    // the 8 most wrong (w4..w11) are the ones taken
    for (const n of weak) assert.ok(Number(n.slice(1)) >= 4)
    assert.equal(unseen.length, 12)
    assert.equal(names.length, 20)
  }
})

test('few weak/unseen words: the rest is random filler', () => {
  const stats: Record<string, WordStat> = {}
  for (const w of words) stats[w.word] = stat(2, 0)
  stats.w3 = stat(0, 2)
  const r = pickRandomSet(words, stats, seededRng(5))
  assert.equal(r.length, 20)
  assert.ok(r.some((w) => w.word === 'w3'))
})

test('result is shuffled, not weak-first', () => {
  const stats: Record<string, WordStat> = {}
  for (let i = 0; i < 8; i++) stats[`w${i}`] = stat(0, 3)
  let weakFirst = 0
  for (let seed = 1; seed <= 20; seed++) {
    const r = pickRandomSet(words, stats, seededRng(seed))
    if (r.slice(0, 8).every((w) => Number(w.word.slice(1)) < 8)) weakFirst++
  }
  assert.ok(weakFirst < 3)
})

test('small levels return all words; inherited keys are not stats', () => {
  const few = words.slice(0, 5)
  assert.equal(pickRandomSet(few, {}, seededRng(1)).length, 5)
  assert.equal(pickRandomSet([], {}, seededRng(1)).length, 0)
  const odd: Word = { ...words[0], word: 'constructor' }
  assert.equal(pickRandomSet([odd], {}, seededRng(1)).length, 1)
})
