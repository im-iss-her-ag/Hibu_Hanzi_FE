import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Brand, HanText, LessonNote, usePageMeta } from './ErrorPage'
import { LESSONS } from './lessons'

// 404 = 迷 "lạc giữa ruộng lúa". The page is that field: hundreds of 米, one 迷 among them. Finding it shows the
// way home. The field is decoration for the eyes and the mouse; the links in the panel do the same job.

interface Field {
  cols: number
  cells: number
  target: number
}

function plant(root: HTMLElement, panel: HTMLElement): Field {
  const { width, height } = root.getBoundingClientRect()
  const size = width < 600 ? 48 : 64
  const cols = Math.max(1, Math.floor(width / size))
  const rows = Math.max(1, Math.ceil(height / size))
  const p = panel.getBoundingClientRect()
  const cw = width / cols
  // Only cells fully in the open: not under the panel, the logo row, or the screen edge.
  const open: number[] = []
  for (let r = 1; r < rows - 1; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw
      const y = r * size
      const hidden = x + cw > p.left - 8 && x < p.right + 8 && y + size > p.top - 8 && y < p.bottom + 8
      if (!hidden && y + size <= height) open.push(r * cols + c)
    }
  }
  return { cols, cells: cols * rows, target: open.length ? open[Math.floor(Math.random() * open.length)] : -1 }
}

export function NotFoundPage() {
  usePageMeta('Không tìm thấy trang', true)
  const root = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLElement>(null)
  const home = useRef<HTMLAnchorElement>(null)
  const [field, setField] = useState<Field | null>(null)
  const [found, setFound] = useState(false)
  const [trodden, setTrodden] = useState<ReadonlySet<number>>(new Set())

  useLayoutEffect(() => {
    const sow = () => {
      if (root.current && panel.current) setField(plant(root.current, panel.current))
      setTrodden(new Set())
    }
    sow()
    let width = window.innerWidth
    const onResize = () => {
      if (window.innerWidth === width) return // mobile browser bars showing / hiding
      width = window.innerWidth
      sow()
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (found) home.current?.focus()
  }, [found])

  return (
    <div className="er er-404" ref={root} data-found={found || undefined}>
      <div
        className="er-field"
        aria-hidden="true"
        lang="zh"
        style={{ gridTemplateColumns: `repeat(${field?.cols ?? 1}, 1fr)` }}
        onClick={(e) => {
          const i = Number((e.target as HTMLElement).dataset.i ?? -1)
          if (!field || i < 0 || found) return
          if (i === field.target) setFound(true)
          else setTrodden((s) => new Set(s).add(i))
        }}
      >
        {field &&
          Array.from({ length: field.cells }, (_, i) => (
            <span
              key={i}
              data-i={i}
              data-target={i === field.target || undefined}
              data-trodden={trodden.has(i) || undefined}
              style={{ rotate: `${((i * 37) % 13) - 6}deg`, animationDelay: `${(i % field.cols) * 18}ms` }}
            >
              {i === field.target ? '迷' : '米'}
            </span>
          ))}
      </div>
      <header className="er-top"><Brand /></header>
      <main className="er-panel" ref={panel}>
        <h1>{found ? 'Thấy đường ra rồi' : 'Bạn đi lạc rồi'}</h1>
        <div className="er-body" role="status">
          <p>{found ? 'Chữ 迷 (mê) nghĩa là lạc đường. Giờ thì bạn không lạc nữa.' : 'Trang này không có, hoặc đã chuyển sang địa chỉ khác.'}</p>
          {!found && <p className="er-hint"><HanText>Thử tìm chữ 迷 duy nhất giữa ruộng 米 này.</HanText></p>}
        </div>
        <div className="er-actions">
          <a ref={home} className="er-btn er-btn-primary" href="/">Về trang chủ</a>
        </div>
        <LessonNote lesson={LESSONS.mi} />
      </main>
      <footer className="er-code">Lỗi 404</footer>
    </div>
  )
}
