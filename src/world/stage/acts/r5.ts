// What passes by in realm 5, Hai Cửa. The words of the drawings are explained in ./kit.
import { G } from './kit'
import type { Plays, Actor } from './kit'
import type { Key } from '../passing'

const DOOR = (ch: string) => `r M2 0h96v160H2z|k M12 12h76v148H12z|y @26,88,5|t p 50 46 30 ${ch}`

const PLAY: Plays = {
  chuong: () => {
    const beat = (x: number, y: number, when: number[], r: number, s: number): Key[] => [[0, x, y, 0, 1, 0], [0.04, x, y], ...when.flatMap((t): Key[] => [[t, x, y], [t + 0.03, x, y, r, s], [t + 0.06, x, y, -r], [t + 0.09, x, y]]), [0.94, x, y], [1, x, y, 0, 1, 0]]
    return ['Chuông trống đối đáp', 'Chuông 钟, trống 鼓. Cãi nhau từ sáng.', [
      ['i M50 0v18|y M50 16q30 0 32 52l12 30H6l12-30q2-52 32-52z|s M6 96h88v11H6z|y @50,115,9|t k 50 80 34 钟', 100, 126, beat(-140, G - 20, [0.08, 0.34], 16, 1), '', 876],
      ['s M26 98l-12 22h10l12-20zM94 98l12 22H96l-12-20z|r @60,58,52|p @60,58,39|t r 60 72 38 鼓', 120, 120, beat(140, G - 10, [0.2, 0.46], 4, 1.18), '', 876],
      ['q k 0 22 .75|t p 82 28 24 z', 100, 120, [[0, 0, G, 0, 1, 0], [0.04, 0, G, 10], [0.6, 0, G, 10], [0.66, 0, G, -8], [0.94, 0, G, 10], [1, 0, G, 10, 1, 0]], '', 878],
    ], [[0.09, 0, 'Đang!'], [0.21, 1, 'Thùng!'], [0.35, 0, 'Đang đang!'], [0.47, 1, 'Thùng thùng thùng!'], [0.64, 2, 'Khò…'], [0.8, 0, 'Thôi, chịu thua.']]]
  },
  cua: () => {
    const door = (x: number, ch: string): Actor => [DOOR(ch), 100, 160, [[0, x, G + 190, 0, 1, 0], [0.08, x, G - 30], [0.92, x, G - 30], [1, x, G + 190, 0, 1, 0]], '', 710]
    return ['Vào cửa này, ra cửa kia', 'Cửa vào 入口, cửa ra 出口.', [
      ['q k 0 0 .8', 96, 104, [[0, -30, G, 0, 1, 0], [0.08, -30, G], [0.2, -150, G - 24], [0.23, -150, G - 24, 0, 0.6, 0], [0.28, 150, G - 24, 0, 0.6, 0], [0.32, 150, G - 24], [0.42, 20, G], [0.5, 20, G], [0.6, 150, G - 24], [0.63, 150, G - 24, 0, 0.6, 0], [0.68, -150, G - 24, 0, 0.6, 0], [0.72, -150, G - 24], [0.82, -30, G], [0.94, -30, G], [1, -30, G, 0, 1, 0]], 'm-hop', 878],
      door(-150, '入'), door(150, '出'),
    ], [[0.42, 0, 'Ủa, mình ở đâu ra vậy?'], [0.83, 0, 'Đi cả ngày, về đúng chỗ cũ. Y như đi làm.']]]
  },
}
export default PLAY
