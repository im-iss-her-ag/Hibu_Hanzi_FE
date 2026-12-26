/* 19 (phần sau). NGÀY THÁNG, TUỔI, ĐỒNG HỒ: 今昨年周岁龄寿节假时点刻秒.
   Dùng chung được: NHAN_VAT.caydua, caydua2 (cây dừa ngả sang phải, sang trái), embe, cuTho, conlan, donghotron, donghokhac, donghocat, donghobam, banhnen, lichtuong, lichtuan, baicat;
   DO_CANH.baO (ba ô lịch 14 15 16, cho 今 昨 và sau này 明), DO_CANH.denlong, DO_CANH.phaoHoa, DO_CANH.quayLung (đi cùng datLung). */
{
  const { goc, theo, tho } = DO_CANH, { len, khoang, xung, rung, tayToi, nin, hop, E, can } = DO_CANH.tien
  const TROI = '#a9d0e4', DEM = '#54708f', NUOC = M.lam, NHAT = '#7fb3d0', CAT = '#e6c27a', CAT_DAM = '#cda25a', GO = '#a8703c', GO_DAM = '#7d4f28', KINH = '#d3e4e4'
  const qua = (a, b, u) => [tron(a[0], b[0], u), tron(a[1], b[1], u)]
  const so = (n) => n.toFixed(3)
  /** Trộn màu a sang b theo q từ 0 tới 1. */
  const pha = (a, b, q) => (q <= 0.01 ? a : q >= 0.99 ? b : `color-mix(in srgb, ${b} ${Math.round(q * 100)}%, ${a})`)
  const chuSo = (x, y, co, s, m, them = '') => `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" font-size="${co}" fill="${m}" ${them}>${s}</text>`

  /* ================= Cây dừa ================= */
  /** Cây dừa cao 200 ngả về phía h (1 là phải, -1 là trái). Tán bảy tàu lá, mỗi tàu cong rủ và có răng cưa ở mép dưới. */
  const cayDua = (h) => {
    const cx = 16, cy = -142, TAU = [[52, 40, 50, -16], [78, 6, 50, -40], [58, -42, 30, -50], [7, -60, -14, -44, 13, -30], [-50, -46, -22, -50], [-76, 2, -46, -42], [-57, 38, -50, -18]]
    const cong = (a, b, c, t) => { const u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]] }
    const goc7 = TAU.map(([x, y]) => Math.atan2(y - 6, x)), khe = (i) => { const a = i < 0 ? 1.2 : i > 5 ? -Math.PI - 1.2 : (goc7[i] + (goc7[i + 1] > goc7[i] ? goc7[i + 1] - 2 * PI : goc7[i + 1])) / 2; return [C(a) * 21, S(a) * 17] }
    const V = [[14, 15], ...TAU.slice(0, 6).map((_, i) => khe(i)), [-14, 15]], gan = [], D = []
    TAU.forEach(([x, y, kx, ky, dx, dy], i) => {
      const a = V[i], b = V[i + 1], trai = x < 0, tren = trai ? a : b, duoi1 = trai ? b : a, T = [x, y], kt = [kx, ky], kd = dx === undefined ? [kx * 0.84, ky + 25] : [dx, dy], M1 = [], n = 4
      for (let k = 0; k <= 10; k++) M1.push(cong(tren, kt, T, k / 10)); const R1 = [duoi1]
      for (let k = 1; k <= n; k++) { const t = k / (n + 0.6), p = cong(duoi1, kd, T, t), q = qua(cong(duoi1, kd, T, t + 0.045), cong(tren, kt, T, t + 0.03), 0.42); R1.push(p, q) }
      R1.push(T); D.push(...(trai ? [...M1, ...R1.reverse().slice(1, -1)] : [...R1, ...M1.reverse().slice(1, -1)])); gan.push([qua(tren, duoi1, 0.5), qua(kt, kd, 0.42), cong(qua(tren, duoi1, 0.5), qua(kt, kd, 0.42), T, 0.86)])
    })
    const than = (s) => Array.from({ length: 9 }, (_, i) => { const t = i / 8, w = tron(10.5, 6, t ** 0.5); return [cx * t ** 1.7 + s * w, (cy + 10) * t] }), P = [[14, 0], ...than(1), ...D.map(([x, y]) => [cx + x, cy + y]), ...than(-1).reverse(), [-14, 0]], q = (p) => p.map(([x, y]) => `${f(h * x)} ${f(y)}`).join('L')
    const X = (t) => cx * t ** 1.7, dua = (x, y) => cham(f(h * (cx + x)), cy + y, 10.5, '#8a5530') + cham(f(h * (cx + x) - 3), cy + y - 3.500, 2.4, '#b27a4a')
    const c = vat('Cây dừa', 154, 202, `M${q(P)}Z`, { giua: h * cx, x: 11.5, y: cy - 4, to: 1.55 }, () => [
      { lop: 'ao', thu: 0, goc: [0, 0], ve: mien(`M${q([[18, 6], ...than(1.25), ...than(-1.25).reverse(), [-18, 6]])}Z`, GO) + vach([0.13, 0.27, 0.41, 0.55, 0.69].map((t) => { const w = tron(10.5, 6, t ** 0.5) * 0.92, x = X(t), y = (cy + 10) * t; return `M${f(h * (x - w))} ${f(y)}Q${f(h * x)} ${f(y + 5)} ${f(h * (x + w))} ${f(y - 1)}` }).join(''), GO_DAM, 2.4) },
      { lop: 'than', thu: 1, goc: [h * cx, cy], ve: vach(gan.map(([a, b, c]) => `M${f(h * (cx + a[0]))} ${f(cy + a[1])}Q${f(h * (cx + b[0]))} ${f(cy + b[1])} ${f(h * (cx + c[0]))} ${f(cy + c[1])}`).join(''), '#416a37', 2.4) },
      { lop: 'than', thu: 2, goc: [h * cx, cy + 14], lac: 0.4, ve: dua(-13, 20) + dua(12, 21) + dua(-1, 27) },
    ], { mau: { mau: M.luc } }); c.than.w = 1.1; return c // bóng đất hẹp lại, vì tán rộng mà gốc nhỏ
  }
  Object.assign(NHAN_VAT, { caydua: cayDua(1), caydua2: { ...cayDua(-1), ten: 'Cây dừa ngả trái' } })

  /* ================= 今 昨 (và 明): ba ô lịch ================= */
  /** Con mực trơn quay lưng: u từ 0 tới 1 thì hai mắt trượt khỏi mép thân về phía s. Gọi datLung(m) một lần trong dung(). */
  Object.assign(DO_CANH, {
    datLung(m) { m.gMat.setAttribute('clip-path', m.gAo.getAttribute('clip-path')) },
    quayLung(p, u, s = -1) { if (u <= 0) return; p.gx = tron(p.gx, s * 6.4, u); p.gy = tron(p.gy, 0, u); p.nhinRot = tron(p.nhinRot, 0, u) },
  })
  const LO = 4, YT = 590, YB = 868, HO = (YB - YT) / LO, RT = 268, RB = 300, NGHIENG = (RB - RT) / (YB - YT)
  /** Ô thứ i (-1, 0, 1): mép ngoài rút vào a (điểm ảnh) mỗi bên, từ độ cao t0 tới t1 (0 là mép trên, 1 là mép dưới). */
  const hinhO = (i, a, t0, t1, r) => { const X = (s, t) => ((i + s * 0.5) * tron(RT, RB, t) - s * a - i * RB) / LO, y = (t) => -HO * (1 - t); return goc([[X(-1, t0), y(t0), r], [X(1, t0), y(t0), r], [X(1, t1), y(t1), r], [X(-1, t1), y(t1), r]]) }
  const NGAY = { 14: -1, 15: 0, 16: 1 }, NHAY_O = { tu: 1.15, den: 6.6 }
  const oLich = (ngay) => { const i = NGAY[ngay], cat = 0.27
    return vat(`Ô lịch ${ngay}`, RB / LO, HO, hinhO(i, 7, 0, 1, 5), { giua: -i * NGHIENG * HO * 0.86 * 1, x: 11, y: -HO * 0.865, to: i ? 1.45 : 0 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -HO * 0.36], ve: mien(hinhO(i, 15, cat, 0.965, 3), M.trang) },
      { lop: 'ao', thu: 1, goc: [0, -HO * 0.36], ve: `<g transform="translate(${f(-i * NGHIENG * HO * 0.36)} ${f(-HO * 0.36)}) skewX(${f((Math.atan(i * NGHIENG) * 180) / PI)}) scale(1.06 .86)">${chuSo(0, 13.6, 39, ngay, i < 0 ? '#938b7d' : M.muc)}</g>` },
      ...(i < 0 ? [{ lop: 'ao', thu: 2, goc: [0, -HO * 0.36], ve: vach(`M-20-${f(HO * 0.6)}L25-7M27-${f(HO * 0.6)}L-24-7`, '#4a443b', 2.7) }] : []),
    ], { mau: { mau: M.cham } }) }
  Object.assign(NHAN_VAT, { olich14: oLich(14), olich15: oLich(15), olich16: oLich(16) })
  /** Cảnh ba ô lịch 14, 15, 16 nằm ngang dưới đất, ô 14 đã gạch chéo. chon: ô nháy đỏ (14, 15 hoặc 16). Ngày nào không được gọi thì ô ấy ngủ, được gọi thì mở mắt.
      Còn lại như một cảnh thường: dien, D, sua(the, ta, vai), dung(x). Con mực là vai muc, đứng ở ô giữa. */
  DO_CANH.baO = ({ chon, dien = [], sua, dung, D = 7.9, muc = {} }) => ({
    lon: LO, dat: YB, D, vai: { o14: { ai: 'olich14', x: 512 - RB }, o16: { ai: 'olich16', x: 512 + RB }, o15: { ai: 'olich15', x: 512 }, muc: { x: 512, y: 672, lon: 0.96, ...muc } },
    dien: [...['14', '16'].flatMap((k) => (+k === chon ? [`0 o${k} mat ngu 1.22`, `1.22 o${k} mat tron 0.55`, `1.8 o${k} nhin muc`, `2.7 o${k} nhin ta`, `4.3 o${k} mat vui 1.2`, `6.55 o${k} mat ngu 9`] : [`0 o${k} mat ngu 99`])), ...dien],
    sua(the, ta, vai) { for (const k of ['o14', 'o15', 'o16']) { nin(vai[k].m, the[k], ta, D); the[k].dat = 0 } sua?.call(this, the, ta, vai) },
    dung(x) {
      const o = x.vai['o' + chon].m, trang = o.mon[0].g.firstChild, chu = o.mon[1].g.querySelector('text'), goc0 = chon === 14 ? '#938b7d' : M.muc, nhap = nhapDo(NHAY_O.tu, NHAY_O.den); DO_CANH.datLung(x.vai.muc.m); const ve = dung?.call(this, x)
      return (ta, the, o2) => { const q = nhap(ta); trang.setAttribute('fill', pha(M.trang, M.son, q)); chu.setAttribute('fill', pha(goc0, M.trang, q)); ve?.(ta, the, o2) }
    },
  })
  const TREN_O = (512 - (RT + (RB - RT) * 0.3)) // chỗ đứng trên ô 14
  Object.assign(CANH, {
    今: DO_CANH.baO({
      chon: 15, muc: { cuoi: { x: 512 } },
      dien: ['0.3 muc nhin phai', '1.2 muc nhin xuong', '1.95 muc nhin ta', '2.2 muc mat vui 1', '3.4 muc nhin xuong', '4.05 muc nhin ta', '5.15 muc mat vui 1.2'],
      sua(the, ta) {
        const p = the.muc, bay = (a, d, h) => { const u = (ta - a) / d; if (u > -0.5 && u <= 0) p.q += 0.14 * S((u + 0.5) * 2 * PI * 0.5); if (u > 0 && u < 1) { p.dy -= S(u * PI) * h; p.q -= 0.07; p.bong = S(u * PI) } if (u >= 1) { const r = ta - a - d; p.q += 0.15 * Math.exp(-r * 8) * C(r * 19) } }
        p.dx = ((TREN_O - 512) / (LO * 0.96 * 0.9)) * (1 - muot((ta - 0.55) / 0.48)); bay(0.55, 0.48, 38); bay(4.55, 0.42, 26)
        the.o15.q += 0.05 * rung(ta, 1.03, 24, 6) + 0.05 * rung(ta, 4.97, 24, 6); the.o14.q -= 0.03 * rung(ta, 0.55, 22, 6)
        // Một tay chỉ thẳng xuống ô dưới chân, chọc hai nhịp. Nhảy lần hai thì cả hai tay cùng chỉ.
        const choc = (a) => (ta > a && ta < a + 0.9 ? S(((ta - a) / 0.45) * PI) ** 2 * 6 : 0), chi = (s) => ({ c: [s * 35, 9 + choc(1.75) + choc(3.35) + choc(5.05)], k: 1, dai: 64, chi: 1, nghi: false }), u = nay((ta - 1.15) / 0.35) * (1 - muot((ta - 6.6) / 0.4)), v = nay((ta - 4.95) / 0.35) * (1 - muot((ta - 6.6) / 0.4))
        p.tay.P = phaTay(p.tay.P, chi(1), u); p.tay.T = phaTay(p.tay.T, chi(-1), v)
      },
    }),
    昨: DO_CANH.baO({
      chon: 14,
      dien: ['6.95 muc nhin ta', '7 muc mat vui 0.6'],
      sua(the, ta, vai) {
        const p = the.muc, lung = muot((ta - 0.45) / 0.4) * (1 - muot((ta - 6.5) / 0.4)), ngoai = khoang(ta, 2.7, 3.9, 0.3), chi = nay((ta - 0.85) / 0.35) * (1 - muot((ta - 6.4) / 0.4)), choc = Math.max(xung(ta, 1.4, 1.75), xung(ta, 1.8, 2.15), xung(ta, 4.4, 4.75), xung(ta, 4.8, 5.15))
        DO_CANH.quayLung(p, lung - ngoai * 0.72); p.q += 0.05 * S(kep((ta - 0.4) / 0.35) * PI); p.rot -= (3 + 2 * choc) * chi
        // Tay trái duỗi qua vai, trỏ về ô hôm qua.
        tayToi(vai, the, 'muc', 'T', [326 - 16 * choc, 588 + 18 * choc], chi, { k: 0.45, chi: 1 })
      },
    }),
  })

  /* ================= 时: đồng hồ cát ================= */
  // Trong hệ của vật: đáy y = 0, đỉnh y = -150, eo ở y = -75, trên dưới đối xứng nên lật đúng nửa vòng là khớp.
  const KINH_CAT = (y) => { const d = Math.abs(y + 75); return d < 4 ? 3.2 : d < 41 ? tron(3.2, 34, (d - 4) / 37) : d < 48 ? tron(34, 36, (d - 41) / 7) : 36 }
  /** Khối cát nằm giữa hai độ cao a (trên) và b (dưới), theo lòng kính. go: đỉnh gồ lên (âm là lõm xuống). */
  const khoiCat = (a, b, go = 0) => { if (b - a < 0.4) return ''; const L = [], R = [], n = 14; for (let i = 0; i <= n; i++) { const y = tron(a, b, i / n), w = KINH_CAT(y); R.push([w, y]); L.unshift([-w, y]) } const w = KINH_CAT(a), mat = go ? [[-w * 0.5, a - go * 0.62], [0, a - go], [w * 0.5, a - go * 0.62]] : []; return `M${[...R, ...L, ...mat].map((p) => p.map(f).join(' ')).join('L')}Z` }
  const LAT_CAT = 4.9, LAT_LAU = 0.95, HET = 4.1, BAT = 0.95, BAT2 = LAT_CAT + LAT_LAU
  /** Góc lật (độ) và lượng cát còn ở bầu trên (1 tới 0). */
  const gocLat = (t) => { const u = kep((t - LAT_CAT) / LAT_LAU); return u <= 0 || u >= 1 ? 0 : 180 * (u < 0.5 ? 2 * u * u * 0.9 : 1 - 2 * (1 - u) ** 2 * 1.1) }, conCat = (t) => (t < BAT ? 1 : t < BAT2 ? 1 - kep((t - BAT) / (HET - BAT)) : 1 - kep((t - BAT2 - 0.1) / 4.4))
  Object.assign(NHAN_VAT, {
    donghocat: vat('Đồng hồ cát', 104, 150, can([[0, -150, 0], [52, -150, 5], [52, -136, 5], [40, -136, 1], [39, -114, 14], [7, -78, 6], [7, -72, 6], [39, -36, 14], [40, -14, 1], [52, -14, 5], [52, 0, 5], [0, 0, 0]]), { x: 14, y: -117, to: 1.75 }, () => [
      { lop: 'sau', thu: 1, goc: [0, -75], ve: vach('M-45-140V-10M45-140V-10', GO_DAM, 6.5) },
      { lop: 'ao', thu: 0, goc: [0, -75], ve: '<path/>', song: (g, t) => {
        const u = kep((t - LAT_CAT) / LAT_LAU), a = conCat(t), hT = 40 * Math.sqrt(a), l = 17 * (1 - a), go = 9 * kep((1 - a) * 6) * (0.35 + 0.65 * a); let d
        if (u > 0 && u < 1) { const k = muot((u - 0.42) / 0.5); d = khoiCat(tron(-14 - 17, -75 + 1, k) - 0, tron(-14, -75 + 41, k)) } // đang lật: cát trượt từ đáy về phía eo
        else d = (a > 0.002 ? khoiCat(-75 - hT, -74, -7 * kep((1 - a) * 5) * kep(a * 6)) : '') + khoiCat(-14 - l, -14, go) + (a > 0.004 && a < 1 ? `M-1.500-76H1.500V${f(-14 - l - go * 0.7)}H-1.500Z` : '')
        g.firstChild.setAttribute('d', d); g.firstChild.setAttribute('fill', CAT) } },
      { lop: 'ao', thu: 0, goc: [0, -75], ve: vach('M-30-128V-117M-29-31V-24', M.trang, 4.2, 'opacity=".9"') },
      { lop: 'than', thu: 1, goc: [0, -143], ve: hop(-52, -150, 52, -136, 5, GO) + vach('M-46-138.500H46', GO_DAM, 2.6) },
      { lop: 'than', thu: 1, goc: [0, -7], ve: hop(-52, -14, 52, 0, 5, GO) + vach('M-46-11.500H46', GO_DAM, 2.6) },
    ], { mau: { mau: KINH }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    时: {
      lon: 4.15, dat: 890, D: 9.6, vai: { cat: { ai: 'donghocat', x: 402 }, muc: { x: 838, lon: 0.8 } },
      dien: ['1.1 cat nhin xuong', '1.2 muc nhin cat', '2.2 cat nhin ta', '3.2 cat nhin xuong', '3.75 cat mat tron 1.1', '4.1 cat nhin muc', '6.35 cat mat tron 0.45', '7 cat nhin xuong', '7.6 cat nhin ta', '7.7 cat mat vui 1.5', '6.6 muc nhin cat', '7.8 muc nhin ta', '7.9 muc mat vui 1.3', '3.9 muc nhun 1.2'],
      sua(the, ta, vai) {
        const c = the.cat, p = the.muc, C0 = vai.cat.m, m = vai.muc.m, u = kep((ta - LAT_CAT) / LAT_LAU), g = gocLat(ta); nin(C0, c, ta, this.D)
        c.xoay = g + 5 * rung(ta, BAT2, 17, 5) - 5 * xung(ta, LAT_CAT - 0.3, LAT_CAT); c.dy -= 13 * S(u * PI); c.dat = 1 - 0.4 * S(u * PI); if (u > 0 && u < 1) { c.nham = 1; c.gx = c.gy = 0 }
        // Lật xong thì chóng mặt: hai mắt đảo một vòng.
        const q = khoang(ta, BAT2, BAT2 + 1.1, 0.12), o = (ta - BAT2) * 11; c.gx += C(o) * 0.55 * q; c.gy += S(o) * 0.55 * q
        // Mực nhún, nhảy lên bám mép tấm gỗ trên, sức nặng kéo cả đồng hồ quay theo rồi rơi về chỗ cũ.
        const n = ta - (LAT_CAT - 0.42), len1 = kep(n / 0.42), xuong = kep((ta - LAT_CAT - 0.16) / 0.4), cao = ta < LAT_CAT + 0.16 ? 1 - (1 - len1) ** 2 : 1 - xuong * xuong
        if (n > -0.35 && n < 0) p.q += 0.16 * S(((n + 0.35) / 0.35) * PI); if (n > 0) { p.dy -= 52 * cao; p.dx -= 27 * muot(len1) * (1 - muot(xuong)); p.bong = cao; if (xuong >= 1) p.q += 0.16 * Math.exp(-(ta - LAT_CAT - 0.56) * 8) * C((ta - LAT_CAT - 0.56) * 19) }
        const bam = khoang(ta, LAT_CAT - 0.3, LAT_CAT + 0.42, 0.16); if (bam > 0) for (const [k, dx] of [['T', 20], ['P', 50]]) tayToi(vai, the, 'muc', k, C0.raSan({ ...c, nhinRot: 0 }, [dx, -150]), bam, { k: 0.4 })
      },
    },
  })

  /* ================= 点 刻: đồng hồ tròn ================= */
  const TAM = -78, RD = 57
  /** Đồng hồ tròn có hai chân bè, mặt trắng, mắt ở dưới tâm nên kim chỉ lên trên không che. gio, phut: góc hai kim (độ, 0 là số 12) theo giây diễn. quat(t): [phần tư đỏ mở tới góc nào, đậm bao nhiêu, bật ra bao xa]. */
  const dongHoTron = (ten, gio, phut, quat) => vat(ten, 136, 146, outline([[0, TAM - 68], [48, TAM - 48], [68, TAM], [49, TAM + 47], [38, TAM + 57, 0.5], [44, -6, 0.6], [36, 0, 0.6], [25, -4, 0.6], [17, -12, 0.5], [0, -10], [-17, -12, 0.5], [-25, -4, 0.6], [-36, 0, 0.6], [-44, -6, 0.6], [-38, TAM + 57, 0.5], [-49, TAM + 47], [-68, TAM], [-48, TAM - 48]]), { x: 16.5, y: TAM + 22, to: 1.8 }, () => [
    { lop: 'than', thu: 0, goc: [0, TAM], ve: cham(0, TAM, RD, M.trang) },
    ...(quat ? [{ lop: 'than', san: 1, ve: '', song: (g, t) => { const [a, o, ra] = quat(t), r = RD - 1; if (a < 0.5 || o < 0.02) { g.innerHTML = ''; return } const A = (a * PI) / 180; g.innerHTML = `<path transform="translate(${f(ra * 0.707)} ${f(-ra * 0.707)})" d="M0 ${TAM}V${TAM - r}A${r} ${r} 0 0 1 ${f(S(A) * r)} ${f(TAM - C(A) * r)}Z" fill="${M.son}" ${ra > 0.2 ? `stroke="${M.trang}" stroke-width="3" stroke-linejoin="round" paint-order="stroke"` : ''} opacity="${f(o * 100) / 100}"/>` } }] : []),
    { lop: 'than', thu: 1, goc: [0, TAM], ve: Array.from({ length: 12 }, (_, i) => { const a = (i * PI) / 6, x = S(a) * 45, y = TAM - C(a) * 45; return chuSo(x, y + 4.3, i % 3 ? 11 : 13, i || 12, i % 3 ? '#8d867a' : M.muc) }).join('') },
    { lop: 'than', thu: 2, goc: [0, TAM], ve: vach(`M0 ${TAM + 4}V${TAM - 25}`, M.muc, 6), dong: (t) => `rotate(${f(gio(t))} 0 ${TAM})` },
    { lop: 'than', thu: 2, goc: [0, TAM], ve: vach(`M0 ${TAM + 7}V${TAM - 37}`, M.muc, 3.6), dong: (t) => `rotate(${f(phut(t))} 0 ${TAM})` },
    { lop: 'than', thu: 2, goc: [0, TAM], ve: cham(0, TAM, 5, M.nghe) },
  ], { mau: { mau: M.ngoc }, mauMat: M.muc })
  /** 点: kim giờ nhích lùi lấy đà rồi bật sang giờ thứ n ở QUAY[n] (kim phút đứng yên ở số 12), gõ các tiếng ở KENG[n]. 刻: kim dài chạy từ KHAC[0] tới KHAC[1]. */
  const QUAY = [1.0, 3.3, 5.6], QUAY_LAU = 0.09, KENG = [[1.1], [3.4, 3.9], [5.7, 6.2, 6.7]], TAT = [2.6, 4.95, 8.3], KHAC = [0.7, 2.35]
  const nacQuay = (t) => QUAY.reduce((s, a) => s - 0.22 * xung(t, a - 0.32, a + 0.02) + (t > a ? kep((t - a) / QUAY_LAU) + 0.3 * rung(t, a + QUAY_LAU, 30, 8) : 0), 0), nacKhac = (t) => { const u = kep((t - KHAC[0]) / (KHAC[1] - KHAC[0])) * 15, n = Math.floor(u); return Math.min(15, n + muot((u - n) * 1.6)) * 6 }
  Object.assign(NHAN_VAT, {
    donghotron: dongHoTron('Đồng hồ tròn', (t) => 30 * nacQuay(t), () => 0),
    donghokhac: dongHoTron('Đồng hồ tròn chỉ mười lăm phút', (t) => 270 + nacKhac(t) / 12, nacKhac, (t) => [nacKhac(t), t < 2.6 ? 1 : nhapDo(2.15, 7.1)(t), 6 * nay((t - 3.5) / 0.3) * (1 - muot((t - 6.3) / 0.35))]),
  })
  Object.assign(CANH, {
    点: {
      lon: 3.95, dat: 838, D: 9, vai: { dh: { ai: 'donghotron', x: 378 }, muc: { x: 782, y: 838, lon: 0.86 } },
      dien: ['0.9 dh nhin len', '1.5 dh nhin ta', '1.55 dh mat vui 0.8', '1 muc nhin dh', '1.6 muc nhin ta', '1.7 muc mat vui 0.7', '2.9 muc nhin dh', '2.75 dh nhin len', '3.8 dh mat vui 1', '4.2 muc nhin ta', '4.3 muc mat vui 0.6', '5 dh nhin ta', '5.15 muc nhin dh', '6.9 muc nhin ta', '7 muc mat vui 1.3', '6.6 dh mat vui 1.7'],
      sua(the, ta, vai) {
        const d = the.dh, p = the.muc; nin(vai.dh.m, d, ta, this.D); for (const L of KENG) for (const b of L) { d.rot += 3.2 * rung(ta, b, 34, 5); d.q += 0.035 * rung(ta, b, 26, 6); if (ta > b) p.q -= 0.05 * S(kep((ta - b) / 0.3) * PI) }
        // Mỗi tiếng keng giơ thêm một cái tua: tay phải, tay trái, rồi một tua chân.
        const gio = (j) => Math.max(0, ...KENG.map((L, n) => (L[j] ? nay((ta - L[j]) / 0.32) * (1 - muot((ta - TAT[n]) / 0.3)) : 0))), [a, b, c] = [0, 1, 2].map(gio), ve = (s, i) => ({ c: [s * 41 + S(ta * 3 + i) * 1.5, -104], k: 0.8, dai: 70, nghi: false })
        p.tay.P = phaTay(p.tay.P, ve(1, 0), a); p.tay.T = phaTay(p.tay.T, ve(-1, 2), b); if (c > 0) p.chan = (i, q) => (i === 4 ? qua(q, [62, -62 + S(ta * 3) * 1.5], c) : q)
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), X = 378, Y = 838 + TAM * 3.95
        return (ta) => { g.innerHTML = KENG.map((L, n) => L.map((b, j) => { const u = ta - b, o = kep(u / 0.08) * (1 - muot((ta - TAT[n]) / 0.3)); return o < 0.02 || u <= 0 ? '' : `<circle cx="${X}" cy="${f(Y)}" r="${f(tron(240, 288 + (L.length - 1 - j) * 29, 1 - (1 - kep(u / 0.45)) ** 3) + 3 * rung(ta, b + 0.3, 20, 4))}" fill="none" stroke="${M.trang}" stroke-width="13" opacity="${f(o * 10) / 10}"/>` }).join('')).join('') }
      },
    },
    刻: {
      lon: 4.6, dat: 880, D: 8.4, vai: { dh: { ai: 'donghokhac', x: 512 } },
      dien: ['0.6 dh nhin len', '2.5 dh nhin ta', '3.45 dh mat tron 0.6', '4.3 dh mat vui 1.2', '6.3 dh nhin len', '7 dh nhin ta', '7.1 dh mat vui 0.7'],
      sua(the, ta, vai) { const d = the.dh, k = khoang(ta, 0.75, 2.6, 0.25), a = (nacKhac(ta) * PI) / 180; nin(vai.dh.m, d, ta, this.D); d.gx = tron(d.gx, S(a) * 0.8, k); d.gy = tron(d.gy, -C(a) * 0.9, k); d.q += 0.05 * rung(ta, KHAC[1], 24, 6) - 0.05 * S(kep((ta - 3.4) / 0.35) * PI); d.rot += 2.5 * rung(ta, 3.55, 20, 5) },
    },
  })

  /* ================= 假: gập máy tính là tới biển ================= */
  const DAT_G = 812, GAP = 1.25, CHAY_G = 1.6
  /** Nước lượn sóng từ mặt nước y xuống hết khung. */
  const matBien = (y, a, buoc, ta, toc) => { let d = 'M-20 1044'; for (let X = -20; X <= 1050; X += 30) d += `L${X} ${f(y + a * S((X / buoc) * 2 * PI + ta * toc))}`; return d + 'L1050 1044Z' }
  Object.assign(NHAN_VAT, {
    baicat: vat('Bãi cát', 340, 40, outline([[-168, -10, 0.6], [-110, -22], [-40, -15], [40, -19], [110, -26], [168, -14, 0.6], [172, 72, 0.1], [-172, 72, 0.1]]), { x: 14, y: -5, to: 0 }, () => [
      { lop: 'than', thu: 0, goc: [0, 20], ve: vach('M-96 14Q-84 9-72 14M34 30Q46 25 58 30M-20 44Q-8 39 4 44M104 10Q114 6 124 10', CAT_DAM, 2.6) },
    ], { mau: { mau: CAT } }),
  })
  const VONG = { T: [214, 596], P: [810, 596], sau: 92 }
  Object.assign(CANH, {
    假: {
      lon: 3.4, dat: DAT_G, D: 9.2,
      vai: { dua1: { ai: 'caydua', x: 192, y: 826, lon: 0.72, rieng: 1 }, dua2: { ai: 'caydua2', x: 832, y: 826, lon: 0.72, rieng: 1 }, muc: { x: 512, y: 694, lon: 1.15 }, ban: { x: 512, y: 846, lon: 0.82, hoa: { ai: 'baicat', t: CHAY_G, giay: 0.85 } } },
      dien: ['0.2 muc nhin xuong', '0.2 ban mat ngu 1.4', '1.2 muc nhin ta', '1.5 muc mat vui 0.9', '3.1 muc nhin ta', '3.35 muc mat vui 1.1', '4.75 muc mat ngu 1', '5.8 muc mat vui 1.1', '7.1 muc mat ngu 0.9', '8 muc mat vui 0.9', '3 dua1 nhin muc', '3.2 dua2 nhin muc', '4.2 dua1 nhin ta', '4.4 dua2 nhin ta', '5.9 dua1 mat vui 1', '6 dua2 mat vui 1'],
      sua(the, ta, vai) {
        const p = the.muc, b = the.ban, m = vai.muc.m, D = this.D; if (ta < CHAY_G + 0.4) nin(vai.ban.m, b, ta, D); b.nhinRot = 0; if (ta > CHAY_G + 0.4) { b.dat = 0; b.q = 0; b.dy -= 6 * muot((ta - CHAY_G) / 0.8) * 0 }
        // Gõ phím: người rung theo nhịp gõ. Gập máy: hai tay ấn xuống.
        const go = khoang(ta, 0.3, 1.15, 0.1); p.q += Math.abs(S(ta * 21)) * 0.02 * go; p.rot += S(ta * 10.5) * 1.2 * go; p.q += 0.06 * rung(ta, GAP + 0.18, 22, 7)
        // Bật lên khỏi ghế, ngả người giữa không trung rồi rơi vào võng.
        const u = kep((ta - 1.75) / 0.95), w = muot(u), v = this.vong(ta), ngo = 1 - muot((ta - 1.5) / 0.3)
        if (ta > 1.45 && ta < 1.75) p.q += 0.13 * S(((ta - 1.45) / 0.3) * PI)
        if (u > 0) { const Y = tron(694, v.y + 62 * m.s - 66, w) - S(u * PI) * 120, X = tron(512, v.x + 4, w); p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s; p.xoay = -62 * w + v.g; p.bong = S(u * PI) * 0.6 + 0; p.dat = 1 - kep(u * 4); p.nhinRot *= 1 - w }
        if (u >= 1) { tayToi(vai, the, 'muc', 'P', [v.x + 172 - 14 * khoang(ta, 4.75, 5.7, 0.2) - 14 * khoang(ta, 7.1, 7.95, 0.2), v.y - 66], 1, { k: 0.7 }); p.tay.T = { c: [-40, -92], k: 1, dai: 60, nghi: false } }
        p.dat = 0; p.tay.T = ngo > 0 ? phaTay(p.tay.T, { c: [-24, -30], k: 0.6, nghi: false }, ngo) : p.tay.T
        for (const [k, t0, s] of [['dua1', 2.1, 1], ['dua2', 2.25, -1]]) { const q = the[k]; nin(vai[k].m, q, ta, D); q.hien = Math.min(nay((ta - t0) / 0.55), nay((D - 0.05 - ta) / 0.35)); q.rot += s * (1.6 * S(ta * 1.7) * 0.6 + 2.2 * rung(ta, 2.7, 13, 3)); q.dat = 0.0 }
      },
      /** Tâm võng: dập dềnh lúc mực rơi xuống rồi đung đưa. */
      vong(ta) { const u = len(ta, 2.7, 0.6), a = 1.75 * (ta - 2.7); return { x: 512 + 20 * S(a) * u, y: 596 + VONG.sau - 26 + 16 * rung(ta, 2.68, 13, 3.4), g: 3.4 * S(a - 0.3) * u } },
      dung(x) {
        const id = maId('troi'), clip = x.el(x.el(x.sau, 'clipPath', { id }), 'path'), g = x.el(x.sau, 'g', { 'clip-path': `url(#${id})` }), t = x.el(x.truoc, 'g'), muc = x.vai.muc.m, ban = x.vai.ban; ban.chuoi[0].m.gVien.style.display = 'none'
        g.innerHTML = `<path d="M-20-20H1044V1044H-20Z" fill="${TROI}"/>${cham(700, 196, 74, '#f7d47c')}${cham(700, 196, 56, '#f2b632')}<path fill="${NHAT}"/><path fill="${NUOC}"/><path fill="${M.trang}"/><path fill="${CAT}"/>`; const [n1, n2, bot, cat] = [...g.children].slice(3), dau = x.el(null, 'g'); dau.innerHTML = vach('M476 736L456 846M548 736L568 846', M.nau, 13) + hop(448, 722, 576, 744, 9, M.cam); x.sau.append(dau)
        return (ta, the, { hien }) => {
          // Trời và biển dâng lên từ mép bàn.
          const k = muot((ta - 1.65) / 0.85), h = kep(hien), yT = tron(900, -60, k); clip.setAttribute('d', matBien(yT, 26 * (1 - k * 0.5), 520, ta, 3)); g.style.display = k > 0 ? '' : 'none'; g.style.opacity = f(h * 100) / 100
          if (k > 0) { n1.setAttribute('d', matBien(648, 5, 210, ta, 1.1)); n2.setAttribute('d', matBien(690, 7, 280, ta, -1)); const s = 8 * S(ta * 1.2); bot.setAttribute('d', matBien(752 + s, 8, 330, ta, 0.8)); cat.setAttribute('d', matBien(770 + s, 9, 330, ta, 0.8)) }
          dau.style.display = h > 0 && ta < 1.85 ? '' : 'none'; dau.setAttribute('transform', `translate(0 846) scale(1 ${so(Math.max(0.01, h * (1 - muot((ta - 1.5) / 0.22))))}) translate(0 -846)`)
          let d = ''
          // Máy tính nhìn từ sau lưng: nắp sập xuống, thành một thanh mỏng, rồi giãn ra thành cái võng.
          const v = nay((ta - 0.25) / 0.35), dong = len(ta, GAP, 0.2), q = kep((ta - CHAY_G) / 1.0), w = muot(q), Y0 = 846 - 78 * 3.4 * 0.82 - 5, ra = D1(ta, this.D)
          if (q <= 0) { const cao = tron(84, 9, dong) * v; d = hop(-86, -8, 86, 4, 5, '#8d999c') + mien(goc([[-78 + 4 * dong, -cao, 12 * (1 - dong) + 3], [78 - 4 * dong, -cao, 12 * (1 - dong) + 3], [82, -4, 3], [-82, -4, 3]]), '#b9c4c6') + (cao > 60 ? cham(0, -cao / 2, 9, M.trang) : ''); d = `<g transform="translate(512 ${f(Y0 + 3 * rung(ta, GAP + 0.18, 40, 9))})">${v > 0.02 ? d : ''}</g>` }
          else if (ra > 0.01) {
            const c = this.vong(ta), T = qua([430, Y0], VONG.T, w), P = qua([594, Y0], VONG.P, w), day = tron(0, 1, w), lung = -70 * S(q * PI), lx = c.x - 512, ly = c.y + 26 - 596
            const a = qua([430, Y0 - 4], [268 + lx * 0.6, 626 + ly * 0.12], w), b = qua([594, Y0 - 4], [756 + lx * 0.6, 626 + ly * 0.12], w), dayY = tron(Y0 - 4, 596 + ly * 1.72, w), dayV = tron(10, 34, w)
            const M1 = [512 + lx, dayY + lung], vai = (z) => `${f(tron(a[0], M1[0], 0.42))} ${f(tron(a[1], M1[1], 0.96) + lung * 0 + z)} ${f(tron(b[0], M1[0], 0.42))} ${f(tron(b[1], M1[1], 0.96) + z)} ${f(b[0])} ${f(b[1] + z * 0.35 + lung)}`
            const mauV = pha('#b9c4c6', M.cam, w), duoi1 = `M${f(a[0])} ${f(a[1] + lung)}C${vai(0)}L${f(b[0])} ${f(b[1] + lung + 8)}C${f(tron(b[0], M1[0], 0.42))} ${f(tron(b[1], M1[1], 0.96) + dayV * 1.5)} ${f(tron(a[0], M1[0], 0.42))} ${f(tron(a[1], M1[1], 0.96) + dayV * 1.5)} ${f(a[0])} ${f(a[1] + lung + 8)}Z`
            d = `<g opacity="${f(ra * 10) / 10}">` + (w > 0.3 ? vach(`M${f(T[0])} ${f(T[1] + lung)}L${f(a[0])} ${f(a[1] + lung + 4)}M${f(P[0])} ${f(P[1] + lung)}L${f(b[0])} ${f(b[1] + lung + 4)}`, M.kem, 7) : '') + mien(duoi1, mauV, `stroke="${mauV}" stroke-width="6" stroke-linejoin="round"`)
              + (w > 0.5 ? vach(`M${f(a[0] + 12)} ${f(a[1] + lung + 9)}C${f(tron(a[0], M1[0], 0.42))} ${f(tron(a[1], M1[1], 0.96) + dayV * 0.75)} ${f(tron(b[0], M1[0], 0.42))} ${f(tron(b[1], M1[1], 0.96) + dayV * 0.75)} ${f(b[0] - 12)} ${f(b[1] + lung + 9)}`, M.kem, 7, `opacity="${f((w - 0.5) * 20) / 10}"`) : '') + '</g>'
            // Quả dừa có ống hút.
            const z = Math.min(nay((ta - 3) / 0.35), ra); if (z > 0.01) { const [X, Y] = muc.raSan(the.muc, the.muc.tay.P.c), hut = khoang(ta, 4.75, 5.7, 0.2) + khoang(ta, 7.1, 7.95, 0.2); d += `<g transform="translate(${f(X)} ${f(Y - 4 * hut)}) rotate(${f(-8 - 8 * hut)}) scale(${so(z * 1.2)})">${vach('M-6-26L-16-58L-50-62', M.trang, 7)}${mien(outline([[0, -34, 0.8], [30, -28, 0.7], [40, 0], [26, 28], [0, 36], [-26, 28], [-40, 0], [-30, -28, 0.7]]), '#6f9b52', `stroke="${M.trang}" stroke-width="0"`)}${E(0, -29, 25, 9, M.trang)}${E(0, -29, 17, 5.5, '#cfe6df')}</g>` }
          }
          t.innerHTML = d
        }
      },
    },
  })
  function D1(ta, D) { return kep((D - 0.1 - ta) / 0.3) }

  /* ================= 年: mười hai tờ lịch bay đi ================= */
  const DAU_BAY = [1.15, 1.95, 2.6, 3.1, 3.5, 3.82, 4.08, 4.3, 4.49, 4.66, 4.82, 5.95], TO_MOI = 6.5, DEM_T = 6.05, MUA = (n) => [M.hong, M.luc, M.cam, M.lam][Math.floor((n - 1) / 3)]
  const toThang = (n) => mien(goc([[-54, -88, 2], [54, -88, 2], [54, -7, 4], [-54, -7, 4]]), M.trang) + chuSo(0, -65, 18, 'Tháng', M.muc) + chuSo(0, -19, 55, n, MUA(n))
  Object.assign(DO_CANH, {
    /** Pháo hoa: vệt lửa vọt từ dưới lên trong 0,45 giây rồi nở ở giây t0, tâm (x, y), bán kính R. Trả về chuỗi SVG. */
    phaoHoa(ta, t0, x, y, R = 150, mau = M.nghe, n = 14) {
      const v = (ta - t0) / 0.45 + 1, u = (ta - t0) / 1.5; if (v <= 0 || u >= 1) return ''
      if (u < 0) { const a = 1 - (1 - v) ** 2, Y = (k) => f(tron(1000, y, kep(k))); return vach(`M${x} ${Y(a - 0.14)}V${Y(a)}`, M.trang, 9) }
      const r2 = 1 - (1 - u) ** 4, r1 = r2 * tron(0.3, 0.97, muot(u)), o = 1 - muot((u - 0.62) / 0.38), roi = 46 * u * u, tia = (L, k0, k) => Array.from({ length: k }, (_, i) => { const a = ((i + k0) * 2 * PI) / k, X = S(a) * L, Z = -C(a) * L; return `M${f(x + X * r1)} ${f(y + Z * r1 + roi * 0.8)}L${f(x + X * r2)} ${f(y + Z * r2 + roi)}` }).join('')
      return `<g opacity="${f(o * 100) / 100}">${vach(tia(R, 0, n), mau, 10)}${vach(tia(R * 0.56, 0.5, n), M.trang, 7)}${u < 0.25 ? cham(x, y, f(34 * (1 - u * 4)), M.trang) : ''}</g>`
    },
  })
  Object.assign(NHAN_VAT, {
    lichtuong: vat('Lịch treo tường', 124, 130, goc([[-62, -130, 9], [62, -130, 9], [62, 0, 7], [-62, 0, 7]]), { x: 16, y: -109, to: 1.7 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -150], ve: vach('M-34-128L0-152L34-128', M.nau, 3.4) + cham(0, -152, 4.6, M.nghe) },
      { lop: 'than', thu: 0, goc: [0, -48], ve: hop(-54, -88, 54, -7, 4, '#e2d6bb') },
      { lop: 'than', thu: 1, goc: [0, -88], ve: '', song: (g, t) => { const i = DAU_BAY.findIndex((a) => t < a), n = i < 0 ? (t > TO_MOI ? 13 : 0) : i + 1; if (g.n !== n) { g.n = n; g.innerHTML = `<g>${n ? toThang(n > 12 ? 1 : n) : ''}</g>` } const z = n > 12 ? nay((t - TO_MOI) / 0.35) : 1, k = n === 12 ? len(t, 4.95, 0.3) : 0; g.firstChild.setAttribute('transform', `translate(-50 -88) rotate(${f((7 + 5 * S(t * 17)) * k)}) scale(${so(z)}) translate(50 88)`) } },
    ], { mau: { mau: M.cham } }),
  })
  Object.assign(CANH, {
    年: {
      lon: 4.75, dat: 850, D: 10.6, vai: { lich: { ai: 'lichtuong', x: 512 } },
      dien: ['0.9 lich nhin xuong', '1.3 lich nhin trai', '2 lich nhin phai', '2.7 lich nhin trai', '3.2 lich mat tron 1.7', '4.95 lich nhin xuong', '5.95 lich nhin len', '6.55 lich nhin ta', '6.6 lich mat vui 1', '7.7 lich nhin len', '8.3 lich mat vui 1.9'],
      PHAO: [[6.55, 220, 250, 160, '#f2b632'], [7.0, 800, 230, 165, M.hongNhat], [7.5, 512, 205, 140, '#8fd0c0'], [8.05, 190, 330, 135, '#8fd0c0'], [8.35, 836, 340, 135, '#f2b632'], [8.75, 512, 215, 165, M.hongNhat]],
      sua(the, ta, vai) {
        const p = the.lich, m = vai.lich.m, k = muot((ta - DEM_T) / 0.6); nin(m, p, ta, this.D); p.dat = 0; let g = 0; DAU_BAY.forEach((a, i) => { g += (i % 2 ? -1 : 1) * 2.6 * rung(ta, a, 15, 4) }); g += 4 * S(ta * 26) * khoang(ta, 5.35, 5.95, 0.1) + 3 * S((ta - 6.6) * 3.4) * khoang(ta, 6.6, 9.8, 0.4)
        // Treo trên đinh nên lắc quanh cái đinh. Đêm xuống thì lùi lại nhường trời cho pháo hoa.
        const h = p.hien = tron(1, 0.72, k), a = (g * PI) / 180, L = 152 * h; p.rot += g; p.dx -= S(a) * L; p.dy += (C(a) - 1) * L + tron(4, 12, k)
      },
      dung(x) {
        const n = x.el(x.sau, 'path', { d: 'M-20-20H1044V1044H-20Z', fill: DEM }), ph = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.lich.m
        return (ta, the, { hien }) => {
          n.style.opacity = f(muot((ta - DEM_T) / 0.5) * kep(hien) * 100) / 100; ph.innerHTML = this.PHAO.map((q) => DO_CANH.phaoHoa(ta, ...q)).join('')
          g.innerHTML = DAU_BAY.map((t0, i) => { const v = ta - t0; if (v <= 0 || v >= 1.1) return ''; const u = v / 1.1, sg = i % 2 ? 1 : -1, e = u * u * 0.55 + u * 0.45, cao = [70, 96, 30, 120, 55, 84][i % 6]; return `<g transform="translate(${f(sg * 235 * e + sg * 9 * S(u * 9))} ${f(-88 - cao * S(u * PI * 0.62) + 14 * u)}) rotate(${f(sg * (50 + 12 * (i % 3)) * e)}) scale(${so(1 - 0.45 * u)} ${so((1 - 0.45 * u) * (0.62 + 0.38 * C(u * 11)))}) translate(0 88)"><path d="M-54-88H54V-7H-54Z" fill="${GIAY}" stroke="${GIAY}" stroke-width="4" stroke-linejoin="round"/>${toThang(i + 1)}</g>` }).reverse().join(''); theo(g, m, the.lich, ta, this.D)
        }
      },
    },
  })

  /* ================= 周: bảy ngày một tuần ================= */
  const THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], NHAY_T = [-1, 1.35, 2.05, 2.75, 3.45, 4.3, 6.1], BAY_T = 0.46, CT = 32.4, cotX = (i) => (i - 3) * CT, LT = 3.9, DAT_T = 838
  const ngayT = (t) => { let i = 0; while (i < 6 && t >= NHAY_T[i + 1] + BAY_T * 0.8) i++; return i }
  Object.assign(NHAN_VAT, {
    lichtuan: vat('Lịch tuần', 236, 140, goc([[-118, -140, 8], [118, -140, 8], [118, 0, 7], [-118, 0, 7]]), { x: 16, y: -127, to: 1.75 }, () => [
      ...THU.map((c, i) => ({ lop: 'than', thu: i, goc: [cotX(i), -60], ve: hop(cotX(i) - CT / 2 + 1.3, -114, cotX(i) + CT / 2 - 1.3, -5, 3.5, i > 4 ? '#fbdf9f' : M.trang) + `<g transform="translate(${f(cotX(i))} -101)">${hop(-12.5, -8.5, 12.5, 8.5, 8.5, i > 4 ? M.cam : M.lam)}${chuSo(0, 5, 14, c, M.muc)}</g>`, song: (g, t) => { const q = ngayT(t) === i ? nay((t - NHAY_T[i] - BAY_T * 0.8) / 0.25) : 0, [vien, chu] = g.lastChild.children; vien.setAttribute('transform', `scale(${so(q)})`); vien.style.display = q > 0.02 ? '' : 'none'; chu.setAttribute('fill', q > 0.5 ? M.trang : i > 4 ? '#b0602c' : M.muc) } })),
    ], { mau: { mau: M.cham } }),
  })
  Object.assign(CANH, {
    周: {
      lon: LT, dat: DAT_T, D: 9.6, vai: { lich: { ai: 'lichtuan', x: 512, y: DAT_T + 22 }, muc: { x: 512 + cotX(0) * LT, y: DAT_T - 6, lon: 0.61, them: ['capsach cam'] } },
      dien: ['0.3 muc mat ngu 1', '1.4 muc nhin phai', '0.8 lich nhin muc', '2.8 lich nhin ta', '3.6 lich nhin phai', '2.75 muc mat vui 0.6', '3.5 muc mat vui 0.7', '4.3 muc nhin ta', '4.45 muc mat vui 1.5', '4.9 lich mat vui 1', '6.75 muc mat ngu 3', '6.6 lich nhin phai', '7.6 lich nhin ta', '7.7 lich mat ngu 1.5'],
      /** Chỗ người đứng (hoặc tâm người lúc nằm) ở từng ngày. */
      cho: [cotX(0) + 5, cotX(1), cotX(2), cotX(3), cotX(4), cotX(5) + 4, cotX(6) - 16],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m; nin(vai.lich.m, the.lich, ta, this.D); the.lich.dat = 0; p.nhinRot *= 0.4; let i = 0; while (i < 6 && ta >= NHAY_T[i + 1]) i++
        const u = i ? kep((ta - NHAY_T[i]) / BAY_T) : 1, X = tron(this.cho[Math.max(0, i - 1)], this.cho[i], muot(u)), cao = [0, 13, 18, 25, 34, 46, 26][i], tiep = (NHAY_T[i + 1] ?? 99) - ta, r = ta - NHAY_T[i] - BAY_T
        p.dx = ((X - cotX(0)) * LT) / m.s; if (u < 1) { p.dy -= S(u * PI) * cao; p.bong = S(u * PI) } else if (i) p.q += 0.13 * Math.exp(-r * 8) * C(r * 19) * (i < 5 ? 1 : 0.5); if (tiep > 0 && tiep < 0.22 && i < 5) p.q += 0.12 * S((1 - tiep / 0.22) * PI)
        // Đầu tuần uể oải, người xẹp xuống; mỗi ngày nhảy cao thêm một chút. Cuối tuần nằm ườn, sang chủ nhật trở mình một cái.
        p.q += 0.07 * (1 - muot((ta - 1.2) / 0.4)) * kep(ta / 0.4)
        const nam = i === 5 ? muot(u) : i > 5 ? 1 : 0, lat = i === 6 ? muot(u) : 0; if (nam > 0) { p.xoay = tron(-79 * nam, 79, lat); p.dy += 36 * nam - 4 * S(lat * PI); p.dat = 1 - nam; p.q += S(ta * 2.2) * 0.02 * nam; for (const [k, s] of [['T', -1], ['P', 1]]) p.tay[k] = phaTay(p.tay[k], { c: [s * 30, -88], k: 1.1, dai: 58, nghi: false }, nam) }
      },
      dung(x) {
        const m = x.vai.muc.m, C0 = NHAY_T[5] + 0.12, g = x.el(x.truoc, 'g'), z = x.el(x.truoc, 'g'); for (const q of m.mon.slice(-2)) q.sang = (t) => (t < C0 ? 1 : 0)
        g.innerHTML = mien(outline([[-27, -66, 0.6], [27, -66, 0.6], [42, -52], [43, -22], [33, -11, 0.7], [-33, -11, 0.7], [-43, -22], [-42, -52]]), M.cam, `stroke="${GIAY}" stroke-width="5" paint-order="stroke"`) + mien(goc([[-24, -40, 6], [24, -40, 6], [24, -17, 6], [-24, -17, 6]]), '#b0602c') + vach('M-12-66C-12-80 12-80 12-66', '#b0602c', 5) + cham(0, -40, 3.4, M.nghe)
        return (ta, the, { hien }) => {
          // Thứ bảy tới: cặp sách bay vèo về giữa tuần rồi nằm im đó.
          const u = kep((ta - C0) / 0.75), X = 512 + tron(cotX(4) + 10, cotX(2) + 6, u) * LT, Y = tron(DAT_T - 40, DAT_T + 10, u) - 820 * u * (1 - u) - 26 * Math.abs(rung(ta, C0 + 0.75, 11, 5)); g.style.display = ta > C0 ? '' : 'none'; g.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(-360 * u)} 0 -90) scale(${so(2.45 * Math.max(0.01, kep(hien)))})`)
          z.innerHTML = [0, 1, 2].map((i) => { const v = (ta - 6.95 - i * 0.55) / 1.7, k = v > 0 ? v % 1 : 0, o = v > 0 ? kep(k / 0.15) * kep((1 - k) / 0.3) * kep((9.2 - ta) / 0.2) : 0; return o <= 0 ? '' : chuSo(908 - 34 * k + 14 * S(k * 7), 640 - 190 * k, f(34 + 34 * k), 'z', M.cham, `opacity="${f(o * 10) / 10}"`) }).join('')
        }
      },
    },
  })

  /* ================= 岁: thêm một tuổi ================= */
  const THOI = [1.5, 3.75, 6], DAT_B = 862, MAU_NEN = [M.lam, M.cam, M.luc], DINH_NEN = -96
  Object.assign(NHAN_VAT, {
    banhnen: vat('Bánh sinh nhật cắm nến số', 128, 54, outline([[0, -54], [44, -52], [56, -44, 0.7], [57, -14], [54, -3, 0.7], [30, 0], [-30, 0], [-54, -3, 0.7], [-57, -14], [-56, -44, 0.7], [-44, -52]]), { x: 15, y: -20, to: 1.6 }, () => [
      { lop: 'sau', thu: 0, goc: [0, 0], ve: E(0, -2, 71, 7.5, M.trang) },
      { lop: 'ao', thu: 0, goc: [0, -50], ve: mien('M-64-60H64V-40C64-32 53-32 52-39C51-28 37-28 36-38C35-32 25-32 24-39C23-29 9-29 8-39C7-33-5-33-6-39C-7-27-22-27-23-38C-24-32-34-32-35-39C-36-29-51-29-52-39C-53-32-64-32-64-40Z', M.hong) },
      { lop: 'than', thu: 1, goc: [0, -50], ve: chamBi(M.trang, [[-44, -46, 3], [-22, -47, 3], [22, -47, 3], [44, -46, 3]]) },
      { lop: 'sau', thu: 2, goc: [0, -52], ve: '', song: (g, t) => {
        const n = t < THOI[0] + 0.95 ? 0 : t < THOI[1] + 0.95 ? 1 : 2, moi = n ? THOI[n - 1] + 0.95 : -1, z = n ? nay((t - moi) / 0.32) : 1, tat = THOI[n] + 0.42, w = khoang(t, THOI[n] + 0.12, tat + 0.02, 0.1), lua = t < tat ? kep((t - moi - 0.3) / 0.15) : 0, k = lua * (1 + 0.09 * S(t * 13) - 0.45 * muot((t - THOI[n] - 0.25) / 0.17)), Y = DINH_NEN - 7, x0 = n ? 0 : 2
        let d = `<g transform="translate(0 -50) scale(${so(z)}) translate(0 50)">${chuSo(0, -51, 62, n + 1, MAU_NEN[n], `stroke="${M.trang}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`)}${vach(`M${x0} ${DINH_NEN + 1}V${Y}`, M.muc, 2.6)}</g>`
        if (k > 0.05) d += `<g transform="translate(${x0} ${Y + 1}) rotate(${f(52 * w + 4 * S(t * 7))}) scale(${so(k)})">${mien('M0 1C-9-1-9-11-4-17C-2-20-1-24 0-28C5-22 9-15 8-7C7-1 3 1 0 1Z', '#f2a62e')}${mien('M0 0C-4-1-4-7 0-13C4-8 4-1 0 0Z', '#fff0b8')}</g>`
        const v = (t - tat) / 0.9; if (v > 0 && v < 1) d += `<g opacity="${f((1 - v) * 9) / 10}">${vach(`M${f(2 + 6 * v)} ${f(Y - 4 - 14 * v)}q6-6 1-12t3-12`, '#a89f90', 3.4)}</g>`; g.innerHTML = d } },
    ], { mau: { mau: M.kem }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    岁: {
      lon: 4.3, dat: DAT_B, D: 8.9, vai: { banh: { ai: 'banhnen', x: 700, lon: 0.95 }, em: { ai: 'emtrai', x: 250, lon: 0.96 } }, CO: [1, 1.17, 1.34, 1.52],
      dien: ['0.7 em nhin phai', '1 banh nhin em', '2.7 em nhin ta', '2.75 em mat vui 0.6', '3.4 em nhin phai', '4.95 em nhin ta', '5 em mat vui 0.6', '5.6 em nhin phai', '2.6 banh nhin len', '3.5 banh nhin em', '4.85 banh nhin len', '5.8 banh nhin em', '7.2 em nhin ta', '7.25 em mat vui 1.2', '7.1 banh nhin ta', '7.2 banh mat vui 1.3', '7.3 em nhay 1 14'],
      co(t) { return THOI.reduce((c, a, i) => c + (this.CO[i + 1] - this.CO[i]) * nay((t - a - 0.62) / 0.45), 1) },
      sua(the, ta, vai) {
        const p = the.em; nin(vai.banh.m, the.banh, ta, this.D); p.hien = this.co(ta)
        for (const a of THOI) { const u = ta - a, hit = khoang(u, -0.42, 0.06, 0.16), tho1 = khoang(u, 0.04, 0.55, 0.12); p.rot += -8 * hit + 13 * tho1; p.q += -0.1 * hit + 0.05 * tho1; if (u > -0.05 && u < 0.5) p.mat = 'ngu'; p.tay.T = phaTay(p.tay.T, { c: [-34, -28], k: 1.2, nghi: false }, hit); p.q -= 0.09 * S(kep((u - 0.62) / 0.4) * PI); the.banh.rot += 1.6 * rung(ta, a + 0.3, 20, 6); the.banh.q += 0.05 * rung(ta, a + 0.95, 22, 6) }
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), v = x.el(x.sau, 'g'), m = x.vai.em.m, b = x.vai.banh.m, cao = (k) => DAT_B - 113 * m.s * k
        return (ta, the, { hien }) => {
          const [X1, Y1] = b.raSan(the.banh, [-6, DINH_NEN - 16]), [X0, Y0] = m.raSan(the.em, [36, -42])
          // Phù: ba luồng gió bay từ miệng tới ngọn nến.
          g.innerHTML = THOI.map((a) => [0, 1, 2].map((i) => { const u = (ta - a - 0.05 - i * 0.05) / 0.5; if (u <= 0 || u >= 1) return ''; const q = (t) => { const w = kep(t); return `${f(tron(X0, X1, w))} ${f(tron(Y0, Y1, w) + (i - 1) * tron(10, 30, w) + 9 * S(w * 9 + i))}` }, h = kep(u * 1.5), d = kep(u * 1.5 - 0.5); let s = 'M' + q(d); for (let k = 1; k <= 7; k++) s += 'L' + q(tron(d, h, k / 7)); return vach(s, M.trang, 9) }).join('')).join('')
          // Vạch đo chiều cao trên tường: mỗi tuổi thêm một vạch.
          const h = kep(hien); v.innerHTML = h < 0.02 ? '' : `<g opacity="${f(h * 10) / 10}">${vach(`M66 ${DAT_B}V${f(tron(DAT_B, 250, h))}`, '#cbb78f', 6) + this.CO.map((k, i) => { const z = i ? nay((ta - THOI[i - 1] - 0.95) / 0.3) : 1; return z > 0.02 ? vach(`M66 ${f(cao(k))}h${f((i ? 58 : 34) * z)}`, i ? M.cam : '#cbb78f', 8) : '' }).join('')}</g>`
        }
      },
    },
  })

  /* ================= 龄: bốn lứa tuổi ================= */
  Object.assign(NHAN_VAT, {
    embe: {
      ten: 'Mực em bé', cao: 0.42, than: { w: 1.16, h: 0.72, seed: 61, n: 4 }, mat: { y: -44, x: 13, to: 1.5 }, vayGoc: [58, -54], vai: [22, -28],
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -14], ve: mien('M-50-19Q0-7 50-19V14H-50Z', M.trang) }, { lop: 'than', thu: 1, goc: [0, -14], ve: cham(-14, -9.5, 2.6, M.nghe) + cham(14, -9.5, 2.6, M.nghe) },
        { lop: 'truoc', thu: 1, goc: [0, -88], lac: 1.2, ve: vach('M-1-86C-4-98 8-106 13-98C16-92 8-88 6-94', M.muc, 4) },
        { lop: 'mat', thu: 2, goc: [0, -29], theo: 0.9, ve: E(0, -29, 12, 7.5, M.lam) + `<circle cx="0" cy="-24" r="5.5" fill="none" stroke="${M.trang}" stroke-width="2.8"/>` + cham(0, -29, 3.4, M.trang), dong: (t) => `translate(0 ${f(1.6 * Math.max(0, S(t * 9)) * kep(S(t * 1.3) * 3))})` },
      ],
    },
  })
  const LUOT = [1.15, 2.75, 4.35, 5.95], TUOI = ['be', 'em', 'bo', 'ong']
  Object.assign(CANH, {
    龄: {
      lon: 3.25, dat: 742, D: 9.6, vai: { ong: { x: 776, y: 756, lon: 0.98 }, bo: { x: 534, y: 756, lon: 0.98 }, em: { ai: 'emtrai', x: 312, y: 756, lon: 1.04 }, be: { ai: 'embe', x: 146, y: 756, lon: 1.08 } },
      dien: ['1.2 be nhin ta', '1.5 be nhay 1 12', '2.7 be nhin em', '2.85 em nhay 1 18', '3.3 em mat vui 0.7', '2.8 em nhin ta', '4.3 em nhin bo', '4.45 bo gat', '4.75 bo mat vui 0.8', '5.8 bo nhin ong', '6.05 ong gat', '6.4 ong mat vui 0.8', '4.3 be nhin phai', '7.5 ong nhin ta', '7.4 bo nhin ta', '7.3 em nhin ta', '7.2 be nhin ta', '7.75 be mat vui 1.1', '7.85 em mat vui 1.1', '7.95 bo mat vui 1.1', '8.05 ong mat vui 1.1'],
      sua(the, ta) { LUOT.forEach((a, i) => { the[TUOI[i]].hien = 1 + 0.07 * khoang(ta, a, a + 1.5, 0.2) }) },
      dung(x) {
        // Tới lượt ai thì cả người nháy đỏ: thân, áo, tay, chân; mặt và đồ đội vẫn giữ nguyên.
        const L = TUOI.map((t, i) => { const m = x.vai[t].m, r = x.el(m.gAo, 'path', { d: 'M-90-150H90V20H-90Z', fill: M.son }); return { m, r, nhap: nhapDo(LUOT[i], LUOT[i] + 1.55) } })
        return (ta) => { for (const { m, r, nhap } of L) { const q = nhap(ta); r.style.opacity = f(q * 100) / 100; r.style.display = q > 0.01 ? '' : 'none'; m.gThan.style.opacity = f((1 - q) * 100) / 100; const c = q > 0.01 ? pha('var(--muc)', M.son, q) : ''; m.ink.style.fill = c; for (const t of Object.values(m.tay)) { t.da.style.fill = c; if (t.ao) t.ao.style.fill = c && pha(m.d.tay.mau.ao, M.son, q) } } }
      },
    },
  })

  /* ================= 寿: chúc thọ ================= */
  const AO_THO = '#7a4a86'
  Object.assign(NHAN_VAT, {
    cuTho: {
      ten: 'Mực cụ', cao: 0.94, than: { w: 1.04, h: 0.96, seed: 63 }, mat: { y: -66, x: 12.5, to: 1.25 }, vai: [22, -42], tay: { mau: { ao: AO_THO, cuon: M.nghe, rong: [5.6, 8.6] } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-47, AO_THO) + vach('M-70-41Q0-33 70-41', M.nghe, 4) + chamBi('#9d6fa8', [[-22, -26, 4], [22, -26, 4], [-14, -12, 4], [14, -12, 4]]) },
        { lop: 'truoc', thu: 1, goc: [0, -90], vien: 1, ve: doi(() => mien('M22-108C31-106 37-98 38-90C42-86 41-80 37-79C38-74 33-71 30-73C26-76 25-84 26-90C27-97 26-103 22-108Z', M.trang)) },
        { lop: 'mat', thu: 2, goc: [0, -56], lac: 0.9, theo: 0.6, ve: mien('M0-56C-7-60-17-59-23-54C-30-44-28-30-24-18C-21-8-14-3-9 7C-6 3-3 9 0 15C3 9 6 3 9 7C14-3 21-8 24-18C28-30 30-44 23-54C17-59 7-60 0-56Z', M.trang) + vach('M-12-40Q-13-22-7-8M12-40Q13-22 7-8M0-44Q-1-24 0-2', '#d8cfbd', 2), dong: (t) => { const k = khoang(t, 3.9, 5.6, 0.25) + khoang(t, 6.6, 7.6, 0.2); return `rotate(${f(5 * S(t * 24) * k)} 0 -56) translate(0 ${f(-1.6 * Math.abs(S(t * 12)) * k)})` } },
        { lop: 'mat', thu: 1, goc: [0, -74], theo: 0.8, ve: vach('M-22-77C-18-83-10-83-6-80M22-77C18-83 10-83 6-80', M.trang, 4.6) + vach('M-8-95Q0-98 8-95', '#6b6459', 2) },
      ],
    },
  })
  Object.assign(CANH, {
    寿: {
      lon: 4.2, dat: 866, D: 9, vai: { cu: { ai: 'cuTho', x: 512, y: 716, lon: 1.1, the: { T: 'ep', P: 'ep' } }, dao: { ai: 'quadao', x: 600, y: 772, lon: 0.5 }, em: { ai: 'emtrai', x: 176, y: 890, lon: 1.02 }, gai: { ai: 'emgai', x: 852, y: 890, lon: 0.98, the: { P: 'ep' } } },
      dien: ['1.1 em nhin cu', '1.15 gai nhin cu', '1.3 cu nhin em', '1.8 em cui P 26 0.95', '1.95 gai cui T 26 0.95', '2.6 cu nhin gai', '3.5 cu nhin ta', '3.9 cu mat vui 1.7', '3.6 em nhin cu', '3.7 gai nhin cu', '4.4 em mat vui 1', '4.5 gai mat vui 1', '5.7 em cui P 20 0.4', '5.75 gai cui T 20 0.4', '5.8 cu nhin ta', '6.6 cu mat vui 1.1', '7.6 em nhin ta', '7.7 gai nhin ta', '7.7 em mat vui 0.9', '7.8 gai mat vui 0.9', '1 dao nhin len', '3.9 dao mat tron 0.5', '4.45 dao mat vui 1.3', '6.6 dao mat vui 1.2'],
      sua(the, ta, vai) {
        const c = the.cu, d = the.dao, cuoi = khoang(ta, 3.9, 5.6, 0.25) + khoang(ta, 6.6, 7.6, 0.2); c.dat = 0; d.dat = 0; c.q += 0.022 * Math.abs(S(ta * 12)) * cuoi; c.rot -= 3 * cuoi; d.nhinRot *= 0.4; d.dy -= 3 * Math.abs(S(ta * 12)) * cuoi; d.rot += 2 * S(ta * 12) * cuoi
        // Hai tay ôm lấy quả đào.
        for (const [k, q, dai] of [['T', [-34, -16], 60], ['P', [49, -42], 62]]) tayToi(vai, the, 'cu', k, vai.dao.m.raSan(d, q), 1, { k: 0.9, dai })
        // Cúi sâu quá, mũ sụp xuống mắt; đứng lên lấy tay đẩy lại.
        const day = khoang(ta, 3.42, 3.95, 0.14); if (day > 0) the.em.tay.P = phaTay(the.em.tay.P, { c: [44, -78], k: 0.9, dai: 58, nghi: false }, day)
        for (const k of ['em', 'gai']) { const p = the[k], g = ((p.rot + p.nhinRot) * PI) / 180, a = C(g), b = S(g); p.chan = (i, [X, Y]) => [X * a + Y * b, Y * a - X * b] }
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), G = '#8f5a34', D2 = '#6f4326', v = x.vai, mu = v.em.m.mon.find((q) => q.lop === 'truoc'), tay = document.createElementNS(NS, 'g'), T = ['T', 'P'].map((k) => [k, x.el(tay, 'path', { fill: 'var(--muc)', stroke: 'var(--giay)', 'stroke-width': 2, 'paint-order': 'stroke' })]); v.dao.m.g.after(tay)
        v.gai.m.mon.find((q) => q.lop === 'cam').sang = () => 0 // chúc thọ thì cất kẹo mút
        mu.dong = (t) => { const k = muot((t - 2.25) / 0.25) * (1 - nay((t - 3.55) / 0.22)); return `translate(${f(3 * k)} ${f(25 * k)}) rotate(${f(7 * k)} 0 -80)` }
        // Ghế bành: lưng cao, hai tay vịn, nệm.
        g.innerHTML = '<ellipse class="dat" cx="0" cy="0" rx="86" ry="7"/>' + hop(-60, -14, -46, 0, 3, D2) + hop(46, -14, 60, 0, 3, D2) + mien(goc([[-56, -158, 26], [56, -158, 26], [60, -12, 6], [-60, -12, 6]]), G) + mien(goc([[-44, -147, 19], [44, -147, 19], [46, -40, 4], [-46, -40, 4]]), '#e9c98d') + hop(-60, -46, 60, -24, 8, '#d9ae62') + hop(-76, -76, -52, -10, 10, G) + hop(52, -76, 76, -10, 10, G) + hop(-60, -26, 60, -10, 4, D2)
        return (ta, the, { hien }) => {
          const h = kep(hien); g.setAttribute('transform', `translate(512 866) scale(${so(3.85 * (0.6 + 0.4 * h))} ${so(3.85 * Math.max(0.01, nay(hien)))})`); g.style.display = h > 0.01 ? '' : 'none'
          tay.setAttribute('transform', `matrix(${v.cu.m.maTran(the.cu).map(so).join(' ')})`); for (const [k, e] of T) { const q = the.cu.tay[k], s = k === 'T' ? -1 : 1, [cx, cy] = q.c; e.setAttribute('d', h > 0.3 ? khucTua([cx + s * 13, cy - 3], [cx + s * 3, cy + 1], [cx - s * 9, cy + 7], (t) => 4 + 1.6 * S(t * PI)) : '') }
        }
      },
    },
  })

  /* ================= 节: đèn lồng và múa lân ================= */
  Object.assign(DO_CANH, {
    /** Đèn lồng đỏ, treo ở (0, 0), thân cao 74, dây dài l, có tua vàng. */
    denlong: (l = 40) => vach(`M0 0V${l}`, M.nau, 3.4) + vach(`M0 ${l + 74}V${l + 92}M-5 ${l + 84}V${l + 106}M0 ${l + 84}V${l + 110}M5 ${l + 84}V${l + 106}`, M.nghe, 3.4) + E(0, l + 40, 45, 32, M.son) + vach(`M-15 ${l + 10}Q-30 ${l + 40}-15 ${l + 70}M15 ${l + 10}Q30 ${l + 40} 15 ${l + 70}`, '#a02c22', 3) + hop(-17, l + 3, 17, l + 12, 3, M.nghe) + hop(-17, l + 68, 17, l + 77, 3, M.nghe) + vach(`M-33 ${l + 34}Q-31 ${l + 25}-25 ${l + 21}`, '#ec7f6c', 4.4),
  })
  const NHIP = 0.5, HA_MIENG = (t) => (khoang(t, 1, 4.1, 0.2) + khoang(t, 6.2, 8.2, 0.2)) * Math.abs(S(((t - 1) / NHIP) * PI)), LO_MAT = [4.55, 6]
  Object.assign(NHAN_VAT, {
    conlan: vat('Con lân', 150, 132, outline([[0, -140, 0.5], [9, -126, 0.6], [34, -121], [48, -112, 0.5], [70, -118, 0.4], [66, -94, 0.6], [68, -70], [74, -44], [66, -28, 0.7], [60, -14, 0.6], [45, -10, 0.7], [30, 0, 0.7], [15, -5, 0.7], [0, 4, 0.7], [-15, -5, 0.7], [-30, 0, 0.7], [-45, -10, 0.7], [-60, -14, 0.6], [-66, -28, 0.7], [-74, -44], [-68, -70], [-66, -94, 0.6], [-70, -118, 0.4], [-48, -112, 0.5], [-34, -121], [-9, -126, 0.6]]), { x: 24, y: -76, to: 2 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -20], ve: mien('M-90-34Q0-52 90-34V20H-90Z', M.trang) + vach('M-52-30L-49-14M-34-34L-33-10M-17-36L-17-14M0-37V-8M17-36L17-14M34-34L33-10M52-30L49-14', '#ddd2bc', 2.8) },
      { lop: 'than', thu: 1, goc: [0, -50], ve: mien(outline([[-44, -52], [0, -60], [44, -52], [48, -40, 0.7], [36, -27], [0, -21], [-36, -27], [-48, -40, 0.7]]), '#6d1f1a'), dong: (t) => `translate(0 -54) scale(1 ${so(0.18 + 0.82 * HA_MIENG(t))}) translate(0 54)` },
      { lop: 'than', thu: 1, goc: [0, -54], ve: mien('M-50-56Q0-70 50-56Q53-48 46-46Q0-56-46-46Q-53-48-50-56Z', M.trang) + mien(outline([[0, -72], [13, -66], [11, -57], [0, -55], [-11, -57], [-13, -66]]), M.luc) },
      { lop: 'mat', duoiMat: 1, theo: 0, thu: 2, goc: [0, -78], ve: doi(() => cham(24.5, -77, 17.5, '#c93a2e') + cham(24.5, -77, 14, M.trang)) },
      { lop: 'than', thu: 2, goc: [0, -98], ve: doi(() => mien('M7-96C16-108 36-108 46-94C36-99 20-97 10-88Z', M.trang) + cham(58, -106, 5.5, M.hongNhat) + cham(59, -56, 8.5, M.luc)) + cham(0, -110, 9, M.luc) + cham(0, -110, 4.6, M.trang) },
    ], { mau: { mau: '#efae34' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    节: {
      lon: 3.75, dat: 872, D: 9.2, vai: { muc: { x: 512, y: 872, lon: 0.9, rieng: 1 }, lan: { ai: 'conlan', x: 512, y: 812, lon: 0.94 }, em: { ai: 'emtrai', x: 156, y: 896, lon: 1 }, gai: { ai: 'emgai', x: 874, y: 896, lon: 1, the: { P: 'ep' } } },
      dien: ['0.9 em nhin lan', '0.95 gai nhin lan', '1.5 em mat vui 1.2', '1.9 gai mat vui 1.2', '4.7 em mat tron 0.8', '4.75 gai mat tron 0.8', '5.6 em mat vui 1.4', '5.7 gai mat vui 1.4', '7.6 em nhin ta', '7.7 gai nhin ta', '7.9 em mat vui 0.9', '7.95 gai mat vui 0.9', '1.2 lan nhin em', '2.2 lan nhin gai', '3.2 lan nhin ta', '4.6 lan nhin len', '6.1 lan nhin ta', '6.6 lan nhin gai', '7.2 lan nhin em', '7.8 lan nhin ta', '4.75 muc nhin trai', '5.1 muc nhin phai', '5.35 muc nhin ta', '5.45 muc mat vui 0.5'],
      sua(the, ta, vai) {
        const l = the.lan, m = the.muc, mua = khoang(ta, 0.95, 4.1, 0.25) + khoang(ta, 6.2, 8.2, 0.3), b = ((ta - 1) / NHIP) * PI, k = khoang(ta, LO_MAT[0], LO_MAT[1], 0.22), nhay1 = xung(ta, 3.95, 4.4); nin(vai.lan.m, l, ta, this.D)
        m.hien = ta > 0.45 && ta < this.D - 0.25 ? 1 : 0; const X = 24 * S(b / 2) * mua, Y = 13 * Math.abs(S(b)) * mua + 20 * nhay1; l.dat = 0; l.nhinRot = 0
        l.dx += X * 0.9; l.dy -= Y; l.rot += 9 * S(b / 2 + 0.5) * mua; l.q += 0.05 * C(b * 2) * mua; m.dx += X; m.dy -= Y; m.bong = kep(Y / 14); m.rot += 4 * S(b / 2) * mua
        // Nhấc đầu lân lên: bên dưới là một con mực đang thở hổn hển.
        l.dy -= 60 * k; l.rot -= 6 * k; m.q += 0.02 * Math.abs(S(ta * 9)) * k; if (k > 0) for (const [t, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, 'muc', t, vai.lan.m.raSan(l, [s * 40, -4]), k, { k: 0.5 })
        // Vỗ tay theo nhịp trống.
        const vo = khoang(ta, 1, 8.1, 0.25); for (const [t, d] of [['em', 0], ['gai', 0.6]]) { const o = Math.abs(S(b + d)), p = the[t]; for (const [k2, s] of [['T', -1], ['P', 1]]) p.tay[k2] = phaTay(p.tay[k2], { c: [s * (4 + 21 * o) + 2, -34 - 3 * o], k: 1.15, dai: 48, tr: 1, nghi: false }, vo); p.q += 0.025 * (1 - o) * vo }
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), DL = [[104, 30, 1.18], [306, 6, 1], [512, 40, 1.3], [718, 6, 1], [920, 30, 1.18]]; g.innerHTML = vach('M-20 26Q104 62 210 30Q306 58 410 30Q512 62 614 30Q718 58 814 30Q920 62 1044 26', M.nau, 5) + DL.map(([, l]) => `<g>${DO_CANH.denlong(l)}</g>`).join(''); const L = [...g.children].slice(1)
        x.vai.gai.m.mon.find((q) => q.lop === 'cam').sang = () => 0 // hai tay bận vỗ, cất kẹo mút đi
        return (ta, the, { hien }) => { g.setAttribute('transform', `translate(0 ${f(-330 * (1 - hien))})`); g.style.display = hien > 0.01 ? '' : 'none'; L.forEach((e, i) => e.setAttribute('transform', `translate(${DL[i][0]} 40) rotate(${f(5 * S(ta * 1.9 + i * 1.3) + 5 * rung(ta, 4.4, 9, 2.2))}) scale(${DL[i][2]})`)) }
      },
    },
  })

  /* ================= 秒: đồng hồ bấm giờ ================= */
  const TICH = [0.85, 0.42], CHAM_DICH = 4.2, DICH = 704, TB = -62, nacGiay = (t) => { const u = (Math.min(t, CHAM_DICH) - TICH[0]) / TICH[1]; if (u <= 0) return 0; const n = Math.floor(u), v = (u - n) * TICH[1]; return (n + nay(v / 0.13)) * 12 + 5 * rung(t, CHAM_DICH, 40, 9) }
  Object.assign(NHAN_VAT, {
    donghobam: vat('Đồng hồ bấm giờ', 128, 146, goc([[-11, -146, 5], [11, -146, 5], [11, -134, 2], [7, -132, 1], [7, -124, 1], [26, -118, 16], [40, -110, 6], [47, -118, 4], [56, -109, 4], [49, -101, 6], [62, -76, 22], [62, -48, 26], [44, -16, 26], [16, 0, 24], [-16, 0, 24], [-44, -16, 26], [-62, -48, 26], [-62, -76, 22], [-46, -108, 26], [-24, -122, 16], [-7, -124, 1], [-7, -132, 1], [-11, -134, 2]]), { x: 19, y: TB + 17, to: 1.85 }, () => [
      { lop: 'than', thu: 0, goc: [0, TB], ve: cham(0, TB, 52, M.trang) },
      { lop: 'than', thu: 1, goc: [0, TB], ve: vach(Array.from({ length: 60 }, (_, i) => { const a = (i * PI) / 30, r = i % 5 ? 45 : 41; return `M${f(S(a) * r)} ${f(TB - C(a) * r)}L${f(S(a) * 48)} ${f(TB - C(a) * 48)}` }).join(''), '#a59d8f', 1.5) + [[0, 60], [90, 15], [180, 30], [270, 45]].map(([g, n]) => { const a = (g * PI) / 180; return chuSo(S(a) * 31, TB - C(a) * 31 + 4.5, 12.5, n, M.muc) }).join('') },
      { lop: 'than', thu: 2, goc: [0, TB], ve: vach(`M0 ${TB + 11}V${TB - 45}`, M.son, 2.8) + cham(0, TB, 4.6, M.son), dong: (t) => `rotate(${f(nacGiay(t))} 0 ${TB})` },
      { lop: 'than', thu: 1, goc: [0, -140], ve: hop(-12, -147, 12, -134, 5, '#a86a1c'), dong: (t) => `translate(0 ${f(6 * xung(t, CHAM_DICH - 0.03, CHAM_DICH + 0.3))})` },
    ], { mau: { mau: '#dda033' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    秒: {
      lon: 4.35, dat: 760, D: 8.4, vai: { dh: { ai: 'donghobam', x: 384, y: 724 }, muc: { x: 172, y: 908, lon: 0.68, cuoi: { x: 854 } } },
      dien: ['1 dh nhin len', '1.9 dh nhin ta', '2.6 dh nhin muc', '0.8 muc nhin dh', '2.5 muc nhin phai', '4.05 dh nhin phai', '4.2 dh mat tron 0.8', '5.2 dh nhin ta', '5.4 dh mat vui 1.5', '5 muc nhin trai', '5.6 muc mat vui 1.3', '7.1 muc nhin ta'],
      /** Chỗ con mực trên đường chạy: nhanh dần, qua vạch thì phanh lại. */
      chay(t) { const u = kep((t - 3.25) / 1.45); return 172 + 682 * (u < 0.65 ? 1.745 * u * u : tron(0.737, 1, 1 - (1 - (u - 0.65) / 0.35) ** 2.6)) },
      sua(the, ta, vai) {
        const d = the.dh, p = the.muc, m = vai.muc.m, nac = Math.floor((ta - TICH[0]) / TICH[1]); nin(vai.dh.m, d, ta, this.D); if (nac >= 0 && ta < CHAM_DICH) d.rot += (nac % 2 ? 1.5 : -1.5) * rung(ta, TICH[0] + nac * TICH[1], 34, 9)
        d.q += 0.07 * rung(ta, CHAM_DICH, 26, 6)
        const X = this.chay(ta), v = (this.chay(ta + 0.02) - this.chay(ta - 0.02)) / 0.04, nhanh = kep(v / 300); DO_CANH.diBo(p, (X - 172) / m.s, nhanh, 62)
        // Khom người lấy đà, lao đi, rồi phanh lại ngả người ra sau.
        const da = khoang(ta, 2.65, 3.3, 0.25), ph = xung(ta, 4.25, 4.95); p.q += 0.11 * da; p.rot += -7 * da + 17 * nhanh * (1 - ph) - 13 * ph; p.dx -= 2 * da; if (nhanh > 0) { p.tay.T = phaTay(p.tay.T, { c: [-52, -34 + 8 * S(ta * 30)], k: 0.5, nghi: false }, nhanh); p.tay.P = phaTay(p.tay.P, { c: [-20, -26], k: 0.8, nghi: false }, nhanh * 0.8) }
        p.q += 0.035 * Math.max(0, S(ta * 11)) * khoang(ta, 4.9, 5.6, 0.2)
        const vui = khoang(ta, 5.6, 7, 0.25); p.tay.P = phaTay(p.tay.P, THE_TAY.gio(1), vui); p.tay.T = phaTay(p.tay.T, THE_TAY.gio(-1), vui); p.dy -= 9 * Math.abs(S((ta - 5.6) * 8)) * vui
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), Y0 = 826, Y1 = 950, k = (y) => (y - Y0) / (Y1 - Y0), vX = (c, y) => DICH - 22 + c * tron(26, 34, k(y)) - 26 * k(y)
        let o = ''; for (let c = 0; c < 2; c++) for (let r = 0; r < 5; r++) { const a = Y0 + r * 24.8, b = a + 24.8; o += mien(`M${f(vX(c, a))} ${f(a)}L${f(vX(c + 1, a))} ${f(a)}L${f(vX(c + 1, b))} ${f(b)}L${f(vX(c, b))} ${f(b)}Z`, (c + r) % 2 ? M.muc : M.trang) }
        const co = (t) => { let d = ''; const W = 150, H = 100, n = 6, q = (i, j) => [DICH + 8 + (i * W) / n, 498 + (j * H) / 4 + 7 * S(t * 4 - i * 0.9) * (i / n)]; for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) d += mien('M' + [q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)].map((p) => p.map(f).join(' ')).join('L') + 'Z', (i + j) % 2 ? M.muc : M.trang); return d }
        s.innerHTML = `<path d="M-20 ${Y0 - 14}H1044V1044H-20Z" fill="#d9c7a0"/><g></g><g></g>`; const [nen, vachD, la] = s.children; vachD.innerHTML = o
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien); nen.style.opacity = h; vachD.style.opacity = h; la.innerHTML = z < 0.02 ? '' : `<g transform="translate(${DICH} ${Y0}) scale(${so(z)}) translate(${-DICH} ${-Y0})">${vach(`M${DICH + 4} ${Y0 + 6}V492`, M.nau, 10)}${co(ta + 0.5 * khoang(ta, CHAM_DICH, 5.4, 0.3) * S(ta * 9))}</g>`
          const X = this.chay(ta), v = kep((X - this.chay(ta - 0.05)) / 34); let d = v > 0.05 ? [[-140, 640, 150], [-165, 716, 210], [-130, 792, 170], [-150, 862, 120]].map(([a, y, l]) => vach(`M${f(Math.max(30, X + a - l * v))} ${y}H${f(Math.max(30, X + a))}`, M.trang, 11, `opacity="${f(v * 9) / 10}"`)).join('') : ''
          for (let i = 0; i < 5; i++) { const u = (ta - 4.3 - i * 0.06) / 0.75; if (u > 0 && u < 1) d += cham(f(850 + i * 12 + 70 * u), f(902 - 26 * S(u * PI) - i * 3), f((15 + 9 * (i % 3)) * S(u * PI) ** 0.6 + 0.1), '#c9b68c') }
          // Tích tích: hai nét nhỏ loé hai bên núm sau mỗi nấc. Bấm dừng: bốn tia cam.
          if (ta > TICH[0] && ta < CHAM_DICH) { const w = 1 - ((ta - TICH[0]) % TICH[1]) / 0.22; if (w > 0.05) d += `<g opacity="${f(w * 10) / 10}">${vach('M308 116L280 92M296 146L262 138M460 116L488 92M472 146L506 138', M.trang, 11)}</g>` }
          const w = (ta - CHAM_DICH) / 0.4; if (w > 0 && w < 1) d += `<g opacity="${f((1 - w) * 10) / 10}">${vach([-70, -35, 35, 70].map((a) => { const r = (a * PI) / 180, l = 62 + 50 * w, q = (n) => `${f(384 + S(r) * n)} ${f(132 - C(r) * n * 0.62)}`; return `M${q(l)}L${q(l + 34)}` }).join(''), M.cam, 12)}</g>`
          g.innerHTML = d
        }
      },
    },
  })
}
