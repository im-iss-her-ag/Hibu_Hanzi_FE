import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { ChevronDown, Volume2 } from 'lucide-react'
import type { BundleCharacter, CharacterDetail, PartInfo, RadicalFamily, Word } from '../core'
import { charactersWithRadical, findFamily, partPinyin } from '../core'
import { parseChietTuRoles, type ComponentRole } from '../lib/chietTuRoles'
import { speakChinese } from '../utils/speech'
import { WordExamples } from './WordExamples'
import { Collapse } from './Collapse'
import { pinyinSyllables } from '../utils/tone'
import { POS_LABEL, posSummary, senseGroups } from '../lib/wordSenses'

const WORDS_PREVIEW = 8
const FAMILY_PREVIEW = 24

// Newly revealed extras fade/rise in with a 30ms stagger, capped at 6 steps.
const revealStyle = (i: number): CSSProperties => ({ '--reveal-i': Math.min(i, 5) } as CSSProperties)
const HAN_RUN = /([㐀-鿿豈-﫿]+)/

interface RightBreakdownProps {
  detail: CharacterDetail | null
  isLoading: boolean
  onSelectHanzi: (hanzi: string) => void
  displayMode?: 'modern' | 'components'
  // Fallback pinyin lookup for parts the API sent without one (offline sample).
  characters?: readonly BundleCharacter[]
  families?: readonly RadicalFamily[]
  onBrowseRadical?: (form: string) => void
  // Every word in the bundle; the breakdown picks the ones containing this character (the API detail has none).
  allWords?: readonly Word[]
  // Called when a Từ ghép row is clicked (not on its character buttons or speaker).
  onSelectWord?: (word: string) => void
  // Opens the Hán Việt quiz on words containing this character.
  onQuizWords?: (hanzi: string) => void
}

function Py({ text }: { text: string }) {
  return (
    <span className="anat-py">
      {pinyinSyllables(text).map((s, i) => (
        <span key={i} className={`py t${s.tone}`}>{s.text}{' '}</span>
      ))}
    </span>
  )
}

// Han runs inside prose are set in the Han face so component glyphs read as glyphs.
function Prose({ text }: { text: string }) {
  return (
    <>
      {text.split(HAN_RUN).map((chunk, i) =>
        i % 2 === 1 ? <span key={i} className="anat-han" lang="zh">{chunk}</span> : <Fragment key={i}>{chunk}</Fragment>,
      )}
    </>
  )
}

// Labels under a component glyph: Hán Việt (serif), pinyin, meaning, role chip. Absent data renders nothing.
const ROLE_LABEL: Record<ComponentRole, string> = { semantic: 'gợi nghĩa', phonetic: 'gợi âm' }

