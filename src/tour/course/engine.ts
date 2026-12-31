/**
 * One lesson as a pure state machine. startRun() writes the whole script (all the chance happens
 * there, with the rng passed in); reduce() only walks it. Cards are written by the caller (./commit).
 */
import type { BundleCharacter, Word } from '../../core'
import { primaryReading } from '../../core/lookup'
import type { LearnData } from '../../learn/srs'
import { pinyinSyllables } from '../../utils/tone'
import type { Chapter, Lesson } from '../types'
import { shortMeaning, tooClose, wordMeaning } from './meanings'
import { isStudied, lessonProgress } from './progress'
import type { CharCard, LessonStep, Option, QuizStep, SurfStep, WordStep } from './run-types'
import { alikeScenes, SPOILS, STILL } from './scene-notes'
import { lessonWords } from './words'

/** A missed drill question comes back after this many others… */
export const RETRY_AFTER = 3
/** …and no more often than this. */
export const MAX_RETRIES = 2

/** Easy to picture: the wrong answers while the learner still knows few characters. */
export const OUTSIDERS = Array.from('猫狗鱼鸟书树手门雨风马牛羊米饭衣笔钱')
const LOOKALIKE = ['人入八', '大太天', '我找', '子字', '日月目', '水永', '山出', '见贝', '车东', '果里', '花化', '他她地', '你他']

export interface RunState {
  /** The script still to play; [0] is on screen. */
  queue: LessonStep[]
  done: number
  progress: number
  chars: string[]
  replay: boolean
  learned: string[]
  /** Wrong quiz answers per character. */
  wrongs: Record<string, number>
}

export type Action =
  | { type: 'choose'; option: number }
  | { type: 'next' }
  | { type: 'pick'; tile: number }
  | { type: 'flip' }
  | { type: 'grade'; remembered: boolean }

export interface RunInput {
  chapter: Chapter
  lesson: Lesson
  characters: ReadonlyMap<string, BundleCharacter>
  words: readonly Word[]
  learn: LearnData
  rng?: () => number
  /** false: no voice practice at the end (the microphone was refused). */
  surf?: boolean
}

export function charCard(characters: ReadonlyMap<string, BundleCharacter>, hanzi: string): CharCard {
  const c = characters.get(hanzi)
  const r = c ? primaryReading(c) : null
  const full = r?.meaningVi ?? ''
  return {
    hanzi,
    hanViet: r?.hanViet ?? '',
    pinyin: r?.pinyin ?? '',
    meaning: shortMeaning(hanzi, full),
    fullMeaning: full,
    still: STILL[hanzi] ?? null,
    spoils: SPOILS.has(hanzi),
  }
}

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const a = items.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** The tones learners miss most weigh the most. */
const HARD: Partial<Record<number, number>> = { 3: 3, 2: 2 }

/** Of the lesson's two-character words and its characters, the one with the most of the hard tones. */
export function surfTarget<T extends { hanzi: string; pinyin: string }>(candidates: readonly T[]): T | null {
  let best: T | null = null
  let top = -1
  for (const c of candidates) {
    if (!c.pinyin.trim()) continue
    const score = pinyinSyllables(c.pinyin).reduce((sum, s) => sum + (HARD[s.tone] ?? 0), 0)
    if (score > top) [best, top] = [c, score]
  }
  return best
}

