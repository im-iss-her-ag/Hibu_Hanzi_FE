/* CHỮ TRỪU TƯỢNG · 53. Khái niệm trừu tượng   (giao-viec-23.md)
   Mẻ 5: 纪 律 济 境 据 况 营 察 势 属. Hàm nhỏ ở đầu chép từ tt-53d.js. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, nin, datChan } = DO_CANH.tien, { so } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const ngoiSao = (x, y, r, m = '#f2b632') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, m))
  const chop = (t, l = 0) => ((t + l) % 2.7 < 0.13 ? 'nham' : 'tron')
  /** Đôi mắt của đồ vật: tâm (x, y), cách nhau 2·dx, bán kính r. */
  const mat2 = (x, y, dx, r, { gx = 0, gy = 0, kieu = 'tron' } = {}) => [-1, 1].map((s) => {
    const X = x + s * dx
    if (kieu === 'vui') return vach(`M${f(X - r)} ${f(y + r * 0.35)}Q${f(X)} ${f(y - r * 1.1)} ${f(X + r)} ${f(y + r * 0.35)}`, M.muc, r * 0.45)
    if (kieu === 'nham') return vach(`M${f(X - r)} ${f(y)}H${f(X + r)}`, M.muc, r * 0.45)
    return cham(f(X), f(y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.34), f(y + gy * r * 0.34), f(r * 0.55), M.muc) + cham(f(X + gx * r * 0.34 - r * 0.2), f(y + gy * r * 0.34 - r * 0.22), f(r * 0.18), M.trang)
  }).join('')
  const matrix = (m) => `matrix(${m.map((n) => n.toFixed(3)).join(' ')})`
  let MO = 1
  const anTay = (p, t) => { p.tay[t] = { c: [t === 'P' ? 16 : -16, -38], k: 0.1, dai: 1, nghi: false } }
  const hopTron = (x0, y0, x1, y1, r) => goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]])
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const toiCho = (p, m, X, Y) => { p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s }
  const quayDuoc = (m) => { if (m.quay) return; m.quay = 1; const g = m.maTran.bind(m); m.maTran = (q) => { const r = g(q), k = (q.lat ? -1 : 1) * (q.hep ?? 1); if (k !== 1) { r[0] *= k; r[1] *= k } return r } }
  const tichXanh = (x, y, k) => G(x, y, 0, k, cham(0, 0, 92, '#2fa85a', `stroke="#fffdf6" stroke-width="12"`) + net('M-46 4L-14 36L48-30', '#fffdf6', 28))
  /** Tua vẽ tự do trong toạ độ của một nhân vật: gốc A, điểm uốn B, chót c. */
  /** Độ hiện của cảnh ở khung đang vẽ: tua vẽ đè phải mờ theo lúc mực chảy về chữ. */
  const tuTua = (x, cha = x.truoc, rong = [4.4, 3.2, 2]) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(...rong)
    const ve = (m, p, A, B, c, z = 1) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return
      g.style.opacity = r2(MO)
      const t = (q) => [tron(A[0], q[0], z), tron(A[1], q[1], z)], C_ = t(c), B_ = t(B)
      d.setAttribute('d', khucTua(A, B_, C_, w)); v.setAttribute('d', khucTua(A, B_, C_, w, 0.2, 1)); g.setAttribute('transform', matrix(m.maTran(p)))
    }
    return ve
  }
  /** Tua từ vai A (toạ độ mực), điểm uốn và chót tính trên sân. */
  const voi = (T, m, p, A, B, C_, z = 1) => T(m, p, A, m.vaoRieng(p, B), m.vaoRieng(p, C_), z)
  /** Bọc nét vẽ trong toạ độ riêng của một nhân vật. */
  const theo = (m, p, s) => `<g transform="${matrix(m.maTran(p))}">${s}</g>`
  const tron2 = (A, B, u) => [tron(A[0], B[0], u), tron(A[1], B[1], u)]
  const DAY = [4.9, 3.9, 0.8]
  const tay2 = (x, cha = x.truoc) => tuTua(x, cha, DAY)
  /** Gốc tua ở thân, ngang áo (y = -26): b = -1 bên trái, 1 bên phải. */
  const vaiT = (b) => [22 * b, -26]
  /** Tua tới điểm C_ trên sân, khuỷu B trên sân. */
  const den = (T, m, p, b, B, C_, z = 1) => voi(T, m, p, vaiT(b), B, C_, z)
  /** Tua buông: khuỷu cong ra, chót nằm ngoài thân. */
  const thaTua = (T, m, p, b, z = 1) => T(m, p, vaiT(b), [50 * b, -30], [42 * b, -6], z)
  /** Tua từ tư thế buông chuyển dần sang tới điểm (B, C_) trên sân, u từ 0 tới 1. */
  const chuyen = (T, m, p, b, u, B, C_) => { const B0 = m.raSan(p, [50 * b, -30]), C0 = m.raSan(p, [42 * b, -6]); den(T, m, p, b, tron2(B0, B, u), tron2(C0, C_, u)) }
  const tron1 = (a) => muot(kep(a))
  /** Sao loé thành chùm, chớp nhẹ. */
  const chumSao = (ds, t, u, mau = '#ffc933') => ds.map(([x, y, r], i) => ngoiSao(x, y, r * u * (0.75 + 0.35 * S(t * 8 + i * 2.3)), mau)).join('')
  /** Khúc chót tua vắt ngang cán đang cầm, tâm (X, Y), nghiêng g độ. */
  const cuon = (X, Y, g, m, k = 1) => { const r = 11 * m.s * k, d = 'M' + f(-r) + ' ' + f(r * 0.5) + 'Q' + f(0) + ' ' + f(-r * 0.6) + ' ' + f(r) + ' ' + f(-r * 0.05); return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)})">${net(d, GIAY, 6.4 * m.s * k + 9)}${net(d, 'var(--muc)', 6.4 * m.s * k)}</g>` }
  const VT = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const vienDo = (m, p, D, a, w = 17) => (a <= 0.02 ? '' : theo(m, p, mo(a, `<path d="${D}" fill="none" stroke="#e2231a" stroke-width="${w}" stroke-linejoin="round"/>`)))
  const dauX = (x, y, k) => G(x, y, 0, k, cham(0, 0, 60, '#e2402f', 'stroke="#fffdf6" stroke-width="9"') + net('M-24-24L24 24M24-24L-24 24', '#fffdf6', 18))
  /** Khối chữ nhật theo góc trái trên và bề rộng, bề cao. */
  const khoiW = (x, y, w, h, r, m, a) => hop(x, y, x + w, y + h, r, m, a)
  /** Đồ vật phẳng một màu, không mắt (mat.to = 0) hoặc có mắt. */
  const hinhTron = (x, y, r) => `M${f(x - r)} ${f(y)}C${f(x - r)} ${f(y - r * 0.55)} ${f(x - r * 0.55)} ${f(y - r)} ${f(x)} ${f(y - r)}C${f(x + r * 0.55)} ${f(y - r)} ${f(x + r)} ${f(y - r * 0.55)} ${f(x + r)} ${f(y)}C${f(x + r)} ${f(y + r * 0.55)} ${f(x + r * 0.55)} ${f(y + r)} ${f(x)} ${f(y + r)}C${f(x - r * 0.55)} ${f(y + r)} ${f(x - r)} ${f(y + r * 0.55)} ${f(x - r)} ${f(y)}Z`
  const khoiD = (w, h, r = 24) => hopTron(-w / 2, -h, w / 2, 0, r)
  const vat53 = (ten, w, h, D, mau, mat = { x: 0, y: -h / 2, to: 0 }) => vat(ten, w, h, D, mat, () => [], { mau: { mau } })

  /* ---------- Hàm riêng của mẻ 1 ---------- */
  const cung = (A, B, u, h = 0) => [tron(A[0], B[0], u), tron(A[1], B[1], u) - h * S(PI * kep(u))]
  const nhay = (t, a, b) => (t < a || t > b ? 0 : 0.5 - 0.5 * C(((t - a) / 0.55) * PI * 2))
  const bong = (X, Y, r, a = 0.16) => `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="${f(r)}" ry="${f(r * 0.16)}" fill="#000" opacity="${a}"/>`
  /** Tua buông hai bên. */
  const buongTay = (T, m, p, z = 1) => { thaTua(T[0], m, p, -1, z); thaTua(T[1], m, p, 1, z) }
  const rad = (g) => (g * PI) / 180
  const may = (X, Y, k, m = '#fffdf6') => `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(k)})">${mien('M-110 30Q-150 24-136-8Q-124-34-88-26Q-74-70-24-60Q14-92 56-52Q98-66 106-26Q150-22 140 10Q134 34 100 30Z', m)}</g>`
  function pha53(a, b, u) { return '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), kep(u))).toString(16).padStart(2, '0')).join('') }
  const muiTen = (d, mau = M.son, w = 26) => `<path d="${d}" fill="none" stroke="#fffdf6" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  /* ---------- Hàm riêng của mẻ 2 ---------- */
  const tich = (x, y, k) => G(x, y, 0, k * 0.72, cham(0, 0, 92, '#2fa85a', `stroke="#fffdf6" stroke-width="12"`) + net('M-46 4L-14 36L48-30', '#fffdf6', 28))
  const khungChu = (x, y, s, co, nen_ = '#fffdf6', vien = M.muc) => cham(f(x), f(y), f(co * 0.78), nen_, `stroke="${vien}" stroke-width="7"`) + so(x, y, s, co)
  const bongNoi = (x, y, k, ruot, duoi = 1) => G(x, y, 0, k, mien(`M${-20 * duoi} 46L${8 * duoi} 88L${22 * duoi} 46Z`, '#fffdf6') + cham(0, 0, 58, '#fffdf6') + ruot)
  const trai = (x, y, k, mau = '#e2486a') => (k <= 0.02 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0 34C-52 0-44-40-22-40C-8-40 0-28 0-20C0-28 8-40 22-40C44-40 52 0 0 34Z" fill="${mau}" stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"/>`)
  const xuTien = (x, y, k, r = 34) => G(x, y, 0, (k * r) / 34, cham(0, 0, 34, '#f2b632', 'stroke="#fffdf6" stroke-width="6"') + cham(0, 0, 22, 'none', 'stroke="#a8741a" stroke-width="6"') + net('M0 -10V10', '#a8741a', 9))
  const buocDi = (p, w, k) => { if (k > 0.02) { p.chan = (i, c) => [c[0] + S(w + i * 1.7) * 4 * k, c[1] - Math.max(0, S(w * 1.0 + i * 2.1)) * 9 * k]; p.dy -= 5 * Math.abs(S(w * 0.5)) * k; p.rot += 3 * S(w * 0.5) * k } }
  const doan = (t, a, b) => tron1((t - a) / 0.25) * (1 - tron1((t - b) / 0.25))

  /* ---------- Hàm riêng của mẻ 5 ---------- */
  const anHai = (p) => { anTay(p, 'T'); anTay(p, 'P') }
  const elip = (x, y, a, b, m, th = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="${m}" ${th}/>`
  const VM = `stroke="${M.muc}" stroke-width="7" stroke-linejoin="round"`
  const hienNay = (t, t0, d = 0.3) => nay((t - t0) / d)
  const VA = 'stroke="#fffdf6" stroke-width="2.4" stroke-linejoin="round"'
  /** Mũ thám tử và áo khoác (toạ độ mực), cùng bộ đồ với cảnh 究. */
  const MU_TT = () => mien('M-25-93Q-27-124 0-126Q27-124 25-93Z', '#a8703c', VA) + net('M-13-118Q-16-104-15-94M13-118Q16-104 15-94M0-125V-94M-23-108Q0-113 23-108', '#7d4f28', 2) + mien('M-37-90Q-22-100 0-99Q22-100 37-90Q38-84 30-84Q0-93-30-84Q-38-84-37-90Z', '#8a5a34', VA) + cham(0, -127, 4.5, '#7d4f28', 'stroke="#fffdf6" stroke-width="1.6"')
  const AO_TT = () => mien('M-31-31Q0-24 31-31L40-5Q0 4-40-5Z', '#c49a5c', VA) + mien('M-16-30L0-15L16-30L9-33L0-25L-9-33Z', '#e0bd80', 'stroke="#8a5a34" stroke-width="1.4"') + net('M-35-13Q0-6 35-13', '#7d4f28', 3.6) + cham(0, -10, 2.8, '#e6b23a')
  /** Mực vẽ phẳng (không phải vai): gốc ở chân, cao 125. */
  const mucPhang = (ao_, mieng = 'M-11 -36Q0 -27 11 -36') => mien('M0-125C30-117 58-79 50-65Q34-59 34-43Q44-11 48 25Q40 45 30 27Q24 49 12 29Q6 51-4 29Q-12 49-22 27Q-34 45-48 31Q-44-11-34-43Q-34-59-50-65C-58-79-30-117 0-125Z', M.muc, 'stroke="#fffdf6" stroke-width="4" stroke-linejoin="round"') + mien('M-40-1Q0 9 40-1L45 23Q0 35-45 23Z', ao_) + [-14, 14].map((X) => cham(X, -53, 10, '#fffdf6') + cham(X + 2, -52, 5, M.muc)).join('') + net(mieng, '#fffdf6', 4.6)

  /* ================= 纪: hàng mực đi đều, kẹo rơi trước mặt không con nào ngó ================= */
  // Ba con bước đều tăm tắp, nền trôi · 2.0 kẹo rơi xuống ngay trước mặt · nó trôi qua từng con, không con nào ngó · kẹo tiu nghỉu.
  const BUOC = 3.3 * PI
  const MU_HANG = () => mien('M-30-98C-32-124-18-134 0-134C18-134 32-124 30-98Z', '#2f62c9', VA) + mien('M-32-103Q0-110 32-103V-94Q0-101-32-94Z', '#1f3f80', VA) + mien('M2-96Q30-104 46-90Q28-86 2-90Z', '#1f3f80', VA) + cham(0, -116, 6, '#f2c94c')
  const AO_HANG = () => mien('M-31-29Q0-22 31-29L39-4Q0 5-39-4Z', '#2f62c9', VA) + mien('M-17-28L-2-18L-7-29ZM17-28L2-18L7-29Z', '#fffdf6', 'stroke="#c9d6dd" stroke-width="1"') + cham(0, -13, 2.8, '#f2c94c') + cham(0, -5, 2.8, '#f2c94c')
  const keoVe = (kieu, gy) => mien('M-52 0L-96 -34Q-86 0 -96 34ZM52 0L96 -34Q86 0 96 34Z', '#f27d9b', VT) + elip(0, 0, 60, 46, '#e2402f', 'stroke="#fffdf6" stroke-width="8"') + net('M-34 -30Q-44 0 -34 30M34 -30Q44 0 34 30', '#f7a9bc', 9) + mat2(0, -10, 19, 13, { gx: -0.5, gy, kieu }) + (kieu === 'vui' ? net('M-10 14Q0 24 10 14', M.trang, 6) : net('M-10 20Q0 12 10 20', M.trang, 6))
  CANH.纪 = {
    lon: 1, dat: 905, D: 8.6,
    vai: {
      a: { ai: 'muctinh', x: 206, y: 905, lon: 3.35, them: ['mieng 0 ngang'] },
      c: { ai: 'muctinh', x: 818, y: 905, lon: 3.35, them: ['mieng 0 ngang'] },
      muc: { ai: 'muctinh', x: 512, y: 905, lon: 3.35, them: ['mieng 0 ngang'] },
    },
    dien: [],
    sua(the, ta) {
      for (const k of ['a', 'muc', 'c']) {
        const p = the[k]; anHai(p); p.dat = 0; p.gx = 0.9; p.gy = -0.35
        const s = S(ta * BUOC)
        buocDi(p, ta * BUOC * 2, 1); p.dy -= 9 * Math.abs(s); p.rot += 3.5 * s
      }
    },
    dung(x) {
      const Ms = ['a', 'muc', 'c'].map((k) => x.vai[k].m), sau = lop(x, x.sau), ve = lop(x), T = [0, 1, 2].map(() => [tay2(x), tay2(x)]), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), troi = ta * 112
        let s = nen('#d3eefc') + may(180, 130, 0.75) + may(760, 100, 0.6)
        for (let i = 0; i < 5; i++) { const X = ((((i * 290 - troi * 0.55) % 1450) + 1450) % 1450) - 200; s += net(`M${f(X)} 560V790`, '#8a5a32', 28) + cham(f(X), 520, 100, '#6fae5c', 'stroke="#fffdf6" stroke-width="8"') }
        s += khoiW(-20, 780, 1044, 300, 0, '#d9d3c6') + net('M-20 780H1044', '#fffdf6', 14)
        for (let i = 0; i < 6; i++) { const X = ((((i * 220 - troi) % 1320) + 1320) % 1320) - 160; s += net(`M${f(X)} 1012h90`, '#fffdf6', 16) }
        sau(mo(h, s))
        let v = ''
        ;['a', 'muc', 'c'].forEach((k, i) => { v += theo(Ms[i], the[k], AO_HANG() + MU_HANG()) })
        ve(mo(h, v))
        const sw = S(ta * BUOC)
        ;['a', 'muc', 'c'].forEach((k, i) => {
          const m = Ms[i], p = the[k]
          for (const b of [-1, 1]) chuyen(T[i][(b + 1) / 2], m, p, b, 1, m.raSan(p, [b * 52, -15]), m.raSan(p, [b * 47 + 12 * sw, -6 - 16 * Math.max(0, b * sw)]))
        })
        let o = ''
        const roi = kep((ta - 2.0) / 0.5)
        if (roi > 0) {
          const troiK = Math.max(0, ta - 2.5) * 100
          const X = 872 - troiK, Y = tron(-60, 950, roi * roi) - 80 * S(PI * kep((ta - 2.5) / 0.4)) - 26 * S(PI * kep((ta - 2.9) / 0.3))
          const buon = ta > 6.0
          o += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(8 * S(ta * 5) * (ta > 3.2 && !buon ? 1 : 0))}) scale(1.25)">${keoVe(buon ? 'tron' : 'vui', ta > 3.2 ? -0.9 : 0.3)}</g>`
          if (ta > 2.5 && ta < 3.1) o += mo(1 - (ta - 2.5) / 0.6, net(`M${f(X - 120)} 996l-30 -18M${f(X + 120)} 996l30 -18M${f(X)} 880v-30`, '#e2231a', 14))
          if (buon) o += mien(`M${f(X - 40)} ${f(Y - 8)}q-12 22 0 28q12-6 0-28Z`, '#3fa7e8', 'stroke="#fffdf6" stroke-width="4"')
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 律: vua đỗ sai cũng bị phạt như mọi người ================= */
  // Hai xe thường đã dính giấy phạt · 0.5–1.8 cảnh sát viết · 2.2 xé, đưa cho vua · vua há hốc · 4.2 vua cúi đầu nhận · 5.4 tích.
  NHAN_VAT.canhsat53 = { ...NHAN_VAT.canhsat, mon: (k, w) => NHAN_VAT.canhsat.mon(k, w).filter((q) => q.lop !== 'cam') }
  const giayPhat = (k = 1) => `<g transform="scale(${k})">${khoiW(-42, -56, 84, 112, 10, '#ffe873', VM) + net('M0 -36V2', '#e2231a', 14) + cham(0, 20, 8, '#e2231a') + net('M-24 40H24', M.muc, 6)}</g>`
  const xeThuong = (x, m) => `<g transform="translate(${x} 590)">${mien('M-132 0V-52Q-132 -68 -110 -70L-76 -74L-48 -124Q-40 -134 -24 -134H44Q60 -134 70 -122L98 -74L118 -70Q134 -66 134 -50V0Z', m, VT) + mien('M-56 -76L-34 -114H4V-76ZM22 -76V-114H50L76 -76Z', '#cfe4ea') + [-78, 80].map((X) => cham(X, 4, 34, M.muc, 'stroke="#fffdf6" stroke-width="7"') + cham(X, 4, 13, '#c3cbd1')).join('')}</g>`
  const xeVua = () => `<g transform="translate(792 590)">${mien('M-170 0V-70Q-170 -88 -146 -90L-112 -94L-86 -160Q-76 -176 -52 -176H70Q96 -176 110 -156L134 -94L152 -88Q170 -82 170 -62V0Z', '#8a5bc4', VT) + mien('M-90 -98L-66 -150H-8V-98ZM12 -98V-150H72L106 -98Z', '#cfe4ea') + net('M-166 -44H166', '#fffdf6', 10) + mien('M-40 -178L-52 -236L-18 -212L2 -248L22 -212L56 -236L44 -178Z', '#ffd23f', VT) + [-98, 104].map((X) => cham(X, 6, 40, M.muc, 'stroke="#fffdf6" stroke-width="8"') + cham(X, 6, 17, '#e6b23a')).join('')}</g>`
  const canCan = () => cham(0, 0, 122, '#fffdf6', `stroke="${M.muc}" stroke-width="8"`) + net('M0 -66V62M-44 66H44M-74 -46H74', '#8a5a32', 15) + [-74, 74].map((x) => net(`M${x} -46L${x - 30} 14M${x} -46L${x + 30} 14`, '#8a5a32', 6) + mien(`M${x - 40} 14H${x + 40}Q${x} 58 ${x - 40} 14Z`, '#e6b23a', 'stroke="#8a5a32" stroke-width="6" stroke-linejoin="round"')).join('') + cham(0, -68, 14, '#e6b23a', 'stroke="#8a5a32" stroke-width="6"')
  CANH.律 = {
    lon: 1, dat: 960, D: 8.6,
    vai: {
      vua: { ai: 'vua46', x: 754, y: 966, lon: 3.25, them: ['mieng 0 cuoi 2.4 ha 4.0 meu 6.0 cuoi'] },
      muc: { ai: 'canhsat53', x: 232, y: 966, lon: 3.4, them: ['mieng 0 ngang 5.6 cuoi'] },
    },
    dien: [],
    sua(the, ta) {
      const p = the.muc, v = the.vua; anHai(p); anHai(v); p.dat = 0; v.dat = 0
      if (ta < 1.8) { p.gy = 0.8; p.gx = -0.3 + 0.3 * S(ta * 9) } else p.gx = 0.9
      if (ta > 5.2) { p.dy += 7 * xung(ta, 5.2, 5.7) + 7 * xung(ta, 5.8, 6.3) }
      const cui = tron1((ta - 4.0) / 0.5)
      if (ta < 2.3) { v.gx = 0.5 * S(ta * 1.7); v.gy = -0.2 } else if (ta < 3.3) { v.gx = -0.9; v.gy = 0 } else if (ta < 4.0) { v.gx = S((ta - 3.3) * 6); v.gy = -0.8 } else { v.gy = 0.9; v.gx = -0.5; v.mat = ta > 6.2 ? 'tron' : 'ngu' }
      v.rot += -13 * cui; v.q += 0.05 * cui
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mv = x.vai.vua.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], Tv = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, v = the.vua
        let s = nen('#d8effc') + khoiW(-20, 590, 1044, 90, 0, '#8d949c') + khoiW(-20, 676, 1044, 390, 0, '#d9d3c6') + net('M-20 676H1044', '#fffdf6', 16)
        // Biển cấm đỗ.
        s += net('M536 660V250', '#8f9aa3', 22) + cham(536, 200, 92, '#2f7fd0', 'stroke="#e2231a" stroke-width="24"') + net('M478 142L594 258', '#e2231a', 24) + cham(536, 200, 106, 'none', 'stroke="#fffdf6" stroke-width="6"')
        s += xeThuong(150, '#3b9a73') + xeThuong(394, '#3fa7d6') + xeVua()
        // Giấy phạt trên hai xe thường: ai đỗ sai cũng dính.
        s += `<g transform="translate(150 478) rotate(-10)">${giayPhat(0.82)}</g><g transform="translate(394 478) rotate(9)">${giayPhat(0.82)}</g>`
        sau(mo(h, s))
        let c = ''
        const xe_ = tron1((ta - 1.85) / 0.3), dua = tron1((ta - 2.2) / 0.55), nhan = tron1((ta - 4.3) / 0.45)
        // Sổ phạt của cảnh sát.
        const so_ = Mm.raSan(p, [-47, -27])
        c += `<g transform="translate(${f(so_[0])} ${f(so_[1])}) rotate(-8)">${khoiW(-46, -58, 92, 116, 10, '#fffdf6', VM) + net('M-28 -32H28M-28 -10H28', '#9aa7b5', 7) + (ta > 1.0 && ta < 1.9 ? net(`M-28 14H${f(-28 + 56 * kep((ta - 1.0) / 0.8))}`, '#e2231a', 7) : '') + khoiW(-24, -68, 48, 18, 6, '#8f9aa3', VM)}</g>`
        const B = [508, 790], Cc = [590, 878]
        const P = tron2(tron2(so_, B, dua), Cc, nhan)
        if (ta > 1.85) c += G(P[0], P[1], -8 + 12 * dua, tron(0.6, 1.1, xe_), giayPhat(1))
        // Bút.
        const viet = 1 - tron1((ta - 1.85) / 0.25)
        const but = [so_[0] + 22 + 22 * S(ta * 16) * (ta > 0.5 ? 1 : 0), so_[1] + 10]
        if (viet > 0.02) c += mo(viet, net(`M${f(but[0])} ${f(but[1])}l34 -58`, '#fffdf6', 24) + net(`M${f(but[0])} ${f(but[1])}l34 -58`, '#2f62c9', 14))
        ve(mo(h, c))
        chuyen(T[0], Mm, p, -1, 1, Mm.raSan(p, [-56, -4]), [so_[0] - 12, so_[1] + 54])
        if (viet > 0.02) chuyen(T[1], Mm, p, 1, viet, Mm.raSan(p, [14, -1]), [but[0] + 20, but[1] - 30])
        else if (nhan < 0.98) chuyen(T[1], Mm, p, 1, 1 - nhan, Mm.raSan(p, [62, -20]), [P[0] - 26, P[1] + 40])
        else thaTua(T[1], Mm, p, 1)
        if (nhan > 0.02) chuyen(Tv[0], Mv, v, -1, nhan, Mv.raSan(v, [-56, -4]), [P[0] + 10, P[1] + 44]); else thaTua(Tv[0], Mv, v, -1)
        thaTua(Tv[1], Mv, v, 1)
        let o = ''
        if (ta > 2.5 && ta < 3.9) o += G(690, 440, 0, hienNay(ta, 2.5) * (1 - tron1((ta - 3.6) / 0.25)), khungChu(0, 0, '!', 96, '#ffe873'))
        o += G(300, 270, 0, hienNay(ta, 5.4), canCan())
        o_(mo(h, o))
      }
    },
  }

  /* ================= 济: đêm đông đẩy xe cháo phát bát và chăn ================= */
  // 0.4–1.4 đẩy xe tới · 2.0 / 2.9 hai bát cháo · 3.9 / 4.8 hai tấm chăn · hai bạn hết run, cười.
  const chan = (mau, soc) => [-1, 1].map((b) => `<g transform="scale(${b} 1)">${mien('M24-66C44-56 58-26 57 4Q40 15 12 9Q9-10 3-25Q22-34 24-66Z', mau, VA) + net('M39-46Q28-30 14-24M52-18Q34-8 10-8M36 11Q34-12 40-44', soc, 3.6) + net('M20 12v7M31 13v7M42 11v7M52 8v7', mau, 3.4)}</g>`).join('') + cham(0, -24, 5.4, soc, 'stroke="#fffdf6" stroke-width="2"')
  const batChao = () => mien('M-44 -20H44C42 16 24 32 0 32C-24 32 -42 16 -44 -20Z', '#3f7fd0', VT) + elip(0, -20, 44, 11, '#fffdf6', `stroke="#3f7fd0" stroke-width="5"`) + net('M-12 -40q10 -12 0 -24M14 -40q10 -12 0 -24', '#fffdf6', 7)
  const xeChao = (lan, t) => {
    let s = net('M-120 -150Q-170 -156 -188 -190', '#8a5a32', 22) + khoiW(-126, -168, 260, 104, 18, '#c98d50', VT) + net('M-112 -116H120', '#8a5a32', 9)
    s += khoiW(-72, -268, 144, 100, 22, '#8f9aa3', VT) + khoiW(-86, -282, 172, 24, 10, '#b9c2c9', VT) + net('M0 -282v-16', '#8f9aa3', 14) + mat2(0, -220, 30, 16, { gx: 0.6, kieu: 'vui' }) + net('M-14 -192Q0 -180 14 -192', M.muc, 7)
    for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; s += mo(S(PI * u), net(`M${-50 + i * 50} ${f(-300 - 100 * u)}q18 -22 0 -44t0 -44`, '#fffdf6', 12)) }
    for (const X of [-70, 82]) { s += cham(X, -36, 44, '#4a3326', 'stroke="#fffdf6" stroke-width="8"') + `<g transform="translate(${X} -36) rotate(${f(lan)})">${net('M-32 0H32M0 -32V32', '#c98d50', 9)}</g>` + cham(X, -36, 10, '#f2c94c') }
    return s
  }
  const NGUOI_N = ['b', 'c']
  CANH.济 = {
    lon: 1, dat: 955, D: 8.6,
    vai: {
      b: { ai: 'muctinh', x: 682, y: 955, lon: 2.3, them: ['mieng 0 meu 2.4 cuoi 4.4 cuoito'] },
      c: { ai: 'muctinh', x: 884, y: 955, lon: 2.3, them: ['mieng 0 meu 3.3 cuoi 5.2 cuoito'] },
      muc: { ai: 'muctinh', x: 190, y: 962, lon: 3.35, them: ['aomau cam', 'mieng 0 cuoi 5.4 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      NGUOI_N.forEach((k, i) => {
        const q = the[k]; anHai(q); q.dat = 0
        const am = tron1((ta - 3.9 - i * 0.9) / 0.5)
        q.dx += 2 * S(ta * 50 + i) * (1 - am); q.q += 0.07 * (1 - am); q.gx = -0.9; q.gy = ta < 2.0 + i * 0.9 ? 0.6 : 0
        if (am < 0.5 && ta < 2.0 + i * 0.9) q.mat = 'ngu'; else if (am > 0.9) q.mat = 'vui'
      })
      const p = the.muc; anHai(p); p.dat = 0
      const day = tron1((ta - 0.3) / 1.1)
      toiCho(p, vai.muc.m, tron(160, 190, day), 962)
      buocDi(p, ta * 14, doan(ta, 0.3, 1.2))
      p.rot += 5 * doan(ta, 0.3, 1.2)
      p.gx = 0.9; p.gy = 0
      if (ta > 5.6) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Ms = NGUOI_N.map((k) => x.vai[k].m), sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], Tn = [[tay2(x), tay2(x)], [tay2(x), tay2(x)]], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const tuyet_ = (n, to, pha) => Array.from({ length: n }, (_, i) => { const X = ((i * 173 + 30 * S(ta + i)) % 1040) - 10, Y = ((i * 251 + pha + ta * (80 + (i % 3) * 24)) % 1080) - 40; return cham(f(X), f(Y), to + (i % 3) * 3, '#e9f1f8') }).join('')
        let s = nen('#31446f') + cham(130, 150, 62, '#ffe9a8') + cham(158, 132, 54, '#31446f')
        for (const [X, Y, w, ht] of [[300, 330, 170, 360], [492, 420, 150, 270], [760, 300, 190, 390]]) { s += khoiW(X, Y, w, ht + 200, 14, '#4a5d8c'); for (let c = 0; c < 2; c++) for (let r = 0; r < 3; r++) s += khoiW(X + 24 + c * (w * 0.45), Y + 36 + r * 82, w * 0.24, 40, 6, '#ffd98a') }
        s += khoiW(-20, 900, 1044, 160, 0, '#e9f1f8') + tuyet_(34, 7, 0)
        sau(mo(h, s))
        let v = ''
        const day = tron1((ta - 0.3) / 1.1), xX = tron(410, 448, day)
        v += `<g transform="translate(${f(xX)} 966)">${xeChao(day * 70, ta)}</g>`
        const mienXe = [xX + 20, 660]
        // Bát cháo và chăn bay từ xe sang từng bạn.
        NGUOI_N.forEach((k, i) => {
          const m = Ms[i], q = the[k]
          const uc = kep((ta - 3.9 - i * 0.9) / 0.55)
          if (uc > 0) {
            if (uc < 1) { const [X, Y] = cung(mienXe, m.raSan(q, [0, -6]), uc, 230); v += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(-20 * (1 - uc))}) scale(${r2(m.s * tron(0.4, 1, uc))})">${chan(i ? '#8a5bc4' : '#e2402f', '#ffd9b0')}</g>` }
            else v += theo(m, q, chan(i ? '#8a5bc4' : '#e2402f', '#ffd9b0'))
          }
          const ub = kep((ta - 2.0 - i * 0.9) / 0.55)
          if (ub > 0) { const dich = m.raSan(q, [0, -9]); const [X, Y] = cung(mienXe, dich, ub, 250); v += G(X, Y, 0, 0.82, batChao()) }
        })
        ve(mo(h, v))
        let nem = 0
        for (const t0 of [2.0, 2.9, 3.9, 4.8]) nem = Math.max(nem, doan(ta, t0 - 0.25, t0 + 0.2))
        thaTua(T[0], Mm, p, -1)
        const can = [xX - 188, 776]
        if (ta < 1.6) chuyen(T[1], Mm, p, 1, 1 - tron1((ta - 1.35) / 0.25), [can[0] - 40, 900], can)
        else if (nem > 0.02) chuyen(T[1], Mm, p, 1, nem, Mm.raSan(p, [64, -40]), Mm.raSan(p, [60, -92]))
        else thaTua(T[1], Mm, p, 1)
        NGUOI_N.forEach((k, i) => {
          const m = Ms[i], q = the[k], co_ = tron1((ta - 2.55 - i * 0.9) / 0.25)
          for (const b of [-1, 1]) { if (co_ > 0.02) chuyen(Tn[i][(b + 1) / 2], m, q, b, co_, m.raSan(q, [b * 46, -6]), m.raSan(q, [b * 15, -4])); else thaTua(Tn[i][(b + 1) / 2], m, q, b) }
        })
        let o = tuyet_(8, 6, 500)
        NGUOI_N.forEach((k, i) => { const t0 = 4.6 + i * 0.9; o += trai((i ? 884 : 682), 560 - 10 * S(ta * 3 + i), hienNay(ta, t0) * 1.2) })
        if (ta > 6.0) o += trai(190, 430 - 10 * S(ta * 3), hienNay(ta, 6.0) * 1.1)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 境: trạm biên giới đóng dấu rồi nâng thanh chắn ================= */
  // 0.4–1.4 mực tới trạm · 1.6 đưa hộ chiếu · 2.9 "cộp" đóng dấu · 3.5 thanh chắn nâng · 4.3–5.8 bước qua vạch sang bên kia.
  const hoChieu = () => khoiW(-44, -58, 88, 116, 12, '#7a2e3a', VT) + cham(0, -8, 24, 'none', 'stroke="#f2c94c" stroke-width="6"') + net('M-24 -8H24M0 -32Q-16 -8 0 16M0 -32Q16 -8 0 16', '#f2c94c', 4) + net('M-22 34H22', '#f2c94c', 7)
  CANH.境 = {
    lon: 1, dat: 955, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 196, y: 958, lon: 3.35, them: ['aomau luc', 'mieng 0 cuoi 2.9 ha 3.4 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anHai(p); p.dat = 0
      const toi_ = tron1((ta - 0.4) / 0.9), qua = tron1((ta - 4.25) / 1.6)
      toiCho(p, vai.muc.m, tron(tron(196, 252, toi_), 790, qua), 958)
      buocDi(p, ta * 15, doan(ta, 0.4, 1.1) + doan(ta, 4.25, 5.6))
      if (ta < 3.4) { p.gx = 0.9; p.gy = ta > 2.6 ? -0.5 : -0.2 } else if (ta < 4.25) { p.gx = 0.9; p.gy = -0.9 } else if (ta > 6.0) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#cfeafc') + may(200, 120, 0.7)
        s += mien('M-20 760Q120 500 300 700Q420 560 640 760Z', '#8fb37a') + mien('M560 760Q760 520 900 690Q980 620 1044 660V760Z', '#d9b26a')
        s += khoiW(-20, 750, 664, 300, 0, '#9fc48a') + khoiW(644, 750, 400, 300, 0, '#e6c993') + `<path d="M644 752V1044" stroke="#fffdf6" stroke-width="18" stroke-dasharray="36 28" fill="none"/>`
        // Trạm gác với chú lính trong ô cửa.
        s += khoiW(374, 372, 270, 438, 16, '#e2e8ee', VT) + mien('M350 384L509 286L668 384Z', '#2f62c9', VT) + khoiW(400, 436, 218, 234, 16, '#bfe4f7', 'stroke="#2f62c9" stroke-width="10"')
        s += `<g transform="translate(522 ${f(640 + 6 * xung(ta, 2.85, 3.15))}) scale(1.55)">${mucPhang('#2f62c9', ta > 3.0 ? 'M-13 -37Q0 -24 13 -37' : 'M-10 -34H10') + mien('M-30-98C-32-124-18-132 0-132C18-132 32-124 30-98Z', '#2f62c9', VA) + mien('M-36-100Q0-110 36-100Q36-92 26-92Q0-99-26-92Q-36-92-36-100Z', '#1f3f80', VA) + cham(0, -116, 7, '#f2c94c')}</g>`
        s += khoiW(384, 670, 250, 34, 10, '#8f9aa3', VT) + khoiW(400, 706, 218, 100, 8, '#c5ced6')
        sau(mo(h, s))
        let v = ''
        const mo_ = tron1((ta - 3.5) / 0.6)
        v += khoiW(938, 752, 46, 210, 12, '#6d7680', VT) + `<g transform="translate(960 790) rotate(${f(84 * mo_)})">${khoiW(-286, -20, 306, 40, 20, '#e2554a', VT) + net('M-246 -16l-22 32M-176 -16l-22 32M-106 -16l-22 32M-40 -16l-22 32', '#fffdf6', 18)}</g>` + cham(960, 790, 18, '#f2c94c', 'stroke="#fffdf6" stroke-width="5"')
        // Hộ chiếu: đưa lên bệ, được đóng dấu, lấy lại.
        const dua = tron1((ta - 1.6) / 0.5), lay = tron1((ta - 3.5) / 0.45)
        const cam = Mm.raSan(p, [58, -40]), be = [426, 668]
        const P = tron2(tron2(cam, be, dua), cam, lay)
        v += `<g transform="translate(${f(P[0])} ${f(P[1])}) rotate(${f(-10 * (1 - dua * (1 - lay)))})">${hoChieu() + (ta > 2.95 ? cham(10, 12, 28, 'none', 'stroke="#2fa85a" stroke-width="9"') + net('M-4 12l10 11l20 -22', '#2fa85a', 9) : '')}</g>`
        // Con dấu trong tua chú lính.
        const xuong = tron1((ta - 2.65) / 0.25) * (1 - tron1((ta - 3.05) / 0.25)), giu = tron1((ta - 2.2) / 0.3) * (1 - tron1((ta - 3.3) / 0.3))
        const dauP = [tron(470, 428, tron1((ta - 2.3) / 0.35)), tron(tron(640, 566, giu), 660, xuong)]
        if (giu > 0.02) {
          v += net(`M500 652Q462 668 ${f(dauP[0] + 12)} ${f(dauP[1] - 40)}`, '#fffdf6', 27) + net(`M500 652Q462 668 ${f(dauP[0] + 12)} ${f(dauP[1] - 40)}`, M.muc, 19)
          v += `<g transform="translate(${f(dauP[0])} ${f(dauP[1])})">${khoiW(-13, -64, 26, 44, 10, '#8a5a32', VT) + khoiW(-32, -24, 64, 30, 8, '#c23b2e', VT)}</g>`
        }
        ve(mo(h, v))
        const tua = (1 - tron1((ta - 2.15) / 0.3)) + tron1((ta - 3.5) / 0.3)
        thaTua(T[0], Mm, p, -1)
        if (tua > 0.02) chuyen(T[1], Mm, p, 1, Math.min(1, tua), [P[0] - 90, P[1] + 110], [P[0] - 20, P[1] + 40]); else thaTua(T[1], Mm, p, 1)
        let o = ''
        // Dấu đóng phóng to.
        const k = hienNay(ta, 3.0) * (1 - tron1((ta - 4.6) / 0.3))
        o += G(196, 290, -6, k, khoiW(-140, -112, 280, 224, 22, '#fffdf6', `stroke="#7a2e3a" stroke-width="14"`) + net('M-108 -74H20M-108 70H-20M36 70H108', '#d9c9b0', 10) + `<g transform="translate(12 -4) rotate(-12)">${cham(0, 0, 74, 'none', 'stroke="#2fa85a" stroke-width="11"') + cham(0, 0, 56, 'none', 'stroke="#2fa85a" stroke-width="5"') + net('M-32 2L-9 26L35-24', '#2fa85a', 19)}</g>`)
        if (ta > 2.88 && ta < 3.4) o += mo(1 - (ta - 2.88) / 0.52, net('M352 610l-34 -26M346 672h-44M360 724l-30 26', '#e2231a', 14))
        if (ta > 6.0) o += chumSao([[680, 520, 30], [960, 500, 24], [720, 420, 22]], ta, tron1((ta - 6.0) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 据: thám tử so dấu giác hút trên lọ kẹo với từng con ================= */
  // Dấu trên lọ phóng thành thẻ · 2.0 con thứ nhất: khác (X) · 3.1 con thứ hai: khác (X) · 4.4 con thứ ba: khớp (tích) · chỉ vào nó.
  const DAU = [
    [[-38, -24, 20], [2, 12, 27], [42, -18, 15], [32, 36, 12]],
    [[-30, -32, 14], [16, -34, 14], [-14, 8, 14], [32, 14, 14], [-28, 40, 14]],
    [[-28, 0, 27], [30, 0, 27]],
    [[-38, -24, 20], [2, 12, 27], [42, -18, 15], [32, 36, 12]],
  ]
  const dauHut = (ds, m = '#8a5bc4') => ds.map(([x, y, r]) => cham(x, y, r, '#e9dcf7', `stroke="${m}" stroke-width="7"`) + cham(x, y, r * 0.28, m)).join('')
  const theDau = (ds, vien = M.muc, day = 7) => khoiW(-74, -70, 148, 140, 18, '#fffdf6', `stroke="${vien}" stroke-width="${day}"`) + dauHut(ds)
  const NGHI = [{ k: 'a', x: 560, ao: 'son' }, { k: 'b', x: 729, ao: 'nghe' }, { k: 'c', x: 898, ao: 'luc' }]
  const T_SO = [1.6, 2.7, 3.9]
  CANH.据 = {
    lon: 1, dat: 955, D: 8.6,
    vai: {
      ...Object.fromEntries(NGHI.map((d, i) => [d.k, { ai: 'muctinh', x: d.x, y: 955, lon: 2.05, them: ['aomau ' + d.ao, i === 2 ? 'mieng 0 cuoi 4.6 ha 6.2 meu' : 'mieng 0 cuoi'] }])),
      muc: { ai: 'muctinh', x: 164, y: 958, lon: 3.2, them: ['mieng 0 ngang 4.8 cuoito'] },
    },
    dien: [],
    sua(the, ta) {
      NGHI.forEach((d, i) => { const q = the[d.k]; anHai(q); q.dat = 0; q.gx = -0.7; q.gy = -0.5; if (i === 2 && ta > 4.6) { q.gy = 0.8; q.gx = 0.6 * S(ta * 8); q.dx += 1.4 * S(ta * 40) } if (i < 2 && ta > 4.8) { q.gx = 0.9; q.gy = 0 } })
      const p = the.muc; anHai(p); p.dat = 0
      p.gx = 0.9; p.gy = ta < 1.2 ? 0.3 : -0.6
      if (ta > 4.7) { p.rot += 9 * tron1((ta - 4.7) / 0.35); p.gy = 0 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Ms = NGHI.map((d) => x.vai[d.k].m), sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], Tn = NGHI.map(() => [tay2(x), tay2(x)]), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f8e7c8') + khoiW(-20, 950, 1044, 100, 0, '#b98a62') + net('M-20 950H1044', '#8a6444', 9)
        // Vạch đo chiều cao sau lưng ba đứa bị hỏi.
        s += khoiW(470, 330, 530, 560, 18, '#e6d5b6')
        for (let y = 400; y < 880; y += 96) s += net(`M486 ${y}H984`, '#c9b283', 6)
        s += khoiW(328, 824, 148, 30, 10, '#c98d50', VT) + khoiW(346, 852, 20, 104, 6, '#8a5a32', VT) + khoiW(440, 852, 20, 104, 6, '#8a5a32', VT)
        sau(mo(h, s))
        let v = ''
        // Lọ kẹo có vệt dấu.
        v += `<g transform="translate(402 824)">${khoiW(-68, -168, 136, 168, 30, '#cfeaf6', `stroke="${M.muc}" stroke-width="7"`)}${khoiW(-50, -198, 100, 36, 10, '#e2402f', VT)}${[[-34, -30, '#f2b632'], [6, -28, '#e2402f'], [40, -34, '#3b9a73'], [-14, -62, '#f27d9b'], [28, -66, '#f2b632']].map(([a, b, m]) => cham(a, b, 20, m, 'stroke="#fffdf6" stroke-width="5"')).join('')}<g transform="translate(0 -112) scale(0.62)">${dauHut(DAU[0])}</g></g>`
        NGHI.forEach((d, i) => {
          const dung_ = i === 2, ra = ta > T_SO[i] + 0.55
          const nh = dung_ && ta > 4.6 ? 0.5 + 0.5 * C((ta - 4.6) * 7) : 0
          v += G(d.x, 590, 0, hienNay(ta, 0.4 + i * 0.12) * (1.08 + 0.05 * nh), mien('M-16 64L0 100L16 64Z', ra ? (dung_ ? '#2fa85a' : '#e2231a') : M.muc) + theDau(DAU[i + 1], ra ? (dung_ ? '#2fa85a' : '#e2231a') : M.muc, ra ? 14 : 7))
        })
        // Thẻ mẫu chạy từ lọ sang từng con.
        const ra_ = tron1((ta - 0.9) / 0.5)
        let X = tron(402, 320, ra_), Y = tron(712, 380, ra_)
        NGHI.forEach((d, i) => { const u = tron1((ta - T_SO[i] + 0.05) / 0.45); X = tron(X, d.x, u); Y = tron(Y, 404, u) })
        if (ta > 0.9) v += G(X, Y, 0, tron(0.42, 1, ra_), theDau(DAU[0], '#8a5bc4', 12))
        ve(mo(h, v))
        NGHI.forEach((d, i) => buongTay(Tn[i], Ms[i], the[d.k]))
        thaTua(T[0], Mm, p, -1)
        // Tua phải cầm kính lúp soi lọ.
        const cam = Mm.raSan(p, [66, -52])
        const chi = tron1((ta - 4.9) / 0.35)
        chuyen(T[1], Mm, p, 1, 1, Mm.raSan(p, [60, -12]), cam)
        let o = `<g transform="translate(${f(cam[0])} ${f(cam[1])}) rotate(${f(tron(-30, -52, chi))})">${net('M0 14V-30', '#fffdf6', 30) + net('M0 14V-30', '#8a5a34', 18) + cham(0, -66, 40, 'rgba(207,234,246,.6)', 'stroke="#fffdf6" stroke-width="20"') + cham(0, -66, 40, 'none', 'stroke="#e6b23a" stroke-width="11"')}</g>`
        o += theo(Mm, p, MU_TT() + AO_TT())
        NGHI.forEach((d, i) => {
          const k = hienNay(ta, T_SO[i] + 0.55)
          o += i < 2 ? G(d.x, 502, 0, k * 0.7, cham(0, 0, 60, '#e2402f', 'stroke="#fffdf6" stroke-width="9"') + net('M-24-24L24 24M24-24L-24 24', '#fffdf6', 18)) : tich(d.x + 44, 506, k * 0.8)
        })
        if (ta > 4.7) o += G(954, 884 + 8 * ((ta * 1.3) % 1), 0, hienNay(ta, 4.7), mien('M0 -26C10 -8 18 2 18 10A18 18 0 1 1 -18 10C-18 2 -10 -8 0 -26Z', '#3fa7e8', 'stroke="#fffdf6" stroke-width="5"'))
        if (ta > 5.0) o += G(898, 250 + 14 * S(ta * 6), 0, hienNay(ta, 5.0), muiTen('M0 -60V40M-40 4L0 44L40 4', '#e2231a', 28))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 况: ba màn hình ba góc phố, ghi lại tình hình từng nơi ================= */
  // 0.8 nhìn màn 1 (thông) rồi ghi · 2.4 màn 2 (tắc) · 4.0 màn 3 (mưa) · 6.0 cả ba đã ghi.
  const xeNho = (m) => mien('M-42 0V-18Q-42 -24 -34 -25L-22 -27L-12 -44Q-9 -48 -2 -48H18Q24 -48 28 -43L36 -27Q44 -25 44 -18V0Z', m, 'stroke="#fffdf6" stroke-width="4" stroke-linejoin="round"') + mien('M-16 -28L-8 -41H4V-28ZM10 -28V-41H20L27 -28Z', '#cfe4ea') + [-24, 26].map((X) => cham(X, 1, 11, M.muc, 'stroke="#fffdf6" stroke-width="3"')).join('')
  const O_M = [182, 512, 842], T_M = [0.7, 2.3, 3.9]
  const mayMua = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${mien('M-60 14Q-72 -14 -44 -18Q-40 -50 -6 -40Q18 -60 38 -30Q66 -34 62 -6Q66 16 40 16H-40Q-56 18 -60 14Z', '#8fa3b5', VT) + net('M-36 34l-8 18M-2 34l-8 18M32 34l-8 18', '#3fa7e8', 9)}</g>`
  CANH.况 = {
    lon: 1, dat: 960, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 336, y: 964, lon: 3.25, them: ['aomau cham', 'mieng 0 ngang 2.3 meu 3.9 ngang 5.8 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anHai(p); p.dat = 0
      const i = ta < T_M[1] ? 0 : ta < T_M[2] ? 1 : 2
      if (ta < 5.8) { const viet = ta > T_M[i] + 0.7; p.gx = viet ? 0.9 : (i - 0.4) * 0.8; p.gy = viet ? 0.3 : -0.9 } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x), id = [0, 1, 2].map(() => maId('mh'))
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#dfe7f2') + khoiW(-20, 955, 1044, 100, 0, '#b98a62')
        O_M.forEach((X, i) => {
          const sang = ta > T_M[i] && ta < (T_M[i + 1] ?? 5.8)
          s += net(`M${X} 350V390M${X - 50} 394H${X + 50}`, '#4d5964', 18) + khoiW(X - 152, 84, 304, 270, 24, sang ? '#f2a81a' : '#4d5964', VT)
          let r = khoiW(X - 134, 102, 268, 234, 8, i === 2 ? '#9fb4c8' : '#bfe4f7') + khoiW(X - 134, 252, 268, 84, 0, '#8d949c') + `<path d="M${X - 134} 296H${X + 134}" stroke="#fffdf6" stroke-width="7" stroke-dasharray="26 20" fill="none"/>`
          r += khoiW(X - 110, 150, 58, 102, 4, '#f1c9a5') + khoiW(X - 36, 180, 64, 72, 4, '#d9c4e0') + khoiW(X + 46, 132, 62, 120, 4, '#f3e0b0')
          if (i === 0) for (let j = 0; j < 2; j++) { const u = (ta * 0.42 + j * 0.5) % 1; r += `<g transform="translate(${f(X - 190 + 380 * u)} ${j ? 322 : 284})">${xeNho(j ? '#3b9a73' : '#3fa7d6')}</g>` }
          if (i === 1) { [[-96, 284], [-6, 284], [84, 284], [-60, 326], [30, 326], [120, 326]].forEach(([dx, Y], j) => { r += `<g transform="translate(${f(X + dx + 2 * S(ta * 30 + j) * xung((ta * 1.4) % 1, 0, 0.3))} ${Y})">${xeNho(['#e2402f', '#f2b632', '#8a5bc4'][j % 3])}</g>` }); r += net(`M${X - 60} 232l-6 -18M${X + 26} 232v-20M${X + 108} 236l8 -18`, '#e2231a', 8) }
          if (i === 2) { r += mayMua(X, 152, 0.9) + `<g transform="translate(${f(X - 20 + 50 * S(ta * 0.8))} 316)">${xeNho('#2f62c9')}</g>`; for (let j = 0; j < 22; j++) { const rx = X - 130 + ((j * 47) % 260), ry = 110 + ((j * 83 + ta * 420) % 220); r += net(`M${f(rx)} ${f(ry)}l-5 20`, '#2f7fd0', 5) } }
          s += `<clipPath id="${id[i]}"><rect x="${X - 134}" y="102" width="268" height="234" rx="8"/></clipPath><g clip-path="url(#${id[i]})">${r}</g>`
        })
        sau(mo(h, s))
        // Sổ ghi ba dòng.
        let v = khoiW(548, 464, 408, 474, 26, '#c98d50', VT) + khoiW(572, 500, 360, 414, 14, '#fffdf6')
        v += [0, 1, 2, 3].map((i) => khoiW(604 + i * 82, 452, 22, 62, 10, '#8f9aa3', VT)).join('')
        v += net('M596 636H908M596 774H908', '#c9d6dd', 7)
        const ghi = (i) => hienNay(ta, T_M[i] + 0.95)
        v += G(668, 596, 0, ghi(0), xeNho('#3fa7d6')) + G(836, 580, 0, ghi(0), cham(0, 0, 36, '#2fa85a') + net('M-17 1l12 13l23 -25', '#fffdf6', 11))
        v += G(636, 732, 0, ghi(1), [0, 1, 2].map((j) => `<g transform="translate(${j * 66} 0) scale(0.76)">${xeNho(['#e2402f', '#f2b632', '#8a5bc4'][j])}</g>`).join('')) + G(866, 716, 0, ghi(1), cham(0, 0, 36, '#e2402f') + net('M0 -18v20', '#fffdf6', 12) + cham(0, 17, 7, '#fffdf6'))
        v += G(668, 836, 0, ghi(2), mayMua(0, 0, 0.9)) + G(836, 844, 0, ghi(2), mien('M0 -34C16 -8 26 4 26 14A26 26 0 1 1 -26 14C-26 4 -16 -8 0 -34Z', '#3fa7e8', VT))
        ve(mo(h, `<g transform="translate(0 34)">${v}</g>`))
        thaTua(T[0], Mm, p, -1)
        const vi = tron1((ta - 1.2) / 0.3) * (1 - tron1((ta - 5.4) / 0.3))
        const Y = tron(tron(674, 800, tron1((ta - T_M[1] - 0.45) / 0.3)), 918, tron1((ta - T_M[2] - 0.45) / 0.3))
        const viet = Math.max(...T_M.map((t0) => doan(ta, t0 + 0.75, t0 + 1.25)))
        const ngoi = [580 + 30 * S(ta * 18) * viet, Y - 10]
        if (vi > 0.02) chuyen(T[1], Mm, p, 1, vi, Mm.raSan(p, [56, -15]), [ngoi[0] - 44, ngoi[1] + 36]); else if (ta > 5.8) chuyen(T[1], Mm, p, 1, tron1((ta - 5.8) / 0.3), Mm.raSan(p, [60, -30]), Mm.raSan(p, [54, -76])); else thaTua(T[1], Mm, p, 1)
        let o = vi > 0.02 ? mo(vi, net(`M${f(ngoi[0])} ${f(ngoi[1])}l-52 46`, '#fffdf6', 26) + net(`M${f(ngoi[0])} ${f(ngoi[1])}l-52 46`, '#f2b632', 15)) : ''
        if (ta > 6.0) o += chumSao([[530, 440, 28], [976, 430, 24], [470, 620, 22]], ta, tron1((ta - 6.0) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 营: mở quán, bày, nấu, bán, đếm tiền, đóng cửa, hôm sau lại mở ================= */
  // 0.3 kéo cửa, biển mặt trời · 1.2 bày bánh · 2.0 nấu · 3.0 khách tới mua · 4.1 đếm ba đồng · 5.0 đêm, biển mặt trăng · 6.7 sáng, mở lại.
  const banhBao = () => mien('M-46 8C-50 -26 -24 -44 0 -44C24 -44 50 -26 46 8Q44 18 30 18H-30Q-44 18 -46 8Z', '#fff1c9', VM) + net('M-16 -30Q0 -16 16 -30M0 -42v18', '#d9b76a', 6)
  const dongXu = () => cham(0, 0, 30, '#f2b632', 'stroke="#fffdf6" stroke-width="6"') + net('M0 -13v26', '#a8741a', 8)
  const dem_ = (t) => tron1((t - 5.0) / 0.5) * (1 - tron1((t - 6.55) / 0.5))
  CANH.营 = {
    lon: 1, dat: 955, D: 8.6,
    vai: {
      khach: { ai: 'muctinh', x: 872, y: 966, lon: 2.3, rieng: 1, them: ['aomau tia', 'mieng 0 cuoi 3.4 cuoito'] },
      muc: { ai: 'muctinh', x: 298, y: 902, lon: 3.45, them: ['aomau cam', 'mieng 0 cuoito 1.2 cuoi 4.1 cuoito 5.3 ha 6.0 ngang 6.8 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const k = the.khach; anHai(k); k.dat = 0
      const toi_ = tron1((ta - 2.7) / 0.6), di = tron1((ta - 4.2) / 0.6)
      k.hien = 1; k.mo = toi_ * (1 - di); toiCho(k, vai.khach.m, tron(940, 862, toi_) + 78 * di, 966); buocDi(k, ta * 14, doan(ta, 2.7, 3.2) + doan(ta, 4.2, 4.7)); k.gx = -0.9
      const p = the.muc; anHai(p); p.dat = 0
      if (ta < 1.0) { p.gy = -0.8 } else if (ta < 2.0) { p.gy = 0.8 } else if (ta < 2.9) { p.gx = -0.9; p.gy = 0.5; p.rot += 4 * S(ta * 9) } else if (ta < 4.0) { p.gx = 0.9 } else if (ta < 5.0) { p.gy = 0.9; p.gx = 0.5 } else if (ta < 6.6) { p.mat = 'ngu'; p.q += 0.04 * S((ta - 5) * 2.4) } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mk = x.vai.khach.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], Tk = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, k = the.khach
        const d = dem_(ta), troi = pha53('#cfeafc', '#2f3d66', d)
        let s = nen(troi)
        s += mo(1 - kep(d * 1.8), cham(900, f(tron(130, 330, kep(d * 1.8))), 62, '#ffd34d')) + mo(d, cham(120, 130, 56, '#fff1b0') + cham(146, 114, 48, troi) + [[260, 70], [330, 150], [900, 90], [820, 190], [60, 260]].map(([X, Y]) => ngoiSao(X, Y, 18, '#fff1b0')).join(''))
        s += khoiW(-20, 950, 1044, 100, 0, '#b9a889')
        // Quán: vách trong, mái hiên sọc.
        s += khoiW(96, 250, 620, 706, 18, '#e8c48a', VT) + khoiW(130, 300, 552, 530, 10, '#f8e7c8')
        sau(mo(h, s))
        let v = ''
        // Cửa cuốn.
        const cao = 30 + 170 * (1 - tron1((ta - 0.3) / 0.6)) + 502 * (tron1((ta - 5.2) / 0.5) * (1 - tron1((ta - 6.65) / 0.5))), ngay = 1 - tron1((ta - 5.45) / 0.25) * (1 - tron1((ta - 6.7) / 0.25))
        v += khoiW(130, 300, 552, cao, 6, '#9aa7b5', VT)
        for (let y = 330; y < 300 + cao - 10; y += 34) v += net(`M142 ${y}H670`, '#7b8894', 6)
        v += mien('M70 196H742L770 300H42Z', '#fffdf6', VT)
        for (let i = 0; i < 4; i++) v += mien(`M${f(70 + i * 168 + 84)} 196h84l${f(9.3 - i)} 104h-91Z`, '#e2554a')
        for (let i = 0; i < 8; i++) v += cham(f(88 + i * 91), 300, 45, i % 2 ? '#e2554a' : '#fffdf6')
        // Quầy.
        v += khoiW(96, 858, 620, 98, 12, '#9a6232', VT) + khoiW(70, 832, 672, 36, 12, '#c98d50', VT)
        const bot = v.length
        // Nồi nấu trên quầy.
        const nau = ta > 1.9 && ta < 5.0
        v += `<g transform="translate(170 834)">${khoiW(-60, -86, 120, 86, 24, '#8f9aa3', VT) + khoiW(-70, -96, 140, 22, 10, '#b9c2c9', VT)}</g>`
        if (nau) for (let i = 0; i < 3; i++) { const u = (ta * 0.9 + i / 3) % 1; v += mo(S(PI * u), net(`M${132 + i * 40} ${f(724 - 80 * u)}q14 -18 0 -36t0 -36`, '#fffdf6', 11)) }
        // Bánh bày ra quầy; một cái sang tay khách.
        const ban = tron1((ta - 3.3) / 0.4)
        ;[0, 1, 2].forEach((i) => {
          const n = hienNay(ta, 1.2 + i * 0.22)
          if (i < 2) v += G(636 + i * 4, 814 - i * 50, 0, n * 0.94, banhBao())
          else { const [X, Y] = cung([718, 814], Mk.raSan(k, [-44, -26]), ban, 150); v += mo(ban > 0 ? Math.max(0, 1 - tron1((ta - 4.6) / 0.3)) : 1, G(X, Y, 0, n, banhBao())) }
        })
        // Ba đồng tiền đếm được.
        const tra = tron1((ta - 3.7) / 0.4)
        ;[0, 1, 2].forEach((i) => {
          if (ta < 3.7) return
          const xep = tron1((ta - 4.15 - i * 0.22) / 0.25)
          const tu = Mk.raSan(k, [-44, -26]), giua = [500 + i * 6, 816], cot = [446 + i * 60, 802]
          let P = cung(tu, giua, tra, 120); P = tron2(P, cot, xep)
          v += `<g transform="translate(${f(P[0])} ${f(P[1])}) scale(${r2(1 + 0.3 * xung(ta, 4.15 + i * 0.22, 4.5 + i * 0.22))})">${dongXu()}</g>`
        })
        v = v.slice(0, bot) + mo(ngay, v.slice(bot))
        // Biển treo: mặt trời = mở, mặt trăng = đóng.
        const lat = tron1((ta - 0.9) / 0.3), lat2 = tron1((ta - 5.45) / 0.3), lat3 = tron1((ta - 6.9) / 0.3)
        const mat = lat < 0.5 || (lat2 > 0.5 && lat3 < 0.5) ? 'trang' : 'troi'
        const hep = Math.abs(C(PI * lat)) * Math.abs(C(PI * lat2)) * Math.abs(C(PI * lat3))
        v += net('M786 320L810 420M870 320L846 420', '#8a5a32', 8) + net('M716 320H872', '#8a5a32', 16) + `<g transform="translate(828 488) scale(${r2(Math.max(0.06, hep))} 1)">${khoiW(-86, -76, 172, 152, 26, mat === 'troi' ? '#fff1b0' : '#4a5a86', VT) + (mat === 'troi' ? cham(0, 0, 34, '#f2a81a') + net('M0 -60v14M0 46v14M-60 0h14M46 0h14M-42 -42l10 10M32 32l10 10M42 -42l-10 10M-32 32l-10 10', '#f2a81a', 10) : cham(0, 0, 44, '#fff1b0') + cham(20, -14, 38, '#4a5a86'))}</g>`
        ve(mo(h, v))
        const keo_ = doan(ta, 0.3, 0.9) + doan(ta, 5.2, 5.6) + doan(ta, 6.65, 7.1)
        const bay_ = doan(ta, 1.15, 1.8), khuay = doan(ta, 2.0, 2.8)
        MO = h * ngay
        if (khuay > 0.02) chuyen(T[0], Mm, p, -1, khuay, [126, 800], [176 + 22 * S(ta * 10), 738]); else thaTua(T[0], Mm, p, -1)
        if (keo_ > 0.02) chuyen(T[1], Mm, p, 1, Math.min(1, keo_), Mm.raSan(p, [70, -60]), Mm.raSan(p, [62, -110]))
        else if (bay_ > 0.02) chuyen(T[1], Mm, p, 1, bay_, [500, 730], [580, 786])
        else if (ta > 7.1) chuyen(T[1], Mm, p, 1, tron1((ta - 7.1) / 0.3), Mm.raSan(p, [60, -34]), Mm.raSan(p, [58, -80]))
        else thaTua(T[1], Mm, p, 1)
        MO = h
        buongTay(Tk, Mk, k, k.mo > 0.5 ? 1 : 0)
        let o = ''
        if (ta > 5.8 && ta < 6.6) for (let i = 0; i < 3; i++) { const u = (ta * 0.8 + i / 3) % 1; o += mo(S(PI * u), so(360 + u * 90, 470 - u * 120, 'z', 54 + u * 36, '#fffdf6')) }
        if (ta > 7.3) o += chumSao([[780, 660, 28], [60, 520, 26], [800, 120, 30]], ta, tron1((ta - 7.3) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 察: thám tử soi lần theo vệt sữa tới ria mèo ================= */
  // Cốc sữa vơi, giọt nhỏ thành vệt · 0.8–3.2 kính lúp lần theo từng giọt · 3.6 tới ria mèo, phóng to vệt sữa · 4.8 mèo giật mình.
  const GIOT = [[318, 800], [404, 812], [492, 800], [580, 812], [668, 800]]
  const MEO_X = 794, BAN_S = 790
  CANH.察 = {
    lon: 1, dat: 930, D: 8.6,
    vai: {
      meo: { ai: 'meo53', x: MEO_X, y: BAN_S, lon: 2.55, rieng: 1 },
      muc: { ai: 'muctinh', x: 250, y: 878, lon: 3.6, them: ['mieng 0 ngang 3.8 ha 4.6 cuoi'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const c = the.meo; c.hien = 1; c.mo = tron1(ta / 0.35); c.dat = 0; c.mat = ta < 4.8 ? 'vui' : 'tron'; c.gx = -0.9
      if (ta > 4.8 && ta < 5.4) c.dy -= 5 * xung(ta, 4.8, 5.4)
      const p = the.muc; anHai(p); p.dat = 0
      const u = tron1((ta - 0.8) / 2.6)
      toiCho(p, vai.muc.m, tron(230, 505, u), 878)
      buocDi(p, ta * 11, doan(ta, 0.8, 3.1))
      p.rot += 8 * doan(ta, 0.6, 4.4)
      if (ta < 3.4) { p.gx = 0.8; p.gy = 0.9 } else if (ta < 5.0) { p.gx = 0.9; p.gy = -0.3 } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.meo.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x), id = maId('zm')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.meo
        const s = nen('#e8e3f2') + khoiW(90, 160, 170, 190, 20, '#bfe4f7', VT) + net('M175 166V344M96 255H254', '#fffdf6', 11)
        sau(mo(h, s))
        // Mặt bàn che chân mực, cốc sữa vơi, vệt giọt.
        let v = theo(Mm, p, MU_TT() + AO_TT()) + khoiW(-20, BAN_S - 8, 1044, 40, 10, '#c98d50', VT) + khoiW(-20, BAN_S + 30, 1044, 240, 0, '#9a6232') + net('M40 900H984', '#8a5a32', 9)
        v += `<g transform="translate(120 ${BAN_S})">${mien('M-52 -128H52L42 -6Q40 2 30 2H-30Q-40 2 -42 -6Z', '#e3f5fb', `stroke="${M.muc}" stroke-width="7" stroke-linejoin="round"`) + mien('M-44 -46H44L40 -10Q38 -5 30 -5H-30Q-38 -5 -40 -10Z', '#fffdf6') + mat2(0, -82, 20, 13, { gx: 0.8, kieu: 'tron' }) + net('M-12 -56Q0 -66 12 -56', M.muc, 6)}</g>`
        v += elip(226, 802, 40, 13, '#fffdf6', 'stroke="#9fb4c8" stroke-width="5"')
        GIOT.forEach(([X, Y], i) => { v += elip(X, Y, 24 + (i % 2) * 6, 11, '#fffdf6', 'stroke="#3fa7e8" stroke-width="5"') })
        // Ria dính sữa trên mép mèo.
        v += theo(Mc, c, mien('M-19-61Q-10-69 0-63Q10-69 19-61Q17-53 11-55Q9-48 4-54Q0-51-4-54Q-9-48-11-55Q-17-53-19-61Z', '#fffdf6', 'stroke="#9fb4c8" stroke-width="1.4"'))
        if (ta > 4.8) v += theo(Mc, c, net('M-30-92L-22-87M30-92L22-87', M.muc, 2.6) + cham(31, -78, 4, '#3fa7e8'))
        ve(mo(h, v))
        // Kính lúp lần theo vệt.
        const u = tron1((ta - 0.8) / 2.6), toiMeo = tron1((ta - 3.3) / 0.45)
        const lui = tron1((ta - 4.5) / 0.4)
        const kx = tron(tron(tron(318, 668, u), MEO_X - 8, toiMeo), 636, lui), ky = tron(tron(814, Mc.raSan(c, [0, -58])[1], toiMeo), 772, lui) - 6 * Math.abs(S(u * PI * 5)) * (1 - toiMeo)
        const can = [tron(kx - 92, kx - 118, toiMeo), tron(ky - 30, ky + 84, toiMeo)]
        thaTua(T[0], Mm, p, -1)
        chuyen(T[1], Mm, p, 1, tron1((ta - 0.3) / 0.35), [Mm.raSan(p, [66, -10])[0], Math.min(can[1] + 110, 860)], can)
        const G_ = [tron(can[0], kx, 0.5), tron(can[1], ky, 0.5)]
        let o = net(`M${f(can[0])} ${f(can[1])}L${f(G_[0])} ${f(G_[1])}`, '#fffdf6', 32) + net(`M${f(can[0])} ${f(can[1])}L${f(G_[0])} ${f(G_[1])}`, '#8a5a34', 19) + cham(f(kx), f(ky), 62, 'rgba(207,234,246,.35)', 'stroke="#fffdf6" stroke-width="24"') + cham(f(kx), f(ky), 62, 'none', 'stroke="#e6b23a" stroke-width="13"')
        // Phóng to: mép mèo có vệt sữa.
        const z = hienNay(ta, 3.85)
        if (z > 0.01) {
          let r = cham(0, 0, 200, '#6d6764') + [-1, 1].map((b) => net(`M${b * 40} 4L${b * 196} -30M${b * 44} 30L${b * 200} 24M${b * 40} 56L${b * 190} 80`, '#fffdf6', 9)).join('') + mien('M-86 20Q-90 -34 -40 -30Q-14 -28 0 -8Q14 -28 40 -30Q90 -34 86 20Q70 74 34 70Q12 68 0 46Q-12 68 -34 70Q-70 74 -86 20Z', '#fffdf6') + mien('M-26 -34H26L0 -8Z', '#e58f9c', 'stroke="#e58f9c" stroke-width="10" stroke-linejoin="round"')
          r += mien('M-116 8Q-70 -34 0 -2Q70 -34 116 8Q108 40 84 30Q78 70 56 38Q30 30 0 40Q-30 30 -56 38Q-78 70 -84 30Q-108 40 -116 8Z', '#fffdf6', 'stroke="#3fa7e8" stroke-width="9" stroke-linejoin="round"')
          const mm = Mc.raSan(c, [0, -58])
          o += mo(kep(z), `<path d="M600 296L${f(mm[0] + 6)} ${f(mm[1] - 22)}M500 500L${f(mm[0] - 30)} ${f(mm[1] + 14)}" stroke="#e6b23a" stroke-width="11" stroke-dasharray="6 26" stroke-linecap="round" fill="none"/>`) + G(430, 318, 0, z, `<clipPath id="${id}"><circle r="196"/></clipPath><g clip-path="url(#${id})">${r}</g>` + cham(0, 0, 200, 'none', 'stroke="#fffdf6" stroke-width="30"') + cham(0, 0, 200, 'none', 'stroke="#e6b23a" stroke-width="16"'))
        }
        if (ta > 5.0) o += G(800, 300, 0, hienNay(ta, 5.0), khungChu(0, 0, '!', 96, '#ffe873'))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 势: đàn trâu rừng ầm ầm, mọi thứ dạt sang hai bên ================= */
  // 0.4 đàn trâu hiện ở xa · to dần, bụi mù, đất rung · 2.0 mực, thỏ, bụi cây dạt sang hai bên · 5.0 đàn trâu sừng sững.
  const trau = (t, pha) => {
    let s = [-62, -24, 24, 62].map((X, i) => { const n = Math.max(0, S(t * 17 + pha + i * PI)) * 18; return khoiW(X - 15, -64 - n, 30, 70, 10, '#4a3326', 'stroke="#fffdf6" stroke-width="5"') }).join('')
    s += mien('M-104 -70C-124 -170 -70 -238 0 -238C70 -238 124 -170 104 -70Q80 -36 0 -36Q-80 -36 -104 -70Z', '#5c3f2e', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"')
    s += [-1, 1].map((b) => `<g transform="scale(${b} 1)">${mien('M38 -176C80 -176 116 -186 128 -236C160 -190 140 -130 52 -146Z', '#f1e3c4', 'stroke="#8a6444" stroke-width="6" stroke-linejoin="round"') + mien('M58 -130Q108 -140 116 -106Q84 -90 56 -108Z', '#5c3f2e', 'stroke="#fffdf6" stroke-width="5"')}</g>`).join('')
    s += mien('M-64 -160Q0 -194 64 -160Q70 -100 46 -60Q38 -16 0 -16Q-38 -16 -46 -60Q-70 -100 -64 -160Z', '#7a5644', 'stroke="#fffdf6" stroke-width="6"')
    s += mat2(0, -122, 30, 15, { gx: 0, gy: 0.3 }) + net('M-52 -150L-16 -136M52 -150L16 -136', M.muc, 10) + elip(0, -52, 42, 30, '#c99a86') + elip(-17, -52, 8, 11, '#4a2318') + elip(17, -52, 8, 11, '#4a2318')
    return s
  }
  const DAN = [[-82, -108, 0.62, 2.1], [96, -112, 0.62, 4.4], [-170, -46, 0.8, 1.2], [176, -50, 0.8, 3.3], [0, 0, 1, 0]]
  const bui = (x, y, k) => cham(f(x), f(y), f(46 * k), '#e9d3a8') + cham(f(x + 50 * k), f(y + 8 * k), f(34 * k), '#e9d3a8') + cham(f(x - 48 * k), f(y + 12 * k), f(30 * k), '#f2e2bd')
  const danK = (t) => tron1((t - 0.3) / 4.6)
  CANH.势 = {
    lon: 1, dat: 965, D: 8.6,
    vai: {
      tho: { ai: 'contho', x: 640, y: 965, lon: 1.9, rieng: 1 },
      muc: { ai: 'muctinh', x: 430, y: 968, lon: 3.05, them: ['aomau cham', 'mieng 0 cuoi 1.2 ha 3.4 meu 5.4 ha'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const t = the.tho; t.hien = 1; t.mo = tron1(ta / 0.3); t.dat = 0
      const v = tron1((ta - 1.8) / 0.6)
      toiCho(t, vai.tho.m, tron(640, 920, v), 965 - 190 * S(PI * v))
      t.rot += 22 * S(PI * v); if (ta > 1.2) t.mat = 'long'
      const p = the.muc; anHai(p); p.dat = 0
      const u = tron1((ta - 2.1) / 0.6)
      toiCho(p, vai.muc.m, tron(430, 162, u), 968 - 210 * S(PI * u))
      p.rot += -20 * S(PI * u) + 2.4 * S(ta * 44) * danK(ta) * (u > 0.99 || u < 0.01 ? 1 : 0)
      p.dy -= 3 * Math.abs(S(ta * 22)) * danK(ta)
      if (ta < 1.0) p.gy = -0.3; else { p.gx = ta < 2.7 ? 0.3 : 0.9; p.gy = -0.6 }
      if (ta > 2.0) p.mat = 'long'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, k = danK(ta)
        const rung_ = k * 7 * S(ta * 36)
        let s = nen('#f9dfa8') + cham(850, 190, 80, '#f08a3c')
        s += mien('M-20 520Q200 420 420 520T1044 500V640H-20Z', '#d9a35c') + khoiW(-20, 560, 1044, 500, 0, '#e2bd74')
        s += mien('M470 560H560L900 1044H130Z', '#d2a65e')
        const nen_2 = `<g transform="translate(0 ${f(rung_ * 0.4)})">${s}</g>`
        let v = ''
        const co = 0.26 + 0.86 * k, Yd = tron(560, 846, k)
        // Bụi mù cuốn sau đàn.
        if (k > 0.05) v += mo(Math.min(1, k * 2), [[-330, -120, 1.5], [330, -130, 1.6], [-180, -230, 1.3], [170, -240, 1.4], [0, -260, 1.5]].map(([dx, dy, r], i) => bui(512 + dx * co + 14 * S(ta * 4 + i), Yd + dy * co, r * co * (1 + 0.14 * S(ta * 6 + i * 2)))).join(''))
        DAN.forEach(([dx, dy, kk, pha]) => { const nhun = Math.abs(S(ta * 8.5 + pha)) * 20 * co * kk; v += G(512 + dx * co + rung_ * 0.5, Yd + dy * co - nhun, 0, Math.max(0.05, co * kk * 1.15), trau(ta, pha)) })
        if (k > 0.05) v += mo(Math.min(1, k * 2), [-260, -130, 0, 130, 260].map((dx, i) => bui(512 + dx * co, Yd + 8 + 12 * S(ta * 9 + i), co * (0.8 + 0.25 * S(ta * 7 + i)))).join(''))
        // Bụi cây, đá, khúc rào dạt ra hai mép.
        const vang = tron1((ta - 1.5) / 0.7)
        for (const [x0, y0, x1, y1, q, ve_] of [[250, 770, 66, 610, -360, cham(0, 0, 48, '#8fae5a', VT) + cham(40, 14, 36, '#8fae5a', VT) + cham(-40, 16, 34, '#8fae5a', VT)], [742, 760, 956, 600, 360, mien('M-52 26Q-56 -20 -14 -34Q34 -44 54 -6Q60 22 44 28Z', '#a89f93', VT)], [700, 640, 1130, 520, 420, net('M-44 36V-36M44 36V-36M-60 -16H60M-60 14H60', '#8a5a32', 18)]]) {
          const [X, Y] = cung([x0, y0], [x1, y1], vang, 150); v += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(q * vang)}) scale(${r2(tron(0.6, 1, vang))})">${ve_}</g>`
        }
        sau(mo(h, nen_2 + v))
        const so_ = tron1((ta - 1.2) / 0.3)
        for (const b of [-1, 1]) { if (so_ > 0.02) chuyen(T[(b + 1) / 2], Mm, p, b, so_, Mm.raSan(p, [b * 60, -28]), Mm.raSan(p, [b * 56, -74 - 6 * S(ta * 20)])); else thaTua(T[(b + 1) / 2], Mm, p, b) }
        let o = ''
        if (ta > 1.0 && ta < 2.6) o += G(512, 250, 0, hienNay(ta, 1.0) * (1 - tron1((ta - 2.3) / 0.25)), khungChu(0, 0, '!', 110, '#ffe873'))
        if (ta > 2.3) o += mo(doan(ta, 2.3, 3.0), net('M330 790H410M300 850H400M690 790H610M720 850H620', '#fffdf6', 16))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 属: chó lạc chạy tới đúng mực có hình trên vòng cổ ================= */
  // 0.6 chó chạy qua bạn thứ nhất (hình hoa) · 1.8 qua bạn thứ hai (hình lá) · 3.0 thấy hình mực khớp nhau · 4.6 nhảy vào lòng.
  const HINH_DEO = [
    cham(0, 0, 26, '#fffdf6', `stroke="#e2486a" stroke-width="7"`) + [0, 1, 2, 3, 4].map((i) => cham(f(11 * C(i * 1.2566 - 1.57)), f(11 * S(i * 1.2566 - 1.57)), 7, '#f27d9b')).join('') + cham(0, 0, 6, '#f2b632'),
    cham(0, 0, 26, '#fffdf6', `stroke="#2fa85a" stroke-width="7"`) + mien('M0 -16C16 -8 16 8 0 17C-16 8 -16 -8 0 -16Z', '#2fa85a') + net('M0 -8V20', '#fffdf6', 3.4),
    cham(0, 0, 26, '#ffd23f', `stroke="#f08a3c" stroke-width="7"`) + mien('M0-19C9-16 17-4 14-1Q10 1 10 5Q13 12 13 17Q10 20 8 16Q6 21 3 17Q1 22-2 17Q-4 21-7 17Q-9 20-13 17Q-13 12-10 5Q-10 1-14-1C-17-4-9-16 0-19Z', M.muc) + cham(-4, -3, 3, '#fffdf6') + cham(4, -3, 3, '#fffdf6'),
  ]
  CANH.属 = {
    lon: 1, dat: 955, D: 8.6,
    vai: {
      a: { ai: 'muctinh', x: 250, y: 876, lon: 2.35, them: ['mieng 0 cuoi 1.6 ngang'] },
      b: { ai: 'muctinh', x: 500, y: 876, lon: 2.35, them: ['mieng 0 cuoi 2.8 ngang'] },
      muc: { ai: 'muctinh', x: 858, y: 942, lon: 3.3, them: ['mieng 0 meu 3.2 ha 4.4 cuoito'] },
      cho: { ai: 'cho', x: 130, y: 996, lon: 3 },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, c = the.cho; anHai(p); p.dat = 0; c.dat = 0
      quayDuoc(vai.cho.m); c.lat = true
      const c1 = tron1((ta - 0.5) / 0.9), c2 = tron1((ta - 1.8) / 0.9), c3 = tron1((ta - 3.3) / 0.8), nhay_ = tron1((ta - 4.45) / 0.55)
      let X = tron(tron(tron(140, 330, c1), 500, c2), 566, c3), Y = 996
      if (nhay_ > 0) [X, Y] = cung([566, 996], [634, 950], nhay_, 170)
      toiCho(c, vai.cho.m, X, Y)
      const chay = doan(ta, 0.5, 1.2) + doan(ta, 1.8, 2.5) + doan(ta, 3.3, 3.9)
      c.dy -= 9 * Math.abs(S(ta * 13)) * chay; c.rot += 6 * S(ta * 13) * chay
      c.rot += -12 * S(PI * nhay_); if (ta > 5.0) { c.mat = 'vui'; c.dy -= 3 * Math.abs(S(ta * 9)) }
      for (const k of ['a', 'b']) { const q = the[k]; anHai(q); q.dat = 0; q.gx = kep((X - (k === 'a' ? 262 : 520)) / 200, -1, 1); q.gy = 0.8; if (ta > 5.2) { q.gx = 0.9; q.gy = 0.2; q.mat = 'vui' } }
      p.gx = -0.9; p.gy = ta < 3.0 ? 0 : 0.6; if (ta > 5.3) p.mat = 'vui'
      p.rot += -2 * tron1((ta - 4.6) / 0.4)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Md = x.vai.cho.m, Ms = [x.vai.a.m, x.vai.b.m], sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], Tn = [[tay2(x), tay2(x)], [tay2(x), tay2(x)]], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), c = the.cho, p = the.muc
        let s = nen('#d3eefc') + may(200, 140, 0.75) + may(720, 110, 0.6)
        for (const [X, r] of [[90, 110], [690, 100], [950, 120]]) s += net(`M${X} 600V800`, '#8a5a32', 28) + cham(X, 560, r, '#6fae5c', 'stroke="#fffdf6" stroke-width="8"')
        s += khoiW(-20, 780, 1044, 280, 0, '#a9d18e') + mien('M-20 940H1044V1044H-20Z', '#e8d3a8')
        sau(mo(h, s))
        let v = ''
        ;['a', 'b'].forEach((k, i) => { v += theo(Ms[i], the[k], `<g transform="translate(0 -84) scale(0.62)">${HINH_DEO[i]}</g>`) })
        v += theo(Mm, p, `<g transform="translate(0 -84) scale(0.62)">${HINH_DEO[2]}</g>`)
        // Thẻ hình mực đeo ở vòng cổ chó.
        const the_ = Md.raSan(c, [-20, -34])
        v += `<g transform="translate(${f(the_[0])} ${f(the_[1] + 8)}) rotate(${f(8 * S(ta * 9))}) scale(1.4)">${HINH_DEO[2]}</g>`
        ve(mo(h, v))
        ;['a', 'b'].forEach((k, i) => buongTay(Tn[i], Ms[i], the[k]))
        const om = tron1((ta - 4.4) / 0.4)
        if (om > 0.02) { chuyen(T[0], Mm, p, -1, om, [660, 1006], [584 + 4 * S(ta * 9), 956]); chuyen(T[1], Mm, p, 1, om, Mm.raSan(p, [62, -36]), Mm.raSan(p, [56, -82])) } else buongTay(T, Mm, p)
        let o = ''
        // Hai hình phóng to, giống hệt nhau.
        const z = hienNay(ta, 2.95) * (1 - tron1((ta - 6.2) / 0.3))
        if (z > 0.01) {
          o += G(512, 330, 0, z, khoiW(-240, -108, 480, 216, 50, '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + `<g transform="translate(-136 0) scale(2.7)">${HINH_DEO[2]}</g><g transform="translate(136 0) scale(2.7)">${HINH_DEO[2]}</g>` + net('M-30 -18H30M-30 18H30', '#2fa85a', 18))
          const mt = Mm.raSan(p, [0, -84])
          o += mo(z * tron1((ta - 3.3) / 0.3), `<path d="M300 440L${f(the_[0])} ${f(the_[1] - 30)}M724 440L${f(mt[0])} ${f(mt[1] - 42)}" stroke="#2fa85a" stroke-width="11" stroke-dasharray="6 26" stroke-linecap="round" fill="none"/>`)
        }
        for (let i = 0; i < 4; i++) o += trai(600 + i * 110, 500 - (i % 2) * 80 + 12 * S(ta * 3 + i), hienNay(ta, 5.1 + i * 0.22) * (0.9 + (i % 2) * 0.3))
        o_(mo(h, o))
      }
    },
  }
}
