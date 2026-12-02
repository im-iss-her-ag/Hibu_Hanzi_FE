import { cloneElement, isValidElement, type ReactElement, type Ref } from 'react'
import { usePresence } from '../hooks/usePresence'

interface PresenceProps {
  show: boolean
  /** Exit duration in ms (fallback timer). Default 200. */
  exit?: number
  onExited?: () => void
  children: ReactElement<{ ref?: Ref<HTMLElement>; 'data-state'?: string; inert?: boolean; 'aria-hidden'?: boolean }>
}

/**
 * Mounts `children` while `show` and keeps it mounted (inert, non-interactive) until its exit animation
 * ends. The child receives `data-state="enter|open|exit"`; style with `[data-state=exit]` in transitions.css.
 * The single child must forward `ref` to a DOM element (plain elements do).
 */
export function Presence({ show, exit = 200, onExited, children }: PresenceProps) {
  const { mounted, state, ref } = usePresence(show, { exitMs: exit, onExited })
  if (!mounted || !isValidElement(children)) return null
  const exiting = state === 'exit'
  return cloneElement(children, {
    ref,
    'data-state': state,
    ...(exiting ? { inert: true, 'aria-hidden': true } : {}),
  })
}
