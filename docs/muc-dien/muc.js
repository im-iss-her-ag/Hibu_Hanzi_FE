/* MỰC: hình dáng đã chốt (giữ nguyên công thức của muc-chu.html) và hệ tư thế.
   Toạ độ riêng của mực: chân ở y = 0, chóp đầu ở y = -124, nửa thân rộng 32, mắt ở y = -45. */
const NS = 'http://www.w3.org/2000/svg'
const S = Math.sin, C = Math.cos, P = Math.PI
const f = (n) => Math.round(n * 10) / 10
const kep = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v)
const muot = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u))
const tron = (a, b, u) => a + (b - a) * u
const rand = (s) => () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296
const el = (p, tag, at = {}) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); p.appendChild(e); return e }

/** Đường khép kín đi qua các điểm [x, y, độ mềm]. */
function outline(p) {
  const n = p.length, T = p.map((_, i) => { const a = p[(i + n - 1) % n], b = p[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d] })
  let d = `M${f(p[0][0])} ${f(p[0][1])}`
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = p[i], b = p[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.8, u = l * (a[2] ?? 1), v = l * (b[2] ?? 1)
    d += `C${f(a[0] + T[i][0] * u)} ${f(a[1] + T[i][1] * u)} ${f(b[0] - T[j][0] * v)} ${f(b[1] - T[j][1] * v)} ${f(b[0])} ${f(b[1])}`
  }
  return d + 'Z'
}
function mantle({ w = 1, h = 1, fin = 1, seed = 7 }) {
  const r = rand(seed * 7919), j = (k) => (r() - 0.5) * k
  const side = [[12, -118.5, 1], [23 * fin, -108, 1], [32 * fin, -96, 0.9], [32.5 * fin, -87.5, 0.8], [23.5, -82.5, 0.5], [26, -68, 1], [31.5, -48, 1], [30.5, -31, 1], [20, -20, 1]]
  const half = (s) => side.map(([x, y, k], i) => [s * x * w + j(i ? 1.7 : 0.5), y * h + j(i ? 1.7 : 0.5), k])
  return outline([[j(1.5), -124 * h, 1], ...half(1), [0, -18, 1], ...half(-1).reverse()])
}
/** Một cái tua: a tới c, uốn qua b, to ở gốc, tròn ở ngọn. `la` là bàn tay hình lá. */
function arm(a, b, c, w0, w1, la = 0) {
  const N = 9, L = [], R = []; let dx, dy, w, x, y
  for (let i = 0; i <= N; i++) {
    const t = i / N, u = 1 - t
    x = u * u * a[0] + 2 * u * t * b[0] + t * t * c[0]; y = u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]
    dx = 2 * u * (b[0] - a[0]) + 2 * t * (c[0] - b[0]); dy = 2 * u * (b[1] - a[1]) + 2 * t * (c[1] - b[1]); const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d
    w = w0 + (w1 - w0) * t + (la ? Math.exp(-(((t - 0.92) / 0.16) ** 2)) * la : 0)
    L.push([x - dy * w, y + dx * w]); R.unshift([x + dy * w, y - dx * w])
  }
  const cap = [-0.7, 0, 0.7].map((k) => [x + (dx * C(k * 1.5) + dy * S(k * 1.5)) * w, y + (dy * C(k * 1.5) - dx * S(k * 1.5)) * w])
  return outline([...L, ...cap, ...R])
}

/* Nhịp chung: mọi cú đập, chém, gõ rơi đúng cùng một lúc với đạo cụ (đinh lún, sao toé). */
const NHIP = 1.6
/** 1 khi giơ lên, 0 khi đã giáng xuống. */
const vungTay = (t, T = NHIP) => { const p = (t % T) / T; return p < 0.5 ? muot(p / 0.5) : p < 0.6 ? 1 - ((p - 0.5) / 0.1) ** 2 : 0 }

/* ---------- Chân: 5 tua ngắn ---------- */
const CHAN = {
  dung: (x, k, t, i) => [[x, -30], [x * 1.06, -14], [x * 1.3 + S(t * 1.3 + i) * 0.8, -4.4 - Math.abs(k) * 0.8]],
  chum: (x, k, t, i) => [[x * 0.85, -30], [x * 0.75, -14], [x * 0.7, -4.4]],
  choai: (x) => [[x, -30], [x * 1.5, -15], [x * 2.1, -4.5]],
  ngoi: (x, k, t, i) => [[x, -26], [x * 1.12, -10], [x * 1.16 + S(t * 1.5 + i * 1.1) * 2.4, 6 - Math.abs(k) * 2 + (i % 2) * 3]],
  thong: (x, k, t, i) => [[x * 0.85, -28], [x * 0.85, -8], [x * 0.85 + S(t * 3.2 + i * 0.9) * 4, 14]],
  quy: (x, k) => [[x, -26], [x * 1.4, -12], [x * 1.5 + 9, -4.6]],
  di: (x, k, t, i) => { const h = t * 6 + i * 2.4; return [[x, -30], [x * 1.05 + S(h) * 4, -15], [x * 1.2 + S(h) * 10, -4.4 - Math.max(0, C(h)) * 8]] },
  chay: (x, k, t, i) => { const h = t * 13 + i * 2.4; return [[x, -30], [x * 0.9 + S(h) * 9 - 2, -16], [x * 0.9 + S(h) * 20 - 6, -5 - Math.max(0, C(h)) * 15]] },
  cham: (x, k, t, i) => { const h = t * 2 + i * 2.4; return [[x, -30], [x * 1.05 + S(h) * 4, -15], [x * 1.2 + S(h) * 10, -4.4 - Math.max(0, C(h)) * 10]] },
  bay: (x, k, t, i) => [[x, -30], [x * 0.95 + S(t * 3 + i) * 2, -6], [x * 0.75 + S(t * 3 + i - 1) * 5, 14 - Math.abs(k) * 3]],
  dap: (x, k, t, i) => { const h = t * 14 + i * 2.1; return [[x, -30], [x * 1.1, -8], [x * 1.1 + S(h) * 5, 12 + C(h) * 5]] },
  kieng: (x, k) => [[x * 0.8, -28], [x * 0.7, -6], [x * 0.62, 9 - Math.abs(k)]],
}
/* ---------- Tay: 2 tua dài. s = 1 là tay phải (phía mực quay mặt), -1 là tay trái.
   Trả về [gốc, uốn, ngọn, {t: vẽ trước thân, g: góc món đồ cầm}] ---------- */
