import { useCallback, useEffect, useState } from 'react'
import { api } from '../api'
import type { WordExamples } from '../core'

// In-memory cache for GET /examples. Empty results are cached; failures are not, so a retry refetches.
const MAX_BATCH = 20
// Same rule as the BE (/examples): 1–12 Han characters. One invalid word would fail the whole batch
// with a 400, so siblings that do not match are never batched with the opened word.
const VALID = /^\p{Script=Han}{1,12}$/u
const cache = new Map<string, WordExamples>()
const inflight = new Map<string, Promise<void>>()

function load(word: string, siblings: readonly string[]): Promise<void> {
  const pending = inflight.get(word)
  if (pending) return pending
  // A word the API would reject has no examples: answer locally instead of sending a failing request.
  if (!VALID.test(word)) {
    cache.set(word, { word, usage: null, examples: [] })
    return Promise.resolve()
  }
  // Fetch the opened word together with its uncached, not-yet-requested siblings in one request.
  const batch = [word]
  for (const s of siblings) {
    if (batch.length >= MAX_BATCH) break
    if (s !== word && VALID.test(s) && !cache.has(s) && !inflight.has(s) && !batch.includes(s)) batch.push(s)
  }
  const p = api
    .getExamples(batch)
    .then((items) => {
      for (const w of batch) cache.set(w, items.find((it) => it.word === w) ?? { word: w, usage: null, examples: [] })
    })
    .finally(() => {
      for (const w of batch) inflight.delete(w)
    })
  for (const w of batch) inflight.set(w, p)
  return p
}

export type WordExamplesStatus = 'loading' | 'ready' | 'error'

export function useWordExamples(word: string, enabled: boolean, siblings: readonly string[] = []) {
  const [, force] = useState(0)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const data = cache.get(word) ?? null

  useEffect(() => {
    if (!enabled || cache.has(word)) return
    let alive = true
    setFailed(false)
    load(word, siblings).then(
      () => alive && force((n) => n + 1),
      () => alive && setFailed(true),
    )
    return () => { alive = false }
    // siblings only widen the batch; a new array identity must not refetch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word, enabled, attempt])

  const retry = useCallback(() => { setFailed(false); setAttempt((n) => n + 1) }, [])
  const status: WordExamplesStatus = data ? 'ready' : failed ? 'error' : 'loading'
  return { status, data, retry }
}
