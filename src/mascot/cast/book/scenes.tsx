// The places of Mực Mất Chữ, and of the side stories of each realm: flat cut-paper stages in the app's own inks. Everybody stands at the middle, on y = 246.
// `.s-off` is there until the act turns, `.s-on` from then on (story.css).
import type { ReactNode } from 'react'

const every = (n: number, f: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => f(i))

/** 1. The room where the family register is kept; 11: the same room, the book already lying open. */
const Register = ({ again = false }) => (
  <>
    <path className="s1" d="M0 0h640v246H0z" />
    {every(3, (r) => (
      <g key={r}>
        <path className="s3" d={`M20 ${70 + r * 62}h180v7H20zM440 ${70 + r * 62}h180v7H440z`} />
        {every(9, (i) => <path key={i} className={(i * 5 + r) % 3 ? 's2' : 's4'} d={`M${28 + i * 18} ${70 + r * 62}v-${32 + ((i * 7 + r * 5) % 4) * 4}h13v${32 + ((i * 7 + r * 5) % 4) * 4}z`} />)}
        {every(9, (i) => <path key={i} className={(i * 7 + r) % 4 ? 's2' : 's4'} d={`M${450 + i * 18} ${70 + r * 62}v-${30 + ((i * 5 + r * 3) % 4) * 4}h13v${30 + ((i * 5 + r * 3) % 4) * 4}z`} />)}
      </g>
    ))}
    {again ? <path className="s-lamp" d="M296 0h48l150 246H146z" /> : (
      <g className="s-off">
        <path className="s3" d="M252 246V62a68 60 0 0 1 136 0v184z" />
        <path className="s-light" d="M266 246V66a54 48 0 0 1 108 0v180z" />
        <path className="s2" d="M266 246V66a54 48 0 0 1 26-40v220z" />
        <circle className="s4" cx="284" cy="150" r="4" />
      </g>
    )}
    <g className={again ? undefined : 's-on'}>
      <path className="s3" d="M196 208c40-18 88-18 124-4 36-14 84-14 124 4v14c-44-14-90-14-124 0-34-14-80-14-124 0z" />
      <path className="s-page" d="M204 34c42-16 82-14 116 2v170c-34-16-74-18-116-2zM436 34c-42-16-82-14-116 2v170c34-16 74-18 116-2z" />
      <path className="s-line" d="M320 36v170M226 64c24-7 46-8 72-2M226 88c24-7 46-8 72-2M226 112c24-7 46-8 60-4M226 136c24-7 46-8 72-2" />
      <path className="s-line is-dash" d="M344 62c24-6 46-5 70 2v40c-24-7-46-8-70-2z" />
    </g>
    {again && <text className="s-name" x="379" y="84" transform="rotate(-3 379 84)">墨</text>}
    {again && <path className="s-on s-torn" d="M382 30c19-1 36 1 54 6v40l-13-7-9 8-12-11-10 3-3-14z" />}
  </>
)

/** 2. The lane, late. */
const Lane = () => (
  <>
    <path className="s1" d="M0 0h640v246H0z" />
    <path className="s-night s-on" d="M0 0h640v246H0z" />
    <circle className="s-light s-off" cx="330" cy="58" r="26" />
    <path className="s2" d="M250 246V128l36-26 34 26v118zM318 246V150h70v96z" />
    <path className="s3" d="M0 246V92l78-44 82 44v154zM452 246V74l84-46 104 50v168z" />
    <path className="s4" d="M-8 98 78 46l90 52-6 8-84-48L-2 106zM444 80l92-52 112 54v10L536 40l-86 48z" />
    <path className="s-dim" d="M40 122h48v44H40zM500 108h56v62h-56zM584 118h32v40h-32zM268 150h24v24h-24zM340 170h24v24h-24z" />
    <path className="s-light s-off" d="M40 122h48v44H40zM584 118h32v40h-32zM268 150h24v24h-24zM340 170h24v24h-24z" />
    <path className="s-light" d="M500 108h56v62h-56z" />
    <path className="s-red" d="M500 108h24c2 24-4 44-10 62h-14zM556 108h-20c-2 24 4 44 8 62h12z" />
    <path className="s4" d="M494 170h68v7h-68zM34 166h60v6H34z" />
  </>
)

