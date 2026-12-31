import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { CAST_META } from '../cast/meta.ts'
import { TALL, WIDE } from './layout.ts'

const lessons = JSON.parse(readFileSync(new URL('../../../docs/ban-moi/bai-hoc.json', import.meta.url), 'utf8')).cap[0].chuong[0].bai as { chu: string }[]
const chars = lessons.flatMap((l) => [...l.chu])

test('every character of chapter 1.1 has a picture and a spot on both boards', () => {
  assert.equal(chars.length, 30)
  for (const c of chars) {
    assert.ok(CAST_META[c], `no picture for ${c}`)
    assert.ok(TALL.spots[c], `no tall spot for ${c}`)
    assert.ok(WIDE.spots[c], `no wide spot for ${c}`)
  }
})

test('one stop per lesson, on the road in order', () => {
  for (const board of [TALL, WIDE]) {
    assert.equal(board.stops.length, lessons.length)
    board.stops.forEach((s, i) => assert.deepEqual(board.road[i + 1], s))
  }
})
