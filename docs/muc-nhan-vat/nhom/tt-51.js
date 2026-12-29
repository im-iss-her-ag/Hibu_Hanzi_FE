/* CHỮ TRỪU TƯỢNG · 51. Trợ từ, từ nối, từ bổ nghĩa   (giao-viec-23.md)
   Mẻ 1: 的 之 从 至 是 非 此 彼 已 未. Đi theo cặp, mỗi cặp một hàm dựng cảnh chung. Hàm nhỏ ở đầu chép từ tt-49b.js. */
{
  const { goc } = DO_CANH, { E, hop, xung, rung } = DO_CANH.tien
  const M = MAU_SAC
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const nhayDo = (a, b) => { const s = nhapDo(a, b); return (t) => kep((s(t) - 0.35) * 4) }
  const tron1 = (a) => muot(kep(a))
  const tron2 = (A, B, u) => [tron(A[0], B[0], u), tron(A[1], B[1], u)]
  const ngoiSao = (x, y, r, m = '#f2a81a') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, m))
  const chumSao = (ds, t, u, mau) => ds.map(([x, y, r], i) => ngoiSao(x, y, r * u * (0.75 + 0.35 * S(t * 8 + i * 2.3)), mau)).join('')
  const chanChay = (p, w, k) => { if (k < 0.01) return; p.chan = (i, c) => { const u = (((w + i * 0.4) % 1) + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] * tron(1, 0.72, k) + (x * 17 - 4) * k, c[1] - (tren ? S(v * PI) * 17 : 0) * k] } }
  const chop = (t, l = 0) => ((t + l) % 2.7 < 0.13 ? 'nham' : 'tron')
  /** Đôi mắt của đồ vật: tâm (x, y), cách nhau 2·dx, bán kính r. */
  const mat2 = (x, y, dx, r, { gx = 0, gy = 0, kieu = 'tron' } = {}) => [-1, 1].map((s) => {
    const X = x + s * dx
    if (kieu === 'vui') return vach(`M${f(X - r)} ${f(y + r * 0.35)}Q${f(X)} ${f(y - r * 1.1)} ${f(X + r)} ${f(y + r * 0.35)}`, M.muc, r * 0.45)
    if (kieu === 'nham') return vach(`M${f(X - r)} ${f(y)}Q${f(X)} ${f(y + r * 0.7)} ${f(X + r)} ${f(y)}`, M.muc, r * 0.4)
    return cham(f(X), f(y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.34), f(y + gy * r * 0.34), f(r * 0.55), M.muc) + cham(f(X + gx * r * 0.34 - r * 0.2), f(y + gy * r * 0.34 - r * 0.22), f(r * 0.18), M.trang)
  }).join('')
  const matrix = (m) => `matrix(${m.map((n) => n.toFixed(3)).join(' ')})`
  const theo = (m, p, s) => `<g transform="${matrix(m.maTran(p))}">${s}</g>`
  /* ---------- Tua vẽ tự do ---------- */
  let MO = 1
  const DAY = [4.9, 3.9, 0.8]
  const tay2 = (x, cha = x.truoc) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(...DAY)
    return (m, p, A, B, c, z = 1) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return
      g.style.opacity = r2(MO)
      const t = (q) => [tron(A[0], q[0], z), tron(A[1], q[1], z)], C_ = t(c), B_ = t(B)
      d.setAttribute('d', khucTua(A, B_, C_, w)); v.setAttribute('d', khucTua(A, B_, C_, w, 0.2, 1)); g.setAttribute('transform', matrix(m.maTran(p)))
    }
  }
  const anTay = (p) => { for (const t of ['T', 'P']) p.tay[t] = { c: [t === 'P' ? 16 : -16, -38], k: 0.1, dai: 1, nghi: false } }
  /** Gốc tua ở thân, ngang áo: b = -1 bên trái, 1 bên phải. */
  const vaiT = (b) => [22 * b, -26]
  /** Tua tới điểm C trên sân, khuỷu B trên sân. */
  const den = (T, m, p, b, B, C_, z = 1) => T(m, p, vaiT(b), m.vaoRieng(p, B), m.vaoRieng(p, C_), z)
  const thaTua = (T, m, p, b) => T(m, p, vaiT(b), [50 * b, -30], [42 * b, -6])
  /** Từ tư thế buông chuyển dần sang tới (B, C) trên sân. */
  const chuyen = (T, m, p, b, u, B, C_) => den(T, m, p, b, tron2(m.raSan(p, [50 * b, -30]), B, u), tron2(m.raSan(p, [42 * b, -6]), C_, u))
  /** Khúc chót tua vắt ngang cán đang cầm, tâm (X, Y), nghiêng g độ. */
  const cuon = (X, Y, g, m, k = 1) => { const r = 11 * m.s * k, d = `M${f(-r)} ${f(r * 0.5)}Q0 ${f(-r * 0.6)} ${f(r)} ${f(-r * 0.05)}`; return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)})">${net(d, GIAY, 6.4 * m.s * k + 9)}${net(d, 'var(--muc)', 6.4 * m.s * k)}</g>` }
  const toiCho = (p, m, X, Y) => { p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s }
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const khoiW = (x, y, w, h, r, m, a) => hop(x, y, x + w, y + h, r, m, a)
  const hopTron = (x0, y0, x1, y1, r) => goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]])
  const VT = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const V = 'stroke="#fffdf6" stroke-width="2.4" stroke-linejoin="round"'
  const muiTen = (d, mau = M.son, w = 26) => `<path d="${d}" fill="none" stroke="#fffdf6" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  /** Mũi tên cong mọc dần từ A qua B tới C, u từ 0 tới 1. */
  const muiCong = (A, B, C_, u, w = 28) => {
    if (u <= 0.02) return ''
    const b = tron2(A, B, u), c = tron2(b, tron2(B, C_, u), u), a = Math.atan2(c[1] - b[1], c[0] - b[0]), h = (g) => `${f(c[0] - 52 * C(a + g))} ${f(c[1] - 52 * S(a + g))}`
    return muiTen(`M${f(A[0])} ${f(A[1])}Q${f(b[0])} ${f(b[1])} ${f(c[0])} ${f(c[1])}M${h(0.7)}L${f(c[0])} ${f(c[1])}L${h(-0.7)}`, '#e2231a', w)
  }
  const bongNghi = (x, y, w, h, k, ruot, [dx, dy]) => (k <= 0.01 ? '' : cham(f(x + dx * 0.95), f(y + dy * 0.95), f(14 * k), '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + cham(f(x + dx * 0.72), f(y + dy * 0.72), f(23 * k), '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + G(x, y, 0, k, mien(hopTron(-w / 2, -h / 2, w / 2, h / 2, Math.min(w, h) * 0.42), '#fffdf6', `stroke="${M.muc}" stroke-width="9"`) + ruot))
  const AO = 'M-25-31Q0-25 25-31L29-10Q0-3-29-10Z'
  const vat51 = (ten, w, h, D, mau) => vat(ten, w, h, D, { x: 0, y: -h / 2, to: 0 }, () => [], { mau: { mau } })

  /* ================= 的 之: sợi dây sáng kéo đồ về chủ ================= */
  /** Sợi dây sáng từ chủ A tới đồ C; vong: độ võng; do_ > 0.5 thì đỏ. Hạt sáng chạy từ đồ về chủ. */
  const daySang = (A, C_, vong, do_, t) => {
    const B = [(A[0] + C_[0]) / 2, (A[1] + C_[1]) / 2 + vong * 2], d = `M${f(A[0])} ${f(A[1])}Q${f(B[0])} ${f(B[1])} ${f(C_[0])} ${f(C_[1])}`, do2 = do_ > 0.5
    let s = `<path d="${d}" fill="none" stroke="${do2 ? '#ff6a55' : '#ffe14d'}" stroke-width="${do2 ? 46 : 38}" stroke-linecap="round" opacity="0.5"/>` + net(d, do2 ? '#e2231a' : '#f2a81a', 18) + net(d, do2 ? '#ffd8d0' : '#fff7cc', 6)
    for (let i = 0; i < 3; i++) { const u = 1 - ((t * 0.7 + i / 3) % 1), v = 1 - u; s += ngoiSao(v * v * A[0] + 2 * u * v * B[0] + u * u * C_[0], v * v * A[1] + 2 * u * v * B[1] + u * u * C_[1], 24 * S(PI * u), do2 ? '#fffdf6' : '#f28c1a') }
    return s
  }

  /* 的: ngoài phố, cái mũ. 0.9–2.4 bạn cầm mũ đi, dây căng · 2.4–2.8 khựng · 2.8–3.6 mũ bay về đầu mực · 3.6–8 đội mũ, dây đỏ nháy. */
  NHAN_VAT.mu51 = vat51('Mũ lưỡi trai', 230, 140, 'M-100 -8C-108 -30 -90 -34 -80 -34C-82 -100 -48 -136 0 -136C48 -136 82 -100 80 -34C92 -34 110 -30 102 -8C60 6 -60 6 -100 -8Z', '#2f78b5')
  const DAT_D = 912, BAN_X = [620, 890]
  const viTriBan = (ta) => tron(BAN_X[0], BAN_X[1], tron1((ta - 0.9) / 1.5)) - 22 * xung(ta, 2.4, 2.8)
  const MU_DAU = DAT_D - 86 * 3
  CANH.的 = {
    lon: 1, dat: DAT_D, D: 8,
    vai: { ban: { ai: 'muctinh', x: BAN_X[0], y: DAT_D, lon: 2.5, them: ['mieng 0 cuoi 2.4 o 4.4 ngang 5.2 cuoito'] }, muc: { ai: 'muctinh', x: 180, y: DAT_D, lon: 3, them: ['mieng 0 cuoi 1.1 o 2.8 ha 3.6 cuoito'] }, mu: { ai: 'mu51', x: 430, y: 800 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.ban, h = the.mu; anTay(p); anTay(q); h.dat = 0
      const fx = viTriBan(ta), bay = tron1((ta - 2.8) / 0.75)
      toiCho(q, vai.ban.m, fx, DAT_D)
      if (ta > 0.9 && ta < 2.4) { chanChay(q, ta * 2.4, 1); q.dy -= 5 * Math.abs(S(ta * 11)); q.gx = 0.9; q.rot += 6 }
      else if (ta >= 2.4 && ta < 2.8) { q.rot += 12 * xung(ta, 2.4, 2.8); q.gx = -0.8 }
      else if (ta >= 2.8) { q.gx = -0.9; q.gy = -0.3; q.q += 0.08 * rung(ta, 2.85, 20, 7) }
      if (ta > 5.2) q.mat = 'vui'
      const X = tron(fx - 200, 180, bay), Y = tron(790, MU_DAU, bay) - 190 * S(PI * bay)
      h.rot += tron(-8, 0, bay) - 26 * S(PI * bay)
      if (ta < 2.8) { p.gx = 0.9; p.gy = 0.1 } else if (ta < 3.6) { p.gx = 0.4; p.gy = -1 } else if (ta > 4.2) p.mat = 'vui'
      p.q += 0.14 * rung(ta, 3.55, 18, 6)
      p.dy -= 26 * xung(ta, 5.0, 5.35) + 26 * xung(ta, 5.4, 5.75)
      toiCho(h, vai.mu.m, X, Y + bay * (3 * p.dy + 258 * p.q))
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), day_ = lop(x), ao_ = lop(x), mat_ = el(x.truoc, 'g'), T = [tay2(x), tay2(x)], B = [tay2(x), tay2(x)], chot_ = lop(x), o_ = lop(x)
      const Mh = x.vai.mu.m
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ban, mu = the.mu
        let s = nen('#d6ecf6')
        ;[[30, 250, 210, '#f4c9a8'], [262, 360, 170, '#cfe0b8'], [456, 200, 220, '#e9d3ea'], [700, 320, 170, '#fbe0a8'], [892, 230, 150, '#c6d8ec']].forEach(([X, Y, W, m]) => {
          s += khoiW(X, Y, W, 650, 14, m)
          for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) s += khoiW(X + 30 + c * (W - 112), Y + 34 + r * 90, 52, 50, 8, '#fffdf6')
        })
        s += khoiW(-20, 846, 1044, 110, 0, '#c9c3ba') + net('M-20 846H1044', '#8d867b', 10) + net('M180 850l-30 100M460 850l-20 100M740 850v100M990 850l20 100', '#aea79c', 7) + khoiW(-20, 952, 1044, 100, 0, '#6d7178') + net('M40 1000h130M300 1000h130M560 1000h130M820 1000h130', '#fffdf6', 16)
        sau(mo(h, s))
        const bay = tron1((ta - 2.8) / 0.75), [mx, my] = Mh.raSan(mu, [0, 0])
        // Dây: từ tua mực tới mũ.
        const chotP = [tron(318, 372, tron1((ta - 3.6) / 0.4)), tron(772, 736, tron1((ta - 3.6) / 0.4)) + 5 * S(ta * 3)]
        const dauMu = Mh.raSan(mu, [tron(-90, 88, tron1((bay - 0.6) / 0.4)), -16])
        const vong = ta < 2.8 ? tron(92, 0, tron1((ta - 1.0) / 1.4)) : 42 * tron1((ta - 3.4) / 0.5)
        day_(mo(h, daySang(chotP, dauMu, vong, nhayDo(2.3, 7.4)(ta), ta)))
        ao_(mo(h, theo(Mb, q, mien(AO, '#e8873a', V) + net('M-27-19Q0-13 27-19', '#fffdf6', 3))))
        // Mắt của mũ.
        Mh.matG.style.display = 'none'
        sua1(mat_, mo(h, theo(Mh, mu, net('M-72-32Q0-20 72-32', '#1f5a8a', 9) + cham(0, -136, 11, '#f2b632', 'stroke="#fffdf6" stroke-width="5"') + mat2(0, -74, 30, 17, { gx: ta < 2.8 ? -1 : 0, gy: 0.2, kieu: ta > 3.55 ? 'vui' : chop(ta, 0.4) }))))
        den(T[1], Mm, p, 1, [tron(300, 372, tron1((ta - 3.6) / 0.4)), tron(826, 830, tron1((ta - 3.6) / 0.4))], chotP)
        thaTua(T[0], Mm, p, -1)
        const [bx, by] = Mb.raSan(q, [-52, -46]), cam = 1 - tron1((ta - 2.8) / 0.3)
        chuyen(B[0], Mb, q, -1, cam, [viTriBan(ta) - 96, 878], cam > 0.99 ? [mx + 82, my - 12] : [bx, by])
        if (ta > 4.2) { const u = tron1((ta - 4.2) / 0.3) * (1 - tron1((ta - 5.2) / 0.3)); chuyen(B[1], Mb, q, 1, u, Mb.raSan(q, [60, -56]), Mb.raSan(q, [28, -90 + 4 * S(ta * 18)])) } else thaTua(B[1], Mb, q, 1)
        chot_(mo(h, cuon(chotP[0], chotP[1], -40, Mm)))
        let o = ''
        if (ta > 3.55) o += chumSao([[40, 520, 26], [330, 505, 34], [350, 640, 22]], ta, tron1((ta - 3.55) / 0.2))
        o_(mo(h, o))
      }
    },
  }

  /* 之: thời xưa, núi mây, thanh kiếm. 0.7–1.5 kiếm tuột, cắm xuống bậc đá dưới · 1.5–2.7 ông nhìn theo · 2.7–3.9 dây đỏ, kiếm bay về · 3.9–8 cầm kiếm, dây vẫn nối. */
  const DAI_K = 420
  NHAN_VAT.kiem51 = vat51('Thanh kiếm', 160, DAI_K, 'M-18 -6Q0 8 18 -6L14 -92L72 -96Q92 -124 72 -152L32 -156L30 -352L0 -420L-30 -352L-32 -156L-72 -152Q-92 -124 -72 -96L-14 -92Z', '#b9c6d2')
  const DAT_O = 716, KIEM_CAM = [480, 418, 0], KIEM_CAM2 = [462, 444, 8], KIEM_ROI = [812, 724, 180]
  /** Đặt kiếm theo tâm (cx, cy) và góc g độ. */
  const datKiem = (q, m, cx, cy, g) => { const a = (g * PI) / 180; toiCho(q, m, cx - (DAI_K / 2) * S(a), cy + (DAI_K / 2) * C(a)); q.rot += g }
  const kiemO = (ta) => {
    if (ta < 0.75) return [KIEM_CAM[0], KIEM_CAM[1], 6 * rung(ta, 0.5, 30, 2)]
    if (ta < 3.05) { const u = kep((ta - 0.75) / 0.7); return [tron(KIEM_CAM[0], KIEM_ROI[0], u), tron(KIEM_CAM[1], KIEM_ROI[1], u * u) - 90 * S(PI * u), tron(0, KIEM_ROI[2], muot(u)) + 9 * rung(ta, 1.45, 34, 5) + (ta > 2.75 ? 6 * S(ta * 50) : 0)] }
    const u = tron1((ta - 3.05) / 0.8); return [tron(KIEM_ROI[0], KIEM_CAM2[0], u), tron(KIEM_ROI[1], KIEM_CAM2[1], u) - 200 * S(PI * u), tron(180, 360 + KIEM_CAM2[2], u)]
  }
  CANH.之 = {
    lon: 1, dat: DAT_O, D: 8,
    vai: { kiem: { ai: 'kiem51', x: KIEM_CAM[0], y: KIEM_CAM[1] + DAI_K / 2 }, ong: { ai: 'muctinh', x: 262, y: DAT_O, lon: 3.3, them: ['mieng 0 cuoi 0.8 o 2.3 ngang 3.9 cuoi'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.ong, k = the.kiem; anTay(p); k.dat = 0
      const [cx, cy, g] = kiemO(ta)
      datKiem(k, vai.kiem.m, cx, cy + (ta > 4.4 ? 5 * S(ta * 2.6) : 0), g)
      if (ta < 0.75) p.gx = 0.5
      else if (ta < 2.3) { p.gx = 1; p.gy = 0.8; p.rot += 9 * tron1((ta - 0.9) / 0.4); p.dy -= 12 * xung(ta, 0.8, 1.15) }
      else if (ta < 3.9) { p.gx = 0.9; p.gy = ta < 3.3 ? 0.7 : -0.3; p.rot += 9 * (1 - tron1((ta - 2.3) / 0.4)); p.q += 0.08 * xung(ta, 2.7, 3.05) }
      else { p.mat = 'vui'; p.q += 0.12 * rung(ta, 3.85, 18, 6) }
    },
    dung(x) {
      const Mm = x.vai.ong.m, Mk = x.vai.kiem.m, sau = lop(x, x.sau), ao_ = lop(x), day_ = lop(x), mat_ = el(x.truoc, 'g'), da_ = lop(x), T = [tay2(x), tay2(x)], cam_ = lop(x), o_ = lop(x)
      const may = (X, Y, k) => G(X, Y, 0, k, mien('M-120 30Q-160 24-146-8Q-134-34-98-26Q-84-70-34-60Q4-92 46-52Q88-66 96-26Q140-22 130 10Q124 34 90 30Z', '#fffdf6'))
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.ong, k = the.kiem
        let s = nen('#d9ede6') + cham(880, 150, 72, '#f6c45a', VT)
        s += mien('M-20 760L150 380Q170 350 190 380L330 640L500 300Q524 262 548 300L740 700L850 500Q870 470 890 500L1044 780V1044H-20Z', '#9cc4bd') + mien('M500 300Q524 262 548 300L586 378L552 356L528 386L500 354L462 378Z', '#fffdf6')
        s += mien('M-20 860Q180 660 380 800T760 800Q920 720 1044 800V1044H-20Z', '#6fa79c')
        s += may(150 + 18 * S(ta * 0.5), 300, 0.8) + may(760 - 20 * S(ta * 0.4), 370, 0.95) + may(620 + 14 * S(ta * 0.6), 120, 0.6)
        s += mien(`M-20 ${DAT_O - 6}Q200 ${DAT_O - 22} 470 ${DAT_O - 4}Q540 ${DAT_O + 4} 530 ${DAT_O + 60}L566 1044H-20Z`, '#8f8a80', VT) + net(`M-20 ${DAT_O + 2}Q200 ${DAT_O - 14} 480 ${DAT_O + 4}`, '#a9c98a', 26) + net('M140 800l40 60l-20 70M400 790l-24 90', '#6f6a62', 9)
        sau(mo(h, s))
        const ong = theo(Mm, p,
          mien('M-27-30Q0-22 27-30L33-9Q0-1-33-9Z', '#35607c', V) + net('M-19-27L0-7L19-27', '#c9a25a', 3.4) + net('M-30-12Q0-5 30-12', '#c9a25a', 3.6)
          + mien('M-10-30Q0-26 10-30Q11-14 0 5Q-11-14-10-30Z', '#fffdf6', 'stroke="#c9ced6" stroke-width="1"') + net('M-5-33Q-17-32-22-17M5-33Q17-32 22-17', '#fffdf6', 3.6)
          + net('M-25-68Q-18-76-7-73M25-68Q18-76 7-73M-25-68L-28-60M25-68L28-60', '#fffdf6', 3.2)
          + mien('M-16-108Q0-114 16-108L13-118Q0-122-13-118Z', '#c9a25a', V) + cham(0, -128, 10, '#4a3a33', V) + net('M-18-131L18-125', '#f2c94c', 3.6))
        ao_(mo(h, ong))
        // Dây từ đai lưng tới chuôi kiếm.
        const eo = Mm.raSan(p, [24, -12]), chuoi = Mk.raSan(k, [0, -6])
        const vong = ta < 0.75 ? 60 : ta < 2.3 ? tron(60, 40, tron1((ta - 0.75) / 0.7)) : ta < 3.05 ? tron(40, 0, tron1((ta - 2.3) / 0.45)) : tron(0, 66, tron1((ta - 3.6) / 0.5))
        day_(mo(h, daySang(eo, chuoi, vong, nhayDo(2.55, 7.6)(ta), ta)))
        Mk.matG.style.display = 'none'
        sua1(mat_, mo(h, theo(Mk, k, net('M0-172V-340', '#8aa0b4', 8) + khoiW(-15, -90, 30, 78, 8, '#7a3b2e') + net('M-13-74L13-60M-13-52L13-38M-13-30L13-16', '#f2c94c', 5)
          + mien('M-72-150L72-150Q92-124 72-98L-72-98Q-92-124-72-150Z', '#e2b23e', VT) + mat2(0, -124, 32, 17, { gx: ta < 2.3 ? -0.6 : 0, gy: ta < 2.3 ? -0.4 : 0.2, kieu: ta > 3.85 ? 'vui' : ta > 1.45 && ta < 2.3 ? 'nham' : 'tron' }))))
        // Bậc đá trước mặt: ông đứng bậc cao, kiếm cắm xuống bậc thấp.
        // Bậc đá thấp vẽ đè lên mũi kiếm đã cắm.
        let da = ''
        da += mien('M548 912Q700 890 880 902T1044 896V1044H566Z', '#8f8a80', VT) + net('M560 916Q700 896 880 908T1044 902', '#a9c98a', 22)
        da_(mo(h, da))
        const cam = tron1((ta - 3.6) / 0.3), buong_ = ta >= 0.75 && ta < 2.3
        const chotC = Mk.raSan(k, [0, -46])
        if (ta < 0.75) den(T[1], Mm, p, 1, [420, 700], chotC)
        else if (cam > 0.01) { den(T[1], Mm, p, 1, tron2([430, 560], [420, 690], cam), tron2([454, 500], chotC, cam)) }
        else if (buong_) { const u = tron1((ta - 0.75) / 0.2); den(T[1], Mm, p, 1, tron2([420, 700], [430, 660], u), tron2([KIEM_CAM[0], 590], [500, 590 + 6 * S(ta * 20)], u)) }
        else den(T[1], Mm, p, 1, [430, tron(660, 560, tron1((ta - 2.3) / 0.35))], [tron(500, 454, tron1((ta - 2.3) / 0.35)), tron(590, 500, tron1((ta - 2.3) / 0.35))])
        thaTua(T[0], Mm, p, -1)
        cam_(mo(h, ta < 0.75 || cam > 0.6 ? cuon(chotC[0], chotC[1], -8, Mm) : ''))
        let o = ''
        if (ta > 1.45 && ta < 1.95) o += net('M730 880l-46-24M896 880l46-24M740 920h-56M886 920h56', '#f2a81a', 13)
        if (ta > 3.85) { const [gx, gy] = Mk.raSan(k, [-4, -350]); o += chumSao([[gx + 36, gy, 40], [gx - 40, gy + 90, 24]], ta, tron1((ta - 3.85) / 0.3)) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 从 至: cùng con đường, cùng nhà đỏ và cờ; chỉ một đầu nhấp nháy đỏ ================= */
  const DUONG = [[238, 588], [200, 928], [820, 936], [838, 592]]
  const trenDuong = (u) => { const v = 1 - u, k = [v * v * v, 3 * u * v * v, 3 * u * u * v, u * u * u]; return [0, 1].map((i) => DUONG.reduce((a, P, j) => a + P[i] * k[j], 0)) }
  const D_DUONG = `M${DUONG[0]}C${DUONG[1]} ${DUONG[2]} ${DUONG[3]}`
  const NHA_X = 238, NHA_Y = 590, CO_X = 886
  const uDuong = (ta, laTu) => (laTu ? tron(0.14, 0.66, tron1((ta - 1.0) / 4.4)) : tron(0.4, 0.83, tron1((ta - 0.8) / 2.9)))
  const duongNha = (laTu) => ({
    lon: 1, dat: 940, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: trenDuong(laTu ? 0.14 : 0.4)[0], y: trenDuong(laTu ? 0.14 : 0.4)[1], lon: 2.9, them: [laTu ? 'mieng 0 cuoi 1.0 cuoito 5.6 cuoi 6.6 cuoito' : 'mieng 0 cuoi 3.8 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p); p.dat = 0
      const [X, Y] = trenDuong(uDuong(ta, laTu)), di = laTu ? ta > 1.0 && ta < 5.3 : ta > 0.8 && ta < 3.6
      toiCho(p, vai.muc.m, X, Y)
      if (di) { chanChay(p, ta * 2.3, 1); p.dy -= 6 * Math.abs(S(ta * 10.5)); p.gx = 0.9; p.rot += 5 }
      if (laTu) {
        if (ta <= 1.0) { p.gx = -0.8; p.gy = -0.7 } else if (ta > 5.5 && ta < 6.6) { p.gx = -1; p.gy = -0.5 } else if (ta >= 6.6) p.mat = 'vui'
      } else {
        if (ta <= 0.8) p.gx = 0.9
        else if (ta > 3.6 && ta < 4.3) { p.gx = 0.9; p.gy = -0.9 } else if (ta >= 4.3) p.mat = 'vui'
        p.q += 0.14 * rung(ta, 3.65, 18, 6); p.dy -= 26 * (xung(ta, 4.4, 4.75) + xung(ta, 4.85, 5.2))
      }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), quang = lop(x, x.sau), nha = DO_CANH.datNha(x.sau, 'mau', { x: NHA_X, y: NHA_Y, lon: 1.66 }), co_ = lop(x, x.sau), ten_ = lop(x, x.sau), bong_ = lop(x, x.sau), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#cfeaf6')
        s += mien('M-20 560Q180 470 420 556T820 548Q930 500 1044 540V1044H-20Z', '#a9cf7e') + mien('M-20 640Q250 590 520 630T1044 620V1044H-20Z', '#8fbf66')
        s += net(D_DUONG, '#fffdf6', 104) + net(D_DUONG, '#e9c98a', 88) + `<path d="${D_DUONG}" fill="none" stroke="#8a5a30" stroke-width="18" stroke-dasharray="34 34" stroke-linecap="butt"/>`
        sau(mo(h, s))
        const [bx, by] = trenDuong(uDuong(ta, laTu))
        bong_(mo(h, `<ellipse cx="${f(bx)}" cy="${f(by + 4)}" rx="104" ry="14" fill="#000" opacity="0.18"/>`))
        const sangNha = laTu ? nhayDo(0.5, 7.6)(ta) : 0, sangCo = laTu ? 0 : ta > 7.0 ? 1 : nhayDo(3.55, 7.6)(ta)
        let q = ''
        if (sangNha > 0.01) {
          const vien = `M-98 4V-118H-124L-3-258L124-118H98V4Z`
          q += `<g transform="translate(${NHA_X} ${NHA_Y}) scale(1.66)" opacity="${r2(sangNha)}"><path d="${vien}" fill="#ff3b28" stroke="#ff3b28" stroke-width="20" stroke-linejoin="round"/></g>`
          q += mo(sangNha, net('M238 112V60M110 186L70 146M366 186L406 146M62 320H20M416 320h42M52 450H16M424 450h40', '#e2231a', 17))
        }
        quang(mo(h, q))
        nha(h, laTu ? 1 - tron1((ta - 2.2) / 0.5) : 0, undefined)
        const m = sangCo > 0.5 ? '#e2231a' : '#2f78b5', phat = 9 * S(ta * 6)
        let c = `<ellipse cx="${CO_X}" cy="594" rx="66" ry="15" fill="#6d9a4c"/>` + net(`M${CO_X} 594V180`, '#fffdf6', 30) + net(`M${CO_X} 594V180`, '#7a4a2a', 18) + cham(CO_X, 174, 19, '#f2b632', 'stroke="#fffdf6" stroke-width="6"')
        if (sangCo > 0.01) c = mo(sangCo, cham(CO_X - 96, 268, 150, '#ff6a55', 'opacity="0.55"') + net(`M${CO_X - 96} 88V48M${CO_X - 214} 140l-30-30M${CO_X - 254} 268h-44M${CO_X - 214} 396l-30 30M${CO_X + 48} 130l28-28M${CO_X + 62} 268h46`, '#e2231a', 17)) + c
        c += mien(`M${CO_X - 8} 196C${CO_X - 60} ${180 + phat} ${CO_X - 130} ${222 - phat} ${CO_X - 200} ${202 + phat}L${CO_X - 170} 268L${CO_X - 200} ${334 + phat}C${CO_X - 130} ${354 - phat} ${CO_X - 60} ${312 + phat} ${CO_X - 8} 330Z`, m, VT)
        c += mat2(CO_X - 92, 254, 30, 17, { gx: -0.7, gy: 0.6, kieu: !laTu && ta > 3.7 ? 'vui' : chop(ta, 1.1) })
        co_(mo(h, c))
        // Một mũi tên đỏ: 从 đi ra từ nhà, 至 chạm vào cờ.
        const u = tron1((ta - (laTu ? 1.1 : 3.6)) / 0.6)
        ten_(mo(h, laTu ? muiCong([436, 330], [530, 270], [652, 322], u) : muiCong([452, 352], [552, 270], [662, 280], u)))
        const [mx, my] = Mm.raSan(p, [0, 0])
        if (laTu) {
          const chi = tron1((ta - 5.5) / 0.35)
          if (chi > 0.01) chuyen(T[0], Mm, p, -1, chi, [mx - 122, my - 62], [mx - 188, my - 150]); else thaTua(T[0], Mm, p, -1)
          thaTua(T[1], Mm, p, 1)
        } else {
          thaTua(T[0], Mm, p, -1)
          const om = tron1((ta - 3.9) / 0.35)
          if (om > 0.01) chuyen(T[1], Mm, p, 1, om, [mx + 130, my - 90], [CO_X - 4, my - 230 - 8 * S(ta * 5)]); else thaTua(T[1], Mm, p, 1)
        }
        let o = ''
        if (!laTu && ta > 4.15) o += cuon(CO_X - 2, my - 230 - 8 * S(ta * 5), -14, Mm)
        if (!laTu && ta > 3.7) o += chumSao([[640, 450, 30], [960, 420, 26], [CO_X - 250, 180, 30]], ta, tron1((ta - 3.7) / 0.3))
        o_(mo(h, o))
      }
    },
  })
  CANH.从 = duongNha(true)
  CANH.至 = duongNha(false)

  /* ================= 是 非: cùng cái bóng trên tường ================= */
  const BX = 580, BY = 926, BL = 4.2
  /** Bóng in trên tường: thân, 5 chân, 2 tua buông của mực, đúng dáng mực đứng. */
  const bongMuc = (D) => [D,
    ...[0, 1, 2, 3, 4].map((i) => { const k = i - 2, X = k * 8.4; return khucTua([X, -30], [X * 1.06, -14], [X * 1.3, -4.4 - Math.abs(k) * 0.8], rongTay(5.3, 3.9, 0)) }),
    ...[-1, 1].map((b) => khucTua(vaiT(b), [50 * b, -30], [42 * b, -6], rongTay(...DAY)))]
  const veTuong = (D, mauVien, rong, dut) => {
    let s = nen('#f4e3bd') + khoiW(-20, 60, 1044, 26, 0, '#e6cf9f')
    s += khoiW(-20, 922, 1044, 130, 0, '#b98456') + net('M-20 922H1044', '#7f5230', 12) + net('M-20 986H1044M200 928v54M620 928v54M900 990v60M330 990v60', '#9c6a42', 7)
    const P = bongMuc(D).map((d) => `<path d="${d}"/>`).join('')
    s += `<g transform="translate(${BX} ${BY}) scale(${BL})"><g fill="none" stroke="${mauVien}" stroke-width="${rong / BL * 2}" stroke-linejoin="round"${dut ? ` stroke-dasharray="${r2(18 / BL)} ${r2(12 / BL)}"` : ''}>${P}</g><g fill="#a8957a">${P}</g></g>`
    return s
  }
  const huyHieu = (x, y, k, mau, ruot) => G(x, y, 0, k, cham(0, 0, 148, mau, 'stroke="#fffdf6" stroke-width="14"') + ruot)
  /* 是: 0–1.2 mực nhìn bóng · 1.2–2.6 bước vào · 2.9 khớp "tách", viền xanh, dấu = · giữ tới 8. */
  CANH.是 = {
    lon: 1, dat: BY, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 200, y: BY, lon: BL, them: ['mieng 0 ngang 1.0 cuoi 2.3 o 3.0 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p)
      const u = tron1((ta - 1.2) / 1.35), chot_ = tron1((ta - 2.85) / 0.15)
      toiCho(p, vai.muc.m, tron(200, BX - 34, u) + 34 * chot_, BY)
      if (ta < 1.2) { p.gx = 0.9; p.gy = -0.3 }
      else if (ta < 2.55) { chanChay(p, ta * 2.2, 1); p.dy -= 8 * Math.abs(S(ta * 10)); p.gx = 0.9 }
      else if (ta < 2.85) p.gx = 0.9
      else if (ta > 3.6) p.mat = 'vui'
      p.q += 0.11 * rung(ta, 3.0, 20, 7)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, khop = ta > 2.95
        sau(mo(h, veTuong(Mm.D, khop ? '#2fa85a' : '#8a765a', khop ? 34 + 8 * S(ta * 5) * (ta < 4.6) : 9, !khop)))
        thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 3.0) o += huyHieu(BX, 196, nay((ta - 3.0) / 0.35) * (1 + 0.06 * S(ta * 7) * (ta < 4.8)), '#2fa85a', net('M-78-36H78M-78 40H78', '#fffdf6', 36))
        if (ta > 2.95 && ta < 3.5) o += net(`M${BX - 210} 500l-60-30M${BX - 240} 660h-70M${BX + 210} 500l60-30M${BX + 240} 660h70`, '#2fa85a', 18)
        if (ta > 3.3) o += chumSao([[BX - 250, 420, 34], [BX + 260, 460, 42], [BX + 300, 760, 24], [BX - 300, 740, 28]], ta, tron1((ta - 3.3) / 0.3), '#2fa85a')
        o_(mo(h, o))
      }
    },
  }
  /* 非: cùng bóng ấy, con cá nhảy vào thì lệch hẳn. 0.8–2.6 cá nhảy vào · 2.9 viền đỏ, dấu ≠ · mực đứng ngoài lắc đầu. */
  CANH.非 = {
    lon: 1, dat: BY, D: 7.8,
    vai: { ca: { ai: 'conca', x: 722, y: BY, lon: 4.1 }, muc: { ai: 'muctinh', x: 150, y: BY, lon: 2.9, them: ['mieng 0 cuoi 2.2 o 3.0 ngang'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, c = the.ca; anTay(p)
      const u = kep((ta - 0.9) / 1.6)
      toiCho(c, vai.ca.m, tron(722, BX + 6, muot(u)), BY - 4 - 66 * Math.abs(S(u * PI * 3)))
      c.q += 0.12 * (rung(ta, 1.43, 20, 8) + rung(ta, 1.97, 20, 8) + rung(ta, 2.5, 20, 7))
      c.rot += -9 * S(u * PI * 3) + 10 * S(ta * 9) * (ta > 3.0 && ta < 3.9 ? 1 : 0)
      if (ta < 2.8) { c.gx = -0.8 } else if (ta > 3.0) { c.gy = -0.8; c.gx = -0.3 }
      if (ta < 2.9) { p.gx = 0.9; p.gy = -0.1 }
      else if (ta < 5.2) { const w = (ta - 2.9) * 9; p.rot += 11 * S(w); p.dx += 7 * S(w); p.gx = 0.6 * S(w); p.mat = 'chat' }
      else { p.gx = 0.9; p.gy = -0.7 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.ca.m, sau = lop(x, x.sau), mat_ = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, lech = ta > 2.75, nhay = nhayDo(2.75, 7.7)(ta)
        sau(mo(h, veTuong(Mm.D, lech ? (nhay > 0.5 || ta > 7.3 ? '#e2231a' : '#f08a7a') : '#8a765a', lech ? 30 : 9, !lech)))
        Mc.matG.style.display = 'none'
        mat_(mo(h, theo(Mc, the.ca, mat2(-30, -53, 11, 8.5, { gx: ta > 3.0 ? -0.2 : -0.8, gy: ta > 3.0 ? -0.8 : 0.1, kieu: chop(ta, 0.7) }))))
        const lac = tron1((ta - 3.0) / 0.3) * (1 - tron1((ta - 5.0) / 0.3)), z = 12 * S(ta * 18)
        if (lac > 0.01) chuyen(T[1], Mm, p, 1, lac, Mm.raSan(p, [60, -18]), Mm.raSan(p, [54 + z, -54])); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (ta > 2.95) o += huyHieu(BX, 196, nay((ta - 2.95) / 0.35) * (1 + 0.1 * nhay), '#e2231a', net('M-78-36H78M-78 40H78M46-92L-46 96', '#fffdf6', 34))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 此 彼: cùng con sông; 此 cờ ngay dưới chân, 彼 cờ ở bờ bên kia ================= */
  const D_CO = 'M0 -130C60 -150 130 -108 222 -128L196 -68L224 -8C130 12 60 -30 0 -4Z'
  NHAN_VAT.co51 = vat51('Lá cờ', 230, 140, D_CO, '#f2a81a')
  const veSong = (ta) => {
    let s = nen('#cdeafa') + mien('M-20 300Q200 214 420 290T1044 270V470H-20Z', '#b9d98f') + mien('M-20 372Q300 340 640 372T1044 360V470H-20Z', '#9fca74')
    for (const [X, Y] of [[110, 330], [210, 352], [556, 336], [968, 340]]) s += khoiW(X - 6, Y, 12, 40, 3, '#7a5233') + cham(X, Y - 12, 34, '#5b8a4c', 'stroke="#fffdf6" stroke-width="5"')
    s += khoiW(-20, 420, 1044, 290, 0, '#5ab3e0') + net('M-20 420H1044', '#fffdf6', 12)
    const w = (ta * 46) % 190
    for (const [y, l] of [[478, 0], [556, 90], [640, 30]]) s += net([-1, 0, 1, 2, 3, 4, 5, 6].map((i) => `M${f(i * 190 + w + l - 60)} ${y}q24-20 48 0t48 0`).join(''), '#cdeefb', 12)
    s += mien('M-20 700Q200 670 460 698T1044 686V1044H-20Z', '#e6c27a') + mien('M-20 752Q260 720 540 748T1044 736V1044H-20Z', '#a9cf7e') + net('M-20 700Q200 670 460 698T1044 686', '#fffdf6', 14)
    s += net('M70 800l8-24l8 24M930 880l8-24l8 24M760 790l8-24l8 24', '#5b8a4c', 9)
    return s
  }
  const MU_THAM = mien('M-31-93C-32-120-18-135 0-135C18-135 32-120 31-93Z', '#c99a5a', V) + mien('M-47-91Q-30-103 0-103T47-91Q30-83 0-84T-47-91Z', '#b98444', V) + net('M-29-105Q0-111 29-105', '#7a4a2a', 5)
  const cotCo = (X, tren, duoi, w) => net(`M${f(X)} ${f(duoi)}V${f(tren)}`, '#fffdf6', w + 12) + net(`M${f(X)} ${f(duoi)}V${f(tren)}`, '#7a4a2a', w) + cham(f(X), f(tren - 6), w * 0.9, '#e2554a', 'stroke="#fffdf6" stroke-width="5"')
  /** Mắt và lớp đỏ của lá cờ (toạ độ riêng của cờ). */
  const matCo = (m, p, do_, kieu) => { m.matG.style.display = 'none'; return theo(m, p, mo(do_, mien(D_CO, '#e2231a')) + `<path d="${D_CO}" fill="none" stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"/>` + mat2(96, -68, 33, 18, { gx: -0.6, gy: 0.4, kieu })) }
  const DAT_S = 956, CO_GAN = 624, CO_XA = 744
  /* 此: 0–1.1 mực giơ cờ · 1.15 cắm "cộp" ngay cạnh chân · 1.8 chỉ xuống chân, chỗ đứng nháy đỏ, mũi tên đỏ chỉ xuống. */
  CANH.此 = {
    lon: 1, dat: DAT_S, D: 7.8,
    vai: { co: { ai: 'co51', x: CO_GAN, y: 540, lon: 1.34 }, muc: { ai: 'muctinh', x: 392, y: DAT_S, lon: 3.6, them: ['mieng 0 cuoi 1.15 o 1.7 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, c = the.co; anTay(p); c.dat = 0
      const nang = nangCo(ta)
      toiCho(c, vai.co.m, CO_GAN, 560 - nang)
      c.q += 0.06 * rung(ta, 1.2, 22, 6); c.rot += 2 * S(ta * 3)
      p.q += 0.12 * rung(ta, 1.2, 20, 7)
      if (ta < 1.15) { p.gx = 0.9; p.gy = -0.6 } else if (ta < 1.8) { p.gx = 0.7; p.gy = 0.6 } else if (ta < 4.6) { p.gy = 1; p.gx = -0.3 } else p.mat = 'vui'
      p.dy -= 22 * xung(ta, 4.8, 5.15)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.co.m, sau = lop(x, x.sau), vong_ = lop(x, x.sau), cot = lop(x, x.sau), mat_ = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, nang = nangCo(ta), do_ = nhayDo(1.7, 7.7)(ta), sang = ta > 7.2 ? 1 : do_
        sau(mo(h, veSong(ta)))
        const u = tron1((ta - 1.7) / 0.35)
        vong_(mo(h * u, `<ellipse cx="490" cy="${DAT_S + 6}" rx="${f(300 + 14 * sang)}" ry="${f(52 + 6 * sang)}" fill="${sang > 0.5 ? '#ff6a55' : '#ffb3a6'}" stroke="#e2231a" stroke-width="${f(12 + 12 * sang)}"/>`))
        cot(mo(h, `<ellipse cx="${CO_GAN}" cy="${DAT_S + 8}" rx="44" ry="11" fill="#7d6249"/>` + cotCo(CO_GAN, 392 - nang, DAT_S + 6 - nang, 24)))
        sua1(mat_, mo(h, matCo(Mc, the.co, do_, ta > 1.2 && ta < 4 ? 'vui' : chop(ta, 0.6))))
        ve(mo(h, theo(Mm, p, MU_THAM)))
        const Y = 812 - nang * 0.8
        den(T[1], Mm, p, 1, [570, 920 - nang * 0.6], [CO_GAN, Y])
        const chi = tron1((ta - 1.75) / 0.35)
        if (chi > 0.01) chuyen(T[0], Mm, p, -1, chi, [196, 836], [244, 944 + 8 * S(ta * 9) * (ta < 4.6)]); else thaTua(T[0], Mm, p, -1)
        let o = cuon(CO_GAN, Y, -12, Mm)
        if (ta > 1.2 && ta < 1.75) o += [-1, 1].map((b) => [0, 1].map((i) => cham(f(CO_GAN + b * (50 + i * 44 + (ta - 1.2) * 90)), f(DAT_S - 6 - i * 16), f(24 - i * 8), '#fffdf6', 'stroke="#b9905c" stroke-width="5"')).join('')).join('')
        o += muiCong([92, 610], [104, 760], [150, 896], tron1((ta - 2.1) / 0.5), 34)
        o_(mo(h, o))
      }
    },
  }
  function nangCo(ta) { return 80 * (1 - tron1((ta - 1.0) / 0.18)) + 26 * xung(ta, 0.6, 1.0) }
  /* 彼: cùng sông, cờ bé ở bờ bên kia. 1.0 chỉ tua ngắn · 1.6–2.4 mũi tên đỏ bay sang · 2.4 cờ xa nháy đỏ. */
  CANH.彼 = {
    lon: 1, dat: DAT_S, D: 7.8,
    vai: { co: { ai: 'co51', x: CO_XA, y: 292, lon: 0.68 }, muc: { ai: 'muctinh', x: 300, y: DAT_S, lon: 3.6, them: ['mieng 0 cuoi 1.0 o 2.6 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, c = the.co; anTay(p); c.dat = 0
      c.q += 0.08 * rung(ta, 2.45, 22, 6); c.rot += 2 * S(ta * 3); c.dy -= 14 * (xung(ta, 2.5, 2.85) + xung(ta, 4.6, 4.95))
      p.rot += 7 * tron1((ta - 1.0) / 0.4) * (1 - tron1((ta - 5.4) / 0.5)); p.q += 0.08 * xung(ta, 1.35, 1.65)
      if (ta < 5.0) { p.gx = 0.9; p.gy = -0.8 } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.co.m, sau = lop(x, x.sau), quang = lop(x, x.sau), mat_ = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, do_ = nhayDo(2.35, 7.7)(ta), sang = ta > 7.2 ? 1 : do_
        sau(mo(h, veSong(ta)))
        quang(mo(h, mo(sang, cham(CO_XA + 66, 246, 122, '#ff6a55', 'opacity="0.6"') + net(`M${CO_XA + 66} 100V54M${CO_XA - 44} 140l-30-30M${CO_XA - 68} 246h-42M${CO_XA + 176} 140l28-28M${CO_XA + 200} 250h44M${CO_XA + 170} 344l30 28`, '#e2231a', 16))
          + `<ellipse cx="${CO_XA}" cy="392" rx="42" ry="9" fill="#5b8a4c"/>` + cotCo(CO_XA, 188, 392, 12)))
        sua1(mat_, mo(h, matCo(Mc, the.co, do_, ta > 2.6 && ta < 5 ? 'vui' : chop(ta, 0.3))))
        ve(mo(h, theo(Mm, p, MU_THAM)))
        const chi = tron1((ta - 1.05) / 0.35), [mx, my] = Mm.raSan(p, [0, 0])
        if (chi > 0.01) chuyen(T[1], Mm, p, 1, chi, [mx + 170, my - 130], [mx + 190, my - 252 - 8 * xung(ta, 1.5, 1.75)]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        const u = tron1((ta - 1.6) / 0.75)
        let o = muiCong([mx + 224, my - 296], [mx + 250, 300], [CO_XA - 22, 250], u, 30)
        if (ta > 2.5 && ta < 3.0) o += chumSao([[CO_XA - 80, 180, 30], [CO_XA + 190, 190, 36]], ta, 1)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 已 未: cùng gian bếp; bát đã sạch sẵn, bánh chưa chín ================= */
  const veBep = () => {
    let s = nen('#dcefe6') + net([1, 2, 3, 4, 5, 6, 7].map((i) => `M${i * 148 - 60} -20V928`).join('') + [1, 2, 3, 4, 5].map((i) => `M-20 ${i * 160}H1044`).join(''), '#c6e2d6', 7)
    s += khoiW(-20, 928, 1044, 130, 0, '#c9855a') + net('M-20 928H1044', '#8a5030', 12) + net('M120 934v110M420 934v110M720 934v110', '#a86a44', 7)
    return s
  }
  const DAT_K = 950
  /* 已: 0.4–1.2 nghĩ tới chồng bát bẩn, xắn tay áo · 1.6 nắm góc khăn · 2.1–2.7 kéo khăn ra: bát sạch bong, ngủ từ bao giờ · 3.8 dấu tích đỏ. */
  CANH.已 = {
    lon: 1, dat: DAT_K, D: 8,
    vai: { muc: { ai: 'muctinh', x: 250, y: DAT_K, lon: 3.5, them: ['mieng 0 ngang 0.9 cuoi 2.4 o 3.7 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p)
      if (ta < 1.5) { p.gx = 0.4; p.gy = -0.7; p.q += 0.05 * xung(ta, 0.9, 1.2) }
      else if (ta < 2.2) { p.gx = 0.9; p.gy = 0 }
      else if (ta < 3.8) { p.gx = 0.9; p.gy = -0.2; p.rot -= 8 * tron1((ta - 2.3) / 0.3) * (1 - tron1((ta - 3.4) / 0.4)) }
      else p.mat = 'vui'
      p.dy -= 24 * (xung(ta, 4.2, 4.55) + xung(ta, 4.65, 5.0))
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), bat_ = lop(x, x.sau), khan_ = lop(x), ao_ = lop(x), T = [tay2(x), tay2(x)], ao2 = lop(x), o_ = lop(x)
      const dia = (X, Y, r) => cham(X, Y, r, '#fffdf6', 'stroke="#3f7fb4" stroke-width="12"') + cham(X, Y, r * 0.6, 'none', 'stroke="#bcd8ea" stroke-width="8"') + net(`M${X - r * 0.62} ${Y - r * 0.2}Q${X - r * 0.56} ${Y - r * 0.6} ${X - r * 0.2} ${Y - r * 0.66}`, '#bfe4f6', 11)
      const bat = (X, Y, w) => mien(`M${X - w} ${Y - 46}Q${X} ${Y - 58} ${X + w} ${Y - 46}C${X + w - 4} ${Y - 8} ${X + w * 0.6} ${Y} ${X + w * 0.42} ${Y}H${X - w * 0.42}C${X - w * 0.6} ${Y} ${X - w + 4} ${Y - 8} ${X - w} ${Y - 46}Z`, '#fffdf6', 'stroke="#3f7fb4" stroke-width="9" stroke-linejoin="round"') + net(`M${X - w * 0.7} ${Y - 24}Q${X} ${Y - 14} ${X + w * 0.7} ${Y - 24}`, '#7fb4d6', 8)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, keo = tron1((ta - 2.1) / 0.6), lo = tron1((ta - 2.35) / 0.3)
        let s = veBep()
        s += net('M700 372V300Q700 262 740 262T780 300V320', '#8f9aa3', 30) + net('M668 372h64', '#8f9aa3', 26)
        s += khoiW(470, 722, 540, 214, 10, '#a86a44', VT) + net('M740 740V928', '#8a5030', 8) + cham(712, 830, 12, '#f2d36a') + cham(768, 830, 12, '#f2d36a') + khoiW(450, 690, 580, 44, 12, '#dfe6ec', VT)
        sau(mo(h, s))
        // Đĩa dựng ngay ngắn, bát xếp chồng.
        let b = [[596, 570, 100], [826, 570, 100], [712, 540, 122]].map(([X, Y, r]) => dia(X, Y, r)).join('') + net('M520 640H900M560 640v52M860 640v52', '#8f9aa3', 16)
        b += [0, 1, 2].map((i) => bat(900, 692 - i * 46, 82)).join('') + [0, 1].map((i) => bat(632, 692 - i * 58, 124 - i * 6)).join('')
        const ngu = ta < 4.6
        b += mat2(712, 526, 34, 20, { kieu: ngu ? 'nham' : 'vui' }) + net(ngu ? 'M702 566Q712 572 722 566' : 'M692 558Q712 584 732 558', M.muc, 8)
        bat_(mo(h, b))
        // Khăn phủ, bị kéo xuống thành một đống mềm dưới tua.
        const K = (A, B) => A.map((a, i) => tron(a, B[i], keo))
        const [a0, a1] = K([482, 692], [372, 946]), [b0, b1] = K([502, 440], [392, 904]), [c0, c1] = K([730, 404], [452, 928]), [d0, d1] = K([970, 440], [500, 902]), [e0, e1] = K([1000, 692], [556, 950]), [g0, g1] = K([748, 700], [462, 944])
        khan_(mo(h, mien(`M${f(a0)} ${f(a1)}Q${f(a0)} ${f(b1)} ${f(b0)} ${f(b1)}Q${f(c0)} ${f(c1 - 40 * (1 - keo))} ${f(d0)} ${f(d1)}Q${f(e0)} ${f(d1)} ${f(e0)} ${f(e1)}Q${f(g0)} ${f(g1 + 26)} ${f(a0)} ${f(a1)}Z`, '#e8873a', VT)
          + net(`M${f(tron(a0, b0, 0.4))} ${f(tron(a1, b1, 0.4))}Q${f(g0)} ${f(tron(g1, c1, 0.3))} ${f(tron(e0, d0, 0.4))} ${f(tron(e1, d1, 0.4))}`, '#fbe0c0', 16)))
        ao_(mo(h, theo(Mm, p, mien('M-25-31Q0-25 25-31L29-9Q0-2-29-9Z', '#3b8279', V) + net('M-8-28L0-19L8-28', '#fffdf6', 3))))
        // Tua: phải nắm góc khăn kéo, trái giơ miếng rửa bát rồi bỏ.
        const toi_ = tron1((ta - 1.45) / 0.4), goc_ = [a0 + 14 * (1 - keo), a1 - 40 * (1 - keo)]
        const sanP = [tron(410, 452, keo), tron(880, 906, keo)], mp = [tron(Mm.raSan(p, [54, -14])[0], goc_[0], toi_), tron(Mm.raSan(p, [54, -14])[1], goc_[1], toi_)]
        const bp = [tron(Mm.raSan(p, [56, -40])[0], sanP[0], toi_), tron(Mm.raSan(p, [56, -40])[1], sanP[1], toi_)]
        const ve_ = tron1((ta - 2.8) / 0.35), P1 = [tron2(bp, Mm.raSan(p, [50, -30]), ve_), tron2(mp, Mm.raSan(p, [42, -6]), ve_)]
        den(T[1], Mm, p, 1, P1[0], P1[1])
        const tha = tron1((ta - 3.9) / 0.4), cao = [Mm.raSan(p, [-56, -36]), Mm.raSan(p, [-45, -72])]
        const tl = [tron2(cao[0], Mm.raSan(p, [-50, -30]), tha), tron2(cao[1], Mm.raSan(p, [-42, -6]), tha)]
        den(T[0], Mm, p, -1, tl[0], tl[1])
        // Tay áo, xắn lên ở giây 0.9.
        const xan = tron1((ta - 0.8) / 0.4), dai_ = tron(0.66, 0.34, xan)
        ao2(mo(h, theo(Mm, p, [[1, P1[0], P1[1]], [-1, tl[0], tl[1]]].map(([b_, B, c]) => {
          const A = vaiT(b_), Br = Mm.vaoRieng(p, B), cr = Mm.vaoRieng(p, c), r = (v) => 6.2 + 0.6 * v
          return mien(khucTua(A, Br, cr, r, 0, dai_, 1), '#3b8279', V) + mien(khucTua(A, Br, cr, () => 7.2 + 1.4 * xan, dai_ - 0.09, dai_, 1), '#8fd0c4', V)
        }).join(''))))
        let o = ''
        // Miếng rửa bát: cầm ở tua trái, rồi rơi.
        const roi = kep((ta - 3.9) / 0.5), [sx, sy] = cao[1]
        o += G(sx - 6 * roi, tron(sy - 8, DAT_K - 18, roi * roi), -30 * roi, 1, khoiW(-46, -30, 92, 60, 18, '#ffd34d', VT) + khoiW(-46, 8, 92, 22, 9, '#5b8a4c') + cham(-18, -10, 7, '#e2b23e') + cham(14, -16, 5, '#e2b23e'))
        // Nghĩ: chồng bát bẩn.
        const nghi = nay((ta - 0.3) / 0.35) * (1 - tron1((ta - 2.35) / 0.2))
        const dbe = [0, 1, 2, 3].map((i) => { const Y = 66 - i * 34, X = [0, -16, 14, -6][i]; return `<ellipse cx="${X}" cy="${Y}" rx="92" ry="21" fill="#e9e4d4" stroke="${M.muc}" stroke-width="7"/>` + cham(X - 38 + i * 9, Y - 3, 12, '#9a6b45') + cham(X + 26, Y + 3, 8, '#7a8a3c') }).join('') + net('M-60-60q-18-20 0-36t0-34M20-62q-18-20 0-36t0-34', '#7a8a3c', 10)
        o += bongNghi(262, 236, 300, 290, nghi, dbe, [10, 200])
        if (lo > 0.1) o += chumSao([[512, 470, 40], [916, 420, 36], [706, 392, 30], [968, 596, 24], [560, 650, 20]], ta, lo, '#f2a81a')
        if (ta > 3.0 && ta < 4.6) o += [0, 1, 2].map((i) => { const u = (ta * 0.8 + i / 3) % 1, X = 560 - 60 * u + 12 * S(u * 7), Y = 440 - 170 * u, r = (14 + i * 4) * S(PI * u); return net(`M${f(X - r)} ${f(Y - r)}h${f(r * 2)}l${f(-r * 2)} ${f(r * 2)}h${f(r * 2)}`, '#3f6fb0', 9) }).join('')
        if (ta > 3.7) { const n = nhayDo(3.7, 7.8)(ta); o += G(884, 236, -8, nay((ta - 3.7) / 0.3) * (1 + 0.1 * n), cham(0, 0, 116, n > 0.5 || ta > 7.3 ? '#e2231a' : '#c93a2e', 'stroke="#fffdf6" stroke-width="13"') + cham(0, 0, 90, 'none', 'stroke="#fffdf6" stroke-width="8"') + net('M-52 2L-14 40L56-36', '#fffdf6', 30)) }
        o_(mo(h, o))
      }
    },
  }

  /* 未: bánh trong lò còn trắng, kim chưa tới vạch. 0–1.4 mực dán mắt vào lò · 1.6 với tua tới cửa · 2.6 nhìn đồng hồ, đoạn còn thiếu nháy đỏ · 3.3 rụt tua · 4 ngồi chờ. */
  NHAN_VAT.bot51 = vat51('Ổ bột', 250, 130, 'M-124 -16C-134 -74 -90 -124 -30 -130C50 -140 126 -90 124 -30C126 4 90 2 0 2C-90 2 -122 8 -124 -16Z', '#f7ecd2')
  const LO_X = 748, DH = [748, 300]
  const gocKim = (ta) => 40 + Math.floor(ta * 2) * 9 + 9 * tron1((ta * 2) % 1 / 0.25)
  CANH.未 = {
    lon: 1, dat: DAT_K, D: 8,
    vai: { banh: { ai: 'bot51', x: LO_X, y: 838 }, muc: { ai: 'muctinh', x: 292, y: DAT_K, lon: 3.6, them: ['mieng 0 o 1.6 cuoi 2.7 o 3.3 meo 4.6 ngang'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, b = the.banh; anTay(p); b.dat = 0
      b.q += 0.035 * S(ta * 2.4)
      const nga = tron1((ta - 0.3) / 0.5) * (1 - tron1((ta - 3.2) / 0.2)), ngoi = tron1((ta - 3.9) / 0.5)
      p.rot += 13 * nga; p.dx += 16 * nga; p.q += 0.14 * ngoi - 0.1 * xung(ta, 3.25, 3.55)
      p.dx -= 14 * xung(ta, 3.25, 3.9)
      if (ta < 2.6) { p.gx = 1; p.gy = 0.2 } else if (ta < 3.3) { p.gx = 0.9; p.gy = -1 } else if (ta < 4.4) { p.gx = 0.9 }
      else { const u = ((ta - 4.4) % 2); p.gx = 0.95; p.gy = u < 1 ? -0.9 : 0.4 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.banh.m, sau = lop(x, x.sau), mat_ = el(x.truoc, 'g'), kinh = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = veBep()
        s += khoiW(524, 438, 448, 476, 36, '#e2554a', VT) + khoiW(560, 912, 40, 34, 6, '#8a2f26') + khoiW(896, 912, 40, 34, 6, '#8a2f26')
        s += khoiW(550, 462, 396, 52, 16, '#f6ead0') + cham(596, 488, 16, '#3d4650') + cham(646, 488, 16, '#3d4650') + cham(900, 488, 12, '#ffb020')
        s += khoiW(556, 564, 384, 314, 30, '#8a3a2e', VT) + khoiW(578, 586, 340, 270, 18, '#ffcf7a') + khoiW(578, 838, 340, 18, 0, '#8a5a30') + net('M600 846H896', '#3d4650', 10)
        s += net('M542 648V786', '#fffdf6', 40) + net('M542 648V786', '#8f9aa3', 26)
        sau(mo(h, s))
        Mb.matG.style.display = 'none'
        sua1(mat_, mo(h, theo(Mb, the.banh, net('M-64-106q14 14 8 32M2-126q14 14 8 32M66-104q10 14 4 28', '#e3d3ac', 9) + mat2(0, -56, 36, 17, { kieu: 'nham' }) + net('M-12-28Q0-22 12-28', M.muc, 6) + E(-72, -34, 14, 9, '#f3c4b4') + E(72, -34, 14, 9, '#f3c4b4'))))
        // Kính lò và vạch bóng.
        kinh(mo(h, net('M604 700L690 612M610 752L640 722M856 828L900 784', '#fffdf6', 16)))
        // Đồng hồ hẹn giờ: vạch đích đỏ ở 270 độ, kim còn thiếu.
        const g = gocKim(Math.min(ta, 7.4)), P = (a, r) => [DH[0] + r * S((a * PI) / 180), DH[1] - r * C((a * PI) / 180)], xy = (q) => `${f(q[0])} ${f(q[1])}`
        const do_ = nhayDo(2.6, 7.8)(ta), thieu = ta > 2.7
        let d = khoiW(DH[0] - 40, 400, 80, 44, 8, '#8f9aa3') + cham(DH[0], DH[1], 142, '#fffdf6', `stroke="#3d4650" stroke-width="18"`)
        d += [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => net(`M${xy(P(i * 30, 112))}L${xy(P(i * 30, 126))}`, '#8f8a80', 9)).join('')
        d += `<path d="M${DH}L${xy(P(0, 100))}A100 100 0 ${g > 180 ? 1 : 0} 1 ${xy(P(g, 100))}Z" fill="#8fc4e8"/>`
        if (thieu) d += `<path d="M${xy(P(g + 6, 88))}A88 88 0 0 1 ${xy(P(264, 88))}" fill="none" stroke="#e2231a" stroke-width="${f(20 + 14 * do_)}" stroke-dasharray="20 15" opacity="${r2(0.55 + 0.45 * Math.max(do_, ta > 7.4 ? 1 : 0))}"/>`
        d += net(`M${xy(P(270, 76))}L${xy(P(270, 168))}`, '#fffdf6', 34) + net(`M${xy(P(270, 76))}L${xy(P(270, 168))}`, '#e2231a', 20)
        d += net(`M${DH}L${xy(P(g, 106))}`, M.muc, 20) + cham(DH[0], DH[1], 19, M.muc)
        o_(mo(h, d))
        // Tua phải với tới tay nắm cửa lò rồi rụt lại.
        const voi_ = tron1((ta - 1.6) / 0.7) * (1 - tron1((ta - 3.25) / 0.2)), giau = tron1((ta - 3.25) / 0.2) * (1 - tron1((ta - 4.4) / 0.4))
        const run = ta > 2.6 && ta < 3.25 ? 4 * S(ta * 40) : 0
        if (voi_ > 0.01) chuyen(T[1], Mm, p, 1, voi_, [486 + run, 846], [534 + run, 736])
        else if (giau > 0.01) chuyen(T[1], Mm, p, 1, giau, Mm.raSan(p, [56, -32]), Mm.raSan(p, [34, -36]))
        else thaTua(T[1], Mm, p, 1)
        if (giau > 0.01) chuyen(T[0], Mm, p, -1, giau, Mm.raSan(p, [-56, -32]), Mm.raSan(p, [-34, -36])); else thaTua(T[0], Mm, p, -1)
      }
    },
  }
}
