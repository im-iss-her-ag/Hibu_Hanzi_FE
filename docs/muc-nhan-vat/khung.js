/* KHUNG: hình, chuyển động, biến hình. Không chứa nhân vật (nhan-vat.js) và không chứa cảnh (canh.js).
   Toạ độ riêng của một con mực: chân ở y = 0, chóp đầu ở y = -124 * h, nửa thân rộng 32 * w.
   Sân là ô vuông 1024 x 1024, cùng hệ với nét chữ. */
const NS = 'http://www.w3.org/2000/svg'
const S = Math.sin, C = Math.cos, PI = Math.PI
const f = (n) => Math.round(n * 10) / 10
const kep = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v)
const muot = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u))
const tron = (a, b, u) => a + (b - a) * u
/** Nở quá tay một chút rồi về đúng cỡ. */
const nay = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2.9 * (u - 1) ** 3 + 1.9 * (u - 1) ** 2)
const rand = (s) => () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296
const el = (p, tag, at = {}) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); p?.appendChild(e); return e }
let soId = 0
const maId = (t) => `${t}${++soId}`

/* ================= 1. HÌNH ================= */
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

/** Thân và vây là một miếng liền, hai bên lệch nhau một chút như cắt bằng tay (công thức của muc-chu.html). */
function mantle({ w = 1, h = 1, fin = 1, seed = 7 }) {
  const r = rand(seed * 7919), j = (k) => (r() - 0.5) * k
  const side = [[12, -118.5, 1], [23 * fin, -108, 1], [32 * fin, -96, 0.9], [32.5 * fin, -87.5, 0.8], [23.5, -82.5, 0.5], [26, -68, 1], [31.5, -48, 1], [30.5, -31, 1], [20, -20, 1]]
  const half = (s) => side.map(([x, y, k], i) => [s * x * w + j(i ? 1.7 : 0.5), y * h + j(i ? 1.7 : 0.5), k])
  return outline([[j(1.5), -124 * h, 1], ...half(1), [0, -18, 1], ...half(-1).reverse()])
}

/** Một đoạn tua: a tới c, uốn qua b. rong(t) là nửa bề dày ở vị trí t. Vẽ từ t0 tới t1, đầu tròn, hoặc cắt phẳng như gấu tay áo. */
function khucTua(a, b, c, rong, t0 = 0, t1 = 1, phang = 0) {
  const N = 9, L = [], R = []; let dx, dy, w, x, y
  for (let i = 0; i <= N; i++) {
    const t = t0 + ((t1 - t0) * i) / N, u = 1 - t
    x = u * u * a[0] + 2 * u * t * b[0] + t * t * c[0]; y = u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]
    dx = 2 * u * (b[0] - a[0]) + 2 * t * (c[0] - b[0]); dy = 2 * u * (b[1] - a[1]) + 2 * t * (c[1] - b[1]); const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d
    w = rong(t)
    L.push([x - dy * w, y + dx * w]); R.unshift([x + dy * w, y - dx * w])
  }
  if (phang) return `M${[...L, ...R].map((q) => `${f(q[0])} ${f(q[1])}`).join('L')}Z`
  const cap = [-0.7, 0, 0.7].map((k) => [x + (dx * C(k * 1.5) + dy * S(k * 1.5)) * w, y + (dy * C(k * 1.5) - dx * S(k * 1.5)) * w])
  return outline([...L, ...cap, ...R])
}
/** Tay mực: thon dần, ngọn xoè thành bàn tay hình lá. */
const rongTay = (w0, w1, la) => (t) => w0 + (w1 - w0) * t + Math.exp(-(((t - 0.92) / 0.16) ** 2)) * la

/* ================= 2. ĐỘNG TÁC =================
   Mỗi động tác là một hàm (p, u, e, v): sửa tư thế p, u là số giây đã trôi từ lúc động tác bắt đầu.
   Tất cả chỉ phụ thuộc thời gian, nên kéo tới kéo lui hay chụp lại lúc nào cũng ra đúng khung hình ấy. */
const phia = (t) => (t === 'T' ? -1 : 1)
/** Nhấp nháy đỏ: dùng cho món 'sang', để chỉ vào đúng phần mang nghĩa (rễ, đuôi, sừng…). Từ giây a tới giây b, mỗi nhịp 0,9 giây, giữ đỏ lâu hơn tắt. */
const nhapDo = (a, b) => (t) => (t < a || t > b ? 0 : kep(0.5 + 0.95 * S(((t - a) / 0.9) * 2 * PI - PI / 2) + 0.2) * kep((b - t) / 0.2))
/** Tư thế tay: c là chỗ bàn tay (theo toạ độ riêng), k là độ gập khuỷu, tr: vẽ trước thân, dai: chiều dài tay. */
const THE_TAY = {
  nghi: (s) => ({ c: [s * 40, -14], k: 1 }),
  ep: (s) => ({ c: [s * 33, -11], k: 0.7 }),
  xoe: (s) => ({ c: [s * 52, -25], k: 0.9 }),
  gio: (s) => ({ c: [s * 50, -86], k: 1 }),
  cam: (s) => ({ c: [s * 45, -46], k: 1 }),
  keo: (s) => ({ c: [s * 53, -36], k: 0.9 }),
  keothap: (s) => ({ c: [s * 48, -17], k: 0.9 }),
  chong: (s) => ({ c: [s * 46, -34], k: 0.8 }),
  hong: (s) => ({ c: [s * 29, -24], k: 1.5, dai: 58 }),
  chi: (s) => ({ c: [s * 66, -50], k: 0.35 }),
  chitay: (s) => ({ c: [s * 61, -63], k: 0.55, chi: 1 }),
  chixuong: (s) => ({ c: [s * 57, -24], k: 0.45, chi: 1 }),
  nguc: (s) => ({ c: [s * 5, -34], k: 1.25, dai: 52, tr: 1 }),
}
const phaTay = (a, b, u) => (u >= 1 ? b : u <= 0 ? a : { c: [tron(a.c[0], b.c[0], u), tron(a.c[1], b.c[1], u)], k: tron(a.k ?? 1, b.k ?? 1, u), dai: tron(a.dai ?? 44, b.dai ?? 44, u), tr: u > 0.5 ? b.tr : a.tr, tre: tron(a.tre ?? 0, b.tre ?? 0, u), chi: tron(a.chi ?? 0, b.chi ?? 0, u) })

