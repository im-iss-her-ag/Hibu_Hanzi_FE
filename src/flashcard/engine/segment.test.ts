import { test } from 'node:test'
import assert from 'node:assert/strict'
import { alignWords, countSyllables, orderTiles, stripTrailingPunct } from './segment'

test('countSyllables', () => {
  assert.equal(countSyllables('wǒ'), 1)
  assert.equal(countSyllables('xuésheng'), 2)
  assert.equal(countSyllables('Zhōngguó'), 2)
  assert.equal(countSyllables("Xī'ān"), 2)
  assert.equal(countSyllables("nǚ'ér"), 2)
  assert.equal(countSyllables('xiānsheng'), 2)
  assert.equal(countSyllables('Běijīng.'), 2)
  assert.equal(countSyllables('bǎozhèng'), 2)
  assert.equal(countSyllables('lǜsè'), 2)
  assert.equal(countSyllables('yìdiǎnr'), 2) // erhua r not counted
  assert.equal(countSyllables('Zhèr'), 1)
  assert.equal(countSyllables('???'), 0)
})

test('alignWords: plain sentence', () => {
  assert.deepEqual(alignWords('我保证以后不再迟到了。', 'Wǒ bǎozhèng yǐhòu bú zài chídào le.'), [
    '我', '保证', '以后', '不', '再', '迟到', '了。',
  ])
})

test('alignWords: erhua, with and without 儿 in zh', () => {
  assert.deepEqual(alignWords('这儿很安静。', 'Zhèr hěn ānjìng.'), ['这儿', '很', '安静。'])
  assert.deepEqual(alignWords('我想吃一点儿。', 'Wǒ xiǎng chī yìdiǎnr.'), ['我', '想', '吃', '一点儿。'])
  assert.deepEqual(alignWords('那个老头儿很高。', 'Nàge lǎotóur hěn gāo.'), ['那个', '老头儿', '很', '高。'])
})

test('alignWords: apostrophes, hyphens, rare finals', () => {
  assert.deepEqual(alignWords('她的女儿住在西安。', "Tā de nǚ'ér zhù zài Xī'ān."), ['她', '的', '女儿', '住', '在', '西安。'])
  assert.deepEqual(alignWords('我是第一次来。', 'Wǒ shì dì-yī cì lái.'), ['我', '是', '第一', '次', '来。'])
})

test('alignWords: punctuation attaches to the previous word, quotes to the next', () => {
  const r = alignWords('他说：“我不去，谢谢！”', 'Tā shuō: “wǒ bú qù, xièxie!”')
  assert.ok(r)
  assert.equal(r!.join(''), '他说：“我不去，谢谢！”')
  assert.equal(r![1], '说：')
  assert.equal(r![2], '“我')
  assert.ok(r!.includes('去，'))
  assert.deepEqual(alignWords('你好，世界！', 'Nǐ hǎo, shìjiè!'), ['你', '好，', '世界！'])
})

test('alignWords: latin/digit runs', () => {
  assert.deepEqual(alignWords('我喜欢KTV。', 'Wǒ xǐhuan KTV.'), ['我', '喜欢', 'KTV。'])
})

test('alignWords: mismatches give null', () => {
  assert.equal(alignWords('我爱你。', 'Wǒ ài.'), null)
  assert.equal(alignWords('我爱。', 'Wǒ ài nǐ.'), null)
  assert.equal(alignWords('我爱你。', 'Wǒ àinǐ nǐ.'), null)
  assert.equal(alignWords('我爱你。', ''), null)
  assert.equal(alignWords('我爱你。', 'Wǒ xyz nǐ.'), null)
})

test('stripTrailingPunct', () => {
  assert.equal(stripTrailingPunct('你好吗？'), '你好吗')
  assert.equal(stripTrailingPunct('真的……'), '真的')
  assert.equal(stripTrailingPunct('好，'), '好，')
  assert.equal(stripTrailingPunct('Hi!'), 'Hi')
})

test('orderTiles: 3–5 tiles that join back to the sentence minus the end mark', () => {
  const zh = '我保证以后不再迟到了。'
  const tiles = orderTiles(zh, 'Wǒ bǎozhèng yǐhòu bú zài chídào le.', '迟到')
  assert.ok(tiles)
  assert.ok(tiles!.length >= 3 && tiles!.length <= 5)
  assert.equal(tiles!.join(''), '我保证以后不再迟到了')
  assert.ok(tiles!.some((t) => t.includes('迟到')))
})

