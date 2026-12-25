// Trốn tìm, the logic: who gets called, what a tap does, what is said, what is remembered. No React, no DOM.
import type { Placed } from './people'

export interface Han { hanzi: string; pinyin: string; hanViet: string; means: string }
/** A squid that is out, as the game needs it. */
export interface Part extends Han { id: number; mood: string; x: number }
export interface Call extends Han {
  /** The squids that make it up, in the order of the characters; none for a word of the landscape. */
  parts: readonly Part[]
}
export interface Hunt {
  calls: readonly Call[]
  at: number
  /** Who of the current call is found. */
  got: readonly number[]
  /** 0: character and sound · 1: the meaning too · 2: and which way. */
  step: number
  /** The current call is found and stamped; `next` moves on. */
  stamped: boolean
  over: boolean
}
export type Act = { type: 'tapped'; id: number } | { type: 'word'; word: string } | { type: 'hint' } | { type: 'next' }
export type News =
  | { is: 'part' | 'found'; id?: number; call: Call }
  | { is: 'wrong'; id?: number; word?: string }

export const start = (calls: readonly Call[]): Hunt => ({ calls, at: 0, got: [], step: 0, stamped: false, over: false })

export function hunt(h: Hunt, a: Act): [Hunt, News | null] {
  const call = h.calls[h.at]
  if (h.over || !call) return [h, null]
  if (a.type === 'next') {
    if (!h.stamped) return [h, null]
    return [h.at + 1 < h.calls.length ? { ...start(h.calls), at: h.at + 1 } : { ...h, over: true }, null]
  }
  if (h.stamped) return [h, null]
  if (a.type === 'hint') return [h.step < 2 ? { ...h, step: h.step + 1 } : h, null]
  if (a.type === 'word') {
    if (call.parts.length || a.word !== call.hanzi) return [h, { is: 'wrong', word: a.word }]
    return [{ ...h, stamped: true }, { is: 'found', call }]
  }
  if (!call.parts.some((p) => p.id === a.id)) return [h, { is: 'wrong', id: a.id }]
  if (h.got.includes(a.id)) return [h, null]
  const got = [...h.got, a.id]
  const done = got.length === call.parts.length
  return [{ ...h, got, stamped: done }, { is: done ? 'found' : 'part', id: a.id, call }]
}

// ---------- who is called ----------

export const ROUND = 5
/** 1 for the first round, 3 and up brings words of two characters. */
export const level = (found: number): number => 1 + Math.floor(found / ROUND)

/** Characters whose squid shows the meaning at a glance: things, animals, weather, what a body does. They go first. */
const CONCRETE = '碗爸杯床饭家口奶脑人手衣桌睡哭吃喝坐脚脸鞋眼椅嘴房裤门伤裙糖屋箱筷衫皮茶钱包店楼路酒卡篮排骑墙桥啤币布烟邮表印机章票线板铁王银石爱笑喜怕静读书听图画写字报笔唱舞戏灯照纸诗跑车汽海河湖划流泳澡冰泉鲜尾泪菜蛋鸡毛牛肉山树草果米蕉李苹刀汤象血猪虫瓜豆林叶矿牙玉爬狗晴阳夜春夏秋冬晒水'

const glosses = (m: string) => m.toLowerCase().replace(/\([^)]*\)/g, '').split(/[;,]/).map((s) => s.trim()).filter(Boolean)
/** Too alike to ask for one while the other stands around: a shared meaning, or 爷 beside 爷爷. */
export function twin(a: Han, b: Han): boolean {
  if (a.hanzi === b.hanzi) return false
  if (a.hanzi === b.hanzi + b.hanzi || b.hanzi === a.hanzi + a.hanzi) return true
  const of = glosses(b.means)
  return glosses(a.means).some((g) => of.includes(g))
}

const shuffled = <T>(list: readonly T[], roll: () => number): T[] => list.map((v) => [roll(), v] as const).sort((a, b) => a[0] - b[0]).map(([, v]) => v)

/** Down a ranked list, taking from the two ends of the land in turn, so that one has to walk. */
function alternate<T extends { x: number }>(ranked: readonly T[], n: number, roll: () => number): T[] {
  const pool = [...ranked]
  const xs = pool.map((p) => p.x).sort((a, b) => a - b)
  const mid = xs[xs.length >> 1] ?? 0
  let left = roll() < 0.5
  const out: T[] = []
  while (out.length < n && pool.length) {
    const i = pool.findIndex((p) => p.x < mid === left)
    const [p] = pool.splice(Math.max(0, i), 1)
    out.push(p)
    left = p.x >= mid
  }
  return out
}

export interface Plan {
  /** Squids found so far on this device. */
  found: number
  /** Already asked in this sitting. */
  asked: ReadonlySet<string>
  roll?: () => number
}

const neutral = (p: string) => p.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC')

