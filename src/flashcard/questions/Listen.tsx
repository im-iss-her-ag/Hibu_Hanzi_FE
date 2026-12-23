import { useEffect, useRef, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { speakChinese } from '../../utils/speech'
import { TonePinyin } from '../../components/TonePinyin'
import type { ListenQuestion } from '../engine/types'
import { Meanings, optionClass, useOptionKeys, WordLine, type QuestionProps } from '../shared'
import { effectGap } from '../feel'

export function Listen({ q, onResolve, paused }: QuestionProps<ListenQuestion>) {
  const [picked, setPicked] = useState<string | null>(null)
  const done = picked !== null
  const spoken = useRef(false)
  const due = useRef(0)

  // The word is read out on arrival, after the sound of the last answer has finished.
  useEffect(() => {
    if (spoken.current) return
    const say = () => {
      spoken.current = true
      speakChinese(q.word.word, 1, q.word.pinyin)
    }
    const wait = effectGap()
    if (!wait) { say(); return }
    due.current = window.setTimeout(say, wait)
    return () => window.clearTimeout(due.current)
  }, [q.word])

  const pick = (i: number) => {
    if (done) return
    // Answered before the word was read: do not let it start over the verdict.
    window.clearTimeout(due.current)
    const w = q.options[i]
    setPicked(w.word)
    onResolve([{ questionId: q.id, word: q.word.word, correct: w.word === q.word.word }])
  }
  useOptionKeys(q.options.length, !paused && !done, pick)

  return (
    <div className="fc-q">
      <h2 className="fc-prompt">Nghe và chọn chữ đúng</h2>
      <div className="fc-listen">
        <button type="button" className="fc-replay" onClick={() => speakChinese(q.word.word, 1, q.word.pinyin)}>
          <Volume2 size={28} aria-hidden="true" />
          <span>Nghe lại</span>
        </button>
      </div>
      <div className="fc-options fc-options-han" role="group" aria-label="Các lựa chọn">
        {q.options.map((o, i) => {
          const cls = optionClass(done, o.word === q.word.word, o.word === picked)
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
          <Meanings word={q.word} />
        </div>
      )}
    </div>
  )
}
