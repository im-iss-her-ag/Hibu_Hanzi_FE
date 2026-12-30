// The part of the companion that arrives later: his drawing, what he says and how he takes an answer.
import { useEffect, useRef, useState, type RefObject } from 'react'
import { Figure } from './figure/Figure'
import type { FigureHandle } from './types'
import type { BodyProps } from './Companion'
import { isNight, studyLines, todayLines, TOSS } from './lines'
import { useYard } from './Yard'

const SAY_MS = 4000
const LABEL = 'Mực, bấm để nghe'
const STANDS = { pose: 'stand' } as const

type Seen<At> = Extract<BodyProps, { at: At }> & { figure: RefObject<FigureHandle | null> }

function Today({ facts, size, shown, figure }: Seen<'today'>) {
  const lines = todayLines(facts)
  const key = lines.join('\n')
  // How far the taps have gone through this list; a new list starts over, unannounced.
  const [tap, setTap] = useState({ key, n: 0 })
  const [armed, setArmed] = useState(false)
  const n = tap.key === key ? tap.n : 0
  if (tap.key !== key) {
    setTap({ key, n: 0 })
    setArmed(false)
  }
  const night = isNight(new Date(facts.now).getHours())
  const full = facts.learned > 0 && facts.left === 0
  const wear = { pose: 'sit', outfit: night ? 'night' : full ? 'crown' : 'scarf', mood: night ? 'sleepy' : full ? 'happy' : 'idle' } as const
  const { away, press, tapped, yard } = useYard(size, wear, shown, figure)
  const [tickled, setTickled] = useState(false)
  return (
    <>
      <button
        type="button"
        className="mk-btn"
        aria-label={LABEL}
        // The bubble becomes a live region before the press lands, so the new line is read out.
        onFocus={() => setArmed(true)}
        data-away={away || undefined}
        onPointerDown={(e) => {
          setArmed(true)
          press.onPointerDown(e)
        }}
        onClick={() => {
          const how = tapped()
          if (!how) return
          setArmed(true)
          setTickled(how === 'tickle')
          if (how === true) setTap({ key, n: n + 1 })
          figure.current?.act(how === true ? 'hop' : 'cheer')
        }}
      >
        <Figure ref={figure} size={size} {...wear} />
      </button>
      <p className="mk-bubble" role={armed ? 'status' : undefined} data-away={away || undefined}>
        {tickled ? TOSS.tickle : lines[n % lines.length]}
      </p>
      {yard}
    </>
  )
}

function Study({ hanzi, facts, size, phone, watching, shown, figure }: Seen<'study'>) {
  const [said, setSaid] = useState<{ hanzi: string; line: string; n: number } | null>(null)
  const open = said?.hanzi === hanzi
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (!said) return
    const t = window.setTimeout(() => setSaid((s) => (s && { ...s, line: '' })), SAY_MS)
    return () => window.clearTimeout(t)
  }, [said?.n, said?.hanzi])

  const { away, press, tapped, yard } = useYard(size, STANDS, shown, figure)
  const tap = () => {
    const how = tapped()
    if (!how) return
    const lines = studyLines(facts())
    const n = open ? said.n + 1 : 0
    setArmed(true)
    setSaid({ hanzi, line: how === true ? lines[n % lines.length] : TOSS.tickle, n })
    figure.current?.act(how === true ? 'hop' : 'cheer')
  }
  return (
    // Fixed where it stands, so the bar cannot cut off a jump or the bubble.
    <span className="mk-float">
      <button
        type="button"
        className="mk-btn"
        aria-label={LABEL}
        data-away={away || undefined}
        onFocus={() => setArmed(true)}
        onPointerDown={(e) => {
          setArmed(true)
          press.onPointerDown(e)
        }}
        onClick={tap}
      >
        {/* He stands at the left end on a phone, at the right end elsewhere: up and toward the character. */}
        <Figure ref={figure} size={size} look={watching ? { x: phone ? 0.6 : -0.6, y: -1 } : undefined} />
      </button>
      <span className="mk-bubble" role={armed ? 'status' : undefined}>
        {open && !away ? said.line : ''}
      </span>
      {yard}
    </span>
  )
}

function Session({ beat, right, run, size, figure }: Seen<'session'>) {
  const last = useRef(0)
  useEffect(() => {
    // Only a new answer: an undo or a new round counts down.
    if (beat > last.current) figure.current?.act(!right ? 'oops' : run >= 3 ? 'cheer' : 'hop')
    last.current = beat
  }, [beat])
  return <Figure ref={figure} size={size} />
}

function Finale({ mark, landed, size, figure }: Seen<'finale'>) {
  useEffect(() => {
    if (landed) figure.current?.act(mark === 'push' ? 'nod' : mark === 'done' ? 'hop' : 'cheer')
  }, [landed])
  return <Figure ref={figure} size={size} outfit={mark === 'full' ? 'crown' : 'scarf'} mood={landed && mark !== 'push' ? 'happy' : 'idle'} />
}

function Welcome({ beat, size, figure }: Seen<'welcome'>) {
  useEffect(() => figure.current?.act('wave'), [])
  const last = useRef(0)
  useEffect(() => {
    if (beat > last.current) figure.current?.act('cheer')
    last.current = beat
  }, [beat])
  return (
    <span className="mk-float">
      <Figure ref={figure} size={size} pose="sit" />
    </span>
  )
}

export function Body(props: BodyProps) {
  const figure = useRef<FigureHandle>(null)
  switch (props.at) {
    case 'today':
      return <Today {...props} figure={figure} />
    case 'study':
      return <Study {...props} figure={figure} />
    case 'session':
      return <Session {...props} figure={figure} />
    case 'finale':
      return <Finale {...props} figure={figure} />
    case 'welcome':
      return <Welcome {...props} figure={figure} />
  }
}
