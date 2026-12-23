// IndexedDB copy of the full bundle. Every failure (private mode, blocked storage, quota, corrupt or
// old record) resolves to "no cache": the app then behaves like a first visit.
import type { Bundle } from '../core/types'
import { isFullBundle } from './merge'

/** Bump when the client needs fields an older cached bundle does not have. */
export const BUNDLE_SCHEMA = 1
const DB = 'hibu'
const STORE = 'bundle'
const KEY = 'current'
// Some browsers never answer indexedDB.open() when storage is blocked.
const TIMEOUT_MS = 2000

export interface CachedBundle {
  bundle: Bundle
  /** When the last complete download happened (ms). */
  fullAt: number
}

function run<T>(mode: IDBTransactionMode, op: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('indexedDB timeout')), TIMEOUT_MS)
    const fail = (error: unknown) => {
      clearTimeout(timer)
      reject(error)
    }
    try {
      const open = indexedDB.open(DB, 1)
      open.onupgradeneeded = () => {
        if (!open.result.objectStoreNames.contains(STORE)) open.result.createObjectStore(STORE)
      }
      open.onerror = () => fail(open.error)
      open.onblocked = () => fail(new Error('indexedDB blocked'))
      open.onsuccess = () => {
        const db = open.result
        try {
          const tx = db.transaction(STORE, mode)
          const request = op(tx.objectStore(STORE))
          tx.oncomplete = () => {
            clearTimeout(timer)
            db.close()
            resolve(request.result)
          }
          tx.onabort = tx.onerror = () => {
            db.close()
            fail(tx.error)
          }
        } catch (error) {
          db.close()
          fail(error)
        }
      }
    } catch (error) {
      fail(error)
    }
  })
}

export async function readCache(): Promise<CachedBundle | null> {
  try {
    const record = (await run('readonly', (s) => s.get(KEY))) as { schema?: number; bundle?: unknown; fullAt?: number } | undefined
    if (!record || record.schema !== BUNDLE_SCHEMA || !isFullBundle(record.bundle)) return null
    return { bundle: record.bundle, fullAt: record.fullAt ?? 0 }
  } catch {
    return null
  }
}

export async function writeCache({ bundle, fullAt }: CachedBundle): Promise<void> {
  try {
    await run('readwrite', (s) => s.put({ schema: BUNDLE_SCHEMA, bundle, fullAt }, KEY))
  } catch {
    // Not persisted: the next visit downloads again.
  }
}
