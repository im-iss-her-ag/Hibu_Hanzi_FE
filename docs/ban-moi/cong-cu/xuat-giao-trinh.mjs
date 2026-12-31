// bai-hoc.json -> src/tour/course/course.json, the compact copy the app ships.
// Run from anywhere: node docs/ban-moi/cong-cu/xuat-giao-trinh.mjs
// Words are left out on purpose: the app works them out from its dictionary (src/tour/course/words.ts).
import { readFileSync, writeFileSync } from 'node:fs'

const from = new URL('../bai-hoc.json', import.meta.url)
const to = new URL('../../../src/tour/course/course.json', import.meta.url)
const data = JSON.parse(readFileSync(from, 'utf8'))

const levels = data.cap.map((c) => ({
  level: c.so,
  title: c.ten,
  chapters: c.chuong.map((ch) => ({
    id: `${c.so}.${ch.so}`,
    title: ch.ten,
    // [id, title, five characters, [sentence, meaning]...]
    lessons: ch.bai.map((b) => [b.id, b.ten, b.chu, ...(b.cau ?? []).map((s) => [s.cau, s.nghia])]),
  })),
}))

const lessons = levels.flatMap((l) => l.chapters.flatMap((c) => c.lessons))
for (const [id, title, chars] of lessons) if (!title || [...chars].length !== 5) throw new Error(`bad lesson ${id}`)
if (new Set(lessons.flatMap((l) => [...l[2]])).size !== lessons.length * 5) throw new Error('a character is taught twice')

writeFileSync(to, JSON.stringify(levels) + '\n')
console.log(`${lessons.length} lessons -> ${to.pathname}`)
