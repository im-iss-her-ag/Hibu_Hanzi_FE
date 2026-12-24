import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ACTS } from './acts'
import { STORY, type Line } from './story'
import { realmOf } from '../types'

const lines = (act: (typeof STORY)[number]): Line[] => act.beats.flatMap((b) => ('ask' in b ? b.answers.flatMap(([, ...then]) => then as Line[]) : 'write' in b ? [] : [b]))

test('every act has a title, a turn, its character, a choice, and ends with somebody speaking', () => {
  assert.equal(STORY.length, ACTS.length)
  for (const act of STORY) {
    assert.equal(lines(act).filter((l) => l.turn).length, 1, act.clue)
    assert.ok(lines(act).some((l) => l.han === act.han), act.han)
    assert.equal(act.beats.filter((b) => 'ask' in b).length, 1, act.clue)
    assert.notEqual((act.beats.at(-1) as Line).by, null)
  }
})

test('the keeper of a realm is met in that realm, and nobody else is there but Mực; at the end the two who kept his page', () => {
  STORY.forEach((act, i) => {
    const there = [...new Set(lines(act).map((l) => l.by).filter((b): b is number => !!b))]
    if (i === ACTS.length - 1) return assert.deepEqual(there, [10, 99])
    assert.equal(there.length, 1)
    assert.equal(realmOf(there[0]), i + 1)
  })
})

test('lines fit the stage, and nothing is given away before its act', () => {
  const secret: [until: number, what: RegExp][] = [[7, /[土]|(?<!\p{L})thổ(?!\p{L})/iu], [9, /[黑]|(?<!\p{L})hắc(?!\p{L})/iu], [10, /[墨]|(?<!\p{L})mặc(?!\p{L})/iu]]
  STORY.forEach((act, i) => {
    for (const text of [act.clue, ...lines(act).map((l) => l.say)]) {
      assert.ok(text.length <= 100, `${text.length}: ${text}`)
      for (const [until, what] of secret) if (i < until) assert.doesNotMatch(text, what)
    }
  })
})

test('only the last act is written by the learner: the upper half, the lower half, and they close up', () => {
  assert.deepEqual(STORY.flatMap((a, i) => a.beats.flatMap((b) => ('write' in b ? [[i + 1, b.write]] : []))), [[11, '黑'], [11, '土']])
  assert.ok(lines(STORY[10]).some((l) => l.halves?.join('') === '黑土'))
})
