/* 3. BẠN BÈ, CON NGƯỜI: nhân vật, đồ vật và cảnh của nhóm.
   Dùng chung cho nhóm khác: NHAN_VAT.cogiao, hoctro, hoctro2, hoctro3, mucnho; DO_CANH.bang, datBang, diBo, khoacVai, tanChuyen; DO_THEM.kiem. */

/* ================= Tư thế tay ================= */
Object.assign(THE_TAY, {
  /** tay người buông xuôi (Cậu bé) */
  buong: (s) => ({ c: [s * 27, -31], k: 0.7, dai: 31, nghi: false }),
  /** khép sát thân, cho hàng đông người */
  khep: (s) => ({ c: [s * 31, -10], k: 0.5, dai: 36 }),
  /** chào kiểu bộ đội: đầu tua đặt lên cạnh đầu */
  chaohang: (s) => ({ c: [s * 25, -83], k: 1, dai: 54, tr: 1, nghi: false }),
  /** tay cầm kẹo thấp, không che mặt, không chạm vành mũ */
  keoxa: (s) => ({ c: [s * 57, -29], k: 0.8 }),
  /** ôm rổ trước bụng */
  bung: (s) => ({ c: [s * 20, -17], k: 1.1, dai: 46, tr: 1 }),
  /** ban phước */
  phuoc: (s) => ({ c: [s * 46, -84], k: 1, dai: 56, nghi: false }),
  /** tay ma lơ lửng */
  ma: (s) => ({ c: [s * 47, -44], k: 1.1, dai: 46, nghi: false }),
  /** giơ hai tay doạ */
  hu: (s) => ({ c: [s * 50, -84], k: 1, dai: 56, nghi: false }),
  /** đưa tay mời */
  moi: (s) => ({ c: [s * 60, -44], k: 0.5, dai: 46 }),
  /** thủ thế cầm kiếm */
  thu: (s) => ({ c: [s * 47, -50], k: 0.8 }),
})

