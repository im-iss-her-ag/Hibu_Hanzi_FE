// Vực Vũ Trụ: the one trick each can do (kit.ts, ../tricks.ts). Their drawings are styled in ../look/r10.css.
import { FRONT, STAR, px, type Act, type Spot, type Trick } from './kit'

const SUN = '<circle class="rig-gold" cx="20" cy="20" r="9"/><path class="r10-sun-rays" d="M20 3v4M20 33v4M3 20h4M33 20h4M8 8l3 3M29 29l3 3M32 8l-3 3M11 29l-3 3"/>'
const HEART = '<path class="rig-heart-2" d="M20 34C6 24 5 15 11 11c4-3 8-1 9 3 1-4 5-6 9-3 6 4 5 13-9 23Z"/>'
const holo = (big: string, small: string) => `<path class="r10-holo" d="M3 6h34l-3 27H6Z"/><text class="r10-holo-big" x="20" y="18">${big}</text><text class="r10-holo-small" x="20" y="29">${small}</text><path class="r10-holo-base" d="M12 38h16"/>`
const lit = (hanzi: string) => `<text class="r10-lit-glyph" x="20" y="21">${hanzi}</text>`
const inked = (hanzi: string) => `<circle class="r10-morsel" cx="20" cy="20" r="17"/><text class="cast-glyph" x="20" y="21">${hanzi}</text>`
const DASH = '<path class="r10-dash" d="M2 14h30M8 22h30M2 30h22"/>'

const quietly = (work: Promise<unknown>) => void work.catch(() => {})
const jiggle = (a: Act, ms = 300) => a.move(a.body, [{ translate: '0 0' }, { translate: '-3px 0' }, { translate: '3px 0' }, { translate: '-2px 0' }, { translate: '0 0' }], ms)

