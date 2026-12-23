import { useState, useMemo, useEffect, useRef } from 'react'
import { posSummary, POS_LABEL, isPosCode } from '../lib/wordSenses'
import { Search, X, CircleX, Volume2, History, CalendarPlus, CalendarCheck } from 'lucide-react'
import type { BundleCharacter, RadicalFamily, Word } from '../core'
import { RADICAL_CHARACTERS } from '../core'
import { speakChinese } from '../utils/speech'
import { filterAndSortCharacters, filterAndSortWords, normalizeFolded, scoreCharacterMatch } from '../utils/search'
import { charsByHanViet } from '../utils/homophones'
import { loadRecentSearches, pushRecentSearch, removeRecentSearch, saveRecentSearches, type RecentSearch } from '../utils/recentSearches'
import { useModalDialog } from '../utils/useModalA11y'
import { addToReview, isInReview, removeFromReview, sameKeys, useLearnSelector } from '../learn/srs'
import type { SrsCard } from '../learn/srs'
import { CharRowBody, TonePinyin, highlight } from './CharRowBody'

interface SearchModalProps {
  characters: readonly BundleCharacter[]
  words: readonly Word[]
  onSelectHanzi: (hanzi: string) => void
  onClose: () => void
  families?: readonly RadicalFamily[]
  onBrowseRadical?: (form: string) => void
  /** Recently viewed characters (most recent first); shown when the query is empty. */
  recent?: readonly string[]
  /** When given, picking a word result calls this instead of opening its first character. */
  onSelectWord?: (word: string) => void
  /** Prefill the search box (e.g. text typed in the sidebar filter). */
  initialQuery?: string
}

// What a beginner can type, each with a tappable example.
const SEARCH_EXAMPLES: { label: string; example: string }[] = [
  { label: 'Chữ Hán', example: '好' },
  { label: 'Âm Hán Việt (có dấu hay không đều được)', example: 'hao' },
  { label: 'Pinyin (không cần dấu thanh)', example: 'xiexie' },
  { label: 'Nghĩa tiếng Việt', example: 'nước' },
  { label: 'Tên bộ thủ', example: 'bộ nữ' },
]

const selCards = (d: { cards: Record<string, SrsCard> }) => d.cards

