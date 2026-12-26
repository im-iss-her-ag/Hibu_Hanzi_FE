/* 18 (phần đầu). THIÊN NHIÊN: TRỜI, THỜI TIẾT. 天 日 阳 月 星 光 云 雨 雪 风 雷 景 灾.
   Dùng chung được: NHAN_VAT.mattroi, mattrang, dammay, mayxam, mayden, concuu, huongduong, mucngam (mực trơn, mắt to hơn để đứng nhỏ vẫn thấy mắt). */
{
  const { goc, sao, dam, diBo } = DO_CANH
  const NGAY = '#a9d0e4', DEM = '#54708f', NANG = '#f2b632', TIA = '#f7d47c', TRANG = '#f7e2a4', VET = '#e8cd85', GIOT = '#5b9fd0', DOM = '#b9dcf0', CO = '#a5bd8f', CO_DAM = '#5d7a4c'
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), len = (t, a, d) => muot((t - a) / d), giu = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r), vong = (v, n) => ((v % n) + n) % n
  /** Vật cứng hoặc vật tràn khung thì không phập phồng theo nhịp thở. */
  const nin = (m, p, ta, D) => { p.q += S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7) }
  const khongVien = (...v) => { for (const q of v) for (const m of [q.m, ...q.chuoi.map((c) => c.m)]) m.gVien.style.display = 'none' }
  const so16 = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), pha = (a, b, u) => { const A = so16(a), B = so16(b); return '#' + A.map((v, i) => Math.round(tron(v, B[i], kep(u))).toString(16).padStart(2, '0')).join('') }
  /** Màu theo giờ: [[giây, màu], …]. */
  const mauLuc = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return pha(K[i - 1][1], K[i][1], muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K.at(-1)[1] }
  /** Mảng màu phủ kín khung, hiện dần. Đổi màu thì đưa thêm màu mới. */
  const troi = (cha, mau) => { const e = el(cha, 'path', { d: 'M-60-60H1084V1084H-60Z', fill: mau }); return (h, m) => { e.style.opacity = f(kep(h) * 100) / 100; if (m && e.mau !== m) e.setAttribute('fill', (e.mau = m)) } }
  /** Dải đất phủ đáy khung, dâng lên theo hien. */
  const daiDat = (cha, d, mau) => { const e = el(cha, 'path', { d, fill: mau }); return (h, m) => { e.setAttribute('transform', `translate(0 ${f(340 * (1 - h))})`); if (m && e.mau !== m) e.setAttribute('fill', (e.mau = m)) } }
  /** Nhóm nằm ngay sau lưng một vai, trước các vai đứng sau nó. */
  const sauLung = (vai) => { const g = el(null, 'g'); vai.m.g.before(g); return g }
  const troiSao = (cha, ds) => { const e = ds.map(([x, y, r]) => el(cha, 'circle', { cx: x, cy: y, r, fill: '#f8edd6' })); return (h, t) => e.forEach((q, i) => { q.style.opacity = f(h * (0.6 + 0.4 * S(t * 2 + i * 1.9)) * 100) / 100 }) }

  /* ================= Mặt trời, mặt trăng, đám mây, con mực ngắm ================= */
  const hinhTron = (r, y) => { const k = r * 0.5523, [a, b, c] = [f(r), f(k), (v) => f(y + v)]; return `M0 ${c(-r)}C${b} ${c(-r)} ${a} ${c(-k)} ${a} ${c(0)}C${a} ${c(k)} ${b} ${c(r)} 0 ${c(r)}C${-b} ${c(r)} ${-a} ${c(k)} ${-a} ${c(0)}C${-a} ${c(-k)} ${-b} ${c(-r)} 0 ${c(-r)}Z` }
  const tiaNang = Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30} 0 -50)">${mien(i % 2 ? 'M-5-107Q0-104 5-107L2.500-119Q0-123-2.500-119Z' : 'M-6.500-107Q0-103.500 6.500-107L3-128Q0-133-3-128Z', TIA, `stroke="${TIA}" stroke-width="2" stroke-linejoin="round"`)}</g>`).join('')
  const MAY = 'M-74 0C-112 1-116-50-80-55C-86-90-46-104-27-84C-12-122 48-120 53-79C84-90 106-60 90-37C112-28 106 1 78 0C40 3-36 3-74 0Z'
  /** Mi mắt cùng màu thân, cắt xéo con mắt: k = 1 là mếu, k = -1 là giận. */
  const miMat = (k, m, x, y) => doi((s) => mien(k > 0 ? `M${x - 14} ${y - 11.5}L${x + 14} ${y - 0.5}V${y - 16}H${x - 14}Z` : `M${x - 14} ${y + 1}L${x + 14} ${y - 9.5}V${y - 16}H${x - 14}Z`, m))
  const may = (ten, mau, day, { mon: monThem = [], ...them } = {}) => vat(ten, 210, 114, MAY, { x: 22, y: -42, to: 2.7 }, () => [{ lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-120-14C-84-4-66-22-34-15C-4-8 16-22 46-15C72-9 92-18 120-22V10H-120Z', day) }, ...monThem], { mau: { mau }, ...them })
  Object.assign(NHAN_VAT, {
    mattroi: vat('Mặt trời', 100, 100, hinhTron(50, -50), { x: 15, y: -51, to: 2.3 }, () => [{ lop: 'sau', thu: 0, goc: [0, -50], ve: tiaNang, dong: (t) => `rotate(${f(t * 9)} 0 -50)` }], { mau: { mau: NANG }, mauMat: M.muc }),
    mattrang: vat('Mặt trăng', 100, 100, hinhTron(50, -50), { x: 13, y: -48, to: 1.6 }, () => [{ lop: 'ao', thu: 0, goc: [0, -50], ve: cham(-19, -76, 8, VET) + cham(26, -30, 9.5, VET) + cham(-31, -31, 5, VET) + cham(14, -84, 4, VET) + cham(-8, -17, 5.5, VET) }], { mau: { mau: TRANG }, mauMat: M.muc }),
    dammay: may('Đám mây', M.trang, '#e4eef2', { mauMat: M.muc }),
    mucngam: { ...NHAN_VAT.muc, ten: 'Mực ngắm', mat: { y: -53, x: 13, to: 1.6 } },
  })

  /* ================= 日: một ngày của mặt trời ================= */
  const NGAY_TROI = [[1.7, '#f4bfa8'], [2.9, NGAY], [4.5, NGAY], [5.2, '#f3d3a0'], [5.8, '#f0ad69'], [6.4, '#d98f80'], [6.9, '#7c7799'], [7.3, DEM], [7.9, DEM], [8.9, '#f4bfa8']]
  const NGAY_DAT = [[1.7, '#9dab86'], [2.9, CO], [4.6, CO], [5.9, '#a39a63'], [7, '#48644f'], [7.9, '#48644f'], [8.9, '#9dab86']]
  Object.assign(CANH, {
    日: {
      lon: 2.9, dat: 845, D: 10.6, vai: { troi: { ai: 'mattroi', x: 250 } },
      dien: ['1.45 troi nhin len', '2.2 troi nhin phai', '3.3 troi nhin ta', '3.55 troi mat vui 1.1', '4.8 troi nhin phai', '5.4 troi nhin xuong', '9.35 troi nhin ta', '9.5 troi mat vui 0.7'],
      goc(t) { if (t < 7.4) { const u = kep((t - 1.5) / 5.3); return PI - (PI + 0.95) * (0.3 * muot(u) + 0.7 * u) } return PI + 0.95 * (1 - nay((t - 8) / 1.3) * 1) },
      sua(the, ta, vai) {
        const p = the.troi, m = vai.troi.m, a = this.goc(ta); m.x = 512 + 262 * C(a); m.y = 845 - 395 * S(a); nin(m, p, ta, this.D); p.dat = 0; p.nhinRot = 0; p.gx *= 0.9
        // Ngái ngủ lúc mới mọc, díp mắt lúc sắp lặn.
        if (ta < 1.45) { p.mat = 'ngu'; p.nham = 0; if (ta > 1.2) p.nham = len(ta, 1.2, 0.25) } else if (ta < 1.75) p.nham = 1 - len(ta, 1.45, 0.3)
        if (ta > 5.2 && ta < 8.95) { p.mat = 'ngu'; p.nham = 0 } else if (ta > 4.75 && ta <= 5.2) p.nham = 0.85 * len(ta, 4.75, 0.4)
        p.rot += 3 * S(ta * 1.3) * giu(ta, 1.5, 9.8, 0.5); p.q += 0.06 * xung(ta, 1.2, 1.6) - 0.05 * xung(ta, 1.6, 2.1)
      },
      dung(x) {
        khongVien(x.vai.troi); const nen = troi(x.sau, NGAY_TROI[0][1]), sao1 = troiSao(x.sau, [[150, 150, 10], [330, 280, 7], [480, 120, 8], [640, 250, 7], [810, 130, 10], [900, 340, 7], [560, 430, 7], [120, 430, 7]]), xa = daiDat(x.truoc, 'M-60 800C120 700 300 730 470 780S860 690 1084 770V1100H-60Z', '#b9cba3'), gan = daiDat(x.truoc, 'M-60 830C160 790 360 850 560 832S900 800 1084 838V1100H-60Z', CO), m = x.vai.troi.m
        return (ta, the, { hien }) => { const h = kep(hien), d = mauLuc(NGAY_DAT, ta); nen(h, mauLuc(NGAY_TROI, ta)); sao1(h * giu(ta, 6.7, 8.7, 0.5), ta); xa(hien, pha(d, '#fffdf6', 0.2 - 0.12 * giu(ta, 6, 9, 0.8))); gan(hien, d); m.g.style.setProperty('--muc', mauLuc([[4.9, NANG], [5.9, '#ea7a35'], [7.2, '#ea7a35'], [7.5, '#ef9a3c'], [9.1, NANG]], ta)) }
      },
    },
  })

  /* ================= 天: cả bầu trời ================= */
  /** Con chim nhỏ bay sang phải, vo là cánh đang giơ (1) hay cụp (-1). */
  const chimBay = (x, y, s, vo, m, dam1, nghieng = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(nghieng)}) scale(${s})">${mien(`M2-4C-4 ${f(-10 - 22 * vo)}-12 ${f(-12 - 30 * vo)}-24 ${f(-8 - 34 * vo)}C-22 ${f(-8 - 12 * vo)}-18-4-10 0Z`, dam1)}${mien('M34-2L24-7C16-15 4-13-6-7L-34-10L-30-3L-36 4L-14 6C0 12 18 10 25 1Z', m)}${mien('M24-7L35-2.500L24 0.500Z', M.nghe)}${cham(18, -5, 2.6, M.muc)}${mien(`M8-4C4 ${f(-10 - 24 * vo)}-4 ${f(-12 - 34 * vo)}-17 ${f(-6 - 40 * vo)}C-16 ${f(-6 - 16 * vo)}-14-2-6 2Z`, dam1)}</g>`
  Object.assign(NHAN_VAT, { bautroi: vat('Bầu trời', 300, 250, 'M-152-262L152-262L152 0C120-14 92-12 64-3C36 6 8-14-24-4C-54 6-90 8-116-6C-130-13-142-8-152-2Z', { x: 27, y: -157, to: 3.2 }, () => [], { mau: { mau: NGAY } }) })
  Object.assign(CANH, {
    天: {
      lon: 4, dat: 948, D: 9, vai: { troi: { ai: 'bautroi', x: 512 }, muc: { ai: 'mucngam', x: 512, y: 916, rieng: 1, lon: 0.31 } },
      dien: ['0.9 muc nhin len', '1.25 muc tay P chicao 0.34', '5.7 muc tay P nghi 0.3', '6.25 muc nhay 2 26', '6.3 muc mat vui 1.3', '7.75 muc nhin ta', '6.05 troi mat vui 1.7'],
      // Ba con bay trước, một con bé tụt lại đập cánh cuống cuồng cho kịp.
      chim: (t) => [[1.5, 3.6, 0, 1.7, 8], [1.72, 3.6, 78, 1.45, 8.6], [1.9, 3.6, -64, 1.4, 9.2], [3.2, 2.5, 20, 1, 17]].map(([a, d, y, s, w], i) => { const u = (t - a) / d; return { u, x: -90 + 1210 * u, y: 640 + y - 90 * S(kep(u) * PI) + 8 * S(t * 3 + i), s: s * 1.15, vo: S(t * w + i) } }),
      sua(the, ta, vai) {
        const p = the.troi, m = the.muc; nin(vai.troi.m, p, 0, this.D); p.q = 0; p.dat = 0; p.nhinRot = 0
        const c = this.chim(ta), a = tron(c[0].x, c[3].x, len(ta, 4.1, 0.5)), k = giu(ta, 1.5, 5.75, 0.35), n = giu(ta, 5.6, 8.1, 0.35), g = giu(ta, 0.75, 1.5, 0.2)
        p.gx = kep((a - 512) / 330, -1.5, 1.5) * k * 1.3; p.gy = 1.3 * k + 2 * n + 1.6 * g; m.hien = Math.min(nay((ta - 0.45) / 0.4), nay((this.D - 0.2 - ta) / 0.35)); m.dat = 0; if (ta > 1.2 && ta < 7.7) m.gy = -1.1
      },
      dung(x) {
        khongVien(x.vai.troi); const g = sauLung(x.vai.muc), may1 = el(g, 'g'), chim = el(g, 'g'), dat = daiDat(g, 'M-60 896C140 862 320 892 520 884S880 862 1084 900V1100H-60Z', CO)
        return (ta, the, { hien }) => { const h = kep(hien); may1.innerHTML = h < 0.01 ? '' : dam(172 + 9 * ta, 236, 0.95 * nay(hien)) + dam(846 + 6 * ta, 196, 0.7 * nay(hien)); chim.innerHTML = this.chim(ta).map((c, i) => (c.u > 0 && c.u < 1 ? chimBay(c.x, c.y, c.s, c.vo, i === 3 ? '#f4c95d' : M.trang, i === 3 ? '#dda033' : '#d7e3e8', -4) : '')).join(''); dat(hien) }
      },
    },
  })

  /* ================= 云: mây thành cừu rồi lại thành mây ================= */
  const CUU = 'M-52-22C-84-18-94-46-78-60C-92-84-66-106-46-98C-40-124-4-128 8-110C28-130 62-116 62-94C88-94 98-66 84-52C96-34 78-14 58-20C48-4 22-4 12-14C0-2-24-4-30-14C-38-8-48-12-52-22Z', MAT_CUU = '#5e4c42'
  const cuu = (ten, to) => vat(ten, 196, 126, CUU, { giua: -56, x: 11.5, y: -66, to }, () => [
    { lop: 'sau', thu: 0, goc: [0, -20], ve: [-40, -20, 30, 50].map((X) => vach(`M${X}-22V-3`, MAT_CUU, 9)).join('') },
    { lop: 'mat', theo: 0.5, duoiMat: 1, thu: 0, goc: [-56, -66], ve: mien(outline([[-78, -80], [-98, -84, 0.6], [-102, -73], [-86, -68]]), MAT_CUU) + mien(outline([[-34, -80], [-14, -84, 0.6], [-10, -73], [-26, -68]]), MAT_CUU) + mien(outline([[-56, -92], [-34, -80], [-37, -54], [-56, -40], [-75, -54], [-78, -80]]), MAT_CUU) },
    { lop: 'mat', theo: 0.5, thu: 1, goc: [-56, -86], ve: mien('M-76-82C-86-92-74-104-66-98C-62-108-46-107-44-98C-34-103-26-91-36-83C-42-76-52-78-56-82C-62-76-72-76-76-82Z', M.trang) },
  ], { mau: { mau: M.trang }, mauMat: { mau: M.trang } })
  Object.assign(NHAN_VAT, { concuu: cuu('Con cừu mây', 1.55), cuunho: cuu('Cừu con', 2), maynho: { ...NHAN_VAT.dammay, ten: 'Đám mây con', mat: { x: 23, y: -44, to: 4.2 } } })
  Object.assign(CANH, {
    云: {
      lon: 3.5, dat: 650, D: 9.8, net: { may: [1, 2, 3], nho: [0] },
      vai: { may: { ai: 'dammay', x: 452, hoa: [{ ai: 'concuu', t: 2.75, giay: 0.9 }, { ai: 'dammay', t: 6.35, giay: 0.9 }] }, nho: { ai: 'maynho', x: 806, y: 866, lon: 0.36, hoa: [{ ai: 'cuunho', t: 4.05, giay: 0.7 }, { ai: 'maynho', t: 6.95, giay: 0.7 }] } },
      dien: ['1.15 may nhin nho', '1.4 nho nhin may', '1.75 may mat vui 0.6', '2.45 may nhin ta', '4.75 may nhin nho', '5 nho nhin may', '5.7 nho nhay 1 24', '5.2 may nhay 1 16', '5.3 may mat vui 0.8', '5.75 nho mat vui 0.7', '7.6 may nhin nho', '7.8 nho nhin may', '8.2 may mat vui 0.9', '8.3 nho mat vui 0.9', '9.2 may nhin ta', '9.2 nho nhin ta'],
      sua(the, ta) {
        const k = muot(ta / 0.8) * muot((this.D - ta) / 0.8), a = the.may, b = the.nho; for (const p of [a, b]) { p.dat = 0; p.bong = 0; p.nhinRot *= 0.6 }
        a.dx += 15 * S(ta * 0.62) * k; a.dy += 2.5 * S(ta * 1.5) * k; b.dx += 26 * S(ta * 0.62 - 0.5) * k; b.dy += 6 * S(ta * 1.7 + 1) * k
        // Lấy hơi phồng lên trước khi hoá hình.
        a.q -= 0.12 * xung(ta, 2.3, 3.2) + 0.08 * xung(ta, 6, 6.9); b.q -= 0.14 * xung(ta, 3.6, 4.5) + 0.1 * xung(ta, 6.6, 7.4)
      },
      dung(x) { khongVien(x.vai.may, x.vai.nho); const nen = troi(x.sau, NGAY); return (ta, the, { hien }) => nen(hien) },
    },
  })

  /* ================= 雨: đám mây mếu máo và cơn mưa ================= */
  const XAM = '#87929b', matXam = { x: 24, y: -47, to: 3.3 }
  NHAN_VAT.mayxam = { ...may('Đám mây xám', XAM, '#76818a', { mon: [{ lop: 'mat', theo: 1, thu: 0, goc: [0, -47], ve: miMat(1, XAM, 24, -47) }] }), mat: matXam }
  /** Lá sen úp ngược đội đầu, cuống chổng lên trời. */
  DO_THEM.lasen = () => {
    const R = [1, 0.93, 1.03, 0.94, 1.02, 0.9, 1.04, 0.95, 1, 0.91, 1.05, 0.93, 1.02, 0.94], P = (i, k) => { const a = (i / R.length) * 2 * PI + 0.2, q = R[i] * k; return [C(a) * 74 * q, -103 + S(a) * 25 * q + (C(a) ** 2) * 9 * k * k] }
    return [{ lop: 'truoc', thu: 0, goc: [0, -100], lac: 0.5, vien: 1, ve: mien(outline(R.map((_, i) => P(i, 1))), '#6a9a55') + vach(R.map((_, i) => `M${P(i, 0.16).map(f).join(' ')}L${P(i, 0.78).map(f).join(' ')}`).join(''), '#8fb878', 2.6) + vach('M0-103C1-116 9-122 6-136', '#4c7a41', 5.5) + E(0, -103, 6.5, 3.6, '#4c7a41') }]
  }
  const HAT_MUA = Array.from({ length: 40 }, (_, i) => ({ x: 214 + ((i * 397) % 601), pha: (i * 0.618) % 1, d: 0.6 + ((i * 7) % 5) * 0.03, l: 40 + ((i * 5) % 4) * 8 }))
  Object.assign(CANH, {
    雨: {
      lon: 3.05, dat: 410, D: 9.2, vai: { may: { ai: 'mayxam', x: 512 }, muc: { ai: 'mucngam', x: 0, y: 930, rieng: 1, lon: 0.72, them: ['lasen'] } },
      dien: ['1.3 muc nhin phai', '4.62 muc mat vui 0.95', '5.6 muc nhin len', '5.65 muc mat vui 0', '6.3 muc nhin phai'],
      X(t) { return t < 3.9 ? tron(-150, 420, 0.8 * kep((t - 1.05) / 2.85) + 0.2 * muot((t - 1.05) / 2.85)) : t < 6.3 ? tron(420, 560, kep((t - 4.05) / 0.5)) : 560 + 640 * (0.7 * kep((t - 6.3) / 2.1) + 0.3 * muot((t - 6.3) / 2.1)) },
      sua(the, ta, vai) {
        const p = the.may, m = the.muc, Q = vai.muc.m, X = this.X(ta), k = muot(ta / 0.8) * muot((this.D - ta) / 0.7); p.dat = 0; p.nhinRot *= 0.4
        // Mếu: nấc từng cơn, mắt rưng rưng ngó theo mực.
        const nac = Math.max(0, S(ta * 3.4)) ** 6; p.q += (0.035 * nac + 0.004 * S(ta * 21)) * k; p.dy += 3 * nac * k; const g = giu(ta, 1.2, 8.3, 0.4); p.gx = tron(p.gx, kep((X - 512) / 300, -1.1, 1.1), g); p.gy = tron(p.gy, 0.9, g)
        const di = giu(ta, 1.05, 3.95, 0.12) + giu(ta, 6.3, 8.6, 0.15); Q.x = X; m.hien = ta > 1 && ta < 8.5 ? 1 : 0; diBo(m, (X + 150) / Q.s, di, 40); m.dx -= (X + 150) / Q.s; m.dat = 0.5
        const n = kep((ta - 4.05) / 0.5); if (n > 0 && n < 1) { m.dy -= 46 * S(n * PI); m.bong = S(n * PI); m.q -= 0.06 } m.q += 0.12 * xung(ta, 3.88, 4.07) + 0.16 * xung(ta, 4.54, 4.8)
        for (const s of ['T', 'P']) m.tay[s] = { c: [phia(s) * 52, -86 + 2 * S(ta * 9) * di], k: 0.8, dai: 60 }
      },
      dung(x) {
        khongVien(x.vai.may); const nen = troi(x.sau, '#c6d3d8'), dat = daiDat(x.sau, 'M-60 888C160 872 420 896 620 884S900 878 1084 892V1100H-60Z', '#94a78a'), vung = el(x.sau, 'g'), mua = el(x.sau, 'g'), truoc = el(x.truoc, 'g')
        const hat = HAT_MUA.map((h) => el(mua, 'path', { d: `M0 0L${f(-h.l * 0.13)} ${h.l}`, stroke: GIOT, 'stroke-width': 9, 'stroke-linecap': 'round' })), toe = HAT_MUA.map(() => el(mua, 'path', { d: 'M-15-9Q-9-13-6-3M15-9Q9-13 6-3', fill: 'none', stroke: '#e8f3f8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }))
        vung.innerHTML = E(562, 940, 158, 25, GIOT) + E(520, 934, 56, 5, DOM)
        const Q = x.vai.muc.m
        return (ta, the, { hien }) => {
          const h = kep(hien), X = this.X(ta); nen(h); dat(hien); vung.style.opacity = h; vung.setAttribute('transform', `translate(562 940) scale(${f(h * (1 + 0.05 * xung(ta, 4.55, 5.1)) * 100) / 100}) translate(-562 -940)`)
          const tat = muot((ta - 0.8) / 0.4) * muot((this.D - 0.35 - ta) / 0.3)
          HAT_MUA.forEach((q, i) => {
            const u = ta / q.d + q.pha, v = u % 1, X0 = q.x - 60 * v, che = Math.abs(X0 - X) < 116 && the.muc.hien, day = che ? 930 - 220 + the.muc.dy * Q.s + 40 * ((X0 - X) / 116) ** 2 : 900 + ((i * 13) % 5) * 16, y = 385 + 560 * v * v * 0.35 + 560 * v * 0.65, roi = y + q.l < day
            hat[i].style.display = tat > 0.02 && roi ? '' : 'none'; if (roi) { hat[i].setAttribute('transform', `translate(${f(X0)} ${f(y)})`); hat[i].style.opacity = f(tat * 10) / 10 }
            const w = roi ? 1 : kep((y + q.l - day) / 90); toe[i].style.display = !roi && w < 1 && tat > 0.5 ? '' : 'none'; if (!roi && w < 1) toe[i].setAttribute('transform', `translate(${f(X0)} ${f(day)}) scale(${f((0.5 + 0.7 * w) * 100) / 100})`), (toe[i].style.opacity = f((1 - w) * 10) / 10)
          })
          let s = ''; const w = (ta - 4.55) / 0.65; if (w > 0 && w < 1) for (let i = 0; i < 9; i++) { const a = (i - 4) / 4, r = 13 * (1 - w * 0.5); s += E(560 + a * 230 * w, 935 - S(w * PI) * (95 - 40 * Math.abs(a)), r * 0.8, r, i % 2 ? GIOT : DOM) } truoc.innerHTML = s
        }
      },
    },
  })

  /* ================= 光: đèn pin trong bóng tối ================= */
  Object.assign(NHAN_VAT, { bongtoi: vat('Bóng tối', 300, 300, goc([[-146, -290, 30], [146, -290, 30], [146, 0, 30], [-146, 0, 30]]), { to: 0 }, () => [], { mau: { mau: M.muc } }) })
  Object.assign(CANH, {
    光: {
      lon: 4, dat: 1092, D: 10.6,
      vai: { toi: { ai: 'bongtoi', x: 512 }, hoa: { ai: 'hoato', x: 214, y: 580, rieng: 1, lon: 0.57 }, meo: { ai: 'conmeo', x: 512, y: 580, rieng: 1, lon: 0.64 }, tao: { x: 816, y: 578, rieng: 1, lon: 0.64 }, muc: { ai: 'mucngam', x: 420, y: 1000, rieng: 1, lon: 0.84 } },
      dien: ['0.45 muc nhin trai', '0.8 muc nhin phai', '1.2 muc nhin hoa', '1.15 hoa mat ngu 0.4', '1.75 hoa mat vui 0.9', '3.35 muc nhin meo', '3.55 meo mat tron 0.65', '3.6 meo giatminh', '4.35 meo mat vui 0.5', '4.9 muc nhin tao', '5.2 tao mat ngu 0.3', '5.55 tao mat vui 0.8', '5.5 tao nhun', '6.7 muc nhin ta', '7.1 muc mat vui 1.4', '7.05 hoa nhin muc', '7.05 meo nhin muc', '7.05 tao nhin muc', '7.5 hoa mat vui 1', '7.7 tao mat vui 1', '7.6 meo chop', '9.75 muc nhin phai', '10.1 muc nhin ta'],
      /** Vệt sáng: [x, y, bán kính]. */
      den(t) {
        const x = 214 + 298 * len(t, 3, 0.65) + 298 * len(t, 4.6, 0.65) - 298 * len(t, 6.3, 0.75), mo = len(t, 6.45, 0.85) * (1 - len(t, 8.75, 0.65))
        return [x, 430, (192 * nay((t - 1.1) / 0.25) + 700 * mo) * (1 - len(t, 9.3, 0.2)), mo]
      },
      sua(the, ta, vai) {
        const p = the.toi, m = the.muc, [X, Y, , mo] = this.den(ta); p.q = 0; p.dat = 0; nin(vai.toi.m, p, 0, this.D)
        for (const k of ['hoa', 'meo', 'tao']) { the[k].hien = 1; the[k].dat = 0 } m.hien = ta > 0.12 && ta < this.D - 0.1 ? 1 : 0; m.nham = Math.max(m.nham, 1 - nay((ta - 0.15) / 0.3), len(ta, this.D - 0.35, 0.2)); m.dat = 0
        const g = nay((ta - 0.8) / 0.3) * (1 - len(ta, 9.5, 0.4)), a = kep((X - 512) / 320, -1, 1); m.tay.P = phaTay(m.tay.P, { c: [56 + 12 * a, -84 + 3 * Math.abs(a)], k: 0.7, dai: 62 }, g); m.rot += 5 * a * g * (1 - mo)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const id = maId('den'), kep1 = el(el(x.sau, 'clipPath', { id }), 'circle'), tia = sauLung(x.vai.hoa), g = sauLung(x.vai.hoa); g.setAttribute('clip-path', `url(#${id})`)
        const luong = el(tia, 'path', { fill: TIA, opacity: 0.6 }); g.innerHTML = mien('M-10-10H1034V1034H-10Z', '#fbeab8') + mien('M-60 575C160 545 380 580 560 566S880 545 1084 572V1100H-60Z', CO); for (const k of ['hoa', 'meo', 'tao']) g.append(x.vai[k].m.g)
        const pin = el(x.truoc, 'g'), Q = x.vai.muc.m; pin.innerHTML = mien(goc([[-15, -34, 4], [15, -34, 4], [13, 62, 7], [-13, 62, 7]]), '#c8553f') + mien(goc([[-27, -74, 5], [27, -74, 5], [15, -32, 3], [-15, -32, 3]]), '#e0e4e2') + mien(goc([[-27, -78, 4], [27, -78, 4], [25, -66, 2], [-25, -66, 2]]), '#fff6cf') + `<g stroke="${M.muc}">${E(0, 8, 21, 15, M.muc)}</g>`
        return (ta, the) => {
          const [X, Y, r, mo] = this.den(ta), T = Q.raSan(the.muc, the.muc.tay.P.c), co = r > 1; kep1.setAttribute('cx', f(X)); kep1.setAttribute('cy', f(Y)); kep1.setAttribute('r', f(Math.max(0, r)))
          const dx = X - T[0], dy = Y - T[1], d = Math.hypot(dx, dy), goc1 = Math.atan2(dx, -dy), a = Math.asin(kep(Math.min(r, 192) / d)), P = (g, l) => `${f(T[0] + S(goc1 + g) * l)} ${f(T[1] - C(goc1 + g) * l)}`, L = Math.sqrt(Math.max(0, d * d - Math.min(r, 192) ** 2))
          luong.setAttribute('d', co ? `M${P(0.36, 78)}L${P(a, L)}L${P(-a, L)}L${P(-0.36, 78)}Z` : ''); luong.style.opacity = f(0.62 * (1 - mo) * 100) / 100
          const z = nay((ta - 1.05) / 0.12) * (1 - len(ta, 9.3, 0.2)); pin.style.display = z > 0.02 ? '' : 'none'; pin.style.opacity = f(kep(z) * 10) / 10; pin.setAttribute('transform', `translate(${f(T[0])} ${f(T[1])}) rotate(${f((goc1 * 180) / PI)})`)
        }
      },
    },
  })

  /* ================= 月: trăng khuyết rồi lại tròn ================= */
  Object.assign(CANH, {
    月: {
      lon: 5.9, dat: 812, D: 10.4, vai: { trang: { ai: 'mattrang', x: 512 } },
      dien: ['0.9 trang nhin phai', '1.5 trang chop', '8.75 trang mat vui 1'],
      /** Tâm mảng tối so với tâm trăng: đi từ phải sang trái, che gần hết, che hết một nhịp, rồi lộ dần từ bên kia. */
      che: (t) => 106 - 78 * (0.75 * kep((t - 1.2) / 2.5) + 0.25 * muot((t - 1.2) / 2.5)) - 56 * muot((t - 4.7) / 1.1) - 78 * (0.7 * kep((t - 6.5) / 2.1) + 0.3 * muot((t - 6.5) / 2.1)),
      /** Mắt dồn về giữa phần còn sáng. */
      mat(t) { const d = this.che(t); return t < 4.7 ? Math.min(0, -50 + d / 2) : t > 5.8 ? Math.max(0, 50 + d / 2) : tron(-36, 36, muot((t - 4.7) / 1.1)) },
      sua(the, ta) {
        const p = the.trang, e = this.mat(ta); p.dat = 0; p.nhinRot = 0; p.gx = tron(p.gx, e / 6.8, len(ta, 1.3, 0.4) * (1 - len(ta, 9, 0.5))); p.gy *= 0.6; p.rot += 1.6 * S(ta * 0.8) * giu(ta, 1, 9.6, 0.6); p.dau = -5 * (e / 36)
        if (ta > 3.75 && ta < 6.75) { p.mat = 'ngu'; p.nham = 0; p.gy += 0.12 * S(ta * 2.6) } else if (ta > 3 && ta <= 3.75) p.nham = Math.max(p.nham, 0.9 * len(ta, 3.05, 0.65)); else if (ta >= 6.75 && ta < 7.15) p.nham = 1 - len(ta, 6.75, 0.35)
      },
      dung(x) {
        khongVien(x.vai.trang); const nen = troi(x.sau, DEM), sao1 = troiSao(x.sau, [[96, 170, 9], [220, 70, 7], [850, 110, 9], [950, 330, 7], [70, 640, 7], [160, 900, 9], [880, 860, 9], [960, 660, 6], [560, 944, 7]]), Q = x.vai.trang.m, bong = el(Q.gAo, 'circle', { cy: -50, r: 51.5, fill: '#5f7c9c' })
        // Trăng mảnh thì hai mắt xích lại gần nhau cho vừa.
        return (ta, the, { hien }) => { const h = kep(hien), co = kep(Math.abs(this.mat(ta)) / 36); nen(h); sao1(h, ta); bong.setAttribute('cx', f(this.che(ta))); bong.style.display = ta > 1.1 && ta < 8.8 ? '' : 'none'; Q.mat.forEach((e, i) => e.parentNode.setAttribute('transform', `translate(${f((i ? 1 : -1) * tron(13, 6.2, co))} -48) scale(${f(tron(1.6, 1.12, co) * 100) / 100})`)) }
      },
    },
  })

  /* ================= 星: ngôi sao to gọi, các sao nhỏ thưa ================= */
  const SAO_NHO = [[150, 200, 52], [368, 100, 38], [664, 96, 46], [884, 220, 56], [934, 476, 38], [92, 500, 38], [172, 800, 56], [440, 916, 42]], NHIP_SAO = (i) => 1.35 + i * 0.4
  const ngoiSao = (r) => outline(Array.from({ length: 10 }, (_, i) => { const a = (i * PI) / 5, k = i % 2 ? r * 0.53 : r; return [S(a) * k, -C(a) * k, i % 2 ? 0.5 : 0.35] }))
  Object.assign(CANH, {
    星: {
      lon: 5.3, dat: 760, D: 9.6, vai: { sao: { ai: 'saovang', x: 512 }, be: { ai: 'saovang', x: 816, y: 878, rieng: 1, lon: 0.27 } },
      dien: ['4.75 sao nhin be', '6.05 sao mat vui 0.5', '7 sao mat vui 1.4', '6.95 be nhin sao', '7.15 be mat vui 1.3', '6.6 be nhay 1 16', '8.6 sao nhin ta', '8.6 be nhin ta'],
      sang: (t) => len(t, 6.3, 0.18),
      sua(the, ta) {
        const p = the.sao, b = the.be; p.dat = 0; b.dat = 0; p.nhinRot = 0; p.rot += 2.2 * S(ta * 1.2) * giu(ta, 0.8, 9, 0.5); let n = 0; for (let i = 0; i < 8; i++) n += xung(ta, NHIP_SAO(i) - 0.14, NHIP_SAO(i) + 0.22); n += 1.5 * xung(ta, 6, 6.55); p.hien = 1 + 0.055 * n
        if (ta > 1.2 && ta < 4.7) { const [X, Y] = SAO_NHO[Math.floor(kep((ta - 1.35) / 0.4 + 0.3, 0, 7.99))]; p.gx = (X - 512) / 430; p.gy = (Y - 500) / 430 } p.rot += 9 * giu(ta, 5.1, 6.5, 0.35)
        b.hien = Math.min(nay((ta - 0.5) / 0.4), nay((this.D - 0.15 - ta) / 0.3)) * (0.82 + 0.18 * this.sang(ta) + 0.16 * xung(ta, 6.3, 6.8)); if (ta < 6.3) { b.mat = 'ngu'; b.nham = 0; b.rot = -8 } else if (ta < 6.5) b.mat = 'tron'
      },
      loe: (X, Y, r, u) => (u <= 0 || u >= 1 ? '' : vach(Array.from({ length: 8 }, (_, i) => { const a = (i * PI) / 4 + 0.39, r0 = r * (1.15 + 0.5 * u), r1 = r * (1.15 + 0.85 * muot(u * 1.6)); return `M${f(X + C(a) * r0)} ${f(Y + S(a) * r0)}L${f(X + C(a) * r1)} ${f(Y + S(a) * r1)}` }).join(''), '#f8edd6', 6, `opacity="${f(1 - u)}"`)),
      dung(x) {
        khongVien(x.vai.sao, x.vai.be); const nen = troi(x.sau, DEM), g = SAO_NHO.map(([, , r]) => { const q = el(x.sau, 'g'); q.innerHTML = mien(ngoiSao(r), '#6d89a8') + mien(ngoiSao(r), TIA); return q }), tia = el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien); nen(h); let d = ''
          SAO_NHO.forEach(([X, Y, r], i) => { const t = NHIP_SAO(i) + 0.12, u = nay((ta - t) / 0.35), z = h * (0.62 + 0.38 * u) * (1 + (ta > t + 0.4 ? 0.09 * S(ta * 3.4 - i * 0.8) : 0)); g[i].setAttribute('transform', `translate(${X} ${Y}) rotate(${f(9 * S(ta * 0.9 + i))}) scale(${z.toFixed(3)})`); g[i].lastChild.style.opacity = f(kep((ta - t) / 0.12) * 10) / 10; d += this.loe(X, Y, r, (ta - t) / 0.5) })
          d += this.loe(816, 805, 82, (ta - 6.32) / 0.55); tia.innerHTML = d; x.vai.be.m.g.style.setProperty('--muc', pha('#6d89a8', '#efb52f', this.sang(ta)))
        }
      },
    },
  })

  /* ================= 阳: ánh nắng ấm ================= */
  Object.assign(NHAN_VAT, {
    huongduong: vat('Hoa hướng dương', 120, 120, hinhTron(33, -60), { x: 11.5, y: -61, to: 1.9 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -60], ve: Array.from({ length: 14 }, (_, i) => `<g transform="rotate(${f(i * 25.7)} 0 -60)">${mien('M-9-88C-13-102-6-113 0-119C6-113 13-102 9-88Z', i % 2 ? '#e39a25' : NANG)}</g>`).join('') },
      { lop: 'ao', thu: 1, goc: [0, -60], ve: [[0, -84], [15, -79], [-15, -79], [25, -66], [-25, -66], [20, -42], [-20, -42], [7, -35], [-7, -35]].map(([X, Y]) => cham(X, Y, 2.4, '#9a6237')).join('') },
    ], { mau: { mau: '#6f4426' } }),
  })
  /** kinhram a b: kính râm, từ giây a tới giây b thì đẩy lên trán để ngó. */
  DO_THEM.kinhram = (k, a, b) => [{ lop: 'mat', thu: 0, theo: 1, goc: [0, -54], ve: vach('M-27-58H27', M.trang, 4) + doi(() => mien('M3-60H25C27-46 21-41 14-41C7-41 2-47 3-60Z', '#2f6b8f', `stroke="${M.trang}" stroke-width="3.6" stroke-linejoin="round"`) + vach('M9-55L14-48M15-55L18-51', NGAY, 2.2)), dong: (t) => `translate(0 ${f(-21 * nay((t - a) / 0.3) * (1 - muot((t - b) / 0.22)))})` }]
  Object.assign(CANH, {
    阳: {
      lon: 3.2, dat: 452, D: 9.4, vai: { troi: { ai: 'mattroi', x: 300 }, hoa: { ai: 'huongduong', x: 828, y: 668, rieng: 1, lon: 0.84 }, muc: { ai: 'mucngam', x: 400, y: 926, rieng: 1, lon: 0.9, them: ['kinhram 4.7 6.15'] } },
      dien: ['0.9 troi nhin muc', '1.5 troi mat vui 1', '1.7 hoa mat vui 1', '3.2 troi nhin hoa', '4 hoa mat vui 0.7', '4.9 troi nhin muc', '5.2 troi mat vui 1.3', '5.35 muc mat ngu 0.75', '7 hoa mat vui 1.2', '7.6 troi nhin ta', '7.7 troi mat vui 1'],
      X: (t) => 300 + 130 * muot((t - 2.3) / 2.2) - 130 * muot((t - 6.6) / 2.2),
      sua(the, ta, vai) {
        const p = the.troi, h = the.hoa, m = the.muc, z = (a) => Math.min(nay((ta - a) / 0.42), nay((this.D - 0.2 - ta) / 0.35)); vai.troi.m.x = this.X(ta); p.dat = 0; p.nhinRot = 0; p.hien = 1 + 0.02 * S(ta * 2.4) + 0.05 * giu(ta, 5.2, 6.4, 0.3)
        // Bông hoa xoay mặt theo mặt trời.
        const a = (this.X(ta) - 720) / 420; h.hien = z(0.4); h.dat = 0; h.gx = 1.25 * a; h.gy = -0.7; h.nhinRot = 0; h.rot = 0; h.xoay = 13 * a - 3 + 2.5 * S(ta * 1.4); h.dx = 16 * a; this.a = a
        m.hien = z(0.55); m.xoay = -40; m.dat = 0; m.nhinRot = 0; m.gx = 0; m.gy = -0.2; m.tay.T = { c: [-26, -100], k: 1.3, dai: 70 }; m.tay.P = phaTay({ c: [45, -30 + 2 * S(ta * 1.6)], k: 1, dai: 50 }, { c: [30, -66 - 14 * giu(ta, 4.7, 6.2, 0.25)], k: 1.2, dai: 60, tr: 1 }, giu(ta, 4.45, 6.3, 0.3))
        m.chan = (i, c) => [c[0] + 2.4 * S(ta * 3 + i * 0.9), c[1]]
      },
      dung(x) {
        khongVien(x.vai.troi); const nen = troi(x.sau, NGAY), nang = el(x.sau, 'g'), dat = daiDat(x.sau, 'M-60 852C160 806 380 856 580 838S900 812 1084 846V1100H-60Z', CO), than = el(x.sau, 'g'), ghe = sauLung(x.vai.muc)
        nang.innerHTML = Array.from({ length: 12 }, (_, i) => mien('M-30-190L-150-1500H150L30-190Z', '#fff4cc', `opacity="${i % 2 ? 0.3 : 0.5}" transform="rotate(${i * 30})"`)).join('')
        // Ghế vải kẻ sọc: lưng ghế ngả ra sau, mặt ghế đỡ tua.
        const soc = (A, B, n, le) => Array.from({ length: n }, (_, i) => vach(`M${f(tron(A[0], B[0], i / n))} ${f(tron(A[1], B[1], i / n))}L${f(tron(A[0], B[0], (i + 1) / n))} ${f(tron(A[1], B[1], (i + 1) / n))}`, (i + le) % 2 ? M.trang : '#d0703a', 30, 'style="stroke-linecap:butt"')).join('')
        ghe.innerHTML = vach('M262 742L196 964M560 912L604 964M400 912L356 964', '#8a5a33', 15) + vach('M188 654L386 912H612', '#a8703c', 40) + soc([196, 664], [386, 912], 7, 0) + soc([386, 912], [604, 912], 5, 1)
        return (ta, the, { hien }) => {
          const h = kep(hien), X = this.X(ta); nen(h); nang.setAttribute('transform', `translate(${f(X)} 292) rotate(${f(ta * 5)}) scale(${f(Math.max(0.01, h) * 100) / 100})`); nang.style.opacity = f(h * 100) / 100; dat(hien); const z = Math.max(0.001, the.muc.hien); ghe.setAttribute('transform', `translate(390 948) scale(${z.toFixed(3)}) translate(-390 -948)`)
          const H = x.vai.hoa.m.raSan(the.hoa, [0, -60]), k = Math.max(0, the.hoa.hien); than.innerHTML = k < 0.02 ? '' : vach(`M840 950Q${f(854 - 20 * this.a)} ${f(tron(950, 740, k))} ${f(H[0])} ${f(tron(950, H[1], k))}`, '#5b8a4c', 21) + `<g transform="translate(846 850) scale(${k.toFixed(2)})">${mien('M0 40C-20-12-76-30-128-20C-108 26-50 50 0 40Z', '#5b8a4c')}${mien('M2 6C22-44 66-60 112-50C96-4 48 20 2 6Z', '#6c9c5a')}</g>`
        }
      },
    },
  })

  /* ================= 雪: nặn người tuyết hình con mực ================= */
  const NEN_TUYET = '#9db7c8', BONG_TUYET = '#dfeaf0'
  Object.assign(NHAN_VAT, {
    dongtuyet: vat('Đống tuyết', 120, 74, outline([[-62, 0, 0.6], [-52, -30], [-28, -48, 0.7], [-8, -72], [20, -66], [38, -42, 0.7], [56, -24], [64, 0, 0.6], [0, 2]]), { to: 0 }, () => [{ lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-70-8C-30-20 8 2 36-16C50-24 60-30 72-34V8H-70Z', BONG_TUYET) }], { mau: { mau: M.trang } }),
    muctuyet: vat('Người tuyết hình con mực', 104, 130, outline([[0, -132], [15, -124], [36, -104, 0.9], [38, -92, 0.7], [25, -84, 0.6], [30, -62], [40, -36], [42, -12], [34, 0, 0.7], [24, -6, 0.3], [13, 1, 0.7], [0, -5, 0.4], [-13, 1, 0.7], [-24, -6, 0.3], [-34, 0, 0.7], [-42, -12], [-40, -36], [-30, -62], [-25, -84, 0.6], [-38, -92, 0.7], [-36, -104, 0.9], [-15, -124]]), { x: 13, y: -62, to: 1.75 }, () => [
      { lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-60-12C-26-22 2-4 24-20C34-30 34-60 60-70V10H-60Z', BONG_TUYET) },
      { lop: 'sau', thu: 1, goc: [-36, -36], ve: vach('M-32-34L-66-56M-52-47L-55-62M-55-49L-68-46', M.nau, 4.6) },
      { lop: 'sau', thu: 1, goc: [36, -36], ve: vach('M32-34L66-56M52-47L55-62M55-49L68-46', M.nau, 4.6), dong: (t) => { const k = giu(t, 6, 7.9, 0.3); return `translate(32 -34) rotate(${f(-k * (26 + 20 * S(t * 10)))}) translate(-32 34)` } },
      { lop: 'than', thu: 2, goc: [0, -42], ve: mien('M-37-48Q0-36 36-48L40-36Q0-23-40-36Z', M.son) + mien(goc([[12, -38, 3], [25, -40, 3], [29, -13, 3], [16, -11, 3]]), M.son) + vach('M16-18L28-20', '#a32c22', 2.4) },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
  })
  /** Chỏm tuyết đọng dần trên đầu, từ giây a tới giây b. */
  DO_THEM.chomtuyet = (k, a, b) => [{ lop: 'truoc', thu: 0, goc: [0, -110], ve: `<g>${mien(outline([[-21, -106, 0.6], [-13, -118], [0, -126], [13, -119], [22, -106, 0.6], [14, -103, 0.6], [7, -108, 0.6], [-2, -102, 0.6], [-11, -107, 0.6]]), M.trang)}</g>`, song: (g, t) => { const z = Math.max(0.001, kep((t - a) / (b - a))); g.firstChild.setAttribute('transform', `translate(0 -112) scale(${z.toFixed(3)}) translate(0 112)`) } }]
  const BONG = Array.from({ length: 40 }, (_, i) => ({ x: ((i * 0.7549) % 1) * 1040 - 8, pha: (i * 0.5698) % 1, d: 4.8 + (i % 2) * 1.6, r: 6 + ((i * 7) % 4) * 2.4 }))
  Object.assign(CANH, {
    雪: {
      lon: 3.55, dat: 900, D: 10, vai: { muc: { ai: 'mucngam', x: 262, lon: 0.96, them: ['chomtuyet 1 7.5'] }, tuyet: { ai: 'dongtuyet', x: 706, hoa: [{ ai: 'muctuyet', t: 3, giay: 0.9 }] } },
      dien: ['0.9 muc nhin tuyet', '3 muc mat tron 0.7', '4.95 muc giatminh', '5.5 tuyet nhin muc', '6.05 tuyet mat vui 0.9', '6.35 muc mat vui 1.3', '6.5 muc vay T 2', '8.1 muc nhin ta', '8.2 tuyet nhin ta', '8.4 tuyet mat vui 0.9', '8.5 muc mat vui 0.8'],
      VO: [1.55, 2.05, 2.55],
      sua(the, ta) {
        const m = the.muc, t = the.tuyet, k = giu(ta, 1.05, 2.95, 0.25); let v = 0; for (const a of this.VO) { v += xung(ta, a - 0.2, a + 0.02); t.q += 0.13 * xung(ta, a, a + 0.24) - 0.05 * xung(ta, a + 0.22, a + 0.45) }
        m.dx += 16 * len(ta, 0.95, 0.35) - 16 * len(ta, 3, 0.5); m.dy -= 5 * xung(ta, 0.95, 1.3); m.rot += 7 * k - 5 * v
        // Hai tay giơ lên rồi vỗ xuống đống tuyết.
        m.tay.P = phaTay(m.tay.P, { c: [57 - 6 * v, -52 - 40 * v], k: 0.6, dai: 62 }, k); m.tay.T = phaTay(m.tay.T, { c: [58, -36 - 36 * v], k: 0.4, dai: 80 }, k)
        t.dat = 0.6; m.dat = 0.6; t.q -= 0.09 * xung(ta, 3.9, 4.3); if (ta < 4.55) { t.mat = null; t.nham = 1 } else if (ta < 4.8) t.nham = 1 - (ta - 4.55) / 0.25; else if (ta < 5.4) t.nham = Math.max(xung(ta, 4.95, 5.1), xung(ta, 5.18, 5.33))
      },
      dung(x) {
        const nen = troi(x.sau, NEN_TUYET), xa = daiDat(x.sau, 'M-60 800C140 730 340 780 540 762S880 724 1084 790V1100H-60Z', '#cfdfe8'), dat = daiDat(x.sau, 'M-60 868C160 838 400 880 620 862S900 846 1084 872V1100H-60Z', M.trang), tuyet = BONG.map((b, i) => el(i % 3 ? x.sau : x.truoc, 'circle', { r: f(b.r), fill: M.trang })), bui = el(x.truoc, 'g'), Q = x.vai.tuyet.hoa.m
        return (ta, the, { hien }) => {
          const h = kep(hien); nen(h); xa(hien); dat(hien); Q.matG.style.opacity = ta > 4.52 ? 1 : 0
          BONG.forEach((b, i) => { const v = (ta / b.d + b.pha) % 1; tuyet[i].setAttribute('transform', `translate(${f(b.x + 24 * S(ta * 1.2 + i * 1.7))} ${f(-30 + 990 * v)})`); tuyet[i].style.opacity = f(h * kep((1 - v) / 0.08) * 10) / 10 })
          let d = ''; for (const a of this.VO) { const u = (ta - a) / 0.5; if (u > 0 && u < 1) for (let i = 0; i < 6; i++) { const g = -2.7 + i * 0.44; d += cham(f(660 + C(g) * 150 * u), f(680 + S(g) * 120 * u + 130 * u * u), f(13 * (1 - u)), M.trang) } } bui.innerHTML = d
        }
      },
    },
  })

  /* ================= 风: gió phồng má thổi ================= */
  const DAI_GIO = ['M596 322C700 292 800 330 890 306S984 214 914 196S842 246 884 262', 'M600 348C720 356 860 372 1070 340', 'M592 376C660 420 740 470 1070 452', 'M574 398C620 500 680 590 780 596S900 520 842 500S780 556 818 568', 'M556 412C590 580 680 690 1070 668']
  Object.assign(NHAN_VAT, {
    // Đầu tròn phồng má, ba luồng bay về sau, hai luồng ngoài cuộn lại ở đuôi.
    ngongio: vat('Ngọn gió', 190, 100, 'M14 -97C22.2-98 24.8-100.2 30.2-99.9C35.7-99.6 41.4-98.1 46.4-95.6C51.3-93.1 56.1-89.4 59.9-85.1C63.6-80.8 66.8-75.3 68.9-69.8C70.9-64.3 72-57.9 72-52C72-46.1 70.9-39.7 68.9-34.2C66.8-28.7 63.6-23.2 59.9-18.9C56.1-14.6 51.3-10.9 46.4-8.4C41.4-5.9 35.7-4.4 30.2-4.1C24.8-3.8 21.6-7 13.8-6.6C6-6.2-10-2.4-16.7-1.6C-23.3-0.7-23-1.5-26.1-1.5C-29.2-1.5-32.2-1.6-35.3-1.7C-38.3-1.7-41.3-1.8-44.2-1.9C-47.1-1.9-50-1.9-52.8-1.9C-55.7-1.8-58.5-1.7-61.2-1.5C-64-1.3-66.7-1-69.3-0.6C-71.9-0.2-74.7 0.3-76.9 1C-79.1 1.6-80.8 2.3-82.4 3.1C-83.9 3.9-85.2 4.8-86.2 5.8C-87.3 6.7-88.1 7.7-88.7 8.6C-89.3 9.5-89.8 10.5-90.1 11.3C-90.4 12.2-90.5 13-90.5 13.7C-90.6 14.4-90.5 14.9-90.3 15.5C-90.2 16-90 16.5-89.5 17C-89.1 17.4-88.7 18-87.7 18.3C-86.8 18.7-84.9 19-83.8 19.1C-82.6 19.3-81.6 19.2-80.8 19C-79.9 18.9-79.2 18.7-78.6 18.4C-78.1 18.2-77.6 17.9-77.3 17.6C-76.9 17.3-76.6 17-76.4 16.7C-76.2 16.4-76.1 16.1-76 15.8C-75.9 15.6-75.8 15.3-75.9 15C-75.9 14.8-75.9 14.5-76.1 14.2C-76.3 13.9-76.4 13.6-77 13.3C-77.7 13-79 13.4-80 12.4C-81.1 11.3-83.7 8.4-83.4 7C-83 5.5-79.6 4-78 3.6C-76.3 3.2-74.9 3.9-73.4 4.5C-71.9 5.1-70.2 6-69 7.1C-67.8 8.2-66.7 9.7-66.1 11.2C-65.4 12.7-65 14.4-64.9 16C-64.9 17.6-65.1 19.4-65.7 21C-66.2 22.5-67.1 24.1-68.1 25.5C-69.2 26.9-70.6 28.2-72.2 29.3C-73.8 30.3-75.6 31.2-77.6 31.8C-79.6 32.4-81.8 32.8-84.2 32.9C-86.6 32.9-89.6 32.6-92.1 31.9C-94.6 31.1-97.1 29.9-99.1 28.3C-101.1 26.7-102.8 24.6-104 22.4C-105.3 20.3-106 17.7-106.4 15.2C-106.8 12.8-106.7 10.1-106.2 7.6C-105.7 5.1-104.8 2.5-103.6 0.2C-102.4-2.2-100.7-4.6-98.8-6.7C-96.8-8.8-94.5-10.9-91.8-12.6C-89.2-14.3-86.2-15.8-83.1-17C-80-18.2-76.4-19-73.2-19.8C-70-20.6-66.8-21.1-63.6-21.6C-60.4-22.1-57.3-22.4-54.1-22.7C-51-23-47.9-23.2-44.8-23.4C-41.8-23.7-38.7-23.8-35.7-24C-32.8-24.2-29.8-24.3-26.9-24.6C-24.1-24.8-17.5-23-18.5-25.4C-19.5-27.8-27.5-36.4-33-38.7C-38.5-40.9-44.9-38.7-51.4-38.9C-58-39.1-64.7-39.2-72.1-39.7C-79.5-40.2-87.2-40.8-95.6-42.1C-103.9-43.3-117.5-45.6-122.4-47C-127.3-48.4-125.1-49.4-125-50.4C-124.9-51.4-126.7-52.8-121.6-53C-116.6-53.1-103.1-51.4-94.8-51.3C-86.6-51.2-79.2-51.7-72.2-52.3C-65.2-53-58.8-54-52.6-55.1C-46.3-56.1-40.3-55.4-34.7-58.6C-29.1-61.9-19.9-72.1-18.8-74.6C-17.7-77.2-24.9-74.2-28.1-74C-31.2-73.7-34.3-73.4-37.5-73.1C-40.7-72.8-43.9-72.4-47.1-72.2C-50.3-72-53.6-71.7-56.8-71.7C-60.1-71.6-63.4-71.6-66.7-71.8C-70-72-73.3-72.3-76.7-73C-80-73.6-83.6-74.4-86.8-75.6C-89.9-76.7-93-78.2-95.6-79.9C-98.2-81.6-100.5-83.6-102.4-85.6C-104.3-87.7-106-90-107.2-92.4C-108.4-94.7-109.3-97.3-109.8-99.7C-110.2-102.2-110.3-104.8-110-107.2C-109.7-109.6-108.9-112.1-107.7-114.3C-106.5-116.4-104.8-118.5-102.9-120C-100.9-121.6-98.5-122.8-96-123.6C-93.6-124.3-90.6-124.6-88.2-124.6C-85.8-124.6-83.6-124.1-81.6-123.6C-79.7-123-77.9-122.1-76.3-121.1C-74.7-120.1-73.4-118.8-72.3-117.4C-71.2-116-70.3-114.5-69.8-112.9C-69.3-111.3-69-109.6-69.1-108C-69.1-106.4-69.5-104.7-70.2-103.2C-70.8-101.7-71.8-100.3-73.1-99.2C-74.3-98.1-75.9-97.1-77.4-96.5C-78.9-95.9-80.3-95.2-82-95.6C-83.6-96-87-97.5-87.4-99C-87.7-100.4-85.1-103.3-84-104.4C-83-105.4-81.7-104.9-81-105.2C-80.4-105.5-80.2-105.9-80-106.2C-79.8-106.5-79.8-106.7-79.8-107C-79.7-107.3-79.8-107.5-79.9-107.8C-80-108.1-80.1-108.4-80.3-108.7C-80.5-109.1-80.8-109.4-81.1-109.7C-81.5-110-81.9-110.3-82.5-110.6C-83.1-110.9-83.9-111.1-84.7-111.3C-85.6-111.4-86.6-111.5-87.8-111.4C-89-111.3-90.8-111-91.8-110.6C-92.8-110.2-93.3-109.7-93.8-109.2C-94.2-108.7-94.5-108.2-94.7-107.7C-94.9-107.1-95-106.4-94.9-105.7C-94.9-105-94.8-104.1-94.5-103.2C-94.2-102.3-93.8-101.3-93.1-100.4C-92.5-99.4-91.6-98.3-90.6-97.4C-89.5-96.4-88.2-95.5-86.7-94.7C-85.1-93.8-83.3-93-81.2-92.4C-79.1-91.8-76.4-91.4-73.8-91.1C-71.3-90.8-68.7-90.7-66-90.7C-63.4-90.7-60.6-90.9-57.8-91.1C-55-91.4-52.2-91.8-49.2-92.2C-46.2-92.6-43.2-93.1-40.1-93.6C-37-94.1-33.9-94.7-30.6-95.2C-27.3-95.7-28-96.3-20.6-96.7C-13.2-97 5.3-96.9 13.8-97.4Z', { giua: 26, x: 14, y: -62, to: 1.9 }, () => [
      { lop: 'than', thu: 0, goc: [-20, -50], ve: vach('M-16-78C-34-78-52-70-72-73M-12-46C-34-46-56-40-82-43M-14-19C-32-16-50-19-66-15', DOM, 4) },
      { lop: 'mat', theo: 0.4, thu: 1, goc: [44, -28], ve: `<g>${cham(0, 0, 17, '#cfe4ee')}</g><g>${E(0, 0, 4.5, 6.5, '#6f9fb8')}</g>`, song: (g, t) => { const [a, b] = g.children, l = CANH.风.lay(t), w = CANH.风.thoi(t); a.setAttribute('transform', `translate(44 -28) scale(${f((0.7 + 0.75 * l) * 100) / 100})`); a.style.opacity = f(kep(0.15 + l) * 10) / 10; b.setAttribute('transform', `translate(64 -40) scale(${f(Math.max(0.01, 0.3 * l + w) * 100) / 100})`) } },
    ], { mau: { mau: '#f0f8fb' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    风: {
      lon: 2.75, dat: 452, D: 10.2,
      vai: { gio: { ai: 'ngongio', x: 372 }, cay: { ai: 'caytaotron', x: 752, y: 908, rieng: 1, lon: 0.98 }, muc: { ai: 'mucngam', x: 200, y: 944, rieng: 1, lon: 0.76 }, mu: { ai: 'muphot', x: 0, y: 0, rieng: 1, lon: 0.42 } },
      dien: ['0.9 gio nhin phai', '1.35 muc nhin phai', '2.15 cay mat ngu 4', '2.45 muc giatminh', '2.6 muc nhin mu', '4.6 gio mat vui 0.9', '6.75 gio nhin cay', '6.9 cay nhin len', '7.35 cay nhin muc', '7.4 cay mat vui 1.6', '7.5 muc nhin cay', '7.8 gio mat vui 1.2', '8.1 muc mat vui 1'],
      lay: (t) => len(t, 1, 0.65) * (1 - 0.45 * len(t, 1.8, 0.2)) * (1 - len(t, 6.2, 0.4)), thoi: (t) => len(t, 1.75, 0.15) * (1 - len(t, 6.15, 0.3)),
      /** Cây ngả theo gió, hết gió thì bật lại. */
      nga(t) { const w = len(t, 1.85, 0.5) * (1 - len(t, 6.2, 0.28)); return w * (9 + 2 * S(t * 7.3) + 1.4 * S(t * 11.7)) - (t > 6.4 ? 6 * Math.exp(-(t - 6.4) * 2.6) * S((t - 6.4) * 8) : 0) },
      X: (t) => 200 + 300 * (0.7 * kep((t - 2.75) / 2.1) + 0.3 * muot((t - 2.75) / 2.1)),
      sua(the, ta, vai) {
        const g = the.gio, c = the.cay, m = the.muc, u = the.mu, l = this.lay(ta), w = this.thoi(ta), z = (a) => Math.min(nay((ta - a) / 0.42), nay((this.D - 0.2 - ta) / 0.35)), k = giu(ta, 0.8, 9.8, 0.4)
        g.dat = 0; g.nhinRot = 0; g.dx += (3 * S(ta * 1.3) - 7 * l + 9 * w) * k; g.dy += 3 * S(ta * 1.9) * k; g.q += -0.07 * l * (1 - w) + 0.04 * w + 0.008 * S(ta * 24) * w; g.rot += -5 * len(ta, 1, 0.6) * (1 - len(ta, 1.75, 0.2)) + 4 * w
        c.hien = z(0.4); c.dat = 0; c.nhinRot = 0; c.rot = this.nga(ta); m.hien = z(0.5); m.dat = 0.5; u.dat = 0; u.nhinRot = 0; u.hien = z(0.6)
        const Q = vai.muc.m, X = this.X(ta), di = giu(ta, 2.75, 4.9, 0.12), q = (X - 200) / Q.s; Q.x = X; diBo(m, q, di, 40); m.dx -= q; m.rot += 6 * w * (1 - di * 0.5); if (ta > 2.5 && ta < 6.6) { m.gx = 0.7; m.gy = -0.8 }
        // Với theo mũ: chạy thì chìa tay, tới nơi nhảy lên chụp hụt.
        const voi = giu(ta, 2.6, 6.1, 0.25); m.tay.P = phaTay(m.tay.P, { c: [52, -100 + 4 * S(ta * 9)], k: 0.5, dai: 70 }, voi); m.tay.T = phaTay(m.tay.T, { c: [-38, -84], k: 0.8, dai: 56 }, voi * di); for (const a of [4.98, 5.5]) { const s = (ta - a) / 0.46; if (s > 0 && s < 1) { m.dy -= 34 * S(s * PI); m.bong = S(s * PI) } m.q += 0.12 * xung(ta, a - 0.12, a + 0.04) }
        // Mũ: đội trên đầu, bay vòng vèo, rồi rơi đúng ngọn cây.
        const D0 = Q.raSan(m, [0, -92]), N = vai.cay.m.raSan(c, [4, -NHAN_VAT.caytaotron.cao * 124 + 6]), M1 = vai.mu.m, P = [D0, [310, 590], [470, 660], [590, 580], [716, 440], [850, 256], N], T = [2.05, 2.7, 3.5, 4.4, 5.3, 6.1, 6.75]
        if (ta < T[0]) { [M1.x, M1.y] = D0; u.rot = m.rot + m.nhinRot } else if (ta >= T[6]) { [M1.x, M1.y] = N; u.rot = c.rot - 4; u.q += 0.16 * xung(ta, 6.75, 7) }
        else { let i = 0; while (ta >= T[i + 1]) i++; const s = (ta - T[i]) / (T[i + 1] - T[i]), a = P[Math.max(0, i - 1)], b = P[i], d = P[i + 1], e = P[Math.min(6, i + 2)], v = (j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * s + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * s * s + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * s * s * s); M1.x = v(0); M1.y = v(1); u.xoay = 716 * muot((ta - 2.05) / 4.7) }
        u.mat = ta > 2.05 && ta < 6.6 ? 'tron' : ta > 7 && ta < 9 ? 'vui' : null
      },
      dung(x) {
        khongVien(x.vai.gio); const nen = troi(x.sau, NGAY), dat = daiDat(x.sau, 'M-60 892C160 862 380 908 600 886S900 868 1084 896V1100H-60Z', CO), gio = DAI_GIO.map((d) => el(x.sau, 'path', { d, pathLength: 100, fill: 'none', stroke: M.trang, 'stroke-width': 11, 'stroke-linecap': 'round' })), la = Array.from({ length: 14 }, (_, i) => el(x.truoc, 'path', { d: 'M-17 0C-10-12 8-13 18-2C8 9-8 11-17 0Z', fill: ['#5b8a4c', '#7fa866', '#dda033'][i % 3] })), C1 = x.vai.cay.m
        return (ta, the, { hien }) => {
          const h = kep(hien); nen(h); dat(hien)
          gio.forEach((e, i) => { const a = 1.8 + i * 0.13, d = 1.15 + (i % 3) * 0.13, n = Math.floor((ta - a) / d), u = (ta - a) / d - n, on = ta > a && a + n * d < 5.7; e.style.display = on ? '' : 'none'; if (on) { const l = 48, dau = u * (100 + l); e.setAttribute('stroke-dasharray', `${f(Math.max(0.1, Math.min(dau, 100) - Math.max(0, dau - l)))} 300`); e.setAttribute('stroke-dashoffset', f(-Math.max(0, dau - l))) } })
          // Lá rứt khỏi tán, xoay tít rồi bay khỏi khung bên phải.
          la.forEach((e, i) => { const a = 2.15 + i * 0.29, u = (ta - a) / 1.5; e.style.display = u > 0 && u < 1 ? '' : 'none'; if (u <= 0 || u >= 1) return; const [X, Y] = C1.raSan(the.cay, [-36 + ((i * 37) % 78), -70 - ((i * 23) % 56)]); e.setAttribute('transform', `translate(${f(X + 460 * u * (0.4 + 0.6 * u))} ${f(Y + 70 * S(u * 5 + i) + 60 * u)}) rotate(${f(i * 50 + ta * 420)}) scale(${f(1.55 * kep(u / 0.1) * 100) / 100})`) })
        }
      },
    },
  })

  /* ================= 雷: tiếng sấm trong mây đen ================= */
  const DEN = '#454c59', TIA_SET = ['M694 380L588 640L682 628L616 900L812 574L716 586L796 380Z', 'M730 380L638 616L724 606L660 900L842 560L752 572L818 380Z']
  NHAN_VAT.mayden = { ...may('Đám mây đen', DEN, '#373d49', { mon: [{ lop: 'mat', theo: 1, thu: 0, goc: [0, -47], ve: miMat(-1, DEN, 24, -47) }] }), mat: { x: 24, y: -47, to: 3.5 } }
  Object.assign(CANH, {
    雷: {
      lon: 3.7, dat: 474, D: 9, SET: [2.3, 5.1], vai: { may: { ai: 'mayden', x: 512 }, muc: { ai: 'mucngam', x: 268, y: 936, rieng: 1, lon: 0.66 } },
      dien: ['0.9 muc nhin len', '1 may nhin muc', '2.3 muc giatminh', '4.2 muc nhin may', '4.45 muc nhin ta', '5.1 muc giatminh', '7.5 muc nhin may', '7.4 may nhin ta', '8.1 muc nhin ta'],
      /** Độ rung của cả khung: tắt dần trong nửa giây. */
      rung(t) { for (const a of this.SET) { const u = t - a; if (u > 0 && u < 0.6) return [14 * Math.exp(-u * 6) * S(u * 58), 11 * Math.exp(-u * 6) * C(u * 47)] } return [0, 0] },
      sua(the, ta, vai) {
        const p = the.may, m = the.muc, [rx, ry] = this.rung(ta), Q = vai.muc.m, k = muot(ta / 0.8) * muot((this.D - ta) / 0.7); p.dat = 0; p.nhinRot = 0; p.gy = tron(p.gy, 0.9, giu(ta, 1, 7.4, 0.3)); p.gx *= 0.8
        // Mây hít hơi, phồng lên, rồi "đoàng".
        for (const a of this.SET) { p.q += ta < a ? -0.1 * len(ta, a - 0.75, 0.6) : (0.17 * C((ta - a) * 18) - 0.27 * (1 - len(ta, a, 0.1))) * Math.exp(-(ta - a) * 7); p.dy += 5 * xung(ta, a, a + 0.35); if (ta < a) p.rot += 0.7 * S(ta * 48) * len(ta, a - 0.75, 0.6) }
        p.dx += rx / 3.7 + 2 * S(ta * 1.1) * k; p.dy += ry / 3.7; m.dx += rx / Q.s; m.dy += ry / Q.s; m.hien = Math.min(nay((ta - 0.45) / 0.4), nay((this.D - 0.2 - ta) / 0.35)); m.dat = 0.7
        const bit = nay((ta - 2.34) / 0.16) * (1 - muot((ta - 4.05) / 0.4)) + (ta > 5.1 ? nay((ta - 5.14) / 0.14) * (1 - muot((ta - 7.3) / 0.5)) : 0); for (const s of ['T', 'P']) m.tay[s] = phaTay(m.tay[s], { c: [phia(s) * 28, -76], k: 1.25, dai: 62, tr: 1 }, bit)
        m.q += 0.1 * kep(bit); if ((ta > 2.62 && ta < 3.95) || (ta > 5.42 && ta < 7)) { m.mat = 'ngu'; m.nham = 0; m.dx += 0.7 * S(ta * 52) } else if ((ta > 2.3 && ta < 2.62) || (ta > 5.1 && ta < 5.42)) m.mat = 'tron'
      },
      dung(x) {
        khongVien(x.vai.may); const nen = troi(x.sau, '#8a98a5'), g = el(x.sau, 'g'), dat = daiDat(g, 'M-60 884C160 856 400 900 620 880S900 862 1084 890V1100H-60Z', '#66786a'), cat = maId('set'), hop1 = el(el(x.sau, 'clipPath', { id: cat }), 'rect', { x: -60, y: 0, width: 1144, height: 1024 }), am = el(x.sau, 'g')
        // Hai tia chớp, mỗi tia đánh một chỗ.
        const set = TIA_SET.map((d) => { const e = el(g, 'g', { 'clip-path': `url(#${cat})` }); e.innerHTML = mien(d, TIA, `stroke="${TIA}" stroke-width="26" stroke-linejoin="round"`) + mien(d, NANG, `stroke="${NANG}" stroke-width="8" stroke-linejoin="round"`); return e })
        return (ta, the, { hien }) => {
          const h = kep(hien), [rx, ry] = this.rung(ta); let s = 0, d = '', cao = 1024; this.SET.forEach((a, i) => { const u = ta - a, o = u > 0 && u < 0.7 ? 1 - len(u, 0.42, 0.26) : 0; set[i].style.display = o > 0 ? '' : 'none'; set[i].style.opacity = f(o * 10) / 10; if (o > 0) { cao = 380 + 560 * kep(u / 0.08); s = o * 0.35 }
            // Tiếng sấm: ba vòng âm lan ra hai bên mây.
            for (let j = 0; j < 3; j++) { const v = (u - 0.06 - j * 0.15) / 0.75; if (v > 0 && v < 1) for (const b of [-1, 1]) { const X = 512 + b * (372 + 110 * v), r = 60 + 70 * v; d += vach(`M${f(X)} ${f(290 - r)}Q${f(X + b * r * 0.6)} 290 ${f(X)} ${f(290 + r)}`, '#e4eaee', 10, `opacity="${f(S(v * PI))}"`) } } })
          hop1.setAttribute('height', f(cao)); nen(h, pha('#8a98a5', '#aab5bd', s)); dat(hien); g.setAttribute('transform', `translate(${f(rx)} ${f(ry)})`); am.innerHTML = d
        }
      },
    },
  })

  /* ================= 景: khung ngắm mở ra cả phong cảnh ================= */
  const HOA_CANH = [[60, 948, 1.15, '#d4607f'], [150, 984, 1.35, M.trang], [238, 946, 1, '#8a4a7c'], [300, 1002, 1.2, NANG], [742, 1004, 1.2, '#d4607f'], [806, 950, 1.05, M.trang], [884, 990, 1.35, NANG], [970, 946, 1.1, '#8a4a7c']]
  Object.assign(CANH, {
    景: {
      lon: 3.05, dat: 1000, D: 11, vai: { muc: { ai: 'mucngam', x: 512 } },
      dien: ['0.85 muc nhin len', '5.3 muc mat tron 2.6', '7.95 muc nhin ta', '8 muc mat vui 1.5', '8.05 muc nhun'],
      /** Khung ngắm: [tâm x, tâm y, nửa rộng, nửa cao, đã mở ra cả sân tới đâu]. Ngắm giữa, lia trái, lia phải, rồi mở toang. */
      khung(t) { const m = nay((t - 1.15) / 0.35) * (1 - len(t, 10.35, 0.35)), r = (0.5 * kep((t - 5.05) / 1.1) + 0.5 * muot((t - 5.05) / 1.1)) * (1 - len(t, 9.7, 0.7)); return [512 - 150 * len(t, 2.2, 0.6) + 300 * len(t, 3.3, 0.8) - 150 * len(t, 4.5, 0.4), tron(452, 512, r), tron(196, 560, r) * m, tron(152, 560, r) * m, r] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, [X, Y, w, h, r] = this.khung(ta), k = kep(nay((ta - 0.85) / 0.35) * (1 - len(ta, 5.02, 0.45)) + len(ta, 9.65, 0.4) * (1 - len(ta, 10.3, 0.3))); p.dx += ((X - 512) / m.s) * 0.45 * (1 - r); if (ta > 0.9 && ta < 7.9) { p.gx = ((X - 512) / 190) * (1 - r); p.gy = -1; p.nhinRot = 0 }
        for (const s of ['T', 'P']) p.tay[s] = phaTay(p.tay[s], { c: m.vaoRieng(p, [X + phia(s) * (Math.max(60, w) + 8), Y + Math.max(40, h) + 6]), k: 0.35, dai: 60 }, k); this.k = k
      },
      dung(x) {
        const id = maId('canh'), o = el(el(x.sau, 'clipPath', { id }), 'rect', { rx: 14 }), g = el(x.sau, 'g', { 'clip-path': `url(#${id})` }), vien = el(x.sau, 'rect', { rx: 14, fill: 'none', stroke: M.trang, 'stroke-width': 12 }), tay = el(x.truoc, 'g'), mat = el(x.truoc, 'g'), Q = x.vai.muc.m
        g.innerHTML = '<g transform="translate(0 -46)">' + mien('M-60-20H1084V700H-60Z', '#e58f7c') + mien('M-60 190C160 150 330 214 540 180S880 150 1084 196V700H-60Z', '#f3ac7c') + mien('M-60 340C140 312 360 366 560 336S900 312 1084 350V700H-60Z', '#f9cd8d')
          + cham(512, 424, 138, '#fbdf9f') + cham(512, 424, 100, NANG) + dam(190, 250, 0.95, '#fbd9bd') + dam(836, 170, 0.75, '#fbd9bd')
          + mien('M-60 640V500C20 430 70 372 140 366C210 372 250 470 340 520C400 550 440 560 512 566C590 560 640 520 700 452C750 396 800 344 862 340C930 346 1000 440 1084 480V640Z', '#a07d9c') + mien('M-60 640V560C40 500 90 470 150 474C240 490 280 560 400 590H640C740 560 800 490 884 470C960 470 1020 530 1084 546V640Z', '#75709a') + '</g>'
          + mien('M-60 552H1084V900H-60Z', '#6f9dbd') + '<g class="nuoc"></g>' + mien('M-60 776C100 744 240 800 400 812S660 812 780 792S960 744 1084 768V1100H-60Z', '#86a868') + mien('M-60 880C140 846 330 900 520 892S880 850 1084 880V1100H-60Z', '#6d9253')
        const nuoc = g.querySelector('.nuoc'), hoa = HOA_CANH.map(([, , , m]) => { const q = el(g, 'g'); q.innerHTML = vach('M0 0Q-3-30 0-62', '#4c7a41', 7) + mien('M0-14C10-34 28-38 40-34C34-16 18-8 0-14Z', '#4c7a41') + Array.from({ length: 6 }, (_, i) => `<ellipse cx="0" cy="-88" rx="12.500" ry="19" fill="${m}" transform="rotate(${i * 60} 0 -70)"/>`).join('') + cham(0, -70, 12, m === NANG ? '#a8703c' : '#dda033'); return q })
        return (ta, the) => {
          const [X, Y, w, h, r] = this.khung(ta), co = w > 2; g.style.display = co ? '' : 'none'; vien.style.display = co && r < 0.97 ? '' : 'none'; for (const e of [o, vien]) { e.setAttribute('x', f(X - w)); e.setAttribute('y', f(Y - h)); e.setAttribute('width', f(Math.max(0, w * 2))); e.setAttribute('height', f(Math.max(0, h * 2))) }
          if (co) { nuoc.innerHTML = vach([[572, 104], [592, 84], [612, 96], [636, 78], [660, 88], [686, 60], [712, 68], [738, 40]].map(([y, l], i) => { const k = l * (1 + 0.16 * S(ta * 2.4 + i * 1.9)), a = 10 * S(ta * 1.6 + i * 1.3); return `M${f(512 - k + a)} ${y}H${f(512 + k + a)}` }).join(''), '#f9cd8d', 11) + vach([[150, 616, 60], [250, 690, 46], [812, 606, 54], [890, 680, 60]].map(([a, y, l], i) => `M${f(a + 12 * S(ta * 1.1 + i * 2))} ${y}h${l}`).join(''), '#a9cfe0', 7); HOA_CANH.forEach(([a, b, s], i) => hoa[i].setAttribute('transform', `translate(${a} ${b}) rotate(${f(5 * S(ta * 1.7 + i * 0.9))}) scale(${f(s * (0.4 + 0.6 * nay((ta - 5.5 - Math.abs(a - 512) * 0.0007) / 0.5)) * 100) / 100})`)) }
          // Hai bàn tay chữ L ôm hai góc khung.
          tay.style.display = this.k > 0.5 ? '' : 'none'; if (this.k > 0.5) tay.innerHTML = [-1, 1].map((s) => { const d = `M${f(X + s * (w - 58))} ${f(Y + h + 10)}H${f(X + s * (w + 9))}V${f(Y + h - 58)}`; return vach(d, GIAY, 30) + vach(d, M.muc, 21) }).join('')
          // Mắt long lanh.
          let d = ''; const l = giu(ta, 5.5, 7.85, 0.25); if (l > 0) for (const s of [-1, 1]) { const [a, b] = Q.raSan(the.muc, [s * 13 + the.muc.gx * 6.8 + 7, -53 + the.muc.gy * 6.4 - 8]); d += sao(a, b, 21 * l * (0.75 + 0.25 * S(ta * 8 + s)), '#fbe3a0') } mat.innerHTML = d
        }
      },
    },
  })

  /* ================= 灾: nước lũ và xuồng cứu hộ ================= */
  const LU = (t) => 1080 - 330 * muot((t - 0.3) / 2.3) + 40 * muot((t - 7.9) / 1.6)
  const matNuoc = (y, a, q, buoc, pha1 = 0) => { let d = 'M-20 1044'; for (let X = -20; X <= 1050; X += 26) d += `L${X} ${f(y + a * S(((X + q) / buoc) * 2 * PI + pha1))}`; return d + 'L1050 1044Z' }
  Object.assign(NHAN_VAT, {
    xuongcuuho: vat('Xuồng cứu hộ', 168, 56, outline([[-80, -46, 0.8], [-66, -50], [-30, -42], [30, -42], [62, -54], [84, -56, 0.8], [86, -42, 0.8], [66, -10], [48, 0], [0, 1], [-60, 0], [-80, -12], [-86, -32]]), { to: 0 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -20], ve: vach('M-90-28Q0-18 88-36', M.trang, 6) }, { lop: 'than', thu: 1, goc: [0, -20], ve: [-52, -18, 16, 48].map((X) => cham(X, X > 40 ? -29 : -24.500, 5, '#b85a22')).join('') },
    ], { mau: { mau: '#e07a35' } }),
  })
  DO_THEM.aophao = () => [{ lop: 'ao', thu: 0, goc: [0, -20], ve: mien('M-60-45H60V-12Q0-5-60-12Z', '#f0a030') + vach('M0-46V-8', M.trang, 4) + vach('M-16-46V-8M16-46V-8', '#c97a1c', 3) + vach('M-60-24Q0-16 60-24', M.trang, 4.5) }]
  Object.assign(CANH, {
    灾: {
      lon: 2.35, dat: 984, D: 11,
      vai: { nha: { ai: 'ngoinha', x: 650 }, cuu: { ai: 'mucngam', x: 0, y: 0, rieng: 1, lon: 0.68, them: ['aophao'] }, muc: { ai: 'mucngam', x: 640, y: 300, rieng: 1, lon: 0.72, them: ['khantay T 0.9'] }, xuong: { ai: 'xuongcuuho', x: 0, y: 0, rieng: 1, lon: 1.06 } },
      dien: ['0.9 nha nhin xuong', '1.6 nha mat tron 0.6', '1.9 nha nhin len', '2.6 nha nhin xuong', '3.1 muc nhin trai', '3.3 nha nhin trai', '4.9 cuu nhin phai', '6.75 muc nhin trai', '6.8 muc mat vui 0.9', '6.8 cuu mat vui 0.9', '6.9 nha mat vui 1.7', '7.9 muc nhin phai', '8.8 nha mat vui 1.1'],
      /** Chỗ chiếc xuồng. */
      X: (t) => -240 + 484 * (1 - (1 - kep((t - 2.7) / 2.3)) ** 2.2) - 560 * kep((t - 7.8) / 2.4) ** 1.9,
      sua(the, ta, vai) {
        const n = the.nha, c = the.cuu, m = the.muc, u = the.xuong, X = this.X(ta), T = vai.xuong.m; nin(vai.nha.m, n, ta, this.D); n.dat = 0; n.nhinRot = 0; n.gx *= 0.8
        n.rot += 0.35 * S(ta * 23) * giu(ta, 1.2, 6.5, 0.5); n.q += 0.05 * xung(ta, 6.75, 7.2) - 0.035 * xung(ta, 7.15, 8)
        const co = ta > 2.6 && ta < 10.4 ? 1 : 0; T.x = X; T.y = LU(ta) + 40 + 5 * S(ta * 2.1) + 12 * xung(ta, 6.55, 7); u.hien = co; u.dat = 0; u.nhinRot = 0; u.rot = 2.2 * S(ta * 2.1 + 1) - 3 * giu(ta, 2.7, 4.2, 0.3) + 3.5 * xung(ta, 6.6, 7.1)
        const ngoi = (p, q, k) => { const [a, b] = T.raSan(u, k); q.x = a; q.y = b; p.dat = 0; p.rot += u.rot * 0.7; p.nhinRot *= 0.5 }; ngoi(c, vai.cuu.m, [-40, -36]); c.hien = co
        c.tay.P = phaTay(c.tay.P, { c: [50 + 6 * S(ta * 8), -96], k: 0.9, dai: 64 }, giu(ta, 3.1, 5, 0.3)); c.tay.P = phaTay(c.tay.P, { c: [60, -62], k: 0.5, dai: 60 }, giu(ta, 5.3, 6.7, 0.25))
        // Mực đứng trên nóc vẫy khăn, xuồng tới thì nhảy một vòng cung xuống.
        const v = (ta - 5.75) / 0.85, Q = vai.muc.m, N = vai.nha.m.raSan(n, [-3, -291]); m.hien = v < 1 ? nay((ta - 0.45) / 0.4) : co; m.dat = 0
        if (v < 1) { const [a, b] = T.raSan(u, [36, -36]), w = kep(v); Q.x = tron(N[0], a, w); Q.y = tron(N[1], b, w * w) - 250 * w * (1 - w); m.rot += -14 * S(w * PI); m.bong = S(w * PI) } else ngoi(m, Q, [36, -36]); m.q += 0.13 * xung(ta, 5.5, 5.76) + 0.12 * xung(ta, 6.6, 6.85)
        m.tay.T = phaTay(m.tay.T, { c: [-42 + 17 * S(ta * 7), -104 + 5 * C(ta * 14)], k: 0.9, dai: 72, tre: -5 * S(ta * 7 - 0.9) }, giu(ta, 1.05, 5.5, 0.25) + giu(ta, 7.9, 10.3, 0.3))
      },
      dung(x) {
        const nen = troi(x.sau, '#b9c7ce'), may1 = el(x.sau, 'g'), sau1 = el(x.sau, 'path', { fill: '#7fb3d0' }), g = el(x.truoc, 'g'), n1 = el(g, 'path', { fill: M.lam }), n2 = el(g, 'path', { fill: '#477ba3' }), bot = el(g, 'g'); khongVien(x.vai.nha)
        return (ta, the, { hien }) => {
          const h = kep(hien), y = LU(ta) + 300 * (1 - h); nen(h); may1.innerHTML = h < 0.01 ? '' : dam(214 + 8 * ta, 214, 1.05 * h, '#93a1aa') + dam(900 - 5 * ta, 150, 0.8 * h, '#a3b0b8')
          sau1.setAttribute('d', matNuoc(y - 14, 8, ta * 70, 250)); n1.setAttribute('d', matNuoc(y + 22, 11, ta * 110, 320, 1.3)); n2.setAttribute('d', matNuoc(y + 112, 12, ta * 140, 380, 3)); const X = this.X(ta), toi = giu(ta, 2.8, 4.8, 0.3), v = Math.max(toi, giu(ta, 7.9, 10.2, 0.3)), b = toi > 0 ? -1 : 1
          // Bọt nước quanh tường nhà, và vệt nước sau đuôi xuồng.
          bot.innerHTML = `<g opacity="${f(h)}">${vach([[498, 40], [386, 28], [810, 34]].map(([a, l], i) => `M${f(a + 8 * S(ta * 1.8 + i))} ${f(y + 24 + 6 * S(ta * 1.8 + i * 2))}h${l}`).join(''), M.trang, 8)}${v > 0.05 ? vach(`M${f(X + b * 190)} ${f(y + 40)}h${f(b * 70 * v)}M${f(X + b * 170)} ${f(y + 62)}h${f(b * 100 * v)}`, M.trang, 8) : ''}</g>`
        }
      },
    },
  })
}
