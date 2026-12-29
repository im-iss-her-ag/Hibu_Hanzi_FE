// Which error page fits a failure. Pure, so it is unit-tested (classify.test.ts).

export type ErrorKind = 'offline' | 'update' | 'busy' | 'server' | 'crash'

const CHUNK =
  /dynamically imported module|importing a module script failed|error loading dynamically|unable to preload css|ChunkLoadError|Loading chunk/i

export function statusOf(err: unknown): number | null {
  const s = (err as { status?: unknown } | null)?.status
  return typeof s === 'number' ? s : null
}

/** A code file that no longer exists on the server: a new version was deployed while this tab was open. */
export function isChunkError(err: unknown): boolean {
  if (!err) return false
  const e = err as { name?: string; message?: string }
  return CHUNK.test(`${e.name ?? ''} ${e.message ?? String(err)}`)
}

export function classifyError(err: unknown, online: boolean): ErrorKind {
  if (isChunkError(err)) return online ? 'update' : 'offline'
  const status = statusOf(err)
  if (status === 429) return 'busy'
  if (status !== null && status >= 500) return 'server'
  if (!online) return 'offline'
  // fetch() rejects with a TypeError when the server cannot be reached at all.
  if (err instanceof TypeError && /fetch|network|load failed/i.test(err.message)) return 'server'
  return 'crash'
}

/** Known addresses. `null` = nothing lives here, show the 404 page. */
export type RouteKind = 'app' | 'admin' | ErrorKind | null

export function resolvePath(pathname: string, protocol = 'https:'): RouteKind {
  if (protocol === 'file:') return 'app' // Electron loads index.html from disk
  let p = pathname
  try {
    p = decodeURIComponent(pathname)
  } catch {
    return null
  }
  p = p.replace(/\/+$/, '') || '/'
  // /muc was Xứ Mực: main.tsx sends its old address to the lessons.
  if (p === '/' || p === '/index.html' || p === '/muc') return 'app'
  if (p === '/admin') return 'admin'
  if (/^\/(?:c|hanzi)\/\p{Script=Han}$/u.test(p)) return 'app'
  // Stable addresses for the error pages themselves (review, custom error rules at the CDN).
  if (p === '/500') return 'server'
  if (p === '/offline') return 'offline'
  if (p === '/429') return 'busy'
  return null
}
