/* CHỮ TRỪU TƯỢNG · 44. Làm, xử lý, vận hành   (giao-viec-20.md)
   Mẻ 5: 构 仿 版 辑 订 综 统. Hiệu ứng nền nằm ở x.sau; mọi thứ dựng trong dung đều mờ theo hien. */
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


  /* ================= 构: tường mái trong suốt, lộ bộ khung gỗ ================= */
  CANH.构 = {
    lon: 2.3, dat: 902, D: 8,
    vai: { nha: { ai: 'ngoinha', x: 600 }, muc: { ai: 'muctinh', x: 150, lon: 1.18, them: ['mieng 0.2 cuoi 1.6 o 2.6 cuoi 5 ngang 5.9 cuoito 7.9'] } },
    dien: [],
    trong(ta) { return muot((ta - 1.4) / 0.8) * (1 - muot((ta - 5.85) / 0.55)) },
    run(ta) { return 11 * rung(ta, 5.08, 40, 5) + 8 * rung(ta, 5.48, 40, 5) },
    sua(the, ta, vai) {
      const h = the.nha, p = the.muc, mn = vai.muc.m, mh = vai.nha.m
      h.mo = 1 - 0.8 * this.trong(ta); h.dx += this.run(ta) / mh.s
      const k = khoang(ta, 6.45, 7.35, 0.12); h.q -= 0.07 * Math.abs(S((ta - 6.45) * 8.5)) * k; h.q += 0.05 * xung(ta, 6.35, 6.6)
      if (ta > 6.45) h.mat = 'vui'
      p.gx = 0.9; p.gy = -0.5
      const san = khoang(ta, 4.7, 5.85, 0.22), go = xung(ta, 4.9, 5.3) + xung(ta, 5.3, 5.7)
      p.dx += (46 * san) / mn.s
      const [X, Y] = mh.raSan(h, [-108, -48]); toi(mn, p, 'P', X - 60 * (1 - go), Y, san, { k: 0.5 })
      if (ta > 6.3) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.nha.m
      return (ta, the, { hien }) => {
        const h = kep(hien), a = the.nha, g = this.trong(ta)
        sau(mo(h, nen('#d9ecf1') + mien('M-20 820Q200 720 470 812T1044 790V900H-20Z', '#bcd49a') + gach(900, '#d9c08c', '#b9975f') + E(150, 170, 80, 30, '#fffdf6') + E(196, 148, 48, 30, '#fffdf6') + E(900, 130, 70, 26, '#fffdf6')))
        const R = (X, Y) => m.raSan(a, [X, Y]), k = R(1, 0)[0] - R(0, 0)[0]
        const sang = (t0, t1) => ta > t0 && ta < t1 && (ta - t0) % 0.34 < 0.24
        const thanh = (ds, on) => ds.map(([x1, y1, x2, y2]) => { const [a1, b1] = R(x1, y1), [a2, b2] = R(x2, y2), d = `M${f(a1)} ${f(b1)}L${f(a2)} ${f(b2)}`; return net(d, on ? '#8c2a22' : '#7a4a24', on ? 34 : 29) + net(d, on ? '#ff4a32' : '#e3ab63', on ? 22 : 17) }).join('')
        let s = ''
        s += thanh([[-134, -128, 0, -278], [134, -128, 0, -278], [0, -128, 0, -278], [0, -148, -70, -203], [0, -148, 70, -203]], sang(3.9, 4.6))
        s += thanh([[-108, -4, -108, -126], [-50, -4, -50, -126], [50, -4, 50, -126], [108, -4, 108, -126]], sang(2.6, 3.25))
        s += thanh([[-132, -128, 132, -128], [-116, -4, -50, -4], [50, -4, 116, -4], [-50, -106, 50, -106]], sang(3.25, 3.9))
        ;[[-108, -128], [-50, -128], [50, -128], [108, -128], [0, -128], [0, -275]].forEach(([X, Y], i) => {
          const t0 = 4.5 + i * 0.09, u = muot((ta - t0) / 0.16), [px, py] = R(X, Y)
          const on = ta > t0 + 0.16 && ta < 5.05
          if (ta > t0 - 0.1) s += G(px, py - 46 * (1 - u), 45 * (1 - u), 1 + 0.3 * xung(ta, t0 + 0.14, t0 + 0.34), hop(-15, -15, 15, 15, 4, on ? M.son : '#8a5630', `stroke="${GIAY}" stroke-width="5"`) + cham(0, 0, 5, '#f4d29a'))
          s += toe(px, py, (ta - t0 - 0.16) / 0.35, { n: 6, r: 24, d: 24, w: 8, mau: '#d98a1e' })
        })
        // Mắt nhà vẫn mở khi tường trong suốt.
        const [ex, ey] = R(-23, -186), [fx] = R(23, -186), mm = `${doiMat((ex + fx) / 2, ey, (fx - ex) / 2, 6 * k, 'mo', -0.6, 0.4)}`
        let o = mo(g, s + mm)
        for (const t0 of [5.08, 5.48]) { const [X, Y] = R(-116, -48); o += toe(X, Y, (ta - t0) / 0.35, { n: 5, r: 20, d: 36, w: 10, mau: M.son, g0: 120, g1: 240 }) }
        for (let i = 0; i < 2; i++) { const [X, Y] = R(i ? 148 : -148, -70); o += toe(X, Y, (ta - 6.55 - i * 0.36) / 0.4, { n: 4, r: 26, d: 56, w: 14, mau: '#d98a1e', g0: i ? -50 : 130, g1: i ? 50 : 230 }) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 仿: khỉ làm theo mực như soi gương ================= */
  const NAUKHI = NHAN_VAT.conkhi.mau.mau, DA_KHI = '#ecc9a0'
  const KHI_P = [[0, -117], [17, -112], [26, -100], [36, -101], [41, -90], [36, -80], [26, -79], [18, -67, 0.6], [24, -52], [28, -38], [28, -22], [33, -8], [28, 1], [15, 0], [10, -9], [0, -12], [-10, -9], [-15, 0], [-28, 1], [-33, -8], [-28, -22], [-29, -38], [-25, -54], [-18, -67, 0.6], [-26, -79], [-36, -80], [-41, -90], [-36, -101], [-26, -100], [-17, -112]]
  NHAN_VAT.khi44e = vat('Khỉ bắt chước', 82, 118, outline(KHI_P), { y: -92, x: 11, to: 1.35 }, (k) => NHAN_VAT.conkhi.mon(k).filter((q) => q.lop !== 'truoc'), { mau: { mau: NAUKHI }, mauMat: M.muc })
  const CUA = (t, a, b) => muot((t - a) / 0.22) * (1 - muot((t - b) / 0.22))
  CANH.仿 = {
    lon: 2.9, dat: 892, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 256, lon: 1.14, them: ['mieng 0.2 cuoi 3.2 leluoi 3.9 cuoi 4.4 o 5.35 ngang 6.3 cuoi 7 o 8'] }, khi: { ai: 'khi44e', x: 768, lon: 1.02 } },
    dien: [],
    dang(ta, khi) {
      return {
        gai: khi ? CUA(ta, 1.2, 1.85) + CUA(ta, 5.8, 7.75) : CUA(ta, 0.8, 1.45) + CUA(ta, 6.3, 6.88),
        gio: khi ? CUA(ta, 2.4, 3.05) : CUA(ta, 2.0, 2.65),
        le: khi ? CUA(ta, 3.6, 4.1) : CUA(ta, 3.2, 3.7),
        nga: khi ? muot((ta - 4.8) / 0.3) * (1 - muot((ta - 5.5) / 0.25)) : muot((ta - 4.4) / 0.3) * (1 - muot((ta - 5.15) / 0.3)),
      }
    },
    sua(the, ta, vai) {
      for (const [ten, khi] of [['muc', false], ['khi', true]]) {
        const p = the[ten], m = vai[ten].m, d = this.dang(ta, khi), s = khi ? 1 : -1
        p.nhinRot = 0; p.gx = -0.8 * s; p.gy = 0
        p.q -= 0.05 * d.gio; p.rot += -5 * s * d.gai
        // Ngã ngửa ra phía ngoài.
        p.xoay = 82 * s * d.nga; p.dy += 22 * d.nga; p.dx += 14 * s * d.nga - 30 * s * xung(ta, khi ? 4.8 : 4.4, khi ? 5.15 : 4.75)
        p.dy -= 70 * xung(ta, khi ? 4.8 : 4.4, khi ? 5.15 : 4.75)
        if (d.nga > 0.5) p.dat = 0.3
      }
      const p = the.muc, d = this.dang(ta, false)
      buong(p, 'P', [27 + 5 * S(ta * 26), -112], kep(d.gai), { k: 1.2 })
      buong(p, 'P', [52, -116], d.gio); buong(p, 'T', [-52, -116], d.gio)
      buong(p, 'P', [52, -92 + 14 * S(ta * 20)], d.nga); buong(p, 'T', [-52, -72 - 14 * S(ta * 20)], d.nga)
      if (d.nga > 0.3) { p.mat = 'tron'; p.chan = (i, c) => [c[0] + (i - 2) * 2 - 14, c[1] - 4 - 12 * Math.abs(S(ta * 17 + i * 1.3))] }
      const gi = muot((ta - 6.95) / 0.15) * (1 - muot((ta - 7.8) / 0.25))
      p.dy -= 36 * xung(ta, 6.95, 7.4); p.q -= 0.08 * gi
      buong(p, 'P', [58, -84], gi, { k: 0.3 }); buong(p, 'T', [-58, -84], gi, { k: 0.3 })
      if (gi > 0.5) { p.mat = 'tron'; p.gx = 0.9 }
      if (d.le > 0.4 || (ta > 7.9)) p.mat = 'vui'
      const kh = the.khi; if (ta > 7.1 || this.dang(ta, true).le > 0.4) kh.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mn = x.vai.muc.m, mk = x.vai.khi.m
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#efe6d3') + hop(70, 80, 954, 930, 36, '#dcecee', `stroke="#b9975f" stroke-width="18"`) + gach(892, '#d9c29a', '#b9975f')
        s += net('M512 90V1010', '#fffdf6', 16) + net('M512 90V1010', '#7fa6b3', 5)
        s += net('M560 180L620 120M560 260L690 130M830 420l70-70', '#fffdf6', 14)
        s += khoi(256, 884, (ta - 4.68) / 0.5, 200, '#fffdf6') + khoi(768, 884, (ta - 5.08) / 0.5, 200, '#fffdf6')
        sau(mo(h, s))
        let o = ''
        // Vỏ chuối.
        const tr = muot((ta - 4.4) / 0.35), vx = 372 + 110 * tr, vy = 888 - 90 * S(tr * PI)
        const la = 'M0-6Q22-52 40-40Q22-26 16-4Q48-18 62 8Q28 4 6 12Q-16 22-58 14Q-42-12-12-4Q-26-30-14-46Q0-28 0-6Z'
        o += G(vx, vy, 200 * tr, 1.15, mien(la, '#f3c53c', `stroke="#8a6a1c" stroke-width="5" stroke-linejoin="round"`) + cham(1, 2, 5, '#8a6a1c'))
        // Tay và miệng khỉ.
        const kh = the.khi, d = this.dang(ta, true), R = (X, Y) => mk.raSan(kh, [X, Y]), [a0, b0] = R(0, 0), [a1, b1] = R(1, 0), k = Math.hypot(a1 - a0, b1 - b0)
        for (const q of [-1, 1]) {
          let P = [q * 36, -30]
          const toiP = (Q, u) => { P = [tron(P[0], Q[0], kep(u)), tron(P[1], Q[1], kep(u))] }
          if (q < 0) toiP([-25 + 5 * S(ta * 26), -112], d.gai)
          toiP([q * 56, -124], d.gio); toiP([q * 56, -86 + q * 14 * S(ta * 20)], d.nga)
          const A = R(q * 19, -52), B = R(q * 56, tron(-44, -80, kep((P[1] + 30) / -90))), C1 = R(...P), dd = `M${f(A[0])} ${f(A[1])}Q${f(B[0])} ${f(B[1])} ${f(C1[0])} ${f(C1[1])}`
          o += net(dd, GIAY, 11 * k + 9) + net(dd, NAUKHI, 11 * k) + cham(f(C1[0]), f(C1[1]), f(8 * k), DA_KHI, `stroke="${NAUKHI}" stroke-width="${f(3 * k)}"`)
        }
        const M0 = R(0, -72), g = ((Math.atan2(b1 - b0, a1 - a0) * 180) / PI)
        let mieng = net('M-9-1Q0 8 9-1', '#5f3618', 3)
        if (d.le > 0.02) mieng = G(0, 0, 0, 1, E(0, 1, 9, 6, '#5f3618') + mien('M-6 2Q-7 17 0 17Q7 17 6 2Z', '#e8758a') + net('M0 4V11', '#c4506a', 1.6), Math.max(0.2, d.le))
        if (d.nga > 0.3) mieng = E(0, 1, 6, 7, '#5f3618')
        o += G(M0[0], M0[1], g, k, mieng)
        o += toe(382, 876, (ta - 4.45) / 0.35, { n: 7, r: 30, d: 44, w: 10, mau: '#d98a1e', g0: -180, g1: 0 })
        if (ta > 6.98 && ta < 7.7) for (const i of [0, 1, 2]) { const a = -PI / 2 + (i - 1) * 0.55, [X, Y] = mn.raSan(the.muc, [0, -88]), r = 140, l = 46 * nay((ta - 6.98) / 0.25); o += net(`M${f(X + C(a) * r)} ${f(Y + S(a) * r)}l${f(C(a) * l)} ${f(S(a) * l)}`, M.son, 14) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 版: lăn mực, đặt giấy, bóc ra con cá ngược chiều ================= */
  const CA = 'M190 0C160-82 30-108-72-44L-188-104L-158 0L-188 104L-72 44C30 108 160 82 190 0Z'
  /** Con cá quay đầu sang phải; muc: màu thân, khac: màu nét khắc. */
  const veCa = (muc, khac, nhay = 0) => mien(CA, muc) + net('M70-72Q34 0 70 72M-30-36q28 34 0 72M4-52q30 26 0 52M4 4q30 26 0 52M-160-58l48 40M-160 58l48-40', khac, 9) + (nhay > 0.5 ? net('M104-22q22 22 44 0', khac, 12) : cham(126, -22, 24, khac) + cham(130, -22, 11, muc)) + net('M186 14Q160 30 140 20', khac, 9)
  const VAN = [190, 622, 850, 902]
  CANH.版 = {
    lon: 3.1, dat: 660, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng 0.2 cuoi 2.4 ngang 3.6 o 4.6 cuoito 8'] } },
    dien: [],
    /** Trục lăn (x) và miếng miết. */
    lan(ta) { return tron(206, 846, muot((ta - 0.55) / 1.05)) },
    miet(ta) { const u = kep((ta - 2.4) / 0.8); return [tron(330, 730, u) + 56 * C(u * PI * 7), 735 + 48 * S(u * PI * 7)] },
    mucX(ta) {
      return moc(ta, [[0, 520], [0.5, 190], [1.6, 720], [2.1, 512], [2.4, 250], [3.2, 660], [3.6, 330], [3.9, 260], [4.25, 260], [4.65, 512], [9, 512]])[0]
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.nhinRot = 0; p.dat = 0; p.dx += (this.mucX(ta) - m.x) / m.s
      p.gy = 0.9
      const lan = khoang(ta, 0.3, 1.75, 0.2)
      toi(m, p, 'P', this.lan(ta), 560, lan, { k: 0.7 })
      const mi = khoang(ta, 2.3, 3.3, 0.15), [X, Y] = this.miet(ta)
      toi(m, p, 'P', X, Y - 46, mi, { k: 0.6 })
      const boc = khoang(ta, 3.4, 4.0, 0.15); toi(m, p, 'T', 215, 640, boc, { k: 0.4 })
      const gio = muot((ta - 4.45) / 0.3) * (1 - muot((ta - 5.55) / 0.3))
      buong(p, 'P', [68, -139], gio, { k: 0.5 }); buong(p, 'T', [-68, -139], gio, { k: 0.5 })
      if (ta > 4.6) { p.gy = -0.9; p.mat = 'vui' }
      if (ta > 5.5) { const v = khoang(ta, 6.3, 8, 0.15), c = S(ta * 9); buong(p, 'P', [56, -72 - 22 * c], v, { k: 0.6 }); buong(p, 'T', [-56, -72 + 22 * c], v, { k: 0.6 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), [x0, y0, x1, y1] = VAN, cy = (y0 + y1) / 2
        let s = nen('#f0e3cb') + gach(1000, '#c9a878', '#a8895f')
        s += net(`M40 70Q512 ${f(100 + 4 * S(ta * 4))} 984 70`, '#8a6a44', 9)
        sau(mo(h, s))
        let o = hop(x0 - 40, y1 + 6, x1 + 40, y1 + 46, 14, '#b9854e') + hop(x0, y1 + 46, x0 + 40, 1040, 6, '#8a5630') + hop(x1 - 40, y1 + 46, x1, 1040, 6, '#8a5630')
        o += hop(x0, y0, x1, y1 + 12, 26, '#7a4a24') + hop(x0 + 6, y0 + 4, x1 - 6, y1 - 6, 20, '#c98d50')
        // Hình cá khắc nổi, đầu quay sang trái.
        const caVan = (mau, khac) => G(520, cy - 4, 0, -1.1, veCa(mau, khac), 1.1)
        o += G(8, 10, 0, 1, caVan('#8a5630', '#8a5630')) + caVan('#edbd80', '#9a6634')
        const rx = this.lan(ta)
        if (ta > 0.55) o += `<svg x="${x0}" y="${y0}" width="${f(Math.max(0, rx - x0))}" height="${y1 - y0}" viewBox="${x0} ${y0} ${f(Math.max(0.1, rx - x0))} ${y1 - y0}">${caVan(M.muc, '#c98d50')}</svg>`
        const lan = khoang(ta, 0.3, 1.75, 0.2)
        if (lan > 0.01) o += mo(lan, net(`M${f(rx)} 560V${y0 + 10}`, '#6b6f78', 18) + hop(rx - 30, y0 + 8, rx + 30, y1 - 14, 28, '#3c3a42', vienGiay(8)) + net(`M${f(rx - 12)} ${y0 + 36}V${y1 - 44}`, '#7a7884', 10))
        // Tờ giấy: trượt vào, miết, rồi lật ra mặt in.
        const vao = muot((ta - 1.95) / 0.35), lat = muot((ta - 3.9) / 0.75), treo = muot((ta - 5.55) / 0.4)
        const to = (mat, nhay, ma = '') => hop(-310, -130, 310, 130, 8, '#fffdf6', `stroke="#c4bba6" stroke-width="5"`) + (mat ? G(-10, 0, 0, 1.12, veCa(M.muc, '#fffdf6', nhay), 1.12) : ma)
        if (ta > 1.95 && lat <= 0) {
          const ma = mo(0.45 * muot((ta - 2.5) / 0.6), G(8, -4, 0, -1.1, net(CA, '#b5ab98', 9) + cham(126, -22, 24, '#b5ab98'), 1.1))
          o += G(tron(1400, 520, vao), cy - 4, 0, 1, to(false, 0, ma))
          const goc = muot((ta - 3.55) / 0.3)
          if (goc > 0.01) { const L = 150 * goc, X = 210, Y = cy - 4 + 130; o += mien(`M${X} ${f(Y - L)}L${f(X + L)} ${Y}H${X}Z`, '#c98d50') + mien(`M${X} ${f(Y - L)}L${f(X + L)} ${Y}L${f(X + L * 0.92)} ${f(Y - L * 0.95)}Z`, '#fffdf6', `stroke="#b5ab98" stroke-width="6" stroke-linejoin="round"`) + net(`M${f(X + L * 0.62)} ${f(Y - L * 0.55)}l${f(L * 0.2)} ${f(-L * 0.2)}`, M.muc, 14) }
        }
        const toTren = (X, Y, k, nhay) => G(X, Y, 0, k, to(true, nhay), k)
        if (lat > 0) {
          const kx = C(PI * lat), X = tron(tron(520, 800, muot(lat * 2)), 512, muot(lat * 2 - 1)), Y = tron(cy - 4, 166, lat) - 60 * treo * 0, k = tron(1, 0.76, lat)
          const nhay = khoang(ta, 5.0, 5.4, 0.05)
          if (treo <= 0) o += G(X, Y, 0, k * (Math.abs(kx) < 0.06 ? 0.06 : Math.abs(kx)), to(lat > 0.5, nhay), k)
          else o += toTren(512, tron(166, 178, treo), tron(0.76, 0.5, treo), nhay)
        }
        for (const [i, X] of [178, 846].entries()) { const u = nay((ta - 5.95 - i * 0.4) / 0.4); if (u > 0.01) o += toTren(X, 178, 0.5 * u, 0) }
        if (treo > 0.5) for (const [i, X] of [178, 512, 846].entries()) if (i === 1 || ta > 6.1 + (i ? 0.4 : 0)) for (const d of [-110, 110]) o += hop(X + d - 12, 70, X + d + 12, 130, 8, '#d9a05b', vienGiay(5))
        if (ta > 1.95 && ta < 3.4) { const mi = khoang(ta, 2.3, 3.3, 0.15), [X, Y] = this.miet(ta); o += mo(mi, hop(X - 16, Y - 56, X + 16, Y - 10, 10, '#8a5630') + E(X, Y, 62, 36, M.son, vienGiay(7)) + E(X, Y - 8, 36, 14, '#e8714a')) }
        o += toe(512, 176, (ta - 4.65) / 0.4, { n: 10, r: 260, d: 46, w: 12, mau: '#d98a1e' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 辑: cắt, bỏ ô hỏng, dán lại, chiếu liền mạch ================= */
  const KHUNG_X = [152, 332, 512, 692, 872], CAT = [0.6, 0.9, 1.2, 1.5], PY = 590
  /** Hình trong một ô phim, khung 144×124 quanh tâm. */
  const hinhPhim = (i, t = 0) => {
    const nenO = (mau) => hop(-72, -62, 72, 62, 8, mau), dat = mien('M-72 28Q0 10 72 28V54Q72 62 64 62H-64Q-72 62-72 54Z', '#a8703c')
    if (i === 0) return nenO('#cfe8ef') + dat + E(0, 34, 22, 15, '#f4d29a', `stroke="#6b4424" stroke-width="5"`)
    if (i === 1) return nenO('#cfe8ef') + dat + net('M0 30V-6', '#4d8a3c', 11) + mien('M0-2Q-44 4-46-34Q-6-36 0-2ZM0-8Q4-48 44-44Q42-8 0-8Z', '#6cab4e')
    if (i === 2) { let s = nenO('#8d8b95'); for (let j = 0; j < 22; j++) { const k = (j * 37 + Math.floor(t * 9) * 23) % 110; s += hop(-68 + ((k * 13) % 110), -56 + ((j * 29 + k) % 104), -68 + ((k * 13) % 110) + 26, -56 + ((j * 29 + k) % 104) + 10, 1, ['#fffdf6', '#3c3a42', '#c9c7d0'][j % 3]) } return s + net('M-30-30L30 30M30-30L-30 30', M.son, 17) }
    if (i === 3) return nenO('#cfe8ef') + dat + hop(-9, -6, 9, 36, 3, '#8a5630') + cham(0, -22, 30, '#4d8a3c') + cham(-26, -6, 22, '#4d8a3c') + cham(26, -6, 22, '#4d8a3c')
    return nenO('#cfe8ef') + dat + net('M0 34V-6', '#4d8a3c', 10) + [0, 1, 2, 3, 4].map((j) => { const a = (j * 2 * PI) / 5 - PI / 2; return cham(f(26 * C(a)), f(-18 + 26 * S(a)), 18, '#e8577a') }).join('') + cham(0, -18, 16, '#f3bf3f')
  }
  const phim = (i, t) => hop(-90, -90, 90, 90, 6, '#3c3a42') + [-66, -22, 22, 66].map((X) => hop(X - 9, -83, X + 9, -70, 3, '#fffdf6') + hop(X - 9, 70, X + 9, 83, 3, '#fffdf6')).join('') + hinhPhim(i, t)
  CANH.辑 = {
    lon: 2.75, dat: 1000, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 190, them: ['mieng 0.2 ngang 2.2 cuoi 4.4 o 4.9 cuoi 8.4'] } },
    dien: [],
    mucX(ta) { return moc(ta, [[0, 260], [0.5, 138], [0.68, 138], [0.9, 318], [0.98, 318], [1.2, 498], [1.28, 498], [1.5, 678], [1.7, 678], [2.1, 400], [2.45, 400], [2.95, 640], [3.6, 640], [4.3, 512], [9, 512]])[0] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.nhinRot = 0; p.dx += (this.mucX(ta) - m.x) / m.s
      p.gy = -0.9
      const keo = khoang(ta, 0.25, 1.85, 0.2)
      let nhich = 0; for (const t of CAT) nhich += xung(ta, t - 0.14, t + 0.08)
      toi(m, p, 'P', this.mucX(ta) + 104, 752 - 34 * nhich, keo, { k: 0.8 })
      // Nhấc ô hỏng ném vào thùng.
      const nhac = khoang(ta, 1.95, 2.75, 0.18), v = muot((ta - 2.35) / 0.35)
      toi(m, p, 'P', tron(504, 640, v), tron(690, 640, v), nhac, { k: 0.6 })
      // Ăn bắp.
      const an = muot((ta - 4.5) / 0.3)
      if (an > 0) {
        const u = ((ta - 4.5) % 1.0) / 1.0, len1 = muot(u / 0.45) * (1 - muot((u - 0.7) / 0.3))
        const [X, Y] = m.raSan(p, [-10, -36]); toi(m, p, 'T', tron(318, X, len1), tron(878, Y, len1), an, { k: 0.9 })
        p.gy = -1
      }
      if (ta > 6.4) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), bat = muot((ta - 4.35) / 0.3), buoc = Math.max(0, Math.min(3, Math.floor((ta - 4.45) / 0.65)))
        let s = nen('#6f7890') + gach(960, '#4f566b', '#434a5e')
        s += hop(172, 26, 852, 430, 20, '#2b2a31', vienGiay(8)) + hop(196, 48, 828, 408, 8, bat > 0.5 ? '#cfe8ef' : '#484652')
        const THU = [0, 1, 3, 4]
        if (bat > 0.01) {
          const u = kep((ta - 4.45 - buoc * 0.65) / 0.2)
          let t = ''; const manh = (i) => G(512, 228, 0, 2.62, hinhPhim(i), 2.86)
          if (buoc > 0 && u < 1) t += manh(THU[buoc - 1])
          t += mo(buoc > 0 ? u : 1, manh(THU[buoc]))
          s += mo(bat, t)
          s += mo(bat, mien('M196 420L120 470H904L828 420Z', '#fff6c8', 'opacity="0.25"'))
          for (const [X, Y, d] of [[236, 92, 0], [786, 120, 0.3], [760, 340, 0.55]]) s += lapLanh(X, Y, 28 * khoang(ta, 6.45 + d, 7.1 + d, 0.2))
        }
        s += hop(30, 468, 994, 712, 22, '#e8f3f5', `stroke="#9fb2bd" stroke-width="12"`)
        sau(mo(h, s))
        let o = ''
        const roi = muot((ta - 2.35) / 0.45), gan = muot((ta - 2.85) / 0.65)
        const c = CAT.map((t) => muot((ta - t) / 0.12))
        KHUNG_X.forEach((X0, j) => {
          let tach = 0; c.forEach((v, i) => (tach += i < j ? v * 7 : -v * 7))
          let X = X0 + tach, Y = PY, g = 0, k = 1
          if (j === 2) { const nhac = muot((ta - 2.1) / 0.25); Y = PY - 50 * nhac; if (roi > 0) { X = tron(X, 900, roi); Y = tron(PY - 50, 872, roi) - 90 * S(roi * PI); g = 200 * roi; k = 1 - 0.55 * roi } if (ta > 2.82) return }
          else { const moi = [242, 422, 0, 602, 782][j]; X = tron(X, moi, gan) }
          o += G(X, Y, g, k, phim(j, ta))
          if (bat > 0.5 && j !== 2 && THU[buoc] === j) o += hop(X - 93, Y - 93, X + 93, Y + 93, 10, 'none', `stroke="#f3bf3f" stroke-width="12"`)
        })
        // Đường cắt "xoẹt".
        CAT.forEach((t, i) => { const X = 242 + i * 180, u = (ta - t) / 0.25; if (u > 0 && u < 1) o += net(`M${X} ${f(PY - 120)}V${f(PY + 120)}`, '#f3bf3f', 16 * (1 - u)) + lapLanh(X, PY - 116, 34 * (1 - u)) })
        // Băng dính.
        ;[332, 512, 692].forEach((X, i) => { const u = nay((ta - 3.55 - i * 0.17) / 0.28); if (u > 0.01) o += G(X, PY, 8 - i * 6, tron(1.8, 1, Math.min(1, u)), hop(-17, -74, 17, 74, 3, '#f3d37a', 'opacity="0.82" stroke="#c9a23c" stroke-width="3"')) })
        // Kéo ở chót tua.
        const keo = khoang(ta, 0.25, 1.85, 0.2)
        if (keo > 0.01) {
          const [X, Y] = m.raSan(the.muc, the.muc.tay.P.c); let mo1 = 22
          for (const t of CAT) mo1 *= 1 - xung(ta, t - 0.1, t + 0.1)
          const luoi = (q) => G(X, Y - 34, q * mo1, 1, net('M0 0L0-62', '#56616b', 17) + net('M0-4L0-58', '#c9d3d6', 7) + net(`M0 4L${q * 14} 26`, M.son, 11) + cham(q * 18, 36, 14, 'none', `stroke="${M.son}" stroke-width="10"`))
          o += mo(keo, luoi(-1) + luoi(1) + cham(f(X), f(Y - 34), 8, '#56616b'))
        }
        // Thùng rác.
        o += mo(1 - muot((ta - 4.0) / 0.3), mien('M836 850H968L952 1000H852Z', '#8e98a3', vienGiay(8)) + hop(824, 830, 980, 858, 10, '#5d6873') + net('M870 880V972M902 880V972M934 880V972', '#5d6873', 10))
        o += toe(900, 846, (ta - 2.8) / 0.35, { n: 6, r: 50, d: 36, w: 10, mau: '#fffdf6', g0: -170, g1: -10 })
        // Hộp bắp rang.
        const bap = nay((ta - 4.2) / 0.4)
        if (bap > 0.01) {
          let b = ''; for (const [X, Y] of [[-40, -74], [-12, -92], [20, -86], [46, -70], [2, -70], [-24, -68], [28, -66]]) b += cham(X, Y, 22, '#fbe9a6', `stroke="#c9a23c" stroke-width="4"`)
          b += mien('M-62-68H62L48 70H-48Z', '#fffdf6', vienGiay(7)) + [-42, -2, 38].map((X) => mien(`M${X - 10}-68H${X + 14}L${X * 0.77 + 9} 70H${X * 0.77 - 8}Z`, M.son)).join('')
          o += G(318, 924, 0, Math.min(1.1, bap), b)
          const u = ((ta - 4.5) % 1.0) / 1.0
          if (ta > 4.5 && u > 0.08 && u < 0.62) { const [X, Y] = m.raSan(the.muc, the.muc.tay.T.c); o += cham(f(X), f(Y - 10), 20, '#fbe9a6', `stroke="#c9a23c" stroke-width="4"`) }
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 订: gọi điện giữ bàn, đúng giờ tới ngồi đúng bàn ấy ================= */
  CANH.订 = {
    lon: 2.3, dat: 910, D: 8.6,
    vai: {
      dt: { ai: 'dienban', x: 70, y: 824, lon: 0.42 },
      muc: { ai: 'muctinh', x: 232, lon: 1.18, them: ['mieng 0.2 cuoi 0.6 ha 1.8 cuoi 4 ngang 5.2 cuoito 8.6'] },
      boi: { ai: 'mucboiban', x: 706, y: 560, lon: 0.8 },
      k1: { ai: 'muctinh', x: 500, y: 668, lon: 0.64, them: ['aomau cam'] },
      k2: { ai: 'muctinh', x: 920, y: 668, lon: 0.64, them: ['aomau luc'] },
      la: { ai: 'muctinh', x: 1140, y: 988, lon: 0.76, rieng: 1, them: ['aomau tia'] },
    },
    dien: [],
    boiCho(ta) { return moc(ta, [[0, 706, 560], [2.25, 706, 560], [2.65, 706, 796], [4.75, 706, 796], [5.2, 706, 462], [9, 706, 462]]) },
    mucCho(ta) { return moc(ta, [[0, 232, 910], [5.15, 232, 910], [5.65, 420, 1066], [6.2, 590, 1060], [6.5, 660, 776], [6.75, 706, 848], [9, 706, 848]]) },
    khachX(ta) { return moc(ta, [[0, 1140], [3.75, 1140], [4.25, 890], [4.7, 890], [5.2, 1160], [9, 1160]])[0] },
    sua(the, ta, vai) {
      const dat = (ten, X, Y) => { const p = the[ten], m = vai[ten].m; p.dx += (X - m.x) / m.s; p.dy += (Y - m.y) / m.s }
      for (const k in the) the[k].nhinRot = 0
      // Mực gọi điện rồi đi vào quán.
      const p = the.muc, m = vai.muc.m, [X, Y] = this.mucCho(ta), di = khoang(ta, 5.15, 6.75, 0.15)
      dat('muc', X, Y); p.dy -= 16 * Math.abs(S(ta * 10)) * di; p.rot += 4 * S(ta * 10) * di; if (ta > 5.2) p.dat = 0
      const goi = khoang(ta, 0.3, 2.1, 0.2)
      buong(p, 'T', [-42, -58], goi, { k: 1 }); p.rot -= 4 * goi
      if (goi > 0.5) { p.gx = 0.5; p.gy = -0.4 } else if (ta < 5.15) { p.gx = 0.9; p.gy = -0.3 }
      if (ta > 2.2 && ta < 4) p.mat = 'vui'
      if (ta > 6.9) { p.mat = 'vui'; const v = muot((ta - 6.9) / 0.3); buong(p, 'P', [50, -96 + 8 * S(ta * 9)], v) }
      // Bồi bàn.
      const b = the.boi, mb = vai.boi.m, [bx, by] = this.boiCho(ta)
      dat('boi', bx, by); b.dat = 0
      b.gx = ta < 3.9 ? -0.6 : ta < 4.8 ? 0.8 : -0.5
      b.dy += 10 * xung(ta, 2.0, 2.25); b.q += 0.08 * xung(ta, 2.0, 2.25)
      const bay = khoang(ta, 2.7, 3.55, 0.18); toi(mb, b, 'T', 640, 800, bay, { k: 0.7 }); toi(mb, b, 'P', 782, 800, bay, { k: 0.7 })
      const lac = khoang(ta, 4.15, 4.75, 0.12); b.rot += 12 * S((ta - 4.15) * 16) * lac; b.dx += (7 * S((ta - 4.15) * 16) * lac) / 1
      buong(b, 'P', [54, -62], lac, { k: 0.3 }); if (lac > 0.5) b.mat = 'ngu'
      if (ta > 6.9) b.mat = 'vui'
      // Hai bàn đã có khách.
      for (const [ten, s] of [['k1', 1], ['k2', -1]]) { const q = the[ten]; q.dat = 0; q.gx = 0.7 * s * (ta < 4 ? 1 : -0.4); q.rot += 4 * s * S(ta * 2.6 + s); if (ta > 7 && ta < 8.3) q.gx = ten === 'k1' ? 0.9 : -0.9 }
      const l = the.la, lx = this.khachX(ta), dl = khoang(ta, 3.75, 4.25, 0.1) + khoang(ta, 4.7, 5.2, 0.1)
      dat('la', lx, vai.la.m.y); l.hien = ta > 3.7 && ta < 5.25 ? 1 : 0; l.dy -= 14 * Math.abs(S(ta * 12)) * dl; l.gx = ta < 4.7 ? -0.9 : 0.9; if (ta > 4.4) { l.q += 0.07; l.mat = 'ngu' }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), M2 = x.vai
      return (ta, the, { hien }) => {
        const h = kep(hien), gio = ta >= 5.0 ? '7:00' : '6:00'
        let s = nen('#f6e2c0') + gach(424, '#e0bd8b', '#b08657') + net('M366 620H1044M366 830H1044M590 424V620M830 424V620M490 620V830M730 620V830M960 620V830M610 830V1044M860 830V1044', '#d3ab76', 6) + [[500, 742, 74], [920, 742, 74], [706, 928, 96], [...this.boiCho(ta), 60]].map(([X, Y, r]) => E(X, Y, r, 13, '#c79c64')).join('') + hop(-20, -20, 366, 880, 0, '#dbe9ec') + hop(-20, 880, 366, 1044, 0, '#c2d3d8') + net('M366 -20V1044', '#8a6a44', 20)
        // Đèn quán và đồng hồ tường.
        for (const X of [480, 950]) s += net(`M${X} -20V110`, '#8a6a44', 7) + mien(`M${X - 56} 170Q${X - 46} 108 ${X} 108T${X + 56} 170Z`, M.son) + E(X, 176, 30, 12, '#ffe58a')
        const lat = 1 - 0.85 * xung(ta, 4.9, 5.15)
        s += hop(588, 120, 832, 236, 20, '#3c3a42', vienGiay(8)) + G(710, 178, 0, 1 + 0.16 * xung(ta, 5.05, 5.5), so(0, 0, gio, 80, ta >= 5 ? '#ffd23c' : '#fffdf6'), lat)
        s += toe(710, 178, (ta - 5.05) / 0.45, { n: 10, r: 140, d: 40, w: 10, mau: '#d98a1e' })
        const ban = (X, Y, w, khan, soc) => hop(X - 14, Y + 40, X + 14, Y + 92, 4, '#8a5630') + hop(X - 50, Y + 84, X + 50, Y + 100, 8, '#8a5630') + mien(`M${X - w} ${Y}H${X + w}L${X + w - 8} ${Y + 58}Q${X + w * 0.66} ${Y + 40} ${X + w * 0.33} ${Y + 58}T${X - w * 0.33} ${Y + 58}T${X - w + 8} ${Y + 58}Z`, khan, `stroke="${soc}" stroke-width="7" stroke-linejoin="round"`)
        const dia = (X, Y) => E(X, Y - 4, 40, 9, '#8fc0d4') + E(X, Y - 10, 24, 8, '#d98a3a')
        let o = ban(500, 640, 88, '#fffdf6', '#c9bfa6') + dia(500, 640) + ban(920, 640, 88, '#fffdf6', '#c9bfa6') + dia(920, 640)
        const truocBan = o
        o = ''
        const do1 = ta > 3.1 && ta < 4.1 && (ta - 3.1) % 0.34 < 0.2
        o += ban(706, 826, 118, do1 ? '#e8695a' : '#fffdf6', ta > 3.1 ? M.son : '#c9bfa6')
        // Biển giữ bàn và bông hoa.
        const b1 = muot((ta - 2.95) / 0.25), b2 = muot((ta - 3.25) / 0.25)
        if (b1 > 0.01) o += G(628, tron(770, 826, b1), 0, b1, mien('M-36 0L-28-64H28L36 0Z', '#3c3a42', vienGiay(6)) + cham(0, -34, 22, '#fffdf6') + net('M0-34V-50M0-34L10-27', M.muc, 5))
        if (b2 > 0.01) o += G(794, tron(770, 826, b2), 0, b2, mien('M-18 0L-24-34H24L18 0Z', '#5a8fb8', vienGiay(6)) + net('M0-34V-66', '#4d8a3c', 8) + [0, 1, 2, 3, 4].map((j) => cham(f(16 * C(j * 1.26)), f(-72 + 16 * S(j * 1.26)), 11, '#e8577a')).join('') + cham(0, -72, 10, '#f3bf3f'))
        o += toe(706, 800, (ta - 3.5) / 0.4, { n: 8, r: 120, d: 36, w: 10, mau: M.son, g0: -170, g1: -10 })
        // Mực còn đi phía trước thì bàn giữa nằm sau nhân vật.
        const giua = o, sauMuc = ta > 5.2 && ta < 6.5
        o = truocBan + (sauMuc ? '' : giua)
        sau(mo(h, s + (sauMuc ? giua : '')))
        // Bàn để điện thoại, dây và ống nghe.
        o += hop(2, 826, 140, 850, 8, '#8a5630') + net('M26 850V1000M116 850V1000', '#8a5630', 16)
        const goi = khoang(ta, 0.3, 2.1, 0.2), p = the.muc, m = M2.muc.m
        const [hx, hy] = goi > 0.01 ? m.raSan(p, p.tay.T.c) : [70, 760]
        const nx = tron(70, hx, goi), ny = tron(756, hy, goi)
        const day = `M46 792C-10 900 ${f(nx - 40)} ${f(ny + 190)} ${f(nx)} ${f(ny + 40)}`
        if (ta < 5.2) o += mo(goi, net(day, M.muc, 7)) + G(nx, ny, tron(90, 8, goi), 1, mien('M-17-52Q4-62 16-46Q18-34 6-30Q0-18 0 0T6 30Q18 34 16 46Q4 62-17 52Q-28 26-28 0T-17-52Z', M.son, vienGiay(6)))
        for (let i = 0; i < 3; i++) if (ta > 0.6 && ta < 1.9) { const u = (ta * 2.2 + i / 3) % 1; o += mo(1 - u, net(`M${f(70 - 10 - 40 * u)} ${f(690 - 20 * u)}q${f(-12)} 22 0 44`, '#56616b', 7)) }
        // Bong bóng: cái bàn và giờ hẹn.
        const bong = nay((ta - 0.55) / 0.35) * (1 - muot((ta - 2.05) / 0.2))
        if (bong > 0.01) o += G(190, 470, 0, bong, mien('M-60 62L-20 118L2 66Z', '#fffdf6') + hop(-164, -90, 164, 74, 60, '#fffdf6', `stroke="#9fb2bd" stroke-width="8"`) + mien('M-134-36H-42V-20H-134Z', '#8a5630') + net('M-88-22V22M-114 24H-62', '#8a5630', 12) + so(58, -8, '7:00', 64, M.son))
        const moi = muot((ta - 6.85) / 0.3)
        for (const [X, Y, d] of [[610, 560, 0], [820, 590, 0.2], [800, 470, 0.45]]) o += lapLanh(X, Y, 28 * moi * (0.6 + 0.4 * S((ta + d) * 6)))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 综: sáu sợi chỉ bện thành một dây thừng ================= */
  const SOI = ['#d0392d', '#ef8a22', '#f0bd28', '#4f9246', '#3d77b8', '#8a55a6']
  const DAU_SOI = [[-40, 30], [-40, 990], [250, -40], [1064, 40], [1064, 990], [690, -40]]
  const PHAI = [120, 690, 250, 590, 420, 330]
  CANH.综 = {
    lon: 3, dat: 966, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 430, them: ['mieng 0.2 o 2.2 cuoi 5.6 rang 6.5 cuoito 7.8'] } },
    dien: [],
    dau(ta) { return tron(100, 880, muot((ta - 2.2) / 2.7)) },
    treo(ta) { return muot((ta - 5.55) / 0.3) },
    /** Dây trĩu xuống chỗ mực đu vào. */
    triu(ta, X) { const u = this.treo(ta); if (u <= 0) return 0; const v = 70 * muot((ta - 5.75) / 0.25) + 34 * rung(ta, 5.95, 11, 2.6) + 10 * rung(ta, 6.8, 12, 3); return v * Math.max(0, 1 - ((X - 430) / (X < 430 ? 360 : 470)) ** 2) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, u = this.treo(ta)
      p.nhinRot = 0
      p.gy = -1; p.gx = ta < 2.2 ? -0.5 : kep((this.dau(ta) - 430) / 400) * (ta < 5.3 ? 1 : 0)
      // Nhảy lên bám dây.
      const nhun = xung(ta, 5.3, 5.6); p.q += 0.14 * nhun
      if (u > 0) {
        const Y = 372 + this.triu(ta, 430), cao = m.y - Y - 172 * m.s
        p.dy -= (cao * u) / m.s; p.dat = 1 - 0.6 * u
        p.rot += 5 * S((ta - 6) * 4.2) * muot((ta - 6) / 0.4)
        toi(m, p, 'P', 430 + 118, Y, u, { k: 0.3 }); toi(m, p, 'T', 430 - 118, Y, u, { k: 0.3 })
        p.chan = (i, c) => [c[0] + 7 * S(ta * 9 + i) * u, c[1] + 4 * u]
      }
      if (ta > 6.4) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), X1 = this.dau(ta), Y0 = 372, W = (2 * PI) / 300
        sau(mo(h, nen('#f2e8d2') + gach(966, '#d9c29a', '#b9975f')))
        const yi = (i, X) => Y0 + 56 * S(X * W + (i * PI) / 3) * Math.min(1, (X - 92) / 60, 0.3 + (880 - X) / 90) + this.triu(ta, X)
        const soi = (d, i, w = 30) => net(d, '#fffdf6', w + 10) + net(d, SOI[i], w)
        let o = ''
        // Sợi còn rời.
        const tu = muot((ta - 0.8) / 1.2), sang = muot((ta - 1.7) / 0.7), het = muot((ta - 4.4) / 0.6)
        if (het < 1) for (let i = 0; i < 6; i++) {
          const [ax, ay] = DAU_SOI[i]
          const P = X1 > 101 ? [X1, yi(i, X1)] : [tron(tron(ax, 512, 0.62) + 40 * S(ta * 3 + i), 100, tu), tron(tron(ay, 512, 0.62) + 40 * C(ta * 2.6 + i), Y0 + (i - 2.5) * 9, tu)]
          let E1 = [tron(ax, 1080, sang), tron(ay, PHAI[i], sang)]
          if (het > 0) E1 = [tron(E1[0], P[0], het), tron(E1[1], P[1], het)]
          const dx = E1[0] - P[0], dy = E1[1] - P[1], L = Math.hypot(dx, dy) || 1, q = Math.min(90, L * 0.25), nx = -dy / L, ny = dx / L, w1 = q * S(ta * 4 + i * 1.7), w2 = -q * S(ta * 3.4 + i)
          o += soi(`M${f(P[0])} ${f(P[1])}C${f(P[0] + dx * 0.33 + nx * w1)} ${f(P[1] + dy * 0.33 + ny * w1)} ${f(P[0] + dx * 0.66 + nx * w2)} ${f(P[1] + dy * 0.66 + ny * w2)} ${f(E1[0])} ${f(E1[1])}`, i, 22)
        }
        // Dây bện: nửa khuất vẽ trước, nửa lộ vẽ sau.
        if (X1 > 112) {
          const truoc = [], sauDay = []
          for (let i = 0; i < 6; i++) {
            let d = '', phia1 = null
            const xong = () => { if (d) (phia1 ? truoc : sauDay).push([d, i]) }
            for (let X = 100; X < X1 + 17; X += 17) {
              const XX = Math.min(X, X1), P = `${f(XX)} ${f(yi(i, XX))}`, mat = C(XX * W + (i * PI) / 3) >= 0
              if (mat !== phia1) { if (d) { d += `L${P}`; xong() } d = `M${P}`; phia1 = mat } else d += `L${P}`
            }
            xong()
          }
          o += sauDay.map(([d, i]) => soi(d, i, 34)).join('') + truoc.map(([d, i]) => soi(d, i, 34)).join('')
          const y0 = Y0 + this.triu(ta, 100)
          o += hop(64, y0 - 46, 118, y0 + 46, 18, '#8a5630', vienGiay(8)) + net(`M80 ${f(y0 - 40)}V${f(y0 + 40)}M100 ${f(y0 - 40)}V${f(y0 + 40)}`, '#c98d50', 9)
        }
        // Đầu dây mở mắt.
        const k = nay((ta - 4.9) / 0.35)
        if (k > 0.01) {
          const Y = Y0 + this.triu(ta, 890)
          let t = cham(0, 0, 88, '#e3ab63', vienGiay(9)) + net('M-62-52Q0-84 62-52M-70 50Q0 92 70 50', '#8a5630', 10)
          t += doiMat(0, -12, 32, 18, ta > 6.6 ? 'vui' : ta > 5.9 && ta < 6.6 ? 'nham' : 'mo', -0.5, 0.6) + net(ta > 5.9 && ta < 6.6 ? 'M-24 38h48' : 'M-24 32q24 26 48 0', M.muc, 10)
          o += G(890, Y, 0, k, t)
        }
        o += toe(890, Y0, (ta - 5.0) / 0.45, { n: 9, r: 112, d: 40, w: 12, mau: '#d98a1e' })
        for (const [X, Y, d] of [[210, 210, 0], [660, 230, 0.25], [800, 600, 0.5]]) o += lapLanh(X, Y, 34 * khoang(ta, 6.5 + d * 0.5, 7.6, 0.2))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 统: vệt sáng quét qua, năm kiểu thành một ================= */
  const TX = [122, 317, 512, 707, 902]
  const AO_M = 'M-25-35Q0-28 25-35L30-7Q0 1-30-7Z'
  const AO = [
    mien(AO_M, '#fffdf6') + net('M-26-28Q0-21 26-28M-28-18Q0-11 28-18M-29-8Q0-1 29-8', '#d0392d', 4.5),
    mien('M-30-36Q0-30 30-36L38-4L19-12L0 4L-19-12L-38-4Z', '#f0bd28') + net('M-31-16l12 6 19 9 19-9 12-6', '#b57c1f', 3),
    mien(AO_M, '#8a55a6') + mien('M0-31L-12-38V-24ZM0-31L12-38V-24Z', '#f4d29a') + cham(0, -31, 3.4, '#b57c1f'),
    mien('M-22-26H22L29-5Q0 2-29-5Z', '#ef8a22') + net('M-17-26L-23-38M17-26L23-38', '#ef8a22', 6) + cham(-14, -22, 3, '#fffdf6') + cham(14, -22, 3, '#fffdf6'),
    mien(AO_M, '#4f9246') + [[-17, -26], [2, -18], [18, -24], [-9, -9], [14, -8]].map(([a, b]) => cham(a, b, 4.4, '#fffdf6')).join(''),
  ]
  const BONG = [0, 1, 2, 3, 4].map((j) => cham(f(9 * C(j * 1.26)), f(9 * S(j * 1.26)), 7, '#e8577a')).join('') + cham(0, 0, 6, '#f0bd28')
  const MU = [
    mien('M-27-100Q-26-134 0-134T27-100Z', '#d0392d') + hop(-30, -108, 30, -96, 5, '#8c2a22') + cham(0, -138, 9, '#fffdf6'),
    E(0, -103, 46, 9, '#e9c46a') + mien('M-23-105Q-20-132 0-132T23-105Z', '#e9c46a') + net('M-23-110H23', '#8a5630', 6),
    hop(-36, -106, 36, -97, 4, '#4d3560') + hop(-21, -150, 21, -103, 4, '#8a55a6') + hop(-21, -118, 21, -108, 0, '#f0bd28'),
    mien('M-27-99Q-26-130 0-130T27-99Z', '#ef8a22') + mien('M20-112Q44-110 46-98Q30-100 20-100Z', '#c4641a') + cham(0, -130, 5, '#c4641a'),
    mien('M-29-98Q-28-120 0-120T29-98Z', '#4f9246') + net('M-28-101H28', '#35692f', 6),
  ]
  const MU_DP = mien('M-28-100Q-27-134 0-134T28-100Z', '#2f64a0') + mien('M-30-106H30L36-97Q0-92-36-97Z', '#1f4773') + cham(0, -117, 8, '#f0bd28')
  const AO_DP = mien(AO_M, '#3d77b8', `stroke="#1f4773" stroke-width="2"`) + mien('M-11-35L0-23L11-35L7-37L0-31L-7-37Z', '#fffdf6') + net('M0-22V-4', '#1f4773', 2.4) + cham(-6, -18, 2.8, '#f0bd28') + cham(-6, -9, 2.8, '#f0bd28')
  const LOC = [[4, -20], [1, 8], [0, -44], [-1, 14], [-4, -8]]
  CANH.统 = {
    lon: 2.6, dat: 740, D: 8,
    vai: Object.fromEntries(TX.map((X, i) => [`m${i}`, { ai: 'muctinh', x: X, them: ['mieng 0.2 cuoi 8'] }])),
    dien: [],
    tia(ta) { return tron(-10, 1034, kep((ta - 2.0) / 1.6)) },
    sua(the, ta, vai) {
      TX.forEach((X, i) => {
        const p = the[`m${i}`], m = vai[`m${i}`].m, roi = muot((this.tia(ta) - X) / 50), lo = (1 - roi) * muot((ta - 0.4) / 0.3)
        const [rot, dy] = LOC[i]
        p.nhinRot = 0
        p.rot += (rot + (i % 4 ? 4 : 2) * S(ta * 5 + i * 2.1)) * lo; p.dy += (dy - 8 * Math.abs(S(ta * 6 + i * 1.7))) * lo
        const tay = [[[-42, -88], [30, -20]], [[-30, -18], [40, -108]], [[-40, -48], [40, -48]], [[-42, -108], [40, -16]], [[-30, -16], [42, -64]]][i]
        buong(p, 'T', tay[0], lo); buong(p, 'P', tay[1], lo)
        p.gx = [0.9, -0.8, 0, 0.8, -0.9][i] * lo
        buong(p, 'T', [-31, -12], roi, { k: 0.5 }); buong(p, 'P', [31, -12], roi, { k: 0.5 })
        p.q -= 0.09 * xung(this.tia(ta), X - 10, X + 130)
        // Giậm chân cùng nhịp.
        const giam = khoang(ta, 3.95, 5.25, 0.1), u = ((ta - 4.0) % 0.42) / 0.42
        if (giam > 0) { p.dy -= 26 * S(kep(u) * PI) * giam; p.q += 0.06 * xung(u, 0.82, 1.1) * giam }
        if (ta > 4.0 && ta < 5.3) p.mat = 'vui'
      })
      const cuoi = the.m4, giau = muot((ta - 5.65) / 0.3) * (1 - muot((ta - 6.15) / 0.3)), sau = muot((ta - 6.2) / 0.3)
      if (ta > 5.4) { cuoi.gx = ta < 6.2 ? -0.9 : 0; cuoi.gy = ta < 6.2 ? -0.6 : 0 }
      buong(cuoi, 'P', [30, -108], giau, { k: 0.6 }); buong(cuoi, 'P', [8, -14], sau, { k: 1 })
      if (ta > 6.3) cuoi.mat = 'vui'
      for (const i of [0, 1, 2, 3]) { const q = the[`m${i}`]; if (ta > 5.5 && ta < 6.5) q.gx = 0.95 }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = TX.map((_, i) => x.vai[`m${i}`].m)
      return (ta, the, { hien }) => {
        const h = kep(hien), tia = this.tia(ta)
        let s = nen('#f4ead2') + gach(740, '#d9c29a', '#b9975f') + hop(-20, 776, 1044, 806, 0, '#c9ab7a')
        for (const X of TX) s += E(X, 760, 82, 14, '#b9975f')
        for (const X of TX) for (let j = 0; j < 3; j++) for (const q of [-1, 1]) s += khoi(X + q * 92, 742, (ta - 4.34 - j * 0.42) / 0.3, 34, '#fffdf6')
        if (ta > 2 && ta < 3.75) s += net(`M${f(tia)} 130V830`, '#f0bd28', 46) + net(`M${f(tia)} 130V830`, '#fff0a8', 18)
        sau(mo(h, s))
        let o = ''
        TX.forEach((X, i) => {
          const p = the[`m${i}`], mt = MM[i].maTran(p), doi = tia > X + 25
          let t = (doi ? AO_DP : AO[i]) + (doi ? MU_DP : MU[i])
          // Bông hoa còn sót trên mũ con cuối.
          if (i === 4 && ta < 5.9) t += G(17, -122, 0, ta > 5.3 ? 1.25 + 0.25 * xung(ta, 5.35, 5.6) : 1, BONG)
          o += `<g transform="matrix(${mt.map((v) => v.toFixed(3)).join(' ')})">${t}</g>`
          if (ta >= 5.9 && i === 4 && ta < 6.5) { const [a, b] = MM[i].raSan(p, p.tay.P.c); o += G(a, b, 200 * (ta - 5.9), MM[i].s, BONG) }
          o += toe(X, 420, (tia - X - 20) / 130, { n: 7, r: 40, d: 36, w: 9, mau: '#d98a1e', g0: -160, g1: -20 })
        })
        if (ta > 2 && ta < 3.7) for (const [Y, d] of [[190, 0], [350, 0.4], [800, 0.7]]) o += lapLanh(tia + 34 * S(ta * 9 + d * 7), Y, 22)
        ve(mo(h, o))
      }
    },
  }
}
