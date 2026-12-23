import { useCallback, useEffect, useState } from 'react'
import { cachedStrokeData, fetchStrokeData, type StrokeData } from '../utils/strokeData'

export type StrokeStatus = 'loading' | 'ready' | 'missing' | 'failed'

const SLOW_MS = 8000

/** Stroke data of `hanzi`. After 8 s it reports "failed" but keeps waiting, so a late answer still lands. */
export function useStrokeData(hanzi: string): { status: StrokeStatus; data: StrokeData | null; retry: () => void } {
  const [result, setResult] = useState<{ hanzi: string; status: StrokeStatus; data: StrokeData | null } | null>(null)
  const [attempt, setAttempt] = useState(0)
  const cached = cachedStrokeData(hanzi)

  useEffect(() => {
    if (cachedStrokeData(hanzi)) return
    const ctrl = new AbortController()
    const settle = (status: StrokeStatus, data: StrokeData | null = null) => {
      if (!ctrl.signal.aborted) setResult({ hanzi, status, data })
    }
    settle('loading')
    const slow = window.setTimeout(() => settle('failed'), SLOW_MS)
    fetchStrokeData(hanzi, ctrl.signal).then(
      (data) => { window.clearTimeout(slow); settle(data ? 'ready' : 'missing', data) },
      () => { window.clearTimeout(slow); settle('failed') },
    )
    return () => {
      window.clearTimeout(slow)
      ctrl.abort()
    }
  }, [hanzi, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  const own = result?.hanzi === hanzi ? result : null
  const status: StrokeStatus = cached ? 'ready' : (own?.status ?? 'loading')

  // Back online: try again without being asked.
  useEffect(() => {
    if (status !== 'failed') return
    window.addEventListener('online', retry)
    return () => window.removeEventListener('online', retry)
  }, [status, retry])

  return { status, data: cached ?? null, retry }
}
