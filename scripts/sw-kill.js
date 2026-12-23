// KILL SWITCH. Emitted as /sw.js instead of the real worker when the build runs with VITE_SW=off:
//   VITE_SW=off npm run build && npx wrangler deploy
// (on Cloudflare Workers Builds: add the build variable VITE_SW=off and redeploy).
// Browsers that have the old worker fetch this one on their next visit; it deletes every cache,
// unregisters itself and reloads the open tabs, which then talk to the network only. Keep it
// deployed for a few weeks so returning visitors get it, then build normally again.
// One person with a broken install can instead open the site once with ?nosw.
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) if (name.startsWith('hibu-')) await caches.delete(name)
      await self.clients.claim()
      const clients = await self.clients.matchAll({ type: 'window' })
      await self.registration.unregister()
      await Promise.all(clients.map((client) => client.navigate(client.url).catch(() => {})))
    })(),
  )
})
