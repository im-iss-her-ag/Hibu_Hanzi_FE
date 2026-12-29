// Service worker of Hibu Hanzi. The build (vite-plugin-sw.ts) fills in the __…__ constants and
// writes it to /sw.js. Kill switch: see scripts/sw-kill.js.
const VERSION = __VERSION__
const PRECACHE = __PRECACHE__
const REALMS = __REALMS__ // realm of Xứ Mực → its files, cached only once somebody has been there
const API = __API__ // origin + path prefix of the dictionary API

const SHELL = `hibu-shell-${VERSION}`
const META = 'hibu-meta'
// Runtime caches and the most entries each may keep.
const LIMITS = { 'hibu-assets': 200, 'hibu-audio': 600, 'hibu-strokes': 600, 'hibu-files': 200, 'hibu-api': 400, 'hibu-scenes': 400 }
const NAVIGATION_TIMEOUT_MS = 3000
const STROKES = /^https:\/\/cdn\.jsdelivr\.net\/npm\/hanzi-writer-data@/
const CDN_AUDIO = /^https:\/\/cdn\.jsdelivr\.net\/gh\/davinfifield\/mp3-chinese-pinyin-sound@/
const MATCH = { ignoreVary: true }
// Squid scenes: their chunks and the face only they use. Kept apart so they cannot push fonts out.
const SCENES = /^\/assets\/(scene-|be-vietnam-pro-[a-z-]+-700-)/
// The two documents, and the addresses of the land.
const PAGES = ['/', '/muc']
const isLand = (pathname) => /^\/muc(\/|\.html)?$/.test(pathname)

const isHtml = (response) => (response.headers.get('content-type') || '').includes('text/html')
// Never store errors, partial or opaque answers, or the index.html a static host sends for a missing file.
const storable = (response) => response.status === 200 && !isHtml(response)

async function precache() {
  const cache = await caches.open(SHELL)
  await Promise.all(
    PRECACHE.map(async (url) => {
      // Hashed files already held by an older version are copied, not downloaded again.
      let response = url.startsWith('/assets/') ? await caches.match(url, MATCH) : undefined
      if (!response) {
        response = await fetch(url, url.startsWith('/assets/') ? undefined : { cache: 'no-cache' })
        if (response.status !== 200 || (!PAGES.includes(url) && isHtml(response))) throw new Error(`precache ${url}: ${response.status}`)
      }
      // A redirected response may not answer a navigation: store a plain copy.
      if (response.redirected) response = new Response(await response.blob(), { headers: response.headers })
      await cache.put(url, response)
    }),
  )
}

// The realms somebody visited under the last version are fetched again, or every deploy would close them to
// whoever is offline. Best effort: a failure must not stop the update.
async function keepRealms() {
  const meta = await caches.open(META)
  const before = await meta.match('/realms').then((r) => r && r.json())
  if (!before) return
  const cache = await caches.open(SHELL)
  await Promise.all(
    Object.entries(REALMS).map(async ([realm, urls]) => {
      if (!before[realm] || !(await caches.match(before[realm][0], MATCH))) return
      for (const url of urls) {
        const response = (await caches.match(url, MATCH)) || (await fetch(url))
        if (storable(response)) await cache.put(url, response)
      }
    }),
  )
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => keepRealms().catch(() => {})))
})

async function cleanUp() {
  // Keep the version that was active until now: open tabs may still lazy-load its chunks.
  const meta = await caches.open(META)
  const previous = await meta.match('/active').then((r) => r && r.text())
  for (const name of await caches.keys()) {
    if (name.startsWith('hibu-shell-') && name !== SHELL && name !== previous) await caches.delete(name)
  }
  await meta.put('/active', new Response(SHELL))
  await meta.put('/realms', new Response(JSON.stringify(REALMS)))
}

self.addEventListener('activate', (event) => {
  event.waitUntil(cleanUp().then(() => self.clients.claim()))
})

// Set on the old worker when a tab asks for the new version. The browser activates the waiting worker
// only once this one is idle, so new requests go straight to the network and pending ones are aborted
// (one hanging CDN request would otherwise hold the update back; the tab is about to reload anyway).
let retired = false
const inflight = new AbortController()
const download = (request) => fetch(request, { signal: inflight.signal })

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting()
  if (event.data && event.data.type === 'RETIRE') {
    retired = true
    inflight.abort()
  }
})

