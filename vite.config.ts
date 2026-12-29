import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { serviceWorker } from './scripts/vite-plugin-sw.ts'
import { preloadLessons } from './scripts/vite-plugin-lessons.ts'
import { scenes } from './scripts/vite-plugin-scenes.ts'

// The two faces almost every word of the first screen uses: ask for them with the HTML instead of
// after the app has rendered.
function preloadFonts(): Plugin {
  let base = '/'
  return {
    name: 'hibu-preload-fonts',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle || ctx.filename.endsWith('widget.html')) return
        return Object.keys(ctx.bundle)
          .filter((file) => /be-vietnam-pro-latin-(400|600)-normal-.*\.woff2$/.test(file))
          .map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: base + file, crossorigin: true },
            injectTo: 'head' as const,
          }))
      },
    },
  }
}

// @fontsource stylesheets also name a .woff copy of every file; every supported browser reads woff2.
function woff2Only(): Plugin {
  return {
    name: 'hibu-woff2-only',
    enforce: 'pre',
    transform(code, id) {
      if (!/@fontsource[\\/].*\.css/.test(id)) return
      return { code: code.replace(/,\s*url\([^)]*\.woff\)\s*format\('woff'\)/g, ''), map: null }
    },
  }
}

// Social previews need an absolute image URL: set VITE_SITE_URL (https://…, no trailing slash).
function siteUrl(url: string): Plugin {
  return { name: 'hibu-site-url', transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', url.replace(/\/+$/, '')) }
}

export default defineConfig(({ command, mode }) => ({
  plugins: [
    react(),
    woff2Only(),
    scenes(),
    siteUrl(loadEnv(mode, process.cwd()).VITE_SITE_URL ?? ''),
    ...(command === 'build' ? [preloadLessons(), preloadFonts(), serviceWorker()] : []),
  ],
  build: {
    // Small font slices stay separate files: inlined, every visitor would pay for them in the CSS.
    assetsInlineLimit: (file: string) => (file.endsWith('.woff2') ? false : undefined),
    rolldownOptions: {
      // widget.html is the desktop widget's page (see desktop/); it ships with the web build too.
      // muc.html is Xứ Mực as an app of its own, at /muc: same script, its own head and first paint.
      input: { main: 'index.html', muc: 'muc.html', widget: 'widget.html' },
      output: {
        // Libraries and built-in data change rarely: their own files stay cached across deploys.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler|@tanstack)[\\/]/, priority: 3 },
            { name: 'hanzi-writer', test: /node_modules[\\/]hanzi-writer[\\/]/, priority: 2 },
            { name: 'dictionary', test: /src[\\/]core[\\/]data[\\/]/, priority: 1 },
          ],
        },
      },
    },
  },
  server: {
    // Dev only: /api/* goes to the local server, so no CORS setup is needed.
    proxy: {
      '/api': { target: 'http://localhost:3000', rewrite: (path) => path.replace(/^\/api/, '') },
    },
  },
}))
