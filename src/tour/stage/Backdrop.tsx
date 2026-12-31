// The stage of land 1.1, a home yard: sky and sun (moon at night), roofs and bamboo, plank floor,
// curtain and valance. Flat shapes; only transform and opacity ever move.
import { memo } from 'react'

const Sprite = ({ cls, box, children, stretch, style }: { cls: string; box: string; children: React.ReactNode; stretch?: boolean; style?: React.CSSProperties }) => (
  <svg className={cls} viewBox={box} preserveAspectRatio={stretch ? 'none' : undefined} style={style} aria-hidden="true">
    {children}
  </svg>
)

const CLOUD = 'M22 80C2 80 0 52 24 50C22 26 56 16 72 34C84 4 134 4 142 36C164 24 188 40 180 58C202 60 198 80 178 80Z'
const BIRD = 'M2 20Q16 0 30 17Q44 0 58 20Q44 12 30 25Q16 12 2 20Z'

function Bamboo() {
  const stalks = [[30, 30], [56, 60], [8, 92]]
  return (
    <>
      {stalks.map(([x, y]) => (
        <g key={x}>
          <rect x={x} y={y} width="9" height={230 - y} rx="4" className="tr-show-leaf-fill" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={x - 1} y={y + 34 + i * 44} width="11" height="4" className="tr-show-leaf2-fill" />
          ))}
        </g>
      ))}
      {[[34, 34, -30], [34, 38, 200], [60, 64, -10], [60, 68, 160], [12, 96, -30], [70, 112, 24], [28, 128, 190], [58, 150, -20]].map(([x, y, g]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y}q22-10 40 2q-20 10-40-2Z`} transform={`rotate(${g} ${x} ${y})`} className="tr-show-leaf-fill" />
      ))}
    </>
  )
}

/** The end of a house: tiled roof with a turned-up eave, a wall, a window that is lit at night. */
function House() {
  return (
    <>
      <path d="M22 70H178V150H22Z" className="tr-show-house-wall" />
      <path d="M2 78C24 72 40 52 52 20H148C160 52 176 72 198 78C190 86 176 88 160 84H40C24 88 10 86 2 78Z" className="tr-show-house-roof" />
      <path d="M50 20H150V11H50Z" className="tr-show-house-ridge" />
      <path d="M70 26L60 80M92 26L88 82M116 26L120 82M136 26L146 80" className="tr-show-house-tile" />
      <rect x="44" y="100" width="34" height="32" rx="4" className="tr-show-house-window" />
      <path d="M61 100V132M44 116H78" className="tr-show-house-frame" />
      <path d="M112 150V108Q112 96 124 96H142Q154 96 154 108V150Z" className="tr-show-house-door" />
    </>
  )
}

function Lantern({ cls }: { cls: string }) {
  return (
    <span className={`tr-show-lantern ${cls}`}>
      <i />
      <svg viewBox="0 0 40 62" aria-hidden="true">
        <rect x="12" y="0" width="16" height="7" rx="2" fill="#f2b33d" />
        <path d="M20 6C40 7 42 43 20 44C-2 43 0 7 20 6Z" fill="#d33f2f" />
        <path d="M20 6C28 14 28 36 20 44C12 36 12 14 20 6Z" fill="#f0653f" />
        <rect x="12" y="43" width="16" height="6" rx="2" fill="#f2b33d" />
        <path d="M16 49L14 61M20 49V62M24 49L26 61" stroke="#f2b33d" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

const STARS = Array.from({ length: 26 }, (_, i) => ({ x: (i * 37.7 + 11) % 100, y: (i * 23.3 + 5) % 52, c: 2 + (i % 4), d: (i % 7) * 0.45 }))

export const Backdrop = memo(function Backdrop() {
  return (
    <div className="tr-show-back" aria-hidden="true">
      <div className="tr-show-rings">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="tr-show-disc" />
      <div className="tr-show-stars">
        {STARS.map((s, i) => (
          <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.c, height: s.c, animationDelay: `-${s.d}s` }} />
        ))}
      </div>
      <Sprite cls="tr-show-cloud c1" box="0 0 200 90">
        <path d={CLOUD} />
      </Sprite>
      <Sprite cls="tr-show-cloud c2" box="0 0 200 90">
        <path d={CLOUD} />
      </Sprite>
      <Sprite cls="tr-show-bird b1" box="0 0 60 30">
        <path d={BIRD} />
      </Sprite>
      <Sprite cls="tr-show-bird b2" box="0 0 60 30">
        <path d={BIRD} />
      </Sprite>
      <Sprite cls="tr-show-hill far" box="0 0 400 100" stretch>
        <path d="M0 100V46C40 18 82 24 118 46C150 66 176 58 214 56C262 54 280 68 310 50C342 34 372 22 400 34V100Z" />
      </Sprite>
      <Sprite cls="tr-show-house left" box="0 0 200 150">
        <House />
      </Sprite>
      <Sprite cls="tr-show-bamboo right" box="0 0 110 230">
        <Bamboo />
      </Sprite>
      <Sprite cls="tr-show-hill near" box="0 0 400 100" stretch>
        <path d="M0 100V34C30 24 58 52 100 74C150 96 250 88 300 76C346 64 370 34 400 40V100Z" />
      </Sprite>
      <Sprite cls="tr-show-floor" box="0 0 400 300" stretch>
        <rect width="400" height="300" className="tr-show-wood" />
        <path d="M0 34H400M0 78H400M0 134H400M0 204H400" className="tr-show-wood-line" />
        <path d="M40 0V34M150 0V34M300 0V34M95 34V78M228 34V78M360 34V78M46 78V134M178 78V134M296 78V134M110 134V204M262 134V204M60 204V300M200 204V300M340 204V300" className="tr-show-wood-line" />
        <rect width="400" height="8" className="tr-show-wood-lip" />
      </Sprite>
      <Sprite cls="tr-show-curtain left" box="0 0 100 600" stretch>
        <Curtain />
      </Sprite>
      <Sprite cls="tr-show-curtain right" box="0 0 100 600" stretch>
        <Curtain />
      </Sprite>
      <Lantern cls="l1" />
      <Lantern cls="l2" />
    </div>
  )
})

/** One side of the curtain, tied back. */
export function Curtain() {
  return (
    <>
      <path className="tr-show-velvet" d="M0 0H92C84 90 96 170 78 250C62 322 38 340 40 366C44 396 62 470 74 600H0Z" />
      <path className="tr-show-velvet-dark" d="M26 0H44C40 120 54 230 30 350C40 450 36 520 42 600H20C24 500 16 430 22 355C40 250 22 130 26 0Z" />
      <path className="tr-show-velvet-light" d="M62 0H76C72 100 80 180 58 274C68 180 58 90 62 0ZM50 390C58 450 66 520 70 600H58C58 520 52 450 50 390Z" />
      <path d="M16 336C34 350 46 354 52 368C38 380 22 376 14 368Z" fill="#f2b33d" />
      <circle cx="46" cy="366" r="8" fill="#f8cf6a" />
    </>
  )
}

export const Valance = memo(function Valance() {
  return (
    <svg className="tr-show-valance" viewBox="0 0 800 50" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} className={i % 2 ? 'tr-show-velvet' : 'tr-show-velvet-dark'} d={`M${i * 50} 0H${i * 50 + 50}V22C${i * 50 + 46} 46 ${i * 50 + 4} 46 ${i * 50} 22Z`} />
      ))}
      <rect width="800" height="12" className="tr-show-velvet-dark" />
      {Array.from({ length: 15 }, (_, i) => (
        <circle key={i} className="tr-show-bulb" cx={i * 50 + 50} cy="24" r="5" style={{ animationDelay: `-${(i % 3) * 0.5}s` }} />
      ))}
    </svg>
  )
})