const VIEC = {
  /** nhìn sang ai: tên vai, 'ta' (người xem), hoặc một hướng trong NHIN. Đầu nghiêng theo mắt một chút. */
  nhin(p, u, e, v) { const [x, y] = v.huong(e.a[0]), z = muot(u / 0.26); p.gx = tron(p.gx, x, z); p.gy = tron(p.gy, y, z); p.nhinRot = tron(p.nhinRot, x * 3.2, muot((u - 0.05) / 0.42)); chop(p, u - 0.02, 0.17) },
  chop(p, u) { chop(p, u, 0.16) },
  /** đổi mắt trong một lúc: 'vui', 'tron', 'ngu', và các nét mặt mạnh ở bảng MAT ('buon', 'gian', 'chat', 'tim'…) */
  mat(p, u, e) { if (u < (e.a[1] ?? 1)) p.mat = e.a[0] },
  /** đưa tay sang một tư thế và giữ nguyên. a = [phía, tên tư thế, giây] */
  tay(p, u, e) { const s = phia(e.a[0]), d = e.a[2] ?? 0.4, q = typeof e.a[1] === 'string' ? THE_TAY[e.a[1]](s) : e.a[1], da = S(kep(u / 0.16) * PI) * 4; const r = phaTay(p.tay[e.a[0]], q, nay((u - 0.1) / d)); p.tay[e.a[0]] = da ? { ...r, c: [r.c[0], r.c[1] + da] } : r },
  /** vẫy: lấy đà hạ xuống, giơ lên quá tay, n nhịp, hạ xuống. a = [phía, số nhịp, tầm cao] */
  vay(p, u, e) {
    const s = phia(e.a[0]), n = e.a[1] ?? 3, cao = e.a[2] ?? 1, N = 0.5, len = 0.16, tu = len + 0.3, xuong = tu + n * N, het = xuong + 0.46; if (u >= het) return
    const cu = p.tay[e.a[0]], z = u < xuong ? nay((u - len) / 0.36) : 1 - muot((u - xuong) / 0.44), g = kep((u - tu) / 0.14) * kep((xuong + 0.1 - u) / 0.2), o = ((u - tu) / N) * 2 * PI
    const g0 = p.vayGoc ?? [50, -88], dich = { c: [s * (g0[0] + S(o) * 10.5 * g), g0[1] * cao + (C(o * 2) * 1.8 + Math.abs(S(o)) * 2.6) * g], k: 0.95, dai: 58, tre: s * S(o - 0.9) * 4.6 * g }
    const da = u < len ? S((u / len) * PI) * 5 : 0, r = phaTay(cu, dich, z)
    p.tay[e.a[0]] = da ? { ...r, c: [r.c[0] - s * da * 0.4, r.c[1] + da] } : r
    p.rot += (-s * 2.2 * z + s * S(o - 0.5) * 1.1 * g) ; p.q += da * 0.008 - S(kep((u - len) / 0.42) * PI) * 0.035 + Math.max(0, S(o * 2 - 0.6)) * 0.01 * g
  },
  /** chỉ sang bên: đưa tay ra, chọc nhẹ hai cái cho người xem để ý, giữ, rồi hạ. a = [phía, giữ bao lâu] */
  chi(p, u, e) {
    const s = phia(e.a[0]), giu = e.a[1] ?? 3, z = u < giu ? nay((u - 0.12) / 0.34) : 1 - muot((u - giu) / 0.42), da = S(kep(u / 0.14) * PI) * 4, n = (u - 0.62) / 0.42, choc = n > 0 && n < 2 ? S(n * PI) ** 2 : 0; if (u > giu + 0.45) return
    const r = phaTay(p.tay[e.a[0]], THE_TAY.chitay(s), z); p.tay[e.a[0]] = { ...r, c: [r.c[0] + s * choc * 7 - s * da * 0.6, r.c[1] + da + S(u * 2.1) * 1.2 * z] }; p.rot += s * (1.6 * z + choc * 1.4)
  },
  /** nhảy: nhún xuống lấy đà rồi bật. a = [số lần, cao] */
  nhay(p, u, e) {
    const n = e.a[0] ?? 1, h = e.a[1] ?? 22, da = 0.2, bay = 0.44, mot = da + bay, i = Math.floor(u / mot); if (i >= n) { const r = u - n * mot; p.q += 0.12 * Math.exp(-r * 9) * C(r * 20); return }
    const r = u - i * mot; if (r < da) p.q += (i ? tron(0.12, 0.1, r / da) : 0.13) * S(((i ? 0.25 + 0.75 * (r / da) : r / da)) * PI)
    else { const k = (r - da) / bay; p.dy -= S(k * PI) * h; p.q -= 0.07 * (1 - Math.abs(k * 2 - 1)) + (k < 0.2 ? 0.04 : 0); p.bong = S(k * PI) }
  },
  /** nhún người một cái (đáp lời, hưởng ứng) */
  nhun(p, u, e) { if (u < 0.9) { const k = e.a[0] ?? 1; p.q += k * 0.075 * Math.exp(-u * 4) * S(u * 15) } },
  gat(p, u, e) { const d = 0.62; if (u < d) { const z = S((u / d) * PI); p.q += z * 0.045; p.gy = tron(p.gy, 0.9, z); p.rot += z * (e.a[0] ?? 0) * 2.5 } },
  /** cúi chào: a = [phía, góc, giữ bao lâu] */
  cui(p, u, e) { const s = phia(e.a[0]), g = e.a[1] ?? 24, giu = e.a[2] ?? 0.5, z = u < 0.5 ? muot(u / 0.5) : u < 0.5 + giu ? 1 : 1 - muot((u - 0.5 - giu) / 0.55); p.rot += (s * g * z) - (u < 0.14 ? s * S((u / 0.14) * PI) * 2 : 0); p.gy = tron(p.gy, 0.9, z); if (z > 0.6 && !p.mat) p.mat = 'ngu' },
  /** nghiêng đầu hẳn sang một bên. a = [độ, giây] */
  nghieng(p, u, e) { const d = e.a[1] ?? 1; if (u < d + 0.4) p.rot += e.a[0] * nay(u / 0.35) * (1 - muot((u - d) / 0.4)) },
  /** nghiêng riêng cái mặt, thân đứng yên (chó tò mò). a = [độ, giây] */
  nghengdau(p, u, e) { const d = e.a[1] ?? 1; if (u < d + 0.35) p.dau += e.a[0] * nay(u / 0.3) * (1 - muot((u - d) / 0.35)) },
  giatminh(p, u) { if (u < 0.8) { p.dy -= S(kep(u / 0.24) * PI) * 9; p.q -= 0.08 * Math.exp(-u * 7) * C(u * 18); if (u < 0.6) p.mat = 'tron' } },
  /** nói: miệng không có, nên người nhún nhẹ theo từng tiếng. a = [câu, giữ bao lâu] */
  noi(p, u, e) { const tu = e.tu ?? 4, r = u - 0.22; if (r > 0 && r < tu * 0.17 + 0.1) p.q += Math.max(0, S((r / 0.17) * PI)) * 0.022 },
}
function chop(p, u, d) { if (u > 0 && u < d) p.nham = Math.max(p.nham, S((u / d) * PI)) }

/* ================= 3. MỘT CON MỰC ================= */
const MAT = { cham: '<circle r="2.9"/>', tron: '<circle r="4.2"/>', vui: '<path d="M-4.4 1.7Q0-4.4 4.4 1.7"/>', ngu: '<path d="M-4.2-.4Q0 3 4.2-.4"/>' }
/** Mắt cho nét mặt mạnh. Mỗi hình tự mang màu, s: -1 mắt trái, 1 mắt phải. Dùng như 'vui': '2 muc mat buon 3'. */
Object.assign(MAT, (() => {
  const net = (d) => `<path d="${d}" fill="none"/>`, dac = (d, m = 'var(--mat)') => `<path d="${d}" fill="${m}" stroke="none"/>`, cham = (r, m = 'var(--mat)', x = 0, y = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${m}" stroke="none"/>`, q = (s) => (s > 0 ? 1 : 0)
  const oc = Array.from({ length: 30 }, (_, i) => { const a = i * 0.46, r = 0.4 + i * 0.18; return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}` }).join('L')
  const sao = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 2.7 : 6.2; return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}` }).join('L')
  return {
    chat: (s) => net(`M${s * 3.8}-3.600L${-s * 3.4} 0L${s * 3.8} 3.600`), // nhắm chặt: > <
    buon: (s) => dac(`M${-s * 3.9}-2.800L${s * 4.1} .600A4.300 4.300 0 0 ${q(s)} ${-s * 3.9}-2.800Z`), // mí sụp ra ngoài
    gian: (s) => dac(`M${-s * 4} 1L${s * 4}-2.600A4.300 4.300 0 0 ${q(s)} ${-s * 4} 1Z`), // mí xếch vào trong
    lo: () => dac('M-4.300-.800H4.300A4.300 4.300 0 0 1-4.300-.800Z'), // lờ đờ, chán
    do: () => net('M-4 0H4'), // đơ ra: một gạch ngang
    long: () => cham(5.4) + cham(1.8, 'var(--muc)', -1.7, -1.8) + cham(1, 'var(--muc)', 1.9, 1.7), // to, long lanh, rưng rưng
    hoang: () => cham(5.4) + cham(1.35, 'var(--muc)'), // mở trừng, con ngươi bé tí
    tim: () => dac('M0 5.400C-8.200-.600-6.500-6.200-3-6C-1.200-5.900 0-4.400 0-3.500C0-4.400 1.200-5.900 3-6C6.500-6.200 8.200-.600 0 5.400Z', '#e5493c'),
    sao: () => dac(`M${sao}Z`, '#f3bf3f'),
    xoay: () => net('M' + oc).replace('<path', '<path stroke-width="1.700"'), // chóng mặt, say; tự quay
    lua: () => dac('M0 5.500C-6 5.500-6.500 0-3.600-2.800C-3.200-1.200-2.200-.900-1.800-1.500C-2.400-4.500-.600-6.800 1-8C.900-5.600 4.800-3.500 4.900 1C4.900 3.800 3 5.500 0 5.500Z', '#e8622c') + dac('M0 4.600C-3 4.600-3 1.800-1.400.200C-.400 1 .500.200.400-1.600C2.200-.400 2.800 1 2.600 2.500C2.400 3.900 1.400 4.600 0 4.600Z', '#f6c445'), // bốc lửa; tự bập bùng
    xx: () => net('M-3.300-3.300L3.300 3.300M3.300-3.300L-3.300 3.300'), // ngất
    nhayT: (s) => (s < 0 ? net('M-4.400 1.700Q0-4.400 4.400 1.700') : cham(2.9)), nhayP: (s) => (s > 0 ? net('M-4.400 1.700Q0-4.400 4.400 1.700') : cham(2.9)), // nháy một bên
    motT: (s) => (s < 0 ? net('M-3.800-3.600L3.400 0L-3.800 3.600') : dac('M-4.300-.800H4.300A4.300 4.300 0 0 1-4.300-.800Z')), // một mắt nhắm tịt, một mắt he hé (chua, đau)
  }
})())
/** Lò xo tắt dần, dùng cho tóc, nơ, cà vạt lắc theo trễ một nhịp. */
const loXo = (o, dich, w, z, dt) => { o.v += (-(w * w) * (o.x - dich) - 2 * z * w * o.v) * dt; o.x += o.v * dt }

