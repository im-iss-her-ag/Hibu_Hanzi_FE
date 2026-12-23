// The first characters a new HSK 1 learner meets: concrete, clear Hán Việt, simple shapes, parts before the
// characters built from them (日 月 → 明, 女 子 → 好). Frequency order starts with 的 了 我 是, where Hán Việt
// helps least. All are hsk3Level 1.
import { isWordKey, type LearnData } from './srs'

export const STARTER_HSK1: readonly string[] = ['人', '大', '小', '一', '天', '口', '中', '国', '日', '月', '明', '女', '子', '好', '学', '生', '山', '水', '火', '家']

const IN_STARTER = new Set(STARTER_HSK1)

/**
 * Whether the starter list still applies. Someone who was already studying in frequency order keeps that order:
 * the list is used while fewer than 3 characters are studied / known, or while at least half of them are starters
 * (so a starter learner who adds a few characters by hand stays on the path).
 */
export function onStarterPath(learn: Pick<LearnData, 'cards' | 'known'>): boolean {
  const seen = new Set<string>()
  for (const [h, c] of Object.entries(learn.cards)) if (c.reps > 0 && !isWordKey(h)) seen.add(h)
  for (const h of Object.keys(learn.known)) if (!isWordKey(h)) seen.add(h)
  if (seen.size < 3) return true
  let starters = 0
  for (const h of seen) if (IN_STARTER.has(h)) starters++
  return starters * 2 >= seen.size
}
