// Emits /sw.js with the list of files to precache and a version derived from their contents.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Plugin, ResolvedConfig, Rollup } from 'vite'

// Fonts of the first screens: UI text and the most frequent characters. Other slices are cached on use.
const PRECACHE_FONTS = /^assets\/((sc400|sc700)-(core|h1a|h1b|h1p)|pinyin-|be-vietnam-pro-(latin|vietnamese)-\d|noto-serif-(latin|vietnamese)-\d).*\.woff2$/
// Files from public/ that the app needs offline.
const PUBLIC_FILES = ['favicon.svg', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png', 'data/stroke-types.json']
// Online-only chunks, matched by name.
const SKIP_CHUNKS = /^(AdminApp|widget)$/

export function serviceWorker(): Plugin {
  let config: ResolvedConfig

  return {
    name: 'hibu-service-worker',
    apply: 'build',
    enforce: 'post',
    configResolved(resolved) {
      config = resolved
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        // The desktop build (--base=./) loads from disk: no worker there.
        if (config.base !== '/') return
        const read = (file: string) => readFileSync(resolve(config.root, file), 'utf8')
        const env = { ...config.env, ...process.env }
        if (env.VITE_SW === 'off') {
          this.emitFile({ type: 'asset', fileName: 'sw.js', source: read('scripts/sw-kill.js') })
          return
        }

        // Everything the app entry can load: its chunks, the lazy ones too, and their CSS.
        const chunks = Object.values(bundle).filter((f): f is Rollup.OutputChunk => f.type === 'chunk')
        const main = chunks.find((c) => c.isEntry && c.name === 'main')
        if (!main) this.error('service worker: entry chunk "main" not found')
        const files = new Set<string>()
        const walk = (fileName: string) => {
          const chunk = bundle[fileName]
          if (!chunk || chunk.type !== 'chunk' || files.has(fileName) || SKIP_CHUNKS.test(chunk.name)) return
          files.add(fileName)
          chunk.viteMetadata?.importedCss.forEach((css) => files.add(css))
          chunk.imports.forEach(walk)
          chunk.dynamicImports.forEach(walk)
        }
        walk(main.fileName)
        for (const fileName of Object.keys(bundle)) if (PRECACHE_FONTS.test(fileName)) files.add(fileName)

        const urls = ['/', ...[...files].sort().map((f) => `/${f}`), ...PUBLIC_FILES.map((f) => `/${f}`)]
        const hash = createHash('sha256').update(urls.join('\n'))
        const index = bundle['index.html']
        if (index?.type === 'asset') hash.update(index.source)
        for (const file of PUBLIC_FILES) hash.update(readFileSync(resolve(config.root, 'public', file)))
        const template = read('scripts/sw-template.js')
        hash.update(template)

        const api = String(env.VITE_API_URL || '/api').replace(/\/+$/, '')
        const source = template
          .replace('__VERSION__', JSON.stringify(hash.digest('hex').slice(0, 12)))
          .replace('__PRECACHE__', JSON.stringify(urls))
          // A relative API ("/api") is resolved against the worker's own origin.
          .replace('__API__', api.startsWith('/') ? `self.location.origin + ${JSON.stringify(api)}` : JSON.stringify(api))
        this.emitFile({ type: 'asset', fileName: 'sw.js', source })
      },
    },
  }
}
