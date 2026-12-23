import { useEffect, useRef, useState } from 'react'
import type { OrderQuestion, OrderTile } from '../engine/types'
import { gradeOrder } from '../engine/questions'
import { SentenceBlock, type QuestionProps } from '../shared'
import { flipChildren } from '../../motion/fx'
import { useTileDrag } from '../useTileDrag'

export function Order({ q, onResolve, paused }: QuestionProps<OrderQuestion>) {
  const [placed, setPlaced] = useState<OrderTile[]>([])
  const [result, setResult] = useState<boolean | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const focusId = useRef<string | null>(null)
  const stepped = useRef(false)
  const done = result !== null
  const placedIds = new Set(placed.map((t) => t.id))
  const full = placed.length === q.tiles.length
  const drag = useTileDrag({ root, placed, setPlaced, enabled: !done && !paused })

  // A tile that moves between rows is a new button: hand focus to it so keyboard users keep their place.
  useEffect(() => {
    const id = focusId.current
    if (!id) return
    focusId.current = null
    // Everything placed: the next sensible target is "Kiểm tra", not the tile that was just moved.
    if (placed.length === q.tiles.length && !stepped.current) {
      root.current?.querySelector<HTMLElement>('.fc-check')?.focus({ preventScroll: true })
      return
    }
    root.current?.querySelector<HTMLElement>(`[data-tile="${id}"]`)?.focus({ preventScroll: true })
  }, [placed, q.tiles.length])

  // Every move slides the tile from where it was; the others make room.
  const change = (t: OrderTile, next: (p: OrderTile[]) => OrderTile[], step = false) => {
    focusId.current = t.id
    stepped.current = step
    flipChildren(root.current, () => setPlaced(next))
  }
  const add = (t: OrderTile) => {
    if (done || paused) return
    change(t, (p) => (p.some((x) => x.id === t.id) ? p : [...p, t]))
  }
  const remove = (t: OrderTile) => {
    if (done) return
    change(t, (p) => p.filter((x) => x.id !== t.id))
  }
  const nudge = (e: React.KeyboardEvent, t: OrderTile) => {
    const way = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0
    if (!way || done || paused) return
    e.preventDefault()
    const from = placed.indexOf(t)
    const to = from + way
    if (to < 0 || to >= placed.length) return
    change(t, (p) => {
      const next = p.filter((x) => x !== t)
      next.splice(to, 0, t)
      return next
    }, true)
  }
  const check = () => {
    if (done || !full) return
    const ok = gradeOrder(q, placed)
    setResult(ok)
    onResolve([{ questionId: q.id, word: q.word.word, correct: ok }])
  }

  // Enter checks once everything is placed (Enter on a focused tile would just move it).
  useEffect(() => {
    if (paused || done || !full) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || (e.target as HTMLElement | null)?.tagName === 'BUTTON') return
      e.preventDefault()
      check()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="fc-q" ref={root}>
      <h2 className="fc-prompt">Sắp xếp thành câu đúng</h2>
      <p className="fc-hint-vi fc-target">{q.sentence.vi}</p>
      <div
        className={`fc-answer-row${done ? (result ? ' is-correct' : ' is-wrong') : ''}`}
        aria-label="Câu của bạn"
        role="group"
      >
        {placed.length === 0 && <span className="fc-placeholder">Chạm hoặc kéo các mảnh bên dưới để ghép câu</span>}
        {placed.map((t) => (
          <button
            key={t.id}
            type="button"
            data-tile={t.id}
            data-flip={t.id}
            className={`fc-tile is-placed${drag.dragId === t.id ? ' is-hole' : ''}`}
            lang="zh"
            disabled={done}
            aria-keyshortcuts="ArrowLeft ArrowRight"
            onPointerDown={(e) => drag.onPointerDown(e, t)}
            onKeyDown={(e) => nudge(e, t)}
            onClick={(e) => { if (!drag.wasDrag(e)) remove(t) }}
          >
            {t.text}
          </button>
        ))}
      </div>
      {/* Once graded every tile is in the answer row: no empty pool left behind. */}
      {!done && (
        <div className="fc-pool" role="group" aria-label="Các mảnh câu">
          {q.tiles.map((t) =>
            placedIds.has(t.id) ? (
              <span key={t.id} className="fc-tile fc-tile-ghost" aria-hidden="true" lang="zh">{t.text}</span>
            ) : (
              <button
                key={t.id}
                type="button"
                data-tile={t.id}
                data-flip={t.id}
                className={`fc-tile${drag.dragId === t.id ? ' is-hole' : ''}`}
                lang="zh"
                disabled={done}
                onPointerDown={(e) => drag.onPointerDown(e, t)}
                onClick={(e) => { if (!drag.wasDrag(e)) add(t) }}
              >
                {t.text}
              </button>
            ),
          )}
        </div>
      )}
      {!done && (
        <button type="button" className="fc-btn fc-btn-primary fc-check" disabled={!full} onClick={check}>
          Kiểm tra
        </button>
      )}
      {done && <SentenceBlock ex={q.sentence} />}
    </div>
  )
}
