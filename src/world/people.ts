// Who is out in a realm right now, and where: the ten of the cast always, and a shift of the neighbours that changes
// every three hours, so that coming back means meeting others.
import type { Person } from '../mascot/cast/people'
import type { RigLook, SoulMood } from '../mascot/soul/rig'
import type { Folk, Han, Village } from './folk'
import { dayNumber, dice, SHIFT } from './sky'
import type { Scene, Spot } from './types'

/** Somebody who lives here, neighbour or cast, as the stage and the card need them. */
export interface Dweller extends Han {
  id: number
  name: string
  /** What it is up to, reading on after the name; the cast has a word of its own instead. */
  does: string
  mood: SoulMood
  look: RigLook
  size: number
  /** What it says when tapped, one after the other. */
  lines: readonly string[]
  /** What it says to nobody. */
  idle: readonly string[]
  thrown: readonly string[]
  /** One of the hundred: has a page in the book, a trick, and can take the seat. */
  cast: boolean
}
export interface Placed {
  who: Dweller
  x: number
  /** How far in front of the back edge of the ground, in units. */
  depth: number
  spot?: Spot
}

const FALLEN = ['Ui da. Trời hôm nay hơi thấp.', 'Đang đứng yên mà cũng ngã được.', 'Thả nhẹ thôi, tui là hàng dễ bẹp.', 'Bay cũng vui, đáp thì chưa quen.', 'Khoan, mặt đất ở bên nào?', 'Mình nhìn thấy sao. Ban ngày mà.']

export const fromFolk = (f: Folk): Dweller => ({ ...f, lines: [f.hi, f.chu, f.idle], idle: [f.idle], thrown: FALLEN, cast: false })
/** Lines with a number of the learner's in them belong to the lessons. */
const plain = (lines: readonly string[]) => lines.filter((l) => !l.includes('{'))
export function fromCast({ persona, look, voice }: Person, han: Han): Dweller {
  return {
    ...han,
    id: persona.id,
    name: persona.name,
    does: voice.about,
    mood: 'idle',
    look,
    size: 1.04,
    lines: [persona.catchphrase, ...plain(voice.hello), ...plain(voice.idle)],
    idle: plain(voice.idle),
    thrown: plain(voice.thrown),
    cast: true,
  }
}

/** y of the back edge of the ground at x. */
export function floorAt(floor: Scene['floor'], x: number): number {
  for (let i = 1; i < floor.length; i++) {
    const [x1, y1] = floor[i]
    if (x > x1 && i < floor.length - 1) continue
    const [x0, y0] = floor[i - 1]
    return y0 + ((y1 - y0) * Math.max(0, Math.min(1, (x - x0) / (x1 - x0 || 1))))
  }
  return floor[0]?.[1] ?? 700
}
/** The front edge of the ground. */
export const BRINK = 850

/** Neighbours out at a time, besides the ten of the cast. */
export const OUT = 24

/** Pairs with something to say to each other stand together; everybody else is spread along the land. `wanted` comes out whatever the hour. */
export function crew(realm: number, village: Village, scene: Scene, cast: readonly Dweller[], d: Date, wanted?: number): Placed[] {
  const roll = dice(dayNumber(d) * 97 + Math.floor(d.getHours() / SHIFT) * 13 + realm * 7919)
  const shuffled = <T,>(list: readonly T[]): T[] => list.map((v) => [roll(), v] as const).sort((a, b) => a[0] - b[0]).map(([, v]) => v)
  const all = new Map<string, Dweller>([...village.folk.map(fromFolk), ...cast].map((w) => [w.hanzi, w]))
  const out: Dweller[][] = []
  const taken = new Set<string>()
  const take = (group: readonly string[]) => {
    if (group.some((h) => taken.has(h) || !all.has(h))) return
    group.forEach((h) => taken.add(h))
    out.push(group.map((h) => all.get(h)!))
  }
  const guest = village.folk.find((f) => f.id === wanted)
  if (guest) take([guest.hanzi])
  for (const [a, b] of shuffled(village.chats).slice(0, 7)) take([a, b])
  for (const c of cast) take([c.hanzi])
  for (const f of shuffled(village.folk)) if (taken.size < OUT + cast.length) take([f.hanzi])

  const placed: Placed[] = []
  const spots = shuffled(scene.spots)
  const groups = shuffled(out)
  // Who is alone may have a place of its own: a roof, a boat, a swing.
  for (const spot of spots) {
    const i = groups.findIndex((g) => g.length === 1)
    if (i < 0) break
    placed.push({ who: groups.splice(i, 1)[0][0], x: spot.x, depth: 0, spot })
  }
  const step = 2880 / Math.max(1, groups.length)
  groups.forEach((g, i) => {
    const at = 60 + step * (i + 0.2 + roll() * 0.6)
    const room = BRINK - floorAt(scene.floor, at)
    g.forEach((who, k) => placed.push({
      who,
      x: Math.max(50, Math.min(2950, at + (k - (g.length - 1) / 2) * 112)),
      // Golden steps: neighbours in the row are never at the same depth, so they stand beside each other, not in each other.
      depth: room * Math.min(1, 0.06 + ((i * 0.618) % 1) * 0.82 + k * 0.08),
    }))
  })
  return placed
}
