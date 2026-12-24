// Vực Công ty: the one trick each can do (kit.ts, ../tricks.ts).
import type { SoulMood } from '../../soul/rig'
import { HOME, LOW, px, STAR, type Spot, type Trick } from './kit'

const CURSOR = '<path class="r3-cursor" d="m12 6 18 17-9 1 5 10-6 3-5-10-6 6Z"/>'
const COFFEE = '<path class="rig-steam" d="M16 10c-3-4 3-6 0-10M24 10c-3-4 3-6 0-10"/><path class="cast-paper" d="M9 15h22l-4 22q0 2-3 2h-8q-3 0-3-2Z"/><path class="rig-red" d="M10 21h20l-2 9H12Z"/><rect class="cast-silver" x="7" y="10" width="26" height="6" rx="3"/>'
const GLASS = '<path class="r3-tea" d="M12 17h17l-2 19q0 2-3 2h-7q-3 0-3-2Z"/><rect class="r3-ice" x="15" y="17" width="7" height="7" rx="2"/><rect class="r3-ice" x="21" y="23" width="6" height="6" rx="2"/><path class="r3-glass" d="M10 10h21l-3 27q0 2-3 2h-9q-3 0-3-2Z"/>'
const STOOL = '<path class="r3-stool-leg" d="M11 24 6 38M29 24l5 14M17 26l-2 9M23 26l2 9"/><path class="rig-red" d="M6 18q14-5 28 0 3 1 2 4l-1 3q-15 4-30 0l-1-3q-1-3 2-4Z"/>'
const CLOCK = '<circle class="cast-paper" cx="20" cy="20" r="15"/><path class="cast-tick" d="M20 9v3M31 20h-3M20 31v-3M9 20h3"/><g class="r3-spin"><path class="cast-tick" d="M20 20V12"/></g><path class="cast-tick" d="M20 20h6"/>'
const PLUG = '<path class="r3-lamp-arm" d="M4 36q14 4 16-10"/><rect class="cast-silver" x="13" y="14" width="14" height="12" rx="3"/><path class="r3-lamp-arm" d="M17 13V7M23 13V7"/>'
const battery = (bars: number) =>
  `<rect class="cast-paper" x="3" y="11" width="31" height="18" rx="4"/><rect class="r3-nub" x="35" y="16" width="4" height="8" rx="1.500"/>${[0, 1, 2].slice(0, bars).map((i) => `<rect class="${bars > 1 ? 'r3-full' : 'rig-red'}" x="${7 + i * 9}" y="15" width="7" height="10" rx="1.500"/>`).join('')}`

/** One box of the flow chart, its arrow from the one above. */
const step = (y: number, label: string, last: boolean) =>
  `<g>${y ? `<path class="r3-flow" d="M20 ${y - 6}v5m-3-3 3 3 3-3"/>` : ''}<rect class="${last ? 'r3-done' : 'cast-paper'}" x="0" y="${y}" width="40" height="10" rx="2.500"/><text class="r3-label" x="20" y="${y + 7.2}">${label}</text></g>`

const slip = (rows: readonly (readonly [string, number])[]) =>
  `<path class="cast-paper" d="M4-4h32v46l-4-3-4 3-4-3-4 3-4-3-4 3-4-3-4 3Z"/><text class="r3-label" x="20" y="3">HOÁ ĐƠN</text><path class="cast-rule" d="M8 6h24"/>${rows.map(([k, n], i) => `<text class="r3-label r3-left" x="7" y="${14 + i * 15}">${k}</text><text class="r3-label r3-right" x="33" y="${21 + i * 15}">${n},00</text>`).join('')}`