export function startRun(input: RunInput): RunState {
  const { chapter, lesson, characters, words, learn } = input
  const rng = input.rng ?? Math.random
  const card = (h: string) => charCard(characters, h)

  const studied = lessonProgress(lesson, learn).learned
  const missing = lesson.chars.filter((h) => !studied.includes(h))
  const replay = missing.length === 0
  const chars = replay ? [...lesson.chars] : missing

  const at = chapter.lessons.findIndex((l) => l.id === lesson.id)
  const soFar = new Set([...chapter.lessons.slice(0, Math.max(0, at)).flatMap((l) => l.chars), ...lesson.chars])
  const mine = [...Object.keys(learn.cards), ...Object.keys(learn.known)].filter((h) => characters.has(h) && isStudied(h, learn))
  const learnedElsewhere = [...new Set(mine)].filter((h) => !lesson.chars.includes(h))
  const chapterChars = chapter.lessons.flatMap((l) => l.chars)
  const unseen = OUTSIDERS.filter((h) => characters.has(h) && !chapterChars.includes(h))

  /** Takes up to `n` from the pool into `into`, never anything too close to what is already there. */
  function take(into: string[], pool: readonly string[], n: number, veto: (h: string) => boolean = () => false) {
    for (const h of shuffle(pool, rng)) {
      if (n <= 0) return
      if (into.includes(h) || !characters.has(h) || veto(h)) continue
      const c = card(h)
      if (!c.meaning || into.some((o) => tooClose(card(o), c))) continue
      into.push(h)
      n--
    }
  }

  const sameLevel = (h: string) => {
    const level = characters.get(h)?.hsk3Level
    return learnedElsewhere.filter((x) => characters.get(x)?.hsk3Level === level)
  }

  function options(picked: string[], answer: string, text: (h: string) => string): { options: Option[]; answer: number } {
    const all = shuffle(picked, rng)
    return { options: all.map((hanzi) => ({ hanzi, text: text(hanzi) })), answer: all.indexOf(answer) }
  }

  /** Three meanings, the wrong ones from outside the lesson. */
  function guessOptions(h: string) {
    const picked = [h]
    const veto = (x: string) => lesson.chars.includes(x) || alikeScenes(h, x)
    take(picked, [...learnedElsewhere, ...unseen], 2, veto)
    take(picked, chapterChars, 3 - picked.length, veto)
    return options(picked, h, (x) => card(x).meaning)
  }

  let serial = 0
  const key = (kind: string) => `${kind}${serial++}`

  /** `met`: the lesson's characters the learner has seen by now. */
  function question(h: string, mode: QuizStep['mode'], phase: QuizStep['phase'], met: readonly string[]): QuizStep {
    const picked = [h]
    const before = sameLevel(h)
    let veto: (x: string) => boolean = () => false
    if (mode === 'scene-to-char') {
      veto = (x) => alikeScenes(h, x)
      const radical = characters.get(h)?.radical
      const looks = [...learnedElsewhere, ...met].filter((x) => (radical && characters.get(x)?.radical === radical) || LOOKALIKE.some((g) => g.includes(h) && g.includes(x)))
      take(picked, looks, 1, veto)
      take(picked, met, 3 - picked.length, veto)
    } else {
      take(picked, before.length ? before : unseen, 1)
      take(picked, met, 3 - picked.length)
    }
    take(picked, before, 4 - picked.length, veto)
    take(picked, unseen, 4 - picked.length, veto)
    const text = mode === 'scene-to-char' ? (x: string) => x : (x: string) => card(x).meaning
    return { kind: 'quiz', key: key('quiz'), phase, mode, hanzi: h, ...options(picked, h, text), chosen: null, retry: false }
  }

  const queue: LessonStep[] = [{ kind: 'open', key: key('open'), title: lesson.title }]
  const met = [...studied]
  chars.forEach((hanzi, index) => {
    const guess = { hanzi, index, total: chars.length, ...guessOptions(hanzi) }
    queue.push({ kind: 'guess', key: key('guess'), ...guess })
    queue.push({ kind: 'reveal', key: key('reveal'), ...guess, chosen: -1 })
    if (!met.includes(hanzi)) met.push(hanzi)
    if (index === 1 || index === 3) {
      const pair = [chars[index - 1], hanzi]
      for (const h of shuffle(pair, rng)) queue.push(question(h, 'char-to-meaning', 'recall', [...met]))
    }
  })

  // Drill: two rounds over all of them; a scene that tells its meaning is asked once, in either round.
  const order = shuffle(chars, rng)
  const second = shuffle(chars, rng)
  if (second.length > 1 && second[0] === order[order.length - 1]) second.push(second.shift()!)
  const mode = (h: string, round: number): QuizStep['mode'] => (STILL[h] !== undefined && order.indexOf(h) % 2 === round ? 'scene-to-char' : 'char-to-meaning')
  for (const h of order) queue.push(question(h, mode(h, 0), 'drill', met))
  for (const h of second) queue.push(question(h, mode(h, 1), 'drill', met))

  // lesson.id is 'level.chapter.lesson': words reach one HSK level past it at most.
  const built = lessonWords(words, new Set([...soFar, ...learnedElsewhere]), lesson.chars, parseInt(lesson.id, 10) + 1)
  built.forEach((w, index) => {
    const parts = Array.from(w.word)
    const extra: string[] = []
    const size = Math.min(6, Math.max(4, parts.length + 2))
    const distinct = new Set(parts)
    const need = size - parts.length
    for (const pool of [lesson.chars.filter((h) => met.includes(h)), [...soFar, ...learnedElsewhere], unseen]) {
      for (const h of shuffle(pool, rng)) if (extra.length < need && !distinct.has(h) && !extra.includes(h)) extra.push(h)
    }
    const tiles = shuffle([...parts, ...extra], rng)
    const step: WordStep = {
      kind: 'word',
      key: key('word'),
      word: w.word,
      pinyin: w.pinyin,
      hanViet: w.hanViet ?? '',
      meaning: wordMeaning(w.meaningVi),
      tiles,
      used: tiles.map(() => false),
      slots: parts.map(() => null),
      wrong: null,
      misses: 0,
      missed: false,
      solved: false,
      index,
      total: built.length,
    }
    queue.push(step)
  })

  shuffle(chars, rng).forEach((hanzi, index) => queue.push({ kind: 'book', key: key('book'), hanzi, flipped: false, index, total: chars.length }))
  if (input.surf !== false) {
    // Words first: of two equally hard ones, the word is the better ride.
    const target = surfTarget([
      ...built.filter((w) => Array.from(w.word).length === 2).map((w) => ({ hanzi: w.word, pinyin: w.pinyin, hanViet: w.hanViet ?? '', meaning: wordMeaning(w.meaningVi) })),
      ...lesson.chars.map(card).map(({ hanzi, pinyin, hanViet, meaning }) => ({ hanzi, pinyin, hanViet, meaning })),
    ])
    if (target) {
      const step: SurfStep = { kind: 'surf', key: key('surf'), ...target, learned: [] }
      queue.push(step)
    }
  }
  queue.push({ kind: 'curtain', key: key('curtain'), learned: [], words: built.map((w) => w.word) })

  return { queue, done: 0, progress: 0, chars, replay, learned: [], wrongs: {} }
}