/* ================= Đồ cầm, đồ mặc, nhân vật ================= */
{
  /** Mũ lưỡi trai, gốc ở giữa vành mũ. */
  const muLuoiTrai = (m, dam, truoc) => mien('M-31 0C-32-26-15-41 3-41C20-41 32-27 31-1C12 6-14 6-31 0Z', m) + (truoc ? mien('M6-40.500C20-38 31-26 30.500-2C24 1 16 2.500 9 3C14-12 13-28 6-40.500Z', truoc) : '') + mien('M27-11C43-12 57-5 61 4C61 8 57 9.500 52 8.500C41 5 22 6 7 5C5-3 14-11 27-11Z', m) + vach('M8 4C20 0 37 0 52 7', dam, 1.8) + cham(3, -41, 3.4, dam)
  const toc = '#5a3a24', tocDam = '#432a19', vo = '#8c2a22'
  const hoaHong = vach('M0 9C1-4-1-14 0-27', '#46703a', 3) + mien('M0-9C6-19 15-20 20-17C16-9 8-6 0-9Z', M.luc) + mien(outline([[0, -53, 0.7], [9, -52], [15, -42], [11, -30], [0, -25], [-11, -30], [-15, -42], [-9, -52]]), M.son) + vach('M-9-43C-7-51 6-51 7-43C7-36-4-36-4-42M-14-39C-9-31 7-30 14-39', vo, 2)

  const KIEM = `<g>${mien('M-4.500-14L-4.200-66L0.500-76L4.600-65L4.500-14Z', M.trang)}${mien('M0.400-14V-75L4.600-65L4.500-14Z', '#d3ccbd')}${vach('M0 8V-9', M.nau, 6.4)}${vach('M-11-13Q0-10 11-13', M.nghe, 5)}${cham(0, 11, 3.6, M.nghe)}</g>`
  Object.assign(DO_THEM, {
    /** hoahong P: bông hồng đỏ trong tay. */
    hoahong: (k, tay) => [{ lop: 'cam', thu: 2, tay, lac: 0.8, vien: 1, ve: `<g transform="rotate(${tay === 'P' ? 10 : -10}) scale(1.12)">${hoaHong}</g>` }],
    /** notoc hong -114: nơ trên đầu, tên màu trong MAU_SAC, độ cao. */
    notoc: (k, m = 'son', y = -114) => [{ lop: 'truoc', thu: 2, goc: [0, +y], lac: 1, vien: 1, ve: `<g transform="translate(1 ${y}) rotate(-4)">${no(1.12, M[m], M.trang)}</g>` }],
    /** bangdau son T: băng vải buộc trán, đuôi vải bay sang bên trái. */
    bangdau: (k, m = 'son', ben = 'T') => [{ lop: 'sau', thu: 1, goc: [0, -72], lac: 1.4, vien: 1, ve2: (t) => S(t * 5) * 4, ve: `<g transform="scale(${-phia(ben)} 1)">${mien('M-22-76C-34-81-40-72-51-77C-46-70-48-66-53-62C-42-59-33-66-22-68Z', M[m])}</g>` }, { lop: 'ao', thu: 1, goc: [0, -70], ve: mien('M-50-79Q0-63 50-79V-69Q0-52-50-69Z', M[m]) }],
    /** Kiếm của cảnh 敌: xoay theo nhịp đấu do cảnh đặt ở DO_THEM.kiemdau.goc. */
    kiemdau: (k, tay) => [{ lop: 'cam', thu: 2, tay, vien: 1, ve: KIEM, dong: (t) => `rotate(${f((tay === 'P' ? 1 : -1) * DO_THEM.kiemdau.goc(t))})` }],
    /** kiem P 25 3.2,5: thanh kiếm trong tay phải, mũi chếch ra ngoài 25 độ, chém ở giây 3.2 và giây 5 (bỏ trống thì cầm yên). */
    kiem: (k, tay, goc = 25, chem = '') => {
      const s = tay === 'P' ? 1 : -1, gio = String(chem).split(',').filter(Boolean).map(Number)
      const nhat = (u) => (u < -0.32 || u > 0.75 ? 0 : u < 0 ? -38 * muot((u + 0.32) / 0.26) : u < 0.13 ? tron(-38, 72, u / 0.13) : 72 * (1 - muot((u - 0.3) / 0.42)))
      return [{ lop: 'cam', thu: 2, tay, vien: 1, ve: KIEM, dong: (t) => `rotate(${f(s * (+goc + gio.reduce((a, g) => a + nhat(t - g), 0)))})` }]
    },
  })

  Object.assign(NHAN_VAT, {
    /* Người, không phải mực: đầu tròn, hai tai, hai chân, màu da người như cậu bé của nhóm 16. Lúc chảy đã có sẵn dải tóc, áo, quần. */
    caube: {
      ten: 'Cậu bé', cao: 1.02, mat: { y: -86, x: 11, to: 1.4 }, vai: [14, -56], vayGoc: [47, -99], tuThe: { T: 'buong', P: 'buong' }, mau: { mau: '#dc9f6e' }, mauMat: M.muc, daiMau: [[-125, toc], [-98, '#dc9f6e'], [-63, M.son], [-31, M.cham], [-6, M.trang]],
      than: { w: 0.78, h: 1, seed: 23, n: 0, tam: -60, D: outline([[0, -120], [17, -115.500], [27, -101], [28.500, -94, 0.6], [33, -91, 0.7], [32, -82, 0.7], [27, -80, 0.6], [20, -69.500], [9, -64.500, 0.7], [16, -60.500, 0.8], [19, -47], [18.500, -28], [18, -9, 0.7], [25, -4, 0.8], [24, 0, 0.6], [6, 0, 0.6], [5, -8, 0.7], [3, -25, 0.8], [0, -28.500, 0.7], [-3, -25, 0.8], [-5, -8, 0.7], [-6, 0, 0.6], [-24.500, 0, 0.6], [-25, -4.500, 0.8], [-18, -9.500, 0.7], [-18.500, -28], [-19, -46.500], [-16, -60, 0.8], [-9, -64, 0.7], [-20, -69], [-27, -79.500, 0.6], [-32, -82, 0.7], [-33, -91, 0.7], [-28.500, -94.500, 0.6], [-26.500, -102], [-17, -116]]) },
      tay: { mau: { ao: M.son, ngan: 17, rong: [5.8, 6.6] } },
      mon: () => [{ lop: 'ao', thu: 0, san: 1, goc: [0, -46], ve: mien('M-40-65H40V-33Q0-29-40-33Z', M.son) + vach('M-9-64Q0-56 9-64', M.trang, 3) + vach('M-24-46Q0-42.500 24-46', M.trang, 5) },
        { lop: 'ao', thu: 1, san: 1, goc: [0, -26], ve: mien('M-40-34Q0-30 40-34V-15.500Q0-13-40-15Z', M.cham) + vach('M0-31V-24', M.chamDam, 2) }, { lop: 'ao', thu: 1, san: 1, goc: [0, 0], ve: mien('M-40-7.500H40V4H-40Z', M.trang) },
        { lop: 'truoc', thu: 2, san: 1, goc: [0, -100], lac: 0.4, vien: 1, ve: mien('M-29-92C-35-108-25-122-10-124C-8-130-1-133 5-131C3-128 4-126 6-125C22-123 34-109 29-92C24-94 22-99 21-104C14-98 4-98-2-104C-8-98-16-97-21-101C-22-97-25-93-29-92Z', toc) + vach('M-2-104C-5-109-5-113-3-117M13-117C18-114 21-110 22-105', tocDam, 1.8) }],
    },
    nam: {
      ten: 'Mực nam', cao: 0.94, than: { w: 0.96, h: 1.04, seed: 27 }, mat: { y: -65, x: 12, to: 1.05 }, vai: [21, -43],
      tay: { mau: { ao: M.trang, ngan: 25, rong: [5.8, 6.4] } },
      mon: () => [{ lop: 'ao', thu: 0, goc: [0, -24], ve: ao(-49, M.trang) + mien('M-60-32Q0-25 60-32V-22Q0-15-60-22Z', M.ngoc) },
        { lop: 'truoc', thu: 1, goc: [0, -98], lac: 0.6, vien: 1, ve: `<g transform="translate(-0.5 -94) scale(-1.04 1.04)">${muLuoiTrai(M.son, vo, M.trang)}</g>` }],
    },
    nu: {
      ten: 'Mực nữ', cao: 0.9, than: { w: 0.97, h: 0.99, seed: 29 }, mat: { y: -65, x: 12, to: 1.08 }, vayGoc: [68, -94], vai: [26, -49], tayTruoc: 1, tuThe: { T: 'xoe', P: 'xoe' },
      mon: () => [{ lop: 'than', thu: 0, goc: [0, -46], dai: 0.012, lac: 0.25, vien: 1, ve: mien(vay(-51, 32, 54, -7), M.hong) + eo(-51, 32, M.trang, 3.4) + vach('M-45-19Q-22-10.500 0-14.500Q22-10.500 45-19', M.hongNhat, 3.4) + vach('M-14-34L-19-22M14-34L19-22M0-32V-22', '#b34a66', 2) },
        { lop: 'truoc', thu: 1, goc: [0, -114], lac: 1.1, vien: 1, ve: `<g transform="translate(1 -115) rotate(-5)">${no(1.32, M.hong, M.trang)}</g>` }],
    },
    cogiao: {
      ten: 'Mực cô giáo', cao: 0.92, than: { w: 0.96, h: 1.01, seed: 33 }, mat: { y: -66, x: 12 }, vai: [26, -49], tayTruoc: 1, tuThe: { T: 'xoe', P: 'cam' },
      mon: (k) => [{ lop: 'than', thu: 0, goc: [0, -46], vien: 1, ve: mien(vay(-51, 31.5, 49), M.cham) + mien('M-30-50Q-15-42.500 0-41.500L-7-29Q-20-33-31.500-41ZM30-50Q15-42.500 0-41.500L7-29Q20-33 31.500-41Z', M.trang) + vach('M-41-17Q-20-9 0-13Q20-9 41-17', M.trang, 2.6) },
        { lop: 'sau', thu: 1, goc: [0, -118], lac: 0.5, vien: 1, ve: cham(1, -125, 10.5, toc) }, { lop: 'truoc', thu: 1, goc: [0, -110], vien: 1, ve: mien('M0-127C14-126 28-110 35-98C37-91 33-86 28-86C22-92 12-97 2-108C-10-97-22-91-28-86C-34-86-37-92-35-99C-28-111-14-126 0-127Z', toc) + vach('M2-108C3-113 3-117 1-121', tocDam, 1.8) },
        ...DO_THEM.sach(k, 'P', 'nghe')],
    },
    /* Mực trơn cho cảnh đông: ít tua, mắt to, vẫn đọc rõ khi chỉ cao một phần ba khung. */
    mucnho: { ten: 'Mực trong hàng', cao: 0.9, than: { w: 0.94, h: 1, seed: 7, n: 4 }, mat: { y: -58, x: 12, to: 1.5 }, tuThe: { T: 'khep', P: 'khep' }, mon: () => [] },
  })
  /* ---------- Dân quê trong 民 ---------- */
  const dan = (ten, seed, ao1, mon) => ({ ten, cao: 0.9, than: { w: 1, h: 1, seed }, mat: { y: -62, x: 12, to: 1.25 }, vai: [21, -41], tay: { mau: { ao: ao1 } }, mon: () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-47, ao1) + mien('M-9-50L0-33L9-50Z', M.muc) + vach('M0-33V0', 'rgba(0,0,0,.22)', 2) }, ...mon] })
  const la = (x, y, g, m, l = 1) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${l})">${mien('M0 0C-9-8-8-22 0-29C8-22 9-8 0 0Z', m)}${vach('M0 0V-20', '#46703a', 1.8)}</g>`
  Object.assign(NHAN_VAT, {
    dan1: dan('Mực dân nón lá', 71, M.nau, [{ lop: 'truoc', thu: 1, goc: [0, -100], lac: 0.4, vien: 1, ve: mien(outline([[0, -140, 0.5], [22, -116, 0.8], [46, -88, 0.5], [28, -79], [0, -77], [-28, -79], [-46, -88, 0.5], [-21, -116, 0.8]]), '#ecd6a0') + vach('M-14-124Q0-120 14-124M-28-109Q0-102 28-109M-37-95Q0-87 37-95', '#cbb074', 2.2) }]),
    dan2: dan('Mực dân khăn rằn', 73, '#4a5560', [{ lop: 'than', thu: 1, goc: [0, -50], lac: 0.6, vien: 1, ve: mien('M-31-53Q0-37 31-53L33-43Q22-34 12-32.500L15-8L3-7L1-30Q-20-32-33-42Z', M.trang) + vach('M4-20.500L14.500-22M4-14L15-15.500', M.muc, 3) }]),
    dan3: dan('Mực dân rổ rau', 75, M.tia, [{ lop: 'cam', thu: 2, tay: 'P', vien: 1, ve: `<g transform="translate(4 0) scale(.86)">${la(-14, -6, -28, M.luc, 1.05) + la(12, -6, 26, '#7fa765', 1) + la(-2, -5, -4, '#6f9d57', 1.25)}${mien('M4-8L8-26L13-7Z', M.cam)}${mien('M-26-9H26C25 6 16 15 0 15C-16 15-25 6-26-9Z', '#c08a4a')}${vach('M-25-8H25', '#8f6230', 4)}${vach('M-14-3L-9 11M0-3V13M14-3L9 11', '#8f6230', 1.8)}</g>` }]),
    dan4: dan('Mực dân khăn vuông', 77, M.cham, [{ lop: 'truoc', thu: 1, goc: [0, -96], vien: 1, ve: mien('M0-128C15-126 29-110 36-97C38-90 33-84 27-84C14-94-14-94-27-84C-33-84-38-90-36-97C-29-111-15-126 0-128Z', M.kem) + chamBi(M.hong, [[-20, -101], [-6, -112], [8, -103], [21, -100]]) }]),
    /* Mực ma: thân trắng, không chân, đuôi vẽ lại theo giờ nên lượn như khói. */
    ma: {
      ten: 'Mực ma', cao: 0.94, mau: { mau: M.trang }, mauMat: M.muc, mat: { y: -66, x: 13, to: 1.75 }, tuThe: { T: 'ma', P: 'ma' }, vai: [21, -50],
      than: { w: 1, h: 1, seed: 81, n: 0, D: outline([[0, -125], [13, -119], [25, -107], [33, -95], [32, -87, 0.8], [24.500, -82, 0.5], [28, -66], [31, -50], [28, -36], [19, -24], [0, -19], [-19, -24], [-28, -35], [-31.500, -50], [-28, -67], [-24.500, -82.500, 0.5], [-33, -87, 0.8], [-33, -96], [-24, -108], [-12, -119]]) },
      mon: () => [{ lop: 'sau', thu: 0, goc: [0, -34], ve: '<path fill="var(--muc)"/>', song: (g, t) => { const L = [], R = []; for (let j = 0; j <= 9; j++) { const u = j / 9, y = -48 + 66 * u, x = S(u * 5.2 - t * 3.1) * 15 * u * u + 9 * u * u, w = 30.500 * (1 - u ** 1.7) + 1.4; L.push([x + w, y]); R.unshift([x - w, y]) } g.firstChild.setAttribute('d', outline([...L, ...R])) } },
        { lop: 'than', thu: 1, goc: [0, -40], ve: vach('M-13-34Q-15-26-10-20M7-36Q9-27 5-19', '#ddd5e4', 3.4) }],
    },
    /* Mực thần: áo choàng trắng viền vàng, vòng sáng trên đầu. Hào quang do cảnh dựng. */
    than: {
      ten: 'Mực thần', cao: 1, than: { w: 1, h: 1, seed: 83 }, mat: { y: -66, x: 12, to: 1.1 }, vai: [25, -48], tayTruoc: 1, tuThe: { T: 'xoe', P: 'xoe' }, tay: { mau: { ao: M.trang, cuon: M.nghe, rong: [6.4, 7.6] } },
      mon: () => [{ lop: 'sau', thu: 0, goc: [0, -52], xien: 0.9, vien: 1, ve: mien('M-20-58C-38-50-54-24-62 2Q-30-3 0 0Q30-3 62 2C54-24 38-50 20-58Z', M.nghe) }, { lop: 'than', thu: 0, goc: [0, -46], ve: mien(vay(-51, 31.500, 47, -4), M.trang) + vach('M-45-8Q-23-1 0-5Q23-1 45-8', M.nghe, 4) + mien('M-32-50Q0-36 32-50L33-42Q14-31 6-31L9-9L0-14L-9-9L-6-31Q-14-31-33-42Z', M.nghe) },
        { lop: 'sau', thu: 1, goc: [0, -140], lac: 0.4, ve: `<ellipse cx="0" cy="-138" rx="27" ry="7.500" fill="none" stroke="${M.trang}" stroke-width="6"/>` }],
    },
  })
  const hocTro = (ten, m, soc, seed) => ({
    ten, cao: 0.58, than: { w: 1, h: 0.84, seed, n: 4 }, mat: { y: -55, x: 12, to: 1.4 }, vayGoc: [46, -92], vai: [21, -35], tay: { mau: { ao: m, ngan: 21, rong: [5.4, 5.8] } },
    mon: () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-41, m) + vach('M-40-22Q0-15 40-22', soc, 4.4) }],
  })
  Object.assign(NHAN_VAT, { hoctro: hocTro('Mực học trò', M.luc, M.kem, 63), hoctro2: hocTro('Mực học trò (áo vàng)', M.nghe, M.trang, 65), hoctro3: hocTro('Mực học trò (áo xanh)', M.lam, M.trang, 67) })
}

