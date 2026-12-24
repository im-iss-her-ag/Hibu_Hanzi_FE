// The learner cultivates too: one stage per HSK level (docs/vu-tru-muc.md, section 11). Shown only by the people of
// Tiên Môn, so whoever does not care for it never sees it.
import type { BundleCharacter } from '../../../core'
import type { LearnData } from '../../../learn/srs'
import { isLearned } from '../unlock'

const STAGES: readonly (readonly [name: string, han: string])[] = [
  ['Luyện Khí', '炼气'], ['Trúc Cơ', '筑基'], ['Kim Đan', '金丹'], ['Nguyên Anh', '元婴'], ['Hoá Thần', '化神'], ['Hợp Thể', '合体'], ['Độ Kiếp', '渡劫'],
]
/** A level is through once this much of it is learnt. */
const THROUGH = 0.8

export interface Rank { name: string; han: string; level: number; left: number; next: string | null }

export function rankOf(learn: Pick<LearnData, 'cards' | 'known'>, characters: readonly Pick<BundleCharacter, 'hanzi' | 'hsk3Level'>[]): Rank {
  for (let level = 1; ; level++) {
    const all = characters.filter((c) => c.hsk3Level === level)
    const left = Math.ceil(all.length * THROUGH) - all.filter((c) => isLearned(c.hanzi, learn)).length
    if (left > 0 || level === STAGES.length) {
      const [name, han] = STAGES[level - 1]
      return { name, han, level, left: Math.max(0, left), next: STAGES[level]?.[0] ?? null }
    }
  }
}