/** 3. The thirteenth floor. */
const Office = () => (
  <>
    <path className="s1" d="M0 0h640v246H0z" />
    {[24, 104, 460, 540].map((x, c) => (
      <g key={x}>
        <path className="s3" d={`M${x} 40h76v206h-76z`} />
        {every(4, (r) => (
          <g key={r}>
            <path className={(r + c) % 3 ? 's2' : 's4'} d={`M${x + 6} ${48 + r * 49}h64v41h-64z`} />
            <path className="s-page" d={`M${x + 24} ${58 + r * 49}h28v9h-28z`} />
          </g>
        ))}
      </g>
    ))}
    <g className="s-off">
      <path className="s2" d="M206 24h228v132H206z" />
      <path className="s-dim" d="M214 32h102v116H214zM324 32h102v116H324z" />
      <path className="s3" d="M214 148v-36h22v-22h26v58zM270 148v-74h30v30h16v44zM324 148v-52h24v-30h24v82zM380 148v-40h46v40z" />
      <path className="s-light" d="M278 84h6v8h-6zM290 100h6v8h-6zM354 78h6v8h-6zM336 108h6v8h-6zM396 118h6v8h-6zM240 104h6v8h-6z" />
    </g>
    <g className="s-on">
      <path className="s4" d="M212 30h216v190H212z" />
      <path className="s-page" d="M222 22h196v186H222z" />
      <path className="s4" d="M296 14h48v16h-48z" />
      <path className="s-line" d="M244 60h44M302 60h92M244 86h44M302 86h72M244 112h44M302 112h86" />
      <path className="s-line is-dash" d="M244 134h152v56H244z" />
    </g>
    <path className="s-on s-stamp" d="M352 128h40v34h-40z" />
  </>
)

/** 4. The courtyard of talismans, above the clouds. */
const Peak = () => (
  <>
    <path className="s1" d="M0 0h640v246H0z" />
    <circle className="s-light" cx="470" cy="62" r="30" />
    <path className="s2" d="M-20 246 90 78l54 72 50-46 110 142zM350 246l92-118 48 44 74-104 110 178z" />
    <path className="s1" d="M-10 214c40-22 84-20 110-6 30-20 70-20 96 2v36H-10zM430 216c30-20 66-20 92-4 34-18 78-16 128 4v30H430z" />
    <path className="s3" d="M196 246V98h14v148zM430 246V98h14v148z" />
    <path className="s4" d="M160 74c30 12 60 14 160 14s130-2 160-14l-6 24c-40 8-80 8-154 8s-114 0-154-8zM196 116h248v9H196z" />
    {[222, 262, 354, 394].map((x, i) => (
      <g key={x} className="s-charm" style={{ ['--i' as string]: i }}>
        <path className="s-gold" d={`M${x} 125h24v52l-12 8-12-8z`} />
        <path className="s-scrawl" d={`M${x + 12} 134v36M${x + 6} 142h12M${x + 7} 152c8-4 8 8 2 9`} />
      </g>
    ))}
    <g className="s-on">
      {every(9, (i) => <path key={i} className={`s-leaf ${i % 3 ? 's3' : 's-red'}`} style={{ ['--i' as string]: i }} d={`M${60 + i * 62} ${50 + ((i * 47) % 130)}q10-12 22-4q-8 12-22 4z`} />)}
      <path className="s-line" d="M40 44c60-16 90 10 150 0s80-20 130-4M330 196c60-14 100 8 160-2s80-14 120-4" />
    </g>
  </>
)

