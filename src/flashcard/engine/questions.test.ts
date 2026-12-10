import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildTest, clozeDistractors, gradeOrder, meaningsOverlap, shortMeaning } from './questions'
import { seededRng } from './pick'
import type { MatchQuestion, OrderQuestion, Question, Word, WordExample } from './types'

// 60 distinct Han chars with distinct syllables → 2-char words; none of the fixed sentence chars are used.
const CHARS = Array.from('山水火土木金石风雨云花草鸟鱼虫书笔纸桌椅门窗路桥船车灯墙床杯碗盘刀叉锅米面饭菜肉蛋糖盐油茶酒糕饼果梨桃杏枣瓜豆麦稻')
const SYL = [
  'ba', 'pa', 'ma', 'fa', 'da', 'ta', 'na', 'la', 'ga', 'ka', 'ha', 'ji', 'qi', 'xi', 'zhi', 'chi', 'shi', 'ri', 'zi', 'ci',
  'si', 'bo', 'po', 'mo', 'fo', 'de', 'te', 'ne', 'le', 'ge', 'ke', 'he', 'ju', 'qu', 'xu', 'zhu', 'chu', 'shu', 'ru', 'zu',
  'cu', 'su', 'bai', 'pai', 'mai', 'dai', 'tai', 'nai', 'lai', 'gai', 'kai', 'hai', 'zhai', 'chai', 'shai', 'zai', 'cai', 'sai', 'bei', 'pei',
]
const mkWords = (n: number, startId = 1): Word[] =>
  Array.from({ length: n }, (_, i) => {
    const a = CHARS[(2 * i) % CHARS.length]
    const b = CHARS[(2 * i + 1) % CHARS.length]
    const k = (2 * i) % SYL.length
    return {
      id: startId + i, word: a + b, traditional: null,
      pinyin: `${SYL[k]}${SYL[(k + 1) % SYL.length]}`,
      hanViet: null, meaningVi: `nghĩa ${i}, ý ${i}`, pos: i % 3 === 0 ? 'n' : 'v', hsk2Level: null, hsk3Level: 1,
    } satisfies Word
  })

const VERBS = [
  ['看', 'kàn'], ['听', 'tīng'], ['说', 'shuō'], ['读', 'dú'], ['写', 'xiě'], ['吃', 'chī'], ['喝', 'hē'], ['买', 'mǎi'], ['卖', 'mài'], ['跑', 'pǎo'],
  ['走', 'zǒu'], ['坐', 'zuò'], ['站', 'zhàn'], ['睡', 'shuì'], ['笑', 'xiào'], ['哭', 'kū'], ['唱', 'chàng'], ['跳', 'tiào'], ['爬', 'pá'], ['飞', 'fēi'],
]

/** Two real-shaped examples per word. examples[0] is orderable, examples[1] has the word twice (and a per-word verb,
 *  so no two sessions sentences can be turned into each other by swapping the word). */
const exFor = (w: Word): WordExample[] => {
  const py = w.pinyin
  const [v, vpy] = VERBS[(w.id - 1) % VERBS.length]
  return [
    { zh: `我们明天一起去${w.word}玩。`, pinyin: `Wǒmen míngtiān yìqǐ qù ${py} wán.`, vi: 'vi0' },
    { zh: `${w.word}很有意思，我${v}过${w.word}。`, pinyin: `${py} hěn yǒu yìsi, wǒ ${vpy} guo ${py}.`, vi: 'vi1' },
  ]
}
const exMap = (ws: Word[], f: (w: Word) => WordExample[] = exFor) => new Map(ws.map((w) => [w.word, f(w)]))

const pointsByWord = (qs: Question[]) => {
  const m = new Map<string, Question[]>()
  const add = (w: string, q: Question) => m.set(w, [...(m.get(w) ?? []), q])
  for (const q of qs) {
    if (q.kind === 'match') for (const w of q.words) add(w.word, q)
    else add(q.word.word, q)
  }
  return m
}
const count = (qs: Question[], kind: string) => qs.filter((q) => q.kind === kind).length
const isSentence = (q: Question) => q.kind === 'cloze' || q.kind === 'order'

function spacingOk(qs: Question[]): boolean {
  const idx = new Map<string, number[]>()
  qs.forEach((q, i) => {
    const ws = q.kind === 'match' ? q.words.map((w) => w.word) : [q.word.word]
    for (const w of ws) idx.set(w, [...(idx.get(w) ?? []), i])
  })
  for (const list of idx.values()) for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) if (Math.abs(list[a] - list[b]) < 3) return false
  return true
}