class Muc {
  /** ten: khoá trong NHAN_VAT, kieu: 'do' (Một món đỏ) hoặc 'mau' (Khối màu), o: { x, y, lon, them } với lon là số đơn vị sân cho một đơn vị của Mực bố */
  constructor(cha, ten, kieu, o) {
    const d = (this.d = NHAN_VAT[ten]), { w = 1, h = 1, n = 5 } = d.than
    Object.assign(this, { o, ten, kieu, n, w, h, x: o.x, y: o.y, s: (o.lon * d.cao) / h, ph: (d.than.seed ?? 7) * 1.7, D: d.than.D ?? mantle(d.than), lo: null, tam: d.than.tam ?? -62 * h })
    this.g = el(cha, 'g', { class: 'm' })
    const mau = o.mau ?? d.mau; this.mau = typeof mau === 'object' ? mau[kieu] : mau; if (this.mau) this.g.style.setProperty('--muc', this.mau)
    const mm = typeof d.mauMat === 'object' ? d.mauMat[kieu] : d.mauMat; if (mm) this.g.style.setProperty('--mat', mm)
    const lop = (n) => el(this.g, 'g', n ? { class: n } : {})
    this.gVien = lop(); this.bong = el(this.g, 'ellipse', { class: 'dat' }); this.gSau = lop(); this.ink = el(this.g, 'g', { fill: 'var(--muc)' })
    const idc = maId('c'); el(el(this.g, 'clipPath', { id: idc }), 'path', { d: this.D, transform: `translate(0 ${-66 * h}) scale(1.024 1.014) translate(0 ${66 * h})` })
    const duoi = d.tay === false ? {} : d.tayTruoc ? null : this.taoTay(this.ink)
    this.chan = Array.from({ length: n }, () => el(this.ink, 'path')); this.than = el(this.ink, 'path', { d: this.D })
    this.gAo = el(this.g, 'g', { 'clip-path': `url(#${idc})` }); this.gThan = lop(); this.tay = duoi ?? this.taoTay(this.g)
    this.gMat = lop(); this.matG = el(this.gMat, 'g', { fill: 'var(--mat)', stroke: 'var(--mat)', 'stroke-width': 2.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
    const m = (this.m = { x: 11.5, y: -62, to: 1, giua: 0, ...d.mat }); this.mat = [-1, 1].map((s) => el(el(this.matG, 'g', { transform: `translate(${f(m.giua + s * m.x + 0.3)} ${f(m.y + (s > 0 ? -0.6 : 0))}) scale(${m.to})` }), 'g'))
    this.gTruoc = lop(); this.tayTr = el(this.g, 'g', { stroke: 'var(--giay)', 'stroke-width': f(9 / this.s), 'stroke-linejoin': 'round', 'paint-order': 'stroke' }); this.gCam = lop()
    // Món đồ
    const cho = { sau: this.gSau, ao: this.gAo, than: this.gThan, mat: this.gMat, truoc: this.gTruoc, cam: this.gCam }
    this.mon = [...d.mon(kieu, { w, h }), ...(o.them ?? []).flatMap((q) => { const [ten, ...a] = q.split(' '); return DO_THEM[ten](kieu, ...a) })].map((q) => {
      const g = el(cho[q.lop ?? 'truoc'], 'g', { id: maId('i') }); g.innerHTML = q.ve; if (q.lop === 'mat' && q.duoiMat) this.gMat.insertBefore(g, this.matG)
      if (q.vien) this.themVien(g); return { goc: [0, 0], ...q, g }
    })
    const so = [...new Set(this.mon.map((q) => q.thu ?? 0))].sort((a, b) => a - b); for (const q of this.mon) q.i = so.indexOf(q.thu ?? 0)
    this.soMon = so.length
    for (const e of [...this.chan, this.than]) { e.id = maId('v'); this.themVien(e) }
    for (const t of Object.values(this.tay)) for (const e of [t.da, t.ao]) if (e) { e.id = maId('v'); this.themVien(e) }
    this.nhin('cham')
  }
  themVien(e) { el(this.gVien, 'use', { href: '#' + e.id, stroke: 'var(--giay)', 'stroke-width': f(13 / this.s), 'stroke-linejoin': 'round' }) }
  taoTay(cha) { const a = this.d.tay?.[this.kieu]; return Object.fromEntries(['T', 'P'].map((k) => { const g = el(cha, 'g'); return [k, { g, da: el(g, 'path', { fill: a?.da ?? 'var(--muc)' }), ao: a?.ao ? el(g, 'path', { fill: a.ao }) : null, vien: a?.cuon ? el(g, 'path', { fill: a.cuon }) : null }] })) }
  nhin(m) { if (this.kmat === m) return; this.kmat = m; const h = MAT[m]; this.mat.forEach((e, i) => { if (typeof h === 'function') { e.innerHTML = h(i ? 1 : -1); return } e.innerHTML = h; e.firstChild.setAttribute(m === 'cham' || m === 'tron' ? 'stroke' : 'fill', 'none') }) }

  /** Tư thế nghỉ: điểm xuất phát của mọi khung hình. */
  the() { const v = { ...this.d.tuThe, ...this.o.the }; return { dx: 0, dy: 0, rot: 0, q: 0, gx: 0, gy: 0, nhinRot: 0, nham: 0, mat: null, bong: 0, dau: 0, xoay: 0, dat: 1, chan: null, hien: this.o.rieng ? 0 : 1, mo: 1, vayGoc: this.d.vayGoc, tay: { T: THE_TAY[v.T ?? 'nghi'](-1), P: THE_TAY[v.P ?? 'nghi'](1) } } }
  /** Ma trận từ toạ độ riêng ra sân. */
  maTran(p) {
    const g = ((p.rot + p.nhinRot) * PI) / 180, c = C(g), s = S(g), S0 = this.s * (p.hien || 0.001), sx = S0 * (1 + p.q * 0.8), sy = S0 * (1 - p.q), k = Math.tan(((this.d.xien ?? 0) * PI) / 180)
    const m = [c * sx, s * sx, (c * k * sx) - s * sy, (s * k * sx) + c * sy, this.x + p.dx * this.s, this.y + p.dy * this.s]; if (!p.xoay) return m
    const a = (p.xoay * PI) / 180, C1 = C(a), S1 = S(a), y = this.tam, X = S1 * y, Y = y - C1 * y // quay quanh giữa thân [0, y]
    return [m[0] * C1 + m[2] * S1, m[1] * C1 + m[3] * S1, m[2] * C1 - m[0] * S1, m[3] * C1 - m[1] * S1, m[0] * X + m[2] * Y + m[4], m[1] * X + m[3] * Y + m[5]]
  }
  raSan(p, [x, y]) { const m = this.maTran(p); return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]] }
  vaoRieng(p, [X, Y]) { const m = this.maTran(p), d = m[0] * m[3] - m[1] * m[2], x = X - m[4], y = Y - m[5]; return [(m[3] * x - m[2] * y) / d, (m[0] * y - m[1] * x) / d] }

