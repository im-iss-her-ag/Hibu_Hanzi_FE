import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mergeSnapshots, sanitizeSnapshot, snapshotsEqual, type SyncSnapshot } from './merge'
import { emptyDaily } from './daily'
import { dayKey, type SrsCard } from './srs'

const NOW = Date.now()
const DAY = 86_400_000
const today = dayKey(NOW)
const card = (m: number, p: Partial<SrsCard> = {}): SrsCard => ({ state: 'review', due: m + DAY, interval: 1, step: 0, reps: 1, lapses: 0, lastReview: m, added: 1, m, ...p })
const snap = (p: Partial<SyncSnapshot> = {}): SyncSnapshot => ({ cards: {}, known: {}, revlog: [], newIntroduced: {}, favorites: [], ...p })

test('conflict: the newer card wins, whichever side it is on', () => {
  const a = snap({ cards: { 人: card(NOW - 10, { step: 1 }) } })
  const b = snap({ cards: { 人: card(NOW, { step: 3 }) } })
  assert.equal(mergeSnapshots(a, b, null).cards['人'].step, 3)
  assert.equal(mergeSnapshots(b, a, null).cards['人'].step, 3)
})

test('three-way: a deletion travels unless the other side edited the card afterwards', () => {
  const base = snap({ cards: { 人: card(100), 大: card(100) } })
  const local = snap({ cards: {} })
  const remote = snap({ cards: { 人: card(100), 大: card(200) } })
  assert.deepEqual(Object.keys(mergeSnapshots(local, remote, base).cards), ['大'])
})

test('tombstones beat stale copies but not a later re-add', () => {
  const del = { 'c:人': NOW, 'k:大': NOW }
  const deleted = snap({ del })
  const stale = snap({ cards: { 人: card(NOW - 1000) }, known: { 大: NOW - 1000 } })
  const gone = mergeSnapshots(stale, deleted, null)
  assert.deepEqual([gone.cards, gone.known], [{}, {}])
  const readded = snap({ cards: { 人: card(NOW + 1) }, known: { 大: NOW + 1 } })
  const back = mergeSnapshots(deleted, readded, null)
  assert.deepEqual([Object.keys(back.cards), Object.keys(back.known)], [['人'], ['大']])
  // merging the stale copy again afterwards changes nothing
  assert.deepEqual(mergeSnapshots(back, stale, null).known, { 大: NOW + 1 })
})

test('two devices on the same day: the daily new-card counts add up, once', () => {
  const a = snap({ newIntroduced: { [today]: 4 }, nd: { devA: { [today]: 4 } } })
  const b = snap({ newIntroduced: { [today]: 3 }, nd: { devB: { [today]: 3 } } })
  const m = mergeSnapshots(a, b, null)
  assert.equal(m.newIntroduced[today], 7)
  assert.equal(mergeSnapshots(m, b, null).newIntroduced[today], 7)
  assert.equal(mergeSnapshots(m, m, null).newIntroduced[today], 7)
})

test('a snapshot from an older client (no del, nd, daily, flash) never erases local data', () => {
  const local = snap({
    cards: { 人: card(NOW) }, del: { 'c:x': NOW }, nd: { devA: { [today]: 1 } }, daily: emptyDaily(),
    flash: { phases: { '1:1': { best: 90, last: 90, at: 5 } }, words: {} },
  })
  const old = sanitizeSnapshot({ cards: {}, known: {}, revlog: [], newIntroduced: {}, favorites: [] })
  const m = mergeSnapshots(local, old, null)
  assert.deepEqual(m.flash, local.flash)
  assert.deepEqual(m.daily, local.daily)
  assert.deepEqual(m.del, local.del)
  assert.deepEqual(Object.keys(m.cards), ['人'])
  assert.equal(mergeSnapshots(old, old, null).flash, undefined)
})

test('merge is idempotent and commutative', () => {
  const a = snap({
    cards: { 人: card(NOW - 5), 大: card(NOW - 1, { step: 2 }) }, known: { 小: 20 }, favorites: ['人'],
    revlog: [{ h: '大', t: 7, g: 2, i: 1 }, { h: '人', t: 7, g: 1, i: 1 }], newIntroduced: { [today]: 2 },
    flash: { phases: { '1:1': { best: 50, last: 50, at: 2 } }, words: { 爱: { right: 2, wrong: 0, at: 2 } } },
  })
  const b = snap({
    cards: { 人: card(NOW - 2, { step: 4 }), 天: card(NOW) }, known: { 小: 10 }, favorites: ['天'],
    revlog: [{ h: '天', t: 6, g: 2, i: 3 }, { h: '人', t: 7, g: 1, i: 1 }], newIntroduced: { [today]: 1 },
    flash: { phases: { '1:1': { best: 80, last: 40, at: 1 }, '2:3': { best: 10, last: 10, at: 1 } }, words: { 爱: { right: 1, wrong: 1, at: 3 } } },
  })
  const ab = mergeSnapshots(a, b, null)
  const ba = mergeSnapshots(b, a, null)
  // favourites keep the local order first; everything else is identical
  assert.deepEqual([...ab.favorites].sort(), [...ba.favorites].sort())
  assert.ok(snapshotsEqual({ ...ab, favorites: [] }, { ...ba, favorites: [] }))
  assert.ok(snapshotsEqual(mergeSnapshots(ab, ab, null), ab))
  assert.ok(snapshotsEqual(mergeSnapshots(ab, b, null), ab))
  assert.equal(ab.known['小'], 10)
  assert.equal(ab.revlog.length, 3)
  assert.deepEqual(ab.flash!.phases['1:1'], { best: 80, last: 50, at: 2 })
  assert.deepEqual(ab.flash!.words['爱'], { right: 2, wrong: 1, at: 3 })
})

test('untrusted input is sanitized', () => {
  const s = sanitizeSnapshot({ cards: { __proto__: 1, 人: 'x' }, favorites: ['a', 1, '', 'a'], flash: { phases: { nope: {} }, words: 3 }, daily: [] })
  assert.deepEqual(s, snap({ favorites: ['a'] }))
  assert.deepEqual(sanitizeSnapshot(null), snap())
})
