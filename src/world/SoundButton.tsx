// The sound of Xứ Mực: what is heard follows the place (useSound), the button only turns it on and off.
import { useEffect, type ReactNode } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { setMucSound, useMucSound } from '../motion/mucSound'
import { hush, play } from './sound'
import type { Spot } from './sound-plan'

let here: Spot | null = null

/** While this is mounted and the sound is on, the place is heard. */
export function useSound({ realm, sky, weather, air }: Spot) {
  const on = useMucSound()
  useEffect(() => {
    here = { realm, sky, weather, air }
    if (!on) return
    const go = () => here && play(here)
    go()
    // Left on from last time, it waits: a browser only lets sound start from a touch or a key.
    window.addEventListener('pointerup', go, true)
    window.addEventListener('keydown', go, true)
    return () => {
      window.removeEventListener('pointerup', go, true)
      window.removeEventListener('keydown', go, true)
    }
  }, [on, realm, sky, weather, air])
  useEffect(() => {
    if (!on) hush()
  }, [on])
  useEffect(() => () => { here = null; hush() }, [])
}

export function SoundButton({ className, children }: { className?: string; children?: ReactNode }) {
  const on = useMucSound()
  const label = on ? 'Tắt tiếng' : 'Bật tiếng'
  return (
    <button
      type="button"
      className={className}
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={() => {
        setMucSound(!on)
        // Inside the tap itself, or Safari stays mute.
        if (!on && here) play(here)
      }}
    >
      {on ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />} {children}
    </button>
  )
}
