/* CHỮ TRỪU TƯỢNG · 53. Khái niệm trừu tượng   (giao-viec-23.md)
   Mẻ 4: 确 实 适 宜 相 般 程 概 类 率. Hàm nhỏ ở đầu chép từ tt-53c.js. */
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

  /* ---------- Hàm riêng của mẻ 4 ---------- */
  const anHai = (p) => { anTay(p, 'T'); anTay(p, 'P') }
  const elip = (x, y, a, b, m, th = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="${m}" ${th}/>`
  const VM = `stroke="${M.muc}" stroke-width="7" stroke-linejoin="round"`
  const hienNay = (t, t0, d = 0.3) => nay((t - t0) / d)

  /* ================= 确: khoá cửa, kéo thử ba lần, ba dấu tích ================= */
  // 0.4–1.4 vặn chìa, khoá "cạch" · 2.0 / 3.0 / 4.0 kéo thử, cửa không nhúc nhích, mỗi lần một tích · 4.8 yên tâm.
  const KEO = [2.0, 3.0, 4.0]
  const keo = (t) => KEO.reduce((a, t0) => a + tron1((t - t0) / 0.22) * (1 - tron1((t - t0 - 0.5) / 0.2)), 0)
  CANH.确 = {
    lon: 1, dat: 955, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 372, y: 958, lon: 3.6, them: ['aomau cham', 'mieng 0 ngang 1.4 cuoi 4.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anHai(p); p.dat = 0
      const k = keo(ta), di = tron1((ta - 4.8) / 0.6)
      toiCho(p, vai.muc.m, tron(372 - 40 * k, 342, di), 958)
      p.rot += -11 * k; p.q -= 0.05 * k
      if (ta < 4.6) { p.gx = 0.9; p.gy = k > 0.4 ? -0.1 : 0.2 } else { p.mat = 'vui'; p.rot += 4 * S(ta * 4) * di; p.q += 0.02 * S(ta * 5) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f8e7c8') + khoiW(-20, 952, 1044, 100, 0, '#b98a62') + net('M-20 952H1044', '#8a6444', 9)
        // Khung cửa và cánh cửa.
        const rung_ = keo(ta) * 3 * S(ta * 42)
        s += khoiW(560, 188, 420, 766, 20, '#8a5a32', VT)
        s += `<g transform="translate(${f(rung_)} 0)">` + khoiW(586, 214, 368, 738, 10, '#c98d50', VT) + khoiW(628, 262, 284, 250, 16, '#b9793f') + khoiW(628, 700, 284, 200, 16, '#b9793f') + '</g>'
        sau(mo(h, s))
        const dong = hienNay(ta, 1.25, 0.25)
        // Khoá móc to có mắt: móc sập xuống là đã khoá.
        let v = `<g transform="translate(${f(794 + rung_)} 610)">`
        v += khoiW(-150, -34, 92, 40, 12, '#8f9aa3', VT)
        const nang = 1 - tron1((ta - 1.15) / 0.2)
        v += net(`M-54 -30V${f(-86 - 34 * nang)}C-54 ${f(-150 - 34 * nang)} 54 ${f(-150 - 34 * nang)} 54 ${f(-86 - 34 * nang)}V${f(-30 - 40 * nang)}`, '#fffdf6', 40) + net(`M-54 -30V${f(-86 - 34 * nang)}C-54 ${f(-150 - 34 * nang)} 54 ${f(-150 - 34 * nang)} 54 ${f(-86 - 34 * nang)}V${f(-30 - 40 * nang)}`, '#8f9aa3', 26)
        v += khoiW(-92, -44, 184, 154, 34, '#f2b632', VT) + mat2(0, 4, 36, 20, { gx: -0.7, kieu: ta > 1.25 && ta < 1.8 ? 'vui' : ta > 4.6 ? 'vui' : 'tron' })
        v += ta > 1.25 ? net('M-18 46Q0 62 18 46', M.muc, 7) : elip(0, 54, 11, 9, M.muc)
        v += elip(0, 82, 10, 13, M.muc) + '</g>'
        // Tay nắm cửa để kéo thử.
        v += `<g transform="translate(${f(636 + rung_ - 6 * keo(ta))} 690)">${khoiW(-22, -50, 44, 100, 22, '#d9a441', VT)}</g>`
        // Chìa khoá.
        const xoay = tron1((ta - 0.7) / 0.45), rut = tron1((ta - 1.45) / 0.25)
        const chia = [794 + rung_, 692 + 0 * rut]
        if (rut < 1) v += mo(1 - rut, `<g transform="translate(${f(chia[0])} ${f(chia[1])}) rotate(${f(-32 * xoay)})">${net('M0 0H-96M-66 0v24M-44 0v20', '#fffdf6', 30) + net('M0 0H-96M-66 0v24M-44 0v20', '#8f9aa3', 16) + cham(-112, 0, 28, 'none', 'stroke="#8f9aa3" stroke-width="17"')}</g>`)
        ve(mo(h, v))
        const cam = 1 - tron1((ta - 1.55) / 0.3), nam = tron1((ta - 1.6) / 0.3) * (1 - tron1((ta - 4.65) / 0.3))
        thaTua(T[0], Mm, p, -1)
        if (cam > 0.02) { const g = rad(-32 * xoay), C_ = [chia[0] - C(g) * 108, chia[1] - S(g) * 108]; chuyen(T[1], Mm, p, 1, cam, [C_[0] - 74, C_[1] + 130], C_) }
        else if (nam > 0.02) chuyen(T[1], Mm, p, 1, nam, [590 - 24 * keo(ta), 850 - 20 * keo(ta)], [642 + rung_ - 6 * keo(ta), 700])
        else if (ta > 4.9) chuyen(T[1], Mm, p, 1, tron1((ta - 4.9) / 0.3), Mm.raSan(p, [60, -30]), Mm.raSan(p, [56, -72]))
        else thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 1.25 && ta < 2.0) o += mo(doan(ta, 1.25, 1.7), net('M942 500l34 -24M948 560h42M936 450l20 -34', '#e2231a', 14))
        KEO.forEach((t0, i) => { o += tich(350 + i * 160, 100, hienNay(ta, t0 + 0.35) * (1 + 0.14 * xung(ta, 5.2, 5.6))) })
        if (ta > 5.2) o += chumSao([[196, 110, 28], [830, 100, 30], [120, 420, 22], [450, 300, 24]], ta, tron1((ta - 5.2) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 实: quảng cáo bánh to, mở hộp ra bánh thật bé tí ================= */
  // 0.4–2.0 mực mê tít biển quảng cáo · 2.2 mở nắp hộp · 2.8 bánh thật bé tí hiện ra · 3.3–hết bánh thật nháy đỏ.
  const banhTang = (kieu) => mien('M-96 0V-58H96V0Z', '#f8d9a0', VT) + mien('M-72 -58V-108H72V-58Z', '#fbe5bd', VT) + mien('M-96 -58H96V-40Q77 -22 58 -40Q38 -20 19 -40Q0 -20 -19 -40Q-38 -20 -58 -40Q-77 -22 -96 -40Z', '#f7a9bc', VT) + mien('M-72 -108Q-72 -128 -40 -128H40Q72 -128 72 -108V-94Q54 -80 36 -94Q18 -78 0 -94Q-18 -78 -36 -94Q-54 -80 -72 -94Z', '#f7a9bc', VT) + cham(0, -146, 22, '#e2231a', 'stroke="#fffdf6" stroke-width="6"') + mat2(0, -20, 34, 16, { gx: -0.5, kieu }) + net('M-12 -4Q0 2 12 -4', M.muc, 6)
  const BAN_T = 790, CHO_B = [618, 786]
  CANH.实 = {
    lon: 1, dat: 962, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 244, y: 965, lon: 3.55, them: ['aomau cam', 'mieng 0 cuoito 2.2 cuoi 2.9 ha 4.6 meu'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anHai(p); p.dat = 0
      if (ta < 2.0) { p.gx = 0.8; p.gy = -0.9; p.mat = 'long'; p.dy -= 10 * Math.abs(S(ta * 6)) * doan(ta, 0.5, 1.7); p.rot += 4 }
      else if (ta < 4.0) { p.gx = 0.9; p.gy = ta < 3.3 ? 0.2 : 0 } else { p.gx = S((ta - 4) * 2.6) > 0 ? 0.9 : 0.7; p.gy = S((ta - 4) * 2.6) > 0 ? -0.9 : 0.2 }
      p.q += 0.07 * tron1((ta - 4.4) / 0.4)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#d3eefc') + may(150, 120, 0.7) + khoiW(-20, 958, 1044, 90, 0, '#d9d3c6') + net('M-20 958H1044', '#fffdf6', 12)
        // Biển quảng cáo trên hai cột.
        s += net('M420 470V956M930 470V956', '#8f9aa3', 26) + khoiW(352, 48, 640, 470, 30, '#e2554a', VT) + khoiW(380, 76, 584, 414, 18, '#fff1c9')
        for (let i = 0; i < 7; i++) s += net(`M672 300L${f(672 + 270 * C(i * PI / 6 + PI))} ${f(300 + 210 * S(i * PI / 6 + PI))}`, '#ffe39a', 30)
        s += `<g transform="translate(672 462) scale(2.45)">${banhTang('vui')}</g>`
        sau(mo(h, s))
        let v = khoiW(452, BAN_T + 30, 26, 148, 6, '#8a5a32', VT) + khoiW(850, BAN_T + 30, 26, 148, 6, '#8a5a32', VT) + khoiW(424, BAN_T, 480, 34, 12, '#c98d50', VT)
        const mo_ = tron1((ta - 2.2) / 0.45)
        // Bánh thật bé tí, chỉ lộ khi nắp hộp mở và thành hộp hạ xuống.
        const n = hienNay(ta, 2.55, 0.35)
        if (mo_ > 0.5) v += G(CHO_B[0], CHO_B[1] - 8, 0, 0.62 * Math.max(n, 0.01), banhTang(ta > 3.3 ? 'tron' : 'vui'))
        // Hộp bánh to, rồi xẹp thành tấm đáy.
        const ha = tron1((ta - 2.45) / 0.35)
        const cao = tron(172, 12, ha)
        v += khoiW(CHO_B[0] - 128, CHO_B[1] - cao + 6, 256, cao, 14, '#8a5bc4', VT) + (ha < 0.5 ? net(`M${CHO_B[0]} ${f(CHO_B[1] - cao + 14)}V${CHO_B[1]}`, '#f2c94c', 30) : '')
        const nap = [tron(CHO_B[0], 800, mo_), tron(CHO_B[1] - 172, 930, mo_) - 130 * S(PI * mo_)]
        v += `<g transform="translate(${f(nap[0])} ${f(nap[1])}) rotate(${f(16 * mo_)})">${khoiW(-132, -24, 264, 42, 12, '#9d74d0', VT) + mien('M0 -24C-20 -68 -66 -50 -34 -28ZM0 -24C20 -68 66 -50 34 -28Z', '#f2c94c', VT)}</g>`
        ve(mo(h, v))
        const nang = tron1((ta - 1.85) / 0.3) * (1 - tron1((ta - 2.65) / 0.3))
        thaTua(T[0], Mm, p, -1)
        if (nang > 0.02) chuyen(T[1], Mm, p, 1, nang, [nap[0] - 170, nap[1] + 190], [nap[0] - 122, nap[1]])
        else if (ta > 4.4) chuyen(T[1], Mm, p, 1, tron1((ta - 4.4) / 0.3), Mm.raSan(p, [56, -16]), Mm.raSan(p, [48, 1]))
        else thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 3.3) {
          const nh = 0.5 + 0.5 * C((ta - 3.3) * 6.4)
          o += mo(tron1((ta - 3.3) / 0.2), cham(CHO_B[0], CHO_B[1] - 40, f(84 + 14 * nh), 'none', 'stroke="#fffdf6" stroke-width="26"') + cham(CHO_B[0], CHO_B[1] - 40, f(84 + 14 * nh), 'none', `stroke="${pha53('#ff6a55', '#d9180c', nh)}" stroke-width="16"`))
        }
        o += G(466, 640, 0, hienNay(ta, 2.9) * (1 - tron1((ta - 4.2) / 0.3)), khungChu(0, 0, '!', 82, '#ffe873'))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 适: ghế to lọt thỏm, ghế bé kẹt, ghế vừa thì ngả lưng ================= */
  // 0.5–1.0 ngồi ghế to, lọt thỏm · 1.8 sang ghế bé, kẹt · 3.0 đứng dậy ghế dính theo, "pặc" tuột ra · 4.0 ghế vừa · 4.6 ngả lưng, tích.
  const GHE3 = [{ x: 196, w: 340, seat: 832, lung: 262, tay: 668, m: '#e2685a' }, { x: 516, w: 150, seat: 884, lung: 660, tay: 800, m: '#3fa7d6' }, { x: 814, w: 290, seat: 850, lung: 488, tay: 764, m: '#6fae5c' }]
  const lungGhe = (g) => khoiW(g.x - g.w / 2 + 22, g.lung, g.w - 44, g.seat - g.lung, Math.min(46, g.w / 5), g.m, VT) + khoiW(g.x - g.w / 2 + 48, g.lung + 26, g.w - 96, Math.max(20, g.seat - g.lung - 80), 24, '#fff1c9', 'opacity=".45"')
  const truocGhe = (g) => {
    const t = Math.max(26, g.w * 0.14)
    let s = ''
    for (const X of [g.x - g.w / 2 + 16, g.x + g.w / 2 - 46]) s += khoiW(X, g.seat + 30, 30, 952 - g.seat - 30, 8, '#8a5a32', VT)
    s += khoiW(g.x - g.w / 2 + 6, g.seat, g.w - 12, 50, 18, g.m, VT)
    for (const b of [-1, 1]) { const X = g.x + b * (g.w / 2 - t / 2); s += khoiW(X - t / 2, g.tay, t, g.seat - g.tay + 40, 14, g.m, VT) + khoiW(X - t / 2 - 6, g.tay - 14, t + 12, 30, 14, '#fff1c9', VT) }
    return s
  }
  const HOP_G = [[0.45, 0.95], [1.9, 2.35], [3.75, 4.25]]
  CANH.适 = {
    lon: 1, dat: 955, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 372, y: 958, lon: 3.2, them: ['aomau nghe', 'mieng 0 cuoi 1.1 meu 1.9 cuoi 2.4 meu 3.5 ha 4.0 cuoi 4.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anHai(p); p.dat = 0
      const u = HOP_G.map(([a, b]) => kep((ta - a) / (b - a)))
      const D0 = [372, 958], D1 = [196, 880], D2 = [516, 884], D3 = [814, 862]
      let P = D0
      if (u[2] > 0) P = cung(D2, D3, muot(u[2]), 250); else if (u[1] > 0) P = cung(D1, D2, muot(u[1]), 300); else P = cung(D0, D1, muot(u[0]), 210)
      // Đứng dậy ở ghế bé thì ghế dính theo.
      const dinh = tron1((ta - 2.9) / 0.35) * (1 - tron1((ta - 3.45) / 0.15))
      P = [P[0], P[1] - 96 * dinh]
      toiCho(p, vai.muc.m, P[0], P[1])
      const lun = tron1((ta - 1.0) / 0.3) * (1 - u[1])
      p.q += 0.05 * lun
      const ket = tron1((ta - 2.35) / 0.15) * (1 - tron1((ta - 3.5) / 0.15))
      p.q -= 0.11 * ket; p.rot += 9 * ket * S(ta * 19) * (ta > 2.6 ? 1 : 0.3)
      const nga = tron1((ta - 4.5) / 0.45); p.rot += 11 * nga
      if (ta > 1.05 && ta < 1.9) { p.gy = -0.9; p.gx = 0.5 * S(ta * 6) } else if (ta > 4.6) p.mat = 'vui'; else if (ket > 0.5) { p.gy = -0.4; p.gx = 0.7 * S(ta * 9) } else p.gx = 0.5
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const dinh = tron1((ta - 2.9) / 0.35) * (1 - tron1((ta - 3.45) / 0.15)) + 0.001
        const ngoi = [ta > 0.8 && ta < 1.9, ta > 2.2 && ta < 3.6, ta > 4.1]
        let s = nen('#fbeed8') + khoiW(-20, 950, 1044, 100, 0, '#b98a62') + net('M-20 950H1044', '#8a6444', 9)
        let v = ''
        GHE3.forEach((g, i) => {
          const day = i === 1 ? -96 * dinh : 0, rg = i === 1 && dinh > 0.05 ? 4 * S(ta * 30) : 0
          const bao = (ruot) => `<g transform="translate(${f(rg)} ${f(day)})">${ruot}</g>`
          s += bao(lungGhe(g))
          if (ngoi[i]) v += bao(truocGhe(g)); else s += bao(truocGhe(g))
        })
        sau(mo(h, s)); ve(mo(h, v))
        const nga = tron1((ta - 4.6) / 0.35)
        if (nga > 0.02) { chuyen(T[0], Mm, p, -1, nga, [690, 712], [664, 800]); chuyen(T[1], Mm, p, 1, nga, [972, 716], [968, 812]) }
        else buongTay(T, Mm, p)
        let o = ''
        if (ta > 2.45 && ta < 3.5) o += mo(doan(ta, 2.45, 3.25), net('M400 660l-34 -30M394 730l-42 -4M632 660l34 -30M638 730l42 -4', '#e2231a', 14))
        if (ta > 3.45 && ta < 3.9) o += mo(doan(ta, 3.45, 3.65), so(516, 540, '!', 110, '#e2231a'))
        o += G(516, 560, 0, hienNay(ta, 1.15) * (1 - tron1((ta - 1.8) / 0.2)), khungChu(0, 0, '?', 74))
        o += tich(814, 300, hienNay(ta, 5.0) * 1.15)
        if (ta > 5.3) o += chumSao([[680, 380, 30], [950, 390, 26], [920, 220, 22]], ta, tron1((ta - 5.3) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 宜: tuyết rơi, đồ bơi thì run, áo bông thì hợp ================= */
  // 0.4–3.0 mặc đồ bơi, run cầm cập · 3.0–3.6 áo phao bay sang, phao vịt về giá · 4.0–hết ấm, cười, tích xanh.
  const tuyet = (t, n, to) => Array.from({ length: n }, (_, i) => { const X = ((i * 173 + 40 * S(t * 1.4 + i)) % 1040) - 10, Y = ((i * 251 + t * (90 + (i % 3) * 30)) % 1080) - 40; return cham(f(X), f(Y), to + (i % 3) * 4, '#fffdf6') }).join('')
  const PHAO = () => elip(0, 0, 116, 40, 'none', 'stroke="#fffdf6" stroke-width="56"') + elip(0, 0, 116, 40, 'none', 'stroke="#ffd23f" stroke-width="42"') + cham(96, -52, 34, '#ffd23f', 'stroke="#fffdf6" stroke-width="7"') + mien('M122 -54L156 -44L122 -32Z', '#f08a3c', VT) + cham(104, -60, 8, M.muc)
  /** Áo phao đỏ, vẽ theo toạ độ riêng của mực (chân ở 0). */
  const VA = 'stroke="#fffdf6" stroke-width="2.6" stroke-linejoin="round"'
  /** Ống tay ngắn phồng, vẽ đè lên gốc tua để tua thò ra từ trong áo. nghieng: độ vểnh của từng ống [trái, phải]. */
  const TAY_AO = (ng = [0, 0]) => [-1, 1].map((b) => `<g transform="translate(${27 * b} -21) scale(${b} 1) rotate(${f(-ng[(b + 1) / 2])})">${mien('M-8 -5Q4 -10 13 -3Q21 4 19 11Q13 17 5 13Q-3 9 -8 5Z', '#e2402f', VA)}${net('M6 11Q9 4 15 0', '#a8261a', 2)}</g>`).join('')
  /** Thân áo: ba múi phồng, khoá kéo giữa, cổ lông. */
  const AO_PHAO = () => mien('M-26 -25Q0 -20 26 -25Q33 -22 31 -17Q37 -14 34 -9Q38 -5 34 -1Q18 3 0 3Q-18 3 -34 -1Q-38 -5 -34 -9Q-37 -14 -31 -17Q-33 -22 -26 -25Z', '#e2402f', VA) + net('M-30 -16.5Q0 -11 30 -16.5M-33 -8.5Q0 -3 33 -8.5', '#a8261a', 2) + net('M0 -21V2', '#fff1c9', 2.4)
  const CO_LONG = () => mien('M-27 -28Q-14 -21 0 -23Q14 -21 27 -28Q33 -25 29 -20Q14 -14 0 -16Q-14 -14 -29 -20Q-33 -25 -27 -28Z', '#fffdf6', 'stroke="#c9d6dd" stroke-width="1.6" stroke-linejoin="round"')
  const MU_LEN = () => mien('M-30 -92C-34 -130 -18 -144 0 -144C18 -144 34 -130 30 -92Z', '#2fa85a', 'stroke="#fffdf6" stroke-width="3" stroke-linejoin="round"') + mien('M-36 -100Q0 -110 36 -100V-86Q0 -96 -36 -86Z', '#fffdf6', `stroke="#c9d6dd" stroke-width="2"`) + cham(0, -148, 11, '#fffdf6', 'stroke="#c9d6dd" stroke-width="2"')
  const HA = (s_) => `<g transform="translate(0 6) scale(1 0.72)">${s_}</g>`
  const DO_BOI = () => mien('M-29 -34Q0 -26 29 -34L34 -4Q0 6 -34 -4Z', '#3f7fd0', 'stroke="#fffdf6" stroke-width="3" stroke-linejoin="round"') + net('M-30 -24Q0 -16 30 -24M-32 -12Q0 -3 32 -12', '#fffdf6', 3.4) + net('M-20 -33L-24 -46M20 -33L24 -46', '#3f7fd0', 5)
  CANH.宜 = {
    lon: 1, dat: 945, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 420, y: 948, lon: 3.8, them: ['mieng 0 meu 3.4 ha 4.1 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anHai(p); p.dat = 0
      const run = 1 - tron1((ta - 3.2) / 0.2)
      p.dx += (1.8 * S(ta * 52) * run * tron1((ta - 0.6) / 0.3)); p.q += 0.04 * run; p.rot += 1.4 * S(ta * 47) * run
      if (ta < 1.6) { p.gy = -0.8; p.gx = 0.3 } else if (ta < 3.0) { p.gx = 0.9; p.gy = 0 } else if (ta > 4.0) { p.mat = 'vui'; p.rot += 5 * S(ta * 3.4) * tron1((ta - 4.4) / 0.4) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#b7d4ea')
        s += mien('M-20 760Q240 690 520 780T1044 740V1044H-20Z', '#e3eef5') + khoiW(-20, 930, 1044, 120, 0, '#fffdf6')
        for (const [X, Y, k] of [[110, 690, 1], [930, 640, 0.8]]) s += khoiW(X - 16, Y + 90 * k, 32, 90 * k, 6, '#7a5a42') + mien(`M${X} ${f(Y - 150 * k)}L${f(X + 80 * k)} ${f(Y - 20 * k)}H${f(X + 40 * k)}L${f(X + 100 * k)} ${f(Y + 100 * k)}H${f(X - 100 * k)}L${f(X - 40 * k)} ${f(Y - 20 * k)}H${f(X - 80 * k)}Z`, '#3f7d68', VT)
        // Giá treo đồ.
        s += net('M822 930V420M760 940H884', '#8a5a32', 26) + net('M822 450L764 484M822 450L880 484', '#8a5a32', 18)
        s += tuyet(ta, 26, 8)
        sau(mo(h, s))
        const doi_ = tron1((ta - 3.0) / 0.55)
        let v = ''
        // Áo phao và mũ len: chờ trên giá, rồi bay sang mực.
        const M_ = (c) => Mm.raSan(p, c)
        if (doi_ < 0.98) { const [X, Y] = cung([822, 640], M_([0, -16]), doi_, 190); const k = Mm.s; v += `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(k * tron(0.86, 1, doi_))}) translate(0 16)"><g transform="translate(0 -26) scale(1 ${r2(tron(1.75, 1, doi_))}) translate(0 26)">${AO_PHAO()}${TAY_AO([10 * (1 - doi_), 10 * (1 - doi_)])}${CO_LONG()}</g></g>`; const [X2, Y2] = cung([822, 452], M_([0, -116]), doi_, 130); v += `<g transform="translate(${f(X2)} ${f(Y2)}) scale(${r2(k * tron(0.86, 1, doi_))}) translate(0 116)">${MU_LEN()}</g>` }
        // Đồ bơi trên mình, cởi ra khi áo tới.
        if (doi_ < 0.9) v += theo(Mm, p, HA(DO_BOI()))
        if (doi_ >= 0.98) v += theo(Mm, p, AO_PHAO() + MU_LEN())
        const ve_ = tron1((ta - 2.9) / 0.6), [PX, PY] = cung(M_([0, -12]), [822, 700], ve_, 210)
        v += `<g transform="translate(${f(PX)} ${f(PY)}) rotate(${f(-18 * ve_)}) scale(${r2(tron(1.05, 0.82, ve_))})">${PHAO()}</g>`
        ve(mo(h, v))
        const run = 1 - tron1((ta - 3.0) / 0.3), om = tron1((ta - 4.2) / 0.3)
        if (run > 0.02) for (const b of [-1, 1]) chuyen(T[(b + 1) / 2], Mm, p, b, run, M_([b * 52, -10]), M_([b * 12, -12]))
        else { thaTua(T[0], Mm, p, -1); if (om > 0.02) chuyen(T[1], Mm, p, 1, om, M_([66, -34]), M_([58, -74])); else thaTua(T[1], Mm, p, 1) }
        let o = (doi_ >= 0.98 ? theo(Mm, p, TAY_AO([0, 46 * om]) + CO_LONG()) : '') + tuyet(ta * 1.25 + 3, 8, 6)
        if (ta < 3.0) { for (let i = 0; i < 2; i++) { const u = (ta * 1.1 + i * 0.5) % 1; o += mo(run * S(PI * u), cham(f(M_([30 + 34 * u, -34 - 10 * u])[0]), f(M_([30 + 34 * u, -34 - 10 * u])[1]), f(12 + 20 * u), '#fffdf6')) } o += mo(run * doan(ta, 0.8, 2.9), net(`M${f(M_([-52, -80])[0])} ${f(M_([-52, -80])[1])}q-20 22 0 44t0 44M${f(M_([52, -80])[0])} ${f(M_([52, -80])[1])}q20 22 0 44t0 44`, '#2f6fa8', 12)) }
        if (ta > 3.45 && ta < 4.1) { const [X, Y] = M_([0, -70]); o += mo(doan(ta, 3.45, 3.8), chumSao([[X - 190, Y - 60, 44], [X + 190, Y - 90, 36], [X - 160, Y + 130, 30], [X + 170, Y + 110, 40]], ta, 1, '#fffdf6')) }
        o += tich(190, 220, hienNay(ta, 4.5) * 1.3)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 相: hai mực chụp nhau, mỗi con cầm ảnh con kia ================= */
  // 0.4–1.7 giơ máy vào nhau · 1.8 cùng "tách" · 2.6 hai tấm ảnh hiện ra, mỗi con cầm ảnh con kia · 4.2–hết hai mũi tên ngược chiều.
  const AO_P = ['#e2402f', '#2f62c9']
  const anhVe = (mau) => khoiW(-112, -132, 224, 264, 16, '#fffdf6', VM) + khoiW(-94, -114, 188, 196, 8, pha53('#fffdf6', mau, 0.3)) + mien('M0 -100C30 -92 58 -54 50 -40Q34 -34 34 -18Q44 14 48 54Q40 70 30 50Q24 72 12 54Q6 74 -4 54Q-12 74 -22 52Q-34 70 -48 56Q-44 14 -34 -18Q-34 -34 -50 -40C-58 -54 -30 -92 0 -100Z', M.muc) + mien('M-40 24Q0 34 40 24L45 48Q0 60 -45 48Z', mau) + [-15, 15].map((X) => cham(X, -12, 10, '#fffdf6') + cham(X, -10, 5, M.muc)).join('') + net('M-11 10Q0 19 11 10', '#fffdf6', 5)
  const mayAnh = (huong, nhay_) => khoiW(-62, -42, 124, 88, 18, '#4d5964', VT) + khoiW(-40, -62, 44, 24, 8, '#4d5964', VT) + cham(huong * 30, 2, 30, '#cfe4ea', `stroke="${M.muc}" stroke-width="9"`) + cham(huong * 36, -4, 8, '#fffdf6') + khoiW(-huong * 34 - 13, -28, 26, 18, 5, nhay_ ? '#fffdf6' : '#f2c94c')
  CANH.相 = {
    lon: 1, dat: 952, D: 8.6,
    vai: {
      b: { ai: 'muctinh', x: 800, y: 955, lon: 3.25, them: ['aomau lam', 'mieng 0 cuoi 2.8 cuoito'] },
      muc: { ai: 'muctinh', x: 224, y: 955, lon: 3.25, them: ['aomau son', 'mieng 0 cuoi 2.8 cuoito'] },
    },
    dien: [],
    sua(the, ta) {
      for (const [k, b] of [['muc', 1], ['b', -1]]) {
        const p = the[k]; anHai(p); p.dat = 0; p.gx = 0.8 * b
        p.q -= 0.06 * xung(ta, 1.75, 2.05)
        if (ta > 3.0 && ta < 4.2) p.gy = -0.9; else if (ta > 5.2) p.mat = 'vui'
      }
    },
    dung(x) {
      const Ms = [x.vai.muc.m, x.vai.b.m], sau = lop(x, x.sau), ve = lop(x), T = [[tay2(x), tay2(x)], [tay2(x), tay2(x)]], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), P = [the.muc, the.b]
        let s = nen('#d8f0e6') + khoiW(-20, 946, 1044, 100, 0, '#9fc48a') + net('M-20 946H1044', '#6f9d57', 9)
        sau(mo(h, s))
        let v = ''
        const ha = tron1((ta - 2.45) / 0.4), tach = ta > 1.8 && ta < 2.05
        ;[0, 1].forEach((i) => {
          const b = i ? -1 : 1, m = Ms[i], p = P[i]
          const may_ = [tron(512 - b * 96, m.raSan(p, [b * 44, -8])[0], ha), tron(752, 906, ha)]
          v += `<g transform="translate(${f(may_[0])} ${f(may_[1])}) scale(${r2(tron(1, 0.8, ha))})">${mayAnh(b, tach)}</g>`
          // Ảnh trượt ra từ máy rồi được giơ cao.
          const ra = hienNay(ta, 2.45, 0.35), len_ = tron1((ta - 2.65) / 0.45)
          const anh = [tron(may_[0], m.raSan(p, [0, 0])[0] + b * 4, len_), tron(may_[1] - 40, 390, len_)]
          if (ra > 0.01) v += G(anh[0], anh[1], 0, tron(0.3, 1, len_) * ra, anhVe(AO_P[1 - i]))
          const trong = b > 0 ? 1 : 0, ngoai = 1 - trong
          // Tua phía trong cầm máy, tua phía ngoài đỡ ảnh.
          if (ha < 0.98) chuyen(T[i][trong], m, p, b, tron1((ta - 0.35) / 0.3), [may_[0] - b * 100, may_[1] + 130], [may_[0] - b * 40, may_[1] + 40]); else thaTua(T[i][trong], m, p, b)
          const gio = tron1((ta - 2.65) / 0.45)
          if (gio > 0.02) chuyen(T[i][ngoai], m, p, -b, gio, [anh[0] - b * 170, 700], [anh[0] - b * 74, anh[1] + 130 * tron(0.3, 1, len_)]); else thaTua(T[i][ngoai], m, p, -b)
        })
        ve(mo(h, v))
        let o = ''
        if (tach) o += chumSao([[416, 726, 90], [608, 726, 90]], ta, 1, '#fffdf6') + chumSao([[416, 726, 46], [608, 726, 46]], ta, 1, '#ffd23f')
        if (ta > 4.2) {
          const nh = 1 + 0.07 * S((ta - 4.2) * 6)
          o += G(512, 560, 0, hienNay(ta, 4.2) * nh, muiTen('M-96 0H84M48 -36L90 0L48 36', '#e2231a', 28))
          o += G(512, 670, 0, hienNay(ta, 4.45) * nh, muiTen('M96 0H-84M-48 -36L-90 0L-48 36', '#e2231a', 28))
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 般: nếm thử, không khen không chê, ba trong năm sao ================= */
  // 0.5 múc · 1.3 nếm · 1.9–2.8 nghĩ · 3.0 năm sao xám · 3.4 / 3.9 / 4.4 sáng ba sao · tua lắc lắc nửa vời.
  const SAO5 = 'M0 -72L21 -24L72 -20L33 14L45 66L0 38L-45 66L-33 14L-72 -20L-21 -24Z'
  CANH.般 = {
    lon: 1, dat: 960, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 450, y: 944, lon: 3.95, them: ['aomau luc', 'mieng 0 cuoi 1.2 ha 1.6 ngang'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anHai(p); p.dat = 0
      if (ta < 1.1) { p.gx = 0.7; p.gy = 0.8 } else if (ta < 1.9) { p.gx = 0; p.gy = 0.3 } else if (ta < 2.9) { p.gx = 0.8 * S((ta - 1.9) * 3); p.gy = -0.8 } else if (ta < 4.7) { p.gy = -0.9; p.gx = 0 }
      p.q += 0.03 * S(ta * 13) * doan(ta, 1.5, 2.3)
      p.rot += 5 * S(ta * 6) * tron1((ta - 4.8) / 0.3)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f8e7c8') + khoiW(80, 330, 190, 170, 20, '#bfe4f7', VT) + net('M175 336V494M86 415H264', '#fffdf6', 11)
        sau(mo(h, s))
        let v = khoiW(-20, 918, 1044, 140, 0, '#c98d50') + net('M-20 918H1044', '#fffdf6', 12)
        // Tô mì.
        v += `<g transform="translate(752 924)">${mien('M-120 -76H120C116 -18 70 16 0 16C-70 16 -116 -18 -120 -76Z', '#3f7fd0', VT) + elip(0, -76, 120, 24, '#f2c94c', VT) + net('M-70 -78q18 -16 36 0t36 0t36 0', '#fff1c9', 9) + mat2(0, -30, 34, 17, { gx: -0.8, gy: -0.3 }) + net('M-14 -4H14', M.muc, 7)}</g>`
        for (let i = 0; i < 3; i++) { const u = (ta * 0.6 + i / 3) % 1; v += mo(S(PI * u), net(`M${688 + i * 56} ${f(814 - 90 * u)}q16 -20 0 -40t0 -40`, '#fffdf6', 11)) }
        // Thìa: múc từ tô, đưa lên miệng, đặt xuống.
        const muc_ = tron1((ta - 0.4) / 0.3), len_ = tron1((ta - 0.85) / 0.45), ha = tron1((ta - 1.75) / 0.45)
        const M0 = Mm.raSan(p, [0, -32])
        const thia = tron2(tron2([718, 846], [M0[0] + 30, M0[1] + 8], len_), [708, 852], ha)
        v += `<g transform="translate(${f(thia[0])} ${f(thia[1])}) rotate(${f(-14 + 14 * len_ - 14 * ha)})">${net('M16 0H128', '#fffdf6', 28) + net('M16 0H128', '#8f9aa3', 16) + elip(0, 0, 32, 20, '#d9e0e4', `stroke="${M.muc}" stroke-width="5"`) + (ta > 0.6 && ta < 1.45 ? elip(0, -4, 22, 11, '#f2b632') : '')}</g>`
        ve(mo(h, v))
        const cam = muc_ * (1 - tron1((ta - 2.2) / 0.3))
        const lac = tron1((ta - 4.8) / 0.3)
        if (cam > 0.02) chuyen(T[1], Mm, p, 1, cam, [thia[0] + 190, thia[1] + 66], [thia[0] + 112, thia[1] + 4])
        else if (lac > 0.02) chuyen(T[1], Mm, p, 1, lac, Mm.raSan(p, [62, -28]), Mm.raSan(p, [60 + 10 * S(ta * 8), -62 - 12 * S(ta * 8)])); else thaTua(T[1], Mm, p, 1)
        if (lac > 0.02) chuyen(T[0], Mm, p, -1, lac, Mm.raSan(p, [-62, -28]), Mm.raSan(p, [-60 + 10 * S(ta * 8), -62 + 12 * S(ta * 8)])); else thaTua(T[0], Mm, p, -1)
        let o = ''
        for (let i = 0; i < 5; i++) {
          const X = 172 + i * 170, Y = 170, sang = i < 3 ? tron1((ta - 3.45 - i * 0.45) / 0.15) : 0
          const nhun = i < 3 ? xung(ta, 3.45 + i * 0.45, 3.85 + i * 0.45) : 0
          o += G(X, Y, 0, hienNay(ta, 2.85 + i * 0.07) * (1 + 0.22 * nhun), mien(SAO5, sang > 0.5 ? '#ffc933' : '#c9c2b2', `stroke="#fffdf6" stroke-width="12" stroke-linejoin="round"`))
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 程: nhào bột, nặn, nướng, ra bánh: đi lần lượt từng ô ================= */
  // Bốn ô nối mũi tên · mực đi từ ô này sang ô kia, ô đang làm sáng lên, bột đổi theo từng bước.
  const O4 = [132, 382, 632, 882], T_O = [0.5, 2.0, 3.5, 5.0]
  const botNhao = (k = 0) => mien(`M-66 0C-76 ${f(-40 + 14 * k)} -34 ${f(-66 + 26 * k)} 0 ${f(-62 + 24 * k)}C34 ${f(-66 + 26 * k)} 76 ${f(-40 + 14 * k)} 66 0Z`, '#f6e3b4', VM)
  const botCa = (m = '#f6e3b4') => mien('M-62 -34C-30 -74 26 -70 46 -40L74 -62V-4L46 -26C26 6 -30 8 -62 -34Z', m, VM) + cham(-34, -40, 6, M.muc) + net('M-10 -54Q4 -34 -10 -14', M.muc, 5)
  const banhCa = (kieu) => mien('M-62 -34C-30 -74 26 -70 46 -40L74 -62V-4L46 -26C26 6 -30 8 -62 -34Z', '#e09a3c', VM) + net('M2 -52Q18 -34 2 -14M22 -50Q34 -34 22 -18', '#b9742a', 6) + mat2(-28, -40, 13, 11, { kieu })
  const HINH_O = [
    () => mien('M-72 4H72C68 44 40 60 0 60C-40 60 -68 44 -72 4Z', '#3f7fd0', VM) + `<g transform="translate(0 8) scale(0.86)">${botNhao(0)}</g>` + net('M-46 -76l22 30M46 -76l-22 30M0 -84v30', '#e2685a', 9),
    () => `<g transform="translate(0 34)">${botCa()}</g>` + net('M-60 46H60', '#c98d50', 14),
    () => khoiW(-70, -66, 140, 128, 18, '#8f9aa3', VM) + khoiW(-52, -28, 104, 72, 10, '#4a3326') + mien('M-30 38C-44 12 -14 8 -20 -14C4 0 2 14 8 2C28 14 34 30 22 38Z', '#f08a3c') + cham(-34, -48, 9, '#f2c94c') + cham(0, -48, 9, '#fffdf6'),
    () => `<g transform="translate(-4 34) scale(1.05)">${banhCa('vui')}</g>` + net('M-42 -52l-12 -22M0 -58v-26M42 -52l12 -22', '#f2a81a', 10),
  ]
  CANH.程 = {
    lon: 1, dat: 965, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 196, y: 950, lon: 3.4, them: ['aomau tia', 'mieng 0 cuoi 5.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anHai(p); p.dat = 0
      let X = 196
      const DEN = [196, 400, 600, 800]
      for (let i = 1; i < 4; i++) X = tron(X, DEN[i], tron1((ta - T_O[i] + 0.15) / 0.55))
      toiCho(p, vai.muc.m, X, 950)
      const di = [1, 2, 3].reduce((a, i) => a + doan(ta, T_O[i] - 0.1, T_O[i] + 0.3), 0)
      buocDi(p, ta * 16, Math.min(1, di))
      if (ta < 5.6) { p.gy = 0.8; p.gx = 0.5 } else p.mat = 'vui'
      p.q += 0.06 * Math.max(0, S(ta * 15)) * doan(ta, 0.7, 1.7)
      if (ta > T_O[0] && ta < T_O[0] + 0.3) p.gy = -0.8
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), tren = lop(x), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const dang = ta < T_O[0] ? -1 : T_O.filter((t0) => ta >= t0).length - 1, xong = ta > 5.9
        let s = nen('#fbeed8') + khoiW(-20, 960, 1044, 90, 0, '#b98a62')
        sau(mo(h, s))
        let c = ''
        O4.forEach((X, i) => {
          const s_ = i === dang && !xong, ca = xong ? xung(ta, 5.9 + i * 0.2, 6.3 + i * 0.2) : 0, da = i < dang || xong
          const k = 1 + 0.07 * (s_ ? 1 : 0) + 0.06 * ca
          c += G(X, 208, 0, k, khoiW(-100, -122, 200, 244, 28, s_ ? '#fff0a8' : da ? '#fffdf6' : '#e9e2d3', `stroke="${s_ ? '#f2a81a' : '#fffdf6'}" stroke-width="${s_ ? 16 : 9}"`) + `<g transform="translate(0 18)">${HINH_O[i]()}</g>` + khungChu(-66, -96, i + 1, 40, s_ ? '#ffc933' : '#fffdf6'))
          if (i < 3) c += muiTen(`M${X + 108} 208H${X + 140}M${X + 128} 194L${X + 144} 208L${X + 128} 222`, i < dang || xong ? '#2fa85a' : '#b9b09c', 11)
        })
        tren(mo(h, c))
        let v = khoiW(-20, 872, 1044, 40, 10, '#c98d50', VT) + khoiW(30, 912, 30, 60, 4, '#8a5a32') + khoiW(964, 912, 30, 60, 4, '#8a5a32')
        // Lò nướng gắn dưới mặt bàn.
        const nuong = ta > 3.95 && ta < 5.0
        v += khoiW(618, 908, 200, 112, 14, '#8f9aa3', VT) + khoiW(638, 926, 160, 78, 10, nuong ? '#f08a3c' : '#4a3326')
        // Miếng bột đi theo mực qua từng bước.
        const BX = Mm.raSan(p, [56, 0])[0]
        if (ta < 2.55) v += `<g transform="translate(${f(BX)} 874)">${mo(1 - tron1((ta - 2.35) / 0.2), botNhao(Math.max(0, S(ta * 15)) * doan(ta, 0.7, 1.7)))}${mo(tron1((ta - 2.35) / 0.2), botCa())}</g>`
        else if (ta < 3.9) v += `<g transform="translate(${f(Math.min(BX, 790))} 874)">${botCa()}</g>`
        else if (ta < 4.15) { const u = tron1((ta - 3.9) / 0.25); v += `<g transform="translate(${f(tron(790, 718, u))} ${f(tron(874, 990, u))}) scale(${r2(1 - 0.15 * u)})">${botCa()}</g>` }
        else if (ta < 5.0) v += `<g transform="translate(718 990) scale(0.85)">${botCa(pha53('#f6e3b4', '#e09a3c', (ta - 4.15) / 0.85))}</g>`
        else { const u = tron1((ta - 5.0) / 0.4); const [X, Y] = cung([718, 990], [916, 874], u, 130); v += `<g transform="translate(${f(X)} ${f(Y)})">${banhCa(ta > 5.6 ? 'vui' : 'tron')}</g>` }
        // Khuôn hơi nóng.
        if (nuong) for (let i = 0; i < 3; i++) { const u = (ta * 1.3 + i / 3) % 1; v += mo(S(PI * u), net(`M${646 + i * 70} ${f(866 - 50 * u)}q12 -14 0 -28`, '#e2685a', 8)) }
        ve(mo(h, v))
        const lam = (1 - tron1((ta - 1.75) / 0.25)) * tron1((ta - 0.6) / 0.2)
        const nan = doan(ta, 2.2, 2.85)
        const B = [BX, 838]
        if (lam > 0.02 || nan > 0.02) { const k = Math.max(lam, nan); thaTua(T[0], Mm, p, -1); chuyen(T[1], Mm, p, 1, k, [B[0] - 20, 776], [B[0] - 22, B[1] - 22 + 24 * Math.max(0, S(ta * 15)) * (ta < 1.8 ? 1 : 0.4)]) }
        else if (ta > 5.55) { thaTua(T[0], Mm, p, -1); chuyen(T[1], Mm, p, 1, tron1((ta - 5.55) / 0.3), [Mm.raSan(p, [70, -10])[0], 850], [890, 866]) }
        else buongTay(T, Mm, p)
        o_(mo(h, ta > 6.0 ? chumSao([[916, 700, 30], [990, 790, 22], [600, 640, 24]], ta, tron1((ta - 6.0) / 0.3), '#f2a81a') : ''))
      }
    },
  }

  /* ================= 概: sách dày ép "bẹp" còn một tờ ba hình chính ================= */
  // 0.4–1.6 mực ngó quyển sách dày, ngán · 1.9 nhảy đè · 2.3 "bẹp" · 3.0 tờ giấy dựng lên: trứng, gà con, gà mẹ · 4.4 "à!".
  const gaCon = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${net('M-10 30v18M12 30v18', '#f08a3c', 8) + cham(0, 4, 34, '#ffd23f', VM) + cham(6, -30, 25, '#ffd23f', VM) + mien('M28 -34L52 -26L28 -18Z', '#f08a3c', `stroke="${M.muc}" stroke-width="4" stroke-linejoin="round"`) + cham(14, -34, 5, M.muc)}</g>`
  const gaMe = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${net('M-14 40v22M18 40v22', '#f08a3c', 9) + mien('M-70 -30Q-40 -6 -10 -14Q4 -66 40 -60Q66 -54 58 -20Q62 46 0 46Q-60 46 -70 -30Z', '#fffdf6', VM) + mien('M16 -60Q18 -88 32 -72Q40 -90 48 -70Q60 -76 54 -54Z', '#e2402f', `stroke="${M.muc}" stroke-width="5" stroke-linejoin="round"`) + mien('M58 -36L84 -28L58 -16Z', '#f08a3c', `stroke="${M.muc}" stroke-width="4" stroke-linejoin="round"`) + cham(38, -36, 6, M.muc) + net('M-34 2Q-10 24 18 6', M.muc, 6)}</g>`
  const trungVe = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${mien('M0 -46C22 -46 38 -8 38 14C38 38 20 50 0 50C-20 50 -38 38 -38 14C-38 -8 -22 -46 0 -46Z', '#fff1c9', VM)}</g>`
  const SACH = [646, 952]
  CANH.概 = {
    lon: 1, dat: 955, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 214, y: 955, lon: 3.45, them: ['aomau cham', 'mieng 0 meu 1.7 ngang 2.5 cuoi 3.2 ha 4.4 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anHai(p); p.dat = 0
      const len_ = tron1((ta - 1.8) / 0.5), ve_ = tron1((ta - 2.45) / 0.5)
      let P = cung([214, 955], [SACH[0], SACH[1] - 300], len_, 300)
      if (len_ >= 1) P = [SACH[0], tron(SACH[1] - 300, SACH[1] - 8, tron1((ta - 2.3) / 0.12))]
      if (ve_ > 0) P = cung([SACH[0], SACH[1] - 8], [214, 955], ve_, 260)
      toiCho(p, vai.muc.m, P[0], P[1])
      p.q += 0.16 * xung(ta, 2.36, 2.62) + 0.05 * (1 - len_) * tron1((ta - 0.5) / 0.4)
      if (ta < 1.7) { p.gx = 0.9; p.gy = -0.2 + 0.5 * S(ta * 4) } else if (ta < 3.0) { p.gy = 0.9 } else if (ta < 4.4) { p.gx = 0.9; p.gy = -0.8 } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), sach_ = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#e8e3f2') + khoiW(-20, 950, 1044, 100, 0, '#b98a62') + net('M-20 950H1044', '#8a6444', 9)
        sau(mo(h, s))
        const bep = tron1((ta - 2.3) / 0.12), dung_ = tron1((ta - 2.95) / 0.45)
        let b = ''
        if (dung_ < 0.02) {
          // Quyển sách dày: bìa đỏ, hàng trăm trang, bìa vẽ con gà.
          const cao = tron(292, 22, bep), rong = 300 + 110 * bep
          b += khoiW(SACH[0] - rong / 2, SACH[1] - cao, rong, cao, 14 - 8 * bep, '#c23b2e', VT)
          if (cao > 60) { b += khoiW(SACH[0] - rong / 2 + 40, SACH[1] - cao + 20, rong - 46, cao - 40, 6, '#fff1c9'); for (let i = 1; i < 11; i++) b += net(`M${SACH[0] - rong / 2 + 48} ${f(SACH[1] - cao + 20 + (i * (cao - 40)) / 11)}h${f(rong - 64)}`, '#cbb98a', 5); b += khoiW(SACH[0] - rong / 2 + 6, SACH[1] - cao + 6, 148, cao - 12, 8, '#c23b2e') + cham(SACH[0] - 70, SACH[1] - cao / 2, 62, '#fff1c9') + gaMe(SACH[0] - 74, SACH[1] - cao / 2 + 6, 0.62) }
        }
        sach_(mo(h, b))
        let v = ''
        if (dung_ >= 0.02) {
          const k = tron(0.3, 1, dung_) + 0.04 * xung(ta, 3.35, 3.65)
          const [X, Y] = [tron(SACH[0], 662, dung_), tron(SACH[1], 650, dung_)]
          let t = khoiW(-300, -360, 600, 360, 22, '#fffdf6', VM)
          t += G(-204, -170, 0, hienNay(ta, 3.35), trungVe(0, 0, 1.25)) + G(-14, -170, 0, hienNay(ta, 3.65), gaCon(0, 0, 1.2)) + G(186, -176, 0, hienNay(ta, 3.95), gaMe(0, 0, 1.2))
          if (ta > 3.6) t += muiTen('M-134 -170H-82M-100 -188L-80 -170L-100 -152', '#e2231a', 11)
          if (ta > 3.9) t += muiTen('M58 -170H104M86 -188L106 -170L86 -152', '#e2231a', 11)
          v += G(X, Y, 0, k, t) + mo(dung_, net(`M${f(X - 220)} ${f(Y)}L${f(X - 260)} 950M${f(X + 220)} ${f(Y)}L${f(X + 260)} 950`, '#8a5a32', 22))
        }
        ve(mo(h, v))
        if (ta > 4.5) { thaTua(T[0], Mm, p, -1); chuyen(T[1], Mm, p, 1, tron1((ta - 4.5) / 0.3), Mm.raSan(p, [62, -34]), Mm.raSan(p, [56, -80])) } else buongTay(T, Mm, p)
        let o = ''
        if (ta > 2.33 && ta < 2.9) { const u = (ta - 2.33) / 0.55; o += mo(1 - u, [[-250, -30, 46], [-200, -80, 32], [250, -30, 46], [200, -80, 32]].map(([dx, dy, r]) => cham(f(SACH[0] + dx * (0.8 + 0.4 * u)), f(SACH[1] + dy), f(r), '#fffdf6')).join('')) }
        o += G(214, 420, 0, hienNay(ta, 4.4), mien('M-30 6C-58 -14 -58 -70 0 -76C58 -70 58 -14 30 6Q24 20 24 34H-24Q-24 20 -30 6Z', '#ffd23f', VM) + khoiW(-22, 34, 44, 30, 8, '#8f9aa3', VM) + net('M-84 -34h-30M84 -34h30M-60 -90l-20 -22M60 -90l20 -22M0 -102v-30', '#f2a81a', 12))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 类: ba thùng ba màu, thứ nào vào thùng nấy ================= */
  // 1.0 chai → thùng xanh dương · 2.6 giấy → thùng xanh lá · 4.2 vỏ chuối → thùng nâu · 5.6–hết ba thùng cười.
  const chaiVe = (k = 1) => `<g transform="scale(${k})">${mien('M-16 -70H16V-52Q34 -40 34 -20V60Q34 72 22 72H-22Q-34 72 -34 60V-20Q-34 -40 -16 -52Z', '#bfe4f7', VM) + khoiW(-18, -88, 36, 20, 5, '#e2402f', VM) + khoiW(-34, -4, 68, 36, 2, '#fffdf6')}</g>`
  const giayVe = (k = 1) => `<g transform="scale(${k})">${mien('M-50 -62H22L50 -34V62H-50Z', '#fffdf6', VM) + mien('M22 -62V-34H50Z', '#d8d0c0', VM) + net('M-30 -24H18M-30 2H30M-30 28H10', '#8fa3b5', 8)}</g>`
  const chuoiVe = (k = 1) => `<g transform="scale(${k})">${mien('M-6 -56H10L14 -24Q52 6 66 56Q34 44 14 10Q16 46 4 70Q-18 40 -10 8Q-28 46 -64 52Q-46 0 -10 -24Z', '#ffd23f', VM) + khoiW(-8, -68, 18, 16, 4, '#6b4a2a')}</g>`
  const RAC = [chaiVe, giayVe, chuoiVe], THUNG = [{ x: 478, m: '#2f7fd0' }, { x: 678, m: '#2fa85a' }, { x: 878, m: '#8a5a32' }], T_R = [1.0, 2.6, 4.2]
  CANH.类 = {
    lon: 1, dat: 955, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 188, y: 958, lon: 3.5, them: ['aomau cam', 'mieng 0 cuoi 5.6 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anHai(p); p.dat = 0
      const i = ta < 2.2 ? 0 : ta < 3.8 ? 1 : 2
      if (ta < 5.4) { p.gx = 0.9; p.gy = ta > T_R[i] - 0.5 && ta < T_R[i] + 0.15 ? -0.4 : 0.3; for (const t0 of T_R) p.rot += -9 * xung(ta, t0 - 0.35, t0) + 11 * xung(ta, t0, t0 + 0.3) } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#dff0ea') + may(230, 130, 0.8) + may(760, 200, 0.65) + khoiW(-20, 950, 1044, 100, 0, '#c9c2b2') + net('M-20 950H1044', '#fffdf6', 12)
        // Nắp thùng mở ra phía sau.
        THUNG.forEach((t) => { s += khoiW(t.x - 84, 590, 168, 84, 26, t.m, VT) + khoiW(t.x - 62, 608, 124, 52, 18, '#000', 'opacity=".2"') + elip(t.x, 672, 88, 20, '#3a332c') })
        sau(mo(h, s))
        const cho = Mm.raSan(p, [56, -80])
        let v = '', truoc = ''
        T_R.forEach((t0, i) => {
          const u = kep((ta - t0) / 0.6), hienR = i === 0 ? 1 : hienNay(ta, T_R[i - 1] + 0.55)
          if (u >= 1) return
          if (u > 0) { const [X, Y] = cung(cho, [THUNG[i].x, 760], u, 330), m = G(X, Y, 360 * u * (i === 1 ? 0.5 : 1), 0.95, RAC[i](1)); if (u > 0.6) v += m; else truoc += m }
          else if (hienR > 0.01 && (i === 0 || ta < t0)) truoc += G(cho[0], cho[1], 0, 0.95 * hienR, RAC[i](1))
        })
        // Thùng vẽ đè: rác vào trong thì khuất sau thành thùng.
        THUNG.forEach((t, i) => {
          const nhan = xung(ta, T_R[i] + 0.55, T_R[i] + 0.95), vui = ta > T_R[i] + 0.55
          let b = mien(`M${-92} -280H92L76 -12Q74 0 60 0H-60Q-74 0 -76 -12Z`, t.m, 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + khoiW(-100, -296, 200, 32, 12, t.m, VT)
          b += mat2(0, -224, 34, 18, { gx: -0.7, kieu: vui ? 'vui' : 'tron' }) + (vui ? net('M-16 -192Q0 -178 16 -192', M.trang, 8) : net('M-12 -188H12', M.trang, 8))
          b += cham(0, -94, 66, '#fffdf6') + `<g transform="translate(0 -92)">${RAC[i](0.62)}</g>`
          v += `<g transform="translate(${t.x} 952) scale(${r2(1 + 0.07 * nhan)} ${r2(1 - 0.05 * nhan)})">${b}</g>`
        })
        ve(mo(h, v + truoc))
        thaTua(T[0], Mm, p, -1)
        const xong = tron1((ta - 4.6) / 0.3)
        chuyen(T[1], Mm, p, 1, 1, tron2([cho[0] - 70, cho[1] + 150], Mm.raSan(p, [56, -16]), xong), tron2([cho[0] - 26, cho[1] + 46], Mm.raSan(p, [48, -2]), xong))
        let o = ''
        T_R.forEach((t0, i) => { o += tich(THUNG[i].x, 516, hienNay(ta, t0 + 0.7) * 0.95) })
        if (ta > 5.6) o += chumSao([[378, 500, 26], [578, 470, 22], [778, 480, 28], [970, 540, 22]], ta, tron1((ta - 5.6) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 率: mười bóng, bảy vào rổ, 70% ================= */
  // 0.6–5.1 ném mười quả, mỗi quả một chấm sáng hay tắt · bóng vào nằm trong giỏ đếm được · 5.5 "70%".
  const VAO = [1, 1, 0, 1, 1, 1, 0, 1, 0, 1]
  const T_B = (i) => 0.55 + i * 0.45
  const bongVe = (r = 34) => cham(0, 0, r, '#f08a3c', 'stroke="#fffdf6" stroke-width="7"') + net(`M${-r} 0H${r}M0 ${-r}V${r}M${-r * 0.7} ${-r * 0.7}Q0 0 ${-r * 0.7} ${r * 0.7}M${r * 0.7} ${-r * 0.7}Q0 0 ${r * 0.7} ${r * 0.7}`, '#7a3d12', 4)
  const RO = [790, 500], GIO = [[688, 902], [758, 902], [828, 902], [898, 902], [723, 838], [793, 838], [863, 838]], NGOAI = [[432, 918], [504, 918], [576, 918]]
  CANH.率 = {
    lon: 1, dat: 955, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 204, y: 955, lon: 3.4, them: ['aomau cham', 'mieng 0 cuoi 5.6 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anHai(p); p.dat = 0
      if (ta < 5.2) { p.gx = 0.9; p.gy = -0.7; const u = ((ta - 0.55) / 0.45) % 1; if (ta > 0.55 && ta < T_B(10)) { p.rot += 6 * S(u * PI * 2); p.q += 0.03 * S(u * PI * 2) } } else { p.gx = 0.4; p.gy = -0.9; if (ta > 5.6) p.mat = 'vui' }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#d3eefc') + khoiW(-20, 950, 1044, 100, 0, '#d9a35c') + net('M-20 950H1044', '#fffdf6', 10)
        // Cột, bảng rổ.
        s += net('M966 560V950', '#8f9aa3', 30) + khoiW(884, 350, 100, 220, 18, '#fffdf6', 'stroke="#e2402f" stroke-width="12"') + net('M884 500H846', '#e2402f', 22)
        sau(mo(h, s))
        const tayN = Mm.raSan(p, [66, -86])
        let v = '', sauRo = ''
        let cam = 0
        VAO.forEach((vao, i) => {
          const t = ta - T_B(i); if (t < -0.25) return
          if (t < 0) { cam = i; return }
          const u = kep(t / 0.55)
          const dich = vao ? GIO[VAO.slice(0, i).reduce((a, b) => a + b, 0)] : NGOAI[VAO.slice(0, i).filter((b) => !b).length]
          let X, Y
          if (u < 1) [X, Y] = cung(tayN, vao ? [RO[0], RO[1] - 24] : [884, RO[1] - 56], u, 190)
          else { const u2 = kep((t - 0.55) / 0.45); [X, Y] = vao ? [tron(RO[0], dich[0], u2), tron(RO[1] - 24, dich[1], u2 * u2)] : cung([884, RO[1] - 56], dich, u2, 120) }
          v += G(X, Y, 500 * kep(t / 1), 1, bongVe(32))
        })
        // Quả đang cầm chờ ném.
        if (ta < T_B(9)) { const i = Math.max(0, Math.ceil((ta - T_B(0)) / 0.45)); if (i < 10 && ta > T_B(i) - 0.25) v += G(tayN[0], tayN[1], 0, hienNay(ta, T_B(i) - 0.25, 0.18), bongVe(32)); else if (i === 0) v += G(tayN[0], tayN[1], 0, 1, bongVe(32)) }
        // Vành rổ và lưới.
        v += net(`M${RO[0] - 58} ${RO[1]}L${RO[0] - 38} ${RO[1] + 86}H${RO[0] + 38}L${RO[0] + 58} ${RO[1]}M${RO[0] - 30} ${RO[1]}L${RO[0] + 38} ${RO[1] + 86}M${RO[0] + 30} ${RO[1]}L${RO[0] - 38} ${RO[1] + 86}`, '#fffdf6', 8) + net(`M${RO[0] - 66} ${RO[1]}H${RO[0] + 66}`, '#fffdf6', 32) + net(`M${RO[0] - 66} ${RO[1]}H${RO[0] + 66}`, '#e2402f', 18)
        // Giỏ đựng bóng đã vào: thành thấp, đếm được.
        v += net(`M646 872L660 944H926L940 872`, '#fffdf6', 26) + net(`M646 872L660 944H926L940 872`, '#8a5a32', 14)
        ve(mo(h, v))
        const nem = tron1((ta - 0.2) / 0.3) * (1 - tron1((ta - T_B(9) - 0.2) / 0.3))
        thaTua(T[0], Mm, p, -1)
        if (nem > 0.02) { const u = ((ta - 0.55) / 0.45 + 10) % 1, vut = ta > 0.55 ? xung(u, 0, 0.45) : 0; chuyen(T[1], Mm, p, 1, nem, Mm.raSan(p, [70, -34]), [tayN[0] - 24 + 46 * vut, tayN[1] + 26 - 30 * vut]) } else if (ta > 5.6) chuyen(T[1], Mm, p, 1, tron1((ta - 5.6) / 0.3), Mm.raSan(p, [60, -30]), Mm.raSan(p, [56, -74])); else thaTua(T[1], Mm, p, 1)
        let o = ''
        for (let i = 0; i < 10; i++) {
          const X = 80 + i * 96, t = ta - T_B(i) - 0.55, co = t > 0, vao = VAO[i]
          const k = 1 + 0.3 * xung(ta, T_B(i) + 0.55, T_B(i) + 0.85) + (vao && ta > 5.6 ? 0.14 * Math.abs(S((ta - 5.6) * 5)) : 0)
          o += G(X, 100, 0, k, cham(0, 0, 38, co ? (vao ? '#f08a3c' : '#8f9aa3') : '#fffdf6', `stroke="${co ? '#fffdf6' : '#8fb0c8'}" stroke-width="8"`) + (co && !vao ? net('M-13 -13L13 13M13 -13L-13 13', '#fffdf6', 9) : ''))
        }
        o += G(512, 262, 0, hienNay(ta, 5.5) * (1 + 0.06 * S((ta - 5.5) * 5) * tron1((ta - 5.9) / 0.3)), khoiW(-160, -82, 320, 164, 40, '#ffe873', VM) + so(0, 0, '70%', 112))
        o_(mo(h, o))
      }
    },
  }
}
