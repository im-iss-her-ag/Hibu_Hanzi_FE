import { test } from 'node:test'
import assert from 'node:assert/strict'
import { knownWords, meaningIsHanViet } from './knownWords'
import { firstPart, wordPairs, shortSense } from '../learn-ui/text'
import type { Word } from '../core/types'

const w = (id: number, word: string, hanViet: string | null, meaningVi: string, hsk3Level: Word['hsk3Level'] = 1): Word => ({
  id, word, traditional: null, pinyin: '', hanViet, meaningVi, pos: null, hsk2Level: null, hsk3Level,
})

test('a meaning that IS the Hán Việt reading counts', () => {
  assert.equal(meaningIsHanViet(w(1, '学生', 'học sinh', 'học sinh, sinh viên')), true)
  assert.equal(meaningIsHanViet(w(2, '中国', 'trung quốc', 'Trung Quốc (nước)')), true)
  assert.equal(meaningIsHanViet(w(3, '大学', 'đại học', 'trường học; đại học')), true)
  // only a part of the meaning, or inside parentheses: not the meaning itself
  assert.equal(meaningIsHanViet(w(4, '学生', 'học sinh', 'người đi học (học sinh)')), false)
  assert.equal(meaningIsHanViet(w(5, '东西', 'đông tây', 'đồ vật; phía đông và phía tây')), false)
  assert.equal(meaningIsHanViet(w(6, '好', null, 'tốt')), false)
})

test('old and new tone placement are the same word', () => {
  assert.equal(meaningIsHanViet(w(1, '水果', 'thuỷ quả', 'Thủy quả')), true)
  assert.equal(meaningIsHanViet(w(2, '文化', 'văn hoá', 'văn hóa')), true)
  // not at the end of a syllable: nothing to move
  assert.equal(meaningIsHanViet(w(3, '皇', 'hoàng', 'hoàng')), true)
})

test('knownWords: contains the character, low HSK first, at most three, never the character itself', () => {
  const list = [
    w(1, '学', 'học', 'học'),
    w(2, '科学', 'khoa học', 'khoa học', 3),
    w(3, '学生', 'học sinh', 'học sinh', 1),
    w(4, '数学', 'số học', 'toán', 2),
    w(5, '大学', 'đại học', 'đại học', 1),
    w(6, '文学', 'văn học', 'văn học', 5),
  ]
  assert.deepEqual(knownWords('学', list).map((x) => x.word), ['学生', '大学', '科学'])
  assert.deepEqual(knownWords('猫', list), [])
})

test('knownWords: only words that use the reading on screen', () => {
  const list = [
    w(1, '好奇', 'hiếu kỳ', 'tò mò, hiếu kỳ'),
    w(2, '友好', 'hữu hảo', 'thân thiện, hữu hảo'),
    w(3, '好学', 'hiếu học', 'hiếu học'),
  ]
  assert.deepEqual(knownWords('好', list, 'hảo').map((x) => x.word), ['友好'])
  assert.deepEqual(knownWords('好', list, 'hiếu').map((x) => x.word), ['好奇', '好学'])
  assert.deepEqual(knownWords('好', list).length, 3)
  // tone placement is not another reading
  assert.deepEqual(knownWords('化', [w(4, '文化', 'văn hoá', 'văn hóa')], 'hóa').length, 1)
})

test('wordPairs lines syllables up with characters or gives nothing', () => {
  assert.deepEqual(wordPairs({ word: '学生', hanViet: 'học sinh' }), [{ glyph: '学', hanViet: 'học' }, { glyph: '生', hanViet: 'sinh' }])
  assert.equal(wordPairs({ word: '那儿', hanViet: 'na' }), null)
  assert.equal(wordPairs({ word: '好', hanViet: 'hảo' }), null)
  assert.equal(wordPairs({ word: '学生', hanViet: null }), null)
  assert.equal(shortSense('mỗi, mọi (每天 mỗi ngày); khác'), 'mỗi, mọi')
})

test('meanings are never cut inside brackets', () => {
  assert.equal(firstPart('từ (nơi, lúc); theo', ';,'), 'từ (nơi, lúc)')
  assert.equal(shortSense('từ (nơi chốn, thời điểm)'), 'từ')
  assert.equal(shortSense('nghỉ (lễ, hè, Tết), được nghỉ'), 'nghỉ, được nghỉ')
  assert.equal(shortSense('tỉ lệ (效率 hiệu suất; 概率 xác suất)'), 'tỉ lệ')
  // nothing outside the brackets: show them rather than nothing
  assert.equal(shortSense('(什么 cái gì; 怎么 thế nào)'), '(什么 cái gì; 怎么 thế nào)')
})
