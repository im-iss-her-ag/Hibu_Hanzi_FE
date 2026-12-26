/* ĐỘNG TỪ · Xe cộ, đèn đường: 行 停 赶 乘 等 堵 驾 驶 开 招 骑 载 租 罚   (giao-viec-11.md, V3)
   Dùng chung được: dengiaothong (đèn ba màu), denbo (đèn người đi bộ), xebuyt, taxi, xecao (xe con có cửa mở), xemui (xe mui trần), xetruoc (ô tô nhìn thẳng), volang.
   Xe và đèn đổi trạng thái theo cảnh: gọi DO_CANH.xe.dat(m, { … }) trong dung(), mỗi khung hình một lần. Các khoá ghi ở từng nhân vật. */
{
  const { goc, theo, diBo } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, khuat, datChan } = DO_CANH.tien, { toe, nhayNguoi, nhayTay, tayTo, vetGio, muiTenTheo } = DO_CANH.dt
  const NHUA = '#56606b', NHUA_DAM = '#464f59', VIA = '#cdc0a6', KINH = '#cfe4ea', THEP = '#6f6a62', DEN_DO = '#e0402f', DEN_VANG = '#f3bb3a', DEN_XANH = '#62bf74', vong = (v, n) => ((v % n) + n) % n
  const G = (d, trong, them = '') => `<g transform="${d}" ${them}>${trong}</g>`, mo = (k, s) => (k > 0.01 && s ? `<g opacity="${f(kep(k) * 100) / 100}">${s}</g>` : ''), pha = (a, b, k) => `color-mix(in srgb, ${b} ${Math.round(kep(k) * 100)}%, ${a})`
  /** Ghi trạng thái cho mọi món của nhân vật m, món nào vẽ theo trạng thái thì đọc this.tt. */
  const dat = (m, o) => { for (const q of m.mon) q.tt = o }
  const chayDuoc = (thu, g, ve) => ({ lop: 'than', thu, goc: g, ve: '', song(e, t) { e.innerHTML = ve(this.tt ?? {}, t) } })

  /* ---------- Mực vẽ bằng chuỗi, cho người ngồi trong xe, hình trên đèn ---------- */
  const THAN = mantle({ seed: 7 }), AO = 'M-29.500-46Q0-37 29.500-46C31-43 32.500-38 31.500-33L20-20Q0-16-20-20L-31-33C-32.500-38-31-43-29.500-46Z'
  const matVe = (k, s) => (typeof MAT[k] === 'function' ? MAT[k](s) : MAT[k])
  /** Con mực nhỏ, chân ở (x, y), cỡ s. o: { mau, ao: màu áo, gx, gy, mat, rot, chan: 0 thì không chân }. */
  const mini = (x, y, s, { mau = M.muc, ao, gx = 0, gy = 0, mat = 'cham', rot = 0, chan = 1, them = '' } = {}) => G(`translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${s.toFixed(3)})`, (chan ? vach('M-17-26L-20-4M-8-24L-9-3M0-24V-3M8-24L9-3M17-26L20-4', mau, 9) : '') + mien(THAN, mau) + (ao ? mien(AO, ao) : '') + them + [-1, 1].map((q) => `<g transform="translate(${f(q * 13 + gx * 6.8)} ${f(-54 + gy * 6)}) scale(1.38)" fill="var(--mat)" stroke="var(--mat)" stroke-width="2.700" stroke-linecap="round" stroke-linejoin="round">${/^M|path d/.test(matVe(mat, q)) && typeof MAT[mat] !== 'function' ? matVe(mat, q).replace('<path', '<path fill="none"') : matVe(mat, q).replace('<circle r', '<circle stroke="none" r')}</g>`).join(''))
  const banh = (x, y, r, g = 0, nap = M.bac) => cham(x, y, r, M.muc) + cham(x, y, f(r * 0.58), nap) + `<g transform="translate(${x} ${y}) rotate(${f(g)})">${vach([0, 60, 120].map((a) => { const c = C((a * PI) / 180) * r * 0.5, s = S((a * PI) / 180) * r * 0.5; return `M${f(-c)} ${f(-s)}L${f(c)} ${f(s)}` }).join(''), THEP, f(r * 0.15))}${cham(0, 0, f(r * 0.17), THEP)}</g>`
  const cay = (x, y, s = 1, la = '#6f9a56') => G(`translate(${f(x)} ${f(y)}) scale(${s})`, vach('M0 0V-150', '#7d5233', 24) + vach('M0-96L-34-134M0-80L32-124', '#7d5233', 12) + mien(outline([[-92, -150], [-104, -206], [-66, -262], [0, -284], [70, -258], [104, -202], [88, -146], [30, -122], [-34, -122]]), la) + vach('M-52-190q14-16 28 0M20-226q14-16 28 0M24-166q14-16 28 0', '#5d7a4c', 7))
  const quayBanh = (q, r, m) => ((q / (r * m.s)) * 180) / PI

  /* ================= ĐÈN VÀ XE ================= */
  const hopDen = (w, y0, y1) => goc([[-w, y0, 13], [w, y0, 13], [w, y1, 11], [7, y1, 2], [7, -9, 2], [21, -7, 4], [23, 0, 3], [-23, 0, 3], [-21, -7, 4], [-7, -9, 2], [-7, y1, 2], [-w, y1, 11]])
  /** Vỏ một chiếc xe con: bánh ở -47 và 50. */
  const xeCon = (ten, mau, dam1, them = () => []) => vat(ten, 160, 100, outline([[-74, -16, 0.4], [-79, -36], [-74, -54, 0.6], [-56, -61, 0.4], [-42, -90, 0.6], [-24, -99], [14, -99], [32, -90, 0.6], [48, -62, 0.4], [70, -56, 0.7], [81, -42], [79, -18, 0.5], [70, -14, 0.4], [-68, -14, 0.4]]), { giua: 3, x: 13.5, y: -42, to: 1.7 }, () => [
    { lop: 'than', thu: 0, goc: [0, -70], ve: mien(outline([[-46, -63, 0.3], [-35, -85, 0.6], [-22, -91], [-7, -91, 0.3], [-7, -63, 0.3]]), KINH) + mien(outline([[1, -63, 0.3], [1, -91, 0.3], [13, -91], [26, -84, 0.6], [38, -63, 0.3]]), KINH) },
    { lop: 'than', thu: 1, goc: [0, -20], ve: hop(-78, -25, 80, -14, 4, dam1) + E(77, -42, 4.5, 6.5, '#f6d488') + E(-76, -44, 3.5, 6, '#b5402c') + cham(-47, -20, 24, dam1) + cham(50, -20, 24, dam1) },
    chayDuoc(1, [18, -78], (o) => (o.tai ? G('translate(14 -61)', `<svg x="-13" y="-30" width="37" height="28.500" viewBox="-13 -30 37 28.500" overflow="hidden">${mini(6, 14, 0.36, { chan: 0, ...o.tai })}</svg>`) : '')),
    chayDuoc(2, [0, -20], (o) => banh(-47, -19, 19, o.lan) + banh(50, -19, 19, o.lan)), ...them(),
  ], { mau: { mau } })
  const xeTruoc = (ten, mau, dam1, sang1, them = () => []) => vat(ten, 132, 112, outline([[-58, -4, 0.4], [-65, -26], [-62, -52, 0.7], [-50, -62, 0.4], [-38, -102, 0.6], [-22, -111], [22, -111.5], [39, -102, 0.6], [50, -62, 0.4], [63, -52, 0.7], [66, -26], [58, -4, 0.4]]), { x: 14, y: -47, to: 1.8 }, () => [
    { lop: 'sau', thu: 0, goc: [0, -6], ve: hop(-58, -22, -36, 1, 5, M.muc) + hop(36, -22, 58, 1, 5, M.muc) + E(-66, -66, 9, 6.5, dam1) + E(67, -66, 9, 6.5, dam1) },
    { lop: 'than', thu: 0, goc: [0, -80], ve: mien(outline([[-42, -64, 0.3], [-32, -96, 0.6], [-20, -102], [20, -102], [33, -96, 0.6], [42, -64, 0.3]]), KINH) + `<svg x="-34" y="-101" width="40" height="37" viewBox="-34 -101 40 37" overflow="hidden">${mini(-13, -46, 0.46, { ao: M.ngoc, chan: 0 })}</svg>` },
    { lop: 'than', thu: 1, goc: [0, -24], ve: cham(-49, -36, 9.5, '#fbe6a6') + cham(49.5, -36, 9.5, '#fbe6a6') + cham(-49, -36, 5, M.trang) + cham(49.5, -36, 5, M.trang) + hop(-27, -31, 27, -19, 5, dam1) + vach('M-19-25H19', sang1, 2.6) + hop(-62, -15, 62, -5, 4, dam1) + hop(-17, -16, 17, -5, 2, M.trang) }, ...them(),
  ], { mau: { mau } })
  /** Mặt hai cánh cửa gập của xe buýt, k: 0 khép kín, 1 mở hết. */
  const CUA_B = [-8, 40, -108, -12], laCua = (k) => [-1, 1].map((s) => { const x0 = s < 0 ? CUA_B[0] : CUA_B[1], w = 24 * (1 - 0.8 * k) * -s; const X = (u) => x0 + w * u; return mien(goc([[X(0), -108, 2], [X(1), -108, 2], [X(1), -12, 2], [X(0), -12, 2]]), '#2b655e', 'fill-rule="evenodd"').replace('Z"', `ZM${f(X(0.16))} -101V-20H${f(X(0.86))}V-101Z"`) + mien(`M${f(X(0.2))}-66L${f(X(0.66))}-97H${f(X(0.84))}L${f(X(0.2))}-54Z`, M.trang, 'opacity=".5"') }).join('') + vach(`M${CUA_B[0]}-109.500H${CUA_B[1]}M${CUA_B[0] - 1}-109V-12M${CUA_B[1] + 1}-109V-12`, M.kem, 2.6)
  const cuaKinh = (x0, x1, nguoi, i) => `<svg x="${x0}" y="-106" width="${x1 - x0}" height="42" viewBox="${x0} -106 ${x1 - x0} 42" overflow="hidden">${hop(x0, -106, x1, -64, 5, KINH)}${nguoi}</svg>`
  Object.assign(NHAN_VAT, {
    /** tt: { do, vang, xanh } mỗi đèn sáng từ 0 tới 1. */
    dengiaothong: vat('Đèn giao thông', 58, 214, hopDen(29, -214, -86), { x: 11, y: -196, to: 1.45 }, () => [
      chayDuoc(0, [0, -140], (o) => [['do', -168, DEN_DO, '#6b3a35'], ['vang', -137, DEN_VANG, '#6d5a33'], ['xanh', -106, DEN_XANH, '#36573f']].map(([k, y, sang, tat]) => { const v = o[k] ?? 0; return (v > 0.02 ? cham(0, y, f(14 + 5 * v), sang, `opacity="${f(v * 40) / 100}"`) : '') + cham(0, y, 13, tat) + mo(v, cham(0, y, 13, sang) + vach(`M-7 ${y - 3}Q-6 ${y - 8} 0 ${y - 9}`, '#fff6dd', 2.6)) + vach(`M-15 ${y - 4}Q-13 ${y - 15.5} 0 ${y - 15.5}Q13 ${y - 15.5} 15 ${y - 4}`, '#232b31', 3.4) }).join('')),
    ], { mau: { mau: '#3e4a53' } }),
    /** Đèn người đi bộ, tt: { xanh: 0…1 }: 0 là con mực đỏ đứng nghiêm, 1 là con mực xanh đang bước. */
    denbo: vat('Đèn người đi bộ', 72, 214, hopDen(36, -214, -72), { x: 12, y: -199, to: 1.4 }, () => [
      chayDuoc(0, [0, -130], (o, t) => { const x = o.xanh ?? 0, d = 1 - x, w = t * 7, b = (i) => { const u = w + i * PI; return `M${i ? 6 : -6}-26Q${f(6 * C(u))}-13 ${f(15 * C(u))} ${f(-3 - Math.max(0, S(u)) * 7)}` }
        const o1 = (y, nen, trong) => hop(-27, y - 26, 27, y + 26, 7, nen) + trong, hinh = (y, m, c, r) => G(`translate(0 ${y + 23}) scale(.39) rotate(${r})`, mien(THAN, m) + c(m))
        return o1(-160, pha('#4a2f2e', '#5a1f1b', d), hinh(-160, pha('#7b4b46', '#ff5a45', d), (m) => vach('M-14-26V-3M-5-24V-3M5-24V-3M14-26V-3M-22-42Q-34-32-32-16M22-42Q34-32 32-16', m, 9), 0)) + o1(-104, pha('#2c3a31', '#1f4a2c', x), hinh(-104, pha('#46614d', '#7be08c', x), (m) => vach(b(0) + b(1) + `M-20-42Q-38-36 ${f(-40 + 6 * S(w))} ${f(-22 + 8 * S(w))}M20-42Q38-40 ${f(42 + 6 * S(w))} ${f(-26 - 8 * S(w))}`, m, 10), 6 * x)) }),
    ], { mau: { mau: '#3e4a53' } }),
    /** Xe buýt nhìn ngang, đầu quay sang phải. tt: { lan: góc bánh, cua: 0 khép … 1 mở, khach: 1 thì có người ngồi trong cửa kính, gx, gy: khách nhìn đâu }. Khung cửa: DO_CANH.xe.CUA_B, sàn cao 12. */
    xebuyt: vat('Xe buýt', 222, 124, goc([[-108, -124, 15], [94, -124, 20], [110, -62, 12], [111, -13, 8], [-111, -13, 8], [-111, -108, 12]]), { giua: -32, x: 11, y: -37, to: 1.75 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -58], ve: hop(-120, -59, 120, -52, 0, M.kem) + hop(-120, -20, 120, -8, 0, '#2b655e') },
      chayDuoc(1, [0, -84], (o, t) => { const n = { chan: 0, gx: o.gx ?? 0, gy: o.gy ?? 0 }, k = o.khach ?? 1; return cuaKinh(-103, -74, k ? mini(-89, -45, 0.42, { ...n, ao: M.nghe }) : '') + cuaKinh(-70, -41, k ? mini(-56, -48, 0.4, { ...n, ao: M.hong, mat: 'ngu' }) : '') + cuaKinh(-37, -13, '') + cuaKinh(46, 74, '') + mien(goc([[78, -106, 4], [91, -106, 7], [104, -64, 5], [78, -64, 4]]), KINH) + `<svg x="78" y="-106" width="21" height="42" viewBox="78 -106 21 42" overflow="hidden">${mini(84, -48, 0.42, { ao: M.lam, chan: 0, gx: 0.8 })}</svg>` }),
      { lop: 'than', thu: 1, goc: [16, -60], ve: hop(CUA_B[0], CUA_B[2], CUA_B[1], CUA_B[3], 2, '#f0dfb8') + hop(CUA_B[0], -20, CUA_B[1], -12, 0, '#c9b284') + vach('M30-107V-20', '#c98a22', 2.4) },
      chayDuoc(1, [16, -60], (o) => laCua(o.cua ?? 0)),
      { lop: 'than', thu: 2, goc: [-20, -118], ve: hop(-34, -121, 6, -110.5, 3, '#2a3238') + `<text x="-14" y="-112.600" text-anchor="middle" font-size="9.500" fill="#f3bb3a">28</text>` + E(108, -34, 3.6, 7, '#f6d488') + E(-109.5, -34, 2.6, 6, '#b5402c') },
      chayDuoc(2, [0, -16], (o) => [-78, 74].map((x) => mien(`M${x - 22}-12.500V-18A22 22 0 0 1 ${x + 22}-18V-12.500Z`, '#2b655e') + banh(x, -17, 17, o.lan)).join('')),
    ], { mau: { mau: M.ngoc } }),
    /** Xe con: tt: { lan: góc bánh, tai: { gx, mat, … } người lái trong cửa kính, đồ như mini() }. */
    taxi: xeCon('Xe taxi', '#eeb52e', '#c08a1c', () => [
      { lop: 'sau', thu: 2, goc: [-5, -98], ve: hop(-25, -117, 15, -97, 5, M.trang) + `<text x="-5" y="-102.600" text-anchor="middle" font-size="12.500" fill="${M.muc}">TAXI</text>` },
      { lop: 'than', thu: 1, goc: [0, -58], ve: Array.from({ length: 26 }, (_, i) => `M${-65 + i * 5} ${i % 2 ? -57.5 : -61}h5v3.500h-5Z`).join('').replace(/^/, `<path fill="${M.muc}" d="`) + '"/>' },
    ]),
    xengoc: xeCon('Xe con xanh ngọc', M.ngoc, '#2b655e'), xehong: xeCon('Xe con hồng', '#d98795', '#a95f70'), xelam: xeCon('Xe con xanh lam', M.lam, '#3d6d92'), xekem: xeCon('Xe con màu kem', '#f3e3bd', '#c9b284', () => []), xela: xeCon('Xe con xanh lá', '#7fa05c', '#5b7a40'),
    /** Ô tô nhìn thẳng từ phía trước. */
    xetruoc: xeTruoc('Ô tô nhìn thẳng', M.cam, '#a94f22', '#e8a171'),
    taxitruoc: xeTruoc('Taxi nhìn thẳng', '#eeb52e', '#c08a1c', '#f8dc8e', () => [{ lop: 'sau', thu: 2, goc: [0, -110], ve: hop(-24, -131, 24, -108, 5, M.trang) + `<text x="0" y="-115" text-anchor="middle" font-size="14.500" fill="${M.muc}">TAXI</text>` }]),
  })

  /* ---------- Xe con cao, cửa trước mở ra được ---------- */
  const BL = 46, CUA_X = [-10, BL, -112, -20] // cửa: mép trái, bản lề, mép trên, mép dưới
  const XE_CAO = { mau: '#5a8fb8', dam: '#3d6d92' }
  /** Cánh cửa quay quanh bản lề ở mép phải, a: độ mở (độ), do: đỏ tới đâu. */
  const cuaXe = (a, do1 = 0) => {
    const g = (a * PI) / 180, w = BL - CUA_X[0], P = (d, y) => { const z = d * S(g), k = 1 + z * 0.0042; return [BL - d * C(g), -66 + (y + 66) * k + z * 0.1] }, trong = a > 90, m = pha(trong ? '#e6d6b4' : XE_CAO.mau, M.son, do1), q = (L) => goc(L.map(([d, y, r]) => [...P(d, y), r]))
    const [hx, hy] = P(w - 9, -45), [h2, y2] = P(w - 20, -45), day = 4 * S(g)
    return (day > 0.4 ? mien(q([[0, -112, 3], [w, -112, 8], [w, -20, 5], [0, -20, 3]]), pha(XE_CAO.dam, '#8f2318', do1), `transform="translate(${f(trong ? -day : -day)} 0)"`) : '') + `<path d="${q([[0, -112, 3], [w - 3, -112, 8], [w, -20, 5], [0, -20, 3]])}${q([[6, -105, 3], [6, -55, 3], [w - 7, -55, 3], [w - 9, -105, 6]])}" fill="${m}" fill-rule="evenodd"/>` + mien(q([[41, -58, 1], [25, -102, 1], [15, -102, 1], [31, -58, 1]]), M.trang, 'opacity=".32"') + vach(`M${f(hx)} ${f(hy)}L${f(h2)} ${f(y2)}`, trong ? '#a8703c' : M.trang, 4) + (a < 3 ? vach(`M${CUA_X[0]}-24V-106M${BL}-24V-106M${CUA_X[0]}-24H${BL}`, pha(XE_CAO.dam, '#8f2318', do1), 1.8) : '')
  }
  NHAN_VAT.xecao = vat('Xe con cao', 176, 122, outline([[-82, -16, 0.4], [-87, -40], [-83, -60, 0.6], [-76, -72, 0.6], [-68, -110, 0.7], [-52, -121, 0.8], [28, -121, 0.7], [44, -111, 0.7], [60, -66, 0.4], [80, -60, 0.7], [90, -44], [88, -18, 0.5], [78, -13, 0.4], [-74, -13, 0.4]]), { giua: 68, x: 8.5, y: -47, to: 1.45 }, () => [
    { lop: 'than', thu: 0, goc: [0, -84], ve: mien(goc([[-66, -62, 4], [-58, -110, 7], [-17, -112, 4], [-17, -62, 4]]), KINH) + mien(goc([[46, -104, 2], [56, -66, 3], [46, -66, 2]]), KINH) },
    { lop: 'than', thu: 1, goc: [0, -20], ve: hop(-86, -24, 90, -13, 4, XE_CAO.dam) + E(86, -44, 4.5, 7, '#f6d488') + E(-84.5, -48, 3.6, 7, '#b5402c') + cham(-52, -20, 23, XE_CAO.dam) + cham(62, -20, 22, XE_CAO.dam) },
    /* Lòng xe: ghế và vô lăng, thấy khi cửa mở và qua cửa kính. */
    { lop: 'than', thu: 1, goc: [18, -60], ve: hop(CUA_X[0], CUA_X[2], CUA_X[1], CUA_X[3], 4, '#4b5b66') + hop(-10, -96, 4, -30, 6, '#a8703c') + hop(-8, -40, 32, -22, 6, '#c08a55') },
    chayDuoc(2, [0, -20], (o) => banh(-52, -18, 18, o.lan) + banh(62, -18, 18, o.lan)),
  ], { mau: { mau: XE_CAO.mau } })
  DO_CANH.xe = { dat, mini, banh, CUA_B, laCua, cuaXe, quayBanh, cay }

  /** Chạy: người đổ về trước, tay vung ngược nhịp chân. u: quãng đường theo đơn vị của mực, k: mức 0…1. */
  const chay = (p, u, k, dai = 46) => { const a = (u / dai) * 2 * PI; p.rot += 8 * k; p.dy -= 7 * k * Math.abs(S(a)); p.nhinRot *= 1 - k; p.gx = tron(p.gx, 0.9, k); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 46 + 7 * S(a), -40 - s * S(a) * 17], k: 1, dai: 50 }, k) }
  /** Bụi chân: cụm tròn tan dần, sinh ra ở điểm sân (x, y) lúc t0. */
  const buiChan = (ta, t0, x, y, r = 20, mau = '#c9b893') => { const u = (ta - t0) / 0.6; return u <= 0 || u >= 1 ? '' : [0, 1, 2].map((i) => cham(f(x - (20 + i * 26) * u), f(y - 6 - (12 + i * 16) * u), f(r * (0.6 + 0.2 * i) * S(Math.min(1, u * 1.2 + 0.15) * PI)), mau)).join('') }

  /* ================= 行: đèn xanh, đi bộ qua vạch ================= */
  Object.assign(CANH, {
    行: {
      lon: 3.75, dat: 900, D: 8.9, XANH: 1.6, DI: [2, 6.1],
      vai: { xe: { ai: 'xetruoc', x: 430, y: 772, lon: 0.52, rieng: 1 }, den: { ai: 'denbo', x: 908, y: 640, lon: 0.62, rieng: 1 }, muc: { ai: 'muctinh', x: 186 } },
      dien: ['0.75 muc nhin den', '1.75 muc mat vui 0.7', '1.7 den nhin trai', '2.7 xe nhin muc', '1.2 xe nhin trai', '3.2 muc nhin ta', '4 muc nhin phai', '6.15 muc nhin ta', '6.35 muc mat vui 1.5', '6.3 xe mat vui 1.2', '6.35 den nhin muc', '6.6 den mat vui 1.2', '6.4 muc nhun', '7.9 muc nhin ta'],
      sua(the, ta, vai) {
        const m = vai.muc.m, p = the.muc, [a, b] = this.DI, u = kep((ta - a) / (b - a)), v = u < 0.06 ? u * u / 0.12 : u > 0.94 ? 0.94 - (1 - u) ** 2 / 0.12 : u - 0.03, X = tron(186, 684, v / 0.94), q = X - 186, dang = kep((ta - a) / 0.18) * kep((b - ta) / 0.18)
        datChan(vai, the, 'muc', X, 900, q, dang, 36); const w = (q / m.s / 36) * 2 * PI; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 42 + 8 * S(w), -20 - 9 * Math.abs(S(w + s * 0.6))], k: 0.9 }, dang); if (dang) p.gx = tron(p.gx, 0.7, dang * (ta > 3.2 && ta < 4 ? 0 : 1))
        // Xe chạy tới từ xa, phanh trước vạch, mắt nhìn theo người qua đường.
        const x = the.xe, M1 = vai.xe.m, z = 1 - (1 - kep((ta - 0.7) / 0.95)) ** 2.2; M1.y = tron(470, 772, z); x.hien = tron(0.32, 1, z) * nay((ta - 0.6) / 0.25) * (1 - muot((ta - 8.45) / 0.35)); nin(M1, x, ta, this.D); x.nhinRot = 0; x.q += 0.07 * rung(ta, 1.5, 17, 6); x.dy -= 0.8 * Math.abs(S(ta * 17)) * (ta > 1.6 ? 1 : 0); x.gx = ta > 1.9 && ta < 6.6 ? kep((X - 430) / 240, -1, 1) : x.gx; x.gy *= 0.4; x.dat = 0
        const d = the.den; nin(vai.den.m, d, ta, this.D); d.nhinRot = 0; d.hien = Math.min(nay((ta - 0.2) / 0.45), nay((8.75 - ta) / 0.35)); d.q += 0.05 * rung(ta, this.XANH, 18, 5); d.dat = 0
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), VX = 430, VY = 350, L = (X0, y) => VX + ((X0 - VX) * (y - VY)) / (900 - VY)
        const k4 = (a, b, y0, y1, m) => mien(`M${f(L(a, y0))} ${y0}L${f(L(b, y0))} ${y0}L${f(L(b, y1))} ${y1}L${f(L(a, y1))} ${y1}Z`, m), vachKe = Array.from({ length: 5 }, (_, i) => k4(286 + i * 63, 322 + i * 63, 806, 962, M.trang)).join('')
        const nen = mien('M-20 452H1044V1044H-20Z', '#d8ccb2') + k4(249, 611, 452, 1044, '#b8ab90') + k4(265, 595, 452, 1044, NHUA) + [470, 520, 590, 690].map((y, i) => k4(424, 436, y, y + 20 + i * 13, '#c9cdd0')).join('') + vachKe
        return (ta, the, { hien }) => { dat(x.vai.den.m, { xanh: len(ta, this.XANH, 0.12) }); s.innerHTML = mo(hien, nen) }
      },
    },
  })

  /* ================= 停: đèn đỏ, phanh kít ================= */
  /** Quãng đường chạy: đứng tới giây a, vào đà trong ka giây, giữ tốc độ v, phanh từ giây b trong kb giây. */
  const quang = (t, a, ka, v, b, kb) => { const T1 = Math.min(t, b) - a; let q = T1 <= 0 ? 0 : T1 < ka ? (v * T1 * T1) / (2 * ka) : v * (T1 - ka / 2); if (t > b) { const u = Math.min(t - b, kb); q += v * u - (v * u * u) / (2 * kb) } return q }
  CANH.停 = {
    lon: 4.75, dat: 872, D: 8.3, PH: 3.05, TR: 0.8,
    vai: { den: { ai: 'dengiaothong', x: 920, y: 800, lon: 0.56, rieng: 1 }, muc: { ai: 'muctinh', x: 300 } },
    dien: ['0.6 muc nhin phai', '3 muc mat hoang 1.05', '4.05 muc mat do 1.05', '5.35 muc nhin den', '6.2 muc nhin ta', '6.35 muc mat vui 1.2', '3.1 den mat gian 1.15', '1 den nhin muc', '5.4 den mat vui 1', '5.3 den nhin muc', '6.4 den nhin ta'],
    di: (t) => quang(t, 0.95, 0.35, 580, 3.05, 0.8), may: (t) => quang(t, 1.05, 0.5, 580, 2.5, 0.9),
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, P = this.di(ta), X = 300 - 128 * len(ta, 1, 0.9) + P - this.may(ta), PH = this.PH, HET = PH + this.TR, k = kep((ta - 0.95) / 0.25) * kep((PH - ta) / 0.12), tr = kep((ta - PH) / 0.14) * (1 - muot((ta - HET) / 0.1)), sau = Math.max(0, ta - HET); this.X = X
      datChan(vai, the, 'muc', X, 872, P, k, 50); chay(p, P / m.s, k, 50); nin(m, p, ta, this.D)
      // Phanh: ngả người ra sau, chân duỗi tới trước cày đất; đứng lại rồi thì đầu chúi tới, bật về, xong im phăng phắc.
      p.rot += -19 * tr + (sau ? 15 * Math.exp(-sau * 6.5) * S(sau * 15) : 0); p.q += 0.06 * tr + (sau ? 0.1 * Math.exp(-sau * 8) * C(sau * 22) * kep(sau / 0.04) : 0); p.dx += 0.6 * S(ta * 70) * tr; p.nhinRot = tr || (sau && sau < 1.2) ? 0 : p.nhinRot
      if (tr > 0.01) { p.chan = (i, c) => [tron(c[0], c[0] * 0.8 + 20 - 3 * S(i * 2), tr), tron(c[1], c[1] + 5 - i * 1.6, tr)]; p.gx = 0.9; p.tay.T = phaTay(p.tay.T, { c: [-50, -74 + 5 * S(ta * 30)], k: 0.8, dai: 56 }, tr); p.tay.P = phaTay(p.tay.P, { c: [55, -78 + 5 * S(ta * 30 + 2)], k: 0.6, dai: 56 }, tr) }
      if (sau && sau < 1.35) { const z = 1 - muot((sau - 0.95) / 0.4); p.nham = 0; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 37, -9], k: 0.35, dai: 40, nghi: false }, z) }
      const d = the.den, D1 = vai.den.m; D1.x = 920 + this.may(9) - this.may(ta); nin(D1, d, ta, this.D); d.nhinRot = 0; d.dat = 0; d.hien = D1.x < 1200 ? 1 - muot((ta - 8.0) / 0.2) : 0; d.q -= 0.05 * rung(ta, 2.98, 17, 5); d.gy = Math.max(d.gy, 0.3)
    },
    dung(x) {
      const s = x.el(x.sau, 'g'), g = x.el(x.sau, 'g'), t1 = x.el(x.truoc, 'g'), Y = 872
      return (ta, the, { hien }) => {
        const c = this.may(ta), cuoi = this.may(9) - c, PH = this.PH, HET = PH + this.TR, X = this.X, k = kep((ta - 1.05) / 0.3) * kep((PH - ta) / 0.2); let d = hop(-20, 792, 1044, 812, 0, '#b8ab90') + hop(-20, 810, 1044, 1044, 0, NHUA)
        for (let i = 0; i < 8; i++) d += hop(vong(i * 190 - c, 1520) - 200, 968, vong(i * 190 - c, 1520) - 100, 980, 4, '#c9cdd0')
        for (const [a, sz] of [[150, 0.95], [760, 0.8], [1330, 1.05], [2120, 0.72]]) { const cx = a - c; if (cx > -160 && cx < 1180) d = cay(cx, 796, sz) + d }
        d += mien(`M${f(790 + cuoi)} 812H${f(822 + cuoi)}L${f(846 + cuoi)} 1044H${f(810 + cuoi)}Z`, M.trang)
        s.innerHTML = mo(hien, d); dat(x.vai.den.m, { xanh: 1 - len(ta, 2.76, 0.08), vang: khoang(ta, 2.76, 3.02, 0.06), do: len(ta, 2.98, 0.06) * (0.86 + 0.14 * S(ta * 7)) })
        // Hai vệt phanh cày trên đường, bụi khét, mấy vạch "kít" ở gót.
        let v = ''; if (ta > PH) { const a = 300 - 128 * len(PH, 1, 0.9) + this.di(PH) - this.may(PH) - (c - this.may(PH)) + 52, b = X + 62; if (b > a) v += vach(`M${f(a)} ${Y - 6}H${f(b - 16)}`, NHUA_DAM, 17) + vach(`M${f(a + 26)} ${Y + 14}H${f(b)}`, NHUA_DAM, 17) }
        g.innerHTML = mo(hien, v)
        let b = ''; for (let i = 0; i < 9; i++) b += buiChan(ta, PH + 0.06 + i * 0.1, tron(X - 30, X, 0.5) - 10, Y + 6, 27, '#d9d2c4')
        for (let i = 0; i < 6; i++) { const t0 = 1.15 + i * 0.31; if (t0 < PH - 0.2) b += buiChan(ta, t0, X - 70 - (ta - t0) * 420, Y, 17) }
        const kit = kep((ta - PH - 0.03) / 0.08) * kep((HET + 0.12 - ta) / 0.15); if (kit > 0) b += vach([[-14, -44, 46], [-34, -10, 60], [-22, 22, 44]].map(([, dy, l], i) => { const r = 0.6 + 0.4 * Math.abs(S(ta * 24 + i)); return `M${f(X + 158)} ${Y - 40 + dy * 0.7}l${f(l * r)} ${f(dy * 0.55 * r)}` }).join(''), M.trang, 10, `opacity="${f(kit * 10) / 10}"`)
        t1.innerHTML = b + mo(k, vetGio(X - 420, 470, 280, 260, ta, 1, { n: 5, mau: M.trang }))
      }
    },
  }

  /* ================= 赶: chạy cho kịp chuyến xe ================= */
  /** Ổ bánh mì ngậm ngang miệng. banhmingam a: tới giây a thì nuốt chửng. */
  DO_THEM.banhmingam = (k, a = 99) => [{ lop: 'mat', thu: 1, theo: 1.1, goc: [0, -40], ve: '<g></g>', song: (g, t) => { const z = 1 - muot((t - a) / 0.35), r = 4 * S(t * 17) * (t < a - 1.6 ? 1 : 0.2); g.innerHTML = z < 0.02 ? '' : G(`translate(0 ${f(-39 + 2 * (1 - z))}) rotate(${f(r - 4)}) scale(${f(z * 100) / 100} ${f((0.5 + 0.5 * z) * 100) / 100})`, mien(outline([[-31, 0], [-26, -8], [-8, -10.5], [10, -10], [27, -7], [32, 1], [25, 7], [0, 8.5], [-25, 7.5]]), '#d88f42', vienGiay(2.4)) + vach('M-18-6L-13 1M-5-8L0 0M9-7.500L14 0', '#f4d9a0', 3.4)) } }]
  CANH.赶 = {
    lon: 4.6, dat: 868, D: 8.8, NHAY: 3.35, VAO: 3.62, KEP: 3.86, RUT: 4.75, LUI: 300,
    vai: { bus: { ai: 'xebuyt', x: 618 }, muc: { ai: 'muctinh', x: 192, y: 900, lon: 0.76, them: ['banhmingam 5.7', 'mohoi 1.1 3.5 ban', 'mieng -40:1.2 6.05 hau 7.05 cuoi 8.5 0', 'maHong 5.6 8.5'] } }, net: { bus: [7, 8, 9], muc: [0, 1, 2, 3, 4, 5, 6] },
    dien: ['0.6 muc nhin phai', '0.75 muc mat hoang 2.95', '0.9 bus nhin trai', '2.9 bus mat tron 0.8', '3.75 muc mat tron 1', '3.75 bus nhin phai', '4.85 muc nhin ta', '6 muc mat ngu 1.05', '7.1 muc mat vui 1.2', '4.9 bus nhin ta', '6.1 bus mat vui 1.4'],
    cua: (t) => 1 - 0.5 * muot((t - 2.4) / 1.1) - 0.36 * muot((t - 3.45) / 0.25) - 0.14 * muot((t - 3.7) / 0.14),
    sua(the, ta, vai) {
      const b = the.bus, B = vai.bus.m, p = the.muc, m = vai.muc.m, N = this.NHAY, V = this.VAO, lui = this.LUI * (1 - muot((ta - 1.1) / 2.1)), k = kep((ta - 0.95) / 0.25) * (ta < N ? 1 : 0); this.lui = lui
      B.x = 618 + lui; nin(B, b, ta, this.D); b.nhinRot = 0; b.gy *= 0.3; b.dat = 0; b.dy -= 0.35 * Math.abs(S(ta * 14)); b.q += 0.035 * rung(ta, this.KEP, 20, 6) + 0.03 * rung(ta, V + 0.1, 16, 6)
      const cua = B.raSan(b, [16, -13]), X0 = tron(192, 440, muot((ta - 1.6) / 1.75) * 0.6 + 0.4 * kep((ta - 1.6) / 1.75)), quangP = 640 * Math.max(0, ta - 1.0); this.kep = 0
      if (ta < N) { datChan(vai, the, 'muc', X0, 900, quangP, k, 48); chay(p, quangP / m.s, k, 48); p.rot += 3 * k; p.dy -= 9 * xung(ta, 0.75, 1.02) }
      else { // Nhảy: người mỏng lại lách qua khe, rồi đứng trong cửa.
        const u = kep((ta - N) / (V + 0.14 - N)), z = muot(u); m.x = tron(440, cua[0], z); m.y = tron(900, cua[1], z); p.dy -= 15 * S(u * PI); p.bong = S(u * PI); const lach = xung(ta, N, V + 0.35); p.q -= 0.24 * lach; p.rot += 16 * S(u * PI) * (1 - u) + 5 * rung(ta, V + 0.14, 20, 6); p.nhinRot *= 0.3; if (ta > V) p.dat = 0
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 17, -96], k: 0.4, dai: 60 }, lach)
        // Một chân kẹt lại ở khe cửa: giật giật hai cái rồi rút tuột vào.
        const ket = khoang(ta, this.KEP, this.RUT, 0.08), giat = Math.max(0, S((ta - 4.02) * 9.2)) * ket; this.kep = ket; this.giat = giat; p.rot += -5 * giat; p.dx += (3 - 3 * giat) * ket; p.dy -= 4 * xung(ta, this.RUT - 0.04, this.RUT + 0.28); if (ket) { p.gx = -0.3; p.gy = 0.95 }
        const tho = 0.5 - 0.5 * C(kep((ta - 5.95) / 1.2) * 2 * PI); p.q += -0.06 * xung(ta, 5.55, 6.05) + 0.09 * tho * (ta < 7.2 ? 1 : 0); if (ta > V) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 13, -30], k: 1.1, dai: 50, tr: 1 }, khoang(ta, 5.4, 7.5, 0.3))
      }
    },
    dung(x) {
      const s = x.el(x.sau, 'g'), c = khuat(x, ['muc'], 'M-60-60H1084V1084H-60Z'), g = x.el(x.truoc, 'g'), t1 = x.el(x.truoc, 'g'), B = x.vai.bus.m
      return (ta, the, { hien }) => {
        const b = the.bus, lui = this.lui, cua = this.cua(ta), h = kep(hien); dat(B, { cua, lan: 0, gx: ta < 3.7 ? -0.9 : 0.6, gy: 0.4 })
        s.innerHTML = mo(h, hop(-20, 800, 1044, 868, 0, NHUA) + hop(-20, 858, 1044, 1044, 0, '#b8ab90') + hop(-20, 868, 1044, 1044, 0, '#d8ccb2') + vach(Array.from({ length: 7 }, (_, i) => `M${f(vong(i * 210 + lui * 1.9, 1470) - 220)} 876l-36 160`).join(''), '#c5b897', 6))
        const trong = ta > this.VAO, P = (q) => B.raSan(b, q).map(f).join(' '); c.setAttribute('d', trong ? `M${P([-8, -108])}L${P([40, -108])}L${P([40, -12.500])}L${P([-8, -12.500])}Z` : 'M-60-60H1084V1084H-60Z')
        g.style.display = trong && h > 0.5 ? '' : 'none'
        if (trong) { theo(g, B, b, ta, this.D); let o = laCua(cua); const suong = khoang(ta, 6.3, 7.9, 0.4); if (suong > 0.01) o += `<g opacity="${f(suong * 75) / 100}">${E(16, -35, 10 * suong, 6 * suong, M.trang)}${cham(8, -33, f(4 * suong), M.trang)}${cham(24.5, -34, f(4.4 * suong), M.trang)}</g>`
          if (this.kep > 0.02) { const l = 1 - 0.55 * this.giat, w = S(ta * 26) * 5 * (1 - this.giat); o += `<path d="M16-20Q${f(16 - 16 * l)}-20 ${f(16 - 22 * l)} ${f(-11 + w * 0.4)}T${f(16 - 37 * l * this.kep)} ${f(-13 + w)}" fill="none" stroke="${GIAY}" stroke-width="10.500" stroke-linecap="round"/><path d="M16-20Q${f(16 - 16 * l)}-20 ${f(16 - 22 * l)} ${f(-11 + w * 0.4)}T${f(16 - 37 * l * this.kep)} ${f(-13 + w)}" fill="none" stroke="${M.muc}" stroke-width="7.500" stroke-linecap="round"/>` } g.innerHTML = o }
        let d = ''; for (let i = 0; i < 8; i++) { const t0 = 1.1 + i * 0.28; if (t0 < this.NHAY) d += buiChan(ta, t0, x.vai.muc.m.x - 60 - (ta - t0) * 200, 900, 20) } const k = kep((ta - 1.15) / 0.3) * kep((this.NHAY - ta) / 0.2); d += mo(k, vetGio(x.vai.muc.m.x - 330, 590, 220, 230, ta, 1, { n: 5 }))
        const [kx, ky] = B.raSan(b, [16, -60]); d += toe(kx, ky, (ta - this.KEP) / 0.32, { n: 8, r: 118, d: 74, w: 12 }); t1.innerHTML = d
      }
    },
  }

  /* ================= 驾: hai tay trên vô lăng ================= */
  const VL = { r: 62, w: 8.5, lon: 4.05, x: 512, y: 762 } // tâm vô lăng trên sân
  NHAN_VAT.volang = vat('Vô lăng', 2 * VL.r, 2 * VL.r, (() => { // vành và ba nan là một nét liền: mỗi ô trống nối ra ngoài bằng một đường xẻ không bề rộng
    const c = -VL.r, P = (r, g) => [C((g * PI) / 180) * r, c + S((g * PI) / 180) * r], ri = VL.r - 11, O = []; let d = ''
    const lo = [[-160, -20, 1], [28, 80, 2], [100, 152, 3]], o = []; for (let g = -180; g <= 180; g += 6) { o.push(P(VL.r, g)); for (const [a, b] of lo) { const m = (a + b) / 2; if (g <= m && g + 6 > m) { const n = Math.ceil((b - m) / 6), r1 = 22, V = []; o.push(P(VL.r, m)); for (let i = 0; i <= n; i++) V.push(P(ri, tron(m, a, i / n))); const g0 = a < 0 ? -172 : a + 6, g1 = a < 0 ? -8 : b - 6; for (let i = 0; i <= 6; i++) V.push(P(r1, tron(g0, g1, i / 6))); for (let i = 0; i <= n; i++) V.push(P(ri, tron(b, m, i / n))); o.push(...V, P(VL.r, m)) } } }
    return 'M' + o.map((q) => q.map(f).join(' ')).join('L') + 'Z' })(), { x: 8, y: -VL.r - 1, to: 1.35 }, () => [
    { lop: 'than', thu: 0, goc: [0, -VL.r], ve: `<circle cx="0" cy="${-VL.r}" r="${VL.r - 5.5}" fill="none" stroke="#8a5a3a" stroke-width="11"/><circle cx="0" cy="${-VL.r}" r="${VL.r - 3}" fill="none" stroke="#a8703c" stroke-width="2.200"/>` + cham(0, -VL.r, 20, '#6b4028') + vach(`M-8 ${-VL.r + 9}Q0 ${-VL.r + 13} 8 ${-VL.r + 9}`, '#a8703c', 2.4) }], { mau: { mau: '#8a5a3a' } })
  CANH.驾 = {
    lon: VL.lon, dat: 1024, D: 8.6, vai: { vl: { ai: 'volang', x: VL.x, y: VL.y + VL.r * VL.lon } },
    dien: ['1.2 vl nhin trai', '2.75 vl nhin phai', '4.45 vl nhin trai', '5.9 vl nhin ta', '6.2 vl mat vui 1.4'],
    /** Góc vô lăng: xoay trái, xoay phải, trái, rồi trả thẳng. */
    lai: (t) => { const K = [[1.05, 0], [1.95, -58], [2.45, -58], [3.6, 62], [4.1, 62], [5.1, -44], [5.4, -44], [6.2, 0]]; if (t <= K[0][0]) return 0; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return tron(K[i - 1][1], K[i][1], muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return 3 * S((t - 6.2) * 3) * kep((8 - t) / 0.4) },
    sua(the, ta, vai) { const p = the.vl; nin(vai.vl.m, p, ta, this.D); p.nhinRot = 0; p.dat = 0; p.xoay = this.lai(ta) },
    dung(x) {
      const nen = x.el(x.sau, 'g'), sau = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), id = maId('kl'), nh = nhapDo(1.15, 6.4), CH = 372, DAY = 640
      // Độ cong của con đường đi trễ sau tay lái một nhịp; hướng xe là tổng dồn của tay lái, tính sẵn cho cả màn.
      const TB = [0]; for (let i = 1; i <= 90; i++) TB.push(TB[i - 1] + this.lai(i / 10) * 0.1); const huong = (t) => { const u = kep(t, 0, 8.9) * 10, i = Math.floor(u); return tron(TB[i], TB[i + 1] ?? TB[i], u - i) }
      const KHUNG = 'M112 96Q512 58 912 96Q942 100 952 132L1006 600Q512 540 18 600L72 132Q82 100 112 96Z'
      return (ta, the, { hien }) => {
        const h = kep(hien), a = this.lai(ta), cong = this.lai(ta - 0.12) / 62, H = huong(ta), q = ta * 1.15; let d = ''
        const P = (z) => { const k = 1 / (1 + z * 5.2), y = CH + (DAY - CH) * k; return { y, w: 330 * k, x: 512 + cong * 330 * z ** 1.7 - H * 0.0 - cong * 60 * k, k } }
        const A = [], B = [], A1 = [], B1 = []; for (let i = 0; i <= 22; i++) { const p = P(i / 22 * 2.2); A.push([p.x - p.w, p.y]); B.unshift([p.x + p.w, p.y]); A1.push([p.x - p.w * 1.12, p.y]); B1.unshift([p.x + p.w * 1.12, p.y]) } const da = (...L) => 'M' + L.flat().map((v) => v.map(f).join(' ')).join('L') + 'Z'
        const nui = (x0, w, c, m) => { const X = vong(x0 - H * 3.2, 1500) - 240; return mien(`M${f(X - w)} ${CH + 14}Q${f(X - w * 0.4)} ${CH - c} ${f(X)} ${CH - c}T${f(X + w)} ${CH + 14}Z`, m) }
        d += hop(-20, 40, 1044, 700, 0, '#a9d0e4') + DO_CANH.dam(vong(300 - H * 2.4, 1400) - 180, 208, 0.82) + DO_CANH.dam(vong(980 - H * 2.4, 1400) - 180, 252, 0.6) + nui(200, 260, 92, '#9dbb9b') + nui(760, 320, 70, '#8fb08d') + nui(1230, 240, 104, '#9dbb9b') + hop(-20, CH + 4, 1044, 700, 0, '#a5bd8f') + mien(da(A1, B1), '#e6dcc4') + mien(da(A, B), NHUA)
        for (let i = 0; i < 8; i++) { const z = vong(i * 0.275 - q * 0.42, 2.2), p = P(z), r = P(z + 0.11 * (0.4 + z)); d += mien(`M${f(p.x - p.w * 0.035)} ${f(p.y)}L${f(p.x + p.w * 0.035)} ${f(p.y)}L${f(r.x + r.w * 0.035)} ${f(r.y)}L${f(r.x - r.w * 0.035)} ${f(r.y)}Z`, M.trang) }
        const C1 = Array.from({ length: 8 }, (_, i) => ({ z: vong(i * 0.275 + 0.1 - q * 0.42, 2.2), s: i % 2 ? 1 : -1 })).sort((a, b) => b.z - a.z); for (const { z, s } of C1) { const p = P(z); d += mo(kep((2.2 - z) / 0.25), cay(p.x + s * p.w * 1.62, p.y + 4, p.k * 1.15 + 0.02, s > 0 ? '#6f9a56' : '#7fa865')) }
        // Kính chắn gió, trụ xe, gương chiếu hậu có đôi mắt của người lái, bảng đồng hồ.
        const nhay1 = ta > 6.25 && ta < 7.7, gx = kep(a / 55, -1, 1) * 17, chop1 = [1.0, 2.55, 4.2, 5.75].some((t) => ta > t && ta < t + 0.13) ? 0.12 : 1, mat = [-1, 1].map((s) => (nhay1 ? vach(`M${512 + s * 33 - 13} 122Q${512 + s * 33} 104 ${512 + s * 33 + 13} 122`, M.trang, 7) : E(512 + s * 33 + gx, 117, 11.5, 11.5 * chop1, M.trang))).join('')
        const kim = (X, g) => cham(X, 666, 50, '#2f3d47') + cham(X, 666, 42, '#f3ead6') + vach(`M${X} 666L${f(X + C((g * PI) / 180) * 31)} ${f(666 + S((g * PI) / 180) * 31)}`, M.muc, 6) + cham(X, 666, 6, M.muc)
        nen.innerHTML = mo(h, `<clipPath id="${id}"><path d="${KHUNG}"/></clipPath><path d="M-20-20H1044V1044H-20Z" fill="#5d7682"/><path d="${KHUNG}" fill="#a9d0e4" stroke="#3f535e" stroke-width="26" stroke-linejoin="round"/><g clip-path="url(#${id})">${d}</g>` + mien('M-20 640Q512 540 1044 640V1044H-20Z', '#4b616c') + mien('M-20 640Q512 540 1044 640V668Q512 568-20 668Z', '#6d8894') + kim(424, -210 + 8 * S(ta * 5)) + kim(600, -60 + 6 * S(ta * 3)) + hop(806, 706, 956, 772, 12, '#2f3d47') + vach('M828 728H934M828 750H906', '#8fb0bd', 7) + vach('M512 40V84', '#3f535e', 16) + hop(396, 76, 628, 158, 30, '#2f3d47') + hop(406, 86, 618, 148, 22, M.muc) + mat)
        // Hai tua quấn quanh vành, đi theo góc vô lăng.
        const c = [VL.x, VL.y], R = (VL.r - 5.5) * VL.lon, k = nh(ta), mau = k > 0.01 ? pha(M.muc, M.son, k) : M.muc, vao = 1 - muot((ta - 0.3) / 0.5) * (1 - muot((ta - 8.05) / 0.35)); let s1 = '', t1 = ''
        for (const s of [-1, 1]) { const g = ((s < 0 ? 197 : -17) + a) * (PI / 180), X = c[0] + C(g) * R + s * 330 * vao, Y = c[1] + S(g) * R + 330 * vao, t = tayTo([512 + s * 452, 1100], [X, Y], { hinh: 'quan', r: 25, day: [132, 78], cong: s * 0.16, mau }); s1 += t.sau; t1 += t.truoc }
        sau.innerHTML = h > 0.05 ? s1 : ''; tr.innerHTML = h > 0.05 ? t1 : ''
      }
    },
  }

  /* ================= 开: mở cửa xe, ngồi vào, nổ máy ================= */
  CANH.开 = {
    lon: 4.5, dat: 852, D: 9.6, MO: 2.15, LEN: 3.2, DONG: 4.05, NO: 4.85, DI: 5.7, XE: 590,
    vai: { xe: { ai: 'xecao', x: 590 }, muc: { ai: 'muctinh', x: 192, y: 904, lon: 0.76 } }, net: { xe: [0, 1], muc: [2, 3] },
    dien: ['0.7 muc nhin xe', '0.9 xe nhin trai', '2.1 muc nhin phai', '2.35 xe mat vui 0.8', '3.75 muc nhin phai', '4.2 muc nhin ta', '4.3 muc mat vui 0.6', '4.8 xe mat tron 0.6', '4.85 muc nhin phai', '5.5 xe nhin phai', '6.6 xe mat vui 1.3', '6.9 muc nhin ta', '7 muc mat vui 1.2', '8.3 muc nhin phai'],
    goc(t) { return 118 * nay((t - this.MO) / 0.62) * (1 - muot((t - this.DONG + 0.3) / 0.3)) },
    may(t) { const u = Math.max(0, t - this.DI); return u < 0.9 ? 300 * u * u : 243 + 540 * (u - 0.9) },
    sua(the, ta, vai) {
      const X = vai.xe.m, x = the.xe, p = the.muc, m = vai.muc.m, D = this.D, no1 = khoang(ta, this.NO, 9.3, 0.15), di = kep((ta - this.DI) / 0.5) * kep((9.3 - ta) / 0.4), L = this.LEN; nin(X, x, ta, D); x.nhinRot = 0; x.dat = 0
      x.q += 0.035 * rung(ta, this.DONG, 22, 6) - 0.02 * rung(ta, L + 0.4, 14, 5); x.dy -= 0.5 * Math.abs(S(ta * 23)) * no1 + 2.2 * Math.abs(S((ta - this.NO) * 13)) * xung(ta, this.NO, this.NO + 0.5); x.rot += -2.4 * xung(ta, this.DI, this.DI + 0.7) + 0.5 * S(ta * 9) * di; x.gy *= 0.4
      // Đi tới cửa, nắm tay cửa, kéo ra, nhún người nhảy vào ghế.
      const ngoi = X.raSan(x, [17, -36]), den = 418, u = kep((ta - 0.95) / 1.05), v = u * u * (3 - 2 * u) * 0.5 + u * 0.5, X0 = tron(192, den, v), dang = kep((ta - 0.95) / 0.15) * kep((2 - ta) / 0.15), z = kep((ta - L) / 0.5), w = muot(z); this.trong = ta > L + 0.36
      datChan(vai, the, 'muc', X0, 904, X0 - 192, dang, 32); if (dang) p.gx = 0.8
      if (z > 0) { m.x = tron(den, ngoi[0], w); m.y = tron(904, ngoi[1], w); p.dy -= 17 * S(z * PI); p.bong = S(z * PI) * (z < 1 ? 1 : 0); p.hien = 1 - 0.1 * w; m.gVien.style.display = this.trong ? 'none' : ''; p.q += 0.09 * w - 0.12 * S(z * PI) + 0.07 * rung(ta, L + 0.5, 18, 6); p.dat = 1 - w; p.rot += x.rot * w } else { m.gVien.style.display = ''; p.q += 0.09 * xung(ta, L - 0.28, L + 0.06) }
      const keo = khoang(ta, 1.9, this.MO + 0.75, 0.2), g = (this.goc(ta) * PI) / 180, d = 47, nam = X.raSan(x, [BL - d * C(Math.min(g, 1.9)), -50 + 5 * S(g)]); if (keo > 0) { p.rot -= 7 * xung(ta, this.MO - 0.1, this.MO + 0.6); const xa = Math.min(1, Math.hypot(nam[0] - m.x, nam[1] - m.y) / (92 * m.s)); tayToi(vai, the, 'muc', 'P', g < 0.9 ? nam : X.raSan(x, [BL - d * C(0.9), -50 + 5 * S(0.9)]), keo * xa, { tr: 1, k: 0.5 }) }
      if (this.trong) { const k = muot((ta - L - 0.5) / 0.3), y = 1.5 * S(ta * 7) * di; p.tay.P = phaTay(p.tay.P, { c: [27, -43 - y], k: 0.8, dai: 40 }, k); p.tay.T = phaTay(p.tay.T, { c: [20, -38 + y], k: 1, dai: 46 }, k); p.nhinRot *= 0.4 }
    },
    dung(x) {
      const s = x.el(x.sau, 'g'), c = khuat(x, ['muc'], 'M-60-60H1084V1084H-60Z'), kh = x.vai.muc.m.g.parentNode, cua = x.el(null, 'g'), t1 = x.el(x.truoc, 'g'), X = x.vai.xe.m, nh = nhapDo(this.MO - 0.2, this.DONG - 0.3); kh.after(cua)
      return (ta, the, { hien }) => {
        const h = kep(hien), q = this.may(ta), a = this.goc(ta), b = the.xe, P = (v) => X.raSan(b, v).map(f).join(' '); dat(X, { lan: quayBanh(q, 18, X) })
        let d = hop(-20, 808, 1044, 824, 0, '#b8ab90') + hop(-20, 822, 1044, 1044, 0, NHUA); for (let i = 0; i < 7; i++) { const u = vong(i * 220 - q, 1540) - 250; d += hop(u, 972, u + 120, 984, 4, '#c9cdd0') }
        for (const [cx, sz] of [[96, 1.45], [1240, 1.2], [1760, 1.5], [2360, 1.3]]) { const u = cx - q; if (u > -190 && u < 1210) d = cay(u, 812, sz) + d } s.innerHTML = mo(h, d)
        // Cửa nằm sau con mực khi mực đứng ngoài, nằm trước khi mực đã ngồi vào.
        if (this.trong ? cua.previousSibling !== kh : cua.nextSibling !== kh) (this.trong ? kh.after(cua) : kh.before(cua)); c.setAttribute('d', this.trong ? `M${P([-10, -112])}L${P([58, -112])}L${P([58, -20])}L${P([-10, -20])}Z` : 'M-60-60H1084V1084H-60Z')
        cua.style.display = h > 0.4 ? '' : 'none'; theo(cua, X, b, ta, this.D); cua.innerHTML = (this.trong ? vach('M37-52L44-74', M.muc, 4.5) : '') + cuaXe(a, muot((nh(ta) - 0.3) / 0.35))
        const [kx, ky] = X.raSan(b, [-92, -16]); let o = ''; for (let i = 0; i < 14; i++) { const t0 = this.NO + i * 0.3, u = (ta - t0) / 0.9; if (t0 < 9 && u > 0 && u < 1) { const l = 1 - (1 - u) ** 2; o += cham(f(kx + 20 - (70 + (ta > this.DI ? 110 : 0)) * l), f(ky - 46 * l), f((i < 3 ? 30 : 19) * (0.4 + l * 0.8) * kep((1 - u) / 0.4)), '#cfc5b2') } }
        const [ex, ey] = X.raSan(b, [90, -44]), den = khoang(ta, this.NO + 0.15, 9.2, 0.1); if (den > 0.01) o += mien(`M${f(ex)} ${f(ey - 20)}L${f(ex + 150)} ${f(ey - 58)}V${f(ey + 74)}L${f(ex)} ${f(ey + 20)}Z`, '#fbe6a6', `opacity="${f(den * 55) / 100}"`)
        const [bx, by] = X.raSan(b, [-10, -62]); o += toe(bx, by, (ta - this.DONG) / 0.3, { n: 5, r: 26, d: 62, w: 11, g0: 120, g1: 240 }); t1.innerHTML = o
      }
    },
  }

  /* ---------- Xe mui trần: người lái là một vai đứng TRƯỚC xe trong danh sách vai, xe che phần chân ---------- */
  NHAN_VAT.xemui = vat('Xe mui trần', 180, 60, outline([[-80, -14, 0.4], [-89, -34], [-85, -54, 0.6], [-64, -60], [-38, -57, 0.6], [-30, -52, 0.4], [36, -52, 0.4], [44, -59, 0.6], [70, -57], [87, -46, 0.8], [91, -34], [87, -15, 0.5], [-74, -13, 0.4]]), { giua: 66, x: 8.5, y: -47, to: 1.45 }, () => [
    { lop: 'sau', thu: 0, goc: [46, -58], ve: mien('M53-56L39-95L43-97L60-56Z', KINH, 'opacity=".8"') + vach('M54-56L40-96', '#8d999c', 4.4) + vach('M39-52L32-60', THEP, 4) + `<ellipse cx="31" cy="-64" rx="3.600" ry="12.500" transform="rotate(-24 31 -64)" fill="none" stroke="#5c3a20" stroke-width="4"/>` },
    { lop: 'than', thu: 0, goc: [0, -20], ve: hop(-88, -23, 90, -12, 4, '#a94f22') + vach('M-28-48V-24H32V-48', '#a94f22', 2) + vach('M-22-43H-10', M.trang, 4) + E(87, -40, 4, 6.5, '#f6d488') + E(-86, -44, 3.4, 6, '#8f2318') + cham(-54, -19, 22, '#a94f22') + cham(60, -19, 22, '#a94f22') + vach('M-34-54.500H37', '#a8703c', 5) },
    chayDuoc(1, [0, -18], (o) => banh(-54, -18, 18, o.lan) + banh(60, -18, 18, o.lan)),
  ], { mau: { mau: M.cam } })
  const GHE_MUI = hop(-26, -88, -13, -40, 6, '#a8703c') + hop(-27, -100, -14, -84, 5, '#c08a55')
  /** Đặt vai muc ngồi vào xe mui trần; camLai: hai tay lên vô lăng. */
  const ngoiMui = (the, vai, cao = 0) => { const [X, Y] = vai.xe.m.raSan(the.xe, [-1, -23 - cao]), m = vai.muc.m, p = the.muc; m.x = X; m.y = Y; p.rot += the.xe.rot; p.dat = 0; p.nhinRot *= 0.4 }
  const camLai = (the, vai, k = 1, lac = 0) => { for (const [t, y] of [['T', -56], ['P', -70]]) tayToi(vai, the, 'muc', t, vai.xe.m.raSan(the.xe, [27 + (y + 62) * 0.3, y + lac]), k, { k: 0.8 }) }
  const cotDen = (x, y, s) => G(`translate(${f(x)} ${f(y)}) scale(${s})`, hop(-16, -14, 16, 0, 4, '#48615f') + vach('M0-6V-300Q0-336 40-336H58', '#48615f', 12) + mien(goc([[44, -342, 4], [92, -342, 8], [86, -326, 4], [44, -326, 4]]), '#48615f') + hop(52, -327, 84, -319, 3, '#f7dc8c'))

  /* ================= 乘: lên xe buýt, nắm tay vịn ================= */
  const LB = 5.2, XB = 418, YB = 862
  CANH.乘 = {
    lon: LB, dat: YB, D: 9.8, LEN: 2, DI: 3.5,
    vai: { k1: { ai: 'muctinh', x: 0, rieng: 1, lon: 0.6, them: ['aomau nghe'] }, k2: { ai: 'muctinh', x: 0, rieng: 1, lon: 0.55, them: ['aomau hong'] }, tai: { ai: 'muctinh', x: 0, rieng: 1, lon: 0.56, them: ['aomau lam'] }, muc: { ai: 'muctinh', x: 250, y: 944, lon: 0.72 } },
    dien: ['0.6 muc nhin phai', '1.2 k1 nhin phai', '1.8 tai nhin trai', '3 tai nhin phai', '3.4 muc nhin ta', '4.1 muc mat vui 1.2', '3.2 k1 nhin ta', '0.5 k2 mat ngu 9', '5.95 muc mat tron 0.7', '5.95 k1 mat tron 0.6', '7 muc nhin phai', '7.9 muc nhin ta', '8 muc mat vui 1.2', '8.1 k1 mat vui 1.1'],
    may(t) { const u = kep(t - this.DI, 0, 9); return u < 1.2 ? 230 * u * u : 331 + 552 * (u - 1.2) },
    lac(t) { const u = t - this.DI; return u < 0 ? 0 : -11 * xung(u, 0, 1) + 9 * S((u - 1) * 2.7) * muot((u - 0.9) / 0.5) * muot((9.3 - t) / 0.4) },
    sua(the, ta, vai) {
      const hh = nay((ta - 0.3) / 0.45) * (1 - muot((ta - 9.4) / 0.3)), oga = xung(ta, 5.95, 6.25), di = kep((ta - this.DI) / 0.4) * kep((9.4 - ta) / 0.3), nx = 0.6 * Math.abs(S(ta * 11)) * di + 5 * oga; this.nx = nx; this.hh = hh
      const san = (X) => [XB + X * LB, YB - (25 + nx * 0.5) * LB], L = this.lac(ta)
      for (const [k, X, tre, g] of [['k1', -84, 0, 1], ['k2', -59, 0.06, 1.15]]) { const p = the[k], m = vai[k].m; [m.x, m.y] = san(X); p.hien = hh; p.dat = 0; p.nhinRot *= 0.3; p.rot += this.lac(ta - tre) * g; p.dy -= 4 * oga; if (k !== 'k2') tayToi(vai, the, k, 'P', this.vong(X + 17, ta), hh, { k: 0.3, dai: 60 }) }
      const t = the.tai, T = vai.tai.m; [T.x, T.y] = san(76); T.y += 26; t.hien = hh; t.dat = 0; t.nhinRot = 0; t.rot += L * 0.4 + 3; if (ta > 3) t.gx = 0.9; for (const [k, y] of [['T', -56], ['P', -62]]) tayToi(vai, the, 'tai', k, [XB + 91 * LB, YB + (y + 2 * S(ta * 3)) * LB], hh, { k: 0.7 })
      // Mực: đi tới cửa, bước lên sàn xe, vào giữa xe nắm vòng tay vịn.
      const p = the.muc, m = vai.muc.m, C0 = 250, C1 = XB + 34 * LB, q1 = tron(C0, C1, muot((ta - 0.95) / 1) * 0.6 + 0.4 * kep((ta - 0.95) / 1)), u = kep((ta - this.LEN) / 0.45), v = kep((ta - 2.55) / 0.65), [sx, sy] = san(34), vao = san(-23); this.trong = ta > this.LEN + 0.25
      if (u <= 0) datChan(vai, the, 'muc', q1, 944, q1 - C0, kep((ta - 0.95) / 0.12) * kep((1.97 - ta) / 0.12), 32)
      else { const X = tron(sx, vao[0], muot(v)); datChan(vai, the, 'muc', X, tron(944, sy, muot(u)), X - sx, kep(v / 0.2) * kep((1 - v) / 0.2), 30); p.dy -= 14 * S(u * PI); p.bong = S(u * PI); p.dat = 0; p.q += 0.06 * rung(ta, this.LEN + 0.45, 18, 6) }
      const nam = len(ta, 3.0, 0.3) * (1 - len(ta, 9.45, 0.25)); if (ta > 3) { p.nhinRot *= 0.3; p.rot += L * 1.25; p.dy -= 5 * oga; p.q += 0.05 * rung(ta, 6.2, 17, 6) } tayToi(vai, the, 'muc', 'P', this.vong(1, ta), nam, { k: 0.3, dai: 62 }); if (nam > 0) p.tay.T = phaTay(p.tay.T, { c: [-46 - L * 0.5, -22 - Math.abs(L) * 0.6], k: 0.9 }, nam)
    },
    /** Vòng tay vịn treo ở x (đơn vị của xe), đong đưa ngược chiều nghiêng. */
    vong(X, ta) { const g = (-this.lac(ta - 0.1) * 1.5 * PI) / 180, l = 17; return [XB + (X - S(g) * l) * LB, YB + (-107 - this.nx * 0.5 + C(g) * l) * LB] },
    dung(x) {
      const s = x.el(x.sau, 'g'), vo = x.el(x.truoc, 'g'), g0 = x.vai.muc.m.g, cu = document.createComment(''), id = maId('cb'); g0.before(cu); const ng = x.el(x.truoc, 'g')
      const treo = [-67, -33, 1], CS = [[-190, -128], [-122, -76], [-70, -24], [-18, 52]]
      return (ta, the, { hien }) => {
        const h = this.hh, q = this.may(ta), n = this.nx * 0.5, xe = `translate(${XB} ${f(YB - n * LB)}) scale(${LB})`; if (this.trong) { if (g0.previousSibling !== cu) cu.after(g0) } else if (g0.parentNode !== ng) ng.append(g0)
        let nen = hop(-20, 838, 1044, 1044, 0, NHUA); for (let i = 0; i < 7; i++) { const u = vong(i * 230 - q, 1610) - 260; nen += hop(u, 984, u + 124, 996, 4, '#c9cdd0') }
        let ngoai = hop(-20, 200, 1044, 800, 0, '#bfdce8') + hop(-20, 560, 1044, 800, 0, '#a5bd8f'); for (let i = 0; i < 5; i++) { const u = vong(i * 330 + 60 - q, 1650) - 250; ngoai += cay(u, 640, 0.95 + 0.15 * (i % 2), i % 2 ? '#6f9a56' : '#7fa865') }
        const o = CS.map(([a, b]) => `M${XB + a * LB} ${YB - 100 * LB}H${XB + b * LB}V${YB - 52 * LB}H${XB + a * LB}Z`).join('')
        s.innerHTML = mo(hien, nen) + mo(h, G(xe, hop(-210, -118, 104, -14, 4, '#f0dfb8') + hop(-210, -46, 104, -24, 0, '#e0c997')) + `<clipPath id="${id}"><path d="${o}"/></clipPath><g clip-path="url(#${id})">${ngoai}</g>` + G(xe, CS.map(([a, b]) => `<rect x="${a}" y="-100" width="${b - a}" height="48" rx="4" fill="none" stroke="#c9b284" stroke-width="3"/>`).join('') + hop(56, -62, 66, -26, 4, '#a8703c') + hop(56, -34, 84, -26, 4, '#a8703c') + vach('M-210-107H50', '#c98a22', 3)))
        const day = treo.map((X) => { const [a, b] = this.vong(X, ta), a0 = XB + X * LB, b0 = YB + (-107 - n) * LB; return vach(`M${f(a0)} ${f(b0)}L${f(a)} ${f(b)}`, '#8a5a3a', 9) + `<circle cx="${f(a)}" cy="${f(b + 12)}" r="19" fill="none" stroke="${M.trang}" stroke-width="9"/>` }).join('')
        const cua = 1 - len(ta, 2.75, 0.35), lan = quayBanh(q, 15, { s: LB })
        vo.innerHTML = mo(h, day + G(xe, `<g transform="translate(18 0)">${laCua(cua)}</g>` + mien('M-215-126H92Q102-126 105-114L107-108H-215Z', M.ngoc) + mien(goc([[95, -110, 2], [104, -110, 3], [113, -62, 8], [113, -13, 8], [-215, -13, 0], [-215, -25, 0], [97, -25, 2], [105, -58, 4]]), M.ngoc) + mien('M96-108L104-108L111-60L104-58Z', KINH, 'opacity=".75"') + hop(-215, -18, 112, -12, 0, '#2b655e') + vach('M-215-24.500H98', M.kem, 2.4) + `<ellipse cx="93" cy="-60" rx="3" ry="11" transform="rotate(-18 93 -60)" fill="none" stroke="#5c3a20" stroke-width="3.600"/>` + E(111, -34, 3, 6, '#f6d488') + [-78, 76].map((X) => mien(`M${X - 20}-12V-15A20 20 0 0 1 ${X + 20}-15V-12Z`, '#2b655e') + `<g transform="translate(0 ${f(n * 0.8)})">${banh(X, -14, 15, lan)}</g>`).join('')))
      }
    },
  }

  /* ================= 等: chờ mãi ở trạm xe ================= */
  /** Biển trạm xe buýt có đồng hồ. tt: { gio: góc kim dài }. */
  NHAN_VAT.bientram = vat('Biển trạm xe buýt', 84, 240, goc([[-24, 0, 3], [-22, -8, 4], [-5.5, -10, 2], [-5.5, -112, 2], [-40, -112, 9], [-40, -184, 9], [-9, -184, 2], [-27, -197, 14], [-29, -222, 16], [-14, -240, 14], [14, -240, 14], [29, -222, 16], [27, -197, 14], [9, -184, 2], [40, -184, 9], [40, -112, 9], [5.5, -112, 2], [5.5, -10, 2], [22, -8, 4], [24, 0, 3]]), { x: 13, y: -168, to: 1.7 }, () => [
    { lop: 'than', thu: 0, goc: [0, -136], ve: hop(-24, -152, 24, -124, 6, M.trang) + hop(-18, -147, 6, -138, 2, M.cham) + hop(10, -147, 19, -138, 2, M.cham) + cham(-13, -123, 5, M.trang) + cham(13, -123, 5, M.trang) },
    { lop: 'than', thu: 0, goc: [0, -212], ve: cham(0, -212, 21.5, M.trang) + [0, 90, 180, 270].map((g) => vach('M0-230V-227', M.cham, 3, `transform="rotate(${g} 0 -212)"`)).join('') },
    chayDuoc(1, [0, -212], (o) => vach('M0-212V-221', M.muc, 4, `transform="rotate(${f((o.gio ?? 0) / 12 + 60)} 0 -212)"`) + vach('M0-212V-227', M.muc, 2.8, `transform="rotate(${f(o.gio ?? 0)} 0 -212)"`) + cham(0, -212, 2.6, M.muc)),
  ], { mau: { mau: M.cham } })
  const LA_MAU = ['#d0703a', '#dda033', '#b5652f', '#8f9a45', '#c98a22'], laNho = (x, y, g, s, m) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${s})">${mien('M-26 0C-16-17 10-17 27 0C10 17-16 17-26 0Z', m)}${vach('M-34 0H17', '#7d4f28', 3)}</g>`
  /** Lá đậu trên đầu: [x, y riêng của mực, góc, giờ đậu]; LA_DAT là lá rơi xuống đất. */
  const LA_DAU = [[-3, -124, 8], [-17, -115, -38], [13, -117, 34], [-27, -103, -58], [25, -105, 52], [-8, -128, -20], [6, -129, 24], [-19, -122, -30], [18, -122, 40], [0, -134, -6], [-12, -133, -34], [11, -134, 30], [-31, -95, -70], [31, -96, 66], [-4, -140, 14], [5, -143, -18]].map((q, i) => [...q, 1.5 + i * 0.3])
  const LA_DAT = [[120, 930, 12], [262, 962, -20], [560, 950, 30], [690, 968, -8], [900, 936, 18], [420, 975, 5], [820, 980, -26], [190, 985, 40]].map((q, i) => [...q, 1.7 + i * 0.62])
  CANH.等 = {
    lon: 4.75, dat: 890, D: 9.8,
    vai: { tram: { ai: 'bientram', x: 826, y: 872, lon: 0.6, rieng: 1 }, muc: { ai: 'muctinh', x: 400, them: ['mieng -39:1.15 6.9 hau 7.7 meo 9.2 0'] } },
    dien: ['0.7 muc nhin trai', '1.35 muc nhin tram', '2 muc nhin trai', '2.75 muc nhin tram', '3.1 muc mat lo 2', '3.4 muc nhin ta', '5.1 muc mat ngu 1.35', '6.45 muc mat tron 0.45', '6.4 muc nhin trai', '6.9 muc mat ngu 0.8', '7.7 muc mat buon 1.6', '7.6 muc nhin ta', '1 tram nhin muc', '3 tram nhin trai', '4.2 tram nhin ta', '4.4 tram mat lo 1.3', '5.7 tram mat ngu 3.6'],
    sua(the, ta, vai) {
      const p = the.muc, t = the.tram; nin(vai.tram.m, t, ta, this.D); t.nhinRot = 0; t.dat = 0; t.hien = nay((ta - 0.2) / 0.45) * (1 - muot((ta - 9.45) / 0.3))
      // Nhịp chân sốt ruột, giơ tay xem giờ, rồi mỏi dần, gật gù, giật mình ngó đường, thở dài.
      const nhip = khoang(ta, 1, 3, 0.2), gu = khoang(ta, 5, 6.4, 0.3), tho1 = xung(ta, 6.9, 7.8); if (nhip) p.chan = (i, c) => (i === 4 ? [c[0] + 3, c[1] - 6 * Math.max(0, S(ta * 13)) * nhip] : c)
      const xem = khoang(ta, 1.25, 2, 0.22) + khoang(ta, 2.65, 3.3, 0.22); p.tay.P = phaTay(p.tay.P, { c: [58, -70], k: 0.6, dai: 54 }, xem); p.q += 0.07 * len(ta, 3, 1.2) + 0.035 * gu * S(ta * 3.3) - 0.05 * xung(ta, 6.4, 6.75) - 0.05 * tho1 + 0.05 * len(ta, 7.5, 0.4) * (1 - len(ta, 9.2, 0.4)); p.rot += 5 * gu * S(ta * 1.65); p.nhinRot *= 0.6
    },
    dung(x) {
      const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m, T = [662, 612]
      const NEO = [[770, 566], [806, 640], [806, 742], [690, 800], [0, 0, -1], [0, 0, -2], [0, 0, -3], [676, 500]], RIENG = [[27, -40], [25.5, -66], [31, -92]]
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, gio = 40 + 1125 * muot((ta - 1) / 6.6) + 320 * kep((ta - 1) / 8); dat(x.vai.tram.m, { gio })
        s.innerHTML = mo(h, hop(-20, 866, 1044, 1044, 0, '#d8ccb2') + hop(-20, 858, 1044, 872, 0, '#b8ab90') + hop(-20, 790, 1044, 860, 0, NHUA) + [40, 260, 480, 700, 920].map((X) => hop(X, 820, X + 100, 829, 3, '#c9cdd0')).join(''))
        let d = ''; const roi = (X, Y, g1, t0, i, sz) => { const u = (ta - t0 + 1.25) / 1.25; if (u <= 0) return ''; const k = 1 - kep(u); return laNho(X + 90 * S(k * 5 + i) * k, Y - 900 * k, g1 + 160 * S(k * 4 + i) * k, sz, LA_MAU[i % 5]) }
        // Mạng nhện từ người mực sang cột biển: tơ ngang trước, nan sau, rồi vòng xoáy.
        const N = NEO.map((q) => (q[2] ? m.raSan(p, RIENG[-q[2] - 1]) : q)), n = N.length, k = kep((ta - 3.3) / 2.6); if (ta > 2.5) {
          let w = ''; for (let i = 0; i < n; i++) { const z = kep(k * 9 - i * 0.55); if (z > 0) w += `M${f(T[0])} ${f(T[1])}L${f(tron(T[0], N[i][0], z))} ${f(tron(T[1], N[i][1], z))}` }
          const TT = 40, xong1 = Math.floor(TT * kep((k - 0.42) / 0.58)), diem = (j) => { const r = 0.16 + 0.68 * (j / TT), q = N[j % n]; return [tron(T[0], q[0], r), tron(T[1], q[1], r)] }; let v = ''; for (let j = 0; j < xong1; j++) { const a = diem(j), b = diem(j + 1), cx = tron((a[0] + b[0]) / 2, T[0], 0.14), cy = tron((a[1] + b[1]) / 2, T[1], 0.14); v += `M${f(a[0])} ${f(a[1])}Q${f(cx)} ${f(cy)} ${f(b[0])} ${f(b[1])}` }
          const ra = 1 - len(ta, 9.3, 0.3); d += mo(ra, vach(w, M.trang, 4) + vach(v, M.trang, 3.2))
          // Nhện: thả tơ xuống tâm, chạy vòng dệt mạng, xong thì về giữa ngồi chơi.
          const z = len(ta, 5.9, 0.4), j1 = kep((k - 0.42) / 0.58) * TT, ja = Math.floor(j1), A = diem(ja), B = diem(ja + 1); let X = T[0], Y = tron(-60, T[1], len(ta, 2.5, 0.8)); if (k > 0.42) { const e = kep((k - 0.42) / 0.05); X = tron(T[0], tron(A[0], B[0], j1 - ja), e); Y = tron(T[1], tron(A[1], B[1], j1 - ja), e) } X = tron(X, T[0], z); Y = tron(Y, T[1], z)
          d += mo(ra, (k <= 0.42 ? vach(`M${T[0]}-20V${f(Y)}`, M.trang, 3.2) : '') + G(`translate(${f(X)} ${f(Y)}) rotate(${f(5 * S(ta * 3))})`, vach([-1, 1].map((q) => [0, 1, 2].map((i) => `M${q * 12} ${-4 + i * 7}Q${q * 32} ${f(-24 + i * 16 + 3 * S(ta * 16 + i * 2 + q))} ${q * 38} ${f(-4 + i * 19 + 4 * S(ta * 16 + i * 2 + q))}`).join('')).join(''), '#5b3b52', 5) + cham(0, 0, 22, '#7b4f70') + cham(-8, -4, 6.5, M.trang) + cham(8, -4, 6.5, M.trang) + cham(f(-7 + 2 * S(ta)), -3, 3, M.muc) + cham(f(9 + 2 * S(ta)), -3, 3, M.muc)))
        }
        d += mo(1 - muot((ta - 9.35) / 0.3), LA_DAT.map(([X, Y, g1, t0], i) => roi(X, Y, g1, t0, i + 2, 1.05)).join('') + LA_DAU.map(([a, b, g1, t0], i) => { const [X, Y] = m.raSan(p, [a, b]), nhay1 = 14 * xung(ta, 6.4 + (i % 4) * 0.03, 6.8); return roi(X, Y - (ta > t0 ? nhay1 : 0), g1 + p.rot, t0, i, 1.25) }).join(''))
        g.innerHTML = d
      }
    },
  }

  /* ================= 堵: kẹt cứng ================= */
  CANH.堵 = {
    lon: 4.1, dat: 818, D: 9.6, GUC: 3.1,
    vai: { a: { ai: 'xengoc', x: 172, y: 520, rieng: 1, lon: 0.5 }, b: { ai: 'xehong', x: 514, y: 520, rieng: 1, lon: 0.5 }, c: { ai: 'xelam', x: 856, y: 520, rieng: 1, lon: 0.5 }, sau: { ai: 'xela', x: -215, rieng: 1 }, tr: { ai: 'taxi', x: 1230, rieng: 1 }, muc: { ai: 'muctinh', x: 500, lon: 0.9, them: ['mieng -39:1.1 1.15 rang 2.75 0 3.3 meo 9 0'] }, xe: { ai: 'xemui', x: 506 }, oc: { ai: 'ocsen', x: -120, y: 976, rieng: 1, lon: 0.42 } },
    net: { muc: [3, 4, 5, 6, 7], xe: [0, 1, 2, 8, 9, 10] },
    dien: ['0.7 muc nhin phai', '1.05 muc mat gian 1.75', '2.8 muc mat lo 0.45', '3.25 muc mat buon 2.3', '5.6 muc mat tron 1.3', '5.55 muc nhin xuong', '6.9 muc mat buon 2.3', '1.4 xe mat gian 1', '3.3 xe mat lo 2', '5.5 xe nhin xuong', '6.8 xe mat ngu 2', '1 oc nhin phai', '5.8 oc nhin len', '6 oc mat vui 1.1', '1.6 a mat gian 1.6', '2.4 b mat chat 1', '3.5 c mat gian 1.4', '5 a mat lo 2', '6.2 b mat ngu 2', '6.6 c mat lo 2'],
    COI: [['xe', 1.15, 0.35], ['c', 1.45, 0.4], ['xe', 1.65, 0.55], ['a', 1.9, 0.5], ['b', 2.45, 0.55], ['tr', 2.7, 0.5], ['xe', 3.35, 1.15], ['c', 3.6, 0.6], ['a', 4.3, 0.35], ['a', 4.75, 0.5], ['b', 5.2, 0.45], ['c', 6.0, 0.4], ['xe', 7.25, 0.7], ['b', 7.5, 0.5], ['a', 8.0, 0.5]],
    sua(the, ta, vai) {
      const D = this.D, hh = nay((ta - 0.25) / 0.45) * (1 - muot((ta - 9.25) / 0.3)); this.coi = {}
      for (const [k, t0, l] of this.COI) if (ta > t0 && ta < t0 + l) this.coi[k] = kep((ta - t0) / 0.06) * kep((t0 + l - ta) / 0.1)
      for (const k of ['a', 'b', 'c', 'sau', 'tr', 'xe']) { const p = the[k], c = this.coi[k] ?? 0; nin(vai[k].m, p, ta, D); p.nhinRot = 0; if (k !== 'xe') { p.hien = hh; p.dat = 0 } p.dy -= 0.35 * Math.abs(S(ta * 19 + k.charCodeAt(0))); p.q += c * (0.03 * S(ta * 55) - 0.02); p.dy -= 1.2 * c * Math.abs(S(ta * 30)) }
      // Bấm còi mấy cái, rồi gục đầu xuống vô lăng (còi kêu dài), ngóc lên nhìn ốc sên bò qua, lại gục.
      const p = the.muc, guc = nay((ta - this.GUC) / 0.3) * (1 - len(ta, 5.5, 0.35)) + nay((ta - 7.0) / 0.3) * (1 - len(ta, 9.25, 0.3)), dap = Math.max(0, S((ta - 1.0) * 12)) * khoang(ta, 1.05, 2.3, 0.1)
      ngoiMui(the, vai, 7 + 10 * guc); vai.muc.m.x -= 26 * guc; p.rot += 24 * guc + 3 * dap; p.q += 0.05 * guc * (1 + 0.4 * S(ta * 2.4)); const [hx, hy] = vai.xe.m.raSan(the.xe, [27, -66]); for (const [t, o] of [['T', -10], ['P', 4]]) tayToi(vai, the, 'muc', t, [hx + o, hy - 60 * dap - 10], len(ta, 0.7, 0.35) * (1 - len(ta, 9.2, 0.3)), { k: 0.8 })
      const o = the.oc, u = kep((ta - 1.2) / 7.7); vai.oc.m.x = tron(-120, 1130, u); o.hien = ta < 9.1 ? 1 : 0; o.nhinRot = 0; o.q += 0.045 * S(ta * 6); o.dat = 0
    },
    dung(x) {
      const s = x.el(x.sau, 'g'), gh = x.el(x.sau, 'g'), t1 = x.el(x.truoc, 'g'), AO1 = { a: M.nghe, b: M.ngoc, c: M.hong, tr: M.trang, sau: M.lam }; for (const k in AO1) dat(x.vai[k].m, { tai: { gx: 0.7, mat: k === 'b' ? 'chat' : 'gian', ao: AO1[k] } })
      return (ta, the, { hien }) => {
        s.innerHTML = mo(hien, hop(-20, 470, 1044, 1044, 0, NHUA) + hop(-20, 456, 1044, 474, 0, '#b8ab90') + [20, 240, 460, 680, 900].map((X) => hop(X, 560, X + 110, 570, 3, '#c9cdd0')).join('') + hop(-20, 880, 1044, 896, 0, '#b8ab90') + hop(-20, 894, 1044, 1044, 0, '#d8ccb2'))
        theo(gh, x.vai.xe.m, the.xe, ta, this.D); gh.innerHTML = hien > 0.4 ? GHE_MUI : ''
        let d = ''; for (const k in this.coi) { const [X, Y] = k === 'tr' ? [900, 560] : x.vai[k].m.raSan(the[k], k === 'xe' ? [84, -62] : [40, -96]); d += G(`translate(${f(X)} ${f(Y)}) scale(${k === 'xe' ? 1.25 : 0.8})`, DO_CANH.songAm(0, 0, ta * 1.6, this.coi[k], k === 'xe' ? -40 : k === 'tr' ? -110 : -62, k === 'xe' ? '#fbe6a6' : M.trang)) }
        for (let i = 0; i < 5; i++) { const u = vong(ta * 0.8 + i / 5, 1), q = 1 - (1 - u) ** 2; for (const [k, r] of [['xe', 20], ['a', 11], ['b', 11], ['c', 11]]) { const [X, Y] = x.vai[k].m.raSan(the[k], [-82, -14]); d += cham(f(X - 26 * q), f(Y - 64 * q), f(r * S(u * PI)), '#8b949c', `opacity="${f(kep(hien) * (1 - u) * 8) / 10}"`) } } t1.innerHTML = d
      }
    },
  }

  /* ================= 驶: chạy bon bon, kim tốc độ lên dần ================= */
  CANH.驶 = {
    lon: 3.75, dat: 838, D: 8.8, vai: { muc: { ai: 'muctinh', x: 460, lon: 0.9, them: ['mieng -39:1.1 4.6 cuoito 7.9 0'] }, xe: { ai: 'xemui', x: 460 } }, net: { muc: [0, 1, 2, 3], xe: [4, 5, 6, 7] },
    dien: ['0.6 muc nhin phai', '0.6 xe nhin phai', '1.9 muc nhin ta', '2 muc mat vui 0.9', '2.9 muc nhin phai', '4.5 muc mat sao 1.3', '6 muc mat vui 1.9', '4.6 xe mat vui 1.1', '6.4 xe mat vui 1.3'],
    toc: (t) => 1500 * (0.28 * muot((t - 0.9) / 0.8) + 0.72 * muot((t - 1.7) / 4)) * (1 - 0.8 * muot((t - 7.8) / 0.9)),
    sua(the, ta, vai) {
      const p = the.muc, c = the.xe, v = this.toc(ta) / 1500; this.v = v; nin(vai.xe.m, c, ta, this.D); c.nhinRot = 0; vai.xe.m.x = 460 + 60 * v; c.dy -= (0.5 + 1.6 * v) * Math.abs(S(ta * 12)) * kep(v * 6); c.rot += -2.2 * xung(ta, 0.9, 1.7) + 0.7 * S(ta * 12) * v; c.dat = 0.6; c.q -= 0.02 * v
      ngoiMui(the, vai, 5); p.rot += -4 * v - 5 * xung(ta, 0.95, 1.7) + 1.5 * S(ta * 15) * v; p.q -= 0.04 * v; camLai(the, vai, len(ta, 0.45, 0.35) * (1 - len(ta, 8.5, 0.25)), 1.5 * S(ta * 9) * v)
    },
    dung(x) {
      const TB = [0]; for (let i = 1; i <= 180; i++) TB.push(TB[i - 1] + this.toc((i - 0.5) / 20) / 20); const quang1 = (t) => { const u = kep(t, 0, 8.95) * 20, i = Math.floor(u); return tron(TB[i], TB[i + 1] ?? TB[i], u - i) }
      const s = x.el(x.sau, 'g'), gh = x.el(x.sau, 'g'), kh = x.el(x.truoc, 'g'), t1 = x.el(x.truoc, 'g'), DX = 800, DY = 226, R = 146
      const mat1 = cham(0, 0, R, '#2f3d47') + cham(0, 0, R - 15, M.trang) + `<path d="M${f(C(-0.55) * 104)} ${f(S(-0.55) * 104)}A104 104 0 0 1 ${f(C(0.62) * 104)} ${f(S(0.62) * 104)}" fill="none" stroke="#e8a171" stroke-width="17"/>` + Array.from({ length: 9 }, (_, i) => { const a = ((-218 + i * 32) * PI) / 180, l = i % 2 ? 100 : 92; return vach(`M${f(C(a) * l)} ${f(S(a) * l)}L${f(C(a) * 116)} ${f(S(a) * 116)}`, M.muc, i % 2 ? 5 : 8) }).join('') + DO_CANH.dt.so(0, 82, 'km/h', 34, THEP)
      return (ta, the, { hien }) => {
        const q = quang1(ta), v = this.v, h = kep(hien); dat(x.vai.xe.m, { lan: quayBanh(q, 18, x.vai.xe.m) })
        let d = DO_CANH.dam(vong(700 - q * 0.03, 1400) - 180, 300, 0.9) + mien('M-20 720V640Q200 560 420 640T860 620T1044 640V720Z', '#c3cda9') + hop(-20, 690, 1044, 780, 0, '#a5bd8f')
        for (let i = 0; i < 4; i++) d += cay(vong(i * 430 + 80 - q * 0.55, 1720) - 260, 730, 0.62, '#8bab74')
        for (let i = 0; i < 3; i++) d += cay(vong(i * 720 + 260 - q, 2160) - 420, 790, 1.12) + cotDen(vong(i * 720 + 620 - q, 2160) - 420, 792, 1.35)
        d += hop(-20, 772, 1044, 792, 0, '#b8ab90') + hop(-20, 790, 1044, 1044, 0, NHUA); for (let i = 0; i < 6; i++) { const u = vong(i * 270 - q, 1620) - 300; d += hop(u, 936, u + 140 + 60 * v, 950, 5, '#c9cdd0') } s.innerHTML = mo(h, d)
        theo(gh, x.vai.xe.m, the.xe, ta, this.D); gh.innerHTML = h > 0.4 ? GHE_MUI : ''
        // Khăn vàng bay phần phật về sau, càng nhanh càng căng.
        const m = x.vai.muc.m, P = (a, b) => m.raSan(the.muc, [a, b]).map(f).join(' '), z = nay((ta - 0.35) / 0.4) * (1 - muot((ta - 8.4) / 0.25)), w = (k) => (7 - 2 * v) * S(ta * 14 + k), l = tron(34, 86, v) * z, ha = tron(24, -4, v); kh.innerHTML = z > 0.02 ? mien(`M${P(-24, -45)}C${P(-24 - l * 0.35, -46 + w(0) + ha * 0.4)} ${P(-24 - l * 0.7, -46 - w(1) + ha * 0.8)} ${P(-24 - l, -46 + w(2) + ha)}L${P(-22 - l, -32 + w(2.2) + ha)}C${P(-24 - l * 0.7, -32 - w(1.2) + ha * 0.8)} ${P(-24 - l * 0.35, -30 + w(0.2) + ha * 0.4)} ${P(-24, -32)}Z`, M.nghe, vienGiay(5)) + mien(`M${P(-27, -46)}Q${P(0, -34)} ${P(27, -46)}L${P(28, -36)}Q${P(0, -22)} ${P(-28, -36)}Z`, M.nghe) : ''
        const a = -218 + 256 * v + 3 * S(ta * 31) * v, dz = nay((ta - 0.35) / 0.4) * (1 - muot((ta - 8.45) / 0.25)); t1.innerHTML = mo(kep(v * 1.6 - 0.25) * h, vetGio(-30, 420, 1080, 330, ta, 1, { n: 7, day: 8 })) + (dz > 0.02 ? G(`translate(${DX} ${DY}) scale(${f(dz * 100) / 100})`, mat1 + `<g transform="rotate(${f(a)})">${mien('M-26-8L104-2.500V2.500L-26 8Z', M.son)}</g>` + cham(0, 0, 15, '#2f3d47')) : '')
      }
    },
  }

  /* ================= 招: ngoắc tay gọi taxi ================= */
  CANH.招 = {
    lon: 4.7, dat: 902, D: 8.8, vai: { xe: { ai: 'taxitruoc', x: 300, y: 900, rieng: 1, lon: 0.74 }, muc: { ai: 'muctinh', x: 788 } },
    dien: ['0.6 muc nhin trai', '1 xe nhin ta', '2.15 xe mat nhayP 0.6', '2.3 xe nhin phai', '2.75 muc mat vui 0.7', '3.4 muc nhin xe', '4.95 xe mat vui 1.2', '4.9 xe nhin muc', '5.2 muc mat vui 1.4', '6.9 muc nhin ta', '7 muc mat vui 1', '6.6 xe nhin ta'],
    /** Ngoắc tay: bàn tay vươn ra rồi cuộn về phía mình, hai nhịp một lượt. */
    ngoac: (t) => { for (const a of [1.2, 2.85]) { const u = (t - a) / 0.62; if (u > 0 && u < 2) return S((u % 1) * PI) ** 1.5 } return 0 },
    sua(the, ta, vai) {
      const p = the.muc, g = khoang(ta, 0.9, 4.55, 0.28), n = this.ngoac(ta), c = the.xe, X = vai.xe.m; p.nhinRot *= 0.6
      p.tay.T = phaTay(p.tay.T, { c: [tron(-73, -38, n), tron(-92, -112, n) + 5 * S(n * PI)], k: tron(0.35, 1.25, n), dai: tron(76, 92, n), tre: -7 * n }, g); p.rot += (-6 + 5 * n) * g; p.dy -= 3 * n * g
      const u = kep((ta - 2.5) / 2.25), z = 5.6 * (1 - u) ** 1.7, k = 1 / (1 + z); X.y = 340 + 560 * k; X.x = tron(330, 300, k) - 46 * S(u * PI) * k; nin(X, c, ta, this.D); c.nhinRot = 0; c.hien = k * nay((ta - 0.7) / 0.35) * (1 - muot((ta - 8.4) / 0.3)); c.dat = 0; c.rot += 3 * S(ta * 8) * kep(u * 5) * kep((1 - u) * 5); c.q += 0.1 * rung(ta, 4.62, 15, 5); c.dy -= Math.abs(S(ta * 15)) * (u < 1 ? 1.2 : 0.4)
    },
    dung(x) {
      const s = x.el(x.sau, 'g'), t1 = x.el(x.truoc, 'g'), VX = 330, VY = 340, L = (X0, y) => VX + ((X0 - VX) * (y - VY)) / 560, tu = (a, b, y0, y1, m) => mien(`M${f(L(a, y0))} ${y0}L${f(L(b, y0))} ${y0}L${f(L(b, y1))} ${y1}L${f(L(a, y1))} ${y1}Z`, m)
      const nen = hop(-20, 404, 1044, 1044, 0, '#d8ccb2') + tu(-300, 596, 404, 1044, '#b8ab90') + tu(-300, 572, 404, 1044, NHUA) + [430, 470, 530, 620, 750, 920].map((y, i) => tu(24, 44, y, y + 14 + i * 11, '#c9cdd0')).join('') + [[660, 440, 0.48], [860, 470, 0.75]].map(([X, y, k]) => cay(X, y, k)).join('')
      return (ta, the, { hien }) => {
        s.innerHTML = mo(hien, nen); const X = x.vai.xe.m, c = the.xe; let d = ''
        // Đèn xi nhan bên phía mực nháy khi tấp vào; hai vạch cong ở chỗ bàn tay ngoắc.
        if (ta > 2.5 && ta < 5.6 && S(ta * 15) > -0.1) { const [a, b] = X.raSan(c, [57, -50]), r = 12 * X.s * c.hien; d += cham(f(a), f(b), f(r * 1.25), '#f08a2c', 'opacity=".4"') + cham(f(a), f(b), f(r * 0.7), '#f08a2c') }
        const n = this.ngoac(ta); if (n > 0.15) { const [a, b] = x.vai.muc.m.raSan(the.muc, [-62, -118]); d += vach(`M${f(a - 52)} ${f(b + 8)}Q${f(a - 20)} ${f(b - 48)} ${f(a + 34)} ${f(b - 46)}M${f(a - 78)} ${f(b - 14)}Q${f(a - 34)} ${f(b - 84)} ${f(a + 28)} ${f(b - 82)}`, M.trang, 10, `opacity="${f(n * 10) / 10}"`) }
        for (const i of [0, 1, 2]) for (const q of [-1, 1]) { const u = (ta - 4.5 - i * 0.06) / 0.6; if (u > 0 && u < 1) d += cham(f(300 + q * (170 + 70 * u + i * 16)), f(896 - 30 * u - i * 8), f(24 * S(u * PI)), '#d9d2c4') } t1.innerHTML = d
      }
    },
  }

  /* ================= 骑: cưỡi ngựa, ngựa hoá xe đạp ================= */
  const LN = 4.1, KD = 5.1 / LN
  /** Xe đạp có mắt ở giỏ, đầu quay sang trái (khung là một nét gấp khúc liền với giỏ để con khác hoá thành được). tt: { lan }. */
  NHAN_VAT.xedapgio = vat('Xe đạp có mắt', 92 * KD, 60 * KD, outline([[-42, -62], [-19, -62], [-17, -52], [-14, -43, 0.3], [-1, -23, 0.3], [9, -44, 0.3], [4, -49], [14, -52], [25, -50], [24, -46], [14, -43, 0.3], [2, -13], [-4, -13], [-20, -39, 0.3], [-22, -44], [-40, -44]].map(([a, b, k = 0.5]) => [a * KD, b * KD, k])), { giua: -30 * KD, x: 6 * KD, y: -53 * KD, to: 1.5 }, () => [
    { lop: 'sau', thu: 0, goc: [0, -17 * KD], ve: '', song(e) { e.innerHTML = G(`scale(${-KD.toFixed(4)} ${KD.toFixed(4)})`, DO_CANH.xeDap(this.tt?.lan ?? 0)) } }], { mau: { mau: M.ngoc } })
  CANH.骑 = {
    lon: LN, dat: 868, D: 9.6, HOA: 4.2,
    vai: { ngua: { ai: 'conngua', x: 520, hoa: { ai: 'xedapgio', t: 4.2, giay: 0.8 } }, muc: { ai: 'muctinh', x: 600, y: 600, lon: 0.76, them: ['mieng -39:1.15 1.6 cuoito 4.2 hau 5.3 0 5.9 cuoi 8.9 0'] } }, net: { ngua: [0, 1, 2, 3, 4, 5], muc: [6, 7, 8, 9, 10] },
    dien: ['0.7 muc nhin trai', '0.8 ngua nhin trai', '1.7 muc mat vui 1', '2.9 ngua mat vui 0.9', '4.25 muc mat tron 1.35', '4.35 muc nhin xuong', '5.7 muc nhin ta', '5.8 muc mat vui 1.3', '7 muc nhin trai', '5.3 ngua nhin len', '5.7 ngua mat vui 1.3', '7.2 ngua nhin trai', '7.8 muc mat vui 1'],
    may: (t) => { const u = Math.max(0, t - 0.95); return u < 0.7 ? 480 * u * u : 235 + 672 * (u - 0.7) },
    sua(the, ta, vai) {
      const V = vai.ngua, N = V.m, X = V.chuoi[0].m, n = the.ngua, p = the.muc, m = vai.muc.m, k = khoang(ta, 0.95, this.HOA + 0.35, 0.3), a = ta * 13.5, w = len(ta, this.HOA, 0.8), b = khoang(ta, this.HOA + 0.8, 9.1, 0.3), q = this.may(ta)
      DO_CANH.cuDong(V, { chan: { pha: a, A: 15 * k, L: 13 * k } }); N.D = N.d.than.D; n.nhinRot = 0; n.gy *= 0.5; n.dy -= Math.abs(S(a / 2)) * 9 * k; n.rot += (S(a / 2 + 0.7) * 5 + 3) * k; n.dat = 1 - 0.3 * k; if (w > 0) { nin(ta > this.HOA + 0.4 ? X : N, n, ta, this.D); n.rot += 0.6 * S(ta * 9) * b }
      // Yên ngựa và yên xe gần như cùng một chỗ, nên mực chỉ nhún theo chứ không đổi thế ngồi.
      const [ax, ay] = N.raSan(n, [20, -71]), [bx, by] = X.raSan(n, [14 * KD, -50 * KD]); m.x = tron(ax, bx, w); m.y = tron(ay, by, w) + 19 * m.s; p.dat = 0; p.nhinRot *= 0.4; p.rot += -5 * k + 4 * S(a / 2 - 0.6) * k - 7 * b + 1.4 * S(q / 60) * b; p.dy -= 6 * Math.max(0, S(a / 2 - 0.9)) * k; p.q += 0.04 * S(a / 2) * k + 0.08 * xung(ta, this.HOA, this.HOA + 0.35)
      const dap = (s) => { const g = -(q / 95) + s * PI; return X.raSan(n, [(-2 + 7 * C(g)) * KD, (-17 + 7 * S(g)) * KD]) }, chan1 = N.raSan(n, [16, -36]), z = muot(ta / 0.5) * muot((9.55 - ta) / 0.3)
      p.chan = (i, c) => { if (i !== 1 && i !== 3) return [c[0] * 0.85, c[1] - 9]; const e = dap(i === 1 ? 0 : 1), r = m.vaoRieng(p, [tron(chan1[0] + (i - 2) * 26, e[0], w), tron(chan1[1], e[1], w)]); return [tron(c[0], r[0], z), tron(c[1] - 6, r[1], z)] }
      const A = N.raSan(n, [-3, -80]), B = X.raSan(n, [-15 * KD, -54 * KD]), T = [tron(A[0], B[0], w), tron(A[1], B[1], w)]; this.tay = T; for (const [t, o] of [['T', -8], ['P', 8]]) tayToi(vai, the, 'muc', t, [T[0] + o, T[1]], z, { k: 0.6, tr: 1 })
    },
    dung(x) {
      const s = x.el(x.sau, 'g'), t1 = x.el(x.truoc, 'g'), V = x.vai.ngua
      return (ta, the, { hien }) => {
        const q = this.may(ta), h = kep(hien), k = khoang(ta, 1.4, 8.9, 0.4); dat(V.chuoi[0].m, { lan: quayBanh(q, 17 * KD, V.chuoi[0].m) })
        let d = hop(-20, 800, 1044, 1044, 0, '#a5bd8f') + hop(-20, 830, 1044, 936, 0, '#dcc79c'); for (let i = 0; i < 4; i++) d = cay(vong(i * 430 + 60 + q, 1720) - 300, 808, 1 + 0.25 * (i % 2), i % 2 ? '#6f9a56' : '#7fa865') + d
        for (let i = 0; i < 9; i++) { const X = vong(i * 180 + q, 1620) - 260; d += hop(X, 742, X + 20, 822, 4, '#a8703c') } d += hop(-20, 756, 1044, 770, 0, '#a8703c') + hop(-20, 786, 1044, 799, 0, '#a8703c'); for (let i = 0; i < 6; i++) { const X = vong(i * 240 + q, 1440) - 200; d += vach(`M${f(X)} ${962 + (i % 2) * 34}l-9-22m9 22v-27m0 27l9-21`, '#5d7a4c', 6) + hop(X + 90, 900 - (i % 3) * 18, X + 140, 907 - (i % 3) * 18, 3, '#c5ad7c') } s.innerHTML = mo(h, d)
        let o = ''; if (ta < this.HOA + 0.4 && h > 0.5) { const [a, b] = V.m.raSan(the.ngua, [-14, -72]); o += mo(1 - len(ta, this.HOA, 0.35), vach(`M${f(a)} ${f(b)}Q${f((a + this.tay[0]) / 2)} ${f(Math.max(b, this.tay[1]) + 26)} ${f(this.tay[0])} ${f(this.tay[1])}`, '#5c3a20', 8)) }
        for (let i = 0; i < 9; i++) { const t0 = 1.1 + i * 0.36, u = (ta - t0) / 0.6; if (t0 < this.HOA && u > 0 && u < 1) o += [0, 1, 2].map((j) => cham(f(690 + (40 + j * 40) * u), f(866 - (14 + j * 18) * u), f(24 * S(u * PI)), '#e9dcbc')).join('') }
        // Hoá hình: một vòng tia bung quanh mình ngựa.
        o += toe(520, 690, (ta - this.HOA - 0.1) / 0.7, { n: 14, r: 270, d: 120, w: 15, mau: '#fbe6a6' }) + mo(k, vetGio(660, 330, 330, 330, ta, 0.9, { huong: -1, n: 5 })); t1.innerHTML = o
      }
    },
  }

  /* ================= 载: chở ba đứa, lốp bẹp dí ================= */
  /** Xe đạp chở nặng: bep 0…1 là lốp xẹp, g là góc bánh. Có gác ba-ga dài phía sau. */
  const xeTai1 = (g, bep) => {
    const d = 6.5 * bep, y0 = -17 + d, san = 15.5 - d, lop = (x) => { const P = Array.from({ length: 36 }, (_, i) => { const a = (i * PI) / 18, y = 15.5 * S(a), u = kep((y - san * 0.35) / (15.51 - san * 0.35)); return [x + 15.5 * C(a) * (1 + 0.42 * bep * u), y0 + Math.min(y, san)] }); return `<path d="M${P.map((q) => q.map(f).join(' ')).join('L')}Z" fill="none" stroke="${M.muc}" stroke-width="3.600" stroke-linejoin="round"/>` + G(`translate(${x} ${f(y0)}) rotate(${f(g)})`, vach('M-9 0H9M0-9V9M-7-7L7 7M-7 7L7-7', '#8d999c', 1.1)) + cham(x, f(y0), 2.6, THEP) }
    return lop(-29) + lop(30) + G(`translate(0 ${f(d)})`, vach('M-29-17L-12-41L20-43L2-17ZM-12-41L2-17M-14-46L-12-41M30-17L20-43L18-52', M.ngoc, 3.8) + vach('M-22-41H-66M-29-17L-52-41M-29-17L-36-41', M.ngoc, 3) + vach('M18-52H11', THEP, 3.6) + mien(outline([[-23, -49], [-10, -50], [-6, -47], [-14, -45], [-23, -45]]), '#7d4f28') + hop(-68, -44.5, -27, -40, 2, '#a8703c'))
  }
  const BX = 4.7, XT = 556, YT = 884
  CANH.载 = {
    lon: 3.4, dat: YT, D: 9.8, NHAY: [1.05, 1.75, 2.45], DI: 3.7,
    vai: { muc: { ai: 'muctinh', x: XT - 15 * BX, y: YT - 28 * BX, them: ['mohoi 3.8 7.2'] }, c1: { ai: 'mucbe', x: 0, rieng: 1, lon: 0.47 }, c2: { ai: 'mucbe', x: 0, rieng: 1, lon: 0.47, them: ['aomau hong'] }, c3: { ai: 'mucbe', x: 0, rieng: 1, lon: 0.47, them: ['aomau lam'] } },
    dien: ['0.6 muc nhin trai', '1.5 muc mat tron 0.35', '2.2 muc mat tron 0.35', '2.85 muc mat hoang 0.75', '3.5 muc nhin phai', '3.75 muc mat chat 1', '4.75 muc mat motT 1.2', '7.1 muc nhin ta', '7.2 muc mat vui 1.7', '1.5 c1 mat vui 1.3', '2.2 c2 mat vui 1.2', '2.9 c3 mat vui 1.2', '4.3 c3 mat tron 1', '5.4 c1 mat vui 1.2', '5.6 c2 mat vui 1.2', '5.9 c3 mat vui 1.6', '7.6 c1 mat vui 1.3', '7.7 c2 mat vui 1.3'],
    may(t) { const v = kep(t - this.DI, 0, 3.6); return 165 * v - 26 * S(v * 4.4) * kep(v) },
    bep(t) { return this.NHAY.reduce((s, a, i) => s + [0.3, 0.32, 0.38][i] * nay((t - a - 0.42) / 0.25), 0) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, b = this.bep(ta), q = this.may(ta), di = khoang(ta, this.DI, 7.4, 0.3), z = muot(ta / 0.5) * muot((9.7 - ta) / 0.3), nghieng = 2.2 * S((ta - this.DI) * 4.4) * di, ha = 6.5 * b; this.b = b; this.g = nghieng
      const XE = ([a, c]) => { const r = (nghieng * PI) / 180, X = a * BX, Y = c * BX; return [XT + X * C(r) - Y * S(r), YT + X * S(r) + Y * C(r)] }; [m.x, m.y] = XE([-15, -30 + ha]); p.dat = 0; p.nhinRot *= 0.4
      const gong = khoang(ta, this.DI - 0.15, 7.2, 0.3); p.rot += nghieng + 13 * gong + 3 * S(ta * 4.4) * di; p.q += 0.05 * gong * S(ta * 8.8); for (const a of this.NHAY) p.q += 0.06 * rung(ta, a + 0.42, 17, 6)
      const ban = (s) => { const g = (q / (15.5 * BX)) * 0.9 + s * PI + 0.6; return XE([2 + 7 * C(g), -17 + ha + 7 * S(g)]) }; p.chan = (i, c) => { if (i !== 1 && i !== 3) return [c[0] * 0.85, c[1] - 8]; const r = m.vaoRieng(p, ban(i === 1 ? 0 : 1)); return [tron(c[0], r[0], z), tron(c[1], r[1], z)] }
      for (const [t, o] of [['T', -6], ['P', 6]]) { const [X, Y] = XE([13, -53 + ha]); tayToi(vai, the, 'muc', t, [X + o, Y], z, { k: 0.5, tr: 1 }) }
      // Ba đứa nhảy chồng lên nhau; chồng càng cao càng chao mạnh và chao trễ.
      let [X, Y] = XE([-53, -43 + ha]); this.NHAY.forEach((t0, i) => { const c = the['c' + (i + 1)], M1 = vai['c' + (i + 1)].m, u = kep((ta - t0) / 0.45), lac = (4 + 3.4 * i) * S((ta - this.DI) * 4.4 - 0.55 * (i + 1)) * di + (3 + 2 * i) * rung(ta, t0 + 0.45, 9, 2.4), cu = this.NHAY.slice(i + 1).reduce((s, a) => s + 0.1 * rung(ta, a + 0.43, 16, 6), 0)
        M1.x = tron(-110, X, u); M1.y = tron(YT, Y, u); c.dy -= S(u * PI) * [70, 120, 185][i]; c.bong = S(u * PI) * (u < 1 ? 1 : 0); c.hien = ta > t0 ? 1 - muot((ta - 9.45) / 0.3) : 0; c.dat = 0; c.nhinRot *= 0.3; c.rot += lac + nghieng; c.q += cu + 0.08 * rung(ta, t0 + 0.45, 17, 6); for (const [t, s] of [['T', -1], ['P', 1]]) c.tay[t] = phaTay(c.tay[t], i === 2 ? { c: [s * 46, -84 + 6 * S(ta * 9 + s)], k: 0.7, dai: 56 } : { c: [s * 38, -16], k: 0.8 }, u)
        const g = ((lac + nghieng) * PI) / 180, l = 74 * M1.s; X += S(g) * l; Y -= C(g) * l })
    },
    dung(x) {
      const s = x.el(x.sau, 'g'), xe = x.el(x.sau, 'g'), t1 = x.el(x.truoc, 'g')
      return (ta, the, { hien }) => {
        const h = kep(hien), z = nay(hien), q = this.may(ta); let d = hop(-20, 838, 1044, 1044, 0, '#d8ccb2') + vach(Array.from({ length: 6 }, (_, i) => `M${f(vong(i * 230 - q, 1380) - 160)} ${930 + (i % 2) * 40}h90`).join(''), '#c5b897', 8); for (const [X, k] of [[880, 1.35], [1500, 1.5]]) if (X - q > -200 && X - q < 1200) d = cay(X - q, 846, k) + d
        s.innerHTML = mo(h, d + E(XT - 30, YT + 2, 235, 15, '#c0b394')); xe.innerHTML = z > 0.01 ? G(`translate(${XT} ${YT}) rotate(${f(this.g)}) scale(${f(BX * z * 100) / 100})`, xeTai1(((q / (15.5 * BX)) * 180) / PI, kep(this.b, 0, 1.12))) : ''
        // Lốp xì hơi mỗi lần thêm một đứa.
        let o = ''; this.NHAY.forEach((t0, i) => { const u = (ta - t0 - 0.44) / 0.55; if (u > 0 && u < 1) for (const X of [-29, 30]) for (const q1 of [-1, 1]) o += cham(f(XT + X * BX + q1 * (66 + 62 * u)), f(YT - 16 - 26 * u), f((13 + 5 * i) * S(u * PI)), M.trang) }); t1.innerHTML = o
      }
    },
  }

  /* ================= 租: thuê xe đạp theo giờ ================= */
  const TX = 598, TY = 742, RX = 232, RY = 138
  CANH.租 = {
    lon: 3.5, dat: 890, D: 10.8, TRA: 1.35, XE: 2.35, DI: 3.3, HET: 7.4,
    vai: { chu: { ai: 'muctinh', x: 134, y: 846, rieng: 1, lon: 0.72, them: ['aomau ngoc'] }, dh: { ai: 'donghobam', x: TX, y: 772, rieng: 1, lon: 0.62 }, muc: { ai: 'muctinh', x: 440 } },
    dien: ['0.6 muc nhin chu', '0.9 chu nhin muc', '2.05 chu mat vui 0.7', '2.7 muc mat vui 0.8', '3.2 chu nhin dh', '3.3 dh mat tron 0.5', '4.9 muc mat vui 0.9', '6.3 muc nhin ta', '7.4 dh mat chat 0.9', '7.45 muc mat tron 0.7', '7.5 chu nhin muc', '8.2 muc nhin chu', '9 chu mat vui 1.2', '9.05 muc nhin ta', '9.15 muc mat vui 1.2', '9 dh mat vui 1.2'],
    /** Đã đi được bao nhiêu phần của vòng, 0…1. */
    vong(t) { const u = kep((t - this.DI) / (this.HET - this.DI)); return u < 0.08 ? (u * u) / 0.16 / 0.92 : u > 0.92 ? 1 - (1 - u) ** 2 / 0.16 / 0.92 : (u - 0.04) / 0.92 },
    /** Chỗ của bánh xe trên đường vòng: theo chiều kim đồng hồ, xa thì nhỏ. */
    cho(v) { const g = 2.42 + v * 2 * PI, Y = TY + RY * S(g), k = tron(0.6, 1, (Y - TY + RY) / (2 * RY)); return { X: TX + RX * C(g), Y, k, h: -S(g) } },
    huong: (P) => { const h = kep(P.h * 3.2, -1, 1); return Math.abs(h) < 0.22 ? 0.22 * (h < 0 ? -1 : 1) : h },
    sua(the, ta, vai) {
      const c = the.chu, d = the.dh, p = the.muc, m = vai.muc.m, HET = this.HET, hh = nay((ta - 0.25) / 0.45) * (1 - muot((ta - 10.4) / 0.3)); m.s0 ??= m.s; const v = this.vong(ta), P = this.cho(v), len1 = len(ta, 2.95, 0.35) * (1 - len(ta, HET + 0.25, 0.3)), H = this.huong(P); this.P = P; this.hh = hh
      c.hien = d.hien = hh; c.nhinRot *= 0.4; nin(vai.dh.m, d, ta, this.D); d.nhinRot = 0; d.dat = 0; const reng = khoang(ta, HET, HET + 0.8, 0.1); d.rot += 5 * S(ta * 48) * reng; d.dy -= 3 * Math.abs(S(ta * 24)) * reng; if (ta > this.DI && ta < HET) { d.gx = kep((P.X - TX) / RX, -1, 1); d.gy = ((P.Y - TY) / RY) * 0.8 }
      // Đưa tiền; nhận xe; đạp một vòng; xuống xe trả lại.
      const B = 3.7 * P.k; m.s = m.s0 * tron(1, P.k * 0.9, len1); m.x = tron(tron(440, 448, len(ta, 2.9, 0.3)), P.X - 15 * B * H, len1); m.y = tron(890, P.Y - 28 * B, len1); p.dy -= 14 * (xung(ta, 2.95, 3.3) + xung(ta, HET + 0.25, HET + 0.55)); p.dat = 1 - len1; if (len1 > 0.5) { p.gx = H * 0.8; p.nhinRot = 0; p.rot += 7 * H }
      const T = (t, c1, k, o = {}) => (the[t[0]].tay[t[1]] = phaTay(the[t[0]].tay[t[1]], { c: c1, k: 0.55, ...o }, kep(k))), dua = khoang(ta, 0.95, 1.95, 0.28); p.rot -= 5 * dua; T(['muc', 'T'], [-60, -52], dua); T(['muc', 'T'], [-56, -40], khoang(ta, this.XE + 0.1, 3, 0.2) + khoang(ta, HET + 0.6, 8.6, 0.2)); T(['chu', 'P'], [62, -56], khoang(ta, 1.25, 2.3, 0.25)); T(['chu', 'P'], [58, -34], khoang(ta, this.XE, 3, 0.2) + khoang(ta, 8.1, 8.9, 0.2)); T(['chu', 'P'], [54 + 8 * S(ta * 13), -92], khoang(ta, 9, 10.2, 0.25), { k: 0.8, dai: 58 })
      if (len1 > 0.02) { const q = v * 21, w = (s) => [P.X + H * (2 + 7 * C(q + s * PI)) * B, P.Y - (17 - 7 * S(q + s * PI)) * B]; p.chan = (i, c0) => { if (i !== 1 && i !== 3) return [c0[0] * 0.85, c0[1] - 8 * len1]; const r = m.vaoRieng(p, w(i === 1 ? 0 : 1)); return [tron(c0[0], r[0], len1), tron(c0[1], r[1], len1)] }; for (const [t, o] of [['T', -5], ['P', 5]]) tayToi(vai, the, 'muc', t, [P.X + H * 13 * B + o, P.Y - 53 * B], len1, { k: 0.5, tr: 1 }) }
    },
    dung(x) {
      const s = x.el(x.sau, 'g'), t1 = x.el(x.truoc, 'g'), nd = nhayNguoi(x, 'muc', this.TRA - 0.35, 2.95), DH = x.vai.dh.m, mucG = x.vai.muc.m.g, dhG = DH.g, xeG = document.createElementNS(NS, 'g'), TB = -72; mucG.before(xeG)
      for (const q of DH.mon) { if (q.thu === 2) q.dong = (t) => `rotate(${f(360 * this.vong(t))} 0 ${TB})`; else if (q.thu === 0) q.song = (e, t) => { const v = this.vong(t), a = v * 2 * PI; e.innerHTML = cham(0, TB, 52, M.trang) + (v > 0.996 ? cham(0, TB, 40, '#f3c9b8') : v > 0.004 ? mien(`M0 ${TB}V${TB - 40}A40 40 0 ${v > 0.5 ? 1 : 0} 1 ${f(S(a) * 40)} ${f(TB - C(a) * 40)}Z`, '#f3c9b8') : '') } }
      const xeCo = (X, Y, k, hx, g1) => G(`translate(${f(X)} ${f(Y)}) scale(${f(k * hx * 100) / 100} ${f(k * 100) / 100})`, DO_CANH.xeDap(g1))
      return (ta, the, { hien }) => {
        const h = kep(hien) * kep(this.hh), v = this.vong(ta), P = this.P; nd(ta)
        // Dãy xe: chỗ trống ngoài cùng là chỗ của chiếc xe được thuê. Biển treo hình xe đạp và đồng hồ.
        const bien = G('translate(170 330)', vach('M-104 0V318M104 0V318', '#7d5233', 13) + hop(-134, -78, 134, 56, 14, M.ngoc) + hop(-122, -66, 122, 44, 8, M.trang) + G('translate(-52 28) scale(1.22)', DO_CANH.xeDap(0)) + cham(64, -10, 40, M.nghe) + cham(64, -10, 31, M.trang) + vach('M64-10V-32M64-10H79', M.muc, 6))
        s.innerHTML = mo(h, hop(-20, 590, 1044, 1044, 0, '#d8ccb2') + E(TX, TY + 6, RX + 74, RY + 52, '#c5b897') + E(TX, TY + 6, RX - 62, RY - 44, '#d8ccb2') + bien + vach('M30 652H330', THEP, 9) + [106, 200].map((X) => xeCo(X, 652, 1.65, 1, 0)).join(''))
        // Chiếc xe: từ giá ra chỗ mực, đi một vòng, về giá.
        const P0 = this.cho(0), ra = len(ta, this.XE, 0.6), ve = len(ta, 8.1, 0.75), G0 = [294, 652, 1.65], q0 = [P0.X, P0.Y, 3.7 * P0.k]; let X, Y, k, hx, g1
        if (ta < this.DI) { [X, Y, k] = G0.map((a, i) => tron(a, q0[i], ra)); g1 = ra * 200; hx = tron(1, this.huong(P0), len(ta, this.XE + 0.35, 0.3)) } else if (ta < 8.1) { X = P.X; Y = P.Y; k = 3.7 * P.k; hx = this.huong(P); g1 = v * 1500 } else { [X, Y, k] = q0.map((a, i) => tron(a, G0[i], ve)); g1 = 1500 + ve * 200; hx = tron(this.huong(P0), 1, len(ta, 8.15, 0.35)) }
        xeG.innerHTML = mo(h, E(X, Y, 45 * k * Math.max(0.3, Math.abs(hx)), 4 * k, '#b5a888') + xeCo(X, Y, k, hx, g1))
        // Nửa vòng phía xa thì xe và mực khuất sau đồng hồ.
        if (ta > this.DI && ta < 8.1 && P.Y < TY - 10) { if (mucG.nextSibling !== dhG) dhG.before(xeG, mucG) } else if (dhG.nextSibling !== xeG) dhG.after(xeG, mucG)
        // Tờ tiền đi từ tay mực sang tay chủ tiệm, mũi tên đỏ chỉ theo.
        let o = ''; const A = x.vai.muc.m.raSan(the.muc, the.muc.tay.T.c), C1 = x.vai.chu.m.raSan(the.chu, the.chu.tay.P.c), u = muot((ta - this.TRA) / 0.55), z = nay((ta - 0.85) / 0.3) * (1 - muot((ta - 2.25) / 0.25)); if (z > 0.01) o += G(`translate(${f(tron(A[0], C1[0], u) - 6)} ${f(tron(A[1], C1[1], u) - 34 * S(u * PI) - 14)}) rotate(${f(-8 + 14 * u)}) scale(${f(z * 100) / 100})`, hop(-46, -27, 46, 27, 6, '#7fa865', vienGiay(8)) + hop(-37, -18, 37, 18, 3, '#cfe0b8') + cham(0, 0, 12, '#7fa865'))
        o += mo(khoang(ta, 1.15, 2.45, 0.2), muiTenTheo('M398 560Q300 470 196 566', len(ta, 1.15, 0.45), { s: 0.62 }))
        const kr = khoang(ta, this.HET, this.HET + 0.85, 0.1); if (kr > 0.02) { const [cx, cy] = DH.raSan(the.dh, [0, -72]); o += vach([-150, -120, -60, -30].map((a) => { const r = (a * PI) / 180, l = 172 + 14 * S(ta * 40 + a); return `M${f(cx + C(r) * l)} ${f(cy + S(r) * l)}L${f(cx + C(r) * (l + 42))} ${f(cy + S(r) * (l + 42))}` }).join(''), M.trang, 12, `opacity="${f(kr * 10) / 10}"`) } t1.innerHTML = o
      }
    },
  }

  /* ================= 罚: vượt đèn đỏ, bị phạt ================= */
  DO_THEM.coithoi = (k, a, b) => [{ lop: 'mat', thu: 2, theo: 1.05, goc: [0, -44], ve: G('translate(0 -45)', mien(outline([[-17, -4, 0.4], [2, -5, 0.4], [9, -6], [14, 1], [9, 8], [1, 7], [-3, 2, 0.4], [-17, 2, 0.4]]), '#f3bb3a', vienGiay(2)) + cham(6, 1, 2.6, '#a87520')), sang: (t) => (t > +a && t < +b ? 1 : 0) }]
  CANH.罚 = {
    lon: 4.6, dat: 878, D: 11, COI: 1.95, VIET: 3.35, DUA: 4.95, NOP: 6.75,
    vai: { den: { ai: 'dengiaothong', x: 116, y: 742, rieng: 1, lon: 0.56 }, muc: { ai: 'muctinh', x: -500, rieng: 1, lon: 0.68, them: ['mieng -39:1.1 1 cuoito 1.95 hau 3 0 5.4 meo 10 0'] }, xe: { ai: 'xemui', x: -500, y: 862, rieng: 1, lon: 0.76 }, cs: { ai: 'canhsat', x: 836, them: ['coithoi 1.6 3.1'] } },
    dien: ['0.7 cs nhin trai', '1.35 cs mat tron 0.45', '1.85 cs mat gian 1.4', '3.3 cs nhin xuong', '4.7 cs nhin muc', '1 muc mat vui 0.75', '1.95 muc mat hoang 1.1', '1 den nhin phai', '1.4 den mat gian 1.6', '3.2 muc nhin cs', '5.4 muc nhin xuong', '5.35 muc mat buon 4.6', '3.1 xe mat buon 7', '1.95 xe mat hoang 1', '7.55 cs mat vui 0.8', '8.3 cs nhin ta', '5 den nhin ta'],
    /** Xe lao tới, phanh từ giây 1.95 tới 2.57, dừng ở x = 372. */
    xeX: (t) => { const b = 1.95, kb = 0.62, v = 820, u = kep(t - b, 0, kb); return 372 - (v * kb) / 2 + (t < b ? (t - b) * v : v * u - (v * u * u) / (2 * kb)) },
    sua(the, ta, vai) {
      const c = the.xe, C0 = vai.xe.m, p = the.muc, s = the.cs, d = the.den, D = this.D, X = this.xeX(ta), phanh = kep((ta - 1.95) / 0.1) * (1 - muot((ta - 2.57) / 0.1)), het = 1 - muot((ta - 10.55) / 0.3)
      C0.x = X; nin(C0, c, ta, D); c.nhinRot = 0; c.hien = X > -420 ? het : 0; c.rot += 3.5 * phanh - 5 * rung(ta, 2.57, 14, 5); c.dy -= 0.6 * Math.abs(S(ta * 14)) * (ta < 1.95 ? 1 : 0)
      ngoiMui(the, vai); p.hien = c.hien; const xiu = len(ta, 5.4, 0.5); p.rot += 12 * phanh - 10 * rung(ta, 2.57, 12, 5) + 4 * xiu; p.q += 0.1 * xiu; camLai(the, vai, 1 - len(ta, 5.05, 0.3))
      nin(vai.den.m, d, ta, D); d.nhinRot = 0; d.dat = 0; d.hien = nay((ta - 0.2) / 0.45) * het
      // Cảnh sát: thổi còi giơ tay chặn, viết giấy phạt, xé đưa, nhận tiền, chào.
      const tay = (t, c1, k, o) => { s.tay[t] = phaTay(s.tay[t], { c: c1, k: 0.5, dai: 56, tr: 1, ...o }, kep(k)) }, thoi = khoang(ta, this.COI, 3, 0.12), viet = khoang(ta, 3.2, 4.75, 0.25); s.nhinRot *= 0.5; s.q -= 0.05 * thoi * (0.6 + 0.4 * S(ta * 30)); s.rot -= 5 * thoi; s.dy -= 5 * xung(ta, 1.4, 1.75)
      s.tay.P = { c: [40, -14], k: 1 }; tay('T', [-64, -76], khoang(ta, 1.75, 3.2, 0.2)); tay('T', [-19, -25], viet, { k: 1.1, dai: 50 }); tay('P', [4 + 7 * S(ta * 19), -37 + 4 * S(ta * 7)], viet, { k: 1.2 }); tay('T', [-70, -52], khoang(ta, 4.7, 5.75, 0.25) + khoang(ta, 6.7, 7.9, 0.25), { k: 0.4 }); tay('P', [33, -88], khoang(ta, 8.35, 9.9, 0.25), { k: 1.2, dai: 62 }); if (viet > 0.5) s.gy = 0.8
      const dua2 = khoang(ta, this.NOP, 7.5, 0.25); tayToi(vai, the, 'muc', 'P', C0.raSan(c, [tron(26, 46, dua2), tron(-66, -78, dua2)]), khoang(ta, 5.1, 10.3, 0.3), { k: 0.6, tr: 1, dai: 50 }); tayToi(vai, the, 'muc', 'T', C0.raSan(c, [-24, -70 + 3 * S(ta * 14) * khoang(ta, 8, 9.6, 0.2)]), khoang(ta, 5.9, 10.3, 0.3), { k: 0.7, tr: 1 })
    },
    dung(x) {
      const s = x.el(x.sau, 'g'), gh = x.el(x.sau, 'g'), t1 = x.el(x.truoc, 'g'); for (const q of x.vai.cs.m.mon) if (q.lop === 'cam') q.sang = () => 0
      const giay1 = hop(-40, -52, 40, 52, 5, M.trang, vienGiay(8)), chu1 = 'M-26-34H8M-26-16H26M-26 0H26M-26 16H4', dauSo = `<g transform="translate(18 30) rotate(-14)"><circle r="17" fill="none" stroke="${M.son}" stroke-width="6"/>${vach('M-7-7L7 7M7-7L-7 7', M.son, 6)}</g>`, tien = hop(-44, -25, 44, 25, 6, '#7fa865', vienGiay(8)) + hop(-35, -16, 35, 16, 3, '#cfe0b8') + cham(0, 0, 11, '#7fa865')
      return (ta, the, { hien }) => {
        const h = kep(hien), C0 = x.vai.xe.m, X0 = C0.x; dat(C0, { lan: quayBanh(X0, 18, C0) }); dat(x.vai.den.m, { do: 0.9 + 0.1 * S(ta * 6) })
        const a0 = this.xeX(1.95), vet = ta > 1.95 ? vach(`M${f(a0 - 190)} 868H${f(X0 - 210)}M${f(a0 + 210)} 868H${f(X0 + 200)}`, NHUA_DAM, 16) : ''
        s.innerHTML = mo(h, hop(-20, 734, 1044, 750, 0, '#b8ab90') + hop(-20, 748, 1044, 1044, 0, NHUA) + mien('M196 750H232L212 1044H164Z', M.trang) + [300, 520, 740, 960].map((X) => hop(X, 950, X + 110, 961, 4, '#c9cdd0')).join('') + vet); theo(gh, C0, the.xe, ta, this.D); gh.innerHTML = the.xe.hien > 0.4 ? GHE_MUI : ''
        const c = x.vai.cs.m, [mx, my] = c.raSan(the.cs, [-20, -46]); let o = DO_CANH.songAm(mx - 18, my, ta * 1.3, khoang(ta, this.COI, 2.95, 0.1) * 1.35, 180, '#fbe6a6')
        const T = c.raSan(the.cs, the.cs.tay.T.c), P = c.raSan(the.cs, the.cs.tay.P.c), M1 = x.vai.muc.m, H = M1.raSan(the.muc, the.muc.tay.P.c), V = M1.raSan(the.muc, the.muc.tay.T.c)
        // Tờ giấy phạt trong tay cảnh sát, bút chạy dần ra chữ, đóng dấu đỏ, rồi sang tay mực; lúc nộp tiền thì dán ở đuôi xe.
        const z = nay((ta - this.VIET + 0.15) / 0.3) * (1 - muot((ta - 10.3) / 0.25)); if (z > 0.01) { const u = muot((ta - this.DUA) / 0.45), w = muot((ta - this.NOP + 0.75) / 0.4), D1 = C0.raSan(the.xe, [-66, -52]), X = tron(tron(T[0] + (ta < 4.75 ? 26 : -10), H[0] + 6, u), D1[0], w), Y = tron(tron(T[1] - 22, H[1] - 44, u) - 60 * S(u * PI), D1[1], w) - 60 * S(w * PI), net = kep((ta - this.VIET) / 1.2)
          o += G(`translate(${f(X)} ${f(Y)}) rotate(${f(tron(tron(-8, 6, u), -9, w))}) scale(${f(z * 100) / 100})`, giay1 + `<path d="${chu1}" fill="none" stroke="#9aa3a8" stroke-width="6" pathLength="100" stroke-dasharray="${f(net * 100)} 200"/>` + mo(kep((ta - 4.5) / 0.1), dauSo)) }
        if (ta > 3.3 && ta < 4.75) o += vach(`M${f(P[0] - 14)} ${f(P[1] + 18)}L${f(P[0] + 22)} ${f(P[1] - 38)}`, M.nghe, 12)
        // Ví: mở ra, tờ tiền bay sang tay cảnh sát, ví xẹp lép, giũ ra một con ruồi.
        const vi = nay((ta - 6.05) / 0.3) * (1 - muot((ta - 10.3) / 0.25)); if (vi > 0.01) { const lep = len(ta, 7.05, 0.4), g1 = 7 * S(ta * 14) * khoang(ta, 8, 9.6, 0.2); o += G(`translate(${f(V[0])} ${f(V[1] - 6)}) rotate(${f(g1 - 6)}) scale(${f(vi * 100) / 100} ${f(vi * tron(1, 0.62, lep) * 100) / 100})`, mien(outline([[-52, -34, 0.5], [0, -34 + 12 * lep], [52, -34, 0.5], [55, 0], [50, 34, 0.6], [0, 36 - 6 * lep], [-50, 34, 0.6], [-55, 0]]), '#8a5a3a', vienGiay(8)) + vach('M-44-20H44', '#6b4028', 5) + hop(26, -12, 58, 10, 6, '#6b4028') + cham(40, -1, 5, M.nghe)) }
        const b = muot((ta - this.NOP - 0.15) / 0.55), hienT = nay((ta - 6.4) / 0.25) * (1 - muot((ta - 7.95) / 0.3)); if (hienT > 0.01) o += G(`translate(${f(tron(V[0], T[0] - 6, b))} ${f(tron(V[1] - 48, T[1] - 16, b) - 90 * S(b * PI))}) rotate(${f(-10 + 16 * b)}) scale(${f(hienT * 100) / 100})`, tien)
        const r = (ta - 8.25) / 1.9; if (r > 0 && r < 1) o += DO_CANH.ruoi(V[0] + 40 * S(r * 9) + 90 * r, V[1] - 50 - 250 * r, ta, 1.05 * kep(r * 8) * kep((1 - r) * 8)); t1.innerHTML = o
      }
    },
  }
}
