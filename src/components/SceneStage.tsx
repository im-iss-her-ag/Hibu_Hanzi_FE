// Tượng hình: the squid scene of one character, inside the practice square of HanziWriterCanvas, and its two controls.
import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { mountScene, type ScenePlayer } from '../scenes'
import type { useStrokeData } from '../hooks/useStrokeData'

/** still: reduced motion, the player shows one frame and there is nothing to control. */
type Phase = 'loading' | 'playing' | 'paused' | 'ended' | 'still' | 'failed'

/** "Đang tải cảnh…" only shows when the wait is longer than this. */
const SLOW_MS = 400

/** One run of the scene in `hostRef`. Nothing is loaded or built while `on` is false. */
export function useScene(on: boolean, hanzi: string, stroke: ReturnType<typeof useStrokeData>) {
  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<ScenePlayer | null>(null)
  const [state, setPhase] = useState<Phase>('loading')
  const [slow, setSlow] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const strokes = stroke.data?.strokes

  useEffect(() => {
    if (!on) return
    const timer = window.setTimeout(() => setSlow(true), SLOW_MS)
    return () => {
      window.clearTimeout(timer)
      setSlow(false)
    }
  }, [on, hanzi, attempt])

  useEffect(() => {
    const host = hostRef.current
    if (!on || !host || !strokes) return
    const abort = new AbortController()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    mountScene(host, hanzi, strokes, { signal: abort.signal, onEnd: () => setPhase('ended') }).then(
      (player) => {
        if (abort.signal.aborted) return player.destroy()
        playerRef.current = player
        player.play()
        setPhase(still ? 'still' : 'playing')
      },
      () => {
        if (!abort.signal.aborted) setPhase('failed')
      },
    )
    return () => {
      abort.abort()
      playerRef.current?.destroy()
      playerRef.current = null
      setPhase('loading')
    }
  }, [on, hanzi, strokes, attempt])

  const phase: Phase = !strokes && stroke.status === 'failed' ? 'failed' : state

  return {
    hostRef,
    phase,
    /** A frame of the scene is on screen: the plain character underneath steps aside. */
    ready: on && phase !== 'loading' && phase !== 'failed',
    /** The controls row has something to show. */
    speaks: phase === 'loading' ? slow : phase !== 'still',
    toggle() {
      const player = playerRef.current
      if (!player || phase === 'still') return
      if (phase === 'playing') {
        player.pause()
        setPhase('paused')
      } else {
        player.play()
        setPhase('playing')
      }
    },
    restart() {
      if (!playerRef.current) return
      playerRef.current.restart()
      setPhase('playing')
    },
    retry() {
      if (strokes) setAttempt((n) => n + 1)
      else stroke.retry()
    },
  }
}

type Scene = ReturnType<typeof useScene>

/** Covers the square. A tap stops or resumes; scrolling and swiping go through to the page. */
export function SceneStage({ scene, hanzi }: { scene: Scene; hanzi: string }) {
  return (
    <div
      ref={scene.hostRef}
      className="st-scene"
      role="img"
      aria-label={`Mực diễn chữ ${hanzi}`}
      aria-hidden={!scene.ready || undefined}
      data-ready={scene.ready || undefined}
      onClick={scene.toggle}
    />
  )
}

export function SceneControls({ scene }: { scene: Scene }) {
  const { phase } = scene
  if (!scene.speaks) return null
  if (phase === 'loading') return <span className="st-stroke-status">Đang tải cảnh…</span>
  if (phase === 'failed') {
    return (
      <>
        <span className="st-stroke-status">Chưa tải được cảnh</span>
        <button type="button" className="st-ctl st-ctl-text st-retry" onClick={scene.retry}>Thử lại</button>
      </>
    )
  }
  // At the end the first button takes the place of the replay button (same element, so keyboard focus stays on it).
  const ended = phase === 'ended'
  const label = ended ? 'Xem lại' : phase === 'paused' ? 'Chạy tiếp' : 'Tạm dừng'
  return (
    <>
      <button type="button" className={`st-ctl ${ended ? 'is-r' : 'is-l'}`} onClick={scene.toggle} title={label} aria-label={label}>
        {ended ? (
          <RotateCcw size={14} />
        ) : phase === 'paused' ? (
          <Play size={14} fill="currentColor" />
        ) : (
          <Pause size={14} fill="currentColor" />
        )}
      </button>
      {!ended && (
        <button type="button" className="st-ctl is-r" onClick={scene.restart} title="Xem lại" aria-label="Xem lại">
          <RotateCcw size={14} />
        </button>
      )}
    </>
  )
}
