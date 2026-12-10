import { useState } from 'react'
import type { ClozeQuestion } from '../engine/types'
import { SentenceBlock, useOptionKeys, type QuestionProps } from '../shared'

export function Cloze({ q, onResolve, paused }: QuestionProps<ClozeQuestion>) {
  const [picked, setPicked] = useState<string | null>(null)
  const done = picked !== null

  const pick = (i: number) => {
    if (done) return
    const text = q.options[i]
    setPicked(text)
    onResolve([{ questionId: q.id, word: q.word.word, correct: text === q.answer }])
  }
  useOptionKeys(q.options.length, !paused && !done, pick)

  return (
    <div className="fc-q">
      <h2 className="fc-prompt">Điền từ vào chỗ trống</h2>
      <p className="fc-cloze" lang="zh">
        {q.segments.map((seg, i) => (
          <span key={i}>
            {seg}
            {i < q.segments.length - 1 && (
              <span className={`fc-blank${done ? ' is-correct' : ''}`}>
                {done ? q.answer : '＿＿'}
              </span>
            )}
          </span>
        ))}
      </p>
      <p className="fc-hint-vi">{q.sentence.vi}</p>
      <div className="fc-options" role="group" aria-label="Các lựa chọn">
        {q.options.map((o, i) => {
          const cls = !done ? '' : o === q.answer ? ' is-correct' : o === picked ? ' is-wrong' : ' is-dim'
          return (
            <button key={o} type="button" className={`fc-option${cls}`} disabled={done} onClick={() => pick(i)}>
              <span className="fc-num" aria-hidden="true">{i + 1}</span>
              <span className="fc-opt-text" lang="zh">{o}</span>
            </button>
          )
        })}
      </div>
      {done && <SentenceBlock ex={q.sentence} highlight={q.word.word} />}
    </div>
  )
}
