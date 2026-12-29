/* CHỮ TRỪU TƯỢNG · 51. Trợ từ, từ nối, từ bổ nghĩa   (giao-viec-23.md)
   Mẻ 2: 吗 呢 吧 啊 呀 么 什 何 怎 几. */
{
  const { goc } = DO_CANH, { E, hop, xung, rung } = DO_CANH.tien, { so } = DO_CANH.dt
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
  const vat51b = (ten, w, h, D, mau) => vat(ten, w, h, D, { x: 0, y: -h / 2, to: 0 }, () => [], { mau: { mau } })

  const tim = (x, y, k, mau = '#e2486a') => (k <= 0.02 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0 34C-52 0-44-40-22-40C-8-40 0-28 0-20C0-28 8-40 22-40C44-40 52 0 0 34Z" fill="${mau}" stroke="#fffdf6" stroke-width="7"/>`)
  /* ---------- Dấu "?" dùng chung: móc ở trên, chấm ở dưới, cùng một trục ---------- */
  const D_MOC = 'M-56 -58C-60 -104 -28 -122 4 -122C42 -122 62 -98 60 -68C58 -30 4 -34 2 18'
  const hoiMoc = (x, y, k, mau, g = 0) => G(x, y, g, k, net(D_MOC, '#fffdf6', 72) + net(D_MOC, mau, 46))
  const hoiCham = (x, y, k, mau) => G(x, y, 0, k, cham(2, 84, 30, mau, 'stroke="#fffdf6" stroke-width="13"'))
  /** Cả dấu; hep < 1 là đang xoay quanh trục đứng. */
  const hoi = (x, y, k, mau, g = 0, hep = 1) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k * hep)} ${r2(k)})">${net(D_MOC, '#fffdf6', 72)}${cham(2, 84, 36, '#fffdf6')}${net(D_MOC, mau, 46)}${cham(2, 84, 30, mau)}</g>`)
  const DO_HOI = '#e2231a', DO_NHAT = '#c93a2e'
  const mauHoi = (t, a, b = 9) => (nhayDo(a, b)(t) > 0.5 || t > 7.3 ? DO_HOI : DO_NHAT)
  const aoMau = (m, p, mau) => theo(m, p, mien(AO, mau, V) + net('M-27-19Q0-13 27-19', '#fffdf6', 3))
  const san = (y, mau, vien) => khoiW(-20, y, 1044, 1060 - y, 0, mau) + net(`M-20 ${y}H1044`, vien, 11)
  const bongThoai = (x, y, w, h, k, ruot, [dx, dy]) => G(x, y, 0, k, `<path d="M${f(dx * 0.25 - 46)} ${f(dy * 0.4)}L${dx} ${dy}L${f(dx * 0.25 + 46)} ${f(dy * 0.4)}Z" fill="#fffdf6" stroke="${M.muc}" stroke-width="10" stroke-linejoin="round"/>` + mien(hopTron(-w / 2, -h / 2, w / 2, h / 2, Math.min(w, h) * 0.3), '#fffdf6', `stroke="${M.muc}" stroke-width="10"`) + `<path d="M${f(dx * 0.25 - 40)} ${f(dy * 0.4)}L${f(dx * 0.6)} ${f(dy * 0.75)}L${f(dx * 0.25 + 40)} ${f(dy * 0.4)}Z" fill="#fffdf6"/>` + ruot)

  /* ================= 吗: mời trà, "?" và hai ô ✓ ✗ còn trống ================= */
  /* 0.3–1.1 chìa cốc trà · 1.3 bong bóng "?" · 1.8 ô ✓ · 2.3 ô ✗ · 2.6–7.8 "?" nháy đỏ, chờ bạn chọn: chưa ô nào được chọn. */
  CANH.吗 = {
    lon: 1, dat: 936, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 236, y: 936, lon: 3.6, them: ['mieng 0 cuoi 1.3 cuoito 3.0 cuoi'] }, ban: { ai: 'muctinh', x: 820, y: 936, lon: 3, them: ['mieng 0 cuoi 1.4 o 3.0 ngang 6.0 o'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, q = the.ban; anTay(p); anTay(q)
      p.rot += 7 * tron1((ta - 0.4) / 0.5); p.gx = 0.9; p.q += 0.07 * xung(ta, 1.0, 1.3)
      if (ta < 1.3) { q.gx = -0.9; q.gy = 0.3 } else if (ta < 2.8) { q.gx = -0.7; q.gy = -0.9 }
      else { const u = ((ta - 2.8) % 1.6) < 0.8; q.gy = -0.9; q.gx = u ? -0.9 : -0.2; q.rot += u ? -5 : 5 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), ao_ = lop(x), coc = lop(x), T = [tay2(x), tay2(x)], B = [tay2(x), tay2(x)], cam_ = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ban
        let s = nen('#fbdcc4')
        for (let i = 0; i < 7; i++) s += mien(`M${i * 160 - 40} -20h80v470h-80Z`, '#f8d0b2')
        s += net('M890 -20V460', '#8a3b2e', 9) + cham(890, 510, 54, '#e2554a', VT) + net('M890 564V604', '#8a3b2e', 12)
        s += san(900, '#b97a4a', '#7f4c28') + net('M160 906v120M520 906v120M880 906v120', '#9c6236', 8)
        sau(mo(h, s))
        ao_(mo(h, aoMau(Mb, q, '#3b8279')))
        const dua = tron1((ta - 0.3) / 0.7), cx = tron(400, 462, dua), cy = tron(850, 804, dua) + 4 * S(ta * 3)
        let c = `<ellipse cx="${f(cx)}" cy="${f(cy + 52)}" rx="76" ry="14" fill="#fffdf6" stroke="#3b8279" stroke-width="7"/>` + mien(`M${f(cx - 56)} ${f(cy - 30)}H${f(cx + 56)}C${f(cx + 54)} ${f(cy + 20)} ${f(cx + 34)} ${f(cy + 46)} ${f(cx)} ${f(cy + 46)}C${f(cx - 34)} ${f(cy + 46)} ${f(cx - 54)} ${f(cy + 20)} ${f(cx - 56)} ${f(cy - 30)}Z`, '#fffdf6', 'stroke="#3b8279" stroke-width="9" stroke-linejoin="round"') + `<ellipse cx="${f(cx)}" cy="${f(cy - 30)}" rx="56" ry="12" fill="#c9973b" stroke="#3b8279" stroke-width="7"/>` + net(`M${f(cx - 36)} ${f(cy + 4)}Q${f(cx)} ${f(cy + 18)} ${f(cx + 36)} ${f(cy + 4)}`, '#3b8279', 8)
        for (let i = 0; i < 2; i++) { const u = (ta * 0.6 + i / 2) % 1, X = cx - 18 + i * 36, Y = cy - 52 - u * 60; c += mo(S(PI * u), net(`M${f(X)} ${f(Y)}q-14-16 0-30t0-30`, '#fffdf6', 10)) }
        coc(mo(h, c))
        chuyen(T[1], Mm, p, 1, tron1((ta - 0.15) / 0.3), [cx - 96, cy + 70], [cx - 8, cy + 56]); thaTua(T[0], Mm, p, -1)
        const nghi = tron1((ta - 3.2) / 0.4), [bx, by] = Mb.raSan(q, [0, 0])
        if (nghi > 0.01) chuyen(B[0], Mb, q, -1, nghi, [bx - 150, by - 70], [bx - 62, by - 96 + 6 * S(ta * 9)]); else thaTua(B[0], Mb, q, -1)
        thaTua(B[1], Mb, q, 1)
        cam_(mo(h, cuon(cx - 4, cy + 56, 8, Mm, 0.8)))
        const nen_ = nay((ta - 1.3) / 0.35)
        let r = hoi(-250, 8, 0.92 * nay((ta - 1.45) / 0.3) * (1 + 0.08 * nhayDo(2.6, 7.6)(ta)), mauHoi(ta, 2.6))
        ;[[-20, '✓', 1.8], [222, '✗', 2.3]].forEach(([X, dau, t0], i) => {
          const k = nay((ta - t0) / 0.3), cho = ta > 3.0 && Math.floor((ta - 3.0) / 0.8) % 2 === i
          r += G(X, 0, 0, k * (cho ? 1.06 : 1), mien(hopTron(-98, -130, 98, 130, 30), cho ? '#fff1b8' : '#f1ebdc', `stroke="${M.muc}" stroke-width="8"`)
            + (dau === '✓' ? net('M-52-62L-14-24L56-94', '#2fa85a', 30) : net('M-42-98L42-18M42-98L-42-18', '#e2402f', 30))
            + mien(hopTron(-48, 22, 48, 114, 20), '#fffdf6', `stroke="${M.muc}" stroke-width="10"`))
        })
        o_(mo(h, bongThoai(560, 236, 800, 320, nen_, r, [-250, 270])))
      }
    },
  }

  /* ================= 呢: chỉ bát mì của mình, hất đầu sang bạn, "?" nhảy sang đầu bạn ================= */
  /* 0.5–1.7 chỉ vào bát mì · 2.0 hất đầu, "?" mọc trên đầu mực · 2.6–3.4 "?" nhảy sang bạn · 3.4–8 đậu trên đầu bạn, nháy đỏ. */
  const BAN_M = 826
  const tronHoi = (ta) => { const u = tron1((ta - 2.6) / 0.8); return [tron(246, 790, u), tron(262, 352, u) - 140 * S(PI * u)] }
  CANH.呢 = {
    lon: 1, dat: 930, D: 8,
    vai: { muc: { ai: 'muctinh', x: 240, y: 930, lon: 4, them: ['mieng 0 cuoi 1.9 o 2.6 cuoi 3.6 cuoito'] }, ban: { ai: 'muctinh', x: 790, y: 930, lon: 3.3, them: ['mieng 0 cuoi 2.4 o 4.6 ngang 6.0 o'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, q = the.ban; anTay(p); anTay(q)
      const hat = tron1((ta - 2.0) / 0.25) * (1 - tron1((ta - 2.7) / 0.4))
      p.rot += 17 * hat; p.q += 0.09 * xung(ta, 1.85, 2.05) + 0.07 * (xung(ta, 0.9, 1.1) + xung(ta, 1.35, 1.55))
      if (ta < 1.9) { p.gx = 0.5; p.gy = 1 } else { p.gx = 0.95; p.gy = -0.3 }
      if (ta < 2.0) { q.gx = -0.8; q.gy = 0.4 } else if (ta < 3.3) { const [X] = tronHoi(ta); q.gx = X < 620 ? -0.9 : -0.2; q.gy = -0.9 }
      else if (ta < 4.6) { q.gy = -1 } else if (ta < 6.0) { q.gx = -0.9; q.gy = 0.6 } else { q.gy = -1; q.rot += 6 * S((ta - 6) * 4) }
      q.q += 0.16 * rung(ta, 3.4, 20, 7)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), ao_ = lop(x), ban_ = lop(x), T = [tay2(x), tay2(x)], B = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ban
        let s = nen('#cfeadb') + khoiW(-20, 60, 1044, 40, 0, '#9a6236')
        for (let i = 0; i < 6; i++) s += mien(`M${i * 178 + 20} 100h150v96q-25 22-50 0q-25 22-50 0q-25 22-50 0Z`, '#c23a34', VT)
        s += san(918, '#d9b48a', '#a07a52')
        sau(mo(h, s))
        ao_(mo(h, aoMau(Mb, q, '#e8873a')))
        const do_ = nhayDo(0.7, 2.4)(ta)
        let b = khoiW(70, BAN_M + 24, 34, 130, 8, '#7a4a2a') + khoiW(920, BAN_M + 24, 34, 130, 8, '#7a4a2a') + khoiW(30, BAN_M, 964, 46, 16, '#a86a40', VT)
        // Bát mì của mực.
        const BX = 486, BY = BAN_M + 2
        b += net(`M${BX - 58} ${BY - 112}C${BX - 70} ${BY - 140} ${BX - 40} ${BY - 150} ${BX - 30} ${BY - 122}C${BX - 24} ${BY - 156} ${BX + 8} ${BY - 156} ${BX + 8} ${BY - 124}C${BX + 16} ${BY - 152} ${BX + 48} ${BY - 148} ${BX + 46} ${BY - 116}`, '#f2c14e', 20)
        b += mien(`M${BX - 106} ${BY - 106}H${BX + 106}C${BX + 102} ${BY - 40} ${BX + 66} ${BY} ${BX + 34} ${BY}H${BX - 34}C${BX - 66} ${BY} ${BX - 102} ${BY - 40} ${BX - 106} ${BY - 106}Z`, do_ > 0.5 ? '#e2231a' : '#2f78b5', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + net(`M${BX - 92} ${BY - 72}H${BX + 92}`, '#fffdf6', 10) + net(`M${BX + 20} ${BY - 112}L${BX + 118} ${BY - 182}M${BX + 46} ${BY - 108}L${BX + 140} ${BY - 162}`, '#8a5a30', 12)
        for (let i = 0; i < 3; i++) { const u = (ta * 0.55 + i / 3) % 1, X = BX - 60 + i * 54, Y = BY - 160 - u * 50; b += mo(S(PI * u) * 0.9, net(`M${f(X)} ${f(Y)}q-14-16 0-30t0-30`, '#fffdf6', 10)) }
        // Chỗ bạn: khăn lót và đôi đũa, chưa có bát.
        b += `<ellipse cx="724" cy="${BAN_M + 4}" rx="86" ry="15" fill="#f6ead0" stroke="#c9a25a" stroke-width="7"/>` + net(`M830 ${BAN_M - 4}L934 ${BAN_M - 8}M830 ${BAN_M + 12}L934 ${BAN_M + 10}`, '#8a5a30', 10)
        ban_(mo(h, b))
        const chi = tron1((ta - 0.4) / 0.35) * (1 - tron1((ta - 1.85) / 0.3)), go = 16 * (xung(ta, 0.9, 1.15) + xung(ta, 1.35, 1.6))
        if (chi > 0.01) chuyen(T[1], Mm, p, 1, chi, [430, 630], [466, 688 + go]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        const so_ = tron1((ta - 4.8) / 0.4), [bx, by] = Mb.raSan(q, [0, 0])
        for (const b_ of [-1, 1]) { if (so_ > 0.01) chuyen(B[(b_ + 1) / 2], Mb, q, b_, so_, [bx + b_ * 150, by - 90], [bx + b_ * 162, by - 168]); else thaTua(B[(b_ + 1) / 2], Mb, q, b_) }
        let o = ''
        if (ta > 2.05) {
          const [X, Y] = tronHoi(ta), da = ta > 3.4, k = nay((ta - 2.05) / 0.35) * (1 + 0.1 * nhayDo(3.4, 7.8)(ta))
          o += hoi(X, Y + (da ? 8 * S((ta - 3.4) * 4) : 0), k, mauHoi(ta, 3.4), ta > 2.6 && ta < 3.4 ? 20 * S(PI * (ta - 2.6) / 0.8) : 0)
          if (ta > 3.4 && ta < 3.9) o += net('M662 300l-52-20M666 380h-56M918 300l52-20M914 380h56', '#f2a81a', 16)
        }
        if (chi > 0.6) o += net('M400 650l-30-30M580 640l30-30M598 700h42', '#e2231a', 13)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 吧: ôm bóng, ngoắc bạn ra sân; bạn gật, chạy theo ================= */
  /* 0.5–2.4 ôm bóng, nghiêng đầu ngoắc · 2.4–3.4 bạn gật hai cái · 3.6–5.6 mực chạy ra khung thành, bạn chạy theo · 5.8–7.8 cùng nhún. */
  const D_TRON = (r) => `M${-r} ${-r}C${-r} ${-r * 1.55} ${-r * 0.55} ${-r * 2} 0 ${-r * 2}C${r * 0.55} ${-r * 2} ${r} ${-r * 1.55} ${r} ${-r}C${r} ${-r * 0.45} ${r * 0.55} 0 0 0C${-r * 0.55} 0 ${-r} ${-r * 0.45} ${-r} ${-r}Z`
  NHAN_VAT.bong51 = vat51b('Quả bóng rổ', 170, 170, D_TRON(85), '#e8781f')
  const xMuc = (ta) => tron(520, 726, tron1((ta - 3.6) / 1.8)), xBan = (ta) => tron(172, 420, tron1((ta - 4.0) / 1.8))
  CANH.吧 = {
    lon: 1, dat: 934, D: 7.8,
    vai: { ban: { ai: 'muctinh', x: 172, y: 838, lon: 2.9, them: ['mieng 0 ngang 2.3 o 2.8 cuoito'] }, muc: { ai: 'muctinh', x: 520, y: 934, lon: 3.6, them: ['mieng 0 cuoito'] }, bong: { ai: 'bong51', x: 676, y: 832 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.ban, b = the.bong; anTay(p); anTay(q); b.dat = 0; q.dat = 0
      const X = xMuc(ta), di = ta > 3.6 && ta < 5.4, dib = ta > 4.0 && ta < 5.8
      toiCho(p, vai.muc.m, X, 934)
      const rudo = tron1((ta - 0.5) / 0.35) * (1 - tron1((ta - 3.4) / 0.3))
      p.rot += -12 * rudo - 4 * rudo * S(ta * 8)
      if (ta < 3.6) { p.gx = -0.9; p.gy = -0.1; if (ta > 2.9) p.mat = 'vui' } else if (di) { chanChay(p, ta * 2.3, 1); p.dy -= 9 * Math.abs(S(ta * 9.5)); p.rot += 9; p.gx = ta > 4.4 && ta < 4.9 ? -0.9 : 0.9 } else { p.mat = 'vui' }
      const xuong = tron1((ta - 3.5) / 0.5)
      toiCho(q, vai.ban.m, xBan(ta), tron(838, 934, xuong) - 70 * S(PI * xuong))
      q.gx = 0.9
      for (const t0 of [2.45, 2.95]) { const g = xung(ta, t0, t0 + 0.4); q.rot += 15 * g; q.q += 0.14 * g; if (g > 0.3) q.mat = 'vui' }
      if (dib) { chanChay(q, ta * 2.5, 1); q.dy -= 9 * Math.abs(S(ta * 10)); q.rot += 10 }
      if (ta > 6.0) { q.mat = 'vui'; q.dy -= 12 * Math.abs(S((ta - 6) * 4.2)); p.dy -= 12 * Math.abs(S((ta - 6.3) * 4.2)) }
      toiCho(b, vai.bong.m, X + 162, 832 + p.dy * 3.6)
      b.rot += di ? (X - 520) * 0.5 : 3 * S(ta * 5)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban.m, Mq = x.vai.bong.m, sau = lop(x, x.sau), ao_ = lop(x), mat_ = el(x.truoc, 'g'), T = [tay2(x), tay2(x)], B = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ban, b = the.bong
        let s = nen('#bfe6fb') + cham(120, 130, 66, '#ffd34d', VT) + mien('M-20 640Q200 560 430 630T1044 600V900H-20Z', '#a9d27a')
        // Cột bóng rổ ngoài sân.
        s += net('M910 800V300', '#fffdf6', 40) + net('M910 800V300', '#6d7680', 24) + khoiW(780, 188, 230, 160, 14, '#fffdf6', 'stroke="#3d4650" stroke-width="12"') + khoiW(852, 248, 90, 66, 6, 'none', 'stroke="#e2402f" stroke-width="11"') + net('M848 338h98', '#e2402f', 18) + net('M856 346l16 62M896 346v62M938 346l-16 62M868 390h58', '#fffdf6', 8)
        s += san(796, '#e2a267', '#b3713e') + net('M560 800q80 90 444 90', '#fffdf6', 12) + net('M-20 960H1044', '#fffdf6', 12)
        // Ghế băng bạn đang ngồi.
        s += khoiW(52, 850, 22, 90, 5, '#7a4a2a') + khoiW(272, 850, 22, 90, 5, '#7a4a2a') + khoiW(34, 828, 278, 34, 12, '#a86a40', VT)
        sau(mo(h, s))
        ao_(mo(h, aoMau(Mb, q, '#3f7fd0')))
        Mq.matG.style.display = 'none'
        sua1(mat_, mo(h, theo(Mq, b, net('M0-170V-2M-83-85H83M-60-146Q-24-85-60-24M60-146Q24-85 60-24', '#8a3f0c', 7) + mat2(0, -104, 30, 19, { gx: ta < 3.6 ? -0.8 : 0.4, gy: 0.1, kieu: ta > 2.9 ? 'vui' : chop(ta, 0.5) }))))
        const [bx, by] = Mq.raSan(b, [0, 0])
        den(T[1], Mm, p, 1, [bx - 30, by + 56], [bx + 40, by - 24])
        const ngoac = tron1((ta - 0.6) / 0.3) * (1 - tron1((ta - 3.4) / 0.3)), v = 0.5 + 0.5 * S(ta * 9), [mx, my] = Mm.raSan(p, [0, 0])
        if (ngoac > 0.01) chuyen(T[0], Mm, p, -1, ngoac, [mx - 176, my - 112], [mx - tron(228, 124, v), my - tron(180, 262, v)]); else thaTua(T[0], Mm, p, -1)
        thaTua(B[0], Mb, q, -1); thaTua(B[1], Mb, q, 1)
        let o = ''
        if (ta > 0.9 && ta < 3.5) { const n = nhayDo(0.9, 3.5)(ta); o += muiCong([mx - 280, my - 350], [mx - 120, my - 470], [mx + 70, my - 440], tron1((ta - 0.9) / 0.4), n > 0.5 ? 36 : 28) }
        if (ta > 4.2 && ta < 5.6) o += net(`M${f(mx - 190)} ${f(my - 60)}h-70M${f(mx - 200)} ${f(my - 140)}h-90`, '#fffdf6', 16)
        if (ta > 6.0) o += chumSao([[330, 420, 38], [640, 300, 30], [96, 520, 26]], ta, tron1((ta - 6) / 0.3))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 啊: lên tới đỉnh, biển mây mở ra, "A!" ================= */
  /* 0–2.2 leo dốc · 2.3–3.1 sương tản, biển mây và mặt trời hiện ra · 3.0 dang tua, "A!" bật ra · 3.0–8 nhảy mừng. */
  const viTriLeo = (ta) => { const u = tron1((ta - 0.2) / 2.0); return [tron(172, 428, u), tron(986, 872, u)] }
  CANH.啊 = {
    lon: 1, dat: 872, D: 8,
    vai: { muc: { ai: 'muctinh', x: 172, y: 986, lon: 3.5, them: ['mieng 0 ngang 2.4 o 3.0 ha 7.0 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p); p.dat = 0
      const [X, Y] = viTriLeo(ta)
      toiCho(p, vai.muc.m, X, Y)
      if (ta < 2.2) { chanChay(p, ta * 1.9, 1); p.dy -= 6 * Math.abs(S(ta * 9)); p.rot += 13 * (1 - tron1((ta - 1.8) / 0.4)); p.gx = 0.8; p.gy = -0.5 }
      else if (ta < 3.0) { p.gx = 0.8; p.gy = -0.6; p.q += 0.16 * tron1((ta - 2.6) / 0.35) }
      else { p.gx = 0.5; p.gy = -0.7; p.dy -= 20 * xung(ta, 3.0, 3.5) + 14 * xung(ta, 4.4, 4.8) + 14 * xung(ta, 5.8, 6.2); p.q -= 0.08 * rung(ta, 3.0, 16, 5); if (ta > 4.2) p.mat = 'vui' }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), may_ = lop(x, x.sau), suong = lop(x, x.sau), da = lop(x, x.sau), T = [tay2(x), tay2(x)], o_ = lop(x)
      const day = (y, mau, l, w) => { let d = `M${f(-200 + l)} ${y}`; for (let i = 0; i < 9; i++) d += `q${w / 2} ${-w * 0.42} ${w} 0`; return mien(d + 'V1060H-200Z', mau) }
      const num = (X, Y, k) => G(X, Y, 0, k, mien('M-150 46Q-200 36-182-8Q-170-48-122-36Q-104-100-40-84Q4-128 66-74Q122-92 136-36Q192-34 180 12Q172 50 128 44Z', '#fffdf6'))
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, mo_ = tron1((ta - 2.3) / 0.8), moc_ = tron1((ta - 2.5) / 1.4)
        const SX = 746, SY = tron(690, 566, moc_)
        let s = nen('#bfe0f6')
        for (let i = 0; i < 12; i++) { const a = (i * PI) / 6 + ta * 0.06; s += mien(`M${SX} ${f(SY)}L${f(SX + 1500 * C(a - 0.1))} ${f(SY + 1500 * S(a - 0.1))}L${f(SX + 1500 * C(a + 0.1))} ${f(SY + 1500 * S(a + 0.1))}Z`, '#ffe9a8') }
        s += cham(SX, f(SY), 112, '#ffc23a', VT)
        sau(mo(h, s))
        // Biển mây: ba lớp trôi ngược nhau, đỉnh núi xa nhô lên.
        let m = day(656, '#e3f1fb', ((ta * 14) % 170), 170) + mien('M40 800L168 560Q190 524 212 560L352 800Z', '#7f9fbe') + mien('M168 560Q190 524 212 560L244 616L214 600L190 622L166 598L134 624Z', '#fffdf6') + mien('M800 800L894 640Q910 612 926 640L1044 836V800Z', '#8fadc9')
        m += day(734, '#f3f9fe', -((ta * 20) % 200) + 100, 200) + day(826, '#fffdf6', ((ta * 28) % 230), 230)
        may_(mo(h, m))
        // Sương che trước khi lên tới đỉnh.
        suong(mo(h * (1 - tron1((ta - 2.6) / 0.6)), khoiW(-20, 420, 1044, 420, 0, '#e8f1f7') + num(230 - 560 * mo_, 420, 1.5) + num(780 + 560 * mo_, 430, 1.6) + num(330 - 700 * mo_, 700, 1.7) + num(720 + 700 * mo_, 690, 1.5)))
        da(mo(h, mien('M-20 1060V1000Q180 990 300 912Q340 864 430 866Q524 866 560 916Q640 1010 720 1060Z', '#7d7468', VT) + net('M-20 1002Q180 990 300 912Q340 866 430 868Q520 868 558 916', '#8fbf66', 26) + net('M380 940l-30 70M500 950l36 66', '#5f574e', 10)))
        const dang = nay((ta - 2.95) / 0.4), [mx, my] = Mm.raSan(p, [0, 0])
        for (const b of [-1, 1]) { if (dang > 0.01) chuyen(T[(b + 1) / 2], Mm, p, b, dang, [mx + b * 172, my - 98], [mx + b * 190, my - 250 - 8 * S(ta * 6 + b)]); else thaTua(T[(b + 1) / 2], Mm, p, b) }
        let o = ''
        if (ta > 3.0) {
          const k = nay((ta - 3.0) / 0.35) * (1 + 0.08 * nhayDo(3.0, 7.6)(ta)), D = 'M-150 120L-56-120L38 120M-118 46H6M112-120V44'
          o += G(724, 250, -5, k * 1.08, net(D, '#fffdf6', 80) + cham(112, 118, 42, '#fffdf6') + net(D, mauHoi(ta, 3.0), 50) + cham(112, 118, 28, mauHoi(ta, 3.0)))
          if (ta < 3.7) o += net('M466 320l-50-34M470 190l-28-52M968 140l26-40M960 380l38 26', '#e2231a', 17)
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 呀: mở hộp, mèo con ngước nhìn; áp tua lên má, reo khẽ ================= */
  /* 0.5–1.6 nhấc nắp hộp · 1.7 mèo con ló đầu, ngước mắt · 2.4 áp chót tua lên má · 2.7 bong bóng bé có tim · giữ tới 7.4. */
  const HOP_X = 690, HOP_T = 752
  NHAN_VAT.meocon51 = vat51b('Mèo con', 150, 190, 'M-62 -116C-64 -142 -60 -170 -50 -184C-40 -178 -28 -168 -22 -162Q0 -170 22 -162C28 -168 40 -178 50 -184C60 -170 64 -142 62 -116C62 -92 50 -78 38 -70C54 -60 62 -48 52 -30Q0 -22 -52 -30C-62 -48 -54 -60 -38 -70C-50 -78 -62 -92 -62 -116Z', '#eb9a3c')
  CANH.呀 = {
    lon: 1, dat: 936, D: 7.4,
    vai: { meo: { ai: 'meocon51', x: HOP_X, y: 936, lon: 1.62 }, muc: { ai: 'muctinh', x: 262, y: 936, lon: 3.6, them: ['mieng 0 cuoi 1.8 ha 4.2 cuoito', 'maHong 2.6 9 #ee7f92'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.meo; anTay(p); q.dat = 0
      const len_ = nay((ta - 1.5) / 0.6)
      toiCho(q, vai.meo.m, HOP_X, 920)
      q.hien = tron(0.5, 1, kep(len_, 0, 1.1))
      q.rot += 6 * tron1((ta - 3.6) / 0.4) * S((ta - 3.6) * 2.4)
      p.rot += 8 * tron1((ta - 1.7) / 0.4); p.q += 0.1 * rung(ta, 2.45, 18, 7)
      p.gx = 0.9; p.gy = ta < 1.5 ? -0.1 : 0.3
      if (ta > 4.4) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.meo.m, sau = lop(x, x.sau), long_ = lop(x, x.sau), mat_ = el(x.truoc, 'g'), hop_ = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.meo.m.g.after(mat_)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.meo
        let s = nen('#fde6ee')
        for (let i = 0; i < 24; i++) s += cham(60 + (i % 6) * 182 + (Math.floor(i / 6) % 2) * 90, 90 + Math.floor(i / 6) * 160, 12, '#f8d3df')
        s += san(886, '#d9a86a', '#a87440') + `<ellipse cx="500" cy="944" rx="430" ry="56" fill="#9fd0c4"/><ellipse cx="500" cy="944" rx="370" ry="40" fill="none" stroke="#fffdf6" stroke-width="8"/>`
        sau(mo(h, s))
        long_(mo(h, khoiW(HOP_X - 170, HOP_T - 34, 340, 80, 10, '#8a5a30', VT)))
        Mc.matG.style.display = 'none'
        sua1(mat_, mo(h, theo(Mc, q, net('M-16-164l4 18M0-168v22M16-164l-4 18', '#b86a1c', 8) + mat2(0, -124, 25, 18, { gx: -0.9, gy: -0.7, kieu: ta > 4.6 && ta < 5.2 ? 'vui' : chop(ta, 1.3) }) + mien('M-8-102L8-102L0-93Z', '#c0503f') + net('M-18-86Q-9-76 0-86Q9-76 18-86', M.muc, 5) + net('M-38-100L-78-106M-38-90L-76-84M38-100L78-106M38-90L76-84', '#fffdf6', 4.4))))
        // Hộp: thành trước che thân mèo; nắp được nhấc lên rồi đặt tựa bên phải.
        const nhac = tron1((ta - 0.8) / 0.55), dat_ = tron1((ta - 1.45) / 0.55)
        const nx = tron(tron(HOP_X, HOP_X - 40, nhac), 934, dat_), ny = tron(tron(HOP_T - 24, 486, nhac), 764, dat_), ng = tron(-9 * nhac, 82, dat_)
        const nap = G(nx, ny, ng, 1, khoiW(-184, -26, 368, 52, 14, '#e2554a', VT) + net('M0-26V26', '#ffd34d', 30))
        const hop = khoiW(HOP_X - 170, HOP_T, 340, 176, 16, '#e2554a', VT) + net(`M${HOP_X} ${HOP_T}V${HOP_T + 176}`, '#ffd34d', 34)
        hop_(mo(h, hop + nap))
        // Móng mèo bám mép hộp.
        const bam = tron1((ta - 2.0) / 0.3)
        let o = mo(bam, [-1, 1].map((b) => `<ellipse cx="${HOP_X + b * 62}" cy="${HOP_T + 2}" rx="28" ry="18" fill="#eb9a3c" stroke="#fffdf6" stroke-width="6"/>`).join(''))
        // Tua phải: nhấc nắp; sau đó cả hai tua áp lên má.
        const cam = tron1((ta - 0.4) / 0.35) * (1 - tron1((ta - 1.45) / 0.35)), ma = tron1((ta - 2.3) / 0.35), [mx, my] = Mm.raSan(p, [0, 0])
        if (cam > 0.01) chuyen(T[1], Mm, p, 1, cam, [tron(450, 470, nhac), tron(830, 660, nhac)], [tron(HOP_X - 180, HOP_X - 222, nhac), tron(HOP_T - 20, 506, nhac)])
        else if (ma > 0.01) chuyen(T[1], Mm, p, 1, ma, Mm.raSan(p, [62, -24]), Mm.raSan(p, [44, -60 - 3 * S(ta * 6)])); else thaTua(T[1], Mm, p, 1)
        if (ma > 0.01) chuyen(T[0], Mm, p, -1, ma, Mm.raSan(p, [-62, -24]), Mm.raSan(p, [-44, -60 - 3 * S(ta * 6)])); else thaTua(T[0], Mm, p, -1)
        const k = nay((ta - 2.7) / 0.35)
        o += bongThoai(330, 318, 180, 150, k, tim(0, 6, 1.05 + 0.12 * nhayDo(2.9, 7.2)(ta), nhayDo(2.9, 7.2)(ta) > 0.5 ? '#e2231a' : '#e2486a'), [-30, 134])
        if (ta > 2.7 && ta < 3.4) o += net('M470 330l40-18M462 262l34-34', '#e2486a', 13)
        if (ta > 4.4) for (let i = 0; i < 3; i++) { const u = ((ta - 4.4) * 0.4 + i / 3) % 1; o += tim(560 + i * 130 + 14 * S(u * 7), 560 - u * 250, 0.55 * S(PI * u)) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 什 么: cùng cái hộp kín; 什 mang móc "?", 么 mang chấm ráp vào, hộp mở ================= */
  const KHOI_W = 190, KHOI_H = 236
  const D_KHOI = hopTron(-KHOI_W / 2, -KHOI_H, KHOI_W / 2, -26, 46)
  NHAN_VAT.khoishen51 = vat51b('Khối chữ 什', KHOI_W, KHOI_H, D_KHOI, '#f08c1a')
  NHAN_VAT.khoime51 = vat51b('Khối chữ 么', KHOI_W, KHOI_H, D_KHOI, '#1f9d8a')
  /** Mặt khối chữ (gốc giữa hai chân): mắt ở trên, chữ ở dưới, hai chân ngắn. */
  const matKhoi = (chu, mau, { gx = 0, gy = 0, kieu = 'tron', buoc = 0 } = {}) => [-1, 1].map((b) => net(`M${b * 40} -30L${f(b * 46 + buoc * b)} ${f(-6 - Math.max(0, buoc * b) * 0.6)}`, mau, 30)).join('') + mien(D_KHOI, mau, VT) + mat2(0, -186, 34, 21, { gx, gy, kieu }) + DO_CANH.chuHan(chu, { x: 0, y: -92, lon: 126, mau: '#fffdf6' })
  const HOP2 = 640, DAT_H = 930
  const veHopKin = (lac, mo_) => {
    const w = 140, t = DAT_H - 190
    let s = G(HOP2, DAT_H, lac, 1, khoiW(-w, -190, w * 2, 190, 18, '#8a55b8', VT) + net('M0-190V0', '#ffd34d', 30) + (mo_ < 0.05 ? khoiW(-w - 16, -232, w * 2 + 32, 52, 14, '#a873d4', VT) + net('M0-232V-180', '#ffd34d', 30) + cham(0, -166, 28, '#ffd34d', 'stroke="#fffdf6" stroke-width="6"') + cham(0, -170, 8, '#5a3580') + net('M0-168V-152', '#5a3580', 9) : ''))
    if (mo_ >= 0.05) s += G(HOP2 + 92 * mo_, t - 16 - 40 * mo_, 38 * mo_, 1, khoiW(-w - 16, -26, w * 2 + 32, 52, 14, '#a873d4', VT) + net('M0-26V26', '#ffd34d', 30))
    return s
  }
  const nenHop = () => nen('#d9d3f3') + khoiW(-20, 880, 1044, 180, 0, '#8f7fc0') + net('M-20 880H1044', '#6a5a9a', 11) + `<ellipse cx="${HOP2}" cy="${DAT_H + 4}" rx="330" ry="56" fill="#a999d8"/>`
  /* 什: 0–6 khối 什 đội móc "?" chạy quanh hộp tìm nửa còn thiếu · hộp lắc · 6–8.4 dừng, chỗ thiếu nháy đỏ. */
  const vongShen = (ta) => { const a = -4 * PI * tron1((ta - 0.7) / 5.2); return [HOP2 + 236 * C(a), 896 + 50 * S(a), S(a), S(a)] }
  CANH.什 = {
    lon: 1, dat: DAT_H, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 184, y: 938, lon: 3.4, them: ['mieng 0 o 2.0 ngang 4.0 o 6.0 ngang'] }, khoi: { ai: 'khoishen51', x: HOP2, y: 946 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, k = the.khoi; anTay(p); k.dat = 0
      const [X, Y, s_] = vongShen(ta), di = ta > 0.7 && ta < 5.9
      toiCho(k, vai.khoi.m, X, Y - (di ? 14 * Math.abs(S(ta * 9)) : 0))
      k.rot += di ? 5 * S(ta * 9) : 0
      k.q += 0.08 * rung(ta, 6.0, 18, 7)
      if (s_ < -0.05) k.mo = 0
      p.gx = kep((X - 184) / 500, 0, 1); p.gy = 0.2
      p.rot += tron1((ta - 6.1) / 0.5) * 13
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mk = x.vai.khoi.m, sau = lop(x, x.sau), sauHop = lop(x, x.sau), mat_ = el(x.truoc, 'g'), truocHop = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.khoi.m.g.after(mat_)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, k = the.khoi, [X, Y, s_, c_] = vongShen(ta), di = ta > 0.7 && ta < 5.9
        sau(mo(h, nenHop()))
        const lac = [0.25, 1.7, 3.2, 4.7, 6.6].reduce((a, t0) => a + 7 * rung(ta, t0, 26, 4), 0)
        const hop = mo(h, veHopKin(lac, 0))
        // Đi phía sau thì hộp vẽ đè lên khối.
        const sauLung = s_ < -0.05
        sauHop(sauLung ? '' : hop); truocHop(sauLung ? hop : '')
        Mk.matG.style.display = 'none'
        const face = theo(Mk, { ...k, mo: 1 }, matKhoi('什', '#f08c1a', { gx: di ? (c_ > 0 ? -0.9 : 0.9) : -0.6, gy: ta > 6 ? -0.8 : 0.4, kieu: chop(ta, 0.2), buoc: di ? 14 * S(ta * 16) : 0 }))
        const [hx, hy] = Mk.raSan(k, [0, -402]), tay = [-1, 1].map((b) => { const A = Mk.raSan(k, [b * 92, -150]), B = Mk.raSan(k, [b * 134, -250]), C_ = Mk.raSan(k, [b * 34, -346]); return `M${f(A[0])} ${f(A[1])}Q${f(B[0])} ${f(B[1])} ${f(C_[0])} ${f(C_[1])}` }).join('')
        const than = mo(h, net(tay, '#fffdf6', 34) + net(tay, '#f08c1a', 22) + face + hoiMoc(hx, hy, 1, mauHoi(ta, 6.0)))
        sua1(mat_, sauLung ? '' : than)
        if (sauLung) sauHop(than)
        thaTua(T[0], Mm, p, -1)
        const gai = tron1((ta - 6.2) / 0.4), [mx, my] = Mm.raSan(p, [0, 0])
        if (gai > 0.01) chuyen(T[1], Mm, p, 1, gai, Mm.raSan(p, [66, -66]), Mm.raSan(p, [31 + 2 * S(ta * 14), -100])); else thaTua(T[1], Mm, p, 1)
        // Chỗ còn thiếu: vòng nét đứt dưới móc.
        const n = nhayDo(1.0, 8.4)(ta)
        const thieu = ta > 1.0 ? `<circle cx="${f(hx + 2)}" cy="${f(hy + 84)}" r="${f(30 + 4 * n)}" fill="#fffdf6" fill-opacity="0.6" stroke="${n > 0.5 || ta > 7.6 ? '#e2231a' : '#6a5a9a'}" stroke-width="11" stroke-dasharray="15 12"/>` : ''
        o_(sauLung ? '' : mo(h, thieu))
        if (sauLung) sauHop(than + mo(h, thieu) + hop)
        if (sauLung) truocHop('')
      }
    },
  }
  /* 么: 什 đã đứng giơ móc "?" trên hộp · 0.5–2.2 么 ôm chấm chạy tới · 2.5–3.2 đặt chấm, "?" tròn đủ · 3.8 hộp bật mở. */
  CANH.么 = {
    lon: 1, dat: DAT_H, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 184, y: 938, lon: 3.4, them: ['mieng 0 ngang 2.6 o 3.3 cuoi 3.9 ha 5.4 cuoito'] }, khoi: { ai: 'khoime51', x: 392, y: 956, lon: 0.92 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, k = the.khoi; anTay(p); k.dat = 0
      const u = tron1((ta - 0.5) / 1.6), di = ta > 0.5 && ta < 2.1, nhay = xung(ta, 2.3, 3.1)
      toiCho(k, vai.khoi.m, tron(392, 468, u), 956 - (di ? 18 * Math.abs(S(ta * 9)) : 0) - 62 * nhay - (ta > 4.2 ? 16 * Math.abs(S((ta - 4.2) * 4)) : 0))
      k.rot += di ? 7 * S(ta * 9) + 4 : 0; k.q += 0.09 * (rung(ta, 3.1, 18, 7) + xung(ta, 2.15, 2.35))
      p.gx = 0.9; p.gy = ta < 2.6 ? 0.3 : -0.6
      if (ta > 4.0) p.dy -= 22 * (xung(ta, 4.0, 4.4) + xung(ta, 4.5, 4.9)); if (ta > 5.4) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mk = x.vai.khoi.m, sau = lop(x, x.sau), tia = lop(x, x.sau), sauHop = lop(x, x.sau), mat_ = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.khoi.m.g.after(mat_)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, k = the.khoi, mo_ = nay((ta - 3.8) / 0.4)
        sau(mo(h, nenHop()))
        let t = ''
        if (ta > 3.8) for (let i = 0; i < 9; i++) { const a = -PI + (i + 0.5) * (PI / 9); t += mien(`M${HOP2} 740L${f(HOP2 + 900 * C(a - 0.08))} ${f(740 + 900 * S(a - 0.08))}L${f(HOP2 + 900 * C(a + 0.08))} ${f(740 + 900 * S(a + 0.08))}Z`, '#ffec9e') }
        tia(mo(h * tron1((ta - 3.8) / 0.25), t))
        const lac = [0.3, 1.5].reduce((a, t0) => a + 7 * rung(ta, t0, 26, 4), 0) + (ta > 3.3 && ta < 3.8 ? 6 * S(ta * 45) : 0)
        // Khối 什 đứng bên phải, giơ cây que đội móc "?".
        const len_ = tron1((ta - 3.6) / 0.35), hx = HOP2, hy = tron(470, 262, len_)
        const que = `M862 ${f(790 - 40 * len_)}Q${f(790)} ${f(hy + 40)} ${f(hx + 44)} ${f(hy - 52)}`
        sauHop(mo(h, veHopKin(lac, ta > 3.8 ? mo_ : 0) + net(que, '#fffdf6', 24) + net(que, '#8a5a30', 14) + G(880, 940, 0, 0.92, matKhoi('什', '#f08c1a', { gx: -0.9, gy: ta < 2.4 ? 0.4 : -0.8, kieu: ta > 3.9 ? 'vui' : chop(ta, 1.4) }))))
        Mk.matG.style.display = 'none'
        sua1(mat_, mo(h, theo(Mk, k, matKhoi('么', '#1f9d8a', { gx: 0.8, gy: ta < 2.2 ? 0.1 : -0.8, kieu: ta > 3.9 ? 'vui' : chop(ta, 0.7), buoc: ta > 0.5 && ta < 2.1 ? 14 * S(ta * 16) : 0 }))))
        // Chấm: ôm trong tay 么, rồi bay lên đúng dưới móc.
        const bay = tron1((ta - 2.5) / 0.6), om = Mk.raSan(k, [0, -310])
        const cx = tron(om[0], hx + 2, bay), cy = tron(om[1], hy + 84, bay), du = ta > 3.1
        let v = ''
        const tay = [-1, 1].map((b) => { const A = Mk.raSan(k, [b * 92, -140]), B = Mk.raSan(k, [b * 130, -220]), C_ = tron2(Mk.raSan(k, [b * 34, -300]), Mk.raSan(k, [b * 140, -268]), tron1((ta - 2.6) / 0.35)); return `M${f(A[0])} ${f(A[1])}Q${f(B[0])} ${f(B[1])} ${f(C_[0])} ${f(C_[1])}` }).join('')
        v += net(tay, '#fffdf6', 32) + net(tay, '#1f9d8a', 20)
        const mau = mauHoi(ta, 3.1)
        v += du ? hoi(hx, hy, 1 + 0.16 * rung(ta, 3.1, 14, 5) + 0.06 * nhayDo(3.1, 7.6)(ta), mau) : hoiMoc(hx, hy, 1, DO_NHAT) + hoiCham(cx - 2, cy - 84, 1, DO_NHAT)
        ve(mo(h, v))
        const vo = tron1((ta - 3.9) / 0.35), [mx, my] = Mm.raSan(p, [0, 0])
        for (const b of [-1, 1]) { if (vo > 0.01) chuyen(T[(b + 1) / 2], Mm, p, b, vo, [mx + b * 150, my - 130], [mx + b * (130 + 14 * S(ta * 12)), my - 300]); else thaTua(T[(b + 1) / 2], Mm, p, b) }
        let o = ''
        if (ta > 3.1 && ta < 3.6) o += net(`M${hx - 130} ${hy + 40}h-60M${hx + 130} ${hy + 40}h60M${hx - 110} ${hy - 80}l-44-30M${hx + 110} ${hy - 80}l44-30`, '#f2a81a', 16)
        if (ta > 3.8) for (let i = 0; i < 12; i++) { const u = kep((ta - 3.8) / 1.0), a = -PI + 0.25 + i * 0.24, R = 130 + (i % 3) * 90, X = HOP2 + R * C(a) * u, Y = 730 + R * S(a) * u * 0.9 + 70 * u * u * (i % 2) + 5 * S(ta * 3 + i); o += ngoiSao(X, Y, (20 + (i % 4) * 7) * (0.8 + 0.2 * S(ta * 8 + i)), ['#e2402f', '#f2a81a', '#3f7fd0', '#2fa85a'][i % 4]) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 何: vật lạ phủ khăn kín, mực đi quanh, nghiêng đầu, "?" xoay ================= */
  /* 0–2 đứng trái nghiêng đầu · 2.0–4.4 đi vòng phía sau, ngó qua đỉnh khăn · 4.4–8 sang phải, nghiêng đầu, "?" xoay trên đầu. */
  const viTriHe = (ta) => { const a = tron1((ta - 1.9) / 1.1), b = tron1((ta - 3.4) / 1.1); return [ta < 3.4 ? tron(178, 522, a) : tron(522, 842, b), ta < 3.4 ? tron(932, 630, a) : tron(630, 932, b), a * (1 - b)] }
  CANH.何 = {
    lon: 1, dat: 932, D: 8,
    vai: { muc: { ai: 'muctinh', x: 178, y: 932, lon: 3.5, them: ['mieng 0 o 1.2 ngang 3.0 o 5.0 ngang'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p); p.dat = 0
      const [X, Y, xa] = viTriHe(ta), di = (ta > 1.9 && ta < 3.0) || (ta > 3.4 && ta < 4.5)
      toiCho(p, vai.muc.m, X, Y)
      p.hien = 1 - 0.08 * xa
      if (di) { chanChay(p, ta * 2.2, 1); p.dy -= 6 * Math.abs(S(ta * 10)) }
      if (ta < 1.9) { p.gx = 0.9; p.rot += 17 * tron1((ta - 0.8) / 0.4) * (1 - tron1((ta - 1.7) / 0.3)) }
      else if (ta < 3.4) { p.gx = 0.2 * S(ta * 4); p.gy = 1 }
      else { p.gx = -0.9; p.rot -= 19 * tron1((ta - 4.7) / 0.5) - 5 * S((ta - 5.2) * 2.4) * tron1((ta - 5.4) / 0.4) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), bong_ = lop(x, x.sau), T = [tay2(x), tay2(x)], vat_ = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, [X, Y] = viTriHe(ta)
        let s = nen('#2f5f73') + mien('M430-20H594L850 900H174Z', '#417b8c') + khoiW(-20, 622, 1044, 440, 0, '#c79a63') + net('M-20 622H1044', '#8a6238', 11) + `<ellipse cx="512" cy="908" rx="300" ry="40" fill="#e0b87e"/>`
        sau(mo(h, s))
        const rungKhan = [1.4, 3.9, 6.2].some((t0) => ta > t0 && ta < t0 + 0.55)
        bong_(mo(h, `<ellipse cx="${f(X)}" cy="${f(Y + 4)}" rx="112" ry="15" fill="#000" opacity="0.2"/>` + (rungKhan ? net('M300 530l-44-30M290 660h-52M722 500l40-34M734 650h52', '#fffdf6', 14) : '')))
        // Bệ tròn và khăn phủ: hai chóp nhọn, một bướu, một cái cần thò ngang; thỉnh thoảng cựa quậy.
        const cua = [1.4, 3.9, 6.2].reduce((a, t0) => a + rung(ta, t0, 24, 4.5), 0)
        const w = (v) => f(v * cua)
        let v = khoiW(408, 840, 208, 68, 10, '#e9e2d0', VT) + khoiW(372, 818, 280, 40, 10, '#fffdf6', VT) + khoiW(388, 892, 248, 34, 10, '#fffdf6', VT)
        let kh = ''
        kh += mien(`M338 812C352 760 350 690 372 640C384 596 ${f(346 + 10 * cua)} 590 ${f(300 + 14 * cua)} ${f(578 - 16 * cua)}C${f(286 + 14 * cua)} ${f(540 - 16 * cua)} 330 516 366 538C390 552 398 570 410 566C420 520 ${f(424 + 16 * cua)} 470 ${f(446 + 22 * cua)} ${f(430 - 18 * cua)}C468 470 470 514 492 520C530 496 556 496 574 514C588 484 ${f(612 - 10 * cua)} 462 ${f(636 - 14 * cua)} ${f(456 + 20 * cua)}C644 496 636 540 644 566C690 594 ${w(12) * 1 + 668} 656 652 708C668 742 678 776 690 812Q668 836 646 806Q624 838 598 808Q572 842 540 810Q512 840 482 808Q454 840 426 808Q398 838 372 808Q354 830 338 812Z`, '#a3589c', VT)
        kh += net(`M430 600Q414 690 420 790M560 590Q590 690 578 792M500 640Q490 720 506 796`, '#7f3f7a', 14) + net('M352 560Q372 556 388 576M446 462Q440 490 424 530', '#c684bf', 12)
        vat_(mo(h, v + `<g transform="translate(0 40)">${kh}</g>`))
        thaTua(T[0], Mm, p, -1)
        const so2 = tron1((ta - 5.2) / 0.4), [mx, my] = Mm.raSan(p, [0, 0])
        if (so2 > 0.01) chuyen(T[1], Mm, p, 1, so2, Mm.raSan(p, [58, -8]), Mm.raSan(p, [8, -18 + 2 * S(ta * 8)])); else thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 0.8) {
          const [hx, hy] = Mm.raSan(p, [0, -124]), k = nay((ta - 0.8) / 0.35) * 0.8
          // "?" lượn vòng trên đỉnh đầu, cuối cảnh dừng lại chính giữa.
          const a = ta * 3.2, dung_ = tron1((ta - 6.4) / 0.6), do_ = nhayDo(4.6, 7.8)(ta) > 0.5 || ta > 7.3
          o += hoi(hx + 84 * C(a) * (1 - dung_), hy - 104 + 14 * S(a) * (1 - dung_), k * (1 + 0.1 * nhayDo(4.6, 7.8)(ta)), do_ ? '#ff3b28' : '#ffb020', 14 * C(a) * (1 - dung_), tron(0.78 + 0.22 * Math.abs(S(a)), 1, dung_))
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 怎: máy trăm nút, xoay ngược xoay xuôi tờ hướng dẫn ================= */
  /* 0–1.4 đọc tờ hướng dẫn · 1.4 2.3 3.2 xoay tờ giấy · 4.0–6.0 tua lưỡng lự trước các nút · 6–8 gãi đầu, mồ hôi, lại xoay giấy. */
  const NUT_X = (i) => 560 + i * 50, NUT_Y = (j) => 438 + j * 50
  const gocGiay = (ta) => 90 * (tron1((ta - 1.4) / 0.3) + tron1((ta - 2.3) / 0.3) * 2 - tron1((ta - 3.2) / 0.3) + tron1((ta - 7.0) / 0.3) * 2)
  CANH.怎 = {
    lon: 1, dat: 942, D: 8,
    vai: { muc: { ai: 'muctinh', x: 252, y: 942, lon: 3.8, them: ['mieng 0 ngang 1.5 o 2.6 meo 4.0 o 5.6 meo'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p)
      if (ta < 3.9) { p.gx = 0.1; p.gy = 1; const g = gocGiay(ta); p.rot += -9 * S((g * PI) / 180) }
      else if (ta < 6.0) { p.gx = 0.95; p.gy = ta < 4.9 ? -0.8 : 0 }
      else if (ta < 7.0) { p.mat = 'xoay'; p.rot += 8 * S((ta - 6) * 6) }
      else { p.gy = 1 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), may_ = lop(x, x.sau), giay = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const MAU_NUT = ['#e2402f', '#f2b632', '#3f7fd0', '#2fa85a', '#fffdf6', '#e8781f']
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, nen('#e6edf0') + net('M-20 170H1044M-20 340H1044', '#d3dee3', 9) + san(930, '#9aa7b0', '#6d7680')))
        let m = khoiW(568, 920, 60, 34, 8, '#3d4650') + khoiW(908, 920, 60, 34, 8, '#3d4650') + khoiW(522, 180, 478, 752, 40, '#5f7f94', VT)
        m += khoiW(552, 214, 418, 172, 26, '#3d4650') + mat2(696, 296, 0, 1, {}) + [-1, 1].map((s) => mat2(761 + s * 70, 298, 0, 40, { gx: -0.9, gy: 0.5, kieu: ta > 6.0 && ta < 7.0 ? 'nham' : chop(ta, 0.4) })).join('')
        for (let j = 0; j < 10; j++) for (let i = 0; i < 9; i++) {
          const n = (i * 7 + j * 13) % 29, sang = Math.floor(ta * 3 + n * 0.7) % 9 === 0
          m += cham(NUT_X(i) - 8, NUT_Y(j), 19, sang ? '#fff27a' : MAU_NUT[n % MAU_NUT.length], `stroke="${sang ? '#fffdf6' : '#34495a'}" stroke-width="6"`)
        }
        may_(mo(h, m))
        const g = gocGiay(ta), lat = [1.4, 2.3, 3.2, 7.0].reduce((a, t0) => a + xung(ta, t0, t0 + 0.3), 0)
        const gy_ = 908 - 16 * lat, gx_ = 262
        const trang = khoiW(-104, -72, 208, 144, 14, '#fffdf6', `stroke="${M.muc}" stroke-width="8"`) + cham(-60, -28, 26, 'none', 'stroke="#3f7fd0" stroke-width="10"') + khoiW(22, -52, 58, 46, 6, 'none', 'stroke="#e2402f" stroke-width="10"') + net('M-28-28H12M-2-40L14-28L-2-16', M.muc, 9) + net('M-84 24H80M-84 52H34', '#8f8a80', 10)
        giay(mo(h, G(gx_, gy_, g, 0.96, trang)))
        const luong = tron1((ta - 4.0) / 0.35) * (1 - tron1((ta - 6.0) / 0.3)), gai = tron1((ta - 6.0) / 0.3) * (1 - tron1((ta - 6.9) / 0.25))
        const DICH = [[NUT_X(0) - 8, NUT_Y(4)], [NUT_X(0) - 8, NUT_Y(7)]], chon = tron1((ta - 4.8) / 0.3) * (1 - tron1((ta - 5.5) / 0.25))
        const lui = 36 * (xung(ta, 4.4, 4.8) + xung(ta, 5.25, 5.55))
        const tip = tron2(DICH[0], DICH[1], chon), [mx, my] = Mm.raSan(p, [0, 0])
        // Hai tua giữ hai mép giấy; tua phải rời ra khi với tới nút.
        const mep = (b) => [gx_ + b * 102, gy_ + 14]
        den(T[0], Mm, p, -1, [mx - 168, my - 40], gai > 0.01 ? tron2(mep(-1), mep(-1), gai) : mep(-1))
        if (luong > 0.01) den(T[1], Mm, p, 1, tron2([mx + 168, my - 40], [mx + 170, my - 150], luong), tron2(mep(1), [tip[0] - 26 - lui, tip[1]], luong))
        else if (gai > 0.01) den(T[1], Mm, p, 1, tron2([mx + 168, my - 40], [mx + 196, my - 260], gai), tron2(mep(1), [mx + 82 + 5 * S(ta * 18), my - 378], gai))
        else den(T[1], Mm, p, 1, [mx + 168, my - 40], mep(1))
        let o = ''
        // Nút nào? Vòng đỏ nhảy lung tung.
        if (ta > 3.9) { const ds = [[0, 4], [3, 2], [6, 6], [1, 7], [4, 0], [7, 3], [2, 9], [8, 8]], n = nhayDo(3.9, 8)(ta); for (const k of [0, 3, 5]) { const [i, j] = ds[(Math.floor((ta - 3.9) / 0.55) + k) % ds.length]; o += `<circle cx="${NUT_X(i) - 8}" cy="${NUT_Y(j)}" r="${f(34 + 6 * n)}" fill="none" stroke="#e2231a" stroke-width="13"/>` } }
        if (ta > 5.9) { const [sx, sy] = Mm.raSan(p, [-44, -104]), u = ((ta - 5.9) * 0.9) % 1; o += `<path transform="translate(${f(sx - 14)} ${f(sy + u * 70)}) scale(2)" d="M0-22C10-6 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-6 0-22Z" fill="#7fc4ee" stroke="#fffdf6" stroke-width="4"/>` }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 几: lọ kẹo mờ, đếm 3, 4, 5 rồi vẫn "?" ================= */
  /* 0–1 áp mắt vào lọ · 1.2–2.4 ba viên sáng, số 3 · 3.1 viên thứ tư, số 4 · 4.2 viên thứ năm, số 5 · 5.4–8 còn bao nhiêu nữa? "?" nháy đỏ. */
  NHAN_VAT.lokeo51 = vat51b('Lọ kẹo mờ', 430, 540, goc([[-132, -540, 26], [132, -540, 26], [142, -470, 30], [214, -412, 70], [214, 0, 70], [-214, 0, 70], [-214, -412, 70], [-142, -470, 30]]), '#cfe6ee')
  const KEO = [[-118, -76], [-30, -168], [-126, -250], [62, -88], [-50, -330], [40, -256], [130, -180], [-132, -156], [134, -74], [108, -330], [-30, -60], [132, -264]]
  const SANG_T = [1.3, 1.75, 2.2, 3.1, 4.2]
  CANH.几 = {
    lon: 1, dat: 940, D: 8,
    vai: { muc: { ai: 'muctinh', x: 266, y: 940, lon: 3.6, them: ['mieng 0 o 1.3 cuoi 2.3 o 3.1 cuoi 4.2 o 4.5 cuoi 5.4 o'] }, lo: { ai: 'lokeo51', x: 752, y: 940 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, q = the.lo; anTay(p); q.dat = 1
      const ap = tron1((ta - 0.4) / 0.6) * (1 - tron1((ta - 5.2) / 0.4))
      p.rot += 14 * ap; p.dx += 32 * ap
      if (ta < 5.2) { p.gx = 1; p.gy = ta < 1.75 ? 0.5 : ta < 3.1 ? -0.3 : 0.2 } else { p.gx = 0.8; p.gy = -0.9; p.rot -= 7 * tron1((ta - 5.6) / 0.4) }
      for (const t0 of SANG_T.slice(2)) p.q += 0.07 * xung(ta, t0, t0 + 0.3)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Ml = x.vai.lo.m, sau = lop(x, x.sau), trong_ = el(x.truoc, 'g'), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.lo.m.g.after(trong_)
      const MAU_K = ['#e2402f', '#f2a81a', '#3f7fd0', '#2fa85a', '#9b59b6']
      const keo = (X, Y, mau, k, m2) => G(X, Y, 0, k, mien('M-26 0L-52-20Q-44-8-54 0Q-44 8-52 20ZM26 0L52-20Q44-8 54 0Q44 8 52 20Z', mau, `stroke="${m2}" stroke-width="5" stroke-linejoin="round"`) + `<ellipse rx="34" ry="28" fill="${mau}" stroke="${m2}" stroke-width="6"/>` + net('M-14-12Q-2-20 10-14', m2, 6))
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.lo
        sau(mo(h, nen('#fff1c4') + net([1, 2, 3, 4, 5, 6].map((i) => `M${i * 170 - 80} -20V900`).join(''), '#ffe8a4', 46) + san(900, '#c98f56', '#8a5a30')))
        Ml.matG.style.display = 'none'
        let t = ''
        KEO.forEach(([X, Y], i) => { if (i >= 5) t += keo(X, Y, '#a9c3cd', 1, '#c4dae2') })
        KEO.slice(0, 5).forEach(([X, Y], i) => { const sang = ta >= SANG_T[i]; t += keo(X, Y, sang ? MAU_K[i] : '#a9c3cd', sang ? 1.08 + 0.3 * xung(ta, SANG_T[i], SANG_T[i] + 0.35) : 1, sang ? '#fffdf6' : '#c4dae2') })
        t += net('M-186-390V-70M-160-402V-350', '#fffdf6', 18) + mien(hopTron(-148, -582, 148, -530, 20), '#e2554a', VT) + mat2(0, -430, 44, 26, { gx: -0.9, gy: ta > 5.2 ? -0.6 : 0.1, kieu: ta > 5.4 && ta < 6.0 ? 'vui' : chop(ta, 1.1) }) + net('M-18-388Q0-374 18-388', M.muc, 8)
        sua1(trong_, mo(h, theo(Ml, q, t)))
        const gio = tron1((ta - 1.6) / 0.4), [mx, my] = Mm.raSan(p, [0, 0])
        if (gio > 0.01) chuyen(T[0], Mm, p, -1, gio, [mx - 164, my - 104], [mx - 148, my - 238 - 34 * (xung(ta, 2.2, 2.5) + xung(ta, 3.1, 3.4) + xung(ta, 4.2, 4.5))]); else thaTua(T[0], Mm, p, -1)
        thaTua(T[1], Mm, p, 1)
        let o = ''
        const so_ = ta < 2.2 ? 0 : ta < 3.1 ? 3 : ta < 4.2 ? 4 : ta < 5.4 ? 5 : 0, t0 = { 3: 2.2, 4: 3.1, 5: 4.2 }[so_]
        if (so_) o += G(238, 252, 0, nay((ta - t0) / 0.3), cham(0, 0, 128, '#fffdf6', `stroke="${M.muc}" stroke-width="10"`) + so(0, 0, String(so_), 172))
        if (ta >= 5.4) { const n = nhayDo(5.4, 8)(ta); o += G(238, 252, 0, nay((ta - 5.4) / 0.35) * (1 + 0.08 * n), cham(0, 0, 146, '#fffdf6', `stroke="${M.muc}" stroke-width="10"`)) + hoi(238, 262, nay((ta - 5.4) / 0.35) * 0.92 * (1 + 0.08 * n), mauHoi(ta, 5.4)) }
        o_(mo(h, o))
      }
    },
  }
}
