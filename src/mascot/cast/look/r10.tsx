// Realm 10, Vũ Trụ. 91 a star on the forehead, 92 an hourglass at the hip, 93 a baby moon, 94 a beam of light behind,
// 95 a visor from another century, 96 a dish and a fan's flag, 97 a ring of swallowed light, 98 a galaxy for a skirt.
import { useId } from 'react'
import type { LookPart } from '../types'
import { BODY, CHIN_R, DOWN_L, DOWN_R, FIN_L, FIN_R, LEGS, type Arm } from '../../shape'
import { HOLD_L, HOLD_R, type RigLook } from '../../soul/rig'
import { Grip, inWind, oneOf } from './kit'
import './r10.css'

const EYES = [44, 76] as const
const CLOSE: readonly [Arm, Arm] = [HOLD_L, HOLD_R]

const spark = (x: number, y: number, r: number) => `M${x} ${y - r}q${r * 0.18} ${r * 0.82} ${r} ${r}q${-r * 0.82} ${r * 0.18} ${-r} ${r}q${-r * 0.18} ${-r * 0.82} ${-r} ${-r}q${r * 0.82} ${-r * 0.18} ${r} ${-r}Z`

// ---------- 091 Ngôi Sao Nhỏ Xíu ----------

const POINTS = 'M60-24 70-3l23 3-17 16 5 23-21-11-21 11 5-23L27 0l23-3Z'

function Star({ mood }: LookPart) {
  if (mood === 'near') {
    // Taken off and held like a night light: nobody has to look for her now.
    return (
      <g className="r10-cuddle">
        <g transform="translate(19 94.500) scale(.68)">
          <path className="cast-star" d={POINTS} />
          <path className="cast-glint" d="M51 5q1-7 5-12" />
        </g>
        <Grip d="M42 98q3 8 11 7M78 98q-3 8-11 7" />
      </g>
    )
  }
  const dim = oneOf(mood, 'sleep', 'sleepy', 'sad', 'bored')
  const blaze = oneOf(mood, 'cheer', 'proud', 'own')
  // Low enough not to poke into what is written above his seat.
  return (
    <g className={dim ? 'cast-dim' : undefined} transform="translate(4.8 11) scale(.92)">
      <g className={blaze ? 'cast-blaze' : 'cast-shimmer'}>
        <path className="cast-star" d={POINTS} />
        <path className="cast-glint" d="M51 5q1-7 5-12" />
      </g>
      {!dim && <path className="rig-gold cast-sparks" d={spark(103, -10, 8) + spark(14, 2, 6)} />}
    </g>
  )
}

/** Four-petalled eyes, twinkling. */
const Sparkle = () => (
  <g>
    {[43, 77].map((cx) => (
      <g key={cx}>
        <circle className="muc-dark" cx={cx} cy="65" r="13.500" />
        <g className="cast-twinkle" style={{ transformOrigin: `${cx}px 65px` }}>
          <path className="muc-white" d={spark(cx, 65, 15.5)} />
        </g>
        <circle className="rig-gold" cx={cx} cy="65" r="3.500" />
      </g>
    ))}
  </g>
)

// ---------- 092 Lão Thời Gian ----------

/** Centred on 0 0: two plates, two posts, two bulbs and the sand between them. */
const Glass = ({ running }: { running: boolean }) => (
  <g>
    <path className="r10-glass" d="M-14-20h28c0 12-11 13-11 20s11 8 11 20h-28c0-12 11-13 11-20s-11-8-11-20Z" />
    <path className="rig-gold" d="M-9-10H9C7-5 3-4 0 0c-3-4-7-5-9-10ZM-12 19c1-7 8-10 12-10s11 3 12 10Z" />
    {running && <path className="r10-trickle" d="M0 0v10" />}
    <path className="r10-wood" d="M-19-27h38v8h-38ZM-19 19h38v8h-38Z" />
    <path className="r10-post" d="M-16-19v38M16-19v38" />
  </g>
)

