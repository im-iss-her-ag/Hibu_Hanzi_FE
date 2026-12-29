/* CHỮ TRỪU TƯỢNG · 46. Quan hệ, đối xử, an nguy   (giao-viec-21.md)
   Mẻ 4: 诊 疗 竞 征 阵 武. Hàm nhỏ ở đầu chép từ tt-46c.js. */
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
  DO_THEM.aobn46 = () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-33, '#bfe0f0') + [-24, -12, 0, 12, 24].map((X) => vach(`M${X}-33V10`, '#8fc0dc', 3)).join('') }]

  /* ================= 诊: khám đủ kiểu, ghi bệnh án, lòi ra con vi trùng ================= */
  /** Con vi trùng: tâm (0, 0), bán kính r. */
  const viTrung = (r, t = 0) => Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * PI * 2 + t, x = C(a) * r, y = S(a) * r; return net(`M${f(x * 0.8)} ${f(y * 0.8)}L${f(x * 1.3)} ${f(y * 1.3)}`, '#5f9e3c', r * 0.18) + cham(f(x * 1.36), f(y * 1.36), f(r * 0.15), '#5f9e3c') }).join('') + cham(0, 0, r, '#8cc63f', `stroke="#fffdf6" stroke-width="${f(r * 0.1)}"`) + [-1, 1].map((s) => cham(f(s * r * 0.34), f(-r * 0.1), f(r * 0.2), '#fffdf6') + cham(f(s * r * 0.3), f(-r * 0.06), f(r * 0.1), '#1d1a16') + net(`M${f(s * r * 0.6)} ${f(-r * 0.46)}L${f(s * r * 0.12)} ${f(-r * 0.28)}`, '#2f5f22', r * 0.1)).join('') + net(`M${f(-r * 0.36)} ${f(r * 0.46)}Q0 ${f(r * 0.2)} ${f(r * 0.36)} ${f(r * 0.46)}`, '#1d1a16', r * 0.11)
  const tichXanh = (x, y, k) => (k < 0.02 ? '' : G(x, y, 0, k, net('M-22 0L-6 18L26-20', '#2f8a46', 15)))
  CANH.诊 = {
    lon: 3.5, dat: 902, D: 8.2,
    vai: {
      bn: { ai: 'muctinh', x: 232, y: 866, them: ['aobn46', 'mieng 0 meo 0.55 ha 1.65 meo 2.0 ngang 3.2 o 3.8 meo 4.0 ngang 5.6 o 6.4 cuoi 8.2', 'mohoi 0.2 2.6'] },
      bs: { ai: 'bacsi', x: 748, them: ['mieng -52:0.9 0 cuoi 3.2 cuoito 3.8 cuoi 4.0 ngang 5.6 o 6.3 cuoito 8.2'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.bn, c = the.bs
      p.gx = ta < 5.6 ? 0.7 : 0.9; p.gy = ta < 0.5 ? 0 : ta < 3.0 ? 0 : ta < 3.9 ? 0.8 : ta < 5.6 ? 0.2 : -0.7
      if (ta < 0.55) p.mat = 'buon'
      else if (ta < 1.7) { p.rot += 3; p.mat = 'tron' }
      else if (ta > 3.2 && ta < 3.8) { p.mat = 'tron'; p.dy -= 18 * xung(ta, 3.22, 3.6) }
      else if (ta > 5.6 && ta < 6.4) p.mat = 'tron'
      else if (ta >= 6.4) p.mat = 'vui'
      const duoi = khoang(ta, 2.85, 3.95, 0.2), bat = xung(ta, 3.22, 3.75)
      if (duoi > 0.01) { p.chan = (j, [x, y]) => (x > 18 ? [x + 32 * duoi, y - 28 * bat] : [x, y]); buong(p, 'P', [48, -86], duoi, { k: 0.8 }) }
      c.gx = ta < 3.9 ? -0.9 : ta < 5.6 ? 0.8 : 0; c.gy = ta > 4.0 && ta < 5.6 ? -0.7 : 0
      anTay(c, 'T'); if (ta > 3.9 && ta < 5.45) anTay(c, 'P')
      if (ta > 6.0) { c.mat = 'vui'; buong(c, 'P', [52, -74], len(ta, 6.0, 0.3), { k: 0.9 }) }
      c.rot -= 4 * khoang(ta, 0.6, 3.6, 0.3)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.bn.m, mc = x.vai.bs.m, ID = 'o46zh' + Math.random().toString(36).slice(2, 7)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.bn, c = the.bs
        let s = nen('#d6efe4') + gach(902, '#a9cfc0', '#7fae9c')
        // Bảng bệnh án trên tường.
        s += hop(566, 84, 944, 482, 24, '#c48f56', VN) + hop(592, 118, 918, 456, 10, '#fffdf6') + hop(700, 62, 810, 122, 14, '#8f9592', VN)
        const tim = (x0, y0, k) => G(x0, y0, 0, k, timVe('#d9534a'))
        if (ta < 5.6) {
          // Ba dòng: họng, tim, đầu gối.
          s += mien('M628 196Q656 170 684 196Q656 236 628 196Z', '#8c2a22') + net('M632 196H680', '#fffdf6', 6) + tim(656, 286, 0.62) + mien('M632 352L690 366L636 392Z', '#d9534a') + net('M668 362L690 334', '#8d5a2e', 10)
          for (const [Y, t] of [[196, 4.15], [284, 4.65], [372, 5.15]]) { s += net(`M712 ${Y}H832`, '#d8cfbd', 12) + net(`M712 ${Y}H${f(712 + 120 * muot((ta - t + 0.35) / 0.35))}`, '#3f6f96', 12) + tichXanh(872, Y, nay((ta - t) / 0.3)) }
        }
        // Máy đo tim (lúc nghe ngực).
        const may = nay((ta - 1.75) / 0.3) * (1 - muot((ta - 3.0) / 0.25))
        if (may > 0.15) {
          const dap = 1 + 0.22 * Math.max(0, S(ta * 11))
          let d = 'M96 330'
          for (let i = 0; i < 2; i++) { const X = 96 + i * 130; d += `H${X + 36}l16-52 22 96 18-62 12 18H${X + 130}` }
          s += G(232, 320, 0, may, `<g transform="translate(-232 -320)">${hop(72, 232, 392, 410, 22, '#2f4a52', VN)}<clipPath id="${ID}"><rect x="96" y="246" width="${f(264 * kep((ta - 1.85) / 0.8))}" height="150"/></clipPath><g clip-path="url(#${ID})">${net(d, '#7ee08a', 9)}</g></g>`) + G(232, 196, 0, may * dap, timVe('#e2554a'))
        }
        // Ghế đẩu.
        s += hop(148, 862, 318, 886, 12, '#c96a50', VN) + hop(166, 886, 190, 956, 6, '#8d5a2e') + hop(276, 886, 300, 956, 6, '#8d5a2e')
        sau(mo(h, s))
        let o = ''
        const A = goVai(mc, c, 'T', 22, -30), B = goVai(mc, c, 'P', 22, -30)
        const [mx, my] = m.raSan(p, [0, -43])
        // Chân có sẵn duỗi ra (trong sua), búa chạm thì bật lên.
        const duoi = khoang(ta, 2.85, 3.95, 0.2)
        // 1. Soi họng.
        const soi = khoang(ta, 0.5, 1.7, 0.18)
        if (soi > 0.02) {
          const X = tron(600, 452, soi), Y = my + 26
          if (ta > 0.7 && ta < 1.65) o += mien(`M${f(X - 34)} ${f(Y - 14)}L${f(mx + 20)} ${f(my - 17)}V${f(my + 19)}L${f(X - 34)} ${f(Y + 12)}Z`, '#ffe76a', 'opacity=".8"') + E(mx, my + 2, 22, 17, '#ff6a4d', 'opacity=".75"') + E(mx, my + 2, 9, 8, '#ffd0a0')
          o += vuon(A, [X + 30, Y + 8], 0, 44, soi) + G(X, Y, 8, 1, hop(-36, -16, 44, 16, 9, '#3b4046', VN) + hop(-50, -23, -30, 23, 6, '#f2b632', VN)) + cuon(X + 16, Y + 6, 17, 19, 1)
        }
        // 2. Nghe ngực.
        const nghe = khoang(ta, 1.7, 2.85, 0.18)
        if (nghe > 0.02) {
          const [nx, ny] = m.raSan(p, [6, -20]), X = tron(520, nx, nghe), Y = tron(760, ny, nghe), [cx, cy] = mc.raSan(c, [-8, -46])
          o += net(`M${f(cx)} ${f(cy)}C${f(cx - 40)} 920 ${f(X + 130)} 930 ${f(X + 14)} ${f(Y + 8)}`, '#31414f', 13)
          o += vuon(A, [X + 34, Y + 12], -30, 40, nghe) + cham(f(X), f(Y), 30, '#c9ccd0', VN) + cham(f(X), f(Y), 13, '#31414f') + cuon(X + 20, Y + 10, 15, 18, 1)
          if (nghe > 0.9) for (let i = 0; i < 2; i++) { const u = (ta * 1.8 + i / 2) % 1; o += mo(1 - u, net(`M${f(X - 44 - 26 * u)} ${f(Y - 24 - 14 * u)}q-18 24 0 ${f(48 + 28 * u)}`, M.son, 9)) }
        }
        // 3. Gõ đầu gối.
        if (duoi > 0.02) {
          const go = moc(ta, [[2.9, 530, 756, -30], [3.05, 478, 790, -50], [3.22, 424, 848, 10], [3.45, 500, 766, -40], [3.95, 530, 756, -30]])
          o += vuon(A, [go[0] + 46, go[1] - 8], 10, 40, duoi) + G(go[0], go[1], go[2], 1, net('M0 0L62-12', '#8d5a2e', 14) + mien('M-14-26L18-6L-10 28Z', '#d9534a', 'stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"')) + cuon(go[0] + 46, go[1] - 8, 15, 18, 1)
          o += toe(416, 846, (ta - 3.22) / 0.35, { n: 9, r: 40, d: 50, w: 13, mau: '#f2b632' })
        }
        // 4. Soi kính lúp và ghi bệnh án.
        const lup = khoang(ta, 3.95, 5.55, 0.22)
        if (lup > 0.02) {
          const [nx, ny] = m.raSan(p, [10, -14]), X = tron(520, nx + 8, lup) + 8 * S(ta * 5), Y = tron(700, ny, lup)
          o += cham(f(X), f(Y), 74, '#e3f3fb') + mo(khoang(ta, 4.4, 5.55, 0.2), G(X, Y, 0, 1, viTrung(24, ta))) + `<circle cx="${f(X)}" cy="${f(Y)}" r="74" fill="none" stroke="#8d5a2e" stroke-width="17"/>` + net(`M${f(X + 54)} ${f(Y + 52)}l56 44`, '#8d5a2e', 24) + net(`M${f(X - 46)} ${f(Y - 14)}q8-30 36-38`, '#fffdf6', 9)
          o += vuon(A, [X + 104, Y + 90], 20, 46, lup) + cuon(X + 100, Y + 86, 17, 20, 1)
          const hang = moc(ta, [[3.95, 712, 196], [4.15, 832, 196], [4.4, 712, 284], [4.65, 832, 284], [4.9, 712, 372], [5.15, 832, 372], [5.4, 860, 430]])
          const but = [hang[0] + 8 * S(ta * 30), hang[1] + 4 * S(ta * 23)]
          o += vuon(B, [but[0] + 44, but[1] + 60], 70, 20, lup) + net(`M${f(but[0])} ${f(but[1])}l52 70`, '#f2b632', 17) + net(`M${f(but[0])} ${f(but[1])}l8 11`, '#1d1a16', 10) + cuon(but[0] + 40, but[1] + 56, 15, 18, 1)
        }
        // 5. Con vi trùng bật ra trên giấy.
        const ra = nay((ta - 5.6) / 0.35)
        if (ra > 0.02) o += G(755, 290, 6 * S(ta * 6), ra, viTrung(98, 0.3 * S(ta * 3))) + `<circle cx="755" cy="290" r="${f(152 * ra * (1 + 0.05 * S(ta * 9)))}" fill="none" stroke="#c93a2e" stroke-width="15"/>` + toe(755, 290, (ta - 5.65) / 0.45, { n: 12, r: 170, d: 60, w: 17, mau: '#f2b632' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 疗: uống thuốc, tiêm, ngủ, hết xanh, bật dậy ================= */
  NHAN_VAT.yta46 = { ...NHAN_VAT.yta, mon: (...a) => NHAN_VAT.yta.mon(...a).filter((q) => q.lop !== 'cam') }
  const XANHBENH = '#5d9b4a'
  CANH.疗 = {
    lon: 3.6, dat: 906, D: 8.2,
    vai: {
      bn: { ai: 'muctinh', x: 446, y: 850, lon: 1.05, them: ['aobn46', 'mieng 0 meo 0.6 ha 1.35 meo 1.75 rang 2.4 meo 2.8 ngang 4.4 cuoito 5.6 ha 6.6 cuoito 8.2'] },
      yt: { ai: 'yta46', x: 846, y: 906, lon: 0.8, them: ['mieng -52:0.9 0 cuoi 4.4 cuoito 8.2'] },
    },
    dien: [],
    /** Mức xanh: 1 xanh lè, 0 hết. */
    xanh(ta) { return moc(ta, [[0, 1], [0.95, 1], [1.2, 0.93], [1.95, 0.93], [2.2, 0.86], [2.9, 0.86], [3.9, 0.8], [4.3, 0.8], [4.6, 0]])[0] },
    sua(the, ta, vai) {
      const p = the.bn, m = vai.bn.m, c = the.yt
      const dung = muot((ta - 5.0) / 0.35)
      m.y = tron(850, 796, dung) - 90 * S(dung * PI)
      p.gx = ta < 2.4 ? 0.7 : ta < 4.4 ? 0 : ta > 5.6 ? 0.8 : 0
      if (ta < 0.6) { p.mat = 'buon'; p.rot += 6; p.q += 0.06 }
      else if (ta < 1.75) p.mat = ta < 1.3 ? 'chat' : 'buon'
      else if (ta < 2.4) { p.mat = 'chat'; p.dx += (5 * S(ta * 40)) / m.s }
      else if (ta < 2.8) p.mat = 'buon'
      else if (ta < 4.4) { p.mat = 'ngu'; p.rot += 9; p.q += 0.03 * S(ta * 3) }
      else if (ta < 5.0) p.mat = 'long'
      else { p.mat = 'vui'; p.dy -= 20 * Math.abs(S((ta - 5.35) * 6)) * khoang(ta, 5.35, 6.3, 0.15) }
      if (ta > 5.0 && ta < 5.6) for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 50, -112], khoang(ta, 5.0, 5.6, 0.18), { k: 0.8 })
      if (ta > 5.6) buong(p, 'T', [-52, -64 + 6 * S(ta * 7)], len(ta, 5.6, 0.25), { k: 0.8 })
      if (ta > 5.9) anTay(p, 'P')
      // Y tá.
      c.gx = -0.9
      if ((ta > 0.45 && ta < 2.6) || ta > 5.9) anTay(c, 'T')
      if (ta > 4.5) c.mat = 'vui'
      if (ta > 6.1) buong(c, 'P', [52, -82 + 8 * S(ta * 9)], len(ta, 6.1, 0.25), { k: 0.8 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.bn.m, mc = x.vai.yt.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.bn, c = the.yt, xanh = this.xanh(ta)
        m.g.style.setProperty('--muc', pha('#1d1a16', XANHBENH, xanh * muot((h - 0.6) / 0.4)))
        let s = nen('#fbe4bd') + gach(906, '#cfa674', '#a67f52')
        // Cửa sổ: trăng đi ngang lúc ngủ.
        const dem = khoang(ta, 2.7, 4.3, 0.25), troi = kep((ta - 2.8) / 1.4)
        s += hop(580, 96, 900, 330, 18, pha('#bfe0f4', '#2f3a63', dem), 'stroke="#fffdf6" stroke-width="16"')
        if (dem > 0.3) s += cham(f(630 + 220 * troi), f(230 - 70 * S(troi * PI)), 36, '#f7e2a4') + cham(f(646 + 220 * troi), f(218 - 70 * S(troi * PI)), 30, pha('#bfe0f4', '#2f3a63', dem)) + [[640, 140], [780, 260], [860, 160], [710, 130]].map(([X, Y]) => cham(X, Y, 6, '#fffdf6')).join('')
        else s += cham(820, 170, 36, '#f2b632') + cham(650, 260, 30, '#fffdf6') + cham(686, 266, 24, '#fffdf6')
        s += net('M740 96v234M580 214h320', '#fffdf6', 10)
        // Nhiệt kế to: thước đo cơn bệnh.
        const muc = moc(ta, [[0, 0.9], [0.95, 0.9], [1.25, 0.72], [1.95, 0.72], [2.25, 0.55], [2.9, 0.55], [3.9, 0.3], [4.3, 0.3], [4.6, 0.16]])[0], mauT = muc > 0.4 ? '#d23c2c' : '#3f9a52'
        s += hop(100, 130, 172, 760, 36, '#fffdf6', 'stroke="#8f9592" stroke-width="10"') + hop(116, f(730 - 560 * muc), 156, 770, 18, mauT) + cham(136, 790, 66, mauT, 'stroke="#fffdf6" stroke-width="12"') + cham(114, 768, 14, '#fffdf6', 'opacity=".6"')
        for (let i = 0; i < 9; i++) s += net(`M180 ${200 + i * 62}h${i % 2 ? 18 : 32}`, '#8f9592', 8)
        // Giường.
        s += hop(232, 560, 274, 930, 18, '#8d5a2e', VN) + hop(664, 740, 702, 930, 16, '#8d5a2e', VN) + hop(252, 796, 684, 868, 18, '#fffdf6', VN) + hop(262, 866, 674, 896, 8, '#a8703c')
        if (ta < 5.1) s += E(360, 700, 96, 68, '#fffdf6', 'stroke="#c4bba6" stroke-width="7" transform="rotate(-14 360 700)"')
        sau(mo(h, s))
        let o = ''
        // Chăn: đang đắp, rồi tung ra cuối giường.
        const tung = kep((ta - 5.05) / 0.55)
        const chan = mien('M-206-72Q-110-96 0-82Q110-98 206-70V72Q0 92-206 72Z', '#7fb9a8', VN) + net('M-196-36Q0-56 196-32', '#fffdf6', 14) + [-120, 0, 120].map((X) => cham(X, 24, 10, '#fbe3a0')).join('')
        if (tung <= 0) o += G(466, 830, 0, 1, chan)
        else if (tung < 1) o += G(tron(466, -300, muot(tung)), 830 + 60 * tung, -34 * muot(tung), tron(1, 0.75, tung), chan)
        const A = goVai(mc, c, 'T', 22, -30)
        const [mx, my] = m.raSan(p, [0, -43])
        // Uống thuốc.
        const uong = khoang(ta, 0.55, 1.45, 0.2)
        if (uong > 0.02) {
          const X = tron(690, mx + 26, uong), Y = tron(760, my + 6, uong)
          o += vuon(A, [X + 92, Y + 30], -20, 70, uong) + G(X, Y, 12, 1, net('M18 2L104 28', '#c9ccd0', 15) + E(0, 0, 30, 18, '#c9ccd0', 'stroke="#fffdf6" stroke-width="5"') + E(0, -3, 20, 10, '#e0563f')) + cuon(X + 88, Y + 27, 14, 17, 1)
          o += toe(mx, my - 4, (ta - 1.0) / 0.4, { n: 6, r: 66, d: 34, w: 11, mau: '#f2b632', g0: -50, g1: 50 })
        }
        // Tiêm.
        const tiem = khoang(ta, 1.6, 2.55, 0.2)
        if (tiem > 0.02) {
          const [bx, by] = m.raSan(p, [30, -24]), X = tron(740, bx + 4, tiem) - 12 * xung(ta, 1.85, 2.3), Y = tron(800, by, tiem)
          o += vuon(A, [X + 130, Y + 14], 0, 66, tiem) + net(`M${f(X - 12)} ${f(Y)}H${f(X + 34)}`, '#8f9592', 7) + hop(X + 30, Y - 24, X + 118, Y + 24, 8, '#e3f3fb', 'stroke="#3f7fb4" stroke-width="6"') + hop(X + 34, Y - 18, X + 34 + 62 * (1 - muot((ta - 1.9) / 0.4)), Y + 18, 4, '#7cc0e4') + net(`M${f(X + 118 + 22 * muot((ta - 1.9) / 0.4))} ${f(Y - 26)}v52M${f(X + 118)} ${f(Y)}h${f(22 * muot((ta - 1.9) / 0.4))}`, '#3f7fb4', 12) + cuon(X + 112, Y + 18, 14, 17, 1)
          o += toe(bx - 6, by, (ta - 1.9) / 0.35, { n: 7, r: 30, d: 34, w: 11, mau: M.son, g0: -80, g1: 80 })
        }
        // Ngủ.
        if (ta > 2.9 && ta < 4.35) for (let i = 0; i < 3; i++) { const u = (ta * 0.8 + i / 3) % 1; o += mo(Math.min(1, u * 5, (1 - u) * 2.5), so(590 + 80 * u + 10 * S(u * 6), 540 - 150 * u, 'z', 46 + 40 * u, '#8d5a2e')) }
        // Khỏi: lấp lánh.
        o += toe(446, 660, (ta - 4.5) / 0.5, { n: 12, r: 170, d: 70, w: 17, mau: '#f2b632' })
        if (ta > 4.5) for (const [X, Y, r] of [[252, 420, 30], [650, 400, 26], [300, 300, 20], [590, 480, 18]]) o += G(X, Y, 0, Math.abs(S(ta * 4 + X)), mien(`M0 ${-r}Q0 0 ${r} 0Q0 0 0 ${r}Q0 0 ${-r} 0Q0 0 0 ${-r}Z`, '#f2b632'))
        // Đập tua với y tá.
        if (ta > 5.9) {
          const k = len(ta, 5.9, 0.25), X = 662, Y = 556 + 26 * (1 - xung(ta, 6.1, 6.4))
          o += tua([goVai(m, p, 'P'), [612, 690], [X - 4, 640], [X - 8, Y]], k, [17, 13], 0.25, pha('#1d1a16', XANHBENH, xanh))
          o += tua([A, [700, 760], [X + 36, 660], [X + 16, Y - 2]], k, [14, 11], 0.3)
          o += toe(X + 4, Y - 14, (ta - 6.15) / 0.45, { n: 9, r: 34, d: 60, w: 14, mau: '#f2b632' })
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 竞: hai con thi leo cột, vượt qua vượt lại, chạm đỉnh cùng lúc ================= */
  const DUA = [[[0, 0], [0.4, 0], [0.8, 0.22], [1.9, 0.22], [2.2, 0.48], [3.3, 0.48], [3.6, 0.73], [4.6, 0.73], [4.85, 0.91], [5.3, 0.91], [5.6, 1]], [[0, 0], [1.3, 0], [1.65, 0.35], [2.65, 0.35], [2.95, 0.61], [3.95, 0.61], [4.2, 0.83], [5.3, 0.83], [5.6, 1]]]
  CANH.竞 = {
    lon: 3.5, dat: 916, D: 8,
    vai: {
      a: { ai: 'muctinh', x: 232, lon: 0.92, them: ['aomau cam', 'mieng 0 cuoi 0.4 rang 1.65 o 2.2 rang 2.95 o 3.6 rang 4.2 o 4.85 rang 5.65 cuoito 8', 'mohoi 1.2 5.6 ban'] },
      b: { ai: 'muctinh', x: 792, lon: 0.92, them: ['aomau lam', 'mieng 0 cuoi 0.8 o 1.3 rang 2.2 o 2.65 rang 3.6 o 3.95 rang 4.85 o 5.3 rang 5.65 cuoito 8', 'mohoi 1.4 5.6 ban'] },
    },
    dien: [],
    cao(ta, i) { return moc(ta, DUA[i])[0] },
    sua(the, ta, vai) {
      for (const [i, ten, s] of [[0, 'a', 1], [1, 'b', -1]]) {
        const p = the[ten], m = vai[ten].m, cao = this.cao(ta, i), leo = Math.min(1, Math.abs(this.cao(ta + 0.05, i) - this.cao(ta - 0.05, i)) * 8), hon = cao - this.cao(ta, 1 - i)
        m.y = 916 - 420 * cao; p.dat = 1 - kep(cao * 12)
        p.q -= 0.08 * leo; p.rot += s * 3 * S(ta * 9 + i * 2) * khoang(ta, 0.4, 5.6, 0.3)
        p.chan = (j, [x, y]) => [x + s * 6, y + 4 * S(ta * 22 + j * 2) * leo]
        p.gx = leo > 0.3 ? 0 : s * 0.9; p.gy = leo > 0.3 ? -0.8 : hon < 0 ? -0.5 : 0.4
        if (ta > 0.4 && ta < 5.6) p.mat = leo > 0.2 ? 'chat' : hon < -0.05 ? 'tron' : hon > 0.05 ? 'vui' : null
        if (ta >= 5.6) { p.mat = ta < 6.2 ? 'sao' : 'vui'; p.gx = s * 0.9; p.gy = 0 }
        const trong = s > 0 ? 'P' : 'T', ngoai = s > 0 ? 'T' : 'P'
        anTay(p, trong)
        const gio = len(ta, 6.2, 0.3)
        buong(p, ngoai, [-s * (52 - 6 * gio), tron(-40 - 30 * S(ta * 10 + i * PI) * khoang(ta, 0.4, 5.6, 0.2), -104 + 8 * S(ta * 8), gio)], 1, { k: 0.8 })
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), ma = x.vai.a.m, mb = x.vai.b.m
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#ffe28f')
        for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2 + ta * 0.12; s += mien(`M512 420L${f(512 + C(a) * 900)} ${f(420 + S(a) * 900)}L${f(512 + C(a + 0.25) * 900)} ${f(420 + S(a + 0.25) * 900)}Z`, '#ffd56a') }
        s += gach(916, '#8fc46c', '#6c9f50')
        // Hai cột gỗ, cờ trên đỉnh.
        const den = muot((ta - 5.55) / 0.2)
        for (const [X, sg, mau] of [[330, -1, '#ee8434'], [694, 1, '#3f8fb4']]) {
          s += hop(X - 20, 96, X + 20, 930, 14, '#a8703c', VN) + net(`M${X - 8} 180v80M${X + 6} 420v90M${X - 6} 660v70`, '#8d5a2e', 7) + cham(X, 88, 26, '#f2b632', VN)
          const w = 8 * S(ta * 5 + X) * (1 + den)
          s += mien(`M${X - sg * 16} 104Q${X - sg * 70} ${f(96 + w)} ${X - sg * 138} ${f(130 + w)}Q${X - sg * 70} ${f(140 - w)} ${X - sg * 16} 168Z`, mau, 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"')
        }
        sau(mo(h, s))
        let o = ''
        for (const [ten, i, sg, m, X] of [['a', 0, 1, ma, 330], ['b', 1, -1, mb, 694]]) {
          const p = the[ten], A = goVai(m, p, sg > 0 ? 'P' : 'T'), leo = this.cao(ta + 0.12, i) - this.cao(ta, i), Y = m.y - 300 - 260 * leo
          const Yt = ta >= 5.6 ? 128 : Math.max(128, Y)
          o += tua([A, [A[0] + sg * 46, tron(A[1], Yt, 0.3)], [X + sg * 12, tron(A[1], Yt, 0.72)], [X - sg * 6, Yt]], len(ta, 0, 0.35), [15, 12], 0.25) + cuon(X, Yt, 19, 21, sg)
          const lenh = this.cao(ta - 0.05, i); if (this.cao(ta + 0.05, i) - lenh > 0.03) o += net(`M${f(m.x - 44)} ${f(m.y + 20)}v${54}M${f(m.x)} ${f(m.y + 34)}v${70}M${f(m.x + 44)} ${f(m.y + 20)}v${54}`, '#fffdf6', 12)
        }
        // Tia mắt gườm nhau.
        const [a, b] = [ma.raSan(the.a, [34, -54]), mb.raSan(the.b, [-34, -54])]
        const gom = [1.0, 1.85, 2.45, 3.15, 3.75, 4.4, 5.05].reduce((k, t) => Math.max(k, khoang(ta, t, t + 0.3, 0.08)), 0)
        if (gom > 0.05) { const n = 8; let d = `M${f(a[0] + 8)} ${f(a[1])}`; for (let i = 1; i < n; i++) d += `L${f(tron(a[0] + 8, b[0] - 8, i / n))} ${f(tron(a[1], b[1], i / n) + (i % 2 ? -20 : 20))}`; o += mo(gom, net(`${d}L${f(b[0] - 8)} ${f(b[1])}`, '#fffdf6', 19) + net(`${d}L${f(b[0] - 8)} ${f(b[1])}`, M.son, 10)) }
        for (const [X, sg] of [[330, -1], [694, 1]]) o += toe(X, 100, (ta - 5.6) / 0.5, { n: 12, r: 36, d: 44, w: 14, mau: '#fffdf6' })
        if (ta > 6.4) for (let i = 0; i < 3; i++) { const u = (ta * 0.6 + i / 3) % 1; o += mo(Math.min(1, u * 5, (1 - u) * 3), G(512 + 60 * S(u * 6 + i), 420 - 200 * u, 0, 0.9, timVe('#e2554a'))) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 征: vua dẫn quân qua đồng cỏ, sa mạc, núi tuyết ================= */
  NHAN_VAT.vua46 = { ...NHAN_VAT.vua, mon: (...a) => NHAN_VAT.vua.mon(...a).filter((q) => q.lop !== 'cam') }
  DO_THEM.non46 = () => [
    { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-40, '#5b7f9a') + mien('M-70-20Q0-12 70-20V-13Q0-5-70-13Z', '#8d5a2e') },
    { lop: 'truoc', thu: 2, goc: [0, -84], vien: 1, ve: mien('M-33-84C-36-112-20-131 0-132C20-132 36-112 33-84Z', '#9aa3ab') + mien('M-42-82Q0-94 42-82L40-76Q0-86-40-76Z', '#6f7a80') + mien('M-4-132C-6-150 12-160 26-150C14-148 8-142 6-132Z', '#d23c2c') },
  ]
  CANH.征 = {
    lon: 3.6, dat: 884, D: 8.8,
    vai: {
      l1: { ai: 'muctinh', x: 578, lon: 0.44, them: ['non46'] },
      l2: { ai: 'muctinh', x: 696, lon: 0.44, them: ['non46'] },
      l3: { ai: 'muctinh', x: 814, lon: 0.44, them: ['non46'] },
      l4: { ai: 'muctinh', x: 932, lon: 0.44, them: ['non46'] },
      ngua: { ai: 'conngua', x: 262, lon: 0.98 },
      vua: { ai: 'vua46', x: 382, y: 690, lon: 0.62, them: ['mieng -56:1 0 cuoi 2.9 ngang 4.0 cuoi 4.8 rang 6.6 cuoito 8.8'] },
    },
    dien: [],
    /** Mức đang đi: 1 đi, 0 đứng. */
    di(ta) { return 1 - muot((ta - 6.3) / 0.35) },
    sua(the, ta, vai) {
      const di = this.di(ta), a = ta * 11
      DO_CANH.cuDong(vai.ngua, { chan: { pha: a, A: 9 * di, L: 9 * di } })
      the.ngua.dy -= 6 * Math.abs(S(a / 2)) * di
      the.ngua.gx = -0.8
      for (const [i, ten] of [[0, 'l1'], [1, 'l2'], [2, 'l3'], [3, 'l4']]) {
        const p = the[ten]
        p.dy -= 16 * Math.abs(S(ta * 6 + i * 1.6)) * di; p.rot += 4 * S(ta * 6 + i * 1.6) * di; p.gx = -0.8
        if (di > 0.05) p.chan = (j, [x, y]) => { const q = ta * 12 + j * 2.1 + i; return [x + 7 * C(q) * di, y - Math.max(0, S(q)) * 9 * di] }
        if (ta > 2.7 && ta < 4.7) p.mat = 'chat'
        if (ta > 6.9) { p.mat = 'vui'; p.dy -= 18 * Math.abs(S(ta * 7 + i)) }
      }
      const v = the.vua, m = vai.vua.m
      m.y = 690 - 6 * Math.abs(S(a / 2)) * 3 * di
      v.gx = ta < 6.6 ? -0.8 : 0
      if (ta > 2.9 && ta < 4.0) v.mat = 'chat'
      if (ta > 6.7) v.mat = 'vui'
      buong(v, 'T', [-40, -22], 1, { k: 0.8 })
      if (ta > 6.0) anTay(v, 'P')
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mv = x.vai.vua.m, mn = x.vai.ngua.m, ID = 'o46zz' + Math.random().toString(36).slice(2, 7)
      return (ta, the, { hien }) => {
        const h = kep(hien), di = this.di(ta), off = 170 * Math.min(ta, 6.3) + 30 * muot((ta - 6.3) / 0.35)
        const cuon46 = (base, n = 1) => (((base + off) % 1300) + 1300) % 1300 - 140
        const co = () => nen('#bfe3f5') + cham(820, 300, 56, '#fffdf6') + cham(880, 310, 42, '#fffdf6') + gach(884, '#8fc46c', '#6c9f50') + [0, 330, 660, 990].map((b, i) => { const X = cuon46(b); return net(`M${f(X)} 884V760`, '#8d5a2e', 22) + cham(f(X), 724 - (i % 2) * 24, 82, '#6c9f56') }).join('') + [120, 420, 720, 1020].map((b) => { const X = cuon46(b); return net(`M${f(X)} 940l-12-28M${f(X + 16)} 940v-34M${f(X + 30)} 940l12-28`, '#6c9f50', 9) }).join('')
        const cat = () => nen('#ffdc98') + cham(800, 320, 96, '#f5883c') + mien(`M-20 884Q200 ${f(760)} 480 884Q760 780 1044 884Z`, '#eec476') + gach(884, '#dfa955', '#bd8a3a') + [60, 500, 940].map((b, i) => { const X = cuon46(b); return net(`M${f(X)} 890V${690 + i * 14}M${f(X)} 800H${f(X - 50)}V740M${f(X)} 768H${f(X + 50)}V712`, '#4f8a52', 36) }).join('')
        const tuyet = () => { let s = nen('#b9cde8'); for (const [b, H] of [[0, 420], [360, 500], [760, 380]]) { const X = cuon46(b); s += mien(`M${f(X - 250)} 884L${f(X)} ${884 - H}L${f(X + 250)} 884Z`, '#7b93bd') + mien(`M${f(X - 88)} ${f(884 - H + 148)}L${f(X)} ${884 - H}L${f(X + 88)} ${f(884 - H + 148)}L${f(X + 40)} ${f(884 - H + 122)}L${f(X)} ${f(884 - H + 160)}L${f(X - 42)} ${f(884 - H + 120)}Z`, '#fffdf6') } s += gach(884, '#f4f8ff', '#c7d8ee'); for (let i = 0; i < 34; i++) { const u = (ta * 0.6 + i * 0.173) % 1; s += cham(f(((i * 131) % 1100) - 40 + 120 * u + off * 0.15 % 60), f(200 + 760 * u), 7 + (i % 3) * 3, '#fffdf6') } for (let i = 0; i < 4; i++) { const u = (ta * 0.8 + i * 0.27) % 1, X = -260 + 1300 * u, Y = 290 + i * 100; s += mo(Math.min(1, u * 4, (1 - u) * 4), net(`M${f(X)} ${Y}q70-26 150 0t120-8q34-30 2-40`, '#fffdf6', 11)) } return s }
        let s = co()
        const c1 = muot((ta - 2.45) / 0.5), c2 = muot((ta - 4.6) / 0.5)
        if (c1 > 0) s += `<clipPath id="${ID}1"><rect x="-20" y="0" width="${f(1064 * c1)}" height="1044"/></clipPath><g clip-path="url(#${ID}1)">${cat()}</g>` + (c1 < 1 ? net(`M${f(1064 * c1 - 20)} 0V1024`, '#fffdf6', 14) : '')
        if (c2 > 0) s += `<clipPath id="${ID}2"><rect x="-20" y="0" width="${f(1064 * c2)}" height="1044"/></clipPath><g clip-path="url(#${ID}2)">${tuyet()}</g>` + (c2 < 1 ? net(`M${f(1064 * c2 - 20)} 0V1024`, '#fffdf6', 14) : '')
        // Dải bản đồ: đường đỏ dài dần qua ba vùng.
        s += hop(72, 40, 952, 214, 24, '#f6e7c3', 'stroke="#a8741c" stroke-width="10"') + net('M365 52V202M659 52V202', '#d9bd83', 8)
        s += net('M214 120v-34', '#8d5a2e', 12) + cham(214, 80, 30, '#6c9f56') + net('M512 122V62M512 98h-22V76M512 88h22V66', '#4f8a52', 14) + mien('M760 122L810 56L860 122Z', '#7b93bd') + mien('M794 78L810 56L826 78L810 72Z', '#fffdf6')
        const den = kep(ta / 6.5), Xd = 120 + 690 * den, duong = (u) => [120 + 690 * u, 170 + 14 * S(u * 14)]
        for (let u = 0; u < den - 0.012; u += 0.055) { const a = duong(u), b = duong(Math.min(den, u + 0.032)); s += net(`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`, '#c93a2e', 14) }
        const [dx, dy] = duong(den)
        s += cham(f(dx), f(dy), 17, '#c93a2e', 'stroke="#fffdf6" stroke-width="6"')
        if (ta > 6.9) s += G(dx + 4, dy, 0, nay((ta - 6.9) / 0.3), net('M0 0V-70', '#8d5a2e', 8) + mien('M4-70L52-56L4-40Z', '#c93a2e'))
        // Đống tuyết và lá cờ cắm trên đỉnh (nằm sau người, chỉ tua vua ở trước).
        const dong = muot((ta - 6.0) / 0.4), cam = muot((ta - 6.55) / 0.25), day = tron(736, 872, cam), dinh = day - 470, w = 10 * S(ta * 7)
        if (dong > 0.01) s += G(506, 920, 0, 1, mien('M-88 0Q-48-92 0-100Q48-92 88 0Z', '#fffdf6', 'stroke="#c7d8ee" stroke-width="8"'), dong)
        if (ta > 6.1) {
          s += net(`M504 ${f(day)}V${f(dinh)}`, '#fffdf6', 24) + net(`M504 ${f(day)}V${f(dinh)}`, '#8d5a2e', 14) + mien(`M510 ${f(dinh)}Q586 ${f(dinh - 14 + w)} 676 ${f(dinh + 18 + w)}Q586 ${f(dinh + 40 - w)} 510 ${f(dinh + 96)}Z`, '#d23c2c', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + cham(504, f(dinh - 8), 13, '#f2b632')
          if (dong > 0.01) s += G(506, 920, 0, 1, mien('M-66 0Q-28-50 6-48Q42-46 66 0Z', '#fffdf6'), dong)
        }
        sau(mo(h, s))
        let o = ''
        if (ta > 6.1) {
          const Y = dinh + 196
          o += tua([goVai(mv, the.vua, 'P', 22, -38), [456, mv.y - 66], [478, Y + 30], [506, Y]], len(ta, 6.1, 0.25), [13, 10], 0.25) + cuon(504, Y, 16, 18, 1)
          o += toe(504, 868, (ta - 6.75) / 0.4, { n: 7, r: 56, d: 70, w: 16, mau: '#c7d8ee', g0: 180, g1: 285 })
        }
        // Thở khói.
        if (ta > 4.9) for (let i = 0; i < 2; i++) { const u = (ta * 0.9 + i / 2) % 1; const [nx, ny] = mn.raSan(the.ngua, [-50, -68]), [vx, vy] = mv.raSan(the.vua, [-26, -54]); o += mo(1 - u, cham(f(nx - 50 * u), f(ny - 20 * u), 12 + 20 * u, '#fffdf6') + cham(f(vx - 40 * u), f(vy - 26 * u), 8 + 14 * u, '#fffdf6')) }
        // Bụi chân.
        if (di > 0.5) for (let i = 0; i < 4; i++) { const u = (ta * 1.7 + i / 4) % 1; o += mo((1 - u) * 0.8, cham(f(300 + i * 190 + 80 * u), f(892 - 26 * u), 8 + 16 * u, ta > 4.9 ? '#e3ecf8' : ta > 2.75 ? '#c9a060' : '#c7d9a8')) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 阵: trống đánh, quân rời rạc xếp thành đội hình ================= */
  DO_THEM.mu46 = () => [{ lop: 'truoc', thu: 1, goc: [0, -100], vien: 1, ve: mien('M-30-94C-30-124-14-134 0-134C16-134 31-124 30-94Q0-104-30-94Z', '#d23c2c') + mien('M-32-96Q0-108 32-96L32-90Q0-100-32-90Z', '#f2b632') + cham(0, -136, 7, '#f2b632') }]
  /* Mỗi quân: [chỗ đứng lộn xộn, chỗ trong mũi nhọn, góc trên vòng tròn (độ), hàng chạy]. */
  const QUAN = [
    [[520, 352], [512, 372], -90, 0], [[306, 436], [414, 446], -120, 0], [[758, 440], [610, 446], -60, 0], [[130, 560], [316, 520], -150, 0], [[900, 590], [708, 520], -30, 0],
    [[424, 690], [218, 594], 180, 1], [[642, 700], [806, 594], 0, 1], [[282, 780], [120, 668], 150, 1], [[776, 790], [904, 668], 30, 1],
    [[574, 744], [512, 534], 120, 2], [[420, 888], [512, 690], 90, 2], [[900, 884], [512, 846], 60, 2],
  ]
  const TUNG = [1.6, 2.2, 2.8, 4.2, 5.4]
  CANH.阵 = {
    lon: 3.5, dat: 884, D: 8,
    vai: Object.fromEntries(QUAN.map(([[x, y]], i) => ['q' + i, { ai: 'muctinh', x, y, lon: 0.39, them: ['mu46'] }])),
    dien: [],
    /** Chỗ quân thứ i ở giây ta: [x, y, đang chạy]. */
    cho(ta, i) {
      const [[x0, y0], [ax, ay], g, hang] = QUAN[i], vx = 560 + 340 * C((g * PI) / 180), vy = 590 + 256 * S((g * PI) / 180), t = TUNG[hang]
      const u = muot((ta - t) / 0.45), v = muot((ta - 4.2) / 0.5), w = muot((ta - 5.4) / 0.45), tien = 56 * muot((ta - 6.0) / 1.6)
      let X = tron(x0 + 14 * S(ta * 3 + i * 2) * (1 - muot((ta - t + 0.2) / 0.2)), ax, u), Y = tron(y0 + 8 * S(ta * 4 + i) * (1 - muot((ta - t + 0.2) / 0.2)), ay, u)
      X = tron(tron(X, vx, v), ax, w); Y = tron(tron(Y, vy, v), ay, w) - tien
      return [X, Y, Math.max(u * (1 - u), v * (1 - v), w * (1 - w)) * 4]
    },
    sua(the, ta, vai) {
      QUAN.forEach(([, , , hang], i) => {
        const p = the['q' + i], m = vai['q' + i].m, [X, Y, chay] = this.cho(ta, i), vao = ta > TUNG[hang] + 0.45
        m.x = X; m.y = Y
        const tung = TUNG.reduce((a, t) => a + xung(ta, t, t + 0.22), 0), lon46 = !vao && chay < 0.1
        p.dy -= (16 * Math.abs(S(ta * 16 + i)) * chay + 8 * tung) + (ta > 6.0 ? 9 * Math.abs(S(ta * 9 + (i % 2) * PI / 2)) : 0)
        p.rot += 9 * S(ta * 14 + i) * chay + (lon46 ? 7 * S(ta * 3 + i * 1.7) : 0)
        if (lon46) { p.gx = S(ta * 2.2 + i * 2); p.gy = S(ta * 1.7 + i) * 0.6; p.mat = i % 3 === 0 ? 'xoay' : i % 3 === 1 ? 'tron' : null }
        else if (vao && chay < 0.1) p.mat = ta > 3.25 && ta < 4.1 ? 'vui' : null
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#dcb678') + mien('M40 252H984L1044 1044H-20Z', '#e9c98e')
        for (let i = 0; i <= 8; i++) s += net(`M${40 + i * 118} 252L${f(-20 + i * 133)} 1044`, '#d9b577', 6)
        for (const Y of [252, 380, 540, 740, 990]) s += net(`M-20 ${Y}H1044`, '#d9b577', 6)
        s += hop(-20, -20, 1044, 214, 0, '#bfe3f5')
        for (let i = 0; i < 17; i++) s += hop(i * 62 - 6, 150, i * 62 + 40, 252, 8, '#a8693c', 'stroke="#8d5630" stroke-width="5"')
        // Viền đội hình nháy đỏ.
        const tien = 56 * muot((ta - 6.0) / 1.6)
        const muiVien = Math.max(khoang(ta, 3.25, 4.1, 0.1), len(ta, 5.95, 0.1)), tronVien = khoang(ta, 4.7, 5.35, 0.1), nhay = (ta * 3) % 1 < 0.65 ? 1 : 0.35
        if (muiVien > 0.01) s += mo(muiVien * nhay, `<path transform="translate(0 ${f(-tien)})" d="M512 190L962 600V700H806L602 540V876H422V540L218 700H62V600Z" fill="#f7d9a0" stroke="#c93a2e" stroke-width="15" stroke-linejoin="round" stroke-dasharray="44 26"/>`)
        if (tronVien > 0.01) s += mo(tronVien * nhay, '<ellipse cx="560" cy="540" rx="420" ry="330" fill="none" stroke="#c93a2e" stroke-width="15" stroke-dasharray="44 26"/>')
        sau(mo(h, s))
        let o = ''
        // Trống to có mắt ở góc dưới.
        const danh = TUNG.reduce((a, t) => a + xung(ta, t - 0.02, t + 0.2), 0), nen46 = 1 - 0.08 * danh
        let tr = hop(-108, -130, 108, 0, 40, '#c93a2e', 'stroke="#fffdf6" stroke-width="9"') + net('M-106-96L-70-26L-34-96L2-26L38-96L74-26L106-96', '#f2b632', 9) + E(0, -130, 110, 34, '#f4e0b8', 'stroke="#8d5a2e" stroke-width="10"')
        for (const X of [-34, 34]) tr += cham(X, -62, 25, '#fffdf6', 'stroke="#8c2a22" stroke-width="5"') + (danh > 0.3 ? net(`M${X - 14} -58q14-20 28 0`, '#1d1a16', 8) : cham(X + 5, -62, 11, '#1d1a16'))
        tr += net('M-18-24Q0-10 18-24', '#fffdf6', 8)
        o += G(144, 968, 0, 1, tr, nen46)
        for (const sg of [-1, 1]) { const g0 = sg * (48 - 58 * Math.min(1, TUNG.reduce((a, t) => a + khoang(ta, t - 0.08, t + 0.14, 0.08) * (1), 0))); o += G(144 + sg * 70, 828, g0, 1, net(`M${sg * 36} -74L0 0`, '#8d5a2e', 17) + cham(0, 0, 19, '#fffdf6', 'stroke="#8d5a2e" stroke-width="6"')) }
        for (const t of TUNG) { const u = (ta - t) / 0.45; if (u > 0 && u < 1) for (const k of [0, 1]) o += mo(1 - u, `<ellipse cx="144" cy="838" rx="${f(130 + 130 * u + k * 46)}" ry="${f(56 + 100 * u + k * 34)}" fill="none" stroke="#fffdf6" stroke-width="10"/>`) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 武: ba thế quyền, chặt gãy ván, giấu chót tua sưng ================= */
  DO_THEM.gi46 = () => [
    { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-40, '#fffdf6') + vach('M-22-42L2-18M22-42L-6-16', '#cdc4ae', 3.4) + mien('M-70-21H70V-12H-70Z', '#1d1a16') + mien('M-7-24H7V-9H-7Z', '#1d1a16') + vach('M-4-12L-11 0M4-12L12 1', '#1d1a16', 6) },
    { lop: 'truoc', thu: 1, goc: [0, -84], vien: 1, ve: mien('M-33-80Q0-90 33-80L34-70Q0-80-34-70Z', '#d23c2c') + mien('M32-78L52-86L46-74L56-64L34-70Z', '#d23c2c') },
  ]
  const THE = [[0, -46, -18, 46, -18], [0.5, -16, -14, 16, -14], [1.0, -74, -76, 26, -14], [1.75, -78, -44, 78, -44], [2.5, -30, -138, 66, -16], [3.3, -46, -18, 46, -18], [3.7, -52, -40, 52, -40], [5.2, -16, -14, 16, -14]]
  CANH.武 = {
    lon: 4.0, dat: 884, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['gi46', 'mieng 0 cuoi 1.0 rang 1.5 ha 1.75 rang 2.25 ha 2.5 rang 3.0 ha 3.3 ngang 3.7 o 4.1 rang 4.4 ha 5.0 cuoito 5.9 o 6.2 rang 6.7 meo 7.3 cuoi 8', 'mohoi 6.2 7.8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc
      let i = 0; while (i < THE.length - 1 && THE[i + 1][0] <= ta) i++
      const a = THE[Math.max(0, i - 1)], b = THE[i], u = muot((ta - b[0]) / 0.16), v = (j) => tron(a[j], b[j], u)
      buong(p, 'T', [v(1), v(2)], 1, { k: 0.6 }); buong(p, 'P', [v(3), v(4)], 1, { k: 0.6 })
      p.chan = (j, [x, y]) => [x * (1 + 0.5 * khoang(ta, 1.0, 3.3, 0.2) + 0.35 * khoang(ta, 3.4, 5.2, 0.2)), y]
      p.q += 0.16 * khoang(ta, 0.5, 1.0, 0.18) + 0.14 * khoang(ta, 5.35, 5.9, 0.18) - 0.07 * khoang(ta, 3.7, 4.2, 0.2) + 0.12 * xung(ta, 4.4, 4.75)
      if ((ta > 0.55 && ta < 0.95) || (ta > 5.4 && ta < 5.85)) p.mat = 'ngu'
      if (ta >= 1.0 && ta < 3.3) p.mat = 'gian'
      if (ta >= 3.7 && ta < 4.15) p.mat = 'ngu'
      if (ta >= 4.15 && ta < 5.0) p.mat = 'gian'
      if (ta >= 5.0 && ta < 5.4) p.mat = 'vui'
      p.rot += 3 * S(ta * 30) * khoang(ta, 4.45, 4.8, 0.1)
      if (ta > 4.05 && ta < 5.05) anTay(p, 'P')
      if (ta >= 5.9) {
        const giau = muot((ta - 6.7) / 0.25)
        anTay(p, 'P'); p.mat = ta < 6.2 ? 'tron' : ta < 7.3 ? 'chat' : 'vui'; p.gx = ta < 6.2 ? 0.9 : 0; p.gy = ta < 6.2 ? 0.2 : 0
        p.dy -= 10 * Math.abs(S(ta * 16)) * khoang(ta, 6.2, 6.7, 0.1); p.rot -= 4 * giau
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#e4cfa0') + gach(884, '#b4793f', '#8a5728') + net('M-20 948H1044M200 884l-60 160M512 884v160M824 884l60 160', '#9c6632', 8)
        // Cửa tròn nhìn ra hoàng hôn và trúc.
        s += cham(512, 430, 300, '#f6a25a', 'stroke="#7a4326" stroke-width="30"') + cham(512, 500, 112, '#ffd56a') + mien('M230 530Q360 450 470 540Q600 470 800 540Q740 700 512 718Q300 712 230 530Z', '#c96a4a')
        for (const X of [70, 140, 890, 956]) { s += net(`M${X} 884V150`, '#5f8a4a', 26) + net(`M${X - 13} 340h26M${X - 13} 600h26`, '#43662f', 10) + mien(`M${X} 250q50-40 90-14q-44 30-90 14Z`, '#6c9f56') + mien(`M${X} 470q-54-34-92 0q48 28 92 0Z`, '#6c9f56') }
        // Vạch gió theo từng thế, và đường tua giấu ra sau.
        for (const [t, d] of [[1.0, 'M240 560Q190 470 250 380M270 590Q235 560 232 520'], [1.75, 'M190 640H120M200 700H140M834 640H904M824 700H884'], [2.5, 'M380 370Q430 290 520 300M800 830Q850 790 846 730']]) { const k = khoang(ta, t + 0.03, t + 0.5, 0.08); if (k > 0.01) s += mo(k, net(d, '#fffdf6', 16)) }
        const giau = muot((ta - 6.7) / 0.25)
        if (ta > 5.9 && giau > 0.3) { const A = goVai(m, p, 'P'); s += tua([A, [A[0] + 110, A[1] - 4], [A[0] + 112, A[1] - 86], [A[0] + 62, A[1] - 100]], 1, [18, 15], 0.25) + E(f(A[0] + 58), f(A[1] - 100), 28, 24, '#e0563f', 'stroke="#fffdf6" stroke-width="6"') }
        sau(mo(h, s))
        let o = ''
        // Ván kê trên hai chồng gạch.
        const len46 = muot((ta - 3.3) / 0.3), gay = muot((ta - 4.45) / 0.22)
        if (len46 > 0.01) {
          let g = ''
          for (const X of [250, 700]) for (let i = 0; i < 3; i++) g += hop(X, 854 - i * 34, X + 74, 884 - i * 34, 5, '#c8553d', 'stroke="#fffdf6" stroke-width="6"')
          const manh = (w) => hop(0, -15, w, 15, 6, '#d9a866', 'stroke="#fffdf6" stroke-width="7"') + net(`M20 -3H${f(w - 30)}M40 7H${f(w - 70)}`, '#b98a4c', 5)
          g += G(262, 772, 27 * gay, 1, manh(250)) + G(762, 772, -27 * gay, 1, `<g transform="scale(-1 1)">${manh(250)}</g>`)
          o += `<g transform="translate(0 ${f(200 * (1 - len46))})">${g}</g>`
        }
        // Tua chặt xuống.
        if (ta > 4.05 && ta < 5.05) {
          const A = goVai(m, p, 'P'), [tx, ty] = moc(ta, [[4.05, 700, 700], [4.3, 704, 470], [4.4, 704, 470], [4.47, 524, 762], [4.75, 524, 800], [5.05, 660, 720]])
          o += tua([A, [tron(A[0], tx, 0.3) + 110, tron(A[1], ty, 0.3)], [tron(A[0], tx, 0.75) + 70, tron(A[1], ty, 0.75) - 20], [tx, ty]], 1, [18, 14], 0.25)
          if (ta > 4.38 && ta < 4.62) o += net('M760 520Q790 640 640 740M720 500Q734 590 640 670', '#fffdf6', 15)
        }
        o += toe(512, 780, (ta - 4.46) / 0.4, { n: 9, r: 50, d: 120, w: 20, mau: '#fffdf6', g0: 5, g1: 175 })
        if (ta > 4.46 && ta < 5.4) { const u = (ta - 4.46) / 0.9; for (const [vx, vy, g] of [[-260, -250, -500], [240, -300, 620], [-130, -380, 380], [160, -180, -420]]) o += G(512 + Math.sign(vx) * 80 + vx * u, 786 + vy * 0.7 * u + 440 * u * u, g * u, 1 - u * 0.4, mien('M-30-8L28-12L14 12L-22 10Z', '#d9a866', 'stroke="#fffdf6" stroke-width="5"')) }
        // Chót tua sưng đỏ.
        if (ta > 5.9 && giau <= 0.3) {
          const A = goVai(m, p, 'P'), k = len(ta, 5.9, 0.25), sung = nay((ta - 6.15) / 0.3), X = 712 + 5 * S(ta * 40) * sung, Y = 660
          o += tua([A, [A[0] + 80, A[1] + 6], [X + 6, Y + 90], [X, Y]], k, [17, 13], 0.25)
          if (sung > 0.01) { const d = 1 + 0.16 * S(ta * 13); o += G(X, Y - 4, 0, sung * d, E(0, 0, 27, 36, '#e0563f', 'stroke="#fffdf6" stroke-width="6"')) + net(`M${f(X - 56)} ${f(Y - 46)}l-20-18M${f(X)} ${f(Y - 66)}v-30M${f(X + 56)} ${f(Y - 46)}l20-18`, M.son, 11) }
        }
        if (giau > 0.3) { const d = 14 * Math.abs(S(ta * 9)); o += net(`M${f(704 + d)} ${f(610 - d)}l26-22M${f(716 + d)} 648h34M${f(704 + d)} ${f(686 + d)}l26 20`, M.son, 12) }
        ve(mo(h, o))
      }
    },
  }
}