  /** Vẽ một khung hình. z(i): độ bung của món thứ i. moc: tay chân đã mọc tới đâu. mo: mắt đã mở tới đâu. t: giờ thở. */
  ve(p, { z = () => 1, moc = 1, mo = 1, t = 0, tho = 1, than = 1, dat = 1, lac = [0, 0] } = {}) {
    const nhip = S(t * 1.9 + this.ph) * 0.011 * tho; p = { ...p, q: p.q - nhip }
    this.g.setAttribute('transform', `matrix(${this.maTran(p).map((v) => v.toFixed(3)).join(' ')})`)
    this.than.style.display = than ? '' : 'none'; this.g.style.opacity = p.mo < 1 ? f(p.mo * 10) / 10 : ''
    const { w, n, m: m0 } = this, bay = kep(p.bong)
    for (let i = 0; i < n; i++) {
      const k = i - (n - 1) / 2, x = k * (42 / n) * w, a = [x, -30], b = [x * 1.06, -14], c = [x * 1.3 + S(t * 1.3 + i + this.ph) * 0.8 * tho, -4.4 - Math.abs(k) * 0.8]
      if (bay) { c[0] += (x * 0.8 - c[0]) * bay; c[1] += 9 * bay }
      if (p.chan) { const q = p.chan(i, c); b[0] += (q[0] - c[0]) * 0.45; c[0] = q[0]; c[1] = q[1] }
      this.tua(this.chan[i], a, b, c, 5.3, 3.9, 0, moc)
    }
    const va = this.d.vai ?? [21, -38]
    for (const k in this.tay) {
      const s = phia(k), q = p.tay[k], a = [s * va[0] * w, va[1]], c = [q.c[0], q.c[1]]; if (q.nghi !== false && !q.dich && Math.abs(c[1] + 14) < 6) c[0] += S(t * 1.4 + s + this.ph) * 1.2 * tho
      const dx = c[0] - a[0], dy = c[1] - a[1], d = Math.hypot(dx, dy) || 1, L = Math.max(q.dai ?? 44, d * 1.045), cung = Math.sqrt(L * L - d * d) / 2
      let nx = -dy / d, ny = dx / d; if (nx * s + ny * 0.3 < 0) { nx = -nx; ny = -ny }
      const b = [(a[0] + c[0]) / 2 + nx * cung * 1.35 * (q.k ?? 1) + (q.tre ?? 0), (a[1] + c[1]) / 2 + ny * cung * 1.35 * (q.k ?? 1)]
      this.canhTay(k, a, b, c, moc, z, q); q.a = a; q.b = b; q.o = c
    }
    // Mặt: mắt đi trước, kính, râu, nếp nhăn theo sau, nên trông như quay đầu.
    const gx = p.gx * 6.8, gy = p.gy * 6.4, nh = mo * (1 - 0.9 * p.nham)
    this.nhin(p.mat ?? 'cham'); this.matG.setAttribute('transform', `translate(${f(gx)} ${f(gy)})`)
    this.mat.forEach((e, i) => { e.setAttribute('transform', `scale(${mo.toFixed(2)} ${nh.toFixed(2)})`); if (this.kmat === 'xoay') e.firstChild.setAttribute('transform', `rotate(${f(-t * 260)})`); else if (this.kmat === 'lua') for (const [j, c] of [...e.children].entries()) c.setAttribute('transform', `translate(0 5.500) scale(${f((1 + 0.06 * S(t * 23 + i + j)) * 100) / 100} ${f((1 + 0.13 * S(t * 17 + i * 2 + j * 1.5)) * 100) / 100}) translate(0 -5.500)`) })
    if (p.dau || this.daNghieng) { this.daNghieng = p.dau; this.gMat.setAttribute('transform', `rotate(${f(p.dau)} ${m0.giua} ${m0.y})`) }
    for (const q of this.mon) {
      const k = q.san ? (than ? 1 : 0) : z(q.i); q.g.style.display = k > 0.004 ? '' : 'none'; if (k <= 0.004) continue
      const [x, y] = q.goc, theo = q.theo ?? (q.lop === 'mat' ? 0.8 : 0); let T = theo ? `translate(${f(gx * theo)} ${f(gy * theo)}) ` : '', goc = q.goc
      if (q.tay) { const c = p.tay[q.tay].o; T += `translate(${f(c[0])} ${f(c[1])}) `; goc = [0, 0] }
      const xo = (q.lac ? kep(lac[0] * q.lac, -26, 26) : 0) + (q.ve2 ? q.ve2(t) * tho : 0), xi = q.xien ? kep(lac[0] * q.xien, -18, 18) : 0, dai = q.dai ? 1 + kep(lac[1] * q.dai, -0.16, 0.16) : 1
      if (k !== 1 || xo || xi || dai !== 1) T += `translate(${f(goc[0])} ${f(goc[1])}) ${xo ? `rotate(${xo.toFixed(2)}) ` : ''}${xi ? `skewX(${xi.toFixed(2)}) ` : ''}scale(${(k * (2 - dai)).toFixed(3)} ${(k * dai).toFixed(3)}) translate(${f(-goc[0])} ${f(-goc[1])})`
      if (q.dong) T += q.dong(t, tho); if (q.sang) q.g.style.opacity = f(q.sang(t) * 100) / 100; q.song?.(q.g, t, tho)
      q.g.setAttribute('transform', T)
    }
    this.gVien.style.opacity = kep(moc * 1.5 - 0.5)
    const r = 37 * w * (1 - bay * 0.3); this.bong.setAttribute('rx', f(r)); this.bong.setAttribute('ry', f(r * 0.13)); this.bong.setAttribute('transform', `${p.xoay ? `rotate(${f(-p.xoay)} 0 ${f(this.tam)}) ` : ''}rotate(${f(-p.rot - p.nhinRot)}) translate(0 ${f(0.5 - p.dy / (1 - p.q))})`); this.bong.style.opacity = dat * p.dat
  }
  tua(e, a, b, c, w0, w1, la, z) {
    if (z < 0.03) return e.setAttribute('d', ''); const m = (q) => [a[0] + (q[0] - a[0]) * z, a[1] + (q[1] - a[1]) * z], y = Math.min(1, z * 1.4)
    e.setAttribute('d', khucTua(a, m(b), m(c), rongTay(w0 * y, w1 * y, la * y)))
  }
  canhTay(k, a, b, c, moc, z, { tr: truoc, chi = 0 }) {
    const t = this.tay[k], cha = truoc ? this.tayTr : t.g; if (t.da.parentNode !== cha) for (const e of [t.da, t.ao, t.vien]) if (e) cha.append(e)
    this.tua(t.da, a, b, c, 3.7, 2.7 - chi * 0.7, 2.5 - chi * 1.3, moc)
    if (!t.ao) return; const o = this.d.tay[this.kieu], u = z(this.mon.find((q) => q.lop === 'ao' || q.lop === 'than')?.i ?? 0), ab = Math.hypot(b[0] - a[0], b[1] - a[1]), bc = Math.hypot(c[0] - b[0], c[1] - b[1]), dai = (ab + bc + Math.hypot(c[0] - a[0], c[1] - a[1])) / 2, toi = kep(o.ngan ? o.ngan / dai : 1 - 16 / dai, 0.2, 0.8)
    if (u < 0.02) { t.ao.setAttribute('d', ''); t.vien?.setAttribute('d', ''); return }
    const r = (x) => (o.rong ?? [5.2, 4.8])[0] + ((o.rong ?? [5.2, 4.8])[1] - (o.rong ?? [5.2, 4.8])[0]) * (x / toi)
    t.ao.setAttribute('d', khucTua(a, b, c, r, 0, toi * Math.min(1.08, u), 1))
    t.vien?.setAttribute('d', u > 0.9 ? khucTua(a, b, c, r, toi - 0.01, toi + 3.6 / dai, 1) : '')
  }
  /** Cho lò xo chạy thêm dt giây theo tư thế p, trả về [lắc ngang, lắc dọc] theo đơn vị của mực. */
  lacTheo(p, dt) {
    const X = p.dx + (((p.rot + p.nhinRot) * PI) / 180) * 100, Y = p.dy + p.q * 90, o = (this.lo ??= { a: { x: X, v: 0 }, b: { x: Y, v: 0 } })
    for (let i = 0; i < 2; i++) { loXo(o.a, X, 13, 0.2, dt / 2); loXo(o.b, Y, 17, 0.24, dt / 2) } return [o.a.x - X, o.b.x - Y]
  }
}

/* ================= 4. DIỄN: từ kịch bản ra tư thế ================= */
const NHIN = { xuong: [0, 1], len: [0, -1], trai: [-1, 0], phai: [1, 0], keo: [0.75, 0.35] }
/** Một vai: con mực và danh sách động tác của nó, đã xếp theo giờ. */
class Vai {
  constructor(m, nhip, cacVai, chuoi = []) { this.m = m; this.chuoi = chuoi; this.hoa = chuoi[0]; this.nhip = nhip.sort((a, b) => a.t - b.t); this.cac = cacVai; const r = rand(m.ph * 1000 + 11); this.chopTu = []; for (let t = 1 + r() * 1.6; t < 90; t += 2 + r() * 2.2) this.chopTu.push(t) }
  /** Nhân vật đang đóng vai này ở giây ta. */
  ai(ta) { let m = this.m; for (const h of this.chuoi) if (ta >= h.t + h.giay / 2) m = h.m; return m }
  huong(a) {
    if (a === 'ta') return [0, 0]; if (NHIN[a]) return NHIN[a]; const v = this.cac[a]; if (!v) throw new Error('Không có vai ' + a)
    const A = this.m, B = v.m, x = B.x - A.x, y = B.y + B.m.y * B.s - (A.y + A.m.y * A.s), d = Math.hypot(x, y) || 1; return [x / d, (y / d) * 1.15]
  }
  tinh(ta) {
    const p = this.ai(ta).the(); if (this.ngo) { p.gx = this.ngo[0]; p.gy = this.ngo[1]; p.nhinRot = this.ngo[0] * 2 }
    for (const e of this.nhip) if (ta >= e.t) VIEC[e.viec](p, ta - e.t, e, this)
    if (!this.nhip.some((e) => e.viec === 'nhin' && Math.abs(ta - e.t) < 0.5) && !p.mat) for (const t of this.chopTu) chop(p, (ta % 88) - t, 0.15)
    return p
  }
}