function Hourglass({ mood }: LookPart) {
  if (mood === 'back') return <path className="r10-cord" d="M25 94q35 16 70 0" />
  const near = mood === 'near'
  return (
    <g>
      <path className="r10-cord" d="M25 94q35 17 70 0" />
      {near ? (
        <g>
          {/* Laid on its side: the sand has stopped, for once. Somebody has poured him tea. */}
          <g transform="translate(113 116) rotate(90)"><Glass running={false} /></g>
          <path className="rig-steam" d="M54 85c-3-5 3-7 0-12M66 85c-3-5 3-7 0-12" />
          <path className="r10-tea" d="M44 92h32c0 13-6 21-16 21S44 105 44 92Z" />
          <path className="rig-red-line" d="M46.500 98h27" />
          <Grip d="M41 98q3 8 11 9M79 98q-3 8-11 9" />
        </g>
      ) : (
        <g>
          <path className="r10-cord" d="M95 94q10 3 13 6" />
          <g className={inWind(mood) || oneOf(mood, 'nag', 'scared') ? 'r10-swung' : 'r10-hang'}>
            {/* Its own group for the trick to turn over: the swinging one is already spoken for. */}
            <g className="r10-flip">
              <g transform="translate(111 112) rotate(-6) scale(1.12)"><Glass running={!oneOf(mood, 'sleep', 'sleepy')} /></g>
            </g>
          </g>
        </g>
      )}
    </g>
  )
}

const HOURS = 12 * 3600
/** A clock face for an eye, showing the time it really is and going on showing it. */
function Clock({ cx, seconds }: { cx: number; seconds: number }) {
  // The angle now is drawn; the animation only adds what has passed since, so a still face is right too.
  const hand = (period: number, cls: string, d: string) => (
    <g transform={`rotate(${((seconds % period) / period) * 360} ${cx} 65)`}>
      <path className={cls} style={{ transformOrigin: `${cx}px 65px`, animationDuration: `${period}s` }} d={d} />
    </g>
  )
  return (
    <g>
      <circle className="r10-dial" cx={cx} cy="65" r="15" />
      <path className="r10-marks" d={`M${cx} 52.500v4M${cx} 73.500v4M${cx - 12.5} 65h4M${cx + 8.5} 65h4`} />
      {hand(HOURS, 'r10-turn r10-hour', `M${cx} 65v-6.500`)}
      {hand(3600, 'r10-turn r10-minute', `M${cx} 65v-10.500`)}
      {hand(60, 'r10-turn r10-second', `M${cx} 68v-14`)}
      <circle className="muc-dark" cx={cx} cy="65" r="2.400" />
    </g>
  )
}

function Clocks() {
  const now = new Date()
  const seconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()
  return (
    <g>
      {EYES.map((cx, i) => <Clock key={cx} cx={i ? cx + 1 : cx - 1} seconds={seconds} />)}
      <path className="muc-line r10-whisker" d="M31 47q9-9 22-3M89 47q-9-9-22-3" />
    </g>
  )
}

// ---------- 093 Mẹ Địa Cầu ----------

/** The baby: asleep more often than not. */
function Moon({ awake }: { awake?: boolean }) {
  return (
    <g>
      <circle className="r10-moon" cx="0" cy="0" r="15" />
      <g className="r10-pit">
        <circle cx="-7" cy="-7" r="3.500" />
        <circle cx="8" cy="7" r="2.800" />
        <circle cx="8" cy="-8" r="1.800" />
      </g>
      <path className="r10-babyface" d={awake ? 'M-7 0v1M3 0v1M-4 6q2 2 4 0' : 'M-9 0q3 3 6 0M1 0q3 3 6 0M-3 7q2 1.500 3 0'} />
      <ellipse className="cast-pink" cx="-9" cy="5" rx="2.800" ry="2" />
      <ellipse className="cast-pink" cx="7" cy="4" rx="2.800" ry="2" />
    </g>
  )
}

