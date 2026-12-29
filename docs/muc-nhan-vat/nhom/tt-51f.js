/* CHỮ TRỪU TƯỢNG · 51. Trợ từ, từ nối, từ bổ nghĩa   (giao-viec-23.md)
   Mẻ 6: 应 该 须 必 可 肯 更 越 尤 挺. */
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
  const vat51f = (ten, w, h, D, mau) => vat(ten, w, h, D, { x: 0, y: -h / 2, to: 0 }, () => [], { mau: { mau } })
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
  const net2 = (d, mau, w, vien = 12) => net(d, '#fffdf6', w + vien) + net(d, mau, w)
  const tim = (x, y, k, mau = '#e2486a') => (k <= 0.02 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0 34C-52 0-44-40-22-40C-8-40 0-28 0-20C0-28 8-40 22-40C44-40 52 0 0 34Z" fill="${mau}" stroke="#fffdf6" stroke-width="7"/>`)
  const nhayDS = (ta, a, b) => nhayDo(a, b)(ta) > 0.5 || ta > b - 0.3
  const tich = (x, y, k, mau = XANH, r = 46) => G(x, y, 0, k, cham(0, 0, r, mau, 'stroke="#fffdf6" stroke-width="10"') + net(`M${f(-r * 0.48)} 0L${f(-r * 0.12)} ${f(r * 0.36)}L${f(r * 0.5)} ${f(-r * 0.34)}`, '#fffdf6', r * 0.3))
  const cheo = (x, y, k, r = 34) => G(x, y, 0, k, net2(`M${-r} ${-r}L${r} ${r}M${r} ${-r}L${-r} ${r}`, DO, r * 0.55, 12))
  const giot = (x, y, k, mau = '#4aa8e0') => G(x, y, 0, k, mien('M0-22C18 4 13 17 0 17C-13 17-18 4 0-22Z', mau, DK(5)))
  /** Sao năm cánh, cùng kiểu với cảnh 般. */
  const SAO5 = 'M0 -72L21 -24L72 -20L33 14L45 66L0 38L-45 66L-33 14L-72 -20L-21 -24Z'
  /** Điểm trên tua cong (gốc, khuỷu, chót) ở vị trí u. */
  const trenTua = (A, B, C_, u) => [0, 1].map((i) => (1 - u) * (1 - u) * A[i] + 2 * u * (1 - u) * B[i] + u * u * C_[i])

  /* ================= 应: tiểu thiên thần lắc đầu, mực quay lại nhặt cam giúp cụ ================= */
  /* 0.3 túi cam rơi · 0.7–2.0 mực đi tiếp · 2.2 thiên thần hiện trên vai, lắc đầu · 3.8–4.8 mực quay lại · 5.0–7.0 nhặt ba quả vào túi · 7.2 cả ba vui. */
  NHAN_VAT.thien51f = { ...NHAN_VAT.muctinh, ten: 'Tiểu thiên thần', mau: '#fffdf6', mauMat: '#1d1a16' }
  const CAM = [[398, 906], [480, 918], [562, 906]], tNhat = (i) => 5.0 + i * 0.68
  const xMuc1 = (ta) => (ta < 3.8 ? tron(520, 716, kep((ta - 0.6) / 1.4)) : tron(716, 628, tron1((ta - 3.8) / 1.0)))
  const quaCam = (x, y, g = 0) => G(x, y, g, 1, cham(0, 0, 36, '#f7941d', DK(7)) + net('M-18-12Q-10-24 4-24', '#ffd08a', 8) + mien('M2-34q16-20 34-12q-12 20-34 12Z', '#3fae5a', DK(4)))
  CANH.应 = {
    lon: 1, dat: 930, D: 8.6,
    vai: {
      ba: { ai: 'ba', x: 180, y: 930, lon: 3 },
      muc: { ai: 'muctinh', x: 520, y: 930, lon: 3.6, them: ['mieng 0 cuoi 2.3 ngang 3.6 ha 4.3 cuoi 7.0 cuoito'] },
      tt: { ai: 'thien51f', x: 886, y: 590, lon: 1.35, rieng: 1, them: ['mieng 0 ngang 6.6 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, b = the.ba, t = the.tt; anTay(p); anTay(t); t.dat = 0
      toiCho(p, vai.muc.m, xMuc1(ta), 930)
      const di = (ta > 0.6 && ta < 2.0) || (ta > 3.8 && ta < 4.8)
      if (di) { chanChay(p, ta * 2, 1); p.dy -= 6 * Math.abs(S(ta * 8)); p.rot += ta < 3 ? 6 : -6 }
      if (ta < 2.2) p.gx = 0.9; else if (ta < 3.7) { p.gx = 0.9; p.gy = -0.3 } else if (ta < 7.0) { p.gx = -0.9; p.gy = 0.7 } else p.mat = 'vui'
      const hien_ = nay((ta - 2.15) / 0.35)
      t.hien = ta > 2.15 ? Math.max(0.01, hien_) : 0
      const lac = khoang(ta, 2.5, 3.7, 0.15)
      toiCho(t, vai.tt.m, xMuc1(ta) + 172, 588 + 7 * S(ta * 5) - 12 * xung(ta, 6.7, 7.1) - 12 * xung(ta, 7.2, 7.6))
      t.rot += 24 * lac * S((ta - 2.5) * 12); t.dx += 8 * lac * S((ta - 2.5) * 12)
      t.gx = -0.9; if (ta > 6.6) t.mat = 'vui'
      b.gx = 0.8; b.gy = 0.6; if (ta > 0.3 && ta < 3.8) { b.mat = 'buon'; b.q += 0.04 * S(ta * 9) * (ta < 1.4 ? 1 : 0) }
      if (ta > 7.0) { b.mat = 'vui'; b.dy -= 8 * Math.abs(S((ta - 7) * 4)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mt = x.vai.tt.m, sau = lop(x, x.sau), canh_ = lop(x, x.sau), tui = lop(x), cam_ = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, t = the.tt
        let s = nen('#cdeafd') + mien('M-20 640Q220 540 470 640T1044 600V930H-20Z', '#bfe3b4') + san(924, '#c9bba6', '#93826a')
        for (const X of [90, 420, 750]) s += khoiW(X, 330, 190, 250, 16, '#f4d9b0') + mien(`M${X - 18} 340L${X + 95} 250L${X + 208} 340Z`, '#c9705a') + khoiW(X + 26, 390, 56, 60, 8, '#bfe6f6') + khoiW(X + 112, 390, 56, 60, 8, '#bfe6f6')
        sau(mo(h, s))
        let w = ''
        if (t.hien > 0.05) { const [ax, ay] = Mt.raSan(t, [0, -52]); for (const b_ of [-1, 1]) w += G(ax + b_ * 48, ay, b_ * (14 * S(ta * 14)), t.hien, `<g transform="scale(${b_} 1)">${mien('M0 6C10-44 54-58 84-48Q74-36 78-28Q62-24 64-12Q48-10 46 2Q26 0 0 22Z', '#fffdf6', DK(5))}</g>`) }
        canh_(mo(h, w))
        // Túi giấy: cụ đánh rơi, nằm nghiêng; sau đó dựng lên để đựng cam.
        const roi = tron1((ta - 0.3) / 0.45), dung_ = tron1((ta - 4.6) / 0.4)
        const bx = tron(tron(300, 338, roi), 316, dung_), by = tron(tron(790, 896, roi), 920, dung_) - 60 * S(PI * roi), bg = tron(tron(0, 84, roi), 0, dung_)
        const trong = CAM.filter((_, i) => ta > tNhat(i) + 0.55).length
        let tuiS = ''
        for (let i = 0; i < trong; i++) tuiS += quaCam([-26, 26, 0][i], [-84, -86, -106][i])
        tuiS += mien('M-56-84L-42-70L-26-84L-10-70L6-84L22-70L38-84L56-74L48 0H-48Z', '#d9a25c', DK(8)) + net('M-24-52V-18M24-52V-18', '#a86a34', 8)
        tui(mo(h, G(bx, by, bg, 1, tuiS)))
        let c = ''
        CAM.forEach(([X, Y], i) => {
          const lan = tron1((ta - 0.6 - i * 0.12) / 0.75), t0 = tNhat(i)
          if (ta < 0.6 || ta > t0 + 0.55) return
          let q = [tron(330, X, lan), tron(880, Y, lan) - 46 * Math.abs(S(lan * PI * 2)) * (1 - lan)], g = lan * 320
          if (ta > t0 + 0.2) { const u = tron1((ta - t0 - 0.2) / 0.35); q = [tron(X, 316, u), tron(Y, 826, u) - 90 * S(PI * u)]; g = u * 200 }
          c += quaCam(q[0], q[1], g)
        })
        const i = Math.max(0, Math.min(2, Math.floor((ta - 4.9) / 0.68)))
        const lam = ta > 4.85 && ta < tNhat(2) + 0.6
        if (lam) {
          const t0 = tNhat(i), u = tron1((ta - t0 - 0.2) / 0.35), v = tron1((ta - t0 + 0.12) / 0.3)
          const dich = ta < t0 + 0.2 ? [tron(i ? 316 : 500, CAM[i][0], v), tron(i ? 826 : 860, CAM[i][1], v)] : [tron(CAM[i][0], 316, u), tron(CAM[i][1], 826, u) - 90 * S(PI * u)]
          const [mx, my] = Mm.raSan(p, [0, 0])
          chuyen(T[0], Mm, p, -1, 1, [(mx + dich[0]) / 2 - 20, Math.min(my - 150, dich[1] - 80)], [dich[0] + 20, dich[1] - 20])
        } else thaTua(T[0], Mm, p, -1)
        thaTua(T[1], Mm, p, 1)
        cam_(mo(h, c))
        let o = ''
        if (t.hien > 0.05) { const [ax, ay] = Mt.raSan(t, [0, -132]); o += G(ax, ay - 6, 0, t.hien, ov(0, 0, 46, 14, 'none', `stroke="#fffdf6" stroke-width="20"`) + ov(0, 0, 46, 14, 'none', `stroke="#f2b22e" stroke-width="11"`)) }
        if (ta > 2.5 && ta < 3.7) { const [ax, ay] = Mt.raSan(t, [0, -70]); o += net2(`M${f(ax - 96)} ${f(ay - 34)}q-18 34 0 68M${f(ax + 96)} ${f(ay - 34)}q18 34 0 68`, DO, 12, 8) + cheo(ax, ay - 170, nay((ta - 2.6) / 0.25), 34) }
        o += tim(250, 520 - 12 * Math.abs(S(ta * 4)), nay((ta - 7.1) / 0.35))
        const [ax, ay] = Mt.raSan(t, [0, -70]); o += tich(ax, ay - 170, nay((ta - 7.0) / 0.3), XANH, 48)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 该: chót tua lấm bẩn, xà phòng sáng lên, rửa trước khi ăn ================= */
  /* 0.3–1.1 vươn tới bánh · 1.2 khựng, nhìn vệt bẩn · 2.0 xà phòng sáng · 2.5 sang bồn · 3.1–4.6 rửa · 4.9 sạch · 5.6 lấy bánh ăn. */
  const xRua = (ta) => tron(tron(318, 650, tron1((ta - 2.5) / 0.5)), 318, tron1((ta - 4.9) / 0.55))
  CANH.该 = {
    lon: 1, dat: 932, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 318, y: 932, lon: 3.8, them: ['mieng 0 cuoi 0.6 hato 1.25 ha 2.2 cuoi 5.9 hato 6.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p)
      toiCho(p, vai.muc.m, xRua(ta), 932)
      p.dy -= 20 * (xung(ta, 2.5, 3.0) + xung(ta, 4.9, 5.45))
      p.gx = 0.9
      if (ta < 1.2) p.gy = 0.4; else if (ta < 2.0) { p.gy = 0.1; p.rot += -5 } else if (ta < 3.0) p.gy = 0.2; else if (ta < 4.6) { p.gy = 0.6; p.q += 0.04 * S(ta * 15) } else if (ta < 5.6) p.mat = 'vui'; else if (ta > 6.5) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban_sau = lop(x, x.sau), do_ct = lop(x, x.sau), T = [tay2(x), tay2(x)], ban = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, ban_ = 1 - tron1((ta - 3.3) / 1.2)
        sau(mo(h, nen('#e3f2ec') + khoiW(-20, 130, 1044, 18, 0, '#cfe6dd') + khoiW(-20, 240, 1044, 18, 0, '#cfe6dd') + san(926, '#c9a57a', '#96734c')))
        // Bồn rửa, vòi nước, xà phòng.
        const chay = ta > 3.0 && ta < 4.7
        let c = khoiW(862, 812, 40, 122, 8, '#b9c6d2', DK(6)) + mien('M764 760H1000C994 820 950 842 882 842C814 842 770 820 764 760Z', '#fffdf6', DK(9)) + ov(882, 760, 118, 24, '#8fd0f0', DK(8))
        c += net2('M990 752V600Q990 560 940 560H912Q884 560 884 596', '#8f9aa3', 22, 10) + khoiW(940, 532, 36, 22, 8, '#e2554a', DK(5))
        if (chay) c += net('M884 608V752', '#4aa8e0', 20) + net(`M884 ${f(620 + (ta * 260) % 60)}v34M884 ${f(690 + (ta * 260) % 50)}v30`, '#bfe6f6', 8)
        const sang = ta > 2.0 && ta < 3.2
        if (sang) c += cham(770, 726, 74 * nay((ta - 2.0) / 0.3), '#fff4a8') + net('M770 626v-30M700 660l-22-22M842 660l22-22M680 730h-30', '#f2a81a', 13)
        c += G(770, 736, -8, 1 + 0.12 * (sang ? S(ta * 9) : 0), mien(hopTron(-48, -24, 48, 24, 20), '#f29ac0', DK(7)) + net('M-24-8H18', '#fffdf6', 9) + cham(36, -26, 13, '#fffdf6', DK(3)) + cham(52, -12, 8, '#fffdf6', DK(3)))
        do_ct(mo(h, c))
        // Tua phải: với bánh, đưa lên nhìn, rửa, rồi lấy bánh.
        const [mx, my] = Mm.raSan(p, [0, 0]), root = Mm.raSan(p, [22, -26])
        let B, C_, u
        const voi = tron1((ta - 0.3) / 0.8), ve = tron1((ta - 1.25) / 0.45), gio = [mx + 236, my - 252], Bg = [mx + 214, my - 70]
        if (ta < 2.45) { C_ = tron2([568, 800], gio, ve); B = tron2([490, 888], Bg, ve); u = voi }
        else if (ta < 4.85) { const vao = tron1((ta - 2.9) / 0.3), co = ta > 3.1 && ta < 4.6 ? 1 : 0; C_ = tron2(gio, [868 + 24 * S(ta * 15) * co, 750 + 8 * C(ta * 15) * co], vao); B = tron2(Bg, [(mx + 868) / 2 + 30, 676], vao); u = 1 }
        else if (ta < 5.6) { C_ = gio; B = Bg; u = 1 }
        else { const lay = tron1((ta - 5.6) / 0.35), an = tron1((ta - 6.1) / 0.45); C_ = tron2(tron2(gio, [640, 806], lay), [mx + 52, my - 92], an); B = tron2(tron2(Bg, [500, 900], lay), [mx + 186, my - 40], an); u = 1 }
        chuyen(T[1], Mm, p, 1, u, B, C_)
        thaTua(T[0], Mm, p, -1)
        // Bàn bánh đứng sau mực; bánh đang cầm thì vẽ trước tua.
        const lay = tron1((ta - 6.0) / 0.15), an = kep((ta - 6.6) / 0.6)
        const cup = (bx, by, k) => G(bx, by, 0, k, mien('M-40-6H40L30 34H-30Z', '#d2a35c', DK(6)) + mien('M-46-4C-52-34-30-42-18-40C-16-62 20-62 18-40C34-42 52-32 46-4Q0 10-46-4Z', '#f6829e', DK(6)) + cham(0, -56, 12, '#e2231a', DK(4)))
        ban_sau(mo(h, khoiW(642, 866, 36, 66, 6, '#7a4a2a', DK(6)) + khoiW(578, 846, 164, 26, 12, '#a86a40', DK(8)) + ov(660, 844, 66, 16, '#fffdf6', DK(6)) + (ta < 6.0 ? cup(660, 812, 1) : '')))
        let b = ta < 6.0 ? '' : cup(tron(660, C_[0] + 6, lay), tron(812, C_[1] - 18, lay), 1 - an * 0.9)
        // Vệt bùn nâu bám trên chót tua (loang lổ, nhỏ giọt), rửa thì trôi.
        if (u > 0.5 && ban_ > 0.02) {
          let d = ''
          for (const [v, k, g] of [[0.97, 1.3, 20], [0.84, 1, 140], [0.72, 0.75, 250]]) { const q = trenTua(root, B, C_, v); d += G(q[0], q[1], g, k, mien('M-22-4Q-24-20-6-16Q4-28 12-14Q28-14 20 0Q30 14 12 14Q6 28-6 16Q-26 22-18 6Q-28 2-22-4Z', '#a9713a', 'stroke="#e8c08a" stroke-width="3"') + cham(-4, -2, 6, '#7a4a24')) }
          const q = trenTua(root, B, C_, 0.95), r = (ta * 1.3) % 1
          d += mo(S(PI * r), giot(q[0] + 6, q[1] + 26 + 60 * r, 0.8, '#a9713a'))
          b += `<g opacity="${r2(ban_)}">${d}</g>`
        }
        ban(mo(h, b))
        let o = ''
        if (ta > 1.3 && ta < 2.4) { const q = trenTua(root, B, C_, 0.9); o += `<circle cx="${f(q[0])}" cy="${f(q[1])}" r="${f(74 * nay((ta - 1.3) / 0.25))}" fill="none" stroke="${nhayDo(1.3, 2.5)(ta) > 0.5 ? DO : '#f2a81a'}" stroke-width="13"/>` }
        if (chay) for (let i = 0; i < 9; i++) { const u_ = (ta * 0.9 + i * 0.111) % 1; o += mo(S(PI * u_), cham(f(840 + ((i * 53) % 110) - 40), f(752 - u_ * 120), 12 + (i % 3) * 7, '#fffdf6', 'stroke="#7fb8d9" stroke-width="5"')) }
        if (ta > 4.75 && ta < 5.7) { const q = trenTua(root, B, C_, 0.92); o += chumSao([[q[0] - 58, q[1] - 40, 30], [q[0] + 40, q[1] - 56, 40], [q[0] + 58, q[1] + 24, 24]], ta, nay((ta - 4.75) / 0.3), '#f2a81a') }
        o += tich(700, 380, nay((ta - 4.9) / 0.35) * (1 + (ta > 7 ? 0.08 * nhayDo(7, 8.6)(ta) : 0)), XANH, 66)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 须: ba ổ khoá, đủ cả ba chìa cửa mới mở ================= */
  /* Ổ 1 (0.8), ổ 2 (2.3): đẩy cửa vẫn kẹt, ✗ · ổ 3 (3.9): ✓ · 5.2 cửa mở. */
  const KHOA_Y = [590, 712, 834], tKhoa = [0.9, 2.4, 3.9], moCua = (ta) => tron1((ta - 5.1) / 0.8)
  CANH.须 = {
    lon: 1, dat: 940, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 270, y: 940, lon: 3.6, them: ['mieng 0 cuoi 1.6 meo 2.3 cuoi 3.1 meo 3.9 cuoi 5.4 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p)
      p.gx = 0.9
      let day = 0
      for (const t0 of [1.55, 3.05]) { const k = khoang(ta, t0 - 0.1, t0 + 0.55, 0.12); day += k; p.rot += 10 * k }
      toiCho(p, vai.muc.m, 270 + 40 * day, 940)
      if ((ta > 1.6 && ta < 2.2) || (ta > 3.1 && ta < 3.6)) p.mat = 'chat'
      if (ta > 5.3) { p.mat = 'vui'; p.dy -= 9 * Math.abs(S((ta - 5.3) * 4)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), cua = lop(x, x.sau), T = [tay2(x), tay2(x)], chia_ = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, m = moCua(ta)
        sau(mo(h, nen('#e8ddf2') + san(932, '#b08a6a', '#7f6048') + khoiW(446, 150, 512, 786, 30, '#8a5a30', DK(10)) + khoiW(474, 178, 456, 758, 14, '#fff2b0') + (m > 0.2 ? mien('M474 936H930L1000 1030H420Z', '#fff2b0', `opacity="${r2(m * 0.7)}"`) : '') + (m > 0.5 ? cham(700, 420, 90, '#ffd438') + net('M700 290v-44M700 550v44M570 420h-44M830 420h44M610 330l-30-30M790 330l30-30', '#ffd438', 16) + mien('M474 760Q620 640 760 760T930 740V936H474Z', '#8fcf7a') : '')))
        let ket = 0
        for (const t0 of [1.55, 3.05]) ket += khoang(ta, t0, t0 + 0.55, 0.08)
        const rung_ = 9 * S(ta * 44) * ket, rong_ = tron(456, 66, m), x0 = 930 - rong_
        let c = khoiW(x0 + rung_, 178, rong_, 758, 14, '#c47a3c', DK(10))
        if (m < 0.6) c += mo(1 - m * 1.7, khoiW(x0 + 60 + rung_, 230, rong_ - 120, 230, 16, '#a86230', DK(6)) + cham(x0 + rong_ - 70 + rung_, 620, 24, '#ffd05a', DK(6)))
        // Ba ổ khoá ở mép trái cửa.
        KHOA_Y.forEach((Y, i) => {
          if (m > 0.05) return
          const mo_ = tron1((ta - tKhoa[i] - 0.15) / 0.3), xong = mo_ > 0.5, cho = !xong && ket > 0.05
          c += G(544 + rung_, Y, 0, 1 + 0.12 * xung(ta, tKhoa[i] + 0.2, tKhoa[i] + 0.55), khoiW(-66, -40, 34, 30, 6, '#b9c6d2', DK(5))
            + net2(`M-28 ${f(-24 - 26 * mo_)}V${f(-46 - 26 * mo_)}Q-28 ${f(-74 - 26 * mo_)} 0 ${f(-74 - 26 * mo_)}Q28 ${f(-74 - 26 * mo_)} 28 ${f(-46 - 26 * mo_)}V${f(-24 - 58 * mo_)}`, '#8f9aa3', 15, 8)
            + mien(hopTron(-52, -30, 52, 46, 18), xong ? XANH : cho && S(ta * 22) > 0 ? DO : '#f2b22e', DK(8)) + cham(0, 0, 13, M.muc) + net('M0 6V24', M.muc, 10))
        })
        cua(mo(h, c))
        const i = ta < tKhoa[1] - 0.5 ? 0 : ta < tKhoa[2] - 0.6 ? 1 : 2, t0 = tKhoa[i]
        const cam_ = tron1((ta - t0 + 0.55) / 0.4) * (1 - tron1((ta - t0 - 0.5) / 0.25))
        const Y = KHOA_Y[i], vao = tron1((ta - t0 + 0.3) / 0.3), xoay = 90 * tron1((ta - t0) / 0.25)
        const kx = tron(440, 472, vao), tip = [kx - 62, Y + 22]
        const [mx, my] = Mm.raSan(p, [0, 0])
        if (cam_ > 0.01) chuyen(T[1], Mm, p, 1, cam_, [mx + 172, Math.min(my - 56, Y + 130)], tip)
        else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        chia_(mo(h, cam_ > 0.85 ? G(kx, Y + 8, 0, 1, `<g transform="scale(1 ${r2(C(xoay * PI / 180) * 0.6 + 0.4)})">` + cham(-38, 0, 34, '#ffd438', DK(8)) + cham(-38, 0, 12, '#e8ddf2', DK(4)) + net2('M-6 0H62M42 0V26M60 0V22', '#e8a81a', 15, 9) + '</g>') + cuon(kx - 58, Y + 32, -10, Mm, 0.8) : ''))
        let o = ''
        for (const t of [1.6, 3.1]) if (ta > t && ta < t + 0.65) o += cheo(702, 330, nay((ta - t) / 0.2), 62)
        o += tich(702, 330, nay((ta - 4.35) / 0.3) * (1 - tron1((ta - 5.1) / 0.3)), XANH, 80)
        if (ta > 5.6) o += chumSao([[430, 250, 34], [990, 330, 30], [420, 560, 24], [700, 130, 40]], ta, nay((ta - 5.6) / 0.4), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 必: thả ba lần, lần nào cũng rơi ================= */
  /* Ba lần thả (0.4, 2.2, 4.0): táo rơi, nảy, lăn vào chỗ 1, 2, 3 · 6.0 mực gật đầu chắc nịch, ba số nháy đỏ. */
  const tTha = (i) => 0.4 + i * 1.8, CHO = [560, 724, 888]
  const tao = (x, y, g = 0) => G(x, y, g, 1, mien('M0-40C22-56 58-44 56-4C54 34 30 56 0 46C-30 56-54 34-56-4C-58-44-22-56 0-40Z', '#e2453a', DK(8)) + net('M-32-16Q-28-32-12-34', '#fffdf6', 10) + net('M0-40Q0-58 10-66', '#6b4020', 9) + mien('M10-52q22-22 40-8q-18 20-40 8Z', '#3fae5a', DK(4)))
  CANH.必 = {
    lon: 1, dat: 762, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 214, y: 762, lon: 3.4, them: ['mieng 0 cuoi 1.4 ha 2.2 cuoi 3.2 ha 4.0 cuoi 5.0 ngang 6.0 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p)
      p.gx = 0.9
      const i = Math.max(0, Math.min(2, Math.floor((ta - 0.4) / 1.8))), t = ta - tTha(i)
      if (ta < 5.8) p.gy = t > 0.85 && t < 1.8 ? 0.9 : -0.1
      else { p.mat = ta > 6.1 ? 'vui' : null; p.gx = 0 }
      const gat = xung(ta, 6.0, 6.5) + xung(ta, 6.6, 7.1)
      p.q += 0.14 * gat; p.rot += 12 * gat
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), T = [tay2(x), tay2(x)], tao_ = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, do_ = ta > 6.0 && nhayDS(ta, 6.0, 8.4)
        let s = nen('#fdeac4') + san(938, '#c9996a', '#8f6a43') + khoiW(640, 150, 270, 230, 22, '#bfe4f7', VT) + net('M775 158V372M648 265H902', '#fffdf6', 14) + ov(708, 222, 40, 20, '#fffdf6') + ov(742, 212, 30, 24, '#fffdf6')
        s += khoiW(80, 756, 268, 182, 18, '#c47a3c', DK(9)) + net('M104 800H324M104 892H324M110 800L320 892M320 800L110 892', '#a86230', 12)
        sau(mo(h, s))
        const i = Math.max(0, Math.min(2, Math.floor((ta - 0.4) / 1.8))), t = ta - tTha(i)
        const cam_ = tron1(t / 0.3) * (1 - tron1((t - 0.95) / 0.3))
        const mo_tua = t > 0.75 ? 16 : 0
        const [mx, my] = Mm.raSan(p, [0, 0])
        if (ta > 0.4 && ta < 5.6 && cam_ > 0.01) chuyen(T[1], Mm, p, 1, cam_, [mx + 196, my - 80], [428 - mo_tua, 556 - mo_tua]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let a = ''
        for (let k = 0; k < 3; k++) {
          const u = ta - tTha(k)
          if (u < 0.15) continue
          let X = 462, Y = 522, g = 0
          if (u < 0.75) a += tao(X, Y, 0).replace('scale(1)', `scale(${r2(nay((u - 0.15) / 0.3))})`)
          else {
            const roi = kep((u - 0.75) / 0.42), nay_ = xung(u, 1.17, 1.45), lan = tron1((u - 1.45) / 0.45)
            Y = tron(522, 884, roi * roi) - 70 * nay_; X = tron(462, CHO[k], lan); g = lan * 360
            a += tao(X, Y, g)
          }
        }
        tao_(mo(h, a + (ta > 0.4 && ta < 5.6 && cam_ > 0.95 && t < 0.75 ? cuon(442, 560, -20, Mm, 0.8) : '')))
        let o = ''
        if (t > 0.8 && t < 1.18 && ta < 5.6) { const r = kep((t - 0.75) / 0.42), y = tron(522, 884, r * r) - 74; o += net2(`M462 ${f(y - 90)}V${f(y)}M428 ${f(y - 56)}V${f(y - 6)}M496 ${f(y - 56)}V${f(y - 6)}`, DO, 13, 8) }
        if (t > 1.15 && t < 1.4 && ta < 5.6) o += net('M386 930l-36-20M538 930l36-20M400 896h-40M524 896h40', '#a86230', 12)
        CHO.forEach((X, k) => { const t0 = tTha(k) + 1.85; o += G(X, 742, 0, nay((ta - t0) / 0.3) * (1 + (do_ ? 0.1 : 0)), cham(0, 0, 54, do_ ? DO : '#f2a81a', 'stroke="#fffdf6" stroke-width="10"') + so(0, 0, k + 1, 70, '#fffdf6')) })
        o_(mo(h, o))
      }
    },
  }

  /* ================= 可: thử nước bằng chót tua, được, nhảy vào tắm ================= */
  /* 0.6–1.8 nhúng chót tua · 1.9 cười · 2.2 ✓ · 3.0–3.8 nhảy vào bồn · 4–8 tắm, bọt. */
  CANH.可 = {
    lon: 1, dat: 930, D: 8,
    vai: { muc: { ai: 'muctinh', x: 214, y: 930, lon: 3.5, them: ['mieng 0 cuoi 1.0 ha 1.8 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p)
      const u = tron1((ta - 2.95) / 0.85)
      toiCho(p, vai.muc.m, tron(214, 690, u), tron(930, 786, u) - 320 * S(PI * u))
      p.dat = u > 0.05 ? 0 : 1
      p.rot += 9 * tron1((ta - 0.6) / 0.4) * (1 - tron1((ta - 1.8) / 0.3))
      p.q += 0.1 * xung(ta, 2.7, 3.0) - 0.1 * xung(ta, 3.1, 3.7) + 0.14 * xung(ta, 3.8, 4.2)
      if (ta < 1.9) { p.gx = 0.9; p.gy = 0.5 } else if (ta < 2.95) { p.mat = 'vui' } else if (ta > 3.9) { p.mat = 'vui'; p.rot += 4 * S((ta - 3.9) * 3.4) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), T = [tay2(x), tay2(x)], bon = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, do_ = ta > 2.2 && nhayDS(ta, 2.2, 3.6)
        let s = nen('#d4eef6')
        for (let X = 80; X < 1000; X += 130) s += net(`M${X} -20V600`, '#bfe0ec', 8)
        for (let Y = 150; Y < 600; Y += 150) s += net(`M-20 ${Y}H1044`, '#bfe0ec', 8)
        s += san(924, '#c9b08a', '#8f7a54') + ov(690, 718, 278, 46, '#8fd0f0', DK(9))
        sau(mo(h, s))
        const nhung = tron1((ta - 0.55) / 0.5) * (1 - tron1((ta - 1.75) / 0.4))
        const [mx, my] = Mm.raSan(p, [0, 0])
        if (nhung > 0.01) chuyen(T[1], Mm, p, 1, nhung, [mx + 170, my - 290], [548, 706 + 6 * S(ta * 10)]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let b = mien('M412 724H968C962 838 912 896 838 896H542C468 896 418 838 412 724Z', '#fffdf6', DK(10)) + net('M400 724Q690 778 980 724', M.muc, 26) + net('M400 724Q690 778 980 724', '#fffdf6', 13)
        b += net2('M520 892L500 934M860 892L880 934', '#f2b22e', 28, 8) + net('M470 820Q690 866 910 820', '#bfe0ec', 14)
        if (nhung > 0.6) b += ov(550, 724, 52, 13, '#8fd0f0') + net('M498 724H602', '#fffdf6', 6)
        // Vịt đồ chơi.
        const nhun = 7 * S(ta * 3.2) + 26 * xung(ta, 3.8, 4.4)
        b += G(905, 700 - nhun, 8 * S(ta * 2.6), 1, mien('M-38 0C-44-30-14-34-2-24C-8-56 36-62 38-30L58-24L38-14C42 10 14 20-10 18C-30 16-40 12-38 0Z', '#ffd438', DK(6)) + cham(18, -36, 5, M.muc) + mien('M38-30L60-24L38-18Z', '#f29a1f', DK(3)))
        if (ta > 3.7) for (let i = 0; i < 13; i++) { const X = 470 + i * 36 + 8 * S(ta * 2 + i), Y = 736 + 12 * S(i * 2.3) + 4 * S(ta * 4 + i); b += cham(f(X), f(Y), f((18 + (i % 3) * 7) * nay((ta - 3.75 - i * 0.02) / 0.3)), '#fffdf6', 'stroke="#9cc9dd" stroke-width="5"') }
        bon(mo(h, b))
        let o = ''
        if (ta > 1.05 && ta < 2.0) { const u = (ta * 1.6) % 1; o += mo(1 - u, ov(550, 718, 36 + 70 * u, 10 + 14 * u, 'none', 'stroke="#fffdf6" stroke-width="9"')) + net2('M506 650q-14-20 0-40t0-40M596 658q-14-20 0-40t0-40', '#e8873a', 10, 8) }
        o += tich(884, 326, nay((ta - 2.15) / 0.35) * (1 + (do_ ? 0.1 : 0)) * (1 - tron1((ta - 7.7) / 0.3) * 0), XANH, 92)
        if (ta > 3.7 && ta < 4.5) for (let i = 0; i < 9; i++) { const u = (ta - 3.7) / 0.8, X = 690 + (i - 4) * 62 * (0.4 + u), Y = 700 - (130 + (i % 3) * 62) * S(PI * u); o += mo(1 - u, giot(X, Y, 1.2)) }
        if (ta > 4.2) for (let i = 0; i < 6; i++) { const u = (ta * 0.45 + i * 0.167) % 1; o += mo(S(PI * u), cham(f(500 + i * 78 + 20 * S(u * 9 + i)), f(640 - u * 380), 14 + (i % 3) * 8, '#fffdf6', 'stroke="#7fb8d9" stroke-width="6"')) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 肯: mèo lắc đầu hai lần, thấy cá thì gật, bước vào bồn ================= */
  /* 0.3–1.2 mực mời vào bồn · 1.2 lắc · 2.2 lắc · 3.2 đưa cá ra · 4.0–5.0 gật hai cái · 5.3–6.1 nhảy vào bồn. */
  NHAN_VAT.meo51f = { ...NHAN_VAT.conmeo, mon: (k) => NHAN_VAT.conmeo.mon(k).filter((l) => l.lop !== 'truoc') }
  const conCa = (x, y, g, k) => G(x, y, g, k, mien('M-46 0C-30-34 26-34 48 0C26 34-30 34-46 0Z', '#5fb6e0', DK(7)) + mien('M-40 0L-78-28L-70 0L-78 28Z', '#3d8fd0', DK(7)) + cham(22, -8, 8, '#fffdf6', DK(3)) + cham(23, -8, 3.5, M.muc) + net('M-6-14q10 14 0 28', '#3d8fd0', 6))
  CANH.肯 = {
    lon: 1, dat: 930, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 156, y: 930, lon: 3.6, them: ['mieng 0 cuoi 1.3 ha 2.0 meo 3.2 cuoi 4.1 cuoito'] }, meo: { ai: 'meo51f', x: 508, y: 930, lon: 2.6 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.meo; anTay(p)
      p.gx = 0.9; p.rot += 6 * tron1((ta - 0.4) / 0.4)
      if (ta > 1.6 && ta < 3.0) p.mat = 'buon'; else if (ta > 6.2) p.mat = 'vui'
      // Lắc đầu hai lượt, rõ từng lượt.
      let lac = 0
      for (const t0 of [1.2, 2.2]) lac += khoang(ta, t0, t0 + 0.7, 0.1) * S((ta - t0) * 2 * PI * 2.2)
      q.rot += 13 * lac; q.dx += 7 * lac
      if (ta > 1.2 && ta < 3.1) q.nham = 1
      q.gx = -0.9
      for (const t0 of [4.1, 4.65]) { const g = xung(ta, t0, t0 + 0.45); q.q += 0.2 * g; q.rot += -4 * g }
      const u = tron1((ta - 5.3) / 0.8)
      toiCho(q, vai.meo.m, tron(508, 806, u), tron(930, 856, u) - 240 * S(PI * u))
      q.dat = u > 0.05 ? 0 : 1
      if (ta > 6.2) { q.mat = 'vui'; q.dy -= 4 * Math.abs(S((ta - 6.2) * 3.4)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.meo.m, sau = lop(x, x.sau), T = [tay2(x), tay2(x)], ca_ = lop(x), bon = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.meo
        let s = nen('#f6e3f0')
        for (let X = 80; X < 1000; X += 130) s += net(`M${X} -20V560`, '#ecd0e3', 8)
        s += san(924, '#c9b08a', '#8f7a54') + ov(806, 752, 180, 30, '#8fd0f0', DK(8))
        sau(mo(h, s))
        const moi = tron1((ta - 0.4) / 0.35) * (1 - tron1((ta - 1.7) / 0.3)), dua = tron1((ta - 3.15) / 0.45) * (1 - tron1((ta - 5.4) / 0.4))
        const [mx, my] = Mm.raSan(p, [0, 0])
        const nem = tron1((ta - 5.3) / 0.7)
        const caX = tron(300, 374, dua) + 6 * S(ta * 7), caY = 690 + 8 * S(ta * 5)
        if (dua > 0.01) chuyen(T[1], Mm, p, 1, dua, [mx + 204, my - 72], [caX - 46, caY + 20])
        else if (moi > 0.01) chuyen(T[1], Mm, p, 1, moi, [mx + 184, my - 60], [mx + 226 + 16 * S(ta * 9), my - 172]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        // Cá được tung theo vào bồn, mèo đuổi theo.
        ca_(mo(h, dua > 0.3 && nem < 0.99 ? conCa(tron(caX, 812, nem), tron(caY, 740, nem) - 330 * S(PI * nem), -14 + 8 * S(ta * 9) + 200 * nem, 1) + (nem < 0.05 ? cuon(caX - 48, caY + 20, -40, Mm, 0.7) : '') : ''))
        let b = mien('M620 752H992C988 842 950 898 890 898H722C662 898 624 842 620 752Z', '#fffdf6', DK(10)) + net('M610 752Q806 794 1000 752', M.muc, 24) + net('M610 752Q806 794 1000 752', '#fffdf6', 12) + net2('M704 894L688 934M908 894L924 934', '#f2b22e', 24, 8) + net('M668 836Q806 868 944 836', '#bfe0ec', 12)
        for (let i = 0; i < 9; i++) { const X = 660 + i * 37 + 6 * S(ta * 2 + i), Y = 764 + 9 * S(i * 2.3); b += cham(f(X), f(Y), 20 + (i % 3) * 6, '#fffdf6', 'stroke="#9cc9dd" stroke-width="5"') }
        bon(mo(h, b))
        let o = ''
        for (const t0 of [1.2, 2.2]) if (ta > t0 && ta < t0 + 0.75) { const [cx, cy] = Mc.raSan(q, [0, -80]); o += net2(`M${f(cx - 126)} ${f(cy - 40)}q-20 40 0 80M${f(cx + 126)} ${f(cy - 40)}q20 40 0 80`, DO, 13, 8) }
        const [cx, cy] = Mc.raSan(q, [0, -130])
        const n = [1.35, 2.35].filter((t) => ta > t).length
        if (ta < 3.9) for (let i = 0; i < n; i++) o += cheo(450 + i * 110, 470, nay((ta - [1.35, 2.35][i]) / 0.25), 36)
        o += tich(508, 470, nay((ta - 4.3) / 0.3) * (1 - tron1((ta - 5.3) / 0.3)), XANH, 66)
        if (ta > 6.3) o += tim(806, 420 - 14 * Math.abs(S(ta * 4)), 1.3 * nay((ta - 6.3) / 0.4), nhayDo(6.6, 8.6)(ta) > 0.5 ? DO : '#e2486a')
        if (ta > 6.0 && ta < 6.7) for (let i = 0; i < 6; i++) { const u = (ta - 6.0) / 0.7; const b_ = i % 2 ? 1 : -1; o += mo(1 - u, giot(806 + b_ * (96 + i * 14 + 40 * u), 750 - (60 + (i % 3) * 50) * S(PI * u), 1.1)) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 更: ba quả ớt, lửa mỗi quả một to hơn ================= */
  /* Mỗi 1.6 s một quả (0.4, 2.0, 3.6), lửa ba mức · 4.6 cháy cả lông mày · 6–8 ba mức cạnh nhau nháy đỏ. */
  const tOt = (i) => 0.4 + i * 1.6, CO_LUA = [[190, 86], [370, 170], [640, 290]]
  const ngonLua = (L, H, t) => {
    const n = 4, song = (i) => 0.1 * H * S(t * 23 + i * 2.1)
    let d = 'M0-14'
    for (let i = 1; i <= n; i++) { const u = i / n, x0 = L * (u - 0.5 / n), x1 = L * u, w = H * 0.5 * u; d += `Q${f(x0)} ${f(-w * 1.25 - song(i))} ${f(x1 - (i === n ? 0 : L * 0.04))} ${f(-w * (i === n ? 0.6 : 0.62))}` }
    d += `L${f(L * 0.88)} ${f(-H * 0.16)}L${f(L * 1.06)} ${f(song(1))}L${f(L * 0.88)} ${f(H * 0.18)}L${f(L)} ${f(H * 0.3)}`
    for (let i = n; i >= 1; i--) { const u = (i - 1) / n, xm = L * (u + 0.5 / n), w = H * 0.5 * (u + 1 / n); d += `Q${f(xm)} ${f(w * 1.25 + song(i + 2))} ${f(L * u)} ${f(i === 1 ? 14 : H * 0.31 * u)}` }
    return d + 'Z'
  }
  const lua = (x, y, g, L, H, t) => (L < 4 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})">${mien(ngonLua(L, H, t), '#e2401f', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"')}${mien(ngonLua(L * 0.76, H * 0.66, t + 0.4), '#f7941d')}${mien(ngonLua(L * 0.5, H * 0.34, t + 0.9), '#ffe14a')}</g>`)
  const ot = (x, y, g, k) => G(x, y, g, k, mien('M-20-30C20-36 34 0 26 26C20 46 4 60-22 62C-8 44-4 30-10 14C-30 6-40-20-20-30Z', '#d8261c', DK(7)) + net('M-18-30Q-14-52 4-56', '#3f8f4a', 11) + net('M-8-20Q10-18 14 0', '#ff8a7a', 7))
  CANH.更 = {
    lon: 1, dat: 944, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 262, y: 944, lon: 3.8, them: [`mieng 0 cuoi ${tOt(0) + 0.2} hato ${tOt(0) + 0.55} ha ${tOt(0) + 1.3} ngang ${tOt(1) + 0.2} hato ${tOt(1) + 0.55} ha ${tOt(1) + 1.3} ngang ${tOt(2) + 0.2} hato ${tOt(2) + 0.55} ha 5.4 khoc 6.4 hau`] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p)
      for (let i = 0; i < 3; i++) { const g = khoang(ta, tOt(i) + 0.55, tOt(i) + 1.3, 0.12); p.rot -= (3 + 3 * i) * g; p.dx -= (1 + 2 * i) * g + 0.7 * i * g * S(ta * 40); if (g > 0.4) p.mat = i ? 'chat' : 'tron' }
      if (ta > 4.9 && ta < 6.2) p.mat = 'xoay'; else if (ta >= 6.2) p.mat = 'lo'
      p.gx = 0.5
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, do_ = ta > 6.0 && nhayDS(ta, 6.0, 8.4)
        let s = nen('#fde8c8') + san(936, '#c9996a', '#8f6a43')
        s += khoiW(30, 876, 120, 62, 10, '#a86a40', DK(7)) + ov(90, 874, 70, 18, '#fffdf6', DK(7))
        for (let i = 0; i < 3; i++) if (ta < tOt(i)) s += ot(66 + i * 24, 842, 14 - i * 12, 0.62)
        // Ba ô: mức lửa 1, 2, 3 đặt cạnh nhau.
        CO_LUA.forEach((_, i) => {
          const X = 194 + i * 318, xong = ta > tOt(i) + 0.7, k = xong ? nay((ta - tOt(i) - 0.7) / 0.35) : 0
          let c = khoiW(-148, -180, 296, 360, 36, xong ? '#fff6c2' : '#f4ead6', `stroke="${i === 2 && do_ ? DO : M.muc}" stroke-width="${do_ ? 13 : 8}"`)
          if (xong) c += G(0, 90, 0, k, lua(0, 0, -90, [100, 170, 250][i], [76, 134, 200][i], ta))
          if (xong) for (let j = 0; j <= i; j++) c += ot((j - i / 2) * 62, 126, -20, 0.66)
          s += G(X, 216, 0, 1 + (do_ ? 0.02 * (i + 1) : 0), c)
        })
        sau(mo(h, s))
        const i = Math.max(0, Math.min(2, Math.floor((ta - 0.4) / 1.6))), t = ta - tOt(i)
        const gan = tron1(t / 0.4), ve = tron1((t - 0.55) / 0.3), [mx, my] = Mm.raSan(p, [0, -40])
        const cam_ = ta > 0.4 && ta < tOt(2) + 0.95 ? tron1(t / 0.15) * (1 - ve) : 0
        const C_ = tron2([104, 842], [mx - 34, my + 22], gan)
        if (cam_ > 0.01) chuyen(T[0], Mm, p, -1, cam_, [Math.min(C_[0], mx - 190) + 20, Math.max(C_[1] + 90, my + 90)], [C_[0] - 26, C_[1] + 22]); else thaTua(T[0], Mm, p, -1)
        thaTua(T[1], Mm, p, 1)
        let o = ''
        if (cam_ > 0.3 && t < 0.55) o += ot(C_[0], C_[1], 60 * gan, 1 - 0.6 * tron1((t - 0.42) / 0.13)) + cuon(C_[0] - 24, C_[1] + 22, -30, Mm, 0.7)
        for (let k = 0; k < 3; k++) {
          const g = tron1((ta - tOt(k) - 0.55) / 0.25) * (1 - tron1((ta - tOt(k) - 1.3) / 0.25))
          if (g > 0.01) o += lua(mx + 34, my + 14, k === 2 ? -6 : 0, CO_LUA[k][0] * g, CO_LUA[k][1] * g, ta)
        }
        // Lông mày: hai nét dày phía trên mắt; quả thứ ba thì bốc cháy, còn lại xoăn tít.
        const chay = khoang(ta, 4.55, 6.3, 0.2), xoan = tron1((ta - 6.1) / 0.3)
        const may = (b) => { const d = xoan > 0.5 ? `M${b * 8} -65l${b * 2.5} -3l${b * 2.5} 3l${b * 2.5} -3l${b * 2.5} 3` : `M${b * 6} -64Q${b * 13} -70 ${b * 21} -65`; return net(d, xoan > 0.5 ? '#8d8a92' : '#e0a06a', xoan > 0.5 ? 3.6 : 4.6) }
        o += theo(Mm, p, may(-1) + may(1))
        if (chay > 0.02) for (const b of [-1, 1]) { const [X, Y] = Mm.raSan(p, [b * 14, -69]); o += lua(X, Y, -90, 110 * chay, 64 * chay, ta + b) }
        if (ta > 6.0) for (let j = 0; j < 4; j++) { const u = (ta * 0.7 + j * 0.25) % 1, b_ = j % 2 ? 1 : -1, [X, Y] = Mm.raSan(p, [b_ * 34, -112]); o += mo(S(PI * u) * 0.9, cham(f(X + b_ * u * 60 + 10 * S(u * 7 + j)), f(Y - u * 120), 12 + 18 * u, '#8d8a92', 'stroke="#fffdf6" stroke-width="4"')) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 越: thêm một bánh, bụng to thêm một nấc ================= */
  /* Năm cái bánh (mỗi 1.15 s), bụng nở liền mạch theo từng cái · 6.4–8 tròn vo, lắc lư. */
  const tBanh = (i) => 0.4 + i * 1.15
  const bung = (ta) => [0, 1, 2, 3, 4].reduce((a, i) => a + muot((ta - tBanh(i) - 0.55) / 0.75), 0) / 5
  /** Thân mực có bụng: b từ 0 (thường) tới 1 (tròn vo). */
  const thanB = (b) => {
    const side = [[12, -118.5, 1], [23, -108, 1], [32, -96, 0.9], [32.5, -87.5, 0.8], [23.5 + 2 * b, -82.5, 0.5], [26 + 9 * b, -68, 1], [31.5 + 30 * b, -46, 1], [30.5 + 34 * b, -26 + 2 * b, 1], [20 + 30 * b, -16 + 5 * b, 1]]
    return outline([[0, -124, 1], ...side, [0, -18 + 11 * b, 1], ...side.map(([x, y, k]) => [-x, y, k]).reverse()])
  }
  const banhNho = (x, y, k) => G(x, y, 0, k, mien('M-34-6H34L26 30H-26Z', '#d2a35c', DK(6)) + mien('M-40-4C-46-30-26-36-16-34C-14-54 18-54 16-34C30-36 46-28 40-4Q0 8-40-4Z', '#f6829e', DK(6)) + cham(0, -48, 11, '#e2231a', DK(4)))
  CANH.越 = {
    lon: 1, dat: 944, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 390, y: 944, lon: 3.8, them: [`mieng 0 cuoi ${[0, 1, 2, 3, 4].map((i) => `${(tBanh(i) + 0.15).toFixed(2)} hato ${(tBanh(i) + 0.58).toFixed(2)} cuoi`).join(' ')} 6.5 cuoito`] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, b = bung(ta); anTay(p)
      m.dGoc ??= m.D
      const d = b < 0.004 ? m.dGoc : thanB(b)
      if (m.dD !== d) { m.than.setAttribute('d', (m.dD = d)); m.D = d }
      p.gx = 0.8; p.gy = 0.2
      for (let i = 0; i < 5; i++) p.q += 0.07 * xung(ta, tBanh(i) + 0.6, tBanh(i) + 0.95)
      if (ta > 6.4) { p.mat = 'vui'; p.rot += 7 * S((ta - 6.4) * 3.6) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = bung(ta)
        let s = nen('#dff0d8') + san(936, '#c9a57a', '#96734c') + khoiW(120, 150, 270, 230, 22, '#bfe4f7', VT) + net('M255 158V372M128 265H382', '#fffdf6', 14) + ov(188, 222, 40, 20, '#fffdf6') + ov(222, 212, 30, 24, '#fffdf6')
        s += khoiW(810, 700, 40, 236, 8, '#7a4a2a', DK(7)) + ov(830, 938, 90, 12, '#7a4a2a') + khoiW(656, 680, 340, 34, 16, '#a86a40', DK(8))
        // Bánh xếp hàng, ăn cái nào thì cả hàng dồn về phía mực.
        const don = [0, 1, 2, 3].reduce((a, i) => a + tron1((ta - tBanh(i) - 0.45) / 0.35), 0)
        for (let i = 0; i < 5; i++) if (ta < tBanh(i) + 0.05) s += banhNho(704 + (i - don) * 62, 646, 0.82)
        sau(mo(h, s))
        let c = ''
        if (b > 0.04) {
          // Rốn cho thấy đây là cái bụng.
          c += theo(Mm, p, `<g opacity="${r2(kep(b * 4))}">${net(`M-3 ${f(-17 + 5 * b)}q3 4 6 0`, '#fffdf6', 2.6)}</g>`)
        }
        const i = Math.max(0, Math.min(4, Math.floor((ta - 0.4) / 1.15))), t = ta - tBanh(i)
        const voi = tron1(t / 0.25) * (1 - tron1((t - 0.72) / 0.2)), ve_ = tron1((t - 0.25) / 0.32), [mx, my] = Mm.raSan(p, [0, -40])
        const C_ = tron2([704, 646], [mx + 46, my + 44], ve_)
        const goc_ = [22 + 36 * b, -26]
        if (voi > 0.01 && ta < tBanh(4) + 1.0) {
          const [gx, gy] = Mm.raSan(p, [50 + 36 * b, -30]), [ex, ey] = Mm.raSan(p, [42 + 36 * b, -6])
          const Bm = tron2([gx, gy], [Math.max(mx + 176 + 112 * b, (C_[0] + mx) / 2 + 40), Math.min(my + 116, C_[1] + 150)], voi), Cm = tron2([ex, ey], [C_[0] + 20, C_[1] + 22], voi)
          T[1](Mm, p, goc_, Mm.vaoRieng(p, Bm), Mm.vaoRieng(p, Cm))
        } else T[1](Mm, p, goc_, [50 + 40 * b, -30], [44 + 40 * b, -6])
        T[0](Mm, p, [-goc_[0], -26], [-50 - 40 * b, -30], [-44 - 40 * b, -6])
        if (t > 0.05 && t < 0.72 && ta < tBanh(4) + 1) c += banhNho(C_[0], C_[1], tron(0.82, 0.74, ve_) - 0.54 * tron1((t - 0.55) / 0.17))
        ve(mo(h, c))
        let o = ''
        for (let k = 0; k < 5; k++) { const u = (ta - tBanh(k) - 0.6) / 0.5; if (u > 0 && u < 1) { const w = 150 + 210 * bung(ta); o += mo(1 - u, net2(`M${f(390 - w - 30 * u)} 800q-20 34 0 68M${f(390 + w + 30 * u)} 800q20 34 0 68`, '#e8781f', 12, 8)) } }
        if (ta > 6.6) o += chumSao([[150, 540, 34], [690, 430, 40], [120, 760, 22]], ta, nay((ta - 6.6) / 0.4), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 尤: cây nào cũng thích, riêng kem dâu thích hơn hẳn ================= */
  /* 0.6–1.8 bốn tim nhỏ · 2.3 tim to gấp nhiều lần trên kem dâu · 2.6–8 mực mắt tim, tim to đập, nháy đỏ. */
  const KEM = [[112, '#8fd3b0'], [312, '#8a5a3a'], [512, '#f6829e'], [712, '#ffe3a0'], [912, '#9a8ad8']]
  const cayKem = (x, mau, dau) => G(x, 540, 0, 1, mien('M-40-96H40L0 26Z', '#d99a4e', DK(7)) + net('M-26-80L10-34M26-80L-10-34', '#9c6236', 6) + mien('M-58-96C-80-190 80-190 58-96q-14 16-29 0q-14 16-29 0q-14 16-29 0q-14 16-29 0Z', mau, DK(8)) + net('M-32-138Q-24-158-4-160', '#fffdf6', 10) + (dau ? mien('M0-148C-30-172-20-204 0-196C20-204 30-172 0-148Z', '#e2231a', DK(5)) + mien('M-16-198q16 12 32 0l-16-14Z', '#3fae5a', DK(3)) + cham(-7, -178, 3, '#ffd438') + cham(8, -172, 3, '#ffd438') : ''))
  CANH.尤 = {
    lon: 1, dat: 972, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 512, y: 972, lon: 3.3, them: ['mieng 0 cuoi 2.3 ha 3.2 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p)
      if (ta < 2.2) { p.gy = -0.9; p.gx = [-0.9, -0.5, 0.5, 0.9][Math.max(0, Math.min(3, Math.floor((ta - 0.5) / 0.4)))] }
      else { p.gy = -0.9; p.gx = 0 }
      if (ta > 2.5) { p.mat = 'tim'; p.dy -= 9 * Math.abs(S((ta - 2.5) * 3.6)) }
      p.q -= 0.08 * xung(ta, 2.3, 2.9)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, do_ = ta > 3.0 && nhayDS(ta, 3.0, 8.2)
        let s = nen('#d8ecfb') + san(966, '#c9b08a', '#8f7a54')
        s += khoiW(48, 566, 30, 402, 8, '#8a5a30', DK(6)) + khoiW(946, 566, 30, 402, 8, '#8a5a30', DK(6))
        if (ta > 2.3) s += ov(512, 440, 100 * nay((ta - 2.3) / 0.35), 140 * nay((ta - 2.3) / 0.35), do_ ? '#ffd2c8' : '#fff2b8', `stroke="${do_ ? DO : '#f2a81a'}" stroke-width="12"`)
        for (const [X, m] of KEM) s += cayKem(X, m, X === 512)
        s += khoiW(20, 550, 984, 40, 18, '#c47a3c', DK(9))
        sau(mo(h, s))
        const chi = tron1((ta - 2.7) / 0.4), [mx, my] = Mm.raSan(p, [0, 0])
        for (const b of [-1, 1]) { const T_ = T[(b + 1) / 2]; if (chi > 0.01) chuyen(T_, Mm, p, b, chi, [mx + b * 198, my - 58], [mx + b * 122, my - 128 + 12 * S(ta * 8 + b)]); else thaTua(T_, Mm, p, b) }
        let o = ''
        let k = 0
        KEM.forEach(([X]) => { if (X === 512) return; const t0 = 0.6 + k++ * 0.4; o += tim(X, 284 - 8 * Math.abs(S((ta - t0) * 3.4)), 0.72 * nay((ta - t0) / 0.3)) })
        const to = nay((ta - 2.3) / 0.45), dap = ta > 2.8 ? 0.09 * Math.abs(S((ta - 2.8) * 4.4)) : 0
        o += tim(512, 182, 3.6 * to * (1 + dap), do_ ? DO : '#e2486a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 挺: nếm, nhướng mày gật gù, bốn trên năm sao ================= */
  /* 0.4–1.6 gắp sủi cảo đưa vào miệng · 1.8 nhướng mày · 2.4–4.6 gật gù, bốn sao sáng lần lượt, sao thứ năm vẫn xám · 4.8–8 thích thú. */
  CANH.挺 = {
    lon: 1, dat: 948, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 404, y: 948, lon: 3.95, them: ['aomau luc', 'mieng 0 cuoi 0.8 hato 1.55 ngang 1.75 cuoi 1.95 ngang 2.15 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p); p.dat = 0
      if (ta < 1.6) { p.gx = 0.9; p.gy = 0.6 } else if (ta < 2.9) { p.gy = -0.2 } else if (ta < 4.8) { p.gy = -0.9; p.gx = 0 } else if (ta > 6.0) p.mat = 'vui'
      for (const t0 of [2.3, 3.2, 4.1, 5.2]) { const g = xung(ta, t0, t0 + 0.5); p.q += 0.11 * g }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f8e2d4') + khoiW(806, 330, 160, 150, 20, '#bfe4f7', VT) + net('M886 336V474M812 405H960', '#fffdf6', 11)
        sau(mo(h, s))
        let v = khoiW(-20, 920, 1044, 140, 0, '#c98d50') + net('M-20 920H1044', '#fffdf6', 12)
        const sc = (x_, y_, g, k) => G(x_, y_, g, k, mien('M-50 14C-46-20-24-34 0-34C24-34 46-20 50 14Q0 30-50 14Z', '#fbe9bd', DK(6)) + net('M-32-14q8 12 16-4q8 14 16-2q8 14 16 2q6 12 14 4', '#c79a4e', 6))
        v += ov(776, 904, 150, 46, '#fffdf6', DK(9)) + ov(776, 898, 112, 30, '#d8e8f2') + sc(728, 884, -10, 1) + sc(822, 888, 10, 1) + sc(776, 912, -4, 1)
        const t = tron1((ta - 0.4) / 0.35), len_ = tron1((ta - 0.9) / 0.55), [mx, my] = Mm.raSan(p, [0, -40])
        const C_ = tron2([762, 852], [mx + 52, my + 6], len_)
        if (ta > 0.7 && ta < 1.75) v += sc(C_[0], C_[1], -12, 0.85 * (1 - 0.8 * tron1((ta - 1.5) / 0.22)))
        ve(mo(h, v))
        const cam_ = t * (1 - tron1((ta - 1.85) / 0.3)), [ax, ay] = Mm.raSan(p, [0, 0])
        if (cam_ > 0.01) chuyen(T[1], Mm, p, 1, cam_, tron2([(ax + 762) / 2 + 70, 776], [ax + 184, my + 112], len_), [C_[0] + 108, C_[1] + 14]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (cam_ > 0.6) o += net2(`M${f(C_[0] + 20)} ${f(C_[1] - 6)}L${f(C_[0] + 150)} ${f(C_[1] + 6)}M${f(C_[0] + 16)} ${f(C_[1] + 18)}L${f(C_[0] + 150)} ${f(C_[1] + 30)}`, '#8a5a30', 11, 8) + cuon(C_[0] + 112, C_[1] + 14, 8, Mm, 0.75)
        // Lông mày nhướng cao, nhấp nhô thích thú.
        const nhuong = tron1((ta - 1.75) / 0.3), y = -63 - 8 * nhuong - 2.6 * nhuong * Math.abs(S(ta * 3.4))
        const may = (b) => { const d = `M${b * 5} ${f(y + 1)}Q${b * 13} ${f(y - 6 - 3 * nhuong)} ${b * 22} ${f(y)}`; return net(d, '#e0a06a', 4.6) }
        if (ta > 1.6) o += theo(Mm, p, may(-1) + may(1))
        for (let i = 0; i < 5; i++) {
          const X = 172 + i * 170, Y = 170, sang = i < 4 ? tron1((ta - 2.85 - i * 0.45) / 0.15) : 0
          const nhun = i < 4 ? xung(ta, 2.85 + i * 0.45, 3.25 + i * 0.45) : 0
          o += G(X, Y, 0, nay((ta - 2.2 - i * 0.07) / 0.3) * (1 + 0.22 * nhun + (ta > 5.4 && i < 4 ? 0.06 * nhayDo(5.4, 8.4)(ta) : 0)), mien(SAO5, sang > 0.5 ? '#ffc933' : '#c9c2b2', `stroke="#fffdf6" stroke-width="12" stroke-linejoin="round"`))
        }
        o_(mo(h, o))
      }
    },
  }
}
