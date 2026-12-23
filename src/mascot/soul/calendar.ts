// Which festival a day belongs to. Mực dresses for it, nothing else changes.

export type Festival = 'noel' | 'tet' | 'trungthu'

/** Lunar [month, day] through the engine's Chinese calendar; null where the engine has none. */
function lunar(date: Date): [string, number] | null {
  try {
    const f = new Intl.DateTimeFormat('en-u-ca-chinese', { month: 'numeric', day: 'numeric' })
    // Without the calendar an engine silently falls back to the Gregorian one.
    if (f.resolvedOptions().calendar !== 'chinese') return null
    const parts = f.formatToParts(date)
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
    // A leap month reads "8bis": kept as text so it never passes for the real one.
    return [get('month'), Number(get('day'))]
  } catch {
    return null
  }
}

/**
 * Noel 20–26 December; Tết from the 23rd of the 12th lunar month to the 7th of the 1st; Trung thu on the 14th and
 * 15th of the 8th. The engine reckons the lunar calendar for China, so an edge can sit a day off the Vietnamese one.
 */
export function festival(date: Date): Festival | null {
  if (date.getMonth() === 11 && date.getDate() >= 20 && date.getDate() <= 26) return 'noel'
  const l = lunar(date)
  if (!l) return null
  const [month, day] = l
  if ((month === '12' && day >= 23) || (month === '1' && day <= 7)) return 'tet'
  return month === '8' && (day === 14 || day === 15) ? 'trungthu' : null
}
