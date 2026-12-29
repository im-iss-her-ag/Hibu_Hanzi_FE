// src/lessons.ts is a chunk of its own so that /admin does without it; index.html still asks for it, and for what it
// imports, with the page: the lessons must not wait a round trip for it.
import type { Plugin, Rollup } from 'vite'

export function preloadLessons(): Plugin {
  let base = '/'
  return {
    name: 'hibu-preload-lessons',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle
        if (!bundle || !/(^|[\\/])index\.html$/.test(ctx.filename)) return
        const start = Object.values(bundle).find((f): f is Rollup.OutputChunk => f.type === 'chunk' && /[\\/]src[\\/]lessons\.ts$/.test(f.facadeModuleId ?? ''))
        if (!start) this.error('preload: no chunk for src/lessons.ts')
        const scripts = new Set<string>()
        const styles = new Set<string>()
        const walk = (fileName: string) => {
          const chunk = bundle[fileName]
          if (!chunk || chunk.type !== 'chunk' || scripts.has(fileName)) return
          scripts.add(fileName)
          chunk.imports.forEach(walk)
          chunk.viteMetadata?.importedCss.forEach((css) => styles.add(css))
        }
        walk(start.fileName)
        const fresh = (file: string) => !html.includes(file)
        return [
          ...[...scripts].filter(fresh).map((f) => ({ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, href: base + f }, injectTo: 'head' as const })),
          ...[...styles].filter(fresh).map((f) => ({ tag: 'link', attrs: { rel: 'stylesheet', crossorigin: true, href: base + f }, injectTo: 'head' as const })),
        ]
      },
    },
  }
}
