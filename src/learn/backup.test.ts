import { beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { applyBackup, buildBackup, parseBackup, type BackupFile } from './backup'
import { getLearnData, replaceLearnData, type SrsCard } from './srs'
import { getDaily, replaceDaily } from './daily'
import { restorePrevSnapshot } from './safety'
import { commitFlash, getFlash } from '../flashcard/engine/live'
import { emptyStore } from '../flashcard/engine/store'
import { encodeForServer, MAX_SYNC_CHARS } from './sync'
import type { SyncSnapshot } from './merge'

// Minimal browser storage: the modules were imported without a window, so they start empty.
const mem = new Map<string, string>()
const localStorage = {
  getItem: (k: string) => mem.get(k) ?? null,
  setItem: (k: string, v: string) => void mem.set(k, v),
  removeItem: (k: string) => void mem.delete(k),
}
Object.assign(globalThis, { localStorage, window: { localStorage, dispatchEvent: () => true } })

const NOW = Date.now()
const card = (): SrsCard => ({ state: 'review', due: NOW, interval: 1, step: 0, reps: 1, lapses: 0, lastReview: NOW, added: NOW, m: NOW })
const FLASH = { phases: { '1:1': { best: 90, last: 70, at: 5 } }, words: { 爱: { right: 1, wrong: 0, at: 5 } } }
const seed = () => {
  replaceLearnData({ version: 1, cards: { 人: card() }, known: { 大: NOW }, revlog: [{ h: '人', t: NOW, g: 2, i: 1 }], newIntroduced: {}, lastBackup: null })
  replaceDaily({ goal: 5, sm: 100 })
  commitFlash({ ...emptyStore(), ...structuredClone(FLASH) })
}
const clear = () => {
  replaceLearnData({ version: 1, cards: {}, known: {}, revlog: [], newIntroduced: {}, lastBackup: null })
  replaceDaily({})
  commitFlash(emptyStore())
}
/** A file as an older build wrote it: no flash, no daily. */
const oldFile = (): BackupFile => parseBackup(JSON.stringify({ app: 'hibu-hanzi', version: 1, exportedAt: 1, srs: { cards: {}, revlog: [], newIntroduced: {} }, known: {}, favorites: [], settings: {} }))

beforeEach(() => {
  mem.clear()
  clear()
})

test('export then import into an empty app brings everything back', () => {
  seed()
  const file = parseBackup(JSON.stringify(buildBackup(['人'])))
  assert.deepEqual(file.flash, FLASH)
  for (const mode of ['merge', 'overwrite'] as const) {
    clear()
    const favorites = applyBackup(file, mode, [])
    assert.deepEqual(favorites, ['人'])
    assert.deepEqual(Object.keys(getLearnData().cards), ['人'])
    assert.deepEqual(Object.keys(getLearnData().known), ['大'])
    assert.equal(getDaily().goal, 5)
    assert.deepEqual(getFlash().phases, FLASH.phases)
    assert.deepEqual(getFlash().words, FLASH.words)
  }
})

test('an older file without flashcard progress never erases it', () => {
  for (const mode of ['merge', 'overwrite'] as const) {
    seed()
    assert.equal(oldFile().flash, undefined)
    applyBackup(oldFile(), mode, [])
    assert.deepEqual(getFlash().words, FLASH.words, mode)
  }
})

test('merge keeps the best of both; overwrite replaces; the previous copy is restorable', () => {
  seed()
  const file = buildBackup([])
  commitFlash({ ...getFlash(), phases: { '1:1': { best: 100, last: 100, at: 9 } }, words: { 八: { right: 0, wrong: 1, at: 9 } } })
  applyBackup(file, 'merge', [])
  assert.equal(getFlash().phases['1:1'].best, 100)
  assert.deepEqual(Object.keys(getFlash().words).sort(), ['八', '爱'].sort())
  applyBackup({ ...file, flash: { phases: {}, words: { 书: { right: 1, wrong: 0, at: 1 } } } }, 'overwrite', [])
  assert.deepEqual(Object.keys(getFlash().words), ['书'])
  restorePrevSnapshot([])
  assert.equal(getFlash().phases['1:1'].best, 100)
})

test('corrupt input is rejected with a message and changes nothing', () => {
  seed()
  const good = buildBackup([])
  const bad = [
    '', '{', 'null', '[]', '{"app":"other"}',
    JSON.stringify({ ...good, version: 2 }),
    JSON.stringify({ ...good, srs: null }),
    JSON.stringify({ ...good, known: [] }),
    JSON.stringify({ ...good, favorites: [1] }),
    JSON.stringify({ ...good, daily: 'x' }),
    JSON.stringify({ ...good, srs: { ...good.srs, cards: { 人: { due: -1, interval: 1, step: 0 } } } }),
    'x'.repeat(5 * 1024 * 1024 + 1),
  ]
  for (const text of bad) assert.throws(() => parseBackup(text), Error, text.slice(0, 80))
  assert.deepEqual(Object.keys(getLearnData().cards), ['人'])
})

test('bad flashcard entries are dropped, the rest of the file still loads', () => {
  const file = parseBackup(JSON.stringify({ ...buildBackup([]), flash: { phases: { '9:1': FLASH.phases['1:1'], '1:2': { best: 200, last: 0, at: 0 } }, words: { 爱: FLASH.words['爱'], x: null } } }))
  assert.deepEqual(file.flash, { phases: {}, words: FLASH.words })
  assert.equal(parseBackup(JSON.stringify({ ...buildBackup([]), flash: 'junk' })).flash, undefined)
})

test('sync upload stays within the server limit without cutting cards', async () => {
  const revlog = Array.from({ length: 5000 }, (_, i) => ({ h: '人', t: i, g: 2 as const, i: 1 }))
  const big: SyncSnapshot = { cards: { 人: card() }, known: {}, revlog, newIntroduced: {}, favorites: [], flash: FLASH }
  const seen: SyncSnapshot[] = []
  // pretend every log entry and flash word costs a lot, so only the last step fits
  const encode = async (s: SyncSnapshot) => {
    seen.push(s)
    return 'x'.repeat(s.revlog.length * 2000 + Object.keys(s.flash?.words ?? {}).length * MAX_SYNC_CHARS)
  }
  const data = await encodeForServer(big, encode)
  assert.ok(data.length <= MAX_SYNC_CHARS)
  const sent = seen.at(-1)!
  assert.deepEqual(Object.keys(sent.cards), ['人'])
  assert.deepEqual(sent.flash!.phases, FLASH.phases)
  assert.equal(sent.revlog.length, 500)
  await assert.rejects(encodeForServer(big, async () => 'x'.repeat(MAX_SYNC_CHARS + 1)))
})