/** The script after the screen on top is finished. */
function advance(s: RunState, rest = s.queue.slice(1), learned = s.learned): RunState {
  const top = rest[0]
  if (top?.kind === 'surf' || top?.kind === 'curtain') rest = [{ ...top, learned }, ...rest.slice(1)]
  const done = s.done + 1
  return { ...s, queue: rest, done, learned, progress: Math.max(s.progress, done / (done + rest.length - 1)) }
}

const replaceTop = (s: RunState, step: LessonStep): RunState => ({ ...s, queue: [step, ...s.queue.slice(1)] })

/** A missed drill question, further down the drill, its answers moved round. */
function withRetry(step: QuizStep, rest: LessonStep[]): LessonStep[] {
  const [base, n = '0'] = step.key.split('~')
  if (Number(n) >= MAX_RETRIES) return rest
  let drill = 0
  while (rest[drill]?.kind === 'quiz') drill++
  const size = step.options.length
  const again: QuizStep = {
    ...step,
    key: `${base}~${Number(n) + 1}`,
    options: [...step.options.slice(1), step.options[0]],
    answer: (step.answer + size - 1) % size,
    chosen: null,
    retry: true,
    remind: false,
  }
  return [...rest.slice(0, Math.min(RETRY_AFTER, drill)), again, ...rest.slice(Math.min(RETRY_AFTER, drill))]
}

const within = (i: number, n: number) => Number.isInteger(i) && i >= 0 && i < n

/** The same state object means the action did not apply to what is on screen. */
export function reduce(s: RunState, a: Action): RunState {
  const step = s.queue[0]
  switch (a.type) {
    case 'choose': {
      if (step.kind === 'guess' && within(a.option, step.options.length)) {
        const [reveal, ...rest] = s.queue.slice(1)
        return advance(s, [{ ...reveal, chosen: a.option } as LessonStep, ...rest])
      }
      if (step.kind === 'quiz' && step.chosen === null && within(a.option, step.options.length)) {
        if (a.option === step.answer) return replaceTop(s, { ...step, chosen: a.option })
        const count = (s.wrongs[step.hanzi] ?? 0) + 1
        return { ...replaceTop(s, { ...step, chosen: a.option, remind: count >= 2 }), wrongs: { ...s.wrongs, [step.hanzi]: count } }
      }
      return s
    }
    case 'next': {
      if (step.kind === 'open' || step.kind === 'reveal' || step.kind === 'surf' || (step.kind === 'word' && step.solved)) return advance(s)
      if (step.kind !== 'quiz' || step.chosen === null) return s
      const missed = step.chosen !== step.answer && step.phase === 'drill'
      return advance(s, missed ? withRetry(step, s.queue.slice(1)) : s.queue.slice(1))
    }
    case 'pick': {
      if (step.kind !== 'word' || step.solved || !within(a.tile, step.tiles.length) || step.used[a.tile]) return s
      const slot = step.slots.indexOf(null)
      if (step.tiles[a.tile] !== Array.from(step.word)[slot]) return replaceTop(s, { ...step, wrong: a.tile, misses: step.misses + 1, missed: true })
      const slots = step.slots.map((x, i) => (i === slot ? step.tiles[a.tile] : x))
      return replaceTop(s, { ...step, slots, used: step.used.map((x, i) => x || i === a.tile), wrong: null, solved: !slots.includes(null) })
    }
    case 'flip':
      return step.kind === 'book' && !step.flipped ? replaceTop(s, { ...step, flipped: true }) : s
    case 'grade':
      if (step.kind !== 'book' || !step.flipped) return s
      return advance(s, s.queue.slice(1), s.replay ? s.learned : [...s.learned, step.hanzi])
  }
}

/** Characters whose scene is on screen or comes next, for building ahead. */
export function scenesAhead(s: RunState, limit = 3): string[] {
  const out: string[] = []
  for (const step of s.queue) {
    if (step.kind !== 'guess' && step.kind !== 'reveal' && step.kind !== 'quiz') continue
    if (!out.includes(step.hanzi)) out.push(step.hanzi)
    if (out.length === limit) break
  }
  return out
}