/* ================= Đồ dựng cảnh ================= */
{
  /** Đường cong tay của một con mực trên sân, đúng như khung vẽ. */
  const congTay = (m, p, k) => {
    const s = phia(k), va = m.d.vai ?? [21, -38], q = p.tay[k], a = [s * va[0] * m.w, va[1]], c = q.c, dx = c[0] - a[0], dy = c[1] - a[1], d = Math.hypot(dx, dy) || 1, L = Math.max(q.dai ?? 44, d * 1.045), cung = Math.sqrt(L * L - d * d) / 2; let nx = -dy / d, ny = dx / d; if (nx * s + ny * 0.3 < 0) { nx = -nx; ny = -ny }
    return [a, [(a[0] + c[0]) / 2 + nx * cung * 1.35 * (q.k ?? 1), (a[1] + c[1]) / 2 + ny * cung * 1.35 * (q.k ?? 1)], c].map((x) => m.raSan(p, x))
  }
  const KY_TU = [...'@#$%&*?@#$%&{}@#$%&*()+<>?|:~^_`'], MAU_KY = [M.muc, M.cham, M.son, M.ngoc, M.muc, M.cam, M.tia]
  const bam = (a, b, c) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 5, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296 }

  Object.assign(DO_CANH, {
    /** Bảng đỏ có chân, gốc ở giữa chân. o = { rong, cao, viet: chữ phấn, chan: chiều cao chân }. */
    bang(kieu, { rong = 150, cao = 98, chan = 34, viet = 'a ă â' } = {}) {
      const r = rong / 2, y = -chan, d = -chan - cao
      return `<ellipse class="dat" cx="0" cy="1" rx="${r * 0.86}" ry="6"/>` + vach(`M${-r * 0.6} ${y}L${-r * 0.72} 0M${r * 0.6} ${y}L${r * 0.72} 0M${-r * 0.65} ${f(y * 0.42)}H${r * 0.65}`, M.nau, 6)
        + mien(`M${-r} ${y}L${-r + 1} ${d}L${r - 0.5} ${d - 1}L${r + 0.5} ${y + 0.5}Z`, M.son, `stroke="${M.nau}" stroke-width="8" stroke-linejoin="round"`) + vach(`M${-r + 9} ${y - 12}V${d + 10}`, '#dd6a58', 3)
        + `<text x="0" y="${f((y + d) / 2 + cao * 0.13)}" text-anchor="middle" font-size="${f(cao * 0.42)}" fill="${M.trang}" class="phan">${viet}</text>` + vach(`M${-r * 0.5} ${f(y - cao * 0.2)}Q0 ${f(y - cao * 0.16)} ${r * 0.5} ${f(y - cao * 0.21)}`, M.trang, 3)
        + mien(`M${-r - 3} ${y + 1}H${r + 3}V${y + 8}H${-r - 3}Z`, '#a4663f') + vach(`M${r * 0.42} ${y - 1.500}h15`, M.trang, 4.6)
    },
    /** Dựng bảng vào một lớp. Trả về hàm (hien). */
    datBang(cha, kieu, { x = 300, y = 884, lon = 3.4, ...o } = {}) { const g = el(cha, 'g'); g.innerHTML = DO_CANH.bang(kieu, o); return (hien) => { g.style.display = hien > 0.01 ? '' : 'none'; if (hien > 0.01) g.setAttribute('transform', `translate(${x} ${y}) scale(${f(lon * (0.6 + 0.4 * hien) * 100) / 100} ${f(lon * hien * 100) / 100})`) } },
    /** Bước đi, gọi trong sua(): p là the[tên], dx là quãng đã đi (đơn vị của mực), nhanh từ 0 tới 1 là đang bước hay đứng. Chân chạm đất thì đứng yên một chỗ, không trượt. */
    diBo(p, dx, nhanh = 1, dai = 34) {
      p.dx += dx; if (nhanh < 0.01) return; const s = dx < 0 ? -1 : 1
      p.chan = (i, c) => { const u = (((dx * s) / dai + i * 0.4) % 1 + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] + s * x * (dai / 4) * nhanh, c[1] - (tren ? S(v * PI) * 7 : 0) * nhanh] }
      const n = S(((dx * s) / dai) * 4 * PI); p.dy -= (1 + n) * 1.5 * nhanh; p.q += n * 0.014 * nhanh; p.rot += s * (2.4 + S(((dx * s) / dai) * 2 * PI) * 1.4) * nhanh
    },
    /** Khoác vai thật. ds: ['mot P hai 0.6 7.2'] là tay phải của mot vòng sau lưng hai, bàn tay ló ra đặt lên vai bên kia, từ giây 0.6 tới 7.2.
        Gọi hàm trả về trong dung(), mỗi khung hình: ve(ta, the). Chỉ dùng cho mực không mặc áo. */
    khoacVai(x, ds) {
      const L = ds.map((d) => { const [a, k, b, tu, den] = d.split(' '); return { a, k, b, tu: +tu, den: +den, sau: el(x.sau, 'path') } })
      for (const q of L) { q.goc = el(x.truoc, 'path'); q.v = el(x.truoc, 'path', { stroke: 'var(--giay)', 'stroke-linejoin': 'round' }); q.d = el(x.truoc, 'path') }
      return (ta, the) => {
        for (const q of L) {
          const an = ta <= q.tu || ta >= q.den; for (const e of [q.sau, q.goc, q.v, q.d]) e.style.display = an ? 'none' : ''; if (an) continue
          const A = x.vai[q.a].m, B = x.vai[q.b].m, s = phia(q.k), P = the[q.a], R = the[q.b], z1 = Math.min(muot((ta - q.tu) / 0.5), muot((q.den - ta) / 0.45)), z2 = Math.min(nay((ta - q.tu - 0.4) / 0.32), muot((q.den - ta - 0.32) / 0.25)), m = (u, v, k) => [tron(u[0], v[0], k), tron(u[1], v[1], k)]
          const nghi = congTay(A, P, q.k), a1 = A.raSan(P, [s * 15, -60]), c1 = B.raSan(R, [s * 36, -74]), c2 = B.raSan(R, [s * 25, -65]), b2 = B.raSan(R, [s * 53, -95]), b1 = [(a1[0] + c1[0]) / 2, (a1[1] + c1[1]) / 2 - 8 * A.s]
          const a = m(nghi[0], a1, z1), b = m(m(nghi[1], b1, z1), b2, kep(z2)), c = m(m(nghi[2], c1, z1), c2, z2), w = (t) => rongTay(4.6, 3.1, 2.1)(t) * A.s, w0 = (t) => tron(rongTay(3.7, 2.7, 2.5)(t) * A.s, w(t), z1)
          for (const e of [q.sau, q.goc, q.d]) e.setAttribute('fill', A.mau ?? 'var(--muc)'); q.sau.setAttribute('d', khucTua(a, b, c, w0))
          // Khúc sát thân chủ vẽ lại ở lớp trên, để viền giấy của thân không cắt rời cánh tay.
          const mep = A.x + P.dx * A.s + s * 33 * A.s; let t = 0.02; while (t < 0.5 && ((1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0] - mep) * s < 0) t += 0.02; q.goc.setAttribute('d', z1 > 0.6 ? khucTua(a, b, c, w0, 0, t) : '')
          const hien = z2 > 0.02; q.v.setAttribute('d', hien ? khucTua(a, b, c, w, 0.86, 1) : ''); q.d.setAttribute('d', hien ? khucTua(a, b, c, w, 0.76, 1) : ''); q.v.setAttribute('stroke-width', f(9))
          if (z1 > 0.02) the[q.a].tay[q.k] = { c: [s * 14, -45], k: 0.1, dai: 1, nghi: false }
        }
      }
    },
    /** Tán chuyện rôm rả: bong bóng có ký tự nhảy. ds: [['mot', giây, giữ bao lâu, số ký tự, { x, cao, co }]]. Trả về { dung(x) cho ra hàm (ta) gọi mỗi khung hình, nhun(the, ta) để gọi trong sua() }. */
    tanChuyen: (ds) => ({
      dung(x) {
        const g = el(x.truoc, 'g'), B = ds.map(([v, t, giu, n, o]) => { const b = new Thoai(g, x.vai[v], { t, a: [Array(n).fill('#').join(' '), giu, { co: 86, ...o }] }); for (const e of b.tu) { e.setAttribute('text-anchor', 'middle'); e.setAttribute('x', f(e.tam[0])) } return b })
        return (ta) => B.forEach((b, k) => { b.ve(ta); if (b.g.style.display === 'none') return
          b.tu.forEach((e, i) => { const T = ta * 5 + i * 0.37 + k * 0.21, n = Math.floor(T), u = T - n, c = KY_TU[Math.floor(bam(n, i, k) * KY_TU.length)], no = kep((ta - b.e.t - 0.03 - i * 0.05) / 0.12), nho = '~^_`*:'.includes(c) ? 1.35 : 1; e.style.display = no > 0 ? '' : 'none'; if (e.ky !== c) e.textContent = e.ky = c; e.style.fill = MAU_KY[Math.floor(bam(n, i, k + 9) * MAU_KY.length)]
            const nhay = S(kep(u * 1.5) * PI) * 13, z = no * (0.82 + 0.18 * muot(u * 4)); e.setAttribute('transform', `translate(${f(e.tam[0])} ${f(e.tam[1] - nhay)}) rotate(${f((bam(n, i, k + 5) - 0.5) * 22)}) scale(${(z * nho).toFixed(2)}) translate(${f(-e.tam[0])} ${f(-e.tam[1])})`) }) })
      },
      nhun(the, ta) { for (const [v, t, giu] of ds) { const u = ta - t - 0.1; if (u > 0 && u < giu - 0.2) { the[v].q += Math.max(0, S(u * 15)) * 0.03 * kep((giu - 0.2 - u) / 0.2); the[v].rot += S(u * 5) * 1.6 * kep(u / 0.2) * kep((giu - 0.2 - u) / 0.3); if (u > 0.05) the[v].mat = 'vui' } } },
    }),
  })
}

