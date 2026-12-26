/* 16. CƠ THỂ, phần cả người cậu bé: 身体头首手腿肩背胸腰肚脾足肤汗.
   Dùng chung: NHAN_VAT.bekham (cậu bé đi khám, nhìn từ trước), belung (nhìn từ sau lưng), bongden (bóng đèn ý tưởng).
   DO_THEM 'dobe <phần> <từ> <đến>': phần cơ thể nháy đỏ đúng hình. Phần: dau than nguc eo bung lung vai dui ban.
   Cậu bé luôn mặc sẵn áo quần và tóc: món có san: 1, dải màu lúc chảy ở daiMau (khung.js). DO_CANH.be(x, tên): trả về hàm nặn dáng cậu bé mỗi khung hình (ngực phồng, bụng tròn, hông lắc, vai nhún, hai chân co đá có đầu gối thật). */
{
  const M = MAU_SAC, TOC = '#5a3a24', TOC_DAM = '#432a19', DAM = M.chamDam, DA = '#dc9f6e', DA_NET = '#b5734a'
  const len = (t, a, d) => muot((t - a) / d), khoang = (t, a, b, d = 0.4) => Math.min(muot((t - a) / d), muot((b - t) / d)), xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI))
  const pha = (m, k) => `color-mix(in srgb, ${M.son} ${Math.round(k * 100)}%, ${m})`
  const sua1 = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }

  /* ================= 1. Dáng cậu bé =================
     Đầu và mình là một mảng, mỗi chân là một mảng cong theo hông, gối, cổ chân, cộng bàn chân. Các mảng cùng chiều quay nên chồng lên nhau vẫn liền khối.
     Tư thế nặn o: nguc, bung, vai (0…1), lac (hông sang ngang, đơn vị), chan: { T, P } với c: cổ chân, b: góc bàn chân, g: hướng gối, d: mũi chân chỉ sang bên nào. */
  const DAU_P = [[0, -134], [17, -129.500], [27, -115], [28.500, -108, 0.6], [33, -105, 0.7], [32, -96, 0.7], [27, -94, 0.6], [20, -83.500]], DAU_T = [[-20, -83], [-27, -93.500, 0.6], [-32, -96, 0.7], [-33, -105, 0.7], [-28.500, -108.500, 0.6], [-26.500, -116], [-17, -130]]
  const HONG = 9.4, chanNghi = (s) => ({ c: [s * 10.6, -6], b: 0, g: s, d: s })
  const chuan = (o = {}) => ({ nguc: 0, bung: 0, vai: 0, lac: 0, ...o, chan: { T: { ...chanNghi(-1), ...o.chan?.T }, P: { ...chanNghi(1), ...o.chan?.P } } })
  /** Hai bên sườn từ cổ xuống đáy quần. */
  const suon = (s, { nguc: n, bung: b, vai: v, lac: l }) => [[9.5, -78.500, 0.7], [18.200, -76.200 - v * 5, 0.8], [21.500 + n * 1.5, -71.600 - v * 4.700, 0.9], [19 + n * 8.500, -62 - n], [17.600 + b * 11 + n * 1, -51 + b * 1.5], [18.700 + b * 2.500, -42], [16.500, -33, 0.8], [8, -30, 0.7]]
    .map(([x, y, k]) => [s * x - (s < 0 ? 0.4 : 0) + l * kep((y + 82) / 36, 0, 1), y, k ?? 1])
  const hinhThan = (o) => outline([...DAU_P, ...suon(1, o), ...suon(-1, o).reverse(), ...DAU_T])
  /** Ép mọi mảng quay cùng một chiều. */
  const thuan = (p) => (p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) < 0 ? p.slice().reverse() : p)
  /** Đường giữa chân: hông, gối bo tròn, cổ chân. Trả về [x, y, pháp tuyến x, y, đi được bao nhiêu phần]. */
  const cotChan = (s, o, k = o.chan[s < 0 ? 'T' : 'P']) => {
    const h = [s * HONG * (o.hong ?? 1) + o.lac, -37], c = k.c, dx = c[0] - h[0], dy = c[1] - h[1], d = Math.hypot(dx, dy) || 1, L = Math.max(15.700, d / 2 + 0.01), cao = Math.sqrt(L * L - (d * d) / 4), g = [(h[0] + c[0]) / 2 + (dy / d) * cao * k.g, (h[1] + c[1]) / 2 - (dx / d) * cao * k.g]
    const r = 6.5, ve2 = (a, b, m) => { const q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + ((b[0] - a[0]) * m) / q, a[1] + ((b[1] - a[1]) * m) / q] }, A = ve2(g, h, r), B = ve2(g, c, r), P = []
    for (let i = 0; i < 5; i++) P.push([tron(h[0], A[0], i / 5), tron(h[1], A[1], i / 5)])
    for (let i = 0; i <= 6; i++) { const u = i / 6, v = 1 - u; P.push([v * v * A[0] + 2 * u * v * g[0] + u * u * B[0], v * v * A[1] + 2 * u * v * g[1] + u * u * B[1]]) }
    for (let i = 1; i <= 5; i++) P.push([tron(B[0], c[0], i / 5), tron(B[1], c[1], i / 5)])
    const n = P.length - 1, Q = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0], p[1], -(b[1] - a[1]) / l, (b[0] - a[0]) / l, i / n] }); Q.huong = [(c[0] - g[0]), (c[1] - g[1])]; return Q
  }
  const DAY = [[0, 8], [0.35, 7], [0.52, 6.3], [0.7, 6.4], [1, 5.5]], day = (u) => { let i = 1; while (i < DAY.length - 1 && DAY[i][0] < u) i++; const [a, x] = DAY[i - 1], [b, y] = DAY[i]; return tron(x, y, kep((u - a) / (b - a))) }
  /** Ống chân từ u0 tới u1, rộng thêm m. tron2: hai đầu tròn (chân) hay cắt phẳng (ống quần). */
  const ong = (Q, u0, u1, m, phang) => {
    const q = Q.filter((p) => p[4] >= u0 - 0.001 && p[4] <= u1 + 0.001), w = (p) => day(p[4]) + (typeof m === 'function' ? m(p[4]) : m), L = q.map((p) => [p[0] + p[2] * w(p), p[1] + p[3] * w(p), 0.9]), R = q.map((p) => [p[0] - p[2] * w(p), p[1] - p[3] * w(p), 0.9]).reverse()
    const cap = (p, s) => (phang ? [] : [[p[0] + s * p[3] * w(p) * 0.7, p[1] - s * p[2] * w(p) * 0.7, 0.9]]), a = q[0], b = q.at(-1)
    if (phang) { for (const e of [L[0], L.at(-1), R[0], R.at(-1)]) e[2] = 0.25 }
    return outline(thuan([...L, ...cap(b, 1), ...R, ...cap(a, -1)]))
  }
  const BAN = [[-5.200, -5, 0.8], [-6, 1.5], [-4.800, 5.200, 0.6], [2, 6, 0.8], [12, 6, 0.7], [17, 4.200, 0.8], [16.500, 0.8, 0.8], [10.500, -2.600], [5.600, -6.500, 0.8], [0, -9, 0.8]]
  const datBan = (o, s) => { const k = o.chan[s < 0 ? 'T' : 'P'], a = (k.b * PI) / 180, c = C(a), n = S(a); return ([x, y, m]) => [k.c[0] + k.d * (x * c - y * n), k.c[1] + x * n + y * c, m] }
  const banChan = (o, s) => outline(thuan(BAN.map(datBan(o, s))))
  const ngonChan = (o, s) => { const q = datBan(o, s); return [[13.800, 1.6, 13.400, 4.200], [10.600, 0.6, 10.200, 3.200]].map(([a, b, c, d]) => `M${q([a, b]).slice(0, 2).map(f).join(' ')}L${q([c, d]).slice(0, 2).map(f).join(' ')}`).join('') }
  const hai = (fn) => fn(-1) + fn(1)
  const hinhNguoi = (o) => hinhThan(o) + hai((s) => ong(cotChan(s, o), 0, 1, 0) + banChan(o, s))
  /** Khúc mình từ độ cao a xuống b, cắt đúng theo viền thân. */
  const cat = (o, a, b, them = 0) => { let q = duoi(hinhThan(o)).map(([x, y]) => [x + Math.sign(x - o.lac) * them, y]); q = catNua(catNua(q, [0, a + 1], [0, a - 1]), [0, b - 1], [0, b + 1]); return `M${q.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}Z` }
  const quan = (o0, o = { ...o0, bung: o0.bung * 0.25 }) => cat(o, -47, -29.500, 0.5) + outline([[o.lac - 9, -38, 0.3], [o.lac + 9, -38, 0.3], [o.lac + 6, -28.500, 0.4], [o.lac, -29.200, 0.6], [o.lac - 6, -28.500, 0.4]]) + hai((s) => ong(cotChan(s, o), 0, 0.42, (u) => 0.9 + u * 2.2, 1))
  const netQuan = (o) => { const b = 0, l = o.lac; return `M${f(-17.800 - b + l)} -44.200Q${f(l)} ${f(-41.500 + b * 0.4)} ${f(17.800 + b + l)} -44.400M${f(l)} -35V-30.500` }
  const aoLung = 'M-13-77.500L-8.200-77.700Q-7.200-70.500 0-70.200Q7.200-70.500 8.200-77.700L13-77.500Q8.200-60.500 24-57L44-56V-43H-44V-56L-24-57Q-8.200-60.500-13-77.500Z'
  const aoTruoc = 'M-13-77.500L-8.200-77.700Q-7.600-67.300 0-67Q7.600-67.300 8.200-77.700L13-77.500Q8.500-60 24-56.500L44-56V-43H-44V-56L-24-56.500Q-8.500-60-13-77.500Z'
  /** Các phần để nháy đỏ, tính theo đúng dáng đang đứng. */
  const PHAN = {
    dau: { ve: (o) => cat({ ...o, lac: 0 }, -140, -79.500) },
    than: { ve: (o) => cat(o, -79, -36) },
    nguc: { lop: 'ao', ve: ({ nguc: n }) => `M-44-74.500Q0-71 44-74.500V${f(-61 + n)}C30 ${f(-53.500 + n * 2)} 8 ${f(-52.500 + n * 2)} 0 ${f(-57.500 + n)}C-8 ${f(-52.500 + n * 2)}-30 ${f(-53.500 + n * 2)}-44 ${f(-61 + n)}Z` },
    eo: { ve: (o) => cat(o, -56, -44, 0.5) },
    bung: { ve: (o) => { const b = o.bung, X = 17.800 + b * 10, l = o.lac * 0.85; return outline([[l, -61 - b * 2], [l + X * 0.72, -58.500 - b * 2.5], [l + X, -51 + b * 1.5], [l + X * 0.76, -43.500 + b * 3], [l, -40.500 + b * 4.500], [l - X * 0.76, -43.500 + b * 3], [l - X - 0.4, -51 + b * 1.5], [l - X * 0.72, -58.500 - b * 2.5]]) } },
    lung: { ve: (o) => cat(o, -78.500, -46.500) },
    vai: { lop: 'truoc', ve: (o) => { const v = o.vai * 5; return [-1, 1].map((s) => outline(thuan([[8.500, -78.500 - v * 0.2, 0.5], [16.500, -77.500 - v], [23.500, -73 - v], [25, -65 - v, 0.9], [21, -60 - v, 0.8], [15.500, -64 - v, 0.8], [11.500, -70 - v * 0.8, 0.8]].map(([x, y, k]) => [s * x, y, k])))).join('') } },
    dui: { ve: (o) => hai((s) => ong(cotChan(s, o), 0, 0.93, (u) => (u < 0.44 ? 1.2 + u * 2.2 : 0.5))) },
    ban: { ve: (o) => hai((s) => banChan(o, s)) },
  }
  /** Bản liền một nét của dáng đứng, cho lúc chữ chảy thành người. */
  const DUNG_YEN = (() => { const o = chuan(), P = (s) => [...suon(s, o).slice(0, 6), [s * 17.400, -30], [s * 16.600, -21], [s * 15.600, -11, 0.8], [s * 21.500, -8.500, 0.8], [s * 27.400, -5, 0.8], [s * 27.400, -1.5, 0.8], [s * 22, 0, 0.6], [s * 6, -0.3, 0.6], [s * 4.600, -5, 0.8], [s * 4.800, -14], [s * 2.900, -26, 0.7]]; return outline([...DAU_P, ...P(1), [0, -29.500, 0.6], ...P(-1).reverse(), ...DAU_T]) })()

  const tocTruoc = `<g transform="translate(0 -14)">${mien('M-29-92C-35-108-25-122-10-124C-8-130-1-133 5-131C3-128 4-126 6-125C22-123 34-109 29-92C24-94 22-99 21-104C14-98 4-98-2-104C-8-98-16-97-21-101C-22-97-25-93-29-92Z', `var(--toc, ${TOC})`)}${vach('M-2-104C-5-109-5-113-3-117M13-117C18-114 21-110 22-105', `var(--tocd, ${TOC_DAM})`, 1.8)}</g>`
  const tocSau = `<g transform="translate(0 -14)">${mien('M-29.500-88C-35-107-25-122-10-124C-8-130-1-133 5-131C3-128 4-126 6-125C22-123 35-108 29.500-88C28-79 21-72 14-68.500C12-67.500 10.500-68 10-70C8-66 4-65.500 2.500-68.500C0-64.500-5-64.500-6.500-68.500C-8-66.500-12-67-14-68.500C-21-72-28-79-29.500-88Z', `var(--toc, ${TOC})`)}${vach('M5-115C-1-119-8-114-6-109C-4-105 3-106 2-110M-17-107C-21-99-21-90-17-82M18-106C22-98 21-89 17-81M0-97V-82', `var(--tocd, ${TOC_DAM})`, 1.8)}</g>`
  const be = (ten, seed, sau) => ({
    ten, cao: 1, mau: { mau: DA }, mauMat: M.muc, daiMau: [[-140, TOC], [sau ? -83 : -113, DA], [-75, M.trang], [-46, M.cham], [-30, DA]], mat: { y: -100, x: 11, to: sau ? 0 : 1.4 }, vai: [17.500, -69.500], vayGoc: [49, -110], tayTruoc: 1, tuThe: { T: 'bebuong', P: 'bebuong' },
    than: { w: 1, h: 1, seed, n: 0, tam: -70, D: DUNG_YEN }, tay: { mau: { ao: 'var(--muc)', rong: [4.700, 2.950] } },
    mon: () => { const o = chuan(); return [
      { lop: 'ao', thu: 0, san: 1, goc: [0, -60], khoa: 'ao', ve: mien(sau ? aoLung : aoTruoc, `var(--ao, ${M.trang})`) },
      { lop: 'than', thu: 0, san: 1, goc: [0, -40], khoa: 'quan', ve: mien(quan(o), `var(--quan, ${M.cham})`) + vach(netQuan(o), `var(--quand, ${DAM})`, 2) + mien('', `var(--ao, ${M.trang})`) },
      { lop: 'than', thu: 1, goc: [0, 0], khoa: 'ngon', ve: vach(hai((s) => ngonChan(o, s)), DA_NET, 1.5) },
      { lop: 'than', thu: 0, goc: [0, -90], ve: sau ? '' : vach('M-30.200-102.500Q-28-101-28.600-97.500M30.200-102.500Q28-101 28.600-97.500', DA_NET, 1.5) + mien('M-9.300-79.200Q0-74 9.300-79.200Q0-77.600-9.300-79.200Z', '#c98a5b') },
      { lop: 'truoc', thu: 2, san: 1, goc: [0, -114], khoa: 'toc', lac: 0.4, vien: 1, ve: sau ? tocSau : tocTruoc }] },
  })
  Object.assign(THE_TAY, {
    /** tay cậu bé buông xuôi, hơi tách khỏi mình */
    bebuong: (s) => ({ c: [s * 28.500, -36], k: 0.8, dai: 36, chi: 0.45, nghi: false }),
    /** đứng nghiêm */
    benghiem: (s) => ({ c: [s * 23, -35], k: 0.4, dai: 34.500, chi: 0.45, nghi: false }),
    /** hơi dang ra, để thấy rõ phần mình */
    bedang: (s) => ({ c: [s * 39, -42], k: 0.7, dai: 38, chi: 0.45, nghi: false }),
    /** dang ngang */
    bengang: (s) => ({ c: [s * 51, -76], k: 0.5, dai: 42, chi: 0.45, nghi: false }),
    /** giơ thẳng lên trời */
    becao: (s) => ({ c: [s * 41, -124], k: 0.5, dai: 61, chi: 0.45, nghi: false }),
  })
  Object.assign(NHAN_VAT, { bekham: be('Cậu bé đi khám', 161), belung: be('Cậu bé quay lưng', 163, 1) })
  Object.assign(DO_THEM, {
    /** dobe nguc 0.95 4.6: một phần người cậu bé nháy đỏ. */
    dobe: (k, phan, a, b) => [{ lop: PHAN[phan].lop ?? 'than', thu: 0, goc: [0, -60], phan, ve: mien(PHAN[phan].ve(chuan()), M.son), sang: nhapDo(+a, +b) }],
  })

  /** Nặn dáng: goi(tư thế nặn) mỗi khung hình, trước khi con mực được vẽ. */
  DO_CANH.be = (x, ten) => {
    const m = x.vai[ten].m, clip = m.g.querySelector('clipPath path'), g = (k) => m.mon.find((q) => q.khoa === k).g, q = g('quan').children, n = g('ngon').firstChild, phan = m.mon.filter((e) => e.phan); m.d = { ...m.d }
    return (o0) => {
      const o = chuan(o0), d = hinhNguoi(o); m.than.setAttribute('d', d); clip.setAttribute('d', d); q[0].setAttribute('d', quan(o)); q[1].setAttribute('d', netQuan(o)); q[2].setAttribute('d', o.bung > 0.04 ? PHAN.bung.ve(o) : ''); n.setAttribute('d', hai((s) => ngonChan(o, s))); m.d.vai = [17.500 + o.nguc * 1.5, -69.500 - o.vai * 5]
      for (const e of phan) e.g.firstChild.setAttribute('d', PHAN[e.phan].ve(o)); return m
    }
  }
  /** Nhuộm đỏ theo mức k: tay (T, P), da (mọi chỗ da hở), het (cả áo, quần, tóc). */
  const nhuom = (m, k, { tay = '', da, toc, het }) => {
    const s = m.g.style, dat = (n, c, z) => (z ? s.setProperty(n, pha(c, z)) : s.removeProperty(n)); for (const t of 'TP') { const c = tay.includes(t) && k ? pha('var(--muc)', k) : 'var(--muc)'; m.tay[t].da.setAttribute('fill', c); m.tay[t].ao.setAttribute('fill', c) }
    if (da || het) s.setProperty('--muc', k ? pha(DA, k) : DA); if (toc || het) { dat('--toc', TOC, k); dat('--tocd', TOC_DAM, k * 0.8) } if (het) { dat('--ao', M.trang, k); dat('--quan', M.cham, k); dat('--quand', DAM, k * 0.8) }
  }

  /* ================= 2. Bác sĩ ================= */
  /** Tay vươn dài thì tay áo vẫn ngắn như lúc đứng, phần dài ra là tua mực. */
  const tayAo = (A) => { if (!A.ngan) { A.ngan = 1; A.d = { ...A.d, tay: { mau: { ...A.d.tay.mau, ngan: 28 } } } } }
  /** Tay bác sĩ vươn dài tới điểm q trên người vai kia, chọc nhẹ hai cái rồi rút về. Gọi trong sua(). */
  const chiVao = (the, vai, ta, q, tu = 1, giu = 1.25, { tay = 'P', ai = 'be', choc: co = 1 } = {}) => {
    tayAo(vai.bacsi.m); const z = Math.min(nay((ta - tu) / 0.42), muot((tu + giu - ta) / 0.42)); if (z <= 0) return; const p = the.bacsi, A = vai.bacsi.m, B = vai[ai].m, n = (ta - tu - 0.45) / 0.34, choc = n > 0 && n < 2 ? co * S(n * PI) ** 2 : 0
    const c = A.vaoRieng(p, B.raSan(the[ai], q)); c[0] -= 5 - choc * 6; p.rot += 3 * z + choc * 1.2; p.tay[tay] = phaTay(p.tay[tay], { c, k: 0.28, dai: 1, chi: 1, nghi: false, tr: 1 }, z)
  }
  const KHAM = { lon: 5.25, dat: 902 }, bs = (o = {}) => ({ x: 244, lon: 0.74, ...o }), nguoi = (o = {}) => ({ ai: 'bekham', x: 684, ...o })

  /* ================= 3. Đồ của cảnh ================= */
  const DEN_TAT = '#cfc8b8', DEN_SANG = '#f7cf5e'
  Object.assign(NHAN_VAT, {
    bongden: {
      ten: 'Bóng đèn ý tưởng', cao: 1, mau: { mau: DEN_SANG }, mauMat: M.muc, tay: false, mat: { x: 11, y: -56, to: 1.5 },
      than: { w: 1, h: 1, seed: 165, n: 0, tam: -48, D: outline([[0, -92], [22, -86], [34, -68], [32, -48], [20, -32], [14, -20, 0.7], [13, -5, 0.6], [6, 0, 0.7], [-6, 0, 0.7], [-13, -5, 0.6], [-14, -20, 0.7], [-20, -32], [-32, -48], [-34, -68], [-22, -86]]) },
      mon: () => [{ lop: 'than', thu: 0, goc: [0, -10], ve: mien('M-15-21Q0-18 15-21L14-6Q10 1 5 1H-5Q-10 1-14-6Z', '#8d8a84') + vach('M-13-15Q0-12 13-15M-12.500-8Q0-5 12.500-8', '#66625b', 2.6) }, { lop: 'than', thu: 0, goc: [-18, -74], ve: vach('M-24-66Q-22-77-13-81', '#fff4cf', 4.500) }],
    },
  })

  /* ================= 4. Cảnh ================= */
  Object.assign(CANH, {
    身: {
      ...KHAM, D: 8.3, vai: { be: nguoi({ the: { T: 'bedang', P: 'bedang' }, them: ['dobe than 0.95 6.35'] }), sau: { ...nguoi({ ai: 'belung', the: { T: 'bedang', P: 'bedang' }, them: ['dobe than 0.95 6.35'] }), rieng: 1 }, bacsi: bs() },
      dien: ['0.6 bacsi nhin be', '1 be nhin bacsi', '2.4 be nhin xuong', '3.2 be nhin ta', '3.4 bacsi nhin ta', '4.1 bacsi nhin be', '4.75 be tay T benghiem 0.3', '4.75 be tay P benghiem 0.3', '4.85 be nhun 1.1', '5.6 be mat vui 1.6', '6.5 bacsi gat', '6.6 bacsi mat vui 1'],
      sua(the, ta, vai) { chiVao(the, vai, ta, [-19, -58]); const g = this.goc(ta); the.sau.hien = C(g) < 0 ? 1 : 0; the.sau.dy = the.be.dy; the.sau.q = the.be.q },
      goc: (ta) => 2 * PI * muot((ta - 3.9) / 0.95),
      dung(x) { const boc = ['be', 'sau'].map((k) => { const g = x.vai[k].m.g, w = document.createElementNS(NS, 'g'); g.replaceWith(w); w.append(g); return w }), X = 684, n = DO_CANH.be(x, 'be'); return (ta) => { n({ nguc: 0.55 * khoang(ta, 4.85, 7.9, 0.35) }); const c = C(this.goc(ta)), k = Math.max(0.05, Math.abs(c)); boc.forEach((w, i) => { w.setAttribute('transform', `translate(${X} 0) scale(${k.toFixed(3)} 1) translate(${-X} 0)`); w.style.display = (i === 0) === (c >= 0) ? '' : 'none' }) } },
    },
    头: {
      lon: 4.75, dat: 912, D: 8.4, vai: { be: nguoi({ x: 676, them: ['dobe dau 0.95 4.5'] }), bacsi: bs({ lon: 0.8 }), den: { ai: 'bongden', x: 676, y: 262, lon: 0.42, rieng: 1 } },
      dien: ['0.6 bacsi nhin be', '1 be nhin bacsi', '2.3 be nhin len', '3 be nghieng 5 1.3', '4.9 be mat tron 0.4', '4.9 be nhun 1.2', '5.3 be nhin ta', '5.4 be mat vui 1.4', '5.2 bacsi nhin den', '5.7 bacsi mat vui 1', '5.55 den mat vui 1.3', '7 bacsi nhin ta'],
      sua(the, ta, vai) { chiVao(the, vai, ta, [-31, -100]); const z = khoang(ta, 2.6, 4.9, 0.4), p = the.be; p.tay.P = phaTay(p.tay.P, { c: [35 + S(ta * 9) * 1.5, -110 + S(ta * 9) * 2.5], k: 1.1, dai: 56, nghi: false }, z); const d = the.den; d.hien = Math.min(nay((ta - 4.7) / 0.35), muot((8.05 - ta) / 0.3)); d.dat = 0; d.dy = S(ta * 2.4) * 2 },
      dung(x) { const g = x.el(x.sau, 'g'); return (ta) => { const m = x.vai.be.m; nhuom(m, nhapDo(0.95, 4.5)(ta), { toc: 1 }); const z = Math.min(nay((ta - 4.95) / 0.35), muot((8 - ta) / 0.3)); sua1(g, z < 0.02 ? '' : `<g transform="translate(676 148)">${vach(Array.from({ length: 7 }, (_, i) => { const a = ((-90 + (i - 3) * 38) * PI) / 180, r0 = 92, r1 = r0 + (22 + 7 * S(ta * 6 + i * 2)) * z; return `M${f(C(a) * r0)} ${f(S(a) * r0)}L${f(C(a) * r1)} ${f(S(a) * r1)}` }).join(''), M.nghe, 11)}</g>`) } },
    },
    手: {
      ...KHAM, D: 8.2, vai: { be: nguoi({ the: { T: 'bedang' } }), bacsi: bs() },
      dien: ['0.6 bacsi nhin be', '1 be nhin bacsi', '2.4 be nhin ta', '3.3 be vay T 5', '3.7 be mat vui 1.8', '3.8 bacsi nhin ta', '4.3 bacsi vay T 3', '4.6 bacsi mat vui 1', '6.8 be nhin bacsi'],
      sua: (the, ta, vai) => chiVao(the, vai, ta, [-34, -52]),
      dung: (x) => (ta) => nhuom(x.vai.be.m, Math.max(nhapDo(0.95, 6.8)(ta), 0.5 * khoang(ta, 3.3, 6.8, 0.25)), { tay: 'T' }),
    },
    腰: {
      ...KHAM, D: 8.6, vai: { be: nguoi({ the: { T: 'bedang', P: 'bedang' }, them: ['dobe eo 0.95 7.25'] }), bacsi: bs() },
      dien: ['0.6 bacsi nhin be', '1 be nhin bacsi', '2.4 be nhin xuong', '3.1 be tay T bengang 0.4', '3.1 be tay P bengang 0.4', '3.7 be nhin ta', '4.2 be mat vui 2', '4.4 bacsi mat vui 1.2', '7.3 be tay T bedang 0.35', '7.3 be tay P bedang 0.35'],
      lac: (ta) => S((ta - 3.4) * 7.4) * khoang(ta, 3.4, 7.3, 0.4),
      sua(the, ta, vai) { chiVao(the, vai, ta, [-18, -51]); the.bacsi.rot += this.lac(ta - 0.1) * 5 * khoang(ta, 4.4, 7, 0.4) },
      dung(x) {
        const n = DO_CANH.be(x, 'be'), sau = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), m = x.vai.be.m
        return (ta, the) => {
          const l = this.lac(ta); n({ lac: l * 5.5 }); const z = Math.min(muot((ta - 2.75) / 0.35), muot((7.85 - ta) / 0.3)), len = muot((ta - 2.95) / 0.5) * (1 - muot((ta - 7.3) / 0.4)); if (z < 0.02) { sua1(sau, ''); sua1(tr, ''); return }
          const c = m.raSan(the.be, [l * 5.5 - S((ta - 3.4) * 7.4 + 1) * 4 * Math.abs(len), tron(-4, -49, len)]), R = 212 * (0.7 + 0.3 * z), r = 50, g = S((ta - 3.4) * 7.4 + 0.8) * 7 * khoang(ta, 3.4, 7.3, 0.4), qu = (a, b) => { let d = ''; for (let i = 0; i <= 24; i++) { const t = tron(a, b, i / 24); d += `${i ? 'L' : 'M'}${f(C(t) * R)} ${f(S(t) * r)}` } return d }
          const vong = (a, b) => { let s = vach(qu(a, b), M.nghe, 24); for (let i = 0; i < 8; i++) { const t = (((ta * 7.4 + (i * PI) / 4) % (2 * PI)) + 2 * PI) % (2 * PI), u = t + 0.34; if (t > a && u < b) s += vach(qu(t, u), M.trang, 24, 'style="stroke-linecap:butt"') } return `<g opacity="${f(z * 10) / 10}" transform="translate(${f(c[0])} ${f(c[1])}) rotate(${f(g)})">${s}</g>` }
          sua1(sau, vong(PI, 2 * PI)); sua1(tr, vong(0, PI))
        }
      },
    },
    背: {
      lon: 4.65, dat: 912, D: 9.2, vai: { be: nguoi({ ai: 'belung', x: 700, them: ['dobe lung 0.95 5.45'] }), bacsi: bs({ lon: 0.84, x: 262 }) },
      dien: ['0.6 bacsi nhin be', '2.7 bacsi tay T giosach 0.45', '2.7 bacsi tay P giosach2 0.45', '3.6 be noi "a, ă, â…" 4.2', '3.6 bacsi nhin xuong', '4.7 bacsi nhin be', '5.1 bacsi gat', '5.9 bacsi gat', '6.2 bacsi mat vui 1.4', '7.9 bacsi tay T xoe 0.35', '7.9 bacsi tay P xoe 0.35', '4.4 be nghieng 3 0.4', '5.2 be nghieng -3 0.4', '6 be nghieng 3 0.4'],
      sua: (the, ta, vai) => chiVao(the, vai, ta, [-19, -63]),
      dung(x) {
        const g = x.el(x.truoc, 'g'), m = x.vai.bacsi.m
        g.innerHTML = mien('M-50-36Q-25-42 0-36Q25-42 50-36V36Q25 30 0 36Q-25 30-50 36Z', M.cham, `stroke="${M.cham}" stroke-width="7" stroke-linejoin="round"`) + mien('M-47-35Q-24-41 0-34V33Q-24 27-47 33ZM47-35Q24-41 0-34V33Q24 27 47 33Z', M.trang) + vach('M0-34V33', '#d3ccbd', 2.4) + `<g font-size="25" text-anchor="middle" fill="${M.muc}"><text x="-24" y="-7">a</text><text x="24" y="-7">ă</text><text x="-24" y="22">â</text></g>` + vach('M13 8H36M13 18H30', '#c8bfae', 3)
        const ng = x.el(x.truoc, 'g', { fill: M.muc }), t = [0, 1].map(() => el(ng, 'ellipse', { rx: 17, ry: 13 }))
        return (ta, the) => { const z = Math.min(nay((ta - 2.85) / 0.4), muot((8.1 - ta) / 0.3)); g.style.display = ng.style.display = z > 0.02 ? '' : 'none'; if (z <= 0.02) return; const [X, Y] = m.raSan(the.bacsi, [0, -31]); g.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(the.bacsi.rot)}) scale(${f(z * 232) / 100})`); t.forEach((e, i) => { const s = i ? 1 : -1; e.setAttribute('cx', f(X + s * 112 * z)); e.setAttribute('cy', f(Y + 34)) }) }
      },
    },
  })

  /* ---------- Mẻ hai ---------- */
  /** Tư thế kèm nhịp thở, cho đồ gắn trên người cậu bé. */
  const dinh = (m, p, ta, D) => `matrix(${m.maTran({ ...p, q: p.q - S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7) }).map((v) => v.toFixed(3)).join(' ')})`
  /** Giọt nước có mắt, chóp ở trên, tâm (x, y). */
  const giot = (x, y, z, { nham = 0, xoay = 0, gx = 0, mau = '#6fb2dd' } = {}) => z < 0.03 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(xoay)}) scale(${z.toFixed(3)})">${mien(outline([[0.4, -11.500, 0.5], [5, -2.500], [6.800, 3], [0, 8.600], [-6.800, 3], [-4.800, -2.500]]), mau)}${[-1, 1].map((s) => `<ellipse cx="${f(s * 2.7 + gx)}" cy="2.200" rx="1.250" ry="${f(1.35 * (1 - nham * 0.85))}" fill="${M.trang}"/>`).join('')}</g>`
  /** Đứng một chân: quay quanh bàn chân trụ. */
  const truChan = (p, X, goc) => { const a = (goc * PI) / 180; p.rot += goc; p.dx += X - X * C(a); p.dy -= X * S(a) }
  const lapLanh = (x, y, r, k) => k < 0.03 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${f(r * 1.25 * k * 100) / 100})" fill="${M.trang}" d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z"/>`

  Object.assign(CANH, {
    体: {
      ...KHAM, D: 8.6, vai: { be: nguoi({ x: 660, the: { T: 'bedang', P: 'bedang' } }), bacsi: bs() },
      dien: ['0.6 bacsi nhin be', '1 be nhin bacsi', '3 be nhin ta', '4.7 be tay T becao 0.45', '4.7 be tay P becao 0.45', '4.7 bacsi tay T gio 0.45', '4.7 bacsi tay P gio 0.45', '4.6 bacsi nhin ta', '5 be mat vui 2.2', '5.2 bacsi mat vui 2', '7.5 be tay T bedang 0.4', '7.5 be tay P bedang 0.4', '7.5 bacsi tay T xoe 0.4', '7.5 bacsi tay P xoe 0.4'],
      quet: (ta) => tron(-150, 3, muot((ta - 0.95) / 1.3)),
      sua(the, ta, vai) {
        chiVao(the, vai, ta, [-52, this.quet(ta)], 0.65, 1.75, { choc: 0 }); const n = [5.15, 6.25].reduce((s, a, i) => s + (i ? 1 : -1) * xung(ta, a, a + 1.1), 0), k = Math.abs(n)
        the.be.rot += n * 8.5; the.be.q += k * 0.03; the.bacsi.rot += n * 13; for (const t of 'TP') if (k) the.be.tay[t].c[0] += n * 4
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), nan = DO_CANH.be(x, 'be'), m = x.vai.be.m, dg = x.el(m.g, 'defs')
        // Mỗi mảng màu có một dải chia đôi sắc cạnh ngay tại vạch quét: phía trên đã đỏ, phía dưới còn nguyên. Tóc vẽ lệch 14 đơn vị nên dải của nó lệch theo.
        const DAI = [['--muc', DA, 0], ['--ao', M.trang, 0], ['--quan', M.cham, 0], ['--quand', DAM, 0], ['--toc', TOC, 14], ['--tocd', TOC_DAM, 14]].map(([n, c, y]) => { const id = maId('quet'), e = x.el(dg, 'linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: -160 + y, y2: 10 + y }), d = n.endsWith('d') ? 0.8 : 1; return { n, id, s: [x.el(e, 'stop', { 'stop-color': d < 1 ? '#a92f25' : M.son }), x.el(e, 'stop', { 'stop-color': c })] } })
        return (ta, the) => {
          nan({}); nhuom(m, nhapDo(1.8, 5.4)(ta), { het: 1 }); if (ta > 0.95 && ta < 2.25) for (const q of DAI) { const o = ((this.quet(ta) + 160) / 170).toFixed(4); for (const e of q.s) e.setAttribute('offset', o); m.g.style.setProperty(q.n, `url(#${q.id})`) }
          const z = khoang(ta, 0.75, 2.5, 0.2), y = m.raSan(the.be, [0, this.quet(ta)])[1]; sua1(g, z < 0.02 ? '' : `<g opacity="${f(z * 10) / 10}" transform="translate(660 ${f(y)})">${mien('M-232-5H232V5H-232Z', '#bfeee2')}${mien('M-232 0L-232-44L232-44L232 0Z', '#bfeee2', 'opacity=".28"')}${[-1, 1].map((s) => mien(outline([[s * 226, -24, 0.4], [s * 226 + 30, -24, 0.4], [s * 226 + 30, 24, 0.4], [s * 226, 24, 0.4]].map(([a, b, c]) => [a - 15, b, c])), M.ngoc)).join('')}</g>`) }
      },
    },
    腿: {
      ...KHAM, D: 8.8, vai: { be: nguoi({ x: 672, the: { T: 'bedang', P: 'bedang' }, them: ['dobe dui 0.95 7.25'] }), bacsi: bs() },
      dien: ['0.6 bacsi nhin be', '1 be nhin bacsi', '2.4 be nhin xuong', '3.1 be nhin ta', '3.3 be tay T bengang 0.4', '3.3 be tay P bengang 0.4', '4.7 be mat tron 0.9', '4.9 bacsi mat tron 0.5', '6 be mat vui 1.3', '6.1 bacsi mat vui 1.2', '7.5 be tay T bedang 0.35', '7.5 be tay P bedang 0.35'],
      co: (ta) => nay((ta - 3.35) / 0.55) * (1 - muot((ta - 7.35) / 0.45)),
      sua(the, ta, vai) {
        const k = kep(this.co(ta)), p = the.be, l = khoang(ta, 4.2, 5.75, 0.35), w = S((ta - 4.2) * 7.6) * 6.5 * l; chiVao(the, vai, ta, [-18, -26]); truChan(p, -10.6, -1.5 * k + w)
        for (const t of 'TP') { const s = phia(t); p.tay[t].c[1] += s * w * 1.5; p.tay[t].c[0] += w * 0.4 }
        const z = Math.min(nay((ta - 5.25) / 0.35), muot((7.5 - ta) / 0.35)); if (z > 0) the.bacsi.tay.P = phaTay(the.bacsi.tay.P, { c: vai.bacsi.m.vaoRieng(the.bacsi, vai.be.m.raSan(p, [-18, -59])), k: 0.35, dai: 1, nghi: false, tr: 1 }, z)
        the.bacsi.rot += 5 * kep(z)
      },
      dung(x) { const n = DO_CANH.be(x, 'be'); return (ta) => { const k = this.co(ta), r = chanNghi(1); n({ lac: -4 * kep(k), chan: { P: { c: [tron(r.c[0], 1, k), tron(r.c[1], -19, k) - 5 * S(kep(k) * PI)], b: 48 * k } } }) } },
    },
    足: {
      ...KHAM, D: 8.8, vai: { be: nguoi({ x: 708, them: ['dobe ban 0.95 5.45'] }), bacsi: bs({ x: 236 }), bong: { ai: 'quabong', x: 506, lon: 0.33, rieng: 1 } },
      dien: ['0.6 bacsi nhin be', '1 be nhin bacsi', '2.3 be nhin xuong', '2.9 bacsi nhin bong', '3.3 bong nhin be', '4.7 bong mat tron 0.9', '4.75 bacsi nhin len', '4.75 bacsi mat tron 0.7', '4.7 be nhin bacsi', '5.6 bong mat vui 1.6', '5.75 be mat vui 1.5', '5.9 bacsi nhin len', '6.6 bacsi nhin ta', '6.7 bacsi mat vui 1.1', '5.7 be nhun'],
      SUT: 4.55, ROI: 5.4,
      sua(the, ta, vai) {
        const { SUT, ROI } = this, b = the.bong, B = vai.bong.m, p = the.be, da = khoang(ta, 4, 4.5, 0.3); chiVao(the, vai, ta, [-22, -4]); const r = ta - ROI; if (r > 0) the.bacsi.q += 0.16 * Math.exp(-r * 6) * C(r * 16) * kep(r / 0.05)
        truChan(p, 10.6, 5 * muot((ta - 4) / 0.35) * (1 - muot((ta - 4.42) / 0.16)) + 7 * muot((ta - 4.42) / 0.16) * (1 - muot((ta - 4.95) / 0.5)))
        for (const t of 'TP') p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 43, -62], k: 0.7, dai: 40, nghi: false }, khoang(ta, 3.95, 5.4, 0.35))
        b.hien = Math.min(kep((ta - 2.6) / 0.05), muot((8.45 - ta) / 0.3)); const u = muot((ta - 2.6) / 1.25), X0 = tron(-90, 506, 1 - (1 - kep((ta - 2.6) / 1.35)) ** 2), dinhDau = vai.bacsi.m.raSan(the.bacsi, [0, -121]), v = kep((ta - SUT) / (ROI - SUT)); let X = X0, Y = 902, goc = (X0 - 506) / 62
        if (ta > SUT) { X = tron(506, dinhDau[0], v); Y = tron(902, dinhDau[1] + 5, v) - 4 * 330 * v * (1 - v); goc = -6.3 * v + (r > 0 ? 0.16 * S(r * 5) * Math.exp(-r * 0.7) : 0); if (r > 0) X += S(r * 5) * 5 * Math.exp(-r * 0.7) }
        b.dx = (X - B.x) / B.s; b.dy = (Y - B.y) / B.s; b.xoay = (goc * 180) / PI; b.dat = ta < SUT ? 1 : 0
      },
      dung(x) { const n = DO_CANH.be(x, 'be'); return (ta) => {
        const a = muot((ta - 4) / 0.36), b = muot((ta - 4.4) / 0.17), h = nay((ta - 4.95) / 0.5), r = chanNghi(-1), D = [[r.c[0], r.c[1], 0, -1], [-1, -15, 30, -1], [-31, -17, -18, -1]], q = (i) => tron(tron(tron(D[0][i], D[1][i], a), D[2][i], b), D[0][i], h)
        n({ chan: { T: { c: [q(0), q(1)], b: q(2), g: -1 } } }) } },
    },
    肩: {
      ...KHAM, D: 8.6, vai: { be: nguoi({ x: 668, them: ['dobe vai 0.95 7.25'], the: { P: 'bedang' } }), bacsi: bs({ x: 236 }), chim: { ai: 'conchim', x: 836, lon: 0.25, rieng: 1 } },
      dien: ['0.6 bacsi nhin be', '1 be nhin bacsi', '2.4 be nhin ta', '3 be mat ngu 0.35', '3.8 be mat ngu 0.35', '4.6 be nhin chim', '4.7 bacsi nhin chim', '4.4 chim nhin be', '5.7 chim nhin ta', '6 be mat vui 1.3', '6.1 chim mat vui 1.2', '6.3 bacsi mat vui 1'],
      nhun: (ta) => [2.85, 3.65].reduce((s, a) => s + muot((ta - a) / 0.16) * (1 - nay((ta - a - 0.34) / 0.26)), 0),
      sua(the, ta, vai) {
        chiVao(the, vai, ta, [-23, -70]); const v = this.nhun(ta), p = the.be; for (const t of 'TP') { p.tay[t].c[1] -= v * 6.5; p.tay[t].c[0] += phia(t) * v * 4 }
        const r = ta - 5.25; if (r > 0) p.rot += 2.2 * nay(r / 0.3) * (1 - muot((ta - 7.6) / 0.4)); const c = the.chim, B = vai.chim.m, u = muot((ta - 4.1) / 1.15), [X, Y] = vai.be.m.raSan(p, [37.5, -73]), di = muot((ta - 7.55) / 0.7)
        c.hien = ta > 4.1 && ta < 8.3 ? 1 : 0; c.dat = 0; const bay = r < 0 ? 1 : di; c.dx = (tron(1130, X, u) + di * 360 - B.x) / B.s; c.dy = (tron(210, Y, u) - 90 * S(u * PI) * 0.6 + S(ta * 17) * 9 * bay - di * 620 - B.y) / B.s; c.rot += (r < 0 ? -10 * (1 - u) : 0) - di * 18; if (r > 0) c.q += 0.13 * Math.exp(-r * 7) * C(r * 17)
      },
      dung(x) { const n = DO_CANH.be(x, 'be'); return (ta) => n({ vai: this.nhun(ta) }) },
    },
    胸: {
      ...KHAM, D: 8.8, vai: { be: nguoi({ the: { T: 'bedang', P: 'bedang' }, them: ['dobe nguc 0.95 4.55'] }), bacsi: bs() },
      dien: ['0.6 bacsi nhin be', '1 be nhin bacsi', '2.5 bacsi nhin be', '3.1 be nhin ta', '3.45 be mat ngu 1', '5.35 be mat ngu 1', '4.2 bacsi mat ngu 1.6', '6.9 bacsi gat', '6.9 be mat vui 1.2', '7.2 bacsi mat vui 1'],
      hit: (ta) => [3.3, 5.2].reduce((s, a) => s + muot((ta - a) / 0.85) * (1 - muot((ta - a - 1.1) / 0.6)), 0), ap: (ta) => Math.min(nay((ta - 2.5) / 0.5), muot((7 - ta) / 0.4)),
      dau: (ta, h) => [-10 - h * 2, -65 - h],
      sua(the, ta, vai) {
        chiVao(the, vai, ta, [-19, -65], 1, 1.1); const h = this.hit(ta), z = this.ap(ta), p = the.be; p.q -= h * 0.022; for (const t of 'TP') { p.tay[t].c[0] += phia(t) * h * 6; p.tay[t].c[1] -= h * 4 }
        if (z > 0) { const A = vai.bacsi.m, c = A.vaoRieng(the.bacsi, vai.be.m.raSan(p, this.dau(ta, h))); c[0] -= 6; the.bacsi.tay.P = phaTay(the.bacsi.tay.P, { c, k: 0.3, dai: 1, chi: 0.6, nghi: false, tr: 1 }, z); the.bacsi.rot += 4 * kep(z) }
      },
      dung(x) {
        const n = DO_CANH.be(x, 'be'), g = x.el(x.truoc, 'g'), B = x.vai.be.m, A = x.vai.bacsi.m
        return (ta, the) => {
          n({ nguc: this.hit(ta) }); const z = kep(this.ap(ta)); if (z < 0.03) return sua1(g, ''); const [X, Y] = A.raSan(the.bacsi, the.bacsi.tay.P.c), a = A.raSan(the.bacsi, [8, -36]); let s = ''
          for (let i = 0; i < 9; i++) { const t = 3.05 + Math.floor(i / 2) * 0.95 + (i % 2) * 0.26, u = (ta - t) / 0.9; if (u > 0 && u < 1 && t < 6.7) s += `<circle cx="${f(X + 14)}" cy="${f(Y)}" r="${f(36 + 125 * u)}" fill="none" stroke="${M.hongNhat}" stroke-width="${f(15 * (1 - u) + 4)}" opacity="${f((1 - u) * 12 > 10 ? 10 : (1 - u) * 12) / 10}"/>` }
          const o = [3.05, 4, 4.95, 5.9].reduce((k, t) => k + xung(ta, t, t + 0.2) + xung(ta, t + 0.26, t + 0.46), 0)
          sua1(g, s + vach(`M${f(a[0])} ${f(a[1])}C${f(a[0] + 40)} ${f(a[1] + 120 * z)} ${f(X - 120 * z)} ${f(Y + 120 * z)} ${f(X)} ${f(Y)}`, '#31414f', 10) + `<g transform="translate(${f(X + 14)} ${f(Y)}) scale(${f((1 + o * 0.14) * z * 100) / 100})">${cham(0, 0, 31, '#31414f')}${cham(0, 0, 21, M.bac)}${cham(0, 0, 8, '#31414f')}</g>`)
        }
      },
    },
    肚: {
      ...KHAM, D: 8.9, vai: { be: nguoi({ them: ['dobe bung 0.95 6.35'] }), bacsi: bs() },
      dien: ['0.6 bacsi nhin be', '1 be nhin bacsi', '2.35 be nhin xuong', '3.2 be nhin bacsi', '4.1 be nhin ta', '5.7 be nhin xuong', '6.3 be nhin ta', '6.4 be mat vui 1.7', '6.6 bacsi mat vui 1.4'],
      CAN: [4.2, 4.6, 5], no(ta) { return this.CAN.reduce((s, a, i) => s + [0.3, 0.3, 0.4][i] * nay((ta - a - 0.16) / 0.4), 0) * (1 - muot((ta - 8.2) / 0.4)) },
      sua(the, ta, vai) {
        chiVao(the, vai, ta, [-18, -51]); const p = the.be, d = the.bacsi, reo = khoang(ta, 2.35, 3.15, 0.15); p.dx += S(ta * 42) * 0.5 * reo
        const z = Math.min(nay((ta - 2.75) / 0.45), muot((3.95 - ta) / 0.35)); if (z > 0) d.tay.P = phaTay(d.tay.P, { c: vai.bacsi.m.vaoRieng(d, vai.be.m.raSan(p, [-44, -74])), k: 0.3, dai: 1, nghi: false, tr: 1 }, z)
        p.tay.T = phaTay(p.tay.T, { c: [-39, -72], k: 0.9, dai: 44, nghi: false }, muot((ta - 3.25) / 0.35)); p.tay.T = phaTay(p.tay.T, { c: [-8, -81 + 1.5 * S(ta * 15) * khoang(ta, 4.2, 5.2, 0.1)], k: 1, dai: 50, nghi: false }, muot((ta - 3.7) / 0.35))
        const x = muot((ta - 5.35) / 0.4), w = khoang(ta, 5.9, 7.9, 0.3); for (const t of 'TP') { const s = phia(t); p.tay[t] = phaTay(p.tay[t], { c: [s * (13 + 4 * C(ta * 6.5) * w), -52 + 4.500 * S(ta * 6.5 + (s > 0 ? PI : 0)) * w], k: 1.2, dai: 50, nghi: false }, x); p.tay[t] = phaTay(p.tay[t], THE_TAY.bebuong(s), muot((ta - 8.1) / 0.35)) }
      },
      dung(x) {
        const n = DO_CANH.be(x, 'be'), g = x.el(x.truoc, 'g'), A = x.vai.bacsi.m, B = x.vai.be.m, id = maId('banh')
        return (ta, the) => {
          const b = this.no(ta); n({ bung: b + 0.05 * S(ta * 42) * khoang(ta, 2.35, 3.15, 0.15) }); let s = ''; const r = khoang(ta, 2.35, 3.15, 0.15)
          if (r > 0) { const T = (e, i) => vach(`M${e * (25 + i * 6)}-58q${e * 4} 3 0 6q${e * -4} 3 0 6q${e * 4} 3 0 6`, M.muc, 2.2); s += `<g opacity="${f(r * 10) / 10}" transform="${dinh(B, the.be, ta, this.D)}">${T(-1, 1.6)}${T(1, 1.6)}</g>` }
          if (ta > 2.8 && ta < 5.05) {
            const k = muot((ta - 3.6) / 0.2), a = A.raSan(the.bacsi, the.bacsi.tay.P.c), c = B.raSan(the.be, the.be.tay.T.c), X = tron(a[0] + 22, c[0] + 26, k), Y = tron(a[1] - 16, c[1] - 14, k), can = this.CAN.filter((t) => ta > t).length, z = nay((ta - 2.8) / 0.3)
            s += `<g transform="translate(${f(X)} ${f(Y)}) scale(${f(z * 100) / 100})"><mask id="${id}"><path d="M-80-80H80V80H-80Z" fill="#fff"/>${[[34, -26, 24], [22, 20, 27], [-4, -14, 30]].slice(0, can).map(([a, b, c]) => cham(a, b, c, '#000')).join('')}</mask><g mask="url(#${id})">${cham(0, 0, 46, '#b06f2c')}${[[-18, -14], [12, -22], [-6, 10], [20, 8], [-22, 18], [6, 28]].map(([a, b]) => cham(a, b, 6.5, '#47270f')).join('')}</g></g>`
          }
          for (const t of this.CAN) { const u = (ta - t) / 0.5; if (u > 0 && u < 1) { const c = B.raSan(the.be, [0, -84]); for (let i = 0; i < 4; i++) s += cham(f(c[0] + (i - 1.5) * 30 * (0.6 + u)), f(c[1] + 10 - 60 * u + 170 * u * u), 6, '#b06f2c', `opacity="${f((1 - u) * 10) / 10}"`) } }
          sua1(g, s)
        }
      },
    },
    脾: {
      ...KHAM, D: 8.8, vai: { be: nguoi({ x: 690, the: { T: 'bedang', P: 'bedang' } }), bacsi: bs({ x: 230 }) },
      dien: ['0.4 bacsi nhin be', '0.6 be tay T becao 0.4', '0.6 be tay P becao 0.4', '1.2 be nhin xuong', '3.2 bacsi nhin ta', '3.8 bacsi nhin be', '4.4 be nhin ta', '5 be nhin xuong', '6 be mat vui 1.2', '6.1 bacsi mat vui 1.2', '7.8 be tay T bedang 0.35', '7.8 be tay P bedang 0.35'],
      keo: (ta) => nay((ta - 0.55) / 0.6) * (1 - muot((ta - 7.6) / 0.5)),
      sua(the, ta, vai) { tayAo(vai.bacsi.m); const u = this.keo(ta), z = khoang(ta, 0.35, 8.2, 0.3), A = vai.bacsi.m; this.X = tron(330, 690, u); const d = the.bacsi; d.tay.P = phaTay(d.tay.P, { c: A.vaoRieng(d, [this.X - 158, 600]), k: 0.35, dai: 1, nghi: false, tr: 1 }, z); const z2 = khoang(ta, 2.05, 3.35, 0.35), n = (ta - 2.45) / 0.3, ch = n > 0 && n < 2 ? S(n * PI) ** 2 : 0; if (z2 > 0) d.tay.P = phaTay(d.tay.P, { c: A.vaoRieng(d, [this.X + 38 + ch * 26, 588]), k: 0.35, dai: 1, chi: 1, nghi: false, tr: 1 }, z2) },
      dung(x) {
        const g = el(null, 'g'), NEN = '#22394a', NHAT = '#4d6f83', LACH = outline([[-6, -9, 0.9], [2, -11.500], [9, -5], [9.500, 4], [3, 10.500], [-3, 9, 0.8], [-1.5, 2.500, 0.8], [-5.500, -3, 0.8]])
        x.vai.bacsi.m.g.before(g); return (ta, the, { hien }) => {
          const u = kep(this.keo(ta)), z = kep(hien) * kep((ta - 0.35) / 0.3); if (z < 0.02) return sua1(g, ''); const k = nhapDo(1.05, 6.45)(ta), m = muot((ta - 5) / 0.3) * (1 - xung(ta, 5.9, 6.1))
          sua1(g, `<g transform="translate(${f(this.X)} 599) scale(${f(z * 520) / 100})">${mien(outline([[-31, -27, 0.2], [31, -27, 0.2], [31, 27, 0.2], [-31, 27, 0.2]]), '#e9f1ef', 'stroke="#e9f1ef" stroke-width="4" stroke-linejoin="round"')}${mien('M-30-26H30V26H-30Z', NEN)}`
            + vach('M-24-20Q-14-25-3-21M24-20Q14-25 3-21M-26-12Q-15-17-3-14M26-12Q15-17 3-14', '#35566a', 2.6)
            + mien(outline([[-5, -14, 0.8], [1, -13], [7, -8], [6, 0], [-2, 5], [-12, 5, 0.8], [-13, 1.5, 0.8], [-6, -1], [-3.500, -6]]), NHAT) + vach('M-18 11Q-12 7-6 11T6 11T17 11Q22 14 17 17Q11 21 5 17T-7 17T-18 18', NHAT, 4.6)
            + `<g transform="translate(17 -4) scale(${f((1.12 + 0.08 * k) * 100) / 100})">${mien(LACH, pha('#8fb0bd', k))}${m > 0 ? [-1, 1].map((s) => `<ellipse cx="${s * 2.6 + 3}" cy="-3" rx="1.250" ry="${f(1.3 * m)}" fill="${M.trang}"/>`).join('') : ''}</g></g>`)
        }
      },
    },
    肤: {
      ...KHAM, D: 8.8, vai: { be: nguoi({ the: { T: 'bedang', P: 'bedang' } }), bacsi: bs() },
      dien: ['0.6 bacsi nhin be', '1 be nhin bacsi', '2.4 be nhin xuong', '3.2 be nhin ta', '4.2 be nhin bacsi', '4.9 be mat ngu 0.9', '5.9 be nhin ta', '6 be mat vui 1.8', '6.2 bacsi mat vui 1.4'],
      sua(the, ta, vai) { chiVao(the, vai, ta, [-37, -44]); const z = Math.min(nay((ta - 4.2) / 0.5), muot((6 - ta) / 0.4)), w = khoang(ta, 4.8, 5.6, 0.2), d = the.bacsi, a = ta * 13; if (z > 0) d.tay.P = phaTay(d.tay.P, { c: vai.bacsi.m.vaoRieng(d, vai.be.m.raSan(the.be, [-23 + C(a) * 2.5 * w, -86 + S(a) * 2.5 * w])), k: 0.3, dai: 1, nghi: false, tr: 1 }, z); the.be.rot -= 2.5 * w * S(a) * 0.5 },
      dung(x) {
        const g = x.el(x.truoc, 'g'), m = x.vai.be.m, A = x.vai.bacsi.m
        return (ta, the) => {
          nhuom(m, nhapDo(0.95, 4.55)(ta), { da: 1, tay: '' }); let s = ''; const k = kep((ta - 4.2) / 0.2) * (1 - muot((ta - 5.5) / 0.4)), dinhMa = muot((ta - 4.75) / 0.1), q = dinhMa ? m.raSan(the.be, [-20, -87]) : A.raSan(the.bacsi, the.bacsi.tay.P.c)
          if (k > 0.02) s += mien(outline([[0, -24, 0.8], [19, -13], [22, 6], [6, 19], [-15, 15], [-22, -5]].map(([a, b, c]) => [q[0] + a * k, q[1] + b * k, c ?? 1])), M.trang)
          const L = [[-29, -115, 9, 0], [38, -92, 10, 0.5], [-46, -62, 8, 0.9], [44, -52, 9, 0.25], [-17, -88, 5.5, 0.6], [22, -14, 7, 0.75], [-36, -20, 8, 0.4], [18, -90, 4.5, 0.1]], h = khoang(ta, 5.7, 8.3, 0.4)
          if (h > 0) s += `<g transform="${dinh(m, the.be, ta, this.D)}">${L.map(([a, b, r, o]) => lapLanh(a, b, r, h * Math.max(0, S((ta * 0.75 + o) * 2 * PI)))).join('')}</g>`; sua1(g, s)
        }
      },
    },
    汗: {
      lon: 5.1, dat: 902, D: 9.2, vai: { be: { ai: 'bekham', x: 466, the: { T: 'bedang', P: 'bedang' } } },
      dien: ['0.6 be nhin phai', '4.7 be nhin ta', '4.75 be mat ngu 0.4', '6.75 be nhin ta', '7.1 be nhin len', '8.1 be nhin ta', '6.35 be mat vui 0.5'],
      chay: (ta) => khoang(ta, 0.75, 4.7, 0.35), pha: (ta) => ta * 11.5, LAU: 5.2,
      sua(the, ta) {
        const k = this.chay(ta), a = this.pha(ta), p = the.be; p.rot += 5 * k; p.dy -= Math.abs(S(a)) * 5 * k
        for (const t of 'TP') { const s = phia(t); p.tay[t] = phaTay(p.tay[t], { c: [s * 26 + 13 + s * C(a) * 11, -50 - s * C(a) * 10], k: 1.5, dai: 46, nghi: false }, k) }
        const z = khoang(ta, this.LAU, 6.9, 0.4); p.tay.P = phaTay(p.tay.P, { c: [5 + 17 * C((ta - this.LAU) * 6.5) * khoang(ta, 5.55, 6.6, 0.2), -108], k: 1.2, dai: 62, nghi: false }, z)
      },
      dung(x) {
        const n = DO_CANH.be(x, 'be'), sau = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.be.m
        return (ta, the, { hien }) => {
          const k = this.chay(ta), a = this.pha(ta), ch = (s) => { const b = a + (s > 0 ? PI : 0), r = chanNghi(s), nang = Math.max(0, S(b)); return { c: [tron(r.c[0], 1 + C(b) * 15, k), tron(r.c[1], -6 - nang * 13, k)], b: tron(0, C(b) > 0 ? -14 * C(b) : 38 * nang - 10 * C(b), k), g: tron(s, 1, k), d: k > 0.35 ? 1 : s } }
          n({ hong: 1 - 0.62 * k, chan: { T: ch(-1), P: ch(1) } }); const h = kep(hien)
          sua1(sau, h < 0.02 ? '' : `<g transform="translate(850 196) scale(${f(h * 92) / 100})"><g transform="rotate(${f(ta * 12)})">${vach(Array.from({ length: 10 }, (_, i) => { const q = (i * PI) / 5, r1 = 126 + 8 * S(ta * 5 + i * 2.1); return `M${f(C(q) * 100)} ${f(S(q) * 100)}L${f(C(q) * r1)} ${f(S(q) * r1)}` }).join(''), M.nghe, 15)}</g>${cham(0, 0, 78, '#f0b63f')}</g>` + [0, 1, 2].map((i) => { const u = ((ta * 1.8 + i / 3) % 1 + 1) % 1; return `<circle class="dat" cx="${f(406 - 190 * u)}" cy="${f(888 - 26 * u)}" r="${f((9 + 17 * u))}" opacity="${f(k * (1 - u) * 10) / 10}"/>` }).join(''))
          // Ba giọt lần lượt lăn từ trán xuống cằm rồi rơi; lau xong còn một giọt ngồi lì trên chóp tóc.
          let s = ''; const lau = 5.75
          ;[[1, -21, -1], [2.05, 27.5, 0.4], [3.1, 3.5, 0]].forEach(([t, X, e], i) => { const u = kep((ta - t - 0.45) / 2), z = nay((ta - t) / 0.4), roi = Math.max(0, ta - t - 2.3), y = -107 + 24 * muot(u) + 120 * roi * roi, xx = X + e * 5.500 * S(u * PI * 0.6); if (z > 0 && y < 2 && !(ta > lau && !roi)) s += giot(xx, y, z * 0.8, { gx: 0.4 * S(ta * 3 + i), nham: xung((ta + i * 0.7) % 1.9, 0, 0.18), xoay: -the.be.rot * 0.6 }) })
          const c = nay((ta - 4.2) / 0.4) * muot((8.95 - ta) / 0.25); if (c > 0) s += giot(5 + S(ta * 2.6) * 0.6, -148, c * 1.05, { xoay: S(ta * 2.6) * 7, nham: xung(ta % 2.1, 0, 0.17), gx: 0.7 * S(ta * 1.3) })
          const z = khoang(ta, this.LAU - 0.05, 6.95, 0.25); let kh = ''; if (z > 0.02) { const [X, Y] = the.be.tay.P.c, w = S(ta * 6.5) * 2.5; kh = `<g transform="translate(${f(X)} ${f(Y)}) scale(${f(z * 100) / 100})">${mien(outline([[-15, -9, 0.4], [14, -10, 0.4], [16 + w * 0.4, 4], [14 + w, 19, 0.4], [0 + w, 17], [-14 + w, 20, 0.4], [-15 + w * 0.4, 5]]), M.trang)}${vach(`M${f(-14 + w * 0.8)} 12.500Q0 10.500 ${f(14 + w * 0.8)} 12.500`, M.lam, 3)}${vach('M-5-9Q0-13 6-9', DA, 6.5)}</g>` }
          sua1(g, `<g transform="${dinh(m, the.be, ta, this.D)}">${s}${kh}</g>`)
        }
      },
    },
  })
  Object.assign(THE_TAY, { giosach: (s) => ({ c: [s * 28, -24], k: 1.3, dai: 40, nghi: false }), giosach2: (s) => ({ c: [s * 28, -24], k: 1.3, dai: 40, nghi: false }) })
  Object.assign(CHUNG, { 首: '头' })
}
