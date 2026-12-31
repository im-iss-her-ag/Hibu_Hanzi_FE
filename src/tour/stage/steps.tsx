// What each step of a lesson looks like: a stage (the upper square) and a panel on the floor.
import { useEffect, useRef, useState } from 'react'
import { sfx } from '../../motion/sfx'
import { CastArt } from '../cast/Cast'
import { castPicture } from '../cast/art'
import { useTip } from '../char/detail'
import type { GuessStep, LessonRun, QuizStep, RevealStep, WordStep, BookStep } from '../course/run-types'
import { Prompter } from './Prompter'
import { Scene } from './Scene'
import { TipCard, TipPop } from './Tip'
import { Han, HanViet, PinyinChip, Ticket, capital, say } from './parts'

/** True once `ms` have passed since the step appeared (or at once without movement). */
function useAfter(ms: number) {
  const [done, setDone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setDone(true), ms)
    return () => clearTimeout(t)
  }, [ms])
  return done
}

/** The same three or four choices, marked once one is picked. */
function mark(i: number, chosen: number, answer: number) {
  if (chosen < 0) return undefined
  return i === answer ? 'right' : i === chosen ? 'wrong' : 'other'
}

function Clapper({ n, total }: { n: number; total: number }) {
  return (
    <div className="tr-show-clapper" aria-hidden="true">
      <svg viewBox="0 0 120 100">
        <g>
          <path d="M10 26L104 8L108 24L14 42Z" fill="#1d1a16" />
          <path d="M26 23L44 19.5L38 37L20 40.5ZM60 16.5L78 13L72 30.5L54 34Z" fill="#fff8e8" />
        </g>
        <path d="M12 40H108V90Q108 96 102 96H18Q12 96 12 90Z" fill="#1d1a16" />
      </svg>
      <b>
        Cảnh {n}/{total}
      </b>
    </div>
  )
}

