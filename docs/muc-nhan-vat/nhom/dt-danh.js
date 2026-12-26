/* ĐỘNG TỪ · Đánh, chạm: 打 击 拍 按 压 抓 摸 摩 触 刺 杀 射 投 挡 弹   (giao-viec-11.md, V9) */
{
  const { goc, tayMem } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin } = DO_CANH.tien, { toe, duongDut, vetGio } = DO_CANH.dt
  const RAD = PI / 180, VANG = '#f2b632', GO = '#a8703c', GO_DAM = '#7d4f28', HONG_MA = '#ef7f93', LA_DAM = '#46703a', BONG_VOT = '#c9d84c'
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  /** Đặt một hình (vẽ quanh 0, 0) vào sân: chỗ, góc, cỡ, cỡ dọc. */
  const G = (x, y, g, k, s, ky = k) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  /** Mốc theo giờ, nhiều số một lúc: [[giây, số, số, …, kiểu?], …]. Kiểu của đoạn đi TỚI mốc ấy: 'v' lao vào nhanh dần, 'r' tới nơi chậm dần, 'd' đều; bỏ trống là mềm hai đầu. */
  const khoa = (t, L) => {
    const so = (q) => q.slice(1).filter((v) => typeof v === 'number'); if (t <= L[0][0]) return so(L[0]); let i = 0; while (i + 1 < L.length && t >= L[i + 1][0]) i++; if (i + 1 >= L.length) return so(L[i])
    const A = so(L[i]), B = so(L[i + 1]), k = L[i + 1].at(-1), u = (t - L[i][0]) / (L[i + 1][0] - L[i][0]), w = k === 'v' ? u * u : k === 'r' ? 1 - (1 - u) ** 2 : k === 'd' ? u : muot(u); return A.map((a, j) => tron(a, B[j], w))
  }
  /** Hai mắt cho đồ vật vẽ bằng chuỗi: tâm (x, y), cách giữa c, cỡ to. o: { mau, gx, gy, nham } */
  const mat2 = (h, x, y, c, to, { mau = M.muc, gx = 0, gy = 0, nham = 0 } = {}) => { const v = MAT[h], dac = h === 'cham' || h === 'tron'; return `<g style="--mat:${mau};--muc:${mau === M.trang ? M.muc : M.trang}" stroke-width="2.700" stroke-linecap="round" stroke-linejoin="round" ${dac ? `fill="${mau}" stroke="none"` : `fill="none" stroke="${mau}"`}>${[-1, 1].map((s) => `<g transform="translate(${f(x + s * c + gx)} ${f(y + gy)}) scale(${r2(to)} ${r2(to * (1 - 0.9 * nham))})">${typeof v === 'function' ? v(s) : v}</g>`).join('')}</g>` }
  /** Mực đưa mắt theo điểm (X, Y), k: mức. */
  const ngam = (vai, the, ten, X, Y, k = 1) => { const m = vai[ten].m, p = the[ten], [a, b] = m.raSan(p, [0, m.m.y]), d = Math.hypot(X - a, Y - b) || 1; p.gx = tron(p.gx, (X - a) / d, k); p.gy = tron(p.gy, (Y - b) / d, k) }
  /** Giấu cánh tay thường khi đã có tayMem thay. */
  const giau = (p, t = 'TP') => { for (const k of t) p.tay[k] = { c: [phia(k) * 14, -38], k: 0.1, dai: 1, nghi: false } }
  /** Món cầm tay nằm dưới bàn tay mực, quay theo the.tay[tay].vat (độ, 0 là dựng đứng). */
  const camTay = (tay, ve, them) => [{ ten: 'vat', lop: 'sau', thu: 0, tay, ve, dong() { return `rotate(${f(this.the?.tay[tay].vat ?? 0)})` }, ...them }]
  const noiVat = (vai, the, ten) => { for (const q of vai[ten].m.mon) if (q.ten === 'vat') q.the = the[ten] }
  /** Viền tròn trịa của bóng khi bị bẹp theo hướng g: w là bẹp bao nhiêu. */
  const bep = (g, w, s) => `<g transform="rotate(${f(g)}) scale(${r2(1 - w)} ${r2(1 + w * 0.6)}) rotate(${f(-g)})">${s}</g>`

  /* ================= 打: vợt và bóng ================= */
  /** Vợt tennis, cán ở (0, 0), mặt vợt ở trên, tâm mặt vợt cách tay 47 đơn vị. */
  const VOT = (() => { let l = ''; for (let i = -3; i <= 3; i++) { const h = Math.sqrt(1 - (i / 4) ** 2); l += `M${f(i * 4.6)} ${f(-47 - 22 * h)}V${f(-47 + 22 * h)}M${f(-18.4 * h)} ${f(-47 + i * 5.6)}H${f(18.4 * h)}` } return E(0, -47, 19.5, 24, '#f3ecd9') + vach(l, '#b9ad95', 1.1) + `<ellipse cx="0" cy="-47" rx="20" ry="24.500" fill="none" stroke="${M.cam}" stroke-width="4.600"/>` + vach('M-8.500-25.500L0-15L8.500-25.500', M.cam, 4) + vach('M0-17V-8', M.cam, 5) + hop(-3.4, -10, 3.4, 13, 2.6, M.cham) + vach('M-3-3L3-6M-3 3L3 0M-3 9L3 6', M.lam, 1.5) })()
  DO_THEM.vottennis = (k, tay = 'P') => camTay(tay, VOT)
  /** Bóng tennis tâm (0, 0), bán kính 56. mat: tên mắt. */
  const bongVot = (mat, xoay = 0, o) => `${cham(0, 0, 56, BONG_VOT, `stroke="${GIAY}" stroke-width="9" paint-order="stroke"`)}<g transform="rotate(${f(xoay)})">${vach('M-46-31C-22-27-22 27-46 31M46-31C22-27 22 27 46 31', M.trang, 7)}</g>` + mat2(mat, 0, 0, 17, 2.9, o)
  const CHAM1 = [682, 470], CHAM2 = [700, 420], T1 = 1.62, T2 = 3.55
  const bongDanh = (t) => {
    const cong = (A, B, u, h) => [tron(A[0], B[0], u), tron(A[1], B[1], u) - 4 * h * u * (1 - u)]
    if (t < T1) return [...cong([1110, 420], CHAM1, kep((t - 1.02) / (T1 - 1.02)), 60), 0, 'tron']
    if (t < T1 + 0.07) return [...CHAM1, 0.34, 'chat']; if (t < 2.75) return [...cong(CHAM1, [1110, 300], ((t - T1 - 0.07) / 1.06) ** 0.8, 150), 0, 'hoang']
    if (t < T2) return [...cong([1120, 250], CHAM2, kep((t - 3.02) / (T2 - 3.02)), 30), 0, 'gian']; if (t < T2 + 0.12) return [...CHAM2, 0.5, 'chat']
    if (t < 4.4) return [...cong(CHAM2, [1150, 40], ((t - T2 - 0.12) / 0.73) ** 0.8, 40), 0, 'xoay']
    // Rơi từ trên trời xuống, nảy ba cái, nằm choáng.
    const D = 836, [a, X, h] = t < 5.35 ? [0, 0, 0] : t < 5.8 ? [(t - 5.35) / 0.45, 0, 190] : t < 6.12 ? [(t - 5.8) / 0.32, 1, 90] : t < 6.32 ? [(t - 6.12) / 0.2, 2, 30] : [0, 3, 0]
    if (t < 5.35) { const u = kep((t - 4.85) / 0.5); return [930, tron(-80, D, u * u), 0, 'xoay'] } return [930 - 46 * (X + a) * (X < 3 ? 1 : 1), D - 4 * h * a * (1 - a), 0.24 * Math.max(0, 1 - Math.min(a, 1 - a) * 9) * (X < 3 ? 1 : 0), 'xoay']
  }
  Object.assign(CANH, {
    打: {
      lon: 5.2, dat: 892, D: 8.2, vai: { muc: { ai: 'muctinh', x: 344, them: ['vottennis P', 'mieng -35:1.15 0.95 ngang 1.62 ha 2 cuoi 3.05 rang 3.55 hato 4.1 cuoito 7.8 0'] } },
      dien: ['3.05 muc mat gian 0.5', '4.1 muc mat vui 0.95', '6.35 muc mat vui 1.5'],
      sua(the, ta, vai) {
        const p = the.muc; noiVat(vai, the, 'muc'); p.nhinRot = 0
        const [X, Y, g, r, q] = khoa(ta, [[0, 520, 742, 18, 0, 0], [0.9, 520, 742, 18, 0, 0], [1.4, 508, 556, -44, -9, 0.06], [T1, 612, 676, 20, 7, -0.03, 'v'], [T1 + 0.07, 616, 680, 24, 8, -0.03], [1.95, 610, 806, 96, 13, 0.03, 'r'], [2.6, 520, 742, 18, 0, 0], [2.95, 520, 742, 18, 0, 0], [3.4, 494, 520, -62, -15, 0.12], [T2, 628, 626, 20, 9, -0.07, 'v'], [T2 + 0.12, 634, 630, 26, 11, -0.07], [3.95, 616, 812, 108, 19, 0.05, 'r'], [4.6, 540, 640, 12, -2, 0], [7.4, 540, 640, 12, -2, 0], [7.9, 520, 742, 18, 0, 0]])
        p.rot += r; p.q += q; const vui = khoang(ta, 4.4, 5.3, 0.2), n = Math.abs(S((ta - 4.4) * 7)); p.dy -= 13 * n * vui + 13 * xung(ta, T2 - 0.12, T2 + 0.26)
        tayToi(vai, the, 'muc', 'P', [X, Y - 60 * n * vui], 1, { k: 0.8, dai: 48 }); p.tay.P.vat = g - p.rot
        p.tay.T = phaTay(p.tay.T, { c: [-46, -56], k: 1, dai: 54 }, Math.max(khoang(ta, 1.05, 1.75, 0.25), khoang(ta, 3.02, 3.8, 0.25), vui))
        const b = bongDanh(ta); ngam(vai, the, 'muc', b[0], Math.max(b[1], 40), khoang(ta, 0.95, 7.2, 0.3))
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => {
          const [X, Y, w, m] = bongDanh(ta); let d = ''; const k = muot((8.05 - ta) / 0.25)
          for (const [a, b] of [[T1 + 0.08, 2.75], [T2 + 0.13, 4.4]]) if (ta > a && ta < b) { const q = bongDanh(Math.max(a, ta - 0.26)), h = Math.hypot(X - q[0], Y - q[1]); if (h > 12) { const u = [(X - q[0]) / h, (Y - q[1]) / h]; for (const [e, l, dai] of [[-34, 14, 0.75], [0, 18, 1], [34, 14, 0.6]]) d += vach(`M${f(X - u[1] * e - u[0] * 66)} ${f(Y + u[0] * e - u[1] * 66)}L${f(X - u[1] * e - u[0] * (66 + h * dai))} ${f(Y + u[0] * e - u[1] * (66 + h * dai))}`, M.trang, l) } }
          if (ta > 4.9) d += E(X, 894, 54, 8, '#c9b893', `opacity="${r2(kep(1 - (836 - Y) / 260) * k)}"`)
          if (ta > 1.02 && Y < 1100) d += G(X, Y, 0, k, bep(w > 0.3 ? -16 : 90, w, bongVot(m, ta < 5 ? ta * 420 : X * 1.3, m === 'xoay' ? {} : { gx: 0 })))
          d += toe(...CHAM1, (ta - T1) / 0.32, { r: 82, d: 84, n: 10, w: 15 }) + toe(...CHAM2, (ta - T2) / 0.42, { r: 92, d: 140, n: 12, w: 19 }); sua1(g, d)
        }
      },
    },
  })

  /* ================= 拍: vỗ tay ================= */
  const VO = [1.15, 1.5, 1.85, 3.5, 3.85, 4.24]
  /** Hai bàn tay cách nhau bao xa: 1 là dang ra, 0 là chạm. */
  const dangTay = (t) => { let v = 1; for (const [i, a] of VO.entries()) { const manh = i === 5, vao = manh ? 0.15 : 0.12; if (t < a - 0.6 || t > a + 1.6) continue; const u = t < a ? kep((a - t) / vao) ** 0.8 : t < a + (manh ? 0.7 : 0.07) ? 0 : muot((t - a - (manh ? 0.7 : 0.07)) / 0.15); v = Math.min(v, u) } return v }
  Object.assign(CANH, {
    拍: {
      lon: 5.5, dat: 968, D: 7.4, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -35:1.2 1.05 cuoi 3.4 cuoito 7 0', 'maHong 3.5 7 #ef7f93'] } },
      dien: ['0.6 muc nhin len', '1.15 muc mat vui 1.2', '2.7 muc nhin ta', '3.45 muc mat vui 3.3'],
      sua(the, ta) { const p = the.muc, v = dangTay(ta); giau(p); p.nhinRot = 0; for (const [i, a] of VO.entries()) { p.q += (i === 5 ? 0.13 : 0.095) * xung(ta, a - 0.07, a + 0.2); p.dy -= (i === 5 ? 15 : 9) * xung(ta, a - 0.24, a) } p.rot += 2 * S(ta * 9) * khoang(ta, 4.95, 6.4, 0.3) },
      dung(x) {
        const A = tayMem(x, 'muc'), B = tayMem(x, 'muc'), g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => {
          const k = Math.min(1, hien), v = dangTay(ta), nghi = 1 - khoang(ta, 0.55, 6.6, 0.4), Y = x.vai.muc.m.raSan(the.muc, [0, -124])[1] - 62, dx = 96 + 74 * v
          for (const [t, s] of [[A, -1], [B, 1]]) { const X = tron(512 + s * dx, 512 + s * 208, nghi), y = tron(Y + 20 * v, 884, nghi), a = tron(-14 - 26 * v, 95, nghi), g0 = tron(-34, 40, nghi); t(the, [s * 19, -44], [X, y], { g0: s > 0 ? g0 : 180 - g0, g1: s > 0 ? 180 - a : a, w: [34, tron(36, 24, nghi)], la: 0, xoe: 1 - nghi, k, cong: tron(0.47, 0.42, nghi) }) }
          let d = ''; for (const [i, a] of VO.entries()) { const u = (ta - a) / (i === 5 ? 0.46 : 0.3), to = i === 5; for (const [g0, g1] of [[-155, -25], [40, 140]]) d += toe(512, 296, u, { r: to ? 122 : 116, d: g0 > 0 ? 40 : to ? 124 : 92, n: g0 > 0 ? 4 : 6, w: to ? 28 : 23, g0, g1 }) } sua1(g, d)
        }
      },
    },
  })

  /* ================= 按: ấn nút ================= */
  const AN = [1.35, 3.1, 4.45], NUT = [574, 676], DEN = [822, 676]
  const lunNut = (t) => AN.reduce((v, a, i) => Math.max(v, khoang(t, a - 0.09, a + [0.75, 0.5, 0.9][i], 0.09)), 0)
  Object.assign(CANH, {
    按: {
      lon: 5.1, dat: 900, D: 8, vai: { muc: { ai: 'muctinh', x: 226, them: ['mieng -35:1.15 1.45 cuoi 3.15 hau 4.5 cuoito 7.6 0'] } },
      dien: ['1.5 muc mat vui 1', '3.2 muc mat tron 0.9', '4.6 muc mat vui 2.6'],
      sua(the, ta, vai) { const p = the.muc, v = lunNut(ta); giau(p, 'P'); p.nhinRot = 0; p.rot += 5 * khoang(ta, 0.8, 5.4, 0.4) + 3 * v; p.q += 0.03 * v; ngam(vai, the, 'muc', ...(v > 0.3 || ta < 1.4 ? NUT : DEN), khoang(ta, 0.6, 5.4, 0.25)); const vui = khoang(ta, 5.7, 7.2, 0.2); p.dy -= 9 * Math.abs(S((ta - 5.7) * 5.5)) * vui },
      dung(x) {
        const s = x.el(x.sau, 'g'), nut = x.el(x.sau, 'g'), T = tayMem(x, 'muc'), tr = x.el(x.truoc, 'g'); let truoc = 0
        return (ta, the, { hien }) => {
          const k = Math.min(1, hien), v = lunNut(ta), H = tron(128, 36, v), sang = Math.max(khoang(ta, AN[0], AN[1], 0.06), khoang(ta, AN[2], 7.7, 0.06)), [X, Y] = NUT, [a, b] = DEN
          let tia = ''; for (let i = 0; i < 9; i++) { const q = (-200 + i * 27.5) * RAD, r = 116 + 5 * S(ta * 6 + i), l = i % 2 ? 22 : 36; tia += `M${f(C(q) * r)} ${f(-122 + S(q) * r)}L${f(C(q) * (r + l))} ${f(-122 + S(q) * (r + l))}` }
          const may = E(664, 902, 290, 9, '#c9b893') + hop(396, 692, 932, 900, 26, M.cham) + hop(396, 676, 932, 734, 26, M.lam) + hop(426, 806, 902, 818, 6, M.chamDam)
          const bong = vach(tia, VANG, 14 * sang) + mien(outline([[-34, -34, 0.6], [-46, -66], [-80, -100], [-84, -148], [-52, -196], [0, -210], [53, -195], [84, -147], [79, -100], [46, -66], [34, -34, 0.6]]), sang > 0.5 ? '#f8d35a' : '#dfe4dc', `stroke="${GIAY}" stroke-width="9" paint-order="stroke"`) + vach('M-54-142Q-48-172-24-182', M.trang, 9) + vach('M-22-40V-96L-9-80L0-98L10-80L22-96V-40', sang > 0.5 ? M.cam : '#9aa39f', 5) + hop(-38, -42, 38, 6, 8, '#8f9592') + vach('M-36-27H36M-36-12H36', '#6c7370', 5)
          sua1(s, G(664, 900, 0, k, `<g transform="translate(-664 -900)">${may}${G(a, b, 0, 1 + 0.06 * rung(ta, AN[0], 24, 7) + 0.06 * rung(ta, AN[2], 24, 7), bong)}</g>`))
          sua1(nut, G(664, 900, 0, k, `<g transform="translate(-664 -900)">${G(X, Y, 0, 1, E(0, 14, 164, 34, M.trang) + E(0, 8, 140, 25, '#a32c22') + mien(`M-132 6C-132 ${f(-H * 1.28)} 132 ${f(-H * 1.28)} 132 6C100 32-100 32-132 6Z`, M.son) + vach(`M-88 ${f(-H * 0.55)}Q-66 ${f(-H * 0.82)}-34 ${f(-H * 0.9)}`, '#e88f80', 10 * (1 - v * 0.6)) + mat2(v > 0.4 ? 'chat' : ta > 5.6 ? 'vui' : 'cham', 0, -H * 0.42 - 2, 40, 5 - 1.2 * v, { mau: M.trang, gy: v ? 0 : -3 }))}</g>`))
          const D = khoa(ta, [[0.3, 430, 790], [0.7, 560, 430], [1.05, NUT[0], 440], [1.2, NUT[0], 420], [AN[0], NUT[0], 660, 'v'], [AN[0] + 0.7, NUT[0], 660], [2.5, NUT[0], 440], [2.95, NUT[0], 420], [AN[1], NUT[0], 660, 'v'], [AN[1] + 0.45, NUT[0], 660], [4, NUT[0], 430], [4.28, NUT[0], 390], [AN[2], NUT[0], 660, 'v'], [AN[2] + 0.85, NUT[0], 660], [5.8, 520, 520], [7.4, 520, 520]]), cham1 = NUT[1] - H * 0.94 - 20, y = Math.min(D[1], cham1), len1 = khoang(ta, 0.35, 7.6, 0.4), vay = khoang(ta, 5.7, 7.3, 0.25) * 20 * S(ta * 9)
          T(the, [17, -42], [tron(420, D[0] + vay, len1), tron(850, y, len1)], { g0: tron(20, -62, len1), g1: tron(100, tron(90, -60, khoang(ta, 5.3, 8, 0.4)), len1), w: [31, 19], la: 0, k, cong: tron(0.4, 0.62, len1) })
          let d = ''; for (const q of AN) d += toe(X, Y - 34, (ta - q) / 0.26, { r: 146, d: 34, n: 6, w: 9, g0: 188, g1: 352 }); sua1(tr, d)
        }
      },
    },
  })

  /* ================= 压: chồng sách đè bẹp ================= */
  // Mỗi quyển: giờ chạm, nửa bề ngang, bề dày, lệch ngang, màu, màu đậm; mực bẹp tới mức nào sau quyển ấy.
  const SACH = [[1.25, 214, 74, -8, M.ngoc, '#2b655e', 0.14], [1.95, 194, 64, 16, M.lam, '#3f7097', 0.31], [2.55, 230, 78, -14, M.tia, '#6b3560', 0.49], [3.05, 188, 68, 10, M.luc, LA_DAM, 0.65], [3.7, 262, 134, -4, M.nghe, '#b57e1f', 0.86]], LONG_ROI = 5.75
  const bepNguoi = (t) => { let q = 0; for (const [a, , , , , , v] of SACH) q = tron(q, v, nay((t - a) / 0.26)); return q + 0.018 * xung(t, LONG_ROI, LONG_ROI + 0.5) }
  const quyenNam = (w, h, m, dam, mat = '') => hop(-w + 10, -h + 9, w - 8, -9, 5, M.trang) + vach([0.36, 0.64].map((u) => `M${-w + 34} ${f(-h * u)}H${w - 12}`).join(''), '#d9ccb0', 3.5) + mien(goc([[-w, -h, 16], [w, -h, 7], [w, -h + 13, 5], [-w + 30, -h + 13, 8], [-w + 30, -13, 8], [w, -13, 5], [w, 0, 7], [-w, 0, 16]]), m, vienGiay(8)) + hop(-w + 7, -h + 24, -w + 17, -24, 4, dam) + mat
  Object.assign(CANH, {
    压: {
      lon: 5.7, dat: 892, D: 8.8, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -35:1.15 1.25 hau 1.95 rang 3.7 0'] } },
      dien: ['0.8 muc nhin len', '1.25 muc mat tron 0.45', '1.7 muc nhin ta', '1.95 muc mat hoang 0.6', '2.55 muc mat chat 1.15', '3.7 muc mat xx 0.6', '4.3 muc nhin ta', '5.2 muc nhin len', '5.75 muc mat hoang 0.5', '6.3 muc nhin ta', '6.35 muc mat lo 1.1'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, q = bepNguoi(ta); p.nhinRot = 0; p.q += q; const run = khoang(ta, 1.95, 3.7, 0.1); p.dx += 0.9 * S(ta * 70) * run
        // Người bẹp mà mắt vẫn tròn: bù lại cỡ mắt.
        const ky = Math.max(0.05, 1 - p.q), kx = 1 + 0.8 * p.q; [-1, 1].forEach((s, i) => m.mat[i].parentNode.setAttribute('transform', `translate(${f(s * m.m.x + 0.3)} ${f(tron(-52, -44, q))}) scale(${r2(m.m.to / kx)} ${r2(m.m.to / ky)})`))
        if (q > 0.5) p.gy *= 0.2; for (const a of [4.45, 4.75, 5.05, 6.6, 7.1, 7.35, 7.95]) p.nham = Math.max(p.nham, xung(ta, a, a + 0.17)); if (p.nham > 0.85) p.nham = 0.85
        // Hai tay đỡ sách, rồi văng ra hai bên khi bẹp hẳn.
        const do1 = khoang(ta, 0.95, 3.7, 0.25), xep = len(ta, 3.68, 0.12); for (const t of ['T', 'P']) { const s = phia(t); p.tay[t] = phaTay(phaTay(p.tay[t], { c: [s * tron(34, 40, q), -119 + 5 * q], k: 1.1, dai: 98 }, do1), { c: [s * 36, -14], k: 0.2, dai: 20, nghi: false }, xep) }
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), m = x.vai.muc.m; return (ta, the, { hien }) => {
          const p = the.muc, dinh = 892 - 124 * m.s * (1 - bepNguoi(ta)) + tron(14, 3, len(ta, 3.6, 0.2)); let y = dinh, d = '', tay = muot((8.6 - ta) / 0.3)
          SACH.forEach(([a, w, h, lech, mau, dam], i) => {
            const u = kep((ta - a + 0.42) / 0.42); if (u <= 0) return; const roi = (1 - u * u) * 760, nghieng = (i % 2 ? -1 : 1) * (7 * (1 - u) + 2.6 * rung(ta, a, 18, 5)) + 0.7 * S(ta * 9 + i) * khoang(ta, 1.3, 3.7, 0.2)
            const mat = i === 4 ? mat2(ta < a ? 'cham' : ta < 5.9 ? 'vui' : ta < 6.7 ? 'cham' : 'ngu', 28, -h / 2, 42, 4.6, { nham: xung(ta, 7.6, 7.76) }) : ''; d += G(512 + lech * 1.6 + 1.4 * S(ta * 31 + i) * khoang(ta, 2, 3.7, 0.2), y - roi, nghieng, tay, quyenNam(w, h, mau, dam, i === 4 ? hop(-70, -h + 27, 126, -27, 12, M.kem) + mat : '')); y -= h * u + 1
            d += DO_CANH.bui(512 - w, 884, (ta - a) / (i === 4 ? 0.7 : 0), i === 4 ? 1.7 : 0, -1) + DO_CANH.bui(512 + w, 884, (ta - a) / (i === 4 ? 0.7 : 0), i === 4 ? 1.7 : 0, 1)
            if (i === 4) d += toe(512, dinh, (ta - a) / 0.36, { r: 250, d: 70, n: 4, g0: 172, g1: 200, w: 15 }) + toe(512, dinh, (ta - a) / 0.36, { r: 250, d: 70, n: 4, g0: -20, g1: 8, w: 15 })
          })
          // Một sợi lông vũ lững lờ đậu lên: vẫn lún thêm chút nữa.
          const v = kep((ta - 4.35) / (LONG_ROI - 4.35)); if (v > 0) d += G(520 + 120 * S(v * 8.5) * (1 - v), tron(-40, y - 10, v), 26 * C(v * 8.5) * (1 - v * 0.7), tay * 1.15, mien('M-40 6C-26-16 14-20 46-4C20 14-18 18-40 6Z', M.trang) + vach('M-54 11Q-10 2 34-3', '#cfc0a4', 3.6)); sua1(g, d)
        }
      },
    },
  })

  /* ================= 触: chạm khẽ vào cây xấu hổ ================= */
  /** Một lá kép: gốc (x, y), dài L, quay g độ, n đôi lá con. cup(i): đôi thứ i (0 là ngoài chót) đã cụp tới đâu. ru: cả cành rủ xuống bao nhiêu độ. */
  const laXauHo = (x, y, L, g, n, cup, ru, t, sang = 1) => {
    let d = vach(`M0 0Q${f(L * 0.5)} ${f(-L * 0.07)} ${L} 0`, '#8a5a3c', 8); for (let i = 0; i < n; i++) { const u = 0.99 - (i / n) * 0.76, X = L * u, Y = -4 * L * 0.035 * u * (1 - u) * 1, c = cup(i), dai = 68 * (0.74 + 0.36 * S(((i + 1.2) / (n + 0.6)) * PI)); for (const s of [-1, 1]) d += `<g transform="translate(${f(X)} ${f(Y)}) scale(1 ${sang * s}) rotate(${f(tron(72, 13, c) + 2 * S(t * 2 + i))}) scale(${r2(1 - 0.06 * c)} ${r2(tron(1, 0.62, c))})">${mien(`M0 0C${f(dai * 0.2)}-15 ${f(dai * 0.8)}-15 ${f(dai)} 0C${f(dai * 0.8)} 15 ${f(dai * 0.2)} 15 0 0Z`, c > 0.5 ? '#7da567' : M.luc)}${vach(`M7 0H${f(dai * 0.74)}`, c > 0.5 ? M.luc : LA_DAM, 2.6)}</g>` } return G(x, y, g + ru, 1, d)
  }
  const CHAM_LA = [1.5, 4.1], LA = [[226, 520, 292, -8, 7], [226, 706, 292, 0, 7]], dauLa = (i, t, them = 0) => { const [x, y, L, g] = LA[i], a = (g + them) * RAD; return [x + C(a) * L, y + S(a) * L] }
  const CONG_HOA = Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * 2 * PI; return [C(a), S(a), i % 2] })
  Object.assign(CANH, {
    触: {
      lon: 5, dat: 896, D: 8.8, vai: { muc: { ai: 'muctinh', x: 788, them: ['mieng -35:1.1 1 ngang 1.62 hau 2.9 cuoi 4 ngang 4.2 hau 5.6 cuoito 8.4 0', 'maHong 5.7 8.4 #ef7f93'] } },
      dien: ['1.6 muc mat tron 1.2', '4.2 muc mat tron 1.1', '5.7 muc mat vui 1.7'],
      sua(the, ta, vai) { const p = the.muc; giau(p, 'T'); p.nhinRot = 0; const k = khoang(ta, 0.7, 5.6, 0.4); p.rot -= 5 * Math.max(khoang(ta, 0.9, 1.75, 0.45), khoang(ta, 3.5, 4.35, 0.45)); p.rot += 3 * Math.max(khoang(ta, 1.7, 3.3, 0.3), khoang(ta, 4.3, 5.6, 0.3)); const i = ta < 3.1 ? 0 : 1, u = khoang(ta, CHAM_LA[i], CHAM_LA[i] + 1.7, 0.3), [X, Y] = dauLa(i, ta); ngam(vai, the, 'muc', X - 260 * len(ta, CHAM_LA[i] + 0.1, 1.2), Y, k); p.q -= 0.03 * u },
      dung(x) {
        const s = x.el(x.sau, 'g'), T = tayMem(x, 'muc'), tr = x.el(x.truoc, 'g'); return (ta, the, { hien }) => {
          const k = Math.min(1, hien), cup = (j, n) => (i) => (j < 0 ? 0 : nay((ta - CHAM_LA[j] - 0.12 - i * (j ? 0.13 : 0.19)) / 0.3)), ru = (j) => 17 * nay((ta - CHAM_LA[j] - (j ? 1.2 : 1.75)) / 0.55) * 1 + 1.2 * rung(ta, CHAM_LA[j], 12, 4)
          const the1 = khoang(ta, 5.35, 7.35, 0.25), he = len(ta, 7.1, 0.2); let hoa = ''; for (const [a, b, l] of CONG_HOA) hoa += `M0 0L${f(a * (l ? 76 : 66))} ${f(b * (l ? 76 : 66))}`
          const cay = vach(`M226 806C220 700 234 600 224 470C220 400 226 350 228 300`, '#8a5a3c', 14) + laXauHo(224, 614, 126, 200, 3, () => 0, 0, ta, 0.9) + laXauHo(...LA[1], cup(1), ru(1), ta) + laXauHo(...LA[0], cup(0), ru(0), ta)
            + G(228, 250, 4 * S(ta * 1.8) - 7 * the1, 1.16 - 0.08 * the1, vach(hoa, M.hong, 6) + CONG_HOA.map(([a, b, l]) => cham(f(a * (l ? 78 : 68)), f(b * (l ? 78 : 68)), 6.5, M.hongNhat)).join('') + cham(0, 0, 54, M.hong) + mo(the1, E(-27, 13, 12, 8, M.son) + E(27, 13, 12, 8, M.son)) + (ta > 7.1 ? mat2('nhayT', 0, -3, 17, 3) : mat2(the1 > 0.4 ? 'chat' : ta > 1.6 && ta < 3 ? 'tron' : 'cham', 0, -3, 17, 3, { gx: 5 * khoang(ta, 0.8, 5, 0.3) })))
            + E(226, 898, 96, 8, '#c9b893') + mien(goc([[142, 796, 8], [310, 796, 8], [288, 896, 14], [164, 896, 14]]), M.cam) + hop(130, 778, 322, 820, 9, '#b9592a')
          sua1(s, G(226, 896, 0, k, `<g transform="translate(-226 -896)">${cay}</g>`))
          const A = dauLa(0), B = dauLa(1), D = khoa(ta, [[0.35, 640, 640], [0.95, A[0] + 78, A[1] - 26], [CHAM_LA[0], A[0] + 12, A[1]], [CHAM_LA[0] + 0.12, A[0] + 10, A[1]], [2, A[0] + 96, A[1] - 34], [3, 620, 600], [3.55, B[0] + 78, B[1] - 26], [CHAM_LA[1], B[0] + 12, B[1]], [CHAM_LA[1] + 0.12, B[0] + 10, B[1]], [4.6, B[0] + 104, B[1] - 34], [5.6, 652, 560]]), z = khoang(ta, 0.3, 8.5, 0.4)
          T(the, [-15, -58], [tron(640, D[0], z), tron(840, D[1], z)], { g0: tron(150, 190, z), g1: tron(85, tron(174, 250, khoang(ta, 5.2, 9, 0.4)), z), w: [30, 13], la: 0, k, cong: tron(0.4, 0.5, z) })
          let d = ''; for (const [j, a] of CHAM_LA.entries()) for (const tre of [0, 0.22]) { const u = (ta - a - tre) / 0.85, P = [A, B][j]; if (u > 0 && u < 1) d += `<circle cx="${f(P[0])}" cy="${f(P[1])}" r="${f(16 + 62 * u)}" fill="none" stroke="${M.trang}" stroke-width="${f(10 * (1 - u))}"/>` } sua1(tr, d)
        }
      },
    },
  })

  /* ================= 击: đấm bao cát ================= */
  const MOC_BAO = [712, -70], DAMS = [[1.2, 'P'], [1.46, 'T'], [1.72, 'P'], [1.98, 'T'], [2.92, 'P'], [4.92, 'P']], NE = [3.62, 4.5]
  /** Góc bao cát (độ, dương là văng sang phải). */
  const gocBao = (t) => { let g = 0; for (const [a] of DAMS.slice(0, 4)) if (t > a && t < 2.92) g += 7 * Math.exp(-(t - a) * 5) * S((t - a) * 11); if (t < 2.92) return g
    if (t < 4.92) return khoa(t, [[2.92, 0], [3.3, 47, 'r'], [3.7, 0, 'v'], [4.08, -36, 'r'], [4.5, 0, 'v'], [4.78, 10, 'r'], [4.92, 4]])[0]; return khoa(t, [[4.92, 4], [5.34, 52, 'r'], [5.95, 6, 'v'], [6.1, 3]])[0] + 1.6 * rung(t, 6, 10, 2.4) }
  const lomBao = (t) => { let v = 0; for (const [i, [a]] of DAMS.entries()) { const to = i > 3 ? 92 : 46; if (t > a && t < a + 0.5) v = Math.max(v, to * Math.exp(-Math.max(0, t - a - (i > 3 ? 0.1 : 0.03)) * 13)) } return v }
  Object.assign(CANH, {
    击: {
      lon: 5.2, dat: 900, D: 8.4, vai: { muc: { ai: 'muctinh', x: 318, them: ['gangdo T', 'gangdo P', 'mieng -35:1.15 0.9 rang 2.92 hato 3.5 hau 4.55 rang 4.92 hato 5.5 cuoito 8 0'] } },
      dien: ['0.8 muc mat gian 2.6', '3.5 muc mat tron 0.9', '4.5 muc mat gian 1', '5.6 muc mat vui 2'],
      sua(the, ta, vai) {
        const p = the.muc; DO_CANH.theoTay(vai, the, 'muc'); p.nhinRot = 0; p.gx = 0.9 * khoang(ta, 0.6, 6.4, 0.25); const san1 = khoang(ta, 0.7, 5.5, 0.25), n = Math.abs(S(ta * 8)) * khoang(ta, 0.7, 1.15, 0.1)
        p.dy -= 5 * n; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s > 0 ? 46 : -36, -48 - 3 * n], k: 1.1, dai: 52, nghi: false }, san1)
        const ne = khoang(ta, NE[0], NE[1], 0.16); p.q += 0.47 * ne; p.gy -= 0.8 * ne
        // Lấy đà cho hai cú to: ngả ra sau, tay kéo về.
        for (const a of [2.92, 4.92]) { const da = khoang(ta, a - (a < 3 ? 0.62 : 0.3), a - 0.05, 0.2); p.rot -= 13 * da; p.q += 0.08 * da; p.tay.P = phaTay(p.tay.P, { c: [38, -30], k: 1.5, dai: 58, nghi: false }, da) }
        for (const [i, [a, t]] of DAMS.entries()) { const to = i > 3, k = kep((ta - a + 0.075) / 0.075) ** 2 * (1 - muot((ta - a - (to ? 0.2 : 0.05)) / (to ? 0.3 : 0.12))); if (k <= 0) continue; p.rot += (to ? 13 : 5) * k; p.dx += (to ? 8 : 3) * k; tayToi(vai, the, 'muc', t, [MOC_BAO[0] - 208 + lomBao(ta), 560 + (i % 2) * 34 - (to ? 14 : 0)], k, { k: 0.25, dai: 30 }) }
        // Bao quay về lần cuối thì giơ găng đỡ lại, tay kia giơ cao.
        const do1 = khoang(ta, 5.62, 7.9, 0.2); tayToi(vai, the, 'muc', 'P', [MOC_BAO[0] - 210 + 30 * kep(gocBao(ta) / 6), 590], do1, { k: 0.4 }); const vui = khoang(ta, 6.05, 7.8, 0.2), h = Math.abs(S((ta - 6.05) * 6)); p.tay.T = phaTay(p.tay.T, { c: [-46, -92 - 7 * h], k: 1, dai: 60, nghi: false }, vui); p.dy -= 7 * h * vui
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => {
          const k = kep(hien), a = gocBao(ta), l = lomBao(ta), v = 1 - muot(k), L = [], R = []; for (let y = 372; y <= 716; y += 43) { const e = Math.sqrt(Math.max(0, 1 - Math.abs((y - 544) / 184) ** 5)), d = l * Math.exp(-(((y - 636) / 78) ** 2)); L.unshift([-104 * e + d, y, 1]); R.push([104 * e + d * 0.62, y, 1]) }
          const mat = l > 24 ? 'chat' : ta > 5.1 ? 'xoay' : ta > 2.98 && ta < 4.5 ? 'hoang' : 'cham'
          const day = vach('M0 0V330', '#7b838a', 9) + vach('M0 336L-62 392M0 336L62 392M0 336V384', '#7b838a', 8) + cham(0, 336, 12, '#5e6773'), bao = mien(outline([...R, ...L]), M.lam, vienGiay(12)) + vach(`M${f(L.at(-2)[0] + 8)} ${L.at(-2)[1] + 10}Q0 ${L.at(-2)[1] + 32} ${f(R[1][0] - 8)} ${R[1][1] + 10}M${f(L[1][0] + 8)} ${L[1][1] - 6}Q0 ${L[1][1] + 16} ${f(R.at(-2)[0] - 8)} ${R.at(-2)[1] - 6}`, '#3f7097', 9)
          sua1(s, `<g transform="translate(${MOC_BAO[0]} ${f(MOC_BAO[1] - 760 * v)}) rotate(${f(-a)})">${day}${bao}${mat2(mat, 8 + l * 0.5, 520, 32, 4.3, { mau: M.trang, gx: -8 * khoang(ta, 0.4, 1.2, 0.2) })}</g>`)
          let d = ''; for (const [i, [b]] of DAMS.entries()) { const to = i > 3, X = MOC_BAO[0] - 104 + (to ? 60 : 24), Y = 566 + (i % 2) * 34 - (to ? 14 : 0); d += toe(X, Y, (ta - b) / (to ? 0.44 : 0.22), to ? { r: 96, d: 170, n: 12, w: 24 } : { r: 74, d: 62, n: 7, w: 13 }) }
          sua1(g, d + vetGio(150, 430, 620, 170, ta, 0.9 * khoang(ta, 3.72, 4.05, 0.08), { huong: -1, n: 4 }) + vetGio(160, 430, 600, 170, ta, 0.9 * khoang(ta, 4.15, 4.5, 0.08), { huong: 1, n: 4 }))
        }
      },
    },
  })

  /* ================= 抓: tóm cá ================= */
  const TOM = [1.55, 3.1, 4.95], CHAU = 784
  /** Con cá theo giờ: [X, Y giữa thân, góc]. Nó phóng từ chậu lên, tuột khỏi tay, rơi lại vào chậu. */
  const bayCa = (t) => {
    const A = [TOM[0], 640, 400], B = [TOM[1], 648, 380], C1 = [TOM[2], 668, 420]
    if (t < 1) return [CHAU, 900, 60]; if (t < A[0]) return khoa(t, [[1, CHAU, 860, 62], [...A, 8, 'r']]); if (t < A[0] + 0.28) return [A[1] + 5 * S(t * 60), A[2] + 14 * (t - A[0]), 8 + 9 * S(t * 42)]
    if (t < 2.5) return khoa(t, [[A[0] + 0.28, A[1], A[2], 8], [2.06, 716, 168, -40, 'r'], [2.5, CHAU, 880, -96, 'v']])
    if (t < 2.62) return [CHAU, 900, 60]; if (t < B[0]) return khoa(t, [[2.62, CHAU, 860, 62], [...B, 4, 'r']]); if (t < B[0] + 0.4) return [B[1] + 6 * S(t * 64), B[2] - 20 * (t - B[0]), 4 + 13 * S(t * 40)]
    if (t < 4.2) return khoa(t, [[B[0] + 0.4, B[1], B[2] - 8, 6], [3.74, 700, 150, 180, 'r'], [4.2, CHAU, 880, 268, 'v']])
    if (t < 4.45) return [CHAU, 900, 60]; if (t < C1[0]) return khoa(t, [[4.45, CHAU, 860, 62], [...C1, 0, 'r']]); const m = 1 - 0.55 * len(t, 6.3, 0.6); return [C1[1] + 7 * S(t * 31) * m, C1[2] + 6 * S(t * 23) * m, 13 * S(t * 27) * m * (0.6 + 0.4 * S(t * 3))]
  }
  /** Cá vẫy đuôi: đuôi lệch a đơn vị. */
  const cuCa = (v, a) => DO_CANH.cuDong(v, { them: [{ p: [28, -50], f: (X, Y) => { const w = muot((X - 14) / 36), g = 1 - 0.16 * Math.abs(a / 17) * w; return [28 + (X - 28) * g, Y + a * 0.55 * w * ((X - 28) / 38)] } }] })
  /** Vòng tua quấn quanh bụng cá, vẽ đè lên cá. k: quấn tới đâu, n: số vòng. */
  const vongTua = (k, n) => { if (k < 0.05) return ''; let a = '', b = ''; const w = 38; for (let i = 0; i < n; i++) { const X = -26 + i * 46, d = `M${X - 6} 104Q${X - 22} 10 ${X + 14} ${f(tron(96, -104, Math.min(1, k)))}`; a += vach(d, GIAY, w + 15); b += vach(d, M.muc, w) } return a + b }
  Object.assign(CANH, {
    抓: {
      lon: 5.2, dat: 896, D: 8.8, vai: { muc: { ai: 'muctinh', x: 268, them: ['mieng -35:1.15 1.2 ha 1.85 hau 2.6 ha 3.5 hau 4.3 rang 5.4 cuoito 8.4 0'] }, ca: { ai: 'conca', x: CHAU, y: 900, lon: 0.5, rieng: 1 } },
      dien: ['1.85 muc mat tron 0.7', '3.5 muc mat hoang 0.65', '4.2 muc mat gian 1.05', '5.5 muc mat vui 2.8', '1.55 ca mat hoang 0.3', '3.1 ca mat hoang 0.45', '1.9 ca mat vui 0.7', '3.55 ca mat vui 0.8', '4.95 ca mat hoang 1.6', '6.6 ca mat chat 2'],
      sua(the, ta, vai) {
        const p = the.muc, c = the.ca, m = vai.ca.m, [X, Y, g] = bayCa(ta); giau(p, 'P'); p.nhinRot = 0; ngam(vai, the, 'muc', X, Math.min(Y, 760), khoang(ta, 0.6, 5.6, 0.25))
        c.hien = Y < 899 ? 1 - muot((ta - 8.35) / 0.25) : 0; c.nhinRot = 0; c.dat = 0; c.xoay = g; m.x = X; m.y = Y - m.tam * m.s; cuCa(vai.ca, S(ta * 26) * 15 * (ta > 1 ? 1 : 0))
        for (const [i, t] of TOM.entries()) { p.rot += 7 * khoang(ta, t - 0.16, t + (i < 2 ? 0.32 : 0.6), 0.14) - 6 * khoang(ta, t - 0.5, t - 0.14, 0.18); p.dy -= (i ? 15 : 9) * xung(ta, t - 0.2, t + 0.3) }
        p.tay.T = phaTay(p.tay.T, { c: [-44, -92], k: 0.8, dai: 60 }, khoang(ta, TOM[1] - 0.15, TOM[1] + 0.45, 0.12)); p.tay.T = phaTay(p.tay.T, { c: [-45, -90 - 5 * S(ta * 11)], k: 1, dai: 58, nghi: false }, khoang(ta, 5.6, 8.2, 0.3)); p.dx += 1.2 * S(ta * 31) * khoang(ta, TOM[2], 6.6, 0.1)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), T = tayMem(x, 'muc'), g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => {
          const k = kep(hien), [X, Y, goc1] = bayCa(ta), song = 4 * S(ta * 3); sua1(s, G(CHAU, 900, 0, k, E(0, -150, 172, 34, '#2b655e') + E(0, -144, 158, 26, '#6db4dc') + vach(`M-86 ${f(-146 + song * 0.5)}q22-9 44 0M20 ${f(-138 - song * 0.5)}q24-9 48 0`, '#c4e4f2', 5)))
          // Tay: vươn tới đúng lúc cá bay ngang, quấn lấy, cá tuột thì tay còn khum không.
          const giuCa = [0.33, 0.45, 9], om = TOM.map((t, i) => khoang(ta, t - 0.05, t + giuCa[i], 0.07)), i = ta < 2.6 ? 0 : ta < 4.2 ? 1 : 2, t0 = TOM[i], giu = i === 2 ? len(ta, t0 - 0.24, 0.2) : khoang(ta, t0 - 0.28, t0 + 0.75, 0.2), P = i === 2 && ta > t0 ? [X, Y] : [[640, 400], [648, 380], [668, 420]][i], z = giu * (1 - len(ta, 8.35, 0.35))
          T(the, [17, -44], [tron(450, P[0] - 24, z), tron(800, P[1] + 40, z)], { g0: tron(30, 20, z), g1: tron(80, -84, z), w: [30, tron(20, 23, z)], la: 4 * (1 - z), k, cong: tron(0.42, 0.5, z), r: 58, vong: i < 2 && ta > t0 + giuCa[i] ? -150 * z : 0 })
          let d = ''; const o = Math.max(...om) * (1 - len(ta, 8.35, 0.2)); if (o > 0.05 && ta < 8.6) d += G(X, Y, goc1, 0.86, vongTua(o, i === 2 ? 2 : 1))
          d += G(CHAU, 900, 0, k, mien('M-172-150C-172-110 172-110 172-150L142-14Q140 0 124 0H-124Q-140 0-142-14Z', M.ngoc, vienGiay(10)) + vach('M-158-86C-150-62 150-62 158-86', '#2b655e', 9)) + E(CHAU, 902, 130, 6, '#c9b893', `opacity="${r2(k)}"`)
          // Nước bắn: lúc phóng ra, lúc rơi vào, và lúc tuột tay.
          for (const [a, bx, by, n] of [[1.02, CHAU, 752, 7], [2.44, CHAU, 752, 9], [2.64, CHAU, 752, 7], [4.14, CHAU, 752, 10], [4.47, CHAU, 752, 7], [1.84, 640, 380, 6], [3.52, 648, 360, 8], [5.0, 668, 410, 8]]) { const u = (ta - a) / 0.6; if (u <= 0 || u >= 1) continue; for (let j = 0; j < n; j++) { const v = (j / (n - 1) - 0.5) * 2; d += cham(f(bx + v * (60 + 90 * u)), f(by - (150 - 60 * v * v) * u * (1 - u) * 3.4 + 90 * u * u), f((11 - 3 * (j % 3)) * (1 - u * 0.6)), '#5b9fd0') } }
          sua1(g, d + toe(668, 420, (ta - TOM[2]) / 0.34, { r: 150, d: 78, n: 10, w: 16 }))
        }
      },
    },
  })

  /* ================= 摸: vuốt mèo ================= */
  const XAM = '#6d6764', XAM_DAM = '#57524f', VUOT = [[1.25, 3.3], [4.15, 6.35]]
  /** Tay đang ở đâu trên lưng mèo: 0 ở đỉnh đầu, 1 ở chót đuôi; và tay nhấc khỏi lưng bao nhiêu 0…1. */
  const tayVuot = (t) => { const [a, b] = VUOT; if (t < a[0]) return [0, 1 - muot((t - a[0] + 0.4) / 0.4)]; if (t < a[1]) return [muot((t - a[0]) / (a[1] - a[0])) * 0.5 + 0.5 * kep((t - a[0]) / (a[1] - a[0])), 0]; if (t < b[0]) { const u = muot((t - a[1]) / (b[0] - a[1])); return [1 - u, S(u * PI)] } if (t < b[1]) return [muot((t - b[0]) / (b[1] - b[0])) * 0.4 + 0.6 * kep((t - b[0]) / (b[1] - b[0])), 0]; return [1, muot((t - b[1]) / 0.5)] }
  const lungMeo = (X, xh, h) => (X < 520 ? 640 : X < 600 ? tron(640, 664, muot((X - 520) / 80)) : X < 800 ? 664 : tron(664, 690, muot((X - 800) / 90))) - 62 * h * Math.exp(-(((X - xh) / 92) ** 2))
  Object.assign(CANH, {
    摸: {
      lon: 5.2, dat: 896, D: 8.2, vai: { muc: { ai: 'muctinh', x: 196, them: ['mieng -35:1.15 1.3 cuoi 7.8 0', 'maHong 2 7.8 #ef7f93'] } },
      dien: ['3.5 muc mat vui 0.8', '6.5 muc mat vui 1.2'],
      sua(the, ta, vai) { const p = the.muc, [u] = tayVuot(ta), k = khoang(ta, 0.6, 7.2, 0.35); giau(p, 'P'); p.nhinRot = 0; p.rot += (2 + 5 * u) * khoang(ta, 0.8, 6.6, 0.35); ngam(vai, the, 'muc', 440 + 430 * u, 600, k * 0.9) },
      dung(x) {
        const s = x.el(x.sau, 'g'), T = tayMem(x, 'muc'), g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => {
          const k = kep(hien), [u, nhac] = tayVuot(ta), X = tron(452, 936, u), cham1 = 1 - nhac, lung = khoang(X, 470, 930, 60) * cham1, xh = kep(X, 500, 850), duoi1 = muot((X - 800) / 90) * cham1 * (ta > 1 ? 1 : 0)
          const D = (q) => lungMeo(q, xh, lung), day = [470, 510, 556, 602, 648, 694, 740, 786, 832, 872].map((q) => [q, D(q), 1]), than = outline([...day, [904, 736, 1], [902, 812, 0.8], [906, 880, 0.6], [900, 896, 0.6], [848, 896, 0.6], [842, 850, 0.7], [812, 812, 0.8], [700, 800 - 26 * lung, 1], [596, 808, 0.8], [586, 850, 0.6], [584, 896, 0.6], [528, 896, 0.6], [522, 850, 0.7], [486, 780, 1], [462, 700, 1]])
          // Đuôi: dựng đứng lên, tay vuốt tới thì run run.
          const w = S(ta * 2.2) * 16 * (1 - duoi1), r1 = duoi1 * 5 * S(ta * 46), dT = tron(560, 470, duoi1), duoi2 = vach(`M880 716C${f(948 + w * 0.3)} 708 ${f(930 + w)} ${f(tron(640, 610, duoi1))} ${f(934 + w * 1.4 + r1)} ${f(dT)}`, XAM, 34) + cham(f(934 + w * 1.4 + r1), f(dT), 17, M.trang)
          const lim = Math.max(...VUOT.map(([a, b]) => khoang(ta, a + 0.1, b + 0.55, 0.15))), eo = X < 520 ? cham1 : 0, dau = G(446, 612 + 8 * eo, -5 * lim + 4 * S(ta * 1.5) * lim, 2.75, `<g transform="translate(0 72)">${mien(outline([[0, -92], [12, -94], [tron(26, 31, eo), tron(-114, -108, eo), 0.3], [34, -91], [39, -72], [33, -55], [16, -45], [0, -43], [-16, -45], [-34, -55], [-40, -72], [-35, -91], [tron(-27, -32, eo), tron(-114, -108, eo), 0.3], [-12, -94]]), XAM, vienGiay(4))}${eo > 0.5 ? '' : mien('M17-95L26-107L30-92ZM-17-95L-27-107L-31-92Z', M.hongNhat)}${mien(outline([[0, -66], [9, -65], [16, -58], [10, -50], [0, -51], [-10, -50], [-16, -58], [-9, -65]]), M.trang)}${mien('M-5-65.500H5.500L0-59.500Z', M.hongNhat)}${vach('M23-61L42-65M23-56L42-55M-23-61L-43-65M-23-56L-43-55', M.trang, 2)}${mat2(lim > 0.4 || ta > 6.3 ? 'ngu' : 'cham', 0, -73, 15, 1.75, { mau: M.trang, gx: -3, nham: lim > 0.4 ? 0 : xung(ta, 3.9, 4.05) })}</g>`)
          const meo = duoi2 + hop(618, 760, 664, 896, 16, XAM_DAM) + hop(764, 760, 812, 896, 16, XAM_DAM) + mien(than, XAM) + vach([[600, 42], [664, 50], [728, 50], [792, 42]].map(([q, l]) => `M${q} ${f(D(q) + 8)}Q${q + 7} ${f(D(q) + l * 0.6)} ${q + 1} ${f(D(q) + l)}`).join(''), XAM_DAM, 11) + E(556, 886, 31, 13, M.trang) + E(874, 886, 31, 13, M.trang) + dau
          sua1(s, E(690, 900, 250, 9, '#c9b893', `opacity="${r2(k)}"`) + G(690, 896, 0, k, `<g transform="translate(-690 -896)">${meo}</g>`))
          // Bàn tay nằm xuôi theo lưng.
          const dinh = X < 520 ? tron(546, D(520) - 8, muot((X - 452) / 68)) : X < 880 ? D(X) : tron(D(880), dT - 6, muot((X - 880) / 56)), z = khoang(ta, 0.55, 7.7, 0.4), xong = len(ta, 6.55, 0.6), P = [tron(X - 10, 480, xong), tron(dinh - 17 - 90 * nhac, 430, xong)]
          T(the, [16, -54], [tron(384, P[0], z), tron(850, P[1], z)], { g0: tron(30, -52, z), g1: tron(95, tron(tron(26, 12, u), -70, xong) - 30 * nhac * (1 - xong), z), w: [30, 21], la: 6, k, cong: tron(0.42, 0.5, z) })
          // Hai trái tim nhỏ bay lên khi mèo rên.
          let d = ''; for (const [i, a] of [6.2, 6.75].entries()) { const v = (ta - a) / 1.3; if (v > 0 && v < 1) d += G(400 - i * 60 + 12 * S(v * 7), 470 - 120 * v, -10 + 8 * S(v * 6), nay(kep(v / 0.25)) * (1 - muot((v - 0.75) / 0.25)) * (i ? 4.6 : 6), mien('M0 5.400C-8.200-.600-6.500-6.200-3-6C-1.200-5.900 0-4.400 0-3.500C0-4.400 1.200-5.900 3-6C6.500-6.200 8.200-.600 0 5.400Z', M.hong)) }
          sua1(g, d + toe(452, 548, (ta - VUOT[0][0]) / 0.3, { r: 60, d: 26, n: 5, w: 8, g0: 200, g1: 340 }))
        }
      },
    },
  })

  /* ================= 摩: xoa tay cho ấm ================= */
  const HOI = Array.from({ length: 6 }, (_, i) => ({ x: (i - 2.5) * 40, o: (i * 0.618) % 1, v: 1.25 + 0.12 * (i % 3) })), TUYET = Array.from({ length: 16 }, (_, i) => ({ x: ((i * 0.618034) % 1) * 1000 + 12, o: (i * 0.38197) % 1, r: 7 + (i % 3) * 3 }))
  /** Hơi ấm: mấy sợi cong bay lên từ (x, y). */
  const hoiAm = (x, y, t, k, rong = 1, cao = 210) => (k < 0.02 ? '' : HOI.map((h, i) => { const u = (t / h.v + h.o) % 1, X = x + h.x * rong, Y = y - cao * u, a = S(kep(u * 1.15) * PI) * k; return a < 0.05 ? '' : `<path d="M${f(X)} ${f(Y)}q${i % 2 ? 20 : -20}-22 0-44t0-44" fill="none" stroke="${i % 2 ? '#f0b46a' : M.trang}" stroke-width="${f(13 * a)}" stroke-linecap="round"/>` }).join(''))
  Object.assign(CANH, {
    摩: {
      lon: 6.1, dat: 948, D: 8.4, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -36:1.1 0.5 luon 1.9 hau 4.6 cuoi 8 0', 'maHong 4.75 8 #ef7f93'] } },
      dien: ['0.4 muc mat lo 0.9', '1.3 muc mat chat 1.2', '2.5 muc nhin xuong', '4.45 muc nhin ta', '4.75 muc mat vui 3'],
      sua(the, ta) { const p = the.muc; giau(p); p.nhinRot = 0; const lanh = khoang(ta, 0.3, 2.6, 0.2), xoa = khoang(ta, 1.15, 4.3, 0.2); p.dx += 1.1 * S(ta * 62) * lanh; p.q += 0.05 * lanh + 0.012 * S(ta * 23) * xoa; p.rot += 2.4 * S(ta * 2.4) * khoang(ta, 4.8, 7.9, 0.4) },
      dung(x) {
        const s = x.el(x.sau, 'g'), A = tayMem(x, 'muc', 1), B = tayMem(x, 'muc', 1), g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => {
          const k = kep(hien), n = S(ta * 24) * khoang(ta, 1.15, 4.35, 0.12), ma = khoang(ta, 4.45, 7.85, 0.35), chap = khoang(ta, 0.75, 7.9, 0.35), lay = xung(ta, 4.4, 4.85)
          for (const [T, v] of [[A, -1], [B, 1]]) { const X = tron(tron(512 + v * 232, 512 + v * 25, chap), 512 + v * 158, ma) + v * 30 * lay, Y = tron(tron(886, 812 + v * 30 * n, chap), 694 + 3 * S(ta * 5), ma), g1 = tron(tron(80, -84, chap), -112, ma), g0 = tron(tron(20, 62, chap), 24, ma); T(the, [v * 25, -34], [X, Y], { g0: v > 0 ? g0 : 180 - g0, g1: v > 0 ? g1 : 180 - g1, w: [29, 27], la: 5, k, cong: tron(tron(0.4, 0.86, chap), 0.62, ma) }) }
          const am = khoang(ta, 1.9, 7.8, 0.5), t1 = 1 - 0.75 * len(ta, 3, 1.5); let d = ''; for (const q of TUYET) { const u = (ta / 4.4 + q.o) % 1; d += cham(f(q.x + 26 * S(ta * 1.3 + q.o * 9)), f(-20 + 960 * u), f(q.r * k * kep((1 - u) * 8)), M.trang, `opacity="${r2(0.9 * t1)}"`) } sua1(s, d)
          let h = ''; for (const a of [0.45, 1.25]) { const u = (ta - a) / 0.75; if (u > 0 && u < 1) h += cham(f(512 + 90 + 90 * u), f(748 - 20 * u), f(12 + 26 * u), M.trang, `opacity="${r2(0.8 * (1 - u))}"`) }
          const xoa = am * (1 - ma), ap = am * ma; sua1(g, h + hoiAm(512 - 215, 800, ta, xoa, 0.5, 200) + hoiAm(512 + 215, 800, ta + 0.3, xoa, 0.5, 200) + hoiAm(512 - 236, 690, ta, ap, 0.42, 200) + hoiAm(512 + 236, 690, ta + 0.4, ap, 0.42, 200))
        }
      },
    },
  })

  /* ================= 刺: gai hoa hồng ================= */
  const DAM_GAI = [1.6, 5.15], GAI = [[640, 596, -1, 1.25], [640, 742, -1, 1.1], [668, 520, 1, 0.9], [664, 668, 1, 1]], muiGai = (i) => [GAI[i][0] - 72 * GAI[i][3] - 8, GAI[i][1] - 16 * GAI[i][3]]
  const veGai = (x, y, s, k, m) => G(x, y, 0, k, `<g transform="scale(${s} 1)">${mien('M-6-32C18-26 44-20 72-16C44-4 20 14-6 26Z', m, `stroke="${m}" stroke-width="5" stroke-linejoin="round"`)}</g>`)
  Object.assign(CANH, {
    刺: {
      lon: 5.2, dat: 900, D: 9, vai: { muc: { ai: 'muctinh', x: 236, them: ['mieng -35:1.2 0.7 cuoi 1.6 hato 2.7 khoc 3.3 hau 4.5 ngang 5.15 hato 6.2 khoc 8.6 0', 'nuocmat 2.6 4.4 long 13 -50', 'nuocmat 6.2 8.5 long 13 -50'] } },
      dien: ['0.6 muc mat tim 0.8', '1.6 muc mat hoang 0.22', '1.82 muc mat chat 0.9', '2.75 muc mat buon 1.6', '5.15 muc mat hoang 0.2', '5.35 muc mat chat 0.9', '6.25 muc mat buon 2.4'],
      sua(the, ta) { const p = the.muc; giau(p, 'P'); p.nhinRot = 0; for (const a of DAM_GAI) { p.rot += 6 * khoang(ta, a - 0.6, a + 0.12, 0.35) - 11 * khoang(ta, a + 0.12, a + 1.1, 0.1); p.dy -= 30 * xung(ta, a + 0.12, a + 0.52); p.dx -= 4 * khoang(ta, a + 0.12, a + 1.5, 0.12); p.tay.T = phaTay(p.tay.T, { c: [-46, -78], k: 1, dai: 56 }, khoang(ta, a + 0.12, a + 1, 0.1)) } const xem = khoang(ta, 3.9, 5.25, 0.25); p.gx = tron(p.gx, tron(0.7, 0.9, xem), khoang(ta, 0.5, 8.5, 0.25)); p.gy = tron(p.gy, tron(-0.3, 0.4, xem), khoang(ta, 0.5, 8.5, 0.25)) },
      dung(x) {
        const s = x.el(x.sau, 'g'), T = tayMem(x, 'muc'), g = x.el(x.truoc, 'g'), nh = [nhapDo(DAM_GAI[0], 4.35), nhapDo(DAM_GAI[1], 7.95)]; return (ta, the, { hien }) => {
          const k = kep(hien), lac = 2.6 * rung(ta, DAM_GAI[0] + 0.1, 11, 3) + 2.6 * rung(ta, DAM_GAI[1] + 0.1, 11, 3) + 0.5 * S(ta * 1.7), la = (X, Y, g1, L) => G(X, Y, g1, L / 100, mien('M0 0C18-40 70-42 104-6C74 30 26 30 0 0Z', M.luc) + vach('M10-3Q46-10 80-6', LA_DAM, 5))
          const hoang1 = DAM_GAI.some((a) => ta > a + 0.1 && ta < a + 1.5), gai = GAI.map(([a, b, v, co], i) => veGai(a, b, v, co, LA_DAM) + (i < 2 ? mo(nh[i](ta), veGai(a, b, v, co * (1 + 0.1 * nh[i](ta)), M.son)) : '')).join('')
          const hoa = la(664, 706, -28, 128) + la(644, 836, 208, 96) + gai + vach('M654 900C648 760 660 560 654 360', M.luc, 30) + G(654, 258, 0, 1, mien('M-70 76C-40 112 40 112 70 76L92 118L40 104L0 134L-40 104L-92 118Z', M.luc) + mien(outline([[0, -138, 0.7], [58, -134], [122, -74], [118, 14], [66, 82], [0, 98], [-66, 82], [-118, 14], [-122, -74], [-58, -134]]), M.hong, vienGiay(12)) + vach('M-62-78C-46-128 48-126 58-76C60-34-28-34-30-72', '#b84a68', 11) + vach('M-104-46C-80 14 74 20 106-46', '#b84a68', 11) + mat2(hoang1 ? 'tron' : ta > 3.2 ? 'do' : 'cham', 0, 42, 30, 4.3, { mau: M.trang, gx: -6 }))
          sua1(s, E(654, 902, 88, 8, '#c9b893', `opacity="${r2(k)}"`) + G(654, 900, lac, k, `<g transform="translate(-654 -900)">${hoa}</g>`))
          const a = muiGai(0), b = muiGai(1), [X, Y, g1] = khoa(ta, [[0.35, 400, 840, 85], [0.85, 452, 610, 20], [DAM_GAI[0] - 0.12, a[0] - 34, a[1] - 4, 4], [DAM_GAI[0], a[0] - 12, a[1], 0, 'v'], [DAM_GAI[0] + 0.12, a[0] - 12, a[1], 0], [DAM_GAI[0] + 0.3, 418, 380, -80, 'r'], [2.8, 410, 470, -84], [4.1, 410, 470, -84], [4.55, 440, 700, 40], [DAM_GAI[1] - 0.14, b[0] - 40, b[1] + 6, -6], [DAM_GAI[1], b[0] - 12, b[1], 0, 'v'], [DAM_GAI[1] + 0.12, b[0] - 12, b[1], 0], [DAM_GAI[1] + 0.3, 422, 380, -80, 'r'], [6.4, 410, 470, -84], [8.3, 410, 470, -84], [8.8, 400, 840, 85]])
          const dau = DAM_GAI.map((q) => nay((ta - q - 0.32) / 0.3)), X1 = X + 7 * S(ta * 55) * (khoang(ta, 1.75, 2.8, 0.1) + khoang(ta, 5.3, 6.3, 0.1)), r = g1 * RAD
          T(the, [17, -44], [X1, Y], { g0: tron(20, -10, khoang(ta, 0.4, 8.5, 0.4)), g1, w: [29, 17], la: 0, k, cong: 0.5 })
          // Cục u phập phồng ở đầu tua.
          let d = ''; const phap = 1 + 0.14 * Math.max(0, S(ta * 8)), U = (i, lx, ly, co) => { const z = dau[i] * (1 - len(ta, 8.35, 0.25)); return z < 0.02 ? '' : G(X1 + C(r) * lx - S(r) * ly, Y + S(r) * lx + C(r) * ly, g1 + 90, z * co * phap, cham(0, 0, 21, HONG_MA, vienGiay(6)) + vach('M-9-7Q-5-13 3-13', M.trang, 5)) }
          d += U(0, 17, 0, 1) + U(1, -10, 18, 0.8) + toe(...a, (ta - DAM_GAI[0]) / 0.3, { r: 34, d: 50, n: 7, w: 11 }) + toe(...b, (ta - DAM_GAI[1]) / 0.3, { r: 34, d: 50, n: 7, w: 11 }); sua1(g, d)
        }
      },
    },
  })
}
