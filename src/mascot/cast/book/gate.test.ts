import assert from 'node:assert/strict'
import fs from 'node:fs'
import { test } from 'node:test'
import type { BundleCharacter } from '../../../core'
import { ROSTER } from '../roster'
import { realmOf } from '../types'
import { askedAt, questions, QUESTIONS } from './gate'

// The app's own data when it is at hand; otherwise a small made-up lot.
const file = process.env.BUNDLE
const syllables = ['mā', 'má', 'mǎ', 'mà', 'bā', 'bá', 'tiān', 'dì', 'rén', 'shān', 'shuǐ', 'huǒ', 'mù', 'jīn', 'tǔ', 'yuè', 'rì', 'fēng']
const all: BundleCharacter[] = file
  ? (JSON.parse(fs.readFileSync(file, 'utf8')) as { characters: BundleCharacter[] }).characters
  : [...new Set(ROSTER.flatMap((p) => Array.from(p.hanzi)))].map((hanzi, i) => ({
      hanzi, traditional: hanzi, hsk2Level: 1, hsk3Level: 1, radical: '一', parts: [String(i % 5)],
      readings: [{ pinyin: syllables[i % syllables.length], hanViet: `hv${i % 40}`, meaningVi: `nghĩa ${i}`, isPrimary: true }],
    }) as unknown as BundleCharacter)

let seed = 7
const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

for (let realm = 1; realm <= 10; realm++) {
  test(`gate ${realm}: ten questions, each with one right answer among four different ones`, () => {
    for (let round = 0; round < 40; round++) {
      // Seven people met: the least the gate opens for.
      const met = Object.fromEntries(ROSTER.filter((p) => realmOf(p.id) === realm && p.tier !== 'nong' && p.tier !== 'tieu').slice(round % 2, 7 + (round % 2)).map((p) => [p.id, 1]))
      const asked = askedAt(realm, met)
      const qs = questions(asked, all, rand)
      assert.equal(qs.length, QUESTIONS)
      assert.equal(new Set(qs.map((q) => q.ask + q.hanzi)).size, QUESTIONS)
      for (const q of qs) {
        assert.equal(q.options.length, 4, `${q.ask} ${q.hanzi}`)
        assert.equal(new Set(q.options).size, 4)
        assert.ok(q.options[q.right])
        assert.ok(asked.includes(q.hanzi))
        if (q.ask === 'chu') assert.equal(q.options[q.right], q.hanzi)
      }
      if (asked.length <= QUESTIONS) assert.equal(new Set(qs.map((q) => q.hanzi)).size, Math.min(asked.length, QUESTIONS))
    }
  })
}