/** Half of her lit, from where the sun really is at this hour: on the right at six, on top at noon. */
function Day() {
  const id = useId()
  const now = new Date()
  const turn = -15 * (now.getHours() + now.getMinutes() / 60 - 6)
  return (
    <g className="r10-day">
      <clipPath id={id}><path d={BODY + FIN_L + FIN_R} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`rotate(${turn} 60 66)`}>
          <path className="r10-ocean" d="M60-40h90v212H60C42 130 42 2 60-40Z" />
          <path className="r10-land" d="M66 18c8-4 18 3 16 11s10 9 6 17-14 2-18-4-12-8-10-14 2-8 6-10ZM58 86c8-5 14 2 22 2s12 8 6 14-12 0-18 6-14 2-14-6 0-13 4-16ZM90 68c6 0 10 6 7 11s-10 3-11-2 0-9 4-9Z" />
        </g>
      </g>
    </g>
  )
}

function Earth({ mood }: LookPart) {
  return (
    <g>
      <Day />
      {/* The same smile again over the daylight, which would turn the one under it blue. */}
      {mood === 'own' && <Around />}
      {mood === 'near' ? (
        <g className="r10-cuddle">
          <g transform="translate(60 101) scale(1.12)"><Moon /></g>
          <Grip d="M41 99q4 9 13 8M79 99q-4 9-13 8" />
        </g>
      ) : mood === 'back' ? null : (
        <g transform={oneOf(mood, 'sad', 'tender', 'shy') ? 'translate(101 80)' : inWind(mood) ? 'translate(126 52)' : 'translate(120 13)'}>
          <g className={oneOf(mood, 'cheer', 'own', 'proud') ? 'r10-lap' : 'r10-orbit'}><Moon awake={oneOf(mood, 'cheer', 'scared', 'happy', 'wave', 'oops')} /></g>
        </g>
      )}
    </g>
  )
}
const Orbit = ({ mood }: LookPart) => (mood === 'near' ? null : <path className="r10-path" d="M2 34C12-4 96-30 134 6" />)

/** One smile going all the way round her: off one side, on again at the other. */
function Around() {
  const id = useId()
  return (
    <g>
      <path className="muc-line" d="M33 66q10-12 21 0M66 66q10-12 21 0" />
      <clipPath id={id}><path d={BODY} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <g className="r10-around">
          {[-66, 0, 66].map((x) => (
            <g key={x} transform={`translate(${x} 0)`}>
              <path className="muc-mouth-open" d="M36 77q24 10 48 0c-2 17-12 25-24 25s-22-8-24-25Z" />
              <path className="muc-white" d="M40 79.500q20 7 40 0l-1 4.500q-19 6-38 0Z" />
            </g>
          ))}
        </g>
      </g>
    </g>
  )
}

// ---------- 094 Tia Sáng Không Ai Đợi ----------

function Beam({ mood }: LookPart) {
  if (mood === 'near') {
    // It has stopped: the light it came on settles round it in a pool.
    return (
      <g className="r10-pooled">
        <ellipse className="r10-beam" cx="60" cy="125" rx="68" ry="15" />
        <ellipse className="r10-core" cx="60" cy="123" rx="42" ry="7.500" />
        <path className="rig-gold cast-sparks" d={spark(2, 100, 7) + spark(122, 92, 9) + spark(112, 62, 5)} />
      </g>
    )
  }
  const short = oneOf(mood, 'sleep', 'sleepy', 'sad', 'bored', 'dry')
  return (
    <g className={short ? 'r10-spent' : inWind(mood) ? 'r10-racing' : 'r10-streak'}>
      <path className="r10-beam" d="M-20-18 76 40 46 92Z" />
      <path className="r10-core" d="M-6-6 62 44 52 62Z" />
      <path className="r10-ray" d="M-18 20 16 42M10-20 40 2M-20 58 6 70" />
    </g>
  )
}
const Glints = ({ mood }: LookPart) => (mood === 'near' || mood === 'back' ? null : <path className="rig-gold cast-sparks" d={spark(106, 36, 7) + spark(15, 112, 5.500)} />)

