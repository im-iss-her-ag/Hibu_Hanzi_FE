// What a trick may say about the learner. Pure: everything is worked out from the lessons.
import type { LearnData } from '../../learn/srs'
import type { CastSave } from './duty'
import type { Know } from './trick/kit'

const DAY = 86_400_000
const isOne = (h: string) => Array.from(h).length === 1

export function whatIsTrue(learn: Pick<LearnData, 'cards' | 'known'>, cast: Pick<CastSave, 'met' | 'days'>, id: number, now: number): Know {
  const cards = Object.entries(learn.cards).filter(([h, c]) => isOne(h) && c.reps > 0)
  const byNew = [...cards].sort((a, b) => b[1].added - a[1].added)
  const ages = byNew.map(([hanzi, c]) => ({ hanzi, days: Math.round((now - c.added) / DAY) }))
  const coming = cards.filter(([, c]) => c.due > now).sort((a, b) => a[1].due - b[1].due)[0]
  const faded = cards.map(([hanzi, c]) => ({ hanzi, days: Math.floor((now - (c.lastReview ?? c.added)) / DAY) })).sort((a, b) => b.days - a.days)[0]
  const hard = cards.filter(([, c]) => c.lapses >= 2).sort((a, b) => b[1].lapses - a[1].lapses)[0]
  const learned = new Set([...cards.map(([h]) => h), ...Object.keys(learn.known).filter(isOne)])
  const month = ages.filter((a) => a.days < 28).length
  return {
    char: byNew[0]?.[0] ?? null,
    chars: byNew.slice(0, 12).map(([h]) => h),
    learned: learned.size,
    due: cards.filter(([, c]) => c.due <= now).length,
    days: cast.days[id] ?? 0,
    met: Object.keys(cast.met).length,
    hour: new Date(now).getHours(),
    old: ages.filter((a) => a.days >= 20 && a.days <= 45).sort((a, b) => Math.abs(a.days - 30) - Math.abs(b.days - 30))[0] ?? null,
    next: coming ? { hanzi: coming[0], days: Math.max(1, Math.round((coming[1].due - now) / DAY)) } : null,
    hard: hard?.[0] ?? null,
    faded: faded?.days >= 7 ? faded : null,
    pace: month >= 4 && (ages.at(-1)?.days ?? 0) >= 7 ? Math.round(month / Math.min(4, Math.ceil((Math.min(28, ages.at(-1)!.days)) / 7))) : 0,
  }
}
