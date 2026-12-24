import assert from 'node:assert/strict'
import { test } from 'node:test'
import { baseline, cooled, faceFor, feel, halfLife, moved, nearest, restingMood, struggling, EVENTS, type Happening } from './feel'
import { ROSTER } from './roster'

const who = (name: string) => ROSTER.find((p) => p.name === name)!

// The bible's table "Chạy thử": learned · three wrong · back after 5 days · stuck on one character · thrown.
const TABLE: Record<string, readonly [string, string, string, string, string]> = {
  'Bà Nội': ['thương', 'thường', 'vui', 'bình thản', 'tò mò'],
  'Sếp Tổng': ['tự hào', 'khinh', 'tự hào', 'khinh', 'giận'],
  'Đạo Trưởng Tuỳ Duyên': ['bình thản', 'chán', 'bình thản', 'bình thản', 'dỗi'],
  'Tu La Nộ': ['giận', 'giận', 'giận', 'dỗi', 'giận'],
  'Thiếu Niên Nhiệt Huyết': ['hớn hở', 'tò mò', 'hớn hở', 'thường', 'tò mò'],
  'Mèo Không Phải Mực': ['vui', 'thường', 'vui', 'thường', 'tò mò'],
  'Cá Vàng Mười Giây': ['thẹn', 'thẹn', 'thẹn', 'thương', 'thẹn'],
  'Sói Ngại Đông': ['tò mò', 'dỗi', 'hớn hở', 'dỗi', 'giận'],
  'Mây Lười': ['thương', 'buồn', 'thương', 'buồn ngủ', 'thẹn'],
  Vong: ['dỗi', 'dỗi', 'thường', 'chán', 'lo'],
}

test('the formula gives the bible its own table', () => {
  const columns: Happening[] = ['learned', 'slips', 'back', 'stuck', 'thrown']
  for (const [name, expected] of Object.entries(TABLE)) {
    assert.deepEqual(columns.map((e) => feel(who(name), e)), expected, name)
  }
})

test('a struggling learner is never scorned, pouted at or looked down on', () => {
  for (const p of ROSTER) {
    for (const e of Object.keys(EVENTS) as Happening[]) {
      if (struggling(e)) assert.ok(!['scorn', 'pout', 'bored'].includes(faceFor(p, e)), `${p.name} ${e}`)
    }
  }
  assert.equal(faceFor(who('Sếp Tổng'), 'slips'), 'angry')
})

test('of an evening with nothing learned the kind ones wait up, the others sulk', () => {
  for (const p of ROSTER) {
    if (p.dna[3] >= 4) assert.ok(!['scorn', 'pout', 'angry', 'bored'].includes(faceFor(p, 'evening')), p.name)
  }
  assert.equal(faceFor(who('Bà Nội'), 'evening'), 'tender')
  assert.equal(faceFor(who('Sếp Tổng'), 'evening'), 'scorn')
})

test('a feeling halves every H seconds, by how orderly the persona is', () => {
  const p = who('Bà Nội')
  assert.equal(halfLife(p), 65)
  const at = moved(p, 'thrown')
  const base = baseline(p)
  const half = cooled(p, at, 65)
  half.forEach((x, i) => assert.ok(Math.abs(x - (base[i] + (at[i] - base[i]) / 2)) < 1e-9))
  assert.equal(nearest(cooled(p, at, 1e6)), nearest(base))
})

test('a quiet face never holds a grudge', () => {
  for (const p of ROSTER) {
    for (const e of Object.keys(EVENTS) as Happening[]) {
      for (const seconds of [0, 30, Infinity]) {
        assert.ok(['cheer', 'happy', 'proud', 'tender', 'idle'].includes(restingMood(p, moved(p, e), seconds)), `${p.name} ${e}`)
      }
    }
  }
})
