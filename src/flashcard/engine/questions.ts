import { senseGroups } from '../../lib/wordSenses'
import type {
  BuildTestInput, ClozeQuestion, ListenQuestion, MatchQuestion, MeaningQuestion, OrderQuestion, OrderTile,
  Question, Rng, TestPlan, Word, WordExample,
} from './types'
import { firstPart, shortSense } from '../../learn-ui/text'
import { shuffle } from './pick'
import { orderTiles } from './segment'

const HAN = /\p{Script=Han}/u

/** Short meaning for the match column: first sense group, first ";" part; when long, without brackets, then its first comma part. */
export function shortMeaning(w: Word): string {
  const first = senseGroups(w.meaningVi, w.pos)[0]?.text ?? w.meaningVi
  let t = firstPart(first, ';')
  if (Array.from(t).length > 16) t = shortSense(t)
  if (Array.from(t).length > 16) t = firstPart(t, ',，') || t
  return t || w.meaningVi.trim()
}

export function gradeOrder(q: OrderQuestion, picked: OrderTile[]): boolean {
  return picked.map((t) => t.text).join('') === q.answer
}

const firstPos = (w: Word) => senseGroups(w.meaningVi, w.pos)[0]?.pos ?? null
const hanChars = (s: string) => new Set(Array.from(s).filter((c) => HAN.test(c)))

/** Up to 3 cloze distractors taken from `candidates` (see types.ts). */
export function clozeDistractors(
  answer: Word,
  sentence: WordExample,
  candidates: Word[],
  sessionExamples: string[],
  rng: Rng,
): string[] {
  const segments = sentence.zh.split(answer.word)
  const others = new Set(sessionExamples.filter((z) => z !== sentence.zh))
  const answerChars = hanChars(answer.word)
  const answerPos = firstPos(answer)
  const seen = new Set<string>([answer.word])
  const tiers: string[][] = [[], [], []]
  for (const c of shuffle(candidates, rng)) {
    if (seen.has(c.word)) continue
    seen.add(c.word)
    if (sentence.zh.includes(c.word)) continue
    if (meaningsOverlap(answer, c)) continue
    if (others.has(segments.join(c.word))) continue
    const diffPos = answerPos === null || firstPos(c) !== answerPos
    const noShared = !Array.from(hanChars(c.word)).some((ch) => answerChars.has(ch))
    tiers[(diffPos ? 0 : 1) + (noShared ? 0 : 1)].push(c.word)
  }
  return [...tiers[0], ...tiers[1], ...tiers[2]].slice(0, 3)
}

/** 3 distractor words for listen/meaning: session first, then pool; `bad` filters look-alikes (relaxed if short). */
function pickWordDistractors(answer: Word, session: Word[], pool: Word[], bad: (c: Word) => boolean, hard: boolean, rng: Rng): Word[] {
  const out: Word[] = []
  const used = new Set<string>([answer.word])
  const take = (list: Word[], strict: boolean) => {
    for (const c of shuffle(list, rng)) {
      if (out.length >= 3) return
      if (used.has(c.word) || (strict && bad(c)) || (hard && meaningsOverlap(answer, c))) continue
      used.add(c.word)
      out.push(c)
    }
  }
  take(session, true)
  take(pool, true)
  take(session, false)
  take(pool, false)
  return out
}

/** Lower-cased sense fragments of a meaning ("bố, ba; cha" → bố, ba, cha). */
function senseSet(w: Word): Set<string> {
  const out = new Set<string>()
  for (const part of w.meaningVi.split(/[;,，；]/)) {
    const t = part.trim().toLowerCase()
    if (t) out.add(t)
  }
  return out
}

/** True when two words share a sense (or have the same short meaning), so they cannot sit in one question as alternatives. */
export function meaningsOverlap(a: Word, b: Word): boolean {
  if (shortMeaning(a).toLowerCase() === shortMeaning(b).toLowerCase()) return true
  const sa = senseSet(a)
  for (const t of senseSet(b)) if (sa.has(t)) return true
  return false
}

const normPinyin = (p: string) => p.trim().toLowerCase()

