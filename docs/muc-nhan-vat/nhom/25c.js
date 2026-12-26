/* 25c: 晴阴乱齐静闹快慢急贵危险. Xem giao-viec-10.md.
   Ba cặp dùng chung khung cảnh: 晴 阴 (canhPhoi), 乱 齐 (canhPhong), 快 慢 (conDuong). */
{
  const { goc, sao, dam, diBo } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, datChan } = DO_CANH.tien
  const NGAY = '#a9d0e4', CO = '#a5bd8f', CO_XA = '#b9cba3', CO_DAM = '#5d7a4c', GO = '#a8703c', GO_DAM = '#7d4f28', DA = '#8f9592', DA_DAM = '#6f7674'
  const so16 = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), pha = (a, b, u) => { const A = so16(a), B = so16(b); return '#' + A.map((v, i) => Math.round(tron(v, B[i], kep(u))).toString(16).padStart(2, '0')).join('') }
  const khongVien = (...v) => { for (const q of v) for (const m of [q.m, ...q.chuoi.map((c) => c.m)]) { m.gVien.style.display = 'none'; m.bong.style.fill = '#1d1a16' } }
  /** Bóng dưới chân nhạt trên nền màu, gọi trong sua(). */
  const nhat = (the, k = 0.13) => { for (const t in the) the[t].dat *= k }
  /** Mảng phủ kín khung, và dải đất dâng lên từ đáy khung. */
  const troi = (cha, mau) => { const e = el(cha, 'path', { d: 'M-60-60H1084V1084H-60Z', fill: mau }); return (h) => { e.style.opacity = f(kep(h) * 100) / 100 } }
  const daiDat = (cha, d, mau) => { const e = el(cha, 'path', { d, fill: mau }); return (h) => e.setAttribute('transform', `translate(0 ${f(500 * (1 - h))})`) }
  /** Nhóm trống nằm ngay sau lưng một vai, trước mọi vai khai trước nó. */
  const sauLung = (v) => { const g = el(null, 'g'); v.m.g.before(g); return g }
  const dat = (s, x, y, g = 0, k = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(k * 100) / 100})">${s}</g>`
  /** Bung ra ở giây a, thu lại trước khi hết màn D. */
  const bung = (ta, D, a = 0.3, d = 0.4) => Math.min(nay((ta - a) / d), nay((D - 0.15 - ta) / 0.3))

  /* ================= Quần áo treo dây: gốc ở giữa mép trên, dài khoảng 120 ================= */
  const AO_TREO = {
    ao: mien(goc([[-34, 0, 4], [-15, -1, 3], [0, 9, 10], [15, -1, 3], [34, 0, 4], [61, 27, 5], [45, 47, 5], [35, 37, 3], [36, 118, 5], [-35, 119, 5], [-34, 37, 3], [-45, 47, 5], [-61, 28, 5]]), M.trang) + vach('M-34 66H35M-34 82H35', M.lam, 7, 'style="stroke-linecap:butt"') + vach('M-15 0Q0 18 15 0', '#d9d2c0', 3.4),
    quan: mien(goc([[-35, 0, 3], [35, 0, 3], [41, 124, 5], [9, 125, 5], [0, 52, 6], [-9, 125, 5], [-42, 124, 5]]), M.cham) + mien('M-35.500 0H35.500L36 13H-36Z', M.chamDam) + vach('M-38 111L-12 112M12 112L38 111', '#7fa3c7', 4),
    vay: mien(goc([[-25, 0, 3], [-13, 0, 3], [0, 13, 8], [13, 0, 3], [25, 0, 3], [23, 40, 6], [51, 116, 8], [0, 123, 24], [-51, 116, 8], [-23, 40, 6]]), M.hong) + vach('M-23 41Q0 47 23 41', '#fbe3e6', 5) + [[-26, 98], [0, 82], [24, 100], [0, 108]].map(([x, y]) => cham(x, y, 4.4, '#f3b3bf')).join(''),
    tat: mien(goc([[-13, 0, 3], [13, 0, 3], [12, 46, 8], [35, 58, 9], [32, 76, 9], [-3, 76, 12], [-14, 58, 8]]), M.nghe) + mien('M-13 0H13V13H-13Z', M.trang) + vach('M-12 24H12M-12 36H12', M.trang, 4.600, 'style="stroke-linecap:butt"'),
  }
  const KEP = (x, y) => hop(x - 5, y - 11, x + 5, y + 14, 3, '#d9a35c', 'stroke="#a8703c" stroke-width="1.600"')

  /* ================= 晴 阴: nhà đỏ, cây táo, dây phơi, mặt trời sau mây ================= */
  const DAY = { a: [399, 602], b: [806, 606] }, MON_PHOI = [['ao', 455, 26], ['quan', 547, 27], ['vay', 632, 19]], XP = 748, YP = 972, GIO = [604, 990]
  /** Độ cao của dây tại x: chùng tự nhiên, thêm chỗ trĩu xuống ở xm một khoảng h. */
  const dayY = (x, h = 0, xm = XP) => { const u = (x - DAY.a[0]) / (DAY.b[0] - DAY.a[0]), um = (xm - DAY.a[0]) / (DAY.b[0] - DAY.a[0]); return tron(DAY.a[1], DAY.b[1], u) + 66 * u * (1 - u) + h * (u < um ? u / um : (1 - u) / (1 - um)) }
  const gioMay = (cam) => { const v = '#c98d4e', s = '#8f5a2c'; return cam === 'sau' ? E(0, -66, 74, 13, s) : mien('M-75-66C-72-30-64-6-56 0H56C64-6 72-30 75-66Q0-48-75-66Z', v) + vach('M-69-42Q0-26 69-42M-63-20Q0-6 63-20M-40-56L-32-1M0-54V0M40-56L32-1', s, 3.4) + vach('M-75-66Q0-46 75-66', '#e0ab6c', 7) }
  /** nang: nắng tới đâu theo giờ (1 là mây tan hết). phoi(t, i): món thứ i đang ở trong giỏ (0) hay trên dây (1). */
  const canhPhoi = ({ nang, phoi, treo = () => 0, he = () => 0, quet, ...K }) => ({
    lon: 1, dat: YP, D: 9.6,
    vai: { mt: { ai: 'mattroi', x: 514, y: 341, lon: 2.3 }, may1: { ai: 'dammay', x: 195, y: 250, lon: 1.5 }, may2: { ai: 'dammay', x: 832, y: 246, lon: 1.5 }, nha: { ai: 'nhacuaso', x: 230, y: 800, lon: 1.5 }, cay: { ai: 'caymua', x: 838, y: 815, lon: 2.35 }, muc: { ai: 'mucngam', x: XP, lon: 2.4 } },
    sua(the, ta, vai) {
      const n = nang(ta), D = this.D, w = treo(ta); for (const k of ['nha', 'cay', 'mt', 'may1', 'may2']) { nin(vai[k].m, the[k], ta, D); the[k].nhinRot = 0 } nhat(the)
      for (const k of ['mt', 'may1', 'may2', 'nha', 'cay']) the[k].dat = 0
      // Mây: chụm lại che mặt trời, hoặc giạt ra hai bên.
      const troi1 = S(ta * 0.8) * 9 * muot(ta / 0.8) * muot((D - ta) / 0.8), h = he(ta)
      vai.may1.m.x = tron(440, 195, n) + troi1 - 156 * h; vai.may1.m.y = tron(342, 236, n); the.may1.hien = tron(1.62, 1, n); vai.may2.m.x = tron(716, 832, n) - troi1 + 70 * h; vai.may2.m.y = tron(362, 232, n); the.may2.hien = tron(1.12, 1, n)
      the.mt.hien = tron(0.86, 1, Math.max(n, h)); the.mt.q -= 0.05 * S(ta * 2.4) * n; the.cay.rot += 0.9 * S(ta * 1.6) * n
      // Mực nhảy lên, kẹp hai vây vào dây như một món đồ phơi.
      const p = the.muc, m = vai.muc.m; if (w > 0) { const s = m.s, y = dayY(XP, 34) + 91 * s; p.dy += ((y - YP) / s) * w - 13 * S(kep(w) * PI); p.bong = Math.max(p.bong, w * 0.9); p.dat *= 1 - 0.5 * w; p.rot += 5.5 * S(ta * 1.9) * kep(w); p.dx += 91 * S((5.5 * S(ta * 1.9) * kep(w) * PI) / 180); p.dy += 3 * rung(ta, treo.t + 0.42, 13, 3); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 37, -9 + 2 * S(ta * 1.9 + 1)], k: 0.5 }, w) }
      K.suaThem?.call(this, the, ta, vai)
    },
    dung(x) {
      khongVien(...Object.values(x.vai)); const nen = troi(x.sau, '#b3dcec'), tia = el(x.sau, 'g'), xa = daiDat(sauLung(x.vai.nha), 'M-60 770C120 724 330 732 520 760S880 724 1084 756V1100H-60Z', '#c3d7a3'), gan = daiDat(sauLung(x.vai.nha), 'M-60 806C160 790 400 804 600 796S900 790 1084 804V1100H-60Z', '#a6c585'), day = sauLung(x.vai.muc), truoc = el(x.truoc, 'g'), xam = el(x.truoc, 'path', { fill: '#666c6e' }), giotG = el(x.truoc, 'g')
      DO_CANH.macCay(x.vai.cay.m, () => [['xanh', 1]]); x.vai.mt.m.mon[0].sang = (t) => Math.max(nang(t), 0.7 * he(t)); const dayMay = ['may1', 'may2'].map((k) => [x.vai[k].m, x.vai[k].m.mon[0].g.firstChild])
      return (ta, the, { hien }) => {
        const h = kep(hien), n = nang(ta), w = treo(ta), D = this.D, r = bung(ta, D); nen(h); xa(hien); gan(hien)
        const nm = Math.max(n, 1 - muot(ta / 0.35), 1 - muot((D - ta) / 0.3)); for (const [m, e] of dayMay) { m.g.style.setProperty('--muc', pha('#8b959c', M.trang, nm)); e.setAttribute('fill', pha('#77828a', '#e4eef2', nm)) }
        // Vạt nắng rọi từ mặt trời xuống.
        tia.innerHTML = n < 0.02 ? '' : `<g opacity="${f(0.42 * n * h * 100) / 100}">${[-62, -30, 4, 37, 68].map((g, i) => { const a = g + 3 * S(ta * 0.7 + i), b = 7 + (i % 2) * 3; return mien(`M514 215L${f(514 + 1400 * S(((a - b) * PI) / 180))} ${f(215 + 1400 * C(((a - b) * PI) / 180))}L${f(514 + 1400 * S(((a + b) * PI) / 180))} ${f(215 + 1400 * C(((a + b) * PI) / 180))}Z`, '#fff3c4') }).join('')}</g>`
        const q = quet(ta), [sau1, moc] = q; xam.style.display = moc <= -250 && sau1 || moc >= 1300 && !sau1 ? 'none' : ''; xam.style.opacity = f(0.38 * h * 100) / 100
        xam.setAttribute('d', sau1 ? `M-60-60H${f(moc + 150)}L${f(moc - 150)} 1084H-60Z` : `M${f(moc + 150)}-60H1084V1084H${f(moc - 150)}Z`)
        if (r <= 0.02) { day.innerHTML = truoc.innerHTML = giotG.innerHTML = ''; return }
        const tr = 34 * kep(w) + 26 * rung(ta, (treo.t ?? 99) + 0.4, 13, 3), Y = (X) => dayY(X, tr); let s = '', b = '', P = ''
        for (let i = 0; i <= 24; i++) { const X = tron(DAY.a[0], tron(DAY.a[0], DAY.b[0], i / 24), r); P += `${i ? 'L' : 'M'}${f(X)} ${f(Y(X))}` } s += cham(DAY.a[0], DAY.a[1], 7 * r, GO_DAM) + vach(P, '#f7f0dc', 5)
        const gy = GIO[1], rg = bung(ta, D, 0.35); let trongGio = 0
        MON_PHOI.forEach(([ten, X, k], i) => {
          const u = phoi(ta, i), a0 = phoi.t?.[i] ?? 99; if (u <= 0.001) { trongGio++; return } const lac = u >= 1 ? 4.2 * S(ta * 1.9 - i * 0.7) * (0.35 + 0.65 * n) + 13 * rung(ta, a0 + 0.5, 9, 2.6) : 0, cao = u * (1 - u) * 4
          const xx = tron(GIO[0], X, u), yy = tron(gy - 70, Y(X), u) - 170 * cao, t = dat(AO_TREO[ten], xx, yy, lac + (1 - u) * (i - 1) * 40 + 60 * cao * (i % 2 ? -1 : 1), tron(0.45, 0.96, muot(u * 1.6)) * r)
          if (u >= 1) s += t + KEP(X - k * r, Y(X - k)) + KEP(X + k * r, Y(X + k)); else b += t
        })
        day.innerHTML = s
        // Giỏ mây, còn đồ thì thò lên một nhúm.
        const NHUM = [cham(-34, -74, 24, M.trang), cham(6, -80, 27, M.cham), cham(40, -73, 23, M.hong)]; truoc.innerHTML = (rg > 0.02 ? dat(gioMay('sau') + NHUM.map((e, i) => (phoi(ta, i) <= 0.001 || (phoi.ve && phoi(ta, i) < 0.02) ? e : '')).join('') + gioMay(), GIO[0], gy, 5 * MON_PHOI.reduce((v, _, i) => v + rung(ta, (phoi.t?.[i] ?? 99) + (phoi.ve ? 0.5 : 0), 16, 5), 0), rg) : '') + b
        if (w > 0.6) { const m = x.vai.muc.m; truoc.innerHTML += [-1, 1].map((d) => { const c = m.raSan(the.muc, [d * 25, -92]); return KEP(c[0], c[1]) }).join('') }
        giotG.innerHTML = K.them?.call(this, ta, the, x, r) ?? ''
      }
    },
    ...K.canh,
  })
  const phoiLen = Object.assign((t, i) => muot((t - phoiLen.t[i]) / 0.5), { t: [2.35, 3.05, 3.75] }), phoiXuong = Object.assign((t, i) => 1 - muot((t - phoiXuong.t[i]) / 0.5), { t: [6.05, 5.35, 4.65], ve: 1 }), treoMuc = Object.assign((t) => nay((t - treoMuc.t) / 0.5), { t: 5 })
  Object.assign(CANH, {
    晴: canhPhoi({
      nang: (t) => len(t, 0.55, 1.05), quet: (t) => [0, tron(-250, 1300, len(t, 0.75, 1.15))], phoi: phoiLen, treo: treoMuc,
      suaThem(the, ta) { // mỗi món một lần vung tay
        const p = the.muc; for (const a of phoiLen.t) { const u = xung(ta, a - 0.12, a + 0.62); p.tay.T = phaTay(p.tay.T, { c: [-52, -92], k: 0.9, dai: 62 }, u); p.q += 0.07 * xung(ta, a - 0.3, a) - 0.05 * u; p.rot -= 5 * u } p.q += 0.13 * xung(ta, 4.72, 5.04)
      },
      canh: { dien: ['0.35 muc nhin mt', '0.6 mt mat ngu 0.5', '1.2 mt nhin ta', '1.35 mt mat vui 0.9', '1.4 muc mat vui 0.7', '1.45 nha mat vui 0.6', '0.6 cay nhin len', '1.7 cay nhin ta', '2.2 muc nhin trai', '2.5 mt nhin muc', '3.2 nha nhin phai', '4.55 muc nhin len', '5.45 muc nhin ta', '5.7 muc mat vui 3.6', '5.6 cay nhin trai', '5.65 mt mat tron 0.5', '6.4 mt mat vui 1.2', '6.9 cay mat vui 1', '7.4 nha nhin ta', '7.7 mt nhayP 0.7'.replace('mt nhayP', 'mt mat nhayP'), '8.6 mt nhin ta'] },
    }),
    阴: canhPhoi({
      nang: (t) => 1 - len(t, 0.45, 1.0), quet: (t) => [1, tron(-250, 1300, len(t, 0.6, 1.1))], phoi: phoiXuong, he: (t) => khoang(t, 7.1, 8.1, 0.3),
      suaThem(the, ta, vai) { // chìa tay hứng xem có giọt nào không
        const p = the.muc, u = khoang(ta, 1.95, 4.05, 0.35); p.tay.T = phaTay(p.tay.T, { c: [-68, -80 + 1.5 * S(ta * 3)], k: 0.7, dai: 66 }, u); p.gx = tron(p.gx, -1, khoang(ta, 2.7, 3.75, 0.2)); p.gy = tron(p.gy, -0.1, khoang(ta, 2.7, 3.75, 0.2)); p.rot += 5 * khoang(ta, 3.7, 4.3, 0.2)
        for (const a of phoiXuong.t) { const v = xung(ta, a - 0.15, a + 0.5); p.tay.T = phaTay(p.tay.T, { c: [-54, -88 + 50 * kep((ta - a) / 0.5)], k: 0.9, dai: 62 }, v); p.rot -= 4 * v } the.may2.q -= 0.1 * xung(ta, 7.6, 8.3)
      },
      canh: { dien: ['0.4 mt mat vui 0.4', '0.75 mt nhin may1', '0.85 mt mat tron 0.5', '0.8 muc nhin mt', '1 cay nhin len', '1.2 nha nhin len', '1.7 may1 mat lo 2.4', '1.75 may2 mat lo 2.4', '3.75 muc nhin ta', '3.8 muc mat lo 0.6', '4.5 muc nhin trai', '4.4 cay nhin trai', '5 nha nhin phai', '6.7 muc nhin ta', '7.05 muc nhin mt', '7.1 mt nhin muc', '7.3 mt mat vui 0.6', '7.2 may2 nhin trai', '7.6 may2 mat gian 0.7', '8.4 may2 mat lo 0.9', '8.4 muc nhin ta', '8.5 muc mat lo 0.8'] },
    }),
  })

  /* ================= 乱 齐: một căn phòng, mỗi món một chỗ vứt và một chỗ xếp ================= */
  NHAN_VAT.kebay = vat('Cái kệ trống', 212, 184, goc([[-104, -184, 8], [104, -185, 8], [105, 0, 3], [90, 0, 3], [89, -7, 2], [-89, -7, 2], [-90, 0, 3], [-105, 0, 3]]), { x: 16, y: -169, to: 1.7 }, () => [
    { lop: 'than', thu: 0, goc: [0, -90], ve: hop(-94, -154, 94, -92, 3, '#6b3f22') + hop(-94, -82, 94, -16, 3, '#6b3f22') + vach('M-94-87H94', '#c08a52', 4) }], { mau: { mau: GO } })
  const YK = 744, LK = 2, XK = 740, TREN = YK - 92 * LK, DUOI = YK - 16 * LK, SAO_TREO = [416, 0.92]
  const sachDung = (m, d) => mien(goc([[-18, -106, 4], [18, -106, 4], [18, 0, 3], [-18, 0, 3]]), m) + vach('M-9-88H9M-9-79H9', '#fff6df', 4) + vach('M-17-18H17', d, 5, 'style="stroke-linecap:butt"'), khoi = (m, d, c) => hop(-31, -62, 31, 0, 7, m) + hop(-22, -53, 22, -9, 4, d) + c
  const xe = DO_CANH.xeNho(M.ngoc, 'con', 0)
  /** ve, bua: [x, y, độ] lúc bừa, gon: [x, y, độ] lúc xếp, giua: tâm quay lên cao bao nhiêu, t: lượt bay về. truoc: 1 thì vẽ trước mặt mực. */
  const MAU_SACH = [['#c93a2e', '#9c2b21'], ['#dda033', '#b57f1f'], ['#2f5784', '#23446a'], ['#5b8a4c', '#43693a'], ['#8a4a7c', '#6b3660'], ['#d0703a', '#a4552a']]
  const DO = [
    ...MAU_SACH.map(([m, d], i) => ({ ve: sachDung(m, d), giua: -53, gon: [574 + i * 39, TREN, 0], t: i, bua: [[582, TREN - 6, -28], [716, 846, 82], [690, TREN - 14, 68], [978, 934, -76], [792, 942, 112], [232, 846, -98]][i], roi: [[752, 862, -112], 0, [646, 922, 74]][i], truoc: i === 3 || i === 4 })),
    { ve: khoi(M.lam, '#7fa9c9', cham(0, -31, 11, M.trang)), giua: -31, gon: [580, DUOI, 0], t: 9, bua: [930, 872, 24] }, { ve: khoi(M.nghe, '#ecc169', mien('M0-45L14-20H-14Z', M.trang)), giua: -31, gon: [650, DUOI, 0], t: 10, bua: [716, 984, -17], truoc: 1 }, { ve: khoi(M.hong, '#e58fa3', hop(-10, -41, 10, -21, 2, M.trang)), giua: -31, gon: [720, DUOI, 0], t: 11, bua: [782, 812, 48] },
    { ve: xe, giua: -30, gon: [812, DUOI, 0], t: 12, bua: [70, 862, 172].map((v, i) => (i ? v : 96)) },
    { ve: AO_TREO.ao, giua: 60, gon: [116, SAO_TREO[0], 0], t: 6, bua: [604, 742, -76], moc: 1, k: SAO_TREO[1] }, { ve: AO_TREO.quan, giua: 60, gon: [220, SAO_TREO[0], 0], t: 7, bua: [874, 356, -9], moc: 1, k: SAO_TREO[1] }, { ve: AO_TREO.vay, giua: 60, gon: [318, SAO_TREO[0], 0], t: 8, bua: [246, 414, 31], moc: 1, k: SAO_TREO[1] },
    { ve: AO_TREO.tat, giua: 38, gon: [392, SAO_TREO[0] - 6, 0], t: 13, bua: [668, 176, 28] }, { ve: AO_TREO.tat, giua: 38, gon: [432, SAO_TREO[0] - 6, 0], t: 15, dau: 1, bua: [0, 0, 0] },
  ]
  const GAU = { bua: [908, 800, 118], gon: [872, TREN, 0], t: 14 }, BONG = { bua: [150, 992, 0], gon: [900, DUOI, 0], t: 16 }, XM = 398, YM = 974, LM = 2.85
  const moc = (x, y) => vach(`M${x - 34} ${y + 3}L${x} ${y - 14}L${x + 34} ${y + 3}M${x} ${y - 14}V${y - 26}Q${x + 1} ${y - 36} ${x + 8} ${y - 32}`, '#8f8a80', 4)
  /** ve(ta): món thứ t đã về chỗ tới đâu. */
  const canhPhong = ({ ve, roi = () => 0, cam = () => null, tat = () => 1, leech, ...K }) => ({
    lon: 1, dat: YM, D: 9.4,
    vai: { ke: { ai: 'kebay', x: XK, y: YK, lon: LK }, gau: { ai: 'congau', x: GAU.bua[0], y: GAU.bua[1], lon: 0.9 }, muc: { ai: 'mucngam', x: XM, lon: LM }, bong: { ai: 'quabong', x: BONG.bua[0], y: BONG.bua[1], lon: 1.12 } },
    sua(the, ta, vai) {
      nin(vai.ke.m, the.ke, ta, this.D); nhat(the, 0.16); the.ke.nhinRot = 0; the.ke.rot -= 4.5 * (1 - ve(ta, 0)) - 2 * rung(ta, ve.t(0) + ve.d, 18, 5)
      for (const [k, q, cao] of [['gau', GAU, 190], ['bong', BONG, 260]]) { const u = ve(ta, q.t), p = the[k], m = vai[k].m; m.x = tron(q.bua[0], q.gon[0], u); m.y = tron(q.bua[1], q.gon[1], u) - cao * S(u * PI); p.xoay = q.bua[2] * (1 - u) + (k === 'bong' ? 320 * u : 0); p.nhinRot = 0; if (u > 0.02 && u < 0.98) p.dat = 0; p.q += 0.1 * rung(ta, ve.t(q.t) + ve.d, 20, 7) }
      K.suaThem.call(this, the, ta, vai)
    },
    dung(x) {
      khongVien(...Object.values(x.vai)); const tuong = troi(x.sau, '#dfe3d6'), san = daiDat(x.sau, 'M-60 700H1084V1100H-60Z', '#d6b07c'), chan = daiDat(x.sau, 'M-60 690H1084V704H-60Z', '#f3ead4'), nen = el(x.sau, 'g'), g1 = sauLung(x.vai.muc), g2 = el(x.truoc, 'g')
      return (ta, the, { hien }) => {
        const h = kep(hien), D = this.D, r = bung(ta, D, 0.25); tuong(h); san(hien); chan(hien); if (r <= 0.02) { nen.innerHTML = g1.innerHTML = g2.innerHTML = ''; return }
        // Giá treo và bức tranh trên tường. Tranh lệch, tới lượt thì tự ngay lại.
        const uT = ve(ta, 5.5), gT = 17 * (1 - uT) + 9 * rung(ta, ve.t(5.5) + ve.d, 15, 4), tranh = hop(-86, -66, 86, 66, 6, '#8a5a30') + hop(-73, -53, 73, 53, 3, '#cfe4ea') + mien('M-73 53V20C-40-6-18 20 8 16S50-8 73 14V53Z', CO) + cham(38, -24, 13, '#f2b632')
        const uS = ve(ta, 2.5), tham = mien(goc([[-330, 78, 10], [-292, -78, 10], [292, -78, 10], [330, 78, 10]]), '#7fa39a') + mien('M-316 52L-313 38H313L316 52ZM-300-40L-297-54H297L300-40Z', '#f3ead4') + mien('M-60 0L0-26L60 0L0 26ZM-190 0L-150-17L-110 0L-150 17ZM190 0L150-17L110 0L150 17Z', '#f3ead4') + (uS < 0.5 ? mien('M40 78C80 40 60-30 96-78H124C96-20 116 40 84 78Z', '#6a8f86') : '')
        nen.innerHTML = `<g opacity="${h}">${dat(tham, 470, 896 - 14 * (1 - uS), -8 * (1 - uS), tron(0.92, 1, uS) * r)}</g><g opacity="${h}">${dat(vach('M0-92L0-66', '#8f8a80', 4) + tranh, 740, 214, gT, r)}</g>` + dat(vach('M58 402H456', GO, 11) + vach('M74 402V716M440 402V716M44 720H104M410 720H470', GO, 11), 0, 0) .replace('scale(1)', `scale(1 ${f(1)})`)
        nen.lastChild.style.opacity = h
        let a = '', b = ''; const R = roi(ta), cm = cam(ta, x, the)
        DO.forEach((q, i) => {
          const u = ve(ta, q.t), v = nay((ta - 0.3 - i * 0.022) / 0.34), z = Math.min(v, nay((D - 0.15 - ta) / 0.3)); if (z <= 0.02) return; let [X, Y, g] = q.bua, k = q.k ?? 1, tr = q.truoc
          if (q.roi && R > 0) { X = tron(X, q.roi[0], kep(R * 1.02)); Y = tron(Y, q.roi[1], kep(R) ** 2) - 60 * S(kep(R) * PI); g = tron(g, q.roi[2], kep(R)) }
          if (cm && i === 1) { [X, Y, g] = cm; tr = 1 } if (q.dau) { const m = x.vai.muc.m, c = m.raSan(the.muc, [7, -121]), p = the.muc; X = c[0]; Y = c[1] + 12; g = 172 + p.rot + 5 * S(ta * 2); tr = 1; k = 1.18 }
          const cao = S(kep(u) * PI), gx = tron(X, q.gon[0], u), gy = tron(Y, q.gon[1], u) - 150 * cao, gg = tron(g, q.gon[2], u) + 40 * cao * (i % 2 ? 1 : -1) + (u >= 1 && q.moc ? 7 * rung(ta, ve.t(q.t) + ve.d, 12, 3) : 0) + (leech && i === 5 ? leech(ta) : 0), nayLen = u >= 1 ? 1 + 0.07 * rung(ta, ve.t(q.t) + ve.d, 22, 8) : 1
          // Quay quanh giữa món đồ chứ không quanh đáy, trừ khi đã đứng vào chỗ.
          const tam = q.giua * (1 - u) * (q.dau ? 0 : 1), s = `<g transform="translate(${f(gx)} ${f(gy + tam * 0)}) rotate(${f(gg)}) scale(${f(k * z * 100) / 100} ${f(k * z * nayLen * 100) / 100})">${q.ve}</g>`
          if (q.moc && u >= 0.98) a += moc(q.gon[0], q.gon[1]); if (tr && u < 0.5) b += s; else a += s
        })
        g1.innerHTML = a; g2.innerHTML = b + (K.them?.call(this, ta, the, x, r) ?? '')
      }
    },
    ...K.canh,
  })
  const veCho = Object.assign((ta, t) => muot((ta - veCho.t(t)) / 0.34), { t: (t) => 1.02 + t * 0.17, d: 0.32 }), dungYen = Object.assign(() => 0, { t: () => 99, d: 0 })
  const VO = 0.86
  /** Dọn cuốn sách vàng lên kệ, đắc ý một nhịp, rồi nó trượt ra kéo theo cả lũ: [x, y, độ] của cuốn sách. */
  const K_CAM = (ta) => {
        if (ta < 3.0) return null; const u = len(ta, 3.0, 0.5), v = len(ta, 3.65, 0.55), r = kep((ta - 5.25) / 0.5); let X = tron(716, 560, u), Y = tron(846, 800, u) - 60 * S(u * PI), g = tron(82, 8, u); X = tron(X, 632, v); Y = tron(Y, TREN, v) - 60 * S(v * PI); g = tron(g, 12, v)
        if (r > 0) { X = tron(X, 630, r); Y = tron(TREN, 969, r * r) - 50 * S(r * PI); g = tron(12, 96, r) } return [X, Y, g]
      }
  Object.assign(CANH, {
    乱: canhPhong({
      ve: dungYen,
      cam: K_CAM,
      roi: (ta) => kep((ta - 5.15) / 0.5),
      suaThem(the, ta, vai) {
        const p = the.muc, gai = khoang(ta, 1.0, 2.6, 0.3) + khoang(ta, 6.7, 9.1, 0.3), X = tron(XM, 486, len(ta, 2.45, 0.5)); datChan(vai, the, 'muc', X, YM, X - XM, khoang(ta, 2.45, 2.95, 0.1)); p.tay.T = phaTay(p.tay.T, { c: [-33 + 3 * S(ta * 17), -101 + 4 * S(ta * 17)], k: 1.35, dai: 78, tr: 1 }, gai)
        const [bx, by, bg] = K_CAM(Math.min(ta, 5)) ?? [716, 846, 82], gb = (bg * PI) / 180; tayToi(vai, the, 'muc', 'P', [bx + 34 * S(gb), by - 34 * C(gb)], khoang(ta, 2.7, 4.5, 0.25), { k: 0.7 })
        the.ke.rot += 1.6 * rung(ta, 4.95, 26, 3); p.dy -= 9 * xung(ta, 5.62, 5.95); p.q += 0.16 * khoang(ta, 6.4, 9.2, 0.4)
      },
      them: (ta) => [[690, 870, 5.62], [690, 940, 5.7], [680, 978, 5.72]].map(([X, Y, a]) => DO_CANH.bui(X, Y, (ta - a) / 0.6, 1.1, 0, '#efe2c6')).join(''),
      canh: { dien: ['0.9 muc nhin trai', '1.5 muc nhin phai', '2.1 muc nhin xuong', '2.6 muc nhin phai', '1.2 ke mat buon 3.2', '4.3 muc nhin ta', '4.45 muc mat vui 0.75', '4.4 ke mat tron 0.6', '5.2 ke mat hoang 0.9', '5.35 muc nhin phai', '5.6 muc mat hoang 0.9', '6.55 muc nhin ta', '6.6 muc mat xoay 2.2', '6.3 ke mat buon 2.8', '1.6 bong nhin muc', '5.7 bong mat tron 0.6', '6.8 bong nhin ta'] },
    }),
    齐: canhPhong({
      ve: veCho,
      // Cuốn cuối hàng còn nghiêng một chút, mực búng cho ngay.
      leech: (ta) => 9 * khoang(ta, 2.1, 5.02, 0.12) + 5 * rung(ta, 5.0, 22, 7),
      suaThem(the, ta, vai) {
        const p = the.muc, dangR = 1 - muot((ta - VO + 0.18) / 0.12), vo = Math.min(muot((ta - 0.42) / 0.22), muot((1.5 - ta) / 0.3)), k = dangR; for (const t of ['T', 'P']) { const s = phia(t); p.tay[t] = phaTay(p.tay[t], { c: [s * tron(4, 50, k), tron(-34, -52, k)], k: 1.1, dai: 60, tr: 1 }, vo) } p.q += 0.06 * xung(ta, 0.5, 0.86) - 0.09 * xung(ta, 0.86, 1.15)
        // Đứng nghiêm, gật theo từng món vào chỗ.
        const nhip = khoang(ta, 1.6, 3.7, 0.2); p.q += 0.02 * S((ta - 1.0) * (2 * PI / 0.17)) * nhip
        tayToi(vai, the, 'muc', 'P', [tron(560, 742, len(ta, 4.55, 0.35)), tron(620, 474, len(ta, 4.55, 0.35))], khoang(ta, 4.4, 5.35, 0.22), { k: 0.35, chi: 1 }); p.dx += 26 * khoang(ta, 4.35, 5.6, 0.3); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], THE_TAY.hong(phia(t)), khoang(ta, 5.9, 8.9, 0.3))
      },
      them(ta, the, x, r) {
        let s = ''; const V = (ta - VO) / 0.35; if (V > 0 && V < 1) { const m = x.vai.muc.m, c = m.raSan(the.muc, [0, -34]); s += [-150, -115, -65, -30].map((a) => { const g = (a * PI) / 180, q = 74 + 60 * V; return vach(`M${f(c[0] + C(g) * q)} ${f(c[1] + S(g) * q)}L${f(c[0] + C(g) * (q + 34 * (1 - V)))} ${f(c[1] + S(g) * (q + 34 * (1 - V)))}`, M.trang, 9) }).join('') }
        // Đường kẻ chấm lướt qua: mọi gáy sách, mọi gấu áo bằng chằn chặn.
        for (const [y, x0, x1, a] of [[TREN - 114, 548, 796, 5.45], [534, 74, 366, 5.7]]) { const u = len(ta, a, 0.5), k = 1 - len(ta, a + 1.5, 0.35); if (u > 0 && k > 0) s += `<g opacity="${f(k * 100) / 100}">${vach(`M${x0} ${y}H${f(tron(x0, x1, u))}`, M.trang, 7, 'stroke-dasharray="1 15"')}</g>` }
        return s + [[820, 356, 0], [540, 366, 0.25], [84, 372, 0.45], [452, 378, 0.65]].map(([X, Y, d]) => sao(X, Y, 25 * xung(ta, 5.6 + d, 6.5 + d) + 20 * xung(ta, 7.2 + d, 8 + d), M.trang)).join('')
      },
      canh: { dien: ['0.4 muc nhin ta', '1 muc nhin phai', '1.05 ke mat tron 0.8', '1.1 gau mat tron 1', '2.1 muc nhin trai', '2.7 muc nhin phai', '4 muc nhin ta', '4.3 muc nhin phai', '5.5 muc nhin ta', '5.95 muc mat vui 1.7', '5.6 ke mat vui 1.8', '5.2 gau nhin ta', '6 gau mat vui 1.4', '6.1 bong mat vui 1.4', '7.9 muc nhin phai', '8.5 muc nhin ta'] },
    }),
  })

  /* ================= 快 慢: con đường đất và hàng cây tròn ================= */
  NHAN_VAT.ocsen = vat('Ốc sên', 124, 80, outline([[-66, 0, 0.6], [-52, -9], [-45, -28], [-38, -58], [-12, -78], [17, -69], [29, -46], [33, -30, 0.6], [38, -47], [48, -53], [60, -45], [61, -22], [54, -4, 0.8], [40, 1], [0, 1]]), { giua: 49, y: -75, x: 9.5, to: 1.15 }, () => [
    { lop: 'mat', duoiMat: 1, thu: 1, goc: [49, -46], theo: 0.9, ve: vach('M45-46Q40-58 39.500-72M53-46Q59-58 58.800-73', '#dcb877', 5) + cham(39.500, -75, 7.6, M.trang) + cham(58.800, -75.600, 7.6, M.trang) },
    { lop: 'than', thu: 0, goc: [-8, -38], ve: cham(-9, -41, 35.500, '#b9683d') + vach('M-9-41C-6-47-17-50-20-41C-22-29-3-25 5-36C12-51-6-66-22-60C-39-52-40-30-26-18', '#8a4526', 5.6) }], { mau: { mau: '#dcb877' }, mauMat: M.muc })
  const YD = 858, cayTron = (m, m2) => mien('M-15 0L-10-96H10L15 0Z', GO_DAM) + cham(0, -160, 82, m) + cham(-46, -122, 52, m) + cham(48, -124, 50, m) + cham(-22, -186, 34, m2) + cham(36, -148, 26, m2)
  const CAY = [cayTron('#6d9c58', '#86b36d'), cayTron('#5d8f55', '#76a76a')]
  /** Đường đất: cam là quãng đường máy quay đã đi, v từ 0 tới 1 là tốc độ (cây ngả theo gió). */
  const conDuong = (x) => {
    const nen = troi(x.sau, '#bfe0ec'), xa = el(x.sau, 'g'), co = daiDat(x.sau, 'M-60 676H1084V1100H-60Z', CO), cay = el(x.sau, 'g'), duong = daiDat(x.sau, 'M-60 756H1084V976H-60Z', '#dfc79a'), le = daiDat(x.sau, 'M-60 750H1084V762H-60ZM-60 970H1084V982H-60Z', '#c7a874'), vet = el(x.sau, 'g')
    return (hien, cam, v = 0) => {
      const h = kep(hien), v1 = (a, n) => ((a % n) + n) % n; nen(h); co(hien); duong(hien); le(hien)
      const px = v1(cam * 0.2, 700); xa.innerHTML = `<g opacity="${h}">${[0, 1, 2].map((i) => mien(`M${f(i * 700 - px - 120)} 700C${f(i * 700 - px)} 560 ${f(i * 700 - px + 190)} 540 ${f(i * 700 - px + 300)} 640S${f(i * 700 - px + 520)} 590 ${f(i * 700 - px + 640)} 700Z`, CO_XA)).join('')}${dam(1100 - v1(cam * 0.1238 + 880, 1300), 170, 0.95)}${dam(1100 - v1(cam * 0.1238 + 330, 1300), 110, 0.7)}</g>`
      const n = 1500; cay.innerHTML = h < 0.02 ? '' : [176, 530, 866, 1250].map((X, i) => { const a = 1230 - v1(cam + 1230 - X, n); return a < -190 || a > 1210 ? '' : `<g transform="translate(${f(a)} ${f(752)}) skewX(${f(-15 * v)}) scale(${f((1 + 0.12 * v) * (i % 2 ? 1.5 : 1.36) * 100) / 100} ${f(hien * (i % 2 ? 1.5 : 1.36) * 100) / 100})">${CAY[i % 2]}</g>` }).join('')
      vet.innerHTML = h < 0.9 ? '' : [0, 1, 2, 3, 4, 5].map((i) => { const X = 1180 - v1(cam + i * 230, 1380); return vach(`M${f(X)} 940h${f(74 + 90 * v)}`, '#f6ead0', 12) }).join('')
    }
  }
  const VT = 10500 / 3.85, CH = 1.0, PH = 4.8 // tốc độ, giây bật đi, giây phanh
  const camNhanh = (t) => { const a = kep((t - CH) / 0.5), g = Math.max(0, Math.min(t, PH) - CH - 0.5), p = kep((t - PH) / 0.6); return VT * (0.25 * a * a + g + 0.6 * (p - (p * p) / 2)) }, tocDo = (t) => kep((t - CH) / 0.5) * (1 - kep((t - PH) / 0.6))
  /** Thỏ nhảy từng bước: trả về [độ cao 0…1, lúc nén]. */
  const nhayTho = (t, chu = 0.5) => { const u = (((t / chu) % 1) + 1) % 1; return u < 0.68 ? S((u / 0.68) * PI) : 0 }
  Object.assign(CANH, {
    快: {
      lon: 1, dat: YD, D: 9.6, vai: { tho: { ai: 'contho', x: 640, y: YD - 22, lon: 2.8, them: ['mieng -47:1.15 1.12 ha 2.3 0 6.7 leluoi'] }, muc: { ai: 'mucngam', x: 262, lon: 3.6 } },
      dien: ['0.3 muc nhin phai', '0.35 tho nhin phai', '1.15 tho mat hoang 1.3', '1.3 muc mat gian 1.5', '2.95 muc mat vui 1.2', '4.7 muc mat tron 0.5', '5.6 muc nhin trai', '6.3 muc nhin ta', '6.75 muc nhin tho', '6.7 tho mat chat 1.1', '7.8 tho mat xx 1.5', '7.9 muc nhin ta', '8 muc mat vui 1.1'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.tho, v = tocDo(ta), a = nay((ta - CH) / 0.55), chay = khoang(ta, CH, PH + 0.1, 0.12); nhat(the, 0.16)
        let X = tron(262, 560, a) + 14 * S(ta * 2.3) * chay; X = tron(X, 640, len(ta, PH, 0.6)); vai.muc.m.x = X
        // Lấy đà: ngả ra sau, chân cào đất; bật đi: người đổ về trước, chân quay tít.
        const da = xung(ta, 0.5, CH + 0.06), ph = xung(ta, PH - 0.03, PH + 0.95); p.dx -= 13 * da; p.rot += -9 * da + 15 * chay * kep((ta - CH) / 0.2) - 27 * ph; p.q += 0.09 * da - 0.05 * chay + 0.08 * rung(ta, PH + 0.6, 17, 5); p.dy -= 2.4 * Math.abs(S(ta * 30)) * chay
        if (chay > 0.02 || da > 0.4) { const w = -ta * 34, k = Math.max(chay, da * 0.8); p.chan = (i, c) => { const g = w + i * 2.5; return [c[0] + (C(g) * 15) * k, c[1] + (S(g) * 9 - 8) * k] } } else if (ph > 0) p.chan = (i, c) => [c[0] + 17 * ph, c[1]]
        for (const t of ['T', 'P']) { const s = phia(t); p.tay[t] = phaTay(p.tay[t], { c: [-56 + 7 * S(ta * 24 + s), -52 - 12 * s + 4 * S(ta * 27 + s * 2)], k: 0.5 * -s, dai: 50 }, chay); p.tay[t] = phaTay(p.tay[t], { c: [s * 58, -74], k: 0.8, dai: 60 }, ph); if (t === 'P') p.tay[t] = phaTay(p.tay[t], THE_TAY.hong(1), khoang(ta, 5.9, 9, 0.3)) }
        if (ta > 5.75 && ta < 6.75) p.chan = (i, c) => (i > 2 ? [c[0] + 2, c[1] - 7 * Math.max(0, S(ta * 16))] : c) // nhịp chân chờ bạn
        // Thỏ: đang nhảy tung tăng thì bị bỏ lại; một lúc lâu sau mới hồng hộc chạy tới, nằm bẹp.
        let xt = 560 + 130 * ta - camNhanh(ta); if (ta > 4) xt = tron(-170, 292, kep((ta - 6.2) / 1.5)); vai.tho.m.x = xt; q.hien = xt < -165 ? 0 : 1; const n = ta < 4 ? nhayTho(ta, 0.52) * (ta < 0.5 ? muot(ta / 0.5) : 1) : nhayTho(ta - 6.2, 0.375) * (ta < 7.7 ? 1 : 0), nga = muot((ta - 7.72) / 0.22)
        q.dy -= 24 * n; q.bong = n; q.rot += (ta < 4 ? 6 : 8) * n - 16 * khoang(ta, CH + 0.12, 2.2, 0.15); q.q += 0.36 * nga + 0.03 * S(ta * 13) * nga; q.nhinRot *= 0.4
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const ve = conDuong(x), gio = el(x.sau, 'g'), sau = sauLung(x.vai.muc), tr = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const v = tocDo(ta), cam = camNhanh(ta), X = x.vai.muc.m.x; ve(hien, cam, v); let s = '', b = ''
          if (v > 0.05) for (let i = 0; i < 13; i++) { const L = 150 + ((i * 67) % 5) * 60, u = (ta * (2.1 + (i % 3) * 0.35) + i * 0.618) % 1; s += vach(`M${f(1150 - u * 1700)} ${150 + ((i * 173) % 700)}h${f(L)}`, M.trang, 5 + (i % 3) * 2, `opacity="${f(0.75 * v * 10) / 10}"`) }
          // Ba vệt gió đậm kéo ngay sau lưng mực.
          const z = khoang(ta, CH, PH + 0.45, 0.15); if (z > 0.02) for (const [y, L, w, i] of [[512, 330, 11, 0], [622, 430, 14, 1], [736, 300, 12, 2]]) { const l = L * z * (0.82 + 0.18 * S(ta * 19 + i * 2)), x1 = X - 118 - (i === 1 ? 26 : 0) + 8 * S(ta * 23 + i); s += vach(`M${f(x1)} ${y}h${f(-Math.min(l, x1 - 30))}`, M.trang, w) }
          gio.innerHTML = s
          // Bụi cuộn lại phía sau gót.
          
          // Vượt luôn cả chiếc ô tô đang chạy.
          const o = (ta - 2.55) / 1.5; if (o > 0 && o < 1) b += dat(DO_CANH.xeNho(M.lam, 'con', ta), tron(1240, -240, o), 806 - 3 * Math.abs(S(ta * 25)), 0, 3)
          if (z > 0.02) for (let i = 0; i < 12; i++) { const u = (ta * 1.9 + i / 12) % 1; b += cham(f(X - 70 - 460 * u), f(YD - 14 - (24 + ((i * 37) % 50)) * S(u * 2) - 6 * S(ta * 9 + i)), f((13 + 34 * u) * z * kep((1 - u) / 0.3)), i % 2 ? '#f3e6c8' : '#e8d3a6') }
          sau.innerHTML = b; let c = ''; for (const [a, h1] of [[0, -1], [0.1, -1]]) c += DO_CANH.bui(150 + 120 * a, YD, (ta - CH - a) / 0.8, 2, h1, '#f0dfba')
          // Phanh kít: bụi hất về trước, hai vệt trượt trên đường.
          c += DO_CANH.bui(X + 60, YD, (ta - PH - 0.1) / 0.75, 2.2, 1, '#f0dfba') + DO_CANH.bui(X + 40, YD + 4, (ta - PH - 0.3) / 0.75, 1.5, 1, '#f3e6c8'); const p = ta - PH; if (p > 0.05) { const x1 = X - 20, x0 = x1 - (camNhanh(Math.min(ta, PH + 0.6)) - camNhanh(PH + 0.12)) * 0.42; if (x0 < x1) sau.innerHTML += `<g opacity="${f(0.5 * (1 - len(ta, 7.6, 0.8)) * 100) / 100}">${vach(`M${f(Math.max(30, x0))} ${YD + 2}H${f(x1)}M${f(Math.max(60, x0 + 40))} ${YD - 16}H${f(x1 - 10)}`, '#a98a5a', 9)}</g>` }
          // Mồ hôi thỏ.
          if (ta > 6.6 && ta < 9.3) { const m = x.vai.tho.m; for (let i = 0; i < 4; i++) { const u = (ta * 1.7 + i * 0.27) % 1, d = i % 2 ? 1 : -1, o = m.raSan(the.tho, [d * (34 + 20 * u), -84 - 20 * u + 44 * u * u]); c += cham(f(o[0]), f(o[1]), f(7 * kep(u / 0.2) * kep((1 - u) / 0.3)), '#7cc0e4') } }
          tr.innerHTML = c
        }
      },
    },
    慢: {
      lon: 1, dat: YD - 6, D: 10.4, vai: { muc: { ai: 'mucngam', x: 440, lon: 3.6 }, oc: { ai: 'ocsen', x: 150, y: 972, lon: 1.8 } },
      dien: ['0.3 muc nhin phai', '0.3 oc nhin phai', '0.9 muc mat lo 2.9', '3.7 oc nhin len', '4.05 muc nhin xuong', '4.1 muc mat tron 0.8', '4.7 muc nhin oc', '4.9 muc mat lo 2', '6.65 oc nhin muc', '6.95 oc mat vui 1.2', '7 muc nhin oc', '7.2 muc mat tron 0.9', '8.3 oc nhin phai', '8.4 muc mat lo 1.7'],
      /** Từng bước một: nhấc chân mất hai giây, run run, rồi mới đặt xuống. Trả về [đã đi, bước này tới đâu 0…1, chân nào]. */
      buoc: (t) => { let d = 0, u = 0, n = 0; for (const [i, a] of [0.85, 5.15].entries()) { const k = kep((t - a) / 3.9); if (k > 0) { u = k < 1 ? k : 0; n = i; d += muot((k - 0.55) / 0.45) } } return [d, u, n] },
      ocX: (t) => 150 + 101 * (Math.min(t, 6.35) + Math.max(0, t - 8.45) * 0.4) + 12 * S(t * 3.4),
      sua(the, ta, vai) {
        nhat(the, 0.16); const p = the.muc, m = vai.muc.m, q = the.oc, [d, u, n] = this.buoc(ta), nhac = S(muot(kep(u / 0.5)) * PI * 0.5) * (1 - muot((u - 0.72) / 0.28)), ra = muot((u - 0.18) / 0.6), run = 0.7 * S(ta * 31) * nhac
        m.x = 440 + 66 * d; p.nhinRot *= 0.5
        // Dáng chạy thật hăng mà chậm như phim quay chậm.
        const dau = n ? [0, 1] : [3, 4], tr = d - n; if (u > 0) p.chan = (i, c) => (dau.includes(i) ? [c[0] + 30 * ra - 22 * tr + run, c[1] - 27 * nhac] : [c[0] - 20 * tr * (1 - muot((u - 0.93) / 0.07)), c[1]])
        p.rot += 7 * nhac - 3 * S(u * PI); p.q += -0.03 * nhac + 0.05 * xung(u, 0.86, 1); const s1 = n ? -1 : 1, g = Math.sin(u * PI) ** 0.7 || 0
        p.tay.P = phaTay(p.tay.P, { c: s1 > 0 ? [56, -70] : [38, -30], k: 1, dai: 56 }, g); p.tay.T = phaTay(p.tay.T, { c: s1 > 0 ? [-52, -34] : [-46, -72], k: 1, dai: 56 }, g)
        const X = this.ocX(ta); vai.oc.m.x = X; q.nhinRot = 0; const bo = khoang(ta, 0.3, 6.35, 0.3) + khoang(ta, 8.45, 10.2, 0.3); q.q += 0.055 * S(ta * 3.4 + 1.2) * bo; q.dy -= 5 * xung(ta, 7, 7.4) + 5 * xung(ta, 7.4, 7.8); q.rot -= 7 * khoang(ta, 6.75, 8.35, 0.25)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const ve = conDuong(x), nhot = el(sauLung(x.vai.muc), 'g')
        return (ta, the, { hien }) => {
          ve(hien, 0, 0); const h = kep(hien), X = x.vai.oc.m.x - 90; let s = ''; if (X > 40) { let d = `M40 973`; for (let a = 60; a < X; a += 20) d += `L${a} ${f(973 + 2.5 * S(a * 0.09))}`; s += vach(d, '#f4f1e2', 11, 'opacity=".85"') }
          nhot.innerHTML = h < 0.9 ? '' : s
        }
      },
    },
  })

  /* ================= 静: em bé ngủ trong nôi, chiếc lá rơi cũng làm mẹ giật mình ================= */
  NHAN_VAT.noitre = vat('Cái nôi', 146, 167, goc([[-66, -80, 8], [25, -80, 4], [25, -106, 12], [10, -136, 10], [-15, -150, 7], [-4, -167, 14], [36, -165, 24], [68, -138, 22], [75, -104, 14], [66, -78, 6], [55, -21, 7], [44, -14, 4], [69, -15, 5], [66, -4, 6], [34, 1, 24], [-34, 1, 24], [-66, -4, 6], [-69, -15, 5], [-44, -14, 4], [-55, -21, 7]]), { giua: -6, x: 15, y: -47, to: 1.45 }, () => [
    { lop: 'than', thu: 0, goc: [40, -100], ve: mien(goc([[25, -78, 3], [25, -106, 12], [10, -136, 10], [-15, -150, 7], [-4, -167, 14], [36, -165, 24], [68, -138, 22], [75, -104, 14], [67, -78, 3]]), M.lam) + vach('M10-137Q30-148 37-164M25-108Q50-118 69-136M26-90Q50-94 74-104', '#7fa9c9', 3.4) },
    { lop: 'than', thu: 1, goc: [0, -76], ve: hop(-70, -84, 70, -71, 6, '#c08a52') + vach('M-59-62L-50-24M59-62L50-24', '#e3dac6', 3) + vach('M-60-8Q0 2 60-8', '#c08a52', 7) }], { mau: { mau: M.trang }, mauMat: M.muc })
  NHAN_VAT.larung = { ...NHAN_VAT.laxanh, ten: 'Chiếc lá rụng', mat: { x: 17, y: -66, to: 2.7 }, mau: { mau: '#7da657' } }
  const CHAM_SAN = 4.75, SAN = 906, chuZ = (x, y, k, o) => `<g opacity="${f(o * 100) / 100}">${vach(`M${f(x)} ${f(y)}h${f(22 * k)}l${f(-22 * k)} ${f(25 * k)}h${f(22 * k)}`, '#7d95a3', f(6.5 * k))}</g>`
  Object.assign(CANH, {
    静: {
      lon: 1, dat: SAN, D: 9.8, vai: { be: { ai: 'embe', x: 704, y: 688, lon: 3.5 }, noi: { ai: 'noitre', x: 758, y: SAN, lon: 3.05 }, me: { x: 232, y: SAN, lon: 3.9, the: { T: 'nghi', P: 'nghi' } }, la: { ai: 'larung', x: 560, y: 935, lon: 0.86, rieng: 1 } },
      dien: ['0.1 noi mat ngu 9.6', '0.1 be mat ngu 4.85', '4.95 be mat motT 1', '5.95 be mat ngu 3.7', '0.4 me nhin be', '0.85 me nhin ta', '0.95 me noi "Suỵt…" 1.1', '6.5 me noi "Suỵt…" 1.1', '2.1 me nhin be', '4.78 me mat hoang 1.35', '6.2 me nhin la', '7.7 me nhin be', '7.75 me mat vui 0.9', '8.7 me nhin ta', '3.2 la mat vui 0.7', '4.8 la mat tron 1.6', '6.4 la nhin me', '7 la mat ngu 2.6'],
      BUOC: [2.15, 2.8, 3.45, 4.1],
      laO: (t) => { const u = kep((t - 2.7) / (CHAM_SAN - 2.7)); return [tron(436, 572, u) + 62 * S(u * 9.4) * (1 - u) ** 0.6, tron(330, 952, u ** 1.25) - 12 * S(u * 18.8) * (1 - u), 34 * C(u * 9.4) * (1 - u) + 12 * u] },
      sua(the, ta, vai) {
        const p = the.me, m = vai.me.m, D = this.D; nhat(the, 0.16); the.be.dat = 0; let q = 0, nh = 0; this.BUOC.forEach((a) => { const u = kep((ta - a) / 0.55); q += muot(u) * 43; nh = Math.max(nh, S(u * PI)) })
        // Rón rén: nhón cao, dừng lại nghe ngóng sau mỗi bước.
        const rr = khoang(ta, 2, 4.85, 0.2), so = khoang(ta, CHAM_SAN + 0.02, 6.1, 0.07); m.x = 233 + q; if (q > 0 && q < 172) p.chan = (i, c) => { const a = ((q / 43 + i * 0.4) % 1) * 2 * PI; return [c[0] + 5 * C(a) * nh, c[1] - 8 * Math.max(0, S(a)) * nh] }
        p.dy -= 5 * rr + 5 * nh + 12 * xung(ta, CHAM_SAN + 0.02, CHAM_SAN + 0.3); p.q += -0.05 * rr + 0.05 * nh - 0.07 * so; p.rot += 4 * rr - 3 * nh + 0.4 * S(ta * 43) * so; p.nhinRot *= 0.5
        for (const t of ['T', 'P']) { const s = phia(t); p.tay[t] = phaTay(p.tay[t], { c: [s * 40 + 8, -58 + 5 * nh * s], k: 1.3, dai: 60 }, rr); p.tay[t] = phaTay(p.tay[t], { c: [s * 58, -72], k: 0.9, dai: 60 }, so) }
        const suyt = Math.max(khoang(ta, 0.75, 2.02, 0.25), khoang(ta, 6.35, 7.7, 0.25)); p.tay.P = phaTay(p.tay.P, { c: [1 + p.gx * 7, -53 + 1.2 * S(ta * 9)], k: 1, dai: 66, tr: 1, chi: 1 }, suyt); p.q += 0.035 * suyt
        const lac = 1.7 * S(ta * 1.5) * muot(ta / 0.8) * muot((D - ta) / 0.8); the.noi.rot += lac; the.noi.nhinRot = 0; the.be.dx += lac * 1.9; the.be.rot += lac; the.be.nhinRot = 0; the.be.q -= 0.025 * S(ta * 2.2) + 0.05 * rung(ta, 4.95, 15, 4)
        const l = the.la, [X, Y, g] = this.laO(ta); vai.la.m.x = X; vai.la.m.y = Y; l.hien = ta > 2.62 ? Math.min(1, nay((D - 0.15 - ta) / 0.3)) : 0; l.dat = ta > CHAM_SAN ? 0.16 : 0; l.nhinRot = 0; l.rot += g; l.q += 0.16 * rung(ta, CHAM_SAN, 14, 5)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const tuong = troi(x.sau, '#cbd8dc'), san = daiDat(x.sau, 'M-60 770H1084V1100H-60Z', '#cdb58c'), chan = daiDat(x.sau, 'M-60 760H1084V774H-60Z', '#f3ead4'), g = el(x.sau, 'g'), tr = el(x.truoc, 'g')
        const laNho = (X, Y, a, k) => dat(mien('M0 0C-14-10-14-32 0-46C14-32 14-10 0 0Z', '#6d9c58'), X, Y, a, k)
        return (ta, the, { hien }) => {
          const h = kep(hien), r = bung(ta, this.D, 0.25); tuong(h); san(hien); chan(hien); if (r <= 0.02) { g.innerHTML = tr.innerHTML = ''; return }
          // Cửa sổ có cành cây; đồ chơi treo nôi đứng im phăng phắc.
          const cs = hop(-128, -134, 128, 134, 6, '#e3f0f3') + `<g>${vach('M128-60C70-66 30-40-20-52M46-56C30-80 14-88-6-96', GO_DAM, 9)}${laNho(-6, -94, -60, 1)}${laNho(20, -86, 10, 1)}${laNho(66, -58, 160, 1.1)}${laNho(92, -62, 20, 1.1)}${ta < 2.66 ? laNho(-18, -52, 196, 1.25) : ''}${laNho(-18, -54, -70, 1.1)}</g>` + vach('M0-134V134M-128 20H128', M.trang, 9) + vach('M-128-134H128V134H-128Z', M.trang, 16) + hop(-146, 134, 146, 152, 5, '#e6dcc4')
          const treo = vach('M0-200V-20M-92 0Q0-40 92 0M-92 0V56M0-20V74M92 0V44', '#a8916b', 4) + sao(-92, 80, 32, '#f2c24c') + mien('M8 74A30 30 0 1 0 22 122A24 24 0 1 1 8 74Z', '#f7e2a4') + dam(92, 74, 0.42)
          g.innerHTML = dat(cs, 408, 236, 0, r) + dat(treo, 752, 190, 0, r); let s = ''
          const ngu = ta < 4.85 ? Math.min(len(ta, 0.6, 0.4), 1 - len(ta, 4.6, 0.2)) : len(ta, 6.7, 0.4) * (1 - len(ta, 9.3, 0.3)); if (ngu > 0) for (let i = 0; i < 3; i++) { const u = (ta * 0.42 + i / 3) % 1; s += chuZ(640 - 60 * u + 8 * S(u * 9), 520 - 130 * u, 0.55 + 0.75 * u, ngu * kep(u / 0.15) * kep((1 - u) / 0.3)) }
          // Lá chạm sàn: một vòng tròn bé xíu lan ra.
          for (const d of [0, 0.16]) { const u = (ta - CHAM_SAN - d) / 0.7; if (u > 0 && u < 1) s = `<ellipse cx="572" cy="954" rx="${f(28 + 62 * u)}" ry="${f(8 + 15 * u)}" fill="none" stroke="${M.trang}" stroke-width="${f(6 * (1 - u))}"/>` + s }
          tr.innerHTML = s
        }
      },
    },
  })

  /* ================= 闹: gõ nồi, đánh trống, la hét; cả khung rung theo nhịp ================= */
  const NHIP = 0.46, IM = [6.1, 7.36]
  /** Các cú đập: đều đều, rồi dồn dập gấp đôi, im một nhịp, rồi đập cú to nhất. */
  const DAP = [...Array.from({ length: 6 }, (_, i) => 0.95 + i * NHIP), ...Array.from({ length: 10 }, (_, i) => 3.72 + (i * NHIP) / 2), 7.42, 7.65, 7.88, 8.11, 8.34, 8.57, 8.8]
  /** Dư âm của cú đập gần nhất: 1 lúc vừa đập, tắt dần. Trả về [mức, thứ tự cú]. */
  const dapLuc = (t) => { let k = 0, n = -1; DAP.forEach((a, i) => { if (t >= a) { k = Math.exp(-(t - a) * 9); n = i } }); return [k, n] }
  /** Tay thứ le giơ dùi: 0 là đang chạm, 1 là giơ cao. */
  const gioDui = (t, le) => { let k = 1; DAP.forEach((a, i) => { if (i % 2 === le) k = Math.min(k, kep(Math.abs(t - a) / 0.17)) }); return muot(k) }
  Object.assign(CANH, {
    闹: {
      lon: 1, dat: 940, D: 9.3, vai: { ong: { x: 512, y: 668, lon: 3.95 }, a: { ai: 'emtrai', x: 186, y: 912, lon: 3.9 }, b: { ai: 'bantrai', x: 512, y: 916, lon: 3.7 }, trong: { ai: 'trongquan', x: 512, y: 977, lon: 1.72 }, c: { ai: 'bangai', x: 818, y: 960, lon: 4.1, them: ['mieng -34:1.45 0.9 hato 6.1 0 7.4 hato 9 0'] } },
      dien: ['0.7 ong mat chat 5.4', '6.1 ong mat motT 0.7', '6.8 ong mat vui 0.6', '7.42 ong mat hoang 0.5', '7.92 ong mat chat 1.2', '1 a mat vui 5', '1.05 b mat vui 5', '0.95 c mat chat 5.1', '1.2 trong mat tron 4.8', '6.15 a nhin ong', '6.2 b nhin len', '6.15 c nhin ong', '6.3 trong nhin len', '7.2 a nhin ta', '7.2 b nhin ta', '7.2 c nhin ta', '7.42 a mat vui 1.5', '7.42 b mat vui 1.5', '7.42 c mat chat 1.5', '7.42 trong mat tron 1.5'],
      sua(the, ta, vai) {
        const [k, n] = dapLuc(ta), nay1 = n >= 0 ? S(kep((ta - DAP[n]) / Math.min(0.4, (DAP[n + 1] ?? 99) - DAP[n])) * PI) : 0, to = n === 16 ? 2.1 : n > 16 ? 1.4 : n > 5 ? 1.2 : 0.9, o = the.ong; nhat(the, 0.16); nin(vai.trong.m, the.trong, ta, this.D)
        // Ông bịt tai, mỗi cú đập lại nhảy dựng lên.
        const bit = Math.max(khoang(ta, 0.6, 6.25, 0.2), khoang(ta, 7.45, 9.05, 0.09)); for (const t of ['T', 'P']) o.tay[t] = phaTay(o.tay[t], { c: [phia(t) * 27, -70 - 1.5 * k], k: 1.75, dai: 78, tr: 1 }, bit)
        o.dy -= 15 * nay1 * to; o.bong = nay1; o.q += 0.07 * k * to + 0.06 * bit + 0.06 * khoang(ta, 6.7, 7.35, 0.2); o.rot += 4 * k * (n % 2 ? 1 : -1); o.nhinRot *= 0.4
        for (const t of ['a', 'b']) { const p = the[t]; p.dy -= 5 * nay1; p.q += 0.06 * k; p.rot += 3 * k * (n % 2 ? 1 : -1); p.nhinRot *= 0.5 } the.trong.q += 0.09 * k * to; the.trong.nhinRot = 0
        const X = { a: 186, b: 512 }, Y = { a: 806, b: 812 }; for (const t of ['a', 'b']) for (const [h, le] of [['T', 0], ['P', 1]]) { const g = gioDui(ta, le) * khoang(ta, 0.5, 9, 0.3), s = phia(h); tayToi(vai, the, t, h, [X[t] + s * (92 + 26 * g), Y[t] - 20 - 120 * g], khoang(ta, 0.35, 9.1, 0.25), { k: 0.8, dai: 50, tr: 1 }) }
        const c = the.c, het = Math.max(khoang(ta, 0.85, 6.1, 0.15), khoang(ta, 7.4, 9, 0.1)); c.q -= 0.09 * het - 0.05 * k; c.dy -= 6 * nay1 * het; c.nhinRot *= 0.4; c.rot += 1.2 * S(ta * 21) * het; for (const t of ['T', 'P']) c.tay[t] = phaTay(c.tay[t], { c: [phia(t) * 58, -82 + 5 * S(ta * 22 + phia(t))], k: 0.9, dai: 62 }, het)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const tuong = troi(x.sau, '#efdcae'), san = daiDat(x.sau, 'M-60 690H1084V1100H-60Z', '#cf9f6a'), chan = daiDat(x.sau, 'M-60 680H1084V695H-60Z', '#fbf2dc'), nen = el(x.sau, 'g'), song = el(x.sau, 'g'), noiG = sauLung(x.vai.trong), tr = el(x.truoc, 'g')
        // Kính của ông nảy theo; mặt trống rung theo nhịp của cảnh này.
        x.vai.ong.m.mon.find((q) => q.lop === 'cam').sang = () => 0; const kg = x.vai.ong.m.mon.find((q) => q.lop === 'mat' && q.thu === 1); kg.dong = (t) => { const [k, n] = dapLuc(t); return ` translate(0 ${f(-11 * k * (n === 16 ? 2 : 1))}) rotate(${f(9 * k * (n % 2 ? 1 : -1))} 0 -63)` }
        const mt = x.vai.trong.m.mon.at(-1); mt.song = (g, t) => { const [k] = dapLuc(t), e = g.lastChild; g.children[1].setAttribute('ry', f(11.2 + 2 * k * S(t * 60))); e.setAttribute('cy', f(-91.5 + 2 * k)); e.setAttribute('rx', f(46 - 26 * k)); e.setAttribute('ry', f(8 - 4.5 * k)); e.style.opacity = f(k * 10) / 10 }
        const lop = [x.sau, x.vai.a.m.g.parentNode, x.truoc].map((c) => { const g = el(null, 'g'); g.append(...c.children); c.append(g); return g })
        const noi = mien(goc([[-78, -92, 5], [78, -92, 5], [73, -10, 20], [50, 0, 14], [-50, 0, 14], [-73, -10, 20]]), '#8d999c') + hop(-104, -76, -72, -56, 8, '#6f7b7f') + hop(72, -76, 104, -56, 8, '#6f7b7f') + E(0, -92, 80, 17, '#b4bfc1') + E(0, -92, 66, 11, '#5c676b') + vach('M-58-62Q-60-32-46-16', '#c6cfd0', 7)
        return (ta, the, { hien }) => {
          const h = kep(hien), r = bung(ta, this.D, 0.25), [k, n] = dapLuc(ta), to = n === 16 ? 2 : n > 5 ? 1.25 : 0.8, m = x.vai; tuong(h); san(hien); chan(hien)
          for (const g of lop) g.setAttribute('transform', k > 0.02 ? `translate(${f(11 * k * to * S(ta * 71))} ${f(9 * k * to * C(ta * 83))}) rotate(${f(0.5 * k * to * S(ta * 59))} 512 512)` : '')
          if (r <= 0.02) { nen.innerHTML = song.innerHTML = noiG.innerHTML = tr.innerHTML = ''; return }
          nen.innerHTML = dat(vach('M0-104L-60-62M0-104L60-62', '#8f8a80', 4) + hop(-84, -66, 84, 66, 6, '#8a5a30') + hop(-70, -52, 70, 52, 3, '#cfe4ea') + mien('M-70 52V26L-26-18L6 14L30-8L70 30V52Z', '#7ea0a0'), 190, 250, 13 * k * to * (n % 2 ? 1 : -1), r)
          // Sóng âm dội từ hai phía về đôi tai ông.
          const on = Math.max(khoang(ta, 0.9, IM[0], 0.12), khoang(ta, 7.42, 9.05, 0.08)), cM = m.c.m.raSan(the.c, [0, -36])
          song.innerHTML = DO_CANH.songAm(cM[0] - 40, cM[1] - 120, ta * 1.35, 2.4 * on, -112, '#e5674f', 3) + DO_CANH.songAm(206, 610, ta * 1.35 + 0.2, 2.3 * on, -58, '#e08a3c', 3)
          const dui = (t, h1, dai1, dau) => { const c = m[t].m.raSan(the[t], the[t].tay[h1].c), s1 = phia(h1), g = gioDui(ta, h1 === 'T' ? 0 : 1), a1 = (tron(38, -34, g) * PI) / 180, ex = c[0] - s1 * dai1 * C(a1), ey = c[1] + dai1 * S(a1); return vach(`M${f(c[0] + s1 * 16 * C(a1))} ${f(c[1] - 16 * S(a1))}L${f(ex)} ${f(ey)}`, '#c08a52', 11) + (dau ? E(ex, ey, 19, 13, '#e3dac6') : cham(f(ex), f(ey), 12, M.trang)) + cham(f(c[0]), f(c[1]), 13, 'var(--muc)') }
          noiG.innerHTML = dat(noi, 186, 984, 5 * k * (n % 2 ? 1 : -1), r * (1 + 0.04 * k))
          let t2 = ''; if (r > 0.9) t2 = dui('a', 'T', 74, 1) + dui('a', 'P', 74, 1) + dui('b', 'T', 72) + dui('b', 'P', 72)
          // Tia bắn ra ở đầu dùi.
          if (n >= 0 && k > 0.12) { const s1 = n % 2 ? 1 : -1; for (const [X, Y] of [[186 + s1 * 60, 890], [512 + s1 * 70, 824]]) for (const g of s1 < 0 ? [-172, -148, -124] : [-8, -32, -56]) { const q = (g * PI) / 180, d = 30 + 60 * (1 - k); t2 += vach(`M${f(X + C(q) * d)} ${f(Y + S(q) * d)}l${f(C(q) * 26 * k * to)} ${f(S(q) * 26 * k * to)}`, '#f2b632', 8) } }
          tr.innerHTML = t2
        }
      },
    },
  })

  /* ================= 急: trước cửa nhà vệ sinh ================= */
  NHAN_VAT.cuawc = vat('Cửa nhà vệ sinh', 128, 206, goc([[-62, -206, 6], [62, -206, 6], [62, -170, 3], [58, -170, 2], [58, -9, 1], [66, -8, 3], [66, 0, 3], [-66, 0, 3], [-66, -8, 3], [-58, -9, 1], [-58, -170, 2], [-62, -170, 3]]), { x: 16, y: -188, to: 1.7 }, () => [
    { lop: 'than', thu: 0, goc: [0, -90], ve: hop(-48, -168, 48, -8, 2, '#f6e3ae') + mien('M-48-40H48V-8H-48Z', '#e3c88a') + mien('M-18-40C-24-62-20-70-14-72H16C22-70 24-60 18-40L12-14H-12Z', M.trang) + hop(-21, -106, 21, -70, 5, M.trang) + vach('M-21-70H21', '#d9d2c0', 3) + hop(-66, -9, 66, 0, 3, '#cdbfa3') }], { mau: { mau: M.trang }, mauMat: M.muc })
  const XCUA = 716, LCUA = 3.25, YCUA = 900, MO = 6.95, VAO = 8.62, GO1 = [2.55, 2.8, 3.05, 5.0, 5.17, 5.34, 5.51, 5.68, 5.85]
  Object.assign(CANH, {
    急: {
      lon: 1, dat: 920, D: 11, vai: { cua: { ai: 'cuawc', x: XCUA, y: YCUA, lon: LCUA }, ga: { ai: 'gacon', x: XCUA, y: YCUA + 6, lon: 1.75, rieng: 1 }, muc: { ai: 'mucngam', x: 276, y: 930, lon: 4.1, them: ['mieng -34:1.5 0.95 rang 3.3 luon 4.9 rang 6.5 0 7.6 ha 8.6 0', 'mohoi 0.9 8.6 ban'] } },
      dien: ['0.5 muc nhin cua', '0.9 muc nhin ta', '1 muc mat hoang 1.5', '2.5 muc nhin phai', '3.3 muc nhin ta', '3.35 muc mat chat 1.5', '4.9 muc nhin phai', '4.95 muc mat long 1.4', '6.4 muc mat chat 0.55', '7 muc mat tron 0.6', '7.6 muc nhin ga', '7.65 muc mat hoang 0.95', '1.2 cua nhin muc', '2.55 cua mat tron 0.9', '3.6 cua nhin ta', '5 cua mat chat 1.05', '6.2 cua nhin muc', '7.1 cua nhin xuong', '7.6 ga nhin ta', '7.75 ga mat vui 0.7', '9.35 cua nhin ta', '9.5 cua mat vui 1.2'],
      /** Nhịp nhảy nhanh dần: số nhịp đã nhảy tới giây t. */
      nhip: (t) => { const u = Math.max(0, t - 0.75); return 1.5 * u + 0.21 * u * u },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nhat(the, 0.16); nin(vai.cua.m, the.cua, ta, D); the.cua.nhinRot = 0
        const nhay = khoang(ta, 0.75, VAO - 0.9, 0.2), n = this.nhip(ta), u = n % 1, ben = Math.floor(n) % 2 ? 1 : -1, len1 = S(u * PI), go = GO1.reduce((s, a) => Math.max(s, xung(ta, a - 0.09, a + 0.09)), 0), goK = Math.max(khoang(ta, 2.35, 3.25, 0.18), khoang(ta, 4.8, 6.05, 0.18))
        p.dy -= 11 * len1 * nhay; p.bong = 0.7 * len1 * nhay; p.q += (0.07 * (1 - len1) + 0.05) * nhay; p.rot += ben * 5 * len1 * nhay; p.nhinRot *= 0.5
        // Hai chân khép chặt, tay ôm bụng.
        p.chan = (i, c) => [tron(c[0], c[0] * 0.55 + ben * 2.5 * S(u * PI), nhay), c[1] - (i % 2 === (ben > 0 ? 1 : 0) ? 8 * len1 * nhay : 0)]
        const om = khoang(ta, 0.7, VAO - 0.1, 0.25); p.tay.T = phaTay(p.tay.T, { c: [5, -19], k: 1.25, dai: 58, tr: 1 }, om); p.tay.P = phaTay(p.tay.P, { c: [-4, -13], k: 1.25, dai: 58, tr: 1 }, om * (1 - goK))
        m.x = 276 + 60 * goK; if (goK > 0) tayToi(vai, the, 'muc', 'P', [tron(500, 576, go), 560], goK, { k: 0.5, dai: 60 }); the.cua.dx += 1.5 * go; the.cua.rot += 0.5 * go
        // Cửa mở, gà con thong thả đi ra; mực phóng vào như tên bắn.
        const v = kep((ta - VAO) / 0.34), da = xung(ta, VAO - 0.36, VAO + 0.02); p.q += 0.1 * da; p.dx -= 6 * da; p.rot -= 7 * da; if (v > 0) { m.x = tron(276, XCUA, v * v); m.y = tron(930, YCUA - 20, v); p.hien = tron(1, 0.68, v); p.rot += 16 * S(v * PI); p.dat *= 1 - v } else m.y = 930
        const g = the.ga, e = kep((ta - MO - 0.35) / 1.75), dd = khoang(ta, MO + 0.35, MO + 2.1, 0.1); vai.ga.m.x = tron(XCUA, 936, muot(e * 1.25)); vai.ga.m.y = tron(YCUA - 26, 992, kep(e * 2)); g.hien = ta > MO + 0.12 ? Math.min(1, nay((D - 0.2 - ta) / 0.3)) : 0; g.rot += 7 * S(ta * 13) * dd; g.dy -= 5 * Math.abs(S(ta * 13)) * dd; g.nhinRot = 0; g.q += 0.09 * rung(ta, 9.02, 16, 4)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const tuong = troi(x.sau, '#d3e4e1'), gach = el(x.sau, 'g'), san = daiDat(x.sau, 'M-60 846H1084V1100H-60Z', '#a9bfb9'), chan = daiDat(x.sau, 'M-60 836H1084V850H-60Z', '#f4f1e2'), g1 = sauLung(x.vai.ga), g2 = el(x.truoc, 'g'), tr = el(x.truoc, 'g')
        gach.innerHTML = vach([150, 290, 430, 570, 710].map((y) => `M-20 ${y}H1044`).join('') + [80, 250, 420, 590, 760, 930].map((X) => `M${X} 150V840`).join(''), '#c2d7d3', 5)
        return (ta, the, { hien }) => {
          const h = kep(hien), r = bung(ta, this.D, 0.25); tuong(h); gach.style.opacity = h; san(hien); chan(hien); if (r <= 0.02) { g1.innerHTML = g2.innerHTML = tr.innerHTML = ''; return }
          const mo = Math.min(nay((ta - MO) / 0.4), 1 - muot((ta - VAO - 0.3) / 0.13)), p = the.cua, m = x.vai.cua.m, go = GO1.reduce((s, a) => Math.max(s, xung(ta, a, a + 0.18)), 0)
          // Cánh cửa, bản lề bên phải: mở ra phía người xem.
          const w = C(mo * 1.95), X = (u) => 48 - 96 * u * w, k = (u, y) => -88 + (y + 88) * (1 + 0.1 * u * S(mo * 1.95)), q = (u, y) => `${f(X(u))} ${f(k(u, y))}`, o = (a, b, y0, y1) => `M${q(a, y0)}L${q(b, y0)}L${q(b, y1)}L${q(a, y1)}Z`, num = q(0.9, -84).split(' ')
          // Biển đỏ "Có người", lật sang xanh "Trống", rồi lại đỏ.
          const bien = nay(kep((ta - MO + 0.25) / 0.2)) * (1 - muot((ta - VAO - 0.5) / 0.2)), lat = Math.abs(C(kep(ta < 8 ? (ta - MO + 0.3) / 0.25 : (ta - VAO - 0.45) / 0.25) * PI)), nhap = 1 + 0.09 * S(((ta - 1.1) / 0.9) * 2 * PI) * khoang(ta, 1.1, 2.9, 0.2) + 0.1 * go
          const canh = `<g transform="matrix(${m.maTran({ ...p, q: 0 }).map((v) => v.toFixed(3)).join(' ')}) translate(0 -88) scale(${f(r * 100) / 100}) translate(0 88)">${mien(o(0, 1, -168, -8), '#4f8f9a')}${mien(o(0.14, 0.86, -62, -22), '#3f7a85')}${mien(o(0.14, 0.86, -156, -128), '#cfe4ea')}${cham(num[0], num[1], 5, M.nghe)}${w > 0.35 ? `<g transform="translate(${f(X(0.5))} -99) scale(${f(w * nhap * 100) / 100} ${f(nhap * Math.max(0.05, lat) * 100) / 100})">${hop(-39, -15, 39, 15, 5, bien > 0.5 ? '#4f9450' : M.son, `stroke="${M.trang}" stroke-width="3"`)}<text y="5.500" text-anchor="middle" font-size="${bien > 0.5 ? 16.5 : 14.5}" fill="${M.trang}" class="ao">${bien > 0.5 ? 'Trống' : 'Có người'}</text></g>` : ''}</g>`
          const ngoai = ta > VAO + 0.12; g1.innerHTML = ngoai ? '' : canh; g2.innerHTML = ngoai ? canh : ''
          let s = ''; if (go > 0.05) for (const [a, l] of [[-140, 1], [180, 1.2], [140, 1]]) { const g = (a * PI) / 180; s += vach(`M${f(590 + C(g) * 52)} ${f(560 + S(g) * 60)}l${f(C(g) * 34 * l * go)} ${f(S(g) * 34 * l * go)}`, M.trang, 9) }
          // Bụi sau gót, cửa sập rung tường, rồi hơi thở phào bay lên.
          s += DO_CANH.bui(300, 926, (ta - VAO - 0.05) / 0.7, 2, -1, '#e6efe9') + DO_CANH.bui(360, 926, (ta - VAO - 0.12) / 0.7, 1.6, -1, '#f4f8f3')
          for (let i = 0; i < 4; i++) { const u = (ta - 9.4 - i * 0.16) / 1.1; if (u > 0 && u < 1) s += cham(f(XCUA - 90 + i * 60 + 14 * S(u * 5 + i)), f(232 - 90 * u), f((13 + 12 * u) * kep(u / 0.2) * kep((1 - u) / 0.4)), M.trang) }
          if (ta > VAO + 0.42) for (const d of [-1, 1]) for (const y of [330, 560, 790]) { const u = (ta - VAO - 0.43) / 0.3; if (u < 1) s += vach(`M${f(XCUA + d * (232 + 20 * u))} ${y}h${f(d * 30 * (1 - u))}`, M.trang, 9) }
          tr.innerHTML = s
        }
      },
    },
  })

  /* ================= 贵: lật tem giá, số 0 chạy dài xuống đất ================= */
  const TEM = [618, 596], LAT = 1.05, XN = 742, YN = 566
  const so0 = (x, y, r, m, g = 0) => `<ellipse cx="0" cy="0" rx="${f(r * 0.66)}" ry="${f(r)}" fill="none" stroke="${m}" stroke-width="${f(r * 0.42)}" transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})"/>`
  Object.assign(CANH, {
    贵: {
      lon: 1, dat: 912, D: 10, vai: { nhan: { ai: 'chiecnhan', x: XN, y: YN, lon: 2.15 }, muc: { ai: 'mucngam', x: 267, lon: 4.05, them: ['mieng -33:1.5 1.75 ha 2.2 hato 4.2 0 5.5 hau 6.4 0 7.6 meo 9.6 0'] } },
      dien: ['0.4 muc nhin nhan', '0.45 muc mat sao 0.75', '0.6 nhan nhin ta', '1.2 muc nhin phai', '1.55 muc mat hoang 2.75', '1.6 nhan nhin xuong', '2.3 nhan nhin muc', '2.5 nhan mat vui 1.2', '4.3 muc nhin xuong', '5.2 muc mat tron 1', '5.4 nhan nhin muc', '6.5 muc nhin nhan', '7.3 muc nhin ta', '7.5 muc mat buon 2.2', '7.2 nhan nhin len', '7.7 nhan mat hoang 0.9', '8.8 nhan mat lo 0.9'],
      vi: (t) => Math.min(nay((t - 4.4) / 0.35), 1 - muot((t - 9.5) / 0.3)),
      /** Đường con ruồi bay từ ví lên đậu trên viên kim cương, u từ 0 tới 1. */
      ruoiO: (u) => { const z = muot(u), v = 1 - u; return [tron(270, XN + 22, z) + 90 * S(u * 11) * v * kep(u * 5), tron(880, YN - 262, z) - 210 * S(u * PI) + 40 * C(u * 13) * v] },
      sua(the, ta, vai) {
        const p = the.muc; nhat(the, 0.16); nin(vai.nhan.m, the.nhan, ta, this.D); the.nhan.dat = 0; the.nhan.nhinRot = 0; the.nhan.rot += 3 * S(ta * 1.4) * khoang(ta, 0.8, 9.4, 0.4); the.nhan.q -= 0.06 * xung(ta, 0.5, 1)
        tayToi(vai, the, 'muc', 'P', [TEM[0] - 62, TEM[1] + 66 - 50 * S(kep((ta - LAT) / 0.35) * PI)], khoang(ta, 0.72, 1.75, 0.24), { k: 0.4 }); p.rot += 5 * khoang(ta, 0.6, 1.7, 0.25); p.nhinRot *= 0.5
        // Sững người, ngả ra sau ôm đầu, mắt lia theo đám số 0 lăn qua.
        const s = khoang(ta, 1.6, 4.2, 0.2); p.rot -= 6 * s; p.q -= 0.07 * s; p.dy -= 9 * xung(ta, 1.58, 1.85); p.dx += 1.1 * S(ta * 41) * khoang(ta, 1.7, 2.6, 0.15); const l = khoang(ta, 2.1, 4.25, 0.3); p.gx = tron(p.gx, 1 - 2 * len(ta, 2.4, 1.5), l); p.gy = tron(p.gy, 0.9, l); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 26, -78], k: 1.7, dai: 74, tr: 1 }, khoang(ta, 1.85, 4.15, 0.22))
        const v = khoang(ta, 4.25, 9.6, 0.25), mo = khoang(ta, 4.85, 9.3, 0.25); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * tron(16, 34, mo), -13 - 5 * mo], k: 0.9, dai: 50, tr: 1 }, v)
        const b = kep((ta - 5.1) / 1.6); if (b > 0 && ta < 6.7) { p.gx = kep(1.4 * b); p.gy = -0.8 * kep(b * 2) } p.q += 0.11 * khoang(ta, 7.4, 9.6, 0.4)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const tuong = troi(x.sau, '#e6d3cf'), san = daiDat(x.sau, 'M-60 800H1084V1100H-60Z', '#c79a8c'), chan = daiDat(x.sau, 'M-60 790H1084V806H-60Z', '#f7ebe2'), den = el(x.sau, 'g'), be = el(x.sau, 'g'), lo = el(null, 'g'), tem = sauLung(x.vai.muc), tr = el(x.truoc, 'g')
        // Lòng nhẫn rỗng, thấy nền phía sau.
        lo.innerHTML = cham(0, -37, 27, '#f1e1d0'); x.vai.nhan.m.gThan.prepend(lo); const buc = mien(goc([[-122, 0, 6], [122, 0, 6], [112, 36, 4], [98, 40, 4], [92, 318, 4], [116, 326, 4], [122, 356, 6], [-122, 356, 6], [-116, 326, 4], [-92, 318, 4], [-98, 40, 4], [-112, 36, 4]]), '#fbf5ea') + vach('M-98 40H98M-94 318H94', '#dccfbd', 5) + vach('M-50 80V282M0 80V282M50 80V282', '#eadfce', 9) + mien(goc([[-104, 4, 14], [-84, -36, 18], [84, -36, 18], [104, 4, 14]]), M.tia) + vach('M-70-18Q0-4 70-18', '#a3668f', 5)
        return (ta, the, { hien }) => {
          const h = kep(hien), r = bung(ta, this.D, 0.25), D = this.D, m = x.vai.muc.m; lo.setAttribute('transform', `translate(0 -37) scale(${f(kep(r) * 100) / 100}) translate(0 37)`); tuong(h); san(hien); chan(hien); if (r <= 0.02) { den.innerHTML = be.innerHTML = tem.innerHTML = tr.innerHTML = ''; return }
          den.innerHTML = `<g opacity="${f(0.55 * h * 100) / 100}">${mien(`M${XN - 40}-40H${XN + 40}L${XN + 190} 912H${XN - 190}Z`, '#fbefd2')}</g>` + dat(hop(-54, -30, 54, 26, 10, '#8a5a30') + E(0, 28, 46, 9, '#ffe9a8'), XN, 30, 0, r)
          be.innerHTML = dat(buc, XN, YN + 2, 0, r)
          // Tem giá treo ở chân nhẫn, lật mặt là dải giấy tuôn ra.
          const lat = kep((ta - LAT) / 0.32), w = Math.abs(C(lat * PI)), dai1 = 318 * (1 - (1 - kep((ta - LAT - 0.3) / 0.62)) ** 2) * kep(r), [X, Y] = TEM, dg = 3 * S(ta * 2.1) * (1 - len(ta, LAT, 0.3)); let s = vach(`M${XN - 52} ${YN - 30}Q${X + 20} ${YN - 34} ${X} ${Y}`, '#8f8a80', 4)
          if (dai1 > 1) { s += mien(`M${X - 40} ${Y + 82}H${X + 40}V${f(Y + 84 + dai1)}Q${X} ${f(Y + 94 + dai1 + 5 * S(ta * 9))} ${X - 40} ${f(Y + 84 + dai1)}Z`, M.trang); for (let i = 0; i < 4; i++) if (dai1 > 70 + i * 74) s += so0(X, Y + 122 + i * 74, 27, M.son) }
          const tag = mien(goc([[-58, 14, 6], [-34, -2, 6], [34, -2, 6], [58, 14, 6], [58, 90, 8], [-58, 90, 8]]), M.trang) + cham(0, 14, 7, '#c79a8c') + (lat > 0.5 ? `<text y="76" text-anchor="middle" font-size="62" fill="${M.son}" class="ao">¥9</text>` : vach('M-30 46H30M-30 66H12', '#d9d2c0', 7))
          tem.innerHTML = s + `<g transform="translate(${X} ${Y}) rotate(${f(dg)}) scale(${f(r * Math.max(0.06, w) * 100) / 100} ${f(r * 100) / 100})">${tag}</g>`
          // Số 0 rơi khỏi đuôi giấy, lăn lông lốc qua chân mực rồi ra khỏi khung.
          let c = ''; for (let i = 0; i < 9; i++) { const u = ta - 1.95 - i * 0.25; if (u <= 0) continue; const xx = X - 20 - 330 * u - 40 * u * u, R = 34 - (i % 3) * 3, yy = 974 - R + (i % 2) * 14 - 60 * Math.exp(-u * 5) * Math.abs(C(u * 12)); if (xx > -60) c += so0(xx, yy, R, M.son, -((330 * u + 40 * u * u) / R) * 57) }
          // Cái ví rỗng, con ruồi bay ra rồi đậu lên viên kim cương.
          const v = this.vi(ta), mo = khoang(ta, 4.85, 9.3, 0.25); if (v > 0.02) { const o = m.raSan(the.muc, [0, -15]), W = tron(66, 100, mo); c += dat(mien(goc([[-W, -46 - 14 * mo, 9], [0, -46 + 12 * mo, 4], [W, -46 - 14 * mo, 9], [W, 40 - 8 * mo, 10], [0, 46, 4], [-W, 40 - 8 * mo, 10]]), GO) + (mo > 0.1 ? mien(goc([[-90 * mo, -46, 5], [0, -22, 3], [90 * mo, -46, 5], [90 * mo, 18, 6], [0, 30, 3], [-90 * mo, 18, 6]]), '#6b3f22') + vach('M0-20V34', GO_DAM, 5) + vach(`M${f(-74 * mo)} 2L-14 14M14 14L${f(74 * mo)} 2`, '#8a5a34', 5) : vach('M-52 24H52', GO_DAM, 4) + cham(40, -4, 9, M.nghe)), o[0], o[1], 2 * S(ta * 1.7), v) + [-1, 1].map((d) => { const q = m.raSan(the.muc, the.muc.tay[d < 0 ? 'T' : 'P'].c); return E(q[0] + d * 8, q[1] + 6, 17, 21, 'var(--muc)') }).join('') }
          const b = ta - 5.1; if (b > 0 && ta < D - 0.3) { const u = kep(b / 2.4), [nx, ny] = this.ruoiO(u); if (u < 1) for (let i = 1; i < 12; i++) { const a = u - i * 0.022; if (a > 0) { const q = this.ruoiO(a); c += cham(f(q[0]), f(q[1]), 3.4, '#8a7a70') } } c += DO_CANH.ruoi(nx, ny, u < 1 ? ta : 0.02 * S(ta * 9), 1.5 * kep(b / 0.2), u < 1 ? -18 : 0) }
          for (const [a, q, d] of [[-92, -210, 0.35], [84, -170, 0.7], [-60, -262, 0.55]]) for (const l of [0, 1.9]) c += sao(XN + a, YN + q, 24 * xung(ta, d + l, d + l + 0.85), M.trang)
          tr.innerHTML = c
        }
      },
    },
  })

  /* ================= 危: tảng đá treo bằng sợi dây đứt dần từng tao ================= */
  /** Kem ốc quế cầm tay, hai viên; viên hồng rơi mất từ giây roi. */
  DO_THEM.kemoc = (k, tay = 'P', roi = 99) => [{ lop: 'cam', tay, thu: 1, ve: mien('M-9.500-9H9.500L1 17Q0 19-1 17Z', '#d9a35c') + vach('M-6-3L4 6M6-3L-4 6', '#b57f3f', 1.6) + '<g></g>', song: (g, t) => { g.lastChild.innerHTML = cham(0, -13, 10, M.trang) + (t < +roi ? cham(0.5, -27, 9.4, M.hongNhat) + cham(-3, -31, 2, '#f7cdd5') : '') + vach('M-9-9Q-5-4-2-8Q2-3 5-8Q8-5 9.500-9', M.trang, 3) } }]
  const DUT = [1.35, 3.1, 4.75, 7.72], XDA = 402, YDAT = 936, CHAMDAT = 7.98, ROIKEM = 5.75
  Object.assign(CANH, {
    危: {
      lon: 1, dat: YDAT, D: 10.4, vai: { muc: { ai: 'mucngam', x: XDA, lon: 3.2, them: ['kemoc P 5.75', 'mieng -34:1.35 1.5 luoi 2.1 0 2.55 luoi 3 0 3.7 luoi 4.3 0 4.95 luoi 5.5 0 8.05 hato 9 luon 10.2 0'] }, da: { ai: 'tangda', x: XDA, y: 486, lon: 1.95 } },
      dien: ['0.4 muc nhin phai', '0.7 da nhin xuong', '0.9 muc nhin ta', '1.05 muc mat vui 1.4', '1.35 da mat hoang 0.8', '1.5 da nhin len', '2.3 da nhin xuong', '2.6 muc mat vui 1.2', '3.1 da mat hoang 0.9', '3.2 da nhin len', '4 da nhin xuong', '3.9 muc nhin trai', '4.3 muc nhin ta', '4.4 muc mat vui 1.2', '4.75 da mat hoang 1.3', '5.75 muc mat tron 0.6', '5.9 muc nhin xuong', '6.4 muc mat buon 1.4', '6.5 da nhin len', '7.72 da mat chat 0.6', '8 muc mat hoang 1.3', '8.05 muc nhin da', '8.7 da nhin muc', '8.8 da mat vui 1.1', '9.4 muc nhin ta'],
      /** Độ tụt của tảng đá: mỗi tao đứt là hụt xuống một nấc rồi nảy; tao cuối đứt thì rơi. */
      tut: (t) => DUT.slice(0, 3).reduce((s, a, i) => s + (t < a ? 0 : (12 + 3 * i) * (1 - Math.exp(-(t - a) * 9) * C((t - a) * 17))), 0) + (t > DUT[3] ? (YDAT + 10 - 531) * kep((t - DUT[3]) / (CHAMDAT - DUT[3])) ** 2 : 0),
      sua(the, ta, vai) {
        const p = the.muc, d = the.da, md = vai.da.m; nhat(the, 0.16); nin(md, d, ta, this.D); const lac = S(ta * 1.25) * (ta < DUT[3] ? 1 : 0) * muot(ta / 0.8)
        md.x = XDA + 16 * lac; md.y = 486 + this.tut(ta); d.rot += -2.2 * lac + 4 * DUT.slice(0, 3).reduce((s, a) => s + rung(ta, a, 15, 3), 0); d.nhinRot = 0; d.dat = ta > CHAMDAT - 0.05 ? 0.16 : 0; d.q += 0.1 * rung(ta, CHAMDAT, 19, 7)
        // Mực ăn kem, chẳng hay gì; viên kem rơi thì bước sang ngó, vừa kịp.
        const X = tron(XDA, 668, len(ta, 6.55, 0.75)); datChan(vai, the, 'muc', X, YDAT, X - XDA, khoang(ta, 6.55, 7.3, 0.1)); p.nhinRot *= 0.5
        const an = Math.max(...[[1.4, 2.15], [2.45, 3.05], [3.6, 4.35], [4.85, 5.5]].map(([a, b]) => khoang(ta, a, b, 0.2))), cui = khoang(ta, 6.9, 7.95, 0.3), nay1 = xung(ta, CHAMDAT, CHAMDAT + 0.42)
        p.tay.P = phaTay(p.tay.P, { c: [49, -44 + 1.5 * S(ta * 2)], k: 1.1, dai: 56 }, khoang(ta, 0.2, 10, 0.3)); p.tay.P = phaTay(p.tay.P, { c: [21, -27 + 2.5 * S(ta * 10)], k: 1.5, dai: 56, tr: 1 }, an); p.rot += 4 * an + 13 * cui; p.q += 0.02 * S(ta * 5) * khoang(ta, 0.9, 5.6, 0.3) + 0.1 * cui
        p.dy -= 26 * nay1; p.bong = nay1; p.dx += 1.2 * S(ta * 47) * khoang(ta, 8.4, 10, 0.2); p.tay.T = phaTay(p.tay.T, { c: [-54, -78], k: 0.9, dai: 60 }, khoang(ta, CHAMDAT, 8.9, 0.1))
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const nen = troi(x.sau, '#dfe2d3'), san = daiDat(x.sau, 'M-60 842C160 830 420 848 640 838S920 830 1084 842V1100H-60Z', '#cdb58c'), gia = el(x.sau, 'g'), nut = sauLung(x.vai.muc), day = sauLung(x.vai.da), tr = el(x.truoc, 'g')
        // Dầm cẩu vàng đen chạy ngang nóc khung.
        const xa = mien('M-60 62H1084V124H-60Z', '#e6b23a') + mien(Array.from({ length: 13 }, (_, i) => `M${-40 + i * 88} 124L${-4 + i * 88} 62H${34 + i * 88}L${-2 + i * 88} 124Z`).join(''), '#3b3730') + vach('M-60 62H1084M-60 124H1084', '#b57f1f', 7) + cham(XDA, 118, 24, '#6f7b7f') + cham(XDA, 118, 10, '#c6cfd0')
        const bien = vach('M0 0V-130', '#8a7a68', 15) + mien(goc([[0, -330, 22], [112, -128, 22], [-112, -128, 22]]), M.muc) + mien(goc([[0, -306, 18], [91, -140, 18], [-91, -140, 18]]), '#f2b632') + mien(goc([[-10, -258, 9], [10, -258, 9], [6, -188, 6], [-6, -188, 6]]), M.muc) + cham(0, -166, 11, M.muc)
        return (ta, the, { hien }) => {
          const h = kep(hien), r = bung(ta, this.D, 0.25), D = this.D; nen(h); san(hien); if (r <= 0.02) { gia.innerHTML = day.innerHTML = tr.innerHTML = nut.innerHTML = ''; return }
          gia.innerHTML = `<g transform="translate(0 ${f(-150 * (1 - r))})">${xa}</g>`
          // Dây bện bốn tao: tao nào đứt thì hai đầu bật xoăn ra hai phía.
          const A = [XDA, 128], B = x.vai.da.m.raSan(the.da, [-3, -100]), dut = DUT.filter((a) => ta >= a).length, giua = 0.46, roi = ta > DUT[3], P = (u, o) => [tron(A[0], B[0], u) + o, tron(A[1], B[1], u)]; let s = ''
          DUT.forEach((a, i) => {
            const o = [-10.5, 10.5, -3.6, 3.6][i], mm = i % 2 ? '#c9a063' : '#dcb87c', u = kep((ta - a) / 0.28), dir = o < 0 ? -1 : 1
            if (ta < a) { const thu = 1 - 0.18 * dut, rg = dut === 3 ? 2.2 * S(ta * 55) * khoang(ta, 4.8, 7.7, 0.2) : 0; let d = ''; for (let j = 0; j <= 10; j++) { const [X, Y] = P(j / 10, o * thu + 3.5 * S(j * 1.9 + i * 1.6) + rg * S((j / 10) * PI)); d += `${j ? 'L' : 'M'}${f(X)} ${f(Y)}` } s += vach(d, GO_DAM, 13) + vach(d, mm, 9) }
            else { const tren = P(giua - 0.05 - 0.05 * i, o), duoi1 = P(giua + 0.08 + 0.05 * i, o), c1 = 26 * nay(u), L1 = `M${f(A[0] + o)} ${A[1]}L${f(roi ? A[0] + o : tren[0])} ${f(roi ? 168 + i * 9 : tren[1])}q${f(dir * 4)} ${f(c1 * 0.7)} ${f(dir * c1)} ${f(c1 * 0.8)}q${f(dir * 12)}-2 ${f(dir * 9)}-14`, L2 = roi ? `M${f(B[0] + o)} ${f(B[1])}q${f(dir * 4)}-26 ${f(dir * 22)}-32` : `M${f(B[0] + o)} ${f(B[1])}L${f(duoi1[0])} ${f(duoi1[1])}q${f(dir * 4)} ${f(-c1 * 0.7)} ${f(dir * c1)} ${f(-c1 * 0.7)}q${f(dir * 12)} 3 ${f(dir * 8)} 14`; s += vach(L1 + L2, GO_DAM, 12) + vach(L1 + L2, mm, 8) }
            // Tia "pựt" lúc đứt.
            const v = (ta - a) / 0.42; if (v > 0 && v < 1) { const [X, Y] = [XDA, i === 3 ? 150 : P(giua, 0)[1]]; for (const g of [-160, -130, -20, 20, 50, 160, 130, -50]) { const q = (g * PI) / 180, l = 34 + 44 * v; s += vach(`M${f(X + C(q) * l)} ${f(Y + S(q) * l)}l${f(C(q) * 30 * (1 - v))} ${f(S(q) * 30 * (1 - v))}`, M.son, 8) } }
          }); day.innerHTML = r > 0.6 ? s : ''
          // Biển tam giác vàng phập phồng, toả tia, tới khi đá rơi xong.
          const sang = Math.max(0, S(((ta - 0.9) / 0.7) * 2 * PI)) * khoang(ta, 0.9, 7.9, 0.2); let n2 = ''; if (sang > 0.05) for (const g of [-150, -115, -65, -30]) { const q = (g * PI) / 180; n2 += vach(`M${f(876 + C(q) * 132)} ${f(748 + S(q) * 156)}l${f(C(q) * 34 * sang)} ${f(S(q) * 34 * sang)}`, '#f2b632', 10) } nut.innerHTML = dat(bien, 876, 940, 0, r * (1 + 0.075 * sang)) + n2
          const thu = Math.min(1, nay((D - 0.2 - ta) / 0.3)), k = (ta - ROIKEM) / 0.42, u = ta - CHAMDAT; let c = ''
          if (k > 0) { const X = tron(XDA + 160, 742, kep(k)), Y = tron(760, 948, kep(k) ** 2) - 60 * S(kep(k) * PI), z = k >= 1 ? 1 + 0.25 * rung(ta, ROIKEM + 0.42, 16, 6) : 1; c += (k >= 1 ? E(X, 956, 48 * kep((k - 1) * 0.8 + 0.5) * thu, 11 * thu, '#f3c3cc') : '') + E(X, Y, 29 * z * thu, (28 * thu) / z, M.hongNhat) + cham(f(X - 10), f(Y - 11), f(6 * thu), '#f7cdd5') }
          // Đá rơi đúng chỗ mực vừa đứng: đất nứt, bụi tung.
          if (u > 0) c = `<g opacity="${f(kep(u / 0.1) * kep(thu) * 10) / 10}">${vach('M262 950l-54 14l-22-10M306 962l-26 26l-40 2M520 964l34 22l36-6M566 950l40 8', '#8a7350', 6)}</g>` + c + DO_CANH.bui(XDA - 60, YDAT, u / 0.9, 2.7, -1, '#e9d9b8') + DO_CANH.bui(XDA + 60, YDAT, u / 0.9, 2.2, 1, '#e9d9b8') + DO_CANH.bui(XDA, YDAT + 10, (u - 0.08) / 0.9, 2.2, 0, '#f4e8cc')
          tr.innerHTML = c
        }
      },
    },
  })

  /* ================= 险: đường mòn bé tí men vách đá, dưới là vực sâu ================= */
  const LV = 4, GX = 220
  /** Mép trên của lối đi tại x trên sân. */
  const loiDi = (x) => 560 - 0.16 * (x + 60) + 7 * S(x * 0.021) + 4 * S(x * 0.053)
  const nguyen = (P) => P.map(([x, y, k]) => [(x - GX) / LV, (y - 1060) / LV, k]), net1 = (P) => nguyen(P).map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('')
  NHAN_VAT.vachda = vat('Vách đá', 165, 280, outline(nguyen([[-70, -70, 0.2], [470, -70, 0.2], [520, 60, 0.6], [560, 150, 0.6], [548, 270, 0.6], [600, 380, 0.6], [622, 470, 0.5], [596, 540, 0.6], [540, 640, 0.6], [556, 760, 0.6], [500, 880, 0.6], [520, 1080, 0.2], [-70, 1080, 0.2]])), { giua: (300 - GX) / LV, x: 15, y: (176 - 1060) / LV, to: 2.3 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -100], ve: mien(outline(nguyen([[470, -80, 0.3], [660, -80, 0.3], [660, 1090, 0.3], [430, 1090, 0.3], [440, 900, 0.6], [482, 760, 0.6], [462, 640, 0.6], [530, 520, 0.6], [500, 380, 0.6], [470, 270, 0.6], [496, 150, 0.6], [440, 40, 0.6]])), DA_DAM) },
    { lop: 'ao', thu: 1, goc: [0, -100], ve: mien(outline(nguyen([[-80, 640, 0.4], [60, 660, 0.6], [90, 800, 0.6], [50, 920, 0.6], [80, 1090, 0.3], [-80, 1090, 0.3]])), '#a3aaa6') + vach(net1([[180, 620], [196, 760], [176, 860], [190, 980]]) + net1([[330, 640], [318, 720], [344, 830], [330, 940]]) + net1([[90, 40], [112, 130], [96, 210]]), DA_DAM, 2.2) }], { mau: { mau: DA } })
  Object.assign(CANH, {
    险: {
      lon: 1, dat: 540, D: 10.2, vai: { vach: { ai: 'vachda', x: GX, y: 1060, lon: LV }, muc: { ai: 'mucngam', x: 170, y: 520, lon: 1.95 } },
      dien: ['0.3 vach nhin xuong', '0.8 muc nhin phai', '1.15 muc mat hoang 1.6', '2.75 muc nhin phai', '3.4 muc nhin xuong', '3.4 vach mat tron 0.7', '5.85 muc nhin ta', '5.9 muc mat chat 0.9', '6.9 muc nhin phai', '7.75 muc mat hoang 1.5', '7.8 muc nhin phai', '7.9 vach nhin phai', '9.3 muc nhin ta', '9.35 muc mat buon 0.7'],
      BUOC: [1.35, 1.95, 2.6, 6.75, 7.15], SOI: 3.25,
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, v = the.vach; nin(vai.vach.m, v, ta, this.D); v.dat = 0; v.nhinRot = 0; let q = 0, n = 0; this.BUOC.forEach((a) => { const u = kep((ta - a) / 0.42); q += muot(u) * 48; n = Math.max(n, S(u * PI)) })
        // Áp lưng vào vách, nhích ngang từng chút, chân dò trước.
        m.x = 170 + q; m.y = loiDi(m.x) + 7; p.dat = 0; p.nhinRot *= 0.4; const run = khoang(ta, 0.9, 9.8, 0.3); p.dx += 0.9 * S(ta * 46) * run * (0.4 + 0.6 * khoang(ta, 3.3, 9.8, 0.3)); p.rot += 2 * n - 3 * run; p.q += 0.05 * run - 0.05 * n
        for (const t of ['T', 'P']) { const s = phia(t); p.tay[t] = phaTay(p.tay[t], { c: [s * 62, -64 + 5 * S(ta * 3 + s) - 5 * n], k: 0.7, dai: 62 }, khoang(ta, 0.5, 9.8, 0.3)) } p.chan = (i, c) => [c[0] + (i > 2 ? 7 * n : -3 * n), c[1] - (i > 2 ? 5 * n : 0)]
        // Trượt chân một cái: đất dưới chân lở ra.
        const h = xung(ta, this.SOI - 0.05, this.SOI + 0.7); p.rot += 11 * h; p.dy += 4 * h; if (h > 0.05) p.tay.P = phaTay(p.tay.P, { c: [54, -100], k: 0.9, dai: 66 }, h)
        const k = khoang(ta, 3.4, 5.8, 0.2); p.gx = tron(p.gx, 0.5, k); p.gy = tron(p.gy, 1.15, k)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const nen = troi(x.sau, '#c9dde4'), xa = el(x.sau, 'g'), loi = sauLung(x.vai.muc), tr = el(x.truoc, 'g')
        const N = 26, tren = Array.from({ length: N + 1 }, (_, i) => { const X = -60 + (672 * i) / N; return [X, loiDi(X)] }), duoi1 = tren.map(([X, Y], i) => [X, Y + 21 + 7 * S(i * 2.3) + 3 * S(i * 5.1)]).reverse(), D1 = (P) => P.map(([a, b], i) => `${i ? 'L' : 'M'}${f(a)} ${f(b)}`).join('')
        const PHAI = 'M1090-60H902C880 60 916 150 892 270C866 350 872 420 846 470C872 560 916 620 896 740C880 840 920 930 906 1090H1090Z'
        const cauX = (u) => tron(606, 852, u), cauY = (u, t) => tron(loiDi(606), 470, u) + (46 + 7 * S(t * 1.6 + u * 3)) * 4 * u * (1 - u)
        return (ta, the, { hien }) => {
          const h = kep(hien); nen(h); if (h < 0.02) { xa.innerHTML = loi.innerHTML = tr.innerHTML = ''; return }
          // Núi xa thấp hẳn bên dưới, hai lớp mây lấp đáy vực, một con chim lượn dưới chân.
          const may = (y, a, m, v) => { const X = a + 22 * S(ta * v); return mien(`M-80 1100V${y}${[0, 1, 2, 3, 4, 5].map((i) => `C${f(X + i * 210 - 90)} ${y - 66 - (i % 3) * 14} ${f(X + i * 210 + 40)} ${y - 62} ${f(X + i * 210 + 110)} ${y + (i % 2) * 8}`).join('')}V1100Z`, m) }
          const b = (ta * 0.16 + 0.1) % 1, bx = 660 + 90 * S(b * 2 * PI), by = 742 + 26 * C(b * 2 * PI), vo = S(ta * 5)
          xa.innerHTML = `<g opacity="${h}">${mien('M560 1090L640 800L690 868L752 700L826 850L880 782L960 1090Z', '#a9bfc8')}${mien('M728 765L752 700L783 763L764 752L750 770L742 754Z', M.trang)}${mien(PHAI, '#7d8683')}${mien('M1090 60C1010 190 1050 330 990 440C1000 640 1050 800 1010 1090H1090Z', DA_DAM)}${mien('M846 470C900 456 1000 452 1090 436V462C1000 476 910 486 852 494Z', '#c2ab80')}${vach(`M${f(bx - 26)} ${f(by - 10 * vo)}Q${f(bx - 10)} ${f(by - 12)} ${f(bx)} ${f(by)}Q${f(bx + 10)} ${f(by - 12)} ${f(bx + 26)} ${f(by - 10 * vo)}`, M.muc, 5)}</g>`
          // Lối đi bé tí, một mẩu mép đã lở; cầu dây thiếu ván sang vách bên kia.
          const Lx = 360; let s = mien(D1(tren) + D1(duoi1).replace('M', 'L') + 'Z', '#c2ab80') + vach(D1(duoi1), '#9c8558', 5) + (ta > this.SOI ? mien(`M${Lx - 26} ${f(loiDi(Lx) + 46)}L${Lx - 18} ${f(loiDi(Lx) + 14)}L${Lx - 4} ${f(loiDi(Lx) + 20)}L${Lx + 8} ${f(loiDi(Lx) + 9)}L${Lx + 26} ${f(loiDi(Lx) + 46)}Z`, DA) : '')
          let c1 = '', c2 = '', v = ''; for (let i = 0; i <= 12; i++) { const u = i / 12, X = cauX(u), Y = cauY(u, ta); c1 += `${i ? 'L' : 'M'}${f(X)} ${f(Y)}`; c2 += `${i ? 'L' : 'M'}${f(X)} ${f(Y - 62 - 20 * Math.abs(u - 0.5))}`; if ([1, 2, 4, 7, 8, 11].includes(i)) v += dat(hop(-13, -5, 13, 6, 3, GO), X, Y, i === 4 ? 38 : i === 7 ? -20 : 8 * S(ta * 2 + i), 1); if (i % 3 === 0) v += vach(`M${f(X)} ${f(Y)}V${f(Y - 64)}`, '#b08a56', 3.5) }
          loi.innerHTML = `<g opacity="${h}">${s + vach(c1, '#8a6a3c', 5) + vach(c2, '#8a6a3c', 5) + v + [[606, loiDi(606)], [852, 470]].map(([a, b1]) => vach(`M${a} ${f(b1 + 10)}V${f(b1 - 84)}`, GO_DAM, 12)).join('')}</g>`
          // Mẩu đất lở rơi mãi, rơi mãi, mất hút trong mây, một lúc lâu sau mới có cụm mây bé xíu phụt lên.
          let t = ''; for (let i = 0; i < 4; i++) { const u = ta - this.SOI - i * 0.07; if (u > 0 && u < 1.75) { const X = Lx + 4 + i * 9 + (70 + 22 * i) * u + Math.max(0, 34 * (u - 0.55)), Y = loiDi(Lx) + 18 + 175 * u * u + 18 * u, z = (1 - 0.42 * kep(u / 1.75)) * (i ? 0.95 : 1.6); t += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(u * 320 + i * 70)}) scale(${f(z * 100) / 100})">${mien('M-17-10L4-17L18-4L12 13L-10 14Z', '#9c8558')}</g>` } }
          t += `<g opacity="${h}">${may(922, -70, '#dfeaed', 0.5)}${may(982, 20, '#f4f8f7', -0.65)}</g>`; for (let i = 0; i < 5; i++) { const u = (ta - 5.45 - i * 0.05) / 0.75; if (u > 0 && u < 1) t += cham(f(560 + (i - 2) * 15 * (0.5 + u)), f(898 - 46 * S(u * PI) - (i % 2) * 8), f(9 * S(u * PI)), M.trang) }
          // Gió tạt ngang vực.
          for (const [a, y, x0] of [[1.1, 330, 640], [1.35, 640, 590], [6.1, 300, 600], [6.35, 610, 640]]) { const u = ta - a; if (u > 0 && u < 1) t += vach(`M${f(x0 + 260 - 330 * u)} ${y}q50-16 100 0t${f(80 * S(u * PI))} 0`, M.trang, 6, `opacity="${f(S(u * PI) * 10) / 10}"`) }
          tr.innerHTML = t
        }
      },
    },
  })
}
