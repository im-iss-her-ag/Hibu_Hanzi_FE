// A part that comes in its own chunk. If it cannot be fetched (offline, a new deploy), only this spot says so.
import { Component, lazy, Suspense, useState, type ComponentType, type ReactNode } from 'react'

class Catch extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export interface LazyPartProps<P> {
  load: () => Promise<ComponentType<P>>
  props: P
  wait: ReactNode
  failed: (retry: () => void) => ReactNode
}

export function LazyPart<P extends object>({ load, props, wait, failed }: LazyPartProps<P>) {
  const make = () => ({ Part: lazy(() => load().then((part) => ({ default: part }))) as unknown as ComponentType<P> })
  // lazy() remembers a failure: trying again takes a new one.
  const [{ Part }, setPart] = useState(make)
  const [attempt, setAttempt] = useState(0)
  const retry = () => {
    setPart(make())
    setAttempt((n) => n + 1)
  }
  return (
    <Catch key={attempt} fallback={failed(retry)}>
      <Suspense fallback={wait}>
        <Part {...props} />
      </Suspense>
    </Catch>
  )
}
