import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { api } from '../api'
import type { FlashLevel, FlashStore, Phase, PointResult, Word, WordExample } from './engine/types'
import { PHASE_SIZE } from './engine/types'
import { buildPhases, levelWords } from './engine/phases'
import { pickRandomSet } from './engine/pick'
import { applyOutcome, loadStore, saveStore, wrongWords } from './engine/store'
import { Home } from './screens/Home'
import { CardDeck } from './screens/CardDeck'
import { Test } from './screens/Test'
import { Result } from './screens/Result'
import './flashcard.css'

export type SessionKind = 'phase' | 'random' | 'wrong'

interface Session {
  /** Bumped for every new run so screens remount with fresh state. */
  id: number
  kind: SessionKind
  level: FlashLevel
  /** 1-based phase index for a phase session, else null. */
  phase: number | null
  words: Word[]
}

type Screen =
  | { name: 'home' }
  | { name: 'deck'; session: Session }
  | { name: 'test'; session: Session }
  | { name: 'result'; session: Session; points: PointResult[]; total: number }

type ExState = { status: 'loading' | 'ready' | 'failed'; map: Map<string, WordExample[]> | null }

const FETCH_TIMEOUT_MS = 10_000

export function FlashcardApp({ words, waiting }: { words: Word[]; waiting: boolean }) {
  const [store, setStore] = useState<FlashStore>(() => loadStore())
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [ex, setEx] = useState<ExState>({ status: 'ready', map: null })
  const cache = useRef(new Map<string, WordExample[]>())
  const runId = useRef(0)
  const storeRef = useRef(store)
  storeRef.current = store

  const commit = useCallback((next: FlashStore) => {
    storeRef.current = next
    setStore(next)
    saveStore(next)
  }, [])

  const pool = useMemo(() => levelWords(words, store.level), [words, store.level])
  const phases = useMemo(() => buildPhases(words, store.level), [words, store.level])

  // Exactly one request per session (≤20 words); words already fetched (wrong-word review) are reused.
  const loadExamples = useCallback((list: Word[]) => {
    const missing = list.map((w) => w.word).filter((w) => !cache.current.has(w))
    const settle = (ok: boolean) =>
      setEx({ status: ok ? 'ready' : 'failed', map: ok ? new Map(cache.current) : null })
    if (missing.length === 0) { settle(true); return }
    setEx({ status: 'loading', map: null })
    const id = ++runId.current
    const req = Promise.race([
      api.getExamples(missing.slice(0, PHASE_SIZE)),
      new Promise<never>((_, rej) => window.setTimeout(() => rej(new Error('timeout')), FETCH_TIMEOUT_MS)),
    ])
    req.then(
      (items) => {
        for (const it of items) cache.current.set(it.word, it.examples ?? [])
        if (id === runId.current) settle(true)
      },
      () => { if (id === runId.current) settle(false) },
    )
  }, [])

  const start = useCallback((kind: SessionKind, level: FlashLevel, phase: number | null, list: Word[], to: 'deck' | 'test') => {
    if (list.length === 0) return
    const session: Session = { id: Date.now() + Math.random(), kind, level, phase, words: list }
    loadExamples(list)
    setScreen(to === 'deck' ? { name: 'deck', session } : { name: 'test', session })
  }, [loadExamples])

  const startPhase = (p: Phase) => start('phase', p.level, p.index, p.words, 'deck')
  const startRandom = () => start('random', store.level, null, pickRandomSet(pool, store.words, Math.random, PHASE_SIZE), 'deck')

  const finish = (session: Session, points: PointResult[], total: number) => {
    commit(applyOutcome(storeRef.current, { level: session.level, phase: session.phase, points }))
    setScreen({ name: 'result', session, points, total })
  }

  const home = () => setScreen({ name: 'home' })
  const setLevel = (level: FlashLevel) => commit({ ...store, level })

  // Leaving the screen mid-fetch must not leave a stale "loading" for the next session.
  useEffect(() => () => { runId.current++ }, [])

  if (waiting) {
    return (
      <main className="fc-root" id="main" aria-busy="true">
        <div className="fc-wrap">
          <p className="fc-loading" role="status">Đang tải danh sách từ…</p>
          <div className="fc-skeleton" aria-hidden="true" />
        </div>
      </main>
    )
  }

  let body
  if (screen.name === 'home') {
    body = <Home words={words} store={store} onLevel={setLevel} onStartPhase={startPhase} onRandom={startRandom} />
  } else if (screen.name === 'deck') {
    const s = screen.session
    body = (
      <CardDeck
        key={s.id}
        words={s.words}
        examples={ex.map}
        onFinish={() => setScreen({ name: 'test', session: s })}
        onExit={home}
      />
    )
  } else if (screen.name === 'test') {
    const s = screen.session
    body =
      ex.status === 'loading' ? (
        <div className="fc-wrap">
          <p className="fc-loading" role="status">Đang chuẩn bị bài kiểm tra…</p>
          <div className="fc-skeleton" aria-hidden="true" />
        </div>
      ) : (
        <Test
          key={s.id}
          words={s.words}
          examples={ex.map}
          pool={levelWords(words, s.level)}
          onFinish={(points, total) => finish(s, points, total)}
          onExit={home}
        />
      )
  } else {
    const s = screen.session
    const wrongSet = new Set(wrongWords(screen.points))
    const wrong = s.words.filter((w) => wrongSet.has(w.word))
    const nextPhase = s.kind === 'phase' ? phases.find((p) => p.index === (s.phase ?? 0) + 1) : undefined
    body = (
      <Result
        key={s.id}
        kind={s.kind}
        points={screen.points}
        total={screen.total}
        words={s.words}
        wrong={wrong}
        hasNext={s.kind === 'random' || !!nextPhase}
        onReviewWrong={() => start('wrong', s.level, null, wrong, 'deck')}
        onRetry={() => start(s.kind, s.level, s.phase, s.words, 'test')}
        onNext={() => (s.kind === 'random' ? startRandom() : nextPhase && startPhase(nextPhase))}
        onHome={home}
      />
    )
  }

  return (
    <main className="fc-root" id="main">
      {screen.name === 'deck' && ex.status === 'failed' && (
        <p className="fc-notice fc-notice-top">Không tải được câu ví dụ. Thẻ vẫn dùng được, bài kiểm tra sẽ chỉ có câu hỏi về từ.</p>
      )}
      {body}
    </main>
  )
}

export default FlashcardApp
