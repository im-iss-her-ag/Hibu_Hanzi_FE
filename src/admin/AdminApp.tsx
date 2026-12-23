import { LogOut } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { AdminError, adminApi, tokenStore } from './api'
import { FilterBar } from './FilterBar'
import { ReviewList } from './ReviewList'
import { useFilters } from './useFilters'
import { ErrorPage } from '../errors/ErrorPage'
import { Paper, WrittenGlyph } from '../errors/Glyph'
import type { Lesson } from '../errors/lessons'
import jin from '../errors/strokes/jin.json'
import './admin.css'

// Entry for /admin, loaded lazily from main.tsx so learners never download it.
export default function AdminApp() {
  const [signedIn, setSignedIn] = useState(() => Boolean(tokenStore.get()))

  if (!signedIn) return <TokenGate onSignedIn={() => setSignedIn(true)} />
  return (
    <AdminShell
      onSignOut={() => {
        tokenStore.clear()
        setSignedIn(false)
      }}
    />
  )
}

function AdminShell({ onSignOut }: { onSignOut: () => void }) {
  const [filters, update] = useFilters()

  return (
    <div className="adm">
      <header className="adm-header">
        <div>
          <h1>Duyệt dữ liệu</h1>
          <p className="adm-muted adm-small">Đọc kỹ, đúng thì duyệt; sai thì sửa ngay tại chỗ. Chỉ dòng đã duyệt mới hiện trên app.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-quiet" onClick={onSignOut}>
          <LogOut size={14} aria-hidden /> Thoát
        </button>
      </header>
      <FilterBar filters={filters} onChange={update} />
      <main>
        <ReviewList filters={filters} onPage={(page) => update({ page })} onUnauthorized={onSignOut} />
      </main>
    </div>
  )
}

// Copied from the reviewed library, like src/errors/lessons.ts.
const LESSON: Lesson = { hanzi: '禁', hanViet: 'cấm', pinyin: 'jìn', meaning: 'cấm', level: 4, mnemonic: 'Khu rừng 林 có bàn thờ thần 示, ai cũng bị cấm bước vào.' }

function TokenGate({ onSignedIn }: { onSignedIn: () => void }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [checking, setChecking] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setChecking(true)
    setError(null)
    try {
      await adminApi.stats('hsk3', value.trim())
      tokenStore.set(value.trim())
      onSignedIn()
    } catch (err) {
      setError(
        err instanceof AdminError && err.status === 401
          ? 'Mã không đúng.'
          : err instanceof AdminError && err.status === 503
            ? 'Trang quản trị chưa được bật trên máy chủ.'
            : /[^\x20-\x7e]/.test(value.trim())
              ? 'Mã chỉ gồm ký tự ASCII (không dấu, không ký tự đặc biệt).'
              : 'Không kết nối được máy chủ.',
      )
    } finally {
      setChecking(false)
    }
  }

  return (
    <ErrorPage
      kind="gate"
      title="Khu vực biên tập"
      lesson={LESSON}
      stage={<Paper><WrittenGlyph data={jin} done={jin.strokes.length} /></Paper>}
      actions={
        <form onSubmit={submit} className="er-form">
          <label>
            Mã quản trị
            <input type="password" value={value} onChange={(e) => setValue(e.target.value)} autoFocus autoComplete="current-password" aria-invalid={error ? true : undefined} />
          </label>
          {error && <p className="er-form-error" role="alert">{error}</p>}
          <div className="er-actions">
            <button type="submit" className="er-btn er-btn-primary" disabled={!value.trim() || checking}>
              {checking ? 'Đang kiểm tra…' : 'Vào'}
            </button>
            <a className="er-btn" href="/">Về trang chủ</a>
          </div>
        </form>
      }
    >
      <p>Trang này dành cho nhóm duyệt nội dung.</p>
    </ErrorPage>
  )
}
