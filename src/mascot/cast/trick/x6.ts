// Xưởng Truyện, its darkest two: 59 and 60.
import { glyph, hold, px, type Spot, type Trick } from './kit'

const HOLDER = '<rect class="cast-paper" x="1" y="1" width="38" height="38" rx="5"/>'
/** A character as a crime scene: where its two parts lie [cx, cy, rx, ry], and what was concluded, then what is so. */
const CASES: Readonly<Record<string, readonly [a: readonly number[], b: readonly number[], say: string]>> = {
  休: [[11, 21, 6, 15], [26, 21, 10, 15], '休: tưởng trộm gỗ. Sai: người tựa cây, đang nghỉ.'],
  明: [[12, 20, 7, 11], [27, 21, 9, 15], '明: tưởng nhật đánh nguyệt. Sai: cùng soi, là sáng.'],
  好: [[12, 21, 8, 15], [28, 21, 9, 15], '好: tưởng đứa bé đi lạc. Sai: bên mẹ rồi, là tốt.'],
  林: [[12, 21, 8, 15], [28, 21, 8, 15], '林: tưởng hai cây thông đồng. Sai: nhiều cây là rừng.'],
}
/** A ring of chalk and its evidence marker. */
const ring = ([cx, cy, rx, ry]: readonly number[], n: number) =>
  `<g class="mark" style="transform-origin:${cx}px ${cy}px"><ellipse class="x6-chalk" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/><circle class="x6-tag" cx="${n === 1 ? cx - rx + 1 : cx + rx - 1}" cy="${cy + ry - 1}" r="4.5"/><text class="x6-tag-no" x="${n === 1 ? cx - rx + 1 : cx + rx - 1}" y="${cy + ry - 0.7}">${n}</text></g>`
const LOUPE = '<path class="x6-handle" d="m26 26 10 10"/><circle class="x6-lens" cx="17" cy="17" r="12"/><circle class="x6-rim" cx="17" cy="17" r="12"/>'
const NO = '<path class="rig-red-line" d="M10 10l20 20M30 10 10 30" style="stroke-width:5"/>'

/** The pixel mouth, come loose. */
const MOUTH = '<path class="x6-glass" d="M3 11h34v20H3Z"/><path class="x6-lit" d="M9 16h5v5H9zM14 21h12v5H14zM26 16h5v5h-5z"/>'
const SCREEN = '<rect class="x6-glass" x="2" y="8" width="36" height="24" rx="6"/><path class="x6-lit" d="M9 15h6v6H9zM25 15h6v6h-6zM15 25h10v3H15z"/>'
const WINDOW = '<rect class="cast-paper" x="1" y="7" width="38" height="26" rx="4"/><text class="x6-pct" x="20" y="18">Cười: 0%</text><path class="x6-slot" d="M6 22h28v6H6Z"/><path class="x6-fill" d="M6 22h28v6H6Z"/>'
const HA = (t: string) => `<text class="x6-ha" x="20" y="21">${t}</text>`
const WINDOW_AT: readonly Spot[] = [[-80, -2], [80, -2], [-66, -50], [66, -50], [0, -88]]

