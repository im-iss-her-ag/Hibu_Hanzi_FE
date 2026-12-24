// The two quiet lines that lead to the book. On Hôm nay: who is waiting to be written, or, with nobody waiting, how
// many are in it. At the end of a lesson that taught somebody's character: that one, and a button.
import { useState } from 'react'
import { useLearnData } from '../../../learn/srs'
import type { CastSave } from '../duty'
import { learnedSince, PEOPLE, unlocks } from '../unlock'
import { Chevron } from './chevron'
import { openBook } from './open'
import './door.css'

/** A character first learnt this recently was learnt in the lesson that is ending. */
const LESSON_MS = 30 * 60_000

export default function DoorRow({ cast, lesson }: { cast: CastSave; lesson?: boolean }) {
  const learn = useLearnData()
  const [since] = useState(() => Date.now() - LESSON_MS)
  const all = unlocks(learn, cast, PEOPLE)
  const ready = all.filter((u) => u.state === 'ready')
  if (lesson) {
    const who = ready.find((u) => learnedSince(u.hanzi, learn, since))
    return who ? (
      <p className="cast-meet">
        <span className="cast-door-drop" aria-hidden="true" />
        <span><span lang="zh">{who.hanzi}</span> đang đợi bạn viết tên.</span>
        <button type="button" className="pm-btn pm-btn-accent" onClick={() => openBook(who.id)}>Gặp ngay</button>
      </p>
    ) : null
  }
  const met = all.filter((u) => u.state === 'met').length
  if (!ready.length && !met) return null
  return (
    <button type="button" className="cast-door" data-ready={ready.length || undefined} onClick={() => openBook(ready.length === 1 ? ready[0].id : null)}>
      <span className="cast-door-drop" aria-hidden="true" />
      <span className="cast-door-text">
        {ready.length === 1 ? (
          <><span lang="zh">{ready[0].hanzi}</span> đang đợi bạn viết tên</>
        ) : ready.length ? (
          <>
            {ready.length} người đang đợi bạn viết tên
            <span className="cast-door-more" lang="zh">{ready.map((u) => u.hanzi).join(' ')}</span>
          </>
        ) : (
          `Sổ Họ Mực: đã gặp ${met} người`
        )}
      </span>
      <Chevron size={18} />
    </button>
  )
}