/* ================= 5. BIẾN HÌNH: nét chữ chảy thành thân mực ================= */
const MAU = 96
/** Duỗi đường SVG (chỉ M L Q C Z) thành dãy điểm. */
const duoi = (d) => {
  const T = d.match(/[A-Za-z]|-?\d*\.?\d+/g), R = []; let i = 0, x = 0, y = 0, c = ''; const n = () => +T[i++], di = (a, b) => { R.push([a, b]); x = a; y = b }
  while (i < T.length) {
    if (/[A-Za-z]/.test(T[i])) c = T[i++]; const px = x, py = y
    if (c === 'M' || c === 'L') di(n(), n())
    else if (c === 'Q') { const a = n(), b = n(), e = n(), h = n(); for (let k = 1; k <= 8; k++) { const t = k / 8, u = 1 - t; di(u * u * px + 2 * u * t * a + t * t * e, u * u * py + 2 * u * t * b + t * t * h) } }
    else if (c === 'C') { const a = n(), b = n(), e = n(), h = n(), m = n(), o = n(); for (let k = 1; k <= 10; k++) { const t = k / 10, u = 1 - t; di(u * u * u * px + 3 * u * u * t * a + 3 * u * t * t * e + t * t * t * m, u * u * u * py + 3 * u * u * t * b + 3 * u * t * t * h + t * t * t * o) } }
    else if (c !== 'Z') throw new Error('Đường lạ: ' + c)
  }
  return R
}
/** MAU điểm cách đều nhau dọc theo viền. */
const chiaDeu = (q) => {
  q = [...q, q[0]]; const L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]))
  const tong = L.at(-1) || 1; let j = 1
  return Array.from({ length: MAU }, (_, i) => { const m = (i / MAU) * tong; while (j < q.length - 1 && L[j] < m) j++; const u = (m - L[j - 1]) / (L[j] - L[j - 1] || 1); return [tron(q[j - 1][0], q[j][0], u), tron(q[j - 1][1], q[j][1], u)] })
}
const dienTich = (q) => { let s = 0; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; s += a[0] * b[1] - b[0] * a[1] } return s / 2 }
const trongTam = (q) => { let s = 0, x = 0, y = 0; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], k = a[0] * b[1] - b[0] * a[1]; s += k; x += (a[0] + b[0]) * k; y += (a[1] + b[1]) * k } return Math.abs(s) < 1e-6 ? q[0] : [x / (3 * s), y / (3 * s)] }
/** Phần của đa giác nằm gần a hơn b. */
const catNua = (q, a, b) => {
  const nx = b[0] - a[0], ny = b[1] - a[1], c = (nx * (a[0] + b[0]) + ny * (a[1] + b[1])) / 2, k = (p) => nx * p[0] + ny * p[1] - c, R = []
  for (let i = 0; i < q.length; i++) { const p = q[i], r = q[(i + 1) % q.length], u = k(p), v = k(r); if (u <= 0) R.push(p); if (u * v < 0) { const t = u / (u - v); R.push([tron(p[0], r[0], t), tron(p[1], r[1], t)]) } }
  return R
}
/** Cắt đa giác thành các mảng quanh những hạt cho trước, dồn hạt dần cho các mảng to gần bằng nhau. */
const catMang = (q, hat) => {
  let H = hat.map((p, i) => [p[0] + S(i * 7.3) * 0.9, p[1] + C(i * 5.1) * 0.9]), O
  for (let v = 0; v < 9; v++) { O = H.map((a, i) => H.reduce((r, b, j) => (i === j || r.length < 3 ? r : catNua(r, a, b)), q)); if (v < 8) H = O.map((o, i) => (o.length > 2 ? trongTam(o) : [tron(H[i][0], trongTam(q)[0], 0.5), tron(H[i][1], trongTam(q)[1], 0.5)])) }
  return O.map((o) => (o.length > 2 ? o : q))
}
/** Bản tròn trịa của một viền (tâm ở 0,0): vuốt mềm các góc rồi phóng lại cho đủ mực. */
const tronBot = (q) => { let r = q; for (let v = 0; v < 3; v++) r = r.map((_, i) => { let x = 0, y = 0; for (let k = -5; k <= 5; k++) { const p = r[(i + k + MAU) % MAU]; x += p[0]; y += p[1] } return [x / 11, y / 11] }); const k = Math.min(1.7, Math.sqrt(Math.abs(dienTich(q)) / (Math.abs(dienTich(r)) || 1))); return r.map((p) => [p[0] * k, p[1] * k]) }
/** Khớp hai viền: chọn điểm bắt đầu và góc quay để mảng mực xoay cả khối thay vì tự xoắn. */
const khopVien = (A, Q) => {
  if (dienTich(A) * dienTich(Q) < 0) Q = Q.slice().reverse(); const a = trongTam(A), b = trongTam(Q); let best = -1 / 0, r = 0, goc = 0
  for (let k = 0; k < MAU; k += 3) { let re = 0, im = 0; for (let i = 0; i < MAU; i += 4) { const p = A[i], q = Q[(i + k) % MAU], x = p[0] - a[0], y = p[1] - a[1], u = q[0] - b[0], v = q[1] - b[1]; re += x * u + y * v; im += x * v - y * u } const s = re * 0.62 + Math.hypot(re, im) * 0.38; if (s > best) { best = s; r = k; goc = Math.atan2(im, re) } }
  const c = C(goc), s = S(goc), R = { a, b, goc, A: A.map((p) => [p[0] - a[0], p[1] - a[1]]), Q: A.map((_, i) => { const q = Q[(i + r) % MAU], u = q[0] - b[0], v = q[1] - b[1]; return [u * c + v * s, v * c - u * s] }) }
  return { ...R, At: tronBot(R.A), Qt: tronBot(R.Q) }
}
/** Cắt một dáng lõm (khúc sông, con sóng) thì mảng cắt ra có thể nối hai phần bằng một cạnh chạy ngang khoảng trống. Có cạnh như thế thì trả về true, để lúc sắp thành hình cắt gọn theo thân. */
const catNgoai = (o, than) => o.some((p, i) => { const q = o[(i + 1) % o.length], d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < 6) return false
  return [0.25, 0.5, 0.75].some((u) => { const x = tron(p[0], q[0], u), y = tron(p[1], q[1], u); let trong = false, gan = 1e9; for (let a = 0, b = than.length - 1; a < than.length; b = a++) { const [x1, y1] = than[a], [x2, y2] = than[b]; if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) trong = !trong; const L = (x2 - x1) ** 2 + (y2 - y1) ** 2, k = L ? kep(((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / L) : 0; gan = Math.min(gan, Math.hypot(x1 + (x2 - x1) * k - x, y1 + (y2 - y1) * k - y)) } return !trong && gan > 2 }) })
