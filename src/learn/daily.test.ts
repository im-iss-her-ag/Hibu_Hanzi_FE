import { test } from 'node:test'
import assert from 'node:assert/strict'
import { addDays, buildTodayPlan, computeStreak, emptyDaily, mergeDaily, newCandidates, normalizeDaily, type DayActivity } from './daily'
import { onStarterPath, STARTER_HSK1 } from './starter'
import { dayKey, type LearnData, type SrsCard } from './srs'
import type { BundleCharacter, Hsk3Level } from '../core/types'

const chr = (hanzi: string, hsk3Level: Hsk3Level = 1): BundleCharacter => ({
  hanzi, traditional: null, hsk2Level: null, hsk3Level, radical: null, parts: [],
  readings: [{ pinyin: 'x', hanViet: 'x', meaningVi: 'x', isPrimary: true }],
})
const FREQUENT = ['的', '了', '我', '是', '你', '在']
const chars = [...FREQUENT.map((h) => chr(h)), ...STARTER_HSK1.map((h) => chr(h)), chr('每', 3), chr('海', 2)]
const learn = (cards: string[] = [], known: string[] = [], reps = 1): LearnData => ({
  version: 1,
  cards: Object.fromEntries(cards.map((h, i) => [h, { state: reps ? 'review' : 'new', due: 0, interval: 1, step: reps ? 0 : -1, reps, lapses: 0, lastReview: reps ? 1 : null, added: i + 1, m: i + 1 } satisfies SrsCard])),
  known: Object.fromEntries(known.map((h) => [h, 1])),
  revlog: [], newIntroduced: {}, lastBackup: null,
})
const daily = (patch = {}) => ({ ...emptyDaily(), level: 1 as const, ...patch })

test('a new HSK 1 learner starts with the starter list, then frequency order', () => {
  assert.deepEqual(newCandidates(learn(), daily(), chars, 5), STARTER_HSK1.slice(0, 5))
  const all = newCandidates(learn(), daily(), chars, STARTER_HSK1.length + 3)
  assert.deepEqual(all.slice(0, STARTER_HSK1.length), [...STARTER_HSK1])
  assert.deepEqual(all.slice(STARTER_HSK1.length), ['的', '了', '我'])
})

test('starter list: about 20 distinct characters, parts before what is built from them', () => {
  assert.equal(new Set(STARTER_HSK1).size, STARTER_HSK1.length)
  assert.equal(STARTER_HSK1.length, 20)
  const built: Record<string, string[]> = { 中: ['口'], 天: ['一', '大'], 明: ['日', '月'], 好: ['女', '子'], 学: ['子'] }
  for (const [c, parts] of Object.entries(built))
    for (const p of parts) assert.ok(STARTER_HSK1.indexOf(p) >= 0 && STARTER_HSK1.indexOf(p) < STARTER_HSK1.indexOf(c), `${p} before ${c}`)
})

test('someone already studying in frequency order is not disturbed', () => {
  const l = learn(['的', '了', '我'])
  assert.equal(onStarterPath(l), false)
  assert.deepEqual([...newCandidates(l, daily(), chars, 3)].sort(), ['是', '你', '在'].sort())
})

test('a starter learner stays on the path, also after adding a character by hand', () => {
  const l = learn(['人', '大', '爱'])
  assert.equal(onStarterPath(l), true)
  assert.deepEqual(newCandidates(l, daily(), chars, 3), ['小', '一', '天'])
  // cards added by hand and never studied do not count, and are served first
  const manual = learn(['的', '了', '我'], [], 0)
  assert.equal(onStarterPath(manual), true)
  assert.deepEqual(newCandidates(manual, daily(), chars, 4), ['的', '了', '我', '人'])
})

test('known characters are skipped; other levels and the Hán Việt track are unchanged', () => {
  assert.deepEqual(newCandidates(learn([], ['人', '大']), daily(), chars, 2), ['小', '一'])
  assert.deepEqual(newCandidates(learn(), daily({ level: 2 }), chars, 1), ['海'])
  assert.notEqual(newCandidates(learn(), daily({ track: 'hanviet' }), chars, 1)[0], '人')
  assert.deepEqual(newCandidates(learn(), daily(), chars, 0), [])
})

test('today plan respects the daily goal across what was already introduced', () => {
  const l = { ...learn(), newIntroduced: { [dayKey()]: 7 } }
  const plan = buildTodayPlan(l, daily({ goal: 10 }), chars)
  assert.equal(plan.newQueue.length, 3)
  assert.equal(plan.next, 'learn')
})

// ---------- streak ----------

const NOW = new Date(2026, 2, 15, 12).getTime()
const on = (...offsets: number[]): Record<string, DayActivity> =>
  Object.fromEntries(offsets.map((o) => [addDays(dayKey(NOW), -o), { r: 1, n: 0, k: 0 }]))

test('streak: one missed day is forgiven, two end it, today never breaks it', () => {
  assert.equal(computeStreak({}, NOW).current, 0)
  assert.equal(computeStreak(on(0, 1, 2), NOW).current, 3)
  assert.equal(computeStreak(on(0, 2, 3), NOW).current, 3)
  assert.equal(computeStreak(on(0, 3, 4), NOW).current, 1)
  const pending = computeStreak(on(1, 2), NOW)
  assert.deepEqual([pending.current, pending.todayActive, pending.atRisk], [2, false, false])
  assert.equal(computeStreak(on(2, 3), NOW).atRisk, true)
  assert.equal(computeStreak(on(3, 4), NOW).current, 0)
  assert.equal(computeStreak(on(5, 6, 7), NOW).longest, 3)
  // empty days and future days do not count
  assert.equal(computeStreak({ [dayKey(NOW)]: { r: 0, n: 0, k: 0 }, ...on(-1) }, NOW).current, 0)
})

test('streak crosses a month boundary', () => {
  assert.equal(addDays('2026-03-01', -1), '2026-02-28')
  assert.equal(addDays('2026-12-31', 1), '2027-01-01')
})

test('mergeDaily: activity is max per day, newer settings win, idempotent', () => {
  const a = normalizeDaily({ goal: 5, sm: 10, onboarded: 50, days: { '2026-01-01': { r: 3, n: 1, k: 0 } } })
  const b = normalizeDaily({ goal: 20, sm: 20, onboarded: 40, days: { '2026-01-01': { r: 1, n: 4, k: 0 }, '2026-01-02': { r: 1 } } })
  const m = mergeDaily(a, b)
  assert.equal(m.goal, 20)
  assert.equal(m.onboarded, 40)
  assert.deepEqual(m.days['2026-01-01'], { r: 3, n: 4, k: 0 })
  assert.deepEqual(mergeDaily(b, a), m)
  assert.deepEqual(mergeDaily(m, m), m)
})

test('reviewing word cards is not learning new characters', () => {
  const now = new Date(2026, 2, 15, 9).getTime()
  const today = dayKey(now)
  const l = learn()
  // 2 characters and 3 words reviewed for the first time today (newIntroduced counts all 5),
  // plus a word first reviewed yesterday and seen again today.
  l.newIntroduced = { [today]: 5 }
  l.revlog = [
    { h: '朋友', t: now - 86_400_000, g: 2, i: 1 },
    ...['的', '了', '学生', '谢谢', '再见', '朋友'].map((h) => ({ h, t: now, g: 2 as const, i: 1 })),
  ]
  const plan = buildTodayPlan(l, daily({ goal: 10 }), chars, now)
  assert.equal(plan.newDone, 2)
  assert.equal(plan.newQueue.length, 8)
})
