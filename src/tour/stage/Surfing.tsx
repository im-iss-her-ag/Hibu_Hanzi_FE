// The last, optional step: ride a word of the lesson with your own voice, or leave it for later.
import { useState } from 'react'
import type { LessonRun, SurfStep } from '../course/run-types'
import { ToneText } from '../char/pages'
import { Muc } from '../char/Host'
import { LazyPart } from '../char/LazyPart'
import { Prompter } from './Prompter'
import { Han, Ticket } from './parts'

const loadDialog = () => import('../surf/SurfDialog').then((m) => m.SurfDialog)

export function Surfing({ step, run }: { step: SurfStep; run: LessonRun }) {
  const [trying, setTrying] = useState(false)
  return (
    <>
      <div className="tr-show-stage">
        <div className="tr-show-sea">
          <div className="tr-show-sea-word">
            <Han>{step.hanzi}</Han>
            <ToneText pinyin={step.pinyin} />
            <small>{step.meaning}</small>
          </div>
          <div className="tr-show-sea-rider">
            <Muc size={96} mood="happy" act="hop" />
            <i />
          </div>
          <svg className="tr-show-sea-wave back" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 24Q25 4 50 24T100 24T150 24T200 24T250 24T300 24T350 24T400 24V60H0Z" />
          </svg>
          <svg className="tr-show-sea-wave" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 26Q25 8 50 26T100 26T150 26T200 26T250 26T300 26T350 26T400 26V60H0Z" />
          </svg>
        </div>
      </div>
      <div className="tr-show-panel">
        <Prompter title="Lướt sóng một chút không?" act="wave" beat={step.hanzi}>
          Bạn đọc, mình lướt theo giọng của bạn.
        </Prompter>
        <div className="tr-show-grades">
          <button type="button" className="tr-show-grade" data-key="1" onClick={run.next}>
            Để sau
          </button>
          <button type="button" className="tr-show-grade" data-sea data-key="2" onClick={() => setTrying(true)}>
            Lướt thử
          </button>
        </div>
      </div>
      {trying && (
        <LazyPart
          load={loadDialog}
          // Back from the sea, whatever happened there: on to the curtain.
          props={{ hanzi: step.hanzi, pinyin: step.pinyin, onClose: run.next }}
          wait={<p className="tr-show-banner" role="status">Sóng đang dâng…</p>}
          failed={() => (
            <div className="tr-show-veil">
              <div className="tr-show-dialog" role="alertdialog" aria-label="Chưa ra được biển">
                <h2>Chưa ra được biển</h2>
                <p>Kiểm tra mạng rồi thử ở trang chữ nhé.</p>
                <Ticket onClick={run.next}>Đi tiếp</Ticket>
              </div>
            </div>
          )}
        />
      )}
    </>
  )
}