/** 5. Two doors in an empty field. */
const Doors = () => (
  <>
    <path className="s1" d="M0 0h640v246H0z" />
    <path className="s-light" d="M0 170h640v76H0z" opacity=".35" />
    <g transform="translate(38)">
    <path className="s4" d="M96 246V70a62 58 0 0 1 124 0v176z" />
    <path className="s-page" d="M108 246V74a50 48 0 0 1 100 0v172z" />
    <path className="s-line" d="M158 28v218" />
    <circle className="s-gold" cx="146" cy="150" r="5" /><circle className="s-gold" cx="170" cy="150" r="5" />
    <path className="s-gold" d="M146 60c0-18 24-18 24 0l5 14h-34z" />
    </g>
    <g transform="translate(-38)">
    <path className="s4" d="M420 246V70a62 58 0 0 1 124 0v176zM430 44c-16-6-22-20-18-34 4 14 14 18 30 20zM534 44c16-6 22-20 18-34-4 14-14 18-30 20z" />
    <path className="s-red" d="M432 246V74a50 48 0 0 1 100 0v172z" opacity=".75" />
    <path className="s-line" d="M482 28v218" />
    <circle className="s4" cx="470" cy="150" r="5" /><circle className="s4" cx="494" cy="150" r="5" />
    </g>
    <g className="s3 s-grass">{every(16, (i) => <path key={i} d={`M${14 + i * 41} 248q-2-18 ${i % 2 ? 6 : -8}-${22 + (i % 3) * 6}q2 16 8 ${22 + (i % 3) * 6}z`} />)}</g>
    <path className="s-on s-line" d="M230 70c40-14 60 8 100-2s50-14 76-4M250 118c30-10 60 8 90-2s40-8 56-4M20 128c20-8 40 6 64 0" />
  </>
)

/** 6. The detective's office. */
const Bureau = () => (
  <>
    <path className="s2" d="M0 0h640v246H0z" />
    <path className="s-lamp" d="M286 44h68l150 202H136z" />
    <path className="s4" d="M317 0h6v24h-6zM282 46c4-20 20-26 38-26s34 6 38 26z" />
    <g className="s-off">
      <path className="s3" d="M40 40h136v104H40zM466 36h132v112H466z" />
      <path className="s-page" d="M54 54h42v30H54zM112 60h48v34h-48zM66 100h36v30H66zM120 108h40v24h-40zM480 52h46v36h-46zM544 58h38v30h-38zM490 102h38v32h-38zM546 104h36v28h-36z" />
      <path className="s-thread" d="M75 68 136 76 84 114 140 118M503 70l60 2-54 46 54-2" />
    </g>
    <g className="s-on">
      <path className="s-shade" d="M218 38h204l-16 82H234zM250 120h140l-10 96H260z" />
      <path className="s-thread" d="M212 120h216" />
    </g>
    <path className="s4" d="M0 214h196v32H0zM452 214h188v32H452z" />
    <circle className="s-line is-thick" cx="546" cy="184" r="24" /><path className="s4" d="m562 202 8-6 24 26-8 8z" />
    <path className="s-gold" d="M60 214c0-16 40-16 40 0zM110 214l6-8 8 8zM134 214l5-5 6 5z" />
  </>
)

/** 7. An island that was not there yesterday. */
const Island = () => (
  <>
    <path className="s1" d="M0 0h640v246H0z" />
    <circle className="s-light" cx="120" cy="64" r="30" />
    <path className="s-sea" d="M0 168q40-10 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0v112H0z" />
    <g className="s-off">
      <path className="s3" d="M196 250c10-54 60-74 126-74s112 22 122 74z" />
      <path className="s4" d="M392 186c-2-34 2-58 12-76l8 3c-8 20-10 42-8 74z" />
      <path className="s2" d="M408 112c-26-18-50-10-58 8 20-6 38-4 58-8zM408 112c4-28 30-36 48-24-18 4-32 10-48 24zM408 112c26-6 46 6 48 26-14-12-28-18-48-26zM408 112c-20 2-32 18-28 34 6-14 14-24 28-34z" />
    </g>
    <g className="s-on">
      <path className="s3" d="M-20 280c40-86 180-120 340-120s300 34 340 120z" />
      <path className="s4" d="M494 190c-4-60 0-110 16-150l12 4c-12 40-16 88-12 148z" />
      <path className="s2" d="M516 44c-44-30-84-16-98 14 34-10 64-8 98-14zM516 44c8-46 50-60 80-40-30 6-54 16-80 40zM516 44c44-10 76 10 80 44-24-20-48-30-80-44zM516 44c-34 4-54 30-46 58 10-24 24-40 46-58z" />
      <g className="s-mark" transform="translate(16 6)"><circle cx="196" cy="206" r="13" /><circle cx="216" cy="197" r="9" /><circle cx="232" cy="191" r="6.500" /><circle cx="244" cy="187" r="4" /></g>
      <g className="s-mark is-faint"><circle cx="92" cy="230" r="11" /><circle cx="109" cy="223" r="7" /><circle cx="428" cy="212" r="10" /><circle cx="444" cy="218" r="6" /></g>
    </g>
    <path className="s-sea is-front" d="M0 262q40-8 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0v20H0z" />
  </>
)

