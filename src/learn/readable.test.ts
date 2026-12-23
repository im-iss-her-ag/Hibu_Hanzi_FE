import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countReadable, newlyReadable, nextUnlock, readableWords, studiedChars, studiedSince } from './readable'
import type { SrsCard } from './srs'
import type { Word } from '../core/types'

const w = (id: number, word: string, hanViet: string, meaningVi: string, hsk3Level: Word['hsk3Level'] = 1): Word => ({
  id, word, traditional: null, pinyin: '', hanViet, meaningVi, pos: null, hsk2Level: null, hsk3Level,
})
const card = (reps: number, added = 1): SrsCard => ({ state: reps ? 'review' : 'new', due: 0, interval: 0, step: -1, reps, lapses: 0, lastReview: null, added })

const WORDS = [
  w(1, '大学生', 'đại học sinh', 'sinh viên đại học'),
  w(2, '学生', 'học sinh', 'học sinh'),
  w(3, '大人', 'đại nhân', 'người lớn'),
  w(4, '人口', 'nhân khẩu', 'nhân khẩu, dân số', 3),
  w(5, '大大', 'đại đại', 'rất nhiều', 1),
  w(6, '人', 'nhân', 'người'),
  w(7, '学校', 'học hiệu', 'trường học'),
]

test('studied: cards seen at least once plus known characters, never word cards', () => {
  const learn = { cards: { 人: card(1, 5), 大: card(0), 学生: card(3), 生: card(2, 9) }, known: { 学: 3, 生: 4, 中国: 1 } }
  assert.deepEqual([...studiedChars(learn)].sort(), ['人', '学', '生'].sort())
  assert.equal(studiedSince(learn).get('生'), 4)
  assert.equal(studiedSince(learn).get('人'), 5)
})

test('readableWords: two or more characters, all studied; level, doubled last, then Hán Việt meaning, then length', () => {
  const chars = new Set(['人', '大', '学', '生', '口'])
  assert.deepEqual(readableWords(chars, WORDS).map((x) => x.word), ['学生', '大人', '大学生', '大大', '人口'])
  assert.deepEqual(readableWords(new Set(['人']), WORDS), [])
  assert.equal(countReadable(chars, WORDS), 5)
})

test('newlyReadable: only words that needed one of the added characters', () => {
  assert.deepEqual(newlyReadable(new Set(['人', '大']), ['学', '生'], WORDS).map((x) => x.word), ['学生', '大学生'])
  // 大人 was readable before; re-studying 人 adds nothing
  assert.deepEqual(newlyReadable(new Set(['人', '大']), ['人'], WORDS), [])
  assert.deepEqual(newlyReadable(new Set(), [], WORDS), [])
})

test('nextUnlock: one character short, earliest candidate first', () => {
  const chars = new Set(['学', '大'])
  assert.deepEqual(nextUnlock(chars, ['口', '生', '人'], WORDS), { hanzi: '生', word: WORDS[1] })
  assert.equal(nextUnlock(chars, ['人', '生'], WORDS)?.word.word, '大人')
  // 口 completes nothing (人口 lacks two)
  assert.equal(nextUnlock(chars, ['口'], WORDS), null)
  // a word made only of the missing character is not built on anything known
  assert.equal(nextUnlock(new Set(['学']), ['大'], [WORDS[4]]), null)
})
