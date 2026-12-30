import { test } from 'node:test'
import assert from 'node:assert/strict'
import { daysAway, MAX_LINE, studyLines, todayLines, TOSS, type TodayFacts } from './lines'
import { dayKey } from '../learn/srs'

/** Local time on 29/12/2026 (or a day after it). */
const at = (hour: number, plus = 0) => new Date(2026, 11, 29 + plus, hour, 15).getTime()
const studied = (now: number, ago: number) => ({ [dayKey(now - ago * 86_400_000)]: { r: 1, n: 0, k: 0 } })
const facts = (hour: number, more: Partial<TodayFacts> = {}): TodayFacts => ({
  now: at(hour), fresh: false, days: {}, streak: 0, atRisk: false, done: false, due: 0, learned: 0, left: 10, ...more,
})

test('no line is longer than 60 characters, whatever the numbers', () => {
  const all: string[] = []
  for (let hour = 0; hour < 24; hour++)
    for (const plus of [0, 1]) {
      const now = at(hour, plus)
      for (const more of [
        { fresh: true },
        { days: studied(now, 400), atRisk: true, streak: 799, due: 999, learned: 18, left: 19 },
        { atRisk: true, streak: 799, due: 29, left: 0, done: true, learned: 20 },
        {},
      ]) all.push(...todayLines({ ...facts(hour, more), now }))
    }
  all.push(...studyLines({ scene: true, near: { count: 999, exact: false }, strokes: 36, known: true }), ...studyLines({ scene: false, near: { count: 0, exact: false }, strokes: 1, known: false }))
  all.push(...Object.values(TOSS).flat())
  for (const line of all) assert.ok([...line].length <= MAX_LINE, line)
  assert.ok(!all.some((l) => /\{|NaN|undefined|null/.test(l)))
})

test('days away counts the whole days missed', () => {
  const now = at(9)
  assert.equal(daysAway({}, now), 0)
  assert.equal(daysAway(studied(now, 0), now), 0)
  assert.equal(daysAway(studied(now, 1), now), 0)
  assert.equal(daysAway(studied(now, 4), now), 3)
  assert.match(todayLines(facts(9, { days: studied(now, 4) }))[0], /(^|vắng )3 ngày/)
  assert.doesNotMatch(todayLines(facts(9, { days: studied(now, 3) })).join(), /vắng|ngày rồi nhỉ/)
})

test('priority: absence, then the chain, then the night, then cards, then new characters', () => {
  const now = at(23)
  const lines = todayLines(facts(23, { days: studied(now, 6), atRisk: true, streak: 7, due: 41 }))
  assert.match(lines[0], /5 ngày/)
  assert.match(lines[1], /[Cc]huỗi 7 ngày/)
  assert.match(lines[2], /Giờ này|Khuya/)
  assert.match(lines[3], /^41 thẻ/)
  assert.equal(lines.length, 8)
})

test('each situation says its own numbers', () => {
  assert.match(todayLines(facts(9, { fresh: true }))[0], /mình là Mực|Mình là Mực/)
  assert.match(todayLines(facts(9, { learned: 4, left: 6 }))[0], /(4 chữ rồi\. Còn 6 chữ|Được 4 chữ)/)
  assert.match(todayLines(facts(9, { learned: 10, left: 0 }))[0], /Vương miện|bảnh/)
  assert.doesNotMatch(todayLines(facts(23, { learned: 10, left: 0, done: true })).join(), /Vương miện|bảnh/)
  assert.match(todayLines(facts(9, { due: 29 }))[0], /xếp hàng|Ôn vài thẻ/)
  assert.match(todayLines(facts(19))[0], /chưa/)
  assert.match(todayLines(facts(12))[0], /Trưa|bánh bao/)
  assert.match(todayLines(facts(19, { atRisk: true, streak: 3, left: 0, due: 2 }))[0], /Ôn một thẻ|Một thẻ/)
  assert.doesNotMatch(todayLines(facts(17, { atRisk: true, streak: 3 })).join(), /[Cc]huỗi/)
})

test('the line changes with the day, not with the render', () => {
  assert.deepEqual(todayLines(facts(9)), todayLines(facts(9)))
  assert.notEqual(todayLines(facts(9))[0], todayLines({ ...facts(9), now: at(9, 1) })[0])
})

test('study lines are only those true for the character', () => {
  assert.deepEqual(studyLines({ scene: false, near: { count: 0, exact: false }, strokes: null, known: false }), ['Đọc to lên một lần là nhớ lâu hơn đấy.'])
  assert.equal(studyLines({ scene: true, near: { count: 3, exact: false }, strokes: 12, known: true }).length, 5)
  assert.match(studyLines({ scene: false, near: { count: 0, exact: false }, strokes: 4, known: false })[0], /^Có 4 nét/)
  assert.match(studyLines({ scene: false, near: { count: 3, exact: false }, strokes: null, known: false })[0], /3 chữ gần âm/)
  assert.match(studyLines({ scene: false, near: { count: 3, exact: true }, strokes: null, known: false })[0], /3 chữ đồng âm/)
  assert.equal(studyLines({ scene: false, near: { count: 0, exact: false }, strokes: 5, known: false }).length, 1)
})