function CompLabels({ hanViet, pinyin, meaning, radical, role }: { hanViet: string | null; pinyin: string | null; meaning: string | null; radical?: boolean; role?: ComponentRole | null }) {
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

function Skeleton() {
  return (
    <div className="anat anat-skel" role="status" aria-busy="true" aria-label="Đang tải chiết tự">
      <section className="anat-sec">
        <div className="sec-head"><span className="label">Chiết tự</span></div>
        <div className="anat-skel-bars">
          <span className="skel-line" style={{ width: '60%', height: 14 }} />
          <span className="skel-line" style={{ width: '85%', height: 14 }} />
          <span className="skel-line" style={{ width: '40%', height: 14 }} />
        </div>
      </section>
      <div className="anat-cols">
        {[0, 1].map((i) => (
          <div key={i} className="anat-col">
            <span className="skel-line" style={{ width: 88 }} />
            <span className="skel-line" style={{ width: '100%', height: 14 }} />
            <span className="skel-line" style={{ width: '92%', height: 14 }} />
            <span className="skel-line" style={{ width: '60%', height: 14 }} />
          </div>
        ))}
      </div>
      <section className="anat-sec">
        <div className="sec-head"><span className="label">Từ ghép</span></div>
        <div className="anat-words">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="anat-word">
              <span className="skel-line" style={{ width: 56, height: 22 }} />
              <span className="anat-word-body">
                <span className="skel-line" style={{ width: '45%' }} />
                <span className="skel-line" style={{ width: '75%' }} />
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export function RightBreakdown({
  detail,
  isLoading,
  onSelectHanzi,
  displayMode = 'modern',
  characters,
  families = [],
  onBrowseRadical,
  allWords,
  onSelectWord,
  onQuizWords,
}: RightBreakdownProps) {
  const isComponents = displayMode === 'components'
  const [showAllWords, setShowAllWords] = useState(false)
  const [showAllFamily, setShowAllFamily] = useState(false)
  const hanzi = detail?.character?.hanzi
  useEffect(() => { setShowAllWords(false); setShowAllFamily(false) }, [hanzi])

  const words = useMemo(() => {
    if (!hanzi) return []
    const own = detail?.words ?? []
    const pool = own.length > 0 ? own : (allWords ?? []).filter((w) => w.word.includes(hanzi))
    return pool
      .filter((w) => w.word !== hanzi).sort(
      (a, b) =>
        (a.hsk2Level ?? a.hsk3Level ?? 99) - (b.hsk2Level ?? b.hsk3Level ?? 99) ||
        a.word.length - b.word.length ||
        a.id - b.id,
    )
  }, [detail, allWords, hanzi])

  // The character as a word in its own right (好, 看): its usage note + sentences are shown above Từ ghép.
  const selfWord = useMemo(() => (hanzi ? (allWords ?? []).find((w) => w.word === hanzi) ?? null : null), [allWords, hanzi])

  const ownFamily = useMemo(() => (hanzi ? findFamily(families, hanzi) : null), [families, hanzi])
  const familyChars = useMemo(
    () => (ownFamily && characters ? charactersWithRadical(characters, ownFamily) : []),
    [ownFamily, characters],
  )

  if (isLoading) return <Skeleton />
  if (!detail) return null

  const { character, radical, parts = [] } = detail
  const pinyinOf = (p: PartInfo) => p.pinyin ?? partPinyin(p.part, characters)
  const primary = character.readings.find((r) => r.isPrimary) ?? character.readings[0]
  const decomposed = parts.length > 0
  // chietTuType says what the chietTu text is: a real origin, or a folk memory aid.
  const chietTuIsMnemonic = character.chietTuType === 'mnemonic'
  // An undecomposed character still shows which radical it is filed under.
  const shownParts = decomposed ? parts : radical && radical.part !== character.hanzi ? [radical] : []
  const many = parts.length >= 4
  const roles = chietTuIsMnemonic ? new Map<string, ComponentRole>() : parseChietTuRoles(character.chietTu, shownParts.map((p) => p.part))
  const browsable = shownParts
    .filter((p) => p.kind === 'radical')
    .map((p) => findFamily(families, p.part))
    .filter((f, i, all): f is RadicalFamily => f !== null && f.count > 1 && all.findIndex((g) => g?.key === f.key) === i)

  const origin = chietTuIsMnemonic ? null : character.chietTu
  const mnemonics = [character.mnemonicVi, chietTuIsMnemonic ? character.chietTu : null].filter(
    (t, i, all): t is string => !!t && all.indexOf(t) === i,
  )

  const shownWords = showAllWords ? words : words.slice(0, WORDS_PREVIEW)
  const shownWordKeys = shownWords.map((x) => x.word)
  const glyphFont = isComponents ? 'font-calligraphy' : ''
  const shownFamily = showAllFamily ? familyChars : familyChars.slice(0, FAMILY_PREVIEW)

  return (
    <div className="anat" key={character.hanzi}>
      {shownParts.length > 0 && (
        <section className="anat-sec" aria-labelledby="anat-h-parts">
          <div className="sec-head">
            <h2 id="anat-h-parts" className="label">Chiết tự</h2>
          </div>
          {!decomposed && <p className="anat-note">Chữ độc thể, không tách nhỏ hơn. Thuộc bộ:</p>}
          <div className={`anat-eq${many ? ' many' : ''}`} role="group" aria-label={`Các thành phần của ${character.hanzi}`}>
            {shownParts.map((p, i) => (
              <span key={i} className="anat-step" style={{ '--i': i } as CSSProperties}>
                {decomposed && i > 0 && <span className="anat-op" aria-hidden="true">+</span>}
                <button
                  type="button"
                  className={`anat-item anat-part kind-${p.kind}`}
                  onClick={() => onSelectHanzi(p.part)}
                  title={`Tra "${p.part}"`}
                  aria-label={`Tra ${p.part}${p.hanViet ? `, ${p.hanViet}` : ''}${p.meaningVi ? `, ${p.meaningVi}` : ''}${p.kind === 'radical' ? ', bộ thủ' : ''}${roles.has(p.part) ? `, ${ROLE_LABEL[roles.get(p.part)!]}` : ''}`}
                >
                  <span className={`anat-glyph ${glyphFont}`} lang="zh" aria-hidden="true">{p.part}</span>
                  <CompLabels hanViet={p.hanViet} pinyin={pinyinOf(p)} meaning={p.meaningVi} radical={p.kind === 'radical'} role={roles.get(p.part) ?? null} />
                </button>
              </span>
            ))}
            {decomposed && (
              <span className="anat-step" style={{ '--i': shownParts.length } as CSSProperties}>
                <span className="anat-op" aria-hidden="true">=</span>
                <span className="anat-item anat-result" role="group" aria-label={`Kết quả ${character.hanzi}`}>
                  <span className={`anat-glyph ${glyphFont}`} lang="zh">{character.hanzi}</span>
                  <CompLabels hanViet={primary?.hanViet ?? null} pinyin={primary?.pinyin ?? null} meaning={primary?.meaningVi ?? null} />
                </span>
              </span>
            )}
          </div>
          {browsable.length > 0 && onBrowseRadical && (
            <div className="anat-browse">
              {browsable.map((f) => (
                <button key={f.key} type="button" className="anat-link" onClick={() => onBrowseRadical(f.key)}>
                  {f.count} chữ cùng bộ <span lang="zh" className="anat-han">{f.display}</span> ({f.info.hanViet ?? f.key})
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {ownFamily && familyChars.length > 0 && (
        <section className="anat-sec" aria-labelledby="anat-h-family">
          <div className="sec-head">
            <h2 id="anat-h-family" className="label">
              Chữ thuộc bộ <span className="anat-han" lang="zh">{ownFamily.key}</span>
            </h2>
            <span className="anat-count">{familyChars.length}</span>
          </div>
          <div className="anat-family">
            {shownFamily.map((c, idx) => {
              const r = c.readings.find((x) => x.isPrimary) ?? c.readings[0]
              return (
                <button key={c.hanzi} type="button" className={`anat-fcell${idx >= FAMILY_PREVIEW ? ' anat-reveal' : ''}`} style={idx >= FAMILY_PREVIEW ? revealStyle(idx - FAMILY_PREVIEW) : undefined} onClick={() => onSelectHanzi(c.hanzi)} title={r ? `${c.hanzi} · ${r.pinyin}` : c.hanzi}>
                  <span className="anat-fglyph" lang="zh">{c.hanzi}</span>
                  <span className="anat-fhv">{r?.hanViet ?? ''}</span>
                </button>
              )
            })}
          </div>
          {familyChars.length > FAMILY_PREVIEW && (
            <button type="button" className="anat-link anat-more" aria-expanded={showAllFamily} onClick={() => setShowAllFamily((v) => !v)}>
              {showAllFamily ? 'Thu gọn' : `Xem thêm ${familyChars.length - FAMILY_PREVIEW} chữ`}
            </button>
          )}
        </section>
      )}

      {(origin || mnemonics.length > 0) && (
        <div className="anat-cols">
          {origin && (
            <section className="anat-col is-origin" aria-labelledby="anat-h-origin">
              <div className="sec-head">
                <h2 id="anat-h-origin" className="label">Nguồn gốc</h2>
              </div>
              <p className="anat-text"><Prose text={origin} /></p>
            </section>
          )}
          {mnemonics.length > 0 && (
            <section className="anat-col is-mnemonic" aria-labelledby="anat-h-mnemonic">
              <div className="sec-head">
                <h2 id="anat-h-mnemonic" className="label">Mẹo nhớ</h2>
              </div>
              {mnemonics.map((t, i) => (
                <p key={i} className="anat-text"><Prose text={t} /></p>
              ))}
            </section>
          )}
        </div>
      )}

      {selfWord && (
        <section className="anat-sec" aria-labelledby="anat-h-usage">
          <div className="sec-head">
            <h2 id="anat-h-usage" className="label">Cách dùng <span className="anat-han" lang="zh">{selfWord.word}</span></h2>
          </div>
          {selfWord.meaningVi && selfWord.pos && (
            <p className="anat-usage-mean"><SenseList meaning={selfWord.meaningVi} pos={selfWord.pos} /></p>
          )}
          {/* Fetched with the visible compounds, so opening their "Ví dụ" needs no further request. */}
          <WordExamples word={selfWord.word} siblings={shownWordKeys} className="is-self" />
        </section>
      )}

      {words.length > 0 && (
        <section className="anat-sec" aria-labelledby="anat-h-words">
          <div className="sec-head">
            <h2 id="anat-h-words" className="label">Từ ghép</h2>
            <span className="anat-count">{words.length}</span>
            {onQuizWords && words.length >= 4 && (
              <button type="button" className="hq-entry" onClick={() => onQuizWords(character.hanzi)}>Đoán nghĩa</button>
            )}
          </div>
          <ul className="anat-words">
            {shownWords.map((w, idx) => (
              <WordRow key={w.id} reveal={idx >= WORDS_PREVIEW ? idx - WORDS_PREVIEW : -1} w={w} current={character.hanzi} onSelectHanzi={onSelectHanzi} onSelectWord={onSelectWord} siblings={shownWordKeys} />
            ))}
          </ul>
          {words.length > WORDS_PREVIEW && (
            <button type="button" className="anat-link anat-more" aria-expanded={showAllWords} onClick={() => setShowAllWords((v) => !v)}>
              {showAllWords ? 'Thu gọn' : `Xem thêm ${words.length - WORDS_PREVIEW} từ`}
            </button>
          )}
        </section>
      )}
    </div>
  )
}

// pos is added to Word by the data side; read it defensively until the type carries it.

// A meaning split into part-of-speech groups: chip + text, one group per line. Without valid pos data
// it is the plain meaning text, exactly as before.
function SenseList({ meaning, pos }: { meaning: string; pos: string | null | undefined }) {
  const groups = senseGroups(meaning, pos)
  if (groups.length === 1 && groups[0].pos === null) return <>{meaning}</>
  return (
    <>
      {groups.map((g, i) => (
        <span key={i} className="anat-sense">
          {g.pos && <><span className="pos-tag">{POS_LABEL[g.pos]}</span><span className="sr-only">: </span></>}
          {g.text}
        </span>
      ))}
    </>
  )
}

// One "Từ ghép" row. The meaning is clamped to 2 lines; "Ví dụ" un-clamps it and shows usage + example sentences.
function WordRow({ w, current, onSelectHanzi, onSelectWord, siblings, reveal }: {
  reveal: number
  w: Word
  current: string
  onSelectHanzi: (hanzi: string) => void
  onSelectWord?: (word: string) => void
  siblings: readonly string[]
}) {
  const [expanded, setExpanded] = useState(false)
  const panelId = `wx-${w.id}`
  const meanRef = useRef<HTMLSpanElement>(null)
  const prevMeanH = useRef<number | null>(null)
  const toggle = () => {
    prevMeanH.current = meanRef.current?.getBoundingClientRect().height ?? null
    setExpanded((v) => !v)
  }
  // Line-clamp cannot transition: pin the old height, then ease to the new one (200ms, then release).
  useLayoutEffect(() => {
    const el = meanRef.current
    const from = prevMeanH.current
    prevMeanH.current = null
    if (!el || from == null || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const to = el.getBoundingClientRect().height
    if (Math.abs(to - from) < 2) return
    el.style.transition = 'none'
    el.style.height = `${from}px`
    el.style.overflow = 'hidden'
    void el.offsetHeight
    el.style.transition = 'height 200ms var(--ease-enter)'
    el.style.height = `${to}px`
    const t = window.setTimeout(() => { el.style.transition = ''; el.style.height = ''; el.style.overflow = '' }, 240)
    return () => { window.clearTimeout(t); el.style.transition = ''; el.style.height = ''; el.style.overflow = '' }
  }, [expanded])
  return (
    <li className={`anat-word${onSelectWord ? ' is-link' : ''}${expanded ? ' is-open' : ''}${reveal >= 0 ? ' anat-reveal' : ''}`} style={reveal >= 0 ? revealStyle(reveal) : undefined} title={expanded ? undefined : (posSummary(w.pos) ? `${posSummary(w.pos)}: ${w.meaningVi}` : w.meaningVi)} onClick={onSelectWord ? () => onSelectWord(w.word) : undefined}
      tabIndex={onSelectWord ? 0 : undefined}
      onKeyDown={onSelectWord ? (e) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onSelectWord(w.word) } } : undefined}>
      <span className="anat-word-zh" lang="zh">
        {Array.from(w.word).map((ch, i) =>
          ch === current ? (
            <span key={i} className="anat-wc is-current">{ch}</span>
          ) : (
            <button key={i} type="button" className="anat-wc" onClick={(e) => { e.stopPropagation(); onSelectHanzi(ch) }} aria-label={`Tra chữ ${ch}`}>
              {ch}
            </button>
          ),
        )}
      </span>
      <span className="anat-word-body">
        <span className="anat-word-head">
          <Py text={w.pinyin} />
          {w.hanViet && <span className="anat-hv">{w.hanViet}</span>}
        </span>
        <span ref={meanRef} className={`anat-word-mean${expanded ? ' is-open' : ''}`}><SenseList meaning={w.meaningVi} pos={w.pos} /></span>
        <button type="button" className="anat-expand" aria-expanded={expanded} aria-controls={panelId}
          onClick={(e) => { e.stopPropagation(); toggle() }}
          onKeyDown={(e) => e.stopPropagation()}>
          <span>{expanded ? 'Thu gọn' : 'Ví dụ'}</span>
          <ChevronDown size={14} aria-hidden="true" />
        </button>
      </span>
      <button type="button" className="anat-speak" onClick={(e) => { e.stopPropagation(); speakChinese(w.word, 1, w.pinyin) }} title="Nghe phát âm" aria-label={`Phát âm ${w.word}`}>
        <Volume2 size={16} />
      </button>
      <Collapse open={expanded} lazy animateResize id={panelId} className="wx-cx">
        <WordExamples word={w.word} siblings={siblings} />
      </Collapse>
    </li>
  )
}
