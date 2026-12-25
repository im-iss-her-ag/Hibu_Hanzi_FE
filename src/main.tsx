import './utils/memoryStorage'
import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
// Tokens FIRST, before anything that can pull in CSS: the build emits them as an earlier chunk (shared with
// widget.html), so any other position makes dev and production cascade differently.
import './styles/tokens.css'
// What the lessons and the land share (the land has dialogs too). Everything the lessons alone need is in ./lessons,
// so /muc does without it.
// Dialog system next: every dialog's own stylesheet refines it at equal specificity.
import './styles/dialog.css'
import './fonts.css'
import './style.css'
import { installPressFeedback } from './hooks/usePressFeedback'
import { registerServiceWorker } from './pwa'
import { CrashBoundary, ErrorSurface, FailurePage, loadPages, NotFoundPage } from './errors/CrashBoundary'
import { resolvePath } from './errors/classify'
import { UpdateToast } from './errors/UpdateToast'
import { leaveWorld, useInWorld } from './world/nav'
import { isWorld } from './world/place'

installPressFeedback()
registerServiceWorker()

// Dictionary data changes rarely, so cached answers stay fresh for the whole session.
const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: Infinity, retry: 1 } },
})

// The review page is its own chunk, fetched only on /admin, so learners never download it.
const AdminApp = lazy(() => import('./admin/AdminApp'))
// Xứ Mực, the land of the squids: a page beside the lessons, with an address of its own.
const World = lazy(() => import('./world/World'))
const route = resolvePath(window.location.pathname, window.location.protocol)
const lessons = () => import('./lessons')
const App = lazy(() => lessons().then((m) => ({ default: m.App })))

// Before the first paint, for every route (App keeps it in sync afterwards): no light flash for dark-mode readers.
try {
  const saved = localStorage.getItem('hibu_theme')
  document.documentElement.classList.toggle('dark', saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches)
} catch {
  // storage blocked: App falls back to the system theme
}

function Root() {
  const inWorld = useInWorld()
  if (route === 'app') {
    return (
      <>
        {inWorld ? <Suspense fallback={null}><World onLeave={() => leaveWorld()} onStudy={leaveWorld} /></Suspense> : <Suspense fallback={null}><App /></Suspense>}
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
const first = route === 'app' && !isWorld(window.location.pathname) ? lessons() : Promise.resolve()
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
