import { memo } from 'react'
import './mascot.css'

export type SonMood = 'idle' | 'stamp' | 'proud'

/** Son: the vermilion seal. Appears only when something is finished. Decorative: screen readers skip it. */
export const Son = memo(function Son({ mood = 'idle', size, className = '' }: { mood?: SonMood; size?: number; className?: string }) {
  return (
    <svg
      className={`son son-${mood} ${className}`}
      viewBox="0 0 100 112"
      style={size ? { height: size, width: (size * 100) / 112 } : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <g className="son-body">
        <path className="son-knob" d="M34 34V22C34 12 41 6 50 6s16 6 16 16v12Z" />
        <path className="son-hole" d="M44 22a6 6 0 1 1 12 0 6 6 0 0 1-12 0Z" />
        <g className="son-hand son-hand-l"><path d="M19 60C9 61 6 67 7 75" /></g>
        <g className="son-hand son-hand-r"><path d="M81 60c10 1 13 7 12 15" /></g>
        <rect className="son-block" x="16" y="30" width="68" height="62" rx="16" />
        <path className="son-foot" d="M16 84h68v8a10 10 0 0 1-10 10H26a10 10 0 0 1-10-10Z" />
        <path className="son-shine" d="M26 50c0-6 3-10 9-10" />
        {mood === 'proud' ? (
          <path className="son-line" d="M31 60c2-7 12-7 14 0M55 60c2-7 12-7 14 0" />
        ) : mood === 'stamp' ? (
          <path className="son-line" d="m32 54 11 5-11 5M68 54l-11 5 11 5" />
        ) : (
          <g className="son-eyes">
            {[38, 62].map((cx) => (
              <g key={cx}>
                <circle className="son-white" cx={cx} cy="59" r="8.5" />
                <circle className="son-dark" cx={cx} cy="60" r="5" />
                <circle className="son-white" cx={cx + 1.8} cy="58" r="1.7" />
              </g>
            ))}
          </g>
        )}
        <path className="son-line son-line-thin" d={mood === 'stamp' ? 'M46 74h8' : 'M44 72c3 4 9 4 12 0'} />
      </g>
    </svg>
  )
})
