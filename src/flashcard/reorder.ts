// Where a dragged tile lands among the tiles already in the answer row. Pure.

export interface Box { left: number; top: number; width: number; height: number }

/**
 * `others`: layout boxes of the other tiles in reading order. `hole`: where the dragged tile sits among them now
 * (0..others.length), or -1 when it is not in the row yet. Returns the new index.
 *
 * Over another tile, the hole moves past it only once the pointer crosses that tile's middle in the direction of
 * travel, so two tiles of different widths never swap back and forth under a resting finger.
 */
export function dropIndex(others: Box[], hole: number, x: number, y: number): number {
  const n = others.length
  if (n === 0) return 0
  const inLine = (b: Box) => y >= b.top && y < b.top + b.height
  if (hole < 0) {
    const i = others.findIndex((b) => y < b.top || (inLine(b) && x < b.left + b.width / 2))
    return i < 0 ? n : i
  }
  const over = others.findIndex((b) => inLine(b) && x >= b.left && x < b.left + b.width)
  if (over >= 0) {
    const middle = others[over].left + others[over].width / 2
    if (over >= hole) return x > middle ? over + 1 : hole
    return x < middle ? over : hole
  }
  // Empty space: after the last tile, before the first, otherwise stay.
  const last = others[n - 1]
  if (y >= last.top + last.height || (inLine(last) && x >= last.left + last.width)) return n
  const first = others[0]
  if (y < first.top || (inLine(first) && x < first.left)) return 0
  return hole
}
