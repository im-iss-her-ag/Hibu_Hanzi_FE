/* 10. ĐỒ TRONG NHÀ: nhân vật, đồ vật và cảnh của nhóm. Bàn, ghế, túi tiền và các hàm goc, theo, ngoi, sao khai ở nhom/9.js. */
{
  const { goc, theo, ngoi, sao } = DO_CANH, KINH = '#a9cfe0', VANG = '#f6d488', E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), xoay = (a, x, y, s) => `<g transform="rotate(${f(a)} ${x} ${y})">${s}</g>`, len = (t, a, d) => muot((t - a) / d), dongMo = (t, a, b, d = 0.6) => len(t, a, d) - len(t, b, d)
  /** Treo vật ở điểm cách gốc h đơn vị: lắc quanh điểm treo thay vì quanh chân. */
  const treo = (p, h, a) => { const r = (a * PI) / 180; p.rot += a; p.dx -= h * S(r); p.dy -= h - h * C(r); p.dat = 0 }
  /** Bước đi: pha chạy theo quãng đường. */
  const buoc = (pha, cao = 5) => (i, c) => { const a = pha + (i % 2) * PI; return [c[0] + S(a) * 5, c[1] - Math.max(0, C(a)) * cao] }
  /** Cánh cửa mở về phía người xem. x0: bản lề, w: bề rộng có dấu, y0 trên, y1 dưới, g: góc mở. Trả về hàm (u, y) đổi chỗ trên cánh thành điểm. */
  const canh = (x0, w, y0, y1, g) => (u, y) => { const k = 1 + 0.12 * u * S(g), m = (y0 + y1) / 2; return `${f(x0 + w * u * C(g))} ${f(m + (y - m) * k)}` }
  const tam4 = (q, u0, u1, a, b) => `M${q(u0, a)}L${q(u1, a)}L${q(u1, b)}L${q(u0, b)}Z`
  /** Nốt nhạc, chân ở 0,0. */
  const not = (m, k = 1) => `<g transform="scale(${k})"><ellipse cx="0" cy="0" rx="6.500" ry="4.800" transform="rotate(-18)" fill="${m}"/>${vach('M5.500-2V-24Q7-16 15-14', m, 3.4)}</g>`
  /** Rèm vải từ mép ngoài x0 tới mép trong x1, gấu lượn sóng, có nếp gấp. */
  const rem = (x0, x1, y0, y1, m, net, n = 4, t = 0) => {
    const X = (i) => tron(x0, x1, i / n), lay = S(t * 2.1) * 0.8; let d = `M${f(x0)} ${y0}L${f(x1)} ${y0}Q${f(x1 + lay)} ${f((y0 + y1) / 2)} ${f(x1 + lay)} ${y1}`; for (let i = n; i > 0; i--) d += `Q${f((X(i) + X(i - 1)) / 2 + lay)} ${y1 + 6} ${f(X(i - 1) + lay)} ${y1}`
    let v = ''; for (let i = 1; i < n; i++) v += `M${f(X(i))} ${y0 + 6 + (i % 2) * 10}Q${f(X(i) + (x1 - x0) * 0.02)} ${f((y0 + y1) / 2)} ${f(X(i) + lay)} ${y1 - 3 - (i % 2) * 8}`; return mien(d + 'Z', m) + vach(v, net, 2.6)
  }
  const may = (x, y, k) => `<g transform="translate(${f(x)} ${f(y)}) scale(${k})">${mien('M-24 8C-34 8-34-6-23-6C-22-17-7-20-2-11C5-18 18-13 17-4C28-5 29 8 19 8Z', M.trang)}</g>`

  /* Ô: o từ 0 (gập) tới 1 (bật). */
  const oDu = (o) => {
    const W = tron(21, 77, o), h = tron(88, 57, o), y = -140 + h, l = 9 * kep(o), a = W / 3
    return outline([[-2.500, -150, 0.5], [2.500, -150, 0.5], [4, -140, 0.4], [W * 0.62, -140 + h * 0.26], [W * 0.92, -140 + h * 0.66], [W, y, 0.3], [W * 0.67, y - l], [a, y, 0.3], [3.2, y - l * 0.8, 0.3], [3.2, -18], [5.5, -7], [12, -6], [15, -13, 0.6], [21, -12, 0.6], [18.5, -1], [6, 1.5], [-3, -7], [-3.2, -18], [-3.2, y - l * 0.8, 0.3], [-a, y, 0.3], [-W * 0.67, y - l], [-W, y, 0.3], [-W * 0.92, -140 + h * 0.66], [-W * 0.62, -140 + h * 0.26], [-4, -140, 0.4]])
  }
  /* Khăn trên dây: u ngang 0…1, v từ trên xuống 0…1, a là sức gió. */
  const khan = (u, v, t, a) => { const x = tron(-54, 54, u) + v * v * 26 * a + S(v * 3 - t * 5 + u * 2) * 5 * v * a, y = -124 + v * (108 - 24 * a * (0.4 + 0.6 * u)) + S(u * 5.2 - t * 6.2 + v * 1.4) * (2 + 8 * a) * v + S(u * PI * 3) * 1.2 * (1 - v); return [x, y] }
  const vienKhan = (t, a) => { const P = []; for (let i = 0; i <= 8; i++) P.push([...khan(i / 8, 0, t, a), i % 8 ? 1 : 0.2]); for (let i = 1; i < 6; i++) P.push(khan(1, i / 6, t, a)); for (let i = 8; i >= 0; i--) P.push([...khan(i / 8, 1, t, a), i % 8 ? 1 : 0.2]); for (let i = 5; i > 0; i--) P.push(khan(0, i / 6, t, a)); return outline(P) }
  const soc = (v, t, a) => { let d = ''; for (let i = 0; i <= 12; i++) d += (i ? 'L' : 'M') + khan(i / 12, v, t, a).map(f).join(' '); return d }
  /* Rương: thân rương, và viền kín lúc nắp đóng. */
  const RUONG = [[62, -60, 2], [64, 0, 6], [-63, 0, 6], [-62, -59, 2]], ruongDong = goc([[-64, -60, 3], [-62, -82, 14], [-46, -99, 18], [45, -100, 18], [62, -83, 14], [64, -61, 3], ...RUONG.slice(0, 1).map(() => [62, -57, 2]), ...RUONG.slice(1)]), ruongMo = goc(RUONG.map(([x, y, r]) => [x, y, r]))
  const KHOA = [[-45, -66, 12], [44, -67, 12], [46, -4, 14], [30, 0, 14], [-30, 0, 14], [-46, -4, 14]], khoaThan = goc(KHOA)

  Object.assign(NHAN_VAT, {
    /* ---------- Giường nhìn ngang ---------- */
    giuong: vat('Cái giường', 164, 88, goc([[-82, -88, 11], [-69, -87, 9], [-68, -46, 3], [67, -45, 3], [68, -64, 9], [80, -65, 10], [81, 0, 4], [69, 0, 4], [68, -13, 4], [-68, -13, 4], [-69, 0, 4], [-81, 0, 4]]), { giua: -26, x: 14, y: -28, to: 1.4 }, () => [
      { lop: 'than', thu: 0, goc: [0, -48], ve: mien(goc([[-68, -56, 5], [67, -56, 5], [67, -41, 5], [-68, -41, 5]]), M.trang) }, { lop: 'than', thu: 1, goc: [-46, -60], ve: mien(outline([[-66, -57], [-63, -68], [-46, -70], [-26, -67], [-22, -57], [-44, -53]]), M.kem) + vach('M-60-61Q-46-57-30-61', '#d9c9a6', 2.4) },
    ], { mau: { mau: M.de } }),
    /* ---------- Chiếu trải trên sàn ---------- */
    chieu: vat('Cái chiếu', 160, 48, goc([[-63, -47, 3], [64, -48, 3], [80, 0, 3], [-79, 0, 3]]), { x: 15, y: -11, to: 1.4 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -24], ve: vach('M-90-38.500H90M-90-29.500H90M-90-20H90M-90-9.500H90', '#c8973b', 1.8) }, { lop: 'ao', thu: 1, goc: [0, -24], ve: mien('M-64-50H-51L-64 2H-82Z', M.son) + mien('M52-50H66L83 2H65Z', M.son) + vach('M-46-48L-58 0M47-48L59 0', M.son, 2.6) },
    ], { mau: { mau: '#dfb04f' }, mauMat: M.muc }),
    /* ---------- Đèn học ---------- */
    den: vat('Đèn học', 156, 140, goc([[-78, 0, 4], [-75, -11, 6], [-50, -13, 2], [-62, -101, 5], [-58, -111, 7], [8, -132, 3], [12, -139, 4], [32, -139.5, 4], [37, -130, 4], [75, -88, 7], [75, -78, 4], [-30, -77, 4], [-31, -86, 7], [-1, -117, 3], [-51, -100.500, 5], [-39, -13, 2], [-13, -11, 6], [-10, 0, 4]]), { giua: 22, x: 14, y: -100, to: 1.4 }, () => {
      const sang = (t) => (t < 1.05 ? 0 : t < 1.15 ? 1 : t < 1.27 ? 0.15 : t < 4.55 ? 1 : t < 5.05 ? 0 : t < 5.13 ? 1 : t < 5.22 ? 0.2 : 1)
      return [{ lop: 'sau', thu: 0, goc: [22, -78], ve: E(24, -72, 72, 68, '#f0dca4', 'opacity=".6"') + mien('M-26-79H70L95 4Q26 15-48 4Z', '#fbe39a') , sang }, { lop: 'sau', thu: 0, goc: [22, -78], ve: '', song: (g, t) => { g.innerHTML = cham(22, -76, 15, sang(t) > 0.5 ? '#fff8dc' : '#cdbf9f') } },
        { lop: 'than', thu: 1, goc: [22, -82], ve: vach('M-28-82.500L73-83.500', '#7ea3c6', 5) }, { lop: 'than', thu: 1, goc: [-55, -106], ve: cham(-55.5, -105, 4.6, M.nghe) + cham(-30, -5.5, 2.8, M.nghe) }]
    }, { mau: { mau: M.cham } }),
    /* ---------- Đồng hồ treo quả lắc ---------- */
    dongho: vat('Đồng hồ treo', 118, 148, outline([[0, -148], [30, -141], [53, -118], [58, -90], [50, -61], [30, -41, 0.4], [29, -14, 0.6], [0, 0, 0.7], [-29, -14, 0.6], [-30, -41, 0.4], [-50, -61], [-58, -90], [-53, -119], [-30, -141]]), { x: 17, y: -98, to: 1.45 }, () => {
      const chay = (t) => tron(-42, 0, len(t, 1, 1.75)) + Math.max(0, t - 2.75) * 1.2
      return [{ lop: 'than', thu: 0, goc: [0, -90], ve: cham(0, -90, 46, M.trang) + Array.from({ length: 12 }, (_, i) => { const a = (i * PI) / 6, r = i % 3 ? 38.5 : 36.5; return vach(`M${f(S(a) * r)} ${f(-90 - C(a) * r)}L${f(S(a) * 41)} ${f(-90 - C(a) * 41)}`, i % 3 ? M.bac : M.nau, i % 3 ? 2.2 : 3.4) }).join('') },
        { lop: 'than', thu: 0, goc: [0, -30], ve: mien(goc([[-20, -38, 4], [20, -38, 4], [20, -17, 5], [0, -8, 5], [-20, -17, 5]]), '#4a2716') }, { lop: 'than', thu: 1, goc: [0, -42], ve: vach('M0-40V-22', M.nghe, 2.8) + cham(0, -20, 6.4, M.nghe), dong: (t) => `rotate(${f(24 * S(t * 3.4))} 0 -42)` },
        { lop: 'than', thu: 1, goc: [0, -90], ve: vach('M0-90V-111', M.cham, 5), dong: (t) => `rotate(${f(chay(t) / 12)} 0 -90)` }, { lop: 'than', thu: 2, goc: [0, -90], ve: vach('M0-85V-122', M.son, 3.6), dong: (t) => `rotate(${f(chay(t))} 0 -90)` }, { lop: 'than', thu: 2, goc: [0, -90], ve: cham(0, -90, 4.4, M.nghe) }]
    }, { mau: { mau: M.nau }, mauMat: M.muc }),
    /* ---------- Đồng hồ đeo tay ---------- */
    dongdeo: vat('Đồng hồ đeo tay', 98, 146, outline([[-17, -146, 0.7], [17, -146.5, 0.7], [21, -121], [25, -113, 0.4], [42, -96], [48, -73], [42, -50], [25, -33, 0.4], [21, -24], [16, 0, 0.8], [-16, 0, 0.8], [-21, -24], [-25, -33, 0.4], [-42, -51], [-48, -73], [-42, -96], [-25, -113, 0.4], [-21, -121]]), { x: 14.5, y: -80, to: 1.4 }, () => [
      { lop: 'than', thu: 0, goc: [0, -73], ve: mien(goc([[45, -80, 3], [55, -80, 3], [55, -66, 3], [45, -66, 3]]), '#c98a22') + cham(0, -73, 48, M.nghe) + cham(0, -73, 39, M.trang) + [0, 1, 2, 3].map((i) => xoay(i * 90, 0, -73, vach('M0-106V-101', M.nau, 3.4))).join('') },
      { lop: 'than', thu: 1, goc: [0, -10], ve: [-24, -16, -8].map((y) => cham(0, y, 2.3, '#3a1d10')).join('') + `<path d="M-12-139H12V-126H-12Z" fill="none" stroke="${M.nghe}" stroke-width="4.400" stroke-linejoin="round"/>` + vach('M0-139V-129', M.nghe, 3) },
      { lop: 'than', thu: 1, goc: [0, -73], ve: vach('M0-73L-13-57', M.cham, 5) + vach('M0-73L22-62', M.cham, 4) }, { lop: 'than', thu: 2, goc: [0, -73], ve: vach('M0-65V-104', M.son, 2.8) + cham(0, -73, 3.8, M.son), dong: (t) => `rotate(${f(DO_CANH.kimGiay(t))} 0 -73)` },
    ], { mau: { mau: M.nau }, mauMat: M.muc }),
    /* ---------- Chuông nhỏ ---------- */
    chuong: vat('Chuông nhỏ', 116, 128, outline([[0, -114], [20, -109], [34, -90], [38, -60], [45, -32], [58, -16], [56, -7, 0.7], [0, -4], [-56, -7, 0.7], [-58, -17], [-45, -32], [-38, -60], [-34, -90], [-20, -109]]), { x: 14, y: -62, to: 1.45 }, () => [
      { lop: 'sau', thu: 1, goc: [0, -20], ve: cham(0, -3, 11.5, '#a96f16'), dong: (t) => `rotate(${f(-DO_CANH.lacChuong(t) * 0.9)} 0 -70)` }, { lop: 'sau', thu: 0, goc: [0, -112], ve: `<circle cx="0" cy="-119" r="9" fill="none" stroke="#c98a22" stroke-width="6"/>` },
      { lop: 'ao', thu: 0, goc: [0, -16], ve: mien('M-70-23Q0-14 70-23V4H-70Z', '#c98a22') }, { lop: 'than', thu: 1, goc: [-24, -80], ve: vach('M-25-88Q-29-72-29-55', '#f3cf86', 5) },
      { lop: 'than', thu: 2, goc: [0, -110], lac: 1.2, ve: `<g transform="translate(0 -110)">${no(0.98, M.son, M.trang)}</g>` },
    ], { mau: { mau: M.nghe }, mauMat: M.muc }),
    /* ---------- Gương đứng ---------- */
    guong: vat('Cái gương', 110, 150, outline([[0, -150], [19, -146], [26, -132, 0.6], [41, -118], [52, -92], [54, -62], [49, -32], [37, -16, 0.5], [42, -8, 0.6], [53, -1, 0.5], [34, 0, 0.5], [22, -8, 0.7], [0, -8], [-22, -8, 0.7], [-34, 0, 0.5], [-53, -1, 0.5], [-42, -8, 0.6], [-37, -16, 0.5], [-49, -32], [-54, -62], [-52, -92], [-41, -118], [-26, -132, 0.6], [-19, -146]]), { x: 11.5, y: -134, to: 1.35 }, () => [], { mau: { mau: '#c98a3c' } }),
    /* ---------- Quạt cây ---------- */
    quat: vat('Cái quạt', 112, 150, outline([[0, -150], [29, -143], [50, -122], [56, -94], [50, -66], [29, -45], [8, -39, 0.4], [7, -14, 0.5], [30, -11, 0.6], [35, 0, 0.5], [-35, 0, 0.5], [-30, -11, 0.6], [-7, -14, 0.5], [-8, -39, 0.4], [-29, -45], [-50, -66], [-56, -94], [-50, -122], [-29, -143]]), { x: 8.6, y: -94, to: 1.3 }, () => [
      { lop: 'than', thu: 0, goc: [0, -94], ve: cham(0, -94, 49, '#d8e5de') }, { lop: 'than', thu: 1, goc: [0, -94], ve: [0, 120, 240].map((a) => xoay(a, 0, -94, mien('M-7-104C-22-122-20-139-3-139.500C15-139 20-122 7-104Z', M.cam))).join(''), dong: (t) => `rotate(${f(DO_CANH.gocQuat(t) % 360)} 0 -94)` },
      { lop: 'than', thu: 1, goc: [0, -94], ve: Array.from({ length: 8 }, (_, i) => xoay(i * 45 + 22, 0, -94, vach('M0-112V-142', M.ngoc, 2))).join('') + `<circle cx="0" cy="-94" r="33" fill="none" stroke="${M.ngoc}" stroke-width="2"/>` }, { lop: 'than', thu: 0, goc: [0, -94], ve: cham(0, -94, 19.5, M.ngoc) }, { lop: 'than', thu: 2, goc: [0, -6], ve: cham(-10, -6, 2.6, M.nghe) + cham(0, -6, 2.6, M.trang) + cham(10, -6, 2.6, M.trang) },
    ], { mau: { mau: M.ngoc } }),
    /* ---------- Cửa hai cánh ---------- */
    cua2: vat('Cửa hai cánh', 134, 146, goc([[-66, -146, 5], [65, -147, 5], [66, -119, 3], [62, -118, 2], [63, 0, 3], [-63, 0, 3], [-62, -118, 2], [-66, -119, 3]]), { x: 15, y: -131.5, to: 1.45 }, () => [
      { lop: 'than', thu: 0, goc: [0, -58], ve: mien('M-53-115L53-115.500V0H-53Z', VANG) + mien('M-53-34H53V0H-53Z', '#e6b75e') + mien('M-20-34H20L36 0H-36Z', '#f3c97a') },
      { lop: 'than', thu: 0, goc: [0, -58], ve: '', song: (g, t) => { const a = DO_CANH.moCua2(t) * 1.95; g.innerHTML = [-1, 1].map((s) => { const q = canh(s * 53, -s * 53, -115, 0, a), n = q(0.86, -56).split(' '); return mien(tam4(q, 0, 1, -115, 0), '#b5713c') + `<path d="${tam4(q, 0.2, 0.8, -103, -66)}${tam4(q, 0.2, 0.8, -48, -12)}" fill="#c98d56"/>` + cham(n[0], n[1], 4, M.nghe) }).join('') + (a < 0.1 ? vach('M0-114V-1', M.nau, 2.4) : '') } },
    ], { mau: { mau: M.nau } }),
    /* ---------- Cửa một cánh ---------- */
    cua1: vat('Cửa một cánh', 106, 146, goc([[-46, -146, 5], [46, -147, 5], [47, -119, 3], [43, -118, 2], [43, -9, 1], [53, -8, 3], [54, 0, 3], [-53, 0, 3], [-53, -8, 3], [-43, -9, 1], [-43, -118, 2], [-46, -119, 3]]), { x: 14, y: -131.5, to: 1.4 }, () => [
      { lop: 'than', thu: 0, goc: [0, -58], ve: mien('M-34-115H34V-9H-34Z', VANG) + mien('M-34-38H34V-9H-34Z', '#e6b75e') + mien('M-53-9H53V0H-53Z', '#d9ccb0') },
      { lop: 'than', thu: 0, goc: [0, -58], ve: '', song: (g, t) => { const a = DO_CANH.moCua1(t) * 1.8, q = canh(-34, 68, -115, -9, a), n = q(0.87, -58).split(' '); g.innerHTML = mien(tam4(q, 0, 1, -115, -9), M.ngoc) + mien(tam4(q, 0.24, 0.76, -103, -76), M.kem) + vach(`M${q(0.5, -103)}L${q(0.5, -76)}`, M.ngoc, 3) + mien(tam4(q, 0.24, 0.76, -60, -20), '#2b655e') + cham(n[0], n[1], 4.2, M.nghe) } },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
    /* ---------- Cửa sổ ---------- */
    cuaso: vat('Cửa sổ', 144, 134, goc([[-62, -133, 5], [61, -134, 5], [62, -15, 2], [72, -14, 4], [71, 0, 4], [-71, 0, 4], [-72, -14, 4], [-62, -15, 2]]), { x: 27, y: -46, to: 1.55 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -70], ve: mien('M-52-124H52V-18H-52Z', KINH) },
      { lop: 'ao', thu: 0, goc: [0, -70], ve: '', song: (g, t) => { const c = (x, y, k, v) => may(((((x + t * v) + 90) % 180) + 180) % 180 - 90, y, k), b = (t - 2.9) / 2.5; g.innerHTML = c(-46, -100, 1.05, 9) + c(34, -84, 0.8, 7) + c(-6, -32, 0.9, 8) + (b > 0 && b < 1 ? vach(`M${f(tron(-72, 72, b) - 9)} ${f(-92 - S(b * 5) * 7 - 5 * S(t * 15))}q5-3 9 5q4-8 9-5`, M.muc, 3.4) : ''); g.setAttribute('clip-path', 'inset(0)') } },
      { lop: 'ao', thu: 0, goc: [0, -70], ve: `<path d="M-57-128.500H57V-18H-57Z" fill="none" stroke="${M.trang}" stroke-width="11"/>` + vach('M0-126V-18M-56-72H56', M.trang, 7) + mien('M-80-15H80V4H-80Z', M.trang) }, { lop: 'than', thu: 1, goc: [0, -14], ve: vach('M-60-14.500H60', '#d5ccb8', 3) },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
    /* ---------- Rèm cửa sổ ---------- */
    remcua: vat('Cái rèm', 156, 136, goc([[-78, -136, 5], [78, -136.5, 5], [78, -127, 5], [69, -126, 3], [70, -3, 6], [-70, -3, 6], [-69, -126, 3], [-78, -127, 5]]), { x: 15, y: -58, to: 1.45 }, () => [
      { lop: 'than', thu: 0, goc: [0, -70], ve: mien('M-52-126H52V2H-52Z', GIAY) + mien('M-46-114H46V-20H-46Z', KINH) }, { lop: 'than', thu: 0, goc: [22, -94], ve: cham(22, -92, 11.5, M.nghe) + Array.from({ length: 8 }, (_, i) => xoay(i * 45, 22, -92, vach('M22-108V-111.500', M.nghe, 3.6))).join(''), dong: (t) => `rotate(${f(t * 14)} 22 -92)` },
      { lop: 'than', thu: 0, goc: [0, -70], ve: `<path d="M-46-114H46V-20H-46Z" fill="none" stroke="${M.trang}" stroke-width="7" stroke-linejoin="round"/>` + vach('M0-114V-20', M.trang, 4.6) + mien(goc([[-53, -21, 3], [53, -21, 3], [54, -12, 3], [-54, -12, 3]]), M.trang) },
      { lop: 'truoc', thu: 1, goc: [0, -126], ve: '', song: (g, t) => { const k = DO_CANH.keoRem(t), x = tron(-47, 0.5, k); g.innerHTML = rem(-71, x, -128, -5, M.tia, '#6b3660', 4, t) + rem(71, -x, -128, -5, M.tia, '#6b3660', 4, t + 1)
        const kin = kep((k - 0.93) / 0.07) * kep((8.68 - t) / 0.1), ngu = t < 4.1 ? muot((t - 3.7) / 0.35) : 1; if (kin > 0.02) g.innerHTML += [-15, 15].map((X) => `<g transform="translate(${X} -62) scale(${f(1.5 * kin * 100) / 100})" stroke="${M.trang}" stroke-width="2.700" stroke-linecap="round" fill="none">${ngu < 0.6 ? `<ellipse rx="2.900" ry="${f(2.9 * (1 - ngu))}" fill="${M.trang}" stroke="none"/>` : '<path d="M-4.2-.4Q0 3 4.2-.4"/>'}</g>`).join('') } },
      { lop: 'truoc', thu: 1, goc: [0, -131], ve: vach('M-77-131.500H77', M.nghe, 6.4) + cham(-78, -131.500, 6.4, M.nghe) + cham(78, -131.500, 6.4, M.nghe) },
    ], { mau: { mau: M.tia }, mauMat: M.muc }),
    /* ---------- Sân khấu ---------- */
    sankhau: vat('Màn sân khấu', 168, 140, goc([[-82, -140, 5], [81, -141, 5], [80, -19, 2], [85, -18, 3], [84, 0, 4], [-84, 0, 4], [-85, -18, 3], [-80, -19, 2]]), { x: 15, y: -124, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [0, -60], ve: mien('M-76-112H76V-18H-76Z', '#4b2a3d') + mien(goc([[-85, -19, 3], [85, -19, 3], [84, 0, 4], [-84, 0, 4]]), M.de) + vach('M-83-17H83', '#c98d56', 3.4) }, { lop: 'than', thu: 1, goc: [0, -110], ve: mien('M-13-112H13L46-19H-46Z', '#7a5560') + E(0, -18, 46, 5, '#f1d79a'), sang: (t) => dongMo(t, 2.5, 7.4, 0.35) },
    ], { mau: { mau: '#a93327' } }),
    /* ---------- Tường gạch đỏ, khuyết một viên ---------- */
    tuong: vat('Bức tường', 162, 114, goc([[-80, -113, 3], [16, -114, 3], [16.5, -95, 1.5], [48, -95, 1.5], [48.5, -114, 3], [80, -114, 3], [80, 0, 3], [-80, 0, 3]]), { x: 16, y: -47.5, to: 1.5 }, () => {
      const vua = '#ecd9bd'
      return [{ lop: 'ao', thu: 0, goc: [0, -50], ve: mien('M-48-76H-16V-57H-48ZM48-38H80V-19H48ZM-32-19H0V0H-32Z', '#b23025') + mien('M32-57H64V-38H32ZM-80-38H-48V-19H-80ZM-64-95H-32V-76H-64Z', '#d9503f') },
        { lop: 'ao', thu: 1, goc: [0, -50], ve: vach('M-90-95H90M-90-76H90M-90-57H90M-90-38H90M-90-19H90', vua, 3) + vach([[-114, 16], [-95, 0], [-76, 16], [-57, 0], [-38, 16], [-19, 0]].map(([y, d]) => [-96, -64, -32, 0, 32, 64].map((x) => `M${x + d} ${y}V${y + 19}`).join('')).join(''), vua, 3) },
        { lop: 'sau', thu: 2, goc: [32, -104], ve: mien(goc([[18, -114, 2.5], [47, -114, 2.5], [47, -96.5, 2.5], [18, -96.5, 2.5]]), '#d9503f'), dong: (t) => { const u = kep((t - 2.1) / 0.5); return `translate(0 ${f(-120 * (1 - u * u))}) rotate(${f(-16 * (1 - u))} 32 -105)` } }]
    }, { mau: { mau: M.son } }),
    /* ---------- Vách ván, nhìn cạnh ---------- */
    vach: vat('Tấm vách', 66, 150, goc([[-33, -150, 3], [32, -151, 3], [33, 0, 3], [-32, 0, 3]]), { x: 13, y: -88, to: 1.45 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -70], ve: mien('M-40-160H-11V10H-40Z', '#b98350') + mien('M11-160H40V10H11Z', '#b98350') + vach('M-11-150V0M11-150V0', '#8a5a30', 2.6) }, { lop: 'ao', thu: 1, goc: [0, -70], ve: mien('M-40-140H40V-127H-40Z', '#8a5a30') + mien('M-40-25H40V-12H-40Z', '#8a5a30') + [-22, 0, 22].map((x) => cham(x, -133.500, 2, '#e3c39a') + cham(x, -18.500, 2, '#e3c39a')).join('') },
    ], { mau: { mau: '#c79460' } }),
    /* ---------- Cái thang ---------- */
    thang: vat('Cái thang', 66, 124, goc([[-32, -124, 4], [-23, -124.5, 4], [-23, -113, 2], [22, -113.5, 2], [22, -125, 4], [31, -125, 4], [33, 0, 4], [23, 0, 4], [23, -7, 3], [-23, -7, 3], [-24, 0, 4], [-33, 0, 4]]), { x: 12, y: -19, to: 1.25 }, () => [{ lop: 'than', thu: 0, goc: [0, -70], ve: [[-105, -91], [-83, -69], [-61, -47], [-39, -31]].map(([a, b]) => mien(goc([[-22.5, a, 2], [22, a, 2], [22.5, b, 2], [-23, b, 2]]), GIAY)).join('') }], { mau: { mau: '#c98a3c' } }),
    /* ---------- Tủ ngăn kéo ---------- */
    tu: vat('Cái tủ', 124, 146, goc([[-61, -146, 5], [60, -147, 5], [61, -136, 3], [56, -135, 2], [56, -10, 3], [52, 0, 3], [42, 0, 3], [40, -9, 3], [-40, -9, 3], [-42, 0, 3], [-52, 0, 3], [-56, -10, 3], [-56, -135, 2], [-61, -136, 3]]), { x: 15, y: -117, to: 1.5 }, () => {
      const O = [[-97, 28, [[1.2, 3.5]], M.son], [-66, 26, [[2.1, 9]], M.nghe], [-37, 25, [[4.3, 6.2]], M.lam]]
      return [{ lop: 'than', thu: 0, goc: [0, -80], ve: mien(goc([[-49, -131, 4], [49, -131, 4], [49, -102, 4], [-49, -101.5, 4]]), '#73a49c') }, ...O.map(([y, h, L, vai], i) => ({ lop: 'than', thu: i, goc: [0, y + h / 2], ve: '', song: (g, t) => {
        const o = Math.max(...L.map(([a, b]) => nay((t - a) / 0.4) - nay((t - b) / 0.35))), x = 49 + 3 * o, y0 = y + 9 * o, hh = h + 2 * o
        g.innerHTML = mien(`M-49 ${y}H49V${y + h}H-49Z`, '#20504a') + (o > 0.05 ? mien(`M-34 ${f(y0 + 4)}V${f(y0 - 7 * o)}Q-26 ${f(y0 - 13 * o)}-15 ${f(y0 - 8 * o)}Q-2 ${f(y0 - 12 * o)} 6 ${f(y0 - 6 * o)}V${f(y0 + 4)}Z`, vai) + mien(`M8 ${f(y0 + 4)}V${f(y0 - 6 * o)}Q22 ${f(y0 - 12 * o)} 35 ${f(y0 - 6 * o)}V${f(y0 + 4)}Z`, M.kem) : '') + mien(goc([[-x, y0, 4], [x, y0, 4], [x, y0 + hh, 4], [-x, y0 + hh, 4]]), '#73a49c') + (o > 0.05 && i === 0 ? mien(`M-30 ${f(y0 - 1)}H-14V${f(y0 + 12 * o)}Q-22 ${f(y0 + 17 * o)}-30 ${f(y0 + 12 * o)}Z`, vai) : '') + cham(0, f(y0 + hh / 2), 4.4, M.nghe) } }))]
    }, { mau: { mau: M.ngoc } }),
    /* ---------- Giá sách ---------- */
    kesach: vat('Giá sách', 126, 146, goc([[-62, -146, 6], [61, -147, 6], [62, 0, 4], [51, 0, 3], [50, -6, 2], [-50, -6, 2], [-51, 0, 3], [-62, 0, 4]]), { x: 15, y: -132, to: 1.45 }, () => {
      const o = (y0, y1) => mien(goc([[-52, y0, 2], [52, y0, 2], [52, y1, 2], [-52, y1, 2]]), '#5f3118'), cuon = (x, y, w, h, m, a = 0) => xoay(a, x + w, y, mien(goc([[x, y - h, 2], [x + w, y - h, 2], [x + w, y, 1], [x, y, 1]]), m) + vach(`M${x + 3} ${y - h + 7}H${x + w - 3}`, M.kem, 2.4))
      const H1 = [[11, 28, M.son], [9, 25, M.nghe], [13, 29, M.cham], [10, 24, M.trang], [12, 27, M.luc], [9, 28, M.tia]], H2 = [[12, 27, M.ngoc], [15, 30, M.cam], [9, 25, M.kem], [12, 28, M.son], [11, 24, M.lam], [13, 29, M.nghe], [11, 26, M.cham]], H3 = [[13, 29, M.cham], [10, 26, M.trang], [12, 29, M.hong]]
      const xep = (L, x, y) => L.map(([w, h, m]) => { const s = cuon(x, y, w, h, m); x += w + 1; return s }).join('')
      return [{ lop: 'than', thu: 0, goc: [0, -70], ve: o(-117, -83) + o(-77, -43) + o(-37, -7) },
        { lop: 'than', thu: 1, goc: [0, -83], ve: '', song: (g, t) => { const k = [0, 1, 2, 3, 4, 5]; let x = -50, s = ''; const nga = (i) => { const a = 2.6 + (5 - i) * 0.1, b = 5 + i * 0.07; return 17 * (nay((t - a) / 0.3) - nay((t - b) / 0.35)) }; for (const i of k) { const [w, h, m] = H1[i]; s += cuon(x + 0.12 * nga(i), -83, w, h, m, nga(i)); x += w + 1 } g.innerHTML = s } },
        { lop: 'than', thu: 2, goc: [0, -43], ve: xep(H2, -50, -43) }, { lop: 'than', thu: 3, goc: [-30, -7], ve: xep(H3, -50, -7) }, { lop: 'than', thu: 3, goc: [26, -7], ve: [[30, 0, M.luc], [27, 7.500, M.son], [22, 15, M.nghe]].map(([w, y, m]) => mien(goc([[24 - w * 0.75, -14 - y, 2], [24 + w * 0.75, -14 - y, 2], [24 + w * 0.75, -7 - y, 1], [24 - w * 0.75, -7 - y, 1]]), m)).join('') }]
    }, { mau: { mau: M.de } }),
    /* ---------- Rương châu báu ---------- */
    ruong: vat('Cái rương', 132, 100, ruongDong, { x: 15, y: -31, to: 1.5 }, () => {
      const dai = (m) => mien('M-50-70H-38V4H-50ZM38-70H50V4H38Z', m)
      return [{ lop: 'sau', thu: 0, goc: [0, -62], ve: '', song: (g, t) => { const o = DO_CANH.moRuong(t); if (o < 0.02) return void (g.innerHTML = ''); const a = t * 5; g.innerHTML = Array.from({ length: 9 }, (_, i) => { const u = -76 + i * 19 + S(t * 0.8) * 4, l = (101 - Math.abs(u) * 0.12 + (i % 2) * 5) * kep(o); return `<g transform="translate(0 -56) rotate(${f(u)})">${mien(`M-3 0L${f(-10)} ${f(-l)}L${f(10)} ${f(-l)}L3 0Z`, '#f7dc8c')}</g>` }).join('') } },
        { lop: 'sau', thu: 0, goc: [0, -62], ve: '', song: (g, t) => { const o = DO_CANH.moRuong(t), mep = -58 - 66 * o, h = kep((mep + 100) / 42); g.innerHTML = o < 0.02 ? '' : mien(goc([[-61, -58, 2], [-61 - 2 * o, mep, 10 * o], [61 + 2 * o, mep, 10 * o], [61, -58, 2]]), '#5f3118') + (o > 0.75 ? `<path d="${goc([[-55, -58, 2], [-56, mep + 7, 8], [56, mep + 7, 8], [55, -58, 2]])}" fill="none" stroke="${M.nghe}" stroke-width="2.600" opacity="${f((o - 0.75) * 4)}"/>` : '') } },
        { lop: 'sau', thu: 0, goc: [0, -62], ve: '', song: (g, t) => { const o = DO_CANH.moRuong(t), y = -54 + 14 * (1 - kep(o)); g.innerHTML = o < 0.3 ? '' : mien(`M-57-50L-56 ${f(y - 8)}Q-40 ${f(y - 22)}-22 ${f(y - 20)}Q0 ${f(y - 34)} 24 ${f(y - 20)}Q44 ${f(y - 21)} 57 ${f(y - 7)}L57-50Z`, M.nghe) + [[-38, -12], [-14, -21], [12, -24], [34, -14], [-2, -10], [48, -7], [-50, -6]].map(([x, d]) => cham(x, f(y + d), 7.5, '#f0c063', 'stroke="#c98a22" stroke-width="2"')).join('') + mien(`M-30 ${f(y - 24)}l7-6h9l7 6l-11.500 13Z`, M.son) + mien(`M19 ${f(y - 27)}l6-5h8l6 5l-10 12Z`, M.ngoc) + cham(4, f(y - 31), 5.5, M.trang) } },
        { lop: 'than', thu: 0, goc: [0, -60], ve: '', song: (g, t) => { const o = DO_CANH.moRuong(t), k = kep(1 - (66 * o) / 42); g.innerHTML = (k > 0.01 ? `<g transform="translate(0 ${f(-100 * (1 - k))}) scale(1 ${k.toFixed(3)})">${mien(goc([[-64, -60, 3], [-62, -82, 14], [-46, -99, 18], [45, -100, 18], [62, -83, 14], [64, -61, 3]]), M.de)}${mien('M-50-60V-96.500L-46-99L-38-99.500V-60ZM38-60V-100L45-100L50-97V-60Z', M.nghe)}${vach('M-63-61H63', '#8a5029', 3.4)}</g>` : '') } },
        { lop: 'ao', thu: 0, goc: [0, -30], ve: dai(M.nghe) + mien('M-70-9H70V4H-70Z', '#8a5029') + dai(M.nghe) }, { lop: 'than', thu: 1, goc: [0, -56], ve: mien(goc([[-10, -64, 3], [10, -64, 3], [10, -48, 7], [-10, -48, 7]]), M.nghe) + cham(0, -56, 2.8, '#5f3118') },
        { lop: 'truoc', thu: 1, goc: [0, -90], ve: '', song: (g, t) => { g.innerHTML = [[-46, -84, 0], [40, -92, 0.5], [2, -106, 1.1], [58, -72, 1.6]].map(([x, y, d]) => { const u = (((t - 2.2 - d) % 2) + 2) % 2; return t > 2.1 && t < 6.7 ? sao(x, y, 11 * S(kep(u / 0.8) * PI), M.trang) : '' }).join('') } }]
    }, { mau: { mau: M.de } }),
    /* ---------- Hộp giấy ---------- */
    hop: vat('Cái hộp', 124, 78, goc([[-58, -78, 2], [57, -78.5, 2], [56, 0, 4], [-57, 0, 4]]), { x: 15, y: -44, to: 1.5 }, () => {
      const nap = (s, t) => { const a = DO_CANH.moHop(t) * 2.5, L = 31, x = s * (57.5 - L * C(a)), y = -77 - L * S(a), d = 5 * S(a); return mien(`M${s * 57.5}-78.500L${f(x)} ${f(y - 2 - d)}L${f(x + s * 2)} ${f(y + 3)}L${s * 57.5}-73Z`, a > 1.5 ? '#e0b67c' : '#b9854b', `stroke="${a > 1.5 ? '#e0b67c' : '#b9854b'}" stroke-width="3" stroke-linejoin="round"`) }
      return [{ lop: 'ao', thu: 0, goc: [0, -40], ve: mien('M-10-80H10V-58L5-61L0-57L-5-61L-10-58Z', '#efdcb4') }, { lop: 'than', thu: 1, goc: [0, -14], ve: vach('M-46-20V-10M-50-16L-46-20.500L-42-16M-34-20V-10M-38-16L-34-20.500L-30-16M-52-6H-28', '#8a5a30', 2.8) }, { lop: 'truoc', thu: 0, goc: [0, -78], ve: '', song: (g, t) => { g.innerHTML = nap(-1, t) + nap(1, t) } }]
    }, { mau: { mau: '#cb9a5c' } }),
    /* ---------- Túi xách thời trang ---------- */
    tuixach: vat('Túi xách', 134, 130, outline([[-56, -70, 0.5], [-41, -72, 0.4], [-36, -108], [-14, -127.5], [0, -130, 0], [0, -118, 0], [-11, -116], [-26, -103], [-30, -73, 0.2], [30, -73.5, 0.2], [26, -103], [11, -116], [0, -118, 0], [0, -130, 0], [14, -127.5], [36, -109], [41, -72, 0.4], [56, -70, 0.5], [62, -58], [67, -14], [58, -1, 0.7], [0, 0], [-58, -1, 0.7], [-67, -15], [-62, -58]]), { x: 15, y: -24, to: 1.5 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -124], ve: vach('M-1-124H1', M.hong, 11.6) }, { lop: 'than', thu: 0, goc: [0, -72], ve: mien(outline([[-58, -71, 0.4], [0, -73], [58, -71, 0.4], [62, -57, 0.5], [30, -42], [0, -37], [-30, -42], [-63, -57, 0.5]]), '#b84560') + cham(-36, -71, 4.6, M.nghe) + cham(36, -71.500, 4.6, M.nghe) },
      { lop: 'than', thu: 1, goc: [0, -40], ve: mien(goc([[-12, -47, 5], [12, -47.5, 5], [11, -34, 5], [-11, -34, 5]]), M.nghe) + cham(0, -40.500, 3, '#b84560') }, { lop: 'truoc', thu: 2, goc: [40, -70], lac: 2, vien: 0, ve: vach('M40-70L43-58', M.nghe, 2.6) + mien('M43-46C35-54 36-62 43-58C50-62 51-54 43-46Z', M.trang) },
      { lop: 'truoc', thu: 2, goc: [0, -60], ve: '', song: (g, t) => { g.innerHTML = [[-58, -84, 1.3], [62, -40, 1.7], [48, -112, 2.1], [-58, -84, 5.1], [62, -40, 5.4]].map(([x, y, a]) => sao(x, y, 13 * xung(t, a, a + 0.8), M.trang)).join('') } },
    ], { mau: { mau: M.hong } }),
    /* ---------- Giỏ trứng ---------- */
    gio: vat('Giỏ trứng', 136, 132, outline([[-64, -58, 0.4], [-58, -58, 0.4], [-51, -104], [-19, -129], [0, -132, 0], [0, -121, 0], [-17, -118.5], [-41, -99], [-47, -58, 0.2], [47, -58.5, 0.2], [41, -99], [17, -118.5], [0, -121, 0], [0, -132, 0], [19, -129], [51, -105], [58, -58, 0.4], [64, -58, 0.4], [68, -51], [63, -44, 0.6], [56, -12], [46, 0, 0.6], [-46, 0, 0.6], [-56, -12], [-63, -44, 0.6], [-68, -51]]), { x: 15, y: -26, to: 1.5 }, () => {
      const trung = (x, y, r, m, i) => ({ lop: 'sau', thu: 1 + (i % 3), goc: [x, y], ve: mien(outline([[x, y - r * 1.32], [x + r * 0.72, y - r * 0.6], [x + r, y + r * 0.25], [x, y + r], [x - r, y + r * 0.25], [x - r * 0.72, y - r * 0.6]]), m), dong: (t) => `translate(0 ${f(-19 * xung(t, 2.1 + i * 0.13, 2.65 + i * 0.13) - 9 * xung(t, 2.75 + i * 0.13, 3.1 + i * 0.13))})` })
      return [{ lop: 'sau', thu: 0, goc: [0, -126], ve: vach('M-1-126.500H1', M.de, 10.6) }, trung(-19, -72, 15, '#e6bf92', 1), trung(20, -73, 15, '#f3e3c8', 4), trung(-38, -61, 14, M.trang, 0), trung(39, -61, 14, '#d9a877', 5), trung(0, -66, 16, M.trang, 3),
        // Gà con chui ra từ quả giữa
        { lop: 'sau', thu: 3, goc: [0, -60], ve: '', song: (g, t) => { const k = nay((t - 4.5) / 0.4) - nay((t - 6.8) / 0.3); g.innerHTML = k < 0.02 ? '' : `<g transform="translate(0 ${f(14 - 14 * k)})">${cham(0, -78, 13, '#f0b93a')}${mien('M-3.500-75L3.500-75L0-70Z', M.cam, `stroke="${M.cam}" stroke-width="2" stroke-linejoin="round"`)}${cham(-5, -80, t % 1.7 < 0.12 ? 0.6 : 1.8, M.muc)}${cham(5, -80, t % 1.7 < 0.12 ? 0.6 : 1.8, M.muc)}${mien('M-10.500-84L-14-92L-6-89L0-96L6-89L14-92L10.500-84Q0-90-10.500-84Z', M.trang)}</g>${mien('M-15-62L-15.500-70L-9-66L-3-71L4-66L10-71L15.500-69L15-56H-15Z', M.trang)}` } },
        { lop: 'ao', thu: 0, goc: [0, -26], ve: vach('M-56-34Q0-28 56-34M-54-15Q0-9 54-15', '#8a5029', 3) + vach([-44, -30, -16, 0, 16, 30, 44].map((x, i) => `M${x} ${i % 2 ? -42 : -31}V${i % 2 ? -32 : -14}M${f(x * 0.96)} ${i % 2 ? -12 : -11}V-1`).join(''), '#8a5029', 3) + E(0, -25, 32, 9.500, M.de) }, { lop: 'than', thu: 0, goc: [0, -51], ve: mien(goc([[-68, -59, 6], [67, -59.5, 6], [67, -44, 6], [-67, -43.5, 6]]), '#c98d56') + vach([-52, -36, -20, -4, 12, 28, 44].map((x) => `M${x}-46L${x + 8}-57`).join(''), M.de, 3) }]
    }, { mau: { mau: M.de } }),
    /* ---------- Ổ khoá ---------- */
    okhoa: vat('Ổ khoá', 96, 132, outline([[-38, -67, 0.4], [-32, -67, 0.3], [-32, -102], [-13, -128.5], [0, -132, 0], [0, -119, 0], [-9, -116], [-19, -101], [-19, -67, 0.2], [19, -67, 0.2], [19, -101], [9, -116], [0, -119, 0], [0, -132, 0], [13, -128.5], [32, -102], [32, -67, 0.3], [38, -67, 0.4], [46, -56], [46, -12], [34, 0, 0.8], [-34, 0, 0.8], [-46, -12], [-46, -56]]), { x: 15, y: -46, to: 1.5 }, () => {
      const CAN = outline([[-32, -50, 0.2], [-32, -102], [0, -132], [32, -102], [32, -50, 0.2], [19, -50, 0.2], [19, -101], [0, -119], [-19, -101], [-19, -50, 0.2]])
      return [{ lop: 'sau', thu: 0, goc: [0, -66], ve: '', song: (g, t) => { const o = DO_CANH.moKhoa(t); g.innerHTML = o < -0.5 ? '' : `<g transform="translate(0 ${f(-17 * o)}) rotate(${f(9 * o)} 26 -60)">${mien(CAN, '#8d999c')}${vach('M-23-103Q-17-119-3-125', '#c9d1d2', 3)}</g>` } }, { lop: 'ao', thu: 0, goc: [0, -20], ve: mien('M-60-13H60V8H-60Z', '#c98a22') }, { lop: 'than', thu: 1, goc: [0, -26], ve: cham(0, -28, 6.8, '#5c3a10') + mien('M-3.500-27H3.500L6-14H-6Z', '#5c3a10') },
        { lop: 'truoc', thu: 1, goc: [0, -26], ve: '', song: (g, t) => { const v = len(t, 1.2, 0.8), r = len(t, 6, 0.6), a = 90 * (nay((t - 2.35) / 0.4) - len(t, 5.2, 0.4)), y = tron(100, 0, v) + 100 * r; g.innerHTML = v <= 0 || r >= 1 ? '' : `<g transform="translate(0 ${f(y)}) rotate(${f(-a)} 0 -26)">${mien('M-3.600-26H3.600V16H-3.600Z', M.trang) + mien('M3-18H11V-11H3ZM3-7H9V0H3Z', M.trang)}<circle cx="0" cy="27" r="12" fill="none" stroke="${M.trang}" stroke-width="7"/></g>` } }]
    }, { mau: { mau: M.nghe }, mauMat: M.muc }),
    /* ---------- Cái ô ---------- */
    o: vat('Cái ô', 154, 150, oDu(0), { x: 9.5, y: -110, to: 1.4 }, () => [
      { lop: 'than', thu: 0, goc: [0, -100], ve: '', song: (g, t) => { const o = DO_CANH.batO(t), W = tron(21, 77, o), h = tron(88, 57, o), y = -140 + h, l = 9 * kep(o), a = W / 3; g.innerHTML = mien(`M0-139.500C${f(a * 0.9)} ${f(-138 + h * 0.16)} ${f(a * 1.05)} ${f(-140 + h * 0.6)} ${f(a)} ${f(y)}Q${f(a * 0.5)} ${f(y - l * 1.1)} 0 ${f(y - l)}Q${f(-a * 0.5)} ${f(y - l * 1.1)} ${f(-a)} ${f(y)}C${f(-a * 1.05)} ${f(-140 + h * 0.6)} ${f(-a * 0.9)} ${f(-138 + h * 0.16)} 0-139.500Z`, '#d9503f') } },
      { lop: 'than', thu: 0, goc: [0, -20], ve: '', song: (g, t) => { const o = DO_CANH.batO(t), y = -140 + tron(88, 57, o) - 8 * kep(o); g.innerHTML = vach(`M0 ${f(y + 2)}V-24`, M.bacDam, 5) + vach('M0-26V-13Q1-3 10-3Q17-3 18-12', M.nau, 9.5) } }, { lop: 'than', thu: 1, goc: [0, -144], ve: vach('M0-150V-142', M.nau, 5) },
    ], { mau: { mau: M.son } }),
    /* ---------- Khăn ---------- */
    khan: vat('Cái khăn', 118, 126, vienKhan(0, 0), { x: 15, y: -76, to: 1.5 }, () => [{ lop: 'than', thu: 0, goc: [0, -70], ve: '', song: (g, t) => { const a = DO_CANH.gioKhan(t); g.innerHTML = vach(soc(0.72, t, a), M.trang, 9, 'style="stroke-linecap:butt"') + vach(soc(0.86, t, a), M.trang, 4, 'style="stroke-linecap:butt"') + vach(soc(0.13, t, a), M.trang, 4, 'style="stroke-linecap:butt"') + vach(Array.from({ length: 11 }, (_, i) => { const u = 0.02 + i * 0.096, p = khan(u, 1, t, a), q = khan(u, 1.075, t - 0.1, a); return `M${p.map(f).join(' ')}L${q.map(f).join(' ')}` }).join(''), M.lam, 3.4) } }], { mau: { mau: M.lam } }),
    /* ---------- Túi rác ---------- */
    tuirac: vat('Túi rác', 124, 126, outline([[-9, -96, 0.5], [-20, -104], [-34, -121, 0.6], [-16, -124, 0.7], [-1, -110, 0.5], [14, -126, 0.7], [33, -119, 0.6], [21, -104], [9, -96, 0.5], [30, -86], [50, -60], [57, -28], [50, -6], [28, 0], [10, -3, 0.7], [-14, 1], [-38, -1], [-55, -10], [-59, -34], [-50, -64], [-29, -87]]), { x: 15, y: -46, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [0, -90], ve: vach('M-10-88Q-24-80-31-66M0-86V-72M10-88Q23-80 29-68M-45-22Q-36-13-24-13M40-34Q42-22 34-14', '#2c363c', 3.4) + vach('M-9-97Q0-92 9-97', M.nghe, 6) }, { lop: 'than', thu: 1, goc: [-42, -50], ve: vach('M-46-54Q-51-42-50-31', '#7f909a', 4.4) },
      { ...hoiNong('mau', { x0: -44, x1: 46, y: -112, n: 3, cao: 34, w: 5, mau: '#7ba05a', thu: 2 }), sang: (t) => kep((t - 0.8) / 0.4) },
    ], { mau: { mau: '#4c5b64' } }),
  })

  /* Nhịp của từng vật, để cảnh và món đồ cùng dùng một công thức. */
  Object.assign(DO_CANH, {
    kimGiay: (t) => t * 6 + 360 * muot((t - 2.2) / 2.6), lacChuong: (t) => [1.15, 4.4].reduce((s, a) => (t < a ? s : s + 19 * Math.min(1, (t - a) / 0.22) * Math.exp(-(t - a) * 0.72) * S((t - a) * 9.4)), 0) * kep((7.5 - t) / 0.5),
    sucGio: (t) => muot((t - 1) / 1.3) * (1 - muot((t - 6.6) / 0.9)), gocQuat: (t) => { let a = 0; for (let i = 0; i < 40; i++) { const u = (t * (i + 0.5)) / 40; a += DO_CANH.sucGio(u) * (t / 40) } return a * 830 },
    moCua2: (t) => 0.1 * xung(t, 0.85, 1.05) + nay((t - 1.15) / 0.8) - muot((t - 6.9) / 0.6), moCua1: (t) => 0.28 * muot((t - 1) / 0.35) * (1 - muot((t - 2.1) / 0.3)) + nay((t - 2.6) / 0.75) * 0.98 - 0.98 * muot((t - 6.8) / 0.6),
    keoRem: (t) => (t < 5.5 ? nay((t - 2.1) / 1.1) : 1 - 0.62 * nay((t - 5.5) / 0.4) + 0.62 * nay((t - 7.1) / 0.35)), moRuong: (t) => nay((t - 1.35) / 0.55) * (1 - muot((t - 7) / 0.45)), moHop: (t) => nay((t - 1.15) / 0.45) * (1 - muot((t - 6.9) / 0.4)),
    moKhoa: (t) => (t < 0.32 || t > 7.6 ? -1 : nay((t - 2.75) / 0.3) * (1 - nay((t - 5) / 0.25))), batO: (t) => kep(nay((t - 2) / 0.34) - muot((t - 7.9) / 0.4), 0, 1.1), gioKhan: (t) => muot(t / 1) * (0.62 + 0.38 * S(t * 1.1 - 0.6)) * muot((7.9 - t) / 0.9),
    matGuong: outline([[0, -121], [28, -113], [43, -90], [46, -62], [41, -33], [25, -18], [0, -15], [-25, -18], [-41, -33], [-46, -62], [-43, -90], [-28, -113]]),
  })
  NHAN_VAT.guong.mon = () => [{ lop: 'than', thu: 0, goc: [0, -60], ve: mien(DO_CANH.matGuong, '#cfe2e6') }]

  Object.assign(CANH, {
    床: {
      lon: 5.7, dat: 836, vai: { giuong: { x: 512 }, muc: { x: 512, lon: 0.86 } }, dien: ['0 muc mat ngu 9', '1.4 giuong nhin len', '2.6 giuong nhin ta', '2.8 giuong mat vui 1', '4.6 giuong nhin len', '6 giuong nhin ta'],
      sua(the, ta, vai) { const p = the.muc, m = vai.muc.m, [X, Y] = vai.giuong.m.raSan(DO_CANH.tho(vai.giuong.m, the.giuong, ta, 7.9), [-13, -79]); p.xoay = -87; p.rot = p.nhinRot = 0; p.gx = p.gy = 0; p.q += 0.03 * S(ta * 2.2); p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s + 62; p.dat = 0; p.tay.T = { c: [-26, -20], k: 0.6 }; p.tay.P = { c: [27, -20], k: 0.6 } },
      dung(x) {
        const g = x.el(x.truoc, 'g'), chan = x.el(g, 'g'), z = x.el(x.truoc, 'g'); chan.innerHTML = mien(outline([[6, -44, 0.4], [7, -74], [12, -101], [30, -104], [48, -90], [67, -62], [68, -36, 0.5], [40, -31], [8, -34, 0.5]]), M.lam) + mien(outline([[6, -44, 0.4], [7, -74], [12, -101], [23, -104, 0.5], [20, -76], [19, -34, 0.4], [9, -33, 0.5]]), M.trang) + chamBi(M.trang, [[30, -84, 3], [46, -70, 3], [31, -58, 3], [50, -48, 3], [34, -42, 3]])
        return (ta, the, { hien }) => {
          theo(g, x.vai.giuong.m, the.giuong, ta, 7.9); const h = Math.max(0, hien); chan.setAttribute('transform', `translate(66 -40) scale(${f(h * 100) / 100} ${(h * (1 + 0.03 * S(ta * 2.2))).toFixed(3)}) translate(-66 40)`)
          z.innerHTML = [0, 1, 2].map((i) => { const u = (((ta / 3 + i / 3) % 1) + 1) % 1, k = 0.5 + 0.85 * u; return `<g transform="translate(${f(330 - 30 * u + S(u * 7) * 22)} ${f(300 - 175 * u)}) rotate(${f(S(u * 6) * 12)}) scale(${f(k * 100) / 100})" opacity="${f(S(u * PI) * hien * 1.4 * 10) / 10}">${vach('M-19-22H19L-19 22H19', M.muc, 13)}</g>` }).join('')
        }
      },
    },
    桌: {
      lon: 5.8, dat: 884, vai: { muc: { x: 512, y: 500, lon: 0.7, the: { T: 'ep', P: 'cam' } }, ban: { x: 512 } },
      dien: ['1.1 muc nhin xuong', '1.6 ban nhin len', '2.6 ban nhin ta', '3.2 ban mat vui 0.9', '3.7 muc nhin len', '4.4 muc nhin xuong', '5.4 ban nhin len', '5.9 muc nhin ta', '6 muc mat vui 0.9', '6.4 ban nhin ta', '7 muc nhin xuong'],
      sua(the, ta) { const p = the.muc, viet = (kep((ta - 1.3) / 0.3) * kep((3.6 - ta) / 0.2) + kep((ta - 4.6) / 0.3) * kep((5.8 - ta) / 0.2)); p.dat = 0; p.gy *= 0.55; p.tay.T = { c: [-34, -16], k: 0.8 }; p.tay.P = { c: [25 + S(ta * 2.6) * 6 * viet, -25 + S(ta * 17) * 1.6 * viet], k: 1.1, dai: 46 } },
      dung(x) {
        const gh = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), s = x.el(g, 'g'), but = x.el(x.truoc, 'g'); gh.innerHTML = vach('M-17-44L-21-3M17-44L21-3', M.nau, 8) + vach('M-19-18H19', M.nau, 5)
        s.innerHTML = mien(goc([[-44, -82, 2], [44, -82.5, 2], [45, -77, 2], [-45, -77, 2]]), M.son) + mien('M0-82C-8-93-28-94-40-88L-42-81H42L40-88C28-94 8-93 0-82Z', M.trang) + vach('M-33-86Q-20-90-9-86M33-86Q20-90 9-86', M.bac, 2); but.innerHTML = vach('M0 4L10-26', M.nghe, 8) + vach('M-1.500 8L0 4', M.muc, 5)
        return (ta, the, { hien }) => {
          gh.setAttribute('transform', `translate(512 884) scale(5.8 ${f(5.8 * hien * 100) / 100})`); theo(g, x.vai.ban.m, the.ban, ta, 7.9); s.setAttribute('transform', `translate(0 -78) scale(${f(hien * 100) / 100}) translate(0 78)`)
          const p = the.muc, [X, Y] = x.vai.muc.m.raSan(p, p.tay.P.c); but.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${f(3.6 * hien * 100) / 100})`) }
      },
    },
    椅: {
      lon: 6, dat: 916, vai: { ghe: { x: 512 }, muc: { x: 512, lon: 0.55 } },
      dien: ['1.1 muc nhin xuong', '1.7 ghe nhin xuong', '2.6 ghe nhin ta', '3.4 muc nhin ta', '3.5 muc mat vui 0.9', '3.6 ghe mat vui 0.9', '4.6 muc nhin xuong', '5.2 ghe nhin xuong', '6.4 ghe nhin ta', '7 muc nhin ta'],
      sua(the, ta, vai) { ngoi(the, vai, 'muc', 'ghe', [0, -45], ta, 7.9); const p = the.muc, d = ta > 1.2 && ta < 3.3 ? ta - 1.2 : ta > 4.7 && ta < 6.9 ? ta - 4.7 : 0; if (d) p.gx += S(d * 3) * 0.5; p.tay.T = { c: [-23, -25], k: 1.3, tr: 1 }; p.tay.P = { c: [23, -25], k: 1.3, tr: 1 }; p.chan = (i, c) => [c[0] + S(ta * 3.2 + i * 1.3) * 2.4, c[1] + 5 + S(ta * 3.2 + i) * 1.5] },
      dung(x) {
        const g = x.el(x.truoc, 'g'), s = x.el(g, 'g'); s.innerHTML = mien(goc([[-27, -38, 3], [0, -35, 1], [27, -38.5, 3], [28, -11, 3], [0, -7, 1], [-28, -11, 3]]), M.cham) + vach('M0-35V-8', M.chamDam, 2.6) + mien(goc([[8, -31, 2], [21, -32, 2], [21, -24, 2], [8, -23, 2]]), M.kem)
        return (ta, the, { hien }) => { theo(g, x.vai.muc.m, the.muc, ta, 7.9); s.setAttribute('transform', `translate(0 -20) scale(${f(hien * 100) / 100}) translate(0 20)`) }
      },
    },
    席: {
      lon: 5.9, dat: 850, D: 8.6, vai: { chieu: { x: 512 }, muc: { x: 512, y: 674, lon: 0.76, rieng: 1 } },
      dien: ['0.9 chieu nhin trai', '2.2 chieu nhin len', '2.35 chieu mat vui 1.1', '1.2 muc nhin phai', '3.3 muc nhin ta', '3.9 muc mat vui 1', '4.9 muc nhin xuong', '5.3 chieu nhin len', '6 muc nhin ta', '6.2 muc mat vui 1.2', '6.4 chieu nhin ta'],
      sua(the, ta) { const u = kep((ta - 0.75) / 2.3), k = muot(u) * 0.5 + u * 0.5, p = the.muc; the.chieu.nhinRot = 0; p.dat = 1 - kep((u - 0.3) / 0.15); p.hien = ta > 0.7 && ta < 8.35 ? nay((8.4 - ta) / 0.35) : 0; p.dx = -186 * (1 - k); if (u > 0 && u < 1) { const pha = k * 19; p.chan = buoc(pha, 6); p.dy -= Math.abs(S(pha)) * 5; p.rot += S(pha) * 3; const n = kep((k - 0.55) / 0.2); the.chieu.q += 0.05 * Math.abs(S(pha)) * n } const ngoi = nay((ta - 3.6) / 0.35); p.q += 0.14 * ngoi; if (ngoi > 0) p.chan = (i, c) => [c[0] * (1 + 0.55 * ngoi), c[1]] },
    },
    灯: { lon: 5.4, dat: 880, vai: { den: { x: 470 } }, dien: ['1.15 den mat tron 0.35', '1.7 den nhin xuong', '2.5 den mat vui 1.2', '4.2 den nhin ta', '4.55 den mat ngu 0.55', '5.15 den mat tron 0.4', '5.15 den nhun 1.2', '5.9 den mat vui 1.1'] },
    钟: {
      lon: 5.4, dat: 900, vai: { dongho: { x: 512 } }, dien: ['1.2 dongho nhin len', '2.2 dongho nhin len', '2.95 dongho nhin ta', '3 dongho mat vui 2.7', '6.2 dongho nhin trai', '7 dongho nhin ta'],
      gio: [3, 3.95, 4.9],
      sua(the, ta) { const a = this.gio.reduce((s, b) => (ta < b ? s : s + 5.5 * Math.exp(-(ta - b) * 4.5) * S((ta - b) * 34)), 0); treo(the.dongho, 148, a) },
      dung(x) { const g = x.el(x.sau, 'g'); return (ta) => { g.innerHTML = this.gio.map((b) => [0, 0.16, 0.32].map((d) => { const u = (ta - b - d) / 0.8; if (u <= 0 || u >= 1) return ''; const r = 345 + 112 * u; return [-1, 1].map((s) => { const p = (a) => `${f(512 + s * r * C(a))} ${f(414 + r * S(a))}`; return `<path d="M${p(-0.42)}A${f(r)} ${f(r)} 0 0 ${s > 0 ? 1 : 0} ${p(0.42)}" fill="none" stroke="${M.trang}" stroke-width="15" stroke-linecap="round" opacity="${f(S(u * PI) * 10) / 10}"/>` }).join('') }).join('')).join('') } },
    },
    表: {
      lon: 5.2, dat: 906, vai: { dongdeo: { x: 505 } }, dien: ['1.3 dongdeo nhin ta', '5 dongdeo mat vui 1.1', '5.1 dongdeo nhay 1 10', '6.6 dongdeo nghieng -6 0.6'],
      sua(the, ta) { const k = muot((ta - 1.9) / 0.4) * (1 - muot((ta - 4.7) / 0.3)), a = (DO_CANH.kimGiay(ta) * PI) / 180, p = the.dongdeo; p.gx = tron(p.gx, S(a) * 0.85, k); p.gy = tron(p.gy, -C(a) * 0.85, k); p.dat = 0.6 }, // mắt ngó theo kim giây một vòng
    },
    铃: {
      lon: 5.3, dat: 850, vai: { chuong: { x: 512 } }, dien: ['1.3 chuong mat vui 1.7', '3.3 chuong nhin ta', '4 chuong nhin phai', '4.4 chuong nhin ta', '4.5 chuong mat vui 1.7'],
      sua(the, ta) { treo(the.chuong, 124, DO_CANH.lacChuong(ta)) },
      dung(x) { const g = x.el(x.sau, 'g'); return (ta) => { g.innerHTML = [1.25, 1.6, 1.95, 2.3, 4.5, 4.85, 5.2, 5.55].map((b, i) => { const u = (ta - b) / 0.62, s = i % 2 ? 1 : -1; if (u <= 0 || u >= 1) return ''; return [0, 1].map((j) => { const r = 340 + 60 * j + 50 * u, p = (a) => `${f(512 + s * r * C(a))} ${f(560 + r * S(a))}`; return `<path d="M${p(-0.24 - 0.05 * j)}A${f(r)} ${f(r)} 0 0 ${s > 0 ? 1 : 0} ${p(0.24 + 0.05 * j)}" fill="none" stroke="${M.trang}" stroke-width="14" stroke-linecap="round" opacity="${f(S(u * PI) * 10) / 10}"/>` }).join('') }).join('') } },
    },
    镜: {
      lon: 5.4, dat: 902, vai: { guong: { x: 692 }, bongmuc: { ai: 'muc', x: 692, y: 790, lon: 0.68, rieng: 1 }, muc: { x: 238, lon: 0.88 } },
      dien: ['1.1 muc nhin guong', '1.9 guong nhin muc', '2 muc vay P 3 0.95', '4 muc mat vui 0.8', '4.4 muc nghieng 12 0.8', '5.7 muc nhay 1 14', '6.3 guong mat vui 1', '7 muc nhin ta'],
      /* Bóng trong gương: đúng dáng ấy, lật ngược chiều và trễ một nhịp. */
      sua(the, ta, vai) { const g = vai.muc.tinh(Math.max(0, ta - 0.34)), p = the.bongmuc, lat = (q) => ({ ...q, c: [-q.c[0], q.c[1]], tre: -(q.tre ?? 0) }); Object.assign(p, { dy: g.dy, q: g.q, gx: -g.gx, gy: g.gy, rot: -g.rot, nhinRot: -g.nhinRot, nham: g.nham, mat: g.mat, bong: g.bong, tay: { T: lat(g.tay.P), P: lat(g.tay.T) }, hien: ta > 0.5 && ta < 7.75 ? 1 : 0, dat: 0 }) },
      dung(x) {
        const m = x.vai.bongmuc.m, w = x.el(null, 'g'), id = maId('g'), c = x.el(x.el(x.sau, 'clipPath', { id }), 'path', { d: DO_CANH.matGuong }); m.g.replaceWith(w); w.append(m.g); w.setAttribute('clip-path', `url(#${id})`); const s = x.el(w, 'g'); s.innerHTML = vach('M-24-62L-4-96M-24-44L6-94', M.trang, 4.6, 'opacity=".75"')
        return (ta, the) => { theo(c, x.vai.guong.m, the.guong, ta, 7.9); theo(s, x.vai.guong.m, the.guong, ta, 7.9); s.style.opacity = f(kep((ta - 0.5) / 0.3) * kep((7.7 - ta) / 0.2) * 10) / 10 }
      },
    },
    扇: {
      lon: 5.1, dat: 884, vai: { quat: { x: 326 }, muc: { x: 690, lon: 0.84 } }, dien: ['1 quat nhin phai', '1.2 muc nhin quat', '2 muc mat ngu 4.5', '2.6 quat nhin ta', '2.8 quat mat vui 1.1', '4.4 quat nhin muc', '6 quat nhin ta', '7.1 muc nhin ta', '7.1 muc mat tron 0.5'],
      sua(the, ta) { const w = DO_CANH.sucGio(ta), p = the.muc; p.rot += 10 * w + S(ta * 9) * 1.2 * w; p.dx += 3 * w; p.nhinRot *= 1 - w; p.chan = (i, c) => [c[0] + w * (24 + i * 2.5 + S(ta * 13 + i * 1.7) * 4), c[1] - w * (3 + (i % 3) * 7 + S(ta * 15 + i * 2.1) * 4)]; p.tay.P = { c: [tron(40, 65, w) + S(ta * 14) * 2 * w, tron(-14, -44, w) + S(ta * 12) * 6 * w], k: 1 - 0.7 * w }; p.tay.T = { c: [tron(-40, 12, w), tron(-14, -26, w) + S(ta * 13 + 2) * 4 * w], k: 1, tr: 0 }; the.quat.rot += S(ta * 40) * 0.35 * w },
      dung(x) { const g = x.el(x.sau, 'g'); return (ta) => { const w = DO_CANH.sucGio(ta); g.innerHTML = w < 0.05 ? '' : [[250, 0, 300], [345, 0.42, 380], [450, 0.7, 260], [560, 0.2, 340], [180, 0.6, 240]].map(([y, d, l]) => { const u = (((ta * 0.95 + d) % 1) + 1) % 1, a = 570 + 400 * kep(u * 1.7 - 0.7), b = 570 + 400 * kep(u * 1.7), q = (X) => `${f(X)} ${f(y + S(X * 0.014 + d * 9) * 13)}`; let s = 'M' + q(a); for (let i = 1; i <= 8; i++) s += 'L' + q(tron(a, b, i / 8)); return b - a > 8 ? vach(s, M.trang, 11, `opacity="${f(w * 10) / 10}"`) : '' }).join('') } },
    },
    门: { lon: 5.7, dat: 906, vai: { cua2: { x: 512 } }, dien: ['0.85 cua2 nhun 0.6', '1.2 cua2 mat tron 0.5', '1.9 cua2 nhin ta', '2.4 cua2 mat vui 1.2', '4.2 cua2 nhin xuong', '5.2 cua2 nhin ta', '5.6 cua2 mat vui 1', '7.4 cua2 nhun 1'] },
    户: { lon: 5.7, dat: 906, vai: { cua1: { x: 512 } }, dien: ['1.1 cua1 nhin phai', '2 cua1 nhin ta', '3 cua1 mat vui 1.2', '4.8 cua1 nhin trai', '5.6 cua1 nhin ta', '6 cua1 mat vui 0.8', '7.35 cua1 nhun 1'] },
    窗: { lon: 5.9, dat: 896, vai: { cuaso: { x: 512 } }, dien: ['1.4 cuaso nhin len', '2.4 cuaso nhin ta', '5.6 cuaso nhin ta', '5.8 cuaso mat vui 1.2'], sua(the, ta) { const b = kep((ta - 2.9) / 2.5), k = kep((ta - 2.7) / 0.3) * kep((5.6 - ta) / 0.3), p = the.cuaso; p.gx = tron(p.gx, tron(-0.9, 0.9, b), k); p.gy = tron(p.gy, -0.6, k) } },
    帘: { lon: 5.5, dat: 892, D: 8.9, vai: { remcua: { x: 512 } }, dien: ['1.1 remcua nhin len', '1.5 remcua mat ngu 1.2', '3.3 remcua nhun 1', '5.6 remcua nhin trai', '6.3 remcua nhin phai', '6.9 remcua nhin ta'] },
    幕: {
      lon: 5.5, dat: 896, D: 8.6, vai: { sankhau: { x: 512 }, muc: { x: 512, lon: 0.68, rieng: 1 } }, dien: ['1.3 sankhau nhin xuong', '2.4 sankhau nhin ta', '3 muc vay P 3', '3.4 muc mat vui 0.9', '3.6 sankhau mat vui 1', '5.2 muc cui P 22 0.4', '5.3 sankhau nhin xuong', '6.5 sankhau nhin ta'],
      sua(the, ta, vai) { ngoi(the, vai, 'muc', 'sankhau', [0, -15], ta, 8.6); the.muc.hien = ta > 0.95 && ta < 7.95 ? 1 : 0; the.muc.dat = 0 },
      dung(x) {
        const g = x.el(x.truoc, 'g'), man = x.el(g, 'g'), diem = x.el(g, 'g'); const X = [-82, -49, -16.5, 16.5, 49, 82]; let d = 'M-82-116'; d = `M-82-108`; for (let i = 0; i < 5; i++) d += `Q${(X[i] + X[i + 1]) / 2}-88 ${X[i + 1]}-108`; diem.innerHTML = mien(d + 'V-114H-82Z', '#a93327') + vach(d, M.nghe, 4)
        return (ta, the, { hien }) => { theo(g, x.vai.sankhau.m, the.sankhau, ta, 8.6); const h = kep(hien), k = nay((ta - 1.2) / 1.2) - muot((ta - 7) / 0.85), xi = tron(0.5, -52, k); g.style.display = h > 0.01 ? '' : 'none'; man.setAttribute('transform', `translate(0 -110) scale(1 ${h.toFixed(3)}) translate(0 110)`); man.innerHTML = rem(-79, xi, -110, -19, M.son, '#93271e', 4, ta) + rem(79, -xi, -110, -19, M.son, '#93271e', 4, ta + 1); diem.setAttribute('transform', `translate(0 -112) scale(${h.toFixed(3)}) translate(0 112)`) }
      },
    },
    墙: { lon: 5.8, dat: 860, vai: { tuong: { x: 512 } }, dien: ['1.4 tuong nhin len', '2.55 tuong mat tron 0.4', '3 tuong nhin ta', '3.1 tuong mat vui 1.2', '5 tuong nhin trai', '5.8 tuong nhin phai', '6.6 tuong nhin ta'], sua(the, ta) { const r = ta - 2.58; if (r > 0) the.tuong.q += 0.075 * Math.exp(-r * 6) * C(r * 20) } },
    壁: {
      lon: 5.1, dat: 894, vai: { vach: { x: 524 }, muc: { x: 230, lon: 0.86 }, hangxom: { ai: 'muc', x: 836, lon: 0.7 } },
      dien: ['1.1 vach nhin hangxom', '1.2 muc nhin vach', '1.4 hangxom mat vui 5.6', '2.6 vach nhin muc', '2.7 muc mat ngu 1.8', '3.8 vach nhin ta', '4.7 muc mat vui 1.6', '4.9 vach mat vui 1', '6.8 muc nhin ta'],
      sua(the, ta) { const k = nay((ta - 1.25) / 0.5) * (1 - muot((ta - 6.6) / 0.5)), p = the.muc, h = the.hangxom, n = kep((ta - 1.3) / 0.3) * kep((7 - ta) / 0.4); p.rot += 8 * k; p.dx += 3 * k; p.nhinRot *= 0.3; p.tay.P = phaTay(p.tay.P, { c: [31, -74], k: 1.2, dai: 48 }, k); h.rot += S(ta * 4.6) * 6 * n; h.q += 0.025 * S(ta * 9.2) * n; h.tay.T = { c: [-44, -30 + S(ta * 4.6) * 9 * n], k: 0.9 }; h.tay.P = { c: [44, -30 - S(ta * 4.6) * 9 * n], k: 0.9 } },
      dung(x) { const g = x.el(x.truoc, 'g'); return (ta) => { g.innerHTML = [0, 1, 2].map((i) => { const u = (((ta * 0.42 + i / 3) % 1) + 1) % 1, a = kep((ta - 1.4) / 0.3) * kep((7 - ta) / 0.4); return `<g transform="translate(${f(890 - 100 * u + S(u * 8 + i) * 18)} ${f(430 - 270 * u)}) rotate(${f(S(u * 7 + i) * 14)})" opacity="${f(kep(S(u * PI) * 2) * a * 10) / 10}">${not([M.son, M.cham, M.ngoc][i], 3.4)}</g>` }).join('') } },
    },
    梯: {
      lon: 5.1, dat: 900, D: 8.6, vai: { thang: { x: 372 }, muc: { x: 372, lon: 0.5 } }, goc: 21, len: (ta) => { let h = 0; for (const a of [1.2, 1.85, 2.5]) h += nay((ta - a) / 0.42); return h },
      dien: ['1 muc nhin len', '1.3 thang nhin len', '3.2 muc nhin phai', '3.9 thang nhin muc', '4.4 muc nhin ta', '4.5 muc vay P 3', '4.9 muc mat vui 1', '5.4 thang nhin ta', '5.6 thang mat vui 1.1'],
      sua(the, ta, vai) {
        const t = the.thang, p = the.muc; t.rot += this.goc; t.nhinRot *= 0.2; t.dat = 0.5; const h = this.len(ta), nh = kep((ta - 3.35) / 0.55), [X, Y] = vai.thang.m.raSan(t, [0, -43 - 22 * h]), m = vai.muc.m, x1 = 806, y1 = 455, u = muot(nh)
        p.dx = (tron(X, x1, u) - m.x) / m.s; p.dy += (tron(Y, y1, nh * nh * 0.6 + nh * 0.4) - S(nh * PI) * 95 - m.y) / m.s; p.rot += this.goc * 0.75 * (1 - u) + S(h * PI * 2) * 3; p.dat = nh >= 1 ? 1 : 0; const n = ta - 3.9; if (n > 0) p.q += 0.14 * Math.exp(-n * 7) * C(n * 19)
        if (nh <= 0) { const k = h % 1, s = Math.floor(h + 0.001) % 2; p.tay.T = { c: [-36, -60 - (s ? 0 : 1) * S(k * PI) * 26], k: 0.9 }; p.tay.P = { c: [36, -60 - (s ? 1 : 0) * S(k * PI) * 26], k: 0.9 }; p.chan = (i, c) => [c[0], c[1] - (i % 2 === s ? S(k * PI) * 12 : 0)] } },
      dung(x) { const g = x.el(x.sau, 'g'); g.innerHTML = mien('M716 430H1180V900H724Z', '#cdb58e') + mien(goc([[690, 412, 9], [1180, 412, 0], [1180, 452, 0], [692, 452, 9]]), M.ngoc) + mien(goc([[812, 560, 8], [930, 560, 8], [930, 700, 6], [812, 700, 6]]), KINH, `stroke="${M.trang}" stroke-width="16"`) + vach('M871 560V700M812 630H930', M.trang, 11); return (ta, the, { hien }) => { g.setAttribute('transform', `translate(${f(372 + 360 * (1 - Math.min(1, hien)))} 900) scale(.911) translate(-372 -900)`); g.style.display = hien > 0.01 ? '' : 'none' } },
    },
    柜: { lon: 5.7, dat: 908, vai: { tu: { x: 512 } }, dien: ['1.2 tu nhin xuong', '1.25 tu nhun 0.7', '2.15 tu nhun 0.7', '2.9 tu nhin ta', '3 tu mat vui 0.9', '3.55 tu nhun 1', '4.35 tu nhin xuong', '4.35 tu nhun 0.7', '5.4 tu nhin ta', '6.25 tu nhun 1', '6.5 tu mat vui 0.9'] },
    架: { lon: 5.7, dat: 908, vai: { kesach: { x: 512 } }, dien: ['1.2 kesach nhin trai', '2 kesach nhin ta', '2.65 kesach nhin xuong', '3 kesach mat tron 0.7', '4.2 kesach nhin ta', '4.9 kesach nghieng -5 0.35', '5.7 kesach mat vui 1.2'] },
    箱: { lon: 5.2, dat: 866, vai: { ruong: { x: 512 } }, dien: ['1.1 ruong nhun 1', '1.45 ruong mat tron 0.6', '1.5 ruong nhin len', '2.6 ruong nhin ta', '2.7 ruong mat vui 1.4', '4.8 ruong nhin len', '5.6 ruong nhin ta', '7.4 ruong nhun 1.2'], dung: (x) => { const m = x.vai.ruong.m; return (ta) => { const d = DO_CANH.moRuong(ta) > 0.001 ? ruongMo : ruongDong; if (m.dD !== d) m.than.setAttribute('d', (m.dD = d)) } } },
    盒: {
      lon: 5.2, dat: 850, vai: { muc: { x: 512, y: 850, lon: 0.62, rieng: 1 }, hop: { x: 512 } }, dien: ['1 hop nhun 1', '1.5 hop nhin len', '2 muc nhin trai', '2.8 muc nhin phai', '3.4 hop nhin ta', '3.5 muc nhin ta', '3.6 muc mat vui 1.1', '3.7 hop mat vui 1.1', '5 hop nhin len', '5.1 muc nhin xuong', '5.7 muc nhin ta', '7.3 hop nhun 1.2'],
      sua(the, ta) { const k = nay((ta - 1.55) / 0.45) - muot((ta - 6.4) / 0.35), p = the.muc; p.hien = ta > 1.3 && ta < 6.8 ? 1 : 0; p.dy -= 106 * k; p.dat = 0; p.tay.T = { c: [-42, -44], k: 1.1 }; p.tay.P = { c: [42, -44], k: 1.1 } },
      dung(x) { const g = x.el(x.sau, 'g'), n = x.el(g, 'g'); n.innerHTML = mien(goc([[-50, -110, 4], [50, -111, 4], [57, -76, 1], [-57, -76, 1]]), '#b9854b'); return (ta, the, { hien }) => { theo(g, x.vai.hop.m, the.hop, ta, 7.9); const o = kep(DO_CANH.moHop(ta)); n.setAttribute('transform', `translate(0 -77) scale(1 ${o.toFixed(3)}) translate(0 77)`); n.style.display = o > 0.02 ? '' : 'none' } },
    },
    袋: {
      lon: 6, dat: 866, vai: { tuitien: { x: 512 } }, dien: ['1.4 tuitien nhin len', '1.75 tuitien nhay 1 16', '2.5 tuitien nhin len', '3.3 tuitien nhin phai', '3.5 tuitien mat vui 1.1', '5.2 tuitien nhin ta', '5.4 tuitien nghieng -7 0.7', '6.4 tuitien mat vui 0.9'],
      dung(x) { // Mấy đồng xu lỗ vuông nảy ra khi túi nhảy
        const g = x.el(x.sau, 'g'), xu = [[-388, 2.0, -1], [388, 2.08, 1], [30, 2.16, 1]].map(([dx, t0, s]) => { const e = x.el(g, 'g'); e.innerHTML = cham(0, 0, 52, M.nghe) + `<circle r="41" fill="none" stroke="#c98a22" stroke-width="6"/>` + mien(goc([[-13, -13, 3], [13, -13, 3], [13, 13, 3], [-13, 13, 3]]), GIAY); return { e, dx, t0, s } })
        return (ta, the, { hien }) => xu.forEach(({ e, dx, t0, s }) => { const u = kep((ta - t0) / 0.75), n = (ta - t0 - 0.75) / 0.35, y = tron(330, 822, u * u) - S(u * PI) * 210 - (n > 0 && n < 1 ? S(n * PI) * 40 : 0); e.style.display = u > 0 && hien > 0.02 ? '' : 'none'; e.setAttribute('transform', `translate(${f(512 + dx * u)} ${f(y)}) scale(${f(kep(hien) * (u < 1 ? 0.25 + 0.75 * Math.abs(C(u * 9.42)) : 1) * 100) / 100} ${f(kep(hien) * 100) / 100}) rotate(${f(s * 14)})`) })
      },
    },
    包: { lon: 5.9, dat: 892, vai: { tuixach: { x: 512 } }, dien: ['1.3 tuixach nghieng -9 0.6', '2.3 tuixach nghieng 9 0.6', '3.3 tuixach nhay 1 14', '3.6 tuixach mat vui 1.2', '5 tuixach nghieng -7 0.5', '5.2 tuixach chop', '6.6 tuixach nhin ta'] },
    篮: { lon: 5.8, dat: 896, vai: { gio: { x: 512 } }, dien: ['1.3 gio nhin len', '2.05 gio nhun 1.2', '3.3 gio nhin ta', '3.4 gio mat vui 0.9', '4.5 gio mat tron 0.6', '4.7 gio nhin len', '6 gio mat vui 0.9', '6.95 gio nhin ta'] },
    锁: { lon: 5, dat: 868, vai: { okhoa: { x: 512 } }, dien: ['1.3 okhoa nhin xuong', '2.35 okhoa mat tron 0.45', '2.85 okhoa nhun 1.2', '3.1 okhoa nhin ta', '3.2 okhoa mat vui 1.4', '5.05 okhoa nhun 1.3', '5.4 okhoa nhin xuong', '6.8 okhoa nhin ta', '6.9 okhoa mat vui 0.7'], dung: (x) => { const m = x.vai.okhoa.m; return (ta) => { const d = DO_CANH.moKhoa(ta) > -0.5 && ta > 0.62 && ta < 7.25 ? khoaThan : m.D; if (m.dD !== d) m.than.setAttribute('d', (m.dD = d)) } } },
    伞: {
      lon: 5.5, dat: 900, D: 9.2, vai: { muc: { x: 418, lon: 0.62 }, o: { x: 524, y: 872 } }, mua: (ta) => kep((ta - 0.9) / 0.4) * kep((7.7 - ta) / 0.6),
      dien: ['0.9 muc nhin len', '1.5 muc giatminh', '1.55 o nhin muc', '2 o mat tron 0.5', '2.7 o nhin muc', '3 muc nhin ta', '3.1 muc mat vui 1.3', '3.3 o mat vui 1.2', '5 muc nhin len', '5.2 o nhin ta', '6.4 muc nhin o', '7.4 muc nhin len', '8.4 muc nhin ta'],
      sua(the, ta, vai) { const o = the.o, r = ta - 2.1; o.dat = 0; o.nhinRot = 0; o.gy *= 0.35; if (r > 0) o.dy += 5 * Math.exp(-r * 5) * S(r * 20); o.rot += S(ta * 1.6) * 0.8; const [X, Y] = vai.o.m.raSan(DO_CANH.tho(vai.o.m, o, ta, 9.2), [-2, -34]); the.muc.tay.P = { c: vai.muc.m.vaoRieng(the.muc, [X, Y]), k: 0.8, nghi: false } },
      dung(x) {
        const g = x.el(x.sau, 'g'), v = x.el(x.truoc, 'g')
        return (ta) => {
          const m = this.mua(ta), oo = DO_CANH.batO(ta), o = kep(oo), than = x.vai.o.m.than, dD = oo > 0.002 ? oDu(oo) : x.vai.o.m.D; if (than.dD !== dD) than.setAttribute('d', (than.dD = dD)); const W = 77 * 5.5 * o, che = (X) => { const d = Math.abs(X - 524) / (W || 1); return o > 0.3 && d < 1 ? 872 - 5.5 * (140 - 57 * d * d) : 905 }; let a = '', b = ''
          if (m > 0.01) for (let i = 0; i < 44; i++) { const X = 30 + ((i * 0.618034) % 1) * 985, k = (((ta * 1.35 + S(i * 78.233) * 43.7) % 1) + 1) % 1, Y = -60 + 980 * k, D = che(X - 18), y1 = Math.min(Y, D); if (i / 44 > m) continue; if (Y < D) a += `M${f(X - Y * 0.02)} ${f(y1 - 46)}L${f(X - Y * 0.02 - 5)} ${f(y1)}`; else if (Y - D < 90) { const u = (Y - D) / 90; b += [-1, 1].map((s) => cham(f(X - 18 + s * 26 * u), f(D - 34 * S(u * PI)), f(8 * (1 - u)), '#6fa8c9')).join('') } }
          g.innerHTML = vach(a, '#6fa8c9', 9); v.innerHTML = b
        }
      },
    },
    巾: {
      lon: 5.7, dat: 880, vai: { khan: { x: 490 } }, dien: ['1.2 khan nhin phai', '2.2 khan nhin ta', '2.4 khan mat vui 1.3', '4.6 khan nhin trai', '5.4 khan nhin ta', '5.8 khan mat vui 1.2'],
      sua(the, ta) { const p = the.khan, a = DO_CANH.gioKhan(ta); p.dat = 0; p.nhinRot = 0; p.gx += a * 0.7 + S(ta * 5) * 0.12 * a },
      dung(x) {
        const g = x.el(x.sau, 'g'), k = x.el(x.truoc, 'g'), m = x.vai.khan.m; g.innerHTML = vach('M-20 166Q490 184 1044 160', M.nau, 9)
        return (ta, the, { hien }) => { const a = DO_CANH.gioKhan(ta), h = kep(hien); m.than.setAttribute('d', a > 0.004 ? vienKhan(ta, a) : m.D); g.style.opacity = h; k.innerHTML = [-46, 46].map((X) => `<g transform="translate(${490 + X * 5.7} 176) rotate(${X > 0 ? 5 : -4}) scale(${f(h * 100) / 100})">${mien(goc([[-13, -34, 6], [13, -34, 6], [11, 38, 6], [-11, 38, 6]]), M.nghe)}${vach('M0 4V34', '#c98a22', 5)}</g>`).join('') }
      },
    },
    垃: {
      lon: 5.6, dat: 896, vai: { tuirac: { x: 512 } }, dien: ['2.6 tuirac mat ngu 0.8', '3.6 tuirac nhun 1.4', '5.4 tuirac nghieng -6 0.7', '6.6 tuirac nhin ta'],
      ruoi: (ta, i) => { const a = ta * [2.3, 1.9, 2.7][i] + i * 2.2; return [512 + (300 + 40 * S(ta * 1.3 + i)) * C(a), 320 + i * 55 + 125 * S(a * 1.6 + i) + 12 * S(ta * 19 + i)] },
      sua(the, ta) { const k = kep((ta - 1) / 0.3) * kep((6.5 - ta) / 0.3), [X, Y] = this.ruoi(ta, 0), p = the.tuirac; p.gx = tron(p.gx, kep((X - 512) / 300, -1, 1) * 0.8, k); p.gy = tron(p.gy, kep((Y - 640) / 300, -1, 1) * 0.6, k) },
      dung(x) { const g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => { g.innerHTML = [0, 1, 2].map((i) => { const [X, Y] = this.ruoi(ta, i), [X2] = this.ruoi(ta + 0.05, i), c = 22 + 14 * S(ta * 46 + i); return `<g transform="translate(${f(X)} ${f(Y)}) scale(${f((X2 > X ? 1.7 : -1.7) * kep(hien) * 100) / 100} ${f(kep(hien) * 170) / 100})">${E(-7, -14, 9, c * 0.62, M.trang)}${E(7, -13, 8, c * 0.55, M.trang)}${E(0, 0, 19, 13, M.muc)}${cham(13, -3, 4, M.son)}</g>` }).join('') } },
    },
  })
  /* Đồ gắn vào tường, vào đất thì chỉ đảo mắt, thân không nghiêng theo. */
  for (const [c, v] of [['门', 'cua2'], ['户', 'cua1'], ['窗', 'cuaso'], ['帘', 'remcua'], ['幕', 'sankhau'], ['墙', 'tuong'], ['壁', 'vach']]) { const cu = CANH[c].sua; CANH[c].sua = function (the, ...a) { the[v].nhinRot = 0; cu?.call(this, the, ...a) } }
  Object.assign(CHUNG, { 座: '椅', 圾: '垃' })
}
