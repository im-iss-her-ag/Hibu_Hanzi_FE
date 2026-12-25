// Two of the hidden ones answer to a riddle: put the two right halves together, and the character is theirs. A wrong
// pair costs nothing. Its own chunk.
import { useEffect, useRef, useState } from 'react'
import type { BundleCharacter } from '../../../core'
import { primaryReading } from '../../../core/lookup'
import { TonePinyin } from '../../../components/TonePinyin'
import { sfx } from '../../../motion/sfx'
import { haptic } from '../../../utils/haptic'
import { LivingMuc, type SoulMood } from '../../soul/rig'
import { getDeeds, note } from '../deeds'
import type { Unlock } from '../unlock'
import './gate.css'

interface Puzzle {
  says: string
  /** Six halves with their Hán Việt names; `make`: the two that are right, and what they make. */
  tiles: readonly (readonly [han: string, name: string])[]
  make: readonly [string, string, string]
  why: string
}
const PUZZLES: Record<number, Puzzle> = {
  10: {
    says: 'Người nữ giữ chuyện xưa.',
    tiles: [['口', 'khẩu, miệng'], ['女', 'nữ, con gái'], ['书', 'thư, sách'], ['老', 'lão, già'], ['古', 'cổ, xưa'], ['门', 'môn, cửa']],
    make: ['女', '古', '姑'],
    why: 'Nữ đứng cạnh cổ, là xưa: thành cô, em gái hay chị gái của bố.',
  },
  70: {
    says: 'Chim đậu trên núi, bốn bề là nước.',
    tiles: [['水', 'thuỷ, nước'], ['山', 'sơn, núi'], ['木', 'mộc, cây'], ['石', 'thạch, đá'], ['鸟', 'điểu, chim'], ['田', 'điền, ruộng']],
    make: ['鸟', '山', '岛'],
    why: 'Chim đậu trên núi giữa biển: thành đảo. Nước ở quanh, nên không có trong chữ.',
  },
}
const NO = ['Hai mảnh này không đứng cùng nhau.', 'Gần rồi, hay là xa hơn rồi nhỉ.', 'Đọc lại câu đố xem, chữ nào cũng có ích.']
const LOOK_MS = 700

export default function Riddle({ u, characters, onSummon, onStudy, onBack }: {
  u: Unlock
  characters: readonly BundleCharacter[]
  onSummon: () => void
  onStudy?: (hanzi: string) => void
  onBack: () => void
}) {
  const { says, tiles, make, why } = PUZZLES[u.id]
  const [chosen, setChosen] = useState<readonly string[]>([])
  const [misses, setMisses] = useState(0)
  const [solved, setSolved] = useState(false)
  const main = useRef<HTMLButtonElement>(null)
  const whole = characters.find((c) => c.hanzi === make[2])
  const reading = whole && primaryReading(whole)
  const wrong = chosen.length === 2 && !solved

  const take = (han: string) => {
    if (solved || wrong) return
    if (chosen.includes(han)) return setChosen([])
    const now = [...chosen, han]
    setChosen(now)
    if (now.length < 2) return sfx.paper()
    if (now.every((h) => make.slice(0, 2).includes(h))) {
      setSolved(true)
      sfx.stamp()
      haptic.stamp()
      const { riddle } = getDeeds()
      if (!riddle.includes(u.id)) note({ riddle: [...riddle, u.id] })
    } else {
      setMisses((n) => n + 1)
      sfx.wrong()
    }
  }
  useEffect(() => {
    if (!wrong) return
    const t = window.setTimeout(() => setChosen([]), LOOK_MS)
    return () => window.clearTimeout(t)
  }, [wrong])
  useEffect(() => {
    if (solved) main.current?.focus({ preventScroll: true })
  }, [solved])

  const mood: SoulMood = solved ? 'cheer' : wrong ? 'oops' : chosen.length ? 'read' : 'think'
  const lesson = u.state === 'locked' ? u.missing[0] : undefined
  return (
    <>
      <div className="pm-body cast-gate cast-riddle">
        <span className="cast-asker"><LivingMuc cast={null} mood={mood} size={104} /></span>
        <h3 className="cast-riddle-says">{says}</h3>
        <div className="cast-slots" data-is={solved ? 'solved' : wrong ? 'wrong' : undefined} lang="zh">
          {solved ? <span className="cast-slot is-whole">{make[2]}</span> : [0, 1].map((i) => <span key={i} className="cast-slot" data-on={chosen[i] ? '' : undefined}>{chosen[i]}</span>)}
        </div>
        {solved ? (
          <div className="cast-gate-say">
            {reading && <p className="cast-big-read"><TonePinyin pinyin={reading.pinyin} /> <b>{reading.hanViet}</b></p>}
            <p>{why}</p>
          </div>
        ) : (
          <>
            <p className="cast-sub" aria-live="polite">{misses ? NO[(misses - 1) % NO.length] : 'Chọn hai mảnh ghép lại thành một chữ.'}</p>
            <div className="cast-tiles">
              {tiles.map(([han, name]) => (
                <button key={han} type="button" className="cast-tile" aria-pressed={chosen.includes(han)} onClick={() => take(han)}>
                  <span lang="zh">{han}</span>
                  <span className="cast-sub">{name}</span>
                </button>
              ))}
            </div>
          </>
        )}
        <p className="sr-only" role="status">{solved ? `Đúng rồi: ${make[0]} và ${make[1]} thành ${make[2]}. ${why}` : ''}</p>
      </div>
      <div className="pm-foot">
        <button type="button" className="pm-btn pm-foot-start" onClick={onBack}>Quay lại</button>
        {solved && u.state === 'ready' && <button type="button" ref={main} className="pm-btn pm-btn-primary" onClick={onSummon}>Viết tên</button>}
        {solved && lesson && onStudy && <button type="button" ref={main} className="pm-btn pm-btn-primary" onClick={() => onStudy(lesson)}>Mở chữ <span lang="zh">{lesson}</span></button>}
      </div>
    </>
  )
}
