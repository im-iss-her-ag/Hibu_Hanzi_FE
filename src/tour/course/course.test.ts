import { beforeEach, mock, test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import type { BundleCharacter, Word } from '../../core'
import { getLearnData, replaceLearnData, type LearnData, type SrsCard } from '../../learn/srs'
import { parseCourse, type RawCourse } from './course'
import { play } from './commit'
import { MAX_RETRIES, OUTSIDERS, reduce, scenesAhead, startRun, surfTarget, type Action, type RunState } from './engine'
import { shortMeaning, tooClose, wordMeaning } from './meanings'
import { chapterProgress, currentLesson, dueInChapter } from './progress'
import type { LessonStep, QuizStep, SurfStep, WordStep } from './run-types'
import { STILL } from './scene-notes'
import { lessonWords } from './words'

const T0 = new Date(2026, 2, 15, 9).getTime()
mock.timers.enable({ apis: ['Date'], now: T0 })

const course = parseCourse(JSON.parse(readFileSync(new URL('./course.json', import.meta.url), 'utf8')) as RawCourse)
const chapter = course[0].chapters[0]
const [first, second] = chapter.lessons

const chr = (hanzi: string): BundleCharacter => ({
  hanzi, traditional: null, hsk2Level: null, hsk3Level: 1, radical: null, parts: [],
  readings: [{ pinyin: 'x', hanViet: `hv-${hanzi}`, meaningVi: `nghĩa-${hanzi}`, isPrimary: true }],
})
const characters = new Map([...new Set([...chapter.lessons.flatMap((l) => l.chars), ...OUTSIDERS])].map((h) => [h, chr(h)]))
const word = (w: string, level: 1 | 2 | 3 = 1, id = w.codePointAt(0)!): Word => ({
  id, word: w, traditional: null, pinyin: 'x', hanViet: `hv ${w}`, meaningVi: `nghĩa ${w}; khác`, hsk2Level: null, hsk3Level: level,
})
const words = [word('大家'), word('家人'), word('大人'), word('人口', 2), word('一口', 3), word('爸爸')]

const card = (p: Partial<SrsCard> = {}): SrsCard => ({ state: 'review', due: T0, interval: 1, step: 0, reps: 1, lapses: 0, lastReview: T0, added: T0, m: T0, ...p })
const learnWith = (cards: Record<string, SrsCard> = {}, known: Record<string, number> = {}): LearnData => ({
  version: 1, cards, known, revlog: [], newIntroduced: {}, lastBackup: null,
})

function seeded(seed = 7) {
  return () => ((seed = (seed * 48271) % 2147483647) / 2147483647)
}
const start = (learn = learnWith(), lesson = first, seed = 7) => startRun({ chapter, lesson, characters, words, learn, rng: seeded(seed) })
const kinds = (s: RunState) => s.queue.map((x) => x.kind)

/** The action that answers whatever is on screen; `wrong` misses every quiz. */
function answer(step: LessonStep, wrong = false): Action {
  switch (step.kind) {
    case 'guess': return { type: 'choose', option: step.answer }
    case 'quiz': return step.chosen === null ? { type: 'choose', option: wrong ? (step.answer + 1) % step.options.length : step.answer } : { type: 'next' }
    case 'word': {
      if (step.solved) return { type: 'next' }
      const need = Array.from(step.word)[step.slots.indexOf(null)]
      return { type: 'pick', tile: step.tiles.findIndex((t, i) => t === need && !step.used[i]) }
    }
    case 'book': return step.flipped ? { type: 'grade', remembered: true } : { type: 'flip' }
    default: return { type: 'next' }
  }
}
function finish(s: RunState, step: typeof reduce = reduce) {
  const seen: LessonStep[] = [s.queue[0]]
  for (let n = 0; s.queue[0].kind !== 'curtain'; n++) {
    assert.ok(n < 500, 'the run ends')
    const next = step(s, answer(s.queue[0]))
    assert.notEqual(next, s, `stuck on ${s.queue[0].kind}`)
    assert.ok(next.progress >= s.progress)
    if (next.queue[0].key !== s.queue[0].key) seen.push(next.queue[0])
    s = next
  }
  return { s, seen }
}

beforeEach(() => replaceLearnData(learnWith()))

test('the curriculum: 300 lessons of five characters, none taught twice', () => {
  const lessons = course.flatMap((l) => l.chapters.flatMap((c) => c.lessons))
  assert.equal(lessons.length, 300)
  assert.ok(lessons.every((l) => l.chars.length === 5 && l.title))
  assert.equal(new Set(lessons.flatMap((l) => l.chars)).size, 1500)
  assert.equal(chapter.title, 'Mái nhà đầu tiên')
  assert.deepEqual(chapter.lessons.map((l) => l.chars.join('')), ['大家人口一', '爸妈我爱你', '明天月看见', '女子好他儿', '中国火山车', '水果花茶喝'])
  assert.deepEqual(first.sentences[0], { zh: '大家，一家人。', vi: 'Mọi người ơi, người một nhà.' })
})

test('progress is read off the cards: studied or known, not merely added', () => {
  const added = card({ state: 'new', reps: 0, step: -1, lastReview: null })
  const l = learnWith({ 大: card(), 家: card(), 人: card(), 口: added }, { 一: T0 })
  assert.deepEqual(chapterProgress(chapter, l)[first.id], { learned: ['大', '家', '人', '一'], done: false })
  assert.equal(currentLesson(chapter, l), first.id)
  const done = learnWith(Object.fromEntries(first.chars.map((h) => [h, card()])))
  assert.equal(currentLesson(chapter, done), second.id)
  assert.equal(currentLesson(chapter, learnWith({}, Object.fromEntries(chapter.lessons.flatMap((x) => x.chars).map((h) => [h, T0])))), null)
})

test('due: the chapter cards due today, most overdue first, never unstudied ones', () => {
  const l = learnWith({
    大: card({ due: T0 - 5 }), 家: card({ due: T0 - 10 }), 人: card({ due: T0 + 3 * 86_400_000 }),
    口: card({ state: 'new', reps: 0, due: T0 - 99 }), 猫: card({ due: T0 - 99 }),
  })
  assert.deepEqual(dueInChapter(chapter, l, T0), ['家', '大'])
})

test('a show: curtain, five guesses, recall after the 2nd and 4th, drill, words, notebook, surf, curtain call', () => {
  const s = start()
  const k = kinds(s)
  assert.deepEqual(k.slice(0, 7), ['open', 'guess', 'reveal', 'guess', 'reveal', 'quiz', 'quiz'])
  assert.deepEqual(k.slice(7, 13), ['guess', 'reveal', 'guess', 'reveal', 'quiz', 'quiz'])
  const quizzes = s.queue.filter((x): x is QuizStep => x.kind === 'quiz')
  const recall = quizzes.filter((q) => q.phase === 'recall')
  assert.deepEqual(recall.map((q) => q.hanzi).sort(), [...first.chars.slice(0, 4)].sort())
  const drill = quizzes.filter((q) => q.phase === 'drill')
  assert.equal(drill.length, 10)
  for (const h of first.chars) {
    const mine = drill.filter((q) => q.hanzi === h)
    assert.equal(mine.length, 2)
    assert.equal(mine.filter((q) => q.mode === 'scene-to-char').length, STILL[h] === undefined ? 0 : 1, h)
  }
  assert.ok(drill.every((q, i) => q.hanzi !== drill[i + 1]?.hanzi), 'never twice in a row')
  const count = (x: string) => k.filter((y) => y === x).length
  assert.deepEqual([count('word'), count('book'), count('surf'), count('curtain')], [4, 5, 1, 1])
  assert.ok(k.lastIndexOf('quiz') < k.indexOf('word') && k.lastIndexOf('word') < k.indexOf('book'))
  assert.deepEqual(k.slice(-3), ['book', 'surf', 'curtain'])
})

test('surf: the word or character with the most third and second tones', () => {
  const t = (hanzi: string, pinyin: string) => ({ hanzi, pinyin })
  assert.equal(surfTarget([t('大', 'dà'), t('人', 'rén'), t('口', 'kǒu')])?.hanzi, '口')
  assert.equal(surfTarget([t('大人', 'dà rén'), t('口', 'kǒu'), t('你好', 'nǐ hǎo')])?.hanzi, '你好')
  assert.equal(surfTarget([t('人口', 'rén kǒu'), t('口', 'kǒu')])?.hanzi, '人口')
  assert.equal(surfTarget([t('大', 'dà'), t('一', 'yī')])?.hanzi, '大', 'nothing hard: still something to ride')
  assert.equal(surfTarget([t('大', '')]), null)
})

test('surf: offered once before the curtain, passed over with next, never touching the cards', () => {
  let s = start()
  while (s.queue[0].kind !== 'surf') s = play(s, answer(s.queue[0]))
  const step = s.queue[0] as SurfStep
  assert.ok(step.pinyin && step.hanzi.length <= 2)
  assert.deepEqual(step.learned.slice().sort(), [...first.chars].sort())
  assert.ok(s.progress < 1)
  const before = getLearnData()
  const after = play(s, { type: 'next' })
  assert.equal(after.queue[0].kind, 'curtain')
  assert.equal(after.progress, 1)
  assert.equal(getLearnData(), before)
})

test('surf: left out when the microphone was refused', () => {
  const s = startRun({ chapter, lesson: first, characters, words, learn: learnWith(), rng: seeded(), surf: false })
  assert.ok(!kinds(s).includes('surf'))
  const { s: end } = finish(s)
  assert.equal(end.progress, 1)
})

test('the second wrong answer on a character asks for its memory aid', () => {
  let s = start()
  const missed = new Map<string, number>()
  let reminded = 0
  for (let n = 0; s.queue[0].kind !== 'curtain' && n < 300; n++) {
    const q = s.queue[0]
    if (q.kind === 'quiz' && q.chosen === null) {
      s = reduce(s, answer(q, true))
      const times = (missed.get(q.hanzi) ?? 0) + 1
      missed.set(q.hanzi, times)
      assert.equal((s.queue[0] as QuizStep).remind, times >= 2, `${q.hanzi} missed ${times}`)
      if (times >= 2) reminded++
    } else s = reduce(s, answer(q))
  }
  assert.ok(reminded > 0)
})

test('answers: right option present once, never two that read alike, guesses from outside the lesson', () => {
  for (let seed = 1; seed < 60; seed++) {
    const lesson = chapter.lessons[seed % 6]
    for (const step of start(learnWith(), lesson, seed).queue) {
      if (step.kind !== 'guess' && step.kind !== 'quiz') continue
      assert.equal(step.options.length, step.kind === 'guess' ? 3 : 4, lesson.id + step.hanzi)
      assert.equal(step.options[step.answer].hanzi, step.hanzi)
      assert.equal(new Set(step.options.map((o) => o.hanzi)).size, step.options.length)
      if (step.kind === 'guess') assert.ok(step.options.every((o, i) => i === step.answer || !lesson.chars.includes(o.hanzi)))
      if (step.kind === 'quiz' && step.mode === 'scene-to-char') assert.ok(STILL[step.hanzi] !== undefined)
    }
  }
})

test('short meanings and near-synonyms', () => {
  assert.equal(shortMeaning('马', 'ngựa; ngay (马上 lập tức)'), 'ngựa')
  assert.equal(shortMeaning('你', 'bạn, anh, chị (ngôi thứ hai)'), 'bạn')
  assert.equal(wordMeaning('mọi người, cả nhà, tất cả'), 'mọi người, cả nhà, tất cả')
  const m = (meaning: string, fullMeaning = meaning) => ({ meaning, fullMeaning })
  assert.ok(tooClose(m('con'), m('con trai')))
  assert.ok(tooClose(m('nước'), m('đất nước')))
  assert.ok(tooClose(m('nhìn', 'nhìn, xem'), m('xem')))
  assert.ok(!tooClose(m('bố', 'bố, cha'), m('mẹ')))
})

test('words: only met characters, using this lesson, low levels first, the cap giving way', () => {
  const known = new Set(first.chars)
  assert.deepEqual(lessonWords(words, known, first.chars, 2).map((w) => w.word), ['大家', '大人', '家人', '人口'])
  assert.deepEqual(lessonWords([word('大家'), word('一口', 3)], known, first.chars, 2).map((w) => w.word), ['大家', '一口'])
  assert.deepEqual(lessonWords([word('爸爸')], known, first.chars), [])
})

test('a wrong tile is pointed out and nothing is placed; the right ones solve the word', () => {
  let s = start()
  while (s.queue[0].kind !== 'word') s = reduce(s, answer(s.queue[0]))
  const step = s.queue[0] as WordStep
  assert.ok(step.tiles.length >= 4)
  const bad = step.tiles.findIndex((t) => t !== Array.from(step.word)[0])
  const missed = reduce(s, { type: 'pick', tile: bad }).queue[0] as WordStep
  assert.deepEqual([missed.wrong, missed.misses, missed.missed, missed.slots.filter(Boolean).length], [bad, 1, true, 0])
  assert.equal(reduce(s, { type: 'next' }), s, 'not solved yet')
  while (!(s.queue[0] as WordStep).solved) s = reduce(s, answer(s.queue[0]))
  assert.equal((s.queue[0] as WordStep).slots.join(''), step.word)
})

test('a missed drill question returns three questions later, its answer moved, twice at most', () => {
  let s = start()
  while (!(s.queue[0].kind === 'quiz' && s.queue[0].phase === 'drill')) s = reduce(s, answer(s.queue[0]))
  const asked = s.queue[0] as QuizStep
  assert.equal(reduce(s, { type: 'next' }), s, 'answer first')
  s = reduce(s, answer(asked, true))
  assert.equal(reduce(s, answer(asked)), s, 'the first answer counts')
  s = reduce(s, { type: 'next' })
  const again = s.queue[3] as QuizStep
  assert.deepEqual([again.hanzi, again.mode, again.retry, again.chosen], [asked.hanzi, asked.mode, true, null])
  assert.notEqual(again.answer, asked.answer)
  assert.equal(again.options[again.answer].hanzi, asked.hanzi)

  let shown = 1
  while (s.queue[0].kind === 'quiz') {
    const q = s.queue[0] as QuizStep
    const miss = q.hanzi === asked.hanzi && q.mode === asked.mode && q.key.startsWith(asked.key)
    if (miss) shown++
    s = reduce(reduce(s, answer(q, miss)), { type: 'next' })
  }
  assert.equal(shown, 1 + MAX_RETRIES)
})

test('one card per character, made at the notebook and never twice', () => {
  let s = start()
  while (s.queue[0].kind !== 'book') s = play(s, answer(s.queue[0]))
  assert.deepEqual(Object.keys(getLearnData().cards), [], 'nothing before the notebook')
  const h = (s.queue[0] as { hanzi: string }).hanzi
  assert.equal(play(s, { type: 'grade', remembered: true }), s, 'flip first')
  const flipped = play(s, { type: 'flip' })
  const graded = play(flipped, { type: 'grade', remembered: false })
  assert.equal(play(graded, { type: 'grade', remembered: true }), graded, 'a second tap does nothing')
  const made = getLearnData().cards[h]
  assert.deepEqual([made.state, made.reps], ['new', 1])
  mock.timers.setTime(T0 + 1000)
  play(flipped, { type: 'grade', remembered: true })
  assert.deepEqual(getLearnData().cards[h], made, 'the same question answered again changes nothing')
  assert.equal(Object.values(getLearnData().newIntroduced)[0], 1)

  const { s: end } = finish(graded, play)
  assert.deepEqual((end.queue[0] as { learned: string[] }).learned.sort(), [...first.chars].sort())
  assert.equal(end.progress, 1)
  assert.equal(Object.values(getLearnData().newIntroduced)[0], 5)
  assert.equal(currentLesson(chapter, getLearnData()), second.id)
  mock.timers.setTime(T0)
})

test('a half-learned lesson teaches only what is missing', () => {
  const s = start(learnWith({ 大: card(), 家: card() }, { 人: T0 }))
  assert.deepEqual(s.chars, ['口', '一'])
  assert.equal(s.replay, false)
  assert.deepEqual(s.queue.flatMap((x) => (x.kind === 'book' ? [x.hanzi] : [])).sort(), ['一', '口'].sort())
})

test('a replay teaches all five and writes nothing', () => {
  const cards = Object.fromEntries(first.chars.map((h) => [h, card()]))
  replaceLearnData(learnWith(cards))
  const before = getLearnData()
  const s = start(before)
  assert.deepEqual([s.chars.length, s.replay], [5, true])
  const { s: end } = finish(s, play)
  assert.deepEqual((end.queue[0] as { learned: string[] }).learned, [])
  assert.equal(getLearnData(), before)
})

test('scenes to build ahead: the one on screen first', () => {
  let s = start()
  assert.equal(scenesAhead(s)[0], first.chars[0])
  s = reduce(s, { type: 'next' })
  assert.deepEqual(scenesAhead(s).slice(0, 2), first.chars.slice(0, 2))
})
