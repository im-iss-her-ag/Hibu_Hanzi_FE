// The two quiet lines that lead to the book. On Hôm nay: whose name can be written now; with nobody waiting, the next
// act of the story once it has been begun, or how many bear the learner's seal. At the end of a lesson that brought somebody: that one, and a button.
import { useEffect, useState } from 'react'
import type { Word } from '../../../core'
import { note } from '../deeds'
import type { CastSave } from '../duty'
import { useLife } from '../life'
import { learnedSince, PEOPLE, unlocks } from '../unlock'
import { ACTS, nextAct } from './acts'
import { Chevron } from './chevron'
import { openBook, openStory, openWriting } from './open'
import { AHEAD_MS, Story } from './parts'
import './door.css'

/** A character first learnt this recently was learnt in the lesson that is ending. */
const LESSON_MS = 30 * 60_000
/** As many as fit on one line of a phone. */
const SHOWN = 6

export default function DoorRow({ cast, lesson, words }: { cast: CastSave; lesson?: boolean; words?: readonly Word[] }) {
  const life = useLife(words)
  const [since] = useState(() => Date.now() - LESSON_MS)
  /** Announced before this line appeared: at the end of a lesson only news is told. */
  const [told] = useState(() => life.deeds.told)
  const all = unlocks(life, PEOPLE)
  const ready = all.filter((u) => u.state === 'ready')
  const who = lesson ? (ready.find((u) => learnedSince(u.hanzi, life.learn, since)) ?? ready.find((u) => !told.includes(u.id))) : undefined

  const news = (lesson ? (who ? [who.id] : []) : ready.map((u) => u.id)).filter((id) => !life.deeds.told.includes(id)).join()
  useEffect(() => {
    if (news) note({ told: [...life.deeds.told, ...news.split(',').map(Number)] })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [news])

  const act = lesson || ready.length ? null : life.deeds.story ? nextAct(life.deeds.story) : null
  useEffect(() => {
    if (!act) return
    const t = window.setTimeout(Story.preload, AHEAD_MS)
    return () => window.clearTimeout(t)
  }, [act])

  if (lesson) {
    return who ? (
      <p className="cast-meet">
        <span className="cast-door-drop" aria-hidden="true" />
        <span><span lang="zh">{who.hanzi}</span> đang đợi bạn viết tên.</span>
        <button type="button" className="pm-btn pm-btn-accent" onClick={() => openWriting(who.id)}>Viết ngay</button>
      </p>
    ) : null
  }
  const met = Object.keys(cast.met).length
  if (!ready.length && !met && !act) return null
  return (
    <button type="button" className="cast-door" data-ready={ready.length || undefined} onClick={() => (act ? openStory() : ready.length === 1 ? openWriting(ready[0].id) : openBook())}>
      <span className="cast-door-drop" aria-hidden="true" />
      <span className="cast-door-text">
        {ready.length === 1 ? (
          <><span lang="zh">{ready[0].hanzi}</span> đang đợi bạn viết tên</>
        ) : ready.length ? (
          <>
            {ready.length} người đang đợi bạn viết tên
            <span className="cast-door-more" lang="zh">{ready.slice(0, SHOWN).map((u) => u.hanzi).join(' ')}{ready.length > SHOWN && ' …'}</span>
          </>
        ) : act ? (
          <>Mực Mất Chữ, hồi {act}: {ACTS[act - 1]}</>
        ) : (
          `Sổ Họ Mực: ${met} người có dấu của bạn`
        )}
      </span>
      <Chevron size={18} />
    </button>
  )
}
