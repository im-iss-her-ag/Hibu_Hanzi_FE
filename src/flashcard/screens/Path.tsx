import { useEffect, useMemo, useRef, type CSSProperties, type RefObject } from 'react'
import { markFor, SealMark } from '../../components/seal/SealMark'
import { inkBurst } from '../../motion/fx'
import { sfx } from '../../motion/sfx'
import { haptic } from '../../utils/haptic'
import type { FlashStore, Phase } from '../engine/types'
import { phasePassed } from '../engine/store'
import { brushStroke, dryStreak, labelSide, rows, waveAt, type Point } from '../path'

interface Props {
  list: Phase[]
  store: FlashStore
  /** 1-based index of the chặng to study next, if any. */
  current: number | undefined
  /** Keys of chặng passed for the first time since the path was last seen: they get stamped. */
  fresh: ReadonlySet<string>
  /** Half the width of the curve, px. */
  amp: number
  currentRef: RefObject<HTMLButtonElement | null>
  onStart: (p: Phase) => void
}

const PREVIEW = 4
/** The stroke reaches the next node after the seal has landed. */
const STAMP_DELAY = 200
/** Matches the seal-in keyframes: the print touches the paper at 37% of 900ms. */
const LAND_MS = 333

export function Path({ list, store, current, fresh, amp, currentRef, onStart }: Props) {
  const at = list.findIndex((p) => p.index === current)
  const { heights, centres, total } = rows(list.length, at)
  const points: Point[] = centres.map((y, i) => ({ x: waveAt(i) * amp, y }))
  const passed = list.map((p) => phasePassed(store.phases[p.key]))
  // A chặng just passed: its stroke to the next stop draws after the seal lands.
  const newStroke = list.findIndex((p) => fresh.has(p.key))

  const shape = `${amp}:${at}:${list.length}`
  const strokes = useMemo(
    () => points.slice(1).map((b, i) => ({ d: brushStroke(points[i], b), dry: dryStreak(points[i], b, i % 2 ? 1 : -1) })),
    [shape], // eslint-disable-line react-hooks/exhaustive-deps
  )
  const inked = strokes.map((_, i) => i).filter((i) => passed[i])

  const stampRef = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (newStroke < 0) return
    const t = window.setTimeout(() => {
      // Nothing to celebrate out loud when the stop sits in a folded group.
      if (!stampRef.current?.offsetParent) return
      sfx.stamp()
      haptic.stamp()
      inkBurst(stampRef.current, { count: 10, spread: 60 })
    }, STAMP_DELAY + LAND_MS)
    return () => window.clearTimeout(t)
  }, [newStroke])

  const half = amp + 20

  return (
    <div className="fc-path-box">
      <svg className="fc-stroke" width={half * 2} height={total} viewBox={`${-half} 0 ${half * 2} ${total}`} aria-hidden="true" focusable="false">
        {strokes.map((s, i) => <path key={i} className="fc-stroke-faint" d={s.d} />)}
        {inked.map((i, n) => {
          const isNew = i === newStroke
          return (
            <g key={i} className={`fc-stroke-ink${isNew ? ' is-new' : ''}`} style={{ '--n': n, '--of': inked.length } as CSSProperties}>
              <path d={strokes[i].d} />
              <path className="fc-stroke-dry" d={strokes[i].dry} />
            </g>
          )
        })}
      </svg>
      <ol className="fc-path">
        {list.map((p, i) => {
          const rec = store.phases[p.key]
          const ok = passed[i]
          const isCurrent = i === at
          const side = labelSide(i)
          const isFresh = fresh.has(p.key)
          const state = isCurrent ? ' is-current' : ok ? ' is-passed' : rec ? ' is-tried' : ''
          return (
            <li key={p.key} className={`fc-step is-${side}${state}`} style={{ height: heights[i], '--x': `${waveAt(i) * amp}px` } as CSSProperties}>
              <button
                ref={isCurrent ? currentRef : undefined}
                type="button"
                onClick={() => onStart(p)}
                aria-label={`Chặng ${p.index}, ${p.words.length} từ, ${rec ? `điểm cao nhất ${rec.best}%` : 'chưa học'}${isCurrent ? ', gợi ý học tiếp' : ''}`}
              >
                <span className="fc-node" aria-hidden="true">
                  {rec && !ok && (
                    <svg className="fc-ring" viewBox="0 0 40 40">
                      <circle cx="20" cy="20" r="18" />
                      <circle className="fc-ring-fill" cx="20" cy="20" r="18" pathLength="100" strokeDasharray={`${rec.best} 100`} />
                    </svg>
                  )}
                  {ok && !isCurrent ? (
                    <span ref={isFresh ? stampRef : undefined} className={`fc-node-seal${isFresh ? ' is-fresh' : ''}`} data-n={p.index}>
                      <SealMark kind={markFor(rec!.best)} size={52} animate={isFresh} />
                    </span>
                  ) : (
                    p.index
                  )}
                </span>
                <span className="fc-step-text">
                  <span className="fc-step-name">
                    Chặng {p.index}
                    {rec && <span className="fc-step-score">{rec.best}%</span>}
                  </span>
                  <span className="fc-step-words" lang="zh">
                    {p.words.slice(0, PREVIEW).map((w) => <span key={w.word}>{w.word}</span>)}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
