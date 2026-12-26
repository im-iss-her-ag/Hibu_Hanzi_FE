/* 27: 老幼美丽漂帅丑强弱健康力勇敢好. Xem giao-viec-10.md.
   Hai cặp chung khung: SOI_GUONG (美 丑: cùng tấm gương, cùng con mực, cùng chỗ đứng) và KEO_CO (强 弱: cùng sợi dây, cùng đất). */
{
  const { goc, sao, diBo, cuDong, muiTen, bui, songAm, dauTich, giotNho, matNuoc } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, datChan } = DO_CANH.tien
  const DAT = '#d3bf98', DAT_DAM = '#b99f72', CO = '#a5bd8f', CO_DAM = '#5d7a4c', GO = '#a8703c', GO_DAM = '#7d4f28', TROI = '#a9d0e4', BAC = '#f3efe4', NHAN = '#8b8375'
  const sua1 = (e, d) => { if (e.cu !== d) e.innerHTML = e.cu = d }
  /** Dải đất phía sau, hiện dần. */
  const nen = (x, y, m = DAT) => { const g = x.el(x.sau, 'g'); g.innerHTML = hop(-20, y, 1044, 1050, 0, m); return (h) => { g.style.opacity = f(kep(h) * 100) / 100 } }
  /** Món bung ra kể từ giây t0, quanh điểm (x, y). den: giây thu lại. Dùng cho khoá dong. */
  const moc = (t0, x, y, d = 0.4, den = 99) => (t) => { const k = Math.min(nay((t - t0) / d), 1 - muot((t - den) / 0.25)); return `translate(${x} ${y}) scale(${Math.max(0, k).toFixed(3)}) translate(${-x} ${-y})` }
  /** Bật lên từ giây t0, bay trong d giây, cao h (đơn vị của mực): có nhún lấy đà và nảy khi chạm đất. */
  const bat = (p, ta, t0, h, d = 0.5, nen1 = 0.13) => { const u = (ta - t0) / d; p.q += nen1 * xung(ta, t0 - 0.26, t0 + 0.04) + nen1 * 1.1 * rung(ta, t0 + d, 17, 7); if (u > 0 && u < 1) { p.dy -= h * S(u * PI); p.q -= 0.07 * (1 - Math.abs(2 * u - 1)); p.bong = Math.max(p.bong, S(u * PI)) } }
  /** Điểm (x, y) riêng của vai ra sân. */
  const diem = (x, the, ten, q) => x.vai[ten].m.raSan(the[ten], q)
  /** Đốm ngón tay vẽ trước vật đang cầm. */
  const ngon = (P, r = 13) => E(P[0], P[1], r * 1.15, r, 'var(--muc)')
  const TIMNHO = 'M0 32C-52-4-42-42-18-41C-7-40 0-31 0-25C0-31 7-40 18-41C42-42 52-4 0 32Z'
  /** Tim nhỏ bay lên từ (X, Y), chiếc thứ i lúc t0 + i * nhip. */
  const timBay = (ta, t0, den, X, Y, { nhip = 0.42, rong = 110, cao = 230, co = 0.62 } = {}) => { let d = ''; for (let i = 0; t0 + i * nhip < den; i++) { const u = (ta - t0 - i * nhip) / 1.7; if (u <= 0 || u >= 1) continue; const z = nay(u / 0.22) * (1 - muot((u - 0.7) / 0.3)), s = ((i * 0.618) % 1) * 2 - 1; d += `<path transform="translate(${f(X + s * rong + 14 * S(u * 7 + i))} ${f(Y - cao * u)}) rotate(${f(12 * S(u * 6 + i * 2))}) scale(${f(z * co * (0.75 + 0.5 * ((i * 0.37) % 1)) * 100) / 100})" d="${TIMNHO}" fill="${i % 3 ? M.hong : M.hongNhat}"/>` } return d }
  /** Chùm ánh sao quanh (X, Y), hiện lần lượt trong [a, b]. P: [[dx, dy, cỡ], …]. */
  const chumSao = (ta, a, b, P, mau = M.trang) => { if (ta < a || ta > b + 1) return ''; return P.map(([X, Y, r], i) => { const u = (ta - a - i * 0.17) / 0.95, n = Math.floor(u), t0 = a + i * 0.17 + n * 0.95; return u < 0 || t0 > b ? '' : sao(X, Y, r * S((u - n) * PI), i % 3 === 1 ? '#f3bf3f' : mau) }).join('') }

  /* ================= 老: ba cú nhảy, mỗi lần đáp xuống là già thêm một nấc ================= */
  const GIA = [1.12, 2.66, 4.2], GAY = 4.75, BUOC = [5.55, 6.4, 7.25]
  Object.assign(NHAN_VAT, {
    mucgia: {
      ten: 'Mực già dần', cao: 0.92, than: { w: 1, h: 1, seed: 7 }, mat: { y: -64, x: 12, to: 1.2 }, vai: [22, -42],
      mon: () => [
        { lop: 'truoc', thu: 0, goc: [0, -90], vien: 1, lac: 0.4, ve: doi(() => mien('M17-112C27-112 35-105 38-96C43-93 43-87 38-85C41-80 37-75 32-77C30-72 25-74 24-80C27-90 25-101 17-112Z', BAC)) + vach('M-5-123C-11-133-4-141 3-136M3-123C5-134 13-136 15-129', BAC, 3.4), dong: moc(GIA[0], 0, -96, 0.45) },
        { lop: 'mat', thu: 0, goc: [0, -54], theo: 0.6, lac: 0.6, ve: mien('M0-54C-7-58-17-57-23-52C-29-43-27-30-21-20C-18-12-11-9-8-1C-5-5-3-4 0 3C3-4 5-5 8-1C11-9 18-12 21-20C27-30 29-43 23-52C17-57 7-58 0-54Z', BAC) + vach('M-11-39Q-12-24-6-12M11-39Q12-24 6-12M0-44Q-1-26 0-9', '#d3cbb9', 2), dong: moc(GIA[1], 0, -54, 0.5) },
        { lop: 'mat', thu: 0, goc: [0, -76], theo: 0.8, ve: vach('M-21-73C-18-80-10-81-5.500-77M21-73.500C18-80.500 10-81.500 5.500-77.500', BAC, 5), dong: moc(GIA[1] + 0.12, 0, -75, 0.4) },
        { lop: 'mat', thu: 0, goc: [0, -88], theo: 0.7, ve: vach('M-13-89Q0-94 13-89.500M-9-96Q1-100 10-96M-22-60L-26.500-57.500M-22.500-64.500L-27.500-65M22-60.500L26.500-58M22.500-65L27.500-65.500', NHAN, 2), dong: moc(GIA[2] + 0.05, 0, -88, 0.4) },
      ],
    },
  })
  const LUNG = (t) => nay((t - GIA[2] + 0.08) / 0.4) // lưng còng tới đâu
  Object.assign(CANH, {
    老: {
      lon: 5.5, dat: 892, D: 10.6, X0: 408, SAI: 56, vai: { muc: { ai: 'mucgia', x: 408, them: ['mieng -47:1.15 0.62 cuoito 1.2 hau 1.75 0', 'mohoi 4.3 5.5'], cuoi: { x: 576 } } },
      dien: ['0.5 muc mat vui 0.62', '1.2 muc mat tron 0.9', '1.35 muc nhin len', '2 muc nhin ta', '2.72 muc mat tron 0.8', '3 muc nhin xuong', '3.62 muc nhin ta', '4.22 muc mat chat 0.75', '5.05 muc nhin xuongphai', '8.35 muc nhin ta', '8.55 muc mat vui 1.35', '9.4 muc gat'],
      /** Gậy chống ở đâu, nhấc cao bao nhiêu. */
      gay(t) { let X = this.X0 + 236, l = 0; for (const b of BUOC) { X += this.SAI * muot((t - b) / 0.3); l += 26 * xung(t, b, b + 0.3) } return [X, 896 - l] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, c = LUNG(ta), s = m.s
        bat(p, ta, 0.6, 27, 0.52); bat(p, ta, 2.18, 14, 0.46, 0.15); bat(p, ta, 3.94, 3, 0.26, 0.2)
        m.d.xien = -15 * c; p.rot += 3 * c - 3.4 * rung(ta, GIA[2], 26, 5); p.q += 0.075 * c; p.nhinRot *= 1 - 0.5 * c; p.gy += 0.12 * c
        // Tay: vui thì vung lên, thấy tóc bạc thì sờ đầu, thấy râu thì vuốt râu.
        for (const [t, h] of [['T', -1], ['P', 1]]) { const v = khoang(ta, 0.5, 1.1, 0.14) + 0.6 * khoang(ta, 2.12, 2.6, 0.14); p.tay[t] = phaTay(p.tay[t], { c: [h * 50, -92], k: 0.9, dai: 58, nghi: false }, v) }
        p.tay.T = phaTay(p.tay.T, { c: [-33 + 2 * S(ta * 13), -100], k: 1.2, dai: 72, tr: 1, nghi: false }, khoang(ta, 1.3, 2.02, 0.2))
        const vuot = (ta - 3) / 0.72; p.tay.P = phaTay(p.tay.P, { c: [13, -40 + 26 * muot(vuot)], k: 1.1, dai: 58, tr: 1, nghi: false }, khoang(ta, 2.88, 3.85, 0.2))
        // Đi từng bước: gậy chống lên trước, người lê theo sau.
        let X = this.X0; for (const b of BUOC) { X += this.SAI * len(ta, b + 0.3, 0.42); p.q += 0.03 * xung(ta, b + 0.3, b + 0.72); p.rot += 2 * xung(ta, b + 0.26, b + 0.74) } const q = (X - this.X0) / s, di = Math.max(...BUOC.map((b) => xung(ta, b + 0.24, b + 0.78))); if (q > 0.01) { diBo(p, q * 1.0, di, 23); p.dx -= q } m.x = X
        const [gx, gy] = this.gay(ta), z = nay((ta - GAY) / 0.4); this.k = z; this.nam = [gx - 5, gy - 196 * z]; tayToi(vai, the, 'muc', 'P', this.nam, len(ta, GAY + 0.05, 0.3), { k: 0.55, dai: 40 })
        // Đấm lưng ba cái.
        const dam = khoang(ta, 8.25, 9.7, 0.25); p.tay.T = phaTay(p.tay.T, { c: [-31 - 5 * Math.abs(S((ta - 8.4) * 8.4)), -34], k: 1.6, dai: 62, nghi: false }, dam)
      },
      dung(x) {
        const m = x.vai.muc.m; m.d = { ...m.d }; const n = nen(x, 858), g = x.el(x.truoc, 'g'), sau = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), [gx, gy] = this.gay(ta), k = kep(this.k, 0, 1.1) * h; n(h); let d = ''
          if (k > 0.02) { const Y = gy - 232 * k, [X] = this.nam; d = vach(`M${f(gx + 4)} ${f(gy)}L${f(X)} ${f(Y + 20 * k)}C${f(X - 2)} ${f(Y - 24 * k)} ${f(X - 58 * k)} ${f(Y - 22 * k)} ${f(X - 52 * k)} ${f(Y + 16 * k)}`, GIAY, 29) + vach(`M${f(gx + 4)} ${f(gy)}L${f(X)} ${f(Y + 20 * k)}C${f(X - 2)} ${f(Y - 24 * k)} ${f(X - 58 * k)} ${f(Y - 22 * k)} ${f(X - 52 * k)} ${f(Y + 16 * k)}`, M.nghe, 20) + (ta > GAY + 0.25 ? ngon([this.nam[0], this.nam[1]], 17 * h) : '') }
          for (const b of BUOC) d += bui(gx, 892, (ta - b - 0.28) / 0.5, 0.7, 0, DAT_DAM)
          const [X, Y] = diem(x, the, 'muc', [0, -96]); d += bui(X, Y + 20, (ta - GIA[0]) / 0.6, 2.7, 0, BAC); const [X1, Y1] = diem(x, the, 'muc', [0, -34]); d += bui(X1, Y1 + 20, (ta - GIA[1]) / 0.6, 2.9, 0, BAC)
          sua1(g, d); let v = ''; const [a, b] = diem(x, the, 'muc', [-30, -52]), z = khoang(ta, GIA[2], GIA[2] + 0.75, 0.12); if (z > 0.02) v = vach(`M${f(a - 26)} ${f(b - 40)}l-44 -26M${f(a - 34)} ${f(b)}l-56 0M${f(a - 26)} ${f(b + 40)}l-44 26`, M.son, 11 * z); for (const t0 of [8.5, 8.88, 9.25]) { const u = (ta - t0) / 0.3; if (u > 0 && u < 1) { const [c, e] = diem(x, the, 'muc', [-38, -34]); v += vach(`M${f(c - 22 - 20 * u)} ${f(e - 26)}l-20 -14M${f(c - 28 - 20 * u)} ${f(e + 6)}l-26 0`, NHAN, 8 * (1 - u)) } } sua1(sau, v)
        }
      },
    },
  })

  /* ================= 美 丑: cùng soi vào một tấm gương ================= */
  Object.assign(NHAN_VAT, {
    /* Con mực quen thuộc, mắt to hơn để đọc được nét mặt. */
    muctomat: { ...NHAN_VAT.muc, ten: 'Mực (mắt to)', mat: { y: -52, x: 13, to: 1.35 } },
    /* Mực gầy, mắt to hơn, để nằm sõng soài vẫn thấy mặt. */
    muccoi: { ...NHAN_VAT.mucgay, ten: 'Mực còi', mat: { y: -68, x: 6.8, to: 1.3 } },
  })
  const TOC_ROI = goc([[-30, -84], [-41, -80], [-34, -91], [-50, -92], [-35, -99], [-45, -113], [-28, -106], [-33, -127], [-19, -112], [-17, -136], [-8, -115], [1, -145], [6, -116], [20, -134], [18, -112], [36, -121], [28, -105], [49, -105], [34, -96], [45, -86], [31, -86], [21, -97], [14, -84], [7, -98], [-3, -86], [-9, -99], [-19, -86], [-22, -96]], 2)
  const CAI = 1.08 // giây bông hoa cài xong lên tóc
  const hoaLuc = (t) => { const u = muot((t - 0.62) / (CAI - 0.62)); return [tron(52, 17, u) + 16 * S(u * PI), tron(-52, -103, u) - 8 * S(u * PI)] }
  Object.assign(DO_THEM, {
    /** Hoa hồng nhạt nhiều cánh, từ trong tay cài lên tóc lúc giây 1.08 (dùng riêng cho 美). */
    xinhhoa: () => [{ lop: 'truoc', thu: 0, goc: [0, 0], vien: 1, ve: `<g>${mien('M6 14C16 10 28 14 34 24C22 28 10 26 4 18Z', M.luc)}${[0, 1, 2, 3, 4].map((i) => E(0, -13, 9.5, 12, M.hong, `transform="rotate(${i * 72})"`)).join('')}${[0, 1, 2, 3, 4].map((i) => vach('M0-9V-17', '#b84a68', 1.6, `transform="rotate(${i * 72})"`)).join('')}${cham(0, 0, 7, M.nghe)}</g>`, dong: (t) => { const [a, b] = hoaLuc(t), k = 0.86 + 0.26 * rung(t, CAI, 14, 6); return `translate(${f(a)} ${f(b)}) rotate(${f(tron(-30, 14, muot((t - 0.62) / 0.46)))}) scale(${f(k * 100) / 100})` } }],
    /** Hàng mi cong. */
    xinhmi: (k, y = -52, X = 14) => [{ lop: 'mat', thu: 0, goc: [0, +y], theo: 1, ve: [-1, 1].map((s) => vach(`M${f(s * (+X + 3.4))} ${+y - 4.5}l${s * 4.4}-3.600M${f(s * (+X + 5))} ${+y - 1.2}l${s * 5.2}-1.600M${f(s * (+X + 0.6))} ${+y - 6.4}l${s * 2}-4.600`, 'var(--mat)', 2)).join('') }],
    /** Mồ hôi hột ở chỗ khác đầu mực: mohoi2 cho gương, mohoi3 cho hổ. */
    mohoi2: (k, a, b) => hotMoHoi([[-24, -136], [25, -138]], a, b),
    mohoi3: (k, a, b) => hotMoHoi([[-46, -96], [10, -98]], a, b),
    xautoc: () => [{ lop: 'truoc', thu: 0, goc: [0, -92], vien: 1, lac: 0.8, dong: () => 'scale(.93 1)', ve: mien(TOC_ROI, '#7a5230', 'stroke="#7a5230" stroke-width="1.6" stroke-linejoin="round"') + vach('M-33-99Q-22-102-18-110M31-100Q20-102 13-110M-9-104Q-6-112-10-120M3-104Q5-114 3-126', '#5a3a24', 1.8) + vach('M18-108L36-132', '#5a3a24', 2.6) + mien('M34-129C32-141 41-147 49-146C50-137 45-128 34-129Z', M.luc) }],
    /** Mặt lem: vết bùn trên má, trên trán, miếng băng dán chéo. */
    xaulem: () => [{ lop: 'mat', thu: 0, goc: [0, -50], theo: 0.9, duoiMat: 1, ve: mien('M-27-49C-22-53-15-49-16-43C-14-38-21-34-24-38C-30-37-31-45-27-49Z', '#96744e') + mien('M14-68C19-72 27-69 26-63C27-58 19-57 17-61C12-60 11-65 14-68Z', '#96744e') + cham(-12, -33, 2.4, '#96744e') + cham(27, -53, 2, '#96744e') }],
    /** Cười hở hàm răng sún: 'sunrang 0.8 2.6 4.3 8': từng cặp giây bật và tắt. */
    sunrang: (k, ...a) => [{ lop: 'mat', thu: 0, goc: [0, -36], theo: 1.05, ve: mien('M-15-41C-8-37 8-37 15-41C15-27 8-21 0-21C-8-21-15-27-15-41Z', '#8c2a22') + E(1, -23.500, 6.5, 3.4, '#d4607f') + mien('M-12.500-39.700C-10-38.800-8-38.400-5.500-38.100L-6-31.500L-11-32.500Z', M.trang) + mien('M5-38.100L12-39.500L10.500-33L5.500-32Z', M.trang) + mien('M-3-21.300L-2.500-26.500L2.300-26.500L2.500-21.200Z', M.trang), dong: (t) => { let z = 0; for (let i = 0; i < a.length; i += 2) z += nay((t - a[i]) / 0.28) * (1 - muot((t - a[i + 1]) / 0.2)); const r = 1 + 0.07 * S(t * 24) * khoang(t, 7, 8.6, 0.2); return `translate(0 -34) scale(${f(z * 100) / 100} ${f(z * r * 100) / 100}) translate(0 34)` } }],
  })
  const hotMoHoi = (P, a, b) => [{ lop: 'truoc', thu: 0, goc: P[0], ve: '<g></g>', song: (g, t) => { const z = khoang(t, +a, +b, 0.25); g.innerHTML = z < 0.02 ? '' : P.map(([x, y], i) => { const u = (t / 1.1 + i * 0.5) % 1; return giotNho(x, y + 26 * u * u, 4.4 * z * kep(u / 0.2) * kep((1 - u) / 0.25), '#7cc0e4') }).join('') } }]
  const NUT = [[2.12, 'M4-67L-9-82L-2-93L-16-111M4-67L20-78L17-91L30-106'], [2.36, 'M4-67L25-62L32-68L45-61M4-67L-14-63L-24-70L-45-64'], [2.56, 'M4-67L10-48L3-37L11-19M4-67L-11-50L-9-41L-27-26M20-78L36-83']]
  /** Khung chung. o: { them, dien, D, sua(the, ta, vai), ve(ta, the, h, x) trả về [chuỗi phía sau, chuỗi phía trước], nut: có vết nứt } */
  const soiGuong = ({ them, themGuong = [], dien, D, sua, ve, nut }) => ({
    lon: 5.35, dat: 900, D, vai: { guong: { x: 700, lon: 0.92, them: themGuong }, bong: { ai: 'muctomat', x: 700, y: 813, lon: 0.736, rieng: 1, them }, muc: { ai: 'muctomat', x: 276, lon: 0.93, them } }, dien: ['0.3 muc nhin guong', ...dien],
    sua(the, ta, vai) {
      const D0 = this.D; nin(vai.guong.m, the.guong, ta, D0, 0.3); sua(the, ta, vai); const p = the.muc, q = the.bong, l = Math.max(0, ta)
      Object.assign(q, { dy: p.dy, dx: 0.35 * p.dx, q: p.q, gx: p.gx, gy: p.gy, rot: p.rot, nhinRot: p.nhinRot, nham: p.nham, mat: p.mat, bong: p.bong, tay: { T: { ...p.tay.T }, P: { ...p.tay.P } }, hien: l > 0.42 && ta < D0 - 0.18 ? 1 : 0, mo: khoang(ta, 0.42, D0 - 0.18, 0.2), dat: 0 })
    },
    dung(x) {
      const G = x.vai.guong.m, m = x.vai.bong.m, w = x.el(null, 'g'), lat = x.el(w, 'g', { transform: 'translate(1400 0) scale(-1 1)' }), id = maId('sg'), c = x.el(x.el(x.sau, 'clipPath', { id }), 'path', { d: DO_CANH.matGuong }), sau = x.el(x.sau, 'g'), n = nen(x, 860); m.g.replaceWith(w); lat.append(m.g); w.setAttribute('clip-path', `url(#${id})`)
      const s = x.el(w, 'g'), vet = x.el(s, 'g'), kinh1 = x.el(s, 'g'), truoc = x.el(x.truoc, 'g'); kinh1.innerHTML = vach('M-30-58L-12-94M-29-40L2-100', M.trang, 4.4, 'opacity=".7"')
      return (ta, the, { hien }) => {
        const h = kep(hien), P = DO_CANH.tho(G, the.guong, ta, D); n(h); for (const g of [c, s]) DO_CANH.theo(g, G, the.guong, ta, D); kinh1.style.opacity = f(khoang(ta, 0.42, D - 0.2, 0.2) * 100) / 100
        if (nut) sua1(vet, NUT.map(([t0, d]) => { const k = kep((ta - t0) / 0.12) * khoang(ta, 0, D - 0.15, 0.15); return k > 0 ? d.split(/(?=M)/).map((e) => vach(e, '#7f9fab', 3.4, `pathLength="1" stroke-dasharray="${f(k * 100) / 100} 2"`) + vach(e, M.trang, 1.5, `pathLength="1" stroke-dasharray="${f(k * 100) / 100} 2"`)).join('') : '' }).join(''))
        const [a, b] = ve(ta, the, h, x, P); sua1(sau, a); sua1(truoc, b)
      }
    },
  })
  Object.assign(CANH, {
    美: soiGuong({
      D: 9.6, them: ['xinhmi', 'maHong 1.3 9.2', 'xinhhoa', 'mieng -36:1.15 1.35 cuoi 9.2 0'], themGuong: ['mieng -122:0.72 1.75 hau 2.3 cuoi 9.3 0'],
      dien: ['0.7 guong nhin muc', '1.2 muc nhun 0.8', '1.25 guong mat long 0.5', '1.75 guong mat tim 4.7', '2.5 muc mat vui 1.2', '4.4 muc mat vui 1', '6.45 guong nhin ta', '6.45 guong mat vui 0.55', '7 guong mat tim 2.3', '6.3 muc nhin ta', '6.75 muc mat nhayP 1.15', '8.2 muc mat vui 1'],
      sua(the, ta, vai) {
        const p = the.muc, g = the.guong, [a, b] = hoaLuc(ta)
        p.tay.P = phaTay(p.tay.P, { c: [a + 7, b + 9], k: 0.9, dai: 62, tr: 1, nghi: false }, len(ta, 0.1, 0.3) * (1 - len(ta, 1.3, 0.35)))
        // Nghiêng bên này, ngả bên kia, hai tay nâng má, rồi quay ra nháy mắt với ta.
        p.rot += -11 * khoang(ta, 2.3, 3.7, 0.4) + 10 * khoang(ta, 4.05, 5.6, 0.4) - 6 * khoang(ta, 6.6, 8.6, 0.35)
        p.tay.T = phaTay(p.tay.T, { c: [-27, -43], k: 1.35, dai: 56, tr: 1, nghi: false }, khoang(ta, 2.4, 3.75, 0.3)); p.tay.P = phaTay(p.tay.P, { c: [31, -47], k: 1.7, dai: 62, tr: 1, nghi: false }, khoang(ta, 4.1, 5.6, 0.3))
        p.tay.P = phaTay(p.tay.P, { c: [33, -101 + S(ta * 9)], k: 1.2, dai: 72, tr: 1, nghi: false }, khoang(ta, 6.5, 8.5, 0.3)); p.tay.T = phaTay(p.tay.T, { c: [-31, -26], k: 1, dai: 52 }, khoang(ta, 6.4, 8.6, 0.3)); bat(p, ta, 5.75, 9, 0.42)
        const me = len(ta, 1.7, 0.4) * (1 - len(ta, 9, 0.4)); g.rot += 3.2 * S((ta - 1.7) * 3.1) * me; g.q += 0.022 * S((ta - 1.7) * 6.2) * me - 0.05 * xung(ta, 1.6, 2)
      },
      ve(ta, the, h, x) {
        // Gương toả sáng cả khung: chùm tia xoè sau lưng gương, chầm chậm xoay.
        const k = nay((ta - 1.45) / 0.6) * (1 - len(ta, 8.95, 0.5)) * h; let a = ''; if (k > 0.02) { const R = 1100 * k; let d = ''; for (let i = 0; i < 12; i++) { const g = (i * 30 + ta * 7) * PI / 180; d += `M700 500L${f(700 + R * C(g - 0.12))} ${f(500 + R * S(g - 0.12))}L${f(700 + R * C(g + 0.12))} ${f(500 + R * S(g + 0.12))}Z` } a = `<path d="${d}" fill="#f6e3a8" opacity="${f(kep(k) * 0.8 * 100) / 100}"/>` + cham(700, 500, f(400 * k * (1 + 0.02 * S(ta * 5))), '#fbeec2', 'opacity=".8"') }
        let b = timBay(ta, 1.95, 7.6, 500, 330, { rong: 30, cao: 220, nhip: 0.62, co: 0.8 }) + timBay(ta, 2.25, 7.6, 920, 360, { rong: 24, cao: 220, nhip: 0.62, co: 0.8 }) + chumSao(ta, 1.5, 8, [[430, 250, 40], [500, 700, 30], [930, 330, 34], [596, 330, 26], [84, 330, 32], [930, 660, 34], [420, 470, 26], [820, 240, 26]])
        const [X, Y] = diem(x, the, 'muc', [34, -58]); b += sao(X + 14, Y - 14, 44 * xung(ta, 6.8, 7.5), '#f3bf3f')
        return [a, h > 0.02 ? b : '']
      },
    }),
    丑: soiGuong({
      D: 10, nut: 1, them: ['xautoc', 'xaulem', 'sunrang 0.75 2.2 4.5 9.55', 'mieng -33:1.2 2.3 hau 3.3 meo 4.4 0'], themGuong: ['mieng -122:0.8 1.3 bi 2.15 luon 3.4 meo 6.75 cuoi 9.6 0', 'mohoi2 1.25 2.2'],
      dien: ['0.6 guong nhin muc', '0.8 muc mat vui 0.75', '1.15 guong mat hoang 0.75', '1.9 guong mat chat 1.5', '2.15 muc mat tron 1.15', '3.4 guong mat buon 3', '3.3 muc nhin ta', '3.35 muc mat buon 0.95', '4.45 muc mat vui 1.15', '5.6 muc nhin guong', '6.7 guong mat vui 1', '7 muc mat vui 1.7', '7.75 guong mat vui 1.3', '8.7 muc nhin ta', '9 guong nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, g = the.guong; p.rot += 4 * khoang(ta, 0.8, 1.7, 0.3)
        // Vuốt mái tóc rối tự khen; gương run lên rồi "rắc".
        p.tay.T = phaTay(p.tay.T, { c: [-42, -98 + 4 * S(ta * 12)], k: 1, dai: 70, tr: 1, nghi: false }, khoang(ta, 0.75, 2.05, 0.25))
        g.dx += 1.1 * S(ta * 46) * khoang(ta, 1.3, 2.65, 0.2); g.rot += 5 * xung(ta, 1.15, 1.9) - 4 * rung(ta, 2.12, 24, 4); g.q += 0.05 * khoang(ta, 1.9, 2.7, 0.2); g.gx *= 1 - khoang(ta, 1.4, 2, 0.2) * 0.2
        p.dy -= 9 * xung(ta, 2.12, 2.42); p.dx -= 1.5 * len(ta, 2.12, 0.25) * (1 - len(ta, 5.1, 0.5)); p.q += 0.06 * khoang(ta, 3.35, 4.3, 0.3)
        // Nhún vai cười xoà, rồi dán cho gương một miếng băng.
        for (const [t, h] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [h * 47, -54], k: 1, dai: 52, nghi: false }, khoang(ta, 4.4, 5.35, 0.25))
        const cuoi = khoang(ta, 4.6, 5.5, 0.2) + khoang(ta, 7.05, 8.6, 0.2); p.q += 0.028 * S(ta * 24) * cuoi; g.q += 0.02 * S(ta * 24 + 1) * khoang(ta, 7.3, 8.7, 0.25); g.rot += 2.5 * S(ta * 6) * khoang(ta, 7.3, 8.7, 0.3)
        p.dx += 7 * khoang(ta, 5.45, 6.9, 0.3); p.rot += 6 * khoang(ta, 5.45, 6.9, 0.3); tayToi(vai, the, 'muc', 'P', vai.guong.m.raSan(g, [-31, -66]), khoang(ta, 5.45, 6.75, 0.32), { k: 0.5, dai: 40, tr: 1 })
      },
      ve(ta, the, h, x, P) {
        const G = x.vai.guong.m; let b = ''
        for (let i = 0; i < 5; i++) { const u = (ta - 2.14 - (i % 3) * 0.2) / 0.75; if (u > 0 && u < 1) b += `<path transform="translate(${f(700 + (i - 2) * 46 * (0.4 + u) + 60)} ${f(330 + (i % 2) * 120 - 60 * u + 560 * u * u)}) rotate(${f(i * 70 + 300 * u)}) scale(${f(kep((1 - u) / 0.2) * 100) / 100})" d="M-16 10L2-18L15 8Z" fill="#eaf5f7" stroke="#8fb0bb" stroke-width="3"/>` }
        const n = khoang(ta, 2.1, 2.75, 0.08); if (n > 0) b += vach('M600 96l-26-46M700 72v-40M828 96l26-46', M.son, 13 * n)
        const k = nay((ta - 5.85) / 0.3) * h, [X, Y] = G.raSan(P, [4, -66]); if (k > 0.02) b += `<g transform="translate(${f(X)} ${f(Y)}) rotate(-24) scale(${f(k * 100) / 100})">${hop(-62, -22, 62, 22, 20, '#e9b98c', 'stroke="#fffdf6" stroke-width="5"')}${hop(-23, -21, 23, 21, 3, '#f6dcc0')}${[-9, 9].map((a) => cham(a, -7, 3, '#c98f63') + cham(a, 7, 3, '#c98f63')).join('')}</g>`
        return ['', b]
      },
    }),
  })

  /* ================= 强 弱: kéo co, cùng sợi dây, cùng bãi đất ================= */
  const YK = 850, THUNG = '#c79a5b', THUNG_DAM = '#9a6f38'
  /** Vẽ sợi dây qua các điểm P (toạ độ sân), có vân xoắn. */
  const soiDay = (P) => { let d = `M${f(P[0][0])} ${f(P[0][1])}`; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}` } return vach(d, GIAY, 28) + vach(d, THUNG, 19) + vach(d, THUNG_DAM, 15, 'stroke-dasharray="3 17" style="stroke-linecap:butt"') }
  /** Bãi đất và vạch vôi giữa sân. */
  const sanKeo = (x) => { const g = x.el(x.sau, 'g'); g.innerHTML = hop(-20, 806, 1044, 1050, 0, DAT) + `<g>${mien('M424 806H452L440 1050H404Z', BAC)}${[[90, 960], [300, 930], [640, 975], [905, 940], [1190, 965], [1420, 925], [1660, 970]].map(([a, b], i) => E(a, b, 15 + (i % 3) * 5, 8 + (i % 2) * 3, DAT_DAM)).join('')}</g>`
    return (h, troi = 0) => { g.style.opacity = f(kep(h) * 100) / 100; g.lastChild.setAttribute('transform', `translate(${f(-troi)} 0)`) } }
  const NHAC = 2.5, HA = 6.35, X4 = [532, 637, 740, 834]
  Object.assign(CANH, {
    强: {
      lon: 4.7, dat: YK, D: 9.6, vai: { a: { ai: 'mucnho', x: X4[0], lon: 0.55, them: ['aomau lam', 'mieng -28:1.3 2.55 hato 6.4 0'] }, b: { ai: 'mucnho', x: X4[1], lon: 0.55, them: ['aomau nghe', 'mieng -28:1.3 2.6 hato 6.4 0'] }, c: { ai: 'mucnho', x: X4[2], lon: 0.55, them: ['aomau luc', 'mieng -28:1.3 2.65 hato 6.4 0'] }, d: { ai: 'mucnho', x: X4[3], lon: 0.55, them: ['aomau tia', 'mieng -28:1.3 2.7 hato 6.4 0'] }, muc: { ai: 'muctomat', x: 236, lon: 1.02, them: ['bangdau son P', 'mieng -34:1.2 1.35 ha 2.2 0 7.05 cuoi 9.2 0'] } },
      dien: [...'abcd'.split('').flatMap((k, i) => [`0.35 ${k} nhin muc`, `${0.9 + i * 0.05} ${k} mat chat 1.5`, `${2.5 + i * 0.05} ${k} mat hoang 2.1`, `${4.65 + i * 0.05} ${k} mat xoay 3.4`, `8.2 ${k} nhin muc`]), '0.5 muc nhin ta', '1.35 muc mat ngu 0.85', '2.35 muc nhin phai', '3.1 muc nhin ta', '3.2 muc mat vui 1.2', '4.8 muc nhin trenphai', '5.7 muc nhin ta', '7.05 muc mat vui 0.6', '7.75 muc mat nhayP 1'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, z = nay((ta - NHAC) / 0.5) * (1 - muot((ta - HA) / 0.4)), gang = khoang(ta, 0.7, 2.45, 0.25), lac = S(ta * 5.2) * len(ta, NHAC + 0.4, 0.4) * z
        p.q += 0.12 * xung(ta, 2.2, 2.6) - 0.05 * z; p.rot += -3 * z + 1.6 * lac; p.nhinRot *= 0.6
        // Một tay cầm dây, một tay chống nạnh; lúc bốn đứa bay thì tay ấy vẫy ta.
        p.tay.T = phaTay(p.tay.T, { c: [-28, -27], k: 1.05, dai: 50 }, khoang(ta, 0.3, 6.6, 0.3) * (1 - khoang(ta, 3.1, 4.7, 0.3))); p.tay.T = phaTay(p.tay.T, { c: [-34 + 4 * S(ta * 11), -92], k: 0.5, dai: 60, nghi: false }, khoang(ta, 3.1, 4.7, 0.3))
        const cam = Math.min(muot((ta - 0.15) / 0.35), 1 - muot((ta - 6.75) / 0.25)); p.tay.P = phaTay(p.tay.P, { c: [tron(54, 58, z) + lac * 2, tron(-40, -58, z) + 1.2 * S(ta * 30) * gang], k: 0.7, dai: 46, nghi: false }, cam)
        const cu = khoang(ta, 7.05, 9, 0.3), nhip = 1 + 0.06 * S(ta * 13); if (cu > 0) for (const t of ['T', 'P']) { const g = THE_TAY.gongtay(phia(t)); p.tay[t] = phaTay(p.tay[t], { ...g, c: [g.c[0] * 0.94, g.c[1] * nhip], k: 1, dai: 68 }, cu) }; m.x = 236 + 34 * cu
        const H = cam > 0.5 ? m.raSan(p, p.tay.P.c) : [430, YK - 30]; this.H = H; this.R = []
        ;['a', 'b', 'c', 'd'].forEach((k, i) => {
          const q = the[k], v = vai[k].m, roi = rung(ta, HA + 0.4 + i * 0.05, 18, 6), song = S(ta * 9.5 - i * 0.95), bay = Math.min(nay((ta - NHAC - i * 0.05) / 0.5), 1 - muot((ta - HA - i * 0.04) / 0.42))
          // Dưới đất: chúi người kéo. Trên không: cả bốn duỗi ngang như lá cờ.
          const Rd = [X4[i] - 52, YK - 106 + 3 * S(ta * 21 + i) * gang], Rt = [H[0] + [4, 40, 64, 74][i] + 8 * song, H[1] - [-40, 110, 260, 408][i] + 10 * S(ta * 9.5 - i * 0.8)], R = [tron(Rd[0], Rt[0], bay), tron(Rd[1], Rt[1], bay)]; this.R.push(R)
          const gX = -90 + 9 * song + 5; v.x = tron(X4[i], R[0] + 218, bay); v.y = tron(YK + (i % 2) * 14, R[1] + 6 - v.tam * v.s, bay); q.xoay = gX * kep(bay, 0, 1.05); q.nhinRot *= 1 - kep(bay); q.hien = 1 + 0.17 * bay; q.dat = 1 - kep(bay); q.bong = kep(bay); q.gx *= 1 - kep(bay)
          q.rot += (11 * gang + 3 * S(ta * 9 + i * 0.4) * gang) * (1 - kep(bay)); q.q += 0.2 * roi + 0.14 * khoang(ta, HA + 0.5, 8.6, 0.25) - 0.05 * bay; q.rot += 4 * S(ta * 3 + i) * khoang(ta, HA + 0.6, 8.1, 0.3)
          const nam = Math.min(muot((ta - 0.2) / 0.35), 1 - muot((ta - HA - 0.3) / 0.2)); if (nam > 0) { tayToi(vai, the, k, 'T', [R[0], R[1]], nam, { k: 0.3, dai: 30 }); tayToi(vai, the, k, 'P', [R[0] + 20 * (1 - bay), R[1] + 16 * bay], nam, { k: 0.3, dai: 30, tr: 1 }) }
        })
        this.z = z
      },
      dung(x) {
        const n = sanKeo(x), g = x.el(x.truoc, 'g'), s = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien); n(h); if (h < 0.02) { sua1(g, ''); sua1(s, ''); return } const R = this.R, H = this.H, L = R.at(-1), du = kep(this.z), xuong = len(ta, HA + 0.3, 0.3)
          const duoi1 = [L[0] + tron(84, 66 + 12 * S(ta * 11), du), L[1] + tron(74, -34 + 16 * S(ta * 9), du)]; let P = [H, ...R, duoi1]; if (xuong > 0) P = P.map(([a, b], i) => [i ? a : tron(a, 440, xuong), tron(b, YK + 34 + 8 * S(i * 2), xuong)])
          if (ta < 0.7) P = P.map(([a, b]) => [a, tron(YK + 34, b, muot((ta - 0.15) / 0.35))])
          let d = `<g opacity="${f(h * 100) / 100}">${soiDay(P)}</g>`; if (xuong < 0.1 && ta > 0.5) d += ngon(H, 17) + R.map((r) => ngon(r, 10)).join('')
          for (let i = 0; i < 4; i++) d += bui(X4[i], YK + 8, (ta - HA - 0.4 - i * 0.05) / 0.6, 1.5, 0, DAT_DAM); const gang = khoang(ta, 0.85, 2.4, 0.2); if (gang > 0.02) for (let i = 0; i < 8; i++) { const u = (ta / 0.7 + i * 0.29) % 1, k = i % 4; d += giotNho(X4[k] + 30 + (i > 3 ? 50 : 24) * u, YK - 270 - 40 * S(u * PI), 8 * gang * kep((1 - u) / 0.3), '#5b9fd0', 40) }
          sua1(g, d); let v = ''; if (du > 0.3) for (let i = 0; i < 4; i++) { const u = (ta * 1.5 + i * 0.27) % 1, Y = 150 + i * 150; v += vach(`M${f(690 + 260 * u)} ${Y}h${f(90 * S(u * PI))}`, BAC, 9, `opacity="${f(du * 0.9 * 10) / 10}"`) } v += chumSao(ta, 7.15, 8.2, [[72, 330, 34], [404, 350, 40], [236, 230, 28]]); sua1(s, v)
        }
      },
    },
    弱: {
      lon: 4.7, dat: YK, D: 9.8, vai: { chuot: { ai: 'conchuot', x: 744, lon: 0.5 }, muc: { ai: 'muccoi', x: 236, lon: 1, them: ['mohoi 0.9 2.6', 'mieng -51:0.95 0.95 rang 2.5 ha 4.6 luon 6.2 meo 9.3 0'], cuoi: { x: 380 } } },
      dien: ['0.35 muc nhin chuot', '0.4 chuot nhin muc', '0.9 muc mat chat 1.6', '1.2 chuot mat lo 1.15', '2.5 muc mat hoang 1.1', '3.6 muc mat chat 2.2', '2.4 chuot nhin phai', '3 chuot mat vui 1', '5.2 chuot nhin muc', '5.35 chuot mat tron 1', '6 muc mat buon 3.3', '6.5 chuot mat buon 1.4', '7.2 muc nhin ta', '8 chuot nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, q = the.chuot, c = vai.chuot.m, gang = khoang(ta, 0.75, 2.4, 0.25), nga = muot((ta - 2.45) / 0.38), le = 1 - (1 - kep((ta - 2.5) / 2.5)) ** 1.6
        // Chuột: kéo hờ, ngáp, rồi giật một cái bằng một tay và thong thả đi.
        const dx = 66 * le; c.x = 744 + dx; this.troi = 620 * le; q.dy -= 3 * Math.abs(S(ta * 9)) * khoang(ta, 2.5, 4.8, 0.2); q.rot += 5 * S(ta * 9) * khoang(ta, 2.5, 4.8, 0.2) + 9 * xung(ta, 2.3, 2.75); q.nhinRot *= 0.4; q.rot -= 4 * len(ta, 5.2, 0.4)
        // Mực gầy: ngả hết người ra sau mà kéo, bị giật ngã sấp, trượt dài trên bụng.
        p.rot += -15 * gang * (1 - nga) - 3 * S(ta * 8) * gang; p.dx += 1.2 * S(ta * 47) * gang; p.nhinRot *= 0.4
        m.x = 236 + 104 * nga + 40 * le + 40 * gang * (1 - nga); p.xoay = 80 * nga; m.y = YK + 232 * nga - 60 * S(nga * PI); p.dat = 1 - nga; p.rot += 3 * S(ta * 14) * khoang(ta, 2.9, 4.6, 0.3); p.q += 0.07 * rung(ta, 2.85, 18, 6)
        p.tay.P = phaTay(p.tay.P, { c: [20, -72], k: 0.4, dai: 40, nghi: false }, nga); const Hc = c.raSan(q, [-25, -42]); this.C = Hc; const nam = Math.min(muot((ta - 0.15) / 0.35), 1 - muot((ta - 9.3) / 0.3)); const Hm = nga < 0.02 ? m.raSan(p, [50, -46]) : [tron(m.raSan(p, [50, -46])[0], m.x + 300, nga), tron(m.raSan(p, [50, -46])[1], YK - 62, nga)]; this.H = Hm
        if (nam > 0) { tayToi(vai, the, 'muc', 'P', Hm, nam, { k: 0.3, dai: 40 }); const buong = len(ta, 5.05, 0.4); tayToi(vai, the, 'muc', 'T', [Hm[0] - 16 + 14 * buong, Hm[1] + 5 + 42 * buong], nam, { k: 0.3, dai: 40, tr: ta < 5.2 ? 1 : 0 }) }
        // Nằm bẹp, giơ cờ trắng xin thua.
        const co = khoang(ta, 5.7, 9.3, 0.4); this.co = co; this.F = [m.x + 176, YK - 200 + 7 * S(ta * 4)]; if (co > 0) tayToi(vai, the, 'muc', 'P', this.F, co, { k: 0.5, dai: 40 })
      },
      dung(x) {
        const n = sanKeo(x), g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien); n(h, this.troi * h); if (h < 0.02) { sua1(g, ''); return } const H = this.H, C1 = this.C, tha = len(ta, 5.05, 0.35); let A = [tron(H[0], x.vai.muc.m.x + 330, tha), tron(H[1], YK + 30, tha)], B = C1
          const L = Math.hypot(B[0] - A[0], B[1] - A[1]), vong = kep((420 - L) / 420) * 70 + 26 * tha, duoi1 = [B[0] + 78, B[1] + 104]; if (ta < 0.5) A = [A[0], tron(YK + 30, A[1], muot((ta - 0.15) / 0.35))]
          let d = `<g opacity="${f(h * 100) / 100}">${soiDay([A, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + vong], B, duoi1])}</g>` + E(B[0], B[1], 18, 14, '#8b8780', 'stroke="var(--giay)" stroke-width="4"'); if (tha < 0.3 && ta > 0.5) d += ngon(H, 14)
          for (let i = 0; i < 6; i++) d += bui(x.vai.muc.m.x - 40 + (i % 3) * 90, YK + 26, (ta - 2.8 - i * 0.3) / 0.65, 1.5, -1, DAT_DAM)
          if (this.co > 0.02) { const [X, Y] = x.vai.muc.m.raSan(the.muc, the.muc.tay.P.c), k = this.co * h, w = (u) => 10 * S(ta * 6 - u * 3) * u; d += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(7 * S(ta * 4))}) scale(${f(k * 122) / 100})">${vach('M0 26V-138', GO, 11)}${mien(`M4-138C40 ${f(-150 + w(0.5))} 78 ${f(-126 + w(0.8))} 124 ${f(-138 + w(1))}V${f(-60 + w(1))}C78 ${f(-48 + w(0.8))} 40 ${f(-72 + w(0.5))} 4-60Z`, M.trang)}</g>` + ngon([X, Y], 13 * k) }
          sua1(g, d)
        }
      },
    },
  })

  /* ================= 勇: hổ gầm bạt cả bãi cỏ, mực con vẫn đứng chắn cho bạn ================= */
  const RONG = [[0.62, 1.35], [2.6, 4.85]], NHAY = 1.0, gamLuc = (t) => 0.75 * khoang(t, ...RONG[0], 0.16) + khoang(t, ...RONG[1], 0.2)
  Object.assign(DO_THEM, {
    /** Mõm hổ há to có bốn nanh, theo gamLuc. */
    homgam: () => [{ lop: 'mat', thu: 2, goc: [-20, -56], theo: 0.95, ve: '<g></g>', song: (g, t) => { const k = gamLuc(t) * (1 + 0.05 * S(t * 40)); g.innerHTML = k < 0.04 ? '' : `<g transform="translate(-20 -58) scale(${f((0.55 + 0.45 * k) * 100) / 100} ${f(k * 100) / 100})">${mien('M-19-2C-12-5 12-5 19-2C25 12 19 35 0 36C-19 35-25 12-19-2Z', '#8c2a22', `stroke="${M.trang}" stroke-width="3.4"`)}${E(0, 27, 11, 7, '#d4607f')}${mien('M-16-3L-8-3.500L-12.500 10ZM16-3L8-3.500L12.500 10ZM-13 32L-6 34.500L-10 23ZM13 32L6 34.500L10 23Z', M.trang)}</g>` } }],
    /** Kiếm gỗ trong tay phải. goc(t) đặt ở DO_THEM.kiemgo.goc. */
    kiemgo: () => [{ lop: 'cam', thu: 1, tay: 'P', vien: 1, ve: mien('M-5-13L-5-68Q-4-79 1-82Q6-78 6-68L5-13Z', '#cf9a58') + vach('M0.500-18V-68', '#a8703c', 1.8) + vach('M-14-12Q0-9 14-12', GO_DAM, 6.4) + vach('M0 9V-8', GO_DAM, 7), dong: (t) => `rotate(${f(DO_THEM.kiemgo.goc(t))})` }],
  })
  DO_THEM.kiemgo.goc = (t) => 26 + 44 * xung(t, 1.4, 1.95) + 3.6 * S(t * 44) * gamLuc(t) * len(t, 2, 0.3) + 50 * khoang(t, 2.45, 4.9, 0.3) + 36 * nay((t - 5.45) / 0.3) + 62 * len(t, 6.95, 0.45)
  Object.assign(CANH, {
    勇: {
      lon: 4.3, dat: 838, D: 9.8, vai: { conho: { x: 654, y: 802, lon: 0.84, them: ['homgam', 'mohoi3 5.6 8.6'] }, ban: { ai: 'emgai', x: 380, y: 838, lon: 0.98, the: { P: 'ep' }, them: ['mieng -30:1.1 2.6 luon 5 0'] }, muc: { ai: 'muctomat', x: 206, y: 868, lon: 0.86, them: ['bangdau son', 'kiemgo', 'mieng -34:1.1 2.7 rang 4.9 0 5.45 ha 5.95 0'], cuoi: { x: 404 } } },
      dien: ['0.3 conho nhin ban', '0.6 conho mat gian 4.4', '0.62 ban nhin conho', '0.7 ban mat hoang 0.85', '0.6 muc nhin conho', '1.6 ban mat hoang 3.4', '1.5 muc mat gian 5.4', '5.05 conho mat tron 0.9', '5.6 conho mat hoang 1.3', '6.95 conho mat buon 1.9', '6.6 conho nhin phai', '5.2 ban nhin muc', '6.9 muc nhin ban', '7.1 ban mat vui 1.8', '7.6 muc nhin ta', '7.7 muc mat vui 1.2'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, b = the.ban, B = vai.ban.m, q = the.conho, gam = gamLuc(ta), g2 = khoang(ta, ...RONG[1], 0.25), s = m.s; for (const v of vai.muc.m.mon) if (v.tay) v.sang = (t) => 1
        // Hổ chồm tới gầm, rồi chột dạ lùi lại, thu mình.
        const lui = len(ta, 5.6, 0.5); q.rot += -7 * gam + 5 * xung(ta, 0.35, 0.72) + 6 * xung(ta, 2.25, 2.7); q.dx += -7 * gam + 0.7 * S(ta * 43) * gam - 1 * lui; q.q += -0.05 * gam + 0.08 * lui + 0.012 * S(ta * 30) * khoang(ta, 5.7, 7.4, 0.3); q.nhinRot *= 0.4
        cuDong(vai.conho, { chan: { pha: ta * 11, A: 6 * khoang(ta, 5.55, 6.15, 0.15), L: 6 * khoang(ta, 5.55, 6.15, 0.15) } })
        // Mực con nhảy vọt ra chắn trước mặt bạn.
        const u = kep((ta - NHAY) / 0.45), X = tron(206, 404, muot(u)) - 26 * g2 + 34 * len(ta, 5.3, 0.3) - 34 * len(ta, 6.95, 0.5); m.x = X; p.q += 0.14 * xung(ta, 0.74, 1.05) + 0.15 * rung(ta, NHAY + 0.45, 17, 7); if (u > 0 && u < 1) { p.dy -= 26 * S(u * PI); p.bong = S(u * PI) }
        p.nhinRot *= 0.4; p.rot += 9 * xung(ta, NHAY, NHAY + 0.5) - 13 * g2 + 1.1 * S(ta * 41) * g2 + 7 * khoang(ta, 5.4, 6.8, 0.2); p.dx += 0.5 * S(ta * 47) * g2
        p.chan = (i, c) => [c[0] * (1 + 0.34 * khoang(ta, 1.5, 7, 0.25)) - 3 * g2, c[1]]
        p.tay.P = phaTay(p.tay.P, { c: [47 + 14 * khoang(ta, 5.42, 7, 0.2), -46], k: 0.8, dai: 48, nghi: false }, 1); p.tay.T = phaTay(p.tay.T, { c: [-56, -52], k: 0.7, dai: 50, nghi: false }, khoang(ta, 1.3, 6.9, 0.25))
        // Bạn lùi vào sau lưng mực, co rúm.
        const lb = len(ta, 1.02, 0.4), so = khoang(ta, 0.7, 5.1, 0.25); B.x = tron(380, 208, lb); if (lb > 0 && lb < 1) b.dy -= 6 * Math.abs(S(lb * PI * 2)); b.q += 0.15 * so; b.dx += 1.3 * S(ta * 49) * so; b.rot -= 8 * g2; b.nhinRot *= 0.4; for (const [t, h] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(b.tay[t], { c: [h * 17, -34], k: 1.3, dai: 44, tr: 1, nghi: false }, khoang(ta, 1.5, 5.1, 0.3)); bat(b, ta, 7.3, 13, 0.42); bat(b, ta, 7.95, 13, 0.42); for (const [t, h] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(b.tay[t], { c: [h * 48, -74], k: 1, dai: 56, nghi: false }, khoang(ta, 7.2, 8.7, 0.2))
      },
      dung(x) {
        const g0 = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), co = x.el(x.sau, 'g'), gio = document.createElementNS(NS, 'g'); x.vai.conho.m.g.after(gio); g0.innerHTML = hop(-20, 772, 1044, 1050, 0, CO); const COX = [[44, 800], [262, 792], [470, 786], [606, 960], [968, 930], [820, 975], [64, 962], [250, 985], [430, 968]]
        return (ta, the, { hien }) => {
          const h = kep(hien), gam = gamLuc(ta); g0.style.opacity = f(h * 100) / 100; if (h < 0.02) { sua1(g, ''); sua1(co, ''); sua1(gio, ''); return }
          sua1(co, COX.map(([X, Y], i) => { const n = -34 * gam + 4 * S(ta * 40 + i) * gam + 3 * S(ta * 2 + i); return [-16, 0, 16].map((a) => vach(`M${X + a} ${Y}Q${f(X + a + n * 0.4)} ${Y - 26} ${f(X + a * 1.6 + n)} ${f(Y - 44 + Math.abs(n) * 0.35)}`, CO_DAM, 8, `opacity="${f(h * 10) / 10}"`)).join('') }).join(''))
          let d = '', w = ''; if (gam > 0.03) { const [X, Y] = x.vai.conho.m.raSan(the.conho, [-46, -44]); for (let i = 0; i < 4; i++) { const u = (ta * 1.15 + i / 4) % 1, R = 70 + 520 * u; w += `<path d="M${f(X + R * C(PI - 1.05))} ${f(Y - R * S(1.05))}A${f(R)} ${f(R)} 0 0 0 ${f(X + R * C(PI - 0.7))} ${f(Y + R * S(0.7))}" fill="none" stroke="${i % 2 ? BAC : '#f3cf7a'}" stroke-linecap="round" stroke-width="${f(24 * gam * S(kep(u * 0.95 + 0.06) * PI))}"/>` } for (let i = 0; i < 7; i++) { const u = (ta * 1.7 + i * 0.31) % 1, y1 = 330 + ((i * 97) % 440), x1 = 560 - 620 * u; d += vach(`M${f(x1)} ${y1}q-40 ${i % 2 ? 9 : -9} ${f(-110 * S(u * PI))} 0`, BAC, 9 * S(u * PI) * gam) } for (let i = 0; i < 4; i++) { const u = (ta * 1.05 + i * 0.27) % 1; d += `<path transform="translate(${f(570 - 500 * u)} ${f(430 + i * 90 - 90 * S(u * 5 + i))}) rotate(${f(ta * 620 + i * 90)}) scale(${f(gam * kep((1 - u) / 0.2) * 100) / 100})" d="M-20 0C-10-14 10-14 20 0C10 12-10 12-20 0Z" fill="${i % 2 ? CO_DAM : '#7f9a5e'}"/>` } }
          d += bui(404, 872, (ta - NHAY - 0.42) / 0.5, 1.4, 0, '#cbb98c'); for (let i = 0; i < 4; i++) d += bui(386 - i * 6, 872, (ta - 2.8 - i * 0.42) / 0.5, 0.9, -1, '#cbb98c'); const [a, b] = diem(x, the, 'muc', [64, -112]); d += sao(a, b, 46 * xung(ta, 1.65, 2.2), M.trang) + timBay(ta, 7.3, 8.6, 230, 520, { rong: 60, cao: 200, nhip: 0.4 }); sua1(g, d); sua1(gio, w)
        }
      },
    },
  })

  /* ================= 好: 女 và 子. Con chạy tới, mẹ ôm vào lòng, trái tim đập phía trên ================= */
  const OM = 1.42, DAPTIM = 0.86, dapTim = (t) => { const u = ((t % DAPTIM) + DAPTIM) % DAPTIM; return xung(u, 0, 0.26) + 0.55 * xung(u, 0.26, 0.52) }
  Object.assign(DO_THEM, {
    /** Má ửng cho mực em bé (mắt thấp hơn người lớn). */
    mame: (k, a, b) => [{ lop: 'mat', thu: 0, goc: [0, -50], theo: 1, duoiMat: 1, ve: E(-16, -51, 6, 4, '#e0503f') + E(16.500, -51.500, 6, 4, '#e0503f'), sang: (t) => 0.85 * khoang(t, +a, +b, 0.4) }],
    mabe: (k, a, b) => [{ lop: 'mat', thu: 0, goc: [0, -34], theo: 1, duoiMat: 1, ve: E(-25, -33, 7, 4.6, '#e0503f') + E(25.500, -33.500, 7, 4.6, '#e0503f'), sang: (t) => 0.85 * khoang(t, +a, +b, 0.4) }],
  })
  Object.assign(CANH, {
    好: {
      lon: 4.95, dat: 902, D: 9.4, vai: { me: { x: 400, them: ['mame 1.6 9'] }, be: { ai: 'embe', x: 800, lon: 0.98, them: ['mabe 1.7 9'] }, tim: { ai: 'traitim', x: 512, y: 262, lon: 0.27, rieng: 1 } }, net: { me: [0, 1, 2], be: [3, 4, 5] },
      dien: ['0.25 be nhin me', '0.3 me nhin be', '0.55 me mat vui 0.9', '1 be mat vui 0.9', '1.5 me nhin be', '2.05 me mat vui 1.5', '2.2 be nhin me', '2.6 be mat vui 1.2', '4.2 be nhin tim', '4.5 me nhin be', '4.8 me mat ngu 1.5', '5.05 be mat vui 1.3', '6.8 me nhin ta', '7 be nhin ta', '7.2 me mat vui 1.3', '7.4 be mat vui 1.3'],
      sua(the, ta, vai) {
        const p = the.me, b = the.be, t1 = the.tim, m = vai.me.m, B = vai.be.m, o = muot((ta - OM) / 0.3)
        // Mẹ dang tay chờ, con lon ton chạy tới rồi nhảy phốc vào lòng.
        const cho = khoang(ta, 0.3, OM + 0.1, 0.25); p.tay.P = phaTay(p.tay.P, { c: [66, -58], k: 0.6, dai: 56, nghi: false }, cho); p.tay.T = phaTay(p.tay.T, { c: [-56, -58], k: 0.6, dai: 52, nghi: false }, cho)
        m.x = 400 + 44 * len(ta, OM, 0.5); p.nhinRot *= 0.5; p.rot += 6 * khoang(ta, 0.35, OM, 0.3) - 4 * xung(ta, OM, OM + 0.5) - 4 * khoang(ta, OM, 4.6, 0.4); p.q += 0.07 * rung(ta, OM + 0.1, 14, 6)
        const du = khoang(ta, 2, 8.7, 0.6), lac = S((ta - 2) * 2.1) * du; p.rot += 3 * lac + 5 * khoang(ta, 4.75, 6.3, 0.4); p.dx += 0.9 * lac
        const chay = kep((ta - 0.3) / 0.72), nh = kep((ta - 1.02) / 0.42), Xc = tron(800, 640, chay), dich = m.raSan(p, [41, -6]); b.nhinRot *= 0.4
        for (const [t, h] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(b.tay[t], { c: [h * 44, -58 + 4 * S(ta * 16)], k: 0.8, dai: 46, nghi: false }, khoang(ta, 0.2, OM + 0.1, 0.2))
        if (nh <= 0) { datChan(vai, the, 'be', Xc, 902, Xc - 800, chay > 0 && chay < 1 ? 1 : 0, 26); b.rot += 5 * S(ta * 19) * (chay > 0 && chay < 1 ? 1 : 0); b.q += 0.1 * xung(ta, 0.84, 1.06) }
        else { B.x = tron(640, dich[0], muot(nh)); B.y = tron(902, dich[1], muot(nh)) - 120 * S(nh * PI) * (1 - nh * 0.3); b.rot += tron(0, -7, nh) + p.rot * nh; b.dat = 1 - nh; b.bong = 0.6 * S(nh * PI); b.q += 0.12 * rung(ta, OM + 0.02, 16, 6) + 0.028 * S(ta * 21) * khoang(ta, 5.1, 6.2, 0.2); b.chan = (i, c) => [c[0] * 0.95 + 2.6 * S(ta * 9 + i * 2) * khoang(ta, 2.4, 6.4, 0.3), c[1] + 1.5] }
        // Con với tay chỉ lên trái tim, rồi áp tay vào má mẹ.
        b.tay.P = phaTay(b.tay.P, { c: [38, -86 + 3 * S(ta * 9)], k: 0.7, dai: 58, nghi: false }, khoang(ta, 4.1, 4.9, 0.25))
        this.o = o * (1 - len(ta, this.D - 0.35, 0.2)); if (o > 0) for (const t of ['T', 'P']) p.tay[t] = { c: [phia(t) * 14, -36], k: 0.2, dai: 1, nghi: false }
        const z = nay((ta - 1.72) / 0.45) * (1 - muot((ta - 8.85) / 0.35)); t1.hien = z * (0.92 + 0.13 * dapTim(ta - 1.95) + 0.14 * len(ta, 4.9, 0.5)); t1.dat = 0; t1.nhinRot = 0; t1.dy -= 7 * S(ta * 1.7); t1.rot += 3 * S(ta * 1.3); vai.tim.m.x = 536
      },
      dung(x) {
        const n = nen(x, 852), sau = document.createElementNS(NS, 'g'), g = x.el(x.truoc, 'g'), v = x.el(x.sau, 'g'), m = x.vai.me.m; m.g.after(sau)
        return (ta, the, { hien }) => {
          n(hien); const z = this.o, p = the.me; for (const t of ['T', 'P']) m.tay[t].g.style.display = z > 0.01 ? 'none' : ''; if (z <= 0.01) { sua1(sau, ''); sua1(g, '') } else {
            const T = `<g transform="matrix(${m.maTran(p).map((a) => a.toFixed(3)).join(' ')})">`, w = rongTay(4.1, 3.2, 2.2), q = (a, b) => [tron(a[0], b[0], z), tron(a[1], b[1], z)], vo = 2.2 * Math.max(0, S(ta * 7)) * khoang(ta, 5, 6.4, 0.3)
            const A = [[26, -46], q([44, -40], [104, -26]), q([50, -30], [50, -6])], B = [[-26, -46], q([-44, -30], [-34, -2]), q([-46, -26], [38, -21 + vo])]
            sua1(sau, T + `<path d="${khucTua(...A, w)}" fill="none" stroke="var(--giay)" stroke-width="2.800"/>` + mien(khucTua(...A, w), 'var(--muc)') + '</g>'); sua1(g, T + `<path d="${khucTua(...A, w, 0.62, 1)}" fill="none" stroke="var(--giay)" stroke-width="2.800"/>` + mien(khucTua(...A, w, 0.6, 1), 'var(--muc)') + `<path d="${khucTua(...B, w, 0.1, 1)}" fill="none" stroke="var(--giay)" stroke-width="2.800"/>` + mien(khucTua(...B, w), 'var(--muc)') + '</g>')
          }
          let d = timBay(ta, 2.1, 7.6, 230, 420, { rong: 60, cao: 230, nhip: 0.9, co: 0.8 }) + timBay(ta, 2.5, 7.6, 800, 470, { rong: 60, cao: 230, nhip: 0.9, co: 0.8 }); const [X, Y] = [536, 190]; for (let i = 0; i < 8; i++) { const u = (ta - 2 - i * DAPTIM) / 0.8; if (u > 0 && u < 1 && ta < 8.8) d += `<circle cx="${X}" cy="${Y}" r="${f(92 + 70 * u)}" fill="none" stroke="#e79a8f" stroke-width="${f(12 * (1 - u))}"/>` } sua1(v, hien > 0.02 ? d : '')
        }
      },
    },
  })

  /* ================= 幼: trứng nứt, bé chui lên còn đội vỏ, chập chững hai bước rồi ngã phịch ================= */
  const VO = '#fbf0dc', VO_DAM = '#e3cfa8', NO = 1.42, TACH = 2.75, PHICH = 5.0
  const RANG = [[-44, -64], [-31, -73], [-20, -62], [-8, -74], [4, -62], [16, -73], [28, -62], [44, -70]], rangCua = RANG.map((p) => p.join(' ')).join('L')
  NHAN_VAT.mucsosinh = { ...NHAN_VAT.embe, ten: 'Mực sơ sinh', mat: { y: -42, x: 13, to: 1.65 }, mon: () => [] }
  Object.assign(DO_THEM, {
    /** Nửa vỏ trứng đội trên đầu, sụp xuống mắt lúc ngã rồi được đẩy lên. */
    voTrung: () => [{ lop: 'truoc', thu: 0, goc: [0, -70], vien: 1, lac: 0.5, ve: mien('M-37-60L-27-69L-17-59L-6-70L5-59L16-69L26-59L37-66C37-92 20-109 0-109C-20-109-36-90-37-60Z', VO) + vach('M-22-80C-19-90-13-96-6-99', M.trang, 4.4) + vach('M20-68L17-80L23-87', VO_DAM, 2), dong: (t) => { const s = khoang(t, PHICH + 0.05, 6.35, 0.16); return `translate(0 ${f(19 * s - 3 * khoang(t, 6.35, 6.8, 0.15))}) rotate(${f(-6 + 13 * s)} 0 -70)` } }],
  })
  Object.assign(CANH, {
    幼: {
      lon: 6.1, dat: 880, D: 9.4, vai: { muc: { ai: 'trung', x: 512, mau: VO, hoa: { ai: 'mucsosinh', t: NO, giay: 1e-6, them: ['voTrung', 'mieng -26:1.25 1.5 hau 2.1 0 5.05 khoc 5.6 0 6.55 cuoito 8.9 0', 'mabe 6.4 9'] } } },
      dien: ['0.35 muc nhin trai', '0.7 muc nhin phai', '0.95 muc mat tron 0.47', '1.0 muc nhin ta', '1.5 muc mat tron 0.9', '1.95 muc nhin trai', '2.35 muc nhin phai', '2.85 muc nhin xuong', '4.6 muc mat tron 0.45', '6.4 muc nhin ta', '6.35 muc mat tron 0.4', '6.75 muc mat vui 1.6', '8.6 muc nhun 1'],
      buoc: (t) => 46 * (len(t, 3.35, 0.5) + len(t, 4.1, 0.5)),
      sua(the, ta, vai) {
        const p = the.muc, m0 = vai.muc.m
        if (ta < NO) { p.rot += 6 * rung(ta, 0.55, 26, 6) + 8 * rung(ta, 0.9, 28, 6) + 2.4 * S(ta * 52) * khoang(ta, 1.1, NO + 0.1, 0.15); p.q += 0.05 * xung(ta, 1.2, NO + 0.1); return }
        const X = this.buoc(ta), s = vai.muc.hoa.m.s; p.hien = 1.42; p.nhinRot *= 0.4; p.dat = muot((ta - TACH - 0.1) / 0.3)
        // Nhô lên khỏi vỏ, ngó quanh, vỏ tách đôi thì đứng dậy tập đi.
        p.dy += (-236 / s) * nay((ta - NO) / 0.4) * (1 - muot((ta - TACH - 0.05) / 0.3)) + 3 * S(ta * 6) * khoang(ta, NO + 0.4, TACH, 0.2); p.dx += X / s; const di = Math.max(xung(ta, 3.25, 3.95), xung(ta, 4.0, 4.72)), be = khoang(ta, 3.0, PHICH - 0.05, 0.2)
        p.rot += 11 * S((ta - 3.05) * 4.4) * be + 17 * xung(ta, 4.55, PHICH + 0.12); if (di > 0.01) p.chan = (i, c) => [c[0] + 9 * di * (i % 2 ? 1 : -0.3), c[1] - (i % 2 === (ta > 4 ? 1 : 0) ? 13 : 0) * di]
        for (const [t, h] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [h * 50, -40 - h * 12 * S((ta - 3.05) * 4.4)], k: 0.7, dai: 44, nghi: false }, be); p.tay[t] = phaTay(p.tay[t], { c: [h * 38, -8], k: 0.9 }, khoang(ta, PHICH, 6, 0.15)); p.tay[t] = phaTay(p.tay[t], { c: [h * 31, -59], k: 1.25, dai: 58, tr: 1, nghi: false }, khoang(ta, 5.85, 6.7, 0.2)) }
        // Phịch: ngồi bệt, chân duỗi ra trước.
        const ngoi1 = nay((ta - PHICH) / 0.2) * (1 - len(ta, 8.75, 0.4)); p.q += 0.17 * ngoi1 + 0.16 * rung(ta, PHICH + 0.05, 18, 6); if (ta > PHICH) p.chan = (i, c) => [c[0] * (1 + 0.55 * ngoi1), c[1] - (5 + 3 * S(ta * 9 + i * 2) * khoang(ta, 6.7, 8.5, 0.3)) * ngoi1]; p.q += 0.03 * S(ta * 23) * khoang(ta, 6.7, 8.4, 0.2); p.rot += 5 * S(ta * 5) * khoang(ta, 6.7, 8.5, 0.3)
        for (const [t, h] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [h * (46 + 3 * S(ta * 12)), -58 - 5 * S(ta * 12 + h)], k: 0.9, dai: 46, nghi: false }, khoang(ta, 6.85, 8.6, 0.2))
      },
      dung(x) {
        const n = nen(x, 838), g = x.el(x.truoc, 'g'), s = x.el(x.sau, 'g'), S0 = 6.1
        const duoi1 = (d) => mien(d, VO), CHEN = `M${rangCua}C45-52 43-24 35-12C28-3 14 0 0 0C-14 0-28-3-35-12C-43-24-45-50-44-64Z`, TRAI = 'M-44-64L-31-73L-20-62L-8-74L4-62L-3-44L6-30L-2-14L2 0C-14 0-28-3-35-12C-43-24-45-50-44-64Z', PHAI = 'M4-62L16-73L28-62L44-70C45-52 43-24 35-12C28-3 14 0 2 0L-2-14L6-30L-3-44Z'
        return (ta, the, { hien }) => {
          const h = kep(hien); n(h); let d = '', b = ''; const M0 = x.vai.muc.m
          if (ta < NO) { const w = (a) => kep((ta - a) / 0.14); d = `<g transform="matrix(${M0.maTran(the.muc).map((v) => v.toFixed(3)).join(' ')})">` + [[0.6, 'M4-62L-8-74L-20-62L-31-73'], [0.92, 'M4-62L16-73L28-62L40-70'], [1.14, 'M4-62L-3-44L6-30M-8-74L-4-86']].map(([a, e]) => (w(a) > 0 ? vach(e, '#8a6a48', 3, `stroke-dasharray="${f(60 * w(a))} 200"`) : '')).join('') + '</g>' }
          else {
            const u = (ta - TACH) / 0.55, het = h * (1 - len(ta, 8.6, 0.4))
            if (u < 0) { b = E(512, 884, 250, 26, '#c8b48a', `opacity="${f(h * 10) / 10}"`); d = `<g transform="translate(512 880) scale(${S0})">${duoi1(CHEN)}${vach('M-34-30C-33-20-29-13-22-9', M.trang, 4)}${vach('M4-62L-3-44L6-30', VO_DAM, 2)}</g>` }
            else { const v = kep(u), r = nay(v), hop1 = 26 * S(v * PI), lac = 7 * rung(ta, TACH + 0.5, 12, 3); b = `<g opacity="${f(het * 100) / 100}"><g transform="translate(${f(512 - 130 * v)} ${f(880 - hop1 * 3)}) rotate(${f(-62 * r - lac)}) scale(${f(S0 * 0.8)}) translate(35 12)">${duoi1(TRAI)}</g><g transform="translate(${f(512 + 240 * v)} ${f(872 - hop1 * 3)}) rotate(${f(66 * r + lac)}) scale(${f(S0 * 0.68)}) translate(-35 12)">${duoi1(PHAI)}</g></g>` }
            for (let i = 0; i < 7; i++) { const v = (ta - NO - i * 0.015) / 0.75; if (v > 0 && v < 1) d += `<path transform="translate(${f(512 + (i - 3) * 118 * v)} ${f(450 - (150 + (i % 3) * 60) * S(v * PI * 0.75) + 190 * v * v)}) rotate(${f(i * 60 + 320 * v)}) scale(${f(kep((1 - v) / 0.25) * 100) / 100})" d="M-18 12L3-20L18 9Z" fill="${VO}" stroke="${VO_DAM}" stroke-width="3"/>` }
            const X = 604; d += bui(X, 884, (ta - PHICH) / 0.6, 2.2, 0, DAT_DAM); const v = khoang(ta, PHICH, PHICH + 0.42, 0.08); if (v > 0) d += vach(`M${X - 236} 850l-46-22M${X - 226} 800l-38-40M${X + 236} 850l46-22M${X + 226} 800l38-40`, NHAN, 11 * v); d += timBay(ta, 7, 8.3, X + 220, 560, { rong: 40, cao: 170, nhip: 0.5 })
          }
          sua1(s, b); sua1(g, d)
        }
      },
    },
  })

  /* ================= 丽: đi tới đâu hoa nở tới đó ================= */
  const MAUHOA = [[M.hong, '#b84a68', M.nghe], [M.trang, '#e4dac4', M.nghe], [M.nghe, '#b9811f', '#8a4f24'], ['#8d6bb3', '#6b4a90', '#f6d488'], ['#e8795a', '#b9513a', '#f6d488'], [M.hongNhat, '#d4748a', M.nghe]]
  /** Một bông hoa cao c mọc ở (X, Y), k: mọc tới đâu, r: cỡ bông, mat: có mắt. */
  const bongHoa = (X, Y, c, r, mau, k, t, i, mat) => {
    if (k <= 0.02) return ''; const [a, b, nhuy] = MAUHOA[mau], cao = c * Math.min(k, 1.08), n = kep((k - 0.35) / 0.65, 0, 1.15), l = 5 * S(t * 1.7 + i * 1.9), hx = l * 1.6, no1 = Array.from({ length: 6 }, (_, j) => E(0, -r * 0.62, r * 0.34, r * 0.46, a, `transform="rotate(${j * 60 + 10})"`)).join('') + Array.from({ length: 6 }, (_, j) => vach(`M0 ${f(-r * 0.44)}V${f(-r * 0.76)}`, b, 3, `transform="rotate(${j * 60 + 10})"`)).join('')
    const nh = Math.abs(S(t * 0.8 + i)) > 0.985 ? 0.15 : 1, m = mat ? [-1, 1].map((s) => `<ellipse cx="${f(s * r * 0.13)}" cy="0" rx="${f(r * 0.06)}" ry="${f(r * 0.075 * nh)}" fill="${M.muc}"/>`).join('') : ''
    return `<g transform="translate(${f(X)} ${f(Y)})">${vach(`M0 0Q${f(-l)} ${f(-cao * 0.5)} ${f(hx)} ${f(-cao)}`, M.luc, 9)}${mien(`M0 ${f(-cao * 0.22)}C${f(-34 * n)} ${f(-cao * 0.22 - 34 * n)} ${f(-46 * n)} ${f(-cao * 0.22 - 14 * n)} ${f(-44 * n)} ${f(-cao * 0.22 - 4)}C${f(-28 * n)} ${f(-cao * 0.22 + 6)} -10 ${f(-cao * 0.22 + 6)} 0 ${f(-cao * 0.22)}Z`, M.luc)}<g transform="translate(${f(hx)} ${f(-cao)}) rotate(${f(l * 1.4)}) scale(${f(n * 100) / 100})">${no1}${cham(0, 0, f(r * 0.29), nhuy)}${m}</g></g>`
  }
  const DI = [0.62, 5.7], loiDi = (t) => tron(240, 716, kep((t - DI[0]) / (DI[1] - DI[0]))), luc = (X) => DI[0] + ((X - 240) / 476) * (DI[1] - DI[0]), MUA = 6.35
  const HOA = [[120, 826, 250, 78, 0, 0.75, 0, 1], [222, 812, 330, 70, 3, 0, 0, 0], [318, 826, 230, 82, 1, 0, 0, 1], [424, 812, 350, 72, 4, 0, 0, 0], [530, 826, 260, 80, 5, 0, 0, 1], [640, 812, 220, 68, 2, 0, 0, 0], [832, 818, 300, 78, 0, MUA + 0.15, 0, 1], [914, 826, 220, 70, 1, MUA + 0.32, 0, 0],
    [98, 962, 104, 52, 2, 0.95, 1, 0], [196, 986, 92, 50, 1, 0, 1, 0], [296, 968, 104, 54, 4, 0, 1, 0], [398, 986, 92, 50, 0, 0, 1, 0], [508, 970, 100, 52, 3, 0, 1, 0], [838, 986, 96, 54, 5, MUA + 0.22, 1, 0], [930, 966, 100, 50, 3, MUA + 0.4, 1, 0]]
  Object.assign(DO_THEM, {
    /** Vòng hoa đội đầu. */
    vongHoa: () => [{ lop: 'truoc', thu: 0, goc: [0, -90], vien: 1, lac: 0.3, ve: vach('M-31-88Q0-73 31-88', M.luc, 6) + [[-29, -89, 3], [-15, -82, 1], [0, -79.5, 0], [15, -82, 2], [29, -89, 3]].map(([a, b, i], j) => `<g transform="translate(${a} ${b}) scale(${j === 2 ? 1.15 : 0.95})">${[0, 1, 2, 3, 4].map((q) => E(0, -6, 4.6, 5.6, MAUHOA[i][0], `transform="rotate(${q * 72})"`)).join('')}${cham(0, 0, 3.4, i === 2 ? '#8a4f24' : M.nghe)}</g>`).join('') }],
  })
  Object.assign(CANH, {
    丽: {
      lon: 4.6, dat: 892, D: 9.6, vai: { muc: { ai: 'muctomat', x: 240, them: ['vongHoa', 'xinhmi', 'maHong 0.8 9.1', 'mieng -35:1.15 0.7 cuoi 6.3 cuoito 7.6 cuoi 9.1 0'] } },
      dien: ['0.55 muc nhin phai', '1.6 muc mat vui 1', '2.7 muc nhin trai', '3.2 muc mat vui 0.9', '4.2 muc nhin phai', '5.8 muc nhin ta', '6.35 muc mat vui 1.3', '8 muc mat nhayP 0.8'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, X = loiDi(ta), di = khoang(ta, DI[0], DI[1], 0.2), q = (X - 240) / m.s; m.x = X; if (di > 0.01) { diBo(p, q, di, 27); p.dx -= q } p.nhinRot *= 0.5
        const nh = S(ta * 5.6); p.rot += 3 * nh * di; for (const [t, h] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [h * 52, -34 + 7 * h * nh], k: 0.8, dai: 46, nghi: false }, di); p.tay[t] = phaTay(p.tay[t], { c: [h * (47 + 3 * S(ta * 7)), -92], k: 0.8, dai: 58, nghi: false }, khoang(ta, MUA - 0.05, 7.7, 0.22)) }
        bat(p, ta, MUA, 17, 0.55); p.rot += 5 * S((ta - 7) * 3) * khoang(ta, 7, 8.9, 0.3)
      },
      dung(x) {
        const n = nen(x, 780), co = x.el(x.sau, 'g'), sau = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), { buom } = DO_CANH
        return (ta, the, { hien }) => {
          const h = kep(hien), X = loiDi(ta) + 90 + 420 * len(ta, MUA + 0.05, 0.6), k = len(ta, 0.45, 0.4); n(h); let a = ['', '']
          // Cỏ xanh lan theo bước chân.
          sua1(co, h < 0.02 ? '' : `<g opacity="${f(h * k * 100) / 100}">${mien(`M-20 776H${f(X - 30)}C${f(X + 20)} 780 ${f(X + 34)} 830 ${f(X + 10)} 880C${f(X - 10)} 930 ${f(X + 34)} 980 ${f(X)} 1050H-20Z`, CO)}</g>`)
          HOA.forEach(([hx, hy, c, r, m, t0, lop, mat], i) => { const T0 = t0 || luc(hx - 20) + 0.12, z = nay((ta - T0) / 0.5) * (1 - len(ta, 9.1, 0.3)); a[lop] += bongHoa(hx, hy, c, r, m, z, ta, i, mat); const u = (ta - T0 - 0.2) / 0.7; if (u > 0 && u < 1) a[lop] += sao(hx + 40, hy - c - r * 0.7, 26 * S(u * PI), M.trang) })
          for (const [t0, i] of [[2.2, 0], [4.2, 1]]) { const v = khoang(ta, t0, 9, 0.5); if (v > 0.02) { const w = ta * 0.9 + i * 3; a[1] += buom(tron(i ? 960 : 100, i ? 560 : 330, len(ta, t0, 1.8)) + 60 * S(w * 1.3) * len(ta, t0, 1.8), (i ? 250 : 330) + 46 * S(w * 2.1), 1.25 * v, 16 * S(w), Math.abs(S(ta * 9 + i)), i ? '#f2b632' : '#7fb3d6', M.trang) } }
          if (ta > MUA) for (let i = 0; i < 12; i++) { const u = (ta - MUA - 0.1 - i * 0.07) / 2.1, X0 = 80 + ((i * 0.618) % 1) * 860; if (u > 0 && u < 1) a[1] += E(X0 + 40 * S(u * 6 + i), 70 + 640 * u, 15, 9, MAUHOA[i % 6][0], `transform="rotate(${f(30 * S(u * 7 + i))} ${f(X0)} ${f(70 + 640 * u)})" opacity="${f(kep((1 - u) / 0.25) * kep(u / 0.1) * 10) / 10}"`) }
          sua1(sau, a[0]); sua1(g, a[1])
        }
      },
    },
  })

  /* ================= 漂: xoay một vòng, váy xoè bung ================= */
  const gocXoay = (t) => 360 * muot((t - 0.85) / 1.15) + 1080 * muot((t - 3.5) / 2.35), tocXoay = (t) => (gocXoay(t + 0.02) - gocXoay(t - 0.02)) / 0.04
  const xoeLuc = (t) => { let s = 0; for (let i = 0; i < 6; i++) s += Math.abs(tocXoay(t - 0.03 - i * 0.045)); return kep(s / 6 / 470, 0, 1.12) }
  const quayMat = (t) => ((gocXoay(t) % 360) + 360) % 360, truocMat = (t) => kep((C((quayMat(t) * PI) / 180) - 0.82) / 0.12)
  Object.assign(DO_THEM, {
    /** Váy dạ hội xoè theo xoeLuc: hai lớp, gấu lượn. */
    vayDaHoi: () => [{ lop: 'than', thu: 0, goc: [0, -46], vien: 1, ve: '<path/><path/><path/><path/><g></g>', song: (g, t) => {
      const k = xoeLuc(t), pha = (gocXoay(t) * PI) / 180, lop = (r1, y1, a) => { const N = 9, P = []; for (let i = 0; i <= N; i++) { const u = i / N, X = r1 - 2 * r1 * u; P.push([X, y1 + (6 + 5 * k) * S(u * PI) + a * S(pha * 1.5 + i * 2.1) * (0.35 + 0.65 * S(u * PI))]) } let d = `M-31-50Q0-39 31-50L32.500-41C${f(36 + 8 * k)} ${f(-34 - k)} ${f(r1 - 5)} ${f(y1 - 15 + 8 * k)} ${f(P[0][0])} ${f(P[0][1])}`; for (let i = 0; i < N; i++) { const [a1, b1] = P[i], [a2, b2] = P[i + 1]; d += `Q${f((a1 + a2) / 2)} ${f((b1 + b2) / 2 + 6.5)} ${f(a2)} ${f(b2)}` } return d + `C${f(-r1 + 5)} ${f(y1 - 15 + 8 * k)} ${f(-36 - 8 * k)} ${f(-34 - k)}-32.500-41Z` }
      const c = g.children, r = 52 + 33 * k, y = -8 - 19 * k, dat = (e, o) => { for (const q in o) e.setAttribute(q, o[q]) }; dat(c[0], { d: lop(r + 2, y + 5, 2 + 3 * k), fill: '#f9d9de' }); dat(c[1], { d: lop(r, y - 1.5, 2 + 3 * k), fill: '#d9446a' })
      let nep = ''; for (let i = 0; i < 5; i++) { const u = (((i / 5 + pha / (2 * PI)) % 1) + 1) % 1, X = (u * 2 - 1) * 0.86; nep += `M${f(X * 28)}-36Q${f(X * (34 + 8 * k))} ${f(-24 - 9 * k)} ${f(X * r)} ${f(y + 1)}` } dat(c[2], { d: nep, fill: 'none', stroke: '#ab2f52', 'stroke-width': 2, 'stroke-linecap': 'round' })
      dat(c[3], { d: 'M-32.500-42Q0-29 32.500-42', fill: 'none', stroke: M.nghe, 'stroke-width': 4.2 })
      let s = ''; for (let i = 0; i < 7; i++) { const u = (((i * 0.143 + pha / (2 * PI)) % 1) + 1) % 1, X = (u * 2 - 1) * 0.84, q = 0.45 + 0.35 * (i % 2); s += sao(X * tron(30, r, q), tron(-34, y, q), 4.6, '#ffe9a8') } c[4].innerHTML = s
    } }],
    /** Nơ trên đầu xoay theo người. */
    noXoay: () => [{ lop: 'truoc', thu: 1, goc: [0, -112], vien: 1, ve: `<g transform="translate(0 -112)">${no(1.18, '#d9446a', '#f9d9de')}</g>`, dong: (t) => { const a = (quayMat(t) * PI) / 180; return `translate(${f(15 * S(a) + 13)} 0) scale(${f((0.3 + 0.7 * Math.abs(C(a))) * 100) / 100} 1)` } }],
    miXoay: () => [{ ...DO_THEM.xinhmi('mau', -63, 14)[0], sang: truocMat }, { ...DO_THEM.maHong('mau', 0, 99)[0], dong: () => 'translate(0 -4)', sang: (t) => 0.85 * truocMat(t) }],
  })
  NHAN_VAT.mucvayxoe = { ...NHAN_VAT.coay, ten: 'Mực váy dạ hội', mat: { y: -63, x: 13, to: 1.35 }, mon: () => [...DO_THEM.vayDaHoi(), ...DO_THEM.noXoay()] }
  Object.assign(CANH, {
    漂: {
      lon: 5.5, dat: 886, D: 9.2, vai: { muc: { ai: 'mucvayxoe', x: 512, them: ['miXoay', 'mieng -51:0.9 2.15 cuoi 3.45 0 6.05 cuoi 8.7 0'] } },
      dien: ['0.4 muc nhin xuong', '0.8 muc nhin ta', '2.15 muc mat vui 0.9', '3.4 muc mat vui 2.7', '6.6 muc nhin xuong', '7.5 muc nhin ta', '7.65 muc mat nhayP 1'],
      sua(the, ta) {
        const p = the.muc, k = xoeLuc(ta), q1 = khoang(ta, 0.75, 2.0, 0.22), q2 = khoang(ta, 3.35, 5.75, 0.3); p.q += 0.08 * xung(ta, 0.55, 0.92) + 0.09 * xung(ta, 3.05, 3.6) - 0.05 * k + 0.06 * rung(ta, 2.02, 15, 6) + 0.07 * rung(ta, 5.85, 15, 5); p.dy -= 4 * k; p.rot += 2.4 * S(ta * 8) * q2
        // Vòng một dang tay, vòng hai hai tay vút lên thành vòng cung, rồi nhấc váy nhún chào.
        for (const [t, h] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [h * 62, -52], k: 0.45, dai: 50, nghi: false }, q1); p.tay[t] = phaTay(p.tay[t], { c: [h * 13, -139], k: 0.95, dai: 100, nghi: false }, q2); p.tay[t] = phaTay(p.tay[t], { c: [h * 56, -22], k: 0.7, dai: 44, nghi: false }, khoang(ta, 6.2, 7.6, 0.25)) }
        const ch = khoang(ta, 6.45, 7.35, 0.35); p.q += 0.1 * ch; p.rot += 5 * ch; p.tay.P = phaTay(p.tay.P, { c: [40, -56], k: 1.3, dai: 56, tr: 1, nghi: false }, khoang(ta, 7.6, 8.6, 0.25)); if (k > 0.05) p.nham = 0
      },
      dung(x) {
        const n = nen(x, 838), a = x.el(x.sau, 'g'), b = x.el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          const h = kep(hien); n(h); DO_CANH.quayNguoi(m, quayMat(ta)); let s = ['', '']; const k = Math.max(khoang(ta, 1, 8.6, 0.4) * 0.55, xoeLuc(ta)) * h, w = (gocXoay(ta) * 0.55 + ta * 34) * PI / 180
          // Ánh lấp lánh bay thành vòng quanh người.
          if (k > 0.02) for (let i = 0; i < 16; i++) { const g = w + i * 2.399, z = S(g), R = 300 + (i % 4) * 42, Y = 240 + (i * 38) % 560, X = 512 + R * C(g); s[z > 0 ? 1 : 0] += sao(X, Y + 46 * z, (13 + (i % 3) * 9) * k * (0.65 + 0.35 * S(ta * 6 + i * 2)) * (1 + 0.25 * z), i % 3 ? M.trang : '#f3bf3f') }
          const v = kep(xoeLuc(ta) - 0.3) * h; if (v > 0) s[0] += [0, 1].map((i) => `<path d="M${200 - i * 40} ${800 + i * 34}A${312 + i * 40} ${64 + i * 14} 0 0 0 ${824 + i * 40} ${800 + i * 34}" fill="none" stroke="${BAC}" stroke-linecap="round" stroke-width="${f(12 * v)}" pathLength="100" stroke-dasharray="26 24" stroke-dashoffset="${f(-gocXoay(ta) * 0.2)}"/>`).join('')
          const [X, Y] = diem(x, the, 'muc', [30, -76]); s[1] += sao(X, Y, 46 * xung(ta, 7.7, 8.35), '#f3bf3f'); sua1(a, s[0]); sua1(b, s[1])
        }
      },
    },
  })

  /* ================= 帅: vuốt tóc, hạ kính râm, nháy mắt ================= */
  const HAK = 1.95, NHAYM = 2.55, haKinh = (t) => khoang(t, HAK, 4.6, 0.3), DAYK = 7.2
  const TOC_BONG = outline([[-31, -84, 0.6], [-37, -98], [-33, -115], [-17, -130], [6, -138], [30, -136], [45, -122], [42, -108], [32, -103, 0.6], [35, -94], [31, -83, 0.6], [22, -92], [6, -98], [-14, -95]])
  Object.assign(DO_THEM, {
    /** Mái tóc vuốt keo bồng cao. */
    tocKeo: () => [{ lop: 'truoc', thu: 1, goc: [0, -94], vien: 1, lac: 0.5, ve: mien(TOC_BONG, '#6b3f22') + vach('M-26-104C-16-120 6-128 28-124M-20-96C-8-109 12-114 33-110', '#a0683c', 3) + vach('M-6-129C2-132 10-132.500 17-131', '#e0b184', 3.4), dong: (t) => { const v = xung(t, 0.95, 1.6); return `rotate(${f(-5 * v + 5 * rung(t, 1.5, 17, 5))} 0 -94) translate(0 -94) scale(1 ${f((1 + 0.09 * v + 0.1 * rung(t, 1.45, 15, 5)) * 100) / 100}) translate(0 94)` } }],
    /** Kính râm gọng vàng, trượt xuống sống mũi theo haKinh. */
    kinhRam: () => [{ lop: 'mat', thu: 2, goc: [0, -63], theo: 1, ve: vach('M-25-66L-31-69M25.500-66L31-69', '#e6b23a', 3) + [-1, 1].map((s) => mien(`M${s * 2.6}-70H${s * 25}C${s * 27}-60 ${s * 22}-53.500 ${s * 14}-53.500C${s * 6.5}-53.500 ${s * 2.4}-60 ${s * 2.6}-70Z`, '#34536e', 'stroke="#e6b23a" stroke-width="2.600" stroke-linejoin="round"')).join('') + vach('M-3-67H3', '#e6b23a', 3) + vach('M-20-66L-15-58M7-66L12-58', '#8fb8d3', 3), dong: (t) => { const k = haKinh(t), k2 = khoang(t, 6.35, 7, 0.2); return `translate(0 ${f(14.5 * k - 1.5 * k2)}) rotate(${f(-3 * k)} 0 -63)` } }],
  })
  NHAN_VAT.mucbanh = { ...NHAN_VAT.ngai, ten: 'Mực bảnh trai', mat: { y: -63, x: 13.5, to: 1.4 } }
  Object.assign(CANH, {
    帅: {
      lon: 5.6, dat: 890, D: 9.4, vai: { muc: { ai: 'mucbanh', x: 512, them: ['tocKeo', 'kinhRam', 'mieng -45:0.85 2.5 cuoi 9 0'] } },
      dien: ['0.9 muc nhin trai', '1.7 muc nhin ta', `${NHAYM} muc mat nhayP 1.35`, '4 muc nhin ta', '6.1 muc nhin trai', '6.9 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc; p.nhinRot *= 0.7
        const v = khoang(ta, 0.6, 1.75, 0.22), u = muot((ta - 0.85) / 0.6); p.tay.P = phaTay(p.tay.P, { c: [tron(38, -4, u), tron(-104, -141, u)], k: 1.1, dai: 92, tr: 1, nghi: false }, v); p.rot += -6 * khoang(ta, 0.75, 1.7, 0.25)
        // Hai ngón đẩy kính trượt xuống, nghiêng đầu nháy mắt.
        p.tay.P = phaTay(p.tay.P, { c: [28, -61 + 14 * haKinh(ta)], k: 1.25, dai: 58, tr: 1, chi: 0.7, nghi: false }, khoang(ta, HAK - 0.2, 4.85, 0.22)); p.tay.T = phaTay(p.tay.T, { c: [-29, -25], k: 1.2, dai: 54 }, khoang(ta, 0.4, 5.1, 0.3))
        p.rot += 7 * khoang(ta, HAK + 0.2, 4.7, 0.3) - 4 * xung(ta, NHAYM, NHAYM + 0.35); p.q += 0.05 * xung(ta, NHAYM - 0.2, NHAYM + 0.1) - 0.03 * khoang(ta, NHAYM, 3.9, 0.15)
        // Có người tung hoa hồng: đưa tay đón gọn, chìa tặng ta.
        p.tay.T = phaTay(p.tay.T, { c: [-48, -88], k: 0.8, dai: 58, nghi: false }, khoang(ta, 5.45, 6.6, 0.25)); p.tay.T = phaTay(p.tay.T, { c: [-47, -48], k: 1, dai: 52, nghi: false }, khoang(ta, 6.45, 8.8, 0.35)); p.q += 0.04 * rung(ta, 6.02, 15, 6); p.rot -= 5 * khoang(ta, 6.7, 8.7, 0.35)
        p.tay.P = phaTay(p.tay.P, { c: [28, -62], k: 1.25, dai: 58, tr: 1, chi: 0.7, nghi: false }, khoang(ta, 7.0, 8.3, 0.22))
      },
      dung(x) {
        const n = nen(x, 846), a = x.el(x.sau, 'g'), b = x.el(x.truoc, 'g'), hong1 = DO_THEM.hoahong('mau', 'P')[0].ve, m = x.vai.muc.m; a.innerHTML = mien('M424-20H600L842 890H182Z', '#f6e6b4') + E(512, 890, 330, 48, '#f6e6b4')
        return (ta, the, { hien }) => {
          const h = kep(hien); n(h); a.style.opacity = f(h * 0.85 * 100) / 100; if (h < 0.02) { sua1(b, ''); return } let d = ''
          const [X, Y] = diem(x, the, 'muc', [37, -72]), u = (ta - NHAYM - 0.05) / 0.95; if (u > 0 && u < 1) { const k = nay(u / 0.3) * (1 - muot((u - 0.45) / 0.55)); d += sao(X, Y, 128 * k, M.trang) + sao(X, Y, 64 * k, '#f3bf3f'); for (let i = 0; i < 10; i++) { const g = i * 0.628 + 0.3, r = 96 + 130 * u; d += vach(`M${f(X + r * C(g))} ${f(Y + r * S(g))}L${f(X + (r + 44 * k) * C(g))} ${f(Y + (r + 44 * k) * S(g))}`, i % 2 ? M.trang : '#f3bf3f', 11 * k) } }
          d += sao(X + 92, Y - 130, 40 * xung(ta, 3.4, 4.2), M.trang) + sao(330, 250, 34 * xung(ta, 1.35, 2.0), M.trang) + sao(690, 190, 44 * xung(ta, 1.5, 2.15), '#f3bf3f'); const [G, K] = diem(x, the, 'muc', [16, -62]); d += sao(G, K, 52 * xung(ta, DAYK + 0.1, DAYK + 0.75), M.trang)
          const t1 = 5.2, bay = kep((ta - t1) / 0.8), T = m.raSan(the.muc, the.muc.tay.T.c); if (ta > t1 && ta < 8.85) { const k = m.s * 1.15 * (1 - len(ta, 8.6, 0.22)) * kep((ta - t1) / 0.1), Px = tron(-300, T[0], bay ** 0.5), Py = tron(360, T[1], bay) - 40 * S(bay * PI); d += `<g transform="translate(${f(Px)} ${f(Py)}) rotate(${f(tron(96, -14, muot(bay)))}) scale(${f(k * 100) / 100})">${hong1}</g>` + (bay >= 1 ? ngon(T, 15) : '') }
          d += timBay(ta, 7, 8.4, 880, 520, { rong: 40, cao: 220, nhip: 0.45 }); sua1(b, d)
        }
      },
    },
  })

  /* ================= 健: chạy tại chỗ, nhảy dây, nâng tạ ================= */
  const CHAYB = [0.55, 2.95], DAYN = [3.35, 5.95], TA = [6.35, 8.3], NHIPD = 0.52
  Object.assign(CANH, {
    健: {
      lon: 5.1, dat: 880, D: 10, vai: { muc: { ai: 'muctomat', x: 512, them: ['aomau luc', 'bangdau son', 'mohoi 2 8.2 ban', 'mieng -35:1.1 0.9 cuoito 3 0 3.5 cuoi 5.9 0 6.5 rang 8.05 0 8.35 cuoito 9.5 0'] } },
      dien: ['1.4 muc mat vui 1.4', '4 muc mat vui 1.8', '6.45 muc mat chat 1.6', '8.35 muc mat vui 1.1'],
      sua(the, ta) {
        const p = the.muc, c = khoang(ta, ...CHAYB, 0.2), w = ta * 13.5, d = khoang(ta, ...DAYN, 0.2), v = (ta - DAYN[0]) / NHIPD, n = v - Math.floor(v)
        // Chạy: gối nhấc cao, hai tay đánh ngược nhau.
        if (c > 0) { p.dy -= 7 * Math.abs(S(w)) * c; p.rot += (4 + 2.5 * S(w)) * c; p.q += 0.03 * C(w * 2) * c; p.chan = (i, q) => [q[0] + 9 * C(w + i * PI) * c, q[1] - 20 * Math.max(0, S(w + i * PI)) * c]; p.tay.T = phaTay(p.tay.T, { c: [-44 + 9 * S(w), -48 - 20 * S(w)], k: 1.1, dai: 50, nghi: false }, c); p.tay.P = phaTay(p.tay.P, { c: [44 + 9 * S(w), -48 + 20 * S(w)], k: 1.1, dai: 50, nghi: false }, c) }
        if (d > 0) { const b = S(kep((n - 0.12) / 0.76) * PI) * d; p.dy -= 19 * b; p.bong = Math.max(p.bong, b); p.q += 0.08 * (1 - b) * d * (n < 0.12 || n > 0.88 ? 1 : 0.2) - 0.03 * b; for (const [t, h] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [h * (56 + 3 * C(v * 2 * PI)), -40 + 4 * S(v * 2 * PI)], k: 0.8, dai: 50, nghi: false }, d) }
        // Tạ: cúi nhấc khỏi đất, đẩy qua đầu ba lần.
        const g = khoang(ta, ...TA, 0.25), dau = 1 - len(ta, 6.65, 0.35) + len(ta, 8.0, 0.25), len3 = [6.98, 7.38, 7.78].reduce((s, a) => s + xung(ta, a, a + 0.36), 0); this.cao = tron(tron(-52, -132, kep(len3)), -9, kep(dau)); p.q += g * (0.13 * kep(dau) + 0.05 * (1 - kep(len3)) * (1 - kep(dau)) - 0.04 * kep(len3)); p.dx += 0.6 * S(ta * 45) * g * (1 - kep(dau))
        for (const [t, h] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [h * 45, this.cao], k: 0.7, dai: 50, nghi: false }, g)
        // Kết: hai cú nhảy dang tay dang chân như ngôi sao.
        for (const t0 of [8.55, 9.12]) { bat(p, ta, t0, 17, 0.42, 0.09); const k = S(kep((ta - t0) / 0.42) * PI); if (k > 0) p.chan = (i, q) => [q[0] * (1 + 0.9 * k), q[1] - 5 * k] } for (const [t, h] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [h * 54, -98], k: 0.7, dai: 62, nghi: false }, khoang(ta, 8.45, 9.6, 0.15))
      },
      dung(x) {
        const n = nen(x, 830), s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc; n(h); let a = '', b = ''; if (h > 0.02) {
            const c = khoang(ta, ...CHAYB, 0.2), troi = 760 * kep(ta - CHAYB[0], 0, 2.4); for (let i = 0; i < 6; i++) { const X = ((((i * 213 - troi) % 1280) + 1280) % 1280) - 120; a += E(X, 900 + ((i * 47) % 100), 18, 8, DAT_DAM, `opacity="${f(h * 10) / 10}"`) } if (c > 0.02) { for (let i = 0; i < 4; i++) { const u = (ta * 1.7 + i * 0.27) % 1; a += vach(`M${f(300 - 170 * u)} ${430 + i * 105}h${f(-90 * S(u * PI))}`, BAC, 11 * c) } b += bui(440, 884, (ta * 2.15) % 1, 1.1 * c, -1, DAT_DAM) }
            const T = m.raSan(p, p.tay.T.c), P = m.raSan(p, p.tay.P.c), d = khoang(ta, ...DAYN, 0.15), v = ((ta - DAYN[0]) / NHIPD - 0.5) * 2 * PI
            if (d > 0.02) { const Y = (T[1] + P[1]) / 2, day = -C(v), yG = day > 0 ? 892 : 90, cy = Y + ((yG - Y) * Math.abs(day)) / 0.75, L = `M${f(T[0])} ${f(T[1])}C${f(T[0] - 60)} ${f(cy)} ${f(P[0] + 60)} ${f(cy)} ${f(P[0])} ${f(P[1])}`, z = vach(L, M.son, 10 * d); if (S(v) > 0) a += z; else b += z; for (const [q, l] of [[T, -1], [P, 1]]) b += vach(`M${f(q[0] - l * 6)} ${f(q[1])}l${l * 34} 8`, GO, 17 * d) + ngon(q, 13 * d) }
            const k = khoang(ta, TA[0] - 0.1, TA[1] + 0.15, 0.2); if (k > 0.02) { const Y = (T[1] + P[1]) / 2, dia1 = (X, r) => hop(X - 17, Y - r * k, X + 17, Y + r * k, 11, '#5b6472'); b += vach(`M${512 - 390 * k} ${f(Y)}H${512 + 390 * k}`, '#8f9592', 15) + dia1(512 - 330, 88) + dia1(512 + 330, 88) + dia1(512 - 368, 60) + dia1(512 + 368, 60) + ngon(T, 17) + ngon(P, 17); b += bui(200, 884, (ta - 8.22) / 0.5, 1.3, 0, DAT_DAM) + bui(824, 884, (ta - 8.22) / 0.5, 1.3, 0, DAT_DAM) }
            b += chumSao(ta, 8.5, 9.2, [[214, 300, 44], [812, 290, 48], [180, 560, 30], [850, 540, 32]])
          } sua1(s, a); sua1(g, b)
        }
      },
    },
  })

  /* ================= 康: ống nghe chạm ngực, tim hiện ra đập đều, dấu tích xanh ================= */
  const CHAM = 1.05, TICH = 3.1
  NHAN_VAT.muckham = { ...NHAN_VAT.muc, ten: 'Mực đi khám', mat: { y: -72, x: 12.5, to: 1.35 } }
  Object.assign(CANH, {
    康: {
      lon: 5.1, dat: 892, D: 9.4, vai: { bacsi: { x: 262, lon: 0.86 }, muc: { ai: 'muckham', x: 716, lon: 1.04, them: ['mieng -57:0.95 1.1 hau 1.6 0 3.3 cuoi 8.9 0'] } },
      dien: ['0.4 bacsi nhin muc', '0.45 muc nhin bacsi', '1.05 muc mat tron 0.6', '1.8 muc nhin xuong', '1.9 bacsi mat ngu 1', '3 bacsi nhin ta', '3.15 bacsi mat vui 1.1', '3.2 muc nhin ta', '3.4 muc mat vui 1.2', '5.2 bacsi nhin muc', '5.5 muc mat vui 1.7', '6 bacsi gat', '7.4 muc nhin bacsi', '7.6 bacsi mat vui 1', '8.2 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, b = the.bacsi, m = vai.muc.m; b.rot += 5 * khoang(ta, 0.6, 4.6, 0.3); p.nhinRot *= 0.4; b.nhinRot *= 0.4
        p.dy -= 5 * xung(ta, CHAM, CHAM + 0.28); p.dx += 0.7 * S(ta * 48) * khoang(ta, CHAM, 1.6, 0.12); p.q += 0.05 * khoang(ta, CHAM + 0.05, 1.7, 0.15) - 0.05 * khoang(ta, 2, 2.9, 0.4)
        bat(p, ta, 5.45, 14, 0.46); bat(p, ta, 6.1, 14, 0.46); for (const [t, h] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [h * (44 + 3 * S(ta * 11)), -100], k: 0.8, dai: 62, nghi: false }, khoang(ta, 5.35, 7, 0.22))
        const N = m.raSan(p, [-13, -33]), ve = len(ta, 4.55, 0.45), Q = vai.bacsi.m.raSan(b, [44, -26]); this.N = [tron(N[0], Q[0], ve), tron(N[1], Q[1], ve)]; tayToi(vai, the, 'bacsi', 'P', this.N, Math.min(len(ta, 0.5, CHAM - 0.5), 1 - len(ta, 8.6, 0.3)), { k: 0.35, dai: 50, tr: 1 })
        b.tay.T = phaTay(b.tay.T, { c: [-40, -88 + 3 * S(ta * 8)], k: 0.8, dai: 56, nghi: false }, khoang(ta, 5.3, 6.9, 0.3))
      },
      dung(x) {
        const n = nen(x, 842), g = x.el(x.truoc, 'g'), tim = document.createElementNS(NS, 'g'), m = x.vai.muc.m, B = x.vai.bacsi.m, TIMTO = 'M0 17C-28-2-24-24-10-23C-4-22 0-17 0-13C0-17 4-22 10-23C24-24 28-2 0 17Z'; m.gThan.append(tim)
        return (ta, the, { hien }) => {
          const h = kep(hien); n(h); if (h < 0.02) { sua1(g, ''); sua1(tim, ''); return }
          const z = nay((ta - CHAM - 0.2) / 0.4) * h, nh = dapTim(ta - 1.7); let t = ''; if (z > 0.01) { for (let i = 0; i < 9; i++) { const u = (ta - 1.72 - i * DAPTIM) / 0.75; if (u > 0 && u < 1) t += `<path transform="translate(1 -30) scale(${f((1 + 0.42 * u) * 100) / 100})" d="${TIMTO}" fill="none" stroke="#e8877b" stroke-width="${f(3.4 * (1 - u))}"/>` } t += `<g transform="translate(1 -30) scale(${f(z * (0.94 + 0.17 * nh) * 100) / 100})">${mien(TIMTO, '#e23c2f')}${vach('M-14-10C-14-15-11-18-8-18', '#f7a79c', 2.6)}</g>` } sua1(tim, t)
          // Dây ống nghe chạy từ cổ bác sĩ tới mặt nghe.
          const [a, b] = B.raSan(the.bacsi, [6, -36]), [X, Y] = this.N, k = kep((ta - 0.5) / 0.3) * h; let d = k > 0.02 ? `<g opacity="${f(k * 100) / 100}">${vach(`M${f(a)} ${f(b)}C${f(a + 60)} ${f(b + 120)} ${f(X - 150)} ${f(Y + 130)} ${f(X - 10)} ${f(Y + 4)}`, '#31414f', 11)}${cham(f(X), f(Y), 25, '#31414f', 'stroke="var(--giay)" stroke-width="5"')}${cham(f(X), f(Y), 14, M.bac)}</g>` : ''
          const u = nay((ta - TICH) / 0.35) * (1 - len(ta, 8.75, 0.35)); if (u > 0.02) d += `<g transform="translate(392 190) scale(${f(u * (1 + 0.03 * S(ta * 5)) * 100) / 100})">${cham(0, 0, 112, M.trang)}${dauTich(-3, 2, (ta - TICH - 0.15) / 0.4, 0.98)}</g>`
          d += chumSao(ta, 5.4, 8, [[566, 110, 34], [232, 150, 30], [950, 300, 36]]); sua1(g, d)
        }
      },
    },
  })

  /* ================= 力: đẩy xe tải, mũi tên to dần theo sức ================= */
  const LAN = 4.55, quangLan = (t) => { const u = Math.max(0, t - LAN), v = u < 1.2 ? 90 * u * u : 129.6 + 216 * Math.min(u - 1.2, 2.4) + 70 * (1 - Math.exp(-Math.max(0, u - 3.6) * 3)); return 16 * nay((t - 2.3) / 0.25) + v }
  const banhXe = (cx, g) => `<g transform="translate(${cx} -15) rotate(${f(g)})">${cham(0, 0, 15.5, M.muc)}${cham(0, 0, 8.6, '#c9c4b8')}${vach('M-7 0H7M0-7V7', '#8a857b', 2.6)}</g>`
  NHAN_VAT.xehang = { ...NHAN_VAT.xetai, ten: 'Xe tải chở nặng', mon: () => [...NHAN_VAT.xetai.mon('mau').slice(0, 2), { lop: 'than', thu: 2, goc: [-34, -46], ve: hop(-97, -88, -56, -46, 3, '#c9985c') + hop(-54, -80, -12, -46, 3, '#8fb8d3') + hop(-10, -90, 30, -46, 3, M.nghe) + vach('M-97-67H-56M-33-80V-46M-10-68H30', '#8a6a3e', 2.4) + hop(-78, -112, -34, -88, 3, '#b98448') + vach('M-56-112V-88', '#7d5a30', 2.4) }, { lop: 'than', thu: 1, goc: [0, -19], ve: '', song: (g, t) => { const k = (quangLan(t) / 3 / 15.5) * 57.3; g.innerHTML = banhXe(-66, k) + banhXe(66, k) } }] }
  const sucLuc = (t) => 0.32 * khoang(t, 0.75, 1.75, 0.25) + 0.62 * khoang(t, 1.95, 3.3, 0.3) + khoang(t, 3.85, 8.1, 0.5)
  Object.assign(CANH, {
    力: {
      lon: 4.75, dat: 872, D: 10, vai: { xe: { ai: 'xehang', x: 682, lon: 3 / 4.75 }, muc: { ai: 'muctomat', x: 222, y: 880, lon: 0.94, them: ['mohoi 1.2 8 ban', 'mieng -34:1.15 0.9 bi 1.9 rang 3.3 hau 3.85 rang 5.6 hato 7.9 0 8.4 cuoito 9.5 0'] } },
      dien: ['0.4 xe nhin muc', '0.7 muc nhin xe', '1.3 xe mat lo 1', '1.95 muc mat chat 1.35', '2.3 xe mat tron 0.6', '3.3 muc nhin xe', '3.85 muc mat chat 1.7', '3 xe nhin muc', '4.6 xe mat hoang 0.9', '5.55 muc mat gian 2.3', '5.6 xe nhin phai', '6 xe mat vui 1.6', '8.1 muc nhin ta', '8.4 muc mat vui 1.1', '8.6 xe nhin muc', '8.7 xe mat vui 0.8'],
      sua(the, ta, vai) {
        const p = the.muc, x1 = the.xe, k = sucLuc(ta), m = vai.muc.m, day1 = khoang(ta, 0.55, 8.1, 0.3), di = khoang(ta, LAN, 8.05, 0.3), q = quangLan(ta)
        nin(vai.xe.m, x1, ta, this.D, 0.1); x1.dy -= 0.8 * Math.abs(S(ta * 17)) * di; x1.rot += 1.1 * rung(ta, 2.3, 20, 6) - 0.5 * khoang(ta, 3.9, LAN + 0.4, 0.2); x1.dx += 0.35 * S(ta * 44) * khoang(ta, 3.9, LAN, 0.2)
        p.nhinRot *= 0.3; p.rot += (6 + 8 * k) * day1; p.dx += 0.9 * S(ta * 47) * k * day1; p.q += (0.07 - 0.05 * k) * day1; m.x = 222 - (10 + 6 * k) * day1
        // Chân đạp: trượt tại chỗ khi xe chưa nhúc nhích, bước đều khi xe lăn.
        const tr = khoang(ta, 0.8, LAN, 0.2) * k; if (di > 0.01) { const dx0 = p.dx; diBo(p, q / m.s, di, 30); p.dx = dx0 } else if (tr > 0.01) p.chan = (i, c) => { const u = (ta * 2.6 + i * 0.4) % 1; return [c[0] - 14 * u * tr - 5, c[1] - 5 * S(u * PI) * tr * (i % 2)] }
        for (const [t, y] of [['T', -72], ['P', -50]]) tayToi(vai, the, 'muc', t, vai.xe.m.raSan(x1, [-101, y]), day1, { k: 0.5, dai: 40, tr: 0 })
        // Xong việc: quệt mồ hôi trán, tay kia vỗ vỗ đuôi xe.
        p.tay.T = phaTay(p.tay.T, { c: [-10 + 12 * S(ta * 8), -76], k: 0.8, dai: 62, tr: 1, nghi: false }, khoang(ta, 8.3, 9.4, 0.25)); tayToi(vai, the, 'muc', 'P', [392, 650 + 18 * Math.abs(S(ta * 9))], khoang(ta, 8.35, 9.5, 0.25), { k: 0.5, dai: 40 })
      },
      dung(x) {
        const n = nen(x, 822), s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), nh = DO_CANH.nhuom(x, 'muc', M.son)
        return (ta, the, { hien }) => {
          const h = kep(hien), k = sucLuc(ta), q = quangLan(ta); n(h); nh(0.62 * kep((k - 0.35) / 0.65) * khoang(ta, 1.9, 8.3, 0.4) * h); let a = '', b = ''
          if (h > 0.02) {
            for (let i = 0; i < 7; i++) { const X = ((((i * 197 + 60 - q) % 1300) + 1300) % 1300) - 130; a += E(X, 912 + ((i * 41) % 92), 19, 8, DAT_DAM, `opacity="${f(h * 10) / 10}"`) }
            const z = 0.55 + 0.7 * k, d = 130 + 350 * k; if (k > 0.02) b += muiTen(390 + d / 2 + 10 * S(ta * 9) * k, 330, 0, d / z, nay(k / 0.3) * h * z)
            for (let i = 0; i < 3; i++) b += bui(136, 886, (ta * 1.9 + i / 3) % 1, 1.2 * k * khoang(ta, 0.9, 8, 0.2), -1, DAT_DAM)
            b += chumSao(ta, 8.4, 9.2, [[60, 300, 30], [366, 330, 36]])
          } sua1(s, a); sua1(g, b)
        }
      },
    },
  })

  /* ================= 敢: ván nhảy cao tít, sợ run chân mà vẫn nhảy ================= */
  const LAO = 4.15, TOM = 5.75, NGOI = 6.7, HOX = 806, HOY = 936, MATN = 640
  Object.assign(CANH, {
    敢: {
      lon: 4.35, dat: 556, D: 10.4, vai: { muc: { ai: 'muctomat', x: 520, them: ['mohoi 0.7 3.4', 'mieng -34:1.15 0.6 luon 2.35 bi 2.95 hau 3.15 bi 4.2 hato 5.75 0 6.95 cuoito 9.9 0'] } },
      dien: ['0.4 muc nhin xuongphai', '0.75 muc mat hoang 1.5', '2.25 muc nhin ta', '2.3 muc mat buon 0.95', '3.25 muc mat gian 0.55', '3.8 muc mat chat 1.95', '6.75 muc nhin ta', '7 muc mat vui 1.5', '8.9 muc mat vui 1'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, so = khoang(ta, 0.5, 3.2, 0.25); p.nhinRot *= 0.4
        if (ta < LAO) {
          // Run chân, nhìn xuống, nuốt nước bọt, rồi lùi một bước lấy đà.
          const nh = xung(ta, 1.05, 2.1); m.x = 520 + 34 * nh - 70 * len(ta, 3.3, 0.35) + 128 * len(ta, 3.78, 0.36); m.y = 556 + this.van(ta); p.rot += 11 * nh - 5 * khoang(ta, 2.2, 3.2, 0.3) - 6 * khoang(ta, 3.35, 3.85, 0.2) + 8 * len(ta, 3.8, 0.3); p.dx += 1.1 * S(ta * 49) * so; p.q += 0.07 * so + 0.07 * xung(ta, 2.95, 3.25) + 0.16 * xung(ta, 3.86, LAO + 0.06)
          p.chan = (i, c) => [c[0] + 2.6 * S(ta * 43 + i * 2.2) * so, c[1] - Math.abs(S(ta * 21 + i)) * 2.4 * so]
          for (const [t, h] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [h * 13, -33], k: 1.3, dai: 46, tr: 1, nghi: false }, khoang(ta, 0.55, 3.2, 0.25)); p.tay[t] = phaTay(p.tay[t], { c: [h * 48, -66], k: 0.8, dai: 52, nghi: false }, len(ta, 3.8, 0.25)) }
        } else if (ta < TOM) {
          const u = kep((ta - LAO) / (TOM - LAO)); p.dat = 0; p.bong = 1; m.x = tron(578, 512, muot(u * 1.4)); m.y = 556 + this.van(LAO) - 14 * S(kep(u / 0.4) * PI) + 270 * muot((u - 0.3) / 0.35) + 90 * muot((u - 0.8) / 0.2); p.hien = 1 - 0.12 * muot(u); p.rot += 9 * S(ta * 9) * (1 - u); p.chan = (i, c) => [c[0] * 1.25 + 7 * S(ta * 22 + i * 1.7), c[1] - 5 + 5 * C(ta * 22 + i * 1.7)]
          for (const [t, h] of [['T', -1], ['P', 1]]) p.tay[t] = { c: [h * (52 + 5 * S(ta * 24 + h)), -88 + 9 * C(ta * 24 + h)], k: 0.8, dai: 60, nghi: false }
        } else {
          const l = nay((ta - NGOI) / 0.5); m.x = 512; p.hien = tron(0.58, 1, kep(l)); m.y = tron(972, 752, l) + 9 * S(ta * 2.2) * kep(l); p.dat = 0; p.rot += 4 * S(ta * 1.9) * kep(l); p.q -= 0.08 * xung(ta, NGOI, NGOI + 0.4)
          for (const [t, h] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay({ c: [h * 52, -34 + 3 * S(ta * 4 + h)], k: 0.8, dai: 46, nghi: false }, { c: [h * (50 + 4 * S(ta * 11)), -96], k: 0.9, dai: 62, nghi: false }, khoang(ta, NGOI + 0.2, 8.7, 0.25))
        }
      },
      /** Đầu ván rung theo chân, võng xuống lúc lấy đà rồi bật lên. */
      van: (t) => 2.5 * S(t * 41) * khoang(t, 0.5, 3.2, 0.25) + 26 * xung(t, 3.84, LAO + 0.04) - 30 * rung(t, LAO + 0.02, 24, 4),
      dung(x) {
        const troi = x.el(x.sau, 'g'), xa = x.el(x.sau, 'g'), ho = x.el(x.sau, 'g'), may = x.el(x.sau, 'g'), van = x.el(x.sau, 'g'), sauN = x.el(x.sau, 'g'), n1 = matNuoc(sauN, { y: MATN - 14, a: 10, buoc: 310, mau: '#8cbfd8', toc: -38 }), n2 = matNuoc(x.truoc, { y: MATN + 14, a: 11, buoc: 270, mau: '#5b9fd0', toc: 46 }), g = x.el(x.truoc, 'g')
        troi.innerHTML = hop(-20, -20, 1044, 1050, 0, TROI); const cay = (X, Y, k) => vach(`M${X} ${Y}v${-10 * k}`, GO_DAM, 4 * k) + cham(X, Y - 17 * k, 10 * k, CO_DAM)
        xa.innerHTML = mien('M-20 880Q300 862 620 872T1044 866V1050H-20Z'.replace('T1044 866', 'Q832 882 1044 866'), CO) + cay(610, 912, 0.8) + cay(634, 926, 0.9) + cay(962, 908, 0.85) + cay(700, 990, 1.05) + cay(938, 1000, 1) + hop(664, 886, 690, 902, 1, M.son) + mien('M659 888L677 874L695 888Z', '#8c2a22')
        ho.innerHTML = E(0, 0, 92, 26, M.trang) + E(0, 0, 82, 21, '#5b9fd0') + vach('M-50-7H50M-62 1H62M-50 9H50', '#b9dcf0', 2)
        const dm = (X, Y, k) => `<g transform="translate(${f(X)} ${f(Y)}) scale(${k})">${mien('M-104 34C-150 32-152-22-108-28C-104-72-44-84-20-54C10-82 70-66 74-26C122-26 132 32 92 36Z', M.trang)}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien), tren = ta < TOM, u = kep((ta - LAO) / (TOM - LAO)), roi = 1500 * u * u - 120 * S(kep(u / 0.4) * PI); for (const e of [troi, xa, ho, may, van]) e.style.opacity = f(h * 100) / 100; for (const e of [xa, ho, may, van]) e.style.display = tren ? '' : 'none'; n1(ta, 0, tren ? 0 : h); n2(ta, 0, tren ? 0 : h * 0.94)
          if (tren) {
            const z = 1 + 15 * u ** 3.2, X = tron(HOX, 512, muot(u * 1.15)), Y = tron(HOY, 800, muot(u)); ho.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${f(z * 100) / 100} ${f(z * tron(1, 1.75, u) * 100) / 100})`); xa.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${f((1 + 4 * u ** 2.4) * 100) / 100}) translate(${-HOX} ${-HOY})`)
            may.innerHTML = [[250, 742, 0.72], [872, 700, 0.8], [560, 800, 0.5]].map(([a, b, k], i) => dm(a + 12 * S(ta * 0.7 + i * 2), b - roi * (0.8 + k * 0.5), k)).join('') + (u > 0.12 ? [0, 1, 2, 3].map((i) => { const v = (u * 2.6 + i * 0.27) % 1; return u < 0.93 ? dm(i % 2 ? 880 : 130, 1180 - 1420 * v, 0.7 + 0.2 * (i % 3)) : '' }).join('') + Array.from({ length: 6 }, (_, i) => { const v = (ta * 2.3 + i * 0.29) % 1; return vach(`M${120 + i * 158} ${f(1000 - 1000 * v)}v${f(120 * S(v * PI))}`, M.trang, 9 * kep(u * 4) * kep((1 - u) / 0.08), 'opacity=".8"') }).join('') : '')
            const v = this.van(ta); van.setAttribute('transform', `translate(0 ${f(-roi)})`); van.innerHTML = vach('M96 600V2600M206 600V2600', '#8f9592', 17) + vach(Array.from({ length: 30 }, (_, i) => `M96 ${650 + i * 66}H206`).join(''), '#8f9592', 11) + mien(`M-20 552H250Q520 ${f(552 + v * 0.35)} 708 ${f(554 + v * 1.1)}Q722 ${f(568 + v * 1.1)} 708 ${f(582 + v * 1.1)}Q520 ${f(588 + v * 0.35)} 250 590H-20Z`, BAC, `stroke="${GIAY}" stroke-width="3"`) + vach(`M-20 584H250Q520 ${f(582 + v * 0.35)} 706 ${f(577 + v * 1.1)}`, '#c9bfa9', 9) + mien('M70 590H232V622H70Z', '#6f7674')
          }
          let d = ''; for (const [t0, nn, cao, r1, r] of [[TOM + 0.02, 13, 520, 330, 27], [TOM + 0.1, 9, 330, 395, 20], [NGOI + 0.1, 9, 210, 280, 16]]) { const w = (ta - t0) / 0.95; if (w > 0 && w < 1) for (let i = 0; i < nn; i++) { const q = (i / (nn - 1)) * 2 - 1, H = cao * (0.55 + 0.45 * C(q * 1.4)), y = MATN + 10 - 4 * H * w * (1 - w); d += giotNho(512 + q * r1 * (0.25 + w), y, r * (0.7 + 0.4 * Math.abs(S(i * 2.7))) * kep((1 - w) / 0.15), i % 3 ? M.trang : '#b9dcf0', q * 60) } }
          const c = (ta - TOM + 0.12) / 0.6; if (!tren && c > 0 && c < 1) { const z = S(c * PI); d += mien(`M${f(512 - 210 * (0.6 + c))} ${MATN + 26}Q392 ${f(MATN - 60 * z)} 422 ${f(MATN - 430 * z)}Q512 ${f(MATN - 250 * z)} 602 ${f(MATN - 470 * z)}Q632 ${f(MATN - 60 * z)} ${f(512 + 210 * (0.6 + c))} ${MATN + 26}Z`, '#e8f4fa') }
          if (ta > TOM + 0.35 && ta < 9.9) { for (let i = 0; i < 3; i++) { const w = ((ta - TOM) / 1.5 + i / 3) % 1; d += `<ellipse cx="512" cy="${MATN + 34}" rx="${f(150 + 260 * w)}" ry="${f(18 + 26 * w)}" fill="none" stroke="${M.trang}" stroke-width="${f(8 * (1 - w) * h)}"/>` } for (let i = 0; i < 5; i++) { const w = (ta - TOM - 0.4 - i * 0.1) / 0.6; if (w > 0 && w < 1) d += cham(512 + (i - 2) * 26, f(MATN + 90 - 90 * w), f(15 * S(w * PI)), M.trang) } }
          sua1(g, d)
        }
      },
    },
  })
}
