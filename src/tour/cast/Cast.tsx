import type { CSSProperties } from 'react'
import { castBeat, castPicture } from './art'
import './cast.css'

interface ArtProps {
  /** A character of the chapter, or one of the land's own variants ('明*', '天*'). */
  char: string
  /** Eyes shut and breathing slowly. */
  asleep?: boolean
}

/** The living picture, filling its parent and standing on its bottom edge. */
export function CastArt({ char, asleep }: ArtProps) {
  const p = castPicture(char)
  if (!p) return null
  const beat = castBeat(char)
  const style = { '--tr-cast-delay': `${(-beat * 6).toFixed(2)}s`, '--tr-cast-pace': `${(2.9 + beat * 1.3).toFixed(2)}s`, '--tr-cast-foot': `${(p.foot * 100).toFixed(1)}%` } as CSSProperties
  return (
    <span className={`tr-cast-art${asleep ? ' tr-cast-asleep' : ''}`} style={style}>
      <img src={asleep ? p.shut : p.open} alt="" draggable={false} decoding="async" />
      {!asleep && p.blink && <img className="tr-cast-blink" src={p.shut} alt="" draggable={false} decoding="async" />}
    </span>
  )
}

/** What a character leaves behind, in a square of `size` px. Decorative: name it where it is used. */
export function Cast({ char, size, asleep, className = '' }: ArtProps & { size: number; className?: string }) {
  return (
    <span className={`tr-cast ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <CastArt char={char} asleep={asleep} />
    </span>
  )
}
