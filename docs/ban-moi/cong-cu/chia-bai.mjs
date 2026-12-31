// Đọc giao-trinh.txt (xếp bằng tay) + chu.js (1500 chữ, 53 nhóm) + bộ từ điển, kiểm tra rồi ghi ../bai-hoc.json.
// Chạy: node chia-bai.mjs [đường-dẫn-bundle.json] [--bang]. Không có ngẫu nhiên, không ghi giờ: chạy lại ra y như cũ.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))
const BUNDLE = process.argv.slice(2).find((a) => a.endsWith('.json')) ?? process.env.BUNDLE ?? '/tmp/claude-1000/s/063817514659/scratchpad/data/bundle.json'

const ctx = {}
vm.createContext(ctx)
vm.runInContext(readFileSync(here('../../muc-nhan-vat/chu.js'), 'utf8') + ';this.C=CHU;this.N=NHOM', ctx)
const { C: CHU, N: NHOM } = ctx
const bundle = JSON.parse(readFileSync(BUNDLE, 'utf8'))
const info = new Map(bundle.characters.map((c) => [c.hanzi, c]))
const group = new Map()
for (const g of NHOM) for (const h of g.chu) group.set(h, g)

/** Nhóm 40–53: phó từ, trợ từ, khái niệm trừu tượng… Khó diễn, khó nhớ, phải rải đều. */
const HARD_FROM = 40
const SIZE = 5
const LESSONS_PER_LEVEL = 60
const LESSONS_PER_CHAPTER = 6

// Cặp không được học mới trong cùng một bài.
const LOOKALIKE = ('人入八 大太天夫 日目曰白 土士 未末 己已 贝见 手毛 午牛 我找 买卖头实 休体 木本禾 王玉主 刀力 干千于 ' +
  '汽气 请清情晴睛 间问闻 拿合 喝渴 爬把 住往注 很跟根银 们问 那哪 是足 代伐 低底 方万 今令 快块决 ' +
  '冶治 晚挽兔免 鸟乌岛 左右在 爱受 级极及 证正 特持待诗 难准谁 住位 处外 办为 历厉 仓苍 因困团回 ' +
  '脸险检验 练炼 样详 辆俩两 列例 拔拨 析折 晴睛 消销 贷货 即既 择译 券卷').split(' ')
// Cặp trái nghĩa hoặc gần như đồng nghĩa: học cùng lúc dễ lẫn (nhiễu nghĩa).
const CLASH = ('大小 多少 有没 上下 左右 前后 里外 内外 东西 南北 冷热 高低 长短 远近 快慢 轻重 对错 开关 来去 ' +
  '进出 买卖 借租 借还 新旧 好坏 干脏 黑白 早晚 进退 升降 胖瘦 深浅 厚薄 粗细 宽窄 软硬 输赢 胜败 得失 ' +
  '爸父 妈母 哥兄 妻妇 眼目 眼睛 看见 看视 说话 说讲 休息 喜欢 帮助 购买 寻找 疼痛 美丽 房屋 ' +
  '道路 朋友 始初 终末 停止 迅速 缓慢 愿希 必须 应该 虽然 但而 仅只 尚还 无没 似像 如像').split(' ')
// Những cặp là một từ hai chữ hằng ngày thì học chung lại tốt hơn: bỏ khỏi danh sách trái nghĩa/đồng nghĩa.
const WORD_PAIR_OK = new Set(['东西', '眼睛', '看见', '说话', '休息', '喜欢', '帮助', '道路', '朋友', '停止', '虽然', '应该', '必须', '美丽'])

const clashes = []
for (const s of LOOKALIKE) clashes.push({ set: [...s], why: 'nhìn giống' })
for (const s of CLASH) if (!WORD_PAIR_OK.has(s)) clashes.push({ set: [...s], why: 'dễ lẫn nghĩa' })

