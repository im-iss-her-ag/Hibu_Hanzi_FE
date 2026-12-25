// "Cài Mực lên máy", a card at the foot of the map. Shows only where it can be done, and stays away once closed.
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { offer, type InstallPrompt } from './install'
import './install.css'

const KEY = 'hibu_muc_install'
declare global {
  interface Window {
    /** Caught by muc.html: the event may fire before this chunk arrives. */
    mucPrompt?: InstallPrompt
  }
}
const stored = () => {
  try {
    return localStorage.getItem(KEY) !== null
  } catch {
    return false
  }
}

export default function Install() {
  const [prompt, setPrompt] = useState(() => window.mucPrompt ?? null)
  const [gone, setGone] = useState(stored)
  useEffect(() => {
    const ready = (e: Event) => {
      e.preventDefault()
      window.mucPrompt = e as InstallPrompt
      setPrompt(window.mucPrompt)
    }
    const done = () => setGone(true)
    window.addEventListener('beforeinstallprompt', ready)
    window.addEventListener('appinstalled', done)
    return () => {
      window.removeEventListener('beforeinstallprompt', ready)
      window.removeEventListener('appinstalled', done)
    }
  }, [])

  const how = offer({
    own: document.querySelector('link[rel="manifest"]')?.getAttribute('href')?.endsWith('muc.webmanifest') ?? false,
    installed: window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true,
    dismissed: gone,
    prompt: prompt !== null,
    userAgent: navigator.userAgent,
    touchPoints: navigator.maxTouchPoints,
  })
  if (!how) return null

  const close = () => {
    try {
      localStorage.setItem(KEY, 'no')
    } catch {
      // storage blocked: it is gone for this visit
    }
    setGone(true)
  }
  const install = async () => {
    if (!prompt) return
    // One prompt per event, whatever the answer.
    window.mucPrompt = undefined
    setPrompt(null)
    try {
      await prompt.prompt()
      if ((await prompt.userChoice).outcome === 'dismissed') close()
    } catch {
      // The browser withdrew the offer.
    }
  }

  return (
    <aside className="wd-install" aria-label="Cài Mực lên máy">
      <img src="/icons/muc.svg" alt="" width="44" height="44" />
      <p>
        <b>Cài Mực lên máy</b>
        {how === 'ios' ? 'Bấm nút Chia sẻ của Safari, rồi chọn thêm vào Màn hình chính.' : 'Để ra màn hình chính, bấm một cái là gặp cả xóm.'}
      </p>
      {how === 'button' && <button type="button" className="wd-pill" onClick={() => void install()}>Cài Mực</button>}
      <button type="button" className="wd-install-x" onClick={close} aria-label="Đừng nhắc nữa" title="Đừng nhắc nữa"><X size={18} aria-hidden="true" /></button>
    </aside>
  )
}
