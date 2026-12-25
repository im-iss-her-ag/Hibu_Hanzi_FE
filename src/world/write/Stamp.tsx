// The small red seal, wherever somebody whose name has been written is shown.
import { useHasSeal, useSealCount } from './seals'
import './stamp.css'

export function Stamp({ className = '' }: { className?: string }) {
  return <span className={`wr-stamp ${className}`} lang="zh" role="img" aria-label="Đã có dấu của bạn">印</span>
}
export function SealMark({ id, className }: { id: number; className?: string }) {
  return useHasSeal(id) ? <Stamp className={className} /> : null
}
/** "12/100 dấu"; `none` while the realm has no seal yet. */
export function SealCount({ realm, none = null, lead = '' }: { realm: number; none?: string | null; lead?: string }) {
  const n = useSealCount(realm)
  return n ? `${lead}${n}/100 dấu` : none
}