// ---------- đọc giáo trình ----------
const caps = []
let cap, chapter, lesson
readFileSync(here('giao-trinh.txt'), 'utf8').split('\n').forEach((raw, i) => {
  const line = raw.trim()
  if (!line || line.startsWith('#')) return
  if (line.startsWith('==')) {
    const [so, ten] = line.slice(2).split('|').map((x) => x.trim())
    caps.push((cap = { so: +so, ten, chuong: [] }))
  } else if (line.startsWith('@')) {
    cap.chuong.push((chapter = { so: cap.chuong.length + 1, ten: line.slice(1).trim(), bai: [] }))
  } else if (line.startsWith('>')) {
    const [zh, vi] = line.slice(1).split('|').map((x) => x.trim())
    ;(lesson.cau ??= []).push({ cau: zh, nghia: vi })
  } else {
    const m = line.match(/^(.+?):\s*(\S+)$/)
    if (!m) throw new Error(`giao-trinh.txt dòng ${i + 1} không đọc được: ${line}`)
    chapter.bai.push((lesson = { id: `${cap.so}.${chapter.so}.${chapter.bai.length + 1}`, ten: m[1], chu: m[2] }))
  }
})

// ---------- từ ghép trong từ điển ----------
const vnFold = (s) => s.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim()
const isHanViet = (w) => !!w.hanViet && w.meaningVi.replace(/\([^()]*\)/g, ' ').split(/[;,]/).some((s) => vnFold(s) === vnFold(w.hanViet))
const candidates = bundle.words.filter((w) => w.hsk3Level != null && [...w.word].length >= 2 && [...w.word].length <= 4 && [...w.word].every((h) => CHU[h]))
// ---------- chia chữ trừu tượng vào chỗ còn trống ----------
// Dòng giáo trình có dưới 5 chữ: máy lấy chữ nhóm khó chưa xếp của cấp đó, ưu tiên chữ ghép được từ
// với những chữ đã học. Chia đều nên không cấp nào có "cục" trợ từ.
const isHard = (h) => (group.get(h)?.so ?? 0) >= HARD_FROM
const fits = (h, chars) => !clashes.some(({ set }) => set.includes(h) && chars.some((x) => x !== h && set.includes(x)))
const errors = []
const listed = new Set(caps.flatMap((c) => c.chuong.flatMap((x) => x.bai.flatMap((b) => [...b.chu]))))
const before = new Set()
for (const c of caps) {
  const lessons = c.chuong.flatMap((x) => x.bai)
  const pool = [...NHOM.flatMap((g) => [...g.chu])].filter((h) => info.get(h).hsk3Level === c.so && isHard(h) && !listed.has(h))
  const useful = candidates.filter((w) => w.hsk3Level <= c.so + 1)
  const dealt = []
  for (const b of lessons) {
    const chars = [...b.chu]
    while (chars.length < SIZE && pool.length) {
      const score = (h) => {
        let n = 0
        for (const w of useful) {
          if (!w.word.includes(h)) continue
          const rest = [...w.word].filter((x) => x !== h && !before.has(x) && !chars.includes(x))
          const near = [...w.word].some((x) => x !== h && chars.includes(x))
          const weight = (w.hsk3Level <= c.so ? 2 : 1) * (near ? 4 : 1) * (isHanViet(w) ? 1.5 : 1)
          if (rest.length === 0) n += weight
          else if (rest.every((x) => pool.includes(x)) && chars.length + rest.length < SIZE) n += weight / 4
        }
        return n
      }
      let best = null
      let top = -1
      for (const h of pool) {
        if (!fits(h, chars)) continue
        const v = score(h)
        if (v > top) [best, top] = [h, v]
      }
      if (best) {
        chars.push(best)
        pool.splice(pool.indexOf(best), 1)
        dealt.push({ b, h: best })
        continue
      }
      // Chữ còn lại đều đụng với bài này: đổi chỗ với một chữ đã chia ở bài trước.
      const h = pool[0]
      const swap = dealt.find((d) => d.b !== b && fits(h, [...d.b.chu].filter((x) => x !== d.h)) && fits(d.h, chars))
      if (!swap) break
      swap.b.chu = swap.b.chu.replace(swap.h, h)
      chars.push(swap.h)
      dealt.push({ b, h: swap.h })
      swap.h = h
      pool.shift()
    }
    b.chu = chars.join('')
    for (const h of chars) before.add(h)
  }
  if (pool.length) errors.push(`cấp ${c.so}: còn thừa chữ khó chưa có chỗ: ${pool.join('')}`)
}