const lanTay = (a, b, u) => a.map((p, i) => (Array.isArray(p) ? [tron(p[0], b[i][0], u), tron(p[1], b[i][1], u)] : p))
const TAY = {
  xuoi: (s, t) => [[s * 21, -35], [s * 38, -32], [s * 41 + S(t * 1.4 + s) * 1.6, -15]],
  ep: (s) => [[s * 21, -36], [s * 34, -28], [s * 34, -12]],
  ngoi: (s, t) => [[s * 21, -32], [s * 40, -26], [s * 43 + S(t * 1.4 + s) * 1.6, -5]],
  buong: (s, t) => [[s * 21, -30], [s * 34, -16], [s * 36 + S(t + s), -3]],
  xoai: (s, t) => [[s * 20, -46], [s * 50, -40], [s * 78 + S(t * 1.6) * 2, 0]],
  len: (s, t) => [[s * 22, -38], [s * 42, -44], [s * 41 + S(t * 5 + s) * 2, -68 + C(t * 5 + s) * 2]],
  gio: (s, t) => [[s * 22, -40], [s * 46, -58], [s * 43 + S(t * 3) * 2, -94], { g: s * 6 }],
  gioCao: (s, t) => [[s * 22, -42], [s * 48, -80], [s * 40 + S(t * 6 + s) * 4, -122], { g: s * 8 }],
  vay: (s, t) => [[s * 22, -40], [s * 50, -52], [s * 46 + S(t * 8) * 9, -88], { g: s * 10 + S(t * 8) * 22 }],
  doi: (s) => [[s * 21, -40], [s * 48, -72], [s * 24, -124]],
  ngang: (s, t) => [[s * 21, -42], [s * 46, -50], [s * 70, -46 + S(t * 2.6 + s) * 3]],
  hong: (s) => [[s * 22, -42], [s * 56, -40], [s * 27, -20]],
  cam: (s, t) => [[s * 21, -38], [s * 38, -34], [s * 47, -50 + S(t * 1.8) * 1.2], { g: s * 8 }],
  dua: (s, t) => [[s * 21, -38], [s * 42, -36], [s * 58 + S(t * 2.4) * 3, -48], { g: s * 4 }],
  chi: (s, t) => [[s * 21, -40], [s * 44, -44], [s * 68 + S(t * 5) * 3, -47], { g: 78 }],
  chilen: (s, t) => [[s * 22, -42], [s * 46, -62], [s * 58 + S(t * 4) * 2, -100 + S(t * 4) * 3], { g: 20 }],
  chixuong: (s, t) => [[s * 21, -36], [s * 48, -36], [s * 58, -8 + S(t * 5) * 3], { g: 150 }],
  nguc: (s, t) => [[s * 25, -36], [s * 46, -22], [s * 4, -29 + S(t * 6) * 1.5], { t: 1 }],
  bung: (s, t) => [[s * 25, -36], [s * 44, -14], [s * 6 + S(t * 3) * 7, -22 + C(t * 3) * 2], { t: 1 }],
  om: (s) => [[s * 26, -38], [s * 40, -20], [s * 3, -20], { t: 1 }],
  mieng: (s, t) => [[s * 23, -36], [s * 50, -34], [s * 25, -48], {}],
  tai: (s, t) => [[s * 23, -38], [s * 58, -44], [s * 34, -66 + S(t * 3)], {}],
  tran: (s) => [[s * 34, -46], [s * 24, -64], [s * -8, -56], { t: 1 }],
  chemat: (s) => [[s * 25, -36], [s * 46, -60], [s * 8, -48], { t: 1 }],
  chong: (s, t) => [[s * 26, -26], [s * 40, -8], [s * 9, -29], { t: 1 }],
  gai: (s, t) => [[s * 22, -40], [s * 62, -74], [s * 34 + S(t * 11) * 3, -106]],
  day: (s, t) => (s > 0 ? [[21, -42], [44, -52], [64 + S(t * 4) * 2, -54]] : [[-4, -34], [26, -30], [62 + S(t * 4) * 2, -34], { t: 1 }]),
  keo: (s, t) => (s > 0 ? [[21, -40], [46, -44], [66 + S(t * 3) * 2, -40]] : [[-2, -34], [28, -28], [60 + S(t * 3) * 2, -34], { t: 1 }]),
  vung: (s, t) => { const v = vungTay(t); return [[s * 22, -40], [s * tron(52, 44, v), tron(-52, -86, v)], [s * tron(66, 26, v), tron(-30, -116, v)], { g: s * tron(100, -28, v) }] },
  vungsau: (s, t) => [[s * 21, -38], [s * 40, -40 + S(t * 13) * 6], [s * 36 - S(t * 13 + s) * 16, -34 - Math.abs(C(t * 13)) * 12]],
  vungnhe: (s, t) => [[s * 21, -36], [s * 36, -30], [s * 38 + S(t * 6 + s) * 7, -17]],
  viet: (s, t) => [[s * 24, -36], [s * 48, -30], [s * 42 + S(t * 9) * 5, -18 + S(t * 5) * 3], { t: 1, g: 32 }],
  vo: (s, t) => { const u = Math.max(0, S(t * 2.6)); return [[s * 22, -42], [s * 40, -72], [s * tron(48, 66, u), tron(-86, -98, u)]] },
  vong: (s, t) => [[s * 21, -38], [s * 46, -46], [s * 56 + C(t * 5) * 8, -44 + S(t * 5) * 9], { g: 60 + S(t * 5) * 24 }],
  quet: (s, t) => [[s * 21, -38], [s * 38, -40], [s * 46 + S(t * 3.6) * 7, -36], { g: 164 - S(t * 3.6) * 22 }],
  xoi: (s, t) => { const v = (S(t * 3.9) + 1) / 2; return [[s * 21, -38], [s * 44, -38], [s * tron(50, 60, v), tron(-24, -56, v)], { g: tron(150, 70, v) }] },
  tung: (s, t) => [[s * 21, -38], [s * 46, -36], [s * 50, -54 - Math.max(0, S(t * 3.9)) * 16]],
  canh: (s, t) => [[s * 21, -46], [s * 50, -58 - S(t * 7) * 22], [s * 72, -50 - S(t * 7) * 34]],
  du: (s, t) => [[s * 24, -46], [s * 70, -100], [s * 44, -186]],
  xoe: (s, t) => [[s * 21, -36], [s * 48, -30], [s * 62, -50 + S(t * 3) * 2]],
  cheo: (s) => [[s * 26, -28], [s * 14, -44], [s * -24, -62], { t: 1 }],
  chap: (s, t) => [[s * 26, -36], [s * 34, -22], [s * 2.5, -40], { t: 1 }],
  votay: (s, t) => { const u = Math.abs(S(t * 8)); return [[s * 25, -36], [s * 46, -30], [s * tron(3, 24, u), -34], { t: 1 }] },
  khoe: (s, t) => [[s * 22, -44], [s * 66, -48], [s * 46, -84 + S(t * 4) * 3]],
  khoac: (s, t) => (s > 0 ? [[21, -46], [46, -62], [72, -54]] : TAY.xuoi(-1, t)),
  leo: (s, t) => [[s * 22, -42], [s * 44, -76], [s * 30, -104 + S(t * 4 + (s > 0 ? 0 : P)) * 16]],
  vac: (s) => [[s * 22, -40], [s * 48, -50], [s * 27, -78], { g: s * 30 }],
  xach: (s, t) => [[s * 21, -38], [s * 40, -34], [s * 45, -12 + S(t * 6) * 1.4], { g: 180 }],
  gang: (s, t) => { const u = (S(t * 2.4) + 1) / 2; return [[s * 21, -42], [s * tron(40, 48, u), -42], [s * tron(38, 78, u), -46]] }, chum2: (s, t) => [[s * 24, -36], [s * 46, -28], [s * (10 + S(t * 3) * 1.5), -33], { t: 1 }], keocung: (s, t) => { const u = kep(S(t * 2.09) * 1.6 + 0.4); return [[s * 14, -44], [s * 34, -62], [tron(54, 22, u), -46], { t: 1 }] },
  bung2: (s) => [[s * 25, -38], [s * 48, -30], [s * 31, -21], { t: 1 }], cuon: (s, t) => { const g = t * 6 + (s > 0 ? 0 : P); return [[s * 24, -38], [s * 46, -28], [s * 12 + C(g) * 8, -30 + S(g) * 8], { t: 1 }] }, omdau: (s, t) => [[s * 23, -40], [s * 60, -62], [s * 27, -86 + S(t * 6) * 1.5]], gacthanh: (s) => [[s * 22, -42], [s * 42, -54], [s * 60, -42]],
  chup: (s) => [[s * 25, -40], [s * 52, -44], [s * 17, -47], { t: 1 }], bam: (s) => [[s * 25, -40], [s * 54, -46], [s * 36, -54], { t: 1 }], gay: (s, t) => [[s * 25, -36], [s * 46, -18], [s * 8 + S(t * 12) * 5, -17], { t: 1 }],
}
/* ---------- Mắt và miệng ---------- */
const EYE = {
  cham: () => '<circle r="2.8"/>', tron: () => '<circle r="4.3"/>', vui: () => '<path d="M-4.4 1.8Q0-4.4 4.4 1.8"/>', ngu: () => '<path d="M-4.4 0Q0 3.4 4.4 0"/>',
  gian: (s) => `<circle r="2.8" cy="1.6"/><path d="M${-5 * s} -5.6 ${3.6 * s} -2"/>`, buon: (s) => `<circle r="2.8" cy="1.4"/><path d="M${-4.6 * s} -2 ${3.6 * s} -5.4"/>`,
  tit: (s) => `<path d="M${3.4 * s} -3.4 ${-3 * s} 0 ${3.4 * s} 3.4"/>`, choang: () => '<path d="M-3-3 3 3M3-3-3 3"/>', liec: () => '<path d="M-4.6-2.6H4.6"/><circle r="2.6" cx="1.6" cy="0.4"/>',
}
/** Miệng: trả về [rộng, cao] ở thời điểm t, hoặc nét cong. */
const MIENG = {
  noi: (t) => [4.2, 1 + Math.abs(S(t * 7) * S(t * 2.3)) * 3.6], het: (t) => [7, 5 + Math.abs(S(t * 5)) * 3], hat: (t) => [4.6 + S(t * 3) * 1.2, 3.4 + Math.abs(S(t * 2.4)) * 3.4],
  ngap: (t) => { const u = Math.max(0, S(t * 1.96)); return [2 + u * 5, 1 + u * 8] }, nhai: (t) => [3.6 + Math.abs(S(t * 8)) * 1.6, 1 + Math.abs(S(t * 8)) * 2.6], ha: () => [6, 6], o: () => [3.4, 4.2],
  cuoito: (t) => [8, 4.6 + Math.abs(S(t * 9)) * 2.4, 1], cuoi: () => 'M-6-1Q0 5 6-1', meu: (t) => `M-5 2Q0 ${f(-2.6 + S(t * 9))} 5 2`, mim: () => 'M-4 0H4', thoi: () => [2.4, 2.4],
}

