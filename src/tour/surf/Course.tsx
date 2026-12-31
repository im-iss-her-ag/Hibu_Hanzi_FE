// The waves themselves, one per syllable, with what each carries: gem, spray, drops and the card under it.
import { memo, useId } from 'react'
import { body, heightAt, points, smooth, type Geo, type Wave } from './waves'
import type { SurfSyllable } from './types'

const box = (geo: Geo) => ({ width: geo.w, height: geo.h, viewBox: `0 0 ${geo.w} ${geo.h}` })

const CURL = 'M0 44C0 22 14 4 34 4C49 4 58 14 54 24C51 31 41 31 39 24C38 19 42 17 45 19C44 13 35 13 30 19C23 28 30 40 48 44Z'

/** Where the pearl of a third tone lies: under the lowest point of its dip. */
export function gemOf(geo: Geo, i: number, wave: Wave) {
  if (wave.tone !== 3) return null
  let u = 0
  for (let k = 1; k <= 20; k++) if (heightAt(wave.shape, k / 20) < heightAt(wave.shape, u)) u = k / 20
  const { x0, x1 } = geo.segs[i]
  const size = Math.round(Math.max(18, Math.min(30, geo.s * 0.26)))
  // Kept inside its own wave: a half third tone ends at its lowest point.
  const x = Math.min(x1 - size * 0.55, x0 + (x1 - x0) * u)
  return { x, y: geo.y(heightAt(wave.shape, u)) + size * 0.95, size }
}

/** The card under a wave: what it is and how it is said. */
function cardOf(geo: Geo, i: number) {
  const { x0, x1 } = geo.segs[i]
  const many = geo.segs.length > 1
  const width = Math.min(x1 - x0 + (many ? 4 : 0), many ? 150 : 170)
  return { left: (x0 + x1 - width) / 2, width }
}

function Card({ s }: { s: SurfSyllable }) {
  const changed = s.spoken !== s.written
  return (
    <>
      {s.hanzi && <b lang="zh-Hans">{s.hanzi}</b>}
      <span className={`tr-surf-py tr-surf-t${s.tone}`}>{s.spoken}</span>
      {changed && (
        <small>
          viết <s>{s.written}</s>
        </small>
      )}
    </>
  )
}

export const Course = memo(function Course({ geo, waves, syllables }: { geo: Geo; waves: Wave[]; syllables: SurfSyllable[] }) {
  const pattern = `tr-surf-sea-${useId().replace(/\W/g, '')}`
  return (
    <>
      <svg className="tr-surf-waves" {...box(geo)} aria-hidden="true">
        <defs>
          <pattern id={pattern} width="44" height="22" patternUnits="userSpaceOnUse">
            {[[22, 33], [0, 22], [44, 22], [22, 11]].map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="21" className="tr-surf-scale" />
                <circle cx={x} cy={y} r="14" className="tr-surf-ring" />
                <circle cx={x} cy={y} r="7" className="tr-surf-ring" />
              </g>
            ))}
          </pattern>
        </defs>
        {waves.map((w, i) => {
          const crest = smooth(points(geo, i, w.shape))
          const gloss = smooth(points(geo, i, w.shape, 16, 17).slice(2, -2))
          // Deeper water toward the foot, always well under the lowest point of this crest.
          const lowest = Math.max(...points(geo, i, w.shape).map((p) => p[1]))
          const span = geo.bottom - geo.top
          const depth = [0.4, 0.14].map((up, k) => Math.max(geo.bottom - span * up, lowest + 34 + k * 30))
          const { x0, x1 } = geo.segs[i]
          const swell = (y: number) => {
            const from = x0 - geo.flare - 22
            const n = Math.ceil((x1 + geo.flare + 22 - from) / 44)
            return `M${from} ${y}q11 -11 22 0${'t22 0'.repeat(n * 2 - 1)}V${geo.h + 4}H${from}Z`
          }
          return (
            <g key={i} className={`tr-surf-wave tr-surf-w${w.tone}`}>
              <path className="tr-surf-water" d={body(geo, i, w.shape)} />
              <path className="tr-surf-water-deep" d={body(geo, i, w.shape, 30)} />
              <clipPath id={`${pattern}-${i}`}>
                <path d={body(geo, i, w.shape, 30)} />
              </clipPath>
              <g clipPath={`url(#${pattern}-${i})`}>
                <path className="tr-surf-deep1" d={swell(depth[0])} />
                <path className="tr-surf-deep2" d={swell(depth[1])} />
              </g>
              <path fill={`url(#${pattern})`} d={body(geo, i, w.shape, 30)} />
              <path className="tr-surf-gloss" d={gloss} />
              <path className="tr-surf-rim" d={crest} />
              <path className="tr-surf-crest" d={crest} />
              <path className="tr-surf-dots" d={crest} />
            </g>
          )
        })}
        {/* Rolling foam at both outer feet, beside the cards: it is the sea, not a wall. */}
        {[0, 1].map((end) => {
          const i = end ? waves.length - 1 : 0
          const card = cardOf(geo, i)
          const size = Math.round(Math.min(geo.s * 0.6, 64))
          const x = end ? card.left + card.width + size * 0.95 + 2 : card.left - size * 0.95 - 2
          return (
            <g key={end} className={`tr-surf-curls tr-surf-w${waves[i].tone}`}>
              <path d={CURL} transform={`translate(${x} ${geo.h - geo.seaH - size * 0.62}) scale(${(end ? -size : size) / 60} ${size / 60})`} />
            </g>
          )
        })}
      </svg>
      {waves.map((w, i) => {
        const { x0, x1 } = geo.segs[i]
        const gem = gemOf(geo, i, w)
        const end = geo.y(heightAt(w.shape, 1))
        return (
          <div key={i} aria-hidden="true">
            {w.tone === 2 && (
              <span className="tr-surf-spray" style={{ left: x1 - 6, top: end - 4 }}>
                <i />
                <i />
                <i />
              </span>
            )}
            {w.tone === 4 &&
              [0.56, 0.72, 0.9].map((u, k) => (
                <span
                  key={u}
                  className="tr-surf-drop"
                  style={{ left: x0 + (x1 - x0) * u, top: geo.y(heightAt(w.shape, u)) + 14, animationDelay: `-${k * 0.33}s` }}
                />
              ))}
            {gem && (
              <span className="tr-surf-gem" data-gem={i} style={{ left: gem.x - gem.size / 2, top: gem.y - gem.size / 2, width: gem.size, height: gem.size }}>
                <svg viewBox="0 0 32 32">
                  <path d="M7 6H25L31 13L16 30L1 13Z" fill="#7ff0e4" stroke="#fff3d6" strokeWidth="2.6" strokeLinejoin="round" />
                  <path d="M7 6L11 13L16 6L21 13L25 6M1 13H31M11 13L16 30L21 13" fill="none" stroke="#1d8f9e" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </div>
        )
      })}
      <ol className="tr-surf-cards" aria-label="Các âm cần nói">
        {syllables.slice(0, geo.segs.length).map((s, i) => {
          const { left, width } = cardOf(geo, i)
          return (
            <li key={i} data-narrow={width < 92 || undefined} data-row={(geo.cardH < 44 && !!s.hanzi) || undefined} style={{ left, width, height: geo.cardH, bottom: geo.seaH + 4 }}>
              <Card s={s} />
            </li>
          )
        })}
      </ol>
    </>
  )
})
