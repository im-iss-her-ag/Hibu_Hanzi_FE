/* CHỮ TRỪU TƯỢNG · 47. Xã hội, nghề nghiệp, tổ chức   (giao-viec-21.md)
   Mẻ 7: 主 位 台 社 派 贸 销 逻 召 当 绩 功. Hàm nhỏ ở đầu chép từ tt-47.js. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung } = DO_CANH.tien, { toe, so, buoc, vetGio } = DO_CANH.dt, { dauTich, muiTen, bui } = DO_CANH
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s, ky = k) => (k <= 0.01 || ky <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const toi = (m, p, t, X, Y, u = 1, o = {}) => buong(p, t, m.vaoRieng(p, [X, Y]), u, { k: 0.6, ...o })
  const anTay = (p, t) => { p.tay[t] = { c: [phia(t) * 14, -38], k: 0.1, dai: 1, nghi: false } }
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], u = muot((t - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => tron(v, B[j + 1], u)) }
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const gach = (y, mau, vien) => hop(-20, y, 1044, 1044, 0, mau) + net(`M-20 ${y}H1044`, vien, 8)
  const qua = (Q, n = 9) => { const P = [Q[0]]; for (let i = 0; i < Q.length - 1; i++) { const a = Q[i - 1] ?? Q[i], b = Q[i], c = Q[i + 1], d = Q[i + 2] ?? c; for (let j = 1; j <= n; j++) { const u = j / n; P.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u))) } } return P }
  /** Một xúc tu trơn thon đi qua các điểm Q trên sân (gốc ở vai), k: mọc ra tới đâu, w: [nửa bề dày ở gốc, ở chót].
      vien: phần đầu (0…1) không viền giấy, để gốc tua liền vào thân. */
  const tua = (Q, k = 1, w = [15, 11], vien = 0.3, mau = 'var(--muc)') => {
    if (k < 0.04) return ''
    const P = qua(Q), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    const het = L.at(-1) * Math.min(1, k), Qs = P.filter((_, i) => L[i] <= het), T = [], R = []
    if (Qs.length < 3) return ''
    Qs.forEach((q, i) => { const a = Qs[Math.max(0, i - 1)], b = Qs[Math.min(Qs.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / h, ty = (b[1] - a[1]) / h, W = tron(w[0], w[1], L[i] / (het || 1)); T.push([q[0] - ty * W, q[1] + tx * W]); R.push([q[0] + ty * W, q[1] - tx * W]) })
    const ve = (A, B) => 'M' + [...A, ...[...B].reverse()].map(([a, b]) => `${f(a)} ${f(b)}`).join('L') + 'Z', d = ve(T, R), dau = (q, r, m) => cham(f(q[0]), f(q[1]), r, m)
    const j = Math.floor((Qs.length - 1) * vien), dv = ve(T.slice(j), R.slice(j))
    return mien(dv, GIAY, `stroke="${GIAY}" stroke-width="11" stroke-linejoin="round"`) + dau(Qs.at(-1), w[1] + 5.5, GIAY) + mien(d, mau) + dau(Qs.at(-1), w[1], mau) + dau(Qs[0], w[0], mau)
  }
  /** Chót tua vắt ngang cán hay vật đang cầm: một khúc xúc tu trơn, tâm (X, Y), nửa dài r, bề dày w. */
  const cuon = (X, Y, r, w, s = X < 512 ? -1 : 1) => { const d = `M${f(X - s * r * 1.15)} ${f(Y + r * 0.75)}Q${f(X - s * r * 0.1)} ${f(Y - r * 0.35)} ${f(X + s * r * 1.1)} ${f(Y - r * 0.15)}`; return net(d, GIAY, w + 9) + net(d, 'var(--muc)', w) }
  /** Vai của một con (toạ độ sân). t: 'T' hay 'P'. */
  const goVai = (m, p, t, x = 20, y = -25) => m.raSan(p, [phia(t) * x, y])
  const timVe = (mau = M.son) => mien('M0 40C-54 6-52-42-21-42C-7-42 0-30 0-23C0-30 7-42 21-42C52-42 54 6 0 40Z', mau, VN) + E(-22, -24, 8, 11, '#f08a76', 'transform="rotate(40 -22 -24)"')
  const bangPhang = (cx, cy, r, mau = '#fbe3a0') => (r < 3 ? '' : cham(f(cx), f(cy), f(r), mau))
  const giot = (x, y, k, mau = '#7cc0e4') => G(x, y, 0, k, mien('M0-22C10-4 14 4 14 10C14 28-14 28-14 10C-14 4-10-4 0-22Z', mau, vienGiay(6)))

  /* Bọc một vai vào nhóm riêng để bóp, lật cả con mà không đụng tư thế. Trả về hàm (kx, ky, X, Y): co quanh điểm (X, Y). */
  const boc = (m) => { const w = document.createElementNS(NS, 'g'); m.g.before(w); w.append(m.g); return (kx, ky, X, Y) => (Math.abs(kx - 1) < 0.002 && Math.abs(ky - 1) < 0.002 ? w.removeAttribute('transform') : w.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${r2(kx)} ${r2(ky)}) translate(${f(-X)} ${f(-Y)})`)) }
  /** Xúc tu mọc từ vai tới đích P, võng theo (vx, vy). */
  const vuon = (A, P, vx = 0, vy = 30, k = 1, w = [14, 11]) => tua([A, [tron(A[0], P[0], 0.35) + vx, tron(A[1], P[1], 0.35) + vy], [tron(A[0], P[0], 0.72) + vx * 0.8, tron(A[1], P[1], 0.72) + vy * 0.7], P], k, w, 0.25)

  const pha = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('')
  const sao4 = (X, Y, r, mau = '#ffd23c') => (r < 2 ? '' : mien(`M${f(X)} ${f(Y - r)}Q${f(X)} ${f(Y)} ${f(X + r)} ${f(Y)}Q${f(X)} ${f(Y)} ${f(X)} ${f(Y + r)}Q${f(X)} ${f(Y)} ${f(X - r)} ${f(Y)}Q${f(X)} ${f(Y)} ${f(X)} ${f(Y - r)}Z`, mau))
  const theoNguoi = (m, p, s) => `<g transform="matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})">${s}</g>`
  const moi = (t) => t + Math.random().toString(36).slice(2, 7)
  const VIEN = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  /** Cờ trơn một màu, cán đứng ở (x, y), cao H. */
  const coTron = (x, y, H, w, t, mau = '#d23c2c') => { const s = 10 * S(t * 6), d = y - H; return net(`M${f(x)} ${f(y)}V${f(d)}`, '#8d5a2e', 13) + mien(`M${f(x + 5)} ${f(d)}Q${f(x + w / 2)} ${f(d - 14 + s)} ${f(x + w)} ${f(d + 14 + s)}Q${f(x + w / 2)} ${f(d + 34 - s)} ${f(x + 5)} ${f(d + w * 0.56)}Z`, mau, VIEN) + cham(f(x), f(d - 8), 11, '#f2b632') }

  /* ---------- Hàm riêng của mẻ 7 ---------- */
  const chuSo = (x, y, s, co, mau = M.muc, vien = '') => `<text x="${f(x)}" y="${f(y + co * 0.36)}" text-anchor="middle" font-size="${co}" font-weight="800" fill="${mau}"${vien ? ` stroke="${vien}" stroke-width="${f(co * 0.16)}" paint-order="stroke"` : ''}>${s}</text>`
  const aoThan = (y0, mau) => mien(`M-31 ${y0}Q0 ${y0 + 7} 31 ${y0}L29-4Q0 6-29-4Z`, mau)
  /** Tia sáng toả từ (cx, cy) ra hết khung: một lớp phẳng. */
  const tiaKhung = (cx, cy, goc0, mau, n = 14) => { let d = ''; for (let i = 0; i < n; i++) { const a = goc0 + (i / n) * PI * 2, b = a + PI / n; d += `M${f(cx)} ${f(cy)}L${f(cx + C(a) * 1600)} ${f(cy + S(a) * 1600)}L${f(cx + C(b) * 1600)} ${f(cy + S(b) * 1600)}Z` } return mien(d, mau) }
  const mm = (ds) => 'mieng ' + ds

  /* ================= 主: mở khoá vào nhà, chó mừng, ngồi ghế lớn, cả phòng quay về ================= */
  NHAN_VAT.den47 = vat('Cây đèn', 72, 150, goc([[-23, -150, 5], [23, -150, 5], [37, -96, 5], [7, -94, 2], [7, -12, 3], [28, -10, 4], [28, 0, 4], [-28, 0, 4], [-28, -10, 4], [-7, -12, 3], [-7, -94, 2], [-37, -96, 5]]), { x: 10, y: -122, to: 1.15 }, () => [], { mau: { mau: '#f7c64a' }, mauMat: M.muc })
  NHAN_VAT.ghenho47 = vat('Ghế nhỏ', 86, 104, goc([[-35, -100, 12], [35, -100, 12], [33, -52, 3], [43, -50, 4], [43, -32, 4], [33, -30, 2], [32, 0, 4], [20, 0, 4], [19, -30, 2], [-19, -30, 2], [-20, 0, 4], [-32, 0, 4], [-33, -30, 2], [-43, -32, 4], [-43, -50, 4], [-33, -52, 3]]), { x: 13, y: -74, to: 1.2 }, () => [], { mau: { mau: '#d9913f' }, mauMat: M.muc })
  CANH.主 = {
    lon: 3.0, dat: 940, D: 8,
    vai: {
      den: { ai: 'den47', x: 112, y: 730, lon: 0.82, rieng: 1 }, ghe: { ai: 'ghenho47', x: 912, y: 730, lon: 0.82, rieng: 1 },
      muc: { ai: 'muctinh', x: 262, y: 940, lon: 1.2, them: [mm('0 cuoi 1.3 ngang 1.8 cuoito 2.8 cuoi 3.9 cuoito 4.5 cuoi 8')] },
      cho: { ai: 'cho', x: 868, y: 968, lon: 1.0, rieng: 1 }, meo: { ai: 'conmeo', x: 146, y: 972, lon: 0.72, rieng: 1 },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      // Mực: đứng trước cửa, rồi bước tới ghế bành và nhảy lên ngồi.
      const di = muot((ta - 3.3) / 0.65)
      m.x = tron(262, 512, di); m.y = tron(940, 872, di); p.dy -= 90 * S(di * PI)
      p.dat = di > 0.05 ? 0 : 1; p.q += 0.16 * xung(ta, 3.95, 4.35)
      if (ta < 3.2) { p.gx = 0.85; p.gy = ta < 1.8 ? -0.1 : 0.2 } else { p.gx = 0; p.gy = 0 }
      const khoa = khoang(ta, 0.55, 1.85, 0.15)
      if (khoa > 0) toi(m, p, 'P', 400 + 14 * S((ta - 1.15) * 16) * khoang(ta, 1.15, 1.4, 0.05), 790, khoa, { k: 0.7 })
      p.mat = ta > 1.9 && ta < 2.9 ? 'vui' : ta > 4.4 ? 'vui' : null
      if (ta > 3.95) { const u = len(ta, 3.95, 0.3); toi(m, p, 'T', 372, 738, u, { k: 0.8, tr: 1 }); toi(m, p, 'P', 652, 738, u, { k: 0.8, tr: 1 }) }
      // Chó phóng ra khỏi cửa rồi mừng.
      const c = the.cho, mc = vai.cho.m, ra = muot((ta - 1.8) / 0.55), vao = muot((ta - 3.2) / 0.35)
      c.hien = ta > 1.8 ? 0.55 + 0.45 * ra : 0; c.dat = ra > 0.95 ? 1 : 0
      mc.x = tron(tron(610, 850, ra), 876, vao); mc.y = tron(tron(880, 962, ra), 972, vao); c.dy -= 170 * S(ra * PI) + 34 * Math.abs(S(ta * 9)) * khoang(ta, 2.35, 3.2, 0.1)
      c.mat = ta < 4.0 ? 'vui' : null
      // Trong nhà: đèn, ghế nhỏ, mèo.
      const trong = muot((ta - 3.2) / 0.35), quay = muot((ta - 4.05) / 0.45)
      for (const [ten, sg] of [['den', 1], ['ghe', -1], ['meo', 1], ['cho', -1]]) {
        const q = the[ten]
        if (ten !== 'cho') { q.hien = ta > 3.2 ? trong : 0; q.mat = ta < 4.05 ? 'ngu' : ta > 4.5 ? 'vui' : null }
        if (ta > 3.3) { q.rot += 11 * sg * quay + (ta > 4.6 ? 2 * sg * S(ta * 4) : 0); q.gx = sg * quay; q.gy = (ten === 'den' || ten === 'ghe' ? 0.3 : -0.7) * quay; q.dy -= 26 * xung(ta, 4.15, 4.55) }
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      const chia = (X, Y, g) => G(X, Y, g, 1.15, net('M-6 0H-10', '#f2b632', 6) + cham(-30, 0, 24, 'none', 'stroke="#fffdf6" stroke-width="17"') + cham(-30, 0, 24, 'none', 'stroke="#c99a2a" stroke-width="10"') + net('M-4 0H70M52 2V24M70 2V20', '#fffdf6', 20) + net('M-4 0H70M52 2V24M70 2V20', '#f2b632', 12) + net('M-30 24L-44 66M-44 66H-28', '#c99a2a', 10) + net('M-52 16L-78 46M-78 46L-66 58', '#f2b632', 10))
      return (ta, the, { hien }) => {
        const h = kep(hien), trong = muot((ta - 3.15) / 0.35), p = the.muc
        // Mặt ngoài: tường, mái, cửa.
        let ngoai = nen('#c9dcee') + mien('M-20 250L512 40L1044 250V300H-20Z', '#b5503c', VIEN) + hop(-20, 270, 1044, 1044, 0, '#f0c795') + net('M-20 420H360M-20 600H360M860 420H1044M860 600H1044M-20 780H360M860 780H1044', '#dfae79', 8)
        const mo_ = muot((ta - 1.6) / 0.4), den = muot((ta - 2.55) / 0.2)
        ngoai += hop(420, 340, 804, 940, 14, '#8a5a34', VIEN) + hop(446, 366, 778, 940, 6, pha('#3a2c38', '#ffe3a0', den))
        if (den > 0) ngoai += mien('M580 366h64v40h-64Z', '#8a5a34') + mien('M556 408h112l-20 52h-72Z', '#f7c64a', VIEN)
        const k = 1 - 0.86 * mo_
        ngoai += `<g transform="translate(778 0) scale(${r2(k)} 1) translate(-778 0)">` + hop(446, 366, 778, 940, 6, '#b86a34', 'stroke="#7d4520" stroke-width="10"') + hop(486, 410, 738, 600, 10, 'none', 'stroke="#96542a" stroke-width="12"') + hop(486, 660, 738, 890, 10, 'none', 'stroke="#96542a" stroke-width="12"') + cham(486, 790, 22, '#f2b632', VIEN) + cham(486, 790, 6, '#5d3a22') + '</g>'
        ngoai += gach(940, '#a9805a', '#7d5a3a')
        // Trong nhà: phòng ấm, ghế bành lớn.
        let noi = nen('#f6d9a8') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => net(`M${60 + i * 130} -20V770`, '#efc98e', 26)).join('') + gach(780, '#b9804c', '#8a5a30') + E(512, 975, 420, 66, '#c95a5a') + hop(394, 130, 630, 300, 10, '#bfe3f5', 'stroke="#8a5a30" stroke-width="16"') + net('M512 130V300M394 214H630', '#8a5a30', 10)
        noi += mien('M326 900V520Q326 400 512 400Q698 400 698 520V900Z', '#9b3a48', VIEN) + net('M372 520Q512 452 652 520', '#b8525e', 14) + [[430, 560], [594, 560], [512, 520]].map(([X, Y]) => cham(X, Y, 11, '#f2b632')).join('')
        sau(mo(h, trong < 1 ? ngoai + mo(trong, noi) : noi))
        let o = ''
        if (trong < 1) {
          // Chùm chìa khoá: rút ra, tra vào ổ.
          const u = khoang(ta, 0.55, 1.85, 0.15)
          if (u > 0.05 && ta < 1.95) { const [bx, by] = m.raSan(p, p.tay.P.c), xoay = 90 * muot((ta - 1.2) / 0.2); o += G(bx, by, 0, nay(kep((ta - 0.55) / 0.35)), chia(30, -6, xoay * 0.35)) + cuon(bx, by, 18, 20, 1) }
          o += toe(486, 790, (ta - 1.38) / 0.35, { n: 8, r: 34, d: 56, w: 14, mau: '#f2b632' })
          if (ta > 1.38 && ta < 2.0) o += chuSo(400, 610, 'cạch!', 74, '#fffdf6', '#5d3a22')
          o = mo(1 - trong, o)
        }
        if (trong > 0) {
          // Mặt ghế và hai tay ghế che phần dưới của mực.
          let ghe = hop(352, 866, 672, 950, 26, '#b8525e', VIEN) + net('M372 952v30M652 952v30', '#5d3a22', 24)
          for (const X of [300, 648]) ghe += hop(X, 724, X + 76, 952, 34, '#9b3a48', VIEN) + E(X + 38, 736, 50, 30, '#b8525e', VIEN)
          o += mo(trong, ghe)
          if (ta > 4.15) { const [a] = [len(ta, 3.95, 0.3)]; if (a > 0.9) o += cuon(372, 728, 24, 27, -1) + cuon(652, 728, 24, 27, 1) }
          // Vương miện nhỏ.
          const vm = nay((ta - 5.2) / 0.4)
          if (vm > 0.02) { const [X, Y] = m.raSan(p, [0, -126]); o += G(X, Y - 16, 0, vm, mien('M-52 4L-60-58L-28-30L0-72L28-30L60-58L52 4Z', '#ffd23c', VIEN) + cham(-60, -60, 9, '#e2402f') + cham(0, -74, 10, '#e2402f') + cham(60, -60, 9, '#e2402f') + net('M-44-10H44', '#c99a2a', 9)) + toe(X, Y - 46, (ta - 5.4) / 0.55, { n: 12, r: 90, d: 80, w: 16, mau: '#f2a81c' }) }
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 位: tìm ghế số 7 trong rạp, ngồi vừa khít ================= */
  const X_GHE = [132, 322, 512, 702, 892]
  const AN47 = (tre) => mm('0 cuoi 4.9 ' + [0, 1, 2, 3, 4, 5].map((i) => `ha ${f(5.2 + tre + i * 0.5)} cuoi ${f(5.45 + tre + i * 0.5)}`).join(' ') + ' cuoi 8')
  CANH.位 = {
    lon: 3.0, dat: 990, D: 8,
    vai: Object.assign(Object.fromEntries([['n5', 0, 'lam'], ['n6', 1, 'luc'], ['n8', 3, 'hong'], ['n9', 4, 'nghe']].map(([ten, i, mau], j) => [ten, { ai: 'muctinh', x: X_GHE[i], y: 704, lon: 0.9, them: ['aomau ' + mau, AN47(j * 0.11)] }])),
      { muc: { ai: 'muctinh', x: 132, y: 990, lon: 1.1, them: ['aomau cam', mm('0 ngang 2.5 cuoito 3.9 cuoi 4.9 ha 5.3 cuoi 5.55 ha 5.8 cuoi 6.05 ha 6.3 cuoi 6.55 ha 6.8 cuoi 8')] } }),
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const [X] = moc(ta, [[0, 132], [1.05, 132], [1.45, 322], [1.95, 322], [2.35, 512], [8, 512]])
      const di = xung(ta, 1.05, 1.45) + xung(ta, 1.95, 2.35), ngoi = muot((ta - 3.05) / 0.4)
      m.x = X; m.y = tron(990, 704, ngoi)
      p.dy -= 14 * Math.abs(S((ta - 1.05) * PI * 5)) * (di > 0.01 ? 1 : 0) + 36 * S(ngoi * PI); p.dat = ngoi > 0.05 ? 0 : 1; p.q += 0.18 * xung(ta, 3.4, 3.8)
      // Dò số: ngước lên, không phải thì lắc đầu.
      if (ta < 2.9) { p.gy = -1; p.gx = 0.3; p.rot += 7 * S(ta * 16) * (khoang(ta, 0.75, 1.05, 0.08) + khoang(ta, 1.65, 1.95, 0.08)); p.mat = ta > 2.45 ? 'vui' : null }
      else { p.gx = 0; p.gy = ta > 4.3 ? 0.2 : 0; p.mat = ta > 3.4 && ta < 4.3 ? 'vui' : null }
      if (ta < 3.1) toi(m, p, 'P', m.x + 116, m.y - 128, 1 - len(ta, 2.95, 0.15), { k: 0.7, tr: 1 })
      const an = len(ta, 4.9, 0.3)
      for (const ten of ['n5', 'n6', 'n8', 'n9', 'muc']) {
        const q = the[ten]
        if (ten !== 'muc') { q.dat = 0; q.gx = ta > 3.1 && ta < 3.9 ? (ten < 'n7' ? 0.9 : -0.9) : 0; q.mat = ta > 4.2 && ta < 4.9 ? 'tron' : ta > 4.9 ? 'vui' : null }
        if (an > 0) { buong(q, 'T', [-16, -6], an, { k: 0.35, tr: 1 }); buong(q, 'P', [16, -6], an, { k: 0.35, tr: 1 }); q.mat = 'vui'; q.dy += 3 * S(ta * 12 + vai[ten].m.x) }
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, co = boc(m)
      return (ta, the, { hien }) => {
        const h = kep(hien), toi_ = muot((ta - 4.2) / 0.3), ngoi = muot((ta - 3.05) / 0.4), mau = (a, b) => pha(a, b, toi_)
        const k = tron(1, 0.82, ngoi); co(k, k, m.x, m.y)
        let s = nen(mau('#7a2e3c', '#1c1a30')) + Array.from({ length: 9 }, (_, i) => net(`M${i * 128} -20V240`, mau('#8f3a48', '#26233d'), 40)).join('') + gach(830, mau('#8a5a44', '#2a2438'), mau('#5d3a2a', '#171425'))
        // Đèn tắt: ánh màn hình hắt một vệt sáng sau lưng ghế, mực vẫn đen rõ.
        if (toi_ > 0) s += mo(toi_ * 0.3, mien('M200 1044L-20 210H1044L824 1044Z', '#9fe0ff'))
        X_GHE.forEach((X, i) => {
          const nhay = i === 2 && ta > 2.75 && ta < 3.45 && (ta * 4) % 1 < 0.6, xem = (i === 0 && ta > 0.6 && ta < 1.05) || (i === 1 && ta > 1.5 && ta < 1.95)
          s += hop(X - 86, 250, X + 86, 720, 46, nhay ? '#ff4b3a' : mau('#c94652', '#7a3550'), nhay ? 'stroke="#ffd23c" stroke-width="12"' : VIEN) + hop(X - 84, 690, X + 84, 770, 24, mau('#a83a48', '#5f2b42'), VIEN) + net(`M${X - 50} 772v60M${X + 50} 772v60`, mau('#4a3a44', '#2a2438'), 20)
          s += cham(X, 322, 52, nhay ? '#ffd23c' : xem ? '#ffe27a' : '#fdf3e4', VIEN) + chuSo(X, 322, i + 5, 70)
        })
        sau(mo(h, s))
        let o = ''
        if (ta < 3.1) { const [bx, by] = m.raSan(the.muc, the.muc.tay.P.c), a = 1 - len(ta, 2.9, 0.2); o += mo(a, G(bx + 52, by - 16, -6, 1, hop(-64, -46, 64, 46, 12, '#ffe9a8', VIEN) + net('M-34-40v80', '#c99a2a', 6, 'stroke-dasharray="6 10"') + chuSo(14, 0, 7, 72, '#b32d35')) + cuon(bx, by, 17, 19, 1)) }
        o += toe(512, 704, (ta - 3.42) / 0.4, { n: 9, r: 100, d: 60, w: 16, mau: '#fffdf6', g0: -200, g1: 20 })
        if (ta > 3.42 && ta < 4.1) o += chuSo(742, 190, 'phụp!', 80, '#fffdf6', '#3a1820')
        // Bỏng ngô.
        if (ta > 4.9) X_GHE.forEach((X, i) => {
          const u = len(ta, 4.9, 0.3), Y = 686, q = (ta * 2 + i * 0.37) % 1
          let b = mien('M-38-26H38L28 38H-28Z', '#fffdf6', 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"') + mien('M-24-26H-10L-8 38H-18ZM4-26H18L12 38H2Z', '#d52f3c')
          for (const [a, c] of [[-26, -30], [-8, -36], [12, -34], [28, -28], [2, -28]]) b += cham(a, c, 12, '#ffe08a', 'stroke="#fffdf6" stroke-width="4"')
          o += mo(u, G(X, Y, 0, 1, b) + cuon(X - 38, Y + 6, 14, 17, -1) + cuon(X + 38, Y + 6, 14, 17, 1))
          if (ta > 5.2 && q < 0.7) o += cham(f(X + 30 * S((q / 0.7) * PI)), f(tron(Y - 34, 602, q / 0.7)), 11, '#ffe08a', 'stroke="#fffdf6" stroke-width="4"')
        })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 台: bục tròn đỏ trồi lên, mực bước lên, đèn rọi ================= */
  CANH.台 = {
    lon: 3.0, dat: 950, D: 7.6,
    vai: { muc: { ai: 'muctinh', x: 126, y: 950, lon: 1.15, them: [mm('0 ngang 0.8 o 2.0 cuoi 2.8 cuoito 3.5 cuoi 5.6 cuoito 7.6')] } },
    dien: [],
    /** Mặt bục đang cao tới đâu. */
    mat(ta) { return 920 - 230 * muot((ta - 0.65) / 1.15) - 84 * muot((ta - 4.15) / 0.3) },
    nhun(ta) { return ta > 5.7 ? Math.abs(S((ta - 5.7) * PI * 1.6)) * len(ta, 5.7, 0.3) : 0 },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, u = muot((ta - 2.15) / 0.55), top = this.mat(ta)
      m.x = tron(126, 512, u); m.y = tron(950, top + 6, u); p.dy -= 34 * S(u * PI) + 15 * this.nhun(ta); p.dat = u > 0.05 && u < 0.97 ? 0 : 1
      p.q += 0.14 * xung(ta, 2.68, 3.0)
      if (ta < 2.1) { p.gx = 0.9; p.gy = tron(0.6, -0.3, muot((ta - 0.65) / 1.15)) } else { p.gx = 0; p.gy = ta < 3.4 && ta > 2.9 ? -0.9 : 0 }
      const cui = khoang(ta, 3.4, 4.1, 0.2) + khoang(ta, 4.6, 5.3, 0.2)
      p.q += 0.2 * cui; p.mat = cui > 0.5 ? 'ngu' : ta > 5.6 ? 'vui' : null
      if (ta > 3.3) { const a = len(ta, 3.3, 0.3); buong(p, 'T', [-58, -40 - 34 * this.nhun(ta)], a, { k: 0.7 }); buong(p, 'P', [58, -40 - 34 * this.nhun(ta)], a, { k: 0.7 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), top = this.mat(ta), roi = muot((ta - 2.75) / 0.2), nhay = ta > 2.8 && ta < 3.5 && (ta * 5) % 1 < 0.5, n = this.nhun(ta)
        let s = nen('#2f2a44') + gach(900, '#4a4262', '#6a608a')
        if (roi > 0) s += mo(roi * 0.34, mien(`M410 -20H614L820 ${f(top)}Q512 ${f(top + 90)} 204 ${f(top)}Z`, '#fff1a8'))
        // Miệng hố trên sàn, rồi bục trồi lên.
        const ra = muot((ta - 0.45) / 0.25)
        s += mo(ra, E(512, 922, 322, 66, '#1c1830'))
        if (ta > 0.62) {
          const cao = 920 - top, day = 922, t = top - 10 * n
          s += mien(`M212 ${f(t)}V${day}Q512 ${day + 92} 812 ${day}V${f(t)}Z`, '#c42f3c', VIEN) + net(`M222 ${f(t + cao * 0.86 + 6)}Q512 ${f(t + cao * 0.86 + 76)} 802 ${f(t + cao * 0.86 + 6)}`, '#8f1f30', 16)
          s += E(512, f(t), 300, 56, nhay ? '#ff8a6a' : '#e4525c', `stroke="${nhay ? '#fff6c0' : '#ffd23c'}" stroke-width="${nhay ? 22 : 14}"`)
          // Bục mở mắt cười.
          const mat = nay((ta - 5.55) / 0.35)
          if (mat > 0.02) {
            const Y = t + 140
            let k = ''
            for (const X of [-70, 70]) k += ta > 6.5 ? net(`M${X - 30} 8q30-40 60 0`, '#fffdf6', 17) : cham(X, 0, 36, '#fffdf6') + cham(X, -10, 19, '#1d1a16') + cham(X + 7, -17, 6, '#fffdf6')
            k += mien(`M-46 44Q0 ${f(96 + 16 * n)} 46 44Z`, '#5a1720', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + cham(-140, 36, 22, '#ff9a8a') + cham(140, 36, 22, '#ff9a8a')
            s += G(512, Y, 0, mat, k)
          }
          if (ta < 1.85) for (let i = 0; i < 7; i++) { const X = 232 + i * 94; s += net(`M${X} ${f(960 + (i % 2) * 14)}l${(i % 2 ? 1 : -1) * 18} 22`, '#8a80b0', 9) }
        }
        sau(mo(h, s))
        let o = ''
        if (roi > 0) o += mo(roi, hop(440, -30, 584, 46, 16, '#56616b', VIEN) + E(512, 50, 62, 20, '#fff1a8'))
        o += toe(512, f(top), (ta - 2.7) / 0.4, { n: 10, r: 200, d: 90, w: 18, mau: '#ffd23c', g0: -10, g1: 190 })
        if (ta > 5.8) for (const [X, Y, r, f0] of [[140, 260, 34, 0], [880, 300, 30, 2], [220, 120, 22, 4], [820, 110, 28, 1]]) o += sao4(X, Y, r * Math.abs(S(ta * 4 + f0)), '#ffd23c')
        ve(mo(h, o))
      }
    },
  }

  /* ================= 社: bốn nghề ở bốn góc quảng trường giúp nhau thành một vòng ================= */
  const nonDO = (ve, goc = [0, -108], thu = 1) => ({ lop: 'truoc', thu, goc, vien: 1, ve })
  DO_THEM.thu47 = () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-34, '#2f8a5a') + vach('M-24-36L22-2', '#8a5a2e', 6) + mien('M10-22H30V-4H10Z', '#c9822e') }, nonDO(mien('M-32-92Q-34-128 0-132Q34-128 32-92Q0-102-32-92Z', '#2f8a5a') + mien('M-34-92Q0-104 34-92L38-84Q0-92-38-84Z', '#1f5c3c') + mien('M-11-118H11V-104H-11Z', '#fffdf6') + vach('M-11-117L0-109L11-117', '#2f8a5a', 2.6))]
  DO_THEM.banhmi47 = () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-34, '#e2793a') + mien('M-18-32H18L20 0H-20Z', '#fffdf6') }, nonDO(mien('M-24-96V-116Q-46-122-38-140Q-30-154-14-146Q0-162 14-146Q30-154 38-140Q46-122 24-116V-96Q0-104-24-96Z', '#fffdf6', 'stroke="#c9c2b4" stroke-width="3"') + vach('M-10-104v-12M0-106v-14M10-104v-12', '#c9c2b4', 2.4))]
  DO_THEM.giao47 = () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-34, '#7a5ab4') + mien('M-15-36L0-18L15-36L8-37L0-27L-8-37Z', '#fffdf6') + cham(0, -12, 3, '#fffdf6') }, nonDO(cham(0, -133, 16, '#4a3426', 'stroke="#fffdf6" stroke-width="2.5"') + mien('M-33-92Q-30-126 0-126Q30-126 33-92Q14-112 0-104Q-14-112-33-92Z', '#4a3426') + vach('M-28-140L24-126', '#e2402f', 4), [0, -112])]
  DO_THEM.quet47 = () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-34, '#f2b632') + vach('M-30-20H30', '#fffdf6', 6) }, nonDO(mien('M0-150Q6-146 58-94Q28-86 0-86Q-28-86-58-94Q-6-146 0-150Z', '#e6c67c') + vach('M-36-110Q0-102 36-110M-18-130Q0-126 18-130', '#b98f42', 2.6))]
  const O_XA = { thu: [206, 500], banh: [818, 500], giao: [846, 948], quet: [178, 948] }
  const bongBanh = () => mien('M-44 6Q-48-30-12-32Q34-40 46-8Q50 18 24 20H-30Q-44 20-44 6Z', '#d98f3c', VIEN) + net('M-20-22l8 20M2-26l8 20M24-22l8 18', '#f7d08a', 7)
  const laThu = () => hop(-44, -28, 44, 28, 6, '#fffdf6', 'stroke="#c9a56a" stroke-width="6"') + net('M-40-24L0 6L40-24', '#c9a56a', 6) + cham(0, 6, 10, '#d52f3c')
  const boHoa = () => net('M0 42V-4', '#4f9a4a', 11) + [0, 72, 144, 216, 288].map((a) => cham(f(C((a * PI) / 180) * 19), f(-18 + S((a * PI) / 180) * 19), 15, '#f27a9b', 'stroke="#fffdf6" stroke-width="5"')).join('') + cham(0, -18, 13, '#ffd23c')
  CANH.社 = {
    lon: 3.0, dat: 948, D: 8.6,
    vai: {
      thu: { ai: 'muctinh', x: 206, y: 500, lon: 0.78, them: ['thu47', mm('0 cuoi 0.6 ha 1.1 cuoi 8.6')] },
      banh: { ai: 'muctinh', x: 818, y: 500, lon: 0.78, them: ['banhmi47', mm('0 cuoi 1.7 cuoito 2.1 ha 2.5 cuoi 8.6')] },
      giao: { ai: 'muctinh', x: 846, y: 948, lon: 0.86, them: ['giao47', mm('0 cuoi 2.9 cuoito 3.3 cuoi 8.6')] },
      quet: { ai: 'muctinh', x: 178, y: 948, lon: 0.86, them: ['quet47', mm('0 ngang 4.7 o 4.95 cuoito 5.6 cuoi 8.6')] },
      be: { ai: 'muctinh', x: 676, y: 956, lon: 0.52, them: ['aomau hong', mm('0 cuoi 4.6 ha 5.0 cuoito 8.6')] },
    },
    dien: [],
    sua(the, ta, vai) {
      const be = the.be, mb = vai.be.m, g = the.giao, mg = vai.giao.m
      const dat = muot((ta - 3.0) / 1.4), ve_ = muot((ta - 5.2) / 0.7)
      mb.x = tron(676, 352, dat); mg.x = tron(tron(846, 636, muot((ta - 3.0) / 1.0)), 846, ve_)
      const di = khoang(ta, 3.0, 4.4, 0.1)
      be.dy -= 16 * Math.abs(S(ta * 9)) * di; g.dy -= 12 * Math.abs(S(ta * 9 + 1.5)) * khoang(ta, 3.0, 4.0, 0.1)
      // Cô dắt bé: hai tua nối nhau.
      const nam = khoang(ta, 2.85, 4.1, 0.15)
      if (nam > 0) { const X = (mb.x + 40 + mg.x - 50) / 2, Y = 906; toi(mg, g, 'T', X + 4, Y, nam, { k: 0.5, tr: 1 }); toi(mb, be, 'P', X - 4, Y, nam, { k: 0.5, tr: 1 }) }
      if (ta < 4.45) toi(mb, be, 'T', mb.x - 62, 912, 1, { k: 0.6, tr: 1 })
      else toi(mb, be, 'T', tron(mb.x - 62, 270, muot((ta - 4.5) / 0.4)), 898, 1 - len(ta, 5.3, 0.3), { k: 0.6, tr: 1 })
      const q = the.quet, mq = vai.quet.m
      if (ta > 4.75) toi(mq, q, 'P', 262, 888, len(ta, 4.75, 0.3), { k: 0.7, tr: 1 })
      if (ta < 4.6) q.rot += 7 * S(ta * 5)
      // Ai được giúp thì vui.
      the.banh.mat = ta > 1.6 ? 'vui' : null; g.mat = ta > 2.8 ? 'vui' : null; q.mat = ta > 5.0 ? 'vui' : ta < 4.6 ? null : 'tron'; the.thu.mat = ta > 5.8 ? 'vui' : null; be.mat = ta > 5.0 ? 'vui' : null
      be.gx = ta < 4.6 ? -0.8 : -1; g.gx = ta < 2.9 ? 0.2 : -0.8; g.gy = ta > 1.8 && ta < 2.8 ? -0.8 : 0
      the.thu.gx = ta < 1.7 ? 1 : 0; the.banh.gx = ta < 1.7 ? -0.9 : ta < 2.9 ? 0.2 : 0; the.banh.gy = ta > 1.9 && ta < 2.8 ? 0.8 : 0; q.gx = ta > 4.4 && ta < 6 ? 0.8 : 0
      buong(the.thu, 'P', [46, -84], khoang(ta, 0.5, 0.95, 0.15), { k: 0.7 }); buong(the.banh, 'P', [46, -80], khoang(ta, 1.75, 2.15, 0.15), { k: 0.7 })
      const vay = len(ta, 6.1, 0.3), l = S(ta * 9)
      for (const [ten, t, sg] of [['thu', 'T', -1], ['banh', 'P', 1], ['giao', 'P', 1], ['quet', 'T', -1]]) if (vay > 0) buong(the[ten], t, [sg * (50 + 8 * l), -88 + 10 * l * sg], vay, { k: 0.7 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), V = x.vai
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = muot((ta - 5.9) / 0.4)
        let s = nen('#b9dcae') + mien('M230 300H794L1070 1044H-46Z', '#ead5a8', 'stroke="#c9ae7c" stroke-width="10"') + net('M150 520H874M84 700H940M10 892H1014M392 300L292 1044M512 300V1044M632 300L732 1044', '#d9bf8c', 7)
        // Góc thư: thùng thư. Góc bánh: mái hiên sọc. Góc cô giáo: bảng con.
        s += hop(36, 300, 128, 420, 22, '#2f8a5a', VIEN) + hop(56, 334, 108, 350, 6, '#1d1a16') + net('M82 420V500', '#56616b', 18)
        s += net('M706 240V470M932 240V470', '#8d5a2e', 14) + mien('M676 250L712 180H926L962 250Z', '#fffdf6', VIEN) + mien('M712 180H752L736 250H676ZM802 180H846L850 250H790ZM892 180H926L962 250H906Z', '#d9543c')
        s += net('M966 800V940', '#8d5a2e', 14) + hop(900, 700, 1016, 800, 8, '#3c7a5a', 'stroke="#c9924a" stroke-width="10"') + net('M924 730h44M924 758h64', '#fffdf6', 7)
        // Vòng nối đỏ hiện dần.
        const DOAN = [['M306 420Q512 330 718 420', 0.6, 1.0], ['M914 500Q990 640 930 790', 1.85, 1.0], ['M742 990Q512 1040 282 990', 3.0, 2.0], ['M86 828Q40 660 112 520', 5.2, 0.6]]
        for (const [d, t0, T] of DOAN) {
          const u = muot((ta - t0) / T)
          if (u <= 0.01) continue
          if (sang > 0) s += mo(sang * (0.7 + 0.3 * S(ta * 8)), net(d, '#ffd23c', 46))
          s += `<path d="${d}" pathLength="100" fill="none" stroke="#fffdf6" stroke-width="28" stroke-linecap="round" stroke-dasharray="${f(100 * u)} 130"/><path d="${d}" pathLength="100" fill="none" stroke="#d52f3c" stroke-width="16" stroke-linecap="round" stroke-dasharray="${f(100 * u)} 130"/>`
        }
        sau(mo(h, s))
        let o = ''
        const bay = (t0, T, A, B, cao, hinh) => { const u = (ta - t0) / T; return u <= 0 ? '' : u < 1 ? G(tron(A[0], B[0], u), tron(A[1], B[1], u) - cao * S(u * PI), 30 * S(u * PI * 2), 1, hinh) : '' }
        const tay = (ten, t) => V[ten].m.raSan(the[ten], the[ten].tay[t].c)
        // Thư bay từ người đưa thư sang tiệm bánh.
        if (ta < 0.6) { const [X, Y] = tay('thu', 'P'); o += G(X + 20, Y - 14, 0, 0.9, laThu()) + cuon(X, Y, 14, 16, 1) }
        o += bay(0.6, 1.0, [296, 340], [732, 420], 150, laThu())
        if (ta >= 1.6 && ta < 2.6) o += G(726, 430, -8, 1, laThu())
        // Bánh từ tiệm bánh sang cô giáo.
        if (ta < 1.85) { const [X, Y] = tay('banh', 'T'); o += G(X - 14, Y - 8, 0, 0.9, bongBanh()) + cuon(X, Y, 14, 16, -1) }
        o += bay(1.85, 0.95, [760, 360], [780, 830], 130, bongBanh())
        if (ta >= 2.8) { const [X, Y] = tay('giao', 'P'); o += G(X + 16, Y - 10, 8, 0.85, bongBanh()) + cuon(X, Y, 14, 16, 1) }
        // Bé cầm hoa đem tặng người quét đường.
        if (ta < 4.95) { const [X, Y] = tay('be', 'T'); o += G(X - 4, Y - 26, -10, 1, boHoa()) + cuon(X, Y, 12, 14, -1) }
        else { const [X, Y] = tay('quet', 'P'); o += G(X + 6, Y - 30, 10, 1.1, boHoa()) + cuon(X, Y, 15, 17, 1) }
        o += toe(270, 850, (ta - 4.98) / 0.45, { n: 9, r: 60, d: 60, w: 14, mau: '#f27a9b' })
        // Chổi của người quét.
        { const [X, Y] = tay('quet', 'T'); o += net(`M${f(X + 26)} ${f(Y - 70)}L${f(X - 36)} ${f(Y + 38)}`, '#fffdf6', 21) + net(`M${f(X + 26)} ${f(Y - 70)}L${f(X - 36)} ${f(Y + 38)}`, '#b0713a', 13) + G(X - 38, Y + 40, 30, 0.9, mien('M-16-8H16L36 38Q0 46-36 38Z', '#e8b64c', VIEN) + net('M-14 8L-22 34M0 8V36M14 8L22 34', '#b9852c', 5)) + cuon(X, Y, 15, 17, -1) }
        for (const [X, Y] of [[512, 400], [950, 660], [512, 1000], [62, 670]]) if (sang > 0) o += sao4(X, Y - 20, 30 * sang * Math.abs(S(ta * 4 + X)), '#f2a81c')
        ve(mo(h, o))
      }
    },
  }

  /* ================= 派: đám đông tách hai phe, con giữa bị kéo qua kéo lại ================= */
  const PHE = [[[205, 662], [105, 662]], [[348, 662], [262, 662]], [[205, 892], [105, 892]], [[348, 892], [262, 892]], [[676, 662], [762, 662]], [[819, 662], [919, 662]], [[676, 892], [762, 892]], [[819, 892], [919, 892]]]
  const HO = mm('0 ngang 1.8 cuoi 3.7 ' + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `ha ${f(4.0 + i * 0.5)} ngang ${f(4.2 + i * 0.5)}`).join(' ') + ' ngang 8')
  CANH.派 = {
    lon: 3.0, dat: 960, D: 8,
    vai: Object.assign(Object.fromEntries(PHE.map((q, i) => ['p' + i, { ai: 'muctinh', x: q[0][0], y: q[0][1], lon: 0.7, them: [HO] }])), { muc: { ai: 'muctinh', x: 512, y: 962, lon: 1.1, them: [mm('0 cuoi 1.8 o 3.8 meo 5.2 ngang 6.0 meo 8')] } }),
    dien: [],
    /** Con giữa đang bị kéo về đâu (-1 trái, 1 phải). */
    keo(ta) { return ta > 6.0 ? S((ta - 6.0) * PI * 1.35) * len(ta, 6.0, 0.2) : 0 },
    sua(the, ta, vai) {
      const tach = muot((ta - 1.85) / 1.2), nhon = 1 - muot((ta - 1.6) / 0.3)
      PHE.forEach(([A, B], i) => {
        const p = the['p' + i], m = vai['p' + i].m, trai = i < 4
        m.x = tron(A[0] + 18 * S(ta * 5 + i * 2.1) * nhon, B[0], tach); m.y = A[1]
        p.dy -= 14 * Math.abs(S(ta * 7 + i)) * nhon + 20 * Math.abs(S(ta * 11 + i)) * khoang(ta, 1.9, 3.0, 0.15)
        p.gx = nhon > 0.5 ? S(ta * 3 + i * 1.7) : trai ? 0.9 * muot((ta - 3.4) / 0.3) : -0.9 * muot((ta - 3.4) / 0.3)
        const ho = muot((ta - 3.8) / 0.25)
        if (ho > 0) { p.rot += (trai ? 7 : -7) * ho + 4 * S(ta * 9 + (trai ? 0 : PI)) * ho; p.dy -= 16 * Math.max(0, S(ta * PI * 4 + (trai ? 0 : PI))) * ho; p.mat = 'chat'; buong(p, trai ? 'P' : 'T', [trai ? 46 : -46, -78 - 14 * S(ta * PI * 4)], ho, { k: 0.7 }) }
      })
      // Cờ: con ngoài cùng hàng sau giữ cán.
      const co = len(ta, 2.5, 0.35)
      if (co > 0) { toi(vai.p0.m, the.p0, 'T', 50, 596, co, { k: 0.6, tr: 1 }); toi(vai.p5.m, the.p5, 'P', 974, 596, co, { k: 0.6, tr: 1 }) }
      const p = the.muc, m = vai.muc.m, k = this.keo(ta)
      m.x = 512 + 66 * k; p.rot += 13 * k; p.dy -= 16 * Math.abs(k)
      if (ta < 1.8) { p.gx = S(ta * 4); p.mat = null }
      else if (ta < 3.8) { p.gx = S((ta - 1.8) * 4.2); p.mat = 'tron' }
      else if (ta < 6.0) { p.gx = S((ta - 3.8) * PI * 2); p.mat = ta > 5.2 ? 'buon' : 'tron' }
      else { p.gx = Math.sign(k); p.mat = 'chat' }
      if (ta > 6.0) { buong(p, 'T', [-62, -52], kep(-k * 1.6), { k: 0.5 }); buong(p, 'P', [62, -52], kep(k * 1.6), { k: 0.5 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      const co = (X, w, mau, t, pha_) => { const s = 22 * S(t * 7 + pha_), sg = w > 0 ? 1 : -1; return net(`M${X} 650V170`, '#fffdf6', 24) + net(`M${X} 650V170`, '#8d5a2e', 15) + mien(`M${X} 184Q${X + w * 0.5} ${f(150 + s)} ${X + w} ${f(186 + s)}V${f(336 + s)}Q${X + w * 0.5} ${f(300 + s)} ${X} 334Z`, mau, VIEN) + cham(X, 162, 15, '#f2b632') }
      return (ta, the, { hien }) => {
        const h = kep(hien), mau = muot((ta - 2.0) / 0.7), ke = muot((ta - 1.9) / 1.2)
        let s = nen('#f3e3c2') + gach(700, '#dcc596', '#b99c66')
        if (ke > 0) s += mo(ke * 0.55, mien('M-20-20H420L392 1044H-20Z', '#a9c6f2') + mien('M1044-20H604L632 1044H1044Z', '#f2ada4'))
        const c = muot((ta - 2.35) / 0.4)
        if (c > 0) s += mo(c, co(48, 250, '#3465c0', ta, 0) + co(976, -250, '#d23c2c', ta, ta > 3.8 ? PI : 0))
        sau(mo(h, s))
        let o = ''
        PHE.forEach((q, i) => { o += theoNguoi(x.vai['p' + i].m, the['p' + i], aoThan(-31, pha('#d8d2c6', i < 4 ? '#3465c0' : '#d23c2c', mau))) })
        o += theoNguoi(m, the.muc, aoThan(-31, pha('#d8d2c6', '#8a4ab0', muot((ta - 5.2) / 0.35))))
        if (ta > 2.5) o += cuon(50, 596, 17, 20, -1) + cuon(974, 596, 17, 20, 1)
        o += toe(m.x, m.y - 90, (ta - 5.25) / 0.45, { n: 10, r: 130, d: 70, w: 15, mau: '#8a4ab0' })
        const hoi = nay((ta - 5.3) / 0.35) * (1 - muot((ta - 6.0) / 0.25))
        if (hoi > 0.02) o += G(m.x, 500, 8 * S(ta * 6), hoi, chuSo(0, 0, '?', 170, '#8a4ab0', '#fffdf6'))
        if (ta > 6.0) { const k = this.keo(ta); o += G(m.x - 190, 560, 0, kep(-k) * 1, mien('M30-22L-10-22V-44L-56 0L-10 44V22H30Z', '#3465c0', VIEN)) + G(m.x + 190, 560, 0, kep(k), mien('M-30-22L10-22V-44L56 0L10 44V22H-30Z', '#d23c2c', VIEN)) }
        if (ta > 4.0) for (const [X, sg, m0] of [[190, 1, '#3465c0'], [834, -1, '#d23c2c']]) { const u = (ta * 2) % 1; o += mo((1 - u) * 0.9, net(`M${f(X + sg * (20 + 60 * u))} 396l${sg * 34}-26M${f(X + sg * (30 + 60 * u))} 430h${sg * 44}`, m0, 14)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 贸: hai tàu áp mạn đổi chuối lấy vải ================= */
  const THAN_TAU = (sg) => goc([[-86 * sg, -66, 5], [78 * sg, -66, 4], [70 * sg, -10, 10], [56 * sg, 0, 8], [-50 * sg, 0, 10], [-84 * sg, -40, 6]])
  NHAN_VAT.tauT47 = vat('Tàu buôn trái', 172, 66, THAN_TAU(1), { giua: -36, x: 11, y: -38, to: 1.3 }, () => [], { mau: { mau: '#2f6a9a' } })
  NHAN_VAT.tauP47 = vat('Tàu buôn phải', 172, 66, goc([[86, -66, 5], [84, -40, 6], [50, 0, 10], [-56, 0, 8], [-70, -10, 10], [-78, -66, 4]]), { giua: 36, x: 11, y: -38, to: 1.3 }, () => [], { mau: { mau: '#a8473a' } })
  DO_THEM.ttr47 = () => [nonDO(mien('M-30-96Q-44-124 0-130Q44-124 30-96Z', '#fffdf6', 'stroke="#c9c2b4" stroke-width="3"') + mien('M-31-100Q0-108 31-100L30-90Q0-98-30-90Z', '#23304a') + cham(0, -114, 7.5, '#f2b632') + vach('M0-120v14M-6-109Q0-102 6-109', '#23304a', 2.6))]
  const naiChuoi = () => [-30, 0, 30].map((a) => mien(`M${a - 12} -30Q${a - 30} 26 ${a + 22} 42Q${a + 34} 34 ${a + 24} 28Q${a - 4} 14 ${a + 6} -28Z`, '#ffd23c', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + net(`M${a - 5} -30l-3-11`, '#6a8a3a', 9)).join('')
  const cuonVai = (mau) => hop(-58, -30, 48, 34, 14, mau, VIEN) + E(48, 2, 20, 32, '#fdf3e4', `stroke="${mau}" stroke-width="7"`) + net('M48 2q10-2 4-12q-14-2-12 14q4 16 16 6', mau, 6) + net('M-36-30v64M-8-30v64', '#fffdf6', 6)
  const matNuoc = (y, a, q, buoc, m, pha1 = 0) => { let d = 'M-20 1044'; for (let X = -20; X <= 1050; X += 25) d += `L${X} ${f(y + a * S(((X + q) / buoc) * 2 * PI + pha1))}`; return mien(d + 'L1050 1044Z', m) }
  CANH.贸 = {
    lon: 3.0, dat: 900, D: 8.2,
    vai: {
      tt: { ai: 'tauT47', x: 268, y: 912, lon: 1.0 }, tp: { ai: 'tauP47', x: 756, y: 912, lon: 1.0 },
      ct: { ai: 'muctinh', x: 392, y: 736, lon: 1.08, them: ['ttr47', 'aomau cham', mm('0 cuoi 2.0 ha 2.4 cuoi 3.4 ha 3.8 cuoi 4.8 cuoito 8.2')] },
      cp: { ai: 'muctinh', x: 632, y: 736, lon: 1.08, them: ['ttr47', 'aomau son', mm('0 cuoi 2.6 ha 3.0 cuoi 4.0 ha 4.4 cuoi 4.9 cuoito 8.2')] },
    },
    dien: [],
    /** Món i của bên phe (0 chuối đi sang phải, 1 vải đi sang trái) đã bay được bao nhiêu. */
    bay(ta, phe, i) { return kep((ta - (0.9 + i * 1.15 + phe * 0.55)) / 0.95) },
    sua(the, ta, vai) {
      const roi = muot((ta - 5.85) / 1.0) * 30
      let t = 0, p_ = 0
      for (let i = 0; i < 3; i++) { t += -this.bay(ta, 0, i) + this.bay(ta, 1, i); p_ += -this.bay(ta, 1, i) + this.bay(ta, 0, i) }
      for (const [ten, x0, sg, nang] of [['tt', 268, -1, t], ['tp', 756, 1, p_]]) {
        const q = the[ten], m = vai[ten].m, c = the[ten === 'tt' ? 'ct' : 'cp'], mc = vai[ten === 'tt' ? 'ct' : 'cp'].m
        const bong = 7 * S(ta * 2.4 + sg) + 9 * nang
        m.x = x0 + sg * roi; m.y = 912 + bong; q.dat = 0; q.rot += 0.9 * S(ta * 2.4 + sg * 2); q.gx = -sg * 0.6; q.gy = -0.4; q.mat = ta > 5.0 ? 'vui' : null; q.dy = 0
        mc.x = (ten === 'tt' ? 392 : 632) + sg * roi; mc.y = 738 + bong; c.dat = 0; c.dy = 0
        c.gx = ta < 4.7 ? -sg * 0.3 : ta < 5.8 ? -sg * 0.9 : sg * 0.4; c.gy = ta < 4.7 ? -0.9 : 0; c.mat = ta > 5.0 && ta < 5.8 ? 'vui' : null
      }
      const bat = khoang(ta, 4.85, 5.85, 0.2), a = the.ct, b = the.cp, ma = vai.ct.m, mb = vai.cp.m
      if (bat > 0) { const Y = 668 + 10 * S(ta * 14) * khoang(ta, 5.1, 5.6, 0.08); toi(ma, a, 'P', 516, Y, bat, { k: 0.5, tr: 1 }); toi(mb, b, 'T', 508, Y, bat, { k: 0.5, tr: 1 }) }
      const vay = len(ta, 6.0, 0.3), l = S(ta * 9)
      if (vay > 0) { buong(a, 'T', [-52 - 6 * l, -84], vay, { k: 0.7 }); buong(b, 'P', [52 + 6 * l, -84], vay, { k: 0.7 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), mt = x.vai.tt.m, mp = x.vai.tp.m, roi = muot((ta - 5.85) / 1.0) * 30
        let s = nen('#bfe3f5') + cham(512, 330, 66, '#ffd56a') + hop(-20, 800, 1044, 1044, 0, '#4f8fc0')
        // Hai mũi tên ngược chiều.
        const mt_ = muot((ta - 0.7) / 0.4)
        if (mt_ > 0) s += mo(mt_, mien(`M340 34H634V8L712 58L634 108V82H340Z`, '#f2a81c', VIEN) + mien(`M684 134H390V108L312 158L390 208V182H684Z`, '#3f9c6a', VIEN))
        sau(mo(h, s))
        let o = ''
        const HANG = ['#d52f3c', '#8a4ab0', '#e8527a']
        for (const [ten, sg] of [['tt', 1], ['tp', -1]]) o += theoNguoi(x.vai[ten].m, the[ten], vach(`M${-76 * sg} -55H${74 * sg}`, '#fffdf6', 5) + [8, 32, 56].map((a) => cham(a * sg, -30, 8.5, '#bfe3f5', 'stroke="#fffdf6" stroke-width="3.5"')).join(''))
        // Chỗ đặt hàng trên hai boong.
        const oT = (i) => [mt.x - 158 + [0, 92, 46][i], mt.y - 232 - (i === 2 ? 80 : 0)], oP = (i) => [mp.x + 158 - [0, 92, 46][i], mp.y - 232 - (i === 2 ? 80 : 0)]
        for (let i = 0; i < 3; i++) for (const phe of [0, 1]) {
          const u = this.bay(ta, phe, i), tu = phe ? oP(2 - i) : oT(2 - i), den = phe ? oT(i === 0 ? 0 : i === 1 ? 1 : 2) : oP(i === 0 ? 0 : i === 1 ? 1 : 2), v = muot(u)
          const X = tron(tu[0], den[0], v), Y = tron(tu[1], den[1], v) - 450 * S(u * PI)
          o += G(X, Y, u > 0 && u < 1 ? (phe ? -1 : 1) * 16 * S(u * PI * 2) : 0, 1.35, phe ? cuonVai(HANG[i]) : naiChuoi())
        }
        // Sóng trước mũi.
        o += matNuoc(884, 12, ta * 110, 260, '#6fa8d0') + matNuoc(946, 14, ta * 160, 330, '#3f7fae', 3)
        o += toe(512, 668, (ta - 5.15) / 0.45, { n: 10, r: 50, d: 60, w: 14, mau: '#ffd23c' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 销: bán hàng trước điện thoại, số nhảy, thùng bay đi, bán luôn cái ghế ================= */
  CANH.销 = {
    lon: 3.0, dat: 896, D: 8,
    vai: { muc: { ai: 'muctinh', x: 434, y: 896, lon: 1.22, them: ['aomau hong', mm('0 cuoi 0.5 ha 0.8 cuoi 1.0 ha 1.35 cuoi 1.8 o 2.3 ha 2.7 cuoi 3.0 ha 3.4 cuoi 3.7 ha 4.1 cuoito 5.2 o 5.7 cuoi 6.3 ha 6.7 cuoi 7.0 ha 7.3 cuoito 8')] } },
    dien: [],
    go(ta) { return xung(ta, 0.95, 1.15) + xung(ta, 1.25, 1.45) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, g = this.go(ta)
      p.dat = 0; p.gx = ta < 0.95 || (ta > 1.5 && ta < 5.0) || ta > 6.4 ? 0.85 : 0.5; p.gy = ta > 1.8 && ta < 3.0 ? -0.6 : 0
      p.mat = ta > 2.6 && ta < 5.0 ? 'vui' : ta > 5.2 && ta < 5.8 ? 'tron' : ta > 6.5 ? 'vui' : null
      p.dy -= 16 * Math.abs(S(ta * 8)) * khoang(ta, 2.0, 5.0, 0.2) + 18 * Math.abs(S(ta * 9)) * len(ta, 7.3, 0.3); p.rot += 4 * S(ta * 5) * khoang(ta, 2.0, 5.0, 0.2)
      // Tua phải giới thiệu nồi, rồi chỉ ghế.
      const noi = khoang(ta, 0.4, 1.7, 0.2), ghe = khoang(ta, 6.15, 7.2, 0.2)
      if (noi > 0) toi(m, p, 'P', 588, 676 - 34 * (1 - g), noi, { k: 0.9, tr: 1 })
      if (ghe > 0) toi(m, p, 'P', 590, 700, ghe, { k: 0.8, tr: 1 })
      buong(p, 'T', [-58, -70 - 12 * S(ta * 10)], khoang(ta, 2.0, 4.9, 0.2) + len(ta, 7.3, 0.3), { k: 0.7 })
      if (ta > 7.3) buong(p, 'P', [58, -70 + 12 * S(ta * 10)], len(ta, 7.3, 0.3), { k: 0.7 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      const thung = () => hop(-48, -44, 48, 44, 8, '#c9985c', VIEN) + net('M0-44V44', '#e6c998', 17) + net('M-30 18h20M-30 30h14', '#8a6434', 5)
      const ghe = () => hop(-70, -196, 70, -70, 26, '#3f8f7a', VIEN) + hop(-86, -86, 86, -42, 18, '#4fae94', VIEN) + net('M-64-40V44M64-40V44', '#fffdf6', 30) + net('M-64-40V44M64-40V44', '#8a5a30', 20)
      const noiVang = () => net('M-98-6H98', '#c99a2a', 24) + mien('M-82-40H82V30Q78 56 50 58H-50Q-78 56-82 30Z', '#f4bc34', VIEN) + mien('M-88-46Q0-92 88-46Z', '#ffd35a', VIEN) + cham(0, -76, 17, '#c99a2a', VIEN) + net('M-58-20V26', '#fff3c4', 13)
      const O_THUNG = Array.from({ length: 10 }, (_, i) => [96 + (i % 2) * 104, 848 - Math.floor(i / 2) * 92])
      return (ta, the, { hien }) => {
        const h = kep(hien), so_ = ta < 1.8 ? '0' : ta < 2.5 ? '1' : ta < 3.2 ? '28' : ta < 4.1 ? '365' : '999', nhay = 1 + 0.2 * (xung(ta, 1.8, 2.05) + xung(ta, 2.5, 2.75) + xung(ta, 3.2, 3.45) + xung(ta, 4.1, 4.35))
        let s = nen('#f8d3c4') + gach(900, '#b9804c', '#8a5a30')
        // Bảng số bán.
        s += G(826, 236, 0, nhay, hop(-150, -100, 150, 100, 30, '#2d2a3c', 'stroke="#ffd23c" stroke-width="14"') + chuSo(0, 0, so_, so_.length > 2 ? 130 : 146, '#ffd23c'))
        // Chồng thùng phía sau, vơi dần.
        O_THUNG.forEach(([X, Y], i) => {
          const t0 = 2.0 + (9 - i) * 0.3, u = kep((ta - t0) / 0.55)
          if (u <= 0) s += G(X, Y, 0, 1, thung())
          else if (u < 1) s += G(tron(X, 40, u), tron(Y, 120, u) - 170 * S(u * PI), -300 * u, 1 - 0.75 * u, thung())
        })
        // Lưng ghế mực đang ngồi.
        if (ta < 5.95) s += G(434, 900, 0, 1.75, ghe())
        sau(mo(h, s))
        let o = ''
        // Điện thoại trên chân máy.
        o += net('M896 660L836 986M896 660L956 986M896 660V980', '#fffdf6', 26) + net('M896 660L836 986M896 660L956 986M896 660V980', '#56616b', 16) + hop(830, 460, 962, 690, 26, '#2b2a35', VIEN) + hop(844, 486, 948, 660, 12, '#8fd0f0') + cham(896, 560, 30, '#1d1a16') + mien('M874 650Q874 596 896 596Q918 596 918 650Z', '#1d1a16') + cham(896, 473, 6, '#8fd0f0') + cham(860, 508, 11, '#ff4b3a')
        // Bàn bán hàng.
        o += hop(226, 812, 776, 860, 16, '#fffdf6', 'stroke="#c9a56a" stroke-width="8"') + mien('M250 860H752L766 980H236Z', '#e2793a', VIEN) + net('M340 866L332 976M500 866V976M660 866L668 976', '#f7a35c', 30)
        // Nồi vàng.
        const bayNoi = kep((ta - 4.75) / 0.5)
        if (bayNoi < 1) o += G(tron(640, 60, bayNoi), tron(754, 150, bayNoi) - 220 * S(bayNoi * PI) - 10 * this.go(ta), -200 * bayNoi, 1 - 0.75 * bayNoi, noiVang())
        for (const t of [1.05, 1.35]) o += toe(622, 668, (ta - t) / 0.3, { n: 7, r: 30, d: 46, w: 12, mau: '#f2a81c', g0: -170, g1: -10 })
        // Bán luôn cái ghế.
        if (ta >= 5.95) { const u = kep((ta - 5.95) / 0.45), b = kep((ta - 7.2) / 0.5); if (b < 1) o += G(tron(tron(434, 660, u), 60, b), tron(tron(900, 786, u) - 240 * S(u * PI), 150, b) - 220 * S(b * PI), -200 * b, tron(1.75, 0.86, u) * (1 - 0.75 * b), ghe()) }
        if (ta > 5.25 && ta < 5.95) o += G(626, 700, -6, nay((ta - 5.25) / 0.3), hop(-100, -52, 100, 52, 14, '#d52f3c', VIEN) + chuSo(0, 0, 'HẾT', 68, '#fffdf6'))
        // Tim bay lên từ điện thoại.
        if (ta > 1.8) for (let i = 0; i < 6; i++) { const u = (ta * 0.8 + i / 6) % 1; o += mo(Math.min(1, u * 6, (1 - u) * 2.5), G(896 + 46 * S(u * 6 + i * 2), 452 - 110 * u, 10 * S(u * 9 + i), 0.55 + 0.2 * (i % 2), timVe(i % 2 ? '#ff6b7a' : '#d52f3c'))) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 逻: cảnh sát đi tuần vòng quanh khu phố đêm, soi từng góc ================= */
  DO_THEM.cs47 = () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-33, M.chamDam) + mien('M-10-34L0-20L10-34Z', '#3a679a') + mien('M-40-12H40V-7H-40Z', '#1d1a16') + mien('M-5-14H5V-5H-5Z', '#f2b632') + cham(17, -23, 4.4, '#f2b632') }, ...NHAN_VAT.canhsat.mon().filter((q) => q.lop === 'truoc')]
  DO_THEM.trom47 = () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-34, '#e8e2d4') + [-30, -19, -8].map((y) => vach(`M-40 ${y}H40`, '#3a3440', 5.4)).join('') }, nonDO(mien('M-32-94Q-32-132 0-134Q32-132 32-94Q0-106-32-94Z', '#4a4452', 'stroke="#fffdf6" stroke-width="2.5"') + mien('M-35-98Q0-112 35-98L34-89Q0-101-34-89Z', '#8a8494') + cham(0, -136, 7, '#8a8494'))]
  const MOC_CS = [[0.4, 150, 940], [1.35, 750, 940], [2.0, 750, 940], [2.55, 780, 476], [3.55, 780, 476], [4.05, 390, 476], [4.55, 390, 476], [4.9, 360, 590], [5.4, 326, 940], [6.2, 326, 940], [8.4, 740, 940]]
  const MOC_TR = [[4.45, 122, 470], [4.6, 140, 470], [4.95, 130, 700], [5.4, 122, 940], [6.2, 122, 940], [8.4, 530, 944]]
  CANH.逻 = {
    lon: 3.0, dat: 940, D: 8.4,
    vai: {
      muc: { ai: 'muctinh', x: 150, y: 940, lon: 1.0, them: ['cs47', mm('0 cuoi 1.6 o 2.0 cuoi 3.0 o 3.5 cuoi 4.4 o 4.9 rang 5.4 cuoito 6.2 cuoi 8.4')] },
      trom: { ai: 'muctinh', x: 122, y: 470, lon: 0.68, rieng: 1, them: ['trom47', mm('0 ngang 4.45 o 5.4 meo 8.4')] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, [X, Y] = moc(ta, MOC_CS)
      const di = [[0.4, 1.35], [2.0, 2.55], [3.55, 4.05], [4.55, 5.4], [6.2, 8.4]].reduce((a, [u, v]) => a + khoang(ta, u, v, 0.08), 0)
      m.x = X; m.y = Y; p.dy -= 14 * Math.abs(S(ta * 10)) * kep(di); p.rot += 4 * S(ta * 10) * kep(di)
      p.gx = ta < 2.0 ? 0.9 : ta < 2.55 ? 0 : ta < 3.55 ? 0.9 : ta < 5.2 ? -0.9 : ta < 6.2 ? -0.8 : 0.8
      p.gy = ta > 2.6 && ta < 3.55 ? -0.9 : 0
      p.mat = (ta > 1.65 && ta < 2.0) || (ta > 3.05 && ta < 3.5) || (ta > 4.4 && ta < 4.9) ? 'tron' : ta > 5.4 ? 'vui' : null
      const t = the.trom, mt = vai.trom.m, [a, b] = moc(ta, MOC_TR)
      mt.x = a; mt.y = b; t.hien = ta > 3.95 ? 1 : 0; t.dat = ta > 4.9 ? 1 : 0
      t.dy -= 16 * Math.abs(S(ta * 13)) * khoang(ta, 4.6, 5.3, 0.08) + 12 * Math.abs(S(ta * 9)) * khoang(ta, 6.2, 8.4, 0.2)
      t.mat = ta < 4.45 ? 'ngu' : ta < 5.4 ? 'tron' : 'buon'; t.gx = ta < 5.4 ? 1 : 0.8
      // Tóm được: tua đặt lên vai tên trộm.
      const bat = len(ta, 5.35, 0.2)
      if (bat > 0) toi(m, p, 'T', mt.x + 56, mt.y - 84, bat, { k: 0.5, tr: 1 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mt = x.vai.trom.m
      const nha = (X, Y, mauTuong, mauMai, sang) => hop(X - 76, Y - 100, X + 76, Y, 8, mauTuong, VIEN) + mien(`M${X - 100} ${Y - 94}L${X} ${Y - 180}L${X + 100} ${Y - 94}Z`, mauMai, VIEN) + hop(X - 50, Y - 76, X - 10, Y - 36, 5, sang ? '#ffe27a' : '#3a3f66') + hop(X + 16, Y - 62, X + 52, Y - 4, 5, '#6a4a3a')
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#232a52') + cham(512, 120, 60, '#fbe9a8') + cham(536, 104, 50, '#232a52') + [[90, 90], [300, 60], [690, 90], [960, 70], [420, 200], [620, 240]].map(([X, Y], i) => cham(X, Y, 4 + 2 * S(ta * 3 + i), '#fffdf6')).join('') + hop(-20, 300, 1044, 1044, 0, '#3f466e')
        // Bốn nhà giữa khu.
        s += nha(402, 636, '#d9a86c', '#b5503c', 1) + nha(622, 636, '#9ab8c9', '#4a6a8a', 0) + nha(402, 828, '#a9c49a', '#6a7a4a', 0) + nha(622, 828, '#e2b4a0', '#8a4a6a', 1)
        // Vòng tuần tra nét đứt.
        s += `<path d="M180 962H840Q880 962 882 920V520Q880 494 840 494H230Q200 494 196 520V940" fill="none" stroke="#fffdf6" stroke-width="12" stroke-linecap="round" stroke-dasharray="4 34"/>`
        // Cây (cú đậu), thùng rác (mèo), bụi cây (tên trộm).
        s += net('M952 500V330', '#6a4a3a', 40) + cham(950, 270, 96, '#2f5a4a') + cham(892, 316, 56, '#2f5a4a') + cham(996, 330, 54, '#2f5a4a')
        sau(mo(h, s))
        let o = ''
        // Đèn pin: tua cầm, một quầng phẳng.
        const goc_ = moc(ta, [[0.4, 8], [1.4, 8], [1.65, 4], [2.05, 4], [2.5, -60], [2.9, -22], [3.55, -22], [3.9, 180], [4.45, 190], [4.8, 140], [5.3, 160], [5.45, 180], [6.0, 180], [6.3, 8], [8.4, 8]])[0]
        const tay_ = ta > 3.6 && ta < 5.35 ? 'T' : 'P', [bx, by] = m.raSan(p, p.tay[tay_].c)
        const gd = (goc_ * PI) / 180, dx = C(gd), dy = S(gd), D0 = 60, D1 = 270
        const soi = ta > 6.2 || ta < 5.35
        if (soi) o += mo(0.62, mien(`M${f(bx + dx * D0 - dy * 18)} ${f(by + dy * D0 + dx * 18)}L${f(bx + dx * D1 - dy * 96)} ${f(by + dy * D1 + dx * 96)}Q${f(bx + dx * (D1 + 60))} ${f(by + dy * (D1 + 60))} ${f(bx + dx * D1 + dy * 96)} ${f(by + dy * D1 - dx * 96)}L${f(bx + dx * D0 + dy * 18)} ${f(by + dy * D0 - dx * 18)}Z`, '#fff3a0'))
        o += G(bx, by, goc_, 1.35, hop(-24, -15, 36, 15, 7, '#cfd8de', VIEN) + hop(34, -24, 62, 24, 7, '#f2b632', VIEN)) + cuon(bx, by, 15, 17, tay_ === 'P' ? 1 : -1)
        // Thùng rác và con mèo ló đầu.
        const meo = nay((ta - 1.55) / 0.3)
        if (meo > 0.02) o += G(938, 884 - 54 * Math.min(1, meo), 0, 1.35, mien('M-40 6V-34L-30-58L-14-40Q0-44 14-40L30-58L40-34V6Z', '#f0a04a', VIEN) + cham(-15, -18, 9, '#1d1a16') + cham(15, -18, 9, '#1d1a16') + cham(-12, -21, 3, '#fffdf6') + cham(18, -21, 3, '#fffdf6') + mien('M-6-6H6L0 1Z', '#d5566a') + net('M-8 6q8 7 16 0', '#5d3a22', 4))
        o += mien('M878 884H1000L986 1000H892Z', '#8f9aa3', VIEN) + hop(866, 866, 1012, 892, 12, '#b4bec6', VIEN) + net('M916 910v64M938 910v64M962 910v64', '#6a747c', 9)
        // Cặp mắt trong tán cây, soi tới thì ra con cú.
        const cu = muot((ta - 3.0) / 0.2)
        if (ta > 2.55) {
          if (cu > 0) o += mo(cu, E(936, 296, 56, 68, '#b0793f', VIEN) + mien('M886 252L894 208L926 236ZM986 252L978 208L946 236Z', '#b0793f', VIEN) + E(936, 326, 32, 34, '#f0d3a0'))
          const chop = ta % 1.3 > 1.2 ? 0.15 : 1
          for (const X of [914, 958]) o += E(X, 278, 23, f(23 * chop), '#ffd23c') + E(X, 278, 11, f(11 * chop), '#1d1a16')
          if (cu > 0.5) o += mien('M928 296H944L936 314Z', '#f2a81c')
        }
        // Bụi cây.
        const rung_ = 7 * S(ta * 30) * khoang(ta, 3.95, 4.5, 0.08)
        o += G(116 + rung_, 446, 0, 1, cham(-56, 12, 50, '#4f8a5a', VIEN) + cham(52, 14, 48, '#4f8a5a', VIEN) + cham(0, -6, 62, '#5f9c66', VIEN) + cham(-22, -18, 9, '#7ab67e') + cham(24, 6, 9, '#7ab67e'))
        // Túi đồ của tên trộm.
        if (ta > 4.55) { const [X, Y] = mt.raSan(the.trom, [-40, -44]); o += cham(f(X - 14), f(Y), 46, '#c9a56a', VIEN) + net(`M${f(X - 28)} ${f(Y - 44)}l14 10 14-12`, '#8a6a3c', 12) + chuSo(X - 14, Y + 6, '$', 52, '#5d3a22') }
        o += toe(mt.x + 40, mt.y - 90, (ta - 5.42) / 0.45, { n: 10, r: 70, d: 60, w: 15, mau: '#ffe27a' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 召: thổi tù và trên đỉnh đồi, bốn phương chạy về ================= */
  DO_THEM.nonngu47 = () => [nonDO(mien('M-31-96Q-26-134 8-136Q34-136 50-104Q34-116 28-102Q0-112-31-96Z', '#6a8ad0', 'stroke="#fffdf6" stroke-width="3"') + cham(52, -101, 9, '#fffdf6'))]
  const O_TRIEU = { nau: [[124, 662], [366, 956], 2.65], cau: [[900, 662], [834, 956], 2.75], tuoi: [[898, 950], [664, 956], 2.85], ngu: [[118, 950], [190, 956], 5.75] }
  CANH.召 = {
    lon: 3.0, dat: 956, D: 8,
    vai: {
      muc: { ai: 'muctinh', x: 512, y: 590, lon: 1.05, them: ['aomau nghe', mm('0 cuoi 0.55 o 1.85 cuoi 5.0 cuoito 8')] },
      nau: { ai: 'muctinh', x: 124, y: 662, lon: 0.72, them: ['banhmi47', mm('0 cuoi 1.8 o 2.5 cuoi 5.0 ngang 8')] },
      cau: { ai: 'muctinh', x: 900, y: 662, lon: 0.72, them: ['aomau lam', mm('0 ngang 1.8 o 2.5 cuoi 5.0 ngang 8')] },
      tuoi: { ai: 'muctinh', x: 898, y: 950, lon: 0.72, them: ['aomau luc', mm('0 cuoi 1.8 o 2.5 cuoi 5.0 ngang 8')] },
      ngu: { ai: 'muctinh', x: 118, y: 950, lon: 0.72, them: ['nonngu47', mm('0 ngang 1.9 o 2.5 ngang 4.4 o 5.6 cuoi 8')] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, thoi = khoang(ta, 0.5, 1.8, 0.12)
      p.dat = 0; p.q += 0.1 * thoi * (0.5 + 0.5 * S(ta * 9)); p.mat = thoi > 0.5 ? 'chat' : ta > 5.0 ? 'vui' : null; p.gx = ta < 2 ? 0.6 : S((ta - 2) * 1.8) * 0.8; p.gy = ta > 2.4 && ta < 5 ? 0.7 : 0
      const cam = 1 - len(ta, 5.0, 0.3)
      if (cam > 0) toi(m, p, 'P', 652, 500, cam, { k: 0.8 })
      if (ta > 5.0) { const a = len(ta, 5.0, 0.3); buong(p, 'P', [58, -88], a, { k: 0.7 }) }
      for (const [ten, [A, B, t0]] of Object.entries(O_TRIEU)) {
        const q = the[ten], mq = vai[ten].m, ngu = ten === 'ngu', T = ngu ? 1.0 : 1.9
        const u = muot((ta - (ngu ? 4.6 : t0)) / T), dang = u > 0.01 && u < 0.99
        mq.x = tron(A[0], B[0], u); mq.y = tron(A[1], B[1], u); q.dy -= 26 * Math.abs(S(ta * 9 + A[0])) * (dang ? 1 : 0)
        if (ta < 1.8) { q.mat = ngu ? 'ngu' : null; q.gx = A[0] < 512 ? -0.3 : 0.3; q.gy = 0.8; q.rot += ngu ? 9 + 2 * S(ta * 2.4) : 0 }
        else if (ngu && ta < 4.4) { q.mat = 'ngu'; q.rot += 9 + 2 * S(ta * 2.4) }
        else { q.gx = u < 0.99 ? (512 - mq.x > 0 ? 0.8 : -0.8) : (512 - mq.x) / 420; q.gy = -0.8; q.mat = ta < 2.4 || (ngu && ta < 4.7) ? 'tron' : ngu && ta > 6 ? 'ngu' : null }
        if (!ngu && ta < t0 - 0.2) { const lam = ten === 'nau' ? 6 * S(ta * 8) : ten === 'tuoi' ? 3 * S(ta * 5) : 0; buong(q, A[0] < 512 ? 'P' : 'T', [(A[0] < 512 ? 1 : -1) * 52, -40 + lam], 1, { k: 0.8 }) }
        if (ngu) { buong(q, 'T', [-20, -18], 1, { k: 1.3, tr: 1 }); buong(q, 'P', [20, -18], 1, { k: 1.3, tr: 1 }) }
        if (!ngu && ta > 5.0) { q.rot = 0; q.dy -= 30 * xung(ta, 5.0, 5.35) }
        if (ngu && ta > 6.0) q.rot += 6 * S(ta * 2.6)
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), V = x.vai, m = V.muc.m
      const goi = () => mien('M-52-30Q0-20 52-30Q42 0 52 30Q0 20-52 30Q-42 0-52-30Z', '#fffdf6', 'stroke="#8fa6d0" stroke-width="8" stroke-linejoin="round"') + net('M-28-8h22M8 10h22', '#b9c9e8', 6)
      return (ta, the, { hien }) => {
        const h = kep(hien), thoi = khoang(ta, 0.55, 1.95, 0.1)
        let s = nen('#bfe3f5')
        // Ba vòng tiếng tù và.
        for (let i = 0; i < 3; i++) { const u = (ta - 0.65 - i * 0.4) / 1.3; if (u > 0 && u < 1) s += cham(742, 372, f(60 + 780 * u), 'none', `stroke="#f2b632" stroke-width="${f(44 - 26 * u)}" opacity="${r2(1 - u * 0.7)}"`) }
        s += mien('M-20 560Q200 520 420 600T1044 570V1044H-20Z', '#a9d67c') + mien('M150 1044Q300 560 512 560Q724 560 874 1044Z', '#86bc5c', VIEN) + gach(962, '#c9a96a', '#9a7b4d')
        // Đồ bỏ lại.
        const [A, B, C_, D_] = [O_TRIEU.nau[0], O_TRIEU.cau[0], O_TRIEU.tuoi[0], O_TRIEU.ngu[0]]
        s += hop(A[0] + 56, A[1] - 22, A[0] + 176, A[1], 8, '#56616b') + mien(`M${A[0] + 74} ${A[1] - 22}q10-34 26-44q-2 26 14 20q4-20 18-28q-2 30 24 52Z`, '#f08a35') + mien(`M${A[0] + 66} ${A[1] - 78}H${A[0] + 166}Q${A[0] + 160} ${A[1] - 36} ${A[0] + 116} ${A[1] - 36}Q${A[0] + 72} ${A[1] - 36} ${A[0] + 66} ${A[1] - 78}Z`, '#3b4046', VIEN) + net(`M${A[0] + 164} ${A[1] - 74}l34-8`, '#3b4046', 14)
        s += E(B[0] - 100, B[1] + 6, 90, 24, '#4f9ac9', VIEN)
        const cat_ = 1 - len(ta, 4.1, 0.4)
        s += mo(cat_, mien(`M${C_[0] - 172} ${C_[1] - 62}L${C_[0] - 92} ${C_[1] - 62}L${C_[0] - 106} ${C_[1]}H${C_[0] - 158}Z`, '#c9693f', VIEN) + net(`M${C_[0] - 132} ${C_[1] - 62}v-56`, '#4f8a4a', 12) + [0, 72, 144, 216, 288].map((a) => cham(f(C_[0] - 132 + C((a * PI) / 180) * 24), f(C_[1] - 134 + S((a * PI) / 180) * 24), 18, '#f27a9b', 'stroke="#fffdf6" stroke-width="5"')).join('') + cham(C_[0] - 132, C_[1] - 134, 16, '#ffd23c'))
        s += hop(D_[0] - 96, D_[1] - 18, D_[0] + 96, D_[1] + 22, 18, '#8a6ab0', VIEN)
        sau(mo(h, s))
        let o = ''
        // Tù và.
        const cam = muot((ta - 0.15) / 0.3), ha = muot((ta - 5.0) / 0.3)
        const [tx, ty] = m.raSan(the.muc, [9, -40])
        o += mo(cam * (1 - ha), G(tx, ty, 0, 1 - 0.4 * ha, mien('M0-9Q60-4 100-30Q134-54 150-104L232-60Q212 16 134 42Q70 62 0 10Z', '#e8c98a', VIEN) + E(191, -82, 48, 20, '#8d5a2e', 'transform="rotate(28 191 -82)" stroke="#fffdf6" stroke-width="7"') + net('M58 1q-8 16-4 36M122-32q14 24 18 58', '#c99a2a', 14)))
        if (ha < 1) { const [bx, by] = m.raSan(the.muc, the.muc.tay.P.c); o += mo(1 - ha, cuon(bx, by, 17, 20, 1)) }
        // Đồ cầm tay của bốn con.
        const tay = (ten, t) => V[ten].m.raSan(the[ten], the[ten].tay[t].c)
        const roi = (t0, X, Y, X1, Y1, hinh, g = 0) => { const u = muot((ta - t0) / 0.35); return G(tron(X, X1, u), tron(Y, Y1, u) - 40 * S(u * PI), g * u, 1, hinh) }
        { const [X, Y] = tay('nau', 'P'), hinh = net('M-8 8L56-34', '#8d5a2e', 12) + E(64, -40, 22, 16, '#b0713a', 'transform="rotate(-36 64 -40)"'); o += ta < 2.4 ? G(X, Y, 0, 1, hinh) + cuon(X, Y, 14, 16, 1) : roi(2.4, X, Y, A[0] + 60, A[1] - 2, hinh, 30) }
        { const [X, Y] = tay('cau', 'T'), hinh = net('M10 6L-120-96', '#8d5a2e', 11) + net('M-120-96V14', '#fffdf6', 4) + cham(-120, 14, 8, '#d52f3c'); o += ta < 2.4 ? G(X, Y, 0, 1, hinh) + cuon(X, Y, 14, 16, -1) : roi(2.4, X, Y, B[0] - 6, B[1] - 4, hinh, -38) }
        { const [X, Y] = tay('tuoi', 'T'), hinh = hop(-34, -34, 26, 24, 10, '#4f9ac9', VIEN) + net('M26-22Q58-18 40 14', '#4f9ac9', 12) + net('M-30-14L-86-46', '#4f9ac9', 16) + E(-88, -48, 8, 16, '#8fc0e0', 'transform="rotate(-58 -88 -48)"'); o += ta < 2.4 ? G(X, Y, 0, 1, hinh) + cuon(X, Y, 14, 16, -1) : mo(1 - len(ta, 4.1, 0.4), roi(2.4, X, Y, C_[0] - 36, C_[1] - 24, hinh))
          if (ta > 0.4 && ta < 2.3) for (let i = 0; i < 3; i++) { const u = (ta * 1.6 + i / 3) % 1; o += giot(X - 96 - 22 * u, Y - 40 + 70 * u * u, 0.55) } }
        // Gối: con ngủ tới muộn vẫn ôm theo.
        { const q = the.ngu, mq = V.ngu.m, [X, Y] = mq.raSan(q, [0, -15]); o += G(X, Y, 0, 0.92, goi()) + cuon(X - 44, Y + 4, 13, 16, -1) + cuon(X + 44, Y + 4, 13, 16, 1)
          if (ta < 2.4) for (let i = 0; i < 3; i++) { const u = (ta * 0.8 + i / 3) % 1; o += mo(1 - u, chuSo(X + 40 + 60 * u, Y - 190 - 80 * u, 'z', 34 + 26 * u, '#4a5a9a', '#fffdf6')) }
          if (ta > 6.0) { const u = (ta * 0.9) % 1; o += mo(1 - u * 0.5, chuSo(X + 90 + 20 * u, Y - 170 - 30 * u, 'z', 42 + 16 * u, '#4a5a9a', '#fffdf6')) } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 当: được bầu làm lớp trưởng, đeo phù hiệu, hô cả lớp đứng nghiêm ================= */
  DO_THEM.co47 = () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-34, '#7a5ab4') + mien('M-15-36L0-18L15-36L8-37L0-27L-8-37Z', '#fffdf6') }, nonDO(cham(0, -133, 16, '#4a3426', 'stroke="#fffdf6" stroke-width="2.5"') + mien('M-33-92Q-30-126 0-126Q30-126 33-92Q14-112 0-104Q-14-112-33-92Z', '#4a3426') + vach('M-28-140L24-126', '#e2402f', 4), [0, -112])]
  const huyHieu = () => hop(-34, -25, 34, 25, 7, '#fffdf6', 'stroke="#c9a56a" stroke-width="5"') + net('M-22-12H22M-22 0H22M-22 12H22', '#d52f3c', 8)
  const MAU_BAN = ['#3465c0', '#e2793a', '#3f9c6a']
  CANH.当 = {
    lon: 3.0, dat: 940, D: 8,
    vai: {
      co: { ai: 'muctinh', x: 118, y: 930, lon: 0.9, them: ['co47', mm('0 cuoi 1.8 ha 2.2 cuoi 8')] },
      muc: { ai: 'muctinh', x: 372, y: 930, lon: 1.16, them: ['aomau cam', mm('0 cuoi 1.0 o 1.6 cuoi 2.6 cuoito 3.7 ha 4.3 ngang 5.0 cuoi 8')] },
      b0: { ai: 'muctinh', x: 596, y: 972, lon: 0.64, them: ['aomau lam', mm('0 cuoi 3.8 ngang 5.2 cuoi 8')] },
      b1: { ai: 'muctinh', x: 752, y: 972, lon: 0.64, them: ['aomau hong', mm('0 cuoi 3.8 ngang 5.2 cuoi 8')] },
      b2: { ai: 'muctinh', x: 908, y: 972, lon: 0.64, them: ['aomau luc', mm('0 cuoi 3.8 ngang 5.2 cuoi 8')] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, ra = muot((ta - 3.35) / 0.45)
      m.x = tron(372, 350, ra); m.y = tron(930, 984, ra); p.dy -= 40 * S(ra * PI)
      p.gx = ta < 1.9 ? 0.2 : ta < 3.2 ? -0.7 : ta < 5.0 ? 0.9 : 0; p.gy = ta < 1.9 ? -0.9 : 0
      p.mat = ta > 1.3 && ta < 1.9 ? 'tron' : ta > 2.6 && ta < 3.5 ? 'vui' : ta > 3.7 && ta < 4.3 ? 'chat' : ta > 6.2 ? 'vui' : null
      p.q += 0.08 * xung(ta, 3.7, 4.0) - 0.05 * len(ta, 5.0, 0.3)
      if (ta > 3.6) buong(p, 'T', [-40, -10], len(ta, 3.6, 0.3), { k: 0.3 })
      if (ta > 5.0) anTay(p, 'P')
      const c = the.co, mc = vai.co.m, gan = khoang(ta, 1.9, 3.15, 0.3)
      mc.x = 118 + 56 * gan; c.gx = 0.8; c.mat = ta > 2.8 ? 'vui' : null
      if (gan > 0) { const u = muot((ta - 2.0) / 0.55); toi(mc, c, 'P', tron(248, 312, u), 868, gan, { k: 0.5, tr: 1 }) }
      for (let i = 0; i < 3; i++) {
        const q = the['b' + i], mb = vai['b' + i].m, dung = muot((ta - 3.9 - i * 0.04) / 0.22)
        mb.y = tron(972, 924, dung); q.q -= 0.06 * dung; q.dat = 0; q.gx = ta < 1.9 ? -0.5 : -0.9; q.gy = ta < 1.9 ? -0.7 : 0
        q.mat = ta > 3.9 && ta < 5.2 ? 'tron' : ta > 6.0 ? 'vui' : null
        if (ta < 3.8) q.dy -= 10 * Math.abs(S(ta * 8 + i * 2)) * khoang(ta, 0.7, 1.6, 0.15)
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), V = x.vai, m = V.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#f8e4bd') + gach(930, '#b9804c', '#8a5a30') + hop(214, 40, 906, 450, 16, '#2f6a50', 'stroke="#b0773a" stroke-width="22"')
        // Ba ứng cử viên và vạch phiếu.
        const phieu = [2, Math.min(7, Math.floor(kep((ta - 0.55) / 1.1) * 7.01)), 1]
        ;[346, 560, 774].forEach((X, i) => {
          const la = i === 1, sang = la && ta > 1.65
          s += cham(X, 168, 80, sang ? '#ffe27a' : '#e8f0e6', `stroke="${sang ? '#f2a81c' : '#fffdf6'}" stroke-width="10"`) + mien(`M${X} 108Q${X + 46} 132 ${X + 36} 158Q${X + 26} 152 ${X + 30} 190Q${X + 26} 216 ${X} 218Q${X - 26} 216 ${X - 30} 190Q${X - 26} 152 ${X - 36} 158Q${X - 46} 132 ${X} 108Z`, '#1d1a16') + cham(X - 12, 178, 7, '#fffdf6') + cham(X + 12, 178, 7, '#fffdf6') + mien(`M${X - 27} 200Q${X} 210 ${X + 27} 200L${X + 22} 218Q${X} 226 ${X - 22} 218Z`, MAU_BAN[[0, 1, 2][i]])
          for (let j = 0; j < phieu[i]; j++) { const g = Math.floor(j / 5), k = j % 5, x0 = X - 62 + g * 78, y0 = 290; s += k < 4 ? net(`M${x0 + k * 16} ${y0}v64`, '#fffdf6', 10) : net(`M${x0 - 10} ${y0 + 50}L${x0 + 58} ${y0 + 14}`, '#ffd23c', 10) }
        })
        sau(mo(h, s))
        let o = ''
        // Bàn của ba bạn.
        for (let i = 0; i < 3; i++) { const X = [596, 752, 908][i]; o += hop(X - 66, 908, X + 66, 934, 10, '#c98a3c', VIEN) + hop(X - 56, 932, X + 56, 1008, 6, '#a8703c') + net(`M${X - 30} 962h60`, '#8a5a30', 10) }
        // Phù hiệu ba vạch đỏ: cô cầm, gắn lên áo.
        const dat_ = muot((ta - 2.0) / 0.55), [cx, cy] = m.raSan(p, [-17, -21])
        if (ta > 1.85 && ta < 2.6) { const [bx, by] = V.co.m.raSan(the.co, the.co.tay.P.c); o += G(tron(bx + 24, cx, dat_), tron(by - 6, cy, dat_), 0, nay((ta - 1.85) / 0.25), huyHieu()) + mo(1 - dat_, cuon(bx, by, 14, 16, 1)) }
        else if (ta >= 2.6) o += theoNguoi(m, p, `<g transform="translate(-17 -21) scale(.3)">${huyHieu()}</g>`)
        o += toe(cx, cy, (ta - 2.6) / 0.5, { n: 10, r: 46, d: 56, w: 13, mau: '#f2a81c' })
        // Tiếng hô.
        if (ta > 3.75 && ta < 4.4) { const [X, Y] = m.raSan(p, [34, -48]); for (let i = 0; i < 3; i++) { const a = (-26 + i * 26) * (PI / 180), u = (ta * 3) % 1; o += net(`M${f(X + C(a) * (30 + 40 * u))} ${f(Y + S(a) * (30 + 40 * u))}l${f(C(a) * 50)} ${f(S(a) * 50)}`, '#d52f3c', 15) } }
        // Chào trang trọng: tua vòng ra ngoài rồi đưa lên trên đầu.
        const chao = len(ta, 5.0, 0.35)
        if (chao > 0.04) { const Q = (a, b) => m.raSan(p, [a, b]); o += tua([Q(25, -28), Q(40, -44), Q(37, -62), Q(17, -74)], chao, [15, 9], 0.3) }
        if (ta > 5.4) for (const [a, b, r, f0] of [[-36, -36, 24, 0], [0, -14, 16, 2], [-42, -8, 14, 4]]) { const [X, Y] = m.raSan(p, [a, b]); o += sao4(X, Y, r * Math.abs(S(ta * 4.4 + f0)), '#ffd23c') }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 绩: tường thành tích, treo thêm huy chương, lùi lại ngắm ================= */
  const bangKhen = () => hop(-78, -58, 78, 58, 8, '#f2b632', VIEN) + hop(-64, -44, 64, 44, 3, '#fffdf6') + net('M-38-24H38M-44-6H44M-44 12H8', '#c9a56a', 7) + cham(36, 20, 17, '#d52f3c') + mien('M28 32l-4 22 12-10 12 10-4-22Z', '#d52f3c')
  const huyChuong = (mau = '#ffc531') => mien('M-30-62H-8L10-14H-12ZM30-62H8L-10-14H12Z', '#d52f3c', 'stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"') + cham(0, 14, 40, mau, VIEN) + mien('M0-10L7 6L24 8L11 20L15 37L0 28L-15 37L-11 20L-24 8L-7 6Z', '#fffdf6')
  const cup = () => mien('M-30-44H30Q30 4 8 12V28H24V44H-24V28H-8V12Q-30 4-30-44Z', '#ffc531', VIEN) + net('M-30-34q-26 2-16 22q6 10 20 8M30-34q26 2 16 22q-6 10-20 8', '#ffc531', 11) + net('M-14-32v18', '#fff3c4', 9)
  const TUONG = [['b', 150, 150], ['h', 364, 148], ['c', 590, 150], ['b', 860, 150], ['h', 150, 362], ['b', 320, 372], ['c', 862, 350], ['c', 964, 350], ['b', 860, 520], ['b', 148, 628], ['h', 898, 700]]
  const O_TRONG = [662, 372]
  CANH.绩 = {
    lon: 3.0, dat: 978, D: 8,
    vai: { muc: { ai: 'muctinh', x: 318, y: 978, lon: 1.06, them: ['aomau nghe', mm('0 cuoi 1.7 ngang 2.2 cuoi 2.6 o 3.4 cuoito 5.0 o 5.4 ngang 5.9 cuoi 8')] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const [X, Y] = moc(ta, [[0.3, 318, 978], [0.6, 318, 978], [1.45, 474, 978], [1.55, 474, 978], [2.0, 504, 700], [3.45, 504, 700], [3.95, 420, 978], [5.0, 420, 978], [5.35, 312, 978], [8, 312, 978]])
      m.x = X; m.y = Y
      p.dy -= 14 * Math.abs(S(ta * 10)) * (khoang(ta, 0.65, 1.45, 0.08) + khoang(ta, 1.6, 2.0, 0.06)) + 90 * S(kep((ta - 3.5) / 0.45) * PI) + 110 * xung(ta, 5.4, 5.95)
      p.dat = ta > 1.6 && ta < 3.9 ? 0 : 1
      if (ta < 1.5) { p.gx = 0.8; p.gy = -0.6 } else if (ta < 3.4) { p.gx = 0.9; p.gy = -0.3 } else if (ta < 5.0) { p.gx = 0.6; p.gy = -0.9 } else if (ta < 5.95) { p.gx = -0.9; p.gy = -0.7 } else { p.gx = 0.2; p.gy = -0.8 }
      p.mat = ta > 2.5 && ta < 3.4 ? 'vui' : ta > 3.9 && ta < 5.0 ? 'tron' : ta > 6.3 ? 'vui' : null
      p.rot -= 6 * len(ta, 6.2, 0.3); p.q -= 0.05 * len(ta, 6.2, 0.3)
      // Cầm huy chương đi, rướn treo lên đinh.
      const cam = 1 - len(ta, 2.5, 0.2)
      if (cam > 0) { const u = muot((ta - 2.05) / 0.35); if (u <= 0) buong(p, 'P', [52, -62], 1, { k: 0.7, tr: 1 }); else toi(m, p, 'P', tron(m.x + 160, O_TRONG[0] - 4, u), tron(510, 318, u), cam, { k: 0.8, tr: 1 }) }
      if (ta > 6.3) { buong(p, 'T', [-40, -14], len(ta, 6.3, 0.3), { k: 0.4 }); buong(p, 'P', [40, -14], len(ta, 6.3, 0.3), { k: 0.4 }) }
      if (ta > 5.45 && ta < 6.05) toi(m, p, 'T', 196, 668 + 16 * S((ta - 5.45) * 22), khoang(ta, 5.45, 6.05, 0.12), { k: 0.8 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#e6c092') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => net(`M${64 + i * 128} -20V960`, '#d9ae7c', 9)).join('') + gach(946, '#a8703c', '#7d4f28')
        s += net('M790 404H1040', '#7d4f28', 22)
        TUONG.forEach(([loai, X, Y], i) => {
          const loe = xung(ta, 2.6 + (X / 1024) * 0.8, 2.6 + (X / 1024) * 0.8 + 0.3)
          const g = i === 9 ? 17 * (muot((ta - 4.9) / 0.15) - muot((ta - 5.7) / 0.2)) : 0
          s += (loai !== 'c' ? cham(X, Y - 62, 9, '#7d4f28') : '') + G(X, Y, g, 1 + 0.14 * loe, loai === 'b' ? bangKhen() : loai === 'h' ? huyChuong(i % 2 ? '#ffc531' : '#cfd8de') : cup()) + sao4(X + 46, Y - 46, 34 * loe, '#fffdf6')
        })
        // Ô trống còn đinh.
        const [ox, oy] = O_TRONG
        if (ta < 2.45) s += cham(ox, oy, 62, 'none', 'stroke="#a8703c" stroke-width="8" stroke-dasharray="14 16"')
        s += cham(ox, oy - 66, 10, '#7d4f28')
        if (ta >= 2.45) s += G(ox, oy, 0, 1 + 0.25 * (1 - kep((ta - 2.45) / 0.3)), huyChuong())
        // Thang.
        const tx = moc(ta, [[0.3, 40], [0.6, 40], [1.45, 504], [3.55, 504], [4.3, 1180]])[0]
        for (const sg of [-1, 1]) s += net(`M${f(tx + sg * 112)} 972L${f(tx + sg * 66)} 640`, '#fffdf6', 30) + net(`M${f(tx + sg * 112)} 972L${f(tx + sg * 66)} 640`, '#c98a3c', 20)
        for (let i = 0; i < 4; i++) { const Y = 712 + i * 68, w = 72 + i * 10; s += net(`M${f(tx - w)} ${Y}H${f(tx + w)}`, '#c98a3c', 18) }
        sau(mo(h, s))
        let o = ''
        if (ta < 2.45) { const [bx, by] = m.raSan(p, p.tay.P.c); o += G(bx + 2, by + 46, 6 * S(ta * 7) * (ta < 2.0 ? 1 : 0), 1, huyChuong()) + cuon(bx, by - 14, 15, 17, 1) }
        o += toe(ox, oy, (ta - 2.48) / 0.45, { n: 12, r: 70, d: 70, w: 16, mau: '#fffdf6' })
        o += toe(176, 630, (ta - 5.8) / 0.4, { n: 8, r: 80, d: 46, w: 13, mau: '#fffdf6' })
        if (ta > 6.4) for (const [X, Y, r, f0] of [[150, 800, 30, 0], [480, 760, 26, 2], [520, 920, 18, 4]]) o += sao4(X, Y, r * Math.abs(S(ta * 4 + f0)), '#ffd23c')
        ve(mo(h, o))
      }
    },
  }

  /* ================= 功: lính cứu hoả bước ra khỏi đám cháy đã tắt, được cài huân chương ================= */
  DO_THEM.cuuhoa47 = () => [
    { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-34, '#3b3f55') + vach('M-40-14H40', '#f2e24a', 5.4) + vach('M0-32V0', '#f2b632', 2.4) },
    nonDO(mien('M-34-90Q-36-138 0-140Q36-138 34-90Q0-100-34-90Z', '#d8342c', 'stroke="#fffdf6" stroke-width="3"') + mien('M-48-86Q-44-100-34-94Q0-106 34-94Q44-100 48-86Q0-94-48-86Z', '#b5241f', 'stroke="#fffdf6" stroke-width="2.5"') + mien('M-12-124H12V-110Q12-102 0-98Q-12-102-12-110Z', '#f2b632') + vach('M0-140V-126', '#f2b632', 5)),
    { lop: 'truoc', thu: 2, goc: [0, -40], ve: [[-23, -39, 8, 5, -20], [24, -36, 7, 4.4, 16], [-13, -72, 6, 3.6, 10]].map(([a, b, rx, ry, g]) => `<ellipse cx="${a}" cy="${b}" rx="${rx}" ry="${ry}" transform="rotate(${g} ${a} ${b})" fill="#8d8580" opacity=".85"/>`).join('') + cham(-30, -32, 2.2, '#8d8580') + cham(30, -44, 2, '#8d8580') + cham(16, -70, 1.8, '#8d8580') },
  ]
  const huanChuong = () => mien('M-40-52H40L22-6H-22Z', '#d52f3c', VIEN) + net('M0-50V-10', '#ffd23c', 14) + cham(0, 26, 42, '#ffc531', VIEN) + mien('M0 0L8 17L27 19L13 32L17 51L0 41L-17 51L-13 32L-27 19L-8 17Z', '#fffdf6')
  CANH.功 = {
    lon: 3.0, dat: 984, D: 8,
    vai: {
      muc: { ai: 'muctinh', x: 512, y: 984, lon: 1.2, them: ['cuuhoa47', mm('0 meo 0.9 ngang 2.6 cuoi 3.9 cuoito 4.4 cuoi 6.0 cuoito 8')] },
      a: { ai: 'muctinh', x: 116, y: 950, lon: 0.68, rieng: 1, them: ['aomau lam', mm('0 cuoi 3.7 cuoito 4.5 cuoi 8')] },
      be: { ai: 'muctinh', x: 250, y: 990, lon: 0.46, rieng: 1, them: ['aomau hong', mm('0 cuoito 8')] },
      sep: { ai: 'muctinh', x: 892, y: 952, lon: 0.72, rieng: 1, them: ['aomau cham', 'ttr47', mm('0 cuoi 3.3 ha 3.7 cuoi 8')] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, ra = muot((ta - 0.45) / 1.15)
      m.y = tron(858, 984, ra); p.hien = 0.62 + 0.38 * ra; p.dy -= 16 * Math.abs(S(ta * 9)) * khoang(ta, 0.5, 1.55, 0.1)
      p.q += 0.05 * khoang(ta, 0.5, 1.9, 0.2) - 0.05 * len(ta, 4.4, 0.3)
      p.mat = ta < 1.9 ? 'ngu' : ta > 3.6 && ta < 4.4 ? 'tron' : ta > 6.0 ? 'vui' : null
      p.gy = ta > 3.3 && ta < 4.4 ? 0.8 : 0; p.gx = ta > 2.6 && ta < 3.4 ? 0.9 : ta > 6.0 ? -0.6 : 0
      if (ta > 6.0) { p.gy = -0.8; toi(m, p, 'T', 300, 800, len(ta, 6.0, 0.25), { k: 0.8 }) }
      // Người vây lại.
      for (const [ten, x0, x1, t0] of [['a', -120, 116, 2.0], ['be', -90, 252, 2.2], ['sep', 1150, 892, 2.1]]) {
        const q = the[ten], mq = vai[ten].m, u = muot((ta - t0) / 0.8)
        mq.x = tron(x0, x1, u); q.hien = ta > t0 ? 1 : 0; q.dy -= 18 * Math.abs(S(ta * 9 + x1)) * (u < 0.98 ? 1 : 0) + 20 * Math.abs(S(ta * 7 + x1)) * len(ta, 6.3, 0.3)
        q.gx = ten === 'sep' ? -0.9 : 0.9; q.gy = -0.4; q.mat = ta > 3.9 ? 'vui' : null
      }
      // Sếp bước tới cài huân chương.
      const s = the.sep, ms = vai.sep.m, lai = khoang(ta, 2.95, 4.5, 0.35)
      ms.x = tron(ms.x, 716, lai)
      const cai = khoang(ta, 3.25, 4.1, 0.3)
      if (cai > 0) toi(ms, s, 'T', 566, 896, cai, { k: 0.5, tr: 1 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), V = x.vai, m = V.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#dcc8bc')
        const tia = khoang(ta, 3.65, 6.2, 0.3)
        if (tia > 0) s += mo(tia * 0.9, tiaKhung(512, 890, ta * 0.25, '#ffe9a0', 14))
        // Nhà cháy đã tắt: tường ám khói, mái thủng.
        s += mien('M232 850V420L300 446L372 300L430 372L512 270L560 366L640 322L668 440L792 408V850Z', '#8a756a', VIEN) + net('M252 420L512 236L772 404', '#4a3c38', 34) + net('M300 360L330 468M660 320L636 430', '#4a3c38', 22)
        for (const [X, Y] of [[300, 540], [640, 540]]) s += hop(X, Y, X + 92, Y + 104, 8, '#2b2422', 'stroke="#4a3c38" stroke-width="14"') + mien(`M${X} ${Y}q46-52 92 0Z`, '#5a4a44')
        s += mien('M428 850V640Q428 560 512 560Q596 560 596 640V850Z', '#2b2422', 'stroke="#4a3c38" stroke-width="16"')
        // Khói.
        for (let i = 0; i < 9; i++) { const u = (ta * 0.3 + i / 9) % 1, X = [320, 512, 700][i % 3] + 40 * S(u * 5 + i), Y = (i % 3 === 1 ? 300 : 420) - 300 * u; s += mo((1 - u) * 0.65, cham(f(X), f(Y), f(26 + 44 * u), '#9a928e')) }
        if (ta < 1.6) for (let i = 0; i < 7; i++) s += mo(0.85 * (1 - muot((ta - 1.0) / 0.6)), cham(f(420 + i * 32 + 14 * S(ta * 4 + i)), f(770 - (i % 3) * 56), 62, '#b4aca8'))
        s += gach(900, '#b09a86', '#7d6a58')
        // Cầu vồng.
        const cv = muot((ta - 6.2) / 0.8)
        if (cv > 0.01) ['#d52f3c', '#f2a81c', '#ffd23c', '#4f9a4a', '#3f8fd0', '#8a5ab4'].forEach((mau, i) => { const r = 452 - i * 34; s += `<path d="M${512 - r} 560A${r} ${r} 0 0 1 ${512 + r} 560" pathLength="100" fill="none" stroke="${mau}" stroke-width="34" stroke-dasharray="${f(100 * cv)} 130"/>` })
        sau(mo(h, s))
        let o = ''
        // Huân chương: sếp cầm tới, cài lên ngực.
        const cai = muot((ta - 3.4) / 0.4), [gx, gy] = m.raSan(p, [0, -22])
        if (ta > 2.95 && ta < 3.8) { const [bx, by] = V.sep.m.raSan(the.sep, the.sep.tay.T.c); o += G(tron(bx - 40, gx, cai), tron(by - 20, gy, cai), 0, nay((ta - 2.95) / 0.25), huanChuong()) + mo(1 - cai, cuon(bx, by, 14, 16, -1)) }
        else if (ta >= 3.8) o += G(gx, gy, 0, 1, huanChuong())
        o += toe(gx, gy + 14, (ta - 3.82) / 0.5, { n: 10, r: 62, d: 44, w: 15, mau: '#fffdf6', g0: -20, g1: 200 })
        // Chào nghiêm: tua đưa ra ngoài rồi chạm vành mũ.
        const chao = khoang(ta, 4.45, 5.9, 0.3)
        if (chao > 0.04) { const Q = (a, b) => m.raSan(p, [a, b]); o += tua([Q(25, -28), Q(42, -46), Q(42, -68), Q(26, -81)], chao, [15, 9], 0.3) }
        // Vòi nước còn lại phun thành cầu vồng.
        const phun = muot((ta - 6.0) / 0.25)
        if (phun > 0.02) {
          const [bx, by] = m.raSan(p, p.tay.T.c)
          o += mo(phun, net(`M${f(bx + 30)} ${f(by + 20)}Q${f(bx + 140)} ${f(by + 110)} ${f(bx + 90)} 1060`, '#c9a96a', 30) + G(bx, by, -125, 1, hop(-30, -18, 24, 18, 8, '#8f9aa3', VIEN) + hop(20, -24, 52, 24, 8, '#f2b632', VIEN)) + cuon(bx, by, 16, 19, -1))
          if (ta > 6.1) for (let i = 0; i < 12; i++) { const u = (ta * 1.5 + i / 12) % 1; o += mo(phun * (1 - u * 0.5), cham(f(bx - 40 - 120 * u + 14 * S(i * 7)), f(by - 50 - 300 * u + 120 * u * u), f(9 + 8 * u), '#8fd0f0', 'stroke="#fffdf6" stroke-width="4"')) }
        }
        ve(mo(h, o))
      }
    },
  }
}