/** So bright there is nothing left of it but two eyes. */
const Whiteout = () => (
  <g>
    <g className="r10-glare">
      <path d={BODY} />
      <path d={FIN_L} />
      <path d={FIN_R} />
    </g>
    <path className="r10-white-limb r10-white-edge" d={LEGS.join('') + DOWN_L[0] + DOWN_R[0]} />
    <path className="r10-white-limb" d={LEGS.join('') + DOWN_L[0] + DOWN_R[0]} />
    <path className="r10-white" d={BODY} />
    {EYES.map((cx) => (
      <g key={cx}>
        <ellipse className="muc-dark" cx={cx} cy="65" rx="10" ry="12" />
        <circle className="muc-white" cx={cx + 3.500} cy="60" r="3.500" />
      </g>
    ))}
  </g>
)

// ---------- 095 Khách Từ Tương Lai ----------

function Visor({ mood }: LookPart) {
  const id = useId()
  if (mood === 'back') return <path className="r10-hub" d="M22 58q38-10 76 0v9q-38-10-76 0Z" />
  // Pushed up on to the forehead when there is something to see with his own eyes.
  const up = mood === 'near' || mood === 'own'
  const band = 'M-6 50q66-17 132 0l-5 25q-23 8-45 4-10-2-16-8-6 6-16 8-22 4-45-4Z'
  return (
    <g>
      <g className={up ? 'r10-visor-up' : 'r10-visor'}>
        <path className="r10-lens" d={band} />
        <clipPath id={id}><path d={band} /></clipPath>
        <g clipPath={`url(#${id})`}>
          <g className="r10-ticker">
            {[0, 132].map((x) => (
              <g key={x} transform={`translate(${x} 0)`}>
                <text className="r10-code" x="-6" y="54">未来 2126 学</text>
                <path className="r10-bits" d="M88 51h12M106 51h5M116 51h9" />
              </g>
            ))}
          </g>
          <path className="cast-shine" d="M1 68l9-15M11 72l5-8" />
        </g>
        <path className="r10-rim" d={band} />
        <path className="r10-hub" d="M-15 47h13v30h-13ZM122 47h13v30h-13Z" />
        <path className="r10-mast" d="M129 47 136 24" />
        <circle className="r10-blip" cx="136.500" cy="21" r="5.500" />
      </g>
      {mood === 'near' && (
        <g>
          {/* A card a hundred years old: yours. */}
          <g className="r10-cuddle">
            <path className="r10-card" d="M45 89l30-3 2 31-8-2-5 4-18 1Z" />
            <text className="r10-old-glyph" x="61" y="103">学</text>
          </g>
          <Grip d="M41 99q2 8 9 8M80 99q-2 8-8 8" />
        </g>
      )}
    </g>
  )
}

/** Both arms over the mouth, a moment too late. */
const Hush = () => (
  <g>
    {EYES.map((cx) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="62" r="16" />
        <circle className="muc-dark" cx={cx} cy="62" r="4.500" />
      </g>
    ))}
    <path className="rig-water-drop" d="M106 46c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13Z" />
  </g>
)

// ---------- 096 Vệ Tinh Hâm Mộ ----------

/** The bowl faces up and out, on a short neck. */
const Dish = ({ at }: { at: string }) => (
  <g transform={at}>
    <path className="r10-neck" d="M46 18 37 2" />
    <g transform="translate(34 -2) rotate(-34)">
      <path className="cast-silver" d="M-33-3c0 30 66 30 66 0Z" />
      <ellipse className="r10-bowl" cx="0" cy="-3" rx="33" ry="9" />
      <path className="r10-feed" d="M-18 0 0-24 18 0" />
      <circle className="rig-red" cx="0" cy="-24" r="5.500" />
    </g>
  </g>
)

const Flag = () => (
  <g>
    <path className="muc-brush-stick" d="M106 108 118 22" />
    <g className="r10-flag">
      <path className="rig-red" d="M119 17c11-3 15 8 23 3 1 9-1 14-4 19-8 4-13-5-23-1Z" />
      <path className="r10-flag-star" d={spark(128, 30, 7.5)} />
    </g>
  </g>
)

