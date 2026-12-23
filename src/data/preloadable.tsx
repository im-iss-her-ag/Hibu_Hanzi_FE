// A lazy component that can be fetched ahead of time and then renders without suspending, so a
// prefetched dialog opens instantly (React.lazy alone always shows its fallback once).
import { lazy, useState, type ComponentType } from 'react'

export function preloadable<P extends object>(load: () => Promise<ComponentType<P>>) {
  let loaded: ComponentType<P> | null = null
  let pending: Promise<ComponentType<P>> | null = null
  const fetchOnce = () =>
    (pending ??= load().then(
      (component) => (loaded = component),
      (error: unknown) => {
        pending = null // a failed prefetch (offline) may succeed later
        throw error
      },
    ))
  // A failed render-time load throws to the error boundary.
  const Lazy = lazy(async () => ({ default: await fetchOnce() }))

  function Preloadable(props: P) {
    // Fixed per mount: switching component type later would remount and lose state.
    const [Component] = useState<ComponentType<P>>(() => loaded ?? (Lazy as unknown as ComponentType<P>))
    return <Component {...props} />
  }
  Preloadable.preload = () => void fetchOnce().catch(() => {})
  return Preloadable
}
