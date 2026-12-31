import { test } from 'node:test'
import assert from 'node:assert/strict'
import { judge } from './verdict'
import { buildTarget } from './target'
import { say, TONE, RANGE, type Part } from './synth.test-data'
import { gapOf, VISIBLE, waveFor } from './place'
import type { SurfSyllable } from '../../tour/surf/types'
import type { Tone } from '../types'

const bare = (...tones: Tone[]): SurfSyllable[] => tones.map((tone) => ({ hanzi: '', written: 'ma', spoken: 'ma', tone, alt: null }))
const heard = { range: RANGE, noise: 0.002 }
const one = (knots: [number, number][], want: Tone, ms = 420) => judge(say([{ knots, ms }]), bare(want), heard)

test('each tone said well is good', () => {
  for (const t of [1, 2, 3, 4] as const) assert.equal(one(TONE[`t${t}`], t).verdict, 'good', `tone ${t}`)
})

test('a different tone is never good', () => {
  for (const said of [1, 2, 3, 4] as const) for (const want of [1, 2, 3, 4] as const) {
    if (said !== want) assert.notEqual(one(TONE[`t${said}`], want).verdict, 'good', `said ${said}, wanted ${want}`)
  }
  assert.equal(one(TONE.t4, 1).verdict, 'again')
  assert.equal(one(TONE.t1, 4).verdict, 'again')
})

test('a shallow third tone gets the "dive deeper" sentence', () => {
  const r = one([[0, 3.2], [0.5, 2.3], [1, 3.4]], 3)
  assert.notEqual(r.verdict, 'good')
  assert.match(r.tip, /viên ngọc|đáy|ngọc/)
})

const nihao = buildTarget('你好', 'nǐ hǎo')
const word = (a: [number, number][], b: [number, number][], gap = 80) =>
  judge(say([{ knots: a, ms: 260 }, { gap }, { knots: b, ms: 360 }]), nihao, heard)

test('你好 said as ní hǎo, apart or run together', () => {
  assert.equal(word(TONE.t2, TONE.t3).verdict, 'good')
  assert.equal(word(TONE.t2, TONE.t3, 0).verdict, 'good')
})

test('a wrong syllable is named', () => {
  const r = word(TONE.t2, TONE.t4)
  assert.equal(r.verdict, 'near') // a word is not told 'again' yet (RULES.againInWords)
  assert.equal(r.syllables[1].verdict, 'near')
  assert.ok(r.tip.startsWith('Chữ 好'), r.tip)
  assert.equal(r.syllables[0].contour.length, 16)
})

test('a neutral syllable: short is right', () => {
  const t = buildTarget('妈妈', 'māma')
  const r = judge(say([{ knots: TONE.t1, ms: 300 }, { knots: [[0, 3], [1, 2]], ms: 140, level: 0.07 }]), t, heard)
  assert.equal(r.verdict, 'good')
})

test('an accepted second reading counts', () => {
  const want: SurfSyllable[] = [{ hanzi: '', written: 'yī', spoken: 'yì', tone: 4, alt: 1 }]
  assert.equal(judge(say([{ knots: TONE.t1, ms: 400 }]), want, heard).verdict, 'good')
})

test('what cannot be heard is not wrong', () => {
  const unheard = (parts: Part[], want = bare(1), noise = 0.002) => {
    const r = judge(say(parts), want, { range: RANGE, noise })
    assert.equal(r.verdict, 'unheard', r.tip)
    assert.ok(r.tip.length > 10)
    assert.ok(r.syllables.every((s) => s.verdict === 'unheard'))
  }
  unheard([{ knots: TONE.t1, ms: 80 }])
  unheard([{ knots: TONE.t1, ms: 400, level: 0.004 }])
  unheard([{ knots: TONE.t1, ms: 400, level: 0.05 }], bare(1), 0.04)
  unheard([{ knots: TONE.t1, ms: 2600 }])
  unheard([{ knots: TONE.t1, ms: 300 }, { gap: 500 }, { knots: TONE.t4, ms: 300 }])
  unheard([{ knots: TONE.t1, ms: 140 }], bare(2, 3))
  unheard([])
})

test('an unmeasured voice: height is not held against the speaker', () => {
  const low = { lowHz: 90, highHz: 210, source: 'calibrated' as const }
  const guessed = { lowHz: 160, highHz: 330, source: 'default' as const }
  const r = judge(say([{ knots: TONE.t4, ms: 400 }], low), bare(4), { range: guessed })
  assert.notEqual(r.verdict, 'again')
})

