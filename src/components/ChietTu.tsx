import { useEffect, useRef, type CSSProperties } from 'react'
import type { BundleCharacter, CharacterDetail, PartInfo } from '../core'
import { partPinyin } from '../core'
import { parseChietTuRoles, type ComponentRole } from '../lib/chietTuRoles'
import { tellWhenRead } from '../mascot/bus'
import { pinyinGap, pinyinSyllables } from '../utils/tone'

/** Tone-coloured pinyin used by the component tiles and the Từ ghép rows. */
export function Py({ text }: { text: string }) {
  return (
    <span className="anat-py">
      {pinyinSyllables(text).map((s, i, all) => (
        <span key={i} className={`py t${s.tone}`}>{s.text}{pinyinGap(all[i + 1])}</span>
      ))}
    </span>
  )
}

const ROLE_LABEL: Record<ComponentRole, string> = { semantic: 'gợi nghĩa', phonetic: 'gợi âm' }

// Labels under a component glyph: Hán Việt (serif), pinyin, meaning, role. Absent data renders nothing.
function CompLabels({ hanViet, pinyin, meaning, radical, role }: { hanViet: string | null; pinyin: string | null; meaning?: string | null; radical?: boolean; role?: ComponentRole | null }) {
  return (
    <span className="anat-c-text">
      {hanViet && <span className="anat-c-hv">{hanViet}</span>}
      {pinyin && <Py text={pinyin} />}
      {meaning && <span className="anat-c-mean">{meaning}</span>}
      {(radical || role) && (
        <span className="anat-c-roles">
          {radical && <span className="anat-c-role is-radical">Bộ thủ</span>}
          {role && <span className={`anat-c-role is-${role}`}>{ROLE_LABEL[role]}</span>}
        </span>
      )}
    </span>
  )
}

interface ChietTuProps {
  character: BundleCharacter
  /** Null while the character is loading: the glyph tiles still render from the bundle, labels follow. */
  detail: CharacterDetail | null
  characters?: readonly BundleCharacter[]
  calligraphy: boolean
  onSelectHanzi?: (hanzi: string) => void
}

/** The "女 + 子 = 好" equation, part of the character hero. Works for 0–5 (and more) components. */
export function ChietTu({ character, detail, characters, calligraphy, onSelectHanzi }: ChietTuProps) {
  const hanzi = character.hanzi
  const box = useRef<HTMLElement>(null)
  const d = detail?.character.hanzi === hanzi ? detail : null
  useEffect(() => tellWhenRead(box.current, { type: 'did', what: 'parts', at: hanzi }), [hanzi, d])
  const parts: PartInfo[] = d
    ? (d.parts ?? [])
    : character.parts.map((part) => ({ part, kind: 'component', hanViet: null, pinyin: null, meaningVi: null, label: null }))
  const decomposed = parts.length > 0
  // An undecomposed character still shows which radical it is filed under.
  const radical = d?.radical ?? null
  const shown = decomposed ? parts : radical && radical.part !== hanzi ? [radical] : []
  if (shown.length === 0) return null

  const full = d?.character
  const primary = character.readings.find((r) => r.isPrimary) ?? character.readings[0]
  const roles = !full || full.chietTuType === 'mnemonic' ? new Map<string, ComponentRole>() : parseChietTuRoles(full.chietTu, shown.map((p) => p.part))
  const font = calligraphy ? ' font-calligraphy' : ''

  return (
    <section ref={box} className="ct" aria-labelledby="anat-h-parts">
      <h2 id="anat-h-parts" className="ct-head">Chiết tự</h2>
      {!decomposed && <p className="anat-note">Chữ độc thể, không tách nhỏ hơn. Thuộc bộ:</p>}
      {/* Keyed by character: the equation assembles once each time a new character opens. */}
      <div key={hanzi} className={`anat-eq${shown.length >= 3 ? ' many' : ''}`} role="group" aria-label={`Các thành phần của ${hanzi}`}>
        {shown.map((p, i) => {
          const role = roles.get(p.part)
          return (
            <span key={i} className="anat-step" style={{ '--i': i } as CSSProperties}>
              {i > 0 && <span className="anat-op" aria-hidden="true">+</span>}
              <button
                type="button"
                className={`anat-item anat-part kind-${p.kind}`}
                onClick={() => onSelectHanzi?.(p.part)}
                title={`Tra "${p.part}"`}
                aria-label={`Tra ${p.part}${p.hanViet ? `, ${p.hanViet}` : ''}${p.meaningVi ? `, ${p.meaningVi}` : ''}${p.kind === 'radical' ? ', bộ thủ' : ''}${role ? `, ${ROLE_LABEL[role]}` : ''}`}
              >
                <span className={`anat-glyph${font}`} lang="zh" aria-hidden="true">{p.part}</span>
                <CompLabels hanViet={p.hanViet} pinyin={p.pinyin ?? partPinyin(p.part, characters)} meaning={p.meaningVi} radical={p.kind === 'radical'} role={role ?? null} />
              </button>
            </span>
          )
        })}
        {decomposed && (
          <span className="anat-step" style={{ '--i': shown.length } as CSSProperties}>
            <span className="anat-op" aria-hidden="true">=</span>
            <span className="anat-item anat-result" role="group" aria-label={`Kết quả ${hanzi}`}>
              <span className={`anat-glyph${font}`} lang="zh">{hanzi}</span>
              {/* The meaning is already the line above, so the result only repeats the reading. */}
              <CompLabels hanViet={primary?.hanViet ?? null} pinyin={primary?.pinyin ?? null} />
            </span>
          </span>
        )}
      </div>
    </section>
  )
}
