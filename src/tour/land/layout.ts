/*
 * Where everything of "Mái nhà đầu tiên" stands, drawn by hand on two reference boards: a tall one
 * (phones, portrait tablets) and a wide one. All 30 things and 6 stops are placed from the start, so that
 * nothing overlaps when the land is full. A spot is [x, y of the feet, height] on the board; the board is
 * stretched to the free part of the screen, sizes scale by the tighter side only (never crowding).
 */
export type Spot = readonly [x: number, y: number, h: number]
export type Point = readonly [x: number, y: number]

export interface Board {
  w: number
  h: number
  /** Where the far hills meet the meadow. */
  horizon: number
  spots: Record<string, Spot>
  /** The six stops of the road, first lesson first. */
  stops: Point[]
  /** Road: off screen, through the stops, to the door of the house. */
  road: Point[]
  squid: number
}

export const TALL: Board = {
  w: 360,
  h: 420,
  horizon: 126,
  spots: {
    // Sky and far away.
    天: [128, 58, 52], 月: [226, 46, 40], 山: [66, 132, 82], 车: [300, 130, 32], 国: [250, 140, 40],
    // The house and the family.
    子: [34, 200, 42], 爸: [92, 208, 58], 家: [176, 204, 108], 妈: [260, 208, 56], 儿: [322, 200, 42],
    女: [29, 254, 46], 我: [79, 252, 44], 他: [129, 254, 38], 好: [214, 254, 50], 中: [317, 254, 36],
    // The garden.
    花: [37, 308, 48], 看: [99, 306, 46], 爱: [222, 308, 54], 见: [284, 308, 40], 一: [342, 310, 58],
    人: [23, 362, 48], 水: [128, 358, 34], 果: [196, 360, 46], 火: [258, 360, 50], 你: [318, 358, 40],
    // By the gate.
    大: [31, 418, 56], 口: [95, 416, 52], 明: [146, 415, 46], 茶: [233, 413, 40], 喝: [273, 416, 48],
  },
  stops: [[324, 400], [188, 402], [66, 353], [152, 307], [262, 256], [176, 220]],
  road: [[386, 448], [324, 400], [188, 402], [66, 353], [152, 307], [262, 256], [176, 220], [176, 206]],
  squid: 54,
}

export const WIDE: Board = {
  w: 1200,
  h: 640,
  horizon: 250,
  spots: {
    天: [334, 150, 112], 月: [818, 112, 74], 山: [150, 276, 166], 车: [936, 270, 58], 国: [330, 290, 82],
    子: [356, 362, 82], 爸: [458, 376, 108], 家: [600, 368, 214], 妈: [746, 376, 106], 儿: [852, 362, 82],
    女: [232, 392, 94], 我: [112, 398, 90], 他: [1000, 384, 72], 中: [1122, 394, 70],
    花: [86, 490, 102], 看: [216, 488, 92], 爱: [352, 482, 114], 见: [884, 478, 86], 好: [990, 484, 108], 一: [1138, 496, 112],
    果: [150, 542, 80], 水: [302, 546, 64], 你: [928, 548, 80], 火: [1056, 552, 92],
    大: [58, 636, 112], 口: [178, 634, 90], 人: [296, 634, 86], 明: [868, 630, 102], 茶: [1034, 620, 80], 喝: [1124, 620, 100],
  },
  stops: [[414, 522], [536, 506], [662, 522], [758, 500], [684, 446], [600, 396]],
  road: [[300, 690], [414, 522], [536, 506], [662, 522], [758, 500], [684, 446], [600, 396], [600, 372]],
  squid: 108,
}

export interface Field {
  x: number
  y: number
  w: number
  h: number
}

export interface Placed {
  board: Board
  wide: boolean
  /** Screen px of a board point. */
  at: (p: Point) => [number, number]
  /** Screen px per board px, for sizes. */
  size: number
}

export function place(screenW: number, screenH: number, field: Field): Placed {
  const wide = screenW / screenH > 1.05
  const board = wide ? WIDE : TALL
  const sx = field.w / board.w
  const sy = field.h / board.h
  return {
    board,
    wide,
    at: ([x, y]) => [field.x + x * sx, field.y + y * sy],
    // A little air at the sides on tall screens.
    size: Math.min(sx * (wide ? 1.1 : 0.98), sy * (wide ? 1.1 : 1.05)),
  }
}
