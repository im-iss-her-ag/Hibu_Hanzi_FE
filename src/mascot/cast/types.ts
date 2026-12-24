// One squid = one Chinese character come alive. A persona is data; its drawing and its lines live per realm in
// look/r<N>.tsx and voice/r<N>.ts and are fetched only when it is needed. The bible: docs/vu-tru-muc.md.
import type { ReactNode } from 'react'
import type { Face, SoulMood } from '../soul/rig'

export type Dot = 1 | 2 | 3 | 4 | 5
/** Vui, Năng lượng, Uy, Thương người, Khuôn phép, Lạ đời. */
export type Dna = readonly [v: Dot, n: Dot, u: Dot, t: Dot, k: Dot, l: Dot]
export type Want = 'gắn bó' | 'tiến bộ' | 'bền bỉ' | 'trật tự' | 'yên tĩnh' | 'được chú ý' | 'phiêu lưu' | 'sự thật'
export type Fear = 'cô đơn' | 'bị quên' | 'chia xa' | 'thất bại' | 'mất mặt' | 'bị chê' | 'hỗn loạn' | 'buồn tẻ'
/** The five shades of ink, from common to rare. */
export type Tier = 'thanh' | 'dam' | 'trong' | 'nong' | 'tieu'

export interface Persona {
  /** 1..100; the realm is every ten of them. 0 is Mực himself and is not in the roster. */
  id: number
  name: string
  /** The character (or word) it was born from; always in the app's own data. */
  hanzi: string
  tier: Tier
  dna: Dna
  want: Want
  fear: Fear
  /** What it calls itself and the learner. */
  me: string
  you: string
  catchphrase: string
  /** What it would never say out loud. Told only to friends. */
  secret: string
}

/** What a persona wears and how it wears the shared faces. */
export interface CastLook {
  id: number
  /** Where its one tell-tale thing sits. 'head' takes the place of hats and headbands. */
  slot: 'head' | 'eyes' | 'neck' | 'back' | 'hand' | 'around'
  /** Added to every shared face: heavier lids, sharper slant, a favourite way to look; `tempo` > 1 = quicker idle. */
  tweak: { lid?: number; slant?: number; gaze?: readonly [number, number]; tempo?: number }
  /** The one face nobody else makes (`mood: 'own'`). */
  face: Face
  /** How it sits once you are the closest of friends (`mood: 'near'`): at ease, in a way nobody else sees. */
  near: Face
  /** Behind the body / in front of everything. Same 120 x 130 box as the rig. */
  Back?: (p: LookPart) => ReactNode
  Item: (p: LookPart) => ReactNode
}
export interface LookPart {
  mood: SoulMood
  /** The right hand is free, so a held thing can be in it. */
  free: boolean
}

/** When it speaks. Two lines or more for each; `{done}` `{left}` `{due}` `{away}` `{hour}` stand for real numbers. */
export type Moment =
  | 'meet' | 'hello' | 'learned' | 'run' | 'slip' | 'slips' | 'done' | 'evening' | 'late' | 'back' | 'thrown' | 'idle'
type Lines = readonly [string, string, ...string[]]
export interface Voice extends Readonly<Record<Moment, Lines>> {
  /** What the book says about it, in the app's own neutral voice: two or three sentences. */
  readonly about: string
  /** Heard only by those it knows (3 days together): more of itself, never the secret outright. */
  readonly quen: readonly [string, string, string, ...string[]]
  /** On taking the seat over from somebody. {who} = that one's name; must also read well with "Mực". */
  readonly after: Lines
  /** Instead of `after`, when it was this very one: id -> line. The two have a history (bible, section 10). */
  readonly of?: Readonly<Record<number, string>>
  /** The one line said only to you (30 days together). */
  readonly dear: string
}

export const realmOf = (id: number) => Math.ceil(id / 10)
