import { useState } from 'react'
import { TonePinyin } from '../../components/TonePinyin'
import type { MeaningQuestion } from '../engine/types'
import { Meanings, useOptionKeys, WordLine, type QuestionProps } from '../shared'

export function MeaningPick({ q, onResolve, paused }: QuestionProps<MeaningQuestion>) {
  const [picked, setPicked] = useState<string | null>(null)
  const done = picked !== null

  const pick = (i: number) => {
    if (done) return
    const w = q.options[i]
    setPicked(w.word)
    onResolve([{ questionId: q.id, word: q.word.word, correct: w.word === q.word.word }])
  }
  useOptionKeys(q.options.length, !paused && !done, pick)

  return (
    <div className="fc-q">
      <h2 className="fc-prompt">Chọn chữ có nghĩa này</h2>
      <Meanings word={q.word} className="fc-meaning-big" />
      <div className="fc-options fc-options-han" role="group" aria-label="Các lựa chọn">
        {q.options.map((o, i) => {
          const cls = !done ? '' : o.word === q.word.word ? ' is-correct' : o.word === picked ? ' is-wrong' : ' is-dim'
          return (
            <button key={o.word} type="button" className={`fc-option fc-option-han${cls}`} disabled={done} onClick={() => pick(i)}>
              <span className="fc-num" aria-hidden="true">{i + 1}</span>
              <span className="fc-opt-text" lang="zh">
                <span className="fc-opt-han">{o.word}</span>
                {done && <span className="fc-opt-py"><TonePinyin pinyin={o.pinyin} /></span>}
              </span>
            </button>
          )
        })}
      </div>
      {done && (
        <div className="fc-reveal">
          <WordLine word={q.word} />
        </div>
      )}
    </div>
  )
}
