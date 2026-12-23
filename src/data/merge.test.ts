import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isBundle, isFullBundle, isOlder, mergeBundle, refreshBundle } from './merge'
import type { Bundle, BundleCharacter, Component, Word } from '../core/types'

const ch = (hanzi: string, meaningVi = hanzi): BundleCharacter => ({
  hanzi,
  traditional: null,
  radical: null,
  parts: [],
  hsk2Level: null,
  hsk3Level: 1,
  readings: [{ pinyin: 'a', hanViet: null, meaningVi, isPrimary: true }],
})
const word = (w: string, meaningVi = w): Word => ({ id: 1, word: w, traditional: null, pinyin: '', hanViet: null, meaningVi, hsk2Level: null, hsk3Level: 1 })
const comp = (form: string): Component => ({ id: 1, form, variantOf: null, isRadical: true, nameVi: null, hanViet: null, meaningVi: null, strokeCount: 1 })

const bundle = (version: string, over: Partial<Bundle> = {}): Bundle => ({
  version,
  characters: [ch('一'), ch('二')],
  words: [word('一二')],
  components: [comp('氵')],
  removed: { characters: [], words: [] },
  ...over,
})
const delta = (version: string, over: Partial<Bundle> = {}): Bundle => bundle(version, { characters: [], words: [], ...over })

test('merge updates in place, appends new rows and drops removed ones', () => {
  const out = mergeBundle(
    bundle('100'),
    delta('200', {
      characters: [ch('一', 'một'), ch('三')],
      words: [word('三一')],
      removed: { characters: ['二'], words: ['一二'] },
      components: [comp('艹')],
    }),
  )
  assert.equal(out.version, '200')
  assert.deepEqual(out.characters.map((c) => c.hanzi), ['一', '三'])
  assert.equal(out.characters[0].readings[0].meaningVi, 'một')
  assert.deepEqual(out.words.map((w) => w.word), ['三一'])
  assert.deepEqual(out.components.map((c) => c.form), ['艹'])
})

test('a row removed and sent again is kept', () => {
  const out = mergeBundle(bundle('100'), delta('200', { characters: [ch('二', 'hai')], removed: { characters: ['二'], words: [] } }))
  assert.deepEqual(out.characters.map((c) => c.hanzi), ['一', '二'])
})

test('an empty delta of the same version keeps the cached object', () => {
  const base = bundle('100')
  assert.equal(mergeBundle(base, delta('100')), base)
  const bumped = mergeBundle(base, delta('200'))
  assert.equal(bumped.version, '200')
  assert.equal(bumped.characters, base.characters)
})

test('shape checks', () => {
  assert.equal(isBundle(delta('1')), true)
  assert.equal(isFullBundle(delta('1')), false)
  assert.equal(isFullBundle(bundle('1')), true)
  assert.equal(isFullBundle(bundle('1', { offline: true })), false)
  assert.equal(isBundle({ error: 'x' }), false)
  assert.equal(isBundle(bundle('1', { words: [null] as unknown as Word[] })), false)
  assert.equal(isBundle(bundle('1', { characters: [{ hanzi: '一' }] as unknown as BundleCharacter[] })), false)
})

test('version order', () => {
  assert.equal(isOlder('999', '1000'), true)
  assert.equal(isOlder('1001', '1000'), false)
  assert.equal(isOlder('1000', '1000'), false)
  assert.equal(isOlder('abc', '1000'), false)
})

function server(answers: Record<string, unknown>) {
  const calls: string[] = []
  const fetch = async (since?: string) => {
    const key = since ?? 'full'
    calls.push(key)
    const answer = answers[key]
    if (answer instanceof Error) throw answer
    return answer
  }
  return { calls, fetch }
}

test('refresh asks for the delta only', async () => {
  const api = server({ '100': delta('200', { characters: [ch('三')] }) })
  const out = await refreshBundle(bundle('100'), api.fetch)
  assert.deepEqual(api.calls, ['100'])
  assert.equal(out.characters.length, 3)
})

test('refresh downloads everything when the server is behind, unusable or rejects the version', async () => {
  const full = bundle('50', { characters: [ch('四')] })
  for (const answer of [delta('50'), { nope: true }, Object.assign(new Error('invalid_since'), { status: 400 })]) {
    const api = server({ '100': answer, full })
    const out = await refreshBundle(bundle('100'), api.fetch)
    assert.deepEqual(api.calls, ['100', 'full'])
    assert.equal(out, full)
  }
})

test('refresh throws on network, rate limit and server errors so the cache is kept', async () => {
  for (const error of [new TypeError('offline'), Object.assign(new Error('slow'), { status: 429 }), Object.assign(new Error('down'), { status: 503 })]) {
    const api = server({ '100': error })
    await assert.rejects(refreshBundle(bundle('100'), api.fetch))
    assert.deepEqual(api.calls, ['100'])
  }
})

test('an unusable full download is an error, never stored', async () => {
  const api = server({ '100': { nope: true }, full: delta('1') })
  await assert.rejects(refreshBundle(bundle('100'), api.fetch))
})