/** Chia nét cho các con mực rồi khớp từng cặp. net: đa giác nét chữ, than: đa giác thân mực, san: chỉ định sẵn {vai: [số thứ tự nét]}. */
function ghepNet(net, than, san) {
  const m = than.length, tDT = than.reduce((s, q) => s + Math.abs(dienTich(q)), 0); let manh = net.map((q, i) => ({ q, i }))
  const can = Math.max(m * 2, Math.min(net.length, m * 4))
  // Ít nét hơn cần thì tách nét to nhất làm đôi (儿 chỉ có hai nét cho ba người).
  if (!san) while (manh.length < can) { const k = manh.reduce((a, b) => (Math.abs(dienTich(b.q)) > Math.abs(dienTich(a.q)) ? b : a)), c = trongTam(k.q); let xa = k.q[0], d = -1; for (const p of k.q) { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); if (l > d) { d = l; xa = p } } const doi = [2 * c[0] - xa[0], 2 * c[1] - xa[1]], [a, b] = catMang(k.q, [[tron(c[0], xa[0], 0.5), tron(c[1], xa[1], 0.5)], [tron(c[0], doi[0], 0.5), tron(c[1], doi[1], 0.5)]]); manh.splice(manh.indexOf(k), 1, { q: a, i: k.i }, { q: b, i: k.i }) }
  const tam = than.map(trongTam), N = manh.length, tamM = manh.map((k) => trongTam(k.q)); let cua
  if (san) cua = manh.map((k) => san.findIndex((l) => l.includes(k.i)))
  else {
    // Số mảng cho mỗi con theo cỡ thân, ít nhất hai.
    const suat = than.map((q) => Math.max(2, Math.round((Math.abs(dienTich(q)) / tDT) * N))); while (suat.reduce((a, b) => a + b) > N) suat[suat.indexOf(Math.max(...suat))]--; while (suat.reduce((a, b) => a + b) < N) suat[suat.indexOf(Math.min(...suat))]++
    const X = tamM.map((p) => p[0]), x0 = Math.min(...X), x1 = Math.max(...X), Z = tam.map((p) => p[0]), z0 = Math.min(...Z), z1 = Math.max(...Z), gia = (i, j) => { const u = m > 1 ? z0 + ((X[i] - x0) / (x1 - x0 || 1)) * (z1 - z0) : tam[j][0]; return (u - tam[j][0]) ** 2 + (tamM[i][0] - tam[j][0]) ** 2 * 0.5 + (tamM[i][1] - tam[j][1]) ** 2 * 0.35 }
    const D = []; for (let i = 0; i < N; i++) for (let j = 0; j < m; j++) D.push([gia(i, j), i, j]); D.sort((a, b) => a[0] - b[0]); cua = Array(N).fill(-1); const con = [...suat]; for (const [, i, j] of D) if (cua[i] < 0 && con[j] > 0) { cua[i] = j; con[j]-- }
    for (let v = 0; v < 6; v++) for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) if (gia(a, cua[b]) + gia(b, cua[a]) < gia(a, cua[a]) + gia(b, cua[b]) - 1) [cua[a], cua[b]] = [cua[b], cua[a]]
  }
  const R = []
  than.forEach((q, j) => {
    const l = manh.map((_, i) => i).filter((i) => cua[i] === j), P = l.map((i) => tamM[i]), hop = (p) => { const X = p.map((v) => v[0]), Y = p.map((v) => v[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X) - Math.min(...X) || 1, Math.max(...Y) - Math.min(...Y) || 1] }, a = hop(P), b = hop(q)
    const O = catMang(q, P.map((p) => [b[0] + b[2] * (0.22 + 0.56 * ((p[0] - a[0]) / a[2])), b[1] + b[3] * (0.16 + 0.68 * ((p[1] - a[1]) / a[3]))])), T = O.map(trongTam), xep = O.map((_, k) => k), xa = (k, o) => (P[k][0] - T[o][0]) ** 2 + (P[k][1] - T[o][1]) ** 2
    for (let v = 0; v < 4; v++) for (let x = 0; x < l.length; x++) for (let y = x + 1; y < l.length; y++) if (xa(x, xep[y]) + xa(y, xep[x]) < xa(x, xep[x]) + xa(y, xep[y])) [xep[x], xep[y]] = [xep[y], xep[x]]
    l.forEach((i, k) => R.push({ ...khopVien(chiaDeu(manh[i].q), chiaDeu(O[xep[k]])), tre: S(i * 2.7) * 0.5 + 0.5, j, lom: catNgoai(O[xep[k]], q) }))
  })
  return R
}

/* ================= 6. SÂN ================= */
/** Nhịp của một vòng: chữ đứng yên, chảy, diễn, chảy về. Trả về { u: đã chảy tới đâu, ta: giây diễn }. */
const GIO = { yen: 0.9, chay: 1.55, ve: 1.35, nghi: 0.7, mac: 1.25, coi: 0.85 }
const dai = (c) => GIO.yen + GIO.chay + c.D + GIO.ve + GIO.nghi
const gio = (c, T) => {
  T = ((T % dai(c)) + dai(c)) % dai(c); if ((T -= GIO.yen) < 0) return { u: 0, ta: 0 }; if (T < GIO.chay) return { u: T / GIO.chay, ta: 0 }
  if ((T -= GIO.chay) < c.D) return { u: 1, ta: T }; if ((T -= c.D) < GIO.ve) return { u: 1 - T / GIO.ve, ta: c.D, ve: 1 }; return { u: 0, ta: 0 }
}

class San {
  constructor(cha, kieu, o = {}) {
    this.kieu = kieu; const s = (this.svg = el(cha, 'svg', { viewBox: '0 0 1024 1024', class: `san ${kieu}` })), id = (this.id = maId('goo'))
    const fl = el(el(s, 'defs'), 'filter', { id, filterUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1024, height: 1024, 'color-interpolation-filters': 'sRGB' }); this.mo = el(fl, 'feGaussianBlur', { stdDeviation: 1 }); this.nguong = el(fl, 'feColorMatrix', { values: '1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0' })
    el(s, 'path', { d: 'M0 0H1024V1024H0Z', class: 'nen' }); this.ke = el(s, 'path', { d: 'M512 0V1024M0 512H1024', class: 'ke' })
    this.L = Object.fromEntries(['sau', 'vai', 'nam', 'truoc', 'bien', 'chu', 'thoai'].map((n) => [n, el(s, 'g', { class: n })])); this.kho = {}
  }
  /** Đổi sang cảnh của chữ c. */
  vao(c) {
    if (this.c === c) return; for (const g of Object.values(this.L)) g.replaceChildren(); this.c = c; this.banTay = null; const K = (this.K = layCanh(c)), L = this.L
    for (const d of CHU[c].net) el(L.chu, 'path', { d, transform: 'translate(0 900) scale(1 -1)' })
    this.vai = {}; const thu = Object.keys(K.vai)
    for (const k of thu) {
      const o = K.vai[k], q = { ...o, y: o.y ?? K.dat, lon: (o.lon ?? 1) * K.lon }, m = new Muc(L.vai, o.ai ?? k, this.kieu, q)
      const hoa = [o.hoa ?? []].flat().map((h) => ({ giay: 0.9, ...h, m: new Muc(L.vai, h.ai, this.kieu, { ...q, them: h.them, the: h.the, mau: h.mau }), p: el(L.vai, 'path') }))
      this.vai[k] = new Vai(m, K.dien.filter((e) => e.vai === k), this.vai, hoa); this.vai[k].o = o
    }
    this.nam = K.nam.map(([a, ta, b, tb]) => ({ a, ta, b, tb })); this.thoai = K.dien.filter((e) => e.viec === 'noi').map((e) => new Thoai(L.thoai, this.vai[e.vai], e, this.kieu))
    this.do = K.dung?.({ sau: L.sau, truoc: L.truoc, kieu: this.kieu, vai: this.vai, el })
    // Đích của mực là thân mực ở khung hình đầu. Lúc về thì chảy ra từ khung hình cuối, có thể ở chỗ khác hoặc là người khác.
    const net = CHU[c].net.map((d) => duoi(d.split(/(?=M)/).filter((q) => q.trim())[0]).map(([x, y]) => [x, 900 - y])), ai = thu.filter((k) => !K.vai[k].rieng)
    const ghep = (ta) => { const the = this.moiThe(ta), than = ai.map((k) => { const m = this.vai[k].ai(ta); return duoi(m.D).map((q) => m.raSan(the[k], q)) }), dai = {}; return { than, manh: () => ghepNet(net, than, K.net && ai.map((k) => K.net[k])).map((q) => { const k = ai[q.j], m = this.vai[k].ai(ta); return { ...q, mau: m.mau, dai: m.d.daiMau && (dai[k] ??= this.daiMau(m, the[k])), p: el(L.bien, 'path') } }) } }
    const a = ghep(0), b = ghep(K.D); this.manh = a.manh(); this.manhVe = a.than.some((q, i) => q.length !== b.than[i].length || q.some((p, j) => Math.abs(p[0] - b.than[i][j][0]) + Math.abs(p[1] - b.than[i][j][1]) > 1)) ? b.manh() : this.manh
    this.vien = [a, b].map((g, i) => ((i ? this.manhVe : this.manh).some((q) => q.lom) ? g.than.map((q) => 'M' + q.map((p) => p.map(f).join(' ')).join('L') + 'Z').join('') : ''))
    this.nuong()
  }
  tuThe(v, ta) { const p = v.tinh(ta); if (ta < 0.9 && !v.o.rieng) p.q += 0.13 * Math.exp(-ta * 6.5) * S(ta * 17); return p }
  /** Tư thế của mọi người ở giây ta, đã qua tay sua() của cảnh. */
  moiThe(ta) {
    const the = {}; for (const k in this.vai) the[k] = this.tuThe(this.vai[k], ta); this.K.sua?.(the, ta, this.vai)
    if (ta >= this.K.D) for (const k in this.vai) { const q = this.vai[k].o.cuoi, m = this.vai[k].m; if (q) { the[k].dx = ((q.x ?? m.x) - m.x) / m.s; the[k].dy = ((q.y ?? m.y) - m.y) / m.s } }
    return the
  }
  /** Chạy trước lò xo cho cả màn diễn, để tóc, nơ, cà vạt lắc đúng dù kéo tới khung hình nào. */
  nuong() {
    this.lac = {}; const n = Math.ceil(this.K.D * 60) + 2; for (const k in this.vai) { this.lac[k] = new Float32Array(n * 2); this.vai[k].m.lo = null }
    for (let i = 0; i < n; i++) { const the = this.moiThe(Math.min(i / 60, this.K.D - 0.001)); for (const k in this.vai) { const [a, b] = this.vai[k].m.lacTheo(the[k], 1 / 60); this.lac[k][i * 2] = a; this.lac[k][i * 2 + 1] = b } }
  }
  lacLuc(k, ta) { const A = this.lac[k], x = kep(ta * 60, 0, A.length / 2 - 2), i = Math.floor(x), u = x - i; return [tron(A[i * 2], A[i * 2 + 2], u), tron(A[i * 2 + 1], A[i * 2 + 3], u)] }

