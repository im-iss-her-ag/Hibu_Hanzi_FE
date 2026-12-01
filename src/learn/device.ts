/**
 * Random id of this browser profile, used to keep per-device counters (srs.ts `nd`) apart.
 * Never synced or exported: each device has its own. Falls back to a per-session id if storage is blocked.
 */
const KEY = 'hibu_device_v1'
let cached: string | null = null

export const DEVICE_ID_RE = /^[A-Za-z0-9_-]{1,32}$/

export function deviceId(): string {
  if (cached) return cached
  try {
    const v = localStorage.getItem(KEY)
    if (v && DEVICE_ID_RE.test(v)) return (cached = v)
  } catch {
    /* ignore */
  }
  const id = Array.from({ length: 12 }, () => Math.floor(Math.random() * 36).toString(36)).join('')
  try {
    localStorage.setItem(KEY, id)
  } catch {
    /* ignore */
  }
  return (cached = id)
}