async function store(cacheName, request, response) {
  try {
    const cache = await caches.open(cacheName)
    await cache.put(request, response)
    const keys = await cache.keys()
    // Oldest first: cache.keys() lists entries in insertion order.
    await Promise.all(keys.slice(0, Math.max(0, keys.length - LIMITS[cacheName])).map((key) => cache.delete(key)))
  } catch {
    // Quota or storage blocked: serve from the network as before.
  }
}

async function cacheFirst(event, cacheName) {
  const { request } = event
  // This version's copy first; then anything else, including the previous version's chunks.
  const shell = await caches.open(SHELL)
  const hit = (await shell.match(request, MATCH)) || (await caches.match(request, MATCH))
  if (hit) return hit
  const response = await download(request)
  if (storable(response)) event.waitUntil(store(cacheName, request, response.clone()))
  return response
}

function staleWhileRevalidate(event, cacheName) {
  const { request } = event
  const cached = caches.match(request, MATCH)
  const network = download(request).then(async (response) => {
    if (storable(response)) await store(cacheName, request, response.clone())
    else if (response.status === 404) await caches.open(cacheName).then((c) => c.delete(request, MATCH))
    return response
  })
  event.waitUntil(network.then(() => {}, () => {}))
  return cached.then((hit) => hit || network.then((response) => response.clone()))
}

// Media elements ask for byte ranges; answer them from a cached full file (Safari insists on 206).
async function range(event) {
  const { request } = event
  const hit = await caches.match(request.url, MATCH)
  const match = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range'))
  if (!hit || !match) return download(request)
  const bytes = await hit.arrayBuffer()
  const start = Number(match[1])
  const end = Math.min(match[2] ? Number(match[2]) : bytes.byteLength - 1, bytes.byteLength - 1)
  if (start > end) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${bytes.byteLength}` } })
  return new Response(bytes.slice(start, end + 1), {
    status: 206,
    headers: {
      'content-type': hit.headers.get('content-type') || 'audio/mpeg',
      'content-range': `bytes ${start}-${end}/${bytes.byteLength}`,
      'content-length': String(end - start + 1),
    },
  })
}

// Network first so a new deploy is picked up at once; the cached app shell covers slow networks,
// being offline and server errors.
async function navigate(request, page) {
  const shell = () => caches.open(SHELL).then((c) => c.match(page, MATCH))
  const network = fetch(request)
  let timer
  const slow = new Promise((resolve) => (timer = setTimeout(resolve, NAVIGATION_TIMEOUT_MS)))
  try {
    const response = await Promise.race([network, slow])
    if (response && response.status < 500) return response
    return (await shell()) || response || network
  } catch (error) {
    const fallback = await shell()
    if (fallback) return fallback
    throw error
  } finally {
    clearTimeout(timer)
  }
}

function route(event) {
  const { request } = event
  if (retired || request.method !== 'GET') return null
  const url = new URL(request.url)
  const ours = url.origin === self.location.origin
  // ?nosw: the way out for one broken install (pwa.ts unregisters us).
  if (ours && url.searchParams.has('nosw')) return null

  if (request.mode === 'navigate') {
    // The review page and the desktop widget are online tools: leave them to the network.
    if (!ours || /^\/(admin|widget)(\.html)?(\/|$)/.test(url.pathname)) return null
    return navigate(request, isLand(url.pathname) && PRECACHE.includes('/muc') ? '/muc' : '/')
  }
  if (request.url.startsWith(API + '/')) {
    const path = request.url.slice(API.length)
    // Only dictionary lookups. /bundle is cached by the app itself; /sync and /admin are never stored.
    return /^\/(characters|words|examples)([/?]|$)/.test(path) ? staleWhileRevalidate(event, 'hibu-api') : null
  }
  if (request.headers.has('range')) return ours || CDN_AUDIO.test(url.href) ? range(event) : null
  if (STROKES.test(url.href)) return cacheFirst(event, 'hibu-strokes')
  if (CDN_AUDIO.test(url.href)) return cacheFirst(event, 'hibu-audio')
  if (!ours) return null
  if (SCENES.test(url.pathname)) return cacheFirst(event, 'hibu-scenes')
  if (url.pathname.startsWith('/assets/')) return cacheFirst(event, 'hibu-assets')
  // Recordings are requested with ?v=<content hash>.
  if (url.pathname.startsWith('/audio/pinyin/')) return cacheFirst(event, 'hibu-audio')
  if (PRECACHE.includes(url.pathname)) return cacheFirst(event, 'hibu-files')
  if (url.pathname.startsWith('/data/') || url.pathname.startsWith('/media/')) return staleWhileRevalidate(event, 'hibu-files')
  return null
}

self.addEventListener('fetch', (event) => {
  const response = route(event)
  if (response) event.respondWith(response)
})
