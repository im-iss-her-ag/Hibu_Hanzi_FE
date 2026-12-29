/* CHỮ TRỪU TƯỢNG · 53. Khái niệm trừu tượng   (giao-viec-23.md)
   Mẻ 8: 申 殊 维 项 致 著 倡 乏 纲 搞. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung } = DO_CANH.tien, { toe, so } = DO_CANH.dt
  const M = MAU_SAC
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s, ky = k) => (Math.abs(k) <= 0.01 || Math.abs(ky) <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  /** Lớp chen giữa: sau mực chính, trước các vai khai báo trước mực. */
  const truocVaiPhu = (x) => { const g = el(x.truoc, 'g'); x.vai.muc.m.g.before(g); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const anMat = (m) => m.mat.forEach((e) => { e.style.display = 'none' })
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const san = (y, mau, vien) => hop(-20, y, 1044, 1060, 0, mau) + net(`M-20 ${y}H1044`, vien, 11)
  const VT = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const bong = (X, Y, r, a = 0.18) => (r < 2 ? '' : `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="${f(r)}" ry="${f(r * 0.13)}" fill="#000" opacity="${r2(a)}"/>`)
  const chop = (t, l = 0) => ((t + l) % 2.7 < 0.13 ? 'nham' : 'tron')
  /** Đôi mắt của đồ vật: tâm (x, y), cách nhau 2·dx, bán kính r. */
  const mat2 = (x, y, dx, r, { gx = 0, gy = 0, kieu = 'tron', mau = M.muc } = {}) => [-1, 1].map((s) => {
    const X = x + s * dx, w = r * 0.8
    if (kieu === 'vui') return vach(`M${f(X - w)} ${f(y + r * 0.3)}Q${f(X)} ${f(y - r * 0.95)} ${f(X + w)} ${f(y + r * 0.3)}`, mau, r * 0.42)
    if (kieu === 'nham') return vach(`M${f(X - w)} ${f(y)}Q${f(X)} ${f(y + r * 0.6)} ${f(X + w)} ${f(y)}`, mau, r * 0.4)
    return cham(f(X), f(y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.34), f(y + gy * r * 0.34), f(r * 0.55), M.muc) + cham(f(X + gx * r * 0.34 - r * 0.2), f(y + gy * r * 0.34 - r * 0.22), f(r * 0.18), M.trang)
  }).join('')
  const theo = (m, p, s) => `<g transform="matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})">${s}</g>`
  const tanCuoi = (ta, D) => kep((D - 0.1 - ta) / 0.4)
  /** Phần mang nghĩa: nháy đỏ ba nhịp rồi giữ đỏ tới hết. */
  const nhay = (ta, a) => (ta < a ? 0 : ta < a + 1.2 ? ((ta - a) % 0.4 < 0.24 ? 1 : 0.15) : 1)
  /** Tua vươn về điểm (X, Y) trên sân, dài tối đa 58 đơn vị mực. */
  const voi = (p, m, t, X, Y, u = 1, k = 0.4) => {
    if (u <= 0.01) return
    const [cx, cy] = m.vaoRieng(p, [X, Y]), s = t === 'P' ? 1 : -1, dx = cx - 21 * s, dy = cy + 25, d = Math.hypot(dx, dy) || 1, z = Math.min(1, 58 / d)
    p.tay[t] = phaTay(p.tay[t], { c: [21 * s + dx * z, -25 + dy * z], k, dai: 62, nghi: false }, u)
  }
  const haiTua = (p, u, y = -62, x = 52) => { if (u <= 0.01) return; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * x, y], k: 0.7, nghi: false }, u) }
  const MUC = (x, mieng, lon = 3.65, y = 978) => ({ ai: 'muctinh', x, y, lon, them: [mieng] })
  const canh = (D, them) => ({ lon: 1, dat: 978, D, ...them })
  /** Vai phụ: hiện ra từ giây a, mờ đi cuối cảnh. */
  const hienVai = (q, ta, D, a = 0.25) => { q.hien = 1; q.dat = 0; q.mo = len(ta, a, 0.35) * tanCuoi(ta, D) }
  const tich = (x, y, s, mau) => net(`M${f(x - s)} ${f(y)}L${f(x - s * 0.3)} ${f(y + s * 0.7)}L${f(x + s)} ${f(y - s * 0.7)}`, '#fffdf6', s * 0.62) + net(`M${f(x - s)} ${f(y)}L${f(x - s * 0.3)} ${f(y + s * 0.7)}L${f(x + s)} ${f(y - s * 0.7)}`, mau, s * 0.36)
  const gach = (x, y, s, mau) => { const d = `M${f(x - s)} ${f(y - s)}L${f(x + s)} ${f(y + s)}M${f(x + s)} ${f(y - s)}L${f(x - s)} ${f(y + s)}`; return net(d, '#fffdf6', s * 0.66) + net(d, mau, s * 0.4) }
  const muiTen = (d, mau = '#e2231a', w = 26) => net(d, '#fffdf6', w + 14) + net(d, mau, w)
  const bongThoai = (x, y, w, h, k, ruot, [dx, dy]) => G(x, y, 0, k, `<path d="M${f(dx * 0.25 - 46)} ${f(dy * 0.4)}L${dx} ${dy}L${f(dx * 0.25 + 46)} ${f(dy * 0.4)}Z" fill="#fffdf6" stroke="${M.muc}" stroke-width="10" stroke-linejoin="round"/>` + mien(goc([[-w / 2, -h / 2, 60], [w / 2, -h / 2, 60], [w / 2, h / 2, 60], [-w / 2, h / 2, 60]]), '#fffdf6', `stroke="${M.muc}" stroke-width="10"`) + `<path d="M${f(dx * 0.25 - 40)} ${f(dy * 0.4)}L${f(dx * 0.6)} ${f(dy * 0.75)}L${f(dx * 0.25 + 40)} ${f(dy * 0.4)}Z" fill="#fffdf6"/>` + ruot)
  /* Tua vẽ tự do (chép từ tt-51b.js), dùng khi chót tua phải nằm trên đồ vật. */
  const tay2 = (x, cha = x.truoc) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(4.9, 3.9, 1.6)
    return (m, p, A, B, c, a = 1) => {
      g.style.display = a > 0.02 ? '' : 'none'; if (a <= 0.02) return
      g.style.opacity = r2(a)
      d.setAttribute('d', khucTua(A, B, c, w)); v.setAttribute('d', khucTua(A, B, c, w, 0.2, 1)); g.setAttribute('transform', `matrix(${m.maTran(p).map((n) => n.toFixed(3)).join(' ')})`)
    }
  }
  const anTay = (p) => { for (const t of ['T', 'P']) p.tay[t] = { c: [t === 'P' ? 16 : -16, -38], k: 0.1, dai: 1, nghi: false } }

  const chanChay = (p, w, k) => { if (k < 0.01) return; p.chan = (i, c) => { const u = (((w + i * 0.4) % 1) + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] * tron(1, 0.72, k) + (x * 17 - 4) * k, c[1] - (tren ? S(v * PI) * 17 : 0) * k] } }
  /* ---------- Đồ vẽ dùng chung của mẻ ---------- */
  const may = (X, Y, k) => G(X, Y, 0, k, mien('M-90 24Q-120 22-108-4Q-98-24-70-18Q-58-58-14-48Q22-74 50-40Q90-48 96-12Q128-4 112 18Q104 28 84 24Z', '#fffdf6'))
  const sao5 = (x, y, r, mau = '#ffc933', g = 0) => (r < 2 ? '' : G(x, y, g, 1, mien(goc(Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + (i * PI) / 5, b = i % 2 ? r * 0.46 : r; return [C(a) * b, S(a) * b, 3] })), mau, 'stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"')))
  const lapLanh = (ds, t, u = 1) => ds.map(([x, y, r], i) => { const k = r * u * Math.max(0, S(t * 5 + i * 2.1)); return k < 3 ? '' : mien(`M${f(x)} ${f(y - k)}Q${x} ${y} ${f(x + k)} ${y}Q${x} ${y} ${x} ${f(y + k)}Q${x} ${y} ${f(x - k)} ${y}Q${x} ${y} ${x} ${f(y - k)}Z`, '#f2a81a') }).join('')
  const giotNuoc = (x, y, k, mau = '#4a9bd4') => G(x, y, 0, k, mien('M0-22C10-4 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-4 0-22Z', mau, 'stroke="#fffdf6" stroke-width="4"'))

  /* ================= 申: trình ba bảng hình trước ba giám khảo, dấu đóng "cộp" ================= */
  const hinhBang = [
    () => `<ellipse cx="0" cy="84" rx="120" ry="34" fill="#8a5a30"/>` + mien('M0 10C40 24 40 76 0 80C-40 76 -40 24 0 10Z', '#d9a15f', VT) + net('M-8 34q-10 18 2 30', '#fffdf6', 9),
    () => `<ellipse cx="0" cy="92" rx="120" ry="30" fill="#8a5a30"/>` + net('M0 90V-10', '#3f7f3c', 20) + mien('M0 -6C-20 -60 -76 -70 -100 -46C-76 -6 -30 8 0 -6ZM0 -26C20 -84 76 -94 102 -70C80 -30 34 -12 0 -26Z', '#66b552', VT),
    () => `<ellipse cx="0" cy="104" rx="120" ry="26" fill="#8a5a30"/>` + net('M0 100V-20', '#3f7f3c', 20) + mien('M0 66C-20 30 -66 26 -88 46C-66 76 -26 82 0 66Z', '#66b552', VT) + Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="-78" rx="26" ry="42" fill="#e2463c" stroke="#fffdf6" stroke-width="6" transform="translate(0 -40) rotate(${i * 45}) translate(0 40)"/>`).join('') + cham(0, -40, 34, '#ffc933', 'stroke="#fffdf6" stroke-width="6"'),
  ]
  const LAT = [1.6, 3.0, 4.4], DONG = 5.7, BG = [668, 706]
  /* 0.4 ba giám khảo ngồi bàn · 1.6 lật hình hạt · 3.0 hình mầm · 4.4 hình hoa (sau mỗi lần giám khảo gật) · 5.3–5.7 con dấu rơi "cộp" giữa bảng · 6.1 dấu ✓ đỏ to nháy, mực nhảy mừng. */
  CANH.申 = canh(8.6, {
    vai: { g1: { ...MUC(250, 'mieng 0 cuoi 2.0 o 2.6 cuoi 6.0 cuoito 8.6', 2.3, 418), rieng: 1 }, g2: { ...MUC(512, 'mieng 0 cuoi 3.4 o 4.0 cuoi 6.0 cuoito 8.6', 2.3, 418), rieng: 1 }, g3: { ...MUC(774, 'mieng 0 cuoi 4.8 o 5.4 cuoi 6.0 cuoito 8.6', 2.3, 418), rieng: 1 }, muc: MUC(232, 'mieng 0 cuoi 1.6 o 2.1 cuoi 3.0 o 3.5 cuoi 4.4 o 4.9 ngang 5.7 ha 6.3 cuoito 8.6') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      ;['g1', 'g2', 'g3'].forEach((k, i) => {
        const q = the[k]; hienVai(q, ta, 8.6); q.gy = 0.8; q.gx = 0.4
        for (const t of LAT) q.dy += 11 * (xung(ta, t + 0.35 + i * 0.07, t + 0.65 + i * 0.07) + xung(ta, t + 0.68 + i * 0.07, t + 0.95 + i * 0.07))
        if (ta > 6.0) { q.mat = 'vui'; q.dy -= 10 * xung(ta, 6.1 + i * 0.1, 6.45 + i * 0.1) }
      })
      for (const t of LAT) voi(p, m, 'P', 486, 700, khoang(ta, t - 0.35, t + 0.3, 0.18))
      p.gx = 0.9; p.gy = ta > 5.3 && ta < 5.7 ? -0.8 : -0.1
      p.q += 0.14 * xung(ta, 5.7, 6.0)
      if (ta > 6.2) { p.mat = 'vui'; haiTua(p, len(ta, 6.2, 0.3), -60); p.dy -= 26 * (xung(ta, 6.3, 6.75) + xung(ta, 6.85, 7.3)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ban = truocVaiPhu(x), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 6.0)
        let s = nen('#dfe6f6') + [0, 1, 2, 3, 4, 5].map((i) => net(`M${90 + i * 180} -20V600`, '#d2dcf0', 40)).join('') + san(950, '#c9a27a', '#9c7650')
        sau(mo(h, s))
        let k = hop(146, 420, 182, 956, 6, '#7a4a26') + hop(842, 420, 878, 956, 6, '#7a4a26') + hop(96, 394, 928, 430, 10, '#d9a15f', VT) + hop(118, 430, 906, 516, 8, '#b87c42', VT)
        // Trước mỗi giám khảo một tấm biển ngôi sao.
        k += [250, 512, 774].map((X) => sao5(X, 472, 28)).join('')
        ban(mo(h, k))
        // Giá và bảng hình.
        const [BX, BY] = BG
        let o = net(`M${BX - 130} 860L${BX - 180} 968M${BX + 130} 860L${BX + 180} 968`, '#8a5a30', 24)
        let i = 0, hep = 1
        LAT.forEach((t, j) => { if (ta >= t) i = j; const u = kep((ta - t + 0.2) / 0.4); if (u > 0 && u < 1) hep = Math.abs(C(u * PI)) })
        const trang = hop(-196, -150, 196, 160, 18, '#fffdf6', 'stroke="#3f7fb8" stroke-width="16"') + (ta >= LAT[0] ? G(0, 0, 0, 1, hinhBang[i]()) : '')
        o += G(BX, BY, 0, Math.max(0.03, hep), trang, 1)
        o += [0, 1, 2].map((j) => cham(BX - 34 + j * 34, BY + 134, 10, ta >= LAT[j] ? '#3f7fb8' : '#cbd5e4')).join('')
        // Dấu đỏ để lại trên bảng.
        if (ta > DONG) o += G(BX, BY, -12, 1 + 0.25 * (1 - len(ta, DONG, 0.2)), cham(0, 0, 126, '#fffdf6', 'opacity="0.55"') + mo(0.35 + 0.65 * sang, cham(0, 0, 122, 'none', 'stroke="#e2231a" stroke-width="22"') + cham(0, 0, 94, 'none', 'stroke="#e2231a" stroke-width="9"') + tich(4, -4, 58, '#e2231a')))
        // Con dấu to rơi xuống rồi nhấc lên.
        if (ta > 5.2 && ta < 6.4) {
          const roi = kep((ta - 5.35) / 0.35), len_ = len(ta, 5.95, 0.4), Y = tron(tron(250, BY - 6, roi * roi), 160, len_), be = xung(ta, DONG, DONG + 0.22)
          o += mo(len(ta, 5.2, 0.15) * (1 - len(ta, 6.15, 0.25)), G(BX, Y, 0, 1 + 0.08 * be, hop(-34, -190, 34, -66, 30, '#a8673a', VT) + cham(0, -196, 52, '#c58a4c', 'stroke="#fffdf6" stroke-width="8"') + hop(-112, -74, 112, -20, 16, '#8a5a30', VT) + hop(-124, -24, 124, 10, 8, '#c4483c', VT), 1 - 0.14 * be))
        }
        o += toe(BX, BY, (ta - DONG) / 0.4, { n: 14, r: 170, d: 56, w: 16, mau: '#e2231a' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 殊: giữa đồng hoa đỏ, một bông bảy màu to nở ra, ong bướm bay tới ================= */
  const hoaDo = (x, y, k, dg = 0) => net(`M${x} 1000Q${f(x + dg)} ${f(y + 80)} ${f(x + dg)} ${f(y)}`, '#3f7f3c', 12) + G(x + dg, y, dg, k, Array.from({ length: 5 }, (_, i) => `<ellipse cx="0" cy="-30" rx="23" ry="30" fill="#e2463c" stroke="#fffdf6" stroke-width="5" transform="rotate(${i * 72})"/>`).join('') + cham(0, 0, 17, '#ffd24a'))
  const BAY_MAU = ['#e2463c', '#f08a24', '#ffd23f', '#4fae4a', '#27b3c9', '#3f6fd8', '#8a55c9'], HOA = [636, 420]
  const ong = (vay) => `<ellipse cx="-10" cy="-30" rx="18" ry="30" fill="#e8f6ff" stroke="#31414f" stroke-width="4" transform="rotate(${f(-25 + 30 * vay)} -6 -10)"/><ellipse cx="14" cy="-30" rx="18" ry="30" fill="#e8f6ff" stroke="#31414f" stroke-width="4" transform="rotate(${f(25 - 30 * vay)} 10 -10)"/><ellipse cx="0" cy="0" rx="42" ry="30" fill="#ffc933" stroke="#fffdf6" stroke-width="6"/>` + net('M-10 -27V27M12 -27V27', M.muc, 11) + cham(28, -6, 6, M.muc)
  const buom = (vay, mau) => [-1, 1].map((s) => G(0, 0, 0, s * (0.55 + 0.45 * vay), mien('M4 -6C30 -66 78 -52 66 -14C62 6 34 4 4 4ZM4 6C34 6 62 16 50 42C38 62 10 40 4 6Z', mau, 'stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"'), 1)).join('') + net('M0 -20V30', M.muc, 11) + net('M-2 -22Q-10 -42 -20 -44M2 -22Q10 -42 20 -44', M.muc, 4)
  /* 0.4 đồng hoa đỏ · 1.0–2.6 bông giữa vươn lên, nở bảy màu · 2.8 vòng đỏ nháy · 2.8–4.6 ong bướm bay tới · 4.6 lượn quanh. */
  CANH.殊 = canh(8.4, {
    vai: { muc: MUC(190, 'mieng 0 cuoi 1.4 o 2.2 ha 3.6 cuoito 8.4') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.gx = 0.9; p.gy = ta < 1.2 ? 0.4 : -0.8
      p.rot += 7 * len(ta, 1.8, 0.5); p.dy -= 22 * xung(ta, 2.4, 2.85)
      voi(p, m, 'P', 420, 620, khoang(ta, 2.9, 4.4, 0.3), 0.6)
      if (ta > 4.6) { p.mat = 'vui'; haiTua(p, len(ta, 4.6, 0.3), -54, 48); p.rot += 4 * S((ta - 4.6) * 3) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), moc = muot((ta - 0.8) / 1.0), no = muot((ta - 1.5) / 1.1), sang = nhay(ta, 2.8)
        let s = nen('#cfe9f7') + may(150, 130, 0.9) + mien('M-20 760Q240 660 520 740Q800 640 1044 730V1060H-20Z', '#a9d17c') + hop(-20, 880, 1044, 1060, 0, '#8fc063')
        for (const [a, b, k, i] of [[80, 800, 0.72, 0], [330, 780, 0.66, 1], [420, 850, 0.8, 2], [880, 770, 0.68, 3], [966, 850, 0.8, 4], [800, 868, 0.84, 5], [500, 920, 0.95, 6], [930, 948, 1.05, 7], [740, 960, 1.0, 8], [380, 950, 1.05, 9], [52, 930, 1.0, 10]]) s += hoaDo(a, b, k, 5 * S(ta * 1.6 + i))
        const [hx, hy] = HOA, Y = tron(880, hy, moc)
        s += net(`M${hx} 1000Q${hx - 40} ${f((1000 + Y) / 2)} ${hx} ${f(Y)}`, '#fffdf6', 42) + net(`M${hx} 1000Q${hx - 40} ${f((1000 + Y) / 2)} ${hx} ${f(Y)}`, '#3f7f3c', 30)
        s += G(hx - 18, 800, 0, moc, mien('M0 0C-40 -70 -130 -74 -170 -40C-128 20 -52 34 0 0Z', '#4f9d45', VT)) + G(hx - 14, 760, 0, moc, mien('M0 0C40 -70 130 -74 170 -40C128 20 52 34 0 0Z', '#4f9d45', VT))
        sau(mo(h, s))
        const ko = tron(0.24, 1, no), xoay = 24 * (1 - no) + (ta > 4 ? 3 * S(ta * 1.4) : 0)
        let o = ''
        // Quầng sáng.
        const q = len(ta, 2.4, 0.4)
        if (q > 0) o += mo(q * 0.9, G(hx, Y, ta * 16, 1, Array.from({ length: 16 }, (_, i) => G(0, 0, i * 22.5, 1, mien('M-22 -236L0 -302L22 -236Z', '#ffd84a'))).join('')))
        o += mo(len(ta, 0.5, 0.3), G(hx, Y, xoay, ko * (1 + 0.04 * S(ta * 3) * q), BAY_MAU.map((c, i) => G(0, 0, i * (360 / 7), 1, mien('M0 -40C86 -78 116 -206 0 -240C-116 -206 -86 -78 0 -40Z', c, VT))).join('')))
        o += mo(len(ta, 0.5, 0.3), G(hx, Y, 0, tron(0.45, 1, no), cham(0, 0, 90, '#fff3c4', 'stroke="#c98a22" stroke-width="10"') + mat2(0, -18, 32, 22, { gy: 0.3, kieu: ta > 4.6 ? 'vui' : chop(ta, 0.5) }) + net('M-30 24Q0 52 30 24', M.muc, 10)))
        if (sang > 0) o += mo(sang, cham(hx, Y, 252, 'none', 'stroke="#e2231a" stroke-width="18"'))
        // Ong bướm từ bốn góc bay tới.
        ;[[0, 1110, 130, 908, 196, 2.8], [1, -60, 210, 352, 232, 3.1], [2, 1100, 700, 920, 610, 3.4], [3, 500, -90, 640, 96, 3.6]].forEach(([i, x0, y0, x1, y1, t]) => {
          const u = muot((ta - t) / 1.3); if (u <= 0) return
          const X = tron(x0, x1, u) + 22 * S(ta * 2.6 + i * 2), Yb = tron(y0, y1, u) + 18 * S(ta * 3.4 + i) - 90 * S(u * PI) * (i < 2 ? 1 : -0.3), vay = S(ta * 26 + i)
          o += G(X, Yb, 8 * S(ta * 3 + i), 1.05, i % 2 ? buom(Math.abs(S(ta * 11 + i)), i === 1 ? '#f08a24' : '#8a55c9') : G(0, 0, 0, i ? -1 : 1, ong(vay), 1))
        })
        o += toe(hx, Y, (ta - 2.5) / 0.5, { n: 16, r: 260, d: 60, w: 15, mau: '#f2a81a' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 维: ngày nào cũng lau, tra dầu, siết ốc; năm qua xe vẫn như mới ================= */
  const MUA = [['#f6a9c0', '#dff1fb', '#9ccc6a'], ['#4f9d45', '#c6e8fa', '#8fc063'], ['#e8862c', '#f8e3c2', '#c9b06a'], ['#f2f6fb', '#d3dfee', '#eef3f8']]
  const NAM = [[0, 1], [2.3, 2], [3.9, 3], [5.5, 4], [5.9, 5]]
  const XE_Y = 966, XE_K = 2.7
  /* 0.9–2.2 lau xe (hạ) · 2.5–3.8 tra dầu (thu) · 4.1–5.4 siết ốc (đông) · lịch lật 1→5 · 5.9 lại xuân, xe vẫn mới bóng, lăn bánh, ✓ nháy đỏ. */
  CANH.维 = canh(9, {
    vai: { xe: { ai: 'xelam', x: 718, y: XE_Y, lon: XE_K, rieng: 1 }, muc: MUC(268, 'mieng 0 cuoi 5.9 o 6.4 cuoito 9') },
    dien: [],
    mx: (ta) => (ta < 3.9 ? 268 : ta < 5.6 ? tron(268, 356, muot((ta - 3.9) / 0.4)) : tron(356, 244, muot((ta - 5.6) / 0.5))),
    xx: (ta) => 718 + (ta > 6.4 ? 34 * S((ta - 6.4) * 2.4) * khoang(ta, 6.4, 8.4, 0.4) : 0),
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.xe
      m.x = this.mx(ta); vai.xe.m.x = this.xx(ta)
      hienVai(q, ta, 9)
      voi(p, m, 'P', 540 + 46 * S(ta * 9), 812 + 30 * C(ta * 9), khoang(ta, 0.9, 2.2, 0.25))
      voi(p, m, 'P', 528, 850 + 10 * S(ta * 7), khoang(ta, 2.5, 3.8, 0.25))
      voi(p, m, 'P', 560 + 12 * S(ta * 8), 908 + 20 * C(ta * 8), khoang(ta, 4.1, 5.4, 0.25))
      p.gx = 0.9; p.gy = 0.4
      p.dy -= 10 * (xung(ta, 2.25, 2.55) + xung(ta, 3.85, 4.15))
      if (ta > 6.0) { p.gy = -0.5; p.mat = 'vui'; haiTua(p, len(ta, 6.1, 0.3), -56, 48); p.dy -= 20 * (xung(ta, 6.2, 6.65) + xung(ta, 6.75, 7.2)) }
      q.q += 0.04 * (ta > 0.9 && ta < 5.4 ? Math.abs(S(ta * 9)) : 0); q.dy -= 8 * xung(ta, 6.1, 6.5)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), Xm = x.vai.xe.m, Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 6.0)
        const mua = ta < 0.8 || ta > 5.7 ? 0 : ta < 2.4 ? 1 : ta < 4.0 ? 2 : 3, [la, troi, dat] = MUA[mua]
        let s = nen(troi) + san(950, dat, '#9c7650')
        // Cây thay mùa.
        s += hop(866, 520, 912, 956, 8, '#8a5a30', VT) + [[890, 440, 112], [824, 512, 74], [944, 514, 68]].map(([X, Y, r]) => cham(X, Y, r, la, 'stroke="#fffdf6" stroke-width="8"')).join('') + cham(888, 486, 78, la)
        if (mua !== 1) for (let i = 0; i < 9; i++) { const u = (ta * 0.45 + i / 9) % 1, X = 760 + ((i * 97) % 250) + 16 * S(u * 8), Y = 420 + u * 500; s += cham(f(X), f(Y), mua === 3 ? 11 : 13, mua === 3 ? '#fffdf6' : la) }
        // Lịch treo tường: mỗi năm một tờ.
        let nam = 1, lat = 1
        for (const [t, n] of NAM) if (ta >= t) { nam = n; if (t > 0) lat = muot((ta - t) / 0.25) }
        s += hop(100, 110, 340, 370, 20, '#fffdf6', 'stroke="#31414f" stroke-width="10"') + hop(105, 115, 335, 180, 14, '#d8473c') + cham(160, 110, 12, '#98a2ad') + cham(280, 110, 12, '#98a2ad') + G(220, 274, 0, 1, so(0, 0, nam, 130, M.muc), lat)
        sau(mo(h, s))
        const q = the.xe, m = Xm; anMat(m)
        let o = theo(m, q, mat2(3, -43, 13.5, 10, { gx: -0.6, gy: 0.3, kieu: ta > 6.0 || (ta > 0.9 && ta < 2.2) ? 'vui' : chop(ta, 0.3) }) + net('M-5-28q8 7 16 0', M.muc, 3.5))
        // Đồ nghề ở chót tua.
        const [X, Y] = Mm.raSan(the.muc, the.muc.tay.P.c)
        const k1 = khoang(ta, 0.9, 2.2, 0.15), k2 = khoang(ta, 2.5, 3.8, 0.15), k3 = khoang(ta, 4.1, 5.4, 0.15)
        if (k1 > 0.05) { o += G(X + 16, Y, 14 * S(ta * 9), k1, mien('M-52 -34Q-10 -50 46 -36Q60 0 48 36Q0 50 -48 36Q-62 0 -52 -34Z', '#ffd23f', 'stroke="#fffdf6" stroke-width="7"') + net('M-30 -10Q0 -2 30 -12M-28 14Q4 22 32 12', '#d9a516', 7)); o += lapLanh([[620, 790, 40], [700, 760, 30], [780, 800, 34]], ta, k1) }
        if (k2 > 0.05) { o += G(X + 24, Y - 6, 14, k2, hop(-44, -28, 34, 44, 10, '#98a2ad', VT) + net('M24 -22L96 6', '#fffdf6', 24) + net('M24 -22L96 6', '#5e6773', 13) + net('M-34 -30Q-4 -66 24 -30', '#5e6773', 13)); for (let i = 0; i < 2; i++) { const u = (ta * 1.8 + i / 2) % 1; o += mo(k2, giotNuoc(X + 122, Y + 26 + u * 60, 0.9, '#6b4e1a')) } }
        if (k3 > 0.05) o += G(608, 928, 40 * S(ta * 8), k3, net('M0 0L-92 -44', '#fffdf6', 40) + net('M0 0L-92 -44', '#8d95a1', 26) + cham(0, 0, 34, '#8d95a1', 'stroke="#fffdf6" stroke-width="7"') + cham(0, 0, 14, M.muc))
        o += lapLanh([[566, 720, 46], [690, 650, 36], [862, 730, 50], [960, 850, 30], [760, 930, 34]], ta, len(ta, 6.0, 0.3))
        if (sang > 0) o += G(718, 560, 0, nay((ta - 6.0) / 0.4), mo(0.3 + 0.7 * sang, cham(0, 0, 104, 'none', 'stroke="#e2231a" stroke-width="18"')) + cham(0, 0, 82, '#2f9e44', 'stroke="#fffdf6" stroke-width="12"') + tich(0, -2, 48, '#fffdf6'))
        o += toe(718, 560, (ta - 6.0) / 0.45, { n: 12, r: 110, d: 46, w: 14, mau: '#e2231a' })
        ve(mo(h, o))
      }
    },
  })

  /* ================= 项: bảng ba mục bơi, đạp xe, chạy; xong mục nào tích xanh mục đó ================= */
  const CO = [258, 512, 766], XONG = [2.5, 4.5, 6.4], DANG = [[0.6, 2.5], [2.7, 4.5], [4.7, 6.4]]
  const iBoi = () => cham(14, -40, 22, M.muc) + net('M-56 -2Q-30 -46 8 -12L40 4', M.muc, 17) + net('M-70 26q18 -18 35 0t35 0t35 0t35 0M-70 54q18 -18 35 0t35 0t35 0t35 0', '#3f7fb8', 13)
  const iXe = () => cham(-46, 26, 34, 'none', `stroke="${M.muc}" stroke-width="11"`) + cham(46, 26, 34, 'none', `stroke="${M.muc}" stroke-width="11"`) + net('M-46 26L-14 -24H30L46 26M-14 -24L6 26L30 -24M6 26H-46M30 -24L22 -46H42M-24 -36H-2', '#d8473c', 10)
  const iChay = () => cham(18, -48, 21, M.muc) + net('M4 -18L-10 18M4 -18L36 -6L54 -24M4 -16L-30 -18L-46 0M-10 18L22 34L18 66M-10 18L-28 44L-60 46', M.muc, 15)
  const DAY_XE = 896
  /* 0.6–2.5 bơi · 2.7–4.5 đạp xe · 4.7–6.4 chạy (mục đang làm viền đỏ, xong thì ✓ xanh) · 6.6 đủ ba mục, mực mừng, cả bảng nháy đỏ. */
  CANH.项 = canh(9, {
    vai: { muc: MUC(512, 'mieng 0 cuoi 0.6 o 1.0 cuoi 2.5 cuoito 2.9 ngang 3.6 cuoi 4.5 cuoito 4.9 o 5.6 ha 6.4 cuoito 9') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const boi = khoang(ta, 0.5, 2.6, 0.25), xe = khoang(ta, 2.7, 4.6, 0.25), chay = khoang(ta, 4.7, 6.4, 0.2)
      if (boi > 0) {
        for (const [t, s] of [['T', -1], ['P', 1]]) { const g = ta * 8 + (s > 0 ? PI : 0); p.tay[t] = phaTay(p.tay[t], { c: [s * (48 + 8 * C(g)), -52 - 26 * S(g)], k: 0.5, dai: 60, nghi: false }, boi) }
        p.dy += 5 * S(ta * 6) * boi; p.rot += 6 * S(ta * 4) * boi
      }
      if (boi > 0) m.y = 978 - 34 * boi
      if (xe > 0) { m.y = 978 - 124 * xe; haiTua(p, xe, -30, 44); p.dy += 2.5 * S(ta * 14) * xe; p.rot += 4 * xe + 2 * S(ta * 7) * xe; p.gx = 0.8 * xe } else if (boi <= 0) m.y = 978
      if (chay > 0) { chanChay(p, ta * 2.6, chay); p.dy -= 16 * Math.abs(S(ta * 8)) * chay; p.rot += 8 * chay; p.gx = 0.9 * chay; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 40 + 16 * S(ta * 8 + (s > 0 ? PI : 0)), -40], k: 0.5, nghi: false }, chay) }
      if (ta > 6.6) { p.mat = 'vui'; haiTua(p, len(ta, 6.6, 0.3), -76, 50); p.dy -= 34 * (xung(ta, 6.7, 7.2) + xung(ta, 7.3, 7.8)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 6.6)
        const boi = khoang(ta, 0.4, 2.7, 0.3), xe = khoang(ta, 2.7, 4.6, 0.25), chay = khoang(ta, 4.7, 6.4, 0.2)
        let s = nen('#d6eefa') + may(90, 470, 0.7) + may(930, 520, 0.8) + san(950, '#d9b98a', '#a37a48')
        if (chay > 0) s += mo(chay, Array.from({ length: 6 }, (_, i) => { const X = 1100 - ((ta * 520 + i * 200) % 1200); return net(`M${f(X)} 1000h90`, '#fffdf6', 16) }).join('') + [0, 1, 2].map((i) => { const X = 420 - ((ta * 600 + i * 170) % 420); return net(`M${f(X)} ${720 + i * 80}h80`, '#8fb8d0', 14) }).join(''))
        // Bảng thi ba mục.
        s += hop(196, 420, 220, 956, 6, '#8d95a1') + hop(804, 420, 828, 956, 6, '#8d95a1') + hop(110, 42, 914, 452, 34, '#31414f', VT)
        CO.forEach((X, i) => {
          s += hop(X - 114, 64, X + 114, 430, 22, '#fffdf6') + G(X, 182, 0, 1 + 0.1 * S(ta * 9) * (ta > DANG[i][0] && ta < DANG[i][1] ? 1 : 0), [iBoi, iXe, iChay][i]()) + hop(X - 52, 298, X + 52, 402, 18, '#fffdf6', 'stroke="#31414f" stroke-width="10"')
        })
        sau(mo(h, s))
        let o = ''
        CO.forEach((X, i) => {
          const dang = khoang(ta, DANG[i][0], DANG[i][1], 0.12)
          if (dang > 0) o += mo(dang * (0.65 + 0.35 * S(ta * 10)), hop(X - 114, 64, X + 114, 430, 22, 'none', 'stroke="#e2231a" stroke-width="16"'))
          if (ta > XONG[i]) o += G(X, 350, 0, nay((ta - XONG[i]) / 0.35), tich(4, -6, 54, '#2f9e44')) + toe(X, 350, (ta - XONG[i]) / 0.4, { n: 10, r: 70, d: 40, w: 13, mau: '#2f9e44' })
        })
        if (sang > 0) o += mo(sang, hop(110, 42, 914, 452, 34, 'none', 'stroke="#e2231a" stroke-width="18"'))
        // Bể bơi: nước che nửa dưới.
        if (boi > 0) {
          const y = 896 + 180 * (1 - boi), ph = (ta * 90) % 130
          o += mien(`M-160 ${f(y)}` + 'q32 -26 65 0t65 0'.repeat(10) + `V1080H-160Z`, '#4a9bd4').replace('M-160 ', `M${f(-160 + ph)} `) + net(`M${f(-100 + ph)} ${f(y + 56)}` + 'q32 -22 65 0t65 0m130 0'.repeat(5), '#bfe4f4', 11)
          if (ta > 0.8 && ta < 2.4) for (let i = 0; i < 6; i++) { const u = (ta * 1.7 + i / 6) % 1, s_ = i % 2 ? 1 : -1; o += mo(1 - u, giotNuoc(512 + s_ * (180 + 90 * u + i * 6), y - 20 - 110 * S(PI * u), 0.9)) }
        }
        // Xe đạp: che chân mực.
        if (xe > 0) {
          const banh = (X) => G(X, DAY_XE, ta * 420, 1, cham(0, 0, 78, 'none', 'stroke="#fffdf6" stroke-width="30"') + cham(0, 0, 78, 'none', `stroke="${M.muc}" stroke-width="18"`) + net('M-70 0H70M0 -70V70M-50 -50L50 50M50 -50L-50 50', '#98a2ad', 6))
          const khung = `M388 ${DAY_XE}L452 806H626L664 ${DAY_XE}M452 806L522 ${DAY_XE}L626 806M522 ${DAY_XE}H388M626 806L612 748H668M426 796H486`
          o += G((ta < 3.6 ? -800 : 800) * (1 - xe), 0, 0, 1, banh(388) + banh(664) + net(khung, '#fffdf6', 34) + net(khung, '#d8473c', 20) + G(522, DAY_XE, ta * 420, 1, net('M-36 0H36', '#31414f', 16) + cham(-40, 0, 13, '#31414f') + cham(40, 0, 13, '#31414f')))
        }
        if (chay > 0) o += mo(chay, G(880 - 30 * S(ta * 3), 956, 0, 1, net('M0 0V-190', '#8a5a30', 16) + mien('M6 -190L110 -158L6 -124Z', '#d8473c', VT)))
        tren(mo(h, o))
      }
    },
  })

  /* ================= 致: thư buộc bóng bay qua núi qua sông, tới đúng tay bạn ================= */
  const thu = () => hop(-92, -62, 92, 62, 10, '#fff3d6', 'stroke="#c9a96a" stroke-width="8"') + net('M-86 -56L0 16L86 -56', '#c9a96a', 9) + cham(0, 20, 24, '#c8262b') + hop(46, -52, 80, -16, 2, '#7cc0e4', 'stroke="#fffdf6" stroke-width="5"')
  /* 0.4 mực cầm bóng · 0.9–1.5 buộc thư · 1.9–5.4 bóng bay qua núi, qua sông · 5.4 hạ xuống, bạn đón · 6.0 thư phóng to, đường bay chấm đỏ nháy. */
  const duongBay = (u) => { const A = [372, 440], B = [380, 140], C_ = [690, 80], D_ = [846, 350], v = 1 - u; return [0, 1].map((i) => v * v * v * A[i] + 3 * v * v * u * B[i] + 3 * v * u * u * C_[i] + u * u * u * D_[i]) }
  CANH.致 = canh(8.8, {
    vai: { ban: { ...MUC(848, '', 2.9), rieng: 1, them: ['aomau cam', 'mieng 0 cuoi 3.6 o 5.6 cuoito 8.8'] }, muc: MUC(190, 'mieng 0 cuoi 1.9 o 2.6 cuoi 6.0 cuoito 8.8') },
    dien: [],
    bong: (ta) => { const u = muot((ta - 1.9) / 3.6), P = duongBay(u); return [P[0], P[1] + (ta < 1.9 ? 6 * S(ta * 3) : 10 * S(ta * 2.4) * (1 - len(ta, 5.3, 0.4)))] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.ban, b = vai.ban.m
      hienVai(q, ta, 8.8)
      const [X, Y] = this.bong(ta)
      voi(p, m, 'P', 352, 712, khoang(ta, 0.2, 1.9, 0.25))
      voi(p, m, 'T', 330, 700, khoang(ta, 0.8, 1.5, 0.2))
      p.gx = kep((X - m.x) / 300, -1, 1); p.gy = ta < 1.9 ? -0.2 : -0.8
      if (ta > 2.2 && ta < 4.6) { voi(p, m, 'P', 420 + 40 * S(ta * 9), 640, khoang(ta, 2.2, 4.6, 0.3), 0.6) }
      q.gx = -0.9; q.gy = ta < 5.6 ? -0.8 : -0.4; q.dy -= 22 * xung(ta, 5.0, 5.45) + 24 * (xung(ta, 6.2, 6.6) + xung(ta, 6.7, 7.1))
      haiTua(q, len(ta, 4.9, 0.4), -104, 45)
      if (ta > 5.6) { q.mat = 'vui'; p.mat = 'vui'; haiTua(p, len(ta, 6.0, 0.3), -56, 48); p.dy -= 18 * xung(ta, 6.0, 6.45) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), Mm = x.vai.muc.m, Mb = x.vai.ban.m, bongT = this.bong
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 6.0)
        let s = nen('#cfe9f7') + may(130, 110, 0.8) + may(900, 90, 0.7)
        // Núi ở giữa, sông chảy trước núi, hai bờ cỏ.
        s += mien('M250 880L440 520Q462 484 486 520L680 880Z', '#7ea89c', VT) + mien('M404 588L440 520Q462 484 486 520L522 588L494 572L468 604L440 574Z', '#fffdf6') + mien('M470 880L610 660Q628 636 648 660L790 880Z', '#96bdb0', VT)
        s += hop(-20, 868, 1044, 1060, 0, '#9cc872') + net('M-20 868H1044', '#7ba653', 11)
        s += mien('M440 868C520 920 380 960 350 1060H640C600 980 700 920 580 868Z', '#4a9bd4', VT) + net('M470 910q20 -12 40 0t40 0M420 976q20 -12 40 0t40 0t40 0', '#bfe4f4', 9)
        sau(mo(h, s))
        const [X, Y] = bongT(ta), toi = len(ta, 5.3, 0.4)
        let o = ''
        // Đường thư đã đi: chấm đỏ.
        if (sang > 0) for (let i = 1; i < 12; i++) { const [a, b] = duongBay(i / 13); o += mo(sang, cham(f(a), f(b), 15, '#e2231a', 'stroke="#fffdf6" stroke-width="6"')) }
        const buoc = len(ta, 0.9, 0.55), tx = tron(372, X, buoc), ty = tron(830, Y + 250, buoc)
        const kT = 1 + 0.35 * nay((ta - 5.7) / 0.5) * len(ta, 5.7, 0.1)
        o += mo(len(ta, 0.3, 0.3), net(`M${f(X)} ${f(Y + 108)}Q${f(X + 16 * S(ta * 3))} ${f(Y + 160)} ${f(tx)} ${f(ty - 62 * kT)}`, '#6b5a4a', 7) + G(X, Y, 4 * S(ta * 2), 1, `<ellipse cx="0" cy="0" rx="90" ry="108" fill="#e2463c" stroke="#fffdf6" stroke-width="8"/>` + mien('M-16 120L0 102L16 120Z', '#e2463c') + net('M-52 -40Q-40 -72 -12 -82', '#f7a19a', 15)) + G(tx, ty, ta < 5.4 ? 8 * S(ta * 3.4) * buoc : 0, tron(0.85, 1, buoc) * kT, thu()))
        if (ta > 0.9 && ta < 1.7) o += toe(372, 780, (ta - 1.3) / 0.4, { n: 8, r: 60, d: 34, w: 11, mau: '#e0a82e' })
        o += toe(848, 600, (ta - 5.5) / 0.45, { n: 14, r: 150, d: 46, w: 15, mau: '#f2a81a' })
        if (toi > 0.9 && ta > 6.1) for (let i = 0; i < 3; i++) { const u = ((ta - 6.1) * 0.55 + i / 3) % 1; o += mo(S(PI * u), `<path transform="translate(${f(640 + i * 150 + 12 * S(u * 7))} ${f(470 - u * 160)}) scale(${r2(0.8 + 0.3 * u)})" d="M0 34C-52 0-44-40-22-40C-8-40 0-28 0-20C0-28 8-40 22-40C44-40 52 0 0 34Z" fill="#e2486a" stroke="#fffdf6" stroke-width="7"/>`) }
        tren(mo(h, o))
      }
    },
  })

  /* ================= 著: ra đường là bị vây xin chữ ký, ảnh mực to trên toà nhà ================= */
  const chanDung = () => mien('M0 -190C50 -150 96 -112 88 -76L62 -68C72 0 84 60 108 96H-108C-84 60 -72 0 -62 -68L-88 -76C-96 -112 -50 -150 0 -190Z', M.muc, 'stroke="#fffdf6" stroke-width="10" stroke-linejoin="round"') + cham(-27, -30, 15, M.trang) + cham(27, -30, 15, M.trang) + net('M-24 8Q0 30 24 8', M.trang, 10) + sao5(-126, -110, 34) + sao5(130, -130, 42) + sao5(136, 40, 28) + sao5(-134, 40, 26)
  const soTay = () => hop(-46, -60, 46, 60, 8, '#fffdf6', 'stroke="#3f7fb8" stroke-width="9"') + net('M-26 -30H26M-26 -8H26M-26 14H6', '#bcd3e0', 8)
  const mayAnh = () => hop(-52, -30, 52, 40, 12, '#31414f', VT) + hop(-22, -48, 22, -28, 6, '#31414f') + cham(0, 6, 25, '#bfe4f4', 'stroke="#fffdf6" stroke-width="7"') + cham(34, -16, 7, '#ffd84a')
  const FAN = [[132, 1.1, 2.4, 'cam', -180], [306, 1.35, 2.0, 'ngoc', -120], [722, 1.6, 2.0, 'tia', 1150], [892, 1.25, 2.4, 'hong', 1200]]
  /* 0.4 mực bước ra phố, ảnh mực to trên nhà · 1.1–2.4 người hâm mộ ùa tới · 2.6–5.6 mực ký hai cuốn sổ, đèn flash · 4.2 khung ảnh nháy đỏ. */
  CANH.著 = canh(8.4, {
    vai: { f1: { ai: 'muctinh', x: 132, y: 978, lon: 2.4, rieng: 1, them: ['aomau cam', 'mieng 0 cuoito 8.4'] }, f4: { ai: 'muctinh', x: 892, y: 978, lon: 2.4, rieng: 1, them: ['aomau tia', 'mieng 0 o 3.0 cuoito 8.4'] }, muc: MUC(512, 'mieng 0 cuoi 1.6 o 2.6 cuoi 4.2 cuoito 8.4'), f2: { ai: 'muctinh', x: 290, y: 986, lon: 2.1, rieng: 1, them: ['aomau ngoc', 'mieng 0 o 3.2 cuoito 8.4'] }, f3: { ai: 'muctinh', x: 738, y: 986, lon: 2.1, rieng: 1, them: ['aomau cam', 'mieng 0 cuoito 4.0 o 5.0 cuoito 8.4'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      ;['f1', 'f2', 'f3', 'f4'].forEach((k, i) => {
        const q = the[k], b = vai[k].m, [X, t, , , tu] = FAN[[0, 1, 2, 3][i]], u = muot((ta - t) / 0.8)
        hienVai(q, ta, 8.4, t)
        b.x = tron(X + (X < 512 ? -150 : 150), X, u)
        q.dy -= 14 * Math.abs(S(ta * 12)) * (u > 0 && u < 1 ? 1 : 0) + 18 * Math.max(0, S(ta * 7 + i * 1.7)) * len(ta, t + 0.9, 0.3)
        q.gx = X < 512 ? 0.9 : -0.9; q.gy = -0.4; if (ta > 4.0) q.mat = 'vui'
        const s = X < 512 ? 1 : -1
        voi(q, b, s > 0 ? 'P' : 'T', b.x + s * 84, 978 - 170, len(ta, t + 0.6, 0.3), 0.6)
      })
      const ky = khoang(ta, 2.7, 4.1, 0.3), ky2 = khoang(ta, 4.2, 5.6, 0.3)
      voi(p, m, 'P', 668 + 18 * S(ta * 16), 806 + 8 * C(ta * 16), ky)
      voi(p, m, 'T', 356 + 18 * S(ta * 16), 806 + 8 * C(ta * 16), ky2)
      p.gx = ta < 1.2 ? 0 : ta < 2.4 ? S(ta * 5) : ta < 4.1 ? 0.8 : ta < 5.6 ? -0.8 : 0; p.gy = ta > 2.7 && ta < 5.6 ? 0.5 : -0.1
      p.dy -= 26 * xung(ta, 2.0, 2.4)
      if (ta > 5.8) { p.mat = 'vui'; haiTua(p, len(ta, 5.8, 0.3), -76, 50) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), M_ = ['f1', 'f2', 'f3', 'f4'].map((k) => x.vai[k].m), Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 4.2)
        let s = nen('#cfe3f2') + hop(-20, 420, 180, 940, 10, '#b7c9dd') + hop(850, 360, 1044, 940, 10, '#b7c9dd') + san(950, '#c9bda6', '#9c8f76')
        s += hop(196, 26, 828, 950, 22, '#8a9fbe', VT) + [0, 1, 2].map((i) => [0, 1, 2, 3, 4].map((j) => hop(236 + j * 118, 570 + i * 100, 300 + j * 118, 636 + i * 100, 8, '#dce8f6')).join('')).join('')
        s += hop(244, 58, 780, 508, 20, '#ffd84a', VT) + hop(268, 82, 756, 484, 12, '#f08a5c') + G(512, 310, 0, 1 + 0.025 * S(ta * 2.4), chanDung())
        sau(mo(h, s))
        let o = ''
        if (sang > 0) o += mo(sang, hop(244, 58, 780, 508, 20, 'none', 'stroke="#e2231a" stroke-width="24"'))
        // Sổ xin chữ ký và máy ảnh ở chót tua người hâm mộ.
        ;[0, 1, 2, 3].forEach((i) => {
          const [X, t] = FAN[i], q = the['f' + (i + 1)], m = M_[i], s_ = X < 512 ? 1 : -1
          if (ta < t + 0.3) return
          const [a, b] = m.raSan(q, q.tay[s_ > 0 ? 'P' : 'T'].c), may_ = i === 0 || i === 3
          o += mo(len(ta, t + 0.3, 0.3) * tanCuoi(ta, 8.4), G(a, b - (may_ ? 20 : 6), may_ ? -6 * s_ : 8 * s_, 1, may_ ? mayAnh() : soTay()))
          // Chữ ký nguệch ngoạc hiện dần trên sổ.
          if (!may_) { const u = len(ta, i === 2 ? 3.0 : 4.5, 0.9); if (u > 0) o += `<path d="M${f(a - 28)} ${f(b + 24)}q10 -30 20 -6t18 -4t18 -10" fill="none" stroke="#31414f" stroke-width="7" stroke-linecap="round" stroke-dasharray="120" stroke-dashoffset="${f(120 * (1 - u))}" opacity="${r2(tanCuoi(ta, 8.4))}"/>` }
          else for (const tf of [2.5, 3.6, 4.9, 6.2, 7.0]) { const d = (ta - tf - (i ? 0.35 : 0)) / 0.3; if (d > 0 && d < 1) o += mo(1 - d, sao5(a + s_ * 20, b - 60, 76 * S(PI * Math.min(1, d * 1.6)) + 8, '#fffdf6')) + toe(a + s_ * 20, b - 60, d, { n: 8, r: 70, d: 40, w: 12, mau: '#fffdf6' }) }
        })
        const [a, b] = Mm.raSan(the.muc, the.muc.tay.P.c), [c, d] = Mm.raSan(the.muc, the.muc.tay.T.c)
        const but = (X, Y) => G(X, Y, 30, 1, net('M0 6L0 -62', '#fffdf6', 24) + net('M0 6L0 -62', '#d8473c', 14) + net('M0 8v8', M.muc, 8))
        if (ta > 2.7 && ta < 4.2) o += but(a, b); if (ta > 4.3 && ta < 5.7) o += but(c, d)
        tren(mo(h, o))
      }
    },
  })

  /* ================= 倡: một con nhặt trước, con thứ hai theo, rồi cả bãi ================= */
  const chai = () => hop(-20, -44, 20, 30, 12, '#7fc27c', 'stroke="#fffdf6" stroke-width="6"') + hop(-9, -68, 9, -40, 4, '#7fc27c', 'stroke="#fffdf6" stroke-width="5"') + hop(-20, -18, 20, 8, 0, '#fffdf6')
  const lonB = () => hop(-24, -34, 24, 34, 8, '#d8473c', 'stroke="#fffdf6" stroke-width="6"') + net('M-18 -22H18', '#c3c9d1', 8) + net('M-14 6q14 -14 28 0', '#fffdf6', 7)
  const tui = () => mien('M-36 30C-48 -10 -30 -30 -14 -30L-20 -52L0 -36L20 -52L14 -30C30 -30 48 -10 36 30Z', '#e8ecf1', 'stroke="#98a2ad" stroke-width="7" stroke-linejoin="round"')
  const giay = () => mien(goc([[-34, -6, 6], [-12, -34, 6], [16, -26, 6], [36, -2, 6], [22, 26, 6], [-8, 18, 6], [-28, 30, 6]]), '#fffdf6', 'stroke="#98a2ad" stroke-width="7" stroke-linejoin="round"') + net('M-10 -26L4 -2L-16 12M4 -2L28 4', '#c3c9d1', 6)
  const THUNG = [662, 800]
  /* [hình, x, y, góc, giây được nhặt] */
  const RAC = [[chai, 560, 962, 76, 1.2], [lonB, 330, 970, -68, 2.6], [tui, 90, 966, 0, 2.9], [giay, 610, 990, 20, 3.4], [chai, 850, 968, -80, 4.1], [lonB, 960, 984, 62, 4.5], [giay, 230, 992, -14, 4.3], [tui, 760, 990, 10, 4.9], [chai, 36, 996, 94, 4.8], [lonB, 700, 958, 80, 5.3]]
  /* 0.4 bãi đầy rác · 1.0 con đầu cúi nhặt trước, số 1 đỏ to · 2.4 con thứ hai theo (số 2) · 3.8 cả bãi cùng nhặt · 5.9 bãi sạch, số 1 nháy đỏ. */
  CANH.倡 = canh(8.6, {
    vai: { b2: { ai: 'muctinh', x: 142, y: 978, lon: 2.25, rieng: 1, them: ['mieng 0 o 2.4 cuoi 5.9 cuoito 8.6'] }, b3: { ai: 'muctinh', x: 786, y: 972, lon: 2.1, rieng: 1, them: ['mieng 0 o 3.8 cuoi 5.9 cuoito 8.6'] }, b4: { ai: 'muctinh', x: 930, y: 990, lon: 1.8, rieng: 1, them: ['mieng 0 cuoi 5.9 cuoito 8.6'] }, muc: { ai: 'muctinh', x: 434, y: 978, lon: 3.65, them: ['aomau son', 'mieng 0 cuoi 0.8 o 1.6 cuoi 5.9 cuoito 8.6'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const cui = (q, b, t, s) => { const u = khoang(ta, t - 0.3, t + 0.2, 0.18); if (u <= 0) return; q.rot += s * 18 * u; q.q += 0.16 * u; voi(q, b, s > 0 ? 'P' : 'T', b.x + s * 40 * b.s, 960, u) }
      cui(p, m, 1.2, 1); cui(p, m, 2.6, -1); cui(p, m, 3.6, 1); cui(p, m, 4.6, -1)
      ;[['b2', 2.3, [2.9, 4.3, 5.0], -1], ['b3', 3.5, [4.1, 4.9, 5.3], 1], ['b4', 3.9, [4.5, 5.2], 1]].forEach(([k, vao, ds, s]) => {
        const q = the[k], b = vai[k].m; hienVai(q, ta, 8.6, vao); ds.forEach((t, i) => cui(q, b, t, i % 2 ? -s : s))
        q.gx = k === 'b2' ? 0.8 : -0.8; q.dy -= 20 * xung(ta, vao + 0.1, vao + 0.5); if (ta > 5.9) { q.mat = 'vui'; q.dy -= 16 * xung(ta, 6.1, 6.55); haiTua(q, len(ta, 6.0, 0.3), -60) }
      })
      p.gx = ta < 2.2 ? 0.6 : ta < 2.8 ? -0.8 : 0; p.gy = ta < 5.9 ? 0.5 : -0.2
      if (ta > 5.9) { p.mat = 'vui'; haiTua(p, len(ta, 6.0, 0.3), -66, 50); p.dy -= 24 * (xung(ta, 6.1, 6.55) + xung(ta, 6.65, 7.1)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 6.0)
        let s = nen('#bfe4f4') + cham(880, 120, 66, '#ffe07a') + may(180, 140, 0.9) + hop(-20, 420, 1044, 720, 0, '#4a9bd4') + net('M80 500q30 -20 60 0t60 0M700 580q30 -20 60 0t60 0M300 640q30 -20 60 0t60 0', '#bfe4f4', 10)
        s += mien('M-20 720Q200 690 420 724Q700 756 1044 700V1060H-20Z', '#f2d79a') + net('M-20 720Q200 690 420 724Q700 756 1044 700', '#fffdf6', 16)
        const [tx, ty] = THUNG
        s += bong(tx, 938, 80, 0.25) + mien(`M${tx - 66} ${ty}H${tx + 66}L${tx + 52} 934H${tx - 52}Z`, '#2f8a5f', VT) + hop(tx - 76, ty - 22, tx + 76, ty + 6, 8, '#3aa574', VT) + net(`M${tx - 28} ${ty + 30}L${tx - 22} 912M${tx + 28} ${ty + 30}L${tx + 22} 912`, '#fffdf6', 10)
        sau(mo(h, s))
        let o = ''
        for (const [ve, X0, Y0, g, t] of RAC) {
          const u = kep((ta - t) / 0.55); if (u >= 1) continue
          o += G(tron(X0, tx, u), tron(Y0, ty - 16, u) - 220 * S(u * PI), g + 300 * u, 1 - 0.3 * u, ve())
        }
        if (ta > 6.0) o += lapLanh([[90, 940, 40], [330, 980, 34], [600, 960, 44], [880, 980, 36], [740, 1000, 28]], ta, len(ta, 6.0, 0.3))
        // Số thứ tự người nhặt: con đầu tiên to và đỏ.
        o += G(434, 478, 0, nay((ta - 1.3) / 0.4) * (1 + 0.12 * xung(ta, 6.0, 6.5)), cham(0, 0, 66, sang > 0 && sang < 0.5 ? '#f08a5c' : '#e2231a', 'stroke="#fffdf6" stroke-width="12"') + so(0, 0, 1, 94, '#fffdf6'))
        o += toe(434, 478, (ta - 1.3) / 0.45, { n: 12, r: 84, d: 44, w: 14, mau: '#e2231a' }) + toe(434, 478, (ta - 6.0) / 0.45, { n: 14, r: 90, d: 60, w: 15, mau: '#e2231a' })
        o += G(142, 650, 0, nay((ta - 2.8) / 0.4), cham(0, 0, 40, '#3f7fb8', 'stroke="#fffdf6" stroke-width="9"') + so(0, 0, 2, 56, '#fffdf6'))
        tren(mo(h, o))
      }
    },
  })

  /* ================= 乏: kim xăng về vạch cuối, xe khựng, bình dự trữ dốc ngược rỗng không ================= */
  const binh = () => net('M-52 -104H20', '#fffdf6', 40) + net('M-52 -104H20', '#c8362d', 22) + mien('M44 -92L62 -128H96L88 -88Z', '#c8362d', VT) + mien(goc([[-96, -92, 18], [96, -92, 18], [96, 96, 22], [-96, 96, 22]]), '#e2463c', VT) + net('M-58 -52L58 58M58 -52L-58 58', '#c8362d', 16)
  /* 0.5–2.5 xe chạy, kim tụt · 2.6 xe khựng, xì khói · 3.0–3.6 mực nhấc bình lên đầu · 3.8–5.0 dốc lắc, không một giọt, chỉ con ngài bay ra · 5.2 kim và vạch cuối nháy đỏ. */
  CANH.乏 = canh(8.6, {
    vai: { xe: { ai: 'xelam', x: 748, y: 952, lon: 2.55, rieng: 1 }, muc: MUC(262, 'mieng 0 cuoi 2.6 ha 3.3 ngang 3.8 o 4.8 ngang 8.6') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.xe
      hienVai(q, ta, 8.6)
      const chay = 1 - len(ta, 2.4, 0.25)
      q.dy -= 3 * Math.abs(S(ta * 16)) * chay; q.rot += 7 * rung(ta, 2.6, 20, 4); q.dx += 6 * rung(ta, 2.6, 24, 4)
      p.gx = ta < 2.9 ? 0.9 : 0; p.gy = ta < 2.6 ? 0 : ta < 3.0 ? 0.2 : -0.9
      p.dy -= 20 * xung(ta, 2.65, 3.0)
      if (ta > 3.0) anTay(p)
      if (ta > 3.6 && ta < 5.0) { p.rot += 4 * S(ta * 20) * khoang(ta, 3.8, 4.9, 0.15) }
      if (ta > 5.2) { p.mat = 'ngu'; p.q += 0.09 * len(ta, 5.2, 0.4) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x), Xm = x.vai.xe.m, Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 5.2), p = the.muc
        let s = nen('#f8e3c2') + mien('M-20 700Q220 610 450 700Q760 600 1044 690V900H-20Z', '#e8c690') + hop(-20, 880, 1044, 1060, 0, '#6f7782') + net('M-20 880H1044', '#565d67', 12)
        const lan = ta < 2.6 ? ta * 420 : 1092
        s += Array.from({ length: 7 }, (_, i) => { const X = 1100 - ((lan + i * 180) % 1260); return net(`M${f(X)} 1000h90`, '#fffdf6', 16) }).join('')
        // Đồng hồ xăng to.
        const cx = 648, cy = 300, R = 214, P = (g, r) => [cx + r * S((g * PI) / 180), cy - r * C((g * PI) / 180)]
        s += mien(`M${cx - R - 30} ${cy + 62}V${cy}A${R + 30} ${R + 30} 0 0 1 ${cx + R + 30} ${cy}V${cy + 62}Z`, '#31414f', VT) + mien(`M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}Z`, '#fffdf6')
        const [a, b] = P(-90, R - 34), [c, d] = P(-55, R - 34)
        s += net(`M${f(a)} ${f(b - 24)}A${R - 34} ${R - 34} 0 0 1 ${f(c)} ${f(d)}`, '#e2231a', 36)
        for (let i = 0; i <= 8; i++) { const g = -86 + i * 21.5, [u, v] = P(g, R - 8), [w, z] = P(g, R - (i % 4 ? 30 : 56)); s += net(`M${f(u)} ${f(v)}L${f(w)} ${f(z)}`, M.muc, i % 4 ? 7 : 13) }
        // Hình cây xăng.
        s += G(cx, cy - 92, 0, 1, hop(-36, -42, 16, 40, 8, '#31414f') + hop(-26, -30, 6, -6, 3, '#fffdf6') + net('M16 -10q22 0 22 22t18 10V-18l-18 -20', '#31414f', 9) + hop(-46, 38, 26, 52, 4, '#31414f'))
        const gk = tron(66, -84, muot((ta - 0.4) / 2.2)) + (ta > 2.6 ? 4 * rung(ta, 2.6, 22, 3) : 0), [kx, ky] = P(gk, R - 40)
        if (sang > 0) { const [u, v] = P(-86, R - 8), [w, z] = P(-86, R - 66); s += mo(sang, net(`M${f(u)} ${f(v)}L${f(w)} ${f(z)}`, '#e2231a', 30) + mien(`M${cx - R - 30} ${cy + 62}V${cy}A${R + 30} ${R + 30} 0 0 1 ${cx + R + 30} ${cy}V${cy + 62}Z`, 'none', 'stroke="#e2231a" stroke-width="18"')) }
        s += net(`M${cx} ${cy}L${f(kx)} ${f(ky)}`, '#fffdf6', 34) + net(`M${cx} ${cy}L${f(kx)} ${f(ky)}`, '#d93025', 20) + cham(cx, cy, 32, M.muc) + cham(cx, cy, 11, '#fffdf6')
        sau(mo(h, s))
        const q = the.xe, m = Xm; anMat(m)
        let o = theo(m, q, mat2(3, -43, 13.5, 10, { gx: -0.7, gy: ta < 2.6 ? 0.2 : -0.6, kieu: ta > 5.2 ? 'nham' : chop(ta, 0.6) }) + net(ta < 2.6 ? 'M-5-28q8 7 16 0' : 'M-5-24q8-7 16 0', M.muc, 3.5))
        for (let i = 0; i < 4; i++) { const u = (ta - 2.6 - i * 0.18) / 1.0; if (u > 0 && u < 1) o += mo(1 - u, cham(f(940 + 40 * u), f(910 - 110 * u - i * 8), f(18 + 34 * u), '#c3c9d1', 'stroke="#fffdf6" stroke-width="6"')) }
        // Bình dự trữ: đặt trên đường, rồi được nhấc lên đầu và dốc ngược.
        const u = muot((ta - 3.0) / 0.6), lac = 14 * S(ta * 20) * khoang(ta, 3.8, 4.9, 0.15), [mx] = Mm.raSan(p, [0, -106])
        const BX = tron(84, mx, u), BY = tron(886, 446, u) - 60 * S(u * PI)
        o += bong(84, 978, 80 * (1 - u), 0.25)
        tren(mo(h, o))
        // Hai tua đỡ hai bên bình.
        ;[-1, 1].forEach((b_, i) => {
          if (ta <= 3.0) return T[i](Mm, p, [0, 0], [0, 0], [0, 0], 0)
          const C_ = Mm.vaoRieng(p, [BX + b_ * 92, BY + 40]), k = len(ta, 3.0, 0.3)
          T[i](Mm, p, [22 * b_, -26], [tron(46 * b_, 74 * b_, k), tron(-30, -40, k)], [tron(42 * b_, C_[0], k), tron(-10, C_[1], k)], h)
        })
        let v = mo(len(ta, 0.3, 0.3), G(BX, BY, 180 * u + lac, 1, binh()))
        // Không một giọt: chỉ một con ngài bay ra.
        if (ta > 4.2) { const d = (ta - 4.2) / 2.2, X = BX + 60 + 250 * Math.min(1, d) + 26 * S(ta * 7), Y = BY + 110 - 190 * Math.min(1, d) + 20 * S(ta * 11); v += mo(len(ta, 4.2, 0.2) * (1 - len(ta, 6.6, 0.4)), G(X, Y, 16 * S(ta * 9), 0.8, buom(Math.abs(S(ta * 18)), '#a8a096'))) }
        o_(mo(h, v))
      }
    },
  })

  /* ================= 纲: kéo đúng một sợi dây cái, cả tấm lưới gom lại ================= */
  const CA = [[0.2, 0.4], [0.45, 0.72], [0.62, 0.3], [0.8, 0.6], [0.36, 0.2]]
  const ca = (mau, kieu) => mien('M-48 0C-24 -34 22 -32 40 -6L66 -28V28L40 6C22 32 -24 34 -48 0Z', mau, 'stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"') + mat2(-22, -6, 0, 10, { kieu })
  /* 0.6 lưới trải rộng trên biển · 1.6 mực nắm dây cái (nháy đỏ) · 2.2, 3.0, 3.8 giật ba cái, lưới gom dần · 4.6 cả mẻ lưới nhấc lên giữa khung, cá nhảy. */
  CANH.纲 = canh(8.8, {
    vai: { muc: { ai: 'muctinh', x: 196, y: 866, lon: 3.6, them: ['mieng 0 cuoi 1.6 ngang 2.1 o 2.5 ngang 2.9 o 3.3 ngang 3.7 o 4.2 cuoi 4.8 cuoito 8.8'] } },
    dat: 866,
    dien: [],
    keo: (ta) => (muot((ta - 2.2) / 0.45) + muot((ta - 3.0) / 0.45) + muot((ta - 3.8) / 0.45)) / 3,
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, k = this.keo(ta)
      p.gx = 0.9; p.gy = 0.3
      for (const t of [2.2, 3.0, 3.8]) { const u = xung(ta, t, t + 0.6); p.rot -= 15 * u; p.q += 0.14 * xung(ta, t - 0.15, t + 0.2) }
      if (ta > 1.3) p.tay.P = { c: [16, -38], k: 0.1, dai: 1, nghi: false }
      if (ta > 4.8) { p.mat = 'vui'; p.gy = -0.4; p.dy -= 20 * (xung(ta, 5.0, 5.45) + xung(ta, 5.55, 6.0)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), luoi = lop(x), T = [null, tay2(x)], tren = lop(x), Mm = x.vai.muc.m, keoT = this.keo
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, k = keoT(ta), sang = nhay(ta, 1.5), nhac = muot((ta - 4.5) / 0.7)
        let s = nen('#cfe9f7') + cham(860, 150, 74, '#ffe07a') + may(200, 150, 0.9) + may(560, 260, 0.7)
        s += hop(-20, 470, 1044, 1060, 0, '#4a9bd4') + [0, 1, 2, 3, 4].map((i) => net(`M${f(-200 + ((ta * 26 + i * 70) % 190))} ${530 + i * 108}` + 'q32 -20 65 0t65 0m190 0'.repeat(5), '#7cbbe4', 11)).join('')
        s += hop(20, 850, 56, 1060, 6, '#8a5a30') + hop(290, 850, 326, 1060, 6, '#8a5a30') + hop(-20, 856, 362, 906, 10, '#c58a4c', VT) + net('M-20 880H350', '#a86c38', 8)
        sau(mo(h, s))
        // Mỗi mắt lưới đi từ chỗ trải rộng về chỗ trong túi.
        const diem = (u, v) => {
          const phang = [tron(470, 990, u) - 40 * v + 60 * v * u * 0.2, tron(610, 920, v) + 14 * S(u * 6 + ta * 3 + v * 4)]
          const rong = 250 * S(PI * (0.08 + 0.78 * v)), tui_ = [640 + (u - 0.5) * 2 * rong, tron(tron(640, 480, nhac), tron(930, 790, nhac), v) + 46 * S(PI * u) * v]
          return [tron(phang[0], tui_[0], k), tron(phang[1], tui_[1], k)]
        }
        const duong = (n, F) => Array.from({ length: n + 1 }, (_, i) => F(i / n).map(f).join(' ')).join('L')
        let w = ''
        if (k > 0.5) w += mo((k - 0.5) * 1.4, `<path d="M${duong(12, (u) => diem(u, 0))}L${duong(8, (v) => diem(1, v))}L${duong(12, (u) => diem(1 - u, 1))}L${duong(8, (v) => diem(0, 1 - v))}Z" fill="#e8d7ae"/>`)
        // Cá trong lưới.
        CA.forEach(([u, v], i) => { const [X, Y] = diem(u, v), nhay_ = ta > 4.9 ? 26 * Math.max(0, S(ta * 6 + i * 2)) : 0; w += G(X, Y - nhay_, (i % 2 ? 14 : -14) * (1 + S(ta * 4 + i)), 0.95, G(0, 0, 0, i % 2 ? -1 : 1, ca(['#f08a24', '#e2463c', '#ffd23f', '#8a55c9', '#f08a24'][i], ta > 4.9 ? 'vui' : chop(ta, i)), 1)) })
        const day_ = (d) => net(d, '#fffdf6', 11) + net(d, '#31507a', 6)
        for (let j = 0; j <= 5; j++) w += day_('M' + duong(10, (u) => diem(u, j / 5)))
        for (let i = 0; i <= 8; i++) w += day_('M' + duong(6, (v) => diem(i / 8, v)))
        luoi(mo(h * len(ta, 0.3, 0.4), w))
        // Dây cái: chạy từ tua mực qua mép trên tấm lưới. Chỉ mình nó nháy đỏ.
        const tayX = tron(tron(392, 318, k), 372, nhac), tayY = tron(712, 726, k)
        const cai = `M${f(tayX)} ${f(tayY)}L` + duong(14, (u) => diem(u, 0))
        let o = mo(len(ta, 0.3, 0.4), net(cai, '#fffdf6', 36) + net(cai, sang > 0.5 ? '#e2231a' : '#c98a55', 23))
        for (let i = 0; i <= 6; i++) { const [X, Y] = diem(i / 6, 0); o += mo(len(ta, 0.3, 0.4), cham(f(X), f(Y), 19, '#ffd23f', 'stroke="#fffdf6" stroke-width="6"')) }
        if (nhac > 0) o += toe(640, 640, (ta - 4.8) / 0.5, { n: 16, r: 270, d: 56, w: 15, mau: '#fffdf6' })
        o += toe(tayX, tayY, (ta - 1.5) / 0.45, { n: 10, r: 60, d: 40, w: 13, mau: '#e2231a' })
        tren(mo(h, o))
        // Hai tua nắm đầu dây.
        ;[1].forEach((i) => {
          if (ta <= 1.3) return T[i](Mm, p, [0, 0], [0, 0], [0, 0], 0)
          const C_ = Mm.vaoRieng(p, [tayX + (i ? 26 : -16), tayY + (i ? 2 : 14)]), g = len(ta, 1.3, 0.3), b = i ? 1 : -1
          T[i](Mm, p, [22 * b, -26], [tron(46 * b, i ? 40 : -6, g), tron(-30, i ? -16 : -4, g)], [tron(42 * b, C_[0], g), tron(-10, C_[1], g)], h)
        })
      }
    },
  })

  /* ================= 搞: chạy ngược chạy xuôi trong bếp bừa bộn, cuối cùng bưng ra một món ================= */
  const noiCoMat = (kieu) => hop(-92, -108, 92, 0, 26, '#5e6773', VT) + net('M-92 -78H-122M92 -78H122', '#5e6773', 24) + mat2(0, -62, 30, 18, { kieu }) + net('M-18 -26Q0 -12 18 -26', M.trang, 9)
  const banhKem = () => `<ellipse cx="0" cy="0" rx="190" ry="34" fill="#fffdf6" stroke="#3f7fb8" stroke-width="10"/>` + hop(-132, -112, 132, -4, 18, '#f7d28a', VT) + hop(-132, -70, 132, -50, 0, '#e2463c') + mien('M-132 -112Q-132 -140 -100 -140H100Q132 -140 132 -112V-92Q110 -66 90 -92Q68 -60 44 -92Q22 -72 0 -92Q-22 -58 -46 -92Q-68 -72 -90 -92Q-112 -64 -132 -92Z', '#f7a8bc', VT) + [-72, 0, 72].map((X) => cham(X, -148, 22, '#e2463c', 'stroke="#fffdf6" stroke-width="6"')).join('')
  const bot = (x, y, k) => (k <= 0.02 || k >= 1 ? '' : mo(1 - k, [[-40, 0, 40], [6, -26, 52], [46, 4, 36]].map(([a, b, r]) => cham(f(x + a * (1 + k)), f(y + b * (1 + k) - 40 * k), f(r * (0.5 + k)), '#fffdf6')).join('')))
  /* 0.5–4.8 chạy qua chạy lại: bột bay 1.4, 2.6, 3.8; nồi nhảy; mặt dính bột · 5.0 ra giữa · 5.4–6.0 đội bánh lên đầu bưng ra · 6.4 bánh nháy đỏ. */
  const CHAY_X = [[0, 512], [0.5, 512], [1.2, 250], [2.3, 760], [3.4, 260], [4.3, 740], [5.1, 512], [10, 512]]
  CANH.搞 = canh(8.8, {
    vai: { muc: MUC(512, 'mieng 0 cuoi 0.6 o 1.6 ha 2.4 o 3.2 ha 4.2 o 5.0 ngang 5.6 cuoito 8.8') },
    dien: [],
    cx: (ta) => { let i = 1; while (i < CHAY_X.length - 1 && ta > CHAY_X[i][0]) i++; const [a, A] = CHAY_X[i - 1], [b, B] = CHAY_X[i]; return tron(A, B, muot((ta - a) / (b - a))) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, X = this.cx(ta), v = X - this.cx(ta - 0.05)
      m.x = X
      const chay = khoang(ta, 0.5, 5.1, 0.2)
      chanChay(p, ta * 2.8, chay)
      p.dy -= 14 * Math.abs(S(ta * 9)) * chay; p.rot += kep(v * 1.2, -12, 12) * chay; p.gx = kep(v, -1, 1)
      for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 48, -62 - 24 * S(ta * 11 + (s > 0 ? PI : 0))], k: 0.6, nghi: false }, chay)
      if (ta > 1.4 && ta < 5.2 && ((ta - 1.4) % 1.2) < 0.4) p.mat = 'chat'
      if (ta > 5.3) anTay(p)
      if (ta > 6.0) { p.mat = 'vui'; p.dy -= 12 * (xung(ta, 6.2, 6.6) + xung(ta, 6.7, 7.1)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ban = lop(x), T = [tay2(x), tay2(x)], tren = lop(x), Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, sang = nhay(ta, 6.4)
        let s = nen('#d9efe8') + [1, 2, 3, 4, 5].map((i) => net(`M-20 ${i * 120}H1044`, '#c4e4da', 8)).join('') + [1, 2, 3, 4, 5, 6, 7].map((i) => net(`M${i * 130} -20V640`, '#c4e4da', 8)).join('') + san(950, '#c08a55', '#8a5a30')
        s += hop(70, 190, 400, 220, 8, '#a86c38', VT) + [[120, '#f08a5c'], [210, '#ffd23f'], [300, '#7fc27c']].map(([X, c]) => hop(X - 34, 110, X + 34, 190, 16, c, VT) + hop(X - 26, 94, X + 26, 112, 6, '#8a5a30')).join('')
        s += hop(-20, 680, 1044, 720, 10, '#d9a15f', VT) + hop(-20, 720, 1044, 952, 0, '#a8673a') + [0, 1, 2, 3].map((i) => hop(30 + i * 260, 750, 240 + i * 260, 920, 12, '#915529')).join('')
        sau(mo(h, s))
        const loan = khoang(ta, 0.6, 5.3, 0.3)
        let o = ''
        // Nồi nhảy trên bếp.
        const nhay_ = Math.abs(S(ta * 6)) * loan, ny = 678 - 90 * nhay_
        o += G(790, ny, 12 * S(ta * 9) * loan, 1, noiCoMat(ta > 6.4 ? 'vui' : loan > 0.5 ? 'tron' : chop(ta, 1))) + G(790, ny - 126 - 70 * nhay_, 24 * S(ta * 8) * loan, 1, hop(-100, -12, 100, 16, 12, '#8d95a1', VT) + cham(0, -24, 20, '#31414f'))
        // Túi bột, chảo, muỗng bay.
        o += G(190, 680, -20 * khoang(ta, 1.3, 5.3, 0.2), 1, mien('M-70 0L-60 -130L-30 -150L0 -134L34 -152L62 -128L72 0Z', '#f2e2c4', VT) + cham(0, -66, 30, '#fffdf6'))
        for (const [t, X] of [[1.4, 220], [2.6, 600], [3.8, 330]]) o += bot(X, 620, (ta - t) / 0.9)
        ;[[1.0, 120, 560, 0], [2.0, 620, 300, 1], [3.0, 330, 420, 2], [3.6, 900, 380, 0], [4.1, 500, 200, 1]].forEach(([t, X, Y, kieu]) => {
          const u = (ta - t) / 1.3; if (u <= 0 || u >= 1) return
          const ve = kieu === 0 ? net('M0 0V80', '#8a5a30', 18) + `<ellipse cx="0" cy="-12" rx="26" ry="34" fill="#c58a4c" stroke="#fffdf6" stroke-width="6"/>` : kieu === 1 ? `<ellipse cx="0" cy="0" rx="30" ry="40" fill="#fffdf6" stroke="#c9a96a" stroke-width="8"/>` : cham(0, 0, 40, '#e2463c', 'stroke="#fffdf6" stroke-width="7"') + net('M-8 -38q8 -14 22 -12', '#3f7f3c', 11)
          o += G(X + (u - 0.5) * 200, Y - 200 * S(u * PI) + 100 * u, 500 * u, 1, ve)
        })
        ban(mo(h, o))
        // Vệt bột dính trên mình mực (tránh mắt miệng).
        let v = theo(Mm, p, [[1.5, -11, -88, 1], [2.7, 17, -78, 0.8], [3.9, -21, -36, 0.9]].map(([t, a, b, k]) => (ta > t ? G(a, b, 0, k * nay((ta - t) / 0.3), mo(0.92, mien('M-7 1Q-8-5-2-4Q0-9 4-5Q10-5 7 0Q10 5 3 4Q1 8-3 4Q-9 6-7 1Z', '#fffdf6')) + cham(9, 6, 1.8, '#fffdf6') + cham(-8, -7, 1.3, '#fffdf6')) : '')).join(''))
        // Đội món bánh lên đầu, hai tua giữ hai mép đĩa.
        const u = muot((ta - 5.3) / 0.6), [mx, my] = Mm.raSan(p, [0, -116]), PX = tron(512, mx, u), PY = tron(668, my, u) - 130 * S(u * PI)
        if (ta > 5.25) v += mo(len(ta, 5.25, 0.2), G(PX, PY, 0, tron(0.6, 1, u), banhKem()))
        if (sang > 0) v += mo(sang, `<ellipse cx="${f(PX)}" cy="${f(PY - 74)}" rx="224" ry="126" fill="none" stroke="#e2231a" stroke-width="17"/>`)
        v += toe(PX, PY - 80, (ta - 6.0) / 0.5, { n: 16, r: 250, d: 56, w: 15, mau: '#f2a81a' })
        tren(mo(h, v))
        ;[-1, 1].forEach((b_, i) => {
          if (ta <= 5.3) return T[i](Mm, p, [0, 0], [0, 0], [0, 0], 0)
          const C_ = Mm.vaoRieng(p, [PX + b_ * 150, PY + 26]), k = len(ta, 5.3, 0.35)
          T[i](Mm, p, [22 * b_, -26], [tron(46 * b_, 76 * b_, k), tron(-30, -42, k)], [tron(42 * b_, C_[0], k), tron(-10, C_[1], k)], h)
        })
      }
    },
  })
}
