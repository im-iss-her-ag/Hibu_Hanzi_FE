import { useEffect, useRef, useState } from 'react'
import { TonePinyin } from '../../components/TonePinyin'
import type { MatchQuestion, PointResult } from '../engine/types'
import { haptic } from '../../utils/haptic'
import { inkBurst } from '../../motion/fx'
import { sfx } from '../../motion/sfx'
import { whenQuiet } from '../feel'
import { SpeakBtn, type QuestionProps } from '../shared'

type Col = 'h' | 'p' | 'm'
type Sel = Partial<Record<Col, number>>

const COLS: { col: Col; title: string }[] = [
  { col: 'h', title: 'Chữ Hán' },
  { col: 'p', title: 'Pinyin' },
  { col: 'm', title: 'Nghĩa' },
]

export function Match3({ q, onResolve }: QuestionProps<MatchQuestion>) {
  const [sel, setSel] = useState<Sel>({})
  const [locked, setLocked] = useState<ReadonlySet<number>>(new Set())
  const [missed, setMissed] = useState<ReadonlySet<number>>(new Set())
  const [shake, setShake] = useState<Sel | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const unshake = useRef(0)
  useEffect(() => () => window.clearTimeout(unshake.current), [])
  const done = locked.size === q.words.length

  const order: Record<Col, number[]> = { h: q.hanziOrder, p: q.pinyinOrder, m: q.meaningOrder }

  const choose = (col: Col, wi: number) => {
    if (done || locked.has(wi)) return
    const next: Sel = { ...sel, [col]: sel[col] === wi ? undefined : wi }
    if (next.h === undefined || next.p === undefined || next.m === undefined) {
      setSel(next)
      return
    }
    // Three picked: grade.
    if (next.h === next.p && next.p === next.m) {
      haptic.tap()
      const nl = new Set(locked).add(next.h)
      whenQuiet(() => sfx.right(nl.size))
      const glyph = root.current?.querySelector(`.fc-cell-h[data-word="${next.h}"]`)
      if (glyph) inkBurst(glyph, { count: 6, spread: 46 })
      setLocked(nl)
      setSel({})
      if (nl.size === q.words.length) {
        const points: PointResult[] = q.words.map((w, i) => ({ questionId: q.id, word: w.word, correct: !missed.has(i) }))
        onResolve(points)
      }
    } else {
      haptic.error()
      whenQuiet(sfx.wrong)
      setMissed((m) => new Set(m).add(next.h as number)) // first miss only: a Set
      setShake(next)
      setSel({})
      window.clearTimeout(unshake.current)
      unshake.current = window.setTimeout(() => setShake(null), 420)
    }
  }

  // Arrow keys move focus: up/down inside a column, left/right between columns (same row).
  const onKeyDown = (e: React.KeyboardEvent) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('button[data-col]')
    if (!t || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return
    e.preventDefault()
    const ci = COLS.findIndex((c) => c.col === t.dataset.col)
    let row = Number(t.dataset.row)
    let col = ci
    if (e.key === 'ArrowUp') row -= 1
    if (e.key === 'ArrowDown') row += 1
    if (e.key === 'ArrowLeft') col -= 1
    if (e.key === 'ArrowRight') col += 1
    if (col < 0 || col >= COLS.length || row < 0 || row >= q.words.length) return
    root.current?.querySelector<HTMLElement>(`button[data-col="${COLS[col].col}"][data-row="${row}"]`)?.focus()
  }

  return (
    <div className="fc-q" ref={root}>
      <h2 className="fc-prompt">Nối chữ Hán, pinyin và nghĩa</h2>
      <p className="fc-hint-vi">Chọn một ô ở mỗi cột (thứ tự tùy ý). Đủ 3 ô sẽ được chấm.</p>
      <div className="fc-match" role="group" aria-label="Nối ba cột" onKeyDown={onKeyDown}>
        {COLS.map(({ col, title }) => (
          <div key={col} className="fc-match-col" role="group" aria-label={title}>
            <div className="fc-match-head">{title}</div>
            {order[col].map((wi, row) => {
              const w = q.words[wi]
              const isLocked = locked.has(wi)
              const isSel = sel[col] === wi
              const shaking = shake !== null && shake[col] === wi
              return (
                <button
                  key={wi}
                  type="button"
                  data-col={col}
                  data-word={wi}
                  data-row={row}
                  className={`fc-cell fc-cell-${col}${isSel ? ' is-selected' : ''}${isLocked ? ' is-locked pl-pop' : ''}${shaking ? ' is-miss pl-no' : ''}`}
                  aria-pressed={isLocked ? true : isSel}
                  disabled={isLocked}
                  onClick={() => choose(col, wi)}
                >
                  {col === 'h' && <span lang="zh">{w.word}</span>}
                  {col === 'p' && <TonePinyin pinyin={w.pinyin} />}
                  {col === 'm' && <span>{q.meanings[wi]}</span>}
                </button>
              )
            })}
          </div>
        ))}
      </div>
      {done && (
        <ul className="fc-reveal fc-match-rows">
          {q.words.map((w, i) => (
            <li key={w.word} className={`fc-wordline${missed.has(i) ? ' is-missed' : ''}`}>
              <span className="fc-wl-han" lang="zh">{w.word}</span>
              <span className="fc-wl-py"><TonePinyin pinyin={w.pinyin} /></span>
              <span className="fc-wl-mean">{q.meanings[i]}</span>
              <SpeakBtn text={w.word} pinyin={w.pinyin} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
