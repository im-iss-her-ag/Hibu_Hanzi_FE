import type { PartInfo } from '../core'
import { shortSense } from './text'
import './insight.css'

interface Term {
  glyph: string
  hanViet?: string | null
  meaning?: string | null
}

const toTerm = (p: PartInfo): Term => ({ glyph: p.part, hanViet: p.hanViet, meaning: p.meaningVi })

/** 氵 + 每 = 海, each term with its Hán Việt and meaning. Nothing for characters without parts. */
export function PartsEquation({ parts, result }: { parts: PartInfo[]; result: Term }) {
  if (parts.length === 0) return null
  const terms = [...parts.map(toTerm), result]
  return (
    <ul className="ins-eq" aria-label="Mực giải thích" data-testid="parts-equation">
      {terms.map((t, i) => (
        <li key={i} className={`ins-term${i === terms.length - 1 ? ' ins-result' : ''}`}>
          {i > 0 && (
            <span className="ins-op" aria-hidden="true">
              {i === terms.length - 1 ? (parts.length > 1 ? '=' : '→') : '+'}
            </span>
          )}
          <span className="ins-body">
            <span className="ins-glyph" lang="zh">{t.glyph}</span>
            {t.hanViet && <span className="ins-hv">{t.hanViet}</span>}
            {t.meaning && <span className="ins-mean">{shortSense(t.meaning)}</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Compact form for answers: 女 nữ + 子 tử. */
export function PartsLine({ terms }: { terms: (Term | PartInfo)[] }) {
  if (terms.length === 0) return null
  return (
    <p className="ins-line" data-testid="parts-line">
      {terms.map((x, i) => {
        const t = 'part' in x ? toTerm(x) : x
        return (
          <span key={i} className="ins-line-term">
            {i > 0 && <span className="ins-line-op" aria-hidden="true">+</span>}
            <span className="ins-line-glyph" lang="zh">{t.glyph}</span>
            {t.hanViet && <span className="ins-line-hv">{t.hanViet}</span>}
          </span>
        )
      })}
    </p>
  )
}

/** One memory aid. While loading it holds its place; with nothing to show (offline, no data) it disappears. */
export function Mnemonic({ text, loading, className = '' }: { text: string | null; loading: boolean; className?: string }) {
  if (!text && !loading) return null
  return (
    <p className={`ins-tip ${className}`} data-testid="mnemonic" aria-busy={text ? undefined : true}>
      <b>Mẹo của Mực</b>
      {text ? (
        text
      ) : (
        <>
          <span className="ins-tip-line" aria-hidden="true" />
          <span className="ins-tip-line" aria-hidden="true" />
        </>
      )}
    </p>
  )
}
