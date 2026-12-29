/* CHỮ TRỪU TƯỢNG · 44. Làm, xử lý, vận hành   (giao-viec-20.md)
   Mẻ 2: 调 操 控 管 治 执 持 运 传. Hàm nhỏ ở đầu chép từ tt-44.js. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, datChan } = DO_CANH.tien, { toe, vetGio, so, buoc } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s, ky = k) => (Math.abs(k) <= 0.01 || Math.abs(ky) <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const toi = (m, p, t, X, Y, u = 1, o = {}) => buong(p, t, m.vaoRieng(p, [X, Y]), u, { k: 0.6, ...o })
  /** Nội suy theo mốc [[giây, x, y, …], …], mỗi đoạn êm hai đầu. */
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], u = muot((t - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => tron(v, B[j + 1], u)) }
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const gach = (y, mau, vien) => hop(-20, y, 1044, 1044, 0, mau) + net(`M-20 ${y}H1044`, vien, 8)
  const khoi = (x, y, u, r = 60, mau = '#fffdf6') => { if (u <= 0 || u >= 1) return ''; let s = ''; for (let i = 0; i < 6; i++) { const a = (i / 6) * PI * 2; s += cham(f(x + C(a) * r * u), f(y + S(a) * r * 0.6 * u), f(r * 0.45 * (1 - u) + 6), mau, `opacity="${r2(1 - u * u)}" stroke="#c4bba6" stroke-width="3"`) } return s }
  /** Chót tua vắt ngang cán đang cầm: một khúc xúc tu trơn, tâm (X, Y), nửa dài r, bề dày w. huong: -1 tua đi từ bên phải sang, 1 từ bên trái. */
  const cuon = (X, Y, r, w, huong = X < 420 ? -1 : 1) => { const s = huong, d = `M${f(X - s * r * 1.15)} ${f(Y + r * 0.75)}Q${f(X - s * r * 0.1)} ${f(Y - r * 0.35)} ${f(X + s * r * 1.1)} ${f(Y - r * 0.15)}`; return net(d, GIAY, w + 9) + net(d, 'var(--muc)', w) }
  /* Vẽ lại tua của một con đè lên đồ đang cầm, có viền giấy. */
  const de = (x, ten, tays = 'TP', cha = x.truoc) => {
    const m = x.vai[ten].m, g = el(cha, 'g', { 'stroke-linejoin': 'round' }); for (const t of tays) { const h = '#' + m.tay[t].da.id; el(g, 'use', { href: h, stroke: 'var(--giay)', 'stroke-width': f(9 / m.s) }); el(g, 'use', { href: h }) }
    return (ta, the, D, k) => { g.style.display = k ? '' : 'none'; if (k) DO_CANH.theo(g, m, the[ten], ta, D) }
  }
  const boCam = (ten, goc0, them) => ({ ...NHAN_VAT[goc0], ten, ...them, mon: (...a) => NHAN_VAT[goc0].mon(...a).filter((q) => q.lop !== 'cam') })

  /* ================= 调: chỉ huy đẩy quân cờ trên bản đồ, lính thật chạy theo ================= */
  Object.assign(NHAN_VAT, { chihuy44: boCam('Mực chỉ huy', 'linh', { tuThe: {} }), linh44: boCam('Mực lính xách túi', 'linh', { tuThe: {} }) })
  const KHU = ['#d0703a', '#e0ae3c', '#5a8fb8'], CO_X = [178, 390, 602], KHU_X = [180, 512, 844]
  /* Quân cờ: mực gỗ màu kem đội mũ lính, gốc ở đáy đế. */
  const QUAN = E(0, -8, 56, 17, '#c99257', `stroke="#7d4f28" stroke-width="6"`) + mien('M-32-12C-40-44-22-58-36-66C-28-96-12-108 0-110C12-108 28-96 36-66C22-58 40-44 32-12Z', '#fffdf6', `stroke="#7d4f28" stroke-width="6" stroke-linejoin="round"`) + cham(-13, -48, 7, M.muc) + cham(13, -48, 7, M.muc) + mien('M-34-80C-30-116 30-116 34-80Q0-90-34-80Z', '#5b8a4c', `stroke="#3f6135" stroke-width="5" stroke-linejoin="round"`) + cham(0, -96, 8, M.son)
  const TUI = net('M-22-4Q-22-36 0-36T22-4', '#5b3a2c', 11) + hop(-44, -8, 44, 56, 18, '#9a6b45', vienGiay(7)) + hop(-44, 8, 44, 22, 4, '#7d4f28') + hop(-9, 8, 9, 30, 4, '#dda033')
  CANH.调 = {
    lon: 3.1, dat: 436, D: 8.4,
    vai: {
      chihuy: { ai: 'chihuy44', x: 390, them: ['aochoang', 'mieng -50:1 1 0 cuoi 1.0 ngang 2.6 cuoi 4.4 rang 5.6 cuoi 6.6 o 7.4 meo 8.4'] },
      linh: { ai: 'linh44', x: 180, y: 966, lon: 0.87, them: ['mieng -50:1 1 0 ngang 2.5 ha 3.0 ngang 4.4 ha 6.0 o 6.4 0', 'mohoi 4.6 6.4'] },
    },
    net: { chihuy: [0, 1, 2, 3, 4], linh: [5, 6, 7, 8, 9] },
    dien: [],
    /** Quân cờ: [x, y, ô đang đứng]. */
    co(ta) {
      const [x] = moc(ta, [[0.98, CO_X[0]], [1.28, CO_X[1]], [2.95, CO_X[1]], [3.25, CO_X[2]], [4.55, CO_X[2]], [4.95, CO_X[0]]])
      const nhac = muot((ta - 6.05) / 0.35)
      return [x, 502 - 52 * nhac + 4 * S(ta * 5) * muot((ta - 6.4) / 0.3)]
    },
    sua(the, ta, vai) {
      const p = the.chihuy, m = vai.chihuy.m, q = the.linh, [cx, cy] = this.co(ta)
      p.dat = 0; p.nhinRot *= 0.3
      // Đẩy sang phải bằng tua trái (đứng sau quân cờ), đẩy về bằng tua phải.
      const d1 = khoang(ta, 0.6, 1.45, 0.3), d2 = khoang(ta, 2.6, 3.45, 0.3), d3 = khoang(ta, 4.2, 5.1, 0.3), cam = muot((ta - 5.75) / 0.3)
      if (d1 > 0) toi(m, p, 'T', cx - 62, cy - 66, d1, { k: 0.9 })
      if (d2 > 0) toi(m, p, 'T', cx - 62, cy - 66, d2, { k: 0.9 })
      if (d3 > 0) toi(m, p, 'P', cx + 62, cy - 66, d3, { k: 0.9 })
      if (cam > 0) { toi(m, p, 'T', cx - 52, cy - 56, cam, { k: 0.9 }) }
      p.rot += -3 * d1 + 3 * d2 - 5 * d3
      p.gx = (cx - 390) / 230; p.gy = 0.9
      // Nhìn xuống lính chạy.
      if (ta > 6.55) { p.gx = -0.7; p.gy = 1; if (ta > 6.8) p.mat = 'tron' }
      // Lính chạy giữa ba khu.
      const K = [[1.3, 180], [2.35, 512], [3.3, 512], [4.3, 844], [4.95, 844], [6.0, 180]]
      const r = buoc(vai, the, 'linh', ta, K, { dai: 34, nhanh: 1, nhin: 1 })
      q.gy = -0.9 * (1 - r.dang)
      if (r.dang < 0.5 && ta < 4.9) q.gx = 0
      // Về tới nơi thì thở dốc.
      const tho = khoang(ta, 5.98, 6.4, 0.15); q.q += 0.08 * tho * S(ta * 22) + 0.08 * tho; if (tho > 0.4) { q.mat = 'chat'; q.gy = 0.4 }
      const xiu = nay((ta - 6.95) / 0.45)
      if (ta > 6.4 && ta <= 6.95) { q.mat = 'tron'; q.gy = -1; q.gx = 0.4 }
      if (xiu > 0) { const s = vai.linh.m.s; q.xoay = -88 * xiu; q.dy += (-48 - vai.linh.m.tam) * -xiu * 0.45; q.dx += 40 * xiu * 3.3 / s * 0.5; q.mat = 'xx'; q.dat = 1 - xiu }
      const giu = 1 - muot((ta - 6.9) / 0.2)
      buong(q, 'P', [50, -30], giu, { k: 0.7 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ban = lop(x), tua = de(x, 'chihuy'), ve = lop(x), m = x.vai.linh.m
      return (ta, the, { hien }) => {
        const h = kep(hien), q = the.linh, [cx, cy] = this.co(ta)
        let s = nen('#e8dcc0') + gach(580, '#cbb98c', '#a8956a') + hop(-20, 548, 1044, 578, 0, '#8d6a44') + net('M-20 550H1044', '#fffdf6', 7)
        const o = ta < 1.15 ? 0 : ta < 3.1 ? 1 : ta < 4.75 ? 2 : 0
        KHU.forEach((mau, i) => {
          const X = KHU_X[i]
          s += E(X, 958, 150, 46, mau, `stroke="#fffdf6" stroke-width="${o === i ? 12 : 6}"`)
          s += net(`M${X - 108} 934V636`, '#6b4a26', 13) + mien(`M${X - 102} 640Q${X - 70} ${f(628 + 8 * S(ta * 4 + i))} ${X - 36} 650Q${X - 70} ${f(672 + 8 * S(ta * 4 + i + 1))} ${X - 102} 686Z`, mau, vienGiay(6))
        })
        sau(mo(h, s))
        // Bàn bản đồ, che nửa dưới của chỉ huy.
        let b = hop(70, 540, 110, 566, 4, '#7d4f28') + hop(670, 540, 710, 566, 4, '#7d4f28')
        b += mien(goc([[76, 420, 12], [704, 420, 12], [748, 526, 6], [32, 526, 6]]), '#f3e2c0', `stroke="#8d5a2e" stroke-width="12" stroke-linejoin="round"`) + hop(26, 528, 754, 548, 8, '#8d5a2e')
        const P = (i, y) => { const k = (y - 420) / 106; return tron(tron(90, 52, k), tron(690, 728, k), i / 3) }
        KHU.forEach((mau, i) => { b += mien(`M${f(P(i, 432) + 4)} 432H${f(P(i + 1, 432) - 4)}L${f(P(i + 1, 518) - 4)} 518H${f(P(i, 518) + 4)}Z`, mau) })
        ban(mo(h, b))
        tua(ta, the, this.D, h > 0.9 && ta > 0.6 && ta < 8.2)
        let v = ''
        // Mũi tên cong đỏ trên mặt bản đồ.
        for (const [t0, t1, a, c] of [[1.0, 2.6, CO_X[0], CO_X[1]], [2.97, 4.3, CO_X[1], CO_X[2]], [4.57, 5.9, CO_X[2], CO_X[0]]]) {
          const k = kep((ta - t0) / 0.3), a1 = khoang(ta, t0, t1, 0.15)
          if (a1 > 0.02) { const g = Math.sign(c - a), d = `M${a + g * 56} 514Q${(a + c) / 2} 552 ${c - g * 56} 514`; v += mo(a1, DO_CANH.dt.muiTenTheo(d, k, { s: 0.62 })) }
        }
        v += G(cx, cy, 0, 1.32 + 0.05 * S(ta * 9) * khoang(ta, 0.98, 1.28, 0.1), QUAN)
        for (const [t, i] of [[1.28, 1], [3.25, 2], [4.95, 0]]) v += toe(CO_X[i], 500, (ta - t) / 0.3, { n: 7, r: 70, d: 40, w: 11, mau: '#fffdf6', g0: 180, g1: 360 })
        // Túi của lính.
        const [tx, ty] = m.raSan(q, q.tay.P.c), roi = muot((ta - 6.95) / 0.4)
        const X = tron(tx, 330, roi), Y = tron(ty, 936, roi)
        v += G(X, Y + 6, 60 * roi, 1, TUI) + (roi < 0.1 ? cuon(X - 4, Y - 20, 22, 17, 1) : '')
        // Xỉu: sao quay.
        const sao = muot((ta - 7.35) / 0.25)
        if (sao > 0) { const [hx, hy] = m.raSan(q, [0, -120]); for (let i = 0; i < 3; i++) { const a = ta * 5 + (i * PI * 2) / 3; v += DO_CANH.dt.so(hx + C(a) * 66, hy - 20 + S(a) * 22, '✦', 54 * sao, '#f2b632') } }
        ve(mo(h, v))
      }
    },
  }

  /* ================= 操: máy xúc: tua gạt cần, gầu làm theo ngay ================= */
  const L1 = 300, L2 = 260, TRU = [500, 660], VANG = '#f2b632', VANG_DAM = '#c98f16'
  /** Khuỷu cần trục khi cổ gầu ở W (khuỷu vồng lên trên). */
  const khuyu = ([X, Y]) => { const dx = X - TRU[0], dy = Y - TRU[1], d = Math.min(L1 + L2 - 1, Math.hypot(dx, dy)), a = Math.acos(kep((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), g = Math.atan2(dy, dx) - a; return [TRU[0] + C(g) * L1, TRU[1] + S(g) * L1] }
  /* [giây, cổ gầu x, y, góc gầu] */
  const GAU = [[0.75, 720, 720, 0], [1.3, 716, 440, -8], [1.72, 716, 440, -8], [2.1, 724, 760, -10], [2.35, 690, 766, 72], [2.72, 700, 560, 64], [2.8, 700, 560, 64], [3.3, 856, 466, 58], [3.45, 856, 466, 58], [3.7, 856, 470, -62], [4.35, 856, 470, -62],
    [4.75, 724, 760, -10], [4.98, 690, 766, 72], [5.3, 856, 466, 58], [5.45, 856, 466, 58], [5.65, 856, 470, -62], [5.95, 856, 470, -62], [6.35, 746, 420, -20], [8.2, 746, 420, -20]]
  const gau = (ta) => { const [X, Y, g] = moc(ta, GAU), v = khoang(ta, 6.35, 7.9, 0.3), l = S((ta - 6.35) * 10); return [X + 40 * l * v, Y - 14 * Math.abs(l) * v, g + 34 * l * v] }
  /* Cần gạt: [giây gạt, giây buông, độ nghiêng]. */
  const GAT_T = [[0.6, 1.2, -1], [2.6, 3.3, 1], [4.5, 4.9, -1], [5.1, 5.45, 1], [6.3, 7.9, 1]], GAT_P = [[1.6, 2.4, 1], [2.6, 3.3, -1], [3.35, 3.8, 1], [4.75, 5.05, -1], [5.45, 5.75, 1]]
  const gatCan = (ta, L) => { let v = 0; for (const [a, b, s] of L) v += s * khoang(ta, a, b, 0.14); return v }
  const veGau = (day, mat) => mien('M-26-18L58-6Q122 46 92 118Q40 150-34 132L-92 140L-58 108Q-74 46-26-18Z', VANG, `stroke="${GIAY}" stroke-width="11" stroke-linejoin="round" paint-order="stroke"`) +
    net('M-58 108Q-74 46-26-18', VANG_DAM, 14) + net('M-90 139l-24 22M-58 137l-16 30M-26 134l-8 30', '#5f6b73', 14) +
    (day > 0.02 ? G(0, 12, 0, 1, mien('M-56 30Q-44-36 4-20Q34-52 58-8Q96 4 70 30Z', '#7a5233', vienGiay(5)), day) : '') +
    cham(-2, 62, 26, '#fffdf6', `stroke="${VANG_DAM}" stroke-width="5"`) + cham(52, 66, 26, '#fffdf6', `stroke="${VANG_DAM}" stroke-width="5"`) +
    (mat ? net('M-16 66q14-18 28 0M38 70q14-18 28 0', M.muc, 9) : cham(-6, 64, 12, M.muc) + cham(48, 68, 12, M.muc))
  CANH.操 = {
    lon: 3.2, dat: 718, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 270, them: ['mieng 0 cuoi 0.6 ngang 2.6 rang 3.3 cuoi 4.5 rang 5.9 cuoito 8.2'] } },
    dien: [],
    num(ta, s) { const v = gatCan(ta, s < 0 ? GAT_T : GAT_P), x0 = 270 + s * 164; return [x0 + 40 * v, 606 + 16 * Math.abs(v)] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.dat = 0; p.nhinRot = 0
      const vt = gatCan(ta, GAT_T), vp = gatCan(ta, GAT_P)
      p.rot += 3 * (vt + vp); p.q += 0.02 * (Math.abs(vt) + Math.abs(vp))
      for (const [t, s] of [['T', -1], ['P', 1]]) { const [X, Y] = this.num(ta, s); toi(m, p, t, X, Y, muot((ta - 0.2) / 0.3), { k: 0.9 }) }
      const [gx, gy] = gau(ta)
      p.gx = tron(0, 1, khoang(ta, 0.6, 6.2, 0.3)); p.gy = kep((gy - 560) / 260, -1, 0.8) * khoang(ta, 0.6, 8, 0.3)
      if (ta > 6.2) { p.gx = 0.9; p.gy = -0.7; if (ta > 6.6) p.mat = 'vui' }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tren = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#d5e8ee') + gach(906, '#c9975a', '#9a6b45')
        // Buồng lái: khung vàng, kính.
        s += hop(36, 236, 504, 726, 46, VANG, VN) + hop(68, 290, 472, 710, 24, '#cfe9f4') + net('M96 392L180 308M96 448L140 404', '#fffdf6', 16) + hop(100, 206, 176, 240, 10, '#d0703a', vienGiay(6))
        // Thùng nhận đất.
        const day = muot((ta - 3.65) / 0.6) * 0.55 + muot((ta - 5.65) / 0.4) * 0.45
        if (day > 0.02) s += mien(`M806 700Q898 ${f(700 - 150 * day)} 996 700Z`, '#7a5233', vienGiay(7))
        sau(mo(h, s))
        let o = ''
        // Gầm xích, sàn máy, che chân mực.
        o += hop(26, 696, 532, 796, 26, VANG, VN) + net('M62 728H250M62 756H250', VANG_DAM, 12) + hop(380, 724, 500, 768, 12, VANG_DAM)
        o += hop(24, 800, 540, 916, 58, '#4a5258', VN) + [92, 202, 362, 472].map((X) => cham(X, 858, 40, '#8f9592') + net(`M${f(X + 26 * C(ta * 1.5))} ${f(858 + 26 * S(ta * 1.5))}L${f(X - 26 * C(ta * 1.5))} ${f(858 - 26 * S(ta * 1.5))}`, '#4a5258', 9)).join('')
        // Đống đất và thùng.
        const xuc = muot((ta - 2.3) / 0.2) * 0.3 + muot((ta - 4.95) / 0.2) * 0.3
        o += G(712, 910, 0, 1, mien('M-132 0Q-60-96-6-100Q70-90 128 0Z', '#7a5233', vienGiay(8)) + cham(-40, -34, 13, '#9a6b45') + cham(34, -52, 10, '#9a6b45'), 1 - 0.4 * xuc)
        o += hop(806, 694, 996, 872, 12, '#5a8fb8', VN) + net('M806 722H996', '#3f6f96', 16) + net('M856 748V850M902 748V850M948 748V850', '#3f6f96', 12) + cham(850, 896, 30, '#4a5258', VN) + cham(954, 896, 30, '#4a5258', VN)
        // Hai cần gạt trước mặt mực.
        for (const k of [-1, 1]) { const [X, Y] = this.num(ta, k), x0 = 270 + k * 164; o += net(`M${x0} 716L${f(X)} ${f(Y)}`, GIAY, 30) + net(`M${x0} 716L${f(X)} ${f(Y)}`, '#4a5258', 18) + cham(f(X), f(Y), 30, M.son, VN) + cham(f(X - 9), f(Y - 10), 8, '#f08a76') + hop(x0 - 30, 704, x0 + 30, 728, 8, '#2f3438') }
        // Cần trục và gầu.
        const [wx, wy, gg] = gau(ta), W = [wx, wy], K = khuyu(W)
        const can = (A, B, w) => net(`M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}`, GIAY, w + 14) + net(`M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}`, VANG_DAM, w) + net(`M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}`, VANG, w - 14)
        const khop = (P, r) => cham(f(P[0]), f(P[1]), r, '#4a5258', `stroke="${GIAY}" stroke-width="6"`) + cham(f(P[0]), f(P[1]), r * 0.4, '#8f9592')
        o += can(TRU, K, 62) + can(K, W, 46) + khop(TRU, 34) + khop(K, 28)
        const coDat = (ta > 2.25 && ta < 3.6) || (ta > 4.92 && ta < 5.6)
        o += G(wx, wy, gg, 1.02, veGau(coDat ? 1 : 0, ta > 6.35)) + khop(W, 22)
        // Vạch đỏ nối cần đang gạt với khớp đang động.
        for (const [L, k, P, d] of [[GAT_T, -1, TRU, 1], [GAT_P, 1, W, 0]]) {
          const v = Math.min(1, Math.abs(gatCan(ta, L))) * (ta < 6 ? 1 : 0)
          if (v > 0.05) { const [X, Y] = this.num(ta, k), dd = d ? `M${f(X)} ${f(Y + 34)}Q${f((X + P[0]) / 2)} 790 ${f(P[0])} ${f(P[1] + 40)}` : `M${f(X + 30)} ${f(Y - 10)}L${f(P[0] - 26)} ${f(P[1] + 4)}`; o += mo(v, `<path d="${dd}" fill="none" stroke="${M.son}" stroke-width="12" stroke-linecap="round" stroke-dasharray="4 26"/>` + toe(P[0], P[1], (ta * 2.2) % 1, { n: 8, r: 38, d: 34, w: 11, mau: M.son })) }
        }
        // Đất đổ xuống thùng.
        for (const [a, b] of [[3.6, 4.3], [5.6, 6.1]]) if (ta > a && ta < b + 0.3) for (let i = 0; i < 16; i++) { const t0 = a + (i / 16) * (b - a - 0.2), u = (ta - t0) / 0.34; if (u > 0 && u < 1) o += cham(f(832 + ((i * 37) % 100) - 20 * u), f(560 + 150 * u * u), 11 + (i % 3) * 5, '#7a5233') }
        for (const t of [2.2, 4.85]) o += khoi(690, 884, (ta - t) / 0.5, 110, '#d9c6a0')
        ve(mo(h, o))
        let q = ''
        if (ta > 0.4) for (const k of [-1, 1]) { const [X, Y] = this.num(ta, k); q += cuon(X - k * 4, Y + 8, 27, 21, k) }
        tren(mo(h, q))
      }
    },
  }

  /* ================= 控: tay cầm điều khiển, máy bay làm theo từng nhịp ================= */
  const MB = (ta, mat, quay) => mien('M-104-10Q-110-62-86-74L-58-24Z', M.son, VN) + mien(outline([[-108, -6], [-60, -34], [30, -54], [96, -34], [118, 4], [92, 32], [10, 44], [-66, 24]]), '#fffdf6', `stroke="${M.cham}" stroke-width="7" stroke-linejoin="round"`) +
    mien('M-96 6Q-10 30 108 10Q96 30 90 32L10 44L-66 24Z', '#9cc6e6') + mien('M-34 12L18 8L-30 92Q-52 100-60 86Z', M.son, `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`) +
    (mat === 'tron' ? cham(32, -16, 28, '#fffdf6', `stroke="${M.cham}" stroke-width="6"`) + cham(76, -12, 24, '#fffdf6', `stroke="${M.cham}" stroke-width="6"`) + cham(32, -16, 9, M.muc) + cham(76, -12, 8, M.muc) : mat === 'vui' ? net('M14-12q18-24 36 0M62-8q14-20 28 0', M.muc, 10) : cham(32, -16, 22, '#fffdf6', `stroke="${M.cham}" stroke-width="6"`) + cham(74, -12, 19, '#fffdf6', `stroke="${M.cham}" stroke-width="6"`) + cham(38, -16, 12, M.muc) + cham(79, -12, 10, M.muc)) +
    hop(114, -8, 132, 12, 6, '#5f6b73') + E(134, 2, 9, 56 * Math.abs(C(quay)) + 6, '#8f9592', `stroke="${GIAY}" stroke-width="4"`)
  /* [giây, x, y, hướng (1 sang phải), nghiêng] */
  const BAY = [[0.75, 736, 886, 1, 0], [1.1, 790, 790, 1, -24], [1.55, 704, 290, 1, -22], [1.72, 700, 280, -1, -4], [2.5, 250, 240, -1, 0], [2.72, 270, 240, 1, 2], [3.35, 690, 380, 1, 4]]
  CANH.控 = {
    lon: 4.2, dat: 962, D: 8,
    vai: { muc: { ai: 'muctinh', x: 230, them: ['mieng 0 cuoi 0.6 cuoito 1.5 cuoi 2.6 ngang 3.4 cuoito 4.6 o 5.4 cuoi 6.55 o 6.9 cuoito 8'] } },
    dien: [],
    /** Máy bay: [x, y, hướng, nghiêng]. */
    mb(ta) {
      if (ta < 3.35) return moc(ta, BAY)
      // Lộn một vòng.
      if (ta < 4.3) { const u = muot((ta - 3.35) / 0.95), a = PI / 2 - u * PI * 2; return [690 - C(a) * 146, 220 + S(a) * 160, 1, -360 * u] }
      const [x, y] = moc(ta, [[4.3, 690, 380], [4.6, 750, 260], [5.45, 750, 260], [5.95, 460, 300], [6.45, 236, 434]])
      return [x, y + (ta > 6.45 ? -18 * xung(ta, 6.45, 6.7) : 0), ta > 5.45 && ta < 6.4 ? -1 : 1, ta > 5.45 && ta < 6.4 ? -6 * khoang(ta, 5.55, 6.3, 0.15) : 0]
    },
    can(ta, s) {
      // Đầu cần: nghiêng theo lệnh.
      const x0 = 450 + s * 92
      let dx = 0, dy = 0
      if (s < 0) { dx = -36 * khoang(ta, 1.55, 2.45, 0.1) + 36 * khoang(ta, 2.55, 3.25, 0.1) }
      else dy = -30 * khoang(ta, 0.55, 1.45, 0.12)
      if (s > 0 && ta > 3.35 && ta < 4.3) { const a = ((ta - 3.35) / 0.95) * PI * 4; dx += 30 * C(a); dy += 18 * S(a) }
      return [x0 + dx, 838 + dy]
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, [X, Y] = this.mb(ta), bam = khoang(ta, 4.45, 5.0, 0.12)
      const [ax, ay] = this.can(ta, -1), [bx, by] = this.can(ta, 1)
      toi(m, p, 'T', ax, ay, 1, { k: 1.3 })
      toi(m, p, 'P', tron(bx, 456, bam), tron(by, 884, bam), 1, { k: 0.7 })
      p.gx = kep((X - 230) / 260, -1, 1); p.gy = kep((Y - 760) / 300, -1, 0.6)
      if (ta < 0.55) { p.gx = 0.9; p.gy = 0.6 }
      p.rot += 3 * p.gx * khoang(ta, 0.6, 4.4, 0.3) + 4 * bam
      if (ta > 4.65 && ta < 5.4) p.mat = 'tron'
      if (ta > 6.4) { p.gx = 0; p.gy = -1; p.q += 0.12 * xung(ta, 6.42, 6.75) + 0.02; if (ta > 6.85) p.mat = 'vui' }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tua = de(x, 'muc'), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), [X, Y, huong, g] = this.mb(ta)
        let s = nen('#bfe2ee') + gach(964, '#a5bd8f', '#5d7a4c') + hop(560, 966, 1044, 1000, 0, '#8f9592') + net('M600 984h60M716 984h60M832 984h60M948 984h60', '#fffdf6', 8)
        for (const [cx, cy, k, v] of [[150, 130, 1, 8], [860, 100, 0.8, 12], [560, 540, 0.7, 6]]) s += G(cx + v * ta, cy, 0, k, E(0, 0, 90, 34, '#fffdf6') + E(-30, -22, 46, 32, '#fffdf6') + E(30, -28, 54, 38, '#fffdf6'))
        // Đường bay nét đứt đỏ của vòng lộn.
        const lon = muot((ta - 3.35) / 0.95), a1 = 1 - muot((ta - 4.9) / 0.4)
        if (lon > 0 && a1 > 0) { let d = ''; for (let i = 0; i <= 48 * lon; i++) { const a = PI / 2 - (i / 48) * PI * 2; d += `${i ? 'L' : 'M'}${f(690 - C(a) * 146)} ${f(220 + S(a) * 160)}` } s += mo(a1, `<path d="${d}" fill="none" stroke="${M.son}" stroke-width="13" stroke-linecap="round" stroke-dasharray="26 28"/>`) }
        sau(mo(h, s))
        // Máy bay.
        const dung1 = ta > 4.62 && ta < 5.45
        const rungY = dung1 ? 0 : 5 * S(ta * 8) * (ta > 1.1 && ta < 6.4 ? 1 : 0)
        const lat = huong
        let o = `<g transform="translate(${f(X)} ${f(Y + rungY)}) scale(${r2(1.34 * (Math.abs(lat) < 0.08 ? 0.08 : lat))} 1.34) rotate(${f(g)})">${MB(ta, dung1 ? 'tron' : ta > 6.55 ? 'vui' : '', dung1 ? 0.3 : ta * 34)}</g>`
        if (ta > 1.15 && ta < 3.3) o += vetGio(huong > 0 ? X - 350 : X + 170, Y - 40, 180, 90, ta, khoang(ta, 1.2, 3.25, 0.15), { huong: huong > 0 ? 1 : -1, n: 4, day: 10 })
        // Đứng khựng: vạch đỏ quanh máy bay.
        if (dung1) o += mo(khoang(ta, 4.62, 5.45, 0.1), net(`M${X - 204} ${Y - 80}l-32-20M${X - 212} ${Y + 6}h-38M${X - 196} ${Y + 90}l-30 24M${X + 204} ${Y - 80}l32-20M${X + 212} ${Y + 6}h38M${X + 196} ${Y + 90}l30 24`, M.son, 15))
        o += toe(236, 494, (ta - 6.45) / 0.4, { n: 9, r: 120, d: 60, w: 13, mau: '#fffdf6' })
        // Bộ điều khiển.
        o += hop(300, 858, 600, 998, 54, '#4a5258', VN) + hop(318, 872, 582, 902, 12, '#5f6b73') + net('M450 858v-34', '#4a5258', 10) + cham(450, 818, 11, M.son)
        const bam = khoang(ta, 4.55, 4.95, 0.08)
        o += cham(450, 940, 36, '#2f3438') + cham(450, f(934 + 8 * bam), 29, M.son) + cham(440, f(924 + 8 * bam), 8, '#f08a76') + toe(450, 932, (ta - 4.58) / 0.35, { n: 8, r: 46, d: 40, w: 12, mau: M.son })
        for (const k of [-1, 1]) { const [cx, cy] = this.can(ta, k), x0 = 450 + k * 92; o += E(x0, 906, 38, 16, '#2f3438') + net(`M${x0} 906L${f(cx)} ${f(cy)}`, '#8f9592', 18) + cham(f(cx), f(cy), 25, '#dfe3e5', `stroke="#2f3438" stroke-width="7"`) }
        ve(mo(h, o))
        tua(ta, the, this.D, h > 0.9)
        let q = ''
        const [ax, ay] = this.can(ta, -1), [bx, by] = this.can(ta, 1)
        q += cuon(ax, ay + 2, 22, 19, 1) + (bam < 0.5 ? cuon(bx, by + 2, 22, 19, -1) : '')
        tren(mo(h, q))
      }
    },
  }

  /* ================= 管: cô giáo thổi còi, đưa năm đứa vào hàng ================= */
  const AO_CON = [M.son, M.lam, M.luc, M.cam, M.tia]
  Object.assign(NHAN_VAT, { cogiao44: boCam('Mực cô giáo tay trống', 'cogiao', { tuThe: { T: 'xoe', P: 'xoe' } }) })
  AO_CON.forEach((mau, i) => { NHAN_VAT['mucbe44_' + i] = { ...NHAN_VAT.mucbe, ten: 'Mực con áo màu', mon: (...a) => NHAN_VAT.mucbe.mon(...a).map((q) => ({ ...q, ve: q.ve.replaceAll(M.nghe, mau) })) } })
  const HANG_X = [122, 317, 512, 707, 902], HANG_Y = 912
  /* Chỗ chạy loạn: [x, y, biên x, biên y, nhịp, pha]. */
  const LOAN = [[130, 520, 34, 80, 6.2], [326, 814, 80, 56, 5.4], [470, 998, 130, 10, 6.8], [770, 790, 90, 70, 5.9], [894, 545, 36, 84, 5.1]]
  const VAO_T = [2.2, 2.68, 3.16, 3.64, 4.12]
  CANH.管 = {
    lon: 3.5, dat: 632, D: 8.4,
    vai: {
      co: { ai: 'cogiao44', x: 512, them: ['coithoi 1.62 2.25', 'mieng -45:1 1 0 o 1.7 0 2.3 cuoi 5.45 ngang 6.1 cuoito 8.4'] },
      ...Object.fromEntries(HANG_X.map((X, i) => ['c' + i, { ai: 'mucbe44_' + i, x: X, y: HANG_Y, lon: 2.05 / 3.5 }])),
    },
    dien: [],
    /** Chỗ đứng của đứa thứ i: [x, y, đang đi 0…1]. */
    cho(i, ta) {
      const [X, Y, ax, ay, w] = LOAN[i], t = Math.min(ta, 1.82) - 1.82, a = VAO_T[i], u = muot((ta - a) / 0.44)
      const lx = X + ax * S(t * w), ly = Y + ay * S(t * w * 1.7)
      return [tron(lx, HANG_X[i], u), tron(ly, HANG_Y, u) - 40 * S(u * PI), u]
    },
    sua(the, ta, vai) {
      const p = the.co, m = vai.co.m
      p.dat = 1
      // Cô đi theo đứa đang được dắt.
      m.x = moc(ta, [[2.0, 512], [2.4, 418], [2.9, 440], [3.35, 512], [3.8, 586], [4.3, 606], [4.85, 512]])[0]
      const thoi = khoang(ta, 1.62, 2.2, 0.15); p.q -= 0.07 * thoi; p.dy -= 10 * xung(ta, 1.75, 2.1)
      VAO_T.forEach((a, i) => {
        const k = khoang(ta, a - 0.2, a + 0.44, 0.16)
        if (k <= 0) return
        const [X, Y] = this.cho(i, ta), t = i < 2 || (i === 2) ? 'T' : 'P', s = t === 'T' ? -1 : 1
        toi(m, p, t, X - s * 40, Y - 196, k, { k: 0.5 })
      })
      let gx = 0, gy = 0.3
      if (ta < 1.7) { gx = S(ta * 5); gy = 0.7 } else VAO_T.forEach((a, i) => { if (ta > a - 0.2 && ta < a + 0.4) { gx = (HANG_X[i] - m.x) / 300; gy = 1 } })
      if (ta > 5.45 && ta < 6.1) { gx = 0.95; gy = 0.9; p.mat = 'ngu'; p.rot += 6 * khoang(ta, 5.45, 6.05, 0.15) }
      p.gx = gx; p.gy = gy
      if (ta < 1.6) { p.mat = 'tron'; p.rot += 4 * S(ta * 5) }
      // Xong: tua phất nhịp đi đều.
      if (ta > 6.15) { const nhip = S((ta - 6.15) * PI * 2 / 0.6); buong(p, 'P', [44, -84 - 14 * nhip], muot((ta - 6.15) / 0.2), { k: 0.8 }); if (ta > 6.4) p.mat = 'vui' }
      HANG_X.forEach((X, i) => {
        const q = the['c' + i], v = vai['c' + i].m, [x0, y0, u] = this.cho(i, ta)
        v.x = x0; v.y = y0
        const loan = 1 - muot((ta - 1.78) / 0.06), w = LOAN[i][4], p0 = -1.82 * w
        if (loan > 0.5) { q.rot += 16 * C(ta * w + p0); q.dy -= 16 * Math.abs(S(ta * 13 + i)); q.gx = C(ta * w + p0); q.mat = i % 2 ? 'vui' : 'cham' }
        else if (ta < VAO_T[i]) { q.mat = 'tron'; q.gx = (512 - x0) / 300; q.gy = -0.7 }
        else if (ta < 4.8) { q.gx = 0; q.gy = -0.3; q.dy -= 12 * Math.abs(S(u * PI * 3)) * (u < 1 ? 1 : 0) }
        // Đủ năm: đứng nghiêm.
        q.q += 0.06 * xung(ta, VAO_T[i] + 0.42, VAO_T[i] + 0.62) - 0.05 * khoang(ta, 4.85, 5.3, 0.15)
        if (i === 4) { const nhup = khoang(ta, 5.15, 5.85, 0.1); q.dy -= 22 * Math.abs(S(ta * 14)) * nhup; q.rot += 9 * S(ta * 11) * nhup; if (ta > 5.85 && ta < 6.15) { q.mat = 'tron'; q.gx = -1; q.gy = -1 } }
        if (ta > 6.15) { const n = S((ta - 6.15) * PI * 2 / 0.6); q.dy -= 13 * Math.abs(n) ; q.rot += 6 * n; q.chan = (j, [a, b]) => [a, b - (j % 2 === (n > 0 ? 0 : 1) ? 12 * Math.abs(n) : 0)]; q.mat = 'vui' }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tua = de(x, 'co')
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#f1e4c6') + gach(690, '#d9bd8a', '#b8975f')
        HANG_X.forEach((X, i) => {
          const sang = muot((ta - VAO_T[i] - 0.4) / 0.14), hiện = muot((ta - 1.9 - i * 0.05) / 0.2)
          if (hiện > 0) s += mo(hiện, E(X, HANG_Y - 4, 88, 30, sang > 0.5 ? '#fbd966' : '#fffdf6', `fill-opacity="${r2(0.4 + 0.6 * sang)}" stroke="${sang > 0.5 ? '#c98f16' : '#8d7440'}" stroke-width="8" stroke-dasharray="${sang > 0.5 ? '0' : '22 18'}"`))
          if (sang > 0) s += G(X, 978, 0, nay(sang), cham(0, 0, 34, '#fffdf6', `stroke="${AO_CON[i]}" stroke-width="9"`) + so(0, 0, i + 1, 46, M.muc))
        })
        // Đủ năm: một vạch thẳng nối hàng.
        const thang = kep((ta - 4.75) / 0.3), het = 1 - muot((ta - 5.4) / 0.3)
        if (thang > 0 && het > 0) s += mo(het, net(`M46 ${HANG_Y - 250}H${f(46 + 932 * thang)}`, M.son, 13) + (thang >= 1 ? net(`M46 ${HANG_Y - 274}v48M978 ${HANG_Y - 274}v48`, M.son, 13) : ''))
        sau(mo(h, s))
        tua(ta, the, this.D, h > 0.9 && ta > 2.0 && ta < 4.65)
        let o = ''
        const coi = khoang(ta, 1.75, 2.2, 0.08)
        if (coi > 0.02) o += mo(coi, [0, 1, 2].map((i) => { const u = (ta * 2.6 + i / 3) % 1, r = 150 + 110 * u; return mo(1 - u, net(`M${f(512 - C(0.55) * r)} ${f(440 - S(0.55) * r)}A${f(r)} ${f(r)} 0 0 0 ${f(512 - C(0.55) * r)} ${f(440 + S(0.55) * r)}M${f(512 + C(0.55) * r)} ${f(440 - S(0.55) * r)}A${f(r)} ${f(r)} 0 0 1 ${f(512 + C(0.55) * r)} ${f(440 + S(0.55) * r)}`, M.son, 14)) }).join(''))
        if (ta < 1.75) HANG_X.forEach((X, i) => { const [a, b] = this.cho(i, ta); for (let j = 0; j < 2; j++) { const u = (ta * 2.4 + i * 0.3 + j * 0.5) % 1; o += cham(f(a - C((ta - 1.82) * LOAN[i][4]) * (80 + 60 * u)), f(b - 16 - 20 * u), f(22 * (1 - u) + 4), '#fffdf6', `opacity="${r2((1 - u) * 0.9)}"`) } })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 治: sông dữ tràn bờ, đắp đê hai bên, ruộng xanh lại ================= */
  /* Mức sâu: y, mép sông trái, mép sông phải, cỡ tảng đá. */
  const BO = [[250, 436, 588, 0.5], [390, 406, 618, 0.66], [540, 374, 650, 0.82], [700, 340, 684, 1], [880, 312, 716, 1.12]]
  const DE_T = [1.8, 2.04, 2.28, 2.52], DE_P = [3.12, 3.34, 3.56, 3.78], O_DE = [1, 2, 3, 4]
  const DA = (mau) => mien('M-66 8Q-72-40-30-48Q10-62 46-42Q76-28 68 14Q66 44 20 46Q-58 50-66 8Z', mau, `stroke="${GIAY}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"`) + net('M-40-24Q-10-40 30-28', '#c3c8c6', 9)
  const nhaNho = (mau) => hop(-54, -66, 54, 0, 4, '#fffdf6', vienGiay(6)) + mien('M-72-62L0-122L72-62Z', mau, vienGiay(6)) + hop(-14, -42, 14, 0, 3, '#8d5a2e') + hop(26, -116, 46, -84, 2, '#8d5a2e')
  CANH.治 = {
    lon: 3.15, dat: 990, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 150, them: ['mieng 0 ngang 0.6 o 1.6 rang 2.7 cuoi 3.05 rang 3.95 cuoi 4.8 cuoito 8.4', 'mohoi 1.8 4.0'] } },
    dien: [],
    /** Đã đắp được tới đâu ở mức sâu j: bên s (-1 trái, 1 phải). */
    de(ta, s, j) { const L = s < 0 ? DE_T : DE_P; return j === 0 ? muot((ta - L[0]) / 0.3) : muot((ta - L[j - 1]) / 0.22) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.nhinRot = 0
      if (ta < 1.7) { p.gx = 0.9; p.gy = ta < 1.2 ? 0.2 : -0.3; if (ta > 0.6) { p.mat = 'tron'; p.rot -= 6 * muot((ta - 0.6) / 0.3) } }
      // Nhảy sang bờ phải.
      const nhay1 = muot((ta - 2.72) / 0.34)
      m.x = tron(150, 874, nhay1); p.dy -= 130 * S(nhay1 * PI)
      for (const [L, s, t] of [[DE_T, -1, 'P'], [DE_P, 1, 'T']]) L.forEach((a, i) => {
        const k = khoang(ta, a - 0.16, a + 0.06, 0.08)
        if (k <= 0) return
        const [X, Y] = this.tang(s, i), u = muot((ta - a + 0.14) / 0.16)
        toi(m, p, t, tron(m.x - s * 60, X, u), tron(760, Y - 20, u) - 90 * S(u * PI), k, { k: 0.6 })
        p.gx = -s * 0.9; p.gy = (Y - 800) / 300; p.rot += -s * 5 * k; p.q += 0.06 * xung(ta, a, a + 0.14)
      })
      if (ta > 4.0 && ta < 6.0) { p.gx = -0.9; p.gy = -0.4; if (ta > 4.3) p.mat = 'vui' }
      // Ngồi thụp xuống bên đê, đung đưa ngắm ruộng xanh.
      const nam = muot((ta - 6.0) / 0.45)
      if (nam > 0) {
        p.q += 0.17 * nam; p.rot += 5 * S(ta * 2.6) * nam; p.gx = -0.8
        if (ta > 6.5) p.mat = ta % 1.6 > 1.45 ? 'ngu' : 'vui'
        p.q += 0.02 * S(ta * 3)
      }
    },
    tang(s, i) { const [y, a, b, k] = BO[O_DE[i]]; return [s < 0 ? a - 34 * k : b + 34 * k, y] },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), tran = muot((ta - 0.5) / 1.05), xanh = muot((ta - 4.6) / 1.1), em = muot((ta - 3.95) / 0.35)
        const mau = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('')
        let s = nen('#cfe4ea') + mien('M-20 250Q160 170 330 236T700 220T1044 244V300H-20Z', '#8aa673') + hop(-20, 252, 1044, 1044, 0, mau('#a98a63', '#9dbb7c', xanh))
        // Luống ruộng.
        const luong = mau('#8d6f4c', '#5d7a4c', xanh)
        for (const [y, x0, x1] of [[330, 40, 330], [430, 20, 300], [560, 10, 250], [720, 0, 210], [900, -10, 190]]) { for (const [a, b] of [[x0, x1], [1024 - x1, 1024 - x0]]) { s += net(`M${a} ${y}H${b}`, luong, 12); if (xanh > 0.05) for (let X = a + 16; X < b; X += 46) s += G(X, y - 4, 0, xanh, net('M0 0v-22M0-8l-13-13M0-12l13-13', '#4d7040', 8)) } }
        // Sông: mép nước ở từng mức sâu.
        const mep = (sd) => BO.map(([y, a, b], j) => { const k = this.de(ta, sd, j), bo = sd < 0 ? a : b, xa = sd < 0 ? -30 : 1054; return [tron(tron(bo, xa, tran * (0.82 + 0.18 * S(j * 2.3 + 1))), bo, k) + (7 + 16 * tran * (1 - k)) * S(ta * 7 + j * 1.9 + sd) * (1 - 0.8 * em), y] })
        const T = mep(-1), P = mep(1)
        const duong = (Q) => Q.map(([X, Y], i) => (i ? `Q${f((X + Q[i - 1][0]) / 2 + (i % 2 ? 1 : -1) * 22 * tran * (1 - em))} ${f((Y + Q[i - 1][1]) / 2)} ${f(X)} ${f(Y)}` : `L${f(X)} ${f(Y)}`)).join('')
        const nuoc = mau('#3f7fb4', '#6fb6da', em)
        s += mien(`M470 236H554${duong([...P, [P[4][0] + 16, 1060]])}H${f(T[4][0] - 16)}${duong([...T].reverse()).replace(/^L/, 'L')}Z`, nuoc)
        // Sóng chảy xuống.
        for (let i = 0; i < 14; i++) { const u = (((ta * (tron(0.55, 0.22, em)) + i * 0.137) % 1) + 1) % 1, y = 260 + 780 * u * u + 20 * u, rong = 40 + 190 * u, X = 512 + (((i * 73) % 100) - 50) / 50 * rong * (1 + 1.3 * tran * (1 - em)), k = 0.45 + u; if (Math.abs(X - 512) < 170 && y > 330 && y < 640) continue; s += net(`M${f(X - 40 * k)} ${f(y)}q${f(20 * k)} ${f(-(24 - 16 * em) * k)} ${f(40 * k)} 0t${f(40 * k)} 0`, '#fffdf6', 6 + 5 * u) }
        // Mặt sông.
        const gam = (1 - em) * (0.6 + 0.4 * Math.abs(S(ta * 6))), ry = 470 + 6 * S(ta * 9) * (1 - em)
        for (const sd of [-1, 1]) {
          const X = 512 + sd * 68
          if (em < 0.5) s += cham(X, ry, 40, '#fffdf6', `stroke="${M.chamDam}" stroke-width="7"`) + cham(f(X - sd * 8), ry + 8, 17, M.muc) + net(`M${X + sd * 56} ${ry - 72}L${X - sd * 36} ${ry - 34}`, M.chamDam, 22)
          else s += net(`M${X - 36} ${ry + 8}q36-44 72 0`, M.chamDam, 15)
        }
        if (em < 0.5) s += mien(`M428 ${f(ry + 70)}Q512 ${f(ry + 50)} 596 ${f(ry + 70)}Q580 ${f(ry + 70 + 110 * gam)} 512 ${f(ry + 74 + 116 * gam)}Q444 ${f(ry + 70 + 110 * gam)} 428 ${f(ry + 70)}Z`, M.chamDam) + mien(`M438 ${f(ry + 69)}l24 28l26-32l24 30l24-30l26 32l24-28Q512 ${f(ry + 50)} 438 ${f(ry + 69)}Z`, '#fffdf6')
        else s += net(`M456 ${ry + 72}Q512 ${ry + 122} 568 ${ry + 72}`, M.chamDam, 15) + E(400, ry + 56, 30, 17, '#e89a8a') + E(624, ry + 56, 30, 17, '#e89a8a')
        // Nhà mọc lên, khói bếp.
        for (const [X, Y, k, t0, m2] of [[150, 340, 1.15, 4.9, M.son], [870, 334, 1.1, 5.15, '#d0703a'], [290, 292, 0.7, 5.4, '#d0703a'], [724, 290, 0.68, 5.55, M.son]]) {
          const moc1 = nay((ta - t0) / 0.35)
          if (moc1 <= 0) continue
          s += G(X, Y, 0, k, nhaNho(m2), moc1)
          if (ta > t0 + 0.35) for (let i = 0; i < 3; i++) { const u = (ta * 0.7 + i / 3 + X) % 1; s += cham(f(X + (36 + 30 * u) * k), f(Y - (126 + 90 * u) * k), f((10 + 18 * u) * k), '#fffdf6', `opacity="${r2((1 - u) * muot((ta - t0 - 0.35) / 0.4))}"`) }
        }
        let o = ''
        // Đá chèn giữa hai tảng cho đê liền.
        for (const sd of [-1, 1]) for (let j = 0; j < 4; j++) { const v = Math.min(this.de(ta, sd, j), this.de(ta, sd, j + 1)); if (v < 0.5) continue; const [y0, a0, b0, k0] = BO[j], [y1, a1, b1, k1] = BO[j + 1], k = (k0 + k1) / 2; s += G(sd < 0 ? (a0 + a1) / 2 - 30 * k : (b0 + b1) / 2 + 30 * k, (y0 + y1) / 2, sd * 9, k * 0.92 * nay((v - 0.5) * 2), DA('#868e8a')) }
        // Tảng đá hai bên.
        for (let i = 0; i < 4; i++) for (const [L, sd] of [[DE_T, -1], [DE_P, 1]]) {
          const t = L[i], [X, Y] = this.tang(sd, i), k = BO[O_DE[i]][3], u = kep((ta - t + 0.14) / 0.16)
          if (u <= 0) continue
          const da = G(tron(X - sd * 30, X, u), Y - 130 * (1 - u * u), sd * 6 * (i % 2 ? 1 : -1), k * 1.2, DA(i % 2 ? '#8f9592' : '#7f8682'), k * 1.2 * (1 - 0.16 * xung(ta, t + 0.02, t + 0.2)))
          if (u < 1) o += da
          else s += da
          o += toe(X, Y, (ta - t - 0.02) / 0.3, { n: 8, r: 80 * k, d: 46, w: 12, mau: '#fffdf6' })
        }
        // Đá ở xa nhất cho kín bờ.
        for (const sd of [-1, 1]) { const k = this.de(ta, sd, 0), [y, a, b] = BO[0]; if (k > 0.01) s += G(sd < 0 ? a - 16 : b + 16, y, 0, 0.56 * k, DA('#8f9592')) }
        sau(mo(h, s))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 执: bão thổi bay cả người, tua vẫn quấn chặt cán cờ ================= */
  const COT = 292
  CANH.执 = {
    lon: 3.8, dat: 892, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 478, them: ['mieng 0 cuoi 1.3 ngang 1.6 rang 5.8 o 6.3 rang 6.9 cuoi 8.2', 'maHong 1.8 6.2'] } },
    dien: [],
    /** Mức bay: 0 đứng, 1 nằm ngang giữa trời. */
    bay(ta) { return nay((ta - 1.65) / 0.55) * (1 - muot((ta - 5.75) / 0.24)) },
    chot(ta, s) { return [COT + 2, (s < 0 ? 742 : 832) - 210 * kep(this.bay(ta), 0, 1.05)] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, k = this.bay(ta), gio = khoang(ta, 1.6, 5.75, 0.3)
      p.nhinRot = 0
      // Gió nhẹ: nghiêng theo.
      p.rot += 5 * khoang(ta, 0.5, 1.6, 0.3) * (0.7 + 0.3 * S(ta * 6))
      p.gx = ta < 1.5 ? -0.8 : 0
      if (k > 0) {
        p.xoay = 90 * kep(k, 0, 1.05) + 5 * S(ta * 17) * gio
        const tam = m.y + m.tam * m.s, X = 684 + 14 * S(ta * 23) * gio, Y = 570 + 22 * S(ta * 9) * gio
        p.dx += ((X - m.x) / m.s) * kep(k, 0, 1.08); p.dy += ((Y - tam) / m.s) * kep(k, 0, 1.08); p.dat = 1 - kep(k * 2)
        p.q += 0.05 * S(ta * 31) * gio
      }
      p.chan = (i, [a, b]) => [a + 6 * S(ta * 24 + i * 1.7) * gio, b + 4 * S(ta * 19 + i) * gio]
      for (const [t, s] of [['T', -1], ['P', 1]]) { const [X, Y] = this.chot(ta, s); toi(m, p, t, X, Y, 1, { k: tron(0.7, 0.25, kep(k)) }) }
      if (ta > 1.75 && ta < 5.8) p.mat = 'chat'
      // Rơi bịch.
      p.q += 0.2 * rung(ta, 5.98, 18, 6)
      if (ta > 5.98 && ta < 6.6) p.mat = 'xoay'
      if (ta > 6.6) { p.gy = -1; if (ta > 7.2) p.mat = 'vui' }
    },
    dung(x) {
      const sau = lop(x, x.sau), giua = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, gio = khoang(ta, 1.6, 5.75, 0.3), nhe = khoang(ta, 0.45, 1.6, 0.25)
        const toi1 = muot((ta - 1.5) / 0.5) * (1 - muot((ta - 5.8) / 0.4))
        const mau = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('')
        let s = nen(mau('#bfe2ee', '#8fa6b8', toi1))
        s += mien('M-20 1044V960Q120 884 290 882Q520 870 660 920T1044 960V1044Z', '#a5bd8f', VN) + net('M70 952l20-24 16 26M820 964l18-28 18 26M580 934l14-22 16 22', '#5d7a4c', 10)
        // Cán cờ.
        const cong1 = 20 * gio + 5 * S(ta * 12) * gio
        s += net(`M${COT} 906Q${COT - 2} 560 ${f(COT + cong1)} 104`, GIAY, 46) + net(`M${COT} 906Q${COT - 2} 560 ${f(COT + cong1)} 104`, '#8d5a2e', 30) + cham(f(COT + cong1), 96, 26, '#dda033', vienGiay(7))
        sau(mo(h, s))
        let o = ''
        // Cờ đỏ: phất, rồi tuột xuống phủ lên đầu.
        const sap = muot((ta - 6.55) / 0.55), w = 5 + 9 * nhe + 34 * gio, v = 3 + 5 * nhe + 14 * gio, dai = 290 + 30 * nhe + 100 * gio
        const [hx, hy] = m.raSan(p, [0, -112])
        const X0 = tron(COT + cong1 * 0.9, COT + 6, sap), Y0 = tron(128, hy - 24, sap), cao = 220
        const s1 = w * S(ta * v), s2 = w * S(ta * v - 1.8), rut = (1 - nhe - gio) * (1 - sap)
        const phat = [[X0, Y0], [X0 + dai * 0.3, Y0 - 16 + s1 + 20 * rut], [X0 + dai * 0.66, Y0 + s2 + 60 * rut], [X0 + dai, Y0 + 10 - s1 + 110 * rut], [X0 + dai - 30, Y0 + cao * 0.5 + s2 + 110 * rut], [X0 + dai, Y0 + cao - s1 + 90 * rut], [X0 + dai * 0.66, Y0 + cao + s2 + 40 * rut], [X0 + dai * 0.3, Y0 + cao - 10 + s1], [X0, Y0 + cao]]
        const phu = [[COT + 6, hy - 70], [hx - 90, hy - 40], [hx, hy - 30], [hx + 118, hy + 14], [hx + 140, hy + 94], [hx + 104, hy + 136], [hx + 50, hy + 80], [hx - 60, hy + 80], [COT + 6, hy + 72]]
        const Q = phat.map(([a, b], i) => [tron(a, phu[i][0], sap), tron(b, phu[i][1], sap)]), P = (i) => `${f(Q[i][0])} ${f(Q[i][1])}`
        o += mien(`M${P(0)}Q${P(1)} ${P(2)}T${P(3)}L${P(4)}L${P(5)}Q${P(6)} ${P(7)}T${P(8)}Z`, M.son, `stroke="${GIAY}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"`)
        // Gió và lá.
        if (nhe > 0.02) o += vetGio(20, 390, 280, 260, ta, nhe * 0.9, { n: 3, day: 9 })
        if (gio > 0.02) {
          o += vetGio(-20, 60, 1060, 900, ta * 1.5, gio, { n: 11, day: 14 })
          for (let i = 0; i < 10; i++) { const u = (ta * (0.62 + (i % 3) * 0.14) + i * 0.173) % 1, X = -60 + 1150 * u, Y = 120 + ((i * 197) % 780) + 40 * S(u * 9 + i); o += mo(gio, G(X, Y, u * 900 + i * 40, 1 + (i % 2) * 0.3, mien('M-22 0Q0-18 22 0Q0 18-22 0Z', i % 3 ? '#6c9f56' : '#dda033', vienGiay(4)) + net('M-18 0H16', '#4d7040', 4))) }
        }
        // Lúc còn gió, cờ, vệt gió và lá nằm sau lưng mực để mặt luôn sạch.
        giua(sap < 0.02 ? mo(h, o) : ''); if (sap < 0.02) o = ''
        // Nón và gà bay qua.
        const n1 = (ta - 3.45) / 1.0
        if (n1 > 0 && n1 < 1) o += G(-90 + 1220 * n1, 262 + 60 * S(n1 * 7), 500 * n1, 1, mien('M-76 24L0-50L76 24Q0 46-76 24Z', '#e6c27a', VN) + net('M-44 14L0-46L40 16M0-46V30', '#b8913f', 6))
        const n2 = (ta - 3.95) / 1.15
        if (n2 > 0 && n2 < 1) {
          const vo = 34 * S(ta * 26)
          o += G(-100 + 1240 * n2, 818 - 40 * S(n2 * 6), 24 * S(n2 * 11), 1.05, E(0, 0, 66, 52, '#fffdf6', VN) + mien('M-56-16Q-108-50-96-4Q-118 8-60 20Z', '#fffdf6', vienGiay(6)) + cham(52, -40, 36, '#fffdf6', vienGiay(7)) + mien('M38-72q4-22 16-8q10-18 18 6q18-6 8 16Z', M.son) + mien('M84-46L112-36L84-24Z', M.nghe) + cham(62, -46, 11, '#fffdf6', `stroke="${M.muc}" stroke-width="4"`) + cham(64, -46, 5, M.muc) + mien(`M-20-6Q${f(-10)} ${f(-60 - vo)} 30-8Q8 16-20-6Z`, '#e8e0c8', vienGiay(6)) + net('M-12 50v22M20 50v22', M.cam, 9))
        }
        // Chỗ tua quấn cán, loé đỏ khi gồng.
        for (const s2 of [-1, 1]) {
          const [X, Y] = this.chot(ta, s2)
          o += cuon(X + 2, Y, 30, 22, 1)
          if (gio > 0.3) { const nh = 0.55 + 0.45 * S(ta * 12); o += mo(gio * nh, net(`M${COT - 42} ${f(Y - 14)}l-34-12M${COT - 44} ${f(Y + 12)}l-38 4M${COT - 36} ${f(Y + 34)}l-28 20`, M.son, 14)) }
        }
        o += khoi(478, 888, (ta - 5.96) / 0.5, 190, '#d9c6a0') + toe(478, 884, (ta - 5.96) / 0.4, { n: 9, r: 140, d: 70, w: 15, mau: '#fffdf6', g0: 180, g1: 360 })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 持: một tua giữ ly nước đúng vạch, giờ này qua giờ khác ================= */
  const VACH = 556, LY_X = 776
  CANH.持 = {
    lon: 4.15, dat: 962, D: 8,
    vai: {
      muc: { ai: 'muctinh', x: 268, them: ['mieng 0 cuoi 1.6 ngang 2.6 rang 6.0 meo 6.6 rang 8', 'mohoi 2.2 7.8', 'maHong 2.4 7.8 #e0503f'] },
      chim: { ai: 'conchim', x: 560, y: 760, rieng: 1, lon: 1.5 / 4.15 },
    },
    dien: [],
    /** Mức mỏi 0…1. */
    moi(ta) { return muot((ta - 1.4) / 2.8) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.chim, c = vai.chim.m, moi = this.moi(ta), run = moi * (ta < 8 ? 1 : 0)
      p.nhinRot = 0
      const rr = S(ta * 43) * run
      toi(m, p, 'P', LY_X, 756, muot((ta - 0.15) / 0.3), { k: 0.12 + 0.13 * rr, dai: 30 })
      p.rot += -2.5 * moi + 1.4 * rr; p.q += 0.03 * moi + 0.012 * rr
      p.gx = 0.9; p.gy = -0.3
      if (ta > 1.2 && ta < 2.6) { p.gx = S((ta - 1.2) * 4) > 0 ? 0.9 : 0.3; p.gy = -1 }
      if (ta > 3.2 && ta < 4.2) p.mat = 'chat'
      if (ta > 4.6 && ta < 5.2) p.mat = 'chat'
      // Chim đậu lên tua.
      const bay = muot((ta - 5.25) / 0.6)
      q.hien = ta > 5.2 ? 1 : 0; q.dat = 0
      c.x = tron(1080, 556, bay); c.y = tron(330, 764, bay) + 16 * xung(ta, 5.85, 6.15) - 30 * S(bay * PI)
      q.gx = -0.8; if (ta > 6.3) { q.gx = -1; q.mat = 'vui' }
      if (bay > 0 && bay < 1) { q.dy -= 8 * Math.abs(S(ta * 24)); q.rot += -10 * (1 - bay) }
      if (ta > 5.85) { p.gx = 0.9; p.gy = 0.1; p.mat = ta < 6.6 ? 'tron' : 'chat'; p.q += 0.05 * xung(ta, 5.86, 6.2); if (ta > 7.3) p.mat = 'cham' }
    },
    dung(x) {
      const nhuom = DO_CANH.nhuom(x, 'muc', '#a8322a'), sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), moi = this.moi(ta), p = the.muc
        nhuom(0.5 * moi * (0.85 + 0.15 * S(ta * 5)))
        // Ngày đêm trôi: từ giây 1 tới 5.4.
        const ngay = muot((ta - 1) / 0.4) * (1 - muot((ta - 5.2) / 0.4)), pha = Math.max(0, Math.min(ta, 5.4) - 1) * 0.9
        const dem = ngay * muot(0.5 - 0.9 * C(pha * PI * 2) * 1.1)
        const mau = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('')
        let s = nen(mau('#f1e4c6', '#cbbfa8', dem)) + gach(958, '#b98a5c', '#9c6f45')
        // Cửa sổ.
        const u = (pha % 1), tx = 70 + 260 * u, ty = 300 - 170 * S(u * PI)
        s += hop(46, 70, 362, 372, 16, '#8d5a2e') + hop(66, 90, 342, 352, 6, mau('#a9d0e4', '#54708f', dem))
        s += `<svg x="66" y="90" width="276" height="262" viewBox="66 90 276 262">${dem > 0.5 ? cham(f(tx), f(ty), 42, '#f7e2a4') + cham(f(tx + 20), f(ty - 12), 34, mau('#a9d0e4', '#54708f', dem)) + cham(110, 130, 6, '#f7e2a4') + cham(250, 150, 5, '#f7e2a4') + cham(300, 250, 6, '#f7e2a4') : cham(f(tx), f(ty), 46, '#f2b632')}</svg>`
        s += net('M204 90V352M66 222H342', '#8d5a2e', 12) + hop(30, 368, 378, 398, 8, '#a8703c')
        // Đồng hồ to.
        const gio = 0.6 + 12 * muot((ta - 1) / 4.4) * 2.4
        s += cham(688, 232, 182, '#8d5a2e', VN) + cham(688, 232, 156, '#fffdf6')
        for (let i = 0; i < 12; i++) { const a = (i * PI) / 6; s += net(`M${f(688 + C(a) * 126)} ${f(232 + S(a) * 126)}L${f(688 + C(a) * 142)} ${f(232 + S(a) * 142)}`, '#6b5840', i % 3 ? 8 : 15) }
        const kim = (a, r, w, c2) => net(`M688 232L${f(688 + S(a) * r)} ${f(232 - C(a) * r)}`, c2, w)
        s += kim(gio / 12 * PI * 2, 74, 20, M.muc) + kim(gio * PI * 2, 116, 13, M.muc) + cham(688, 232, 19, M.son)
        const quay = khoang(ta, 1.1, 5.3, 0.25)
        if (quay > 0.02) s += mo(quay, [0, 1].map((i) => { const a = gio * PI * 2 - 0.5 - i * 3, r = 100; return net(`M${f(688 + S(a - 1) * r)} ${f(232 - C(a - 1) * r)}A${r} ${r} 0 0 1 ${f(688 + S(a) * r)} ${f(232 - C(a) * r)}`, '#c9bda3', 9) }).join(''))
        // Vạch đỏ ngang tầm ly.
        const k = muot((ta - 0.6) / 0.5)
        if (k > 0) s += `<path d="M40 ${VACH}H${f(40 + 944 * k)}" fill="none" stroke="${M.son}" stroke-width="11" stroke-linecap="round" stroke-dasharray="30 30"/>`
        sau(mo(h, s))
        // Ly nước đầy, sóng sánh mà không đổ.
        const [tx2, ty2] = m.raSan(p, p.tay.P.c), rr = S(ta * 43) * moi
        const lac = moi * (13 * S(ta * 9) + 5 * S(ta * 23))
        let o = G(LY_X + 2.5 * rr, VACH, 0, 1,
          mien('M-78 14Q-40 0 0 14T78 14L66 176Q64 188 52 188H-52Q-64 188-66 176Z', '#e8f6fb') +
          mien(`M-77 ${f(16 + lac)}Q-38 ${f(16 - lac * 1.4)} 0 ${f(16)}T77 ${f(16 - lac)}L66 176Q64 186 52 186H-52Q-64 186-66 176Z`, '#5b9fd0') +
          net('M-54 48L-46 150', '#d6ebf8', 12) + net('M-80 2L-66 176Q-64 190-50 190H50Q64 190 66 176L80 2', '#5f8ea3', 11) + E(0, 2, 80, 10, 'none', 'stroke="#5f8ea3" stroke-width="8"'))
        o += cuon(tx2 - 6, ty2 - 2, 42, 24, 1)
        if (moi > 0.5) o += mo(khoang(ta, 2.9, 8, 0.3), net(`M${LY_X + 112} 640q20 18 0 40M${LY_X + 134} 620q34 36 0 80`, '#8f8a80', 9) + net(`M520 ${f(834 + 5 * S(ta * 30))}q20 16 40 0t40 0`, '#8f8a80', 9))
        o += toe(560, 740, (ta - 5.86) / 0.4, { n: 7, r: 70, d: 44, w: 11, mau: '#fffdf6', g0: 180, g1: 360 })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 运: đàn kiến khiêng bánh quy từ bàn ăn về tổ ================= */
  const KIEN = '#8a4128', KIEN_DAM = '#5f2a19'
  NHAN_VAT.kien44 = vat('Kiến to', 138, 104,
    'M-34-18C-58-10-78-26-74-44C-72-64-46-70-28-56C-20-64-4-62 6-50C10-78 28-96 52-90C74-84 80-56 66-40C54-24 28-24 14-32C4-22-12-22-20-30C-24-24-28-20-34-18Z',
    { x: 13, y: -63, to: 1.7, giua: 44 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -30], ve: '<g></g>', song: (g, t) => { const w = g.cu44 ?? 0; let d = ''; for (const [i, x] of [-44, -8, 26].entries()) for (const s of [0, 1]) { const a = w + i * 2.1 + s * PI, dx = 13 * S(a), dy = -Math.max(0, C(a)) * 9; d += `M${x} -34L${f(x + dx * 0.4 - 10 + s * 20)} ${f(-20 + dy)}L${f(x + dx - 12 + s * 24)} ${f(-1 + dy)}` } g.innerHTML = vach(d, KIEN_DAM, 7) } },
      { lop: 'sau', thu: 0, goc: [44, -90], ve: '<g></g>', song: (g, t) => { const a = 5 * S(t * 6 + 1), b = 5 * S(t * 7); g.innerHTML = vach(`M38-86Q34-110 ${f(52 + a)}-114M56-86Q66-108 ${f(82 + b)}-106`, KIEN_DAM, 6) + cham(f(52 + a), -114, 5, KIEN_DAM) + cham(f(82 + b), -106, 5, KIEN_DAM) } },
      { lop: 'than', thu: 0, goc: [44, -62], ve: cham(31, -63, 15, '#fffdf6') + cham(58, -62, 14, '#fffdf6') + vach('M36-41q10 8 20 0', KIEN_DAM, 3.4) },
    ], { mau: { mau: KIEN }, mauMat: M.muc })
  NHAN_VAT.banhquy44 = vat('Bánh quy to', 400, 210,
    'M-198-108C-204-160-150-192-104-196C-64-214-6-216 40-206C100-214 180-180 194-132C212-104 196-58 156-38C118-4 52 4 4-4C-56 8-132-8-164-40C-190-54-196-80-198-108Z',
    { x: 34, y: -112, to: 2.7 }, () => [
      { lop: 'than', thu: 0, goc: [0, -100], ve: vach('M-170-70Q-120-22 0-22T168-62', '#c98a3c', 12) + [[-140, -120, 17], [-100, -166, 14], [-92, -66, 16], [-24, -180, 13], [78, -170, 18], [142, -122, 15], [108, -62, 17], [18, -44, 12]].map(([x, y, r]) => cham(x, y, r, '#6b3d22')).join('') + cham(-34, -112, 20, '#fffdf6') + cham(34, -112, 20, '#fffdf6') + vach('M-24-78Q0-56 24-78', '#6b3d22', 8) },
    ], { mau: { mau: '#e3ab55' }, mauMat: M.muc })
  const KIEN_X = [-335, -201, -67, 67, 201, 335]
  /** Mặt đất theo quãng đường: mặt bàn, dốc chân bàn, bãi cỏ. */
  const dat = (X) => (X < 900 ? 740 : X < 1500 ? 740 + 140 * muot((X - 900) / 600) : 880)
  CANH.运 = {
    lon: 1.2, dat: 880, D: 8.6,
    vai: { banh: { ai: 'banhquy44', x: 512, y: 640, lon: 1.42 / 1.2 }, ...Object.fromEntries(KIEN_X.map((X, i) => ['k' + i, { ai: 'kien44', x: 512 + X, y: 740, lon: 0.88 }])) },
    dien: [],
    /** Máy quay đã đi được bao xa. */
    di(ta) { const a = 0.8, b = 5.8, u = kep((ta - a) / (b - a)); return 1900 * (u < 0.1 ? (u * u) / 0.18 : u > 0.9 ? 1 - ((1 - u) ** 2) / 0.18 : (u - 0.05) / 0.9) },
    sua(the, ta, vai) {
      const cam = this.di(ta), vao = muot((ta - 6.82) / 0.42), tien = muot((ta - 5.85) / 0.55)
      const nhac = muot((ta - 0.45) / 0.35), W = (cam / 1.2) * 0.13
      KIEN_X.forEach((X0, i) => {
        const p = the['k' + i], m = vai['k' + i].m
        // Tới cửa thì từng con chui vào trước.
        const di1 = muot((ta - 5.8 - (5 - i) * 0.12) / 0.75), X = tron(512 + X0, 740, di1), Xd = cam + X
        const truoc = dat(Xd - 50), sau1 = dat(Xd + 50)
        m.x = X; m.y = dat(Xd)
        const chui = muot((ta - 6.05 - (5 - i) * 0.12) / 0.5)
        p.rot = (Math.atan2(sau1 - truoc, 100) * 180) / PI; p.nhinRot = 0
        p.q += 0.1 * (1 - nhac) * (ta < 0.8 ? 1 : 0)
        const chay = ta > 0.8 && ta < 5.8 ? 1 : di1 > 0 && di1 < 1 ? 1 : 0
        p.dy -= 5 * Math.abs(S(W + i * 0.05)) * chay
        m.g.firstChild && (m.pha44 = W)
        for (const q of m.mon) if (q.goc[1] === -30) q.g.cu44 = (ta > 0.8 && ta < 6.6 ? cam / 26 + di1 * 16 : 0)
        p.hien = 1; p.mo = 1 - chui; p.dat = 1 - chui
        p.gx = ta < 0.8 ? 0 : 0.5; p.gy = ta < 0.8 ? -0.8 : 0
        if (ta > 2.0 && ta < 2.8 && i === 2) p.mat = 'vui'
      })
      const b = the.banh, m = vai.banh.m
      // Bánh nằm trên lưng kiến, nhấp nhô theo bước; tới cửa thì xoay nghiêng rồi lọt vào.
      const giua = cam + 512, nghieng = (Math.atan2(dat(giua + 240) - dat(giua - 240), 480) * 180) / PI
      const xoay = muot((ta - 6.4) / 0.35)
      m.x = tron(512, 724, tien)
      const nhun = ta > 0.8 && ta < 5.8 ? 7 * S(cam / 26 * 0.5) : 0
      m.y = tron(tron(880 - 8, dat(giua) - 74, nhac), 760, xoay * 0.4) + nhun
      if (ta < 0.45) m.y = 740 - 6
      else m.y = tron(734, dat(giua) - 76, nhac) + nhun
      b.nhinRot = 0; b.rot = ta > 0.8 && ta < 5.8 ? nghieng + 1.6 * S(cam / 40) : 0
      b.xoay = 70 * xoay
      b.dat = 0
      if (vao > 0) { m.s0 ??= m.s; m.y += 40 * vao; b.mo = 1 - muot((ta - 7.08) / 0.2) }
      m.s0 ??= m.s; m.s = m.s0 * (1 - 0.34 * vao)
      b.gy = ta < 0.45 ? 0 : ta < 0.9 ? -0.6 : 0; b.gx = ta > 0.8 && ta < 6.3 ? 0.6 : 0
      if (ta > 0.55 && ta < 1.4) b.mat = 'tron'
      if (ta > 1.4 && ta < 5.8) b.mat = 'vui'
      if (ta > 5.9 && ta < 6.4) b.mat = 'tron'
      if (ta > 6.4) b.mat = 'chat'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), cam = this.di(ta)
        let s = nen('#d9ecf0')
        // Mây xa trôi chậm.
        for (let i = 0; i < 4; i++) { const X = ((((i * 330 + 90 - cam * 0.25) % 1320) + 1320) % 1320) - 130; s += G(X, 270 + (i % 2) * 60, 0, 0.8, E(0, 0, 90, 34, '#fffdf6') + E(-30, -22, 46, 32, '#fffdf6') + E(30, -28, 54, 38, '#fffdf6')) }
        // Đất theo quãng đường: bãi cỏ, rồi mặt bàn và chân bàn đè lên.
        let d = `M-20 1044V${f(dat(cam - 20))}`; for (let X = 0; X <= 1064; X += 38) d += `L${X} ${f(dat(cam + X))}`
        s += mien(d + 'V1044Z', '#a5bd8f')
        for (let i = 0; i < 14; i++) { const Wx = 1560 + i * 150, X = Wx - cam; if (X > -60 && X < 1080) s += net(`M${f(X - 18)} ${922 + (i % 3) * 30}l12-34M${f(X)} ${922 + (i % 3) * 30}v-44M${f(X + 18)} ${922 + (i % 3) * 30}l-8-32`, '#5d7a4c', 10) }
        if (cam < 1600) {
          let b = `M${f(-60)} 740`; const x1 = 900 - cam
          if (x1 > -700) {
            b = `M-60 740H${f(x1)}`; for (let X = 900; X <= 1500; X += 50) b += `L${f(X - cam)} ${f(dat(X))}`
            let c = ''; for (let X = 1500; X >= 900; X -= 50) c += `L${f(X - cam - 30)} ${f(dat(X) + 56)}`
            s += mien(b + c + `L${f(x1 - 30)} 796H-60Z`, '#b9743a') + net(b, '#e0a15a', 14)
            s += hop(x1 - 200, 796, x1 - 130, 1044, 0, '#8d5a2e')
          }
          s += net(`M${f(150 - cam)} 776h170M${f(480 - cam)} 768h120`, '#9c6a34', 9)
          if (cam < 700) s += G(90 - cam, 738, 0, 1, E(0, 0, 150, 18, '#fffdf6', `stroke="#9cc6e6" stroke-width="8"`)) + [[170, 736], [236, 732], [848, 736]].map(([X, Y]) => cham(f(X - cam), Y, 9, '#c98a3c')).join('')
        }
        // Tổ kiến: ụ đất và cửa.
        const nx = 724 + 1900 - cam
        if (nx < 1400) s += mien(`M${f(nx - 330)} 884Q${f(nx - 260)} 330 ${f(nx)} 290Q${f(nx + 260)} 330 ${f(nx + 330)} 884Z`, '#a8774a', VN) + [[-240, 640], [230, 560], [-170, 450], [130, 390], [260, 760], [-260, 790]].map(([a, b]) => cham(f(nx + a), b, 17, '#8d5a2e')).join('') + mien(`M${f(nx - 172)} 884V610Q${f(nx - 166)} 440 ${f(nx)} 436Q${f(nx + 166)} 440 ${f(nx + 172)} 610V884Z`, '#3a2618', `stroke="#6b4426" stroke-width="22" stroke-linejoin="round"`)
        // Dải bản đồ nhỏ: từ bàn tới tổ.
        s += hop(196, 40, 828, 172, 26, '#fffdf6', `stroke="#8d7440" stroke-width="7"`)
        s += hop(226, 92, 312, 108, 4, '#b9743a') + net('M240 108v42M298 108v42', '#b9743a', 11) + mien('M718 148Q736 72 764 70Q792 72 810 148Z', '#a8774a') + E(764, 136, 15, 17, '#3a2618')
        const k = muot((ta - 0.9) / 0.5), tien = kep(cam / 1900)
        const ddg = (u) => `M300 88Q430 40 500 116T${f(736)} 126`
        s += `<path d="M300 88Q420 52 512 110T744 130" fill="none" stroke="${M.son}" stroke-width="11" stroke-linecap="round" stroke-dasharray="14 22" opacity="${r2(k)}"/>`
        const B = (u) => { const v = 1 - u; return u < 0.5 ? (() => { const t = u * 2, q = 1 - t; return [q * q * 300 + 2 * q * t * 420 + t * t * 512, q * q * 88 + 2 * q * t * 52 + t * t * 110] })() : (() => { const t = (u - 0.5) * 2, q = 1 - t; return [q * q * 512 + 2 * q * t * 604 + t * t * 744, q * q * 110 + 2 * q * t * 168 + t * t * 130] })() }
        const [bx, by] = B(tien)
        s += mo(k, G(bx, by - 6, 0, 1, cham(0, 0, 24, '#e3ab55', `stroke="#8d5a2e" stroke-width="6"`) + cham(-8, -5, 5, '#6b3d22') + cham(8, 6, 5, '#6b3d22')))
        sau(mo(h, s))
        let o = ''
        // Râu kiến thò ra cửa vẫy.
        const ra = nay((ta - 7.3) / 0.3)
        if (ra > 0) {
          const v = 26 * S(ta * 13), X = 724, Y = 640
          o += G(X, Y + 160 * (1 - ra), 0, 1, cham(0, 60, 62, KIEN, VN) + cham(-22, 46, 22, '#fffdf6') + cham(22, 46, 22, '#fffdf6') + cham(-22, 48, 10, M.muc) + cham(22, 48, 10, M.muc) + net('M-18 86q18 14 36 0', KIEN_DAM, 8) +
            net(`M-24 8Q-46-50 ${f(-70)}-62`, KIEN_DAM, 13) + cham(-70, -62, 12, KIEN_DAM) + net(`M24 8Q56-60 ${f(84 + v)}${f(-88 + Math.abs(v) * 0.5)}`, KIEN_DAM, 13) + cham(f(84 + v), f(-88 + Math.abs(v) * 0.5), 14, KIEN_DAM))
          o += mo(kep((ta - 7.55) / 0.3), net(`M858 540q22 16 22 46M886 512q36 28 36 76`, M.son, 12))
        }
        o += khoi(724, 870, (ta - 7.08) / 0.55, 200, '#d9c6a0') + toe(724, 640, (ta - 7.05) / 0.4, { n: 10, r: 180, d: 70, w: 15, mau: '#fbe3a0' })
        for (const t of [0.5, 0.62]) o += toe(512, 690, (ta - t) / 0.35, { n: 6, r: 290, d: 46, w: 12, mau: '#f2b632', g0: 180, g1: 360 })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 传: chuyền xô từ vòi nước tới đám cháy ================= */
  const MAU_AO = ['son', 'lam', 'luc', 'cam', 'tia'], CH_X = [138, 288, 438, 588, 738], CH_Y = CH_X.map((X, i) => 966 - i * 54), DEN = 0.45, NHA_Y = 752
  const NEM = [2.8, 4.4, 5.8]
  const xo = (day) => net('M-40-30Q0-84 40-30', '#5f6b73', 9) + mien('M-48-32H48L36 46Q34 54 24 54H-24Q-34 54-36 46Z', '#8f9aa3', vienGiay(8)) + net('M-42 4H42', '#5f6b73', 8) + (day ? E(0, -32, 48, 12, '#5b9fd0', `stroke="#5f6b73" stroke-width="6"`) + net('M-22-35q22-12 44 0', '#d6ebf8', 6) : E(0, -32, 48, 12, '#4a5258'))
  /** Xô ở đâu khi đã đi q nhịp (0 là dưới vòi, 1…5 là trên đầu từng con). */
  const viTriXo = (q) => { const P = [[60, 748], ...CH_X.map((X, i) => [X, CH_Y[i] - 332])], i = Math.max(0, Math.min(4, Math.floor(q))), u = muot(q - i); return [tron(P[i][0], P[i + 1][0], u), tron(P[i][1], P[i + 1][1], u) - 58 * S(u * PI)] }
  const quangXo = (i, ta) => { const t0 = NEM[i] - 5 * DEN - 0.2; return (ta - t0) / DEN }
  CANH.传 = {
    lon: 2.45, dat: 966, D: 8.2,
    vai: {
      lua: { ai: 'ngonlua', x: 924, y: 458, rieng: 1, lon: 0.74 },
      ...Object.fromEntries(CH_X.map((X, i) => ['c' + i, { ai: 'mucnho', x: X, y: CH_Y[i], them: ['aomau ' + MAU_AO[i]] }])),
    },
    dien: [],
    to(ta) { return tron(tron(tron(1, 0.68, muot((ta - NEM[0]) / 0.3)), 0.4, muot((ta - NEM[1]) / 0.3)), 0, muot((ta - NEM[2]) / 0.3)) },
    sua(the, ta, vai) {
      const L = the.lua, l = vai.lua.m, k = this.to(ta)
      l.s0 ??= l.s; l.s = l.s0 * Math.max(0.001, k); L.hien = k > 0.02 ? 1 : 0; L.dat = 0
      L.gx = -0.8; if (NEM.some((t) => ta > t - 0.3 && ta < t + 0.4)) L.mat = 'tron'
      L.q += 0.12 * NEM.reduce((s, t) => s + rung(ta, t, 22, 5), 0)
      CH_X.forEach((X, i) => {
        const p = the['c' + i], m = vai['c' + i].m
        let nghieng = 0, gx = 0.7, gy = 0
        const tay = { T: null, P: null }
        for (let j = 0; j < 3; j++) {
          const q = quangXo(j, ta), d = q - (i + 1)
          if (q < -0.2 || d > 1.0 || d < -1.05) continue
          const [bx, by] = viTriXo(kep(q, 0, 5)), w = d < 0 ? muot(1 + d * 1.0) : 1 - muot((d - 0.55) / 0.45), t = d < 0 ? 'T' : 'P'
          if (w > (tay[t]?.[2] ?? 0)) tay[t] = [bx + (t === 'T' ? -8 : 8), by + 36, w]
          nghieng += 9 * Math.max(0, 1 - Math.abs(d)) * (d < 0 ? -1 : 1)
          if (Math.abs(d) < 0.7) { gx = (bx - X) / 120; gy = -0.9 }
        }
        for (const [t, v] of Object.entries(tay)) if (v) toi(m, p, t, v[0], v[1], v[2], { k: 0.9 })
        p.rot += nghieng; p.dy -= 4 * Math.abs(nghieng) / 9
        p.gx = gx; p.gy = gy
        if (ta > 5.9) { p.gx = 0.9; p.gy = -0.2; p.mat = 'vui' }
        // Đập tua với nhau.
        if (ta > 6.15) {
          const u = muot((ta - 6.15) / 0.3), dap = xung(ta, 6.5, 6.8) + xung(ta, 7.2, 7.5)
          p.gx = 0; p.gy = -0.3
          p.dy -= 22 * dap
          for (const [t, s] of [['T', -1], ['P', 1]]) {
            const co = (s < 0 && i > 0) || (s > 0 && i < 4)
            const tx = co ? X + s * (71 + 24 * (1 - dap)) : X + s * 100, ty = (co ? (CH_Y[i] + CH_Y[i + s]) / 2 : CH_Y[i]) - 292 - 26 * dap
            toi(m, p, t, tx, ty, u, { k: 0.8 })
          }
        }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), k = this.to(ta)
        const toi1 = 1 - k
        let s = nen('#efe0c2') + mien(`M-20 984L150 972L760 758L850 ${NHA_Y - 4}H1044V1044H-20Z`, '#c9b08a', `stroke="#a8895f" stroke-width="9" stroke-linejoin="round"`)
        // Vòi nước.
        s += net('M-20 624H52Q68 624 68 642V660', '#5f6b73', 30) + net('M22 624V592M2 590H44', M.son, 15) + hop(52, 658, 84, 676, 5, '#4a5258')
        s += net('M68 680V724', '#5b9fd0', 14 + 3 * S(ta * 23))
        // Nhà cháy.
        const khoet = 1 + 0.045 * (xung(ta, 6.2, 6.6) + xung(ta, 6.8, 7.2) + xung(ta, 7.4, 7.8))
        s += G(924, NHA_Y, 0, khoet, hop(-92, -256, 92, 0, 6, '#fffdf6', vienGiay(8)) + mien('M-118-246L0-348L118-246Z', toi1 > 0.99 ? '#8a3a30' : M.son, vienGiay(9)) + hop(-62, -200, 4, -128, 6, k > 0.02 ? '#f6a63a' : '#5b4a40', `stroke="#8d5a2e" stroke-width="9"`) + hop(18, -110, 70, 0, 4, '#8d5a2e') + (ta > 2.8 ? net('M-70-238q20-14 40 0M30-226q18-12 36 0', '#6b5a4e', 12) : ''), 1 / khoet)
        if (k > 0.05) s += G(890, 588, 0, 0.5 + 0.5 * k, mien(`M-34 30C-40-4-12-14 ${f(-14 + 5 * S(ta * 13))} -44C4-22 20-30 ${f(16 + 5 * S(ta * 11))} -54C34-20 44-2 30 30Z`, '#e8622a'))
        // Khói.
        for (let i = 0; i < 5; i++) { const u = (ta * 0.6 + i / 5) % 1, d = 0.35 + 0.65 * k; if (ta < 6.2) s += cham(f(930 + 40 * S(u * 5 + i)), f(300 - 200 * u - 80 * k), f((22 + 30 * u) * d), '#8f8a80', `opacity="${r2((1 - u) * 0.75)}"`) }
        sau(mo(h, s))
        let o = ''
        // Ba lượt xô.
        for (let j = 0; j < 3; j++) {
          const q = quangXo(j, ta)
          if (q < -0.45) continue
          if (q < 5) { const [bx, by] = viTriXo(kep(q, 0, 5)); o += G(bx, by, 0, 1.3 * (q < 0 ? nay((q + 0.45) / 0.45) : 1), xo(q > -0.1)) }
          else {
            const u = (ta - NEM[j] + 0.2) / 0.3
            const [bx, by] = viTriXo(5)
            if (u < 1.6) {
              const b = muot(kep(u)), X = bx + 40 * b, Y = by - 20 * b
              o += mo(1 - muot((u - 1.1) / 0.5), G(X, Y, 100 * b, 1.3, xo(u < 0.2)))
              if (u > 0.15) { const v = kep((u - 0.15) / 0.55), w = kep((u - 0.9) / 0.5); o += mo(1 - w, net(`M${f(X + 36)} ${f(Y - 20)}Q${f(X + 100 * v)} ${f(Y - 150 * v)} ${f(X + 36 + 130 * v)} ${f(Y - 20 - 60 * v)}`, GIAY, 62) + net(`M${f(X + 36)} ${f(Y - 20)}Q${f(X + 100 * v)} ${f(Y - 150 * v)} ${f(X + 36 + 130 * v)} ${f(Y - 20 - 60 * v)}`, '#5b9fd0', 46)) }
            }
            o += toe(912, 372, (ta - NEM[j]) / 0.45, { n: 10, r: 70, d: 110, w: 18, mau: '#5b9fd0' }) + (ta > NEM[j] + 0.1 && ta < NEM[j] + 0.65 ? khoi(922, 392, 0.3 + (ta - NEM[j] - 0.1) * 1.25, 140, '#fffdf6') : '')
          }
        }
        // Nhà ho ra khói.
        for (const t of [6.2, 6.8, 7.4]) { const u = (ta - t) / 0.8; if (u > 0 && u < 1) for (let i = 0; i < 4; i++) o += cham(f(930 - 20 * u + i * 30 - 45), f(390 - 170 * u - (i % 2) * 36), f(20 + 30 * u), '#a8a29a', `opacity="${r2(1 - u * u)}"`) }
        if (ta > 6.0) o += mo(muot((ta - 6.0) / 0.25), net('M866 578q14 16 28 0', M.muc, 9))
        for (const t of [6.66, 7.36]) CH_X.slice(0, 4).forEach((X, i) => { o += toe(X + 75, (CH_Y[i] + CH_Y[i + 1]) / 2 - 318, (ta - t) / 0.3, { n: 7, r: 24, d: 34, w: 10, mau: M.son }) })
        ve(mo(h, o))
      }
    },
  }
}