function checkInvariants(words: Word[], plan: ReturnType<typeof buildTest>) {
  assert.equal(plan.total, 2 * words.length)
  assert.equal(plan.questions.reduce((s, q) => s + q.points, 0), plan.total)
  assert.equal(new Set(plan.questions.map((q) => q.id)).size, plan.questions.length)
  const by = pointsByWord(plan.questions)
  for (const w of words) {
    const qs = by.get(w.word) ?? []
    assert.equal(qs.length, 2, `${w.word} has ${qs.length} questions`)
    assert.equal(qs.filter(isSentence).length + qs.filter((q) => !isSentence(q)).length, 2)
    const kinds = new Set(qs.map((q) => q.kind))
    assert.equal(kinds.size, 2, `${w.word} kinds ${[...kinds]}`)
  }
}

test('20 words: 40 points, 1 sentence + 1 word point each, kinds 14/6/2/5/5', () => {
  const words = mkWords(20)
  const pool = mkWords(60)
  for (let seed = 1; seed <= 60; seed++) {
    const plan = buildTest({ words, examples: exMap(words), pool, rng: seededRng(seed) })
    assert.equal(plan.total, 40)
    assert.equal(plan.offline, false)
    checkInvariants(words, plan)
    const by = pointsByWord(plan.questions)
    for (const w of words) assert.equal((by.get(w.word) ?? []).filter(isSentence).length, 1)
    assert.equal(count(plan.questions, 'cloze'), 14)
    assert.equal(count(plan.questions, 'order'), 6)
    assert.equal(count(plan.questions, 'match'), 2)
    assert.equal(count(plan.questions, 'listen'), 5)
    assert.equal(count(plan.questions, 'meaning'), 5)
    for (const q of plan.questions) if (q.kind === 'match') assert.equal(q.words.length, 5)
  }
})

test('spacing: two questions touching the same word are ≥3 apart over many seeds (20 and 19 words)', () => {
  for (const n of [20, 19]) {
    const words = mkWords(n)
    for (let seed = 1; seed <= 200; seed++) {
      const plan = buildTest({ words, examples: exMap(words), pool: words, rng: seededRng(seed * 7 + n) })
      assert.ok(spacingOk(plan.questions), `n=${n} seed=${seed}`)
    }
  }
})

test('19 words scale: still 38 points, 2 points per word', () => {
  const words = mkWords(19)
  const plan = buildTest({ words, examples: exMap(words), pool: words, rng: seededRng(4) })
  checkInvariants(words, plan)
  assert.equal(plan.total, 38)
  assert.equal(count(plan.questions, 'match'), 2)
})

test('cloze blanks EVERY occurrence and keeps the sentence intact', () => {
  const words = mkWords(20)
  const plan = buildTest({ words, examples: exMap(words), pool: words, rng: seededRng(9) })
  const clozes = plan.questions.filter((q) => q.kind === 'cloze')
  assert.ok(clozes.length > 0)
  for (const q of clozes) {
    if (q.kind !== 'cloze') continue
    assert.equal(q.segments.length, 3) // the word occurs twice in examples[1]
    assert.equal(q.segments.join(q.answer), q.sentence.zh)
    assert.ok(q.segments.every((s) => !s.includes(q.answer)))
    assert.equal(q.sentence.vi, 'vi1')
    assert.equal(q.options.length, 4)
    assert.equal(new Set(q.options).size, 4)
    assert.equal(q.options.filter((o) => o === q.answer).length, 1)
  }
})

test('cloze distractors never occur in the sentence', () => {
  const words = mkWords(20)
  // every example sentence mentions the NEXT word too, so its neighbour must never be offered
  const ex = new Map(
    words.map((w, i) => [
      w.word,
      [
        { zh: `我们明天一起去${w.word}玩。`, pinyin: `Wǒmen míngtiān yìqǐ qù ${w.pinyin} wán.`, vi: 'a' },
        { zh: `${w.word}和${words[(i + 1) % 20].word}很好。`, pinyin: `${w.pinyin} hé ${words[(i + 1) % 20].pinyin} hěn hǎo.`, vi: 'b' },
      ],
    ]),
  )
  for (let seed = 1; seed <= 40; seed++) {
    const plan = buildTest({ words, examples: ex, pool: words, rng: seededRng(seed) })
    for (const q of plan.questions) {
      if (q.kind !== 'cloze') continue
      for (const o of q.options) if (o !== q.answer) assert.ok(!q.sentence.zh.includes(o), `${o} in ${q.sentence.zh}`)
    }
  }
})