type SentencePlan = { kind: 'cloze'; ex: WordExample } | { kind: 'order'; ex: WordExample; tiles: string[] } | null

/** Touched words of a question, for the spacing constraint. */
const touched = (q: Question): string[] => (q.kind === 'match' ? q.words.map((w) => w.word) : [q.word.word])

/** Splits match words into groups of 3–5 (near-equal) with no two same-meaning words together; null if impossible. */
function groupMatches(ws: Word[], rng: Rng): Word[][] | null {
  if (ws.length < 3) return null
  const g = Math.ceil(ws.length / 5)
  const base = Math.floor(ws.length / g)
  const extra = ws.length % g
  const caps = Array.from({ length: g }, (_, i) => base + (i < extra ? 1 : 0))
  for (let attempt = 0; attempt < 80; attempt++) {
    const groups: Word[][] = caps.map(() => [])
    let ok = true
    // most-conflicted words first so they get a free group
    const order = shuffle(ws, rng).sort((a, b) => ws.filter((o) => meaningsOverlap(b, o)).length - ws.filter((o) => meaningsOverlap(a, o)).length)
    for (const w of order) {
      const fits = groups.map((_, i) => i).filter((i) => groups[i].length < caps[i] && !groups[i].some((o) => meaningsOverlap(w, o)))
      if (!fits.length) {
        ok = false
        break
      }
      groups[fits[Math.floor(rng() * fits.length)]].push(w)
    }
    if (ok) return groups.map((grp) => shuffle(grp, rng))
  }
  return null
}

/**
 * Orders the test: two questions touching one word ≥3 apart, no more than 2 equal kinds in a row, kinds spread
 * evenly (each step prefers the kind that is furthest behind its fair share). Best of many randomised greedy runs.
 */
function arrange(questions: Question[], rng: Rng): Question[] {
  const total = questions.length
  if (total < 2) return questions
  const info = questions.map((q) => ({ q, words: touched(q) }))
  const clash = (a: string[], b: string[]) => a.some((w) => b.includes(w))
  const kindTotal = new Map<string, number>()
  for (const q of questions) kindTotal.set(q.kind, (kindTotal.get(q.kind) ?? 0) + 1)
  let best: Question[] = questions
  let bestScore = Number.POSITIVE_INFINITY
  for (let attempt = 0; attempt < 400 && bestScore > 0; attempt++) {
    const remaining = shuffle(info, rng)
    const seq: typeof info = []
    const placed = new Map<string, number>()
    let score = 0
    while (remaining.length) {
      const t = seq.length
      const recent = seq.slice(-2)
      const sameRun = recent.length === 2 && recent[0].q.kind === recent[1].q.kind ? recent[0].q.kind : null
      let bestIdx = -1
      let bestPref = Number.NEGATIVE_INFINITY
      let bestBroken = Number.POSITIVE_INFINITY
      remaining.forEach((it, i) => {
        const spacing = recent.some((r) => clash(r.words, it.words))
        const run = sameRun === it.q.kind
        const broken = (spacing ? 10 : 0) + (run ? 1 : 0)
        const lag = ((kindTotal.get(it.q.kind) ?? 0) * (t + 1)) / total - (placed.get(it.q.kind) ?? 0)
        const pref = lag + rng() * 0.6
        if (broken < bestBroken || (broken === bestBroken && pref > bestPref)) {
          bestBroken = broken
          bestPref = pref
          bestIdx = i
        }
      })
      score += bestBroken
      const it = remaining.splice(bestIdx, 1)[0]
      placed.set(it.q.kind, (placed.get(it.q.kind) ?? 0) + 1)
      seq.push(it)
    }
    // kinds must be spread: no window of 10 with more than 5 questions of one kind
    const kinds = seq.map((x) => x.q.kind)
    for (let i = 0; i + 10 <= kinds.length; i++) {
      const c = new Map<string, number>()
      for (const k of kinds.slice(i, i + 10)) c.set(k, (c.get(k) ?? 0) + 1)
      score += Math.max(0, Math.max(...c.values()) - 5)
    }
    if (score < bestScore) {
      bestScore = score
      best = seq.map((s) => s.q)
    }
  }
  return best
}