/** `words`: the realm's entry of seek.words.ts. A round is five squids; a word of two takes two of them. */
export function planSquids(people: readonly Placed[], words: string, { found, asked, roll = Math.random }: Plan): Call[] {
  const out = people.map(({ who, x, spot }) => ({ hanzi: who.hanzi, pinyin: who.pinyin, hanViet: who.hanViet, means: who.means, id: who.id, mood: who.mood, cast: who.cast, x: spot?.x ?? x }))
  const of = new Map(out.map((p) => [p.hanzi, p]))
  const pairs: Call[] = []
  const used = new Set<string>()
  if (level(found) >= 3) {
    for (const entry of shuffled(words.split(';'), roll)) {
      const [head, pinyin, hanViet] = entry.split('|')
      const [hanzi, tail] = head.split('=')
      const means = tail.replace('.', '')
      const [a, b] = Array.from(hanzi).map((c) => of.get(c))
      if (pairs.length === 2 || !a || !b || asked.has(hanzi) || used.has(a.hanzi) || used.has(b.hanzi)) continue
      used.add(a.hanzi).add(b.hanzi)
      pairs.push({ hanzi, means, pinyin: pinyin ?? `${a.pinyin} ${tail === means ? b.pinyin : neutral(b.pinyin)}`, hanViet: hanViet ?? `${a.hanViet} ${b.hanViet}`, parts: [a, b] })
    }
  }
  // The cast are called by name by everybody; only the neighbours are riddles.
  const pool = out.filter((p) => !p.cast && Array.from(p.hanzi).length === 1 && !used.has(p.hanzi) && !out.some((o) => twin(p, o)))
  const rank = (p: Part) => (asked.has(p.hanzi) ? 2 : 0) + (CONCRETE.includes(p.hanzi) ? 0 : 1)
  const ranked = shuffled(pool, roll).sort((a, b) => rank(a) - rank(b))
  const ones = alternate(ranked, ROUND - pairs.length * 2, roll).map((p): Call => ({ hanzi: p.hanzi, pinyin: p.pinyin, hanViet: p.hanViet, means: p.means, parts: [p] }))
  return [...ones, ...pairs]
}

/** `at`: where each word of the landscape stands. */
export function planSigns(signs: readonly Han[], at: ReadonlyMap<string, number>, { asked, roll = Math.random }: Plan): Call[] {
  const pool = signs.flatMap((s) => (at.has(s.hanzi) ? [{ ...s, x: at.get(s.hanzi)! }] : []))
  const ranked = shuffled(pool, roll).sort((a, b) => Number(asked.has(a.hanzi)) - Number(asked.has(b.hanzi)))
  return alternate(ranked, ROUND, roll).map(({ hanzi, pinyin, hanViet, means }) => ({ hanzi, pinyin, hanViet, means, parts: [] }))
}

// ---------- what is said ----------

export function short(means: string): string {
  const s = means.replace(/\s*\([^)]*\)/g, '').split(';')[0].trim()
  return s.length > 24 ? s.split(',')[0] : s
}

export function clueFor(call: Call, step: number): string {
  if (!step) return call.parts.length > 1 ? 'Tìm hai con ghép thành từ này.' : call.parts.length ? 'Con mực nào là chữ này?' : 'Chữ này ở đâu trong cảnh?'
  if (call.parts.length > 1) return `${call.parts.map((p) => `${p.hanzi} là ${short(p.means).split(',')[0]}`).join(', ')}.`
  return `Nghĩa là “${short(call.means)}”.`
}

/** `at`: where it is across the screen, 0..1 when in sight. */
export const sideOf = (at: number | null): -1 | 0 | 1 => (at === null ? 0 : at < 0.03 ? -1 : at > 0.97 ? 1 : 0)
export const WAY = { '-1': 'Đi về bên trái.', 0: 'Đang ở ngay trước mắt đấy.', 1: 'Đi về bên phải.' } as const

/** A wrong tap: that squid says who it is, the way somebody of its temper would. */
export function whoAmI({ hanzi, means, mood }: { hanzi: string; means: string; mood: string }): string {
  const m = short(means)
  switch (mood) {
    case 'shy': return `Dạ, em là ${hanzi}, ${m} ạ.`
    case 'proud': return `Đây là ${hanzi}, ${m}. Nhớ cho kỹ.`
    case 'sleepy': case 'yawn': return `Tui là ${hanzi}… ${m}… ngủ tiếp đây.`
    case 'pout': case 'scorn': return `Nhầm rồi. ${hanzi} đây, ${m}, khác hẳn.`
    case 'sad': return `Tui là ${hanzi}, ${m} thôi. Không phải tui hả.`
    case 'cheer': case 'happy': case 'wave': return `Hú, tui là ${hanzi}, ${m} nè.`
    default: return `Tui là ${hanzi}, ${m} cơ.`
  }
}

const CAUGHT = ['Ơ, thấy nhanh thế.', 'Trốn kỹ lắm rồi mà.', 'Mắt tinh ghê.', 'Đúng tui đây.', 'Suỵt, còn mấy đứa nữa.']
export const gotcha = ({ id, hanzi, means }: Part): string => `${CAUGHT[id % CAUGHT.length]} ${hanzi} là ${short(means)}.`

/** While seeking, a label says no more than the drawing does: what it is up to, never its character. */
export const seekLabel = (who: { name: string; does: string; cast: boolean }): string => (who.cast ? who.name : `Con mực ${who.does}`)
export const seekWord = (sign: Han | undefined): string => (sign ? `Trong cảnh: ${short(sign.means)}` : 'Một vật trong cảnh')

// ---------- what is remembered ----------

export const KEY = 'hibu_muc_seek_v1'
/** "3": squids found in realm 3; "w3": words of its landscape. */
export type Tally = Record<string, number>
export function readTally(raw: string | null): Tally {
  try {
    const o: unknown = JSON.parse(raw ?? '{}')
    if (!o || typeof o !== 'object') return {}
    return Object.fromEntries(Object.entries(o).filter((e): e is [string, number] => /^w?([1-9]|10)$/.test(e[0]) && Number.isInteger(e[1]) && (e[1] as number) > 0))
  } catch {
    return {}
  }
}
export const squidsFound = (t: Tally): number => Object.entries(t).reduce((n, [k, v]) => (k.startsWith('w') ? n : n + v), 0)
export const COUNT = ['không', 'một', 'hai', 'ba', 'bốn', 'năm'] as const
