import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { openChars } from '../../scripts/vite-plugin-scenes.ts'
import { hasScene } from './index.ts'

// The build defines this; here the plugin's own reading of chu.js stands in for it.
Object.assign(globalThis, { __SCENE_OPEN__: openChars() })

test('the approved sections have the scene button, others do not', () => {
  assert.equal([...openChars()].length, 210)
  assert.ok(hasScene('爸'))
  assert.ok(hasScene('妈'))
  for (const hanzi of ['很', '龘', '', '爸妈']) assert.equal(hasScene(hanzi), false, hanzi)
})

test('every open character is in the file map', () => {
  const { sets } = JSON.parse(readFileSync(new URL('./map.json', import.meta.url), 'utf8')) as { sets: [string, string, string][] }
  const mapped = new Set(sets.flatMap((s) => [...s[2]]))
  assert.equal(mapped.size, 1498)
  assert.deepEqual([...openChars()].filter((c) => !mapped.has(c)), [])
})
