import { useSyncExternalStore } from 'react'
import { getSpeakingText, onSpeakingChange } from '../utils/speech'

/** True while `text` is being spoken (or while anything is, when text is omitted). */
export function useSpeaking(text?: string): boolean {
  const current = useSyncExternalStore(onSpeakingChange, getSpeakingText, () => null)
  if (current === null) return false
  return text === undefined ? true : current === text.trim()
}
