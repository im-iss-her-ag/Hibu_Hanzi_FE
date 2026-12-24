// Take a sticker of somebody along: choose a face, with or without the words, then share it or save it. Its own chunk.
import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../../hooks/useSwipe'
import { sfx } from '../../../motion/sfx'
import { LivingMuc, type SoulMood } from '../../soul/rig'
import type { CastLook } from '../types'
import { drawSticker, handOut, STICKER } from './sticker'
import './sticker.css'

const FACES: readonly (readonly [mood: SoulMood, label: string])[] = [['own', 'Mặt ruột'], ['cheer', 'Hò reo'], ['shy', 'Ngượng'], ['pout', 'Dỗi'], ['angry', 'Cáu'], ['tender', 'Thương']]

export default function Sticker({ look, name, words, onBack }: { look: CastLook | null; name: string; words: string; onBack: () => void }) {
  const [mood, setMood] = useState<SoulMood>('own')
  const [said, setSaid] = useState(true)
  const [state, setState] = useState<'drawing' | 'ready' | 'failed'>('drawing')
  const [note, setNote] = useState('')
  const model = useRef<HTMLSpanElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    let alive = true
    setState('drawing')
    setNote('')
    // Drawn aside, and put in place whole: a face chosen in the meantime wins.
    const aside = document.createElement('canvas')
    const svg = model.current!.querySelector('svg')!
    const font = getComputedStyle(document.documentElement).getPropertyValue('--font-display')
    drawSticker(aside, svg, said ? words : '', font).then(
      () => {
        const c = canvas.current
        if (!alive || !c) return
        c.width = c.height = STICKER
        c.getContext('2d')!.drawImage(aside, 0, 0)
        if (!prefersReducedMotion()) c.animate([{ scale: 0.96, rotate: '-1.5deg' }, { scale: 1.02, rotate: '1deg' }, { scale: 1, rotate: '0deg' }], { duration: 260, easing: 'ease-out' })
        setState('ready')
      },
      () => alive && setState('failed'),
    )
    return () => {
      alive = false
    }
  }, [mood, said, look, words])

  const give = async () => {
    try {
      const how = await handOut(canvas.current!, `${name.toLocaleLowerCase('vi').replace(/\s+/g, '-')}-hibu`)
      if (how) sfx.stamp()
      setNote(how === 'saved' ? 'Đã lưu nhãn dán về máy.' : how === 'shared' ? 'Đã gửi đi.' : '')
    } catch {
      setNote('Trình duyệt này chưa lưu được ảnh. Bạn chụp màn hình giúp nhé.')
    }
  }

  return (
    <>
      <div className="pm-body cast-sticker">
        <span ref={model} className="cast-model" aria-hidden="true"><LivingMuc cast={look} mood={mood} size={130} still /></span>
        <div className="cast-sheet" aria-busy={state === 'drawing'}>
          <canvas ref={canvas} width={STICKER} height={STICKER} role="img" aria-label={`Nhãn dán ${name}${said ? `: ${words}` : ''}`} />
          {state === 'failed' && <p>Chưa vẽ được nhãn dán trên trình duyệt này.</p>}
        </div>
        <div className="cast-faces" role="group" aria-label="Vẻ mặt">
          {FACES.map(([m, label]) => <button key={m} type="button" className="pm-chip" aria-pressed={mood === m} onClick={() => setMood(m)}>{label}</button>)}
        </div>
        <label className="cast-words-too"><input type="checkbox" checked={said} onChange={(e) => setSaid(e.target.checked)} /> Kèm câu cửa miệng</label>
        <p className="cast-sub" role="status">{note || 'Ảnh PNG nền trong, vẽ ngay trên máy bạn.'}</p>
      </div>
      <div className="pm-foot">
        <button type="button" className="pm-btn pm-foot-start" onClick={onBack}>Quay lại</button>
        <button type="button" className="pm-btn pm-btn-primary" onClick={give} disabled={state !== 'ready'} data-autofocus>{matchMedia('(pointer: coarse)').matches ? 'Gửi nhãn dán' : 'Lưu nhãn dán'}</button>
      </div>
    </>
  )
}
