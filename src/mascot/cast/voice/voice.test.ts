import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fill } from '../../companion/speak'
import { READY, ROSTER } from '../roster'
import { realmOf, type Moment, type Voice } from '../types'

const MOMENTS: Moment[] = ['meet', 'hello', 'learned', 'run', 'slip', 'slips', 'done', 'evening', 'late', 'back', 'thrown', 'idle']
type Kind = Moment | 'quen' | 'after' | 'of' | 'dear'
/** Which numbers exist when a moment is spoken. */
const NUMBERS: Record<Kind, readonly string[]> = {
  meet: [], hello: ['left', 'due', 'hour'], learned: ['done', 'left'], run: [], slip: [], slips: [], done: ['done'],
  evening: ['left', 'hour'], late: ['hour'], back: ['away'], thrown: [], idle: ['due', 'left', 'done'],
  quen: ['due', 'left'], after: ['who'], of: [], dear: [],
}
/** The corner of a session is small: these moments are spoken there. */
const IN_SESSION: Moment[] = ['late', 'slip', 'slips', 'run', 'thrown', 'idle']
/** Shouting is who they are. */
const LOUD = [42, 51, 72, 81, 84]
const FORBIDDEN = ['ngu', 'dốt', 'lười', 'béo', 'kém', 'xấu', 'tệ', 'mất chuỗi', 'mua', 'trả phí']

// REALM=3 npm test: one realm alone.
const ids = READY.filter((id) => !process.env.REALM || realmOf(id) === Number(process.env.REALM))
const voices: [number, Voice][] = []
for (const id of ids) {
  const { VOICES } = (await import(`./r${realmOf(id)}.ts`)) as { VOICES: Record<number, Voice> }
  if (VOICES[id]) voices.push([id, VOICES[id]])
}
const lines = voices.flatMap(([id, v]) => {
  const said: [Kind, readonly string[]][] = [...MOMENTS.map((m): [Kind, readonly string[]] => [m, v[m]]), ['quen', v.quen], ['after', v.after], ['of', Object.values(v.of ?? {})], ['dear', [v.dear]]]
  return said.flatMap(([m, list]) => list.map((text) => ({ id, m, text })))
})
const longest = READY.map((id) => ROSTER[id - 1].name).reduce((a, b) => (b.length > a.length ? b : a))
const big = { hour: 22, done: 999, left: 999, due: 9999, away: 999, who: longest }

test('everybody who can be met speaks in every moment, with two lines that need no number', () => {
  assert.deepEqual(ids.filter((id) => !voices.some(([v]) => v === id)), [])
  for (const [id, v] of voices) {
    for (const m of MOMENTS) assert.ok(v[m].filter((l) => !l.includes('{')).length >= 2, `${id} ${m}`)
    assert.ok(v.quen.filter((l) => !l.includes('{')).length >= 3, `${id} quen`)
    assert.ok(v.after.length >= 2 && v.after.some((l) => l.includes('{who}')), `${id} after`)
  }
})

test('only known numbers, and only where there is one', () => {
  for (const { id, m, text } of lines) {
    for (const [, key] of text.matchAll(/\{([^}]*)\}/g)) assert.ok(NUMBERS[m].includes(key), `${id} ${m}: ${text}`)
  }
})

test('the red rules: short, calm, no forbidden words', () => {
  for (const { id, m, text } of lines) {
    const said = fill(text, big)!
    assert.ok(said.length <= 60, `${id} ${m} (${said.length}): ${said}`)
    if (!LOUD.includes(id)) assert.ok((said.match(/!/g)?.length ?? 0) <= 1, `${id} ${m}: ${said}`)
    for (const word of FORBIDDEN) assert.doesNotMatch(said, new RegExp(`(?<!\\p{L})${word}(?!\\p{L})`, 'iu'), `${id} ${m}: ${said}`)
    assert.doesNotMatch(said, /\p{Extended_Pictographic}|TODO/u, `${id} ${m}`)
    assert.match(said, /^…?[\p{Lu}\p{N}\p{Script=Han}]/u, `${id} ${m}: ${said}`)
  }
})

test('nobody says what somebody else says', () => {
  const seen = new Map<string, number>()
  for (const { id, text } of lines) {
    assert.ok(!seen.has(text), `${text} (${seen.get(text)} and ${id})`)
    seen.set(text, id)
  }
})

test('every persona has something short enough for a session', () => {
  for (const [id, v] of voices) {
    for (const m of IN_SESSION) assert.ok(v[m].some((l) => (fill(l, { hour: 23 })?.length ?? 99) <= 34), `${id} ${m}`)
  }
})

test('a remark about one particular other names somebody who can be met, never oneself', () => {
  for (const [id, v] of voices) {
    for (const other of Object.keys(v.of ?? {})) assert.ok(READY.includes(Number(other)) && Number(other) !== id, `${id} of ${other}`)
  }
})

test('the book says something of its own about each: neutral, two or three sentences, no secret given away', () => {
  const said = voices.map(([, v]) => v.about)
  assert.equal(new Set(said).size, said.length)
  for (const [id, v] of voices) {
    assert.ok(v.about.length >= 70 && v.about.length <= 190, `${id} (${v.about.length})`)
    assert.ok(!v.about.includes(ROSTER[id - 1].secret), String(id))
  }
})
