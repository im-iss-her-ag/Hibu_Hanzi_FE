import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { MucEvent } from '../bus'
import { after, NO_DEEDS, NO_STREAK, parseDeeds, type Day, type Deeds } from './deeds'

const noon: Day = { key: '2026-12-24', hour: 12, due: 0, goalMet: false }
const play = (events: MucEvent[], day = noon, from: Deeds = NO_DEEDS) => {
  let d = from
  let s = NO_STREAK
  for (const e of events) {
    const r = after(e, d, s, day)
    d = { ...d, ...r.patch }
    s = r.streak
  }
  return d
}
const answers = (where: 'review' | 'quiz', s: string): MucEvent[] => Array.from(s, (c) => ({ type: 'answer', where, right: c === '1' }))

test('broken or strange storage is an empty record, never a crash', () => {
  for (const raw of [null, '', '{', 'null', '3', '[]', '{"write":3,"read":[1],"told":"x","run":-4}']) assert.deepEqual(parseDeeds(raw), { ...NO_DEEDS, read: raw?.includes('[1]') ? { 0: 1 } : {} })
  assert.deepEqual(parseDeeds('{"write":["好","好",4],"told":[5,0,"a",101],"found":1}').write, ['好'])
  assert.deepEqual(parseDeeds('{"told":[5,0,"a",101]}').told, [5])
})

test('a character counts once', () => {
  const d = play([{ type: 'did', what: 'write', at: '好' }, { type: 'did', what: 'write', at: '好' }, { type: 'did', what: 'homo', at: '好' }])
  assert.deepEqual([d.write, d.homo, d.parts], [['好'], ['好'], []])
})

test('examples are counted per word, the most ever shown', () => {
  const d = play([{ type: 'did', what: 'read', at: '学生', n: 3 }, { type: 'did', what: 'read', at: '学生', n: 2 }, { type: 'did', what: 'read', at: '老师', n: 2 }])
  assert.deepEqual(d.read, { 学生: 3, 老师: 2 })
})

test('a run is counted inside one kind of session', () => {
  assert.equal(play(answers('review', '1110111111')).run, 6)
  assert.equal(play([...answers('review', '1111'), ...answers('quiz', '111')]).run, 4)
  assert.equal(play([...answers('review', '1111'), { type: 'session', where: 'review', right: 4, total: 4 }, ...answers('review', '11')]).run, 4)
})

test('three wrong in a row only count once the session is finished', () => {
  const storm = answers('quiz', '10001')
  assert.equal(play(storm).rain, false)
  assert.equal(play([...storm, { type: 'session', where: 'quiz', right: 2, total: 5 }]).rain, true)
  assert.equal(play([...answers('quiz', '100100'), { type: 'session', where: 'quiz', right: 2, total: 6 }]).rain, false)
})

test('a clear day needs a review that leaves nothing due; an early one ends before eight', () => {
  const end: MucEvent = { type: 'session', where: 'review', right: 3, total: 3 }
  assert.deepEqual(play([end]).clear, ['2026-12-24'])
  assert.deepEqual(play([end], { ...noon, due: 2 }).clear, [])
  assert.deepEqual(play([{ ...end, where: 'quiz' }]).clear, [])
  assert.deepEqual(play([end]).early, ['2026-12-24'])
  assert.deepEqual(play([end], { ...noon, hour: 20 }).early, [])
  assert.deepEqual(play([{ type: 'learned', hanzi: '好' }], { ...noon, goalMet: true }).goal, ['2026-12-24'])
  assert.deepEqual(play([{ type: 'learned', hanzi: '好' }]).goal, [])
})
