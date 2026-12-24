import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { RevlogEntry, SrsCard } from '../../learn/srs'
import { NO_DEEDS, type Deeds } from './deeds'
import { ROSTER } from './roster'
import { ACTS } from './book/acts'
import { charsOf, GATE_AT, hasExtra, isLearned, learnedSince, lessonsOf, PEOPLE, unlocks, type Candidate, type Life, type Unlock } from './unlock'

const DAY = 86_400_000
const NOW = 1_000 * DAY
const card = (reps: number, added = 1, more: Partial<SrsCard> = {}): SrsCard => ({ state: 'review', step: 0, interval: 1, due: 0, reps, lapses: 0, lastReview: null, added, ...more })
const data = (cards: Record<string, SrsCard> = {}, known: Record<string, number> = {}, revlog: RevlogEntry[] = []) => ({ cards, known, revlog })
const life = (more: Partial<Life> = {}): Life => ({ learn: data(), cast: { met: {} }, deeds: NO_DEEDS, passed: false, goals: 0, words: 0, studied: 0, tet: false, now: NOW, ...more })
const who = (id: number): Candidate => PEOPLE.find((p) => p.id === id)!
const know = (...ids: number[]) => Object.fromEntries(ids.flatMap((id) => charsOf(ROSTER[id - 1].hanzi)).map((h) => [h, NOW]))
const EXTRAS = PEOPLE.map((p) => p.id).filter(hasExtra)
const meet = (...ids: number[]) => ({ met: Object.fromEntries(ids.map((id) => [id, 1])) })
const range = (from: number, n: number) => Array.from({ length: n }, (_, i) => from + i)
const one = (id: number, l: Partial<Life>): Unlock => unlocks(life(l), [who(id)])[0]

test('a word is learnt one distinct character at a time', () => {
  assert.deepEqual(charsOf('奶奶'), ['奶'])
  assert.deepEqual(charsOf('老板'), ['老', '板'])
})

test('learnt means reviewed once or marked known', () => {
  assert.equal(isLearned('影', data({ 影: card(0) })), false)
  assert.equal(isLearned('影', data({ 影: card(1) })), true)
  assert.equal(isLearned('影', data({}, { 影: 5 })), true)
  assert.equal(isLearned('constructor', data()), false)
})

test('Thanh: met, ready, or locked with what is missing', () => {
  const got = unlocks(life({ learn: data({ 奶: card(2), 老: card(1) }), cast: { met: { 32: 1 } } }), [who(2), who(24), who(32)])
  assert.deepEqual(got.map((u) => u.state), ['ready', 'locked', 'met'])
  assert.deepEqual(got[1].state === 'locked' && [got[1].missing, got[1].need], [['板'], undefined])
})

test('once met, forgetting the lessons takes nobody away', () => {
  assert.equal(one(2, { cast: { met: { 2: 1 } } }).state, 'met')
  assert.equal(one(68, { cast: { met: { 68: 1 } } }).state, 'met')
})

test('Đạm: learnt is not enough, it has to last a week', () => {
  const at = (days: number, log: RevlogEntry[] = [], more: Partial<SrsCard> = {}) => one(5, { learn: data({ 弟: card(1, NOW - days * DAY, more) }, {}, log) })
  const fresh = at(3)
  assert.deepEqual(fresh.state === 'locked' && [fresh.missing, fresh.need], [[], { text: 'Còn nhớ 弟 sau 7 ngày', have: 3, of: 7 }])
  // Old, but not remembered since.
  assert.equal(at(30).state, 'locked')
  assert.equal(at(30, [{ h: '弟', t: NOW - 25 * DAY, g: 2, i: 3 }]).state, 'locked')
  assert.equal(at(30, [{ h: '弟', t: NOW - 1 * DAY, g: 1, i: 1 }]).state, 'locked')
  assert.equal(at(30, [{ h: '弟', t: NOW - 20 * DAY, g: 2, i: 7 }]).state, 'ready')
  assert.equal(at(30, [], { interval: 14 }).state, 'ready')
  assert.equal(one(5, { learn: data({}, { 弟: NOW }) }).state, 'ready')
  const none = one(5, {})
  assert.deepEqual(none.state === 'locked' && [none.missing, none.need?.have], [['弟'], 0])
})

