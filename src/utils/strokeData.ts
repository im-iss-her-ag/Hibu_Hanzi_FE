// Stroke data for one character, from the same jsDelivr files hanzi-writer would load itself (so the
// service worker cache is shared). Fetched here to tell "no data for this character" from "no network".

export interface StrokeData {
  strokes: string[]
  medians: number[][][]
  radStrokes?: number[]
}

const BASE = 'https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/'
const cache = new Map<string, StrokeData>()

export const cachedStrokeData = (hanzi: string): StrokeData | undefined => cache.get(hanzi)

/** null: the character has no stroke data (404). Rejects on network or server trouble, which is worth retrying. */
export async function fetchStrokeData(hanzi: string, signal: AbortSignal): Promise<StrokeData | null> {
  const res = await fetch(`${BASE}${encodeURIComponent(hanzi)}.json`, { signal })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`stroke data ${res.status}`)
  const data = (await res.json()) as StrokeData
  cache.set(hanzi, data)
  return data
}
