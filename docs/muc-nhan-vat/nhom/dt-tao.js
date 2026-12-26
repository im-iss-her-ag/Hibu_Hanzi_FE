/* ĐỘNG TỪ · Quả táo, cái hộp: 拿 放 挑 加 减 摘 摇 助 掉 咬 推 拉 堆 帮   (giao-viec-11.md, V7)
   Dùng chung được: DO_CANH.banTao (bàn thấp và quả táo của 拿 放 掉), DO_CANH.tayMem (cánh tay mực to, liền khối với thân: với tới, cuộn quanh vật, xoè, nắm). */
{
  const { goc, giotNho, may, muiTen, bui, mieng } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, khuat, datChan } = DO_CANH.tien, { khoa, doiDang } = may, { toe, duongDut, vetGio, buoc } = DO_CANH.dt
  const SANG = '#d6c6a0', KE_SAN = '#bfab80', DO_SAN = '#c3b189', TAO_DAM = '#8f2219', LA_DAM = '#46703a'
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const lat = (a, b, u) => a.map((v, i) => tron(v, b[i], u)), RAD = PI / 180
  /** Mặt đất: dải màu dâng lên từ đáy khung. */
  const matDat = (x, y = 790, mau = SANG) => { const e = x.el(x.sau, 'path', { d: `M-60 ${y}Q512 ${y - 9} 1084 ${y + 2}V1100H-60Z`, fill: mau }); return (h) => e.setAttribute('transform', `translate(0 ${f((1084 - y) * (1 - kep(h)))})`) }
  /** Đặt vai ten sao cho điểm cao h (đơn vị riêng, giữa vật) nằm đúng ở (X, Y), quay rot độ quanh điểm ấy. Gọi trong sua(). */
  const dat = (vai, the, ten, [X, Y], rot = 0, h = 46) => { const m = vai[ten].m, p = the[ten]; p.rot = rot; p.nhinRot = 0; const g = rot * RAD, sy = m.s * (p.hien || 1) * (1 - p.q); p.dx = (X - h * sy * S(g) - m.x) / m.s; p.dy = (Y + h * sy * C(g) - m.y) / m.s }
  /** Mắt vai ten hướng về điểm P trên sân, u: mức theo. */
  const ngo = (vai, the, ten, P, u = 1, manh = 1) => { const m = vai[ten].m, p = the[ten], [x, y] = m.raSan(p, [0, m.m.y]), d = Math.hypot(P[0] - x, P[1] - y) || 1; p.gx = tron(p.gx, ((P[0] - x) / d) * manh, u); p.gy = tron(p.gy, ((P[1] - y) / d) * manh, u) }
  /** Chân đứng yên trên đất dù thân nghiêng: gọi sau khi đã đặt p.rot. lech: dời cả chân (đơn vị riêng), q: quãng đã đi, dang: đang bước 0…1. */
  const chanDung = (p, lech = 0, q = 0, dang = 0, dai = 30) => { const g = (p.rot + p.nhinRot) * RAD, c = C(g), s = S(g), h = q < 0 ? -1 : 1
    p.chan = (i, [x, y]) => { const u = (((q * h) / dai + i * 0.4) % 1 + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, b = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); x += lech + h * b * (dai / 4) * dang; y -= (tren ? S(v * PI) * 7 : 0) * dang; return [x * c + y * s, y * c - x * s] } }

  /** Cánh tay to của vai ten, liền khối với thân (vẽ dưới lớp thân, trên lớp viền). Gọi trong dung(): const t = tayMem(x, 'muc'); mỗi khung hình t(the, V, E, o).
      V: vai (toạ độ riêng của mực), E: chỗ đầu tay (toạ độ sân). o: g0, g1 hướng rời vai và hướng tới nơi (độ, 0 là phải, 90 là xuống);
      r, vong: tới nơi rồi cuộn tiếp một cung bán kính r, quét vong độ (âm là ngược kim đồng hồ); w: nửa bề dày ở vai và ở đầu tay; la: đầu tay phồng thêm; xoe 0…1: ba thuỳ xoè; k: tay mọc tới đâu. truoc: 1 thì vẽ trước mặt. */
  const tayMem = (x, ten, truoc = 0) => {
    const m = x.vai[ten].m, g = x.el(null, 'g'); truoc ? m.gCam.after(g) : m.ink.before(g)
    return (the, V, En, { g0 = 0, g1 = 90, r = 90, vong = 0, w = [23, 15], la = 9, xoe = 0, k = 1, cong = 0.42, mau = 'var(--muc)' } = {}) => {
      if (k < 0.03) { viet(g, ''); return '' } const p = the[ten], A = m.raSan(p, V), L = Math.hypot(En[0] - A[0], En[1] - A[1]) * cong, B = [A[0] + C(g0 * RAD) * L, A[1] + S(g0 * RAD) * L], D = [En[0] - C(g1 * RAD) * L, En[1] - S(g1 * RAD) * L], P = []
      for (let i = 0; i <= 22; i++) { const u = i / 22, v = 1 - u; P.push([0, 1].map((j) => v * v * v * A[j] + 3 * v * v * u * B[j] + 3 * v * u * u * D[j] + u * u * u * En[j])) }
      if (Math.abs(vong) > 1) { const s = Math.sign(vong), a0 = g1 - s * 90, O = [En[0] - r * C(a0 * RAD), En[1] - r * S(a0 * RAD)], n = Math.ceil(Math.abs(vong) / 9); for (let i = 1; i <= n; i++) { const a = (a0 + (vong * i) / n) * RAD; P.push([O[0] + r * C(a), O[1] + r * S(a)]) } }
      const dai = [0]; for (let i = 1; i < P.length; i++) dai.push(dai[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const het = dai.at(-1) * Math.min(1, k)
      let n = P.length - 1; while (n > 2 && dai[n - 1] > het) n--; const u = kep((het - dai[n - 1]) / (dai[n] - dai[n - 1] || 1)); P[n] = lat(P[n - 1], P[n], u); dai[n] = het
      const T = [], R = []; let tx, ty, W; for (let i = 0; i <= n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; tx = (b[0] - a[0]) / h; ty = (b[1] - a[1]) / h; W = (tron(w[0], w[1], dai[i] / (het || 1)) + la * Math.exp(-(((het - dai[i] - 16) / 30) ** 2)) * (1 - xoe)) * kep(k * 1.6); T.push([P[i][0] - ty * W, P[i][1] + tx * W]); R.unshift([P[i][0] + ty * W, P[i][1] - tx * W]) }
      const e = P[n], mu = Array.from({ length: 7 }, (_, i) => { const a = PI / 2 - ((i + 1) / 8) * PI; return [e[0] + (tx * C(a) - ty * S(a)) * W, e[1] + (ty * C(a) + tx * S(a)) * W] }), d = 'M' + [...T, ...mu, ...R].map(([a, b]) => `${f(a)} ${f(b)}`).join('L') + 'Z'
      const g2 = Math.atan2(ty, tx), th = xoe > 0.03 ? [-56, 0, 56].map((q) => { const a = g2 + q * RAD, l = w[1] * (q ? 2.05 : 2.35) * xoe; return `M${f(e[0])} ${f(e[1])}L${f(e[0] + C(a) * l)} ${f(e[1] + S(a) * l)}` }).join('') : '', tw = w[1] * 1.75
      const [a, b, c, q, X, Y] = m.maTran(p), z = a * q - b * c; g.setAttribute('transform', `matrix(${[q / z, -b / z, -c / z, a / z, (c * Y - q * X) / z, (b * X - a * Y) / z].map((v) => v.toFixed(5)).join(' ')})`)
      viet(g, mien(d, GIAY, `stroke="${GIAY}" stroke-width="15" stroke-linejoin="round"`) + (th && vach(th, GIAY, tw + 15)) + mien(d, mau) + (th && vach(th, mau, tw))); return d
    }
  }
  /** Tay mực thường giấu đi, khi đã có tayMem thay. */
  const giauTay = (p, t = 'TP') => { for (const k of t) p.tay[k] = { c: [phia(k) * 14, -38], k: 0.1, dai: 1, nghi: false } }
  /** Trộn hai dáng tay [x, y, g0, g1, r, vong]. */
  const oTay = ([, , g0, g1, r, vong], them) => ({ g0, g1, r, vong, ...them })

  /* ================= 拿 放 掉: cái bàn thấp, quả táo ================= */
  const M_BAN = '#c98d56'
  Object.assign(NHAN_VAT, {
    /** Bàn thấp mặt tròn, không mắt. Rộng 100, cao 66 đơn vị. */
    bantao: vat('Cái bàn thấp', 100, 66, goc([[-50, -66, 4.5], [50, -66.5, 4.5], [50, -56.5, 4.5], [40, -56, 1.5], [44.5, -1, 3], [36, 0, 3], [31, -44, 3], [-31, -44.5, 3], [-36.5, 0, 3], [-45, -0.5, 3], [-40, -56, 1.5], [-50, -56, 4.5]]), { x: 1, y: -30, to: 0 }, () => [
      { lop: 'ao', thu: 0, san: 1, goc: [0, -61], ve: mien('M-60-80H60V-56L-60-55.500Z', M_BAN) + mien('M-41-56H41V-53L-41-52.500Z', '#7f4a27') }, { lop: 'than', thu: 0, goc: [-20, -62], ve: vach('M-42-62.500H-20M-13-62.500H-8', '#dba873', 1.8) },
    ], { mau: { mau: M.de } }),
  })
  /** Bàn thấp và quả táo. Dùng: const B = DO_CANH.banTao; vai: { ban: B.ban(lon, X), tao: B.tao(lon, X) } với lon là lon của cảnh; B.Y mặt đất, B.mat mặt bàn, B.tam tâm quả táo khi nằm trên bàn, B.r bán kính quả táo, B.W nửa bề rộng bàn. */
  const BT = { Y: 900, mat: 900 - 66 * 4, W: 200, S: 2.1, r: 104, tam: 900 - 66 * 4 - 46 * 2.1 + 3, X: 736,
    ban: (lon, X = 736, Y = 900) => ({ ai: 'bantao', x: X, y: Y, lon: 4 / lon }), tao: (lon, X = 736, Y = 900 - 66 * 4 + 3) => ({ ai: 'tao', x: X, y: Y, lon: 2.1 / lon }) }
  DO_CANH.banTao = BT; DO_CANH.tayMem = tayMem

  /** 拿 放 chung một khung, từng toạ độ. vuon: tay đã với tới, om: đã cuộn quanh quả táo, nhac: đã nhấc khỏi bàn (0 trên bàn, 1 trong tay), ho: tay trống giơ ra. */
  const GIU = [664, 396]
  const camTao = (o) => ({
    lon: 6.2, dat: BT.Y, D: o.D, vai: { ban: BT.ban(6.2), tao: BT.tao(6.2), muc: { ai: 'muctinh', x: 296, the: { T: 'ep' } } }, dien: o.dien, o,
    tamTao(t) { const z = o.nhac(t), g = kep(z), c = [tron(BT.X, GIU[0], g) + 24 * S(g * PI), tron(BT.tam, GIU[1], z)]; return [c[0], c[1] - 5 * S(t * 2.3) * g] },
    sua(the, ta, vai) {
      const p = the.muc, a = the.tao, z = o.nhac(ta), v = o.vuon(ta), h = o.ho?.(ta) ?? 0, T = this.tamTao(ta); nin(vai.ban.m, the.ban, ta, this.D, 0); nin(vai.muc.m, p, ta, this.D, 1); nin(vai.tao.m, a, ta, this.D, 0)
      p.q += 0.01 * S(ta * 1.9); o.nguoi(p, ta); p.rot += 5 * v * (1 - kep(z)); chanDung(p); giauTay(p, 'P'); if (h > 0) p.tay.T = phaTay(p.tay.T, { c: [-38, -82 + 3 * S(ta * 7) * o.lac(ta)], k: 1, dai: 50 }, h)
      a.q += o.bep(ta); dat(vai, the, 'tao', T, o.xoay(ta) + 3 * S(ta * 2.3 + 1) * kep(z)); a.dat = 0; ngo(vai, the, 'muc', o.nhinTao(ta) > 0 ? T : [512, 0], o.nhinTao(ta)); o.matTao(a, ta, (P, u) => ngo(vai, the, 'tao', P, u), vai, the)
    },
    dung(x) {
      const nen = matDat(x), t = tayMem(x, 'muc'), m = x.vai.muc.m, tr = x.el(x.truoc, 'g')
      return (ta, the, { hien }) => {
        nen(hien); const T = this.tamTao(ta), R = BT.r + 5, v = o.vuon(ta), om = o.om(ta), h = o.ho?.(ta) ?? 0, nghi = m.raSan(the.muc, [41, -13]), go = 172 - 12 * kep(o.nhac(ta))
        const N = [...nghi, 18, 100, R, 0], O = [T[0] + (R + 26 * (1 - om)) * C(go * RAD), T[1] + (R + 26 * (1 - om)) * S(go * RAD), -28, go - 90 - 38 * (1 - om), R, -152 * om], H = [...m.raSan(the.muc, [57 + 3 * S(ta * 7 + 1) * (o.lac?.(ta) ?? 0), -88]), 12, -66, R, 0]
        const q = lat(lat(N, O, v), H, h); t(the, [21, -38], q, oTay(q, { k: Math.min(nay(ta / 0.36), muot((this.D - 0.02 - ta) / 0.3)), xoe: h, w: [23, tron(15, 19, h)] })); viet(tr, o.them?.(ta, T, hien) ?? '')
      }
    },
  })
  Object.assign(CANH, {
    拿: camTao({
      D: 7.6, vuon: (t) => len(t, 0.95, 0.42), om: (t) => nay((t - 1.36) / 0.34), nhac: (t) => (t < 2 ? 0 : nay((t - 2) / 0.62)) - 0.0 * t,
      xoay: (t) => -7 * xung(t, 1.4, 1.75) + 9 * rung(t, 2.35, 11, 3), bep: (t) => 0.07 * xung(t, 1.36, 1.7) - 0.09 * xung(t, 2, 2.4) + 0.05 * rung(t, 2.5, 18, 5),
      nguoi: (p, t) => { p.q += 0.06 * xung(t, 0.55, 1.05) + 0.04 * len(t, 1.4, 0.3) * (1 - len(t, 1.95, 0.2)) - 0.07 * xung(t, 1.98, 2.7) + 0.05 * rung(t, 2.6, 15, 5); p.rot += -4 * xung(t, 0.5, 1) - 3 * len(t, 2.05, 0.4) * (1 - len(t, 6.8, 0.5)); p.dx += -2 * len(t, 2.05, 0.4) * (1 - len(t, 6.8, 0.5)) },
      nhinTao: (t) => len(t, 0.3, 0.2) * (1 - len(t, 3.35, 0.25)) + len(t, 5.2, 0.25) * (1 - len(t, 6.7, 0.25)),
      matTao: (a, t, nhin, vai, the) => { nhin(vai.muc.m.raSan(the.muc, [0, -52]), len(t, 0.7, 0.2) * (1 - khoang(t, 2.15, 3.1, 0.2)) * (1 - khoang(t, 3.6, 5.1, 0.2))); nhin([BT.X, 760], khoang(t, 2.15, 3.1, 0.2)) },
      dien: ['1.38 tao mat tron 0.5', '2.1 tao mat tron 0.6', '3.4 muc mat vui 1.7', '3.75 tao mat vui 1.3', '5.4 tao mat vui 1.2'],
    }),
    放: camTao({
      D: 7.6, nhac: (t) => 1 - khoa(t, [[1, 0], [1.25, -0.1], [2.15, 0.94], [2.45, 1]]), om: (t) => 1 - len(t, 2.75, 0.4), vuon: (t) => 1 - len(t, 3.0, 0.45), ho: (t) => nay((t - 3.4) / 0.42) * (1 - len(t, 6.75, 0.45)), lac: (t) => khoang(t, 3.8, 5, 0.2) + khoang(t, 5.5, 6.5, 0.2),
      xoay: (t) => 5 * rung(t, 2.45, 13, 5), bep: (t) => 0.06 * xung(t, 2.4, 2.72) + 0.05 * rung(t, 3.05, 18, 6),
      nguoi: (p, t) => { p.q += -0.03 * xung(t, 0.9, 1.4) + 0.05 * khoang(t, 1.6, 2.95, 0.4) - 0.04 * xung(t, 3.35, 3.9) + 0.04 * rung(t, 3.8, 15, 5); p.rot += -3 * (1 - len(t, 1.1, 0.7)); p.dx += -2 * (1 - len(t, 1.1, 0.7)) },
      nhinTao: (t) => len(t, 0.3, 0.2) * (1 - len(t, 3.55, 0.25)) + len(t, 5, 0.25) * (1 - len(t, 5.7, 0.25)),
      matTao: (a, t, nhin, vai, the) => { nhin([BT.X, 760], khoang(t, 1.0, 2.3, 0.2)); nhin(vai.muc.m.raSan(the.muc, [58, -88]), len(t, 3.3, 0.25) * (1 - khoang(t, 4.2, 5, 0.2)) * (1 - len(t, 6.6, 0.3))) },
      dien: ['2.45 tao mat ngu 0.4', '3.7 muc mat vui 1.2', '4.2 tao mat vui 0.9', '5.75 muc mat vui 1.2'],
    }),
  })

  /* ================= 推 拉: một cái hộp to, một mặt sàn, hai chiều ngược nhau ================= */
  const YS = 872, SH = 5.3, HW = 25 * SH, X_XA = 858
  /** Sàn có vạch đứng yên và hai vệt hộp cày qua. */
  const sanVach = (x) => { const nen = matDat(x, 784), g = x.el(x.sau, 'g'); return (h, X, X0) => { nen(h); const a = kep((h - 0.6) / 0.4), l = Math.min(X, X0) - HW, r = Math.max(X, X0) + HW
    viet(g, a <= 0 ? '' : `<g opacity="${f(a * 10) / 10}">${vach([60, 214, 368, 522, 676, 830, 984].map((v) => `M${v} 800L${f(512 + (v - 512) * 1.34)} 1040`).join(''), KE_SAN, 6)}${Math.abs(X - X0) > 3 ? vach(X > X0 ? `M${f(X0 - HW + 14)} ${YS + 12}H${f(X - HW)}M${f(X0 - HW - 6)} ${YS + 34}H${f(X - HW - 8)}` : `M${f(X + HW)} ${YS + 12}H${f(X0 + HW - 14)}M${f(X + HW + 8)} ${YS + 34}H${f(X0 + HW + 6)}`, '#a8936a', 9) : ''}</g>`) } }
  /** Hộp to đứng, cao gần bằng mực. */
  NHAN_VAT.thungto = vat('Cái hộp to', 50, 66, goc([[-25, -66, 3.5], [25, -66.5, 3.5], [25, 0, 3.5], [-24.5, 0, 3.5]]), { x: 10.5, y: -44, to: 1.45 }, () => [{ lop: 'than', thu: 0, goc: [0, -33], ve: hop(-6, -66.3, 6, -55, 1, '#e6c998') + vach('M-22-65.500H22', '#e6c998', 2.6) }], { mau: { mau: '#c9985c' } })
  const dayHop = (huong) => {
    const X0 = huong > 0 ? 694 : X_XA, X1 = huong > 0 ? X_XA - 14 : 766, Q = (t) => khoa(t, [[1.55, 0], [2.6, 0.42], [3.15, 0.42], [4.55, 1]]), X = (t) => tron(X0, X1, Q(t)), CACH = huong > 0 ? 400 : 458
    /** gong: đang gồng (hộp chưa nhúc nhích hoặc đang trượt), dang: hộp đang trượt. */
    const gong = (t) => khoang(t, 1.0, 2.62, 0.22) * 1 + khoang(t, 2.95, 4.65, 0.22), dang = (t) => Math.max(khoang(t, 1.55, 2.6, 0.2), khoang(t, 3.15, 4.55, 0.2))
    return {
      lon: 5.55, dat: YS, D: 7.4, vai: { hop: { ai: 'thungto', x: X0, lon: SH / 5.55 }, muc: { ai: 'muctinh', x: X0 - CACH, them: ['mieng -39:1.25 1.05 rang 2.65 hau 2.98 rang 4.7 ha 5.5 cuoi 7 0', 'mohoi 1.4 4.9' + (huong > 0 ? ' ban' : '')] } },
      dien: ['0.35 muc nhin hop', '0.7 hop nhin muc', '1.1 muc mat chat 1.5', '1.2 hop mat tron 0.5', '2.98 muc mat chat 1.7', '3.2 hop mat tron 0.5', '4.75 muc nhin hop', '5.4 muc nhin ta', '5.6 muc mat vui 1.2', '5.7 hop nhin ta', '5.8 hop mat vui 1.1'],
      sua(the, ta, vai) {
        const p = the.muc, h = the.hop, g = gong(ta), d = dang(ta), xM = X(ta) - CACH, m = vai.muc.m, xong = len(ta, 4.7, 0.5), run = S(ta * 47) * g * (1 - d * 0.7), da = xung(ta, 0.62, 1.05)
        nin(vai.hop.m, h, ta, this.D, 0); nin(m, p, ta, this.D, 1); h.nhinRot = 0; h.dx = (X(ta) - vai.hop.m.x) / vai.hop.m.s; h.dat = 1
        // Hộp: bị ép thì oằn, trượt thì ngả ngược chiều đi, mắt dạt về phía sau.
        h.q -= 0.035 * g * (1 - d) * huong; h.rot = -huong * 1.6 * d + run * 0.25; h.gx = tron(h.gx, -huong * 1.15, Math.max(d, g * 0.6)); h.gy *= 0.4
        p.rot = huong > 0 ? 15 * g + 5 * (1 - g) * (1 - xong) * len(ta, 0.9, 0.3) - 7 * da : -14 * g - 3 * (1 - g) * (1 - xong) * len(ta, 0.9, 0.3) + 6 * da; p.nhinRot = 0
        p.rot += run * 0.5; p.q += 0.06 * g + 0.012 * S(ta * (3 + 7 * khoang(ta, 4.7, 6, 0.3))) * (1 + 1.6 * khoang(ta, 4.7, 5.8, 0.3)); p.dx += (xM - m.x) / m.s - huong * 3 * da + (huong > 0 ? 3 : 0) * g; chanDung(p, huong > 0 ? -7 * g : 12 * g, ((xM - (X0 - CACH)) / m.s) * 1.0, d, 26); giauTay(p)
      },
      dung(x) {
        const nen = sanVach(x), day = x.el(x.truoc, 'g'), t2 = tayMem(x, 'muc'), t1 = tayMem(x, 'muc'), m = x.vai.muc.m, tr = x.el(x.truoc, 'g'); if (huong < 0) m.g.after(day)
        return (ta, the, { hien }) => {
          const Xh = X(ta), mat = Xh - HW, k = Math.min(nay(ta / 0.36), muot((this.D - 0.02 - ta) / 0.3)), v = len(ta, 0.6, 0.38) * (1 - len(ta, huong > 0 ? 4.85 : 6.6, 0.45)), g = gong(ta), d = dang(ta), p = the.muc; nen(hien, Xh, X0); let s = '', o = ''
          const N1 = [...m.raSan(p, [41, -13]), 18, 100, 20, 0], N2 = [...m.raSan(p, [-10, -14]), 90, 90, 20, 0]
          if (huong > 0) {
            // Hai tay xoè áp vào hộp.
            const a = lat(N1, [mat - 27, 752, 10, -4, 20, 0], v), b = lat(N2, [mat - 27, 636, -30, 6, 20, 0], v); t2(the, [10, -52], b, oTay(b, { k: k * kep(v * 2.2), xoe: v, w: [21, 15] })); t1(the, [21, -36], a, oTay(a, { k, xoe: v, w: [23, 16] }))
            if (ta < 3) o += toe(mat - 6, 694, (ta - 1.0) / 0.32, { n: 5, r: 50, d: 60, g0: -150, g1: -30, w: 11 })
          } else {
            // Dây buộc quanh hộp, căng thẳng khi kéo, chùng khi nghỉ.
            const [a, b, c, e, X2, Y2] = x.vai.hop.m.maTran(the.hop), nut = x.vai.hop.m.raSan(the.hop, [-25, -24]), G2 = m.raSan(p, [37, -42]), G1 = lat(G2, nut, 0.4), kd = kep(hien), chung = 12 * (1 - Math.max(g, d)) + 2.5 * S(ta * 60) * g * (1 - d), roi = 1 - v
            const Z2 = lat(G2, [nut[0] - 60, YS - 20], roi), giua = [(nut[0] + Z2[0]) / 2, (nut[1] + Z2[1]) / 2 + chung + 30 * roi], dD = `M${f(nut[0])} ${f(nut[1])}Q${f(giua[0])} ${f(giua[1])} ${f(Z2[0])} ${f(Z2[1])}Q${f(Z2[0] - 34)} ${f(Z2[1] + 6 * v)} ${f(tron(Z2[0] - 60, Z2[0] + 8 + 5 * S(ta * 3), v))} ${f(Z2[1] + 112 * v + 6 * roi)}`
            const net = (w1, w2) => vach(dD, GIAY, 26) + vach(dD, '#8a5a34', w1) + vach(dD, '#c79560', w2, 'stroke-dasharray="4 14"')
            if (kd > 0) s = `<g opacity="${f(kd * 10) / 10}">${net(16, 5)}<g transform="matrix(${[a, b, c, e, X2, Y2].map((q) => q.toFixed(3)).join(' ')})">${vach('M-25-24H25', '#8a5a34', 2.8)}${vach('M-24-24H25', '#c79560', 0.9, 'stroke-dasharray=".8 2.500"')}</g>${cham(f(nut[0] + 2), f(nut[1]), 19, '#8a5a34', `stroke="${GIAY}" stroke-width="5" paint-order="stroke"`)}${vach(`M${f(nut[0] - 6)} ${f(nut[1] - 6)}l15 12`, '#c79560', 5)}</g>`
            const A = lat(N1, [G1[0], G1[1] + 4, 16, 12, 17, 0], v), B = lat(N2, [G2[0], G2[1] + 4, 20, 10, 17, 0], v); t2(the, [6, -48], B, oTay(B, { k: k * kep(v * 2.2), w: [21, 15], la: 3 })); t1(the, [21, -36], A, oTay(A, { k, w: [22, 15], la: 5 }))
            // Đầu tua quấn một vòng quanh dây, đè lên dây.
            if (v > 0.6) for (const [X9, Y9] of [G2, G1]) for (const [mau, w] of [[GIAY, 34], ['var(--muc)', 23]]) s += vach(`M${f(X9 - 4)} ${f(Y9 - 21)}Q${f(X9 + 11)} ${f(Y9)} ${f(X9 - 2)} ${f(Y9 + 21)}`, mau, w)
          }
          viet(day, s); const mt = nay((ta - 1.55) / 0.35) * kep(hien) * (ta > 6.6 ? 1 - len(ta, 6.6, 0.3) : 1), nh = 15 * Math.max(0, S((ta - 1.7) * 5.2)) * khoang(ta, 1.7, 6.4, 0.2)
          o += muiTen(Math.min(Xh + 14, 806) + huong * nh, 236, huong > 0 ? 0 : 180, 234, 1.3 * mt)
          for (const [t0, l] of [[1.6, 1], [3.2, 1.2], [3.8, 1]]) o += bui((huong > 0 ? X(t0 + 0.2) - HW : X(t0 + 0.2) + HW), YS + 4, (ta - t0) / 0.8, 0.9 * l, -huong, '#c9b78f'); viet(tr, o)
        }
      },
    }
  }
  Object.assign(CANH, { 推: dayHop(1), 拉: dayHop(-1) })

  /* ================= 咬: há to, rộp ================= */
  const THIT = '#fbf0cf', TAO_X = '#8fae4c'
  /** Quả táo bị cắn ở má trái: vòng cắn tâm (cx, cy) bán kính R, n răng. Trả về viền mới và đường vết răng. */
  const canTao = (cx, cy, R, a0, a1, n) => { const D = [], P = (g, r) => [cx + C(g * RAD) * r, cy + S(g * RAD) * r]; let v = ''; for (let i = 0; i <= n; i++) { const g = tron(a0, a1, i / n), [x, y] = P(g, R - 3); D.push([x, y, 0.12]); v += i ? '' : `M${f(x)} ${f(y)}`; if (i < n) { const h = tron(a0, a1, (i + 0.5) / n), q = P(h, R + 5), c = P(h, R + 13), e = P(tron(a0, a1, (i + 1) / n), R - 3); D.push([...q, 1.1]); v += `Q${f(c[0])} ${f(c[1])} ${f(e[0])} ${f(e[1])}` } } return { P: D, v } }
  const dangCan = (c, tren, duoi) => outline([[0, -82, 0.6], [22, -92], [44, -82], [54, -56], [47, -26], [29, -4], [12, 0], [0, -4, 0.8], ...duoi, ...c.P, ...tren])
  const CAN_1 = canTao(-68, -52, 42, 56, -52, 4), CAN_2 = canTao(-62, -50, 55, 54, -48, 5), TAO_1 = dangCan(CAN_1, [[-30, -89], [-14, -90]], [[-13, 0], [-31, -5, 0.8]]), TAO_2 = dangCan(CAN_2, [[-14, -90, 0.7]], [[-13, 0, 0.7]]), T_1 = 1.55, T_2 = 4.55
  Object.assign(NHAN_VAT, {
    /** Quả táo xanh không mắt, để bị ăn. */
    taoan: { ...vat('Quả táo xanh để ăn', 104, 92, NHAN_VAT.tao.than.D, { x: 14, y: -47, to: 0 }, () => [{ lop: 'sau', thu: 0, goc: [0, -80], lac: 0.4, ve: vach('M0-76C0-90 3-98 9-106', M.nau, 5.4) }, { lop: 'than', thu: 1, goc: [4, -92], lac: 1.6, vien: 1, ve: mien('M4-92C10-110 28-117 47-112C43-95 25-85 4-92Z', LA_DAM) + vach('M12-96C22-99 30-103 38-108', '#6b9a58', 2) }, { lop: 'than', thu: 0, goc: [30, -60], ve: vach('M42-62C41-71 37-77 31-80', '#cfe0a0', 4) }], { mau: { mau: TAO_X } }) },
    /** Mực mắt to, mắt đặt cao, chừa cả khoảng dưới cho cái miệng thật to. */
    mucha: { ...NHAN_VAT.muctinh, ten: 'Mực miệng to', mat: { y: -73, x: 12.5, to: 1.3 } },
  })
  Object.assign(CANH, {
    咬: {
      lon: 7, dat: 876, D: 8.8, vai: { muc: { ai: 'mucha', x: 512 }, tao: { ai: 'taoan', x: 512, y: 940, lon: 3 / 7 } },
      dien: ['0.3 muc nhin tao', `${T_1 - 0.02} muc mat chat 0.4`, '2 muc mat vui 1.3', '3.4 muc nhin tao', `${T_2 - 0.02} muc mat chat 0.45`, '5.1 muc mat vui 1.2', '6.5 muc nhin tao', '7.2 muc nhin ta', '7.3 muc mat vui 0.9'],
      /** Miệng há tới đâu (0 ngậm, 1 to nhất). */
      ha: (t) => (t < 3 ? khoa(t, [[0.7, 0], [1.2, 1], [T_1 - 0.09, 1.04], [T_1 + 0.02, 0]]) : khoa(t, [[3.7, 0], [4.15, 1.05], [T_2 - 0.09, 1.1], [T_2 + 0.02, 0]])),
      dua: (t) => (t < 3 ? khoa(t, [[0.85, 0], [T_1 - 0.12, 1], [T_1 + 0.08, 1], [T_1 + 0.45, 0]]) : khoa(t, [[3.85, 0], [T_2 - 0.12, 1.06], [T_2 + 0.08, 1.06], [T_2 + 0.5, 0]])),
      nhai: (t) => khoang(t, T_1 + 0.25, 3.3, 0.15) + khoang(t, T_2 + 0.25, 6.4, 0.15),
      sua(the, ta, vai) {
        const p = the.muc, a = the.tao, u = this.dua(ta), h = this.ha(ta), n = this.nhai(ta), giat = rung(ta, T_1, 34, 9) + rung(ta, T_2, 34, 8); nin(vai.muc.m, p, ta, this.D, 1); nin(vai.tao.m, a, ta, this.D, 0)
        p.q += 0.008 * S(ta * 1.9) - 0.035 * h + 0.06 * (xung(ta, T_1 - 0.1, T_1 + 0.25) + xung(ta, T_2 - 0.1, T_2 + 0.3)) + 0.018 * S(ta * 19) * n; p.dy += 5 * u * (1 - h * 0.2); p.rot += giat * 3; p.nhinRot = 0
        const bay = len(ta, T_1 + 0.1, 0.4), goc1 = tron(tron(16, 78, len(ta, 0.75, 0.5)), 60, bay * (1 - khoang(ta, 3.8, T_2 + 0.5, 0.35))); dat(vai, the, 'tao', [512 + 8 * giat, tron(806, 672, u) + 4 * S(ta * 2.1)], goc1 + giat * 5); a.dat = 0; giauTay(p)
      },
      dung(x) {
        const m = x.vai.muc.m, am = x.vai.tao.m, nen = matDat(x, 800), cat = khuat(x, ['tao'], ''), long = x.el(null, 'g'), rang = x.el(x.truoc, 'g'), TS = [tayMem(x, 'muc'), tayMem(x, 'muc')], id = maId('ha'), id2 = id + 'b', NG = nhapDo(T_1 + 0.55, 3.9), NG2 = nhapDo(T_2 + 0.6, 8.3); m.g.after(long)
        const omG = x.el(x.truoc, 'g'), idO = id + 'o', vun = x.el(x.truoc, 'g'); cat.setAttribute('clip-rule', 'evenodd')
        // Thịt quả và vết răng nằm trong lớp cắt theo viền quả táo.
        const thit = x.el(am.gAo, 'g')
        return (ta, the, { hien }) => {
          nen(hien); const D = ta >= T_2 ? TAO_2 : ta >= T_1 ? TAO_1 : NHAN_VAT.tao.than.D, V = ta >= T_2 ? CAN_2.v : CAN_1.v; doiDang(am, D); am.D = D
          const nh = Math.max(NG(ta), NG2(ta)); viet(thit, ta < T_1 ? '' : vach(V, '#dcd08e', 27) + vach(V, THIT, 22) + (nh > 0.01 ? vach(V, M.son, 11, `opacity="${f(nh * 100) / 100}"`) : ''))
          // Miệng: toạ độ riêng của mực, giữa miệng ở (0, -47).
          const h = this.ha(ta), n = this.nhai(ta), p = the.muc, w = tron(6.5, 17.5, kep(h * 1.3)), a = -47 - 16.5 * h, b = -47 + 18.5 * h, g = w * 0.88, mv = -47 + 1.5 * h, c = (v) => f((8 * v - 2 * mv) / 6), mo = `M${f(-w)} ${f(mv)}C${f(-g)} ${c(a)} ${f(g)} ${c(a)} ${f(w)} ${f(mv)}C${f(g)} ${c(b)} ${f(-g)} ${c(b)} ${f(-w)} ${f(mv)}Z`, mt = `matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})`
          for (const e of [long, rang]) e.setAttribute('transform', mt); const hr = 6.6 * kep(h * 1.6)
          const RT = [-10.6, -3.6, 3.6, 10.6].map((v, i) => hop(v - 3.4, a - 4 + (i % 3 ? 0 : 1.6), v + 3.4, a + hr + (i % 3 ? 0 : 2.6), 2.4, M.trang)).join('')
          if (h > 0.06) { viet(long, `<clipPath id="${id}"><path d="${mo}"/></clipPath>` + mien(mo, '#8c2a22') + `<g clip-path="url(#${id})">${E(0, b - 1, w * 0.62, 7.5 * h, '#d4607f')}</g>`); viet(rang, `<clipPath id="${id2}"><path d="${mo}"/></clipPath><g clip-path="url(#${id2})">${RT}</g>`) }
          else { const y = -47 + 1.4 * S(ta * 19) * n, phong = n * (0.75 + 0.25 * S(ta * 9.5)), ben = S(ta * 4.7) > 0 ? 1 : 0.55; viet(long, n > 0.02 ? E(-26, -50, 11 * phong * ben, 12 * phong, 'var(--muc)') + E(26, -50, 11 * phong * (1.55 - ben), 12 * phong, 'var(--muc)') + vach(`M-6 ${f(y)}Q0 ${f(y + 3.2 * S(ta * 19))} 6 ${f(y)}`, 'var(--mat)', 2.8) : ta > 0.6 && ta < this.D - 0.35 && (ta > 6.3 || ta < 3.8) ? vach(ta > 6.3 ? 'M-8-48Q0-41.500 8-48' : 'M-5-47Q0-45 5-47', 'var(--mat)', 2.8) : ''); viet(rang, '') }
          // Phần quả táo đã nằm sau hàm răng trên thì khuất trong miệng.
          let cl = 'M-100-100H1124V1124H-100Z'; if (h > 0.06) { const T = (q) => m.raSan(p, q).map(f).join(' '), yr = a + hr + 1; cl += `M${T([-w * 0.92, yr + 3.5])}L${T([-w * 0.92, a - 14])}L${T([w * 0.92, a - 14])}L${T([w * 0.92, yr + 3.5])}L${T([w * 0.4, yr])}L${T([-w * 0.4, yr])}Z` } cat.setAttribute('d', cl)
          // Hai tay ôm đỡ quả táo: vẽ sau thân, rồi vẽ lại đè lên quả táo, chỉ chỗ đè mới có viền giấy.
          const am1 = am.maTran(the.tao), T0 = am.raSan(the.tao, [0, -46]), kt = Math.min(nay((ta - 0.02) / 0.36), muot((this.D - 0.02 - ta) / 0.3)); let om = ''
          TS.forEach((t, i) => { const s = i ? 1 : -1, a = s < 0 ? 152 : 28, R = 158, E1 = [T0[0] + R * C(a * RAD), T0[1] + R * S(a * RAD)]; const d = t(the, [s * 25, -40], E1, { g0: s < 0 ? 165 : 15, g1: a - s * -90, r: R, vong: s * 44, w: [23, 15], la: 9, cong: 0.8, k: kt }); if (d) om += d })
          viet(omG, om && `<clipPath id="${idO}"><path d="${am.D}" transform="matrix(${am1.map((q) => q.toFixed(3)).join(' ')})"/></clipPath><path d="${om}" fill="none" stroke="${GIAY}" stroke-width="15" stroke-linejoin="round" clip-path="url(#${idO})"/>${mien(om, 'var(--muc)')}`)
          let v = ''; for (const [t0, n1] of [[T_1, 9], [T_2, 12]]) { const u = (ta - t0) / 0.75, [X, Y] = m.raSan(p, [0, -44]); v += toe(X, Y + 30, (ta - t0) / 0.34, { n: 9, r: 215, d: 92, w: 17, g0: 150, g1: 390 }); if (u > 0 && u < 1) for (let i = 0; i < n1; i++) { const g = PI + (PI * (i + 0.5)) / n1, vv = 250 + 110 * Math.abs(S(i * 2.3)); v += i % 3 ? giotNho(X + C(g) * (60 + vv * u), Y + 30 + S(g) * vv * u + 420 * u * u, 12 * kep((1 - u) / 0.3), '#e4eeb0') : `<g transform="translate(${f(X + C(g) * (60 + vv * u))} ${f(Y + 30 + S(g) * vv * 1.2 * u + 420 * u * u)}) rotate(${f(u * 300 + i * 40)}) scale(${f(kep((1 - u) / 0.25) * 10) / 10})">${mien('M-14-8L10-12L15 6L-6 12Z', THIT)}${mien('M-14-8L10-12L12-5L-12 0Z', TAO_X)}</g>` } } viet(vun, v)
        }
      },
    },
  })

  /* ================= 加 减: ba quả táo, một dấu to ================= */
  const TA = [132, 328, 524], ST = 1.84, YA = 872, XQ = 796
  /** Dấu cộng, dấu trừ to bằng quả táo, tâm (x, y). */
  const dauTo = (x, y, k, cong, r = 0) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${f(k * 100) / 100})">${mien(cong ? goc([[-26, -100, 10], [26, -101, 10], [26, -26, 3], [101, -26, 10], [100, 26, 10], [26, 26, 3], [26, 100, 10], [-26, 100, 10], [-26, 26, 3], [-100, 26, 10], [-101, -26, 10], [-26, -26, 3]]) : goc([[-101, -26, 10], [100, -27, 10], [101, 26, 10], [-100, 26, 10]]), M.cham, `stroke="${GIAY}" stroke-width="14" stroke-linejoin="round" paint-order="stroke"`)}</g>`)
  /** Lá trên đầu quả táo phẩy như vẫy tay: gọi một lần trong dung(). */
  const vayLa = (m, w) => { const q = m.mon.find((e) => e.goc[1] === -92); if (q) q.dong = (t) => { const g = w(t); return g ? `rotate(${f(g)} 4 -92)` : '' } }
  const congTru = (cong, o) => ({
    lon: 4.9, dat: 850, D: o.D, vai: { a: { ai: 'tao', x: TA[0], y: YA, lon: ST / 4.9 }, b: { ai: 'tao', x: TA[1], y: YA, lon: ST / 4.9 }, c: { ai: 'tao', x: TA[2], y: YA, lon: ST / 4.9, ...(cong ? { rieng: 1 } : {}) }, muc: { ai: 'muctinh', x: XQ, ...(cong ? { rieng: 1 } : {}) } }, dien: o.dien,
    sua(the, ta, vai) { for (const k of ['a', 'b', 'c']) nin(vai[k].m, the[k], ta, this.D, 0); nin(vai.muc.m, the.muc, ta, this.D, 1); the.muc.nhinRot = 0; the.muc.q += 0.011 * S(ta * 1.9); o.sua.call(this, the, ta, vai) },
    dung(x) { const nen = matDat(x, 800), g = x.el(x.sau, 'g'), v = o.dung.call(this, x); return (ta, the, h) => { nen(h.hien); const k = nay((ta - o.DAU) / 0.36) * kep(h.hien), n = o.nhip(ta); viet(g, dauTo(424, 440 - 26 * n, k * (1 + 0.06 * n), cong, (1 - kep(k)) * -40)); v(ta, the, h) } },
  })
  const TOI = 3.5, VE = 3.15
  Object.assign(CANH, {
    // Mực lăn quả thứ ba vào, cả ba xếp hàng rồi lần lượt nhảy: một, hai, ba.
    加: congTru(1, {
      D: 7.9, DAU: 1.0, nhip: (t) => [4.35, 4.75, 5.15].reduce((a, b) => a + xung(t, b, b + 0.36), 0), dien: ['0.4 a nhin b', '0.55 b nhin a', '1.05 a nhin len', '1.1 b nhin len', '1.75 a nhin c', '1.8 b nhin c', `${TOI + 0.02} c mat xoay 0.7`, '4 a nhin ta', '4 b nhin ta', '4.2 c nhin ta', '5.6 a mat vui 1.4', '5.6 b mat vui 1.4', '5.6 c mat vui 1.4', '5.5 muc mat vui 1.6', '4.1 muc nhin ta'],
      sua(the, ta, vai) {
        const X = khoa(ta, [[1.75, 1250], [TOI, TA[2]]]), u = kep((ta - 1.75) / (TOI - 1.75)), x = tron(1250, TA[2], 1 - (1 - u) ** 1.7), p = the.muc, xm = Math.max(XQ, x + 274), con = 1 - len(ta, 7.55, 0.3), day = 1 - len(ta, TOI + 0.1, 0.4)
        the.c.hien = p.hien = ta > 1.7 ? con : 0; dat(vai, the, 'c', [x, YA - 46 * ST], ((x - TA[2]) / 85) * 57.3); the.c.dat = 1
        p.dx = (xm - XQ) / vai.muc.m.s; p.rot = -9 * day; chanDung(p, 4 * day, p.dx, ta < TOI ? 1 : 0, 30); if (day > 0) { p.gx = tron(p.gx, -0.9, day); p.gy = tron(p.gy, 0.3, day) }
        const dung = rung(ta, TOI, 17, 5); the.c.q += 0.09 * dung; the.b.dx -= 3 * Math.abs(rung(ta, TOI, 9, 6)); the.b.rot -= 7 * dung; the.a.rot -= 4 * rung(ta, TOI + 0.1, 17, 5)
        ;['a', 'b', 'c'].forEach((k, i) => { const t0 = 4.35 + i * 0.4, z = xung(ta, t0, t0 + 0.36); the[k].dy -= 34 * z; the[k].q += 0.1 * xung(ta, t0 - 0.14, t0 + 0.04) + 0.09 * rung(ta, t0 + 0.36, 22, 8) - 0.05 * z; the[k].bong = z; const z2 = xung(ta, 5.75, 6.1); the[k].dy -= 20 * z2; the[k].q += 0.07 * rung(ta, 6.1, 22, 8) })
        const z3 = xung(ta, 5.75, 6.15); p.dy -= 12 * z3; p.q += 0.07 * xung(ta, 5.55, 5.8) + 0.06 * rung(ta, 6.15, 20, 7); giauTay(p, 'T'); p.tay.P = { c: [38, -13], k: 0.8 }
      },
      dung(x) { const t1 = tayMem(x, 'muc'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m; return (ta, the) => { const v = 1 - len(ta, TOI + 0.06, 0.4), C0 = x.vai.c.m.raSan(the.c, [0, -46]), N = [...m.raSan(the.muc, [-34, -11]), 162, 85, 20, 0], q = lat(N, [C0[0] + 112, C0[1] - 8 + 8 * S(ta * 9), 190, 176, 20, 0], v); t1(the, [-21, -38], q, oTay(q, { k: ta > 1.7 ? muot((this.D - 0.35 - ta) / 0.3) : 0, xoe: v, w: [22, 15] })); viet(g, toe(TA[1] + 100, YA - 96, (ta - TOI) / 0.3, { n: 5, r: 18, d: 40, w: 9, g0: -140, g1: -40 })) } },
    }),
    // Vẫn ba quả ấy: mực bế quả thứ ba đi, nó ngoái lại phẩy lá chào, chỗ cũ còn vòng nét đứt.
    减: congTru(0, {
      D: 8.2, DAU: 0.85, nhip: (t) => xung(t, 1.75, 2.15) + xung(t, 5.75, 6.1) + xung(t, 6.3, 6.65), dien: ['0.4 muc nhin c', '0.9 a nhin len', '0.95 b nhin len', '1.6 c mat tron 0.6', '1.7 a nhin c', '1.7 b nhin c', '3.9 a nhay 1 12', '4.2 b nhay 1 12', '5.6 a nhin b', '5.7 b nhin a', '6.1 a nhin ta', '6.2 b nhin ta', '6.5 a mat vui 1', '6.5 b mat vui 1'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, d = this.di(ta), v = len(ta, 1.1, 0.4), z = this.nhac(ta), di = khoang(ta, VE, 5.7, 0.25)
        p.dx = d / m.s; p.rot = -9 * v * (1 - kep(z)) + 5 * kep(z) * (1 - di) + 4 * di; p.q += 0.05 * xung(ta, 1.5, 2) - 0.05 * xung(ta, 1.95, 2.4) + 0.012 * S((d / m.s / 30) * 4 * PI) * di; p.dx -= 6 * v * (1 - kep(z)); chanDung(p, 6 * v * (1 - kep(z)), d / m.s, di, 30); giauTay(p, 'T')
        if (ta > 2.5) { p.gx = tron(p.gx, 0.9, di); p.gy = tron(p.gy, 0, di) }
        const T = this.T(ta, m, p); dat(vai, the, 'c', T, -12 * xung(ta, 1.5, 1.95) + 6 * S(ta * 9) * di + 4 * rung(ta, 2.4, 12, 3)); the.c.dat = kep(1 - z * 2); the.c.q += 0.06 * xung(ta, 1.5, 1.9); if (ta > 2.7) { the.c.gx = -1; the.c.gy = 0.35 }
        if (ta > 2.5 && ta < 5.5) for (const k of 'ab') ngo(vai, the, k, T, 1)
        if (ta > 3.1 && ta < 3.8) the.c.mat = 'vui'
      },
      dung(x) {
        const t1 = tayMem(x, 'muc'), cho = x.el(x.sau, 'g'), m = x.vai.muc.m; vayLa(x.vai.c.m, (t) => 26 * S(t * 13) * khoang(t, 2.9, 5.6, 0.2))
        return (ta, the, { hien }) => {
          const T = this.T(ta), v = len(ta, 1.05, 0.4), om = nay((ta - 1.42) / 0.36), R = 93, N = [...m.raSan(the.muc, [-34, -11]), 162, 85, R, 0], q = lat(N, [T[0] + (R + 26 * (1 - om)) * C(0.12), T[1] + (R + 26 * (1 - om)) * S(0.12), 208, 97 + 38 * (1 - om), R, 150 * om], v); t1(the, [-21, -40], q, oTay(q, { k: nay(ta / 0.36), w: [22, 14] }))
          const k = len(ta, 2.2, 0.5) * kep(hien); viet(cho, k > 0.01 ? `<g transform="translate(${TA[2]} ${YA}) scale(${ST})">${`<path d="${NHAN_VAT.tao.than.D}" fill="none" stroke="#a8936a" stroke-width="3.600" stroke-linecap="round" stroke-dasharray="9 8.500" opacity="${f(k * 10) / 10}"/>`}</g>` : '')
        }
      },
    }),
  })
  Object.assign(CANH.减, {
    nhac: (t) => nay((t - 1.95) / 0.5), di: (t) => { const u = Math.max(0, t - VE); return Math.min(560, u < 0.5 ? 220 * u * u : 55 + 220 * (u - 0.5)) },
    T(t) { const z = this.nhac(t); return [tron(TA[2], 640, z) + this.di(t), tron(YA - 46 * ST, 540, z) - 26 * S(kep(z) * PI) + 5 * S(t * 11) * khoang(t, VE, 6, 0.2)] },
  })

  /* ================= 掉: lăn tới mép bàn, chao, rơi "bộp" ================= */
  const XB = 484, MEP = XB + BT.W, LAN = 1.0, TOIMEP = 2.15, RO = 3.15, G9 = 2900, YD = 896, HB = 46 * BT.S
  /** Tâm quả táo và góc quay theo giờ. */
  const duongRoi = (t) => {
    if (t < RO) { const u = kep((t - LAN) / (TOIMEP - LAN)), e = u < 0.3 ? (u * u) / 0.6 / 0.85 : (u - 0.15) / 0.85, c = khoang(t, TOIMEP, RO, 0.12); return [tron(424, MEP - 4, e) + 9 * S((t - TOIMEP) * 9) * c, BT.tam + 3 * Math.abs(S((t - TOIMEP) * 9)) * c, 360 * e + 15 * S((t - TOIMEP) * 9) * c] }
    const T1 = Math.sqrt((2 * (YD - HB - BT.tam)) / G9), u = t - RO; if (u < T1) return [MEP - 4 + (124 * u) / T1, BT.tam + (G9 / 2) * u * u, 30 * (u / T1) ** 1.4]
    let v = u - T1, x = MEP + 120; for (const [d, h, dx, q] of [[0.36, 74, 26, 0], [0.2, 20, 8, 0]]) { if (v < d) return [x + (dx * v) / d, YD - HB - 4 * h * (v / d) * (1 - v / d), 30 - (x + (dx * v) / d - MEP - 120) * 0.5] ; v -= d; x += dx } return [x, YD - HB, 13]
  }, CHAM = RO + Math.sqrt((2 * (YD - HB - BT.tam)) / G9)
  Object.assign(CANH, {
    掉: {
      lon: 5, dat: 806, D: 8, vai: { muc: { ai: 'muctinh', x: 204, the: { T: 'ep' } }, ban: BT.ban(5, XB), tao: BT.tao(5, 424) },
      dien: ['1.9 tao mat tron 0.28', `${TOIMEP} tao mat hoang ${(CHAM - TOIMEP).toFixed(2)}`, '2.25 muc mat hoang 2.1', `${CHAM.toFixed(2)} tao mat chat 0.8`, `${(CHAM + 0.8).toFixed(2)} tao mat xoay 1.5`, '6.5 tao mat buon 1.2', '4.4 muc mat tron 0.5', '5 muc mat buon 1.8'],
      sua(the, ta, vai) {
        const p = the.muc, a = the.tao, [X, Y, g] = duongRoi(ta), sm = khoang(ta, 2.2, 4.1, 0.25), nhoai = len(ta, 4.3, 0.5) * (1 - len(ta, 7, 0.5)); nin(vai.ban.m, the.ban, ta, this.D, 0); nin(vai.muc.m, p, ta, this.D, 1); nin(vai.tao.m, a, ta, this.D, 0)
        p.q += 0.01 * S(ta * 1.9) - 0.05 * sm + 0.05 * rung(ta, CHAM, 20, 6); p.nhinRot = 0; p.rot = 3 * len(ta, 1.6, 0.6) * (1 - nhoai) + 6 * nhoai; p.q -= 0.09 * nhoai; p.dx += 3 * nhoai; chanDung(p); const nh = len(ta, 0.3, 0.25) * (1 - len(ta, 7.2, 0.3)); ngo(vai, the, 'muc', [X, Y], nh); p.gy = Math.min(p.gy, 0.25)
        a.q += 0.26 * (xung(ta, CHAM - 0.01, CHAM + 0.16)) + 0.1 * xung(ta, CHAM + 0.35, CHAM + 0.5) - 0.1 * khoang(ta, RO + 0.05, CHAM, 0.1); dat(vai, the, 'tao', [X, Y + HB * a.q], g); a.dat = 0; if (ta > TOIMEP && ta < CHAM) { a.gx = 0.4; a.gy = 0.9 }
        const s1 = nay((ta - 2.3) / 0.3) * (1 - len(ta, 4.1, 0.4)); p.tay.T = phaTay(p.tay.T, { c: [-34, -84], k: 0.8, dai: 54 }, s1)
      },
      dung(x) {
        const nen = matDat(x), bong = x.el(x.sau, 'ellipse', { class: 'dat', ry: 13, cy: YD + 2 }), t1 = tayMem(x, 'muc'), tr = x.el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          nen(hien); giauTay(the.muc, 'P'); const R0 = duongRoi(ta); bong.setAttribute('cx', f(R0[0])); bong.setAttribute('rx', f(ta > RO ? 92 * kep(hien) * kep(0.3 + (R0[1] - 500) / 330) : 0)); const v = nay((ta - 2.3) / 0.3) * (1 - len(ta, 4.1, 0.4)), N = [...m.raSan(the.muc, [41, -13]), 18, 100, 20, 0], q = lat(N, [470 + 60 * len(ta, RO, 0.12), 440, -40, 20, 20, 0], v); t1(the, [21, -40], q, oTay(q, { k: Math.min(nay(ta / 0.36), muot((this.D - 0.02 - ta) / 0.3)), xoe: v, w: [21, 14] }))
          const k = nay((ta - CHAM - 0.3) / 0.35) * kep(hien), nh = 16 * Math.max(0, S((ta - CHAM - 0.5) * 5.2)) * khoang(ta, CHAM + 0.5, 6.6, 0.2), X = duongRoi(9)[0]
          viet(tr, toe(MEP + 120, YD - 6, (ta - CHAM) / 0.36, { n: 8, r: 104, d: 88, w: 15, g0: 180, g1: 360 }) + bui(MEP + 120, YD, (ta - CHAM) / 0.8, 1.25, 0, '#c9b78f') + bui(X - 6, YD, (ta - CHAM - 0.36) / 0.6, 0.6, 0, '#c9b78f') + muiTen(X, 520 + nh, 90, 250, k))
        }
      },
    },
  })

  /* ================= 摘: xoay nhẹ, hái xuống, cành nảy lên ================= */
  const LA = 'M0 0C16-26 56-34 88-6C60 20 22 22 0 0Z'
  /** Một quả táo đỏ nhỏ, tâm (x, y), bán kính r, quay g độ. */
  const taoNho = (x, y, r, g = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f((r / 50) * 100) / 100})">${vach('M1-38Q0-54 7-64', M.nau, 7)}${mien('M7-50C14-70 34-74 54-68C48-50 28-42 7-50Z', M.luc, `stroke="${GIAY}" stroke-width="4" paint-order="stroke"`)}${mien(outline([[0, -40, 0.6], [22, -49], [44, -39], [53, -12], [46, 17], [28, 40], [11, 44], [0, 40, 0.8], [-12, 44], [-30, 39], [-47, 15], [-53, -13], [-43, -39], [-21, -48]]), M.son, `stroke="${GIAY}" stroke-width="6" paint-order="stroke" stroke-linejoin="round"`)}${vach('M-39-14C-38-25-33-31-26-34', '#e58a78', 6)}</g>`
  const HAI = 2.95, GIU2 = [650, 560]
  const canhCay = (dy, k = 1) => { const A = [1060, 176], B = [810, 214 + dy * 0.25], Cc = [612, 330 + dy]; const P = (u) => [0, 1].map((j) => (1 - u) ** 2 * A[j] + 2 * u * (1 - u) * B[j] + u * u * Cc[j]); return { d: khucTua(A, B, Cc, (t) => tron(27, 9, t) * k), P, goc: (u) => (Math.atan2(P(u)[1] - P(u - 0.02)[1], P(u)[0] - P(u - 0.02)[0]) * 180) / PI } }
  Object.assign(CANH, {
    摘: {
      lon: 5.9, dat: 926, D: 7.8, vai: { tao: { ai: 'tao', x: 650, y: 536, lon: 2.05 / 5.9 }, muc: { ai: 'muctinh', x: 286, the: { T: 'ep' } } },
      dien: ['1.75 tao mat tron 0.5', `${HAI} tao mat tron 0.5`, '3.9 muc mat vui 1.5', '4.3 tao mat vui 1.4', '6 muc mat vui 0.8'],
      vuon: (t) => len(t, 0.9, 0.55), om: (t) => nay((t - 1.42) / 0.34), xuong: (t) => nay((t - HAI) / 0.55), xoan: (t) => khoa(t, [[1.85, 0], [2.15, 24], [2.45, -12], [HAI - 0.06, 46], [HAI + 0.4, 0]]),
      /** Cành trĩu xuống bao nhiêu: bị kéo thì trĩu thêm, đứt ra thì nảy vọt lên rồi rung tắt dần. */
      triu: (t) => (t < HAI ? 3 * S(t * 1.8) + 16 * len(t, 1.45, 0.3) + 24 * len(t, HAI - 0.3, 0.3) : -52 - 0 + 92 * Math.exp(-(t - HAI) * 2.1) * C((t - HAI) * 15)),
      tam(t) { const u = this.xuong(t), c = canhCay(this.triu(Math.min(t, HAI - 0.001))).P(0.94); return [tron(c[0], GIU2[0], u) + 20 * S(kep(u) * PI), tron(c[1] + 113, GIU2[1], u) + 4 * S(t * 2.2) * kep(u)] },
      sua(the, ta, vai) {
        const p = the.muc, a = the.tao, T = this.tam(ta), v = this.vuon(ta), z = kep(this.xuong(ta)), cang = v * (1 - z); nin(vai.muc.m, p, ta, this.D, 1); nin(vai.tao.m, a, ta, this.D, 0)
        p.q += 0.01 * S(ta * 1.9) + 0.08 * xung(ta, 0.55, 1.0) - 0.1 * cang + 0.09 * rung(ta, HAI + 0.12, 15, 5); p.rot += 1.5 * cang - 2 * z; p.nhinRot = 0; p.dx += 1 * cang; chanDung(p); giauTay(p, 'P'); p.dy -= 9 * xung(ta, HAI - 0.02, HAI + 0.3)
        dat(vai, the, 'tao', T, this.xoan(ta) + 5 * rung(ta, HAI + 0.35, 11, 3)); a.dat = 0; ngo(vai, the, 'muc', T, len(ta, 0.3, 0.2) * (1 - len(ta, 3.85, 0.2)) + len(ta, 5.3, 0.2) * (1 - len(ta, 6.9, 0.2))); ngo(vai, the, 'tao', vai.muc.m.raSan(p, [0, -52]), len(ta, 1, 0.2) * (1 - len(ta, 4, 0.2)) + len(ta, 5.6, 0.2) * (1 - len(ta, 7, 0.2)))
      },
      dung(x) {
        const nen = matDat(x, 830), cay = x.el(x.sau, 'g'), t1 = tayMem(x, 'muc'), tr = x.el(x.truoc, 'g'), m = x.vai.muc.m
        const TAN2 = outline([[470, -80, 0.4], [452, 10], [506, 96], [604, 112], [664, 170], [764, 176], [836, 232], [930, 226], [1000, 268], [1110, 250], [1140, -80, 0.4]]), TAN1 = outline([[560, -80, 0.4], [566, 20], [660, 66], [750, 84], [850, 134], [960, 130], [1110, 176], [1140, -80, 0.4]])
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), dy = this.triu(ta), c = canhCay(dy), lay = ta > HAI ? 5 * S((ta - HAI) * 15) * Math.exp(-(ta - HAI) * 2.4) : 0; const l = (u, g, s, mau) => { const [X, Y] = c.P(u); return mien(LA, mau, `transform="translate(${f(X)} ${f(Y)}) rotate(${f(g + lay * 3.4 + 3 * S(ta * 1.7 + u * 9))}) scale(${s})"`) }
          viet(cay, h <= 0 ? '' : `<g transform="translate(${f(560 * (1 - h))} ${f(-160 * (1 - h))})">${mien('M918 180C934 420 930 640 902 866C884 900 850 912 836 922L1084 930V180Z', M.nau)}${vach('M976 330V560M996 640V800M958 700V776', '#63361f', 9)}<g transform="translate(0 ${f(-lay * 1.3)})">${mien(TAN2, M.luc)}${mien(TAN1, '#517d44')}</g>${l(0.62, 196, 1, '#6d9c5c')}${l(0.78, 158, 1.05, M.luc)}${mien(c.d, M.nau)}${l(0.7, -96, 0.95, M.luc)}${l(0.99, 188, 1.15, M.luc)}${l(0.98, -128, 0.9, '#6d9c5c')}${taoNho(742, 62 - lay, 46, 6)}${taoNho(918, 118 - lay, 46, -8)}${taoNho(568, 26 - lay, 42, -4)}</g>`)
          const T = this.tam(ta), om = this.om(ta), v = this.vuon(ta), R = 106, go = tron(166, 160, kep(this.xuong(ta))), N = [...m.raSan(the.muc, [41, -13]), 18, 100, R, 0], O = [T[0] + (R + 24 * (1 - om)) * C(go * RAD), T[1] + (R + 24 * (1 - om)) * S(go * RAD), tron(-62, -30, kep(this.xuong(ta))), go - 90 - 38 * (1 - om), R, -152 * om], q = lat(N, O, v)
          t1(the, [21, -40], q, oTay(q, { k: Math.min(nay(ta / 0.36), muot((this.D - 0.02 - ta) / 0.3)) })); let s = toe(c.P(0.94)[0], 330, (ta - HAI) / 0.3, { n: 7, r: 26, d: 54, w: 11 })
          for (const [t0, X, Y, g] of [[HAI, 560, 300, 0], [HAI + 0.12, 690, 250, 2], [HAI + 0.3, 800, 240, 4]]) { const u = (ta - t0) / 2.1; if (u > 0 && u < 1) s += mien(LA, g === 2 ? '#6d9c5c' : M.luc, `transform="translate(${f(X + 46 * S(u * 9 + g))} ${f(Y + (905 - Y) * u)}) rotate(${f(40 * C(u * 9 + g) + 170)}) scale(.6)" opacity="${f(kep((1 - u) / 0.15) * 10) / 10}"`) } viet(tr, s)
        }
      },
    },
  })

  /* ================= 摇: ôm thân cây lắc, táo rơi lộp bộp ================= */
  const LC = 5, YC = 884, XC = 648, XL = 384, ROI = 5.15
  const nguon = [[-41, -101], [38, -118], [43, -84], [-20, -130]]
  /** Táo rơi: [giờ rụng, x đầu, y đầu, x nằm, y nằm, quả nào trên cây (−1 là rụng từ trong tán)]. */
  const RUNG = [[1.75, -20, -130, 520, 956, 3], [2.05, 43, -84, 812, 938, 2], [2.3, -58, -92, 214, 944, -1], [3.5, 38, -118, 700, 952, 1], [3.72, -41, -101, 100, 928, 0], [3.95, 58, -90, 912, 950, -1], [4.15, 10, -76, 612, 922, -1]]
  /** Rơi từ (x0, y0) xuống (x1, y1) kể từ giây 0 rồi nảy hai cái, lăn chút xíu. */
  const roiNay = (t, x0, y0, x1, y1, g = 2600) => { const T = Math.sqrt((2 * (y1 - y0)) / g), h = Math.sign(x1 - x0) || 1; if (t < T) return [x0 + (x1 - x0) * 0.72 * (t / T), y0 + (g / 2) * t * t, h * 120 * (t / T), 0]; let v = t - T; const xa = x0 + (x1 - x0) * 0.72; for (const [d, c, a, b] of [[0.34, 62, 0.72, 0.9], [0.2, 18, 0.9, 1]]) { if (v < d) return [tron(x0, x1, tron(a, b, v / d)), y1 - 4 * c * (v / d) * (1 - v / d), h * (120 + 246 * ((tron(a, b, v / d) - 0.72) / 0.28)), 1]; v -= d } return [x1, y1, h * 366, 2, T] }
  Object.assign(CANH, {
    摇: {
      lon: 4.8, dat: YC, D: 8.2, vai: { cay: { ai: 'caytao', x: XC, lon: LC / 4.8 }, muc: { ai: 'muctinh', x: XL, y: YC + 14 } },
      dien: ['0.3 muc nhin cay', '1.15 muc mat chat 1.45', '1.3 cay mat tron 0.5', '1.85 cay mat xoay 1', '2.75 muc nhin len', '3.05 muc mat chat 1.25', '3.1 cay mat xoay 1.6', '4.45 muc nhin len', '4.9 muc nhin ta', '4.95 muc mat vui 0.5', `${ROI + 0.36} muc mat chat 0.45`, `${ROI + 0.8} muc mat xoay 1`, '6.95 muc mat vui 0.9', '5.4 cay nhin xuong', '6.6 cay mat vui 1.1'],
      lac: (t) => S(t * 17) * (khoang(t, 1.15, 2.65, 0.25) + 1.15 * khoang(t, 3.05, 4.35, 0.25)),
      TOP: ROI + 0.36,
      sua(the, ta, vai) {
        const p = the.muc, c = the.cay, l = this.lac(ta), g = khoang(ta, 0.9, 4.5, 0.3); nin(vai.cay.m, c, ta, this.D, 0); nin(vai.muc.m, p, ta, this.D, 1); c.rot = 3.4 * l + 2.2 * rung(ta, 4.35, 13, 3); c.q += 0.012 * Math.abs(l)
        p.nhinRot = 0; p.rot = 2 * g + 6 * l; p.dx += 5 * l + 6 * g; p.q += 0.01 * S(ta * 1.9) + 0.03 * g + 0.2 * xung(ta, this.TOP - 0.01, this.TOP + 0.2) + 0.08 * rung(ta, this.TOP + 0.2, 18, 5); chanDung(p, 0)
        giauTay(p)
      },
      dung(x) {
        const nen = matDat(x, 800), cm = x.vai.cay.m, m = x.vai.muc.m, tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), qua = cm.mon.filter((q) => q.thu >= 1), sau = x.el(x.sau, 'g'); RUNG.forEach(([t0, , , , , i]) => { if (i >= 0 && qua[i]) { const q = qua[i]; q.sang = (t) => (t < t0 ? 1 : 0) } })
        return (ta, the, { hien }) => {
          nen(hien); const v = len(ta, 0.75, 0.4) * (1 - len(ta, 4.6, 0.4)), k = Math.min(nay(ta / 0.36), muot((this.D - 0.02 - ta) / 0.3)), p = the.muc, W = (y) => cm.raSan(the.cay, [y[0], y[1]])
          const N1 = [...m.raSan(p, [41, -13]), 18, 100, 60, 0], N2 = [...m.raSan(p, [-41, -13]), 162, 80, 60, 0], A = lat(N1, [...W([10, -30]), 8, 4, 60, 0], v), B = lat([...m.raSan(p, [30, -14]), 60, 90, 60, 0], [...W([9, -46]), -30, 2, 60, 0], v); t2(the, [10, -52], B, oTay(B, { k: k * kep(v * 2), w: [20, 14] })); t1(the, [21, -36], A, oTay(A, { k, w: [22, 15] }))
          const kt = kep(hien); let s = ''; for (const [t0, a, b, x1, y1] of RUNG) { if (ta < t0) continue; const [X0, Y0] = [XC + a * LC, YC + b * LC], [X, Y, g, lan] = roiNay(ta - t0, X0, Y0, x1, y1), T = Math.sqrt((2 * (y1 - Y0)) / 2600); s += taoNho(X, Y, 43 * kt * nay((ta - t0) / 0.12), g) + toe(X0 + (x1 - X0) * 0.72, y1 + 34, (ta - t0 - T) / 0.26, { n: 5, r: 40, d: 40, w: 9, g0: 190, g1: 350 }) }
          // Quả cuối cùng: đợi mực cười xong mới rụng, trúng ngay đỉnh đầu rồi ngồi luôn ở đó.
          if (ta > ROI) { const [X, Y] = m.raSan(p, [0, -124]), u = ta - ROI, T = 0.36, v1 = u - T, y = u < T ? tron(Y - 38 - 230, Y - 36, (u / T) ** 2) : Y - 36 - 84 * Math.exp(-v1 * 3.6) * Math.abs(S(v1 * 7.2)); s += toe(X, Y - 10, (u - T) / 0.32, { n: 8, r: 54, d: 74, w: 14, g0: 160, g1: 380 }) + taoNho(X, y, 43 * kt * nay(u / 0.1), u < T ? 0 : 16 * rung(v1, 0, 7, 1.6)) } viet(tr, s)
        }
      },
    },
  })

  /** Tay ôm đè lên trước món đồ: liền khối với thân, chỉ chỗ đè lên đồ mới có viền giấy. ds: các đường tayMem trả về, vat: [[viền, ma trận], …] của các món bị đè. */
  const deTren = (g, id, ds, vat) => { const d = ds.join(''); viet(g, d && `<clipPath id="${id}">${vat.map(([v, a]) => `<path d="${v}" transform="matrix(${a.map((n) => n.toFixed(3)).join(' ')})"/>`).join('')}</clipPath><path d="${d}" fill="none" stroke="${GIAY}" stroke-width="15" stroke-linejoin="round" clip-path="url(#${id})"/>${mien(d, 'var(--muc)')}`) }

  /* ================= 挑: soi từng quả, bỏ dập, bỏ méo, bỏ sâu, giữ quả đẹp ================= */
  const NAU_DAP = '#7a3a22', XS = 512, SC = 1.72, HC = 46 * SC, SOI = [238, 452]
  Object.assign(NHAN_VAT, {
    /** Quả táo méo: vẹo hẳn một bên, bướu một cục. */
    taomeo: { ...NHAN_VAT.tao, ten: 'Quả táo méo', than: { ...NHAN_VAT.tao.than, D: outline([[-4, -80, 0.6], [14, -98], [40, -92], [50, -70], [40, -52, 0.7], [58, -34], [52, -10], [28, 1], [8, -4, 0.8], [-14, 0], [-34, -9], [-42, -30], [-38, -52], [-46, -68], [-34, -84], [-18, -86]]) }, mat: { x: 13, y: -45, to: 1.35, giua: 2 } },
  })
  Object.assign(DO_THEM, {
    /** vetdap: vết dập nâu ở má phải quả táo. */
    vetdap: () => [{ lop: 'ao', thu: 0, goc: [30, -30], ve: mien(outline([[10, -26], [24, -36], [42, -36], [60, -22], [52, -2], [30, 2], [14, -8]]), NAU_DAP) + mien(outline([[22, -22], [32, -28], [44, -24], [42, -12], [28, -10]]), '#54261a') + vach('M14-34L6-40M9-22L-1-23', NAU_DAP, 2.6) }],
    /** sautao a: con sâu xanh thò đầu ra khỏi quả táo ở giây a. */
    sautao: (k, a) => [{ lop: 'than', thu: 0, goc: [27, -72], ve: '<g></g>', song: (g, t) => { const u = nay((t - a) / 0.4), n = 5 * S(t * 7) * u; g.innerHTML = E(27, -70, 8.5, 6.5, '#54261a') + (u > 0.02 ? mien(khucTua([27, -69], [29, -69 - 22 * u], [27 + 13 * u + n * 0.5, -69 - 33 * u + n * 0.3], (q) => 6.4 - 0.4 * q), '#9cc255', `stroke="${GIAY}" stroke-width="2.400" paint-order="stroke"`) + cham(f(27 + 13 * u + n * 0.5), f(-69 - 33 * u + n * 0.3), f(8 * u), '#9cc255') + cham(f(24.5 + 13 * u + n * 0.5), f(-71 - 33 * u + n * 0.3), f(1.9 * u), M.muc) + cham(f(31 + 13 * u + n * 0.5), f(-71 - 33 * u + n * 0.3), f(1.9 * u), M.muc) : '') } }],
  })
  /** Bốn quả: tên, chỗ nằm trong đống (tâm), giờ mực với tay, giờ ném, chỗ bị bỏ (tâm), góc lúc nằm lại. */
  const CHON = [['a', [212, 706], 0.6, 2.15, [734, 846], 12], ['b', [124, 832], 2.5, 4.05, [884, 850], -14], ['c', [298, 838], 4.4, 5.95, [810, 720], 8], ['d', [212, 896], 6.3, 99]]
  Object.assign(CANH, {
    挑: {
      lon: 5.4, dat: 896, D: 10.6, vai: { muc: { ai: 'muctinh', x: XS, them: ['mieng -38:1.2 1.6 meo 2.3 0 3.5 meo 4.2 0 5.4 khoc 6.1 0 7.3 cuoito 10.1 0'] }, b: { ai: 'taomeo', x: 124, y: 908, lon: SC / 5.4 }, c: { ai: 'tao', x: 298, y: 914, lon: SC / 5.4, them: ['sautao 5.25'] }, a: { ai: 'tao', x: 212, y: 780, lon: SC / 5.4, them: ['vetdap'] }, d: { ai: 'tao', x: 212, y: 972, lon: SC / 5.4 } },
      dien: ['1.6 muc mat lo 0.6', '1.35 a mat buon 9', '3.5 muc mat lo 0.65', '3.2 b mat lo 7', '5.32 muc mat hoang 0.7', '5.3 c mat vui 0.7', '6.2 c mat buon 4', '7.2 muc mat sao 1.5', '8.9 muc mat vui 1.3', '7.4 d mat vui 1.2', '9 d mat vui 1'],
      /** Tâm và góc quay của một quả ở giây t. */
      cho([, P, t0, t1, Q, g1], t) {
        const z = nay((t - t0 - 0.55) / 0.42); if (t < t1) return [tron(P[0], SOI[0], kep(z)), tron(P[1], SOI[1], z), 9 * S((t - t0 - 0.95) * 6.5) * khoang(t, t0 + 0.95, t1, 0.15)]
        const u = (t - t1) / 0.62; if (u < 1) return [tron(SOI[0], Q[0], u), tron(SOI[1], Q[1], u * u) - 4 * 215 * u * (1 - u), tron(0, 360 + g1, u)]
        const v = t - t1 - 0.62; return [Q[0], Q[1] - 26 * Math.exp(-v * 5) * Math.abs(S(v * 11)), g1 + 12 * rung(v, 0, 12, 4)]
      },
      dang: (t) => CHON.find(([, , , t1]) => t < t1 + 0.32) ?? CHON[3],
      sua(the, ta, vai) {
        const p = the.muc; nin(vai.muc.m, p, ta, this.D, 1); p.nhinRot = 0; const q = this.dang(ta), [, , t0, t1] = q, cui = khoang(ta, t0, t0 + 0.75, 0.3), nem = xung(ta, t1 - 0.12, t1 + 0.4), D = this.cho(q, ta)
        for (const c of CHON) { const m = vai[c[0]].m, a = the[c[0]], [X, Y, g] = this.cho(c, ta); nin(m, a, ta, this.D, 0); a.q += 0.06 * xung(ta, c[2] + 0.38, c[2] + 0.62); if (c[3] < 90) a.q += 0.1 * rung(ta, c[3] + 0.62, 24, 8); dat(vai, the, c[0], [X, Y], g); a.dat = 0; if (c !== q) ngo(vai, the, c[0], D, 0.9) }
        ngo(vai, the, 'muc', D, len(ta, 0.3, 0.25) * (1 - len(ta, 8.6, 0.25)))
        const lacDau = S(ta * 15) * [1.62, 3.52].reduce((a, b) => a + khoang(ta, b, b + 0.5, 0.12), 0); p.rot = -7 * cui - 4 * khoang(ta, t0 + 0.9, Math.min(t1, 8.4), 0.25) + 9 * nem + 2.2 * lacDau; p.dx += -3 * cui + 2 * nem; p.q += 0.01 * S(ta * 1.9) + 0.03 * cui - 0.05 * nem - 0.05 * khoang(ta, 5.28, 5.8, 0.1) + 0.05 * S(ta * 9) * khoang(ta, 7.3, 8.7, 0.2); p.gx += 0.35 * lacDau; chanDung(p); giauTay(p, 'T')
        const z = nay((ta - 7.35) / 0.35) * (1 - len(ta, 9.9, 0.35)); p.tay.P = phaTay(p.tay.P, { c: [47, -84 + 3 * S(ta * 9)], k: 1, dai: 52 }, z)
      },
      dung(x) {
        const nen = matDat(x, 790), sang = x.el(x.sau, 'g'), t1 = tayMem(x, 'muc'), m = x.vai.muc.m, de = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g'), id = maId('ch')
        return (ta, the, { hien }) => {
          nen(hien); const q = this.dang(ta), [ten, , t0, tn] = q, T = this.cho(q, Math.min(ta, tn - 0.001)), R = HC + 6, nem = xung(ta, tn - 0.02, tn + 0.3), v = len(ta, t0, 0.36) * (1 - len(ta, tn + 0.05, 0.27)), om = nay((ta - t0 - 0.34) / 0.22) * (1 - len(ta, tn - 0.06, 0.14)), N = [...m.raSan(the.muc, [-41, -13]), 162, 80, R, 0], a = 10, O = [T[0] + (R + 22 * (1 - om)) * C(a * RAD) + 70 * nem, T[1] + (R + 22 * (1 - om)) * S(a * RAD) - 90 * nem, 205, 90 + a + 38 * (1 - om), R, 150 * om], Z = lat(N, O, v)
          const d = t1(the, [-21, -40], Z, oTay(Z, { k: Math.min(nay(ta / 0.36), muot((this.D - 0.02 - ta) / 0.3)), w: [22, 14] })), am = x.vai[ten].m; deTren(de, id, om > 0.02 && d && ta < tn + 0.02 ? [d] : [], [[am.D, am.maTran(the[ten])]])
          const k = nay((ta - 7.15) / 0.45) * (1 - len(ta, 9.9, 0.35)), D = this.cho(CHON[3], ta); viet(sang, k <= 0.01 ? '' : `<g transform="translate(${f(D[0])} ${f(D[1])}) scale(${f(k * 100) / 100})">${cham(0, 0, 138, '#f8e4a6')}<g transform="rotate(${f(ta * 16)})">${Array.from({ length: 12 }, (_, i) => mien(`M-9-122L0 ${f(-176 - 10 * S(ta * 4 + i * 2))}L9-122Z`, '#e6b23a', `transform="rotate(${i * 30})"`)).join('')}</g></g>`)
          let s = ''; for (const [, , , t2, Q] of CHON) if (Q) s += toe(Q[0], Q[1] + HC - 6, (ta - t2 - 0.62) / 0.28, { n: 6, r: 74, d: 44, w: 10, g0: 185, g1: 355 }); if (k > 0.3) for (const [a1, b, c, o] of [[-92, -98, 26, 0], [104, -58, 30, 2], [86, 84, 20, 4]]) s += DO_CANH.sao(D[0] + a1, D[1] + b, c * k * (0.55 + 0.45 * S(ta * 4.6 + o)), M.trang); viet(tr, s)
        }
      },
    },
  })

  /* ================= 助: cho bạn đứng lên vai ================= */
  const XT1 = 700, LT = 4.4, YT1 = 890, QUA = [474, 182], HAI2 = 5.75, CHIA = 7.45
  /** Nửa quả táo đỏ, mặt cắt quay ra ta. */
  const nuaDo = (x, y, r, k, g = 0) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f((r / 50) * k * 100) / 100})">${mien(NHAN_VAT.tao.than.D, M.son, `transform="translate(0 46)" stroke="${GIAY}" stroke-width="6" paint-order="stroke" stroke-linejoin="round"`)}${mien(NHAN_VAT.tao.than.D, '#fbf0cf', 'transform="translate(0 41) scale(.86 .88)"')}${vach('M0-14C-14-20-22-6-16 6C-12 14-4 16 0 18C4 16 12 14 16 6C22-6 14-20 0-14Z', '#d8cb95', 3)}${E(-6, 2, 3.4, 5.6, M.nau)}${E(6, 2, 3.4, 5.6, M.nau)}</g>`)
  Object.assign(CANH, {
    助: {
      lon: 4.7, dat: YT1, D: 10, vai: { cay: { ai: 'caytao', x: XT1, lon: LT / 4.7 }, ban: { ai: 'muctinh', x: 440, lon: 0.68, them: ['aomau nghe', `mieng -36:1.2 0.9 ha 1.3 0 1.65 ha 2 meo 3 0 ${HAI2} cuoito 9.4 0`] }, muc: { ai: 'muctinh', x: 188, the: { T: 'ep' }, them: ['mieng -38:1.2 3.95 rang 6.75 ha 7.3 0 7.9 cuoito 9.5 0', 'mohoi 4.1 6.8 ban'] } },
      dien: ['0.6 muc nhin ban', '2.05 ban mat buon 0.75', '2.75 ban nhin muc', '3.2 ban mat vui 0.5', '4 muc mat chat 2.85', `${HAI2} ban mat vui 1.5`, '6.9 muc mat vui 0.5', `${CHIA + 0.45} muc mat vui 1.7`, `${CHIA + 0.55} ban mat vui 1.6`, '5.1 cay mat tron 0.5', '5.9 cay mat vui 1'],
      /** Con dưới: chỗ đứng và độ khuỵu. */
      xm: (t) => khoa(t, [[2.05, 188], [2.8, 306], [6.95, 306], [7.4, 212]]), khuyu: (t) => khoa(t, [[2.75, 0], [3.1, 0.3], [4.0, 0.3], [4.75, 0.035], [6.15, 0.035], [6.5, 0.28], [6.95, 0.28], [7.2, 0]]),
      sua(the, ta, vai) {
        const p = the.muc, b = the.ban, m = vai.muc.m, n = vai.ban.m, k = this.khuyu(ta), run = S(ta * 41) * khoang(ta, 4.0, 6.5, 0.3); nin(vai.cay.m, the.cay, ta, this.D, 0); nin(m, p, ta, this.D, 1); nin(n, b, ta, this.D, 1); p.nhinRot = b.nhinRot = 0
        const X = this.xm(ta), di = Math.max(khoang(ta, 2.05, 2.8, 0.15), khoang(ta, 6.95, 7.4, 0.12)); p.dx = (X - m.x) / m.s + 0.7 * run; p.q += k + 0.01 * S(ta * 1.9) + 0.012 * run; p.rot = 1.2 * run + 6 * khoang(ta, 2.1, 2.8, 0.2); chanDung(p, 0, p.dx, di, 30)
        // Con trên: nhảy với hai lần không tới, nhún lên vai bạn, hái được, tụt xuống.
        const vai1 = m.raSan(p, [3, -103]), h1 = xung(ta, 0.95, 1.4), h2 = xung(ta, 1.65, 2.12), len1 = kep((ta - 3.3) / 0.5), xg = kep((ta - 6.6) / 0.5), ne = len(ta, 2.05, 0.55), DUOI = [440 + 130 * ne, YT1], XUONG = [606, YT1]
        let P = DUOI; if (ta >= 3.3 && ta < 6.6) P = [tron(DUOI[0], vai1[0], muot(len1)), tron(DUOI[1], vai1[1], len1) - 4 * 90 * len1 * (1 - len1)]; else if (ta >= 6.6) P = [tron(vai1[0], XUONG[0], xg), tron(vai1[1], XUONG[1], xg * xg) - 4 * 45 * xg * (1 - xg)]
        b.dx = (P[0] - n.x) / n.s; b.dy = (P[1] - n.y) / n.s - 23 * h1 - 27 * h2; b.bong = Math.max(h1, h2, S(len1 * PI), S(xg * PI)) * 0.8; b.dat = ta < 3.3 || xg >= 1 ? 1 : 0; const lui = khoang(ta, 2.05, 2.6, 0.12); if (lui > 0) chanDung(b, 0, b.dx, lui, 26); b.q += 0.01 * S(ta * 1.7) + 0.12 * (xung(ta, 0.7, 0.97) + xung(ta, 1.42, 1.66) + xung(ta, 3.12, 3.33)) + 0.1 * (rung(ta, 1.4, 20, 8) + rung(ta, 2.12, 20, 8) + rung(ta, 3.8, 18, 6) + rung(ta, 7.1, 18, 6)) - 0.07 * khoang(ta, 5, HAI2, 0.2)
        const voi = khoang(ta, 5.0, HAI2 + 0.05, 0.3); b.rot += 7 * voi + 1.6 * run; ngo(vai, the, 'ban', QUA, len(ta, 0.4, 0.2) * (1 - khoang(ta, 2.1, 4.1, 0.2)) * (1 - len(ta, HAI2, 0.2))); if (ta > 2.9 && ta < 3.9) { p.gy = 0.3; p.gx = 0.9 } if (ta > 7.2) { ngo(vai, the, 'muc', [410, 640], khoang(ta, 7.2, 8, 0.15)); ngo(vai, the, 'ban', [410, 700], khoang(ta, 7.2, 8, 0.15)) }
        const gio = khoang(ta, 0.75, 2.2, 0.16) * (0.75 + 0.25 * Math.max(h1, h2)); b.tay.P = phaTay(b.tay.P, { c: [31, -128], k: 0.35, dai: 60 }, gio); tayToi(vai, the, 'ban', 'P', this.qua(ta, vai, the).slice(0, 2).map((v, i) => v + [-34, 26][i]), len(ta, 5.0, 0.45) * (1 - len(ta, 7.35, 0.2)), { k: 0.5, dai: 50 })
        const nua = len(ta, CHIA, 0.3) * (1 - len(ta, this.D - 0.5, 0.3)); tayToi(vai, the, 'ban', 'T', [474, 716], nua, { k: 0.8, dai: 46 }); tayToi(vai, the, 'muc', 'P', [378, 696], nua, { k: 0.8, dai: 46 }); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 34, -76], k: 1.5, dai: 62 }, khoang(ta, 4, 6.95, 0.25))
      },
      /** Quả táo: treo trên cành, rồi trong tay con trên, rồi ra giữa hai con. */
      qua(t, vai, the) { if (t < HAI2) return [QUA[0] + 2 * S(t * 1.6), QUA[1] + 10 * khoang(t, 5.4, HAI2, 0.2), 3 * S(t * 1.6)]; const n = vai.ban.m, u = nay((t - HAI2) / 0.35), H = n.raSan(the.ban, [48, -112]), w = len(t, 6.95, 0.4), A = [tron(QUA[0], H[0], u), tron(QUA[1] + 10, H[1], u)]; return [tron(A[0], 426, w), tron(A[1], 660, w), 8 * rung(t, HAI2, 11, 3)] },
      dung(x) {
        const nen = matDat(x, 790), canh = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), nay1 = ta > HAI2 ? -30 * Math.exp(-(ta - HAI2) * 2.6) * C((ta - HAI2) * 15) : 10 * khoang(ta, 5.4, HAI2, 0.2), A = [580, 262], B = [530, 128], D = [468, 128 + nay1]
          viet(canh, h <= 0 ? '' : mien(khucTua(A, lat(A, B, h), lat(A, D, h), (t) => tron(11, 5, t)), M.nau) + (h > 0.7 ? mien(LA, M.luc, `transform="translate(${D[0] + 4} ${f(D[1] + 2)}) rotate(${f(196 + nay1)}) scale(.62)"`) + mien(LA, '#6d9c5c', `transform="translate(${D[0] + 30} ${f(D[1] - 6)}) rotate(${f(-112 + nay1)}) scale(.56)"`) : ''))
          const [X, Y, g] = this.qua(ta, x.vai, the), c = nay((ta - CHIA) / 0.35), het = nay((this.D - 0.25 - ta) / 0.3); let s = ta < CHIA ? taoNho(X, Y, 50 * nay((ta - 0.3) / 0.35), g) : nuaDo(tron(426, 380, c), tron(660, 664, c), 50, het, -9 * c) + nuaDo(tron(426, 476, c), tron(660, 684, c), 50, het, 9 * c)
          s += toe(QUA[0], QUA[1] - 50, (ta - HAI2) / 0.3, { n: 7, r: 22, d: 44, w: 9 }) + toe(426, 660, (ta - CHIA) / 0.32, { n: 9, r: 62, d: 52, w: 11 }); viet(tr, s)
        }
      },
    },
  })

  /* ================= 堆: quăng thành một đống chênh vênh ================= */
  const YD2 = 890, XD = 236, TRU = 700
  /** Hộp: [vai, nhân vật, cỡ, x giữa đáy, y đáy, nghiêng, giờ rời tay, nửa bề cao]. */
  const HOP = [['a', 'thunghang', 3.6, 590, 890, 0, 0.95, 25], ['b', 'thungxanh', 3.7, 806, 890, 0, 1.5, 24], ['c', 'thungvang', 3.8, 628, 712, -6, 2.05, 19], ['d', 'thungdo', 3.7, 800, 710, 5, 2.6, 20], ['e', 'thunghang', 2.9, 706, 560, -5, 3.15, 25], ['g', 'thungxanh', 2.7, 748, 414, 9, 3.7, 24], ['h', 'thungnho', 4, 712, 284, -9, 4.55, 12.5]], BAY2 = 0.42
  Object.assign(CANH, {
    堆: {
      lon: 4.7, dat: YD2, D: 9, vai: { ...Object.fromEntries(HOP.map(([k, ai, s, x, y], i) => [k, { ai, x: i ? x : 460, y: i ? y : 560, lon: s / 4.7, ...(i ? { rieng: 1 } : {}) }])), muc: { ai: 'muctinh', x: XD, the: { T: 'ep' }, them: ['mieng -38:1.2 4.95 ha 6.9 cuoito 8.6 0'] } },
      dien: ['5 muc mat hoang 1.9', '6.95 muc mat vui 1.5', ...HOP.map(([k, , , , , , t]) => `${(t + BAY2).toFixed(2)} ${k} mat chat 0.35`), ...HOP.map(([k]) => `5.15 ${k} mat tron 1.5`), ...HOP.map(([k]) => `7 ${k} mat vui 1.2`)],
      /** Cả đống nghiêng bao nhiêu độ. */
      nghieng: (t) => khoa(t, [[4.98, 0], [5.5, 7.5], [6.05, -5.5], [6.5, 3], [6.85, -1.2], [7.1, 0]]) + 0.5 * S(t * 2) * khoang(t, 5, 8.4, 0.3),
      tay: (t) => { let q = HOP[0]; for (const h of HOP) if (t >= h[6] - 0.32) q = h; return q },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, g = this.nghieng(ta); nin(m, p, ta, this.D, 1); p.nhinRot = 0; const q = this.tay(ta), t0 = q[6], nem = xung(ta, t0 - 0.06, t0 + 0.34), da = xung(ta, t0 - 0.34, t0), so = khoang(ta, 5, 6.9, 0.25)
        p.rot = -9 * da + 13 * nem - 3 * so; p.dx += -2 * da + 3 * nem; p.q += 0.01 * S(ta * 1.9) + 0.06 * da - 0.07 * nem - 0.04 * so; p.dy -= 7 * nem; chanDung(p); giauTay(p, 'P'); p.dx += 0.5 * S(ta * 38) * so
        const tren = [...HOP].reverse().find((h) => ta >= h[6]) ?? HOP[0]; ngo(vai, the, 'muc', ta > 5 ? [TRU, 330] : [tren[3], tren[4] - 60], len(ta, 0.3, 0.2) * (1 - len(ta, 7.4, 0.2)))
        p.tay.T = phaTay(p.tay.T, { c: [-35, -92 + 4 * S(ta * 16)], k: 1, dai: 52 }, so)
        for (const [k, , , x, y, r, t1, c] of HOP) {
          const a = the[k], n = vai[k].m, u = (ta - t1) / BAY2, v = kep((ta - t1 + 0.32) / 0.28), h = c * n.s; nin(n, a, ta, this.D, 0); if (vai[k].o.rieng) a.hien = ta < t1 - 0.32 ? 0 : kep(v * 1.8) * (1 - len(ta, this.D - 0.4, 0.25)); a.dat = 0
          const TAY = m.raSan(p, [56, -88]), Q = [x, y - h]; let P, gc
          if (u < 0) { const w = k === 'a' ? 1 : muot(v), S0 = m.raSan(p, [0, -46]); P = lat(S0, TAY, w); gc = -8 }
          else if (u < 1) { const A = [m.x + 56 * m.s, m.y - 88 * m.s], cao = 0.22 * Math.max(0, A[1] - Q[1]) + 68; P = [tron(A[0], Q[0], u), tron(A[1], Q[1], u * u) - 4 * cao * u * (1 - u)]; gc = tron(-8, r, u) + 26 * S(u * PI) * (r < 0 ? -1 : 1); a.gy = 0.6 }
          else { // nằm trong đống: đống nghiêng thì tầng trên lệch nhiều hơn tầng dưới, hộp mới rơi xuống thì cả đống nảy
            const cao = (YD2 - y) / 600, len2 = y < 880, G = len2 ? g * (0.25 + 0.75 * cao) * RAD : 0, X = Q[0] - TRU, Y = Q[1] - YD2; let lay = 0; for (const o of HOP) if (o[6] >= t1) lay += (o[6] === t1 ? 1 : 0.35) * rung(ta, o[6] + BAY2, 24, 8); P = [TRU + X * C(G) - Y * S(G), YD2 + X * S(G) * 0.4 + Y * C(G)]; gc = r + (len2 ? g * (0.4 + 0.8 * cao) + 3.2 * lay : 0.5 * lay); a.q += 0.07 * lay }
          dat(vai, the, k, P, gc, c)
        }
      },
      dung(x) {
        const nen = matDat(x, 790), t1 = tayMem(x, 'muc'), m = x.vai.muc.m, tr = x.el(x.truoc, 'g'), bong = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          nen(hien); const q = this.tay(ta), t0 = q[6], p = the.muc, so = khoang(ta, 5, 6.9, 0.25), k = Math.min(nay(ta / 0.36), muot((this.D - 0.02 - ta) / 0.3)), l1 = q === HOP[0] ? 1 : len(ta, t0 - 0.32, 0.28), ve = len(ta, t0 + 0.24, 0.26)
          const N = [...m.raSan(p, [41, -13]), 18, 100, 20, 0], O = [...m.raSan(p, [tron(20, 56, l1), tron(-40, -88 + (q[7] * q[2]) / m.s + 2, l1)]), 0, -20, 20, 0], V = [...m.raSan(p, [70, -74]), -10, 10, 20, 0], B = [...m.raSan(p, [50, -96 + 4 * S(ta * 16 + 1)]), 10, -70, 20, 0], z = len(ta, t0 - 0.02, 0.12), Z = lat(lat(lat(O, V, z), N, ve), B, so); t1(the, [21, -42], Z, oTay(Z, { k, w: [22, 15], xoe: Math.max(z * (1 - ve), so) * 0.9 }))
          let o = ''; for (const [, , s1, X, Y, , t2] of HOP) o += Y > 880 ? bui(X, Y, (ta - t2 - BAY2) / 0.7, 1, 0, '#c9b78f') : toe(X, Y - 4, (ta - t2 - BAY2) / 0.26, { n: 6, r: 24 * s1, d: 40, w: 9, g0: 160, g1: 380 }); viet(tr, o)
          viet(bong, `<ellipse class="dat" cx="${TRU}" cy="${YD2 + 2}" rx="${f(236 * kep(hien) * len(ta, 1.3, 0.5))}" ry="15"/>`)
        }
      },
    },
  })

  /* ================= 帮: chạy tới ôm giúp một nửa ================= */
  const YB = 884, HOPB = [['h1', 'thunghang', 2.75, 25, 0], ['h2', 'thungxanh', 2.15, 24, 8], ['h3', 'thungvang', 3.1, 19, -8], ['h4', 'thungdo', 2.4, 20, 6]], DO1 = 3.0
  Object.assign(CANH, {
    帮: {
      lon: 4.7, dat: YB, D: 9, vai: { ban: { ai: 'mucha', x: 270, lon: 0.92, them: ['aomau nghe', 'mohoi 0.9 3.6 ban'] }, muc: { ai: 'mucha', x: 716, rieng: 1, them: ['mieng -58:1 1.5 ha 2.6 0 4.5 cuoito 8.3 0'] }, ...Object.fromEntries(HOPB.map(([k, ai, s, c, o], i) => [k, { ai, x: 270 + o, y: [800, 662, 559, 441][i], lon: s / 4.7 }])) },
      dien: ['1.5 muc nhin ban', '0.95 h1 mat chat 2', '1 h2 mat xoay 2.1', '1.1 h3 mat xoay 2.1', '1.05 h4 mat hoang 2', '4 ban mat tron 0.45', '4.45 ban mat vui 1.2', '4.7 muc mat vui 1.2', '6.6 ban mat vui 1.3', '6.6 muc mat vui 1.3', ...HOPB.map(([k]) => `4.5 ${k} mat vui 3`)],
      di: (t) => 84 * khoa(t, [[4.9, 0], [7.9, 1]]), dangDi: (t) => khoang(t, 4.9, 7.9, 0.25), chia: (t) => nay((t - DO1) / 0.6),
      sua(the, ta, vai) {
        const b = the.ban, p = the.muc, n = vai.ban.m, m = vai.muc.m, d = this.di(ta), dg = this.dangDi(ta), z = kep(this.chia(ta)), lao = khoang(ta, 0.5, DO1 + 0.1, 0.4), L = S(ta * 4.3) * lao, w = d / 10
        nin(n, b, ta, this.D, 1); nin(m, p, ta, this.D, 1); b.nhinRot = p.nhinRot = 0
        const xb = 270 + 34 * L + d; b.dx = (xb - n.x) / n.s; b.rot = 8 * S(ta * 4.3 + 0.7) * lao; b.q += 0.07 * (1 - z) + 0.02 * S(ta * 17) * lao - 0.02 * z + 0.02 * S(w * 2) * dg; b.dy -= 3 * Math.abs(S(w)) * dg; chanDung(b, 0, ta < 4 ? (75 * L) / n.s : d / n.s, Math.max(lao * 0.9, dg), 26); giauTay(b)
        const xm = khoa(ta, [[1.35, 1230], [2.45, 536], [3.0, 536], [3.7, 716]]) + d, chay = khoang(ta, 1.35, 2.45, 0.15), lui = khoang(ta, 3.0, 3.7, 0.12); p.hien = ta > 1.3 ? 1 - len(ta, this.D - 0.4, 0.25) : 0; p.dx = (xm - m.x) / m.s; p.rot = -9 * chay - 5 * khoang(ta, 2.5, DO1 + 0.3, 0.2); p.dy -= 7 * Math.abs(S(ta * 13)) * chay + 3 * Math.abs(S(w + 0.6)) * dg; p.q += 0.01 * S(ta * 1.9) + 0.06 * rung(ta, DO1 + 0.6, 16, 6); chanDung(p, 0, p.dx, Math.max(chay, dg, lui), 30); giauTay(p); if (chay > 0) { p.gx = -0.9; p.gy = 0 }
        // Thấy nhau sau chồng hộp.
        const thay = len(ta, 3.6, 0.2) * (1 - khoang(ta, 6.4, 8.4, 0.2)); ngo(vai, the, 'ban', m.raSan(p, [0, -73]), thay); ngo(vai, the, 'muc', n.raSan(b, [0, -73]), thay)
        const nang = 1 - z; let day = tron(868, 800, nang), dm = 870; const day0 = day; HOPB.forEach(([k, , , c, o], i) => {
          const a = the[k], q = vai[k].m, h = c * q.s; nin(q, a, ta, this.D, 0); a.dat = 0; if (i === 2) day = 800 - 2 * (vai.h1.m.s * 25 + vai.h2.m.s * 24)
          const G = 9 * S(ta * 4.3 - 0.5 - i * 0.45) * lao, cao = (i > 1 ? 800 : day0) - day, A = [xb + o + cao * S((G * 0.9 + b.rot) * RAD), day - h - 3 * Math.abs(S(w)) * n.s * dg]
          if (i > 1) { const B = [xm + o * 0.8, dm - h - 3 * Math.abs(S(w + 0.6)) * m.s * dg]; dat(vai, the, k, [tron(A[0], B[0], z), tron(A[1], B[1], z) - 190 * S(z * PI)], G * nang + 4 * rung(ta, DO1 + 0.6, 14, 4), c); dm -= 2 * h } else dat(vai, the, k, A, G + 3 * S(w + i) * dg * 0.6, c); day -= 2 * h
        })
      },
      dung(x) {
        const nen = matDat(x, 790), cay = x.el(x.sau, 'g'), tb = [0, 1].map(() => tayMem(x, 'ban')), tm = [0, 1].map(() => tayMem(x, 'muc')), g1 = x.el(x.truoc, 'g'), g2 = x.el(x.truoc, 'g'), id = maId('gi'), tr = x.el(x.truoc, 'g')
        const vienHop = (the, k) => [[x.vai[k].m.D, x.vai[k].m.maTran(the[k])]]
        const om = (the, T, ten, hop1, k, z = 1) => { const q = x.vai[hop1].m, c = q.w * 37, mm = x.vai[ten].m; return T.map((t, i) => { const s = i ? 1 : -1, E1 = q.raSan(the[hop1], [s * (c - 5), 1]), N = [...mm.raSan(the[ten], [s * 41, -13]), s < 0 ? 162 : 18, s < 0 ? 80 : 100, 20, 0], O = [...E1, s < 0 ? 170 : 10, s < 0 ? 18 : 162, 20, 0], Z = lat(N, O, z); return t(the, [s * 22, -40], Z, oTay(Z, { k, w: [21, 15], cong: ten === 'muc' ? 0.36 + 0.3 * kep(this.chia(this.gio)) : 0.72 })) }).filter(Boolean) }
        return (ta, the, { hien }) => {
          nen(hien); this.gio = ta; const k = Math.min(nay(ta / 0.36), muot((this.D - 0.02 - ta) / 0.3)), h = nay(kep(hien)); viet(cay, h <= 0 ? '' : `<g transform="translate(560 812) scale(${f(h * 100) / 100})">${mien('M-13 0L-9-150H9L13 0Z', M.nau)}${mien(outline([[-92, -150], [-104, -214], [-62, -282], [4, -308], [70, -278], [104, -212], [88, -150], [0, -134]]), '#8fae7c')}</g>`)
          deTren(g1, id + 'a', om(the, tb, 'ban', 'h1', k), vienHop(the, 'h1'))
          const km = ta > 1.35 ? muot((this.D - 0.3 - ta) / 0.25) : 0; deTren(g2, id + 'b', om(the, tm, 'muc', 'h3', km, len(ta, 2.3, 0.45)), vienHop(the, 'h3'))
          viet(tr, toe(...x.vai.muc.m.raSan(the.muc, [-8, -20]), (ta - DO1 - 0.56) / 0.28, { n: 6, r: 110, d: 44, w: 10, g0: 190, g1: 350 }) + bui(640, YB, (ta - 2.5) / 0.7, 1, 1, '#c9b78f'))
        }
      },
    },
  })
}
