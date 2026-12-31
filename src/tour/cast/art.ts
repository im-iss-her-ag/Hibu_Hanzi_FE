import { CAST_META } from './meta'

// Addresses only: a picture is downloaded when it is first shown.
const URLS = import.meta.glob<string>('./img/*.svg', { eager: true, query: '?url', import: 'default' })

export interface CastPicture {
  open: string
  /** Closed eyes; the same picture for things without eyes. */
  shut: string
  /** Width divided by height. */
  ratio: number
  /** Where the ground is, as a part of the height. */
  foot: number
  blink: boolean
}

export function castPicture(key: string): CastPicture | null {
  const m = CAST_META[key]
  if (!m) return null
  const open = URLS[`./img/${m.file}.svg`]
  return { open, shut: m.blink ? URLS[`./img/${m.file}-z.svg`] : open, ratio: m.w / m.h, foot: m.foot, blink: m.blink }
}

/** A steady number in [0, 1) for a character, so that neighbours never breathe in step. */
export const castBeat = (key: string) => ((key.codePointAt(0)! * 0.6180339887) % 1)