/* ================= Cảnh ================= */
{
  const { diBo, khoacVai, tanChuyen } = DO_CANH
  /** Giọt mực văng ra lúc biến hình. */
  const giotVang = (x, X, Y, t0) => {
    const G = Array.from({ length: 9 }, (_, i) => ({ e: el(x.sau, 'circle', { fill: 'var(--muc)' }), g: (i / 9) * 2 * PI + 0.3, v: 250 + ((i * 53) % 90), r: 9 + ((i * 7) % 9) }))
    return (ta) => { for (const q of G) { const u = (ta - t0) / 0.75, an = u <= 0 || u >= 1; q.e.style.display = an ? 'none' : ''; if (an) continue; const d = 1 - (1 - u) ** 2.4; q.e.setAttribute('cx', f(X + C(q.g) * (90 + q.v * d))); q.e.setAttribute('cy', f(Y + S(q.g) * (120 + q.v * d) + 130 * u * u)); q.e.setAttribute('r', f(q.r * (1 - u * u))) } }
  }
  const tan2 = tanChuyen([['mot', 1.35, 1.75, 5, { x: 262 }], ['hai', 3.1, 1.6, 4, { x: 770 }], ['mot', 4.45, 1.5, 4, { x: 270 }], ['hai', 4.85, 2.1, 4, { x: 752 }]])
  const tan3 = tanChuyen([['mot', 1.3, 1.8, 4, { x: 200 }], ['ba', 1.9, 1.6, 4, { x: 822 }], ['hai', 3.45, 1.6, 5], ['mot', 5, 2, 4, { x: 200 }], ['ba', 5.3, 1.7, 4, { x: 822 }]].map((q) => [...q.slice(0, 4), { co: 80, ...q[4] }]))
  /* Hai bạn đồng hành: chỗ đứng của từng con theo giờ. */
  const di1 = (ta) => { const u = Math.max(0, ta - 0.75); return u < 0.8 ? (u * u * 152) / 1.6 : 152 * (u - 0.4) }, cach = (ta) => tron(600, 312, muot((ta - 0.2) / 2.1))

  Object.assign(CANH, {
    人: {
      lon: 5.7, dat: 872, vai: { muc: { x: 512, hoa: { ai: 'caube', t: 1.72, giay: 0.8 } } },
      dung: (x) => giotVang(x, 512, 520, 1.95),
      dien: ['0.6 muc nhin xuong', '1.12 muc nhin ta', '1.42 muc nhay 1 16', '2.75 muc nhin xuong', '3.35 muc nhin ta', '3.6 muc vay P 4', '4.1 muc mat vui 1.3', '6.2 muc nhun'],
    },
    男: {
      lon: 5.7, dat: 884, vai: { nam: { x: 500, the: { T: 'keoxa' }, them: ['keomut T'] } },
      dien: ['1.35 nam vay P 4', '1.75 nam mat vui 1.2', '4.1 nam nhin trai', '4.1 nam nghieng -5 1.1', '5.7 nam nhin ta', '6 nam nhun'],
    },
    女: {
      lon: 5.8, dat: 884, vai: { nu: { x: 512 } },
      dien: ['1.4 nu nghieng 6 1.6', '1.6 nu vay P 4', '1.95 nu mat vui 1.3', '4.5 nu nhin xuong', '5.9 nu nhin ta', '6.2 nu nhun 0.8', '6.3 nu mat vui 0.9'],
      // Xoè váy: hai tay nhấc sang hai bên, người đung đưa một lượt.
      sua: (the, ta) => { const z = muot((ta - 4.4) / 0.4) * (1 - muot((ta - 6.1) / 0.4)), p = the.nu; if (z > 0) { for (const k of ['T', 'P']) p.tay[k] = phaTay(p.tay[k], { c: [phia(k) * 63, -30], k: 0.6, dai: 46 }, z); p.rot += S((ta - 4.4) * 5.2) * 5 * z; p.dy -= Math.abs(S((ta - 4.4) * 5.2)) * 4 * z } },
    },
    童: {
      lon: 7.4, dat: 868, vai: { emtrai: { x: 480, the: { P: 'keoxa' }, them: ['keomut P'] } },
      dien: ['1.1 emtrai nhin keo', '1.6 emtrai nhun', '2.2 emtrai nhin ta', '2.35 emtrai vay T 3', '2.6 emtrai mat vui 1', '4.4 emtrai nhin keo', '4.7 emtrai nhay 2 20', '5 emtrai mat vui 1', '6.4 emtrai nhin ta'],
    },
    郎: {
      lon: 4.9, dat: 884, vai: { coay: { x: 776, lon: 0.9, them: ['notoc hong'] }, anhay: { x: 262, the: { P: 'cam' }, them: ['hoahong P'] } },
      dien: ['1.2 anhay nhin coay', '1.6 anhay tay P moi 0.45', '2 coay nhin anhay', '2.4 coay giatminh', '3.2 coay mat vui 1.5', '3.3 coay nhun', '4.3 anhay nhin ta', '4.4 anhay tay P cam 0.45', '4.7 anhay vay T 3', '5 anhay mat vui 1', '5.4 coay nhin ta', '6.9 anhay nhin ta'],
    },
    朋: {
      lon: 5.1, dat: 900, vai: { mot: { ai: 'muc', x: 344, the: { P: 'ep' } }, hai: { ai: 'muc', x: 680, the: { T: 'ep' } } },
      dien: ['0.8 mot nhin hai', '1 hai nhin mot', '3 mot nhin ta', '3.6 mot nhin hai', '4.7 hai nhin ta', '5.4 hai nhin mot', '7 mot nhin ta', '7.1 hai nhin ta'],
      sua: (the, ta) => tan2.nhun(the, ta),
      dung(x) { const k = khoacVai(x, ['mot P hai 0.35 7.6', 'hai T mot 0.5 7.55']), t = tan2.dung(x); return (ta, the) => { k(ta, the); t(ta) } },
    },
    伙: {
      lon: 4.45, dat: 892, vai: { mot: { ai: 'muc', x: 226, the: { P: 'ep' } }, ba: { ai: 'muc', x: 798, the: { T: 'ep' } }, hai: { ai: 'muc', x: 512, the: { T: 'ep', P: 'ep' } } },
      dien: ['0.8 mot nhin hai', '0.9 ba nhin hai', '1 hai nhin mot', '2.3 hai nhin ba', '3.4 hai nhin ta', '4.5 hai nhin mot', '5.7 hai nhin ba', '7 mot nhin ta', '7.1 hai nhin ta', '7.1 ba nhin ta'],
      sua: (the, ta) => tan3.nhun(the, ta),
      dung(x) { const k = khoacVai(x, ['mot P hai 0.35 7.6', 'hai P ba 0.45 7.6', 'hai T mot 0.45 7.6', 'ba T hai 0.55 7.55']), t = tan3.dung(x); return (ta, the) => { k(ta, the); t(ta) } },
    },
    伴: {
      lon: 4.9, dat: 868, D: 8.75, vai: { hai: { ai: 'muc', x: 0, rieng: 1, the: { P: 'ep' } }, mot: { ai: 'muc', x: 330, the: { T: 'ep' }, cuoi: { x: 1195 } } },
      dien: ['0.75 mot nhin phai', '0.1 hai nhin mot', '2.05 mot nhin hai', '2.5 mot mat vui 1.2', '2.6 hai mat vui 1.2', '4 mot nhin phai', '4.2 hai nhin phai', '5 mot nhin hai', '5.1 hai nhin mot', '6 mot nhin phai', '6.1 hai nhin phai'],
      sua(the, ta, vai) { const a = vai.mot.m, x = di1(ta), n = kep((ta - 0.75) / 0.4); diBo(the.mot, x / a.s, n); diBo(the.hai, (330 + x - cach(ta)) / a.s, 1); the.hai.hien = ta > 0.02 && ta < 8.73 ? 1 : 0 },
      dung(x) { return khoacVai(x, ['hai P mot 1.95 8.73', 'mot T hai 2.2 8.73']) },
    },
  })
  /* 敌: hai lần lao vào, tien = 0 là thủ thế, 1 là hai kiếm chạm nhau, âm là lùi lấy đà. */
  const DAU = [[2.3, 0.1], [4.75, 0.95]]
  const tien = (ta) => DAU.reduce((s, [c, giu]) => { const u = ta - c; return s + (u < -0.6 || u > giu + 0.6 ? 0 : u < -0.17 ? -0.5 * muot((u + 0.6) / 0.38) : u < 0 ? tron(-0.5, 1, (u + 0.17) / 0.17) : u < giu ? 1 : 1 - nay((u - giu) / 0.55)) }, 0)
  DO_THEM.kiemdau.goc = (t) => { const z = tien(t); return z > 0 ? tron(16, 44, z) : 16 + z * 60 }
  const HANG = [...'abcdef'], ho = (fn) => Object.fromEntries(HANG.map((k, i) => [k, fn(k, i)]).reverse())
  const tanDong = tanChuyen([['c', 1.2, 1.7, 5, { co: 66, x: 700, cao: 6, duoi: 30 }], ['a', 1.55, 1.5, 4, { co: 66, x: 150, cao: 16 }], ['b', 2.3, 1.6, 4, { co: 66, x: 330, cao: 8, duoi: 34 }], ['e', 2.9, 1.5, 4, { co: 66, x: 870, cao: 16 }], ['c', 3.7, 1.8, 4, { co: 66, x: 680, cao: 6, duoi: 30 }], ['a', 4.1, 1.7, 4, { co: 66, x: 150, cao: 16 }], ['b', 4.7, 1.9, 4, { co: 66, x: 330, cao: 8, duoi: 34 }], ['e', 5.2, 1.7, 4, { co: 66, x: 870, cao: 16 }], ['c', 5.9, 1.2, 4, { co: 66, x: 690, cao: 6, duoi: 30 }]])
  const sao4 = (r) => `M0 ${-r}Q${r * 0.16} ${-r * 0.16} ${r} 0Q${r * 0.16} ${r * 0.16} 0 ${r}Q${-r * 0.16} ${r * 0.16} ${-r} 0Q${-r * 0.16} ${-r * 0.16} 0 ${-r}Z`

  Object.assign(CANH, {
    客: {
      lon: 3.85, dat: 896, vai: { coay: { x: 548 }, ngai: { x: 172 } },
      dien: ['1 coay nhin ngai', '1.1 ngai nhin coay', '1.3 coay tay P moi 0.4', '1.4 coay noi "Mời vào nhà!" 3.4', '1.7 coay mat vui 1.2', '2.5 ngai cui P 20 0.45', '5.4 coay nhin phai', '6.1 coay nhin ngai', '6.6 coay gat', '6.9 ngai nhin ta', '7.1 coay nhin ta'],
      sua(the, ta) { const u = kep((ta - 4.1) / 1.3); diBo(the.ngai, 13 * muot(u), S(u * PI) ** 0.6) },
      dung(x) { const nha = DO_CANH.datNha(x.sau, x.kieu, { x: 726, y: 884, lon: 2.26 }); return (ta, the, { hien }) => nha(hien, nay((ta - 0.75) / 0.6), ta) },
    },
    宾: {
      lon: 2.55, dat: 866, vai: { emtrai: { x: 864 }, me: { x: 700 }, bo: { x: 504 }, ngai: { x: 156 } },
      dien: ['0.9 bo nhin ngai', '0.9 me nhin ngai', '0.9 emtrai nhin ngai', '1 ngai nhin bo', '1.35 bo cui T 20 0.75', '1.35 me cui T 18 0.75', '1.35 emtrai cui T 20 0.75', '2.75 ngai cui P 16 0.35', '3.2 bo tay T moi 0.4', '3.2 me tay T moi 0.4', '3.2 emtrai tay T moi 0.4', '3.35 bo noi "Kính mời ngài!" 2.7', '6 me mat vui 1', '6.1 emtrai nhun', '6.1 emtrai mat vui 0.9', '6.9 ngai nhin ta', '7 bo nhin ta', '7 me nhin ta', '7 emtrai nhin ta', '7.1 bo tay T nghi 0.4', '7.1 me tay T xoe 0.4', '7.1 emtrai tay T nghi 0.4'],
      sua(the, ta) { const u = kep((ta - 4.3) / 1.3); diBo(the.ngai, 9 * muot(u), S(u * PI) ** 0.6) },
      dung(x) {
        // Thảm đỏ trải từ nhà ra tới chân khách.
        const nha = DO_CANH.datNha(x.sau, x.kieu, { x: 744, y: 806, lon: 2.1, rong: 200 }), tham = el(x.sau, 'g')
        tham.innerHTML = mien('M42 906L78 822H946L982 906Z', '#a93327') + vach('M58 892H966', M.nghe, 7)
        return (ta, the, { hien }) => { nha(hien, nay((ta - 0.7) / 0.6), ta); const z = Math.min(muot((ta - 0.45) / 0.7), hien); tham.style.display = z > 0.01 ? '' : 'none'; tham.setAttribute('transform', `translate(996 0) scale(${z.toFixed(3)} 1) translate(-996 0)`) }
      },
    },
    邻: {
      lon: 3.3, dat: 884, vai: { mot: { ai: 'muc', x: 300 }, hai: { ai: 'muc', x: 724 } },
      dien: ['0.9 mot nhin hai', '1 hai nhin mot', '1.25 mot vay P 4', '1.65 hai vay T 4', '1.7 mot mat vui 1.3', '2 hai mat vui 1.3', '4.1 mot nhin ta', '4.3 hai nhin ta', '4.9 hai nhin mot', '5 mot nhin hai', '5.1 hai vay T 2', '5.35 mot nhay 1 14', '6.9 mot nhin ta', '7 hai nhin ta'],
      dung(x) { const A = [272, 752].map((X) => DO_CANH.datNha(x.sau, x.kieu, { x: X, y: 868, lon: 2.02 })); return (ta, the, { hien }) => A.forEach((n, i) => n(hien, nay((ta - 0.7 - i * 0.15) / 0.55), ta + i * 1.7)) },
    },
    敌: {
      lon: 4.1, dat: 830, vai: { mot: { ai: 'muc', x: 222, the: { P: 'thu' }, them: ['bangdau son', 'kiemdau P'] }, hai: { ai: 'muc', x: 802, the: { T: 'thu' }, them: ['bangdau cham P', 'kiemdau T'] } },
      dien: ['0.7 mot nhin hai', '0.7 hai nhin mot', '7.3 mot nhin ta', '7.3 hai nhin ta'],
      sua(the, ta, vai) {
        const z = tien(ta), khoa = ta > 4.75 && ta < 5.7 ? S(ta * 38) * 0.7 : 0
        for (const [k, s] of [['mot', 1], ['hai', -1]]) { const p = the[k], t = s > 0 ? 'P' : 'T'; p.dx += s * (z * (z > 0 ? 15 : 7) + khoa); p.rot += s * (z > 0 ? z * 7 : z * 9); p.q += z < 0 ? -z * 0.09 : 0; p.tay[t] = phaTay(p.tay[t], { c: [s * 47, -60], k: 0.6 }, kep(z)); if (ta > 0.9 && ta < 7.1) p.nham = Math.max(p.nham, 0.42 * kep((ta - 0.9) / 0.2) * kep((7.1 - ta) / 0.2)); if (p.dx * s > 2) p.chan = (i, c) => [c[0] - s * 7 * kep(z), c[1]] }
      },
      dung(x) {
        const g = el(x.truoc, 'g'), Y = 830 - 87 * 4.1 * 0.9; g.innerHTML = Array.from({ length: 10 }, (_, i) => vach('M0-34V-74', [M.nghe, M.trang, M.son][i % 3], 11, `transform="rotate(${i * 36 + 9})"`)).join('')
        return (ta) => { const c = DAU.find(([c]) => ta >= c && ta < c + 0.42); g.style.display = c ? '' : 'none'; if (!c) return; const u = (ta - c[0]) / 0.42; g.setAttribute('transform', `translate(512 ${f(Y)}) scale(${f((0.5 + 1.3 * (1 - (1 - u) ** 3)) * 100) / 100})`); [...g.children].forEach((e, i) => { const l = (i % 2 ? 30 : 46) * (1 - u); e.setAttribute('d', `M0 ${f(-30 - 44 * u - l)}V${f(-30 - 44 * u)}`); e.style.opacity = u > 0.85 ? 0 : 1 }) }
      },
    },
    民: {
      lon: 3.05, dat: 904, vai: { vua: { x: 512, y: 640, lon: 0.9 }, dan2: { x: 292, y: 892 }, dan4: { x: 732, y: 892 }, dan1: { x: 142 }, dan3: { x: 882, the: { P: 'bung' } } },
      dien: ['1 dan1 vay P 5', '1.15 dan2 vay P 5', '1.1 dan3 vay T 5', '1.25 dan4 vay T 5', '1.5 dan1 mat vui 1.4', '1.6 dan2 mat vui 1.4', '1.7 dan3 mat vui 1.4', '1.8 dan4 mat vui 1.4', '2.2 vua vay P 3', '4.3 dan1 nhin vua', '4.35 dan2 nhin vua', '4.4 dan3 nhin vua', '4.5 dan4 nhin vua', '4.9 vua gat', '5.5 dan2 nhay 1 14', '5.6 dan3 nhay 1 14', '6 dan1 nhin ta', '6.1 dan4 nhin ta', '6.2 dan2 nhin ta', '6.2 dan3 nhin ta', '6.35 dan1 nhun', '6.4 dan4 nhun'],
      dung(x) { const n = DO_CANH.datNgai(x.sau, x.kieu, { x: 512, y: 682, lon: 2.8 }); return (ta, the, { hien }) => n(hien) },
    },
    众: {
      lon: 4.1, dat: 908, vai: { b: { ai: 'mucnho', x: 372, y: 700 }, c: { ai: 'mucnho', x: 652, y: 682, lon: 1.03 }, a: { ai: 'mucnho', x: 232, lon: 0.97 }, e: { ai: 'mucnho', x: 794, lon: 0.99 }, d: { ai: 'mucnho', x: 512, y: 916, lon: 1.04 } },
      dien: ['0.8 a nhin c', '0.9 b nhin c', '0.9 e nhin b', '1.1 d nhin len', '1.2 c nhin a', '2.3 d nhin a', '2.5 c nhin e', '2.9 a nhin d', '3.1 d nhin e', '3.6 d nhun 1.2', '3.7 d mat vui 1', '4.1 b nhin a', '4.3 e nhin d', '5 d nhin ta', '5.4 d nhay 1 12', '6.9 a nhin ta', '7 b nhin ta', '7 c nhin ta', '7.1 e nhin ta'],
      sua: (the, ta) => tanDong.nhun(the, ta), dung: (x) => tanDong.dung(x),
    },
    队: {
      lon: 2.78, dat: 908, vai: ho((k, i) => ({ ai: 'mucnho', x: 107 + i * 162 })),
      dien: HANG.flatMap((k) => [`1.3 ${k} tay P chaohang 0.28`, `1.32 ${k} nhun 0.7`, `3.2 ${k} chop`, `6.7 ${k} tay P khep 0.35`]),
      dung(x) { const co = DO_CANH.co(x.sau, x.kieu, { x: 214, y: 880, lon: 4, can: 202 }); return (ta, the, { hien }) => co(hien, ta) },
    },
    组: {
      lon: 2.75, dat: 712, vai: ho((k, i) => ({ ai: 'mucnho', x: 110 + i * 140 + (i > 2 ? 104 : 0), ...(i > 2 ? { mau: M.son } : {}) })),
      dien: HANG.flatMap((k, i) => { const d = i > 2 ? 0.75 : 0, j = (i % 3) * 0.05; return [`${1.3 + d} ${k} nhay 1 20`, `${1.45 + d} ${k} mat vui 0.7`, `${3.3 + j} ${k} nhin ${i > 2 ? 'trai' : 'phai'}`, `${4.2 + d + j} ${k} nhun 1.3`, `${5.4 + j} ${k} nhin ta`, `5.8 ${k} nhay 1 14`, `5.9 ${k} mat vui 0.8`] }),
    },
    班: {
      lon: 3.2, dat: 812, vai: { cogiao: { x: 440, the: { P: 'cam' } }, hoctro: { x: 704, lon: 0.86 }, hoctro2: { x: 808, lon: 0.86 }, hoctro3: { x: 912, lon: 0.86 } },
      dien: ['0.9 hoctro nhin cogiao', '0.95 hoctro2 nhin cogiao', '1 hoctro3 nhin cogiao', '1.1 cogiao nhin trai', '1.3 cogiao chi T 2.3', '2 hoctro gat', '2.15 hoctro3 gat', '3.9 cogiao nhin hoctro2', '4.1 hoctro2 vay P 3', '4.4 hoctro2 mat vui 0.9', '5 cogiao gat', '5.2 cogiao mat vui 0.9', '5.9 hoctro nhun', '6 hoctro3 nhun', '6.8 cogiao nhin ta', '6.9 hoctro nhin ta', '7 hoctro2 nhin ta', '7.1 hoctro3 nhin ta'],
      dung(x) { const b = DO_CANH.datBang(x.sau, x.kieu, { x: 192, y: 790, lon: 2.6, rong: 108, cao: 88, chan: 92 }); return (ta, the, { hien }) => b(hien) },
    },
    鬼: {
      lon: 5.4, dat: 880, vai: { ma: { x: 512 } },
      dien: ['1.1 ma nhin trai', '1.7 ma nhin phai', '2.3 ma nhin trai', '3.1 ma nhin ta', '3.42 ma tay T hu 0.22', '3.42 ma tay P hu 0.22', '3.5 ma mat tron 1.1', '4.6 ma mat vui 1.5', '4.7 ma tay T ma 0.4', '4.75 ma tay P ma 0.4', '6.9 ma nhin ta'],
      sua(the, ta) {
        const p = the.ma, n = muot(ta / 0.8) * muot((7.9 - ta) / 0.8), phong = ta < 3.4 || ta > 5 ? 0 : nay((ta - 3.4) / 0.22) * (1 - muot((ta - 4.3) / 0.6))
        p.dy += -10 + (S(ta * 1.9) * 5 - 6) * n; p.dx += (-26 * muot((ta - 1) / 1.5) + 44 * muot((ta - 2.75) / 0.3) - 18 * muot((ta - 5.2) / 1.5)); p.rot += S(ta * 1.4) * 3.4 * n; p.hien = 1 + 0.17 * phong; p.dat = 0.7
        if (ta > 4.6 && ta < 6) p.q += Math.max(0, S((ta - 4.6) * 15)) * 0.035
        p.mo = 1 - 0.9 * muot((ta - 2.1) / 0.55) + 0.9 * muot((ta - 3.05) / 0.3)
      },
      dung(x) { const b = new Thoai(x.truoc, x.vai.ma, { t: 3.5, a: ['Hù!', 1.5, { co: 88, dx: -176, x: 176, cao: -20 }] }); for (const [k, v] of [['stroke', 'var(--giay)'], ['stroke-width', 14], ['stroke-linejoin', 'round'], ['paint-order', 'stroke']]) b.hinh.setAttribute(k, v); return (ta) => b.ve(ta) },
    },
    神: {
      lon: 4.9, dat: 872, vai: { than: { x: 512 } },
      dien: ['1.5 than tay P phuoc 0.7', '2 than mat ngu 1.4', '4.2 than nhin xuong', '4.6 than gat', '5.4 than nhin ta', '5.8 than mat vui 1', '6.8 than tay P xoe 0.5'],
      sua(the, ta) { const n = muot(ta / 0.9) * muot((7.9 - ta) / 0.9), p = the.than; p.dy += -12 + (S(ta * 1.5) * 4 - 4) * n; p.rot += S(ta * 0.9) * 1.2 * n; p.dat = 0; p.bong = 0.55 },
      dung(x) {
        const s = el(x.sau, 'g'), may = el(x.truoc, 'g'), sao = el(x.truoc, 'g')
        s.innerHTML = `<g>${Array.from({ length: 16 }, (_, i) => mien(`M-19-352L${i % 2 ? '0-428' : '0-468'}L19-352Z`, M.nghe, `stroke="${M.nghe}" stroke-width="8" stroke-linejoin="round" transform="rotate(${i * 22.5})"`)).join('')}</g>` + cham(0, 0, 326, '#f0c869') + cham(0, 0, 246, '#f9e2a6')
        const cum = (d) => d.map(([a, b, r]) => cham(a, b, r, M.trang)).join(''); may.innerHTML = `<g>${cum([[290, 880, 52], [362, 852, 66], [440, 884, 58], [226, 902, 34]]) + mien('M200 884H560V936H226Q196 936 200 884Z', M.trang)}</g><g>${cum([[742, 884, 50], [668, 850, 68], [590, 886, 56], [806, 904, 32]]) + mien('M470 886H830Q834 936 802 936H470Z', M.trang)}</g>`
        sao.innerHTML = Array.from({ length: 7 }, (_, i) => mien(sao4(17 + ((i * 5) % 11)), i % 2 ? M.trang : M.nghe)).join('')
        return (ta, the, { hien }) => {
          s.style.display = may.style.display = hien > 0.01 ? '' : 'none'; s.setAttribute('transform', `translate(512 494) scale(${f(hien * 100) / 100})`); s.firstChild.setAttribute('transform', `rotate(${f(ta * 9)})`)
          ;[...may.children].forEach((g, i) => { const c = i ? 668 : 362; g.setAttribute('transform', `translate(${f(c + S(ta * 0.9 + i * 2) * 10)} ${f(900 + (1 - hien) * 60)}) scale(${f(hien * 100) / 100}) translate(${-c} -900)`) })
          ;[...sao.children].forEach((e, i) => { const u = (ta - 2 - i * 0.24) / 1.5, z = u <= 0 || u >= 1 ? 0 : S(u * PI); e.style.display = z ? '' : 'none'; if (z) e.setAttribute('transform', `translate(${f(752 + S(i * 2.4) * 84 + 30 * u)} ${f(404 + ((i * 37) % 60) + 280 * u * u)}) rotate(${f(u * 90)}) scale(${z.toFixed(2)})`) })
        }
      },
    },
  })
  Object.assign(CHUNG, { 友: '朋', 群: '众' })
}

