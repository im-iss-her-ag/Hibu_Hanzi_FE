import { useEffect, useRef, useState } from 'react'
import { addManyToReview } from '../../learn/srs'
import { TonePinyin } from '../../components/TonePinyin'
import { speakChinese } from '../../utils/speech'
import { Finale } from '../../components/seal/Finale'
import { markFor } from '../../components/seal/marks'
import { useCountUp } from '../../motion/useCountUp'
import type { PointResult, Word } from '../engine/types'
import { scorePercent } from '../engine/store'
import { shortMeaning } from '../engine/questions'
import type { SessionKind } from '../FlashcardApp'

interface Props {
  kind: SessionKind
  points: PointResult[]
  total: number
  words: Word[]
  wrong: Word[]
  hasNext: boolean
  onReviewWrong: () => void
  onRetry: () => void
  onNext: () => void
  onHome: () => void
}

function comment(pct: number): string {
  if (pct === 100) return 'Tuyệt vời, không sai chữ nào!'
  if (pct >= 80) return 'Rất tốt, bạn đã nắm chắc phần lớn các từ.'
  if (pct >= 60) return 'Khá ổn, ôn lại vài từ sai là chắc hơn.'
  return 'Cần luyện thêm, hãy ôn lại các từ sai rồi thử lại nhé.'
}

export function Result({ kind, points, total, wrong, hasNext, onReviewWrong, onRetry, onNext, onHome }: Props) {
  const right = points.filter((p) => p.correct).length
  const pct = scorePercent(points)
  const added = useRef<number | null>(null)
  const [addedN, setAddedN] = useState<number | null>(null)
  const head = useRef<HTMLHeadingElement>(null)
  // The score counts up from the moment the seal lands.
  const [landed, setLanded] = useState(false)
  const shown = useCountUp(landed ? right : 0)

  useEffect(() => {
    if (added.current === null) added.current = wrong.length ? addManyToReview(wrong.map((w) => w.word)) : 0
    setAddedN(added.current)
    head.current?.focus({ preventScroll: true })
  }, [wrong])

  return (
    <div className="fc-wrap">
      <div className="fc-score">
        <Finale kind={markFor(pct)} onLand={() => setLanded(true)} />
        <h1 className="fc-score-line" ref={head} tabIndex={-1} aria-label={`Đúng ${right} trên ${total}, ${pct}%`}>
          <span className="fc-score-num" aria-hidden="true">{shown}/{total}</span>
          <span className="fc-score-pct" aria-hidden="true">{pct}%</span>
        </h1>
        <p className="fc-score-msg">{comment(pct)}</p>
      </div>

      <div className="fc-result-actions">
        {wrong.length > 0 && (
          <button type="button" className="fc-btn fc-btn-primary" onClick={onReviewWrong}>Ôn lại từ sai</button>
        )}
        {kind !== 'wrong' && hasNext && (
          <button type="button" className={`fc-btn ${wrong.length ? '' : 'fc-btn-primary'}`} onClick={onNext}>
            {kind === 'random' ? 'Bộ ngẫu nhiên mới' : 'Chặng tiếp theo'}
          </button>
        )}
        {kind === 'random' && !hasNext && (
          <button type="button" className="fc-btn" onClick={onNext}>Bộ ngẫu nhiên mới</button>
        )}
        <button type="button" className="fc-btn" onClick={onRetry}>
          {kind === 'phase' ? 'Làm lại chặng' : kind === 'random' ? 'Làm lại bộ này' : 'Làm lại lượt này'}
        </button>
        <button type="button" className="fc-btn fc-btn-ghost" onClick={onHome}>Về danh sách chặng</button>
      </div>

      {wrong.length > 0 && addedN !== null && (
        <p className="fc-notice" role="status">
          {addedN > 0 ? `Đã thêm ${addedN} từ vào Ôn tập` : 'Các từ sai đã có sẵn trong Ôn tập'}
        </p>
      )}

      {wrong.length > 0 ? (
        <>
          <h2 className="fc-h2">Từ cần ôn ({wrong.length})</h2>
          <ul className="fc-wrong-list">
            {wrong.map((w) => (
              <li key={w.word}>
                <button type="button" className="fc-wrong" onClick={() => speakChinese(w.word, 1, w.pinyin)} aria-label={`Nghe ${w.word}`}>
                  <span className="fc-wl-han" lang="zh">{w.word}</span>
                  <span className="fc-wl-py"><TonePinyin pinyin={w.pinyin} /></span>
                  <span className="fc-wl-mean">{shortMeaning(w)}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="fc-notice">Không có từ nào sai.</p>
      )}

    </div>
  )
}