// ---------- kiểm tra ----------
const warnings = []
const seen = new Map()
const names = new Set()
for (const c of caps) {
  const lessons = c.chuong.flatMap((x) => x.bai)
  const hardTotal = [...'' + lessons.map((b) => b.chu).join('')].filter((h) => group.get(h)?.so >= HARD_FROM).length
  const hardMax = Math.ceil(hardTotal / LESSONS_PER_LEVEL) + 1
  if (lessons.length !== LESSONS_PER_LEVEL) errors.push(`cấp ${c.so}: ${lessons.length} bài, cần ${LESSONS_PER_LEVEL}`)
  for (const ch of c.chuong) if (ch.bai.length !== LESSONS_PER_CHAPTER) errors.push(`cấp ${c.so} chương ${ch.so}: ${ch.bai.length} bài`)
  for (const b of lessons) {
    const hs = [...b.chu]
    const at = `${b.id} ${b.ten} [${b.chu}]`
    if (hs.length !== SIZE) errors.push(`${at}: ${hs.length} chữ`)
    if (names.has(b.ten)) errors.push(`${at}: trùng tên bài`)
    names.add(b.ten)
    for (const h of hs) {
      if (!CHU[h]) errors.push(`${at}: ${h} không thuộc 1500`)
      else if (info.get(h).hsk3Level !== c.so) errors.push(`${at}: ${h} là chữ cấp ${info.get(h).hsk3Level}`)
      if (seen.has(h)) errors.push(`${at}: ${h} đã ở bài ${seen.get(h)}`)
      seen.set(h, b.id)
    }
    const perGroup = {}
    let hard = 0
    for (const h of hs) {
      const g = group.get(h)
      if (!g) continue
      if (g.so >= HARD_FROM) hard++
      else (perGroup[g.ten] ??= []).push(h)
    }
    for (const [ten, l] of Object.entries(perGroup)) if (l.length > 2) errors.push(`${at}: ${l.join('')} cùng nhóm "${ten}"`)
    if (hard > hardMax) errors.push(`${at}: ${hard} chữ khó, tối đa ${hardMax}`)
    for (const { set, why } of clashes) {
      const both = hs.filter((h) => set.includes(h))
      if (both.length > 1) errors.push(`${at}: ${both.join('/')} ${why}`)
    }
  }
}
const missing = Object.keys(CHU).filter((h) => !seen.has(h))
if (missing.length) {
  errors.push(`thiếu ${missing.length} chữ`)
  for (let l = 1; l <= 5; l++) {
    const m = missing.filter((h) => info.get(h).hsk3Level === l)
    if (m.length && caps.some((c) => c.so === l))
      errors.push(`  cấp ${l}: ${m.map((h) => `${h}(${group.get(h).so}:${CHU[h].n.split(/[,;(]/)[0].trim()})`).join(' ')}`)
  }
}

// ---------- từ ghép và câu ----------
const SKIP_WORDS = new Set(['大大', '整整'])
const learned = new Set()
for (const c of caps)
  for (const ch of c.chuong)
    for (const b of ch.bai) {
      const fresh = new Set(b.chu)
      for (const h of fresh) learned.add(h)
      const score = (w) => [...w.word].filter((h) => fresh.has(h)).length * 3 + (isHanViet(w) ? 2 : 0) - w.hsk3Level * 2 - ([...w.word].length - 2)
      const pool = candidates
        .filter((w) => !SKIP_WORDS.has(w.word) && w.hsk3Level <= c.so + 1 && [...w.word].every((h) => learned.has(h)) && [...w.word].some((h) => fresh.has(h)))
        .sort((x, y) => score(y) - score(x) || x.id - y.id)
      const got = []
      const words = new Set()
      for (const w of pool) {
        if (words.has(w.word)) continue
        words.add(w.word)
        got.push({ tu: w.word, pinyin: w.pinyin, hanViet: w.hanViet, nghia: w.meaningVi })
        if (got.length === 4) break
      }
      b.tu = got
      for (const s of b.cau ?? []) {
        const unknown = [...s.cau].filter((h) => /\p{Script=Han}/u.test(h) && !learned.has(h))
        if (unknown.length) errors.push(`${b.id} câu "${s.cau}": chưa học ${unknown.join('')}`)
      }
    }

// Bộ phận nên học trước chữ chứa nó (chỉ nhắc, không bắt buộc).
const order = new Map([...seen.keys()].map((h, i) => [h, i]))
let late = 0
for (const h of seen.keys())
  for (const p of info.get(h)?.parts ?? [])
    if (p !== h && seen.has(p) && info.get(p).hsk3Level === info.get(h).hsk3Level && order.get(p) > order.get(h)) late++
warnings.push(`${late} chữ có bộ phận (cùng cấp) học sau nó`)
const all = caps.flatMap((c) => c.chuong.flatMap((x) => x.bai))
warnings.push(`${all.filter((b) => !b.tu.length).length}/${all.length} bài không có từ ghép dùng được`)
warnings.push(`${all.filter((b) => b.tu.length >= 2).length}/${all.length} bài có từ 2 từ ghép trở lên`)

for (const c of caps) {
  const hard = c.chuong.map((ch) => ch.bai.flatMap((b) => [...b.chu]).filter(isHard).length)
  const per = c.chuong.flatMap((ch) => ch.bai).map((b) => [...b.chu].filter(isHard).length)
  warnings.push(`cấp ${c.so}: ${per.reduce((a, b) => a + b)} chữ khó, mỗi bài ${Math.min(...per)}–${Math.max(...per)}, mỗi chương ${hard.join(' ')}`)
}

// --bang: in bảng 10 bài đầu cho cach-hoc.md
if (process.argv.includes('--bang')) {
  console.log('| Bài | Chữ | Âm Hán Việt | Nghĩa | Từ ghép dùng được |\n|---|---|---|---|---|')
  const words = []
  let i = 0
  for (const b of caps[0].chuong.flatMap((ch) => ch.bai).slice(0, 10)) {
    words.push(...b.tu)
    for (const [k, h] of [...b.chu].entries()) {
      const mine = words.filter((w) => w.tu.includes(h)).slice(0, 3).map((w) => `${w.tu} (${w.hanViet?.toLowerCase()})`)
      console.log(`| ${k ? '' : `**${++i}. ${b.ten}**`} | ${h} | ${CHU[h].hv} | ${CHU[h].n} | ${mine.join(', ') || '—'} |`)
    }
    console.log(`| | | | *Câu:* | ${(b.cau ?? []).map((s) => `${s.cau} (${s.nghia})`).join(' · ')} |`)
  }
  process.exit(0)
}

console.log(`${caps.length} cấp, ${caps.reduce((n, c) => n + c.chuong.length, 0)} chương, ${all.length} bài, ${seen.size} chữ`)
for (const w of warnings) console.log('·', w)
if (errors.length) {
  console.log(`LỖI (${errors.length}):`)
  for (const e of errors) console.log(' ', e)
  process.exit(1)
}
writeFileSync(here('../bai-hoc.json'), JSON.stringify({ phienBan: 1, chuMoiBai: SIZE, cap: caps }, null, 1) + '\n')
console.log('ĐẠT: đủ 1500, không trùng, mỗi bài 5 chữ. Đã ghi bai-hoc.json')
