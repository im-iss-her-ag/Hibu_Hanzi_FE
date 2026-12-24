import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ROSTER } from './roster'
import { fileOf, isDark, realmOf } from './types'

const twice = (list: string[]) => list.filter((x, i) => list.indexOf(x) !== i)

test('a hundred, numbered in order', () => {
  assert.equal(ROSTER.length, 100)
  assert.ok(ROSTER.every((p, i) => p.id === i + 1))
})

test('no two share a character, a name, a way of speaking, a catchphrase or a secret', () => {
  assert.deepEqual(twice(ROSTER.map((p) => p.hanzi)), [])
  assert.deepEqual(twice(ROSTER.map((p) => p.name)), [])
  assert.deepEqual(twice(ROSTER.map((p) => `${p.me} – ${p.you}`)), [])
  assert.deepEqual(twice(ROSTER.map((p) => p.catchphrase)), [])
  assert.deepEqual(twice(ROSTER.map((p) => p.secret)), [])
})

test('characters are apart: 2 points anywhere, 3 within a realm, never the same want and fear there', () => {
  for (const a of ROSTER) {
    for (const b of ROSTER) {
      if (b.id <= a.id) continue
      const near = realmOf(a.id) === realmOf(b.id)
      const apart = a.dna.reduce<number>((sum, x, i) => sum + Math.abs(x - b.dna[i]), 0)
      assert.ok(apart >= (near ? 3 : 2), `${a.name} / ${b.name}: ${apart}`)
      if (near) assert.ok(a.want !== b.want || a.fear !== b.fear, `${a.name} / ${b.name}`)
    }
  }
})

test('every realm has the same shades of ink: 4 thanh, 2 đạm, 2 trọng, 1 nồng, 1 tiêu', () => {
  for (let r = 0; r < 10; r++) {
    const tiers = ROSTER.slice(r * 10, r * 10 + 10).map((p) => p.tier)
    assert.deepEqual(['thanh', 'dam', 'trong', 'nong', 'tieu'].map((t) => tiers.filter((x) => x === t).length), [4, 2, 2, 1, 1])
  }
})

test('the darkest two of a realm are told by their number alone', () => {
  assert.deepEqual(ROSTER.filter((p) => isDark(p.id)).map((p) => p.id), ROSTER.filter((p) => p.tier === 'nong' || p.tier === 'tieu').map((p) => p.id))
  assert.deepEqual([fileOf(9), fileOf(46), fileOf(49), fileOf(50), fileOf(91)], ['x1', 'x5', 'r5', 'x5', 'r10'])
})
