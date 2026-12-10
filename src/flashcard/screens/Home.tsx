import { useMemo } from 'react'
import { Shuffle, Check } from 'lucide-react'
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

export function Home({ words, store, onLevel, onStartPhase, onRandom }: Props) {
  const level = store.level
  const phases = useMemo(() => buildPhases(words, level), [words, level])
  const suggested = phases.find((p) => !phasePassed(store.phases[p.key]))?.index ?? null
  const passed = phases.filter((p) => phasePassed(store.phases[p.key])).length

  return (
    <div className="fc-wrap fc-wide">
      <div className="fc-home-head">
        <h1 className="fc-h1">Flashcard</h1>
        <div className="fc-levels" role="group" aria-label="Chọn cấp HSK">
          {FLASH_LEVELS.map((l) => (
            <button key={l} type="button" className="fc-level" aria-pressed={level === l} onClick={() => onLevel(l)}>
              HSK {l}
            </button>
          ))}
        </div>
      </div>

      <button type="button" className="fc-random" onClick={onRandom} disabled={phases.length === 0}>
        <Shuffle size={22} aria-hidden="true" />
        <span className="fc-random-text">
          <strong>Ngẫu nhiên 20 từ</strong>
          <small>Ưu tiên từ hay sai và từ chưa học</small>
        </span>
      </button>

      {phases.length > 0 && (
        <p className="fc-sub">
          {passed}/{phases.length} phase đạt từ {PASS_PERCENT}% trở lên
        </p>
      )}

      {phases.length === 0 ? (
        <p className="fc-empty">Chưa có từ nào cho cấp này.</p>
      ) : (
        <ul className="fc-phase-grid">
          {phases.map((p) => {
            const rec = store.phases[p.key]
            const ok = phasePassed(rec)
            return (
              <li key={p.key}>
                <button
                  type="button"
                  className={`fc-phase${p.index === suggested ? ' is-suggested' : ''}${ok ? ' is-passed' : ''}`}
                  onClick={() => onStartPhase(p)}
                  aria-label={`Phase ${p.index}, ${p.words.length} từ, ${rec ? `điểm cao nhất ${rec.best}%` : 'chưa học'}${p.index === suggested ? ', gợi ý học tiếp' : ''}`}
                >
                  <span className="fc-phase-name">Phase {p.index}</span>
                  <span className="fc-phase-count">{p.words.length} từ</span>
                  <span className="fc-phase-state">
                    {rec ? (
                      <>
                        {ok && <Check size={14} aria-hidden="true" />}
                        {rec.best}%
                      </>
                    ) : (
                      'Chưa học'
                    )}
                  </span>
                  {p.index === suggested && <span className="fc-phase-tag">Học tiếp</span>}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
