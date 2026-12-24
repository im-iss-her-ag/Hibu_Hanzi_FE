import { glyph, type Spot, type Trick } from './kit'

const DROP = '<path class="x7-drop" d="M20 3c8 12 13 17 13 24a13 13 0 0 1-26 0c0-7 5-12 13-24Z"/>'
const STORM = '<path class="x7-storm" d="M9 30C-1 30 0 17 9 17 9 6 23 3 27 11c7-5 15 0 12 8 6 2 5 11-3 11Z"/>'
const SPRAY = '<path class="x7-spray" d="M20 20 4 8M20 20 1 22M20 20 6 34M20 20 36 8M20 20 39 22M20 20 34 34"/>'
const PRINT = '<circle class="x7-print" cx="20" cy="20" r="13"/><circle class="x7-print-dot" cx="20" cy="20" r="4"/>'
const BACK = [[47, 38], [71, 44], [57, 55], [38, 62], [81, 63], [49, 73], [69, 76], [60, 30], [35, 80], [85, 80], [47, 91], [73, 92], [60, 87], [68, 62], [43, 50], [60, 43]]

export const TRICKS: Record<number, Trick> = {
  69: async (a) => {
    const { faded, due, days } = a.know
    a.pose('own')
    const up = (s: number) => ({ scale: `${1 - s * 0.02} ${1 + s * 0.05}`, rotate: `${-s * 3}deg`, translate: `0 ${-s * 3}px` })
    for (let i = 0; i < 3; i++) {
      await a.move(a.body, [up(i), up(i + 1)], 160, 'ease-out')
      await a.wait(200)
    }
    if (Math.random() >= 0.34) {
      a.pose('charge')
      await a.move(a.body, [up(3), { scale: '1.12 0.86', rotate: '0deg', translate: '0 4px' }], 180, 'ease-in')
      await a.wait(600)
      a.pose('proud')
      a.say(due ? `Hắt… thôi. Còn ${due} thẻ, bổn long nín giùm.` : days ? `Hắt… thôi. Nín ${days} ngày cùng tiểu ngư rồi.` : 'Hắt… hắt… thôi, không có gì.')
      await a.move(a.body, [{ scale: '1.12 0.86' }, { scale: '1 1' }], 300)
      await a.wait(900)
      return
    }
    a.pose('splat')
    for (const x of [-44, 44]) {
      if (a.room(34, 34, [[x, 2]])) void a.move(a.put([x, 2], 34, 34, SPRAY), [{ scale: '0.3', opacity: 1 }, { scale: '1.4', opacity: 0 }], 360, 'ease-out').catch(() => {})
    }
    await a.move(a.body, [up(3), { scale: '1.16 0.86', rotate: '14deg', translate: '0 9px', offset: 0.25 }, { scale: '0.94 1.06', rotate: '-6deg', translate: '0 -5px', offset: 0.6 }, { scale: '1 1', rotate: '0deg', translate: '0 0' }], 480)
    const at = a.room(56, 80, [[62, -2], [-62, -2], [58, 22], [-58, 22]]) ?? [0, -6]
    const cloud = a.put([at[0], at[1] - 30], 50, 50, STORM)
    void a.move(cloud, [{ scale: '0.2' }, { scale: '1.15', offset: 0.6 }, { scale: '1' }], 260).catch(() => {})
    a.pose('oops')
    for (const [i, x] of [-14, 10, -3, 17, -18, 4, -10, 13].entries()) {
      void a.move(a.put([at[0] + x, at[1] - 14], 12, 12, DROP), [{ translate: '0 0', opacity: 1 }, { translate: `0 ${34 * a.k}px`, opacity: 1, offset: 0.85 }, { translate: `0 ${40 * a.k}px`, opacity: 0 }], 560, 'ease-in').catch(() => {})
      await a.wait(i ? 100 : 160)
    }
    void a.move(cloud, [{ scale: '1', opacity: 1 }, { scale: '0.3', opacity: 0 }], 700, 'ease-in').catch(() => {})
    if (faded) void a.move(a.put([at[0], at[1] + 16], 30, 30, DROP + glyph(faded.hanzi, 'cast-glyph x7-in-drop')), [{ translate: '0 -30px', scale: '0.4' }, { translate: '0 0', scale: '1.3', offset: 0.8 }, { translate: '0 0', scale: '1.2' }], 440, 'ease-in').catch(() => {})
    a.say(faded ? `Hắt xìii! Văng ra chữ ${faded.hanzi}, ${faded.days} ngày chưa gặp.` : 'Hắt xìii! …Ba tỉnh thu quần áo giùm bổn long.')
    await a.wait(900)
  },
  70: async (a) => {
    const n = Math.max(1, a.know.met)
    const turn = async (mood: 'back' | 'happy') => {
      await a.move(a.body, [{ scale: '1 1' }, { scale: '0.15 1' }], 240, 'ease-in')
      a.pose(mood)
      await a.move(a.body, [{ scale: '0.15 1' }, { scale: '1 1' }], 240, 'ease-out')
    }
    await turn('back')
    const marks: HTMLElement[] = []
    for (const [x, y] of BACK.slice(0, n)) {
      const at: Spot = [(x - 60) * 0.74, (y - 65) * 0.74]
      const mark = a.put(at, 12, 12, PRINT)
      marks.push(mark)
      void a.move(mark, [{ scale: '2.4', opacity: 0 }, { scale: '1', opacity: 1 }], 220, 'ease-in').catch(() => {})
      await a.wait(Math.max(40, 220 / Math.sqrt(marks.length)))
    }
    a.say(n > BACK.length ? `${n} con mực đã bước lên. Lưng đảo hết chỗ. Phiền ghê.` : n > 1 ? `${n} con mực đã bước lên. Đảo giữ đủ ${n} dấu.` : 'Mới một dấu, là của đảo. Chỗ còn rộng lắm.')
    await a.wait(800)
    marks.forEach((m) => m.remove())
    await turn('happy')
    a.pose('own')
    await a.wait(500)
  },
}
