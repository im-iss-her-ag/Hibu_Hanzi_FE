import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import type { Placed } from './people.ts'
import { clueFor, hunt, planSigns, planSquids, readTally, ROUND, seekLabel, short, sideOf, squidsFound, start, twin, whoAmI, type Call, type Hunt } from './seek.ts'
import { WORDS } from './seek.words.ts'

const dice = (seed: number) => () => (seed = (seed * 48271) % 2147483647) / 2147483647
const who = (id: number, hanzi: string, means: string, x: number, cast = false): Placed =>
  ({ who: { id, hanzi, pinyin: `p${id}`, hanViet: `h${id}`, means, mood: 'idle', cast }, x, depth: 0 }) as unknown as Placed
const PEOPLE = [
  who(101, '电', 'điện', 100), who(102, '影', 'bóng', 2900), who(103, '碗', 'cái bát', 200), who(104, '杯', 'cốc, chén', 2800),
  who(105, '看', 'nhìn, xem', 300), who(106, '视', 'nhìn', 2700), who(107, '很', 'rất', 400), who(108, '床', 'giường', 2600),
  who(109, '爷', 'ông', 500), who(1, '爷爷', 'ông nội; ông', 2500, true), who(110, '饭', 'cơm', 600), who(111, '手', 'tay', 2400),
]
const none = new Set<string>()
const roundOf = (calls: readonly Call[]) => calls.reduce((n, c) => n + c.parts.length, 0)

test('a round: five squids, no twins, no cast, no repeats, both ends of the land', () => {
  for (let seed = 1; seed < 40; seed++) {
    const calls = planSquids(PEOPLE, '电影=phim', { found: 0, asked: none, roll: dice(seed) })
    assert.equal(calls.length, ROUND)
    assert.equal(new Set(calls.map((c) => c.hanzi)).size, ROUND)
    for (const c of calls) assert.ok(!['看', '视', '爷', '爷爷'].includes(c.hanzi), c.hanzi)
    const sides = calls.map((c) => c.parts[0].x < 1500)
    assert.ok(sides.slice(1).every((s, i) => s !== sides[i]), `sides ${sides}`)
    // Things before grammar words.
    assert.ok(!calls.slice(0, 3).some((c) => c.hanzi === '很'))
  }
  assert.ok(twin(PEOPLE[4].who, PEOPLE[5].who))
  assert.ok(!twin(PEOPLE[2].who, PEOPLE[3].who))
})

test('from the third round a word of two comes, both squids out, still five squids', () => {
  const calls = planSquids(PEOPLE, '电影=phim|diàn yǐng|điện ảnh;电话=điện thoại', { found: 10, asked: none, roll: dice(3) })
  const pair = calls.find((c) => c.parts.length === 2)!
  assert.equal(pair.hanzi, '电影')
  assert.equal(pair.pinyin, 'diàn yǐng')
  assert.deepEqual(pair.parts.map((p) => p.id), [101, 102])
  assert.equal(roundOf(calls), ROUND)
  assert.equal(calls.filter((c) => c.hanzi === '电' || c.hanzi === '影').length, 0)
  assert.equal(planSquids(PEOPLE, '电影=phim', { found: 9, asked: none, roll: dice(3) }).some((c) => c.parts.length === 2), false)
  assert.match(clueFor(pair, 1), /电 là điện, 影 là bóng/)
})

