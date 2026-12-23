import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import duan from './strokes/duan.json'
import huai from './strokes/huai.json'
import luan from './strokes/luan.json'
import man from './strokes/man.json'
import xin from './strokes/xin.json'
import type { ErrorKind } from './classify'
import { ErrorPage } from './ErrorPage'
import { CutGlyph, Paper, StrokeGlyph, WrittenGlyph } from './Glyph'
import { LESSONS } from './lessons'

export { NotFoundPage } from './NotFound'

const reload = () => window.location.reload()
const Home = () => <a className="er-btn" href="/">Về trang chủ</a>
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** 断 đoạn: the character is cut in two and closes by itself when the connection returns. */
export function OfflinePage({ onRetry = reload }: { onRetry?: () => void }) {
  const [online, setOnline] = useState(false)
  useEffect(() => {
    let t = 0
    const up = () => {
      setOnline(true)
      t = window.setTimeout(onRetry, 1100)
    }
    const down = () => {
      window.clearTimeout(t)
      setOnline(false)
    }
    window.addEventListener('online', up)
    window.addEventListener('offline', down)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('online', up)
      window.removeEventListener('offline', down)
    }
  }, [onRetry])
  return (
    <ErrorPage
      kind="offline"
      title={online ? 'Có mạng lại rồi' : 'Mất mạng rồi'}
      lesson={LESSONS.duan}
      stage={<div data-joined={online || undefined}><Paper><CutGlyph data={duan} /></Paper></div>}
      actions={<button type="button" className="er-btn er-btn-primary" onClick={onRetry}>Thử lại</button>}
    >
      <p>{online ? 'Đang mở lại trang.' : 'Khi có mạng, trang sẽ tự mở lại. Những gì bạn đã học vẫn được lưu trên máy này.'}</p>
    </ErrorPage>
  )
}

// Where each stroke of 坏 comes to rest: x, y (y up, 1024 units), degrees.
const FALLEN = [
  [-70, -500, 4],
  [130, -420, 84],
  [-30, -90, -18],
  [70, -560, 6],
  [30, -225, -42],
  [160, -40, -80],
  [60, -235, 30],
]
/** 坏 hoại: earth that was not packed tight collapses. */
export function ServerErrorPage({ onRetry = reload }: { onRetry?: () => void }) {
  return (
    <ErrorPage
      kind="server"
      title="Máy chủ đang trục trặc"
      code="Lỗi 500"
      lesson={LESSONS.huai}
      stage={
        <Paper>
          <StrokeGlyph
            data={huai}
            style={(i) => ({ '--x': `${FALLEN[i][0]}px`, '--y': `${FALLEN[i][1]}px`, '--r': `${FALLEN[i][2]}deg`, '--i': i }) as CSSProperties}
          />
        </Paper>
      }
      actions={<><button type="button" className="er-btn er-btn-primary" onClick={onRetry}>Thử lại</button><Home /></>}
    >
      <p>Lỗi ở phía chúng tôi, không phải do bạn. Bài học của bạn vẫn còn nguyên trên máy này, vài phút nữa hãy thử lại.</p>
    </ErrorPage>
  )
}

const BUSY_SECONDS = 60
/** 慢 mạn: the wait is shown as the character being written, one stroke at a time. */
export function BusyPage({ onRetry = reload, seconds = BUSY_SECONDS }: { onRetry?: () => void; seconds?: number }) {
  const [left, setLeft] = useState(seconds)
  useEffect(() => {
    const end = Date.now() + seconds * 1000
    const t = window.setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setLeft(s)
      if (s === 0) {
        window.clearInterval(t)
        onRetry()
      }
    }, 250)
    return () => window.clearInterval(t)
  }, [seconds, onRetry])
  const total = man.strokes.length
  const done = Math.min(total, Math.floor(((seconds - left) / seconds) * (total + 1)))
  return (
    <ErrorPage
      kind="busy"
      title="Từ từ một chút"
      code="Lỗi 429"
      lesson={LESSONS.man}
      stage={<Paper><WrittenGlyph data={man} done={done} /></Paper>}
      actions={<button type="button" className="er-btn er-btn-primary" onClick={onRetry} disabled={left > seconds - 5}>Thử ngay</button>}
    >
      <p>Máy bạn vừa gửi khá nhiều yêu cầu cùng lúc. Viết xong chữ này, trang sẽ tự mở lại.</p>
      <p className="er-count" aria-hidden="true">Còn {left} giây</p>
    </ErrorPage>
  )
}