/** Builds the whole test: every word gets exactly 2 points, one sentence-type and one word-type. */
export function buildTest(input: BuildTestInput): TestPlan {
  const { words, examples, pool, rng } = input
  const n = words.length
  const offline = !examples
  let seq = 0
  const nextId = (kind: string) => `${kind}-${++seq}`

  // 1. sentence plan per word
  const sessionZh: string[] = []
  const exOf = (w: Word) => (examples?.get(w.word) ?? []).filter((e) => e && typeof e.zh === 'string')
  for (const w of words) for (const e of exOf(w)) sessionZh.push(e.zh)

  const clozeEx = (w: Word): WordExample | null => {
    const list = exOf(w)
    for (const e of [list[1], list[0]]) if (e && e.zh.includes(w.word)) return e
    return null
  }
  const orderPlan = (w: Word): { ex: WordExample; tiles: string[] } | null => {
    const e = exOf(w)[0]
    if (!e) return null
    const tiles = orderTiles(e.zh, e.pinyin, w.word)
    if (!tiles || new Set(tiles).size < 2) return null // all tiles identical: no wrong order exists
    return { ex: e, tiles }
  }

  const plan = new Map<string, SentencePlan>()
  const optional: Word[] = [] // can be either cloze or order
  const sentenceWords: Word[] = []
  const orderOf = new Map<string, { ex: WordExample; tiles: string[] }>()
  for (const w of words) {
    const c = clozeEx(w)
    const o = orderPlan(w)
    if (o) orderOf.set(w.word, o)
    if (c && o) {
      optional.push(w)
      sentenceWords.push(w)
    } else if (c) {
      plan.set(w.word, { kind: 'cloze', ex: c })
      sentenceWords.push(w)
    } else if (o) {
      plan.set(w.word, { kind: 'order', ex: o.ex, tiles: o.tiles })
      sentenceWords.push(w)
    } else plan.set(w.word, null)
  }
  const forcedOrder = [...plan.values()].filter((p) => p?.kind === 'order').length
  const orderTarget = Math.max(forcedOrder, Math.round(sentenceWords.length * 0.3))
  let needOrder = Math.max(0, orderTarget - forcedOrder)
  for (const w of shuffle(optional, rng)) {
    if (needOrder > 0) {
      const o = orderOf.get(w.word)!
      plan.set(w.word, { kind: 'order', ex: o.ex, tiles: o.tiles })
      needOrder--
    } else plan.set(w.word, { kind: 'cloze', ex: clozeEx(w)! })
  }

  // 2. word-type slots: each sentence word needs 1, every other word 2 different kinds
  const noSentence = words.filter((w) => !plan.get(w.word))
  const slots = n + noSentence.length
  let matchRows = Math.round(slots / 2)
  if (matchRows < 3) matchRows = 0
  const rest = slots - matchRows
  const listenN = Math.ceil(rest / 2) - (rng() < 0.5 && rest % 2 === 1 ? 1 : 0)
  const remaining: Record<'match' | 'listen' | 'meaning', number> = { match: matchRows, listen: listenN, meaning: rest - listenN }
  const kindsOf = new Map<string, Array<'match' | 'listen' | 'meaning'>>()
  const take = (w: Word, count: number) => {
    const order = shuffle(['match', 'listen', 'meaning'] as const, rng).sort((a, b) => remaining[b] - remaining[a])
    const picked = order.filter((k) => remaining[k] > 0).slice(0, count)
    for (const k of picked) remaining[k]--
    kindsOf.set(w.word, picked)
  }
  for (const w of shuffle(noSentence, rng)) take(w, 2)
  for (const w of shuffle(words.filter((x) => plan.get(x.word)), rng)) take(w, 1)

  // 3. build the questions
  const questions: Question[] = []
  const sessionOthers = (w: Word) => words.filter((x) => x.word !== w.word)
  const poolOthers = (w: Word) => pool.filter((x) => x.word !== w.word)

  for (const w of words) {
    const p = plan.get(w.word)
    if (!p) continue
    if (p.kind === 'cloze') {
      const segments = p.ex.zh.split(w.word)
      let distract = clozeDistractors(w, p.ex, sessionOthers(w), sessionZh, rng)
      if (distract.length < 3) {
        const more = clozeDistractors(w, p.ex, poolOthers(w).filter((x) => !distract.includes(x.word)), sessionZh, rng)
        distract = [...distract, ...more].slice(0, 3)
      }
      const q: ClozeQuestion = {
        id: nextId('cloze'), kind: 'cloze', points: 1, word: w, sentence: p.ex, segments,
        options: shuffle([w.word, ...distract], rng), answer: w.word,
      }
      questions.push(q)
    } else {
      const qid = nextId('order')
      const answer = p.tiles.join('')
      const mk = (arr: string[]) => arr.map((text, i): OrderTile => ({ id: `${qid}-t${i}`, text }))
      let order = shuffle(p.tiles.map((_, i) => i), rng)
      for (let t = 0; t < 20 && order.map((i) => p.tiles[i]).join('') === answer; t++) order = shuffle(order, rng)
      if (order.map((i) => p.tiles[i]).join('') === answer) order = order.slice(1).concat(order[0]) // rotate; tiles are not all identical
      if (order.map((i) => p.tiles[i]).join('') === answer) order = order.slice().reverse()
      const tiles = mk(order.map((i) => p.tiles[i]))
      const q: OrderQuestion = { id: qid, kind: 'order', points: 1, word: w, sentence: p.ex, tiles, answer }
      questions.push(q)
    }
  }

  // word-type: match groups, listen, meaning
  let matchWords = words.filter((w) => kindsOf.get(w.word)?.includes('match'))
  let groups: Word[][] = []
  while (matchWords.length) {
    const found = groupMatches(matchWords, rng)
    if (found) {
      groups = found
      break
    }
    // Cannot be split without two same-meaning words sharing a question: turn the worst offender into another kind.
    const conflicts = (w: Word) => matchWords.filter((o) => o !== w && meaningsOverlap(w, o)).length
    const worst = matchWords.reduce((x, y) => (conflicts(y) > conflicts(x) ? y : x))
    const ks = kindsOf.get(worst.word)!
    const alt = (['listen', 'meaning'] as const).filter((k) => !ks.includes(k))
    kindsOf.set(worst.word, [...ks.filter((k) => k !== 'match'), alt[Math.floor(rng() * alt.length)]])
    matchWords = matchWords.filter((w) => w !== worst)
  }
  for (const ws of groups) {
    const idx = ws.map((_, i) => i)
    const q: MatchQuestion = {
      id: nextId('match'), kind: 'match', points: ws.length, words: ws,
      hanziOrder: shuffle(idx, rng), pinyinOrder: shuffle(idx, rng), meaningOrder: shuffle(idx, rng),
      meanings: ws.map(shortMeaning),
    }
    questions.push(q)
  }
  for (const w of words) {
    const ks = kindsOf.get(w.word) ?? []
    if (ks.includes('listen')) {
      const d = pickWordDistractors(w, sessionOthers(w), poolOthers(w), (c) => normPinyin(c.pinyin) === normPinyin(w.pinyin) || meaningsOverlap(w, c), false, rng)
      const q: ListenQuestion = { id: nextId('listen'), kind: 'listen', points: 1, word: w, options: shuffle([w, ...d], rng) }
      questions.push(q)
    }
    if (ks.includes('meaning')) {
      const d = pickWordDistractors(w, sessionOthers(w), poolOthers(w), (c) => c.meaningVi.trim() === w.meaningVi.trim(), true, rng)
      const q: MeaningQuestion = { id: nextId('meaning'), kind: 'meaning', points: 1, word: w, options: shuffle([w, ...d], rng) }
      questions.push(q)
    }
  }

  const ordered = arrange(questions, rng)
  return { questions: ordered, total: ordered.reduce((s, q) => s + q.points, 0), offline }
}