test('words the way natives say them: half third, neutral after each tone, 3+3', () => {
  const short = (from: number, to: number) => ({ knots: [[0, from], [1, to]] as [number, number][], ms: 140, level: 0.07 })
  const check = (hanzi: string, pinyin: string, parts: Part[]) => {
    const r = judge(say(parts), buildTarget(hanzi, pinyin), heard)
    assert.equal(r.verdict, 'good', `${hanzi}: ${r.tip} ${r.syllables.map((s) => `${s.detected}${s.verdict}`)}`)
  }
  check('好看', 'hǎokàn', [{ knots: TONE.half3, ms: 240 }, { gap: 80 }, { knots: TONE.t4, ms: 340 }])
  check('喜欢', 'xǐhuan', [{ knots: TONE.half3, ms: 260 }, { gap: 80 }, short(3.2, 3.8)])
  check('爸爸', 'bàba', [{ knots: TONE.t4, ms: 260 }, { gap: 60 }, short(2, 1.4)])
  check('朋友', 'péngyou', [{ knots: TONE.t2, ms: 260 }, { gap: 40 }, short(3.8, 3)])
  check('你好', 'nǐhǎo', [{ knots: TONE.t2, ms: 240 }, { knots: TONE.t3, ms: 400 }])
  check('老师', 'lǎoshī', [{ knots: TONE.half3, ms: 240 }, { gap: 100 }, { knots: TONE.t1, ms: 340 }])
})

// ---------- the picture agrees with the words ----------
const offWave = (r: ReturnType<typeof judge>, syllables: SurfSyllable[], k: number) => {
  const wave = waveFor(syllables, k, r.syllables[k].detected)
  const line = r.syllables[k].contour.map((p) => p.y)
  const mean = line.reduce((a, v, i) => a + v - wave[i], 0) / line.length
  return { gap: gapOf(line, wave), mean, line, wave }
}
/** The same voice as the warm-up heard it, moved down (or up) by `steps` of Chao. */
const moved = (knots: [number, number][], steps: number) => knots.map(([x, y]) => [x, y + steps]) as [number, number][]

test('"Chuẩn rồi" sits on its wave even when said a step low or high', () => {
  for (const t of [1, 2, 3, 4] as const) for (const step of [-0.9, -0.5, 0, 0.5]) {
    const want = bare(t)
    const r = judge(say([{ knots: moved(TONE[`t${t}`], step), ms: 420 }]), want, heard)
    if (r.verdict !== 'good') continue
    const o = offWave(r, want, 0)
    assert.ok(Math.abs(o.mean) < 0.45, `tone ${t} step ${step}: ${o.mean.toFixed(2)} off`)
  }
  const want = buildTarget('中国', 'Zhōngguó')
  const r = judge(say([{ knots: moved(TONE.t1, -0.8), ms: 260 }, { gap: 80 }, { knots: moved(TONE.t2, -0.8), ms: 340 }]), want, heard)
  assert.equal(r.verdict, 'good', r.tip)
  for (const k of [0, 1]) assert.ok(Math.abs(offWave(r, want, k).mean) < 0.45, `syllable ${k}`)
})

test('"Thử lại" always shows a gap where the sentence says it is', () => {
  for (const said of [1, 2, 3, 4] as const) for (const t of [1, 2, 3, 4] as const) for (const step of [-0.8, 0, 0.8]) {
    const want = bare(t)
    const r = judge(say([{ knots: moved(TONE[`t${said}`], step), ms: 420 }]), want, heard)
    if (r.verdict === 'again') assert.ok(offWave(r, want, 0).gap >= VISIBLE, `said ${said} wanted ${t} step ${step}`)
  }
})

test('the wrong syllable stays off its wave while the right one sits on it', () => {
  const want = buildTarget('你好', 'nǐhǎo')
  const r = word(TONE.t2, TONE.t4)
  assert.ok(Math.abs(offWave(r, want, 0).mean) < 0.45)
  assert.ok(offWave(r, want, 1).gap >= VISIBLE)
  assert.match(r.tip, /viên ngọc|ngọc|đáy/)
})

test('a shallow third tone is drawn above the bottom of the wave', () => {
  const want = bare(3)
  const r = judge(say([{ knots: [[0, 3.2], [0.5, 2.6], [1, 3.4]], ms: 420 }]), want, heard)
  assert.notEqual(r.verdict, 'good')
  const o = offWave(r, want, 0)
  assert.ok(Math.min(...o.line) - Math.min(...o.wave) > 0.6, 'the line should not reach the pearl')
  assert.match(r.tip, /ngọc/)
})

test('a high flat voice on a falling tone is told to fall, not to start higher', () => {
  const want = bare(4)
  const r = judge(say([{ knots: TONE.t1, ms: 420 }]), want, heard)
  assert.equal(r.verdict, 'again')
  assert.match(r.tip, /đổ giọng xuống/)
  const o = offWave(r, want, 0)
  assert.ok(o.line[0] > 4, 'drawn near the true height')
  assert.ok(o.line[13] - o.wave[13] >= VISIBLE, 'and visibly above the foot of the fall')
})
