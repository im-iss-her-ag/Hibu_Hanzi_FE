// The neighbours of a realm, fetched when somebody goes there: their words, their drawings, their characters.
import type { RigLook } from '../../mascot/soul/rig'
import { firstOf, type Chat, type FolkLook, type FolkRow } from '../types'
import { asLook } from './look'

/** What the dictionary says of a character: pinyin, Hán Việt, meaning. */
export interface Han { hanzi: string; pinyin: string; hanViet: string; means: string }
export interface Folk extends Han {
  id: number
  name: string
  does: string
  mood: FolkRow[3]
  hi: string
  chu: string
  idle: string
  look: RigLook
  size: number
}

const words = import.meta.glob<{ ROWS: readonly FolkRow[]; CHATS: readonly Chat[] }>('./t*.ts')
const drawings = import.meta.glob<{ DRAW: Readonly<Record<string, FolkLook>> }>('./d*.tsx')
const readings = import.meta.glob<{ HAN: string; SIGNS: string }>('./h*.ts')

const parse = (raw: string): Han[] => raw.trim().split('\n').filter(Boolean).map((line) => {
  const [hanzi, pinyin, hanViet, means] = line.split('|')
  return { hanzi, pinyin, hanViet, means }
})

export interface Village {
  /** The ten of the cast, as the dictionary has them. */
  cast: readonly Han[]
  folk: readonly Folk[]
  chats: readonly Chat[]
  /** The words that stand in the landscape. */
  signs: readonly Han[]
}
export const signOf = (v: Village, word: string): Han | undefined => v.signs.find((s) => s.hanzi === word)
const known = new Map<number, Promise<Village>>()

/** Rejects when the network is gone; asking again tries again. */
export function village(realm: number): Promise<Village> {
  const had = known.get(realm)
  if (had) return had
  const at = firstOf(realm)
  const p = Promise.all([words[`./t${realm}.ts`](), drawings[`./d${realm}.tsx`](), readings[`./h${realm}.ts`]()]).then(([{ ROWS, CHATS }, { DRAW }, { HAN, SIGNS }]): Village => {
    const han = parse(HAN)
    const of = new Map(han.map((h) => [h.hanzi, h]))
    const folk = ROWS.flatMap(([hanzi, name, does, mood, hi, chu, idle], i): Folk[] => {
      const h = of.get(hanzi)
      const look = DRAW[hanzi]
      return h && look ? [{ ...h, id: at + i, name, does, mood, hi, chu, idle, look: asLook(at + i, look), size: look.size ?? 1 }] : []
    })
    return { cast: han.slice(0, 10), folk, chats: CHATS, signs: parse(SIGNS) }
  })
  known.set(realm, p)
  p.catch(() => known.delete(realm))
  return p
}
