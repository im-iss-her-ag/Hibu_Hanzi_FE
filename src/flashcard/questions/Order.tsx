import { useEffect, useRef, useState } from 'react'
import type { OrderQuestion, OrderTile } from '../engine/types'
import { gradeOrder } from '../engine/questions'
import { SentenceBlock, type QuestionProps } from '../shared'

export function Order({ q, onResolve, paused }: QuestionProps<OrderQuestion>) {
  const [placed, setPlaced] = useState<OrderTile[]>([])
  const [result, setResult] = useState<boolean | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const focusId = useRef<string | null>(null)
  const done = result !== null
  const placedIds = new Set(placed.map((t) => t.id))
  const full = placed.length === q.tiles.length

  // A tile that moves between rows is a new button: hand focus to it so keyboard users keep their place.
  useEffect(() => {
    const id = focusId.current
    if (!id) return
    focusId.current = null
    // Everything placed: the next sensible target is "Kiểm tra", not the tile that was just moved.
    if (placed.length === q.tiles.length) {
      root.current?.querySelector<HTMLElement>('.fc-check')?.focus({ preventScroll: true })
      return
    }
    root.current?.querySelector<HTMLElement>(`[data-tile="${id}"]`)?.focus({ preventScroll: true })
  }, [placed, q.tiles.length])

  const add = (t: OrderTile) => {
    if (done || paused) return
    focusId.current = t.id
    setPlaced((p) => [...p, t])
  }
  const remove = (t: OrderTile) => {
    if (done) return
    focusId.current = t.id
    setPlaced((p) => p.filter((x) => x.id !== t.id))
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
        {placed.length === 0 && <span className="fc-placeholder">Chạm các mảnh bên dưới để ghép câu</span>}
        {placed.map((t) => (
          <button key={t.id} type="button" data-tile={t.id} className="fc-tile is-placed" lang="zh" disabled={done} onClick={() => remove(t)}>
            {t.text}
          </button>
        ))}
      </div>
      <div className="fc-pool" role="group" aria-label="Các mảnh câu">
        {q.tiles.map((t) =>
          placedIds.has(t.id) ? (
            <span key={t.id} className="fc-tile fc-tile-ghost" aria-hidden="true" lang="zh">{t.text}</span>
          ) : (
            <button key={t.id} type="button" data-tile={t.id} className="fc-tile" lang="zh" disabled={done} onClick={() => add(t)}>
              {t.text}
            </button>
          ),
        )}
      </div>
      {!done && (
        <button type="button" className="fc-btn fc-btn-primary fc-check" disabled={!full} onClick={check}>
          Kiểm tra
        </button>
      )}
      {done && <SentenceBlock ex={q.sentence} />}
    </div>
  )
}
