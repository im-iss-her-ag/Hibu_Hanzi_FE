// Fetches a realm: its landscape, its neighbours, and the ten of the cast who live there.
import { person } from '../mascot/cast/people'
import { village, type Village } from './folk'
import { fromCast, type Dweller } from './people'
import type { Scene } from './types'

export interface Land { realm: number; scene: Scene; village: Village; cast: readonly Dweller[] }

const scenes = import.meta.glob<{ SCENE: Scene }>('./scene/r*.tsx')
const pictures = new Map<number, Promise<Scene>>()
/** The landscape alone: the map has a picture of each. */
export function sceneOf(realm: number): Promise<Scene> {
  const had = pictures.get(realm)
  if (had) return had
  const p = scenes[`./scene/r${realm}.tsx`]().then((m) => m.SCENE)
  pictures.set(realm, p)
  p.catch(() => pictures.delete(realm))
  return p
}

const lands = new Map<number, Promise<Land>>()
/** Rejects when the network is gone; asking again tries again. */
export function landOf(realm: number): Promise<Land> {
  const had = lands.get(realm)
  if (had) return had
  const ids = Array.from({ length: 10 }, (_, i) => (realm - 1) * 10 + i + 1)
  const p = Promise.all([sceneOf(realm), village(realm), Promise.all(ids.map(person))]).then(([scene, folk, ten]): Land => ({
    realm,
    scene,
    village: folk,
    cast: ten.flatMap((who, i) => (who ? [fromCast(who, folk.cast[i])] : [])),
  }))
  lands.set(realm, p)
  p.catch(() => lands.delete(realm))
  return p
}