/** Watch and guess, then the character comes back out of the ink. */
export function Watch({ step, run }: { step: GuessStep | RevealStep; run: LessonRun }) {
  const card = run.card(step.hanzi)
  const asked = step.kind === 'guess'
  const chosen = step.kind === 'reveal' ? step.chosen : -1
  const [held, setHeld] = useState(false)
  const [back, setBack] = useState(false)
  const shown = !asked && back

  useEffect(() => {
    if (asked) return
    if (chosen === step.answer) sfx.right(1)
    else sfx.paper()
    // The card never waits longer than this for the ink.
    const t = setTimeout(() => setBack(true), 2600)
    return () => clearTimeout(t)
  }, [asked])
  useEffect(() => {
    if (shown) say(step.hanzi, card.pinyin)
  }, [shown])

  return (
    <>
      <div className="tr-show-stage">
        <Scene
          hanzi={step.hanzi}
          hold={asked ? 'end' : null}
          // Answered before the act was over: hurry to the end of it.
          rate={!asked && !held ? 2 : 1}
          hushed={asked && card.spoils}
          onHold={() => setHeld(true)}
          onBack={() => setBack(true)}
        />
        <Clapper n={step.index + 1} total={step.total} />
        {shown && <TipPop hanzi={step.hanzi} />}
      </div>
      <div className="tr-show-panel">
        {shown ? (
          <div className="tr-show-reveal">
            <p className="tr-show-verdict" data-right={chosen === step.answer || undefined}>
              {chosen === step.answer ? 'Đoán trúng rồi!' : 'Đoán hụt thôi, không tính đâu.'}
            </p>
            <div className="tr-show-word">
              <div className="tr-show-tile">
                <Han>{step.hanzi}</Han>
              </div>
              <div className="tr-show-gloss">
                <HanViet text={card.hanViet} />
                <PinyinChip text={step.hanzi} pinyin={card.pinyin} />
                <p>{capital(card.meaning)}</p>
              </div>
            </div>
            <Ticket onClick={run.next}>Tiếp</Ticket>
          </div>
        ) : (
          <>
            <h2 className="tr-show-ask">Mực đang diễn gì?</h2>
            <div className="tr-show-options" data-three>
              {step.options.map((o, i) => (
                <button
                  key={o.hanzi}
                  type="button"
                  className="tr-show-option"
                  data-mark={mark(i, chosen, step.answer)}
                  data-key={i + 1}
                  disabled={!asked}
                  onClick={() => run.choose(i)}
                >
                  {capital(o.text)}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}

/** Recall and "nhắc vở": the scene (frozen) asks for the character, or the character asks for its meaning. */
export function Quiz({ step, run }: { step: QuizStep; run: LessonRun }) {
  const card = run.card(step.hanzi)
  const byScene = step.mode === 'scene-to-char'
  const chosen = step.chosen ?? -1
  const answered = step.chosen !== null
  const right = step.chosen === step.answer
  const other = answered && !right ? step.options[chosen].hanzi : null
  // Missed twice: Mực brings his tip out unasked.
  const tip = useTip(step.hanzi)
  const reminder = answered && !right && step.remind ? tip : null
  const [frozen, setFrozen] = useState(false)
  // After a wrong pick the squids act that one first, then come back to the one asked.
  const [returned, setReturned] = useState(false)
  const acting = other && !returned ? other : null
  // A moment to remember alone before the meanings appear.
  const ready = useAfter(byScene ? 500 : 1100)
  const back = useRef(0)
  useEffect(() => () => clearTimeout(back.current), [])

  useEffect(() => {
    if (!answered) return
    if (right) {
      sfx.right(2)
      say(step.hanzi, card.pinyin)
    } else sfx.wrong()
  }, [answered])

  let title: string
  let line: React.ReactNode
  if (!answered) {
    if (byScene) {
      title = step.phase === 'drill' ? 'Mình quên vở rồi!' : 'Nhớ nhanh nào!'
      line = frozen ? 'Cảnh này là chữ nào?' : 'Xem mực diễn đã…'
    } else {
      title = 'Chữ này nghĩa là gì?'
      line = step.retry ? 'Gặp lại nè, lần này nhớ nhé.' : ready ? 'Chọn một nghĩa.' : 'Tự nhẩm trước đã…'
    }
  } else if (right) {
    title = byScene ? 'Đúng vở rồi!' : 'Chuẩn luôn!'
    line = `${capital(card.hanViet)} · ${card.meaning}`
  } else {
    const picked = run.card(other!)
    title = 'Ấy, nhầm vai!'
    line = (
      <>
        <Han>{other!}</Han> là {picked.meaning}, <Han>{step.hanzi}</Han> mới là {card.meaning}.
      </>
    )
  }

  return (
    <>
      <div className="tr-show-stage">
        {acting ? (
          <>
            <Scene key="other" hanzi={acting} hold="end" onHold={() => (back.current = window.setTimeout(() => setReturned(true), 700))} />
            <p className="tr-show-banner">
              Đây là cảnh chữ <Han>{acting}</Han>
            </p>
          </>
        ) : byScene || answered ? (
          <>
            <Scene
              key="asked"
              hanzi={step.hanzi}
              hold={answered ? null : (card.still ?? 'end')}
              hushed={!answered && card.spoils}
              onHold={() => setFrozen(true)}
            />
            {!answered && frozen && (
              <div className="tr-show-freeze" aria-hidden="true">
                <span>Đứng hình!</span>
              </div>
            )}
            {answered && !right && (
              <p className="tr-show-banner">
                Còn đây mới là <Han>{step.hanzi}</Han>
              </p>
            )}
          </>
        ) : (
          <div className="tr-show-easel">
            <div>
              <Han>{step.hanzi}</Han>
            </div>
          </div>
        )}
      </div>
      <div className="tr-show-panel">
        {reminder ? (
          <TipCard tip={reminder} title="Lại nhầm rồi, mẹo nè!" />
        ) : (
          <Prompter title={title} act={answered ? (right ? 'cheer' : 'oops') : 'nod'} beat={`${answered}`} mood={answered ? (right ? 'happy' : 'oops') : 'idle'}>
            {line}
          </Prompter>
        )}
        <div className={byScene ? 'tr-show-cards' : 'tr-show-options'} data-wait={!ready && !answered ? true : undefined} data-remind={reminder ? true : undefined}>
          {step.options.map((o, i) => {
            const c = run.card(o.hanzi)
            return (
              <button
                key={o.hanzi}
                type="button"
                className={byScene ? 'tr-show-card' : 'tr-show-option'}
                data-mark={mark(i, chosen, step.answer)}
                data-key={i + 1}
                disabled={answered || !ready}
                style={{ '--i': i } as React.CSSProperties}
                onClick={() => run.choose(i)}
              >
                {byScene ? (
                  <>
                    <Han>{o.hanzi}</Han>
                    {answered && <small>{c.meaning}</small>}
                  </>
                ) : (
                  capital(o.text)
                )}
              </button>
            )
          })}
        </div>
        <div className="tr-show-foot">{answered && <Ticket onClick={run.next}>Tiếp</Ticket>}</div>
      </div>
    </>
  )
}

/** Build a word: its Hán Việt and meaning are given, the characters are tapped in order. */
export function Words({ step, run }: { step: WordStep; run: LessonRun }) {
  const parts = Array.from(step.word)
  useEffect(() => {
    if (step.misses) sfx.wrong()
  }, [step.misses])
  const filled = step.slots.filter(Boolean).length
  useEffect(() => {
    if (step.solved) {
      sfx.finish()
      const t = setTimeout(() => say(step.word), 450)
      return () => clearTimeout(t)
    }
    if (filled) sfx.right(filled)
  }, [filled, step.solved])

  return (
    <>
      <div className="tr-show-stage">
        <div className="tr-show-board" data-solved={step.solved || undefined}>
          <p className="tr-show-board-small">
            Ghép từ {step.index + 1}/{step.total}
          </p>
          <p className="tr-show-board-hv">{step.hanViet}</p>
          <p className="tr-show-board-vi">{capital(step.meaning)}</p>
          <div className="tr-show-slots">
            {step.slots.map((s, i) => {
              // Built: each square shows who played the character.
              const cast = step.solved && !!castPicture(parts[i])
              return (
                <span key={i} data-full={s ? true : undefined} data-cast={cast || undefined} style={{ '--i': i } as React.CSSProperties}>
                  {cast ? <CastArt char={parts[i]} /> : s && <Han>{s}</Han>}
                  {(step.solved || step.missed) && (
                    <small>
                      {cast && <Han>{parts[i]}</Han>} {run.card(parts[i]).hanViet}
                    </small>
                  )}
                </span>
              )
            })}
          </div>
        </div>
      </div>
      <div className="tr-show-panel">
        <Prompter
          title={step.solved ? 'Đọc được rồi!' : step.wrong !== null ? 'Chưa phải ô đó.' : 'Ghép từ nhé!'}
          act={step.solved ? 'cheer' : step.wrong !== null ? 'oops' : 'nod'}
          beat={`${step.misses}-${step.solved}`}
          mood={step.solved ? 'happy' : 'idle'}
        >
          {step.solved ? <PinyinChip text={step.word} pinyin={step.pinyin} /> : 'Chạm các chữ theo thứ tự.'}
        </Prompter>
        <div className="tr-show-tiles">
          {step.tiles.map((t, i) => (
            <button
              // A new key on a wrong tap replays the shake.
              key={`${i}-${step.wrong === i ? step.misses : 0}`}
              type="button"
              className="tr-show-tilebtn"
              data-used={step.used[i] || undefined}
              data-wrong={step.wrong === i || undefined}
              data-key={i + 1}
              disabled={step.used[i] || step.solved}
              style={{ '--i': i } as React.CSSProperties}
              aria-label={`Chữ ${t}`}
              onClick={() => run.pick(i)}
            >
              <Han>{t}</Han>
            </button>
          ))}
        </div>
        <div className="tr-show-foot">{step.solved && <Ticket onClick={run.next}>Tiếp</Ticket>}</div>
      </div>
    </>
  )
}

/** Close the notebook: only the character; turn the page, then say whether it was remembered. */
export function Book({ step, run }: { step: BookStep; run: LessonRun }) {
  const card = run.card(step.hanzi)
  const tip = useTip(step.hanzi)
  // "Quên": the tip first, then the page turns.
  const [reminding, setReminding] = useState<string | null>(null)
  useEffect(() => {
    if (!step.flipped) return
    sfx.paper()
    const t = setTimeout(() => say(step.hanzi, card.pinyin), 250)
    return () => clearTimeout(t)
  }, [step.flipped])
  const grade = (remembered: boolean) => {
    if (remembered) sfx.stamp()
    else sfx.paper()
    run.grade(remembered)
  }
  return (
    <>
      <div className="tr-show-stage">
        {step.flipped ? (
          <Scene hanzi={step.hanzi} />
        ) : (
          <div className="tr-show-note">
            <p>
              Đóng vở {step.index + 1}/{step.total}
            </p>
            <Han>{step.hanzi}</Han>
          </div>
        )}
      </div>
      <div className="tr-show-panel">
        {reminding ? (
          <>
            <TipCard tip={reminding} title="Không sao, mẹo nè!" />
            <div className="tr-show-foot">
              <Ticket onClick={() => grade(false)}>Nhớ rồi, đi tiếp</Ticket>
            </div>
          </>
        ) : step.flipped ? (
          <>
            <div className="tr-show-word" data-compact>
              <div className="tr-show-tile">
                <Han>{step.hanzi}</Han>
              </div>
              <div className="tr-show-gloss">
                <HanViet text={card.hanViet} />
                <PinyinChip text={step.hanzi} pinyin={card.pinyin} />
                <p>{capital(card.meaning)}</p>
              </div>
            </div>
            <div className="tr-show-grades">
              <button type="button" className="tr-show-grade" data-key="1" onClick={() => (tip ? setReminding(tip) : grade(false))}>
                Quên
              </button>
              <button type="button" className="tr-show-grade" data-good data-key="2" onClick={() => grade(true)}>
                Nhớ
              </button>
            </div>
          </>
        ) : (
          <>
            <Prompter title="Nhớ ra chưa?" act="nod" beat={step.hanzi}>
              Nghĩa gì, mực diễn gì? Nhẩm rồi lật.
            </Prompter>
            <div className="tr-show-foot">
              <Ticket onClick={run.flip}>Lật vở</Ticket>
            </div>
          </>
        )}
      </div>
    </>
  )
}
