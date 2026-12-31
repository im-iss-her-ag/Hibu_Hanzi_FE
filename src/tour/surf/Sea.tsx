// The world behind the waves: sky, sun or moon, a few things that move. Only transform and opacity move.
import { memo } from 'react'

const STARS = Array.from({ length: 22 }, (_, i) => ({ x: (i * 41.3 + 7) % 100, y: (i * 17.9 + 4) % 46, c: 2 + (i % 3), d: (i % 6) * 0.5 }))
const CLOUD = 'M22 80C2 80 0 52 24 50C22 26 56 16 72 34C84 4 134 4 142 36C164 24 188 40 180 58C202 60 198 80 178 80Z'
// One 80px scallop repeated far past any screen; a strip slides 240px (three of them) and loops.
const SCALLOPS = `M0 14${'c20 0 24-12 40-12s20 12 40 12'.repeat(48)}Z`

export function Strip({ cls }: { cls: string }) {
  return (
    <svg className={cls}>
      <path d={SCALLOPS} />
      <rect y="13" width="100%" height="100%" />
    </svg>
  )
}
const BIRD = 'M2 20Q16 0 30 17Q44 0 58 20Q44 12 30 25Q16 12 2 20Z'

function Cloud({ cls }: { cls: string }) {
  return (
    <svg className={`tr-surf-cloud ${cls}`} viewBox="0 0 200 90">
      <path d={CLOUD} />
    </svg>
  )
}

function Jelly({ cls }: { cls: string }) {
  return (
    <span className={`tr-surf-jelly ${cls}`}>
      <i />
      <svg viewBox="0 0 40 52">
        <path d="M2 24C2 -6 38 -6 38 24Q33 20 29 25Q24 20 20 25Q16 20 11 25Q7 20 2 24Z" />
        <path className="tr-surf-jelly-legs" d="M9 26Q5 34 10 40T8 50M20 26Q17 35 21 41T19 51M31 26Q35 34 30 40T32 50" />
        <circle cx="14" cy="14" r="2.4" />
        <circle cx="26" cy="14" r="2.4" />
      </svg>
    </span>
  )
}

export const Sea = memo(function Sea() {
  return (
    <div className="tr-surf-world" aria-hidden="true">
      <div className="tr-surf-sun">
        <i />
      </div>
      <div className="tr-surf-stars">
        {STARS.map((s, i) => (
          <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.c, height: s.c, animationDelay: `-${s.d}s` }} />
        ))}
      </div>
      <Cloud cls="c1" />
      <Cloud cls="c2" />
      <svg className="tr-surf-gull g1" viewBox="0 0 60 30">
        <path d={BIRD} />
      </svg>
      <svg className="tr-surf-gull g2" viewBox="0 0 60 30">
        <path d={BIRD} />
      </svg>
      <Strip cls="tr-surf-sea far" />
      <span className="tr-surf-boat">
        <svg viewBox="0 0 60 44">
          <path d="M31 2V30H8Z" fill="#fff3d6" />
          <path d="M33 8V30H50Z" fill="#e0503e" />
          <path d="M2 30H58L47 42H13Z" fill="#ffc53d" />
        </svg>
      </span>
      <Strip cls="tr-surf-sea mid" />
      <span className="tr-surf-fish">
        <svg viewBox="0 0 48 30">
          <path d="M4 15C12 2 30 2 36 15C30 28 12 28 4 15Z" fill="#ff8a4c" />
          <path d="M34 15L47 4V26Z" fill="#ffb03d" />
          <path d="M18 7Q24 15 18 23" stroke="#fff3d6" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="11" cy="13" r="2.4" fill="#221a18" />
        </svg>
      </span>
      <Jelly cls="j1" />
      <Jelly cls="j2" />
    </div>
  )
})
