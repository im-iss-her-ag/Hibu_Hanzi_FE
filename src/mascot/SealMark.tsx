import { MARKS, type MarkKind } from './marks'
import './mascot.css'

export { MARKS, markFor, type MarkKind } from './marks'

/** The red print a seal leaves. `animate` stamps it in (scale down + settle). */
export function SealMark({ kind, size = 72, animate = false, className = '' }: { kind: MarkKind; size?: number; animate?: boolean; className?: string }) {
  const m = MARKS[kind]
  return (
    <span
      className={`seal-mark${m.han.length > 1 ? ' seal-mark-2' : ''}${animate ? ' is-stamping' : ''} ${className}`}
      style={{ ['--seal-size' as string]: `${size}px` }}
      role="img"
      aria-label={`Dấu ${m.han}, ${m.hanViet}: ${m.meaning}`}
    >
      <span lang="zh" aria-hidden="true">{m.han}</span>
    </span>
  )
}
