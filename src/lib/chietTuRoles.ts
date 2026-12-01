// Reads which component of a phono-semantic character is the meaning part and which is the sound part,
// from the Vietnamese chiết tự prose ("Chữ hình thanh: 讠 (ngôn, lời) chỉ nghĩa, 射 (xạ, shè) gợi âm.").
// Only clear matches count: the component, an optional "(…)" gloss, then the role words within the same clause.
// Anything ambiguous (negation, both roles, unmatched) yields no role.
export type ComponentRole = 'semantic' | 'phonetic'

const HAN = /[㐀-鿿豈-﫿⺀-⻿⼀-⿟\u{20000}-\u{2FA1F}]/u
const SEMANTIC = /(?:chỉ|gợi|biểu)\s+nghĩa/i
const PHONETIC = /(?:chỉ|gợi|biểu)\s+âm/i
const NEGATION = /không\s+(?:\S+\s+){0,2}$/i
const CLAUSE_END = /[,;.:!?\n—–]/

function stripGlosses(text: string): string {
  return text.replace(/[(（][^)）]*[)）]/g, ' ')
}

// Segment after position `from`: up to the next clause delimiter or next Han glyph.
function segmentAfter(text: string, from: number): string {
  let out = ''
  for (const ch of text.slice(from)) {
    if (CLAUSE_END.test(ch) || HAN.test(ch)) break
    out += ch
    if (out.length > 40) break
  }
  return out
}

export function parseChietTuRoles(text: string | null | undefined, components: readonly string[]): Map<string, ComponentRole> {
  const roles = new Map<string, ComponentRole>()
  if (!text) return roles
  const clean = stripGlosses(text)
  for (const comp of new Set(components)) {
    if (!comp) continue
    let found: ComponentRole | null = null
    let conflict = false
    let at = clean.indexOf(comp)
    while (at !== -1) {
      const seg = segmentAfter(clean, at + comp.length)
      const sem = SEMANTIC.exec(seg)
      const pho = PHONETIC.exec(seg)
      // "A gợi âm và nghĩa": sound is named first, so it is a phonetic; "gợi nghĩa" must come first to count as semantic.
      let role: ComponentRole | null = null
      if (sem && pho) role = sem.index < pho.index ? 'semantic' : 'phonetic'
      else if (sem) role = 'semantic'
      else if (pho) role = 'phonetic'
      const hit = sem && pho ? (role === 'semantic' ? sem : pho) : (sem ?? pho)
      if (role && hit && !NEGATION.test(seg.slice(0, hit.index))) {
        if (found && found !== role) conflict = true
        found = role
      }
      at = clean.indexOf(comp, at + comp.length)
    }
    if (found && !conflict) roles.set(comp, found)
  }
  // A role that two components both claim is not clear.
  for (const r of ['semantic', 'phonetic'] as const) {
    const owners = [...roles].filter(([, v]) => v === r)
    if (owners.length > 1) owners.forEach(([k]) => roles.delete(k))
  }
  return roles
}
