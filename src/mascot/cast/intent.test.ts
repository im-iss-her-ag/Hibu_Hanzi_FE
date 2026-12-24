import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chooseIntent, intentScores, warm, type Intent } from './intent'
import { ROSTER } from './roster'

const who = (name: string) => ROSTER.find((p) => p.name === name)!.dna

test('scores follow the table', () => {
  assert.deepEqual(intentScores([3, 2, 4, 4, 5, 1]), { khen: 7, do: 6, day: 9, gheo: 6, tro: 3, giuc: 7, than: 5, im: 9 })
})

test('it picks between the two highest, and not the one just used', () => {
  const dna = who('Bố')
  assert.equal(chooseIntent(dna, { hour: 10 }, null, () => 0), 'day')
  assert.equal(chooseIntent(dna, { hour: 10 }, null, () => 0.99), 'im')
  assert.equal(chooseIntent(dna, { hour: 10 }, 'day', () => 0), 'im')
  assert.equal(chooseIntent(dna, { hour: 10 }, 'day', () => 0.99), 'khen')
})

test('the situation filters stand above the scores, for all hundred', () => {
  for (const p of ROSTER) {
    let last: Intent | null = null
    for (let i = 0; i < 20; i++) {
      const r = () => (i % 2 ? 0 : 0.9)
      const slip = chooseIntent(p.dna, { hour: 10, struggling: true }, last, r)
      assert.ok(slip !== 'gheo' && slip !== 'giuc', p.name)
      assert.notEqual(chooseIntent(p.dna, { hour: 23 }, last, r), 'giuc')
      assert.notEqual(chooseIntent(p.dna, { hour: 2 }, last, r), 'giuc')
      assert.notEqual(chooseIntent(p.dna, { hour: 10, back: true }, last, r), 'than')
      assert.equal(chooseIntent(p.dna, { hour: 10, asking: true }, 'im', r), 'im')
      const next: Intent = chooseIntent(p.dna, { hour: 10 }, last, r)
      assert.notEqual(next, last, p.name)
      last = next
    }
  }
})

test('gentle intents take the gentle half', () => {
  assert.deepEqual((['khen', 'do', 'day', 'gheo', 'giuc', 'than'] as const).map(warm), [true, true, true, false, false, false])
})