test('taps: wrong, part, found, next, over; clues go to two and stop', () => {
  const calls = planSquids(PEOPLE, '电影=phim', { found: 10, asked: none, roll: dice(5) })
  let h: Hunt = start([calls.find((c) => c.parts.length === 2)!, calls.find((c) => c.parts.length === 1)!])
  const send = (a: Parameters<typeof hunt>[1]) => { const [n, news] = hunt(h, a); h = n; return news }
  assert.deepEqual(send({ type: 'tapped', id: 999 }), { is: 'wrong', id: 999 })
  assert.deepEqual(send({ type: 'word', word: '井' }), { is: 'wrong', word: '井' })
  send({ type: 'hint' }); send({ type: 'hint' }); send({ type: 'hint' })
  assert.equal(h.step, 2)
  assert.equal(send({ type: 'next' }), null)
  assert.equal(h.at, 0)
  assert.equal(send({ type: 'tapped', id: 102 })!.is, 'part')
  assert.equal(send({ type: 'tapped', id: 102 }), null)
  assert.equal(send({ type: 'tapped', id: 101 })!.is, 'found')
  assert.equal(h.stamped, true)
  assert.equal(send({ type: 'tapped', id: 999 }), null)
  send({ type: 'next' })
  assert.deepEqual([h.at, h.step, h.got.length, h.stamped], [1, 0, 0, false])
  send({ type: 'tapped', id: h.calls[1].parts[0].id })
  send({ type: 'next' })
  assert.equal(h.over, true)
  assert.equal(send({ type: 'tapped', id: 101 }), null)
})

test('words of the landscape', () => {
  const signs = [{ hanzi: '井', pinyin: 'jǐng', hanViet: 'tỉnh', means: 'giếng' }, { hanzi: '门', pinyin: 'mén', hanViet: 'môn', means: 'cửa' }, { hanzi: '无', pinyin: 'wú', hanViet: 'vô', means: 'không' }]
  const calls = planSigns(signs, new Map([['井', 100], ['门', 2000]]), { found: 0, asked: new Set(['井']), roll: dice(2) })
  assert.equal(calls.length, 2)
  const i = calls.findIndex((c) => c.hanzi === '井')
  const h = { ...start(calls), at: i }
  assert.equal(hunt(h, { type: 'word', word: '井' })[1]!.is, 'found')
  assert.equal(hunt(h, { type: 'word', word: '门' })[1]!.is, 'wrong')
  assert.equal(hunt(h, { type: 'tapped', id: 101 })[1]!.is, 'wrong')
})

test('what is said and what is remembered', () => {
  assert.equal(whoAmI({ hanzi: '云', means: 'mây', mood: 'idle' }), 'Tui là 云, mây cơ.')
  assert.equal(short('tốt, hay (lời khen); khoẻ'), 'tốt, hay')
  assert.equal(seekLabel({ name: 'Chồng Bát', does: 'đang bưng bát', cast: false }), 'Con mực đang bưng bát')
  assert.deepEqual([sideOf(-0.4), sideOf(0.5), sideOf(1.4), sideOf(null)], [-1, 0, 1, 0])
  assert.deepEqual(readTally('{"3":23,"w3":4,"11":2,"x":1,"4":-1,"5":"2"}'), { 3: 23, w3: 4 })
  for (const bad of [null, '', 'null', '5', '{', '[1]']) assert.deepEqual(readTally(bad), {})
  assert.equal(squidsFound({ 3: 23, w3: 4, 8: 1 }), 24)
})

test('every listed word is made of two characters that live in its realm', () => {
  assert.equal(WORDS.length, 10)
  WORDS.forEach((list, i) => {
    const han = readFileSync(new URL(`./folk/h${i + 1}.ts`, import.meta.url), 'utf8').split('export const HAN = `')[1].split('`')[0]
    const here = new Set(han.trim().split('\n').map((l) => l.split('|')[0]))
    for (const entry of list.split(';')) {
      const [w, means] = entry.split('|')[0].split('=')
      const [a, b, more] = Array.from(w)
      assert.ok(here.has(a) && here.has(b) && !more && means, `realm ${i + 1}: ${entry}`)
    }
  })
})

test('a dot in the list makes the second syllable neutral', () => {
  const two = [who(1, '衣', 'áo', 100), who(2, '服', 'đồ', 2000)].map((p, i) => ({ ...p, who: { ...p.who, pinyin: ['yī', 'fú'][i] } }))
  const [c] = planSquids(two, '衣服=quần áo.', { found: 10, asked: none, roll: dice(1) })
  assert.deepEqual([c.pinyin, c.means], ['yī fu', 'quần áo'])
})