/** 8. Under the meadow: a cave, and further down what the earth has kept. */
const Below = () => (
  <>
    <path className="s1" d="M0 0h640v246H0z" />
    <g className="s-off">
      <circle className="s-light" cx="508" cy="56" r="28" />
      <path className="s2" d="M-20 246c60-110 170-170 340-170s280 60 340 170z" />
      <path className="s4" d="M212 246c0-84 44-128 108-128s108 44 108 128z" />
      <g className="s3 s-grass">{every(13, (i) => <path key={i} d={`M${40 + i * 46} ${[206, 170, 138, 114, 96, 84, 78, 80, 88, 104, 128, 160, 200][i]}q-2-16 ${i % 2 ? 6 : -8}-20q2 14 8 20z`} />)}</g>
    </g>
    <g className="s-on">
      <path className="s2" d="M0 34q80-16 160-2t160 2 160-4 160 6v210H0z" />
      <path className="s3" d="M0 96q90 16 170 2t150 4 160-8 160 6v146H0z" />
      <path className="s4" d="M0 172q80-14 150 0t170 4 160-6 160 4v72H0z" />
      <path className="s-line" d="M118 32c4 26-10 40-6 62s18 26 12 48M132 40c14 18 10 32 24 46M512 30c-6 30 10 42 4 66s-20 24-14 50M498 44c-14 14-10 30-26 42" />
      <path className="s-page" d="M206 128c10-8 22-2 20 10-2 10-20 10-22 0zM420 118l12-8 11 9-5 13-14-1zM78 196c6-6 16-2 14 6s-14 6-14-6z" />
      <path className="s-gold" d="M560 206c0-10 8-16 14-16s8 10 2 18-16 8-16-2zM282 60c0-8 6-12 10-12s6 8 2 14-12 6-12-2z" />
      <circle className="s-lamp" cx="320" cy="168" r="104" />
    </g>
  </>
)

/** 9. Above the last cloud. The arc is one black band until somebody looks closely. */
const BANDS = ['s1', 's2', 's3', 's4', 's5'] as const
const Arc = () => (
  <>
    <path className="s-light" d="M0 0h640v246H0z" opacity=".45" />
    <g className="s-off"><path className="s-arc s5" d="M58 262a262 224 0 0 1 524 0" /></g>
    <g className="s-on">
      {BANDS.map((c, i) => <path key={c} className={`s-arc is-thin ${c}`} style={{ ['--i' as string]: i }} d={`M${22 + i * 22} 262a${298 - i * 22} ${254 - i * 21} 0 0 1 ${596 - i * 44} 0`} />)}
    </g>
    <path className="s-page" d="M-20 246c0-30 34-44 58-30 12-30 58-28 66 2 26-10 48 6 46 28zM470 246c0-28 32-42 56-28 14-28 60-26 66 4 30-8 54 6 58 24z" />
    <path className="s-drop" d="M120 40c4 7 6 10 6 13a6 6 0 0 1-12 0c0-3 2-6 6-13zM536 66c4 7 6 10 6 13a6 6 0 0 1-12 0c0-3 2-6 6-13zM196 22c3 5 5 8 5 10a5 5 0 0 1-10 0c0-2 2-5 5-10z" />
  </>
)

/** 10. Nothing at all, and in the middle of it a mouth. */
const Hole = () => (
  <>
    <path className="s-space" d="M0 0h640v280H0z" />
    {every(26, (i) => <circle key={i} className="s-star" cx={(i * 137 + 23) % 640} cy={(i * 71 + 17) % 230} r={1.6 + (i % 3) * 0.9} />)}
    <g className="s-pull">
      <ellipse className="s-ring" cx="320" cy="118" rx="196" ry="58" transform="rotate(-9 320 118)" />
      <ellipse className="s-ring is-near" cx="320" cy="118" rx="150" ry="40" transform="rotate(-9 320 118)" />
      <circle className="s-void" cx="320" cy="118" r="82" />
    </g>
    <g className="s-off"><path className="s-comet" d="M96 34 214 78M88 48l112 38M104 26l118 44" /></g>
    <g className="s-on">
      <path className="s-star" d="m112 150 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1zM130 158l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1zM118 172l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1zM528 60l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1zM546 68l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" />
    </g>
  </>
)

