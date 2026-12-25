import { memo, useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from 'lucide-react'
import { TonePinyin } from '../../components/TonePinyin'
import { useSwipe } from '../../hooks/useSwipe'
import { haptic } from '../../utils/haptic'
import { sfx } from '../../motion/sfx'
import { useInsight, usePrefetchInsight } from '../../learn-ui/insight'
import { wordPairs } from '../../learn-ui/text'
import { Mnemonic, PartsLine } from '../../learn-ui/Insight'
import { tellMuc } from '../../mascot/bus'
import { SessionMuc } from '../../mascot/session/SessionMuc'
import type { Word, WordExample } from '../engine/types'
import { Meanings, SpeakBtn } from '../shared'
import { fling } from '../fling'
import { KinSlot } from '../../world/kin/Slot'

interface Props {
  words: Word[]
  /** Examples by word; null while loading or when they failed (the card back then has no sentence). */
  examples: Map<string, WordExample[]> | null
  onFinish: () => void
  onExit: () => void
}

/** Drag distance at which the stamp is fully inked. */
const FULL_LEAN = 110

export function CardDeck({ words, examples, onFinish, onExit }: Props) {
  const total = words.length
  const [queue, setQueue] = useState<Word[]>(words)
  const [known, setKnown] = useState(0)
  const [flipped, setFlipped] = useState(false)
  /** Counts answers: every answer deals a new card element, even when the same word comes round again. */
  const [turn, setTurn] = useState(0)
  const [notice, setNotice] = useState('')
  const card = queue[0]
  const queueRef = useRef(queue)
  queueRef.current = queue
  const deck = useRef<HTMLDivElement>(null)
  const top = useRef<HTMLDivElement>(null)
  // The last few pointer samples give the speed of the hand; `moved` keeps a drag from also counting as a tap.
  const hand = useRef({ x: 0, y: 0, moved: false, trail: [] as { x: number; t: number }[] })

  const answer = useCallback((remembered: boolean) => {
    const q = queueRef.current
    if (q.length === 0) return
    const [first, ...rest] = q
    const trail = hand.current.trail
    const a = trail[0]
    const b = trail[trail.length - 1]
    const speed = a && b && b.t > a.t ? Math.abs(b.x - a.x) / (b.t - a.t) : 0
    hand.current.trail = []
    fling(top.current, deck.current, { remembered, speed, under: !remembered })
    haptic.tap()
    sfx.paper()
    tellMuc({ type: 'answer', where: 'flash', right: remembered })
    // Updated here, not on render: a second answer in the same frame must see the next card.
    queueRef.current = remembered ? rest : [...rest, first]
    setQueue(queueRef.current)
    setFlipped(false)
    setTurn((t) => t + 1)
    if (remembered) {
      setKnown((k) => k + 1)
      setNotice('')
      if (rest.length === 0) onFinish()
    } else {
      setNotice(`Thẻ ${first.word} được đưa xuống cuối xấp`)
    }
  }, [onFinish])

  const flip = useCallback(() => {
    sfx.paper()
    setFlipped((f) => !f)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const t = e.target as HTMLElement | null
      // Space flips even when focus sits on "Chưa nhớ"/"Nhớ rồi" after a mouse click (otherwise Space would
      // re-press it and skip an unseen card). Other focused buttons/links keep native Space.
      const onDeckBtn = !!t?.closest('.fc-deck-actions')
      if (t && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(t.tagName) && e.key === ' ' && !onDeckBtn) return
      if (t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return
      if (e.key !== ' ' && e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      e.preventDefault()
      // A held key must not run through the deck.
      if (e.repeat) return
      if (e.key === ' ') flip()
      else answer(e.key === 'ArrowRight')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [flip, answer])

  const swipe = useSwipe({ axis: 'x', onSwipe: (d) => answer(d === 'right') })
  // A single character gets its parts and memory aid; both are asked for while the front is shown.
  const single = card && Array.from(card.word).length === 1 ? card.word : null
  const insight = useInsight(single)
  usePrefetchInsight(queue[1]?.word)

  if (!card) return null
  const ex = examples?.get(card.word)?.[0]
  const position = Math.min(known + 1, total)
  const dx = swipe.offset
  const lean = dx > 24 ? 'yes' : dx < -24 ? 'no' : undefined

  const sample = (e: ReactPointerEvent) => {
    const trail = hand.current.trail
    trail.push({ x: e.clientX, t: e.timeStamp })
    while (trail.length > 2 && e.timeStamp - trail[0].t > 90) trail.shift()
  }

  return (
    <div className="fc-wrap">
      <div className="fc-topbar">
        <button type="button" className="fc-btn fc-btn-ghost" onClick={onExit}>
          <ArrowLeft size={18} aria-hidden="true" /> Thoát
        </button>
        <span className="fc-progress-label" aria-label={`Thẻ ${position} trên ${total}`}>{position}/{total}</span>
        <span className="fc-topbar-end">
          <button type="button" className="fc-btn fc-btn-ghost" onClick={onFinish}>Vào kiểm tra luôn</button>
          <SessionMuc where="flash" noun="thẻ" card={turn} left={queue.length} />
        </span>
      </div>
      <div className="fc-bar fc-bar-spring" aria-hidden="true"><span style={{ transform: `scaleX(${known / total})` }} /></div>

      <div className="fc-deck" ref={deck}>
        {queue.length > 2 && <div key={`b${turn}`} className="fc-under fc-under-2" aria-hidden="true" />}
        {queue.length > 1 && <div key={`a${turn}`} className="fc-under fc-under-1" aria-hidden="true" />}
        <div
          key={turn}
          ref={top}
          className={`fc-card${flipped ? ' is-flipped' : ''}${swipe.dragging ? ' is-dragging' : ''}${turn ? ' is-dealt' : ''}`}
          style={dx ? ({ transform: `translateX(${dx}px) rotate(${dx / 18}deg)`, '--lean': dx / FULL_LEAN } as CSSProperties) : undefined}
          onPointerDown={(e) => {
            hand.current = { x: e.clientX, y: e.clientY, moved: false, trail: [] }
            sample(e)
            swipe.bind.onPointerDown(e)
          }}
          onPointerMove={(e) => {
            if (Math.abs(e.clientX - hand.current.x) > 6 && e.buttons) hand.current.moved = true
            sample(e)
            swipe.bind.onPointerMove(e)
          }}
          onPointerUp={(e) => { sample(e); swipe.bind.onPointerUp(e) }}
          onPointerCancel={swipe.bind.onPointerCancel}
          onClick={(e) => {
            const dragged = hand.current.moved && e.detail > 0
            if (!dragged && !(e.target as HTMLElement).closest('button')) flip()
          }}
        >
          <Faces card={card} flipped={flipped} ex={ex} parts={single ? insight.parts : undefined} mnemonic={insight.mnemonic} loading={insight.loading} single={!!single} />
          <span className="fc-stamp fc-stamp-yes" aria-hidden="true">Nhớ rồi</span>
          <span className="fc-stamp fc-stamp-no" aria-hidden="true">Chưa nhớ</span>
        </div>
      </div>

      <div className="fc-live" role="status" aria-live="polite">{notice}</div>

      <div className="fc-deck-actions" data-lean={lean}>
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

interface FacesProps {
  card: Word
  flipped: boolean
  ex: WordExample | undefined
  single: boolean
  parts: ReturnType<typeof useInsight>['parts'] | undefined
  mnemonic: ReturnType<typeof useInsight>['mnemonic']
  loading: boolean
}

/** Both sides of the top card. Memoised: a drag moves the card many times a second without changing what is on it. */
const Faces = memo(function Faces({ card, flipped, ex, single, parts, mnemonic, loading }: FacesProps) {
  const pairs = wordPairs(card)
  return (
    <div className="fc-turn">
      <div className="fc-face fc-front" inert={flipped || undefined}>
        <span className="fc-front-han" lang="zh">{card.word}</span>
        <span className="fc-front-tip">Chạm để lật</span>
      </div>
      <div className="fc-face fc-back" inert={!flipped || undefined}>
        <div className="fc-back-head">
          <span className="fc-back-han" lang="zh">{card.word}</span>
          <KinSlot at="card" hanzi={card.word} />
          <SpeakBtn text={card.word} pinyin={card.pinyin} />
        </div>
        <div className="fc-back-py"><TonePinyin pinyin={card.pinyin} /></div>
        {pairs ? <PartsLine terms={pairs} /> : card.hanViet && <div className="fc-back-hv">{card.hanViet}</div>}
        <Meanings word={card} />
        {single && parts && <PartsLine terms={parts} />}
        {single && <Mnemonic className="fc-tip" text={mnemonic} loading={loading} />}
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
  )
})