export const TRICKS: Record<number, Trick> = {
  // Ngôi Sao lights small ones around herself, one after the other.
  91: async (a) => {
    a.pose('own')
    const spots: Spot[] = [[-56, 4], [-44, -40], [44, -40], [56, 4]]
    for (const s of spots) {
      if (!a.room(22, 22, [s])) continue
      void a.move(a.put(s, 22, 22, STAR), [{ scale: '0', rotate: '-90deg' }, { scale: '1.3', rotate: '10deg', offset: 0.6 }, { scale: '1', rotate: '0deg' }], 340).catch(() => {})
      await a.wait(260)
    }
    await a.wait(500)
    await a.move(a.body, [{ scale: '1 1' }, { scale: '1.08 0.92', offset: 0.3 }, { translate: '0 -10px', scale: '0.95 1.06', offset: 0.65 }, { translate: '0 0', scale: '1 1' }], 520)
    await a.wait(500)
  },
  // Lão Thời Gian reads the hour off his own eyes and turns the glass over.
  92: async (a) => {
    a.pose('own')
    await a.wait(900)
    a.pose('idle')
    // A new face redraws him: take hold of the glass only afterwards.
    await a.wait(80)
    const glass = a.body.querySelector('.r10-flip')
    if (glass) {
      quietly(a.move(a.body, [{ rotate: '0deg' }, { rotate: '8deg' }, { rotate: '0deg' }], 620))
      await a.move(glass, [{ rotate: '0deg', translate: '0 0' }, { rotate: '90deg', translate: '10px -34px', offset: 0.5 }, { rotate: '180deg', translate: '0 0' }], 700)
    }
    const { next, hour } = a.know
    a.pose('happy')
    a.say(next ? `Còn ${next.days} ngày nữa chữ ${next.hanzi} quay lại. Còn kịp.` : `Bây giờ ${hour % 12 || 12} giờ. Hôm nay còn ${24 - hour} tiếng. Còn kịp.`)
    await a.wait(1500)
    if (glass) await a.move(glass, [{ rotate: '180deg' }, { rotate: '360deg' }], 420)
  },
  // Mẹ Địa Cầu turns once, under the sun as it stands right now.
  93: async (a) => {
    const { hour } = a.know
    const up = hour >= 6 && hour < 18
    // Where the sun is in her sky: right at six, high at noon, left at six in the evening.
    const turn = (-(hour - 6) * Math.PI) / 12
    const spot: Spot = [Math.round(Math.cos(turn) * 56), Math.round(Math.sin(turn) * 48)]
    if (up && a.room(34, 34, [spot])) quietly(a.move(a.put(spot, 34, 34, SUN), [{ scale: '0', rotate: '-120deg' }, { scale: '1.15', rotate: '10deg', offset: 0.5 }, { scale: '1', rotate: '60deg' }], 1400))
    a.pose('happy')
    // About her own middle, not the seat: a planet stays where it is while it turns.
    const middle = { transformOrigin: '50% 55%' }
    await a.move(a.body, [{ ...middle, rotate: '0deg' }, { ...middle, rotate: '360deg' }], 1500, 'cubic-bezier(.45,0,.35,1)')
    a.pose('own')
    a.say(up ? 'Bên này đang nắng, bên kia cư dân ngủ khì.' : hour >= 22 || hour < 5 ? 'Bên này tối rồi: ai thức thì học, ai ngủ cứ ngủ.' : 'Bên này nhá nhem, bên kia vừa có người thức dậy.')
    await a.wait(1600)
  },
  // Tia Sáng writes one character in light and has left before it can be thanked.
  94: async (a) => {
    const at = a.room(56, 56, [[-62, -12], [62, -12], [-54, -40], [54, -40], [0, -66]])
    const side = at && at[0] > 0 ? 1 : -1
    const { char } = a.know
    a.pose('charge')
    await a.move(a.body, [{ translate: '0 0', scale: '1 1' }, { translate: `${-side * 8}px 0`, scale: '0.9 1.08' }], 280)
    a.pose('zoom')
    const spot: Spot = at ?? FRONT
    const dash = a.put([spot[0] / 2, spot[1] / 2], 50, 50, DASH)
    quietly(a.move(dash, [{ opacity: 1, scale: '0.4 1' }, { opacity: 1, scale: '1.2 1', offset: 0.4 }, { opacity: 0, scale: '0.2 1' }], 320))
    const far = px([spot[0] * 0.55 * a.k, spot[1] * 0.3 * a.k])
    await a.move(a.body, [{ translate: `${-side * 8}px 0`, scale: '0.9 1.08' }, { translate: far, scale: '1.3 0.8', offset: 0.7 }, { translate: far, scale: '1 1' }], 180, 'ease-in')
    const word = a.put(spot, 56, 56, char ? lit(char) : STAR)
    await a.move(word, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], 260, 'linear')
    a.pose('own')
    a.say(char ? `Tới rồi. Viết chữ ${char} rồi. Đi đây.` : 'Tới rồi. Sáng rồi. Đi đây.')
    await a.wait(1000)
    a.pose('zoom')
    await a.move(a.body, [{ translate: far, scale: '1 1', opacity: 1 }, { translate: far, scale: '1.4 0.7', opacity: 0 }], 110)
    await a.move(a.body, [{ translate: `${-side * 20}px 0`, scale: '1.4 0.7', opacity: 0 }, { translate: '0 0', scale: '1 1', opacity: 1 }], 200, 'ease-out')
    a.pose(null)
    await a.move(word, [{ opacity: 1, scale: '1' }, { opacity: 0, scale: '1.3' }], 700)
  },
  // Khách Từ Tương Lai shows the figure three months on, and realises what he has done.
  95: async (a) => {
    const { pace, learned } = a.know
    a.pose('think')
    await a.wait(600)
    if (!pace) {
      // Nothing true to show yet: he catches himself before saying anything at all.
      a.pose('oops')
      await a.wait(300)
      a.pose('own')
      await jiggle(a, 420)
      return a.wait(1200)
    }
    const at = a.room(56, 52, [[-88, -14], [88, -14], [-62, -58], [62, -58], [0, -72]]) ?? FRONT
    a.pose('point')
    const screen = a.put(at, 58, 58, holo(String(learned + pace * 13), '+3 tháng'))
    await a.move(screen, [{ scale: '1 0', opacity: 0 }, { scale: '1.15 0.1', opacity: 1, offset: 0.35 }, { scale: '1 1', opacity: 1 }], 420, 'ease-out')
    a.pose('happy')
    a.say(`Theo nhịp này, ba tháng nữa ${learned + pace * 13} chữ. …Ấy chết.`)
    await a.wait(1300)
    a.pose('own')
    await a.move(screen, [{ translate: '0 0', opacity: 1 }, { translate: '-7px 0', opacity: 0.3 }, { translate: '6px 0', opacity: 1 }, { translate: '-3px 0', opacity: 0.2 }, { scale: '1.2 0', opacity: 0 }], 460, 'linear')
    await a.wait(800)
  },
  // Vệ Tinh goes into orbit for you, shedding hearts.
  96: async (a) => {
    const wide = a.room(150, 40, [[0, -44]]) !== null
    const rx = (wide ? 46 : 18) * a.k
    const ry = (wide ? 34 : 4) * a.k
    a.pose('cheer')
    await jiggle(a, 380)
    a.pose('happy')
    const loop = Array.from({ length: 17 }, (_, i) => {
      const t = (i / 8) * Math.PI
      return { translate: px([Math.sin(t) * rx, (Math.cos(t) - 1) * ry]), rotate: `${Math.sin(t) * 16}deg`, scale: `${0.92 + 0.08 * Math.cos(t)}` }
    })
    const hearts = ([[-54, -30], [56, -18], [-46, 24]] as const).filter((s) => a.room(20, 20, [s]))
    quietly((async () => {
      for (const s of hearts) {
        await a.wait(430)
        quietly(a.move(a.put(s, 22, 22, HEART), [{ scale: '0', opacity: 1 }, { scale: '1.2', offset: 0.3 }, { translate: '0 -14px', scale: '1', opacity: 0 }], 900))
      }
    })())
    await a.move(a.body, loop, 1800, 'ease-in-out')
    a.pose('own')
    const { days } = a.know
    a.say(days > 1 ? `Fan cứng theo idol ${days} ngày rồi đó. Xỉu!` : 'Nhìn bên này, bên này! Fan có mang cờ nè.')
    await a.wait(1400)
  },
  // Hố Đen swallows the last character you learned and gives it back upside down.
  97: async (a) => {
    const at = a.room(40, 40, [[-64, -8], [64, -8], [-52, -38], [52, -38], [0, -66]]) ?? FRONT
    const { char } = a.know
    const morsel = a.put(at, 34, 34, char ? inked(char) : STAR)
    const mouth = px([-at[0] * a.k, (14 - at[1]) * a.k])
    a.pose('think')
    await a.move(morsel, [{ scale: '0' }, { scale: '1.2', offset: 0.7 }, { scale: '1' }], 380)
    await a.wait(250)
    a.pose('own')
    await a.move(morsel, [{ translate: '0 0', rotate: '0deg', scale: '1', opacity: 1 }, { translate: px([-at[0] * a.k * 0.35, (14 - at[1]) * a.k * 0.35]), rotate: '300deg', scale: '0.9', offset: 0.55 }, { translate: mouth, rotate: '900deg', scale: '0', opacity: 1 }], 800, 'ease-in')
    a.pose('munch')
    await a.move(a.body, [{ scale: '1 1' }, { scale: '1.14 0.86' }, { scale: '0.92 1.08' }, { scale: '1.12 0.9' }, { scale: '1 1' }], 640)
    a.pose('charge')
    await a.move(a.body, [{ scale: '1 1' }, { scale: '1.18 1.12' }], 320)
    a.pose('oops')
    quietly(a.move(a.body, [{ scale: '0.9 1.05' }, { scale: '1 1' }], 260))
    await a.move(morsel, [{ translate: mouth, rotate: '0deg', scale: '0' }, { translate: '0 -8px', rotate: '190deg', scale: '1.3', offset: 0.7 }, { translate: '0 0', rotate: '180deg', scale: '1' }], 420, 'ease-out')
    a.say(char ? `Ợ. Xin lỗi, đó là chữ ${char}. Trả nè, hơi ngược.` : 'Ợ. Xin lỗi, đó là một ngôi sao.')
    a.pose('shy')
    await a.wait(850)
    await a.move(morsel, [{ opacity: 1, rotate: '180deg' }, { opacity: 0, rotate: '180deg' }], 260)
  },
  // Ngân Hà calls the collection into line, one star each, and then lets them swirl.
  98: async (a) => {
    const n = Math.max(3, Math.min(9, a.know.met))
    const row = a.room(132, 20, [[0, -58], [0, 62]])
    // Round her, when there is nowhere to queue.
    const wheel = (i: number, turn: number, r = 58): Spot => {
      const t = (i / n) * 2 * Math.PI + turn
      return [Math.cos(t) * r, Math.sin(t) * r * 0.72 - 4]
    }
    a.pose('point')
    const stars = [] as { el: HTMLElement; at: Spot }[]
    for (let i = 0; i < n; i++) {
      const at: Spot = row ? [(i - (n - 1) / 2) * 14, row[1]] : wheel(i, 0)
      const el = a.put(at, 16, 16, STAR)
      stars.push({ el, at })
      quietly(a.move(el, [{ translate: `${40 * a.k}px 0`, scale: '0', opacity: 0 }, { translate: '0 0', scale: '1.3', opacity: 1, offset: 0.75 }, { translate: '0 0', scale: '1', opacity: 1 }], 280))
      await a.wait(120)
    }
    a.pose('happy')
    a.say(a.know.met > 1 ? `${a.know.met} ngôi sao của bạn, xếp hàng ngay ngắn.` : 'Một ngôi sao thôi cũng phải xếp hàng nhé.')
    await a.wait(800)
    a.pose('own')
    await Promise.all(stars.map(({ el, at }, i) => a.move(el, [0, 0.35, 0.7, 1].map((t, k) => {
      const to = k ? wheel(i, t * 4, 60 - 16 * t) : at
      return { translate: px([(to[0] - at[0]) * a.k, (to[1] - at[1]) * a.k]), scale: k === 3 ? '0.3' : '1', opacity: k === 3 ? 0 : 1 }
    }), 1500, 'ease-in-out')))
    await a.wait(200)
  },
}
