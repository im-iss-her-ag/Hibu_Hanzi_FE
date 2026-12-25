// What passes by in realm 9, Trời. The words of the drawings are explained in ./kit.
import { G } from './kit'
import type { Plays, Actor } from './kit'
import type { Key } from '../passing'

const GOOSE = 'p M20 26q20-12 40 0 14-2 18-12-2 26-20 28-26 6-38-10z|a M34 26q12-30 34-26-14 8-14 28z|p @18,22,9|o M10 21L0 26l12 3z|k @16,20,2'

const PLAY: Plays = {
  ngong: (W) => {
    const E = W + 90
    const V = [[0, 0], [80, -44], [80, 44], [160, -88], [160, 88]], NHAN = [[0, -70], [-42, -8], [42, -8], [-90, 46], [90, 46]]
    const bird = (i: number): Actor => {
      const [vx, vy] = V[i], [nx, ny] = NHAN[i]
      return [i < 4 ? GOOSE : 'q k 4 6 .55|a M44 34q20-34 40-32-14 12-20 42z', i < 4 ? 80 : 86, i < 4 ? 50 : 80,
        [[0, E + vx, 280 + vy], [0.4, -80 + vx, 300 + vy], [0.58, nx, 300 + ny + (i < 4 ? 0 : 56)], [0.8, nx - 30, 300 + ny + (i < 4 ? 0 : 56)], [1, -E - 100 + vx, 270 + vy]], i < 4 ? 'm-bob' : 'm-hop', 900]
    }
    return ['Ngỗng bay chữ người', 'Chim là 鸟 niǎo. Chữ 人 thì con nào cũng xếp được.', [bird(0), bird(1), bird(2), bird(3), bird(4)],
      [[0.22, 4, 'Trái, phải, trái… ủa?'], [0.62, 0, 'Xếp chữ 人 cho dễ. Em làm dấu chấm.']]]
  },
  khi: (W) => {
    const fall = (art: string, w: number, t: number, x: number): Actor => [art, w, 34, [[0, x, 420, 0, 1, 0], [t, x, 420, 0, 1, 0], [t + 0.01, x, 430], [t + 0.16, x - 10, G, -200], [0.93, x - 10, G, -200], [1, x - 10, G, -200, 1, 0]], '', 880]
    return ['Khinh khí cầu', 'Khí cầu 气球: 气 là hơi.', [
      ['r M65 4q60 0 60 62 0 40-44 76H49Q5 106 5 66 5 4 65 4z|y M65 4q-26 30-24 70 0 40 14 68h20q14-28 14-68 2-40-24-70z|i M50 142l-9 30M80 142l9 30|q k 39 128 .43|s M38 170h54v28H38z', 130, 200,
        [[0, W + 80, 560], [0.2, 90, 500], [0.34, 70, 420], [0.5, 40, 350, -6], [0.6, 40, 340], [0.8, -30, G - 30], [0.84, -30, G - 70], [1, -W - 90, 420, -8]], 'm-bob', 900],
      fall('s M6 10q9-8 18 0 8 22-9 22T6 10z', 30, 0.26, 84), fall('p M4 30q-4-26 16-28 20 2 16 28zM40 0z|i M14 9l6-6 6 6', 40, 0.46, 20),
    ], [[0.22, 0, 'Vứt bớt cho nhẹ.'], [0.5, 0, 'Lỡ tay vứt luôn bánh bao…'], [0.66, 0, 'Bánh bao, đợi tui!']]]
  },
  mua: (W) => {
    const E = W + 90, path: readonly (readonly [number, number])[] = [[0, E], [0.24, W * 0.2], [0.34, W * 0.2], [0.44, -W * 0.28], [0.56, -W * 0.28], [0.66, W * 0.05], [0.74, W * 0.05], [1, -E]]
    // The cloud is a little late, every time.
    const after = (dx: number, y: number): Key[] => path.map(([t, x], i): Key => [i && i < path.length - 1 ? t + 0.04 : t, x + dx, y])
    return ['Đám mây đi theo', 'Mưa 雨: bốn chấm là bốn giọt.', [
      ['q k 0 0 .8', 96, 104, path.map(([t, x]): Key => [t, x, G]), 'm-hop', 879],
      ['a M20 56q-20-2-16-20 4-14 20-12 6-24 36-22t34 24q30-4 32 14t-20 16z|k @46,34,3|k @72,34,3|i M50 46q9-6 18 0', 132, 60, after(6, G - 230), 'm-bob', 900],
      ['B M10 6l-6 16M38 20l-6 16M66 6l-6 16M90 24l-6 16M22 52l-6 16M52 58l-6 16M80 62l-6 16', 100, 90, after(0, G - 132), 'm-rain thru', 901],
    ], [[0.26, 0, 'Cả trời nắng, có mỗi tui mưa.'], [0.68, 0, 'Nó thích tui. Tui thì không.']]]
  },
}
export default PLAY