export const TRICKS: Record<number, Trick> = {
  // Each part ringed like a find at the scene, the wrong conclusion crossed out, then the right one.
  59: async (a) => {
    const c = a.know.chars.find((h) => h in CASES) ?? Object.keys(CASES)[Math.floor(Math.random() * 4)]
    const [first, second, say] = CASES[c]
    const { at, front } = hold(a, 76, 76, [[-84, -4], [84, -4], [-66, -52], [66, -52], [0, -86]])
    const size = front ? 68 : 78
    const scene = a.put(at, size, size, HOLDER + glyph(c, 'cast-glyph x6-case') + ring(first, 1) + ring(second, 2))
    const marks = [...scene.querySelectorAll('.mark')]
    await Promise.all(marks.map((m) => a.move(m, [{ opacity: 0 }, { opacity: 0 }], 1)))
    await a.move(scene, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 220)
    a.pose('think')
    const unit = size / 40
    const over = ([x, y]: readonly number[]): Spot => [(x - 20) * unit * a.k, (y - 20) * unit * a.k]
    const loupe = a.put(at, 46, 46, LOUPE)
    for (const [i, part] of [first, second].entries()) {
      await a.move(loupe, [{ translate: px(over(i ? first : [34, 40])) }, { translate: px(over(part)) }], 300)
      await a.move(marks[i], [{ opacity: 0, scale: '1.6' }, { opacity: 1, scale: '1' }], 220, 'ease-in')
    }
    loupe.remove()
    const no = a.put(at, size, size, NO)
    await a.move(no, [{ scale: '2', opacity: 0 }, { scale: '1', opacity: 0.85 }], 160, 'ease-in')
    a.pose('oops')
    await a.wait(360)
    void a.move(no, [{ opacity: 0.85, translate: '0 0' }, { opacity: 0, translate: '0 16px' }], 240).catch(() => {})
    a.pose('own')
    a.say(say)
    await a.wait(1500)
  },
  // The figure is the days you two have had. Short of the full hundred the laugh goes wrong, a new way each day.
  60: async (a) => {
    const { days } = a.know
    const pct = Math.min(100, Math.round((days / 30) * 100))
    const { at, front } = hold(a, 70, 52, WINDOW_AT)
    const size = front ? 60 : 72
    const win = a.put(at, size, size, WINDOW)
    const text = win.querySelector('.x6-pct')!
    const fill = win.querySelector('.x6-fill')!
    await a.move(fill, [{ scale: '0 1' }, { scale: '0 1' }], 1)
    await a.move(win, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 200)
    void a.move(fill, [{ scale: '0 1' }, { scale: `${pct / 100} 1` }], 640, 'ease-out').catch(() => {})
    for (let i = 1; i <= 6; i++) {
      text.textContent = `Cười: ${Math.round((pct * i) / 6)}%`
      await a.wait(105)
    }
    await a.wait(200)
    if (front) void a.move(win, [{ opacity: 1 }, { opacity: 0 }], 200).catch(() => {})
    if (pct >= 100) {
      // The screen comes off, and there is a face under it that means it.
      a.seat.dataset.bare = ''
      const screen = a.put([0, 6], 76, 76, SCREEN)
      a.pose('cheer')
      void a.move(screen, [{ translate: '0 0', rotate: '0deg', opacity: 1 }, { translate: px([-30 * a.k, -70 * a.k]), rotate: '-50deg', opacity: 1, offset: 0.6 }, { translate: px([-50 * a.k, -40 * a.k]), rotate: '-110deg', opacity: 0 }], 700, 'ease-out').catch(() => {})
      a.say('Cười: 100%. Ha ha ha. Không phải giả lập.')
      const spots: readonly Spot[] = [[-52, -34], [52, -40], [-40, -62]]
      for (const [i, spot] of spots.entries()) {
        const ha = a.put(a.room(30, 26, [spot]) ?? [spot[0] * 0.6, spot[1]], 40, 40, HA('ha'))
        void a.move(ha, [{ opacity: 0, translate: '0 10px', scale: '0.6' }, { opacity: 1, translate: '0 -2px', scale: '1.1', offset: 0.35 }, { opacity: 0, translate: `0 ${-16 - i * 3}px`, scale: '1' }], 900).catch(() => {})
        await a.move(a.body, [{ translate: '0 0', scale: '1 1' }, { translate: '0 -12px', scale: '0.94 1.08' }, { translate: '0 0', scale: '1.08 0.92' }, { translate: '0 0', scale: '1 1' }], 380)
      }
      await a.wait(500)
      return
    }
    const way = days % 3
    if (way === 0) {
      // The mouth was not screwed on.
      a.pose('happy')
      await a.wait(260)
      a.seat.dataset.bare = ''
      a.pose('oops')
      const mouth = a.put([0, 18], 40, 40, MOUTH)
      await a.move(mouth, [{ translate: '0 0', rotate: '0deg' }, { translate: px([8 * a.k, 34 * a.k]), rotate: '70deg', offset: 0.5 }, { translate: px([14 * a.k, 22 * a.k]), rotate: '130deg', offset: 0.7 }, { translate: px([18 * a.k, 34 * a.k]), rotate: '180deg' }], 800, 'ease-in')
      a.say(`Cười: ${pct}%. Miệng chưa bắt vít đủ chặt.`)
    } else if (way === 1) {
      // Right idea, wrong way up.
      a.pose('happy')
      await a.move(a.body, [{ rotate: '0deg', transformOrigin: '50% 55%' }, { rotate: '180deg', transformOrigin: '50% 55%' }], 420)
      a.say(`Cười: ${pct}%. Nhầm chiều. Đang xoay lại.`)
      await a.wait(800)
      a.pose('dizzy')
      await a.move(a.body, [{ rotate: '180deg', transformOrigin: '50% 55%' }, { rotate: '360deg', transformOrigin: '50% 55%' }], 420)
    } else {
      // It boils over.
      a.pose('charge')
      await a.move(a.body, [{ translate: '0 0' }, { translate: '-3px 0' }, { translate: '3px 0' }, { translate: '-4px 0' }, { translate: '4px 0' }, { translate: '0 0' }], 520)
      a.smoke([0, -30])
      a.pose('dizzy')
      a.say(`Cười: ${pct}%. Quạt tản nhiệt cười trước mất rồi.`)
    }
    await a.wait(1100)
  },
}
