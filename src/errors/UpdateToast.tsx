import { useEffect, useState } from 'react'
import { applyUpdate, onUpdateReady } from '../pwa'
import './errors.css'

/** A new version is downloaded and waiting. Never interrupts: the learner decides when to switch. */
export function UpdateToast() {
  const [ready, setReady] = useState(false)
  useEffect(() => onUpdateReady(() => setReady(true)), [])
  if (!ready) return null
  return (
    <div className="er-toast" role="status">
      <span>Có bản mới</span>
      <button type="button" onClick={() => applyUpdate()}>Tải lại</button>
      <button type="button" onClick={() => setReady(false)}>Để sau</button>
    </div>
  )
}
