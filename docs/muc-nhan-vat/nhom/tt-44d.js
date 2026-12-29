/* CHỮ TRỪU TƯỢNG · 44. Làm, xử lý, vận hành   (giao-viec-20.md)
   Mẻ 4: 引 导 促 启 创 产 育 锻 炼. Hiệu ứng nền nằm ở x.sau; mọi thứ dựng trong dung đều mờ theo hien. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung } = DO_CANH.tien, { toe, vetGio, so } = DO_CANH.dt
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
  /** Chót tua vắt ngang cán đang cầm: một khúc xúc tu trơn, tâm (X, Y), nửa dài r, bề dày w. */
  const cuon = (X, Y, r, w, s = 1) => { const d = `M${f(X - s * r * 1.15)} ${f(Y + r * 0.75)}Q${f(X - s * r * 0.1)} ${f(Y - r * 0.35)} ${f(X + s * r * 1.1)} ${f(Y - r * 0.15)}`; return net(d, GIAY, w + 9) + net(d, 'var(--muc)', w) }
  const lapLanh = (x, y, r, mau = '#f3bf3f') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, mau, `stroke="${GIAY}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`))
  const giayMau = (t, t0, n = 26) => { let s = ''; if (t < t0) return s; for (let i = 0; i < n; i++) { const u = (t - t0 - (i % 7) * 0.07) * (0.42 + (i % 5) * 0.05); if (u <= 0 || u >= 1.1) continue; const X = 40 + ((i * 197) % 944) + 30 * S(t * 4 + i), Y = -20 + 900 * u; s += G(X, Y, (t * 220 + i * 47) % 360, 1, hop(-13, -7, 13, 7, 3, [M.son, '#f3bf3f', '#5a8fb8', '#5b8a4c'][i % 4])) } return s }
  /** Đôi mắt vẽ tay cho đồ vật dựng trong dung. kieu: 'mo', 'vui', 'nham' (> <), 'ngu'. */
  const doiMat = (x, y, cach, r, kieu = 'mo', gx = 0, gy = 0) => [-1, 1].map((s) => {
    const X = x + s * cach
    if (kieu === 'vui') return net(`M${f(X - r)} ${f(y + r * 0.3)}q${f(r)} ${f(-r * 1.3)} ${f(r * 2)} 0`, M.muc, r * 0.55)
    if (kieu === 'ngu') return net(`M${f(X - r)} ${f(y)}q${f(r)} ${f(r * 0.9)} ${f(r * 2)} 0`, M.muc, r * 0.5)
    if (kieu === 'nham') return net(`M${f(X + s * r * 0.8)} ${f(y - r * 0.8)}L${f(X - s * r * 0.6)} ${f(y)}L${f(X + s * r * 0.8)} ${f(y + r * 0.8)}`, M.muc, r * 0.5)
    return cham(f(X), f(y), f(r * 1.25), '#fffdf6', `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.5), f(y + gy * r * 0.5), f(r * 0.62), M.muc)
  }).join('')


  /* ================= 引: cà rốt treo trước mũi, lừa đi mãi vẫn cách một gang ================= */
  const LUA_M = '#9c9ba6', LUA_D = '#63626e', LUA_S = '#e8e1d6', CAROT = '#ef7d22'
  CANH.引 = {
    lon: 2.2, dat: 588, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 372, them: ['mieng -40:1 0 ngang 1.0 cuoi 2.4 cuoito 3.6 cuoi 5.6 o 6.3 cuoito 8.2'] } },
    dien: [],
    /** Cả đoàn lừa quay đầu: 1 nhìn sang phải, -1 sang trái. */
    quay(ta) { const u = muot((ta - 5.75) / 0.45), v = 1 - 2 * u; return Math.abs(v) < 0.12 ? (u < 0.5 ? 0.12 : -0.12) : v },
    di(ta) { return kep(ta - 1.15, 0, 9) },
    vuon(ta) { return ta < 1.4 || ta > 5.4 ? 0 : 30 * Math.max(0, S((ta - 1.4) * PI * 0.9)) ** 2 },
    nhun(ta) { return 9 * Math.abs(S(this.di(ta) * 7)) * muot((ta - 1.15) / 0.3) },
    rot(ta) { return [964 + this.vuon(ta) + 8 * S(ta * 5), tron(372, 606, muot((ta - 0.85) / 0.4)) + 8 * S(ta * 6.3) - this.nhun(ta) * 0.5] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, k = this.quay(ta), X = 512 + (372 - 512) * k
      p.nhinRot = 0; p.dat = 0
      p.dx += (X - m.x) / m.s; p.dy -= this.nhun(ta) / m.s; p.rot = 2 * S(this.di(ta) * 7) * muot((ta - 1.15) / 0.3)
      p.gx = 0.9 * Math.sign(k); p.gy = 0.2
      if (ta > 3.6 && ta < 5.4) p.mat = 'vui'
      if (ta > 6.3) p.mat = 'vui'
      const t = k > 0 ? 'P' : 'T', s = k > 0 ? 1 : -1
      buong(p, t, [s * 50, -52], muot((ta - 0.2) / 0.3), { k: 0.8 })
      buong(p, k > 0 ? 'T' : 'P', [-s * 34, -16], muot((ta - 0.2) / 0.3))
      p.chan = (i, [a, b]) => [a * 1.9 + 3 * S(this.di(ta) * 7 + i), b + 18 + 4 * Math.abs(i - 2)]
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tren = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), k = this.quay(ta), mx = (X) => 512 + (X - 512) * k, d = this.di(ta), nhun = this.nhun(ta), v = this.vuon(ta)
        let s = nen('#d3ecf2') + mien('M-20 700Q180 600 420 690T880 660T1044 690V900H-20Z', '#b6d196') + gach(884, '#e2c48f', '#b9975f')
        const troi = d * 230
        for (let i = 0; i < 4; i++) { const X = ((((i * 330 - troi * 0.35) % 1320) + 1320) % 1320) - 140; s += E(X, 150 + (i % 2) * 110, 84, 32, '#fffdf6') + E(X + 46, 130 + (i % 2) * 110, 48, 32, '#fffdf6') }
        for (let i = 0; i < 6; i++) { const X = ((((i * 220 - troi) % 1320) + 1320) % 1320) - 120; s += net(`M${f(X)} 884V800M${f(X + 70)} 884V800M${f(X - 24)} 824H${f(X + 94)}`, '#a8703c', 16); s += net(`M${f(X + 120)} 950l-14-30M${f(X + 120)} 950v-36M${f(X + 120)} 950l14-30`, '#7d9a55', 9) }
        // Lừa, vẽ theo hướng quay phải rồi lật cả con.
        let l = ''
        const chan = (hx, pha, mau) => { const a = d * 7 + pha, di = muot((ta - 1.15) / 0.3), fx = hx + 40 * S(a) * di, fy = 926 - 34 * Math.max(0, C(a)) * di, d0 = `M${hx} ${f(730 - nhun)}Q${f((hx + fx) / 2 + 10)} ${f((730 + fy) / 2)} ${f(fx)} ${f(fy - 14)}`; return net(d0, GIAY, 56) + net(d0, mau, 42) + hop(fx - 26, fy - 24, fx + 26, fy + 4, 9, '#4a4650') }
        l += chan(318, 0, LUA_D) + chan(556, PI, LUA_D)
        // Đuôi.
        const dv = 22 * S(ta * (ta < 1.15 ? 1.5 : 7))
        l += net(`M236 ${f(640 - nhun)}Q170 ${f(650 + dv)} ${f(160 + dv)} ${f(770 - nhun)}`, GIAY, 34) + net(`M236 ${f(640 - nhun)}Q170 ${f(650 + dv)} ${f(160 + dv)} ${f(770 - nhun)}`, LUA_M, 20) + E(160 + dv, 790 - nhun, 24, 34, LUA_D, `stroke="${GIAY}" stroke-width="6"`)
        l += E(420, 672 - nhun, 208, 118, LUA_M, `stroke="${GIAY}" stroke-width="10"`) + E(430, 730 - nhun, 136, 50, '#c6c5cd')
        l += chan(284, PI, LUA_M) + chan(520, 0, LUA_M)
        // Cổ, đầu.
        const dy = ta < 1.1 ? 26 : 0, HX = 680 + v, HY = 536 - nhun + dy * (1 - muot((ta - 1.0) / 0.2))
        const co = `M540 ${f(640 - nhun)}L${f(HX - 20)} ${f(HY + 6)}`
        l += net(co, GIAY, 128) + net(co, LUA_M, 112) + net(`M524 ${f(580 - nhun)}Q580 ${f(520 - nhun)} ${f(HX - 56)} ${f(HY - 60)}`, LUA_D, 30)
        const tai = muot((ta - 1.0) / 0.25), lac = 5 * S(ta * 9) * tai
        for (const [dx, g] of [[-44, -26], [16, 2]]) l += G(HX + dx, HY - 62, tron(-70, g, tai) + lac, 1, mien('M-24 0C-44-70-30-140 0-150C30-140 40-70 24 0Z', LUA_M, `stroke="${GIAY}" stroke-width="9" stroke-linejoin="round"`) + mien('M-10-14C-22-70-14-112 0-120C14-112 18-70 10-14Z', '#e7b7ad'))
        l += E(HX, HY, 96, 86, LUA_M, `stroke="${GIAY}" stroke-width="10"`) + G(HX + 86, HY + 40, 12, 1, E(0, 0, 70, 56, LUA_S, `stroke="${GIAY}" stroke-width="8"`) + E(34, -10, 9, 13, LUA_D) + net(ta > 1.2 && ta < 5.5 && v > 10 ? 'M-6 22Q24 50 52 16' : 'M0 28Q22 34 46 24', LUA_D, 9))
        const sang = ta > 1.05 && ta < 5.6
        if (ta < 1.05) l += E(HX + 24, HY - 16, 33, 36, '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + cham(HX + 28, HY - 8, 14, M.muc) + mien(`M${HX - 12} ${HY - 16}a36 39 0 0 1 72 0Z`, LUA_M) + net(`M${HX - 12} ${HY - 16}h72`, M.muc, 8)
        else l += E(HX + 24, HY - 16, 37, 42, '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + cham(HX + 34, HY - 10, sang ? 22 : 17, M.muc) + cham(HX + 27, HY - 20, sang ? 8 : 5, '#fffdf6')
        if (ta > 1.05 && ta < 2) l += lapLanh(HX + 24, HY - 100, 44 * xung(ta, 1.05, 1.9))
        s += G(512, 0, 0, k, `<g transform="translate(-512 0)">${l}</g>`, 1)
        sau(mo(h, s))
        // Cần, dây, cà rốt, vạch nét đứt.
        let o = ''
        const tay = m.raSan(the.muc, the.muc.tay[k > 0 ? 'P' : 'T'].c), ngon = [mx(896), 270 - nhun * 0.6], [cx0, cy] = this.rot(ta), cx = mx(cx0)
        const can = `M${f(tay[0] - 30 * k)} ${f(tay[1] + 14)}Q${f(mx(640))} ${f(250 - nhun)} ${f(ngon[0])} ${f(ngon[1])}`
        o += net(can, GIAY, 26) + net(can, '#a8703c', 16) + net(`M${f(ngon[0])} ${f(ngon[1])}L${f(cx)} ${f(cy - 104)}`, '#4a4650', 6)
        const la = (g) => G(0, -60, g, 1, mien('M-12 0C-30-28-22-52-10-58C2-44 6-22 4 0Z', '#5b8a4c', `stroke="${GIAY}" stroke-width="5"`))
        o += G(cx, cy, 5 * S(ta * 4), 1, la(-34) + la(4) + la(40) + mien('M-40-52C-44-72 44-72 40-52C32 10 14 56 0 72C-14 56-32 10-40-52Z', CAROT, `stroke="${GIAY}" stroke-width="9" stroke-linejoin="round"`) + net('M-28-10h16M14 14h12M-10 36h12', '#b8551a', 7) + doiMat(0, -38, 16, 10, ta > 1.4 && ta < 5.4 && v > 14 ? 'nham' : ta > 6.4 ? 'vui' : 'mo', -0.6 * Math.sign(k), 0) + net('M-9-12q9 8 18 0', M.muc, 6))
        if (ta > 1.5 && ta < 5.5) { const a = mx(680 + v + 156), b = cx - 48 * Math.sign(k), y = 576 - nhun + 4; o += mo(khoang(ta, 1.5, 5.5, 0.25), `<path d="M${f(a)} ${f(y)}L${f(b)} ${f(cy)}" stroke="${M.son}" stroke-width="12" stroke-linecap="round" stroke-dasharray="2 24" fill="none"/>`) }
        ve(mo(h, o))
        tren(mo(h, ta > 0.4 ? cuon(tay[0] - 6 * k, tay[1] + 4, 24, 18, k > 0 ? -1 : 1) : ''))
      }
    },
  }

  /* ================= 导: hướng dẫn viên rẽ đâu cả đoàn rẽ đó ================= */
  const BALO = ['#3f86b8', '#5b8a4c', '#8a5aa0', '#d0703a'], NON = ['#f1dfb4', '#eaa929', '#9cc6e6', '#f08a76']
  const MAYANH = hop(-19, -34, 19, -10, 5, '#4a5258', `stroke="${GIAY}" stroke-width="3"`) + cham(2, -22, 8, '#9cc6e6', `stroke="${M.muc}" stroke-width="3"`) + hop(-13, -40, -3, -34, 2, '#4a5258')
  BALO.forEach((mau, i) => {
    NHAN_VAT['khach44_' + i] = { ...NHAN_VAT.dukhach, ten: 'Mực du khách ' + (i + 1), mon: () => [...NHAN_VAT.dukhach.mon().map((o) => ({ ...o, ve: o.ve.replaceAll(M.lam, mau).replaceAll('#f1dfb4', NON[i]) })), { lop: 'truoc', thu: 2, goc: [0, -22], vien: 1, ve: MAYANH }] }
  })
  const DUONG = 'M110 946C300 990 700 966 812 852C904 716 690 662 470 640C240 616 116 540 178 428C262 322 520 372 690 340C830 310 896 268 930 214'
  CANH.导 = {
    lon: 1.72, dat: 946, D: 8.4,
    vai: {
      g: { ai: 'muctinh', x: 800, y: 860, them: ['aomau son', 'mieng -40:1 0 cuoi 3.0 cuoito 4.2 cuoi 6.4 o 7.3 cuoito 8.4'] },
      k0: { ai: 'khach44_0', x: 640, y: 950 }, k1: { ai: 'khach44_1', x: 470, y: 966 }, k2: { ai: 'khach44_2', x: 300, y: 970 }, k3: { ai: 'khach44_3', x: 130, y: 946 },
    },
    dien: [],
    q() { return DO_CANH.dt.doDuong(DUONG) },
    /** Quãng đường của người dẫn đầu. */
    s(ta) { const L = this.q().L; return moc(ta, [[0.5, 760], [3.0, L * 0.62], [4.2, L * 0.62], [6.1, L - 50], [9, L - 20]])[0] },
    /** Chỗ của cả đoàn: ai cũng đứng sau người trước đủ xa trên màn hình để không đè nhau, kể cả ở khúc cua. */
    hang(ta) {
      if (this.cu?.ta === ta) return this.cu.o
      const B = (this.B ??= (() => { const q = this.q(), A = []; for (let s = 0; s <= q.L + 4; s += 4) A.push(q.tai(s)); return A })())
      const tai = (u) => { const i = Math.floor(kep(u, 0, B.length - 2)), v = kep(u - i); return [tron(B[i][0], B[i + 1][0], v), tron(B[i][1], B[i + 1][1], v)] }
      let u = this.s(ta) / 4
      const o = [tai(u)]
      for (let n = 1; n < 5; n++) {
        const [X, Y] = o[n - 1], c = tron(0.72, 1.04, kep((Y - 214) / 732)), xa = (P) => Math.hypot((P[0] - X) / (150 * c), (P[1] - Y) / (192 * c))
        let i = Math.floor(u), truoc = 0, sau = xa(B[Math.max(0, i)])
        while (i > 0 && sau < 1) { truoc = sau; sau = xa(B[--i]) }
        u = Math.min(u, i + (sau > 1 && sau > truoc ? (sau - 1) / (sau - truoc) : 0))
        o.push(tai(u))
      }
      this.cu = { ta, o }
      return o
    },
    cho(i, ta) {
      let [X, Y] = this.hang(ta)[i]
      let lac = 0
      if (i === 4 && ta > 6.0) { lac = muot((ta - 6.15) / 0.6) * (1 - muot((ta - 7.35) / 0.55)); X += -20 * lac; Y += -190 * lac }
      return [X, Y, tron(0.72, 1.04, kep((Y - 214) / 732)), lac]
    },
    sua(the, ta, vai) {
      const dung = khoang(ta, 3.0, 4.3, 0.15)
      for (const [i, k] of ['g', 'k0', 'k1', 'k2', 'k3'].entries()) {
        const p = the[k], m = vai[k].m, [X, Y, c, lac] = this.cho(i, ta), [X2, Y2] = this.cho(i, ta + 0.08), di = kep(Math.hypot(X2 - X, Y2 - Y) / 14) * muot((ta - 0.4) / 0.2), ph = ta * 11 + i * 1.3
        m.s = (m.s0 ??= m.s) * c
        p.dx += (X - m.x) / m.s; p.dy += (Y - m.y) / m.s - 6 * Math.abs(S(ph)) * di
        p.rot = 4 * S(ph) * di; p.nhinRot = 0
        p.chan = (j, [a, b]) => [a + 5 * S(ph + j * PI) * di, b - 6 * Math.max(0, C(ph + j * PI)) * di]
        p.gx = kep((X2 - X) / 9, -0.9, 0.9); p.gy = kep((Y2 - Y) / 9, -0.7, 0.7)
        if (ta > 3.15 && ta < 4.25) { p.gx = kep((860 - X) / 200, -1, 1); p.gy = -0.6; if (i && ta > 3.55 && ta < 3.95) p.mat = 'vui' }
        if (i) { p.q += 0.07 * xung(ta, 3.55 + i * 0.07, 3.75 + i * 0.07); buong(p, 'P', [16, -22], dung, { k: 0.3 }); buong(p, 'T', [-16, -22], dung, { k: 0.3 }) }
        if (i === 4 && ta > 6.0) { if (lac > 0.5 && ta < 7.3) { p.gx = -0.8; p.gy = -0.6; p.mat = 'tron' } else if (ta > 7.3) { p.gx = 0.8; p.gy = 0.6; p.mat = 'chat' } }
      }
      // Người dẫn giơ cờ; dừng thì chỉ vào tượng; có khách lạc thì vẫy.
      const g = the.g, vay = muot((ta - 6.4) / 0.3), chi = khoang(ta, 3.0, 4.2, 0.2)
      buong(g, 'P', [tron(tron(34, 56, chi), 34 + 16 * S(ta * 13), vay), tron(tron(-96, -76, chi), -96, vay)], muot((ta - 0.2) / 0.3), { k: 0.8 })
      if (ta > 6.3) { g.gx = -0.9; g.gy = 0.5; if (ta < 7.4) g.mat = 'tron'; else g.mat = 'vui' }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.g.m
      return (ta, the, { hien }) => {
        const h = kep(hien), q = this.q()
        let s = nen('#b9d596')
        for (const [X, Y, k] of [[80, 120, 1], [240, 180, 0.8], [640, 140, 0.9], [330, 790, 1.1], [120, 760, 0.9], [960, 640, 1], [950, 980, 1.1], [520, 500, 0.8], [360, 250, 0.7]]) s += G(X, Y, 0, k, hop(-8, -6, 8, 34, 4, '#8d6a44') + E(0, -34, 50, 46, '#5b8a4c', `stroke="${GIAY}" stroke-width="6"`) + cham(-16, -44, 12, '#79a866'))
        s += net(DUONG, '#b9975f', 128) + net(DUONG, '#ecd9ab', 108)
        // Dấu chân đỏ.
        const toi1 = this.s(ta)
        if (ta > 0.6) for (let l = 760; l < toi1 - 20; l += 46) { const [X, Y] = q.tai(l), [a, b] = q.tai(l + 8), n = Math.hypot(a - X, b - Y) || 1, lech = (Math.round(l / 46) % 2 ? 1 : -1) * 16; s += E(X - ((b - Y) / n) * lech, Y + ((a - X) / n) * lech, 12, 9, M.son, 'opacity=".8"') }
        // Tượng cá trên bệ.
        const chop = khoang(ta, 3.05, 4.2, 0.2)
        s += G(874, 520, 0, 1 + 0.06 * xung(ta, 3.05, 3.4), hop(-78, 34, 78, 100, 8, '#8f8a80', vienGiay(8)) + hop(-96, 92, 96, 118, 8, '#6f6a62') + mien('M-70 0C-60-60 20-90 60-50L100-86L96 4L62-14C40 30-40 40-70 0Z', '#e0ae3c', `stroke="${GIAY}" stroke-width="9" stroke-linejoin="round"`) + cham(-34, -18, 11, '#fffdf6') + cham(-37, -18, 6, M.muc) + net('M-62 8q14 10 28 6', M.muc, 6) + net('M-10-44q14 22 0 46M20-46q14 22 0 46', '#b57c1f', 7))
        if (chop > 0) for (const [a, b] of [[788, 440], [962, 470], [930, 400]]) s += lapLanh(a, b, 30 * chop * (0.6 + 0.4 * S(ta * 9 + a)))
        sau(mo(h, s))
        let o = ''
        // Cờ đỏ trơn trên tay người dẫn.
        const [tx, ty] = m.raSan(the.g, the.g.tay.P.c), vay = muot((ta - 6.4) / 0.3), g = tron(4, 20 * S(ta * 13), vay) + khoang(ta, 3.0, 4.2, 0.2) * 42
        o += G(tx, ty, g, m.s / 1.75, net('M0 22V-112', GIAY, 18) + net('M0 22V-112', '#8d6a44', 10) + mien(`M4-112L${f(86 + 6 * S(ta * 12))}-88L4-60Z`, M.son, vienGiay(6)))
        if (ta > 0.3) o += cuon(tx - 3, ty + 4, 17, 13, -1)
        // Máy ảnh loé.
        for (let i = 1; i <= 4; i++) { const [X, Y, c] = this.cho(i, ta), t0 = 3.45 + i * 0.13; o += toe(X, Y - 46 * c, (ta - t0) / 0.3, { n: 8, r: 30, d: 44, w: 11, mau: '#fffdf6' }) }
        if (ta > 6.6 && ta < 7.3) { const [X, Y] = this.cho(4, ta); o += G(X + 70, Y - 170, 0, nay((ta - 6.6) / 0.25), cham(0, 0, 40, '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + so(0, 0, '?', 56, M.son)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 促: hai chót tua đẩy lưng, bạn chạy nhanh hẳn lên ================= */
  const DAT_R = 908
  const tocDo = (t) => moc(t, [[0.5, 90], [2.15, 90], [2.9, 330], [3.0, 340], [5.8, 760], [6.0, 760], [6.6, 0], [9, 0]])[0]
  const DUONG_R = (() => { const A = [0]; for (let i = 1; i <= 460; i++) A.push(A[i - 1] + tocDo(i * 0.02) * 0.02); return (t) => { const u = kep(t / 0.02, 0, 459), i = Math.floor(u); return tron(A[i], A[i + 1], u - i) } })()
  CANH.促 = {
    lon: 3.45, dat: DAT_R, D: 8,
    vai: {
      hlv: { ai: 'muctinh', x: 232, them: ['aomau tia', 'mieng -40:1 0 ngang 1.7 o 2.1 cuoi 2.3 rang 3.2 cuoito 5.9 o 6.3 ha 7.3 cuoi 8', 'mohoi 6.1 8'] },
      ban: { ai: 'muctinh', x: 690, them: ['aomau lam', 'mieng -40:1 0 ha 1.8 o 2.5 rang 3.4 cuoi 4.6 cuoito 8', 'mohoi 0.5 1.8'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const c = the.hlv, b = the.ban, mc = vai.hlv.m, mb = vai.ban.m, d = DUONG_R(ta), v = tocDo(ta) / 760
      for (const [p, m, i] of [[c, mc, 0], [b, mb, 1]]) {
        const ph = i && ta > 6 ? DUONG_R(6) / 34 + (ta - 6) * 24 : d / 34 + i * 1.4, chay = i && ta > 6 ? 1 : muot((ta - 0.4) / 0.2) * kep(tocDo(ta) / 60)
        p.nhinRot = 0; p.gx = 0.9
        p.dy -= (5 + 13 * (i && ta > 6 ? 1 : v)) * Math.abs(S(ph)) * chay
        p.rot = (3 + 13 * v) * chay
        p.chan = (j, [a, y]) => [a + (4 + 5 * v) * S(ph + j * PI * 0.8) * chay, y - (5 + 6 * v) * Math.max(0, C(ph + j * PI * 0.8)) * chay]
      }
      // Huấn luyện viên áp sát, đẩy lưng bạn.
      const sat = muot((ta - 2.05) / 0.25) * (1 - muot((ta - 3.0) / 0.35)), hut = muot((ta - 6.0) / 0.7)
      const Xc = tron(232, 388, sat) - 8 * hut
      c.dx += (Xc - mc.x) / mc.s
      c.q += 0.08 * xung(ta, 1.7, 1.9) - 0.05 * xung(ta, 1.9, 2.1)
      const day = muot((ta - 2.15) / 0.12) * (1 - muot((ta - 2.95) / 0.2)), nhoi = 16 * Math.abs(S((ta - 2.2) * 9))
      const Xb = 690 + 36 * day + 164 * muot((ta - 6.05) / 0.7) + 14 * S((ta - 3.2) * 1.4) * khoang(ta, 3.2, 6, 0.4)
      b.dx += (Xb - mb.x) / mb.s
      if (day > 0) { toi(mc, c, 'P', Xb - 108 + nhoi, DAT_R - 220, day, { k: 0.5 }); toi(mc, c, 'T', Xb - 114 + nhoi, DAT_R - 106, day, { k: 1 }); c.rot += 6 * day }
      // Bạn: chậm rì thì rũ xuống.
      const ru = 1 - muot((ta - 1.8) / 0.2)
      b.rot -= 7 * ru; b.q += 0.07 * ru
      if (ru > 0.5) { b.mat = 'ngu'; buong(b, 'T', [-30, -6], ru); buong(b, 'P', [34, -6], ru) }
      if (ta > 1.85 && ta < 2.6) { b.mat = 'tron'; b.gx = -0.9; b.dy -= 26 * xung(ta, 1.85, 2.2); b.q -= 0.08 * xung(ta, 1.85, 2.2) }
      if (ta > 3.6) b.mat = 'vui'
      if (ta > 6.4) { c.mat = 'chat'; c.rot = 9; c.q += 0.05 * S(ta * 11); c.dy += 0; buong(c, 'T', [-32, -8], muot((ta - 6.4) / 0.3)); buong(c, 'P', [34, -8], muot((ta - 6.4) / 0.3)) }
      if (ta > 7.3) { c.mat = 'vui'; c.rot = 4 }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mc = x.vai.hlv.m, mb = x.vai.ban.m
      return (ta, the, { hien }) => {
        const h = kep(hien), d = DUONG_R(ta), v = tocDo(ta) / 760
        let s = nen('#cfe8f0') + gach(850, '#d98f62', '#a9603c') + net(`M-20 940H1044`, '#fffdf6', 10)
        for (let i = 0; i < 4; i++) { const X = ((((i * 330 - d * 0.22) % 1320) + 1320) % 1320) - 140; s += E(X, 320 + (i % 2) * 90, 84, 30, '#fffdf6') + E(X + 46, 300 + (i % 2) * 90, 46, 30, '#fffdf6') }
        for (let i = 0; i < 4; i++) { const X = ((((i * 330 - d * 0.5) % 1320) + 1320) % 1320) - 130; s += hop(X - 8, 780, X + 8, 850, 4, '#8d6a44') + E(X, 758, 46, 56, '#5b8a4c') }
        for (let i = 0; i < 6; i++) { const X = ((((i * 220 - d) % 1320) + 1320) % 1320) - 130, dai = 50 + 110 * v; s += net(`M${f(X)} 890h${f(dai)}M${f(X + 110)} 990h${f(dai)}`, '#fffdf6', 13) }
        // Đồng hồ tốc độ.
        const cx = 512, cy = 232, cung = (a, b, R, mau, w) => { const P = (g) => `${f(cx + C((g * PI) / 180) * R)} ${f(cy + S((g * PI) / 180) * R)}`; return `<path d="M${P(a)}A${R} ${R} 0 0 1 ${P(b)}" fill="none" stroke="${mau}" stroke-width="${w}"/>` }
        s += mien(`M${cx - 172} ${cy + 26}V${cy}A172 172 0 0 1 ${cx + 172} ${cy}V${cy + 26}Z`, '#fffdf6', `stroke="#4a5258" stroke-width="15" stroke-linejoin="round"`) + cung(182, 232, 126, '#4f9a55', 42) + cung(232, 306, 126, '#f3bf3f', 42) + cung(306, 358, 126, M.son, 42)
        const g = ((188 + 158 * kep(v) + (v > 0.6 ? 3 * S(ta * 30) : 0)) * PI) / 180
        s += net(`M${cx} ${cy}L${f(cx + C(g) * 138)} ${f(cy + S(g) * 138)}`, M.muc, 18) + cham(cx, cy, 26, M.muc) + cham(cx, cy, 9, '#8f9592')
        const xb = mb.x + the.ban.dx * mb.s
        if (v > 0.3 && ta < 6.2) s += vetGio(20, 520, 300, 320, ta, (v - 0.3) * 1.6, { n: 6, mau: '#fffdf6', day: 14 })
        if (ta > 6.05 && ta < 7.2) { s += vetGio(xb - 380, 600, 260, 240, ta, khoang(ta, 6.05, 7.2, 0.2), { n: 5, day: 14 }); for (let i = 0; i < 4; i++) s += khoi(600 + 60 * i, 880, (ta - 6.05 - i * 0.1) / 0.8, 80, '#f0c9a8') }
        if (ta > 2.15 && ta < 3.4) for (let i = 0; i < 3; i++) s += khoi(360 + 100 * i, 890, ((ta - 2.15) * 1.8 + i / 3) % 1, 64, '#f0c9a8')
        sau(mo(h, s))
        let o = ''
        const p = the.hlv, P = (a, b) => mc.raSan(p, [a, b])
        // Mũ đỏ và còi.
        const [mx, my] = P(0, -103), goc1 = p.rot
        o += G(mx, my, goc1, mc.s / 2.7, mien('M-70 8C-70-56 62-60 70 6Q0-10-70 8Z', M.son, vienGiay(8)) + mien('M40-2Q112-8 122 22Q76 8 40 12Z', '#9a2d22', vienGiay(6)) + cham(-2, -38, 10, '#fffdf6'))
        const coi = khoang(ta, 1.5, 2.15, 0.12)
        if (coi > 0) { const [a, b] = P(17, -36); o += mo(coi, G(a, b, 12, 1, hop(-6, -13, 40, 13, 8, '#b4bfc1', `stroke="${M.muc}" stroke-width="5"`) + cham(36, 4, 21, '#b4bfc1', `stroke="${M.muc}" stroke-width="5"`) + cham(36, 4, 8, '#4a5258'))) }
        for (const [i, t0] of [1.75, 1.92].entries()) { const u = (ta - t0) / 0.35; if (u > 0 && u < 1) { const [a, b] = P(36, -44); for (const g1 of [-45, -10, 25]) { const r = 36 + 80 * u + i * 8, c = C((g1 * PI) / 180), s1 = S((g1 * PI) / 180); o += mo(1 - u * u, net(`M${f(a + c * r)} ${f(b + s1 * r)}l${f(c * 34)} ${f(s1 * 34)}`, '#c8453a', 13)) } } }
        for (const t0 of [2.25, 2.62]) o += toe(xb - 106, DAT_R - 170, (ta - t0) / 0.3, { n: 8, r: 30, d: 55, w: 14, mau: '#fffdf6', g0: 90, g1: 270 })
        // Bạn thè lưỡi vì mệt.
        if (ta > 0.6 && ta < 1.8) { const [a, b] = mb.raSan(the.ban, [2, -32]); o += G(a, b, 4 * S(ta * 8), 1, mien('M-16-6C-18 30 18 30 16-6Z', '#e8707a', `stroke="#a8404a" stroke-width="5" stroke-linejoin="round"`) + net('M0 0v18', '#a8404a', 4)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 启: cửa đá nâng lên, ánh vàng tràn ra ================= */
  NHAN_VAT.cuada44 = vat('Cửa đá tròn', 120, 120, 'M0-120C33-120 60-93 60-60C60-27 33 0 0 0C-33 0-60-27-60-60C-60-93-33-120 0-120Z', { x: 19, y: -70, to: 2.5 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -60], ve: `<circle cx="0" cy="-60" r="52" fill="none" stroke="#7b766b" stroke-width="3.4"/><circle cx="0" cy="-60" r="44" fill="none" stroke="#c9c4b6" stroke-width="1.6"/>` + Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * PI * 2; return cham(f(48 * C(a)), f(-60 + 48 * S(a)), 2.6, '#7b766b') }).join('') + vach('M-20-34q-14 0-14-12q0-9 9-9q7 0 7 7M20-34q14 0 14-12q0-9-9-9q-7 0-7 7M-14-96q14 12 28 0M-8-104q8 6 16 0M-13-31q13 12 26 0', '#7b766b', 3.2) },
  ], { mau: { mau: '#aaa595', do: '#aaa595' }, mauMat: M.muc })
  const CUA_R = 358, CUA_Y = 858
  CANH.启 = {
    lon: 3, dat: CUA_Y, D: 8,
    vai: { cua: { ai: 'cuada44', x: 512, lon: 1.99 }, muc: { ai: 'muctinh', x: 512, y: 944, lon: 0.62, them: ['mieng -40:1 0 ngang 1.4 o 2.6 cuoi 4.6 o 5.4 cuoito 8'] } },
    dien: [],
    mo(ta) { return muot((ta - 1.65) / 2.7) },
    sua(the, ta, vai) {
      const c = the.cua, p = the.muc, m = vai.muc.m, mc = vai.cua.m, u = this.mo(ta), r = khoang(ta, 1.35, 1.9, 0.1)
      c.nhinRot = 0; c.dat = 0; c.q = 0
      c.dx = (7 * S(ta * 63) * (r + 0.3 * khoang(ta, 1.9, 4.3, 0.2))) / mc.s; c.dy = (-232 * u) / mc.s
      c.mat = ta < 4.4 ? 'ngu' : 'vui'; c.gx = 0; c.gy = 0
      p.nhinRot = 0; p.gx = 0; p.gy = ta < 4.6 ? -0.9 : -0.4
      if (ta > 1.4 && ta < 2.2) p.mat = 'tron'
      p.dy -= 5 * xung(ta, 1.4, 1.65)
      // Đưa tua che ngang trên mắt cho đỡ chói.
      const che = khoang(ta, 4.7, 6.1, 0.3)
      if (che > 0) { buong(p, 'P', [-4, -82], che, { k: 1.25 }); if (ta > 5.2) p.mat = 'vui' }
      const vao = muot((ta - 6.1) / 1.7)
      if (ta > 6.1) { p.mat = ta > 6.9 ? 'vui' : 'cham'; m.s = (m.s0 ??= m.s) * tron(1, 0.8, vao); const ph = ta * 9; p.dy += (-96 * vao) / m.s - 5 * Math.abs(S(ph)) * (1 - muot((ta - 7.6) / 0.3)); p.chan = (j, [a, b]) => [a + 4 * S(ph + j * PI), b - 4 * Math.max(0, C(ph + j * PI))] } else if (m.s0) m.s = m.s0
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), u = this.mo(ta), cy = CUA_Y - CUA_R
        const mau = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('')
        const loang = muot((ta - 3.0) / 2.2)
        let s = nen(mau('#4a4956', '#f2bd5c', loang))
        for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) s += hop(i * 200 - 60 - (j % 2) * 100 + 8, j * 140 + 30, i * 200 - 60 - (j % 2) * 100 + 192, j * 140 + 160, 10, mau('#5a5966', '#e3a945', loang))
        // Hốc cửa: càng nâng cao ánh vàng càng rõ.
        s += cham(512, cy, CUA_R + 26, '#35333d') + cham(512, cy, CUA_R, mau('#2b2933', '#ffd86b', muot(u * 2.2))) + cham(512, cy + 120, 190 * u, '#ffedb0')
        s += gach(CUA_Y, mau('#3d3b45', '#c98a3c', loang), mau('#2b2933', '#8d5a2e', loang))
        if (u > 0.01) {
          const xa = muot((ta - 1.8) / 2.6), W = 200 + 620 * xa, Y = CUA_Y + 190 * xa
          s += mien(`M${f(512 - 320 * Math.min(1, u * 2.4))} ${CUA_Y}H${f(512 + 320 * Math.min(1, u * 2.4))}L${f(512 + W)} ${f(Y)}H${f(512 - W)}Z`, '#ffd86b') + mien(`M400 ${CUA_Y}H624L${f(512 + W * 0.5)} ${f(Y)}H${f(512 - W * 0.5)}Z`, '#ffe89c')
          for (let i = 0; i < 9; i++) { const k = (ta * 0.5 + i / 9) % 1; s += lapLanh(180 + ((i * 213) % 660), 940 - 480 * k, 26 * S(k * PI) * muot((ta - 3) / 1), '#fff3c4') }
          // Bóng mực đổ dài về phía trước.
          const [fx, fy] = m.raSan(the.muc, [0, 0]); s += mien(`M${f(fx - 70)} ${f(fy - 6)}L${f(fx + 70)} ${f(fy - 6)}L${f(fx + 130)} 1050H${f(fx - 130)}Z`, '#6e4520', `opacity="${r2(0.45 * loang)}"`)
        }
        sau(mo(h, s))
        let o = ''
        // Vòm tường trên che phần cửa đi lên.
        const vom = `M-20-20H1044V190H${512 + 270}Q512 30 ${512 - 270} 190H-20Z`
        o += mien(vom, mau('#55535f', '#d99a3c', loang)) + net(`M-20 190H${512 - 270}Q512 30 ${512 + 270} 190H1044`, '#35333d', 18) + net('M100 20V190M300 20V100M724 20V100M924 20V190M-20 100H190M834 100H1044', '#35333d', 9)
        // Bụi rơi.
        for (let i = 0; i < 16; i++) { const t0 = 1.35 + (i % 8) * 0.14, k = (ta - t0) / 0.8; if (k > 0 && k < 1) { const X = i % 2 ? 180 + ((i * 41) % 190) : 660 + ((i * 53) % 190); o += cham(f(X + 10 * S(i)), f(150 + ((i * 29) % 90) + 420 * k * k), 9 + (i % 3) * 6, '#8f8a7c', `opacity="${r2(1 - k * k)}"`) } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 创: ráp phế liệu thành một con vật chưa từng thấy ================= */
  const vien1 = (w = 9) => `stroke="${GIAY}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke"`
  const LON = hop(-118, -140, 118, 140, 22, '#d8462f', vien1(11)) + hop(-124, -150, 124, -112, 14, '#b4bfc1', vien1()) + hop(-124, 112, 124, 150, 14, '#b4bfc1', vien1()) + mien('M-118 30Q0-6 118 30V74Q0 38-118 74Z', '#f3bf3f')
  const LOXO = (() => { let d = 'M0 0'; for (let i = 0; i < 6; i++) d += `Q${i % 2 ? -54 : 54} ${i * 26 + 4} 0 ${(i + 1) * 26}`; return net(d, GIAY, 30) + net(d, '#5f6b73', 18) + hop(-42, 148, 42, 176, 12, '#5f6b73', vien1(7)) })()
  const NAP = (mau) => { let d = []; for (let i = 0; i < 24; i++) { const a = (i / 24) * PI * 2, r = i % 2 ? 58 : 70; d.push([C(a) * r, S(a) * r, 5]) } return mien(goc(d), mau, vien1()) + cham(0, 0, 40, '#fffdf6', 'opacity=".85"') + cham(0, 0, 22, mau) }
  const BANCHAI = hop(0, -22, 196, 22, 22, '#2f9a9a', vien1()) + hop(130, -74, 214, -18, 10, '#fffdf6', `stroke="#5f6b73" stroke-width="6"`) + net('M148-70V-22M166-70V-22M184-70V-22M200-70V-22', '#9cc6e6', 6)
  const OC = hop(-13, -20, 13, 66, 6, '#8d999c', vien1(7)) + net('M-13 2l26-10M-13 24l26-10M-13 46l26-10', '#4a5258', 7) + hop(-38, -52, 38, -16, 12, '#b4bfc1', vien1(7)) + net('M-16-34H16', '#4a5258', 9)
  /* [hình, chỗ trong đống [x, y, góc], chỗ trên con vật [x, y, góc], giây bay] */
  const MON = [
    [LON, [452, 872, 92], [636, 586, 0], 1.8],
    [LOXO, [318, 916, -80], [574, 732, 0], 2.3],
    [LOXO, [610, 930, 84], [700, 732, 0], 2.7],
    [NAP('#3f86b8'), [330, 938, 10], [530, 440, -10], 3.1],
    [NAP('#eaa929'), [560, 944, 30], [744, 440, 14], 3.45],
    [BANCHAI, [620, 958, -6], [738, 676, -34], 3.8],
    [OC, [380, 902, 74], [636, 382, 0], 4.2],
  ]
  CANH.创 = {
    lon: 2.85, dat: 946, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 188, them: ['mieng -40:1 0 ngang 0.8 o 1.5 cuoi 1.8 rang 4.2 o 5.0 cuoito 8.4'] } },
    dien: [],
    nhay(ta) { const k = muot((ta - 5.0) / 0.3) * (1 - muot((ta - 8.0) / 0.3)), ph = (ta - 5) * PI * 2.2; return { k, ph, rot: 9 * S(ph) * k, len: 62 * Math.abs(S(ph)) * k, nen: 1 - 0.22 * Math.max(0, C(ph * 2)) * k } },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, n = this.nhay(ta)
      p.nhinRot = 0; p.gx = 0.9; p.gy = 0.1
      // Nhặt lên ngắm.
      const ngam = khoang(ta, 0.5, 1.6, 0.25)
      if (ngam > 0) { buong(p, 'P', [50, -44], ngam, { k: 0.8 }); p.gx = 0.9; p.gy = tron(0.7, -0.2, muot((ta - 0.75) / 0.3)); p.rot += 5 * ngam }
      MON.forEach(([, , [X, Y], t0]) => {
        const k = khoang(ta, t0 - 0.12, t0 + 0.34, 0.1)
        if (k <= 0) return
        const u = muot((ta - t0) / 0.34)
        buong(p, 'P', [44 + 14 * u, -30 - 70 * u], k, { k: 0.7 }); p.gy = (Y - 700) / 280; p.q += 0.05 * xung(ta, t0 + 0.28, t0 + 0.45)
      })
      if (ta > 4.3 && ta < 4.95) { p.mat = 'tron'; p.q += 0.06; p.gy = -0.2 }
      if (n.k > 0) {
        p.mat = 'vui'; p.rot = -12 * S(n.ph) * n.k; p.dy -= (30 * Math.abs(S(n.ph)) * n.k) / m.s
        buong(p, 'T', [-48, -76 - 22 * S(n.ph)], n.k, { k: 0.9 }); buong(p, 'P', [48, -76 + 22 * S(n.ph)], n.k, { k: 0.9 })
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), n = this.nhay(ta)
        let s = nen('#f1e3c6') + gach(946, '#cfae7c', '#9a7d52')
        s += E(636, 948, 210 * muot((ta - 2.4) / 0.5), 22, '#b99a68')
        const sang = muot((ta - 4.6) / 0.3)
        if (sang > 0) { for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2 + ta * 0.4, r = 330; s += mo(sang * (1 - 0.6 * muot((ta - 5.4) / 0.6)), net(`M${f(636 + C(a) * r)} ${f(590 + S(a) * r)}l${f(C(a) * 66)} ${f(S(a) * 66)}`, '#eaa929', 18)) } for (const [a, b, t0] of [[380, 300, 4.65], [920, 330, 4.9], [950, 780, 5.6], [360, 720, 6.3], [880, 260, 7.0]]) s += lapLanh(a, b, 46 * xung(ta, t0, t0 + 0.7)) }
        sau(mo(h, s))
        let o = ''
        const chan = 176 * n.nen, thanY = 176 - chan
        const lay = (i, truoc) => {
          const [hinh, A, B, t0] = MON[i]
          const u = muot((ta - t0) / 0.34)
          if (i === 0 && ta > 0.55 && ta < t0) { const g = muot((ta - 0.6) / 0.3) * (1 - muot((ta - 1.5) / 0.25)), [tx, ty] = m.raSan(the.muc, the.muc.tay.P.c); return G(tron(A[0], tx + 66, g), tron(A[1], ty - 40, g), tron(A[2], 16 * S(ta * 6), g), tron(0.62, 0.5, g), hinh) }
          if (u <= 0) return G(A[0], A[1], A[2], 0.62, hinh)
          return G(tron(A[0], B[0], u), tron(A[1], B[1], u) - 220 * S(u * PI), tron(A[2], B[2] + (A[2] > 0 ? 0 : 0), u), tron(0.62, 1, u) * (1 + 0.1 * xung(ta, t0 + 0.34, t0 + 0.55)), hinh)
        }
        // Đã ráp xong thì cả con nhảy quanh chân.
        const xong = (i) => ta >= MON[i][3] + 0.34
        let con = ''
        const vay = 24 * S(ta * 14) * n.k
        // Chân lò xo.
        for (const i of [1, 2]) if (xong(i)) con += G(MON[i][2][0], MON[i][2][1] + thanY, (i === 1 ? 1 : -1) * 8 * S(n.ph) * n.k, 1, LOXO, n.nen)
        const dich = (i, them = 0) => G(MON[i][2][0], MON[i][2][1] + thanY, MON[i][2][2] + them, 1 + 0.1 * xung(ta, MON[i][3] + 0.34, MON[i][3] + 0.55), MON[i][0])
        if (xong(5)) con += dich(5, vay)
        if (xong(3)) con += dich(3, -14 * S(n.ph * 2) * n.k)
        if (xong(4)) con += dich(4, 14 * S(n.ph * 2) * n.k)
        if (xong(6)) con += dich(6, 30 * S(n.ph * 2) * n.k)
        if (xong(0)) con += dich(0)
        // Mặt: nhắm, mở mắt, cười.
        if (xong(0)) con += G(636, 560 + thanY, 0, 1, ta < 4.6 ? doiMat(0, -26, 46, 24, 'ngu') : doiMat(0, -26, 46, 27 * nay((ta - 4.6) / 0.3) || 1, ta > 5.6 && ta < 7.4 ? 'vui' : 'mo', -0.5 * (ta < 5.2 ? 1 : 0), 0) + (ta > 4.75 ? mien('M-36 22Q0 72 36 22Z', '#6e1f18', `stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"`) : ''))
        o += G(636, 908, n.rot, 1, `<g transform="translate(-636 -908)">${con}</g>`).replace('translate(636.0 908.0)', `translate(636 ${f(908 - n.len)})`)
        // Món còn trong đống hoặc đang bay.
        for (let i = 0; i < MON.length; i++) if (!xong(i)) o += lay(i)
        for (const [, , B, t0] of MON) o += toe(B[0], B[1], (ta - t0 - 0.32) / 0.35, { n: 9, r: 80, d: 66, w: 15, mau: '#eaa929' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 产: gà đẻ từng quả lăn xuống rổ ================= */
  const TRUNG_D = 'M0-58C28-58 46-18 46 8C46 38 25 56 0 56C-25 56-46 38-46 8C-46-18-28-58 0-58Z'
  const DE = [1.1, 2.0, 2.75, 3.4, 4.0], O_TR = [[672, 812], [778, 820], [884, 812], [722, 718], [832, 716]]
  const trung = (i) => mien(TRUNG_D, i % 2 ? '#d99a5e' : '#fff6df', `stroke="${i % 2 ? '#8d5a2e' : '#b58a4a'}" stroke-width="7"`) + E(-16, -24, 9, 15, '#fffdf6', 'opacity=".8"')
  CANH.产 = {
    lon: 3.7, dat: 742, D: 8,
    vai: { ga: { ai: 'gamaiphai', x: 262 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.ga, m = vai.ga.m
      p.nhinRot = 0
      const ran = khoang(ta, 0.65, 1.05, 0.12)
      p.q += 0.13 * ran + 0.012 * S(ta * 40) * ran
      DE.forEach((t0, i) => { p.q += 0.14 * khoang(ta, t0 - 0.22, t0, 0.08) - 0.08 * xung(ta, t0, t0 + 0.3); p.dy -= (38 * xung(ta, t0, t0 + 0.3)) / m.s })
      p.mat = ran > 0.4 ? 'chat' : DE.some((t) => ta > t - 0.2 && ta < t) ? 'chat' : DE.some((t) => ta > t && ta < t + 0.3) ? 'tron' : ta > 5.6 ? 'vui' : 'cham'
      p.gx = ta > 1.3 ? 0.25 : 0; p.gy = ta > 1.3 ? 0.4 : 0
      const phe = khoang(ta, 5.9, 7.8, 0.2)
      p.rot = -7 * phe + 4 * S(ta * 11) * phe; p.q -= 0.04 * phe * Math.abs(S(ta * 11))
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.ga.m
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#d9ecf1') + gach(924, '#c9a878', '#9a7d52')
        for (let i = 0; i < 6; i++) s += hop(i * 190 - 20, 520, i * 190 + 30, 930, 8, '#e3c9a0')
        s += hop(-20, 580, 1044, 620, 0, '#e3c9a0')
        // Đống rơm kê cao cho gà.
        s += hop(60, 752, 470, 932, 44, '#d8a94e', vienGiay(9)) + net('M100 800h110M250 850h150M110 894h90M300 790h120M330 900h100M180 830h60', '#a97a32', 11)
        // Máng gỗ xuống rổ.
        const mang = 'M392 748L640 830'
        s += net(mang, GIAY, 66) + net(mang, '#a8703c', 50) + net('M392 730L640 812', '#7d4f28', 10) + net('M430 770V930M590 822V930', '#7d4f28', 20)
        // Lòng rổ.
        s += E(778, 838, 190, 34, '#8d5a2e')
        sau(mo(h, s))
        let o = ''
        // Ổ rơm ôm chân gà.
        const rom = (X, Y, a) => { let d1 = '', d2 = ''; for (let i = 0; i < 22; i++) { const u = (i + 0.5) / 22, X0 = X - a + 2 * a * u, Y0 = Y + 24 * S(u * PI) + ((i * 7) % 5) * 7 - 14, d = `M${f(X0 - 36)} ${f(Y0 + (i % 3) * 8 - 8)}l${60 + ((i * 11) % 4) * 8} ${((i % 3) - 1) * 14}`; if (i % 2) d1 += d; else d2 += d } return mien(`M${X - a} ${Y - 10}C${X - a} ${Y + 66} ${X + a} ${Y + 66} ${X + a} ${Y - 10}C${X + a * 0.5} ${Y + 20} ${X - a * 0.5} ${Y + 20} ${X - a} ${Y - 10}Z`, '#cf9f48', vienGiay(8)) + net(d1, '#f0ca72', 9) + net(d2, '#a97a32', 8) }
        o += rom(250, 744, 196)
        // Trứng.
        let trong = '', ngoai = ''
        DE.forEach((t0, i) => {
          const u = ta - t0
          if (u <= 0) return
          let X, Y, g = 0, k = 1
          const [ox, oy] = O_TR[i]
          if (u < 0.45) { const a = u / 0.45; X = tron(400, 628, a * a); Y = tron(700, 776, a * a) - 30 * S(kep(a * 3) * PI) * (1 - a); g = 540 * a * a; k = 0.55 + 0.35 * nay(a * 3) }
          else if (u < 0.72) { const a = (u - 0.45) / 0.27; X = tron(628, ox, a); Y = tron(776, oy, a * a) - 130 * S(a * PI); g = tron(540, 720, a); k = tron(0.9, 1, a) }
          else { X = ox; Y = oy; g = 0 }
          const ep = xung(ta, t0 + 0.72, t0 + 0.9)
          let q = G(X, Y + 8 * ep, g, 1.14 * k * (1 + 0.08 * ep), trung(i), 1.14 * k * (1 - 0.1 * ep))
          // Quả cuối mở mắt nhìn quanh.
          if (i === 4 && ta > 5.4) q = G(X, Y - 26 * xung(ta, 5.4, 5.8), 5 * S(ta * 5) * muot((ta - 5.8) / 0.3), 1.2, trung(i) + doiMat(0, -4, 17, 11 * nay((ta - 5.45) / 0.3) || 1, ta > 7.2 ? 'vui' : 'mo', S((ta - 5.6) * 3.6), -0.2) + (ta > 5.7 ? net('M-10 20q10 10 20 0', M.muc, 6) : ''))
          if (u < 0.72 || i > 2) ngoai += q; else trong += q
        })
        o += trong + ngoai.replace(/^$/, '')
        // Thân rổ che nửa dưới hàng trứng đầu.
        o += mien('M584 850Q778 892 972 850L934 958Q778 990 622 958Z', '#b9813f', `stroke="${GIAY}" stroke-width="10" stroke-linejoin="round"`) + net('M598 884Q778 920 958 884M610 920Q778 952 946 920', '#8d5a2e', 11) + net('M660 872l-6 90M718 882l-2 92M838 882l2 92M896 872l8 90', '#8d5a2e', 9) + net('M584 850Q778 892 972 850', '#7d4f28', 22)
        // Số đếm trên rổ.
        const n = DE.filter((t) => ta > t + 0.72).length
        if (n > 0) { const t0 = DE[n - 1] + 0.72; o += G(778, 932, 0, 1 + 0.25 * xung(ta, t0, t0 + 0.3), cham(0, 0, 56, '#fffdf6', `stroke="${M.muc}" stroke-width="8"`) + so(0, 0, n, 76, M.son)) }
        // Cục tác: tia âm thanh trên mỏ.
        for (const t0 of DE) { const u = (ta - t0) / 0.45; if (u > 0 && u < 1) { const [a, b] = m.raSan(the.ga, [50, -84]); for (const g1 of [-70, -38, -6]) { const r = 36 + 56 * u, c = C((g1 * PI) / 180), s1 = S((g1 * PI) / 180); o += mo(1 - u * u, net(`M${f(a + c * r)} ${f(b + s1 * r)}l${f(c * 40)} ${f(s1 * 40)}`, '#c8453a', 14)) } } o += toe(400, 736, (ta - t0) / 0.3, { n: 7, r: 30, d: 44, w: 12, mau: '#a97a32', g0: -110, g1: 80 }) }
        if (ta > 4.8) for (const [a, b, t0] of [[620, 700, 4.8], [940, 720, 5.1], [780, 640, 5.0]]) o += lapLanh(a, b, 36 * xung(ta, t0, t0 + 0.8))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 育: ba chặng đường, con lớn dần bên mẹ ================= */
  const BUOC_K = 1100, DAT_Y = 912, CAO_CON = [168, 240, 318]
  CANH.育 = {
    lon: 3.6, dat: DAT_Y, D: 8.8,
    vai: { me: { ai: 'me', x: 316 }, con: { ai: 'muctinh', x: 612, lon: 0.419, them: ['mieng -40:1 0 cuoi 0.8 o 1.3 cuoito 2.4 cuoi 3.6 o 4.0 cuoito 6.6 cuoi 8.8'] } },
    dien: [],
    canh(ta) { return muot((ta - 2.2) / 0.55) + muot((ta - 4.4) / 0.55) },
    cao(ta) { return tron(tron(CAO_CON[0], CAO_CON[1], muot((ta - 2.2) / 0.55)), CAO_CON[2], muot((ta - 4.4) / 0.55)) },
    sua(the, ta, vai) {
      const me = the.me, c = the.con, mm = vai.me.m, m = vai.con.m, dich = khoang(ta, 2.15, 2.8, 0.1) + khoang(ta, 4.35, 5.0, 0.1), ph = ta * 10
      me.nhinRot = 0; c.nhinRot = 0
      m.s = (m.s0 ??= m.s) * (this.cao(ta) / CAO_CON[0])
      me.gx = 0.9; me.gy = 0.5; c.gx = -0.8; c.gy = -0.6
      if (dich > 0.2) { for (const [p, i] of [[me, 0], [c, 1]]) { p.dy -= 5 * Math.abs(S(ph + i)) * dich; p.chan = (j, [a, b]) => [a + 5 * S(ph + j * PI) * dich, b - 5 * Math.max(0, C(ph + j * PI)) * dich]; p.gx = 0.9; p.gy = 0 } }
      // Chặng 1: chập chững, mẹ dắt.
      const c1 = 1 - muot((ta - 2.1) / 0.25)
      if (c1 > 0) {
        const lao = S((ta - 0.4) * 5.2), X = 590 + 40 * muot((ta - 0.4) / 1.7)
        c.dx += ((X - m.x) / m.s) * c1; c.rot = 11 * lao * c1; c.q += 0.05 * Math.abs(C((ta - 0.4) * 5.2)) * c1
        if (dich <= 0.2) c.chan = (j, [a, b]) => [a + 4 * S((ta - 0.4) * 10.4 + j * PI), b - 5 * Math.max(0, C((ta - 0.4) * 10.4 + j * PI))]
        const hx = X - 78 + 8 * lao, hy = DAT_Y - 90
        toi(mm, me, 'P', hx, hy, c1, { k: 0.5 }); toi(m, c, 'T', hx + 6, hy, c1, { k: 0.6 })
        if (ta > 1.3) c.mat = 'vui'
      }
      // Chặng 2: hai mẹ con đọc sách.
      const c2 = khoang(ta, 2.65, 4.45, 0.2)
      if (c2 > 0) {
        c.dx += (50 * c2) / m.s
        me.rot += 7 * c2; c.rot -= 6 * c2; me.gy = 0.9; me.gx = 0.8; c.gx = -0.8; c.gy = 0.7
        toi(mm, me, 'P', 406, DAT_Y - 92, c2, { k: 0.6 }); toi(m, c, 'T', 592, DAT_Y - 78, c2, { k: 0.8 })
        if (ta > 3.5) { c.mat = 'vui'; c.q += 0.04 * xung(ta, 3.5, 3.9) }
      }
      // Chặng 3: đeo cặp đi học; ngoái lại vẫy.
      const c3 = muot((ta - 4.75) / 0.2)
      if (c3 > 0) {
        const X = tron(612, 786, muot((ta - 4.9) / 1.7)), di = khoang(ta, 4.9, 6.6, 0.2)
        c.dx += ((X - m.x) / m.s) * c3; c.dy -= 6 * Math.abs(S(ph)) * di
        if (di > 0.2) c.chan = (j, [a, b]) => [a + 5 * S(ph + j * PI), b - 6 * Math.max(0, C(ph + j * PI))]
        c.gx = 0.9; c.gy = 0
        const lai = muot((ta - 6.6) / 0.25)
        if (lai > 0) { c.gx = tron(0.9, -0.95, lai); c.gy = 0; c.mat = 'vui'; buong(c, 'T', [-44 - 12 * S(ta * 12), -98], lai, { k: 0.9 }) }
        const vay = khoang(ta, 5.2, 7.0, 0.3)
        buong(me, 'P', [52 + 8 * S(ta * 9), -92], vay, { k: 0.9 })
        const cham1 = muot((ta - 7.05) / 0.35)
        if (cham1 > 0) { toi(mm, me, 'P', 316 + 92, DAT_Y - 232 - 12 * S((ta - 7.4) * 8) * muot((ta - 7.4) / 0.2), cham1, { k: 1.2 }); me.mat = 'vui'; me.rot += 3 * S(ta * 4) }
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mm = x.vai.me.m, m = x.vai.con.m
      return (ta, the, { hien }) => {
        const h = kep(hien), k = this.canh(ta), troi = k * BUOC_K
        let s = nen('#d6ebf0') + gach(DAT_Y - 36, '#e2c48f', '#b9975f') + net(`M-20 ${DAT_Y + 70}H1044`, '#fffdf6', 10)
        for (let i = 0; i < 16; i++) { const X = i * 240 - troi; if (X > -100 && X < 1140) s += net(`M${f(X)} ${DAT_Y + 30}h80`, '#fffdf6', 12) }
        for (let i = 0; i < 10; i++) { const X = i * 420 + 90 - troi * 0.5; if (X > -200 && X < 1220) s += E(X, 170 + (i % 2) * 90, 84, 30, '#fffdf6') + E(X + 46, 150 + (i % 2) * 90, 46, 30, '#fffdf6') }
        const nha = (X, Y, k1, tuong, mai) => G(X, Y, 0, k1, hop(-110, -170, 110, 0, 6, tuong, vienGiay(8)) + mien('M-136-164L0-270L136-164Z', mai, vienGiay(8)) + hop(-30, -90, 30, 0, 8, '#8d5a2e') + hop(-90, -130, -46, -86, 4, '#9cc6e6') + hop(46, -130, 90, -86, 4, '#9cc6e6'))
        s += nha(150 - troi, DAT_Y - 36, 1.15, '#fff3dc', M.son)
        // Chặng 2: cây và ghế.
        const c2 = BUOC_K - troi
        s += hop(c2 + 60, DAT_Y - 340, c2 + 108, DAT_Y - 36, 10, '#8d6a44') + E(c2 + 84, DAT_Y - 420, 170, 140, '#5b8a4c', vienGiay(8)) + cham(c2 + 30, DAT_Y - 450, 36, '#79a866') + cham(c2 + 140, DAT_Y - 390, 30, '#79a866')
        // Chặng 3: trường học.
        const c3 = 2 * BUOC_K - troi
        s += G(c3 + 850, DAT_Y - 36, 0, 1, hop(-170, -330, 170, 0, 8, '#f6d488', vienGiay(8)) + mien('M-196-322L0-430L196-322Z', '#3f86b8', vienGiay(8)) + cham(0, -356, 36, '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + net('M0-356v-22M0-356h18', M.muc, 7) + hop(-50, -150, 50, 0, 40, '#8d5a2e') + [-130, -55, 55, 130].map((a) => hop(a - 28, -270, a + 28, -206, 6, '#9cc6e6')).join(''))
        // Vạch đo chiều cao sau lưng con ở mỗi chặng.
        CAO_CON.forEach((_, i) => {
          const X = i * BUOC_K + (i === 2 ? 620 : 800) - troi
          if (X < -80 || X > 1100) return
          s += hop(X - 17, DAT_Y - 380, X + 17, DAT_Y - 6, 8, '#fffdf6', vienGiay(7))
          for (let j = 0; j <= 14; j++) s += net(`M${f(X - 17)} ${DAT_Y - 6 - j * 26}h${j % 3 ? 14 : 24}`, '#6b5a4e', 6)
          for (let j = 0; j <= i; j++) { const Y = DAT_Y - CAO_CON[j]; s += j < i ? net(`M${f(X - 34)} ${Y}H${f(X + 34)}`, '#e8a096', 10) : net(`M${f(X - (i === 2 ? 150 : 250))} ${Y}H${f(X + 36)}`, M.son, 13) + mien(`M${f(X + 38)} ${Y}l40-24v48Z`, M.son, vienGiay(6)) }
        })
        sau(mo(h, s))
        let o = ''
        const c = the.con
        // Sách mở giữa hai mẹ con.
        const sach = khoang(ta, 2.7, 4.4, 0.2)
        if (sach > 0) o += G(482, DAT_Y - 78, -4, nay(sach), mien('M-108-52Q-52-70 0-46Q52-70 108-52L104 52Q52 34 0 60Q-52 34-104 52Z', '#a8323a', vienGiay(9)) + mien('M-94-44Q-48-56 0-36Q48-56 94-44L92 40Q48 28 0 48Q-48 28-92 40Z', '#fffdf6') + net('M0-36V48', '#b9a88a', 7) + net('M-74-24q28-8 56 2M-74 0q28-8 56 2M20-22q28-10 56-2M20 2q28-10 56-2', '#8f8a80', 7))
        // Cặp sách đeo lưng con.
        const cap = muot((ta - 4.7) / 0.3)
        if (cap > 0) {
          const P = (a, b) => m.raSan(c, [a, b]), [bx, by] = P(c.gx > 0 ? -38 : 38, -38), sd = c.gx > 0 ? 1 : -1
          o += mo(cap, G(bx, by, c.rot, (m.s / 2.6) * sd, hop(-58, -60, 34, 62, 24, '#8d5a2e', vienGiay(9)) + hop(-58, -60, 34, -6, 20, '#a8703c') + hop(-26, -18, 2, 12, 6, '#eaa929'), m.s / 2.6) + net(`M${P(-24 * sd, -62).map(f).join(' ')}Q${P(-4 * sd, -26).map(f).join(' ')} ${P(-26 * sd, -18).map(f).join(' ')}`, '#8d5a2e', 17))
        }
        // Mẹ chấm nước mắt: giọt lệ.
        if (ta > 7.3) for (const [i, a] of [[0, -26], [1, 26]]) { const u = ((ta - 7.3) * 1.1 + i * 0.5) % 1, [X, Y] = mm.raSan(the.me, [a, -54]); o += G(X + (i ? 8 : -8) * u, Y + 76 * u * u, 0, 0.9 * S(Math.min(1, u * 1.4) * PI * 0.5) * (1 - u * 0.3), mien('M0-20C8-8 12-2 12 4C12 12 6 16 0 16C-6 16-12 12-12 4C-12-2-8-8 0-20Z', '#7fc4e8', vienGiay(5))) }
        if (ta > 1.2 && ta < 2.2) o += lapLanh(690, DAT_Y - 220, 34 * xung(ta, 1.3, 2.1)) + lapLanh(470, DAT_Y - 30, 24 * xung(ta, 1.4, 2.2))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 锻: búa đập, mỗi nhát sắt dẹt và dài ra, thành lưỡi cày ================= */
  const NHAT = [0.8, 1.5, 2.2, 2.9, 3.6, 4.3]
  /* Dáng sắt sau mỗi nhát: [đáy trái, đỉnh trái, đỉnh giữa 1, đỉnh giữa 2, đỉnh phải, mũi, đáy phải, đáy giữa], tính từ tâm đáy. */
  const SAT = [
    [[-62, 0], [-62, -104], [-24, -116], [24, -116], [62, -104], [70, -52], [62, 0], [0, 4]],
    [[-78, 0], [-78, -88], [-30, -98], [32, -96], [80, -84], [92, -42], [78, 0], [0, 3]],
    [[-96, 0], [-96, -74], [-38, -82], [40, -80], [100, -68], [116, -32], [94, 0], [0, 2]],
    [[-112, 0], [-116, -62], [-48, -74], [44, -76], [116, -56], [144, -22], [106, 0], [0, 0]],
    [[-124, 0], [-132, -64], [-64, -96], [38, -84], [122, -50], [168, -14], [108, 0], [0, -4]],
    [[-128, 0], [-142, -82], [-76, -132], [32, -98], [126, -48], [190, -6], [106, 2], [-4, -14]],
    [[-112, 12], [-152, -74], [-132, -176], [-16, -138], [96, -74], [222, 12], [78, 8], [-24, -6]],
  ]
  const hinhSat = (k) => { const i = Math.min(5, Math.floor(k)), u = k - i; return SAT[i].map(([x, y], j) => [tron(x, SAT[i + 1][j][0], u), tron(y, SAT[i + 1][j][1], u)]) }
  CANH.锻 = {
    lon: 3.1, dat: 912, D: 8,
    vai: { muc: { ai: 'thoren', x: 236, them: ['mieng -48:1.1 0 cuoi 0.5 rang 4.5 o 5.3 cuoito 8', 'mohoi 2.2 5'] } },
    dien: [],
    dap(ta) { return NHAT.reduce((v, t) => v + nay((ta - t) / 0.14), 0) },
    /** Chỗ tay cầm búa và góc búa (độ, 0 là búa nằm ngang chĩa sang phải). */
    bua(ta) {
      let g = -68, x = 318, y = 640
      NHAT.forEach((t) => {
        const len = muot((ta - t + 0.5) / 0.32) * (1 - muot((ta - t + 0.1) / 0.1)), ha = muot((ta - t + 0.1) / 0.1) * (1 - muot((ta - t - 0.14) / 0.2))
        g += -52 * len + 70 * ha; x += -20 * len + 40 * ha; y += -100 * len + 8 * ha
      })
      return [x, y, g]
    },
    /** Sắt: [tâm x, đáy y, cỡ, góc]. */
    sat(ta) {
      if (ta < 4.6) return [636, 730, 1, 0]
      return moc(ta, [[4.6, 636, 730, 1, 0], [4.95, 846, 690, 0.8, 24], [5.12, 852, 826, 0.6, 42], [5.45, 852, 826, 0.6, 42], [5.95, 700, 596, 1.1, -6], [9, 700, 596, 1.1, -6]])
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.nhinRot = 0; p.gx = 0.9; p.gy = 0.2
      p.dx += (170 * muot((ta - 4.45) / 0.35) * (1 - muot((ta - 5.45) / 0.35))) / m.s
      if (ta < 4.55) {
        const [X, Y] = this.bua(ta)
        toi(m, p, 'P', X, Y, muot((ta - 0.15) / 0.25), { k: 0.7 })
        NHAT.forEach((t) => { const len = khoang(ta, t - 0.45, t - 0.05, 0.14); p.rot += -7 * len + 9 * xung(ta, t - 0.06, t + 0.2); p.q += -0.06 * len + 0.11 * xung(ta, t, t + 0.22) })
      } else {
        const [sx, sy] = this.sat(ta), gio = muot((ta - 5.45) / 0.5)
        toi(m, p, 'P', tron(sx - 190, 420, gio), tron(sy - 80, 436, gio), muot((ta - 4.5) / 0.2), { k: 0.6 })
        p.gx = 0.9; p.gy = tron(0.3, -0.8, gio)
        if (ta > 5.6) { p.mat = 'vui'; p.dy -= 8 * Math.abs(S((ta - 5.6) * 5)) * (1 - muot((ta - 7.4) / 0.4)) }
      }
      buong(p, 'T', [-40, -18], muot((ta - 0.2) / 0.3))
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tren = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), [sx, sy, k, g] = this.sat(ta), hinh = hinhSat(this.dap(ta))
        let s = nen('#efd9bf') + gach(914, '#b98a63', '#8d6446')
        for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) s += hop(i * 190 - 60 - (j % 2) * 90, 60 + j * 90, i * 190 + 118 - (j % 2) * 90, 138 + j * 90, 8, '#e6c8a6')
        // Đe.
        s += E(628, 920, 200, 18, '#9a7254') + mien(goc([[498, 868, 8], [762, 868, 8], [776, 916, 8], [484, 916, 8]]), '#8d6446', vienGiay(8))
        s += mien('M456 736H766Q830 738 884 752Q830 790 764 792Q714 800 710 836Q712 858 746 870H510Q546 858 548 836Q544 800 500 786H456Z', '#6d777b', `stroke="${GIAY}" stroke-width="10" stroke-linejoin="round"`) + net('M470 750H762', '#a3afb2', 17)
        // Xô nước.
        s += E(866, 796, 98, 24, '#5b9fd0', `stroke="#7d4f28" stroke-width="10"`)
        // Loé sáng sau sắt mỗi nhát đập.
        for (const t of NHAT) { s += toe(636, 690, (ta - t) / 0.4, { n: 14, r: 130, d: 150, w: 20, mau: '#f09a2c', g0: 170, g1: 370 }) + toe(636, 690, (ta - t - 0.04) / 0.36, { n: 9, r: 100, d: 100, w: 14, mau: '#e0503f', g0: 180, g1: 360 }) }
        if (ta > 5.7) { s += cham(690, 440, 270 * muot((ta - 5.7) / 0.4), '#f6dc8f', 'opacity=".55"'); for (const [a, b, t0] of [[560, 230, 5.9], [930, 420, 6.3], [900, 640, 6.8], [420, 300, 7.1]]) s += lapLanh(a, b, 56 * xung(ta, t0, t0 + 0.8), '#fffdf6') }
        sau(mo(h, s))
        let o = ''
        // Thanh sắt có mắt.
        const nguoi = muot((ta - 4.95) / 0.35), dapV = NHAT.some((t) => ta > t - 0.08 && ta < t + 0.3)
        const P = hinh.map(([a, b]) => [a, b]), d = `M${P[0]}L${P[1]}Q${P[2]} ${[(P[2][0] + P[3][0]) / 2, (P[2][1] + P[3][1]) / 2]}Q${P[3]} ${P[4]}L${P[5]}L${P[6]}Q${P[7]} ${P[0]}Z`
        const mauSat = nguoi > 0.5 ? '#c3cdd2' : '#f0561d', cao = -P[2][1]
        let q = mien(d, mauSat, `stroke="${GIAY}" stroke-width="11" stroke-linejoin="round" paint-order="stroke"`)
        q += nguoi > 0.5 ? net(`M${f(P[1][0] + 40)} ${f(P[1][1] - 26)}Q${f(P[3][0])} ${f(P[3][1] + 20)} ${f(P[5][0] - 50)} ${f(P[5][1] - 16)}`, '#fffdf6', 12) + cham(-112, -54, 13, '#6d777b') + cham(-84, -14, 13, '#6d777b') : mien(`M${f(P[0][0] + 20)}-10L${f(P[1][0] + 24)} ${f(P[1][1] * 0.5)}L${f(P[4][0] - 20)} ${f(P[4][1] * 0.5)}L${f(P[6][0] - 16)}-10Z`, '#ff9a2c')
        q += doiMat(14, -Math.max(30, cao * 0.42), 28, Math.min(15, 8 + cao * 0.07), dapV ? 'nham' : ta > 5.9 ? 'vui' : ta > 5.1 && ta < 5.5 ? 'nham' : 'mo', -0.6, -0.4)
        if (ta > 5.9) q += net(`M0 ${f(-cao * 0.2)}q14 14 28 0`, M.muc, 8)
        const nhung = ta > 5.05 && ta < 5.5
        // Cái cày gỗ: bắp cày cong về tay cầm, gọng cày vươn ra trước.
        const cay = nay((ta - 5.85) / 0.35)
        if (cay > 0.01) { const bap = 'M-60-40C-96-130-150-176-262-166', gong = 'M-104-120C-40-262 110-300 268-246'; o += G(sx, sy, g, k * cay, net(gong, GIAY, 50) + net(gong, '#a8703c', 34) + net(bap, GIAY, 60) + net(bap, '#8d5a2e', 44) + cham(268, -246, 11, '#5f6b73')) }
        o += G(sx, sy, g, k, q)
        // Thân xô che phần sắt nhúng.
        o += mien('M768 796Q866 842 964 796L944 914Q866 934 788 914Z', '#a8703c', `stroke="${GIAY}" stroke-width="9" stroke-linejoin="round"`) + net('M776 836Q866 874 956 836M784 884Q866 912 948 884', '#5f6b73', 14) + net('M768 796Q866 842 964 796', '#7d4f28', 12)
        // Búa hoặc kìm.
        const tay = m.raSan(the.muc, the.muc.tay.P.c)
        const dauBua = hop(146, -66, 232, 66, 14, '#5f6b73', `stroke="${GIAY}" stroke-width="9"`) + hop(146, -66, 168, 66, 8, '#97a2a5')
        if (ta < 4.55) { const [, , gb] = this.bua(ta); o += G(tay[0], tay[1], gb, 1, net('M-26 0H170', GIAY, 36) + net('M-26 0H170', '#a8703c', 24) + dauBua) }
        else { const kim = 1 - muot((ta - 5.6) / 0.25); o += G(540, 904, 0, 0.72, net('M-26 0H170', GIAY, 36) + net('M-26 0H170', '#a8703c', 24) + dauBua); const c = C((g * PI) / 180), s1 = S((g * PI) / 180), dich = [sx - 116 * k * c + 46 * k * s1, sy - 116 * k * s1 - 46 * k * c]; o += mo(kim, net(`M${f(tay[0] - 20)} ${f(tay[1] + 8)}L${f(dich[0])} ${f(dich[1])}`, GIAY, 34) + net(`M${f(tay[0] - 20)} ${f(tay[1] + 8)}L${f(dich[0])} ${f(dich[1])}`, '#4a5258', 22) + cham(dich[0], dich[1], 22, '#4a5258')) }
        // Hơi nước.
        for (let i = 0; i < 4; i++) o += khoi(820 + 46 * i, 770 - (i % 2) * 40 - 120 * kep((ta - 5.1 - i * 0.07) / 0.8), (ta - 5.1 - i * 0.07) / 0.9, 80, '#fffdf6')
        for (const t of NHAT) o += toe(690, sy - 60, (ta - t) / 0.3, { n: 8, r: 46, d: 80, w: 13, mau: '#ffd23f', g0: -150, g1: 40 })
        ve(mo(h, o))
        tren(mo(h, ta > 0.4 ? cuon(tay[0] - 2, tay[1] + 4, 26, 20, -1) : ''))
      }
    },
  }

  /* ================= 炼: lò nấu chảy quặng, rót dòng kim loại xuống khuôn ================= */
  NHAN_VAT.lonau44 = vat('Lò nấu', 104, 100, goc([[-52, -100, 7], [52, -100, 7], [48, -62, 10], [40, -24, 16], [22, -2, 12], [-22, -2, 12], [-40, -24, 16], [-48, -62, 10]]), { x: 15, y: -56, to: 2.1 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -50], ve: mien('M-60-86H60V-74H-60Z', '#4f4642') + mien('M-60-22H60V-12H-60Z', '#4f4642') + [-34, 0, 34].map((a) => cham(a, -80, 3, '#c9b8a8')).join('') },
  ], { mau: { mau: '#8a6f62', do: '#8a6f62' }, mauMat: M.muc })
  const QUANG = 'M-28 6L-20-20L4-28L26-14L28 10L8 24L-16 22Z'
  const cucQuang = (i) => mien(QUANG, i % 2 ? '#8d6a44' : '#5f6b73', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`) + cham(-6, -6, 6, '#e0ae3c') + cham(10, 6, 4, '#e0ae3c')
  CANH.炼 = {
    lon: 2.5, dat: 936, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 142, them: ['mieng -40:1 0 cuoi 1.7 o 2.4 rang 3.4 cuoi 3.7 o 5.0 cuoi 5.9 cuoito 8.2', 'mohoi 1.9 3.5'] }, lo: { ai: 'lonau44', x: 470, y: 786, lon: 1.68 } },
    dien: [],
    nghieng(ta) { return 50 * muot((ta - 3.55) / 0.45) * (1 - muot((ta - 5.05) / 0.4)) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, lo = the.lo
      p.nhinRot = 0; p.gx = 0.9; p.gy = -0.3; lo.nhinRot = 0; lo.dat = 0; lo.q = 0
      lo.xoay = this.nghieng(ta)
      lo.q = 0.03 * S(ta * 34) * khoang(ta, 1.8, 3.4, 0.2)
      lo.mat = ta < 0.7 ? 'cham' : ta < 1.8 ? 'tron' : ta < 3.5 ? 'chat' : ta < 5.0 ? 'cham' : 'vui'
      lo.gx = ta < 1.8 ? -0.8 : ta > 3.6 && ta < 5 ? 0.9 : 0; lo.gy = ta < 1.8 ? -0.7 : ta > 3.6 && ta < 5 ? 0.6 : 0
      // Ném quặng vào.
      for (let i = 0; i < 5; i++) { const t0 = 0.6 + i * 0.2, k = khoang(ta, t0 - 0.14, t0 + 0.08, 0.07); if (k > 0) buong(p, 'P', [48, -92], k, { k: 0.8 }) }
      p.rot += 6 * khoang(ta, 0.55, 1.7, 0.2) * S(ta * PI * 10)
      // Cầm que gạt xỉ.
      const gat = khoang(ta, 2.55, 3.45, 0.2)
      if (gat > 0) toi(m, p, 'P', 252 - 24 * S((ta - 2.8) * 9), 604, gat, { k: 0.6 })
      if (ta > 3.6 && ta < 5) { p.gy = 0.4; p.mat = 'tron' }
      if (ta > 5.9) { p.mat = 'vui'; p.dy -= 9 * Math.abs(S((ta - 5.9) * 6)) * (1 - muot((ta - 7.4) / 0.4)); buong(p, 'T', [-46, -86], muot((ta - 6) / 0.3)); buong(p, 'P', [46, -86], muot((ta - 6) / 0.3)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tren = lop(x), m = x.vai.muc.m, mlo = x.vai.lo.m
      return (ta, the, { hien }) => {
        const h = kep(hien), lo = the.lo, P = (a, b) => mlo.raSan(lo, [a, b]), lua = muot((ta - 1.8) / 0.4) * (1 - muot((ta - 3.6) / 0.4)), g = this.nghieng(ta)
        let s = nen('#f0dcc4') + gach(936, '#a9775a', '#7d5440')
        for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) s += hop(i * 190 - 60 - (j % 2) * 90, 50 + j * 90, i * 190 + 118 - (j % 2) * 90, 128 + j * 90, 8, '#e6c8a6')
        // Bếp gạch và lửa.
        s += hop(286, 888, 654, 940, 10, '#b0553c', vienGiay(8)) + net('M378 890v50M470 890v50M562 890v50', '#e6c8a6', 7)
        const ngon = (X, Y, w, c1, mau) => mien(`M${f(X - w)} ${Y}C${f(X - w * 1.2)} ${f(Y - c1 * 0.5)} ${f(X - w * 0.2)} ${f(Y - c1 * 0.6)} ${f(X + 6 * S(ta * 11 + X))} ${f(Y - c1)}C${f(X + w * 0.3)} ${f(Y - c1 * 0.55)} ${f(X + w * 1.2)} ${f(Y - c1 * 0.45)} ${f(X + w)} ${Y}Z`, mau)
        const manh = 1 + 1.1 * lua
        for (const [i, X] of [330, 400, 470, 540, 610].entries()) s += ngon(X, 892, 46, (90 + 30 * S(ta * 9 + i * 2)) * manh, '#e8562e') + ngon(X, 892, 28, (56 + 20 * S(ta * 13 + i)) * manh, '#ffc23f')
        // Lửa trào ở miệng lò.
        if (lua > 0.02 && g < 8) for (const [i, a] of [-30, 0, 30].entries()) { const [X, Y] = P(a, -96); s += ngon(X, Y, 44, (130 + 40 * S(ta * 14 + i * 2)) * lua, '#e8562e') + ngon(X, Y, 24, (80 + 30 * S(ta * 17 + i)) * lua, '#ffc23f') }
        // Cọc đỡ lò.
        for (const X of [232, 708]) s += hop(X - 20, 590, X + 20, 940, 10, '#5f6b73', vienGiay(8)) + cham(X, 590, 34, '#4a5258', vienGiay(7))
        s += net('M232 590H708', '#4a5258', 26)
        // Khuôn.
        const day = muot((ta - 3.9) / 1.1), nguoi = muot((ta - 5.0) / 0.75)
        const mau = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('')
        s += E(866, 950, 140, 16, '#8d6446')
        sau(mo(h, s))
        let o = ''
        // Miệng lò và thứ bên trong.
        const mieng = (rx, ry, mau1, them = '') => { const [X, Y] = P(0, -98); return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)})">${E(0, 0, rx, ry, mau1, them)}</g>` }
        o += mieng(206, 46, '#3a2c28', `stroke="${GIAY}" stroke-width="10"`)
        const chay = muot((ta - 1.9) / 1.3), con = 1 - muot((ta - 4.0) / 1.0)
        if (chay > 0.02) o += G(...P(0, -98), g, 1, E(0, 6, 180 * chay * Math.max(0.3, con), 32 * chay, '#ff9a1f') + E(-20, 2, 110 * chay * con, 18 * chay, '#ffd23f'))
        const nem = []
        for (let i = 0; i < 5; i++) {
          const t0 = 0.6 + i * 0.2, u = (ta - t0) / 0.45, [bx, by] = P([-30, 4, 30, -14, 18][i], -100)
          if (u <= 0) continue
          const tan = muot((ta - 2.1 - i * 0.2) / 0.6)
          if (tan >= 1) continue
          if (u < 1) o += G(tron(230, bx, u), tron(700, by, u) - 260 * S(u * PI), u * 360, 1.1, cucQuang(i))
          else o += G(bx, by - 8 + 22 * tan, g + i * 40, 1.1 * (1 - tan), cucQuang(i))
        }
        // Xỉ đen nổi lên rồi bị gạt ra.
        const noi = muot((ta - 2.3) / 0.4), gatU = muot((ta - 2.85) / 0.55)
        if (noi > 0 && ta < 4.1) for (let i = 0; i < 3; i++) { const [bx, by] = P(-24 + i * 20, -99), ra = kep(gatU * 1.6 - (2 - i) * 0.2 - 0.1), [mx, my] = P(-56, -100), X = ra < 0.5 ? tron(bx, mx, ra * 2) : mx + 46 * (ra - 0.5) * 2, Y = ra < 0.5 ? tron(by, my - 20, ra * 2) : tron(my - 20, 930, ((ra - 0.5) * 2) ** 2); o += G(X, Y, i * 30 + ra * 200, noi, mien('M-28 4C-30-14-8-22 6-16C22-22 34-6 26 8C16 20-18 20-28 4Z', '#2c2624', `stroke="${GIAY}" stroke-width="6"`)) }
        // Que gạt.
        const gat = khoang(ta, 2.55, 3.45, 0.2), tay = m.raSan(the.muc, the.muc.tay.P.c)
        if (gat > 0) { const [ex, ey] = [tron(540, 300, gatU), 386]; o += mo(gat, net(`M${f(tay[0] - 18)} ${f(tay[1] + 24)}L${f(ex)} ${ey}`, GIAY, 26) + net(`M${f(tay[0] - 18)} ${f(tay[1] + 24)}L${f(ex)} ${ey}`, '#5f6b73', 16) + hop(ex - 12, ey - 30, ex + 14, ey + 30, 8, '#5f6b73', vienGiay(7))) }
        // Dòng kim loại rót xuống khuôn.
        const rot = muot((ta - 3.9) / 0.2) * (1 - muot((ta - 4.95) / 0.2))
        if (rot > 0.02) {
          const [lx, ly] = P(52, -100), d = `M${f(lx - 6)} ${f(ly)}Q${f(lx + 66)} ${f(ly + 6)} 856 880`
          o += net(d, '#e8641f', 46 * rot) + net(d, '#ffd23f', 26 * rot) + `<path d="${d}" fill="none" stroke="#fff3c4" stroke-width="${f(9 * rot)}" stroke-linecap="round" stroke-dasharray="30 46" stroke-dashoffset="${f(-ta * 420)}"/>`
          o += toe(856, 880, (ta * 2.6) % 1, { n: 8, r: 36, d: 60, w: 13, mau: '#f09a2c', g0: 180, g1: 360 })
        }
        // Khuôn đầy dần rồi nguội.
        o += mien(goc([[742, 868, 10], [990, 868, 10], [966, 946, 14], [766, 946, 14]]), '#4a5258', `stroke="${GIAY}" stroke-width="10" stroke-linejoin="round"`)
        o += mien(goc([[764, 882, 8], [968, 882, 8], [956, 928, 10], [778, 928, 10]]), '#2f3438')
        if (day > 0.02 && ta < 5.82) { const Y = 928 - 46 * day, c = mau('#ffa51f', '#c3cdd2', nguoi); o += mien(goc([[766 + 8 * (1 - day), Y, 4], [966 - 8 * (1 - day), Y, 4], [956, 928, 10], [778, 928, 10]]), c) + net(`M786 ${f(Y + 10)}H900`, mau('#ffe27a', '#fffdf6', nguoi), 9 * day) }
        // Thỏi sáng có mắt bật ra.
        if (ta >= 5.82) {
          const u = kep((ta - 5.82) / 0.55), X = tron(866, 800, u), Y = tron(906, 660, u) - 130 * S(u * PI) + 8 * S(ta * 4) * muot((ta - 6.4) / 0.3), ep = xung(ta, 5.82, 6.0)
          o += G(X, Y, -12 * S(u * PI * 2), 1 + 0.25 * u, mien(goc([[-100, -34, 12], [70, -34, 12], [104, 40, 12], [-70, 40, 12]]), '#c3cdd2', `stroke="${GIAY}" stroke-width="11" stroke-linejoin="round" paint-order="stroke"`) + mien(goc([[-100, -34, 10], [70, -34, 10], [82, -10, 6], [-90, -10, 6]]), '#e3eaea') + doiMat(2, 6, 28, 14, ta > 6.8 ? 'vui' : 'mo', -0.3, 0) + net('M-8 26q10 9 20 0', M.muc, 7) + (ep > 0 ? '' : ''))
          for (const [a, b, t0] of [[690, 560, 6.2], [930, 590, 6.6], [790, 480, 7.0], [640, 700, 7.3]]) o += lapLanh(a, b, 40 * xung(ta, t0, t0 + 0.75))
        }
        for (let i = 0; i < 3; i++) o += khoi(800 + 70 * i, 850, (ta - 5.15 - i * 0.14) / 0.7, 70, '#fffdf6')
        ve(mo(h, o))
        tren(mo(h, gat > 0.5 ? cuon(tay[0] - 4, tay[1] + 8, 22, 17, -1) : ''))
      }
    },
  }
}