/* ---------- 团: năm con mực nhỏ ghép thành một con khổng lồ, cá mập bỏ chạy (giao-viec-16.md) ---------- */
{
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), khoang = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r)
  const NUOC = '#a7d3e6', XAM = '#6f8ea6', XAM_DAM = '#526f87', nua = (a, b, u) => [tron(a[0], b[0], u), tron(a[1], b[1], u)], tram = (v) => Math.round(v * 100) / 100
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const khoa = (t, K) => { if (t <= K[0][0]) return K[0].slice(1); for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[i].slice(1).map((v, j) => tron(K[i - 1][j + 1], v, u)) } return K.at(-1).slice(1) }
  /** Cá mập: miệng há, mắt lồi theo giờ lấy từ cảnh đang dùng nó. */
  const MAP = [[100, -50, 0.6], [78, -82], [34, -96, 0.6], [18, -99, 0.4], [-6, -134, 0.2], [-20, -96, 0.4], [-58, -78], [-76, -68, 0.4], [-106, -108, 0.3], [-90, -62, 0.4], [-102, -20, 0.3], [-72, -44, 0.4], [-48, -36], [-4, -16], [48, -14], [82, -24, 0.7]]
  NHAN_VAT.camap = vat('Cá mập', 206, 134, outline(MAP), { x: 10, y: -70, to: 0 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -40], ve: mien('M-110-40C-70-46-20-40 20-46C50-50 76-46 110-52V10H-110Z', M.trang) },
    { lop: 'than', thu: 0, goc: [0, -50], ve: '', song: (g, t) => {
      const [mo, loi] = DO_CANH.matMap ? DO_CANH.matMap(t) : [0.7, 0], y1 = -46 + 30 * mo
      let s = vach('M2-72q-9 14 0 28M-12-72q-9 14 0 28M-26-70q-8 12 0 24', XAM_DAM, 3.4) + mien('M8-30C22-14 18 2-6 6C-2-8-10-20-12-28Z', XAM_DAM)
      s += mien(`M30-46Q68-56 99-52Q101 ${f((y1 - 52) / 2)} 88 ${f(y1 + 3)}Q56 ${f(y1 + 6)} 30-46Z`, '#7a2430', `stroke="${GIAY}" stroke-width="2.4" stroke-linejoin="round"`)
      const rang = (A, B, n, h) => { let d = ''; for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, um = (u0 + u1) / 2; d += `M${f(tron(A[0], B[0], u0))} ${f(tron(A[1], B[1], u0))}L${f(tron(A[0], B[0], um))} ${f(tron(A[1], B[1], um) + h)}L${f(tron(A[0], B[0], u1))} ${f(tron(A[1], B[1], u1))}Z` } return mien(d, M.trang) }
      s += rang([36, -47.5], [98, -52], 6, 3 + 8 * mo) + (mo > 0.12 ? rang([40, -46 + 4 * mo], [88, y1 + 3], 5, -(2 + 8 * mo)) : '')
      const r = 12 + 7 * loi, ex = 52, ey = -74 - 3 * loi
      s += '<g class="mk">' + cham(ex, f(ey), f(r), M.trang, `stroke="${M.muc}" stroke-width="2.6"`) + cham(f(ex + 4 - 3 * loi), f(ey + 1), f(r * (0.5 - 0.28 * loi)), M.muc) + '</g>'
      s += loi > 0.3 ? vach(`M${f(ex - 14)} ${f(ey - r - 9)}Q${f(ex)} ${f(ey - r - 16)} ${f(ex + 14)} ${f(ey - r - 3)}`, M.muc, 4.4) : vach(`M${f(ex - 15)} ${f(ey - 20)}L${f(ex + 14)} ${f(ey - 11)}`, M.muc, 6)
      g.innerHTML = s
    } },
  ], { mau: { mau: XAM } })
  /** Năm con nhỏ: chỗ lúc đầu, chỗ chạy tới, chỗ trong con khổng lồ [X, Y, cỡ, góc], giây bám vào, chỗ đứng trong hàng lúc cuối. */
  const NHO = [
    { k: 'a', dau: [330, 320], chay: [190, 170], cho: [416, 376, 1.28, -50], bam: 4.12, hang: 150 },
    { k: 'b', dau: [720, 300], chay: [850, 190], cho: [784, 376, 1.28, 50], bam: 3.86, hang: 874 },
    { k: 'c', dau: [530, 500], chay: [800, 480], cho: [600, 302, 1.48, 0], bam: 3.66, hang: 512 },
    { k: 'd', dau: [350, 720], chay: [180, 830], cho: [508, 668, 1.75, 8], bam: 4.62, hang: 331 },
    { k: 'e', dau: [720, 710], chay: [830, 820], cho: [692, 668, 1.75, -8], bam: 4.38, hang: 693 },
  ]
  const TO = { x: 600, y: 900, s: 6.2 }, HANG_Y = 690
  /** Chỗ (tâm thân), cỡ, góc của con thứ i lúc t. */
  const cho = (i, t) => {
    const q = NHO[i], W = [13, 11, 9, 12, 10][i], bob = [S(t * 3 + i * 1.7) * 8, C(t * 2.6 + i) * 10]
    let X = q.dau[0] + bob[0], Y = q.dau[1] + bob[1], K = 1, g = S(t * 2.2 + i) * 8
    // Chạy tán loạn: lao theo một hướng, đầu đi trước.
    const u = muot((t - 1.14 - i * 0.04) / 0.55)
    if (u > 0) {
      const lech = [S(t * W * 0.55) * 26, C(t * W * 0.47 + 1) * 24], quanh = khoang(t, 1.7, 3.9, 0.3)
      X = tron(X, q.chay[0], u) + lech[0] * quanh; Y = tron(Y, q.chay[1], u) + lech[1] * quanh
      const huong = Math.atan2(q.chay[0] - q.dau[0], -(q.chay[1] - q.dau[1])) / (PI / 180), v = khoang(t, 1.15, 1.9, 0.14); g = tron(g, huong + 14 * S(t * W), v) + 16 * S(t * W * 0.8) * quanh * (1 - v)
    }
    // Né cú đớp: vọt sang bên đúng lúc hàm sập xuống.
    if (i === 0) { const n = khoang(t, 1.82, 2.5, 0.16); X -= 76 * n; Y -= 16 * n }
    if (i === 2) { const d = muot((t - 3.1) / 0.3); X = tron(X, 640, d); Y = tron(Y, 410, d); g *= 1 - d }
    // Lao về, bám vào đúng chỗ.
    const v = kep((t - (q.bam - (i === 2 ? 0.22 : 0.42))) / (i === 2 ? 0.22 : 0.42))
    if (v > 0) { const w = v * v * (2 - v), [cx, cy, ck, cg] = q.cho; const h = i === 2 ? 0 : Math.atan2(cx - X, -(cy - Y)) / (PI / 180) * 0.6 * S(v * PI); X = tron(X, cx, w); Y = tron(Y, cy, w); K = tron(1, ck, w); g = tron(g, cg, w) + h }
    // Bung ra thành hàng, nhảy mừng.
    const b = muot((t - 6.98 - i * 0.03) / 0.5)
    if (b > 0) { X = tron(q.cho[0], q.hang, b); Y = tron(q.cho[1], HANG_Y, b) - 90 * S(b * PI); K = tron(q.cho[2], 1.05, b); g = tron(q.cho[3], 0, b) + (i === 0 || i === 1 ? (i ? -1 : 1) * 360 * 0 : 0); const nh = Math.abs(S((t - 7.75) * 5.4 - (i % 2) * 0.5)) * khoang(t, 7.75, 9.2, 0.2); Y -= 54 * nh; g += 5 * S((t - 7.75) * 5.4) * khoang(t, 7.75, 9.2, 0.2) }
    return [X, Y, K, g]
  }
  /** Cá mập: [giây, X, Y, góc, miệng há, mắt lồi, cỡ]. */
  const CAMAP = [[0.95, -300, 540, 0, 1, 0, 1], [1.45, 250, 520, 0, 1, 0, 1], [1.62, 235, 500, -28, 1, 0, 1], [1.92, 284, 356, -38, 1, 0, 1], [2.02, 296, 344, -38, 0.02, 0, 1], [2.3, 245, 430, 8, 0.8, 0, 1], [2.62, 292, 640, 36, 1, 0, 1], [2.72, 304, 656, 36, 0.02, 0, 1], [3.15, 232, 560, 0, 0.6, 0, 1], [3.75, 60, 420, 0, 0.7, 0, 0.86], [4.6, 70, 420, 0, 0.8, 0, 0.86], [5.1, 150, 520, 0, 0.9, 0, 0.86], [5.36, 176, 590, 10, 0.12, 1, 0.8], [5.92, 166, 606, 12, 0.3, 1, 0.76], [6.14, 210, 600, 0, 0.5, 0.8, 0.8], [6.75, -330, 560, 0, 0.5, 0.8, 0.82]]
  DO_CANH.matMap = (t) => { const q = khoa(t, CAMAP); return [q[3], q[4]] }
  Object.assign(CANH, {
    团: {
      lon: 1, dat: 900, D: 9.4,
      vai: { c: { ai: 'muctinh', x: 530, y: 617, lon: 2.11 }, a: { ai: 'muctinh', x: 330, y: 437, lon: 2.11 }, b: { ai: 'muctinh', x: 720, y: 417, lon: 2.11 }, d: { ai: 'muctinh', x: 350, y: 837, lon: 2.11 }, e: { ai: 'muctinh', x: 720, y: 827, lon: 2.11 }, to: { ai: 'muctinh', x: TO.x, y: TO.y, lon: 6.889, rieng: 1 }, map: { ai: 'camap', x: -300, y: 660, lon: 2.2, rieng: 1 } },
      dien: [],
      sua(the, ta, vai) {
        const noi = muot((ta - 7.55) / 0.3)
        NHO.forEach((q, i) => {
          const p = the[q.k], m = vai[q.k].m, [X, Y, K, g] = cho(i, ta)
          const vao = muot((ta - 4.84) / 0.3) * (ta < 6.98 ? 1 : 0), Xv = tron(X, TO.x + (X - TO.x) * 0.35, vao), Yv = tron(Y, 610 + (Y - 610) * 0.62, vao), Kv = K * (1 - 0.3 * vao)
          p.dat = 0; p.bong = 1; p.hien = Kv; p.xoay = g * (1 - vao); p.nhinRot = 0; p.rot = 0; m.x = Xv; m.y = Yv - m.tam * m.s * Kv * (1 - p.q)
          const hoang = ta > 1.12 && ta < 3.3 + (i === 2 ? 0 : q.bam - 3.6), nay1 = xung(ta, q.bam, q.bam + 0.26)
          p.mat = ta < 1.05 ? 'vui' : hoang ? 'hoang' : ta > 7.5 ? 'vui' : null
          if (hoang) { const [ax, ay] = [262 - X, 530 - Y], l = Math.hypot(ax, ay) || 1; p.gx = ax / l; p.gy = ay / l }
          if (ta > 3.2 && ta < 4.75) { const l = Math.hypot(600 - X, 500 - Y) || 1; p.gx = (600 - X) / l; p.gy = (500 - Y) / l }
          p.q += -0.14 * nay1 + 0.05 * S(ta * 16 + i) * khoang(ta, 1.2, 3.1, 0.2)
          if (ta >= 4.74 && ta < 6.9) { p.nham = 1; p.mat = null }
          if (ta >= 5.16 && ta < 6.98) p.hien = 0.001
          // Tua: quạt cuống cuồng lúc chạy, con gọi giơ tua lên vẫy, bám nhau thì khép lại.
          for (const [t, z] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [z * (40 + 10 * S(ta * 14 + i + z)), -70 + 34 * S(ta * 14 + i * 2 + z)], k: 0.7, dai: 50 }, khoang(ta, 1.2, 3.15, 0.15))
          if (i === 2) p.tay.P = phaTay(p.tay.P, { c: [46 + 9 * S(ta * 15), -116], k: 0.6, dai: 62 }, khoang(ta, 3.25, 3.75, 0.12))
          const om = muot((ta - q.bam) / 0.2) * (ta < 6.98 ? 1 : 0); for (const [t, z] of [['T', -1], ['P', 1]]) { const trong = (i === 0 && z > 0) || (i === 1 && z < 0) || i === 2; p.tay[t] = phaTay(p.tay[t], trong ? { c: [z * 24, -12], k: 0.5, dai: 24 } : { c: [z * 34, -24], k: 0.9 }, om) }
        })
        // Đứng thành hàng thì hai con cạnh nhau nối tua, chót chạm chót ở ngang bụng.
        if (noi > 0) for (const [k1, k2] of [['a', 'd'], ['d', 'c'], ['c', 'e'], ['e', 'b']]) { const A = vai[k1].m, B = vai[k2].m, a = A.raSan(the[k1], [22, -38]), b = B.raSan(the[k2], [-22, -38]), P = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 30]; the[k1].tay.P = phaTay(the[k1].tay.P, { c: A.vaoRieng(the[k1], [P[0] + 4, P[1]]), k: 1, dai: 50 }, noi); the[k2].tay.T = phaTay(the[k2].tay.T, { c: B.vaoRieng(the[k2], [P[0] - 4, P[1]]), k: 1, dai: 50 }, noi) }
        const t = the.to; t.dat = 0; t.hien = ta >= 5.16 && ta < 6.98 ? 1 : 0; t.nham = 0
        const lac = khoang(ta, 5.2, 6.9, 0.3); t.q += -0.035 * xung(ta, 5.16, 5.55) + 0.012 * S(ta * 3) * lac
        for (const [n, z] of [['T', -1], ['P', 1]]) t.tay[n] = phaTay(t.tay[n], { c: [z * 36, -13], k: 0.8 }, 1)
        const q = the.map, [X, Y, g, , , k] = khoa(ta, CAMAP); q.hien = ta > 0.95 && ta < 6.75 ? k : 0; q.dat = 0; q.nhinRot = 0; q.xoay = g + 3 * S(ta * 7); q.nham = 0
        const m = vai.map.m; m.x = X + (ta > 5.3 && ta < 5.95 ? 5 * S(ta * 46) : 0); m.y = Y - m.tam * m.s * (q.hien || 1) + 7 * S(ta * 3.1)
      },
      dung(x) {
        const nen = x.el(x.sau, 'g'), bot1 = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), muc = x.el(x.truoc, 'g'), mat = x.el(x.truoc, 'g'), to = x.vai.to.m, mm = x.vai.map.m
        const boc = document.createElementNS(NS, 'g'); mm.g.before(boc); boc.append(mm.g)
        // Con đầu chóp nằm trên hai con làm vây, để vây không che mắt nó.
        x.vai.b.m.g.after(x.vai.c.m.g)
        DO_CANH.matMap = (t) => { const q = khoa(t, CAMAP); return [q[3], q[4]] }
                let hinh = null
        /** Bóng con khổng lồ: viền thân và năm tua chân, đúng như con mực to vẽ ra. */
        const bong = (the) => { if (hinh) return hinh; const p = { ...the.to, hien: 1, q: 0, dx: 0, dy: 0, rot: 0, nhinRot: 0, xoay: 0 }, tr = `matrix(${to.maTran(p).map((v) => v.toFixed(3)).join(' ')})`; const giu = to.g.style.display; to.ve(p, { t: 0, tho: 0 }); const D = [to.D, ...to.chan.map((e) => e.getAttribute('d')), ...Object.values(to.tay).map((v) => v.da.getAttribute('d'))].filter(Boolean); to.g.style.display = giu; return (hinh = { tr, D }) }
        return (ta, the, { hien }) => {
          const h = kep(hien), { bot, bongTheo } = DO_CANH.duoiNuoc
          let s = `<g opacity="${tram(h)}">${mien('M-10-10H1034V1034H-10Z', NUOC)}`
          for (let i = 0; i < 4; i++) { const X = 90 + i * 270 + 30 * S(ta * 0.6 + i); s += `<path d="M${f(X)}-10L${f(X + 76)}-10L${f(X - 60)} 1034L${f(X - 190)} 1034Z" fill="#fff" opacity="0.09"/>` }
          for (let i = 0; i < 14; i++) { const v = ((ta * (0.07 + (i % 4) * 0.012) + i * 0.173) % 1); s += bot(60 + ((i * 317) % 900) + 10 * S(ta * 2 + i), 1000 - 1050 * v, 7 + (i % 3) * 4) }
          viet(nen, s + '</g>')
          // Bong bóng nhả theo năm con lúc chạy, và vệt bong bóng lúc cá mập phóng mất.
          let b = ''; NHO.forEach((q, i) => { b += bongTheo(ta, 1.2, 2.9, (t) => { const c = cho(i, t); return [c[0], c[1] + 70] }, { cach: 0.3, r: 10, vt: 130, y0: 40, k: h }) })
          b += bongTheo(ta, 6.14, 6.8, (t) => { const c = khoa(t, CAMAP); return [c[0] + 180, c[1]] }, { cach: 0.055, r: 19, vt: 90, y0: 40, k: h })
          // Bung ra: loé phía sau, quanh chỗ con khổng lồ vừa đứng.
          b += DO_CANH.dt.toe(TO.x, 560, (ta - 6.98) / 0.34, { n: 12, r: 250, d: 120, w: 20 })
          viet(bot1, b)
          const q = the.map, lat = kep(1 - muot((ta - 5.98) / 0.2) * 2, -1, 1), X = mm.x; boc.setAttribute('transform', `translate(${f(X)} 0) scale(${tram(Math.abs(lat) < 0.1 ? (lat < 0 ? -0.1 : 0.1) : lat)} 1) translate(${f(-X)} 0)`)
          let tr = ''
          // Mồ hôi lúc hoảng.
          NHO.forEach((n, i) => { if (ta < 1.3 || ta > 3.15) return; const [cx, cy] = cho(i, ta); for (let j = 0; j < 2; j++) { const v = (ta * 1.7 + j / 2 + i * 0.3) % 1, z = j ? 1 : -1; tr += DO_CANH.giotNho(cx + z * (62 + 26 * v), cy - 76 + 40 * v * v, 12 * kep((1 - v) / 0.3) * kep(v / 0.15), '#5b9fd0', -z * 40) } })
          // Tiếng gọi.
          if (ta > 3.3 && ta < 3.95) { const [cx, cy] = cho(2, ta); for (let j = 0; j < 3; j++) { const v = (ta - 3.3 - j * 0.12) / 0.36; if (v > 0 && v < 1) { const R = 90 + 110 * v; for (const z of [-1, 1]) tr += vach(`M${f(cx + z * R * 0.82)} ${f(cy - 40 - R * 0.57)}Q${f(cx + z * R * 1.12)} ${f(cy - 40)} ${f(cx + z * R * 0.82)} ${f(cy - 40 + R * 0.57)}`, M.trang, 13 * (1 - v)) } } }
          // Mỗi lần bám vào nhau thì loé một cái.
          for (const n of NHO) tr += DO_CANH.dt.toe(n.cho[0], n.cho[1], (ta - n.bam) / 0.26, { n: 8, r: 80 * n.cho[2], d: 46, w: 12 })
          // Cá mập đớp hụt và sợ.
          for (const [t0, cx, cy] of [[2.0, 440, 210], [2.7, 450, 770]]) tr += DO_CANH.dt.toe(cx, cy, (ta - t0) / 0.3, { n: 6, r: 24, d: 44, w: 12 })
          if (ta > 5.3 && ta < 6.1) for (let j = 0; j < 3; j++) { const v = (ta * 2 + j / 3) % 1; tr += DO_CANH.giotNho(mm.x + 40 + j * 44, mm.y - 320 + 70 * v * v, 15 * kep((1 - v) / 0.3) * kep(v / 0.15), '#e8f6ff', 25) }
          viet(g, `<g opacity="${tram(h)}">${tr}</g>`)
          // Mực đen lấp kín khe giữa năm con rồi viền liền lại; lúc bung ra thì rút đi.
          // Năm bóng mực nhập làm một khối: chỉ còn một đường viền chung, rồi con khổng lồ lớn ra từ trong lòng khối ấy.
          if (ta > 4.7 && ta < 5.16) {
            const H = bong(the), v = muot((ta - 4.7) / 0.14), to2 = nay((ta - 4.8) / 0.34), lop = []
            for (const n of NHO) { const m = x.vai[n.k].m, tr = `matrix(${m.maTran(the[n.k]).map((e) => e.toFixed(3)).join(' ')})`; lop.push([tr, m.s * the[n.k].hien, [m.D, ...m.chan.map((e) => e.getAttribute('d')), ...Object.values(m.tay).map((e) => e.da.getAttribute('d'))].filter(Boolean)]) }
            if (to2 > 0.02) lop.push([`translate(${TO.x} 610) scale(${to2.toFixed(3)}) translate(${-TO.x} -610) ${H.tr}`, TO.s * to2, H.D])
            const ve = (net) => lop.map(([tr, k, D]) => `<g transform="${tr}">${D.map((d) => `<path d="${d}" fill="${net ? GIAY : 'var(--muc)'}" stroke="${net ? GIAY : 'var(--muc)'}" stroke-width="${((net ? 24 : 11) / k).toFixed(2)}" stroke-linejoin="round"/>`).join('')}</g>`).join('')
            viet(muc, `<g opacity="${tram(v)}">${ve(1)}${ve(0)}</g>`)
          } else viet(muc, '')
          // Đôi mắt khổng lồ mở bừng, quắc xuống cá mập, rồi nháy.
          to.gMat.style.display = 'none'; let e = ''
          if (ta >= 5.1 && ta < 7.02) {
            const mo = nay((ta - 5.12) / 0.26), [X0, Y0] = [TO.x, TO.y], nhayM = ta > 6.45 && ta < 6.98, quac = 1 - muot((ta - 6.3) / 0.25)
            for (const [z, ex] of [[-1, X0 - 80], [1, X0 + 80]]) {
              const ey = Y0 - 52 * TO.s - 4
              if (nhayM && z > 0) { e += vach(`M${f(ex - 42)} ${f(ey + 10)}Q${ex} ${f(ey - 40)} ${f(ex + 42)} ${f(ey + 10)}`, M.trang, 17); continue }
              const R = 46 * mo; if (R < 2) continue
              e += '<g class="mk">' + cham(ex, f(ey), f(R), M.trang) + cham(f(ex - 16 * quac), f(ey + 12 * quac), f(R * 0.46), M.muc) + cham(f(ex - 16 * quac - 8), f(ey + 12 * quac - 9), f(R * 0.14), M.trang) + '</g>'
              if (quac > 0.02) e += `<path d="M${f(ex - z * 56)} ${f(ey - 74 + 4)}L${f(ex + z * 58)} ${f(ey - 74 + 4)}L${f(ex + z * 58)} ${f(ey - 58)}L${f(ex - z * 56)} ${f(ey - 58 + 34 * quac)}Z" fill="var(--muc)" opacity="${tram(Math.min(1, mo))}"/>` + vach(`M${f(ex - z * 52)} ${f(ey - 50 + 30 * quac - 8)}L${f(ex + z * 46)} ${f(ey - 58)}`, M.trang, 9 * quac * Math.min(1, mo))
            }
          }
          viet(mat, e)
        }
      },
    },
  })
}
