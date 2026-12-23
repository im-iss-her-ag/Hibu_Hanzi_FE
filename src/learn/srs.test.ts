import { beforeEach, mock, test } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildQueue, dayKey, getLearnData, grade, introduceCard, isLeech, KNOWN_REMIND_PER_DAY, LADDER_DAYS, LEECH_LAPSES,
  NEW_PER_DAY, addManyToReview, removeFromReview, replaceLearnData, schedule, setKnown, undoGrade, type SrsCard,
} from './srs'

const DAY = 86_400_000
const T0 = new Date(2026, 2, 15, 9).getTime()
mock.timers.enable({ apis: ['Date'], now: T0 })
const card = (p: Partial<SrsCard> = {}): SrsCard => ({ state: 'review', due: T0, interval: 1, step: 0, reps: 1, lapses: 0, lastReview: T0 - DAY, added: T0 - 2 * DAY, m: T0 - DAY, ...p })
const reset = (cards: Record<string, SrsCard> = {}, known: Record<string, number> = {}) =>
  replaceLearnData({ version: 1, cards, known, revlog: [], newIntroduced: {}, lastBackup: null })

beforeEach(() => {
  mock.timers.setTime(T0)
  reset()
})

test('"Nhớ" climbs the ladder and stops at the top', () => {
  let c = card({ state: 'new', step: -1 })
  for (const days of LADDER_DAYS) {
    c = schedule(c, 2, T0)
    assert.equal(c.interval, days)
    assert.equal(c.due, T0 + days * DAY)
  }
  assert.equal(schedule(c, 2, T0).interval, LADDER_DAYS.at(-1))
})

test('forgetting: a new card comes back today, a review card drops two rungs and counts a lapse', () => {
  const fresh = schedule(card({ state: 'new', step: -1, lapses: 0 }), 1, T0)
  assert.deepEqual([fresh.state, fresh.lapses, fresh.due], ['new', 0, T0 + 10 * 60_000])
  const lapsed = schedule(card({ step: 4, interval: 30 }), 1, T0)
  assert.deepEqual([lapsed.step, lapsed.interval, lapsed.lapses, lapsed.due], [2, 1, 1, T0 + DAY])
  assert.equal(schedule(card({ step: 0 }), 1, T0).step, -1)
  assert.equal(isLeech(card({ lapses: LEECH_LAPSES })), true)
  assert.equal(isLeech(card({ lapses: LEECH_LAPSES - 1 })), false)
})

test('undo restores the card, the review log and the daily new-card counters', () => {
  addManyToReview(['人'])
  const before = getLearnData()
  mock.timers.setTime(T0 + 1000)
  const token = grade('人', 2)!
  assert.equal(getLearnData().newIntroduced[dayKey()], 1)
  assert.equal(getLearnData().revlog.length, 1)
  mock.timers.setTime(T0 + 2000)
  assert.equal(undoGrade(token), true)
  const after = getLearnData()
  assert.deepEqual({ ...after.cards['人'], m: 0 }, { ...before.cards['人'], m: 0 })
  assert.ok(after.cards['人'].m! > token.entry.t)
  assert.equal(after.newIntroduced[dayKey()], undefined)
  assert.equal(after.revlog.length, 0)
  assert.equal(Object.values(after.nd ?? {}).some((d) => d[dayKey()]), false)
})

test('undo refuses when the card changed or vanished since the grade', () => {
  reset({ 人: card() })
  mock.timers.setTime(T0 + 1)
  const first = grade('人', 2)!
  mock.timers.setTime(T0 + 2)
  grade('人', 1)
  assert.equal(undoGrade(first), false)
  removeFromReview('人')
  assert.equal(undoGrade(first), false)
  assert.equal(grade('人', 2), null)
})

test('queue: most overdue first, new cards capped per day', () => {
  addManyToReview(Array.from({ length: NEW_PER_DAY + 5 }, (_, i) => String.fromCodePoint(0x4e00 + i)))
  mock.timers.setTime(T0 + 1000)
  assert.equal(buildQueue().length, NEW_PER_DAY)
  grade(buildQueue()[0], 2)
  assert.equal(buildQueue().length, NEW_PER_DAY - 1)
  // the limit resets the next day
  mock.timers.setTime(T0 + DAY)
  assert.equal(buildQueue().filter((k) => getLearnData().cards[k].reps === 0).length, NEW_PER_DAY)
  reset({ 大: card({ due: T0 - DAY }), 小: card({ due: T0 - 3 * DAY }), 天: card({ due: T0 + 5 * DAY }) })
  mock.timers.setTime(T0)
  assert.deepEqual(buildQueue(), ['小', '大'])
})

test('reminders for known characters are capped and never the whole session', () => {
  const known = Object.fromEntries(['一', '二', '三', '四', '五'].map((h) => [h, T0 - 100 * DAY]))
  reset(Object.fromEntries(Object.keys(known).map((h) => [h, card()])), known)
  assert.deepEqual(buildQueue(), [])
  reset({ ...Object.fromEntries(Object.keys(known).map((h) => [h, card()])), 人: card() }, known)
  assert.equal(buildQueue().length, 1 + KNOWN_REMIND_PER_DAY)
  assert.equal(buildQueue()[0], '人')
})

test('introduceCard counts toward today and never resets a studied card', () => {
  introduceCard('人', false)
  introduceCard('大', true)
  assert.equal(getLearnData().newIntroduced[dayKey()], 2)
  assert.deepEqual(buildQueue(), ['人'])
  const before = getLearnData().cards['大']
  introduceCard('大', false)
  assert.deepEqual(getLearnData().cards['大'], before)
  assert.equal(getLearnData().revlog.length, 0)
})

test('marking known schedules a far check, spread over days, without shortening a longer one', () => {
  reset({ 人: card({ step: 6, interval: 180 }) })
  setKnown(['人', '大'], true)
  assert.equal(getLearnData().cards['人'].interval, 180)
  assert.ok(getLearnData().cards['大'].due >= T0 + 30 * DAY)
  setKnown(['大'], false)
  assert.ok(getLearnData().del?.['k:大'])
})

test('corrupt stored data is repaired, not trusted', () => {
  replaceLearnData({ version: 1, cards: { 人: { step: 99, due: 'x' }, 大: null } as never, known: { 小: -5 }, revlog: [{ h: 1 }] as never, newIntroduced: { bad: 1 }, lastBackup: null })
  const d = getLearnData()
  assert.equal(d.cards['人'].step, -1)
  assert.equal(d.cards['人'].due, T0)
  assert.equal(d.cards['大'], undefined)
  assert.deepEqual([d.known, d.revlog, d.newIntroduced], [{}, [], {}])
})
