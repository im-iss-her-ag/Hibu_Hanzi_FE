/* CHỮ TRỪU TƯỢNG · 51. Trợ từ, từ nối, từ bổ nghĩa   (giao-viec-23.md)
   Mẻ 5: 了 既 曾 仍 尚 犹 着 又 常 才. */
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
  const vat51e = (ten, w, h, D, mau) => vat(ten, w, h, D, { x: 0, y: -h / 2, to: 0 }, () => [], { mau: { mau } })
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
  const nhayDS = (ta, a, b) => nhayDo(a, b)(ta) > 0.5 || ta > b - 0.3
  const bongThoai = (x, y, w, h, k, ruot, [dx, dy]) => G(x, y, 0, k, `<path d="M${f(dx * 0.25 - 46)} ${f(dy * 0.4)}L${dx} ${dy}L${f(dx * 0.25 + 46)} ${f(dy * 0.4)}Z" fill="#fffdf6" stroke="${M.muc}" stroke-width="10" stroke-linejoin="round"/>` + mien(hopTron(-w / 2, -h / 2, w / 2, h / 2, Math.min(w, h) * 0.3), '#fffdf6', `stroke="${M.muc}" stroke-width="10"`) + `<path d="M${f(dx * 0.25 - 40)} ${f(dy * 0.4)}L${f(dx * 0.6)} ${f(dy * 0.75)}L${f(dx * 0.25 + 40)} ${f(dy * 0.4)}Z" fill="#fffdf6"/>` + ruot)
  const tich = (x, y, k, mau = XANH, r = 46) => G(x, y, 0, k, cham(0, 0, r, mau, 'stroke="#fffdf6" stroke-width="10"') + net(`M${f(-r * 0.48)} 0L${f(-r * 0.12)} ${f(r * 0.36)}L${f(r * 0.5)} ${f(-r * 0.34)}`, '#fffdf6', r * 0.3))
  const chuZ = (x, y, k, mau = '#38406e') => net2(`M${f(x - k)} ${f(y - k)}h${f(2 * k)}l${f(-2 * k)} ${f(2 * k)}h${f(2 * k)}`, mau, 7, 9)
  /** Đồng hồ: số 1…12 đứng giữa ô của mình; kim giờ chỉ đúng gio (lẻ khi đang quay), kim phút chỉ phut. vong: khoanh một số. */
  const matDH = (x, y, r, gio, { phut = 0, vong = 0, mauVong = DO, quat = null } = {}) => {
    const goc_ = (n) => (n / 12) * 2 * PI - PI / 2, diem = (n, d) => [x + C(goc_(n)) * d, y + S(goc_(n)) * d]
    let s = cham(f(x), f(y), f(r), '#fffdf6', `stroke="${M.muc}" stroke-width="${f(r * 0.09)}"`)
    if (quat) { const [a, b] = quat, A = diem(a, r * 0.6), B = diem(b, r * 0.6); if (b - a > 0.05) s += mien(`M${f(x)} ${f(y)}L${f(A[0])} ${f(A[1])}A${f(r * 0.6)} ${f(r * 0.6)} 0 ${b - a > 6 ? 1 : 0} 1 ${f(B[0])} ${f(B[1])}Z`, '#ffc66b') }
    if (vong) { const [X, Y] = diem(vong, r * 0.76); s += cham(f(X), f(Y), f(r * 0.17), mauVong) }
    for (let n = 1; n <= 12; n++) { const [X, Y] = diem(n, r * 0.76); s += so(X, Y, n, r * 0.2, vong === n ? '#fffdf6' : M.muc) }
    const H = diem(gio, r * 0.46), P = diem(phut * 12, r * 0.58)
    s += net(`M${f(x)} ${f(y)}L${f(P[0])} ${f(P[1])}`, '#3d8fd0', r * 0.05) + net(`M${f(x)} ${f(y)}L${f(H[0])} ${f(H[1])}`, M.muc, r * 0.1) + cham(f(x), f(y), f(r * 0.07), DO)
    return s
  }

  /* ================= 了: đĩa bánh đầy, chớp mắt chỉ còn vụn, ✓ đóng "cộp" ================= */
  /* 0.4–1.7 đĩa đầy, mực thèm · 1.8 chớp · 2.0 chỉ còn vụn · 2.5–3.6 lau miệng · 4.2 dấu ✓ đóng xuống. */
  const banhKe = (x, y, k, mau) => G(x, y, 0, k, mien('M-46 -36H46L34 26H-34Z', '#d2a35c', DK(7)) + net('M-24-30L-18 20M0-30V20M24-30L18 20', '#9c6f35', 6) + mien('M-54-34C-60-66-36-78-22-76C-20-100 24-100 22-76C40-80 60-64 54-34Q0-16-54-34Z', mau, DK(7)) + cham(0, -96, 15, '#e2231a', DK(5)))
  const ran = (x, y, k, mau) => G(x, y, 0, k, ov(0, 0, 62, 38, '#e0a860', DK(7)) + mien('M-52-8C-46-38 46-38 52-8C40 6 30-4 18 8C6-4-10 12-22 2C-34 12-40-2-52-8Z', mau, DK(5)) + ov(0, -6, 17, 9, '#a86a40', DK(5)) + net('M-32-18l8 4M20-22l8-4M34-10l6 6', '#fffdf6', 6))
  const DIA_BANH = [[ran, 540, 822, '#f6829e'], [ran, 660, 812, '#8a5ab5'], [ran, 780, 826, '#7a4a2a'], [banhKe, 596, 786, '#8fd3b0'], [banhKe, 720, 782, '#f6829e'], [banhKe, 660, 718, '#fffdf6'], [ran, 600, 866, '#f2b22e'], [ran, 724, 868, '#f6829e'], [banhKe, 492, 862, '#f2b96a'], [banhKe, 836, 858, '#8fd3b0']]
  CANH.了 = {
    lon: 1, dat: 842, D: 8,
    vai: { muc: { ai: 'muctinh', x: 270, y: 842, lon: 3.8, them: ['mieng 0 cuoi 0.6 hato 1.75 ngang 2.05 cuoi 2.2 ngang 2.35 cuoi 2.5 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p); p.dat = 0
      if (ta < 1.75) { p.gx = 0.9; p.gy = 0.5; p.rot += 8 * tron1((ta - 0.5) / 0.5) } else if (ta < 2.05) { p.nham = 1 }
      else if (ta < 2.5) { p.q += 0.06 * S(ta * 26); p.gx = 0.6 } else if (ta < 3.7) { p.mat = 'vui' } else if (ta < 4.6) { p.gx = 0.9; p.gy = 0.3 } else { p.mat = 'vui'; p.dy -= 6 * Math.abs(S((ta - 4.6) * 4)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban = lop(x), T = [tay2(x), tay2(x)], khan_ = lop(x), dau = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, het = ta > 1.9, do_ = ta > 4.6 && nhayDS(ta, 4.6, 8)
        sau(mo(h, nen('#ffe3ea') + khoiW(-20, 150, 1044, 20, 0, '#f8cfda') + khoiW(-20, 230, 1044, 20, 0, '#f8cfda')))
        let b = khoiW(-20, 794, 1064, 260, 0, '#a86a40') + net('M-20 794H1044', '#7a4a2a', 14) + net('M-20 960H1044', '#c4895a', 14)
        b += ov(660, 866, 300, 76, '#fffdf6', DK(9)) + ov(660, 860, 240, 54, '#dcebf2')
        if (!het) for (const [ve, X, Y, m] of [...DIA_BANH].sort((a, c) => a[2] - c[2])) b += ve(X, Y, 0.92, m)
        else {
          for (let i = 0; i < 22; i++) { const X = 480 + ((i * 97) % 360), Y = 846 + ((i * 41) % 44), m = ['#e0a860', '#f6829e', '#d2a35c', '#8a5ab5', '#8fd3b0'][i % 5]; b += `<rect x="${X - 9}" y="${Y - 6}" width="${14 + (i % 3) * 5}" height="12" rx="4" transform="rotate(${i * 47} ${X} ${Y})" fill="${m}" stroke="${M.muc}" stroke-width="3"/>` }
          b += G(826, 856, 24, 1, mien('M-30 -10L30 -10L22 22H-22Z', '#d2a35c', DK(6)) + net('M-10-4V16M10-4V16', '#9c6f35', 5))
        }
        ban(mo(h, b))
        // Lau miệng.
        const lau = tron1((ta - 2.5) / 0.3) * (1 - tron1((ta - 3.65) / 0.3)), [mx, my] = Mm.raSan(p, [0, -31]), kx = mx + 46 * S((ta - 2.8) * 9)
        if (lau > 0.01) chuyen(T[1], Mm, p, 1, lau, [mx + 180, my + 80], [kx + 36, my + 14]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        khan_(mo(h, lau > 0.5 ? G(kx, my + 14, 8 * S(ta * 9), 1, mien(hopTron(-52, -36, 52, 40, 10), '#fffdf6', DK(7)) + net('M-28-32V36M0-32V36M28-32V36', '#e2554a', 9) + net('M-48-10H48M-48 16H48', '#e2554a', 9)) : ''))
        // Con dấu đóng "cộp".
        let d = ''
        const xuong = tron1((ta - 3.9) / 0.3), len = tron1((ta - 4.5) / 0.4), y = tron(tron(330, 846, xuong), 250, len)
        if (ta > 4.22) d += G(660, 860, 0, 1 + 0.12 * xung(ta, 4.22, 4.45) + (do_ ? 0.06 : 0), ov(0, 0, 128, 60, '#d8f4df', `stroke="${do_ ? DO : XANH}" stroke-width="${do_ ? 18 : 13}"`) + net('M-52-4L-16 26L60-30', XANH, 30))
        if (ta > 3.8 && ta < 4.95) d += G(660, y, 0, 1 - len * 0.2, khoiW(-28, -250, 56, 90, 26, '#c47a3c', DK(8)) + khoiW(-18, -170, 36, 90, 10, '#8a5a30', DK(7)) + khoiW(-110, -88, 220, 64, 22, '#2fa85a', DK(8)) + khoiW(-118, -30, 236, 24, 10, '#4b4643', DK(6)))
        dau(mo(h, d))
        let o = ''
        if (ta > 1.75 && ta < 2.15) o += `<rect x="-20" y="-20" width="1064" height="1064" fill="#fffdf6" opacity="${r2(0.85 * S(PI * (ta - 1.75) / 0.4))}"/>`
        if (ta > 2.0 && ta < 2.8) o += mo(1 - (ta - 2.0) / 0.8, net('M520 720q60-50 120 0M680 700q60-50 120 0M600 650q50-36 100 0', '#c9a2ac', 14))
        if (ta > 4.22 && ta < 4.8) o += mo((4.8 - ta) / 0.4, net('M470 790l-70-40M850 790l70-40M490 930l-60 36M830 930l60 36M660 760v-30', DO, 16))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 既: trứng đã vỡ, ráp vỏ lại không được, mũi tên quay ngược bị gạch ================= */
  /* 0.3–1.2 quả trứng nguyên · 1.2 nứt, lòng đỏ rơi vào bát · 2.4–3.8 cố ráp lại · 4.0 buông · 4.4 mũi tên quay ngược · 5.0 gạch chéo. */
  const RANG = 'L34 -6L16 14L0 -10L-18 12L-34 -8L-50 4'
  const voTren = (x, y, g, k = 1) => G(x, y, g, k, mien(`M-50 4C-50-44-28-72 0-72C28-72 50-44 50 4${RANG.replace(/L-50 4$/, '')}Z`, '#f6d7a8', DK(8)) + net('M-28-34Q-18-52-2-56', '#fffdf6', 9))
  const voDuoi = (x, y, g, k = 1) => G(x, y, g, k, mien('M-50 4L-34-8L-18 12L0-10L16 14L34-6L50 4C50 46 28 68 0 68C-28 68-50 46-50 4Z', '#f6d7a8', DK(8)))
  CANH.既 = {
    lon: 1, dat: 804, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, y: 804, lon: 3.8, them: ['mieng 0 cuoi 1.25 ha 2.4 ngang 3.6 ha 4.3 meo'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p); p.dat = 0
      p.gy = 0.9
      if (ta > 2.4 && ta < 3.5) { p.q += 0.02 * S(ta * 30); p.gy = 0.8 }
      if (ta > 4.3) { p.gy = ta > 4.4 && ta < 5.4 ? -1 : 0.6; p.rot += 5 * S((ta - 4.3) * 2.4) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban = lop(x), T = [tay2(x), tay2(x)], do_ct = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, do_ = ta > 5.0 && nhayDS(ta, 5.0, 8)
        sau(mo(h, nen('#d9ecf8') + khoiW(-20, 120, 1044, 18, 0, '#c4deef') + khoiW(-20, 560, 1044, 18, 0, '#c4deef')))
        let b = khoiW(-20, 752, 1064, 300, 0, '#a86a40') + net('M-20 752H1044', '#7a4a2a', 14) + net('M-20 990H1044', '#c4895a', 14)
        // Bát, lòng trắng và lòng đỏ.
        b += mien('M330 824H694C686 902 624 948 512 948C400 948 338 902 330 824Z', '#3d8fd0', DK(9)) + ov(512, 824, 182, 50, '#eaf6fd', DK(9))
        const roi = kep((ta - 1.35) / 0.55)
        if (roi >= 1) b += ov(512, 832, 122 * nay((ta - 1.9) / 0.35), 32 * nay((ta - 1.9) / 0.35), '#fffdf6', `stroke="#b9c6d2" stroke-width="5"`) + ov(520, 830, 44, 22, '#f9b51e', DK(5)) + net('M502 822q10-8 22-7', '#fffdf6', 6)
        ban(mo(h, b))
        const tach = tron1((ta - 1.2) / 0.45), rap = tron1((ta - 2.4) / 0.6) * (1 - tron1((ta - 3.4) / 0.4)), buong = tron1((ta - 3.9) / 0.45)
        // Hai nửa vỏ: tách ra, ráp lại (lệch), rơi xuống bàn.
        let L = tron2([512, 748], [358, 668], tach), R = tron2([512, 756], [668, 676], tach)
        L = tron2(tron2(L, [498, 728], rap), [222, 876], buong); R = tron2(tron2(R, [526, 768], rap), [806, 884], buong)
        const gL = -30 * tach * (1 - rap) - 6 * rap - 100 * buong, gR = 34 * tach * (1 - rap) + 8 * rap + 104 * buong
        let c = ''
        if (ta < 1.2) c += G(512, 750, 3 * S(ta * 8), 1, mien('M0-76C28-76 50-44 50 0C50 46 28 70 0 70C-28 70-50 46-50 0C-50-44-28-76 0-76Z', '#f6d7a8', DK(8)) + net('M-28-36Q-18-56-2-60', '#fffdf6', 9) + (ta > 0.9 ? net('M-46 2L-26-8L-10 10L8-10L24 12L46-4', M.muc, 6) : ''))
        else c += voDuoi(R[0], R[1], gR) + voTren(L[0], L[1], gL)
        if (roi > 0 && roi < 1) c += ov(512 + 8 * roi, 760 + 70 * roi * roi, 34 - 4 * roi, 30 + 10 * roi, '#f9b51e', DK(5))
        if (ta > 1.9 && ta < 2.4) c += mo((2.4 - ta) / 0.3, net('M420 800l-22-34M604 800l22-34M512 782v-36', '#f9b51e', 14))
        // Mảnh vụn rụng khi ráp không khít.
        if (ta > 2.9) for (let i = 0; i < 5; i++) { const u = kep((ta - 2.9 - i * 0.14) / 0.6), X = 450 + i * 34 + (i - 2) * 22 * u, Y = 750 + (80 + (i % 2) * 20) * u * u; c += G(X, Y, i * 70 + u * 220, 1, mien('M-15 8L0-14L16 10Z', '#f6d7a8', DK(5))) }
        do_ct(mo(h, c))
        const cam_ = 1 - tron1((ta - 3.9) / 0.3)
        for (const [b_, P, i] of [[-1, ta < 1.2 ? [462, 756] : [L[0] - 36, L[1] + 2], 0], [1, ta < 1.2 ? [562, 756] : [R[0] + 36, R[1] + 24], 1]]) { if (cam_ > 0.01) chuyen(T[i], Mm, p, b_, cam_ * tron1(ta / 0.3), [512 + b_ * 210, 754], P); else thaTua(T[i], Mm, p, b_) }
        let o = ''
        const k = nay((ta - 4.4) / 0.35)
        o += G(512, 180, 0, k * (1 + (do_ ? 0.06 : 0)), cham(0, 0, 122, '#fffdf6', DK(9)) + net('M-44-46C-14-78 50-68 66-20C82 34 34 76-18 66C-42 61-60 46-68 24', '#4b6fb8', 27) + mien('M-78-62L-20-70L-46-14Z', '#4b6fb8'))
        if (ta > 5.0) { const u = tron1((ta - 5.0) / 0.25), v = tron1((ta - 5.25) / 0.25); o += G(512, 180, 0, 1 + (do_ ? 0.06 : 0), net2(`M-84-84L${f(-84 + 168 * u)} ${f(-84 + 168 * u)}`, DO, 30) + (v > 0.02 ? net2(`M84-84L${f(84 - 168 * v)} ${f(-84 + 168 * v)}`, DO, 30) : '')) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 曾: cụ mực đi ngang sân, bóng cụ thời trẻ chạy ra sút bóng rồi tan ================= */
  /* 0.3–2.0 cụ chống gậy đi tới · 2.3 bóng mờ hiện ra từ cụ · 2.6–3.5 chạy · 3.6 sút · 4.2 vào lưới · 4.4–5.8 nhảy mừng · 5.8–7 tan. */
  NHAN_VAT.ma51e = { ...NHAN_VAT.muctinh, ten: 'Bóng mực thời trẻ', mau: '#9fd4ff', mauMat: '#1d4f80' }
  CANH.曾 = {
    lon: 1, dat: 936, D: 8.4,
    vai: {
      ong: { ai: 'ong', x: 258, y: 944, lon: 3.85 },
      ma: { ai: 'ma51e', x: 300, y: 928, lon: 3, rieng: 1, them: ['mieng 0 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.ong, q = the.ma
      const di = ta > 0.3 && ta < 2.0
      toiCho(p, vai.ong.m, tron(210, 258, kep((ta - 0.3) / 1.7)), 944)
      if (di) { chanChay(p, ta * 1.1, 0.6); p.dy -= 3 * Math.abs(S(ta * 4.4)); p.rot += 2.5 * S(ta * 4.4) }
      if (ta > 2.2) { p.gx = 0.9; p.gy = 0.1 }
      if (ta > 4.4) { p.mat = 'vui'; p.q += 0.03 * S((ta - 4.4) * 6) }
      anTay(q)
      const hien_ = tron1((ta - 2.2) / 0.4) * (1 - tron1((ta - 5.9) / 1.0))
      q.hien = hien_ > 0.01 ? 1 : 0; q.mo = 0.78 * hien_; q.dat = 0
      const u = tron1((ta - 2.5) / 1.0)
      toiCho(q, vai.ma.m, tron(490, 610, u) + 46 * xung(ta, 3.5, 3.9), 928 - 30 * tron1((ta - 6.0) / 1.0))
      q.gx = 0.9
      if (ta > 2.5 && ta < 3.5) { chanChay(q, ta * 2.8, 1); q.dy -= 8 * Math.abs(S(ta * 11)); q.rot += 10 }
      q.rot += -16 * xung(ta, 3.35, 3.6) + 20 * xung(ta, 3.56, 3.95)
      if (ta > 4.3 && ta < 5.9) { q.mat = 'vui'; q.dy -= 26 * Math.abs(S((ta - 4.3) * 4)) }
    },
    dung(x) {
      const Mg = x.vai.ma.m, sau = lop(x, x.sau), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), q = the.ma
        let s = nen('#cdeafd') + ov(200, 130, 100, 38, '#fffdf6') + ov(270, 112, 66, 44, '#fffdf6') + ov(760, 200, 90, 34, '#fffdf6')
        s += khoiW(-20, 600, 1044, 460, 0, '#6fbf6a')
        for (let i = 0; i < 4; i++) s += khoiW(-20, 640 + i * 110, 1044, 52, 0, '#7fca78')
        s += net('M-20 604H1044', '#4f9a4c', 10) + ov(470, 930, 190, 56, 'none', 'stroke="#fffdf6" stroke-width="9"') + net('M470 606V1040', '#fffdf6', 9)
        // Khung thành, lưới phồng khi bóng vào.
        const phong = 26 * khoang(ta, 4.15, 4.6, 0.15)
        let luoi = ''
        for (let i = 1; i < 6; i++) luoi += `M${806 + i * 30} 660Q${806 + i * 30 + phong * S((i / 6) * PI)} 790 ${806 + i * 30} 922`
        for (let i = 1; i < 6; i++) luoi += `M806 ${660 + i * 44}Q${f(896 + phong * S((i / 6) * PI))} ${660 + i * 44} 986 ${660 + i * 44}`
        s += net(luoi, '#e8f4e6', 3.5) + net2('M806 930V660H986V930', '#fffdf6', 18, 0) + net('M806 930V660H986V930', '#c3ccd6', 6)
        sau(mo(h, s))
        let o = ''
        const ma_ = q.hien ? q.mo : 0
        if (ma_ > 0.02) {
          // Quả bóng trong ký ức: cũng xanh mờ.
          const bay = tron1((ta - 3.62) / 0.6), X = tron(716, 916, bay), Y = tron(892, 790, bay) - 190 * S(PI * bay) + (ta > 4.25 ? 110 * tron1((ta - 4.25) / 0.3) : 0)
          o += `<g opacity="${r2(Math.min(1, ma_ * 1.25))}">${G(X, Y, bay * 540, 1, cham(0, 0, 42, '#e3f4ff', 'stroke="#2b7ab8" stroke-width="7"') + mien('M0-17L16-5L10 14H-10L-16-5Z', '#5aa9e0') + net('M0-17V-40M16-5L38-13M10 14L24 34M-10 14L-24 34M-16-5L-38-13', '#5aa9e0', 5))}</g>`
          if (ta > 3.6 && ta < 3.95) o += net('M706 850l-24-30M756 846l8-36M778 886l34-10', '#2b7ab8', 10)
        }
        if (ta > 5.8 && ta < 7.6) { const [bx, by] = Mg.raSan(q, [0, -62]); for (let i = 0; i < 9; i++) { const u = kep((ta - 5.8 - i * 0.07) / 1.1); if (u > 0 && u < 1) o += ngoiSao(bx + ((i * 67) % 200) - 100, by + ((i * 89) % 220) - 90 - 150 * u, 26 * S(PI * u), '#5aa9e0') } }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 仍: bão quét, cây đổ, rào bay, bông hoa nhỏ vẫn đứng nguyên ================= */
  /* 0.5–4.6 bão · 1.6 cây đổ · 2.0–4 rào bay · 4.8 trời tạnh, nắng lên, hoa vẫn ở đó · 5.2–8 vòng đỏ quanh hoa. */
  const D_HOA = (() => { let d = 'M0 -150'; const P = []; for (let i = 0; i <= 6; i++) { const a = -PI / 2 + (i / 6) * 2 * PI; P.push([C(a) * 40, -106 + S(a) * 40]) } d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < 6; i++) { const a = -PI / 2 + ((i + 0.5) / 6) * 2 * PI; d += `Q${(C(a) * 74).toFixed(1)} ${(-106 + S(a) * 74).toFixed(1)} ${P[i + 1][0].toFixed(1)} ${P[i + 1][1].toFixed(1)}` } return d + 'Z' })()
  NHAN_VAT.hoa51e = vat51e('Bông hoa nhỏ', 130, 160, D_HOA, '#f6829e')
  const giong = (ta) => tron1((ta - 0.4) / 0.6) * (1 - tron1((ta - 4.5) / 0.7))
  CANH.仍 = {
    lon: 1, dat: 906, D: 8.2,
    vai: { hoa: { ai: 'hoa51e', x: 738, y: 906, lon: 2.3 } },
    dien: [],
    sua(the, ta) { const p = the.hoa, g = giong(ta); p.dat = 0; p.rot += g * (11 + 7 * S(ta * 11)); p.q += 0.03 * g * S(ta * 15) },
    dung(x) {
      const Mh = x.vai.hoa.m, sau = lop(x, x.sau), cay = lop(x, x.sau), than = lop(x, x.sau), mat_ = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.hoa, g = giong(ta), yen = tron1((ta - 4.6) / 0.6), do_ = ta > 5.2 && nhayDS(ta, 5.2, 8)
        let s = nen(yen > 0.5 ? '#bfe6fb' : '#8c9bb5')
        if (yen > 0.01) s += G(880, 170, ta * 12, nay((ta - 4.8) / 0.5), cham(0, 0, 70, '#ffd438') + net('M0-96V-120M0 96V120M-96 0H-120M96 0H120M-68-68L-85-85M68 68L85 85M-68 68L-85 85M68-68L85-85', '#ffd438', 14))
        const may = (X, Y, k) => G(X + yen * (X > 500 ? 700 : -700) + 18 * S(ta * 3 + X), Y, 0, k, ov(-90, 14, 100, 62, '#59657f') + ov(10, -18, 120, 80, '#59657f') + ov(110, 16, 94, 60, '#59657f'))
        s += may(190, 130, 1) + may(520, 90, 0.95) + may(850, 140, 1)
        s += khoiW(-20, 892, 1044, 170, 0, '#86b36d') + net('M-20 892H1044', '#5d8a4c', 10)
        sau(mo(h, s))
        // Cây đổ sang trái.
        const do__ = tron1((ta - 1.6) / 0.8), goc_ = -84 * do__ * do__ + (ta < 1.6 ? -6 * g * S(ta * 9) - 5 * g : 0) + (ta > 2.4 ? 4 * rung(ta, 2.4, 16, 6) : 0)
        let c = ov(536, 900, 90, 14, '#000', 'opacity="0.18"')
        if (do__ > 0.6) c += mien('M498 900l14-36 20 22 18-30 16 32 14-16 2 28Z', '#8a5a30', DK(6))
        c += `<g transform="translate(536 ${f(888 - 16 * do__)}) rotate(${f(goc_)}) scale(1.3)">${mien('M-24 6L-16-250H16L24 6Z', '#8a5a30', DK(8))}${cham(0, -296, 80, '#4f8f4a', DK(8))}${cham(-52, -250, 52, '#4f8f4a', DK(8))}${cham(52, -252, 52, '#4f8f4a', DK(8))}${cham(0, -292, 58, '#5d9c56')}</g>`
        if (ta > 2.35 && ta < 3.0) c += mo((3.0 - ta) / 0.4, ov(150, 884, 90, 30, '#d9cdb8') + ov(300, 892, 66, 20, '#d9cdb8') + ov(90, 892, 46, 16, '#d9cdb8'))
        cay(mo(h, c))
        // Hàng rào bay.
        let r = ''
        for (let i = 0; i < 5; i++) {
          const X = 846 + i * 32, t0 = 1.9 + i * 0.36, u = kep((ta - t0) / 1.1), xx = X + 150 * u + 60 * u * u, yy = 892 - 760 * u + 260 * u * u
          r += mo(1 - kep((u - 0.55) / 0.3), G(xx, yy, u * (420 + i * 90) + g * 3 * S(ta * 17 + i), 1, mien('M-13 0V-110L0-132L13-110V0Z', '#e8d9bd', DK(6))))
        }
        r += mo(1 - kep((ta - 1.9) / 0.2), khoiW(826, 830, 168, 18, 6, '#e8d9bd', DK(5)))
        // Cuống và lá, đi cùng bông hoa.
        than(mo(h, r + theo(Mh, p, net('M0 2Q-8-30 0-76', '#2f7a3f', 11) + mien('M-3-28Q-30-52-54-34Q-34-12-3-28Z', '#3fae5a', DK(2.4)) + mien('M-1-44Q24-70 48-54Q30-30-1-44Z', '#3fae5a', DK(2.4)))))
        let m = cham(0, -106, 34, '#ffd438', DK(2.6)) + mat2(0, -111, 13, 10.5, { gx: g > 0.5 ? -0.8 : 0, gy: g > 0.5 ? 0.2 : 0, kieu: ta > 5.0 ? 'vui' : (ta + 1) % 2.7 < 0.13 ? 'nham' : 'tron' }) + net(g > 0.5 ? 'M-9-91H9' : 'M-10-93Q0-84 10-93', M.muc, 3.4)
        mat_(mo(h, theo(Mh, p, m)))
        let o = ''
        if (g > 0.02) {
          let gio = '', mua = ''
          for (let i = 0; i < 5; i++) { const u = (ta * 1.1 + i * 0.23) % 1, X = 1150 - u * 1300, Y = 240 + i * 140; gio += `M${f(X)} ${Y}q70-28 140 0t130-8` }
          for (let i = 0; i < 46; i++) { const u = (ta * 1.6 + i * 0.6180339) % 1, X = ((i * 397) % 1300) + 40 - u * 340, Y = u * 1120 - 80; mua += `M${f(X)} ${f(Y)}l-18 42` }
          o += mo(g, net(mua, '#dbe8ff', 6) + net(gio, '#fffdf6', 10))
        }
        const k = nay((ta - 5.1) / 0.4)
        if (ta > 5.1) { const [hx, hy] = Mh.raSan(p, [0, -106]); o += `<circle cx="${f(hx)}" cy="${f(hy)}" r="${f(182 * k)}" fill="none" stroke="#fffdf6" stroke-width="30"/><circle cx="${f(hx)}" cy="${f(hy)}" r="${f(182 * k)}" fill="none" stroke="${do_ ? DO : '#f2a81a'}" stroke-width="17"/>` }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 尚: đồng hồ đã chạy mấy tiếng, tách trà vẫn còn nóng ================= */
  /* 0.3–2.0 kim quay từ 8 giờ tới 11 giờ · 2.2–3.2 mực về tới bàn · 3.4 chạm tách: vẫn nóng · 4.4–6 uống · 6–8 cười. */
  CANH.尚 = {
    lon: 1, dat: 940, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 852, y: 940, lon: 3.5, them: ['mieng 0 cuoi 3.55 ha 4.3 cuoi 6.2 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p)
      const u = tron1((ta - 2.1) / 1.1)
      toiCho(p, vai.muc.m, tron(852, 644, u), 940)
      if (ta > 2.1 && ta < 3.2) { chanChay(p, ta * 2, 1); p.dy -= 6 * Math.abs(S(ta * 8)); p.rot -= 6 }
      p.gx = -0.9
      if (ta < 2.1) { p.gy = -0.6 } else if (ta > 4.6 && ta < 5.9) p.mat = 'vui'; else p.gy = 0.3
      if (ta > 6.0) { p.mat = 'vui'; p.q += 0.03 * S((ta - 6) * 5) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban = lop(x, x.sau), T = [tay2(x), tay2(x)], coc = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, do_ = ta > 3.5 && nhayDS(ta, 3.5, 8)
        let s = nen('#fbe6c8') + san(932, '#c9996a', '#8f6a43')
        // Cửa nhà mở.
        s += khoiW(770, 380, 230, 556, 18, '#8a5a30', DK(9)) + khoiW(792, 402, 186, 534, 8, '#aee0f5') + mien('M792 402L826 428V936H792Z', '#c47a3c', DK(6))
        const gio = tron(8, 11, tron1((ta - 0.3) / 1.7))
        s += matDH(300, 236, 176, gio, { phut: gio % 1, quat: [8, gio], vong: gio > 10.98 ? 11 : 0, mauVong: do_ ? DO : '#e8781f' })
        sau(mo(h, s))
        ban(mo(h, khoiW(330, 776, 30, 160, 8, '#7a4a2a', DK(6)) + ov(344, 938, 110, 14, '#7a4a2a') + khoiW(150, 754, 390, 34, 16, '#a86a40', DK(8))))
        const nang = tron1((ta - 4.4) / 0.5) * (1 - tron1((ta - 5.9) / 0.5))
        const [cx, cy] = tron2([350, 694], [604, 872], nang), nghieng = 8 * nang * tron1((ta - 4.9) / 0.3)
        let c = ov(350, 752, 118, 20, '#fffdf6', 'stroke="#3b8279" stroke-width="9"')
        c += G(cx, cy, nghieng, 1, net('M-76-26C-132-34-132 40-64 36', '#3b8279', 18) + mien('M-80-52H80C78 14 50 54 0 54C-50 54-78 14-80-52Z', '#fffdf6', 'stroke="#3b8279" stroke-width="10" stroke-linejoin="round"') + ov(0, -52, 80, 17, '#c9973b', 'stroke="#3b8279" stroke-width="9"') + net('M-52 0Q0 22 52 0', '#3b8279', 10))
        coc(mo(h, c))
        const cham_ = tron1((ta - 3.2) / 0.4)
        if (cham_ > 0.01) chuyen(T[0], Mm, p, -1, cham_, [tron(500, 500, nang), tron(830, 904, nang)], [cx + tron(70, -68, nang), cy + tron(14, 18, nang)]); else thaTua(T[0], Mm, p, -1)
        thaTua(T[1], Mm, p, 1)
        let o = ''
        const nong = do_ ? DO : '#e8873a'
        for (let i = 0; i < 3; i++) { const u = (ta * 0.55 + i / 3) % 1, X = cx - 96 - 56 * nang + i * (56 - 24 * nang), Y = cy - 82 - u * 70; o += mo(S(PI * u), net2(`M${f(X)} ${f(Y)}q-20-24 0-48t0-48`, ta > 3.5 ? nong : '#c9973b', 14, 10)) }
        if (ta > 3.55 && ta < 4.4) o += G(560, 600, 0, nay((ta - 3.55) / 0.25), net2('M0-52V8', DO, 24) + cham(0, 46, 15, DO, 'stroke="#fffdf6" stroke-width="7"'))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 犹: đã dừng tay mà tiếng chuông vẫn ngân lan ================= */
  /* 0.3–1.0 vung dùi · 1.0 "boong" · 1.5–2.2 đặt dùi xuống, ngồi nghỉ · 1.0–8 vòng âm vẫn lan ra mãi. */
  CANH.犹 = {
    lon: 1, dat: 936, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 214, y: 936, lon: 3.4, them: ['mieng 0 cuoi 1.0 ha 1.6 cuoi 3.0 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p)
      p.rot += -9 * xung(ta, 0.45, 0.95) + 12 * xung(ta, 0.85, 1.3); p.gx = 0.9; p.gy = -0.3
      const ngoi = tron1((ta - 2.2) / 0.5); p.q += 0.07 * ngoi
      if (ta > 2.8 && ta < 5.2) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), song = lop(x, x.sau), chuong = lop(x), T = [tay2(x), tay2(x)], dui = lop(x), o_ = lop(x)
      const CX = 668, CY = 444
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, nen('#e6dcf4') + mien('M-20 720Q200 640 430 720T1044 700V940H-20Z', '#d3c4ea') + san(930, '#b59a86', '#86705f')))
        let w = ''
        for (let i = 0; i < 16; i++) {
          const t0 = 1.0 + i * 0.5, u = (ta - t0) / 2.1; if (u <= 0 || u >= 1) continue
          const r = 160 + 430 * u, do_ = i % 2 === 0
          w += `<circle cx="${CX}" cy="${CY}" r="${f(r)}" fill="none" stroke="${do_ ? DO : '#7a4ab0'}" stroke-width="${f(22 - 12 * u)}" opacity="${r2((1 - u * u) * (1 - 0.3 * kep(i / 16)))}"/>`
        }
        song(mo(h, w))
        const lac = ta > 1.0 ? 7 * S((ta - 1.0) * 13) * Math.max(0.16, Math.exp(-(ta - 1.0) * 0.55)) : 0
        let c = net2('M470 936V172M884 936V172', '#8a3b2e', 34) + net2('M440 164H914', '#8a3b2e', 44)
        c += `<g transform="rotate(${f(lac)} ${CX} 176)">${net(`M${CX} 184V262`, '#4b4643', 16)}${mien(`M${CX - 62} 262Q${CX} 236 ${CX + 62} 262C${CX + 106} 300 ${CX + 100} 470 ${CX + 140} 556Q${CX} 596 ${CX - 140} 556C${CX - 100} 470 ${CX - 106} 300 ${CX - 62} 262Z`, '#d9a12e', DK(10))}${net(`M${CX - 98} 366Q${CX} 390 ${CX + 98} 366M${CX - 112} 496Q${CX} 528 ${CX + 112} 496`, '#a8741c', 12)}${net(`M${CX - 60} 320Q${CX - 72} 390 ${CX - 76} 440`, '#ffe38a', 15)}</g>`
        chuong(mo(h, c))
        // Dùi chuông: vung, gõ, rồi đặt xuống đất và buông.
        const vung = xung(ta, 0.4, 0.92), go = tron1((ta - 0.82) / 0.18) * (1 - tron1((ta - 1.15) / 0.2)), dat_ = tron1((ta - 1.45) / 0.6)
        const tay_ = tron2(tron2([378 - 40 * vung, 700 - 60 * vung], [420, 660], go), [396, 892], dat_), dau_ = tron2(tron2([470 - 70 * vung, 556 - 70 * vung], [526, 510], go), [524, 910], dat_)
        const nha = tron1((ta - 2.15) / 0.35)
        if (nha < 0.99) chuyen(T[1], Mm, p, 1, 1 - nha, [(tay_[0] + 250) / 2 + 40, Math.max(850, tay_[1] + 90)], tay_); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        const gd = (Math.atan2(dau_[1] - tay_[1], dau_[0] - tay_[0]) * 180) / PI
        dui(mo(h, net2(`M${f(tay_[0])} ${f(tay_[1])}L${f(dau_[0])} ${f(dau_[1])}`, '#8a5a30', 20, 10) + G(dau_[0], dau_[1], gd, 1, khoiW(-24, -34, 52, 68, 24, '#c2453a', DK(7))) + (nha < 0.3 ? cuon(tay_[0], tay_[1], gd + 80, Mm, 0.85) : '')))
        let o = ''
        if (ta > 1.0 && ta < 1.5) o += mo((1.5 - ta) / 0.3, net('M520 470l-46-30M516 520h-58M530 566l-42 34', DO, 15))
        if (ta > 2.3) for (let i = 0; i < 2; i++) { const u = (ta * 0.5 + i / 2) % 1, X = 930 + 24 * S(u * 7 + i), Y = 760 - 300 * u, k = S(PI * u); if (i === 2) continue; o += mo(k, G(X - (i ? 860 : 0), Y - 200, 8 * S(ta * 3 + i), 0.9, ov(-14, 18, 19, 14, '#7a4ab0', 'stroke="#fffdf6" stroke-width="6"') + net2('M2 16V-34Q22-30 26-12', '#7a4ab0', 9, 8))) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 着: sợi mì còn treo giữa bát và miệng, vòng chờ quay mãi ================= */
  /* Không có kết thúc: hút vào một chút, sợi lại dài ra; vòng tròn trên đầu cứ quay. */
  CANH.着 = {
    lon: 1, dat: 872, D: 8,
    vai: { muc: { ai: 'muctinh', x: 356, y: 848, lon: 4.2, them: ['mieng 0 hau'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p); p.dat = 0
      p.q += 0.035 * S(ta * 9); p.rot += 5 + 2 * S(ta * 2.4)
      const k = (ta % 3.2) / 3.2
      if (k < 0.62) { p.gx = 0.8; p.gy = 0.8 } else { p.gx = 0; p.gy = -1 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban = lop(x), T = [tay2(x), tay2(x)], mi = lop(x), dua = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, nen('#ffe0b8') + khoiW(-20, 90, 1044, 22, 0, '#f8cf9a') + khoiW(-20, 520, 1044, 22, 0, '#f8cf9a')))
        const BX = 682, BY = 798
        let b = khoiW(-20, 812, 1064, 240, 0, '#a86a40') + net('M-20 812H1044', '#7a4a2a', 14) + net('M-20 982H1044', '#c4895a', 14)
        b += mien(`M${BX - 176} ${BY}H${BX + 176}C${BX + 168} ${BY + 90} ${BX + 110} ${BY + 146} ${BX + 44} ${BY + 146}H${BX - 44}C${BX - 110} ${BY + 146} ${BX - 168} ${BY + 90} ${BX - 176} ${BY}Z`, '#d8453a', DK(9)) + net(`M${BX - 148} ${BY + 50}H${BX + 148}`, '#fffdf6', 12) + ov(BX, BY, 176, 36, '#c9702f', DK(8))
        for (let i = 0; i < 4; i++) b += net(`M${BX - 130 + i * 16} ${BY - 6 + i * 7}q34-${30 - i * 4} 68 0t68 0t68 0t44 0`, i % 2 ? '#f7d35c' : '#f2b92e', 12)
        for (let i = 0; i < 2; i++) { const u = (ta * 0.5 + i / 2) % 1, X = BX + 70 + i * 60, Y = BY - 60 - u * 80; b += mo(S(PI * u), net(`M${X} ${f(Y)}q-16-18 0-36t0-36`, '#fffdf6', 12)) }
        ban(mo(h, b))
        // Sợi mì từ miệng xuống bát, nhấp nhô mà không bao giờ hết.
        const [mx, my] = Mm.raSan(p, [2, -35.5]), nhip_ = S(ta * 2 * PI / 1.6), gx = 570 + 6 * nhip_, gy = 736 - 22 * nhip_
        const duong = (d) => `M${f(mx + d)} ${f(my)}C${f(mx + 70 + d)} ${f(my + 34 + 8 * S(ta * 7))} ${f(gx - 60 + d)} ${f(gy + 6)} ${f(gx + d)} ${f(gy)}S${f(BX - 60 + d * 2 + 12 * S(ta * 5 + d))} ${f(BY - 40)} ${f(BX - 70 + d * 2)} ${f(BY + 6)}`
        mi(mo(h, net(duong(-4), M.muc, 24) + net(duong(12), M.muc, 24) + net(duong(-4), '#f7d35c', 15) + net(duong(12), '#f2b92e', 15)))
        chuyen(T[1], Mm, p, 1, 1, [694, 722], [650, gy - 34])
        thaTua(T[0], Mm, p, -1)
        dua(mo(h, net2(`M${f(gx - 14)} ${f(gy - 6)}L${f(gx + 118)} ${f(gy - 50)}M${f(gx - 8)} ${f(gy + 18)}L${f(gx + 124)} ${f(gy - 24)}`, '#8a5a30', 13, 9) + cuon(gx + 90, gy - 30, -18, Mm, 0.8)))
        // Vòng chờ quay mãi.
        let q = cham(512, 190, 118, '#fffdf6', DK(9))
        const buoc = Math.floor(ta * 9) % 10
        for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * PI - PI / 2, d = (buoc - i + 10) % 10; q += cham(f(512 + C(a) * 70), f(190 + S(a) * 70), f(20 - d * 1.2), d === 0 ? DO : '#e8781f', `opacity="${r2(Math.max(0.16, 1 - d * 0.11))}"`) }
        o_(mo(h, G(0, 0, 0, 1, q) + cham(420, 326, 20, '#fffdf6', DK(7)) + cham(388, 372, 12, '#fffdf6', DK(6))))
      }
    },
  }

  /* ================= 又: hôm sau lại vấp đúng hòn đá đó, ngã y hệt ================= */
  /* Ngày 1: 0.2–1.8 đi, vấp, ngã · 3.4–4.2 đêm qua · Ngày 2 y hệt: 4.2–5.8 đi, 5.8 lại ngã. */
  const NGAY2 = 4
  const tNgay = (ta) => (ta < NGAY2 ? ta : ta - NGAY2)
  const ngaAt = (t) => tron1((t - 1.75) / 0.4)
  CANH.又 = {
    lon: 1, dat: 934, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 168, y: 934, lon: 3.4, them: ['mieng 0 cuoi 1.75 ha 2.3 meo 4.0 cuoi 5.75 ha 6.3 meo'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p)
      const t = tNgay(ta), day = ta < NGAY2 ? 1 : 2, n = ngaAt(t), day_ = day === 1 ? tron1((ta - 3.0) / 0.4) : 0
      const X = t < 1.75 ? tron(168, 516, kep((t - 0.2) / 1.55)) : tron(516, 706, n)
      toiCho(p, vai.muc.m, X, 934 - 110 * S(PI * n) * (1 - day_))
      if (t > 0.2 && t < 1.75) { chanChay(p, t * 1.9, 1); p.dy -= 6 * Math.abs(S(t * 8)); p.gy = -0.3; p.gx = 0.9 }
      p.rot += 30 * n * (1 - day_); p.q += 0.1 * xung(t, 2.1, 2.5) + 0.05 * n * (1 - day_)
      if (t > 2.15 && t < 2.9) p.mat = 'xoay'; else if (t >= 2.9) { p.mat = 'chat' }
      if (ta > 3.4 && ta < NGAY2) p.mo = 1 - kep((ta - 3.4) / 0.3)
      if (ta >= NGAY2 && ta < NGAY2 + 0.3) p.mo = kep((ta - NGAY2) / 0.3)
      if (ta >= NGAY2) p.dat = t < 1.75 ? 1 : 0.5
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), da = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien) * the.muc.mo), p = the.muc, t = tNgay(ta), day = ta < NGAY2 ? 1 : 2, H = kep(hien)
        const dem = khoang(ta, 3.55, 4.2, 0.25)
        let s = nen(dem > 0.6 ? '#3a4a78' : dem > 0.2 ? '#f0a86a' : '#cdeafd')
        if (dem > 0.6) s += cham(850, 430, 52, '#ffe38a') + cham(828, 414, 44, '#3a4a78') + ngoiSao(180, 450, 18, '#ffe38a') + ngoiSao(330, 520, 14, '#ffe38a') + ngoiSao(640, 480, 16, '#ffe38a')
        s += mien('M-20 760Q240 660 500 760T1044 740V940H-20Z', '#a5d98f') + san(924, '#c9b08a', '#8f7a54')
        // Hai ô ngày: ngã ở ngày 1, ngày 2 lại ngã y hệt.
        ;[[318, 1], [706, 2]].forEach(([X, n]) => {
          const xong = n === 1 ? ta > 2.2 : ta > NGAY2 + 2.2, dang = day === n, do_ = ta > 6.6 && nhayDS(ta, 6.6, 8.4)
          let c = khoiW(-150, -130, 300, 260, 30, dang ? '#fff6c2' : '#fffdf6', `stroke="${do_ ? DO : M.muc}" stroke-width="${do_ ? 16 : 9}"`) + mien('M-150-62V-100Q-150-130-120-130H120Q150-130 150-100V-62Z', do_ ? DO : dang ? '#e8873a' : '#8d93a6', DK(8)) + so(0, -96, n, 56, '#fffdf6')
          if (xong) {
            const k = nay((ta - (n === 1 ? 2.2 : NGAY2 + 2.2)) / 0.35)
            c += G(0, 30, 0, k, ov(-48, 66, 42, 25, '#9aa0a8', DK(7)) + `<g transform="translate(20 70) rotate(42) scale(1.05)"><path d="${Mm.D}" fill="${M.muc}"/>${net('M-18 -4l-4 12M0-2v13M18-4l4 12', M.muc, 9)}${net('M-19-56l9 5-9 5M19-56l-9 5 9 5', '#fffdf6', 4)}</g>` + net('M76-44l18-20M90-16l26-6M52-58l4-26', DO, 10))
          }
          s += G(X, 230, 0, 1, c)
        })
        sau(mo(H, s))
        const va = t > 1.75 && t < 2.6, do_ = va || (ta > 6.6 && nhayDS(ta, 6.6, 8.4))
        let c = ov(590, 936, 80, 12, '#000', 'opacity="0.2"') + mien('M520 936C514 896 540 866 582 862C624 858 660 890 662 936Z', '#9aa0a8', do_ ? `stroke="${DO}" stroke-width="13" stroke-linejoin="round"` : DK(9)) + net('M546 900q16-18 34-18', '#c9ced6', 10) + net('M606 896l12 16-6 12', '#6b7080', 6)
        da(mo(H, c))
        const n = ngaAt(t) * (day === 1 ? 1 - tron1((ta - 3.0) / 0.4) : 1)
        for (const b of [-1, 1]) { const T_ = T[(b + 1) / 2]; if (n > 0.05) { const [bx, by] = Mm.raSan(p, [0, 0]); chuyen(T_, Mm, p, b, n, [bx + b * 180 + 20, by - 90], [bx + b * 190 + 40, by - 190 + (b > 0 ? 130 : 0)]) } else thaTua(T_, Mm, p, b) }
        let o = ''
        if (va) o += net('M520 850l-40-30M560 830l-10-46M676 870l40-30', DO, 15)
        if (t > 2.15 && t < 3.3) { const [hx, hy] = Mm.raSan(p, [0, -134]); for (let i = 0; i < 3; i++) { const a = t * 6 + (i * 2 * PI) / 3; o += ngoiSao(hx + C(a) * 80, hy - 20 + S(a) * 24, 26, '#f2a81a') } }
        o_(mo(H, o))
      }
    },
  }

  /* ================= 常: ngày nào cũng ghé quán, ngày thứ 5 món quen đã bưng sẵn ================= */
  /* Ngày 1–4 (0.3–3.9): ghé, gọi, nhận trà sữa, tích ✓ · Ngày 5 (4.1): chưa kịp gọi, chủ quán đã đưa ra · 5.0 ✓ thứ năm. */
  const tGhe = (i) => 0.3 + i * 0.92
  /** Chỗ ly nằm khi mực cầm đi. */
  const X_ = (p, x) => x.vai.muc.m.raSan(p, [0, 0])[0] + 190
  const traSua = (x, y, k) => G(x, y, 0, k, net2('M14-168L40-220', '#e2486a', 16, 8) + mien('M-56-150H56L40 0H-40Z', '#f2d3a8', DK(8)) + [[-24, -18], [2, -14], [24, -22], [-14, -40], [14, -42], [-30, -46]].map(([X, Y]) => cham(X, Y, 11, '#3b2a22')).join('') + khoiW(-64, -172, 128, 26, 12, '#e2486a', DK(7)) + net('M-32-124L-26-70', '#fffdf6', 10))
  CANH.常 = {
    lon: 1, dat: 940, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 290, y: 940, lon: 3.4, them: ['mieng 0 cuoi 4.35 ha 5.2 cuoito'] }, chu: { ai: 'muctinh', x: 838, y: 790, lon: 2.6, them: ['aomau nghe', 'mieng 0 cuoi 3.9 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.chu; anTay(p); anTay(q); q.dat = 0
      let X = 290, nhay = 0
      if (ta < tGhe(4) - 0.1) { const i = Math.max(0, Math.min(3, Math.floor((ta - 0.3) / 0.92))), t = ta - tGhe(i); if (ta > 0.3) { const vao = tron1(t / 0.28), ra = i < 3 || true ? tron1((t - 0.68) / 0.24) : 0; X = tron(tron(190, 290, vao), 190, ra); nhay = xung(vao, 0, 1) + xung(ra, 0, 1) } else X = 290 }
      else { const vao = tron1((ta - tGhe(4)) / 0.4); X = tron(190, 290, vao); nhay = xung(vao, 0, 1) }
      toiCho(p, vai.muc.m, X, 940); p.dy -= 16 * nhay; p.gx = 0.9
      if (ta > 5.2) { p.mat = 'vui'; p.dy -= 8 * Math.abs(S((ta - 5.2) * 4)) }
      q.gx = -0.9; if (ta > tGhe(4) - 0.2) { q.mat = 'vui'; q.rot -= 7 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.chu.m, sau = lop(x, x.sau), ao_ = lop(x), quay = lop(x), B = tay2(x), ly = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.chu, nam = ta >= tGhe(4) - 0.15, do_ = ta > 5.4 && nhayDS(ta, 5.4, 8.4)
        let s = nen('#ffeccb') + san(932, '#c9996a', '#8f6a43') + khoiW(968, 330, 24, 450, 6, '#8a5a30')
        for (let i = 0; i < 4; i++) s += mien(`M${590 + i * 100} 330h100v60q-25 28-50 0q-25 28-50 0Z`, i % 2 ? '#fffdf6' : '#e2554a', DK(6))
        // Lịch năm ngày.
        for (let i = 0; i < 5; i++) {
          const X = 122 + i * 195, t = i < 4 ? tGhe(i) + 0.55 : tGhe(4) + 0.75, xong = ta > t, nay_ = i === Math.min(4, Math.max(0, Math.floor((ta - 0.3) / 0.92)))
          s += khoiW(X - 80, 46, 160, 176, 22, nay_ ? '#fff1a8' : '#fffdf6', `stroke="${i === 4 && do_ ? DO : M.muc}" stroke-width="${i === 4 && do_ ? 15 : 8}"`) + mien(`M${X - 80} 100V68Q${X - 80} 46 ${X - 58} 46H${X + 58}Q${X + 80} 46 ${X + 80} 68V100Z`, i === 4 && do_ ? DO : '#8d93a6', DK(7)) + so(X, 74, i + 1, 40, '#fffdf6')
          if (xong) s += tich(X, 160, nay((ta - t) / 0.3), i === 4 && do_ ? DO : XANH, 42)
        }
        sau(mo(h, s))
        ao_(mo(h, aoMau(Mc, q, '#3b8279')))
        quay(mo(h, khoiW(566, 724, 420, 34, 14, '#a86a40', DK(8)) + khoiW(588, 756, 376, 184, 10, '#c4895a', DK(8)) + net('M684 776V920M780 776V920M876 776V920', '#a86a40', 10)))
        // Ly trà sữa: ngày 1–4 đặt lên quầy sau khi gọi; ngày 5 đã đưa sẵn ra tận nơi.
        let cx = 640, cy = 724, k = 0
        if (!nam) { const i = Math.floor((ta - 0.3) / 0.92), t = ta - tGhe(i); if (i >= 0 && i < 4 && t > 0.42 && t < 0.86) { k = nay((t - 0.42) / 0.16); cx = tron(640, X_(p, x), tron1((t - 0.66) / 0.2)) } }
        else { k = nay((ta - (tGhe(4) - 0.15)) / 0.25); const u = tron1((ta - 4.15) / 0.5); cx = tron(640, 508, u); cy = tron(724, 790, u) }
        ly(mo(h, traSua(cx, cy, k)))
        const dua = nam ? tron1((ta - 4.0) / 0.3) : k
        if (dua > 0.05) { chuyen(B, Mc, q, -1, Math.min(1, dua), [cx + 110, cy + 6], [cx + 40, cy - 52]) } else thaTua(B, Mc, q, -1)
        const nhan = tron1((ta - 4.75) / 0.35)
        if (nhan > 0.01) chuyen(T[1], Mm, p, 1, nhan, [430, 900], [cx - 42, cy - 56]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (!nam) { const i = Math.floor((ta - 0.3) / 0.92), t = ta - tGhe(i); if (i >= 0 && i < 4 && t > 0.14 && t < 0.55) o += bongThoai(392, 368, 176, 186, nay((t - 0.14) / 0.16), traSua(0, 72, 0.6), [-70, 148]) }
        if (nam && ta < 5.4) o += G(600, 430, 0, nay((ta - 4.35) / 0.3), ngoiSao(-40, 10, 34, '#f2a81a') + ngoiSao(30, -30, 46, '#f2a81a') + ngoiSao(56, 40, 24, '#f2a81a'))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 才: 6, 7, 8 giờ vẫn ngủ, tới trưa 12 giờ mới ngồi dậy ================= */
  /* 0.6 reo 6 giờ · 1.8 reo 7 giờ · 3.0 reo 8 giờ · 4.1–5.2 kim quay tới 12, mặt trời lên đỉnh · 5.5 mới ngồi dậy. */
  const gioBT = (ta) => 6 + tron1((ta - 1.5) / 0.3) + tron1((ta - 2.7) / 0.3) + 4 * tron1((ta - 4.1) / 1.1)
  const reo = (ta) => Math.max(khoang(ta, 0.55, 1.35, 0.1), khoang(ta, 1.85, 2.6, 0.1), khoang(ta, 3.05, 3.85, 0.1))
  CANH.才 = {
    lon: 1, dat: 892, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 462, y: 858, lon: 3.8, them: ['mieng 0 cuoi 5.5 hato 6.5 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p); p.dat = 0
      const day = tron1((ta - 5.4) / 0.6)
      p.rot += -24 * (1 - day); p.q += 0.035 * S(ta * 2.6) * (1 - day) + 0.02 * reo(ta) * S(ta * 40) - 0.08 * xung(ta, 5.9, 6.7)
      if (ta < 5.45) p.nham = 1; else if (ta < 6.5) p.mat = 'vui'; else if (ta < 7.2) { p.gx = 0.9; p.gy = -0.8; p.mat = 'tron' }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), T = [tay2(x), tay2(x)], chan_ = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, gio = gioBT(ta), trua = kep((gio - 6) / 6), do_ = ta > 6.0 && nhayDS(ta, 6.0, 8.4)
        const troi_ = gio < 7.5 ? '#ffb98a' : gio < 10 ? '#ffd9a0' : '#8fd0f5'
        let s = nen('#dcd8f0') + san(948, '#b08a6a', '#7f6048')
        // Cửa sổ: mặt trời lên dần.
        const sx = tron(110, 236, trua), sy = tron(330, 120, trua)
        s += khoiW(56, 52, 360, 330, 24, troi_) + cham(f(sx + 30), f(sy), 52, '#ffd438', 'stroke="#fffdf6" stroke-width="8"')
        if (gio > 11.9) s += G(sx + 30, sy, ta * 20, 1, net('M0-70V-90M0 70V90M-70 0H-90M70 0H90M-50-50L-64-64M50 50L64 64M-50 50L-64 64M50-50L64-64', '#ffd438', 11))
        s += mien('M56 344Q150 300 240 344T416 336V366Q416 382 392 382H80Q56 382 56 358Z', '#7fca78') + `<rect x="56" y="52" width="360" height="330" rx="24" fill="none" stroke="#fffdf6" stroke-width="18"/>` + net('M236 58V376', '#fffdf6', 10)
        // Kệ và đồng hồ báo thức.
        const lac = reo(ta) * 6 * S(ta * 38)
        s += khoiW(596, 498, 410, 30, 10, '#a86a40', DK(8)) + net('M640 528L640 580M962 528L962 580', '#8a5a30', 16)
        s += `<g transform="rotate(${f(lac)} 800 320)">${net('M712 450L680 492M888 450L920 492', '#4b4643', 24)}${cham(676, 190, 54, '#e2554a', DK(8))}${cham(924, 190, 54, '#e2554a', DK(8))}${cham(800, 308, 192, '#e2554a', DK(9))}${matDH(800, 308, 170, gio, { phut: gio % 1, vong: Math.abs(gio - Math.round(gio)) < 0.02 ? Math.round(gio) : 0, mauVong: gio > 11.9 && !do_ ? '#e8781f' : DO })}</g>`
        // Giường và gối.
        s += khoiW(62, 610, 52, 340, 18, '#8a5a30', DK(8)) + khoiW(80, 848, 720, 70, 20, '#a86a40', DK(8)) + khoiW(752, 790, 48, 160, 16, '#8a5a30', DK(8)) + khoiW(96, 808, 670, 52, 24, '#fffdf6', DK(8))
        s += `<g transform="rotate(-24 250 700)">${mien(hopTron(120, 636, 384, 800, 70), '#fffdf6', DK(8))}${net('M150 690V750M352 690V750', '#8fc7e8', 14)}</g>`
        sau(mo(h, s))
        const vuon = tron1((ta - 5.9) / 0.4) * (1 - tron1((ta - 7.3) / 0.4))
        for (const b of [-1, 1]) { const T_ = T[(b + 1) / 2]; if (vuon > 0.01) { const [bx, by] = Mm.raSan(p, [0, 0]); chuyen(T_, Mm, p, b, vuon, [bx + b * 196, by - 110], [bx + b * 184, by - 300]) } else T_(Mm, p, [0, 0], [0, 0], [0, 0], 0) }
        chan_(mo(h, mien('M250 806Q330 770 470 788Q640 768 770 812V876Q770 900 744 900H276Q250 900 250 876Z', '#4f8fd0', DK(9)) + mien('M250 806Q330 770 470 788Q640 768 770 812V830Q640 794 470 816Q330 800 250 832Z', '#bfe0f8', DK(6)) + net('M360 846l20 20M500 850l20 20M640 846l20 20', '#fffdf6', 10)))
        let o = ''
        if (reo(ta) > 0.05) o += mo(reo(ta), net2('M596 150l-30-30M590 250h-44M1000 150l24-28M1004 260h26M800 92v-44', DO, 15, 8))
        if (ta < 5.3) for (let i = 0; i < 3; i++) { const u = (ta * 0.55 + i / 3) % 1; o += mo(S(PI * u), chuZ(420 + u * 90 + i * 8, 590 - u * 160, 14 + 16 * u)) }
        o_(mo(h, o))
      }
    },
  }
}
