import assert from 'node:assert/strict'
import { test } from 'node:test'
import { rankOf } from './rank'

const chars = [1, 2, 3, 4, 5, 6, 7].flatMap((l) => Array.from({ length: 10 }, (_, i) => ({ hanzi: String.fromCharCode(0x4e00 + l * 100 + i), hsk3Level: l })))
const known = (n: number) => ({ cards: {}, known: Object.fromEntries(chars.slice(0, n).map((c) => [c.hanzi, 1])) })

test('a stage for each level, passed at four fifths', () => {
  assert.deepEqual(rankOf(known(0), chars), { name: 'Luyện Khí', han: '炼气', level: 1, left: 8, next: 'Trúc Cơ' })
  assert.equal(rankOf(known(7), chars).left, 1)
  assert.deepEqual(rankOf(known(8), chars).name, 'Trúc Cơ')
  assert.deepEqual(rankOf(known(70), chars), { name: 'Độ Kiếp', han: '渡劫', level: 7, left: 0, next: null })
})