/* ---------- Tư thế: [chân, tay trái, tay phải, mắt, miệng, diễn(m, t)] ----------
   m.dx, m.dy theo đơn vị của mực (124 = một thân), m.rot theo độ, m.q > 0 là lùn xuống. */
const nhay1 = (t, T, h) => { const p = (t % T) / T; return p < 0.5 ? -S(p * 2 * P) * h : 0 }
const TT = {
  dung: ['dung', 'xuoi', 'xuoi', 'cham'],
  dang: ['choai', 'ngang', 'ngang', 'cham'],
  nghiem: ['chum', 'ep', 'ep', 'cham', 'mim'],
  choai: ['choai', 'xoai', 'xoai', 'vui'],
  phinh: ['choai', 'ngang', 'ngang', 'cham', 'mim', (m, t) => { m.k = 1 + kep(S(t * 1.6) * 1.6 + 0.6) * 0.36 }],
  ngoi: ['thong', 'ngoi', 'ngoi', 'cham', , (m, t) => { m.rot = S(t * 1.3 + m.ph) * 3 }],
  quy: ['quy', 'chap', 'chap', 'cham', , (m, t) => { m.rot = S(t * 1.2) * 4; m.dy = 6 }],
  nam: ['bay', 'buong', 'buong', 'cham', , (m, t) => { m.rot = -90; m.dx = 58; m.dy = -31 }],
  namngu: ['ngoi', 'buong', 'buong', 'ngu', , (m, t) => { m.rot = -90; m.dx = 58; m.dy = -31; m.q = S(t * 1.5) * 0.03 }],
  namnghi: ['bay', 'buong', 'tai', 'vui', 'cuoi', (m, t) => { m.rot = -58; m.dx = 40; m.dy = -20; m.q = S(t * 1.5) * 0.02 }],
  benh: ['ngoi', 'buong', 'bung', 'choang', 'meu', (m, t) => { m.rot = -90 + S(t * 26) * 0.7; m.dx = 58; m.dy = -31 }],
  tua: ['ngoi', 'ngoi', 'ngoi', 'ngu', , (m, t) => { m.rot = 9; m.q = S(t * 1.3) * 0.035; m.dy = 15 }],
  di: ['di', 'vungnhe', 'vungnhe', 'cham', , (m, t) => { m.dy = -Math.abs(S(t * 6)) * 3; m.rot = 3 }],
  dicham: ['cham', 'vungnhe', 'xuoi', 'ngu', , (m, t) => { m.rot = S(t * 2) * 4 }],
  chay: ['chay', 'vungsau', 'vungsau', 'cham', 'noi', (m, t) => { m.rot = 13; m.dy = -Math.abs(S(t * 13)) * 7 }],
  phong: ['chay', 'vungsau', 'vungsau', 'gian', 'mim', (m, t) => { m.rot = 26; m.dy = -Math.abs(S(t * 16)) * 5; m.dx = S(t * 2) * 8 }],
  nhay: ['dung', 'len', 'cam', 'vui', , (m, t) => { m.dy = nhay1(t, 1.7, 34) }],
  reo: ['dung', 'gioCao', 'gioCao', 'vui', 'cuoito', (m, t) => { m.dy = nhay1(t, 0.9, 16) }],
  vui: ['dung', 'len', 'len', 'vui', 'cuoi', (m, t) => { m.dy = -Math.abs(S(t * 5)) * 6 }],
  mua: ['di', 'gio', 'xoe', 'vui', 'cuoi', (m, t) => { m.rot = S(t * 3.2) * 11; m.dx = S(t * 1.6) * 8 }],
  hat: ['dung', 'xoe', 'mieng', 'vui', 'hat', (m, t) => { m.rot = S(t * 2.4) * 6 }],
  bay: ['bay', 'canh', 'canh', 'vui', , (m, t) => { m.dy = -30 + S(t * 3.5) * 9; m.rot = 12 }],
  boi: ['dap', 'vungsau', 'vo', 'cham', , (m, t) => { m.rot = 72 + S(t * 3) * 4; m.dx = -40 + S(t * 1.2) * 8; m.dy = -34 }],
  leo: ['di', 'leo', 'leo', 'cham', , (m, t) => { m.dy = -Math.abs(S(t * 2)) * 6; m.rot = S(t * 4) * 3 }],
  du: ['bay', 'du', 'du', 'cham', , (m, t) => { const g = S(t * 1.8) * 6; m.rot = g; m.dx = -200 * S((g * P) / 180) }],
  treo: ['bay', 'xuoi', 'xuoi', 'cham', , (m, t) => { m.rot = S(t * 2 + m.ph) * 8 }],
  nga: ['dap', 'gioCao', 'ngang', 'tron', 'o', (m, t) => { const p = (t % 2.6) / 2.6, u = p < 0.2 ? 0 : p < 0.45 ? muot((p - 0.2) / 0.25) : p < 0.8 ? 1 : 1 - muot((p - 0.8) / 0.2); m.rot = u * 62; m.dy = u * 4 }],
  lan: ['ngoi', 'om', 'om', 'vui', , (m, t) => { m.rot = S(t * 1.6) * 100; m.dx = S(t * 1.6) * 24; m.dy = -10 }],
  cui: ['chum', 'ep', 'dua', 'vui', , (m, t) => { m.rot = 8 + Math.max(0, S(t * 1.9)) * 22 }],
  chao: ['chum', 'ep', 'ep', 'vui', , (m, t) => { m.rot = 4 + Math.max(0, S(t * 1.9 + m.ph)) * 24 }],
  moi: ['chum', 'xuoi', 'dua', 'vui', 'cuoi', (m, t) => { m.rot = 6 + Math.max(0, S(t * 1.6)) * 12 }],
  vuon: ['chum', 'gioCao', 'gioCao', 'tit', 'ngap', (m, t) => { m.q = -0.05 - Math.max(0, S(t * 1.96)) * 0.09 }],
  kieng: ['kieng', 'ep', 'gio', 'cham', , (m, t) => { m.dy = -13 - Math.abs(S(t * 5)) * 3 }],
  khom: ['cham', 'xuoi', 'cam', 'cham', , (m, t) => { m.rot = 20 + S(t * 2) * 2 }],
  run: ['chum', 'om', 'om', 'tit', 'meu', (m, t) => { m.dx = S(t * 34) * 1.6; m.q = 0.05 }],
  nong: ['dung', 'xuoi', 'tran', 'tit', 'noi', (m, t) => { m.rot = S(t * 2) * 3; m.q = 0.04 + S(t * 5) * 0.02 }],
  met: ['choai', 'buong', 'buong', 'ngu', 'noi', (m, t) => { m.q = 0.2 + S(t * 2.4) * 0.035; m.rot = S(t * 1.1) * 4 }],
  doi: ['dung', 'bung', 'bung', 'choang', 'meu', (m, t) => { m.rot = S(t * 1.8) * 6; m.q = 0.04 }],
  khat: ['dung', 'xuoi', 'vo', 'choang', 'ha', (m, t) => { m.rot = 6 + S(t * 2) * 3; m.q = 0.05 }],
  no: ['ngoi', 'ngoi', 'bung', 'vui', 'cuoi', (m, t) => { m.rot = -10; m.dy = 6; m.ngang = 1.1 }],
  cam: ['dung', 'xuoi', 'cam', 'cham'], xach: ['di', 'vungnhe', 'xach', 'cham', , (m, t) => { m.dy = -Math.abs(S(t * 6)) * 3; m.rot = 4 }],
  gio: ['dung', 'xuoi', 'gio', 'vui', 'cuoi'], giotay: ['dung', 'xuoi', 'gioCao', 'vui', 'noi', (m, t) => { m.dy = nhay1(t, 1.1, 10) }],
  nang: ['dung', 'doi', 'doi', 'cham', 'mim', (m, t) => { m.q = Math.max(0, S(t * 2.4)) * 0.05 }], cuta: ['choai', 'doi', 'doi', 'tit', 'mim', (m, t) => { const u = Math.max(0, S(t * 2)); m.q = 0.09 - u * 0.11; m.dx = S(t * 30) * 0.5 }],
  chi: ['dung', 'hong', 'chi', 'cham', 'noi'], chixa: ['kieng', 'xuoi', 'chilen', 'tron', 'o', (m, t) => { m.dy = -13 }], chilen: ['dung', 'hong', 'chilen', 'cham', 'noi'], chixuong: ['dung', 'hong', 'chixuong', 'cham', , (m, t) => { m.rot = 6 }],
  chiminh: ['dung', 'hong', 'nguc', 'vui', 'cuoi', (m, t) => { m.dy = -Math.abs(S(t * 3)) * 3 }],
  vay: ['dung', 'xuoi', 'vay', 'vui', 'cuoi'], votay: ['dung', 'votay', 'votay', 'vui', 'cuoito', (m, t) => { m.dy = -Math.abs(S(t * 4)) * 3 }],
  daptay: ['dung', 'xuoi', , 'vui', 'cuoi', (m, t) => { const v = vungTay(t); m.rot = tron(6, -5, v); m.tay = [[21, -42], [44, -66], [tron(66, 44, v), tron(-92, -80, v)]] }],
  batay: ['dung', 'xuoi', , 'vui', 'cuoi', (m, t) => { m.tay = [[21, -38], [46, -34], [70, -40 + S(t * 8) * 5]] }], namtay: ['ngoi', 'ngoi', , 'vui', , (m, t) => { m.rot = S(t * 1.6) * 3; m.tay = [[21, -34], [40, -18], [56, -24 + S(t * 3) * 3]] }],
  khoacvai: ['dung', 'xuoi', 'khoac', 'vui', 'cuoi', (m, t) => { m.rot = S(t * 2.2) * 6 }],
  om: ['dung', 'om', 'om', 'vui', , (m, t) => { m.q = Math.max(0, S(t * 3)) * 0.05; m.rot = -6 }], be: ['dung', 'xuoi', 'om', 'vui', , (m, t) => { m.rot = S(t * 1.8) * 5 }],
  cong: ['di', 'hong', 'vac', 'vui', , (m, t) => { m.rot = 9; m.dy = -Math.abs(S(t * 6)) * 2 }],
  keo: ['choai', 'keo', 'keo', 'tit', 'mim', (m, t) => { m.rot = -9 - Math.max(0, S(t * 3)) * 9; m.dx = -Math.max(0, S(t * 3)) * 6 }], day: ['di', 'day', 'day', 'tit', 'mim', (m, t) => { m.rot = 14 + S(t * 4) * 3 }], ru: ['dung', 'xuoi', 'keo', 'vui', 'cuoi', (m, t) => { m.rot = -8 - Math.max(0, S(t * 4)) * 6 }],
  nem: ['dung', 'xuoi', 'vung', 'cham', , (m, t) => { m.rot = tron(12, -10, vungTay(t)) }], tung: ['dung', 'tung', 'tung', 'vui', , (m, t) => { m.gyp = -0.8 }], vo: ['kieng', 'vo', 'vo', 'tron', 'o', (m, t) => { m.dy = nhay1(t, 1.21, 22) - 6; m.rot = 8 }], nhan: ['dung', 'dua', 'dua', 'vui', 'cuoi'], tang: ['dung', 'xuoi', 'dua', 'vui', 'cuoi', (m, t) => { m.rot = 6 + S(t * 2.4) * 3 }],
  dap: ['dung', 'xuoi', 'vung', 'cham', 'mim', (m, t) => { const v = vungTay(t); m.rot = tron(9, -7, v); m.q = v ? 0 : 0.03 }], chem: ['choai', 'xuoi', 'vung', 'gian', 'mim', (m, t) => { m.rot = tron(12, -9, vungTay(t)) }],
  dao: ['choai', 'xuoi', 'xoi', 'cham', 'mim', (m, t) => { m.rot = 8 + S(t * 3.9) * 6 }], quet: ['dung', 'xuoi', 'quet', 'cham', , (m, t) => { m.rot = 6 + S(t * 3.6) * 3 }],
  lau: ['dung', 'xuoi', 'vong', 'cham', , (m, t) => { m.rot = 5 }], ky: ['dung', 'xuoi', 'vong', 'vui', 'cuoi', (m, t) => { m.rot = 6 + S(t * 5) * 2 }], giat: ['choai', 'xuoi', 'vong', 'cham', 'mim', (m, t) => { m.rot = 12 + S(t * 5) * 3 }],
  viet: ['ngoi', 'ngoi', 'viet', 'cham', , (m, t) => { m.rot = 5; m.gyp = 0.9; m.dy = 6 }], ve: ['dung', 'xuoi', 'vong', 'cham', 'cuoi', (m, t) => { m.rot = 4 }], ke: ['dung', 'dua', 'viet', 'cham', , (m, t) => { m.gyp = 0.8 }], duc: ['dung', 'dua', 'vung', 'cham', , (m, t) => { m.rot = 6 }],
  go: ['dung', 'xuoi', , 'cham', 'o', (m, t) => { m.tay = [[21, -42], [44, -60], [56 + Math.max(0, S(t * 9)) * 6, -72]] }], phoi: ['kieng', 'doi', 'doi', 'vui', , (m, t) => { m.dy = -10 }], dan: ['ngoi', 'dua', 'viet', 'cham', , (m, t) => { m.dy = 6 }],
  phuitay: ['dung', 'votay', 'votay', 'vui', 'cuoi'], batbat: ['di', 'vay', 'vong', 'choang', 'noi', (m, t) => { m.rot = S(t * 5) * 6; m.dx = S(t * 2.5) * 7 }],
  noi: ['dung', 'xuoi', 'xoe', 'cham', 'noi'], ke_: [], het: ['choai', 'xuoi', 'mieng', 'tit', 'het', (m, t) => { m.rot = 6 + S(t * 5) * 2 }], goi: ['kieng', 'xuoi', 'mieng', 'tron', 'het', (m, t) => { m.dy = -9 }], caloa: ['choai', 'hong', 'dua', 'tit', 'het', (m, t) => { m.rot = -4 + S(t * 5) * 2 }], keke: ['dung', 'xuoi', 'xoe', 'buon', 'noi'],
  hoi: ['dung', 'xuoi', 'xoe', 'tron', 'noi', (m, t) => { m.rot = 9 + S(t * 2) * 3 }], ghemieng: ['kieng', 'xuoi', 'mieng', 'cham', 'noi', (m, t) => { m.rot = S(t * 1.1) * 9; m.dx = S(t * 1.1) * 14 }],
  an: ['dung', 'dua', 'mieng', 'vui', 'nhai', (m, t) => { m.q = Math.abs(S(t * 8)) * 0.02 }], uong: ['dung', 'xuoi', 'mieng', 'vui', 'o', (m, t) => { m.rot = -8 }], hut: ['dung', 'xuoi', 'dua', 'tit', 'o', (m, t) => { m.q = S(t * 4) * 0.03 }],
  ngap: ['dung', 'xuoi', 'mieng', 'ngu', 'ngap', (m, t) => { m.rot = -5 - Math.max(0, S(t * 1.96)) * 7 }], cuoi: ['ngoi', 'bung', 'bung', 'vui', 'cuoito', (m, t) => { m.rot = -10 + S(t * 9) * 3; m.dy = 5 - Math.abs(S(t * 9)) * 3 }], khoc: ['dung', 'chemat', 'chemat', 'tit', 'meu', (m, t) => { m.dx = S(t * 12) * 1.2 }], thoi: ['dung', 'hong', 'mieng', 'tit', 'thoi', (m, t) => { m.q = S(t * 3) * 0.05; m.rot = 6 }], tho: ['ngoi', 'ngoi', 'ngoi', 'ngu', , (m, t) => { m.q = -S(t * 1.6) * 0.07; m.dy = 6 }],
  nghe: ['dung', 'hong', 'tai', 'cham', , (m, t) => { m.rot = 10 + S(t * 1.6) * 3 }], nhin: ['ngoi', 'ngoi', 'ngoi', 'tron', , (m, t) => { m.dy = 6; m.gyp = -0.4 }], nhinxa: ['dung', 'xuoi', 'tran', 'cham', , (m, t) => { m.rot = S(t * 0.8) * 5 }], nhinlen: ['dung', 'xuoi', 'xuoi', 'tron', 'o', (m, t) => { m.rot = -12; m.gyp = -1.2 }],
  soi: ['dung', 'xuoi', 'cam', 'tron', , (m, t) => { m.rot = 12 + S(t * 2) * 4 }], tomo: ['kieng', 'ep', 'ep', 'tron', 'o', (m, t) => { m.rot = 10 + S(t * 2) * 4; m.dy = -9 }],
  choi: ['ngoi', 'ngoi', 'chemat', 'tit', 'meu', (m, t) => { m.rot = -6 + S(t * 2) * 2; m.dy = 6 }], lo: ['ngoi', 'xuoi', 'vay', 'vui', , (m, t) => { m.dy = 34 - kep(S(t * 1.7) * 2 + 0.6) * 34 }],
  nghi: ['ngoi', 'ngoi', 'chong', 'cham', , (m, t) => { m.dy = 6; m.gyp = -1; m.rot = 5 }], ngoicho: ['ngoi', 'ngoi', 'chong', 'liec', , (m, t) => { m.dy = 6; m.rot = S(t * 0.9) * 4 }], gai: ['dung', 'hong', 'gai', 'cham', 'mim', (m, t) => { m.rot = 5; m.gyp = -0.8 }],
  lacdau: ['dung', 'cheo', 'cheo', 'tit', 'mim', (m, t) => { m.rot = S(t * 7) * 8 }], cheo: ['dung', 'cheo', 'cheo', 'cham', 'mim'], nhunvai: ['dung', 'xoe', 'xoe', 'liec', 'mim', (m, t) => { m.dy = -Math.max(0, S(t * 2.4)) * 6 }],
  chongnanh: ['dap', 'hong', 'hong', 'gian', 'mim', (m, t) => { m.dy = -8 - Math.abs(S(t * 7)) * 3 }], khoe: ['choai', 'khoe', 'khoe', 'vui', 'cuoi', (m, t) => { m.rot = S(t * 2) * 3 }], gian: ['dap', 'hong', 'hong', 'gian', 'mim', (m, t) => { m.dy = -8; m.dx = S(t * 26) * 0.8 }],
  so: ['chum', 'om', 'om', 'tron', 'meu', (m, t) => { m.dx = S(t * 30) * 1.4; m.q = 0.07 }], giatminh: ['choai', 'len', 'len', 'tron', 'o', (m, t) => { m.dy = nhay1(t, 1.8, 14); m.q = m.dy ? -0.05 : 0 }], choang: ['dung', 'ngang', 'ngang', 'choang', 'o', (m, t) => { m.rot = S(t * 2.2) * 12 }], hoang: ['dap', 'gai', 'gai', 'tron', 'o', (m, t) => { m.dx = S(t * 9) * 2; m.dy = -8 }],
  chaptay: ['chum', 'chap', 'chap', 'ngu', , (m, t) => { m.rot = 3 + S(t * 1.4) * 3 }], quaylai: ['di', 'xuoi', 'len', 'tron', 'o', (m, t) => { m.lat = S(t * 1.8) > -0.2 ? -1 : 1; m.rot = 4 }], ngoai: ['di', 'xuoi', 'hong', 'gian', 'mim', (m, t) => { m.gxp = -1.3; m.rot = 4; m.dy = -Math.abs(S(t * 5)) * 2 }],
  doc: ['dung', 'dua', 'dua', 'cham', 'noi', (m, t) => { m.gyp = 0.9; m.rot = S(t * 1.6) * 3 }], hoc: ['ngoi', 'dua', 'dua', 'cham', , (m, t) => { m.gyp = 0.9; m.dy = 6 }], giang: ['dung', 'hong', 'chi', 'cham', 'noi', (m, t) => { m.rot = 3 + S(t * 2) * 2 }],
  gia: ['cham', 'hong', 'cam', 'ngu', , (m, t) => { m.rot = 11 + S(t * 2) * 3; m.q = 0.05 }], con: ['dung', 'len', 'len', 'cham', , (m, t) => { m.dy = -Math.abs(S(t * 4)) * 5; m.rot = S(t * 2) * 5 }], chapchung: ['di', 'ngang', 'ngang', 'tron', 'cuoi', (m, t) => { m.rot = S(t * 3) * 13; m.dx = S(t * 1.5) * 10 }], chaynho: ['chay', 'len', 'cam', 'vui', 'cuoi', (m, t) => { m.rot = 9; m.dy = -Math.abs(S(t * 13)) * 6; m.dx = S(t * 1.6) * 16 }],
  lai: ['di', 'vungnhe', 'vay', 'vui', 'cuoi', (m, t) => { const u = (t % 3.6) / 3.6; m.k = tron(0.45, 1, muot(u / 0.7)); m.dy = -Math.abs(S(t * 6)) * 3 }], den: ['di', 'vay', 'xach', 'vui', 'cuoi', (m, t) => { const u = kep((t % 4) / 1.6); m.dx = tron(-60, 0, muot(u)); m.rot = u < 1 ? 5 : Math.max(0, S((t % 4) * 2)) * 12 }],
  dentoi: ['chay', 'vungsau', 'vo', 'vui', , (m, t) => { const u = kep((t % 3) / 1.3); m.dx = tron(-46, 16, muot(u)); m.rot = u < 1 ? 14 : 0; if (u === 1) m.chan = 'dung' }], diqua: ['di', 'vungnhe', 'vay', 'vui', , (m, t) => { m.dx = ((t % 4) / 4) * 130 - 65; m.dy = -Math.abs(S(t * 6)) * 3 }],
  dilai: ['di', 'vungnhe', 'cam', 'cham', , (m, t) => { m.dx = S(t * 1.2) * 34; m.lat = C(t * 1.2) > 0 ? 1 : -1; m.dy = -Math.abs(S(t * 6)) * 3 }], divao: ['di', 'vungnhe', 'vungnhe', 'cham', , (m, t) => { const u = (t % 3) / 3; m.dx = u * 96 - 40; m.mo = u > 0.75 ? 1 - (u - 0.75) * 4 : 1; m.dy = -Math.abs(S(t * 6)) * 3 }],
  nhoira: ['dung', 'len', 'len', 'vui', 'cuoi', (m, t) => { const p = (t % 2.8) / 2.8; m.dy = p < 0.4 ? tron(46, 0, muot(p / 0.4)) : p < 0.75 ? -S(((p - 0.4) / 0.35) * P) * 30 : tron(0, 46, muot((p - 0.75) / 0.25)) }], nhomday: ['choai', 'chixuong', 'gioCao', 'tit', 'ngap', (m, t) => { const u = kep(S(t * 1.4) * 1.5 + 0.5); m.rot = tron(-58, 0, u); m.dx = tron(20, 0, u) }],
  thangbang: ['chum', 'ngang', 'ngang', 'tron', 'mim', (m, t) => { m.rot = S(t * 2.2) * 10; m.dx = S(t * 1.1) * 14 }], vacnang: ['choai', 'doi', 'doi', 'tit', 'mim', (m, t) => { m.q = 0.13 + Math.abs(S(t * 2.4)) * 0.04; m.dx = S(t * 28) * 0.6 }],
  vac: ['di', 'hong', 'vac', 'cham', , (m, t) => { m.rot = 8; m.dy = -Math.abs(S(t * 6)) * 2 }], keolen: ['choai', 'chixuong', 'chixuong', 'tit', 'mim', (m, t) => { m.rot = 12 - Math.max(0, S(t * 3)) * 9 }], keocay: ['di', 'xuoi', 'vac', 'tit', 'mim', (m, t) => { m.rot = 17 + S(t * 4) * 3 }], daycay: ['choai', 'day', 'day', 'cham', 'mim', (m, t) => { m.rot = 6 + S(t * 2) * 2 }],
  tapthe: ['choai', 'gioCao', 'hong', 'vui', 'cuoi', (m, t) => { m.rot = S(t * 2.4) * 16 }], hotay: ['dung', 'xuoi', 'dua', 'tit', 'thoi', (m, t) => { m.dy = nhay1(t, 0.8, 8) }], dobong: ['choai', 'hong', 'chixuong', 'cham', , (m, t) => { m.rot = 14; m.gyp = 1 }], xoabung: ['dung', 'hong', 'bung', 'vui', , (m, t) => { m.ngang = 1.18; m.rot = -5 }],
  giatdien: ['dap', 'gioCao', 'gioCao', 'choang', 'het', (m, t) => { m.dx = S(t * 40) * 2.2; m.q = S(t * 34) * 0.05; m.dy = -10 }], tha: ['dung', 'gioCao', 'gioCao', 'vui', , (m, t) => { m.gyp = -1 }], caicuc: ['dung', 'dua', 'dua', 'cham', , (m, t) => { m.rot = 8 }], tuado: ['ngoi', 'ngoi', 'ngoi', 'cham'],
  vuonlay: ['kieng', 'ep', 'gioCao', 'tit', 'mim', (m, t) => { m.dy = -12 - Math.max(0, S(t * 3)) * 9; m.q = -0.05 }], agio: ['dung', 'hong', 'chilen', 'tron', 'cuoito', (m, t) => { m.dy = nhay1(t, 1.6, 12) }], camco: ['choai', 'xuoi', 'cam', 'vui', 'cuoi', (m, t) => { m.dy = nhay1(t, 1.6, 10) }],
  dong: ['choai', 'day', 'day', 'tit', 'mim', (m, t) => { m.rot = 10 + S(t * 2) * 5 }], hai: ['kieng', 'cam', 'vo', 'vui', , (m, t) => { m.dy = -8 }], cua: ['choai', 'xuoi', 'day', 'cham', 'mim', (m, t) => { m.dx = S(t * 7) * 5; m.rot = 8 }], daycay_: [], dem: ['dung', 'dua', 'chi', 'cham', 'noi', (m, t) => { m.gxp = S(t * 1.6) }], gioithieu: ['dung', 'ngang', 'ngang', 'vui', 'noi', (m, t) => { m.gxp = S(t * 1.3) * 1.3; m.rot = S(t * 1.3) * 4 }], gat: ['dung', 'hong', 'hong', 'vui', 'cuoi', (m, t) => { m.rot = Math.max(0, S(t * 5)) * 10 }],
  giay: ['dap', 'gioCao', 'gioCao', 'tit', 'het', (m, t) => { m.dy = -Math.abs(S(t * 9)) * 16; m.rot = S(t * 9) * 7 }], tron: ['choai', 'buong', 'buong', 'vui', 'cuoi', (m, t) => { m.ngang = 1.5; m.q = -0.02 + S(t * 2) * 0.03 }], rap: ['choai', 'xoai', 'xoai', 'liec', , (m, t) => { m.q = 0.42; m.dx = S(t * 1.4) * 12 }],
  canh: ['dung', 'hong', 'cam', 'cham', 'mim', (m, t) => { m.lat = S(t * 1.6) > 0 ? 1 : -1; m.gxp = 1.2 }], cheothuyen: ['ngoi', 'dua', 'xoi', 'cham', 'mim', (m, t) => { m.rot = S(t * 3.9) * 9; m.dy = 8 }], cuoingua: ['thong', 'keo', 'gio', 'vui', 'cuoi', (m, t) => { m.dy = -Math.abs(S(t * 8)) * 8; m.rot = 6 + S(t * 8) * 4 }],
  suyt: ['dung', 'xuoi', , 'vui', 'thoi', (m, t) => { m.tay = [[23, -38], [46, -44], [6, -34], { t: 1 }]; m.rot = 5 + S(t * 1.5) * 2 }], nhayday: ['chum', 'ngang', 'ngang', 'vui', 'cuoi', (m, t) => { m.dy = -Math.max(0, S(t * 6)) * 22 }], uonnguc: ['chum', 'hong', 'hong', 'vui', 'cuoi', (m, t) => { m.rot = -7; m.q = -0.06 - S(t * 2) * 0.02 }],
  chidau: ['dung', 'gai', 'gai', 'vui', 'cuoi', (m, t) => { m.rot = S(t * 2.4) * 5 }], venh: ['chum', 'hong', 'cheo', 'ngu', 'mim', (m, t) => { m.rot = -14 + S(t * 1.2) * 2 }], chua: ['chum', 'om', 'mieng', 'tit', 'meu', (m, t) => { m.dx = S(t * 26) * 1.4; m.q = 0.06 }], aha: ['kieng', 'hong', 'chilen', 'tron', 'ha', (m, t) => { m.dy = -8 - Math.abs(S(t * 3)) * 4 }],
  oai: ['choai', 'hong', 'cam', 'cham', 'mim', (m, t) => { m.rot = S(t * 1.2) * 2; m.q = -0.03 }], caorau: ['dung', 'xuoi', , 'tit', 'mim', (m, t) => { m.tay = [[23, -36], [50, -34], [22, -26 + S(t * 4) * 7], { g: -60 }]; m.rot = -4 }], lonlen: ['bay', 'len', 'len', 'vui', 'cuoi', (m, t) => { m.rot = 180 + S(t * 1.6) * 6; m.dy = -112 }], thotay: ['dung', 'xuoi', , 'vui', 'cuoi', (m, t) => { const u = (S(t * 2.6) + 1) / 2; m.tay = [[21, -40], [46, -66], [tron(48, 74, u), tron(-60, -40, u)]]; m.rot = u * 10 }],
  chimui: ['dung', 'hong', , 'vui', 'cuoi', (m, t) => { m.tay = [[23, -38], [50, -40], [9 + S(t * 6) * 1.5, -34], { t: 1 }] }], nan: ['dung', 'dua', 'dua', 'cham', 'cuoi', (m, t) => { m.rot = 8 + S(t * 4) * 4 }], tuoi: ['dung', 'xuoi', 'dua', 'vui', 'cuoi', (m, t) => { m.rot = 9 + S(t * 2) * 2 }],
  danhrang: ['dung', 'hong', , 'ngu', 'mim', (m, t) => { m.tay = [[23, -38], [52, -36], [24 + S(t * 12) * 5, -30], { t: 1, g: -88 }]; m.rot = S(t * 6) * 2 }], giam: ['dap', 'hong', 'cam', 'gian', 'mim', (m, t) => { m.dy = -4 - Math.abs(S(t * 9)) * 5; m.rot = S(t * 9) * 3 }],
  dongdau: ['choai', 'xuoi', , 'cham', 'mim', (m, t) => { const v = vungTay(t); m.tay = [[21, -40], [tron(50, 48, v), tron(-34, -74, v)], [tron(46, 42, v), tron(-8, -92, v)], { g: 0 }]; m.rot = tron(12, -4, v) }], dogang: ['choai', 'gang', 'gang', 'cham', 'mim', (m, t) => { m.rot = S(t * 1.2) * 4 }], tixiu: ['chum', 'chum2', 'chum2', 'tit', 'cuoi', (m, t) => { m.q = 0.05 }],
  giuong: ['choai', 'keocung', , 'tit', 'mim', (m, t) => { m.tay = [[21, -44], [44, -50], [60, -46], { g: 0 }]; m.rot = -5 }], len: ['cham', 'ep', 'cam', 'liec', 'mim', (m, t) => { m.rot = 12 + S(t * 3) * 4; m.q = 0.1 }], xucdong: ['dung', 'nguc', 'nguc', 'buon', 'cuoi', (m, t) => { m.rot = S(t * 1.4) * 3; m.q = -S(t * 1.4) * 0.03 }],
  ngan: ['choai', 'hong', , 'gian', 'mim', (m, t) => { m.tay = [[21, -42], [44, -48], [62 + S(t * 3) * 2, -66]]; m.rot = -5 }], cauca: ['thong', 'ngoi', 'dua', 'ngu', 'mim', (m, t) => { m.dy = 6; m.rot = S(t * 1.2) * 2 }],
  songlai: ['choai', 'len', 'len', 'vui', 'cuoi', (m, t) => { const p = (t % 4.4) / 4.4, u = p < 0.36 ? 0 : muot((p - 0.36) / 0.12); m.q = tron(0.55, 0, u); m.ngang = tron(1.12, 1, u); m.look(u < 0.5 ? 'choang' : 'vui'); m.dy = u > 0.9 ? -Math.abs(S((p - 0.48) * 22)) * 30 * (1 - p) * 1.8 : 0 }],
  hitdat: ['chum', 'ep', , 'tit', 'mim', (m, t) => { const a = 5 + 17 * (S(t * 3.4) + 1) / 2, x = 27 + 74 * S(a * P / 180); m.rot = 90 - a; m.dx = -58; m.dy = -27; m.tay = [[24, -70], [x * 0.6 + 12, -92], [x, -74]] }], cham: ['kieng', 'xuoi', , 'tron', 'o', (m, t) => { const u = kep(S(t * 2.2) * 1.8); m.tay = [[21, -42], [44, -52], [tron(50, 76, u), -56]]; m.rot = 4 + u * 8 }],
  doilai: ['dap', 'hong', , 'gian', 'noi', (m, t) => { m.dy = -7 - Math.abs(S(t * 7)) * 2; m.tay = [[21, -40], [44, -32], [68, -40 + S(t * 6) * 3]] }], sangao: ['choai', 'bung2', 'bung2', 'vui', 'cuoi', (m, t) => { m.dx = S(t * 9) * 5; m.rot = S(t * 9) * 3 }], tualung: ['ngoi', 'ngoi', 'om', 'ngu', , (m, t) => { m.rot = -13 + S(t * 1.2) * 1.5; m.dy = 12; m.q = S(t * 1.2) * 0.03 }],
  rot: ['dung', 'xuoi', , 'cham', 'mim', (m, t) => { const u = kep(S(t * 1.6) * 1.8 + 0.6); m.tay = [[21, -42], [44, -60], [58, -70], { g: tron(10, 112, u) }]; m.rot = u * 6 }], nhung: ['choai', 'xuoi', , 'cham', 'cuoi', (m, t) => { m.tay = [[21, -38], [48, -46], [60, -36 - S(t * 2.4) * 22]]; m.rot = 7 }], gay: ['dung', 'bam', 'gay', 'vui', 'hat', (m, t) => { m.rot = S(t * 3) * 6 }],
  tuytcoi: ['kieng', 'chilen', 'gio', 'tit', 'thoi', (m, t) => { m.dy = -8 - Math.abs(S(t * 5)) * 3 }], vanxin: ['quy', 'chap', 'chap', 'buon', 'meu', (m, t) => { m.rot = 6 + S(t * 5) * 5; m.dy = 6 }], chui: ['chum', 'doi', 'doi', 'tit', 'mim', (m, t) => { m.ngang = 0.66; m.q = -0.06 }], cuon: ['dung', 'cuon', 'cuon', 'cham', 'mim', (m, t) => { m.rot = 5 }],
  omdau: ['chum', 'omdau', 'omdau', 'tit', 'meu', (m, t) => { m.rot = S(t * 5) * 6 }], ngam: ['ngoi', 'gacthanh', 'gacthanh', 'ngu', 'cuoi', (m, t) => { m.q = S(t * 1.3) * 0.03; m.rot = S(t * 0.9) * 2 }], dibanh: ['chay', 'hong', , 'vui', 'cuoi', (m, t) => { m.tay = [[22, -42], [52, -62], [45, -96 + S(t * 6) * 2], { g: 0 }]; m.dy = -Math.abs(S(t * 13)) * 4; m.rot = 6 }],
  bo: ['bay', 'canh', 'canh', 'vui', 'cuoi', (m, t) => { m.rot = 8 }], chup: ['choai', 'chup', 'chup', 'tit', 'cuoi', (m, t) => { m.giua = [0, -40]; m.rot = S(t * 1.5) * 4 }], thiu: ['ngoi', 'om', 'om', 'ngu', 'cuoi', (m, t) => { m.rot = S(t * 1.1) * 3; m.dy = 6; m.q = S(t * 1.1) * 0.03 }],

  nangnhe: ['dung', 'doi', 'doi', 'vui', 'cuoi', (m, t) => { m.dy = -Math.abs(S(t * 3.6)) * 13; m.rot = S(t * 3.6) * 4 }],
}
TT.kevach = TT.ke; TT.ke = TT.keke; TT.yta = ['dung', 'xuoi', 'cam', 'cham', , (m, t) => { m.rot = 7 }]; TT.quat = TT.lau; TT.tuacay = TT.tua
delete TT.ke_; delete TT.daycay_; delete TT.keke
/* Thân riêng của vài vai: mực con thấp, mắt to; cụ mực hơi còng */
const THAN = { con: { h: 0.8, to: 1.25, n: 4 }, chapchung: { h: 0.8, to: 1.25, n: 4 }, chaynho: { h: 0.84, to: 1.2, n: 4 }, gia: { h: 0.93, w: 1.04 }, phinh: { w: 1.08 } }

