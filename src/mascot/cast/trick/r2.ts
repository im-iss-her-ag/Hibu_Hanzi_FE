// Vực Xóm: the one trick each can do (kit.ts, ../tricks.ts).
import { BESIDE, glyph, LOW, px, type Act, type Spot, type Trick } from './kit'

const TICK = '<path class="cast-nod-marks" d="m8 22 8 8 16-18"/>'
const SLIP = '<path class="cast-paper" d="M7 3h26v35l-4-3-4 3-5-3-5 3-4-3-4 3Z"/><path class="r2-scrawl" d="M12 12q3-6 5 0t6-2q3-3 5 2M12 20q4 5 7-2t9 1M13 27q2-5 6 0t9-1"/>'
const SEAL = '<circle class="rig-red-line" cx="20" cy="20" r="13"/><path class="rig-red-line" d="M13 20h14M20 13v14"/>'
const DASH = '<path class="r2-route" d="M8 30q12-18 24-18"/>'
const SNIPS = '<path class="cast-silver" d="m17 22 17-17c1 6-6 15-13 20ZM23 22 6 5c-1 6 6 15 13 20Z"/><circle class="r2-loop" cx="12" cy="32" r="6"/><circle class="r2-loop" cx="28" cy="32" r="6"/>'
const LOCK = '<path class="cast-ink" d="M4 28C8 14 20 8 37 10 27 15 20 21 17 34 14 27 10 27 4 28Z"/>'
const PARCEL = '<rect class="rig-straw r2-straw-edge" x="4" y="9" width="32" height="27" rx="3"/><path class="rig-cream" d="M16 9h8v10l-4-2-4 2Z"/><path class="cast-paper" d="M9 24h17v8H9z"/>'
const STROKE = '<path class="rig-red-line r2-sign" d="M7 22q13-4 26-3"/>'
const note = (hanzi: string, mark: string, tone: number) =>
  `<circle class="r2-tone r2-tone-${tone}" cx="20" cy="22" r="15"/><text class="r2-sung" x="20" y="23">${hanzi}</text><path class="r2-mark r2-mark-${tone}" d="${mark}"/>`
const tag = (n: number, cls = '') => `<path class="cast-paper${cls}" d="M4 12 12 4h24v32H12L4 28Z"/><circle class="rig-red" cx="11" cy="20" r="2.500"/><text class="r2-num" x="24" y="21">${n}</text>`
const CROSS = '<path class="rig-red-line r2-sign" d="M9 30 33 10"/>'
const CHUNK = '<path class="cast-paper" d="M6 4h28v34H6z"/>'

const scaled = (a: Act, [x, y]: Spot): Spot => [x * a.k, y * a.k]
const pop = (a: Act, el: Element, ms = 240) => a.move(el, [{ scale: '0.2', opacity: 0 }, { scale: '1.2', opacity: 1, offset: 0.65 }, { scale: '1', opacity: 1 }], ms)
// Two halves of the door curtain with a slit between them, and the flap that closes it (40 units = the whole seat).
const CURTAIN = '<path class="r2-curtain" d="M-4 1h24.4C19.6 12 21 26 20.4 39q-3 3-6 0-3 3-6 0-3 3-6 0-3 3-6.4 0ZM29.600 1H40v38q-2.600 3-5.200 0-2.600 3-5.200 0C30.200 26 28.800 12 29.600 1Z"/><path class="r2-curtain r2-flap" d="M20 1h10v38q-2.500 3-5 0-2.500 3-5 0Z"/><path class="r2-pleat" style="stroke-width:1" d="M3 4q-2 16 0 33M11 4q2 17-.500 34M35 4q1 17 0 33"/><path class="r2-flowers" style="stroke-width:1" d="M7 9v3.600M5.200 10.800h3.600M15 20v3.600M13.200 21.800h3.600M5 30v3.600M3.200 31.800h3.600M35 13v3.600M33.200 14.800h3.600M34 29v3.600M32.200 30.800h3.600"/><path class="r2-rod" style="stroke-width:1.800" d="M-5 1h46"/><g class="rig-red"><circle cx="-5" cy="1" r="1.600"/><circle cx="41" cy="1" r="1.600"/></g>'
const WIDE: readonly Spot[] = [[-60, 2], [60, 2], [-52, -40], [52, -40], [-44, 30], [44, 30]]

