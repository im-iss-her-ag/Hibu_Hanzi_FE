import { useEffect, useRef } from 'react'
import { Volume2 } from 'lucide-react'
import { speakChinese } from '../utils/speech'
import { senseGroups, POS_LABEL } from '../lib/wordSenses'
import { TonePinyin } from '../components/TonePinyin'
import type { Word, WordExample } from './engine/types'

export function SpeakBtn({ text, pinyin, label = 'Nghe phát âm', className = '' }: { text: string; pinyin?: string; label?: string; className?: string }) {
  return (
    <button
      type="button"
      className={`fc-speak ${className}`}
      aria-label={label}
      title={label}
      onClick={(e) => {
        e.stopPropagation()
        speakChinese(text, 1, pinyin)
      }}
    >
      <Volume2 size={18} aria-hidden="true" />
    </button>
  )
}

/** Meanings grouped by part of speech, each group with its `.pos-tag` chip. */
export function Meanings({ word, className = '' }: { word: Word; className?: string }) {
  const groups = senseGroups(word.meaningVi, word.pos)
  return (
    <div className={`fc-meanings ${className}`}>
      {groups.map((g, i) => (
        <div key={i} className="fc-sense">
          {g.pos && <span className="pos-tag">{POS_LABEL[g.pos]}</span>}
          {g.text}
        </div>
      ))}
    </div>
  )
}

/** Word line: hanzi + pinyin + meaning, with a speaker. Used on feedback and result rows. */
export function WordLine({ word, meaning }: { word: Word; meaning?: string }) {
  return (
    <div className="fc-wordline">
      <span className="fc-wl-han" lang="zh">{word.word}</span>
      <span className="fc-wl-py"><TonePinyin pinyin={word.pinyin} /></span>
      {meaning && <span className="fc-wl-mean">{meaning}</span>}
      <SpeakBtn text={word.word} pinyin={word.pinyin} />
    </div>
  )
}

export function SentenceBlock({ ex, highlight }: { ex: WordExample; highlight?: string }) {
  const parts = highlight ? ex.zh.split(highlight) : [ex.zh]
  return (
    <div className="fc-sentence">
      <div className="fc-sent-row">
        <p className="fc-sent-zh" lang="zh">
          {parts.map((p, i) => (
            <span key={i}>
              {i > 0 && <mark className="fc-hl">{highlight}</mark>}
              {p}
            </span>
          ))}
        </p>
        <SpeakBtn text={ex.zh} label="Nghe cả câu" />
      </div>
      <p className="fc-sent-py">{ex.pinyin}</p>
      <p className="fc-sent-vi">{ex.vi}</p>
    </div>
  )
}

/** Keys 1..n choose an option while `enabled`. */
export function useOptionKeys(n: number, enabled: boolean, pick: (i: number) => void) {
  const cb = useRef(pick)
  useEffect(() => { cb.current = pick })
  useEffect(() => {
    if (!enabled) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const t = e.target as HTMLElement | null
      if (t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return
      const i = Number(e.key) - 1
      if (Number.isInteger(i) && i >= 0 && i < n) {
        e.preventDefault()
        cb.current(i)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [n, enabled])
}

/** The verdict on one option of a pick-one question, with its movement: pop, "no", or a late pop for the answer. */
export function optionClass(done: boolean, isAnswer: boolean, isPicked: boolean): string {
  if (!done) return ''
  if (isAnswer) return isPicked ? ' is-correct pl-pop' : ' is-correct is-shown'
  return isPicked ? ' is-wrong pl-no' : ' is-dim'
}

/** Props shared by every question component. */
export interface QuestionProps<Q> {
  q: Q
  /** Called once, when the question is finished, with its scored points. */
  onResolve: (points: import('./engine/types').PointResult[]) => void
  /** A dialog is open on top: ignore keys. */
  paused: boolean
}
