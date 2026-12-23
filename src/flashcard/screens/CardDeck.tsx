import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from 'lucide-react'
import { TonePinyin } from '../../components/TonePinyin'
import { useSwipe } from '../../hooks/useSwipe'
import { haptic } from '../../utils/haptic'
import { useInsight, usePrefetchInsight } from '../../learn-ui/insight'
import { wordPairs } from '../../learn-ui/text'
import { Mnemonic, PartsLine } from '../../learn-ui/Insight'
import type { Word, WordExample } from '../engine/types'
import { Meanings, SpeakBtn } from '../shared'

interface Props {
  words: Word[]
  /** Examples by word; null while loading or when they failed (the card back then has no sentence). */
  examples: Map<string, WordExample[]> | null
  onFinish: () => void
  onExit: () => void
}

export function CardDeck({ words, examples, onFinish, onExit }: Props) {
  const total = words.length
  const [queue, setQueue] = useState<Word[]>(words)
  const [known, setKnown] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [notice, setNotice] = useState('')
  const card = queue[0]
  const queueRef = useRef(queue)
  queueRef.current = queue

  const answer = useCallback((remembered: boolean) => {
    const q = queueRef.current
    if (q.length === 0) return
    haptic.tap()
    setFlipped(false)
    if (remembered) {
      setKnown((k) => k + 1)
      if (q.length === 1) { setQueue([]); onFinish(); return }
      setQueue(q.slice(1))
    } else {
      setQueue([...q.slice(1), q[0]])
      setNotice('Thẻ được đưa xuống cuối xấp')
    }
  }, [onFinish])

  const flip = useCallback(() => setFlipped((f) => !f), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const t = e.target as HTMLElement | null
      // Space flips even when focus sits on "Chưa nhớ"/"Nhớ rồi" after a mouse click (otherwise Space would
      // re-press it and skip an unseen card). Other focused buttons/links keep native Space.
      const onDeckBtn = !!t?.closest('.fc-deck-actions')
      if (t && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(t.tagName) && e.key === ' ' && !onDeckBtn) return
      if (t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return
      if (e.key === ' ') { e.preventDefault(); flip() }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); answer(false) }
      else if (e.key === 'ArrowRight') { e.preventDefault(); answer(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [flip, answer])

  const swipe = useSwipe({ axis: 'x', onSwipe: (d) => answer(d === 'right') })
  // A single character gets its parts and memory aid; both are asked for while the front is shown.
  const single = card && Array.from(card.word).length === 1 ? card.word : null
  const insight = useInsight(single)
  usePrefetchInsight(queue[1]?.word)
  const pairs = card ? wordPairs(card) : null

  if (!card) return null
  const ex = examples?.get(card.word)?.[0]
  const position = Math.min(known + 1, total)

  return (
    <div className="fc-wrap">
      <div className="fc-topbar">
        <button type="button" className="fc-btn fc-btn-ghost" onClick={onExit}>
          <ArrowLeft size={18} aria-hidden="true" /> Thoát
        </button>
        <span className="fc-progress-label" aria-label={`Thẻ ${position} trên ${total}`}>{position}/{total}</span>
        <button type="button" className="fc-btn fc-btn-ghost" onClick={onFinish}>Vào kiểm tra luôn</button>
      </div>
      <div className="fc-bar" aria-hidden="true"><span style={{ transform: `scaleX(${known / total})` }} /></div>

      <div
        className={`fc-card${flipped ? ' is-flipped' : ''}${swipe.dragging ? ' is-dragging' : ''}`}
        style={swipe.offset ? { transform: `translateX(${swipe.offset}px) rotate(${swipe.offset / 40}deg)` } : undefined}
        {...swipe.bind}
        onClick={(e) => {
          const b = (e.target as HTMLElement).closest('button')
          if (!b) flip()
        }}
        key={card.word}
      >
        <div className="fc-face fc-front" inert={flipped || undefined}>
          <span className="fc-front-han" lang="zh">{card.word}</span>
          <span className="fc-front-tip">Chạm để lật</span>
        </div>
        <div className="fc-face fc-back" inert={!flipped || undefined}>
          <div className="fc-back-head">
            <span className="fc-back-han" lang="zh">{card.word}</span>
            <SpeakBtn text={card.word} pinyin={card.pinyin} />
          </div>
          <div className="fc-back-py"><TonePinyin pinyin={card.pinyin} /></div>
          {pairs ? <PartsLine terms={pairs} /> : card.hanViet && <div className="fc-back-hv">{card.hanViet}</div>}
          <Meanings word={card} />
          {single && <PartsLine terms={insight.parts} />}
          {single && <Mnemonic className="fc-tip" text={insight.mnemonic} loading={insight.loading} />}
          {ex && (
            <div className="fc-back-ex">
              <div className="fc-sent-row">
                <p className="fc-sent-zh" lang="zh">{ex.zh}</p>
                <SpeakBtn text={ex.zh} label="Nghe cả câu" />
              </div>
              <p className="fc-sent-py">{ex.pinyin}</p>
              <p className="fc-sent-vi">{ex.vi}</p>
            </div>
          )}
        </div>
      </div>

      <div className="fc-live" role="status" aria-live="polite">{notice}</div>

      <div className="fc-deck-actions">
        <button type="button" className="fc-btn fc-btn-flip" onClick={flip} aria-pressed={flipped}>
          <RotateCcw size={18} aria-hidden="true" /> {flipped ? 'Lật lại' : 'Lật thẻ'}
        </button>
        <button type="button" className="fc-btn fc-btn-again" onClick={() => answer(false)}>
          <X size={18} aria-hidden="true" /> Chưa nhớ
        </button>
        <button type="button" className="fc-btn fc-btn-primary" onClick={() => answer(true)}>
          <Check size={18} aria-hidden="true" /> Nhớ rồi
        </button>
      </div>
      <p className="fc-keys" aria-hidden="true">
        <ArrowLeft size={12} /> chưa nhớ · Space lật · nhớ rồi <ArrowRight size={12} />
      </p>
    </div>
  )
}