test('orderTiles: never splits the target, even across pinyin tokens; commas stay glued', () => {
  const zh = '昨天我在学校，老师说我不再迟到了。'
  const py = 'Zuótiān wǒ zài xuéxiào, lǎoshī shuō wǒ bú zài chídào le.'
  for (const target of ['学校', '不再', '老师', '昨天']) {
    const tiles = orderTiles(zh, py, target)
    assert.ok(tiles, target)
    assert.ok(tiles!.some((t) => t.includes(target)), `${target} split in ${tiles!.join('|')}`)
    assert.equal(tiles!.join(''), zh.slice(0, -1))
    for (const t of tiles!) assert.ok(!t.startsWith('，'))
  }
})

test('orderTiles: balanced, about 4 tiles for a mid-length sentence', () => {
  const tiles = orderTiles('我们明天一起去公园玩。', 'Wǒmen míngtiān yìqǐ qù gōngyuán wán.', '公园')
  assert.ok(tiles)
  assert.equal(tiles!.length, 4)
})

test('orderTiles: null when alignment fails or fewer than 3 tiles are possible', () => {
  assert.equal(orderTiles('我爱你。', 'Wǒ ài.', '爱'), null)
  assert.equal(orderTiles('你好。', 'Nǐ hǎo.', '你'), null) // 2 words
  // target fuses 我+喜欢+学习 into one atom → only 2 left
  assert.equal(orderTiles('我喜欢学习汉语。', 'Wǒ xǐhuan xuéxí Hànyǔ.', '我喜欢学习'), null)
  assert.equal(orderTiles('我喜欢学习汉语。', 'Wǒ xǐhuan xuéxí Hànyǔ.', '喜欢学习')?.length, 3)
})

test('orderTiles: particles stay with the previous word, adverbs with the next', () => {
  const t = orderTiles('香蕉放久了会变黑。', 'Xiāngjiāo fàng jiǔ le huì biàn hēi.', '香蕉')!
  assert.ok(t && t.length >= 3 && t.length <= 5)
  assert.equal(t.join(''), '香蕉放久了会变黑')
  for (const tile of t) assert.ok(!tile.startsWith('了'), tile)
  const u = orderTiles('这次的试题不太难。', 'Zhè cì de shìtí bú tài nán.', '试题')!
  for (const tile of u) assert.ok(!/^[的]/.test(tile) && !/[不太]$/.test(tile), tile)
})

test('orderTiles: number + measure word stay together and do not glue to the noun; pivots do not glue back', () => {
  const t = orderTiles('我们班有二十个学生。', 'Wǒmen bān yǒu èrshí gè xuésheng.', '学生')!
  assert.deepEqual(t, ['我们班', '有', '二十个', '学生'])
  const u = orderTiles('这件衣服三百块人民币。', 'Zhè jiàn yīfu sān bǎi kuài rénmínbì.', '衣服')!
  assert.ok(u.some((x) => x.includes('三百块')) && u.some((x) => x.includes('这件')), u.join('|'))
  assert.equal(u.join(''), '这件衣服三百块人民币')
  const v = orderTiles('她有三个孩子和一只猫。', 'Tā yǒu sān gè háizi hé yì zhī māo.', '孩子')!
  assert.equal(v.join(''), '她有三个孩子和一只猫')
  assert.ok(v.some((x) => x.endsWith('三个') || x.includes('三个')), v.join('|'))
  assert.ok(!v.some((x) => /^个/.test(x) || /三$/.test(x) || /一$/.test(x)), v.join('|'))
  const w = orderTiles('他在学校。', 'Tā zài xuéxiào.', '学校')!
  assert.deepEqual(w, ['他', '在', '学校'])
})

test('orderTiles: always 3–5 tiles, comma ends a tile', () => {
  const t = orderTiles('我想去，但是没有时间。', 'Wǒ xiǎng qù, dànshì méiyǒu shíjiān.', '时间')!
  assert.ok(t.length >= 3 && t.length <= 5)
  assert.ok(t.some((x) => x.endsWith('，')))
  assert.ok(t.every((x) => !x.slice(0, -1).includes('，')), t.join('|'))
})

test('orderTiles: localizers glue to the previous word; 得了 and 放在 stay together', () => {
  const a = orderTiles('他在比赛中得了一块银牌。', 'Tā zài bǐsài zhōng dé le yí kuài yínpái.', '银牌')!
  assert.equal(a.join(''), '他在比赛中得了一块银牌')
  assert.ok(a.every((x) => !/^[上下中里外前后边旁]/.test(x)), a.join('|'))
  assert.ok(a.some((x) => x.includes('比赛中')), a.join('|'))
  assert.ok(a.some((x) => x.includes('得了')), a.join('|'))
  const b = orderTiles('他脱下上衣放在椅子上。', 'Tā tuōxià shàngyī fàng zài yǐzi shàng.', '椅子')!
  assert.equal(b.join(''), '他脱下上衣放在椅子上')
  assert.ok(b.some((x) => x.includes('放在')), b.join('|'))
  assert.ok(b.some((x) => x.endsWith('椅子上')), b.join('|'))
})
