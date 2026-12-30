import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { openChars } from '../../scripts/vite-plugin-scenes.ts'
import { hasScene } from './index.ts'

// The build defines this; here the plugin's own reading of chu.js stands in for it.
Object.assign(globalThis, { __SCENE_OPEN__: openChars() })

test('all of HSK 1 to 5 has the scene button, the rest does not', () => {
  assert.equal([...openChars()].length, 1500)
  assert.ok(hasScene('爸'))
  assert.ok(hasScene('妈'))
  assert.ok(hasScene('很'))
  assert.ok(hasScene('次'))
  for (const hanzi of ['趟', '龘', '', '爸妈']) assert.equal(hasScene(hanzi), false, hanzi)
})

test('every open character is in the file map', () => {
  const { sets } = JSON.parse(readFileSync(new URL('./map.json', import.meta.url), 'utf8')) as { sets: [string, string, string][] }
  const mapped = new Set(sets.flatMap((s) => [...s[2]]))
  assert.equal(mapped.size, 1500)
  assert.deepEqual([...openChars()].filter((c) => !mapped.has(c)), [])
})
