import { useMemo } from 'react'
import { Check, ChevronDown, Shuffle } from 'lucide-react'
import { FLASH_LEVELS, type FlashLevel, type FlashStore, type Phase, type Word } from '../engine/types'
import { buildPhases } from '../engine/phases'
import { phasePassed, PASS_PERCENT } from '../engine/store'

interface Props {
  words: Word[]
  store: FlashStore
  onLevel: (l: FlashLevel) => void
  onStartPhase: (p: Phase) => void
  onRandom: () => void
}

/** Stretches of the path: large levels (57 chặng at HSK 6) stay scannable. */
const STRETCH = 10
const PREVIEW = 4

export function Home({ words, store, onLevel, onStartPhase, onRandom }: Props) {
  const level = store.level
  const phases = useMemo(() => buildPhases(words, level), [words, level])
  const next = phases.find((p) => !phasePassed(store.phases[p.key]))
  const passed = phases.filter((p) => phasePassed(store.phases[p.key])).length
  const stretches = useMemo(
    () => Array.from({ length: Math.ceil(phases.length / STRETCH) }, (_, i) => phases.slice(i * STRETCH, (i + 1) * STRETCH)),
    [phases],
  )

  const step = (p: Phase) => {
    const rec = store.phases[p.key]
    const ok = phasePassed(rec)
    const current = p.index === next?.index
    return (
      <li key={p.key} className={`fc-step${ok ? ' is-passed' : ''}${current ? ' is-current' : ''}`}>
        <button
          type="button"
          onClick={() => onStartPhase(p)}
          aria-label={`Chặng ${p.index}, ${p.words.length} từ, ${rec ? `điểm cao nhất ${rec.best}%` : 'chưa học'}${current ? ', gợi ý học tiếp' : ''}`}
        >
          <span className="fc-node" aria-hidden="true">{ok ? <Check size={18} /> : p.index}</span>
          <span className="fc-step-text">
            <span className="fc-step-name">Chặng {p.index}</span>
            <span className="fc-step-words" lang="zh">{p.words.slice(0, PREVIEW).map((w) => w.word).join('　')}</span>
          </span>
          {rec && <span className="fc-step-score">{rec.best}%</span>}
        </button>
      </li>
    )
  }

  return (
    <div className="fc-wrap">
      <div className="fc-home-head">
        <h1 className="fc-h1">Flashcard</h1>
        <div className="fc-levels" role="group" aria-label="Chọn cấp HSK">
          <span className="fc-levels-name" aria-hidden="true">HSK</span>
          {FLASH_LEVELS.map((l) => (
            <button key={l} type="button" className="fc-level" aria-pressed={level === l} aria-label={`HSK ${l}`} onClick={() => onLevel(l)}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {phases.length === 0 ? (
        <p className="fc-empty">Chưa có từ nào cho cấp này.</p>
      ) : (
        <>
          <div className="fc-progress">
            <p className="fc-sub">
              <b>{passed}</b>/{phases.length} chặng đạt từ {PASS_PERCENT}% trở lên
            </p>
            <div className="fc-bar" role="progressbar" aria-label={`Tiến độ HSK ${level}`} aria-valuemin={0} aria-valuemax={phases.length} aria-valuenow={passed}>
              <span style={{ transform: `scaleX(${passed / phases.length})` }} />
            </div>
          </div>

          <div className="fc-home-actions">
            {next && (
              <button type="button" className="fc-btn fc-btn-primary" onClick={() => onStartPhase(next)} data-testid="flash-continue">
                {passed === 0 && !store.phases[next.key] ? `Bắt đầu chặng ${next.index}` : `Học tiếp chặng ${next.index}`}
              </button>
            )}
            <button type="button" className={`fc-btn${next ? '' : ' fc-btn-primary'}`} onClick={onRandom} title="Ưu tiên từ hay sai và từ chưa học">
              <Shuffle size={18} aria-hidden="true" /> Ngẫu nhiên 20 từ
            </button>
          </div>

          {stretches.length === 1 ? (
            <ol className="fc-path">{phases.map(step)}</ol>
          ) : (
            stretches.map((list) => {
              const done = list.filter((p) => phasePassed(store.phases[p.key])).length
              const here = list.some((p) => p.index === (next?.index ?? 1))
              return (
                <details key={`${level}:${list[0].index}`} className="fc-stretch" open={here}>
                  <summary>
                    <span>Chặng {list[0].index}–{list[list.length - 1].index}</span>
                    <span className="fc-stretch-count">{done}/{list.length} đạt</span>
                    <ChevronDown size={16} aria-hidden="true" />
                  </summary>
                  <ol className="fc-path">{list.map(step)}</ol>
                </details>
              )
            })
          )}
        </>
      )}
    </div>
  )
}
