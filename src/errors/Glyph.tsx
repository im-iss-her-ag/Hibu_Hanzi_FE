import { useId, type CSSProperties, type ReactNode } from 'react'

export interface StrokeData {
  strokes: string[]
  medians: number[][][]
}

/** Square of printed practice paper (ô mễ tự). */
export function Paper({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`er-paper ${className}`} aria-hidden="true">
      <svg className="er-grid" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100" vectorEffect="non-scaling-stroke" />
      </svg>
      {children}
    </div>
  )
}

/** The data's own coordinate system: 1024 units, y up, baseline at 900. */
function Frame({ children }: { children: ReactNode }) {
  return (
    <svg className="er-glyph" viewBox="0 0 1024 1024">
      <g transform="translate(0 900) scale(1 -1)">{children}</g>
    </svg>
  )
}

/** All strokes as separate shapes; `style(i)` places each one (transforms run around the stroke's own centre). */
export function StrokeGlyph({ data, style, className }: { data: StrokeData; style?: (i: number) => CSSProperties; className?: (i: number) => string }) {
  return (
    <Frame>
      {/* Where the character stood, so the displaced strokes read as "fallen from here". */}
      <path d={data.strokes.join(' ')} className="er-guide" />
      {data.strokes.map((d, i) => (
        <path key={i} d={d} className={`er-stroke ${className?.(i) ?? ''}`} style={style?.(i)} />
      ))}
    </Frame>
  )
}

/** Two halves of the glyph along a cut, so they can drift apart and close again. */
export function CutGlyph({ data }: { data: StrokeData }) {
  const id = useId()
  return (
    <Frame>
      <clipPath id={`${id}a`}>
        <path d="M-400 1500V250L1424 610V1500Z" />
      </clipPath>
      <clipPath id={`${id}b`}>
        <path d="M-400 -700V250L1424 610V-700Z" />
      </clipPath>
      {(['a', 'b'] as const).map((half) => (
        <g key={half} className={`er-half er-half-${half}`}>
          <g clipPath={`url(#${id}${half})`}>
            {data.strokes.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </g>
      ))}
    </Frame>
  )
}

/** Strokes drawn in writing order. `done` = how many are already on the paper; the rest show as a faint guide. */
export function WrittenGlyph({ data, done }: { data: StrokeData; done: number }) {
  const id = useId()
  return (
    <Frame>
      {data.strokes.map((d, i) => (
        <g key={i}>
          <clipPath id={`${id}${i}`}>
            <path d={d} />
          </clipPath>
          <path d={d} className="er-guide" />
          <polyline
            className="er-ink"
            data-on={i < done || undefined}
            clipPath={`url(#${id}${i})`}
            points={data.medians[i].map((p) => p.join(',')).join(' ')}
            pathLength={1}
          />
        </g>
      ))}
    </Frame>
  )
}
