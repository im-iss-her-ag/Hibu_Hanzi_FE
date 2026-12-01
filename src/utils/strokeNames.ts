// Canonical stroke types come from FE/public/data/stroke-types.json (built by data-tools/build-stroke-types.mts
// from cnchar-order, MIT): char -> one letter per stroke, same order and count as the hanzi-writer strokes.
// No geometric guessing: when the data is missing or the stroke count differs, no name is shown.

export interface StrokeNameInfo {
  nameZh: string
  nameVi: string
}

// Letter -> Chinese + Vietnamese name. Lowercase letters are cnchar's; uppercase ones split cnchar letters that
// cover two types (e 横撇|E 横钩, w 横折折折钩|W 横撇弯钩, y 斜钩|Y 卧钩, V 横折弯), d is folded into k at build time.
export const STROKE_TYPES: Record<string, StrokeNameInfo> = {
  k: { nameZh: '点', nameVi: 'Chấm' },
  d: { nameZh: '点', nameVi: 'Chấm' },
  j: { nameZh: '横', nameVi: 'Ngang' },
  f: { nameZh: '竖', nameVi: 'Sổ' },
  s: { nameZh: '撇', nameVi: 'Phẩy' },
  l: { nameZh: '捺', nameVi: 'Mác' },
  i: { nameZh: '提', nameVi: 'Hất' },
  c: { nameZh: '横折', nameVi: 'Ngang gập' },
  E: { nameZh: '横钩', nameVi: 'Ngang móc' },
  g: { nameZh: '竖钩', nameVi: 'Sổ móc' },
  e: { nameZh: '横撇', nameVi: 'Ngang phẩy' },
  m: { nameZh: '撇点', nameVi: 'Phẩy chấm' },
  h: { nameZh: '竖提', nameVi: 'Sổ hất' },
  r: { nameZh: '横折钩', nameVi: 'Ngang gập móc' },
  p: { nameZh: '横折提', nameVi: 'Ngang gập hất' },
  t: { nameZh: '弯钩', nameVi: 'Cong móc' },
  y: { nameZh: '斜钩', nameVi: 'Xiên móc' },
  Y: { nameZh: '卧钩', nameVi: 'Nằm móc' },
  u: { nameZh: '竖弯钩', nameVi: 'Sổ cong móc' },
  a: { nameZh: '横折折撇', nameVi: 'Ngang gập gập phẩy' },
  b: { nameZh: '竖弯', nameVi: 'Sổ cong' },
  n: { nameZh: '撇折', nameVi: 'Phẩy gập' },
  o: { nameZh: '横斜钩', nameVi: 'Ngang xiên móc' },
  x: { nameZh: '竖折撇', nameVi: 'Sổ gập phẩy' },
  z: { nameZh: '竖折折钩', nameVi: 'Sổ gập gập móc' },
  w: { nameZh: '横折折折钩', nameVi: 'Ngang gập gập gập móc' },
  W: { nameZh: '横撇弯钩', nameVi: 'Ngang phẩy cong móc' },
  v: { nameZh: '横折折', nameVi: 'Ngang gập gập' },
  V: { nameZh: '横折弯', nameVi: 'Ngang gập cong' },
  q: { nameZh: '横折折折', nameVi: 'Ngang gập gập gập' },
}

type StrokeTypeMap = Record<string, string>
let cache: StrokeTypeMap | null = null
let pending: Promise<StrokeTypeMap | null> | null = null

/** Fetches /data/stroke-types.json once (same origin); resolves null if it cannot be loaded. */
export function loadStrokeTypes(): Promise<StrokeTypeMap | null> {
  if (cache) return Promise.resolve(cache)
  pending ??= fetch(`${import.meta.env.BASE_URL}data/stroke-types.json`)
    .then((r) => (r.ok ? (r.json() as Promise<StrokeTypeMap>) : null))
    .then((m) => (cache = m))
    .catch(() => null)
    .finally(() => { if (!cache) pending = null })
  return pending
}

/** Name of stroke `index` of `hanzi`, or null when the data does not cover it or its stroke count differs from `total`. */
export function getStrokeName(types: StrokeTypeMap | null, hanzi: string, index: number, total: number): StrokeNameInfo | null {
  const code = types?.[hanzi]
  if (!code || code.length !== total) return null
  // e/E (横撇|横钩) and w/W are split by a geometric heuristic at build time that misfires (子, 令 → 横钩).
  // A wrong name is worse than none, so these strokes show only "Nét n/N".
  if ('eEwWx'.includes(code[index])) return null
  return STROKE_TYPES[code[index]] ?? null
}
