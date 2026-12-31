import './utils/memoryStorage'
import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
// Tokens FIRST, before anything that can pull in CSS: the build emits them as an earlier chunk (shared with
// widget.html), so any other position makes dev and production cascade differently.
import './styles/tokens.css'
// What every route shares. Everything the lessons alone need is in ./lessons, so /admin does without it.
// Dialog system next: every dialog's own stylesheet refines it at equal specificity.
import './styles/dialog.css'
import './fonts.css'
import './style.css'
import { installPressFeedback } from './hooks/usePressFeedback'
import { registerServiceWorker } from './pwa'
import { CrashBoundary, ErrorSurface, FailurePage, loadPages, NotFoundPage } from './errors/CrashBoundary'
import { resolvePath } from './errors/classify'
import { UpdateToast } from './errors/UpdateToast'

installPressFeedback()
registerServiceWorker()

// Dictionary data changes rarely, so cached answers stay fresh for the whole session.
const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: Infinity, retry: 1 } },
})

// The review page is its own chunk, fetched only on /admin, so learners never download it.
const AdminApp = lazy(() => import('./admin/AdminApp'))
const route = resolvePath(window.location.pathname, window.location.protocol)
// The address of a page that is gone (Xứ Mực): old links and installed icons land on the lessons.
if (/^\/muc\/?$/.test(window.location.pathname)) window.history.replaceState(null, '', '/')
const lessons = () => import('./lessons')
/**
 * A phone going from Wi-Fi to 4G drops what is being fetched, and a browser keeps a failed module for the life of the
 * page. Nothing is on screen yet, so load the page again, once; after that the error page speaks.
 */
function orReload(error: unknown): Promise<never> {
  try {
    const last = Number(sessionStorage.getItem('hibu_reload_at'))
    if (!navigator.onLine || Date.now() - last < 30_000) throw error
    sessionStorage.setItem('hibu_reload_at', String(Date.now()))
  } catch {
    throw error
  }
  setTimeout(() => window.location.reload(), 400)
  return new Promise(() => {})
}
const App = lazy(() => lessons().then((m) => ({ default: m.App })).catch(orReload))
// The new app, still being made (docs/ban-moi/ke-hoach.md): only for whoever asks for it by this address.
const tour = route === 'app' && new URLSearchParams(window.location.search).get('ban') === 'moi'
const TourApp = lazy(() => import('./tour/TourApp').catch(orReload))

// Before the first paint, for every route (App keeps it in sync afterwards): no light flash for dark-mode readers.
try {
  const saved = localStorage.getItem('hibu_theme')
  document.documentElement.classList.toggle('dark', saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches)
} catch {
  // storage blocked: App falls back to the system theme
}

function Root() {
  if (route === 'app') {
    return (
      <>
        <Suspense fallback={null}>{tour ? <TourApp /> : <App />}</Suspense>
        <UpdateToast />
      </>
    )
  }
  if (route === 'admin') {
    return (
      <Suspense fallback={null}>
        <AdminApp />
      </Suspense>
    )
  }
  return <ErrorSurface>{route === null ? <NotFoundPage /> : <FailurePage kind={route} />}</ErrorSurface>
}

// On a lesson's address the first paint of index.html stays until the lessons are here, as before. A failed load
// renders all the same: the lazy App throws and CrashBoundary says so.
const first = route === 'app' && !tour ? lessons() : Promise.resolve()
const render = () =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <CrashBoundary>
        <QueryClientProvider client={queryClient}>
          <Root />
        </QueryClientProvider>
      </CrashBoundary>
    </StrictMode>,
  )
void first.then(render, render)

// Have the error pages in memory before anything goes wrong (offline, a removed chunk).
const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 3000))
idle(() => void loadPages().catch(() => {}))
