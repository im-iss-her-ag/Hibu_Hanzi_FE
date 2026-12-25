// Nhẫn Giả Lộ Liễu hides in the strokes of the character being studied, and blinks. Tapping the eyes is how he is met
// (unlock.ts, 58). They come only to somebody who has learnt 秘密, open now and then, and never while writing.
import { useEffect, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { sfx } from '../../../motion/sfx'
import { cachedStrokeData } from '../../../utils/strokeData'
import { openWriting } from '../book/open'
import { note } from '../deeds'
import './eyes.css'

const NINJA = 58
const FIRST_MS = 4000
const OPEN_MS = 3600
const SHUT_MS = 7000
const CAUGHT_MS = 800
/** The square around the glyph leaves this much on each side (HanziWriterCanvas). */
const PAD = 0.11

/** Where a stroke lies flattest for longest, so that both eyes are on it; in percent of the square. */
function hideout(hanzi: string): { x: number; y: number } | null {
  let best: { flat: number; x: number; y: number } | null = null
  for (const m of cachedStrokeData(hanzi)?.medians ?? []) {
    for (let i = 1; i < m.length; i++) {
      const [ax, ay] = m[i - 1]
      const [bx, by] = m[i]
      const flat = Math.abs(bx - ax) - 2 * Math.abs(by - ay)
      if (!best || flat > best.flat) best = { flat, x: (ax + bx) / 2, y: (ay + by) / 2 }
    }
  }
  const at = (v: number) => (PAD + (v / 1024) * (1 - 2 * PAD)) * 100
  return best && { x: at(best.x), y: at(900 - best.y) }
}

export default function Eyes({ hanzi }: { hanzi: string }) {
  const [spot, setSpot] = useState<{ box: Element; x: number; y: number } | null>(null)
  const [state, setState] = useState<'shut' | 'open' | 'caught'>('shut')

  useEffect(() => {
    let timer = 0
    const turn = (open: boolean, ms: number) => {
      timer = window.setTimeout(() => {
        // Found again each time: the square may have been drawn anew, or be in use for writing.
        const box = document.querySelector('.main-col .st-tianzige[data-mode="display"]')
        const at = open && !document.hidden && box ? hideout(hanzi) : null
        if (at) setSpot({ box: box!, ...at })
        setState(at ? 'open' : 'shut')
        turn(!at, at ? OPEN_MS : SHUT_MS)
      }, ms)
    }
    turn(true, FIRST_MS)
    return () => window.clearTimeout(timer)
  }, [hanzi])

  useEffect(() => {
    if (state !== 'caught') return
    const t = window.setTimeout(() => {
      note({ found: true })
      openWriting(NINJA)
    }, CAUGHT_MS)
    return () => window.clearTimeout(t)
  }, [state])

  if (!spot || !spot.box.isConnected) return null
  return createPortal(
    <button
      type="button"
      className="ninja-eyes"
      data-state={state}
      style={{ left: `${spot.x}%`, top: `${spot.y}%` } as CSSProperties}
      disabled={state !== 'open'}
      aria-label="Có đôi mắt trên nét chữ"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation()
        sfx.stamp()
        setState('caught')
      }}
    >
      <i /><i />
    </button>,
    spot.box,
  )
}
