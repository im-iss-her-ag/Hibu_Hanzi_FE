import { useEffect, useRef, useState, useCallback } from 'react'
import type HanziWriter from 'hanzi-writer'
import { createWriter } from '../utils/hanziWriter'
import { Play, Pause, RotateCcw, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { loadStrokeTypes, getStrokeName } from '../utils/strokeNames'
import { useSlidingIndicator } from '../hooks/useSlidingIndicator'
import { useStrokeData } from '../hooks/useStrokeData'
import { haptic } from '../utils/haptic'
import { inkBurst } from '../motion/fx'
import { sfx } from '../motion/sfx'
import { hasScene, preloadScene, prepareScene } from '../scenes'
import { useSceneRunning } from '../companion/Companion'
import { SceneControls, SceneStage, useScene } from './SceneStage'
import './writing.css'

type Mode = 'display' | 'animate' | 'quiz' | 'scene'

interface HanziWriterCanvasProps {
  hanzi: string
  /** Optional fixed pixel size. By default the tianzige fills its parent (CSS var --box). */
  size?: number
  displayMode?: 'modern' | 'components'
  defaultMode?: Mode
  onCompleteQuiz?: (mistakes: number) => void
  /** True while stroke animation or write (Viết) mode is active, so parents can disable swipe. */
  onBusyChange?: (busy: boolean) => void
  /** Transform/opacity applied to a wrapper around the glyph only (swipe drag feedback); grid and controls stay put. */
  dragStyle?: React.CSSProperties
  /** The character likely to be shown after this one: its scene files are fetched ahead. */
  nextHanzi?: string
}

/** Re-renders when the <html class="dark"> flag flips so canvas colours follow the theme. */
function useDarkFlag() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    const el = document.documentElement
    const obs = new MutationObserver(() => setDark(el.classList.contains('dark')))
    obs.observe(el, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])
  return dark
}

function cssVar(el: HTMLElement, name: string, fallback: string) {
  const v = getComputedStyle(el).getPropertyValue(name).trim()
  return v || fallback
}

