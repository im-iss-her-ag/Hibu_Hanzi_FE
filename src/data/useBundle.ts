// The dictionary bundle: cached copy first, then a delta from the server in the background.
import { useEffect } from 'react'
import { useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { getLocalBundle, type Bundle } from '../core'
import { api } from '../api'
import { readCache, writeCache } from './bundleCache'
import { fetchFull, refreshBundle } from './merge'

const KEY = ['bundle']
// A complete download every two weeks repairs anything a delta could not express.
const FULL_EVERY_MS = 14 * 24 * 3600 * 1000
// A tab left open checks again when it comes back to the foreground after this long.
const RECHECK_MS = 3600 * 1000

let fullAt = 0
let checkedAt = 0
let checking: Promise<void> | null = null

function revalidate(client: QueryClient): void {
  const current = client.getQueryData<Bundle>(KEY)
  if (checking || !current || current.offline || !navigator.onLine) return
  const stale = Date.now() - fullAt > FULL_EVERY_MS
  checking = (stale ? fetchFull(api.fetchBundle) : refreshBundle(current, api.fetchBundle))
    .then(async (next) => {
      checkedAt = Date.now()
      if (stale) fullAt = Date.now()
      if (next === current) return
      client.setQueryData(KEY, next)
      await writeCache({ bundle: next, fullAt })
    })
    .catch(() => {
      // Offline or rate limited: the cached data stays; the next trigger tries again.
    })
    .finally(() => {
      checking = null
    })
}

async function load(client: QueryClient): Promise<Bundle> {
  const cached = await readCache()
  if (cached) {
    fullAt = cached.fullAt
    // After react-query has stored the cached copy, so the update is not overwritten by it.
    setTimeout(() => revalidate(client), 0)
    return cached.bundle
  }
  try {
    const bundle = await fetchFull(api.fetchBundle)
    fullAt = checkedAt = Date.now()
    void writeCache({ bundle, fullAt })
    return bundle
  } catch {
    // First visit without a connection: the small built-in sample, with a notice.
    return { ...getLocalBundle(), offline: true }
  }
}

export function useBundle() {
  const client = useQueryClient()
  const query = useQuery({
    queryKey: KEY,
    queryFn: () => load(client),
    // Render immediately from the built-in dataset while the real copy loads. placeholderData (not
    // initialData): it never enters the cache, so with staleTime: Infinity the real load still runs.
    placeholderData: () => getLocalBundle(),
    staleTime: Infinity,
    networkMode: 'always',
    // Showing the sample: keep retrying so the real data replaces it on its own.
    refetchInterval: (q) => (q.state.data?.offline ? 15_000 : false),
  })

  useEffect(() => {
    const onOnline = () => revalidate(client)
    const onVisible = () => {
      if (document.visibilityState === 'visible' && Date.now() - checkedAt > RECHECK_MS) revalidate(client)
    }
    window.addEventListener('online', onOnline)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.removeEventListener('online', onOnline)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [client])

  return query
}
