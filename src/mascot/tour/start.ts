// The light part of the tour: anyone can ask for one, the rest loads when it is needed.
type Listener = () => void
const listeners = new Set<Listener>()
let wanted = false

/** Ask Mực to show the current screen. */
export function startTour(): void {
  wanted = true
  listeners.forEach((l) => l())
}

/** True once per request. */
export function takeTourRequest(): boolean {
  const w = wanted
  wanted = false
  return w
}

export function onTourRequest(l: Listener): () => void {
  listeners.add(l)
  return () => void listeners.delete(l)
}