export function HanziWriterCanvas({
  hanzi,
  size,
  displayMode = 'modern',
  defaultMode = 'display',
  onCompleteQuiz,
  onBusyChange,
  dragStyle,
  nextHanzi,
}: HanziWriterCanvasProps) {
  const boxRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const writerRef = useRef<HanziWriter | null>(null)
  const [mode, setMode] = useState<Mode>(defaultMode)
  // A scene is only ever started by hand: another character goes back to the plain glyph.
  const [shownHanzi, setShownHanzi] = useState(hanzi)
  if (shownHanzi !== hanzi) {
    setShownHanzi(hanzi)
    if (mode === 'scene') setMode('display')
  }
  const canScene = hasScene(hanzi)
  // While a scene is on, everything under it stays as in Chữ.
  const writerMode = mode === 'scene' ? 'display' : mode
  const [isPaused, setIsPaused] = useState(false)
  const [speed, setSpeed] = useState<number>(1)
  const [liveMistakes, setLiveMistakes] = useState(0)
  const [quizResult, setQuizResult] = useState<{ mistakes: number } | null>(null)
  const [boxPx, setBoxPx] = useState(size ?? 0)

  const [currentStrokeIndex, setCurrentStrokeIndex] = useState<number>(0)
  const [strokeTypes, setStrokeTypes] = useState<Record<string, string> | null>(null)

  const dark = useDarkFlag()

  const splash = useCallback((print: HTMLSpanElement | null) => {
    if (print) inkBurst(print, { count: 8, spread: 56, colors: ['var(--seal)', 'var(--ink)'] })
  }, [])

  // Write mode, the same for the first attempt and for "Viết lại": a tick per right stroke, a buzz (no sound) for a
  // wrong one, and at the end two notes — plus a red 对 and a splash of ink when there was no mistake at all.
  const quizOptions = useCallback(
    () => ({
      showHintAfterMisses: 3,
      onCorrectStroke: (d: { strokeNum: number }) => {
        haptic.tap()
        setCurrentStrokeIndex(d.strokeNum + 1)
      },
      onMistake: (d: { totalMistakes: number }) => {
        haptic.error()
        setLiveMistakes(d.totalMistakes)
      },
      onComplete: (summary: { totalMistakes: number }) => {
        setQuizResult({ mistakes: summary.totalMistakes })
        sfx.right(1)
        onCompleteQuiz?.(summary.totalMistakes)
      },
    }),
    [onCompleteQuiz],
  )

  const busy = writerMode !== 'display'
  useEffect(() => {
    onBusyChange?.(busy)
    return () => onBusyChange?.(false)
  }, [busy, onBusyChange])

  // Stroke data arrives from a CDN. Until it is here the plain glyph holds the square; "missing" (some rare
  // radicals) and "failed" (slow or no network, with a retry) are different things and say so.
  const stroke = useStrokeData(hanzi)
  const { status, data: charData, retry } = stroke
  const scene = useScene(mode === 'scene', hanzi, stroke)
  useSceneRunning(scene.phase === 'playing')
  const noData = status === 'missing'

  // Tượng hình answers at once: while the page rests, the scene is fetched and built off screen (not while writing).
  // The short wait means flipping through characters asks for nothing.
  const sceneAhead = canScene && mode !== 'quiz'
  const sceneStrokes = charData?.strokes
  // The next character's files come only once this one is ready: on a slow line they would be in its way.
  const nextRef = useRef(nextHanzi)
  useEffect(() => {
    nextRef.current = nextHanzi
  }, [nextHanzi])
  useEffect(() => {
    if (!sceneAhead) return
    const abort = new AbortController()
    const timer = window.setTimeout(() => {
      if (!sceneStrokes) return void preloadScene(hanzi)
      void prepareScene(hanzi, { strokes: sceneStrokes, signal: abort.signal }).then(() => {
        if (nextRef.current && !abort.signal.aborted) void preloadScene(nextRef.current)
      })
    }, 100)
    return () => {
      window.clearTimeout(timer)
      abort.abort()
    }
  }, [hanzi, sceneAhead, sceneStrokes])
  useEffect(() => {
    if (noData) setMode('display')
  }, [noData])
  const needsWriter = writerMode !== 'display' || displayMode === 'components'
  const useWriter = needsWriter && !!charData
  const showStatic = !useWriter
  const waiting = writerMode !== 'display' && !charData && !noData

  // Measure the box so the writer canvas fills it exactly
  useEffect(() => {
    if (size) {
      setBoxPx(size)
      return
    }
    const el = boxRef.current
    if (!el) return
    const measure = () => setBoxPx(Math.round(el.clientWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [size])

  // Dense glyphs (龘, 爨…) overflow the grid at the default size: measure the real ink box and shrink to fit.
  const glyphRef = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState<{ s: number; dx: number; dy: number } | null>(null)
  useEffect(() => {
    const el = glyphRef.current
    if (!el || boxPx <= 0) return
    const fontReady = document.fonts?.ready ?? Promise.resolve()
    let alive = true
    fontReady.then(() => {
      if (!alive) return
      const ctx = document.createElement('canvas').getContext('2d')
      if (!ctx) return
      ctx.font = `100px ${getComputedStyle(el).fontFamily}`
      const m = ctx.measureText(hanzi)
      const l = m.actualBoundingBoxLeft
      const r = m.actualBoundingBoxRight
      const asc = m.actualBoundingBoxAscent
      const desc = m.actualBoundingBoxDescent
      const ink = Math.max(l + r, asc + desc) / 100 // ink size in em
      const inkPx = ink * boxPx * 0.78 // at the default font-size
      const room = boxPx * 0.66
      if (!(inkPx > room)) return setFit(null)
      // Centre the ink box (not the line box) in the grid. All values in em of the 100px probe.
      const fA = m.fontBoundingBoxAscent ?? 88
      const fD = m.fontBoundingBoxDescent ?? 12
      const baseline = (100 - (fA + fD)) / 2 + fA
      setFit({ s: room / inkPx, dx: (m.width / 2 - (r - l) / 2) / 100, dy: (50 - (baseline + (desc - asc) / 2)) / 100 })
    })
    return () => {
      alive = false
    }
  }, [hanzi, boxPx])

  useEffect(() => {
    let alive = true
    loadStrokeTypes().then((m) => { if (alive) setStrokeTypes(m) })
    return () => { alive = false }
  }, [])

  // Canonical stroke type (null until the data is loaded, or when it does not cover this char / stroke count).
  const strokeInfo = charData ? getStrokeName(strokeTypes, hanzi, currentStrokeIndex, charData.strokes.length) : null

  // Initialize or reload HanziWriter
  useEffect(() => {
    const host = containerRef.current
    if (!host || boxPx <= 0) return

    host.innerHTML = ''
    if (!useWriter || !charData) {
      writerRef.current = null
      return
    }
    setQuizResult(null)
    setLiveMistakes(0)
    setIsPaused(false)
    setCurrentStrokeIndex(0)

    const ink = cssVar(host, '--ink', '#1d1a16')

    const { writer, release } = createWriter(host, hanzi, {
      width: boxPx,
      height: boxPx,
      padding: Math.round(boxPx * 0.11),
      showOutline: true,
      strokeAnimationSpeed: speed,
      delayBetweenStrokes: 180,
      strokeColor: ink,
      radicalColor: displayMode === 'components' ? cssVar(host, '--etymology', ink) : ink,
      outlineColor: dark ? cssVar(host, '--rule-strong', '#3d372f') : cssVar(host, '--ink-3', '#6e665a'),
      drawingColor: ink,
      highlightColor: cssVar(host, '--seal', '#b8322a'),
      showCharacter: writerMode === 'animate' || displayMode === 'components',
      charDataLoader: (_, onLoad) => onLoad(charData),
    })
    writerRef.current = writer

    if (writerMode === 'animate') {
      Promise.resolve(writer.animateCharacter({ onComplete: () => setIsPaused(false) })).catch(() => {})
    } else if (writerMode === 'quiz') {
      writer.quiz(quizOptions())
    }

    return () => {
      writerRef.current = null
      release()
    }
  }, [hanzi, writerMode, speed, boxPx, dark, quizOptions, displayMode, useWriter, charData])

  const handleStartAnimate = useCallback(() => {
    if (mode === 'animate' && writerRef.current) {
      setQuizResult(null)
      setIsPaused(false)
      setCurrentStrokeIndex(0)
      writerRef.current.showCharacter()
      writerRef.current.animateCharacter({ onComplete: () => setIsPaused(false) })
      return
    }
    setMode('animate')
  }, [mode])

  const handleStartQuiz = useCallback(() => {
    if (mode === 'quiz' && writerRef.current) {
      setQuizResult(null)
      setLiveMistakes(0)
      setCurrentStrokeIndex(0)
      writerRef.current.quiz(quizOptions())
      return
    }
    setMode('quiz')
  }, [mode, quizOptions])

  const handleTogglePause = useCallback(() => {
    if (!writerRef.current) return
    if (isPaused) {
      writerRef.current.resumeAnimation()
      setIsPaused(false)
    } else {
      writerRef.current.pauseAnimation()
      setIsPaused(true)
    }
  }, [isPaused])

  const handlePlayStroke = useCallback(
    (index: number) => {
      if (!writerRef.current || !charData) return
      const target = Math.max(0, Math.min(index, charData.strokes.length - 1))
      setCurrentStrokeIndex(target)
      setIsPaused(false)
      writerRef.current.animateStroke(target)
    },
    [charData],
  )

  const handleNextStroke = useCallback(() => {
    if (!charData) return
    handlePlayStroke(currentStrokeIndex < charData.strokes.length - 1 ? currentStrokeIndex + 1 : 0)
  }, [charData, currentStrokeIndex, handlePlayStroke])

  const handlePrevStroke = useCallback(() => {
    if (!charData) return
    handlePlayStroke(currentStrokeIndex > 0 ? currentStrokeIndex - 1 : charData.strokes.length - 1)
  }, [charData, currentStrokeIndex, handlePlayStroke])

  const toggleSpeed = () => setSpeed(speed === 1 ? 1.5 : speed === 1.5 ? 0.6 : 1)

  const totalStrokes = charData?.strokes.length ?? 0
  // Sliding thumb under the Chữ/(Tượng hình)/Nét/Viết switch, and a 150ms opacity crossfade of the stage on mode change
  // (two identical keyframes alternate so every change restarts the animation; none on first paint).
  const segRef = useRef<HTMLDivElement>(null)
  useSlidingIndicator(segRef, canScene ? `${mode}+` : mode)
  // Keyed on what is under a scene, so the glyph does not blink when Tượng hình is pressed.
  const modeSeen = useRef({ mode: writerMode, n: 0 })
  if (modeSeen.current.mode !== writerMode) modeSeen.current = { mode: writerMode, n: modeSeen.current.n + 1 }
  const fadeClass = modeSeen.current.n === 0 ? '' : ` st-mode-fade-${modeSeen.current.n % 2}`
  // Chữ, and a scene with nothing to say (still loading, or a single still frame), leave the controls row empty.
  const idle = !noData && (mode === 'display' || (mode === 'scene' && !scene.speaks))
  const failed = (waiting && status === 'failed') || (mode === 'scene' && scene.phase === 'failed')
  const boxStyle = size ? ({ ['--box' as string]: `${size}px` } as React.CSSProperties) : undefined

  return (
    <div className="st-stage" style={boxStyle}>
      <div className="st-tianzige" data-mode={mode} ref={boxRef}>
        <svg className="st-tianzige-grid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="0" x2="100" y2="100" vectorEffect="non-scaling-stroke" />
          <line x1="100" y1="0" x2="0" y2="100" vectorEffect="non-scaling-stroke" />
          <line x1="50" y1="0" x2="50" y2="100" vectorEffect="non-scaling-stroke" />
          <line x1="0" y1="50" x2="100" y2="50" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className={`st-drag${fadeClass}`} style={dragStyle}>
        <div
          key={hanzi}
          ref={glyphRef}
          className={`st-glyph${waiting ? ' is-waiting' : ''}`}
          style={fit ? ({ ['--fit' as string]: fit.s, ['--dx' as string]: fit.dx, ['--dy' as string]: fit.dy } as React.CSSProperties) : undefined}
          lang="zh"
          onClick={handleStartAnimate}
          title="Xem thứ tự nét"
          hidden={!showStatic || scene.ready}
        >
          {hanzi}
        </div>
        {/* Only quiz (Viết) takes input. In display/animate the svg is inert (study.css: .st-writer:not([data-mode='quiz']) { pointer-events: none }) so taps fall through to the glyph/tabs (animate svg is also shifted past the stage by st-writer-align) and vertical swipes scroll the page. */}
        <div ref={containerRef} className={`st-writer${mode === 'animate' ? ' st-writer-align' : ''}`} data-mode={writerMode} hidden={showStatic || scene.ready} />
        {mode === 'scene' && <SceneStage scene={scene} hanzi={hanzi} />}
        </div>
        {mode === 'quiz' && quizResult?.mistakes === 0 && (
          <span ref={splash} className="st-praise" lang="zh" aria-hidden="true">对</span>
        )}
      </div>

      <div className="st-segmented slide-ind" ref={segRef} data-scene={canScene || undefined} role="group" aria-label="Chế độ chữ Hán">
        {/* The wrapper takes no box. It keeps Nét and Viết the 2nd and 3rd child. */}
        <div className="st-seg-lead">
          <button type="button" className={mode === 'display' ? 'active' : ''} aria-pressed={mode === 'display'} onClick={() => setMode('display')} title="Xem chữ">
            Chữ
          </button>
          {canScene && (
            <button type="button" className={mode === 'scene' ? 'active' : ''} aria-pressed={mode === 'scene'} aria-disabled={noData || undefined} disabled={noData} onClick={() => setMode('scene')} title="Xem mực diễn nghĩa">
              Tượng hình
            </button>
          )}
        </div>
        <button type="button" className={mode === 'animate' ? 'active' : ''} aria-pressed={mode === 'animate'} aria-disabled={noData || undefined} disabled={noData} onClick={() => (mode === 'animate' ? setMode('animate') : handleStartAnimate())} title={noData ? 'Chưa có dữ liệu nét viết cho chữ này' : 'Xem thứ tự nét'}>
          Nét
        </button>
        <button type="button" className={mode === 'quiz' ? 'active' : ''} aria-pressed={mode === 'quiz'} aria-disabled={noData || undefined} disabled={noData} onClick={() => (mode === 'quiz' ? setMode('quiz') : handleStartQuiz())} title={noData ? 'Chưa có dữ liệu nét viết cho chữ này' : 'Tập viết lên ô kẻ'}>
          Viết
        </button>
      </div>

      <div className={`st-controls${idle ? '' : ' on'}${mode === 'scene' ? ' is-scene' : ''}${failed ? ' is-msg' : ''}`} aria-live="polite" aria-hidden={idle ? true : undefined} {...(idle ? { inert: true } : {})}>
        {mode === 'scene' && !noData && <SceneControls scene={scene} />}
        {waiting && status === 'loading' && <span className="st-stroke-status">Đang tải nét…</span>}
        {waiting && status === 'failed' && (
          <>
            <span className="st-stroke-status">Chưa tải được nét</span>
            <button type="button" className="st-ctl st-ctl-text st-retry" onClick={retry}>Thử lại</button>
          </>
        )}
        {noData && <span className="st-stroke-status st-nodata" title="Chưa có dữ liệu nét viết cho chữ này">Chưa có dữ liệu nét</span>}
        {!!charData && mode === 'animate' && (
          <>
            <button type="button" className="st-ctl is-l" onClick={handlePrevStroke} title="Nét trước" aria-label="Nét trước">
              <ChevronLeft size={16} />
            </button>
            <button type="button" className="st-ctl is-l" onClick={handleTogglePause} title={isPaused ? 'Tiếp tục' : 'Tạm dừng'} aria-label={isPaused ? 'Tiếp tục' : 'Tạm dừng'}>
              {isPaused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
            </button>
            <button type="button" className="st-ctl is-r" onClick={handleNextStroke} title="Nét tiếp" aria-label="Nét tiếp">
              <ChevronRight size={16} />
            </button>
            <button type="button" className="st-ctl st-ctl-text is-l" onClick={toggleSpeed} title="Tốc độ nét bút" aria-label={`Tốc độ ${speed}x`}>
              {speed}x
            </button>
            <button type="button" className="st-ctl is-r" onClick={handleStartAnimate} title="Phát lại" aria-label="Phát lại">
              <RotateCcw size={14} />
            </button>
            <span className="st-stroke-status">
              {totalStrokes > 0 && <b>Nét {currentStrokeIndex + 1}/{totalStrokes}</b>}
              {strokeInfo && <> · {strokeInfo.nameVi}</>}
            </span>
          </>
        )}
        {!!charData && mode === 'quiz' && (
          <>
            {quizResult ? (
              <>
                <span className="st-stroke-status st-done">
                  <CheckCircle size={13} className="st-ok" /> Hoàn thành
                  {quizResult.mistakes > 0 ? ` · sai ${quizResult.mistakes}` : ''}
                </span>
                <button type="button" className="st-ctl st-ctl-text is-r" onClick={handleStartQuiz} title="Xóa và viết lại" aria-label="Viết lại">
                  <RotateCcw size={13} /><span>Viết lại</span>
                </button>
              </>
            ) : (
              <>
                <button type="button" className="st-ctl is-l" onClick={handleStartQuiz} title="Xóa và viết lại" aria-label="Viết lại">
                  <RotateCcw size={14} />
                </button>
                <button type="button" className="st-ctl st-ctl-text is-r" onClick={() => writerRef.current?.highlightStroke(currentStrokeIndex)} title="Gợi ý nét tiếp theo">
                  Gợi ý
                </button>
                <span className="st-stroke-status">
                  {totalStrokes > 0 ? <><b>Nét {Math.min(currentStrokeIndex + 1, totalStrokes)}/{totalStrokes}</b>{liveMistakes > 0 && ` · sai ${liveMistakes}`}</> : 'Vẽ từng nét'}
                </span>
              </>
            )}
          </>
        )}
      </div>
    </div>
  )
}
