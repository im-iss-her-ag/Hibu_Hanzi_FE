import { test } from 'node:test'
import assert from 'node:assert/strict'
import { TOURS } from './steps'

test('every tour is short: at most five stops, each one line that fits a bubble', () => {
  for (const [screen, steps] of Object.entries(TOURS)) {
    assert.ok(steps.length >= 2 && steps.length <= 5, `${screen}: ${steps.length} stops`)
    assert.equal(new Set(steps.map((s) => s.id)).size, steps.length, `${screen}: ids repeat`)
    for (const s of steps) {
      assert.ok(s.say.length <= 60, `${screen}/${s.id}: ${s.say.length} characters`)
      assert.ok((s.say.match(/!/g)?.length ?? 0) <= 1, `${screen}/${s.id}: shouting`)
      assert.ok(s.target.length > 0)
    }
  }
})
