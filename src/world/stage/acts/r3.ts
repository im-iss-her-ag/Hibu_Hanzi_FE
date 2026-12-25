// What passes by in realm 3, Công ty. The words of the drawings are explained in ./kit.
import { G } from './kit'
import type { Plays, Actor } from './kit'
import type { Key } from '../passing'

const PLAY: Plays = {
  may: (W) => ['Máy bay giấy', 'Đơn 请假, xin nghỉ. Gió không duyệt.', [
    ['p M2 24L80 2 58 42z|w M2 24L80 2 40 30z|i M2 24L80 2 58 42 40 30l4 14 8-9', 82, 46,
      [[0, W * 0.8, 90], [0.14, -W * 0.3, 300, -20], [0.24, -W * 0.5, 520, -70], [0.34, -110, 660, -180], [0.42, 10, G - 88, -360], [0.56, 6, G - 86, -360], [0.68, W * 0.5, 300, -320], [0.78, -W * 0.1, 180, -470], [0.86, -W * 0.45, 500, -620], [0.94, 6, G - 90, -720], [1, 6, G - 90, -720]], '', 900],
    ['q k 0 0 .8', 96, 104, [[0, 0, G + 90, 0, 1, 0], [0.1, 0, G], [0.93, 0, G], [0.96, 0, G, 14], [1, 0, G, 0]], '', 879],
  ], [[0.45, 1, 'Đơn xin nghỉ phép của ai đây?'], [0.57, 1, 'Ủa, của mình. Bay đi!'], [0.95, 1, 'Lại về. Chắc sếp đứng ngược gió.']]],
  thang: () => {
    const lift: readonly Key[] = [[0, 0, 1030, 0, 1, 0], [0.1, 0, 800], [0.88, 0, 800], [1, 0, 1030, 0, 1, 0]]
    const door = (dx: number): Actor => ['s M0 0h54v166H0z|i M27 8v150', 54, 166, [[0, dx, 1030, 0, 1, 0], [0.1, dx, 800], [0.2, dx, 800], [0.28, dx * 2.6, 800, 0, 1, 0], [0.7, dx * 2.6, 800, 0, 1, 0], [0.8, dx, 800], [0.88, dx, 800], [1, dx, 1030, 0, 1, 0]], '', 702]
    const out = (i: number, x: number, t: number): Actor => [`q ${i % 2 ? 'm' : 'k'} 0 0 .55`, 66, 72,
      [[0, 0, 790, 0, 1, 0], [t, 0, 790, 0, 1, 0], [t + 0.02, 0, 760], [t + 0.1, x * 0.6, 620, x], [t + 0.2, x, G, x < 0 ? -360 : 360], [0.82, x, G, x < 0 ? -360 : 360], [1, x * 2.4, G, 0, 1, 0]], '', 879]
    return ['Thang máy quá tải', 'Đi thang bộ 楼梯 cho lành.', [
      ['m M0 2h150v198H0z|k M21 34h108v166H21z', 150, 200, lift, '', 700],
      ['p M0 0h50v22H0z|t k 25 17 17 电梯', 50, 22, lift.map(([t, x, y, r, s, o]): Key => [t, x, y - 172, r, s, o]), '', 703],
      door(-27), door(27),
      out(0, -200, 0.26), out(1, 150, 0.29), out(2, -90, 0.33), out(3, 240, 0.37), out(4, 50, 0.42),
    ], [[0.12, 1, 'Tối đa 8 người.'], [0.64, 6, 'Tính theo xúc tu thì chưa đủ một người.']]]
  },
}
export default PLAY
