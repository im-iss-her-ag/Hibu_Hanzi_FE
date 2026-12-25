// The hanzi-writer quiz on one square: the outline shown, three misses light the stroke up, a demonstration on demand
// that keeps what was already written, and a stroke placed by key for whoever cannot draw it.
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import type HanziWriter from 'hanzi-writer'
import type { StrokeData } from '../../utils/strokeData'
import { createWriter } from '../../utils/hanziWriter'

export interface InkCalls {
  right: (done: number, total: number) => void
  wrong: (missesOnStroke: number) => void
  done: () => void
}

/** `at`: which character of the word, for 爷爷 has the same one twice. */
export function useInk(host: RefObject<HTMLDivElement | null>, hanzi: string, at: number, data: StrokeData | null, size: number, calls: InkCalls) {
  const total = data?.strokes.length ?? 0
  const [done, setDone] = useState(0)
  const [showing, setShowing] = useState(false)
  const written = useRef({ at, n: 0 })
  if (written.current.at !== at) written.current = { at, n: 0 }
  const writer = useRef<HanziWriter | null>(null)
  const later = useRef(0)
  const to = useRef(calls)
  to.current = calls

  const quiz = useCallback(() => {
    writer.current?.quiz({
      showHintAfterMisses: 3,
      leniency: 1.2,
      quizStartStrokeNum: written.current.n,
      onCorrectStroke: (d) => {
        written.current.n = d.strokeNum + 1
        setDone(written.current.n)
        to.current.right(written.current.n, d.strokeNum + 1 + d.strokesRemaining)
      },
      onMistake: (d) => to.current.wrong(d.mistakesOnStroke),
      onComplete: () => to.current.done(),
    })
  }, [])

  useEffect(() => {
    const el = host.current
    setDone(written.current.n)
    setShowing(false)
    if (!el || !data || size <= 0) return
    el.textContent = ''
    const css = getComputedStyle(el)
    const colour = (name: string) => css.getPropertyValue(name).trim()
    const made = createWriter(el, hanzi, {
      width: size,
      height: size,
      padding: Math.round(size * 0.08),
      showCharacter: false,
      showOutline: true,
      delayBetweenStrokes: 220,
      drawingWidth: Math.max(6, Math.round(size / 34)),
      strokeColor: colour('--ink'),
      outlineColor: colour('--rule-strong'),
      drawingColor: colour('--ink'),
      highlightColor: colour('--seal'),
      charDataLoader: (_, loaded) => loaded(data),
    })
    writer.current = made.writer
    // Resized after the last stroke: the finished character, not the quiz again.
    if (written.current.n >= data.strokes.length) void made.writer.showCharacter({ duration: 0 })
    else quiz()
    return () => {
      window.clearTimeout(later.current)
      writer.current = null
      made.release()
    }
  }, [host, hanzi, at, data, size, quiz])

  const show = useCallback(() => {
    const w = writer.current
    if (!w) return
    window.clearTimeout(later.current)
    w.cancelQuiz()
    setShowing(true)
    void w.animateCharacter({
      onComplete: ({ canceled }) => {
        if (canceled) return
        later.current = window.setTimeout(() => {
          setShowing(false)
          void w.hideCharacter({ duration: 0 })
          quiz()
        }, 600)
      },
    })
  }, [quiz])

  const place = useCallback(() => {
    const w = writer.current
    if (!w || showing || written.current.n >= total) return
    w.cancelQuiz()
    const n = ++written.current.n
    setDone(n)
    to.current.right(n, total)
    if (n < total) quiz()
    else {
      void w.showCharacter({ duration: 0 })
      to.current.done()
    }
  }, [showing, total, quiz])

  return { done, total, showing, show, place }
}
