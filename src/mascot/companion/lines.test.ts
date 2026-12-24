import { test } from 'node:test'
import assert from 'node:assert/strict'
import { badSession, daysAway, todayInk, todayLine, todayLines, type TodayCtx } from './lines'
import { libraryLines, statsLines, studyLines, unsaid, type StudyCtx } from './screenLines'

const ctx = (patch: Partial<TodayCtx> = {}): TodayCtx => ({ firstVisit: false, due: 0, streak: 3, atRisk: false, daysAway: 1, hour: 9, day: 0, done: 0, left: 10, reviewed: 0, forgot: false, ...patch })
const first = (patch: Partial<TodayCtx>) => todayLine(ctx(patch)).text

test('Hôm nay: the most urgent case wins, in order', () => {
  const everything: Partial<TodayCtx> = { firstVisit: true, due: 40, atRisk: true, daysAway: 5, hour: 23, done: 6, left: 4 }
  assert.match(first(everything), /mình là Mực/)
  assert.match(first({ ...everything, firstVisit: false }), /vắng 5 ngày.*mực khô/i)
  const here = { ...everything, firstVisit: false, daysAway: 0 }
  assert.match(first(here), /chuỗi 3 ngày/i)
  assert.equal(todayLine(ctx({ ...here, atRisk: false })).mood, 'sleep')
  assert.match(first({ ...here, atRisk: false, hour: 9 }), /^40 thẻ/)
  assert.match(first({ due: 29 }), /Chữ cũ/)
  assert.match(first({ done: 10, left: 0, hour: 22 }), /No mực/)
  assert.match(first({ done: 6, left: 4, hour: 22 }), /Hơn 10 giờ/)
  assert.match(first({ done: 6, left: 4, forgot: true }), /y như mình/)
})

test('Hôm nay: how much was learned decides how he talks about himself', () => {
  assert.equal(first({ hour: 19 }), 'Hôm nay 0 chữ. Mình nhạt như nước ốc.')
  assert.match(first({ hour: 19, reviewed: 12 }), /chữ mới vẫn 0/)
  assert.doesNotMatch(first({ hour: 17 }), /0 chữ/)
  assert.equal(first({ done: 2, left: 8 }), 'Có 2 chữ thôi á? Mình mới đậm được cái chân.')
  assert.match(first({ done: 4, left: 6 }), /4 chữ.*cái bụng/)
  assert.match(first({ done: 5, left: 5 }), /nửa người/)
  assert.match(first({ done: 10, left: 0 }), /No mực/)
})

test('Hôm nay: the streak is only mentioned at risk after 18:00, night runs 23:00–4:59', () => {
  assert.doesNotMatch(first({ atRisk: true, hour: 17 }), /huỗi/)
  assert.match(first({ atRisk: true, hour: 18 }), /Chuỗi 3 ngày/)
  assert.equal(todayLine(ctx({ hour: 4 })).mood, 'sleep')
  assert.equal(todayLine(ctx({ hour: 5 })).mood, undefined)
})

test('Hôm nay: stable within a day, varies across days', () => {
  assert.equal(first({ day: 2 }), first({ day: 2 }))
  assert.notEqual(first({ day: 0 }), first({ day: 1 }))
})

test('Hôm nay: teases habits, never ability; no threats; short enough for two lines', () => {
  const cases: Partial<TodayCtx>[] = [{}, { firstVisit: true }, { due: 1 }, { due: 1, left: 0 }, { due: 9999 }, { atRisk: true, hour: 20, streak: 365 }, { atRisk: true, hour: 20, left: 0 }, { daysAway: 800 }, { hour: 0 }, { hour: 0, done: 10, left: 0 }, { done: 2, left: 18 }, { done: 9, left: 11 }, { done: 10, left: 10 }, { done: 10, left: 0 }, { left: 0 }, { hour: 12 }, { hour: 13 }, { hour: 15 }, { hour: 19 }, { hour: 19, reviewed: 3 }, { hour: 22 }, { forgot: true }]
  for (const c of cases) {
    for (let day = 0; day < 2; day++) {
      for (const l of todayLines(ctx({ ...c, day }))) {
        assert.ok(l.text.length <= 62, `${l.text.length}: ${l.text}`)
        assert.ok((l.text.match(/!/g) ?? []).length <= 1)
        assert.doesNotMatch(l.text, /buồn lắm|mất chuỗi|ngốc|dốt|chậm hiểu|kém|đần|béo|nghèo|xấu/i)
      }
    }
  }
})

test('days away counts from the last active day', () => {
  assert.equal(daysAway(['2026-12-20', '2026-12-18'], '2026-12-23'), 3)
  assert.equal(daysAway(['2026-12-23', '2026-12-18'], '2026-12-23'), 0)
  assert.equal(daysAway([], '2026-12-23'), 0)
})

test('ink is the share of today’s new characters; full when none are left', () => {
  assert.deepEqual(todayInk({ newDone: 2, goal: 10, newQueue: Array(8).fill('好') }), { done: 2, ink: 0.2 })
  assert.deepEqual(todayInk({ newDone: 14, goal: 10, newQueue: [] }), { done: 10, ink: 1 })
  assert.deepEqual(todayInk({ newDone: 0, goal: 10, newQueue: [] }), { done: 0, ink: 1 })
})

test('a bad session is under 60 % and fresh', () => {
  const at = 1_000_000
  assert.equal(badSession({ right: 5, total: 10, at }, at + 60_000), true)
  assert.equal(badSession({ right: 6, total: 10, at }, at), false)
  assert.equal(badSession({ right: 1, total: 10, at }, at + 600_000), false)
  assert.equal(badSession({ right: 0, total: 0, at }, at), false)
  assert.equal(badSession(null), false)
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
  assert.match(studyLines(study({ due: 42 }))[0].text, /^42 thẻ.*làm cảnh/)
  // His own character: he changes the subject until it has been written for him.
  assert.match(studyLines(study({ his: 'unknown', due: 3 }))[0].text, /quen quen/)
  assert.match(studyLines(study({ his: 'named' }))[0].text, /là mình/)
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