test('clozeDistractors: filtering rules', () => {
  const [ans, ...others] = mkWords(12)
  const sentence: WordExample = { zh: `他想${ans.word}。`, pinyin: '', vi: '' }
  const inSentence = others[0] // appears in the sentence
  const sentenceWithOther: WordExample = { zh: `他想${ans.word}和${inSentence.word}。`, pinyin: '', vi: '' }
  const d = clozeDistractors(ans, sentenceWithOther, others, [], seededRng(1))
  assert.equal(d.length, 3)
  assert.ok(!d.includes(inSentence.word) && !d.includes(ans.word))

  // filling a candidate into the blank would reproduce another session example → excluded
  const clash = others[1]
  const examples = [sentence.zh, `他想${clash.word}。`]
  for (let seed = 1; seed <= 30; seed++) {
    const r = clozeDistractors(ans, sentence, others, examples, seededRng(seed))
    assert.equal(r.length, 3)
    assert.ok(!r.includes(clash.word))
    assert.equal(new Set(r).size, 3)
  }
})

test('clozeDistractors: prefers different pos and no shared chars', () => {
  const ans: Word = { ...mkWords(1)[0], word: '学习', pos: 'v' }
  const mk = (word: string, pos: string): Word => ({ ...ans, id: 99, word, pos, meaningVi: `nghĩa của ${word}` })
  const cands = [mk('学校', 'n'), mk('习惯', 'v'), mk('朋友', 'n'), mk('老师', 'n'), mk('喝水', 'v'), mk('电脑', 'n')]
  for (let seed = 1; seed <= 20; seed++) {
    const r = clozeDistractors(ans, { zh: '他在学习。', pinyin: '', vi: '' }, cands, [], seededRng(seed))
    assert.equal(r.length, 3)
    for (const w of r) assert.ok(['朋友', '老师', '电脑'].includes(w), w) // n-pos and no 学/习
  }
})

test('order questions: tiles shuffled, never the correct order, gradeOrder by joined text', () => {
  const words = mkWords(20)
  for (let seed = 1; seed <= 30; seed++) {
    const plan = buildTest({ words, examples: exMap(words), pool: words, rng: seededRng(seed) })
    for (const q of plan.questions) {
      if (q.kind !== 'order') continue
      assert.ok(q.tiles.length >= 3 && q.tiles.length <= 5)
      assert.notEqual(q.tiles.map((t) => t.text).join(''), q.answer)
      assert.equal(new Set(q.tiles.map((t) => t.id)).size, q.tiles.length)
      const sorted = [...q.tiles].sort((a, b) => q.answer.indexOf(a.text) - q.answer.indexOf(b.text))
      assert.equal(gradeOrder(q, sorted), true)
      assert.equal(gradeOrder(q, q.tiles), false)
      assert.equal(q.answer, q.sentence.zh.replace(/。$/, ''))
      assert.equal(q.sentence.vi, 'vi0')
    }
  }
})

test('gradeOrder accepts identical tiles swapped', () => {
  const q: OrderQuestion = {
    id: 'o', kind: 'order', points: 1, word: mkWords(1)[0], sentence: { zh: '', pinyin: '', vi: '' }, answer: '好好学习',
    tiles: [{ id: 'a', text: '好' }, { id: 'b', text: '好' }, { id: 'c', text: '学习' }],
  }
  assert.equal(gradeOrder(q, [q.tiles[1], q.tiles[0], q.tiles[2]]), true)
  assert.equal(gradeOrder(q, [q.tiles[2], q.tiles[0], q.tiles[1]]), false)
})

test('all-identical tiles cannot be ordered → that word becomes cloze', () => {
  const words = mkWords(20)
  const w0 = words[0]
  const ex = exMap(words, (w) =>
    w === w0
      ? [{ zh: '好好好。', pinyin: 'Hǎo hǎo hǎo.', vi: 'x' }, { zh: `${w.word}很好，${w.word}真好。`, pinyin: `${w.pinyin} hěn hǎo, ${w.pinyin} zhēn hǎo.`, vi: 'y' }]
      : exFor(w),
  )
  for (let seed = 1; seed <= 20; seed++) {
    const plan = buildTest({ words, examples: ex, pool: words, rng: seededRng(seed) })
    checkInvariants(words, plan)
    const q = (pointsByWord(plan.questions).get(w0.word) ?? []).find(isSentence)
    assert.equal(q?.kind, 'cloze')
  }
})

