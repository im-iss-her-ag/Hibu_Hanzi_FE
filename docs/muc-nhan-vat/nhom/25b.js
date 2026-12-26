/* 25b: 滑软硬坚稳脆熟紧亮明暗. Xem giao-viec-10.md.
   Cặp dùng chung khung: NEM (软 硬: cùng cái gối, cùng cú nhảy, khác từ lúc chạm gối), PHONG (亮 暗: cùng căn phòng, đèn, công tắc, con mèo ăn vụng).
   Dùng chung được: NHAN_VAT.goibong, goida (cái gối bông, cái gối đá), quacau (quả cầu sắt), tuongchac (bức tường gạch nguyên), dentran (đèn trần), vochuoi, banlech, lynuoc, latkhoai, taochua, taochin, tamvan, conoc; DO_THEM.cucu (cục u trên đầu). */
{
  const { goc, sao } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, datChan } = DO_CANH.tien
  const NEN = '#d3bf98', NEN_DAM = '#b99f72', GO = '#a8703c', GO_DAM = '#7d4f28', THEP = '#5e6773', THEP_DAM = '#4a525d', THEP_SANG = '#8a939d', DO_AU = '#e0503f'
  const vong = (v, n) => ((v % n) + n) % n, san = hop(-20, 772, 1044, 1044, 0, NEN)
  /** Đổi viền thân, nhớ luôn vào m.D để mực chảy vào đúng dáng giây 0 và chảy ra từ đúng dáng cuối. */
  const doiThan = (m, d) => { if (m.dD !== d) { m.than.setAttribute('d', (m.dD = d)); m.D = d } }
  /** Đặt vai sao cho giữa thân nằm ở (X, Y) trên sân, quay g độ quanh đó. */
  const datGiua = (m, p, X, Y, g) => { p.nhinRot = 0; p.xoay = g; m.x = X; m.y = Y - m.tam * m.s * (1 - p.q) }
  /** Dời hai mắt tới chỗ khác trên thân: x là nửa khoảng cách, y là độ cao, to là cỡ. */
  const datMat = (m, x, y, to = m.m.to) => [-1, 1].forEach((s, i) => m.mat[i].parentNode.setAttribute('transform', `translate(${f(m.m.giua + s * x)} ${f(y)}) scale(${f(to * 100) / 100})`))
  /** Chùm vạch va chạm toé ra từ (x, y), u chạy 0…1, từ góc g0 tới g1 (độ, 0 là sang phải, 90 là xuống). */
  const toe = (x, y, u, { r = 60, d = 70, n = 6, g0 = 0, g1 = 360, mau = M.trang, w = 13 } = {}) => (u <= 0 || u >= 1 ? '' : Array.from({ length: n }, (_, i) => { const kin = g1 - g0 >= 360, a = ((g0 + ((g1 - g0) * i) / (kin ? n : n - 1)) * PI) / 180, q = 1 - (1 - u) ** 2.4, l = d * (i % 2 ? 0.7 : 1), b = r + l * q, c = r + l * q * q * 0.9; return vach(`M${f(x + C(a) * c)} ${f(y + S(a) * c)}L${f(x + C(a) * b)} ${f(y + S(a) * b)}`, mau, f(w * (1 - u * 0.75))) }).join(''))

  /* ================= 软 硬: một cái gối bông, một cái gối đá ================= */
  const LG = 5.9, YG = 880, LMG = 3.5, X_DAU = 184, NHUN = 0.5, BAT = 0.86, CHAM_GOI = 1.4
  /** Mặt trên của gối ở hoành độ x: lõm sâu dep ở quanh cx, hai bên phồng lên. rong: bề rộng chỗ lõm. */
  const matGoi = (x, dep, cx = 0, rong = 21) => -41.5 - 5 * C((x / 50) * (PI / 2)) + dep * Math.exp(-(((x - cx) / rong) ** 2)) - 0.24 * dep * Math.exp(-(((Math.abs(x - cx) - rong - 17) / 11) ** 2))
  const vienGoi = (dep = 0, cx = 0, rong = 21) => { const a = dep * 0.11, L = []; for (let x = -40; x <= 40; x += 8) L.push([x * (1 - dep * 0.002), matGoi(x, dep, cx, rong), 1]); return outline([[-52 + a, -43 - a * 0.7, 0.35], ...L, [52 - a, -43.5 - a * 0.7, 0.35], [46.5 + a, -23, 1], [53 + a * 0.4, -2, 0.35], [24, 0.4, 1], [0, 0, 1], [-24, 0.6, 1], [-53 - a * 0.4, -2.5, 0.35], [-46 - a, -22, 1]]) }
  const SOC = [[-39, -29], [-15, -5], [13, 23], [33, 42]]
  const veGoi = (da, dep, cx, rong) => SOC.map(([a, b]) => { const y = (x) => f(matGoi(x, dep, cx, rong) + 2.4), c = (a + b) / 2; return mien(`M${a} ${y(a)}Q${c} ${y(c)} ${b} ${y(b)}C${b + 1.2} -26 ${b + 1.2} -14 ${b * 1.02} -2Q${c} -1.400 ${a * 1.02} -2C${a + 0.6} -14 ${a + 0.6} -26 ${a} ${y(a)}Z`, da ? '#868d8a' : '#eba0ae') }).join('') + vach(vienGoi(dep, cx, rong), da ? '#6f7674' : '#d97f92', 2) + (da ? vach('M-52-41L-44-36M52-41L45-37', '#6f7674', 2) + vach('M46-28L36-22L38-15L30-9M-24-6L-18-12L-20-17', '#5d6462', 1.8) + cham(-34, -35, 1.6, '#6f7674') + cham(28, -34, 1.9, '#6f7674') + cham(8, -7, 1.5, '#6f7674') : '')
  const goi = (ten, da) => vat(ten, 106, 46, vienGoi(), { x: 13.5, y: -18, to: 1.5 }, () => [{ lop: 'than', san: 1, goc: [0, -20], ve: `<g>${veGoi(da, 0, 0, 21)}</g>` }], { mau: { mau: da ? '#9aa19e' : M.trang }, mauMat: M.muc })
  Object.assign(NHAN_VAT, { goibong: goi('Cái gối bông', 0), goida: goi('Cái gối đá', 1) })
  /** Cục u đỏ mọc trên đỉnh đầu từ giây a, phập phồng theo nhịp tim, xẹp ở giây b. Dán thêm miếng băng ở giây c. */
  DO_THEM.cucu = (k, a, b) => [{ lop: 'sau', thu: 0, goc: [9, -116], ve: mien(outline([[-5, -112, 0.6], [-4, -126], [3, -138], [13, -139], [20, -129], [21, -109, 0.6], [8, -106]]), DO_AU) + vach('M3-131Q6-135 11-134', '#f3a397', 2.6), dong: (t) => { const z = nay((t - a) / 0.5) * muot((b - t) / 0.3) * (1 + 0.1 * Math.max(0, S((t - a) * 7.5))); return `translate(9 -112) scale(${f(z * 1000) / 1000}) translate(-9 112)` } }]
  const xGoi = (t) => tron(664, 512, len(t, 1.02, 0.85))
  /** Phần giống hệt nhau của hai chữ: ngắm gối, lấy đà, nhảy lên, chạm gối ở giây CHAM_GOI. Trả về true khi còn chưa chạm. */
  const cuNhay = (the, ta, vai) => {
    const p = the.muc, m = vai.muc.m, g = vai.goi.m; g.x = xGoi(ta); nin(g, the.goi, ta, 99, 0); the.goi.dat = 0.7
    p.q += 0.17 * xung(ta, NHUN - 0.05, BAT + 0.03); if (ta >= CHAM_GOI) return false
    const u = kep((ta - BAT) / (CHAM_GOI - BAT)), dich = YG + LG * matGoi(0, 0); m.x = tron(X_DAU, g.x, u); m.y = tron(YG + 6, dich, u) - 4 * 215 * u * (1 - u) * 0.86; p.dat = 1 - kep(u * 5); p.rot += 11 * xung(ta, BAT, CHAM_GOI); p.q -= 0.1 * xung(ta, BAT - 0.02, BAT + 0.3)
    const gio = khoang(ta, BAT - 0.05, 9, 0.18), lui = khoang(ta, NHUN, BAT + 0.02, 0.14); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(phaTay(p.tay[t], { c: [s * 37, 0], k: 0.8 }, lui), { c: [s * 50, -92], k: 0.9, dai: 60 }, gio)
    if (u > 0) p.chan = (i, c) => [c[0] * (1 - 0.25 * S(u * PI)), c[1] + 9 * S(u * PI)]; return true
  }
  const datGoi = (m, da, dep, cx, rong) => { doiThan(m, vienGoi(dep, cx, rong)); m.goiMoi = [da, dep, cx, rong] }
  const dungGoi = (x) => { const g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'); g.innerHTML = san; return (ta, hien) => { g.style.opacity = f(kep(hien) * 100) / 100; const m = x.vai.goi.m; m.mon[0].g.firstChild.innerHTML = veGoi(...m.goiMoi); return tr } }
  Object.assign(CANH, {
    软: {
      lon: LG, dat: YG, D: 9, vai: { muc: { ai: 'mucngam', x: X_DAU, y: YG + 6, lon: LMG / LG }, goi: { ai: 'goibong', x: 664 } },
      dien: ['0.35 muc nhin goi', '0.5 goi nhin muc', '1.02 muc mat tron 0.72', '1.4 goi mat ngu 0.5', '1.76 muc mat ngu 1.95', '2 goi mat vui 1.5', '3.72 muc mat vui 0.95', '3.8 goi nhin len', '4.7 goi mat ngu 0.45', '4.68 muc mat ngu 3.4', '5.3 goi mat vui 0.9', '6.3 goi nhin ta', '6.6 goi mat ngu 1.6', '8.3 goi nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, G = vai.goi.m, dau = cuNhay(the, ta, vai)
        // Lần một: lún thẳng xuống tới ngực rồi được đẩy lên thật chậm. Lần hai: nhào lộn lững lờ một vòng rồi lún tới cổ, gác tay lên gối như nằm bồn tắm.
        const u = ta - CHAM_GOI, B1 = 3.78, B2 = 4.62, v = ta - B2, lo1 = u > 0 ? 14 - Math.exp(-u * 0.95) * (14 * C(u * 4.6) - 17 * S(u * 4.6)) : 0, lo2 = v > 0 ? 19 - Math.exp(-v * 1.1) * (19 * C(v * 4.4) - 13 * S(v * 4.4)) + 1.3 * S((v - 1) * 2.4) * len(v, 1, 1) : 0
        const roi = len(ta, B1, 0.3), dep = v > 0 ? lo2 : lo1 * (1 - roi), rong = v > 0 ? 25 : 21; datGoi(G, 0, dep, 0, rong); the.goi.gy += dep * 0.022; if (dau) return
        const mat = YG + LG * matGoi(0, dep, 0, rong), chim = dep * 0.5 * LG; p.dat = 0; m.x = G.x
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(phaTay({ c: [s * 50, -92], k: 0.9, dai: 60 }, { c: [s * 49, -46 + dep * 0.3], k: 0.9 }, muot(u / 0.6)), { c: [s * 54, -60 - 2 * S(v * 2.4)], k: 0.5, dai: 50 }, len(ta, B2 - 0.25, 0.6))
        const n = kep((ta - B1) / (B2 - B1)); if (n <= 0) { m.y = mat + chim; p.q += 0.16 * rung(ta, CHAM_GOI, 5, 2.2) + 0.03; p.rot += 2.6 * S(u * 2.3) * Math.exp(-u * 0.5); return }
        if (v < 0) { p.q -= 0.05 * S(n * PI); p.rot = 0; datGiua(m, p, G.x, YG + LG * matGoi(0, 0) - 62 * LMG + (1 - muot(n * 3)) * dep * LG * 1.5 - 132 * 4 * n * (1 - n), -360 * muot(n)); p.chan = (i, c) => [c[0] * 0.8, c[1] + 7]; return }
        m.y = mat + chim; p.q += 0.05 + 0.14 * rung(ta, B2, 5, 2.2); p.rot += 2.4 * S(v * 1.9)
      },
      dung(x) {
        const ve = dungGoi(x); return (ta, the, { hien }) => {
          const tr = ve(ta, hien); let d = ''
          // Mấy sợi lông tơ bật ra khỏi gối, lơ lửng rơi thật chậm.
          for (const [t0, X, s, i] of [[1.5, 300, -1, 0], [1.56, 730, 1, 1], [1.62, 660, 1, 2], [4.7, 276, -1, 3], [4.76, 756, 1, 4]]) { const u = (ta - t0) / 3.1; if (u <= 0 || u >= 1) continue; const l = 1 - (1 - kep(u / 0.25)) ** 3, y = 600 - (190 + i * 22) * l + 250 * muot((u - 0.2) / 0.8), X1 = X + s * 74 * l + 26 * S(u * 11 + i); d += `<g transform="translate(${f(X1)} ${f(y)}) rotate(${f(34 * C(u * 11 + i) + i * 30)}) scale(${f(kep(u / 0.08) * kep((1 - u) / 0.12) * 100) / 100})">${mien('M-24 3C-14-13 12-14 26-3C12 11-12 12-24 3Z', M.trang) + vach('M-30 5Q-6 0 16-2', '#d9c9b0', 2.6)}</g>` } tr.innerHTML = d
        }
      },
    },
    硬: {
      lon: LG, dat: YG, D: 9, vai: { muc: { ai: 'mucngam', x: X_DAU, y: YG + 6, lon: LMG / LG, them: ['cucu 3.25 8.6', 'mieng -32:1.15 1.42 rang 1.66 0 6.72 khoc 7.5 0'] }, goi: { ai: 'goida', x: 664 } },
      dien: ['0.35 muc nhin goi', '0.5 goi nhin muc', '1.02 muc mat tron 0.38', '1.4 muc mat hoang 0.82', '1.6 goi nhin ta', '1.62 goi mat do 1.9', '2.22 muc mat xx 0.95', '3.17 muc mat xoay 2', '3.7 goi nhin len', '5.2 muc nhin goi', '5.4 goi nhin len', '6.66 muc mat chat 0.95', '6.75 goi mat do 0.5', '7.4 goi nhin ta', '7.45 goi mat vui 1', '7.65 muc nhin goi', '7.7 muc mat lo 0.9'],
      GO: [5.75, 6.13, 6.6],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, G = vai.goi.m; datGoi(G, 1, 0, 0, 21); if (cuNhay(the, ta, vai)) return
        const mat = YG + LG * matGoi(0, 0) + 5, DOI = 1.6, DAU = 2.22, DO = 2.86, NGOI = 3.2, giua = 62 * LMG; p.dat = 0; m.x = G.x; const gio = (c, k = 0.9, dai = 60) => { for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = { c: [s * c[0], c[1]], k, dai } }
        gio([50, -92]); if (ta < DOI) { m.y = mat; p.q += 0.2 * Math.exp(-(ta - CHAM_GOI) * 5); p.dx += 2.6 * S(ta * 95); return } // chân chạm đá: cả người rung bần bật
        if (ta < DAU) { const u = (ta - DOI) / (DAU - DOI); datGiua(m, p, G.x, mat - giua - 4 * 128 * u * (1 - u), 180 * muot(u * 0.5 + 0.5 * u * u)); return } // dội ngược lên, lộn một vòng
        if (ta < DO) { p.q = 0.2 * Math.exp(-(ta - DAU) * 7); datGiua(m, p, G.x + 3.4 * S(ta * 88) * Math.exp(-(ta - DAU) * 4), mat - giua * (1 - p.q), 180 + 7 * S((ta - DAU) * 6) * len(ta, DAU + 0.2, 0.3)); gio([56, -52], 0.7); p.chan = (i, c) => [c[0] * 1.3, c[1] + 5]; return } // cốp: trồng cây chuối bằng đầu
        if (ta < NGOI) { const u = muot((ta - DO) / (NGOI - DO)); datGiua(m, p, G.x, mat - giua - 46 * S(u * PI), 180 + 180 * u); gio([56, tron(-52, -30, u)], 0.7); return }
        // Ngồi đờ trên gối, đầu mọc cục u, rồi gõ thử hai cái: vẫn cứng.
        const w = ta - NGOI, tinh = len(ta, 5, 0.5); m.y = mat; p.q += 0.1 + 0.12 * Math.exp(-w * 8) * C(w * 22); p.rot += 6 * S(w * 3) * khoang(ta, NGOI, 5.2, 0.4); p.chan = (i, c) => [c[0] * 1.35, c[1] - (i % 2) * 2]; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay({ c: [s * 56, -30], k: 0.7, dai: 60 }, { ...THE_TAY.xoe(s), c: [s * 47, -8] }, len(ta, NGOI, 0.16))
        tayToi(vai, the, 'muc', 'T', m.raSan(p, [-9 + 3 * S(ta * 9), -121]), khoang(ta, 7.55, 9.4, 0.35), { k: 1.1, dai: 104 })
        const go = khoang(ta, 5.35, 6.72, 0.3); if (go > 0) { let h = 1; for (const g of this.GO) h = Math.min(h, Math.abs(ta - g) / 0.17); tayToi(vai, the, 'muc', 'P', [G.x + 176, mat + 6 - 92 * muot(h)], go, { k: 0.6, dai: 62, tr: 1 }); p.rot += 5 * go * tinh }
        const dauTay = khoang(ta, 6.64, 7.5, 0.16); if (dauTay > 0) { p.tay.P = phaTay(p.tay.P, { c: [54 + 4 * S(ta * 40), -78 + 3 * C(ta * 40)], k: 0.9, dai: 58 }, dauTay); p.dy -= 9 * xung(ta, 6.62, 6.9) }
      },
      dung(x) {
        const ve = dungGoi(x); return (ta, the, { hien }) => {
          const tr = ve(ta, hien), m = x.vai.muc.m, X = x.vai.goi.m.x, Y = YG + LG * matGoi(0, 0); let d = toe(X - 118, Y - 4, (ta - CHAM_GOI) / 0.42, { r: 26, d: 96, n: 4, g0: 185, g1: 262 }) + toe(X + 118, Y - 4, (ta - CHAM_GOI) / 0.42, { r: 26, d: 96, n: 4, g0: -82, g1: -5 })
          d += toe(X - 74, Y - 2, (ta - 2.22) / 0.5, { r: 40, d: 130, n: 5, g0: 182, g1: 252, w: 16 }) + toe(X + 74, Y - 2, (ta - 2.22) / 0.5, { r: 40, d: 130, n: 5, g0: -72, g1: -2, w: 16 }); for (const t of this.GO) d += toe(X + 176, Y + 4, (ta - t) / 0.3, { r: 30, d: 46, n: 5, g0: 195, g1: 345, w: 10 })
          // Sao bay quanh đầu.
          const z = khoang(ta, 3.25, 5.25, 0.25); if (z > 0) { const [a, b] = m.raSan(the.muc, [2, -101]); for (let i = 0; i < 4; i++) { const g = ta * 4.2 + (i * PI) / 2, xa = S(g); d += sao(a + 138 * C(g), b + 26 * xa, (25 + 6 * xa) * z, '#f0b93c') } } tr.innerHTML = d
        }
      },
    },
  })

  /* ================= 坚: quả cầu sắt lao vào bức tường ================= */
  const LK = 3.7, RC = 30, XT = 758, W_T = 59, MEP = XT - W_T * LK, X_CHAM = MEP - RC * LK + 4, TREO = [X_CHAM, -262], DAY = 748, VA1 = 1.36, VA2 = 4.56
  /** Viền quả cầu: rx, ry là hai bán kính, bet: cạnh phải bị ép phẳng tới đâu (0…1), day: đáy phẳng. */
  const cau = (rx, ry, bet = 0, day = 0) => { const L = []; for (let i = 0; i < 20; i++) { const a = (i / 20) * 2 * PI, c = C(a), s = S(a); let X = rx * Math.sign(c) * Math.abs(c) ** (1 - 0.12 * bet), Y = ry * s; const m = rx * (1 - 0.3 * bet); if (X > m) X = m - 0.2 * rx * bet * kep(1 - Math.abs(s) * 2.4); if (day && Y > 0) Y = ry * (1 - (1 - s) ** 2.4) * 0.92; L.push([X, -RC + Y, 1]) } return outline(L) }
  const GACH = 18.8, vuaT = '#ecd9bd'
  Object.assign(NHAN_VAT, {
    quacau: vat('Quả cầu sắt', 60, 60, cau(RC, RC), { x: 10.5, y: -32, to: 1.35 }, () => [{ lop: 'than', thu: 0, goc: [0, -30], ve: vach('M-22-40C-19-48-13-52-7-54', THEP_SANG, 4.2) }], { mau: { mau: THEP } }),
    tuongchac: vat('Bức tường gạch nguyên', 118, 150, goc([[-59, -150, 3], [59, -150.5, 3], [59, 0, 3], [-59, 0, 3]]), { x: 17, y: -94, to: 1.75 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -70], ve: [[0, 0], [2, 1], [1, 3], [3, 4], [0, 5], [2, 6], [3, 2]].map(([c, r], i) => mien(`M${-66 + c * 33 + (r % 2) * 16} ${f(-GACH * (r + 1))}h33v${GACH}h-33Z`, i % 2 ? '#d9503f' : '#b23025')).join('') },
      { lop: 'ao', thu: 1, goc: [0, -70], ve: vach([1, 2, 3, 4, 5, 6, 7].map((r) => `M-70 ${f(-GACH * r)}H70`).join('') + Array.from({ length: 8 }, (_, r) => [-66, -33, 0, 33, 66].map((X) => `M${X + (r % 2) * 16} ${f(-GACH * r)}v${-GACH}`).join('')).join(''), vuaT, 2.6) },
      { lop: 'mat', thu: 2, theo: 0.9, goc: [0, -108], ve: `<g>${vach('M-27-109Q-18-113-9-109', '#6e1d15', 6)}</g><g>${vach('M9-109Q18-113 27-109', '#6e1d15', 6)}</g>` }], { mau: { mau: M.son } }),
  })
  Object.assign(CANH, {
    坚: {
      lon: LK, dat: 880, D: 9.2, vai: { tuong: { ai: 'tuongchac', x: XT }, cau: { ai: 'quacau', x: 200, y: 600 } }, net: { cau: [0, 1, 4], tuong: [2, 3, 5, 6] },
      dien: ['0.3 tuong nhin cau', '0.35 cau nhin tuong', '0.5 cau mat gian 0.84', '1.36 cau mat hoang 0.72', '2.08 cau mat xoay 1.35', '2.6 tuong nhin ta', '3.35 tuong nhin cau', '3.45 cau mat gian 1.08', '4.56 cau mat hoang 0.66', '5.22 cau mat xx 1.5', '6.72 cau mat buon 1.6', '6.3 tuong nhin ta', '6.72 tuong mat vui 0.75', '7.5 tuong nhin cau', '7.55 tuong mat lo 0.5', '8.05 tuong nhin ta', '8.1 tuong mat vui 0.95', '8.35 cau mat lo 0.8'],
      goc(t) { if (t < 1.02) return 19.4 + 2.2 * len(t, 0.35, 0.6) * 1; if (t < VA1) return 21.6 * (1 - ((t - 1.02) / (VA1 - 1.02)) ** 2); if (t < 2.02) return 0; if (t < 3.3) { const u = t - 2.02; return 12 * (1 - Math.exp(-u * 3.4) * C(u * 6.5)) * (1 - 0.15 * u) } const a = 12 * (1 - Math.exp(-1.28 * 3.4) * C(1.28 * 6.5)) * (1 - 0.15 * 1.28); if (t < 4.26) return tron(a, 22.4, len(t, 3.3, 0.6)) + 0.12 * S(t * 60) * len(t, 3.7, 0.3); return t < VA2 ? 22.4 * (1 - ((t - 4.26) / (VA2 - 4.26)) ** 2) : 0 },
      sua(the, ta, vai) {
        const p = the.cau, q = the.tuong, m = vai.cau.m, T = vai.tuong.m; nin(m, p, ta, this.D, 0); nin(T, q, ta, this.D, 0); q.rot = 0; q.dat = 0.5; p.rot = 0; p.dat = 0; q.gx *= 0.8
        // Bẹp ra sao: lần một móp một bên rồi búng lại, lần hai bẹp như bánh, trượt xuống chân tường và chảy bè ra.
        const e1 = ta < VA1 ? 0 : nay((ta - VA1) / 0.13) * (1 - 0.45 * len(ta, 2.02, 0.2)) * (1 - nay((ta - 3) / 0.35)), e2 = ta < VA2 ? 0 : nay((ta - VA2) / 0.12), truot = len(ta, 5.35, 0.85), be = nay((ta - 6.15) / 0.4), g = (this.goc(ta) * PI) / 180
        const rx = RC * (1 - 0.42 * e1 - 0.6 * e2) * (1 - be) + 45 * be + 0.7 * rung(ta, 3.05, 30, 6), ry = RC * (1 + 0.22 * e1 + 0.42 * e2 + 0.12 * xung(ta, 5.4, 6.2)) * (1 - be) + 10.5 * be - 0.9 * rung(ta, 3.05, 30, 6), bet = kep(e1 + e2 * (1 - be)); doiThan(m, cau(rx, ry, bet, be))
        const phai = rx * (1 - 0.3 * bet), cx = TREO[0] - DAY * S(g), cy = TREO[1] + DAY * C(g), ep = ta >= VA1 ? kep(1 - this.goc(ta) / 3) : 0, Xd = MEP - phai * LK + 1, CY = tron(cy, 880 - ry * LK, truot * truot * 0.6 + truot * 0.4)
        m.x = ta > VA2 ? tron(Xd, MEP - 45 * LK - 26, be) : tron(cx, Xd, ep); m.y = (be > 0 ? 880 - ry * LK : CY) + RC * LK; this.vt = [m.x, m.y - RC * LK, ry * LK, g]
        const mk = kep(e1 * 0.75 + e2) * (1 - be); datMat(m, tron(10.5, 6.4, mk), -32 + 2 * be, tron(tron(1.35, 0.95, mk), 1.05, be)); for (const e of m.mat) e.parentNode.setAttribute('transform', `translate(${f(-rx * 0.34 * mk)} 0) ` + e.parentNode.getAttribute('transform')); m.mon[0].dong = () => `translate(0 -30) scale(${f((rx / RC) * 90) / 100} ${f((ry / RC) * 90) / 100}) translate(0 30)`; p.gx *= 1 - 0.7 * kep(e1 + e2); if (ta > 5.2) p.gx *= 0.3
        const may = T.mon[2]; if (may) may.nhay = [5 * nay((ta - 1.72) / 0.22) * (1 - len(ta, 2.9, 0.4)) + 5 * khoang(ta, 5.5, 6.7, 0.2) + 9 * xung(ta, 8.05, 8.35) + 9 * xung(ta, 8.38, 8.7), 5 * nay((ta - 1.72) / 0.22) * (1 - len(ta, 2.9, 0.4)) * 0.15 + 8 * khoang(ta, 7.5, 8, 0.15) + 9 * xung(ta, 8.05, 8.35) + 9 * xung(ta, 8.38, 8.7)]; const phui = khoang(ta, 6.72, 7.42, 0.1); q.rot = 1.9 * S((ta - 6.72) * 27) * phui; q.q += 0.025 * Math.abs(S((ta - 6.72) * 27)) * phui
        
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), xich = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), may = x.vai.tuong.m.mon[2]; g.innerHTML = san
        return (ta, the, { hien }) => {
          const h = kep(hien), [X, Y, R] = this.vt; g.style.opacity = h; [...may.g.children].forEach((e, i) => e.setAttribute('transform', `translate(0 ${f(-(may.nhay?.[i] ?? 0))})`))
          // Dây xích: từng mắt nối nhau. Cú thứ hai đứt, văng ngược lên trời.
          const dut = kep((ta - VA2) / 0.5), A = TREO, B = [X, Y - R + 8], n = 13; let d = ''; if (dut < 1) for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, a = Math.atan2(B[1] - A[1], B[0] - A[0]), y = tron(A[1], B[1], u) - dut * dut * 1200, k = tron(A[0], B[0], u) - 130 * S(dut * 3) * u; if (y > -50) d += `<g transform="translate(${f(k)} ${f(y)}) rotate(${f((a * 180) / PI + dut * 30 * S(i))})">${i % 2 ? vach('M-23 0H23', THEP_DAM, 12) : `<rect x="-29" y="-14" width="58" height="28" rx="14" fill="none" stroke="${THEP_DAM}" stroke-width="10"/>`}</g>` } xich.innerHTML = d; xich.style.opacity = h
          d = ''; for (const [t, s] of [[VA1, 0.85], [VA2, 1.15]]) { const y0 = 486; d += toe(MEP - 6, y0 - 108 * s, (ta - t) / 0.45, { r: 30, d: 130 * s, n: 4, g0: 196, g1: 272, w: 16 }) + toe(MEP - 6, y0 + 108 * s, (ta - t) / 0.45, { r: 30, d: 130 * s, n: 4, g0: 88, g1: 164, w: 16 }) }
          const v = (ta - 6.18) / 0.6; d += DO_CANH.bui(MEP - 190, 878, v, 1.5, -1) + DO_CANH.bui(MEP - 90, 878, v, 0.8, 1)
          for (const t of [6.78, 7.02]) for (const s of [-1, 1]) for (const Y of [380, 560]) d += DO_CANH.bui(XT + s * (W_T * LK - 6), Y, (ta - t) / 0.62, 0.62, s, '#e9d3b4')
          // Tường nhẵn bóng, không một vết xước: ánh loé đúng chỗ vừa bị đâm.
          for (const [t, a, b, r] of [[7.5, MEP + 62, 440, 46], [7.7, MEP + 112, 536, 30]]) d += sao(a, b, r * xung(ta, t, t + 0.8), M.trang); tr.innerHTML = d
        }
      },
    },
  })

  /* ================= 亮 暗: một căn phòng, bật đèn và tắt đèn ================= */
  const LP = 3.9, YP = 902, XM = 292, CT = [104, 566], DEN = [545, 268], XMEO = 768, YBAN = 706, TOI = '#1c2742'
  Object.assign(NHAN_VAT, {
    dentran: vat('Đèn trần', 112, 62, outline([[-9, -61, 0.6], [9, -61.5, 0.6], [14, -50, 0.8], [36, -40, 1], [52, -20, 1], [57, -3, 0.5], [50, 0, 0.6], [0, 1.5, 1], [-50, 0, 0.6], [-57, -3, 0.5], [-52, -20, 1], [-35, -40, 1], [-14, -50, 0.8]]), { x: 14, y: -21, to: 1.5 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -60], ve: vach('M0-56V-150', '#4a2d1c', 3.4) }, { lop: 'sau', thu: 1, goc: [0, 0], ve: '<circle cx="0" cy="3" r="15"/>' }, { lop: 'ao', thu: 1, goc: [0, 0], ve: mien('M-60-7Q0-3 60-7V6H-60Z', M.trang) }], { mau: { mau: M.ngoc } }),
  })
  /** Dựng phòng. sang(t): đèn sáng tới đâu 0…1. den(t): bóng tối đặc tới đâu khi đèn tắt. ca(t): con cá ở đâu, từ 0 (trên đĩa) tới 1 (trong miệng mèo). bat(t): công tắc 0 tắt, 1 bật. */
  const dungPhong = (x, { sang, den, ca, bat, loe, bongDang = () => 0 }) => {
    const g = x.el(x.sau, 'g'), ban = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), id = maId('ph'), { muc, meo, den: dm } = x.vai
    g.innerHTML = `<path d="M-20-20H1044V806H-20Z" fill="#dcc18f"/><clipPath id="${id}"><path d="M-20-20H1044V806H-20Z"/></clipPath><g clip-path="url(#${id})"><circle cx="${DEN[0]}" cy="${DEN[1]}" fill="#efd9a4"/><circle cx="${DEN[0]}" cy="${DEN[1]}" fill="#fbecbd"/></g>${hop(-20, 806, 1044, 1044, 0, GO)}<path d="M-20 800H1044V818H-20Z" fill="#c98d56"/>` + hop(CT[0] - 35, CT[1] - 48, CT[0] + 35, CT[1] + 48, 12, M.trang) + '<g></g>'
    const vongSang = g.children[2].children, nut = g.lastChild
    ban.innerHTML = `<ellipse cx="752" cy="${YP + 4}" rx="150" ry="14" fill="#8a5829"/>` + mien(goc([[737, YBAN, 2], [767, YBAN, 2], [771, 872, 4], [823, 896, 8], [823, YP + 4, 5], [681, YP + 4, 5], [681, 896, 8], [733, 872, 4]]), '#5f3719') + hop(556, YBAN, 948, YBAN + 30, 13, '#7c4326')
    // Bóng tối phủ lên tất cả, chỉ chừa lại mấy đôi mắt.
    tr.innerHTML = `<g></g><path d="M-20-20H1044V1044H-20Z" fill="${TOI}"/><g></g><g></g><g></g>`; const [dia, phu, m1, m2, tia] = tr.children; m2.style.setProperty('--mat', '#ffd75a'); m2.style.setProperty('--muc', TOI)
    for (const [e, v] of [[m1, muc], [m2, meo]]) { const M1 = v.m, d = el(e, 'g'); d.style.setProperty('--giay', '#7489ab'); d.style.setProperty('--muc', v === meo ? '#46557a' : '#0e1424'); for (const g of [M1.gSau, M1.gVien, M1.ink, M1.tayTr]) { g.id ||= maId('bd'); el(d, 'use', { href: '#' + g.id, ...(g === M1.gSau ? { opacity: 0.55 } : {}) }) } M1.matG.id ||= maId('mt'); el(e, 'use', { href: '#' + M1.matG.id }) }
    const chanMeo = meo.m.mon.find((q) => q.lop === 'truoc'), ca0 = [634, YBAN - 20]; chanMeo.song = null
    const conCa = (X, Y, r) => `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(r)}) scale(2.100)">${mien('M-25 0C-18-13 6-14 15-3L27-11C25-3 25 3 28 11L15 3C5 14-17 13-25 0Z', '#5a8fb8') + mien('M-22 4C-12 9 4 9 14 2C5 14-15 13-22 4Z', '#cfe3ea') + cham(-16, -2.5, 2, M.muc)}</g>`
    const bong = dm.m.mon[1].g.firstChild
    return (ta, the, { hien }) => {
      const h = kep(hien), s = sang(ta), k = den(ta) * (1 - s); g.style.opacity = ban.style.opacity = h; dia.style.opacity = h
      vongSang[0].setAttribute('r', f(1050 * muot(s * 1.15))); vongSang[1].setAttribute('r', f(s < 0.02 ? 0 : 470 * nay(kep(s * 1.1)) + 14 * S(ta * 1.8) * s)); bong.setAttribute('fill', s > 0.02 ? `color-mix(in srgb, #fff6cf ${Math.round(30 + 70 * s)}%, #d98a3c)` : '#8c8674')
      const b = bat(ta); nut.innerHTML = hop(CT[0] - 17, CT[1] - 28, CT[0] + 17, CT[1] + 28, 7, '#d8cdb6') + hop(CT[0] - 17, CT[1] + (b ? -28 : 0), CT[0] + 17, CT[1] + (b ? 0 : 28), 7, b ? M.ngoc : '#a89d86')
      // Cái chân mèo và con cá ăn vụng.
      const c = muot(ca(ta)), mm = meo.m, pm = the.meo, mieng = mm.raSan(pm, [-15, -53]), cx = tron(ca0[0], mieng[0] - 26, c), cy = tron(ca0[1], mieng[1] + 4, c) - 60 * S(c * PI) * 0.6, tay = ca.tay?.(ta) ?? 1, bt = mm.vaoRieng(pm, [cx + 30, cy + 18]), nghi = [-13, -5], q = [tron(nghi[0], bt[0], tay), tron(nghi[1], bt[1], tay)]
      const g1 = chanMeo.g; g1.children[0].setAttribute('d', `M-16-34Q${f(tron(-18, -34, tay))} ${f(tron(-18, -24, tay))} ${f(q[0])} ${f(q[1])}`); g1.children[1].setAttribute('transform', `translate(${f(q[0])} ${f(q[1])})`)
      dia.innerHTML = E(ca0[0] + 2, YBAN - 4, 74, 11, M.trang) + E(ca0[0] + 2, YBAN - 7, 50, 5, '#d9ccb0') + conCa(cx, cy, tron(0, 24, c) + (ca.giay?.(ta) ?? 0))
      for (const e of [m1, m2]) e.firstChild.style.opacity = f(bongDang(ta) * 100) / 100; phu.style.opacity = f(k * h * 1000) / 1000; for (const [e, v, t] of [[m1, muc, 'muc'], [m2, meo, 'meo']]) { e.style.opacity = f(kep(k * 1.3 - 0.25) * h * 100) / 100; e.style.display = k > 0.2 ? '' : 'none'; e.setAttribute('transform', `matrix(${v.m.maTran({ ...the[t], q: the[t].q - S(ta * 1.9 + v.m.ph) * 0.011 }).map((n) => n.toFixed(3)).join(' ')})`) }
      let d = ''; for (const t of loe) { const u = (ta - t) / 0.7; d += toe(DEN[0], DEN[1] + 4, u, { r: 86, d: 108, n: 7, g0: 8, g1: 172, mau: '#fffdf0', w: 17 }) } tia.innerHTML = d
    }
  }
  const phong = (o) => ({ lon: LP, dat: YP, ...o, vai: { den: { ai: 'dentran', x: DEN[0], y: DEN[1], lon: 3 / LP }, meo: { ai: 'conmeo', x: XMEO, y: YBAN + 3, lon: 2.75 / LP }, muc: { ai: 'mucngam', x: XM } } })
  const nenPhong = (the, ta, vai, D) => { nin(vai.den.m, the.den, ta, D, 0); the.den.dat = 0; the.meo.dat = 0; the.meo.nhinRot *= 0.3 }
  const BAT_DEN = 1.3, chop1 = (t, a) => (t < a ? 0 : t < a + 0.06 ? 0.75 : t < a + 0.12 ? 0.12 : tron(0.6, 1, muot((t - a - 0.12) / 0.12)))
  Object.assign(CANH, {
    亮: phong({
      D: 8.8,
      dien: ['0.05 den mat ngu 1.3', '0.3 muc nhin phai', '0.62 muc nhin trai', '0.35 meo nhin muc', '1.36 den mat tron 0.5', '1.9 den mat vui 1.3', '1.38 muc mat chat 1.35', '1.38 meo mat hoang 2.35', '1.3 meo giatminh', '2.73 muc mat ngu 0.5', '2.75 muc nhin den', '3.25 muc mat vui 0.75', '4.05 muc nhin meo', '4.2 den nhin meo', '4.3 muc mat tron 0.6', '3.75 meo nhin muc', '4.6 meo nhin len', '5.75 meo nhin ta', '5.85 meo mat vui 1.7', '5.3 muc nhin ta', '6 muc nhin den', '6.35 muc mat vui 1.5', '6.1 den nhin ta', '6.3 den mat vui 1.6', '8 muc nhin ta'],
      sua(the, ta, vai) {
        nenPhong(the, ta, vai, this.D); const p = the.muc, m = vai.muc.m, voi = khoang(ta, 0.72, 1.72, 0.3); p.rot -= 4 * voi; tayToi(vai, the, 'muc', 'T', [CT[0] + 8, CT[1] + 8 - 22 * len(ta, BAT_DEN - 0.05, 0.08) + 10 * (1 - voi)], voi, { k: 0.5, chi: 1, dai: 50 })
        // Chói quá: rụt cổ, đưa tay che mắt, rồi hé dần.
        const che = khoang(ta, 1.5, 3, 0.25); p.tay.P = phaTay(p.tay.P, { c: [45, -98], k: 0.8, dai: 70 }, che); p.q += 0.07 * khoang(ta, 1.38, 2.8, 0.15); p.rot -= 4 * che; p.gy += 0.5 * che; p.q -= 0.08 * xung(ta, 3.15, 3.5) - 0.05 * rung(ta, 3.5, 18, 6)
        the.meo.q += 0.02 * S(ta * 50) * khoang(ta, 1.7, 3.3, 0.1); the.den.q -= 0.09 * rung(ta, BAT_DEN + 0.14, 20, 5) + 0.05 * rung(ta, 6.3, 16, 4); the.den.rot += 2.2 * rung(ta, BAT_DEN, 5, 0.9); void m
      },
      dung(x) { const ca = (t) => 1 - kep((t - 4.45) / 0.9); ca.tay = (t) => 1 - len(t, 5.5, 0.35); ca.giay = (t) => 4 * S(t * 9) * khoang(t, 1.7, 3.6, 0.2); return dungPhong(x, { sang: (t) => chop1(t, BAT_DEN), den: () => 0.965, ca, bat: (t) => t >= BAT_DEN, loe: [1.46, 1.95, 6.35] }) },
    }),
    暗: phong({
      D: 9.2,
      dien: ['0.3 muc nhin den', '0.4 den nhin ta', '0.82 den mat lo 0.5', '1.3 den mat buon 0.7', '1.98 den mat ngu 7.2', '0.95 meo nhin den', '1.3 muc mat tron 0.6', '2.34 muc mat hoang 1.1', '2.5 meo nhin muc', '3.7 muc nhin trai', '4.1 muc nhin phai', '5.75 muc mat tron 0.55', '6.35 meo mat hoang 0.95', '6.45 muc mat hoang 0.95', '7.45 meo mat vui 1.1', '7.4 muc nhin ta', '7.75 muc mat vui 0.9'],
      sua(the, ta, vai) {
        nenPhong(the, ta, vai, this.D); const p = the.muc, m = vai.muc.m, di = kep((ta - 4.2) / 1.45), X = tron(XM, 484, 0.5 * muot(di) + 0.5 * di), lui = nay((ta - 6.45) / 0.3) * 50
        datChan(vai, the, 'muc', X - lui, YP, X - XM, khoang(ta, 4.2, 5.7, 0.2), 26)
        // Hai tay giơ ra trước, quờ lên quờ xuống, rồi chạm phải thứ gì mềm mềm.
        const do1 = khoang(ta, 3.3, 6.5, 0.4), cham1 = khoang(ta, 5.55, 6.4, 0.2), meo = vai.meo.m.raSan(the.meo, [-30, -36]); for (const [t, a, b] of [['P', 68, 0], ['T', 60, 2.6]]) p.tay[t] = phaTay(p.tay[t], { c: [a + 5 * S(ta * 3.4 + b), (t === 'P' ? -44 : -72) + 14 * S(ta * 3.9 + b)], k: 0.5, dai: 60 }, do1)
        if (cham1 > 0) tayToi(vai, the, 'muc', 'P', [meo[0] - 8 + 14 * S(ta * 13), meo[1] - 10 * C(ta * 13)], cham1, { k: 0.4, dai: 50 }); p.rot += 5 * do1
        for (const [q, t, a] of [[p, 6.45, 20], [the.meo, 6.35, 26]]) { q.dy -= a * xung(ta, t, t + 0.36); q.q -= 0.12 * xung(ta, t, t + 0.3) - 0.1 * rung(ta, t + 0.36, 18, 6) } const so = khoang(ta, 6.45, 7.3, 0.12); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 52, -88], k: 0.9, dai: 58 }, so)
        the.den.rot += 1.6 * S(ta * 2) * (1 - len(ta, 2.7, 1)); the.den.q += 0.06 * len(ta, 2.2, 0.5)
      },
      dung(x) {
        const ca = () => 0; ca.tay = () => 0
        return dungPhong(x, { sang: (t) => { if (t < 0.82) return 1; if (t > 2.32) return 0; const ch = t < 0.9 ? 0.66 : t < 0.98 ? 0.95 : t > 2.1 && t < 2.18 ? 0.02 : t >= 2.18 ? 0.22 : 0; return ch || tron(0.82, 0.12, muot((t - 0.98) / 1.1)) }, den: (t) => 0.965 - 0.105 * len(t, 2.9, 1), bongDang: (t) => len(t, 2.9, 0.9), ca, bat: () => 1, loe: [] })
      },
    }),
  })

  /* ================= 明: mặt trời cạnh mặt trăng, cùng sáng rực ================= */
  const LS = 2.86, YS = 470, BUNG = 1.3, CHUM = 4.75, TS = (t) => tron(284, 368, nay((t - 4.25) / 0.5)), TG = (t) => tron(740, 656, nay((t - 4.25) / 0.5))
  const hoaMau = (a, b, u) => `color-mix(in srgb, ${b} ${Math.round(kep(u) * 100)}%, ${a})`
  Object.assign(CANH, {
    明: {
      lon: LS, dat: YS + 50 * LS, D: 8.8, vai: { troi: { ai: 'mattroi', x: 284 }, trang: { ai: 'mattrang', x: 740 }, muc: { ai: 'mucngam', x: 512, y: 962, lon: 0.88, rieng: 1, them: ['kinhram 0.1 1.95'] } }, net: { troi: [0, 1, 2, 3], trang: [4, 5, 6, 7] },
      dien: ['0.35 troi nhin trang', '0.45 trang nhin troi', '0.85 troi mat ngu 0.45', '0.85 trang mat ngu 0.45', '1.3 troi mat vui 1.7', '1.3 trang mat vui 1.7', '3 troi nhin ta', '3.05 trang nhin ta', '3.8 troi nhin trang', '3.85 trang nhin troi', '4.75 troi mat vui 2', '4.75 trang mat vui 2', '6.8 troi nhin ta', '6.85 trang nhin ta', '7.3 troi mat vui 0.9', '7.4 trang mat vui 0.9', '0.6 muc nhin len', '1.34 muc mat chat 0.75', '2.6 muc nhin trentrai', '3.4 muc nhin trenphai', '4.8 muc nhin len', '6.9 muc nhin ta', '5.1 muc nhay 2 16'],
      sua(the, ta, vai) {
        for (const [t, X, s] of [['troi', TS, 1], ['trang', TG, -1]]) { const p = the[t], m = vai[t].m; m.x = X(ta); nin(m, p, ta, this.D, 0); p.dat = 0; p.rot += s * (3 * rung(ta, CHUM, 16, 4) + 7 * xung(ta, 4.2, 4.8)); const hit = khoang(ta, 0.82, BUNG + 0.05, 0.22) + khoang(ta, 4.1, CHUM, 0.2) * 0.6; datMat(m, 15, s > 0 ? -51 : -49, 2.2); p.hien *= 1 - 0.12 * hit + 0.1 * nay((ta - BUNG) / 0.3) * (1 - len(ta, 2.2, 0.8)) + 0.12 * nay((ta - CHUM) / 0.3) * (1 - len(ta, 5.6, 0.8)) + 0.012 * S(ta * 4) * len(ta, 2, 1); m.y = YS + 50 * m.s * p.hien }
        const p = the.muc; p.hien = ta > 0.4 && ta < this.D - 0.1 ? 1 : 0; vai.muc.m.y = 962 + 400 * (1 - nay((ta - 0.45) / 0.45)) + 400 * muot((ta - this.D + 0.6) / 0.42); p.q += 0.09 * khoang(ta, BUNG, 1.95, 0.12); p.dat = 0.4; const che = khoang(ta, BUNG + 0.02, 1.98, 0.13); p.tay.P = phaTay(p.tay.P, { c: [22, -72], k: 1.2, dai: 74, tr: 1 }, che); p.tay.T = phaTay(p.tay.T, { c: [-22, -72], k: 1.2, dai: 74, tr: 1 }, che)
      },
      dung(x) {
        const nen = x.el(x.sau, 'path', { d: 'M-60-60H1084V1084H-60Z' }), g = x.el(x.sau, 'g'), chia = x.el(x.sau, 'g'), sang = [0, 1].map(() => x.el(g, 'circle', { cy: YS, fill: '#fdf0bd' })), tia = [0, 1].map((k) => { const e = x.el(chia, 'g'); e.innerHTML = Array.from({ length: 9 }, (_, i) => `<path transform="rotate(${i * 40})" d="M0 0L${k ? -58 : -78} 1300H${k ? 58 : 78}Z" fill="${k ? '#fffdf3' : '#ffe08a'}"/>`).join(''); return e }), quang = x.el(x.sau, 'circle', { cy: YS, fill: '#fffdf3' })
        for (const t of ['troi', 'trang']) x.vai[t].m.gVien.style.display = 'none'; const ds = [[96, 120, 15], [512, 92, 19], [402, 196, 11], [636, 232, 10], [930, 128, 17], [70, 770, 12], [950, 790, 14], [512, 742, 10]]
        const saoG = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), b = nay((ta - BUNG) / 0.5), b1 = kep((ta - BUNG) / 0.35), c = len(ta, CHUM, 0.3); nen.style.opacity = h; nen.setAttribute('fill', hoaMau('#3f5674', '#fbdf8f', b1)); g.style.opacity = chia.style.opacity = h
          const X = [TS(ta), TG(ta)]; sang.forEach((e, i) => { e.setAttribute('cx', f(X[i])); e.setAttribute('r', f(Math.max(0, (300 + 10 * S(ta * 3 + i)) * b + 60 * c))); e.setAttribute('opacity', 0.75) })
          tia.forEach((e, i) => { e.setAttribute('transform', `translate(${f(X[i])} ${YS}) rotate(${f((i ? -1 : 1) * ta * 7 + (i ? 20 : 0))}) scale(${f(muot(b1) * 100) / 100})`); e.style.opacity = f((0.5 + 0.2 * c) * 100) / 100 })
          quang.setAttribute('cx', f(X[1])); quang.setAttribute('r', f((50 * LS + 34 * b + 14 * c + 5 * S(ta * 3)) * (ta < BUNG ? 0 : 1))); quang.style.opacity = f(0.8 * h * 100) / 100
          saoG.innerHTML = ds.map(([a, y, r], i) => sao(a, y, r * h * (1 - len(ta, BUNG - 0.05, 0.15)) * (0.75 + 0.25 * S(ta * 5 + i * 2)), '#f7e2a4')).join('') + [...ds.slice(0, 2), ...ds.slice(4, 7)].map(([a, y, r], i) => sao(a, y, r * 2 * h * kep(S(ta * 2.2 + i * 1.7)) * len(ta, 1.7, 0.4), M.trang)).join('')
        }
      },
    },
  })

  /* ================= 滑: giẫm vỏ chuối ================= */
  const LH = 3.6, YH = 884, KH = [1.18, 2.2, 4.0, 5.35], NGA = 6.75, MONG = 7.12, DOI = 7.72
  Object.assign(NHAN_VAT, {
    vochuoi: vat('Vỏ chuối', 104, 40, outline([[-5, -40, 0.4], [6, -40.5, 0.4], [9, -29, 0.8], [28, -22, 1], [47, -8, 1], [52, 0, 0.3], [35, -1, 0.8], [24, -7, 0.8], [13, 1, 0.4], [0, -4, 1], [-13, 1, 0.4], [-24, -7, 0.8], [-36, -1, 0.8], [-52, 0, 0.3], [-46, -8, 1], [-28, -22, 1], [-9, -29, 0.8]]), { x: 12, y: -17, to: 1.35 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -20], ve: mien('M-60 2L-46-2C-40-6-34-9-27-10L-23-5L-36 3ZM60 2L46-2C40-6 34-9 27-10L23-5L36 3Z', '#fbe9a6') + mien('M-9-42H9V-33.500Q0-31-9-33.500Z', '#7d5a2a') }, { lop: 'than', thu: 1, goc: [0, -20], ve: vach('M-13-24Q-28-18-36-10M13-24Q29-18 37-10', '#d39a26', 2.2) + cham(-31, -11, 1.5, '#a97725') + cham(26, -16, 1.7, '#a97725') }], { mau: { mau: '#f2c53d' }, mauMat: M.muc }),
  })
  /** Mực đang ở đâu trên sàn: đi mấy bước, trượt sang phải hết khung, dội về trái, rồi trôi chậm dần vào giữa. */
  const xTruot = (t) => { const [a, b, c, d] = KH; if (t < a) return tron(186, 372, len(t, 0.45, a - 0.45)); if (t < b) { const u = (t - a) / (b - a); return tron(372, 758, 1 - (1 - u) ** 2) } if (t < c) return tron(758, 280, muot((t - b) / (c - b))); return tron(280, 512, 1 - (1 - kep((t - c) / (d - c))) ** 2.4) }
  const quayTit = (t) => { const [, b, , d] = KH, u = kep((t - b + 0.1) / (d - b + 0.1)); return -360 * 6 * (1 - (1 - u) ** 1.9) }
  Object.assign(CANH, {
    滑: {
      lon: LH, dat: YH, D: 9.6, vai: { muc: { ai: 'mucngam', x: 186, them: ['mieng -31:1.35 1.24 hato 2.35 0 6.74 ha 7.15 0'] }, vo: { ai: 'vochuoi', x: 520, y: YH + 6, lon: 0.9 } },
      dien: ['0.35 muc nhin trenphai', '0.45 muc mat vui 0.75', '0.3 vo nhin muc', '0.7 vo nhin ta', '0.8 vo mat vui 0.5', '1.2 muc mat hoang 1.2', '1.3 vo mat vui 4', '2.4 muc mat xoay 3.75', '1.3 muc nhin ta', '6.17 muc mat vui 0.5', '5.6 vo nhin ta', '6.7 muc mat hoang 0.72', '7.42 muc nhin len', '7.75 muc mat lo 1.1', '7.8 vo mat vui 1.8', '8.85 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.vo, m = vai.muc.m, v = vai.vo.m, [a, b, c, d] = KH, X = xTruot(ta), van = (xTruot(ta + 0.02) - xTruot(ta - 0.02)) / 0.04, tren = khoang(ta, a, NGA, 0.1); v.x = 520; v.y = YH + 6; nin(v, q, ta, this.D, 0); m.x = X; m.y = YH
        DO_CANH.quayNguoi(m, quayTit(ta)); if (ta < a) { DO_CANH.diBo(p, (X - 186) / m.s, khoang(ta, 0.45, a + 0.2, 0.12), 26); p.dx -= (X - 186) / m.s }
        if (ta < NGA) { // đứng trên vỏ chuối mà trôi
          const l = kep((ta - a) / 0.16); if (ta >= a) { v.x = X + tron(100, 14, l); q.q += 0.42 * tren; m.y = YH - 38 * tren; q.rot += 3 * S(ta * 17) * tren * (1 - len(ta, d, 0.5)) } p.dat = 1 - tren
          const nga = kep(van / 460, -1, 1), loan = khoang(ta, a, d + 0.3, 0.15), say = khoang(ta, d, 6.1, 0.3); p.rot += -25 * nga * tren + 6 * S(ta * 9) * loan + 8 * S((ta - d) * 5.2) * say; p.q -= 0.05 * Math.abs(nga) * tren
          p.chan = p.chan ?? ((i, [e, g]) => [e * (1 - 0.2 * tren) + 9 * nga * tren, g]); const quay = khoang(ta, b - 0.05, d, 0.25)
          for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(phaTay(p.tay[t], { c: [s * (50 + 5 * C(ta * 19 + s)), -66 + 27 * S(ta * 19 + s * 1.3)], k: 0.8, dai: 56 }, loan * (1 - quay)), { c: [s * (61 + 2 * S(ta * 20)), -52 - 6 * S(ta * 12 + s)], k: 0.4, dai: 56 }, quay)
          return
        }
        // Tưởng yên rồi, bước một bước: chân bay lên trời, ngồi bệt xuống. Vỏ chuối tung lên rồi đậu đúng đỉnh đầu.
        const u = kep((ta - NGA) / (MONG - NGA)); p.rot += -66 * S(u * PI) ** 0.8; m.y = YH - 38 * (1 - u) - 88 * S(u * PI); m.x = 512 - 26 * u; p.dat = u; const ngoi = kep(u * 1.4 - 0.4); p.q += 0.13 * ngoi + 0.24 * rung(ta, MONG, 15, 6) - 0.06 * xung(ta, DOI, DOI + 0.25) + 0.12 * xung(ta, DOI, DOI + 0.18)
        p.chan = (i, [e, g]) => [e + tron(26 * S(u * PI), 0, ngoi) + ngoi * (i - 2) * 7, g - 10 * S(u * PI) - ngoi * (i % 2) * 3]; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(phaTay(p.tay[t], { c: [s * 54, -84], k: 0.8, dai: 58 }, len(ta, NGA, 0.13)), { c: [s * 49, -5], k: 0.9 }, ngoi)
        const w = kep((ta - NGA) / (DOI - NGA)), dau = m.raSan(p, [0, -116]); q.dat = 0; q.xoay = -720 * muot(w); q.q = 0.42 * (1 - kep(w * 5)) + 0.18 * rung(ta, DOI, 16, 5); v.x = tron(530, dau[0], muot(w)); v.y = 0; const Y = tron(YH + 6, dau[1] + 26, w) - 4 * 330 * w * (1 - w); v.y = Y; if (w < 1) datGiua(v, q, v.x, Y - 20 * v.s, -720 * muot(w)); else q.rot = p.rot
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), v = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'); g.innerHTML = san + [[90, 838], [300, 950], [620, 846], [860, 938]].map(([a, b]) => vach(`M${a} ${b}l74-34M${a + 44} ${b + 8}l42-19`, '#e8d9b8', 10)).join('')
        return (ta, the, { hien }) => {
          g.style.opacity = f(kep(hien) * 100) / 100; const van = (xTruot(ta + 0.02) - xTruot(ta - 0.02)) / 0.04, X = x.vai.muc.m.x, k = khoang(ta, KH[0], KH[3], 0.1) * kep(Math.abs(van) / 330), h = Math.sign(van); let d = ''
          // Vệt gió kéo sau lưng, vệt loáng trên sàn.
          if (k > 0.03) d += [[-330, 150, 0], [-250, 230, 1], [-160, 180, 2], [-86, 250, 3]].map(([y, l, i]) => { const a = X - h * (138 + 26 * S(ta * 21 + i * 2)), e = kep(a - h * l * k, 26, 998); return (a - e) * h > 12 ? vach(`M${f(a)} ${YH + y}H${f(e)}`, M.trang, 11) : '' }).join('') + vach(`M${f(X - h * 40)} ${YH + 14}H${f(kep(X - h * 420 * k, 26, 998))}`, '#f3e9d2', 13); v.innerHTML = d
          d = ''; const q = khoang(ta, KH[1], KH[3], 0.25) * 0.9; if (q > 0.05) for (const [y, r, o] of [[-300, 104, 0], [-120, 138, 2.2]]) { const a = ta * -15 + o, P = Array.from({ length: 9 }, (_, i) => { const c = a + i * 0.19; return `${f(X + r * C(c))} ${f(YH - 38 + y + r * 0.24 * S(c))}` }); d += vach('M' + P.join('L'), M.trang, f(9 * q)) }
          d += toe(486, YH - 8, (ta - MONG) / 0.4, { r: 120, d: 80, n: 3, g0: 180, g1: 216, w: 13 }) + toe(486, YH - 8, (ta - MONG) / 0.4, { r: 120, d: 80, n: 3, g0: -36, g1: 0, w: 13 }); tr.innerHTML = d
        }
      },
    },
  })

  /* ================= 稳: kê miếng gỗ dưới cái bàn bập bênh ================= */
  const LB = 3.5, YB = 872, XB = 398, HUT = 15, CHAN = 62, KE = 3.42, G_LON = (Math.asin(HUT / (2 * CHAN)) * 180) / PI, NHIP = 0.74, NUOC = '#6cabd1'
  /** Góc nghiêng của bàn: ngả xuống bên chân hụt rồi lại bật lên, tới lúc được kê thì đứng im. */
  const gocBan = (t) => { const a = kep((t - 0.35) / 0.4) * (1 - len(t, KE - 0.45, 0.3)), u = vong((t - 0.4) / NHIP, 1); return G_LON * a * (0.5 - 0.5 * C(u * 2 * PI)) ** 0.8 }
  const sanhNuoc = (t) => { const a = kep((t - 0.4) / 0.5) * (t < KE ? 1 : Math.exp(-(t - KE) * 2.1)); return a * 15 * S(((t - 0.4) / NHIP) * 2 * PI - 0.9) + 1.5 * rung(t, 5.02, 14, 4) }
  Object.assign(NHAN_VAT, {
    banlech: vat('Cái bàn chân thấp chân cao', 170, 92, goc([[-85, -92, 5], [85, -92.5, 5], [85, -77, 4], [73, -76, 2], [70, -HUT, 3], [54, -HUT, 3], [52, -42, 6], [-52, -42, 6], [-54, 0, 3], [-70, 0, 3], [-73, -76, 2], [-85, -77, 4]]), { x: 15, y: -58, to: 1.6 }, () => [{ lop: 'ao', thu: 0, goc: [0, -84], ve: mien('M-100-100H100V-77.500L-100-76.500Z', '#c98d56') }, { lop: 'ao', thu: 1, goc: [0, -74], ve: mien('M-73-77H73V-72H-73Z', '#8a5029') }], { mau: { mau: M.de } }),
    lynuoc: vat('Ly nước', 52, 64, goc([[-26, -64, 3], [26, -64.5, 3], [21, 0, 5], [-20, 0, 5]]), { x: 9.5, y: -26, to: 1.3 }, () => [{ lop: 'ao', san: 1, goc: [0, 0], ve: '<path/><path/>', song: (g, t) => { const w = Math.tan((sanhNuoc(t) * PI) / 180), muc = -50 + 7 * len(t, 0.7, 2.6), k = kep(Math.abs(sanhNuoc(t)) / 8), P = Array.from({ length: 13 }, (_, i) => { const X = -30 + i * 5; return `${X} ${f(muc + X * w + 1.6 * k * S(X * 0.22 + t * 15))}` }); g.children[0].setAttribute('d', `M${P.join('L')}L30 5H-30Z`); g.children[0].setAttribute('fill', NUOC); g.children[1].setAttribute('d', `M${P.join('L')}`); g.children[1].setAttribute('fill', 'none'); g.children[1].setAttribute('stroke', '#c9e6f2'); g.children[1].setAttribute('stroke-width', 3.4) } }, { lop: 'than', thu: 0, goc: [0, -30], ve: vach('M-19.500-57L-16-10', M.trang, 3.4) }], { mau: { mau: '#dbeaec' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    稳: {
      lon: LB, dat: YB, D: 9, vai: { ban: { ai: 'banlech', x: XB }, ly: { ai: 'lynuoc', x: XB, y: 550 }, muc: { ai: 'mucngam', x: 846, y: YB + 12, lon: 3.2 / LB } }, net: { ly: [5, 6, 7], ban: [0, 1, 2, 3, 4], muc: [8, 9, 10, 11, 12, 13] },
      dien: ['0.4 muc nhin ly', '0.6 ly mat hoang 0.6', '1.2 ly mat xoay 2.3', '0.7 ban mat lo 1.4', '1.2 muc mat tron 0.6', '1.85 muc nhin xuongtrai', '2.1 ban mat buon 1.2', '2.3 muc mat vui 0.5', '2.8 muc nhin xuongtrai', '3.45 ban mat tron 0.6', '3.52 ly mat tron 0.6', '4.15 ly mat ngu 0.9', '4.1 ban mat vui 0.9', '4.1 muc nhin ly', '5.05 muc mat chat 0.85', '5.1 ly nhin muc', '5.2 ban nhin muc', '6.15 ly mat vui 1.4', '6.2 ban mat vui 1.3', '6.3 muc nhin ta', '6.5 muc mat vui 1.3', '7.8 ly nhin ta', '7.9 ban nhin ta'],
      sua(the, ta, vai) {
        const b = the.ban, l = the.ly, p = the.muc, B = vai.ban.m, L = vai.ly.m, m = vai.muc.m, a = gocBan(ta), g = (a * PI) / 180, PX = XB - CHAN * LB; nin(B, b, ta, this.D, 0); nin(L, l, ta, this.D, 0); b.rot = a; B.x = PX + CHAN * LB * C(g); B.y = YB + CHAN * LB * S(g); b.dat = 0.5
        const [X, Y] = B.raSan(b, [6, -91.5]); L.x = X; L.y = Y; l.rot = a; l.dat = 0; l.dx += 0.9 * S(ta * 34) * khoang(ta, 0.5, 3.2, 0.3); b.q += 0.03 * rung(ta, KE + 0.03, 24, 9)
        // Cúi xuống đẩy miếng gỗ vào đúng dưới cái chân hụt, đứng dậy, rồi tì cả người lên bàn mà thử.
        const cui = khoang(ta, 2.62, 4, 0.36), thu = khoang(ta, 4.72, 5.95, 0.26), chan = [XB + CHAN * LB, YB - HUT * LB]; p.rot += -30 * cui - 15 * thu; p.q += 0.12 * cui + 0.05 * thu * (1 + S(ta * 24)); p.dx -= 5 * cui + 7 * thu; p.dy -= 5 * thu; p.nhinRot *= 1 - cui
        tayToi(vai, the, 'muc', 'T', this.go(ta, chan), khoang(ta, 2.16, KE + 0.28, 0.25), { k: 0.6, dai: 52 }); const mep = B.raSan(b, [80, -93]); for (const t of ['T', 'P']) tayToi(vai, the, 'muc', t, [mep[0] - (t === 'T' ? 26 : 2), mep[1] - 4], thu, { k: 0.35, dai: 46 }); p.dat = 1 - thu * 0.4
        p.tay.T = phaTay(p.tay.T, THE_TAY.hong(-1), khoang(ta, 6.3, 9.5, 0.35)); p.tay.P = phaTay(p.tay.P, THE_TAY.hong(1), khoang(ta, 6.3, 9.5, 0.35))
      },
      /** Tâm miếng gỗ kê: hiện ra trong tay, rồi trượt vào dưới chân bàn. */
      go: (t, [X, Y]) => { const u = muot((t - 2.75) / (KE - 2.78)); return [tron(700, X + 12, u), tron(700, Y + (HUT * LB) / 2, muot(u * 1.5)) ] },
      dung(x) {
        const g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), kg = x.el(x.sau, 'g'); g.innerHTML = san
        return (ta, the, { hien }) => {
          const h = kep(hien); g.style.opacity = h; const [X, Y] = this.go(ta, [XB + CHAN * LB, YB - HUT * LB]), k = nay((ta - 2.16) / 0.3) * h, H = HUT * LB; kg.innerHTML = k > 0.01 ? `<g transform="translate(${f(X)} ${f(Y)}) scale(${f(k * 100) / 100}) rotate(${f(-16 * (1 - len(ta, 3, 0.3)))})">${hop(-62, -H / 2, 62, H / 2, 6, M.son)}${vach(`M-48 ${-H / 2 + 11}H48`, '#e58a78', 5)}</g>` : ''
          // Mỗi lần bàn chạm đất thì nước sánh ra hai bên miệng ly, rơi xuống bàn, xuống sàn.
          const L = x.vai.ly.m; let d = ''; for (let i = 0; i < 4; i++) { const t0 = 0.4 + NHIP * (i + 0.5), s = i % 2 ? -1 : 1; for (let j = 0; j < 4; j++) { const v = (ta - t0 - j * 0.03) / 0.62; if (v <= 0 || v >= 1) continue; const [a, b] = [L.x + s * 88, L.y - 218], dx = s * (54 + j * 34), Y1 = Math.abs(a + dx - XB) < 296 ? 214 : 540; d += DO_CANH.giotNho(a + dx * v, b - 4 * (62 + j * 16) * v * (1 - v) + Y1 * v * v, (15 - j * 2) * kep((1 - v) / 0.12), NUOC, -s * 40 * (1 - v)) } }
          d += toe(XB + CHAN * LB + 10, YB, (ta - KE - 0.02) / 0.35, { r: 78, d: 60, n: 5, g0: 200, g1: 340, w: 11 })
          // Mặt nước lặng như gương: một ánh loé.
          d += sao(L.x + 52, L.y - 152, 34 * xung(ta, 4.35, 5.05) + 34 * xung(ta, 6.7, 7.5), M.trang); tr.innerHTML = d
        }
      },
    },
  })

  /* ================= 脆: cắn lát khoai tây chiên ================= */
  const LT = 5.1, XT2 = 336, YT2 = 934, LK2 = 3.25, CAN = [1.24, 3.42, 5.5], MIENG = [0, -33]
  /** Viền lát khoai, tâm (0, -42). can: các vết cắn đã có [x, y, r]; mép vết cắn hằn dấu răng. */
  const khoai = (can = []) => { const L = []; for (let i = 0; i < 96; i++) { const a = (i / 96) * 2 * PI, c = C(a), s = S(a); let r = (1 + 0.018 * S(a * 9) + 0.03 * S(a * 2 + 1)) / Math.hypot(c / 52, s / 41); for (const [x, y, R] of can) { const b = x * c + y * s, k = R * R - (x * x + y * y - b * b); if (b > 0 && k > 0) { const v = b - Math.sqrt(k), g = Math.atan2(v * s - y, v * c - x); if (v < r) r = Math.max(9, v + 2.6 * Math.abs(S(g * 5))) } } L.push(`${f(r * c)} ${f(-42 + r * s)}`) } return 'M' + L.join('L') + 'Z' }
  const VET = [[-55, -10, 22], [-40, -36, 21], [-7, -47, 22]]
  Object.assign(NHAN_VAT, {
    latkhoai: vat('Lát khoai tây chiên', 104, 84, khoai(), { x: 13, y: -38, to: 1.65 }, () => [{ lop: 'ao', san: 1, goc: [0, -42], ve: vach([-66, -40, -14, 12, 38, 64].map((x) => `M${x}-92C${x + 14}-74 ${x - 12}-60 ${x + 2}-42S${x + 12}-12 ${x} 8`).join(''), '#dfa53c', 5) }, { lop: 'ao', thu: 0, goc: [0, -42], ve: E(35, -66, 9, 5, '#c98330') + E(-18, -9, 10, 4.5, '#c98330') + cham(41, -28, 3.4, '#c98330') + cham(-1, -72, 2.6, '#c98330') }], { mau: { mau: '#f3c75a' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    脆: {
      lon: LT, dat: YT2, D: 8.8, vai: { muc: { ai: 'mucngam', x: XT2, them: ['mieng -32:1.55 0.9 hato 1.26 rang 1.52 ngang 1.72 bi 1.9 ngang 2.08 bi 2.26 ngang 2.44 0 3.05 hato 3.44 rang 3.7 ngang 3.9 bi 4.08 ngang 4.26 bi 4.44 ngang 4.62 0 5.12 hato 5.52 rang 5.78 ngang 5.98 bi 6.16 ngang 6.34 bi 6.55 luoi 7.15 0'] }, khoai: { ai: 'latkhoai', x: 704, y: 640, lon: LK2 / LT } }, net: { muc: [0, 1, 2, 3, 7], khoai: [4, 5, 6, 8, 9] },
      dien: ['0.25 muc nhin khoai', '0.4 khoai nhin muc', '0.75 khoai mat hoang 1.1', '0.95 muc mat tron 0.3', '1.26 muc mat chat 0.3', '1.58 muc mat vui 1.25', '1.9 khoai nhin trentrai', '2.95 muc nhin khoai', '3.1 khoai mat hoang 0.9', '3.44 muc mat chat 0.3', '3.78 muc mat vui 1.15', '4.1 khoai mat lo 0.9', '5 muc nhin khoai', '5.15 khoai mat chat 0.9', '5.52 muc mat chat 0.3', '5.84 muc mat ngu 0.75', '6.1 khoai mat buon 1.1', '6.6 muc mat vui 1.4', '7.3 khoai mat vui 0.9', '8 muc nhin ta', '8.1 khoai nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.khoai, m = vai.muc.m, k = vai.khoai.m; nin(k, q, ta, this.D, 0); const n = CAN.filter((t) => ta >= t).length, dk = khoai(VET.slice(0, n)); doiThan(k, dk); k.g.querySelector('clipPath path').setAttribute('d', dk); q.dat = 0
        let can1 = 0, nhai = 0; for (const t of CAN) { can1 = Math.max(can1, muot((ta - t + 0.42) / 0.38) * (1 - nay((ta - t - 0.08) / 0.3))); nhai += khoang(ta, t + 0.3, t + 1.25, 0.12) } const giat = CAN.reduce((s, t) => s + rung(ta, t + 0.02, 60, 9), 0)
        p.rot += -4 * khoang(ta, 0.45, 0.95, 0.2) + 7 * can1 + 1.2 * S(ta * 17) * nhai; p.q += 0.035 * Math.max(0, S(ta * 17)) * nhai - 0.05 * can1 + 0.06 * giat; p.nhinRot *= 0.5
        // Đưa lát khoai lên miệng, mỗi lần xoay một góc khác cho vết cắn mới, rồi giật ra.
        const mi = m.raSan(p, MIENG), i = Math.min(CAN.length - 1, CAN.findIndex((t) => ta < t + 0.4) < 0 ? 2 : CAN.findIndex((t) => ta < t + 0.4)), [vx, vy, vr] = VET[i], g = [-6, -34, -72][i], a = (g * PI) / 180, bx = vx * (1 - (vr * 0.35) / Math.hypot(vx, vy)), by = vy * (1 - (vr * 0.35) / Math.hypot(vx, vy)), nghi = [706, 520 + 7 * S(ta * 2)], M1 = [mi[0] + 18 - (bx * C(a) - by * S(a)) * LK2, mi[1] + 4 - (bx * S(a) + by * C(a)) * LK2]
        const G = tron(5 + 2 * S(ta * 1.7), g, can1), Cx = tron(nghi[0], M1[0], can1) + 5 * giat, Cy = tron(nghi[1], M1[1], can1); datGiua(k, q, Cx, Cy, G); this.giua = [Cx, Cy]
        const o = (x, y) => { const e = (G * PI) / 180; return [Cx + (x * C(e) - y * S(e)) * LK2, Cy + (x * S(e) + y * C(e)) * LK2] }; tayToi(vai, the, 'muc', 'P', o(tron(-20, 6, can1), 41), len(ta, 0.2, 0.3), { k: 0.75, dai: 62 }); p.tay.T = phaTay(p.tay.T, { c: [-47, -30 + 3 * S(ta * 17) * nhai], k: 0.9 }, nhai)
      },
      dung(x) {
        const tr = x.el(x.truoc, 'g'), VUN = Array.from({ length: 22 }, (_, i) => ({ g: ((i % 4 === 3 ? 172 + i * 1.4 : -84 + (i * 104) / 21) * PI) / 180, v: 330 + ((i * 97) % 190), r: 9 + ((i * 7) % 11), q: (i * 71) % 360 }))
        const vun = (X, Y, u, k, n = 22) => VUN.slice(0, n).map(({ g, v, r, q }, i) => { const l = 0.2 + 0.8 * (1 - (1 - u) ** 2), a = X + C(g) * v * l * k, b = Y + S(g) * v * l * k * 0.95 + 520 * u * u * k; const mep1 = kep((994 - b) / 50) * kep((a - 28) / 40) * kep((996 - a) / 40); return mep1 < 0.05 ? '' : `<path transform="translate(${f(a)} ${f(b)}) rotate(${f(q + u * 500)}) scale(${f(r * mep1 * kep((1 - u) / 0.2) * 10) / 100})" d="M-10 7L-3-10L11-4L6 9Z" fill="${i % 3 ? '#f3c75a' : '#c98330'}"/>` }).join('')
        return (ta, the) => {
          let d = ''; const m = x.vai.muc.m, [X, Y] = m.raSan(the.muc, MIENG)
          for (const t of CAN) { const u = (ta - t) / 1.05; if (u > 0 && u < 1) d += vun(X + 26, Y, u, 1); d += toe(...this.giua, (ta - t) / 0.45, { r: 192, d: 78, n: 8, g0: -96, g1: 62, w: 17 }); for (let j = 0; j < 4; j++) { const v = (ta - t - 0.42 - j * 0.2) / 0.5; if (v > 0 && v < 1) d += vun(X + (j % 2 ? 26 : -20), Y + 8, v, 0.36, 7) } }
          tr.innerHTML = d
        }
      },
    },
  })

  /* ================= 熟: quả táo chín dần rồi buông cành ================= */
  const LA = 3.3, XA = 652, YA = 470, BUONG = 3.72, HUNG = 4.18, YD = 852, XANH = '#8fae4c'
  const laTao = '<g>' + vach('M0-76C0-90 3-98 9-106', M.nau, 5.4) + '</g>', laXanh = mien('M4-92C10-110 28-117 47-112C43-95 25-85 4-92Z', '#5b8a4c') + vach('M12-96C22-99 30-103 38-108', '#46703a', 2)
  const taoMon = (chin) => () => [{ lop: 'sau', san: 1, goc: [0, -80], ve: laTao }, { lop: 'than', san: 1, vien: 1, lac: 1.6, goc: [4, -92], ve: laXanh }, ...(chin ? [] : [{ lop: 'ao', san: 1, goc: [0, -40], ve: '<circle fill="#cfb23f"/><circle fill="#de7f38"/><circle fill="#c93a2e"/>', song: (g, t) => { const u = kep((t - 1.02) / 1.75), r = 132 * (0.35 * u + 0.65 * muot(u)); [26, 13, 0].forEach((o, i) => { const e = g.children[i]; e.setAttribute('cx', 40); e.setAttribute('cy', -36); e.setAttribute('r', f(Math.max(0, (r > 0.5 ? r + o * kep(r / 30) : 0)))) }) } }]), { lop: 'than', san: 1, goc: [-34, -60], ve: vach('M-40-60C-39-70-34-76-27-79', chin ? '#e58a78' : '#cfe0a0', 4), ...(chin ? {} : { sang: (t) => 1 - 0.45 * len(t, 2.2, 0.5) }) }]
  Object.assign(NHAN_VAT, {
    taochua: vat('Quả táo đang chín', 104, 92, NHAN_VAT.tao.than.D, { x: 14, y: -52, to: 1.5 }, taoMon(0), { mau: { mau: XANH } }),
    taochin: vat('Quả táo chín mọng', 104, 92, NHAN_VAT.tao.than.D, { x: 14, y: -52, to: 1.5 }, taoMon(1), { mau: { mau: M.son } }),
  })
  Object.assign(CANH, {
    熟: {
      lon: LA, dat: YA, D: 9, vai: { muc: { ai: 'mucngam', x: 368, y: 940, lon: 3.75 / LA }, tao: { ai: 'taochua', x: XA, them: ['mieng -30:1.5 2.85 ha 3.45 0'], hoa: { ai: 'taochin', t: 3.6, giay: 0.02 } } }, net: { tao: [0, 1, 2, 3, 8, 9, 10], muc: [4, 5, 6, 7, 11, 12, 13, 14] },
      dien: ['0.15 tao mat ngu 1.35', '0.35 muc nhin tao', '1.5 tao mat tron 0.4', '1.9 tao nhin xuongtrai', '1.25 muc mat tron 0.8', '2.85 tao mat ngu 0.62', '3.47 tao mat vui 0.3', '3.76 tao mat tron 0.4', '2.6 muc mat vui 0.7', '3.76 muc mat tron 0.45', '4.2 tao mat vui 1.2', '4.35 muc mat vui 1.2', '5.6 tao nhin muc', '5.7 muc nhin tao', '6 muc mat vui 1.6', '6.1 tao mat vui 1.5', '7.7 muc nhin ta', '7.8 tao nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.tao, m = vai.muc.m, cac = [vai.tao.m, ...vai.tao.chuoi.map((c) => c.m)]; nin(cac[0], q, ta, this.D, 0); q.dat = 0
        const lac = (3.4 * S(ta * 2.1) + 5 * xung(ta, 2.85, 3.5)) * (1 - len(ta, BUONG - 0.1, 0.1)), g = (lac * PI) / 180, R = 106 * LA, nhun = 34 * rung(ta, HUNG, 11, 4.5) * 1.2, day = YD + nhun * 0.8 + 5 * S(ta * 2.2) * len(ta, 5, 0.5) - 26 * xung(ta, 5.9, 6.4) - 26 * xung(ta, 6.4, 6.9)
        const u = kep((ta - BUONG) / (HUNG - BUONG)), Xb = tron(XA, 664, len(ta, HUNG, 0.4)), Y = ta < BUONG ? YA : ta < HUNG ? tron(YA, YD, u * u) : day; for (const c of cac) { c.x = ta < BUONG ? XA - R * S(g) : Xb; c.y = ta < BUONG ? YA - R + R * C(g) : Y } q.rot = ta < BUONG ? lac : 6 * rung(ta, HUNG, 9, 3) - 4 * len(ta, 5.4, 0.5); q.q += -0.07 * S(u * PI) + 0.13 * rung(ta, HUNG, 20, 6) - 0.05 * khoang(ta, 2.9, 3.4, 0.2)
        // Chín căng mọng: phồng thêm một chút.
        q.hien *= 0.93 + 0.07 * nay((ta - 2.4) / 0.5)
        const san1 = len(ta, 2.6, 0.45), om = len(ta, HUNG - 0.22, 0.2), D = ta < HUNG ? YD : day, hao = 3 * S(ta * 15) * san1 * (1 - om); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 54 + (s > 0 ? 6 : 0), -78 + hao], k: 0.8, dai: 56 }, san1); tayToi(vai, the, 'muc', 'P', [Xb + 52, D + 7], om, { k: 0.45, dai: 50 }); p.tay.T = phaTay(p.tay.T, { c: [-51, -34 - 14 * (xung(ta, 5.9, 6.4) + xung(ta, 6.4, 6.9)) + 2 * S(ta * 2.2)], k: 0.9 }, om); p.rot += 5 * san1 + 3 * rung(ta, HUNG, 11, 4); p.q += 0.06 * san1 + 0.12 * rung(ta, HUNG, 11, 5) - 0.05 * (xung(ta, 5.9, 6.4) + xung(ta, 6.4, 6.9)); p.nhinRot *= 0.5
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), la1 = (X, Y, r, k, m = '#5b8a4c') => `<g transform="translate(${X} ${Y}) rotate(${r}) scale(${k})">${mien('M0 0C18-34 66-40 104-10C74 26 28 30 0 0Z', m)}${vach('M14-2Q50-14 82-9', '#46703a', 5)}</g>`
        return (ta, the, { hien }) => {
          const h = nay(kep(hien)), b = 20 * rung(ta, BUONG, 13, 3) * -1 + 1.5 * S(ta * 2.1); g.setAttribute('transform', `translate(${f(420 * (1 - h))} ${f(-200 * (1 - h))}) rotate(${f(b * 0.16)} 1044 60)`)
          if (!g.firstChild) g.innerHTML = mien('M1070 34C930 62 800 74 690 92C610 104 520 100 430 128L432 142C530 122 620 128 700 120C810 108 930 112 1070 104Z', M.nau) + vach('M860 84C840 130 846 160 838 190', M.nau, 11) + vach('M684 108L682 126', M.nau, 13) + la1(444, 134, 168, 0.95) + la1(500, 118, -62, 0.8, '#6f9a56') + la1(560, 118, 118, 0.92) + la1(770, 92, -38, 0.86, '#6f9a56') + la1(792, 106, 66, 1.02) + la1(930, 90, 118, 0.95, '#6f9a56') + la1(960, 74, -30, 0.7) + `<g transform="translate(838 300) scale(1.25)">${mien(NHAN_VAT.tao.than.D, XANH)}${vach('M0-76C0-84 1-88 1-94', M.nau, 6)}${vach('M-40-60C-39-70-34-76-27-79', '#cfe0a0', 5)}</g>`
          let d = toe(XA + 28, YA - 100 * LA, (ta - BUONG) / 0.32, { r: 22, d: 44, n: 6, w: 9 }); const c = x.vai.tao.m; for (const [t, a, y, r] of [[4.45, 150, -250, 40], [4.62, -128, -262, 30], [6.3, 156, -190, 36], [6.5, -96, -290, 28], [2.75, 150, -230, 34]]) d += sao(c.x + a, c.y + y, r * xung(ta, t, t + 0.75), M.trang); tr.innerHTML = d
        }
      },
    },
  })

  /* ================= 紧: siết con ốc ================= */
  const O = [512, 485], RT = 172, LX = 2.34, TAY = -122, SIET = [1.32, 2.28, 2.92, 4.26], LG2 = 3.8, LO = 3, YX = O[1] + RT - TAY * LX
  /** Đã siết được mấy vòng (0…3): lấy đà, quay nhanh, vòng cuối nặng dần, nhích từng nấc. */
  const vongSiet = (t) => { const [a, b, c, d] = SIET; if (t <= a) return 0; if (t < b) { const u = (t - a) / (b - a); return u ** 1.5 } if (t < c) return 1 + (t - b) / (c - b); const u = kep((t - c) / (d - c)); return 2 + (1 - (1 - u) ** 2.1) + 0.014 * S(u * 26) * S(u * PI) }
  Object.assign(NHAN_VAT, {
    tamvan: vat('Tấm ván', 200, 46, goc([[-100, -45, 4], [100, -46, 4], [99, -1, 4], [-99, 0, 4]]), { giua: -68, x: 11.5, y: -25, to: 1.35 }, () => [{ lop: 'ao', thu: 0, goc: [0, -23], ve: vach('M-108-35C-60-40-40-31 0-35S70-40 108-34M-108-10C-70-6-30-13 4-9S80-6 108-11M52-22C62-27 78-26 88-20', '#b07a3f', 2.4) + mien('M-104-48H104V-41.500H-104Z', '#dcae78') }], { mau: { mau: '#c9925a' } }),
    conoc: vat('Con ốc', 60, 64, goc(Array.from({ length: 6 }, (_, i) => { const a = ((30 + i * 60) * PI) / 180; return [32 * C(a), -32 + 32 * S(a), 4] })), { x: 10.5, y: -33, to: 1.45 }, () => [{ lop: 'than', thu: 0, goc: [0, -32], ve: `<circle cx="0" cy="-32" r="23.500" fill="#a4adb5"/>` }], { mau: { mau: '#7d8891' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    紧: {
      lon: LO, dat: O[1] + 32 * LO, D: 9, vai: { van: { ai: 'tamvan', x: O[0], y: O[1] + 23 * LG2, lon: LG2 / LO }, oc: { ai: 'conoc', x: O[0] }, muc: { ai: 'mucngam', x: O[0], y: YX, lon: LX / LO } }, net: { van: [2, 4, 5], oc: [3, 6], muc: [0, 1, 7, 8, 9] },
      dien: ['0.3 oc mat hoang 0.95', '0.4 van mat buon 1', '0.35 muc nhin len', '1.3 oc mat chat 0.8', '2.14 oc mat tron 0.12', '2.26 oc mat chat 0.55', '2.84 oc mat tron 0.14', '2.98 oc mat chat 1.6', '1.45 van mat tron 1.2', '2.9 van nhin phai', '1.3 muc mat vui 1.5', '3 muc mat chat 1.65', '4.6 oc mat tron 0.35', '4.7 van nhin ta', '4.95 oc mat vui 0.8', '4.75 muc nhin trenphai', '5.5 muc mat chat 1.45', '5.55 van nhin phai', '5.8 oc nhin muc', '6.1 oc mat ngu 1.1', '6.3 van mat ngu 0.9', '7.35 muc nhin oc', '7.6 muc mat vui 1', '7.6 oc nhin ta', '7.7 oc mat vui 0.9', '7.75 van nhin ta', '7.8 van mat vui 0.9'],
      sua(the, ta, vai) {
        const v = the.van, o = the.oc, p = the.muc, V = vai.van.m, K = vai.oc.m, m = vai.muc.m; nin(V, v, ta, this.D, 0); nin(K, o, ta, this.D, 0); v.dat = o.dat = 0; const n = vongSiet(ta), long = (1 - kep(n / 2.85)) ** 1.15 * kep(ta / 0.5), cung = ta > SIET[3] ? 5 * S((ta - SIET[3]) * 9) * khoang(ta, SIET[3], 4.72, 0.1) : 0
        // Lỏng: tấm ván đung đưa quanh con ốc, con ốc lọc cọc. Càng siết càng im.
        const lac = long * (8.5 * S(ta * 6.4) + 1.6 * S(ta * 23)), dx = long * 6 * S(ta * 12.8), dy = long * 7 * C(ta * 6.4), th = 360 * n; datGiua(V, v, O[0] + dx, O[1] + dy, lac); const hut = 1 + 0.16 * long + 0.02 * khoang(ta, 3, 4.6, 0.3) * S(ta * 40); o.hien *= hut; datGiua(K, o, O[0] - long * 9 + dx * 0.4, O[1] - long * 12 + dy * 0.4, th + long * 7 * S(ta * 9.6) + cung * 0.1); m.x = O[0]; m.y = YX; K.y = O[1] - long * 12 + dy * 0.4 + 32 * LO * hut
        const RO = SIET[3] + 0.62, NHAY = 5, BAM = 5.42, TUT = 6.95, Xn = 800, Yn = O[1] + 21 * LG2; this.long = long; this.th = th + cung
        if (ta < RO) { // hai tay nắm cán, cả người quay theo như xà đơn
          const bam = len(ta, 0.62, 0.35), g = ((90 + this.th) * PI) / 180, H = [O[0] + RT * C(g), O[1] + RT * S(g)], da = 0.2 * xung(ta, 1.02, 1.42), tre = 13 * kep((vongSiet(ta + 0.03) - vongSiet(ta - 0.03)) / 0.06 / 1.5) * (ta > SIET[0] ? 1 : 0), G = this.th - tre, e = ((90 + G) * PI) / 180; p.dat = 1 - len(ta, SIET[0], 0.08) + 0
          p.q += da; if (ta > SIET[0]) { p.q -= 0.04 * kep(tre / 10); p.nhinRot = 0; datGiua(m, p, H[0] + C(e) * (-TAY - 62) * LX, H[1] + S(e) * (-TAY - 62) * LX, G); p.dat = 0; p.chan = (i, c) => [c[0] * 0.8, c[1] + 7 * kep(tre / 8)] }
          for (const [t, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, 'muc', t, [H[0] + s * 13 * C(e - PI / 2), H[1] + s * 13 * S(e - PI / 2)], bam, { k: 0.35, dai: 66 }); if (ta > SIET[3]) p.dat = khoang(ta, 4.6, 9, 0.1); return
        }
        // Nhảy lên đu tấm ván mà lắc: ván không nhúc nhích, chỉ có mực đung đưa.
        const xa = [Xn, Yn], u = kep((ta - NHAY) / (BAM - NHAY)); if (ta < NHAY) { p.q += 0.16 * xung(ta, NHAY - 0.24, NHAY + 0.02); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay({ c: [s * 8, TAY], k: 0.35, dai: 66 }, THE_TAY.nghi(s), len(ta, RO, 0.25)); return }
        const voi = (u1) => { for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(THE_TAY.nghi(s), { c: [s * 20, TAY + 3], k: 0.4, dai: 66 }, u1) }
        if (ta < BAM) { m.x = tron(O[0], Xn, u); m.y = tron(YX, Yn - TAY * LX, u) - 4 * 46 * u * (1 - u); p.dat = 1 - kep(u * 4); voi(muot(u * 1.8)); p.nhinRot = 0; return }
        if (ta < TUT) { const g = 25 * S((ta - BAM) * 7.4) * khoang(ta, BAM, TUT, 0.18), e = ((90 + g) * PI) / 180; p.q -= 0.05 * Math.abs(S((ta - BAM) * 7.4)); datGiua(m, p, xa[0] + C(e) * (-TAY - 62) * LX, xa[1] + S(e) * (-TAY - 62) * LX, g); p.dat = 0; for (const [t, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, 'muc', t, [xa[0] + s * 46, xa[1]], 1, { k: 0.3, dai: 66 }); p.chan = (i, c) => [c[0] - g * 0.5 * (1 + i * 0.1), c[1] + 6]; return }
        const w = kep((ta - TUT) / 0.22); m.x = Xn; m.y = tron(Yn - TAY * LX, YX, w * w); p.dat = w; p.q += 0.16 * rung(ta, TUT + 0.22, 15, 6); voi(1 - len(ta, TUT + 0.04, 0.3)); if (ta > 7.4) { p.tay.T = phaTay(p.tay.T, THE_TAY.hong(-1), len(ta, 7.5, 0.35)); p.tay.P = phaTay(p.tay.P, THE_TAY.hong(1), len(ta, 7.5, 0.35)) }
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), bong = x.el(null, 'g'), cl = x.el(null, 'g'), tr = x.el(x.truoc, 'g'); x.vai.oc.m.g.before(bong); x.vai.muc.m.g.before(cl)
        g.innerHTML = hop(-20, 800, 1044, 1044, 0, NEN) + mien(goc([[430, 196, 8], [594, 194, 8], [594, 880, 5], [430, 880, 5]]), GO_DAM) + vach('M456 236V860M568 240V850M512 610C500 690 524 740 512 850', '#64401f', 6) + E(512, 884, 128, 13, NEN_DAM)
        cl.innerHTML = hop(96, -21, RT + 34, 21, 19, M.son) + vach(`M132 0H${RT + 4}`, '#e58a78', 7) + `<circle r="104" fill="none" stroke="${M.son}" stroke-width="30"/>`
        return (ta, the, { hien }) => {
          const h = kep(hien), l = this.long; g.style.opacity = h
          // Bóng của đầu ốc trên tấm ván: xa là còn hở, siết tới đâu bóng rút vào tới đấy.
          bong.innerHTML = cham(f(O[0] + 5 + 24 * l), f(O[1] + 7 + 40 * l), f(97 - 6 * l), '#8a5a2c', `opacity="${f(h * 100) / 100}"`)
          const k = nay((ta - 0.62) / 0.3) * (1 - len(ta, 4.74, 0.2)); cl.style.display = k > 0.01 ? '' : 'none'; cl.setAttribute('transform', `translate(${f(O[0] - l * 9)} ${f(O[1] - l * 12)}) rotate(${f(90 + this.th)}) scale(${f(k * 100) / 100})`)
          let d = ''; const v = vongSiet(ta), q = khoang(ta, SIET[0] + 0.2, SIET[2] + 0.3, 0.3); if (q > 0.03) for (const [r, o] of [[330, 0.4], [420, 0.62]]) { const a0 = ((90 + 360 * v) * PI) / 180 - o, P = Array.from({ length: 10 }, (_, i) => `${f(O[0] + r * C(a0 - i * 0.075))} ${f(O[1] + r * S(a0 - i * 0.075))}`); d += vach('M' + P.join('L'), M.trang, f(11 * q)) }
          d += toe(O[0], O[1], (ta - SIET[3] - 0.03) / 0.45, { r: 142, d: 62, n: 10, w: 13 }) + sao(O[0] + 66, O[1] - 66, 44 * xung(ta, 4.95, 5.7) + 40 * xung(ta, 7.7, 8.4), M.trang); tr.innerHTML = d
        }
      },
    },
  })
}