const TANGLED = [
  [250, -330, 74],
  [120, 260, -38],
  [-150, 120, 52],
  [330, 260, -64],
  [-190, 40, 28],
  [330, -60, 81],
  [-330, -60, -47],
]
/** 乱 loạn: strokes in a heap; asking to continue puts them back in order. */
export function CrashPage({ error }: { error?: unknown }) {
  const [tidy, setTidy] = useState(false)
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')
  const busy = useRef(false)
  const go = async () => {
    if (busy.current) return
    busy.current = true
    setTidy(true)
    if (!calm()) await wait(700)
    reload()
  }
  const copy = async () => {
    const e = error as { name?: string; message?: string; stack?: string } | undefined
    // No learner data in here: only the error, the address and the browser.
    const text = [`Hibu Hanzi: ${e?.name ?? 'Error'}: ${e?.message ?? String(error)}`, window.location.href, navigator.userAgent, e?.stack ?? ''].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied('ok')
    } catch {
      setCopied('fail')
    }
  }
  return (
    <ErrorPage
      kind="crash"
      title="Trang này bị rối rồi"
      lesson={LESSONS.luan}
      stage={
        <div data-tidy={tidy || undefined}>
          <Paper>
            <StrokeGlyph
              data={luan}
              style={(i) => ({ '--x': `${TANGLED[i][0]}px`, '--y': `${TANGLED[i][1]}px`, '--r': `${TANGLED[i][2]}deg`, '--i': i }) as CSSProperties}
            />
          </Paper>
        </div>
      }
      actions={
        <>
          <button type="button" className="er-btn er-btn-primary" onClick={go}>Xếp lại và mở tiếp</button>
          <Home />
        </>
      }
    >
      <p>Có lỗi khi hiển thị trang. Bài học của bạn không bị ảnh hưởng.</p>
      {error !== undefined && (
        <p>
          <button type="button" className="er-link" onClick={copy}>
            {copied === 'ok' ? 'Đã chép, bạn có thể dán để gửi cho chúng tôi' : copied === 'fail' ? 'Trình duyệt không cho chép' : 'Chép thông tin lỗi để báo cho chúng tôi'}
          </button>
        </p>
      )}
    </ErrorPage>
  )
}

/** 新 tân: a new version is written while you watch. */
export function UpdatePage({ onReload = reload }: { onReload?: () => void }) {
  const [done, setDone] = useState(0)
  useEffect(() => {
    if (calm()) {
      setDone(xin.strokes.length)
      return
    }
    const t = window.setInterval(() => setDone((n) => (n >= xin.strokes.length ? n : n + 1)), 170)
    return () => window.clearInterval(t)
  }, [])
  return (
    <ErrorPage
      kind="update"
      title="Có bản mới"
      lesson={LESSONS.xin}
      stage={<Paper><WrittenGlyph data={xin} done={done} /></Paper>}
      actions={<button type="button" className="er-btn er-btn-primary" onClick={onReload}>Dùng bản mới</button>}
    >
      <p>Hibu Hanzi vừa được cập nhật khi bạn đang mở trang. Tải lại là xong, bài học của bạn giữ nguyên.</p>
    </ErrorPage>
  )
}

export function FailurePage({ kind, error, onRetry }: { kind: ErrorKind; error?: unknown; onRetry?: () => void }) {
  // Opened directly at /500, /429, /offline there is nothing to reload into: go home instead.
  const home = useCallback(() => window.location.assign('/'), [])
  const retry = onRetry ?? (/^\/(500|429|offline)\/?$/.test(window.location.pathname) ? home : reload)
  if (kind === 'offline') return <OfflinePage onRetry={retry} />
  if (kind === 'server') return <ServerErrorPage onRetry={retry} />
  if (kind === 'busy') return <BusyPage onRetry={retry} />
  if (kind === 'update') return <UpdatePage />
  return <CrashPage error={error} />
}