test('unalignable pinyin → cloze instead of order', () => {
  const words = mkWords(20)
  const ex = exMap(words, (w) => [{ zh: `我们去${w.word}玩。`, pinyin: 'broken', vi: 'a' }, { zh: `${w.word}很好。`, pinyin: 'x', vi: 'b' }])
  const plan = buildTest({ words, examples: ex, pool: words, rng: seededRng(2) })
  checkInvariants(words, plan)
  assert.equal(count(plan.questions, 'order'), 0)
  assert.equal(count(plan.questions, 'cloze'), 20)
})

test('single example: cloze falls back to examples[0]', () => {
  const words = mkWords(20)
  const ex = exMap(words, (w) => [exFor(w)[1]])
  const plan = buildTest({ words, examples: ex, pool: words, rng: seededRng(2) })
  checkInvariants(words, plan)
  for (const q of plan.questions) if (q.kind === 'cloze') assert.equal(q.sentence.vi, 'vi1')
})

test('match: shuffled columns are permutations, meanings aligned with words', () => {
  const words = mkWords(20)
  const plan = buildTest({ words, examples: exMap(words), pool: words, rng: seededRng(5) })
  const matches = plan.questions.filter((q): q is MatchQuestion => q.kind === 'match')
  assert.equal(matches.length, 2)
  for (const m of matches) {
    const idx = m.words.map((_, i) => i)
    for (const col of [m.hanziOrder, m.pinyinOrder, m.meaningOrder]) assert.deepEqual([...col].sort(), idx)
    assert.equal(m.points, m.words.length)
    m.words.forEach((w, i) => assert.equal(m.meanings[i], shortMeaning(w)))
  }
  assert.equal(new Set(matches.flatMap((m) => m.words.map((w) => w.word))).size, 10)
})

test('listen/meaning options: 4 distinct words incl. the answer; look-alikes avoided', () => {
  const words = mkWords(20)
  // give some words the same pinyin / meaning as word 0
  words[1] = { ...words[1], pinyin: words[0].pinyin }
  words[2] = { ...words[2], meaningVi: words[0].meaningVi }
  for (let seed = 1; seed <= 40; seed++) {
    const plan = buildTest({ words, examples: exMap(words), pool: words, rng: seededRng(seed) })
    for (const q of plan.questions) {
      if (q.kind !== 'listen' && q.kind !== 'meaning') continue
      assert.equal(q.options.length, 4)
      assert.equal(new Set(q.options.map((o) => o.word)).size, 4)
      assert.ok(q.options.some((o) => o.word === q.word.word))
      if (q.kind === 'listen') for (const o of q.options) if (o.word !== q.word.word) assert.notEqual(o.pinyin, q.word.pinyin)
      if (q.kind === 'meaning') for (const o of q.options) if (o.word !== q.word.word) assert.notEqual(o.meaningVi, q.word.meaningVi)
    }
  }
})

test('offline: examples null → every word gets 2 different word-type questions', () => {
  const words = mkWords(20)
  for (let seed = 1; seed <= 40; seed++) {
    const plan = buildTest({ words, examples: null, pool: words, rng: seededRng(seed) })
    assert.equal(plan.offline, true)
    checkInvariants(words, plan)
    assert.ok(plan.questions.every((q) => !isSentence(q)))
    assert.ok(spacingOk(plan.questions), `seed ${seed}`)
  }
})

test('words missing from the examples map behave like offline words', () => {
  const words = mkWords(20)
  const ex = exMap(words.slice(0, 15))
  const plan = buildTest({ words, examples: ex, pool: words, rng: seededRng(11) })
  checkInvariants(words, plan)
  assert.equal(plan.total, 40)
  const by = pointsByWord(plan.questions)
  for (const w of words.slice(15)) assert.ok((by.get(w.word) ?? []).every((q) => !isSentence(q)))
})

test('tiny sets (1, 3, 7 words) do not throw and keep 2 points per word', () => {
  const pool = mkWords(60)
  for (const n of [1, 2, 3, 4, 7, 12]) {
    const words = mkWords(n, 500)
    for (const examples of [exMap(words), null]) {
      for (let seed = 1; seed <= 15; seed++) {
        const plan = buildTest({ words, examples, pool, rng: seededRng(seed) })
        checkInvariants(words, plan)
        for (const q of plan.questions) {
          if (q.kind === 'cloze') assert.equal(q.options.length, 4)
          if (q.kind === 'listen' || q.kind === 'meaning') assert.equal(q.options.length, 4)
          if (q.kind === 'match') assert.ok(q.words.length >= 3)
        }
      }
    }
  }
})