function Fan({ mood, free }: LookPart) {
  if (mood === 'near') {
    return (
      <g>
        <Dish at="translate(-10 14) rotate(-22 40 10)" />
        {/* Something has started going round it, for a change. */}
        <g className="r10-own-moon">
          <circle className="r10-moon" cx="0" cy="0" r="8" />
          <circle className="r10-pit" cx="-3" cy="-2" r="2.200" />
          <path className="r10-babyface" d="M-1 3q2 2 4 0" />
        </g>
      </g>
    )
  }
  return (
    <g>
      <g className={oneOf(mood, 'sad', 'sleep', 'sleepy') ? 'r10-slumped' : 'r10-scan'}><Dish at="" /></g>
      {free && (
        <g className={oneOf(mood, 'cheer', 'proud', 'happy', 'wave') ? 'cast-tap' : 'cast-held'}>
          <Flag />
          <Grip d="M93 98q7-3 15 5" />
        </g>
      )}
    </g>
  )
}
const Stowed = ({ mood, free }: LookPart) => (free || mood === 'near' ? null : <g transform="translate(128 2) scale(-1 1) rotate(16 100 90)"><Flag /></g>)

/** Eyes half as big again, full of the person in front of them. */
const Adore = () => (
  <g>
    {[41.5, 78.5].map((cx) => (
      <g key={cx}>
        <circle className="muc-white" cx={cx} cy="62" r="17.500" />
        <circle className="muc-dark" cx={cx} cy="59" r="13.500" />
        <g className="r10-shimmer">
          <circle className="muc-white" cx={cx + 4.500} cy="52" r="5" />
          <circle className="muc-white" cx={cx - 6} cy="64" r="2.800" />
          <path className="muc-white" d={spark(cx + 4, 66, 4)} />
        </g>
      </g>
    ))}
    <path className="muc-mouth-open" d="M52 83q8-4 16 0 0 9-8 9t-8-9Z" />
    <path className="rig-gold cast-sparks" d={spark(8, 56, 9) + spark(112, 48, 7)} />
  </g>
)

// ---------- 097 Hố Đen Háu Ăn ----------

/** Half of an ellipse tilted round him: the far half behind, the near half in front. */
const HALO_BACK = 'M-14 108A74 18 -9 0 1 134 86'
const HALO_FRONT = 'M134 86A74 18 -9 0 1-14 108'

function Halo({ d, mood }: { d: string; mood: LookPart['mood'] }) {
  const pose = mood === 'near' ? 'r10-hammock' : oneOf(mood, 'sad', 'sleep', 'sleepy') ? 'r10-sagging' : oneOf(mood, 'cheer', 'own', 'charge', 'dizzy') || inWind(mood) ? 'r10-whirl' : 'r10-ring'
  return (
    <g className={pose}>
      <path className="r10-halo-edge" d={d} />
      <path className="r10-halo" d={d} />
      <path className="r10-halo-core" d={d} />
    </g>
  )
}
const HaloBack = ({ mood }: LookPart) => <Halo d={HALO_BACK} mood={mood} />

function HaloFront({ mood }: LookPart) {
  return (
    <g>
      <Halo d={HALO_FRONT} mood={mood} />
      {mood === 'near' ? (
        <g>
          {/* One small thing kept close, and not swallowed. */}
          <g className="r10-cuddle"><path className="cast-star" d={spark(60, 97, 13)} /></g>
          <Grip d="M42 95q2 9 11 9M78 95q-2 9-11 9" />
        </g>
      ) : mood === 'back' ? null : (
        <g className="r10-infall">
          <path className="rig-gold" d={spark(6, 36, 7)} />
          <path className="rig-gold" d={spark(122, 44, 5.500)} />
          <path className="rig-gold" d={spark(120, 122, 6.500)} />
        </g>
      )}
    </g>
  )
}