export const TRICKS: Record<number, Trick> = {
  // The cursor clicks; the intern scurries off for coffee and serves it. A cursor does not drink.
  21: async (a) => {
    const at = a.room(84, 40, LOW)
    const side = at && at[0] < 0 ? -1 : 1
    const spot: Spot = at ?? [0, 40]
    const cursor = at && a.put([spot[0] + side * 12, spot[1] - 4], 30, 30, CURSOR)
    if (cursor) await a.move(cursor, [{ translate: `${side * 16}px -16px`, opacity: 0 }, { translate: '0 0', opacity: 1, offset: 0.6 }, { scale: '0.7', offset: 0.8 }, { scale: '1', opacity: 1 }], 420)
    a.pose('scared')
    await a.wait(260)
    a.pose('zoom')
    await a.move(a.body, [{ translate: '0 0', opacity: 1 }, { translate: `${-side * 30 * a.k}px 0`, opacity: 0 }], 200, 'ease-in')
    a.smoke([-side * 30 * a.k, 14 * a.k])
    await a.wait(300)
    a.pose('oops')
    await a.move(a.body, [{ translate: `${-side * 30 * a.k}px 0`, opacity: 0 }, { translate: '0 0', opacity: 1, offset: 0.6 }, { translate: `${side * 6 * a.k}px 0`, rotate: `${side * 12}deg`, opacity: 1, offset: 0.8 }, { translate: '0 0', rotate: '0deg', opacity: 1 }], 440, 'ease-out')
    const cup = at && a.put([spot[0] - side * 14, spot[1]], 30, 32, COFFEE)
    if (cup) await a.move(cup, [{ translate: `${-side * 22}px -10px`, rotate: `${-side * 24}deg`, opacity: 0 }, { translate: '0 0', rotate: '0deg', opacity: 1 }], 280, 'ease-out')
    a.pose('own')
    await a.wait(600)
    if (cursor) await a.move(cursor, [{ translate: '0 0', opacity: 1 }, { translate: `${side * 26}px -14px`, opacity: 0 }], 500, 'ease-in')
    a.say('Chuột chưa uống đã đi… Dạ, để em đổi sang trà ạ?')
    await a.wait(900)
  },
  // A flow chart, step by step, for whatever comes next. Even going to bed.
  22: async (a) => {
    const night = a.know.hour >= 22 || a.know.hour < 5
    const steps = night ? ['Rửa mặt', 'Đắp chăn', 'NGỦ'] : a.know.due > 0 ? ['Mở thẻ', 'Ôn thẻ', 'XONG'] : ['Uống nước', 'Vươn vai', 'CƯỜI']
    const at = a.room(64, 66, [[84, -4], [-84, -4], [80, -30], [-80, -30]])
    a.pose('think')
    await a.wait(250)
    const chart = at && a.put([at[0], at[1] + 8], 62, 62, steps.map((s, i) => step(i * 16, s, i === 2)).join(''))
    const boxes = chart ? [...chart.querySelectorAll('g')] : []
    boxes.forEach((b) => (b.style.opacity = '0'))
    for (let i = 0; i < 3; i++) {
      a.pose('point')
      if (boxes[i]) await a.move(boxes[i], [{ opacity: 0, translate: '0 -5px' }, { opacity: 1, translate: '0 0' }], 220, 'ease-out')
      await a.wait(230)
    }
    a.say(night ? 'Kế hoạch đi ngủ gồm ba bước. Mời cả đội thực hiện.' : a.know.due > 0 ? `Hạng mục: ${a.know.due} thẻ. Trạng thái: đã vẽ sơ đồ.` : 'Sơ đồ nghỉ ngơi đã duyệt. Bước ba là bắt buộc.')
    a.pose('own')
    await a.wait(1400)
    if (boxes[2]) await a.move(boxes[2], [{ translate: '0 0', rotate: '0deg' }, { translate: '0 3px', rotate: '7deg' }], 140, 'ease-in')
    a.pose('nag')
    if (boxes[2]) await a.move(boxes[2], [{ translate: '0 3px', rotate: '7deg' }, { translate: '0 0', rotate: '0deg' }], 200, 'ease-out')
    await a.wait(300)
  },
  // Two stools, two glasses, a whisper, a clink; then it is the one who says time is up.
  23: async (a) => {
    const at = a.room(50, 60, [[-82, 18], [82, 18], [-80, -8], [80, -8]])
    a.pose('own')
    const stool = at && a.put([at[0], at[1] + 14], 46, 46, STOOL)
    if (stool) await a.move(stool, [{ translate: '0 -14px', opacity: 0 }, { translate: '0 0', opacity: 1 }], 260, 'ease-out')
    const yours = at && a.put([at[0], at[1] - 11], 36, 36, GLASS)
    if (yours) await a.move(yours, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 220)
    await a.wait(450)
    a.pose('cheer')
    if (at && yours) {
      const side = Math.sign(at[0])
      const near = px([-side * 22 * a.k, -8 * a.k])
      await a.move(yours, [{ translate: '0 0', rotate: '0deg' }, { translate: near, rotate: `${-side * 22}deg` }], 260, 'ease-in')
      const clink = a.put([at[0] - side * 34, at[1] - 30], 22, 22, STAR)
      await a.move(clink, [{ scale: '0.3', opacity: 1 }, { scale: '1.2', opacity: 0 }], 340, 'ease-out')
      await a.move(yours, [{ translate: near, rotate: `${-side * 22}deg` }, { translate: '0 0', rotate: '0deg' }], 240)
    }
    a.pose('sip')
    await a.wait(450)
    const clock = at && a.put([at[0], at[1] - 42], 32, 32, CLOCK)
    if (clock) await a.move(clock, [{ scale: '0.2', opacity: 0 }, { scale: '1', opacity: 1 }], 200)
    await a.wait(450)
    a.pose('shy')
    a.say(a.know.due > 0 ? `Năm phút rồi đấy. Vào lại nhé, còn ${a.know.due} thẻ.` : 'Năm phút rồi đấy. Thôi, mình vào lại nhé.')
    await a.wait(800)
  },
  // Sếp Tổng swings the chair round, and takes his time swinging it back.
  24: async (a) => {
    const turn = async (mood: SoulMood, ms: number) => {
      await a.move(a.body, [{ scale: '1 1' }, { scale: '0.08 1.04' }], ms, 'ease-in')
      a.pose(mood)
      await a.move(a.body, [{ scale: '0.08 1.04' }, { scale: '1.08 0.96', offset: 0.75 }, { scale: '1 1' }], ms + 60, 'ease-out')
    }
    await turn('back', 130)
    await a.wait(1100)
    await turn('own', 300)
    await a.wait(1200)
  },
  // The torch goes hunting round the seat and pins down the one that keeps getting away.
  25: async (a) => {
    const at = a.room(52, 76, [[-80, 2]])
    const found = a.know.hard
    a.pose('own')
    await a.wait(500)
    const beam = at && a.put(at, 52, 52, '<path class="r3-beam" d="M40 20 0 0v40Z"/>')
    a.pose('think')
    if (beam) {
      beam.style.transformOrigin = '100% 50%'
      await a.move(beam, [{ rotate: '-44deg', opacity: 0 }, { rotate: '-32deg', opacity: 1, offset: 0.2 }, { rotate: '40deg', opacity: 1, offset: 0.65 }, { rotate: '6deg', opacity: 1 }], 900)
    }
    const spot = found && (at ? ([at[0] - 8, at[1]] as const) : a.room(34, 34, [[68, -18], [62, 22], [0, -66]]))
    const mark = spot && a.put(spot, 34, 34, `<circle class="cast-paper" cx="20" cy="20" r="17"/><text class="r3-glyph" x="20" y="21">${found}</text>`)
    if (mark) await a.move(mark, [{ scale: '0.3', opacity: 0 }, { scale: '1.25', opacity: 1, offset: 0.7 }, { scale: '1', opacity: 1 }], 240)
    a.pose(found ? 'nag' : 'idle')
    a.say(found ? `Chữ «${found}» hay trốn vé lắm. Để ý biển số nó.` : 'Soi hết bãi rồi. Không chữ nào trốn vé.')
    await a.wait(1500)
  },
  // One leaf on the bonsai for every day together.
  26: async (a) => {
    const days = a.know.days
    const leaves = Math.min(12, Math.max(1, days))
    const at = a.room(56, 56, [[80, 14], [-80, 14], [76, -18], [-76, -18]])
    a.pose('sip')
    const pot = at && a.put(at, 58, 58, `<path class="r3-trunk" d="M20 32Q14 22 22 16t-2-12"/>${Array.from({ length: leaves }, (_, i) => {
      const [x, y, turn] = [[19, 24, 200], [20, 21, -15], [23, 15, 195], [22, 12, -35], [20, 8, 215], [20, 6, -55], [18, 28, -20], [24, 19, 10], [19, 13, 170], [21, 5, -95], [17, 19, 160], [24, 9, 5]][i]
      return `<g transform="translate(${x} ${y}) rotate(${turn})"><path class="r3-new-leaf" d="M0 0q6-7 14 0-8 7-14 0Z"/></g>`
    }).join('')}<path class="r3-pot" d="M8 31h24l-3 9H11Z"/><path class="r3-pot-rim" d="M8 31h24"/>`)
    if (pot) {
      const buds = [...pot.querySelectorAll('g path')]
      buds.forEach((b) => ((b as SVGElement).style.opacity = '0'))
      for (const bud of buds) await a.move(bud, [{ opacity: 0 }, { opacity: 1 }], Math.max(90, 700 / leaves))
    }
    a.pose('own')
    a.say(days > 12 ? `${days} ngày học, cây rậm quá, đếm không xuể.` : days > 0 ? `${days} ngày bác cháu mình, ${days} lá. Đẹp đấy.` : 'Lá đầu tiên đấy. Kệ nó, tự khắc rậm.')
    await a.wait(1600)
  },
  // The receipt for the day, unrolled line by line.
  27: async (a) => {
    const { learned, due } = a.know
    const at = a.room(56, 76, [[72, 0], [-72, 0], [68, -26], [-68, -26]])
    a.pose('think')
    await a.wait(300)
    const paper = at && a.put([at[0], at[1] + 2], 66, 66, slip([['Đã học', learned], ['Đến hạn', due]]))
    if (paper) {
      for (const [from, to] of [[110, 68], [68, 44], [44, 20], [20, -12]]) {
        await a.move(paper, [{ clipPath: `inset(-12% -5% ${from}% -5%)` }, { clipPath: `inset(-12% -5% ${to}% -5%)` }], 150, 'ease-out')
        await a.wait(90)
      }
    }
    a.pose('own')
    a.say(due > 0 ? `Đã học ${learned},00. Còn nợ ${due},00. Ký vào đây.` : `Đã học ${learned},00. Nợ 0,00. Đẹp quá, đẹp quá.`)
    await a.wait(1700)
    if (paper) await a.move(paper, [{ scale: '1', rotate: '0deg', opacity: 1 }, { scale: '0.2', rotate: '40deg', opacity: 0 }], 260, 'ease-in')
  },
  // The battery over its head runs out. Nothing left to do = home; otherwise the charger.
  28: async (a) => {
    const due = a.know.due
    const spot = a.room(34, 24, [[0, -62], [44, -46], [-44, -46]])
    let cell: HTMLElement | null = null
    const show = (bars: number) => {
      cell?.remove()
      cell = spot && a.put(spot, 38, 38, battery(bars))
    }
    for (const [bars, mood] of [[3, 'idle'], [2, 'bored'], [1, 'sleepy']] as const) {
      show(bars)
      a.pose(mood)
      await a.wait(340)
    }
    show(0)
    a.pose('own')
    await a.move(a.body, [{ scale: '1 1', rotate: '0deg' }, { scale: '1.08 0.86', rotate: '-9deg' }], 500, 'ease-in')
    await a.wait(400)
    if (due > 0) {
      const at = a.room(32, 32, LOW)
      const plug = at && a.put(at, 32, 32, PLUG)
      if (plug && at) await a.move(plug, [{ translate: '0 0', opacity: 0 }, { translate: '0 0', opacity: 1, offset: 0.3 }, { translate: px([-at[0] * 0.5 * a.k, -at[1] * 0.5 * a.k]), opacity: 1 }], 500, 'ease-in')
      show(1)
    } else show(3)
    a.pose(due > 0 ? 'oops' : 'cheer')
    await a.move(a.body, [{ scale: '1.08 0.86', rotate: '-9deg', translate: px(HOME) }, { scale: '0.94 1.1', rotate: '0deg', translate: '0 -10px', offset: 0.6 }, { scale: '1 1', rotate: '0deg', translate: px(HOME) }], 420, 'ease-out')
    a.say(due > 0 ? `Sạc được một vạch. Đủ cho ${due} thẻ nữa, chắc vậy.` : 'Hết việc thiệt hả? Vậy là tui được về!')
    await a.wait(900)
  },
}
