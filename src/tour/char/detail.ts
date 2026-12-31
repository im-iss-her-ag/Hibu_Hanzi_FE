// What the dictionary says about one character, from the same query cache as the current app.
import { useEffect, useState } from 'react'
import { useQuery, type QueryClient } from '@tanstack/react-query'
import { api } from '../../api'
import { ApiError, type CharacterDetail } from '../../core'

const query = (hanzi: string) => ({
  queryKey: ['detail', hanzi],
  queryFn: () => api.getCharacter(hanzi),
  // "No such character" is an answer, not a failure worth repeating.
  retry: (failures: number, error: Error) => !(error instanceof ApiError && error.status === 404) && failures < 1,
  // Offline must end in an error with a retry button, not in a paused query.
  networkMode: 'always' as const,
})

// 'always': what was answered offline (the built-in sample) is asked again once the network is back.
export const useCharDetail = (hanzi: string) => useQuery({ ...query(hanzi), refetchOnReconnect: 'always' })

/** Ahead of need; a failure stays silent. */
export function prefetchDetails(client: QueryClient, chars: readonly string[]) {
  for (const h of chars) void client.prefetchQuery(query(h))
}

/** The memory aids, verbatim. chietTu marked 'mnemonic' is one of them, not an origin (as in RightBreakdown). */
export function tipsOf(detail: CharacterDetail | null | undefined): string[] {
  const c = detail?.character
  if (!c) return []
  return [c.mnemonicVi, c.chietTuType === 'mnemonic' ? c.chietTu : null].filter((t, i, all): t is string => !!t && all.indexOf(t) === i)
}

export function originOf(detail: CharacterDetail | null | undefined): string | null {
  const c = detail?.character
  return c && c.chietTuType !== 'mnemonic' ? c.chietTu || null : null
}

/** The one tip a lesson shows; null while unknown, so its button simply is not there. */
export function useTip(hanzi: string): string | null {
  return tipsOf(useCharDetail(hanzi).data)[0] ?? null
}

/** True once something has been pending for `ms`. */
export function useSlow(pending: boolean, ms = 4000) {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    if (!pending) return setSlow(false)
    const t = setTimeout(() => setSlow(true), ms)
    return () => clearTimeout(t)
  }, [pending, ms])
  return slow
}
