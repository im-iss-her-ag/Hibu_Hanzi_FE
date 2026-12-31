// One Diễn on the stage: no paper, starts on the acting, can hold on a second and go on.
import { useEffect, useRef, useState } from 'react'
import { hasScene, mountScene, type ScenePlayer } from '../../scenes'
import { cachedStrokeData, fetchStrokeData } from '../../utils/strokeData'
import './scene.css'

export interface SceneProps {
  hanzi: string
  /** Second of the acting to stop on; 'end': just before the ink flows back; null: run to the end. */
  hold?: number | 'end' | null
  /** 1 = as drawn. */
  rate?: number
  /** Cover the words the scene draws (they would give the answer away). */
  hushed?: boolean
  /** The hold was reached. */
  onHold?: () => void
  /** The ink starts to flow back into the character. */
  onBack?: () => void
  onEnd?: () => void
}

type Status = 'loading' | 'ready' | 'failed'

const stillMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

async function strokesOf(hanzi: string, signal: AbortSignal) {
  const data = cachedStrokeData(hanzi) ?? (await fetchStrokeData(hanzi, signal))
  if (!data) throw new Error('no strokes')
  return data.strokes
}

/*
 * Scenes bring their own floor and sky. On the stage the boards are the floor, so a strip of ground goes (the shadows
 * stay); a scene with a whole sky keeps it all and is framed as a painted flat. Some scenes redraw their floor on every
 * frame, hence the observer. Returns the undo: the built stage is used again on the character page.
 */
function dressForStage(box: HTMLElement) {
  const svg = box.querySelector('svg.san')
  if (!svg?.getBoundingClientRect().width) return { sky: false, undo: () => {} }
  const gone = new Set<SVGPathElement>()
  const hide = (el: SVGPathElement) => {
    el.style.display = 'none'
    gone.add(el)
  }
  /** Those of the paths that are as wide as the stage, in units of the 1024 square. */
  const measure = (paths: SVGPathElement[]) => {
    const at = svg.getBoundingClientRect()
    const k = 1024 / at.width
    return paths.flatMap((el) => {
      const r = el.getBoundingClientRect()
      const wide = (r.left - at.left) * k <= 8 && (r.right - at.left) * k >= 1016
      return wide ? [{ el, r, top: (r.top - at.top) * k, height: r.height * k }] : []
    })
  }
  const clear = (strips: ReturnType<typeof measure>) => {
    for (const { el, r, top } of strips) {
      if (top < 700) continue
      // With the strip go the little strokes drawn on it (grass, road marks).
      const marks = [...el.parentElement!.querySelectorAll<SVGPathElement>(':scope > path')].filter(
        (m) => m !== el && getComputedStyle(m).fill === 'none' && m.getBoundingClientRect().top >= r.top - 1,
      )
      marks.forEach(hide)
      hide(el)
    }
  }
  // Everything but the character's own strokes and the bubbles.
  const first = measure([...svg.querySelectorAll<SVGPathElement>(':scope > g:not(.chu, .bien, .thoai) path')])
  const sky = first.some(({ top, height }) => height >= 900 && top <= 8)
  if (sky) return { sky, undo: () => {} }
  clear(first)
  const redrawn = new MutationObserver((list) => {
    const added = list.flatMap((m) => [...m.addedNodes].flatMap((n) => (n instanceof SVGElement ? [...n.querySelectorAll('path'), ...(n instanceof SVGPathElement ? [n] : [])] : [])))
    for (const el of gone) if (!el.isConnected) gone.delete(el)
    if (added.length) clear(measure(added))
  })
  for (const layer of svg.querySelectorAll(':scope > g.sau, :scope > g.truoc')) redrawn.observe(layer, { childList: true, subtree: true })
  return {
    sky,
    undo: () => {
      redrawn.disconnect()
      for (const el of gone) el.style.display = ''
    },
  }
}

export function Scene({ hanzi, hold = null, rate = 1, hushed, onHold, onBack, onEnd }: SceneProps) {
  const host = useRef<HTMLDivElement>(null)
  const player = useRef<ScenePlayer | null>(null)
  const [status, setStatus] = useState<Status>('loading')
  const [attempt, setAttempt] = useState(0)
  const [ground, setGround] = useState(0.85)
  const [sky, setSky] = useState(false)
  const ended = useRef(false)
  // The callbacks and the wishes of the last render, for the player that arrives later.
  const now = useRef({ hold, rate, onHold, onBack, onEnd })
  now.current = { hold, rate, onHold, onBack, onEnd }

  useEffect(() => {
    const box = host.current!
    const abort = new AbortController()
    ended.current = false
    setStatus('loading')
    setSky(false)
    let undress = () => {}
    // Without movement (or without a scene) nothing will happen later: say so now, so the show goes on.
    const skipAll = () => {
      if (now.current.hold != null) now.current.onHold?.()
      else {
        now.current.onBack?.()
        now.current.onEnd?.()
      }
    }
    const failed = (error?: unknown) => {
      if (abort.signal.aborted) return
      console.warn('show: scene', hanzi, error)
      setStatus('failed')
      skipAll()
    }
    if (!hasScene(hanzi)) failed()
    else
      strokesOf(hanzi, abort.signal)
        .then((strokes) =>
          mountScene(box, hanzi, strokes, {
            signal: abort.signal,
            bare: true,
            fromScene: true,
            onHold: () => now.current.onHold?.(),
            onBack: () => now.current.onBack?.(),
            onEnd: () => {
              ended.current = true
              now.current.onEnd?.()
            },
          }),
        )
        .then((p) => {
          if (abort.signal.aborted) return p.destroy()
          player.current = p
          const dressed = dressForStage(box)
          undress = dressed.undo
          setSky(dressed.sky)
          p.holdAt(now.current.hold)
          p.speed(now.current.rate)
          setGround(p.ground)
          setStatus('ready')
          if (stillMotion()) skipAll()
          else p.play()
        }, failed)
    return () => {
      abort.abort()
      undress()
      player.current?.destroy()
      player.current = null
    }
  }, [hanzi, attempt])

  // A new hold (or none) while it stands there: go on.
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const p = player.current
    if (!p) return
    p.holdAt(hold)
    if (stillMotion()) {
      if (hold == null) {
        now.current.onBack?.()
        now.current.onEnd?.()
      }
    } else if (!ended.current) p.play()
  }, [hold])
  useEffect(() => player.current?.speed(rate), [rate])

  return (
    <div
      className="tr-show-scene"
      data-ready={status === 'ready' || undefined}
      data-hushed={hushed || undefined}
      data-sky={sky || undefined}
      style={{ '--ground': ground } as React.CSSProperties}
      // A tap jumps to where the run would stop anyway.
      onClick={() => player.current?.skip()}
    >
      <div ref={host} className="tr-show-scene-host" role="img" aria-label="Mực đang diễn" />
      {status === 'loading' && (
        <div className="tr-show-scene-wait" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}
      {status === 'failed' && (
        <div className="tr-show-scene-failed">
          <b lang="zh">{hanzi}</b>
          <p>Chưa tải được cảnh.</p>
          <button type="button" onClick={() => setAttempt((n) => n + 1)}>
            Thử lại
          </button>
        </div>
      )}
    </div>
  )
}
