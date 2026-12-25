// A neighbour is drawn by the same rig as the cast: the same squid, with one thing of its own.
import { DOWN_L, DOWN_R } from '../../mascot/shape'
import type { Face, RigLook } from '../../mascot/soul/rig'
import type { FolkLook } from '../types'

const REST: Face = { eyes: 'open', mouth: 'smile', arms: [DOWN_L, DOWN_R] }
export const asLook = (id: number, look: FolkLook): RigLook => ({ id, tweak: {}, face: REST, near: REST, slot: look.slot, Item: look.Item, Back: look.Back, Skin: look.Skin })
