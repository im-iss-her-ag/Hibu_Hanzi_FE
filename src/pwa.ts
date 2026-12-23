/**
 * Offline support: registers /sw.js (built by scripts/vite-plugin-sw.ts) and reports new versions.
 * Web build over https (or localhost) only; never in dev, Electron, file:// or the widget page.
 * A new version waits until applyUpdate() is called (or every tab is closed).
 * Kill switch: build with VITE_SW=off (scripts/sw-kill.js), or open the site with ?nosw.
 */
const listeners = new Set<() => void>()
let waiting: ServiceWorker | null = null

/** Calls `cb` once a new version is installed and ready. Returns an unsubscribe function. */
export function onUpdateReady(cb: () => void): () => void {
  listeners.add(cb)
  if (waiting) cb()
  return () => void listeners.delete(cb)
}

/** Activates the waiting version and reloads this tab. */
export function applyUpdate(): void {
  if (!waiting) return
  let reloading = false
  const reload = () => {
    if (reloading) return
    reloading = true
    window.location.reload()
  }
  // Another tab may have activated it already.
  if (waiting.state !== 'installed') return reload()
  navigator.serviceWorker.addEventListener('controllerchange', reload)
  // The browser activates only once the old worker is idle: have it stop taking requests first.
  navigator.serviceWorker.controller?.postMessage({ type: 'RETIRE' })
  waiting.postMessage({ type: 'SKIP_WAITING' })
  window.setTimeout(reload, 8000)
}

function announce(worker: ServiceWorker) {
  waiting = worker
  listeners.forEach((cb) => cb())
}

function supported(): boolean {
  if (!import.meta.env.PROD || import.meta.env.VITE_SW === 'off') return false
  if (!('serviceWorker' in navigator) || /Electron/i.test(navigator.userAgent)) return false
  const { protocol, hostname, pathname } = window.location
  if (/^\/widget(\.html)?$/.test(pathname)) return false
  return protocol === 'https:' || (protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(hostname))
}

async function unregisterAll() {
  const registrations = await navigator.serviceWorker.getRegistrations()
  await Promise.all(registrations.map((r) => r.unregister()))
  for (const name of await caches.keys()) if (name.startsWith('hibu-')) await caches.delete(name)
}

async function register() {
  const registration = await navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' })
  // "Installed" while a worker already controls the page means an update, not the first install.
  const watch = (worker: ServiceWorker) => {
    const check = () => {
      if (worker.state === 'installed' && navigator.serviceWorker.controller) announce(worker)
    }
    worker.addEventListener('statechange', check)
    check()
  }
  if (registration.waiting) watch(registration.waiting)
  if (registration.installing) watch(registration.installing)
  registration.addEventListener('updatefound', () => registration.installing && watch(registration.installing))

  // Installed apps stay open for days: look for a new version when they come back.
  let checkedAt = Date.now()
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || Date.now() - checkedAt < 3600_000) return
    checkedAt = Date.now()
    registration.update().catch(() => {})
  })
}

export function registerServiceWorker(): void {
  if (!supported()) return
  if (new URLSearchParams(window.location.search).has('nosw')) {
    // A page still controlled by the old worker keeps using it: reload once, then it is gone.
    const controlled = navigator.serviceWorker.controller !== null
    unregisterAll()
      .then(() => controlled && window.location.reload())
      .catch(() => {})
    return
  }
  const start = () => register().catch((error) => console.warn('[Hibu] service worker', error))
  // After the page has loaded: precaching must not compete with the first paint.
  if (document.readyState === 'complete') void start()
  else window.addEventListener('load', () => void start(), { once: true })
}
