import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, Shuffle } from 'lucide-react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePlayPrefs } from '../../motion/prefs'
import { FLASH_LEVELS, type FlashLevel, type FlashStore, type Phase, type Word } from '../engine/types'
import { buildPhases } from '../engine/phases'
import { phasePassed, PASS_PERCENT } from '../engine/store'
import { Path } from './Path'

interface Props {
  words: Word[]
  store: FlashStore
  /** Keys of chặng passed for the first time since this screen was last open. */
  fresh: string[]
  /** Coming back from a session, as opposed to opening Flashcard. */
  back: boolean
  onFreshShown: () => void
  onLevel: (l: FlashLevel) => void
  onStartPhase: (p: Phase) => void
  onRandom: () => void
}

/** Stretches of the path: large levels (57 chặng at HSK 6) stay scannable. */
const STRETCH = 10

/** One folding group of the path. Its stops are only built once it has been open: HSK 6 has six of these. */
function Stretch({ title, count, here, children }: { title: string; count: string; here: boolean; children: () => ReactNode }) {
  const [opened, setOpened] = useState(here)
  return (
    <details className="fc-stretch" open={here} onToggle={(e) => { if (e.currentTarget.open) setOpened(true) }}>
      <summary>
        <span>{title}</span>
        <span className="fc-stretch-count">{count}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      {(opened || here) && children()}
    </details>
  )
}

export function Home({ words, store, fresh, back, onFreshShown, onLevel, onStartPhase, onRandom }: Props) {
  const level = store.level
  const phases = useMemo(() => buildPhases(words, level), [words, level])
  const next = phases.find((p) => !phasePassed(store.phases[p.key]))
  const passed = phases.filter((p) => phasePassed(store.phases[p.key])).length
  const stretches = useMemo(
    () => Array.from({ length: Math.ceil(phases.length / STRETCH) }, (_, i) => phases.slice(i * STRETCH, (i + 1) * STRETCH)),
    [phases],
  )
  const wide = useMediaQuery('(min-width: 600px)')
  const { mascot } = usePlayPrefs()
  const [freshNow, setFreshNow] = useState(() => new Set(fresh))
  const currentRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (freshNow.size) onFreshShown()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Back from a session far down the path: bring the current stop on screen. Opening Flashcard starts at the top,
  // where the main button is.
  useLayoutEffect(() => {
    if (!back) return
    const el = currentRef.current
    const root = el?.closest('.fc-root')
    if (!el || !root) return
    const r = el.getBoundingClientRect()
    const view = root.getBoundingClientRect()
    if (r.top < view.top || r.bottom > view.bottom) el.scrollIntoView({ block: 'center' })
  }, [])

  const path = (list: Phase[]) => (
    <Path
      list={list}
      store={store}
      current={next?.index}
      fresh={freshNow}
      amp={wide ? 96 : 64}
      wide={wide}
      mascot={mascot}
      currentRef={currentRef}
      onStart={onStartPhase}
    />
  )

  return (
    <div className="fc-wrap">
      <div className="fc-home-head">
        <h1 className="fc-h1">Flashcard</h1>
        <div className="fc-levels" role="group" aria-label="Chọn cấp HSK">
          <span className="fc-levels-name" aria-hidden="true">HSK</span>
          {FLASH_LEVELS.map((l) => (
            <button key={l} type="button" className="fc-level" aria-pressed={level === l} aria-label={`HSK ${l}`} onClick={() => {
              // A stamp is celebrated once, not again on coming back to its level.
              if (l !== level) setFreshNow(new Set())
              onLevel(l)
            }}>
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
            <div key={level}>{path(phases)}</div>
          ) : (
            stretches.map((list) => (
              <Stretch
                key={`${level}:${list[0].index}`}
                title={`Chặng ${list[0].index}–${list[list.length - 1].index}`}
                count={`${list.filter((p) => phasePassed(store.phases[p.key])).length}/${list.length} đạt`}
                here={list.some((p) => p.index === (next?.index ?? 1) || freshNow.has(p.key))}
              >
                {() => path(list)}
              </Stretch>
            ))
          )}
        </>
      )}
    </div>
  )
}
