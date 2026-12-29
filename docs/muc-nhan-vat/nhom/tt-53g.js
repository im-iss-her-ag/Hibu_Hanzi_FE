/* CHỮ TRỪU TƯỢNG · 53. Khái niệm trừu tượng   (giao-viec-23.md)
   Mẻ 7: 承 措 纷 附 阶 括 料 临 趋 趣. */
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
  const may = (X, Y, k) => G(X, Y, 0, k, mien('M-90 24Q-120 22-108-4Q-98-24-70-18Q-58-58-14-48Q22-74 50-40Q90-48 96-12Q128-4 112 18Q104 28 84 24Z', '#fffdf6'))
  const lapLanh = (ds, t, u = 1) => ds.map(([x, y, r], i) => { const k = r * u * Math.max(0, S(t * 5 + i * 2.1)); return k < 3 ? '' : mien(`M${f(x)} ${f(y - k)}Q${x} ${y} ${f(x + k)} ${y}Q${x} ${y} ${x} ${f(y + k)}Q${x} ${y} ${f(x - k)} ${y}Q${x} ${y} ${x} ${f(y - k)}Z`, '#f2a81a') }).join('')
  const giotNuoc = (x, y, k, mau = '#4a9bd4') => G(x, y, 0, k, mien('M0-22C10-4 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-4 0-22Z', mau, 'stroke="#fffdf6" stroke-width="4"'))
  /* ================= 承: cây cầu gồng lưng đỡ xe tải nặng ================= */
  const CAU_Y = 470, XE = [[0, -230], [0.9, -230], [2.6, 330], [4.6, 700], [6.0, 1270], [20, 1270]]
  const xeX = (ta) => { let i = 1; while (ta > XE[i][0]) i++; const [a, A] = XE[i - 1], [b, B] = XE[i]; return tron(A, B, (ta - a) / (b - a)) }
  const vong = (ta) => { const X = xeX(ta), u = kep((X - 130) / 764); let s = 100 * S(PI * u) + (u > 0.02 && u < 0.98 ? 3 * S(ta * 38) : 0); const d = ta - 5.25; if (d > 0) s -= 34 * Math.exp(-2.4 * d) * S(d * 13); return s }
  const matCau = (x, s) => { if (x <= 130 || x >= 894) return CAU_Y; const t = (x - 130) / 764; return CAU_Y + 4 * t * (1 - t) * s }
  const banhXeTai = (x, a) => G(x, -44, a, 1, cham(0, 0, 44, M.muc, 'stroke="#fffdf6" stroke-width="7"') + cham(0, 0, 18, '#c3c9d1') + net('M-16 0H16M0 -16V16', '#5e6773', 6))
  const xeTai = (goc_, kieu) => hop(-176, -82, 168, -52, 8, '#31414f') + hop(-168, -190, -78, -84, 8, '#c58a4c', VT) + hop(-74, -176, 34, -84, 8, '#d9a15f', VT) + hop(-134, -270, -26, -188, 8, '#b87c42', VT) + net('M-160 -182L-86 -92M-66 -168L26 -92M-126 -262L-34 -196', '#8a5a30', 9) + mien(goc([[42, -200, 24], [112, -200, 18], [172, -122, 16], [172, -58, 8], [42, -58, 6]]), '#e2463c', VT) + mien(goc([[64, -180, 10], [106, -180, 10], [144, -126, 8], [64, -126, 8]]), '#bfe4f4') + mat2(112, -100, 20, 12, { gx: 0.6, kieu }) + banhXeTai(-112, goc_) + banhXeTai(100, goc_)
  /* 0.8 xe tải chở hàng nặng chạy tới · 1.6–5.0 cầu cong lưng xuống, gồng, run, bánh bám mặt cầu · 5.2 xe qua rồi cầu bật lại · 6.2 cầu cười, ✓, mực mừng. */
  CANH.承 = canh(8.6, {
    vai: { muc: { ai: 'muctinh', x: 184, y: 984, lon: 3.3, them: ['mieng 0 cuoi 1.4 o 2.6 ha 4.4 o 5.4 cuoi 6.0 cuoito 8.6'] } },
    dat: 984,
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, X = xeX(ta)
      p.gx = kep((X - 184) / 300, -1, 1) * (ta < 5.8 ? 1 : 0); p.gy = ta < 6.0 ? -0.8 : -0.4
      p.q += 0.05 * kep(vong(ta) / 100)
      if (ta > 2.2 && ta < 4.8) haiTua(p, khoang(ta, 2.2, 4.8, 0.3), -66, 48)
      if (ta > 6.0) { p.mat = 'vui'; haiTua(p, len(ta, 6.0, 0.3), -74, 50); p.dy -= 22 * (xung(ta, 6.2, 6.65) + xung(ta, 6.75, 7.2)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), s_ = vong(ta), sang = nhay(ta, 6.2)
        let s = nen('#cfe9f7') + may(170, 130, 1) + may(780, 90, 0.8) + mien('M-20 700Q240 590 520 690Q800 600 1044 690V900H-20Z', '#b9d99a')
        s += hop(-20, 800, 1044, 1060, 0, '#4a9bd4') + [0, 1, 2].map((i) => net(`M${f(-200 + ((ta * 34 + i * 70) % 190))} ${848 + i * 62}` + 'q32 -20 65 0t65 0m190 0'.repeat(5), '#8cc8ea', 11)).join('')
        // Hai bờ đá và hai mố cầu.
        for (const [a, b] of [[-40, 132], [892, 1064]]) s += hop(a, CAU_Y, b, 1060, 6, '#98a2ad', VT) + hop(a, CAU_Y - 4, b, CAU_Y + 26, 6, '#5e6773') + net(`M${a} 590H${b}M${a} 700H${b}M${a} 810H${b}M${(a + b) / 2} 500V590M${a + 46} 590V700M${a + 120} 700V810`, '#7d8894', 8)
        s += `<ellipse cx="190" cy="988" rx="150" ry="30" fill="#7d8894" stroke="#fffdf6" stroke-width="7"/>`
        sau(mo(h, s))
        // Thân cầu cong theo sức nặng.
        const day = `M126 ${CAU_Y}Q512 ${f(CAU_Y + 2 * s_)} 898 ${CAU_Y}L898 ${CAU_Y + 116}Q512 ${f(CAU_Y + 116 + 2 * s_)} 126 ${CAU_Y + 116}Z`
        let o = mien(day, '#d9a15f', VT) + net(`M130 ${CAU_Y + 14}Q512 ${f(CAU_Y + 14 + 2 * s_)} 894 ${CAU_Y + 14}`, '#8a5a30', 16)
        for (const X of [210, 300, 724, 814]) o += net(`M${X} ${f(matCau(X, s_) + 30)}v72`, '#b87c42', 10)
        const fy = CAU_Y + 52 + s_, gong = s_ > 40
        o += mat2(512, fy, 56, 28, { gx: kep((xeX(ta) - 512) / 300, -1, 1) * 0.6, gy: gong ? -0.5 : 0.1, kieu: gong ? 'nham' : ta > 6.0 ? 'vui' : chop(ta, 0.7) })
        o += gong ? hop(470, fy + 30, 554, fy + 56, 12, '#fffdf6', 'stroke="#31414f" stroke-width="7"') + net(`M492 ${f(fy + 32)}v22M512 ${f(fy + 32)}v22M532 ${f(fy + 32)}v22`, '#31414f', 5) : net(`M476 ${f(fy + 34)}Q512 ${f(fy + 68)} 548 ${f(fy + 34)}`, M.muc, 12)
        if (gong) for (let i = 0; i < 4; i++) { const d = (ta * 1.4 + i / 4) % 1, b = i % 2 ? 1 : -1; o += mo(1 - d, giotNuoc(512 + b * (120 + 60 * d + (i > 1 ? 36 : 0)), fy - 16 + 80 * d * d, 1, '#3f8fd0')) }
        if (sang > 0) o += mo(sang, mien(day, 'none', 'stroke="#e2231a" stroke-width="16" stroke-linejoin="round"'))
        // Xe tải: hai bánh luôn chạm mặt cầu.
        const X = xeX(ta)
        if (X > -225 && X < 1260) { const xs = X - 112, xt = X + 100, ys = matCau(xs, s_), yt = matCau(xt, s_); o += G((xs + xt) / 2 + 6, (ys + yt) / 2, (Math.atan2(yt - ys, xt - xs) * 180) / PI, 1, G(-6, 0, 0, 1, xeTai(X * 1.3, chop(ta, 2)))) }
        if (ta > 6.4) o += G(512, 250, 0, nay((ta - 6.4) / 0.4), cham(0, 0, 88, '#2f9e44', 'stroke="#fffdf6" stroke-width="12"') + tich(0, -2, 52, '#fffdf6'))
        o += toe(512, 250, (ta - 6.4) / 0.45, { n: 12, r: 108, d: 46, w: 15, mau: '#2f9e44' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 措: mái dột: đặt xô, căng bạt, leo lên vá ================= */
  const MAI = [330, 388], LO = 520
  const xoNuoc = (kieu) => net('M-64 -88Q0 -150 64 -88', '#5e6773', 12) + mien('M-76-90H76L58 4H-58Z', '#8d95a1', VT) + hop(-84, -104, 84, -82, 10, '#c3c9d1', VT) + mat2(0, -50, 28, 15, { kieu }) + net('M-16 -22Q0 -6 16 -22', M.muc, 8)
  const thangGhe = () => net('M-66 -150L-104 0M66 -150L104 0', '#fffdf6', 42) + net('M-66 -150L-104 0M66 -150L104 0', '#a8673a', 28) + hop(-100, -176, 100, -146, 10, '#d9a15f', VT) + cham(-104, 0, 17, '#31414f', 'stroke="#fffdf6" stroke-width="6"') + cham(104, 0, 17, '#31414f', 'stroke="#fffdf6" stroke-width="6"')
  const van = () => hop(-118, -28, 118, 26, 10, '#c58a4c', VT) + net('M-96 -8H40M-60 10H90', '#a8673a', 7) + [-96, 96].map((a) => cham(a, 0, 11, '#c3c9d1', 'stroke="#31414f" stroke-width="5"')).join('')
  const GHE_Y = 966, DUNG = GHE_Y - 186
  /* 0.5 mái dột · 1.0–1.9 đặt xô hứng · 2.2–3.5 kéo dây căng bạt trên mái, giọt thưa dần · 3.7–4.8 kéo ghế thang tới · 4.9–5.4 leo lên · 5.5 đóng ván vá "cốc cốc" · 6.2 hết nhỏ, ✓. */
  CANH.措 = canh(9.2, {
    vai: { muc: MUC(210, 'mieng 0 o 1.0 ngang 2.0 cuoi 3.5 ngang 4.9 o 5.4 ngang 6.4 cuoito 9.2', 3.2) },
    dien: [],
    mx: (ta) => (ta < 1.0 ? 210 : ta < 1.9 ? tron(210, 318, muot((ta - 1.0) / 0.9)) : ta < 3.7 ? 318 : ta < 4.0 ? tron(318, 640, muot((ta - 3.7) / 0.3)) : ta < 4.8 ? tron(640, 300, muot((ta - 4.0) / 0.8)) : tron(300, LO, muot((ta - 4.9) / 0.55))),
    ghex: (ta) => tron(822, LO, muot((ta - 4.0) / 0.8)),
    xox: (ta) => tron(384, LO, muot((ta - 1.0) / 0.9)),
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      m.x = this.mx(ta)
      const u = muot((ta - 4.9) / 0.55)
      m.y = ta < 4.9 ? 978 : tron(978, DUNG, u) - 150 * S(u * PI)
      const di = khoang(ta, 1.0, 1.9, 0.15) + khoang(ta, 3.7, 4.8, 0.15)
      if (di > 0) { chanChay(p, ta * 2.4, Math.min(1, di)); p.dy -= 7 * Math.abs(S(ta * 8)) * Math.min(1, di) }
      p.gx = ta < 2.0 ? 0.8 : ta < 3.6 ? 0.5 : ta < 4.9 ? 0.7 : 0; p.gy = ta < 1.0 ? -0.9 : ta < 2.0 ? 0.3 : ta < 3.6 ? -0.7 : ta < 6.3 ? -0.9 : -0.3
      p.dy -= 20 * xung(ta, 0.6, 0.95)
      if (ta > 0.9 && ta < 2.0) voi(p, m, 'P', this.xox(ta) - 70, 872, khoang(ta, 0.9, 2.0, 0.15))
      if (ta > 2.1 && ta < 3.6) { const t = 0.5 + 0.5 * S((ta - 2.2) * 12); voi(p, m, 'P', 470 - 20 * t, 740 + 60 * t, khoang(ta, 2.1, 3.6, 0.2), 0.3) }
      if (ta > 3.95 && ta < 4.85) voi(p, m, 'P', this.ghex(ta) - 92, 870, khoang(ta, 3.95, 4.85, 0.12))
      if (ta > 5.4 && ta < 6.6) anTay(p)
      for (const t of [5.8, 6.05]) p.q += 0.1 * xung(ta, t, t + 0.22)
      if (ta > 6.6) { p.mat = 'vui'; haiTua(p, len(ta, 6.6, 0.3), -60, 48); p.dy -= 14 * (xung(ta, 6.8, 7.2) + xung(ta, 7.3, 7.7)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), truoc = lop(x, x.sau), T = [tay2(x), tay2(x)], tren = lop(x), Mm = x.vai.muc.m, mx = this.mx, ghex = this.ghex, xox = this.xox
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, sang = nhay(ta, 6.3), [y0, y1] = MAI
        const bat = muot((ta - 2.3) / 1.1), va = ta >= 5.75
        let s = nen('#fbe8cf') + hop(-20, -20, 1044, y0, 0, '#8ea6c4') + may(200, 170, 1.3) + may(560, 120, 1.6) + may(890, 200, 1.2)
        // Mưa ngoài trời.
        for (let i = 0; i < 26; i++) { const Y = ((ta * 420 + i * 137) % 380) - 20, X = (i * 89) % 1060; if (Y < y0 - 40) s += net(`M${X} ${f(Y)}l-10 30`, '#dceaf8', 8) }
        s += san(950, '#c08a55', '#8a5a30') + hop(90, 560, 300, 750, 12, '#8ea6c4', 'stroke="#c58a4c" stroke-width="20"') + net('M195 560V750M90 655H300', '#c58a4c', 12)
        // Mái nhà, có lỗ thủng.
        s += hop(-30, y0, 1054, y1, 6, '#c4583c', VT)
        for (let i = 0; i < 16; i++) s += net(`M${i * 70} ${y0 + 8}q35 52 70 0`, '#a84430', 9)
        if (!va) s += mien(goc([[LO - 56, y0 - 4, 4], [LO - 14, y0 + 16, 4], [LO + 20, y0 - 2, 4], [LO + 58, y0 + 4, 4], [LO + 36, y0 + 30, 4], [LO + 52, y1 + 4, 4], [LO + 6, y1 - 14, 4], [LO - 48, y1 + 2, 4], [LO - 30, y0 + 26, 4]]), '#8ea6c4', 'stroke="#5a2a20" stroke-width="8" stroke-linejoin="round"')
        // Bạt: cuộn sẵn trên mái, kéo dây thì căng phủ lỗ.
        const bx = tron(250, 700, bat)
        if (bat > 0) s += mien(`M222 ${y0 - 18}Q${f((222 + bx) / 2)} ${f(y0 - 36 - 6 * S(ta * 5))} ${f(bx)} ${y0 - 18}L${f(bx + 8)} ${y0 + 14}H214Z`, '#3f7fd8', VT) + net(`M240 ${y0 - 6}H${f(bx - 16)}`, '#7fb0ee', 8) + net(`M${f(bx)} ${y0}v34`, '#31414f', 9)
        s += cham(230, y0 - 8, f(tron(34, 20, bat)), '#2f68bd', 'stroke="#fffdf6" stroke-width="7"') + net(`M${230} ${y0 - 8}m-12 0a12 12 0 1 0 24 0`, '#7fb0ee', 6)
        sau(mo(h, s))
        // Giọt nước: dày → thưa → hết.
        let o = ''
        const gx = xox(ta), coXo = ta > 1.75
        const day = coXo ? 862 : 952
        for (const t of [0.3, 0.75, 1.2, 1.65, 2.05, 2.45, 2.85, 3.5, 4.35, 5.2]) { const d = (ta - t) / 0.5; if (d > 0 && d < 1) o += giotNuoc(LO, y1 + 16 + (day - y1 - 24) * d * d, 1.35, '#3f8fd0'); const b = (ta - t - 0.5) / 0.3; if (b > 0 && b < 1) o += toe(LO, day - 6, b, { n: 6, r: 24, d: 34, w: 9, mau: '#3f8fd0' }) }
        o += mo(1 - len(ta, 2.2, 1.0), `<ellipse cx="${LO}" cy="958" rx="${f(70 * len(ta, 0.7, 0.8))}" ry="12" fill="#7cbbe4"/>`)
        // Xô (nằm dưới ghế thang).
        o += G(gx, 950, 0, 0.95, xoNuoc(ta > 6.4 ? 'vui' : chop(ta, 1.3)))
        o += G(ghex(ta), GHE_Y - 14, 0, 1, thangGhe())
        truoc(mo(h, o))
        let v = ''
        // Dây kéo bạt: từ mép bạt luồn qua lỗ xuống chót tua.
        if (ta > 2.1 && ta < 3.6) { const [a, b] = Mm.raSan(p, p.tay.P.c); v += mo(khoang(ta, 2.1, 3.6, 0.15), net(`M${f(bx)} ${y0 + 30}L${LO + 10} ${y1 - 6}L${f(a)} ${f(b)}`, '#fffdf6', 18) + net(`M${f(bx)} ${y0 + 30}L${LO + 10} ${y1 - 6}L${f(a)} ${f(b)}`, '#8a5a30', 10)) }
        // Tấm ván: nhấc lên đóng vào lỗ.
        const nhac = muot((ta - 5.4) / 0.35), [, my] = Mm.raSan(p, [0, -104])
        const PX = LO, PY = tron(my - 20, y1 - 4, nhac)
        if (ta > 5.35) v += mo(len(ta, 5.35, 0.12), G(PX, PY, 0, 1, van()))
        for (const [t, a] of [[5.8, -96], [6.05, 96]]) v += toe(PX + a, PY, (ta - t) / 0.3, { n: 8, r: 26, d: 36, w: 11, mau: '#f2a81a' })
        if (sang > 0) v += mo(sang, hop(PX - 134, PY - 44, PX + 134, PY + 42, 20, 'none', 'stroke="#e2231a" stroke-width="15"'))
        if (ta > 6.7) v += G(860, 610, 0, nay((ta - 6.7) / 0.4), cham(0, 0, 76, '#2f9e44', 'stroke="#fffdf6" stroke-width="12"') + tich(0, -2, 46, '#fffdf6'))
        v += toe(860, 610, (ta - 6.7) / 0.45, { n: 12, r: 92, d: 44, w: 14, mau: '#2f9e44' })
        tren(mo(h, v))
        ;[-1, 1].forEach((b_, i) => {
          if (ta <= 5.35 || ta >= 6.55) return T[i](Mm, p, [0, 0], [0, 0], [0, 0], 0)
          const C_ = Mm.vaoRieng(p, [PX + b_ * 92, PY + 22]), k = len(ta, 5.35, 0.2) * (1 - len(ta, 6.4, 0.25))
          T[i](Mm, p, [22 * b_, -26], [tron(40 * b_, 64 * b_, k), tron(-30, -44, k)], [tron(48 * b_, C_[0], k), tron(-28, C_[1], k)], h)
        })
      }
    },
  })

  /* ================= 纷: quạt mạnh quá, giấy bay tứ tung ================= */
  const to_ = (x, y, g, k, lat) => G(x, y, g, k, hop(-44, -56, 44, 56, 6, '#fffdf6', 'stroke="#8fa6bd" stroke-width="7"') + net('M-24 -30H24M-24 -8H24M-24 14H8', '#b9c9da', 8), Math.max(0.18, Math.abs(lat)) * k)
  const BAY = [[110, 130], [300, 90], [500, 150], [700, 100], [920, 160], [180, 290], [420, 320], [620, 260], [860, 330], [90, 470], [300, 500], [520, 450], [950, 480], [170, 640], [460, 620], [610, 520], [80, 810], [430, 760], [950, 900], [560, 880], [700, 340], [330, 210]]
  /* 0.6 mực vặn quạt hết cỡ · 1.5 cả chồng giấy bật bay kín khung · 2.4, 3.6, 4.8 mực nhảy chụp hụt · 6.0 giấy vẫn bay, một tờ đậu trên đầu, mực hoa mắt. */
  CANH.纷 = canh(8.4, {
    vai: { muc: MUC(590, 'mieng 0 cuoi 1.6 ha 2.4 o 3.0 ha 3.6 o 4.2 ha 4.8 o 5.4 ha 6.2 ngang 8.4') },
    dien: [],
    mx: (ta) => { const M_ = [[0, 590], [1.9, 590], [2.9, 300], [4.1, 500], [5.3, 270], [6.2, 400], [20, 400]]; let i = 1; while (ta > M_[i][0]) i++; const [a, A] = M_[i - 1], [b, B] = M_[i]; return tron(A, B, muot((ta - a) / (b - a))) },
    nhayY: (ta) => [2.3, 3.5, 4.7].reduce((s, a) => { const u = (ta - a) / 0.8; return u > 0 && u < 1 ? s + 210 * S(u * PI) : s }, 0),
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      m.x = this.mx(ta); m.y = 978 - this.nhayY(ta)
      voi(p, m, 'P', 770, 870, khoang(ta, 0.4, 1.5, 0.25))
      p.gx = ta < 1.5 ? 0.9 : ta < 6.2 ? S(ta * 3.2) : 0; p.gy = ta < 1.5 ? 0.3 : ta < 6.2 ? -0.8 : -0.9
      p.dy -= 24 * xung(ta, 1.55, 1.95)
      if (ta > 2.0 && ta < 6.0) { const k = khoang(ta, 2.0, 6.0, 0.3); for (const [t, b] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [b * (50 + 6 * S(ta * 9 + b)), -74 - 24 * S(ta * 13 + (b > 0 ? PI : 0))], k: 0.55, dai: 60, nghi: false }, k); p.rot += 7 * S(ta * 6) * k }
      if (ta > 6.2) { p.mat = 'chat'; haiTua(p, len(ta, 6.2, 0.35), -56, 48); p.rot += 5 * S(ta * 4) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), manh = len(ta, 1.2, 0.3), sang = nhay(ta, 6.4)
        let s = nen('#e2ecfa') + san(950, '#c9a27a', '#9c7650')
        // Bàn thấp có chồng giấy.
        s += hop(150, 842, 340, 872, 8, '#d9a15f', VT) + hop(172, 872, 198, 956, 4, '#8a5a30') + hop(292, 872, 318, 956, 4, '#8a5a30')
        const con = ta < 1.5 ? 12 : Math.max(0, 12 - Math.floor((ta - 1.5) * 16))
        for (let i = 0; i < con; i++) s += hop(188 + (i % 3) * 3, 832 - i * 11, 300 + (i % 3) * 3, 842 - i * 11, 3, '#fffdf6', 'stroke="#8fa6bd" stroke-width="4"')
        // Quạt đứng.
        const cx = 856, cy = 610, quay = ta < 0.9 ? ta * 120 : 108 + (ta - 0.9) * (ta < 1.2 ? 420 : 1100)
        s += bong(cx, 958, 110, 0.25) + net(`M${cx} ${cy}V900`, '#fffdf6', 46) + net(`M${cx} ${cy}V900`, '#5e6773', 30) + mien(`M${cx - 112} 956Q${cx - 96} 856 ${cx} 856Q${cx + 96} 856 ${cx + 112} 956Z`, '#3f7fb8', VT)
        s += cham(cx, cy, 152, '#eaf2fb', 'stroke="#31414f" stroke-width="14"') + G(cx, cy, quay, 1, [0, 120, 240].map((g) => G(0, 0, g, 1, mien('M0 0C-60-30-72-118-14-132C44-136 46-60 0 0Z', '#4a9bd4', VT))).join('')) + (manh > 0.5 ? cham(cx, cy, 112, 'none', 'stroke="#4a9bd4" stroke-width="30" opacity="0.35"') : '')
        s += [0, 45, 90, 135].map((g) => G(cx, cy, g, 1, net('M-145 0H145', '#31414f', 5))).join('') + cham(cx, cy, 40, '#31414f', 'stroke="#fffdf6" stroke-width="8"')
        s += mat2(cx, 900, 30, 16, { gx: -0.6, kieu: ta > 1.2 ? 'vui' : chop(ta, 0.4) }) + net(`M${cx - 18} 928Q${cx} 944 ${cx + 18} 928`, M.trang, 8) + cham(cx - 76, 878, 17, manh > 0.5 ? '#e2231a' : '#c3c9d1', 'stroke="#fffdf6" stroke-width="6"')
        if (sang > 0) s += mo(sang, cham(cx, cy, 172, 'none', 'stroke="#e2231a" stroke-width="16"'))
        // Vệt gió.
        if (manh > 0) for (let i = 0; i < 6; i++) { const u = (ta * 1.6 + i / 6) % 1, X = 680 - 620 * u, Y = 470 + ((i * 83) % 300); s += mo(manh * S(PI * u), net(`M${f(X)} ${Y}q60 -16 120 0`, '#8fb8e0', 13)) }
        // Giấy bay.
        BAY.forEach(([tx, ty], i) => {
          const t = 1.5 + (i % 11) * 0.07, u = muot((ta - t) / 0.9); if (u <= 0) return
          const d = ta - t, X = tron(244, tx, u) + 46 * S(d * 2.3 + i) * u, Y = tron(780, ty, u) + 40 * C(d * 2.9 + i * 1.7) * u - 90 * S(u * PI)
          s += to_(kep(X, 56, 968), kep(Y, 66, 920), i * 37 + d * (i % 2 ? 130 : -110), 0.9, C(d * 4 + i))
        })
        sau(mo(h, s))
        let o = ''
        // Một tờ đậu lên đầu mực, hai tờ lướt phía trên.
        if (ta > 5.6) { const u = muot((ta - 5.6) / 0.6), [mx, my] = Mm.raSan(the.muc, [0, -108]); o += to_(tron(640, mx, u), tron(260, my, u), tron(200, 12, u), 0.9, tron(0.4, 0.55, u)) }
        if (ta > 2.0) for (let i = 0; i < 2; i++) { const d = ta - 2 - i * 0.7, X = 960 - ((d * 420 + i * 500) % 1100), Y = 260 + i * 150 + 40 * S(d * 5); if (X > 56) o += to_(X, Y, d * 180, 0.8, C(d * 6)) }
        tren(mo(h, o))
      }
    },
  })

  /* ================= 附: kẹp thêm tấm ảnh nhỏ vào góc lá thư rồi bỏ cả vào phong bì ================= */
  const laThu = (u) => hop(-170, -210, 170, 210, 14, '#fffdf6', 'stroke="#c9a96a" stroke-width="10"') + Array.from({ length: 7 }, (_, i) => { const k = kep(u * 7 - i); return k > 0.02 ? net(`M-128 ${-136 + i * 46}h${f((i === 6 ? 130 : 240) * k)}`, '#8fa6bd', 12) : '' }).join('')
  const anhNho = () => hop(-96, -80, 96, 80, 8, '#fffdf6', 'stroke="#c9a96a" stroke-width="7"') + hop(-80, -64, 80, 52, 4, '#9fd4f0') + cham(44, -34, 17, '#ffc933') + mien('M-80 52L-30 -12L6 28L34 0L80 52Z', '#4fae4a') + G(-22, 56, 0, 0.42, mien('M0-190C50-150 96-112 88-76L62-68C72 0 84 60 108 96H-108C-84 60-72 0-62-68L-88-76C-96-112-50-150 0-190Z', M.muc, 'stroke="#fffdf6" stroke-width="10"') + cham(-27, -30, 17, M.trang) + cham(27, -30, 17, M.trang))
  const kep_ = () => net('M14 -52V34A17 17 0 0 1-20 34V-38A11 11 0 0 1 2-38V26', '#fffdf6', 22) + net('M14 -52V34A17 17 0 0 1-20 34V-38A11 11 0 0 1 2-38V26', '#5e6773', 11)
  /* 0.5 mực viết thư · 1.8 tấm ảnh bay tới góc thư · 2.6 ghim kẹp "tách" · 3.0–4.6 cả thư phóng to giữa khung, ảnh nháy đỏ · 4.9–6.2 gập nhỏ, bỏ vào phong bì · 6.6 dán, vẫy. */
  CANH.附 = canh(8.8, {
    vai: { muc: MUC(176, 'mieng 0 cuoi 1.8 o 2.6 cuoi 3.2 cuoito 4.8 cuoi 6.6 cuoito 8.8', 3.4) },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      if (ta < 1.8) voi(p, m, 'P', 396 + 20 * S(ta * 15), 690 + 24 * ta + 6 * C(ta * 15), khoang(ta, 0.3, 1.7, 0.2))
      voi(p, m, 'P', 380, 700, khoang(ta, 2.2, 2.9, 0.2))
      p.gx = 0.9; p.gy = ta < 1.8 ? 0 : -0.4
      p.dy -= 16 * xung(ta, 2.7, 3.05)
      if (ta > 3.2 && ta < 4.6) { p.mat = 'vui'; haiTua(p, khoang(ta, 3.2, 4.6, 0.3), -56, 46) }
      if (ta > 6.8) { p.mat = 'vui'; voi(p, m, 'P', m.x + 176 + 40 * S(ta * 11), 660, len(ta, 6.8, 0.3), 0.5) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 3.2)
        let s = nen('#fbe8cf') + hop(90, 170, 320, 400, 14, '#bfe4f4', 'stroke="#c58a4c" stroke-width="22"') + net('M205 170V400M90 285H320', '#c58a4c', 14) + san(950, '#c08a55', '#8a5a30')
        s += hop(316, 850, 986, 886, 10, '#d9a15f', VT) + hop(344, 886, 376, 956, 4, '#8a5a30') + hop(924, 886, 956, 956, 4, '#8a5a30')
        sau(mo(h, s))
        const to = khoang(ta, 3.0, 4.7, 0.35), gap = muot((ta - 4.9) / 0.5), vao = muot((ta - 5.5) / 0.6)
        const PB = [640, 712]
        let k = tron(1, 1.45, to), LX = tron(600, 618, to), LY = tron(636, 560, to)
        if (gap > 0) { k = tron(1, 0.48, gap); LX = tron(600, PB[0], gap); LY = tron(636, 480, gap) + 262 * vao }
        const viet = kep((ta - 0.5) / 1.2)
        let o = ''
        // Lá thư + ảnh + ghim đi cùng nhau.
        const u = muot((ta - 1.8) / 0.7), AX = tron(1120, 128, u), AY = tron(-330, -172, u) - 80 * S(u * PI), lk = muot((ta - 2.5) / 0.25)
        let thu_ = laThu(viet)
        if (u > 0) thu_ += G(AX, AY, tron(40, 7, u), 1, anhNho() + (sang > 0 ? mo(sang, hop(-112, -96, 112, 96, 16, 'none', 'stroke="#e2231a" stroke-width="16"')) : ''))
        if (ta > 2.45) thu_ += mo(len(ta, 2.45, 0.12), G(70, -210 - 90 * (1 - lk), 8, 1.15, kep_()))
        if (ta < 6.55) o += G(LX, LY, 0, k, thu_)
        o += toe(LX + 80 * k, LY - 200 * k, (ta - 2.7) / 0.4, { n: 10, r: 56, d: 40, w: 13, mau: '#f2a81a' })
        // Phong bì trồi lên từ mặt bàn, thư lọt vào.
        const pb = muot((ta - 4.9) / 0.4), dan = muot((ta - 6.2) / 0.4)
        if (pb > 0) {
          o += mo(pb, G(PB[0], PB[1] + 120 * (1 - pb), 0, 1, mien('M-190 -90L0 40L190 -90V138H-190Z', '#f2d79a', VT) + net('M-190 138L-30 20M190 138L30 20', '#c9a96a', 9) + (dan > 0 ? mien(`M-190 -90L0 ${f(tron(-90, 62, dan))}L190 -90Z`, '#e8c890', VT) + mo(len(ta, 6.55, 0.15), cham(0, 52, 30, '#c8262b', 'stroke="#fffdf6" stroke-width="7"')) : '')))
        }
        o += toe(PB[0], PB[1] + 50, (ta - 6.6) / 0.45, { n: 14, r: 130, d: 54, w: 15, mau: '#f2a81a' })
        // Bút viết.
        if (ta > 0.3 && ta < 1.75) { const [a, b] = Mm.raSan(the.muc, the.muc.tay.P.c); o += mo(khoang(ta, 0.3, 1.75, 0.15), G(a, b, 36, 1, net('M0 8L0 -86', '#fffdf6', 30) + net('M0 8L0 -86', '#d8473c', 18) + net('M0 12v10', M.muc, 9))) }
        tren(mo(h, o))
      }
    },
  })

  /* ================= 阶: mực con trèo từng bậc thềm đá, bậc đang đứng nháy đỏ ================= */
  const BAC = [[268, 462, 862], [462, 650, 772], [650, 834, 682], [834, 1060, 592]]
  const CHO = [[132, 952], [366, 866], [556, 776], [742, 686], [886, 596]], LEO = [1.1, 2.5, 3.9, 5.3]
  /* 0.6 đứng dưới thềm · 1.1, 2.5, 3.9, 5.3 lấy đà trèo lên từng bậc (bậc đang đứng nháy đỏ, toát mồ hôi) · 6.3 tới cửa, cửa mở, mực cười. */
  CANH.阶 = canh(8.8, {
    vai: { muc: { ai: 'muctinh', x: 132, y: 954, lon: 3.2, them: ['mieng 0 cuoi 0.8 ngang 1.6 ha 2.2 ngang 3.0 ha 3.6 ngang 4.4 ha 5.0 ngang 5.8 o 6.4 cuoito 8.8'] } },
    dat: 954,
    dien: [],
    buoc: (ta) => {
      let X = CHO[0][0], Y = CHO[0][1], dang = 0, u_ = 0
      LEO.forEach((t, i) => { const u = kep((ta - t) / 0.75); if (u > 0) { const v = muot(u); X = tron(CHO[i][0], CHO[i + 1][0], v); Y = tron(CHO[i][1], CHO[i + 1][1], muot(u * 1.25)) - 120 * S(u * PI); if (u >= 1) dang = i + 1; else u_ = u } })
      if (u_ > 0.05) dang = 0
      return { X, Y, dang, u: u_ }
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, b = this.buoc(ta)
      m.x = b.X; m.y = b.Y
      for (const t of LEO) { p.q += 0.2 * xung(ta, t - 0.35, t + 0.05) + 0.16 * xung(ta, t + 0.68, t + 0.95); p.rot += 12 * xung(ta, t, t + 0.75); if (ta > t - 0.1 && ta < t + 0.6) { p.mat = 'chat'; haiTua(p, khoang(ta, t - 0.1, t + 0.6, 0.15), -62, 46) } }
      p.gx = ta < 6.2 ? 0.8 : 0.3; p.gy = ta < 6.2 ? -0.4 : 0
      if (ta > 6.4) { p.mat = 'vui'; haiTua(p, len(ta, 6.4, 0.3), -64, 36); p.dy -= 16 * (xung(ta, 6.6, 7.0) + xung(ta, 7.1, 7.5)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), Mm = x.vai.muc.m, buoc = this.buoc
      return (ta, the, { hien }) => {
        const h = kep(hien), { dang } = buoc(ta), sang = nhay(ta, 0.3), mo_ = muot((ta - 6.3) / 0.6)
        let s = nen('#cfe9f7') + may(150, 150, 1) + may(520, 250, 0.8)
        // Tường nhà và cửa.
        s += hop(770, 110, 1060, 596, 0, '#f2d79a', VT) + mien('M724 124L912 24L1060 100V140H724Z', '#c4583c', VT)
        s += hop(836, 186, 1006, 596, 12, '#8a5a30', VT) + (mo_ > 0 ? hop(852, 202, 990, 592, 6, '#ffe9a8') : '') + G(852, 592, 0, Math.max(0.12, 1 - mo_), hop(0, -390, 138, 0, 6, '#c58a4c', VT) + hop(20, -360, 118, -220, 6, '#b87c42') + hop(20, -190, 118, -30, 6, '#b87c42') + cham(112, -196, 13, '#ffc933'), 1)
        s += san(950, '#a9d17c', '#7ba653')
        BAC.forEach(([a, b, y], i) => {
          s += hop(a, y, b, 958, 8, ['#c3c9d1', '#b5bcc6', '#a8b0bb', '#9ba4b0'][i], VT) + hop(a - 10, y - 4, b, y + 26, 10, '#dde2e8', VT) + net(`M${a + 40} ${y + 56}h50`, '#7d8894', 8)
          if (dang === i + 1 && sang > 0) s += mo(sang, hop(a, y + 8, b, 954, 8, 'none', 'stroke="#e2231a" stroke-width="15"') + hop(a - 10, y - 4, b, y + 30, 10, '#f08a5c', 'stroke="#e2231a" stroke-width="14" stroke-linejoin="round"'))
        })
        sau(mo(h, s))
        let o = ''
        const b = buoc(ta)
        for (const t of LEO) { const d = (ta - t - 0.75) / 0.6; if (d > 0 && d < 1) o += mo(1 - d, giotNuoc(b.X - 112 - 30 * d, b.Y - 290 + 60 * d, 1.1, '#3f8fd0') + giotNuoc(b.X - 130 - 40 * d, b.Y - 230 + 70 * d, 0.8, '#3f8fd0')); o += toe(CHO[LEO.indexOf(t) + 1][0], CHO[LEO.indexOf(t) + 1][1] - 8, (ta - t - 0.72) / 0.35, { n: 8, r: 96, d: 34, w: 10, mau: '#fffdf6' }) }
        if (ta > 6.6) o += G(340, 430, 0, nay((ta - 6.6) / 0.4), cham(0, 0, 80, '#2f9e44', 'stroke="#fffdf6" stroke-width="12"') + tich(0, -2, 48, '#fffdf6'))
        o += toe(340, 430, (ta - 6.6) / 0.45, { n: 12, r: 100, d: 44, w: 14, mau: '#2f9e44' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 括: hai dấu ngoặc chạy tới ôm ba quả vào giữa ================= */
  const BAN_Y = 536
  const quaTao = (kieu) => mien('M0-112C40-146 96-116 90-58C84-6 40 10 0-6C-40 10-84-6-90-58C-96-116-40-146 0-112Z', '#e2463c', VT) + net('M0-112q-2-28 14-42', '#8a5a30', 12) + mien('M8-136q30-30 56-8q-24 26-56 8Z', '#4fae4a', VT) + mat2(0, -68, 24, 15, { kieu }) + net('M-16-38q16 18 32 0', M.muc, 8)
  const quaLe = (kieu) => mien('M0-180C30-180 40-146 38-122C36-104 76-86 76-48C76-6 40 4 0 4C-40 4-76-6-76-48C-76-86-36-104-38-122C-40-146-30-180 0-180Z', '#b7d84a', VT) + net('M0-180q0-18 16-28', '#8a5a30', 12) + mat2(0, -72, 24, 15, { kieu }) + net('M-16-42q16 18 32 0', M.muc, 8)
  const quaChuoi = (kieu) => mien('M-18-184C20-188 80-130 76-60C70 0 16 12-40 0C-52-6-48-20-34-22C4-30 20-54 16-92C12-124-4-148-22-160C-32-170-30-182-18-184Z', '#ffd23f', VT) + net('M-20-184l-8-20', '#8a5a30', 14) + mat2(40, -86, 17, 12, { kieu }) + net('M26-62q12 14 26 2', M.muc, 7)
  const ngoac = (b, kieu, vay) => { const d = `M${-b * 26} -350Q${b * 118} -184 ${-b * 26} -20`; return G(-24, 0, vay * 22, 1, net('M0 -30v26h-18', M.muc, 16)) + G(24, 0, -vay * 22, 1, net('M0 -30v26h18', M.muc, 16)) + net(d, '#fffdf6', 100) + net(d, '#3f7fd8', 82) + mat2(b * 45, -196, 19, 14, { gx: -b * 0.8, kieu }) + net(`M${b * 45 - 16} -158q16 18 32 0`, M.trang, 9) }
  /* 0.6 ba quả trên bàn · 1.4 hai dấu ngoặc chạy vào từ hai bên · 3.4–4.2 khép lại, ôm gọn ba quả, cân đều · 4.4 ngoặc nháy đỏ, ✓. */
  CANH.括 = canh(8.4, {
    vai: { muc: MUC(512, 'mieng 0 cuoi 1.4 o 2.2 cuoi 4.2 cuoito 8.4', 3.2) },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc
      p.gx = ta < 1.2 ? 0 : ta < 3.6 ? S(ta * 3) : 0; p.gy = -0.9
      if (ta > 2.6 && ta < 4.4) { const k = khoang(ta, 2.6, 4.4, 0.3), khep = muot((ta - 3.2) / 0.8); haiTua(p, k, tron(-54, -70, khep), tron(58, 34, khep)) }
      p.q += 0.1 * xung(ta, 4.1, 4.4)
      if (ta > 4.5) { p.mat = 'vui'; haiTua(p, len(ta, 4.5, 0.3), -74, 50); p.dy -= 16 * (xung(ta, 4.7, 5.1) + xung(ta, 5.2, 5.6)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 4.4), y = BAN_Y
        let s = nen('#fde3c0') + [0, 1, 2, 3, 4, 5].map((i) => net(`M${90 + i * 180} -20V${y}`, '#fbd9ae', 40)).join('') + san(950, '#c08a55', '#8a5a30')
        s += hop(-40, y, 1064, y + 46, 8, '#d9a15f', VT) + hop(36, y + 46, 82, 956, 6, '#8a5a30', VT) + hop(942, y + 46, 988, 956, 6, '#8a5a30', VT)
        sau(mo(h, s))
        let o = ''
        const gan = len(ta, 3.3, 0.8), nay_ = (i) => -26 * xung(ta, 4.2 + i * 0.1, 4.6 + i * 0.1)
        o += G(tron(322, 350, gan), y + nay_(0), 0, 1, quaTao(ta > 4.2 ? 'vui' : chop(ta, 0.2))) + G(512, y + nay_(1), 0, 1, quaLe(ta > 4.2 ? 'vui' : chop(ta, 1.0))) + G(tron(690, 662, gan), y + nay_(2), 0, 1, quaChuoi(ta > 4.2 ? 'vui' : chop(ta, 1.7)))
        const chay = muot((ta - 1.2) / 1.9), khep = muot((ta - 3.3) / 0.7), dx = tron(tron(640, 372, chay), 318, khep), dangChay = ta > 1.2 && ta < 4.0
        for (const b of [-1, 1]) {
          const X = 512 + b * dx, nhun = dangChay ? -18 * Math.abs(S(ta * 10)) : 0
          if (sang > 0) o += mo(sang, G(X, y, 0, 1, net(`M${-b * 26} -350Q${b * 118} -184 ${-b * 26} -20`, '#e2231a', 134)))
          o += G(X, y + nhun, dangChay ? -b * 8 * (1 - khep) : 0, 1, ngoac(b, ta > 4.2 ? 'vui' : 'tron', dangChay ? S(ta * 16 + b) : 0))
        }
        if (ta > 4.6) o += G(512, 130, 0, nay((ta - 4.6) / 0.4), cham(0, 0, 70, '#2f9e44', 'stroke="#fffdf6" stroke-width="12"') + tich(0, -2, 42, '#fffdf6'))
        o += toe(512, 130, (ta - 4.6) / 0.45, { n: 12, r: 88, d: 40, w: 13, mau: '#2f9e44' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 料: bột, trứng, đường, sữa xếp hàng thẳng, sẵn sàng thành bánh ================= */
  const Q_Y = 724
  const bat_ = (mau, kieu) => mien('M-72-104H72Q66 0 0 0Q-66 0-72-104Z', mau, VT) + hop(-80, -116, 80, -96, 10, '#fffdf6', 'stroke="#31414f" stroke-width="5"') + mat2(0, -68, 25, 14, { kieu }) + net('M-15-40q15 16 30 0', M.muc, 8)
  const NL = [
    ['#3f7fd8', () => mien('M-66-112Q-44-192 0-196Q44-192 66-112Z', '#fffdf6', 'stroke="#c9a96a" stroke-width="7"') + G(34, -150, 26, 1, net('M0 0V-80', '#c9932e', 9) + [0, 1, 2].map((i) => `<ellipse cx="-13" cy="${-38 - i * 22}" rx="9" ry="17" fill="#f2b632" transform="rotate(-35 -13 ${-38 - i * 22})"/><ellipse cx="13" cy="${-38 - i * 22}" rx="9" ry="17" fill="#f2b632" transform="rotate(35 13 ${-38 - i * 22})"/>`).join('') + `<ellipse cx="0" cy="-90" rx="9" ry="18" fill="#f2b632"/>`)],
    ['#e2463c', () => [[-30, -146, -14], [32, -140, 16]].map(([a, b, g]) => `<ellipse cx="${a}" cy="${b}" rx="34" ry="46" transform="rotate(${g} ${a} ${b})" fill="#f7d9ac" stroke="#b87c42" stroke-width="7"/>`).join('') + net('M-44-168q8-14 20-14M18-164q8-14 20-12', '#fffdf6', 9)],
    ['#8a55c9', () => [[-50, -160], [-6, -160], [38, -160], [-28, -200], [16, -200]].map(([a, b]) => hop(a, b + 6, a + 40, b + 46, 7, '#fffdf6', 'stroke="#8fa6bd" stroke-width="6"')).join('') + lapLanh([[-50, -210, 24], [68, -186, 20]], 1.2)],
    ['#2f9e44', () => G(0, -108, 0, 1, mien('M-34 0V-86Q-34-104-18-112V-140H18V-112Q34-104 34-86V0Z', '#fffdf6', 'stroke="#3f7fb8" stroke-width="7" stroke-linejoin="round"') + hop(-24, -158, 24, -138, 6, '#e2463c') + mien('M0-84C12-66 18-58 18-48A18 18 0 0 1-18-48C-18-58-12-66 0-84Z', '#3f8fd0'))],
  ]
  const CHO_BAT = [372, 540, 708, 876], VAO = [0.8, 1.7, 2.6, 3.5]
  const banhKem = () => `<ellipse cx="0" cy="0" rx="124" ry="22" fill="#fffdf6" stroke="#3f7fb8" stroke-width="8"/>` + hop(-86, -76, 86, -2, 14, '#f7d28a', VT) + hop(-86, -48, 86, -34, 0, '#e2463c') + mien('M-86-76Q-86-98-62-98H62Q86-98 86-76V-64Q70-46 56-64Q42-42 26-64Q12-48 0-64Q-14-40-28-64Q-44-48-58-64Q-72-44-86-64Z', '#f7a8bc', VT) + [-44, 0, 44].map((a) => cham(a, -104, 15, '#e2463c', 'stroke="#fffdf6" stroke-width="5"')).join('')
  /* 0.8, 1.7, 2.6, 3.5 bốn bát bột, trứng, đường, sữa lần lượt nhảy vào xếp hàng thẳng · 4.4 cả hàng nhún một lượt · 5.2 hiện ý nghĩ cái bánh, mực liếm mép. */
  CANH.料 = canh(8.6, {
    vai: { muc: MUC(170, 'mieng 0 cuoi 0.8 o 1.4 cuoi 4.4 o 5.2 cuoito 8.6', 3.5) },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      for (const t of VAO) p.dy += 9 * xung(ta, t + 0.55, t + 0.85)
      voi(p, m, 'P', 318, 720, khoang(ta, 0.5, 4.1, 0.3), 0.4)
      p.gx = 0.9; p.gy = ta < 5.2 ? -0.3 : -0.9
      if (ta > 5.4) { p.mat = 'vui'; haiTua(p, len(ta, 5.4, 0.3), -60, 40); p.dy -= 16 * (xung(ta, 5.6, 6.0) + xung(ta, 6.1, 6.5)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 4.4)
        let s = nen('#d9efe8') + [1, 2, 3, 4, 5].map((i) => net(`M-20 ${i * 120}H1044`, '#c4e4da', 8)).join('') + [1, 2, 3, 4, 5, 6, 7].map((i) => net(`M${i * 130} -20V${Q_Y}`, '#c4e4da', 8)).join('') + san(950, '#c08a55', '#8a5a30')
        s += hop(276, Q_Y, 1060, Q_Y + 40, 10, '#d9a15f', VT) + hop(296, Q_Y + 40, 1060, 956, 0, '#a8673a', VT) + [0, 1, 2, 3].map((i) => hop(318 + i * 182, Q_Y + 68, 478 + i * 182, 926, 12, '#915529')).join('')
        sau(mo(h, s))
        let o = ''
        NL.forEach(([mau, ve], i) => {
          const u = kep((ta - VAO[i]) / 0.65); if (u <= 0) return
          const X = tron(1140, CHO_BAT[i], muot(u)), Y = Q_Y - 170 * Math.abs(S(u * PI * 2)) * (1 - u * 0.5) - 22 * xung(ta, 4.4 + i * 0.12, 4.75 + i * 0.12), q = 0.14 * xung(ta, VAO[i] + 0.6, VAO[i] + 0.85)
          o += G(X, Y, 0, 1 + q, ve() + bat_(mau, ta > 4.4 ? 'vui' : chop(ta, i * 0.6)), 1 - q)
        })
        if (sang > 0) o += mo(sang, net(`M300 ${Q_Y + 20}H952`, '#e2231a', 17))
        // Ý nghĩ về cái bánh.
        const n = ta - 5.2
        if (n > 0) {
          o += mo(len(ta, 5.2, 0.15), cham(262, 540, 16, '#fffdf6', 'stroke="#3f7fb8" stroke-width="6"')) + mo(len(ta, 5.35, 0.15), cham(318, 470, 27, '#fffdf6', 'stroke="#3f7fb8" stroke-width="7"'))
          o += G(560, 330, 0, nay(n / 0.5), `<ellipse cx="0" cy="0" rx="210" ry="180" fill="#fffdf6" stroke="#3f7fb8" stroke-width="12"/>` + G(0, 72, 0, 1.15, banhKem()) + lapLanh([[-140, -40, 34], [146, -58, 28], [110, 70, 24]], ta))
        }
        o += toe(560, 330, (ta - 5.6) / 0.5, { n: 16, r: 222, d: 48, w: 14, mau: '#f2a81a' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 临: đoàn tàu bật đèn tiến vào ga, sắp tới ================= */
  const TU = [628, 400]
  const coTau = (ta) => 0.07 + 0.86 * Math.pow(kep((ta - 0.7) / 7.9), 1.45)
  const dauTau = (kieu, den) => mien(goc([[-190, -420, 80], [190, -420, 80], [210, -90, 30], [176, -36, 20], [-176, -36, 20], [-210, -90, 30]]), '#d8473c', VT) + hop(-140, -382, 140, -240, 30, '#bfe4f4', VT) + net('M0 -382V-240', '#fffdf6', 12) + mat2(0, -312, 66, 34, { gy: 0.2, kieu }) + cham(0, -172, 52, den ? '#fff2a8' : '#ffd23f', 'stroke="#31414f" stroke-width="14"') + net('M-60 -92Q0 -54 60 -92', M.muc, 16) + cham(-136, -110, 24, '#ffd23f', 'stroke="#fffdf6" stroke-width="8"') + cham(136, -110, 24, '#ffd23f', 'stroke="#fffdf6" stroke-width="8"') + hop(-150, -40, 150, -4, 10, '#31414f') + cham(-120, 0, 26, M.muc) + cham(120, 0, 26, M.muc)
  const valiT = () => net('M-34-128V-166H34V-128', '#31414f', 16) + hop(-84, -132, 84, 0, 20, '#8a55c9', VT) + hop(-44, -132, -28, 0, 0, '#ffd84a') + hop(28, -132, 44, 0, 0, '#ffd84a')
  /* 0.6 mực ngồi trên vali chờ · 1.0 xa xa đèn tàu loé · tàu to dần liền mạch · 3.6 mực ngó, mắt sáng · 4.6 đứng dậy, xách vali · tới cuối tàu vẫn đang tiến vào, chưa dừng. */
  CANH.临 = canh(8.6, {
    vai: { muc: { ai: 'muctinh', x: 208, y: 840, lon: 3.3, them: ['mieng 0 ngang 1.8 cuoi 3.6 o 4.6 cuoito 8.6'] } },
    dat: 840,
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, u = muot((ta - 4.6) / 0.6)
      m.x = tron(208, 344, u); m.y = tron(842, 978, u) - 90 * S(u * PI)
      p.q += 0.15 * (1 - len(ta, 4.5, 0.2)) + 0.14 * xung(ta, 5.15, 5.45)
      p.gx = 0.9; p.gy = ta < 3.0 ? 0.2 : -0.3
      p.dy -= 16 * xung(ta, 3.6, 4.0)
      if (ta > 1.6 && ta < 4.4) p.rot += 7 * len(ta, 1.8, 0.4)
      if (ta > 5.2) { voi(p, m, 'T', 172, 818 - 12 * Math.abs(S(ta * 5)), len(ta, 5.2, 0.3)); voi(p, m, 'P', m.x + 168 + 30 * S(ta * 9), 720, len(ta, 5.6, 0.35), 0.55) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), [vx, vy] = TU, k = coTau(ta), den = (ta * (2 + 4 * k)) % 1 < 0.5
        let s = nen('#f8d9b0') + cham(150, 150, 70, '#ffe9a8') + may(330, 120, 0.9) + may(880, 200, 0.8) + hop(-20, vy, 1044, 1060, 0, '#b9a58a')
        s += mien(`M-20 ${vy + 10}Q120 ${vy - 90} 300 ${vy}ZM720 ${vy}Q900 ${vy - 110} 1044 ${vy - 20}V${vy}Z`, '#8fa98a')
        // Đường ray chạy về điểm xa.
        for (let i = 1; i <= 9; i++) { const t = (i / 9) ** 2, Y = vy + t * 640, w = 20 + t * 330; s += net(`M${f(vx + t * 120 - w)} ${f(Y)}H${f(vx + t * 120 + w)}`, '#8a6a4a', 5 + t * 30) }
        s += net(`M${vx - 8} ${vy}L${vx + 120 - 250} 1060M${vx + 8} ${vy}L${vx + 120 + 250} 1060`, '#5e6773', 18)
        // Sân ga bên trái.
        s += mien(`M-20 ${vy + 90}L${vx - 70} ${vy + 8}L${vx - 40} ${vy + 8}L440 1060H-20Z`, '#d9c3a0') + net(`M${vx - 40} ${vy + 8}L440 1060`, '#ffd23f', 24)
        // Cột đồng hồ ga.
        s += net('M70 620V250', '#5e6773', 20) + cham(70, 230, 60, '#fffdf6', 'stroke="#31414f" stroke-width="13"') + net(`M70 230V190M70 230L${f(70 + 30 * S(ta * 1.1))} ${f(230 - 30 * C(ta * 1.1))}`, M.muc, 9)
        sau(mo(h, s))
        let o = ''
        const TX = vx + 6 + 150 * k, TY = vy + 12 + 580 * k + (ta > 1 ? 4 * k * S(ta * 17) : 0)
        const xuat = len(ta, 0.9, 0.3)
        // Các toa nối phía sau, thu nhỏ dần về điểm xa.
        const toa = (q) => [vx + 6, vx + 6 + 296 * q, vy + 12 + 262 * q]
        if (k > 0.12) for (const [q1, q2] of [[0.5, 0.36], [0.72, 0.52], [1, 0.75]]) { const [l1, p1, y1] = toa(k * q1), [l2, p2, y2] = toa(k * q2); o += mo(xuat, mien(`M${f(l1)} ${f(y1 + 30 * k * q1)}V${f(y1)}L${f(l2)} ${f(y2)}H${f(p2)}L${f(p1)} ${f(y1)}V${f(y1 + 30 * k * q1)}Z`, '#a93028', `stroke="#fffdf6" stroke-width="${f(3 + 5 * k * q1)}" stroke-linejoin="round"`)) }
        o += mo(xuat, G(TX, TY, 0, k, dauTau(k > 0.45 ? 'tron' : chop(ta, 0.3), den)))
        // Đèn pha loé theo nhịp.
        if (ta > 1 && den) o += mo(xuat, toe(TX, TY - 172 * k, ((ta * (2 + 4 * k)) % 0.5) * 2, { n: 8, r: 70 * k + 16, d: 40, w: 6 + 8 * k, mau: '#fff2a8' }))
        if (ta > 1 && ta < 2.4) o += toe(TX, TY - 30, (ta - 1.0) / 0.6, { n: 10, r: 40, d: 50, w: 12, mau: '#e2231a' })
        // Vali: chỗ ngồi, sau đó được tua nâng lên.
        const u = muot((ta - 5.2) / 0.5)
        const [a, b] = Mm.raSan(the.muc, the.muc.tay.T.c)
        o += G(tron(208, a, u), tron(980, Math.min(980, b + 150), u) , 0, 1.05, valiT())
        tren(mo(h, o))
      }
    },
  })

  /* ================= 趋: đàn thiêu thân đang bay tứ phía, đổi hướng cả về ngọn đèn ================= */
  const DEN = [690, 320]
  const thieuThan = (vay) => [-1, 1].map((b) => G(0, 4, b * (12 + 26 * vay), 1, `<ellipse cx="${b * 26}" cy="6" rx="28" ry="17" fill="#e8d7ae" stroke="#fffdf6" stroke-width="5"/>`)).join('') + `<ellipse cx="0" cy="4" rx="12" ry="30" fill="#8a6a4a" stroke="#fffdf6" stroke-width="5"/>` + cham(-6, -18, 4, M.muc) + cham(6, -18, 4, M.muc) + net('M-5-24q-6-16-18-18M5-24q6-16 18-18', '#fffdf6', 5)
  const DAN = [[120, 130, -100], [330, 90, 20], [480, 210, -140], [900, 110, 60], [950, 390, 140], [830, 560, 80], [560, 560, -150], [300, 330, 110], [100, 420, -60], [420, 470, 170], [960, 760, 100], [560, 760, -120], [760, 100, -20], [200, 540, -140]]
  /* 0.4 đêm, thiêu thân bay tứ phía · 2.0 mực kéo dây, đèn bật · 2.6 cả đàn quay đầu · 3.0–6.0 dần bay về quanh đèn · 6.4 lượn quanh đèn. */
  CANH.趋 = canh(8.6, {
    vai: { muc: MUC(248, 'mieng 0 ngang 1.4 cuoi 2.0 o 3.4 cuoi 5.8 cuoito 8.6', 3.4) },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const keo = khoang(ta, 1.2, 2.5, 0.3), giat = xung(ta, 1.9, 2.3)
      voi(p, m, 'P', 404, 726 + 56 * giat, keo)
      p.dy += 8 * giat
      p.gx = ta < 2.2 ? S(ta * 2.6) : 0.9; p.gy = ta < 2.0 ? -0.4 : -0.8
      if (ta > 6.0) { p.mat = 'vui'; haiTua(p, len(ta, 6.0, 0.3), -66, 46) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = ta >= 2.05, am = len(ta, 2.05, 0.3), nh = nhay(ta, 2.1), [dx, dy] = DEN
        let s = nen('#2c3a66') + [[90, 80], [260, 200], [440, 60], [930, 250], [880, 50], [60, 320]].map(([a, b]) => cham(a, b, 6, '#f4efc4')).join('')
        // Quầng sáng và tia đi hết khung, sân vẽ đè lên.
        if (sang) s += mo(am, G(dx, dy, ta * 7, 1, Array.from({ length: 14 }, (_, i) => G(0, 0, i * (360 / 14), 1, mien('M-10 -150L-86 -1100H86L10 -150Z', '#3d4c80'))).join('')) + cham(dx, dy, 250, '#5766a0') + cham(dx, dy, 170, '#8c92b4'))
        s += san(950, '#1f2a4c', '#4a5b92') + mien('M168 106C112 100 92 170 134 192C160 206 190 194 202 172C158 186 130 140 168 106Z', '#f4efc4')
        // Cột đèn và dây kéo.
        s += net(`M868 956V190Q868 130 ${dx + 70} 130Q${dx} 134 ${dx} 210`, '#fffdf6', 40) + net(`M868 956V190Q868 130 ${dx + 70} 130Q${dx} 134 ${dx} 210`, '#8d95a1', 24) + hop(826, 926, 910, 958, 8, '#8d95a1', VT)
        s += mien(`M${dx - 96} ${dy - 26}Q${dx - 84} ${dy - 116} ${dx} ${dy - 116}Q${dx + 84} ${dy - 116} ${dx + 96} ${dy - 26}Z`, '#3aa574', VT) + cham(dx, dy + 4, 56, sang ? '#fff2a8' : '#6a759c', 'stroke="#fffdf6" stroke-width="9"')
        sau(mo(h, s))
        let o = ''
        // Dây công tắc: từ chao đèn vòng xuống chỗ mực.
        const day_ = khoang(ta, 1.2, 2.5, 0.3), giat = xung(ta, 1.9, 2.3), [a, b] = Mm.raSan(the.muc, the.muc.tay.P.c)
        const cx = tron(430, a, day_), cy = tron(690, b, day_)
        o += net(`M${dx - 84} ${dy - 30}Q${f(cx + 10)} ${f(dy + 30)} ${f(cx)} ${f(cy)}`, '#fffdf6', 9) + cham(f(cx), f(cy), 17, '#e2463c', 'stroke="#fffdf6" stroke-width="6"')
        if (nh > 0) o += mo(nh, cham(dx, dy + 4, 84, 'none', 'stroke="#e2231a" stroke-width="15"'))
        o += toe(dx, dy, (ta - 2.05) / 0.5, { n: 14, r: 110, d: 80, w: 16, mau: '#fff2a8' })
        // Đàn thiêu thân.
        DAN.forEach(([X0, Y0, huong], i) => {
          const r = (huong * PI) / 180, lang = Math.min(ta, 2.6)
          const wx = X0 + 34 * S(lang * 2.4 + i) + S(r) * 30 * S(lang * 1.3 + i), wy = Y0 + 28 * C(lang * 2.8 + i * 2) - C(r) * 30 * S(lang * 1.3 + i)
          const u = muot((ta - 2.9 - (i % 5) * 0.16) / 2.4)
          const goc_ = i * 2.4 + (i % 2 ? 1 : -1) * Math.max(0, ta - 3) * 1.5, R = 138 + (i % 3) * 46
          const ox = dx + C(goc_) * R, oy = dy + 30 + S(goc_) * R * 0.78
          const X = tron(wx, ox, u), Y = tron(wy, oy, u)
          const ve = (Math.atan2(dx - X, -(dy - Y)) * 180) / PI, quay = muot((ta - 2.35 - (i % 5) * 0.08) / 0.35)
          const d = ((ve - huong + 540) % 360) - 180
          o += G(kep(X, 56, 968), kep(Y, 56, 900), huong + d * quay, 1.05, thieuThan(Math.abs(S(ta * 17 + i))))
        })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 趣: ngáp mở sách, rồng giấy bật dậy, mực tỉnh hẳn ================= */
  const SACH = [650, 852]
  const trangSach = (mo_) => mien(`M-290 -20Q-150 -74 0 -20Q150 -74 290 -20L290 24Q150 -26 0 28Q-150 -26 -290 24Z`, '#fffdf6', 'stroke="#c9a96a" stroke-width="8" stroke-linejoin="round"') + net('M-250 -22Q-160 -52 -60 -28M-240 -2Q-160 -30 -80 -10M60 -28Q160 -52 250 -22M80 -10Q160 -30 240 -2', '#b9c9da', 7) + net('M0 -20V28', '#c9a96a', 8)
  const bia = () => hop(-190, -96, 190, 22, 16, '#2f6a9a', VT) + hop(-190, -96, -150, 22, 8, '#245478') + cham(20, -38, 34, '#ffc933', 'stroke="#fffdf6" stroke-width="7"')
  /** Đầu rồng: bờm lửa, sừng chia nhánh, mõm dài, râu cong. */
  const dauRong = (kieu) => mien('M-70 60L-134 74L-108 30L-160 10L-112-18L-150-66L-92-62L-88-112L-40-84H40L88-112L92-62L150-66L112-18L160 10L108 30L134 74L70 60Z', '#e2463c', VT)
    + [-1, 1].map((b) => { const D_ = `M${34 * b}-80Q${44 * b}-130 ${74 * b}-166M${46 * b}-122L${20 * b}-154M${58 * b}-146L${98 * b}-140`; return net(D_, '#fffdf6', 30) + net(D_, '#c98a3c', 17) }).join('')
    + mien(goc([[-84, -72, 34], [0, -98, 40], [84, -72, 34], [76, 16, 30], [58, 88, 34], [-58, 88, 34], [-76, 16, 30]]), '#35a562', VT)
    + mat2(0, -34, 36, 24, { gx: -0.6, kieu }) + net('M-64-72L-22-60M64-72L22-60', '#1f7a45', 12)
    + `<ellipse cx="0" cy="50" rx="66" ry="38" fill="#9ddb8a" stroke="#fffdf6" stroke-width="6"/>` + cham(-24, 34, 9, '#1f7a45') + cham(24, 34, 9, '#1f7a45') + net('M-42 56Q0 86 42 56', M.muc, 9) + mien('M-30 66L-22 86L-13 71ZM30 66L22 86L13 71Z', '#fffdf6')
    + net('M-62 40q-60 0-84-40q-8-18 8-24M62 40q60 0 84-40q8-18-8-24', '#ffc933', 9)
  /* 0.5 mực ngáp, mắt díp · 1.5 lật bìa sách · 2.8 rồng giấy bật dậy khỏi trang · 3.4 mực tỉnh hẳn, mắt sáng · 5.8 lật trang tiếp, giấy màu bung ra. */
  CANH.趣 = canh(8.8, {
    vai: { muc: MUC(206, 'mieng 0 ha 1.3 ngang 2.8 o 3.6 cuoito 8.8', 3.5) },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      if (ta < 2.9) { p.mat = 'ngu'; p.q += 0.1 * (1 - len(ta, 2.4, 0.4)) * (0.5 + 0.5 * S(ta * 2.4)) }
      if (ta < 1.3) haiTua(p, khoang(ta, 0.2, 1.3, 0.3), -72, 46)
      voi(p, m, 'P', tron(420, 370, muot((ta - 1.6) / 0.5)), tron(800, 690, muot((ta - 1.6) / 0.5)), khoang(ta, 1.3, 2.3, 0.2))
      voi(p, m, 'P', 390, 790 - 120 * xung(ta, 5.8, 6.4), khoang(ta, 5.6, 6.5, 0.2))
      p.gx = ta < 2.9 ? 0.6 : 0.9; p.gy = ta < 2.9 ? 0.7 : -0.6
      p.dy -= 40 * xung(ta, 3.0, 3.55)
      if (ta > 3.6) p.mat = ta > 6.6 ? 'vui' : 'tron'
      if (ta > 3.8 && ta < 5.5) haiTua(p, khoang(ta, 3.8, 5.5, 0.3), -58, 48)
      if (ta > 6.7) { haiTua(p, len(ta, 6.7, 0.3), -62, 48); p.dy -= 18 * (xung(ta, 6.9, 7.3) + xung(ta, 7.4, 7.8)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), mo_ = muot((ta - 1.6) / 0.6), bat = nay((ta - 2.8) / 0.7), sang = nhay(ta, 3.0), [bx, by] = SACH
        let s = nen(mo_ > 0.5 && ta > 2.8 ? '#ffe9b8' : '#dfe6f6') + san(950, '#c08a55', '#8a5a30')
        if (ta > 2.8) s += mo(len(ta, 2.8, 0.4), G(bx, 420, ta * 9, 1, Array.from({ length: 14 }, (_, i) => G(0, 0, i * (360 / 14), 1, mien('M-10 -120L-84 -1100H84L10 -120Z', '#fff4d6'))).join(''))) + san(950, '#c08a55', '#8a5a30')
        s += hop(336, 876, 964, 906, 10, '#d9a15f', VT) + hop(372, 906, 404, 956, 4, '#8a5a30') + hop(896, 906, 928, 956, 4, '#8a5a30')
        sau(mo(h, s))
        let o = ''
        // Sách: đóng rồi mở.
        if (mo_ < 0.5) o += G(bx, by + 4, 0, 1, bia(), 1 - mo_ * 1.7)
        else o += G(bx, by, 0, (mo_ - 0.5) * 2, trangSach(mo_), 1)
        // Rồng giấy xếp nếp bật dậy.
        if (bat > 0.02) {
          const d = ta - 2.8, lac = (u) => 66 * S(u * 5.2 + d * 3.2) * u
          const P = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return [bx - 10 + lac(u) + 40 * u, by - 14 - 460 * u * bat] })
          for (let i = 0; i < 8; i++) { const [a, b] = P[i], [c, e] = P[i + 1], w = 66 - i * 3; o += mien(`M${f(a - w)} ${f(b)}L${f(c - w + 6)} ${f(e)}L${f(c + w - 6)} ${f(e)}L${f(a + w)} ${f(b)}Z`, i % 2 ? '#2a8a50' : '#4cbf78', VT) + (i > 0 && i < 7 ? mien(`M${f(a + w - 4)} ${f(b)}L${f(a + w + 36)} ${f((b + e) / 2 - 8)}L${f(c + w - 10)} ${f(e)}Z`, '#e2463c', VT) : '') + net(`M${f(a - w * 0.5)} ${f(b - 4)}L${f((a + c) / 2)} ${f((b + e) / 2 + 12)}L${f(a + w * 0.5)} ${f(b - 4)}`, '#ffc933', 10) }
          const [a, b] = P[8]
          o += G(a, b - 30, lac(1) * 0.16, tron(0.4, 1, Math.min(1, bat)), dauRong(ta > 4.6 && ta < 5.6 ? 'vui' : chop(ta, 0.9)))
          if (sang > 0) o += mo(sang, cham(f(a), f(b - 44), 176, 'none', 'stroke="#e2231a" stroke-width="15"'))
          o += toe(bx, 560, (ta - 3.0) / 0.55, { n: 16, r: 230, d: 66, w: 16, mau: '#f2a81a' })
        }
        // Trang lật tiếp, giấy màu bung ra.
        const lat = kep((ta - 5.8) / 0.55)
        if (lat > 0 && lat < 1) { const g = C(lat * PI), cao = S(lat * PI); o += G(bx, 0, 0, 1, mien(`M0 ${by - 20}Q${f(150 * g)} ${f(by - 74 - 130 * cao)} ${f(288 * g)} ${f(by - 22 - 100 * cao)}L${f(288 * g)} ${f(by + 20 - 100 * cao)}Q${f(150 * g)} ${f(by - 26 - 130 * cao)} 0 ${by + 26}Z`, '#fff4d6', 'stroke="#c9a96a" stroke-width="8" stroke-linejoin="round"'), 1) }
        const no = (ta - 6.1) / 1.6
        if (no > 0 && ta < 8.4) for (let i = 0; i < 12; i++) { const goc_ = -PI * (0.12 + (i / 11) * 0.76), r = 320 * muot(Math.min(1, no * 1.6)), X = bx + 40 + C(goc_) * r * 1.05, Y = by - 60 + S(goc_) * r + 160 * no * no; if (X < 972) o += mo(1 - kep((no - 0.7) / 0.3), G(X, Y, i * 60 + ta * 200, 1, hop(-17, -17, 17, 17, 5, ['#3f7fd8', '#2f9e44', '#8a55c9', '#e2463c'][i % 4], 'stroke="#fffdf6" stroke-width="6"'))) }
        // Sao lấp lánh quanh đầu mực tỉnh hẳn.
        if (ta > 3.5) { const [a, b] = Mm.raSan(the.muc, [0, -60]); o += mo(len(ta, 3.5, 0.3), lapLanh([[a - 120, b - 90, 40], [a + 116, b - 122, 34], [a - 132, b + 10, 28]], ta)) }
        tren(mo(h, o))
      }
    },
  })
}
