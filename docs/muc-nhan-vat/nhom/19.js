/* 19 (phần đầu). MÙA VÀ BUỔI: 春夏秋冬季暑早晨旦午晚夜夕.
   Dùng chung được: NHAN_VAT.caymua (cây bốn mùa, mắt trên thân; mặc áo bằng DO_CANH.macCay), nhacuaso (nhà đỏ có cửa sổ to), concu, vesau, mucdong; DO_THEM.mulenbong, khanmong; DO_CANH.khungMua, buom, bongDo. */
{
  const { goc, sao, dam, theo } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, khuat, datChan, can } = DO_CANH.tien
  const NGAY = '#a9d0e4', DEM = '#54708f', DEM_DAM = '#3f5872', NANG = '#f2b632', TIA = '#f7d47c', TRANG = '#f7e2a4', VET = '#e8cd85', GO = '#a8703c', GO_DAM = '#7d4f28', TOI = '#5a3426'
  const so16 = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), pha = (a, b, u) => { const A = so16(a), B = so16(b); return '#' + A.map((v, i) => Math.round(tron(v, B[i], kep(u))).toString(16).padStart(2, '0')).join('') }
  /** Màu theo giờ: [[giây, màu], …]. */
  const mauLuc = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return pha(K[i - 1][1], K[i][1], muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K.at(-1)[1] }
  const khongVien = (...v) => { for (const q of v) for (const m of [q.m, ...q.chuoi.map((c) => c.m)]) { m.gVien.style.display = 'none'; m.bong.style.fill = '#1d1a16' } }
  /** Bóng dưới chân nhạt, gọi trong sua(). */
  const nhat = (the) => { for (const k in the) the[k].dat *= 0.13 }
  /** Mảng phủ kín khung, và dải đất dâng lên từ đáy khung. Gọi (hien, màu mới). */
  const troi = (cha, mau) => { const e = el(cha, 'path', { d: 'M-60-60H1084V1084H-60Z', fill: mau }); return (h, m) => { e.style.opacity = f(kep(h) * 100) / 100; if (m && e.mau !== m) e.setAttribute('fill', (e.mau = m)) } }
  const daiDat = (cha, d, mau) => { const e = el(cha, 'path', { d, fill: mau }); return (h, m) => { e.setAttribute('transform', `translate(0 ${f(500 * (1 - h))})`); if (m && e.mau !== m) e.setAttribute('fill', (e.mau = m)) } }
  /** Nhóm trống ngay trước hoặc ngay sau một vai trong thứ tự vẽ. */
  const truocVai = (v) => { const g = el(null, 'g'); v.m.g.before(g); return g }, sauVai = (v) => { const g = el(null, 'g'); v.m.g.after(g); return g }

  /* ================= Cây bốn mùa: thân cành là mình, tán là áo ================= */
  const CANH_CAY = goc([[-29, 0, 4], [-18, -10, 6], [-17, -34, 8], [-18, -56, 6], [-32, -74, 6], [-62, -87, 2.5], [-63, -93, 2.5], [-38, -86, 5], [-49, -115, 2], [-44, -118, 2], [-27, -89, 5], [-12, -77, 4], [-10, -100, 5], [-22, -130, 2], [-17, -133, 2], [-3, -110, 4], [1, -143, 2], [6, -143, 2], [8, -108, 4], [23, -129, 2], [27, -126, 2], [14, -96, 5], [13, -78, 4], [28, -90, 5], [45, -118, 2], [50, -115, 2], [39, -87, 5], [63, -93, 2.5], [63, -87, 2.5], [32, -74, 6], [18, -56, 6], [17, -34, 8], [19, -10, 6], [30, 0, 4], [0, -3, 8]])
  const CUM = [[0, -90, 25], [-26, -89, 21], [26, -88, 21], [-1, -112, 25], [-30, -112, 21], [30, -112, 21], [-48, -94, 18], [48, -93, 18], [-14, -130, 20], [16, -131, 19], [-55, -80, 11], [56, -79, 11], [1, -144, 13]].map(([x, y, r]) => ({ x, y, r, tre: kep((Math.hypot(x, y + 74) - 12) / 62) }))
  const SANG = [[-34, -101, 13], [-6, -122, 14], [27, -120, 12], [12, -96, 13], [-14, -90, 11], [46, -97, 10], [-51, -91, 9]]
  const AO = { hong: ['#e994a7', '#f3bcc7'], xanh: ['#548548', '#6d9c58'], vang: ['#d9812f', '#eeb047'] }
  const HOA = [[-46, -101, 5], [-24, -122, 5.4], [3, -103, 5.6], [21, -132, 4.8], [38, -108, 5.4], [-14, -86, 4.6], [54, -88, 4.4], [26, -84, 4.6], [-56, -83, 3.8], [-4, -140, 4.4], [-33, -91, 4]]
  const bong5 = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${f(r * 20) / 100})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-3.300" rx="2.700" ry="3.300" transform="rotate(${a})"/>`).join('')}<circle r="1.700" fill="#dda033"/></g>`
  const quaTao = (x, y, k) => (k < 0.03 ? '' : `<g transform="translate(${x} ${y}) scale(${f(k * 100) / 100})">${cham(0, 0, 6.6, M.son)}${vach('M0-6q.500-4 3-5.500', M.nau, 2)}</g>`)
  /** Tuyết nằm trên cành. bo: 1 là cụm tuyết ở đầu cành trái đã rơi mất. */
  const TUYET = [['M-60-92L-41-86.500', 7], ['M-47-117L-31-91', 6], ['M-19.500-132L-9-108', 6], ['M3.500-143V-116', 6], ['M25-128L15-103', 6], ['M47.500-117L34-91', 6], ['M61-92L42-86.500', 7], ['M-25-84Q-17-78-11-79', 8], ['M25-84Q18-78 12-80', 8]]
  const veAo = (ten, k, truoc, bo = 0) => {
    if (k <= 0.01) return ''
    if (ten === 'tuyet') return truoc ? TUYET.map(([d, w], i) => (i === 0 && bo ? '' : vach(d, M.trang, f(w * nay(kep(k * 2 - i * 0.1)))))).join('') + (bo ? '' : E(-54, -92, 11 * k, 6 * k, M.trang)) + mien('M-31 1C-28-7-16-9-9-5C2-9 20-10 32 1Z', M.trang, `opacity="${f(k)}"`) : ''
    const [m1, m2] = AO[ten], u = (tre) => nay(kep((k * 1.75 - tre * 0.75))), b = (l, m) => `<g fill="${m}">${l.map((q) => { const z = u(q.tre); return z > 0.02 ? `<circle cx="${q.x}" cy="${q.y}" r="${f(q.r * z)}"/>` : '' }).join('')}</g>`
    if (!truoc) return b(CUM, m1)
    const z = SANG.map(([x, y, r]) => ({ x, y, r, tre: kep((Math.hypot(x, y + 74) - 12) / 62) })); let s = b(ten === 'xanh' ? CUM.filter((_, i) => i !== 0) : [CUM[3], CUM[8], CUM[4]], m1) + b(z, m2)
    if (ten === 'hong') s += `<g fill="${M.trang}">${HOA.map(([x, y, r], i) => { const h = nay(kep(k * 2.1 - 1 - (i % 5) * 0.03 - kep((Math.hypot(x, y + 74) - 12) / 62) * 0.07)); return h > 0.02 ? bong5(x, y, r * h) : '' }).join('')}</g>`
    if (ten === 'xanh') s += quaTao(-41, -84, u(0.7)) + quaTao(22, -108, u(0.8)) + quaTao(-10, -138, u(1)) + quaTao(51, -84, u(0.9))
    return s
  }
  /** Món tán cây: mua(t) trả về [[tên áo, mức 0…1, x0, x1], …], x0 và x1 (đơn vị của cây) là khúc còn thấy, bỏ trống là thấy hết. */
  const tan = (truoc) => ({ ten: 'tan', lop: truoc ? 'than' : 'sau', thu: 0, goc: [0, -70], ve: '', song(g, t) {
    const l = this.mua?.(t) ?? [['xanh', 1]], id = (this.id ??= maId('ta')), s = l.map(([ten, k, x0, x1], i) => { const v = veAo(ten, k, truoc, this.roi?.(t)); return x0 === undefined || !v ? v : `<clipPath id="${id}${i}"><path d="M${f(x0)}-190H${f(x1)}V20H${f(x0)}Z"/></clipPath><g clip-path="url(#${id}${i})">${v}</g>` }).join('')
    if (g.cu !== s) g.innerHTML = g.cu = s
  } })
  Object.assign(NHAN_VAT, {
    caymua: vat('Cây bốn mùa', 132, 157, CANH_CAY, { x: 8.6, y: -45, to: 1.5 }, () => [tan(0), { lop: 'than', thu: 0, goc: [0, -30], ve: vach('M-9-24V-10M10-22V-12M1-15V-6', '#63361f', 2.4) }, tan(1)], { mau: { mau: M.nau } }),
  })
  /** Mặc áo cho cây: mua(t) như ở tan(). roi(t): cụm tuyết đầu cành trái đã rơi chưa. */
  DO_CANH.macCay = (m, mua, roi) => { for (const q of m.mon) if (q.ten === 'tan') { q.mua = mua; q.roi = roi } }

  /* ================= Nhà đỏ có cửa sổ to ================= */
  const CS = [-93, -105, 37, -27], KINH = '#cfe4ea', DEN = '#f8d98c'
  const khungCua = (m = M.trang) => vach(`M${CS[0]} ${CS[1]}H${CS[2]}V${CS[3]}H${CS[0]}Z`, m, 6) + hop(CS[0] - 8, CS[3] + 1, CS[2] + 8, CS[3] + 9, 2, '#8c2a22')
  Object.assign(NHAN_VAT, {
    nhacuaso: { ...NHAN_VAT.ngoinha, ten: 'Ngôi nhà đỏ có cửa sổ to', mon: () => [...NHAN_VAT.ngoinha.mon('mau').slice(0, 2), { lop: 'than', thu: 2, goc: [-28, -30], ve: hop(...CS, 2, KINH) + mien('M-78-100H-50L-74-32H-93V-58Z', '#e3f0f3') + khungCua() }, { lop: 'than', thu: 2, goc: [80, 0], ve: mien('M55 0V-84C55-102 105-102 105-84V0Z', M.nau, `stroke="${M.trang}" stroke-width="6" stroke-linejoin="round" paint-order="stroke"`) + vach('M64-82C66-90 94-90 96-82V-52H64ZM64-42H96V-10H64Z', '#a4663f', 2.6) + cham(98, -47, 3, M.nghe) + hop(49, -5, 111, 1, 2, '#cdbfa3') }] },
  })

  /* ================= Khung cảnh chung của 春 夏 秋 冬 晚 夜 ================= */
  const XN = 285, YN = 826, LN = 1.86, XC = 768, YC = 850, LC = 3.2, XM = 604, YM = 966
  const sanNha = (x, y) => [XN + x * LN, YN + y * LN], sanCay = (x, y) => [XC + x * LC, YC + y * LC]
  const VAI = (them = {}) => ({ nha: { ai: 'nhacuaso', x: XN, y: YN, lon: LN }, cay: { ai: 'caymua', x: XC, y: YC, lon: LC }, ...them })
  /** Trời, hai dải đất, và bóng đổ dưới nhà với cây. Trả về ve(hien, trời, đất xa, đất gần, bóng). */
  const khungMua = (x, cha = x.sau) => {
    const nen = troi(cha, NGAY), giua = el(cha, 'g'), xa = daiDat(cha, 'M-60 790C120 744 330 752 520 780S880 744 1084 776V1100H-60Z', '#b9cba3'), gan = daiDat(cha, 'M-60 822C160 806 400 820 600 812S900 806 1084 820V1100H-60Z', '#a5bd8f'), b = el(cha, 'g'); b.innerHTML = E(XN + 6, YN + 4, 258, 15, '#000') + E(XC, YC + 3, 150, 15, '#000'); b.setAttribute('opacity', 0.1)
    return { giua, ve(h, m, x1, g) { nen(h, m); xa(h, x1); gan(h, g); b.style.opacity = f(kep(h) * 11) / 100 } }
  }
  DO_CANH.khungMua = khungMua
  const chung = (the, ta, vai, D) => { for (const k of ['nha', 'cay']) { the[k].dat = 0; nin(vai[k].m, the[k], ta, D); if (ta < 0.9) the[k].q *= 0.4 } nhat(the) }
  /** Khóm cỏ, k: mọc tới đâu. */
  const khomCo = (x, y, k, m, l = 1, nga = 0) => (k <= 0.02 ? '' : `<g transform="translate(${x} ${y}) scale(${f(l * 100) / 100} ${f(l * k * 100) / 100})">${mien(`M-15 0Q-17-20 ${f(-25 + nga)}-32Q-8-22-5 0ZM-7 0Q-4-30 ${f(1 + nga)}-46Q8-28 6 0ZM4 0Q9-22 ${f(24 + nga)}-34Q18-16 14 0Z`, m)}</g>`)
  const CO_XUAN = [[60, 900, 1], [176, 958, 1.2], [352, 912, 0.95], [470, 976, 1.15], [742, 966, 1.15], [880, 918, 1], [960, 978, 1.2]]
  /** Con bướm nhìn nghiêng từ trên, vo từ 0 (khép) tới 1 (xoè). */
  DO_CANH.buom = (x, y, s, g, vo, m1, m2) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(s * 100) / 100})">${[-1, 1].map((d) => `<g transform="scale(${f(d * (0.18 + 0.82 * vo) * 100) / 100} 1)">${mien('M1-2C8-26 34-30 36-15C37-3 18 3 1 1ZM1 1C16 2 27 9 22 20C16 29 4 20 1 4Z', m1)}${cham(24, -15, 5, m2)}${cham(15, 13, 3.6, m2)}</g>`).join('')}${vach('M0-10V13', M.muc, 5.4)}${vach('M-1-12Q-3-20-9-22M1-12Q3-20 9-22', M.muc, 2.2)}</g>`

  /* ================= 春 ================= */
  const BUOM = [[M.nghe, '#fff1c4'], ['#5a8fb8', '#d5e8f2'], [M.trang, '#f0b7c2']]
  Object.assign(CANH, {
    春: {
      lon: 1, dat: YC, D: 9, vai: VAI({ muc: { ai: 'mucngam', x: XM, y: YM, lon: 2.72 } }),
      dien: ['0.75 muc nhin trenphai', '1.05 cay mat tron 0.5', '1.75 cay mat vui 1.3', '1.8 nha nhin phai', '2 muc mat vui 0.9', '2.95 muc nhin ta', '3.2 cay nhin trai', '4.3 nha nhin ta', '5.1 muc nhin len', '5.15 cay nhin trai', '5.15 nha nhin phai', '6.2 muc mat vui 1', '7.2 muc nhin len', '8.2 muc nhin ta', '7.4 cay mat vui 0.9', '7.9 nha mat vui 0.6'],
      /** Ba con bướm từ tán hoa bay ra, lượn quanh mực; con vàng đậu lên chóp đầu mực từ giây 5 tới 7.6. */
      buom(t, i, dinh) {
        const a = PI / 2 + 1.35 * S(t * (0.95 + i * 0.12) + i * 2.1), V = [XM - 6 + C(a) * 122, 780 - S(a) * (190 + 34 * i) + 12 * S(t * 3 + i)], u = len(t, 2.1 + i * 0.3, 1.1), P = sanCay([-40, 10, -20][i], [-100, -118, -84][i]); let X = tron(P[0], V[0], u), Y = tron(P[1], V[1], u) - 60 * S(u * PI), d = 0
        if (i === 0) { d = len(t, 4.4, 0.75) * (1 - len(t, 7.55, 0.7)); X = tron(X, dinh[0], d); Y = tron(Y, dinh[1] - 6, d) - 30 * S(d * PI) } return { X, Y, d }
      },
      sua(the, ta, vai) { const p = the.muc; chung(the, ta, vai, this.D); const g = khoang(ta, 3.1, 4.7, 0.35); p.tay.P = phaTay(p.tay.P, { c: [54, -78 + 4 * S(ta * 5)], k: 0.8, dai: 60 }, g); if (ta > 3 && ta < 4.9) { const b = this.buom(ta, 1, [0, 0]); p.gx = kep((b.X - XM) / 150, -1, 1); p.gy = -0.6 } const im = khoang(ta, 5.1, 7.5, 0.25); p.q -= 0.045 * im; p.q += 0.03 * rung(ta, 5.1, 16, 5); the.cay.q -= 0.03 * xung(ta, 0.8, 1.5) },
      dung(x) {
        khongVien(...Object.values(x.vai)); const k = khungMua(x), co = el(x.sau, 'g'), co2 = el(x.truoc, 'g'), b = el(x.truoc, 'g'); DO_CANH.macCay(x.vai.cay.m, (t) => [['hong', kep((t - 0.75) / 1.35)]])
        return (ta, the, { hien }) => {
          const h = kep(hien), z = len(ta, 0.9, 1.1); k.ve(hien, pha('#dcdcd0', '#bfe0e8', z), pha('#d3cbb0', '#c3d7a8', z), pha('#c6ba98', '#a3c385', z))
          const moc = (l) => l.map(([X, Y, s], i) => khomCo(X, Y, Math.min(nay((ta - 1.15 - ((i * 3) % 7) * 0.1) / 0.45), nay((this.D - 0.2 - ta) / 0.3)), '#6f9c55', s * 1.15, 3 * S(ta * 1.6 + i))).join('')
          co.innerHTML = moc(CO_XUAN.filter((q) => q[1] < 930)); co2.innerHTML = moc(CO_XUAN.filter((q) => q[1] > 930))
          const D1 = x.vai.muc.m.raSan(the.muc, [0, -126]); let s = ''
          BUOM.forEach(([a, c], i) => { const q = this.buom(ta, i, D1), r = Math.min(nay((ta - 2 - i * 0.3) / 0.4), nay((this.D - 0.25 - ta) / 0.3)); if (r > 0.02) s += DO_CANH.buom(q.X, q.Y, 1.12 * r, tron(16 * S(ta * 2.1 + i * 2), 0, q.d), tron(Math.abs(S(ta * 11 + i)), 0.55 + 0.45 * S(ta * 2.4), q.d), a, c) })
          // Vài cánh hoa rơi.
          for (let i = 0; i < 7; i++) { const u = (ta - 2.3 - i * 0.62) / 2.9; if (u > 0 && u < 1) { const [X, Y] = sanCay(-50 + ((i * 37) % 100), -78); s += `<ellipse rx="9" ry="5.500" fill="#f3bcc7" transform="translate(${f(X + S(u * 8 + i) * 26 - 40 * u)} ${f(Y + (930 - Y + (i % 3) * 14) * u)}) rotate(${f(u * 300 + i * 50)})" opacity="${f(h * kep((1 - u) / 0.1) * kep(u / 0.08) * 10) / 10}"/>` } }
          b.innerHTML = s
        }
      },
    },
  })

  /* ================= 秋 ================= */
  DO_THEM.khanmong = (k, m = M.ngoc) => [{ lop: 'ao', thu: 0, goc: [0, -34], ve: mien('M-50-42Q0-31 50-42V-29Q0-18-50-29Z', m) + vach('M-40-36Q0-26 40-36', '#66a59a', 2.2) }, { lop: 'truoc', thu: 1, goc: [-13, -30], lac: 2.2, dai: 0.01, ve: mien(goc([[-20, -34, 3], [-7, -33, 3], [-9, -5, 2], [-23, -6, 2]]), m, `stroke="#2b655e" stroke-width="1.400"`) + vach('M-21-11L-9-10', '#66a59a', 2.4) }]
  const LA_THU = ['#e08a32', '#eeb047', '#c8602c', '#d9812f'], laThu = (x, y, g, k, m) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(k * 100) / 100})">${mien('M-24 0C-14-16 10-16 24 0C10 15-14 15-24 0Z', m)}${vach('M-32 0H14', '#8a4a22', 3)}</g>`
  const XD = 616, YD = 962, CHAM_DAT = 4.32
  Object.assign(CANH, {
    秋: {
      lon: 1, dat: YC, D: 9.4, vai: VAI({ muc: { ai: 'mucngam', x: XM, y: YM, lon: 2.72, them: ['khanmong'] } }),
      dien: ['0.8 muc nhin trenphai', '1 cay nhin len', '1.5 cay nhin trai', '1.6 muc nhin trai', '2.75 muc nhin phai', '2.5 cay nhin xuongtrai', '3.1 nha nhin phai', '4.35 cay mat tron 0.6', '4.35 nha mat tron 0.5', '5.2 muc nhin ta', '5.95 muc mat vui 1.5', '5.9 cay mat vui 1.2', '5.95 nha mat vui 1', '7.5 muc nhin len', '8 muc nhin ta'],
      day: (t) => kep((t - 1.75) / 1.8),
      sua(the, ta, vai) {
        chung(the, ta, vai, this.D); const p = the.muc, m = vai.muc.m; let X = tron(XM, 318, len(ta, 1.6, 1.15)), Y = YM, q = XM - X, di = khoang(ta, 1.6, 2.75, 0.12)
        const c = kep((ta - 3.35) / 0.42), n = kep((ta - 3.77) / 0.55); X += 100 * c * c; q += 100 * c * c; di += khoang(ta, 3.35, 3.8, 0.08); X = tron(X, XD, n); Y = tron(Y, YD + 14, n)
        // Lấy đà, chạy, bật lên, rơi tùm vào đống lá; ngụp mất rồi ló đầu ra.
        p.q += 0.14 * xung(ta, 3.02, 3.4); const sau = len(ta, CHAM_DAT - 0.08, 0.16) * (1 - nay((ta - 5.25) / 0.45)); datChan(vai, the, 'muc', X, Y, q, di, 34)
        if (n > 0 && n < 1) { p.dy -= 86 * S(n * PI); p.bong = S(n * PI); p.rot += 16 * S(n * PI); p.q -= 0.08 } p.dy += 88 * sau; p.dat *= n > 0.6 ? 0 : 1
        p.q += 0.05 * rung(ta, 5.35, 17, 4)
        const vung = Math.max(S(n * PI), khoang(ta, 5.3, 6.7, 0.25)); for (const s of ['T', 'P']) p.tay[s] = phaTay(p.tay[s], { c: [phia(s) * 54, -88 + 4 * S(ta * 9 + phia(s))], k: 0.7, dai: 62 }, vung)
        the.cay.rot += 1.6 * rung(ta, CHAM_DAT, 13, 3)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const k = khungMua(x), g = el(x.truoc, 'g'); khuat(x, ['muc'], 'M-60-60H1084V982H-60Z'); DO_CANH.macCay(x.vai.cay.m, (t) => { const c = kep(1.05 - 0.62 * muot((t - 1.4) / 3.4)); return [['xanh', t < 1.25 ? 1 - 0.12 * len(t, 0.7, 0.5) : 0], ['vang', t < 0.55 ? 0 : Math.min(c, len(t, 0.5, 0.75))]] })
        const DONG = Array.from({ length: 34 }, (_, i) => { const u = ((i * 0.618) % 1) * 2 - 1, v = ((i * 0.377) % 1), H = 118 * (1 - u * u) ** 0.8; return { x: XD + 172 * u, y: YD + 12 - H * v, g: (i * 67) % 180, m: LA_THU[i % 4], tre: v * 0.6 + ((i * 0.23) % 1) * 0.3 } }).sort((a, b) => a.y - b.y)
        return (ta, the, { hien }) => {
          const h = kep(hien), z = len(ta, 0.6, 0.7); k.ve(hien, pha('#cfe0dc', '#f4e2bd', z), pha('#bccaa0', '#dcc792', z), pha('#a9bd8b', '#cdb27a', z)); let s = '', thu = Math.min(1, nay((this.D - 0.2 - ta) / 0.35)), no1 = xung(ta, CHAM_DAT, CHAM_DAT + 0.9)
          const cao = this.day(ta) * thu * (1 - 0.28 * len(ta, CHAM_DAT, 0.12)), r = 172 * (0.45 + 0.55 * cao) * (1 + 0.14 * len(ta, CHAM_DAT, 0.15))
          if (cao > 0.02) s += mien(`M${f(XD - r)} ${YD + 24}C${f(XD - r * 0.86)} ${f(YD - 62 * cao)} ${f(XD - r * 0.4)} ${f(YD - 118 * cao)} ${XD} ${f(YD - 120 * cao)}C${f(XD + r * 0.42)} ${f(YD - 116 * cao)} ${f(XD + r * 0.84)} ${f(YD - 58 * cao)} ${f(XD + r)} ${YD + 24}Q${XD} ${YD + 38} ${f(XD - r)} ${YD + 24}Z`, '#d9812f')
          DONG.forEach((q, i) => { const a = nay((ta - 1.8 - q.tre * 1.9) / 0.3) * thu; if (a > 0.02) s += laThu(XD + (q.x - XD) * (r / 172), YD + 12 - (YD + 12 - q.y) * (0.25 + 0.75 * cao), q.g + 8 * no1 * S(i * 2 + ta * 20), 1.25 * a, q.m) })
          // Lá rụng, bay lượn xuống đống lá.
          for (let i = 0; i < 20; i++) { const u = (ta - 1.05 - i * 0.29 - (i > 11 ? 2.2 : 0)) / 1.6; if (u <= 0 || u >= 1 || i > 17) continue; const [X, Y] = sanCay(-52 + ((i * 41) % 105), -84 - ((i * 17) % 40)), X1 = XD - 110 + ((i * 53) % 220); s += laThu(tron(X, X1, u) + S(u * 7 + i) * 34 * (1 - u), tron(Y, YD - 50, u * u * 0.4 + u * 0.6), i * 50 + S(u * 7 + i) * 60, 1.15 * kep(u / 0.1) * kep(thu), LA_THU[i % 4]) }
          // Lá tung lên khi mực nhảy vào.
          const w = ta - CHAM_DAT; if (w > 0 && w < 1.4) for (let i = 0; i < 26; i++) { const a = ((i * 0.618) % 1) * 2 - 1, v = 700 + ((i * 97) % 5) * 120, t = w * 1.5, X = XD + a * 260 * (1 - Math.exp(-t * 2.2)) + S(t * 5 + i) * 16, len1 = v * 0.36 * (1 - Math.exp(-t * 4.4)), Y = YD - 70 - len1 * 1.35 + 210 * t * t; if (Y < YD + 14) s += laThu(X, Y, i * 40 + t * (i % 2 ? 260 : -240), 1.2, LA_THU[(i + 1) % 4]) }
          // Một chiếc lá dính lại trên đầu.
          g.innerHTML = s; const d = ta > 5.2 && ta < 9.15 ? x.vai.muc.m.raSan(the.muc, [3, -120]) : null; if (d) g.insertAdjacentHTML('beforeend', laThu(d[0], d[1], -14 + 5 * S(ta * 2), 1.35 * Math.min(1, nay((9.12 - ta) / 0.25)), LA_THU[1]))
        }
      },
    },
  })

  /* ================= 冬 ================= */
  const AO_BONG = '#dda033', BONG_DAM = '#bd8222'
  DO_THEM.mulenbong = (k, m = M.ngoc, d = '#2b655e') => [{ lop: 'truoc', thu: 2, goc: [0, -80], lac: 0.4, ve: cham(1, -142, 11, M.trang) + mien(outline([[0, -137], [21, -130], [39, -108], [40, -84], [0, -78], [-40, -84], [-39, -109], [-20, -130]]), m) + vach('M-15-131Q-22-110-21-92M1-134V-90M17-131Q23-110 22-92', d, 3) + mien(goc([[-43, -92, 7], [0, -86, 9], [43, -92, 7], [42, -75, 7], [0, -69, 9], [-42, -75, 7]]), M.trang) + vach('M-30-86V-78M-15-84V-75M0-83V-74M15-84V-75M30-86V-78', '#dccfb4', 2.6) }]
  NHAN_VAT.mucdong = { ...NHAN_VAT.mucngam, ten: 'Mực mùa đông', vai: [25, -36], tay: { mau: { da: M.ngoc, ao: AO_BONG, cuon: M.trang, rong: [8, 7] } }, mon: () => [{ lop: 'than', thu: 0, goc: [0, -20], ve: mien(outline([[-27, -43], [0, -41], [27, -43], [37, -34], [35, -26, 0.5], [39, -18], [34, -6], [0, -3], [-34, -6], [-39, -18], [-35, -26, 0.5], [-37, -34]]), AO_BONG) + vach('M-35-27Q0-20 35-27M-37-15Q0-9 37-15M0-38V-4', BONG_DAM, 2.4) }, { lop: 'than', thu: 1, goc: [0, -40], ve: mien(outline([[-30, -44], [0, -40], [30, -44], [33, -37], [0, -31], [-33, -37]]), M.trang) }] }
  const ROI = 4.35, TRUNG = 4.72, GIU = 5.95
  Object.assign(CANH, {
    冬: {
      lon: 1, dat: YC, D: 9, vai: VAI({ muc: { ai: 'mucdong', x: XM, y: YM, lon: 2.72, them: ['mulenbong'] } }),
      dien: ['1.1 muc nhin trai', '1.8 nha mat ngu 0.8', '2.5 muc nhin ta', '3.6 muc nhin trai', '3.9 cay nhin trai', '4.1 cay mat ngu 0.3', '4.72 muc mat tron 0.55', '4.75 cay mat tron 0.5', '5.3 muc nhin len', '5.3 cay nhin ta', '5.75 muc nhin ta', '5.95 muc mat ngu 0.5', '6.7 muc nhin phai', '6.9 cay mat vui 1', '7.1 muc mat vui 0.9', '8.1 muc nhin ta'],
      sua(the, ta, vai) {
        chung(the, ta, vai, this.D); const p = the.muc, run = khoang(ta, 0.9, 8.5, 0.4) * (0.45 + 0.55 * Math.max(0, S(ta * 2.1))) * (ta > ROI && ta < 5.8 ? 0.15 : 1); p.dx += 1.1 * S(ta * 44) * run; p.rot += 0.7 * S(ta * 40 + 1) * run
        const om = khoang(ta, 0.8, 8.6, 0.4) * (1 - khoang(ta, GIU - 0.1, 6.7, 0.2)); p.tay.T = phaTay(p.tay.T, { c: [6, -24], k: 1.3, dai: 50, tr: 1 }, om); p.tay.P = phaTay(p.tay.P, { c: [-5, -19], k: 1.3, dai: 50, tr: 1 }, om)
        p.q += 0.17 * xung(ta, TRUNG, TRUNG + 0.3) + 0.05 * rung(ta, TRUNG + 0.3, 18, 6); const lac = khoang(ta, GIU, 6.6, 0.12); p.rot += 11 * S((ta - GIU) * 26) * lac; the.cay.rot += 1.3 * rung(ta, 4.1, 24, 4); the.cay.q += 0.02 * xung(ta, 4.05, 4.35)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const k = khungMua(x), g0 = el(x.sau, 'g'), mai = sauVai(x.vai.nha), g = el(x.truoc, 'g'), tuyet = el(x.truoc, 'g'); DO_CANH.macCay(x.vai.cay.m, (t) => [['tuyet', len(t, 0.35, 0.6)]], (t) => t > ROI)
        const hat = Array.from({ length: 30 }, (_, i) => { const r = 5 + (i % 4) * 1.8; return Object.assign(el(tuyet, 'circle', { r, fill: M.trang }), { X: (i * 397) % 1024, v: 95 + (i % 5) * 22, p: (i * 0.618) % 1 }) })
        return (ta, the, { hien }) => {
          const h = kep(hien), n = x.vai.nha.m; for (const q of Object.values(x.vai.muc.m.tay)) q.da.setAttribute('fill', h > 0.6 ? M.ngoc : 'var(--muc)'); k.ve(hien, '#b9ccd9', '#dbe6ec', M.trang)
          // Mái nhà trắng xoá, tuyết đọng bậu cửa.
          theo(mai, n, the.nha, ta, this.D); const z = Math.min(nay((ta - 0.55) / 0.5), nay((this.D - 0.15 - ta) / 0.3)); if (mai.z !== z) { mai.z = z; mai.innerHTML = z > 0.02 ? `<g transform="translate(0 ${f(-14 * (1 - z))})" opacity="${f(kep(z * 1.5) * 10) / 10}">${mien(goc([[-137, -141, 5], [-134, -163, 12], [-4, -306, 16], [10, -304, 14], [42, -270, 4], [79, -230, 4], [136, -164, 12], [138, -141, 5], [124, -134, 9], [108, -146, 8], [92, -140, 9], [76, -172, 10], [58, -180, 10], [44, -212, 10], [27, -222, 9], [0, -258, 12], [-26, -226, 10], [-40, -210, 10], [-58, -184, 9], [-76, -176, 10], [-90, -146, 9], [-108, -142, 10], [-124, -132, 8]]), M.trang)}${hop(41, -303, 83, -289, 7, M.trang)}${hop(-101, -35, 45, -25, 5, M.trang)}</g>` : '' }
          hat.forEach((e) => { const u = ((ta * e.v) / 1060 + e.p) % 1; e.setAttribute('transform', `translate(${f((e.X + S(ta * 1.2 + e.p * 9) * 22 + 1024) % 1024)} ${f(-20 + 1060 * u)})`); e.style.opacity = f(h * 10) / 10 })
          let s = ''; const m = x.vai.muc.m
          // Hơi thở: cụm trắng nhỏ phả ra trước mặt.
          for (const a of [1.35, 2.35, 3.35, 6.95, 7.75]) for (let i = 0; i < 3; i++) { const u = (ta - a - i * 0.1) / 1.15; if (u > 0 && u < 1) { const [X, Y] = m.raSan(the.muc, [-20, -47]); s += cham(f(X - 34 - 84 * (1 - (1 - u) ** 2) - i * 17), f(Y - 58 * u - (i % 2) * 17), f((10 + 13 * u - i * 2) * kep(u / 0.15)), M.trang, `opacity="${f(h * kep((1 - u) / 0.3) * 10) / 10}"`) } }
          // Cụm tuyết trên cành rơi trúng đầu, rồi mực lắc cho văng.
          const D1 = m.raSan(the.muc, [0, -128]), R = sanCay(-54, -93); if (ta > ROI && ta < TRUNG) { const u = (ta - ROI) / (TRUNG - ROI); s += E(tron(R[0], D1[0], u), tron(R[1], D1[1], u * u), 40, 27, M.trang) }
          else if (ta >= TRUNG && ta < 6.6) { const v = len(ta, GIU + 0.05, 0.3), y = the.muc.rot; if (v < 1) s += `<g transform="translate(${f(D1[0])} ${f(D1[1] + 16)}) rotate(${f(y)}) scale(${f((1 - v) * 116) / 100})">${mien(outline([[-74, 34], [-66, 4], [-40, -28], [0, -46], [38, -30], [66, 2], [76, 33], [50, 40], [28, 30], [4, 42], [-24, 31], [-48, 42]]), M.trang)}</g>` }
          for (const [a, n1, R1] of [[TRUNG, 10, 120], [GIU + 0.05, 16, 200]]) { const w = (ta - a) / 0.75; if (w > 0 && w < 1) for (let i = 0; i < n1; i++) { const c = ((i + 0.5) / n1) * 2 - 1; s += cham(f(D1[0] + c * R1 * (1 - (1 - w) ** 2)), f(D1[1] + 10 - 60 * S(w * PI) * (1.2 - Math.abs(c)) + 130 * w * w), f((12 - (i % 3) * 3) * (1 - w * w)), M.trang) } }
          g.innerHTML = s
        }
      },
    },
  })

  /* ================= 旦: mặt trời đứng trên vạch chân trời ================= */
  const YV = 806
  Object.assign(NHAN_VAT, { chantroi: vat('Vạch chân trời', 226, 9, goc([[-113, -9, 4], [113, -9, 4], [113, 0, 4], [-113, 0, 4]]), { to: 0 }, () => [], { mau: { mau: '#5d4a63' } }), mattroidan: { ...NHAN_VAT.mattroi, ten: 'Mặt trời rạng đông', mat: { x: 15, y: -63, to: 2 } } })
  Object.assign(CANH, {
    旦: {
      lon: 4, dat: YV, D: 8.8, net: { troi: [0, 1, 2, 3], vachdat: [4] }, vai: { troi: { ai: 'mattroidan', x: 512, y: YV, lon: 1.28 }, vachdat: { ai: 'chantroi', x: 512, y: YV + 30 } },
      dien: ['0 troi mat ngu 1.15', '1.2 troi nhin len', '2.75 troi mat vui 0.7', '3.5 troi nhin ta', '4.3 troi nhin trai', '5 troi nhin phai', '5.7 troi nhin ta', '6 troi mat vui 1.4'],
      /** Nhô lên bằng hai cái rướn, rồi ngồi phịch lên vạch. 0: chìm nửa mình, 1: đứng hẳn trên vạch. */
      len: (t) => 0.42 * muot((t - 0.7) / 0.6) + 0.72 * muot((t - 1.45) / 0.65) - 0.14 * muot((t - 2.2) / 0.22),
      sua(the, ta, vai) {
        const p = the.troi, m = vai.troi.m, v = the.vachdat; nin(m, p, ta, this.D); nin(vai.vachdat.m, v, ta, this.D); p.dat = v.dat = 0; const ve = len(ta, this.D - 0.5, 0.45)
        m.y = YV - 5 + 300 * (1 - this.len(ta)) * (1 - 0); p.q += 0.1 * xung(ta, 0.45, 0.8) + 0.08 * xung(ta, 1.2, 1.52) - 0.06 * xung(ta, 1.5, 2.1) + 0.11 * xung(ta, 2.38, 2.7) + 0.05 * rung(ta, 2.7, 15, 4); v.dy = 2.6 * rung(ta, 2.4, 19, 3.4); p.rot += 2.4 * S(ta * 1.4) * khoang(ta, 3.2, 8, 0.6)
        // Mực chảy về từ đúng chỗ nó đang đứng.
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const nen = troi(x.sau, DEM_DAM), sao1 = [[140, 170, 9], [300, 92, 6], [520, 140, 7], [742, 96, 9], [896, 210, 7], [90, 400, 6], [934, 430, 8]].map(([X, Y, r]) => el(x.sau, 'circle', { cx: X, cy: Y, r, fill: '#f8edd6' })), qu = el(x.sau, 'g'), dat = daiDat(x.truoc, `M-60 ${YV + 12}H1084V1100H-60Z`, '#6a5a78'), anh = el(x.truoc, 'g'), may = el(x.truoc, 'g'), v = x.vai.vachdat.m
        return (ta, the, { hien }) => {
          const h = kep(hien), a = this.len(ta), z = kep(ta < 2.2 ? a * 0.95 : 1); nen(h, mauLuc([[0, DEM_DAM], [0.42, '#8a7894'], [0.75, '#e79d97'], [1, '#f7c0ad']], z)); sao1.forEach((e, i) => { e.style.opacity = f(h * (1 - len(z, 0.15, 0.5)) * (0.7 + 0.3 * S(ta * 3 + i)) * 100) / 100 })
          const [X, Y] = x.vai.troi.m.raSan(the.troi, [0, -50]); qu.innerHTML = [430, 340].map((r, i) => cham(f(X), f(Y), f(r * nay(z) * (1 + 0.012 * S(ta * 2 + i))), i ? '#fbdcae' : '#f9cfae', `opacity="${f(h * z * 10) / 10}"`)).join('')
          dat(hien, mauLuc([[0, '#364c64'], [0.5, '#6d5b77'], [1, '#c47f86']], z)); v.g.style.setProperty('--muc', mauLuc([[0, '#5d4a63'], [1, '#6b3b4e']], z))
          // Dải mây mỏng vắt ngang giữa mặt trời: nét giữa của chữ 日.
          const q = len(ta, 2.9, 1.1), Y1 = Y + 36, dx = 7 * S(ta * 1.1) - 330 * (1 - q); may.innerHTML = q > 0.01 && ta < 8.7 ? `<g opacity="${f(kep(q * 1.4) * (1 - len(ta, 8.3, 0.35)) * 10) / 10}">${hop(X + dx - 296, Y1 - 15, X + dx + 262, Y1 + 12, 13, '#fdeadb')}${hop(X + dx + 60, Y1 + 2, X + dx + 306, Y1 + 24, 11, '#fdeadb')}</g>` : ''
          // Ánh nắng vỡ thành vài vệt trên mặt đất phía trước.
          anh.innerHTML = [[866, 250], [908, 176], [948, 104]].map(([y, w], i) => hop(512 - w * z + 8 * S(ta * 1.8 + i), y - 7, 512 + w * z + 8 * S(ta * 1.8 + i), y + 7, 7, '#f5b48f', `opacity="${f(h * z * 9) / 10}"`)).join('')
        }
      },
    },
  })

  /* ================= 晚 và 夜: cùng nhà, cùng cây, cùng trăng ================= */
  const trangTron = (y, k = 1) => (k < 0.02 ? '' : `<g transform="translate(556 ${f(y)})">${cham(0, 0, 66, TRANG)}${cham(-24, -26, 11, VET)}${cham(26, 20, 13, VET)}${cham(-22, 24, 7, VET)}</g>`)
  const SAO = [[70, 150, 8], [196, 84, 10], [372, 120, 7], [440, 262, 8], [676, 92, 9], [806, 160, 7], [934, 84, 10], [976, 262, 7], [90, 330, 7], [660, 250, 6]]
  /** Mảng tối phủ lên nhà, cây, đất. Trong cửa sổ và con vật thức đêm nằm trên mảng này nên vẫn sáng. */
  const DEMTOI = (x) => { const e = sauVai(x.vai.cay), q = el(e, 'path', { d: 'M-60-60H1084V1084H-60Z', fill: '#24405e' }); const ve = (k) => { q.style.opacity = f(k * 100) / 100 }; ve.g = e; return ve }
  const cs = [...sanNha(CS[0], CS[1]), ...sanNha(CS[2], CS[3])], KHUNG_CUA = `M${f(cs[0])} ${f(cs[1])}H${f(cs[2])}V${f(cs[3])}H${f(cs[0])}Z`
  /** Con cú: đang ngủ thì mắt nhắm, mắt vàng mở theo q.mo(t). */
  NHAN_VAT.concu = vat('Con cú', 74, 92, outline([[0, -80, 0.7], [14, -84, 0.7], [27, -94, 0.4], [31, -72], [36, -46], [30, -16], [14, -1], [0, 0], [-14, -1], [-30, -16], [-36, -46], [-31, -72], [-27, -94, 0.4], [-14, -84, 0.7]]), { x: 14, y: -60, to: 1.75 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -20], ve: mien(outline([[0, -46], [18, -38], [20, -16], [0, 6], [-20, -16], [-18, -38]]), '#e3c794') + vach('M-9-33l4 4l4-4M3-33l4 4l4-4M-3-23l4 4l4-4M-13-21l4 4l3-3M9-22l3 3l4-4', '#a87c48', 2.4) },
    { lop: 'than', thu: 1, goc: [0, -46], ve: doi(() => mien('M25-50C39-42 40-16 27-5C22-18 20-34 25-50Z', '#6d4a28')) },
    { lop: 'mat', theo: 0.35, thu: 0, goc: [0, -60], duoiMat: 1, ve: cham(-14, -60, 16, '#d9b67c') + cham(14, -60, 16, '#d9b67c') },
    { ten: 'mat', lop: 'mat', theo: 0.6, thu: 0, goc: [0, -60], duoiMat: 1, ve: '', song(g, t) { const k = this.mo?.(t) ?? 1; g.innerHTML = k > 0.03 ? E(-14, -60, 12.5, 12.5 * k, '#f6c343') + E(14, -60, 12.5, 12.5 * k, '#f6c343') : '' } },
    { lop: 'mat', theo: 0.7, thu: 1, goc: [0, -50], ve: mien('M-5-53Q0-57 5-53Q4-46 0-41Q-4-46-5-53Z', '#e08a32') },
    { lop: 'truoc', thu: 1, goc: [0, 0], ve: vach('M-12-2V3M-7-2V3M7-2V3M12-2V3', '#e08a32', 4) },
  ], { mau: { mau: '#8a6238' }, mauMat: M.muc })
  const TAT = 1.2, MO_MAT = 3
  Object.assign(CANH, {
    夜: {
      lon: 1, dat: YC, D: 9.2, vai: VAI({ muc: { ai: 'mucngam', x: 200, y: 700, lon: 1.38, rieng: 1 }, cu: { ai: 'concu', x: 822, y: 592, lon: 1.95, rieng: 1 } }),
      dien: ['0.5 muc nhin ta', '1.35 nha mat ngu 7.7', '1.75 cay mat ngu 7.3', '3.5 cu nhin trai', '4.2 cu nhin phai', '4.9 cu nhin ta', '5.15 cu nghengdau 32 0.8', '6.5 cu nhin xuongtrai', '7.5 cu nhin ta', '7.8 cu nghengdau -26 0.6'],
      mo: (t) => nay((t - MO_MAT) / 0.22) * (1 - 0.94 * xung(t, 3.32, 3.5)) * (1 - 0.94 * xung(t, 4.75, 4.92)) * (1 - 0.94 * xung(t, 6.3, 6.48)) * (1 - len(t, 8.8, 0.2)),
      sua(the, ta, vai) {
        chung(the, ta, vai, this.D); const p = the.muc, m = vai.muc.m, c = the.cu, [X, Y] = sanNha(-45, -49); p.xoay = -80; p.rot = p.nhinRot = 0; p.dat = 0; p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s + 62; p.q += 0.03 * S(ta * 2.2); p.hien = ta > 0.3 && ta < this.D - 0.28 ? 1 : 0; if (ta > TAT) { p.mat = 'ngu'; p.nham = 0 } else if (ta > 1) p.nham = 0.6
        for (const s of ['T', 'P']) p.tay[s] = { c: [phia(s) * 25, -22], k: 0.6 }
        c.hien = Math.min(nay((ta - 0.5) / 0.4), nay((this.D - 0.25 - ta) / 0.3)); c.dat = 0; if (ta < MO_MAT) { c.mat = 'ngu'; c.nham = 0; c.gy = 0.5; c.q += 0.05 + 0.02 * S(ta * 2) } else { c.q -= 0.06 * xung(ta, MO_MAT, MO_MAT + 0.5); if (this.mo(ta) < 0.5) { c.nham = 1 } } if (ta > 8.95) c.mat = 'ngu'
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); DO_CANH.macCay(x.vai.cay.m, () => [['xanh', 1]]); const k = khungMua(x), toi = DEMTOI(x), bt = el(null, 'g'), cua = el(null, 'g'), vet = el(x.truoc, 'g'), z = el(x.truoc, 'g'); toi.g.after(bt, cua); khuat(x, ['muc'], KHUNG_CUA); cua.after(x.vai.muc.m.g.parentNode); const chan = el(null, 'g'); x.vai.muc.m.g.after(chan); const vien = el(null, 'g'); x.vai.muc.m.g.parentNode.after(vien)
        x.vai.cu.m.mon.find((q) => q.ten === 'mat').mo = this.mo
        return (ta, the, { hien }) => {
          const h = kep(hien), t = ta < TAT ? 1 : ta < TAT + 0.06 ? 0.25 : ta < TAT + 0.12 ? 0.8 : 0, d = len(ta, TAT, 0.25); k.ve(hien, pha('#6d89a8', '#5c7287', d), '#7d9683', '#6f8f72'); toi(h * tron(0.34, 0.52, d))
          bt.innerHTML = `<g opacity="${h}">${SAO.map(([X, Y, r], i) => sao(X, Y, r * 1.5 * (0.75 + 0.25 * S(ta * 2.2 + i * 1.9)) * tron(0.7, 1, d), '#f8edd6')).join('')}${trangTron(170)}</g>`
          const w = Math.min(nay((ta - 0.4) / 0.3), nay((this.D - 0.2 - ta) / 0.25)); cua.innerHTML = w > 0.02 ? `<g opacity="${kep(w)}">${mien(KHUNG_CUA, pha('#6f8dab', DEN, t))}${hop(cs[0], cs[3] - 44, cs[2], cs[3], 0, pha('#8aa3bb', '#fff3d0', t))}${mien(outline([[cs[0] + 6, cs[3] - 40], [cs[0] + 12, cs[3] - 70], [cs[0] + 58, cs[3] - 74], [cs[0] + 92, cs[3] - 40]]), pha('#b9c9d8', M.trang, t))}</g>` : ''
          const q = S(ta * 2.2) * 3; chan.innerHTML = w > 0.02 ? mien(`M${f(cs[0] + 122)} ${f(cs[3] + 4)}L${f(cs[0] + 118)} ${f(cs[3] - 60 - q)}Q${f(cs[0] + 170)} ${f(cs[3] - 96 - q)} ${f(cs[2] + 6)} ${f(cs[3] - 66)}V${f(cs[3] + 4)}Z`, pha('#3f6a94', '#5a8fb8', t)) + mien(`M${f(cs[0] + 122)} ${f(cs[3] + 4)}L${f(cs[0] + 118)} ${f(cs[3] - 60 - q)}L${f(cs[0] + 142)} ${f(cs[3] - 74 - q)}L${f(cs[0] + 146)} ${f(cs[3] + 4)}Z`, pha('#b9c9d8', M.trang, t)) : ''
          vien.innerHTML = w > 0.02 ? `<g opacity="${kep(w)}" transform="translate(${XN} ${YN}) scale(${LN})">${khungCua(pha('#b9c9d8', M.trang, t))}</g>` : ''
          const s1 = [[-93, 14], [37, 14], [62, 60], [-128, 60]].map(([a, b]) => sanNha(a, b).map(f).join(' ')); vet.innerHTML = t > 0.02 && w > 0.02 ? `<path d="M${s1.join('L')}Z" fill="${DEN}" opacity="${f(0.4 * t * w * 100) / 100}"/>` : ''
          z.innerHTML = [0, 1, 2].map((i) => { const a = ta - 1.75 - i * 0.95, u = a < 0 ? 0 : (a / 2.85) % 1, r = 0.6 + 0.95 * u; return a < 0 || ta > 8.9 ? '' : `<g transform="translate(${f(372 + 92 * u + S(u * 7) * 16)} ${f(640 - 330 * u)}) rotate(${f(S(u * 6) * 12)}) scale(${f(r * 100) / 100})" opacity="${f(kep(u / 0.12) * kep((1 - u) / 0.25) * 10) / 10}">${vach('M-19-22H19L-19 22H19', '#f8edd6', 12)}</g>` }).join('')
        }
      },
    },
  })

  /* ================= 晚: đèn vàng bật lên, cả nhà ăn tối ================= */
  /** Ống kính: gói mọi lớp lại để phóng vào một chỗ. Trả về ve(k, x, y): phóng k lần, điểm (x, y) nằm giữa khung. Gọi sau khi dựng xong mọi thứ. */
  const ongKinh = (x) => { const L = [x.sau, x.vai.nha.m.g.parentNode, x.truoc].map((c) => { const g = el(null, 'g'); g.append(...c.children); c.append(g); return g }); return (k, X, Y) => { for (const g of L) g.setAttribute('transform', k === 1 ? '' : `translate(${f(512 - X * k)} ${f(512 - Y * k)}) scale(${k.toFixed(4)})`) } }
  const BAT_DEN = 1.15, batNho = (x, y, r, m, com = 1) => mien(`M${f(x - r)} ${f(y - r * 0.8)}H${f(x + r)}Q${f(x + r * 0.86)} ${f(y)} ${f(x + r * 0.4)} ${f(y)}H${f(x - r * 0.4)}Q${f(x - r * 0.86)} ${f(y)} ${f(x - r)} ${f(y - r * 0.8)}Z`, m), com = (x, y, r) => mien(`M${f(x - r * 0.88)} ${f(y - r * 0.75)}C${f(x - r * 0.7)} ${f(y - r * 1.6)} ${f(x + r * 0.7)} ${f(y - r * 1.6)} ${f(x + r * 0.88)} ${f(y - r * 0.75)}Z`, M.trang)
  Object.assign(CANH, {
    晚: {
      lon: 1, dat: YC, D: 9.8, vai: VAI({ bo: { x: 152, y: 772, lon: 1.08, rieng: 1 }, me: { x: 313, y: 768, lon: 1.05, rieng: 1 }, emtrai: { x: 229, y: 764, lon: 1.2, rieng: 1 } }),
      dien: ['0.9 nha nhin phai', '1.3 nha nhin ta', '1.35 nha mat vui 0.9', '1.6 cay nhin trai', '1.3 emtrai nhin xuong', '1.4 bo nhin me', '1.6 me nhin bo', '2.5 bo mat vui 0.7', '3.2 emtrai nhin bo', '3.3 bo nhin emtrai', '3.6 me nhin emtrai', '4.75 emtrai nhin xuong', '4.9 emtrai mat vui 1.3', '4.95 emtrai nhay 2 7', '5 bo gat', '5.3 me mat vui 1', '6.4 emtrai nhin me', '6.5 me nhin emtrai', '7 bo mat vui 0.9', '7.1 emtrai mat vui 0.9', '7.6 nha mat vui 1', '8.2 cay nhin ta'],
      /** Đũa của bố: gắp miếng thịt ở đĩa giữa bàn, đưa sang bát em trai. */
      gap: (t) => { const a = len(t, 3.35, 0.4), b = len(t, 3.95, 0.6), c = len(t, 4.75, 0.45); return { u: khoang(t, 3.3, 5.25, 0.35), P: [tron(tron(192, 180, a), 214, b), tron(738, 722, a) - 26 * S(b * PI) - 6 * b - 6 * c], thit: t > 3.72 && t < 4.72 } },
      sua(the, ta, vai) {
        chung(the, ta, vai, this.D); const bat = ta > BAT_DEN && ta < this.D - 0.32 ? 1 : 0; for (const k of ['bo', 'me', 'emtrai']) { the[k].hien = bat; the[k].dat = 0 }
        const g = this.gap(ta); tayToi(vai, the, 'bo', 'P', g.P, g.u, { tr: 1, k: 0.6 })
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); DO_CANH.macCay(x.vai.cay.m, () => [['xanh', 1]]); const k = khungMua(x), toi = DEMTOI(x), bt = el(null, 'g'), cua = el(null, 'g'), ban = el(null, 'g'), vet = el(x.truoc, 'g')
        toi.g.after(bt, cua); khuat(x, ['bo', 'me', 'emtrai'], KHUNG_CUA); const nh = x.vai.bo.m.g.parentNode; cua.after(nh); nh.after(ban); const may = ongKinh(x)
        return (ta, the, { hien }) => {
          const h = kep(hien), d = len(ta, 0.5, 1.7), t = ta < BAT_DEN ? 0 : ta < BAT_DEN + 0.07 ? 0.7 : ta < BAT_DEN + 0.15 ? 0.2 : ta < this.D - 0.3 ? 1 : 0; k.ve(hien, mauLuc([[0, '#f0b48c'], [0.45, '#a88a9c'], [1, '#6d89a8']], d), pha('#a5a07c', '#7d9683', d), pha('#93966a', '#6f8f72', d)); toi(h * 0.34 * d)
          bt.innerHTML = `<g opacity="${h}">${SAO.slice(0, 6).map(([X, Y, r], i) => sao(X, Y, r * 1.4 * len(ta, 1.5 + i * 0.15, 0.4) * (0.75 + 0.25 * S(ta * 2.2 + i * 1.9)), '#f8edd6')).join('')}<g opacity="${f(len(ta, 0.45, 0.6) * 10) / 10}">${trangTron(170 + 190 * (1 - nay((ta - 0.45) / 1.5)))}</g></g>`
          const w = Math.min(nay((ta - 0.4) / 0.3), nay((this.D - 0.2 - ta) / 0.25)), [x0, y0, x1, y1] = cs; cua.innerHTML = w > 0.02 ? `<g opacity="${kep(w)}">${mien(KHUNG_CUA, pha('#6f8dab', DEN, t))}</g>` : ''
          let s = ''; if (w > 0.02) {
            if (t > 0.1) { const m1 = this.gap(ta); s += mien(`M${f(x0)} ${f(y1 - 33)}H${f(x1)}V${f(y1)}H${f(x0)}Z`, GO) + mien(`M${f(x0)} ${f(y1 - 36)}H${f(x1)}V${f(y1 - 28)}H${f(x0)}Z`, '#d3a468')
              s += com(142, y1 - 33, 15) + batNho(142, y1 - 33, 15, M.cham) + com(228, y1 - 33, 14) + batNho(228, y1 - 33, 14, M.ngoc) + com(326, y1 - 33, 15) + batNho(326, y1 - 33, 15, M.tia) + E(184, y1 - 37, 21, 5, M.trang) + (ta < 3.72 ? E(180, y1 - 42, 10, 5.5, '#8a3d1f') : '') + E(190, y1 - 41, 9, 5, '#a9502a') + E(278, y1 - 37, 22, 5, M.trang) + E(272, y1 - 42, 10, 6, '#6d9c58') + E(284, y1 - 41, 9, 5, '#548548') + (ta > 4.72 ? E(228, y1 - 51, 9, 5, '#8a3d1f') : '')
              for (const [X, i] of [[182, 0], [278, 2]]) { const P = (j) => `${f(X + S(j * 0.9 - ta * 2.6 + i * 1.7) * (1 + j * 0.5))} ${f(y1 - 50 - j * 6)}`; s += vach(`M${P(0)}L${[1, 2, 3, 4].map(P).join('L')}`, '#fffdf6', 3) }
              if (m1.u > 0.3) { const T = x.vai.bo.m.raSan(the.bo, the.bo.tay.P.c); s += vach(`M${f(T[0] - 12)} ${f(T[1] - 12)}L${f(T[0] + 20)} ${f(T[1] + 10)}M${f(T[0] - 9)} ${f(T[1] - 16)}L${f(T[0] + 21)} ${f(T[1] + 6)}`, '#7d2a20', 2.6) + (m1.thit ? E(T[0] + 21, T[1] + 10, 9, 5.500, '#8a3d1f') : '') } }
            s = `<g opacity="${kep(w)}">${s}<g transform="translate(${XN} ${YN}) scale(${LN})">${khungCua(pha('#b9c9d8', M.trang, t))}</g></g>` } ban.innerHTML = s
          const s1 = [[-93, 14], [37, 14], [62, 60], [-128, 60]].map(([a, b]) => sanNha(a, b).map(f).join(' ')); vet.innerHTML = t > 0.05 && w > 0.02 ? `<path d="M${s1.join('L')}Z" fill="${DEN}" opacity="${f(0.4 * t * w * 100) / 100}"/>` : ''
          const z = muot((ta - 2.35) / 1) * (1 - muot((ta - 7.55) / 1.1)); may(1 + 1.6 * z, tron(512, 233, z), tron(512, 700, z))
        }
      },
    },
  })

  /* ================= 夏: ve kêu, mực ăn dưa ================= */
  NHAN_VAT.vesau = vat('Con ve sầu', 74, 88, outline([[0, -86], [17, -82], [29, -72], [27, -58], [21, -48], [20, -26], [10, -6], [0, 0], [-10, -6], [-20, -26], [-21, -48], [-27, -58], [-29, -72], [-17, -82]]), { x: 18, y: -70, to: 1.9 }, () => [
    { lop: 'sau', thu: 0, goc: [0, -40], ve: vach('M-18-56L-34-62M18-56L34-62M-18-42L-34-38M18-42L34-38', '#2e4630', 4.5) },
    { lop: 'than', thu: 0, goc: [0, -50], ve: vach('M-19-58Q0-50 19-58', '#2e4630', 3) + vach('M-15-22Q0-16 15-22M-13-13Q0-8 13-13', '#2e4630', 2.6) },
    { ten: 'canh', lop: 'truoc', thu: 1, goc: [0, -52], ve: '', song(g, t) { const r = this.rung?.(t) ?? 0, a = 7 + 11 * r + 8 * r * S(t * 70); g.innerHTML = [-1, 1].map((d) => `<g transform="rotate(${f(-d * a)} ${d * 8} -54)"><g transform="scale(${d} 1)">${mien('M3-56C20-60 32-40 30-16C29 0 20 10 13 6C5 0 2-28 3-56Z', '#e4efe2', 'opacity=".92"')}${vach('M7-48C15-34 20-16 17 0M12-50C24-36 27-20 25-6', '#9db79a', 2)}</g></g>`).join('') } },
  ], { mau: { mau: '#5f9a4e' } })
  const HAT = [[3.55, 800, 984, 0.75, 210], [3.95, 906, 966, 0.85, 260], [4.5, 768, 776, 0.5, 90]], TRUNG_VE = 5, KEU2 = 6.35
  /** Miếng dưa bán nguyệt, can: danh sách [x, bán kính] các miếng đã cắn ở mép trên. */
  const miengDua = (can1) => { const R = 76, H = 60, d = (X) => Math.max(0, ...can1.map(([b, r]) => (Math.abs(X - b) < r ? Math.sqrt(r * r - (X - b) ** 2) : 0))), cung = (k, q) => { const A = []; for (let i = 0; i <= 24; i++) { const X = -R * k + (2 * R * k * i) / 24; A.push([X, Math.min(d(X), H * k * Math.sqrt(Math.max(0, 1 - (X / (R * k)) ** 2)))]) } for (let i = 24; i >= 0; i--) { const X = -R * k + (2 * R * k * i) / 24; A.push([X, H * k * Math.sqrt(Math.max(0, 1 - (X / (R * k)) ** 2))]) } return mien('M' + A.map((p1) => p1.map(f).join(' ')).join('L') + 'Z', q) }
    return cung(1, '#4d8a47') + cung(0.9, '#eef0d2') + cung(0.82, '#e0523f') + [[-42, 14], [-18, 30], [8, 18], [32, 32], [46, 12], [-4, 42]].filter(([X, Y]) => d(X) < Y - 4).map(([X, Y]) => E(X, Y, 3, 5, M.muc)).join('') }
  Object.assign(CANH, {
    夏: {
      lon: 1, dat: YC, D: 9.2, vai: VAI({ ve: { ai: 'vesau', x: XC, y: 846, lon: 1.14, rieng: 1 }, muc: { ai: 'mucngam', x: XM, y: YM, lon: 2.72 } }),
      dien: ['0.9 muc nhin xuong', '1.6 ve mat vui 1.2', '2.3 muc mat vui 0.6', '2.6 cay nhin xuong', '3.3 cay mat ngu 0.7', '3.3 muc nhin ta', '4.3 muc nhin phai', '5.03 ve mat tron 0.9', '5.05 cay mat tron 0.6', '5.15 muc nhin len', '5.2 nha nhin phai', '5.75 ve nhin trai', '5.75 cay nhin trai', '6.4 ve mat vui 1.5', '6.4 cay mat ngu 1.2', '6.55 muc nhin xuong', '7.3 muc mat vui 0.8', '8.1 muc nhin ta', '8 cay nhin ta', '8 ve nhin ta'],
      keu: (t) => Math.max(khoang(t, 1, TRUNG_VE, 0.12) * (0.35 + 0.65 * kep(1.4 * Math.abs(S((t - 1) * 1.7)))), khoang(t, KEU2, 8.3, 0.12)),
      can: (t) => [[2.35, -30, 21], [3.15, 0, 24], [6.95, 34, 22]].filter((q) => t > q[0]).map((q) => [q[1], q[2]]),
      sua(the, ta, vai) {
        chung(the, ta, vai, this.D); const p = the.muc, v = the.ve, r = this.keu(ta); nin(vai.ve.m, v, ta, this.D); v.nhinRot = 0; v.dat = 0; v.hien = Math.min(nay((ta - 0.45) / 0.4), nay((this.D - 0.25 - ta) / 0.3)); v.dx += 0.7 * S(ta * 62) * r; v.q += 0.1 * xung(ta, TRUNG_VE, TRUNG_VE + 0.25) - 0.05 * r; the.cay.dx += 0.25 * S(ta * 50) * khoang(ta, KEU2, 8.3, 0.2)
        // Ngồi bệt: thân lún xuống, chân xoè ra trước.
        const ngoi = khoang(ta, 0.45, this.D - 0.15, 0.4); p.dy += 9 * ngoi; p.q += 0.05 * ngoi; p.chan = (i, c) => [c[0] * (1 + 0.55 * ngoi), c[1] - 6 * ngoi + (Math.abs(i - 2) === 2 ? -2 * ngoi : 0)]
        const an = Math.max(...[2.35, 3.15, 6.95].map((a) => khoang(ta, a - 0.3, a + 0.28, 0.24))); this.an = an; p.q += 0.035 * an + 0.028 * Math.max(0, S(ta * 15)) * (khoang(ta, 2.6, 3, 0.1) + khoang(ta, 3.35, 3.6, 0.1) + khoang(ta, 7.2, 8, 0.15)); for (const [a] of HAT) p.q -= 0.09 * xung(ta, a - 0.12, a + 0.16)
        const m = vai.muc.m, giu = khoang(ta, 0.65, this.D - 0.35, 0.35); this.P = m.raSan(p, [0, -31 - 9 * an]); for (const s of ['T', 'P']) tayToi(vai, the, 'muc', s, [this.P[0] + phia(s) * 76, this.P[1] + 30], giu, { k: 0.7, tr: 1 })
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const k = khungMua(x), bongCay = el(x.sau, 'g'), may = el(k.giua, 'g'), am = truocVai(x.vai.ve), g = sauVai(x.vai.muc), h0 = el(x.truoc, 'g'); DO_CANH.macCay(x.vai.cay.m, () => [['xanh', 1]]); x.vai.muc.m.g.insertBefore(el(null, 'g'), x.vai.muc.m.tayTr); const dua = x.vai.muc.m.tayTr.previousSibling; x.vai.ve.m.mon.find((q) => q.ten === 'canh').rung = this.keu
        return (ta, the, { hien }) => {
          const h = kep(hien), m = x.vai.muc.m; k.ve(hien, '#9ed3ea', '#b5d08c', '#8fbd6a'); bongCay.innerHTML = `<g opacity="${h}">${E(690, 956, 296, 42, '#74a356')}</g>`; may.innerHTML = h > 0.02 ? cham(560, 168, 74 * nay(hien), NANG) + dam(196 + 5 * ta, 214, 0.72 * nay(hien)) + dam(858 - 4 * ta, 178, 0.6 * nay(hien)) : ''
          const z = Math.min(nay((ta - 0.6) / 0.35), nay((this.D - 0.25 - ta) / 0.3)), [X, Y] = m.vaoRieng(the.muc, this.P), q = 1 / m.s; dua.innerHTML = z > 0.02 ? `<g transform="translate(${f(X)} ${f(Y)}) scale(${f(z * 1.34 * q * 1000) / 1000}) rotate(${f(-3 + 2 * S(ta * 1.7))})">${miengDua(this.can(ta))}</g>` : ''
          const r = this.keu(ta); am.innerHTML = r > 0.05 ? [0, 1, 2].map((i) => { const u = (ta * 2.2 + i / 3) % 1; return vach([-1, 1].map((d) => { const R = 74 + 62 * u, A = 0.5; return `M${f(XC + d * R * C(A))} ${f(796 - R * S(A))}Q${f(XC + d * R * 1.13)} 796 ${f(XC + d * R * C(A))} ${f(796 + R * S(A))}` }).join(''), M.trang, 6, `opacity="${f(r * S(u * PI) * 10) / 10}"`) }).join('') : ''
          let s = ''; for (const [a, X1, Y1, d, cao] of HAT) { const u = (ta - a) / d; if (u > 0 && u < 1) { const A = m.raSan(the.muc, [8, -40]); s += `<ellipse rx="8" ry="12.500" fill="${M.muc}" stroke="${M.trang}" stroke-width="3.500" transform="translate(${f(tron(A[0], X1, u))} ${f(tron(A[1], Y1, u) - cao * S(u * PI))}) rotate(${f(u * 500)})"/>` } }
          const w = (ta - TRUNG_VE) / 0.4; if (w > 0 && w < 1) s += [0, 1, 2, 3, 4].map((i) => { const a = -PI / 2 + (i - 2) * 0.62, R = 26 + 42 * w; return vach(`M${f(XC + C(a) * R)} ${f(770 + S(a) * R)}L${f(XC + C(a) * (R + 20))} ${f(770 + S(a) * (R + 20))}`, M.trang, 6, `opacity="${f((1 - w) * 10) / 10}"`) }).join(''); h0.innerHTML = s
        }
      },
    },
  })

  /* ================= 季: một cây, bốn mùa lật như trang giấy ================= */
  const MUA = [['hong', '#bfe0e8', '#a3c385'], ['xanh', '#9ed3ea', '#8fbd6a'], ['vang', '#f4e2bd', '#cdb27a'], ['tuyet', '#b9ccd9', M.trang]], LAT = [2.05, 3.95, 5.85, 7.75], LQ = 5
  Object.assign(CANH, {
    季: {
      lon: LQ, dat: 912, D: 10.4, vai: { cay: { ai: 'caymua', x: 512 } },
      dien: ['1.2 cay mat vui 0.7', '4.9 cay mat vui 0.8', '7.05 cay mat ngu 0.7', '9 cay mat vui 1'],
      mep: (t, i) => -90 + 1204 * muot((t - LAT[i]) / 0.95) ** 1.1,
      sua(the, ta, vai) { const p = the.cay; p.dat = 0; nin(vai.cay.m, p, ta, this.D); for (let i = 0; i < 4; i++) { const k = khoang(ta, LAT[i] - 0.1, LAT[i] + 1, 0.2); p.gx = tron(p.gx, kep((this.mep(ta, i) - 512) / 420, -1, 1), k); p.gy = tron(p.gy, -0.5, k); p.rot += 1.6 * rung(ta, LAT[i] + 0.45, 9, 2.4) } const run = khoang(ta, 6.9, 7.75, 0.15); p.dx += 0.5 * S(ta * 46) * run; p.q += 0.02 * run },
      dung(x) {
        khongVien(x.vai.cay); const id = maId('mu'), clip = [0, 1].map((i) => el(el(x.sau, 'clipPath', { id: id + i }), 'path')), lop = [0, 1].map((i) => el(x.sau, 'g', { 'clip-path': `url(#${id + i})` })), truoc = [0, 1].map((i) => el(x.truoc, 'g', { 'clip-path': `url(#${id + i})` })), trang = el(x.truoc, 'g'), dat = 'M-60 846C160 822 380 838 600 830S900 820 1084 838V1100H-60Z'
        const luc = (t) => { let i = 0; while (i < 4 && t >= LAT[i] + 0.95) i++; return i < 4 && t > LAT[i] ? { a: i % 4, b: (i + 1) % 4, X: this.mep(t, i) } : { a: i % 4, b: null, X: -90 } }
        DO_CANH.macCay(x.vai.cay.m, (t) => { const q = luc(t), X = (q.X - 512) / LQ, k = t < 2 ? kep((t - 0.3) / 0.75) : 1; return q.b === null ? [[MUA[q.a][0], k]] : [[MUA[q.a][0], 1, X, 130], [MUA[q.b][0], 1, -130, X]] })
        const troiMua = (i, t) => mien('M-60-60H1084V1084H-60Z', MUA[i][1]) + (i === 1 ? cham(150, 160, 78, NANG) + dam(872, 190, 0.8) : '') + mien(dat, MUA[i][2]) + E(512, 916, 210, 20, i === 3 ? '#d5dfe4' : '#00000018') + (i < 2 ? CO_XUAN.map(([X, Y, l]) => khomCo(X, Y - 2, 1, i ? '#5d8f45' : '#6f9c55', l * 1.15, 3 * S(t * 1.6 + X))).join('') : i === 2 ? [[90, 936], [230, 972], [330, 926], [690, 930], [800, 974], [930, 940], [430, 964], [590, 976]].map(([X, Y], j) => laThu(X, Y, j * 47, 1.2, LA_THU[j % 4])).join('') : '')
        const roi = (i, t) => i === 1 ? '' : Array.from({ length: i === 3 ? 26 : 11 }, (_, j) => { const u = (t * (i === 3 ? 0.17 + (j % 4) * 0.025 : 0.3) + j * 0.618) % 1; if (i === 3) return cham(f(((j * 397) % 1024) + S(t + j) * 20), f(-20 + 1070 * u), 6 + (j % 4) * 2, M.trang); const X = 230 + ((j * 211) % 570) + S(u * 8 + j) * 34 - 40 * u, Y = 360 + 590 * u, o = f(kep(u / 0.1) * kep((1 - u) / 0.1) * 10) / 10; return `<g opacity="${o}">${i ? laThu(X, Y, u * 300 + j * 50, 1.25, LA_THU[j % 4]) : `<ellipse rx="11" ry="6.500" fill="#f3bcc7" transform="translate(${f(X)} ${f(Y)}) rotate(${f(u * 300 + j * 50)})"/>`}</g>` }).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien), q = luc(ta), X = q.b === null ? -90 : q.X; clip[0].setAttribute('d', `M${f(X)}-60H1084V1084H${f(X)}Z`); clip[1].setAttribute('d', `M-60-60H${f(X)}V1084H-60Z`)
          for (const [i, m] of [[0, q.a], [1, q.b]]) { const co = m !== null; lop[i].style.opacity = truoc[i].style.opacity = h; lop[i].innerHTML = co ? troiMua(m, ta) : ''; truoc[i].innerHTML = co ? roi(m, ta) : '' }
          // Mép trang giấy đang lật.
          trang.innerHTML = q.b === null ? '' : `<path d="M${f(X)}-60H${f(X + 34)}Q${f(X + 58)} 512 ${f(X + 34)} 1084H${f(X)}Z" fill="${M.trang}"/><path d="M${f(X + 34)}-60Q${f(X + 58)} 512 ${f(X + 34)} 1084H${f(X + 52)}Q${f(X + 78)} 512 ${f(X + 52)}-60Z" fill="#1d1a16" opacity=".12"/>`
        }
      },
    },
  })

  /* ================= 暑: nắng gắt làm mực chảy nhão ================= */
  const GAT = '#e8552a'
  Object.assign(NHAN_VAT, {
    mattroigat: { ...NHAN_VAT.mattroi, ten: 'Mặt trời gắt', mat: { x: 14, y: -40, to: 1.7 }, mon: () => [{ ...NHAN_VAT.mattroi.mon('mau')[0], ve: NHAN_VAT.mattroi.mon('mau')[0].ve.replaceAll(TIA, '#f08a3c'), dong: (t) => `rotate(${f(t * 14)} 0 -50)` }, { lop: 'mat', thu: 0, goc: [0, -46], theo: 1, ve: doi(() => mien('M4-41L25-50V-54H4Z', GAT) + vach('M5-42L24-50', '#a83517', 3)) }], mau: { mau: GAT }, mauMat: M.muc },
    mucchay: vat('Mực chảy nhão', 128, 84, outline([[-10, -82], [10, -88], [30, -82], [44, -68], [45, -54, 0.8], [36, -53, 0.7], [30, -61, 0.8], [30, -44], [35, -28], [50, -17], [64, -8], [62, 0, 0.6], [36, 1], [0, 2], [-36, 1], [-62, 0, 0.6], [-65, -9], [-50, -18], [-37, -30], [-31, -46], [-27, -66]]), { x: 13, y: -40, to: 1.45 }, () => [{ lop: 'than', thu: 0, goc: [0, -20], ve: vach('M-20-26V-12M4-22V-8M24-26V-14', '#4a443b', 4) }]),
    vungmuc: vat('Vũng mực', 210, 30, outline([[-20, -29], [22, -30], [50, -20], [84, -15], [104, -6], [92, 2], [56, 1], [24, 6], [-14, 3], [-52, 6], [-86, 1], [-105, -7], [-82, -17], [-50, -20]]), { x: 13, y: -15, to: 1.45 }, () => [{ lop: 'than', thu: 0, goc: [-50, -10], ve: E(-58, -10, 15, 2.6, '#4a443b') + E(64, -8, 11, 2.2, '#4a443b') }]),
  })
  const DUNG_DAY = 6.35
  Object.assign(CANH, {
    暑: {
      lon: 3.1, dat: 916, D: 9.8, vai: { troi: { ai: 'mattroigat', x: 512, y: 440, lon: 1.3 }, muc: { ai: 'mucngam', x: 512, lon: 1.08, hoa: [{ ai: 'mucchay', t: 2.05, giay: 1.1 }, { ai: 'vungmuc', t: 3.4, giay: 0.9 }, { ai: 'mucchay', t: DUNG_DAY, giay: 0.8 }, { ai: 'mucngam', t: 7.35, giay: 0.8 }] } },
      dien: ['0.5 troi nhin xuong', '0.95 muc nhin len', '1.6 muc mat ngu 0.5', '2.85 muc mat ngu 0.7', '4.3 muc nhin len', '4.6 muc nhin ta', '5.3 troi mat vui 0.9', '7 muc mat ngu 0.4', '8.1 muc nhin len', '8.3 muc mat ngu 0.6', '8.9 muc nhin ta', '9 troi nhin ta'],
      sua(the, ta, vai) {
        const t = the.troi, p = the.muc, m = vai.troi.m; nin(m, t, ta, this.D, 0); nhat(the); t.dat = 0; m.y = 330 + 120 * nay((ta - 0.35) / 0.9) * 1 - 0 + 14 * khoang(ta, 2, 6.2, 0.6); t.q -= 0.03 * S(ta * 3.2) ** 2
        const d = khoang(ta, 0.9, 2, 0.3); p.rot += 5 * S(ta * 3) * d; p.q += 0.05 * d; if (d > 0) for (const s of ['T', 'P']) p.tay[s] = phaTay(p.tay[s], { c: [phia(s) * 42, -3], k: 0.5 }, d)
        // Gượng dậy: rướn hai lần, run rẩy.
        p.q += 0.12 * xung(ta, DUNG_DAY - 0.55, DUNG_DAY) - 0.05 * xung(ta, DUNG_DAY + 0.7, DUNG_DAY + 1.1); p.dx += 0.7 * S(ta * 42) * (khoang(ta, DUNG_DAY - 0.3, 7.4, 0.15) + 0.5 * khoang(ta, 8.2, 9.3, 0.2)); if (ta > 8) p.rot += 4 * S(ta * 2.6) * khoang(ta, 8, 9.5, 0.3)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const nen = troi(x.sau, '#f6c56c'), qu = el(x.sau, 'g'), dat = daiDat(x.sau, 'M-60 800C160 784 400 800 600 792S900 784 1084 800V1100H-60Z', '#dba35a'), nut = el(x.sau, 'g'), soi = el(x.sau, 'g'), g = el(x.truoc, 'g'); nut.innerHTML = vach('M60 880L130 868L170 896L236 884M130 868L150 838M800 866L866 882L900 858L968 872M866 882L858 922M250 976L320 962L372 984M700 980L760 964L828 984', '#bd8340', 6)
        const SOI = [[86, 0], [196, 1.3], [306, 2.2], [718, 0.7], [828, 1.9], [938, 3]].map(([X, i]) => ({ X, i, e: el(soi, 'path', { fill: 'none', stroke: '#fbe0a6', 'stroke-width': 12, 'stroke-linecap': 'round' }) }))
        return (ta, the, { hien }) => {
          const h = kep(hien); nen(h, pha('#f6d08a', '#f4b052', len(ta, 0.4, 1.2))); dat(hien); nut.style.opacity = h
          const [X, Y] = x.vai.troi.m.raSan(the.troi, [0, -50]); qu.innerHTML = [410, 320].map((r, i) => cham(f(X), f(Y), f(r * nay(hien) * (1 + 0.025 * S(ta * 3.4 + i))), i ? '#f49a3e' : '#f6b04c', `opacity="${h}"`)).join('')
          for (const q of SOI) { const u = (ta * 0.42 + q.i * 0.37) % 1, P = (j) => `${f(q.X + 15 * S(j * 0.95 + ta * 5 + q.i))} ${f(790 - u * 190 - j * 17)}`; q.e.setAttribute('d', 'M' + Array.from({ length: 9 }, (_, j) => P(j)).join('L')); q.e.style.opacity = f(h * S(u * PI) * 10) / 10 }
          let s = ''; const m = x.vai.muc.m
          // Mồ hôi nhễ nhại lúc còn đứng.
          for (let i = 0; i < 9; i++) { const a = i < 6 ? 0.85 + i * 0.2 : 8.15 + (i - 6) * 0.3, u = (ta - a) / 0.75; if (u > 0 && u < 1 && (i > 5 || ta < 2.4)) { const d = i % 2 ? 1 : -1, [X0, Y0] = m.raSan(the.muc, [d * (22 + (i % 3) * 5), -92 + (i % 3) * 13]); s += `<path d="M0-20C10-6 13 2 13 8A13 13 0 0 1-13 8C-13 2-10-6 0-20Z" fill="#5b9fd0" stroke="#d9eef8" stroke-width="3" transform="translate(${f(X0 + d * 58 * u)} ${f(Y0 + 190 * u * u)}) rotate(${-d * 14}) scale(${f(kep(u / 0.2) * kep((1 - u) / 0.15) * 115) / 100})"/>` } }
          // Một cái tua giơ cờ trắng xin thua.
          const c = nay((ta - 4.55) / 0.45) * (1 - muot((ta - 5.8) / 0.3)); if (c > 0.02) { const Y1 = 900 - 175 * c, X1 = 716 + 10 * S(ta * 6) * c, lay = S(ta * 9) * 9; s += vach(`M690 902Q${f(676 + lay)} ${f((902 + Y1) / 2)} ${f(X1)} ${f(Y1)}`, M.muc, 25) + vach(`M${f(X1 - 5)} ${f(Y1 + 26)}L${f(X1 + 7 + lay)} ${f(Y1 - 118 * c)}`, GO_DAM, 8) + mien(`M${f(X1 + 8 + lay)} ${f(Y1 - 116 * c)}Q${f(X1 + 52 + lay)} ${f(Y1 - 132 * c + lay)} ${f(X1 + 104 * c)} ${f(Y1 - 108 * c - lay)}L${f(X1 + 98 * c)} ${f(Y1 - 46 * c - lay)}Q${f(X1 + 50)} ${f(Y1 - 66 * c + lay)} ${f(X1 + 5 + lay * 0.6)} ${f(Y1 - 48 * c)}Z`, M.trang) } g.innerHTML = s
        }
      },
    },
  })

  /* ================= 早: chuông reo, mực vươn vai ================= */
  NHAN_VAT.baothuc = vat('Đồng hồ báo thức', 100, 112, 'M-22-90C-24-104-46-104-46-88C-46-82-43-78-39-75C-52-60-52-34-38-19L-44-3Q-42 2-37 1L-28-10C-12-1 12-1 28-10L37 1Q42 2 44-3L38-19C52-34 52-60 39-75C43-78 46-82 46-88C46-104 24-104 22-90C10-95-10-95-22-90Z', { x: 14, y: -52, to: 1.7 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -90], ve: cham(-34, -90, 15, M.nghe) + cham(34, -90, 15, M.nghe) },
    { lop: 'than', thu: 0, goc: [0, -48], ve: cham(0, -48, 44, M.ngoc) + cham(0, -48, 35, M.trang) + vach('M0-79V-74M0-22V-17M-31-48H-26M31-48H26', '#9a9080', 3.4) },
    { lop: 'than', thu: 1, goc: [0, -40], ve: vach('M0-40L-13-30', M.muc, 4.6) + vach('M0-40V-20', M.son, 3.2) + cham(0, -40, 3.6, M.muc) },
    { lop: 'sau', thu: 1, goc: [0, -90], ve: vach('M0-90V-104', '#6f6a62', 4.5) + hop(-10, -109, 10, -101, 3, '#6f6a62'), dong: (t) => `rotate(${f(24 * S(t * 60) * khoang(t, 1.05, 2.4, 0.05))} 0 -90)` },
  ], { mau: { mau: M.ngoc }, mauMat: M.muc })
  const DAP = 2.42, NGOI = 3, GIUONG = [470, 906, 3.75], sanGiuong = (x, y) => [GIUONG[0] + x * GIUONG[2], GIUONG[1] + y * GIUONG[2]], [HX, HY] = [880, 716]
  const CHAN_A = [[6, -44, 0.4], [7, -74], [12, -99], [30, -102], [48, -88], [66, -62], [68, -36, 0.5], [40, -31], [8, -34, 0.5]], CHAN_B = [[-48, -40, 0.4], [-46, -58], [-26, -71], [6, -72], [38, -66], [62, -56], [68, -41, 0.5], [20, -39], [-43, -41, 0.5]]
  Object.assign(CANH, {
    早: {
      lon: GIUONG[2], dat: GIUONG[1], D: 9, vai: { giuong: { x: GIUONG[0] }, muc: { ai: 'mucngam', x: GIUONG[0], lon: 0.86 }, chuong: { ai: 'baothuc', x: HX, y: HY, lon: 0.42 } },
      dien: ['0 muc mat ngu 1.2', '1.1 chuong mat tron 1.3', '1.2 giuong mat tron 0.6', '1.2 muc nhin phai', '1.55 muc mat ngu 1.7', '1.9 giuong nhin len', '2.45 chuong mat ngu 1.3', '3.8 muc mat ngu 1.4', '4 chuong nhin trai', '5.35 muc nhin len', '5.6 muc nhin ta', '5.8 muc mat vui 1', '6.1 giuong nhin ta', '6.2 giuong mat vui 0.8', '6.9 muc nhin chuong', '7.1 chuong nhin muc', '7.4 chuong mat vui 0.9', '7.9 muc nhin ta'],
      sua(the, ta, vai) {
        const G = vai.giuong.m, p = the.muc, m = vai.muc.m, c = the.chuong; nin(G, the.giuong, ta, this.D); the.giuong.nhinRot = 0; nin(vai.chuong.m, c, ta, this.D); c.nhinRot = 0; nhat(the); c.dat = 0; p.dat = 0
        const u = nay((ta - NGOI) / 0.55) * (1 - muot((ta - this.D + 0.65) / 0.5)), a = sanGiuong(-13, -76), b = sanGiuong(-12, -46); this.ngoi = u; const X = tron(a[0], b[0], u), Y = tron(a[1], b[1] - 62 * m.s, u); p.xoay = -87 * (1 - u); if (u < 0.9) { p.rot = p.nhinRot = 0 } p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s + 62; p.q += 0.03 * S(ta * 2.2) * (1 - kep(u))
        for (const s of ['T', 'P']) p.tay[s] = phaTay({ c: [phia(s) * 26, -20], k: 0.6 }, { c: [phia(s) * 42, -26], k: 0.8 }, kep(u))
        // Vươn vai: lấy đà co lại, rướn hết cỡ, run nhẹ rồi buông.
        const v = nay((ta - 3.85) / 0.55) * (1 - muot((ta - 5.15) / 0.4)); p.q += 0.09 * xung(ta, 3.55, 3.9) - 0.13 * v + 0.04 * rung(ta, 5.45, 17, 5); p.rot += -4 * v + 0.5 * S(ta * 40) * khoang(ta, 4.4, 5.1, 0.2); for (const s of ['T', 'P']) p.tay[s] = phaTay(p.tay[s], { c: [phia(s) * (s === 'T' ? 40 : 52), s === 'T' ? -128 : -118], k: 0.45, dai: 92 }, v)
        const reo = khoang(ta, 1.05, DAP, 0.04); c.rot += 7 * S(ta * 52) * reo; c.dy -= 9 * Math.abs(S(ta * 15)) * reo; c.q += 0.3 * xung(ta, DAP - 0.02, DAP + 0.3) + 0.06 * rung(ta, DAP + 0.3, 20, 5)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const nen = troi(x.sau, '#f3dfba'), san = daiDat(x.sau, 'M-60 850H1084V1100H-60Z', '#c9985f'), cua = el(x.sau, 'g'), nang = el(x.sau, 'g'), ghe = el(x.sau, 'g'), tay = truocVai(x.vai.chuong), chan = el(x.truoc, 'g'), g = el(x.truoc, 'g'); x.vai.chuong.m.g.after(tay)
        const [cx, cy, cw, ch] = [250, 262, 146, 148], id = maId('cs'); cua.innerHTML = `<clipPath id="${id}"><path d="M${cx - cw} ${cy - ch}H${cx + cw}V${cy + ch}H${cx - cw}Z"/></clipPath><g clip-path="url(#${id})">${mien(`M${cx - cw} ${cy - ch}H${cx + cw}V${cy + ch}H${cx - cw}Z`, '#bfe0ee')}<g class="mt">${cham(0, 0, 92, '#fbe3a0')}${cham(0, 0, 66, NANG)}</g>${mien(`M${cx - cw} ${cy + 96}Q${cx - 50} ${cy + 58} ${cx + 30} ${cy + 88}T${cx + cw} ${cy + 80}V${cy + ch}H${cx - cw}Z`, '#a3c385')}</g>${vach(`M${cx - cw} ${cy - ch}H${cx + cw}V${cy + ch}H${cx - cw}ZM${cx} ${cy - ch}V${cy + ch}M${cx - cw} ${cy}H${cx + cw}`, M.trang, 15)}${hop(cx - cw - 26, cy + ch + 4, cx + cw + 26, cy + ch + 26, 6, GO)}`
        ghe.innerHTML = E(HX, 910, 92, 10, '#a87a46') + vach(`M${HX - 56} ${HY + 16}L${HX - 66} 906M${HX + 56} ${HY + 16}L${HX + 66} 906`, GO_DAM, 15) + vach(`M${HX - 58} 820H${HX + 58}`, GO_DAM, 10) + hop(HX - 88, HY - 3, HX + 88, HY + 21, 8, GO)
        return (ta, the, { hien }) => {
          const h = kep(hien), n = nay((ta - 0.45) / 0.9), G = x.vai.giuong.m; nen(h, pha('#d9c9ae', '#f6e3bd', len(ta, 0.4, 0.9))); san(hien); cua.style.opacity = ghe.style.opacity = h; cua.querySelector('.mt').setAttribute('transform', `translate(${cx + 58} ${f(cy + 130 - 150 * n)})`)
          const e = len(ta, 0.6, 0.9) * h * (1 - len(ta, this.D - 0.5, 0.3)); nang.innerHTML = e > 0.01 ? `<path d="M${cx - cw + 8} ${cy - ch + 8}H${cx + cw - 8}L${f(tron(cx + cw, 850, e))} ${f(tron(cy, 990, e))}H${f(tron(cx - cw, 330, e))}Z" fill="#fff1be" opacity="${f(0.62 * e * 100) / 100}"/>` : ''
          // Chăn: phủ người lúc nằm, tụt xuống lòng lúc ngồi dậy.
          theo(chan, G, the.giuong, ta, this.D); const z = Math.min(nay((ta - 0.3) / 0.4), nay((this.D - 0.15 - ta) / 0.3)), u = kep(this.ngoi, 0, 1.08), P = CHAN_A.map((a, i) => [tron(a[0], CHAN_B[i][0], u), tron(a[1], CHAN_B[i][1], u) - (i > 1 && i < 5 ? 1.6 * S(ta * 2.2) * (1 - u) : 0), a[2] ?? 1]), D1 = outline(P), Q = (a, b) => [tron(a[0], b[0], u), tron(a[1], b[1], u)]
          chan.innerHTML = z > 0.02 ? `<g transform="translate(66 -40) scale(${f(z * 100) / 100}) translate(-66 40)">${mien(D1, M.lam)}${chamBi('#fffdf6', [[[30, -82], [-20, -58]], [[46, -68], [8, -60]], [[29, -58], [-28, -45]], [[50, -48], [34, -54]], [[32, -42], [0, -44]], [[60, -44], [54, -44]]].map(([a, b]) => [...Q(a, b).map(f), 3]))}</g>` : ''
          // Một cái tua thò ra khỏi chăn, đập chuông cái bẹp.
          const w = nay((ta - 2.05) / 0.3) * (1 - muot((ta - 2.75) / 0.3)); let s = ''; if (w > 0.02) { const A = sanGiuong(60, -62), T = [HX + 4, HY - 104 + 14 * xung(ta, DAP - 0.02, DAP + 0.3)], cao = 120 * (1 - len(ta, DAP - 0.12, 0.12)), X = tron(A[0], T[0], w), Y = tron(A[1], T[1], w) - cao * w; s = vach(`M${f(A[0] - 30)} ${f(A[1] + 16)}Q${f(tron(A[0], X, 0.45))} ${f(Math.min(A[1], Y) - 110 * w)} ${f(X)} ${f(Y)}`, M.muc, 24) + E(X, Y, 30, 18, M.muc) } tay.innerHTML = s
          const r = khoang(ta, 1.05, DAP, 0.05); let q = ''; if (r > 0.05) q = [0, 1].map((i) => { const v = (ta * 3 + i / 2) % 1, R = 84 + 22 * v; return vach([-1, 1].map((d) => `M${f(HX + d * R * 0.72)} ${f(HY - 88 - R * 0.62)}Q${f(HX + d * R * 1.02)} ${f(HY - 88 - R * 0.36)} ${f(HX + d * R)} ${f(HY - 88 + R * 0.05)}`).join(''), M.son, 8, `opacity="${f(r * S(v * PI) * 10) / 10}"`) }).join('')
          const v = (ta - DAP) / 0.4; if (v > 0 && v < 1) q += [0, 1, 2, 3, 4].map((i) => { const a = -PI / 2 + (i - 2) * 0.55, R = 66 + 40 * v; return vach(`M${f(HX + C(a) * R)} ${f(HY - 74 + S(a) * R)}L${f(HX + C(a) * (R + 22))} ${f(HY - 74 + S(a) * (R + 22))}`, M.nghe, 7, `opacity="${f((1 - v) * 10) / 10}"`) }).join(''); g.innerHTML = q
        }
      },
    },
  })

  /* ================= 晨: gà gáy trong sương ================= */
  const GAY = [[1.15, 2], [3.2, 4.05], [5.3, 6.9]]
  Object.assign(CANH, {
    晨: {
      lon: 1, dat: YC, D: 9.2, vai: VAI({ ga: { ai: 'conga', x: XN + 4, y: 286, lon: 1.74 } }),
      dien: ['0 nha mat ngu 1.3', '0 cay mat ngu 3.35', '1.3 nha mat tron 0.7', '1.35 nha nhin len', '2.35 nha mat ngu 0.95', '3.3 nha mat tron 0.6', '3.35 cay mat tron 0.6', '4 cay nhin len', '4.4 nha nhin phai', '4.5 cay nhin trai', '5.35 nha mat ngu 1.4', '5.4 cay mat ngu 1.4', '7 ga nhin ta', '7.1 ga mat vui 0.9', '7.2 nha nhin ta', '7.3 cay nhin ta', '7.4 nha mat vui 0.9', '7.6 cay mat vui 0.8'],
      gay: (t) => GAY.reduce((s, [a, b]) => s + khoang(t, a, b, 0.16), 0),
      sua(the, ta, vai) {
        chung(the, ta, vai, this.D); const k = this.gay(ta), da = GAY.reduce((s, [a]) => s + xung(ta, a - 0.35, a + 0.05), 0), p = the.ga; p.dat = 0; DO_CANH.cuDong(vai.ga, { dau: { g: 30 * k - 12 * da, dx: 3 * k, dy: -9 * k + 6 * da } }); p.rot += 7 * k - 3 * da; p.q += 0.09 * da - 0.06 * k + 0.008 * S(ta * 46) * k; if (k > 0.5) p.mat = 'vui'
        the.nha.dx += 0.6 * S(ta * 50) * k * 0.5
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); DO_CANH.macCay(x.vai.cay.m, () => [['xanh', 1]]); const k = khungMua(x), mt = el(k.giua, 'g'), w = el(null, 'g', { transform: `translate(${2 * (XN + 4)} 0) scale(-1 1)` }), phu = sauVai(x.vai.cay), suong = el(x.truoc, 'g'), co = el(x.truoc, 'g'), am = el(x.truoc, 'g'); x.vai.ga.m.g.replaceWith(w); w.append(x.vai.ga.m.g); w.before(phu); const tam = el(phu, 'path', { d: 'M-60-60H1084V1084H-60Z', fill: '#e3e6e8' })
        const may = [[-60, 742, 520, 34, 0.5], [430, 800, 560, 40, -0.6], [120, 868, 470, 34, 0.8], [640, 660, 400, 28, 0.45], [-20, 560, 300, 24, -0.4]]
        return (ta, the, { hien }) => {
          const h = kep(hien), z = len(ta, 0.8, 6.5); k.ve(hien, pha('#d3dae2', '#f8dcc6', z), pha('#b9c7b4', '#bfd0a0', z), pha('#9fb39a', '#a3c08a', z)); tam.style.opacity = f(h * tron(0.42, 0.12, z) * 100) / 100
          const Y = 836 - 66 * nay((ta - 0.6) / 1.1) - 34 * z; mt.innerHTML = `<g opacity="${h}">${cham(590, f(Y), 128, '#fbe6c4')}${cham(590, f(Y), 84, '#f5b562')}</g>`
          suong.innerHTML = `<g fill="${M.trang}" opacity="${f(h * tron(0.8, 0.5, z) * 100) / 100}">${may.map(([X, Y1, l, c, v]) => { const X1 = X + 95 * S(ta * 0.35 * v + X) + 26 * v * ta; return `<rect x="${f(X1)}" y="${Y1}" width="${l}" height="${c}" rx="${c / 2}"/><rect x="${f(X1 + l * 0.3)}" y="${f(Y1 + c * 0.55)}" width="${f(l * 0.55)}" height="${f(c * 0.8)}" rx="${f(c * 0.4)}"/>` }).join('')}</g>`
          // Ba khóm cỏ đọng sương ở phía trước. Tiếng gáy dài nhất làm giọt giữa rơi tõm.
          const r = this.gay(ta), giot = (X, Y1, s1) => `<g transform="translate(${f(X)} ${f(Y1)}) scale(${f(s1 * 100) / 100})"><path d="M0-20C10-6 13 2 13 8A13 13 0 0 1-13 8C-13 2-10-6 0-20Z" fill="#6fb1dc"/>${cham(-4, 5, 3.6, M.trang)}</g>`; let s = ''
          for (const [X, l, i] of [[150, 3.1, 0], [560, 3.5, 1], [886, 3.2, 2]]) { const nga = 3 * S(ta * 1.4 + i) + 1.6 * S(ta * 44) * r, m = Math.min(nay((ta - 0.45 - i * 0.12) / 0.45), nay((this.D - 0.2 - ta) / 0.3)); if (m < 0.02) continue; s += khomCo(X, 1000, m, '#5f8d4c', l, nga); const dau = [X + (24 + nga) * l, 1000 - 34 * l * m]; const roi = i === 1 ? (ta - 5.75) / 0.42 : -1, z1 = nay((ta - 0.9 - i * 0.15) / 0.4) * kep((this.D - 0.3 - ta) / 0.2); s += giot(X + (-24 + nga) * l, 1000 - 32 * l * m + 10, 1.15 * kep(z1)); if (roi < 0) s += giot(dau[0], dau[1] + 12, 1.35 * kep(z1) * (1 + 0.1 * r)); else if (roi < 1) s += giot(dau[0], tron(dau[1] + 12, 984, roi * roi), 1.35); else if (roi < 2) s += [-1, 0, 1].map((d) => cham(f(dau[0] + d * 34 * (roi - 1)), f(986 - 46 * S((roi - 1) * PI) * (d ? 0.7 : 1)), 6, '#6fb1dc')).join(''); if (roi > 3) s += giot(dau[0], dau[1] + 12, 1.35 * nay((ta - 7.2) / 0.5) * kep((this.D - 0.3 - ta) / 0.2)) } co.innerHTML = s
          am.innerHTML = r > 0.05 ? [0, 1, 2].map((i) => { const u = (ta * 1.7 + i / 3) % 1, R = 30 + 84 * u, X = 402, Y1 = 128, a = -0.3, P = (b) => `${f(X + R * C(a + b))} ${f(Y1 + R * S(a + b))}`; return vach(`M${P(-0.55)}A${f(R)} ${f(R)} 0 0 1 ${P(0.55)}`, M.son, 8, `opacity="${f(r * S(u * PI) * 10) / 10}"`) }).join('') : ''
        }
      },
    },
  })

  /* ================= 午 và 夕: hai cái bóng trái ngược nhau ================= */
  /** Bóng của một vai đổ trên đất: ngả sang (dx, dy) lần chiều cao. Tay chân trong bóng cử động theo người. Gọi ve(the, dx, dy, k). */
  DO_CANH.bongDo = (cha, vai, mau) => { const m = vai.m; m.ink.id ||= maId('ink'); m.bong.style.display = 'none'; const u = el(cha, 'use', { href: '#' + m.ink.id }); u.style.setProperty('--muc', mau); return (p, dx, dy, k = 1) => { const s = m.s; u.style.display = k > 0.01 && Math.abs(dy) > 0.004 ? '' : 'none'; u.style.opacity = f(kep(k) * 100) / 100; u.setAttribute('transform', `matrix(${(s * (1 + p.q * 0.8)).toFixed(3)} 0 ${(-dx * s).toFixed(3)} ${(-dy * s).toFixed(3)} ${f(m.x + p.dx * s)} ${f(m.y - 6)})`) } }
  const DINH = 2.2, HOP = [738, 918]
  const COM = [[4.35, 0], [5.35, 1], [6.35, 2]]
  Object.assign(CANH, {
    午: {
      lon: 3.5, dat: 916, D: 9.4, vai: { troi: { ai: 'mattroi', x: 384, y: 300, lon: 0.56 }, muc: { ai: 'mucngam', x: 384 } },
      dien: ['0.6 muc nhin trentrai', '1.7 muc nhin len', '2 troi nhin xuong', '2.3 muc nhin xuong', '2.75 muc nhin ta', '2.85 muc mat vui 0.5', '3.3 muc nhin xuongphai', '4.55 muc mat vui 0.6', '4.6 troi nhin xuongphai', '5.55 muc mat vui 0.6', '6.55 muc mat vui 0.7', '7.5 muc nhin len', '7.7 troi mat vui 0.9', '8.3 muc nhin ta', '8.4 muc mat vui 0.6'],
      goc: (t) => 0.8 * (1 - muot((t - 0.45) / (DINH - 0.45))),
      sua(the, ta, vai) {
        const p = the.muc, t = the.troi, a = this.goc(ta), m = vai.troi.m; nin(m, t, ta, this.D, 0.3); t.dat = 0; p.dat = 0; m.x = 384 - 270 * S(a); m.y = 300 + 330 * (1 - C(a)); t.q -= 0.05 * xung(ta, DINH, DINH + 0.4)
        const mieng = COM.reduce((s, [a1]) => s + khoang(ta, a1 - 0.22, a1 + 0.42, 0.24), 0), D1 = this.dia(ta)
        const cam = khoang(ta, 3.55, 7.35, 0.3), M1 = vai.muc.m.raSan(p, [19, -31]), P = [tron(D1[0], M1[0], mieng), tron(D1[1], M1[1], mieng) - 40 * S(mieng * PI)]; tayToi(vai, the, 'muc', 'P', P, cam, { k: 0.8, tr: 1 }); this.tay = cam; this.mieng = mieng
        const mo = khoang(ta, 3, 3.55, 0.22); tayToi(vai, the, 'muc', 'P', [HOP[0] - 80, HOP[1] - 130 - 60 * len(ta, 3.2, 0.3)], mo * (1 - cam), { tr: 1 }); p.q += 0.026 * Math.max(0, S(ta * 15)) * COM.reduce((s, [a1]) => s + khoang(ta, a1 + 0.3, a1 + 0.72, 0.08), 0); p.rot += 5 * kep(cam) * (1 - mieng)
      },
      dia: (t) => { const i = Math.max(0, COM.findIndex(([a]) => t < a + 0.3)); return [HOP[0] - 84 + [0, 96, 40][i], HOP[1] - 128] },
      dung(x) {
        khongVien(...Object.values(x.vai)); const nen = troi(x.sau, '#9ed3ea'), dat = daiDat(x.sau, 'M-60 772C160 756 400 772 600 764S900 756 1084 772V1100H-60Z', '#b9cf92'), cham1 = el(x.sau, 'g'), bong = DO_CANH.bongDo(x.sau, x.vai.muc, '#86a566'), hop1 = truocVai(x.vai.muc), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), a = this.goc(ta), L = Math.tan(a) * 1.0, m = x.vai.muc.m; nen(h, pha('#cfe5e2', '#9ed3ea', len(ta, 0.4, 1.2))); dat(hien)
          bong(the.muc, L * 0.98, 0.02 + 0.2 * L, h * kep(L / 0.12)); const r = tron(64, 118, kep(L * 1.2)) * (1 + 0.1 * rung(ta, DINH, 16, 4)); cham1.innerHTML = `<g opacity="${h}">${E(m.x, 914, r, r * 0.24, '#6f8f50')}</g>`
          // Hộp cơm: nắp bật ra, cơm trắng một quả mơ đỏ, trứng cuộn và rau.
          const z = Math.min(nay((ta - 2.65) / 0.4), nay((this.D - 0.25 - ta) / 0.3)); let s = ''; if (z > 0.02) {
            const [X, Y] = HOP, w = 176, n = nay((ta - 3.2) / 0.4), con = COM.filter(([a1]) => ta > a1 - 0.3).length, tren = Y - 96, sauY = Y - 156
            s = `<g transform="translate(${X} ${Y}) scale(${f(z * 100) / 100}) translate(${-X} ${-Y})">${E(X + 4, Y + 2, w + 8, 14, '#86a566')}` + (n > 0.02 ? mien(goc([[X - w + 22, sauY, 6], [X + w - 22, sauY, 6], [X + w - 34, sauY - 116 * n, 12], [X - w + 34, sauY - 116 * n, 12]]), '#c2503f') + mien(goc([[X - w + 40, sauY - 12 * n, 6], [X + w - 40, sauY - 12 * n, 6], [X + w - 50, sauY - 102 * n, 8], [X - w + 50, sauY - 102 * n, 8]]), '#d8705c') : '') + mien(goc([[X - w, tren, 6], [X + w, tren, 6], [X + w - 20, sauY, 6], [X - w + 20, sauY, 6]]), '#8c2a22')
              + (n > 0.3 ? mien(goc([[X - w + 14, tren - 6, 8], [X - 8, tren - 6, 8], [X - 10, sauY - 4, 8], [X - w + 28, sauY - 4, 8]]), M.trang) + (con < 1 ? E(X - 88, tren - 30, 18, 12, M.son) : E(X - 88, tren - 28, 30, 13, '#8c2a22')) + [0, 1].map((i) => (con > 1 && i === 0 ? '' : hop(X + 6 + i * 50, sauY + 4, X + 50 + i * 50, tren - 8, 11, '#f0bd45') + vach(`M${X + 18 + i * 50} ${sauY + 28}q9-12 18 0`, '#cf9426', 4))).join('') + mien(outline([[X + 108, tren - 6], [X + 106, sauY + 10], [X + 122, sauY - 8], [X + 140, sauY + 2], [X + 152, sauY + 16], [X + 158, tren - 6]]), con > 2 ? '#8c2a22' : '#5f9a4e') : '')
              + mien(goc([[X - w, tren, 5], [X + w, tren, 5], [X + w - 14, Y, 22], [X - w + 14, Y, 22]]), M.son) + vach(`M${X - w + 5} ${tren + 22}H${X + w - 5}`, M.nghe, 6) + (n < 0.98 ? mien(goc([[X - w - 6, tren + 6, 6], [X + w + 6, tren + 6, 6], [X + w - 16, sauY - 8, 10], [X - w + 16, sauY - 8, 10]]), '#c2503f', `opacity="${f((1 - n) * 10) / 10}"`) : '') + '</g>' } hop1.innerHTML = s
          const T = m.raSan(the.muc, the.muc.tay.P.c); let q = ''; if (this.tay > 0.4) { const k = this.mieng, X = tron(T[0] + 14, T[0] - 62, k), Y = tron(T[1] + 62, T[1] - 30, k); q = vach(`M${f(T[0] - tron(16, -34, k))} ${f(T[1] - tron(42, -14, k))}L${f(X - 5)} ${f(Y)}M${f(T[0] - tron(4, -36, k))} ${f(T[1] - tron(44, -2, k))}L${f(X + 5)} ${f(Y + 3)}`, '#c98d50', 8); const i = COM.findIndex(([a1]) => ta > a1 - 0.3 && ta < a1 + 0.16); if (i >= 0) q += [cham(f(X), f(Y + 4), 19, M.trang) + cham(f(X), f(Y - 4), 8, M.son), hop(X - 22, Y - 13, X + 22, Y + 17, 10, '#f0bd45'), E(X, Y + 4, 23, 14, '#5f9a4e')][i] } g.innerHTML = q
        }
      },
    },
    夕: {
      lon: 2.5, dat: 806, D: 9.4, vai: { troi: { ai: 'mattroi', x: 800, y: 640, lon: 0.88, mau: '#f07a35' }, muc: { ai: 'mucngam', x: 556 } },
      dien: ['0.9 muc nhin phai', '1.9 troi nhin trai', '2.3 muc nhin xuongtrai', '3 muc tay T gio 0.35', '3.1 muc mat vui 0.8', '4.5 muc tay T nghi 0.4', '4.4 troi mat ngu 6', '5.2 muc nhin len', '6 muc mat vui 0.8', '7.2 muc nhin phai', '8.5 muc nhin ta'],
      chim: (t, i) => { const u = (t - 0.7 - i * 0.16) / 4.6; return { u, X: -90 + 1010 * u, Y: 330 - 150 * S(kep(u) * 2) + [0, -44, 40, -84, 78][i] * (1 - 0.6 * u) + 6 * S(t * 3 + i), s: tron(1.25, 0.42, kep(u)) } },
      sua(the, ta, vai) {
        const t = the.troi, m = vai.troi.m, p = the.muc; nin(m, t, ta, this.D, 0.3); t.dat = 0; m.y = 640 + 330 * kep((ta - 0.6) / 6.6) ** 1.15; if (ta > 3 && ta < 4.5) { p.tay.T = { ...p.tay.T, c: [p.tay.T.c[0] + 8 * S(ta * 11), p.tay.T.c[1]] } } p.q += 0.06 * xung(ta, 5.05, 5.35) + 0.03 * rung(ta, 5.35, 16, 5); if (ta > 5.1 && ta < 7.1) { p.gx = 0; p.gy = -1 }
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const nen = troi(x.sau, '#f3a765'), nui = truocVai(x.vai.muc), xa = daiDat(nui, 'M-60 690L60 640L190 700L330 610L470 706L600 640L716 700L858 560L1000 660L1084 620V1100H-60Z', '#a5525a'), dat = daiDat(nui, 'M-60 742C160 726 400 744 600 734S900 726 1084 742V1100H-60Z', '#cf7d55'), bong = DO_CANH.bongDo(el(nui, 'g'), x.vai.muc, '#8f4a45'), chan = el(nui, 'g'), g = el(x.truoc, 'g')
        const chim = (X, Y, s, v, m = '#5b2b3b') => `<g transform="translate(${f(X)} ${f(Y)}) scale(${f(s * 100) / 100})">${mien(`M-30 0C-14-10 14-10 34-2L44 2L32 6C14 12-8 10-30 0Z`, m)}${mien(`M-10-4C-14 ${f(-20 * v - 6)}-24 ${f(-44 * v)}-40 ${f(-48 * v)}C-26 ${f(-26 * v + 2)}-10 0 12-2Z`, m)}${mien(`M4-4C8 ${f(-22 * v - 6)} 4 ${f(-46 * v)}-8 ${f(-56 * v)}C-18 ${f(-30 * v)}-10-4 8 0Z`, m)}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien), z = kep((ta - 0.4) / 7.4); nen(h, mauLuc([[0, '#f8b668'], [0.45, '#ee8a55'], [1, '#c86470']], z)); xa(hien, pha('#a5525a', '#6f3d58', z)); dat(hien, pha('#d9895a', '#a95d58', z))
          const L = tron(0.45, 1.7, muot(kep((ta - 0.5) / 5.2)) * 0.55 + kep((ta - 0.5) / 6.5) * 0.45); bong(the.muc, -L, 0.3 * L ** 0.9, h); chan.innerHTML = `<g opacity="${h}">${E(556, 802, 88, 15, '#8f4a45')}</g>`
          let s = ''; for (let i = 0; i < 5; i++) { const c = this.chim(ta, i); if (c.u > 0 && c.u < 1) s += `<g opacity="${f(h * kep((1 - c.u) / 0.12) * 10) / 10}">${chim(c.X, c.Y, c.s, S(ta * 9 + i * 1.3))}</g>` }
          // Con bé tụt lại, đậu nghỉ một lát trên đầu mực rồi bay tiếp.
          const D1 = x.vai.muc.m.raSan(the.muc, [0, -127]), a = kep((ta - 2.6) / 2.5), b = kep((ta - 7) / 1.9); if (ta > 2.6 && b < 1) { const nghi = a >= 1 && b <= 0, X = b > 0 ? tron(D1[0], 910, b) : tron(-80, D1[0], a), Y = b > 0 ? tron(D1[1], 330, muot(b)) - 60 * S(b * PI) : tron(250, D1[1], a ** 2.2) - 30 * S(a * PI); s += nghi ? `<g transform="translate(${f(X)} ${f(Y - 3 * Math.abs(S(ta * 4)))}) rotate(${f(5 * S(ta * 2.6))})">${vach('M-6 0V8M6 0V8', '#e08a32', 4)}${mien('M-50-12L-20-24C-10-40 6-42 12-44C16-60 42-58 42-40L56-35L42-30C40-8 20 4-2 2C-22 2-30-8-50-12Z', '#5b2b3b')}${mien('M-24-20C-10-28 8-26 14-18C6-4-12-4-24-20Z', '#85485a')}${cham(31, -43, 4, M.trang)}</g>` : `<g opacity="${f(kep((1 - b) / 0.15) * 10) / 10}">${chim(X, Y - 8, b > 0 ? tron(0.85, 0.45, b) : 0.85, S(ta * 16))}</g>` } g.innerHTML = s
        }
      },
    },
  })
  Object.assign(NHIN, { trentrai: [-0.6, -0.85] })
}