test('Trọng: every one of them asks for one more thing, and only they do', () => {
  assert.deepEqual(EXTRAS, PEOPLE.filter((p) => p.tier === 'trong').map((p) => p.id))
})

test('Trọng: each condition opens its own person, and not a step earlier', () => {
  const list = (n: number) => Array.from({ length: n }, (_, i) => String.fromCharCode(0x4e00 + i))
  const forgot = (lapses: number, last: 1 | 2) => ({ learn: data({ 好: card(9, 1, { lapses }) }, know(7, 68), [{ h: '好', t: 1, g: 1, i: 1 }, { h: '好', t: 2, g: last, i: 1 }]) })
  const deeds = (d: Partial<Deeds>) => ({ deeds: { ...NO_DEEDS, ...d } })
  const log = (n: number): RevlogEntry[] => list(n).flatMap((h) => [{ h, t: 1, g: 1 as const, i: 0 }, { h, t: 2, g: 2 as const, i: 1 }])
  const cases: Record<number, [no: Partial<Life>, yes: Partial<Life>]> = {
    7: [forgot(2, 2), forgot(3, 2)],
    8: [deeds({ write: list(9) }), deeds({ write: list(10) })],
    17: [{ words: 19 }, { words: 20 }],
    18: [deeds({ homo: list(9) }), deeds({ homo: list(10) })],
    27: [deeds({ clear: list(4) }), deeds({ clear: list(5) })],
    28: [deeds({ early: list(2) }), deeds({ early: list(3) })],
    37: [deeds({ write: list(30) }), deeds({ write: [...list(19), '符'] })],
    38: [{}, { passed: true }],
    47: [{ learn: data({}, know(47), log(9)) }, { learn: data({}, know(47), log(10)) }],
    48: [deeds({ run: 14 }), deeds({ run: 15 })],
    57: [{ goals: 9 }, { goals: 10 }],
    58: [{}, deeds({ found: true })],
    67: [deeds({ read: { a: 9 } }), deeds({ read: { a: 6, b: 4 } })],
    68: [forgot(4, 1), forgot(4, 2)],
    77: [{ words: 49 }, { words: 50 }],
    78: [deeds({ parts: list(14) }), deeds({ parts: list(15) })],
    87: [{ learn: data({}, { ...know(87), 雨: 1 }) }, { learn: data({}, { ...know(87), 雨: 1, 雷: 1, 冷: 1, 冰: 1, 冬: 1 }) }],
    88: [{}, deeds({ rain: true })],
    97: [{ learn: data({}, { ...know(97), ...Object.fromEntries(list(90).map((h) => [h, 1])) }) }, { learn: data({}, { ...know(97), ...Object.fromEntries(list(100).map((h) => [h, 1])) }) }],
    98: [{ cast: { met: { 2: 1, 12: 1 } } }, { cast: { met: { 2: 1, 12: 1, 22: 1, 32: 1, 42: 1, 52: 1, 62: 1, 72: 1, 82: 1, 92: 1 } } }],
  }
  for (const id of EXTRAS) {
    const [no, yes] = cases[id]
    const learn = data({}, know(id))
    assert.equal(one(id, { learn, ...no }).state, 'locked', `${id} too early`)
    assert.equal(one(id, { learn, ...yes }).state, 'ready', `${id} never opens`)
    // The deed without the character is not enough either.
    if (!yes.learn) assert.equal(one(id, yes).state, 'locked', `${id} without its character`)
  }
})

test('a character without a page of its own is written, but not asked for', () => {
  assert.deepEqual(lessonsOf('宇宙'), ['宇'])
  for (const p of PEOPLE) assert.ok(lessonsOf(p.hanzi).length > 0, p.hanzi)
})