/** Everything on the face is on its way down the hole. */
const Gulp = () => (
  <g>
    <g className="r10-suck">
      <path className="muc-white" d="M27 56c2-14 20-16 25-4 3 7 2 13 8 27-7-9-13-9-20-11-9-2-14-5-13-12ZM93 56c-2-14-20-16-25-4-3 7-2 13-8 27 7-9 13-9 20-11 9-2 14-5 13-12Z" />
      <circle className="muc-dark" cx="45" cy="63" r="5.500" />
      <circle className="muc-dark" cx="75" cy="63" r="5.500" />
      <path className="muc-line muc-line-thin" d="M26 46q22-9 29 13M94 46q-22-9-29 13" />
      <path className="r10-smear" d="M26 82q18-1 25 6M94 82q-18-1-25 6M32 98q12-1 19-5M88 98q-12-1-19-5" />
    </g>
    <circle className="r10-maw" cx="60" cy="87" r="13" />
    <g className="r10-vortex">
      <path className="r10-swirl" d="M60 78q10 1 9 10-2 8-10 6-6-2-4-8 2-4 6-2" />
    </g>
  </g>
)

// ---------- 098 Ngân Hà Xếp Hàng ----------

const SKIRT = 'M30 92q30 12 60 0c9 7 21 12 31 8 8-3 9-11 3-12-4 0-4 4-2 6-7-1-9-13 3-15 13-2 21 13 15 29-6 15-20 24-37 23-9 13-32 17-46 6-14 11-37 8-45-6-13 3-26-2-30-13-4-10 3-19 11-16 6 2 6 10 0 11 2-3 1-6-2-5-4 2-1 10 8 11s15-2 18-8c2-9 6-15 13-21Z'
const DUST: readonly (readonly [number, number, number])[] = [[20, 118, 3], [38, 108, 2], [47, 127, 3.5], [63, 115, 2.5], [78, 126, 2], [88, 108, 3.5], [104, 122, 2.5], [122, 116, 2], [132, 104, 3], [-10, 116, 2]]

function Skirt({ mood }: LookPart) {
  const flared = oneOf(mood, 'cheer', 'own', 'proud') || inWind(mood)
  return (
    <g>
      <g className={mood === 'near' ? 'r10-settled' : flared ? 'r10-twirl' : 'r10-skirt'}>
        <path className="r10-skirt-fill" d={SKIRT} />
        <path className="r10-arm-swirl" d="M58 114c14-3 24 8 14 15s-36 5-42-7 8-25 30-25 42 10 58 10q17 0 23-9M60 120c6-2 9 3 4 5" />
        <g className="r10-dust">
          {DUST.map(([x, y, r], i) => <path key={i} d={spark(x, y, r * 1.6)} />)}
        </g>
        <path className="r10-waist" d="M31 93q29 12 58 0" />
      </g>
      {mood === 'near' && (
        <g>
          {/* At the head of the queue, at last. */}
          <g className="r10-cuddle">
            <path className="r10-ticket" d="M41 87h38v9a5 5 0 0 0 0 10v9H41v-9a5 5 0 0 0 0-10Z" />
            <text className="r10-turn-no" x="60" y="102">№1</text>
          </g>
          <Grip d="M34 96q1 8 9 7M86 96q-1 8-9 7" />
        </g>
      )}
    </g>
  )
}

/** A galaxy where each eye was, turning. */
const Spirals = () => (
  <g>
    {EYES.map((cx, i) => (
      <g key={cx}>
        <circle className="r10-night" cx={cx} cy="65" r="16" />
        <g className={i ? 'r10-spin r10-spin-back' : 'r10-spin'} style={{ transformOrigin: `${cx}px 65px` }}>
          <path className="r10-arm" d={`M${cx} 65c5-4 11 2 7 8-5 7-17 4-18-5M${cx} 65c-5 4-11-2-7-8 5-7 17-4 18 5`} />
          <path className="r10-motes" d={spark(cx + 9, 56, 2.800) + spark(cx - 9, 74, 2.800)} />
        </g>
        <circle className="r10-core-star" cx={cx} cy="65" r="3.800" />
      </g>
    ))}
    <path className="muc-line muc-line-thin" d="M52 87q8 6 16 0" />
  </g>
)

// ---------- together ----------

