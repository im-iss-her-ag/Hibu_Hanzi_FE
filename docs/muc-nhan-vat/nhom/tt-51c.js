/* CHỮ TRỪU TƯỢNG · 51. Trợ từ, từ nối, từ bổ nghĩa   (giao-viec-23.md)
   Mẻ 3: 都 俱 全 只 仅 唯 每 各 共 另. */
{
  const { goc } = DO_CANH, { E, hop, khoang, xung, rung } = DO_CANH.tien, { so } = DO_CANH.dt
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
  const vat51c = (ten, w, h, D, mau) => vat(ten, w, h, D, { x: 0, y: -h / 2, to: 0 }, () => [], { mau: { mau } })
  const AO = 'M-25-31Q0-25 25-31L29-10Q0-3-29-10Z'
  /* ---------- Dấu "?" dùng chung: móc ở trên, chấm ở dưới, cùng một trục ---------- */
  const D_MOC = 'M-56 -58C-60 -104 -28 -122 4 -122C42 -122 62 -98 60 -68C58 -30 4 -34 2 18'
  const hoiMoc = (x, y, k, mau, g = 0) => G(x, y, g, k, net(D_MOC, '#fffdf6', 72) + net(D_MOC, mau, 46))
  const hoiCham = (x, y, k, mau) => G(x, y, 0, k, cham(2, 84, 30, mau, 'stroke="#fffdf6" stroke-width="13"'))
  /** Cả dấu; hep < 1 là đang xoay quanh trục đứng. */
  const hoi = (x, y, k, mau, g = 0, hep = 1) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k * hep)} ${r2(k)})">${net(D_MOC, '#fffdf6', 72)}${cham(2, 84, 36, '#fffdf6')}${net(D_MOC, mau, 46)}${cham(2, 84, 30, mau)}</g>`)
  const DO_HOI = '#e2231a', DO_NHAT = '#c93a2e'
  const aoMau = (m, p, mau) => theo(m, p, mien(AO, mau, V) + net('M-27-19Q0-13 27-19', '#fffdf6', 3))
  const san = (y, mau, vien) => khoiW(-20, y, 1044, 1060 - y, 0, mau) + net(`M-20 ${y}H1044`, vien, 11)

  const DO = '#e2231a', XANH = '#2fa85a'
  const DK = (w = 8) => `stroke="${M.muc}" stroke-width="${w}" stroke-linejoin="round"`
  const ov = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(Math.max(0, rx))}" ry="${f(Math.max(0, ry))}" fill="${m}" ${them}/>`
  const tich = (x, y, k, mau = XANH) => G(x, y, 0, k, cham(0, 0, 38, mau, 'stroke="#fffdf6" stroke-width="9"') + net('M-18 0L-5 14L19-13', '#fffdf6', 12))

  /* ================= 都: người bán giơ kem hỏi, năm mực CÙNG giơ tua một lượt ================= */
  /* 0.4 giơ kem · 1.0 "?" · 2.2 cả năm giơ tua cùng lúc · 2.7 năm dấu ✓ bật cùng lúc · 3.2–7.8 cả năm cùng nhảy, ✓ nháy đỏ. */
  const X5 = [112, 312, 512, 712, 912], AO5 = ['#2f78b5', '#8a5ab5', '#2fa85a', '#e8873a', '#c2477a']
  CANH.都 = {
    lon: 1, dat: 968, D: 7.8,
    vai: {
      muc: { ai: 'muctinh', x: 380, y: 520, lon: 3.5, them: ['mieng 0 cuoi 0.9 ha 1.6 cuoi 2.8 cuoito'] },
      ...Object.fromEntries(X5.map((x, i) => ['k' + i, { ai: 'muctinh', x, y: 972, lon: 1.75, them: ['mieng 0 0 1.2 ha 2.2 cuoito'] }])),
    },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p); p.dat = 0
      p.q += 0.06 * xung(ta, 0.5, 0.8); p.rot += -5 * tron1((ta - 0.4) / 0.4) * (1 - tron1((ta - 2.9) / 0.4))
      if (ta < 1.0) { p.gx = 0.8; p.gy = -0.6 } else { p.gx = 0; p.gy = 0.8 }
      if (ta > 3.0) p.mat = 'vui'
      X5.forEach((x, i) => {
        const q = the['k' + i]; anTay(q)
        q.gy = -0.9; q.gx = (380 - x) / 700
        q.q += 0.12 * xung(ta, 1.95, 2.2) - 0.08 * xung(ta, 2.2, 2.55)
        if (ta > 3.2) { q.mat = 'vui'; q.dy -= 14 * Math.abs(S((ta - 3.2) * 4.2)) }
      })
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), xe_ = lop(x), T = tay2(x), kem_ = lop(x), ao = X5.map(() => lop(x)), K = X5.map(() => tay2(x)), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#ffe3d3')
        for (let i = 0; i < 8; i++) s += mien(`M${i * 134 - 30} -20h134v70q-33 40-67 0q-33 40-67 0Z`, i % 2 ? '#fffdf6' : '#e2557a')
        s += san(910, '#e6b98c', '#a97a4e')
        sau(mo(h, s))
        let c = mien(hopTron(150, 448, 620, 606, 30), '#3d9bc4', DK(9)) + khoiW(150, 448, 470, 34, 16, '#fffdf6', DK(7))
        for (const X of [216, 304, 392, 480, 568]) c += mien(`M${X - 26} 482h52v28q-26 30-52 0Z`, '#f4c6d4')
        for (const X of [236, 534]) c += cham(X, 608, 40, '#4b4643', 'stroke="#fffdf6" stroke-width="8"') + cham(X, 608, 12, '#fffdf6')
        xe_(mo(h, c))
        const len = tron1((ta - 0.35) / 0.55), [kx, ky] = tron2([610, 420], [670, 250 + 5 * S(ta * 3)], len)
        chuyen(T, Mm, p, 1, tron1((ta - 0.15) / 0.35), [kx + 8, ky + 190], [kx, ky + 88])
        kem_(mo(h, mien(`M${f(kx - 48)} ${f(ky)}H${f(kx + 48)}L${f(kx)} ${f(ky + 130)}Z`, '#d99a4e', DK(8)) + net(`M${f(kx - 30)} ${f(ky + 22)}L${f(kx + 14)} ${f(ky + 76)}M${f(kx + 30)} ${f(ky + 22)}L${f(kx - 14)} ${f(ky + 76)}`, '#9c6236', 6)
          + cham(f(kx), f(ky - 70), 40, '#8fd3b0', DK(8)) + mien(`M${f(kx - 56)} ${f(ky + 4)}C${f(kx - 76)} ${f(ky - 66)} ${f(kx + 76)} ${f(ky - 66)} ${f(kx + 56)} ${f(ky + 4)}q-14 16-28 0q-14 16-28 0q-14 16-28 0q-14 16-28 0Z`, '#f6829e', DK(8)) + cuon(kx, ky + 92, -12, Mm, 0.9)))
        let o = G(862, 236, 0, nay((ta - 1.0) / 0.35) * (1 + 0.06 * nhayDo(1.3, 2.3)(ta)), cham(0, 0, 100, '#fffdf6', DK(9)) + hoi(0, -6, 0.56, DO))
        const u = tron1((ta - 2.2) / 0.3)
        X5.forEach((X, i) => {
          const q = the['k' + i], m = x.vai['k' + i].m
          ao[i](mo(h, aoMau(m, q, AO5[i])))
          if (u > 0.01) chuyen(K[i], m, q, 1, u, m.raSan(q, [60, -30]), m.raSan(q, [50, -84])); else thaTua(K[i], m, q, 1)
          o += tich(X - 26, 700 - (ta > 3.2 ? 8 * Math.abs(S((ta - 3.2) * 4.2)) : 0), nay((ta - 2.7) / 0.3), nhayDo(3.3, 7.6)(ta) > 0.5 || ta > 7.3 ? DO : XANH)
        })
        o_(mo(h, o))
      }
    },
  }

  /* ================= 俱: cái ngáp truyền từ mèo trái sang mèo phải, rồi cả bốn cùng ngáp ================= */
  /* 0.8 mèo 1 · 1.7 mèo 2 · 2.6 mèo 3 · 3.5 mèo 4 · 5.0 cả bốn tỉnh nhìn nhau · 5.4–8 cả bốn cùng ngáp to. */
  NHAN_VAT.meo51c = { ...NHAN_VAT.conmeo, mon: (k) => NHAN_VAT.conmeo.mon(k).filter((l) => l.lop !== 'truoc') }
  const XM = [124, 350, 576, 802], VONG = ['#e2554a', '#f2b22e', '#2fa85a', '#3d9bc4']
  const ngapAt = (ta, i) => Math.max(khoang(ta, 0.8 + i * 0.9, 2.2 + i * 0.9, 0.35), khoang(ta, 5.4, 7.9, 0.35))
  CANH.俱 = {
    lon: 1, dat: 726, D: 8.4,
    vai: Object.fromEntries(XM.map((x, i) => ['m' + i, { ai: 'meo51c', x, y: 726, lon: 2.35 }])),
    dien: [],
    sua(the, ta) {
      XM.forEach((x, i) => {
        const p = the['m' + i], g = ngapAt(ta, i)
        p.dat = 0; p.q -= 0.13 * g; p.rot -= (i ? 5 : 2) * g * (ta > 5.2 ? 0 : 1)
        if (g > 0.15) p.nham = kep((g - 0.15) * 3); else if (ta > 5.0 && ta < 5.4) p.gx = i < 2 ? 0.9 : -0.9; else p.gx = 0.5 * (i && ngapAt(ta, i - 1) > 0.3 ? -1.8 : 0)
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), mieng = XM.map(() => lop(x)), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#cfd3f2') + mien(hopTron(372, 60, 652, 290, 26), '#38406e', 'stroke="#fffdf6" stroke-width="16"') + cham(586, 126, 36, '#ffe38a') + cham(570, 114, 30, '#38406e') + net('M512 62V288', '#fffdf6', 10) + ngoiSao(424, 120, 18, '#ffe38a') + ngoiSao(470, 210, 14, '#ffe38a') + ngoiSao(560, 232, 12, '#ffe38a')
        s += san(880, '#a88e78', '#7d6552') + khoiW(30, 724, 964, 100, 44, '#c2554a', DK(9)) + net('M62 772H962', '#e58a7c', 12) + khoiW(90, 822, 36, 66, 6, '#7a4a2a') + khoiW(898, 822, 36, 66, 6, '#7a4a2a')
        sau(mo(h, s))
        let o = ''
        XM.forEach((X, i) => {
          const p = the['m' + i], m = x.vai['m' + i].m, g = ngapAt(ta, i), chung = ta > 5.3
          let c = net('M-30-26Q0-10 30-26', VONG[i], 8) + cham(0, -17, 7, '#ffe38a', DK(2.5))
          if (g > 0.04) c += ov(0, -54 + 14 * g, 6 + 8 * g, 2 + 15 * g, '#6b222c', DK(3)) + ov(0, -54 + 14 * g + 8 * g, 8 * g, 6 * g, '#f07c8c')
          mieng[i](mo(h, theo(m, p, c)))
          // Đám hơi ngáp bay sang mèo kế bên.
          if (i < 3) { const u = kep((ta - 1.25 - i * 0.9) / 0.65); if (u > 0 && u < 1) { const [ux, uy] = tron2([X + 40, 560], [XM[i + 1], 440], muot(u)); o += G(ux, uy - 90 * S(PI * u), 0, 0.5 + S(PI * u) * 0.5, hoiNgap(M.muc)) } }
          // Trên đầu mỗi con đã ngáp: một đám hơi đứng lại.
          const da = chung ? khoang(ta, 5.55, 8.1, 0.3) : khoang(ta, 1.0 + i * 0.9, 5.2, 0.25)
          o += G(X, chung ? 372 - 26 * kep((ta - 5.5) / 1.6) : 400, 0, da * (chung ? 1.15 + 0.1 * nhayDo(5.8, 7.8)(ta) : 0.8), hoiNgap(chung && (nhayDo(5.8, 7.8)(ta) > 0.5 || ta > 7.5) ? DO : M.muc))
        })
        o_(mo(h, o))
      }
    },
  }
  /** Đám hơi ngáp: mây nhỏ có hình cái miệng há tròn. */
  const hoiNgap = (mau) => mien('M-52 24C-86 22-84-28-50-28C-46-62 6-70 20-42C52-58 86-28 66-2C88 22 56 50 30 36C14 62-34 58-52 24Z', '#fffdf6', `stroke="${mau}" stroke-width="10" stroke-linejoin="round"`) + ov(4, -2, 17, 24, mau)

  /* ================= 全: chín bóng đèn sáng lần lượt đủ chín ================= */
  /* 0.6–4.6 từng bóng sáng, số đếm chạy 0/9 → 9/9 · 5.0–8 cả bảng cùng nháy. */
  const BX9 = [312, 512, 712], BY9 = [168, 394, 620], tBat = (i) => 0.6 + i * 0.47
  NHAN_VAT.bang51c = vat51c('Bảng đèn', 696, 738, hopTron(-348, -738, 348, 0, 48), '#2c3658')
  CANH.全 = {
    lon: 1, dat: 960, D: 8.2,
    vai: { bang: { ai: 'bang51c', x: 512, y: 772 } }, dien: [],
    sua(the) { the.bang.dat = 0 },
    dung(x) {
      const sau = lop(x, x.sau), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), chop_ = nhayDo(5.0, 7.9)(ta), du = ta > tBat(8), do_ = du && (chop_ > 0.5 || ta > 7.6)
        sau(mo(h, nen('#f6e3c4') + san(958, '#c9a57a', '#96734c')))
        let o = khoiW(164, 34, 696, 738, 48, do_ ? DO : '#2c3658', 'stroke="#fffdf6" stroke-width="12"') + khoiW(194, 64, 636, 678, 30, '#2c3658')
        let dem = 0
        for (let i = 0; i < 9; i++) {
          const X = BX9[i % 3], Y = BY9[Math.floor(i / 3)], t0 = tBat(i), bat = ta >= t0, k = bat ? nay((ta - t0) / 0.3) : 0
          if (bat) dem++
          if (bat) {
            o += cham(X, Y, f(96 * k + (du ? 10 * chop_ : 0)), '#ffd438', 'opacity="0.28"')
            let tia = ''
            for (let j = 0; j < 8; j++) { const a = (j / 8) * 2 * PI + PI / 8, r0 = 82, r1 = 82 + 24 * k + (du ? 10 * chop_ : 0); if (Math.abs(S(a) - 1) > 0.2) tia += `M${f(X + C(a) * r0)} ${f(Y + S(a) * r0)}L${f(X + C(a) * r1)} ${f(Y + S(a) * r1)}` }
            o += net(tia, '#ffd438', 12)
          }
          const s = 1 + 0.14 * xung(ta, t0, t0 + 0.3)
          o += G(X, Y, 0, s, mien('M-32 46C-32 28-64 16-64-16C-64-56-36-72 0-72C36-72 64-56 64-16C64 16 32 28 32 46Z', bat ? '#ffd438' : '#65718c', `stroke="${bat ? '#fffdf6' : '#aab4c8'}" stroke-width="8" stroke-linejoin="round"`)
            + net('M-16 44L-22-6L-7 8L0-6L7 8L22-6L16 44', bat ? '#e8781f' : '#aab4c8', 6) + net(bat ? 'M-42-30Q-34-52-12-56' : 'M-42-24Q-36-44-20-50', bat ? '#fffdf6' : '#8e9ab3', 9)
            + khoiW(-32, 46, 64, 38, 8, '#c3c9d4', DK(5)) + net('M-30 59H30M-30 72H30', '#6b7385', 5) + khoiW(-16, 84, 32, 12, 6, '#4b4643'))
        }
        const lon_ = 1 + 0.12 * xung(ta, tBat(8), tBat(8) + 0.35) + (du ? 0.05 * chop_ : 0)
        o += G(512, 870, 0, lon_, khoiW(-170, -70, 340, 140, 70, do_ ? DO : du ? XANH : '#fffdf6', DK(10)) + so(0, 0, `${dem}/9`, 100, du ? '#fffdf6' : M.muc))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 只: tủ lạnh to đùng, mở ra chỉ có đúng một quả trứng ================= */
  /* 0.4 nắm tay cầm · 1.0–2.0 kéo cửa mở · 2.2 mực há miệng · 3.0 vòng đỏ và số 1 · 3.2–8 nháy đỏ. */
  const mo1 = (ta) => tron1((ta - 1.0) / 1.0)
  CANH.只 = {
    lon: 1, dat: 940, D: 8,
    vai: { muc: { ai: 'muctinh', x: 214, y: 940, lon: 3.6, them: ['mieng 0 cuoito 2.1 ha 3.8 ngang 5.2 meo'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p)
      p.q += 0.07 * xung(ta, 0.9, 1.1) - 0.07 * xung(ta, 2.1, 2.5)
      p.rot += -6 * xung(ta, 1.0, 2.0) + 10 * tron1((ta - 2.3) / 0.4)
      if (ta < 1.0) { p.gx = 0.9 } else if (ta < 5.2) { p.gx = 0.9; p.gy = -0.6 } else { p.gx = 0; p.gy = 0 }
      if (ta > 5.2) p.rot += 4 * S((ta - 5.2) * 2.6)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), tu = lop(x), T = tay2(x), U = tay2(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, m = mo1(ta)
        sau(mo(h, nen('#ffe6bd') + net('M-20 240H430M-20 470H430M-20 700H430M140 -20V240M300 240V470M100 470V700', '#f6d59c', 8) + san(932, '#c98f5c', '#8f5f38')))
        // Vỏ tủ và lòng tủ.
        let c = khoiW(424, 40, 532, 896, 40, '#7fb8c9', DK(10)) + khoiW(456, 72, 468, 832, 20, '#f2fbfd', DK(7))
        if (m > 0.5) c += mien('M470 86H910L846 150H534Z', '#fff6c2')
        for (const Y of [316, 590]) c += khoiW(456, Y, 468, 22, 6, '#bfe0ea', DK(5))
        c += net('M486 760H894', '#bfe0ea', 10) + net('M486 350V560M894 350V560', '#dceff4', 10)
        // Quả trứng duy nhất, đứng giữa tủ.
        const lac = 9 * S((ta - 2.5) * 9) * khoang(ta, 2.5, 3.6, 0.2), do_ = nhayDo(3.2, 7.8)(ta) > 0.5 || ta > 7.5
        if (ta > 3.0) c += cham(690, 484, f(150 * nay((ta - 3.0) / 0.35)), do_ ? '#ffd7d0' : '#fff6c2', `stroke="${do_ ? DO : '#f2a81a'}" stroke-width="14"`)
        c += ov(690, 588, 62, 12, '#cfe3ea') + G(690, 590, lac, 1, mien('M0-206C44-206 78-118 78-70C78-22 44 0 0 0C-44 0-78-22-78-70C-78-118-44-206 0-206Z', '#f6d7a8', DK(9)) + net('M-46-118Q-34-160-10-176', '#fffdf6', 13)
          + mat2(0, -92, 28, 19, { gx: ta < 2.4 ? 0 : -0.8, gy: 0.2, kieu: (ta + 1) % 2.7 < 0.13 ? 'nham' : 'tron' }) + net('M-16-52Q0-38 16-52', M.muc, 8))
        // Cửa tủ: bản lề bên phải, mở ra chỉ còn một dải hẹp.
        const rong_ = tron(532, 62, m), x0 = 956 - rong_
        c += khoiW(x0, 40, rong_, 896, tron(40, 14, m), m < 0.5 ? '#9fd0dd' : '#6aa3b5', DK(10))
        const hx = x0 + tron(46, 24, m)
        c += khoiW(hx - 13, 610, 26, 150, 13, '#fffdf6', DK(7))
        if (m < 0.4) c += mo(1 - m * 2.5, khoiW(x0 + 90, 150, rong_ - 140, 24, 12, '#c9e8ef') + cham(x0 + rong_ * 0.6, 340, 46, '#e2554a', V) + net(`M${f(x0 + rong_ * 0.6)} 294q6-24 28-28`, '#2fa85a', 12))
        tu(mo(h, c))
        const nam = tron1((ta - 0.35) / 0.45) * (1 - tron1((ta - 1.45) / 0.35))
        if (nam > 0.01) chuyen(T, Mm, p, 1, nam, [(hx + 300) / 2, 870], [Math.min(hx, 540), 696]); else thaTua(T, Mm, p, 1)
        thaTua(U, Mm, p, -1)
        const k = nay((ta - 3.3) / 0.35) * (1 + 0.1 * nhayDo(3.4, 7.8)(ta))
        o_(mo(h, G(690, 204, 0, k, cham(0, 0, 74, DO, 'stroke="#fffdf6" stroke-width="11"') + so(0, 0, '1', 100, '#fffdf6'))))
      }
    },
  }

  /* ================= 仅: đang gọi điện, pin chỉ còn 1% ================= */
  /* 0.3 gọi thong thả · 1.4 pin kêu, đỏ · 1.7–8 mực cuống, nói liến thoắng. */
  const NOI = ['mieng 0 cuoi 0.5 ha 0.8 cuoi 1.4 ha', ...Array.from({ length: 16 }, (_, i) => `${(1.8 + i * 0.38).toFixed(2)} ${i % 2 ? 'ha' : 'ngang'}`)].join(' ')
  CANH.仅 = {
    lon: 1, dat: 944, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 250, y: 944, lon: 3.8, them: [NOI] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p)
      const c = tron1((ta - 1.6) / 0.3)
      p.gx = 0.9; p.gy = -0.3
      p.dx += 2.2 * c * S(ta * 21); p.q += 0.06 * c * S(ta * 13); p.rot += 4 + 5 * c * S(ta * 7)
      if (ta > 1.4 && ta < 1.8) { p.gy = -0.8 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), may = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = tron1((ta - 1.6) / 0.3), bao = ta > 1.3, do_ = bao && nhayDo(1.4, 7.9)(ta) > 0.4
        sau(mo(h, nen('#d8e8f6') + san(940, '#b8a48c', '#8a7660')))
        let m = khoiW(530, 800, 450, 36, 14, '#a86a40', DK(7)) + khoiW(570, 834, 30, 110, 6, '#7a4a2a') + khoiW(910, 834, 30, 110, 6, '#7a4a2a')
        m += khoiW(556, 60, 396, 742, 60, '#33343a', 'stroke="#fffdf6" stroke-width="11"') + khoiW(578, 100, 352, 662, 34, do_ ? '#ffe0da' : '#f4f8fb') + khoiW(704, 76, 100, 14, 7, '#6b7385')
        // Pin gần cạn.
        const rung_ = 7 * S(ta * 38) * khoang(ta, 1.3, 2.1, 0.1)
        m += G(754 + rung_, 270, 0, 1 + (do_ ? 0.06 : 0), khoiW(-138, -82, 250, 164, 28, '#fffdf6', `stroke="${bao ? DO : M.muc}" stroke-width="20"`) + khoiW(120, -34, 30, 68, 10, bao ? DO : M.muc) + khoiW(-112, -56, 24, 112, 8, bao ? DO : '#2fa85a'))
        m += so(754, 476, '1%', 168, bao ? DO : M.muc)
        // Đang trong cuộc gọi.
        for (let i = 0; i < 7; i++) { const c2 = 18 + 52 * Math.abs(S(ta * 9 + i * 1.3)); m += khoiW(652 + i * 32, 610 - c2 / 2, 18, c2, 9, '#2fa85a') }
        m += cham(754, 706, 40, DO) + net('M734 712Q754 696 774 712', '#fffdf6', 13)
        may(mo(h, m))
        for (const b of [-1, 1]) {
          const lac = 26 * S(ta * 11 + (b > 0 ? 0 : 2.4)), [bx, by] = Mm.raSan(p, [0, 0])
          if (c > 0.01) chuyen(T[(b + 1) / 2], Mm, p, b, c, [bx + b * 190, by - 84], [bx + b * 172 + lac * 0.6, by - 226 + lac]); else thaTua(T[(b + 1) / 2], Mm, p, b)
        }
        let o = ''
        const nhip_ = c > 0.5 ? 0.42 : 1.1
        for (let i = 0; i < 2; i++) {
          const u = ((ta - 0.4) / nhip_ + i / 2) % 1; if (ta < 0.4) continue
          const X = tron(220, 430, u), Y = tron(400, 320, u) + (i ? 60 : -60)
          o += mo(S(PI * u) * 2.6, G(X, Y, 0, 0.85 + 0.5 * u, khoiW(-74, -44, 148, 88, 40, '#fffdf6', DK(9)) + net('M-46 0q12-22 23 0t23 0t23 0t23 0', M.muc, 10)))
        }
        if (c > 0.5) for (let i = 0; i < 3; i++) { const u = (ta * 1.5 + i / 3) % 1, b = i === 1 ? 1 : -1, X = 250 + b * (132 + 50 * u) + (i === 2 ? 30 : 0), Y = 560 + i * 26 + 70 * u * u - 40 * u; o += mo(S(PI * u), mien(`M${f(X)} ${f(Y - 22)}C${f(X + 20)} ${f(Y + 4)} ${f(X + 14)} ${f(Y + 18)} ${f(X)} ${f(Y + 18)}C${f(X - 14)} ${f(Y + 18)} ${f(X - 20)} ${f(Y + 4)} ${f(X)} ${f(Y - 22)}Z`, '#4aa8e0', DK(5))) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 唯: cả đàn cừu trắng, duy nhất một con đen ================= */
  /* 0.2–2.4 đàn cừu tràn vào, con đen đi giữa · 3.0–8 con đen nháy đỏ, có mũi tên chỉ xuống. */
  const CUU_D = 'M-52-22C-84-18-94-46-78-60C-92-84-66-106-46-98C-40-124-4-128 8-110C28-130 62-116 62-94C88-94 98-66 84-52C96-34 78-14 58-20C48-4 22-4 12-14C0-2-24-4-30-14C-38-8-48-12-52-22Z'
  /** Một con cừu chân chạm (x, y); lat = -1 quay mặt sang phải; di 0…1 đang bước. */
  const cuu1 = (x, y, k, lat, di, t, { than = '#fffdf6', mat_ = '#8a7264', vien = M.muc, mr = 8.5, lech = 0, them = '' } = {}) => {
    const nhun = -9 * di * Math.abs(S(t * 9 + lech))
    let chan_ = ''
    ;[-40, -18, 30, 52].forEach((X, i) => { const a = di * 9 * S(t * 9 + lech + (i % 2) * PI); chan_ += `M${X} -26L${f(X + a)} -2` })
    const dau = mien('M-78-80L-98-84Q-106-70-86-68ZM-34-80L-14-84Q-6-70-26-68Z', mat_, DK(3)) + mien('M-56-94C-34-94-32-66-40-52C-46-40-66-40-72-52C-80-66-78-94-56-94Z', mat_, DK(4)) + mien('M-76-82C-86-92-74-104-66-98C-62-108-46-107-44-98C-34-103-26-91-36-83C-42-76-52-78-56-82C-62-76-72-76-76-82Z', than, DK(3))
      + mat2(-56, -68, 11, mr, { gx: lat * 0.3, kieu: (t + lech) % 2.7 < 0.13 ? 'nham' : 'tron' }) + net('M-62-52Q-56-47-50-52', M.muc, 3.5)
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${r2(k * lat)} ${r2(k)})">${ov(0, 0, 74, 9, '#000', 'opacity="0.18"')}${net(chan_, M.muc, 11)}<g transform="translate(0 ${f(nhun)})">${them}${mien(CUU_D, than, `stroke="${vien}" stroke-width="5" stroke-linejoin="round"`)}${net('M-20-74q12-12 24 0M26-52q12-12 24 0', vien === M.muc ? '#cfc6b4' : '#7c7276', 6)}${dau}</g></g>`
  }
  const DAN = [[150, 350, -1], [392, 334, -1], [632, 350, -1], [874, 334, -1], [128, 660, -1], [896, 660, 1], [150, 922, 1], [394, 940, 1], [634, 922, 1], [874, 940, 1]]
  NHAN_VAT.cuuden51c = vat51c('Cừu đen', 196, 126, CUU_D, '#332e31')
  const xDen = (ta) => tron(230, 512, tron1((ta - 0.6) / 2.0))
  CANH.唯 = {
    lon: 1, dat: 960, D: 8.2,
    vai: { den: { ai: 'cuuden51c', x: 512, y: 690, lon: 1.85 } }, dien: [],
    sua(the, ta, vai) { const p = the.den; p.dat = 0; toiCho(p, vai.den.m, xDen(ta), 690) },
    dung(x) {
      const sau = lop(x, x.sau), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        sau(mo(h, nen('#c8ecd0') + mien('M-20 200Q240 90 520 190T1044 160V1060H-20Z', '#a5d98f') + net('M60 470l8-26 8 26M300 496l8-26 8 26M720 480l8-26 8 26M940 500l8-26 8 26M300 780l8-26 8 26M760 770l8-26 8 26', '#6fae5c', 7)))
        let o = ''
        const den = nhayDo(3.0, 7.9)(ta) > 0.5 || ta > 7.6, sang = ta > 2.9
        const con_ = (X, Y, lat, i, k) => { const u = tron1((ta - 0.15 - (i % 4) * 0.12 - (i === 4 ? 1.0 : 0)) / 1.9), xx = X + (1 - u) * lat * 1150; return cuu1(xx, Y, k, lat, u < 1 ? 1 : 0.12, ta, { lech: i * 1.7 }) }
        DAN.slice(0, 6).forEach(([X, Y, lat], i) => { o += con_(X, Y, lat, i, i < 4 ? 1.02 : 1.08) })
        // Con cừu đen.
        const u = tron1((ta - 0.6) / 2.0), xd = xDen(ta), phong = 1 + 0.07 * xung(ta, 2.9, 3.2)
        if (sang) o += ov(xd, 560, 214 * nay((ta - 2.9) / 0.35), 176 * nay((ta - 2.9) / 0.35), den ? '#ffd2c8' : '#fff2b8', `stroke="${den ? DO : '#f2a81a'}" stroke-width="14"`)
        o += cuu1(xd, 690, 1.85 * phong, -1, u > 0 && u < 1 ? 1 : 0.1, ta, { than: den ? '#5a1c1c' : '#332e31', mat_: '#57504f', vien: den ? DO : '#fffdf6', mr: 11.5 })
        DAN.slice(6).forEach(([X, Y, lat], i) => { o += con_(X, Y, lat, i + 6, 1.08) })
        const k = nay((ta - 3.1) / 0.3), y = 352 + 16 * Math.abs(S(ta * 5))
        o += G(512, y, 0, k, muiTen('M0-66V30M-34 0L0 36L34 0', DO, 26))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 每: bảy ô lịch, ô nào cũng được tưới một lần ================= */
  /* Mỗi 0.7 s tưới một ô (1 → 7), ô tưới xong sáng và nở hoa · 5.8–8.6 cả bảy cùng nháy, đủ 7 ✓. */
  const O7 = [[132, 800], [132, 536], [270, 252], [512, 172], [754, 252], [892, 536], [892, 800]], tTuoi = (i) => 0.6 + i * 0.72
  const oLich = (X, Y, i, ta) => {
    const uot = tron1((ta - tTuoi(i) - 0.38) / 0.3), chop_ = nhayDo(5.9, 8.3)(ta), do_ = chop_ > 0.5 || ta > 8.0, lon_ = 1 + 0.12 * xung(ta, tTuoi(i) + 0.4, tTuoi(i) + 0.75) + (ta > 5.9 ? 0.04 * chop_ : 0)
    const cao = tron(30, 66, uot)
    let s = khoiW(-98, -116, 196, 232, 24, uot > 0.5 ? '#fff0a0' : '#fffdf6', DK(9)) + mien('M-98-60V-92Q-98-116-74-116H74Q98-116 98-92V-60Z', uot > 0.5 && do_ ? DO : uot > 0.5 ? XANH : '#8d93a6', DK(8)) + so(0, -88, i + 1, 46, '#fffdf6')
    s += net(`M0 40V${f(40 - cao)}`, uot > 0.5 ? '#2f8f4a' : '#8a8f4a', 10) + mien(`M0 ${f(40 - cao * 0.55)}q-30-4-38-24q28-6 38 24ZM0 ${f(40 - cao * 0.55)}q30-4 38-24q-28-6-38 24Z`, uot > 0.5 ? '#3fae5a' : '#a4a862')
    if (uot > 0.02) { const k = nay((ta - tTuoi(i) - 0.5) / 0.35); s += G(0, 40 - cao - 6, ta * 20, k, [0, 1, 2, 3, 4].map((j) => cham(f(C(j * 2 * PI / 5) * 22), f(S(j * 2 * PI / 5) * 22), 17, '#f6829e', DK(3))).join('') + cham(0, 0, 14, '#ffd438', DK(3))) }
    s += mien('M-46 40H46L34 100H-34Z', '#c8693c', DK(7)) + khoiW(-54, 30, 108, 22, 8, '#e08a52', DK(6))
    return G(X, Y, 0, lon_, s)
  }
  const luot = (ta) => Math.max(0, Math.min(6, Math.floor((ta - tTuoi(0) + 0.22) / 0.72)))
  /** Bên cầm bình: -1 trái, 1 phải. */
  const benBinh = (i) => (i <= 2 ? -1 : 1)
  CANH.每 = {
    lon: 1, dat: 968, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 512, y: 968, lon: 3.45, them: ['mieng 0 cuoi 5.7 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p)
      const i = luot(ta), t0 = tTuoi(i), xong = ta > 5.6
      if (!xong) { const [X, Y] = O7[i]; p.gx = (X - 512) / 390; p.gy = Y < 400 ? -1 : -0.2; p.rot += (X - 512) / 60; if (ta > t0 - 0.22) { p.dy -= 16 * xung(ta, t0 - 0.22, t0 + 0.06); p.q += 0.1 * xung(ta, t0 + 0.04, t0 + 0.18) } }
      else { p.mat = 'vui'; p.dy -= 14 * Math.abs(S((ta - 5.6) * 4.2)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), lich = lop(x, x.sau), nuoc = lop(x), T = [tay2(x), tay2(x)], binh = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, i = luot(ta), b = benBinh(i), xong = ta > 5.6
        sau(mo(h, nen('#d5ecfa') + san(962, '#b9d58e', '#7fa257')))
        lich(mo(h, O7.map(([X, Y], j) => oLich(X, Y, j, ta)).join('')))
        const [bx, by] = Mm.raSan(p, [0, 0]), X = bx + b * 196, Y = by - 232
        for (const c of [-1, 1]) { const T_ = T[(c + 1) / 2]; if (c === b && !xong) chuyen(T_, Mm, p, c, tron1(ta / 0.35), [bx + c * 168, by - 90], [X - c * 16, Y + 40]); else if (xong) chuyen(T_, Mm, p, c, tron1((ta - 5.6) / 0.35), [bx + c * 150, by - 66], [bx + c * 214, by - 196 + 18 * S(ta * 8)]); else thaTua(T_, Mm, p, c) }
        if (xong) { nuoc(''); binh(''); return }
        const [tx, ty] = O7[i], dich = [tx, ty - 14], xa = dich[0] - X, goc_ = (xa < 0 ? -1 : 1)
        const mui = [X + goc_ * 92, Y - 34], u = kep((ta - tTuoi(i)) / 0.3), tat = kep((tTuoi(i) + 0.62 - ta) / 0.14)
        let w = ''
        if (u > 0.02 && tat > 0.02) {
          const gi = [(mui[0] + dich[0]) / 2 - (i === 3 ? 0 : b * 90), Math.max(30, Math.min(mui[1], dich[1]) - 130)]
          const q1 = tron2(mui, gi, u), q2 = tron2(q1, tron2(gi, dich, u), u), d = `M${f(mui[0])} ${f(mui[1])}Q${f(q1[0])} ${f(q1[1])} ${f(q2[0])} ${f(q2[1])}`
          w = mo(tat, net(d, '#fffdf6', 26) + `<path d="${d}" fill="none" stroke="#3d9be0" stroke-width="15" stroke-linecap="round" stroke-dasharray="34 20" stroke-dashoffset="${f(-ta * 260)}"/>`)
          if (u > 0.95) for (const [dx, dy] of [[-40, -18], [0, -40], [40, -18]]) w += mo(tat, cham(dich[0] + dx, dich[1] + dy, 9, '#3d9be0', V))
        }
        nuoc(mo(h, w))
        binh(mo(h, G(X, Y, 0, 1, `<g transform="scale(${goc_} 1)">` + net('M-44-16C-86-30-86 40-42 30', '#2c6f96', 14) + mien('M20-14L86-46L98-26L34 24Z', '#3d8fbf', DK(6)) + ov(92, -36, 10, 18, '#2c6f96', `transform="rotate(34 92 -36)"`) + khoiW(-52, -38, 100, 82, 18, '#4aa8d8', DK(8)) + net('M-32-14H26', '#bfe6f6', 10) + '</g>') + cuon(X - b * 16, Y + 40, 0, Mm, 0.85)))
      }
    },
  }

  /* ================= 各: bốn mực cùng bàn, mỗi con một món khác hẳn ================= */
  /* Từng món được khoanh: 1.0 mì · 1.9 cơm · 2.8 bánh bao · 3.7 sủi cảo · 4.8–8 cả bốn cùng ăn, bốn vòng nháy đỏ. */
  const XK = [134, 386, 638, 890], tMon = (i) => 0.9 + i * 0.9
  const batDay = (mau, vien_) => mien('M-108-40H108C104 30 66 68 34 68H-34C-66 68-104 30-108-40Z', mau, DK(8)) + net('M-94-4H94', vien_, 11)
  const banhBao = (x, y, k) => G(x, y, 0, k, mien('M-52 30C-62-6-30-40 0-48C30-40 62-6 52 30Q0 48-52 30Z', '#fffdf6', DK(7)) + net('M0-46Q-4-24-24-10M0-46Q4-22 2-6M0-46Q12-26 28-14', '#b59a78', 6) + cham(0, -48, 9, '#fffdf6', DK(5)))
  const suiCao1 = (x, y, g, k) => G(x, y, g, k, mien('M-50 14C-46-20-24-34 0-34C24-34 46-20 50 14Q0 30-50 14Z', '#fbe9bd', DK(6)) + net('M-32-14q8 12 16-4q8 14 16-2q8 14 16 2q6 12 14 4', '#c79a4e', 6))
  const MON = [
    (ta) => { let s = ''; for (let i = 0; i < 3; i++) s += net(`M-84 ${-44 - i * 2}q22-${34 + i * 8} 44 0t44 0t44 0t36 0`, i === 1 ? '#f7d35c' : '#f2b92e', 13); return s + batDay('#d8453a', '#fffdf6') + net('M-74-52q20-30 40 0t40 0t40 0t30-4', '#f7d35c', 12) + cham(56, -54, 18, '#fffdf6', DK(4)) + cham(56, -54, 8, '#f29a1f') + net('M-52-62l18-14M-20-70l10-18', '#2fa85a', 11) },
    () => mien('M-96-40C-96-100-50-128 0-128C50-128 96-100 96-40Z', '#fffdf6', DK(7)) + net('M-56-72l10-6M-18-94l12 2M30-90l8 8M54-62l12 4M-30-58l10 6M10-64l12-4M-4-112l10 4', '#b9b09c', 7) + batDay('#2f78b5', '#fffdf6'),
    () => mien('M-112-6H112V54Q0 86-112 54Z', '#d2a35c', DK(8)) + ov(0, -6, 112, 30, '#9c6f35', DK(8)) + banhBao(-52, -36, 1) + banhBao(52, -36, 1) + banhBao(0, -4, 1.08) + mien('M-112 22Q0 58 112 22V54Q0 86-112 54Z', '#e0b670', DK(8)) + net('M-70 40V68M-24 50V78M24 50V78M70 40V68', '#9c6f35', 7),
    () => ov(0, 26, 118, 50, '#e8f2f8', DK(8)) + ov(0, 20, 92, 34, '#cfe2ee') + suiCao1(-48, -8, -14, 1.05) + suiCao1(50, -8, 14, 1.05) + suiCao1(-24, 34, -8, 1.1) + suiCao1(56, 38, 12, 0.95),
  ]
  CANH.各 = {
    lon: 1, dat: 960, D: 8.2,
    vai: Object.fromEntries(XK.map((x, i) => ['k' + i, { ai: 'muctinh', x, y: 772, lon: 3.05, them: [`mieng 0 cuoi ${tMon(i).toFixed(1)} ha ${(tMon(i) + 0.45).toFixed(2)} cuoito ${(tMon(i) + 1.1).toFixed(2)} cuoi 4.9 cuoito`] }])),
    dien: [],
    sua(the, ta) {
      XK.forEach((x, i) => {
        const p = the['k' + i]; anTay(p); p.dat = 0
        const an = khoang(ta, tMon(i), tMon(i) + 0.95, 0.25)
        p.q += 0.07 * an * S((ta - tMon(i)) * 16); p.gy = an > 0.3 ? 0.9 : 0.2
        if (ta > tMon(i) + 0.5 && ta < tMon(i) + 1.1) p.mat = 'vui'
        if (ta > 4.9) { p.q += 0.05 * S(ta * 9 + i * 1.6); p.mat = (ta + i * 0.3) % 1.4 < 0.7 ? 'vui' : 'tron'; p.gy = 0.9 }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ao = XK.map(() => lop(x)), ban = lop(x), T = XK.map(() => tay2(x)), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        let s = nen('#ffe0b8')
        for (const X of [128, 384, 640, 896]) s += net(`M${X} -20V176`, '#8a3b2e', 8) + ov(X, 230, 66, 60, '#e2554a', VT) + khoiW(X - 32, 164, 64, 16, 6, '#8a3b2e') + khoiW(X - 32, 282, 64, 16, 6, '#8a3b2e') + net(`M${X} 298V340`, '#f2b22e', 12)
        s += san(980, '#a9764c', '#7a5230')
        sau(mo(h, s))
        let b = khoiW(14, 718, 996, 250, 30, '#a86a40', 'stroke="#fffdf6" stroke-width="9"') + net('M40 752H984', '#c4895a', 12)
        const nhay_ = nhayDo(4.9, 8)(ta)
        XK.forEach((X, i) => {
          const chon = ta > tMon(i), do_ = ta > 4.9 ? nhay_ > 0.5 || ta > 7.7 : ta < tMon(i) + 0.95
          if (chon) b += ov(X, 864, 122 * nay((ta - tMon(i)) / 0.3), 100 * nay((ta - tMon(i)) / 0.3), do_ ? '#ffe9a8' : '#d99a68', `stroke="${do_ ? DO : '#7a4a2a'}" stroke-width="${do_ ? 12 : 6}"`)
          b += G(X, 866, 0, 1 + 0.08 * xung(ta, tMon(i), tMon(i) + 0.35), MON[i](ta))
        })
        ban(mo(h, b))
        XK.forEach((X, i) => {
          const p = the['k' + i], m = x.vai['k' + i].m
          ao[i](mo(h, aoMau(m, p, ['#e8873a', '#8a5ab5', '#2fa85a', '#c2477a'][i])))
          const an = ta > tMon(i) && (ta < tMon(i) + 0.8 || ta > 4.9), u = ((ta - tMon(i)) / 0.8) % 1
          if (an) chuyen(T[i], m, p, 1, 1, [X + 132, 718], [X + 18 * (1 - u) + 84, tron(770, 668, u) - 34]); else T[i](m, p, [0, 0], [0, 0], [0, 0], 0)
        })
        let o = ''
        XK.forEach((X, i) => {
          const u = ((ta - tMon(i)) / 0.8) % 1, an = ta > tMon(i) && (ta < tMon(i) + 0.8 || ta > 4.9)
          if (!an) return
          const Y = tron(770, 668, u), xx = X + 18 * (1 - u)
          const mieng_ = [() => net(`M${f(xx - 8)} ${f(Y)}q-12 24 2 44t-2 44M${f(xx + 12)} ${f(Y)}q12 24-2 44t2 44`, '#f2b92e', 10), () => cham(f(xx), f(Y), 24, '#fffdf6', DK(6)), () => banhBao(xx, Y, 0.62), () => suiCao1(xx, Y, -12, 0.7)][i]
          o += mo(kep((1 - u) * 5), mieng_() + net(`M${f(xx + 14)} ${f(Y - 4)}L${f(xx + 88)} ${f(Y - 46)}M${f(xx + 20)} ${f(Y + 12)}L${f(xx + 96)} ${f(Y - 22)}`, '#6b4020', 10))
        })
        o_(mo(h, o))
      }
    },
  }

  /* ================= 共: mưa, hai mực chung đúng một cái ô, nép sát ================= */
  /* 0.2 một mực che ô, bạn ướt · 1.0–2.0 bạn chạy vào · 2.2 nép sát · 3.0–8 hai đứa đi chung, viền ô nháy đỏ. */
  const OX = 500, ORX = 350, ODINH = 190, OVANH = 452
  const yO = (X) => { const u = (X - OX) / ORX; return Math.abs(u) >= 1 ? 2000 : OVANH - (OVANH - ODINH) * Math.sqrt(1 - u * u) }
  CANH.共 = {
    lon: 1, dat: 946, D: 8,
    vai: { muc: { ai: 'muctinh', x: 394, y: 946, lon: 3.5, them: ['mieng 0 cuoi 0.8 ha 2.2 cuoito'] }, ban: { ai: 'muctinh', x: 850, y: 946, lon: 3.2, them: ['aomau nghe', 'mieng 0 ha 1.6 cuoi 2.4 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.ban; anTay(p); anTay(q)
      const u = tron1((ta - 1.0) / 1.0), ap = tron1((ta - 2.1) / 0.4)
      toiCho(q, vai.ban.m, tron(850, 648, u), 946 - 60 * S(PI * u))
      if (ta < 1.0) { q.q += 0.08 * S(ta * 22); q.mat = 'chat'; p.gx = 0.9 } else if (ta < 2.1) { p.gx = 0.9; q.gx = -0.9; q.rot -= 8 * S(PI * u) }
      p.rot += 7 * ap; q.rot += -7 * ap
      if (ta > 2.5) { p.mat = q.mat = 'vui'; const n = Math.abs(S((ta - 2.5) * 3.4)); p.dy -= 6 * n; q.dy -= 6 * n }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), ao_ = lop(x), o_ = lop(x), T = [tay2(x), tay2(x)], B = [tay2(x), tay2(x)], tay_ = lop(x), mua = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ban
        let s = nen('#8497b8') + ov(120, 70, 190, 80, '#6d7f9f') + ov(520, 40, 260, 70, '#6d7f9f') + ov(920, 90, 200, 90, '#6d7f9f') + san(930, '#5d6b86', '#46526b')
        s += ov(850, 986, 120, 18, '#8fa4c6') + ov(150, 992, 110, 16, '#8fa4c6')
        sau(mo(h, s))
        ao_(mo(h, aoMau(Mm, p, '#e2557a')))
        const nhun = -5 * (ta > 2.5 ? Math.abs(S((ta - 2.5) * 3.4)) : 0), do_ = nhayDo(2.6, 7.8)(ta) > 0.5 || ta > 7.5
        // Ô: cán nằm giữa hai đứa.
        let o = net(`M${OX} ${ODINH - 26}V840`, '#fffdf6', 34) + net(`M${OX} ${ODINH - 26}V840`, '#6b4020', 20)
        const vanh = `M${OX - ORX} ${OVANH}` + [1, 2, 3, 4, 5].map((i) => `Q${OX - ORX + (i - 0.5) * 140} ${OVANH - 62} ${OX - ORX + i * 140} ${OVANH}`).join('')
        const vom = `C${OX + ORX} ${ODINH + 90} ${OX + 190} ${ODINH} ${OX} ${ODINH}C${OX - 190} ${ODINH} ${OX - ORX} ${ODINH + 90} ${OX - ORX} ${OVANH}Z`
        o += mien(vanh + vom, '#f2b22e', `stroke="#fffdf6" stroke-width="10" stroke-linejoin="round"`) + mien(`M${OX} ${ODINH}Q${OX - 150} ${ODINH + 90} ${OX - 210} ${OVANH}Q${OX - 140} ${OVANH - 62} ${OX - 70} ${OVANH}Q${OX - 70} ${ODINH + 100} ${OX} ${ODINH}ZM${OX} ${ODINH}Q${OX + 70} ${ODINH + 100} ${OX + 70} ${OVANH}Q${OX + 140} ${OVANH - 62} ${OX + 210} ${OVANH}Q${OX + 150} ${ODINH + 90} ${OX} ${ODINH}Z`, '#f8d477')
        o += net(vanh, do_ ? DO : '#b9781a', 17)
        o_(mo(h, `<g transform="translate(0 ${f(nhun)})">${o}</g>`))
        chuyen(T[1], Mm, p, 1, 1, [OX - 20, 880], [OX - 2, 790 + nhun]); thaTua(T[0], Mm, p, -1)
        const cam_ = tron1((ta - 2.1) / 0.35)
        thaTua(B[0], Mb, q, -1, cam_ > 0.9 ? 0.75 : 1)
        thaTua(B[1], Mb, q, 1)
        tay_(mo(h, cuon(OX, 790 + nhun, -10, Mm, 0.85)))
        // Mưa: hạt nào rơi vào vòm ô thì dừng ở mặt ô, không lọt xuống dưới.
        let r = '', ban_ = ''
        for (let i = 0; i < 64; i++) {
          const X = 30 + ((i * 397) % 964), cham_ = yO(X), Y = (((ta * 1.05 + i * 0.6180339) % 1) * 1120) - 80, day = 955 + (i % 5) * 10
          const chan_ = cham_ < 1000 ? cham_ - 34 : day
          if (Y < chan_) r += `M${f(X)} ${f(Y)}l-7 36`
          if (cham_ < 1000 && Y - cham_ < 56 && Y >= cham_ - 34) ban_ += `M${f(X - 8)} ${f(cham_ - 4)}l-14-14M${f(X + 4)} ${f(cham_ - 4)}l14-14`
          else if (cham_ >= 1000 && Y >= day && Y < day + 70) ban_ += `M${f(X - 20)} ${day}q14-14 34 0`
        }
        // Hạt dội trên đầu bạn khi còn đứng ngoài ô.
        if (ta < 1.3) { const [bx, by] = Mb.raSan(q, [0, -128]); for (let i = 0; i < 3; i++) { const u = (ta * 2.2 + i / 3) % 1; ban_ += `M${f(bx - 40 - 30 * u + i * 34)} ${f(by - 6 - 26 * S(PI * u))}l-6-14M${f(bx + 10 + i * 20 + 30 * u)} ${f(by + 4 - 26 * S(PI * u))}l6-14` } }
        mua(mo(h, net(r, '#dbe8ff', 7) + net(ban_, '#fffdf6', 7)))
      }
    },
  }

  /* ================= 另: nhặt viên kẹo xanh ra khỏi đĩa kẹo đỏ, đặt sang đĩa khác ================= */
  /* 0.6 chạm viên xanh · 1.4 nhấc · 2.0–3.2 nhảy sang phải · 3.4–4.1 đặt xuống đĩa riêng · 4.4–8 đĩa mới nháy đỏ. */
  const keo1 = (x, y, k, mau, g = 0, them = '') => G(x, y, g, k, mien('M-34 0L-74-28Q-66 0-74 28ZM34 0L74-28Q66 0 74 28Z', mau, DK(7)) + cham(0, 0, 42, mau, DK(8)) + net('M-22-18Q-10-30 6-30', '#fffdf6', 9) + them)
  const KD = [[120, 838, -20], [196, 850, 12], [278, 854, -8], [352, 846, 18], [146, 806, 15], [232, 812, -18], [316, 808, 8], [190, 772, -6], [272, 774, 22], [94, 814, 30]]
  const P1 = [456, 812], P2 = [812, 852]
  const viTriKeo = (ta) => {
    if (ta < 1.4) return P1
    if (ta < 2.0) return tron2(P1, [528, 600], tron1((ta - 1.4) / 0.55))
    if (ta < 3.3) { const u = tron1((ta - 2.0) / 1.2); return [tron(528, 832, u), 600 - 50 * S(PI * u)] }
    return tron2([832, 600], P2, tron1((ta - 3.4) / 0.6))
  }
  CANH.另 = {
    lon: 1, dat: 960, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 318, y: 790, lon: 3.9, them: ['mieng 0 cuoi 1.3 ha 2.0 cuoi 4.3 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p); p.dat = 0
      const u = tron1((ta - 2.0) / 1.2)
      toiCho(p, vai.muc.m, tron(318, 626, u), 790 - 90 * S(PI * u))
      p.q += 0.09 * xung(ta, 0.6, 1.0) + 0.1 * xung(ta, 1.8, 2.1) + 0.1 * xung(ta, 3.1, 3.4)
      if (ta < 4.3) { const [X, Y] = viTriKeo(ta); p.gx = kep((X - (318 + 308 * u)) / 160, -1, 1); p.gy = Y > 720 ? 0.9 : -0.2 } else { p.mat = 'vui'; p.rot += 4 * S((ta - 4.3) * 4) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, nen('#d6efdc') + khoiW(-20, 130, 1044, 22, 0, '#b9ddc4') + khoiW(-20, 200, 1044, 22, 0, '#b9ddc4') + san(972, '#c9a57a', '#96734c')))
        const do_ = nhayDo(4.4, 8)(ta) > 0.5 || ta > 7.7
        let b = khoiW(20, 752, 984, 250, 26, '#a86a40', 'stroke="#fffdf6" stroke-width="9"') + net('M46 946H978M46 778H978', '#c4895a', 12)
        b += ov(232, 852, 208, 62, '#fffdf6', DK(9)) + ov(232, 846, 168, 44, '#e3eef3')
        b += ov(P2[0], 874, 160, 54, do_ ? '#ffd7d0' : '#fffdf6', `stroke="${do_ ? DO : M.muc}" stroke-width="${do_ ? 15 : 9}"`) + ov(P2[0], 868, 122, 36, do_ ? '#fff0ec' : '#e3eef3')
        for (const [X, Y, g] of [...KD].sort((a, c) => a[1] - c[1])) b += keo1(X, Y, 0.92, '#e2453a', g)
        ban(mo(h, b))
        const [kx, ky] = viTriKeo(ta), cam_ = tron1((ta - 0.45) / 0.4) * (1 - tron1((ta - 4.15) / 0.35))
        const [bx, by] = Mm.raSan(p, [0, 0])
        if (cam_ > 0.01) chuyen(T[1], Mm, p, 1, cam_, [Math.max(bx + 140, (bx + kx) / 2 + 40), Math.min(by - 70, (by + ky) / 2 - 20)], [kx + (ta < 1.0 ? 0 : -22), ky - 34]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = keo1(kx, ky, 1.08 + 0.1 * xung(ta, 4.0, 4.3), '#2fb45e', 4 * S(ta * 3), mat2(0, 0, 17, 13, { gy: 0.2, kieu: ta > 4.3 && do_ ? 'vui' : (ta % 2.7 < 0.13 ? 'nham' : 'tron') }) + net('M-10 20Q0 28 10 20', M.muc, 6))
        if (ta > 4.3) o += chumSao([[P2[0] - 120, 760, 30], [P2[0] + 112, 744, 36], [P2[0] + 6, 704, 26]], ta, nay((ta - 4.3) / 0.4), do_ ? DO : '#f2a81a')
        if (ta > 0.8 && ta < 1.5) o += net(`M${P1[0] - 66} ${P1[1] - 46}l-22-22M${P1[0] + 66} ${P1[1] - 46}l22-22M${P1[0]} ${P1[1] - 62}v-26`, DO, 11)
        o_(mo(h, o))
      }
    },
  }
}
