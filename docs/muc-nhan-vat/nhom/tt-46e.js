/* CHỮ TRỪU TƯỢNG · 46. Quan hệ, đối xử, an nguy   (giao-viec-21.md)
   Mẻ 5: 豪 冠 英 尊 诚 德. Hàm nhỏ ở đầu chép từ tt-46d.js. */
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

  const sao4 = (X, Y, r, mau = '#ffd23c') => (r < 2 ? '' : mien(`M${f(X)} ${f(Y - r)}Q${f(X)} ${f(Y)} ${f(X + r)} ${f(Y)}Q${f(X)} ${f(Y)} ${f(X)} ${f(Y + r)}Q${f(X)} ${f(Y)} ${f(X - r)} ${f(Y)}Q${f(X)} ${f(Y)} ${f(X)} ${f(Y - r)}Z`, mau))
  const theoNguoi = (m, p, s) => `<g transform="matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})">${s}</g>`

  /* ================= 豪: đại hiệp trên mỏm núi, cười vang cho mây dạt ra ================= */
  DO_THEM.non46h = () => [{ lop: 'truoc', thu: 2, goc: [0, -96], vien: 1, ve: mien('M-52-90L0-142L52-90Q0-76-52-90Z', '#e0b45a') + vach('M-45-92Q0-80 45-92', '#a8741c', 4) + vach('M0-138L-22-86M0-138L0-83M0-138L22-86', '#c28f3a', 2.4) + cham(0, -142, 6, '#c93a2e') }]
  const bat = (bung) => mien('M-60 0Q-54 56 0 58Q54 56 60 0Z', '#8d5a3a', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + net('M-46 20Q0 36 46 20', '#f4e0b8', 7) + hop(-24, 52, 24, 66, 5, '#6f432a') + E(0, 0, 60, 15, '#f4e0b8', 'stroke="#fffdf6" stroke-width="6"') + E(0, 2, 49, 9, bung ? '#e8a23c' : '#6f432a')
  CANH.豪 = {
    lon: 3.6, dat: 826, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['non46h', 'mieng 0 cuoi 2.1 ha 3.35 cuoi 3.5 o 4.05 cuoi 4.9 ha 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc
      const cuoi = khoang(ta, 2.15, 3.35, 0.15) + len(ta, 5.15, 0.2)
      p.dy -= 9 * Math.abs(S(ta * 13)) * cuoi; p.q -= 0.05 * cuoi - 0.025 * S(ta * 26) * cuoi
      p.gy = -0.7 * khoang(ta, 2.0, 3.4, 0.2); p.gx = ta > 4.1 && ta < 4.9 ? 0.9 : 0
      if (cuoi > 0.4) p.mat = 'vui'
      else if (ta > 3.45 && ta < 4.05) p.mat = 'ngu'
      p.rot += -4 * khoang(ta, 2.15, 3.35, 0.2) + 3 * khoang(ta, 3.5, 4.05, 0.2)
      if (ta < 5.35) anTay(p, 'P')
      // Tua trái: chống hông, rồi giang ra khi cười.
      const giang = khoang(ta, 2.15, 3.4, 0.2)
      buong(p, 'T', [tron(-42, -62, giang), tron(-20, -88, giang)], 1, { k: tron(1.4, 0.6, giang) })
      // Giang rộng hai tua, cười vang.
      const rong = len(ta, 5.35, 0.3), dua = 5 * S(ta * 13)
      if (rong > 0) { buong(p, 'T', [-62, -66 + dua], rong, { k: 0.6 }); buong(p, 'P', [62, -66 - dua], rong, { k: 0.6 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, day = muot((ta - 2.3) / 0.6)
        let s = nen('#f8d391') + cham(512, 450, 262, '#e9502f') + cham(512, 450, 300, '#e9502f', 'opacity=".25"')
        const may = (X, Y, k) => G(X, Y, 0, k, cham(-58, 8, 34, '#fdf3e4') + cham(-12, -12, 50, '#fdf3e4') + cham(42, 2, 40, '#fdf3e4') + hop(-90, 4, 82, 40, 20, '#fdf3e4'))
        s += may(230 - 190 * day, 300, 1) + may(800 + 190 * day, 370, 1.1) + may(190 - 160 * day, 590, 0.9) + may(850 + 160 * day, 620, 0.8)
        s += mien('M-20 860L130 690L250 800L330 740L470 900H-20Z', '#c27b8a') + mien('M560 900L700 720L800 800L900 680L1044 830V900Z', '#c27b8a')
        // Sóng cười toả hai bên.
        const cuoi = khoang(ta, 2.2, 3.35, 0.15) + len(ta, 5.2, 0.2)
        if (cuoi > 0.05) for (let i = 0; i < 3; i++) { const u = (ta * 1.3 + i / 3) % 1, r = 170 + 260 * u; s += mo((1 - u) * cuoi, net(`M${f(512 + r * 0.82)} ${f(670 - r * 0.57)}Q${f(512 + r * 1.18)} 670 ${f(512 + r * 0.82)} ${f(670 + r * 0.3)}M${f(512 - r * 0.82)} ${f(670 - r * 0.57)}Q${f(512 - r * 1.18)} 670 ${f(512 - r * 0.82)} ${f(670 + r * 0.3)}`, '#fffdf6', 18)) }
        // Mỏm núi.
        s += mien('M352 824Q512 806 672 824L716 900L694 930L780 1044H236L320 940L300 900Z', '#6f5a55') + mien('M352 824Q512 806 672 824L660 846Q600 832 560 856Q500 830 440 852Q400 836 362 850Z', '#8fae6c') + net('M420 890l30 60M600 880l-20 70M520 960l14 50', '#584540', 10)
        // Áo choàng phần phật.
        const R = (X, Y) => { const q = m.raSan(p, [X, Y]); return `${f(q[0])} ${f(q[1])}` }, w = S(ta * 9), w2 = S(ta * 9 - 1.6), gio = 1 - 0.35 * len(ta, 5.4, 0.6)
        s += mien(`M${R(-22, -46)}L${R(22, -46)}Q${R(58 + 22 * gio, -74 + 12 * w)} ${R(70 + 56 * gio, -48 + 18 * w2)}Q${R(56 + 30 * gio, -34 + 6 * w)} ${R(64 + 40 * gio, -12 + 14 * w)}Q${R(40, -22 + 8 * w2)} ${R(30, -2)}Q${R(0, -12 + 5 * w)} ${R(-30, -2)}Q${R(-52, -14)} ${R(-60 - 4 * w, -4)}Q${R(-44, -28)} ${R(-22, -46)}Z`, '#c93a2e', 'stroke="#f2c14e" stroke-width="10" stroke-linejoin="round"')
        sau(mo(h, s))
        let o = ''
        o += may(150 - 150 * day, 952, 1.5) + may(874 + 150 * day, 966, 1.6) + may(330 - 90 * day, 1020, 1.3) + may(700 + 90 * day, 1030, 1.3)
        // Bát rượu to.
        if (ta < 5.7) {
          const K = [[0, 762, 744, 0], [1.85, 762, 744, 0], [2.2, 792, 452, -6], [3.3, 792, 452, -6], [3.55, 620, 652, -38], [4.0, 622, 650, -44], [4.25, 802, 540, 180], [4.95, 802, 540, 180]]
          let [X, Y, g] = moc(ta, K)
          const rung46 = khoang(ta, 4.4, 4.85, 0.08), nem = kep((ta - 5.02) / 0.6)
          Y += 14 * S(ta * 34) * rung46; X += 420 * nem; Y -= 620 * nem - 180 * nem * nem; g += 760 * nem
          if (ta < 5.02) {
            const a = (g * PI) / 180, T = [X - S(a) * 84, Y + C(a) * 84]
            o += vuon(goVai(m, p, 'P'), T, 40, 40, 1, [18, 13])
          }
          o += G(X, Y, g, 1.72, bat(ta < 4.0)) + (ta < 5.02 ? cuon(X - S((g * PI) / 180) * 94, Y + C((g * PI) / 180) * 94, 20, 22, 1) : '')
          if (rung46 > 0.05) o += mo(rung46, net('M738 658l-14 36M802 672v40M866 658l14 36', '#8d5a3a', 10))
        }
        // Chim giật mình bay.
        if (ta > 5.1) [[300, 760, -1, 0], [736, 790, 1, 0.12], [220, 860, -1, 0.3], [820, 850, 1, 0.4]].forEach(([X0, Y0, sg, tre]) => {
          const u = kep((ta - 5.1 - tre) / 2.2); if (u <= 0) return
          const X = X0 + sg * 190 * u, Y = Y0 - 640 * u + 60 * S(u * 9), v = 22 * S(ta * 22 + tre * 9)
          o += G(X, Y, 0, 1, net(`M-44 ${f(-v)}Q-22 ${f(-20 - v * 0.3)} 0 0Q22 ${f(-20 - v * 0.3)} 44 ${f(-v)}`, '#2f6f8f', 14) + E(0, 4, 16, 13, '#2f6f8f') + cham(sg * 6, 0, 4, '#fffdf6') + mien(`M${sg * 14} 2l${sg * 16} 6l${-sg * 16} 6Z`, '#f2b632'))
          if (u < 0.3) o += net(`M${f(X)} ${f(Y - 66)}v22`, M.son, 11) + cham(f(X), f(Y - 30), 6, M.son)
        })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 冠: vòng nguyệt quế lượn qua rồi đáp xuống đầu nhà vô địch ================= */
  const laVang = (a0, a1) => { let s = ''; for (let i = 0; i <= 9; i++) { const a = a0 + ((a1 - a0) * i) / 9, x = C(a) * 92, y = S(a) * 30, g = (Math.atan2(C(a) * 30, -S(a) * 92) * 180) / PI; s += [-1, 1].map((d) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g + d * 36)})">${E(13, 0, 19, 9, d < 0 ? '#ffd23c' : '#f2b632', 'stroke="#a8741c" stroke-width="3.5"')}</g>`).join('') } return s }
  const notNhac = (x, y, mau) => E(x, y, 15, 11, mau, `transform="rotate(-20 ${f(x)} ${f(y)})"`) + net(`M${f(x + 13)} ${f(y - 2)}v-46q20 4 22 24`, mau, 8)
  CANH.冠 = {
    lon: 2.8, dat: 930, D: 8,
    vai: {
      l: { ai: 'muctinh', x: 270, y: 746, them: ['aomau lam', 'mieng 0 cuoi 2.35 ha 2.9 meo 3.5 o 4.0 cuoito 8'] },
      w: { ai: 'muctinh', x: 512, y: 650, them: ['aomau cam', 'mieng 0 cuoi 2.0 meo 2.9 o 3.3 cuoito 5.0 ha 5.8 cuoito 8'] },
      r: { ai: 'muctinh', x: 754, y: 800, them: ['aomau luc', 'mieng 0 cuoi 1.75 ha 2.25 meo 2.9 ngang 3.5 o 4.0 cuoito 8'] },
    },
    dien: [],
    vong(ta) { return moc(ta, [[1.45, 1060, 60], [1.95, 754, 424], [2.2, 754, 440], [2.6, 270, 372], [2.85, 270, 388], [3.05, 512, 250], [3.3, 512, 408]]) },
    sua(the, ta, vai) {
      const w = the.w, l = the.l, r = the.r, [vx, vy] = this.vong(ta)
      for (const [p, m] of [[l, vai.l.m], [r, vai.r.m]]) { if (ta > 1.5 && ta < 3.95) { p.gx = kep((vx - m.x) / 200, -1, 1); p.gy = -0.8 } }
      if (ta > 1.5 && ta < 3.95) { w.gx = kep((vx - 512) / 200, -1, 1); w.gy = -0.8 }
      // Ngỡ đến lượt mình.
      if (ta > 1.85 && ta < 2.3) { r.mat = 'sao'; r.dy -= 16 * Math.abs(S((ta - 1.85) * 9)) }
      if (ta > 2.4 && ta < 2.95) { l.mat = 'sao'; l.dy -= 16 * Math.abs(S((ta - 2.4) * 9)) }
      if (ta > 2.3 && ta < 2.9) r.mat = 'buon'
      if (ta > 2.95 && ta < 3.9) { l.mat = 'tron'; r.mat = 'tron' }
      w.q += 0.14 * xung(ta, 3.22, 3.6)
      if (ta > 3.3 && ta < 5.0) w.mat = 'vui'
      // Hai con kia ngước nhìn, vỗ tua.
      const vo = len(ta, 3.95, 0.25)
      if (vo > 0) for (const [p, sg] of [[l, 1], [r, -1]]) {
        const xa = 10 + 13 * Math.abs(S(ta * 9.5 + (sg > 0 ? 0 : 0.7)))
        buong(p, 'T', [sg * 5 - xa, -22], vo, { k: 1.1, tr: 1 }); buong(p, 'P', [sg * 5 + xa, -22], vo, { k: 1.1, tr: 1 })
        p.gx = sg * 0.9; p.gy = -0.7; p.mat = ta > 5.2 ? 'vui' : null; p.rot += sg * 4 * vo
      }
      const mung = len(ta, 5.0, 0.3)
      if (mung > 0) { buong(w, 'T', [-54, -96 + 12 * S(ta * 9)], mung, { k: 0.7 }); buong(w, 'P', [54, -96 - 12 * S(ta * 9)], mung, { k: 0.7 }); w.mat = 'long'; w.dy -= 7 * Math.abs(S(ta * 8)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mw = x.vai.w.m, ml = x.vai.l.m, mr = x.vai.r.m
      return (ta, the, { hien }) => {
        const h = kep(hien), ve3 = muot((ta - 3.2) / 0.4)
        let s = nen('#2f3d6b')
        // Đèn rọi: quét qua lại rồi chụm vào nhà vô địch.
        for (const [X0, ph] of [[120, 0], [904, PI]]) { const Xd = tron(512 + 320 * S(ta * 2.6 + ph), 512, ve3); s += mien(`M${X0 - 26} -20H${X0 + 26}L${f(Xd + 150)} 930H${f(Xd - 150)}Z`, '#fff1b0', 'opacity=".22"') }
        s += gach(930, '#7a4a63', '#5d3650')
        // Bục ba bậc.
        for (const [X0, Y0, mau, vien, n] of [[150, 746, '#d5dbe2', '#9aa6b4', '2'], [392, 650, '#f2c14e', '#b8860b', '1'], [634, 800, '#d79a66', '#9c6536', '3']]) s += hop(X0, Y0, X0 + 240, 938, 10, mau, 'stroke="#fffdf6" stroke-width="8"') + hop(X0 + 8, Y0 + 8, X0 + 232, Y0 + 30, 6, vien) + so(X0 + 120, (Y0 + 30 + 930) / 2, n, Math.min(110, (930 - Y0) * 0.72), '#fffdf6')
        // Nửa sau của vòng.
        const [vx, vy] = this.vong(ta), bay = ta > 1.45 && ta < 3.3, g = bay ? 9 * S(ta * 11) : 0
        const dang = ta > 3.3 ? mw.raSan(the.w, [0, -96]) : [vx, vy + (bay ? 8 * S(ta * 13) : 0)]
        if (ta > 1.45) s += G(dang[0], dang[1], g, 1, laVang(PI, PI * 2))
        sau(mo(h, s))
        let o = ''
        if (ta > 1.45) o += G(dang[0], dang[1], g, 1, laVang(0.12, PI - 0.12))
        if (bay) for (let i = 1; i <= 4; i++) { const [a, b] = this.vong(ta - i * 0.07); o += mo(1 - i / 5, sao4(a + 70 * S(i * 4), b + 26 * C(i * 7), 20 - i * 2, '#ffe58a')) }
        // Nhạc mở màn.
        const nhac = khoang(ta, 0.45, 1.55, 0.2)
        if (nhac > 0.02) for (const [i, [X, Y]] of [[110, 440], [260, 250], [760, 270], [900, 470], [512, 190]].entries()) o += mo(nhac, notNhac(X + 14 * S(ta * 5 + i), Y - 30 * ((ta - 0.45) % 1) + 16 * S(ta * 7 + i * 2), ['#ffd23c', '#8fd0ee', '#f7a1b5', '#a9e08a', '#fffdf6'][i]))
        o += toe(512, 408, (ta - 3.28) / 0.55, { n: 16, r: 130, d: 130, w: 20, mau: '#ffe58a' })
        if (ta > 3.3) for (const [X, Y, r, f0] of [[340, 300, 30, 0], [690, 320, 26, 2], [400, 210, 20, 4], [640, 210, 22, 1]]) o += sao4(X, Y, r * Math.abs(S(ta * 4 + f0)), '#fff3b0')
        if (ta > 4.0 && ta < 7.6) for (const [p, m, sg] of [[the.l, ml, 1], [the.r, mr, -1]]) if (Math.abs(S(ta * 9.5 + (sg > 0 ? 0 : 0.7))) < 0.4) { const [cx, cy] = m.raSan(p, [sg * 5, -22]); o += net(`M${f(cx)} ${f(cy - 24)}v-18M${f(cx - 26)} ${f(cy - 18)}l-10-13M${f(cx + 26)} ${f(cy - 18)}l10-13`, '#ffe58a', 8) }
        // Nước mắt mừng.
        if (ta > 5.3) for (const sg of [-1, 1]) for (let i = 0; i < 2; i++) { const u = (ta * 1.2 + i / 2 + (sg > 0 ? 0.25 : 0)) % 1, [ex, ey] = mw.raSan(the.w, [sg * (23 + 9 * u), -49 + 22 * u * u]); o += giot(ex, ey, (0.7 + 0.3 * u) * Math.min(1, (1 - u) * 4)) }
        // Hoa giấy.
        if (ta > 4.9) for (let i = 0; i < 46; i++) { const t = ta - 4.9 - (i % 9) * 0.1; if (t <= 0) continue; const Y = -30 + t * (300 + (i % 5) * 45); if (Y > 1040) continue; const X = (i * 229) % 1000 + 12 + 24 * S(ta * 4 + i); if (Y > 340 && Y < 640 && Math.abs(X - 512) < 110) continue; o += `<rect x="-9" y="-13" width="18" height="26" rx="3" fill="${['#e2402f', '#f2b632', '#3d9a55', '#5ab0e0', '#f2779b'][i % 5]}" transform="translate(${f(X)} ${f(Y)}) rotate(${f(ta * 190 + i * 47)})"/>` }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 英: lao vào nhà cháy, ôm mèo con ra ================= */
  NHAN_VAT.meo46 = { ...NHAN_VAT.conmeo, mau: { mau: '#eb9a3c' }, mon: (...a) => NHAN_VAT.conmeo.mon(...a).map((q) => ({ ...q, ve: q.ve.replaceAll('#6d6764', '#eb9a3c') })) }
  CANH.英 = {
    lon: 2.8, dat: 928, D: 8.2,
    vai: {
      nha: { ai: 'ngoinha', x: 736, y: 904, lon: 0.754 },
      f1: { ai: 'ngonlua', x: 604, y: 506, lon: 0.37 }, f2: { ai: 'ngonlua', x: 874, y: 510, lon: 0.34 }, f3: { ai: 'ngonlua', x: 856, y: 352, lon: 0.29 },
      meo: { ai: 'meo46', x: 898, y: 808, lon: 0.37 },
      a: { ai: 'muctinh', x: 78, y: 950, lon: 0.54, them: ['aomau lam', 'mieng 0 cuoi 0.6 o 1.3 meo 2.6 o 3.3 cuoito 8.2'] },
      b: { ai: 'muctinh', x: 180, y: 950, lon: 0.54, them: ['aomau luc', 'mieng 0 ngang 0.6 o 1.3 meo 2.6 o 3.3 cuoito 8.2'] },
      c: { ai: 'muctinh', x: 282, y: 950, lon: 0.54, them: ['aomau hong', 'mieng 0 cuoi 0.6 o 1.3 meo 2.6 o 3.3 cuoito 8.2', 'mohoi 1.3 2.7'] },
      muc: { ai: 'muctinh', x: 506, y: 928, lon: 1.0, them: ['mieng 0 ngang 0.55 o 0.9 rang 1.3 ngang 2.6 rang 3.3 cuoi 4.4 cuoito 5.5 ha 6.2 cuoito 8.2'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      // Lao vào, biến trong cửa, rồi xông ra.
      const vao = muot((ta - 0.9) / 0.45), ra = muot((ta - 2.55) / 0.45), o = vao * (1 - ra)
      m.x = tron(506, 736, o); m.y = tron(928, 898, o) - 70 * (xung(ta, 0.9, 1.35) + xung(ta, 2.55, 3.0))
      p.hien *= tron(1, 0.72, o); p.mo = 1 - muot((ta - 1.18) / 0.2) * (1 - muot((ta - 2.55) / 0.15)); p.dat = 1 - kep(xung(ta, 0.9, 1.35) * 3 + xung(ta, 2.55, 3.0) * 3 + (p.mo < 1 ? 1 : 0))
      p.rot += 14 * khoang(ta, 0.9, 1.25, 0.12) - 8 * khoang(ta, 2.6, 2.95, 0.12)
      p.gx = ta < 2.5 ? 0.9 : ta > 5.4 ? -0.9 : 0; p.gy = ta < 0.9 ? -0.3 : 0
      if (ta > 0.55 && ta < 0.9) p.mat = 'tron'
      else if (ta >= 0.9 && ta < 1.4) p.mat = 'gian'
      else if (ta >= 2.55 && ta < 3.4) p.mat = 'chat'
      else if (ta >= 4.4) p.mat = 'vui'
      if (ta > 0.9 && ta < 1.4) for (const [t, sg] of [['T', -1], ['P', 1]]) buong(p, t, [-52 + sg * 6, -44 + sg * 14], 1, { k: 0.8 })
      if (ta > 2.55) anTay(p, 'T')
      const vay = len(ta, 3.6, 0.3); if (vay > 0) buong(p, 'P', [54, -86 + 12 * S(ta * 9)], vay, { k: 0.7 })
      // Mèo: ở cửa sổ, rồi trong tua, rồi trèo lên liếm má.
      const c = the.meo, mc = vai.meo.m
      if (ta < 1.6) { mc.x = 898; mc.y = 808; c.mat = ta > 0.4 ? 'tron' : null; c.dx += 4 * S(ta * 30) * khoang(ta, 0.5, 1.2, 0.1); c.dy -= 6 * Math.abs(S(ta * 11)) * khoang(ta, 0.5, 1.3, 0.1); c.mo = 1 - muot((ta - 1.3) / 0.25); c.dat = 0 }
      else {
        const leo = muot((ta - 5.25) / 0.4), [hx, hy] = [m.x - 92, m.y - 22]
        mc.x = tron(hx, m.x - 108, leo); mc.y = tron(hy, m.y - 48, leo) + 4 * S(ta * 12) * len(ta, 5.7, 0.2)
        c.mo = ta > 2.6 ? 1 : 0; c.dat = 0; c.mat = ta < 3.4 ? 'tron' : 'vui'; c.rot += 10 * leo; c.gx = leo
      }
      // Người xem.
      for (const [i, k] of ['a', 'b', 'c'].entries()) {
        const q = the[k]; q.gx = ta < 4.0 ? 0.9 : 0.8
        if (ta > 1.3 && ta < 2.6) { q.mat = i === 1 ? 'buon' : 'tron'; q.dx += 2.5 * S(ta * 34 + i * 2); buong(q, 'T', [-40, -66], 1, { k: 0.9 }); buong(q, 'P', [40, -66], 1, { k: 0.9 }) }
        if (ta > 3.2) { q.mat = 'vui'; q.dy -= 15 * Math.abs(S(ta * 7 + i * 1.3)); q.dat = 1 - 0.8 * Math.abs(S(ta * 7 + i * 1.3)); if (ta > 3.55) buong(q, 'P', [46, -96 + 10 * S(ta * 9 + i)], 1, { k: 0.7 }) }
      }
      const n = the.nha; n.gx = ta < 2.6 ? -0.6 : -1; n.gy = ta < 2.6 ? 0.2 : 0.5; n.mat = ta < 4.2 ? 'buon' : 'vui'; n.dat = 0; n.nhinRot = 0
      for (const k of ['f1', 'f2', 'f3']) { the[k].dat = 0; the[k].gx = -0.5; the[k].hien *= 1 - muot((ta - 3.3 - (k === 'f2' ? 0.2 : k === 'f3' ? 0.4 : 0)) / 0.5) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mn = x.vai.nha.m, mc = x.vai.meo.m
      const g = document.createElementNS(NS, 'g'); mc.g.before(g); m.g.after(mc.g)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, mo_ = muot((ta - 0.75) / 0.25) * (1 - muot((ta - 3.2) / 0.4))
        DO_CANH.cuaNgoiNha(mn, mo_)
        let s = nen('#f6c79a') + hop(-20, 900, 1044, 1044, 0, '#a98a6a') + net('M-20 900H1044', '#7f6247', 8)
        // Khói đen cuộn lên trời.
        for (let i = 0; i < 9; i++) { const u = (ta * 0.33 + i / 9) % 1; s += cham(f([660, 800, 880][i % 3] + 130 * u * u + 20 * S(ta * 2 + i)), f(420 - 390 * u), f(34 + 56 * u), '#8d817c', `opacity="${r2((1 - u) * 0.75 * (1 - 0.75 * muot((ta - 3.8) / 1.2)))}"`) }
        sau(mo(h, s))
        // Lửa trong khung cửa.
        let c = ''
        const lua = (X, Y, w, H, i) => { const a = 12 * S(ta * 11 + i), b = 10 * S(ta * 14 + i * 2); return mien(`M${X - w} ${Y}Q${X - w - 8} ${f(Y - H * 0.5)} ${f(X - w * 0.45 + a)} ${f(Y - H * 0.72)}Q${f(X - w * 0.2)} ${f(Y - H * 0.45)} ${f(X + b)} ${f(Y - H - a)}Q${f(X + w * 0.35)} ${f(Y - H * 0.55)} ${f(X + w * 0.7 - b)} ${f(Y - H * 0.7)}Q${f(X + w + 10)} ${f(Y - H * 0.35)} ${X + w} ${Y}Z`, i % 2 ? '#f08a35' : '#e2502a') }
        if (mo_ > 0.5) c += mo((mo_ - 0.5) * 2, lua(700, 896, 38, 150, 0) + lua(772, 896, 38, 130, 1) + lua(736, 896, 42, 104, 3) + lua(736, 896, 24, 66, 2).replaceAll('#e2502a', '#f8c955'))
        // Bệ cửa sổ.
        sua1(g, mo(h, c))
        let o = ''
        // Tiếng mèo kêu.
        if (ta > 0.4 && ta < 1.3) for (let i = 0; i < 2; i++) { const u = (ta * 2 + i / 2) % 1, r = 44 + 50 * u; o += mo(1 - u, net(`M${f(898 - r * 0.8)} ${f(760 - r * 0.6)}Q${f(898 - r * 1.15)} 760 ${f(898 - r * 0.8)} ${f(760 + r * 0.3)}`, '#fffdf6', 12) + net(`M${f(880 - r * 0.6)} ${f(712 - r * 0.6)}l-18-18`, '#fffdf6', 12)) }
        // Khói phụt ra lúc trong nhà.
        if (ta > 1.3 && ta < 2.7) for (let i = 0; i < 5; i++) { const u = (ta * 1.7 + i / 5) % 1; o += cham(f(736 + (i - 2) * 40 + 60 * u * (i - 2)), f(720 - 100 * u), f(18 + 30 * u), '#8d817c', `opacity="${r2(1 - u)}"`) }
        o += toe(736, 800, (ta - 2.55) / 0.45, { n: 11, r: 110, d: 100, w: 22, mau: '#f8c955' })
        // Tua ôm mèo.
        if (ta > 2.6) {
          const A = goVai(m, p, 'T'), X = mc.x, Y = mc.y
          o += mo(p.mo, tua([A, [X + 34, Y + 4], [X - 6, Y + 14], [X - 46, Y - 14]], 1, [18, 13], 0.25))
        }
        // Lem khói và khói bốc trên đầu.
        if (ta > 2.6) {
          const nhat = muot((ta - 2.75) / 0.2) * (1 - 0.6 * muot((ta - 4.6) / 1))
          o += mo(nhat * 0.85, theoNguoi(m, p, E(-16, -98, 12, 8, '#8f8a80') + E(20, -74, 9, 11, '#8f8a80') + E(17, -30, 11, 7, '#8f8a80')))
          if (ta < 4.6) for (let i = 0; i < 3; i++) { const u = (ta * 1.4 + i / 3) % 1, [X, Y] = m.raSan(p, [(i - 1) * 22, -118]); o += cham(f(X + 14 * S(u * 6 + i)), f(Y - 90 * u), f(9 + 17 * u), '#b4aaa3', `opacity="${r2((1 - u) * (1 - muot((ta - 4) / 0.6)))}"`) }
        }
        // Đám đông tung hoa.
        const bong_ = (X, Y, mau, k) => G(X, Y, ta * 120 + X, k, [0, 1, 2, 3, 4].map((i) => cham(f(C((i * PI * 2) / 5) * 15), f(S((i * PI * 2) / 5) * 15), 12, mau)).join('') + cham(0, 0, 9, '#ffd23c'))
        if (ta > 3.55) for (let i = 0; i < 12; i++) { const t = ((ta - 3.55 - (i % 6) * 0.14 - Math.floor(i / 6) * 0.9) / 1.3); if (t <= 0 || t >= 1) continue; const X0 = [78, 180, 282][i % 3]; o += bong_(tron(X0, 300 + (i * 97) % 420, t), 820 - 520 * S(t * PI * 0.75), ['#f2779b', '#fffdf6', '#e2402f', '#c58be0'][i % 4], Math.min(1, (1 - t) * 4)) }
        // Ngôi sao gắn lên ngực.
        if (ta > 4.3) { const u = muot((ta - 4.3) / 0.4), [X, Y] = m.raSan(p, [17, -20]), sx = tron(940, X, u), sy = tron(300, Y, u) - 120 * S(u * PI), r = tron(58, 36, u) * (1 + 0.2 * xung(ta, 4.7, 5.0)); o += G(sx, sy, 360 * (1 - u), 1, net('M-14-8L-24-40M14-8L24-40', '#c93a2e', 12) + mien(Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + (i * PI) / 5, q = i % 2 ? r * 0.45 : r; return `${i ? 'L' : 'M'}${f(C(a) * q)} ${f(S(a) * q)}` }).join('') + 'Z', '#ffd23c', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"')) + toe(X, Y, (ta - 4.72) / 0.45, { n: 9, r: 46, d: 50, w: 12, mau: '#fff3a0' }) }
        // Mèo liếm má.
        if (ta > 5.7) { const liem = Math.abs(S(ta * 9)), [ax, ay] = [mc.x + 10, mc.y - 46], [bx, by] = m.raSan(p, [-27, -40]); o += net(`M${f(ax)} ${f(ay)}Q${f((ax + bx) / 2)} ${f(ay + 10)} ${f(tron(ax + 10, bx, liem))} ${f(tron(ay + 2, by, liem))}`, '#f08a9c', 13); for (let i = 0; i < 3; i++) { const u = (ta * 0.7 + i / 3) % 1; o += mo(Math.min(1, u * 5, (1 - u) * 3), G(300 - 30 * u + 26 * S(u * 7 + i), 760 - 200 * u, 0, 0.75, timVe('#e2554a'))) } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 尊: cụ đi tới đâu, hai bên bỏ mũ nhường lối tới đó ================= */
  const NON4 = [['a1', -1, 1.0, '#c93a2e'], ['a2', 1, 1.05, '#3577c4'], ['b1', -1, 2.2, '#3d9a55'], ['b2', 1, 2.25, '#f2b632']]
  const muNi = (mau) => E(0, 0, 47, 9, mau, 'stroke="#fffdf6" stroke-width="4"') + mien('M-29 0C-31-40 31-40 29 0Z', mau, 'stroke="#fffdf6" stroke-width="4" stroke-linejoin="round"') + hop(-28, -12, 28, -4, 2, '#1d1a16')
  CANH.尊 = {
    lon: 3.2, dat: 910, D: 8,
    vai: {
      a1: { ai: 'muctinh', x: 280, y: 592, lon: 0.5, them: ['aomau cam', 'mieng 0 ngang 0.8 cuoi 8'] }, a2: { ai: 'muctinh', x: 744, y: 592, lon: 0.5, them: ['aomau lam', 'mieng 0 ngang 0.8 cuoi 8'] },
      b1: { ai: 'muctinh', x: 140, y: 896, lon: 0.76, them: ['aomau luc', 'mieng 0 ngang 2.0 cuoi 8'] }, b2: { ai: 'muctinh', x: 884, y: 896, lon: 0.76, them: ['aomau tia', 'mieng 0 ngang 2.0 cuoi 8'] },
      cu: { ai: 'ong', x: 512, y: 480, them: ['mieng -36:1 0 ngang 3.7 cuoi 8'] },
      be: { ai: 'mucbe', x: 330, y: 1160, lon: 0.62, rieng: 1, them: ['mieng 0 cuoito 8'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const cu = the.cu, mc = vai.cu.m, [y, k] = moc(ta, [[0.2, 500, 0.4], [0.9, 612, 0.55], [1.6, 724, 0.7], [2.3, 816, 0.86], [3.1, 884, 0.96], [3.6, 910, 1.0]])
      const di = 1 - muot((ta - 3.35) / 0.3)
      mc.y = y; cu.hien *= k; cu.dy -= 8 * Math.abs(S(ta * 6.5)) * di; cu.rot += 3.5 * S(ta * 6.5) * di
      const gat = xung(ta, 3.85, 4.35) + xung(ta, 4.55, 5.05)
      cu.q += 0.09 * gat; cu.rot += 6 * gat; if (ta > 3.75) cu.mat = 'vui'
      for (const [ten, sg, T] of NON4) {
        const p = the[ten], nha = muot((ta - T - 0.25) / 0.35), ngoai = sg < 0 ? 'T' : 'P'
        p.dx += sg * (ten[0] === 'a' ? 10 : 18) * nha; p.rot -= sg * 13 * nha; p.q += 0.08 * nha
        p.gx = nha > 0.5 ? -sg * 0.6 : -sg * 0.8; p.gy = nha > 0.5 ? 0.8 : -0.2
        if (nha > 0.6 && ta < 4.7) p.mat = 'ngu'; else if (ta >= 4.7) { p.mat = 'vui'; p.gy = 0.2 }
        const [hx, hy] = this.mu(ta, sg, T)
        if (ta > T - 0.35) buong(p, ngoai, [hx, hy], len(ta, T - 0.35, 0.25), { k: 1.1, tr: 1 })
      }
      // Bé chạy ra đỡ tua cụ.
      const be = the.be, mb = vai.be.m, ra = muot((ta - 5.35) / 0.65)
      mb.y = tron(1180, 944, ra); be.dy -= 20 * Math.abs(S(ta * 11)) * khoang(ta, 5.35, 6.0, 0.1); be.gx = 0.9; be.gy = -0.6; be.hien = ta > 5.3 ? 1 : 0; be.dat = ra
      if (ta > 5.8) be.mat = 'vui'
      const nam = len(ta, 5.85, 0.35)
      if (nam > 0) { toi(mc, cu, 'T', 414, 822, nam, { k: 0.8, tr: 1 }); toi(mb, be, 'P', 406, 826, nam, { k: 0.8, tr: 1 }); cu.gx = -0.9; cu.gy = 0.5 }
    },
    /** Chỗ của mũ, toạ độ riêng của con mực. sg: -1 bên trái, 1 bên phải; T: giây bỏ mũ. */
    mu(ta, sg, T) { const u = muot((ta - T) / 0.4); return [sg * tron(30, 33, u), tron(-100, -13, u)] },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = NON4.map(([k]) => x.vai[k].m), mc = x.vai.cu.m, mb = x.vai.be.m
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#cfe8f3') + cham(820, 150, 60, '#ffd56a') + mien('M-20 430Q160 330 330 420Q520 340 690 418Q860 330 1044 420V470H-20Z', '#9cc47e') + hop(-20, 440, 1044, 1044, 0, '#b4d58c')
        s += mien('M462 440H562L900 1044H124Z', '#e9d2a4') + net('M462 440L124 1044M562 440L900 1044', '#c9ad78', 10)
        for (const [X, Y, k] of [[360, 452, 0.5], [664, 452, 0.5], [300, 480, 0.7], [724, 480, 0.7], [80, 520, 1.2], [944, 520, 1.2]]) s += G(X, Y, 0, k, net('M0 0V-60', '#8d5a2e', 16) + cham(0, -92, 52, '#6c9f56') + cham(-30, -64, 30, '#6c9f56') + cham(32, -66, 32, '#6c9f56'))
        for (let i = 0; i < 6; i++) s += E(512 + (i % 2 ? 30 : -30) * (1 + i * 0.4), 520 + i * i * 14 + i * 20, 12 + i * 6, 5 + i * 2, '#d8bd8a')
        sau(mo(h, s))
        let o = ''
        NON4.forEach(([ten, sg, T, mau], i) => {
          const p = the[ten], m = MM[i], u = muot((ta - T) / 0.4), tren = m.raSan(p, [0, -101]), nguc = m.raSan(p, [sg * 6, -9])
          const X = tron(tren[0], nguc[0], u) + sg * 46 * m.s * S(u * PI), Y = tron(tren[1], nguc[1], u)
          o += G(X, Y, p.rot - sg * 9 * u, m.s * (1 - 0.2 * u), muNi(mau))
          if (u > 0.55) { const [cx, cy] = m.raSan(p, [sg * 33, -13]); o += cuon(cx, cy, 6 * m.s, 7.5 * m.s, sg) }
        })
        if (ta > 3.8 && ta < 5.3) for (const [X, Y, r, f0] of [[370, 560, 24, 0], [670, 590, 20, 2], [430, 470, 16, 4]]) o += sao4(X, Y, r * Math.abs(S(ta * 4 + f0)), '#fffdf6')
        if (ta > 6.2) { const [ax, ay] = [413, 820]; o += toe(ax, ay, (ta - 6.2) / 0.45, { n: 7, r: 26, d: 40, w: 10, mau: '#e2554a', g0: 100, g1: 260 }); for (let i = 0; i < 3; i++) { const u = (ta * 0.6 + i / 3) % 1; o += mo(Math.min(1, u * 5, (1 - u) * 3), G(390 - 16 * u + 16 * S(u * 7 + i), 740 - 110 * u, 0, 0.66, timVe('#e2554a'))) } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 诚: làm vỡ bình, định giấu, rồi chìa mảnh vỡ ra nhận lỗi ================= */
  /* Bình sứ: thân trắng viền lam, gốc ở giữa đáy. */
  const BINH = 'M-30-150H30L22-128Q64-96 58-58Q52-12 30 0H-30Q-52-12-58-58Q-64-96-22-128Z'
  const veBinh = () => mien(BINH, '#fffdf6', 'stroke="#3577c4" stroke-width="7" stroke-linejoin="round"') + net('M-55-78Q0-64 55-78M-52-46Q0-32 52-46', '#3577c4', 9) + cham(0, -102, 10, '#3577c4') + net('M-26-138H26', '#3577c4', 7)
  const MANH = ['M-42 0L-30-44L6-30L20 2Z', 'M-24-4L-4-40L34-22L22 6Z', 'M-30 4L-20-24L14-34L30-6L8 8Z', 'M-22 0L0-36L26 0Z']
  const veManh = (i) => mien(MANH[i], '#fffdf6', 'stroke="#3577c4" stroke-width="6" stroke-linejoin="round"') + net(['M-30-22L8-12', 'M-10-22L22-10', 'M-22-10L20-14', 'M-10-12H12'][i], '#3577c4', 7)
  CANH.诚 = {
    lon: 3.2, dat: 896, D: 8.2,
    vai: {
      be: { ai: 'mucbe', x: 362, y: 896, lon: 0.9, them: ['mieng 0 o 0.95 meo 1.75 ngang 2.6 meo 3.9 ngang 4.35 cuoi 5.0 cuoito 8.2', 'mohoi 0.5 2.6'] },
      me: { ai: 'me', x: 1200, y: 896, lon: 0.98, rieng: 1, them: ['mieng -40:1 0 cuoi 2.3 ngang 3.0 o 4.35 cuoito 8.2'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.be, m = vai.be.m, c = the.me, mm = vai.me.m
      const vao = muot((ta - 2.05) / 0.6), gan = muot((ta - 4.4) / 0.4)
      mm.x = tron(tron(1210, 790, vao), 680, gan); c.dy -= 9 * Math.abs(S(ta * 9)) * (khoang(ta, 2.05, 2.65, 0.1) + khoang(ta, 4.4, 4.8, 0.1)); c.hien = ta > 2.0 ? 1 : 0
      // Con: hoảng, ngó thảm, đẩy mảnh vỡ, lắc đầu, rồi chìa ra.
      p.gx = ta < 0.95 ? S(ta * 9) : ta < 1.7 ? -0.9 : ta < 2.2 ? 0 : 0.9; p.gy = ta > 0.95 && ta < 1.7 ? 0.8 : ta > 2.6 && ta < 4.4 ? -0.5 : 0
      if (ta < 0.95) { p.mat = 'tron'; p.dx += 4 * S(ta * 40) }
      else if (ta < 1.75) p.mat = null
      else if (ta < 2.2) { p.mat = 'ngu'; p.rot += 11 * S((ta - 1.75) * 22) }
      else if (ta < 4.35) p.mat = 'long'
      else p.mat = ta > 4.9 && ta < 6.1 ? 'vui' : null
      p.q += 0.06 * khoang(ta, 1.05, 1.65, 0.15)
      if (ta < 0.95) for (const [t, sg] of [['T', -1], ['P', 1]]) buong(p, t, [sg * 52, -78], 1, { k: 0.8 })
      const day = khoang(ta, 1.0, 1.7, 0.18)
      if (day > 0) { p.rot -= 9 * day; toi(m, p, 'T', tron(300, 250, muot((ta - 1.1) / 0.4)), 872, day, { k: 0.5 }) }
      const chia = khoang(ta, 2.6, 4.55, 0.25)
      if (chia > 0) { buong(p, 'P', [56, -34], chia, { k: 0.5 }); buong(p, 'T', [-46, -104], chia, { k: 0.8 }) }
      // Dán bình.
      const dan = len(ta, 6.15, 0.3)
      if (dan > 0) { toi(m, p, 'P', 462, 874 + 8 * S(ta * 10), dan, { k: 0.6, tr: 1 }); toi(mm, c, 'T', 566, 874 - 8 * S(ta * 10), dan, { k: 0.6, tr: 1 }); p.gx = 0.9; p.gy = 0.8; c.gx = -0.9; c.gy = 0.8; if (ta > 7.3) { p.mat = 'vui'; c.mat = 'vui'; p.gy = 0; c.gy = 0 } }
      // Mẹ: ngạc nhiên, cười, xoa đầu.
      if (ta > 2.0 && ta < 6.15) { c.gx = -0.9; c.gy = 0.3 }
      if (ta > 3.0 && ta < 3.9) { c.mat = 'tron'; c.q -= 0.08 * xung(ta, 3.0, 3.5) }
      else if (ta > 3.9 && ta < 6.15) c.mat = 'vui'
      const xoa = khoang(ta, 4.6, 6.1, 0.25)
      if (xoa > 0) { toi(mm, c, 'T', 414 + 26 * S(ta * 9), 626, xoa, { k: 0.9, tr: 1 }); p.q += 0.04 * xoa }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.be.m, mm = x.vai.me.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.be, c = the.me
        let s = nen('#f7e1c0') + gach(896, '#bd8a5c', '#8f623e') + net('M-20 966H1044M180 896v70M620 966v80M860 896v70', '#a67448', 7)
        s += hop(420, 150, 660, 330, 12, '#bfe3f5', 'stroke="#fffdf6" stroke-width="14"') + net('M540 150V330M420 240H660', '#fffdf6', 9) + hop(760, 200, 900, 370, 8, '#fbe3a0', 'stroke="#8d5a2e" stroke-width="14"') + cham(830, 262, 30, '#e2554a') + mien('M780 352L830 296L880 352Z', '#6c9f56')
        // Bàn nhỏ, chỗ bình vừa đứng.
        s += hop(56, 636, 236, 662, 8, '#a8703c', VN) + hop(78, 660, 98, 898, 6, '#8d5a2e') + hop(194, 660, 214, 898, 6, '#8d5a2e') + net('M104 610l-12-24M146 602v-30M188 610l12-24', '#c9a06a', 9)
        sau(mo(h, s))
        let o = ''
        // Quả bóng.
        o += cham(190, 846, 46, '#e2554a', 'stroke="#fffdf6" stroke-width="8"') + net('M148 836Q190 870 234 834M172 804Q200 846 180 888', '#fffdf6', 8)
        // Tấm thảm, góc bị vén lên.
        const ven = khoang(ta, 1.0, 1.95, 0.2)
        o += mien(`M44 912H${f(300 - 46 * ven)}L${f(330 - 66 * ven)} ${f(972 - 50 * ven)}L${f(300 - 46 * ven)} 984H14Z`, '#3f8f86', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + net(`M56 930H${f(270 - 40 * ven)}M40 964H${f(262 - 40 * ven)}`, '#f2c14e', 8)
        if (ven > 0.05) o += mien(`M${f(300 - 46 * ven)} 912L${f(330 - 66 * ven)} ${f(972 - 50 * ven)}L${f(258 - 20 * ven)} ${f(930 - 6 * ven)}Z`, '#7fc0b6', 'stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"')
        // Mảnh vỡ.
        const dan = muot((ta - 6.3) / 0.7)
        const CHO = [[478, 958], [556, 934], [626, 966], [530, 986]], bay = muot(ta / 0.35)
        const giau = muot((ta - 1.1) / 0.4) * (1 - muot((ta - 1.85) / 0.35)), cam = khoang(ta, 2.45, 4.6, 0.25)
        CHO.forEach(([X0, Y0], i) => {
          if (dan >= 0.98) return
          let X = tron(514, X0, bay), Y = tron(760, Y0, bay) - 130 * S(bay * PI), g = [-12, 14, -6, 20][i], k = 1.1
          if (i === 0) { X = tron(X, 290, giau); Y = tron(Y, 936, giau); if (cam > 0) { const [tx, ty] = m.raSan(p, [62, -37]); X = tron(X, tx + 16, cam); Y = tron(Y, ty + 12, cam); g = tron(g, 10, cam); k = tron(k, 1.25, cam) } }
          o += G(tron(X, 514, dan), tron(Y, 960, dan) - 80 * S(dan * PI), g * (1 - dan), k, veManh(i))
          if (i === 0 && cam > 0.5) o += cuon(X - 20, Y + 2, 16, 18, 1)
        })
        o += toe(540, 940, (ta - 0.2) / 0.45, { n: 9, r: 90, d: 60, w: 14, mau: '#fffdf6', g0: 180, g1: 360 })
        // Trái tim nhỏ trong ngực sáng lên.
        const tim = nay((ta - 2.85) / 0.35) * (1 - muot((ta - 5.9) / 0.3))
        if (tim > 0.02) { const [X, Y] = m.raSan(p, [0, -17]), dap = 1 + 0.12 * Math.max(0, S(ta * 9)); o += cham(f(X), f(Y), f(50 * tim * dap), '#fff1a8', 'opacity=".75"') + G(X, Y - 2, 0, tim * dap * 0.72, timVe('#e2554a')) }
        // Bình dán lại: đường keo vàng.
        if (dan > 0.6) {
          const k = muot((ta - 6.95) / 0.5)
          o += G(514, 968, 0, 1.06 * nay((ta - 6.75) / 0.3), veBinh() + (k > 0.02 ? mo(k, net('M-12-148L4-112L-20-86L8-54L-6-24L10-2M4-112L34-96M-20-86L-52-70M8-54L48-34', '#f2b632', 7)) : ''))
          if (ta > 7.2) for (const [X, Y, r, f0] of [[446, 830, 24, 0], [596, 812, 20, 2], [514, 770, 26, 4]]) o += sao4(X, Y, r * Math.abs(S(ta * 4 + f0)), '#ffd23c')
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 德: đường vắng không ai, vẫn quay lại nhặt vỏ lon ================= */
  const thungRac = (vui, va) => hop(-62, -150, 62, 0, 14, '#4f9a68', 'stroke="#fffdf6" stroke-width="8"') + net('M-36-40v26M0-40v26M36-40v26', '#3a7a50', 10) + G(0, -158, -va, 1, hop(-76, -20, 76, 6, 10, '#3a7a50', 'stroke="#fffdf6" stroke-width="7"') + hop(-18, -36, 18, -18, 6, '#3a7a50'))
    + (vui ? net('M-36-96q12-16 24 0M12-96q12-16 24 0', '#1d1a16', 8) + mien('M-28-74Q0-40 28-74Z', '#1d1a16') + cham(-44, -74, 9, '#f08a9c') + cham(44, -74, 9, '#f08a9c') : [-24, 24].map((X) => cham(X, -100, 15, '#fffdf6') + cham(X, -96, 7, '#1d1a16')).join('') + net('M-16-64H16', '#1d1a16', 8))
  const vonLon = () => hop(-22, -62, 22, 0, 9, '#d9dee2', 'stroke="#fffdf6" stroke-width="6"') + hop(-22, -46, 22, -16, 0, '#d23c2c') + net('M-12-38q12 12 24 0', '#fffdf6', 6) + E(0, -60, 18, 6, '#9aa3ab')
  CANH.德 = {
    lon: 2.9, dat: 934, D: 8,
    vai: { muc: { ai: 'muctinh', x: 150, y: 934, them: ['mieng 0 cuoi 1.15 ngang 1.6 o 2.3 cuoi 2.75 ngang 3.6 cuoi 5.2 cuoito 8'] } },
    dien: [],
    /** Chỗ đứng theo giờ. */
    cho(ta) { return moc(ta, [[0, 130], [0.2, 130], [1.3, 604], [2.3, 604], [2.75, 310], [3.0, 310], [3.55, 566], [5.2, 566], [7.6, 884]])[0] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const di = khoang(ta, 0.2, 1.3, 0.12) + khoang(ta, 2.3, 2.75, 0.08) + khoang(ta, 3.0, 3.55, 0.1) + khoang(ta, 5.2, 7.6, 0.15)
      m.x = this.cho(ta)
      p.dy -= 9 * Math.abs(S(ta * 9)) * di; p.rot += 4 * S(ta * 9) * di
      if (di > 0.05) p.chan = (j, [x, y]) => { const q = ta * 13 + j * 2.1; return [x + 6 * C(q) * di, y - Math.max(0, S(q)) * 8 * di] }
      p.gx = ta < 0.6 ? 0.8 : ta < 1.2 ? 0.2 : ta < 1.55 ? 0 : ta < 1.95 ? -1 : ta < 2.3 ? 1 : ta < 2.75 ? -0.3 : ta < 3.0 ? 0.8 : ta < 3.6 ? 0.8 : ta < 5.2 ? 0 : 0.8
      p.gy = ta > 0.7 && ta < 1.2 ? 0.6 : ta > 2.7 && ta < 3.05 ? 0.8 : ta > 3.55 && ta < 3.9 ? -0.6 : 0
      const cui = khoang(ta, 2.7, 3.12, 0.16); p.q += 0.14 * cui; p.rot += 12 * cui
      const cam = khoang(ta, 2.68, 3.85, 0.16)
      if (cam > 0) { const [X, Y] = this.lon_(Math.min(ta, 3.4)); toi(m, p, 'P', X - 8, Y + 4, cam, { k: 0.5 }) }
      if (ta > 3.8 && ta < 5.2) p.mat = 'vui'
      if (ta >= 5.2) p.mat = ta > 7.2 ? 'vui' : null
    },
    /** Chỗ vỏ lon (đáy giữa lon giơ lên nửa thân lon). */
    lon_(ta) { const [X, Y] = moc(ta, [[2.9, 430, 900], [3.05, 430, 900], [3.25, 560, 800], [3.4, 676, 690]]), u = kep((ta - 3.4) / 0.28); return [X + 48 * u, Y - 262 * u - 960 * u * (1 - u)] },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#f49a5c') + hop(-20, -20, 1044, 210, 0, '#c8708a') + hop(-20, 180, 1044, 340, 0, '#e4846f') + cham(240, 520, 130, '#ffd56a')
        s += mien('M-20 560Q160 440 340 540Q560 430 760 530Q900 470 1044 530V640H-20Z', '#8d5578')
        // Vỉa hè xa, mặt đường.
        s += hop(-20, 600, 1044, 716, 0, '#e3bd9a') + net('M-20 716H1044', '#a9826a', 12) + hop(-20, 722, 1044, 1044, 0, '#7a6a78') + net('M40 1000h120M280 1000h120M520 1000h120M760 1000h120', '#f6e0b0', 14)
        // Cột đèn.
        s += net('M920 700V300Q920 260 870 262', '#4a3a52', 18) + cham(866, 280, 26, '#ffe9a0')
        // Vầng sáng.
        const sang = muot((ta - 4.15) / 0.5) * (1 - muot((ta - 7.6) / 0.4))
        if (sang > 0.02) { const [X, Y] = m.raSan(p, [0, -66]); s += cham(f(X), f(Y), f(215 * sang), '#ffeaa0', 'opacity=".85"') + cham(f(X), f(Y), f(262 * sang), '#ffeaa0', 'opacity=".35"') }
        // Thùng rác ở vỉa hè xa: mỉm cười khi được cho ăn.
        const va = xung(ta, 3.62, 3.95)
        s += G(724, 658, 6 * va * S(ta * 40), 1, thungRac(ta > 4.0, va * 30))
        // Hoa nở sau mỗi bước chân.
        for (const [i, X] of [520, 600, 678, 752, 826].entries()) {
          const t0 = [5.35, 5.8, 6.3, 6.75, 7.25][i], k = nay((ta - t0) / 0.35); if (k <= 0.02) continue
          const mau = ['#f2779b', '#fffdf6', '#c58be0', '#ffd23c', '#ff8a6a'][i], Y = i % 2 ? 978 : 952
          s += G(X - 30, Y, 0, k, net('M0 30V0', '#5b8a4c', 10) + E(-14, 20, 16, 7, '#5b8a4c') + E(14, 14, 16, 7, '#5b8a4c') + [0, 1, 2, 3, 4].map((j) => cham(f(C((j * PI * 2) / 5 - PI / 2) * 18), f(S((j * PI * 2) / 5 - PI / 2) * 18), 15, mau)).join('') + cham(0, 0, 11, '#e2a024'))
        }
        sau(mo(h, s))
        let o = ''
        // Vỏ lon.
        if (ta < 3.68) { const [X, Y] = ta < 2.9 ? [430, 900] : this.lon_(ta); o += G(X, Y + 34, ta > 3.4 ? -18 - 900 * (ta - 3.4) : ta > 3.05 ? -18 : 0, 1.3, vonLon()) + (ta > 3.0 && ta < 3.4 ? cuon(X - 4, Y + 6, 17, 19, 1) : '') }
        // Keng!
        if (ta > 3.66 && ta < 4.5) { o += toe(724, 470, (ta - 3.66) / 0.5, { n: 9, r: 70, d: 70, w: 16, mau: '#fff3a0', g0: 180, g1: 360 }); o += mo(1 - muot((ta - 4.2) / 0.3), `<text x="856" y="420" text-anchor="middle" font-size="76" font-weight="800" fill="#fffdf6" stroke="#4a3a52" stroke-width="10" paint-order="stroke" transform="rotate(-8 856 420)">keng!</text>`) }
        if (ta > 4.3 && ta < 7.6) for (const [a, b, r, f0] of [[-130, -100, 26, 0], [130, -90, 22, 2], [-80, -140, 18, 4], [96, -132, 16, 1]]) { const [X, Y] = m.raSan(p, [0, -62]); o += sao4(X + a, Y + b, r * Math.abs(S(ta * 4 + f0)), '#fffdf6') }
        ve(mo(h, o))
      }
    },
  }
}
