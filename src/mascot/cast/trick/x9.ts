// Trời, its darkest two. Their drawings are styled in ../look/x9.css.
import { BESIDE, FRONT, HOME, glyph, px, type Spot, type Trick } from './kit'

const SHEET = '<rect class="cast-paper" x="6" y="3" width="28" height="34" rx="4"/>'
const ROOF = '<path class="x9-tin" d="M10 11h20l7 18q-2.400 4-4.800 0t-4.900 0-4.900 0-4.800 0-4.900 0-4.900 0L3 29Z"/><path class="x9-ridge" d="M13 14 10 27M20 14v13M27 14l3 13"/><path class="x9-cap" d="M10 11h20"/>'
const sheet = (hanzi: string) => SHEET + glyph(hanzi, 'x9-glyph')
/** The five waters, darkest first. */
const SHADES = [1, 0.74, 0.54, 0.38, 0.24]

const quietly = (work: Promise<unknown>) => void work.catch(() => {})

export const TRICKS: Record<number, Trick> = {
  // Bão: everything goes up and round him, the last of it is set down very carefully, and then the apology.
  89: async (a) => {
    const chars = a.know.chars.slice(0, 6).reverse()
    // All round him where there is air; otherwise a tight whirl on the spot.
    const wide = a.room(176, 132, [HOME]) !== null
    const [rx, ry] = wide ? [72, 42] : [40, 26]
    const land = a.room(40, 40, [[60, 30], [-60, 30], ...BESIDE]) ?? FRONT
    a.pose('charge')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '8deg' }, { rotate: '-12deg' }], 420)
    a.pose('own')
    const flying = (chars.length ? chars.map(sheet) : [ROOF]).map((svg) => a.put(HOME, chars.length ? 34 : 56, chars.length ? 34 : 56, svg))
    const on = (turn: number, small: number): Keyframe => {
      const t = turn * 2 * Math.PI
      return { translate: px([Math.cos(t) * rx * a.k, (Math.sin(t) * ry + 8) * a.k]), scale: `${small * (0.84 + 0.3 * Math.sin(t))}`, rotate: `${Math.sin(t * 2) * 24}deg`, opacity: Math.min(1, 0.85 + 0.4 * Math.sin(t)) }
    }
    const lap = (i: number, rounds: number): Keyframe[] => Array.from({ length: 13 }, (_, n) => on(i / flying.length + (n / 12) * rounds, n ? 1 : 0.2))
    quietly(a.move(a.body, [{ rotate: '-12deg' }, { rotate: '11deg' }, { rotate: '-9deg' }, { rotate: '8deg' }, { rotate: '0deg' }], 1500, 'linear'))
    await Promise.all(flying.map((el, i) => a.move(el, lap(i, 1.25), 1400, 'linear')))
    const last = flying.length - 1
    const from = on(last / flying.length + 1.25, 1)
    flying.slice(0, last).forEach((el, i) => quietly(a.move(el, [on(i / flying.length + 1.25, 1), { ...on(i / flying.length + 1.6, 0.2), opacity: 0 }], 380, 'ease-in')))
    a.pose('oops')
    const down = px([land[0] * a.k, land[1] * a.k])
    await a.move(flying[last], [from, { translate: px([land[0] * a.k, (land[1] - 16) * a.k]), scale: '1.15', rotate: '6deg', offset: 0.6 }, { translate: down, scale: '1.1', rotate: '0deg' }], 520, 'ease-out')
    await a.move(flying[last], [{ translate: down, scale: '1.1 1.1' }, { translate: down, scale: '1.2 0.95' }, { translate: down, scale: '1.1 1.1' }], 200)
    a.say(chars.length ? `TRÁNH RA! …Xin lỗi chữ ${chars[last]}, bão đặt xuống rồi đây.` : 'TRÁNH RA! …Xin lỗi, mái nhà này của ai?')
    await a.move(a.body, [{ translate: '0 0', rotate: '0deg' }, { translate: '0 5px', rotate: '7deg' }], 260)
    await a.wait(900)
  },
  // Cầu Vồng: the five line up, and he tries each of them on for you, darkest to palest.
  90: async (a) => {
    const { char } = a.know
    const arc: readonly Spot[] = [[-84, 10], [-64, -43], [0, -77], [64, -43], [84, 10]]
    const free = arc.every((at) => a.room(30, 34, [at]))
    const spots: readonly Spot[] = free ? arc : [[-42, 24], [-21, 34], [0, 38], [21, 34], [42, 24]]
    const size = free ? 34 : 27
    a.pose('think')
    const five = spots.map((at, i) => {
      const el = a.put(at, size, size, char ? sheet(char) : `${SHEET}<path class="x9-drop" d="M20 9c5 8 9 11 9 16a9 9 0 0 1-18 0c0-5 4-8 9-16Z"/>`)
      ;(el.querySelector('text, .x9-drop') as SVGElement).style.opacity = String(SHADES[i])
      quietly(a.move(el, [{ scale: '0', opacity: 0 }, { scale: '0', opacity: 0, offset: i / 8 }, { scale: '1.25', opacity: 1, offset: i / 8 + 0.3 }, { scale: '1', opacity: 1 }], 800, 'ease-out'))
      return el
    })
    await a.wait(850)
    a.pose('happy')
    for (const [i, el] of five.entries()) {
      quietly(a.move(el, [{ translate: '0 0', scale: '1' }, { translate: '0 -7px', scale: '1.3' }, { translate: '0 0', scale: '1' }], 320))
      await a.move(a.body, [{ opacity: SHADES[Math.max(0, i - 1)], scale: '1 1' }, { opacity: SHADES[i], scale: '1.06 0.95', offset: 0.45 }, { opacity: SHADES[i], scale: '1 1' }], 300)
    }
    await a.move(a.body, [{ opacity: SHADES[4] }, { opacity: 1 }], 260)
    a.pose('own')
    a.say(char ? `Chữ ${char}, năm kiểu đen. Bạn ưng sắc nào nhất?` : 'Năm kiểu đen, mặc thử hết rồi. Bạn ưng sắc nào?')
    await a.wait(1000)
  },
}
