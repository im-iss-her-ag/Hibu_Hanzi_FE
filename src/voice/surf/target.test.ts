import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildTarget, retone, splitPinyin } from './target'

const said = (h: string, p: string) => buildTarget(h, p).map((s) => s.spoken).join(' ')
const tones = (h: string, p: string) => buildTarget(h, p).map((s) => s.tone)

test('third tone sandhi, written spaced or joined', () => {
  for (const p of ['nǐ hǎo', 'nǐhǎo', 'Nǐhǎo']) {
    const t = buildTarget('你好', p)
    assert.deepEqual(t.map((s) => s.tone), [2, 3])
    assert.deepEqual(t.map((s) => s.hanzi), ['你', '好'])
  }
  assert.equal(said('你好', 'nǐ hǎo'), 'ní hǎo')
  assert.equal(buildTarget('你好', 'nǐ hǎo')[0].written, 'nǐ')
})

test('不 and 一', () => {
  assert.equal(said('不是', 'bùshì'), 'bú shì')
  assert.equal(said('一起', 'yīqǐ'), 'yì qǐ')
  assert.equal(said('一个', 'yī ge'), 'yí ge')
  assert.equal(said('星期一', 'xīngqīyī'), 'xīng qī yī')
})

test('neutral tone and third tone before it', () => {
  assert.deepEqual(tones('妈妈', 'māma'), [1, 5])
  assert.deepEqual(tones('姐姐', 'jiějie'), [3, 5])
  assert.deepEqual(tones('哪里', 'nǎli'), [2, 5])
  assert.equal(buildTarget('哪里', 'nǎli')[0].alt, 3)
})

test('bare syllable, erhua, punctuation, four syllables and more', () => {
  assert.deepEqual(buildTarget('', 'mǎ'), [{ hanzi: '', written: 'mǎ', spoken: 'mǎ', tone: 3, alt: null }])
  const er = buildTarget('哪儿', 'nǎr')
  assert.equal(er.length, 1)
  assert.equal(er[0].hanzi, '哪儿')
  assert.equal(buildTarget('好，好！', 'hǎo, hǎo!').length, 2)
  assert.equal(said('一模一样', 'yīmúyīyàng'), 'yì mú yí yàng')
  assert.equal(buildTarget('对不起没关系', 'duìbuqǐ méi guānxi').length, 6)
})

test('pinyin splitting', () => {
  assert.deepEqual(splitPinyin("Xī'ān", 2), ['Xī', 'ān'])
  assert.deepEqual(splitPinyin('xiān', 1), ['xiān'])
  assert.deepEqual(splitPinyin('fāngàn', 2), ['fān', 'gàn'])
  assert.deepEqual(splitPinyin('nǚ\'ér', 2), ['nǚ', 'ér'])
  assert.deepEqual(splitPinyin('péngyou', 2), ['péng', 'you'])
  assert.equal(retone('hǎo', 2), 'háo')
  assert.equal(retone('lǜ', 5), 'lü')
})