test('tiny session with a tiny pool still builds (fewer options at worst)', () => {
  const words = mkWords(2)
  const plan = buildTest({ words, examples: exMap(words), pool: words, rng: seededRng(1) })
  assert.equal(plan.total, 4)
  for (const q of plan.questions) if (q.kind === 'listen') assert.equal(q.options.length, 2)
  assert.deepEqual(buildTest({ words: [], examples: null, pool: [], rng: seededRng(1) }).questions, [])
})

test('shortMeaning: first sense group, trimmed to its first comma part when long', () => {
  const w = (meaningVi: string, pos: string): Word => ({ ...mkWords(1)[0], meaningVi, pos })
  assert.equal(shortMeaning(w('yêu', 'v')), 'yêu')
  assert.equal(shortMeaning(w('học, học tập; cái học', 'v|n')), 'học, học tập')
  assert.equal(shortMeaning(w('một bên, một phía, một mặt nào đó; vừa… vừa…', 'n|conj')), 'một bên')
  assert.equal(shortMeaning(w('a; b', 'v')), 'a')
})

test('same-meaning words (爸 / 爸爸) never share a meaning/cloze/match question', () => {
  const words = mkWords(20)
  words[3] = { ...words[3], meaningVi: 'bố, ba' }
  words[4] = { ...words[4], meaningVi: 'ba, cha' } // shares "ba"
  words[5] = { ...words[5], meaningVi: 'bố, ba' } // same short meaning
  const pool = [...words, ...mkWords(40, 100)]
  const overlap = (a: Word, b: Word) => a.word !== b.word && a.meaningVi.split(/[;,]/).some((x) => b.meaningVi.split(/[;,]/).map((y) => y.trim()).includes(x.trim()))
  assert.ok(overlap(words[3], words[4]))
  for (let seed = 1; seed <= 150; seed++) {
    const plan = buildTest({ words, examples: exMap(words), pool, rng: seededRng(seed) })
    checkInvariants(words, plan)
    for (const q of plan.questions) {
      if (q.kind === 'meaning') for (const o of q.options) assert.ok(o.word === q.word.word || !overlap(o, q.word), `${q.word.word} vs ${o.word}`)
      if (q.kind === 'cloze') {
        const ans = words.find((w) => w.word === q.answer)!
        for (const o of q.options) assert.ok(o === q.answer || !overlap(words.concat(pool).find((w) => w.word === o)!, ans))
      }
      if (q.kind === 'match') for (const a of q.words) for (const b of q.words) assert.ok(a === b || !overlap(a, b), `${a.word}/${b.word}`)
    }
  }
})

test('meaningsOverlap: shared sense or equal short meaning', () => {
  const w = (m: string): Word => ({ ...mkWords(1)[0], meaningVi: m, pos: null })
  assert.equal(meaningsOverlap(w('bố, ba'), w('ba, cha')), true)
  assert.equal(meaningsOverlap(w('Bố; mẹ'), w('bố')), true)
  assert.equal(meaningsOverlap(w('bố'), w('mẹ')), false)
})

test('kind interleaving: spacing ≥3 and no run of 3 equal kinds, over many seeds', () => {
  let worstWindow = 0
  for (const n of [19, 20]) {
    const words = mkWords(n)
    for (let seed = 1; seed <= 250; seed++) {
      const plan = buildTest({ words, examples: exMap(words), pool: words, rng: seededRng(seed * 13 + n) })
      assert.ok(spacingOk(plan.questions), `spacing n=${n} seed=${seed}`)
      const ks = plan.questions.map((q) => q.kind)
      for (let i = 2; i < ks.length; i++) assert.ok(!(ks[i] === ks[i - 1] && ks[i] === ks[i - 2]), `run n=${n} seed=${seed} at ${i}: ${ks.join(',')}`)
      for (let i = 0; i + 10 <= ks.length; i++) {
        const c = new Map<string, number>()
        for (const k of ks.slice(i, i + 10)) c.set(k, (c.get(k) ?? 0) + 1)
        worstWindow = Math.max(worstWindow, ...c.values())
      }
    }
  }
  assert.ok(worstWindow <= 5, `max same-kind in a window of 10 = ${worstWindow}`)
  console.log('max same-kind count in any window of 10:', worstWindow)
})