/* ================= MỘT CON MỰC SỐNG ================= */
class Muc {
  /** o: x, y (chân), s (tỉ lệ), tt (tư thế), lat (1 quay phải, -1 quay trái), do: [{ten, do}] */
  constructor(parent, o) {
    const r = rand((o.seed ?? 7) * 101 + 3); r(); r()
    this.o = o = { w: 0.96 + r() * 0.14, h: 0.95 + r() * 0.08, fin: 0.96 + r() * 0.08, n: 5, to: 1, lat: 1, seed: 7, do: [], ...THAN[o.tt], ...o }
    this.tt = TT[o.tt] ?? TT.dung; if (!TT[o.tt]) (window.THIEU ??= new Set()).add('M.' + o.tt)
    this.g = el(parent, 'g', { class: 'm' }); this.back = el(this.g, 'g'); const id = 'm' + (Muc.so = (Muc.so ?? 0) + 1)
    this.vien = el(this.g, 'use', { href: '#' + id, stroke: 'var(--o)', 'stroke-width': f(11 / o.s), 'stroke-linejoin': 'round' })
    this.ink = el(this.g, 'g', { id, fill: 'var(--muc)' }); this.legs = Array.from({ length: o.n + 2 }, () => el(this.ink, 'path')); this.d = mantle(o); el(this.ink, 'path', { d: this.d })
    this.face = el(this.g, 'g', { fill: 'var(--nen)', stroke: 'var(--nen)', 'stroke-width': 2.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
    const ex = 12.5 * o.w, ey = -45 * o.h
    this.eyes = [-1, 1].map((s) => el(el(this.face, 'g', { transform: `translate(${s * ex + 0.4} ${ey + (s > 0 ? -0.7 : 0)}) scale(${o.to})` }), 'g'))
    this.mieng = el(this.face, 'path', { stroke: 'none' }); this.my = -32 * o.h
    this.front = el(this.g, 'g'); this.hold = el(this.g, 'g'); this.tr = el(this.g, 'g', { fill: 'var(--muc)', stroke: 'var(--nen)', 'stroke-width': 3.6, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }); this.trp = [el(this.tr, 'path'), el(this.tr, 'path')]
    this.cam = []; this.mon = []; this.giu = new Set()
    for (const { ten, do: d } of o.do) {
      if (DEO[ten]) { const [b = '', t = ''] = DEO[ten](o, -124 * o.h, d), nh = [b && el(this.back, 'g'), t && el(this.front, 'g')]; if (b) nh[0].innerHTML = b; if (t) nh[1].innerHTML = t; this.mon.push(nh.filter(Boolean)) }
      else { const g = el(this.hold, 'g'), treo = this.tt[2] === 'xach' && (ten in TREO || !CAM[ten]); g.innerHTML = camDo(ten, d, treo); this.cam.push([g, HAITREN.has(ten) ? 3 : HAITAY.has(ten) ? 2 : this.cam.some((c) => c[1] === 1) ? 0 : 1, this.mon.length, treo]); this.mon.push([g]) }
    }
    Object.assign(this, { q: 0, gx: 0, gy: 0, ph: o.seed * 1.7, dx: 0, dy: 0, rot: 0, jy: 0, vy: 0, moc: 1 }); this.look(this.tt[3] ?? 'cham')
  }
  look(m) { if (this.m === m) return; this.m = m; this.eyes.forEach((e, i) => { const s = i ? 1 : -1; e.innerHTML = (EYE[m] ?? EYE.cham)(-s); [...e.children].forEach((c) => c.setAttribute(c.tagName === 'circle' ? 'stroke' : 'fill', 'none')) }) }
  put(e, p, w0, w1, la) {
    const z = this.moc; if (z < 0.03) return e.setAttribute('d', '')
    if (z < 1) { p = p.slice(0, 3).map((q, j) => (j ? [p[0][0] + (q[0] - p[0][0]) * z, p[0][1] + (q[1] - p[0][1]) * z] : q)); w0 *= z; w1 *= z; la *= z }
    e.setAttribute('d', arm(p[0], p[1], p[2], w0, w1, la))
  }
  /** Vẽ ở thời điểm t. moc 0..1: mức mọc của tua, mắt, đồ khi vừa hoá từ nét chữ. */
  draw(t, ngoai = {}) {
    const o = this.o, [chan, tl, tr, , mieng, dien] = this.tt, z = this.moc
    Object.assign(this, { dx: 0, dy: 0, rot: 0, k: 1, ngang: 1, tay: null, gxp: 0, gyp: 0, lat: 1, mo: 1, chan: null, giua: null }); this.q = 0; dien?.(this, t)
    const b = S(t * (this.m === 'ngu' ? 1.2 : 1.8) + this.ph) * (this.m === 'ngu' ? 0.03 : 0.011), sx = o.lat * this.lat * o.s * (1 + this.q * 0.75 * z) * tron(1, this.k * this.ngang, z), sy = o.s * (1 - this.q * z + b) * tron(1, this.k, z)
    this.g.setAttribute('transform', `translate(${f(o.x + (this.dx * o.s * o.lat + (ngoai.dx ?? 0)) * z)} ${f(o.y + (this.dy * o.s + this.jy * o.s + (ngoai.dy ?? 0)) * z)}) rotate(${f((this.rot * o.lat + (ngoai.rot ?? 0)) * z)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`)
    this.g.style.opacity = this.mo * (ngoai.o ?? 1)
    const L = CHAN[this.chan ?? chan] ?? CHAN.dung
    for (let i = 0; i < o.n; i++) { const k = i - (o.n - 1) / 2; this.put(this.legs[i], L(k * (42 / o.n) * o.w, k, t + this.ph, i), 5.3, 3.9, 0) }
    ;[-1, 1].forEach((s, i) => {
      const q = s > 0 && this.tay ? this.tay : (TAY[s > 0 ? tr : tl] ?? TAY.xuoi)(s, t), x = q[3] ?? {}, p = q.slice(0, 3).map(([x, y]) => [x * o.w, y * (o.h * 0.6 + 0.4)])
      this.put(this.legs[o.n + i], x.t ? [p[0], p[0], p[0]] : p, x.t ? 0.1 : 3.5, x.t ? 0.1 : 2.6, x.t ? 0 : 2.3); if (x.t) this.put(this.trp[i], p, 3.8, 3, 2); else this.trp[i].setAttribute('d', '')
      for (const [g, w, j, treo] of this.cam) if (w === i || (w > 1 && i)) { const [hx, hy] = w === 2 ? this.giua ?? [0, -24] : w === 3 ? [0, -126 * o.h] : p[2]; g.setAttribute('transform', `translate(${f(hx)} ${f(hy)}) rotate(${f(w > 1 || treo ? 0 : x.g ?? 0)}) scale(${this.giu.has(j) ? 1 : z.toFixed(2)})`) }
    })
    const mm = MIENG[mieng]?.(t); this.mieng.setAttribute('d', mm && z > 0.5 ? (typeof mm === 'string' ? '' : mm[2] ? `M${-mm[0]} ${this.my - 1}H${mm[0]}Q${mm[0]} ${f(this.my + mm[1])} 0 ${f(this.my + mm[1])}Q${-mm[0]} ${f(this.my + mm[1])} ${-mm[0]} ${this.my - 1}Z` : `M${f(-mm[0])} ${f(this.my)}A${f(mm[0])} ${f(mm[1])} 0 1 1 ${f(mm[0])} ${f(this.my)}A${f(mm[0])} ${f(mm[1])} 0 1 1 ${f(-mm[0])} ${f(this.my)}Z`) : '')
    if (typeof mm === 'string' && z > 0.5) { if (!this.net) this.net = el(this.face, 'path', { fill: 'none', 'stroke-width': 2.4 }); this.net.setAttribute('transform', `translate(0 ${f(this.my + 1)})`); this.net.setAttribute('d', mm) } else this.net?.setAttribute('d', '')
    const lac = S(t * 0.7 + this.ph), gx = (this.gxp || (Math.abs(lac) > 0.5 ? Math.sign(lac) * 0.5 : 0) + 0.45) * 3 * (this.lat < 0 ? 1 : 1), gy = this.gyp * 3, chop = (t + this.ph) % 3.7 < 0.11 && (this.m === 'cham' || this.m === 'tron') ? 0.12 : 1
    this.eyes.forEach((e) => e.setAttribute('transform', `translate(${f(gx * z)} ${f(gy * z)}) scale(${z.toFixed(2)} ${(z * chop).toFixed(2)})`))
    this.vien.style.opacity = this.tr.style.opacity = z; this.mon.forEach((nh, j) => nh.forEach((g) => (g.style.opacity = this.giu.has(j) ? 1 : z)))
  }
}
/* Đồ cần cả hai tay ôm trước bụng */
const HAITAY = new Set(['sach', 'goi', 'boc', 'hop', 'con', 'banh', 'sang', 'goidau', 'dan', 'mayanh']), HAITREN = new Set(['gachchong', 'quata', 'bangron', 'vongkhong', 'bao', 'cup', 'ro'])
