/* 24b. MÙI, CẢM GIÁC TRONG NGƯỜI: 香臭鲜味饿饱渴累困醉病疼痛. Xem giao-viec-10.md.
   Bộ dùng chung một khung: CHO_MUI (香 臭), BAN_AN (饿 饱).
   Dùng chung được: NHAN_VAT.mucmat (mực mắt to, để diễn nét mặt), mucbao (mực bụng lép, bụng căng), banhmi, tatban. DO_THEM.khanrang (khăn buộc đầu đau răng). */
{
  const { goc, theo, tho, sao, bongNghi, ruoi, songAm, nhuom, giotNho } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, datChan } = DO_CANH.tien
  const NEN = '#d3bf98', NEN_DAM = '#b99f72', GO = '#a8703c', GO_DAM = '#7d4f28', GO_NHAT = '#c98d56', GIOT = '#5b9fd0', NUOC = '#7cc0e4'
  const vong = (v, n) => ((v % n) + n) % n
  /** Đổi viền thân, nhớ luôn vào m.D để mực chảy vào đúng dáng giây 0 và chảy ra từ đúng dáng cuối. */
  const doiThan = (m, d) => { if (m.dD !== d) { m.than.setAttribute('d', (m.dD = d)); m.D = d } }
  /** Đặt vai sao cho giữa thân nằm ở (X, Y) trên sân, quay g độ quanh đó. */
  const datGiua = (m, p, X, Y, g) => { p.nhinRot *= 1 - kep(Math.abs(g) / 20); p.xoay = g; m.x = X; m.y = Y - m.tam * m.s * (1 - p.q) }
  /** Điểm giữa các mốc [giờ, x, y, ...] theo giây t, đi mềm. */
  const moc = (t, L) => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const a = L[i], b = L[i + 1], u = muot((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => tron(v, b[j + 1], u)) }
  /** Dải mềm: đi theo P(u), nửa bề dày w(u), u từ u0 tới u1. */
  const daiMem = (P, w, u0 = 0, u1 = 1, n = 40) => { const L = [], R = []; for (let i = 0; i <= n; i++) { const u = tron(u0, u1, i / n), a = P(u - 0.004), b = P(u + 0.004), c = P(u), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, r = w(u); L.push(`${f(c[0] + nx * r)} ${f(c[1] + ny * r)}`); R.unshift(`${f(c[0] - nx * r)} ${f(c[1] - ny * r)}`) } return `M${[...L, ...R].join('L')}Z` }
  const cong3 = (A, B, C1, D) => (u) => { const v = 1 - u; return [0, 1].map((i) => v * v * v * A[i] + 3 * v * v * u * B[i] + 3 * v * u * u * C1[i] + u * u * u * D[i]) }
  /** Sàn nhà và bóng đất cùng tông. */
  const san = (cha, y = 800) => { const g = el(cha, 'g'); g.innerHTML = hop(-20, y, 1044, 1044, 0, NEN); return (h) => { g.style.opacity = kep(h) } }
  const daNau = (...M1) => { for (const m of M1) m.bong.style.fill = NEN_DAM }
  /** Tay đang vẽ trước mặt cũng ngả màu theo người (nhuom chỉ nhuộm tay ở phía sau). */
  const mauTay = (m, mau, k) => m.tayTr.style.setProperty('--muc', k > 0.01 ? `color-mix(in srgb, ${mau} ${Math.round(k * 100)}%, #1d1a16)` : '#1d1a16')
  /** Vạch toé ra quanh (x, y), u chạy 0…1. */
  const toe = (x, y, u, { n = 7, r0 = 40, r1 = 100, mau = M.trang, w = 9, a0 = 0, a1 = 360 } = {}) => (u <= 0 || u >= 1 ? '' : vach(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / (a1 - a0 >= 360 ? n : n - 1)) * PI) / 180, p = tron(r0, r1, muot(u)), q = p + 34 * (1 - u); return `M${f(x + C(a) * p)} ${f(y + S(a) * p)}L${f(x + C(a) * q)} ${f(y + S(a) * q)}` }).join(''), mau, w * kep((1 - u) * 1.6)))

  /** Lát chanh vàng tròn bán kính R, tâm ở (0, 0). */
  const chanhLat = (R) => `<g transform="scale(${f(R * 2.5) / 100})">${cham(0, 0, 40, '#e3b92f')}${cham(0, 0, 33, '#fbf0b8')}${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M0-4L-12-27Q0-33 12-27Z" fill="#f0d052" transform="rotate(${i * 60})"/>`).join('')}</g>`

  /* ================= Nhân vật và đồ ================= */
  /** Nửa bề ngang của mực: [độ cao, thường, thêm bao nhiêu khi no căng, lúc đói lép]. */
  const COT = [[-118.5, 12, 0, 11.5], [-108, 23, 0, 21.5], [-96, 32, 0, 30], [-87.5, 32.5, 1, 30.5], [-82.5, 23.5, 3, 21.5], [-76, 24, 4, 22], [-68, 26, 6, 23.5], [-60, 28.5, 12, 23.5], [-52, 31, 21, 18.5], [-44, 31.5, 27, 12.5], [-36, 31, 28.5, 11.5], [-29, 29, 27, 17], [-22, 23, 25, 21]]
  const ngang = (y, k) => { let i = 1; while (i < COT.length - 1 && COT[i][0] < y) i++; const a = COT[i - 1], b = COT[i], u = kep((y - a[0]) / (b[0] - a[0])), w = tron(a[1], b[1], u); return k >= 0 ? w + tron(a[2], b[2], u) * k : tron(w, tron(a[3], b[3], u), -k) }
  /** Thân mực, k: 1 là no căng tròn, 0 là thường, -1 là bụng lép kẹp. */
  const thanBao = (k) => { const Y = [...COT.slice(0, 5).map((q) => q[0]), -76, -68, -60, -53, -46, -39, -32, -26, -21], b = Math.max(0, k), d = -18 + 6 * b, P = Y.map((y, i) => [ngang(y, k) + (i % 2 ? 0.5 : -0.3), y, y === -82.5 ? 0.5 : y === -87.5 ? 0.8 : 1]); return outline([[0, -124, 1], ...P, [tron(12, 30, b), d + 2, 1], [0, d, 1], [-tron(12, 30, b), d + 2, 1], ...P.map(([x, y, m]) => [-x + 0.6, y - 0.4, m]).reverse()]) }
  const TAT = NHAN_VAT.tat.than.D
  Object.assign(NHAN_VAT, {
    /** Mực mắt to, dùng khi cả cảnh sống nhờ mặt. Miệng đặt ở -42, cỡ 1.3. */
    mucmat: { ten: 'Mực mắt to', cao: 0.9, than: { w: 1, h: 1, seed: 7 }, mat: { y: -57, x: 14, to: 1.4 }, mon: () => [] },
    /** Mực có cái bụng co giãn được, xem thanBao. Miệng ở -59. */
    mucbao: { ten: 'Mực bụng co giãn', cao: 0.9, than: { w: 1, h: 1, seed: 7, D: thanBao(0) }, mat: { y: -73, x: 13, to: 1.35 }, vai: [22, -52], mon: () => [] },
    banhmi: vat('Ổ bánh mì nướng', 136, 78, outline([[0, -78], [30, -75], [55, -62], [67, -38], [62, -12], [44, -1, 0.7], [0, 0], [-46, -1, 0.7], [-63, -13], [-68, -39], [-55, -63], [-30, -76]]), { x: 15, y: -28, to: 1.5 }, () => [
      { lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-80-11Q-40-3 0-4Q42-3 80-13V10H-80Z', '#b46a2c') },
      { lop: 'ao', thu: 1, goc: [0, -60], ve: [-36, 0, 36].map((x) => mien(`M${x - 17} -47C${x - 13} -59 ${x + 3} -72 ${x + 17} -76C${x + 17} -62 ${x + 2} -47 ${x - 17} -47Z`, '#f4d9a0')).join('') },
      { lop: 'than', thu: 2, goc: [-50, -40], ve: vach('M-57-33C-57-41-54-48-49-53', '#f0bd78', 4) }], { mau: { mau: '#d88f42' } }),
    tatban: vat('Chiếc tất bẩn', 104, 124, TAT, { giua: -8, x: 13, y: -64, to: 1.45 }, () => [
      { lop: 'ao', thu: 0, goc: [-8, -60], ve: mien('M-60-99Q-8-95 40-99V-90Q-8-86-60-90Z', '#d8d2ae') },
      { lop: 'ao', thu: 1, goc: [-36, -20], ve: mien('M-60-44C-30-42-14-28-13 8H-60Z', '#5f6a4a') + mien('M49-50C41-36 40-16 46 8H80V-50Z', '#5f6a4a') },
      { lop: 'ao', thu: 2, goc: [0, -40], ve: mien(outline([[-30, -47], [-18, -51], [-9, -44], [-13, -35], [-25, -33], [-34, -39]]), '#7a6a3e') + mien(outline([[2, -25], [14, -31], [27, -25], [24, -14], [10, -12]]), '#7a6a3e') + mien(outline([[4, -89], [13, -90], [16, -82], [8, -79]]), '#7a6a3e') },
      { lop: 'than', thu: 3, goc: [-8, -118], ve: mien(goc([[-37, -124, 5], [-8, -126, 30], [21, -124, 5], [21, -107, 4], [-8, -104.5, 30], [-37, -107, 4]]), '#5f6a4a') + vach('M-27-118.500V-111M-17-118V-110M-7-118V-109.500M3-118V-110M13-118.500V-111', '#848f66', 2.4) },
      { lop: 'than', thu: 3, goc: [58, -16], ve: E(58, -17, 7.5, 8, '#e9e0b8') + vach('M52-22L48-27M64-22L68-26M52-11L47-8', '#5f6a4a', 2.4) }], { mau: { mau: '#a9a565' } }),
  })
  Object.assign(DO_THEM, {
    /** Khăn trắng buộc quanh đầu, nút thắt hai tai trên đỉnh: dáng người đau răng. */
    khanrang: () => [
      { lop: 'ao', thu: 0, goc: [0, -80], ve: vach('M-13-130C-20-104-21-92-23-78C-29-50-20-28 0-27C20-28 29-50 23-78C21-92 20-104 13-130', M.trang, 10) },
      { lop: 'than', thu: 1, goc: [0, -121], lac: 0.9, ve: mien(outline([[-1, -120], [-11, -132], [-25, -139], [-27, -128], [-17, -117]]), M.trang) + mien(outline([[1, -120], [10, -133], [25, -141], [28, -129], [17, -117]]), M.trang) + mien(outline([[-15, -122], [0, -126], [15, -122], [13, -113], [0, -110], [-13, -113]]), M.trang) + vach('M-5-119L-13-126M5-119L14-127', '#d8cbb0', 2) }],
  })

  /* ================= 香 臭: cùng con mực, cùng cái bàn thấp, mùi bay cùng một hướng. Một bên bay tới, một bên lùi xa ================= */
  const MX = 322, MY = 858, ML = 4.9, BX = 776, BT = 800
  const CHO_MUI = (x) => { const s = san(x.sau, 790), g = x.el(x.sau, 'g'); g.innerHTML = E(0, 104, 196, 17, NEN_DAM) + hop(-146, 20, -116, 104, 7, GO_DAM) + hop(116, 20, 146, 104, 7, GO_DAM) + hop(-186, 0, 186, 32, 13, GO); return (hien) => { const z = kep(hien, 0, 1.1); s(hien); g.setAttribute('transform', `translate(${BX} ${BT}) scale(${f((0.6 + 0.4 * z) * 100) / 100} ${f(z * 100) / 100})`) } }
  /** Bàn tay bằng hương, cổ tay ở (0, 0), ngón chỉ sang trái. co: ngón cong lại tới đâu (vẫy lại đây). */
  const tayHuong = (co, mau) => { let d = ''; for (let i = 0; i < 4; i++) { const k = i - 1.5, a = PI + k * -0.24 + co * 0.6, l = [34, 44, 44, 34][i] * (1 - 0.3 * co), x0 = -50 + 6 * Math.abs(k), y0 = k * 25; d += `M${f(x0)} ${f(y0)}L${f(x0 + C(a) * l)} ${f(y0 - S(a) * l)}` } return E(-28, 0, 44, 47, mau) + vach(d, mau, 23) + vach(`M-16-34L${f(-30 + 6 * co)} ${f(-70 - 3 * co)}`, mau, 23) }
  const HONG = '#f2a3b3', HONG_NHAT = '#f8cdd4', LUC = '#93a83f', LUC_NHAT = '#bccb74'
  Object.assign(CANH, {
    香: {
      lon: ML, dat: MY, D: 9.4, vai: { banh: { ai: 'banhmi', x: BX, y: BT + 3, lon: 0.6 }, muc: { ai: 'mucmat', x: MX, them: ['mieng -41:1.3 1.75 cuoi 6.7 ha 7.3 cuoi 9.1 0', 'maHong 1.7 9.2 #ee7f92'] } },
      dien: ['0.5 muc nhin banh', '0.9 banh nhin muc', '1 muc mat tron 0.7', '1.7 muc mat ngu 5.1', '2.2 banh mat vui 1.2', '4.4 banh nhin len', '5.2 banh mat vui 1.3', '6.8 muc mat vui 2.4', '7.1 banh mat tron 0.5', '7.6 banh mat vui 1.4'],
      // Giữa thân mực ở đâu, nghiêng bao nhiêu.
      bay: (t) => moc(t, [[0, MX, 584, 0], [2.75, MX, 584, 0], [3.95, 362, 424, 40], [5.3, 448, 332, 63], [9.4, 474, 322, 66]]),
      /** Bàn tay hương ở đâu: từ bánh vươn tới trước mặt mực, vẫy, rồi luồn xuống dưới mà nâng. */
      tayO(t) { const [X, Y] = this.bay(t), u = muot((t - 2.55) / 0.75); return [tron(536, X + 74, u), tron(470, Y + 196, u)] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, [X, Y, g] = this.bay(ta), noi1 = muot((ta - 3) / 0.8), hit = xung(ta, 1.7, 2.1) + xung(ta, 2.2, 2.65) + 1.5 * xung(ta, 6.65, 7.35)
        nin(vai.banh.m, the.banh, ta, this.D, 0.3); p.q -= 0.045 * hit; datGiua(m, p, X, Y + 12 * S(ta * 2.3) * noi1, g + 3.5 * S(ta * 2.3 + 0.8) * noi1); p.dat = 1 - kep(noi1 * 3); p.bong = noi1 * 0.5
        // Tay buông thõng ra sau, chân bơi như người trong mơ.
        p.chan = (i, [a, b]) => [a + noi1 * 7 * S(ta * 3.4 + i * 0.9), b + noi1 * (5 + 3 * S(ta * 3.4 + i))]
        p.tay.T = phaTay(p.tay.T, { c: [-42 + 3 * S(ta * 2.3), -9], k: 0.8 }, noi1); p.tay.P = phaTay(p.tay.P, { c: [50 + 4 * S(ta * 2.3 + 1), -14], k: 0.8 }, noi1)
        const hut = xung(ta, 6.7, 7.5); the.banh.dy -= 13 * hut; the.banh.rot -= 5 * hut // hít mạnh quá, ổ bánh cũng nhấc lên
      },
      dung(x) {
        const ban = CHO_MUI(x), sauG = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'); daNau(x.vai.muc.m)
        return (ta, the, { hien }) => {
          ban(hien); const moc1 = muot((ta - 0.45) / 1), tan = muot((this0.D - 0.25 - ta) / 0.4), H = this0.tayO(ta), dy = 3 * the.banh.dy, A = [BX - 6, BT - 226 + dy], P0 = cong3(A, [A[0] + 74, A[1] - 150], [H[0] + 215, H[1] - 74 + 50 * muot((ta - 2.6) / 0.8)], H)
          const lan = (k, pha) => (u) => { const [a, b] = P0(u), s = S(kep(u) * PI) * k * S(u * 9 - ta * 3.6 + pha); return [a + s * 0.25, b + s] }
          let d = '', n = ''
          if (moc1 > 0.02 && tan > 0.02) {
            const day = (u) => tron(11, 27, muot(u * 1.3)) * (1 + 0.42 * S(u * 13 - ta * 3.4) * S(kep(u) * PI)) * tan; d = mien(daiMem(lan(20, 1.9), (u) => 0.62 * day(u + 0.13), 0, 0.8 * moc1), HONG_NHAT) + mien(daiMem(lan(30, 0), day, 0, moc1), HONG)
            const t0 = lan(30, 0)(moc1), t1 = lan(30, 0)(moc1 - 0.04), goc1 = (Math.atan2(t0[1] - t1[1], t0[0] - t1[0]) * 180) / PI + 180, nang = muot((ta - 2.55) / 0.7), vay = khoang(ta, 1.35, 2.75, 0.2) * (0.5 - 0.5 * C((ta - 1.35) * 9.2)), k = nay((ta - 0.6) / 0.6) * tan
            d += `<g transform="translate(${f(t0[0])} ${f(t0[1])}) rotate(${f(tron(kep(goc1 > 180 ? goc1 - 360 : goc1, -30, 30), 0, nang))}) scale(${f(k * 100) / 100})">${tayHuong(tron(vay, 0.12 + 0.06 * S(ta * 2.3), nang), HONG)}</g>`
          }
          // Hai làn hơi mảnh bốc thẳng lên từ mặt bánh.
          for (const [X, pha] of [[-74, 0], [66, 2]]) for (const j of [0, 1]) { const u = vong(ta / 2.1 + pha * 0.21 + j * 0.5, 1), yy = BT - 214 - 120 * u; n += vach(`M${f(BX + X)} ${f(yy)}q${f(15 * S(u * 6 + pha))}-20 0-40t0-38`, HONG_NHAT, 11, `opacity="${f(S(u * PI) * kep(hien) * tan * 10) / 10}"`) }
          const bg = muot((ta - 3) / 0.6) * tan; sauG.innerHTML = (bg > 0.01 ? E(this0.bay(ta)[0], MY + 6, 190 - 40 * bg, 20, NEN_DAM, `opacity="${f(bg * 7) / 10}"`) : '') + n + (ta < 2.6 ? '' : d); g.innerHTML = ta < 2.6 ? d : ''
        }
      },
    },
    臭: {
      lon: ML, dat: MY, D: 9.2, vai: { tat: { ai: 'tatban', x: BX + 8, y: BT + 4, lon: 0.5 }, muc: { ai: 'mucmat', x: MX, them: ['mieng -41:1.3 1.75 khoc 2.35 leluoi 3 0 6.35 khoc 7.6 meo 8.9 0'] } },
      dien: ['0.5 muc nhin tat', '0.9 tat nhin muc', '1.05 muc mat tron 0.55', '1.62 muc mat hoang 0.5', '2.1 muc mat chat 2', '4.1 muc mat motT 0.45', '4.5 muc nhin trenphai', '4.55 muc mat hoang 1.3', '5.3 muc nhin xuongphai', '3.4 tat nhin ta', '4.4 tat nhin len', '5.1 tat nhin xuongtrai', '5.9 tat nhin muc', '6.1 tat mat vui 1.3', '5.85 muc nhin tat', '6.35 muc mat chat 1.25', '7.6 muc mat buon 1.4', '7.6 muc nhin ta', '7.7 tat nhin ta', '7.9 tat mat buon 1.1'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.tat, bit = khoang(ta, 2.25, 8.9, 0.22), quat = khoang(ta, 2.9, 4.4, 0.25), lui = muot((ta - 1.75) / 0.5), lui2 = len(ta, 6.4, 0.32)
        nin(vai.tat.m, q, ta, this.D, 0.3); vai.muc.m.x = MX - 22 * lui - 16 * lui2; p.dy -= 13 * xung(ta, 1.78, 2.12) + 16 * xung(ta, 6.38, 6.7); p.rot += -7 * lui * (1 - 0.5 * len(ta, 7.4, 0.5)) - 5 * lui2 * (1 - len(ta, 7.3, 0.5)); p.q += -0.07 * xung(ta, 1.7, 2) + 0.07 * rung(ta, 2.12, 17, 5) + 0.06 * khoang(ta, 2.5, 6.2, 0.4); p.dx += 0.9 * S(ta * 44) * (khoang(ta, 1.62, 2.4, 0.1) + 0.7 * khoang(ta, 6.4, 7.2, 0.15))
        // Tay này bịt mũi, tay kia quạt lia lịa.
        p.tay.P = phaTay(p.tay.P, { c: [2, -46], k: -1, dai: 46, tr: 1 }, bit); p.tay.T = phaTay(p.tay.T, { c: [-39 + 7 * S(ta * 17), -72 + 5 * C(ta * 17)], k: 0.7, dai: 52 }, quat)
        // Chiếc tất tưởng được chào nên nhảy lại gần một bước.
        const n = kep((ta - 6.12) / 0.4); q.dx -= 14 * muot(n); q.dy -= 15 * S(n * PI); q.q += 0.1 * rung(ta, 6.52, 17, 6) + 0.05 * xung(ta, 5.95, 6.15)
      },
      dung(x) {
        const ban = CHO_MUI(x), sauG = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), xanh = nhuom(x, 'muc', '#93a86a'); daNau(x.vai.muc.m)
        const RX = 548, RD = BT - 10
        return (ta, the, { hien }) => {
          ban(hien); const moc1 = muot((ta - 0.45) / 1), tan = muot((this1.D - 0.25 - ta) / 0.4), q = the.tat, dx = q.dx * 2.45, dy = q.dy * 2.45, A = [BX - 14 + dx, BT - 298 + dy], H = [x.vai.muc.m.x + 130, 520], P0 = cong3(A, [A[0] + 10, A[1] - 190], [H[0] + 210, H[1] - 230], H)
          const dx1 = 0.72 * len(ta, 1.7, 0.6) * (1 - len(ta, 8.6, 0.4)); xanh(dx1, muot((ta - 1.7) / 0.75)); mauTay(x.vai.muc.m, '#93a86a', dx1); let d = ''
          if (moc1 > 0.02 && tan > 0.02) {
            const lan = (k, pha, lech) => (u) => { const [a, b] = P0(u), s = S(kep(u) * PI) ** 0.7 * k * S(u * 11 - ta * 3.4 + pha); return [a + s * 0.5 + lech * u * 0.4, b + s + lech * u] }
            d += mien(daiMem(lan(30, 0, 0), (u) => tron(15, 34, muot(u)) * tan, 0, moc1), LUC) + mien(daiMem(lan(24, 2.4, 74), (u) => tron(9, 20, muot(u)) * tan, 0, kep(moc1 * 1.05 - 0.05)), LUC_NHAT)
            // Đầu làn khói là cụm mây lầy nhầy cuộn quanh mặt.
            const [a, b] = lan(30, 0, 0)(moc1); for (let i = 0; i < 6; i++) { const w = ta * 1.5 + i * 1.047; d += cham(f(a + 40 * C(w)), f(b + 26 * S(w) + (i % 2) * 16), f((27 + 7 * S(ta * 3 + i * 2)) * nay((ta - 0.7) / 0.5) * tan), i % 3 ? LUC : LUC_NHAT) }
          }
          for (let i = 0; i < 5; i++) { const u = vong(ta / 1.9 + i * 0.2, 1); d += cham(f(A[0] + (i % 2 ? 1 : -1) * (24 + 46 * u) + 10 * S(u * 7 + i)), f(A[1] - 6 - 130 * u), f((8 + 17 * u) * kep((1 - u) / 0.35) * kep(u / 0.15) * kep(hien) * tan), i % 2 ? LUC_NHAT : LUC) }
          sauG.innerHTML = d
          // Con ruồi bay ngang, gặp khói thì khựng lại, trợn mắt, rơi cái bộp.
          let r = ''; const v = ta - 3
          if (v > 0 && ta < this1.D - 0.1) {
            const u = kep(v / 1.55), roi = ta - 4.72, FX = tron(1000, RX, 1 - (1 - u) ** 1.6), FY = 250 + 46 * S(u * 11) + 40 * u
            if (roi < 0) { const cung = khoang(ta, 4.5, 4.75, 0.05); r = ruoi(FX + 5 * S(ta * 60) * cung, FY, cung > 0.5 ? 0.3 : ta, 2.2 * nay(v / 0.25), 10 * S(ta * 8), 0).replace('scale(', 'scale(-1 1) scale(') } else {
              const h = RD - 20 - 296, t1 = Math.sqrt(h / 1500), Y = roi < t1 ? 296 + 1500 * roi * roi : RD - 20 - 52 * Math.abs(S(kep((roi - t1) / 0.36) * PI)) * (roi < t1 + 0.36 ? 1 : 0), k = 2.2 * (1 - muot((ta - this1.D + 0.45) / 0.3))
              r = `<g transform="translate(${RX} ${f(Y)}) rotate(${f(roi < t1 ? roi * 700 : 4 * S(ta * 30) * khoang(ta, 5.6, 5.95, 0.1))})">${ruoi(0, 0, 0, k, 0, 1)}</g>` + toe(RX, RD, (roi - t1) / 0.3, { n: 5, r0: 40, r1: 74, a0: 200, a1: 340, w: 7 })
            }
          }
          g.innerHTML = r
        }
      },
    },
  })
  const this0 = CANH.香, this1 = CANH.臭

  /* ================= 饿 饱: cùng con mực, cùng cái ghế, cùng cái bàn. Một bên bụng lép, một bên bụng căng ================= */
  const AX = 354, AY = 756, AL = 4.75, TX = 762, TY = 672
  const GHE = vach('M196 470C206 560 214 650 218 742', GO_DAM, 26) + hop(170, 440, 214, 610, 16, GO) + vach('M230 768L206 902M420 768L442 902', GO_DAM, 24) + hop(196, 742, 456, 778, 15, GO)
  const batKhong = (x, y, k = 1, g = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(k * 100) / 100})">${mien('M-88-70C-84-30-58-12-34-8L-32 0H32L34-8C58-12 84-30 88-70Z', M.cham, `stroke="${GIAY}" stroke-width="6" stroke-linejoin="round" paint-order="stroke"`)}${mien('M-79-46Q0-32 79-46L73-33Q0-20-73-33Z', M.trang)}${E(0, -70, 88, 12, '#e9e2d0')}${E(0, -68, 74, 8, '#23446a')}</g>`
  const BAN_AN = (x) => {
    const s = san(x.sau, 800), gh = x.el(x.sau, 'g'), b = x.el(x.sau, 'g'); gh.innerHTML = `<g transform="translate(36 0)">${E(322, 904, 168, 15, NEN_DAM)}${GHE}</g>`; b.innerHTML = E(TX, 904, 220, 16, NEN_DAM) + hop(TX - 166, TY + 20, TX - 134, 904, 8, GO_DAM) + hop(TX + 134, TY + 20, TX + 166, 904, 8, GO_DAM) + hop(TX - 214, TY, TX + 214, TY + 36, 14, GO)
    return (hien) => { const z = kep(hien, 0, 1.1); s(hien); for (const g of [gh, b]) g.setAttribute('transform', `translate(0 904) scale(1 ${f(z * 100) / 100}) translate(0 -904)`), (g.style.opacity = kep(hien * 2)) }
  }
  /** Đùi gà rán, tâm ở (0, 0), cao khoảng 150, nghiêng sẵn. */
  const duiGa = `<g transform="rotate(38)">${vach('M0 30V74', '#d9c39a', 24) + cham(-10, 82, 15, '#d9c39a') + cham(10, 82, 15, '#d9c39a') + vach('M0 30V74', '#f8edd6', 14) + cham(-10, 82, 10, '#f8edd6') + cham(10, 82, 10, '#f8edd6')}${mien(outline([[0, -72], [32, -56], [45, -22], [34, 14], [12, 38], [-12, 38], [-34, 14], [-45, -22], [-32, -56]]), '#c0702c')}${mien(outline([[-8, -60], [-28, -44], [-34, -18], [-26, 2], [-20, -20], [-14, -40]]), '#e2a052')}${vach('M10-34L18-30M20-10L27-8M2-8L8-3', '#8f4c18', 5)}</g>`
  Object.assign(THE_TAY, { ombung: (s) => ({ c: [s * 9, -40], k: 1.2, dai: 56, tr: 1 }) })
  Object.assign(CANH, {
    饿: {
      lon: AL, dat: AY, D: 9.6, vai: { muc: { ai: 'mucbao', x: AX, them: ['mieng -59:1.25 1 meo 1.9 hau 2.5 luoi 4.55 ha 5.3 khoc 6.9 luon 9.2 0'] } },
      dien: ['0.4 muc nhin xuongphai', '0.95 muc mat buon 0.95', '1.05 muc nhin xuong', '1.9 muc nhin trenphai', '1.9 muc mat long 3.3', '5.2 muc mat hoang 0.55', '5.75 muc mat buon 1.6', '5.8 muc nhin xuongphai', '6.6 muc nhin xuong', '7.35 muc nhin trenphai', '7.35 muc mat long 1.85'],
      /** Mấy cơn cồn cào: [bắt đầu, dài, mạnh]. */
      COI: [[0.95, 0.85, 1], [3.2, 0.7, 0.7], [6.45, 1.05, 1.35]],
      lep(t) { const v = this.COI.reduce((a, [b, d, m]) => a + m * khoang(t, b, b + d, 0.12) * S((t - b) * 31), 0); return -0.98 * nay((t - 0.6) / 0.42) + 0.13 * v - 0.03 * S(t * 2.2) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, coi = this.COI.reduce((a, [b, d, k]) => a + k * khoang(ta, b, b + d, 0.1), 0), k = kep(this.lep(ta), -1.12, 0), voi = khoang(ta, 4.45, 5.15, 0.2), guc = len(ta, 5.55, 0.6)
        doiThan(m, thanBao(Math.max(-1.1, k) * muot((this.D - 0.05 - ta) / 0.4))); p.nhinRot *= 0.7; p.q += 0.05 * guc + 0.03 * coi * S(ta * 31); p.dx += 0.9 * S(ta * 43) * coi; p.rot += 4 * len(ta, 1, 0.5) + 9 * voi + 5 * guc; p.dat = 0
        p.chan = (i, [a, b]) => [a * 1.05 + 9 + 2 * S(ta * 1.7 + i), b + 7]
        // Hai tay ôm cái bụng lép, rồi với theo cái đùi gà, chụp hụt.
        const om = muot((ta - 2.1) / 0.35) * (1 - muot((ta - 9.1) / 0.3)), xoe = khoang(ta, 0.55, 2.5, 0.3); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 53, -33 + 1.5 * S(ta * 26) * coi], k: 0.8, dai: 48 }, xoe); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 13, -37 + s * 3 + 1.4 * S(ta * 26) * coi], k: 1.15, dai: 60, tr: 1 }, om)
        tayToi(vai, the, 'muc', 'P', [650, 330], voi, { k: 0.35 })
      },
      dung(x) {
        const ban = BAN_AN(x), g = x.el(x.truoc, 'g'), sauG = x.el(x.sau, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          ban(hien); const p = the.muc, rungB = 5 * S(ta * 40) * khoang(ta, 6.45, 7.5, 0.1), z = kep(nay((ta - 0.4) / 0.4)) * kep((9.4 - ta) / 0.25)
          sauG.innerHTML = z > 0.01 ? batKhong(TX - 44, TY + 3 - Math.abs(rungB), 1.02 * z, rungB * 0.6) + vach(`M${TX + 80} ${TY - 8}L${TX + 186} ${TY - 14}M${TX + 84} ${TY - 22}L${TX + 184} ${TY - 34}`, '#c0442f', 9 * z) : ''
          let d = ''; const B = m.raSan(p, [0, -40])
          // Bụng kêu ọc ọc: mấy vạch sóng rung hai bên eo.
          this2.COI.forEach(([a, dd, k]) => { const h = khoang(ta, a, a + dd, 0.12); if (h > 0.02) for (const s of [-1, 1]) for (const j of [0, 1]) { const X = B[0] + s * ((a < 2 ? 92 : 112) + 34 * j + 7 * S(ta * 30 + j)), L = (34 + 12 * j) * k; d += vach(`M${f(X)} ${f(B[1] - L)}q${f(s * 17)} ${f(L * 0.33)} 0 ${f(L * 0.66)}t0 ${f(L * 0.66)}t0 ${f(L * 0.66)}`, M.son, (9 - 2 * j) * h) } })
          // Nước miếng.
          const nm = khoang(ta, 2.6, 4.5, 0.25); if (nm > 0.02) { const [X, Y] = m.raSan(p, [7, -50]), L = 34 + 20 * S(ta * 2.4); d += vach(`M${f(X)} ${f(Y)}v${f(L * nm)}`, NUOC, 8 * nm) + cham(f(X), f(Y + L * nm + 4), f(8 * nm), NUOC) }
          // Bong bóng nghĩ có cái đùi gà; với tay chụp thì nó vỡ.
          const V = 4.98, kb = ta < V ? muot((ta - 1.35) / 0.55) : khoang(ta, 7.3, 9.4, 0.5), [HX, HY] = m.raSan(p, [16, -112]); if (kb > 0) d += `<g transform="translate(736 262) scale(1.38) translate(-736 -262)">` + bongNghi(736, 262, 736 + (HX + 40 - 736) / 1.38, 262 + (HY + 6 - 262) / 1.38, kb, `<g transform="translate(0 -2) rotate(${f(7 * S(ta * 2.6))}) scale(${f((0.98 + 0.05 * S(ta * 5)) * 100) / 100})">${duiGa}</g>` + [-1, 1].map((s) => vach(`M${s * 84} ${f(18 - 6 * S(ta * 3))}q9-11 0-22t0-22`, '#e0b98a', 6)).join(''), ta) + '</g>'
          d += toe(736, 262, (ta - V) / 0.45, { n: 11, r0: 90, r1: 220, w: 13 }); const v = (ta - V) / 0.5; if (v > 0 && v < 1) for (let i = 0; i < 7; i++) { const a = i * 0.9; d += cham(f(736 + C(a) * (60 + 110 * v)), f(262 + S(a) * (50 + 80 * v)), f(22 * (1 - v)), M.trang) }
          g.innerHTML = d
        }
      },
    },
  })
  const this2 = CANH.饿

  /* ================= 困: đầu gật ba lần, lần thứ ba gục hẳn ================= */
  const KY = 716, KS = 4.5
  Object.assign(CANH, {
    困: {
      lon: 5.1, dat: 846, D: 10.4, vai: { den: { x: 228, y: KY + 4, lon: 0.49 }, muc: { ai: 'mucmat', x: 588, them: ['mieng -40:1.35 0.75 hato 2.05 0 7.1 hau 10 0', 'nuocmat 1.5 2.5 long 15 -58'] } },
      dien: ['0.75 muc mat ngu 1.4', '2.15 muc mat lo 0.75', '2.9 muc mat ngu 0.62', '3.5 muc mat hoang 0.5', '4 muc nhin xuongphai', '4 muc mat lo 0.7', '4.7 muc mat ngu 0.75', '5.42 muc mat hoang 0.5', '5.92 muc mat lo 0.5', '6.42 muc mat ngu 9', '1 den nhin muc', '3.5 den mat tron 0.5', '5.45 den mat tron 0.5', '7.05 den mat tron 0.6', '7.9 den nhin ta', '8.7 den mat ngu 3'],
      /** Đầu gục tới đâu: 0 là thẳng, 1 là nằm hẳn xuống bàn. */
      guc: (t) => 0.2 * muot((t - 2.75) / 0.72) * (1 - nay((t - 3.48) / 0.16)) + 0.34 * muot((t - 4.5) / 0.9) * (1 - nay((t - 5.4) / 0.16)) + (t < 6.4 ? 0 : 0.16 * muot((t - 6.4) / 0.35) + 0.84 * kep((t - 6.62) / 0.4) ** 2),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, k = this.guc(ta), ngap = khoang(ta, 0.75, 2.1, 0.35), nga = kep((ta - 6.62) / 0.4), ngu = len(ta, 7.1, 0.4)
        p.q += -0.075 * ngap + 0.1 * rung(ta, 7.02, 17, 6) + 0.05 * (rung(ta, 3.5, 18, 6) + rung(ta, 5.42, 18, 6)) * -1 + 0.028 * S((ta - 7.1) * 2.4) * ngu; p.dy -= 10 * (xung(ta, 3.48, 3.76) + xung(ta, 5.4, 5.7))
        p.rot -= 3 * ngap; p.gy = tron(p.gy, 0.9, Math.min(1, k * 4) * (1 - nga)); p.gx = tron(p.gx, 0.3, Math.min(1, k * 3) * (1 - nga)); datGiua(m, p, tron(588, 600, muot(k)), tron(524, KY - 134, k) + 34 * S(kep(k) * PI) * (1 - nga), 78 * k); p.dat = 0
        // Hai tay chống trên mặt bàn, một tay che miệng lúc ngáp; gục rồi thì duỗi ra.
        p.tay.T = phaTay({ c: [-41, -34], k: 1, dai: 40 }, { c: [-20, 0], k: 0.6 }, nga); p.tay.P = phaTay({ c: [40, -34], k: 1, dai: 40 }, { c: [35, -84], k: 0.8, dai: 48 }, nga)
        p.tay.P = phaTay(p.tay.P, { c: [27, -30], k: 1.2, dai: 52, tr: 1 }, khoang(ta, 1.05, 2.05, 0.25)); nin(vai.den.m, the.den, ta, this.D, 0.5); the.den.dy -= 7 * xung(ta, 7.02, 7.25); the.den.rot += 6 * len(ta, 8.6, 0.9)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), sach = x.el(x.truoc, 'g'), b = x.el(x.truoc, 'g'), z = x.el(x.truoc, 'g'); s.innerHTML = hop(-20, 800, 1044, 1044, 0, NEN)
        sach.innerHTML = mien(goc([[-150, 0, 4], [-138, -30, 4], [0, -20, 2], [138, -30, 4], [150, 0, 4]]), M.son) + mien('M0-20C-30-46-90-52-136-38L-142-8C-96-18-34-14 0-2Z', M.trang) + mien('M0-20C30-46 90-52 136-38L142-8C96-18 34-14 0-2Z', M.trang) + vach('M-112-32Q-70-36-30-22M-114-21Q-70-25-30-12M30-22Q70-36 112-32M30-12Q70-25 114-21', '#cfc3a8', 4)
        b.innerHTML = E(512, 936, 430, 20, NEN_DAM) + hop(112, KY + 24, 912, 932, 12, GO_DAM) + hop(146, KY + 60, 878, 902, 10, '#91602f') + hop(70, KY, 954, KY + 44, 16, GO) + vach(`M100 ${KY + 13}H924`, GO_NHAT, 6)
        // Đèn học thức cùng mực, mực ngủ rồi thì đèn cũng gà gật và tự tắt.
        const den = x.vai.den.m, sg = (t) => (t < 0.9 ? 0 : t < 8.75 ? 1 : t < 8.85 ? 0.2 : t < 8.95 ? 1 : 0); den.mon[0].sang = sg; den.mon[1].song = (g, t) => { g.innerHTML = cham(22, -76, 15, sg(t) > 0.5 ? '#fff8dc' : '#cdbf9f') }
        return (ta, the, { hien }) => {
          const h = kep(hien, 0, 1.1), k = kep(hien); s.style.opacity = k; b.style.opacity = sach.style.opacity = kep(hien * 2.5); b.setAttribute('transform', `translate(0 ${f(300 * (1 - h))})`); sach.setAttribute('transform', `translate(336 ${f(KY + 4 + 300 * (1 - h))}) scale(0.8)`); let d = ''
          // Va xuống bàn: vạch toé; ngủ: zzz và bong bóng nước mũi phập phồng.
          d += toe(800, KY - 50, (ta - 7.02) / 0.35, { n: 6, r0: 90, r1: 150, a0: 200, a1: 345, w: 10 })
          const n = len(ta, 7.35, 0.5) * kep((10.15 - ta) / 0.2)
          if (n > 0) for (let i = 0; i < 3; i++) { const u = vong((ta - 7.35) / 2.7 + i / 3, 1), kz = 0.55 + 0.8 * u; if (ta - 7.35 < i * 0.9 - 0.01 && u > (ta - 7.35) / 2.7) continue; d += `<g transform="translate(${f(660 + 130 * u + S(u * 7) * 20)} ${f(440 - 280 * u)}) rotate(${f(S(u * 6) * 12)}) scale(${f(kz * 100) / 100})" opacity="${f(kep(S(u * PI) * 1.5) * n * 10) / 10}">${vach('M-24-28H24L-24 28H24', M.muc, 15)}</g>` }
          z.innerHTML = d
        }
      },
    },
  })

  /* ================= 痛: đau răng, má sưng, khăn buộc quanh đầu, lăn lộn khóc ================= */
  /** Hai má ửng cho mucbao, mặt nằm cao hơn mực thường. */
  DO_THEM.mabao = (k, a, b) => DO_THEM.maHong(k, a, b, '#ee7f92').map((q) => ({ ...q, ve: E(-21, -62, 6, 4, '#ee7f92') + E(21.6, -62.5, 6, 4, '#ee7f92') }))
  const MA_SUNG = outline([[12, -57], [24, -63], [40, -62], [52, -52], [54, -40], [46, -28], [32, -23], [13, -28]])
  Object.assign(DO_THEM, {
    /** Má sưng bên phải, phập phồng, nháy đỏ từ giây a tới giây b. */
    masung: (k, a, b) => ['sau', 'than'].map((lop) => ({ lop, thu: 2, goc: [18, -44], ve: '', song: (g, t) => {
      const u = nay((t - +a) / 0.55) * (1 - muot((t - +b) / 0.3)), r = 1 + 0.12 * S(((t - +a) / 0.9) * 2 * PI - PI / 2), n = nhapDo(+a + 0.2, +b)(t), bot = (c, m, them = '') => `<g transform="translate(${f(49 * (1 - c))} ${f(-44 * (1 - c))}) scale(${c})">${mien(MA_SUNG, m, them)}</g>`
      g.innerHTML = u < 0.02 ? '' : `<g transform="translate(18 -44) scale(${f(u * r * 100) / 100}) translate(-18 44)">${lop === 'sau' ? mien(MA_SUNG, MUC, vienGiay(6)) : mien(MA_SUNG, MUC) + bot(0.74, '#4a211b') + bot(0.54, '#8a2e24') + `<g opacity="${f(0.35 + 0.65 * n)}">${bot(0.36, '#e0402f')}</g>`}</g>`
    } })),
  })
  Object.assign(CANH, {
    痛: {
      lon: 5.3, dat: 868, D: 10, vai: { keo: { x: 862, y: 896, lon: 0.31 }, muc: { ai: 'mucmat', x: 446, them: ['khanrang', 'masung 0.55 9.6', 'mieng -38:1.35 1.05 khoc 3.25 rang 5.9 khoc 8 luon 9.6 0', 'nuocmat 1.6 3.3 dong 15 -57', 'nuocmat 6 9.5 dong 15 -57'] } },
      dien: ['0.4 muc nhin keo', '0.75 muc mat hoang 0.4', '1.15 muc mat chat 6.7', '0.7 keo nhin muc', '1.4 keo mat tron 0.8', '3.4 keo nhin muc', '3.45 keo mat hoang 2.2', '7.85 muc mat long 1.7', '7.9 muc nhin keo', '6.3 keo nhin ta', '7.2 keo nhin muc', '8 keo mat hoang 0.6', '8.75 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, q = the.keo, dau = khoang(ta, 1.1, 9.5, 0.2), lan = khoang(ta, 3.3, 5.95, 0.32), w = ta - 3.62, nhoi = xung(vong(ta - 0.75, 0.9), 0, 0.42) * dau
        p.nhinRot *= 0.5; p.q += 0.05 * nhoi * (1 - lan); p.rot += (-5 * khoang(ta, 1.1, 3.3, 0.25) + 3.5 * S(ta * 5.4) * khoang(ta, 1.4, 3.2, 0.3)) + 3 * S(ta * 4.4) * khoang(ta, 6.2, 7.9, 0.3); p.dx += 0.8 * S(ta * 45) * khoang(ta, 0.75, 1.3, 0.1)
        // Nằm lăn ra đất: sang trái, sang phải, rồi ngồi dậy khóc tiếp.
        if (lan > 0) { const v = S(kep(w / 2.05) * PI * 2), g = -82 * lan - 44 * v * lan; datGiua(m, p, 446 + (16 - 46 * v) * lan, tron(868 + m.tam * m.s, 648, lan) - 30 * S(kep((ta - 3.3) / 0.32) * PI), g); p.dat = 1 - lan } else { m.x = 446; m.y = 868 }
        p.chan = (i, [a, b]) => [a + lan * 9 * S(ta * 19 + i * 1.9), b + lan * (3 + 6 * S(ta * 23 + i * 2.3))]
        const om = khoang(ta, 0.95, 9.6, 0.25); p.tay.P = phaTay(p.tay.P, { c: [34, -26 + 1.5 * nhoi], k: 0.9, dai: 42, tr: 1 }, om); p.tay.T = phaTay(p.tay.T, { c: [-46 + 6 * S(ta * 15), -58 + 9 * C(ta * 15)], k: 0.8, dai: 50 }, Math.max(khoang(ta, 1.4, 3.2, 0.25) * 0.5, lan, khoang(ta, 6.2, 7.8, 0.25) * 0.5))
        // Viên kẹo, thủ phạm, rón rén chuồn dần ra sau.
        const n = kep((ta - 8.2) / 0.36), n2 = kep((ta - 8.65) / 0.36); q.dx += 5 * (muot(n) + muot(n2)); q.dy -= 14 * (S(n * PI) + S(n2 * PI)); q.dx += 0.9 * S(ta * 40) * khoang(ta, 3.5, 5.6, 0.2)
      },
      dung(x) {
        const s = san(x.sau, 800), v = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m; daNau(m, x.vai.keo.m)
        return (ta, the, { hien }) => {
          s(hien); const p = the.muc; let d = '', n = ''
          // Nước mắt chảy thành hai vũng.
          const vu = (0.35 * khoang(ta, 1.9, 9.6, 0.8) + 0.65 * khoang(ta, 6.2, 9.7, 1.6)); if (vu > 0.02) for (const k of [-1, 1]) n += E(446 + k * 176, 872, 96 * vu, 17 * vu, NUOC) + E(446 + k * 176 - 22, 868, 34 * vu, 4.5 * vu, '#b9dcf0')
          v.innerHTML = n
          // Tia nhức bắn ra từ cái má sưng.
          const [X, Y] = m.raSan(p, [40, -46]), a0 = p.rot + p.nhinRot + p.xoay, dam = khoang(ta, 0.95, 9.5, 0.2), u = vong(ta - 0.75, 0.9) / 0.9, k = kep(u / 0.12) * kep((0.75 - u) / 0.25) * dam
          if (k > 0.02) for (const b of [-50, -14, 22]) d += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(a0 + b)}) translate(${f(88 + 26 * muot(u))} 0) scale(${f(k * 100) / 100})">${vach('M0 0L20-11L25 9L48-3', M.son, 10)}</g>`
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 饱: cũng ghế ấy, bàn ấy, mà chồng bát đã cao ngất ================= */
  Object.assign(CANH, {
    饱: {
      lon: AL, dat: AY, D: 9.8, vai: { com: { ai: 'batcom', x: 1180, y: TY + 2, lon: 0.37, rieng: 1 }, muc: { ai: 'mucbao', x: AX, them: ['mieng -59:1.25 0.9 cuoi 3.05 ha 3.5 cuoi 4.75 meo 6.5 bi 8.1 cuoi 9.4 0', 'mabao 1 9.4'] } },
      dien: ['0.4 muc nhin xuongphai', '0.95 muc nhin ta', '1 muc mat ngu 1.95', '3 muc mat tron 0.5', '3.55 muc mat vui 0.85', '4.45 muc nhin phai', '4.75 muc mat hoang 0.75', '5.5 muc nhin com', '5.5 muc mat lo 1.05', '6.6 muc mat chat 1.35', '6.6 muc nhin trai', '8 muc nhin ta', '8.1 muc mat ngu 1.5', '4.4 com nhin muc', '4.6 com mat vui 0.9', '6.4 com nhin muc', '7.1 com mat buon 1.2'],
      /** Bát cơm mời thêm: thò vào, đẩy tới lần nữa, rồi tiu nghỉu rút lui. */
      moi: (t) => moc(t, [[0, 1190], [4.15, 1190], [4.65, 896], [6.1, 896], [6.35, 866], [7.35, 872], [8, 1190], [9.8, 1190]])[0],
      no(t) { return 1.02 * nay((t - 0.6) / 0.45) + 0.05 * S((t - 1.3) * 12.5) * khoang(t, 1.4, 2.9, 0.25) + 0.05 * S((t - 3.6) * 12.5) * khoang(t, 3.7, 4.6, 0.25) + 0.13 * rung(t, 3.08, 19, 3.6) + 0.05 * S((t - 8.2) * 9) * khoang(t, 8.3, 9.4, 0.3) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, k = this.no(ta) * muot((this.D - 0.05 - ta) / 0.4), nga = khoang(ta, 1, 9.5, 0.45), xua = khoang(ta, 5, 6.45, 0.22), che = khoang(ta, 6.5, 8.05, 0.22)
        doiThan(m, thanBao(kep(k, 0, 1.1))); p.nhinRot *= 0.6; p.rot += -5 * nga + 5 * khoang(ta, 4.7, 5.05, 0.15) - 2 * che; p.dat = 0; p.q += -0.05 * xung(ta, 2.8, 3.05) + 0.06 * rung(ta, 3.06, 17, 5)
        p.chan = (i, [a, b]) => [a * 1.3 + 8 + 2 * S(ta * 1.7 + i), b + 7]
        // Xoa bụng, vỗ bụng; có bát nữa thì xua tay, rồi bịt miệng.
        const v = ta * 6.25; for (const [t, d] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [d * (29 + 5 * C(v + d)), -36 + 6 * S(v + d)], k: 0.75, dai: 54, tr: 1 }, khoang(ta, 1.05, 9.5, 0.3))
        p.tay.P = phaTay(p.tay.P, { c: [62 + 13 * S(ta * 15), -66 + 3 * C(ta * 15)], k: 0.5, dai: 50 }, xua); p.tay.T = phaTay(p.tay.T, { c: [1, -57], k: 1, dai: 50, tr: 1 }, che); p.tay.P = phaTay(p.tay.P, { c: [64, -52], k: 0.4, dai: 48 }, che); p.dx += 1.1 * S(ta * 15) * xua
        const q = the.com, X = this.moi(ta); vai.com.m.x = X; q.hien = X < 1185 ? 1 : 0; q.dat = 0; q.dy -= 26 * muot((X - 900) / 60); q.rot += 3 * S(ta * 3.2)
      },
      dung(x) {
        const ban = BAN_AN(x), sauG = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m, tua = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          ban(hien); const z = kep(nay((ta - 0.4) / 0.4)) * kep((9.6 - ta) / 0.25); let d = '', c = ''
          // Chồng bát nghiêng dần theo độ cao, ợ một cái là rung rinh.
          for (let i = 0; i < 8; i++) { const k = kep(nay((ta - 0.3 - i * 0.07) / 0.3)) * z, l = i * i * (0.62 * S(ta * 1.7) + 2.2 * rung(ta, 3.1 + i * 0.02, 17, 2.4)) + (i % 2 ? 7 : -6); if (k > 0.01) c += batKhong(TX - 44 + l, TY + 3 - i * 38, 1.02 * k, (i % 2 ? 2.4 : -2) + i * (0.5 * S(ta * 1.7) + 1.6 * rung(ta, 3.1, 17, 2.4))) }
          sauG.innerHTML = c
          const X = this3.moi(ta); tua.innerHTML = X < 1185 ? mien(khucTua([1120, 470], [X + 150, 470], [X + 46, TY - 62 - 26 * 1.7 * muot((X - 900) / 60)], (u) => 22 - 6 * u + 8 * Math.exp(-(((u - 0.93) / 0.12) ** 2))), M.muc) : ''
          const [mx, my] = m.raSan(the.muc, [4, -57]); for (let i = 0; i < 3; i++) { const u = (ta - 3.12 - i * 0.13) / 0.95; if (u > 0 && u < 1) d += `<circle cx="${f(mx + 74 + (120 + i * 26) * muot(u))}" cy="${f(my - 20 - 190 * u - i * 12)}" r="${f((26 - i * 6) * nay(u * 3) * kep((1 - u) / 0.12))}" fill="none" stroke="${M.trang}" stroke-width="7"/>` }
          // Vạch bóng căng trên bụng.
          const B = m.raSan(the.muc, [-34, -47]), B1 = m.raSan(the.muc, [-44, -37]), B2 = m.raSan(the.muc, [-46, -25]), h = khoang(ta, 1, 9.4, 0.2); if (h > 0.02) d += vach(`M${f(B[0])} ${f(B[1])}Q${f(B1[0])} ${f(B1[1])} ${f(B2[0])} ${f(B2[1])}`, '#6d675e', 10 * h)
          g.innerHTML = d
        }
      },
    },
  })
  const this3 = CANH.饱

  /* ================= 渴: dốc ngược bình chỉ còn một giọt, trong đầu là cốc nước mát ================= */
  const VO = '#d6e6e8', VO_DAM = '#8fb0b8'
  /** Bình nước rỗng, miệng bình ở (0, 0), thân chĩa lên trên, dài 190. */
  const binh = mien(goc([[-17, -2, 5], [-17, -34, 5], [-46, -62, 18], [-46, -190, 20], [46, -190, 20], [46, -62, 18], [17, -34, 5], [17, -2, 5]]), VO, `stroke="${VO_DAM}" stroke-width="8" stroke-linejoin="round"`) + hop(-24, -12, 24, 6, 6, M.cham) + vach('M-28-76V-164', M.trang, 9) + vach('M18-96H36M18-122H36M18-148H36', VO_DAM, 5)
  /** Cốc nước mát trong bong bóng: đá, ống hút, giọt đọng. */
  const cocMat = (t) => mien('M24-78L44-122L70-126', 'none', `stroke="${M.son}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"`) + mien(goc([[-52, -84, 6], [52, -84, 6], [42, 70, 12], [-42, 70, 12]]), '#e8f3f5', `stroke="${VO_DAM}" stroke-width="7"`) + mien(`M-46 ${f(-50 + 3 * S(t * 3))}Q0 ${f(-50 - 7 * S(t * 3 + 1))} 46 ${f(-50 - 3 * S(t * 3))}L38 64H-38Z`, '#6db4dc') + [[-16, -42, 12], [14, -34, -16], [-4, -10, 30]].map(([X, Y, g], i) => `<g transform="translate(${X} ${f(Y + 3 * S(t * 3 + i))}) rotate(${f(g + 5 * S(t * 2 + i))})">${hop(-13, -13, 13, 13, 4, '#d9eff7')}</g>`).join('') + giotNho(-58, 6 + 26 * vong(t / 2.2, 1), 6 * kep((1 - vong(t / 2.2, 1)) * 4), GIOT) + giotNho(56, -28 + 34 * vong(t / 2.7 + 0.4, 1), 6 * kep((1 - vong(t / 2.7 + 0.4, 1)) * 4), GIOT) + cham(-12, 26, 5.5, M.muc) + cham(12, 26, 5.5, M.muc)
  Object.assign(CANH, {
    渴: {
      lon: 5.2, dat: 884, D: 9.6, vai: { muc: { ai: 'mucmat', x: 520, them: ['mieng -41:1.35 0.7 luoi 2.35 ha 4.05 khoc 4.75 meo 6.6 luoi 9.2 0'] } }, GIOT: [2.75, 3.6, 3.86],
      dien: ['0.5 muc nhin trenphai', '0.75 muc mat lo 1.55', '2.35 muc nhin trenphai', '2.4 muc mat long 1.65', '4.05 muc mat hoang 0.65', '4.75 muc nhin phai', '4.75 muc mat gian 0.8', '5.55 muc nhin phai', '6.55 muc mat buon 0.9', '6.6 muc nhin xuong', '7.45 muc nhin trentrai', '7.45 muc mat long 1.75'],
      /** Miệng bình ở đâu (toạ độ riêng của mực) và bình nghiêng bao nhiêu (0 là miệng chúc xuống). */
      binh: (t) => moc(t, [[0, 52, -52, 180], [0.75, 52, -52, 180], [1.35, 50, -74, 14], [4.75, 50, -74, 14], [5.25, 36, -57, -62], [6.15, 36, -57, -62], [6.6, 56, -40, 60], [9.6, 56, -40, 60]]),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, lac = khoang(ta, 1.5, 2.3, 0.1) + 1.3 * khoang(ta, 4.15, 4.75, 0.1), tho1 = khoang(ta, 0.8, 1.4, 0.2) + khoang(ta, 6.8, 9.2, 0.3)
        p.nhinRot *= 0.6; p.rot += 4 * khoang(ta, 1.2, 4.7, 0.4); p.q += 0.06 * len(ta, 6.6, 0.5) * (1 - len(ta, 9.1, 0.4)) + 0.022 * S(ta * 13) * tho1 + 0.02 * S(ta * 28) * lac; p.dy -= 9 * xung(ta, 3.84, 4.1)
        this.lac = 7 * S(ta * 28) * lac; const [a, b, g] = this.binh(ta), w = (g * PI) / 180, tay = [a - S(-w) * 24 + 3, b - C(w) * 24 + this.lac * 0.8]; this.M = m.raSan(p, [a, b + this.lac * 0.8]); this.g = g
        if (ta < 6.62) p.tay.P = phaTay(p.tay.P, { c: tay, k: 0.8, dai: 52, tr: 1 }, len(ta, 0.35, 0.35)); else p.tay.P = phaTay({ c: tay, k: 0.8, dai: 52 }, THE_TAY.ep(1), len(ta, 6.62, 0.3))
        p.tay.T = phaTay(p.tay.T, { c: [-8, -33], k: 1.1, dai: 54, tr: 1 }, khoang(ta, 0.7, 1.5, 0.25) + khoang(ta, 6.9, 9.1, 0.3))
      },
      dung(x) {
        const K0 = this, s = san(x.sau, 800), g = x.el(x.truoc, 'g'), sauB = x.el(x.truoc, 'g'), kho = nhuom(x, 'muc', '#a58a66'), m = x.vai.muc.m; daNau(m); const [H0, H1, H2] = this.GIOT
        return (ta, the, { hien }) => {
          s(hien); const p = the.muc, K = 0.3 * khoang(ta, 0.5, 9.3, 0.5); kho(K); mauTay(m, '#a58a66', K); let o = ''; const [bx, by] = K0.M, z = kep(nay((ta - 0.35) / 0.35)) * kep((9.4 - ta) / 0.25)
          // Buông tay, cái bình rơi xuống lăn đi một đoạn.
          const r = ta - 6.62; let X = bx, Y = by, gg = K0.g; if (r > 0) { const u = kep(r / 0.36), v = kep((r - 0.36) / 0.7); X = tron(bx, 748, u) + 44 * (1 - (1 - v) ** 2); Y = tron(by, 822, u * u) - 22 * S(kep((r - 0.36) / 0.26) * PI); gg = tron(60, 92, u) }
          const b = z > 0.01 ? `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(gg)}) scale(${f(z * 0.94 * 100) / 100})">${binh}</g>` : ''
          // Lưỡi thè dài ra hứng một giọt cuối cùng.
          const luoi = khoang(ta, 2.45, 4.05, 0.22), tip = m.raSan(p, [46, -36]), goc1 = m.raSan(p, [2, -38]); if (luoi > 0.02) { const e = [tron(goc1[0], bx + 8, luoi), tron(goc1[1], tip[1], luoi)]; o += mien(khucTua(goc1, [tron(goc1[0], e[0], 0.55), Math.max(goc1[1], e[1]) + 46 * luoi], e, (u) => 21 - 3 * u + 7 * Math.exp(-(((u - 0.92) / 0.14) ** 2))), '#d4607f') + vach(`M${f(goc1[0] + 8)} ${f(goc1[1] + 10)}Q${f(tron(goc1[0], e[0], 0.5))} ${f(Math.max(goc1[1], e[1]) + 36 * luoi)} ${f(e[0] - 20)} ${f(e[1] + 6)}`, '#b3486a', 5 * luoi) }
          const Yg = tip[1] - 14; if (ta > H0 - 0.5 && ta < H2) { const u = kep((ta - H0 + 0.5) / 0.9), v = kep((ta - H1) / (H2 - H1)); o += giotNho(bx + 1 + 2 * S(ta * 21) * (1 - v), tron(by + 15, Yg, v * v), 17 * nay(u), GIOT) + cham(f(bx - 4), f(tron(by + 17, Yg, v * v)), f(4.4 * u), '#d8edf7') }
          const h = (ta - H2) / 1; if (h > 0 && h < 1) for (let i = 0; i < 6; i++) { const e = h * 1.15 - i * 0.04; if (e > 0 && e < 1) o += cham(f(bx + 8 + (i - 2.5) * 13 + 16 * S(e * 6 + i)), f(Yg - 130 * e), f((9 + 13 * e) * kep((1 - e) / 0.4)), M.trang) }
          g.innerHTML = b + o
          const kb = muot((ta - 0.65) / 0.55) * kep((9.35 - ta) / 0.25), [hx, hy] = m.raSan(p, [-20, -112]), dap = 1.18 + 0.05 * S(ta * 4) * khoang(ta, 7.4, 9.2, 0.3)
          sauB.innerHTML = kb > 0.01 ? `<g transform="translate(224 236) scale(${f(dap * 100) / 100}) translate(-212 -236)">${bongNghi(212, 236, 212 + (hx - 34 - 212) / dap, 236 + (hy + 4 - 236) / dap, kb, `<g transform="translate(-6 14) scale(0.84)">${cocMat(ta)}</g>`, ta)}</g>` : ''
        }
      },
    },
  })
  Object.assign(NHIN, { trentrai: [-0.6, -0.85] })

  /* ================= 累: vác bao nặng, mỗi bước pin tụt một vạch, hết pin thì bẹp dí ================= */
  const BUOC_X = [[0.55, 322], [1.1, 348], [1.85, 396], [2.65, 440], [3.5, 484]], SAP = 4.35
  /** Bao tải, tâm ở (0, 0), bán kính chừng 118. mo: 1 mở mắt, 0 nhắm. */
  const baoTai = (mo) => mien(outline([[-14, -92, 0.5], [-36, -128, 0.6], [-12, -120, 0.6], [6, -134, 0.6], [22, -120, 0.6], [44, -126, 0.6], [22, -92, 0.5], [84, -62], [122, 8], [108, 78], [58, 104, 0.8], [-54, 104, 0.8], [-108, 80], [-122, 6], [-80, -62]]), '#b98a55', `stroke="${GIAY}" stroke-width="9" paint-order="stroke"`) + vach('M-22-90Q4-78 28-91', '#7a5630', 13) + mien(goc([[44, 22, 5], [92, 16, 5], [96, 62, 5], [48, 68, 5]]), '#d8b27a') + vach('M44 34L38 35M46 50L40 51M58 15L57 9M76 13L75 7M97 30L103 29M99 48L105 47', '#7a5630', 4.5) + vach('M-76-34C-92-14-98 8-96 30', '#d8b27a', 8) + [-1, 1].map((k) => (mo > 0.5 ? cham(-14 + k * 25, -6, 8.5, M.trang) : vach(`M${-14 + k * 25 - 10}-8q10 9 20 0`, M.trang, 6))).join('')
  Object.assign(CANH, {
    累: {
      lon: 4.7, dat: 872, D: 9.8, vai: { muc: { ai: 'mucmat', x: 322, them: ['mieng -41:1.35 0.7 rang 1.5 ha 1.95 rang 2.35 ha 2.75 rang 3.2 leluoi 4.35 luoi 9.4 0', 'mohoi 0.7 4.35 ban'] } },
      dien: ['0.4 muc nhin phai', '0.7 muc mat chat 0.75', '1.45 muc mat lo 0.45', '1.9 muc mat chat 0.5', '2.4 muc mat lo 0.3', '2.7 muc mat chat 0.5', '3.2 muc mat buon 1.05', '4.3 muc mat xx 0.8', '5.1 muc mat lo 1.4', '6.5 muc mat chat 0.85', '7.35 muc mat ngu 2.3', '4.4 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, B = BUOC_X; let i = 0; while (i < B.length - 1 && ta >= B[i + 1][0]) i++; const u = kep((ta - B[i][0]) / 0.42), truoc = i ? B[i - 1][1] : 322, sap = kep((ta - SAP) / 0.3) ** 2, day = khoang(ta, 6.45, 7.3, 0.3), het = len(ta, 9.35, 0.35), tho2 = S(ta * 7.4) * khoang(ta, 4.9, 9.3, 0.4), run = S(ta * 46) * (0.9 * khoang(ta, 0.6, SAP, 0.2) * (1 - u * 0.4) + 1.2 * day)
        m.x = tron(truoc, B[i][1], muot(u)) + 34 * sap; const k = S(u * PI) * (ta > 0.55 && ta < SAP ? 1 : 0), cong1 = khoang(ta, 0.35, SAP + 0.1, 0.35)
        p.nhinRot *= 0.4; p.rot += (17 + 5 * k + 5 * len(ta, 3, 1)) * cong1 * (1 - sap); p.q += (0.07 + 0.06 * k + 0.05 * len(ta, 2.6, 1.2)) * cong1 * (1 - sap); p.dx += run
        // Hết pin: đổ sụp, bẹp như cái bánh, thở phập phồng; gượng dậy một lần không nổi.
        const bep = sap * (1 - het); p.q += bep * (0.5 - 0.17 * day) + 0.13 * rung(ta, SAP + 0.3, 15, 5) + 0.05 * rung(ta, 7.32, 16, 6) + 0.02 * tho2; this.bep = bep; this.day = day
        p.chan = (j, [a, b]) => { const w = j === (i % 2 ? 1 : 3) || j === (i % 2 ? 4 : 0) ? 1 : 0; return [a * (1 + 0.32 * bep) + (w ? 9 * S(u * PI) * k : 0), b - (w ? 8 * k : 0)] }
        const om = khoang(ta, 0.3, SAP + 0.05, 0.3); p.tay.T = phaTay(p.tay.T, { c: [-38, -96], k: 0.7, dai: 62 }, om); p.tay.P = phaTay(p.tay.P, { c: [47 + 5 * S(ta * 4.2), -9], k: 0.7 }, om); p.tay.T = phaTay(p.tay.T, { c: [-58, -7], k: 0.4 }, bep); p.tay.P = phaTay(p.tay.P, { c: [58, -7 - 5 * day], k: 0.4 }, bep)
      },
      dung(x) {
        const K0 = this, s = san(x.sau, 800), bao = x.el(x.sau, 'g'), pin = x.el(x.truoc, 'g'), m = x.vai.muc.m; daNau(m); const nh = nhapDo(1.75, 9.2)
        return (ta, the, { hien }) => {
          s(hien); const p = the.muc, z = kep(nay((ta - 0.3) / 0.4)) * kep((9.55 - ta) / 0.3), A = m.raSan(p, [-38, -117]), T = m.raSan(p, [0, -119]), b = K0.bep, rg = 9 * rung(ta, SAP + 0.32, 15, 4)
          bao.innerHTML = z > 0.01 ? `<g transform="translate(${f(tron(A[0], T[0], b))} ${f(tron(A[1], T[1] - 104, b) - rg)}) rotate(${f(tron(-12 + 4 * S(ta * 5), 3, b) + 1.5 * S(ta * 46) * K0.day)}) scale(${f(z * 1.14 * 100) / 100})">${baoTai(ta > SAP + 0.3 && ta < 6.1 ? 1 : 0)}</g>` : ''
          // Cục pin trên đầu: ba vạch, hai, một, rồi rỗng và nháy đỏ.
          const n = ta < 1.1 ? 3 : ta < 1.85 ? 2 : ta < 3.5 ? 1 : 0, do1 = n < 2, kp = kep(nay((ta - 0.45) / 0.4)) * kep((9.4 - ta) / 0.25), PX = m.x + 172 * (1 - b) + 6 * b, PY = 176, giat = [1.1, 1.85, 3.5].reduce((a, q) => a + xung(ta, q, q + 0.26), 0), mau = do1 ? `color-mix(in srgb, #e0402f ${Math.round(35 + 65 * nh(ta))}%, #7d2a22)` : n === 2 ? '#e0a42c' : '#6b9a4f'
          pin.innerHTML = kp < 0.01 ? '' : `<g transform="translate(${f(kep(PX, 200, 800))} ${PY}) rotate(${f(5 * S(ta * 34) * giat)}) scale(${f(kp * (1 + 0.1 * giat) * 100) / 100})">${hop(124, -26, 148, 26, 8, do1 ? '#7d2a22' : M.muc)}${hop(-128, -62, 128, 62, 18, M.trang, `stroke="${do1 ? '#7d2a22' : M.muc}" stroke-width="15"`)}${Array.from({ length: Math.max(n, 1) }, (_, i) => (n ? hop(-108 + i * 74, -43, -108 + i * 74 + 62, 43, 8, mau) : hop(-108, -43, -92, 43, 6, mau))).join('')}${n ? '' : mien('M14-44L-18 6H4L-8 44L30-10H8Z', mau)}</g>`
        }
      },
    },
  })

  /* ================= 鲜: con cá tươi rói nhảy tanh tách trên khay đá ================= */
  const CX = 392, DA_Y = 706, NHAY = [[0.95, 0.5, 120, 0], [1.6, 0.64, 165, 360], [3.2, 0.46, 100, 0], [3.75, 0.64, 165, -360], [5.7, 0.5, 110, 0], [7.4, 0.64, 160, 360]]
  const VIEN_DA = Array.from({ length: 22 }, (_, i) => { const hang = i < 12 ? 0 : 1, j = hang ? i - 12 : i; return { x: hang ? 140 + j * 56 : 108 + j * 51, y: hang ? 734 : 778, r: 38 + ((i * 7) % 4) * 4, g: (i * 37) % 60 - 30, m: ['#cfe8f1', '#e3f3f8', '#b9dcea'][i % 3] } })
  Object.assign(CANH, {
    鲜: {
      lon: 4.5, dat: 868, D: 9.4, vai: { muc: { ai: 'mucmat', x: 816, lon: 0.87, y: 880, them: ['mieng -41:1.35 1.3 ha 2.4 luoi 5.95 khoc 6.6 leluoi 9 0', 'maHong 2.4 9 #ee7f92'] }, ca: { ai: 'conca', x: CX, y: DA_Y + 14, lon: 0.89 } },
      dien: ['0.3 ca mat long 1.95', '0.5 muc nhin ca', '1.1 muc mat tron 1.2', '2.3 muc mat sao 1.3', '2.3 ca mat vui 0.8', '3.1 ca mat long 1.7', '3.6 muc mat ngu 1.1', '4.7 muc mat long 1.2', '4.9 ca nhin muc', '4.8 ca mat nhayP 0.7', '5.55 ca mat long 1.1', '5.95 muc mat chat 0.8', '6.75 muc mat sao 2.2', '6.7 ca mat vui 0.7', '7.4 ca mat long 1.7'],
      sua(the, ta, vai) {
        const p = the.ca, q = the.muc, m = vai.ca.m; p.dat = 0; p.nhinRot *= 0.5; let quay = 0; p.rot += 4 * S(ta * 2.3)
        for (const [a, d, h, g] of NHAY) { const u = kep((ta - a) / d); p.dy -= (h * S(u * PI)) / m.s; quay += g * muot(u) * (u < 1 ? 1 : 0); p.q += 0.1 * xung(ta, a - 0.16, a + 0.02) - 0.07 * S(u * PI) + 0.12 * rung(ta, a + d, 19, 8); p.rot += 15 * S((ta - a) * 25) * khoang(ta, a, a + d + 0.1, 0.12) }
        p.xoay = quay; q.nhinRot *= 0.7; q.q += 0.018 * S(ta * 9) * khoang(ta, 2.5, 5.8, 0.4) + 0.05 * rung(ta, 6, 18, 6); q.rot -= 5 * khoang(ta, 2.4, 5.8, 0.5); q.dy -= 8 * xung(ta, 5.95, 6.2); q.dx -= 5 * khoang(ta, 3.4, 5.9, 0.5) - 4 * khoang(ta, 5.95, 6.7, 0.15)
        for (const [t, d] of [['T', -1], ['P', 1]]) q.tay[t] = phaTay(q.tay[t], { c: [d * 34, -72 + 2 * S(ta * 8 + d)], k: 1.1, dai: 50 }, khoang(ta, 2.35, 5.9, 0.3) + khoang(ta, 6.8, 8.9, 0.3))
      },
      dung(x) {
        const s = san(x.sau, 800), khay = x.el(x.sau, 'g'), da = x.el(khay, 'g'), g = x.el(x.truoc, 'g'), truocG = x.el(x.truoc, 'g'), m = x.vai.muc.m; daNau(m)
        khay.insertAdjacentHTML('afterbegin', E(388, 900, 352, 20, NEN_DAM) + hop(98, 840, 134, 902, 8, '#6f7a7d') + hop(642, 840, 678, 902, 8, '#6f7a7d'))
        const VIENT = hop(48, 792, 728, 856, 20, '#9fadb0') + vach('M78 812H698', '#cfd8da', 8)
        /** Lát chanh cho ra dáng quầy cá. */
        const CHANH = `<g transform="translate(652 706) rotate(14)">${chanhLat(40)}</g>`
        return (ta, the, { hien }) => {
          s(hien); const h = kep(hien, 0, 1.1); khay.setAttribute('transform', `translate(0 902) scale(1 ${f(h * 100) / 100}) translate(0 -902)`); khay.style.opacity = kep(hien * 3)
          da.innerHTML = VIEN_DA.map((v) => [v, NHAY.reduce((a, [b, d]) => a + 26 * xung(ta, b + d - 0.02 + Math.abs(v.x - CX) * 0.0004, b + d + 0.24 + Math.abs(v.x - CX) * 0.0004) * kep(1.2 - Math.abs(v.x - CX) / 330), 0)]).map(([v, n]) => `<g transform="translate(${v.x} ${f(v.y - n)}) rotate(${f(v.g + n * 0.6)})">${hop(-v.r, -v.r, v.r, v.r, 13, v.m)}${vach(`M${-v.r + 13} ${-v.r + 26}V${-v.r + 13}H${-v.r + 28}`, M.trang, 6)}</g>`).join('') + CHANH
          truocG.innerHTML = `<g transform="translate(0 902) scale(1 ${f(h * 100) / 100}) translate(0 -902)" opacity="${kep(hien * 3)}">${VIENT}</g>`
          let d = ''
          // Nước bắn: mỗi lần bật lên và rơi xuống một chùm.
          for (const [a, dd, hh] of NHAY) for (const [t0, lon1] of [[a + 0.03, 0.75], [a + dd, 1]]) { const u = (ta - t0) / 0.75; if (u <= 0 || u >= 1.1) continue; for (let i = 0; i < 11; i++) { const k = (i / 10) * 2 - 1, c = (120 + hh * 0.7) * lon1 * (0.6 + 0.4 * C(k * 1.4) + 0.14 * S(i * 5.1)), v = u / (0.8 + 0.2 * C(i * 2.3)); if (v < 1) d += giotNho(CX + k * 245 * v * lon1 + k * 110, DA_Y - 4 * c * v * (1 - v), (11 + 5 * Math.abs(S(i * 2.7))) * kep((1 - v) / 0.18), i % 3 ? GIOT : '#d8edf7', k * 50 * (1 - 2 * v)) } }
          // Cái quẫy đuôi hắt nước trúng mặt mực.
          for (let i = 0; i < 7; i++) { const u = (ta - 5.66 - i * 0.022) / 0.36, [mx, my] = m.raSan(the.muc, [(i - 3) * 7, -60 + (i % 3) * 9]); if (u > 0 && u < 1) d += giotNho(tron(CX + 210, mx, u), tron(620, my, u) - 150 * S(u * PI), 17, GIOT, 70); const v = (ta - 6.02) / 1.1; if (v > 0 && v < 1) d += giotNho(mx, my + 120 * v * v, 13 * kep((1 - v) / 0.3), GIOT) }
          // Vảy lấp lánh, dính theo cá.
          const c = the.ca, mc = x.vai.ca.m; [[-6, -64, 0], [20, -48, 0.55], [-30, -34, 1.05], [48, -66, 1.5], [2, -30, 1.9]].forEach(([X, Y, o], i) => { const v = vong(ta - o, 2.3), k = xung(v, 0, 0.62) * khoang(ta, 0.7, 9, 0.2); if (k > 0.02) { const [a, b] = mc.raSan(c, [X, Y]); d += sao(a, b, (44 + 8 * (i % 2)) * k, M.trang) } })
          // Nước miếng tong tỏng.
          const nm = khoang(ta, 2.7, 5.85, 0.3) + khoang(ta, 7, 8.9, 0.3); if (nm > 0.02) { const [X, Y] = m.raSan(the.muc, [6, -31]), L = 46 + 26 * S(ta * 2.6); d += vach(`M${f(X)} ${f(Y)}v${f(L * nm)}`, NUOC, 9 * nm) + cham(f(X), f(Y + L * nm + 4), f(9 * nm), NUOC) }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 味: nếm bốn món, mỗi món một mặt, mặt sau xoá mặt trước ================= */
  const VT = [0.55, 2.45, 4.35, 6.25], VY = 836, VBAN = 772
  /** Vẽ một vật có sẵn thành hình đứng yên, chân ở (0, 0). nham: mắt nhắm tới đâu. */
  const hinhVat = (ten, nham = 0) => {
    const d = NHAN_VAT[ten], q = d.mon('mau').filter((o) => !o.song), id = maId('hv'), lop = (n) => q.filter((o) => o.lop === n).map((o) => o.ve).join(''), { giua = 0, x, y, to = 1 } = d.mat, mm = typeof d.mauMat === 'object' ? d.mauMat.mau : d.mauMat ?? M.trang
    return `<clipPath id="${id}"><path d="${d.than.D}"/></clipPath>${lop('sau')}${mien(d.than.D, d.mau.mau, vienGiay(5))}<g clip-path="url(#${id})">${lop('ao')}</g>${lop('than')}${[-1, 1].map((k) => E(giua + k * x, y, 2.9 * to, 2.9 * to * (1 - 0.88 * nham), mm)).join('')}`
  }
  const MON_NEM = [
    { x: 146, cao: 72, k: 1.42, ve: (n) => hinhVat('keo', n) },
    { x: 366, cao: 98, k: 1.42, ve: (n) => `<g transform="translate(0 -49)">${chanhLat(49)}${[-1, 1].map((k) => E(k * 13, 2, 4.4, 4.4 * (1 - 0.88 * n), M.muc)).join('')}</g>` },
    { x: 662, cao: 134, k: 1.26, ve: (n) => hinhVat('otdo', n) },
    { x: 872, cao: 124, k: 1.26, ve: (n) => hinhVat('lomuoi', n) },
  ]
  Object.assign(CANH, {
    味: {
      lon: 5.2, dat: VY, D: 10.4, vai: { muc: { ai: 'mucmat', x: 512, them: ['mieng -41:1.4 0.95 leluoi 1.35 cuoito 2.85 leluoi 3.25 bi 4.75 leluoi 5.1 hato 6.65 leluoi 7.05 leluoi 8.7 luoi 9.9 0', 'maHong 1.35 2.9 #f0798c', 'khoitai 5.35 6.7', 'mohoi 5.2 6.6 ban', 'maHong 8.8 10 #f0798c'] } },
      dien: [VT.map((t) => [`${t} muc nhin xuong`, `${t + 0.4} muc mat ngu 0.38`, `${t + 0.8} muc nhin ta`]), '0.35 muc nhin ta', '1.35 muc mat tim 1.45', '3.25 muc mat motT 1.4', '5.15 muc mat hoang 0.4', '5.55 muc mat lua 1.05', '7.05 muc mat hoang 0.45', '7.5 muc mat chat 0.95', '8.45 muc mat xoay 0.6', '9.05 muc mat vui 1.1'].flat(2),
      sua(the, ta, vai) {
        const p = the.muc; p.dat = 0; p.nhinRot *= 0.5; for (const t of VT) { p.q -= 0.05 * xung(ta, t + 0.42, t + 0.62); p.q += 0.06 * xung(ta, t + 0.6, t + 0.85) }
        // Ngọt thì tan chảy, đung đưa; chua thì rúm lại; cay thì phồng rung; mặn thì rùng mình.
        const ng = khoang(ta, 1.35, 2.75, 0.25), ch = khoang(ta, 3.22, 4.6, 0.12), ca = khoang(ta, 5.15, 6.6, 0.2), ma = khoang(ta, 7.05, 8.4, 0.12)
        p.rot += 6 * S((ta - 1.35) * 4.4) * ng - 8 * ch; p.q += 0.05 * ng + (0.17 + 0.03 * S(ta * 40)) * ch - (0.09 + 0.02 * S(ta * 36)) * ca + 0.06 * ma; p.dx += 1 * S(ta * 45) * ch + 0.9 * S(ta * 52) * ca + 1.5 * S(ta * 40) * ma; p.dy -= 12 * xung(ta, 5.12, 5.4) + 9 * xung(ta, 7.05, 7.3) + 8 * xung(ta, 9.1, 9.4)
        const gio2 = Math.max(khoang(ta, 1.72, 2.4, 0.2), khoang(ta, 5.55, 6.12, 0.2)); p.tay.T = phaTay(p.tay.T, { c: [-44, -76], k: 1, dai: 54 }, gio2); p.tay.P = phaTay(p.tay.P, { c: [44, -76], k: 1, dai: 54 }, gio2); p.tay.T = phaTay(p.tay.T, { c: [-33, -42], k: 1.3, dai: 50 }, khoang(ta, 3.65, 4.2, 0.2))
        // Tay đang đưa món ăn thì vẽ ở lớp trước bàn, tay gốc thu vào trong người.
        VT.forEach((t, i) => { const d = i < 2 ? -1 : 1, k = d < 0 ? 'T' : 'P'; p.tay[k] = phaTay(p.tay[k], { c: [d * 14, -24], k: 0.2, dai: 20, nghi: false }, khoang(ta, t - 0.14, t + 1.16, 0.1)) })
      },
      dung(x) {
        const m = x.vai.muc.m, b = x.el(x.truoc, 'g'), g = x.el(x.truoc, 'g'), mau = [['#e6c93a', 3.2, 4.7, 0.42], ['#c93a2e', 5.1, 6.75, 0.92], ['#e9e4da', 7.02, 8.55, 0.42]].map(([c, a, d, k]) => [nhuom(x, 'muc', c), a, d, k])
        b.innerHTML = hop(-20, VBAN, 1044, 1064, 0, GO_NHAT) + hop(-20, 944, 1044, 1064, 0, GO) + vach('M40 800H300M700 922H980M120 916H260', '#b87b45', 5)
        return (ta, the, { hien }) => {
          const h = kep(hien, 0, 1.1); b.setAttribute('transform', `translate(0 ${f(280 * (1 - h))})`); b.style.opacity = kep(hien * 3); for (const [n, a, d, k] of mau) n(k * khoang(ta, a, d, 0.3), a === 5.1 ? muot((ta - 5.1) / 0.55) : undefined)
          const p = the.muc, mi = m.raSan(p, [0, -41]), nhuomTay = ta > 3.1 && ta < 4.4 ? '#6f6424' : ta > 5.05 && ta < 6.6 ? '#bb372c' : ta > 6.95 && ta < 7.9 ? '#74706a' : '#1d1a16'; let d = '', tay = ''
          MON_NEM.forEach((q, i) => {
            const T = VT[i], z = kep(nay((ta - 0.35 - i * 0.09) / 0.35)) * kep((10.25 - ta) / 0.25), u = muot((ta - T - 0.2) / 0.28) * (1 - muot((ta - T - 0.8) / 0.24)), Y0 = 890 + (i === 1 || i === 2 ? 14 : 0), Y1 = 668 + q.cao * q.k + 8 * S((ta - T) * 22) * khoang(ta, T + 0.48, T + 0.8, 0.08), X = tron(q.x, 512, u), Y = tron(Y0, Y1, u) - 70 * S(u * PI) * (ta < T + 0.6 ? 1 : 0.7), vui = khoang(ta, T + 1.25, T + 1.9, 0.1)
            if (z < 0.01) return; d += E(q.x, Y0 - 2, 84 * z, 15 * z, '#efe8d8') + E(q.x, Y0 - 4, 62 * z, 9 * z, '#dcd2bb')
            const hinh = `<g transform="translate(${f(X)} ${f(Y - 5 - 12 * vui * Math.abs(S((ta - T) * 9)))}) rotate(${f((i === 2 ? 10 : 0) * u + 5 * S(ta * 9) * vui)}) scale(${f(q.k * z * 100) / 100})">${q.ve(kep(khoang(ta, T + 0.45, T + 0.85, 0.08) + xung(vong(ta + i * 0.9, 3.1), 0, 0.16)))}</g>`
            // Tay đưa món lên miệng, vẽ trước bàn.
            const v = khoang(ta, T - 0.12, T + 1.18, 0.16); if (v > 0.02) { const s1 = i < 2 ? -1 : 1, A = m.raSan(p, [s1 * 22, -38]), den = [X + s1 * 44 * q.k * (i > 1 ? 0.55 : 0.85), Y - q.cao * q.k * 0.42], c = [tron(A[0] + s1 * 60, den[0], v), tron(A[1] + 90, den[1], v)], w = rongTay(3.7, 2.7, 2.6); tay += hinh + mien(khucTua(A, [(A[0] + c[0]) / 2 + s1 * 40 * u, Math.max(A[1], c[1]) + 26], c, (t) => w(t) * m.s * kep(v * 3)), nhuomTay, `stroke="${GIAY}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"`) } else d += hinh
          })
          d += tay
          // Ngọt: tim bay. Cay: phun lửa. Mặn: hạt muối rơi quanh miệng.
          for (let i = 0; i < 4; i++) { const u = (ta - 1.45 - i * 0.2) / 1.1; if (u > 0 && u < 1) d += `<path transform="translate(${f(512 + (i % 2 ? 1 : -1) * (150 + 60 * u + i * 12))} ${f(430 - 190 * u + i * 26)}) rotate(${f(14 * S(u * 7 + i))}) scale(${f(5.6 * nay(u * 3) * kep((1 - u) / 0.25) * 10) / 10})" d="M0 5.400C-8.200-.600-6.500-6.200-3-6C-1.200-5.900 0-4.400 0-3.500C0-4.400 1.200-5.900 3-6C6.500-6.200 8.200-.600 0 5.400Z" fill="#e8637a"/>` }
          const lua = khoang(ta, 5.5, 6.6, 0.14); if (lua > 0.02) { const L = 250 * lua * (1 + 0.1 * S(ta * 31)), w = 84 * (1 + 0.1 * S(ta * 23 + 1)), nl = (k, c) => mien(`M${f(mi[0] - 18 * k)} ${f(mi[1] + 8)}C${f(mi[0] - w * 1.25 * k)} ${f(mi[1] + L * 0.45 * k)} ${f(mi[0] - w * k)} ${f(mi[1] + L * 0.8 * k)} ${f(mi[0] - w * 0.55 * k + 12 * S(ta * 27))} ${f(mi[1] + L * k)}Q${f(mi[0] - w * 0.32 * k)} ${f(mi[1] + L * 0.78 * k)} ${f(mi[0] - 8 * k)} ${f(mi[1] + L * 1.12 * k + 10 * S(ta * 35))}Q${f(mi[0] + w * 0.3 * k)} ${f(mi[1] + L * 0.76 * k)} ${f(mi[0] + w * 0.6 * k + 12 * S(ta * 29 + 2))} ${f(mi[1] + L * 0.97 * k)}C${f(mi[0] + w * k)} ${f(mi[1] + L * 0.7 * k)} ${f(mi[0] + w * 1.25 * k)} ${f(mi[1] + L * 0.4 * k)} ${f(mi[0] + 18 * k)} ${f(mi[1] + 8)}Z`, c); d += nl(1, '#e8622c') + nl(0.68, '#f6b83c') + nl(0.36, '#fbeaa8') }
          for (let i = 0; i < 12; i++) { const u = (ta - 7.05 - i * 0.07) / 0.8, k = ((i * 0.618) % 1) * 2 - 1; if (u > 0 && u < 1) d += `<g transform="translate(${f(mi[0] + k * (50 + 80 * u))} ${f(mi[1] + 6 - 90 * S(u * PI) * (0.5 + 0.5 * ((i * 0.38) % 1)) + 120 * u * u)}) rotate(${f(i * 40 + u * 200)})">${hop(-8, -8, 8, 8, 2, M.trang)}</g>` }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 醉: loạng choạng, ôm cây cột tưởng là bạn ================= */
  Object.assign(NHAN_VAT, {
    /** Cột đèn đường, đủ rộng để có mắt. */
    cotden: vat('Cột đèn', 78, 206, goc([[-31, 0, 5], [-27, -16, 5], [-15, -20, 3], [-13, -146, 2], [-22, -150, 3], [-30, -190, 5], [-20, -196, 3], [0, -206, 6], [20, -196, 3], [30, -190, 5], [22, -150, 3], [13, -146, 2], [15, -20, 3], [27, -16, 5], [31, 0, 5]]), { x: 6.6, y: -129, to: 1.25 }, () => [
      { lop: 'than', thu: 0, goc: [0, -170], ve: mien(goc([[-16, -154, 3], [-22, -186, 3], [22, -186, 3], [16, -154, 3]]), '#f7dc8c') + vach('M0-184V-156', '#dfb950', 3) },
      { lop: 'than', thu: 1, goc: [0, -120], ve: vach('M-14-104H14M-14-28H14', '#7f9c98', 4) }], { mau: { mau: '#48615f' } }),
  })
  const DI_SAY = [[0, 300], [0.5, 300], [1.15, 362], [1.65, 318], [2.4, 430], [2.85, 392], [3.55, 500], [9.6, 506]], OM_SAY = 3.5
  Object.assign(CANH, {
    醉: {
      lon: 4.7, dat: 880, D: 9.8, vai: { cot: { ai: 'cotden', x: 716, y: 872, lon: 0.86 }, muc: { ai: 'mucmat', x: 300, them: ['mieng -41:1.35 0.6 cuoi 1.55 hau 1.85 cuoi 2.95 hau 3.2 cuoito 4.7 cuoi 5.35 cuoito 6.45 hau 6.8 cuoi 9.5 0', 'maHong 0.4 9.6 #f0647a'] } },
      dien: ['0.3 muc mat xoay 3.3', '3.6 muc mat vui 1.2', '4.8 muc mat xoay 2.1', '6.9 muc mat ngu 2.7', '1 cot nhin muc', '3.5 cot mat hoang 0.7', '4.3 cot nhin muc', '4.9 cot nhin ta', '4.95 cot mat do 1.4', '6.5 cot nhin muc', '7.3 cot nhin ta', '7.4 cot mat ngu 0.5', '8.1 cot mat vui 1.3', '3.8 muc nhin phai'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, q = the.cot, X = moc(ta, DI_SAY)[0], om = khoang(ta, OM_SAY - 0.25, 9.55, 0.3), tuot = len(ta, 6.9, 1.1), di = 1 - len(ta, OM_SAY - 0.1, 0.25), nac = xung(ta, 1.5, 1.85) + xung(ta, 2.9, 3.2) + xung(ta, 6.4, 6.75), co = khoang(ta, 4.5, 6.7, 0.3)
        nin(vai.cot.m, q, ta, this.D, 0.15); q.rot += 4 * rung(ta, OM_SAY, 13, 3) + 0.9 * S(ta * 6.2) * co; m.x = X
        // Chân đi một đằng, đầu lảo đảo một nẻo.
        p.nhinRot = 0; p.rot += (15 * S(ta * 4.6) + 5 * S(ta * 7.3 + 1)) * di * muot(ta / 0.6) + (15 + 3 * S(ta * 6.2) * co) * om; p.q += 0.03 * Math.abs(S(ta * 6)) * di + 0.13 * tuot - 0.07 * nac + 0.05 * rung(ta, OM_SAY, 17, 5); p.dy -= 9 * nac
        const dq = (X - 300) / m.s; p.chan = (i, [a, b]) => { const k = 2 * PI * ((dq / 26 + i * 0.4) % 1); return [a + 5 * C(k) * di * muot(ta / 0.5), b - Math.max(0, S(k)) * 7 * di * (Math.abs(moc(ta + 0.02, DI_SAY)[0] - X) > 0.1 ? 1 : 0)] }
        const Y = 530 + 130 * tuot + 10 * S(ta * 12) * khoang(ta, 4.7, 6.2, 0.3)
        if (om > 0) { tayToi(vai, the, 'muc', 'P', [778, Y + 66 + 6 * S(ta * 12)], om, { k: 0.3, tr: 1 }); tayToi(vai, the, 'muc', 'T', [758, 776 + 26 * tuot], om, { k: 0.8, dai: 80, tr: 1 }) }
        p.tay.T = phaTay({ c: [-45 + 4 * S(ta * 4.6), -46 + 8 * S(ta * 4.6 + 1)], k: 0.8, dai: 48 }, p.tay.T, om)
      },
      dung(x) {
        const s = san(x.sau, 800), sauG = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m; daNau(m, x.vai.cot.m)
        return (ta, the, { hien }) => {
          s(hien); const p = the.muc; let d = '', n = ''; const z = kep(nay((ta - 0.3) / 0.35)) * kep((9.6 - ta) / 0.25)
          // Hồ lô rượu: cầm lủng lẳng, ôm bạn thì buông rơi, lăn dưới đất nhỏ nốt vài giọt.
          const T = m.raSan(p, p.tay.T.c), r = ta - OM_SAY + 0.3; let X = T[0] - 6, Y = T[1] + 96, gg = 10 * S(ta * 4.6 + 2); if (r > 0) { const A = [330, 640], u = kep(r / 0.36), v = kep((r - 0.36) / 0.9); X = tron(A[0], 250, u) - 56 * (1 - (1 - v) ** 2); Y = tron(A[1], 902, u * u) - 30 * S(kep((r - 0.36) / 0.3) * PI); gg = tron(10, -96, u) }
          n += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(gg)}) scale(${f(1.08 * z * 100) / 100})">${hinhVat('holo', ta > OM_SAY ? 1 : 0)}</g>`; const vu = len(ta, 3.9, 1) * kep((9.6 - ta) / 0.3); if (vu > 0.02) n = E(104, 908, 52 * vu, 10 * vu, '#e2a052') + n
          if (r > 0) sauG.innerHTML = n; else { sauG.innerHTML = ''; d += n }
          // Nấc: bong bóng bay ra.
          for (const [t0, k] of [[1.6, 0], [1.75, 1], [3, 0], [3.15, 1], [6.5, 0], [6.65, 1]]) { const u = (ta - t0) / 1; if (u > 0 && u < 1) { const [a, b] = m.raSan(p, [0, -44]); d += `<circle cx="${f(a - 90 - 46 * u - k * 44 + 10 * S(u * 8))}" cy="${f(b - 60 - 210 * u + k * 20)}" r="${f((k ? 15 : 24) * nay(u * 3) * kep((1 - u) / 0.12))}" fill="none" stroke="${M.trang}" stroke-width="7"/>` } }
          // Sao quay quanh đầu.
          const q = khoang(ta, 0.5, 6.8, 0.3), D0 = m.raSan(p, [0, -112]); if (q > 0.02) for (let i = 0; i < 4; i++) { const a = ta * 3.2 + i * 1.571, sauLung = S(a) < 0; d += sauLung ? '' : `<g transform="translate(${f(D0[0] + 150 * C(a))} ${f(D0[1] + 30 * S(a) - 8)}) rotate(${f(ta * 90)}) scale(${f(4.4 * q * (0.85 + 0.15 * S(a)) * 100) / 100})">${mien('M0-6.200L1.600-2.200L5.900-1.900L2.600.900L3.600 5L0 2.700L-3.600 5L-2.600.900L-5.900-1.900L-1.600-2.200Z', '#f3bf3f')}</g>` }
          // Tim cho người bạn mới.
          for (let i = 0; i < 3; i++) { const u = (ta - 4 - i * 0.75) / 1.5; if (u > 0 && u < 1) d += `<path transform="translate(${f(620 + 26 * S(u * 6 + i) - i * 30)} ${f(300 - 170 * u)}) scale(${f(6.4 * nay(u * 3) * kep((1 - u) / 0.2) * 10) / 10})" d="M0 5.400C-8.200-.600-6.500-6.200-3-6C-1.200-5.900 0-4.400 0-3.500C0-4.400 1.200-5.900 3-6C6.500-6.200 8.200-.600 0 5.400Z" fill="#e8637a"/>` }
          const nz = khoang(ta, 7.6, 9.5, 0.3); if (nz > 0.02) for (let i = 0; i < 2; i++) { const u = vong((ta - 7.6) / 1.9 + i / 2, 1); if (i && ta < 8.5) continue; const [a, b] = m.raSan(p, [-10, -122]); d += `<g transform="translate(${f(a - 60 - 60 * u + S(u * 7) * 14)} ${f(b - 20 - 170 * u)}) scale(${f((0.6 + 0.6 * u) * 100) / 100})" opacity="${f(kep(S(u * PI) * 1.5) * nz * 10) / 10}">${vach('M-22-26H22L-22 26H22', M.muc, 14)}</g>` }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 病: nằm giường, khăn đắp trán, ngậm nhiệt kế, hắt hơi một cái là văng hết ================= */
  const HAT = 3.72
  Object.assign(CANH, {
    病: {
      lon: 5.3, dat: 936, D: 9.8, vai: { muc: { ai: 'mucmat', x: 512, them: ['mieng -41:1.35 0.6 bi 2.7 ha 2.95 hau 3.1 ha 3.3 hau 3.42 hato 3.95 khoc 4.45 luon 7 bi 9.6 0', 'maHong 0.5 9.6 #ec5a50'] } },
      dien: ['0.4 muc mat lo 2.2', '2.65 muc mat motT 0.45', '3.1 muc mat chat 1.15', '4.25 muc mat xx 0.4', '4.65 muc nhin trenphai', '4.65 muc mat hoang 0.55', '5.2 muc nhin phai', '5.2 muc mat lo 1.6', '6.8 muc nhin ta', '6.8 muc mat buon 1.1', '7.9 muc mat ngu 1.8'],
      sua(the, ta, vai) {
        const p = the.muc, ngua = 0.35 * khoang(ta, 2.68, 2.98, 0.12) + 0.65 * khoang(ta, 3.08, 3.32, 0.1) + khoang(ta, 3.38, HAT, 0.12), hat = rung(ta, HAT, 12, 4.2); p.dat = 0; p.nhinRot *= 0.5
        p.rot += -4 * khoang(ta, 0.4, 9.5, 0.4) + 5 * hat; p.q -= 0.075 * ngua; p.q += 0.24 * Math.exp(-Math.max(0, ta - HAT) * 5) * (ta > HAT ? kep((ta - HAT) / 0.06) : 0) + 0.022 * S(ta * 4.2) * khoang(ta, 0.6, 2.6, 0.3); p.gy -= 0.5 * ngua; p.dy -= 3 * ngua
        const run = khoang(ta, 6.7, 9.3, 0.3) + 0.5 * khoang(ta, 1.4, 2.4, 0.3); p.dx += 0.9 * S(ta * 48) * run; p.tay.T = phaTay(p.tay.T, { c: [-26, -20], k: 0.8 }, 1); p.tay.P = phaTay(p.tay.P, { c: [26, -20], k: 0.8 }, 1)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), gi = x.el(x.sau, 'g'), m = x.vai.muc.m, chan = x.el(x.truoc, 'g'), g = x.el(x.truoc, 'g'), om = nhuom(x, 'muc', '#9fb08a')
        s.innerHTML = hop(-20, 830, 1044, 1044, 0, NEN); gi.innerHTML = hop(118, 356, 906, 960, 44, GO_DAM) + hop(148, 388, 876, 960, 30, GO) + hop(92, 322, 146, 990, 20, GO_DAM) + hop(878, 322, 932, 990, 20, GO_DAM) + mien(outline([[196, 520], [230, 440], [512, 412], [794, 440], [830, 520], [812, 700], [512, 730], [212, 700]]), M.trang) + vach('M236 640Q250 560 240 500M786 640Q772 560 786 500', '#ddd3bf', 7)
        /** Chăn: mép trên ở y, gợn theo w. */
        const veChan = (y, w, ta) => { const L = Array.from({ length: 13 }, (_, i) => { const X = 104 + i * 68, gan = Math.exp(-(((X - 512) / 210) ** 2)); return [X, y - 34 * gan + w * S(i * 1.25 - ta * 13) * 13] }), top = L.map(([a, b]) => `${f(a)} ${f(b)}`).join('L'), duoi1 = L.map(([a, b]) => `${f(a)} ${f(b + 62)}`).reverse().join('L'); return mien(`M${top}L936 1000L88 1000Z`, M.lam, `stroke="${M.lam}" stroke-width="16" stroke-linejoin="round"`) + mien(`M${top}L${duoi1}Z`, '#e9f0f2', 'stroke="#e9f0f2" stroke-width="16" stroke-linejoin="round"') + [[214, 900], [342, 940], [470, 890], [600, 936], [728, 892], [840, 942]].map(([a, b]) => cham(a, b, 15, '#8fb9d3')).join('') + hop(80, 976, 944, 1064, 14, GO_DAM) }
        const NK = `${vach('M0 0H112', GIAY, 36)}${vach('M0 0H112', '#fffdf6', 26)}${vach('M0 0H112', '#c9d6d8', 26, 'opacity=".45"')}`
        return (ta, the, { hien }) => {
          const h = kep(hien, 0, 1.1), k = kep(hien), p = the.muc; s.style.opacity = k; gi.style.opacity = kep(hien * 3); gi.setAttribute('transform', `translate(0 1000) scale(1 ${f(h * 100) / 100}) translate(0 -1000)`)
          om(0.42 * khoang(ta, 0.35, 9.5, 0.5)); const keo = len(ta, 6.9, 0.5) * (1 - len(ta, 9.35, 0.35)), w = 1.6 * Math.exp(-Math.max(0, ta - HAT) * 2.2) * (ta > HAT ? 1 : 0) + 0.45 * khoang(ta, 6.9, 9.3, 0.3); chan.style.opacity = kep(hien * 3); chan.innerHTML = `<g transform="translate(0 ${f(260 * (1 - h))})">${veChan(806 - 34 * keo, w, ta)}</g>`
          let d = ''; const z = kep(nay((ta - 0.4) / 0.4)) * kep((9.55 - ta) / 0.25)
          // Khăn mát trên trán: hắt hơi thì bay lên, rơi xuống lệch che nửa mắt.
          const b = ta - HAT, bay = kep(b / 0.75), lech = b > 0 ? 1 : 0, KX = tron(0, 11, lech * muot(bay)), KY1 = -82 - 46 * S(bay * PI) + 6 * lech * muot(bay), KG = 200 * S(bay * PI) * 0.4 + 17 * lech * muot(bay) + 6 * rung(ta, HAT + 0.75, 15, 5), [a0, b0] = m.raSan(p, [KX, KY1])
          if (z > 0.01) d += `<g transform="translate(${f(a0)} ${f(b0)}) rotate(${f(p.rot + KG)}) scale(${f(z * 100) / 100})">${mien(outline([[-128, -26, 0.6], [0, -40], [128, -26, 0.6], [134, 18, 0.6], [112, 40, 0.6], [0, 26], [-112, 40, 0.6], [-134, 18, 0.6]]), M.trang, vienGiay(8))}${vach('M-116 14Q0-6 116 14', '#cfe2e6', 8)}${vach('M-88-12Q-50-20-20-21', '#dfe9ea', 6)}</g>`
          for (let i = 0; i < 2; i++) { const u = vong(ta / 1.7 + i * 0.5, 1), [a, b1] = m.raSan(p, [i ? 25 : -26, -72]); if (b < 0) d += giotNho(a, b1 + 60 * u * u, 9 * kep(u * 5) * kep((1 - u) * 4) * z, GIOT) }
          // Nhiệt kế ngậm trong miệng, cột đỏ dâng dần; văng lên, xoay tít, rồi cắm phập xuống chăn.
          const M0 = m.raSan(p, [4, -40]), ve2 = (day) => `${NK}${vach(`M14 0H${f(14 + 78 * day)}`, '#e0402f', 11)}${cham(4, 0, 17, '#e0402f')}${vach('M50-9V-3M66-9V-3M82-9V-3', '#8d999c', 3.5)}`, DX = 806, DY = 800, tb = 1.35
          if (b < 0) d += z > 0.01 ? `<g transform="translate(${f(M0[0])} ${f(M0[1])}) rotate(${f(-15 + 3 * S(ta * 5) + 10 * khoang(ta, 2.7, HAT, 0.1) * S(ta * 30))}) scale(${f(1.32 * z * 100) / 100})">${ve2(kep(0.15 + 0.85 * muot((ta - 0.7) / 1.5)))}</g>` : ''
          else { const u = kep(b / tb), cx = tron(M0[0], DX, u), cy = tron(690, DY, u) - 1900 * u * (1 - u) * 1.05, g1 = u < 1 ? tron(-15, -810, u) : -810 + 16 * rung(ta, HAT + tb, 24, 4), zz = kep((9.55 - ta) / 0.25); d += `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(g1)}) scale(${f(1.32 * zz * 100) / 100})">${ve2(1)}</g>` }
          // Hắt xì: chùm giọt li ti và vạch gió.
          if (b > 0 && b < 0.9) { const [mx, my] = m.raSan(p, [0, -40]); d += toe(mx, my, b / 0.42, { n: 13, r0: 90, r1: 330, w: 15 }); for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * PI + 0.2, u = b / (0.6 + 0.3 * ((i * 0.618) % 1)); if (u < 1) d += giotNho(mx + C(a) * (60 + 330 * muot(u)), my + S(a) * (50 + 230 * muot(u)) + 60 * u * u, (10 + (i % 3) * 3) * kep((1 - u) / 0.3), i % 2 ? '#8fcbe8' : '#cfe6f1', 0) } }
          // Mũi thò lò.
          const mu = khoang(ta, 4.5, 9.4, 0.4); if (mu > 0.02) { const [a, b1] = m.raSan(p, [3, -50]), L = (24 + 12 * S(ta * 3.1)) * mu; d += vach(`M${f(a)} ${f(b1)}v${f(L)}`, '#a9d3b0', 11 * mu) + cham(f(a), f(b1 + L), f(9 * mu), '#a9d3b0') }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 疼: vấp chân bàn, nín một nhịp, rồi ôm chân nhảy lò cò ================= */
  const VAP = 1.08, KEU = 1.72, NGOI = 5.3
  Object.assign(CANH, {
    疼: {
      lon: 4.8, dat: 872, D: 9.8, vai: { ban: { x: 778, y: 880, lon: 0.55 }, muc: { ai: 'mucmat', x: 206, them: ['mieng -41:1.35 0.3 hau 1.05 0 1.7 hato 2.6 khoc 3.4 rang 4.2 khoc 5.3 meo 5.75 hau 7.45 bi 9.5 0', `nuocmat ${KEU + 0.2} 5.2 giot 15 -57`, 'nuocmat 5.4 9.4 long 15 -57'] } },
      dien: ['0.1 muc nhin len', '0.25 muc mat vui 0.75', '1.06 muc mat hoang 0.68', '0.8 muc nhin ta', '1.72 muc mat chat 3.55', '5.3 muc nhin xuongphai', '5.3 muc mat buon 2.1', '7.45 muc nhin ban', '7.45 muc mat gian 1.35', '8.85 muc mat buon 0.7', '8.85 muc nhin xuongphai', '0.7 ban nhin muc', '1.06 ban mat tron 0.65', '1.9 ban nhin muc', '3.2 ban mat buon 1.6', '5.6 ban nhin muc', '7.55 ban nhin len', '7.6 ban mat tron 0.5', '8.6 ban nhin muc', '8.65 ban mat buon 0.8'],
      /** Mực ở đâu: tung tăng đi tới, vấp, nhảy lò cò quanh quẩn, ngồi phịch xuống. */
      nhay: [[1.72, 468, 420, 76], [2.2, 420, 362, 40], [2.66, 362, 326, 40], [3.12, 326, 362, 44], [3.58, 362, 416, 44], [4.04, 416, 366, 40], [4.5, 366, 328, 40], [4.96, 328, 356, 30]],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, q = the.ban, di = kep((ta - 0.2) / (VAP - 0.2)), KX = 468; nin(vai.ban.m, q, ta, this.D, 0.1); q.rot += 7 * rung(ta, VAP, 20, 5); q.dy -= 6 * xung(ta, VAP, VAP + 0.25); q.dx += 4 * rung(ta, VAP, 17, 6)
        if (ta < KEU) { const X = tron(206, KX, di); datChan(vai, the, 'muc', X, 872, X - 206, ta < VAP ? khoang(ta, 0.15, VAP + 0.05, 0.1) : 0, 30); p.dy -= 5 * Math.abs(S(di * PI * 3)) * (ta < VAP ? 1 : 0); p.rot += 8 * xung(ta, VAP - 0.05, VAP + 0.35) - 5 * len(ta, VAP + 0.12, 0.2); p.q += 0.06 * rung(ta, VAP, 22, 6) - 0.05 * len(ta, 1.35, 0.35); p.dx += 1 * S(ta * 50) * len(ta, 1.35, 0.3); this.chanX = null }
        else { const N = this.nhay; let i = 0; while (i < N.length - 1 && ta >= N[i + 1][0]) i++; const [t0, a, b, h] = N[i], d = (N[i + 1]?.[0] ?? NGOI) - t0, u = kep((ta - t0) / (d * 0.86)); m.x = tron(a, b, muot(u)); m.y = 872; p.dy -= h / m.s * S(u * PI); p.q += -0.06 * S(u * PI) + 0.1 * xung(ta, t0 + d * 0.84, t0 + d) ; p.rot += ((b > a ? 1 : -1) * 7 * S(u * PI) - 8) * (1 - len(ta, NGOI, 0.25)); p.bong = S(u * PI) * 0.5 }
        const nho = nay((ta - KEU + 0.05) / 0.25), ngoi = len(ta, NGOI, 0.25) * (1 - len(ta, 9.35, 0.35)), om = nho * (1 - len(ta, 9.35, 0.35)); p.q += 0.1 * ngoi + 0.1 * rung(ta, NGOI + 0.2, 16, 5); p.nhinRot *= 0.5
        // Chân đau (chân ngoài cùng bên phải) duỗi tới chân bàn, rồi co lên cho hai tay ôm.
        const dau = [46 + 4 * ngoi, -25 + 13 * ngoi], cu = p.chan, buoc = len(ta, VAP - 0.18, 0.16) * (1 - nho); p.chan = (i, c) => { const e = cu ? cu(i, c) : c; if (i === 4) return [tron(tron(e[0], 31, buoc), dau[0], om), tron(tron(e[1], -5, buoc), dau[1], om)]; return [e[0] + (om ? (ngoi ? -6 : 3) * om : 0), e[1]] }
        this.ngon = [tron(tron(24, 33, buoc), dau[0] + 5, om), tron(tron(-6, -7, buoc), dau[1] - 1, om)]
        const thoi = khoang(ta, 5.8, 7.35, 0.25); p.tay.P = phaTay(p.tay.P, { c: [dau[0] - 5, dau[1] - 11], k: 0.9, dai: 46, tr: 1 }, om); p.tay.T = phaTay(p.tay.T, { c: [-47 + 6 * S(ta * 17), -72 + 9 * C(ta * 17)], k: 0.9, dai: 54 }, om * (1 - ngoi)); p.tay.T = phaTay(p.tay.T, { c: [-46, -4], k: 0.8 }, ngoi); p.rot += 5 * thoi; p.gy = tron(p.gy, 0.8, thoi)
        if (ta < VAP) for (const [t, d] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [d * (47 + 3 * S(ta * 14)), -30 - 9 * S(ta * 14 + d)], k: 0.9 }, kep(ta / 0.3))
      },
      dung(x) {
        const K0 = this, s = san(x.sau, 800), g = x.el(x.truoc, 'g'), nh = nhapDo(1.3, 9.4), m = x.vai.muc.m; daNau(m, x.vai.ban.m)
        return (ta, the, { hien }) => {
          s(hien); const p = the.muc, [X, Y] = m.raSan(p, K0.ngon), sung = nay((ta - 1.22) / 0.4) * (1 - muot((ta - 9.35) / 0.3)), k = 0.35 + 0.65 * nh(ta); let d = ''
          d += toe(606, 846, (ta - VAP) / 0.4, { n: 8, r0: 34, r1: 120, a0: 150, a1: 390, w: 13 })
          // Ngón chân sưng đỏ phồng to, nháy.
          if (sung > 0.02) { const rr = 33 * sung * (1 + 0.13 * k); d += `<g transform="translate(${f(X)} ${f(Y)})">${cham(0, 0, f(rr), `color-mix(in srgb, #e0402f ${Math.round(k * 100)}%, #7d2a22)`, vienGiay(9))}${vach(`M${f(rr * 0.15)} ${f(-rr * 0.55)}Q${f(rr * 0.55)} ${f(-rr * 0.5)} ${f(rr * 0.58)} ${f(-rr * 0.05)}`, '#f6b0a4', 6)}</g>`; const u = vong(ta - 1.3, 0.9) / 0.9, q = kep(u / 0.12) * kep((0.75 - u) / 0.25) * sung; if (q > 0.02) for (const a of [-60, -18, 24]) d += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${a}) translate(${f(50 + 22 * muot(u))} 0) scale(${f(q * 85) / 100})">${vach('M0 0L18-11L24 9L46-3', M.son, 10)}</g>` }
          // Thổi phù phù cho đỡ đau.
          const th = khoang(ta, 5.85, 7.35, 0.2); if (th > 0.02) { const [a, b] = m.raSan(p, [4, -39]); for (let i = 0; i < 3; i++) { const u = vong(ta / 0.62 + i / 3, 1), e = [tron(a + 14, X - 14, u), tron(b + 14, Y - 44, u)]; d += vach(`M${f(e[0] - 10 + (i - 1) * 16)} ${f(e[1] - 8)}q14 6 18 22`, M.trang, 7, `opacity="${f(S(u * PI) * th * 10) / 10}"`) } }
          g.innerHTML = d
        }
      },
    },
  })
}
