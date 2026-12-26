/* 9. BẾP VÀ BÀN ĂN: nhân vật, đồ vật và cảnh của nhóm.
   Đồ dùng chung của nhóm 9 và 10 nằm ở DO_CANH: goc (đa giác bo góc), theo (nhóm SVG bám theo một vật), ngoi (đặt con này lên người con kia). */
Object.assign(DO_CANH, {
  /** Đa giác bo góc: [[x, y, bán kính], …]. Dùng cho đồ gỗ, đồ hộp: cạnh thẳng, góc mềm như cắt giấy. */
  goc(ds, r0 = 4) {
    const n = ds.length; let d = ''
    ds.forEach(([x, y, r = r0], i) => {
      const a = ds[(i + n - 1) % n], b = ds[(i + 1) % n], la = Math.hypot(a[0] - x, a[1] - y) || 1, lb = Math.hypot(b[0] - x, b[1] - y) || 1, u = Math.min(r, la / 2), v = Math.min(r, lb / 2)
      d += `${i ? 'L' : 'M'}${f(x + ((a[0] - x) / la) * u)} ${f(y + ((a[1] - y) / la) * u)}` + (r ? `Q${f(x)} ${f(y)} ${f(x + ((b[0] - x) / lb) * v)} ${f(y + ((b[1] - y) / lb) * v)}` : '')
    })
    return d + 'Z'
  },
  /** Tư thế p của vật m kể cả nhịp thở, để thứ khác bám vào không bị trượt. */
  tho: (m, p, ta, D) => ({ ...p, q: p.q - S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7) }),
  /** Cho nhóm g dùng toạ độ riêng của vật m. */
  theo(g, m, p, ta, D) { g.setAttribute('transform', `matrix(${m.maTran(DO_CANH.tho(m, p, ta, D)).map((v) => v.toFixed(3)).join(' ')})`) },
  /** Đặt chân của vai con vào điểm q (toạ độ riêng của vai vat), nghiêng theo vật. Gọi trong sua(). */
  ngoi(the, vai, con, vat, q, ta, D) {
    const v = vai[vat].m, c = vai[con].m, [X, Y] = v.raSan(DO_CANH.tho(v, the[vat], ta, D), q), p = the[con]
    p.dx += (X - c.x) / c.s; p.dy += (Y - c.y) / c.s; p.rot += the[vat].rot + the[vat].nhinRot; p.dat = 0
  },
  /** Ánh lấp lánh bốn cánh, tâm (x, y), cỡ r. */
  sao: (x, y, r, m) => (r < 0.3 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x + r * 0.14)} ${f(y - r * 0.14)} ${f(x + r)} ${f(y)}Q${f(x + r * 0.14)} ${f(y + r * 0.14)} ${f(x)} ${f(y + r)}Q${f(x - r * 0.14)} ${f(y + r * 0.14)} ${f(x - r)} ${f(y)}Q${f(x - r * 0.14)} ${f(y - r * 0.14)} ${f(x)} ${f(y - r)}Z`, m)),
  /** Miếng thịt ba chỉ kho màu cánh gián, tâm ở 0,0, rộng 44. */
  baChi: () => mien(DO_CANH.goc([[-22, -13, 5], [20, -15, 5], [23, 12, 6], [-21, 14, 6]]), '#8a3d1f') + mien('M-21.500-6Q0-10 21.500-7.500L22-1.500Q0-4-21.500 0Z', '#e8bd87') + mien('M-21 6.500Q0 2.500 22.300 5L22.600 8.500Q0 6.500-21 10Z', '#e8bd87') + vach('M-15-10.500Q-4-12.500 6-12', '#c9774a', 2.4),
})
{
  const { goc, theo, sao, baChi } = DO_CANH, NUOC = '#6fa8c9', NUOC_NHAT = '#a9cfe0', THEP = '#b4bfc1', THEP_DAM = '#8d999c', E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)) // một nhịp lên rồi xuống
  const song1 = (x0, x1, y, a, t, day) => { let d = `M${x0} ${day}`; for (let i = 0; i <= 10; i++) { const x = tron(x0, x1, i / 10); d += `L${f(x)} ${f(y + S(i * 0.9 + t * 4) * a)}` } return d + `L${x1} ${day}Z` }

  Object.assign(NHAN_VAT, {
    /* ---------- Bát không: cùng dáng bát cơm, nghiêng cho thấy lòng bát ---------- */
    bat: vat('Cái bát', 122, 92, outline([[0, -92], [42, -88], [61, -76, 0.8], [53, -40], [33, -13], [21, -8, 0.5], [22, 0, 0.5], [-21, 0, 0.5], [-21, -8, 0.5], [-34, -14], [-54, -41], [-61, -76, 0.8], [-42, -88]]), { x: 14, y: -40, to: 1.3 }, () => [
      { lop: 'than', thu: 0, goc: [0, -76], ve: E(0, -76, 60, 15.5, M.trang) + E(0, -74.5, 53, 11.5, '#d9ccb0') + mien('M-41-67.500Q0-76 41-67.500Q22-62.800 0-62.800Q-22-62.800-41-67.500Z', '#c8b998') },
      { lop: 'ao', thu: 1, goc: [0, -20], ve: mien('M-70-24Q0-14 70-24V-14.500Q0-4.500-70-14.500Z', M.trang) },
    ], { mau: { mau: M.cham } }),
    /* ---------- Một chiếc đũa: đầu gắp ở 0,0 ---------- */
    dua: vat('Chiếc đũa', 20, 166, goc([[-9.5, -165, 5], [9, -166, 5], [3.4, 0, 3.4], [-3, 0, 3.4]]), { x: 4.4, y: -124, to: 0.98 }, () => [{ lop: 'ao', thu: 0, goc: [0, -156], ve: mien('M-20-180H20V-148.500L-20-147.500Z', M.son) + vach('M-18-142.500L18-143.500', M.nghe, 3) }], { mau: { mau: '#b8773d' } }),
    /* ---------- Cốc thuỷ tinh: nước dâng theo giờ ---------- */
    coc: vat('Cái cốc', 116, 106, outline([[-46, -103, 0.5], [0, -107], [45, -104, 0.5], [43, -88, 0.4], [60, -89], [72, -73], [69, -47], [54, -31], [38.5, -28, 0.4], [36.5, -7, 0.7], [29, 0, 0.6], [-30, 0, 0.6], [-37.500, -7, 0.7]]), { x: 13.5, y: -46, to: 1.35 }, () => {
      const muc = (t) => tron(-14, -82, muot((t - 1.15) / 3.1))
      return [{ lop: 'than', thu: 0, goc: [44, -58], ve: mien(outline([[41.5, -76], [54, -77], [60.5, -67], [57.5, -50], [49, -41.5], [39.6, -41]]), GIAY) },
        { lop: 'ao', thu: 0, goc: [0, -10], ve: '', song: (g, t) => { const y = muc(t), dang = t > 1.1 && t < 4.4, d = t < 1.1 ? 0 : t > 4.4 ? Math.exp(-(t - 4.4) * 1.3) : 1; g.innerHTML = mien(song1(-60, 38, y, 0.5 + 2.4 * d, t, -7), NUOC) + (dang ? mien(`M-5-120L5-120L${f(6.5 + S(t * 21))} ${f(y + 8)}L${f(-6.5 + S(t * 17))} ${f(y + 8)}Z`, NUOC_NHAT) : '') + [[-20, 0], [9, 0.4], [24, 0.75], [-6, 0.6]].map(([x, u]) => { const k = (((t * 0.5 + u) % 1) + 1) % 1; return dang ? cham(x + S(t * 5 + u * 9) * 2, f(tron(-12, y + 5, k)), f(2.6 * S(k * PI)), NUOC_NHAT) : '' }).join('') + mien('M-60-7.500L60-7.500V8H-60Z', '#c3d6da') } },
        { lop: 'ao', thu: 0, goc: [44, -58], ve: mien('M42.300-86L37-14L41-14L46-60L47-88Z', '#e3edee') },
        { lop: 'than', thu: 1, goc: [0, -103], ve: E(0, -103.500, 45, 5, '#eef5f5') + vach('M-34-88L-31-52', M.trang, 4.4) },
        { lop: 'sau', thu: 0, goc: [0, -150], ve: '', song: (g, t) => { const a = tron(-190, -100, muot((t - 0.85) / 0.3)), b = tron(-190, -100, muot((t - 4.2) / 0.25)); g.innerHTML = t > 0.85 && b < -101 ? mien(`M-5 ${f(b)}L5 ${f(b)}L5 ${f(a)}L-5 ${f(a)}Z`, NUOC) : '' } }]
    }, { mau: { mau: '#d3e2e4' }, mauMat: M.muc }),
    /* ---------- Chai nước ngọt cam, bọt ga sủi bên trong ---------- */
    chaingot: vat('Chai nước ngọt', 66, 140, outline([[-12, -139, 0.4], [12, -139.5, 0.4], [12.5, -112], [17, -98], [30, -82], [33, -66], [29, -50], [32, -30], [32, -8, 0.7], [25, 0, 0.6], [-26, 0, 0.6], [-32.5, -8, 0.7], [-32, -30], [-29, -50], [-33, -66], [-29, -83], [-17, -98], [-12, -112]]), { x: 13, y: -67, to: 1.4 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -120], ve: mien('M-40-150H40V-108Q0-104-40-108Z', '#efcfa8') },
      { lop: 'ao', thu: 0, goc: [0, -20], ve: '', song: (g, t) => { const d = 0.35 + 0.65 * kep((t - 2.4) / 0.5) * kep((5.6 - t) / 1.4); g.innerHTML = Array.from({ length: 11 }, (_, i) => { const k = (((t * (0.24 + 0.05 * (i % 4)) + i * 0.37) % 1) + 1) % 1, x = ((i * 17) % 47) - 23; return i / 11 < d ? cham(f(x * (1 - 0.72 * kep((k - 0.55) / 0.4)) + S(t * 3 + i) * 1.4), f(-6 - 98 * k), f((2 + (i % 3)) * kep(k / 0.12) * kep((1 - k) / 0.08)), '#f0a25f') : '' }).join('') } },
      { lop: 'ao', thu: 1, goc: [0, -28], ve: mien('M-50-45Q0-40 50-45V-15Q0-10-50-15Z', M.trang) + cham(0, -28.500, 9.5, M.nghe) + cham(0, -28.500, 6.6, '#f0c063') + vach('M0-34.500V-22.500M-5.300-31.500L5.300-25.500M5.300-31.500L-5.300-25.500', M.trang, 1.6) },
      { lop: 'than', thu: 2, goc: [0, -132], ve: mien(goc([[-14.500, -141, 5], [14.500, -142, 5], [17, -127, 2], [-16.500, -126.500, 2]]), M.cham) + vach('M-8.500-136V-130M0-136.500V-130M8.500-136.500V-130', M.chamDam, 2.2) },
    ], { mau: { mau: M.cam } }),
    /* ---------- Đĩa thịt ba chỉ ---------- */
    dia: vat('Cái đĩa', 156, 78, outline([[0, -76], [44, -69], [72, -52], [77, -36], [66, -17], [38, -4], [0, 0], [-39, -4], [-67, -17], [-77, -37], [-71, -53], [-43, -69]]), { x: 14, y: -13.5, to: 1.3 }, () => [
      { lop: 'than', thu: 0, goc: [0, -44], ve: E(0, -45, 57, 22.5, M.cham) + E(0, -45, 53, 19.5, '#ece2cc') },
      ...[[-19, -52, -9], [20, -54, 8], [1, -43, -3]].map(([x, y, g0], i) => ({ lop: 'than', thu: 1 + i, goc: [x, y], ve: `<g transform="translate(${x} ${y}) rotate(${g0}) scale(1.08)">${baChi()}</g>`, dong: (t) => { const u = kep((t - 3.05 - i * 0.13) / 0.95), h = S(u * PI); return `translate(0 ${f(-52 * h)}) rotate(${f(360 * muot(u) * (i % 2 ? -1 : 1))} ${x} ${y})` } })),
      hoiNong('mau', { y: -84, x0: -22, x1: 24, cao: 26, thu: 4 }),
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
    /* ---------- Nồi canh sôi, nắp nảy ---------- */
    noi: vat('Nồi canh', 142, 84, outline([[-55, -73, 0.5], [0, -84], [55, -73, 0.5], [55.5, -61, 0.3], [68, -61, 0.6], [73, -51], [67, -42, 0.6], [55, -42, 0.3], [53, -17], [40, -3], [0, 0], [-41, -3], [-54, -17], [-55.5, -42, 0.3], [-68, -42, 0.6], [-73, -52], [-68, -61, 0.6], [-55.500, -61, 0.3]]), { x: 14, y: -34, to: 1.4 }, () => {
      const soi = (t) => muot((t - 0.9) / 0.5) * (1 - 0.75 * muot((t - 6.6) / 0.7)), nay1 = (t) => soi(t) * (5 + 21 * Math.max(xung(t, 1.5, 2), xung(t, 2.12, 2.5) * 0.65, xung(t, 2.6, 3.15), xung(t, 4.2, 4.6) * 0.6, xung(t, 4.7, 5.3) * 1.15, xung(t, 5.42, 5.75) * 0.5))
      return [{ lop: 'than', thu: 0, goc: [0, -73], ve: E(0, -73, 55, 10.500, '#8f2620') + E(0, -72, 50, 8, '#dcb04c') },
        { lop: 'than', thu: 0, goc: [0, -73], ve: '', song: (g, t) => { g.innerHTML = [[-36, 0], [-20, 0.45], [-3, 0.2], [14, 0.7], [31, 0.35], [42, 0.85], [-44, 0.6]].map(([x, u], i) => { const k = (((t * 1.35 + u) % 1) + 1) % 1, r = (5 + (i % 3) * 1.7) * Math.min(1, k * 1.8) * kep((1 - k) / 0.08) * soi(t); return cham(x, f(-73 - r * 0.45 - 3 * k), f(r), i % 3 === 1 ? '#8fae58' : '#f3d88a') }).join('') } },
        { lop: 'than', thu: 1, goc: [0, -78], ve: mien('M-57-73Q0-61 57-73C55-88 34-101 0-101.500C-34-101-55-88-57-73Z', '#d9503f') + vach('M-55.500-73.500Q0-62 55.500-73.500', M.trang, 4) + mien(goc([[-9, -112, 5], [9, -112.500, 5], [7, -100, 2], [-7, -100, 2]]), M.muc) + vach('M-38-86Q-28-93-17-95', '#eb8a78', 4), dong: (t) => { const h = nay1(t); return `translate(${f(S(t * 7) * h * 0.09)} ${f(-h)}) rotate(${f(S(t * 5.3 + 1) * h * 0.42)} 0 -73)` } },
        { lop: 'than', thu: 0, goc: [-40, -40], ve: vach('M-44-50Q-45-30-38-17', '#e27f6e', 4.4) }, { ...hoiNong('mau', { y: -104, x0: -44, x1: 44, n: 4, cao: 44, w: 4 }) }]
    }, { mau: { mau: M.son } }),
    /* ---------- Chậu nhựa hứng nước ---------- */
    chau: vat('Cái chậu', 152, 78, outline([[-76, -67, 0.7], [0, -79], [76, -67, 0.7], [73, -56, 0.6], [68, -53, 0.5], [59, -22], [49, -3, 0.7], [0, 0], [-50, -3, 0.7], [-60, -22], [-68, -53, 0.5], [-74, -56, 0.6]]), { x: 14, y: -28, to: 1.4 }, () => [
      { lop: 'than', thu: 0, goc: [0, -66], ve: E(0, -66.500, 75, 12.500, '#62a99f') + E(0, -65.500, 67, 9.600, '#2b655e') },
      { lop: 'than', thu: 0, goc: [0, -62], ve: '', song: (g, t) => { const L = muot((t - 1.2) / 3.6), y = tron(-60, -65.2, L), rx = tron(46, 66, L), ry = tron(3.8, 9, L), vong = [0, 0.5].map((u) => { const k = (((t * 1.1 + u) % 1) + 1) % 1, a = t > 1.2 && t < 5.1 ? 1 : 0; return `<ellipse cx="2" cy="${f(y)}" rx="${f(rx * 0.75 * k)}" ry="${f(ry * 0.75 * k)}" fill="none" stroke="${M.trang}" stroke-width="1.800" opacity="${f((1 - k) * a * 10) / 10}"/>` }).join(''), k = (t - 6.05) / 0.9; g.innerHTML = L > 0.01 ? E(0, y, rx, ry, NUOC) + vong + (k > 0 && k < 1 ? `<ellipse cx="2" cy="${f(y)}" rx="${f(rx * 0.8 * k)}" ry="${f(ry * 0.8 * k)}" fill="none" stroke="${M.trang}" stroke-width="2.200" opacity="${f(1 - k)}"/>` : '') : '' } },
      { lop: 'ao', thu: 1, goc: [0, -10], ve: vach('M-70-12Q0-4 70-12', '#62a99f', 3.6) },
    ], { mau: { mau: M.ngoc } }),
    /* ---------- Dao phay bếp đứng trên cán ---------- */
    dao: vat('Con dao', 62, 144, outline([[-9, 0, 0.6], [9, -0.5, 0.6], [12, -8], [10, -44, 0.3], [35, -46, 0.4], [35, -72], [27, -104], [6, -135], [-9, -145, 0.4], [-15, -128, 0.7], [-16, -90], [-14.5, -47, 0.5], [-11, -44], [-12.500, -8]]), { giua: 7, x: 11, y: -78, to: 1.35 }, () => [
      { lop: 'ao', thu: 0, goc: [30, -80], ve: mien(outline([[35, -40, 0.2], [27, -46, 0.3], [27.5, -72], [19, -104], [1, -131], [-12, -147, 0.3], [10, -140], [32, -106], [40, -70]]), '#eef2f1') },
      { lop: 'ao', thu: 1, goc: [0, -90], ve: mien('M-70-30L-52-30L-6-160L-24-160Z', M.trang) + mien('M-46-30L-39-30L7-160L0-160Z', M.trang), dong: (t) => { const u = Math.max(...[1.05, 3.5, 6].map((a) => (t > a && t < a + 0.75 ? (t - a) / 0.75 : 0))); return `translate(${f(-30 + 125 * muot(u))} 0)` } },
      { lop: 'than', thu: 0, goc: [0, -20], ve: mien(outline([[-10, 1, 0.6], [10, 0.5, 0.6], [13, -8], [11, -45.5, 0.3], [-12, -45.5, 0.3], [-13.5, -8]]), M.nau) + mien(goc([[-13, -50, 2], [12, -50, 2], [11.500, -43, 1], [-12, -43, 1]]), THEP_DAM) + cham(-0.5, -31, 2.4, '#d9b48c') + cham(0, -14, 2.4, '#d9b48c') },
      { lop: 'truoc', thu: 1, goc: [-8, -141], ve: '', song: (g, t) => { g.innerHTML = [1.45, 3.9, 6.4].map((a) => sao(-7, -139, 17 * xung(t, a, a + 0.7), M.trang)).join('') } },
    ], { mau: { mau: THEP }, mauMat: M.muc }),
    /* ---------- Nĩa bốn răng nhọn, đứng trên cán ---------- */
    nia: vat('Cái nĩa', 62, 140, goc([[-30, -116, 6], [-27.5, -140, 1.4], [-20, -116, 3], [-19.500, -98, 4], [-14, -98, 4], [-13, -117, 3], [-8.500, -141, 1.4], [-4, -117, 3], [-3.500, -98, 4], [3.500, -98, 4], [4, -117, 3], [9, -141.500, 1.4], [13, -117, 3], [14, -98, 4], [19.500, -98, 4], [20, -116, 3], [28, -139.500, 1.4], [30, -116, 6], [29, -74, 20], [9, -56, 12], [7, -40, 10], [11, -4, 8], [6, 0, 5], [-6, 0, 5], [-11, -4, 8], [-7, -40, 10], [-9, -56, 12], [-29, -74, 20]]), { x: 12, y: -80, to: 1.35 }, () => [
      { lop: 'than', thu: 0, goc: [0, -20], ve: vach('M0-36V-13', '#eef2f1', 4) },
      { lop: 'truoc', thu: 1, goc: [0, -139], ve: '', song: (g, t) => { g.innerHTML = [-27.5, -8.5, 9, 28].map((x, i) => sao(x, -139, 12 * Math.max(xung(t, 1.1 + i * 0.16, 1.75 + i * 0.16)), M.trang)).join('') } },
      { lop: 'truoc', thu: 1, goc: [0, -120], ve: mien(outline([[0, 21, 0.6], [-20, 2], [-24, -13], [-13, -23], [0, -20], [13, -23], [24, -13], [20, 2]]), M.son) + [[-13, -9], [-4, -13], [6, -8], [14, -12], [-8, 1], [3, 4], [11, 1], [-1, 12]].map(([x, y]) => vach(`M${x} ${y}v2.200`, '#f3c98b', 2.2)).join('') + mien(outline([[0, -32, 0.5], [5, -23, 0.5], [17, -24, 0.4], [9, -15, 0.6], [0, -13], [-9, -15, 0.6], [-17, -24, 0.4], [-5, -23, 0.5]]), M.luc), dong: (t) => { const u = kep((t - 3) / 0.42); return `translate(0 ${f(tron(-330, -122, u * u) + (u >= 1 ? 0 : 0))}) rotate(${f(-8 * u)})` } },
    ], { mau: { mau: '#a7b3b5' }, mauMat: M.muc }),
    /* ---------- Chai chưa có nắp ---------- */
    chai: vat('Cái chai', 74, 120, outline([[-15, -119, 0.4], [15, -119.5, 0.4], [15, -103, 0.6], [22, -95], [36, -80], [37, -50], [36, -9, 0.7], [27, 0, 0.6], [-28, 0, 0.6], [-37, -9, 0.7], [-37.500, -50], [-35.500, -80], [-22, -95], [-15, -103, 0.6]]), { x: 14, y: -60, to: 1.45 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -110], ve: mien('M-40-130H40V-92Q0-88-40-92Z', '#a5cabf') }, { lop: 'than', thu: 1, goc: [0, -116], ve: E(0, -118.500, 15, 2.800, '#2b655e') + vach('M-15-108.500Q0-105.500 15-108.500', '#7fb0a5', 3) },
      { lop: 'ao', thu: 1, goc: [0, -20], ve: mien('M-50-35Q0-30 50-35V-17Q0-12-50-17Z', M.trang) }, { lop: 'than', thu: 1, goc: [-28, -70], ve: vach('M-28-74Q-29-60-28.500-48', '#7fb0a5', 4.2) },
    ], { mau: { mau: M.ngoc } }),
    /* ---------- Đống củi, lửa và khói ---------- */
    cui: vat('Đống củi', 140, 86, outline([[0, -44, 0.3], [6, -72], [24, -84], [42, -76], [47, -58], [43, -42, 0.4], [60, -39], [69, -21], [61, -4], [43, 0], [27, -4, 0.4], [14, 0.5], [0, 2], [-14, 0.5], [-27, -4, 0.4], [-44, 0], [-62, -5], [-69, -22], [-60, -39], [-43, -43, 0.4], [-47, -60], [-40, -78], [-23, -85], [-6, -73]]), { x: 9.5, y: -23, to: 1.35 }, () => {
      const lua = (t, x, w, h, ph) => { const s = S(t * 5.2 + ph) * w * 0.3, s1 = S(t * 6.7 + ph + 1) * w * 0.2; h *= 1 + 0.1 * S(t * 7.9 + ph * 2); return `M${f(x - w)} -40C${f(x - w * 1.25)} ${f(-40 - h * 0.42)} ${f(x - w * 0.15 + s1)} ${f(-40 - h * 0.55)} ${f(x + s)} ${f(-40 - h)}C${f(x + w * 0.45 + s1)} ${f(-40 - h * 0.62)} ${f(x + w * 1.25)} ${f(-40 - h * 0.4)} ${f(x + w)} -40Z` }
      const go = (x, y, r, i, mat) => cham(x, y, r, '#8a4f2a') + `<g transform="rotate(${i * 37} ${x} ${y})">${E(x, y, r * 0.8, r * 0.77, '#e3b57a')}${mat ? '' : `<ellipse cx="${x}" cy="${y}" rx="${f(r * 0.5)}" ry="${f(r * 0.46)}" fill="none" stroke="#c48d52" stroke-width="2.400"/>` + cham(x + 1, y, r * 0.15, '#c48d52')}</g>`
      const len = (t) => 0.42 + 0.58 * nay((t - 1.15) / 0.7)
      return [{ lop: 'sau', thu: 2, goc: [0, -40], ve: '', song: (g, t) => { g.innerHTML = Array.from({ length: 5 }, (_, i) => { const k = (((t * 0.23 + i / 5) % 1) + 1) % 1; return cham(f(6 + S(k * 5 + i) * 9 + 22 * k * k), f(-112 - 66 * k), f(4 + 11 * k), M.bacDam, `opacity="${f(S(k * PI) * 0.75 * kep((t - 1.2) / 0.6) * 10) / 10}"`) }).join('') } },
        { lop: 'sau', thu: 1, goc: [0, -40], ve: '', song: (g, t) => { const k = len(t); g.innerHTML = mien(lua(t, -33, 21, 66 * k, 0) + lua(t, 34, 21, 60 * k, 2) + lua(t, 0, 31, 100 * k, 4), M.son) + mien(lua(t, -26, 12, 42 * k, 1) + lua(t, 27, 12, 44 * k, 3) + lua(t, 1, 20, 72 * k, 5), '#e8862e') } },
        { lop: 'than', thu: 0, goc: [0, -30], ve: go(-23, -61, 23.5, 1) + go(23, -60, 23.5, 3) + go(-45, -21, 22.5, 2) + go(45, -20, 22.5, 5) + go(0, -22, 24, 4, 1) },
        { lop: 'truoc', thu: 1, goc: [0, -40], ve: '', song: (g, t) => { const k = len(t); g.innerHTML = mien((lua(t, -47, 7, 26 * k, 2) + lua(t, 48, 7, 24 * k, 5)).replaceAll(' -40', ' -36'), '#f0b040') + [0, 1, 2, 3].map((i) => { const u = (((t * 0.55 + i * 0.27) % 1) + 1) % 1; return cham(f(-30 + i * 21 + S(t * 3 + i * 2) * 5), f(-92 - 62 * u), f(2.2 * S(u * PI) * k), '#f0b040') }).join('') } }]
    }, { mau: { mau: '#8a4f2a' }, mauMat: M.muc }),
    /* ---------- Bàn: C, D dùng chung. Mặt bàn ở y = -78 ---------- */
    ban: vat('Cái bàn', 150, 78, goc([[-75, -78, 5], [74, -79, 5], [75, -65, 4], [65, -64, 2], [62, 0, 4], [49, 0, 4], [48, -35, 5], [-47, -36, 5], [-49, 0, 4], [-61, 0, 4], [-65, -64, 2], [-75, -64, 4]]), { x: 14, y: -49.5, to: 1.45 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -72], ve: mien('M-90-90H90V-64.500L-90-63.500Z', '#c98d56') }, { lop: 'ao', thu: 1, goc: [0, -60], ve: mien('M-66-64H66V-59.500L-66-58.500Z', '#8a5029') },
    ], { mau: { mau: M.de } }),
    /* ---------- Ghế tựa nhìn thẳng: mặt ghế ở y = -54, mắt ở lưng tựa ---------- */
    ghe: vat('Cái ghế', 84, 134, goc([[-34, -133, 11], [33, -134, 11], [31, -57, 3], [41, -56, 5], [42, -43, 5], [35, -42, 2], [33, 0, 4], [22, 0, 4], [21, -31, 4], [-20, -32, 4], [-22, 0, 4], [-33, 0, 4], [-36, -42, 2], [-42, -43, 5], [-41, -56, 5], [-31, -57, 3]]), { x: 13, y: -116, to: 1.4 }, () => [
      { lop: 'than', thu: 0, goc: [0, -80], ve: mien(goc([[-23, -99, 4], [-6, -99.500, 4], [-6, -57, 1], [-22, -57, 1]]), GIAY) + mien(goc([[6, -99.500, 4], [23, -99.500, 4], [22, -57, 1], [6, -57, 1]]), GIAY) },
      { lop: 'than', thu: 1, goc: [0, -52], ve: mien(goc([[-39, -62, 6], [38, -62.500, 6], [40, -50, 5], [-40, -49.500, 5]]), M.kem) },
    ], { mau: { mau: M.cam } }),
    /* ---------- Túi tiền vải thắt dây ---------- */
    tuitien: vat('Túi tiền', 106, 108, outline([[-15, -76, 0.5], [-23, -88], [-33, -101, 0.6], [-20, -100, 0.7], [-10, -107], [0, -101, 0.6], [11, -108], [20, -100, 0.7], [34, -102, 0.6], [24, -88], [15, -76, 0.5], [35, -66], [52, -42], [51, -17], [35, -3], [0, 0], [-36, -3], [-52, -17], [-53, -43], [-35, -66]]), { x: 14, y: -34, to: 1.45 }, () => [
      { lop: 'than', thu: 0, goc: [0, -76], ve: vach('M-19-68Q-29-62-35-53M-7-66Q-11-59-13-53M7-66Q11-59 13-53M19-68Q29-62 35-53M-10-86L-15-95M0-86V-94M10-86L15-95', '#6b3660', 2.8) },
      { lop: 'than', thu: 1, goc: [14, -76], lac: 1.4, ve: vach('M14-76Q28-70 26-52M14-76Q38-78 41-60', M.nghe, 3.4) + mien('M22-53L30-52L31-41L20-42Z', M.nghe) + mien('M37-61L45-60L47-49L36-49Z', M.nghe) },
      { lop: 'than', thu: 1, goc: [0, -76], ve: vach('M-15.500-76.500Q0-71.500 16-76.500', M.nghe, 6.4) + cham(14, -76, 4.8, '#c98a22') },
    ], { mau: { mau: M.tia } }),
  })

  /** mudaubep: mũ đầu bếp trắng. */
  DO_THEM.mudaubep ??= () => [{ lop: 'truoc', thu: 1, goc: [0, -104], lac: 0.8, vien: 1, ve: mien(outline([[-19, -100, 0.4], [-21, -116, 0.6], [-32, -124], [-28, -141], [-12, -143], [1, -151], [15, -143], [30, -140], [32, -123], [21, -116, 0.6], [19, -100, 0.4], [0, -96]]), M.trang) + vach('M-20-111Q0-106 20-111', '#d8cfbd', 2.6) }]

  /* Nắp chai: gốc ở giữa đáy nắp. */
  const nap = () => mien(goc([[-18, -19, 5], [17.500, -20, 5], [19.500, 0, 2.500], [-19, 0.500, 2.500]]), M.trang) + `<g class="do">${mien(goc([[-18.500, -19.500, 5], [18, -20.500, 5], [20, 0.500, 2.500], [-19.500, 1, 2.500]]), M.son)}</g>` + vach('M-10-14V-4.500M-3.300-14.500V-4.500M3.300-14.500V-4.500M10-14.500V-4.500', '#cbbfa8', 2.4)

  Object.assign(CANH, {
    碗: {
      lon: 6, dat: 836, vai: { bat: { x: 512 } },
      dien: ['1.35 bat nhin len', '2.3 bat nhin ta', '3 bat mat tron 0.8', '4.9 bat mat vui 1.1', '6 bat nhin trai', '6.6 bat nhin phai', '7.2 bat nhin ta'],
      sua(the, ta) { const r = ta - 2.75; if (r > 0) the.bat.rot += 17 * Math.exp(-r * 1.25) * S(r * 8.2) * muot(r / 0.15) }, // lảo đảo trên trôn bát rồi đứng yên
    },
    筷: {
      lon: 4.4, dat: 900, vai: { duasau: { ai: 'dua', x: 330, y: 700 }, duatruoc: { ai: 'dua', x: 330, y: 700 } },
      dien: ['1.2 duasau nhin xuong', '1.2 duatruoc nhin xuong', '2.9 duasau nhin duatruoc', '3 duatruoc nhin duasau', '3.4 duasau mat vui 1', '3.5 duatruoc mat vui 1', '5 duasau nhin xuong', '5.1 duatruoc nhin xuong', '6.5 duasau nhin ta', '6.6 duatruoc nhin ta'],
      /* Miếng thịt nằm dưới đất, đũa chúc xuống kẹp, nhấc lên. */
      kep: (ta) => muot((ta - 1.35) / 0.28) * (1 - muot((ta - 7.35) / 0.3)),
      /* Tâm miếng thịt [x, y] và độ nghiêng của nó: hai đầu đũa luôn ở hai bên. */
      cho: (ta) => { const len = nay((ta - 1.75) / 0.55), r = ta - 2.25; return [tron(330, 318, len), tron(824, 690, len) + S(kep((ta - 4.2) / 0.3) * PI) * 26 - S(kep((ta - 4.55) / 0.3) * PI) * 18, tron(5, 36, len) + (r > 0 ? 6 * Math.exp(-r * 2.4) * S(r * 13) : 0)] },
      sua(the, ta) {
        const [X, Y, g0] = this.cho(ta), k = this.kep(ta), a = (g0 * PI) / 180, cao = (1 - muot((ta - 0.75) / 0.5)) * 70
        for (const [ten, s, g] of [['duasau', -1, 41], ['duatruoc', 1, 33]]) { const p = the[ten], d = 121 + (1 - k) * 34; p.dx = (X + s * C(a) * d - 330) / 4.4; p.dy = (Y + s * S(a) * d - 700 - cao) / 4.4; p.rot = g + s * (1 - k) * 4 + S(ta * 1.5) * 0.5; p.nhinRot = 0; p.dat = 0 }
      },
      dung(x) {
        const dia = x.el(x.sau, 'ellipse', { class: 'dat', rx: 150, ry: 17, cy: 906 }), g = x.el(null, 'g'); x.vai.duasau.m.g.after(g); g.innerHTML = baChi()
        return (ta, the, { hien }) => {
          const giu = ta > 1.6 && ta < 7.35, [X, Y, a] = giu ? this.cho(ta) : [330, 824, 5]; dia.setAttribute('cx', f(X)); dia.style.opacity = f(hien * (ta > 1.8 && giu ? 0.5 : 1) * 100) / 100
          g.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(a)}) scale(${f(Math.max(0, 5.8 * hien) * 100) / 100})`)
        }
      },
    },
    杯: { lon: 5.8, dat: 866, vai: { coc: { x: 474 } }, dien: ['0.95 coc nhin len', '2.4 coc mat vui 1.7', '4.4 coc nhin ta', '4.75 coc nhun 1.2', '5.4 coc nhin trai', '6.1 coc nhin phai', '6.8 coc nhin ta'] },
    瓶: {
      lon: 5.2, dat: 890, vai: { chaingot: { x: 512 } }, dien: ['1.3 chaingot nhin trai', '1.8 chaingot nhin phai', '2.3 chaingot nhin ta', '2.4 chaingot mat tron 0.9', '3.4 chaingot nhay 2 16', '3.5 chaingot mat vui 1.4', '6 chaingot nghieng -6 0.7'],
      sua(the, ta) { the.chaingot.rot += S(ta * 34) * 3.4 * kep((ta - 2.35) / 0.15) * kep((3.2 - ta) / 0.2) },
    },
    盘: { lon: 5.6, dat: 780, vai: { dia: { x: 512 } }, dien: ['1.4 dia nhin len', '2.2 dia nhin ta', '2.85 dia nhay 1 14', '3.1 dia nhin len', '3.95 dia nhun 1.3', '4.25 dia nhin ta', '4.35 dia mat vui 1.3', '6.3 dia nhin trai', '7 dia nhin ta'] },
    锅: { lon: 5.7, dat: 860, vai: { noi: { x: 512 } }, dien: ['1.45 noi nhin len', '2.05 noi nhun 0.8', '3.2 noi nhin ta', '3.3 noi mat vui 0.9', '4.65 noi mat tron 0.7', '4.65 noi nhun 1.2', '5.9 noi mat vui 1', '7 noi nhin ta'] },
    盆: {
      lon: 5.7, dat: 872, vai: { chau: { x: 512 } }, dien: ['1 chau nhin len', '2.3 chau mat vui 1.6', '4.2 chau nhin len', '5.5 chau mat tron 0.5', '6.05 chau nhun 0.8', '6.4 chau nhin ta', '6.6 chau mat vui 0.9'],
      dung(x) {
        const g = x.el(x.truoc, 'g'), nuoc = x.el(g, 'g'), voi = x.el(g, 'g'); voi.innerHTML = vach('M108-124H22Q3-124 3-106V-101', THEP_DAM, 15) + vach('M108-126H24', '#c9d1d2', 4) + mien(goc([[-7, -106, 2], [13, -106, 2], [14, -97, 2.500], [-8, -97, 2.500]]), '#7c888b') + vach('M40-130V-141', THEP_DAM, 8) + '<g class="tay"></g>'
        const tay = voi.querySelector('.tay')
        return (ta, the, { hien }) => {
          const y0 = tron(872, 872, 1); g.setAttribute('transform', `translate(${f(512 + 500 * (1 - Math.min(1, hien)))} ${y0}) scale(5.700)`); g.style.display = hien > 0.01 ? '' : 'none'
          const mo = muot((ta - 0.85) / 0.3) - muot((ta - 4.75) / 0.3), w = 17 * (0.35 + 0.65 * Math.abs(C(mo * PI * 1.3))); tay.innerHTML = vach(`M${f(40 - w)}-143H${f(40 + w)}`, M.son, 8.5)
          const a = tron(-98, -64, muot((ta - 1.05) / 0.2)), b = tron(-98, -64, muot((ta - 4.95) / 0.2)), giot = (ta - 5.62) / 0.42, day = 6 + S(ta * 23) * 0.5
          nuoc.innerHTML = (ta > 1.05 && b < -65 ? mien(`M${f(3 - day)} ${f(b)}L${f(3 + day)} ${f(b)}L${f(3 + day * 0.86)} ${f(a)}Q3 ${f(a + 4)} ${f(3 - day * 0.86)} ${f(a)}Z`, NUOC_NHAT) : '') + (giot > 0 && giot < 1 ? cham(3, f(tron(-95, -65, giot * giot)), 3.4, NUOC_NHAT) : '')
            + (ta > 1.2 && ta < 5 ? [-1, 1, -1, 1].map((s, i) => { const k = (((ta * 2.1 + i * 0.29) % 1) + 1) % 1; return cham(f(3 + s * (6 + (13 + i * 3) * k)), f(-66 - 40 * k * (1 - k) * (1.1 + i * 0.12)), f(2.4 * (1 - k * 0.5)), NUOC_NHAT) }).join('') : '')
        }
      },
    },
    刀: {
      lon: 5.6, dat: 892, vai: { muc: { x: 242, lon: 0.84 }, dao: { x: 668 } },
      dien: ['1.2 muc nhin dao', '1.45 muc giatminh', '1.5 muc tay T ep 0.25', '1.55 muc tay P ep 0.25', '2.4 dao nhin muc', '3.3 dao nghieng -9 0.9', '3.35 muc mat ngu 1.3', '4.8 dao nhin ta', '4.9 dao mat vui 1.1', '5.4 dao nhay 1 12', '6.6 muc nhin ta', '7.1 muc nhin dao'],
      sua(the, ta) { const so = nay((ta - 1.6) / 0.4) * (1 - 0.45 * muot((ta - 5.6) / 0.8)), rut = nay((ta - 3.3) / 0.35) * (1 - muot((ta - 4.7) / 0.5)), p = the.muc; p.dx -= 5 * so + 4 * rut + S(ta * 47) * 0.5 * kep((ta - 1.8) / 0.3) * kep((6 - ta) / 0.8); p.q += 0.07 * so + 0.13 * rut; p.rot -= 4 * so + 5 * rut },
    },
    叉: {
      lon: 5.1, dat: 884, vai: { nia: { x: 512 } }, dien: ['1.15 nia nhin len', '2.1 nia nhin ta', '2.85 nia nhin len', '3.4 nia mat tron 0.55', '4.1 nia nhin ta', '4.15 nia mat vui 1.4', '5.7 nia nghieng 7 0.8'],
      sua(the, ta) { const r = ta - 3.4; if (r > 0) { the.nia.q += 0.13 * Math.exp(-r * 5) * C(r * 19); the.nia.rot += 4 * Math.exp(-r * 3) * S(r * 17) } },
    },
    盖: {
      lon: 5.1, dat: 870, vai: { chai: { x: 440 } }, dien: ['1.3 chai nhin phai', '3.9 chai nhin ta', '4.45 chai nhin phai', '4.75 chai nhin len', '5.45 chai nhin ta', '5.5 chai mat vui 1.3', '6 chai nhay 1 12'],
      sua(the, ta) { const r = ta - 5.32; if (r > 0) the.chai.q += 0.13 * Math.exp(-r * 6) * C(r * 18) },
      dung(x) {
        const bong = x.el(x.sau, 'ellipse', { class: 'dat', cx: 440 + 67 * 5.1, cy: 874, ry: 14 }), g = x.el(x.truoc, 'g'), n = x.el(g, 'g'); n.innerHTML = nap(); const D = n.querySelector('.do'), do1 = nhapDo(1.05, 4.6)
        return (ta, the, { hien }) => {
          const m = x.vai.chai.m; theo(g, m, the.chai, ta, 7.9); const u = kep((ta - 4.4) / 0.62), v = kep((ta - 5.06) / 0.26), lay = xung(ta, 4.15, 4.42), X = tron(67, 0, muot(u)), Y = u <= 0 ? 0 : tron(-S(u * PI) * 40 + tron(0, -146, muot(u)), -103.5, v * v)
          n.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(-360 * muot(u))} 0 -10) scale(${f(1.12 * hien * (1 + lay * 0.12) * 100) / 100} ${f(1.12 * hien * (1 - lay * 0.22) * 100) / 100})`); D.style.opacity = f(do1(ta) * 100) / 100
          bong.setAttribute('rx', f(104 * hien * (1 - muot(u * 1.4)))) }
      },
    },
    柴: { lon: 5.2, dat: 896, vai: { cui: { x: 505 } }, dien: ['1.3 cui nhin len', '2.1 cui nhin ta', '2.3 cui mat vui 1.3', '4 cui nhin trai', '4.8 cui nhin phai', '5.5 cui nhin ta', '5.7 cui nhun 1', '6 cui mat vui 1'] },
    厨: {
      lon: 4.5, dat: 892, vai: { muc: { x: 500, the: { T: 'hong', P: 'cam' }, them: ['mudaubep', 'chao P'] } },
      dien: ['1.3 muc nhin phai', '2.1 muc nhin phai', '3.4 muc nhin ta', '3.5 muc mat vui 1', '4.7 muc nhin phai', '6 muc nhin ta', '6.1 muc mat vui 1'],
      tung: (ta) => [2.2, 4.9].map((a) => (ta - a) / 0.95).find((u) => u > -0.35 && u < 1.2) ?? -1,
      sua(the, ta) { const u = this.tung(ta), p = the.muc; if (u > -1) { const h = u < 0 ? -S((u / -0.35) * PI) : S(kep(u / 0.35) * PI) * 1.4 - 0.8 * xung(u, 0.95, 1.2); p.tay.P = { c: [47, -44 - h * 9], k: 1 }; p.q -= h * 0.03 } else p.tay.P = { c: [47, -44], k: 1 } },
      dung(x) {
        const g = x.el(x.sau, 'g'), trung = x.el(x.truoc, 'g'), bep = [
          // Tủ lạnh
          [-86, 0, mien(goc([[-117, -148, 7], [-60, -149, 7], [-59, 0, 4], [-117, 0, 4]]), M.trang) + vach('M-116-98L-60-98.500', '#d5ccb8', 3) + vach('M-69-130V-111M-69-86V-58', M.bacDam, 4.4) + mien(goc([[-106, -88, 2], [-90, -89, 2], [-89, -72, 2], [-105, -71, 2]]), M.nghe) + cham(-97, -89, 2.4, M.son)],
          // Tủ dưới, mặt bếp, nồi
          [82, 0, mien(goc([[46, -60, 3], [117, -60, 3], [117, 0, 3], [47, 0, 3]]), M.ngoc) + mien(goc([[42, -68, 3], [120, -68.500, 3], [120, -58, 3], [42, -58, 3]]), M.trang) + mien(goc([[56, -46, 4], [107, -46.500, 4], [106, -12, 4], [57, -11, 4]]), '#2b655e') + vach('M66-39H97', M.trang, 3.2)],
          [90, -68, mien(goc([[68, -94, 3], [112, -94.500, 3], [110, -70, 8], [70, -70, 8]]), M.son) + vach('M62-86H68M112-86H118', M.son, 5) + mien('M66-94Q90-111 114-94.500Z', '#a93327') + cham(90, -105, 3.6, M.muc)],
          // Tủ treo có bát đĩa
          [82, -150, mien(goc([[48, -186, 4], [119, -187, 4], [118, -134, 4], [49, -134, 4]]), M.de) + mien(goc([[55, -180, 3], [112, -180.500, 3], [112, -141, 3], [55, -141, 3]]), M.kem) + mien('M59-160H79Q78-144.500 74-141.500H64Q60-144.500 59-160Z', M.cham) + E(95, -154, 13, 13, M.trang) + `<circle cx="95" cy="-154" r="8" fill="none" stroke="${M.lam}" stroke-width="2.400"/>`],
          // Thanh treo dao, nĩa, muôi
          [-12, -207, `<g transform="translate(0 -21)">` + vach('M-46-184H28', M.nau, 4.4) + vach('M-34-184V-177M-9-184V-177M16-184V-177', M.nau, 2.4) + mien('M-38-177H-30V-161H-38Z', M.nau) + mien('M-39-161H-26Q-26-144-38-135Z', THEP) + vach('M-9-177V-152', THEP_DAM, 4) + vach('M-15-137V-149Q-15-152-9-152Q-3-152-3-149V-137M-9-151V-137', THEP_DAM, 3) + vach('M16-177V-150', M.bacDam, 3.6) + mien('M7-150H26Q25-136 16.500-136Q8-136 7-150Z', M.bacDam) + '</g>'],
        ].map(([cx, cy, s]) => { const e = x.el(g, 'g'); e.innerHTML = s; e.cx = cx; e.cy = cy; return e })
        const khoi = hoiNong('mau', { x0: 82, x1: 98, y: -112, n: 2, cao: 20, w: 3.4 }), k = x.el(g, 'g'); k.innerHTML = khoi.ve; trung.innerHTML = mien(outline([[-19, 1], [-13, -5], [0, -4], [12, -6], [19, 0], [11, 5], [-1, 4], [-13, 5.5]]), M.trang) + E(0, -1.500, 6.500, 4, M.nghe)
        g.setAttribute('transform', 'translate(512 892) scale(4)')
        return (ta, the, { hien }) => {
          bep.forEach((e, i) => { const z = ta < 4 ? Math.min(1.1, nay((ta - 0.15 - i * 0.1) / 0.45)) : Math.min(1, hien); e.style.display = z > 0.01 ? '' : 'none'; e.setAttribute('transform', `translate(${e.cx} ${e.cy}) scale(${z.toFixed(3)}) translate(${-e.cx} ${-e.cy})`) }); khoi.song(k, ta); k.style.opacity = f(kep((ta - 1.3) / 0.4) * kep(hien) * 10) / 10
          const m = x.vai.muc.m, u = kep(this.tung(ta)), [X, Y] = m.raSan(the.muc, [the.muc.tay.P.c[0] + 30, the.muc.tay.P.c[1] - 6]); trung.setAttribute('transform', `translate(${f(X)} ${f(Y - S(u * PI) * 250)}) rotate(${f(360 * u)}) scale(${f(4 * kep(hien) * kep((ta - 0.9) / 0.3) * 100) / 100})`); trung.style.display = ta > 0.9 && hien > 0.02 ? '' : 'none'
        }
      },
    },
  })
  /** chao P: cái chảo cầm trong tay phải, lòng chảo ở (30, -4) tính từ bàn tay. */
  DO_THEM.chao ??= (k, tay = 'P') => [{ lop: 'cam', thu: 2, tay, vien: 1, ve: `<g transform="scale(${tay === 'P' ? 1 : -1} 1)">${vach('M-3 0L14-1', M.nau, 6)}${mien('M9-6H52Q50 8 42 8H19Q11 8 9-6Z', '#3d4448')}${E(30.5, -6, 21.500, 4, '#5b6468')}</g>` }]
}
