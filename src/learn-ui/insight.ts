// "Why it looks like this": parts and memory aid of a character. Parts come from the bundle (instant, offline);
// the mnemonic comes from the detail endpoint under the same react-query key App uses.
import { useCallback, useEffect, useMemo } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../api'
import type { Bundle, BundleCharacter, Component, PartInfo } from '../core'
import { describePart } from '../core/lookup'

const detailQuery = (hanzi: string) => ({ queryKey: ['detail', hanzi], queryFn: () => api.getCharacter(hanzi) })

export interface Insight {
  parts: PartInfo[]
  mnemonic: string | null
  chietTu: string | null
  /** The detail request is still running: keep room for the mnemonic. */
  loading: boolean
}

export function useInsight(hanzi: string | null, characters?: readonly BundleCharacter[], components?: readonly Component[]): Insight {
  const client = useQueryClient()
  const query = useQuery({ ...detailQuery(hanzi ?? ''), enabled: !!hanzi, retry: 0 })
  // Screens without the lists as props read the bundle App already holds.
  const bundle = client.getQueryData<Bundle>(['bundle'])
  const chars = characters ?? bundle?.characters
  const comps = components ?? bundle?.components
  const local = useMemo(() => {
    const me = hanzi ? chars?.find((c) => c.hanzi === hanzi) : undefined
    if (!me || !chars) return []
    return me.parts.map((p) => describePart(p, comps ?? [], chars, me.radical))
  }, [hanzi, chars, comps])
  const d = hanzi ? query.data : undefined
  return {
    parts: local.length ? local : (d?.parts ?? []),
    mnemonic: d?.character.mnemonicVi ?? null,
    chietTu: d?.character.chietTu ?? null,
    loading: !!hanzi && query.isLoading,
  }
}

/** Warm the next card's detail so nothing pops in. */
export function usePrefetchInsight(hanzi: string | null | undefined) {
  const client = useQueryClient()
  const run = useCallback((h: string) => void client.prefetchQuery({ ...detailQuery(h), retry: 0 }), [client])
  useEffect(() => {
    if (hanzi && Array.from(hanzi).length === 1) run(hanzi)
  }, [hanzi, run])
}
