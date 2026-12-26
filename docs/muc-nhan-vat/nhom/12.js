/* Nhóm 12. Quần áo.
   Mỗi món là mực hoá thành và cử động đúng cách món ấy được mặc. Ống tay, ống quần, gấu váy là một đường viền duy nhất tính theo góc,
   nên khớp nối luôn liền khối. DO_CANH.may giữ các hàm cắt may ấy cho chữ khác dùng lại. */
{
  const { goc, sao, tho } = DO_CANH, E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`
  /** Khoá chuyển động: K = [[giây, số hoặc mảng số], …], trượt êm giữa hai mốc. */
  const khoa = (t, K) => { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1]; if (!b || t <= a[0]) return a[1]; const u = muot((t - a[0]) / (b[0] - a[0])); return Array.isArray(a[1]) ? a[1].map((v, j) => tron(v, b[1][j], u)) : tron(a[1], b[1], u) }
  const nhip = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI))
  const huong = (g) => [C((g * PI) / 180), S((g * PI) / 180)]
  /** Một ống vải hai khúc bên phải: gốc c, góc khúc trên a, khúc dưới b (độ, 0 là ngang ra ngoài, 90 là thõng xuống). s = -1 là bên trái. */
  const ong = (s, c, a, b, { l1, l2, w0, w1 }) => {
    const A = huong(a), B = huong(b), N = huong((a + b) / 2 - 90), n = huong(b - 90), e = [c[0] + A[0] * l1, c[1] + A[1] * l1], h = [e[0] + B[0] * l2, e[1] + B[1] * l2], q = (p, v, k) => [s * (p[0] + v[0] * k), p[1] + v[1] * k]
    return { ngoai: [[...q(e, N, w0), 1], [...q(h, n, w1), 0.35]], trong: [[...q(h, n, -w1), 0.35], [...q(e, N, -w0), 1]], e: q(e, A, 0), h: q(h, B, 0),
      /** Khúc từ cổ tay lùi vào r0…r1, rộng hơn ống k. */
      cuff: (r0, r1, k = 1) => goc([[...q([h[0] - B[0] * r1, h[1] - B[1] * r1], n, w1 + k), 2], [...q([h[0] - B[0] * r0, h[1] - B[1] * r0], n, w1 + k), 3.5], [...q([h[0] - B[0] * r0, h[1] - B[1] * r0], n, -w1 - k), 3.5], [...q([h[0] - B[0] * r1, h[1] - B[1] * r1], n, -w1 - k), 2]]),
      /** Cả khúc dưới, để vẽ đè lên thân khi tay khoanh trước ngực. */
      duoi: goc([[...q(e, n, w1 + 1.5), 9], [...q(h, n, w1), 4], [...q(h, n, -w1), 4], [...q(e, n, -w1 - 1.5), 9]]) }
  }
  /** Áo có hai tay. the = { T: [a, b], P: [a, b], dai }. */
  const AO = { co: 14, dinh: -116, vai: [33, -108], nach: [33, -75], lai: 36, l1: 30, l2: 32, w0: 13.5, w1: 10.5 }
  const ao2 = (the, o = AO) => {
    const c = [o.vai[0] - 1, (o.vai[1] + o.nach[1]) / 2], T = ong(-1, c, ...the.T, { ...o, l2: o.l2 * (the.dai ?? 1) }), P = ong(1, c, ...the.P, { ...o, l2: o.l2 * (the.dai ?? 1) }), [vx, vy] = o.vai, [nx, ny] = o.nach
    return { T, P, D: outline([[o.co, o.dinh, 0.4], [vx, vy, 0.8], ...P.ngoai, ...P.trong, [nx, ny, 0.3], [o.lai, -7, 0.6], [o.lai - 4, 0, 0.4], [0, 1.5], [-o.lai + 4, 0, 0.4], [-o.lai, -7, 0.6], [-nx, ny, 0.3], ...T.trong.slice().reverse(), ...T.ngoai.slice().reverse(), [-vx, vy, 0.8], [-o.co, o.dinh, 0.4], [0, o.dinh + 5]]) }
  }
  const QUAN = { l1: 38, l2: 40, w0: 16, w1: 14.5 }
  const quan2 = (the, o = QUAN) => { const T = ong(-1, [17, -78], ...the.T, o), P = ong(1, [17, -78], ...the.P, o); return { T, P, D: outline([[27, -119, 0.3], [36, -90, 1], ...P.ngoai, ...P.trong, [0, -66, 0.35], ...T.trong.slice().reverse(), ...T.ngoai.slice().reverse(), [-36, -90, 1], [-27, -118, 0.3], [0, -116.5, 1]]) } }
  /** Đổi đường viền của một vật đang diễn (cả khuôn cắt của lớp ao). */
  const doiDang = (m, D) => { if (m.dD === D) return; m.dD = D; m.than.setAttribute('d', D); (m.khuon ??= m.g.querySelector('clipPath path')).setAttribute('d', D) }
  const NGHI = [58, 73], NEP = '#d8cdb6'
  DO_CANH.may = { ong, ao2, quan2, doiDang, khoa, nhip }

  /* ---------- 衣: vẫy một ống tay, rồi tự ôm mình cho ấm ---------- */
  const theAo = (t) => { const v = nhip(t, 1.75, 3.5) > 0 ? S(((t - 1.75) / 0.46) * 2 * PI) * kep((t - 1.7) / 0.15) * kep((3.5 - t) / 0.2) : 0, om = muot((t - 4.35) / 0.4) * (1 - muot((t - 6.2) / 0.45)), T = khoa(t, [[1.15, NGHI], [1.38, [70, 82]], [1.75, [-32, -56]], [3.5, [-32, -56]], [3.95, NGHI], [4.1, [30, 34]], [4.5, [80, 178]], [6.2, [80, 178]], [6.7, NGHI]]), P = khoa(t, [[3.9, NGHI], [4.15, [30, 34]], [4.62, [84, 170]], [6.2, [84, 170]], [6.75, NGHI]]); const b = S((t - 4.6) * 5) * om * 3; return { T: [T[0] - v * 5, T[1] - v * 21 + b], P: [P[0], P[1] - b], dai: 1 + 0.32 * om, om } }
  /* ---------- 衫: cài từng cúc, rồi đặt tay ngang bụng cúi chào ---------- */
  const theSomi = (t) => { const om = muot((t - 3.3) / 0.45) * (1 - muot((t - 5.6) / 0.45)); return { P: khoa(t, [[2.95, NGHI], [3.75, [90, 156]], [5.6, [90, 156]], [6.1, NGHI]]), T: khoa(t, [[2.95, NGHI], [3.75, [64, 80]], [5.6, [64, 80]], [6.1, NGHI]]), dai: 1 + 0.3 * om, om } }
  /** Áo sơ mi: cổ bẻ, nẹp cúc, túi ngực. cuc(i, t) là độ bung của cúc thứ i. */
  const coSomi = (z = 1) => `<g transform="translate(0 -108) scale(${z}) translate(0 108)">${mien('M-15-119Q0-112 15-119L12-104H-12Z', '#cbbfa6')}</g>`
  const canhCo = (s, z = 1) => `<g transform="translate(0 -106) scale(${s * z} ${z}) translate(0 106)">${mien(goc([[0.6, -105, 1], [14, -121, 3], [24, -113, 5], [22, -91, 3]]), M.trang, `stroke="${NEP}" stroke-width="2.4" stroke-linejoin="round"`)}</g>`
  const nutCuc = (y) => cham(0, y, 3.3, M.cham) + cham(-1, y - 0.6, 0.6, M.trang) + cham(1, y + 0.6, 0.6, M.trang)
  const thanSomi = [{ lop: 'than', thu: 0, goc: [0, -110], ve: coSomi() }, { lop: 'than', thu: 0, goc: [0, -60], ve: vach('M-5.500-100L-5.800 0M5.500-100L5.800 0', NEP, 2) }, { lop: 'than', thu: 1, goc: [21, -72], ve: mien(goc([[13, -55, 1.5], [28, -55.5, 1.5], [28, -42, 4], [20.5, -36, 3], [13, -42, 4]]), M.trang, `stroke="${NEP}" stroke-width="2.2"`) + vach('M13.500-50.500H27.500', NEP, 2) }]

  /* ---------- 裤: bước đi ---------- */
  const DUNG = [83, 88]
  const theQuan = (t) => { const di = muot((t - 1.3) / 0.3) * (1 - muot((t - 4.55) / 0.35)), w = ((t - 1.3) / 0.8) * 2 * PI, chan = (o) => { const x = S(w + o), len = Math.max(0, C(w + o)); return [83 - 21 * x * di - 10 * len * di, 88 - 21 * x * di + 20 * len * di] }, xoac = nhip(t, 5.3, 5.95); const T = chan(0), P = chan(PI); return { T: [T[0] - 27 * xoac, T[1] - 24 * xoac], P: [P[0] - 27 * xoac, P[1] - 24 * xoac], di, w } }

  /* ---------- 裙: gấu váy xoè theo tốc độ xoay ---------- */
  const xoayVay = (t) => khoa(t, [[1.25, 0], [1.6, -22], [3.35, 742], [3.75, 720], [4.9, 720], [5.2, 736], [6.6, 0], [6.9, 0]]), xoeVay = (t) => khoa(t, [[1.6, 0], [2.3, 1], [3, 0.95], [3.8, 0], [5.2, 0], [5.8, 0.85], [6.25, 0.7], [6.95, 0]])
  const vay2 = (g, x) => {
    const R = tron(55, 77, x), Y = tron(-6, -17, x), sau = tron(5, 11, x), r = (g * PI) / 180, day = (p) => [R * S(p) * (1 + 0.012 * C(6 * (p - r))), Y + sau * C(p) + 3.2 * C(6 * (p - r)) * (0.35 + 0.65 * C(p)), 1], P = Array.from({ length: 19 }, (_, i) => day(((90 - i * 10) * PI) / 180))
    /** Điểm trên mặt váy ở góc p, cao k (0 cạp, 1 gấu). */
    const mat = (p, k) => { const [a, b] = day(p), x0 = 25 * S(p), u = k ** 1.12; return [tron(x0, a, u), tron(-99 + 3 * C(p), b, k)] }
    return { R, Y, sau, r, mat, D: outline([[25, -108, 0.3], [27, -97, 0.6], [tron(27, R, 0.42), tron(-97, Y, 0.55), 1], [R, Y, 0.15], ...P.slice(1, -1), [-R, Y, 0.15], [-tron(27, R, 0.42), tron(-97, Y, 0.55), 1], [-27, -97, 0.6], [-25, -108, 0.3], [0, -105.5]]) }
  }

  Object.assign(NHAN_VAT, {
    aolen: vat('Áo len', 128, 116, ao2({ T: NGHI, P: NGHI }).D, { x: 13.5, y: -80, to: 1.45 }, () => [
      { lop: 'than', thu: 0, goc: [0, -112], ve: mien('M-15.500-117Q0-108 15.500-117Q13-101 0-100.500Q-13-101-15.500-117Z', '#8c2a22') + vach('M-15-115Q-11-102 0-101.500Q11-102 15-115', '#e27f6e', 4) },
      { lop: 'than', thu: 1, goc: [0, -46], ve: mien('M-35-55Q0-52 35-55L35.500-37Q0-34-35.500-37Z', M.kem) + vach('M-35-30Q0-27 35.500-30', M.kem, 3.4) },
      { lop: 'than', thu: 2, goc: [0, 0], ve: mien('M-36-11Q0-8 36-11L33 1Q0 3-33 1Z', '#a32c22') },
      { lop: 'than', thu: 2, goc: [0, -60], ve: '', song: (g, t) => { const { T, P } = ao2(theAo(t)); g.innerHTML = mien(T.cuff(-1, 9, 0.8), '#a32c22') + mien(P.cuff(-1, 9, 0.8), '#a32c22') } },
      { lop: 'truoc', thu: 2, goc: [0, -60], ve: '', song: (g, t) => { const q = theAo(t), k = kep(q.om * 3 - 1); if (q.om <= 0.02) { g.innerHTML = ''; return } const { T, P } = ao2(q); g.innerHTML = [P, T].map((o) => mien(o.duoi, M.son, `stroke="#a32c22" stroke-width="${f(2.6 * k)}" stroke-linejoin="round"`) + mien(o.cuff(-1, 9, 0.8), '#a32c22')).join('') } },
    ], { mau: { mau: M.son } }),
    somi: vat('Áo sơ mi', 128, 116, ao2({ T: NGHI, P: NGHI }).D, { x: 14, y: -78, to: 1.45 }, () => [...thanSomi,
      { lop: 'than', thu: 1, goc: [0, -104], ve: canhCo(-1) + canhCo(1) },
      ...[-88, -64, -44, -24].map((y, i) => ({ lop: 'than', thu: 1, goc: [0, y], ve: nutCuc(y), dong: (t) => { const k = nay((t - 1.35 - i * 0.3) / 0.28); return `translate(0 ${y}) scale(${Math.max(0.001, k).toFixed(3)}) rotate(${f(120 * (1 - k))}) translate(0 ${-y})` } })),
      { lop: 'than', thu: 2, goc: [0, -60], ve: '', song: (g, t) => { const { T, P } = ao2(theSomi(t)); g.innerHTML = [T, P].map((o) => mien(o.cuff(-1, 10, 0.8), M.trang, `stroke="${NEP}" stroke-width="2.2"`)).join('') } },
      { lop: 'truoc', thu: 2, goc: [0, -60], ve: '', song: (g, t) => { const q = theSomi(t), k = kep(q.om * 3 - 1); if (q.om <= 0.02) { g.innerHTML = ''; return } const { P } = ao2(q); g.innerHTML = mien(P.duoi, M.trang, `stroke="${NEP}" stroke-width="${f(2.6 * k)}" stroke-linejoin="round"`) + mien(P.cuff(-1, 10, 0.8), M.trang, `stroke="${NEP}" stroke-width="2.2"`) } },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
    quanbo: vat('Quần bò', 84, 119, quan2({ T: DUNG, P: DUNG }).D, { x: 14, y: -86, to: 1.45 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -116], ve: mien('M-50-130H50V-104Q0-101-50-104Z', M.chamDam) },
      { lop: 'than', thu: 1, goc: [0, -110], ve: vach('M-15-117.500V-102M15-117.500V-102', '#7da3c4', 4) + cham(0, -109.500, 3.6, M.nghe) + vach('M0-102V-73M-33-95Q-21-95-19-103M33-95Q21-95 19-103', '#7da3c4', 2, 'stroke-dasharray="4.500 4"') },
      { lop: 'than', thu: 2, goc: [0, -20], ve: '', song: (g, t) => { const { T, P } = quan2(theQuan(t)); g.innerHTML = [T, P].map((o) => mien(o.cuff(-1, 10, 1.4), '#8fb3d1')).join('') } },
    ], { mau: { mau: M.cham } }),
    vayxoe: vat('Cái váy', 114, 108, vay2(0, 0).D, { x: 14, y: -58, to: 1.45 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -20], ve: '', song: (g, t) => { const x = xoeVay(t), v = vay2(0, x); g.innerHTML = x > 0.03 ? E(0, v.Y - 1, v.R * 0.985, v.sau + 2, '#8f3350') : '' } },
      { lop: 'than', thu: 0, goc: [0, -100], ve: '', song: (g, t) => {
        const v = vay2(xoayVay(t), xoeVay(t)); let nep = '', bi = ''
        for (let i = 0; i < 6; i++) { const p = v.r + ((i + 0.5) * PI) / 3; if (C(p) > 0.36) { const a = v.mat(p, 0.12), b = v.mat(p, 0.5), c = v.mat(p, 0.97); nep += `M${f(a[0])} ${f(a[1])}Q${f(b[0])} ${f(b[1])} ${f(c[0])} ${f(c[1])}` } }
        for (let i = 0; i < 12; i++) { const p = v.r + ((i + 0.5) * PI) / 6, c = C(p); if (c > 0.08) { const [x, y] = v.mat(p, i % 2 ? 0.84 : 0.76); bi += E(x, y, 3.8 * c ** 0.6, 3.8, '#f0a9b8') } }
        g.innerHTML = vach(nep, '#b9466a', 2.6) + bi
      } },
      { lop: 'than', thu: 1, goc: [0, -100], ve: mien(goc([[-26, -109, 3], [0, -106.5, 20], [26, -109, 3], [28.5, -95, 3], [0, -91.5, 20], [-28.5, -95, 3]]), '#a93a5e') + '' },
      { lop: 'than', thu: 1, goc: [0, -100], ve: `<g transform="rotate(-6)">${no(0.62, M.trang, '#e6c9cc')}</g>`, sang: (t) => (C((xoayVay(t) * PI) / 180 + 0.55) > 0.3 ? 1 : 0), dong: (t) => { const p = (xoayVay(t) * PI) / 180 + 0.55; return `translate(${f(28 * S(p))} ${f(-102 + 3 * C(p))}) scale(${Math.max(0.2, kep(C(p) * 1.2)).toFixed(2)} 1)` } },
    ], { mau: { mau: M.hong } }),
    /* ---------- Chiếc tất: mũi tất thủng một lỗ ---------- */
    tat: vat('Chiếc tất', 104, 124, outline([[-34, -121, 0.4], [-8, -123], [18, -121, 0.4], [19, -98], [17, -62], [24, -45], [46, -36], [65, -24], [67, -8], [54, 0], [20, 0], [-14, 1], [-34, -6], [-41, -24], [-36, -46], [-33, -72], [-35, -98]]), { giua: -8, x: 13, y: -61, to: 1.45 }, () => [
      { lop: 'ao', thu: 0, goc: [-8, -60], ve: [[-99, 8], [-86, 8]].map(([y, h]) => mien(`M-60 ${y}Q-8 ${y + 4} 40 ${y}V${y + h}Q-8 ${y + h + 4}-60 ${y + h}Z`, M.trang)).join('') + vach('M30-70Q24-24 14 12', M.trang, 8) + vach('M44-70Q39-24 29 12', M.trang, 8) },
      { lop: 'ao', thu: 1, goc: [-36, -20], ve: mien('M-60-44C-30-42-14-28-13 8H-60Z', M.cham) },
      { lop: 'ao', thu: 1, goc: [60, -16], ve: mien('M49-50C41-36 40-16 46 8H80V-50Z', M.cham) },
      { lop: 'than', thu: 2, goc: [-8, -118], ve: mien(goc([[-37, -124, 5], [-8, -126, 30], [21, -124, 5], [21, -107, 4], [-8, -104.5, 30], [-37, -107, 4]]), M.cham) + vach('M-27-118.500V-111M-17-118V-110M-7-118V-109.500M3-118V-110M13-118.500V-111', '#5a86b3', 2.4) },
      { lop: 'than', thu: 2, goc: [58, -16], ve: '', song: (g, t) => { const u = khoa(t, [[3.55, 0], [3.85, 1.12], [4, 1], [5.55, 1], [5.75, 1.15], [5.95, 0]]), lo = khoa(t, [[3.45, 0], [3.6, 1], [5.95, 1], [6.15, 0]]), ng = S((t - 4) * 9) * 7 * kep((t - 4) / 0.2) * kep((5.55 - t) / 0.2); g.innerHTML = lo > 0.02 ? E(58, -17, 7.5 * lo, 8.5 * lo, '#16304d') + (u > 0.02 ? mien(khucTua([57, -16], [57 + 10 * u, -18], [57 + 20 * u, -24 * u - 17 * (1 - u) + ng], (k) => 5.6 - 2.4 * k), M.muc) : '') : '' } },
    ], { mau: { mau: M.nghe } }),
    /* ---------- Mũ phớt ---------- */
    muphot: vat('Cái mũ', 150, 96, outline([[-75, -25, 0.8], [-62, -24], [-45, -31, 0.4], [-41, -62], [-34, -87], [-16, -96], [0, -88], [17, -96], [35, -86], [42, -61], [45, -31, 0.4], [62, -25], [75, -27, 0.8], [66, -10], [36, -1], [0, 1.5], [-36, 0], [-66, -9]]), { x: 14.5, y: -61, to: 1.5 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -36], ve: mien('M-60-45Q0-32 60-45V-29Q0-14-60-29Z', M.son) },
      { lop: 'than', thu: 1, goc: [0, -90], ve: vach('M-9-90Q0-80 9-90', '#8a5029', 3) + vach('M-68-20Q-34-7 0-6Q34-7 68-21', '#c78a58', 3) },
      { lop: 'than', thu: 2, goc: [36, -34], lac: 0.7, ve: mien('M34-42C34-62 42-78 54-88C58-72 52-52 41-38Z', M.trang) + vach('M37-42C40-58 45-70 51-79', NEP, 2) + mien(goc([[29, -45, 2], [41, -47.5, 2], [42, -29, 2], [30, -26, 2]]), '#a32c22') },
    ], { mau: { mau: M.de } }),
    aothun: vat('Áo cộc tay', 100, 74, ao2({ T: [44, 48], P: [44, 48] }, { co: 13, dinh: -76, vai: [30, -70], nach: [30, -40], lai: 32, l1: 14, l2: 13, w0: 13.5, w1: 12.5 }).D, { x: 13, y: -44, to: 1.4 }, () => [
      { lop: 'than', thu: 0, goc: [0, -72], ve: mien('M-14.500-77Q0-69 14.500-77Q12-62 0-61.500Q-12-62-14.500-77Z', '#255a53') + vach('M-14-75Q-10-63 0-62.500Q10-63 14-75', '#8cc0b2', 3.6) },
      { lop: 'than', thu: 1, goc: [0, -24], ve: mien('M-31-27Q0-24 31-27L31.500-19Q0-16-31.500-19Z', M.trang) + mien('M-31.500-14Q0-11 31.500-14L31.800-9Q0-6-31.800-9Z', M.trang) },
    ], { mau: { mau: M.ngoc } }),
    quanngan: vat('Quần của bộ', 84, 76, quan2({ T: [82, 87], P: [82, 87] }, { l1: 38, l2: 40, w0: 16.5, w1: 15 }).D, { x: 13, y: -88, to: 1.4 }, () => [], { mau: { mau: M.nau } }),
  })
  // Quần trong bộ: ống dài, ngắn đũng hơn quần bò để cả bộ cân nhau.
  const boQuan = (the) => { const o = { l1: 28, l2: 30, w0: 15.5, w1: 14 }, T = ong(-1, [16, -58], ...the.T, o), P = ong(1, [16, -58], ...the.P, o); return { T, P, D: outline([[27, -86, 0.3], [33, -66, 1], ...P.ngoai, ...P.trong, [0, -47, 0.35], ...T.trong.slice().reverse(), ...T.ngoai.slice().reverse(), [-33, -66, 1], [-27, -85, 0.3], [0, -84, 1]]) } }
  const theBo = (t) => { const x = nhip(t, 3.5, 3.95) + nhip(t, 3.95, 4.4) * 0; const a = nhip(t, 2.95, 3.35), b = nhip(t, 3.35, 3.75), c = khoa(t, [[4.6, 0], [4.95, 1], [6.5, 1], [6.9, 0]]); return { T: [82 - 24 * a - 14 * c, 87 + 12 * a - 14 * c], P: [82 - 24 * b - 4 * c, 87 + 12 * b - 4 * c] } }
  NHAN_VAT.quanngan = vat('Quần của bộ', 76, 86, boQuan({ T: [82, 87], P: [82, 87] }).D, { x: 12, y: -61, to: 1.3 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -80], ve: mien('M-50-95H50V-73Q0-70-50-73Z', '#5c301a') + cham(0, -78, 4, M.nghe) },
    { lop: 'than', thu: 1, goc: [0, -60], ve: vach('M-30-66Q-20-66-18-73M30-66Q20-66 18-73', '#a4663f', 2.4) },
  ], { mau: { mau: M.nau } })
  /** Dây giày thắt nơ, hai cánh nơ nảy theo nhịp giậm. */
  DO_THEM.nogiay = () => [{ lop: 'truoc', thu: 3, goc: [2, -49], lac: 1.4, ve: `<g transform="translate(5 -47) rotate(34) scale(0.8)">${vach('M0 0C-6-14-22-16-21-6C-20 2-8 3 0 0C6-14 22-16 21-6C20 2 8 3 0 0', M.trang, 5)}${cham(0, 0, 3.6, M.trang)}</g>` }]
  const boAo = { co: 13, dinh: -76, vai: [30, -70], nach: [30, -40], lai: 32, l1: 14, l2: 13, w0: 13.5, w1: 12.5 }

  Object.assign(CANH, {
    衣: { lon: 5, dat: 822, vai: { aolen: { x: 512 } }, dien: ['1.3 aolen nhin ta', '2.1 aolen mat vui 1.2', '3.6 aolen nhin xuong', '4.55 aolen mat vui 1.6', '4.6 aolen nhin ta'],
      sua: (the, ta) => { const p = the.aolen, q = theAo(ta); p.rot += 4 * nhip(ta, 1.6, 3.7) + S((ta - 4.6) * 2.5) * 3 * q.om; p.q += 0.03 * q.om - 0.03 * nhip(ta, 1.6, 2) },
      dung: ({ vai }) => (ta) => doiDang(vai.aolen.m, ao2(theAo(ta)).D) },
    服: { lon: 4.7, dat: 890, vai: { quan: { ai: 'quanngan', x: 512 }, ao: { ai: 'aothun', x: 512, y: 890 - 76 * 4.7 } }, net: { ao: [4, 5, 6, 7], quan: [0, 1, 2, 3] },
      dien: ['1.3 ao nhin xuong', '1.4 quan nhin len', '2.4 ao mat tron 0.5', '3 ao nhin ta', '3 quan nhin ta', '4.7 ao mat vui 1.5', '4.8 quan mat vui 1.4', '6.8 ao nhin ta'],
      // Áo nhấc lên rồi ngồi xuống đúng cạp quần, cả bộ nhún một cái và đứng tạo dáng.
      sua: (the, ta) => { const a = the.ao, q = the.quan, h = nhip(ta, 1.95, 2.75), r = ta - 2.75, nun = r > 0 ? 0.11 * Math.exp(-r * 5) * S(r * 17) : 0, z = khoa(ta, [[4.6, 0], [4.95, 1], [6.5, 1], [6.9, 0]]); a.dat = 0; q.q += nun; a.dy += -19 * h + 86 * nun * 0.9; a.q += -0.06 * h + nun * 0.6; a.rot += 7 * S(ta * 8) * h * 0.6 - 5 * z; q.rot -= 1 * z; a.dx -= 1 * z; for (const p of [a, q]) p.dy -= (nhip(ta, 2.95, 3.35) + nhip(ta, 3.35, 3.75)) * 5; q.bong = 0 },
      dung: ({ vai }) => (ta) => { const c = khoa(ta, [[1.9, 0], [2.3, 1], [2.75, 0], [4.6, 0], [4.95, 0.75], [6.5, 0.75], [6.9, 0]]), v = c * 40; doiDang(vai.ao.m, ao2({ T: [44 - v, 48 - v], P: [44 - v, 48 - v] }, boAo).D); doiDang(vai.quan.m, boQuan(theBo(ta)).D) } },
    衫: { lon: 5.1, dat: 818, vai: { somi: { x: 512 } }, dien: ['1.2 somi nhin xuong', '2.6 somi nhin ta', '2.7 somi nhun', '3.8 somi mat vui 1.7', '6.2 somi nhin ta'],
      sua: (the, ta) => { const p = the.somi; const cui = khoa(ta, [[3.55, 0], [4, 1], [5.2, 1], [5.7, 0]]); p.rot -= 13 * cui; p.dx += 12 * cui; p.q += 0.05 * nhip(ta, 3.6, 5.6) },
      dung: ({ vai }) => (ta) => doiDang(vai.somi.m, ao2(theSomi(ta)).D) },
    裤: { lon: 5.8, dat: 872, vai: { quanbo: { x: 512 } }, dien: ['1.2 quanbo nhin phai', '2.9 quanbo nhin trai', '4.6 quanbo nhin ta', '5.3 quanbo mat vui 1.3'],
      sua: (the, ta) => { const p = the.quanbo, q = theQuan(ta), h = nhip(ta, 5.25, 5.95), r = ta - 5.95; p.dx += khoa(ta, [[1.3, 0], [2.7, 19], [2.9, 19], [4.6, -4], [5, 0]]); p.rot += q.di * S(q.w) * 3; p.dy -= Math.abs(S(q.w)) * 3 * q.di + 20 * h; p.bong = h; p.q += 0.1 * nhip(ta, 5, 5.3) + (r > 0 ? 0.12 * Math.exp(-r * 7) * S(r * 18) : 0) },
      dung: ({ vai }) => (ta) => doiDang(vai.quanbo.m, quan2(theQuan(ta)).D) },
    裙: { lon: 5.9, dat: 850, vai: { vayxoe: { x: 512 } }, dien: ['1.3 vayxoe nhin ta', '3.8 vayxoe mat vui 1.1', '6.6 vayxoe nhin ta', '6.95 vayxoe mat vui 0.6'],
      // Hai mắt nằm trên mặt váy nên cũng quay một vòng ra sau rồi trở lại.
      sua: (the, ta) => { const p = the.vayxoe, g = (xoayVay(ta) * PI) / 180, x = xoeVay(ta); p.nhinRot = 0; p.gx += (27 * S(g)) / 6.8; p.dy -= 7 * x; p.dat = 1 - 0.3 * x; p.q -= 0.04 * x; p.rot += 2.5 * S(ta * 9) * x },
      dung: ({ vai }) => { const m = vai.vayxoe.m; return (ta) => { const g = xoayVay(ta), c = C((g * PI) / 180); doiDang(m, vay2(g, xoeVay(ta)).D); m.matG.style.opacity = c > 0.5 ? 1 : 0 } } },
    鞋: { lon: 7.3, dat: 780, vai: { giay: { x: 512, them: ['nogiay'] } }, dien: ['1.2 giay nhin phai', '1.5 giay nhin ta', '3.9 giay mat vui 1.2', '5.4 giay nhin phai', '6.9 giay nhin ta'],
      // Gót đứng yên, mũi giày nhịp theo nhạc; cuối câu nhảy một cái.
      sua: (the, ta) => { const p = the.giay, u = (ta - 1.6) / 0.46, v = (ta - 5.3) / 0.36, z = (u > 0 && u < 5 ? S((u % 1) * PI) ** 0.8 : 0) + (v > 0 && v < 4 ? 0.7 * S((v % 1) * PI) ** 0.8 : 0), g = -17 * z; p.nhinRot = 0; p.rot += g; const a = (g * PI) / 180; p.dx += -40 + 40 * C(a); p.dy += 40 * S(a); const h = nhip(ta, 4.1, 4.55); p.dy -= 17 * h; p.bong = h; const r = ta - 4.55; if (r > 0) p.q += 0.1 * Math.exp(-r * 7) * S(r * 18); p.dat = 1 } },
    袜: { lon: 5.6, dat: 880, vai: { tat: { x: 470 } }, dien: ['1.3 tat nhay 3 17', '1.7 tat mat vui 1.2', '3.6 tat nhin phai', '3.75 tat mat tron 0.9', '5 tat nhin ta', '5.3 tat nhin phai', '6.1 tat nhin ta', '6.2 tat mat vui 0.9'],
      sua: (the, ta) => { const p = the.tat, u = kep((ta - 1.3) / 1.95); p.rot += S(u * PI * 3) * 7 * (u < 1 ? 1 : 0) } },
    帽: { lon: 4.5, dat: 868, vai: { duoi: { ai: 'muc', x: 500, y: 864, lon: 0.82, rieng: 1 }, mu: { ai: 'muphot', x: 512 } },
      dien: ['1.3 mu nhin trai', '1.8 mu nhin phai', '2.35 mu nhin xuong', '3 duoi nhin ta', '3.2 duoi vay T 3', '3.35 duoi mat vui 1.3', '3.4 mu nhin ta', '3.6 mu mat vui 1.2', '5.4 duoi nhin len', '5.7 mu nhin xuong', '6.6 mu nhin ta', '6.8 mu mat vui 0.6'],
      len: (ta) => khoa(ta, [[2.5, 0], [2.62, -0.03], [2.95, 1.08], [3.15, 1], [5.6, 1], [6, 0]]),
      sua(the, ta, vai) { const k = this.len(ta), m = the.mu, d = the.duoi; d.hien = ta > 2.3 && ta < 6.2 ? tron(0.76, 1, kep(k)) : 0; m.dy -= 80 * k; m.dat = 0; m.rot += 13 * k + S(ta * 30) * 1.5 * nhip(ta, 2.2, 2.55); m.dx += 10 * k; const [X, Y] = vai.mu.m.raSan(tho(vai.mu.m, m, ta, 7.9), [48, -12]); if (k > 0.05) d.tay.P = { c: vai.duoi.m.vaoRieng(d, [X, Y]), k: 0.8, dai: 56, nghi: false } } },
  })
  CHUNG.衬 = '衫'

  /* ---------- 领: một bên cổ áo vểnh lên, mực kê ghế bẻ xuống cho ngay ngắn ---------- */
  const DUNGAO = { T: [64, 80], P: [72, 86] }, beCo = (t) => khoa(t, [[2.25, -0.85], [2.62, 1.12], [2.8, 1]]), dayCo = (m) => mien('M-18-122Q0-114 18-122L15-103H-15Z', m)
  const canhTo = (s, k, m, v) => `<g transform="scale(${s} 1) translate(0.500 -101) rotate(-36) scale(1 ${k.toFixed(3)}) rotate(36) translate(-0.500 101)">${mien(goc([[0.5, -101, 1], [18.5, -124, 4], [35, -109, 7], [30, -79, 4]]), m, `stroke="${v}" stroke-width="2.6" stroke-linejoin="round"`)}</g>`
  Object.assign(NHAN_VAT, {
    aoco: vat('Áo sơ mi cổ to', 124, 118, ao2(DUNGAO).D, { x: 14.5, y: -60, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [0, -110], ve: dayCo('#cbbfa6') }, { lop: 'than', thu: 0, goc: [0, -60], ve: vach('M-5.500-98L-5.800 0M5.500-98L5.800 0', NEP, 2) + [-80, -38, -18].map(nutCuc).join('') },
      { lop: 'than', thu: 1, goc: [0, -60], ve: (() => { const { T, P } = ao2(DUNGAO); return [T, P].map((o) => mien(o.cuff(-1, 10, 0.8), M.trang, `stroke="${NEP}" stroke-width="2.2"`)).join('') })() },
      { lop: 'truoc', thu: 2, goc: [0, -104], ve: '', song: (g, t) => { g.innerHTML = canhTo(-1, 1, M.trang, NEP) + canhTo(1, beCo(t), beCo(t) < 0 ? '#eee6d3' : M.trang, NEP) } },
      { lop: 'truoc', thu: 2, goc: [0, -104], ve: canhTo(-1, 1, M.son, '#a32c22') + canhTo(1, 1, M.son, '#a32c22'), sang: nhapDo(3.55, 6.25) },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),

    /* ---------- 饰: trang sức ---------- */
    kimcuong: vat('Viên kim cương', 92, 78, goc([[-29, -78, 4], [29, -78, 4], [46, -54, 5], [0, 0, 5], [-46, -54, 5]]), { x: 11, y: -39, to: 1.35 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -60], ve: mien('M-60-80H60V-54H-60Z', '#d6edf3') + mien('M-29-80L-19-54L0-80L19-54L29-80Z', '#eef8fa') + mien('M19-54L0 0L60-54Z', '#6fadc8') },
      { lop: 'than', thu: 1, goc: [0, -54], ve: vach('M-43-54H43', '#eef8fa', 2.6) }], { mau: { mau: '#8fc4d9' }, mauMat: M.muc }),
    nhanda: vat('Nhẫn đá đỏ', 84, 108, outline([[0, -107, 0.4], [22, -103, 0.5], [30, -86, 0.6], [20, -70, 0.5], [38, -50], [41, -30], [28, -8], [0, 0], [-28, -8], [-41, -30], [-38, -50], [-20, -70, 0.5], [-30, -86, 0.6], [-22, -103, 0.5]]), { x: 9.5, y: -87, to: 1.15 }, () => [
      { lop: 'than', thu: 0, goc: [0, -33], ve: cham(0, -34, 26.5, '#54304f') + vach('M-33.500-40A34 34 0 0 0-14-3.500', '#f3cf7c', 3.4) },
      { lop: 'than', thu: 1, goc: [0, -86], ve: mien(goc([[-17, -108, 4], [17, -108, 4], [31, -87, 5], [0, -62, 6], [-31, -87, 5]]), M.son, `stroke="#54304f" stroke-width="2.5" paint-order="stroke"`) + mien('M-16-105.500H16L10-97.500H-10Z', '#e8796a') }], { mau: { mau: M.nghe } }),
    vongtay: vat('Vòng tay ngọc', 112, 88, outline([[0, -88], [38, -78], [56, -46], [42, -12], [0, 0], [-42, -12], [-56, -46], [-38, -78]]), { x: 11.5, y: -12, to: 1.25 }, () => [
      { lop: 'than', thu: 0, goc: [0, -50], ve: E(0, -52, 40, 27, '#54304f') + vach('M-46-60Q-38-77-16-82', '#8cc6ae', 4) },
      { lop: 'than', thu: 1, goc: [0, -46], ve: doi(() => mien(goc([[41, -58, 3], [57, -61, 3], [59, -43, 3], [42, -44, 3]]), M.nghe)) }], { mau: { mau: '#4a9a80' } }),
    bongtai: vat('Bông tai ngọc trai', 52, 82, outline([[0, -52], [19, -45], [26, -26], [19, -7], [0, 0], [-19, -7], [-26, -26], [-19, -45]]), { x: 9, y: -25, to: 1.15 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -80], ve: vach('M0-50V-66', M.nghe, 4) + cham(0, -74, 9, M.nghe) + cham(-2.500, -76.500, 2.6, '#f7dc8c') }, { lop: 'than', thu: 1, goc: [0, -48], ve: mien('M-10-49Q0-60 10-49Q0-43-10-49Z', M.nghe) + vach('M-17-33Q-14-40-9-42', M.trang, 4) }], { mau: { mau: '#ebe2d0' }, mauMat: M.muc }),
    daychuyen: vat('Dây chuyền trái tim', 84, 76, outline([[0, -63, 0.15], [20, -76], [40, -63], [38, -36], [0, 0, 0.15], [-38, -36], [-40, -63], [-20, -76]]), { x: 12, y: -44, to: 1.35 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -90], ve: vach('M0-68V-82M-78-124C-66-104-36-88 0-86C36-88 66-104 78-124', M.nghe, 4.6) + [[-70, -114], [-51, -100], [-27, -90], [27, -90], [51, -100], [70, -114]].map(([x, y]) => cham(x, y, 5, '#f3cf7c')).join('') + cham(0, -83, 7, M.nghe) },
      { lop: 'than', thu: 1, goc: [-24, -56], ve: vach('M-29-51Q-30-62-21-66', '#ef9a8d', 4.4) }], { mau: { mau: M.son } }),
  })
  /** Thứ tự lấp lánh trong tủ kính: [vai, giây, điểm sáng trong toạ độ riêng]. */
  const LAP = [['tai1', 1.55, [-10, -76]], ['day', 1.9, [26, -66]], ['tai2', 2.25, [10, -76]], ['nhan', 2.65, [14, -100]], ['kim', 3, [-22, -72]], ['vong', 3.35, [36, -76]]]
  Object.assign(CANH, {
    领: { lon: 4.9, dat: 838, vai: { aoco: { x: 366 }, muc: { x: 806, y: 716, lon: 0.86 } },
      dien: ['1.15 muc nhin aoco', '1.2 aoco nhin len', '1.9 aoco nhin muc', '2.75 aoco nhun 0.8', '3.3 muc nhin ta', '3.35 aoco nhin ta', '3.5 muc mat vui 1.2', '4.3 aoco mat vui 1.3', '5 muc nhin aoco', '6.5 muc nhin ta', '6.6 aoco mat vui 0.7'],
      sua(the, ta, vai) { const a = the.aoco, m = the.muc, k = beCo(ta), z = nay((ta - 1.55) / 0.45) * (1 - muot((ta - 3.05) / 0.4)), y = tron(-126, -86, kep((k + 0.85) / 1.85)), Q = vai.aoco.m.raSan(tho(vai.aoco.m, a, ta, 7.9), [34, y]), c = vai.muc.m.vaoRieng(m, Q); m.rot -= 5 * z; m.tay.T = phaTay(m.tay.T, { c, k: 0.5, nghi: false }, z); a.q += 0.04 * nhip(ta, 3.4, 4.6) },
      dung: ({ sau, vai }) => { const g = el(sau, 'g'); g.innerHTML = '<ellipse class="dat" cx="0" cy="2" rx="118" ry="14"/>' + vach('M-62-110L-80-8M62-110L80-8', M.nau, 20) + vach('M-68-52H68', M.nau, 12) + mien(goc([[-104, -128, 12], [104, -130, 12], [106, -102, 12], [-106, -102, 12]]), M.de); return (ta, the, { hien }) => { vai.muc.m.bong.style.display = 'none'; g.style.display = hien > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(806 842) scale(${(0.7 + 0.3 * hien).toFixed(3)} ${hien.toFixed(3)})`) } } },
    饰: { lon: 2.75, dat: 836, vai: { tai1: { ai: 'bongtai', x: 200, y: 466, lon: 1.05 }, day: { ai: 'daychuyen', x: 512, y: 492 }, tai2: { ai: 'bongtai', x: 824, y: 466, lon: 1.05 }, nhan: { ai: 'nhanda', x: 226, y: 826, lon: 0.97 }, kim: { ai: 'kimcuong', x: 504, y: 822, lon: 0.98 }, vong: { ai: 'vongtay', x: 778, y: 822, lon: 0.88 } },
      dien: [...LAP.flatMap(([v, t]) => [`${t} ${v} nhun 0.9`, `${f(t + 0.05)} ${v} mat vui 0.9`]), '4.6 nhan nhin kim', '4.7 kim nhin nhan', '4.7 vong nhin kim', '4.8 day nhin kim', '4.8 tai1 nhin day', '4.8 tai2 nhin day', ...LAP.flatMap(([v]) => [`5.75 ${v} nhin ta`, `5.9 ${v} mat vui 1.2`])],
      sua: (the, ta) => { for (const k in the) { the[k].dat = 0; the[k].nhinRot *= 0.4 } the.tai1.rot += 6 * S(ta * 2.2); the.tai2.rot += 6 * S(ta * 2.2 + 0.6) },
      dung: ({ sau, truoc, vai }) => {
        const g = el(sau, 'g'), id = maId('tu'); g.innerHTML = '<ellipse class="dat" cx="512" cy="930" rx="430" ry="22"/>' + mien(goc([[62, 96, 40], [962, 92, 40], [966, 928, 26], [58, 928, 26]]), M.de) + mien(goc([[96, 132, 20], [928, 128, 20], [930, 884, 12], [94, 884, 12]]), '#54304f') + mien('M94 826H930V884H94Z', '#6d4267') + mien('M94 496H930V514H94Z', '#6d4267')
        const q = el(truoc, 'g'); q.innerHTML = `<clipPath id="${id}"><path d="${goc([[96, 132, 20], [928, 128, 20], [930, 884, 12], [94, 884, 12]])}"/></clipPath><g clip-path="url(#${id})"><path fill="#fffdf6" opacity="0.16"/></g>`; const kinh = q.querySelector('g path'), la = el(truoc, 'g')
        return (ta, the, { hien }) => {
          g.style.display = hien > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(512 540) scale(${(0.86 + 0.14 * hien).toFixed(3)}) translate(-512 -540)`); g.style.opacity = f(kep(hien) * 100) / 100
          const u = ta < 4 ? (ta - 1.25) / 2.4 : (ta - 5.5) / 1.1, X = tron(-560, 1150, kep(u)); kinh.setAttribute('d', `M${f(X)} 920L${f(X + 330)} 100H${f(X + 450)}L${f(X + 120)} 920ZM${f(X + 170)} 920L${f(X + 500)} 100H${f(X + 535)}L${f(X + 205)} 920Z`)
          la.innerHTML = LAP.flatMap(([v, t, p]) => [t, 5.55 + (t - 1.55) * 0.35].map((a) => { const z = nhip(ta, a, a + 0.75), [x, y] = vai[v].m.raSan(the[v], p); return z ? `<g transform="rotate(${f((ta - a) * 40)} ${f(x)} ${f(y)})">${sao(x, y, 52 * z, M.trang)}</g>` : '' })).join('')
        }
      } },
  })

  /* ---------- 布, 绒, 革: cùng là cắt vải, nhưng ba cái bóng khác hẳn: cuộn treo trên giá, cuộn tròn lăn dưới đất, tấm da thú ---------- */
  const TIA_DAM = '#6b3660', TIA_NHAT = '#b57aa6', DA = '#a8673a', DA_DAM = '#7c4326'
  const xu = (n, r, a) => outline(Array.from({ length: n * 2 }, (_, i) => { const g = (i * PI) / n, k = r + (i % 2 ? -a : a); return [S(g) * k, -r - C(g) * k, 0.9] }))
  const giayDa = [[-52, -44, 0.6], [-38, -50], [-22, -46, 0.7], [-8, -34], [14, -27], [40, -21], [54, -9], [52, -1, 0.6], [38, 1, 0.6], [2, 1], [-14, 0, 0.5], [-52, 0, 0.4], [-54, -8, 0.6], [-51, -26]]
  const GD = 0.86, giayNho = giayDa.map(([x, y, m]) => [x * GD, y * GD, m]), thuGD = (d) => `<g transform="scale(${GD})">${d}</g>`
  Object.assign(NHAN_VAT, {
    cuonvai: vat('Cuộn vải đỏ', 96, 38, goc([[-47, -37, 9], [47, -37.5, 9], [47, 0, 9], [-47, 0, 9]]), { x: 13, y: -19, to: 1.45 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -19], ve: doi(() => mien(goc([[44, -24, 2], [60, -24, 3], [60, -14, 3], [44, -14, 2]]), DA_DAM)) },
      { lop: 'ao', thu: 1, goc: [0, -19], ve: '', song: (g, t) => { const q = 34 * muot((t - 1.35) / 1.2); g.innerHTML = [0, 1, 2].map((i) => { const k = (q / 11 + i / 3) % 1, y = -37 + 37 * k; return Math.abs(y + 19) < 7 ? '' : vach(`M-40 ${f(y)}H40`, '#a32c22', 2.4) }).join('') } },
    ], { mau: { mau: M.son } }),
    cuonnhung: vat('Cuộn nhung', 92, 92, xu(26, 45, 1.5), { x: 14, y: -47, to: 1.5 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -45], vien: 1, ve: `<path d="M0-45L13-66" stroke="${TIA_DAM}" stroke-width="91" stroke-linecap="round" fill="none"/>` + vach('M-30-84L-19-101M-10-93L-2-106M34-79L45-93', TIA_NHAT, 2.6) },
      { lop: 'than', thu: 0, goc: [0, -45], ve: '', song: (g, t) => { const a0 = CANH.绒.quay(t), P = []; for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * PI * 5.4 + a0, r = 41 - 30 * u; P.push(`${f(S(a) * r)} ${f(-45 - C(a) * r)}`) } g.innerHTML = vach('M' + P.join('L'), TIA_DAM, 3.4) + mien(`M${f(-26)}-58H26Q32-47 26-36H-26Q-32-47-26-58Z`, M.tia) } },
    ], { mau: { mau: M.tia } }),
    tamda: vat('Tấm da thuộc', 126, 138, outline([[0, -126], [12, -138, 0.7], [22, -120, 0.7], [44, -132, 0.7], [62, -122, 0.7], [50, -100, 0.8], [46, -72], [51, -44], [63, -20, 0.8], [50, -6, 0.7], [34, -22, 0.8], [12, -14], [4, 0, 0.6], [-6, -1, 0.6], [-13, -14], [-34, -21, 0.8], [-52, -4, 0.7], [-63, -19, 0.8], [-50, -44], [-46, -72], [-51, -100, 0.8], [-62, -123, 0.7], [-44, -132, 0.7], [-21, -120, 0.7], [-11, -138, 0.7]]), { x: 14, y: -96, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [0, -70], ve: vach('M-38-104C-30-86-32-58-37-38M39-104C31-86 32-58 38-38', '#c08450', 3.4) },
      { lop: 'than', thu: 1, goc: [0, -50], ve: '', song: (g, t) => { const u = kep((t - 1.5) / 1.5); g.innerHTML = u > 0 ? `<g transform="translate(1 -31) scale(0.62)"><path d="${outline(giayDa)}" pathLength="100" fill="none" stroke="${M.trang}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${f(100 * u)} 200"/></g>` : '' } },
    ], { mau: { mau: DA } }),
    giayda: vat('Đôi giày da', 96, 47, outline(giayNho), { giua: -25, x: 10, y: -22.500, to: 1.25 }, () => {
      const chiec = (m, d) => mien('M-56-7Q0-4 56-9V4H-56Z', d) + vach('M12-26.500Q20-17 17-6', d, 2.4) + vach('M-6-34L6-39M2-30L14-35', M.kem, 3.4) + vach('M32-19Q42-17 46-11', '#d6a47c', 4)
      return [{ lop: 'sau', thu: 1, goc: [20, -20], vien: 1, ve: thuGD(`<g transform="translate(17 -13)">${mien(outline(giayDa), DA_DAM)}${mien('M-53-7Q0-4 54-8V1H-15L-17-3H-20V1H-53Z', '#4a2717')}</g>`) }, { lop: 'ao', thu: 0, goc: [0, 0], ve: thuGD(chiec(DA, '#4a2717')) }, { lop: 'than', thu: 0, goc: [-34, -46], ve: thuGD(mien('M-50-44.500Q-36-51-23-45.500Q-34-39-50-41Z', '#4a2717')) }]
    }, { mau: { mau: '#8f4f2b' } }),
  })
  Object.assign(DO_THEM, {
    /** Tạp dề da của thợ giày. */
    tapde: () => [{ lop: 'ao', thu: 0, goc: [0, -30], ve: mien('M-17-45H17L20-30H70V12H-70V-30H-20Z', DA_DAM) + vach('M-17-45L-26-60M17-45L26-60', DA_DAM, 4) }, { lop: 'than', thu: 1, goc: [0, -20], ve: mien(goc([[-13, -25, 2], [13, -25.5, 2], [12, -11, 4], [-12, -11, 4]]), DA) }],
    /** aochoang 5.4: tấm choàng đỏ buộc ở cổ, hiện từ giây ấy, vạt bay phía sau. */
    aochoang: (k, tu = 0) => { const z = (t) => nay((t - tu) / 0.35); return [
      { lop: 'sau', thu: 0, goc: [0, -44], ve: '', song: (g, t) => { const u = z(t), w = (i) => S(t * 3.4 - i) * 3; g.innerHTML = u > 0.01 ? mien(`M-24-50C${f(-38 * u)}-44 ${f(-42 * u + w(0))}-28 ${f(-51 * u + w(1))} ${f(-7 + w(1.5))}Q${f(-40 * u + w(1))} ${f(-13 + w(2))} ${f(-30 * u)} ${f(-6 + w(2.5) * 0.5)}H${f(30 * u)}Q${f(39 * u + w(1))} ${f(-13 + w(2.4))} ${f(49 * u + w(1))} ${f(-9 + w(1.9))}C${f(41 * u + w(0))}-28 ${f(38 * u)}-44 24-50Z`, M.son) : '' } },
      { lop: 'than', thu: 0, goc: [0, -42], ve: mien('M-27-49Q0-37 27-49L28-40Q0-27-28-40Z', M.son) + cham(0, -35.5, 5, M.nghe), sang: (t) => (t > tu ? 1 : 0), dong: (t) => { const u = Math.max(0.01, z(t)); return `translate(0 -42) scale(${u.toFixed(3)}) translate(0 42)` } }] },
  })
  /** Giấu món cầm tay ngoài khoảng [a, b]. */
  const camTu = (v, a, b) => { const q = v.m.mon.find((x) => x.lop === 'cam'); q.sang = (t) => kep((t - a) / 0.12) * kep((b - t) / 0.12) }
  const tayToi = (v, p, t, P, u, k = 0.6) => { p.tay[t] = { ...phaTay(p.tay[t], { c: v.m.vaoRieng(p, P), k }, u), nghi: u < 0.5 ? undefined : false } }
  Object.assign(CANH, {
    布: { lon: 4.3, dat: 884, D: 9, vai: { cuon: { ai: 'cuonvai', x: 668, y: 288, lon: 0.86 }, muc: { x: 226, them: ['caikeo P 2.75 4.25 90', 'aochoang 5.65'] } }, net: { muc: [0, 1], cuon: [2, 3, 4] },
      X: 668, W: 310, daiVai: (t) => khoa(t, [[0.7, 30], [1.35, 96], [2.35, 470], [2.5, 452]]), cat: (t) => kep((t - 2.8) / 1.4), Y: 560,
      dien: ['1 muc nhin cuon', '1.1 cuon nhin xuong', '2.4 cuon nhun 0.8', '2.75 cuon nhin muc', '4.3 cuon mat tron 0.5', '5 muc nhin len', '5.7 muc nhin ta', '5.75 muc nhay 2 20', '5.8 muc mat vui 1.7', '6 cuon nhin muc', '6.3 cuon mat vui 1.2', '7.7 cuon nhin ta', '8 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, keo = muot((ta - 1) / 0.35) * (1 - muot((ta - 2.5) / 0.3)), c = this.cat(ta), z = muot((ta - 2.5) / 0.3) * (1 - muot((ta - 4.35) / 0.35)); the.cuon.dat = 0; the.cuon.nhinRot = 0
        p.dx += 34 * muot((ta - 2.5) / 0.9) * (1 - muot((ta - 4.5) / 0.6)) + 8 * muot((ta - 4.6) / 0.6); p.rot += 5 * keo + 3 * z
        if (keo > 0) tayToi(vai.muc, p, 'P', [this.X - this.W / 2 + 26, 300 + this.daiVai(ta) - 20], keo); if (z > 0) tayToi(vai.muc, p, 'P', [this.X - this.W / 2 - 24 + this.W * c * 0.66, this.Y + S(ta * 14) * 3], z)
        const v = nhip(ta, 5.1, 6.1); p.tay.T = phaTay(p.tay.T, { c: [-37, -92], k: 1 }, v); p.tay.P = phaTay(p.tay.P, { c: [37, -92], k: 1 }, v)
      },
      dung(x) {
        const { sau, truoc, vai } = x, X = this.X, W = this.W, Y = this.Y, gia = el(sau, 'g'), g = el(sau, 'g'), m2 = el(truoc, 'g'); camTu(vai.muc, 2.45, 4.6)
        gia.innerHTML = '<ellipse class="dat" cx="668" cy="892" rx="250" ry="18"/>' + [-1, 1].map((s) => vach(`M${668 + s * 212} 236V872`, M.de, 20) + vach(`M${668 + s * 212 - 44} 884H${668 + s * 212 + 44}`, DA_DAM, 18) + cham(668 + s * 212, 222, 15, DA_DAM)).join('') + vach('M456 800H880', M.de, 13)
        const manh = (y0, y1, t, l = 0) => { const w = W / 2, s = S(t * 2.4) * 6; return mien(`M${X - w} ${f(y0)}H${X + w}L${f(X + w + s)} ${f(y1 - 6)}Q${f(X + w / 2)} ${f(y1 + 12)} ${f(X)} ${f(y1)}T${f(X - w + s)} ${f(y1)}Z`, M.son) + vach(`M${X - 70} ${f(y0 + 34)}Q${X - 82} ${f((y0 + y1) / 2)} ${f(X - 72 + s)} ${f(y1 - 30)}M${X + 62} ${f(y0 + 34)}Q${X + 74} ${f((y0 + y1) / 2)} ${f(X + 60 + s)} ${f(y1 - 34)}`, '#a32c22', 7) }
        return (ta, the, { hien }) => {
          const h = kep(hien), L = this.daiVai(ta), c = this.cat(ta), roi = ta - 4.28; gia.style.display = hien > 0.01 ? '' : 'none'; gia.setAttribute('transform', `translate(0 ${f(892 * (1 - hien))}) scale(1 ${hien.toFixed(3)})`)
          const day = 270 + L * h; let s = ''; if (h > 0.02) s = roi < 0 ? manh(262, day, ta) : manh(262, Y, ta)
          if (c > 0 && roi < 0) s += mien(`M${X - W / 2 - 4} ${Y - 5}L${f(X - W / 2 + W * c)} ${Y}L${X - W / 2 - 4} ${f(Y + 5 + 12 * c)}Z`, GIAY)
          g.innerHTML = s; let q = ''
          if (roi >= 0 && ta < 5.75) { const u = kep((ta - 4.75) / 0.95), v = muot(u), r = kep(roi / 0.4), y0 = Y + 8 + 26 * r * r; const [nx, ny] = vai.muc.m.raSan(the.muc, [0, -46]), k = tron(1, 0.24, v); q = `<g transform="translate(${f(tron(0, nx - X, v))} ${f(tron(0, ny - Y - 90, v) - 190 * S(u * PI))}) translate(${X} ${Y + 90}) rotate(${f(-200 * v * (1 - v) * 1.4 + 6 * S(ta * 9) * r)}) scale(${k.toFixed(3)}) translate(${-X} ${-Y - 90})">${manh(y0, y0 + 176, ta + 1)}</g>` }
          m2.innerHTML = q
        }
      } },
    绒: { lon: 4.7, dat: 836, D: 10, vai: { cuon: { ai: 'cuonnhung', x: 540 }, muc: { x: 200, y: 814, lon: 0.88, them: ['caikeo P 4 4.9 78'] } }, net: { muc: [0, 1, 2], cuon: [3, 4, 5, 6, 7, 8] },
      X: (t) => khoa(t, [[1.7, 540], [3.1, 768]]) + 22 * muot((t - 4.95) / 0.5), quay: (t) => (CANH.绒.X(t) - 540) / 120, DAM: 660,
      dien: ['1.1 cuon nhin muc', '1.2 muc nhin cuon', '1.75 cuon mat tron 0.9', '3.15 cuon nhun', '3.4 cuon nhin muc', '5.2 cuon nhin muc', '5.6 muc mat vui 3', '6.4 cuon mat vui 1.2', '8.7 cuon nhin ta', '8.7 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, c = the.cuon, s = vai.muc.m.s, day = nhip(ta, 1.35, 2.1), X = khoa(ta, [[1.4, 200], [1.75, 226], [2.6, 226], [3.75, 480], [5.05, 480], [5.45, 392]]), di = nhip(ta, 2.6, 3.75)
        c.dx = (this.X(ta) - 540) / vai.cuon.m.s; c.hien = 1 - 0.36 * muot((ta - 1.7) / 1.4); c.nhinRot = 0; c.dat = 0; p.dat = 1 - muot(ta - 2.4)
        p.dx += (X - 200) / s; if (di) { p.rot += 5 * di; p.dy -= Math.abs(S(ta * 9)) * 6 * di; p.bong = 0.4 * di }
        if (day > 0) { p.rot += 7 * day; tayToi(vai.muc, p, 'P', [this.X(ta) - 196, 580], muot(day * 2)) }
        const z = muot((ta - 3.8) / 0.2) * (1 - muot((ta - 4.95) / 0.25)); if (z > 0) { const u = kep((ta - 4) / 0.9); tayToi(vai.muc, p, 'P', [tron(this.DAM - 84, this.DAM - 30, u), tron(852, 778, u)], z) }
        // Cắt xong thì nằm lăn ra thảm: ngả xuống, lăn một vòng qua lại, rồi nằm yên cười.
        const nga = muot((ta - 5.45) / 0.45), l1 = muot((ta - 6.35) / 0.8), l2 = muot((ta - 7.35) / 0.8)
        if (nga > 0) { p.xoay = -90 * nga + 360 * l1 - 360 * l2; p.dx += (90 * l1 - 90 * l2) / s; p.dy += 30 * nga - 26 * S(nga * PI) - 22 * (S(l1 * PI) + S(l2 * PI)); const n = ta - 5.9; if (n > 0) p.q += 0.05 * Math.exp(-n * 5) * S(n * 18); p.tay.T = phaTay(p.tay.T, THE_TAY.xoe(-1), nga); p.tay.P = phaTay(p.tay.P, THE_TAY.xoe(1), nga); p.nhinRot = 0 }
      },
      dung(x) {
        const g = el(x.sau, 'g'), NX = 62, Y0 = 846, Y1 = 746; camTu(x.vai.muc, 3.7, 5.1)
        /** Thảm nhìn chếch: mép trước ở Y0, mép sau lùi sang phải NX. Hai mép dài xù lông. */
        const tham = (a, b, tua) => { const n = Math.max(2, Math.round((b - a) / 17)); let d = `M${f(a)} ${Y0}`; const w = (b - a) / n; for (let i = 0; i < n; i++) d += `Q${f(a + w * (i + 0.5))} ${Y0 + 15} ${f(a + w * (i + 1))} ${Y0}`; d += `L${f(b + NX)} ${Y1}`; for (let i = n - 1; i >= 0; i--) d += `Q${f(a + NX + w * (i + 0.5))} ${Y1 - 13} ${f(a + NX + w * i)} ${Y1}`; let ru = ''; if (tua) for (let i = 0; i <= 5; i++) { const u = i / 5; ru += `M${f(a + NX * u + 4)} ${f(tron(Y0 - 4, Y1 + 4, u))}l-26 5` } return (ru ? vach(ru, M.nghe, 7) : '') + mien(d + 'Z', M.tia) }
        return (ta, the, { hien }) => {
          if (hien < 0.02 || ta < 0.4) return void (g.innerHTML = ''); const X1 = this.X(ta), a = tron(X1 - 60, 176, muot((ta - 0.45) / 0.6)), cat = ta > 4.9, r = 22 * muot((ta - 4.95) / 0.5), D = this.DAM
          const soi = [[0.1, 0.3], [0.24, 0.72], [0.4, 0.35], [0.55, 0.7], [0.72, 0.3], [0.86, 0.66]].map(([u, v]) => { const X = 200 + u * 430 + NX * v; return X < X1 - 30 && X > a + NX ? `M${f(X)} ${f(tron(Y0, Y1, v))}q10-13 22-9` : '' }).join('')
          g.innerHTML = '<ellipse class="dat" cx="520" cy="844" rx="440" ry="20"/>' + (cat ? tham(D + r, X1 + 10) + tham(a, D - 14, 1) : tham(a, X1 + 10, 1)) + vach(soi, TIA_NHAT, 6)
        }
      } },
    革: { lon: 4.7, dat: 884, D: 9, vai: { da: { ai: 'tamda', x: 640, y: 852, hoa: { ai: 'giayda', t: 4.6, giay: 0.9 } }, muc: { x: 206, lon: 0.9, them: ['tapde', 'caikeo P 1.5 4.3 62'] } },
      dien: ['1.1 muc nhin da', '1.2 da nhin muc', '1.6 da nhin xuong', '3.1 da nhin muc', '3.3 da mat tron 0.8', '4.4 muc nhin da', '5.7 da nhin xuong', '6.1 da nhin ta', '6.15 da mat vui 1.5', '6 muc nhin ta', '6.2 muc mat vui 1.4', '6.95 muc nhay 1 14', '7.9 da nhin muc', '8.4 da nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, d = the.da, z = muot((ta - 1.15) / 0.35) * (1 - muot((ta - 4.35) / 0.35)), u = kep((ta - 1.5) / 1.5), v = kep((ta - 3.1) / 1.2); d.dat = ta < 5 ? 0.6 : 1
        const X = 486 + 46 * S(u * PI) + 30 * S(v * PI), Y = tron(700, 640, u) + 90 * S(v * 2 * PI); if (z > 0) tayToi(vai.muc, p, 'P', [X, Y], z); p.rot += 5 * z; p.dx += 10 * z
        d.q += 0.03 * S(ta * 16) * nhip(ta, 3.1, 4.4); const r = ta - 5.5; if (r > 0) { d.q += 0.1 * Math.exp(-r * 5) * S(r * 16); d.dy += 4 } const g = nhip(ta, 6.95, 7.3) + nhip(ta, 7.35, 7.7); if (ta > 6.9 && ta < 7.75) { d.dy -= 9 * g; d.rot -= 7 * g }
      },
      dung: ({ truoc, vai }) => { camTu(vai.muc, -1, 4.6); const g = el(truoc, 'g'); return (ta, the) => { g.innerHTML = [[5.75, 38, -20, 50], [6.2, -42, -40, 40], [6.75, 34, -38, 34]].map(([a, x, y, r]) => { const z = nhip(ta, a, a + 0.7); if (!z) return ''; const [X, Y] = vai.da.hoa.m.raSan(the.da, [x, y]); return sao(X, Y, r * z, M.trang) }).join('') } } },
  })
}
