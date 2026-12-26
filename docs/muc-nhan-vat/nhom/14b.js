/* Nhóm 14, phần sau: 玻 璃 塑 货 礼 奖.
   Dùng chung được: NHAN_VAT.hopqua, tamkinh, phale, xetai, thunghang, thungnho, cupvang; DO_CANH.hoaGiay (hoa giấy tung hoặc rơi). */
{
  const { goc, sao, tho } = DO_CANH, NGHE_DAM = '#c98a22', GO = '#a8703c', GO_DAM = '#7d4f28', GO_NHAT = '#d3a468'
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`, hop = (x0, y0, x1, y1, r, m, them = '') => mien(goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]]), m, them)
  /** xung: một nhịp lên rồi xuống. len: lên từ giây a. giu: lên ở a, xuống ở b. rung: rung tắt dần từ giây a. */
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), len = (t, a, d) => muot((t - a) / d), giu = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r), rung = (t, a, w = 20, k = 6) => (t < a ? 0 : Math.exp(-(t - a) * k) * S((t - a) * w)), vong = (v, n) => ((v % n) + n) % n
  /** Đưa bàn tay của một vai tới điểm trên sân. u: mức theo từ 0 tới 1. */
  const tayToi = (vai, the, ten, tay, P, u = 1, o = {}) => { if (u <= 0) return; const p = the[ten]; p.tay[tay] = { ...phaTay(p.tay[tay], { c: vai[ten].m.vaoRieng(p, P), k: 0.7, ...o }, u), nghi: u < 0.5 ? undefined : false } }
  /** Thân đổi hình theo giờ. */
  const doiThan = (m, d) => { if (m.dD !== d) m.than.setAttribute('d', (m.dD = d)) }
  /** Đồ cứng không phập phồng theo nhịp thở. */
  const nin = (m, p, ta, D) => { p.q += S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7) }
  /** Viền thân cân hai bên từ nửa phải (từ đỉnh xuống chân). */
  const canDoi = (P) => outline([...P, ...P.filter(([x]) => x > 0.5).reverse().map(([x, y, k]) => [-x, y, k])])

  Object.assign(DO_CANH, {
    /** Hoa giấy, trả về chuỗi SVG. kieu 'tung': phụt lên từ (x, y) lúc t0 rồi rơi. kieu 'roi': rơi lả tả từ trên xuống trong khoảng t0…t1. */
    hoaGiay(ta, { kieu = 'tung', x = 512, y = 560, t0 = 0, t1 = 4, n = 22, dat = 900 } = {}) {
      const mau = [M.nghe, M.trang, M.lam, M.luc, M.hongNhat, M.cam]; let d = ''
      for (let i = 0; i < n; i++) {
        const a0 = ((i * 0.618) % 1) * 2 - 1, a = kieu === 'tung' ? a0 + Math.sign(a0) * 0.32 : a0, b = (i * 0.755 + 0.2) % 1, u = ta - t0 - (kieu === 'tung' ? b * 0.12 : (i / n) * (t1 - t0 - 1.6)); if (u <= 0) continue
        const X = kieu === 'tung' ? x + a * 300 * (1 - Math.exp(-u * 2.6)) + S(u * 3 + i) * 16 : x + a * 440 + S(u * 2.6 + i) * 30, Y = kieu === 'tung' ? y - (300 + 190 * b) * (1 - Math.exp(-u * 4)) + 150 * Math.max(0, u - 0.25) : -20 + 300 * u
        const o = kep((dat - Y) / 60) * kep(u / 0.08) * (kieu === 'tung' ? 1 : kep((t1 - ta) / 0.4)); if (o <= 0) continue
        d += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(i * 47 + u * (120 + 90 * b))}) scale(1 ${f(C(u * 6 + i) * 10) / 10 || 0.1})" opacity="${f(o * 10) / 10}">${i % 3 ? mien('M-17-9L17-10L16 9L-16 10Z', mau[i % 6]) : cham(0, 0, 11, mau[i % 6])}</g>`
      }
      return d
    },
  })

  /* ================= 礼: hộp quà ================= */
  const HOP = [[57, -71, 1], [56, 0, 6], [-56, 0, 6], [-57, -71, 1]], hopMo = goc([[-57, -71, 3], [57, -71, 3], [56, 0, 6], [-56, 0, 6]])
  const hopDong = goc([[-64, -71, 4], [-64, -96, 5], [-13, -97, 3], [-38, -102, 9], [-39, -126, 13], [-12, -122, 9], [0, -113, 3], [12, -122, 9], [39, -126, 13], [38, -102, 9], [13, -97, 3], [64, -96, 5], [64, -71, 4], ...HOP])
  const hopNap = goc([[-64, -71, 4], [-64, -96, 5], [64, -96, 5], [64, -71, 4], ...HOP])
  const DO_NHAT = '#d95144', napHop = () => hop(-64, -13, 64, 12.5, 5, DO_NHAT) + mien('M-10-13H10V12.500H-10Z', M.nghe) + vach('M-60 12.500H60', '#a93327', 3), noQua = (z) => no(z, M.nghe, NGHE_DAM)
  const MO = 2.5, DONG = 7.1
  Object.assign(NHAN_VAT, {
    hopqua: vat('Hộp quà', 128, 128, hopDong, { x: 19, y: -35, to: 1.75 }, () => [
      { lop: 'than', thu: 0, goc: [0, -35], ve: mien('M-10-70H10V-0.500H-10Z', M.nghe) },
      { lop: 'than', thu: 1, goc: [0, -83], ve: `<g transform="translate(0 -83.500)">${napHop()}</g>`, sang: (t) => (t < MO || t > DONG ? 1 : 0) },
      { lop: 'than', thu: 2, goc: [0, -97], ve: `<g transform="translate(0 -111)">${noQua(1.75)}</g>`, sang: (t) => (t < MO || t > DONG + 0.3 ? 1 : 0) },
    ], { mau: { mau: M.son } }),
  })
  Object.assign(CANH, {
    礼: {
      lon: 4.3, dat: 906, D: 8.3, vai: { muc: { x: 446, rieng: 1, lon: 0.92 }, hop: { ai: 'hopqua', x: 446 } },
      dien: ['0.9 hop nhin trai', '1.35 hop nhin phai', '1.8 hop nhin len', '2.05 hop mat ngu 0.45', '2.5 hop mat tron 0.7', '2.55 hop nhin len', '2.75 muc mat vui 0.8', '3.15 muc vay P 4', '3.7 muc mat vui 1.4', '3.4 hop nhin ta', '3.5 hop mat vui 1.3', '5 hop nhin len', '5.5 muc nhin xuong', '5.75 muc mat vui 0.7', '5.8 hop mat vui 0.8', '6.2 muc nhin ta', '7 hop nhin ta', '7.45 hop mat vui 0.6'],
      len: (t) => nay((t - MO - 0.02) / 0.42) * (1 - muot((t - 6.5) / 0.32)),
      sua(the, ta, vai) {
        const h = the.hop, p = the.muc, s = vai.muc.m.s, k = this.len(ta), nghi = giu(ta, 1, 2.05, 0.2); h.nhinRot *= 0.4
        h.rot += S(ta * 21) * 2.6 * nghi * (0.45 + 0.55 * Math.abs(S((ta - 1) * 3.1))); h.q += 0.15 * giu(ta, 2.08, MO + 0.06, 0.16) - 0.1 * xung(ta, MO, MO + 0.3) + 0.07 * rung(ta, MO + 0.3) + 0.09 * rung(ta, 7.12, 22, 7)
        p.hien = k > 0.01 ? 0.58 + 0.42 * k : 0; p.dy = -(232 * k) / s; p.dat = 0; p.rot += 4 * S((ta - 3) * 2.3) * giu(ta, 3, 6.2); p.bong = 0
      },
      dung(x) {
        const giay = x.el(x.sau, 'g'), s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), h = x.vai.hop.m, m = x.vai.muc.m, D = 8.3
        s.innerHTML = mien('M-57-70L-47-85H47L57-70Z', '#7e241c')
        return (ta, the) => {
          const mo = ta > MO && ta < DONG; giay.innerHTML = DO_CANH.hoaGiay(ta, { x: 446, y: 560, t0: MO, n: 28 }); doiThan(h, mo ? hopMo : ta >= DONG && ta < DONG + 0.31 ? hopNap : hopDong); s.style.display = mo ? '' : 'none'; DO_CANH.theo(s, h, the.hop, ta, D); if (ta < MO || ta > DONG + 0.31) return void (g.innerHTML = '')
          // Nắp văng một vòng rồi tựa vào sườn hộp, lúc cuối bay ngược về.
          const u = kep((ta - MO) / 0.62) * (1 - muot((ta - 6.62) / 0.46)), nap = ta < DONG ? (() => { const [X, Y] = h.raSan(tho(h, the.hop, ta, D), [0, -83.5]), v = u * u * (3 - 2 * u), r = 77 * v + 9 * rung(ta, MO + 0.62, 18, 6); return `<g transform="translate(${f(tron(X, 446 + 89 * 4.3, v))} ${f(tron(Y, 906 - 66 * 4.3, v) - 300 * u * (1 - u))}) rotate(${f(r)}) scale(4.3)">${napHop()}</g>` })() : ''
          // Cái nơ rơi trúng đầu con mực, lúc đóng hộp thì nở lại trên nắp.
          const n = kep((ta - MO) / 0.72), v = muot(n), dau = m.raSan(tho(m, the.muc, ta, D), [1, -112]), xuong = ta > 6.9
          const nq = xuong ? (() => { const [X, Y] = h.raSan(tho(h, the.hop, ta, D), [0, -111]); return `<g transform="translate(${f(X)} ${f(Y)}) scale(${(4.3 * nay((ta - DONG) / 0.3)).toFixed(2)})">${noQua(1.75)}</g>` })() : the.muc.hien > 0.62 || ta < 4 ? `<g transform="translate(${f(tron(446, dau[0], v))} ${f(tron(430, dau[1], v) - 520 * n * (1 - n))}) rotate(${f(360 * v + the.muc.rot - 8 * v)}) scale(${(tron(4.3, 2.9, v) * (ta > 6 ? the.muc.hien : 1)).toFixed(2)})">${noQua(1.75)}</g>` : ''
          g.innerHTML = nap + nq
        }
      },
    },
  })

  /* ================= 玻: tấm kính ================= */
  const KINH = '#bfe0e6', KINH_DAM = '#86b3bf'
  Object.assign(NHAN_VAT, {
    tamkinh: vat('Tấm kính', 126, 150, goc([[-62, -150, 9], [62, -150.5, 9], [62.5, 0, 6], [-62, 0, 6]]), { x: 15, y: -126, to: 1.7 }, () => [
      { lop: 'ao', thu: 0, goc: [40, -120], ve: mien('M10-160H27L-80-28V-50Z', '#ffffff', 'opacity="0.55"') + mien('M36-160H42L-80-10V-18Z', '#ffffff', 'opacity="0.55"') },
      { lop: 'ao', thu: 1, goc: [0, -75], ve: mien('M-20-170H14L-46 20H-80Z', '#ffffff', 'opacity="0.6"'), dong: (t) => `translate(${f(-110 + 260 * muot((((t - 0.9) % 3.6) + 3.6) % 3.6 / 0.9))} 0)` },
      { lop: 'than', thu: 0, goc: [0, -75], ve: `<path d="${goc([[-62, -150, 9], [62, -150.5, 9], [62.5, 0, 6], [-62, 0, 6]])}" fill="none" stroke="${KINH_DAM}" stroke-width="3"/>` + vach('M-57-140V-9M-50-145H52', '#ffffff', 2.2) },
      { lop: 'than', thu: 2, goc: [0, 0], ve: hop(-52, -7, -30, 4, 3, '#8d999c') + hop(30, -7, 52, 4, 3, '#8d999c') },
    ], { mau: { mau: KINH }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    玻: {
      lon: 5, dat: 896, D: 8.6, vai: { muc: { x: 128, y: 800 }, kinh: { ai: 'tamkinh', x: 596 } },
      dien: ['1 kinh nhin trai', '1.1 muc nhin phai', '1.35 muc nhin ta', '2.3 kinh mat tron 1.4', '2.35 kinh nhin xuong', '2.75 muc mat tron 0.5', '3.25 muc mat ngu 2', '3.85 kinh mat vui 1.3', '5.4 muc chop', '5.6 muc nhin len', '6.35 muc mat vui 1.4', '6.2 kinh mat vui 1.5', '7.8 kinh nhin ta', '7.85 muc nhin ta'],
      sua(the, ta, vai) {
        const { muc: p, kinh: k } = the, m = vai.muc.m, B = 2.72, u = kep((ta - 1.3) / (B - 1.3)), v = u * u * 0.55 + u * 0.45, dap = nay((ta - B) / 0.16), truot = len(ta, 3.35, 1.25), nghi = len(ta, 5, 0.5)
        nin(vai.kinh.m, k, ta, this.D); k.nhinRot = 0; k.gx *= 0.6; k.rot += 2.2 * rung(ta, B, 24, 5); k.dat = 0.5
        const dai = v * 60; DO_CANH.diBo(p, dai, ta > 1.3 && ta < B ? 1 : 0, 15); p.dx = 0; p.hien = tron(0.52, 0.9, v); if (ta > 1.3 && ta < B) p.rot *= 0.8
        m.x = tron(128, 590, v); m.y = tron(800, 878, v) - 46 * giu(ta, B, 4.2, 0.12) * (1 - truot) + 10 * nghi
        const bep = ta < B ? 0 : dap * (1 - nghi); p.q += 0.13 * bep + 0.17 * truot * (1 - nghi) - 0.05 * S(truot * PI * 5) * bep; p.rot += (3 * S(truot * 7) + 5 * truot) * (1 - nghi) * bep; p.nhinRot *= 1 - bep; p.gx *= 1 - bep; p.gy *= 1 - bep; p.dat = 0.6; this.bep = bep
        for (const [t, s] of [['T', -1], ['P', 1]]) if (bep > 0) p.tay[t] = { ...phaTay(p.tay[t], { c: [s * (52 - 4 * truot), -76 + 26 * truot + (s > 0 ? 5 : 0)], k: 0.9, dai: 62, tr: 1 }, kep(bep)), nghi: false }
        // Gõ cộc cộc vào mặt kính cho chắc.
        const go = giu(ta, 5.75, 7.7, 0.3), c = Math.max(0, S((ta - 6.05) * 9)) * giu(ta, 6.05, 6.75, 0.05); if (go > 0) p.tay.P = { ...phaTay(p.tay.P, { c: [44 + 3 * c, -78 - 3 * c], k: 1, dai: 56, tr: 1 }, go), nghi: false }; k.rot += 0.5 * c
      },
      dung(x) {
        const m = x.vai.muc.m, k = x.vai.kinh.m, g = x.el(null, 'g'), t = x.el(x.truoc, 'g'); k.gVien.style.display = 'none'; m.g.insertBefore(g, m.gMat); const [A, B] = m.mat.map((e) => e.parentNode), cu = [A, B].map((e) => e.getAttribute('transform'))
        return (ta) => {
          const b = kep(this.bep), mo = 1 - 0.6 * len(ta, 0.1, 0.5) * muot((this.D - 0.1 - ta) / 0.3); k.than.setAttribute('fill-opacity', mo.toFixed(2))
          // Mặt bẹt ra trên kính: mảng da nhạt hơn, hai mắt giãn ra và lép lại.
          g.innerHTML = b > 0.01 ? `<g transform="translate(0 -50) scale(${b.toFixed(2)}) translate(0 50)">${mien(outline([[-29, -48], [-22, -68], [2, -74], [24, -67], [30, -46], [22, -28], [-2, -24], [-23, -29]]), '#2d363b')}</g>` : ''
          ;[A, B].forEach((e, i) => e.setAttribute('transform', b > 0.01 ? `translate(${f(tron(12.5, 16, b) * (i ? 1 : -1))} ${f(-52)}) scale(${(1 + 0.75 * b).toFixed(2)} ${(1 + 0.15 * b).toFixed(2)})` : cu[i]))
          const u = (ta - 2.72) / 0.42, v = (ta - 6.12) / 0.5, L = (X, Y, n, r0, l, w, q) => vach(Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI + 0.3, r = r0 + 60 * muot(q); return `M${f(X + C(a) * r)} ${f(Y + S(a) * r * 0.86)}L${f(X + C(a) * (r + l * (1 - q)))} ${f(Y + S(a) * (r + l * (1 - q)) * 0.86)}` }).join(''), M.trang, w)
          t.innerHTML = (u > 0 && u < 1 ? L(592, 590, 10, 190, 80, 13, u) : '') + (v > 0 && v < 1 ? L(796, 520, 7, 40, 34, 9, v) : '') + sao(850, 206, 62 * xung(ta, 0.9, 1.9) + 52 * xung(ta, 4.6, 5.6) + 58 * xung(ta, 7, 8), '#ffffff') + sao(806, 262, 28 * xung(ta, 1.2, 2.1) + 26 * xung(ta, 4.9, 5.8), '#ffffff')
        }
      },
    },
  })

  /* ================= 塑: chất dẻo, nặn ra gì cũng được ================= */
  const DEO = '#58aaa1', DEO_DAM = '#3d857d', DEO_SANG = '#93d0c8'
  /** Cục dẻo bị bóp: mỗi ngón [góc, độ lõm], chỗ khác phồng bù. Góc 0 là đỉnh, âm là bên trái. */
  const cucDeo = (B = []) => outline(Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * 2 * PI; let r = 1; for (const [g, d] of B) { let e = a - g; e = Math.atan2(S(e), C(e)); r += d * (0.42 * Math.exp(-(((Math.abs(e) - 1.15) / 0.5) ** 2)) - Math.exp(-((e / 0.42) ** 2))) } const y = -48 - C(a) * 50 * r; return [S(a) * (y > -14 ? 58 : 63) * r, Math.min(0, y)] }))
  const TUONG = canDoi([[0, -124, 0.7], [17, -110], [35, -93, 0.55], [28, -83, 0.8], [23, -72], [25, -60, 0.7], [32, -55, 0.5], [39, -64], [48, -66], [55, -59, 0.4], [54, -72, 0.7], [51, -83], [54, -96], [66, -98], [73, -88], [70, -74], [73, -56], [68, -41], [52, -34], [34, -36, 0.6], [30, -24], [38, -8], [35, 0, 0.6], [25, 0, 0.6], [20, -10, 0.6], [14, 0, 0.6], [5, 0, 0.6], [0, -9, 0.6]].map((q, i, l) => (i === l.length - 1 ? [0, -9, 0.6] : q)))
  /** Chai nhựa, bop từ 0 tới 1 là hông bị bóp lõm. */
  const chaiNhua = (bop = 0) => { const w = (y) => 33 - 17 * bop * Math.exp(-(((y + 38) / 15) ** 2)) + 5 * bop * Math.exp(-(((y + 76) / 14) ** 2)), P = [[0, -138, 0.3], [13, -137.5, 0.3], [14.5, -122, 0.3], [12, -119, 0.4], [12, -112, 0.8], [27, -97], [w(-82), -82], [w(-68), -68], [w(-52), -52], [w(-38), -38], [w(-24), -24], [w(-12), -12], [30, -1, 0.6], [22, 0, 0.4], [0, -1, 0.3]]; return outline([...P, ...P.filter(([x]) => x > 0.5).reverse().map(([x, y, k]) => [-x, y, k])]) }
  Object.assign(NHAN_VAT, {
    cucdeo: vat('Cục dẻo', 126, 98, cucDeo(), { x: 15, y: -52, to: 1.8 }, () => [{ lop: 'than', thu: 0, goc: [-30, -76], ve: vach('M-39-72Q-32-84-19-88', DEO_SANG, 6) }], { mau: { mau: DEO } }),
    tuongdeo: vat('Tượng mực gồng tay', 146, 124, TUONG, { x: 11.5, y: -61, to: 1.35 }, () => [
      { lop: 'than', thu: 0, goc: [0, -40], ve: doi(() => vach('M37-58Q44-63 51-57', DEO_DAM, 3) + vach('M56-90H67M57-83.500H68', DEO_DAM, 2.6)) + vach('M-14-35Q-7-29 0-35Q7-29 14-35M0-34V-21', DEO_DAM, 3) },
      { lop: 'than', thu: 1, goc: [-14, -96], ve: vach('M-20-96Q-15-106-8-111', DEO_SANG, 5) },
    ], { mau: { mau: DEO } }),
    chainhua: vat('Chai nhựa', 66, 138, chaiNhua(), { x: 11, y: -80, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -130], ve: hop(-14.500, -138, 14.500, -121, 3, M.trang) + vach('M-8-134V-126M0-134V-126M8-134V-126', '#cdbfa3', 2.2) },
      { lop: 'than', thu: 1, goc: [0, -20], ve: '', song: (g, t) => { const b = CANH.塑.bop(t); g.innerHTML = vach([-22, -12].map((y) => { const w = 32.5 - 17 * b * Math.exp(-(((y + 38) / 15) ** 2)); return `M${f(-w)} ${y}Q0 ${y + 6} ${f(w)} ${y}` }).join(''), DEO_DAM, 3) } },
      { lop: 'than', thu: 1, goc: [0, -100], ve: vach('M-24-100Q0-92 24-100', DEO_DAM, 3) + vach('M-22-92V-66', DEO_SANG, 5) },
    ], { mau: { mau: DEO } }),
  })
  THE_TAY.gongtay = (s) => ({ c: [s * 49, -84], k: 1.25, dai: 74, nghi: false })
  Object.assign(CANH, {
    塑: {
      lon: 4.3, dat: 904, D: 10.4, vai: { khoi: { ai: 'cucdeo', x: 736, y: 786, lon: 0.79, hoa: [{ ai: 'tuongdeo', t: 3.2, giay: 0.9 }, { ai: 'chainhua', t: 6.55, giay: 0.9 }] }, muc: { x: 250, lon: 0.92 } },
      dien: ['0.9 muc nhin khoi', '0.95 khoi nhin muc', '1.3 khoi mat tron 0.45', '1.95 khoi mat vui 0.5', '2.55 khoi mat tron 0.5', '4.15 khoi nhin ta', '4.3 khoi mat vui 1.5', '4.2 muc mat tron 0.4', '4.7 muc nhin ta', '4.75 muc tay T gongtay 0.35', '4.75 muc tay P gongtay 0.35', '5 muc mat vui 0.95', '5.95 muc tay T nghi 0.3', '5.95 muc tay P nghi 0.3', '5.95 muc nhin khoi', '6.1 khoi nhin muc', '7.5 khoi nhin ta', '7.95 khoi mat tron 0.75', '8.75 khoi mat vui 1.1', '8.9 muc mat vui 1', '9.3 muc nhin ta'],
      BOP: [[1.2, -1.75, -0.62], [1.8, -0.75, -1.9], [2.4, -1.65, -0.5]],
      bop: (t) => len(t, 7.75, 0.28) * (t < 8.35 ? 1 : 0) + (t >= 8.35 ? Math.exp(-(t - 8.35) * 7) * C((t - 8.35) * 24) * 0.8 : 0),
      sua(the, ta, vai) {
        const p = the.muc, k = the.khoi, m = vai.muc.m, gan = Math.max(giu(ta, 0.75, 4.3, 0.4), giu(ta, 5.9, 9.2, 0.4)); m.x = tron(250, 342, gan); p.rot += 4 * gan; k.nhinRot = 0; k.dat = 0
        // Nặn ba nhịp, mỗi nhịp hai bàn tay ấn vào hai chỗ, đúng chỗ ấy lõm xuống.
        const D = (this.D1 = []), V = vai.khoi.ai(ta), cho = [[-63, -40], [-46, -80]]
        this.BOP.forEach(([t, a, b]) => { const e = giu(ta, t, t + 0.62, 0.2); if (e > 0) D.push([a, 0.34 * e], [b, 0.26 * e]); [a, b].forEach((g, i) => { const w = kep(1 - Math.abs(ta - t - 0.3) / 0.5) ** 0.7, r = 1 - (i ? 0.26 : 0.34) * e; cho[i] = [tron(cho[i][0], S(g) * 63 * r, w), tron(cho[i][1], Math.min(-6, -48 - C(g) * 50 * r), w)] }) })
        const s = kep((ta - 3.2) / 0.9), v = kep((ta - 6.1) / 0.45), b = this.bop(ta); let A = cho[0], B = cho[1]; if (s > 0) { A = [tron(A[0], -56, s), tron(A[1], -36, s)]; B = [tron(B[0], -34, s), tron(B[1], -92, s)] }
        if (ta > 5) { const u = kep((ta - 6.55) / 0.9); A = [tron(-58, -33 + 15 * b, u), tron(-36, -40, u)]; B = [tron(-34, 31 - 15 * b, u), tron(-90, -36, u)] }
        k.q += 0.05 * xung(ta, 6.3, 6.6) - 0.04 * rung(ta, 8.35, 24, 6); k.rot += 1.6 * S(ta * 8) * giu(ta, 1.2, 3.1, 0.2)
        const tay = Math.max(giu(ta, 0.85, 4.15, 0.3), giu(ta, 6.05, 9, 0.3)); tayToi(vai, the, 'muc', 'P', V.raSan(k, B), tay, { k: 0.5 }); tayToi(vai, the, 'muc', 'T', V.raSan(k, A), tay, { k: 0.35 })
        const giong = giu(ta, 4.9, 5.95, 0.2); p.q -= 0.03 * giong * Math.abs(S((ta - 4.9) * 6)); k.q -= 0.03 * giu(ta, 4.3, 5.9, 0.2) * Math.abs(S((ta - 4.9) * 6))
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), v = x.vai.khoi
        return (ta, the, { hien }) => {
          doiThan(v.m, ta < 3.15 ? cucDeo(this.D1) : v.m.D); doiThan(v.chuoi[1].m, chaiNhua(this.bop(ta)))
          const q = ta * 150 * giu(ta, 1, 3.4, 0.01), h = kep(hien); let d = ''; for (let i = 0; i < 8; i++) { const a = ((i * 45 + q) * PI) / 180; if (C(a) > 0.05) d += `M${f(S(a) * 216)} ${f(C(a) * 26 + 16)}v13` }
          g.style.display = h > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(736 ${f(904 - 114 * h)}) scale(${h.toFixed(3)})`)
          g.innerHTML = E(0, 114, 170, 15, 'var(--bong)') + mien(goc([[-34, 20, 2], [34, 20, 2], [44, 96, 6], [104, 108, 8], [104, 116, 3], [-104, 116, 3], [-104, 108, 8], [-44, 96, 6]]), GO_DAM) + mien('M-218 0V16C-218 54 218 54 218 16V0Z', GO) + vach(d, GO_DAM, 5) + E(0, 0, 218, 32, GO_NHAT)
        }
      },
    },
  })

  /* ================= 璃: khối pha lê và dải bảy màu ================= */
  const BAY = ['#d9574a', '#e3903f', '#efc84d', '#7fae5f', '#5fa9cb', '#4a6fa8', '#8d5c9c'], PHA = goc([[-26, -128, 3], [22, -132, 3], [50, -100, 3], [56, -24, 3], [34, 0, 4], [-34, 0, 4], [-56, -26, 3], [-52, -98, 3]])
  Object.assign(NHAN_VAT, {
    phale: vat('Khối pha lê', 112, 132, PHA, { x: 13, y: -60, to: 1.7 }, () => [
      { lop: 'than', thu: 0, goc: [0, -64], ve: mien('M-26-127L-52-98L-29-88L-4-96ZM22-131L50-100L30-88L-4-96Z', '#ffffff') + mien('M-52-98L-29-88L-31-22L-56-26Z', '#a5d3df') + mien('M50-100L30-88L32-22L56-24Z', '#dff2f5') + mien('M-31-22L-34-1H34L32-22Z', '#9ccbd8') + mien('M-56-26L-31-22L-34-1Z', '#86bccb') + mien('M56-24L32-22L34-1Z', '#b9dfe8') },
      { lop: 'than', thu: 1, goc: [0, -64], ve: vach('M-29-88L-4-96L30-88L32-22H-31Z', '#ffffff', 2.4) + vach('M-22-82V-66', '#ffffff', 4.6) },
    ], { mau: { mau: '#c6e6ec' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    璃: {
      lon: 4.1, dat: 884, D: 8.6, vai: { phale: { x: 316, lon: 0.92 }, muc: { x: 806, lon: 0.9 } },
      dien: ['0.9 phale nhin trai', '1.0 phale nhin len', '1.75 phale mat ngu 0.5', '2.3 phale nhin phai', '2.3 muc mat tron 0.6', '2.35 muc nhin phale', '2.6 phale mat vui 1', '3.1 muc nhin len', '3.5 muc mat vui 1.2', '4.4 phale nhin ta', '4.8 muc nhin trai', '5.4 phale nhin phai', '5.8 muc mat vui 1.3', '6 phale mat vui 1.1', '7.3 phale nhin ta', '7.3 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, k = the.phale; nin(vai.phale.m, k, ta, this.D); k.nhinRot = 0; k.rot = 2.6 * S((ta - 2.4) * 1.25) * giu(ta, 2.4, 7.4, 0.6)
        // Ngồi bệt, giơ hai tay hứng màu.
        const u = giu(ta, 2.7, 7.4, 0.45), h = S(ta * 2.4) * 4; p.q += 0.1; p.rot -= 5 * u; p.tay.T = { ...phaTay(p.tay.T, { c: [-58, -72 + h], k: 0.9, dai: 58 }, u) }; p.tay.P = { ...phaTay(p.tay.P, { c: [50, -66 - h], k: 1, dai: 56 }, u) }
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'); this.id = maId('san'); x.el(x.el(x.sau, 'clipPath', { id: this.id }), 'path', { d: 'M0 0H1024V896H0Z' })
        return (ta, the, { hien }) => {
          const h = kep(hien), k = the.phale.rot, nang = len(ta, 1.05, 0.55) * h, u = len(ta, 1.65, 0.6) * kep((this.D - 0.25 - ta) / 0.3), O = [[498, 508], [506, 592]]
          s.innerHTML = Array.from({ length: 12 }, (_, i) => `<g transform="translate(166 176) rotate(${i * 30 + f(ta * 9)})">${vach(`M0 ${f(-92 * h)}V${f(-(112 + (i % 2) * 16) * h)}`, '#f0bd4a', 12)}</g>`).join('') + (h > 0.02 ? cham(166, 176, f(72 * nay(hien)), '#efb52f') : '')
            + (nang > 0.01 ? mien(`M150 240L${f(tron(150, 158, nang))} ${f(tron(240, 560, nang))}L${f(tron(196, 262, nang))} ${f(tron(236, 440, nang))}L196 236Z`, '#fdf0bd') : '')
          if (u < 0.01) return void (t.innerHTML = '')
          const quat = (o) => { const goc0 = -13 + k * 2, buoc = 8.2, P = (g, q) => { const a = (g * PI) / 180, bx = tron(O[0][0], O[1][0], q), by = tron(O[0][1], O[1][1], q), l = 760 * u; return [bx + C(a) * l, by + S(a) * l] }; return `<g opacity="${o}" clip-path="url(#${this.id})">` + BAY.map((m, i) => { const a = i / 7, b = (i + 1) / 7, A = P(goc0 + i * buoc, a), B = P(goc0 + (i + 1) * buoc + 0.15, b); return mien(`M${f(tron(O[0][0], O[1][0], a))} ${f(tron(O[0][1], O[1][1], a))}L${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}L${f(tron(O[0][0], O[1][0], b))} ${f(tron(O[0][1], O[1][1], b) + 0.6)}Z`, m) }).join('') + '</g>' }
          s.innerHTML += quat(0.92); t.innerHTML = `<g style="mix-blend-mode:lighten">${quat(0.62)}</g>` // sáng lên trên thân đen, mắt vẫn trắng
            + sao(236, 420, 50 * xung(ta, 1.6, 2.5) + 44 * xung(ta, 4.4, 5.4) + 44 * xung(ta, 6.6, 7.6), '#ffffff') + sao(502, 546, 58 * xung(ta, 1.7, 2.6), '#ffffff')
        }
      },
    },
  })

  /* ================= 货: hàng lên xe tải ================= */
  const thung = (ten, r, c, m, dam, them = '', to = 1.5, y = -c * 0.52) => vat(ten, r, c, goc([[-r / 2, -c, 4], [r / 2, -c - 0.5, 4], [r / 2, 0, 4], [-r / 2 + 0.5, 0, 4]]), { x: Math.min(12, r * 0.24), y, to }, () => [{ lop: 'than', thu: 0, goc: [0, -c / 2], ve: them || hop(-6.500, -c - 0.300, 6.500, -c + 11, 1, dam) + vach(`M${-r / 2 + 3} ${-c + 0.500}H${r / 2 - 3}`, dam, 2.6) }], { mau: { mau: m } })
  const XANH_XE = M.ngoc, XANH_DAM = '#2b655e', banh = (x, t, k) => `<g transform="translate(${x} -19)">${cham(0, 0, 19, M.muc)}${cham(0, 0, 10.5, M.bac)}<g transform="rotate(${f(k)})">${vach('M0-9V9M-9 0H9', '#6f6a62', 3)}</g></g>`
  const CHAY = 4.55, quangXe = (t) => { const u = Math.max(0, t - CHAY); return u < 1 ? 330 * u * u : 330 + 660 * (u - 1) }
  Object.assign(NHAN_VAT, {
    xetai: vat('Xe tải', 200, 92, goc([[-100, -45, 3], [34, -45, 2], [34, -62, 2], [41, -62, 2], [41, -88, 8], [76, -89, 12], [94, -54, 9], [100, -48, 7], [100, -18, 5], [-100, -18, 4]]), { giua: 68, x: 11.5, y: -40, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [66, -70], ve: mien(goc([[50, -80, 4], [73, -81, 7], [87, -56, 4], [50, -56, 4]]), '#cfe4ea') },
      { lop: 'than', thu: 1, goc: [-30, -30], ve: hop(-100, -46, 35, -28, 3, GO) + vach('M-66-45V-29M-32-45V-29M2-45V-29', GO_DAM, 2.8) + hop(-100, -27, 100, -18, 3, XANH_DAM) + E(97, -33, 4, 6, '#f6d488') },
      { lop: 'than', thu: 2, goc: [0, -19], ve: '', song: (g, t) => { const k = quangXe(t) * 0.88; g.innerHTML = banh(-66, t, k) + banh(66, t, k) } },
    ], { mau: { mau: XANH_XE } }),
    thunghang: thung('Thùng hàng', 60, 50, '#c9985c', '#e6c998'),
    thungxanh: thung('Thùng hàng xanh', 52, 48, M.lam, '#8fb8d3'),
    thungvang: thung('Kiện hàng vàng', 46, 38, M.nghe, NGHE_DAM, vach('M-23-19H-19M19-19H23M0-38V-33', NGHE_DAM, 3)),
    thungdo: thung('Kiện hàng đỏ', 46, 40, '#c8553f', '#eab3a0'),
    thungnho: thung('Gói hàng bé', 27, 25, '#b98448', '#f3e3bd', vach('M-13-20.500H13M0-24.500V-17', '#f3e3bd', 2.6), 1.25, -10.500),
  })
  Object.assign(CANH, {
    货: {
      lon: 3.5, dat: 800, D: 9.8, HOP: { a: [-3, -46], b: [-67, -46], c: [-1, -96], d: [-66, -94] },
      vai: { xe: { ai: 'xetai', x: 632 }, a: { ai: 'thunghang', x: 620, y: 640 }, b: { ai: 'thungxanh', x: 400, y: 640 }, c: { ai: 'thungvang', x: 628, y: 464 }, muc: { x: 158, lon: 0.94 }, d: { ai: 'thungdo', x: 158, y: 390 }, e: { ai: 'thungnho', x: 268, y: 816 } },
      dien: ['0.9 a nhin d', '1 b nhin d', '1.05 c nhin d', '1 muc nhin len', '1 xe nhin trai', '1.7 d mat tron 0.9', '1.7 b mat tron 0.5', '2.6 a mat vui 0.9', '2.65 b mat vui 0.9', '2.7 c mat vui 0.9', '2.75 d mat vui 0.9', '2.5 muc nhin xe', '2.55 xe mat tron 0.4', '2.9 d nhin ta', '3 e nhin xe', '3 xe nhin ta', '3.3 muc vay P 3', '3.6 muc mat vui 1', '3.9 a nhin phai', '3.95 b nhin phai', '4 c nhin phai', '4.05 d nhin phai', '4 xe nhin phai', '4.7 e mat tron 0.6', '5.6 d nhin trai', '5.7 b nhin trai', '5.8 d mat tron 0.7', '6.7 e nhin phai', '7.75 e nhin ta', '7.8 e mat vui 1.3', '7.8 d nhin e', '7.9 c nhin e', '7.95 d mat vui 1.1', '8 c mat vui 1', '8 b nhin len', '8.1 a nhin len', '8.2 xe mat vui 0.9', '9.2 a nhin ta', '9.2 b nhin ta'],
      sua(the, ta, vai) {
        const xe = the.xe, X = vai.xe.m, no = giu(ta, 3.95, 9.5, 0.25), chay = giu(ta, CHAY, 9.6, 0.5), D = this.D; nin(X, xe, ta, D); xe.nhinRot = 0
        xe.q += 0.03 * rung(ta, 2.36, 22, 6) * 2 + 0.05 * rung(ta, 7.5, 22, 6); xe.dy -= Math.abs(S(ta * 13)) * 0.7 * no; xe.rot += -1.8 * xung(ta, CHAY, CHAY + 0.7) + 0.35 * S(ta * 9) * chay
        // Thùng hàng ngồi trên sàn xe, nảy theo xe trễ một nhịp.
        const dat = (k, q, nayLen = 0) => { const m = vai[k].m, [x, y] = X.raSan(xe, q); the[k].dx = (x - m.x) / m.s; the[k].dy = (y - m.y) / m.s - nayLen; the[k].rot += xe.rot; the[k].nhinRot *= 0.3; the[k].gx *= 0.45; the[k].dat = 0 }
        const nx = (i) => Math.max(0, S(ta * 8.4 + i)) * 1.5 * chay
        dat('a', this.HOP.a); dat('b', this.HOP.b); dat('c', this.HOP.c, nx(1)); const rd = ta > 2.36 ? nx(2.4) : 0; for (const [k, z] of [['a', 0.6], ['b', 1.3], ['c', 0.8]]) the[k].q += z * 0.06 * rung(ta, 2.36, 20, 6)
        // Mực đội thùng cuối, lấy đà rồi tung lên xe.
        const p = the.muc, m = vai.muc.m, d = the.d, T = vai.d.m, da = giu(ta, 1.3, 1.8, 0.2), u = kep((ta - 1.72) / 0.64), dinh = m.raSan(tho(m, p, ta, D), [0, -121]), troi = quangXe(ta)
        p.q += 0.13 * da - 0.06 * xung(ta, 1.7, 2.1); p.rot += 5 * xung(ta, 1.68, 2.2); p.dx -= troi / m.s
        if (u < 1) { const [bx, by] = X.raSan(xe, this.HOP.d), q0 = m.raSan(tho(m, p, ta, D), [2, -119]); d.dx = (tron(q0[0], bx, u) - T.x) / T.s; d.dy = (tron(q0[1], by, u) - 330 * u * (1 - u) - T.y) / T.s; d.rot += 360 * muot(u) * (u > 0 ? 1 : 0); d.dat = 0 } else { dat('d', this.HOP.d, rd); d.q += 0.13 * rung(ta, 2.36, 22, 7) }
        const g = kep((1.86 - ta) / 0.1); if (g > 0) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = { ...phaTay(p.tay[t], { c: [s * 27, -126 + 5 * da], k: 0.9, dai: 88, tr: 1 }, g * nay((ta + 0.2) / 0.3)), nghi: false }
        // Gói bé bị bỏ quên: ngơ ngác, lạch bạch đuổi theo rồi phóc lên nóc.
        const e = the.e, E1 = vai.e.m, duoi = kep((ta - 5.05) / 1.7), nh = kep((ta - 6.85) / 0.66), nhip = vong((ta - 5.05) * 2.9, 1), b = ta > 5.05 && ta < 6.75
        let ex = ta < 5.05 ? 268 - Math.min(165, troi * 0.9) : tron(268 - Math.min(165, quangXe(5.05) * 0.9), 228, muot(duoi)), ey = 816 - (b ? S(nhip * PI) * 62 : 0); if (b) { e.q += 0.12 * (nhip < 0.15 || nhip > 0.88 ? 1 : -0.6); e.rot += 7 * S((ta - 5.05) * 2.9 * PI) }
        e.q += 0.16 * giu(ta, 6.62, 6.9, 0.1); if (nh > 0) { const [bx, by] = vai.d.m.raSan(d, [0, -40]); ex = tron(ex, bx, nh); ey = tron(ey, by, nh) - 520 * nh * (1 - nh); e.rot += 360 * muot(nh); e.dat = 0; if (nh >= 1) { e.rot = d.rot; e.dy = 0; e.q += 0.16 * rung(ta, 7.51, 22, 7) } } else e.dat = b ? 0.6 : 1
        e.dx = (ex - E1.x) / E1.s; e.dy = (ey - E1.y) / E1.s; e.nhinRot *= 0.3; e.gx *= 0.35; if (u < 1) d.gx *= 0.45
      },
      dung(x) {
        const s = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), q = quangXe(ta); let d = '', k = ''; for (let i = 0; i < 5; i++) d += `M${f(vong(i * 262 - q + 120, 1310) - 150)} 884h118`
          for (let i = 0; i < 30; i++) { const t0 = 4 + i * 0.19, u = (ta - t0) / 1.05; if (u > 0 && u < 1 && t0 < 9) k += cham(f(268 - (40 + 150 * kep((ta - CHAY) / 1)) * u - i % 3 * 6), f(750 - 74 * u - (i % 2) * 14), f((13 + 30 * u) * kep((1 - u) / 0.35)), i % 2 ? '#cfc6b4' : '#bdb4a3') }
          s.innerHTML = `<g opacity="${h}">${vach(d, '#c9b893', 9)}${k}</g>`
        }
      },
    },
  })

  /* ================= 奖: trao cúp ================= */
  const CUP = canDoi([[0, -101, 0.3], [30, -101, 0.4], [32, -92, 0.5], [44, -93, 0.8], [52, -80], [46, -62], [28, -51, 0.7], [18, -42], [9, -34, 0.7], [8, -22, 0.6], [22, -16, 0.5], [25, -3, 0.4], [23, 0, 0.3], [0, 0, 0.3]])
  Object.assign(NHAN_VAT, {
    cupvang: vat('Chiếc cúp vàng', 104, 101, CUP, { x: 12, y: -74, to: 1.65 }, () => [
      { lop: 'than', thu: 0, goc: [0, -70], ve: doi(() => mien('M33-84C44-88 47-78 41-69C38-64 34-61 30-60C33-68 34-76 33-84Z', GIAY)) + E(0, -98.500, 29, 4.6, '#f6d488') + mien(goc([[-24, -14, 3], [24, -14, 3], [26, 0, 3], [-26, 0, 3]]), GO_DAM) },
      { lop: 'than', thu: 1, goc: [0, -70], ve: vach('M-23-88Q-23-70-15-58', '#fbe6ad', 5) + vach('M-9-7H9', M.nghe, 4) },
    ], { mau: { mau: M.nghe }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    奖: {
      lon: 4, dat: 904, D: 9, vai: { ngai: { x: 178, lon: 1.02 }, muc: { x: 764, y: 802, lon: 0.92 }, cup: { ai: 'cupvang', x: 380, y: 760, lon: 0.6 } },
      dien: ['0.9 ngai nhin cup', '1 muc nhin cup', '1 cup nhin ta', '1.5 ngai nhin muc', '1.7 muc nhin ngai', '1.8 cup nhin phai', '1.9 ngai cui P 7 0.7', '2.05 muc mat tron 0.5', '2.6 muc nhin cup', '3.1 cup nhin ta', '3.5 cup mat vui 1.6', '3.6 muc nhin ta', '3.65 muc mat vui 1.7', '3.7 ngai nhin cup', '4 ngai mat vui 1.3', '5.4 cup nhin ta', '5.6 muc nhay 2 16', '5.6 cup mat vui 1.2', '5.7 muc mat vui 1.2', '6 ngai gat', '7.1 ngai nhin ta', '7.3 cup nhin ta', '7.4 cup mat vui 0.7'],
      sua(the, ta, vai) {
        const { ngai: a, muc: b, cup: c } = the, A = vai.ngai.m, B = vai.muc.m, K = vai.cup.m, D = this.D, dua = len(ta, 1.95, 0.6), nhan = len(ta, 2.65, 0.45), cao = nay((ta - 3.25) / 0.5) * (1 - muot((ta - 7.5) / 0.6)), lac = S((ta - 3.6) * 3.4) * giu(ta, 3.7, 5.5, 0.3)
        a.dx += (tron(0, 84, dua) * (1 - 0.8 * len(ta, 3, 0.6))) / A.s; b.dx -= (44 * giu(ta, 2.2, 3.4, 0.4)) / B.s; b.q += 0.08 * giu(ta, 3, 3.3, 0.12); b.rot += 2.5 * lac; c.nhinRot = 0
        const g0 = A.raSan(tho(A, a, ta, D), [64, -30]), g1 = A.raSan(tho(A, a, ta, D), [76, -60]), m1 = B.raSan(tho(B, b, ta, D), [-60, -56]), m2 = B.raSan(tho(B, b, ta, D), [0, -121]), t = (p, q, u) => [tron(p[0], q[0], u), tron(p[1], q[1], u)]; let P = t(t(g0, g1, dua), m1, nhan); P = t(P, m2, cao)
        c.dx = (P[0] - K.x) / K.s; c.dy = (P[1] - K.y) / K.s; c.rot = tron(4 * dua, 0, nhan) + 5 * lac + b.rot * cao; c.dat = 0; c.q -= 0.07 * giu(ta, 3.6, 5.2, 0.25) // ưỡn ngực
        const tay = (k, T, q, u, tr) => tayToi(vai, the, k, T, K.raSan(c, q), u, { k: 0.6, tr }), aG = nay((ta + 0.3) / 0.3) * (1 - len(ta, 3.02, 0.35)); tay('ngai', 'T', [-20, -8], aG, 1); tay('ngai', 'P', [12, -30], aG)
        const bG = giu(ta, 2.35, 9.5, 0.35); tay('muc', 'T', [-24, -9], bG); tay('muc', 'P', [22, -7], bG)
        // Vest vỗ tay.
        const v = giu(ta, 3.8, 6.9, 0.3), n = Math.abs(S(ta * 9)); if (v > 0) for (const [T, s] of [['T', -1], ['P', 1]]) a.tay[T] = { ...phaTay(a.tay[T], { c: [6 + s * (4 + 15 * n), -30], k: 1.2, dai: 56, tr: 1 }, v), nghi: false }
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien, 0, 1.08), z = kep(hien); s.innerHTML = h < 0.01 ? '' : `<g transform="translate(764 904) scale(0.96 ${(0.67 * h).toFixed(3)})">${E(0, 2, 228, 17, 'var(--bong)')}${hop(-212, -148, 212, 0, 10, M.son)}${hop(-226, -158, 226, -124, 10, '#d95144')}<text x="0" y="-26" transform="scale(0.7 1)" text-anchor="middle" font-size="112" fill="${M.trang}">1</text></g>`
          const r = nay((ta - 3.35) / 0.45) * giu(ta, 3.3, 7.4, 0.2), [X, Y] = x.vai.cup.m.raSan(the.cup, [0, -56]); s.innerHTML += r > 0.01 ? Array.from({ length: 12 }, (_, i) => `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(i * 30 + ta * 10)})">${mien(`M-6 0L${f(-22 * r)} ${f(-(196 + (i % 2) * 26) * r)}H${f(22 * r)}L6 0Z`, '#f7dc8c')}</g>`).join('') : ''
          t.innerHTML = `<g opacity="${z}">${DO_CANH.hoaGiay(ta, { kieu: 'roi', t0: 3.3, t1: 8.4, n: 30, dat: 890 })}</g>`
        }
      },
    },
  })
}
