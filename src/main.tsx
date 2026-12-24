import './utils/memoryStorage'
import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
// Tokens FIRST, before anything that can pull in CSS: the build emits them as an earlier chunk (shared with
// widget.html), so any other position makes dev and production cascade differently.
import './styles/tokens.css'
// Dialog system next: every dialog's own stylesheet (imported via App) refines it at equal specificity.
import './styles/dialog.css'
import { App } from './App'
import './fonts.css'
import './style.css'
import './styles/shell.css'
import './styles/study.css'
import './styles/anatomy.css'
import './styles/library.css'
import './styles/reference.css'
import './styles/learn-known.css'
import './styles/learn-review.css'
import './styles/learn-backup.css'
import './styles/learn.css'
import './styles/homophones.css'
import './styles/motion.css'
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
        <App />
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

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CrashBoundary>
      <QueryClientProvider client={queryClient}>
        <Root />
      </QueryClientProvider>
    </CrashBoundary>
  </StrictMode>,
)

// Have the error pages in memory before anything goes wrong (offline, a removed chunk).
const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 3000))
idle(() => void loadPages().catch(() => {}))
