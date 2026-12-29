/* CHỮ TRỪU TƯỢNG · 53. Khái niệm trừu tượng   (giao-viec-23.md)
   Mẻ 2: 事 差 先 惯 理 处 定 发 期 计. Hàm nhỏ ở đầu chép từ tt-53.js. */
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

  /* ---------- Tờ lịch dùng chung cho 期 và 定: bảy cột, ba hàng, số giữa ô ---------- */
  const LI = { x: 70, y: 134, w: 126.3, h: 112, n: 3 }
  const oLich = (ngay) => [LI.x + LI.w * (((ngay - 1) % 7) + 0.5), LI.y + LI.h * (Math.floor((ngay - 1) / 7) + 0.5)]
  const toLich = (mauDau) => {
    let s = khoiW(LI.x - 20, 38, LI.w * 7 + 40, 450, 30, '#fffdf6') + khoiW(LI.x - 20, 38, LI.w * 7 + 40, 92, 30, mauDau) + khoiW(LI.x - 20, 96, LI.w * 7 + 40, 34, 2, mauDau)
    for (let c = 0; c < 7; c++) { const X = LI.x + LI.w * (c + 0.5); s += khoiW(X - 26, 98, 52, 14, 7, '#fffdf6') }
    for (const X of [240, 784]) s += khoiW(X - 16, 14, 32, 66, 16, '#8f9aa3', VT)
    let l = ''
    for (let c = 1; c < 7; c++) l += `M${f(LI.x + LI.w * c)} ${LI.y + 6}V${LI.y + LI.h * LI.n - 6}`
    for (let r = 1; r < LI.n; r++) l += `M${LI.x} ${LI.y + LI.h * r}H${f(LI.x + LI.w * 7)}`
    return s + net(l, '#d8d0c0', 6)
  }
  const soLich = (mauCua = () => M.muc) => Array.from({ length: LI.n * 7 }, (_, i) => { const [X, Y] = oLich(i + 1); return so(X, Y, i + 1, 54, mauCua(i + 1)) }).join('')

  /* ================= 事: đám đông xúm lại chỉ trỏ, chen vào xem: đàn vịt qua đường ================= */
  // 0.3–2.2 đám đông chỉ xuống, "?" · 1.4–2.6 mực đi tới, chen · 2.8–3.8 đám đông dạt lên lề xa · 3.8–hết đàn vịt lạch bạch qua vạch, "!" rồi tim.
  const DAM = [{ x: 372, xa: 132, ao: 'son' }, { x: 504, xa: 372, ao: 'nghe' }, { x: 636, xa: 652, ao: 'tia' }, { x: 768, xa: 892, ao: 'luc' }]
  const VIT = [{ x: 640, d: 790, lon: 2.0 }, { x: 540, d: 640, lon: 1.55 }, { x: 455, d: 520, lon: 1.5 }, { x: 370, d: 400, lon: 1.45 }]
  const tachDam = (t) => tron1((t - 2.75) / 0.9)
  CANH.事 = {
    lon: 1, dat: 940, D: 8.6,
    vai: {
      ...Object.fromEntries(DAM.map((d, i) => ['d' + i, { ai: 'muctinh', x: d.x, y: 795, lon: 2.55, them: ['aomau ' + d.ao, 'mieng 0 o 3.9 cuoito'] }])),
      v0: { ai: 'convit', x: VIT[0].x, y: 915, lon: VIT[0].lon }, v1: { ai: 'vitcon', x: VIT[1].x, y: 915, lon: VIT[1].lon }, v2: { ai: 'vitcon', x: VIT[2].x, y: 915, lon: VIT[2].lon }, v3: { ai: 'vitcon', x: VIT[3].x, y: 915, lon: VIT[3].lon },
      muc: { ai: 'muctinh', x: 170, y: 955, lon: 3.4, them: ['mieng 0 ngang 1.4 cuoi 2.6 ngang 3.9 o 5.0 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const u = tachDam(ta)
      DAM.forEach((d, i) => {
        const p = the['d' + i]; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
        const chen = ta > 2.3 && ta < 2.8 ? S(ta * 40 + i) * 4 : 0
        toiCho(p, vai['d' + i].m, tron(d.x, d.xa, u) + chen + (i < 2 ? -1 : 1) * 16 * tron1((ta - 2.2) / 0.4) * (1 - u), tron(795, 640, u))
        p.hien = tron(1, 0.76, u); buocDi(p, ta * 15 + i, u * (1 - u) * 4)
        if (ta < 2.75) { p.gy = 0.9; p.gx = (i < 2 ? 0.6 : -0.6); p.rot += (i < 2 ? 6 : -6); p.dy -= 3 * Math.abs(S(ta * 5 + i * 2)) } else { p.gy = 0.9; p.gx = (i < 2 ? 0.5 : -0.5); if (ta > 4.6) p.mat = 'vui' }
      })
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      const toi_ = tron1((ta - 1.3) / 0.9), lui = tron1((ta - 3.0) / 0.7)
      toiCho(p, vai.muc.m, tron(tron(170, 262, toi_), 176, lui), 955)
      buocDi(p, ta * 16, doan(ta, 1.3, 2.0) + doan(ta, 3.0, 3.5))
      p.rot += 13 * tron1((ta - 2.0) / 0.3) * (1 - lui)
      if (ta < 1.3) { p.gx = 0.9 } else if (ta < 3.8) { p.gx = 0.9; p.gy = 0.5 } else { p.gx = 0.9; p.gy = 0.2; if (ta > 5.0) p.mat = 'vui' }
      if (ta > 2.0 && ta < 2.8) p.q += 0.05 * S(ta * 22)
      VIT.forEach((v, i) => {
        const q = the['v' + i]; q.dat = 1
        const w = tron1((ta - 3.9 - i * 0.12) / 3.4)
        toiCho(q, vai['v' + i].m, tron(v.x, v.d, w), 915)
        const di = ta > 3.9 + i * 0.12 && ta < 7.3 + i * 0.12 ? 1 : 0
        q.rot += 7 * S(ta * 9 + i * 1.4) * di; q.dy -= Math.abs(S(ta * 9 + i * 1.4)) * 3 * di
      })
      DO_CANH.cuDong(vai.v0, {})
    },
    dung(x) {
      const Md = DAM.map((_, i) => x.vai['d' + i].m), Mm = x.vai.muc.m, sau = lop(x, x.sau), duoi = el(x.truoc, 'g'), T = DAM.map(() => tay2(x, duoi)), Tm = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), u = tachDam(ta)
        if (!duoi.cho) { duoi.cho = 1; x.vai.v0.m.g.before(duoi) }
        let s = nen('#cfe8f5')
        for (let i = 0; i < 6; i++) s += khoiW(i * 180 - 30, 90 + (i % 3) * 46, 150, 420, 14, ['#f1c9a5', '#f3e0b0', '#d9c4e0'][i % 3]) + [0, 1].map((r) => [0, 1].map((c) => khoiW(i * 180 + 2 + c * 66, 140 + (i % 3) * 46 + r * 90, 36, 46, 8, '#fffdf6')).join('')).join('')
        s += khoiW(-20, 500, 1044, 160, 0, '#d6d0c4') + net('M-20 660H1044', '#fffdf6', 16) + khoiW(-20, 668, 1044, 390, 0, '#7b8087')
        for (let i = 0; i < 9; i++) s += khoiW(226 + i * 92, 794, 50, 176, 6, '#fffdf6')
        sau(mo(h, s))
        DAM.forEach((d, i) => {
          const m = Md[i], p = the['d' + i], b = i < 2 ? 1 : -1, chi = 1 - tron1((ta - 2.6) / 0.3)
          if (chi > 0.02) chuyen(T[i], m, p, b, chi * tron1((ta - 0.2 - i * 0.12) / 0.3), m.raSan(p, [b * 56, -44]), m.raSan(p, [b * (58 + 3 * S(ta * 11 + i)), -12 + 4 * S(ta * 11 + i)]))
          else thaTua(T[i], m, p, b)
        })
        const p = the.muc, chen = tron1((ta - 2.0) / 0.3) * (1 - tron1((ta - 3.1) / 0.3))
        thaTua(Tm[0], Mm, p, -1)
        if (chen > 0.02) chuyen(Tm[1], Mm, p, 1, chen, Mm.raSan(p, [62, -50]), Mm.raSan(p, [60, -14]))
        else if (ta > 5.0) chuyen(Tm[1], Mm, p, 1, tron1((ta - 5.0) / 0.3), Mm.raSan(p, [60, -20]), Mm.raSan(p, [62, -56]))
        else thaTua(Tm[1], Mm, p, 1)
        let o = ''
        const hoi = 1 - tron1((ta - 2.9) / 0.3)
        for (const [X, Y, t0] of [[402, 422, 0.4], [668, 392, 0.9]]) o += bongNoi(X, Y, nay((ta - t0) / 0.3) * hoi, so(0, 0, '?', 82))
        o += G(512, 250, 0, nay((ta - 3.9) / 0.35) * (1 - tron1((ta - 5.1) / 0.3)), khungChu(0, 0, '!', 110, '#ffe873'))
        for (let i = 0; i < 3; i++) o += trai(300 + i * 212, 290 - (i % 2) * 70 + 8 * S(ta * 3 + i), nay((ta - 5.3 - i * 0.2) / 0.3) * 1.1)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 差: cổng tàu lượn, đầu còn thiếu một chút ================= */
  // 0.3–1.2 bạn cao bước qua vạch, được vào · 1.3–2.2 bạn lên xe · 2.3–3.0 mực con bước tới · 3.3–hết khe thiếu sáng đỏ · 4.6 kiễng chân vẫn thiếu · 6.3 ỉu xìu.
  const SAN_C = 940, VACH = SAN_C - 408
  const caoCua = (ta) => tron1((ta - 1.5) / 0.8)
  CANH.差 = {
    lon: 1, dat: SAN_C, D: 8.6,
    vai: { cao: { ai: 'muctinh', x: 344, y: SAN_C, lon: 3.8, them: ['aomau cham', 'mieng 0 cuoi 1.0 cuoito'] }, muc: { ai: 'muctinh', x: 158, y: SAN_C, lon: 3.08, them: ['aomau cam', 'mieng 0 cuoi 2.2 cuoito 3.2 o 4.4 ngang 6.2 meu'] } },
    dien: [],
    sua(the, ta, vai) {
      const q = the.cao, p = the.muc; anTay(q, 'T'); anTay(q, 'P'); anTay(p, 'T'); anTay(p, 'P'); q.dat = 0; p.dat = 0
      const w = tron1((ta - 0.3) / 0.7), v = caoCua(ta)
      let X = tron(344, 520, w), Y = SAN_C
      if (v > 0) { [X, Y] = cung([520, SAN_C], [874, 812], v, 150) }
      toiCho(q, vai.cao.m, X, Y); q.hien = tron(1, 0.58, v)
      buocDi(q, ta * 15, doan(ta, 0.3, 0.8)); if (ta < 1.4) { q.gy = -0.6; q.gx = 0.5 } else if (ta > 2.3) { q.mat = 'vui'; q.rot += 6 * S(ta * 4) }
      const n = tron1((ta - 2.3) / 0.8), kieng = tron1((ta - 4.5) / 0.4) * (1 - tron1((ta - 6.1) / 0.3)), xiu = tron1((ta - 6.3) / 0.5)
      toiCho(p, vai.muc.m, tron(158, 516, n), SAN_C)
      buocDi(p, ta * 16, doan(ta, 2.3, 2.9))
      p.q -= 0.07 * kieng * (1 + 0.12 * S(ta * 22)); p.q += 0.1 * xiu; p.dy -= 3 * kieng
      if (ta < 2.3) { p.gx = 0.9; p.gy = -0.5 } else if (ta < 6.1) { p.gy = -0.9; p.gx = ta < 4.5 ? 0.3 * S(ta * 3) : 0.6 } else { p.gy = 0.9 }
    },
    dung(x) {
      const Mc = x.vai.cao.m, Mm = x.vai.muc.m, sau = lop(x, x.sau), cong = lop(x, x.sau), xe = lop(x), Tc = tay2(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.cao
        let s = nen('#d5efff')
        // Đường ray tàu lượn.
        const ray = 'M560 470C640 150 760 150 820 330S940 560 1060 250'
        s += net('M620 330V900M720 225V900M880 440V900M970 420V900', '#b9c6d4', 16) + net(ray, '#fffdf6', 38) + net(ray, '#e2685a', 22)
        s += khoiW(-20, 925, 1044, 130, 0, '#c9b39a') + net('M-20 925H1044', '#8a7358', 10)
        sau(mo(h, s))
        // Cột thước đo và vạch đỏ.
        let c = khoiW(268, 300, 66, 640, 14, '#f2b632', VT)
        for (let y = SAN_C - 40; y > 330; y -= 46) c += net(`M268 ${y}h${(SAN_C - y) % 92 < 46 ? 34 : 22}`, '#7a4a2a', 8)
        c += net(`M300 ${VACH}H636`, '#fffdf6', 34) + net(`M300 ${VACH}H636`, '#d9261c', 20) + mien(`M636 ${VACH - 28}l48 28l-48 28Z`, '#d9261c', VT)
        // Thanh chắn: bạn cao qua thì mở, mực con thì đóng.
        const mo_ = tron1((ta - 1.15) / 0.3) * (1 - tron1((ta - 2.3) / 0.3))
        c += khoiW(668, 780, 30, 148, 10, '#6d7680', VT)
        cong(mo(h, c))
        const v = caoCua(ta)
        let e = `<g transform="translate(683 802) rotate(${f(-84 * mo_)})">${khoiW(-10, -16, 140, 32, 16, '#e2554a', VT)}${net('M24 -12L12 12M66 -12L54 12M108 -12L96 12', '#fffdf6', 12)}</g>`
        // Toa tàu lượn, vẽ đè chân bạn cao khi đã ngồi vào.
        e += `<g transform="translate(874 ${f(838 - 6 * Math.abs(S(ta * 6)) * tron1((ta - 2.3) / 0.3))})">${mien('M-100 -44H100L84 46Q80 58 66 58H-70Q-86 58-90 44Z', '#8a5bc4', VT)}${net('M-78 -10H78', '#fffdf6', 14)}${cham(-52, 66, 25, M.muc, 'stroke="#fffdf6" stroke-width="7"')}${cham(52, 66, 25, M.muc, 'stroke="#fffdf6" stroke-width="7"')}</g>`
        xe(mo(h, e))
        // Tua.
        if (ta > 2.3) chuyen(Tc, Mc, q, -1, 1, Mc.raSan(q, [-60, -50]), Mc.raSan(q, [-52 - 14 * S(ta * 8), -96])); else thaTua(Tc, Mc, q, -1)
        const xiu = tron1((ta - 6.3) / 0.5)
        if (xiu > 0.02) { chuyen(T[0], Mm, p, -1, xiu, Mm.raSan(p, [-44, -20]), Mm.raSan(p, [-34, 1])); chuyen(T[1], Mm, p, 1, xiu, Mm.raSan(p, [44, -20]), Mm.raSan(p, [34, 1])) } else buongTay(T, Mm, p)
        let o = tich(640, 420, nay((ta - 1.0) / 0.3) * (1 - tron1((ta - 2.0) / 0.25)))
        // Khe còn thiếu.
        const do_ = tron1((ta - 3.3) / 0.25)
        if (do_ > 0.02) {
          const dinh = Mm.raSan(p, [0, -126])[1], nh = 0.5 + 0.5 * C((ta - 3.3) * 6.5), X = Mm.raSan(p, [0, 0])[0]
          let k = khoiW(X - 96, VACH + 11, 192, dinh - VACH - 11, 4, '#ff4a3a', '') + `<path d="M${f(X - 110)} ${f(dinh)}H${f(X + 110)}" stroke="#d9261c" stroke-width="10" stroke-dasharray="20 13" stroke-linecap="round" fill="none"/>`
          o += mo(do_ * (0.5 + 0.45 * nh), k) + mo(do_, net(`M${f(X - 110)} ${f(dinh)}h220`, '#d9261c', 8))
        }
        o += dauX(706, 692, nay((ta - 5.3) / 0.35) * 1.05)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 先: tất trước, giày sau ================= */
  // 0.4–1.3 xỏ giày vào chân · 2.0 chiếc tất kêu · 2.6 giày sai, tụt ra · 3.4–4.1 xỏ tất (số 1) · 4.8–5.5 đi giày ra ngoài (số 2) · 5.9–hết hai thẻ 1 → 2 nháy.
  const D_TAT = 'M-58 -168L18 -168L20 -84C22 -66 38 -58 62 -54C104 -48 112 -4 74 4L-20 6C-56 6 -70 -22 -62 -54C-58 -80 -56 -100 -58 -168Z'
  const tatVe = (kieu) => mien(D_TAT, '#3fa7d6', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + net('M-54 -146H14M-53 -118H16', '#fffdf6', 14) + mat2(-20, -58, 22, 13, { gx: 0.3, kieu }) + net('M-32 -30Q-20 -20 -8 -30', M.muc, 6)
  const giayVe = (kieu, gx = 0) => mien('M-80 -84Q-76 -96 -58 -92Q-30 -70 4 -90Q20 -96 30 -80Q48 -56 100 -46Q142 -36 140 -4L-78 -4Q-90 -40 -80 -84Z', '#e2554a', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + mien('M-84 -10H144Q146 20 122 20H-68Q-84 20 -84 -10Z', '#fffdf6', 'stroke="#c9beae" stroke-width="7"') + net('M24 -74L50 -56M10 -60L36 -42', '#fffdf6', 10) + mat2(-30, -46, 24, 14, { gx, kieu }) + net('M-42 -22Q-30 -13 -18 -22', M.muc, 6)
  const GOT = [648, 906], KE_T = [884, 566], CHO_GIAY = [842, 920]
  const choGiay = (t) => {
    if (t < 2.75) return cung(CHO_GIAY, GOT, tron1((t - 0.5) / 0.75), 190)
    if (t < 4.75) return cung(GOT, CHO_GIAY, tron1((t - 2.75) / 0.6), 210)
    return cung(CHO_GIAY, GOT, tron1((t - 4.8) / 0.7), 250)
  }
  CANH.先 = {
    lon: 1, dat: 930, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 318, y: 776, lon: 3.85, them: ['mieng 0 cuoi 1.2 cuoito 2.1 o 3.0 ngang 4.2 cuoi 5.5 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      if (ta < 0.5) { p.gx = 0.9; p.gy = 0.6 } else if (ta < 1.9) { p.gx = 0.9; p.gy = 0.7; if (ta > 1.3) p.mat = 'vui' }
      else if (ta < 2.6) { p.gx = 0.9; p.gy = -0.5; p.dy -= 10 * xung(ta, 2.05, 2.4) }
      else if (ta < 5.9) { p.gx = 0.9; p.gy = 0.7 } else p.mat = 'vui'
      p.rot += 5 * (doan(ta, 0.5, 1.3) + doan(ta, 3.4, 4.1) + doan(ta, 4.8, 5.5))
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), chan = tuTua(x, x.truoc, [6.2, 5, 2.2]), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#fbeed3') + khoiW(-20, 924, 1044, 130, 0, '#c99a6a') + net('M-20 924H1044', '#8a5f38', 10)
        s += khoiW(208, 776, 220, 36, 14, '#8a5a32', VT) + net('M236 808L214 920M400 808L422 920M230 866H406', '#8a5a32', 28)
        s += khoiW(790, 566, 200, 24, 8, '#8a5a32', VT) + net('M818 590L850 636M962 590L930 636', '#8a5a32', 14) + bong(GOT[0] + 30, 930, 110)
        sau(mo(h, s))
        // Một chân chính duỗi ra, chờ tất và giày.
        voi(chan, Mm, p, [20, -14], [520, 752], [GOT[0] - 22, GOT[1] - 62])
        // Tất: trên kệ, rồi bay xuống chân.
        const t_ = tron1((ta - 3.4) / 0.7), [tx, ty] = cung(KE_T, GOT, t_, 170)
        const keu = ta > 2.0 && ta < 2.8, lac = keu ? 13 * S(ta * 30) : 0
        const coGiay = (ta > 1.25 && ta < 2.75) || ta > 5.5
        const [gx_, gy_] = choGiay(ta)
        const giayKieu = ta > 5.9 ? 'vui' : ta > 2.6 && ta < 3.4 ? 'ngu' : chop(ta, 1.4)
        const tat = G(tx, ty, lac + 0, 1, tatVe(ta > 5.9 || (ta > 4.1 && ta < 4.8) ? 'vui' : keu ? 'tron' : chop(ta, 0.2)))
        const giay = G(gx_, gy_, coGiay ? 0 : 14 * S(PI * kep(ta < 2.75 ? (ta - 0.5) / 0.75 : ta < 4.75 ? (ta - 2.75) / 0.6 : (ta - 4.8) / 0.7)), 1, giayVe(giayKieu === 'ngu' ? 'nham' : giayKieu, ta < 0.5 ? -0.5 : 0))
        ve(mo(h, (ta > 5.5 ? tat + giay : giay + tat)))
        // Tua đỡ món đang xỏ.
        const d1 = doan(ta, 0.9, 1.5), d2 = doan(ta, 3.75, 4.3), d3 = doan(ta, 5.15, 5.7)
        thaTua(T[0], Mm, p, -1)
        const giu = Math.max(d1, d2, d3)
        if (giu > 0.02) chuyen(T[1], Mm, p, 1, giu, [520, 660], [GOT[0] - 66, GOT[1] - (d2 >= d1 && d2 >= d3 ? 150 : 82)])
        else if (ta > 2.05 && ta < 2.75) chuyen(T[1], Mm, p, 1, doan(ta, 2.05, 2.55), Mm.raSan(p, [62, -56]), Mm.raSan(p, [44, -100]))
        else if (ta > 5.9) chuyen(T[1], Mm, p, 1, tron1((ta - 5.9) / 0.3), Mm.raSan(p, [62, -50]), Mm.raSan(p, [52, -96]))
        else thaTua(T[1], Mm, p, 1)
        let o = ''
        o += bongNoi(548, 290, nay((ta - 2.1) / 0.3) * (1 - tron1((ta - 2.9) / 0.25)), so(0, 0, '!', 88, '#d9261c'), -1)
        o += dauX(GOT[0] + 110, 700, nay((ta - 2.25) / 0.3) * (1 - tron1((ta - 3.0) / 0.25)))
        // Hai thẻ thứ tự.
        const nh = ta > 5.9 ? Math.abs(S((ta - 5.9) * 4)) : 0
        const the_ = (X, n, hinhVe, t0) => G(X, 142, 0, nay((ta - t0) / 0.3) * (1 + 0.05 * nh), khoiW(-128, -104, 256, 208, 34, '#fffdf6', `stroke="${ta > 5.9 ? '#e2231a' : '#fffdf6'}" stroke-width="${f(8 + 8 * nh)}"`) + `<g transform="translate(${n === 1 ? 34 : 22} ${n === 1 ? 66 : 62}) scale(${n === 1 ? 0.78 : 0.66})">${hinhVe}</g>` + khungChu(-72, -48, n, 62, '#f2b632'))
        o += the_(268, 1, tatVe('vui'), 4.15) + the_(752, 2, `<g transform="translate(-14 -30)">${giayVe('vui')}</g>`, 5.55)
        if (ta > 5.75) o += G(510, 142, 0, nay((ta - 5.75) / 0.3), muiTen('M-62 0H58M22 -36L60 0L22 36', '#e2231a', 26))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 惯: đồng hồ hỏng không reo mà vẫn dậy đúng giờ, nhắm mắt lấy trúng bàn chải ================= */
  // 0–1.6 ngủ, kim chạy tới 6 giờ · 1.6 đồng hồ hỏng rung mà không reo · 2.3 tự bật dậy, mắt vẫn nhắm · 3.2 tua lấy trúng bàn chải · 4.0–6.6 đánh răng · 6.6 dấu tích hôm nay.
  const DH = [858, 552]
  CANH.惯 = {
    lon: 1, dat: 940, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 318, y: 850, lon: 3.85, them: ['mieng 0 ngang 2.4 cuoi 3.9 ha 4.2 cuoito 6.6 cuoi 7.2 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      const day = nay((ta - 2.3) / 0.35), sang = tron1((ta - 3.0) / 0.4)
      toiCho(p, vai.muc.m, 318 + 62 * sang, 850 + 30 * (1 - day))
      p.rot += -21 * (1 - day); if (ta < 2.3) p.q += 0.03 * S(ta * 3.2)
      p.mat = 'ngu'; if (ta > 6.9) p.mat = 'vui'
      if (ta > 4.0 && ta < 6.5) p.rot += 2.5 * S(ta * 13)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), Tt = tay2(x), chan_ = lop(x), ve = lop(x), T = [Tt, tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const sang = tron1((ta - 1.0) / 1.4)
        let s = nen(pha53('#4a5a86', '#fbe5c4', sang))
        s += khoiW(86, 236, 230, 210, 20, pha53('#2a3358', '#bfe4f7', sang), VT) + cham(200, f(tron(500, 334, sang)), 52, '#ffd34d') + khoiW(90, 446, 222, 60, 0, pha53('#4a5a86', '#fbe5c4', sang)) + net('M201 240V442M90 340H312', '#fffdf6', 12) + net('M76 450H326', '#fffdf6', 22)
        s += khoiW(-20, 935, 1044, 120, 0, '#a97b55')
        // Đầu giường, đệm, gối.
        s += khoiW(52, 560, 60, 380, 26, '#8a5a32', VT) + khoiW(88, 780, 570, 110, 20, '#fffdf6') + khoiW(88, 866, 570, 36, 8, '#8a5a32', VT) + net('M120 896V934M626 896V934', '#8a5a32', 30)
        s += khoiW(100, 724, 190, 76, 36, '#fffdf6', 'stroke="#d8d0c0" stroke-width="7"')
        // Tủ đầu giường.
        s += khoiW(656, 700, 344, 30, 10, '#b9793f', VT) + khoiW(682, 728, 292, 208, 8, '#9a6232', VT) + net('M706 820H950', '#7a4a22', 10) + cham(828, 778, 14, '#f2c94c')
        sau(mo(h, s))
        // Chăn đắp.
        chan_(mo(h, mien('M112 812Q180 784 262 806Q380 842 500 802Q600 778 648 808L656 884Q656 896 642 896H128Q112 896 112 882Z', '#5a8fb8', VT) + net('M180 850H236M330 866H410M510 848H590', '#cfe4f4', 14)))
        // Đồng hồ hỏng.
        const rung_ = doan(ta, 1.6, 2.4), rx = rung_ * 7 * S(ta * 48)
        const phut = -30 * (1 - tron1((ta - 0.2) / 1.35)), gio = 180 - 2.5 * (1 - tron1((ta - 0.2) / 1.35))
        let d = net('M-70 108L-96 146M70 108L96 146', '#8a5a32', 24)
        d += `<g transform="translate(-78 -110) rotate(-34)">${mien('M-52 16Q-48 -44 0 -44Q48 -44 52 16Z', '#e2a13a', VT)}</g><g transform="translate(96 -82) rotate(78)">${mien('M-52 16Q-48 -44 0 -44Q48 -44 52 16Z', '#b9893a', VT)}</g>`
        d += net(`M28 -128l22 -16l-30 -16l32 -16l-28 -18l${f(20 + 8 * S(ta * 9))} -14`, '#8f9aa3', 11) + cham(f(42 + 8 * S(ta * 9)), -212, 17, '#8f9aa3', 'stroke="#fffdf6" stroke-width="6"')
        d += cham(0, 0, 134, '#d9534a', 'stroke="#fffdf6" stroke-width="9"') + cham(0, 0, 112, '#fffdf6')
        d += cham(0, 82, 25, ta > 1.55 ? '#e2231a' : '#f2b632') + so(0, 82, '6', 44, ta > 1.55 ? '#fffdf6' : M.muc) + so(0, -88, '12', 34) + so(86, 0, '3', 34) + so(-86, 0, '9', 34)
        const kim = (g, l, w) => net(`M0 0L${f(S(rad(g)) * l)} ${f(-C(rad(g)) * l)}`, M.muc, w)
        d += kim(phut, 62, 10) + kim(gio, 50, 15) + cham(0, 0, 11, M.muc)
        d += mat2(0, -28, 48, 20, { gx: ta > 2.3 ? -0.8 : 0, gy: ta > 2.3 ? 0.2 : 0, kieu: ta < 1.55 ? 'nham' : 'tron' })
        d += net('M46 28L72 50L58 70L82 92M72 50L96 46', '#7fa8bd', 7)
        d += net(ta > 2.6 ? 'M-16 40Q0 30 16 40' : 'M-14 36H14', M.muc, 7)
        let v = `<g transform="translate(${f(DH[0] + rx)} ${DH[1]})">${d}</g>`
        // Cốc và bàn chải.
        const lay = tron1((ta - 3.2) / 0.3), dua = tron1((ta - 3.65) / 0.45), tra = tron1((ta - 6.5) / 0.4)
        const M0 = Mm.raSan(p, [0, -33])
        const cha = ta > 4.1 && ta < 6.5 ? 26 * S(ta * 15) : 0
        const trongCoc = [692, 532], trenMieng = [M0[0] + 14 + cha, M0[1] + 4], gio_ = [M0[0] + 148, M0[1] + 26]
        const B = tron2(tron2(trongCoc, [692, 462], lay), trenMieng, dua)
        const B2 = tron2(B, [M0[0] + 150, M0[1] - 8], tra)
        const banChai = net('M0 0H160', '#fffdf6', 30) + net('M0 0H160', '#2fa85a', 19) + khoiW(-8, -34, 56, 24, 8, '#fffdf6', `stroke="${M.muc}" stroke-width="5"`) + net('M6 -30V-16M20 -30V-16M34 -30V-16', '#9fd8c0', 6)
        const goc2 = tron(90, 0, dua) - 40 * tra
        v += `<g transform="translate(${f(B2[0])} ${f(B2[1])}) rotate(${f(goc2)})">${banChai}</g>`
        v += mien('M658 636H728L718 700H668Z', '#7fc4e8', VT) + net('M664 654H722', '#fffdf6', 9)
        ve(mo(h, v))
        // Tua phải lấy bàn chải, không cần nhìn.
        const vuon = tron1((ta - 2.9) / 0.35) * (1 - tron1((ta - 7.3) / 0.3))
        const rad2 = rad(goc2), cam = [B2[0] + Math.cos(rad2) * 138, B2[1] + Math.sin(rad2) * 138]
        const ngu = 1 - tron1((ta - 2.3) / 0.35)
        if (ngu > 0.02) chuyen(T[0], Mm, p, -1, ngu, [250, 826], [300, 850]); else thaTua(T[0], Mm, p, -1)
        if (vuon > 0.02) chuyen(T[1], Mm, p, 1, vuon, [Mm.raSan(p, [64, -10])[0], Math.min(cam[1] + 110, 800)], cam); else thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 4.3 && ta < 6.9) o += mo(doan(ta, 4.3, 6.6), [[-44, 16, 17], [-22, 30, 22], [6, 34, 18], [-58, -2, 11], [30, 24, 12]].map(([X, Y, r], i) => cham(f(M0[0] + X), f(M0[1] + Y + 4 * S(ta * 8 + i)), r, '#fffdf6', 'stroke="#9fc4d8" stroke-width="4"')).join(''))
        if (ta < 1.6) for (let i = 0; i < 3; i++) { const u = (ta * 0.7 + i / 3) % 1; o += mo(S(PI * u), so(388 + u * 70, 560 - u * 130, 'z', 40 + u * 34, '#fffdf6')) }
        // Chuông câm.
        o += G(704, 376, 0, nay((ta - 1.75) / 0.3) * (1 - tron1((ta - 3.3) / 0.3)), cham(0, 0, 62, '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + mien('M-30 20Q-22 12-22-6C-22-40 22-40 22-6Q22 12 30 20Z', M.muc) + cham(0, 28, 8, M.muc) + net('M-42 -42L42 42', '#e2231a', 14))
        // Năm ngày qua đều đúng giờ.
        for (let i = 0; i < 5; i++) { const X = 118 + i * 118, nayDay = i === 4; const k = nayDay ? nay((ta - 6.7) / 0.3) : 1; o += G(X, 110, 0, 1, cham(0, 0, 50, '#fffdf6', `stroke="${nayDay ? '#f2b632' : '#fffdf6'}" stroke-width="10"`) + (nayDay && ta < 6.7 ? so(0, 0, '6', 52) : '')) + (nayDay ? G(X, 110, 0, k * 1.05, cham(0, 0, 46, '#2fa85a') + net('M-22 2L-7 18L24-15', '#fffdf6', 13)) : cham(X, 110, 38, '#2fa85a') + net(`M${X - 18} 112l12 14l26 -28`, '#fffdf6', 11)) }
        if (ta > 7.0) o += chumSao([[640, 250, 36], [130, 560, 28], [700, 130, 30]], ta, tron1((ta - 7.0) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 理: táo rơi trúng đầu, vẽ mũi tên chỉ xuống, hiểu ra lý lẽ ================= */
  // 1.0–1.35 táo rơi "cốp" · 1.5–2.9 xoa đầu nghĩ · 3.0–3.5 bước tới bảng · 3.6–5.0 vẽ mũi tên xuống · 5.4–hết gật gù, đèn sáng.
  const BG = [756, 690]
  CANH.理 = {
    lon: 1, dat: 940, D: 8.6,
    vai: { tao: { ai: 'tao', x: 300, y: 330, lon: 1.3 }, muc: { ai: 'muctinh', x: 300, y: 940, lon: 3.6, them: ['mieng 0 cuoi 1.35 o 1.9 ngang 3.0 cuoi 3.7 ngang 5.2 o 5.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, a = the.tao; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; a.dat = 0
      const dinh = 940 - 112 * 3.6
      let X = 300, Y = 330, g = 0
      const r = kep((ta - 1.0) / 0.35)
      if (r > 0) Y = tron(330, dinh + 14, r * r)
      const nay_ = kep((ta - 1.35) / 0.6)
      if (nay_ > 0) { [X, Y] = cung([300, dinh + 14], [128, 938], nay_, 150); g = -360 * nay_ }
      toiCho(a, vai.tao.m, X, Y); a.rot += g; a.q += 0.18 * rung(ta, 1.95, 18, 8)
      if (ta < 1.0) a.rot += 6 * S(ta * 16) * tron1((ta - 0.5) / 0.3)
      const di = tron1((ta - 3.0) / 0.55)
      toiCho(p, vai.muc.m, tron(300, 432, di), 940)
      p.q += 0.2 * rung(ta, 1.33, 15, 6); buocDi(p, ta * 15, doan(ta, 3.0, 3.35))
      if (ta < 1.0) { p.gx = -0.4; p.gy = 0.4 } else if (ta < 1.5) p.mat = 'ngu'
      else if (ta < 3.0) { p.gy = -0.8; p.gx = 0.5; p.rot += 8 * tron1((ta - 1.9) / 0.3) }
      else if (ta < 5.2) { p.gx = 0.9; p.gy = 0.1 } else if (ta < 7.2) { const k = Math.abs(S((ta - 5.5) * 4.6)) * doan(ta, 5.5, 7.0); p.q += 0.11 * k; p.gx = 0.7; p.mat = 'vui' } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Ma = x.vai.tao.m, sau = lop(x, x.sau), mat_ = lop(x), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#dff1fb') + khoiW(-20, 932, 1044, 130, 0, '#8cbf6a') + net('M-20 932H1044', '#5f8f45', 10)
        // Cây táo.
        s += khoiW(70, 200, 70, 740, 28, '#9a6232', VT) + net('M114 330Q170 262 260 240', '#9a6232', 30)
        for (const [X, Y, r] of [[128, 140, 108], [250, 122, 106], [376, 160, 90], [222, 204, 92], [100, 228, 80]]) s += cham(X, Y, r, '#5b9a4c')
        for (const [X, Y] of [[104, 116], [216, 66], [396, 150], [128, 244]]) s += cham(X, Y, 28, '#d9453a', 'stroke="#fffdf6" stroke-width="5"')
        // Bảng đen trên giá.
        s += net('M640 870L606 934M872 870L906 934', '#8a5a32', 30) + khoiW(560, 494, 396, 390, 24, '#b9793f', VT) + khoiW(582, 516, 352, 346, 10, '#2f5a4a')
        sau(mo(h, s))
        Ma.matG.style.display = 'none'
        mat_(mo(h, theo(Ma, the.tao, mat2(0, -44, 17, 11, { gy: ta < 1.0 ? 0.8 : 0, kieu: ta > 1.35 && ta < 2.0 ? 'nham' : ta > 5.6 ? 'vui' : chop(ta, 0.5) }) + net(ta > 5.6 ? 'M-12 -24Q0 -13 12 -24' : 'M-9 -22H9', M.muc, 6))))
        // Nét phấn: quả táo, mũi tên xuống, mặt đất.
        let c = ''
        const P = '#fffdf6', k1 = tron1((ta - 3.65) / 0.25), k2 = kep((ta - 3.9) / 0.8), k3 = tron1((ta - 4.7) / 0.25), k4 = tron1((ta - 4.95) / 0.25)
        if (k1 > 0.01) c += mo(k1, net('M760 558C738 540 716 562 724 592C732 620 750 622 760 612C770 622 788 620 796 592C804 562 782 540 760 558ZM760 556q0 -18 12 -26', P, 9))
        if (k2 > 0.01) c += net(`M760 642V${f(tron(643, 806, k2))}`, P, 22)
        if (k3 > 0.01) c += mo(k3, net('M716 768L760 816L804 768', P, 22))
        if (k4 > 0.01) c += mo(k4, net('M650 842H872', P, 10))
        const dang = ta > 3.65 && ta < 4.98
        const ngoi = ta < 3.9 ? [760, 590] : ta < 4.7 ? [760, tron(643, 806, k2)] : [tron(716, 804, k3), 800]
        const nang = tron1((ta - 3.35) / 0.3), ha = tron1((ta - 5.0) / 0.35)
        const dau = tron2(tron2([Mm.raSan(p, [62, -20])[0] + 90, 770], ngoi, nang), [630, 838], ha)
        const gocP = [dau[0] - 104, dau[1] + 40]
        const coPhan = ta > 3.0 && ta < 5.4
        if (coPhan) c += net(`M${f(gocP[0])} ${f(gocP[1])}L${f(dau[0])} ${f(dau[1])}`, M.muc, 30) + net(`M${f(gocP[0])} ${f(gocP[1])}L${f(dau[0])} ${f(dau[1])}`, '#fffdf6', 20)
        ve(mo(h, c))
        thaTua(T[0], Mm, p, -1)
        const xoa = doan(ta, 1.55, 2.8)
        if (xoa > 0.02) { const w = S(ta * 11) * 9; chuyen(T[1], Mm, p, 1, xoa, Mm.raSan(p, [66, -70]), Mm.raSan(p, [26 + w, -106 - w * 0.4])) }
        else if (coPhan) chuyen(T[1], Mm, p, 1, tron1((ta - 3.0) / 0.3) * (1 - tron1((ta - 5.15) / 0.25)), [Mm.raSan(p, [66, -20])[0], tron(dau[1], 900, 0.55)], [gocP[0] + 16, gocP[1] - 6])
        else if (ta > 6.9) chuyen(T[1], Mm, p, 1, tron1((ta - 6.9) / 0.3), Mm.raSan(p, [58, -30]), Mm.raSan(p, [48, -92]))
        else thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 1.33 && ta < 2.0) { const u = (ta - 1.33) / 0.67; o += mo(1 - u, [-150, -115, -65, -30].map((g) => { const a = rad(g), X = 300, Y = 940 - 112 * 3.6 + 10; return net(`M${f(X + C(a) * (60 + 30 * u))} ${f(Y + S(a) * (60 + 30 * u))}L${f(X + C(a) * (100 + 50 * u))} ${f(Y + S(a) * (100 + 50 * u))}`, '#f2a81a', 16) }).join('')) }
        o += bongNoi(470, 392, nay((ta - 2.05) / 0.3) * (1 - tron1((ta - 3.0) / 0.25)), so(0, 0, '?', 84), -1)
        const den_ = nay((ta - 5.45) / 0.35)
        if (den_ > 0.02) { const [hx] = Mm.raSan(p, [0, -118]); o += G(hx, 396, 0, den_, net([-160, -125, -90, -55, -20].map((g) => { const a = rad(g); return `M${f(C(a) * 76)} ${f(S(a) * 76)}L${f(C(a) * 108)} ${f(S(a) * 108)}` }).join(''), '#f2a81a', 14) + mien('M-28 34C-30 16-56 6-56-22C-56-54-30-68 0-68C30-68 56-54 56-22C56 6 30 16 28 34Z', '#ffd34d', 'stroke="#fffdf6" stroke-width="8"') + khoiW(-27, 34, 54, 34, 10, '#8f9aa3', VT)) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 处: bãi biển chật kín, còn đúng một chỗ vừa cái khăn ================= */
  // 0.3–2.4 mực ôm khăn ngó trái ngó phải · 2.4 chỗ trống hiện viền đỏ · 3.4–4.3 trải khăn vừa khít · 4.4–5.4 bước lên nằm · 5.6–hết nằm thảnh thơi.
  const KHAN = [[26, 30], [704, 30], [26, 538], [704, 538]], CHO_KHAN = [365, 30]
  CANH.处 = {
    lon: 1, dat: 990, D: 8.6,
    vai: {
      a: { ai: 'muctinh', x: 172, y: 446, lon: 3.3, them: ['aomau son', 'mieng 0 cuoi'] }, b: { ai: 'muctinh', x: 850, y: 446, lon: 3.3, them: ['aomau tia', 'mieng 0 cuoito'] },
      c: { ai: 'muctinh', x: 172, y: 954, lon: 3.3, them: ['aomau luc', 'mieng 0 cuoi'] }, d: { ai: 'muctinh', x: 850, y: 954, lon: 3.3, them: ['aomau nghe', 'mieng 0 cuoi'] },
      muc: { ai: 'muctinh', x: 512, y: 980, lon: 3.35, them: ['aomau cham', 'mieng 0 ngang 2.5 o 3.3 cuoi 5.0 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      ;['a', 'b', 'c', 'd'].forEach((k, i) => { const p = the[k]; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; if (i !== 1) p.mat = 'ngu'; else p.mat = 'vui'; p.q += 0.02 * S(ta * 2.2 + i * 1.8) })
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      const len_ = tron1((ta - 4.35) / 1.0)
      toiCho(p, vai.muc.m, 512, tron(980, 446, len_)); buocDi(p, ta * 14, doan(ta, 4.35, 5.1))
      if (ta < 2.3) { p.gx = ta < 0.9 ? -0.9 : ta < 1.6 ? 0.9 : -0.3; p.rot += ta < 0.9 ? -7 : ta < 1.6 ? 7 : 0; p.gy = -0.2 }
      else if (ta < 4.35) { p.gy = -0.9; p.dy -= 10 * xung(ta, 2.5, 2.85) }
      else if (ta > 5.4) { p.mat = 'vui'; p.q += 0.025 * S(ta * 2.6) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), khan_ = el(x.sau, 'g'), T = [tay2(x), tay2(x)], Tn = ['a', 'b', 'c', 'd'].map((k) => [tay2(x), tay2(x)]), ve = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f6dc9f')
        for (const [X, Y] of [[350, 520], [672, 500], [20, 500], [690, 1000], [340, 990], [1000, 505], [358, 14], [664, 486]]) s += cham(X, Y, 9, '#d9b76a')
        // Lối gỗ giữa hàng dưới.
        s += khoiW(384, 510, 256, 560, 12, '#c9955f')
        for (let y = 560; y < 1040; y += 72) s += net(`M392 ${y}H632`, '#a8743f', 8)
        const MAU_K = [['#e2685a', '#fffdf6'], ['#3fa7d6', '#fffdf6'], ['#8a5bc4', '#f2d24a'], ['#3b9a73', '#fffdf6']]
        KHAN.forEach(([X, Y], i) => { s += khoiW(X, Y, 294, 446, 22, MAU_K[i][0], VT) + [70, 140, 300, 370].map((d) => net(`M${X + 14} ${Y + d}H${X + 280}`, MAU_K[i][1], 18)).join('') })
        sau(mo(h, s))
        // Khăn của mực: trải từ trên xuống.
        const trai_ = tron1((ta - 3.4) / 0.85)
        let k = ''
        if (trai_ > 0.01) { const cao = 446 * trai_; k += khoiW(CHO_KHAN[0], CHO_KHAN[1], 294, Math.max(40, cao), 22, '#f27d9b', VT) + [70, 140, 300, 370].filter((d) => d < cao - 14).map((d) => net(`M${CHO_KHAN[0] + 14} ${CHO_KHAN[1] + d}H${CHO_KHAN[0] + 280}`, '#fffdf6', 18)).join(''); if (trai_ < 0.99) k += khoiW(CHO_KHAN[0] - 8, CHO_KHAN[1] + cao - 24, 310, 56, 28, '#f27d9b', VT) + net(`M${CHO_KHAN[0] + 20} ${f(CHO_KHAN[1] + cao + 4)}h254`, '#fffdf6', 12) }
        sua1(khan_, mo(h, k))
        // Dù che ở góc khăn hàng xóm, tua hàng xóm thả lỏng.
        ;['a', 'b', 'c', 'd'].forEach((key, i) => { const m = x.vai[key].m, q = the[key]; for (const b of [-1, 1]) { thaTua(Tn[i][(b + 1) / 2], m, q, b) } })
        // Cuộn khăn mực ôm bên hông.
        let v = ''
        if (ta < 3.45) {
          const cx = 512 + 150, cy = Mm.raSan(p, [0, -30])[1], nem = tron1((ta - 3.0) / 0.45), [X, Y] = cung([cx, cy], [512, 70], nem, 60)
          v += G(X, Y, tron(-68, 0, nem), 1 + 0.35 * nem, khoiW(-86, -34, 172, 68, 34, '#f27d9b', VT) + net('M-40 -30V30M10 -30V30', '#fffdf6', 16) + cham(62, 0, 22, '#f7a9bc', 'stroke="#fffdf6" stroke-width="6"'))
          chuyen(T[1], Mm, p, 1, 1 - tron1((ta - 3.1) / 0.3), Mm.raSan(p, [58, -8]), [cx - 8, cy + 38])
          thaTua(T[0], Mm, p, -1)
        } else {
          const nghi = tron1((ta - 5.4) / 0.4)
          for (const b of [-1, 1]) { if (nghi > 0.02) chuyen(T[(b + 1) / 2], Mm, p, b, nghi, Mm.raSan(p, [b * 60, -30]), Mm.raSan(p, [b * 62, -68])); else thaTua(T[(b + 1) / 2], Mm, p, b) }
        }
        ve(mo(h, v))
        let o = ''
        const vien = tron1((ta - 2.4) / 0.25) * (1 - tron1((ta - 4.3) / 0.3))
        if (vien > 0.02) { const nh = Math.abs(S((ta - 2.4) * 5)); o += mo(vien, `<rect x="${CHO_KHAN[0]}" y="${CHO_KHAN[1]}" width="294" height="446" rx="22" fill="none" stroke="#e2231a" stroke-width="${f(12 + 9 * nh)}" stroke-dasharray="44 24" stroke-linecap="round"/>`) }
        o += bongNoi(352, 640, nay((ta - 0.5) / 0.3) * (1 - tron1((ta - 2.2) / 0.25)), so(0, 0, '?', 82), 1)
        o += tich(660, 66, nay((ta - 5.6) / 0.3))
        if (ta > 5.6) o += chumSao([[352, 110, 26], [672, 400, 30], [360, 440, 22]], ta, tron1((ta - 5.6) / 0.3), '#fffdf6')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 定: kim chạy qua nhiều ngày, ghim đỏ cắm vào một ngày ================= */
  // 0.4–4.4 kim xoay trên tờ lịch, chậm dần · 4.5–5.0 mực phóng ghim "phập" vào ngày 17 · 5.3–hết ghim đứng yên, mọi ngày khác mờ đi.
  const TAM_K = [LI.x + LI.w * 3, LI.y + LI.h * 2], NGAY_DINH = 17, CAM = [420, 398]
  const gocKim = (t) => { const [X, Y] = oLich(NGAY_DINH), cuoi = Math.atan2((Y - TAM_K[1]) / 150, (X - TAM_K[0]) / 260), u = kep((t - 0.4) / 4.0); return cuoi - (1 - u) ** 2 * PI * 7 }
  const dauKim = (t) => { const a = gocKim(t), k = tron(1, 0.36, tron1((t - 3.2) / 1.2)); return [TAM_K[0] + C(a) * 262 * k, TAM_K[1] + S(a) * 150 * k] }
  const ghimVe = net('M0 0L0 -30', '#8f9aa3', 12) + mien('M-30 -34Q-30 -26 -20 -26H20Q30 -26 30 -34L18 -50L15 -74L28 -88Q30 -102 18 -102H-18Q-30 -102 -28 -88L-15 -74L-18 -50Z', '#e2231a', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + net('M-10 -92V-90M-7 -72V-52', '#ff8d7d', 8)
  CANH.定 = {
    lon: 1, dat: 975, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 670, y: 975, lon: 3.45, them: ['mieng 0 ngang 1.2 o 4.4 cuoi 5.0 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      if (ta < 4.4) { const [X, Y] = dauKim(ta); p.gx = kep((X - 670) / 250, -1, 1); p.gy = -0.9 }
      else if (ta < 5.2) { p.gx = -0.8; p.gy = -0.8 } else { p.mat = 'vui' }
      p.rot += 12 * xung(ta, 4.2, 4.5) - 14 * xung(ta, 4.45, 4.8); p.q += 0.08 * xung(ta, 4.2, 4.5)
      const g = Math.abs(S((ta - 6.0) * 4.4)) * doan(ta, 6.0, 7.2); p.q += 0.09 * g
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const lac = 9 * rung(ta, 4.98, 30, 7)
        let s = nen('#e8e3f3') + khoiW(-20, 966, 1044, 90, 0, '#b59fd0')
        const [tx, ty] = dauKim(ta), dang = ta > 0.4 && ta < 5.0
        const c_ = Math.min(6, Math.max(0, Math.floor((tx - LI.x) / LI.w))), r_ = Math.min(2, Math.max(0, Math.floor((ty - LI.y) / LI.h)))
        const chot_ = tron1((ta - 5.0) / 0.4), [nx, ny] = oLich(NGAY_DINH)
        let l = toLich('#6a57a8')
        if (dang) l += khoiW(LI.x + LI.w * c_ + 7, LI.y + LI.h * r_ + 7, LI.w - 14, LI.h - 14, 18, '#ffd94a')
        if (chot_ > 0.02) l += khoiW(nx - LI.w / 2 + 7, ny - LI.h / 2 + 7, LI.w - 14, LI.h - 14, 18, '#ffd94a')
        l += soLich((n) => (chot_ > 0.5 && n !== NGAY_DINH ? '#c4bdb0' : M.muc))
        if (chot_ > 0.02) l += cham(f(nx), f(ny), f(50 + 4 * Math.abs(S(ta * 5))), 'none', `stroke="#e2231a" stroke-width="12" opacity="${r2(chot_)}"`)
        sau(mo(h, s + `<g transform="translate(0 ${f(lac)})">${l}</g>`))
        let v = ''
        const kim_ = tron1((ta - 0.15) / 0.3) * (1 - tron1((ta - 5.25) / 0.35))
        if (kim_ > 0.02) { const a = Math.atan2(ty - TAM_K[1], tx - TAM_K[0]), dx = C(a), dy = S(a), L = Math.hypot(tx - TAM_K[0], ty - TAM_K[1]); v += mo(kim_, mien(`M${f(TAM_K[0] - dy * 17 - dx * 26)} ${f(TAM_K[1] + dx * 17 - dy * 26)}L${f(TAM_K[0] + dx * L)} ${f(TAM_K[1] + dy * L)}L${f(TAM_K[0] + dy * 17 - dx * 26)} ${f(TAM_K[1] - dx * 17 - dy * 26)}Z`, '#2f5784', 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"') + cham(TAM_K[0], TAM_K[1], 24, '#f2b632', 'stroke="#fffdf6" stroke-width="8"')) }
        // Ghim: cầm bên hông, phóng lên, cắm phập.
        const [hx, hy] = [Mm.raSan(p, [-66, -30])[0], Mm.raSan(p, [-66, -34])[1]]
        const lay_ = tron1((ta - 4.15) / 0.3), bay = kep((ta - 4.5) / 0.48)
        const tu = tron2([hx, hy], [hx - 40, hy - 80], lay_)
        const [gx_, gy_] = bay > 0 ? cung([hx - 40, hy - 80], CAM, bay, 70) : tu
        const gocG = tron(-6, 40, bay) + 26 * rung(ta, 4.98, 24, 6)
        v += G(gx_, gy_ + (ta > 4.98 ? lac : 0), gocG, 1.16, ghimVe)
        ve(mo(h, v))
        thaTua(T[1], Mm, p, 1)
        const cam_ = 1 - tron1((ta - 4.62) / 0.3)
        if (cam_ > 0.02) { const [a, b] = bay > 0 ? [hx - 76, hy - 130] : [tu[0] + 4, tu[1] - 40]; chuyen(T[0], Mm, p, -1, cam_, Mm.raSan(p, [-60, -4]), [a, b]) }
        else if (ta > 6.0) chuyen(T[0], Mm, p, -1, tron1((ta - 6.0) / 0.3), Mm.raSan(p, [-60, -44]), Mm.raSan(p, [-52, -96]))
        else thaTua(T[0], Mm, p, -1)
        let o = ''
        if (ta > 4.96 && ta < 5.6) { const u = (ta - 4.96) / 0.64; o += mo(1 - u, [110, 160, 205, 250, 300, 350, 40].map((g) => { const a = rad(g); return net(`M${f(CAM[0] + C(a) * (50 + 40 * u))} ${f(CAM[1] + S(a) * (50 + 40 * u))}L${f(CAM[0] + C(a) * (92 + 60 * u))} ${f(CAM[1] + S(a) * (92 + 60 * u))}`, '#e2231a', 14) }).join('')) }
        if (ta > 6.0) o += chumSao([[900, 640, 34], [430, 620, 28], [930, 820, 26]], ta, tron1((ta - 6.0) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 发: gõ tim, bấm nút, máy bay giấy vọt ra bay tới bạn ================= */
  // 0.4–1.9 gõ: tim hiện trên màn hình · 2.3 bấm nút · 2.6–4.5 máy bay giấy vọt ra, vòng cung tới điện thoại của bạn · 4.6–hết tim nở bên bạn.
  const DT = [436, 934], BAN_T = [724, 818]
  const bayT = (u) => { const A = [DT[0], 640], B = [560, 40], C_ = [800, 190], D_ = BAN_T, v = 1 - u; return [0, 1].map((i) => v * v * v * A[i] + 3 * v * v * u * B[i] + 3 * v * u * u * C_[i] + u * u * u * D_[i]) }
  const mayBay = mien('M-78 -46L84 0L-78 46L-46 0Z', '#fffdf6', 'stroke="#2f5784" stroke-width="10" stroke-linejoin="round"') + mien('M-46 0L84 0L-62 26Z', '#bfdcf0') + trai(-18, -4, 0.42)
  NHAN_VAT.dienthoai53b = vat53('Điện thoại', 250, 420, khoiD(250, 420, 44), '#33343a')
  CANH.发 = {
    lon: 1, dat: 940, D: 8.4,
    vai: { may: { ai: 'dienthoai53b', x: DT[0], y: DT[1] }, ban: { ai: 'muctinh', x: 874, y: 940, lon: 2.75, them: ['aomau nghe', 'mieng 0 ngang 4.5 o 4.9 cuoito'] }, muc: { ai: 'muctinh', x: 176, y: 940, lon: 3.45, them: ['aomau cham', 'mieng 0 cuoi 2.55 o 3.2 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, q = the.ban; anTay(p, 'T'); anTay(p, 'P'); anTay(q, 'T'); anTay(q, 'P'); p.dat = 0; the.may.dat = 0
      if (ta < 2.55) { p.gx = 0.9; p.gy = 0.4; p.rot += 5 + 2 * S(ta * 14) * doan(ta, 0.4, 1.7) } else if (ta < 4.6) { const [X, Y] = bayT(tron1((ta - 2.6) / 1.9)); p.gx = 0.9; p.gy = kep((Y - 660) / 260, -1, 1) } else { p.mat = 'vui' }
      the.may.q += 0.06 * rung(ta, 2.45, 20, 8)
      if (ta < 4.4) { q.gx = -0.6; q.gy = ta < 3.3 ? 0.7 : -0.6 } else if (ta < 4.9) { q.gx = -0.9; q.gy = 0.4 } else { q.mat = 'vui'; q.dy -= 12 * Math.abs(S((ta - 4.9) * 5)) * doan(ta, 4.9, 6.2) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], Tb = tay2(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ban
        let s = nen('#d9f0f7') + may(150, 170, 0.62) + may(840, 390, 0.5) + mien('M-20 940C200 870 420 930 560 900C720 866 900 880 1044 850V1060H-20Z', '#8cc56f')
        sau(mo(h, s))
        const bam = xung(ta, 2.25, 2.6)
        let v = `<g transform="translate(${DT[0]} ${DT[1]})">` + khoiW(-108, -392, 216, 364, 22, '#fffdf6') + khoiW(-34, -408, 68, 9, 4, '#8f9aa3')
        const k = nay((ta - 0.9) / 0.35) * 0.6 + nay((ta - 1.5) / 0.35) * 0.62
        if (ta > 0.4 && ta < 2.55) { v += khoiW(-84, -330, 168, 150, 40, '#e8f4fb') + mien('M40 -188L66 -158L14 -186Z', '#e8f4fb'); if (ta < 0.9) v += [0, 1, 2].map((i) => cham(-36 + i * 36, f(-254 - 8 * Math.abs(S(ta * 9 - i))), 12, '#8f9aa3')).join(''); v += trai(0, -256, k) }
        v += G(0, -90, 0, 1 - 0.16 * bam, cham(0, 0, 54, bam > 0.3 ? '#1f6fb0' : '#2f8fd8', 'stroke="#fffdf6" stroke-width="8"') + mien('M-28 -24L32 0L-28 24L-14 0Z', '#fffdf6'))
        v += '</g>'
        // Máy của bạn.
        const den_ = tron1((ta - 4.55) / 0.2)
        v += `<g transform="translate(${BAN_T[0]} ${BAN_T[1] + 8 * rung(ta, 4.5, 22, 7)})">` + khoiW(-58, -84, 116, 174, 18, '#33343a', VT) + khoiW(-46, -68, 92, 138, 8, den_ > 0.5 ? '#fff3c4' : '#9fb4c2') + (den_ > 0.02 ? trai(0, 0, nay((ta - 4.55) / 0.35) * 0.95) : '') + '</g>'
        // Đường bay và máy bay giấy.
        const u = tron1((ta - 2.6) / 1.9)
        if (ta > 2.6) {
          let d = ''; for (let i = 0; i <= 40; i++) { const w = (i / 40) * u, [X, Y] = bayT(w); d += (i ? 'L' : 'M') + f(X) + ' ' + f(Y) }
          if (u > 0.02) v += `<path d="${d}" fill="none" stroke="#e2231a" stroke-width="11" stroke-dasharray="6 30" stroke-linecap="round" opacity="${r2(1 - tron1((ta - 7.6) / 0.4))}"/>`
          if (ta < 4.55) { const [X, Y] = bayT(u), [X2, Y2] = bayT(Math.min(1, u + 0.02)), [X1, Y1] = bayT(Math.max(0, u - 0.02)); v += G(X, Y, (Math.atan2(Y2 - Y1, X2 - X1) * 180) / PI, tron(0.5, 1.15, tron1(u * 4)) * tron(1, 0.6, tron1((u - 0.8) * 5)), mayBay) }
        }
        ve(mo(h, v))
        // Tua gõ và bấm.
        const go = doan(ta, 0.35, 1.8), an = doan(ta, 2.0, 2.55)
        thaTua(T[0], Mm, p, -1)
        if (go > 0.02) { const nhip = Math.abs(S(ta * 11)); chuyen(T[1], Mm, p, 1, go, [300, 790], [334 + 34 * nhip, 726 - 20 * S(ta * 7)]) }
        else if (an > 0.02) chuyen(T[1], Mm, p, 1, an, [296, 900], [tron(346, DT[0] - 42, bam), tron(800, DT[1] - 90, bam)])
        else if (ta > 4.8) chuyen(T[1], Mm, p, 1, tron1((ta - 4.8) / 0.3), Mm.raSan(p, [62, -50]), Mm.raSan(p, [50 + 8 * S(ta * 7), -96]))
        else thaTua(T[1], Mm, p, 1)
        chuyen(Tb, Mb, q, -1, 1, [760, 920], [BAN_T[0] + 30, BAN_T[1] + 66])
        let o = ''
        if (ta > 2.5 && ta < 3.1) o += chumSao([[DT[0] - 150, 560, 40], [DT[0] + 140, 540, 46], [DT[0] + 40, 470, 30]], ta, 1, '#f2a81a')
        const t2 = nay((ta - 4.9) / 0.4)
        if (t2 > 0.02) o += trai(850, 470, t2 * (2.1 + 0.22 * Math.abs(S((ta - 4.9) * 4.4))), '#e2231a')
        if (ta > 5.2) o += trai(730, 380 - 10 * S(ta * 3), nay((ta - 5.2) / 0.3) * 0.7) + trai(950, 340 + 10 * S(ta * 3), nay((ta - 5.45) / 0.3) * 0.6)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 期: vệt đỏ từ ngày 5 tới ngày 12, cả đoạn nháy ================= */
  // 0.3–0.9 đặt cây lăn vào ngày 5 · 1.0–2.1 lăn tới ngày 7 · 2.1–2.8 xuống hàng · 2.8–4.4 lăn từ 8 tới 12 · 4.8–hết cả đoạn nháy đỏ.
  const DOAN1 = [oLich(5)[0] - 22, oLich(7)[0] + 34], DOAN2 = [oLich(8)[0] - 34, oLich(12)[0] + 22], HG1 = oLich(5)[1], HG2 = oLich(8)[1]
  const lanCua = (t) => {
    if (t < 2.15) return [tron(DOAN1[0], DOAN1[1], tron1((t - 1.0) / 1.1)), HG1]
    if (t < 2.8) return cung([DOAN1[1], HG1], [DOAN2[0], HG2], tron1((t - 2.15) / 0.65), 0)
    return [tron(DOAN2[0], DOAN2[1], tron1((t - 2.8) / 1.6)), HG2]
  }
  CANH.期 = {
    lon: 1, dat: 975, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 760, y: 975, lon: 3.45, them: ['mieng 0 cuoi 1.0 ngang 4.5 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      const [rx] = lanCua(ta), ve_ = tron1((ta - 4.6) / 0.6)
      const X = tron(Math.min(846, Math.max(196, rx + 110)), 806, ve_)
      toiCho(p, vai.muc.m, X, 975)
      buocDi(p, ta * 14, doan(ta, 1.0, 1.95) + doan(ta, 2.15, 4.2) + doan(ta, 4.6, 5.0))
      if (ta < 4.6) { p.gx = -0.5; p.gy = -0.9 } else if (ta < 5.6) { p.gx = -0.8; p.gy = -0.8 } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const nh = ta > 4.8 ? 0.5 - 0.5 * C((ta - 4.8) * 7) : 0
        let s = nen('#dff0ea') + khoiW(-20, 966, 1044, 90, 0, '#9fc7b5') + toLich('#2f7f78')
        const u1 = tron1((ta - 1.0) / 1.1), u2 = tron1((ta - 2.8) / 1.6)
        const mauV = pha53('#ef6a5c', '#d9180c', nh), w = 82 + 12 * nh
        let v = ''
        if (ta > 0.95) v += net(`M${f(DOAN1[0])} ${HG1}H${f(tron(DOAN1[0] + 1, DOAN1[1], u1))}`, mauV, w)
        if (ta > 2.8) v += net(`M${f(DOAN2[0])} ${HG2}H${f(tron(DOAN2[0] + 1, DOAN2[1], u2))}`, mauV, w)
        const phu = (n) => { const [X] = oLich(n); return n >= 5 && n <= 7 ? ta > 0.95 && X < tron(DOAN1[0], DOAN1[1], u1) + 8 : n >= 8 && n <= 12 ? ta > 2.8 && X < tron(DOAN2[0], DOAN2[1], u2) + 8 : false }
        s += v + soLich((n) => (phu(n) ? '#fffdf6' : M.muc))
        // Hai đầu đoạn: mốc bắt đầu và mốc kết thúc.
        for (const [n, t0] of [[5, 1.05], [12, 4.45]]) { const [X, Y] = oLich(n); s += G(X, Y, 0, nay((ta - t0) / 0.3), cham(0, 0, f(47 + 5 * nh), 'none', 'stroke="#fffdf6" stroke-width="10"') + cham(0, 0, f(55 + 5 * nh), 'none', 'stroke="#d9180c" stroke-width="8"')) }
        sau(mo(h, s))
        // Cây lăn sơn cán dài.
        const [rx, ry] = lanCua(ta)
        const nang = tron1((ta - 0.35) / 0.6), ha = tron1((ta - 4.5) / 0.55)
        const hand = [Mm.raSan(p, [-62, -40])[0], Mm.raSan(p, [-62, -44])[1]]
        const nghi = [hand[0] - 14, 520]
        const dau = tron2(tron2([hand[0] - 14, 620], [rx, ry + 34], nang), nghi, ha)
        const day = [hand[0] + 8, hand[1] + 66]
        let c = net(`M${f(day[0])} ${f(day[1])}L${f(dau[0])} ${f(dau[1] + 26)}`, '#fffdf6', 28) + net(`M${f(day[0])} ${f(day[1])}L${f(dau[0])} ${f(dau[1] + 26)}`, '#b9793f', 16)
        c += `<g transform="translate(${f(dau[0])} ${f(dau[1])})">${khoiW(-46, -26, 92, 46, 20, '#d9180c', 'stroke="#fffdf6" stroke-width="7"')}${net('M-26 -14H26', '#ff8d7d', 9)}</g>`
        ve(mo(h, c))
        chuyen(T[0], Mm, p, -1, 1, Mm.raSan(p, [-58, -10]), tron2(day, dau, 0.14))
        if (ta > 5.6) chuyen(T[1], Mm, p, 1, tron1((ta - 5.6) / 0.3), Mm.raSan(p, [56, -44]), Mm.raSan(p, [48, -96])); else thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 4.8) {
          const a = tron1((ta - 4.8) / 0.3)
          o += mo(a, chumSao([[520, 560, 30], [170, 530, 28], [990, 530, 24]], ta, 1, '#f2a81a'))
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 计: đổ tiền ra đếm, chia vào ba phong bì ăn, nhà, đi ================= */
  // 0.4–2.2 nghiêng hũ, chín đồng rơi thành hàng · 2.3–3.6 đếm 1…9 · 3.9–5.8 chia: 4 vào phong bì bát, 3 vào nhà, 2 vào máy bay · 6.0–hết ba phong bì nháy.
  const XUX = (i) => 152 + i * 90, XUY = 694
  const PB = [{ x: 188, n: 4 }, { x: 512, n: 3 }, { x: 836, n: 2 }]
  const HINH_PB = [
    mien('M-56 -6H56C54 30 30 46 0 46C-30 46 -54 30 -56 -6Z', '#3f7fd0', VT) + mien('M-50 -10C-40 -44 40 -44 50 -10Z', '#fffdf6', `stroke="${M.muc}" stroke-width="5"`) + net('M10 -30L62 -58M22 -24L70 -44', '#8a5a32', 8),
    mien('M-44 -8V46H44V-8Z', '#f2b632', VT) + mien('M-66 -4L0 -54L66 -4Z', '#d9453a', VT) + khoiW(-15, 8, 30, 38, 6, '#8a4a22'),
    mien('M-70 4Q-70-10-52-10L-14-10L14-48H34L22-10H48L62-30H74L68 2Q72 8 62 12L20 14L36 46H16L-16 14L-56 14Q-70 14-70 4Z', '#2fa85a', VT),
  ]
  const phanXu = (i) => (i < 4 ? [0, i] : i < 7 ? [1, i - 4] : [2, i - 7])
  CANH.计 = {
    lon: 1, dat: 940, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 512, y: 736, lon: 3.85, them: ['mieng 0 cuoi 2.3 o 3.7 cuoi 5.9 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      if (ta < 2.25) { p.gx = -0.8; p.gy = 0.7; p.rot += -5 * doan(ta, 0.35, 2.0) }
      else if (ta < 3.7) { const i = Math.floor(kep((ta - 2.35) / 1.2) * 8.99); p.gx = kep((XUX(i) - 512) / 300, -1, 1); p.gy = 0.8 }
      else if (ta < 5.9) { const i = Math.floor(kep((ta - 3.9) / 1.8) * 8.99); p.gx = (phanXu(i)[0] - 1) * 0.8; p.gy = 0.9 }
      else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban = lop(x), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, nen('#fbeed8') + khoiW(92, 90, 250, 190, 24, '#bfe4f7', VT) + net('M217 96V274M98 185H336', '#fffdf6', 12) + khoiW(690, 160, 240, 24, 8, '#b9793f', VT) + khoiW(720, 96, 62, 66, 8, '#d9453a', VT) + khoiW(798, 108, 50, 54, 8, '#3f7fd0', VT)))
        let b = khoiW(34, 644, 956, 312, 26, '#c9955f', VT) + net('M60 946V1040M964 946V1040', '#8a5a32', 40)
        for (const [j, P] of PB.entries()) {
          const nh = ta > 6.0 + j * 0.25 ? xung(ta, 6.0 + j * 0.25, 6.45 + j * 0.25) : 0
          b += G(P.x, 838, 0, 1 + 0.07 * nh, khoiW(-148, -96, 296, 188, 18, '#fffdf6', `stroke="#c9a25a" stroke-width="8"`) + khoiW(-134, -82, 268, 62, 28, '#eadfc8') + `<g transform="translate(0 38) scale(0.92)">${HINH_PB[j]}</g>`)
        }
        ban(mo(h, b))
        // Chín đồng: từ hũ rơi ra bàn, rồi vào phong bì.
        let c = ''
        const nghieng = tron1((ta - 0.3) / 0.35) * (1 - tron1((ta - 2.05) / 0.3))
        const HU = [tron(176, 180, nghieng), tron(560, 516, nghieng)]
        for (let i = 0; i < 9; i++) {
          const t0 = 0.6 + (8 - i) * 0.17, u = kep((ta - t0) / 0.28), lan = tron1((ta - t0 - 0.28) / 0.22); if (u <= 0) continue
          const [j, k] = phanXu(i), t1 = 3.9 + i * 0.2, v = tron1((ta - t1) / 0.36)
          const dich = [PB[j].x + 22 + (k - (PB[j].n - 1) / 2) * 56, 787]
          let [X, Y] = cung([HU[0] + 62, HU[1] + 26], [262, XUY], muot(u), 30), r = 34
          if (u >= 1) X = tron(262, XUX(i), lan)
          if (v > 0) { [X, Y] = cung([XUX(i), XUY], dich, v, 80); r = tron(34, 27, v) }
          const dem = ta > 2.35 + i * 0.14 && ta < 3.75 ? 1 + 0.3 * xung(ta, 2.35 + i * 0.14, 2.6 + i * 0.14) : 1
          c += xuTien(X, Y, dem, r)
        }
        const soDem = ta < 2.35 ? 0 : Math.min(9, Math.floor((ta - 2.35) / 0.14) + 1)
        c += G(820, 460, 0, nay((ta - 2.3) / 0.25) * (1 - tron1((ta - 3.9) / 0.3)) * (1 + 0.12 * xung(ta, 3.47, 3.8)), khungChu(0, 0, soDem, 130, '#ffe873'))
        // Hũ tiền.
        const hu = mien('M-52 -46H52L48 -30C74 -18 78 40 46 58Q0 68-46 58C-78 40-74-18-48-30Z', '#8fc8e0', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + khoiW(-58, -68, 116, 24, 10, '#d9a441', VT) + xuTien(-10, 22, 1, 20) + xuTien(22, 32, 1, 20)
        c += `<g transform="translate(${f(HU[0])} ${f(HU[1])}) rotate(${f(104 * nghieng)})">${hu}</g>`
        ve(mo(h, c))
        const tayHu = [HU[0] + 44 - 30 * nghieng, HU[1] + 44 + 10 * nghieng]
        const chi = doan(ta, 2.3, 3.55), ic = kep((ta - 2.35) / 1.2) * 8
        const giu = 1 - tron1((ta - 2.35) / 0.3)
        if (giu > 0.02) chuyen(T[0], Mm, p, -1, giu, [300, 660], tayHu); else if (!(chi > 0.02 && ic <= 4)) thaTua(T[0], Mm, p, -1)
        if (chi > 0.02 && ic <= 4) chuyen(T[0], Mm, p, -1, chi, [XUX(ic) - 46, 636], [XUX(ic), XUY - 40])
        if (chi > 0.02 && ic > 4) chuyen(T[1], Mm, p, 1, chi, [XUX(ic) + 46, 636], [XUX(ic), XUY - 40])
        else if (ta > 5.9) chuyen(T[1], Mm, p, 1, tron1((ta - 5.9) / 0.3), Mm.raSan(p, [62, -40]), Mm.raSan(p, [54, -92]))
        else thaTua(T[1], Mm, p, 1)
        let o = ta > 6.0 ? chumSao([[120, 610, 30], [900, 600, 34], [360, 330, 28], [690, 330, 30]], ta, tron1((ta - 6.0) / 0.3), '#f2a81a') : ''
        for (const [j, P] of PB.entries()) { const t0 = 3.9 + [0, 4, 7][j] * 0.2 + 0.36; const dem = Math.max(0, Math.min(P.n, Math.floor((ta - t0) / 0.2) + 1)); o += G(P.x - 132, 744, 0, nay((ta - t0) / 0.25), khungChu(0, 0, dem, 50, '#ffe873', '#c93a2e')) }
        o_(mo(h, o))
      }
    },
  }
}
