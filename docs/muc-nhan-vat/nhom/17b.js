/* Nhóm 17, phần cổng, thành và ngoài trời: 校 庭 园 场 府 市 城 京 村 乡 郊 县 国 界.
   Dùng chung được: NHAN_VAT.dukhach; DO_THEM.dienthoai; DO_CANH.laCo3 (cờ Việt Nam, Trung Quốc, Nhật Bản bay trong gió). */
{
  const { goc, sao, diBo, cuDong, tuyen } = DO_CANH, NGHE_DAM = '#c98a22', GO = '#a8703c', GO_DAM = '#7d4f28', DAT_NEN = '#d2c4a8', TOI = '#43352d'
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`, hop = (x0, y0, x1, y1, r, m, them = '') => mien(goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]]), m, them)
  /** xung: một nhịp lên rồi xuống. len: lên từ giây a. giu: lên ở a, xuống ở b. rung: rung tắt dần từ giây a. */
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), len = (t, a, d) => muot((t - a) / d), giu = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r), rung = (t, a, w = 20, k = 6) => (t < a ? 0 : Math.exp(-(t - a) * k) * S((t - a) * w))
  /** Đưa bàn tay của một vai tới điểm trên sân. u: mức theo từ 0 tới 1. */
  const tayToi = (vai, the, ten, tay, P, u = 1, o = {}) => { if (u <= 0) return; const p = the[ten]; p.tay[tay] = { ...phaTay(p.tay[tay], { c: vai[ten].m.vaoRieng(p, P), k: 0.7, ...o }, u), nghi: u < 0.5 ? undefined : false } }
  /** Nhà cửa không phập phồng theo nhịp thở, không quay đầu cả khối. */
  const nin = (m, p, ta, D, dau = 0) => { p.q += S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7); p.nhinRot *= dau }
  /** Viền cân hai bên từ nửa phải, kể từ đỉnh xuống chân. */
  const can = (P) => goc([...P, ...P.filter(([x]) => x > 0.5).reverse().map(([x, y, r]) => [-x, y, r])])
  /** Bọc mấy vai vào một nhóm có khung cắt, để đi vào cửa thì khuất sau khung cửa. d: vùng còn thấy, toạ độ sân. */
  const khuat = (x, ten, d) => { const id = maId('kh'), c = el(el(x.sau, 'clipPath', { id }), 'path', { d }), g = document.createElementNS(NS, 'g'); g.setAttribute('clip-path', `url(#${id})`); x.vai[ten[0]].m.g.before(g); for (const t of ten) g.append(x.vai[t].m.g); return c }
  /** Đặt chân một vai xuống điểm (X, Y) trên sân, đi từng bước theo quãng đường q (đơn vị sân), dang: đang bước tới đâu. */
  const dat = (vai, the, ten, X, Y, q = 0, dang = 0, dai = 30) => { const m = vai[ten].m, p = the[ten]; m.x = X; m.y = Y; const u = q / m.s; if (dang > 0.01) { diBo(p, u, dang, dai); p.dx -= u } }

  Object.assign(NHIN, { mayanh: [0.85, -0.55], manhinh: [0.8, 0.15], xuongtrai: [-0.75, 0.75], xuongphai: [0.75, 0.75], trenphai: [0.5, -0.9] })
  Object.assign(THE_TAY, { tusuong: (s) => ({ c: [s * 56, -90], k: 0.5, dai: 66 }), xemanh: (s) => ({ c: [s * 38, -50], k: 1 }) })

  /* ================= 城: tường thành, cổng là cái miệng ================= */
  const DA = '#8f9592', DA_DAM = '#6f7673', DA_NHAT = '#b2b7b1', LT = 4.1
  /** Răng tường: chạy từ x0 tới x1 ở độ cao y, n mấu. */
  const rang = (x0, x1, y, n, c = 11) => { const w = (x1 - x0) / (2 * n - 1), R = []; for (let i = 0; i < n; i++) { const a = x0 + 2 * i * w; R.push([a, y - c, 1.4], [a + w, y - c, 1.4]); if (i < n - 1) R.push([a + w, y, 0.6], [a + 2 * w, y, 0.6]) } return R }
  const VOM = 'M-38 0V-44C-38-66-21-78 0-78C21-78 38-66 38-44V0Z', gach = (l, m) => vach(l.map(([x, y, d]) => `M${x} ${y}h${d}`).join(''), m, 3)
  /** Cờ đuôi nheo bay, chân cán ở (x, y). */
  const coNheo = (x, y, can1, dai1, m, t, pha = 0) => { const A = [], B = []; for (let i = 0; i <= 8; i++) { const u = i / 8, s = S(u * 5 - t * 5 + pha) * 3.4 * u; A.push([x + dai1 * u, y - can1 + 2 + 8.5 * u + s]); B.unshift([x + dai1 * u, y - can1 + 20 - 7 * u + s]) } return vach(`M${x} ${y}V${y - can1}`, GO_DAM, 3) + cham(x, y - can1 - 1, 2.6, M.nghe) + mien('M' + [...A, ...B].map((q) => q.map(f).join(' ')).join('L') + 'Z', m) }
  const moCong = (t) => nay((t - 1.35) / 1.5) * 0.98 * (1 - muot((t - 6) / 0.26))
  Object.assign(NHAN_VAT, {
    tuongthanh: vat('Tường thành', 232, 162, goc([[-118, 0, 2], [-115, -148, 1], ...rang(-116, -76, -148, 3, 12), [-76, -112, 0], ...rang(-66, 66, -112, 6, 11).flatMap((q, i, a) => i === 0 ? [[-66, -112, 0.6], q] : i === a.length - 1 ? [q, [66, -112, 0.6]] : [q]), [76, -112, 0], ...rang(76, 116, -148, 3, 12), [115, -148, 1], [118, 0, 2]].filter((q, i, a) => !i || q[0] !== a[i - 1][0] || q[1] !== a[i - 1][1])), { x: 17, y: -94, to: 1.75 }, () => [
      { lop: 'sau', thu: 3, goc: [-96, -158], ve: '', song: (g, t) => { g.innerHTML = coNheo(-97, -156, 40, 36, M.nghe, t) + coNheo(95, -156, 40, -36, M.nghe, t, 2) } },
      { lop: 'than', thu: 0, goc: [0, -110], ve: vach('M-74-106H74', DA_NHAT, 5) + vach('M-114-141H-78M78-141H114', DA_NHAT, 5) + vach('M-76-108V-1M76-108V-1', DA_DAM, 3) },
      { lop: 'than', thu: 1, goc: [0, -50], ve: gach([[-66, -88, 13], [-58, -70, 12], [-68, -34, 14], [-60, -16, 12], [52, -84, 13], [56, -52, 12], [50, -20, 15], [-110, -96, 12], [-94, -72, 12], [-108, -42, 13], [-92, -18, 12], [84, -92, 13], [98, -64, 12], [84, -34, 13], [97, -14, 12]], DA_DAM) + gach([[-58, -52, 11], [46, -68, 10], [60, -34, 10], [-104, -22, 10], [88, -48, 10], [-90, -90, 9]], DA_NHAT) + [-96, 96].map((x) => hop(x - 3.6, -126, x + 3.6, -108, 3.6, TOI)).join('') },
      { lop: 'than', thu: 2, goc: [0, 0], ve: `<clipPath id="vomthanh"><path d="${VOM}"/></clipPath>` + vach(VOM.slice(0, -1), DA_NHAT, 10, 'style="stroke-linecap:butt"') + mien(VOM, TOI) + `<g clip-path="url(#vomthanh)"><g class="song">${mien('M-40-84H40V-9L34 0L27-9L20 0L13.500-9L7 0L0-9L-7 0L-13.500-9L-20 0L-27-9L-34 0L-40-9Z', GO)}${vach('M-27-84V-9M-13.500-84V-9M0-84V-9M13.500-84V-9M27-84V-9', GO_DAM, 2.6)}${vach('M-40-58H40M-40-24H40', '#5a5148', 6)}${[-34, -20, -7, 7, 20, 34].map((x) => cham(x, -58, 1.7, M.bac) + cham(x, -24, 1.7, M.bac)).join('')}</g></g>`, song: (g, t) => g.querySelector('.song').setAttribute('transform', `translate(0 ${f(-76 * moCong(t))})`) },
    ], { mau: { mau: DA } }),
  })
  Object.assign(CANH, {
    城: {
      lon: LT, dat: 880, D: 9, vai: { thanh: { ai: 'tuongthanh', x: 512 }, ngua: { ai: 'conngua', x: 1200, rieng: 1, lon: 0.56 }, ky: { ai: 'anhco', x: 1200, rieng: 1, lon: 0.47 } },
      dien: ['0.9 thanh nhin xuong', '1.4 thanh nhin ta', '1.5 thanh mat tron 0.5', '2.3 thanh nhin phai', '2.7 ngua nhin ta', '3 ky nhin len', '3.6 ky mat tron 0.7', '4.4 ky mat vui 1', '4.4 thanh nhin xuong', '6.05 thanh mat ngu 0.6', '6.75 thanh nhin ta', '6.85 thanh mat vui 1.3'],
      vao: (t) => muot((t - 3.95) / 1.75),
      sua(the, ta, vai) {
        const p = the.thanh, n = the.ngua, k = the.ky, v = this.vao(ta), w = kep((ta - 1.6) / 2.6), X = tron(1230, 548, w * (1.35 - 0.35 * w) > 1 ? 1 : w * (1.35 - 0.35 * w)) - 30 * v, Y = tron(964, 866, v); nin(vai.thanh.m, p, ta, this.D)
        if (ta > 2.4 && ta < 5.9) { p.gx = tron(p.gx, kep((X - 512) / 330, -0.6, 1), giu(ta, 2.4, 5.9)); p.gy = tron(p.gy, 0.75, giu(ta, 2.4, 5.9)) }
        // Cổng sập xuống, nuốt một cái ực rồi phồng ra.
        p.q += 0.02 * rung(ta, 6.24, 30, 7) + 0.045 * xung(ta, 6.4, 6.75) - 0.03 * xung(ta, 6.72, 7.02)
        const m = vai.ngua.m, co = tron(1, 0.5, v), dang = ta > 1.6 && ta < 5.75 ? 1 : 0, buoc = X - 210 * v; m.x = X; m.y = Y; n.hien = dang ? co : 0; k.hien = n.hien; n.nhinRot = 0; n.mo = k.mo = 1 - muot((ta - 4.95) / 0.75); n.dat = 1 - v
        cuDong(vai.ngua, { chan: { pha: -(buoc / m.s) * 0.115, A: 10, L: 8 } }); n.dy -= 1.6 * Math.abs(S(buoc * 0.02)); n.rot += 1.1 * S(buoc * 0.02)
        DO_CANH.ngoi(the, vai, 'ky', 'ngua', [15, -48], ta, this.D); k.rot += 2 * S(buoc * 0.02 + 0.8); k.tay.T = { c: [-34, -24], k: 0.8 }
      },
      dung(x) { const s = x.el(x.sau, 'g'); return (ta, the, { hien }) => { s.innerHTML = `<g opacity="${kep(hien)}">${E(512, 884, 500, 17, DAT_NEN)}</g>` } },
    },
  })

  /* ================= 京: cung điện tường đỏ mái vàng ================= */
  const VANG = '#e6ab32', VANG_DAM = '#bd7f1f', DO_CUNG = '#b5352b', LK = 4.3
  const maiDuoi = [[66, -98, 1], [82, -86, 16], [115, -82, 1.5], [109, -70, 2], [96, -69, 6]], maiTren = [[8, -157, 2], [48, -157, 2], [54, -167, 2.5], [59, -154, 2], [66, -140, 14], [95, -128, 1.5], [90, -116, 2], [78, -115, 6]]
  const ngoi = (l) => vach(l.map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}M${-a} ${b}L${-c} ${d}`).join(''), VANG_DAM, 2.4)
  Object.assign(NHAN_VAT, {
    cungdien: vat('Cung điện', 230, 167, can([...maiTren, [64, -115, 1], [64, -98, 1], ...maiDuoi, [88, -69, 1], [88, -17, 1], [104, -17, 2], [108, 0, 2]]), { x: 21, y: -106.500, to: 2 }, () => [
      { lop: 'than', thu: 0, goc: [0, 0], ve: mien(goc([[-104, -17, 2], [104, -17, 2], [108, 0.5, 2], [-108, 0.5, 2]]), M.trang) + vach('M-103-10H-26M26-10H103', '#d9cfba', 2.6) + mien(goc([[-22, -17, 1], [22, -17, 1], [28, 0.5, 1], [-28, 0.5, 1]]), '#ece3d0') + vach('M-23-12H23M-24.500-7H24.500M-26-2.500H26', '#cbbfa6', 2) },
      { lop: 'than', thu: 1, goc: [0, -40], ve: hop(-17, -58, 17, -17, 1.5, TOI) + hop(-14.500, -56, -1, -17, 1, VANG) + hop(1, -56, 14.500, -17, 1, VANG) + vach('M-7.800-53V-20M7.800-53V-20M-13-34H-2.500M2.500-34H13', VANG_DAM, 2) + [-74, -52, -30, 30, 52, 74].map((x) => hop(x - 3.4, -69, x + 3.4, -17, 1, '#8e241d')).join('') + [-63, -41, 41, 63].map((x) => hop(x - 6, -53, x + 6, -31, 1, VANG) + vach(`M${x}-52V-32M${x - 5}-42H${x + 5}`, VANG_DAM, 1.8)).join('') + vach('M-87-65H87', M.ngoc, 5) },
      { lop: 'than', thu: 2, goc: [0, -84], ve: mien(can([[0, -98, 0], ...maiDuoi]), VANG) + ngoi([[20, -95, 23, -74], [42, -95, 48, -74], [63, -93, 74, -75]]) + vach('M0-95V-74', VANG_DAM, 2.4) + vach('M-94-71H94', VANG_DAM, 3.4) },
      { lop: 'than', thu: 3, goc: [0, -130], ve: mien(can(maiTren), VANG) + ngoi([[15, -149, 18, -121], [31, -149, 38, -121], [47, -147, 59, -121]]) + vach('M0-149V-121', VANG_DAM, 2.4) + vach('M-76-117H76', VANG_DAM, 3.4) + vach('M-49-153H49', '#f3c65b', 4) },
    ], { mau: { mau: DO_CUNG } }),
    /** Mực du khách: mũ tai bèo, ba lô xanh. */
    dukhach: { ten: 'Mực du khách', cao: 0.9, than: { w: 1, h: 1, seed: 171 }, mat: { y: -62, x: 12, to: 1.2 }, vai: [22, -42], mon: () => [
      { lop: 'sau', thu: 0, goc: [0, -40], vien: 1, ve: mien(outline([[-30, -72, 0.6], [30, -72, 0.6], [43, -54], [44, -20], [32, -10, 0.7], [-32, -10, 0.7], [-44, -20], [-43, -54]]), M.lam) + mien(outline([[-26, -72], [-20, -80], [20, -80], [26, -72]]), M.cham) },
      { lop: 'than', thu: 1, goc: [0, -40], ve: vach('M-19-50C-15-38-15-28-18-18M19-50C15-38 15-28 18-18', M.lam, 7) + vach('M-15.500-33H15.500', M.cham, 3.6) },
      { lop: 'truoc', thu: 2, goc: [0, -92], lac: 0.4, vien: 1, ve: mien('M-26-90C-27-112-18-127 0-128C18-127 27-112 26-90Z', '#f1dfb4') + mien('M-27-97C-38-93-48-86-50-79C-30-86 30-86 50-79C48-86 38-93 27-97Q0-103-27-97Z', '#f1dfb4') + vach('M-27-97Q0-104 27-97', M.cam, 6) }] },
  })
  /** Điện thoại cầm tay, lưng máy quay về phía mình. */
  DO_THEM.dienthoai = (k, tay = 'P', g = 0) => [{ lop: 'cam', thu: 3, tay, vien: 1, ve: `<g transform="rotate(${g})">${hop(-10, -27, 10, 7, 4, M.trang)}${hop(-7.500, -24.500, 1, -16, 2.5, '#5f6a73')}${cham(-3.300, -20.200, 2.300, M.muc)}</g>` }]
  const NHAY = [2.75, 4.85]
  Object.assign(CANH, {
    京: {
      lon: LK, dat: 842, D: 8.8, vai: { cung: { ai: 'cungdien', x: 512 }, khach: { ai: 'dukhach', x: 300, y: 958, lon: 0.66, the: { P: 'cam' }, them: ['dienthoai P 6'] } },
      dien: ['0.9 cung nhin ta', '1 khach nhin len', '1.35 khach nhin ta', '1.5 khach tay P tusuong 0.4', '1.85 khach nhin mayanh', '2.1 cung nhin xuong', '2.45 khach mat vui 0.95', '3.75 khach nhin len', '3.9 cung nhin trai', '4.1 khach nhin mayanh', '4.35 khach mat vui 1.2', '4.35 cung nhin ta', '4.45 cung mat vui 1.2', '5.7 khach tay P xemanh 0.4', '5.9 khach nhin manhinh', '6.4 khach nhun', '6.5 khach mat vui 1.2', '6.3 cung nhin xuongtrai', '7.7 khach nhin ta', '7.7 cung nhin ta'],
      sua(the, ta, vai) {
        const p = the.cung, k = the.khach; nin(vai.cung.m, p, ta, this.D)
        // Lần đầu cung điện chưa kịp cười. Lần hai nó ghé hẳn xuống chen vào khung hình.
        const ghe = giu(ta, 4.15, 5.7, 0.35); p.q -= 0.055 * ghe - 0.03 * rung(ta, 4.2, 16, 5); k.rot += 5 * giu(ta, 1.9, 5.6, 0.4); if (ta > 4 && ta < 5.8) k.rot += 3 * ghe
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), LAP = [[-52, -166, 0, 38], [57, -167, 2.2, 44], [-110, -80, 1.1, 36], [111, -80, 3.2, 40], [30, -140, 4.3, 32], [-90, -124, 5.2, 34]]
        return (ta, the, { hien }) => {
          const h = kep(hien), C1 = x.vai.cung.m, P = x.vai.khach.m; s.innerHTML = `<g opacity="${h}">${E(512, 850, 496, 16, DAT_NEN)}</g>`
          let d = LAP.map(([a, b, i, r]) => { const [X, Y] = C1.raSan(the.cung, [a, b]); return sao(X, Y, r * Math.max(0, S(ta * 2.3 + i)) ** 2 * h * giu(ta, 1.1, 8.3), M.trang) }).join('')
          for (const t of NHAY) { const u = ta - t; if (u > -0.02 && u < 0.5) { const c = the.khach.tay.P.o ?? the.khach.tay.P.c, [X, Y] = P.raSan(the.khach, [c[0] - 3, c[1] - 20]), k = kep(1 - u / 0.42); d += `<path d="M0 0H1024V1024H0Z" fill="#fffef8" opacity="${f(k * k * 7) / 10}"/>` + sao(X, Y, 190 * nay(u / 0.12) * k, M.trang) + cham(f(X), f(Y), f(46 * k), M.trang) } }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 园: công viên, cầu trượt ================= */
  const LV = 3.9, MANG = tuyen([[-22, -80], [6, -82], [22, -20], [96, -12]]), XV = 428, YV = 868
  const mang = (a, b, n = 22) => Array.from({ length: n + 1 }, (_, i) => { const q = MANG(i / n); return [q.x - q.ty * a, q.y + q.tx * a] }).concat(Array.from({ length: n + 1 }, (_, i) => { const q = MANG(1 - i / n); return [q.x - q.ty * b, q.y + q.tx * b] }))
  const dMang = (a, b) => 'M' + mang(a, b).map((q) => q.map(f).join(' ')).join('L') + 'Z', canhMang = mang(-6, 7)
  Object.assign(NHAN_VAT, {
    cautruot: vat('Cầu trượt', 196, 186, goc([[-50, -186, 6], [-1, -142, 4], [-1, -135, 3], [-20, -135, 1], [-20, -86, 1], ...canhMang.slice(1, 23).map((q) => [...q, 0]), ...canhMang.slice(23, 45).map((q) => [...q, 0]), [-22, -66, 0], [-22, 0, 1], [-80, 0, 1], [-80, -135, 1], [-99, -135, 3], [-99, -142, 4]]), { giua: -50, x: 14, y: -153, to: 1.8 }, () => [
      { lop: 'than', thu: 0, goc: [-50, 0], ve: hop(-76, -136, -22, -78, 1, '#fbe6b4') + hop(-73, -72, -27, 0.5, 0, '#e3c48c') + hop(-81, -136, -73, 0.5, 2, GO_DAM) + hop(-27, -136, -19, 0.5, 2, GO_DAM) + vach('M-73-56H-27M-73-39H-27M-73-22H-27', GO, 5.5) + hop(-84, -80, -16, -71, 2, GO) },
      { lop: 'than', thu: 1, goc: [-20, -78], ve: mien(dMang(-6, 7), M.nghe) + vach('M' + mang(6, 6).slice(0, 23).map((q) => q.map(f).join(' ')).join('L'), NGHE_DAM, 4) + vach('M58-14V-1', GO_DAM, 6) },
      { lop: 'than', thu: 0, goc: [-50, -150], ve: mien(goc([[-99, -142, 2], [-1, -142, 2], [-1, -135, 3], [-99, -135, 3]]), '#a94f22') },
    ], { mau: { mau: M.cam } }),
  })
  const buiHoa = (X, Y, k, m) => `<g transform="translate(${f(X)} ${Y}) scale(${k.toFixed(3)})">${mien(outline([[-74, 0, 0.3], [-80, -26], [-58, -50], [-32, -62], [-4, -78], [30, -64], [56, -54], [80, -28], [72, 0, 0.3]]), '#4d7a40')}${[[-50, -26], [-22, -44], [4, -20], [14, -56], [44, -34], [-66, -8], [36, -8]].map(([a, b], i) => [0, 1, 2, 3, 4].map((j) => cham(f(a + C(j * 1.257) * 6.5), f(b + S(j * 1.257) * 6.5), 5, m[i % m.length])).join('') + cham(a, b, 4, M.nghe)).join('')}</g>`
  const gheDa = (X, Y, k) => `<g transform="translate(${X} ${Y}) scale(${k.toFixed(3)})">${E(0, 0, 84, 7, DAT_NEN)}${hop(-58, -34, -40, 0, 3, '#928d83')}${hop(40, -34, 58, 0, 3, '#928d83')}${hop(-78, -48, 78, -31, 6, '#b9b4a8')}</g>`
  Object.assign(CANH, {
    园: {
      lon: LV, dat: YV, D: 8.4, vai: { cay: { ai: 'caytaotron', x: 556, y: 806, lon: 0.76 }, thong: { ai: 'caythong', x: 800, y: 806, lon: 0.66 }, truot: { ai: 'cautruot', x: XV }, em: { ai: 'emtrai', x: 280, y: 560, rieng: 1, lon: 0.76 } },
      dien: ['0.9 truot nhin xuong', '1 cay nhin phai', '1.1 thong nhin trai', '1.5 em nhin ta', '1.9 em nhin phai', '2.5 em mat vui 1.4', '2.55 truot mat vui 1.2', '3.7 truot nhin phai', '3.9 thong mat vui 1', '4.2 em nhin ta', '4.3 em mat vui 1.6', '4.4 cay mat vui 1', '5.6 truot nhin ta', '5.7 truot mat vui 1', '6.4 em nhin truot', '7.2 em nhin ta', '7 cay nhin ta', '7.1 thong nhin ta'],
      sua(the, ta, vai) {
        const c = the.truot, p = the.em, m = vai.em.m, T = 2.45, u = kep((ta - T) / 1.25), s = u * u * (0.7 + 0.3 * u), v = kep((ta - T - 1.25) / 0.42); nin(vai.truot.m, c, ta, this.D); c.dat = 0; the.cay.nhinRot *= 0.4; the.thong.nhinRot *= 0.4
        c.rot += 0.6 * S(ta * 24) * giu(ta, T + 0.1, T + 1.3, 0.15); c.q += 0.012 * rung(ta, T + 1.25)
        const q = MANG(s), [X, Y] = vai.truot.m.raSan(c, [q.x, q.y + 1]), A = Math.atan2(q.ty, q.tx) * 180 / PI, ra = v > 0
        const lo = nay((ta - 1.2) / 0.4), x0 = XV - 50 * LV, y0 = YV - 80 * LV, buoc = len(ta, 2.05, 0.35)
        if (ta < T) { m.x = tron(x0, XV - 24 * LV, buoc); m.y = y0 + 2 } else { m.x = X; m.y = Y }
        if (ra) { m.x += 34 * v; m.y = tron(Y, 902, v * v) - 46 * S(v * PI) }
        p.hien = lo * (1 - muot((ta - 7.95) / 0.3)); p.rot += ta < T ? -8 * len(ta, 2.1, 0.35) : tron(A * 0.42 - 8, 0, muot(v)); p.nhinRot *= 0.4; p.dat = ta < T ? 0 : ra ? v : 0; if (ta >= T && !ra) p.chan = (i, k) => [k[0] + 15, k[1] - 2]
        p.q += 0.16 * rung(ta, T + 1.67, 18, 6)
        const tay = len(ta, 2.15, 0.3) * (1 - len(ta, 5.9, 0.4)), l = S(ta * 13) * 3 * giu(ta, T, 5.7); for (const [t, z] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [z * (39 + l), -98 - z * l], k: 0.6, dai: 66 }, tay)
        p.dy -= 13 * Math.abs(S((ta - 4.35) * 6.4)) * (ta > 4.35 && ta < 5.33 ? 1 : 0)
      },
      dung(x) {
        for (const q of x.vai.cay.m.mon) if (q.lop !== 'than' || q.thu) q.ve.includes('circle') && (q.sang = () => 0)
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), c = x.vai.truot.m; s.innerHTML = `<g opacity="${h}">${mien('M-10 806Q250 776 520 790T1034 780V1034H-10Z', '#a9bd8c')}${E(470, 872, 420, 17, '#93a977')}</g>`
          g.innerHTML = `<g transform="matrix(${c.maTran(the.truot).map((v) => v.toFixed(3)).join(' ')})" opacity="${h > 0.95 ? 1 : 0}">${mien(dMang(1.5, 7), M.nghe)}${vach('M' + mang(6, 6).slice(0, 23).map((q) => q.map(f).join(' ')).join('L'), NGHE_DAM, 3)}</g>` + (z > 0.01 ? buiHoa(120, 978, 1.05 * z, [M.hong, M.trang]) + gheDa(388, 972, 1.7 * z) + buiHoa(664, 984, 1.2 * z, [M.trang, M.hongNhat]) : '')
        }
      },
    },
  })

  /* ================= 国: ba lá cờ trên quả địa cầu ================= */
  const VCO = '#ffd23c', DO_CO = '#d5271e', saoD = (cx, cy, r, g = 0) => Array.from({ length: 10 }, (_, i) => { const k = i % 2 ? r * 0.382 : r, a = (i * PI) / 5 + g; return [cx + S(a) * k, cy - C(a) * k] })
  /** Ba lá cờ tỉ lệ 2:3, vẽ trên lưới 30 x 20: vn, cn, jp. Trả về chuỗi SVG, góc trên sát cán ở (0, 0). */
  DO_CANH.laCo3 = (nuoc, w, t) => {
    const h = (w * 2) / 3, q = ([X, Y]) => { const u = X / 30, v = Y / 20; return [w * (u - 0.02 * u * S(u * 5 - t * 4.2)), h * v + h * 0.09 * Math.min(1, u * 1.6) * (S(u * 5.4 - t * 4.2 - v * 0.5) + 0.25 * u)] }, d = (P) => 'M' + P.map((p) => q(p).map(f).join(' ')).join('L') + 'Z', N = 14
    const la = d([...Array.from({ length: N + 1 }, (_, i) => [(30 * i) / N, 0]), ...Array.from({ length: N + 1 }, (_, i) => [30 - (30 * i) / N, 20])])
    if (nuoc === 'vn') return mien(la, DO_CO) + mien(d(saoD(15, 10, 6)), VCO)
    if (nuoc === 'jp') return mien(la, M.trang) + mien(d(Array.from({ length: 28 }, (_, i) => [15 + 6 * C((i * PI) / 14), 10 + 6 * S((i * PI) / 14)])), '#bc1a35')
    return mien(la, DO_CO) + mien(d(saoD(5, 5, 3)), VCO) + [[10, 2], [12, 4], [12, 7], [10, 9]].map(([x, y]) => mien(d(saoD(x, y, 1, Math.atan2(5 - x, y - 5))), VCO)).join('')
  }
  const LC = 4.15, RC = 75, XC = 512, YC = 958 - RC * LC, CO = [['vn', -49, 2.45], ['cn', -15, 4.2], ['jp', 19, 5.95]]
  // Đất liền: mấy mảng tự nghĩ ra, không theo bản đồ nào.
  const DAT_LIEN = [[-0.5, 0.42, 0.52, 0.34, 3], [0.35, -0.38, 0.4, 0.44, 5], [1.55, 0.2, 0.46, 0.5, 8], [2.6, -0.5, 0.6, 0.26, 2], [2.75, 0.62, 0.42, 0.24, 6], [3.8, 0.05, 0.42, 0.42, 9], [4.75, -0.55, 0.4, 0.28, 4], [4.9, 0.55, 0.44, 0.3, 7]].map(([lo, la, a, b, s]) => Array.from({ length: 11 }, (_, i) => { const g = (i / 11) * 2 * PI, k = 1 + 0.24 * S(g * 2 + s) + 0.16 * S(g * 3 + s * 1.7); return [lo + C(g) * a * k, la + S(g) * b * k] }))
  const quayCau = (t) => 3.4 - 3.4 * (1 - kep(t / 2)) ** 2.2
  Object.assign(NHAN_VAT, {
    diacau: vat('Quả địa cầu', 150, 150, outline(Array.from({ length: 20 }, (_, i) => [S((i * PI) / 10) * RC, -RC - C((i * PI) / 10) * RC])), { x: 21, y: -80, to: 2.7 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -75], ve: '', song: (g, t) => { const a = quayCau(t); g.innerHTML = DAT_LIEN.map((P) => { const L0 = ((((P.reduce((s, q) => s + q[0], 0) / P.length + a) % (2 * PI)) + 3 * PI) % (2 * PI)) - PI - P.reduce((s, q) => s + q[0], 0) / P.length; let thay = 0; const R = P.map(([lo, la]) => { const l = lo + L0; if (Math.abs(l) < 1.5) thay = 1; const k = kep(l, -PI / 2, PI / 2); return [S(k) * C(la) * (RC + 1), -RC - S(la) * (RC + 1), 1] }); return thay ? mien(outline(R), '#7fae62') : '' }).join('') } },
    ], { mau: { mau: '#4f8fbf' } }),
  })
  const tren = (g, r = 0) => [XC + S((g * PI) / 180) * (RC * LC + r), YC - C((g * PI) / 180) * (RC * LC + r)]
  Object.assign(CANH, {
    国: {
      lon: LC, dat: 958, D: 9.6, vai: { cau: { ai: 'diacau', x: XC }, muc: { x: 400, y: 330, rieng: 1, lon: 0.46 } },
      dien: ['0.9 cau nhin phai', '1.5 cau nhin len', '1.75 muc nhin trai', '2.45 cau mat ngu 0.3', '2.9 muc nhin phai', '3 cau nhin trenphai', '3.65 muc nhin trai', '4.2 cau mat ngu 0.3', '4.65 muc nhin phai', '5.4 muc nhin trai', '5.95 cau mat ngu 0.3', '6.4 muc nhin phai', '7.1 muc nhin ta', '7.2 cau nhin ta', '7.25 muc vay P 3', '7.4 cau mat vui 1.3', '7.6 muc mat vui 1'],
      goc: (t) => tron(tron(tron(-31, 3, muot((t - 2.95) / 0.75)), 37, muot((t - 4.7) / 0.75)), 49, muot((t - 6.45) / 0.55)),
      sua(the, ta, vai) {
        const c = the.cau, p = the.muc, m = vai.muc.m, g = this.goc(ta), [X, Y] = tren(g); nin(vai.cau.m, c, ta, this.D, 0.5); c.dat = 0.9
        for (const [, , t] of CO) c.q += 0.035 * rung(ta, t, 22, 7)
        const roi = kep((ta - 1.15) / 0.42), di = Math.max(giu(ta, 2.95, 3.72, 0.12), giu(ta, 4.7, 5.47, 0.12), giu(ta, 6.45, 7.02, 0.12)); m.x = X; m.y = Y + 6 - 380 * (1 - roi) ** 2 * (ta < 2 ? 1 : 0)
        const q = ((g + 31) * PI / 180) * RC * LC / m.s; diBo(p, q, di, 30); p.dx -= q; p.hien = ta < 1.15 ? 0 : 1 - muot((ta - 9.05) / 0.3); p.rot += g * 0.4; p.dat = 0; p.q += 0.16 * rung(ta, 1.57, 18, 6); if (ta < 1.55) p.mat = 'vui'
        // Giơ cờ cao, cắm phập xuống.
        CO.forEach(([, a, t]) => { const u = ta - t; if (u < -0.75 || u > 0.35) return; const cao = u < 0 ? 62 * muot((u + 0.75) / 0.35) * (1 - kep((u + 0.14) / 0.14) ** 2) : 0, [x0, y0] = tren(a), k = giu(ta, t - 0.75, t + 0.35, 0.2); tayToi(vai, the, 'muc', 'T', [x0 + S(a * PI / 360) * 95 + 4, y0 - 82 - cao], k, { k: 0.5 }); p.q -= 0.05 * kep(cao / 62); p.q += 0.1 * xung(ta, t - 0.06, t + 0.22) })
      },
      dung(x) {
        const s = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          s.innerHTML = CO.map(([n, a, t]) => { const u = ta - t; if (u < -0.62) return ''; const cao = u < 0 ? 62 * muot((u + 0.75) / 0.35) * (1 - kep((u + 0.14) / 0.14) ** 2) : 0, z = nay((u + 0.62) / 0.25) * kep(hien), mo = nay((u - 0.42) / 0.5) * (ta > 9 ? kep(hien) : 1), [X, Y] = tren(a), lac = 5 * rung(ta, t, 26, 6)
            return `<g transform="translate(${f(X)} ${f(Y + 12 - cao)}) rotate(${f(a * 0.42 + lac)}) scale(${z.toFixed(3)})">${vach('M0 0V-208', GO_DAM, 9)}${cham(0, -212, 8, M.nghe)}<g transform="translate(4 -206) scale(${mo.toFixed(3)} 1)">${mo > 0.02 ? DO_CANH.laCo3(n, 142, ta + a) : ''}</g></g>` }).join('')
        }
      },
    },
  })

  /* ================= 界: vạch đỏ giữa hai nền ================= */
  Object.assign(CANH, {
    界: {
      lon: 5.7, dat: 730, D: 8.6, vai: { trai: { ai: 'emtrai', x: 236 }, phai: { ai: 'emgai', x: 762 } },
      dien: ['0.9 trai nhin phai', '1 phai nhin trai', '1.55 trai nhin xuongphai', '1.7 phai nhin ta', '2.55 phai nhin xuongtrai', '2.75 trai mat tron 1', '2.8 phai mat tron 1.1', '3.35 trai giatminh', '4.1 trai nhin phai', '4.3 phai nhin trai', '4.5 phai mat vui 1', '4.7 trai mat vui 0.7', '5.4 trai nhin xuongphai', '5.5 phai nhin xuongtrai', '6.15 trai mat tron 0.5', '6.6 trai nhin phai', '6.65 phai nhin trai', '6.75 trai mat vui 1.4', '6.8 phai mat vui 1.4', '6.85 phai nhun', '6.9 trai nhun', '8.1 trai nhin ta', '8.1 phai nhin ta'],
      /** Chân thò ra tới đâu: 1 là vừa chạm vạch. */
      tho: (t) => 1.5 * (0.35 * len(t, 1.75, 0.35) + 0.65 * len(t, 2.2, 0.4)) * (1 - muot((t - 3.35) / 0.16)) + 1.04 * len(t, 5.6, 0.5) * (1 - muot((t - 6.22) / 0.13)),
      sua(the, ta) {
        const p = the.trai, k = this.tho(ta), go = xung(ta, 2.62, 2.8) + xung(ta, 2.86, 3.04); p.rot += 5.5 * kep(k) - 9 * xung(ta, 3.35, 4) - 6 * xung(ta, 6.22, 6.7); p.dx += 7 * kep(k) - 8 * giu(ta, 3.35, 5.5, 0.2) * 1; p.vach = k
        if (k > 0.01) p.chan = (i, c) => (i === 3 ? [c[0] + 49 * k, c[1] - 9 * S(kep(k) * PI) - 6 * go] : c); the.phai.rot += 4 * giu(ta, 2.7, 4.1, 0.2)
      },
      dung(x) {
        const s = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const h = muot(hien), w = 512 * h, sang = Math.max(nhapDo(2.62, 4.4)(ta), 0.95 * nhapDo(6, 6.85)(ta)), r = 13 + 7 * sang; if (h < 0.01) return void (s.innerHTML = '')
          s.innerHTML = `${mien(`M${f(512 - w)} 0H512V1024H${f(512 - w)}Z`, '#a5bd90')}${mien(`M512 0H${f(512 + w)}V1024H512Z`, '#efcd74')}${E(236, 733, 140, 17, '#8faa79')}${E(762, 733, 150, 17, '#dcb658')}${sang > 0.02 ? hop(512 - 46, -20, 512 + 46, 1044, 0, '#f4a093', `opacity="${f(sang * 8) / 10}"`) : ''}${mien(`M${f(512 - r)} -10L${f(512 + r - 1)} -10L${f(512 + r)} 520L${f(512 + r - 2)} 1034H${f(512 - r)}L${f(512 - r + 2)} 480Z`, sang > 0.5 ? '#ea2a1c' : M.son)}`
        }
      },
    },
  })

  /* ================= 府: cổng dinh phủ ================= */
  const NGOI = '#48626b', NGOI_DAM = '#33484f', TUONG = '#f1e5cc', LP = 4.1, DA_SU = '#a5a297', DA_SU_DAM = '#7f7c72'
  const maiPhu = [[0, -158, 0], [42, -158, 2], [48, -170, 2.5], [54, -154, 2], [62, -138, 16], [94, -127, 1.5], [88, -115, 2], [74, -115, 6]], moPhu = (t) => nay((t - 1.5) / 0.9) * (1 - muot((t - 8.2) / 0.35))
  const canhPhu = (s) => mien(`M0 0V-84H${-s * 30}V0Z`, '#6f3a22') + vach(`M${-s * 2.5}-81H${-s * 28}V-3H${-s * 2.5}Z`, '#8d5232', 2.4) + [-70, -52, -34, -16].map((y) => [8, 15, 22].map((x) => cham(-s * x, y, 2.1, M.nghe)).join('')).join('')
  Object.assign(NHAN_VAT, {
    congphu: vat('Cổng dinh phủ', 238, 170, can([...maiPhu, [56, -115, 1], [56, -83, 0], [120, -83, 2], [120, -71, 2], [115, -70, 1], [115, 0, 1]]), { x: 20, y: -104, to: 1.9 }, () => [
      { lop: 'than', thu: 0, goc: [0, 0], ve: doi(() => hop(57, -72, 115, 0.5, 0, TUONG) + hop(57, -12, 115, 0.5, 0, '#d3c5a6') + vach('M60-74H117', NGOI_DAM, 3) + vach([66, 76, 86, 96, 106].map((x) => `M${x}-82V-76`).join(''), NGOI_DAM, 2.2)) },
      { lop: 'than', thu: 1, goc: [0, 0], ve: hop(-56, -86, 56, 0.5, 0, TUONG) + hop(-31, -85, 31, 0.5, 0, TOI) + doi(() => hop(33, -92, 43, 0.5, 1, '#8b4a2b')) + hop(-56, -92, 56, -85, 1, '#8b4a2b') + `<g class="cp" transform="translate(-30 0)">${canhPhu(-1)}</g><g class="cp" transform="translate(30 0)">${canhPhu(1)}</g>` + hop(-38, -5, 38, 1, 1, DA_SU), song: (g, t) => { const c = C(moPhu(t) * 1.78); g.querySelectorAll('.cp').forEach((e, i) => e.setAttribute('transform', `translate(${i ? 30 : -30} 0) scale(${f(c * 100) / 100} 1)`)) } },
      { lop: 'than', thu: 2, goc: [0, -140], ve: mien(can(maiPhu), NGOI_DAM) + vach([[0, 0], [15, 19], [30, 39], [45, 60]].map(([a, b]) => `M${a}-150L${b}-120M${-a}-150L${-b}-120`).join(''), NGOI, 3) + vach('M-44-154H44', '#6c8790', 4.4) + vach('M-73-116.500H73', '#8b4a2b', 3.4) },
    ], { mau: { mau: NGOI } }),
    sutuda: vat('Sư tử đá', 74, 112, goc([[-36, 0, 2], [-36, -20, 2], [-27, -20, 2], [-29, -44, 8], [-34, -52, 6], [-38, -66, 8], [-36, -82, 8], [-29, -96, 8], [-16, -107, 8], [0, -112, 8], [16, -107, 8], [29, -96, 8], [36, -82, 8], [38, -66, 8], [34, -52, 6], [29, -44, 8], [27, -20, 2], [36, -20, 2], [36, 0, 2]]), { x: 11, y: -78, to: 1.7 }, () => [
      { lop: 'than', thu: 0, goc: [0, -10], ve: hop(-36, -20, 36, 0.5, 2, DA_SU_DAM) + vach('M-28-10H28', DA_SU, 3) + vach('M-9-36V-24M9-36V-24M0-44V-22', DA_SU_DAM, 3) },
      { lop: 'than', thu: 1, goc: [0, -76], ve: [[-31, -58], [-33, -74], [-28, -90], [-15, -101], [0, -105], [15, -101], [28, -90], [33, -74], [31, -58]].map(([x, y]) => cham(x, y, 7.5, DA_SU_DAM) + vach(`M${x - 3} ${y}Q${x - 3} ${y - 4} ${x + 1} ${y - 3}Q${x + 4} ${y} ${x} ${y + 2}`, DA_SU, 2)).join('') },
      { lop: 'mat', thu: 2, goc: [0, -66], ve: mien(outline([[-7, -69], [7, -69], [4, -62], [-4, -62]]), '#5d5a52') + vach('M-10-55Q-5-51 0-56Q5-51 10-55', '#5d5a52', 2.6) },
    ], { mau: { mau: DA_SU } }),
    /** Mực lính gác thời xưa: nón dấu, áo nẹp, cầm giáo tay phải. */
    linhgac: { ten: 'Mực lính gác', cao: 0.9, than: { w: 1, h: 1, seed: 173 }, mat: { y: -62, x: 12, to: 1.2 }, vai: [22, -42], tuThe: { P: 'cam' }, tay: { mau: { ao: '#a8583a' } }, mon: () => [
      { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, '#a8583a') + mien('M-11-48L0-6L11-48Z', M.kem) + vach('M-40-20Q0-13 40-20', M.nghe, 5.5) },
      { lop: 'truoc', thu: 1, goc: [0, -90], lac: 0.3, vien: 1, ve: mien('M-41-84C-26-100-12-116 0-131C12-116 26-100 41-84Q0-74-41-84Z', '#d9ae55') + vach('M-41-84Q0-74 41-84M-21-105Q0-99 21-105', NGHE_DAM, 3) + mien('M-3.500-130L3.500-130L6-141Q0-147-6-141Z', M.cam) },
      { lop: 'cam', thu: 2, tay: 'P', vien: 1, ve: vach('M0 44V-96', M.nau, 4.4) + mien('M-6.500-97L0-122L6.500-97L0-91Z', '#b4bfc1') + mien(outline([[-4, -92], [4, -92], [8, -82], [0, -77], [-8, -82]]), M.cam) }] },
  })
  Object.assign(CANH, {
    府: {
      lon: LP, dat: 852, D: 8.8, vai: { cong: { ai: 'congphu', x: 512 }, su1: { ai: 'sutuda', x: 104, y: 884, lon: 0.5 }, su2: { ai: 'sutuda', x: 920, y: 884, lon: 0.5 }, g1: { ai: 'linhgac', x: 236, y: 926, lon: 0.55 }, g2: { ai: 'linhgac', x: 772, y: 926, lon: 0.55 }, quan: { ai: 'quan', x: 512, y: 850, rieng: 1, lon: 0.61 } },
      dien: ['0.9 cong nhin xuong', '0 su1 mat ngu 2.95', '0 su2 mat ngu 2.95', '1.4 cong mat tron 0.6', '2.1 cong nhin xuong', '2.5 g1 giatminh', '2.5 g2 giatminh', '2.95 su1 nhin phai', '2.95 su2 nhin trai', '4.7 su1 mat ngu 4', '4.7 su2 mat ngu 4', '3.9 g1 nhin quan', '3.9 g2 nhin quan', '4.2 g1 gat', '4.2 g2 gat', '4.3 quan nhin trai', '4.7 quan nhin phai', '5.15 quan nhin ta', '5.3 quan gat', '5.4 quan mat vui 1.2', '5.4 cong nhin ta', '5.5 cong mat vui 1.2', '5 g1 nhin ta', '5 g2 nhin ta'],
      sua(the, ta, vai) {
        nin(vai.cong.m, the.cong, ta, this.D); for (const k of ['su1', 'su2']) { nin(vai[k].m, the[k], ta, this.D); the[k].gx *= 0.9 }
        for (const k of ['g1', 'g2']) { the[k].nhinRot *= 0.4; the[k].q -= 0.03 * giu(ta, 2.6, 8.2) }
        // Quan hiện ra từ bóng tối trong cổng, bước xuống sân.
        const p = the.quan, u = kep((ta - 2.55) / 1.5); p.mo = muot(u / 0.3); p.hien = u > 0 ? tron(0.74, 1, u) * (1 - muot((ta - 8.25) / 0.35)) : 0; dat(vai, the, 'quan', 512 + 5 * S(ta * 8) * giu(ta, 2.6, 4), tron(848, 956, muot(u)), u * 250, giu(ta, 2.55, 4.1, 0.15), 26); p.dat = u
      },
      dung(x) { const s = x.el(x.sau, 'g'); return (ta, the, { hien }) => { s.innerHTML = `<g opacity="${kep(hien)}">${mien('M330 846H694L770 1034H254Z', '#d9ccb0')}</g>` } },
    },
  })

  /* ================= 市: chợ ba sạp ================= */
  const LM = 3.95, caChep = (x, y, m, k = 1, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${k})">${mien(outline([[-15, 0], [-6, -7], [5, -5], [11, -1, 0.6], [18, -7, 0.4], [17, 0, 0.6], [18, 7, 0.4], [11, 1, 0.6], [5, 5], [-6, 7]]), m)}${cham(-9, -1.5, 1.6, M.trang)}</g>`
  const boRau = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${mien(outline([[-3, 9, 0.5], [-5, -2], [-14, -8], [-13, -19], [-4, -17], [0, -24], [5, -17], [13, -19], [14, -8], [5, -2], [3, 9, 0.5]]), M.luc)}${vach('M0 8V-14M-1-2L-8-12M1-2L8-12', '#dfe8c4', 2.4)}</g>`
  const caRot = (x, y, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g})">${vach('M0-7L-4-15M0-7V-17M0-7L4-15', M.luc, 2.6)}${mien(outline([[-5, -7], [5, -7], [3, 5], [0, 13, 0.4], [-3, 5]]), M.cam)}</g>`
  const quaTron = (x, y, r, m) => cham(x, y, r, m) + vach(`M${x} ${y - r + 1.500}l2-4`, '#46703a', 2)
  /** Một sạp: mái bạt màu m có mắt, quầy nghiêng bày hàng. */
  const sap = (ten, m, dam1, hang) => vat(ten, 80, 146, goc([[-31, -146, 3], [31, -146, 3], [41, -107, 2], [40, -98, 3], [36, -98, 1], [36, 0, 1], [-36, 0, 1], [-36, -98, 1], [-40, -98, 3], [-41, -107, 2]]), { x: 13, y: -124, to: 1.75 }, () => [
    { lop: 'than', thu: 0, goc: [0, -60], ve: hop(-33, -100, 33, -40, 0, '#f3e2bd') + doi(() => hop(32, -100, 36.500, 0, 1, GO_DAM)) + mien('M-35-50H35L39-22H-39Z', GO) + hop(-39, -23, 39, 0.5, 2, GO_DAM) + vach('M-20-19V-4M0-19V-4M20-19V-4', '#63361f', 2.4) },
    { lop: 'than', thu: 1, goc: [0, -100], ve: Array.from({ length: 6 }, (_, i) => mien(`M${f(-41 + i * 13.67)}-108h13.670v6q-6.800 9-13.670 0Z`, i % 2 ? m : M.trang)).join('') + vach('M-41-108H41', dam1, 2.4) },
    { lop: 'than', thu: 2, goc: [0, -36], ve: hang },
  ], { mau: { mau: m } })
  Object.assign(NHAN_VAT, {
    saprau: sap('Sạp rau', '#4f8a55', '#386640', boRau(-26, -40, 0.9) + boRau(-9, -41, 0.95) + cham(10, -40, 9, '#9cc07a') + cham(26, -39, 9, '#8db56c') + vach('M4-42Q10-46 15-39M20-41Q26-45 31-38', '#dfe8c4', 2) + caRot(-22, -28, 62) + caRot(-2, -28, 66) + caRot(19, -28, 60)),
    sapqua: sap('Sạp quả', '#d58a35', '#a9651d', [-27, -13, 1].map((x) => quaTron(x, -38, 7.500, M.son)).join('') + quaTron(-20, -48, 7.500, M.son) + quaTron(-6, -48, 7.500, M.son) + [13, 26].map((x) => quaTron(x, -39, 7, '#f0b13a')).join('') + quaTron(20, -49, 7, '#f0b13a') + E(-18, -26, 15, 9, '#46803f') + vach('M-27-30Q-24-26-27-22M-18-34Q-15-26-18-18M-9-31Q-6-26-9-21', '#2f5d30', 2.4) + mien(outline([[3, -30], [14, -23], [27, -25], [34, -33, 0.5], [32, -20], [18, -14], [6, -20]]), '#f2cd4b')),
    sapca: sap('Sạp cá', M.lam, '#3f6d90', mien('M-34-49H34L37-24H-37Z', '#e8f2f4') + caChep(-14, -42, M.cam, 1.05) + caChep(18, -40, '#5d7f9b', 0.95) + caChep(-16, -29, '#5d7f9b', 0.95) + caChep(16, -28, M.cam, 1.05)),
  })
  /** Giỏ tre đi chợ, quai nằm ở gốc (0, 0). day: [rau, quả, cá] đã có tới đâu. */
  const gioCho = (day, t) => { const [a, b, c] = day; return (a > 0 ? `<g transform="translate(-24 ${f(58 + 18 * (1 - a))}) rotate(-14) scale(2.7)">${boRau(0, 0)}</g>` : '') + (c > 0 ? `<g transform="translate(20 ${f(50 + 14 * (1 - c))}) rotate(${f(64 + 9 * S(t * 15) * c * (S(t * 2.6) > 0 ? 1 : 0.15))}) scale(2.7)">${caChep(0, 0, M.cam)}</g>` : '') + (b > 0 ? `<g transform="translate(2 ${f(60 + 14 * (1 - b))}) scale(2.6)">${quaTron(0, 0, 7.500, M.son)}</g>` : '') + vach('M-46 66C-40-22 40-22 46 66', GO_DAM, 8) + mien(goc([[-54, 62, 4], [54, 62, 4], [40, 122, 12], [-40, 122, 12]]), '#d0a15c') + vach('M-50 80H50M-46 98H46', GO, 5) + vach('M-26 66L-20 118M0 66V118M26 66L20 118', GO, 4) + vach('M-54 64H54', GO_DAM, 9) }
  const MUA = [[3.15, 206, 530], [5.1, 520, 586], [7.05, 844, 630]]
  NHIN.canrau = [0.9, 0.35]
  Object.assign(CANH, {
    市: {
      lon: LM, dat: 770, D: 9.8, vai: { rau: { ai: 'saprau', x: 178 }, qua: { ai: 'sapqua', x: 512 }, ca: { ai: 'sapca', x: 846 }, ban: { ai: 'laiban', x: 146, y: 646, rieng: 1, lon: 0.5, the: { T: 'nghi' } }, me: { ai: 'me', x: -110, y: 940, rieng: 1, lon: 0.6, the: { P: 'keo' } } },
      dien: ['0.9 rau nhin phai', '1 ca nhin trai', '1.1 qua nhin trai', '1.35 ban nhin canrau', '2.35 ban nhin me', '2.45 ban mat vui 0.9', '2.5 me nhin ban', '3.2 me mat vui 0.7', '3.3 rau mat vui 1', '3.9 me nhin phai', '4 rau nhin phai', '4.4 me nhin len', '4.55 qua nhin xuong', '5.2 qua mat vui 1', '5.2 me mat vui 0.6', '5.9 me nhin phai', '6 qua nhin phai', '6.4 me nhin len', '6.4 ca nhin xuong', '7.15 ca mat vui 1', '7.6 me nhin xuongtrai', '7.75 me mat tron 0.7', '8.5 me nhin ta', '8.55 me mat vui 1', '8 rau nhin ta', '8.1 qua nhin ta', '8.2 ca nhin ta', '4.3 ban nhin ta', '6 ban vay P 3', '8.6 rau mat vui 0.9', '8.7 qua mat vui 0.9', '8.8 ca mat vui 0.8'],
      di: (t) => tron(tron(tron(-120, 318, muot((t - 0.95) / 1.5)), 590, muot((t - 3.75) / 0.95)), 806, muot((t - 5.7) / 0.95)),
      sua(the, ta, vai) {
        for (const k of ['rau', 'qua', 'ca']) nin(vai[k].m, the[k], ta, this.D); MUA.forEach(([t], i) => { const p = the[['rau', 'qua', 'ca'][i]]; p.q += 0.05 * xung(ta, t - 0.3, t) - 0.05 * xung(ta, t, t + 0.3) })
        const X = this.di(ta), dang = kep(Math.abs(this.di(ta + 0.03) - this.di(ta - 0.03)) / 6), p = the.me; dat(vai, the, 'me', X, 940, X, dang, 34); p.hien = ta > 0.9 ? 1 - muot((ta - 9.3) / 0.3) : 0; p.q += 0.05 * MUA.reduce((s, [t]) => s + rung(ta, t + 0.42, 18, 7), 0)
        const b = the.ban, k = nay((ta - 1) / 0.4) * (1 - muot((ta - 9.3) / 0.3)); b.hien = k > 0.01 ? 1 : 0; b.dy += 60 * (1 - k); b.dat = 0; const g = giu(ta, 1.5, 3.1, 0.3); b.tay.P = phaTay(b.tay.P, { c: [50, -52], k: 0.6 }, g)
      },
      dung(x) {
        khuat(x, ['ban'], `M0 0H1024V${770 - 50 * LM}H0Z`); const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), c = document.createElementNS(NS, 'g'); x.vai.me.m.g.before(c)
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), m = x.vai.me.m, di = kep(Math.abs(this.di(ta + 0.03) - this.di(ta - 0.03)) / 6); s.innerHTML = `<g opacity="${h}">${E(512, 778, 500, 20, DAT_NEN)}</g>`
          // Cái cân đồng hồ trên quầy rau: rau đặt lên, kim nhảy.
          const nang = giu(ta, 1.7, 3.12, 0.12), kim = 100 * nang + 26 * rung(ta, 1.75, 17, 3.5); c.innerHTML = z > 0.01 ? `<g transform="translate(262 576) scale(${z.toFixed(3)})">${hop(-30, -44, 30, 0, 6, M.trang)}${cham(0, -21, 16, '#dfe7e4')}<g transform="translate(0 -21) rotate(${f(-50 + kim)})">${vach('M0 3V-11', M.son, 4)}</g>${hop(-38, -54, 38, -46, 3, '#9aa5a6')}${nang > 0.05 && ta < 3.12 ? `<g transform="translate(0 ${f(-70 - 60 * (1 - nang))}) scale(3)">${boRau(0, 0)}</g>` : ''}</g>` : ''
          const k = the.me.hien; if (k < 0.02) return void (g.innerHTML = ''); const q = the.me.tay.P, o = m.raSan(the.me, [q.c[0] + 10, q.c[1] - 4]), day = MUA.map(([t]) => muot((ta - t - 0.4) / 0.12))
          let bay = ''; MUA.forEach(([t, X0, Y0], i) => { const u = (ta - t) / 0.42; if (u <= 0 || u >= 1) return; const [a, b] = i ? [X0, Y0] : [262, 506]; bay = `<g transform="translate(${f(tron(a, o[0], u))} ${f(tron(b, o[1] + 40, u) - 150 * S(u * PI))}) rotate(${f(u * [30, 200, 340][i])}) scale(2.8)">${[boRau(0, 0), quaTron(0, 0, 7.500, M.son), caChep(0, 0, M.cam)][i]}</g>` })
          g.innerHTML = `<g transform="translate(${f(o[0])} ${f(o[1])}) rotate(${f(5 * S(ta * 9) * di + 3 * S(ta * 2))}) scale(${f(k * 95) / 100})">${gioCho(day, ta)}</g>` + bay
        }
      },
    },
  })

  /* ================= 校: trường học ================= */
  const VANG_T = '#e8bd5a', NGOI_DO = '#b04a31', KINH = '#cfe4ea', LH = 4, RUNG_T = [1.35, 3.2]
  Object.assign(NHAN_VAT, {
    truonghoc: vat('Trường học', 236, 176, can([[0, -176, 3], [22, -160, 2], [18, -157, 1], [18, -128, 1], [42, -128, 0], [47, -118, 2], [38, -117, 1], [38, -96, 0], [106, -96, 2], [118, -76, 2], [111, -75, 1], [111, 0, 1]]), { x: 16, y: -99, to: 1.85 }, () => [
      { lop: 'than', thu: 0, goc: [0, -80], ve: doi(() => mien(goc([[38, -96, 0], [106, -96, 2], [118, -76, 2], [38, -76, 0]]), NGOI_DO)) + mien(can([[0, -128, 0], [42, -128, 0], [47, -118, 2], [38, -116, 1]]), NGOI_DO) + mien(can([[0, -176, 3], [22, -160, 2], [18, -157, 1]]), NGOI_DO) + vach('M39-75V0M-39-75V0', '#cf9f3e', 3) + hop(-111, -8, 111, 0.5, 0, '#cf9f3e') },
      { lop: 'than', thu: 1, goc: [0, -30], ve: [48, 70, 92].flatMap((x) => [-66, -36].flatMap((y) => [x, -x - 14].map((a) => hop(a, y, a + 14, y + 20, 1, KINH, `stroke="${M.trang}" stroke-width="3.400"`) + vach(`M${a + 7} ${y}V${y + 20}`, M.trang, 2.4)))).join('') },
      { lop: 'than', thu: 1, goc: [0, 0], ve: mien('M-20 0V-46C-20-62 20-62 20-46V0Z', TOI, `stroke="${M.trang}" stroke-width="5" paint-order="stroke"`) },
      { lop: 'than', thu: 2, goc: [0, -143], ve: cham(0, -143, 13, M.trang) + `<circle cx="0" cy="-143" r="13" fill="none" stroke="${GO_DAM}" stroke-width="3"/>` + vach('M0-143L-7-146', M.muc, 3) + vach('M0-143V-152', M.muc, 2.4) },
    ], { mau: { mau: VANG_T } }),
  })
  /** Cặp sách đeo lưng cho học trò. m: tên màu trong MAU_SAC. */
  DO_THEM.capsach = (k, m = 'cam') => [{ lop: 'sau', thu: 1, goc: [0, -36], vien: 1, lac: 0.5, ve: mien(outline([[-27, -66, 0.6], [27, -66, 0.6], [42, -52], [43, -22], [33, -11, 0.7], [-33, -11, 0.7], [-43, -22], [-42, -52]]), M[m]) }, { lop: 'than', thu: 1, goc: [0, -36], ve: vach('M-20-43C-15-34-15-26-19-19M20-43C15-34 15-26 19-19', M[m], 6.5) }]
  const hangRao = (x0, x1, y, h, z = 1, n = Math.round((x1 - x0) / 40)) => { const w = (x1 - x0) / n; return hop(x0, y - h * 0.72 * z, x1, y - h * 0.56 * z, 2, '#ece3d0') + hop(x0, y - h * 0.34 * z, x1, y - h * 0.18 * z, 2, '#ece3d0') + Array.from({ length: n }, (_, i) => { const a = x0 + i * w + w * 0.2, b = a + w * 0.6; return mien(goc([[a, y, 2], [a, y - h * 0.82 * z, 2], [(a + b) / 2, y - h * z, 3], [b, y - h * 0.82 * z, 2], [b, y, 2]]), M.trang) }).join('') }
  Object.assign(CANH, {
    校: {
      lon: LH, dat: 802, D: 8.8, vai: { truong: { ai: 'truonghoc', x: 512 }, be1: { ai: 'hoctro', x: -100, rieng: 1, lon: 0.8, them: ['capsach cam'] }, be2: { ai: 'hoctro2', x: 1120, rieng: 1, lon: 0.8, them: ['capsach lam'] } },
      dien: ['0.9 truong nhin xuong', '1.35 truong mat tron 0.6', '2 truong nhin xuongtrai', '3.3 truong nhin xuong', '3.9 truong nhin xuongphai', '5.35 truong nhin xuong', '2.75 be1 nhin len', '2.8 be1 mat vui 1.2', '4.75 be2 nhin ta', '4.85 be2 vay P 2', '4.9 be2 mat vui 0.9', '6.95 truong nhin ta', '7 truong mat vui 1.4'],
      CHAY: { be1: [[1.7, -110, 948], [2.9, 440, 944], [3.4, 512, 890], [4.3, 512, 806]], be2: [[3.3, 1130, 948], [4.5, 604, 948], [4.75, 590, 944], [6, 590, 944], [6.4, 512, 890], [7.1, 512, 806]] },
      sua(the, ta, vai) {
        nin(vai.truong.m, the.truong, ta, this.D); const r = giu(ta, ...RUNG_T, 0.15); the.truong.dx += 0.35 * S(ta * 46) * r
        for (const k of ['be1', 'be2']) { const L = this.CHAY[k], p = the[k], n = L.length; let i = 0; while (i < n - 2 && ta > L[i + 1][0]) i++; const [a, x0, y0] = L[i], [b, x1, y1] = L[i + 1], u = kep((ta - a) / (b - a)), X = tron(x0, x1, u), Y = tron(y0, y1, u), D1 = Math.hypot(x1 - x0, y1 - y0), chay = ta > L[0][0] && ta < L[n - 1][0] && D1 > 20 ? 1 : 0
          dat(vai, the, k, X, Y, (x1 < x0 ? -1 : 1) * Math.max(1, D1) * u, chay, 36); p.dy -= 9 * Math.abs(S(ta * 11)) * chay; p.rot += Math.sign(x1 - x0) * 5 * (D1 > 200 ? 1 : 0); if (D1 > 200) p.gx = Math.sign(x1 - x0) * 0.8; const xa = kep((890 - Y) / 84); p.hien = ta > L[0][0] ? tron(1, 0.76, xa) : 0; p.mo = 1 - muot((ta - L[n - 1][0]) / 0.25); if (p.mo < 0.02) p.hien = 0
          if (chay) { const z = S(ta * 11); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = { c: [s * 40, -34 + s * z * 12], k: 0.8 } } }
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), c = document.createElementNS(NS, 'g'); x.vai.truong.m.g.after(c)
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), l = giu(ta, ...RUNG_T, 0.25), g = 26 * S(ta * 17) * l; s.innerHTML = `<g opacity="${h}">${E(512, 806, 498, 18, DAT_NEN)}</g>`; if (z < 0.01) return void (c.innerHTML = '')
          const cot = (X) => hop(X - 21, 886 - 226 * z, X + 21, 888, 3, NGOI_DO) + hop(X - 28, 886 - 240 * z, X + 28, 886 - 218 * z, 4, M.trang) + hop(X - 26, 872, X + 26, 890, 3, '#8c3322')
          c.innerHTML = `${mien('M424 806H600L632 890H392Z', '#dccfb2')}${hangRao(34, 372, 888, 104, z)}${hangRao(652, 990, 888, 104, z)}${cot(388)}${cot(636)}${vach(`M392 ${f(886 - 232 * z)}Q512 ${f(886 - 306 * z)} 632 ${f(886 - 232 * z)}`, GO_DAM, 13)}<g transform="translate(512 ${f(886 - 268 * z)}) rotate(${f(g)}) scale(${z.toFixed(3)})">${cham(f(-g * 0.35), 50, 9, NGHE_DAM)}${mien('M-6 0H6L10 8C24 14 24 32 32 46H-32C-24 32-24 14-10 8Z', M.nghe)}</g>${l > 0.1 ? [-1, 1].map((k) => [0, 1].map((j) => vach(`M${512 + k * (58 + j * 22)} ${620 - j * 9}Q${512 + k * (70 + j * 24)} ${648} ${512 + k * (58 + j * 22)} ${676 + j * 9}`, NGHE_DAM, 6, `opacity="${f(l * 10 * (0.55 + 0.45 * S(ta * 17 - j))) / 10}"`)).join('')).join('') : ''}`
        }
      },
    },
  })

  /* ================= 庭: sân gạch trước nhà ================= */
  const SAN = [[196, 566], [828, 566], [996, 978], [28, 978]], sanXY = (u, v) => { const k = v ** 1.18; return [tron(tron(196, 28, k), tron(828, 996, k), u), tron(566, 978, k)] }
  const LA = [[0.86, 0.5, 0], [0.76, 0.66, 1], [0.66, 0.42, 2], [0.6, 0.72, 0], [0.5, 0.52, 1], [0.44, 0.68, 2], [0.72, 0.56, 1], [0.38, 0.5, 0]], MAU_LA = ['#e08a32', M.nghe, '#c2703a'], QUET = [1.75, 2.65, 3.55, 4.45, 5.35]
  const la = (x, y, g, k, m) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(k * 100) / 100})">${mien('M-24 0C-14-16 10-16 24 0C10 15-14 15-24 0Z', m)}${vach('M-32 0H14', '#8a4a22', 3)}</g>`
  /** Mép chổi đã lùa tới đâu: mỗi nhát đẩy sang trái một quãng rồi nhấc chổi lên lấy đà. */
  const muiChoi = (t) => 790 - QUET.reduce((s, a) => s + 84 * muot((t - a) / 0.42), 0)
  Object.assign(CANH, {
    庭: {
      lon: 4.1, dat: 850, D: 9.4, vai: { nha: { ai: 'ngoinha', x: 512, y: 584, lon: 0.44 }, muc: { x: 866, lon: 0.6 } },
      dien: ['0.9 nha nhin xuong', '0.95 muc nhin xuongtrai', '3 nha nhin ta', '3.1 nha mat vui 1', '4.3 nha nhin xuong', '6.35 muc nhin ta', '6.45 muc mat vui 0.8', '6.5 nha mat vui 0.8', '7.35 muc nhin len', '7.5 nha nhin xuong', '7.95 muc mat ngu 0.5', '8.05 nha mat vui 1.2', '8.45 muc nhin ta'],
      sua(the, ta, vai) {
        nin(vai.nha.m, the.nha, ta, this.D); const p = the.muc, X1 = muiChoi(ta - 0.12) + 76, gio1 = QUET.reduce((s, a) => s + xung(ta, a - 0.38, a + 0.1), 0)
        const di = Math.max(...QUET.map((a) => giu(ta, a + 0.05, a + 0.6, 0.12))); dat(vai, the, 'muc', X1, 850, X1, di * 0.7, 26); p.rot += -5 * giu(ta, 1.4, 6.1) + 6 * gio1; this.gio = gio1
        const c = this.choi(ta, X1), nam = muot(ta / 0.6) * muot((9.2 - ta) / 0.3); k = 0.42; tayToi(vai, the, 'muc', 'T', [tron(c[0][0], c[1][0], k), tron(c[0][1], c[1][1], k)], nam, { k: 0.6, tr: 1 })
      },
      /** Cán chổi: [đầu cán, đầu chổi]. */
      choi(ta, X) { const nghi = giu(ta, 6.2, 9.6, 0.4), g = this.gio ?? 0; return [[tron(X - 84, X - 106, nghi) - 14 * g, tron(652, 618, nghi)], [tron(muiChoi(ta) - 80 + 70 * g, X - 112, nghi), tron(856 - 30 * g, 856, nghi)]] },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), c = document.createElementNS(NS, 'g'), choi = document.createElementNS(NS, 'g'); x.vai.nha.m.g.after(c); x.vai.muc.m.g.after(choi)
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), sang = nhapDo(1.9, 6.4)(ta) * h, P = (u, v) => sanXY(u, v).map(f).join(' '); let d = '', gd = ''
          for (let i = 1; i < 7; i++) gd += `M${P(0, i / 7)}L${P(1, i / 7)}`; for (let i = 0; i < 7; i++) for (let j = 1; j < 9; j++) { const u = (j + (i % 2 ? 0.5 : 0)) / 9; if (u < 1) gd += `M${P(u, i / 7)}L${P(u, (i + 1) / 7)}` }
          const rao = (u) => Array.from({ length: 7 }, (_, i) => { const v = i / 6.4, [X, Y] = sanXY(u, v), k = 0.62 + 0.5 * v, X1 = X + (u ? 10 : -10); return mien(goc([[X1 - 13 * k, Y, 2], [X1 - 13 * k, Y - 88 * k * z, 2], [X1, Y - 110 * k * z, 3], [X1 + 13 * k, Y - 88 * k * z, 2], [X1 + 13 * k, Y, 2]]), M.trang) }).join(''), ngang = (u, k) => { const [a, b] = sanXY(u, 0), [c1, e] = sanXY(u, 0.95), o = u ? 10 : -10; return vach(`M${f(a + o)} ${f(b - 88 * 0.62 * k * z)}L${f(c1 + o)} ${f(e - 88 * 1.1 * k * z)}`, '#ded3bb', 12) }
          s.innerHTML = z > 0.01 ? `<g opacity="${h}">${hangRao(180, 300, 566, 70, z, 4)}${hangRao(724, 844, 566, 70, z, 4)}</g>` : ''
          const mep = Math.min(muiChoi(ta) - 80, 760); LA.forEach(([u, v, i], j) => { const [X0, Y0] = sanXY(u, v), X = Math.min(X0, mep - 40 + (j % 4) * 15), Y = tron(Y0, 852 + (j % 3) * 18 - (j % 2) * 12, muot((X0 - X) / 220)), r = 1.4 + 0.12 * (j % 3), xoay = j * 53 - (X0 - X) * 0.8, bung = nay((ta - 0.5 - j * 0.05) / 0.35) * (1 - muot((ta - 9.05) / 0.25)); if (bung > 0.02) d += la(X, Y - (X < X0 ? 9 * Math.abs(S(X * 0.09)) : 0), xoay, r * bung, MAU_LA[i]) })
          c.innerHTML = z > 0.01 ? `<g opacity="${h}">${mien(goc(SAN.map((q) => [...q, 6])), '#dfb98c')}${sang > 0.02 ? mien(goc(SAN.map((q) => [...q, 6])), '#e0311f', `opacity="${f(sang * 9) / 10}"`) : ''}${vach(gd, sang > 0.5 ? '#f0776a' : '#c89a68', 4)}${[0, 1].map((u) => ngang(u, 0.72) + ngang(u, 0.36) + rao(u)).join('')}</g>${d}` : ''
          // Chổi, và chiếc lá cuối cùng rơi đúng đỉnh đầu.
          const [a, b] = this.choi(ta, x.vai.muc.m.x), k = Math.min(nay((ta - 0.6) / 0.35), nay((9.25 - ta) / 0.25)), L = Math.hypot(b[0] - a[0], b[1] - a[1]), gc = (Math.atan2(-(b[0] - a[0]), b[1] - a[1]) * 180) / PI
          choi.innerHTML = k > 0.02 ? `<g transform="translate(${f(a[0])} ${f(a[1])}) rotate(${f(gc)}) scale(${k.toFixed(2)})">${vach(`M0-18V${f(L - 58)}`, GO, 11)}${mien(outline([[-10, L - 70, 0.5], [10, L - 70, 0.5], [26, L - 26], [38, L + 6, 0.4], [0, L + 12], [-38, L + 6, 0.4], [-26, L - 26]]), '#dcb35a')}${vach(`M-9 ${f(L - 44)}L-20 ${f(L)}M0 ${f(L - 44)}V${f(L + 2)}M9 ${f(L - 44)}L20 ${f(L)}`, NGHE_DAM, 4)}${vach(`M-14 ${f(L - 56)}H14`, M.cam, 9)}</g>` : ''
          const u = (ta - 6.75) / 1.2; let r = ''; if (u > 0 && ta < 9.1) { const D1 = x.vai.muc.m.raSan(the.muc, [2, -121]), v = kep(u); r = la(D1[0] + 120 * S(v * 7) * (1 - v), tron(-40, D1[1] - 6, v), 60 * S(v * 7) * (1 - v) - 12, 1.25 * (1 - muot((ta - 8.85) / 0.2)), MAU_LA[0]) } g.innerHTML = r
        }
      },
    },
  })

  /* ================= 村: làng ================= */
  const RA = '#c8953f', RA_DAM = '#a37229', LL = 3.9
  const maiRa = [[0, -96, 10], [20, -92, 10], [58, -44, 3], [50, -47, 1], [44, -38, 2], [38, -45, 1]]
  const khoiBep = (ta, X, Y, s, pha, h = 1) => { let d = ''; for (let i = 0; i < 4; i++) { const u = (ta / 3.4 + i / 4 + pha) % 1; d += cham(f(X + (17 * u * u + 2 * S(u * 7 + i)) * s), f(Y - 62 * u * s), f((5 + 9 * u) * s), '#cbbfa8', `opacity="${f(S(u * PI) * h * 10) / 10}"`) } return d }
  Object.assign(NHAN_VAT, {
    nhatranh: vat('Nhà tranh', 116, 96, can([...maiRa, [38, 0, 2]]), { x: 14, y: -64, to: 1.8 }, () => [
      { lop: 'than', thu: 0, goc: [0, 0], ve: hop(-38, -46, 38, 0.5, 2, '#efd9ab') + hop(-38, -6, 38, 0.5, 1, '#cfae78') + hop(-11, -34, 11, 0.5, 2, GO_DAM) + vach('M0-31V-2', GO, 2.4) + doi(() => hop(20, -32, 32, -18, 1, GO_DAM) + vach('M26-31V-19', '#efd9ab', 2.4)) },
      { lop: 'than', thu: 1, goc: [0, -70], ve: mien(can([...maiRa, [30, -37, 2], [22, -45, 1], [15, -36, 2], [8, -45, 1], [0, -37, 2]]), RA) + vach('M-9-88L-12-79M10-87L14-78M-31-62L-37-52M32-61L38-51M-14-50L-15-44M14-50L15-44M-26-76L-30-69M27-75L31-68', RA_DAM, 3) },
    ], { mau: { mau: RA } }),
    gamai: vat('Gà mẹ', 100, 100, outline([[-27, -100], [-13, -95], [-7, -80], [-4, -64], [8, -52], [24, -52], [36, -62], [50, -74, 0.6], [58, -66], [56, -48], [46, -26], [24, -11], [-8, -10], [-31, -19], [-44, -37], [-46, -56], [-46, -78], [-40, -95]]), { giua: -27, x: 10, y: -82, to: 1.45 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -14], ve: '<g></g>', song: (g, t) => { const a = S(t * 13), k = CANH.村.buoc ?? 0; g.innerHTML = [[-9, a], [13, -a]].map(([x, s]) => vach(`M${x}-16L${f(x + 5 * s * k)} ${f(-3 - Math.max(0, s) * 5 * k)}m-8 2l8-3l6 3`, M.nghe, 4.4)).join('') } },
      { lop: 'than', thu: 1, goc: [14, -36], lac: 0.8, ve: mien('M-6-42C10-50 32-48 40-38C33-35 33-29 26-26C10-20-6-26-6-42Z', '#a05a30') },
      { lop: 'than', thu: 1, goc: [-24, -50], ve: mien(outline([[-45, -62, 0.4], [-26, -56], [-5, -62, 0.4], [-3, -50], [-12, -46], [-18, -40, 0.5], [-26, -46], [-34, -39, 0.5], [-45, -48]]), M.kem) },
      { lop: 'mat', thu: 2, goc: [-26, -97], lac: 0.7, theo: 0.4, ve: mien('M-37-95C-41-105-32-109-28-103C-25-111-15-108-17-96Q-27-101-37-95Z', M.son) },
      { lop: 'mat', thu: 2, goc: [-27, -72], theo: 0.9, ve: mien('M-37-74Q-27-80-17-74Q-20-65-27-62Q-34-65-37-74Z', '#f4cb5a') }], { mau: { mau: '#c67a43' } }),
    gacon: vat('Gà con', 56, 54, outline([[-14, -54], [1, -51], [8, -40], [14, -33], [25, -33, 0.6], [25, -18], [14, -7], [-8, -6], [-23, -14], [-28, -30], [-26, -46]]), { giua: -11, x: 8.500, y: -36, to: 1.55 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -8], ve: vach('M-7-9V-1M7-9V-1', M.cam, 4) },
      { lop: 'mat', thu: 1, goc: [-11, -30], theo: 0.9, ve: mien('M-18-31Q-11-35-4-31Q-6-24-11-22Q-16-24-18-31Z', M.cam) },
      { lop: 'than', thu: 1, goc: [8, -22], ve: mien('M0-26C8-30 18-27 21-22C16-15 2-14 0-26Z', '#d9a02c') }], { mau: { mau: '#f2c94a' }, mauMat: M.muc }),
  })
  const GA = [['g1', 0, 0.5], ['g2', 1, 0.44], ['g3', 2, 0.47], ['g4', 3, 0.42], ['g5', 4, 0.46]]
  Object.assign(CANH, {
    村: {
      lon: LL, dat: 800, D: 9.4, buoc: 1,
      vai: { sau1: { ai: 'nhatranh', x: 372, y: 712, lon: 0.6 }, sau2: { ai: 'nhatranh', x: 664, y: 706, lon: 0.56 }, cay: { ai: 'caychat', x: 512, y: 778, lon: 1.04 }, nha1: { ai: 'nhatranh', x: 192, y: 822, lon: 0.72 }, nha2: { ai: 'nhatranh', x: 826, y: 822, lon: 0.74 }, me: { ai: 'gamai', x: 1200, rieng: 1, lon: 0.6 }, ...Object.fromEntries(GA.map(([k, , l]) => [k, { ai: 'gacon', x: 1300, rieng: 1, lon: l }])) },
      dien: ['0.9 cay nhin ta', '1 nha1 nhin phai', '1.1 nha2 nhin trai', '1.2 nha1 mat vui 0.9', '1.8 nha2 nhin xuongphai', '1.9 cay nhin xuongphai', '2.6 sau2 nhin xuong', '3.6 cay nhin xuong', '3.7 nha2 mat vui 1', '4.3 nha1 nhin xuongphai', '4.4 sau1 nhin xuong', '4.5 cay mat vui 1', '5 g5 nhin ta', '5.15 g5 mat vui 0.7', '5.6 nha2 nhin xuongtrai', '6.05 g5 giatminh', '6.1 g5 nhin trai', '6 cay nhin xuongtrai', '6.6 nha1 nhin xuong', '6.7 nha1 mat vui 1', '7.6 cay nhin ta', '7.7 nha1 nhin ta', '7.7 nha2 nhin ta', '7.9 cay mat vui 1', '8 nha2 mat vui 1'],
      di: (t) => 1150 - 215 * Math.max(0, t - 1.2),
      sua(the, ta, vai) {
        for (const k of ['sau1', 'sau2', 'nha1', 'nha2']) nin(vai[k].m, the[k], ta, this.D); nin(vai.cay.m, the.cay, ta, this.D, 0.3); the.cay.rot += 0.8 * S(ta * 1.3)
        const X = this.di(ta), p = the.me; vai.me.m.x = X; vai.me.m.y = 942; p.hien = ta > 1.15 && X > -190 ? 1 : 0; p.dy -= 2 * Math.abs(S(ta * 13)); p.rot += 2.5 * S(ta * 13); p.dau += 4 * S(ta * 13 + 1); p.nhinRot = 0; p.gx = -0.7
        // Đàn con lon ton theo sau. Con út mải ngó người xem, bị bỏ lại, hốt hoảng chạy theo.
        GA.forEach(([k, i]) => { const q = the[k], m = vai[k].m, dung = 5.02, t2 = 6.35; let x = X + 178 + i * 92, chay = 1; if (i === 4 && ta > dung) { const x0 = this.di(dung) + 178 + i * 92; chay = ta > t2 ? 1.7 : 0; x = ta < t2 ? x0 : Math.max(x0 - 560 * (ta - t2), x) }
          m.x = x; m.y = 948 + (i % 2) * 14; q.hien = ta > 1.15 && x < 1120 && x > -80 ? 1 : 0; const w = ta * (13 + 3 * (chay > 1)) + i * 1.3; q.dy -= 9 * Math.abs(S(w)) * Math.min(1.4, chay); q.rot += 7 * S(w) * Math.min(1, chay) - (chay > 1 ? 8 : 0); if (chay) { q.gx = -0.7; q.gy = 0 } q.nhinRot *= 0.4 })
      },
      dung(x) {
        for (const q of x.vai.cay.m.mon) if (q.ve.includes('circle')) q.sang = () => 0
        const s = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien); let d = ''; for (const [k, a] of [['nha1', 0], ['nha2', 0.25]]) { const m = x.vai[k].m, [X, Y] = m.raSan(the[k], [k === 'nha1' ? -20 : 20, -88]); d += khoiBep(ta, X, Y, m.s, a, h) }
          s.innerHTML = `<g opacity="${h}">${E(512, 786, 560, 88, '#c3cf9f')}${mien('M-10 868Q512 836 1034 868V1034H-10Z', '#d9c69c')}</g>${d}`
        }
      },
    },
  })

  /* ================= 场: sân vận động nhìn từ trên cao ================= */
  const LS = 4, SA = 36, YS = -86, vongSan = (r) => `M${-SA} ${YS - r}H${SA}A${r} ${r} 0 0 1 ${SA} ${YS + r}H${-SA}A${r} ${r} 0 0 1 ${-SA} ${YS - r}Z`
  /** Điểm trên vòng chạy bán kính r, u từ 0 tới 1 là một vòng ngược chiều kim đồng hồ, bắt đầu ở giữa cạnh dưới. */
  const chayVong = (u, r) => { const P = 4 * SA + 2 * PI * r, s = ((((u % 1) + 1) % 1) * P), a = PI * r; if (s < SA) return [s, YS + r]; if (s < SA + a) { const g = (s - SA) / r; return [SA + S(g) * r, YS + C(g) * r] } if (s < 3 * SA + a) return [SA - (s - SA - a), YS - r]; if (s < 3 * SA + 2 * a) { const g = (s - 3 * SA - a) / r; return [-SA - S(g) * r, YS - C(g) * r] } return [-SA + (s - 3 * SA - 2 * a), YS + r] }
  const vongD = (r, n = 48) => 'M' + Array.from({ length: n }, (_, i) => chayVong(i / n, r).map(f).join(' ')).join('L') + 'Z', BAT = 1.7, DICH = 6.7
  const quangSan = (t) => { const u = kep((t - BAT) / (DICH - BAT)); return 0.94 * u + 0.06 * muot(u) }, MAU_KG = [M.nghe, M.trang, M.cam, M.lam, M.hongNhat]
  Object.assign(NHAN_VAT, {
    sanvandong: vat('Sân vận động', 240, 170, vongD(84, 72), { x: 11, y: YS, to: 2.1 }, () => [
      { lop: 'than', thu: 0, goc: [0, YS], ve: '', song: (g, t) => { let d = `<path d="${vongSan(74)}" fill="none" stroke="#6b8091" stroke-width="1.600"/>`; const q = quangSan(t); for (const [r, n] of [[79, 58], [70, 52]]) for (let i = 0; i < n; i++) { const u = i / n, [x, y] = chayVong(u, r), k = ((u - q + 1.5) % 1) - 0.5, s = t > BAT - 0.2 && t < DICH ? Math.exp(-((k / 0.045) ** 2)) : t >= DICH && t < DICH + 1.6 ? Math.abs(S(t * 9 + i * 2)) * kep((DICH + 1.6 - t) / 0.4) * 0.8 : 0; d += cham(f(x), f(y - 3.2 * s), f(2 + 1.1 * s), MAU_KG[(i * 7 + (r > 75 ? 2 : 0)) % 5]) } g.innerHTML = d } },
      { lop: 'than', thu: 0, goc: [0, YS], ve: `<path d="${vongSan(65)}" fill="#d9d2c2"/><path d="${vongSan(62)}" fill="#b4533a"/>` + [48.5, 55.200].map((r) => `<path d="${vongSan(r)}" fill="none" stroke="#f1dccb" stroke-width="1"/>`).join('') },
      { lop: 'than', thu: 1, goc: [0, YS], ve: `<path d="${vongSan(42)}" fill="#6c9f56"/>` + [-54, -26, 2, 30].map((x) => hop(x, YS - 33, x + 14, YS + 33, 0, '#7cae64')).join('') + `<rect x="-56" y="${YS - 33}" width="112" height="66" fill="none" stroke="${M.trang}" stroke-width="1.800"/><circle cx="0" cy="${YS}" r="24" fill="none" stroke="${M.trang}" stroke-width="1.800"/>` + vach(`M0 ${YS - 33}V${YS - 24}M0 ${YS + 24}V${YS + 33}M-56 ${YS - 16}H-42V${YS + 16}H-56M56 ${YS - 16}H42V${YS + 16}H56`, M.trang, 1.8) },
      { lop: 'than', thu: 2, goc: [6, YS + 52], ve: [0, 1, 2, 3, 4].map((i) => [0, 1].map((j) => hop(4 + j * 2.6, YS + 42 + i * 4, 6.6 + j * 2.6, YS + 46 + i * 4, 0, (i + j) % 2 ? M.muc : M.trang)).join('')).join('') },
    ], { mau: { mau: '#8399aa' } }),
    /** Mực bé tí: mắt to hơn hẳn để còn thấy ở cảnh nhìn từ rất xa. */
    mucbe: { ten: 'Mực bé tí', cao: 0.9, than: { w: 1.08, h: 0.92, seed: 177, n: 4 }, mat: { y: -58, x: 12.5, to: 2.1 }, vai: [22, -40], mon: () => [{ lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-37, M.nghe) }] },
  })
  Object.assign(CANH, {
    场: {
      lon: LS, dat: 856, D: 9, vai: { san: { ai: 'sanvandong', x: 512 }, be: { ai: 'mucbe', x: 512, rieng: 1, lon: 0.25 } },
      dien: ['1.35 be nhin phai', '6.85 be nhin ta', '6.9 be mat vui 1.8', '6.95 san mat vui 1.5', '6.95 be nhay 3 26'],
      sua(the, ta, vai) {
        const p = the.san, q = the.be, m = vai.be.m; nin(vai.san.m, p, ta, this.D); p.dat = 0; const u = quangSan(ta), [x, y] = chayVong(u, 52), [x2, y2] = chayVong(u + 0.004, 52), h = Math.hypot(x2 - x, y2 - y) || 1, chay = ta > BAT && ta < DICH ? 1 : 0, [X, Y] = vai.san.m.raSan(p, [x, y + 5])
        dat(vai, the, 'be', X, Y, u * 1500 * (x2 < x ? -1 : 1) + 9999, 0); if (chay) { const P1 = u * 1700; diBo(q, P1 / m.s, 1, 44); q.dx -= P1 / m.s; q.dy -= 7 * Math.abs(S(ta * 14)); q.rot = 9 * ((x2 - x) / h); q.gx = (x2 - x) / h * 0.8; q.gy = (y2 - y) / h * 0.5; const z = S(ta * 14); for (const [t, s] of [['T', -1], ['P', 1]]) q.tay[t] = { c: [s * 42, -40 + s * z * 16], k: 0.9 } }
        else if (ta >= DICH) for (const [t, s] of [['T', -1], ['P', 1]]) q.tay[t] = phaTay(q.tay[t], { c: [s * 44, -92], k: 0.6, dai: 62 }, giu(ta, DICH, 8.4, 0.25))
        q.hien = nay((ta - 0.95) / 0.35) * (1 - muot((ta - 8.6) / 0.3)); q.nhinRot = 0
        // Mắt sân dõi theo con mực suốt một vòng.
        const k = giu(ta, 1.2, DICH + 0.15, 0.3), D1 = Math.hypot(x, y - YS); p.gx = tron(p.gx, (x / D1) * 0.95, k); p.gy = tron(p.gy, ((y - YS) / D1) * 0.95, k)
      },
      dung(x) { const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => { s.innerHTML = `<g opacity="${kep(hien)}"><g transform="translate(512 868) scale(4)">${`<path d="${vongSan(84)}" fill="${DAT_NEN}"/>`}</g></g>`; g.innerHTML = DO_CANH.hoaGiay(ta, { x: 512, y: 700, t0: DICH, n: 20, dat: 980 }) } },
    },
  })

  /* ================= 乡: về quê ================= */
  const LUA = '#e3b64a', LUA_DAM = '#c68f2a', LQ = 3.15
  /** Một dải lúa chín: bông cong trĩu, ngả theo gió. */
  const daiLua = (y, cao, cach, t, m, pha = 0) => { let d = ''; for (let x = -20 + pha * cach; x < 1050; x += cach) { const g = 9 * S(t * 1.7 + x * 0.008) + 5 * S(t * 2.9 + x * 0.02), h = cao * (0.9 + 0.14 * S(x * 1.7)); d += `<g transform="translate(${f(x)} ${y}) rotate(${f(g)})">${vach(`M0 0Q0 ${f(-h * 0.7)} 7 ${f(-h)}`, '#a9a048', 5)}${mien(outline([[4, -h * 0.72], [9, -h * 1.02], [22, -h * 1.12], [31, -h * 0.98], [30, -h * 0.76, 0.5], [21, -h * 0.9], [13, -h * 0.68, 0.6]]), m)}</g>` } return d }
  const GAP = 4.35, BUONG = 7.3
  Object.assign(NHAN_VAT, {
    vali: vat('Cái vali', 58, 74, goc([[-29, -70, 8], [29, -70, 8], [29, -6, 8], [-29, -6, 8]]), { x: 11, y: -46, to: 1.8 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -70], ve: vach('M-13-68V-92H13V-68', '#6f6a62', 4.4) + cham(-18, -5, 6, M.muc) + cham(18, -5, 6, M.muc) },
      { lop: 'than', thu: 1, goc: [0, -20], ve: vach('M-20-24H20M-20-15H20', '#a94f22', 3.4) + mien('M-29-62V-70Q-29-70-21-70H-19V-6H-21Q-29-6-29-14Z', '#b85f2f') + mien('M29-62V-70Q29-70 21-70H19V-6H21Q29-6 29-14Z', '#b85f2f') },
    ], { mau: { mau: M.cam } }),
  })
  Object.assign(CANH, {
    乡: {
      lon: LQ, dat: 838, D: 9.4, vai: { nha: { ai: 'nhatranh', x: 846, y: 606, lon: 0.86 }, vali: { ai: 'vali', x: 106, lon: 0.86 }, ba: { ai: 'ba', x: 776 }, anh: { ai: 'anh', x: 240, y: 846 } },
      dien: ['0.9 ba nhin anh', '1 anh nhin ba', '1.3 ba vay T 4', '1.5 ba mat vui 1.6', '1.8 anh mat vui 1.2', '1.9 nha nhin trai', '4.3 nha nhin xuong', '4.6 anh mat vui 3', '4.6 ba mat vui 3', '4.9 nha mat vui 1.6', '5 vali nhin phai', '5.3 vali mat vui 1.4', '7.7 anh nhin ba', '7.75 ba nhin anh', '8.2 ba nhin ta', '8.3 anh nhin ta', '8.4 ba mat vui 0.8', '8.4 anh mat vui 0.8'],
      sua(the, ta, vai) {
        nin(vai.nha.m, the.nha, ta, this.D); nin(vai.vali.m, the.vali, ta, this.D); const om = giu(ta, GAP, BUONG, 0.35), X = 240 + 300 * (0.85 * kep((ta - 1.25) / 2.75) + 0.15 * muot((ta - 1.25) / 2.75)) + 6 * len(ta, 4, 0.4) - 34 * len(ta, BUONG, 0.45), di = Math.max(giu(ta, 1.25, 4.4, 0.15), giu(ta, BUONG, BUONG + 0.45, 0.1)), B = 776 - 38 * len(ta, 3.75, 0.6) + 34 * len(ta, BUONG, 0.45)
        dat(vai, the, 'anh', X, 846, X, di, 30); dat(vai, the, 'ba', B, 838, B, Math.max(giu(ta, 3.75, 4.35, 0.1), giu(ta, BUONG, BUONG + 0.45, 0.1)), 24)
        const vX = Math.min(X, 240 + 300) - 134; vai.vali.m.x = vX; the.vali.rot += 11 * giu(ta, 1.15, 4.05, 0.2) + 1.5 * S(ta * 15) * giu(ta, 1.3, 3.9, 0.2) + 6 * rung(ta, 4.05, 13, 5); the.vali.nhinRot = 0; the.vali.dat = 0.8
        const keo = 1 - len(ta, 3.85, 0.25); tayToi(vai, the, 'anh', 'T', vai.vali.m.raSan(the.vali, [4, -92]), keo * muot(ta / 0.5), { k: 0.5 })
        // Ôm: hai người nghiêng vào nhau, lắc nhẹ.
        const l = 1.6 * S((ta - GAP) * 2.6); the.anh.rot += (9 + l) * om; the.ba.rot += (-7 + l) * om; the.anh.nhinRot *= 1 - om; the.ba.nhinRot *= 1 - om; the.anh.gx *= 1 - om * 0.4; the.ba.gx *= 1 - om * 0.4; this.om = om
        for (const [k, t, s] of [['anh', 'P', 1], ['ba', 'T', -1]]) if (om > 0.02) the[k].tay[t] = phaTay(the[k].tay[t], { c: [s * 20, -36], k: 0.1, dai: 1 }, om)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), o = x.el(x.truoc, 'g'), g = x.el(x.truoc, 'g'), v = x.vai
        const vong2 = (ten, t, dich, tayAo, ngan, om, vo) => { const m = v[ten].m, p = this.the1[ten], sg = phia(t), a = m.raSan(p, [sg * 17, -40]), c = [dich[0], dich[1] + vo], b = [(a[0] + c[0]) / 2, Math.min(a[1], c[1]) - 26 * om], w = (u) => rongTay(4.8, 3.5, 2.6)(u) * m.s, da = khucTua(a, b, c, w, 0, 1), ao1 = khucTua(a, b, c, (u) => 6 * m.s, 0, ngan, 1); return `<path d="${da}" fill="${M.muc}" stroke="${GIAY}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"/><path d="${ao1}" fill="${tayAo}"/>` }
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), m = v.nha.m, [X, Y] = m.raSan(the.nha, [-22, -88]); this.the1 = the
          s.innerHTML = `<g opacity="${h}">${khoiBep(ta, X, Y, m.s, 0)}${mien('M-10 628Q300 588 1034 602V780H-10Z', LUA)}${vach('M-10 660Q420 624 1034 634M-10 700Q420 672 1034 676M-10 738Q420 722 1034 724', '#d3a13a', 5)}${mien('M-10 764Q512 752 1034 758V1034H-10Z', '#dcc9a0')}</g>`
          let d = ''; const om = this.om; if (om > 0.55) { const k = kep((om - 0.55) / 0.45), vo = -9 * Math.abs(S((ta - GAP) * 5.5)) * giu(ta, GAP + 0.6, BUONG - 0.4); const A = v.anh.m, B = v.ba.m, dA = B.raSan(the.ba, [27, -26]), dB = A.raSan(the.anh, [-29, -30]), tu = (ten, t, q) => { const a = v[ten].m.raSan(the[ten], [phia(t) * 24, -30]); return [tron(a[0], q[0], k), tron(a[1], q[1], k)] }; d = vong2('anh', 'P', tu('anh', 'P', dA), M.luc, 0.4, om, 0) + vong2('ba', 'T', tu('ba', 'T', dB), M.ngoc, 0.78, om, vo) } o.innerHTML = d
          g.innerHTML = z > 0.01 ? `<g transform="translate(0 ${f(180 * (1 - h))})">${daiLua(1010, 112, 38, ta, LUA_DAM, 0.5)}${mien('M-10 992Q512 976 1034 992V1040H-10Z', LUA_DAM)}${daiLua(1040, 104, 38, ta + 0.4, LUA)}</g>` : ''
        }
      },
    },
  })

  /* ================= 郊: ra ngoại ô ================= */
  const XX = 408, YX = 890, BX = 4, Q_HET = 2100, quaXe = (t) => { const u = kep((t - 1) / 5.2); return Q_HET * (u < 0.12 ? (u * u) / 0.24 : u < 0.72 ? u - 0.06 : 0.66 + (0.28 - (1 - u) ** 2 / 0.28) * 0.5) / 0.8 }
  const PHO_X = [['a', 'nhado', 96, 40], ['b', 'nhaxanh', 270, 92], ['c', 'nhangoc', 620, 148], ['d', 'nhavang', 790, 200], ['e', 'nhahong', 926, 256]]
  const xeDap = (q) => { const g = (q / (17 * BX)) * 180 / PI, banh = (x) => `<circle cx="${x}" cy="-17" r="15.500" fill="none" stroke="${M.muc}" stroke-width="3.400"/><g transform="translate(${x} -17) rotate(${f(g)})">${vach('M-14 0H14M0-14V14M-10-10L10 10M-10 10L10-10', '#8d999c', 1.1)}</g>` + cham(x, -17, 2.6, '#6f6a62'); return banh(-29) + banh(30) + vach('M-29-17L-12-41L20-43L2-17ZM-12-41L2-17M-14-46L-12-41M30-17L20-43L18-52', M.ngoc, 3.800) + vach('M18-52H11', '#6f6a62', 3.6) + mien(outline([[-23, -49], [-10, -50], [-6, -47], [-14, -45], [-23, -45]]), GO_DAM) + hop(20, -58, 38, -44, 3, '#d0a15c') + vach('M22-51H36', GO, 1.8) }
  Object.assign(CANH, {
    郊: {
      lon: 3.4, dat: 780, D: 9.8,
      vai: { ...Object.fromEntries(PHO_X.map(([k, ai, X]) => [k, { ai, x: X }])), n2: { ai: 'nhatranh', x: 1400, y: 708, rieng: 1, lon: 0.38 }, c1: { ai: 'caytaotron', x: 1400, y: 724, rieng: 1, lon: 0.62 }, n1: { ai: 'nhatranh', x: 1400, y: 746, rieng: 1, lon: 0.62 }, muc: { x: XX, y: 700, lon: 0.76 } },
      dien: ['0.9 muc nhin phai', '1.1 b nhin phai', '1.2 c nhin trai', '1.3 a mat vui 0.9', '1.4 d mat vui 0.9', '2.6 muc nhin ta', '2.7 muc mat vui 0.8', '3.6 muc nhin phai', '4.6 muc mat vui 0.9', '6.45 muc nhin trenphai', '6.8 muc mat ngu 1.25', '8.05 muc mat vui 1.5', '7 n1 nhin trai', '7.2 c1 nhin trai', '8.1 n1 mat vui 1.2', '8.2 c1 mat vui 1.2', '8.3 n2 mat vui 1'],
      XA: [['n2', 2606], ['c1', 2770], ['n1', 2950]],
      sua(the, ta, vai) {
        const q = quaXe(ta), v = muot(q / 1500), k = giu(ta, 1, 6.1, 0.3); this.q = q
        // Nhà phố lùi về sau, nhỏ dần thành một cụm mờ xa bên trái.
        for (const [c, , x0, x1] of PHO_X) { const p = the[c], m = vai[c].m; nin(m, p, ta, this.D, 0.3); m.x = tron(x0, x1, v); m.y = tron(780, 716, v); p.hien = tron(1, 0.3, v); p.dat = 0; p.q += 0.015 * S(ta * 4.4 + x0) * (1 - v) }
        for (const [c, x0] of this.XA) { const p = the[c], m = vai[c].m, X = x0 - q; m.x = X; p.hien = X < 1250 && ta < 9.7 ? 1 - muot((ta - 9.35) / 0.3) : 0; p.nhinRot = 0; p.dat = 0; if (c[0] === 'c') p.rot += 1.6 * S(ta * 1.6 + x0) }
        const p = the.muc, m = vai.muc.m, tho1 = 0.5 - 0.5 * C(kep((ta - 6.75) / 1.3) * PI), het = len(ta, 8.05, 0.45), hit = tho1 * (1 - het), a = (q / 150) * PI, nhay1 = Math.abs(S(a)) * k; p.dat = 0; m.x = XX - 17 * BX; m.y = YX - 45 * BX; p.rot += 7 * k + 1.2 * S(a); p.nhinRot *= 0.4; p.dy -= 1.5 * nhay1
        p.hien = 1 + 0.09 * hit; p.q -= 0.05 * hit; p.q += 0.06 * xung(ta, 8.05, 8.5); p.rot -= 7 * hit
        const lenXe = muot(ta / 0.5) * muot((9.6 - ta) / 0.3), ban = (s) => [XX + (2 + 7 * C(a + s * PI)) * BX, YX - (17 - 7 * S(a + s * PI)) * BX]
        p.chan = (i, c) => { if (i !== 1 && i !== 3) return [c[0] * 0.9, c[1] - 3]; let P = ban(i === 1 ? 0 : 1); if (i === 1) { const u = giu(ta, 6.2, 9.5, 0.3); P = [tron(P[0], XX - 4 * BX, u), tron(P[1], YX - 4, u)] } const r = m.vaoRieng(p, P); return [tron(c[0], r[0], lenXe), tron(c[1], r[1], lenXe)] }
        const lai = lenXe * (1 - giu(ta, 6.6, 9, 0.4)), tayL = [XX + 13 * BX, YX - 53 * BX]; for (const [t, o] of [['T', -6], ['P', 5]]) tayToi(vai, the, 'muc', t, [tayL[0] + o, tayL[1]], lai, { k: 0.55, tr: 1 }); const dang = giu(ta, 6.75, 8.9, 0.45); for (const [t, s] of [['T', -1], ['P', 1]]) if (lai < 0.98) p.tay[t] = phaTay(p.tay[t], { c: [s * 60, -62 - 10 * hit], k: 0.5, dai: 62 }, dang)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), c = document.createElementNS(NS, 'g'), g = x.el(x.truoc, 'g'); x.vai.muc.m.g.before(c)
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), q = this.q, bien = 1500 - q * 0.92, co = (X, Y, i) => `<g transform="translate(${f(X)} ${Y}) rotate(${f(5 * S(ta * 2 + i))})">${vach('M0 0L-9-20M0 0V-25M0 0L9-19', '#6f9a56', 5)}</g>`
          // Đất: đường phố xám, tới ngoại ô thì đồng cỏ tràn vào.
          s.innerHTML = `<g opacity="${h}">${hop(-20, 772, 1044, 846, 0, '#cdc0a6')}${bien < 1040 ? mien(`M${f(bien)} 850C${f(bien + 40)} 760 ${f(bien + 130)} 690 ${f(bien + 330)} 694Q${f(bien + 900)} 672 ${f(bien + 1300)} 690L1600 690V850Z`, '#a9c188') : ''}</g>`
          let d = hop(-20, 842, 1044, 1040, 0, '#a59c8b'); for (let i = 0; i < 7; i++) d += hop((((i * 210 - q) % 1470) + 1470) % 1470 - 210, 946, (((i * 210 - q) % 1470) + 1470) % 1470 - 110, 957, 3, '#efe6d2'); if (bien < 1100) for (let i = 0; i < 9; i++) d += co(bien + 330 + i * 122 + 30 * S(i * 5), 812 + 22 * ((i * 3) % 2), i)
          c.innerHTML = `<g opacity="${h}">${d}</g><g transform="translate(${XX} ${YX}) scale(${f(BX * z * 100) / 100}) rotate(${f(-1.5 * xung(ta, 1, 1.5))})">${E(0, 1, 50, 4.5, '#8f8778')}${xeDap(q)}</g>`
          // Hít vào: gió mát lùa tới, mang theo mấy cánh hoa.
          let w = ''; const u = (ta - 6.7) / 1.35; if (u > 0 && u < 1) for (const [a, b, i] of [[0, 0, 0], [0.12, 46, 1], [0.22, -44, 2]]) { const k = kep((u - a) / 0.75); if (k > 0 && k < 1) { const X = tron(860, 520, muot(k)), Y = 500 + b; w += vach(`M${f(X)} ${f(Y)}q34 -16 68 0t68 0`, M.trang, 8, `opacity="${f(S(k * PI) * 9) / 10}"`) } } g.innerHTML = w
        }
      },
    },
  })

  /* ================= 县: một miếng trong tấm ghép hình ================= */
  const LG = 4.15, NUT = [[[-0.1, 0.06], [1.04, -0.06], [2.02, 0.05], [3.1, -0.04]], [[0.04, 1.02], [0.96, 0.98], [2.04, 1.03], [2.95, 0.97]], [[-0.06, 1.96], [1.03, 2.04], [1.97, 1.98], [3.05, 2.06]]]
  const chieu = ([a, b]) => [(a - 1.5) * 66 - (b - 1) * 7, (b - 2) * 54 - 15], MAU_M = ['#93b56d', '#cdb45c', '#7ba36f', '#d6c07a', '#e6bd55', '#a9c17c'], DAY = 13
  /** Cạnh từ nút A tới nút B. s: 1 lồi sang trái hướng đi, -1 lồi sang phải, 0 là bờ ngoài lượn tự do. */
  const canhG = (A, B, s, hat = 0) => { const d = [B[0] - A[0], B[1] - A[1]], n = [d[1], -d[0]], L = s ? [[0, 0, 0.12], [0.36, 0.01, 0.5], [0.4, 0.07, 0.8], [0.34, 0.16, 1], [0.41, 0.25, 1], [0.5, 0.27, 1], [0.59, 0.25, 1], [0.66, 0.16, 1], [0.6, 0.07, 0.8], [0.64, 0.01, 0.5]] : [[0, 0, 0.3], [0.2, 0.05 * S(hat), 0.8], [0.42, 0.075 * S(hat * 2.3 + 1), 1], [0.63, 0.06 * S(hat * 3.7 + 2), 1], [0.82, 0.05 * S(hat * 5.1), 0.8]]; return L.map(([t, k, m]) => [A[0] + d[0] * t + n[0] * k * (s || 1), A[1] + d[1] * t + n[1] * k * (s || 1), m]) }
  // Dấu của từng cạnh trong: ngang[cột] giữa hai hàng, doc[hàng][cột].
  const NGANG = [1, -1, 1], DOC = [[1, -1], [-1, 1]]
  const lat = (P) => [...P].reverse(), nguoc = (P, B) => [...lat(P.slice(1)), 0].slice(0, -1)
  const mieng = (h, c) => {
    const [a, b, e, g] = [NUT[h][c], NUT[h][c + 1], NUT[h + 1][c + 1], NUT[h + 1][c]]
    const tren1 = h ? canhG(a, b, NGANG[c]) : canhG(a, b, 0, 3 + c), phai1 = c < 2 ? canhG(b, e, DOC[h][c]) : canhG(b, e, 0, 7 + h), duoi1 = h ? canhG(e, g, 0, 11 + c) : canhG(e, g, -NGANG[c]), trai1 = c ? canhG(g, a, -DOC[h][c - 1]) : canhG(g, a, 0, 15 + h)
    return [...tren1, ...phai1, ...duoi1, ...trai1].map(([x, y, m]) => [...chieu([x, y]), m])
  }
  const MIENG = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]].map(([h, c]) => mieng(h, c)), dM = MIENG.map((P) => outline(P)), CHON = 4
  const bo1 = [...canhG(NUT[0][0], NUT[0][1], 0, 3), ...canhG(NUT[0][1], NUT[0][2], 0, 4), ...canhG(NUT[0][2], NUT[0][3], 0, 5), ...canhG(NUT[0][3], NUT[1][3], 0, 7), ...canhG(NUT[1][3], NUT[2][3], 0, 8), ...canhG(NUT[2][3], NUT[2][2], 0, 13), ...canhG(NUT[2][2], NUT[2][1], 0, 12), ...canhG(NUT[2][1], NUT[2][0], 0, 11), ...canhG(NUT[2][0], NUT[1][0], 0, 16), ...canhG(NUT[1][0], NUT[0][0], 0, 15)].map(([x, y, m]) => [...chieu([x, y]), m])
  const day1 = (d, m, n = DAY) => Array.from({ length: Math.ceil(n) + 1 }, (_, i) => `<path d="${d}" fill="${m}" transform="translate(0 ${f(Math.min(n, i))})"/>`).join(''), dBo = outline(bo1)
  const nhaTi = (x, y, m, mai, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${hop(-7, -10, 7, 0, 0.6, m)}${mien('M-9.500-9.500L0-18L9.500-9.500Z', mai)}${hop(-2, -6, 2, 0, 0.4, GO_DAM)}</g>`, cayTi = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${vach('M0 0V-8', GO_DAM, 2.4)}${mien(outline([[0, -21], [7, -15], [6, -8], [-6, -8], [-7, -15]]), '#4d8046')}</g>`
  const tamC = chieu([1.5, 1.5]), nhacM = (t) => nay((t - 3.35) / 0.75) * (1 - muot((t - 7.75) / 0.5))
  Object.assign(NHAN_VAT, {
    tamghep: vat('Tấm ghép đất', 205, 125, dBo, { x: 0, y: -60, to: 0 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -40], ve: day1(dBo, '#9a7b4d') },
      { lop: 'than', thu: 0, goc: [0, -60], ve: `<path d="${dBo}" fill="#86693f"/>` },
      ...dM.map((d, i) => i === CHON ? null : { lop: 'than', thu: 1 + (i % 3), goc: MIENG[i].reduce((s, q) => [s[0] + q[0] / MIENG[i].length, s[1] + q[1] / MIENG[i].length], [0, 0]), ve: `<path d="${d}" fill="${MAU_M[i]}" stroke="#f3e8c8" stroke-width="1.500" stroke-linejoin="round"/>` }).filter(Boolean),
    ], { mau: { mau: '#93b56d' } }),
    manhhuyen: vat('Mảnh đất huyện', 80, 70, dM[CHON], { giua: tamC[0] - 1, x: 12, y: tamC[1] + 11, to: 2 }, () => [
      { lop: 'sau', thu: 0, goc: tamC, ve: day1(dM[CHON], '#a8844f') },
      { lop: 'than', thu: 0, goc: tamC, ve: `<path d="${dM[CHON]}" fill="none" stroke="#f8edcf" stroke-width="1.800" stroke-linejoin="round"/>` },
      { lop: 'than', thu: 1, goc: tamC, sang: nhapDo(1.35, 3.6), ve: `<path d="${dM[CHON]}" fill="#e2301f" stroke="#ffb3a4" stroke-width="2.400" stroke-linejoin="round"/>` },
      { lop: 'truoc', thu: 2, goc: [tamC[0], tamC[1] - 6], ve: cayTi(tamC[0] - 25, tamC[1] - 6, 1.05) + nhaTi(tamC[0] - 11, tamC[1] - 10, M.trang, '#b1482f', 1.1) + cayTi(tamC[0] + 3, tamC[1] - 15, 0.9) + nhaTi(tamC[0] + 14, tamC[1] - 8, '#f0d9a0', M.cham, 1) + cayTi(tamC[0] + 28, tamC[1] - 5, 0.95) },
    ], { mau: { mau: MAU_M[CHON] } }),
  })
  Object.assign(CANH, {
    县: {
      lon: LG, dat: 800, D: 9, vai: { dat: { ai: 'tamghep', x: 512 }, huyen: { ai: 'manhhuyen', x: 512 }, be: { ai: 'mucbe', x: 512, rieng: 1, lon: 0.2 } },
      dien: ['0.9 huyen nhin trai', '1.35 huyen nhin ta', '3.2 huyen mat ngu 0.3', '3.5 huyen mat tron 0.5', '3.6 huyen nhin len', '4.3 huyen nhin ta', '4.5 huyen mat vui 1.2', '4.85 be nhin ta', '5 be vay P 4', '5.1 be mat vui 1.6', '6.4 huyen nhin len', '7.7 huyen nhin xuong', '8.2 huyen nhin ta', '8.25 huyen mat vui 0.6'],
      sua(the, ta, vai) {
        const p = the.huyen, u = nhacM(ta), m = vai.huyen.m; nin(vai.dat.m, the.dat, ta, this.D); nin(m, p, ta, this.D); the.dat.dat = p.dat = 0; the.dat.q += 0.012 * rung(ta, 8.2, 24, 7); p.dy -= 40 * u + 1.6 * S(ta * 1.8) * u; p.q += 0.05 * xung(ta, 3.15, 3.4); p.hien = 1 + 0.1 * u; p.dx += -tamC[0] * 0.1 * u; p.dy += -tamC[1] * 0.1 * u; p.rot += 1.5 * S(ta * 1.3) * u
        const b = the.be, [X, Y] = m.raSan(p, [tamC[0] + 2, tamC[1] - 2]); vai.be.m.x = X; vai.be.m.y = Y; b.hien = nay((ta - 4.4) / 0.35) * (1 - muot((ta - 7.35) / 0.25)); b.dat = 0
      },
      dung(x) { const s = x.el(x.sau, 'g'); return (ta, the, { hien }) => { s.innerHTML = `<g opacity="${kep(hien)}" transform="translate(512 ${800 + 19 * LG}) scale(${LG} ${LG})"><path d="${dBo}" fill="${DAT_NEN}"/></g>` } },
    },
  })
}
