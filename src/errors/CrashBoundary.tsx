import { Component, lazy, Suspense, type ReactNode } from 'react'
import { classifyError, type ErrorKind } from './classify'

// The drawn pages are a separate chunk (fetched when the browser is idle, so it is there when needed).
export const loadPages = () => import('./pages')
export const FailurePage = lazy(() => loadPages().then((m) => ({ default: m.FailurePage })))
export const NotFoundPage = lazy(() => loadPages().then((m) => ({ default: m.NotFoundPage })))

/** If even the error pages cannot load: still our words and colours, never the browser's or React's. */
function PlainFailure() {
  return (
    <div role="alert" style={{ minHeight: '100dvh', display: 'grid', placeContent: 'center', justifyItems: 'center', gap: 16, padding: 24, textAlign: 'center' }}>
      <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 28 }}>Chưa mở được trang</h1>
      <p style={{ margin: 0, maxWidth: '40ch', color: 'var(--ink-2)' }}>Hãy kiểm tra kết nối mạng rồi tải lại. Bài học của bạn vẫn được lưu trên máy này.</p>
      <button type="button" className="sh-btn sh-btn-primary" onClick={() => window.location.reload()}>Tải lại trang</button>
    </div>
  )
}

class PlainBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <PlainFailure /> : this.props.children
  }
}

/** Suspense + last fallback around the drawn pages. */
export function ErrorSurface({ children }: { children: ReactNode }) {
  return (
    <PlainBoundary>
      <Suspense fallback={null}>{children}</Suspense>
    </PlainBoundary>
  )
}

/** Last line of defence: any render error becomes one of our pages instead of a blank screen. */
export class CrashBoundary extends Component<{ children: ReactNode }, { failure: { kind: ErrorKind; error: unknown } | null }> {
  state = { failure: null as { kind: ErrorKind; error: unknown } | null }
  static getDerivedStateFromError(error: unknown) {
    return { failure: { kind: classifyError(error, navigator.onLine), error } }
  }
  componentDidCatch(error: unknown) {
    console.error('[Hibu] render crash', error)
  }
  render() {
    const f = this.state.failure
    if (!f) return this.props.children
    return (
      <ErrorSurface>
        <FailurePage kind={f.kind} error={f.error} />
      </ErrorSurface>
    )
  }
}
