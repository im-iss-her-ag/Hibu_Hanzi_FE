/* CHỮ TRỪU TƯỢNG · 41. Thời gian, thứ tự (经 tới 缓)   (giao-viec-18.md)
   Mẻ 5: 经 世 辈 代 替 遍 顿 速 迅 缓. Hàm nhỏ ở đầu chép từ tt-41.js. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, nin, datChan } = DO_CANH.tien, { toe, duongDut, so } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const nhayDo = (a, b) => { const s = nhapDo(a, b); return (t) => kep((s(t) - 0.35) * 4) }
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const rad = (g) => (g * PI) / 180
  /** Nội suy theo mốc [[giây, giá trị], …], mỗi đoạn êm hai đầu. */
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const [a, x] = K[i], [b, y] = K[i + 1]; return tron(x, y, muot((t - a) / (b - a))) }
  const pha = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), kep(u))).toString(16).padStart(2, '0')).join('')
  const tiaLoe = (x, y, r, m = '#f2b632', w = 12) => net([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * PI) / 4; return `M${f(x + C(a) * r)} ${f(y + S(a) * r)}L${f(x + C(a) * (r + 34))} ${f(y + S(a) * (r + 34))}` }).join(''), m, w)
  const ngoiSao = (x, y, r, m = '#f2b632') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, m))
  const chot = ([x, y], m, k = 1) => cham(f(x), f(y), f(4.6 * m.s * k), 'var(--muc)', `stroke="${GIAY}" stroke-width="5"`)
  const toi = (m, p, t, X, Y, u = 1, o = {}) => buong(p, t, m.vaoRieng(p, [X, Y]), u, { k: 0.6, ...o })
  const giot = (x, y, k, m = '#3f7fb4') => (k <= 0.03 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0-22C10-6 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-6 0-22Z" fill="${m}" stroke="${GIAY}" stroke-width="4"/>`)
  const chanChay = (p, w, k) => { if (k < 0.01) return; p.chan = (i, c) => { const u = (((w + i * 0.4) % 1) + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] * tron(1, 0.72, k) + (x * 17 - 4) * k, c[1] - (tren ? S(v * PI) * 17 : 0) * k] } }

  const kep1 = (v) => Math.max(-1, Math.min(1, v))
  const muiTen = (x, y0, y1, mau, w = 22) => { const q = y1 > y0 ? -1 : 1; return net(`M${x} ${y0}V${y1}M${x - 28} ${y1 + 30 * q}L${x} ${y1}L${x + 28} ${y1 + 30 * q}`, mau, w) }

  /* ================= 经: tàu chạy ngang qua từng ga, không dừng ================= */
  const GA_T = [1.4, 3.2, 5.0], GA_V = 260, gaX = (i, t) => 512 + (GA_T[i] - t) * GA_V
  const HINH_GA = [
    // hoa
    [0, 1, 2, 3, 4].map((i) => { const a = (i * 2 * PI) / 5 - PI / 2; return cham(f(C(a) * 28), f(S(a) * 28), 21, '#d95f86') }).join('') + cham(0, 0, 17, '#f2b632'),
    // cá
    mien('M-44 0C-20-34 22-30 34 0C22 30-20 34-44 0Z', '#3f7fb4') + mien('M26 0L50-24V24Z', '#3f7fb4') + cham(-22, -5, 6, MAU_SAC.trang),
    // núi
    mien('M-52 30L-14-32L6 0L20-18L52 30Z', '#5b8a4c') + mien('M-26-13L-14-32L-3-14L-10-18L-16-10L-20-17Z', MAU_SAC.trang),
  ]
  const MAI_GA = ['#d95f86', '#3f7fb4', '#5b8a4c']
  CANH.经 = {
    lon: 2.8, dat: 822, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 500, them: ['mieng 0 cuoi 1.2 cuoito 2.1 cuoi 3.0 cuoito 3.9 cuoi 4.8 cuoito 5.8 cuoi 8.2'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc
      let i = 0; while (i < 2 && ta > GA_T[i] + 0.75) i++
      const doi = i ? muot((ta - GA_T[i - 1] - 0.75) / 0.25) : 1
      const nhin = (j) => kep1((gaX(j, ta) - 500) / 220)
      p.gx = i ? tron(nhin(i - 1), nhin(i), doi) : nhin(0); p.gy = -0.8; p.nhinRot = 0.5 * p.gx; p.rot += 4 * p.gx
      p.q += 0.03 * S(ta * 13)
      if (ta > 6.2) { p.mat = 'vui'; p.gx = 0; p.gy = 0; p.nhinRot = 0; p.rot = 0 }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = hop(-20, -20, 1044, 1044, 0, '#cfe9f5') + hop(-20, 440, 1044, 1044, 0, '#d9c39a')
        for (let i = 0; i < 3; i++) {
          const X = gaX(i, ta)
          if (X < -200 || X > 1230) continue
          const sang = Math.abs(ta - GA_T[i]) < 0.45
          let g = hop(-176, 396, 190, 470, 6, '#b7a98c', VN) + hop(-112, 190, -90, 400, 4, '#7d4f28') + hop(58, 190, 80, 400, 4, '#7d4f28')
          g += mien('M-168 196L-16 88L136 196Z', MAI_GA[i], `stroke="${GIAY}" stroke-width="8" stroke-linejoin="round"`)
          if (sang) g += cham(-16, 282, 112, '#e2483a', 'opacity=".35"')
          g += cham(-16, 282, 82, sang ? M.son : '#5d6670', `stroke="${GIAY}" stroke-width="7"`) + cham(-16, 282, 64, M.trang) + G(-16, 282, 0, 1, HINH_GA[i])
          // Người đợi ở ga: vẫy tua, tóc bay theo gió tàu.
          const w = S(ta * 13 + i), gio = muot(1 - Math.abs(ta - GA_T[i]) / 0.8)
          g += net(`M140 362Q184 ${f(352 - 8 * w)} ${f(182 + 22 * w)} ${f(296 - 6 * w)}`, 'var(--muc)', 14)
          for (let k = 0; k < 3; k++) g += net(`M${116 + k * 7} ${262 + k * 4}q${f(14 + 26 * gio)} ${f(-22 + 8 * S(ta * 15 + k))} ${f(34 + 40 * gio)} ${f(-6 - 14 * gio + k * 9)}`, '#7d4f28', 8)
          g += `<path transform="translate(114 398) scale(1.3)" d="${m.D}" fill="var(--muc)" stroke="${GIAY}" stroke-width="3"/>` + [-1, 1].map((q) => cham(114 + q * 17, 330, 7, M.trang)).join('') + net('M104 346q10 10 20 0', M.trang, 4)
          s += `<g transform="translate(${f(X)} 0)">${g}</g>`
        }
        // Khung cửa sổ: lòng toa sáng.
        s += hop(300, 476, 704, 730, 26, '#f7ecd2')
        sau(mo(h, s))
        // Vỏ toa: khoét cửa sổ, che chân mực.
        const nhun = 3 * S(ta * 21)
        const toa = `M96 424Q96 410 112 410H828Q846 410 846 428V856H96ZM326 476Q300 476 300 502V706Q300 730 326 730H678Q704 730 704 706V502Q704 476 678 476Z`
        let o = `<path d="${toa}" fill="#2f7d76" fill-rule="evenodd" stroke="${GIAY}" stroke-width="8"/>`
        o += hop(84, 396, 858, 432, 16, '#1f5049', VN) + hop(100, 764, 842, 794, 4, '#f2b632')
        for (const [a, b] of [[132, 260], [742, 812]]) o += hop(a, 490, b, 690, 16, '#d3e4e4', VN)
        o += `<rect x="300" y="476" width="404" height="254" rx="26" fill="none" stroke="#1f5049" stroke-width="16"/>` + net('M500 732H500M300 730H704', '#1f5049', 22)
        // Đầu máy bên phải.
        o += hop(862, 580, 1060, 856, 26, '#4a6f9c', VN) + hop(866, 500, 958, 620, 14, '#4a6f9c', VN) + hop(884, 522, 940, 580, 8, '#d3e4e4') + hop(982, 500, 1026, 590, 6, '#26262b', VN) + hop(846, 796, 866, 820, 2, '#26262b')
        for (let i = 0; i < 4; i++) { const u = (ta * 1.1 + i / 4) % 1; o += cham(f(1004 - 90 * u), f(482 - 100 * u), f(18 + 30 * u), M.trang, `opacity="${r2(0.95 * (1 - u))}"`) }
        for (const X of [190, 300, 640, 750, 930]) o += G(X, 868, ta * 520, 1, cham(0, 0, 40, '#26262b', VN) + cham(0, 0, 21, '#8f9592') + net('M-18 0H18M0-18V18', '#26262b', 7))
        o = `<g transform="translate(0 ${f(nhun)})">${o}</g>`
        // Đường ray trôi ngược.
        const c = (GA_V * ta * 1.6) % 90
        o = hop(-20, 910, 1044, 1044, 0, '#b39b74') + Array.from({ length: 14 }, (_, i) => hop(f(i * 90 - c - 40), 912, f(i * 90 - c), 956, 3, '#7d4f28')).join('') + net('M-20 910H1044', '#5d6670', 14) + o
        ve(mo(h, o))
      }
    },
  }

  /* ================= 世: cây gia phả, bốn đời ================= */
  const DOI = [['cu', 228, 184, 1.6], ['ong', 796, 366, 2.6], ['bo', 228, 548, 3.6], ['con', 796, 730, 4.6]]
  const KHUNG = { w: 182, h: 162 }
  const roi = (t, a) => (t < a ? 1 : 1 - nay((t - a) / 0.45))
  CANH.世 = {
    lon: 2.5, dat: 862, D: 8.2,
    vai: {
      con: { ai: 'emtrai', x: 796, y: 864, lon: 1.06, them: ['mieng 0 cuoi 5.8 cuoito 8.2'] },
      cu: { ai: 'cuTho', x: 228, y: 302, lon: 0.9, rieng: 1, them: ['mieng 0 cuoi 8.2'] },
      ong: { ai: 'ong', x: 796, y: 496, lon: 0.96, rieng: 1, them: ['mieng 0 cuoi 5.8 cuoito 8.2'] },
      bo: { ai: 'bo', x: 228, y: 680, lon: 0.9, rieng: 1, them: ['mieng 0 cuoi 5.8 cuoito 8.2'] },
    },
    dien: ['1.2 con nhin trentrai', '2.3 cu nhin ta', '2.7 con nhin len', '3.7 con nhin trentrai', '4.3 con nhin len', '5.1 con nhin ta', '5.9 con mat vui 2', '6.0 cu mat vui 2', '6.1 ong mat vui 2', '6.2 bo mat vui 2'],
    sua(the, ta, vai) {
      DOI.forEach(([k, X, Y, t]) => {
        const p = the[k], m = vai[k].m
        if (k !== 'con') { p.hien = ta < t ? 0 : 1; p.dat = 0; m.y = Y + KHUNG.h - (k === 'cu' ? 48 : 30) - 130 * roi(ta, t) }
        p.q += 0.09 * rung(ta, t + 0.45, 18, 5)
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = hop(-20, -20, 1044, 1044, 0, '#e8ddc2') + hop(-20, 998, 1044, 1044, 0, '#8fae72')
        // Thân cây mọc từ dưới lên.
        const moc1 = muot((ta - 0.4) / 1.0), ngon = tron(1000, 70, moc1)
        if (moc1 > 0.01) s += mien(`M446 1004Q488 970 492 900L${f(503)} ${f(ngon)}Q512 ${f(ngon - 24)} ${f(521)} ${f(ngon)}L532 900Q536 970 578 1004Z`, '#8a5a32')
        DOI.forEach(([k, X, Y, t]) => {
          const u = muot((ta - t + 0.2) / 0.35), sg = X < 512 ? -1 : 1
          if (u > 0.01) s += net(`M512 ${Y - 70}Q${f(512 + sg * 40 * u)} ${Y - KHUNG.h - 20} ${f(tron(512, X, u))} ${f(tron(Y - 70, Y - KHUNG.h - 8, u))}`, '#8a5a32', 22)
        })
        DOI.forEach(([k, X, Y, t]) => {
          if (ta < t) return
          const dy = -130 * roi(ta, t), do1 = ta > t + 0.35 && ta < t + 1.05, W = KHUNG.w, H = KHUNG.h
          let g = net(`M${X} ${Y - H - 10}V${Y - H + 6}`, '#5d4026', 9) + cham(X, Y - H - 10, 13, '#5d4026')
          g += hop(X - W, Y - H, X + W, Y + H, 26, do1 ? M.son : '#a8703c', `stroke="${GIAY}" stroke-width="7"`) + hop(X - W + 20, Y - H + 20, X + W - 20, Y + H - 20, 12, '#fff3d6')
          s += `<g transform="translate(0 ${f(dy)})">${g}</g>`
        })
        // Mầm mới dưới khung đứa nhỏ: đời sau.
        const mam = muot((ta - 5.6) / 0.45)
        if (mam > 0.01) {
          s += net(`M520 966Q${f(520 + 130 * mam)} ${f(1000)} ${f(520 + 222 * mam)} ${f(996 - 4 * mam)}`, '#8a5a32', 18)
          const k = nay((ta - 5.95) / 0.5)
          if (k > 0.01) s += G(744, 992, 4 * S(ta * 3), k * 1.02, net('M0 0Q-6-30 4-58', '#5b8a4c', 14) + mien('M4-56C-30-96-82-90-92-66C-60-34-24-34 4-56Z', '#7fb35a', `stroke="${GIAY}" stroke-width="6"`) + mien('M4-58C24-104 78-108 98-86C76-50 36-44 4-58Z', '#98c86a', `stroke="${GIAY}" stroke-width="6"`))
        }
        sau(mo(h, s))
        let o = ''
        DOI.forEach(([k, X, Y, t]) => { o += toe(X, Y - KHUNG.h + 10, (ta - t - 0.35) / 0.5, { n: 9, r: 150, d: 60, w: 14, mau: M.son, g0: 190, g1: 350 }) })
        for (let i = 0; i < 4; i++) { const u = (ta - 6.0 - i * 0.25) / 0.7; if (u > 0 && u < 1) o += ngoiSao(690 + ((i * 97) % 240), 920 + ((i * 53) % 70), 30 * S(u * PI)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 辈: ba bậc, mỗi bậc một lớp người ================= */
  const BAC = [364, 650, 936], SANG = [1.6, 2.8, 4.0]
  const LOP = [['ong', 'ba'], ['bo', 'me'], ['trai', 'gai']]
  CANH.辈 = {
    lon: 2.2, dat: 936, D: 7.8,
    vai: {
      ong: { ai: 'ong', x: 372, y: BAC[0], lon: 0.98, rieng: 1, them: ['mieng 0 cuoi 7.8'] }, ba: { ai: 'ba', x: 652, y: BAC[0], lon: 1.04, rieng: 1, them: ['mieng 0 cuoi 7.8'] },
      bo: { ai: 'bo', x: 372, y: BAC[1], lon: 0.93, rieng: 1, them: ['mieng 0 cuoi 7.8'] }, me: { ai: 'me', x: 652, y: BAC[1], lon: 0.96, rieng: 1, them: ['mieng 0 cuoi 7.8'] },
      trai: { ai: 'emtrai', x: 372, y: BAC[2], lon: 1.24, them: ['mieng 0 cuoi 7.8'] }, gai: { ai: 'emgai', x: 652, y: BAC[2], lon: 1.2, them: ['mieng 0 cuoi 7.8'] },
    },
    dien: ['1.6 trai nhin len', '1.6 gai nhin len', '3.8 trai nhin ta', '3.8 gai nhin ta'],
    sua(the, ta, vai) {
      LOP.forEach((cap, i) => cap.forEach((k, j) => {
        const p = the[k], m = vai[k].m, q = j ? 1 : -1
        if (i < 2) {
          const t = i ? 0.85 : 0.45, u = muot((ta - t) / 0.55)
          p.hien = ta < t ? 0 : 1; m.x = tron(512 + q * 640, j ? 652 : 372, u); p.dy -= 14 * Math.abs(S(u * PI * 3)) * (u < 1 ? 1 : 0); p.dat = 0
        }
        // Cả bậc nhún khi được gọi tên.
        const n = xung(ta, SANG[i] + 0.05, SANG[i] + 0.45) + xung(ta, SANG[i] + 0.5, SANG[i] + 0.85) * 0.6
        const song = xung(ta, 5.2 + i * 0.28, 5.6 + i * 0.28) + xung(ta, 6.35 + i * 0.28, 6.75 + i * 0.28)
        p.dy -= 16 * n + 22 * song; p.q += -0.06 * n - 0.08 * song + 0.08 * (rung(ta, SANG[i] + 0.45, 20, 7) + rung(ta, 5.6 + i * 0.28, 20, 7) + rung(ta, 6.75 + i * 0.28, 20, 7))
        if ((ta > SANG[i] && ta < SANG[i] + 1.0) || song > 0.1) p.mat = 'vui'
      }))
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      const R = [[190, 834], [96, 928], [-20, 1044]]
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = hop(-20, -20, 1044, 1044, 0, '#e9e0c9')
        BAC.forEach((y, i) => {
          const sg = ta > SANG[i] && ta < SANG[i] + 1.05, [a, b] = R[i]
          s += hop(a, y, b, 1060, 10, sg ? '#f08a6e' : ['#d8bd8e', '#c9ab7a', '#b99866'][i], VN) + hop(a, y, b, y + 30, 8, sg ? M.son : ['#ecd7ad', '#e0c796', '#d2b680'][i])
          if (sg) s += `<rect x="${256}" y="${y - 284}" width="512" height="300" rx="34" fill="#f6b39f" fill-opacity=".38" stroke="${M.son}" stroke-width="14"/>` + hop(a, y, b, y + 30, 8, M.son)
        })
        sau(mo(h, s))
        let o = ''
        BAC.forEach((y, i) => { o += toe(512, y - 150, (ta - SANG[i]) / 0.5, { n: 14, r: 270, d: 60, w: 14, mau: M.son }) })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 代: cầu thủ mệt ra, cầu thủ khoẻ vào đúng chỗ ấy ================= */
  const CHO = { x: 668, y: 912 }, BAY = [2.65, 3.6]
  CANH.代 = {
    lon: 2.5, dat: 910, D: 8.6,
    vai: {
      met: { ai: 'muctinh', x: CHO.x, them: ['aomau son', 'mieng 0 leluoi 2.3 cuoi 2.7 leluoi 4.3 o 7.2 cuoito 8.6', 'mohoi 0 4.3'] },
      khoe: { ai: 'muctinh', x: 222, them: ['aomau lam', 'mieng 0 cuoito 2.6 rang 3.6 cuoito 5.0 rang 5.6 cuoito 8.6'] },
      tt: { ai: 'trongtai', x: 816, y: 566, lon: 0.74 },
    },
    dien: ['0.3 khoe nhin phai', '0.5 met nhin trenphai', '1.5 met nhin trai', '4.0 khoe nhin ta', '5.0 khoe nhin phai', '7.6 met nhin phai'],
    sua(the, ta, vai) {
      const a = the.met, b = the.khoe, c = the.tt, A = vai.met.m, B = vai.khoe.m
      // Con mệt: đứng thở, đi ra, chạm tua, ra ghế.
      A.x = moc(ta, [[0, CHO.x], [1.55, CHO.x], [2.3, 464], [3.15, 464], [4.1, 142]]); A.y = tron(910, 878, muot((ta - 3.8) / 0.35))
      const met = 1 - muot((ta - 4.2) / 0.5)
      a.dat = 0; a.q += 0.05 * S(ta * 8) * met; a.rot += 7 * khoang(ta, 0, 1.5, 0.3) - 5 * muot((ta - 4.2) / 0.3)
      chanChay(a, 1.5 * ta, 0.45 * Math.max(khoang(ta, 1.55, 2.3, 0.15), khoang(ta, 3.15, 4.1, 0.15)))
      if (ta < 1.55) a.mat = 'chat'; else if (ta > 4.4 && ta < 6.4) a.mat = 'vui'; else if (ta > 7.2) a.mat = 'vui'
      // Con khoẻ: khởi động, chạm tua, nhảy qua đầu bạn vào đúng vòng đỏ.
      const u = kep((ta - BAY[0]) / (BAY[1] - BAY[0]))
      B.x = tron(222, CHO.x, u); B.y = 910 - 372 * Math.pow(S(u * PI), 0.6); b.dat = 0
      b.q += 0.1 * Math.abs(S(ta * 6.5)) * (1 - muot((ta - 1.9) / 0.3)) + 0.2 * rung(ta, BAY[1], 20, 6) - 0.1 * S(u * PI) + 0.08 * xung(ta, 2.5, 2.7)
      b.dy -= 12 * Math.abs(S(ta * 6.5)) * (1 - muot((ta - 1.9) / 0.3))
      chanChay(b, 3 * ta, 0.9 * khoang(ta, BAY[0], BAY[1], 0.1))
      // Sút bóng.
      const lay = xung(ta, 4.95, 5.3), sut = xung(ta, 5.25, 5.75)
      b.rot += -14 * lay + 16 * sut; b.dx += -6 * lay + 14 * sut
      if (sut > 0.02) b.chan = (i, c0) => (i > 3 ? [c0[0] + 24 * sut, c0[1] - 12 * sut] : c0)
      if (ta > 5.9) { b.mat = 'vui'; b.dy -= 14 * Math.abs(S((ta - 5.9) * 6)) * muot((7.4 - ta) / 0.3) }
      // Chạm tua lúc 2,4.
      const chap = khoang(ta, 2.1, 2.62, 0.2)
      toi(A, a, 'T', 344, 676, chap, { k: 0.45 }); toi(B, b, 'P', 340, 676, chap, { k: 0.45 })
      // Uống nước trên ghế.
      const uong = muot((ta - 4.5) / 0.35) * (1 - muot((ta - 7.2) / 0.35))
      toi(A, a, 'P', A.x + 116, 790 - 12 * uong, muot((ta - 4.4) / 0.3), { k: 0.8 })
      if (ta > 4.85 && ta < 7.2) a.q += 0.04 * S(ta * 12)
      // Trọng tài giơ bảng: hai tua đỡ hai góc dưới.
      const nang = muot((ta - 0.45) / 0.55)
      toi(vai.tt.m, c, 'T', 706, tron(470, 320, nang), muot((ta - 0.3) / 0.3), { k: 0.5 }); toi(vai.tt.m, c, 'P', 926, tron(470, 320, nang), muot((ta - 0.3) / 0.3), { k: 0.5 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), A = x.vai.met.m, B = x.vai.khoe.m, T = x.vai.tt.m
      return (ta, the, { hien }) => {
        const h = kep(hien), a = the.met, b = the.khoe, c = the.tt
        let s = hop(-20, -20, 1044, 1044, 0, '#8dbb6c')
        for (let i = 0; i < 6; i++) if (i % 2) s += hop(-20, i * 180 - 40, 1044, i * 180 + 140, 0, '#97c476')
        s += net('M328 -20V1044', M.trang, 14)
        // Vòng đỏ: chỗ cũ, giữ nguyên suốt cảnh.
        const sg = ta > BAY[1] && ta < 4.7
        s += `<ellipse cx="${CHO.x}" cy="${CHO.y}" rx="142" ry="44" fill="${sg ? '#e8634f' : 'none'}" fill-opacity=".55" stroke="${M.son}" stroke-width="${sg ? 20 : 14}" stroke-dasharray="44 26"/>`
        // Ghế dự bị.
        s += hop(20, 760, 268, 792, 8, '#a8703c', VN) + hop(16, 872, 280, 906, 8, '#c48f56', VN) + [40, 250].map((X) => hop(X - 10, 776, X + 10, 990, 4, '#7d4f28')).join('')
        // Bảng điện tử.
        const nang = muot((ta - 0.45) / 0.55), by = tron(400, 244, nang), ra = muot((ta - 0.3) / 0.25)
        if (ra > 0.01) s += G(816, by, 0, ra, hop(-184, -84, 184, 84, 18, '#2c2f36', `stroke="${GIAY}" stroke-width="8"`) + muiTen(-132, -50, 50, '#ff5a48') + so(-62, 0, '7', 88, '#ff8a7c') + muiTen(32, 50, -50, '#5fd46a') + so(120, 0, '12', 78, '#9af0a2'))
        sau(mo(h, s))
        let o = ''
        if (ta > 0.3) o += chot(T.raSan(c, c.tay.T.c), T) + chot(T.raSan(c, c.tay.P.c), T)
        for (const [p, m, so1] of [[a, A, '7'], [b, B, '12']]) { const [X, Y] = m.raSan(p, [0, -22]); o += G(X, Y, p.rot, 1, so(0, 0, so1, 40, M.trang)) }
        o += toe(344, 660, (ta - 2.38) / 0.45, { n: 10, r: 36, d: 56, w: 13, mau: '#f2d032' })
        o += toe(CHO.x, CHO.y - 10, (ta - BAY[1]) / 0.5, { n: 12, r: 130, d: 60, w: 15, mau: M.trang, g0: 180, g1: 360 })
        // Bóng.
        const v = kep((ta - 5.38) / 0.8), X = 846 + 420 * v, Y = 872 - 330 * S(v * PI * 0.55)
        if (X < 1150) o += G(X, Y, 560 * v, 1, cham(0, 0, 46, M.trang, `stroke="${M.muc}" stroke-width="6"`) + mien('M0-18L17-6L11 15H-11L-17-6Z', M.muc) + net('M0-18V-44M17-6L42-14M11 15L27 37M-11 15L-27 37M-17-6L-42-14', M.muc, 5))
        o += toe(818, 880, (ta - 5.36) / 0.4, { n: 9, r: 40, d: 60, w: 13, mau: M.trang })
        // Chai nước.
        if (ta > 4.4) {
          const uong = muot((ta - 4.5) / 0.35) * (1 - muot((ta - 7.2) / 0.35)), [tx, ty] = A.raSan(a, a.tay.P.c), [mx, my] = A.raSan(a, [9, -40])
          const X2 = tron(tx, mx, uong), Y2 = tron(ty - 50, my, uong), g = tron(0, -84, uong)
          o += G(X2, Y2, g, muot((ta - 4.4) / 0.25), hop(-11, 0, 11, 20, 4, M.son) + hop(-25, 18, 25, 108, 14, '#bfe6f5', `stroke="${GIAY}" stroke-width="6"`) + hop(-25, 52, 25, 78, 0, '#3f7fb4')) + chot([tx, ty], A)
          if (uong > 0.9) o += giot(mx - 6, my + 30 + 30 * ((ta * 1.6) % 1), 0.7 * (1 - ((ta * 1.6) % 1)), '#7cc0e4')
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 替: gấu bông ngồi thế chỗ ================= */
  const GAU = '#b9783f', GAU_NHAT = '#ecd0a0'
  /** Gấu bông ngồi, gốc (0, 0) giữa ngực. nhay: mắt phải nháy; toc: tóc giả hình đầu mực; cv: cà vạt. */
  const gauBong = ({ nhay = 0, toc = 0, cv = 0 } = {}) => {
    let s = [-1, 1].map((k) => net(`M${k * 66} -10Q${k * 124} 6 ${k * 118} 78`, GIAY, 62) + net(`M${k * 66} -10Q${k * 124} 6 ${k * 118} 78`, GAU, 48)).join('')
    s += E(0, 38, 98, 114, GAU, VN) + E(0, 52, 58, 72, GAU_NHAT)
    s += [-1, 1].map((k) => cham(k * 84, -206, 34, GAU, VN) + cham(k * 84, -206, 17, GAU_NHAT)).join('') + cham(0, -130, 100, GAU, VN) + E(0, -92, 48, 38, GAU_NHAT) + E(0, -108, 19, 13, M.muc) + net('M0-98v12M-18-76q18 14 36 0', M.muc, 7)
    s += [-1, 1].map((k) => (nhay > 0.5 && k > 0 ? net('M20-138q18-18 36 0', M.muc, 9) : cham(k * 38, -140, 20, M.trang) + cham(k * 38 - 3, -138, 11, M.muc) + cham(k * 38 - 7, -143, 4, M.trang))).join('')
    if (cv > 0.01) s += G(0, -34, 0, cv, mien('M-20-6H20L12 20L28 108L0 138L-28 108L-12 20Z', M.son, `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`))
    if (toc > 0.01) s += `<g transform="translate(0 ${f(-150 * (1 - toc))})">${mien('M-102-150C-108-196-84-214-64-222L-112-236C-70-304-30-346 0-350C30-346 70-304 112-236L64-222C84-214 108-196 102-150C62-188-62-188-102-150Z', 'var(--muc)', `stroke="${GIAY}" stroke-width="8" stroke-linejoin="round"`)}</g>`
    return s
  }
  const CA_VAT = 'M-6-35H6L4-29L9-9L0 0L-9-9L-4-29Z'
  CANH.替 = {
    lon: 2.6, dat: 782, D: 8.8,
    vai: {
      a: { ai: 'muctinh', x: 126, lon: 0.9, them: ['aomau ngoc', 'mieng 0 o 8.8'] },
      b: { ai: 'muctinh', x: 898, lon: 0.9, them: ['aomau cham', 'mieng 0 o 8.8'] },
      muc: { ai: 'muctinh', x: 512, them: ['mieng 0 ngang 0.7 ha 1.2 cuoi 1.4 cuoito 3.4 o 5.2 cuoi 7.3 cuoito 8.8'] },
      sep: { ai: 'bo', x: 1180, y: 474, lon: 0.82, rieng: 1, them: ['mieng 0 cuoi 5.6 cuoito 8.8'] },
    },
    dien: ['1.25 muc nhin trai', '1.4 muc nhin phai', '2.0 muc nhin ta', '7.5 muc mat nhayP 0.8'],
    sua(the, ta, vai) {
      const m = vai.muc.m, p = the.muc
      for (const [k, q] of [['a', -1], ['b', 1]]) {
        const d = the[k], u = 0.5 + 0.5 * S(ta * 1.7 + (q > 0 ? 2.4 : 0))
        d.mat = 'ngu'; d.rot += q * 3 + 6 * q * muot(u) - 1.5; d.q += 0.07 * muot(u)
      }
      // Ngán, moi gấu bông ra, đặt vào ghế, rồi chuồn.
      const chan = khoang(ta, 0.45, 1.2, 0.2)
      p.q += 0.09 * chan; p.rot += -6 * chan; if (ta > 0.4 && ta < 0.8) p.mat = 'buon'; else if (ta > 0.8 && ta < 1.25) p.mat = 'chat'
      m.x = moc(ta, [[0, 512], [1.95, 512], [2.4, 340], [3.45, 340], [3.9, 310], [5.0, -190], [7.0, -190], [7.45, 112]])
      m.y = moc(ta, [[0, 782], [3.45, 782], [3.9, 1020]]); p.dat = ta > 3.6 ? 1 : 0
      p.dy -= 20 * xung(ta, 1.95, 2.4) + 34 * xung(ta, 3.45, 3.9)
      const ron = khoang(ta, 3.9, 5.0, 0.12)
      if (ron > 0.02) { p.dy -= 13 * Math.abs(S((ta - 3.9) * 9)) * ron; p.rot += -10 * ron; p.gx = 0.9; p.gy = -0.6; chanChay(p, 1.6 * ta, 0.6 * ron) }
      // Tua phải dắt gấu, úp tóc, thắt cà vạt.
      const moi = khoang(ta, 1.3, 2.45, 0.2), toc = khoang(ta, 2.45, 2.95, 0.15), cv = khoang(ta, 2.95, 3.3, 0.12)
      const gx = moc(ta, [[1.4, 704], [1.95, 704], [2.4, 512]]), gy = moc(ta, [[1.3, 1010], [1.85, 668]])
      toi(m, p, 'P', gx - 82, gy - 6, moi, { k: 0.5 })
      toi(m, p, 'P', 432, tron(330, 452, muot((ta - 2.5) / 0.35)), toc, { k: 0.5 })
      toi(m, p, 'P', 470, 650, cv, { k: 0.5 })
      // Sếp thò đầu vào, gật gù.
      const s = the.sep, ms = vai.sep.m, vao = muot((ta - 5.15) / 0.55)
      s.hien = ta < 5.1 ? 0 : 1; ms.x = tron(1180, 878, vao); s.dat = 0; s.rot += -13 * vao; s.gx = -0.9; s.gy = 0.8; s.nhinRot = -0.6
      const gat = khoang(ta, 5.85, 7.0, 0.15) * Math.abs(S((ta - 5.85) * 5.4))
      s.q += 0.13 * gat; s.dy += 9 * gat; if (ta > 5.95) s.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      // Bàn (kèm gấu) nằm trong lớp nhân vật: sau mực khi mực ở trước bàn, trước mực khi mực ngồi sau bàn.
      const g = el(m.g.parentNode, 'g'), nhomCv = el(m.g.parentNode, 'g'), viet = (s) => sua1(g, s), tren = lop(x)
      let cho = 0
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = hop(-20, -20, 1044, 1044, 0, '#e4dcc8') + hop(-20, 960, 1044, 1044, 0, '#c2ab84')
        // Cửa cho sếp thò vào.
        s += hop(770, 130, 1060, 490, 14, '#a8703c', VN) + hop(792, 152, 1060, 490, 6, '#6b5a47')
        // Đồng hồ tường: họp mãi.
        s += G(190, 230, 0, 1, cham(0, 0, 76, M.trang, `stroke="#5d6670" stroke-width="12"`) + net(`M0 0V-46M0 0L${f(34 * C(ta * 0.8))} ${f(34 * S(ta * 0.8))}`, M.muc, 10))
        for (const X of [126, 512, 898]) s += hop(X - 112, 516, X + 112, 790, 46, '#7d5a78', VN) + hop(X - 82, 546, X + 82, 790, 30, '#966d90')
        sau(mo(h, s))
        const truoc = ta < 3.68 ? 1 : 2
        if (truoc !== cho) { cho = truoc; m.g.after(nhomCv); if (truoc === 1) nhomCv.after(g); else m.g.before(g) }
        // Gấu bông.
        let b = ''
        const gx = moc(ta, [[1.4, 704], [1.95, 704], [2.4, 512]]), gy = moc(ta, [[1.3, 1010], [1.85, 668]])
        const toc = muot((ta - 2.55) / 0.35), cv = nay((ta - 3.0) / 0.3), nhay = (ta > 6.3 && ta < 7.1) || ta > 7.6 ? 1 : 0
        if (ta > 1.3) b += G(gx, gy + 5 * xung(ta, 2.4, 2.65), 4 * rung(ta, 2.4, 16, 5), 0.74, gauBong({ nhay, toc: ta < 2.55 ? 0 : toc, cv: ta < 3.0 ? 0 : cv }))
        // Bàn họp.
        b += hop(-20, 752, 1044, 806, 14, '#a8703c', VN) + hop(-20, 800, 1044, 930, 0, '#8a5a32') + net('M-20 830H1044', '#7d4f28', 10)
        for (const X of [126, 898]) b += G(X, 772, 0, 1, hop(-70, -10, 30, 14, 4, M.trang) + net('M-56-2H10M-56 6H-12', '#b7a57a', 5) + hop(52, -34, 88, 12, 8, '#3f7fb4', VN))
        viet(mo(h, b))
        // Cà vạt của mực, giống hệt cái thắt cho gấu.
        let o = ''
        { const [tx, ty] = m.raSan(p, [0, 0]); sua1(nhomCv, mo(h, `<path transform="translate(${f(tx)} ${f(ty)}) rotate(${f(p.rot || 0)}) scale(${r2(m.s)})" d="${CA_VAT}" fill="${M.son}" stroke="${GIAY}" stroke-width="2.6" stroke-linejoin="round"/>`)) }
        // Chữ z của hai bạn ngủ gật.
        for (const [X, q] of [[126, -1], [898, 1]]) for (let i = 0; i < 2; i++) { const u = (ta * 0.55 + i * 0.5 + (q > 0 ? 0.3 : 0)) % 1; if (ta < 5.0 || q < 0) o += `<g opacity="${r2(S(u * PI))}" transform="translate(${f(X + q * (40 + 40 * u))} ${f(490 - 130 * u)}) scale(${r2(0.6 + 0.6 * u)})">${net('M-18-18H18L-18 18H18', '#5d6670', 11)}</g>` }
        // Tóc giả, cà vạt đang được tua mang tới.
        if (ta > 1.3 && ta < 3.35) { const tip = m.raSan(p, p.tay.P.c); if (tip[1] < 746) o += chot(tip, m) }
        if (ta > 5.1) o += hop(752, 480, 1060, 511, 0, '#e4dcc8')
        o += hop(752, 440, 1060, 486, 8, '#a8703c', VN) + hop(752, 440, 1060, 456, 8, '#c48f56')
        o += toe(512, 500, (ta - 3.2) / 0.6, { n: 14, r: 170, d: 70, w: 15, mau: '#f2b632' })
        if (ta > 6.3) { const u = ((ta - 6.3) % 1.3) / 0.6; if (u < 1) o += ngoiSao(596, 524, 34 * S(u * PI)) }
        tren(mo(h, o))
      }
    },
  }

  /* ================= 遍: viết lại từ đầu, lần một, lần hai, lần ba ================= */
  const DONG = [262, 362, 462, 562], XD = [276, 724]
  const net1 = (i, x) => DONG[i] + 17 * S((x - XD[0]) * 0.062 + i) + 7 * S((x - XD[0]) * 0.141 + 2 * i)
  const VIET = [[0.4, 2.0], [2.5, 3.8], [4.1, 5.2]], LAT = [[2.15, 2.45], [3.88, 4.1]]
  /** Một trang vở, k: đã viết tới đâu (0 → 4 dòng). */
  const trangVo = (k) => {
    let s = hop(200, 170, 800, 660, 24, M.trang, `stroke="#c8b890" stroke-width="9"`) + net('M250 184V646', '#e8a0a0', 7)
    for (let i = 0; i < 4; i++) {
      s += net(`M266 ${DONG[i] + 36}H756`, '#cfe0ea', 6)
      const u = kep(k - i); if (u <= 0) continue
      let d = ''; const n = Math.max(1, Math.round(40 * u)); for (let j = 0; j <= n; j++) { const x = tron(XD[0], XD[1], (u * j) / n); d += `${j ? 'L' : 'M'}${f(x)} ${f(net1(i, x))}` }
      s += net(d, '#2f4a78', 12)
    }
    for (let i = 0; i < 6; i++) s += net(`M184 ${218 + i * 80}h34`, '#8d857a', 12)
    return s
  }
  /** Ngòi bút đang ở đâu khi đã viết k (0 → 4). */
  const ngoi = (k) => { const i = Math.min(3, Math.floor(k)), u = kep(k - i), x = tron(XD[0], XD[1], u); return [x, net1(i, x)] }
  const daViet = (t) => { for (let i = 2; i >= 0; i--) if (t >= (i ? LAT[i - 1][1] : 0)) return 4 * kep((t - VIET[i][0]) / (VIET[i][1] - VIET[i][0])) }
  /** Bút có mắt, gốc ở ngòi, dựng nghiêng theo g. */
  const butVe = (g, met) => {
    let s = mien('M0 0L-24-52H24Z', '#f1d9ae', `stroke="${GIAY}" stroke-width="6" stroke-linejoin="round"`) + mien('M0 0L-9-20H9Z', M.muc) + hop(-28, -250, 28, -50, 8, '#f2b632', `stroke="${GIAY}" stroke-width="7"`) + hop(-28, -282, 28, -246, 12, M.hong, `stroke="${GIAY}" stroke-width="7"`) + hop(-28, -252, 28, -236, 0, '#8d999c')
    for (const q of [-1, 1]) s += met ? net(`M${q * 13 - 9} -178h18`, M.muc, 7) : cham(q * 13, -178, 11, M.trang, `stroke="${M.muc}" stroke-width="3"`) + cham(q * 13 - 2, -176, 6, M.muc)
    s += met ? net('M-10-148q10-10 20 0', M.muc, 6) : net('M-10-152q10 10 20 0', M.muc, 6)
    return s
  }
  CANH.遍 = {
    lon: 2.6, dat: 996, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 130, them: ['mieng 0 cuoi 2.0 cuoito 2.3 cuoi 3.8 rang 5.2 ha 6.6 cuoito 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, nghi = muot((ta - 5.45) / 0.4)
      const [nx, ny] = ngoi(daViet(ta))
      m.x = tron(Math.max(118, Math.min(560, nx - 190)), 130, nghi)
      const g = 34
      const gx = nx + 92 * S(rad(g)), gy = ny - 92 * C(rad(g))
      toi(m, p, 'P', gx, gy, muot((ta - 0.15) / 0.25) * (1 - nghi), { k: 0.45 })
      p.gx = kep1((nx - m.x) / 260) * (1 - nghi); p.gy = -0.8 * (1 - nghi)
      const moi = muot((ta - 3.6) / 0.8)
      p.q += 0.02 * S(ta * 17) * (1 - nghi) * moi + 0.07 * rung(ta, 2.0, 20, 6) + 0.07 * rung(ta, 3.8, 20, 6) + 0.07 * rung(ta, 5.2, 20, 6)
      if (ta > 4.3 && ta < 5.45) p.mat = 'chat'; else if (ta > 5.5 && ta < 6.6) p.mat = 'ngu'; else if (ta > 6.6) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, k = daViet(ta), gon = muot((ta - 5.55) / 0.6)
        let s = hop(-20, -20, 1044, 1044, 0, '#dcd3bd') + hop(-20, 996, 1044, 1044, 0, '#b9a580')
        if (ta < 5.55) {
          s += trangVo(k)
          // Trang cũ lật sang trái, để lộ trang trắng.
          LAT.forEach(([a, b]) => { const u = (ta - a) / (b - a); if (u > 0 && u < 1) s += `<g transform="translate(200 0) scale(${r2(1 - muot(u))} 1) translate(-200 0)">${trangVo(4)}</g>` })
        } else {
          // Ba trang xếp cạnh nhau, y hệt.
          for (let i = 0; i < 3; i++) {
            const u = muot((ta - 5.55 - (2 - i) * 0.18) / 0.5), X = [176, 512, 848][i]
            const k2 = tron(1, 0.545, i === 2 ? gon : 1), cx = i === 2 ? tron(500, X, gon) : X, cy = i === 2 ? tron(415, 445, gon) : tron(-260, 445, u)
            s += `<g transform="translate(${f(cx)} ${f(cy)}) scale(${r2(k2)}) translate(-500 -415)">${trangVo(4)}</g>`
          }
        }
        // Số đếm.
        const so1 = ta >= VIET[2][1] ? 3 : ta >= VIET[1][1] ? 2 : ta >= VIET[0][1] ? 1 : 0
        const vua = so1 ? ta - VIET[so1 - 1][1] : 9
        if (so1) s += G(904, 128, 0, 1 + 0.22 * xung(vua, 0, 0.35), cham(0, 0, 104, vua < 0.6 ? M.son : '#fff3d6', `stroke="${M.son}" stroke-width="13"`) + so(0, 0, String(so1), 140, vua < 0.6 ? M.trang : M.son))
        sau(mo(h, s))
        let o = toe(904, 128, vua / 0.6, { n: 12, r: 118, d: 40, w: 13, mau: M.son })
        // Bút: viết, rồi mệt ngã ngửa.
        const nga = muot((ta - 5.4) / 0.5), [nx, ny] = ngoi(k), ra = muot((ta - 0.1) / 0.25)
        const bx = tron(nx, 420, nga), by = tron(ny, 952, nga) - 160 * S(nga * PI), bg = tron(34, 90, nga) + 7 * S(ta * 30) * (ta < 5.2 && ta > 0.4 ? 1 : 0)
        if (ra > 0.01) o += G(bx, by + 6 * rung(ta, 5.9, 20, 5), bg, ra * 1.04, butVe(bg, ta > 5.3 ? 1 : 0))
        if (ta < 5.4 && ta > 0.3) o += chot(m.raSan(p, p.tay.P.c), m)
        if (ta > 6.0) for (let i = 0; i < 2; i++) { const u = (ta * 0.9 + i * 0.5) % 1; o += cham(f(720 + 60 * u), f(930 - 70 * u), f(10 + 16 * u), M.trang, `opacity="${r2(1 - u)}" stroke="#b8ac92" stroke-width="4"`) }
        o += toe(560, 970, (ta - 5.9) / 0.4, { n: 7, r: 40, d: 70, w: 12, mau: '#d8ccb4', g0: 180, g1: 360 })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 顿: ba bữa: sáng, trưa, tối ================= */
  const KHAY_X = [182, 512, 842], KHAY_T = [0.8, 2.2, 3.6], AN = [5.55, 6.4, 7.25]
  const TROI = ['#ffd9b0', '#c4e6f7', '#2f3a66']
  /** Đồ ăn trên khay, gốc (0, 0) giữa mặt khay. */
  const MON_AN = [
    mien('M-132 0V-74C-154-82-150-122-112-120C-100-140-46-140-34-120C4-122 8-82-14-74V0Z', '#e3a14d', `stroke="#9c6124" stroke-width="7" stroke-linejoin="round"`) + mien('M-116-8V-78C-128-88-122-104-104-104C-90-120-56-120-44-104C-26-104-20-88-32-78V-8Z', '#f7d692') + E(76, -22, 66, 30, M.trang, `stroke="#c8b890" stroke-width="6"`) + cham(76, -34, 26, '#f2a022') + cham(68, -42, 8, '#ffe28a'),
    mien('M-128-48C-124-118-24-118-20-48Z', M.trang, `stroke="#c8b890" stroke-width="6"`) + net('M-92-78l14-6M-62-90l12 5M-52-68l14-3', '#c8b890', 7) + mien('M-134-50H-14C-18-12-42 2-74 2S-130-12-134-50Z', M.lam) + E(76, -10, 78, 14, M.trang) + mien('M4-40C28-78 88-78 112-40C88-4 28-4 4-40Z', '#e8793a', `stroke="#a84a14" stroke-width="6"`) + mien('M106-40L142-70V-10Z', '#e8793a', `stroke="#a84a14" stroke-width="6" stroke-linejoin="round"`) + cham(30, -48, 8, M.muc) + net('M52-62q14 22 0 44', '#a84a14', 6),
    mien('M-128-48C-124-118-24-118-20-48Z', M.trang, `stroke="#c8b890" stroke-width="6"`) + net('M-92-78l14-6M-62-90l12 5M-52-68l14-3', '#c8b890', 7) + mien('M-134-50H-14C-18-12-42 2-74 2S-130-12-134-50Z', M.lam) + mien('M14-50H134C130-12 108 2 74 2S18-12 14-50Z', '#c8392b') + E(74, -52, 60, 16, '#e8b060', `stroke="#c8392b" stroke-width="7"`) + cham(52, -54, 10, '#5b8a4c') + cham(94, -50, 9, '#5b8a4c') + cham(76, -56, 8, '#f2763a'),
  ]
  const CAN = [[[-20, -112], [-60, -134]], [[134, -58], [108, -20]], [[-40, -96], [-96, -112]]]
  CANH.顿 = {
    lon: 2.9, dat: 1052, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 512, y: 1004, them: ['mieng 0 cuoi 4.9 cuoito 5.5 ha 5.8 rang 6.35 ha 6.65 rang 7.2 ha 7.5 cuoito 7.75 o 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      // Lặn xuống, đợi ba bữa dọn xong mới ngoi lên.
      m.y = moc(ta, [[0, 1004], [0.15, 1004], [0.7, 1420], [4.85, 1420], [5.3, 1060]]); p.dat = 0
      m.x = moc(ta, [[0, 512], [0.9, 190], [5.75, 190], [6.2, 512], [6.6, 512], [7.05, 842]])
      p.dy -= 14 * (xung(ta, 5.8, 6.2) + xung(ta, 6.65, 7.05)); p.gy = -0.7
      AN.forEach((t, i) => {
        const u = muot((ta - t + 0.3) / 0.25) * (1 - muot((ta - t - 0.3) / 0.2)), ve1 = muot((ta - t) / 0.22)
        const [cx, cy] = CAN[i][0]
        toi(m, p, 'P', tron(KHAY_X[i] + cx, m.x + 46, ve1), tron(628 + cy + 40, 946, ve1), u, { k: 0.5 })
        p.q += 0.11 * rung(ta, t + 0.25, 22, 7) + 0.05 * khoang(ta, t + 0.2, t + 0.45, 0.08) * S(ta * 30)
        if (ta > t + 0.2 && ta < t + 0.5) p.mat = 'vui'
      })
      if (ta > 7.65) { p.mat = 'vui'; p.q += 0.12 * xung(ta, 7.7, 8.0) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = hop(-20, -20, 1044, 1044, 0, '#e8dcc0')
        KHAY_X.forEach((X, i) => {
          const t = KHAY_T[i], sang = muot((ta - t) / 0.25)
          let g = hop(-160, 130, 160, 660, 46, '#cfc6b0'); const ha = 62
          if (sang > 0.01) {
            let c = hop(-160, 130, 160, 660, 46, TROI[i])
            if (i === 0) c += G(0, 340 - 50 * muot((ta - t) / 0.8), 0, 1, tiaLoe(0, 0, 66, '#f08a2c', 13) + cham(0, 0, 58, '#f2a022')) + hop(-152, 340, 152, 420, 0, '#c2d8a0') + mien('M-152 352Q-60 296 30 346Q90 318 152 344V380H-152Z', '#9ec07c')
            else if (i === 1) c += G(0, 244, ta * 20, 1, tiaLoe(0, 0, 64, '#f2b632', 14) + cham(0, 0, 56, '#f2b632'))
            else c += cham(0, 250, 62, '#f7e9b0') + cham(28, 232, 52, TROI[2]) + [[-96, 200], [92, 330], [-70, 340], [96, 196]].map(([a, b], j) => ngoiSao(a, b, 14 + 5 * S(ta * 4 + j), M.trang)).join('')
            g += mo(sang, c)
          }
          g += `<rect x="-160" y="130" width="320" height="530" rx="46" fill="none" stroke="${GIAY}" stroke-width="12"/>`
          s += `<g transform="translate(${X} ${ha})">${g}</g>`
        })
        sau(mo(h, s))
        let o = ''
        KHAY_X.forEach((X, i) => {
          const t = KHAY_T[i]; if (ta < t - 0.25) return
          const roi1 = kep((ta - t + 0.25) / 0.3), Y = tron(220, 636, roi1 * roi1), lun = rung(ta, t + 0.05, 20, 6)
          const sg = ta > t + 0.1 && ta < t + 0.75, an = ta > AN[i]
          let g = hop(-150, -2, 150, 62, 22, sg ? M.son : '#8d999c', `stroke="${GIAY}" stroke-width="7"`) + MON_AN[i]
          // Vết cắn.
          if (an) { const [cx, cy] = CAN[i][0]; g += [[0, 0, 32], [-30, -12, 24], [10, 30, 22]].map(([a, b, r]) => cham(cx + a, cy + b, r, TROI[i])).join('') }
          const nhin = ta > 5.3 ? kep1((m.x - X) / 200) : 0, so2 = an && ta < AN[i] + 0.6
          for (const q of [-1, 1]) g += cham(q * 36, 26, so2 ? 17 : 14, M.trang) + cham(q * 36 + 5 * nhin, 26 + (ta > 5.3 ? 5 : 0), 7, M.muc)
          g += so2 ? cham(0, 46, 9, M.muc) : net('M-12 44q12 11 24 0', M.trang, 5)
          if (sg) g += `<rect x="-162" y="-14" width="324" height="88" rx="30" fill="none" stroke="${M.son}" stroke-width="11"/>`
          o += `<g transform="translate(${X} ${f(Y)}) scale(${r2(1 + 0.05 * lun)} ${r2(1 - 0.1 * lun)})">${g}</g>`
          o += toe(X, 672, (ta - t - 0.05) / 0.45, { n: 9, r: 150, d: 50, w: 13, mau: '#f2b632' })
          // Khói.
          if (roi1 >= 1) for (let j = 0; j < 3; j++) { const u = (ta * 0.8 + j * 0.33 + i * 0.2) % 1; o += `<g opacity="${r2(0.85 * S(u * PI))}">${net(`M${X - 74 + j * 74} ${f(508 - 46 * u)}q-18-22 0-44t0-42`, i === 2 ? '#dfe4ff' : M.trang, 11)}</g>` }
        })
        // Miếng đang đưa lên miệng.
        AN.forEach((t, i) => {
          if (ta < t || ta > t + 0.26) return
          const [tx, ty] = m.raSan(p, p.tay.P.c), mau = ['#f7d692', '#e8793a', M.trang][i]
          o += cham(f(tx - 8), f(ty - 8), 30, mau, `stroke="#9c6124" stroke-width="6"`) + chot([tx, ty], m)
        })
        // Ợ.
        for (let i = 0; i < 3; i++) { const u = (ta - 7.72 - i * 0.1) / 0.5; if (u > 0 && u < 1) { const [a, b] = m.raSan(p, [24, -46]); o += cham(f(a + 110 * u), f(b - 120 * u - 24 * i), f(10 + 16 * i * 0.6 + 10 * u), M.trang, `opacity="${r2(1 - u * u)}" stroke="#8d857a" stroke-width="5"`) } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 速: rùa gắn tên lửa, đồng hồ tốc độ kim lên đỏ ================= */
  const VTOC = 1700
  const vanToc = (t) => muot((t - 2.4) / 0.25) * (1 - muot((t - 6.2) / 0.75))
  /** Đường đã chạy (tích phân của vận tốc). */
  const duong = (() => { const A = [0]; for (let i = 1; i <= 460; i++) A.push(A[i - 1] + vanToc(i * 0.02) * VTOC * 0.02); return (t) => { const k = kep(t / 9.2) * 460, i = Math.floor(k); return tron(A[i], A[Math.min(460, i + 1)], k - i) } })()
  CANH.速 = {
    lon: 3.3, dat: 796, D: 8.4,
    vai: {
      rua: { ai: 'conrua', x: 650 },
      tho: { ai: 'contho', x: -200, y: 1020, lon: 0.53, rieng: 1, them: ['mieng 0 o 8.4'] },
    },
    dien: ['1.8 rua nhin phai', '2.35 rua nhin trai'],
    sua(the, ta, vai) {
      const p = the.rua, m = vai.rua.m, v = vanToc(ta)
      m.x = moc(ta, [[0, 690], [0.4, 690], [1.75, 590], [2.4, 590], [2.75, 450], [3.3, 540], [6.2, 540], [6.9, 440]])
      const bo = khoang(ta, 0.4, 1.6, 0.15)
      p.dy -= 5 * Math.abs(S(ta * 5)) * bo; p.rot += 3 * S(ta * 5) * bo
      if (ta > 1.8 && ta < 2.4) { p.q += 0.03 * S(ta * 50); p.mat = 'tron' }
      p.q += -0.12 * xung(ta, 2.38, 2.8) + 0.035 * S(ta * 44) * v
      p.dy += 3 * S(ta * 37) * v; p.rot += -5 * v + 13 * khoang(ta, 6.2, 6.85, 0.2) + 6 * rung(ta, 6.9, 14, 5)
      if (ta > 2.8 && ta < 6.2) p.mat = 'vui'; else if (ta > 6.25 && ta < 7.2) p.mat = 'chat'
      const t = the.tho, mt = vai.tho.m
      t.hien = ta > 3.3 && ta < 5.8 ? 1 : 0; mt.x = moc(ta, [[3.35, -130], [3.9, 240], [4.9, 420], [5.7, 1180]]); t.dat = 0; t.mat = 'tron'; t.rot += 9 * v; t.gx = 0.9 * kep1((m.x - mt.x) / 200); t.gy = 0.8
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.rua.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.rua, v = vanToc(ta), d = duong(ta)
        let s = hop(-20, -20, 1044, 800, 0, '#cfe9f5') + hop(-20, 786, 1044, 1044, 0, '#d9c39a') + net('M-20 786H1044', '#a8895f', 9)
        // Vạch đường: đứng yên khi bò, kéo thành vệt khi bay.
        for (let i = 0; i < 6; i++) { const X = ((i * 220 + d) % 1320) - 160; s += net(`M${f(X)} 890h${f(70 + 130 * v)}`, '#f6ead0', 14) }
        // Cột mốc trôi ngược: chỉ một thứ, để thấy đang lướt.
        for (let i = 0; i < 2; i++) { const X = ((i * 760 + 180 + d) % 1520) - 260; s += G(X, 788, 0, 1, hop(-24, -76, 24, 0, 12, M.trang, VN) + hop(-24, -76, 24, -48, 10, M.son)) }
        if (v > 0.05) for (let i = 0; i < 16; i++) { const L = 160 + ((i * 67) % 5) * 70, u = (ta * (2.2 + (i % 3) * 0.4) + i * 0.618) % 1; s += mo(v, net(`M${f(-300 + u * 1500)} ${60 + ((i * 173) % 760)}h${f(L)}`, M.trang, 7 + (i % 3) * 4)) }
        sau(mo(h, s))
        let o = ''
        const R = (a, b) => m.raSan(p, [a, b]), g = p.rot || 0
        // Vệt dài ngang cả khung lúc phụt lửa.
        const vet = khoang(ta, 2.42, 3.1, 0.14)
        if (vet > 0.01) { const [ax, ay] = R(58, -100); o += mo(vet, mien(`M${f(ax)} ${f(ay - 30)}L1080 ${f(ay - 92)}V${f(ay + 92)}L${f(ax)} ${f(ay + 30)}Z`, '#ffd75a') + mien(`M${f(ax)} ${f(ay - 14)}L1080 ${f(ay - 38)}V${f(ay + 38)}L${f(ax)} ${f(ay + 14)}Z`, '#fff3c4')) }
        // Tên lửa buộc trên mai.
        const ra = muot((ta - 0.05) / 0.3)
        const [tx, ty] = R(14, -98)
        let t = net('M-26 12L-32 40M28 12L36 36', '#7d4f28', 7) + mien('M34-12L58-30L54 0L58 30L34 12Z', '#c8392b') + hop(-34, -15, 44, 15, 8, M.trang, `stroke="#8d999c" stroke-width="3"`) + mien('M-34-15C-56-13-66-6-70 0C-66 6-56 13-34 15Z', '#c8392b') + cham(-12, 0, 8, '#7cc0e4', `stroke="#c8392b" stroke-width="3"`) + hop(44, -9, 52, 9, 2, '#5d6670')
        const lua = khoang(ta, 2.4, 6.3, 0.14)
        if (lua > 0.01) { const w = 1 + 0.18 * S(ta * 41); t = `<g transform="translate(52 0) scale(${r2(lua * w)} ${r2(lua)})">${mien('M0-12C28-28 58-14 98 0C58 14 28 28 0 12Z', '#f08a2c') + mien('M0-7C18-14 36-8 58 0C36 8 18 14 0 7Z', '#ffd75a')}</g>` + t }
        if (ra > 0.01) o += `<g transform="translate(${f(tx)} ${f(ty)}) rotate(${f(g)}) scale(${r2(m.s * ra)})">${t}</g>`
        // Ngòi cháy.
        if (ta > 1.75 && ta < 2.45) { const u = kep((ta - 1.8) / 0.6), [a, b] = R(tron(78, 56, u), tron(-74, -98, u)), [c, e] = R(56, -98); o += net(`M${f(c)} ${f(e)}L${f(a)} ${f(b)}`, '#5d4026', 9) + ngoiSao(a, b, 34 + 16 * Math.abs(S(ta * 30)), '#f2a022') + cham(f(a), f(b), 10, '#fff3c4') }
        // Mũ bảo hiểm.
        const [mx, my] = R(-54, -62)
        o += `<g transform="translate(${f(mx)} ${f(my)}) rotate(${f(g - 6)}) scale(${r2(m.s)})">${mien('M-24 0C-24-31 24-31 24 0Q0-7-24 0Z', '#c8392b', `stroke="${GIAY}" stroke-width="2.6" stroke-linejoin="round"`) + net('M0-23V-6', M.trang, 6)}</g>`
        // Miệng rùa: cười mím, há to khi vọt đi, tròn lúc giật mình.
        { const Q = (a, b) => R(a, b).map(f).join(' '), mi = muot((ta - 0.05) / 0.3), tron1 = (ta > 1.8 && ta < 2.4) || (ta > 6.25 && ta < 7.2)
          if (tron1) { const [a, b] = R(-59, -37); o += cham(f(a), f(b), 11, '#8a271e') } else if (v > 0.5) o += mien(`M${Q(-69, -41)}Q${Q(-59, -39)} ${Q(-49, -41)}Q${Q(-58, -25 + 2 * S(ta * 40))} ${Q(-69, -41)}Z`, '#8a271e', `stroke="#3f6b35" stroke-width="6" stroke-linejoin="round"`)
          else o += mo(mi, net(`M${Q(-67, -40)}Q${Q(-59, -33)} ${Q(-51, -40)}`, '#3f6b35', 9)) }
        // Phanh: vệt trượt, bụi, mai bốc khói.
        const ph = muot((ta - 6.2) / 0.3)
        if (ph > 0.01) { const x0 = m.x; o += net(`M${f(x0 - 110)} 804H${f(x0 + 90 + 260 * muot((ta - 6.3) / 0.6))}M${f(x0 - 60)} 830H${f(x0 + 150 + 200 * muot((ta - 6.3) / 0.6))}`, '#8a7354', 14) }
        o += DO_CANH.bui(m.x - 180, 792, (ta - 6.3) / 0.8, 2.6, -1, '#f0e2c4')
        if (ta > 6.5) { const [a, b] = R(10, -90); for (let i = 0; i < 4; i++) { const u = (ta * 0.9 + i / 4) % 1; o += cham(f(a + 40 * S(u * 5 + i) + 50 * u), f(b - 40 - 190 * u), f(16 + 34 * u), '#8d8780', `opacity="${r2(0.75 * (1 - u) * muot((ta - 6.5) / 0.3))}"`) } }
        // Đồng hồ tốc độ: kim nhảy sang vùng đỏ.
        const kim = 8 + 5 * S(ta * 7) * (1 - v) + 152 * v * (1 + 0.04 * S(ta * 23)) + 14 * rung(ta, 2.65, 18, 5)
        const cung = (a, b, mau) => { const A = rad(180 + a), B = rad(180 + b); return `<path d="M${f(C(A) * 128)} ${f(S(A) * 128)}A128 128 0 0 1 ${f(C(B) * 128)} ${f(S(B) * 128)}" fill="none" stroke="${mau}" stroke-width="34"/>` }
        let dh = hop(-172, -174, 172, 46, 34, M.trang, `stroke="${v > 0.6 ? M.son : '#5d6670'}" stroke-width="14"`) + cung(4, 62, '#7fae6a') + cung(62, 118, '#f2b632') + cung(118, 176, M.son)
        for (let i = 0; i <= 6; i++) { const a = rad(180 + i * 30); dh += net(`M${f(C(a) * 92)} ${f(S(a) * 92)}L${f(C(a) * 106)} ${f(S(a) * 106)}`, '#5d6670', 9) }
        const a = rad(180 + kim)
        dh += net(`M0 0L${f(C(a) * 118)} ${f(S(a) * 118)}`, v > 0.6 ? M.son : M.muc, 17) + cham(0, 0, 21, v > 0.6 ? M.son : M.muc)
        o += G(778, 214, 0, 1 + 0.12 * xung(ta, 2.45, 2.9) + 0.03 * S(ta * 30) * v, dh)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 迅: vừa bấm là chuông reo ================= */
  const CUA = { x0: 668, x1: 952, y0: 392, y1: 928 }
  CANH.迅 = {
    lon: 3.0, dat: 928, D: 8.2,
    vai: {
      muc: { ai: 'muctinh', x: 248, them: ['mieng 0 cuoi 1.75 o 3.6 ngang 4.0 cuoi 4.9 ngang 5.4 o 8.2'] },
      ship: { ai: 'duathu', x: 834, y: 914, lon: 0.9, rieng: 1, them: ['mieng 0 hato 3.9 cuoito 8.2', 'mohoi 2.3 4.9'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.ship, s = vai.ship.m
      // Bấm, chuông reo, giật mình: nhìn điện thoại rồi nhìn cửa.
      const bam = khoang(ta, 0.55, 1.68, 0.2), an = xung(ta, 1.38, 1.62)
      toi(m, p, 'P', 438 + 22 * an, 776 - 4 * an, bam, { k: 0.55 })
      p.gx = 0.8 * muot((ta - 0.3) / 0.3); p.gy = 0.4
      const giat = xung(ta, 1.76, 2.1); p.dy -= 20 * giat; p.q += -0.1 * giat + 0.1 * rung(ta, 2.1, 20, 6)
      if (ta > 1.76 && ta < 3.4) p.mat = 'tron'
      if (ta > 1.95 && ta < 2.2) { p.gx = 0.9; p.gy = 0.5 } else if (ta >= 2.2) { p.gx = 0.95; p.gy = 0 }
      // Nhận gói, còn ngơ ngác.
      const om = muot((ta - 3.55) / 0.4)
      toi(m, p, 'T', 150, 872, om, { k: 0.7 }); toi(m, p, 'P', 378, 872, om, { k: 0.7 })
      if (ta > 3.9) { p.gx = 0; p.gy = 0.6; p.mat = 'tron' }
      if (ta > 4.3) { p.gx = 0.9; p.gy = -0.1 }
      if (ta > 4.95 && ta < 5.35) { p.mat = null; p.nham = 1; p.gx = 0 }
      if (ta >= 5.35) { p.mat = ta < 6.3 ? 'tron' : ta < 7.2 ? 'xoay' : 'tron'; p.gx = ta < 6.3 ? 0.95 : 0; p.gy = 0; p.rot += 5 * khoang(ta, 5.5, 6.3, 0.2) }
      // Người giao: hiện ở cửa, thở phì phò, đưa gói, biến mất.
      q.hien = ta > 2.22 && ta < 5.14 ? 1 : 0; q.dat = 1
      q.q += 0.09 * S(ta * 14) * khoang(ta, 2.2, 3.5, 0.15) + 0.14 * rung(ta, 2.25, 20, 6); q.gx = -0.8; q.nhinRot = -0.5
      const dua = khoang(ta, 2.25, 3.9, 0.2)
      toi(s, q, 'T', moc(ta, [[3.35, 690], [3.75, 520]]), 880, dua, { k: 0.4 })
      if (ta > 4.0) { q.mat = 'vui'; q.rot += 8 * muot((ta - 4.85) / 0.25) }
      s.x = 834 + 90 * muot((ta - 5.02) / 0.12)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, sm = x.vai.ship.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, mo1 = muot((ta - 2.18) / 0.2)
        let s = hop(-20, -20, 1044, 1044, 0, '#ecdfc0') + hop(-20, 928, 1044, 1044, 0, '#b98a5a') + net('M-20 928H1044', '#8a6038', 9)
        const { x0, x1, y0, y1 } = CUA
        s += hop(x0 - 26, y0 - 26, x1 + 26, y1, 8, '#7d4f28', VN) + hop(x0, y0, x1, y1, 0, '#bfe3f0') + hop(x0, y1 - 40, x1, y1, 0, '#a8c48a')
        const rong = tron(x1 - x0, 46, mo1)
        s += hop(f(x1 - rong), y0, x1, y1, 4, '#a8703c', VN) + (mo1 < 0.5 ? cham(f(x1 - rong + 40), (y0 + y1) / 2, 18, '#f2b632') + hop(x0 + 40, y0 + 46, x1 - 40, y0 + 220, 10, '#8a5a32') + hop(x0 + 40, y0 + 260, x1 - 40, y1 - 40, 10, '#8a5a32') : '')
        // Chuông cửa.
        const reo = khoang(ta, 1.75, 2.5, 0.06)
        s += G(810, 300, 16 * S(ta * 46) * reo, 1, mien('M-44 26C-34 16-36-36 0-40C36-36 34 16 44 26Z', reo > 0.5 ? M.son : '#f2b632', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`) + cham(0, 36, 13, '#8a5a32') + cham(0, -44, 9, '#8a5a32'))
        // Bàn nhỏ để điện thoại.
        s += hop(396, 834, 602, 858, 8, '#7d4f28', VN) + hop(424, 856, 440, 928, 2, '#7d4f28') + hop(558, 856, 574, 928, 2, '#7d4f28')
        const bam = ta > 1.45 && ta < 1.9
        s += G(500, 836, 0, 1, hop(-84, -276, 84, 0, 30, '#2c2f36', `stroke="${GIAY}" stroke-width="7"`) + hop(-70, -252, 70, -30, 8, bam ? '#ffe3dc' : '#eaf4f8') + hop(-40, -222, 40, -152, 10, '#c48f56') + net('M-40-196H40M0-222V-152', '#8a5a32', 9) + cham(-24, -90, bam ? 40 : 44, bam ? '#8a271e' : M.son, `stroke="${GIAY}" stroke-width="7"`) + net('M-40-92l12 13l22-24', M.trang, 11))
        // Đồng hồ bấm giờ: một giây.
        const ra = nay((ta - 1.42) / 0.3), giay = ta >= 1.75 ? 1 : 0
        if (ta > 1.42) s += G(278, 250, 0, ra * (1 + 0.14 * xung(ta, 1.75, 2.15)), hop(-20, -168, 20, -132, 6, '#c8992f') + cham(0, 0, 140, M.trang, `stroke="${giay ? M.son : '#e0a330'}" stroke-width="22"`) + so(0, 0, `0:0${giay}`, 104, giay ? M.son : M.muc))
        sau(mo(h, s))
        let o = toe(440, 744, (ta - 1.48) / 0.35, { n: 9, r: 26, d: 52, w: 13, mau: M.son })
        for (let i = 0; i < 3; i++) { const u = (ta - 1.75 - i * 0.14) / 0.5; if (u > 0 && u < 1) for (const q of [-1, 1]) o += `<g opacity="${r2(1 - u)}">${net(`M${f(810 + q * (66 + 90 * u))} ${f(262 - 26 * u)}q${q * 24} 40 0 80`, M.son, 13)}</g>` }
        // Khói ở chân người vừa chạy tới.
        for (let i = 0; i < 6; i++) { const u = (ta - 2.22 - i * 0.05) / 0.9; if (u > 0 && u < 1) o += cham(f(806 + (i - 2.5) * (30 + 50 * u)), f(916 - 40 * u - (i % 2) * 22), f(16 + 30 * S(u * PI)), M.trang, `opacity="${r2(1 - u)}" stroke="#c4bba6" stroke-width="4"`) }
        // Gói hàng.
        if (ta > 2.22) {
          const u = muot((ta - 3.35) / 0.4), bx = tron(700, 264, u), by = tron(916, 896, u) - 90 * S(u * PI)
          o += G(bx, by, -10 * S(u * PI), 1 + 0.08 * u, hop(-100, -44, 100, 52, 12, '#c48f56', `stroke="${GIAY}" stroke-width="8"`) + hop(-18, -44, 18, 52, 0, '#f2b632') + hop(-100, -44, 100, -16, 8, '#a8703c'))
          if (ta < 3.6) o += chot(sm.raSan(the.ship, the.ship.tay.T.c), sm)
          if (ta > 3.75) o += chot(m.raSan(p, p.tay.T.c), m) + chot(m.raSan(p, p.tay.P.c), m)
        }
        // Biến mất: chỉ còn vệt gió.
        const gio = (ta - 5.08) / 1.0
        if (gio > 0 && gio < 1) for (const [y, L, t] of [[640, 250, 0], [724, 330, 0.08], [806, 220, 0.03], [880, 170, 0.12]]) { const u = muot((gio - t) / 0.55); o += `<g opacity="${r2(1 - muot((gio - 0.55) / 0.45))}">${net(`M${f(690 + 230 * u)} ${y}h${f(L * (1 - 0.5 * u))}`, '#6d8fa8', 17)}</g>` }
        o += DO_CANH.bui(830, 920, (ta - 5.08) / 0.8, 2.4, 1, '#f3ead2')
        // Dấu hỏi.
        if (ta > 5.6) o += G(300, 492, 8 * S(ta * 4), 0.85 * nay((ta - 5.6) / 0.35), net('M-30-40C-30-86 36-86 36-44C36-14 2-16 2 14', M.son, 22) + cham(2, 52, 14, M.son))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 缓: con lười hái lá ================= */
  const LONG = '#9a8871', LONG_DAM = '#75644f', KEM = '#f1e2c2'
  const LA0 = [838, 476], MOM = [272, 566]
  /** Móng lười ở đâu lúc t: vươn đều một mạch, hái, rồi đưa lá về một phần ba quãng. */
  const mong = (t) => {
    const u = kep((t - 0.6) / 6.0)
    if (t < 6.85) return [tron(548, LA0[0] - 40, u), tron(568, LA0[1] + 4, u) + 26 * S(u * PI)]
    const v = kep((t - 7.4) / 2.0) / 3
    return [tron(LA0[0] - 40, MOM[0], v), tron(LA0[1] + 4, MOM[1], v)]
  }
  CANH.缓 = {
    lon: 2.85, dat: 988, D: 9.4,
    vai: { muc: { ai: 'muctinh', x: 706, them: ['mieng 0 cuoito 2.55 ha 3.4 cuoi 4.0 o 6.7 o 7.3 cuoi 9.4'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc
      p.gx = -0.8; p.gy = -0.9; p.nhinRot = -0.6
      const hao = khoang(ta, 0.6, 2.2, 0.2)
      p.dy -= 16 * Math.abs(S((ta - 0.6) * 5)) * hao; if (hao > 0.5) p.mat = 'sao'
      const ngap = khoang(ta, 2.6, 3.4, 0.25)
      p.q += -0.1 * ngap; if (ta > 2.65 && ta < 3.35) p.mat = 'chat'
      const ngu = Math.max(muot((ta - 4.0) / 0.7) * (1 - muot((ta - 6.75) / 0.2)), muot((ta - 8.1) / 0.8) * 0.8)
      p.rot += 17 * ngu; p.q += 0.1 * ngu + 0.035 * S(ta * 2.6) * ngu
      if ((ta > 4.15 && ta < 6.75) || ta > 8.5) { p.mat = 'ngu'; p.gx = 0; p.gy = 0; p.nhinRot = 0 }
      p.dy -= 26 * xung(ta, 6.75, 7.1); if (ta > 6.75 && ta < 7.6) p.mat = 'tron'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        const nham = Math.max(xung(ta, 1.9, 2.9), xung(ta, 4.7, 5.7)), cuoi = muot((ta - 6.7) / 0.9)
        const [cx, cy] = mong(ta), hai = ta >= 6.6
        let s = hop(-20, -20, 1044, 1044, 0, '#d9e8d2') + hop(-20, 988, 1044, 1044, 0, '#a9bd8c')
        // Cành, nhánh treo lá.
        s += net('M-30 132Q330 196 930 168', '#7d5a38', 58) + net('M-30 118Q330 182 920 156', '#94704a', 14) + net(`M862 172Q884 300 ${hai ? 866 : LA0[0] + 6} ${hai ? 384 : LA0[1] - 44}`, '#7d5a38', 16)
        for (const [a, b, g, k] of [[930, 170, -20, 0.8], [70, 130, 200, 0.7]]) s += G(a, b, g + 3 * S(ta), k, mien('M0 0C24-48 84-56 116-28C86 14 30 26 0 0Z', '#7fae6a'))
        // Hai chi sau móc cành.
        const chi = (d, w = 70) => net(d, GIAY, w + 14) + net(d, LONG, w)
        const mc = (a, b, g) => G(a, b, g, 1, [-20, 4, 28].map((k) => net(`M${k} 2q-6-42 24-40q20 4 14 30`, KEM, 13)).join(''))
        s += chi('M262 396Q214 300 226 170') + chi('M432 372Q500 290 506 184')
        s += mc(222, 176, -6) + mc(500, 188, 8)
        s += E(352, 414, 194, 128, LONG, VN) + E(366, 442, 118, 70, '#b3a189')
        sau(mo(h, s))
        let o = ''
        // Tay vươn: chậm, đều, không khựng.
        o += chi(`M462 420Q${f((462 + cx) / 2 + 26)} ${f(Math.max(430, cy) + 66)} ${f(cx)} ${f(cy)}`, 66)
        // Lá: còn trên nhánh, hoặc trong móng.
        const lx = hai ? cx + 40 : LA0[0], ly = hai ? cy - 4 : LA0[1]
        o += G(lx, ly, (hai ? 10 * rung(ta, 6.6, 12, 3) : 4 * S(ta * 1.3)), 1, mien('M0-52C58-40 76 24 12 74C-56 46-58-20 0-52Z', '#5fa34a', `stroke="${GIAY}" stroke-width="8"`) + net('M0-52Q10 6 12 70M5-8l30-16M8 20l-34-18', '#d6eec0', 8))
        o += G(cx, cy, 0, 1, cham(0, 0, 38, LONG, VN) + [-24, 0, 24].map((k) => net(`M${k * 0.6 + 14} ${k}q34-8 30 26`, KEM, 13)).join(''))
        o += toe(cx + 30, cy, (ta - 6.6) / 0.6, { n: 9, r: 70, d: 50, w: 13, mau: '#f2b632' })
        // Đầu lười, quay mặt ra.
        let d = cham(0, 0, 136, LONG, VN) + E(0, 14, 108, 92, KEM) + net('M-24-132q8-24 2-36M8-134q14-18 14-34', LONG_DAM, 13)
        for (const q of [-1, 1]) {
          d += `<g transform="rotate(${q * 24} ${q * 52} 4)">${E(q * 52, 4, 46, 30, LONG_DAM)}</g>`
          const X = q * 44, Y = -2
          d += cham(X, Y, 21, M.trang) + cham(X + 6, Y + 2, 12, M.muc) + cham(X + 2, Y - 4, 4, M.trang)
          const mi = Math.max(nham, 0.18)
          d += mien(`M${X - 23} ${f(Y - 23)}H${X + 23}V${f(Y - 23 + 46 * mi)}Q${X} ${f(Y - 23 + 46 * mi + 9)} ${X - 23} ${f(Y - 23 + 46 * mi)}Z`, LONG_DAM) + net(`M${X - 22} ${f(Y - 23 + 46 * mi)}q22 9 44 0`, '#3b2f24', 7)
        }
        d += E(0, 36, 28, 19, '#3b2f24') + cham(-9, 31, 5, '#7a6a5a') + net(`M${f(-32 - 14 * cuoi)} ${f(70 - 6 * cuoi)}Q0 ${f(84 + 30 * cuoi)} ${f(32 + 14 * cuoi)} ${f(70 - 6 * cuoi)}`, '#3b2f24', 10)
        if (cuoi > 0.3) d += [-1, 1].map((q) => E(q * 74, 52, 20, 11, '#e58a9f', `opacity="${r2(0.8 * cuoi)}"`)).join('')
        o += G(250, 530, -7 + 2.5 * S(ta * 0.9), 1, d)
        // Bong bóng mũi của mực.
        const bb = khoang(ta, 4.4, 6.75, 0.2)
        if (bb > 0.02) { const [a, b] = m.raSan(p, [10, -42]), r = 22 + 40 * (0.5 + 0.5 * S((ta - 4.4) * 2.6 - 1.2)); o += cham(f(a + r * 0.9), f(b + r * 0.25), f(r * bb), '#dcf1fb', `fill-opacity=".85" stroke="#6fa8c8" stroke-width="6"`) + cham(f(a + r * 0.6), f(b - r * 0.1), f(r * 0.18 * bb), M.trang) }
        { const [a, b] = m.raSan(p, [10, -42]); o += toe(a + 56, b + 10, (ta - 6.75) / 0.35, { n: 9, r: 30, d: 46, w: 10, mau: '#6fa8c8' }) }
        for (let i = 0; i < 3; i++) { const u = (ta * 0.6 + i / 3) % 1; if (ta > 4.5 && ta < 6.7) { const [a, b] = m.raSan(p, [34, -104]); o += `<g opacity="${r2(S(u * PI))}" transform="translate(${f(a + 90 * u)} ${f(b - 110 * u)}) scale(${r2(0.6 + 0.6 * u)})">${net('M-18-18H18L-18 18H18', '#5d6670', 11)}</g>` } }
        ve(mo(h, o))
      }
    },
  }
}
