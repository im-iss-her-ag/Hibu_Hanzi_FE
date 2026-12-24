// The questions at the gate of a realm: ten, about the characters its people were born from. Pure.
import type { BundleCharacter, CharacterReading } from '../../../core'
import { primaryReading } from '../../../core/lookup'
import { shortSense } from '../../../learn-ui/text'
import { toneOf } from '../../../utils/tone'
import { ROSTER } from '../roster'
import { realmOf } from '../types'
import { lessonsOf } from '../unlock'

export const QUESTIONS = 10
export const PASS = 8
const OPTIONS = 4

/** What is asked of a character: its meaning, its Hán Việt, its sound; or, the other way round, which one it is. */
export type Ask = 'nghia' | 'hanviet' | 'pinyin' | 'chu'
const ASKS: readonly Ask[] = ['nghia', 'hanviet', 'pinyin', 'chu']
export interface Question {
  ask: Ask
  hanzi: string
  /** What stands large above the options: the character, or its meaning when the character is asked for. */
  shown: string
  options: string[]
  right: number
}

interface Known { hanzi: string; main: CharacterReading; all: BundleCharacter }
const known = (c: BundleCharacter): Known | null => {
  const main = primaryReading(c)
  return main && main.pinyin && main.hanViet && shortSense(main.meaningVi) ? { hanzi: c.hanzi, main, all: c } : null
}

const words = (s: string) => new Set(s.toLocaleLowerCase('vi').split(/[;；,，/()]/).map((x) => x.trim()).filter(Boolean))
/** Everything it can mean, so that no "wrong" option is a right one. */
const senses = (k: Known) => new Set(k.all.readings.flatMap((r) => [...words(r.meaningVi ?? '')]))
const base = (pinyin: string) => pinyin.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC')

const value = (ask: Ask, k: Known): string => (ask === 'nghia' ? shortSense(k.main.meaningVi) : ask === 'hanviet' ? k.main.hanViet! : ask === 'pinyin' ? k.main.pinyin : k.hanzi)

/** Whether `other` may stand beside `k` as a wrong answer. */
function wrongFor(ask: Ask, k: Known, other: Known): boolean {
  if (other.hanzi === k.hanzi) return false
  if (ask === 'hanviet') return !k.all.readings.some((r) => r.hanViet?.toLocaleLowerCase('vi') === other.main.hanViet!.toLocaleLowerCase('vi'))
  if (ask === 'pinyin') return !k.all.readings.some((r) => r.pinyin === other.main.pinyin)
  const mine = senses(k)
  return ![...senses(other)].some((s) => mine.has(s))
}
/** A wrong answer worth thinking about: the same sound in another tone, a character that shares a part. */
function close(ask: Ask, k: Known, other: Known): boolean {
  if (ask === 'pinyin') return base(other.main.pinyin) === base(k.main.pinyin) && toneOf(other.main.pinyin) !== toneOf(k.main.pinyin)
  if (ask === 'chu') return (k.all.parts ?? []).some((p) => p !== k.hanzi && (other.all.parts ?? []).includes(p))
  return false
}

const shuffled = <T,>(list: readonly T[], rand: () => number): T[] => {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** The characters of those met in this realm: these are asked about. */
export const askedAt = (realm: number, met: Readonly<Record<number, number>>): string[] =>
  [...new Set(ROSTER.filter((p) => met[p.id] && realmOf(p.id) === realm).flatMap((p) => lessonsOf(p.hanzi)))]

export function questions(asked: readonly string[], characters: readonly BundleCharacter[], rand: () => number = Math.random): Question[] {
  const byHan = new Map(characters.map((c) => [c.hanzi, c]))
  const pool = asked.flatMap((h) => (byHan.has(h) && known(byHan.get(h)!)) || [])
  if (!pool.length) return []
  const near = characters.flatMap((c) => ((c.hsk3Level ?? 9) <= 3 ? known(c) ?? [] : []))
  // Every character once before any comes back, and then with another question.
  const rounds = shuffled(pool, rand).flatMap((k, i) => shuffled(ASKS, rand).map((_, n) => ({ k, ask: ASKS[(i + n) % ASKS.length], n })))
  const order = rounds.sort((a, b) => a.n - b.n).slice(0, QUESTIONS)
  return shuffled(order, rand).map(({ k, ask }) => {
    const options = [value(ask, k)]
    const add = (from: readonly Known[], most: number) => {
      for (const o of from) {
        if (options.length >= most) return
        const v = value(ask, o)
        if (!options.includes(v) && wrongFor(ask, k, o)) options.push(v)
      }
    }
    const others = shuffled(near, rand)
    add(others.filter((o) => close(ask, k, o)), 2)
    add(shuffled(pool, rand), 3)
    add(others, OPTIONS)
    const mixed = shuffled(options, rand)
    return { ask, hanzi: k.hanzi, shown: ask === 'chu' ? shortSense(k.main.meaningVi) : k.hanzi, options: mixed, right: mixed.indexOf(options[0]) }
  })
}
