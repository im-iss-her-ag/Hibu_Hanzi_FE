// The words of the 900 neighbours. REALM=8 checks one realm (the others may be half written).
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import type { Chat, FolkRow } from '../types'
import { ORDER } from '../order'
import { ROSTER } from '../../mascot/cast/roster'

const only = Number(process.env.REALM ?? 0)
const HAN = /\p{Script=Han}/u
const seen = new Map<string, string>()
const long = (s: string) => Array.from(s).length

for (let r = 1; r <= 10; r++) {
  if (only && r !== only) continue
  test(`realm ${r}: ninety neighbours, nobody like another`, async () => {
    assert.ok(existsSync(new URL(`./t${r}.ts`, import.meta.url)), `t${r}.ts is missing`)
    const { ROWS, CHATS } = (await import(`./t${r}.ts`)) as { ROWS: readonly FolkRow[]; CHATS: readonly Chat[] }
    assert.equal(ROWS.map(([h]) => h).join(''), ORDER[r - 1], 'the order is the id order')
    for (const [hanzi, name, does, , hi, chu, idle] of ROWS) {
      const at = `${hanzi} ${name}`
      assert.ok(long(name) >= 4 && long(name) <= 26, `${at}: name too short or long`)
      assert.ok(long(does) <= 60 && !/[.!?]$/.test(does) && does[0] === does[0].toLowerCase(), `${at}: "does" reads on after the name, no full stop`)
      assert.ok(long(hi) <= 60 && long(idle) <= 60 && long(chu) <= 90, `${at}: too long (${long(hi)}, ${long(chu)}, ${long(idle)})`)
      assert.ok(chu.includes(hanzi), `${at}: chu must use the character`)
      assert.ok(!HAN.test(hi + idle + does + name), `${at}: characters belong in chu only`)
      for (const s of [does, hi, chu, idle]) {
        assert.ok(!/["']/.test(s), `${at}: quotes are “ ”`)
        assert.ok(!/\p{Extended_Pictographic}/u.test(s), `${at}: no emoji`)
        assert.ok((s.match(/!/g) ?? []).length <= 1, `${at}: one ! at most`)
        assert.ok(!/cố lên|tuyệt vời|chúc bạn/i.test(s), `${at}: slogan`)
      }
      for (const s of [name, does, hi, chu, idle]) {
        const key = s.toLocaleLowerCase('vi')
        assert.ok(!seen.has(key), `${at}: "${s}" is also ${seen.get(key)}`)
        seen.set(key, at)
      }
    }
    // One face for everybody would be nobody's face.
    const faces = new Map<string, number>()
    for (const [, , , mood] of ROWS) faces.set(mood, (faces.get(mood) ?? 0) + 1)
    assert.ok(faces.size >= 14, `only ${faces.size} different faces`)
    for (const [mood, n] of faces) assert.ok(n <= 14, `${n} of them look ${mood}`)
    const here = new Set([...ORDER[r - 1], ...ROSTER.slice((r - 1) * 10, r * 10).map((p) => p.hanzi)])
    assert.ok(CHATS.length >= 24, `${CHATS.length} chats, 24 wanted`)
    for (const [a, b, ...lines] of CHATS) {
      assert.ok(here.has(a) && here.has(b) && a !== b, `chat ${a}/${b}: both live here`)
      assert.ok(lines.length >= 2 && lines.length <= 4 && lines.every((l) => long(l) <= 44), `chat ${a}/${b}: 2 to 4 lines of 44`)
    }
  })
}