test('Nồng: seven friends of the realm, then its gate, and the character all the same', () => {
  for (const p of PEOPLE.filter((x) => x.tier === 'nong')) {
    const realm = Math.ceil(p.id / 10)
    const others = range(realm * 10 - 9, 10).filter((id) => id !== p.id)
    const learn = data({}, know(p.id))
    const six = one(p.id, { learn, cast: meet(...others.slice(0, GATE_AT - 1), (realm % 10) * 10 + 1) })
    assert.deepEqual(six.state === 'locked' && [six.need?.have, six.need?.of, six.need?.go], [6, 7, undefined], `${p.id}`)
    const seven = one(p.id, { learn, cast: meet(...others.slice(0, GATE_AT)) })
    assert.equal(seven.state === 'locked' && seven.need?.go, 'gate')
    const wrongGate = one(p.id, { learn, cast: meet(...others), deeds: { ...NO_DEEDS, gate: [(realm % 10) + 1] } })
    assert.equal(wrongGate.state, 'locked')
    const passed = { cast: meet(...others.slice(0, GATE_AT)), deeds: { ...NO_DEEDS, gate: [realm] } }
    assert.equal(one(p.id, { learn, ...passed }).state, 'ready')
    assert.equal(one(p.id, passed).state, 'locked')
  }
})

test('Tiêu: only a hint until it is found, then a name, and never a step too early', () => {
  const deeds = (d: Partial<Deeds>) => ({ deeds: { ...NO_DEEDS, ...d } })
  const earth = data({}, Object.fromEntries(Array.from('土地坏块在坐场墙堂').map((h) => [h, 1])))
  const earthy = { learn: { ...earth, known: { ...earth.known, 城: 1 } } }
  const cases: Record<number, [no: Partial<Life>, yes: Partial<Life>]> = {
    10: [deeds({ riddle: [70] }), deeds({ riddle: [10] })],
    30: [deeds({ again: 6 }), deeds({ again: 7 })],
    40: [deeds({ edges: 3 }), deeds({ edges: 4 })],
    50: [{ cast: meet(...range(41, 8)) }, { cast: meet(...range(41, 9)) }],
    60: [{ studied: 99 }, { studied: 100 }],
    70: [deeds({ riddle: [10] }), deeds({ riddle: [70] })],
    80: [{ ...earthy, ...deeds({}) }, { ...earthy, ...deeds({ laid: true }) }],
    90: [{ cast: meet(1, 5, 7, 9) }, { cast: meet(1, 5, 7, 9, 10) }],
    100: [deeds({ story: ACTS.length }), deeds({ story: ACTS.length, calm: true })],
  }
  const hidden = PEOPLE.filter((p) => p.tier === 'tieu').map((p) => p.id)
  assert.deepEqual([...Object.keys(cases).map(Number), 20].sort((a, b) => a - b), hidden)
  for (const [key, [no, yes]] of Object.entries(cases)) {
    const id = Number(key)
    const learn = { ...data(), ...no.learn, known: { ...no.learn?.known, ...know(id) } }
    const early = one(id, { ...no, learn })
    assert.ok(early.state === 'locked' && early.hint && early.need, `${id} too early`)
    // The hint gives away neither the character nor the name.
    for (const secret of [...charsOf(ROSTER[id - 1].hanzi), ROSTER[id - 1].name]) assert.ok(!early.hint.includes(secret), early.hint)
    assert.equal(one(id, { ...yes, learn }).state, 'ready', `${id} never opens`)
    const found = one(id, id === 80 ? { ...yes, learn: { ...learn, known: { ...learn.known, 土: 1 } } } : yes)
    if (id !== 80) assert.ok(found.state === 'locked' && !found.hint && !found.need && found.missing.length, `${id} found: now the character`)
  }
})

test('the far relative comes by himself at Tết, or when his name is learnt', () => {
  const now = one(20, {})
  assert.ok(now.state === 'locked' && !now.hint && now.or)
  assert.equal(one(20, { tet: true }).state, 'ready')
  assert.equal(one(20, { learn: data({}, know(20)) }).state, 'ready')
})

test('nobody is ready before a lesson, and the way there is always said', () => {
  for (const u of unlocks(life(), PEOPLE)) {
    assert.ok(u.state === 'locked' && u.missing.length > 0)
    assert.equal(!!u.need, u.tier !== 'thanh' && u.id !== 20, `${u.id}`)
    if (u.need) assert.ok(u.need.have < u.need.of && u.need.text.length <= 60, u.need.text)
  }
})

test('learnt in this lesson, not long ago', () => {
  assert.equal(learnedSince('老板', data({ 老: card(1, 10), 板: card(1, 100) }), 50), true)
  assert.equal(learnedSince('老板', data({ 老: card(1, 10), 板: card(0, 100) }), 50), false)
  assert.equal(learnedSince('影', data({ 影: card(3, 10) }, { 影: 60 }), 50), true)
})
