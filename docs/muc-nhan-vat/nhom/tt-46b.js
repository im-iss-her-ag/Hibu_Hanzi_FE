/* CHỮ TRỪU TƯỢNG · 46. Quan hệ, đối xử, an nguy   (giao-viec-21.md)
   Mẻ 2: 扰 迫 押 偿 惠 顾 卫 保 防. Hàm nhỏ ở đầu chép từ tt-46.js. */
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

  /* ================= 扰: khoan tường ầm ầm, mực đang ngủ bị dựng dậy ================= */
  const tranhVe = () => hop(-52, -44, 52, 44, 6, '#8d5a2e', vienGiay(6)) + hop(-38, -30, 38, 30, 4, '#bfe0ea') + mien('M-38 30L-8-8L10 14L22 2L38 30Z', '#6c9f56') + cham(20, -14, 9, '#f2b632')
  /** Cái khoan: mũi ở bên trái, gốc mũi tại (0, 0), mũi dài d. */
  const veKhoan = (d, t) => {
    let s = net(`M0 0H${f(-d)}`, '#6f7a80', 22) + mien(`M${f(-d)}-11L${f(-d - 40)} 0L${f(-d)} 11Z`, '#4f585e')
    for (let x = -12; x > -d + 8; x -= 30) s += net(`M${f(x - ((t * 150) % 30))} -11l-14 22`, '#c9ccd0', 8)
    s += hop(-6, -22, 30, 22, 6, '#4f585e', vienGiay(6)) + hop(24, -44, 168, 44, 30, '#e6b23a', VN) + hop(96, 30, 142, 116, 14, '#3b4046', VN) + net('M128-24v48M148-24v48', '#c4881a', 9)
    return s
  }
  CANH.扰 = {
    lon: 3.5, dat: 884, D: 8,
    vai: {
      muc: { ai: 'muctinh', x: 250, lon: 1.04, them: ['aomau lam', 'mieng 0 cuoi 1.6 o 2.3 rang 3.6 cuoi 4.2 o 4.7 rang 5.45 hato 6.3 meo 8', 'mohoi 5.5 9'] },
      hx: { ai: 'muctinh', x: 870, lon: 0.94, them: ['aomau cam', 'mieng 0 cuoi 3.6 cuoito 4.2 cuoi 8'] },
    },
    dien: [],
    /** Khoan đang chạy (0…1). */
    khoan(ta) { return Math.max(khoang(ta, 1.55, 3.6, 0.08), len(ta, 4.2, 0.08)) },
    /** Gốc mũi khoan và chiều dài mũi. */
    mui(ta) { const dam = muot((ta - 5.35) / 0.45); return [630 - 22 * len(ta, 1.5, 0.2) - 30 * dam, 744, 4 + 30 * len(ta, 1.5, 0.2) + 116 * dam] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, c = the.hx, k = this.khoan(ta)
      const nay1 = k * Math.abs(S(ta * 17))
      p.dy -= (26 * nay1) / m.s; p.q += 0.04 * k * S(ta * 34)
      if (ta < 1.55) { p.mat = 'ngu'; p.rot += 6; p.q += 0.02 * S(ta * 3.4) }
      else if (ta < 2.75) { p.mat = 'tron'; p.gx = 0.9; p.rot -= 5 * xung(ta, 1.6, 2.2) }
      else if (ta < 3.6) p.mat = 'chat'
      else if (ta < 4.2) { p.mat = 'ngu'; p.q += 0.05 * len(ta, 3.65, 0.3) }
      else if (ta < 5.45) p.mat = 'chat'
      else { p.mat = 'tron'; p.gx = 0.8; p.gy = 0.1; p.rot -= 4 }
      const goi = len(ta, 2.75, 0.35)
      for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 48, -92], goi, { k: 1.25, dai: 82 })
      // Hàng xóm: một tua cầm khoan, khoan hăng.
      c.gx = -0.8
      if (ta > 0.9) anTay(c, 'T')
      c.mat = ta > 1.55 && !(ta > 3.6 && ta < 4.2) ? 'vui' : null
      c.q += 0.035 * k * S(ta * 40); c.dx += (6 * k * S(ta * 57)) / vai.hx.m.s; c.rot -= 6 * k
      const lau = khoang(ta, 3.65, 4.15, 0.15); buong(c, 'P', [30, -96], lau, { k: 1.1, dai: 72 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mh = x.vai.hx.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, k = this.khoan(ta), [bx, by, d] = this.mui(ta)
        const rr = 9 * k * S(ta * 47), jy = -26 * k * Math.abs(S(ta * 17))
        let s = nen('#d9e3f0') + hop(-20, -20, 540, 884, 0, '#c9d3ea') + hop(560, -20, 1044, 884, 0, '#f4e2bd')
        s += gach(884, '#b98a5c', '#8d6440')
        // Trăng ngoài cửa sổ phòng ngủ.
        s += hop(70, 90, 230, 270, 14, '#54708f', `stroke="#fffdf6" stroke-width="14"`) + cham(166, 152, 34, '#f7e2a4') + cham(182, 140, 30, '#54708f') + net('M150 90v180M70 180h160', '#fffdf6', 8)
        // Tranh rơi.
        const roi = kep((ta - 1.95) / 0.55)
        s += G(tron(420, 466, roi) + (roi < 1 ? rr : 0), 300 + 540 * roi * roi, 14 * len(ta, 1.6, 0.1) + 120 * roi, 1.3, tranhVe())
        // Đầu giường, nệm.
        s += `<g transform="translate(0 ${f(jy)})">` + hop(40, 600, 108, 940, 24, '#8d5a2e', VN) + hop(70, 800, 470, 880, 18, '#fffdf6', VN) + hop(56, 862, 486, 920, 14, '#8d5a2e', VN) + hop(72, 910, 108, 960, 8, '#7d4f28') + hop(436, 910, 472, 960, 8, '#7d4f28')
        // Gối lúc còn nằm sau đầu.
        if (ta < 2.75) s += E(196, 690, 120, 74, '#fffdf6', `stroke="#c4bba6" stroke-width="7" transform="rotate(-18 196 690)"`)
        s += '</g>'
        sau(mo(h, s))
        let o = ''
        // Vách giữa hai phòng.
        o += `<g transform="translate(${f(rr)} 0)">` + hop(530, -30, 586, 884, 6, '#b5654a', VN)
        for (let y = 40; y < 870; y += 70) o += net(`M532 ${y}H584`, '#9a4f37', 7)
        const vo = len(ta, 5.4, 0.15)
        if (ta > 1.55 && vo < 0.5) o += E(558, by, 16, 30, '#3b2a20')
        if (vo >= 0.5) o += G(558, by, 0, 0.75 + 0.25 * vo, mien('M-8-82L12-48L44-56L30-20L52 6L28 24L40 62L8 50L-10 84L-20 46L-46 54L-30 18L-52-6L-28-26L-42-60L-16-48Z', '#3b2a20', 'stroke="#f0d9c0" stroke-width="9" stroke-linejoin="round"'))
        o += '</g>'
        // Chăn đắp (giật theo giường).
        o += `<g transform="translate(0 ${f(jy)})">` + mien(goc([[104, 788, 30], [200, 766, 40], [330, 782, 40], [458, 768, 30], [484, 888, 16], [86, 892, 16]]), '#d4607f', VN) + net('M110 822Q250 804 470 816', '#fffdf6', 16) + cham(170, 856, 9, '#fbe3a0') + cham(300, 862, 9, '#fbe3a0') + cham(420, 850, 9, '#fbe3a0') + '</g>'
        // Gối trùm đầu.
        const goi = len(ta, 2.75, 0.35)
        if (goi > 0.01) {
          const [X, Y] = m.raSan(p, [0, -112]), s1 = m.s
          o += G(tron(196, X, goi), tron(690, Y, goi), p.rot * goi, 1, mien(`M${f(-58 * s1)} ${f(20 * s1)}C${f(-62 * s1)} ${f(-22 * s1)} ${f(-30 * s1)} ${f(-28 * s1)} 0 ${f(-24 * s1)}C${f(30 * s1)} ${f(-28 * s1)} ${f(62 * s1)} ${f(-22 * s1)} ${f(58 * s1)} ${f(20 * s1)}C${f(46 * s1)} ${f(26 * s1)} ${f(38 * s1)} ${f(14 * s1)} ${f(30 * s1)} ${f(6 * s1)}Q0 ${f(16 * s1)} ${f(-30 * s1)} ${f(6 * s1)}C${f(-38 * s1)} ${f(14 * s1)} ${f(-46 * s1)} ${f(26 * s1)} ${f(-58 * s1)} ${f(20 * s1)}Z`, '#fffdf6', `stroke="#b9ad93" stroke-width="8" stroke-linejoin="round"`))
          if (goi > 0.9) for (const t of ['T', 'P']) { const [cx, cy] = m.raSan(p, p.tay[t].c); o += cuon(cx, cy, 17, 18, t === 'T' ? -1 : 1) }
        }
        // Chữ z bay.
        const ngu = Math.max(1 - len(ta, 1.5, 0.1), khoang(ta, 3.65, 4.2, 0.1))
        if (ngu > 0.01) for (let i = 0; i < 3; i++) { const u = (ta * 0.8 + i / 3) % 1; o += mo(ngu * Math.min(1, (1 - u) * 2.5), so(350 + 90 * u + 14 * S(u * 6), 470 - 190 * u, 'z', 60 + 60 * u, '#3f5c8a')) }
        // Khoan và tiếng "rrr".
        const [tx, ty] = [bx + 120 + rr, by + 86], A = goVai(mh, the.hx, 'T')
        if (ta > 0.9) o += vuon(A, [tx + 6, ty - 4], 0, 46)
        o += G(bx + rr * 0.6, by + 4 * k * S(ta * 61), 0, 1, veKhoan(d, ta * k))
        if (ta > 0.9) o += cuon(tx, ty - 6, 20, 22, -1)
        if (k > 0.3) {
          for (const [X, Y, sg] of [[612, 560, 1], [612, 888, -1], [760, 596, 1]]) o += net(`M${f(X - 40)} ${f(Y)}${[0, 1, 2, 3].map((i) => `l20 ${f((i % 2 ? 1 : -1) * (26 + 8 * S(ta * 30 + i)))}`).join('')}`, M.son, 11)
          for (let i = 0; i < 6; i++) { const u = (ta * 2.3 + i / 6) % 1; o += cham(f(530 - 90 * u * (0.5 + (i % 3) / 3)), f(by + (i - 2.5) * 16 + 110 * u * u), f(11 - 7 * u), '#9a6b45') }
        }
        o += toe(520, by, (ta - 5.4) / 0.45, { n: 9, r: 40, d: 90, w: 16, mau: '#fffdf6', g0: 90, g1: 270 })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 迫: hai bức tường ép dần, mực dẹt như lá rồi bật lên đỉnh ================= */
  CANH.迫 = {
    lon: 3.85, dat: 934, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['aomau cam', 'mieng 0 o 0.7 ngang 1.7 rang 5.75 hato 6.6 ha 7.0 hato 7.4 cuoi 7.8', 'mohoi 1.8 5.6 ban', 'mohoi 6.1 8'] } },
    dien: [],
    /** Mép trong của tường trái (tường phải soi gương). */
    mep(ta) { return moc(ta, [[0, 110], [0.55, 110], [0.75, 250], [1.65, 250], [1.85, 330], [2.75, 330], [2.95, 388], [3.75, 388], [3.95, 420], [4.6, 420], [4.85, 448], [5.75, 448], [5.95, 514]])[0] },
    /** Bề ngang và bề cao của mực so với bình thường. */
    bop(ta) { const K = [[0, 1, 1], [1.65, 1, 1], [1.85, 0.93, 1.05], [2.75, 0.93, 1.05], [2.95, 0.76, 1.13], [3.75, 0.76, 1.13], [3.95, 0.6, 1.2], [4.6, 0.6, 1.2], [4.85, 0.38, 1.28], [5.75, 0.36, 1.3], [5.9, 1, 1]]; return moc(ta, K) },
    bay(ta) { return kep((ta - 5.8) / 0.55) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, L = this.mep(ta), [kx] = this.bop(ta), u = this.bay(ta)
      m.y = tron(934, 494, muot(u)) - 120 * S(u * PI)
      p.q += 0.16 * rung(ta, 6.35, 16, 4.5) - 0.12 * xung(ta, 5.8, 6.15)
      if (ta > 0.6 && ta < 5.8) { p.q += 0.02 * S(ta * 26) * khoang(ta, 1.7, 5.8, 0.2); p.mat = ta < 1.65 ? 'tron' : ta < 4.7 ? 'chat' : 'tron' }
      if (ta < 1.65) p.gx = ta > 0.9 && ta < 1.3 ? -0.9 : ta >= 1.3 ? 0.9 : 0
      // Tua chống vào tường; hẹp quá thì giơ lên đầu.
      const chong = khoang(ta, 0.95, 4.75, 0.25)
      if (chong > 0.01) for (const [t, s] of [['T', -1], ['P', 1]]) { const X = s < 0 ? L + 12 : 1012 - L; toi(m, p, t, 512 + (X - 512) / kx, 744 + 10 * S(ta * 30 + s), chong, { k: 0.7, dai: 40 }) }
      const gio = khoang(ta, 4.7, 5.8, 0.15)
      for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 26, -16], gio, { k: 0.4 })
      if (ta > 5.8) { p.mat = ta < 6.35 ? 'vui' : ta < 7.3 ? 'xx' : 'vui'; if (ta > 6.3) { p.chan = (i, [x, y]) => [x * 1.6, y]; p.q += 0.08 + 0.05 * S((ta - 6.3) * 9) * khoang(ta, 6.4, 7.6, 0.2) } for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 46, -12], len(ta, 6.3, 0.2), { k: 0.8 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, bop = boc(m)
      /** Một bức tường, mép trong ở x = 0, thân trải sang trái. */
      const tuong = (du, lang) => {
        let s = hop(-700, 506, 0, 960, 14, '#b5654a', VN) + hop(-700, 494, 10, 544, 12, '#c97b5a', VN)
        for (let r = 0; r < 5; r++) { const Y = 544 + r * 76; s += net(`M-700 ${Y}H-6`, '#f0d9c0', 9); for (let X = -30 - (r % 2) * 75; X > -700; X -= 150) s += net(`M${X} ${Y}v76`, '#f0d9c0', 9) }
        for (const X of [-132, -54]) s += cham(X, 604, 31, '#fffdf6', 'stroke="#1d1a16" stroke-width="5"') + (lang ? net(`M${X - 18} 610h36`, '#1d1a16', 10) : cham(f(X + 12), 610, 14, '#1d1a16'))
        s += lang ? net('M-128 676Q-90 662-56 676', '#1d1a16', 12) : net(`M-176 548L-108 576M-10 548L-78 576`, '#1d1a16', 16) + mien(`M-148 664Q-90 ${f(648 - du * 10)}-36 664Q-90 ${f(692 + du * 14)}-148 664Z`, '#3b1a14') + net('M-136 666h88', '#fffdf6', 9)
        return s
      }
      return (ta, the, { hien }) => {
        const h = kep(hien), L = this.mep(ta), [kx, ky] = this.bop(ta)
        bop(kx, ky, 512, 934)
        const giat = [0.75, 1.85, 2.95, 3.95, 4.85].reduce((a, t) => a + rung(ta, t, 40, 7), 0)
        let s = nen('#dbe7ea') + gach(934, '#cdb48a', '#a98d60')
        sau(mo(h, s))
        let o = ''
        const lang = ta > 6.3, dy = 10 * giat
        o += `<g transform="translate(${f(L)} ${f(dy)})">${tuong(giat, lang)}</g><g transform="translate(${f(1024 - L)} ${f(-dy)}) scale(-1 1)">${tuong(giat, lang)}</g>`
        // Hai mũi tên đỏ chỉ vào trong.
        const k = nay((ta - 0.6) / 0.3) * (1 - muot((ta - 5.7) / 0.25)), X = Math.max(132, L - 100), nh = 1 + 0.18 * Math.abs(giat)
        o += muiTen(X, 300, 0, 200, k * nh) + muiTen(1024 - X, 300, 180, 200, k * nh)
        for (const t of [0.75, 1.85, 2.95, 3.95, 4.85]) { const a = this.mep(t + 0.1); o += toe(a, 926, (ta - t) / 0.4, { n: 7, r: 26, d: 80, w: 16, mau: '#fffdf6', g0: 180, g1: 360 }) + toe(1024 - a, 926, (ta - t) / 0.4, { n: 7, r: 26, d: 80, w: 16, mau: '#fffdf6', g0: 180, g1: 360 }) }
        // Bật "póc".
        o += toe(512, 600, (ta - 5.85) / 0.45, { n: 12, r: 90, d: 110, w: 20, mau: '#f2b632' })
        for (let i = 0; i < 2; i++) { const u = (ta - 6.55 - i * 0.5) / 0.6; if (u > 0 && u < 1) o += bui(640 + i * 20, 380, u, 1, 1) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 押: gửi đồng hồ vào tủ sắt, ôm túi tiền đi ra ================= */
  DO_THEM.chutiem46 = () => [{ lop: 'truoc', thu: 1, goc: [0, -100], vien: 1, ve: mien('M-31-96C-30-124-12-134 2-134C20-134 31-122 31-96Q0-106-31-96Z', '#4a453c') + mien('M-40-90Q0-112 46-90Q40-83 28-87Q0-100-30-87Q-40-83-40-90Z', '#3b8279') }]
  /** Đồng hồ có mắt, tâm (0, 0). vay: góc quai trên (vẫy). */
  const veDH = (vay = 0, buon = 0) => G(0, -54, vay, 1, hop(-27, -72, 27, 6, 14, '#a8412f', vienGiay(7))) + hop(-27, 46, 27, 116, 14, '#a8412f', vienGiay(7)) + cham(0, 0, 72, '#e6b23a', VN) + cham(0, 0, 56, '#fffdf6') + [-24, 24].map((X) => cham(X, -10, 10, '#1d1a16') + cham(X + 3, -14, 3.5, '#fffdf6')).join('') + (buon > 0.5 ? net('M-18 30Q0 14 18 30', '#1d1a16', 7) : net('M-18 20Q0 36 18 20', '#1d1a16', 7)) + hop(70, -10, 86, 12, 5, '#c4881a')
  const tuiTien = () => mien('M-30-62C-20-52 20-52 30-62C38-70 26-84 12-76C6-86-6-86-12-76C-26-84-38-70-30-62ZM-26-52C-84-22-92 62-40 70Q0 78 40 70C92 62 84-22 26-52Z', '#c99257', VN) + net('M-30-54Q0-44 30-54', '#7d4f28', 12) + cham(0, 16, 34, '#f2b632', 'stroke="#a8741c" stroke-width="7"') + hop(-9, 7, 9, 25, 3, '#a8741c')
  const phieu = () => hop(-40, -54, 40, 54, 6, '#fffdf6', 'stroke="#8d5a2e" stroke-width="7"') + net('M-22-26H22M-22-4H22', '#7a6f5c', 9) + cham(0, 28, 13, M.son)
  CANH.押 = {
    lon: 3.7, dat: 912, D: 8.2,
    vai: {
      muc: { ai: 'muctinh', x: 300, lon: 1.02, them: ['aomau lam', 'mieng 0 cuoi 0.8 ngang 2.6 meo 3.6 cuoi 4.6 meo 8.2', 'nuocmat 6.2 9 long'] },
      chu: { ai: 'muctinh', x: 678, y: 806, lon: 0.94, them: ['aomau tia', 'chutiem46', 'mieng 0 cuoi 2.0 cuoito 2.9 cuoi 8.2'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, c = the.chu
      buoc(vai, the, 'muc', ta, [[4.3, 300, 912], [5.7, 188, 912]], { nhin: 0 })
      if (ta < 4.0) anTay(p, 'P')
      p.gx = 0.85; p.gy = ta < 0.9 ? 0.7 : ta > 2.0 && ta < 3.0 ? -0.6 : 0
      if (ta > 4.3 && ta < 5.9) { p.gx = -0.9; p.gy = 0 }
      if (ta > 5.95) { p.gx = 0.9; p.gy = -0.2; p.rot += 4 * len(ta, 6, 0.4); p.q += 0.05 * len(ta, 6, 0.5) }
      p.q -= 0.05 * xung(ta, 0.65, 1.0)
      if (ta > 3.0 && ta < 3.9) p.mat = 'tron'
      if (ta > 4.3 && ta < 5.9) p.mat = 'buon'
      if (ta > 6.1) p.mat = 'buon'
      if (ta >= 4.0) { const [X, Y] = this.tui(ta, m.x); toi(m, p, 'P', X - 46, Y + 34, len(ta, 4.0, 0.25), { k: 0.8 }) }
      if (ta > 5.75) { const v = len(ta, 5.8, 0.3); buong(p, 'T', [-30, -28], v, { k: 1 }) }
      // Chủ tiệm.
      c.gx = ta < 2.0 ? -0.85 : ta < 3.0 ? 0.85 : -0.85
      if (ta > 1.3) c.mat = ta > 2.85 && ta < 3.2 ? 'vui' : null
      if (ta > 1.2 && ta < 3.95) anTay(c, ta < 3.0 ? 'P' : 'T'), ta < 2.0 && anTay(c, 'T')
      c.q += 0.05 * xung(ta, 2.9, 3.15)
    },
    /** Chỗ túi tiền. */
    tui(ta, mx) { if (ta < 4.0) return moc(ta, [[3.15, 622, 776], [3.6, 506, 772], [4.0, 506, 772]]); const u = len(ta, 4.0, 0.3); return [tron(506, mx + 156, u), tron(772, 800, u)] },
    /** Chỗ đồng hồ: [x, y, cỡ]. */
    dh(ta) { return moc(ta, [[0.55, 456, 760, 0.8], [0.95, 456, 760, 0.95], [1.5, 500, 590, 1.1], [1.95, 508, 600, 1.1], [2.3, 690, 296, 0.95], [2.65, 884, 456, 0.95]]) },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mc = x.vai.chu.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, c = the.chu, dong = muot((ta - 2.65) / 0.3), khoa = muot((ta - 2.95) / 0.3)
        let s = nen('#e9d9b4') + gach(912, '#b98a5c', '#8d6440')
        // Kệ sau lưng chủ tiệm và cửa ra bên trái.
        s += hop(470, 150, 730, 168, 6, '#8d5a2e') + [[510, '#5a8fb8'], [580, '#d4607f'], [660, '#6c9f56']].map(([X, mau], i) => (i === 1 ? cham(X, 116, 36, mau) : hop(X - 28, 86, X + 28, 150, 10, mau))).join('')
        s += hop(30, 330, 250, 912, 14, '#8d5a2e', VN) + hop(52, 352, 228, 912, 8, '#bfe0ea') + net('M52 840H228', '#8f9592', 10)
        // Tủ sắt có mắt.
        s += hop(770, 300, 1000, 700, 20, '#5f6b73', VN) + hop(790, 700, 830, 912, 6, '#3b4046') + hop(940, 700, 980, 912, 6, '#3b4046') + hop(794, 330, 976, 672, 12, '#2f3338')
        const nhin = ta < 2.0 ? -10 : 0
        s += [840, 930].map((X) => cham(X, 286, 34, '#fffdf6', 'stroke="#5f6b73" stroke-width="12"') + (ta > 3.0 && ta < 3.5 ? net(`M${X - 18} 290q18-18 36 0`, '#1d1a16', 9) : cham(X + nhin, 290, 14, '#1d1a16'))).join('')
        sau(mo(h, s))
        let o = ''
        const [dx, dy, dk] = this.dh(ta), vay = (ta > 4.3 ? 24 * S(ta * 9) * khoang(ta, 4.35, 8.6, 0.3) : 0)
        // Đồng hồ đã nằm trong tủ.
        if (ta >= 2.65 && dong < 0.99) o += G(dx, dy, 0, dk, veDH(0, 0))
        // Cửa tủ, bản lề bên phải.
        const rong = 182 * Math.max(0.12, dong)
        o += hop(976 - rong, 330, 976, 672, 12, '#8f9592', VN)
        if (dong > 0.98) {
          // Ô kính trên cửa: đồng hồ áp mặt vào, vẫy.
          o += cham(885, 456, 76, '#bfe0ea') + `<clipPath id="o46yk"><circle cx="885" cy="456" r="76"/></clipPath><g clip-path="url(#o46yk)">${G(885 + 10 * len(ta, 4.3, 0.2) * S(ta * 4.5), 462, 8 * S(ta * 4.5) * len(ta, 4.3, 0.2), 1.02 + 0.06 * len(ta, 4.3, 0.2), veDH(vay, len(ta, 4.3, 0.1)))}</g>` + `<circle cx="885" cy="456" r="76" fill="none" stroke="#3b4046" stroke-width="16"/>` + net('M834 424Q848 398 876 392', '#fffdf6', 11)
          o += G(885, 604, 260 * khoa, 1, cham(0, 0, 38, '#c9ccd0', VN) + net('M-30 0H30M0-30V30', '#5f6b73', 12) + cham(0, 0, 10, '#5f6b73'))
        }
        o += toe(885, 604, (ta - 3.0) / 0.45, { n: 9, r: 52, d: 66, w: 15, mau: '#f2b632' })
        // Quầy, nằm trước chủ tiệm.
        o += hop(470, 720, 760, 912, 10, '#a8703c', VN) + hop(452, 694, 778, 734, 10, '#c48f56', VN) + hop(500, 764, 730, 866, 10, '#8d5a2e') + cham(615, 815, 30, '#f2b632') + cham(615, 815, 13, '#8d5a2e')
        // Đồng hồ trên tay, qua quầy.
        const A = goVai(m, p, 'P')
        if (ta < 4.0) {
          const tra = muot((ta - 1.55) / 0.3), tay = ta < 1.55 ? [dx - 30 * dk, dy + 56 * dk] : [tron(dx - 30 * dk, 420, tra), tron(dy + 56 * dk, 800, tra)]
          o += vuon(A, tay, 0, 30)
        }
        const B = goVai(mc, c, 'T', 20, -30), D = goVai(mc, c, 'P', 20, -30)
        if (ta > 1.2 && ta < 2.2) o += vuon(B, [dx + 30, dy + 56], -70, 10, len(ta, 1.2, 0.3) * (1 - len(ta, 2.0, 0.2)))
        if (ta > 2.0 && ta < 3.0) o += vuon(D, [dx - 10 + 60 * len(ta, 2.7, 0.2), dy + 66], 30, 44, len(ta, 2.0, 0.2) * (1 - len(ta, 2.75, 0.2)))
        if (ta < 2.65) { o += G(dx, dy, 0, dk, veDH(0, ta > 1.6 ? 1 : 0)); if (ta < 1.55) o += cuon(dx - 16, dy + 62 * dk, 18, 18, 1) }
        // Túi tiền và phiếu.
        if (ta > 3.1) {
          const [tx, ty] = this.tui(ta, m.x), k = nay((ta - 3.1) / 0.3)
          if (ta < 4.0) { if (ta < 3.95) o += vuon(B, [tx + 52, ty + 6], -20, 36, len(ta, 3.1, 0.2) * (1 - len(ta, 3.7, 0.25))) }
          if (ta < 4.0) o += G(tx - 64, ty - 30, -14, k * 0.7, phieu())
          o += G(tx, ty, ta > 4.3 && ta < 5.7 ? 7 * S(ta * 11) : 0, k, tuiTien())
          if (ta >= 4.0) { const [ax, ay] = m.raSan(p, p.tay.P.c); o += G(tron(tx - 64, tx + 56, len(ta, 4.0, 0.3)), tron(ty - 30, ty - 74, len(ta, 4.0, 0.3)), tron(-14, 18, len(ta, 4.0, 0.3)), 0.7, phieu()) + cuon(ax, ay, 18, 19, 1) }
          o += toe(506, 640, (ta - 3.6) / 0.4, { n: 8, r: 70, d: 50, w: 14, mau: '#f2b632', g0: 190, g1: 350 })
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 偿: đặt từng đồng xu tới khi cân thăng bằng ================= */
  const veXu = (r = 46) => cham(0, 0, r, '#f2b632', `stroke="#a8741c" stroke-width="9"`) + hop(-r * 0.28, -r * 0.28, r * 0.28, r * 0.28, 4, '#a8741c') + net(`M${f(-r * 0.66)} ${f(-r * 0.2)}A${f(r * 0.7)} ${f(r * 0.7)} 0 0 1 ${f(-r * 0.2)} ${f(-r * 0.66)}`, '#fbe08a', 8)
  /* Bình vỡ nằm trên đĩa (đáy ở y = 0). */
  const binhVo = mien('M-92 0C-112-44-96-84-60-92L-40-54L-16-78L4-40L-6 0Z', '#e9eef2', `stroke="#3f6f96" stroke-width="7" stroke-linejoin="round"`) + mien('M22 0L14-46L40-30L58-66L88-58C104-34 100-12 84 0Z', '#e9eef2', `stroke="#3f6f96" stroke-width="7" stroke-linejoin="round"`) + mien('M-30-96L4-122L20-92L-2-80Z', '#e9eef2', `stroke="#3f6f96" stroke-width="7" stroke-linejoin="round"`) + mien('M40-92Q64-112 78-92Q62-82 52-86Z', '#e9eef2', `stroke="#3f6f96" stroke-width="6" stroke-linejoin="round"`) + net('M-84-46Q-60-30-30-40M32-24Q60-10 86-28', '#3f6f96', 9) + cham(-62, -22, 9, '#3f6f96') + cham(60, -30, 9, '#3f6f96')
  const VAO = [0.8, 1.6, 2.4, 3.2, 4.0], CHO_XU = [[-52, -34], [36, -34], [-8, -92], [62, -92], [-76, -96]]
  CANH.偿 = {
    lon: 3.6, dat: 914, D: 8,
    vai: { muc: { ai: 'muctinh', x: 846, lon: 1.03, them: ['aomau luc', 'mieng 0 meo 0.9 ngang 2.6 cuoi 4.4 cuoito 6.6 cuoi 8', 'mohoi 0.3 4.2'] } },
    dien: [],
    /** Góc đòn cân (độ), âm là đầu trái trĩu. */
    nghieng(ta) { let g = -17; for (const t of VAO) g += 3.4 * muot((ta - t - 0.06) / 0.25) + (ta > t + 0.3 ? 1.6 * rung(ta, t + 0.3, 17, 5) : 0); return g },
    /** Tua đặt xu: [chỗ chót tua, đang cầm đồng thứ mấy]. */
    dat1(ta, Y) {
      for (let i = 0; i < VAO.length; i++) {
        const t = VAO[i]
        if (ta >= t - 0.55 && ta < t + 0.22) {
          const [ox, oy] = CHO_XU[i], P = ta < t ? moc(ta, [[t - 0.55, 722, 806], [t - 0.28, 716, Y - 190], [t, 600 + ox, Y + oy]]) : moc(ta, [[t, 600 + ox, Y + oy], [t + 0.22, 716, 780]])
          return [P, ta < t ? i : -1]
        }
      }
      return [[722, 806], -1]
    },
    sua(the, ta, vai) {
      const p = the.muc
      p.gx = ta < 4.4 ? -0.9 : ta < 5.4 ? -0.8 : ta > 6.6 ? -0.7 : 0; p.gy = ta < 4.4 ? -0.1 : 0
      if (ta < 0.7) { p.mat = 'buon'; p.gy = 0.5; p.q += 0.05 }
      else if (ta < 4.3) { let v = 0; for (const t of VAO) v += xung(ta, t - 0.3, t + 0.15); p.rot -= 7 * v; if (ta < VAO[4]) anTay(p, 'T') }
      else if (ta < 5.4) { p.mat = 'vui'; p.dy -= 14 * Math.abs(S((ta - 4.5) * 6)) * khoang(ta, 4.5, 5.3, 0.2) }
      // Vung hai tua mừng rồi thở phào.
      const vi = khoang(ta, 5.45, 8.6, 0.3)
if (vi > 0.01) { const v = vi * (1 - len(ta, 6.5, 0.35)); p.mat = 'vui'; buong(p, 'P', [42, -88 - 7 * S(ta * 11)], v, { k: 0.8 }); p.dy -= 12 * Math.abs(S((ta - 5.45) * 6)) * v }
      if (ta > 6.4) { p.mat = 'vui'; p.q += 0.1 * len(ta, 6.4, 0.5); p.rot += 3 * S(ta * 2.6) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, g = this.nghieng(ta), a = (g * PI) / 180
        const PX = 378, PY = 300, L = 222, dai = 320
        const T = [PX - L * C(a), PY - L * S(a)], Ph = [PX + L * C(a), PY + L * S(a)]
        const yT = T[1] + dai, yP = Ph[1] + dai, can = ta > 4.4
        let s = nen('#e6dcc8') + gach(914, '#c2a87c', '#9c8258')
        // Cột và đế.
        s += hop(PX - 24, PY, PX + 24, 890, 14, '#a8741c', VN) + mien(`M${PX - 128} 914Q${PX - 118} 854 ${PX} 848Q${PX + 118} 854 ${PX + 128} 914Z`, '#c4881a', VN)
        sau(mo(h, s))
        let o = ''
        const dia = (X, Y, Xd, Yd) => net(`M${f(X)} ${f(Y)}L${f(Xd - 100)} ${f(Yd)}M${f(X)} ${f(Y)}L${f(Xd + 100)} ${f(Yd)}`, '#8d8a84', 9) + mien(`M${f(Xd - 116)} ${f(Yd)}H${f(Xd + 116)}Q${f(Xd + 96)} ${f(Yd + 62)} ${f(Xd)} ${f(Yd + 64)}Q${f(Xd - 96)} ${f(Yd + 62)} ${f(Xd - 116)} ${f(Yd)}Z`, '#e6b23a', VN)
        o += dia(T[0], T[1], T[0], yT) + dia(Ph[0], Ph[1], Ph[0], yP)
        o += G(T[0], yT - 2, 0, 1, binhVo)
        // Đòn cân và mặt cân có mắt.
        o += net(`M${f(T[0])} ${f(T[1])}L${f(Ph[0])} ${f(Ph[1])}`, GIAY, 44) + net(`M${f(T[0])} ${f(T[1])}L${f(Ph[0])} ${f(Ph[1])}`, '#c4881a', 30) + cham(f(T[0]), f(T[1]), 20, '#e6b23a', vienGiay(6)) + cham(f(Ph[0]), f(Ph[1]), 20, '#e6b23a', vienGiay(6))
        o += cham(PX, PY, 84, '#e6b23a', VN) + [-30, 30].map((d) => cham(PX + d, PY - 14, 23, '#fffdf6') + (can ? net(`M${PX + d - 15} ${PY - 10}q15-20 30 0`, '#1d1a16', 9) : cham(f(PX + d - 8), PY - 12, 11, '#1d1a16'))).join('')
        o += can ? mien(`M${PX - 34} ${PY + 24}Q${PX} ${PY + 30} ${PX + 34} ${PY + 24}Q${PX} ${PY + 70} ${PX - 34} ${PY + 24}Z`, '#8c2a22') : net(`M${PX - 24} ${PY + 44}Q${PX} ${PY + 26} ${PX + 24} ${PY + 44}`, '#1d1a16', 10)
        // Xu đã nằm trên đĩa.
        for (let i = 0; i < 5; i++) if (ta >= VAO[i]) { const [ox, oy] = CHO_XU[i]; o += G(Ph[0] + ox, yP + oy, 0, 1, veXu()) + toe(Ph[0] + ox, yP + oy, (ta - VAO[i]) / 0.35, { n: 7, r: 52, d: 40, w: 12, mau: '#fffdf6' }) }
        // Tua mang xu tới.
        const [[tx, ty], cam] = this.dat1(ta, yP)
        if (ta < VAO[4] + 0.22 && ta > 0.15) o += vuon(goVai(m, p, 'T'), [tx + 14, ty + 30], -16, 44, len(ta, 0.15, 0.25), [18, 11])
        if (cam >= 0) o += G(tx, ty, 0, nay((ta - VAO[cam] + 0.55) / 0.2), veXu()) + cuon(tx + 8, ty + 34, 18, 18, -1)
        // Thăng bằng: dấu tích xanh.
        o += dauTich(816, 270, muot((ta - 4.6) / 0.4), 1.2) + toe(816, 270, (ta - 5.0) / 0.4, { n: 10, r: 110, d: 56, w: 14, mau: '#f2b632' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 惠: giá 100 gạch đi, còn 50, ôm món đồ ================= */
  const veXu5 = (r = 34) => cham(0, 0, r, '#f2b632', `stroke="#a8741c" stroke-width="8"`) + cham(0, 0, r * 0.45, 'none', `stroke="#a8741c" stroke-width="7"`)
  /** Gấu bông, chân ở (0, 0), cao khoảng 460. */
  const gauBong = (vui) => {
    const N = '#c68a52', D = '#8d5a2e', K = '#f2d9b0', V = `stroke="#fffdf6" stroke-width="8"`
    let s = E(-72, -40, 62, 46, N, V) + E(72, -40, 62, 46, N, V) + E(-80, -36, 30, 24, K) + E(80, -36, 30, 24, K)
    s += E(0, -130, 112, 118, N, V) + E(0, -112, 66, 72, K) + E(-104, -160, 34, 58, N, V + ' transform="rotate(34 -104 -160)"') + E(104, -160, 34, 58, N, V + ' transform="rotate(-34 104 -160)"')
    s += cham(-82, -378, 40, N, V) + cham(82, -378, 40, N, V) + cham(-82, -378, 18, K) + cham(82, -378, 18, K) + cham(0, -306, 104, N, V) + E(0, -276, 52, 40, K) + E(0, -292, 18, 12, D) + net('M0-282v14M-18-262Q0-250 18-262', D, 7)
    s += vui ? net('M-58-322q16-20 32 0M26-322q16-20 32 0', '#1d1a16', 10) : [-42, 42].map((X) => cham(X, -318, 14, '#1d1a16') + cham(X + 4, -323, 5, '#fffdf6')).join('')
    return s + mien('M0-212L-52-238Q-64-212-52-186ZM0-212L52-238Q64-212 52-186Z', '#c93a2e', V) + cham(0, -212, 16, '#c93a2e', V)
  }
  CANH.惠 = {
    lon: 3.8, dat: 912, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 262, them: ['aomau lam', 'mieng 0 meo 1.8 o 2.5 cuoito 3.9 cuoi 4.6 cuoito 7.8', 'maHong 4.6 8.4'] } },
    dien: [],
    /** Gấu: chỗ đứng x (về phía mực lúc được ôm). */
    gau(ta) { return moc(ta, [[4.55, 680], [5.2, 520]])[0] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      if (ta < 1.75) { p.mat = 'buon'; p.gx = ta > 0.5 && ta < 1.15 ? 0.85 : 0.4; p.gy = ta > 0.5 && ta < 1.15 ? -0.8 : 0.8; p.q += 0.06 }
      else if (ta < 3.15) { p.mat = 'tron'; p.gx = 0.9; p.gy = -0.9; p.dy -= 16 * xung(ta, 2.45, 2.8) }
      else if (ta < 3.85) { p.mat = 'sao'; p.gx = 0.5; p.gy = -0.5; p.dy -= 20 * Math.abs(S((ta - 3.2) * 9)); p.q -= 0.04 }
      else if (ta < 4.55) { p.gx = 0.9 }
      else { p.mat = 'vui'; p.rot += 6 * len(ta, 5.2, 0.3) * (1 - len(ta, 5.65, 0.3)) }
      // Đưa tiền.
      const dua = khoang(ta, 3.85, 4.55, 0.2)
      if (dua > 0.01) toi(m, p, 'P', 470, 792, dua, { k: 0.6 })
      // Ôm gấu, rồi tung hứng xu bằng tua trái.
      if (ta > 4.75) anTay(p, 'P')
      const hung = len(ta, 5.65, 0.3)
      if (hung > 0.01) buong(p, 'T', [-50, -40 + 12 * S((ta - 5.65) * PI * 2 / 0.56)], hung, { k: 0.7 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, X = this.gau(ta)
        let s = nen('#f7dfd6') + gach(912, '#d9a882', '#b98260')
        // Dây treo và nhãn giá.
        const lac = 4 * S(ta * 2.2) + 14 * rung(ta, 1.85, 14, 3.5) + 14 * rung(ta, 2.45, 14, 3.5)
        const moi = nay((ta - 2.4) / 0.3), co = muot((ta - 2.35) / 0.3), gach1 = muot((ta - 1.8) / 0.3)
        let n = net('M0-60V34', '#8d5a2e', 10) + mien(goc([[-200, 74, 24], [-124, 22, 14], [124, 22, 14], [200, 74, 24], [200, 392, 30], [-200, 392, 30]]), '#fffdf6', `stroke="#8d5a2e" stroke-width="12"`) + cham(0, 58, 17, '#f7dfd6', 'stroke="#8d5a2e" stroke-width="8"')
        n += so(0, tron(214, 132, co), '100', tron(150, 92, co), co > 0.5 ? '#8a8070' : M.muc)
        if (gach1 > 0.01) { const Y = tron(214, 132, co), w = tron(150, 100, co); n += net(`M${f(-w)} ${f(Y + w * 0.3)}l${f(2 * w * gach1)} ${f(-w * 0.6 * gach1)}`, M.son, 22) }
        if (moi > 0.01) n += G(0, 280, -6, moi, so(0, 0, '50', 200, M.son))
        const Yt = 30
        s += G(696, Yt, lac, 1, n)
        if (ta > 2.42) s += mo(khoang(ta, 2.45, 5.0, 0.2), [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * PI * 2 + 0.4, r = 1 + 0.12 * S(ta * 8 + i); return net(`M${f(696 + C(a) * 238 * r)} ${f(304 + S(a) * 126 * r)}l${f(C(a) * 40)} ${f(S(a) * 32)}`, '#f2b632', 14) }).join(''))
        sau(mo(h, s))
        let o = ''
        o += G(X, 912 - 10 * xung(ta, 5.2, 5.55), -8 * len(ta, 5.0, 0.4), 1, gauBong(ta > 5.2))
        // Ôm: tua phải vòng qua bụng gấu.
        if (ta > 4.75) { const A = goVai(m, p, 'P'); o += tua([A, [A[0] + 60, 850], [X - 30, 856], [X + 70, 800], [X + 96, 758]], len(ta, 4.75, 0.45), [16, 12], 0.25) }
        // Ví xẹp và tiền.
        const tay = m.raSan(p, p.tay.P.c)
        if (ta < 3.85) {
          const k = nay((ta - 0.45) / 0.3)
          o += G(tay[0] + 26, tay[1] - 8, -8, k, mien('M-60-26Q0-6 60-26L56 30Q0 46-56 30Z', '#7d4f28', VN) + net('M-44-8Q0 8 44-8', '#e6c67c', 6) + hop(30, -2, 60, 20, 6, '#c99257') + cham(46, 9, 6, '#7d4f28')) + cuon(tay[0], tay[1], 18, 19, 1)
          for (let i = 0; i < 2; i++) { const u = (ta - 0.7 - i * 0.4) / 0.6; if (u > 0 && u < 1) o += G(tay[0] + 30 + i * 20 + 12 * S(u * 9), tay[1] + 20 + 80 * u, 140 * u, 1 - u * 0.5, net('M-14 0q14-18 28 0', '#8f8a80', 8)) }
        } else if (ta < 4.6) {
          const bay = muot((ta - 4.2) / 0.35)
          for (let i = 0; i < 3; i++) o += G(tron(tay[0] + 20 + i * 14, 560 + i * 20, bay), tron(tay[1] - 34 - i * 22, 640, bay) - 80 * S(bay * PI), 0, 1 - 0.8 * muot((bay - 0.75) / 0.25), veXu5(30))
          o += cuon(tay[0], tay[1], 17, 18, 1)
        }
        o += toe(560, 640, (ta - 4.55) / 0.4, { n: 9, r: 40, d: 60, w: 14, mau: '#f2b632' })
        // Xu dư, tung hứng.
        if (ta > 5.65) {
          const [bx, by] = m.raSan(p, p.tay.T.c), k = len(ta, 5.65, 0.25)
          for (let i = 0; i < 3; i++) { const u = ((ta - 5.65) / 1.12 + i / 3) % 1; o += G(bx - 6 + 40 * S(u * PI * 2), by - 40 - 300 * S(u * PI), u * 360, k, veXu5(32)) }
        }
        if (ta > 5.2) for (let i = 0; i < 3; i++) { const u = (ta - 5.2 - i * 0.5) / 1.2; if (u > 0 && u < 1) o += G(330 + i * 50 + 16 * S(u * 7), 440 - 150 * u, 0, 0.75 * nay(u * 3) * (1 - kep((u - 0.7) / 0.3)), timVe('#e2736a')) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 顾: thay tã, pha sữa, bế ru, đắp chăn, hết việc này tới việc khác ================= */
  DO_THEM.ta46 = () => [{ lop: 'ao', thu: 1, goc: [0, -20], ve: '<g></g>', song: (g, t) => { const moi = t > 1.75; sua1(g, mien('M-70-27Q0-19 70-27V14H-70Z', moi ? '#fffdf6' : '#e8d98a') + mien('M-70-27Q0-19 70-27V-21Q0-13-70-21Z', moi ? '#7cc0e4' : '#c4a83a') + (moi ? '' : cham(-8, -9, 4, '#b08a2a') + cham(10, -12, 3, '#b08a2a'))) } }]
  DO_THEM.num46 = () => [{ lop: 'mat', thu: 3, goc: [0, -41], theo: 1, ve: '<g></g>', song: (g, t) => sua1(g, (t > 1.2 && t < 2.45) || (t > 4.75 && t < 6.6) ? '<circle cx="0" cy="-33" r="4.800" fill="none" stroke="#fbe3a0" stroke-width="2.800"/>' + mien('M-13-45C-9-50-3-46 0-46C3-46 9-50 13-45C17-39 10-35 0-38C-10-35-17-39-13-45Z', '#f06d9a', 'stroke="#fffdf6" stroke-width="2" stroke-linejoin="round"') + cham(0, -42, 3.6, '#fffdf6') : '') }]
  const binhSua = (muc) => {
    const d = 'M-52-70Q-52-92-30-96H30Q52-92 52-70V92Q52 110 34 110H-34Q-52 110-52 92Z'
    return `<path d="${d}" fill="#dff0f6" stroke="#fffdf6" stroke-width="12"/>` + hop(-44, 100 - 170 * muc, 44, 102, 12, '#fff6dc') + net('M14-40H42M24-12H42M14 16H42M24 44H42', '#7a9fb0', 8) + `<path d="${d}" fill="none" stroke="#3f7fb4" stroke-width="7"/>` + hop(-40, -122, 40, -92, 8, '#d0703a') + mien('M-18-122Q-22-152-10-160Q0-170 10-160Q22-152 18-122Z', '#e8b07a')
  }
  const VIEC46 = [1.05, 2.2, 3.4, 4.6]
  CANH.顾 = {
    lon: 3.85, dat: 926, D: 8.4,
    vai: {
      muc: { ai: 'muctinh', x: 214, them: ['aomau cam', 'mieng 0 o 1.05 cuoi 3.4 cuoito 4.6 cuoi 5.4 ha 5.9 ngang 6.75 o 7.4 cuoito 8.4', 'mohoi 0.6 4.4', 'mohoi 5.4 6.6'] },
      be: { ai: 'mucbe', x: 566, y: 800, lon: 0.74, them: ['ta46', 'num46', 'mieng -37:1.3 0 khoc 1.2 0 2.45 0 3.4 cuoi 4.75 0 6.65 cuoito 8.4', 'nuocmat 0.3 1.15'] },
    },
    dien: [],
    /** Chỗ em bé: [x, y]. */
    be(ta) { const [x, y] = moc(ta, [[3.35, 566, 800], [3.75, 566, 722], [4.45, 566, 722], [4.8, 596, 790]]); const ru = khoang(ta, 3.7, 4.5, 0.2) * S((ta - 3.7) * PI * 2 / 0.8); return [x + 46 * ru, y - 12 * Math.abs(ru), 9 * ru] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, c = the.be, mb = vai.be.m;
      const [bx, by, g] = this.be(ta); mb.x = bx; mb.y = by; c.rot += g
      if (ta < 1.05) { c.q += 0.05 * S(ta * 21); c.rot += 4 * S(ta * 13); c.mat = 'chat'; for (const [t, s] of [['T', -1], ['P', 1]]) buong(c, t, [s * 48, -60 + 14 * S(ta * 19 + s)], 1, { k: 0.8 }) }
      else if (ta < 2.2) c.mat = 'tron'
      else if (ta < 3.4) c.mat = 'vui'
      else if (ta < 4.6) c.mat = 'vui'
      else if (ta < 6.6) c.mat = 'ngu'
      else { c.mat = 'vui'; c.dy -= (20 * Math.abs(S((ta - 6.6) * 7))) / mb.s * 3 * khoang(ta, 6.7, 8.4, 0.3); for (const [t, s] of [['T', -1], ['P', 1]]) buong(c, t, [s * 46, -70 + 10 * S(ta * 12 + s)], len(ta, 6.7, 0.3), { k: 0.8 }) }
      p.gx = 0.9; p.gy = 0.1
      if (ta < 1.05) { p.mat = 'tron'; p.dy -= 12 * xung(ta, 0.45, 0.75) }
      // Bốn việc.
      if (ta >= 1.05 && ta < 4.6) anTay(p, 'P')
      if (ta >= 3.4 && ta < 4.6) anTay(p, 'T')
      m.x = moc(ta, [[3.35, 214], [3.75, 296], [4.45, 296], [4.75, 214]])[0]
      if (ta >= 3.4 && ta < 4.6) { p.mat = 'vui'; p.rot += 4 * S((ta - 3.7) * PI * 2 / 0.8) }
      const dap = khoang(ta, 4.8, 5.45, 0.2); if (dap > 0.01) toi(m, p, 'P', 500 - 40 * len(ta, 5.1, 0.3), tron(850, 790, len(ta, 4.85, 0.35)), dap, { k: 0.5 })
      const phich = len(ta, 5.45, 0.25) * (1 - len(ta, 6.75, 0.15))
      p.q += 0.22 * phich; p.rot -= 5 * phich
      if (phich > 0.2) { p.chan = (i, [x, y]) => [x * (1 + 0.4 * phich), y]; p.mat = ta < 5.9 ? 'chat' : 'ngu'; for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 37, -8], phich, { k: 0.8 }) }
      if (ta > 6.75) { p.mat = ta < 7.4 ? 'tron' : 'vui'; p.dy -= 44 * xung(ta, 6.8, 7.25); p.q -= 0.08 * xung(ta, 6.8, 7.25); const gio = len(ta, 6.8, 0.2); for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 48, -92], gio * (1 - len(ta, 7.5, 0.4)), { k: 0.8 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mb = x.vai.be.m, lat = boc(m)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, c = the.be, [bx, by] = this.be(ta)
        const quay = VIEC46.reduce((a, t) => a + xung(ta, t - 0.13, t + 0.13), 0)
        lat(1 - 0.82 * quay, 1, m.x, m.y)
        const noi = muot((ta - 4.55) / 0.25)
        let s = nen('#e3ecd9') + gach(926, '#cdb48a', '#a98d60')
        // Cửa sổ treo dây đồ chơi.
        s += net('M330 40Q512 96 694 40', '#8d5a2e', 7) + [[400, 70, '#d4607f'], [512, 86, '#f2b632'], [624, 70, '#5a8fb8']].map(([X, Y, mau], i) => net(`M${X} ${Y - 8}v${44 + 6 * S(ta * 2 + i)}`, '#8d5a2e', 5) + G(X, Y + 62 + 6 * S(ta * 2 + i), 12 * S(ta * 2.4 + i), 1, i === 1 ? mien('M0-34L10-10L34-8L15 8L22 32L0 18L-22 32L-15 8L-34-8L-10-10Z', mau) : cham(0, 0, 28, mau))).join('')
        // Bàn thay tã, rồi cái nôi.
        if (ta < 4.6) s += hop(456, 800, 690, 836, 18, '#7cc0e4', VN) + hop(478, 836, 504, 930, 8, '#8d5a2e') + hop(640, 836, 666, 930, 8, '#8d5a2e')
        if (noi > 0.01) { s += G(596, 920, 0, nay(noi), [-160, -96, -32, 32, 96, 160].map((X) => net(`M${X} -250V-110`, '#a8703c', 18)).join('') + net('M-166-250H166', '#8d5a2e', 26)) }
        // Tua kia luồn sau lưng mực ra đỡ lưng em bé.
        if (ta >= 3.4 && ta < 4.6) { const B = goVai(m, p, 'T'); s += tua([B, [B[0] + 90, B[1] - 20], [bx - 130, by - 40], [bx - 40, by - 34], [bx + 70, by - 70], [bx + 124, by - 96]], len(ta, 3.4, 0.25), [16, 11], 0.25) }
        sau(mo(h, s))
        let o = ''
        // Thành nôi trước và chăn.
        const dap = muot((ta - 4.9) / 0.35)
        if (noi > 0.01) {
          if (dap > 0.01) { const Y = tron(826, 732, dap); o += mien(`M458 ${f(Y)}Q596 ${f(Y + 16)} 734 ${f(Y)}V832H458Z`, '#d4607f', VN) + net(`M470 ${f(Y + 24)}Q596 ${f(Y + 40)} 722 ${f(Y + 24)}`, '#fffdf6', 12) }
          o += G(596, 920, 0, nay(noi), hop(-178, -120, 178, -34, 22, '#c48f56', VN) + net('M-130-34Q0 26 130-34', '#8d5a2e', 24) + cham(-80, -76, 16, '#fbe3a0') + cham(0, -76, 16, '#fbe3a0') + cham(80, -76, 16, '#fbe3a0'))
        }
        const A = goVai(m, p, 'P')
        // 1. Khóc: nước mắt bắn vòng.
        if (ta < 1.1) for (let i = 0; i < 6; i++) { const u = (ta * 1.8 + i / 6) % 1, sg = i % 2 ? 1 : -1; o += giot(bx + sg * (60 + 150 * u), by - 130 - 110 * S(u * PI) + 80 * u, 1.2 * (1 - u * 0.5)) }
        if (ta > 0.25 && ta < 1.0) o += net(`M${bx - 110} ${by - 230}l-34-34M${bx + 110} ${by - 230}l34-34M${bx} ${by - 270}v-44`, M.son, 14)
        // 2. Thay tã: tã bẩn bay đi, tã sạch đưa vào.
        if (ta >= 1.05 && ta < 2.2) {
          const cu = kep((ta - 1.75) / 0.4), moi = muot((ta - 1.3) / 0.45), taTo = mien('M-86-40H86Q92-4 60 8Q30 16 22 52Q0 62-22 52Q-30 16-60 8Q-92-4-86-40Z', '#fffdf6', `stroke="#3f7fb4" stroke-width="8" stroke-linejoin="round"`) + hop(-86, -44, 86, -24, 6, '#7cc0e4')
          if (ta > 1.75 && cu < 1) o += G(bx + 260 * cu, by - 20 - 320 * cu + 200 * cu * cu, 300 * cu, 0.7, mien('M-86-40H86Q92-4 60 8Q30 16 22 52Q0 62-22 52Q-30 16-60 8Q-92-4-86-40Z', '#e8d98a', VN)) + net(`M${f(bx + 250 * cu - 40)} ${f(by - 20 - 300 * cu + 200 * cu * cu - 56)}q10-18 0-34t4-30`, '#8a9a3a', 8)
          const X = tron(400, bx, moi), Y = tron(690, by - 22, moi)
          if (ta < 1.75) o += G(X, Y, 0, tron(1.35, 1.05, moi), taTo)
          o += vuon(A, ta < 1.75 ? [X - 66, Y + 4] : [bx - 100, by - 34], 0, 56, len(ta, 1.05, 0.15))
          if (ta < 1.75) o += cuon(X - 60, Y, 18, 19, 1)
          o += toe(bx, by - 30, (ta - 1.75) / 0.4, { n: 10, r: 100, d: 60, w: 15, mau: '#fffdf6' })
        }
        // 3. Bình sữa.
        if (ta >= 2.2 && ta < 3.4) {
          const den = muot((ta - 2.3) / 0.3), muc = 0.95 - 0.8 * muot((ta - 2.6) / 0.75), X = tron(380, bx - 128, den), Y = tron(640, by - 42, den), nhip = 5 * S(ta * 12) * len(ta, 2.6, 0.2)
          o += vuon(A, [X - 20, Y + 34], 0, 60, len(ta, 2.2, 0.15))
          o += G(X + nhip, Y, tron(10, 74, den), 0.95, binhSua(muc)) + cuon(X - 14, Y + 34, 19, 20, 1)
        }
        // 4. Bế ru: hai tua làm võng đỡ dưới em bé.
        if (ta >= 3.4 && ta < 4.6) {
          const k = len(ta, 3.4, 0.25)
          o += tua([A, [A[0] + 46, A[1] + 26], [bx - 84, by + 10], [bx - 4, by + 14], [bx + 76, by - 6], [bx + 100, by - 46]], k, [16, 11], 0.25)
          for (let i = 0; i < 3; i++) { const u = (ta * 0.9 + i / 3) % 1; o += G(bx + 130 + 30 * S(u * 8), by - 160 - 180 * u, 12 * S(u * 6), Math.min(1, (1 - u) * 2), E(-12, 26, 20, 15, '#4f7d6a', 'transform="rotate(-20 -12 26)"') + net('M5 24V-40Q24-34 32-14', '#4f7d6a', 10)) }
        }
        // 5. Đắp chăn.
        if (ta >= 4.8 && ta < 5.45) { const [tx, ty] = m.raSan(p, p.tay.P.c); o += cuon(tx, ty, 18, 19, 1) }
        if (ta > 4.95 && ta < 6.6) for (let i = 0; i < 3; i++) { const u = (ta * 0.7 + i / 3) % 1; o += mo(Math.min(1, (1 - u) * 2.5), so(bx + 100 + 80 * u + 12 * S(u * 6), by - 190 - 170 * u, 'z', 40 + 40 * u, '#3f5c8a')) }
        // Nhịp xoay đổi việc.
        for (const t of VIEC46) { const u = (ta - t + 0.13) / 0.45; o += toe(214, 690, u, { n: 9, r: 130, d: 60, w: 15, mau: '#fffdf6' }) }
        o += toe(bx, by - 120, (ta - 6.65) / 0.4, { n: 10, r: 130, d: 70, w: 16, mau: '#f2b632' })
        if (ta > 7.3) o += G(420 + 10 * S(ta * 5), 420 - 50 * (ta - 7.3), 0, nay((ta - 7.3) / 0.3), timVe())
        ve(mo(h, o))
      }
    },
  }

  /* ================= 卫: hai vệ sĩ gạt hết mọi thứ bay tới ================= */
  DO_THEM.vesi46 = () => [
    { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-45, '#2b3447') + mien('M-19-46L0-16L19-46Z', '#fffdf6') + mien('M-4-43H4L7-24L0-17L-7-24Z', '#1d1a16') + mien('M-70-9H70V-4H-70Z', '#fffdf6') },
    { lop: 'mat', thu: 2, goc: [0, -52], theo: 1, ve: net('M-31-55H31', '#fffdf6', 3) + [-1, 1].map((s) => mien(`M${s * 3}-61H${s * 26}C${s * 28}-49 ${s * 22}-42.500 ${s * 14}-42.500C${s * 6}-42.500 ${s * 2.4}-50 ${s * 3}-61Z`, '#4a6f96', 'stroke="#fffdf6" stroke-width="2.4" stroke-linejoin="round"') + net(`M${s * 14 - 7}-53l8-5M${s * 14 - 2}-48l6-4`, '#cfe4f4', 2.2)).join('') },
    { lop: 'truoc', thu: 1, goc: [30, -60], ve: net('M29-62q9 2 8 14q3 4-2 8t1 10', '#fffdf6', 4.4) + net('M29-62q9 2 8 14q3 4-2 8t1 10', '#1d1a16', 1.8) + cham(29.5, -62, 4, '#fffdf6') },
  ]
  DO_THEM.sao46 = () => [
    { lop: 'truoc', thu: 1, goc: [0, -124], vien: 1, ve: mien(goc(Array.from({ length: 10 }, (_, i) => { const a = (i * PI) / 5 - PI / 2, d = i % 2 ? 11 : 24; return [C(a) * d, -135 + S(a) * d, 1] })), '#f2b632') },
    { lop: 'than', thu: 0, goc: [0, -25], ve: [[-19, -27, 6], [4, -20, 8], [21, -30, 5], [-6, -32, 4], [15, -14, 4]].map(([X, Y, r]) => mien(`M${X} ${Y - r}Q${X} ${Y} ${X + r} ${Y}Q${X} ${Y} ${X} ${Y + r}Q${X} ${Y} ${X - r} ${Y}Q${X} ${Y} ${X} ${Y - r}Z`, '#fffdf6')).join('') },
  ]
  const caChua = () => cham(0, 0, 46, '#d23c2c', `stroke="#fffdf6" stroke-width="8"`) + mien('M0-32L-24-48L-6-44L0-62L6-44L24-48Z', '#4f9450') + E(-16, -14, 9, 14, '#f08a76', 'transform="rotate(35 -16 -14)"')
  const giayBay = () => mien('M-66-20Q-66-44-40-44Q-20-18 12-20Q68-10 68 18Q68 32 48 32H-50Q-66 32-66 14Z', '#8d5a2e', VN) + hop(-66, 20, 68, 40, 8, '#4a3020') + net('M-18-22l14 18M0-26l14 18', '#fffdf6', 6)
  const bongBay = () => cham(0, 0, 52, '#fffdf6', 'stroke="#1d1a16" stroke-width="7"') + mien('M0-18L17-6L11 15H-11L-17-6Z', '#1d1a16') + [0, 72, 144, 216, 288].map((a) => G(0, 0, a, 1, mien('M-13-49H13L8-37H-8Z', '#1d1a16') + net('M0-18V-38', '#1d1a16', 6))).join('')
  const vienGiay6 = () => mien('M-42-12L-22-42L14-44L42-18L40 24L10 44L-28 36L-44 14Z', '#fffdf6', `stroke="#8f8a80" stroke-width="7" stroke-linejoin="round"`) + net('M-18-20L2 2L28-8M2 2L-10 24', '#8f8a80', 6)
  const lonNuoc = () => hop(-30, -48, 30, 48, 12, '#3b8279', VN) + hop(-30, -48, 30, -30, 8, '#c9ccd0') + hop(-30, -8, 30, 18, 4, '#fbe3a0')
  /* Vật bay: [giây tới, từ x, từ y, chạm x, chạm y, vật, ai gạt: 'T' trái, 'P' phải, 'H' cả hai]. */
  const BAY = [
    [0.85, -90, 420, 354, 540, caChua, 'T'], [1.75, 1110, 420, 670, 540, giayBay, 'P'], [2.75, 512, -90, 512, 400, bongBay, 'H'],
    [3.55, -90, 300, 345, 500, vienGiay6, 'T'], [3.85, 1110, 260, 680, 500, lonNuoc, 'P'], [4.2, -90, 640, 364, 598, giayBay, 'T'], [4.5, 1110, 620, 660, 598, caChua, 'P'], [4.9, 700, -90, 570, 420, lonNuoc, 'P'],
  ]
  CANH.卫 = {
    lon: 3.6, dat: 920, D: 8,
    vai: {
      sao: { ai: 'muctinh', x: 512, lon: 0.92, them: ['aomau hong', 'sao46', 'mieng 0 cuoi 3.4 o 5.3 cuoi 6.5 hato 8', 'maHong 6.4 8.6'] },
      vt: { ai: 'muctinh', x: 196, lon: 1.09, them: ['vesi46', 'mieng 0 ngang 6.6 cuoi 8'] },
      vp: { ai: 'muctinh', x: 828, lon: 1.09, them: ['vesi46', 'mieng 0 ngang 6.6 cuoi 8'] },
    },
    dien: [],
    /** Mức gạt của một bên ở giây ta: [mức, đích x, đích y]. */
    gat(ta, ben) {
      let k = 0, X = 0, Y = 0
      for (const [t, , , cx, cy, , ai] of BAY) if (ai === ben || ai === 'H') { const u = khoang(ta, t - 0.3, t + 0.28, 0.14); if (u > k) { k = u; X = ai === 'H' ? (ben === 'T' ? 530 : 494) : cx + (ben === 'T' ? -20 : 20); Y = ai === 'H' ? cy + (ben === 'T' ? 46 : 78) : cy + 20 } }
      return [k, X, Y]
    },
    sua(the, ta, vai) {
      const s0 = the.sao, di = 1 - len(ta, 5.3, 0.4)
      for (const ten of ['sao', 'vt', 'vp']) { const p = the[ten], i = ten === 'sao' ? 0 : ten === 'vt' ? 1 : 2; p.dy -= 9 * Math.abs(S(ta * 6 + i)) * di; if (di > 0.05) p.chan = (j, [x, y]) => { const a = ta * 12 + j * 2.1 + i; return [x + 6 * C(a) * di, y - Math.max(0, S(a)) * 7 * di] } }
      s0.gx = moc(ta, [[0.5, 0], [0.85, -0.8], [1.3, 0], [1.75, 0.8], [2.2, 0], [5.4, 0]])[0]; s0.gy = ta > 2.45 && ta < 3.1 ? -0.9 : ta > 5.4 && ta < 6.3 ? -0.8 : 0
      if (ta > 2.7 && ta < 5.3) s0.mat = 'vui'
      if (ta > 6.35) s0.mat = 'vui'
      for (const [ten, ben, s] of [['vt', 'T', 1], ['vp', 'P', -1]]) {
        const p = the[ten], m = vai[ten].m, [k] = this.gat(ta, ben)
        const hoa = khoang(ta, 5.75, 8.6, 0.35), trong = ben === 'T' ? 'P' : 'T'
        if (k > 0.04 || hoa > 0.04) anTay(p, trong)
        p.rot += s * 6 * Math.max(k, hoa * 0.6)
        p.gx = k > 0.3 ? s * 0.8 : 0
        if (ta > 5.4 && ta < 6.6) { p.gx = s * 0.8; p.gy = -0.5 }
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mt = x.vai.vt.m, mp = x.vai.vp.m
      return (ta, the, { hien }) => {
        const h = kep(hien), troi = Math.min(ta, 5.6) * 130
        let s = nen('#4a5878') + gach(770, '#6f6a62', '#4d4943')
        // Phố trôi: cột đèn và đám đông loé máy ảnh.
        for (let i = 0; i < 5; i++) { const X = ((i * 260 - troi * 0.8) % 1300 + 1300) % 1300 - 140; s += net(`M${f(X)} 770V300`, '#35405c', 18) + cham(f(X), 296, 26, '#f7e2a4') }
        for (let i = 0; i < 4; i++) { const u = (ta * 1.3 + i * 0.27) % 1; if (u < 0.3) s += ngoiSao46(((i * 331 - troi) % 1100 + 1100) % 1100 - 40, 180 + (i % 3) * 110, 46 * S((u / 0.3) * PI)) }
        // Thảm đỏ chạy.
        s += mien('M250 770H774L1010 1044H14Z', '#c93a2e') + mien('M270 770H286L84 1044H42ZM754 770H738L940 1044H982Z', '#f2b632')
        for (let i = 0; i < 4; i++) { const u = ((troi / 260 + i / 4) % 1), Y = 770 + 274 * u * u; s += net(`M${f(250 - 236 * u * u)} ${f(Y)}H${f(774 + 236 * u * u)}`, '#a82f25', 8 + 12 * u) }
        sau(mo(h, s))
        let o = ''
        // Tua gạt của hai vệ sĩ.
        for (const [ten, ben, sg, m] of [['vt', 'T', 1, mt], ['vp', 'P', -1, mp]]) {
          let [k, X, Y] = this.gat(ta, ben)
          const hoa = khoang(ta, 5.75, 8.6, 0.35)
          if (hoa > k) { const [fx, fy] = this.hoa(ta); k = hoa; X = fx - sg * 62; Y = fy + 14 }
          if (k < 0.04) continue
          const p = the[ten], A = goVai(m, p, ben === 'T' ? 'P' : 'T')
          o += tua([A, [A[0] + sg * 74, tron(A[1], Y, 0.15)], [tron(A[0], X, 0.55) + sg * 40, tron(A[1], Y, 0.72)], [X, Y]], Math.min(1, k * 1.05), [17, 13], 0.25)
        }
        // Vật bay tới rồi bật ngược.
        for (const [t, x0, y0, cx, cy, vat] of BAY) {
          const u = (ta - t + 0.45) / 0.45, v = (ta - t) / 0.55
          if (u <= 0 || v >= 1) continue
          if (v < 0) { const X = tron(x0, cx, u), Y = tron(y0, cy, u) - 60 * S(u * PI); o += net(`M${f(tron(x0, cx, u - 0.28))} ${f(tron(y0, cy, u - 0.28) - 60 * S(kep(u - 0.28) * PI))}L${f(tron(x0, cx, u - 0.12))} ${f(tron(y0, cy, u - 0.12) - 60 * S(kep(u - 0.12) * PI))}`, '#fffdf6', 12) + G(X, Y, 360 * u, 1, vat()) }
          else { const dx = cx < 500 ? -1 : cx > 524 ? 1 : 0.4; o += G(cx + dx * 420 * v, cy - 300 * v + 260 * v * v, -520 * v, 1 - 0.35 * v, vat()) }
          o += toe(cx, cy + 10, (ta - t) / 0.35, { n: 9, r: 52, d: 60, w: 15, mau: '#fbe3a0' })
        }
        // Cánh hoa rơi, hai tua cùng đỡ.
        if (ta > 5.35) { const [fx, fy] = this.hoa(ta); o += G(fx, fy, 30 * S(ta * 5) * (1 - len(ta, 6.1, 0.3)), nay((ta - 5.35) / 0.3), mien('M0 30C-42 6-34-34-8-28L0-16L8-28C34-34 42 6 0 30Z', '#f7a8bd', `stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"`)) }
        o += toe(512, 380, (ta - 6.15) / 0.45, { n: 10, r: 60, d: 60, w: 14, mau: '#f7a8bd' })
        ve(mo(h, o))
      }
    },
    /** Chỗ cánh hoa. */
    hoa(ta) { const u = kep((ta - 5.4) / 0.85); return [512 + 90 * S(u * PI * 2.5) * (1 - u), tron(60, 376, u)] },
  }
  function ngoiSao46(X, Y, r) { return r < 3 ? '' : mien(`M${f(X)} ${f(Y - r)}Q${f(X)} ${f(Y)} ${f(X + r)} ${f(Y)}Q${f(X)} ${f(Y)} ${f(X)} ${f(Y + r)}Q${f(X)} ${f(Y)} ${f(X - r)} ${f(Y)}Q${f(X)} ${f(Y)} ${f(X)} ${f(Y - r)}Z`, '#fffdf6') }

  /* ================= 保: bọc trứng ba lớp bông, hộp lăn xuống bậc, trứng vẫn nguyên ================= */
  const veTrung = (mat, sang = 0) => mien('M0-92C46-92 72-30 72 16C72 66 40 92 0 92C-40 92-72 66-72 16C-72-30-46-92 0-92Z', '#f7e3c0', `stroke="#c99a5a" stroke-width="7"`) + E(-36, -40, 12, 24, '#fffdf6', 'transform="rotate(32 -36 -40)"') + E(-42, 30, 15, 9, '#f0a0a0') + E(42, 30, 15, 9, '#f0a0a0') +
    (mat === 'vui' ? net('M-40 10q14-20 28 0M12 10q14-20 28 0', '#1d1a16', 9) : mat === 'nham' ? net('M-40 6q14 12 28 0M12 6q14 12 28 0', '#1d1a16', 8) : [-26, 26].map((X) => cham(X, 6, 13, '#1d1a16') + cham(X + 4, 1, 4.5, '#fffdf6')).join('')) + (mat === 'vui' ? mien('M-22 30Q0 36 22 30Q0 62-22 30Z', '#8c2a22') : mat === 'o' ? cham(0, 40, 9, '#8c2a22') : net('M-16 36Q0 48 16 36', '#1d1a16', 8))
  const bongGon = (rx, ry) => { let s = ''; const n = 12; for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2; s += cham(f(C(a) * rx * 0.82), f(S(a) * ry * 0.82), f(rx * 0.32), '#fffdf6', 'stroke="#b9ad93" stroke-width="5"') } return s + E(0, 0, rx * 0.86, ry * 0.86, '#fffdf6') }
  /** Hộp các tông tâm đáy (0, 0): rộng 204, cao 160. nap: góc nắp mở, bang: băng dán. */
  const hopBia = (nap, bang, sauNap = 0) => (sauNap > 0.02 ? mien(`M-102-156L${f(-102 + 14 * sauNap)} ${f(-156 - 92 * sauNap)}H${f(102 - 14 * sauNap)}L102-156Z`, '#dcae6c', VN) : '') + hop(-102, -160, 102, 0, 12, '#c99257', VN) + net('M-102-112H102', '#a8703c', 8) + net('M-60-40h40M-60-64h24', '#a8703c', 8) + (sauNap > 0.02 ? '' : G(106, -162, nap, 1, hop(-212, -26, 0, 6, 8, '#d9a866', VN))) + (bang > 0.01 ? hop(-24, -190, 24, -190 + 120 * bang, 3, '#f2d24a', 'opacity=".95"') : '')
  CANH.保 = {
    lon: 3.6, dat: 648, D: 8,
    vai: { muc: { ai: 'muctinh', x: 158, them: ['aomau lam', 'mieng 0 cuoi 2.8 hato 4.0 o 4.75 cuoito 8', 'mohoi 2.9 4.7 ban', 'maHong 5.8 8.6'] } },
    dien: [],
    /** Hộp: [x, y đáy, nghiêng]. */
    hopO(ta) {
      if (ta < 2.78) return [356, 520, 0]
      return moc(ta, [[2.78, 356, 520, 0], [2.98, 412, 520, 18], [3.18, 552, 712, 110], [3.34, 610, 640, 200], [3.52, 718, 800, 290], [3.66, 776, 736, 350], [3.86, 884, 888, 450], [4.02, 890, 856, 360], [4.2, 890, 888, 360]])
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      buoc(vai, the, 'muc', ta, [[3.95, 158, 648], [4.25, 372, 648], [4.45, 480, 724], [4.68, 684, 884]], { nhin: 0 })
      if (ta > 3.95 && ta < 4.68) p.dy -= 8 * Math.abs(S(ta * 17))
      p.gx = 0.9; p.gy = ta < 2.8 ? 0.2 : ta < 4.3 ? 0.7 : 0.4
      if (ta >= 2.9 && ta < 4.8) p.mat = 'tron'
      if (ta > 4.0 && ta < 4.75) p.q += 0.05 * khoang(ta, 4.15, 4.75, 0.1)
      if (ta > 2.85 && ta < 3.6) { const k = khoang(ta, 2.85, 3.6, 0.12); for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 50, -78 + 10 * S(ta * 22 + s)], k, { k: 0.7 }) }
      // Gói trứng, đóng hộp.
      if (ta < 2.55) anTay(p, 'P')
      if (ta > 4.68 && ta < 5.75) toi(m, p, 'P', 808, 724 - 70 * len(ta, 4.8, 0.25), len(ta, 4.68, 0.15) * (1 - len(ta, 5.4, 0.3)), { k: 0.6 })
      if (ta > 4.8) { p.mat = ta < 5.0 ? 'tron' : 'vui'; p.dy -= 16 * xung(ta, 4.95, 5.35) }
      if (ta > 5.65) { anTay(p, 'P'); p.rot += 7 * len(ta, 5.85, 0.35); p.mat = 'vui'; p.gx = 0.6; p.gy = 0 }
    },
    /** Trứng lúc ra khỏi hộp: [x, y]. */
    om(ta) { return moc(ta, [[5.0, 890, 800], [5.5, 890, 610], [5.75, 890, 610], [6.15, 854, 752]]) },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#dfe7ee')
        // Bậc thang.
        s += mien('M-20 648H466V724H646V804H826V884H1044V1044H-20Z', '#c9a577') + net('M-20 648H466V724H646V804H826V884H1044', '#8d6440', 16)
        // Bàn nhỏ.
        s += hop(262, 520, 452, 548, 10, '#a8703c', VN) + hop(284, 548, 306, 644, 6, '#7d4f28') + hop(408, 548, 430, 644, 6, '#7d4f28')
        sau(mo(h, s))
        let o = ''
        const [hx, hy, hg] = this.hopO(ta), vaoHop = muot((ta - 2.0) / 0.25), dong = muot((ta - 2.25) / 0.2), bang = muot((ta - 2.45) / 0.22), mo1 = muot((ta - 4.8) / 0.2)
        const A = goVai(m, p, 'P')
        // Hộp trên bàn hiện ra khi tới lượt đóng.
        const coHop = nay((ta - 1.75) / 0.25)
        {
          // Trứng và ba lớp bông.
          if (ta < 2.25) {
            const X = tron(356, 356, vaoHop), Y = tron(430, 444, vaoHop), LOP = [[0.75, 86, 104], [1.15, 100, 116], [1.55, 112, 126]]
            let t = veTrung(ta > 0.7 ? 'nham' : 'mo')
            for (const [t0, rx, ry] of LOP) { const k = nay((ta - t0) / 0.28); if (k > 0.01) t += G(0, ta > t0 + 0.02 ? 0 : -20, 0, k, bongGon(rx * (t0 < 0.8 ? 0.84 : t0 < 1.2 ? 0.92 : 1), ry * (t0 < 0.8 ? 0.6 : t0 < 1.2 ? 0.76 : 0.92))) }
            if (ta > 1.55) t += net('M-70 6Q0 34 70 6M-58-46Q0-22 58-46', '#d9d0bc', 9)
            o += G(X, Y, 0, tron(1, 0.62, vaoHop), t)
          }
          if (coHop > 0.01 && ta >= 1.75) o += `<g transform="translate(${f(hx)} ${f(hy - 80)}) rotate(${f(hg)}) scale(${r2(coHop)}) translate(0 80)">${hopBia(100 * (1 - dong), bang * (1 - mo1), mo1)}</g>`
        }
        // Tua làm việc bên bàn.
        if (ta < 2.55) {
          const vong = (ta - 0.55) * PI * 2 / 0.4, quan1 = khoang(ta, 0.55, 1.85, 0.12)
          const tx = ta < 1.85 ? 356 - 96 * C(vong) * quan1 - 90 * (1 - quan1) : ta < 2.45 ? moc(ta, [[1.85, 262, 450], [2.05, 280, 400], [2.45, 300, 352]])[0] : 356, ty = ta < 1.85 ? 462 + 70 * S(vong) * quan1 : ta < 2.45 ? 352 : moc(ta, [[2.45, 356, 340], [2.55, 356, 440]])[1]
          o += vuon(A, [tx, ty], -10, ta < 1.85 ? 30 : 0, 1) + (quan1 > 0.5 ? E(tx + 14, ty - 8, 30, 24, '#fffdf6', 'stroke="#b9ad93" stroke-width="5"') : '')
        }
        // Rơi, lăn.
        if (ta > 2.95 && ta < 3.95) o += net(`M${f(hx - 130)} ${f(hy - 190)}q40-20 70 0M${f(hx - 150)} ${f(hy - 130)}q40-20 70 0`, '#8d6440', 12)
        for (const [t, X, Y] of [[3.18, 552, 712], [3.52, 718, 800], [3.86, 884, 884]]) o += toe(X, Y, (ta - t) / 0.35, { n: 9, r: 60, d: 70, w: 16, mau: '#fffdf6', g0: 180, g1: 360 })
        // Mở nắp: trứng vẫn nguyên.
        if (ta > 4.88) {
          const [ex, ey] = this.om(ta), ra = muot((ta - 5.0) / 0.5)
          const sang = nay((ta - 5.05) / 0.35) * (1 - muot((ta - 6.1) / 0.4))
          if (sang > 0.01) o += cham(f(ex), f(ey), f(118 * sang * (1 + 0.05 * S(ta * 7))), '#fff1a8', 'opacity=".85"')
          if (ta < 5.0) o += bongGon(78, 40).replace(/^/, `<g transform="translate(890 ${f(hy - 160)})">`) + '</g>'
          o += G(ex, ey, 6 * S(ta * 5) * len(ta, 6.2, 0.3), tron(0.7, 1, ra), veTrung(ta > 5.0 ? 'vui' : 'nham'))
          if (ra < 0.35) o += hop(hx - 100, hy - 150, hx + 100, hy - 2, 12, '#c99257', VN) + net(`M${hx - 100} ${hy - 112}h200`, '#a8703c', 8)
          o += toe(ex, ey, (ta - 5.15) / 0.5, { n: 12, r: 130, d: 70, w: 16, mau: '#f2b632' })
          // Ôm trứng áp má.
          if (ta > 5.65) o += tua([A, [A[0] + 30, ey + 92], [ex - 14, ey + 98], [ex + 62, ey + 60], [ex + 78, ey + 14]], len(ta, 5.65, 0.4), [16, 12], 0.25)
          for (let i = 0; i < 3; i++) { const u = (ta - 6.2 - i * 0.4) / 1.2; if (u > 0 && u < 1) o += G(830 + i * 44 + 14 * S(u * 7), 560 - 190 * u, 0, 0.8 * nay(u * 3) * (1 - kep((u - 0.7) / 0.3)), timVe('#e2736a')) }
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 防: đội mũ trước, táo rơi trúng cũng không sao ================= */
  const muBH = () => mien('M-41-80C-43-116-23-136 0-136C23-136 43-116 41-80Z', '#f2b632', `stroke="#fffdf6" stroke-width="3" stroke-linejoin="round"`) + mien('M-49-82Q0-92 49-82Q52-74 44-73Q0-81-44-73Q-52-74-49-82Z', '#d99a1c') + net('M-8-132Q-12-110-12-88M8-132Q12-110 12-88', '#d99a1c', 3.4) + net('M-30-108Q-22-124-10-128', '#fbe08a', 4)
  /** Quai mũ, khuy cài dưới miệng. k: 0 quai còn buông, 1 đã cài. */
  const quaiMu = (k) => net(`M-37-76Q-38-42 ${f(tron(-30, -5, k))} ${f(tron(-28, -29, k))}M37-76Q38-42 ${f(tron(30, 5, k))} ${f(tron(-28, -29, k))}`, '#7d4f28', 3.4) + (k > 0.98 ? DO_CANH.tien.hop(-7, -33, 7, -25, 2, '#c93a2e', 'stroke="#fffdf6" stroke-width="1.600"') : '')
  const quaTao = () => cham(0, 0, 34, '#d23c2c', `stroke="#fffdf6" stroke-width="7"`) + net('M0-30q2-16 14-20', '#6b4a26', 8) + E(16, -40, 16, 9, '#5b8a4c', 'transform="rotate(-24 16 -40)"') + cham(-10, -10, 8, '#f08a76')
  /* Táo rơi: [giây chạm, ai, lệch x, hướng nảy]. */
  const TAO46 = [[2.3, 'muc', 0, 1], [3.0, 'muc', -36, -1], [3.45, 'muc', 30, 1], [4.55, 'ban', 0, -1], [5.95, 'muc', -20, -1], [6.2, 'ban', 24, 1], [6.5, 'muc', 34, 1], [6.75, 'ban', -30, -1], [7.0, 'muc', -34, -1], [7.25, 'ban', 8, 1], [7.55, 'muc', 10, 1], [7.7, 'ban', -14, -1]]
  CANH.防 = {
    lon: 3.6, dat: 920, D: 8.2,
    vai: {
      muc: { ai: 'muctinh', x: 286, them: ['aomau lam', 'mieng 0 cuoi 2.3 cuoito 2.9 cuoi 4.55 o 5.0 cuoi 6.0 hato 8.2'] },
      ban: { ai: 'muctinh', x: 1210, lon: 1, rieng: 1, them: ['aomau cam', 'mieng 0 cuoi 4.55 khoc 5.45 cuoi 6.0 hato 8.2'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, b = the.ban, mb = vai.ban.m
      // Đội mũ, cài quai.
      const doi = khoang(ta, 0.6, 1.55, 0.2)
      for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 47, tron(-108, -96, len(ta, 1.0, 0.4))], doi, { k: 0.9, dai: 80 })
      const cai = khoang(ta, 1.6, 2.15, 0.18)
      for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 13, -23], cai, { k: 0.8, tr: 1, dai: 25 })
      if (ta > 0.55 && ta < 1.5) { p.gy = -0.9; p.mat = 'tron' }
      if (ta > 2.0 && ta < 2.3) p.mat = 'vui'
      for (const [t, ai] of TAO46) { const u = rung(ta, t, 20, 9); if (ai === 'muc') p.q += 0.06 * u; else b.q += 0.14 * u }
      if (ta > 2.5 && ta < 4.0) { p.mat = 'vui'; p.rot += 3 * S(ta * 5) }
      if (ta > 4.05 && ta < 5.9) { p.gx = 0.9; p.mat = ta > 4.55 && ta < 5.0 ? 'tron' : null }
      if (ta > 6.0) { p.mat = 'vui'; b.mat = 'vui'; const vui = khoang(ta, 6.0, 8.6, 0.2); p.dy -= 14 * Math.abs(S(ta * 7)) * vui; b.dy -= 14 * Math.abs(S(ta * 7 + 1.2)) * vui }
      // Chìa mũ thứ hai.
      const chia = khoang(ta, 4.95, 5.55, 0.2)
      if (chia > 0.01) toi(m, p, 'P', tron(470, 524, len(ta, 5.05, 0.3)), 766, chia, { k: 0.6 })
      // Bạn.
      b.hien = ta > 3.7 ? 1 : 0
      buoc(vai, the, 'ban', ta, [[3.75, 1200, 920], [4.4, 760, 920]], { nhin: 0 })
      b.gx = -0.6
      if (ta > 4.55 && ta < 5.05) { b.mat = 'xoay'; b.rot += 7 * S((ta - 4.55) * 14) * khoang(ta, 4.55, 5.05, 0.1) }
      else if (ta > 5.05 && ta < 5.75) { b.mat = 'tron'; b.gx = -0.9 }
      const nhan = khoang(ta, 5.3, 5.95, 0.15)
      if (nhan > 0.01) for (const [t, s] of [['T', -1], ['P', 1]]) buong(b, t, [s * 48, -100], nhan, { k: 0.9, dai: 80 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mb = x.vai.ban.m
      /* Mũ bám theo đầu mực: toạ độ riêng của con đội. */
      const tren = (mm, p, s) => { const M0 = mm.maTran(p); return `<g transform="matrix(${M0.map((v) => v.toFixed(3)).join(' ')})">${s}</g>` }
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, b = the.ban
        let s = nen('#cfe6ee') + gach(920, '#a5bd8f', '#7fa253')
        const rungCay = TAO46.reduce((a, [t]) => a + rung(ta, t - 0.5, 24, 7), 0)
        s += mien('M486 920Q506 640 480 300H556Q534 640 560 920Z', '#8d5a2e', VN)
        s += G(512, 140, 1.2 * rungCay, 1, cham(-330, 40, 132, '#5b8a4c') + cham(330, 40, 132, '#5b8a4c') + cham(-180, -20, 170, '#6c9f56') + cham(180, -20, 170, '#6c9f56') + cham(0, -40, 200, '#6c9f56') + cham(-60, 70, 130, '#5b8a4c') + cham(90, 66, 126, '#5b8a4c') + [[-350, 70], [-250, -40], [-120, 90], [-40, -90], [110, -20], [240, 90], [330, -10], [30, 100]].map(([X, Y]) => cham(X, Y, 26, '#d23c2c', 'stroke="#fffdf6" stroke-width="5"')).join(''))
        sau(mo(h, s))
        let o = ''
        const doi = muot((ta - 0.85) / 0.6), cai = muot((ta - 1.7) / 0.28)
        // Mũ của mực: từ trên giơ xuống đầu.
        if (ta > 0.55) {
          const ha = -42 * (1 - doi), k = nay((ta - 0.55) / 0.3)
          o += tren(m, p, `<g transform="translate(0 ${f(ha)})">${G(0, -100, 0, k, `<g transform="translate(0 100)">${muBH()}</g>`)}${ta > 1.4 ? quaiMu(cai) : ''}</g>`)
          if (ta < 1.55) for (const t of ['T', 'P']) { const [cx, cy] = m.raSan(p, p.tay[t].c); o += cuon(cx, cy, 16, 17, t === 'T' ? -1 : 1) }
        }
        o += toe(m.raSan(p, [0, -29])[0], m.raSan(p, [0, -29])[1], (ta - 1.98) / 0.3, { n: 8, r: 30, d: 44, w: 12, mau: '#f2b632' })
        // Bạn: u đầu, rồi đội mũ.
        const nem = muot((ta - 5.3) / 0.45), mu2 = ta > 5.05
        if (ta > 4.58 && ta < 5.75) o += tren(mb, b, mien(`M-13-117C-12-${f(117 + 26 * nay((ta - 4.58) / 0.3))} 12-${f(117 + 26 * nay((ta - 4.58) / 0.3))} 13-117Z`, '#e8705f', 'stroke="#fffdf6" stroke-width="2.600"') + net('M-24-132l-9-8M24-132l9-8M0-150v-9', '#c93a2e', 3.6))
        if (mu2) {
          const tay = m.raSan(p, p.tay.P.c), dau = mb.raSan(b, [0, -104]), k = mb.s
          const X = tron(tay[0] - 4, dau[0], nem), Y = tron(tay[1] - 30, dau[1], nem) - 150 * S(nem * PI)
          if (nem < 1) o += `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(k * nay((ta - 5.05) / 0.25) * tron(0.9, 1, nem))}) translate(0 104)">${muBH()}</g>` + (ta < 5.35 ? cuon(tay[0], tay[1] - 2, 17, 17, 1) : '')
          else o += tren(mb, b, muBH() + quaiMu(muot((ta - 5.8) / 0.15)))
        }
        // Táo rơi, trúng mũ (hoặc đầu), nảy ra.
        for (const [t, ai, lech, sg] of TAO46) {
          const u = (ta - t + 0.45) / 0.45, v = (ta - t) / 0.55
          if (u <= 0 || v >= 1) continue
          const mm = ai === 'muc' ? m : mb, pp = the[ai], [cx, cy] = mm.raSan(pp, [lech / 3.3, ai === 'ban' && t < 5 ? -124 : -137])
          if (v < 0) o += G(cx, tron(250, cy - 30, u * u), 40 * u, 1, quaTao())
          else o += G(cx + sg * 210 * v, cy - 30 - 190 * v + 430 * v * v, sg * 300 * v, 1 - 0.25 * v, quaTao())
          o += toe(cx, cy, (ta - t) / 0.3, { n: 8, r: 36, d: 50, w: 13, mau: '#fffdf6', g0: 180, g1: 360 })
        }
        o += dauTich(130, 430, muot((ta - 2.45) / 0.35) * (1 - muot((ta - 4.1) / 0.3)), 1.05)
        ve(mo(h, o))
      }
    },
  }
}
