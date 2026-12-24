import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ACTS } from './acts'
import { STORY, type Line } from './story'
import { realmOf } from '../types'

const lines = (act: (typeof STORY)[number]): Line[] => act.beats.flatMap((b) => ('ask' in b ? b.answers.flatMap(([, ...then]) => then as Line[]) : [b]))

test('every act has a title, a turn, its character, a choice, and ends with somebody speaking', () => {
  assert.equal(STORY.length, ACTS.length)
  for (const act of STORY) {
    assert.equal(lines(act).filter((l) => l.turn).length, 1, act.clue)
    assert.ok(lines(act).some((l) => l.han === act.han), act.han)
    assert.equal(act.beats.filter((b) => 'ask' in b).length, 1, act.clue)
    assert.notEqual((act.beats.at(-1) as Line).by, null)
  }
})

test('the keeper of a realm is met in that realm, and nobody else is there but Mực', () => {
  STORY.forEach((act, i) => {
    const there = [...new Set(lines(act).map((l) => l.by).filter((b): b is Exclude<typeof b, null | 0> => !!b))]
    assert.equal(there.length, 1)
    assert.equal(realmOf(there[0]), i + 1)
  })
})

test('lines fit the stage, and never give the answer away', () => {
  for (const act of STORY) {
    for (const l of lines(act)) {
      assert.ok(l.say.length <= 100, `${l.say.length}: ${l.say}`)
      assert.doesNotMatch(l.say, /[墨黑土]|(?<!\p{L})(hắc|thổ|mặc)(?!\p{L})/iu)
    }
    assert.doesNotMatch(act.clue, /[墨黑土]/)
  }
})