// Hands brought round to the front (the rig draws them, so they fill with ink like the rest of him).
const OVER_MOUTH: readonly [Arm, Arm] = [['M34 105q-1-19 19-18', 53, 87], ['M86 105q1-19-19-18', 67, 87]]
const CLASPED: readonly [Arm, Arm] = [['M32 92q4 22 23 11', 56, 102], ['M88 92q-4 22-23 11', 64, 102]]

export const LOOKS: Record<number, RigLook> = {
  91: {
    id: 91,
    slot: 'head',
    tweak: { slant: -2.500, gaze: [0, -0.75], tempo: 1.3 },
    face: { eyes: 'none', mouth: 'grin', arms: [DOWN_L, DOWN_R], blush: 'big', Eyes: Sparkle },
    near: { eyes: 'closed', mouth: 'smile', arms: CLOSE, front: 'both', blush: 'big' },
    Item: Star,
  },
  92: {
    id: 92,
    slot: 'around',
    underHeld: true,
    tweak: { lid: 0.3, slant: -2, gaze: [0, 0.3], tempo: 0.55 },
    face: { eyes: 'none', mouth: 'smile', arms: [DOWN_L, DOWN_R], Eyes: Clocks },
    near: { eyes: 'happy', mouth: 'smile', arms: CLOSE, front: 'both' },
    Item: Hourglass,
  },
  93: {
    id: 93,
    // Daylight lies on the skin: drawn before anything she puts on, so a mask or a hat stays its own colour.
    slot: 'neck',
    tweak: { lid: 0.1, slant: -1.500, tempo: 0.8 },
    // An open mouth under the daylight goes purple; hers stays a line.
    mouths: { open: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'big', Extra: Around },
    near: { eyes: 'closed', mouth: 'smile', arms: CLOSE, front: 'both' },
    Back: Orbit,
    Item: Earth,
  },
  94: {
    id: 94,
    slot: 'back',
    tweak: { slant: 2.500, gaze: [0.85, 0.35], tempo: 2 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Extra: Whiteout },
    // For once it is the one waiting.
    near: { eyes: 'open', lid: 0.3, gaze: [-0.9, 0], mouth: 'smile', arms: [DOWN_L, CHIN_R], front: 'right' },
    Back: Beam,
    Item: Glints,
  },
  95: {
    id: 95,
    slot: 'eyes',
    handsFull: true,
    tweak: { gaze: [0.2, -0.45], tempo: 0.95 },
    brows: [[-3, -6], [-6, 8]],
    face: { eyes: 'none', mouth: 'none', arms: OVER_MOUTH, front: 'both', brows: [[-12, -14], [-12, 14]], blush: 'none', Extra: Hush },
    near: { eyes: 'happy', mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Item: Visor,
  },
  96: {
    id: 96,
    slot: 'head',
    handsFull: true,
    tweak: { gaze: [0.5, -0.8], tempo: 1.5 },
    mouths: { smile: 'grin' },
    face: { eyes: 'none', mouth: 'none', arms: CLASPED, front: 'both', brows: [[-9, -10], [-9, 10]], blush: 'big', lift: -2, Extra: Adore },
    near: { eyes: 'open', lid: 0.14, gaze: [1, -0.5], mouth: 'smile', arms: [DOWN_L, DOWN_R] },
    Back: Stowed,
    Item: Fan,
  },
  97: {
    id: 97,
    slot: 'around',
    underHeld: true,
    tweak: { lid: 0.34, slant: 1, gaze: [0, 0.4], tempo: 0.7 },
    mouths: { smile: 'flat', grin: 'open' },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], blush: 'none', Extra: Gulp },
    near: { eyes: 'closed', mouth: 'smile', arms: CLOSE, front: 'both', blush: 'big' },
    Back: HaloBack,
    Item: HaloFront,
  },
  98: {
    id: 98,
    slot: 'around',
    underHeld: true,
    tweak: { lid: 0.2, slant: -1, gaze: [-0.3, -0.2], tempo: 0.75 },
    face: { eyes: 'none', mouth: 'none', arms: [DOWN_L, DOWN_R], Extra: Spirals },
    near: { eyes: 'happy', mouth: 'smile', arms: CLOSE, front: 'both' },
    Item: Skirt,
  },
}