/** Side story 1: Mẹ's kitchen; then the last lamp in the office. */
const Supper = () => (
  <>
    <path className="s1" d="M0 0h640v246H0z" />
    <g className="s-off">
      <path className="s3" d="M184 28h92v84h-92z" />
      <path className="s-light" d="M191 35h36v32h-36zM233 35h36v32h-36zM191 73h36v32h-36zM233 73h36v32h-36z" />
      <path className="s3" d="M352 92h116v7H352z" />
      <path className="s4" d="M362 92c0-20 34-20 34 0zM404 92l4-22h20l4 22z" />
      <path className="s-page" d="M440 92c-6-14 26-14 20 0z" />
      <path className="s-line" d="M20 60h110M42 60v26M74 60v18M106 60v30" />
      <path className="s4" d="M32 86h20v26H32zM64 78h20l-3 30H67zM96 90h20v14H96z" />
      <path className="s2" d="M0 206h640v40H0z" />
      <path className="s3" d="M0 200h640v9H0z" />
      <path className="s4" d="M172 160h60v32c0 6-4 8-8 8h-44c-4 0-8-2-8-8zM166 152h72v9h-72zM196 144h12v8h-12z" />
      <path className="s-line" d="M190 134c-6-8 6-12 0-22M212 134c-6-8 6-12 0-22" />
    </g>
    <g className="s-on">
      <path className="s4" d="M0 0h640v246H0z" />
      {every(5, (i) => <path key={i} className={i === 3 ? 's-dim' : 's5'} d={`M${26 + i * 122} 26h98v88h-98z`} />)}
      <path className="s-lamp" d="M436 92h38l74 112H372z" />
      <path className="s3" d="M436 92l8-22h22l8 22zM452 40h6v32h-6z" />
      <path className="s3" d="M0 204h640v42H0z" />
    </g>
    <path className="s-page" d="M416 172h64v28h-64z" />
    <path className="s-red" d="M410 162h76v11h-76zM442 162h10v38h-10z" />
  </>
)

/** Side story 6: a stage with its curtain and its light; then the fuse goes, and somebody in the dark holds one up. */
const Show = () => (
  <>
    <path className="s2" d="M0 0h640v246H0z" />
    <path className="s-lamp" d="M286 0h68l96 246H190z" />
    {every(3, (i) => <path key={i} className="s-red" d={`M${-10 + i * 62} 0h66c-2 90 4 160-${14 + i * 10} 246h-60c10-80 8-160 8-246z`} opacity={0.9 - i * 0.12} />)}
    {every(3, (i) => <path key={i} className="s-red" d={`M${650 - i * 62} 0h-66c2 90-4 160 ${14 + i * 10} 246h60c-10-80-8-160-8-246z`} opacity={0.9 - i * 0.12} />)}
    <path className="s-red" d="M0 0h640v26q-40 26-80 0t-80 0-80 0-80 0-80 0-80 0-80 0-80 0z" />
    <path className="s-gold" d="M0 0h640v5H0z" />
    <g className="s-on">
      <path className="s-night" d="M0 0h640v280H0z" />
      <circle className="s-lamp" cx="446" cy="196" r="54" />
      <circle className="s-lamp" cx="446" cy="196" r="26" />
      <path className="s-light" d="m441 180 10 3-9 32-6-2z" />
    </g>
  </>
)

const SCENES = [Register, Lane, Office, Peak, Doors, Bureau, Island, Below, Arc, Hole, () => <Register again />, Supper, Show]

export function Scene({ act }: { act: number }) {
  const Place = SCENES[act - 1]
  return (
    <svg className="cast-scene" viewBox="0 0 640 280" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <Place />
      {act !== 7 && act !== 10 && <path className="s-floor" d="M0 246h640v34H0z" />}
    </svg>
  )
}
