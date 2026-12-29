/* CHỮ TRỪU TƯỢNG · 44. Làm, xử lý, vận hành   (giao-viec-20.md)
   Mẻ 1: 办 弄 务 备 改 划 设 施 置. Hàm nhỏ ở đầu chép từ tt-42.js (de chép từ dt-dong.js). */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, datChan } = DO_CANH.tien, { toe, duongDut, doDuong } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s, ky = k) => (k <= 0.01 || ky <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const toi = (m, p, t, X, Y, u = 1, o = {}) => buong(p, t, m.vaoRieng(p, [X, Y]), u, { k: 0.6, ...o })
  /** Nội suy theo mốc [[giây, x, y, …], …], mỗi đoạn êm hai đầu. */
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], u = muot((t - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => tron(v, B[j + 1], u)) }
  const ngoiSao = (x, y, r, m = '#f2b632') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, m, vienGiay(5)))
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const gach = (y, mau, vien) => hop(-20, y, 1044, 1044, 0, mau) + net(`M-20 ${y}H1044`, vien, 8)
  const khoi = (x, y, u, r = 60, mau = '#fffdf6') => { if (u <= 0 || u >= 1) return ''; let s = ''; for (let i = 0; i < 6; i++) { const a = (i / 6) * PI * 2; s += cham(f(x + C(a) * r * u), f(y + S(a) * r * 0.6 * u), f(r * 0.45 * (1 - u) + 6), mau, `opacity="${r2(1 - u * u)}" stroke="#c4bba6" stroke-width="3"`) } return s }
  /** Chót tua vắt ngang cán đang cầm: một khúc xúc tu trơn, tâm (X, Y), nửa dài r, bề dày w. Không vẽ vòng tròn (trông như nắm tay). */
  const cuon = (X, Y, r, w) => { const s = X < 420 ? -1 : 1, d = `M${f(X - s * r * 1.15)} ${f(Y + r * 0.75)}Q${f(X - s * r * 0.1)} ${f(Y - r * 0.35)} ${f(X + s * r * 1.1)} ${f(Y - r * 0.15)}`; return net(d, GIAY, w + 9) + net(d, 'var(--muc)', w) }
  /* Vẽ lại tua của một con đè lên đồ đang cầm, có viền giấy. */
  const de = (x, ten, tays = 'TP', cha = x.truoc) => {
    const m = x.vai[ten].m, g = el(cha, 'g', { 'stroke-linejoin': 'round' }); for (const t of tays) { const h = '#' + m.tay[t].da.id; el(g, 'use', { href: h, stroke: 'var(--giay)', 'stroke-width': f(9 / m.s) }); el(g, 'use', { href: h }) }
    return (ta, the, D, k) => { g.style.display = k ? '' : 'none'; if (k) DO_CANH.theo(g, m, the[ten], ta, D) }
  }

  /* ================= 办: chồng giấy, đóng dấu từng tờ, mặt bàn trống trơn ================= */
  /* [giây bắt đầu, dài] của từng tờ: càng về sau càng nhanh. */
  const TO = [[0.45, 1.2], [1.65, 0.82], [2.47, 0.68], [3.15, 0.58], [3.73, 0.5], [4.23, 0.46], [4.75, 0.48]]
  const MAU_TAI = ['#d4607f', '#5a8fb8', '#dda033', '#5b8a4c', '#9a6a9c', '#3b8279', '#d0703a']
  const chongY = (i) => 748 - (i + 1) * 63 + 31
  /** Tờ giấy đang bay, tâm (0, 0): u = 0 là một tập trong chồng, u = 1 là nằm trải trên bàn. */
  const toGiay = (u, mau, dau) => {
    const w = tron(246, 290, u), h = tron(57, 126, u)
    let s = hop(-w / 2, -h / 2, w / 2, h / 2, 10, M.trang, `stroke="#a8956f" stroke-width="6"`) + hop(w / 2 - 40, -h / 2, w / 2, h / 2, 6, mau)
    s += net(`M${f(-w / 2 + 24)} ${f(-h / 2 + h * 0.34)}h${f(w * 0.3)}M${f(-w / 2 + 24)} ${f(-h / 2 + h * 0.68)}h${f(w * 0.42)}`, '#c9bda3', 8)
    if (dau > 0.01) s += G(46, -2, -4, nay(dau) * 1.05, net('M-62-4L-18 38L68-46', GIAY, 42) + net('M-62-4L-18 38L68-46', M.son, 28))
    return s
  }
  const conDau = hop(-19, -18, 19, 42, 8, '#8d5a2e', vienGiay(8)) + cham(0, -40, 37, '#a8703c', vienGiay(8)) + cham(-11, -50, 10, '#c99257') + hop(-66, 34, 66, 76, 12, '#8d5a2e', vienGiay(8)) + hop(-60, 72, 60, 94, 6, M.son, vienGiay(6))
  CANH.办 = {
    lon: 5.3, dat: 806, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 462, them: ['mieng 0 ngang 1.1 cuoi 2.4 ngang 3.6 rang 5.15 ha 5.45 cuoi 6.7 cuoito 8.2'] } },
    dien: [],
    dauTua(ta) {
      // Chỗ chót tua phải (cầm con dấu) và chót tua trái (hất tờ giấy).
      let k = 0, tr = [326, 700]
      for (let i = 0; i < 7; i++) {
        const [a, d] = TO[i], u = (ta - a) / d
        if (u > 0.3 && u < 0.85) k = Math.max(k, u < 0.56 ? muot((u - 0.3) / 0.26) ** 2 : 1 - muot((u - 0.62) / 0.23))
        if (u > -0.12 && u < 0.4) { const z = khoang(u, -0.02, 0.22, 0.12); tr = [tron(tr[0], 300, z), tron(tr[1], chongY(6 - i), z)] }
      }
      const nhanh = len(ta, 2.4, 1.4)
      return { k, P: [tron(828, 690, k), tron(tron(556, 590, nhanh), 658, k)], T: tr }
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = this.dauTua(ta)
      const lam = khoang(ta, 0.25, 5.15, 0.25)
      p.gy = 0.7 * lam; let gx = 0
      for (const [a, d] of TO) { const u = (ta - a) / d; if (u > -0.05 && u < 1) gx = u < 0.25 ? -0.9 : 0.8 }
      p.gx = tron(p.gx, gx, lam)
      p.rot += 2.4 * q.k
      p.q += 0.05 * q.k
      if (ta < 5.15) { toi(m, p, 'P', q.P[0], q.P[1], muot((ta - 0.1) / 0.35), { k: 0.5 }); toi(m, p, 'T', q.T[0], q.T[1], muot((ta - 0.1) / 0.35), { k: 0.5 }) }
      else {
        // Quăng con dấu, phủi hai tua, rồi ngả lưng.
        const nem = muot((ta - 5.15) / 0.2)
        toi(m, p, 'P', tron(q.P[0], 880, nem), tron(q.P[1], 420, nem), 1, { k: 0.5 })
        toi(m, p, 'T', q.T[0], q.T[1], 1, { k: 0.5 })
        const phui = muot((ta - 5.45) / 0.25), l = S(ta * 26) * khoang(ta, 5.65, 6.4, 0.15)
        for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * (6 + 2.5 * l), -17 - s * 5 * l], phui, { k: 1.5, dai: 52, tr: 1 })
        const nga = muot((ta - 6.6) / 0.5)
        for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 49, -86], nga, { k: 1.25, dai: 74, tr: 0 })
        p.rot -= 7 * nga; p.q -= 0.05 * nga
        if (ta > 6.75) { p.mat = 'vui'; p.gy = -0.3; p.gx = -0.3 }
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ban = lop(x), tua = de(x, 'muc'), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, nga = muot((ta - 6.6) / 0.5)
        let s = nen('#ead9b8') + gach(940, '#c9b08a', '#a8895f')
        s += `<g transform="rotate(${f(-5 * nga)} 462 760)">` + hop(262, 420, 662, 790, 80, '#b5654a', VN) + hop(296, 454, 628, 760, 56, '#c87a5c') + '</g>'
        sau(mo(h, s))
        // Bàn.
        let b = hop(70, 846, 126, 990, 10, '#7d4f28') + hop(898, 846, 954, 990, 10, '#7d4f28')
        b += mien(goc([[52, 690, 14], [972, 690, 14], [1012, 802, 6], [12, 802, 6]]), '#c48f56', VN) + hop(12, 798, 1012, 850, 10, '#9c6a34', VN)
        // Mặt bàn sáng bóng khi đã sạch.
        const sach = muot((ta - 5.25) / 0.35)
        if (sach > 0.01) b += mo(sach, mien('M150 700H260L196 794H86ZM300 700H340L276 794H236ZM760 700H840L880 794H800Z', '#e8c38c'))
        // Chồng giấy.
        for (let i = 0; i < 7; i++) {
          if (ta >= TO[6 - i][0]) continue
          const y = chongY(i), x0 = 36 + ((i * 29) % 17)
          b += G(x0 + 123, y, 0, 1, toGiay(0, MAU_TAI[i], 0))
        }
        ban(mo(h, b))
        tua(ta, the, this.D, h > 0.9 && ta > 0.15)
        let o = ''
        for (let i = 0; i < 7; i++) {
          const [a, d] = TO[i], u = (ta - a) / d
          if (u < 0 || u > 1.5) continue
          const bay = kep(u / 0.36), e = muot(bay), y0 = chongY(6 - i), X0 = 159 + (((6 - i) * 29) % 17)
          let X = (1 - e) * (1 - e) * X0 + 2 * e * (1 - e) * 330 + e * e * 694, Y = (1 - e) * (1 - e) * y0 + 2 * e * (1 - e) * 850 + e * e * 746
          const di = kep((u - 0.76) / (i === 6 ? 0.62 : 0.6))
          let g = 0, k = 1
          if (di > 0) { X += 520 * di ** 1.4; Y -= 420 * di - 90 * di * di; g = 24 * di; k = 1 + 0.25 * Math.sin(di * PI) }
          if (di > 0 && di < 0.9) o += mo(1 - di, net(`M${f(X - 190)} ${f(Y + 80)}l-70 46M${f(X - 160)} ${f(Y + 126)}l-56 40`, '#a8895f', 10))
          if (X < 1200) o += G(X, Y, g, k, toGiay(e, MAU_TAI[6 - i], kep((u - 0.56) / 0.14)))
        }
        // Con dấu đỏ ở chót tua phải.
        const [tx, ty] = m.raSan(p, p.tay.P.c), hienDau = muot((ta - 0.15) / 0.25), nem = kep((ta - 5.18) / 0.4)
        if (ta < 5.6 && hienDau > 0.01) {
          const X = nem > 0 ? tx + 330 * nem : tx, Y = nem > 0 ? ty - 360 * nem + 120 * nem * nem : ty
          o += G(X, Y, 320 * nem - 8 * (1 - this.dauTua(ta).k), hienDau, conDau)
          if (nem <= 0) o += cuon(X, Y + 8, 27, 24, 150)
        }
        for (let i = 0; i < 7; i++) { const [a, d] = TO[i], tc = a + 0.56 * d, to = i === 0 || i === 6; o += toe(694, 752, (ta - tc) / (to ? 0.42 : 0.3), { n: 8, r: 140, d: to ? 70 : 46, w: to ? 16 : 12, mau: '#fffdf6', g0: 150, g1: 390 }) }
        // Phủi bụi, mặt bàn lấp lánh.
        for (const t of [5.75, 6.05, 6.35]) { const u = (ta - t) / 0.4; o += toe(462, 752, u, { n: 7, r: 76, d: 70, w: 12, mau: '#fffdf6', g0: 140, g1: 400 }) + khoi(352, 744, u, 46, '#d9c6a0') + khoi(572, 744, u, 46, '#d9c6a0') }
        if (sach > 0.01) [[140, 740, 46, 0], [850, 736, 40, 0.5], [640, 782, 30, 1.1], [330, 768, 26, 1.7]].forEach(([X, Y, r, f0]) => { o += ngoiSao(X, Y, r * sach * (0.62 + 0.38 * S((ta + f0) * 4.2))) })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 弄: vặn đồng hồ, lò xo bật tung, giấu ra sau lưng ================= */
  /** Lò xo từ (0, 0) tới (X, Y): n vòng, bề ngang r, đầu có nút. */
  const loXo = (x0, y0, x1, y1, r = 30, n = 6, w = 13) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L
    let d = `M${f(x0)} ${f(y0)}`
    for (let i = 1; i <= n * 2; i++) { const t = (i - 0.5) / (n * 2), q = i % 2 ? 1 : -1; d += `L${f(x0 + dx * t - uy * r * q)} ${f(y0 + dy * t + ux * r * q)}` }
    d += `L${f(x1)} ${f(y1)}`
    return net(d, GIAY, w + 12) + net(d, '#5f6b73', w) + cham(f(x1), f(y1), w, '#dda033', vienGiay(6))
  }
  const banhRang = (r, mau) => mien(goc(Array.from({ length: 32 }, (_, i) => { const a = (i / 32) * PI * 2, d = i % 4 < 2 ? r : r * 0.74; return [C(a) * d, S(a) * d, 3] })), mau, vienGiay(7)) + cham(0, 0, r * 0.3, GIAY) + cham(0, 0, r * 0.14, mau)
  const notNhac = (x, y, k, mau = M.cham) => G(x, y, -8, k, E(-10, 22, 17, 13, mau, `transform="rotate(-20 -10 22)"`) + net('M5 20V-34Q22-30 28-12', mau, 9))
  CANH.弄 = {
    lon: 4.9, dat: 898, D: 8,
    vai: {
      dongho: { ai: 'baothuc', x: 716, lon: 0.76, them: ['mieng -27:1 1.15 0 cuoito 2.2 hau 3.2 hato 3.9 meo'] },
      muc: { ai: 'mucbe', x: 286, them: ['mieng 0 cuoi 2.3 cuoito 2.75 o 3.2 hato 3.9 ngang 4.5 hau 6.0 ha 6.5 hau 8'] },
    },
    dien: [],
    /** Mức giấu: 0 là đồng hồ còn đứng bên phải, 1 là đã ra sau lưng. */
    giau(ta) { return muot((ta - 4.35) / 0.55) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, c = the.dongho, D = vai.dongho.m, u = this.giau(ta)
      c.dat = ta > 4.6 ? 0 : 1; c.nhinRot = 0
      D.s0 ??= D.s
      // Vặn: đồng hồ nhột, rồi trợn mắt rung bần bật.
      const van = khoang(ta, 0.6, 2.0, 0.15), qua = khoang(ta, 2.2, 3.18, 0.12)
      c.rot += 5 * S(ta * 15) * van + 4 * S(ta * 47) * qua
      c.dx += (7 * S(ta * 61) * qua) / D.s
      c.q += 0.04 * S(ta * 15) * van - 0.1 * len(ta, 2.3, 0.8) * (1 - len(ta, 3.18, 0.06)) + 0.14 * rung(ta, 3.2, 21, 4)
      if (ta > 0.8 && ta < 2.1) c.mat = 'vui'
      else if (ta > 2.2 && ta < 3.2) c.mat = 'tron'
      else if (ta >= 3.2 && ta < 4.6) c.mat = 'xoay'
      c.gx = ta < 3.2 ? -0.7 : 0
      // Mực: vặn bằng tua phải, giật mình, rồi ôm đồng hồ giấu sau lưng.
      const giat = nay((ta - 3.2) / 0.3) * (1 - muot((ta - 4.1) / 0.3))
      p.rot += -8 * giat + 3 * S(ta * 9) * qua; p.dy -= (26 * xung(ta, 3.2, 3.65) + 16 * xung(ta, 6.02, 6.4))
      p.q -= 0.08 * xung(ta, 6.02, 6.4) + 0.05 * giat
      m.x = tron(286, 424, u)
      p.gx = ta < 2.3 ? 0.8 : ta < 4.3 ? 0.9 : 0; p.gy = ta < 2.3 ? 0.3 : ta < 3.8 ? -0.2 : ta < 4.3 ? 0.8 : 0
      if (ta > 2.5 && ta < 4.1) p.mat = 'tron'
      const [kx, ky] = this.num(ta)
      if (ta < 3.25) toi(m, p, 'P', kx, ky, muot((ta - 0.15) / 0.35), { k: 0.7 })
      else {
        const roi = muot((ta - 3.25) / 0.25)
        toi(m, p, 'P', tron(kx, 560, roi), tron(ky, 620, roi), 1 - u, { k: 0.8 })
      }
      buong(p, 'T', [-45, -52], giat, { k: 0.9 })
      if (u > 0) for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 10, -30], u, { k: 0.7, tr: 0 })
      if (ta > 4.9) { p.gx = -0.95; p.gy = -0.8; p.rot += 3 * S(ta * 4) }
      if (ta > 6.02 && ta < 6.55) { p.mat = 'tron'; p.gx = 0.9; p.gy = -0.9 }
      // Đồng hồ trượt ra sau lưng, nhấc khỏi đất và thu nhỏ một chút.
      D.x = tron(716, m.x + 150, u); D.y = tron(898, 862, u) - 90 * S(u * PI) + p.dy * 4 * u; D.s = D.s0 * (1 - 0.18 * u)
    },
    num(ta) { const van = khoang(ta, 0.6, 2.0, 0.15), qua = khoang(ta, 2.2, 3.15, 0.12), a = this.goc(ta); return [500 + 14 * C(a) * (van + qua), 718 + 22 * S(a) * (van + qua)] },
    goc(ta) { return ta < 2.2 ? 9 * Math.max(0, ta - 0.6) : 12.6 + 19 * (Math.min(ta, 3.2) - 2.2) },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), D = x.vai.dongho.m, m = x.vai.muc.m
      /* Bánh răng bay ra: [vx, vy, chỗ rơi y, cỡ, màu]. */
      const RANG = [[-150, -880, 930, 52, '#dda033'], [300, -820, 912, 44, '#8f9592'], [180, -1050, 960, 36, '#c4661a'], [-330, -640, 952, 38, '#8f9592']]
      return (ta, the, { hien }) => {
        const h = kep(hien), c = the.dongho, p = the.muc, u = this.giau(ta)
        const dh = (X, Y) => D.raSan(c, [X, Y])
        let s = nen('#d7e6d2') + gach(900, '#c99a68', '#a8774a')
        const no = ta >= 3.2
        if (no) {
          // Sao nổ phía sau đồng hồ.
          const k = nay((ta - 3.2) / 0.22) * (1 - muot((ta - 3.75) / 0.3))
          if (k > 0.01) s += G(716, 700, 8 * ta, k, mien(goc(Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * PI * 2, r = i % 2 ? 215 : 310; return [C(a) * r, S(a) * r, 4] })), '#fbe3a0'))
          // Lò xo còn dính trên đồng hồ, lắc lư. Giấu rồi thì thò ra từ sau lưng mực.
          const ra = nay((ta - 3.2) / 0.3), lac = (i) => S(ta * (7 + i) + i * 2) * (20 + 45 * Math.exp(-(ta - 3.2) * 1.8))
          const goc0 = [[-22, -88], [30, -86], [44, -48]].map(([a, b]) => dh(a, b))
          const dich = [[-110, -190], [120, -205], [200, -40]]
          const giau = [[m.x - 270, 420], [m.x + 250, 330], [m.x + 330, 640]], vao = [[m.x - 80, 640], [m.x + 70, 590], [m.x + 90, 750]]
          for (let i = 0; i < 3; i++) {
            const [ax, ay] = goc0[i], x0 = tron(ax, vao[i][0], u), y0 = tron(ay, vao[i][1], u)
            const x1 = tron(ax + dich[i][0], giau[i][0], u) + lac(i), y1 = tron(ay + dich[i][1], giau[i][1], u) + lac(i + 1) * 0.5
            s += loXo(x0, y0, tron(x0, x1, ra), tron(y0, y1, ra), 30, 6)
          }
          // Cú "boing" thứ hai.
          const k2 = nay((ta - 6.0) / 0.3)
          if (k2 > 0.01) { const x0 = m.x - 40, y0 = 560, x1 = x0 - 90 + S(ta * 11) * 46 * Math.exp(-(ta - 6) * 1.2), y1 = 190 + p.dy * 4; s += loXo(x0, y0, tron(x0, x1, k2), tron(y0, y1, k2), 36, 7, 15) + toe(x1, y1, (ta - 6.08) / 0.45, { n: 9, r: 46, d: 74, w: 15, mau: M.son }) }
        }
        sau(mo(h, s))
        let o = ''
        // Núm vặn to bên hông đồng hồ.
        if (ta < 3.2) {
          const [kx, ky] = this.num(ta), [ex, ey] = dh(-40, -44), a = this.goc(ta), lat = 0.3 + 0.7 * Math.abs(C(a * 0.8))
          o += net(`M${f(ex)} ${f(ey)}L${f(kx)} ${f(ky)}`, GIAY, 40) + net(`M${f(ex)} ${f(ey)}L${f(kx)} ${f(ky)}`, '#5f6b73', 26)
          o += G(kx - 6, ky, 0, 1, E(0, -36, 26, 36, '#dda033', vienGiay(8)) + E(0, 36, 26, 36, '#dda033', vienGiay(8)) + cham(0, 0, 18, '#b7801c'), lat)
          if (ta > 0.5) o += cuon(kx - 8, ky, 25, 24, 40 + a * 20)
          const van = khoang(ta, 0.7, 2.0, 0.2) + khoang(ta, 2.2, 3.2, 0.1)
          if (van > 0.05) o += mo(van, net(`M${f(kx - 40)} ${f(ky - 76)}q44-34 88-6l-26-2m26 2l-6-26M${f(kx + 46)} ${f(ky + 82)}q-44 34-88 6l26 2m-26-2l6 26`, M.cham, 10))
          const qua = khoang(ta, 2.35, 3.2, 0.2)
          if (qua > 0.05) o += mo(qua, net(`M560 ${f(520 + 8 * S(ta * 40))}l-34-30M886 ${f(528 - 8 * S(ta * 40))}l36-30M896 700h46M890 640h34`, M.son, 14))
        }
        // Bánh răng tung ra, rơi xuống; cái đầu tiên lăn về chân mực.
        if (no) RANG.forEach(([vx, vy, san, r, mau], i) => {
          const t = ta - 3.2, G0 = 2300, tCham = (-vy + Math.sqrt(vy * vy + 2 * G0 * (san - r - 640))) / G0, tt = Math.min(t, tCham)
          let X = 716 + vx * tt, Y = 640 + vy * tt + 0.5 * G0 * tt * tt, g = 420 * tt * (vx < 0 ? -1 : 1)
          Y -= t > tCham ? 60 * Math.abs(S(Math.min(1, (t - tCham) / 0.3) * PI)) : 0
          if (i === 0 && t > tCham) { const l = muot((t - tCham - 0.1) / 0.85); X -= (X - 128) * l; g -= 560 * l }
          o += G(X, Y, g, 1, banhRang(r, mau))
        })
        // Huýt sáo.
        for (const [t0, dx] of [[4.95, -200], [5.5, -250], [6.9, -205], [7.35, -255]]) { const v = (ta - t0) / 1.0; if (v > 0 && v < 1) o += mo(Math.min(1, (1 - v) * 3), notNhac(m.x + dx - 40 * v, 650 - 190 * v + 14 * S(v * 9), nay(v * 4))) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 务: bảng việc, làm xong tờ nào gạch tờ ấy ================= */
  const HINH_VIEC = {
    choi: net('M42-72L-6 8', '#a8703c', 16) + mien('M-30-6L22 24Q10 66-16 80L-72 44Q-56 14-30-6Z', '#e8b640') + net('M-28 18L-50 56M-8 28L-24 68', '#b7801c', 7) + net('M-30-6L22 24', M.son, 14),
    cay: hop(-13, 6, 13, 70, 6, '#8d5a2e') + cham(-30, -6, 36, '#5b8a4c') + cham(30, -6, 36, '#5b8a4c') + cham(0, -40, 46, '#6c9f56') + net('M-52 72H52', '#9a6b45', 14),
    thu: hop(-76, -48, 76, 52, 10, '#9cc6e6') + net('M-74-44L0 14L74-44', M.cham, 10) + cham(0, 14, 15, M.son),
    bat: E(0, 46, 76, 24, '#9cc6e6', `stroke="${M.cham}" stroke-width="7"`) + E(0, 16, 76, 24, '#d6ebf8', `stroke="${M.cham}" stroke-width="7"`) + E(0, -14, 76, 24, '#fffdf6', `stroke="${M.cham}" stroke-width="7"`) + E(0, -14, 40, 10, '#9cc6e6'),
    ao: mien('M-30-64L-78-32L-56 4L-42-4V68H42V-4L56 4L78-32L30-64Q0-38-30-64Z', '#d4607f'),
    ca: mien('M-62 0Q-20-56 34-18L76-48V48L34 18Q-20 56-62 0Z', '#d0703a') + cham(-30, -8, 10, '#fffdf6') + cham(-30, -8, 5, M.muc),
    bua: net('M-34 62L24-24', '#a8703c', 18) + mien('M-12-56L22-78L66-12L32 10Z', '#5f6b73'),
  }
  const toViec = (hinh, mau = '#fffdf6') => hop(-118, -122, 118, 122, 12, mau, `stroke="#8d5a2e" stroke-width="5"`) + G(0, 14, 0, 1.12, HINH_VIEC[hinh]) + cham(0, -98, 15, M.son, `stroke="#8f2318" stroke-width="4"`)
  const O_VIEC = [[196, 164], [512, 164], [828, 164], [196, 436], [512, 436], [828, 436]], TEN_VIEC = ['choi', 'cay', 'thu', 'bat', 'ao', 'ca']
  /* [ô, tay, [giây gỡ, giây tới nơi, giây đem trả, giây gắn lại], chỗ cầm, giây gạch] */
  const VIEC44 = [[0, 'T', [0.6, 1.0, 1.75, 2.05], [196, 842], 2.08], [1, 'T', [2.65, 3.05, 3.9, 4.22], [200, 842], 4.25], [2, 'P', [4.55, 4.82, 4.98, 5.2], [812, 802], 5.2], [3, 'T', [5.18, 5.42, 5.56, 5.78], [196, 842], 5.78]]
  const viTriTo = (i, ta) => {
    const [o, , [a, b, c, d], H] = VIEC44[i], [X, Y] = O_VIEC[o], k = muot((ta - a) / (b - a)) * (1 - muot((ta - c) / (d - c)))
    return [tron(X, H[0], k), tron(Y, H[1], k), tron(1, 0.62, k), -7 * k * (H[0] < 512 ? 1 : -1)]
  }
  CANH.务 = {
    lon: 3.75, dat: 1002, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng 0 cuoi 1.0 rang 1.8 cuoi 3.1 ha 3.9 cuoi 4.5 rang 5.9 ha 7.0 o 7.5 meo 8.6', 'mohoi 4.8 7.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const quet = khoang(ta, 1.0, 1.85, 0.15), tuoi = khoang(ta, 3.0, 3.95, 0.18)
      p.rot += 6 * S(ta * 16) * quet + 6 * tuoi
      p.q += 0.04 * Math.abs(S(ta * 16)) * quet
      let gx = 0, gy = 0
      VIEC44.forEach(([, t, [a, , , d]], i) => {
        const k = khoang(ta, a - 0.22, d + 0.08, 0.2)
        if (k <= 0) return
        const [X, Y, s] = viTriTo(i, ta)
        toi(m, p, t, X, Y + 108 * s, k, { k: 0.45 })
        if (ta > a - 0.2 && ta < a + 0.25) { gx = X < 512 ? -0.9 : 0.9; gy = -1 }
        if (ta > d - 0.2 && ta < d + 0.25) { gx = X < 512 ? -0.9 : 0.9; gy = -1 }
      })
      // Tua còn lại làm việc.
      const lam1 = khoang(ta, 0.8, 1.95, 0.2); toi(m, p, 'P', 720 + 34 * S(ta * 16) * quet, 866, lam1, { k: 0.7 })
      const lam2 = khoang(ta, 2.85, 4.1, 0.2); toi(m, p, 'P', 722, 826 - 12 * len(ta, 3.2, 0.3), lam2, { k: 0.7 })
      if (quet > 0.5 || tuoi > 0.5) { gx = 0.9; gy = 0.7 }
      p.gx = gx; p.gy = gy
      // Lau mồ hôi, rồi thấy tờ mới.
      const lau = khoang(ta, 6.1, 6.95, 0.22), v = S((ta - 6.3) * 9)
      buong(p, 'P', [9 + 13 * v, -77 - 2 * v], lau, { k: 1.2, dai: 80, tr: 1 })
      if (lau > 0.5) { p.mat = 'vui'; p.q += 0.04 }
      if (ta > 7.05) { p.gx = -0.7; p.gy = -1; p.mat = ta < 7.6 ? 'tron' : 'buon'; const x0 = muot((ta - 7.6) / 0.4); p.q += 0.11 * x0; for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 38, -6], x0, { k: 0.8 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tua = de(x, 'muc'), ngoai = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#cfdfe4') + gach(974, '#c9b08a', '#a8895f')
        s += hop(16, 14, 1008, 596, 30, '#8d5a2e', VN) + hop(40, 36, 984, 574, 16, '#d9a86c')
        VIEC44.forEach(([o, , [a, , , d]]) => { if (ta > a && ta < d) { const [X, Y] = O_VIEC[o]; s += hop(X - 118, Y - 122, X + 118, Y + 122, 12, '#c9975a') + cham(X, Y - 98, 10, '#7d4f28') } })
        O_VIEC.forEach(([X, Y], i) => { const v = VIEC44.find((q) => q[0] === i); if (v && ta > v[2][0] && ta < v[2][3]) return; s += G(X, Y, 0, 1, toViec(TEN_VIEC[i])) })
        // Gạch chéo đỏ dứt khoát.
        for (const [o, , , , t] of VIEC44) {
          const k = kep((ta - t) / 0.14); if (k <= 0) continue
          const [X, Y] = O_VIEC[o], d = `M${f(X - 108)} ${f(Y + 112)}L${f(X - 108 + 216 * k)} ${f(Y + 112 - 224 * k)}`
          s += net(d, GIAY, 48) + net(d, M.son, 32) + toe(X, Y, (ta - t - 0.1) / 0.3, { n: 8, r: 96, d: 50, w: 12, mau: M.son })
        }
        // Tờ mới tự dán đè lên.
        const moi = (ta - 6.95) / 0.25
        if (moi > 0) { const k = kep(moi); s += G(tron(620, 356, k * k), tron(-260, 226, k * k), tron(30, 8, k), 1.04 + 0.2 * (1 - k), toViec('bua', '#fbe3a0')) + toe(356, 226, (ta - 7.2) / 0.4, { n: 12, r: 164, d: 76, w: 16, mau: M.son }) }
        sau(mo(h, s))
        // Đồ làm việc.
        let o = ''
        const [tx, ty] = m.raSan(p, p.tay.P.c)
        const k1 = nay((ta - 0.82) / 0.25) * (1 - muot((ta - 1.85) / 0.2))
        if (k1 > 0.01) {
          const v = S(ta * 16), hx = 846 + 96 * v, hy = 948
          o += G(tx, ty, 0, k1, net(`M0 0L${f(hx - tx)} ${f(hy - ty)}`, GIAY, 30) + net(`M${f((tx - hx) * 0.24)} ${f((ty - hy) * 0.24)}L${f(hx - tx)} ${f(hy - ty)}`, '#a8703c', 19) + G(hx - tx, hy - ty, -16 * v - 16, 1, mien('M-30-14H30L58 46Q0 62-58 46Z', '#e8b640', vienGiay(7)) + net('M-18 4L-30 46M2 4V48M20 4L32 46', '#b7801c', 6) + net('M-30-12H30', M.son, 14)))
          o += cuon(tx, ty, 17, 15, 90)
          for (const t of [1.1, 1.3, 1.5, 1.7]) o += khoi(t % 0.4 > 0.15 ? 940 : 690, 962, (ta - t) / 0.4, 80, '#d9c6a0')
        }
        const k2 = nay((ta - 2.9) / 0.25) * (1 - muot((ta - 4.05) / 0.2))
        const chau = nay((ta - 2.9) / 0.3) * (1 - muot((ta - 4.35) / 0.25))
        if (chau > 0.01) {
          const moc1 = len(ta, 3.25, 0.7)
          o += G(896, 964, 0, chau, mien('M-52-40H52L38 30H-38Z', '#c4661a', vienGiay(7)) + hop(-60, -56, 60, -34, 8, '#d0703a', vienGiay(6)) + net(`M0-56V${f(-76 - 54 * moc1)}`, '#4d7040', 12) + E(-22 - 6 * moc1, -80 - 38 * moc1, 14 + 14 * moc1, 9 + 7 * moc1, '#6c9f56') + E(22 + 6 * moc1, -90 - 46 * moc1, 14 + 14 * moc1, 9 + 7 * moc1, '#6c9f56'))
        }
        if (k2 > 0.01) {
          const ng = 28 * len(ta, 3.15, 0.3)
          o += G(tx + 34, ty + 4, ng, k2, net('M-34-28q34-56 68 0', '#2f6b64', 14) + hop(-46, -30, 46, 42, 16, M.ngoc, vienGiay(7)) + net('M40 14L104-12', M.ngoc, 22) + E(108, -14, 9, 19, '#2f6b64', `transform="rotate(20 108 -14)"`))
          o += cuon(tx - 2, ty, 17, 15, 40)
          if (ta > 3.3 && ta < 3.98) for (let i = 0; i < 7; i++) { const u = (ta * 2.4 + i / 7) % 1; o += cham(f(852 + 54 * u + ((i % 3) - 1) * 12), f(814 + 80 * u * u), 8, '#5b9fd0') }
        }
        // Thư bay đi, đĩa sáng bóng.
        const bay = kep((ta - 4.84) / 0.4)
        if (bay > 0 && bay < 1) o += G(790 + 300 * bay, 800 - 230 * bay, -18, 0.8, HINH_VIEC.thu) + mo(1 - bay, net(`M${f(700 + 300 * bay)} ${f(850 - 230 * bay)}l-52 40M${f(730 + 300 * bay)} ${f(886 - 230 * bay)}l-40 32`, '#5f6b73', 9))
        if (ta > 5.36 && ta < 5.8) for (const [dx, dy, r] of [[-96, -40, 40], [88, -76, 34], [100, 34, 28]]) o += ngoiSao(196 + dx, 830 + dy, r * xung(ta, 5.36, 5.8))
        ve(mo(h, o))
        // Tờ đang cầm trên tay, tua quấn ra ngoài mép.
        let q = ''
        VIEC44.forEach(([oo, , [a, , , d]], i) => { if (ta > a && ta < d) { const [X, Y, s0, g] = viTriTo(i, ta); q += G(X, Y, g, s0, toViec(TEN_VIEC[oo])) } })
        VIEC44.forEach(([, , [a, , , d]], i) => { if (ta > a && ta < d) { const [X, Y, s0] = viTriTo(i, ta); q += cuon(X, Y + 108 * s0, 20, 15, 200) } })
        ngoai(mo(h, q))
        tua(ta, the, this.D, h > 0.9 && ta > 6.1 && ta < 7.0)
      }
    },
  }

  /* ================= 备: bốn ô, bốn món khít bóng; mất điện vẫn thản nhiên ================= */
  const DO_BAO = [
    { // đèn pin, mặt kính quay sang trái
      d: 'M-112-62H-52L-34-40H96Q112-40 112-24V24Q112 40 96 40H-34L-52 62H-112Q-122 62-122 50V-50Q-122-62-112-62Z',
      mau: M.son, ve: hop(-122, -62, -96, 62, 10, '#dde3e6') + hop(-52, -46, -32, 46, 4, '#8f2318') + hop(4, -56, 46, -38, 6, '#5f6b73') + net('M62-24V24M80-24V24', '#8f2318', 9), o: [565, 446],
    },
    { // chai nước
      d: 'M-24-132H24V-104Q58-86 58-52V108Q58 128 38 128H-38Q-58 128-58 108V-52Q-58-86-24-104Z',
      mau: '#9cd0ea', ve: hop(-26, -134, 26, -106, 6, M.cham) + hop(-58, -22, 58, 48, 0, '#fffdf6') + mien('M0-10C8 2 16 10 16 20A16 16 0 0 1-16 20C-16 10-8 2 0-10Z', '#3f7fb4') + net('M-38-46V-36M-38 68V104', '#fffdf6', 10), o: [838, 390],
    },
    { // hộp đồ ăn
      d: 'M-100-46Q-100-66-80-66H80Q100-66 100-46V-34H108V-4H100V62Q100 78 84 78H-84Q-100 78-100 62V-4H-108V-34H-100Z',
      mau: '#e8a33a', ve: hop(-108, -34, 108, -4, 8, '#5b8a4c') + hop(-48, 10, 48, 58, 10, '#fffdf6') + mien('M-30 46Q-30 18 0 18Q30 18 30 46Z', '#fdf3d8', `stroke="#b7801c" stroke-width="5"`) + cham(0, 34, 8, M.son), o: [565, 800],
    },
    { // áo mưa
      d: 'M-44-132Q0-170 44-132L52-92L108 4L76 24L60-16L84 126H-84L-60-16L-76 24L-108 4L-52-92Z',
      mau: '#f2cd3a', ve: mien('M-30-118Q0-148 30-118Q34-84 0-72Q-34-84-30-118Z', '#d0a038') + net('M0-64V120', '#c4961a', 8) + cham(16, -36, 8, M.cham) + cham(16, 8, 8, M.cham) + cham(16, 52, 8, M.cham) + net('M-52 56h30M28 56h26', '#c4961a', 8), o: [838, 752],
    },
  ]
  const DAT_T = [0.8, 1.7, 2.6, 3.5]
  const monBao = (i) => { const q = DO_BAO[i]; return mien(q.d, q.mau, `stroke="${GIAY}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"`) + q.ve }
  CANH.备 = {
    lon: 3.6, dat: 972, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 224, them: ['mieng 0 cuoi 3.9 o 4.8 cuoi 5.55 0 5.6 cuoi 6.95 cuoito 8.4'] } },
    dien: [],
    /** Món thứ i ở đâu: [x, y, cỡ, đang cầm]. */
    cho(i, ta) {
      const t = DAT_T[i], [X, Y] = DO_BAO[i].o, u = muot((ta - (t - 0.42)) / 0.42), x0 = 392, y0 = 780
      return [tron(x0, X, u), tron(y0, Y, u) - 120 * S(u * PI), tron(0.6, 1, u), ta < t]
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      for (let i = 0; i < 4; i++) {
        const t = DAT_T[i], k = khoang(ta, t - 0.68, t + 0.16, 0.22)
        if (k <= 0) continue
        const [X, Y, s] = this.cho(i, ta)
        toi(m, p, 'P', X - 78 * s, Y + 46 * s, k, { k: 0.45 })
        p.gx = tron(p.gx, 0.9, k); p.gy = tron(p.gy, Y < 600 ? -0.9 : 0, k); p.rot += 4 * k
      }
      if (ta > 4.2 && ta < 4.85) { p.mat = 'tron'; p.gx = -0.3; p.gy = -1; p.dy -= 14 * xung(ta, 4.22, 4.6) }
      // Tua gõ công tắc đèn pin.
      const bat = khoang(ta, 4.5, 4.9, 0.18); toi(m, p, 'P', 560, 402, bat, { k: 0.4 })
      // Ngồi quấn chăn, nhấp trà.
      const ngoi = muot((ta - 4.95) / 0.4)
      p.q += 0.07 * ngoi
      if (ta > 4.95) {
        p.gx = 0; p.gy = 0
        const nhap = khoang(ta, 5.8, 6.8, 0.3) + khoang(ta, 7.35, 8.4, 0.3)
        buong(p, 'P', [tron(47, 17, nhap), tron(-30, -30, nhap)], ngoi, { k: 0.8, tr: 1 })
        buong(p, 'T', [-24, -14], ngoi, { k: 1, tr: 0 })
        if (nhap > 0.5) p.mat = 'vui'
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), chan = el(x.truoc, 'g'), tua = de(x, 'muc'), tra = lop(x), m = x.vai.muc.m
      chan.innerHTML = mien('M-50-33Q-26-26 0-30Q26-26 50-33Q58-16 54 2Q28 9 0 4Q-28 9-54 2Q-58-16-50-33Z', '#c9573f', `stroke="${GIAY}" stroke-width="3" stroke-linejoin="round"`) + vach('M-52-19Q-26-12 0-16Q26-12 52-19M-53-5Q-26 3 0-2Q26 3 53-5', '#f3e2c0', 4) + vach('M-24-29L-27 4M24-29L27 4', '#f3e2c0', 3)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        const tat = ta > 4.2 ? (ta < 4.32 ? 1 : ta < 4.42 ? 0.2 : 1) * (ta > 4.3 ? 1 : 0.4) : 0, den = muot((ta - 4.72) / 0.1)
        let s = nen('#efdfc0') + gach(958, '#b98a5c', '#9c6f45')
        // Cửa sổ: mây đen, chớp, mưa đập.
        const chop = ta > 4.2 && ta < 4.3 ? 1 : ta > 4.42 && ta < 4.5 ? 1 : ta > 6.6 && ta < 6.68 ? 0.7 : 0
        s += hop(56, 96, 366, 438, 16, '#8d5a2e') + hop(76, 116, 346, 418, 6, chop ? '#eef6ff' : '#7f93a8')
        const tr = 10 * S(ta * 0.9)
        s += E(150 + tr, 176, 62, 36, '#4a5568') + E(212 + tr, 158, 66, 46, '#4a5568') + E(266 + tr, 188, 58, 34, '#4a5568') + E(196 + tr, 194, 100, 30, '#4a5568')
        if (chop) s += mien('M230 206L188 300H222L190 390L276 270H236L268 206Z', '#f2b632')
        const mua = muot((ta - 4.2) / 0.2)
        if (mua > 0.01) { let d = ''; for (let i = 0; i < 22; i++) { const u = (ta * 1.9 + i * 0.137) % 1, X = 100 + ((i * 53) % 236), Y = 124 + 272 * u; d += `M${f(X)} ${f(Y)}l-7 20` } s += mo(mua, net(d, '#d6ebf8', 7)) }
        s += net('M211 116V418M76 267H346', '#8d5a2e', 14) + hop(40, 434, 382, 462, 8, '#a8703c')
        // Kệ bốn ô.
        s += hop(410, 210, 992, 914, 24, '#8d5a2e', VN)
        for (let i = 0; i < 4; i++) {
          const cx = i % 2 ? 838 : 565, y0 = i < 2 ? 232 : 572, y1 = i < 2 ? 548 : 892, sang = muot((ta - DAT_T[i]) / 0.18)
          s += hop(cx - 133, y0, cx + 133, y1, 10, '#c48f56')
          if (sang > 0.01) s += mo(sang, hop(cx - 133, y0, cx + 133, y1, 10, '#fbe3a0'))
          const [X, Y] = DO_BAO[i].o
          if (ta < DAT_T[i]) s += G(X, Y, 0, 1, `<path d="${DO_BAO[i].d}" fill="none" stroke="#6b4a26" stroke-width="7" stroke-dasharray="17 15" stroke-linecap="round"/>`)
          else s += G(X, Y, 0, 1 + 0.08 * xung(ta, DAT_T[i], DAT_T[i] + 0.25), monBao(i))
        }
        s += hop(410, 546, 992, 574, 0, '#8d5a2e')
        // Mất điện: tối lại, đèn pin rọi sáng chỗ mực ngồi.
        if (tat > 0) s += `<path d="M-20-20H1044V1044H-20Z" fill="#1f3354" opacity="${r2(0.56 * tat)}"/>`
        if (den > 0.01) {
          const nh = 1 + 0.015 * S(ta * 7)
          s += mo(den, `<path d="M446 396L${f(14 * nh)} 470L4 1010H420L450 500Z" fill="#fbe3a0" opacity="0.92"/>` + E(230, 966, 214, 34, '#f7d880') + G(565, 446, 0, 1, monBao(0)) + hop(-122 + 565, -62 + 446, -96 + 565, 62 + 446, 10, '#fff6b8') + net('M424 382l-22-28M418 446h-40M426 508l-22 24', '#fbe3a0', 11))
        }
        sau(mo(h, s))
        let o = ''
        for (let i = 0; i < 4; i++) {
          const t = DAT_T[i]
          if (ta > t - 0.68 && ta < t) { const [X, Y, k] = this.cho(i, ta); o += G(X, Y, 0, k * nay((ta - (t - 0.68)) / 0.2), monBao(i)) }
          const k = nay((ta - t - 0.08) / 0.3)
          if (k > 0.01) { const tx = i % 2 ? 934 : 661, ty = i < 2 ? 268 : 608; o += G(tx, ty, 0, k, cham(0, 0, 36, '#4f9450', `stroke="${GIAY}" stroke-width="7"`) + net('M-17 2L-5 14L18-11', '#fffdf6', 11)) }
          o += toe(DO_BAO[i].o[0], DO_BAO[i].o[1], (ta - t) / 0.35, { n: 8, r: 120, d: 56, w: 13, mau: '#fffdf6' })
        }
        ve(mo(h, o))
        // Chăn.
        const c = muot((ta - 4.95) / 0.35)
        chan.style.display = c > 0.01 ? '' : 'none'; DO_CANH.theo(chan, m, p, ta, this.D)
        chan.setAttribute('transform', chan.getAttribute('transform') + ` translate(0 ${f(22 * (1 - c))})`); chan.style.opacity = r2(c)
        tua(ta, the, this.D, h > 0.9 && ta > 5.0)
        // Chén trà.
        let q = ''
        const k = nay((ta - 5.05) / 0.3)
        if (k > 0.01) {
          const [X, Y] = m.raSan(p, p.tay.P.c), nhap = khoang(ta, 5.8, 6.8, 0.3) + khoang(ta, 7.35, 8.4, 0.3)
          q += G(X - 4, Y - 14, -10 * nhap, k, net('M40-14q30 4 20 26q-8 14-28 8', M.ngoc, 13) + mien('M-44-30H44L32 30Q28 40 16 40H-16Q-28 40-32 30Z', '#fffdf6', `stroke="${M.ngoc}" stroke-width="7" stroke-linejoin="round"`) + E(0, -30, 44, 9, '#c98a4a', `stroke="${M.ngoc}" stroke-width="6"`))
          q += cuon(X - 4, Y + 24, 16, 15, 0)
          const hoi = []; for (let i = 0; i < 2; i++) { const bx = X + 26 + i * 24; hoi.push(`M${f(bx)} ${f(Y - 58)}q${f(18 + 8 * S(ta * 3 + i))}-22 2-44t4-40`) }
          q += mo(k * (1 - nhap), net(hoi.join(''), '#fffdf6', 9))
        }
        tra(mo(h, q))
      }
    },
  }

  /* ================= 改: gạch 3, viết 2, dấu X hoá dấu tích ================= */
  /* Bảng và nét số của chữ 错 (nhom/23.js). */
  const PHEP = ['M192 246L228 214V394', 'M296 306H388M342 260V352', 'M446 246L482 214V394', 'M556 280H652M556 332H652'], SO2 = 'M730 262C730 196 848 194 848 262C848 312 772 344 732 394L854 394', SO3 = 'M734 236C752 200 842 200 842 252C842 292 804 298 784 298C812 298 856 306 856 350C856 408 752 410 728 366'
  const BANG_XANH = hop(82, 92, 942, 510, 20, '#a8703c') + hop(104, 114, 920, 488, 8, '#3f6b5c') + vach('M126 138H300M126 138V210', '#5d8a79', 7) + hop(150, 500, 420, 520, 8, '#7d4f28') + hop(190, 488, 232, 502, 5, M.trang) + hop(246, 488, 274, 502, 5, '#f3d27a')
  const phan = (d, k = 1, mau = M.trang, w = 20) => (k <= 0 ? '' : `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${r2(k)} 2"/>`)
  /* Phép tính thu lại 0,86 để còn chỗ viết số 2 bên cạnh. */
  const veBang = (X, Y) => [150 + (X - 192) * 0.86, 266 + (Y - 296) * 0.86]
  const trongBang = (s) => `<g transform="translate(150 266) scale(0.86) translate(-192 -296)">${s}</g>`
  const vienChalk = (x, y, g, mau) => G(x, y, g, 1, hop(-11, -6, 11, 52, 6, mau, 'stroke="#c9bda3" stroke-width="3"'))
  CANH.改 = {
    lon: 3.95, dat: 968, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng 0 ngang 1.35 cuoi 3.3 ha 3.9 cuoito 5.55 cuoi 6.35 ha 6.6 hato 6.95 cuoi 7.8'] } },
    dien: [],
    but(ta) {
      // Chỗ viên phấn: gạch số 3 rồi viết số 2.
      if (ta < 2.05) { const u = kep((ta - 1.4) / 0.32); return [tron(596, 752, u), tron(336, 196, u)] }
      const q = doDuong(SO2), [X, Y] = q.tai(q.L * kep((ta - 2.2) / 0.6)), B = veBang(X + 165, Y), u = muot((ta - 2.05) / 0.15)
      return [tron(752, B[0], u), tron(196, B[1], u)]
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      // Gãi đầu.
      const gai = khoang(ta, 0.4, 1.22, 0.2), v = S(ta * 24)
      buong(p, 'T', [-27 - 3 * v, -90 + 7 * v], gai, { k: 1.4, dai: 84, tr: 1 })
      if (gai > 0.5) { p.rot -= 5; p.mat = 'ngu' }
      p.gy = -0.9 * khoang(ta, 0.3, 3.0, 0.25); p.gx = tron(0, 0.7, khoang(ta, 1.3, 3.0, 0.2))
      const k = khoang(ta, 1.32, 2.95, 0.22), [X, Y] = this.but(ta)
      toi(m, p, 'P', X + 14, Y + 44, k, { k: 0.45 })
      p.rot += 3 * k
      // Vui, rồi xoa phấn và hắt xì.
      if (ta > 3.3 && ta < 3.9) { p.gx = -0.9; p.gy = 0.3 }
      if (ta > 3.9 && ta < 5.4) { p.mat = 'vui'; p.dy -= 14 * Math.abs(S((ta - 3.9) * 5.5)) * khoang(ta, 3.9, 5.0, 0.2) }
      const xoa = khoang(ta, 5.55, 6.45, 0.22), l = S(ta * 22)
      for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * (8 + 3 * l), -19 + s * 4 * l], xoa, { k: 1.4, dai: 54, tr: 1 })
      // Hắt xì: ngửa ra lấy hơi rồi gập xuống.
      const lay = khoang(ta, 6.3, 6.62, 0.2), xi = nay((ta - 6.62) / 0.16) * (1 - muot((ta - 7.0) / 0.3))
      p.rot += -9 * lay + 12 * xi; p.q += -0.07 * lay + 0.16 * xi; p.dy -= 16 * xung(ta, 6.62, 6.95)
      if (ta > 6.35 && ta < 7.05) p.mat = 'chat'
      for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 50, -44], khoang(ta, 6.6, 7.05, 0.15), { k: 0.8 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tua = de(x, 'muc'), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        const cuoi = muot((ta - 3.75) / 0.25), nhun = 7 * Math.abs(S((ta - 3.9) * 6)) * khoang(ta, 3.9, 5.4, 0.2)
        let s = nen('#e6d9c0') + gach(938, '#d5c49d', '#bba878')
        let b = BANG_XANH + trongBang(PHEP.map((d, i) => phan(d, kep((ta - 0.02 - i * 0.04) / 0.1))).join(''))
        if (ta < 2.32) b += trongBang(phan(SO3))
        // Số 2 viết bên cạnh, rồi dịch vào chỗ số 3.
        const viet = kep((ta - 2.2) / 0.6), vao = muot((ta - 2.9) / 0.35)
        if (viet > 0) b += trongBang(`<g transform="translate(${f(165 - 165 * vao)} 0)">${phan(SO2, viet)}</g>`)
        // Vạch đỏ gạch số 3.
        const g = kep((ta - 1.4) / 0.32)
        if (g > 0 && ta < 2.32) { const d = `M596 336L${f(tron(596, 752, g))} ${f(tron(336, 196, g))}`; b += net(d, '#e2574a', 22) }
        // Bảng có mặt, cười.
        if (cuoi > 0.01) {
          const mt = cham(0, 0, 32, '#fffdf6') + net('M-17 6Q0-16 17 6', '#1d1a16', 10)
          b += G(436, 140, 0, nay(cuoi), mt) + G(590, 140, 0, nay(cuoi), mt) + G(512, 420, 0, nay(cuoi), mien('M-70-18Q0-6 70-18Q58 48 0 48Q-58 48-70-18Z', '#8c2a22', `stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"`) + E(0, 30, 34, 14, '#d4607f')) + E(366, 420, 34, 20, '#e8907f') + E(660, 420, 34, 20, '#e8907f')
        }
        s += `<g transform="translate(0 ${f(-28 - nhun)})">${b}</g>`
        sau(mo(h, s))
        let o = ''
        // Số 3 rơi xuống xỉu.
        const t = ta - 2.32
        if (t >= 0) {
          const [cx, cy] = veBang(796, 297), u = kep(t / 0.52), Y = tron(cy - 28, 912, u * u) - 46 * xung(ta, 2.84, 3.08), X = cx + 196 * u, so3 = `<g transform="scale(0.86) translate(-792 -302)">${phan(SO3, 1, '#1d1a16', 40)}${phan(SO3, 1, '#fffdf6', 24)}</g>`
          o += G(X, Y, 38 * u, 1, so3)
          if (u >= 1) {
            o += G(X + 6, Y - 6, 0, nay((ta - 2.86) / 0.25), net('M-42-14l24 24M-18-14l-24 24M14-14l24 24M38-14L14 10', '#1d1a16', 10))
            for (let i = 0; i < 3; i++) { const a = ta * 5 + (i * PI * 2) / 3; o += ngoiSao(X + C(a) * 74, Y - 88 + S(a) * 22, 20 * muot((ta - 2.9) / 0.2)) }
          }
          o += toe(X, 940, (ta - 2.84) / 0.3, { n: 7, r: 70, d: 50, w: 11, mau: '#8d7a58', g0: 180, g1: 360 })
        }
        // Dấu X to xoay một vòng hoá dấu tích xanh.
        const q = muot((ta - 3.2) / 0.55), tich = q >= 0.5, to = 1 - 0.34 * S(q * PI) + 0.07 * rung(ta, 3.76, 14, 4) + 0.03 * S(ta * 8) * cuoi
        const dau = (w, mau) => (tich ? DO_CANH.dauTich(-4, 0, 1, 2.1, mau) : DO_CANH.dauSai(0, 0, 1, 2.3, mau)).replace('stroke-width="30"', `stroke-width="${w}"`)
        o += G(178, 690, 360 * q, to, dau(45, GIAY) + dau(31, tich ? '#4f9450' : M.son))
        o += toe(178, 690, (ta - 3.72) / 0.45, { n: 10, r: 150, d: 70, w: 14, mau: '#f2b632' })
        if (cuoi > 0.01) [[52, 66, 36, 0], [980, 80, 44, 1], [982, 466, 30, 2], [44, 444, 28, 3], [300, 566, 30, 4]].forEach(([X, Y, r, p0]) => { o += ngoiSao(X, Y, r * cuoi * khoang(ta, 3.8, 5.7, 0.25) * (0.6 + 0.4 * S(ta * 7 + p0))) })
        // Viên phấn ở chót tua.
        if (ta > 1.2 && ta < 3.0) { const [tx, ty] = m.raSan(p, p.tay.P.c), k = khoang(ta, 1.32, 2.92, 0.1); if (k > 0.1) o += vienChalk(tx - 14, ty - 44, 18, ta < 2.05 ? '#e2574a' : '#fffdf6') + cuon(tx - 8, ty - 6, 17, 15, 20) }
        ve(mo(h, o))
        tua(ta, the, this.D, h > 0.9 && ((ta > 0.4 && ta < 1.25) || (ta > 5.55 && ta < 6.5)))
        // Bụi phấn và cú hắt xì vẽ trên cùng.
        let r = ''
        for (const t0 of [5.75, 6.0, 6.22]) r += khoi(512, 900, (ta - t0) / 0.5, 140)
        const xi = (ta - 6.66) / 0.45
        if (xi > 0 && xi < 1) r += toe(512, 812, xi, { n: 9, r: 96, d: 190, w: 18, mau: '#fffdf6', g0: 10, g1: 170 }) + khoi(330, 860, xi, 130) + khoi(694, 860, xi, 130)
        if (r) ve(mo(h, o + r))
      }
    },
  }

  /* ================= 划: chèo thuyền, hai mái quạt nước ================= */
  const NHIP = 1.2, T0 = 0.4
  /** Pha trong một nhát chèo: cắm 0–0.16, quạt ra sau 0.16–0.6, nhấc 0.6–0.72, đưa về 0.72–1. */
  const pha = (ta) => { const t = kep((ta - T0) / NHIP, 0, 6), n = Math.min(5, Math.floor(t)); return [n, t - n] }
  const chèo = (u) => {
    // [x của mái so với cọc chèo, độ sâu mái: 0 là trên không, 1 là ngập]
    if (u < 0.16) return [190, muot(u / 0.16)]
    if (u < 0.62) return [190 - 380 * muot((u - 0.16) / 0.46), 1]
    if (u < 0.74) return [-190, 1 - muot((u - 0.62) / 0.12)]
    return [-190 + 380 * muot((u - 0.74) / 0.26), 0]
  }
  const troi = (ta) => { const [n, u] = pha(ta); return n * 150 + 150 * muot((u - 0.16) / 0.55) + 10 * ta }
  /** Mái chèo từ cán (hx, hy) qua cọc (px, py) tới mái (bx, by). */
  const maiCheo = (hx, hy, bx, by, k) => {
    const g = (Math.atan2(by - hy, bx - hx) * 180) / PI - 90
    return net(`M${f(hx)} ${f(hy)}L${f(bx)} ${f(by)}`, GIAY, 36 * k) + net(`M${f(hx)} ${f(hy)}L${f(bx)} ${f(by)}`, '#a8662c', 24 * k) + G(bx, by, g, k, mien('M-16-78Q0-90 16-78L54 30Q58 92 0 96Q-58 92-54 30Z', '#e8923a', `stroke="${GIAY}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"`) + net('M0-70V76', '#c4661a', 10) + net('M-30 44Q0 58 30 44', '#fbd58a', 9)) + cham(f(hx), f(hy), 18 * k, '#7d4f28')
  }
  /** Xoáy nước: hai vòng xoắn, tâm (x, y), bẹt theo mặt nước. */
  const xoay = (x, y, r, g, a) => { if (a <= 0.02 || r < 4) return ''; let d = ''; for (let i = 0; i <= 44; i++) { const t = i / 44, q = g - t * PI * 4.4, R = r * (1 - 0.82 * t); d += `${i ? 'L' : 'M'}${f(x + C(q) * R)} ${f(y + S(q) * R * 0.48)}` } return mo(a, net(d, '#fffdf6', Math.max(6, r * 0.17))) }
  NHAN_VAT.vitcon44 = { ...NHAN_VAT.vitcon, ten: 'Vịt con bơi' }
  const VIT = [[70, 670, 1.35], [190, 736, 1.45], [72, 808, 1.55], [186, 884, 1.65], [80, 962, 1.75]]
  CANH.划 = {
    lon: 4.2, dat: 790, D: 8.4,
    vai: {
      ...Object.fromEntries(VIT.map(([X, Y, k], i) => ['v' + i, { ai: 'vitcon44', x: X, y: Y, lon: k / 4.2 }])),
      muc: { ai: 'muctinh', x: 484, them: ['mieng 0 cuoi 0.5 rang 1.1 cuoi 1.7 rang 2.3 cuoito 2.9 rang 3.5 cuoi 4.1 rang 4.7 cuoito 5.3 rang 5.9 cuoi 6.5 rang 7.1 cuoito 8.4'] },
    },
    dien: [],
    thuyen(ta) { const [, u] = pha(ta), tien = muot((u - 0.16) / 0.42) * (1 - muot((u - 0.62) / 0.38)); return [44 * tien - 18, 5 * S((ta * PI * 2) / NHIP), 1.6 * tien - 0.6] },
    /* Hai mái: gần (trước thuyền) và xa (sau thuyền). Trả về [cán x, cán y, mái x, mái y, ngập]. */
    mai(ta, xa) {
      const [dx, dy] = this.thuyen(ta), [, u] = pha(ta), [bx, sau] = chèo(ta < T0 ? 0.999 : u)
      const px = (xa ? 806 : 700) + dx, py = (xa ? 670 : 706) + dy, X = px + bx * (xa ? 0.7 : 1), Y = xa ? tron(520, 628, sau) : tron(748, 852, sau)
      return [px - (X - px) * (xa ? 0.3 : 0.34), py - (Y - py) * (xa ? 0.3 : 0.34), X, Y, sau]
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, [dx, dy, g] = this.thuyen(ta), [, u] = pha(ta)
      m.x = 484 + dx; m.y = 790 + dy
      p.dat = 0; p.nhinRot = 0
      const keo = muot((u - 0.16) / 0.4) * (1 - muot((u - 0.62) / 0.38))
      p.rot += -7 * keo + 5 * (1 - keo) * (u < 0.2 ? 1 : muot((u - 0.72) / 0.28)) + g
      p.q += 0.05 * xung(u, 0.2, 0.62) - 0.02
      p.gx = 0.7; p.gy = 0.15
      if (u > 0.2 && u < 0.6) p.mat = 'chat'
      const A = this.mai(ta, 0), B = this.mai(ta, 1)
      toi(m, p, 'P', A[0], A[1], 1, { k: 0.7 })
      toi(m, p, 'T', B[0], B[1], 1, { k: 0.5 })
      VIT.forEach(([X, Y], i) => { const q = the['v' + i], v = vai['v' + i].m; v.x = X + 16 * S((ta * PI * 2) / NHIP - 1 - i * 0.7); v.y = Y + 5 * S(ta * 5 + i * 2); q.rot += 5 * S(ta * 5 + i * 2 + 1); q.dat = 0; q.gx = 0.8 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tua = de(x, 'muc', 'P'), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), t = troi(ta), [dx, dy, g] = this.thuyen(ta)
        let s = nen('#bfe2ea') + cham(890, 150, 66, '#f2b632') + cham(890, 150, 88, '#fbe3a0', 'opacity=".45"')
        // Bờ xa trôi theo từng nhát chèo.
        for (let i = -1; i < 6; i++) { const X = i * 290 - ((t * 0.55) % 290) + 120; s += mien(`M${f(X - 210)} 486Q${f(X)} 340 ${f(X + 210)} 486Z`, '#a5bd8f') }
        for (let i = -1; i < 7; i++) { const X = i * 230 - (t % 230) + 90, cao = 60 + ((((i + Math.floor(t / 230)) * 37) % 41) + 41) % 41; s += hop(X - 9, 470 - cao * 0.4, X + 9, 492, 4, '#7d4f28') + cham(f(X), f(458 - cao * 0.6), f(34 + cao * 0.14), '#5d7a4c') }
        s += hop(-20, 482, 1044, 1044, 0, '#7fbcd8') + hop(-20, 476, 1044, 496, 0, '#a5bd8f') + hop(-20, 812, 1044, 1044, 0, '#5b9fd0')
        let song = ''; for (let i = 0; i < 14; i++) { const X = ((((i * 173 - t * 1.25) % 1180) + 1180) % 1180) - 60, Y = 530 + ((i * 97) % 470); song += `M${f(X)} ${f(Y)}h${f(34 + (i % 3) * 14)}` }
        s += net(song, '#d6ebf8', 8)
        // Vệt sóng sau vịt và xoáy của mái xa.
        VIT.forEach(([X, Y], i) => { s += net(`M${f(X - 40)} ${f(Y + 3)}l-30-10M${f(X - 40)} ${f(Y + 12)}l-34 8`, '#d6ebf8', 6) })
        for (let n = 0; n < 6; n++) { const tc = T0 + n * NHIP, age = ta - (tc + 0.42 * NHIP); if (age > 0 && age < 1.5) s += xoay(806 - 40 - 230 * age, 650, 30 + 40 * Math.min(1, age), ta * 7, 1 - age / 1.5) }
        // Mái xa.
        const B = this.mai(ta, 1)
        s += maiCheo(B[0], B[1], B[2], B[3], 1.08)
        if (B[4] > 0.5) s += E(B[2], 650, 96, 22, '#7fbcd8') + net(`M${f(B[2] - 100)} 650q100 28 200 0`, '#fffdf6', 10)
        // Lòng thuyền phía sau mực.
        s += `<g transform="translate(${f(dx)} ${f(dy)}) rotate(${r2(g)} 620 740)">` + mien(goc([[266, 672, 10], [600, 694, 60], [962, 640, 10], [908, 716, 30], [320, 716, 30]]), '#7d4f28') + '</g>'
        sau(mo(h, s))
        let o = `<g transform="translate(${f(dx)} ${f(dy)}) rotate(${r2(g)} 620 740)">`
        o += mien(goc([[252, 676, 8], [330, 700, 40], [620, 706, 90], [880, 682, 40], [978, 624, 10], [938, 768, 60], [820, 842, 40], [400, 842, 40], [288, 788, 40]]), '#b9743a', `stroke="${GIAY}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"`)
        o += net('M262 684Q340 718 620 720T968 636', '#e0a15a', 22) + net('M308 778Q620 802 920 756', '#8d5a2e', 10)
        const nham = (ta % 3.1) > 2.95
        o += nham ? net('M858 744q26 20 52 0', '#1d1a16', 9) : cham(884, 746, 34, '#fffdf6', `stroke="#7d4f28" stroke-width="6"`) + cham(894, 746, 17, '#1d1a16') + cham(899, 739, 6, '#fffdf6')
        o += '</g>'
        // Nước phủ đáy thuyền.
        let mep = ''; for (let i = 0; i < 8; i++) { const X = 300 + i * 90 - ((t * 0.9) % 90); mep += `M${f(X)} ${f(822 + 5 * S(i * 2 + ta * 4))}q24-14 48 0` }
        o += mien('M262 818Q360 802 450 818T640 818T830 816T968 808Q940 862 820 868H380Q290 862 262 818Z', '#5b9fd0') + net(mep, '#fffdf6', 9)
        // Mái gần, to, trước mắt; phần ngập bị nước che.
        const A = this.mai(ta, 0), [n, u] = pha(ta)
        o += maiCheo(A[0], A[1], A[2], A[3], 1.45)
        o += net(`M${f(700 + dx - 24)} ${f(706 + dy + 22)}q0-50 24-50t24 50`, '#5f6b73', 16)
        if (A[4] > 0.3) o += mo(kep((A[4] - 0.3) * 2), mien(`M${f(A[2] - 150)} 892Q${f(A[2] - 70)} 866 ${f(A[2])} 892T${f(A[2] + 150)} 892Q${f(A[2] + 90)} 990 ${f(A[2])} 990T${f(A[2] - 150)} 892Z`, '#5b9fd0'))
        // Xoáy nước cuộn lùi.
        for (let k = 0; k < 6; k++) { const age = ta - (T0 + k * NHIP + 0.34 * NHIP); if (age > 0 && age < 1.8) { const v = 1 - age / 1.8; o += xoay(690 - 250 * age, 944, 62 + 90 * Math.min(1, age * 1.4), ta * 8, v) + xoay(850 - 250 * age, 966, 34 + 44 * Math.min(1, age), ta * 9 + 2, v * 0.8) } }
        if (ta > T0) {
          if (A[4] > 0.5) o += net(`M${f(A[2] - 130)} 892q60-34 100-4M${f(A[2] + 40)} 886q46-22 90 8M${f(A[2] - 136)} 916q136 44 272 0`, '#fffdf6', 14)
          const cam = (u < 0.34 ? (u - 0.1) / 0.24 : -1)
          if (cam > 0 && cam < 1) o += toe(A[2], 872, cam, { n: 9, r: 96, d: 96, w: 18, mau: '#fffdf6', g0: 180, g1: 360 })
          if (u > 0.72) for (let i = 0; i < 4; i++) { const v = (ta * 2.6 + i / 4) % 1; o += cham(f(A[2] - 36 + i * 24 - 16 * v), f(A[3] + 104 + 70 * v * v), f(11 - 4 * v), '#d6ebf8', 'stroke="#3f7fb4" stroke-width="3"') }
        }
        ve(mo(h, o))
        tua(ta, the, this.D, h > 0.9)
        const [tx, ty] = [A[0], A[1]]
        tren(mo(h, cuon(tx, ty, 17, 16, 90)))
      }
    },
  }

  /* ================= 设: kéo dây bật lều, mỗi thứ hạ xuống đúng ô ================= */
  /** Ô nét đứt trên đất; có đồ rồi thì sáng lên. */
  const oDat = (x, y, rx, ry, sang) => E(x, y, rx, ry, '#fffdf6', `fill-opacity="${r2(0.12 + 0.3 * sang)}" stroke="#fffdf6" stroke-width="9" stroke-dasharray="26 20" stroke-linecap="round"`)
  const ghe = (x) => net(`M${x - 34} 790L${x + 26} 862M${x + 34} 790L${x - 26} 862`, '#6b4a26', 14) + hop(x - 46, 774, x + 46, 798, 8, M.son, vienGiay(6))
  const banXep = net('M556 728L668 858M668 728L556 858', '#7d4f28', 17) + hop(504, 704, 720, 734, 10, '#c48f56', vienGiay(8)) + hop(590, 660, 634, 704, 8, '#9cc6e6', vienGiay(6)) + net('M634 672q22 4 0 22', '#9cc6e6', 9) + ghe(486) + ghe(738)
  CANH.设 = {
    lon: 3.3, dat: 956, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 868, them: ['mieng 0 cuoi 0.5 rang 1.45 cuoito 2.2 cuoi 4.8 cuoito 5.6 cuoi 6.6 ha 6.95 cuoito 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const keo = muot((ta - 0.6) / 0.75), giu = 1 - muot((ta - 1.55) / 0.3)
      p.rot += 9 * keo * giu - 3 * khoang(ta, 0.3, 0.62, 0.15)
      p.q += 0.06 * keo * giu
      if (ta < 1.85) { toi(m, p, 'T', tron(738, 790, keo), tron(742, 862, keo), giu, { k: 0.4 }); toi(m, p, 'P', tron(756, 806, keo), tron(778, 888, keo), giu, { k: 0.8, tr: 1 }) }
      p.gx = -0.9; p.gy = ta < 1.9 ? -0.5 : 0
      if (ta > 2.8 && ta < 3.5) p.gy = -0.9
      if (ta > 4.1 && ta < 4.8) { p.gy = -1; p.gx = -0.7 }
      if (ta > 4.85 && ta < 5.55) { p.mat = 'vui'; p.dy -= 16 * Math.abs(S((ta - 4.85) * 6)) * khoang(ta, 4.85, 5.5, 0.15); for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 52, -84], khoang(ta, 4.85, 5.5, 0.2), { k: 0.9 }) }
      // Nướng kẹo.
      const nuong = muot((ta - 5.5) / 0.4), an = khoang(ta, 6.9, 7.4, 0.25)
      if (nuong > 0) {
        toi(m, p, 'T', 764 + 8 * an, 888 - 66 * an, nuong, { k: 0.6 })
        p.gx = tron(p.gx, -0.6, nuong); p.gy = tron(p.gy, 0.6, nuong)
        if (ta > 6.3) { p.mat = 'vui'; p.rot += 6 * Math.abs(S((ta - 6.3) * 4.4)) * khoang(ta, 6.4, 8.2, 0.3) }
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      /** Đồ rơi từ trên xuống, chạm đất thì nhún. */
      const roi = (ta, t) => { const u = kep((ta - t) / 0.38); return [-(1 - u * u) * 900, 1 - 0.14 * xung(ta, t + 0.38, t + 0.62), u] }
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, am = muot((ta - 4.8) / 0.4)
        let s = nen('#8d86ab') + hop(-20, 560, 1044, 640, 0, '#c98f8a') + mien('M-20 640Q200 560 420 634T830 612T1044 634V760H-20Z', '#665f80') + gach(700, '#a5936a', '#877650')
        for (const [X, Y, r] of [[90, 90, 9], [430, 70, 7], [700, 120, 8], [880, 60, 6]]) s += cham(X, Y, r * (0.8 + 0.2 * S(ta * 3 + X)), '#fbe3a0')
        // Ô vẽ sẵn.
        s += oDat(250, 830, 240, 40, len(ta, 0.9, 0.3)) + oDat(612, 818, 184, 24, len(ta, 2.38, 0.3)) + oDat(936, 862, 54, 24, len(ta, 3.18, 0.3)) + oDat(612, 962, 140, 38, len(ta, 3.98, 0.3))
        // Lều bật phồng lên.
        const phong = nay((ta - 0.92) / 0.42), cao = 0.09 + 0.91 * phong, rong = 1 - 0.1 * (1 - phong) + 0.04 * rung(ta, 1.3, 18, 5), dinh = 830 - 500 * cao
        let leu = mien(goc([[-226, 0, 12], [0, -500, 22], [226, 0, 12]]), '#d0703a', VN) + mien('M0-500L-226 0H-120Z', '#b5582a') + mien(goc([[-92, 0, 6], [0, -270, 16], [92, 0, 6]]), '#5b3a2c')
        if (am > 0.01) leu += mo(am, mien(goc([[-92, 0, 6], [0, -270, 16], [92, 0, 6]]), '#f7c85a'))
        leu += mien('M0-270L-92 0L-30 0Q-16-130 0-270ZM0-270L92 0L30 0Q16-130 0-270Z', '#e89055')
        s += G(250, 830, 0, rong, leu, cao)
        if (phong > 0) s += toe(250, 810, (ta - 1.28) / 0.45, { n: 10, r: 250, d: 70, w: 15, mau: '#fbe3a0', g0: 180, g1: 360 }) + net(`M250 ${f(dinh)}q-4-40 4-64`, '#6b4a26', 12) + mien(`M254 ${f(dinh - 64)}l70 20l-70 22Z`, '#f2b632', vienGiay(6))
        // Bàn ghế xếp.
        const b = roi(ta, 2.0)
        if (b[2] > 0) s += `<g transform="translate(612 ${f(820 + b[0])}) scale(1 ${r2(b[1])}) translate(-612 -862)">${banXep}</g>` + toe(612, 812, (ta - 2.38) / 0.4, { n: 8, r: 160, d: 50, w: 12, mau: '#fffdf6', g0: 180, g1: 360 })
        // Cột đèn treo.
        const c = roi(ta, 2.8), sang = muot((ta - 3.3) / 0.12)
        if (c[2] > 0) {
          let cot = net('M936 862V226', '#5b3a2c', 24) + net('M936 250Q884 214 824 246M936 236Q964 214 974 244', '#5b3a2c', 13) + hop(900, 846, 972, 870, 8, '#5b3a2c')
          const den = (X, Y, k) => { const l = 4 * S(ta * 2.4 + X); return (sang > 0.01 ? cham(f(X + l), Y + 56, 100 * k * (1 + 0.04 * S(ta * 5)), '#fbe3a0', `opacity="${r2(0.42 * sang)}"`) : '') + net(`M${X} ${Y}l${f(l)} 24`, '#5b3a2c', 7) + G(X + l, Y + 58, l, k, hop(-32, -42, 32, -28, 4, '#5b3a2c') + mien('M-30-30Q-52 6-30 42H30Q52 6 30-30Z', sang > 0.5 ? '#ffd75a' : '#cfc6a8', vienGiay(7)) + net('M0-28V40', sang > 0.5 ? '#e8a33a' : '#a89f82', 7) + hop(-26, 40, 26, 54, 4, '#5b3a2c')) }
          cot += den(824, 246, 1.3) + den(970, 244, 0.7)
          s += `<g transform="translate(0 ${f(c[0])})">${cot}</g>` + toe(936, 858, (ta - 3.18) / 0.4, { n: 7, r: 60, d: 46, w: 11, mau: '#fffdf6', g0: 180, g1: 360 })
        }
        // Đống lửa.
        const l = roi(ta, 3.6), chay = nay((ta - 3.98) / 0.3)
        if (l[2] > 0) {
          let lua = net('M-76 18L70-22M-70-22L76 18', '#7d4f28', 30) + [-92, -54, -16, 24, 62, 92].map((X, i) => E(X, 26 + (i % 2) * 6, 25, 17, '#8f9592', vienGiay(5))).join('')
          if (chay > 0.01) { const q = S(ta * 13), q2 = S(ta * 17 + 2); lua = cham(0, -40, 150 * chay, '#fbe3a0', 'opacity=".35"') + G(0, 4, 0, chay, mien(`M-62 0C-70-50-30-66 ${f(-34 + 6 * q)} ${f(-112 - 8 * q2)}C-8-84-6-92 ${f(6 + 8 * q2)} ${f(-146 - 10 * q)}C24-100 30-90 ${f(40 - 6 * q)} ${f(-108 - 6 * q2)}C40-66 74-46 60 0Q0 24-62 0Z`, '#e8622a') + mien(`M-34 2C-40-30-8-44 ${f(4 * q2)} ${f(-88 - 8 * q)}C10-48 42-30 34 2Q0 16-34 2Z`, '#ffd75a')) + lua }
          s += G(612, 946 + l[0], 0, 0.84, lua, 0.84 * l[1])
        }
        // Dây cờ.
        const k = muot((ta - 4.2) / 0.5)
        if (k > 0) {
          const A = [254, 290], B = [934, 222], P = (u) => [tron(A[0], B[0], u), tron(A[1], B[1], u) + 150 * S(u * PI) - (1 - k) * 420]
          let d = ''; for (let i = 0; i <= 24; i++) { const [X, Y] = P(i / 24); d += `${i ? 'L' : 'M'}${f(X)} ${f(Y)}` }
          s += net(d, '#fffdf6', 8)
          const MAU = [M.son, '#f2b632', '#5b9fd0', '#6c9f56', '#d4607f']
          for (let i = 0; i < 7; i++) { const [X, Y] = P((i + 0.6) / 7.2), lac = 7 * S(ta * 4 + i) ; s += G(X, Y, lac, 1, mien('M-34 0H34L0 76Z', MAU[i % 5], vienGiay(7))) }
        }
        // Dây kéo lều: buông ra thì cắm cọc.
        const tha = muot((ta - 1.6) / 0.35), [tx, ty] = m.raSan(p, p.tay.T.c), ex = tron(tx, 520, tha), ey = tron(ty, 838, tha)
        if (ta < 5.0) s += net(`M250 ${f(dinh + 6)}Q${f((250 + ex) / 2)} ${f((dinh + ey) / 2 + 60 * (1 - len(ta, 0.55, 0.4)))} ${f(ex)} ${f(ey)}`, '#f3e2c0', 9)
        if (tha > 0.9 && ta < 5.0) s += net('M520 824l10 34', '#5b3a2c', 14)
        sau(mo(h, s))
        let o = ''
        if (ta < 1.75) o += cuon(tx, ty, 16, 15, 200)
        const nuong = muot((ta - 5.6) / 0.3), an = khoang(ta, 6.9, 7.4, 0.25)
        if (nuong > 0.01) {
          const X = tron(tron(tx - 20, 640, nuong), 800, an), Y = tron(tron(ty, 852, nuong), 812, an), chin = muot((ta - 5.9) / 1.0), mau = '#' + [['ff', 'd6'], ['fd', '9a'], ['f4', '4e']].map(([a, b]) => Math.round(tron(parseInt(a, 16), parseInt(b, 16), chin)).toString(16).padStart(2, '0')).join('')
          o += mo(nuong, net(`M${f(tx + 14)} ${f(ty + 4)}L${f(X)} ${f(Y)}`, GIAY, 22) + net(`M${f(tx + 14)} ${f(ty + 4)}L${f(X)} ${f(Y)}`, '#7d4f28', 12) + G(X, Y, -12, 1.4, hop(-30, -26, 30, 26, 18, mau, `stroke="#8d5a2e" stroke-width="6"`))) + cuon(tx, ty, 16, 15, 20)
          if (ta > 6.0 && ta < 6.9) o += mo(0.8, net(`M${f(X - 12)} ${f(Y - 40)}q16-18 0-34t4-30M${f(X + 24)} ${f(Y - 46)}q16-18 0-34`, '#fffdf6', 8))
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 施: tờ kế hoạch ba ô, làm tới đâu ô ấy sáng ================= */
  const TAO_CHO = [[-112, -34], [-44, -100], [58, -90], [120, -16], [28, -10], [-66, 52], [66, 66]]
  const qua = (k) => (k <= 0.01 ? '' : G(0, 0, 0, k, cham(0, 0, 30, '#d23c2c', `stroke="${GIAY}" stroke-width="6"`) + net('M0-28q2-14 12-18', '#6b4a26', 7) + cham(-9, -9, 7, '#f08a76')))
  /** Cây táo, gốc ở (0, 0), tán tâm (0, -480). moc: 0 là cây con, 1 là cây lớn; ra: số táo đã ra 0…1; bo: quả đã hái. */
  const cayTao = (moc, ra, bo = -1) => {
    const k = 0.16 + 0.84 * moc, cao = -480 * k
    let s = mien(`M${f(-30 * k - 6)} 0Q${f(-14 * k)} ${f(cao * 0.4)} ${f(-20 * k)} ${f(cao)}H${f(20 * k)}Q${f(14 * k)} ${f(cao * 0.4)} ${f(30 * k + 6)} 0Z`, moc < 0.15 ? '#4d7040' : '#8d5a2e')
    if (moc < 0.3) s += mo(1 - moc / 0.3, E(-32, cao - 6, 32, 19, '#6c9f56', `transform="rotate(22 -32 ${f(cao - 6)})"`) + E(32, cao - 16, 32, 19, '#6c9f56', `transform="rotate(-22 32 ${f(cao - 16)})"`))
    const t = muot((moc - 0.08) / 0.92)
    if (t > 0.01) s += G(0, cao, 0, t, cham(-96, 16, 100, '#5b8a4c') + cham(96, 16, 100, '#5b8a4c') + cham(0, -70, 120, '#6c9f56') + cham(-56, -40, 96, '#6c9f56') + cham(62, -36, 96, '#6c9f56') + cham(0, 34, 112, '#5b8a4c') + cham(-20, -10, 110, '#6c9f56'))
    TAO_CHO.forEach(([X, Y], i) => { const a = nay((ra - i * 0.09) / 0.4); if (a > 0.01 && i !== bo) s += `<g transform="translate(${X} ${cao + Y})">${qua(a)}</g>` })
    return s
  }
  const xeng = hop(-30, -16, 30, 0, 6, '#5f6b73') + mien('M-32 0H32L28 44Q0 74-28 44Z', '#8f9592', vienGiay(7))
  const HINH_KH = [
    E(0, 40, 74, 25, '#5b3a1c') + mien('M30 42Q62-14 100 42Z', '#9a6b45') + net('M-52-72L-14-4', '#a8703c', 14) + G(-4, 12, -30, 0.8, xeng),
    E(0, 52, 90, 20, '#7a5233') + net('M0 50V-18', '#4d7040', 14) + E(-32, -28, 34, 20, '#6c9f56', 'transform="rotate(22 -32 -28)"') + E(32, -40, 34, 20, '#6c9f56', 'transform="rotate(-22 32 -40)"'),
    `<g transform="translate(0 92) scale(0.27)">${cayTao(1, 1)}</g>`,
  ]
  const KH_Y = [186, 436, 686], KH_T = [1.55, 2.95, 4.98]
  CANH.施 = {
    lon: 3.35, dat: 972, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 478, them: ['mieng 0 cuoi 0.6 rang 1.6 cuoi 2.2 ha 3.0 cuoi 4.2 o 5.1 cuoito 5.9 cuoi 6.6 ha 6.9 cuoito 8.2', 'mohoi 0.9 2.0'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      // Đào: hai nhát.
      const dao = khoang(ta, 0.45, 1.68, 0.2), v = S((ta - 0.6) * PI * 2 / 0.5)
      toi(m, p, 'P', 646 + 10 * v, 760 + 46 * v, dao, { k: 0.6 })
      p.rot += (6 + 6 * v) * dao; p.q += 0.05 * v * dao
      // Trồng.
      const [tx, ty] = moc(ta, [[2.0, 640, 700], [2.45, 702, 690], [2.85, 702, 782]])
      const trong = khoang(ta, 2.0, 3.05, 0.2); toi(m, p, 'P', tx, ty, trong, { k: 0.6 })
      // Tưới.
      const tuoi = khoang(ta, 3.35, 4.45, 0.22); toi(m, p, 'P', 646, 690, tuoi, { k: 0.8 })
      p.rot += 5 * tuoi
      p.gx = tron(0, 0.9, khoang(ta, 0.3, 5.0, 0.3)); p.gy = tron(0, 0.5, khoang(ta, 0.3, 4.3, 0.3))
      if (ta > 4.3 && ta < 5.15) { p.gx = 0.8; p.gy = -1; p.mat = 'tron'; p.rot -= 6 * khoang(ta, 4.3, 5.1, 0.2) }
      for (const t of KH_T) if (ta > t && ta < t + 0.35) { p.gx = -1; p.gy = t > 4 ? -0.4 : 0 }
      if (ta > 5.25 && ta < 5.95) { p.gx = S((ta - 5.25) * 9) > 0 ? -1 : 0.9; p.gy = -0.6; p.mat = 'vui' }
      // Hái táo.
      const hai = muot((ta - 5.95) / 0.45), ve = muot((ta - 6.75) / 0.5), H = this.cho()
      if (hai > 0) {
        toi(m, p, 'P', tron(H[0], 668, ve), tron(H[1] + 26, 800, ve), hai, { k: 0.5 })
        p.gx = tron(0.8, 0.5, ve); p.gy = tron(-1, 0.4, ve); p.rot += 4 * hai * (1 - ve)
        if (ta > 7.1) { p.mat = 'vui'; p.dy -= 12 * Math.abs(S((ta - 7.1) * 6)) * khoang(ta, 7.1, 8.0, 0.2) }
      }
    },
    /** Chỗ quả táo sẽ hái (quả dưới bên trái tán). */
    cho() { return [802 + TAO_CHO[5][0], 900 - 480 + TAO_CHO[5][1]] },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#cfe6ee') + gach(810, '#c9975a', '#7fa253') + hop(-20, 800, 1044, 828, 0, '#a5bd8f')
        const nhay1 = Math.max(xung(ta, 5.2, 5.45), xung(ta, 5.5, 5.75), xung(ta, 5.8, 6.05)), giong = khoang(ta, 5.2, 6.1, 0.1)
        // Tờ kế hoạch.
        s += hop(30, 44, 336, 830, 18, '#fffdf6', `stroke="#8d5a2e" stroke-width="12"`) + hop(128, 28, 238, 70, 12, '#8f9592', vienGiay(6))
        for (let i = 0; i < 3; i++) {
          const Y = KH_Y[i], sang = muot((ta - KH_T[i]) / 0.18)
          s += hop(56, Y - 112, 310, Y + 112, 14, '#eee6d0') + mo(sang, hop(56, Y - 112, 310, Y + 112, 14, '#fbd966'))
          if (i === 2 && nhay1 > 0.01) s += mo(nhay1, hop(56, Y - 112, 310, Y + 112, 14, '#fff6a8', `stroke="${M.son}" stroke-width="14"`))
          s += `<g transform="translate(183 ${Y}) scale(${r2(1.16 + 0.08 * xung(ta, KH_T[i], KH_T[i] + 0.35) + (i === 2 ? 0.06 * nhay1 : 0))})">${HINH_KH[i]}</g>`
        }
        // Đất thật: hố, đống đất, cây.
        const sauHo = 0.45 * len(ta, 0.72, 0.15) + 0.55 * len(ta, 1.22, 0.15), lap = muot((ta - 2.95) / 0.35)
        if (sauHo > 0.01) {
          s += E(802, 902, 108 * sauHo, 34 * sauHo, '#5b3a1c') + (ta > 0.9 ? mien(`M880 920Q${f(948)} ${f(920 - 84 * sauHo * (1 - lap))} 1016 920Z`, '#9a6b45', vienGiay(6)) : '')
        }
        if (lap > 0.01) s += mo(lap, E(802, 902, 116, 30, '#7a5233'))
        // Hình và cảnh giống hệt nhau: cùng nháy.
        if (giong > 0.01) s += mo(giong * (0.35 + 0.65 * nhay1), E(802, 440, 232, 230, '#fff6a8') + E(802, 440, 232, 230, 'none', `stroke="${M.son}" stroke-width="14" stroke-dasharray="44 30"`))
        const moc1 = muot((ta - 4.15) / 0.75), ra = kep((ta - 4.7) / 0.5) * 1.05, hai = ta >= 6.4
        if (ta > 2.85) s += G(802, 900, 0, 1 + 0.03 * nhay1, cayTao(moc1, ra, hai ? 5 : -1))
        else if (ta > 1.9) { const [X, Y] = m.raSan(p, p.tay.P.c), k = muot((ta - 2.0) / 0.3), u = muot((ta - 2.5) / 0.35); s += G(tron(X + 44, 802, u), tron(Y + 30, 900, u), 0, k, cayTao(0, 0)) }
        sau(mo(h, s))
        let o = ''
        const [tx, ty] = m.raSan(p, p.tay.P.c)
        // Xẻng.
        const k1 = nay((ta - 0.4) / 0.25) * (1 - muot((ta - 1.7) / 0.2))
        if (k1 > 0.01) {
          const v = S((ta - 0.6) * PI * 2 / 0.5), hx = 786 + 14 * v, hy = 858 + 34 * v, g = (Math.atan2(hy - ty, hx - tx) * 180) / PI - 90
          o += mo(kep(k1), net(`M${f(tx - (hx - tx) * 0.2)} ${f(ty - (hy - ty) * 0.2)}L${f(hx)} ${f(hy)}`, GIAY, 30) + net(`M${f(tx - (hx - tx) * 0.2)} ${f(ty - (hy - ty) * 0.2)}L${f(hx)} ${f(hy)}`, '#a8703c', 19) + G(hx, hy, g, 1, xeng)) + cuon(tx, ty, 18, 16, 120)
          for (const t of [0.78, 1.28]) { const u = (ta - t) / 0.42; if (u > 0 && u < 1) for (let i = 0; i < 5; i++) o += cham(f(800 + (60 + i * 30) * u), f(890 - (190 + i * 24) * u + 280 * u * u), f(20 - i * 2), '#7a5233') }
        }
        if (ta > 1.95 && ta < 3.0) o += cuon(tx, ty, 17, 16, 60)
        // Bình tưới.
        const k2 = nay((ta - 3.32) / 0.25) * (1 - muot((ta - 4.18) / 0.16))
        if (k2 > 0.01) {
          const ng = 34 * len(ta, 3.55, 0.3)
          o += G(tx + 30, ty + 6, ng, k2, net('M-40-34q40-60 80 0', '#2f6b64', 15) + hop(-52, -36, 52, 46, 16, M.ngoc, vienGiay(7)) + net('M46 14L112-12', M.ngoc, 24) + E(116, -14, 10, 22, '#2f6b64', 'transform="rotate(20 116 -14)"')) + cuon(tx - 12, ty - 2, 17, 16, 40)
          if (ta > 3.7 && ta < 4.22) for (let i = 0; i < 10; i++) { const u = (ta * 2.1 + i / 10) % 1; o += cham(f(770 + 38 * u + ((i % 3) - 1) * 18), f(728 + 168 * u * u), 10, '#3f7fb4', `stroke="${GIAY}" stroke-width="3"`) }
        }
        KH_T.forEach((t, i) => {
          const k = nay((ta - t - 0.08) / 0.3), Y = KH_Y[i]
          if (k > 0.01) o += G(296, Y + 76, 0, k * (1 + (i === 2 ? 0.14 * nhay1 : 0)), cham(0, 0, 44, '#4f9450', `stroke="${GIAY}" stroke-width="8"`) + net('M-21 2L-6 17L22-14', '#fffdf6', 13))
          o += toe(183, Y, (ta - t) / 0.4, { n: 10, r: 130, d: 56, w: 13, mau: '#f2b632' })
        })
        // Quả táo đã hái, ở chót tua.
        if (hai) o += G(tx, ty - 34 + 4 * muot((ta - 6.4) / 0.2), 0, 1, qua(1.35)) + cuon(tx, ty - 2, 19, 16, 20) + toe(this.cho()[0], this.cho()[1], (ta - 6.4) / 0.4, { n: 8, r: 46, d: 50, w: 12, mau: '#fffdf6' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 置: tượng cá vàng khít vào hốc, cửa đá mở ================= */
  DO_THEM.muthamhiem44 = () => [{ lop: 'truoc', thu: 1, goc: [0, -96], lac: 0.3, vien: 1, ve: mien('M-30-91C-30-126 30-126 30-91Z', '#cbb27a') + mien('M-44-92Q0-104 44-92Q48-84 40-83Q0-92-40-83Q-48-84-44-92Z', '#b3975c') + vach('M-29-97Q0-106 29-97', '#7d4f28', 6) + cham(0, -117, 4, '#8d7440') }]
  const CA_D = 'M178 0C150-70 80-106 10-104C-50-102-92-62-112-34L-180-92Q-196-40-172 0Q-196 40-180 92L-112 34C-92 62-50 102 10 104C80 106 150 70 178 0Z'
  /** Tượng cá vàng, đầu quay sang phải. nhay: 0…1 nháy mắt. */
  const caVang = (nhay1 = 0) => mien(CA_D, '#e8b430', `stroke="#a8741c" stroke-width="9" stroke-linejoin="round"`) + mien('M-108-28L-172-78Q-180-36-158 0Q-180 36-172 78L-108 28Z', '#d29a20') + mien('M-30-96Q10-128 52-98Q20-84-30-96ZM-22 96Q14 122 46 98Q16 86-22 96Z', '#d29a20') + net('M-70-40q26 18 0 40t0 40M-24-62q30 24 0 56t0 62M24-56q28 22 0 52t0 56', '#c4881a', 9) + net('M76-70Q52 0 76 70', '#a8741c', 9) + (nhay1 > 0.5 ? net('M96-30q22 20 46 0', '#1d1a16', 11) : cham(119, -26, 27, '#fffdf6', `stroke="#a8741c" stroke-width="6"`) + cham(125, -26, 14, '#1d1a16') + cham(130, -32, 5, '#fffdf6')) + net('M140 30q14 10 30-2', '#8a5a14', 9) + net('M-60-66Q0-96 70-74', '#fbe08a', 10)
  const HOC = [534, 306]
  CANH.置 = {
    lon: 3.3, dat: 966, D: 8,
    vai: { muc: { ai: 'muctinh', x: 196, them: ['muthamhiem44', 'mieng 0 ngang 1.7 ha 2.1 ngang 2.85 cuoito 3.4 o 4.0 hato 8'] } },
    dien: [],
    /** Tượng: [x, y, lật ngang -1…1, nghiêng]. */
    ca(ta) {
      const x = this.muc(ta), lat = C(PI * muot((ta - 1.85) / 0.45)) * -1
      const u = muot((ta - 2.35) / 0.45), nhun = 6 * Math.abs(S(ta * 11)) * khoang(ta, 0.5, 1.6, 0.15)
      return [tron(x + 4, HOC[0], u), tron(494 - nhun, HOC[1], u), lat, -5 * khoang(ta, 0.5, 1.6, 0.2) * S(ta * 5.5)]
    },
    muc(ta) { return moc(ta, [[0.5, 196], [1.65, 366], [2.35, 366], [2.8, 488], [3.6, 488], [4.1, 452]])[0] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, di = khoang(ta, 0.5, 1.68, 0.12)
      m.x = this.muc(ta)
      // Nhón chân.
      const nhon = khoang(ta, 2.35, 3.05, 0.2)
      p.dy -= 9 * di + 6 * Math.abs(S(ta * 11)) * di + 20 * nhon; p.q -= 0.06 * di + 0.1 * nhon
      p.rot += 4 * S(ta * 5.5) * di
      const [X, Y, lat] = this.ca(ta), buongK = 1 - muot((ta - 3.0) / 0.35), w = 120 + 26 * Math.abs(lat)
      toi(m, p, 'T', X - w, Y + 66, buongK, { k: 1 })
      toi(m, p, 'P', X + w, Y + 66, buongK, { k: 1 })
      p.gx = 0; p.gy = -0.9
      if (ta < 1.7) { p.gx = 0.6; p.gy = -0.5 }
      if (ta > 2.9 && ta < 3.7) { p.gy = -0.8; p.mat = 'vui' }
      if (ta > 3.7) { p.gx = 0.95; p.gy = 0; p.mat = 'tron'; p.rot += 4 * muot((ta - 4) / 0.4) }
      p.q += 0.02 * S(ta * 34) * khoang(ta, 3.4, 4.9, 0.2)
      if (ta > 5.4) { const k = muot((ta - 5.4) / 0.3); for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 50, -54], k, { k: 1 }); if (ta > 6.4 && ta < 6.9) { p.gx = 0.2; p.gy = -1 } }
    },
    dung(x) {
      const tuong = el(x.sau, 'g'), sau = lop(x, x.sau), ve = lop(x), bui = lop(x), vang = maId('vg')
      let gach1 = nen('#8f9592')
      for (let r = 0; r < 9; r++) for (let i = -1; i < 6; i++) { const X = i * 210 + (r % 2) * 105, Y = r * 106 - 20, mau = ['#999f9c', '#868c89', '#939996'][(i * 2 + r * 5 + 12) % 3]; gach1 += hop(X + 5, Y + 5, X + 205, Y + 101, 14, mau) }
      tuong.innerHTML = gach1
      return (ta, the, { hien }) => {
        const h = kep(hien), khit = ta >= 2.8, mocua = muot((ta - 3.8) / 1.2)
        const rungT = (ta > 3.4 && ta < 5.0 ? 1 : 0) * S(ta * 55) * 6 * khoang(ta, 3.4, 5.0, 0.2)
        tuong.style.opacity = r2(h); tuong.setAttribute('transform', `translate(${f(rungT)} ${f(rungT * 0.4)})`)
        let s = gach(930, '#8a7454', '#6b5840')
        // Cửa đá: tấm đá trượt lên, lộ ánh vàng.
        const cua = 'M778 934V440Q780 338 888 336Q996 338 998 440V934Z'
        s += net('M764 934V436Q766 322 888 320Q1010 322 1012 436V934', '#6b716e', 34)
        s += `<defs><clipPath id="${vang}"><path d="${cua}"/></clipPath></defs><g clip-path="url(#${vang})">` + mien(cua, '#f7c850') + E(888, 760, 88, 240, '#fbe3a0') + E(888, 800, 46, 150, '#fff6c8')
        s += `<g transform="translate(0 ${f(-640 * mocua)})">` + mien(cua, '#777d7a') + net('M778 520H998M778 660H998M778 800H998M888 440V520M834 520V660M946 660V800M888 800V930', '#5f6562', 10) + cham(888, 740, 30, '#999f9c', 'stroke="#5f6562" stroke-width="9"') + '</g></g>'
        if (mocua > 0.02) s += mo(mocua, `<path d="M780 934H998L1060 1040H580Z" fill="#fbe3a0" opacity="0.75"/>`) + [[752, 456, 30, 0], [978, 290, 34, 2], [740, 640, 24, 4], [838, 270, 22, 1]].map(([X, Y, r, p0]) => ngoiSao(X, Y, r * mocua * (0.55 + 0.45 * S(ta * 6 + p0)), '#ffd75a')).join('')
        // Hốc hình cá, viền sáng mờ.
        const to = `translate(${HOC[0]} ${HOC[1]}) scale(1.07 1.11)`, tho = 0.45 + 0.25 * S(ta * 3.2)
        s += `<g transform="${to}"><path d="${CA_D}" fill="none" stroke="#fbe3a0" stroke-width="30" opacity="${r2(khit ? 0.3 : tho * 0.6)}" stroke-linejoin="round"/><path d="${CA_D}" fill="#3e4446" stroke="#f7d880" stroke-width="10" stroke-linejoin="round"/></g>`
        const [X, Y, lat, g] = this.ca(ta)
        if (khit) {
          const q = len(ta, 2.85, 0.6)
          s += G(HOC[0], HOC[1], 0, 1 + 0.05 * xung(ta, 2.8, 3.02), caVang(ta > 5.7 && ta < 6.15 ? 1 : ta > 7.0 && ta < 7.3 ? 1 : 0))
          // Viền sáng chạy quanh.
          s += `<g transform="${to}"><path d="${CA_D}" fill="none" stroke="#fff6b8" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="${f(q * 100)} 200"/></g>`
          if (ta > 3.45) s += `<g transform="${to}"><path d="${CA_D}" fill="none" stroke="#fffdf6" stroke-width="20" stroke-linecap="round" pathLength="100" stroke-dasharray="9 91" stroke-dashoffset="${f(-((ta * 34) % 100))}"/></g>`
        }
        sau(mo(h, s))
        let o = ''
        if (!khit) o += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(${r2(Math.abs(lat) < 0.04 ? 0.04 : lat)} 1)">${caVang()}</g>`
        // Vòng mũi tên nhỏ khi xoay thử.
        const xoayK = khoang(ta, 1.85, 2.35, 0.1)
        if (xoayK > 0.05) o += mo(xoayK, net(`M${f(X - 90)} ${f(Y - 138)}Q${f(X)} ${f(Y - 190)} ${f(X + 90)} ${f(Y - 138)}l-44-4m44 4l-14-40`, M.son, 15))
        o += toe(HOC[0], HOC[1], (ta - 2.8) / 0.45, { n: 14, r: 210, d: 90, w: 17, mau: '#fff6b8' })
        // Sao lấp lánh khi mắt cá nháy.
        o += ngoiSao(HOC[0] + 176, HOC[1] - 78, 46 * xung(ta, 5.7, 6.3)) + ngoiSao(HOC[0] + 170, HOC[1] - 70, 38 * xung(ta, 7.0, 7.5))
        ve(mo(h, o))
        // Bụi đá rơi.
        let q = ''
        if (ta > 3.4 && ta < 5.6) for (let i = 0; i < 16; i++) { const t0 = 3.4 + (i % 8) * 0.19, u = (ta - t0) / 0.75; if (u > 0 && u < 1) { const bx = 60 + ((i * 263) % 920); q += cham(f(bx + 16 * S(u * 6 + i)), f(-10 + 420 * u * u + ((i * 97) % 120)), f(9 + (i % 3) * 7), '#d9d2bd', `opacity="${r2(1 - u)}"`) } }
        for (const [t0, bx] of [[3.85, 790], [4.15, 990], [4.5, 810]]) q += khoi(bx, 930, (ta - t0) / 0.7, 90, '#d9d2bd')
        bui(mo(h, q))
      }
    },
  }
}
