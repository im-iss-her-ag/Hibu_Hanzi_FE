import { test } from 'node:test'
import assert from 'node:assert/strict'
import { daysAway, todayLine, todayLines, type TodayCtx } from './lines'
import { libraryLines, statsLines, studyLines, unsaid, type StudyCtx } from './screenLines'

const ctx = (patch: Partial<TodayCtx> = {}): TodayCtx => ({ firstVisit: false, due: 0, streak: 3, atRisk: false, daysAway: 1, hour: 9, day: 0, done: 0, left: 10, ...patch })
const first = (patch: Partial<TodayCtx>) => todayLine(ctx(patch)).text

test('Hôm nay: the most urgent case wins, in the plan order', () => {
  const everything: Partial<TodayCtx> = { firstVisit: true, due: 4, atRisk: true, daysAway: 5, hour: 23, done: 6, left: 4 }
  assert.match(first(everything), /mình là Mực/)
  assert.match(first({ ...everything, firstVisit: false }), /chữ cũ/)
  assert.match(first({ ...everything, firstVisit: false, due: 0 }), /Chuỗi 3 ngày/)
  assert.match(first({ ...everything, firstVisit: false, due: 0, atRisk: false }), /Lâu rồi mới gặp/)
  const night = todayLine(ctx({ hour: 23, done: 6, left: 4 }))
  assert.equal(night.mood, 'sleep')
  assert.match(night.text, /Khuya rồi/)
  assert.match(first({ done: 6, left: 4 }), /nửa/)
  assert.match(first({ done: 10, left: 0 }), /đầy mực/)
  assert.match(first({}), /sáng/)
})

test('Hôm nay: the streak is only mentioned at risk after 18:00, night runs 23:00–4:59', () => {
  assert.doesNotMatch(first({ atRisk: true, hour: 17 }), /Chuỗi/)
  assert.match(first({ atRisk: true, hour: 18 }), /Chuỗi 3 ngày/)
  assert.equal(todayLine(ctx({ hour: 4 })).mood, 'sleep')
  assert.equal(todayLine(ctx({ hour: 5 })).mood, undefined)
})

test('Hôm nay: never repeats the big numbers, stable within a day, varies across days', () => {
  for (let day = 0; day < 4; day++) {
    for (const l of todayLines(ctx({ day, done: 6, left: 4, due: 7 }))) assert.doesNotMatch(l.text, /\b[47]\b/)
  }
  assert.equal(first({ day: 2 }), first({ day: 2 }))
  assert.notEqual(first({ day: 0 }), first({ day: 1 }))
})

test('Hôm nay: no threats, at most one exclamation mark, short enough for two lines', () => {
  const cases: Partial<TodayCtx>[] = [{}, { firstVisit: true }, { due: 1 }, { due: 1, left: 0 }, { atRisk: true, hour: 20, streak: 123 }, { daysAway: 9 }, { hour: 0 }, { hour: 0, done: 10, left: 0 }, { done: 5, left: 5 }, { done: 10, left: 0 }, { left: 0 }, { hour: 12 }, { hour: 15 }, { hour: 20 }]
  for (const c of cases) {
    for (let day = 0; day < 2; day++) {
      for (const l of todayLines(ctx({ ...c, day }))) {
        assert.ok(l.text.length <= 62, `${l.text.length}: ${l.text}`)
        assert.ok((l.text.match(/!/g) ?? []).length <= 1)
        assert.doesNotMatch(l.text, /buồn lắm|mất chuỗi|đừng/i)
      }
    }
  }
})

test('days away counts from the last active day', () => {
  assert.equal(daysAway(['2026-12-20', '2026-12-18'], '2026-12-23'), 3)
  assert.equal(daysAway(['2026-12-23', '2026-12-18'], '2026-12-23'), 0)
  assert.equal(daysAway([], '2026-12-23'), 0)
})

const study = (patch: Partial<StudyCtx> = {}): StudyCtx => ({ hanViet: null, known: null, homophones: 0, strokes: null, due: 0, day: 0, ...patch })

test('study view: says nothing without data', () => {
  assert.deepEqual(studyLines(study()), [])
  assert.deepEqual(studyLines(study({ hanViet: 'hảo' })), [])
})

test('study view: each line is built from its own fact, with its action', () => {
  const lines = studyLines(study({ hanViet: 'học', known: { word: '学生', hanViet: 'Học sinh' }, homophones: 2, strokes: 8, due: 5 }))
  assert.match(lines[0].text, /“học sinh”.*学生/)
  assert.deepEqual(lines.map((l) => l.action?.to), [undefined, 'review', 'homophones', undefined])
  assert.match(lines[2].text, /2 chữ khác.*HỌC/)
  assert.match(lines[3].text, /8 nét/)
})

test('library and stats speak about real numbers only', () => {
  assert.match(libraryLines({ level: 2, known: 12, total: 300 })[0].text, /12\/300 chữ HSK\s2/)
  assert.equal(libraryLines({ level: 1, known: 0, total: 300 })[0].action?.to, 'today')
  assert.deepEqual(libraryLines({ level: 1, known: 0, total: 0 }), [])
  assert.equal(statsLines({ streak: 0, learned: 0, retention: null })[0].action?.to, 'today')
  assert.deepEqual(statsLines({ streak: 4, learned: 30, retention: 90 }).length, 3)
})

test('an unsolicited line is never repeated', () => {
  const lines = statsLines({ streak: 4, learned: 30, retention: null })
  const said = new Set<string>()
  for (const expected of lines) {
    const l = unsaid(lines, said)
    assert.equal(l, expected)
    said.add(l!.text)
  }
  assert.equal(unsaid(lines, said), null)
})
