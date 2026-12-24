import assert from 'node:assert/strict'
import fs from 'node:fs'
import { test } from 'node:test'
import type { Line, Tale } from './story'
import { ROSTER } from '../roster'
import { TALES } from './tales'

const HAN = /\p{Script=Han}/gu
const lines = (t: Tale): Line[] => t.beats.flatMap((b) => ('ask' in b ? b.answers.flatMap(([, ...then]) => then as Line[]) : [b]))

// REALM=3: that tale alone.
const realms = TALES.map((_, i) => i + 1).filter((r) => !process.env.REALM || r === Number(process.env.REALM))

test('there is a tale for every pair, and nothing else', () => {
  assert.ok(TALES.every(([who]) => who.every((id) => ROSTER[id - 1])))
  assert.equal(new Set(TALES.map(([, title]) => title)).size, TALES.length)
  for (const r of realms) assert.ok(fs.existsSync(new URL(`./tale/t${r}.ts`, import.meta.url)), `t${r}`)
})

for (const r of realms) {
  test(`tale ${r}: both of them speak, some of it in Chinese that can be read aloud`, async () => {
    const { TALE } = (await import(`./tale/t${r}.ts`)) as { TALE: Tale }
    const all = lines(TALE)
    const [who] = TALES[r - 1]
    assert.ok(TALE.beats.length >= 14 && TALE.beats.length <= 24, `${TALE.beats.length} beats`)
    assert.equal(TALE.beats.filter((b) => 'ask' in b).length, 1)
    assert.equal(all.filter((l) => l.turn).length, 1)
    assert.deepEqual([...new Set(all.map((l) => l.by).filter((b) => b))].sort((a, b) => a! - b!), [...who].sort((a, b) => a - b))
    assert.ok(TALE.end.length <= 90, TALE.end)
    const zh = all.filter((l) => l.zh)
    assert.ok(zh.length >= 5 && zh.length <= 8, `${zh.length} lines of Chinese`)
    for (const l of all) {
      assert.ok(l.say.length <= 100, `${l.say.length}: ${l.say}`)
      assert.equal(!!l.zh, !!l.py, l.say)
      if (!l.zh) continue
      assert.ok(l.by !== null, l.zh)
      const han = l.zh.match(HAN) ?? []
      assert.ok(han.length >= 2 && han.length <= 14, l.zh)
      // One syllable for each character, so that each can stand under its own.
      const sounds = l.py!.split(/[^\p{L}\p{M}]+/u).filter(Boolean)
      // As the app's dictionary writes it: 不 and 一 keep their own tone, however they are said here.
      han.forEach((h, i) => (h === '不' || h === '一') && assert.match(sounds[i], /^(bù|bu|yī|yi)$/, `${l.zh} ${l.py}`))
      assert.equal(l.py!.split(/[^\p{L}\p{M}]+/u).filter(Boolean).length, han.length, `${l.zh} ${l.py}`)
    }
  })
}
