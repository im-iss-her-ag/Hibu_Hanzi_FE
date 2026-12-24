// Công ty, its darkest two: the one trick each can do (kit.ts, ../tricks.ts).
import { glyph, hold, px, type Spot, type Trick } from './kit'

const CLOCK = '<circle class="cast-paper" cx="20" cy="20" r="16"/><path class="cast-tick" d="M20 7v3M33 20h-3M20 33v-3M7 20h3M20 20h7"/><path class="cast-tick x3-hand" d="M20 20V9"/>'
const FOLDER = '<path class="x3-leather" d="M3 12v-4h13l4 4h17v27H3Z"/>'
const PAGE = '<path class="cast-paper" d="M7 0h26v34H7Z"/>'
const FLAP = '<path class="x3-leather" d="M3 22h34v17H3Z"/><text class="x3-stamp" x="20" y="33">HÔM QUA</text>'

const sheet = (n: number, hanzi: string, turn: string) =>
  `<path class="cast-paper" d="M4 0h32v40H4Z"/><text class="x3-no" x="20" y="8">bản ${n}</text><g transform="translate(20 25) ${turn} translate(-20 -21)">${glyph(hanzi, 'cast-glyph cast-on-sheet')}</g>`
/** Changes only they can see. */
const TWEAKS = ['', 'rotate(6)', 'scale(1.1)', 'translate(2 0)', 'rotate(-6)', 'scale(0.9)', 'translate(0 2)']

export const TRICKS: Record<number, Trick> = {
  // The clock runs back to yesterday, and out comes the file that was prepared then.
  29: async (a) => {
    const { faded, hard, char } = a.know
    const file = faded?.hanzi ?? hard ?? char
    const top = a.room(34, 34, [[0, -66], [46, -46], [-46, -46], [64, -4], [-64, -4]])
    const clock = top && a.put(top, 34, 34, CLOCK)
    const hand = clock?.querySelector<SVGElement>('.x3-hand')
    if (hand) {
      hand.style.transformOrigin = '20px 20px'
      await a.move(hand, [{ rotate: '0deg' }, { rotate: '-720deg' }], 700, 'ease-in-out')
    } else await a.wait(500)
    clock?.remove()
    a.pose('own')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: '-7deg', offset: 0.5 }, { rotate: '0deg' }], 300)
    const { at, front } = hold(a, 50, 62, [[74, 0], [-74, 0], [66, -40], [-66, -40]])
    const parts = [FOLDER, file ? PAGE + glyph(file, 'cast-glyph cast-on-sheet') : `${PAGE}<text class="x3-no" x="20" y="10">CHỮ SỐ</text><text class="x3-one" x="20" y="21">1</text>`, FLAP]
    const from = px([-at[0] * 0.6 * a.k, -at[1] * 0.6 * a.k])
    const [folder, page, flap] = parts.map((svg) => a.put(at, 52, 52, svg))
    await Promise.all([folder, page, flap].map((el) => a.move(el, [{ translate: from, scale: '0.2', opacity: 0 }, { translate: '0 0', scale: '1', opacity: 1 }], 300, 'ease-out')))
    await a.move(page, [{ translate: '0 0' }, { translate: `0 ${(front ? -11 : -19) * a.k}px` }], 320, 'cubic-bezier(.3,1.5,.6,1)')
    a.say(
      faded ? `Chữ “${file}” lâu chưa gặp. Em rút hồ sơ từ hôm qua ạ.`
      : hard ? `Chữ “${file}” hay trốn họp. Em kẹp sẵn từ hôm qua ạ.`
      : file ? `Hồ sơ chữ “${file}”, em đóng dấu xong từ hôm qua ạ.`
      : 'Hồ sơ chữ đầu tiên em mở sẵn rồi. Chỉ chờ quý ngài ạ.',
    )
    await a.wait(1400)
  },
  // Seven rounds of changes to one character, a heap of rejects, and back to the very first.
  30: async (a) => {
    const hanzi = a.know.char ?? '一'
    const { at } = hold(a, 56, 62, [[74, 0], [-74, 0], [66, -40], [-66, -40], [0, -84]])
    const side = at[0] < 0 ? -1 : 1
    a.pose('think')
    const first = a.put(at, 54, 54, sheet(1, hanzi, ''))
    await a.move(first, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 220, 'ease-out')
    await a.wait(220)
    a.pose('own')
    const rejects: HTMLElement[] = []
    for (let n = 2; n <= 7; n++) {
      const lean = ((n * 7) % 11) - 5
      const next = a.put([at[0] + lean * 0.8, at[1]] as Spot, 54, 54, sheet(n, hanzi, TWEAKS[n - 1]))
      rejects.push(next)
      void a.move(a.body, [{ rotate: '0deg' }, { rotate: `${n % 2 ? 6 : -6}deg` }, { rotate: '0deg' }], 170).catch(() => {})
      await a.move(next, [{ translate: `0 ${-20 * a.k}px`, rotate: '0deg', opacity: 0 }, { translate: '0 0', rotate: `${lean * 2}deg`, opacity: 1 }], 190, 'ease-in')
    }
    await a.wait(260)
    a.pose('shy')
    a.say(a.know.char ? 'Bản bảy đẹp lắm, nhưng mà… thôi, lấy bản 1.' : 'Một nét mà bảy bản. Nhưng mà… lấy bản 1 nhé.')
    rejects.forEach((el, i) => void a.move(el, [{ translate: '0 0', opacity: 1 }, { translate: `${side * ((i % 3) - 1) * 26}px ${30 + i * 2}px`, rotate: `${(i % 2 ? 1 : -1) * 70}deg`, opacity: 0 }], 360, 'ease-in').catch(() => {}))
    await a.wait(240)
    await a.move(first, [{ translate: '0 0', scale: '1' }, { translate: `0 ${-10 * a.k}px`, scale: '1.22', offset: 0.6 }, { translate: '0 0', scale: '1.08' }], 420, 'ease-out')
    await a.wait(1100)
  },
}