  /** Vẽ ở nhịp { u, ta }: u là nét đã chảy tới đâu, ta là giây diễn, ve là đang chảy về. */
  ve({ u, ta, ve = 0 }) {
    const L = this.L, xong = u >= 1, chu = u <= 0, D = this.K.D
    L.chu.style.display = chu ? '' : 'none'; L.bien.style.display = chu || xong ? 'none' : ''; this.ke.style.opacity = f(1 - muot(u * 1.6))
    if (!chu && !xong) this.chay(u, ve)
    const an = u <= 0.6; for (const g of [L.vai, L.thoai, L.nam, L.sau, L.truoc]) g.style.display = an ? 'none' : ''; if (an) return
    // Tay chân mọc ra khi thân vừa thành hình, rồi mở mắt, rồi quần áo bung ra từng món.
    const moc = ve ? muot((u - 0.74) / 0.25) : nay((u - 0.78) / 0.22), mo = xong ? Math.min(nay((ta - 0.02) / 0.24), muot((D - ta) / 0.16)) : 0, tho = xong ? muot(ta / 0.7) * muot((D - ta) / 0.7) : 0
    const the = this.moiThe(ta); for (const n of this.nam) this.namTay(n, the, ta, tho)
    this.do?.(ta, the, { hien: xong ? Math.min(nay((ta - 0.25) / 0.5), nay((D - 0.1 - ta) / 0.42)) : 0 })
    let i = 0; for (const k in this.vai) {
      const v = this.vai[k], p = the[k], tre = (i++ * 0.09), lac = xong ? this.lacLuc(k, ta) : [0, 0], dat = (xong ? 1 : muot((u - 0.68) / 0.3)) * Math.min(1, p.hien)
      v.m.g.style.display = p.hien > 0.01 && (xong || !v.o.rieng) ? '' : 'none'; if (v.o.rieng) { if (p.hien > 0.01 && xong) v.m.ve(p, { t: ta, dat, lac }); continue }
      // Món đồ bung ra lúc tu, thu lại lúc den.
      const z = (m, tu, den) => { const so = Math.max(1, m.soMon - 1); return (j) => (xong ? Math.min(nay((ta - tu - (j / so) * 0.42) / 0.4), nay((den - ta - ((so - j) / so) * 0.26) / 0.34)) : 0) }
      const c = v.chuoi; if (!c.length) { v.m.ve(p, { z: z(v.m, 0.22 + tre, D - 0.16), moc, mo, t: ta, tho, than: xong, dat, lac }); continue }
      // Hoá thành người khác: tay chân cũ rút vào, viền thân chảy liền sang dáng mới, tay chân mới mọc ra. Nhiều lần hoá thì chỉ vẽ lần đang diễn.
      let n = 0; while (n + 1 < c.length && ta >= c[n + 1].t) n++
      const h = c[n], cu = n ? c[n - 1].m : v.m, tuCu = n ? c[n - 1].t + c[n - 1].giay * 0.92 : 0.22 + tre, denMoi = n + 1 < c.length ? c[n + 1].t - 0.05 : D - 0.16
      if (c.length > 1) { v.m.g.style.display = 'none'; for (const q of c) q.m.g.style.display = q.p.style.display = 'none' }
      const w = (ta - h.t) / h.giay, giua = xong && w > 0 && w < 1, moi = w >= 0.5; cu.g.style.display = moi ? 'none' : ''; h.m.g.style.display = moi ? '' : 'none'; h.p.style.display = giua ? '' : 'none'
      if (moi) h.m.ve(p, { z: z(h.m, h.t + h.giay * 0.92, denMoi), moc: moc * nay((w - 0.55) / 0.45), mo: mo * nay((w - 0.8) / 0.2), t: ta, tho, than: xong && !giua, dat, lac })
      else cu.ve(p, { z: z(cu, tuCu, h.t - 0.05), moc: moc * (1 - muot(w / 0.45)), mo: mo * (1 - muot(w / 0.18)), t: ta, tho, than: xong && !giua, dat, lac })
      if (giua) this.veHoa({ m: cu, hoa: h }, p, muot(w), S(w * PI))
    }
    this.veNam(the, ta, moc > 0.9); for (const q of this.thoai) q.ve(ta)
  }
  veHoa({ m, hoa: h }, p, w, cong) {
    const q = (h.khop ??= khopVien(chiaDeu(duoi(m.D)), chiaDeu(duoi(h.m.D)))), g = q.goc * w, c = C(g), s = S(g), X = tron(q.a[0], q.b[0], w), Y = tron(q.a[1], q.b[1], w), bot = cong * 0.8, k0 = h.m.s / m.s, k = tron(1, k0, w); let d = 'M'
    for (let i = 0; i < MAU; i++) { const o = [0, 1].map((j) => { const a = tron(q.A[i][j], q.At[i][j], bot), b = tron(q.Q[i][j], q.Qt[i][j], bot); return tron(a, b, w) }), x = o[0] + S(i * 0.26 + w * 9) * cong * 1.2, y = o[1] + C(i * 0.2 + w * 8) * cong * 1.2; d += `${((X + x * c - y * s) * k).toFixed(1)} ${((Y + x * s + y * c) * k).toFixed(1)}L` }
    h.p.setAttribute('d', d.slice(0, -1) + 'Z'); h.p.setAttribute('transform', `matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})`); if (h.m.d.daiMau) h.p.setAttribute('fill', this.daiHoa(h, k0, w)); else h.p.setAttribute('fill', h.m.mau || m.mau ? `color-mix(in srgb, ${h.m.mau ?? 'var(--muc)'} ${Math.round(w * 100)}%, ${m.mau ?? 'var(--muc)'})` : 'var(--muc)')
  }
  /** Như daiMau, cho lúc giữa màn mực hoá thành một người mặc áo quần: viền thân đang đổi dáng đã có dải tóc, da, áo, quần. */
  daiHoa(h, k, w) {
    const L = h.m.d.daiMau, H = -L[0][0], q = (h.dai ??= (() => { const id = maId('dai'), g = el(this.L.vai, 'linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: f(-H * k), y2: 0 }); return { id, moc: L.flatMap(([y, mau], i) => [y, L[i + 1]?.[0] ?? 0].map((v) => ({ mau, e: el(g, 'stop', { offset: kep((v + H) / H).toFixed(4) }) }))) } })())
    const pha = Math.round(muot(w * 1.35 - 0.2) * 100); for (const { mau, e } of q.moc) e.style.stopColor = `color-mix(in srgb, ${mau} ${pha}%, var(--muc))`; return `url(#${q.id})`
  }
  /** Hai người nắm tay: tính một điểm chung trên sân, rồi bảo cả hai đưa tay tới đúng điểm ấy. */
  namTay({ a, ta, b, tb }, the, t, tho) {
    const A = this.vai[a].ai(t), B = this.vai[b].ai(t), vai = (m, k) => { const v = m.d.vai ?? [21, -38]; return [phia(k) * v[0] * m.w, v[1]] }, n = (m) => m.the()
    const a0 = A.raSan(n(A), vai(A, ta)), b0 = B.raSan(n(B), vai(B, tb)), a1 = A.raSan(the[a], vai(A, ta)), b1 = B.raSan(the[b], vai(B, tb))
    const X = tron(a0[0], b0[0], 0.5) + ((a1[0] - a0[0]) + (b1[0] - b0[0])) / 2 + S(t * 1.9) * 4 * tho, Y = tron(a0[1], b0[1], 0.86) - 2 + ((a1[1] - a0[1]) + (b1[1] - b0[1])) / 2 + C(t * 1.9) * 2 * tho
    the[a].tay[ta] = { c: A.vaoRieng(the[a], [X, Y]), k: 0.7, nghi: false }; the[b].tay[tb] = { c: B.vaoRieng(the[b], [X, Y]), k: 0.7, nghi: false }
  }
  /** Bàn tay người lớn nắm ra ngoài tay người nhỏ: vẽ lại một khúc ngọn tay ở lớp trên cùng, có viền giấy. */
  veNam(the, t, hien) {
    this.L.nam.style.opacity = hien ? 1 : 0
    this.nam.forEach(({ a, ta, b, tb }, i) => {
      const A = this.vai[a].ai(t), B = this.vai[b].ai(t), [k, x, m] = A.s * A.h >= B.s * B.h ? [a, ta, A] : [b, tb, B], q = the[k].tay[x], w = rongTay(3.7, 2.7, 2.8), T = m.g.getAttribute('transform')
      const [v, d] = (this.banTay ??= [])[i] ??= [el(this.L.nam, 'path', { class: 'v' }), el(this.L.nam, 'path')]; if (!q.o) return
      v.setAttribute('d', khucTua(q.a, q.b, q.o, w, 0.8, 1)); d.setAttribute('d', khucTua(q.a, q.b, q.o, w, 0.7, 1)); v.setAttribute('transform', T); d.setAttribute('transform', T); v.setAttribute('stroke-width', f(11 / m.s)); if (m.mau) d.style.fill = v.style.fill = m.mau
    })
  }
  /** Người mặc áo quần thì mực chảy ra đã có sẵn từng dải màu (tóc, da, áo, quần), không phải một bóng người trơn. daiMau: [[từ độ cao y, màu], …] từ trên xuống, đi cùng `san: 1` ở món tóc, áo, quần. */
  daiMau(m, p) {
    const L = m.d.daiMau, tren = m.raSan(p, [0, L[0][0]])[1], duoiY = m.raSan(p, [0, 0])[1], id = maId('dai'), g = el(this.L.bien, 'linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: f(tren), y2: f(duoiY) }), o = (y) => kep((m.raSan(p, [0, y])[1] - tren) / (duoiY - tren)).toFixed(4)
    return { id, moc: L.flatMap(([y, mau], i) => [o(y), o(L[i + 1]?.[0] ?? 0)].map((offset) => ({ mau, e: el(g, 'stop', { offset }) }))) }
  }
  /** Các mảng mực đang chảy. Bộ lọc nhoè rồi cắt ngưỡng làm chúng dính vào nhau như chất lỏng, độ nhoè về 0 ở hai đầu nên chữ và thân đều sắc nét. */
  chay(u, ve) {
    const nhoe = 15 * S(kep(u) * PI) ** 0.75, m = 1 + nhoe * 1.7; this.mo.setAttribute('stdDeviation', nhoe.toFixed(2)); this.nguong.setAttribute('values', `1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 ${m.toFixed(2)} ${(-(m - 1) / 2).toFixed(3)}`)
    this.L.bien.setAttribute('filter', nhoe > 0.35 ? `url(#${this.id})` : ''); if (nhoe <= 0.35) this.L.bien.removeAttribute('filter')
    // Dáng lõm: mọi mảng đã về đúng chỗ (u trên 0.945) thì cắt theo viền thân, bỏ các cạnh vắt ngang khoảng trống.
    const vien = u > 0.945 ? this.vien[ve ? 1 : 0] : ''; if (vien) { this.kepVien ??= el(el(this.svg, 'clipPath', { id: maId('kep') }), 'path'); this.kepVien.setAttribute('d', vien); this.L.bien.setAttribute('clip-path', `url(#${this.kepVien.parentNode.id})`) } else if (this.kepVien) this.L.bien.removeAttribute('clip-path')
    const treo = 0.16
    const bo = ve ? this.manhVe : this.manh; if (this.manhVe !== this.manh) for (const q of ve ? this.manh : this.manhVe) q.p.setAttribute('d', '')
    const pha = Math.round(muot(kep((u / 0.94 - treo / 2) / (1 - treo)) * 1.3 - 0.2) * 100); for (const d of new Set(bo.map((q) => q.dai))) if (d) for (const { mau, e } of d.moc) e.style.stopColor = `color-mix(in srgb, ${mau} ${pha}%, var(--muc))`
    for (const q of bo) {
      const v = kep((u / 0.94 - q.tre * treo) / (1 - treo)), w = muot(v), g = q.goc * w, c = C(g), s = S(g), cong = S(w * PI), dx = q.b[0] - q.a[0], dy = q.b[1] - q.a[1]
      const X = q.a[0] + dx * w - dy * cong * 0.13, Y = q.a[1] + dy * w + dx * cong * 0.13 + cong * 14, la = cong * 7, bot = cong ** 0.7 * 0.85, A = q.A, Q = q.Q, At = q.At, Qt = q.Qt; let d = 'M'
      for (let i = 0; i < MAU; i++) { const px = A[i][0] + (At[i][0] - A[i][0]) * bot, py = A[i][1] + (At[i][1] - A[i][1]) * bot, rx = Q[i][0] + (Qt[i][0] - Q[i][0]) * bot, ry = Q[i][1] + (Qt[i][1] - Q[i][1]) * bot, x = px + (rx - px) * w + S(i * 0.26 + u * 9) * la, y = py + (ry - py) * w + C(i * 0.2 + u * 8) * la; d += `${(X + x * c - y * s).toFixed(1)} ${(Y + x * s + y * c).toFixed(1)}L` }
      q.p.setAttribute('d', d.slice(0, -1) + 'Z'); q.p.setAttribute('stroke-width', f(5 * kep((w - 0.6) / 0.4))); if (q.dai) q.p.style.fill = q.p.style.stroke = `url(#${q.dai.id})`; else if (q.mau) q.p.style.fill = q.p.style.stroke = `color-mix(in srgb, ${q.mau} ${Math.round(muot(w * 1.3 - 0.2) * 100)}%, var(--muc))`
    }
  }
}

/* ================= 7. BÓNG THOẠI ================= */
class Thoai {
  constructor(cha, v, e) {
    this.v = v; this.e = e; const [cau, giu, o = {}] = e.a; this.giu = giu; const co = o.co ?? 60, tu = cau.split(' '); e.tu = tu.length
    this.g = el(cha, 'g', { class: 'bong' }); this.hinh = el(this.g, 'path'); this.tu = tu.map((c) => { const t = el(this.g, 'text', { 'font-size': co }); t.textContent = c; return t })
    const R = this.tu.map((t) => t.getComputedTextLength()), cach = co * 0.27, W = R.reduce((a, b) => a + b, 0) + cach * (tu.length - 1), w = W + co * 1.3, h = co * 2.05, m = v.m
    const dx = m.x + (o.dx ?? 0), dy = m.y - 124 * m.h * m.s - (o.cao ?? 34), x = kep(o.x ?? m.x, w / 2 + 34, 990 - w / 2), y = dy - (o.duoi ?? 54) - h / 2; Object.assign(this, { dx, dy })
    // Thân bóng hơi phồng, đuôi cong chỉ xuống đầu người nói.
    const k = w / 2, q = h / 2, g = q * 0.94, m1 = q * 0.52, dg = kep(dx, x - k + g + 26, x + k - g - 26), n = (...v) => v.map(f).join(' ')
    this.hinh.setAttribute('d', `M${n(x - k + g, y - q)}Q${n(x, y - q - 9, x + k - g, y - q)}C${n(x + k - g + m1, y - q + 1, x + k, y - q + g - m1, x + k, y)}C${n(x + k, y + q - g + m1, x + k - g + m1, y + q - 1, x + k - g, y + q)}Q${n((x + k - g + dg + 28) / 2, y + q + 4, dg + 32, y + q + 4)}Q${n(dg + 16, dy - 16, dx, dy)}Q${n(dg - 14, dy - 24, dg - 18, y + q + 4)}Q${n((x - k + g + dg - 18) / 2, y + q + 4, x - k + g, y + q)}C${n(x - k + g - m1, y + q - 1, x - k, y + q - g + m1, x - k, y)}C${n(x - k, y - q + g - m1, x - k + g - m1, y - q + 1, x - k + g, y - q)}Z`)
    let a = x - W / 2; this.tu.forEach((t, i) => { t.setAttribute('x', f(a)); t.setAttribute('y', f(y + co * 0.33)); t.tam = [a + R[i] / 2, y]; a += R[i] + cach })
  }
  ve(ta) {
    const u = ta - this.e.t, z = Math.min(nay(u / 0.36), nay((this.giu - u) / 0.28)); this.g.style.display = z > 0.01 ? '' : 'none'; if (z <= 0.01) return
    this.g.setAttribute('transform', `translate(${f(this.dx)} ${f(this.dy)}) rotate(${f((1 - z) * -9 + S(ta * 1.7) * 0.5)}) scale(${z.toFixed(3)}) translate(${f(-this.dx)} ${f(-this.dy)})`)
    this.tu.forEach((t, i) => { const k = nay((u - 0.12 - i * 0.16) / 0.26); t.style.display = k > 0.01 ? '' : 'none'; t.setAttribute('transform', k === 1 ? '' : `translate(${f(t.tam[0])} ${f(t.tam[1])}) scale(${k.toFixed(3)}) translate(${f(-t.tam[0])} ${f(-t.tam[1])})`) })
  }
}
