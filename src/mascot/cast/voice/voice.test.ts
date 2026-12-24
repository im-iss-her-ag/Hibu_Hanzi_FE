import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fill } from '../../companion/speak'
import { READY } from '../roster'
import { realmOf, type Moment, type Voice } from '../types'

const MOMENTS: Moment[] = ['meet', 'hello', 'learned', 'run', 'slip', 'slips', 'done', 'evening', 'late', 'back', 'thrown', 'idle']
/** Which numbers exist when a moment is spoken. */
const NUMBERS: Record<Moment, readonly string[]> = {
  meet: [], hello: ['left', 'due', 'hour'], learned: ['done', 'left'], run: [], slip: [], slips: [], done: ['done'],
  evening: ['left', 'hour'], late: ['hour'], back: ['away'], thrown: [], idle: ['due', 'left', 'done'],
}
/** The corner of a session is small: these moments are spoken there. */
const IN_SESSION: Moment[] = ['late', 'slip', 'slips', 'run', 'thrown', 'idle']
/** Shouting is who they are. */
const LOUD = [42, 72]
const FORBIDDEN = ['ngu', 'dốt', 'lười', 'béo', 'kém', 'xấu', 'tệ', 'mất chuỗi', 'mua', 'trả phí']

const voices: [number, Voice][] = []
for (const id of READY) {
  const { VOICES } = (await import(`./r${realmOf(id)}.ts`)) as { VOICES: Record<number, Voice> }
  voices.push([id, VOICES[id]])
}
const lines = voices.flatMap(([id, v]) => MOMENTS.flatMap((m) => v[m].map((text) => ({ id, m, text }))))
const big = { hour: 22, done: 999, left: 999, due: 9999, away: 999 }

test('all twelve speak in every moment, with two lines that need no number', () => {
  assert.equal(voices.length, 12)
  for (const [id, v] of voices) {
    for (const m of MOMENTS) assert.ok(v[m].filter((l) => !l.includes('{')).length >= 2, `${id} ${m}`)
  }
  assert.ok(lines.length >= 288, String(lines.length))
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
    assert.doesNotMatch(said, /\p{Extended_Pictographic}/u)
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