export const TRICKS: Record<number, Trick> = {
  // Cô Giáo raps the ruler: three ticks.
  11: async (a) => {
    a.pose('nag')
    const spots: Spot[] = [[-52, -34], [-62, -6], [-56, 22]]
    const at = a.room(26, 80, [[-58, -6]]) ? spots : a.room(26, 80, [[62, -6]]) ? spots.map(([x, y]): Spot => [-x, y]) : []
    for (let i = 0; i < 3; i++) {
      await a.move(a.body, [{ rotate: '0deg' }, { rotate: '-6deg', offset: 0.4 }, { rotate: '5deg', offset: 0.7 }, { rotate: '0deg' }], 300)
      if (at[i]) void a.move(a.put(at[i], 24, 24, TICK), [{ scale: '0.2', opacity: 0 }, { scale: '1.2', opacity: 1, offset: 0.6 }, { scale: '1', opacity: 1 }], 220).catch(() => {})
    }
    a.pose('own')
    await a.wait(1300)
  },
  // Bác Sĩ examines you, writes it out unreadably, and has to say it aloud himself.
  12: async (a) => {
    const at = a.room(46, 52, WIDE)
    a.pose('own')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: at && at[0] < 0 ? '-12deg' : '12deg' }], 280)
    await a.wait(350)
    a.pose('write')
    await a.move(a.body, [{ rotate: '0deg', translate: '0 0' }, { translate: '-2px 1px' }, { translate: '2px -1px' }, { translate: '-2px 1px' }, { translate: '2px 0' }, { translate: '0 0' }], 520)
    if (at) {
      const slip = a.put(at, 42, 46, SLIP)
      await a.move(slip, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], 420, 'linear')
      const seal = a.put([at[0] + 9, at[1] + 12], 24, 24, SEAL)
      await a.move(seal, [{ scale: '2.4', opacity: 0 }, { scale: '1', opacity: 1 }], 160, 'ease-in')
    }
    a.pose('near')
    const hanzi = a.know.hard ?? a.know.char
    a.say(hanzi ? `Đơn ghi: chữ ${hanzi}, ngày hai lần, sau bữa ăn.` : 'Đơn ghi: một chữ, ngày hai lần, sau bữa ăn.')
    await a.wait(1200)
  },
  // Tài Xế takes the long way round, goes clean past, and comes in from the other side.
  13: async (a) => {
    const side = a.room(64, 74, [[-58, 0]]) ? -1 : a.room(64, 74, [[58, 0]]) ? 1 : 0
    const at = (x: number, y: number) => px(scaled(a, [x * (side || 0.2), y]))
    a.pose('happy')
    await a.wait(250)
    a.pose('zoom')
    const way = [[0, 0], [26, -12], [58, 6], [40, -30], [66, -8]]
    for (let i = 1; i < way.length; i++) {
      const [x, y] = way[i - 1]
      if (side && i > 1 && a.room(18, 18, [[x * side, y + 30]])) a.put([x * side, y + 30], 22, 22, DASH)
      await a.move(a.body, [{ translate: at(x, y), rotate: '0deg' }, { translate: at(way[i][0], way[i][1]), rotate: i % 2 ? '12deg' : '-12deg' }], 190, 'linear')
    }
    // Gone off one side, back in from the other.
    await a.move(a.body, [{ translate: at(66, -8), opacity: 1 }, { translate: at(96, -8), opacity: 0 }], 170, 'ease-in')
    await a.wait(260)
    await a.move(a.body, [{ translate: at(-70, 4), opacity: 0 }, { translate: at(-40, 4), opacity: 1, offset: 0.4 }, { translate: '0 0', opacity: 1 }], 420, 'ease-out')
    a.pose('own')
    a.say('Đường này em rành. Ơ, vừa đi qua đây rồi mà?')
    await a.wait(1100)
  },
  // Thợ Cắt trims the stray bit off a character, then a little more, and there goes its head.
  14: async (a) => {
    const at = a.room(62, 70, WIDE)
    const hanzi = a.know.hard ?? a.know.char
    a.pose('happy')
    if (!at) {
      a.pose('own')
      return a.wait(1500)
    }
    const card = a.put(at, 62, 62, hanzi ? glyph(hanzi) : CHUNK)
    const hair = a.put([at[0] + 10, at[1] - 22], 30, 30, LOCK)
    await pop(a, card)
    a.pose('own')
    const scissors = a.put([at[0] + 24, at[1] - 26], 30, 30, SNIPS)
    const snip = () => a.move(scissors, [{ rotate: '-30deg', scale: '1 1' }, { rotate: '-30deg', scale: '0.55 1' }, { rotate: '-30deg', scale: '1 1' }], 200)
    await snip()
    void a.move(hair, [{ translate: '0 0', rotate: '0deg', opacity: 1 }, { translate: '10px 40px', rotate: '130deg', opacity: 0 }], 560, 'ease-in').catch(() => {})
    await a.wait(150)
    // One more, for luck.
    await a.move(scissors, [{ translate: '0 0' }, { translate: `${-22 * a.k}px ${15 * a.k}px` }], 220)
    await snip()
    const top = a.put(at, 62, 62, hanzi ? glyph(hanzi) : CHUNK)
    top.style.clipPath = 'inset(0 0 50% 0)'
    card.style.clipPath = 'inset(50% 0 0 0)'
    a.pose('oops')
    await a.move(scissors, [{ opacity: 1 }, { opacity: 0 }], 90)
    // The cut shows as a gap before the piece drops.
    await a.move(top, [{ translate: '0 0', rotate: '0deg' }, { translate: `0 ${-10 * a.k}px`, rotate: '-10deg' }], 160)
    await a.wait(160)
    await a.move(top, [{ translate: `0 ${-10 * a.k}px`, rotate: '-10deg', opacity: 1 }, { translate: `${-12 * a.k}px ${34 * a.k}px`, rotate: '-70deg', opacity: 0 }], 620, 'ease-in')
    a.pose('shy')
    a.say(hanzi ? `Ấy chết, lẹm mất cái đầu chữ ${hanzi}. Nó mọc lại mà!` : 'Ấy chết, lẹm quá tay. Mọc lại mà, đừng lo!')
    await a.wait(650)
  },
  // Ca Sĩ sings the four tones, each on the path its own pitch takes.
  15: async (a) => {
    const songs: [string, string, Keyframe[]][] = [
      ['妈', 'M13 6h14', [{ translate: '-6px 0' }, { translate: '6px 0' }]],
      ['麻', 'M14 9 26 3', [{ translate: '-5px 8px' }, { translate: '5px -6px' }]],
      ['马', 'm13 4 7 6 7-6', [{ translate: '-6px -2px' }, { translate: '0 9px' }, { translate: '6px -5px' }]],
      ['骂', 'M14 3 26 9', [{ translate: '-5px -8px' }, { translate: '5px 7px' }]],
    ]
    const room: readonly Spot[] = [[-62, -4], [-40, -44], [40, -44], [62, -4], [0, -68], [-58, 28], [58, 28]]
    a.pose('own')
    let n = 0
    for (const spot of room) {
      if (n === 4 || !a.room(30, 30, [spot])) continue
      const [hanzi, mark, path] = songs[n]
      const el = a.put(spot, 34, 34, note(hanzi, mark, n + 1))
      n++
      await a.move(a.body, [{ scale: '1' }, { scale: '0.94 1.09' }, { scale: '1' }], 180)
      void a.move(el, [{ ...path[0], opacity: 0 }, ...path.map((f) => ({ ...f, opacity: 1 }))], 420).catch(() => {})
      await a.wait(230)
    }
    a.say('妈 麻 马 骂: bốn giọng một hơi, xin tràng tay!')
    await a.wait(400)
    a.pose('cheer')
    await a.wait(700)
  },
  // Shipper pulls up with what is due, and you sign with one stroke.
  16: async (a) => {
    const at = a.room(44, 40, [...LOW, ...BESIDE])
    a.pose('zoom')
    await a.move(a.body, [{ translate: '-9px 0', rotate: '-10deg' }, { translate: '7px 0', rotate: '12deg' }, { translate: '0 0', rotate: '0deg' }], 340)
    a.pose('own')
    const parcel = at && a.put(at, 44, 40, PARCEL)
    if (parcel) await a.move(parcel, [{ translate: '0 -40px', opacity: 0 }, { translate: '0 0', opacity: 1, offset: 0.55 }, { translate: '0 0', scale: '1.2 0.78', offset: 0.75 }, { scale: '1' }], 460, 'ease-in')
    const { due, next } = a.know
    a.say(due ? `Dạ có ${due} thẻ tới hạn, ký nhận một nét giúp em ạ.` : next ? `Dạ chữ ${next.hanzi} còn ${next.days} ngày nữa em mới giao ạ.` : 'Dạ hôm nay chưa có đơn, em đứng chờ ạ.')
    await a.wait(700)
    if (at) {
      a.pose('write')
      const sign = a.put([at[0], at[1] + 6], 40, 40, STROKE)
      await a.move(sign, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], 380, 'linear')
    }
    a.pose('happy')
    await a.wait(700)
  },
  // Dì asks ten, you do not even have to haggle: eight, six, and four more slipped in behind her hand.
  17: async (a) => {
    const at = a.room(40, 40, WIDE)
    if (!at) {
      a.pose('own')
      return a.wait(1500)
    }
    let price: HTMLElement | null = null
    for (const n of [10, 8, 6]) {
      a.pose(n === 6 ? 'cheer' : 'own')
      price?.remove()
      price = a.put(at, 40, 40, tag(n))
      await pop(a, price, 180)
      await a.wait(110)
      if (n !== 6) {
        const no = a.put(at, 40, 40, CROSS)
        await a.move(no, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], 150)
        await a.wait(80)
        no.remove()
      }
    }
    a.say('Sáu chữ, chốt! Bốn chữ kia dì để quên vô giỏ con á.')
    await a.wait(450)
    a.pose('own')
    const extra = a.put([at[0] * 0.75, at[1] + 24], 34, 34, tag(4, ' r2-extra'))
    await a.move(extra, [{ translate: px([-at[0] * 0.6 * a.k, -20 * a.k]), scale: '0.3', opacity: 0 }, { translate: '0 0', scale: '1', opacity: 1 }], 520, 'ease-out')
    await a.wait(600)
  },
  // Hàng Xóm drops the door curtain, opens a slit for one eye, and passes the news on through it.
  18: async (a) => {
    const at = a.room(100, 96, [[0, 0]])
    a.pose('think')
    await a.wait(250)
    const curtain = at && a.put(at, 96, 96, CURTAIN)
    const open = 'inset(-10% -20% -10% -20%)'
    const shut = 'inset(-10% -20% 100% -20%)'
    if (curtain) await a.move(curtain, [{ clipPath: shut }, { clipPath: open }], 360, 'ease-in')
    a.pose('own')
    await a.wait(350)
    const flap = curtain?.querySelector<SVGElement>('.r2-flap')
    if (flap) {
      flap.style.transformBox = 'fill-box'
      flap.style.transformOrigin = 'right'
      await a.move(flap, [{ scale: '1 1' }, { scale: '0 1' }], 320)
    }
    await a.wait(200)
    const { next, char, hard } = a.know
    a.say(next ? `Này, nghe nói ${next.days} ngày nữa chữ ${next.hanzi} lại ghé đấy.` : hard ? `Này, chữ ${hard} hay trốn lắm, cả xóm biết rồi.` : char ? `Này, nghe nói đằng ấy vừa quen chữ ${char}?` : 'Này, nghe nói sắp có chữ mới dọn về xóm.')
    await a.wait(1400)
    if (flap) await a.move(flap, [{ scale: '0 1' }, { scale: '1 1' }], 200)
    if (curtain) await a.move(curtain, [{ clipPath: open }, { clipPath: shut }], 280)
  },
}
