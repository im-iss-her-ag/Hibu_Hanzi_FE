// What the dictionary says of the 1000 characters of Xứ Mực, and of the words standing in its
// landscapes (`word:` in scene/r<N>.tsx), one small file per realm: src/world/folk/h<N>.ts. Run again after either changes.
// node scripts/folk-han.mjs <bundle.json> <folk.json: {"1": "爸妈…", …}>
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const [, , bundleFile, folkFile] = process.argv
const { characters, words } = JSON.parse(readFileSync(bundleFile, 'utf8'))
const folk = JSON.parse(readFileSync(folkFile, 'utf8'))
const cast = [...readFileSync('src/mascot/cast/roster.ts', 'utf8').matchAll(/^ {2}\['[^']+', '([^']+)', '\w+'/gm)].map((m) => m[1])
const short = (s) => {
  const senses = s.replace(/\s*[(（][^()（）]*[)）]/g, '').split(/[;；]/).map((x) => x.trim()).filter(Boolean)
  if (!senses.length) return s.replace(/^[(（]|[)）]$/g, '')
  const two = senses.slice(0, 2).join('; ')
  return two.length <= 44 ? two : senses[0].length <= 44 ? senses[0] : senses[0].split(',')[0]
}
const line = (h) => {
  const word = Array.from(h).length > 1 && words.find((w) => w.word === h)
  if (word) return [h, word.pinyin, word.hanViet, short(word.meaningVi)].join('|')
  const each = Array.from(h).map((x) => {
    const c = characters.find((k) => k.hanzi === x)
    return c.readings.find((r) => r.isPrimary) ?? c.readings[0]
  })
  return [h, each.map((r) => r.pinyin).join(' '), each.map((r) => r.hanViet).join(' '), short(each[0].meaningVi)].join('|')
}
for (let r = 1; r <= 10; r++) {
  const all = [...cast.slice((r - 1) * 10, r * 10), ...Array.from(folk[r])]
  const scene = `src/world/scene/r${r}.tsx`
  const signs = existsSync(scene) ? [...new Set([...readFileSync(scene, 'utf8').matchAll(/word: '([^']+)'/g)].map((m) => m[1]))] : []
  for (const s of signs) if (!words.some((w) => w.word === s) && !characters.some((c) => c.hanzi === s)) throw new Error(`realm ${r}: ${s} is not in the dictionary`)
  writeFileSync(`src/world/folk/h${r}.ts`, `// Written by scripts/folk-han.mjs from the dictionary. Character | pinyin | Hán Việt | meaning.\nexport const HAN = \`\n${all.map(line).join('\n')}\n\`\nexport const SIGNS = \`\n${signs.map(line).join('\n')}\n\`\n`)
}