export function SearchModal({
  characters,
  words,
  onSelectHanzi,
  onClose,
  families = [],
  onBrowseRadical,
  recent = [],
  onSelectWord,
  initialQuery = '',
}: SearchModalProps) {
  const { ref: dialogRef, titleId, dialogProps } = useModalDialog<HTMLDivElement>(onClose, { initialFocus: '#global-hanzi-search' })
  const [query, setQuery] = useState(initialQuery)
  const [tab, setTab] = useState<'chars' | 'words'>('chars')
  const [cursor, setCursor] = useState(0)
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>(loadRecentSearches)
  const listRef = useRef<HTMLDivElement>(null)
  // Only membership in review matters (not each card's schedule).
  const cardsKeyed = useLearnSelector(selCards, sameKeys)
  const learn = useMemo(() => ({ cards: cardsKeyed }), [cardsKeyed])
  // Adding a word to review changes nothing visible in the row but the icon: say it too.
  const [note, setNote] = useState('')
  const noteTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(noteTimer.current), [])
  const toggleReview = (word: string) => {
    window.clearTimeout(noteTimer.current)
    if (isInReview(word)) {
      removeFromReview(word)
      setNote(`Đã bỏ ${word} khỏi danh sách ôn tập`)
    } else {
      addToReview(word)
      setNote(`Đã thêm ${word} vào ôn tập — mở “Ôn tập” để học`)
    }
    noteTimer.current = window.setTimeout(() => setNote(''), 2800)
  }

  // Merge HSK characters with standalone radicals so searching "mịch", "trảo", "氵" also works
  const searchableCharacters = useMemo(() => {
    const seen = new Set(characters.map((c) => c.hanzi))
    const uniqueRadicals = RADICAL_CHARACTERS.filter((r) => !seen.has(r.hanzi))
    return [...characters, ...uniqueRadicals]
  }, [characters])

  const filteredChars = useMemo(
    () => (query.trim() ? filterAndSortCharacters(searchableCharacters, query) : []),
    [searchableCharacters, query],
  )

  const matchedFamilies = useMemo(() => {
    if (!query.trim() || families.length === 0) return []
    const q = query.trim().toLowerCase()
    return families.filter((f) => {
      if (f.forms.some((form) => form.includes(query.trim()))) return true
      if (f.display.includes(query.trim())) return true
      if (f.info.hanViet && f.info.hanViet.toLowerCase().includes(q)) return true
      if (f.info.nameVi && f.info.nameVi.toLowerCase().includes(q)) return true
      if (f.info.meaningVi && f.info.meaningVi.toLowerCase().includes(q)) return true
      return false
    })
  }, [families, query])

  const filteredWords = useMemo(
    () => (query.trim() ? filterAndSortWords(words, query) : []),
    [words, query],
  )

  // Tự động chuyển sang tab có kết quả khi tìm kiếm (ví dụ gõ từ ghép "你好" sẽ tự chuyển sang tab Từ ghép)
  useEffect(() => {
    if (filteredChars.length === 0 && filteredWords.length > 0 && tab === 'chars') {
      setTab('words')
    } else if (filteredWords.length === 0 && filteredChars.length > 0 && tab === 'words') {
      setTab('chars')
    }
  }, [filteredChars.length, filteredWords.length, tab])

  // A query that names a whole word ("cảm ơn", "xiexie", "tạ tạ", "học sinh") opens on the word, so Enter
  // lands on 谢谢 rather than 谢. A character that matches on its own reading ("hao" → 好) keeps priority,
  // and a one-syllable meaning ("nước") stays on characters.
  const preferWords = useMemo(() => {
    const raw = query.trim()
    const q = normalizeFolded(raw)
    if (!q || filteredWords.length === 0) return false
    if (filteredChars[0] && scoreCharacterMatch(filteredChars[0], raw) >= 90) return false
    const compact = q.replace(/\s+/g, '')
    const multi = /\s/.test(q)
    return filteredWords.slice(0, 20).some(
      (w) =>
        w.word === raw ||
        normalizeFolded(w.pinyin).replace(/\s+/g, '') === compact ||
        (w.hanViet && normalizeFolded(w.hanViet) === q) ||
        (multi && w.meaningVi.split(/[,;/]/).some((m) => normalizeFolded(m) === q)),
    )
  }, [query, filteredChars, filteredWords])
  useEffect(() => {
    if (preferWords) setTab('words')
  }, [preferWords])

  const shownChars = filteredChars.slice(0, 60)
  const shownWords = filteredWords.slice(0, 60)
  const recentChars = useMemo(() => {
    const byHanzi = new Map(searchableCharacters.map((c) => [c.hanzi, c]))
    return recent.map((h) => byHanzi.get(h)).filter((c): c is BundleCharacter => Boolean(c)).slice(0, 8)
  }, [recent, searchableCharacters])
  const hasQuery = query.trim().length > 0
  // A bare Hán Việt syllable ("an", "hảo"): show every same-reading character at a glance.
  const homophones = useMemo(() => charsByHanViet(characters, query), [characters, query])
  const wordByText = useMemo(() => new Map(words.map((w) => [w.word, w])), [words])
  const charByHanzi = useMemo(() => new Map(searchableCharacters.map((c) => [c.hanzi, c])), [searchableCharacters])
  const rowCount = !hasQuery ? recentSearches.length : tab === 'chars' ? shownChars.length : shownWords.length

  useEffect(() => setCursor(0), [query, tab])

  // 120ms opacity crossfade when the result set changes (no height animation). WAAPI: instant fallback where missing.
  const resultSig = !hasQuery ? '' : tab === 'chars' ? shownChars.map((c) => c.hanzi).join('') : shownWords.map((w) => w.word).join('|')
  const prevSig = useRef(resultSig)
  useEffect(() => {
    if (prevSig.current === resultSig) return
    prevSig.current = resultSig
    const el = listRef.current
    if (!el || typeof el.animate !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 120, easing: 'ease-out' })
  }, [resultSig])

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [cursor, query, tab])

  const pickChar = (hanzi: string) => {
    pushRecentSearch({ k: 'c', t: hanzi })
    onSelectHanzi(hanzi)
    onClose()
  }
  const pickWordText = (word: string) => {
    pushRecentSearch({ k: 'w', t: word })
    if (onSelectWord) {
      onSelectWord(word)
      onClose()
      return
    }
    const first = Array.from(word)[0]
    if (first) onSelectHanzi(first)
    onClose()
  }
  const pickWord = (w: Word) => pickWordText(w.word)
  const openRecentSearch = (r: RecentSearch) => (r.k === 'c' ? pickChar(r.t) : pickWordText(r.t))
  const dropRecentSearch = (r: RecentSearch) => {
    const next = removeRecentSearch(r)
    setRecentSearches(next)
    setCursor((c) => Math.min(c, Math.max(0, next.length - 1)))
  }
  const clearRecentSearches = () => {
    saveRecentSearches([])
    setRecentSearches([])
    setCursor(0)
    document.getElementById('global-hanzi-search')?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    // Keys that commit/cancel an IME composition (Chinese pinyin IME, Telex) are not commands.
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    // Esc is handled once, by useModalDialog (window listener, top-most dialog only).
    if (e.key === 'ArrowDown' && rowCount > 0) {
      e.preventDefault()
      setCursor((c) => Math.min(rowCount - 1, c + 1))
    } else if (e.key === 'ArrowUp' && rowCount > 0) {
      e.preventDefault()
      setCursor((c) => Math.max(0, c - 1))
    } else if (e.key === 'Delete' && !hasQuery && recentSearches[cursor]) {
      e.preventDefault()
      dropRecentSearch(recentSearches[cursor])
    } else if (e.key === 'Enter' && !hasQuery && recentSearches[cursor]) {
      e.preventDefault()
      openRecentSearch(recentSearches[cursor])
    } else if (e.key === 'Enter' && rowCount === 0 && tab === 'chars' && matchedFamilies[0] && onBrowseRadical) {
      // "bộ nữ" ⏎ opens the radical itself when no character matches.
      e.preventDefault()
      onBrowseRadical(matchedFamilies[0].key)
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && rowCount > 0 && tab === 'words') {
      // Ctrl+Enter adds / removes the highlighted word for review without leaving the search.
      e.preventDefault()
      toggleReview(shownWords[cursor].word)
    } else if (e.key === 'Enter' && rowCount > 0) {
      e.preventDefault()
      if (tab === 'chars') pickChar(shownChars[cursor].hanzi)
      else pickWord(shownWords[cursor])
    } else if (e.key === 'Tab' && query.trim() && filteredChars.length > 0 && filteredWords.length > 0) {
      e.preventDefault()
      setTab((t) => (t === 'chars' ? 'words' : 'chars'))
    }
  }

  const levelTag = (l: number | null | undefined) => (l ? `HSK ${l}` : null)

  return (
    <div
      className="pm-backdrop"
      onClick={onClose}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        className="pm-dialog pm-md sm-dialog"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
      >
        <h2 id={titleId} className="sr-only">Tra cứu chữ Hán và từ ghép</h2>
        <div className="pm-header sm-head">
          <Search size={20} className="sm-search-icon" aria-hidden />
          <input
            id="global-hanzi-search"
            name="global-hanzi-search"
            type="text"
            className="sm-input"
            placeholder="Tìm chữ, pinyin, Hán Việt, nghĩa…"
            aria-label="Tra cứu chữ Hán, pinyin, Hán Việt hoặc nghĩa tiếng Việt"
            role="combobox"
            aria-expanded={rowCount > 0}
            aria-autocomplete="list"
            aria-controls={rowCount > 0 ? 'sm-listbox' : undefined}
            aria-activedescendant={rowCount > 0 ? `sm-opt-${cursor}` : undefined}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            autoComplete="off"
            spellCheck={false}
          />
          <div className="pm-header-actions">
            {query && (
              <button type="button" className="pm-icon-btn sm-clear" tabIndex={-1} onClick={() => setQuery('')} aria-label="Xóa nội dung" title="Xóa">
                <CircleX size={18} aria-hidden="true" />
              </button>
            )}
            <button type="button" className="pm-icon-btn pm-close" onClick={onClose} aria-label="Đóng" title="Đóng (Esc)">
              <X size={18} />
            </button>
          </div>
        </div>

        {hasQuery && (
          <div className="pm-tabs sm-tabs">
            <div className="sm-tablist" role="tablist">
              <button type="button" role="tab" tabIndex={-1} aria-selected={tab === 'chars'} className={`pm-tab ${tab === 'chars' ? 'active' : ''}`} onClick={() => setTab('chars')}>
                Chữ <span className="sm-tab-n">{filteredChars.length}</span>
              </button>
              <button type="button" role="tab" tabIndex={-1} aria-selected={tab === 'words'} className={`pm-tab ${tab === 'words' ? 'active' : ''}`} onClick={() => setTab('words')}>
                Từ ghép <span className="sm-tab-n">{filteredWords.length}</span>
              </button>
            </div>
            {tab === 'chars' && matchedFamilies.length > 0 && onBrowseRadical && (
              <div className="sm-radicals">
                <span className="pm-section-title">Bộ thủ</span>
                {matchedFamilies.slice(0, 3).map((f) => (
                  <button key={f.key} type="button" tabIndex={-1} className="pm-chip" onClick={() => onBrowseRadical(f.key)} title={`Xem ${f.count} chữ`}>
                    <span lang="zh">{f.display}</span> {f.info.nameVi ?? f.info.hanViet}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {hasQuery && tab === 'chars' && homophones.length > 1 && (
          <div className="sm-homophone">
            <span>
              Đồng âm: <strong>{query.trim().toUpperCase()}</strong> ({homophones.length})
            </span>
            <span className="sm-homophone-glyphs">
              {homophones.slice(0, 40).map((c) => (
                <button key={c.hanzi} type="button" tabIndex={-1} lang="zh" onClick={() => pickChar(c.hanzi)} title={c.readings.map((r) => r.hanViet).filter(Boolean).join(', ') + ' — ' + (c.readings[0]?.meaningVi ?? '')}>
                  {c.hanzi}
                </button>
              ))}
            </span>
          </div>
        )}
        <div className="pm-body pm-body-flush sm-results" ref={listRef} {...(hasQuery && rowCount > 0 ? { role: 'listbox', id: 'sm-listbox', 'aria-label': tab === 'chars' ? 'Kết quả chữ' : 'Kết quả từ ghép' } : {})}>
          {!hasQuery ? (
            <div className="sm-start">
              {recentSearches.length > 0 && (
                <section className="pm-section sm-rs" aria-labelledby="sm-rs-title">
                  <div className="sm-rs-head">
                    <h3 id="sm-rs-title" className="pm-section-title sm-start-title"><History size={12} aria-hidden /> Tìm gần đây</h3>
                    <button type="button" className="pm-chip sm-rs-clear" onMouseDown={(e) => e.preventDefault()} onClick={clearRecentSearches}>
                      Xoá hết
                    </button>
                  </div>
                  <div className="sm-rs-list" role="listbox" id="sm-listbox" aria-labelledby="sm-rs-title">
                    {recentSearches.map((r, i) => {
                      const active = i === cursor
                      const c = r.k === 'c' ? charByHanzi.get(r.t) : undefined
                      const w = r.k === 'w' ? wordByText.get(r.t) : undefined
                      const sub = c ? c.readings[0]?.meaningVi : w?.meaningVi
                      const label = r.k === 'c' ? `chữ ${r.t}` : `từ ${r.t}`
                      return (
                        <div
                          key={`${r.k}:${r.t}`}
                          id={`sm-opt-${i}`}
                          role="option"
                          aria-selected={active}
                          data-active={active}
                          aria-label={label}
                          className={`sm-rs-item ${active ? 'active' : ''}`}
                          onMouseMove={() => active || setCursor(i)}
                          onClick={() => openRecentSearch(r)}
                        >
                          <span className="sm-rs-glyph" lang="zh">{r.t}</span>
                          <span className="sm-rs-text">
                            {w && <span className="sm-rs-py"><TonePinyin pinyin={w.pinyin} /></span>}
                            {c && c.readings[0]?.hanViet && <span className="sm-rs-py">{c.readings[0].hanViet.toUpperCase()}</span>}
                            {sub && <span className="sm-rs-mean">{sub}</span>}
                          </span>
                          <button
                            type="button"
                            className="pm-icon-btn sm-rs-x"
                            tabIndex={-1}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={(e) => {
                              e.stopPropagation()
                              dropRecentSearch(r)
                            }}
                            aria-label={`Xoá ${r.t} khỏi tìm gần đây`}
                            title="Xoá khỏi tìm gần đây (Del)"
                          >
                            <X size={14} aria-hidden />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </section>
              )}
              {recentChars.length > 0 && (
                <section className="pm-section">
                  <h3 className="pm-section-title sm-start-title"><History size={12} aria-hidden /> Gần đây</h3>
                  <div className="sm-recent">
                    {recentChars.map((c) => (
                      <button key={c.hanzi} type="button" tabIndex={-1} className="sm-recent-cell" onClick={() => pickChar(c.hanzi)} title={c.readings[0]?.meaningVi}>
                        <span lang="zh">{c.hanzi}</span>
                      </button>
                    ))}
                  </div>
                </section>
              )}
              <section className="pm-section">
                <h3 className="pm-section-title sm-start-title">Bạn có thể gõ</h3>
                <ul className="sm-tips">
                  {SEARCH_EXAMPLES.map(({ label, example }) => (
                    <li key={example}>
                      <button type="button" tabIndex={-1} className="pm-chip sm-example" onClick={() => setQuery(example)}>{example}</button>
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : tab === 'chars' ? (
            shownChars.length === 0 ? (
              <div className="pm-empty">
                {matchedFamilies.length > 0 && onBrowseRadical ? (
                  <>
                    <p className="pm-empty-title">“{query.trim()}” là tên bộ thủ</p>
                    <p>Chọn bộ thủ ở trên để xem mọi chữ chứa bộ đó.</p>
                  </>
                ) : (
                  <>
                    <p className="pm-empty-title">Không có chữ nào khớp “{query.trim()}”</p>
                    <p>Thử pinyin không dấu (“hao”), âm Hán Việt (“hảo”) hoặc nghĩa (“tốt”).</p>
                  </>
                )}
              </div>
            ) : (
              shownChars.map((c, i) => {
                const active = i === cursor
                const tag = levelTag(c.hsk3Level)
                return (
                  <button
                    type="button"
                    key={c.hanzi}
                    id={`sm-opt-${i}`}
                    role="option"
                    aria-selected={active}
                    data-active={active}
                    tabIndex={-1}
                    className={`sm-row ${active ? 'active' : ''}`}
                    onMouseMove={() => active || setCursor(i)}
                    onClick={() => pickChar(c.hanzi)}
                  >
                    <CharRowBody c={c} query={query} />
                    <span className="pm-tag sm-tag">{tag ?? 'Bộ'}</span>
                  </button>
                )
              })
            )
          ) : shownWords.length === 0 ? (
            <div className="pm-empty">
              <p className="pm-empty-title">Không có từ ghép nào khớp “{query.trim()}”</p>
              <p>Thử gõ cả từ (“谢谢”), pinyin liền (“xiexie”), âm Hán Việt (“tạ tạ”) hoặc nghĩa (“cảm ơn”). Nếu từ chưa có trong dữ liệu, hãy tra từng chữ ở tab “Chữ”.</p>
            </div>
          ) : (
            shownWords.map((w, i) => {
              const active = i === cursor
              const tag = levelTag(w.hsk3Level)
              const inReview = isInReview(w.word, learn)
              return (
                <div
                  key={w.id}
                  id={`sm-opt-${i}`}
                  role="option"
                  aria-selected={active}
                  data-active={active}
                  className={`sm-row sm-row-word ${active ? 'active' : ''}`}
                  onMouseMove={() => active || setCursor(i)}
                  onClick={() => pickWord(w)}
                >
                  <span className={`sm-glyph ${Array.from(w.word).length > 2 ? 'sm-glyph-long' : ''}`} lang="zh">{w.word}</span>
                  <span className="sm-py-col"><TonePinyin pinyin={w.pinyin} /></span>
                  <span className="sm-hv" title={w.hanViet ?? undefined}>{w.hanViet ? highlight(w.hanViet.toUpperCase(), query) : ''}</span>
                  <span className="sm-mean" title={posSummary(w.pos) ? `${posSummary(w.pos)}: ${w.meaningVi}` : w.meaningVi}>
                    {firstPos(w.pos) && <span className="pos-tag sm-pos">{firstPos(w.pos)}</span>}
                    {highlight(w.meaningVi, query)}
                  </span>
                  <span className="sm-end">
                    {tag && <span className="pm-tag sm-tag">{tag}</span>}
                    <button
                      type="button"
                      className={`pm-icon-btn sm-speak sm-review${inReview ? ' on' : ''}`}
                      tabIndex={-1}
                      onMouseDown={(e) => e.preventDefault()} // keep focus (and arrow keys) in the search box
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleReview(w.word)
                      }}
                      title={inReview ? 'Đang trong ôn tập — bấm để bỏ ra (Ctrl+Enter)' : 'Thêm vào ôn tập (Ctrl+Enter)'}
                      aria-label={inReview ? `Bỏ ${w.word} khỏi ôn tập` : `Thêm ${w.word} vào ôn tập`}
                      aria-pressed={inReview}
                    >
                      {inReview ? <CalendarCheck size={14} aria-hidden="true" /> : <CalendarPlus size={14} aria-hidden="true" />}
                    </button>
                    <button
                      type="button"
                      className="pm-icon-btn sm-speak"
                      tabIndex={-1}
                      onClick={(e) => {
                        e.stopPropagation()
                        speakChinese(w.word)
                      }}
                      title="Phát âm"
                      aria-label={`Phát âm ${w.word}`}
                    >
                      <Volume2 size={14} />
                    </button>
                  </span>
                </div>
              )
            })
          )}
        </div>
        <div className="sm-note" role="status" aria-live="polite">{note}</div>
        <div className="sm-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> chọn</span>
          <span><kbd>Enter</kbd> mở</span>
          {!hasQuery && recentSearches.length > 0 && <span><kbd>Del</kbd> xoá mục</span>}
          {hasQuery && <span><kbd>Tab</kbd> đổi loại</span>}
          {hasQuery && tab === 'words' && <span><kbd>Ctrl</kbd><kbd>Enter</kbd> ôn tập</span>}
          <span><kbd>Esc</kbd> đóng</span>
        </div>
      </div>
    </div>
  )
}

/** Label of the first part-of-speech group, for the compact search row. */
function firstPos(pos: string | null | undefined): string {
  const c = (pos ?? '').split('|')[0]?.trim() ?? ''
  return isPosCode(c) ? POS_LABEL[c] : ''
}
