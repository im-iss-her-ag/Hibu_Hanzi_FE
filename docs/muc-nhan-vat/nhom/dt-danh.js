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
            if (i === 4) d += DO_CANH.bui(512 - w, 884, (ta - a) / 0.7, 1.7, -1) + DO_CANH.bui(512 + w, 884, (ta - a) / 0.7, 1.7, 1)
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
  const MOC_BAO = [668, -70], DAMS = [[1.2, 'P'], [1.46, 'T'], [1.72, 'P'], [1.98, 'T'], [2.92, 'P'], [4.92, 'P']], NE = [3.62, 4.5]
  /** Góc bao cát (độ, dương là văng sang phải). */
  const gocBao = (t) => { let g = 0; for (const [a] of DAMS.slice(0, 4)) if (t > a && t < 2.92) g += 7 * Math.exp(-(t - a) * 5) * S((t - a) * 11); if (t < 2.92) return g
    if (t < 4.92) return khoa(t, [[2.92, 0], [3.3, 16, 'r'], [3.7, 0, 'v'], [4.08, -30, 'r'], [4.5, 0, 'v'], [4.78, 7, 'r'], [4.92, 4]])[0]; return khoa(t, [[4.92, 4], [5.34, 17, 'r'], [5.95, 5, 'v'], [6.1, 3]])[0] + 1.6 * rung(t, 6, 10, 2.4) }
  const lomBao = (t) => { let v = 0; for (const [i, [a]] of DAMS.entries()) { const to = i > 3 ? 120 : 80; if (t > a && t < a + 0.6) v = Math.max(v, to * Math.exp(-Math.max(0, t - a - (i > 3 ? 0.14 : 0.08)) * 9)) } return v }
  Object.assign(CANH, {
    击: {
      lon: 5.2, dat: 900, D: 8.4, vai: { muc: { ai: 'muctinh', x: 276, them: ['gangdo T', 'gangdo P', 'mieng -35:1.15 0.9 rang 2.92 hato 3.5 hau 4.55 rang 4.92 hato 5.5 cuoito 8 0'] } },
      dien: ['0.8 muc mat gian 2.6', '3.5 muc mat tron 0.9', '4.5 muc mat gian 1', '5.6 muc mat vui 2'],
      sua(the, ta, vai) {
        const p = the.muc; DO_CANH.theoTay(vai, the, 'muc'); p.nhinRot = 0; p.gx = 0.9 * khoang(ta, 0.6, 6.4, 0.25); const san1 = khoang(ta, 0.7, 5.5, 0.25), n = Math.abs(S(ta * 8)) * khoang(ta, 0.7, 1.15, 0.1)
        p.dy -= 5 * n; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s > 0 ? 46 : -36, -41 - 3 * n], k: 1.1, dai: 52, nghi: false }, san1)
        const ne = khoang(ta, NE[0], NE[1], 0.16); p.q += 0.47 * ne; p.gy -= 0.8 * ne; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 25 + 3, -38], k: 1.2, dai: 42, nghi: false }, ne)
        // Lấy đà cho hai cú to: ngả ra sau, tay kéo về.
        for (const a of [2.92, 4.92]) { const da = khoang(ta, a - (a < 3 ? 0.62 : 0.3), a - 0.05, 0.2); p.rot -= 13 * da; p.dx += 9 * da; p.q += 0.08 * da; p.tay.T = phaTay(p.tay.T, { c: [-27, -36], k: 1.1, dai: 46, nghi: false }, da); p.tay.P = phaTay(p.tay.P, { c: [38, -30], k: 1.5, dai: 58, nghi: false }, da) }
        for (const [i, [a, t]] of DAMS.entries()) { const to = i > 3, k = kep((ta - a + 0.075) / 0.075) ** 2 * (1 - muot((ta - a - (to ? 0.2 : 0.05)) / (to ? 0.3 : 0.12))); if (k <= 0) continue; p.rot += (to ? 13 : 5) * k; p.dx += (to ? 8 : 3) * k; tayToi(vai, the, 'muc', t, [MOC_BAO[0] - 208 + lomBao(ta), 560 + (i % 2) * 34 - (to ? 14 : 0)], k, { k: 0.25, dai: 30 }) }
        // Bao quay về lần cuối thì giơ găng đỡ lại, tay kia giơ cao.
        const do1 = khoang(ta, 5.62, 7.9, 0.2); tayToi(vai, the, 'muc', 'P', [MOC_BAO[0] - 210 + 30 * kep(gocBao(ta) / 6), 590], do1, { k: 0.4 }); const vui = khoang(ta, 6.05, 7.8, 0.2), h = Math.abs(S((ta - 6.05) * 6)); p.tay.T = phaTay(p.tay.T, { c: [-37, -96 - 7 * h], k: 1, dai: 60, nghi: false }, vui); p.dy -= 7 * h * vui
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => {
          const k = kep(hien), a = gocBao(ta), l = lomBao(ta), v = 1 - muot(k), L = [], R = []; for (let y = 372; y <= 716; y += 43) { const e = Math.sqrt(Math.max(0, 1 - Math.abs((y - 544) / 184) ** 5)), d = l * Math.exp(-(((y - 636) / 64) ** 2)); L.unshift([-104 * e + d, y, 1]); R.push([104 * e + d * 0.62, y, 1]) }
          const mat = l > 24 ? 'chat' : ta > 5.1 ? 'xoay' : ta > 2.98 && ta < 4.5 ? 'hoang' : 'cham'
          const day = vach('M0 0V330', '#7b838a', 9) + vach('M0 336L-62 392M0 336L62 392M0 336V384', '#7b838a', 8) + cham(0, 336, 12, '#5e6773'), bao = mien(outline([...R, ...L]), M.lam, vienGiay(12)) + (l > 16 ? vach(`M${f(-104 + l * 0.55)} 586Q${f(-104 + l * 1.12)} 636 ${f(-104 + l * 0.55)} 690M${f(-86 + l * 1.3)} 604l22 -8M${f(-82 + l * 1.3)} 668l22 8`, '#2f5f85', 11) : '') + vach(`M${f(L.at(-2)[0] + 8)} ${L.at(-2)[1] + 10}Q0 ${L.at(-2)[1] + 32} ${f(R[1][0] - 8)} ${R[1][1] + 10}M${f(L[1][0] + 8)} ${L[1][1] - 6}Q0 ${L[1][1] + 16} ${f(R.at(-2)[0] - 8)} ${R.at(-2)[1] - 6}`, '#3f7097', 9)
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
    if (t < 2.5) return khoa(t, [[A[0] + 0.28, A[1], A[2], 8], [2.06, 716, 196, -40, 'r'], [2.5, CHAU, 880, -96, 'v']])
    if (t < 2.62) return [CHAU, 900, 60]; if (t < B[0]) return khoa(t, [[2.62, CHAU, 860, 62], [...B, 4, 'r']]); if (t < B[0] + 0.4) return [B[1] + 6 * S(t * 64), B[2] - 20 * (t - B[0]), 4 + 13 * S(t * 40)]
    if (t < 4.2) return khoa(t, [[B[0] + 0.4, B[1], B[2] - 8, 6], [3.74, 700, 186, 180, 'r'], [4.2, CHAU, 880, 268, 'v']])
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
      lon: 5.2, dat: 896, D: 8.2, vai: { muc: { ai: 'muctinh', x: 212, the: { T: 'ep' }, them: ['mieng -35:1.15 1.3 cuoi 7.8 0', 'maHong 2 7.8 #ef7f93'] } },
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

  /* ================= 摩: xoa hai chót tua cho ấm ================= */
  const TUYET = Array.from({ length: 26 }, (_, i) => ({ x: ((i * 0.618034) % 1) * 1000 + 12, o: (i * i * 0.137 + i * 0.31) % 1, r: 10 + (i % 3) * 4 }))
  /** Hơi ấm bốc từ đúng chỗ xoa (x, y), rẽ sang hai bên mặt rồi bay lên. */
  const hoiAm24 = (x, y, t, k) => (k < 0.03 ? '' : Array.from({ length: 6 }, (_, i) => { const s = i % 2 ? 1 : -1, u = (t * 0.85 + i / 6 + (i % 2) * 0.09) % 1, X = x + s * (205 + 80 * u ** 0.75), Y = y - 330 * u, a = S(kep(u * 1.1) * PI) * k; return a < 0.06 ? '' : vach(`M${f(X)} ${f(Y)}q${s * 26}-18 ${s * 6}-44t${s * 10}-46`, i % 3 ? '#ee9a45' : M.trang, f(19 * a)) }).join(''))
  Object.assign(CANH, {
    摩: {
      lon: 6.1, dat: 948, D: 8.4, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -36:1.1 0.5 luon 1.9 hau 4.6 cuoi 8 0', 'maHong 4.75 8 #ef7f93'] } },
      dien: ['0.3 muc mat lo 0.9', '1.2 muc mat chat 1', '2.25 muc nhin xuong', '4.45 muc nhin ta', '4.75 muc mat vui 3'],
      sua(the, ta) { const p = the.muc; giau(p); p.nhinRot = 0; const run = khoang(ta, 0.15, 1.5, 0.2) + 0.45 * khoang(ta, 1.5, 2.6, 0.2), xoa = khoang(ta, 1.35, 4.35, 0.15); p.dx += 2.6 * S(ta * 58) * run; p.q += 0.06 * run + 0.014 * S(ta * 23) * xoa; p.rot += 2.4 * S(ta * 2.4) * khoang(ta, 4.8, 7.9, 0.4) },
      dung(x) {
        const nen = x.el(x.sau, 'g'), m = x.vai.muc.m, A = tayMem(x, 'muc', 1), B = tayMem(x, 'muc', 1), am = el(null, 'g'), vaiDen = el(null, 'g'); m.gCam.after(am)
        const g = x.el(x.truoc, 'g'), KX = 512, KY = 870; m.gCam.parentNode.append(vaiDen)
        return (ta, the, { hien }) => {
          const k = kep(hien), p = the.muc, xoa = khoang(ta, 1.35, 4.35, 0.14), n = S(ta * 23) * xoa, ma = khoang(ta, 4.4, 7.85, 0.4), chap = khoang(ta, 1.05, 7.9, 0.4)
          // Quầng ấm nằm giữa thân và hai chót tua: tua đen nổi trên nền sáng ấm.
          const [a0, b0, c0, d0, X0, Y0] = m.maTran(p), z = a0 * d0 - b0 * c0, ngc = `matrix(${[d0 / z, -b0 / z, -c0 / z, a0 / z, (c0 * Y0 - d0 * X0) / z, (b0 * X0 - a0 * Y0) / z].map((v) => v.toFixed(5)).join(' ')})`; am.setAttribute('transform', ngc); vaiDen.setAttribute('transform', ngc); let vd = ''
          const q = xoa * (0.85 + 0.15 * len(ta, 1.6, 2)), nong = q > 0.03 ? E(KX, KY, f(122 * q * (1 + 0.05 * n)), f(54 * q), '#e58a2e') + E(KX, KY, f(88 * q), f(37 * q * (1 + 0.07 * n)), '#ffc35c') : ''; if (am.cu !== nong) am.innerHTML = am.cu = nong
          // Hai chót tua về trước bụng, dưới miệng, úp vào nhau, trượt ngược chiều; rồi áp lên hai má.
          for (const [T, v] of [[A, -1], [B, 1]]) {
            // Nghỉ → hai chót chụm lên trên, áp vào nhau, một lên một xuống → vòng ra hai bên rồi ôm vào má.
            const xa = [KX + v * 232, 886], giua = [KX + v * 29, 862 + v * 26 * n], maY = [KX + v * 122, 738 + 3 * S(ta * 5 + v)], lay = 40 * xung(ta, 4.35, 4.85), doi = (a, b, c) => tron(tron(a, b, chap), c, ma), goc2 = (g) => (v > 0 ? g : 180 - g)
            const X = tron(tron(xa[0], giua[0], chap), maY[0] + v * lay, ma), Y = doi(xa[1], giua[1], maY[1])
            T(the, [v * 22, doi(-28, -28, -19)], [X, Y], { g0: goc2(doi(20, 25, 25)), g1: goc2(doi(80, 205, 205)), w: [30, 25], la: 3, k, cong: doi(0.4, 0.95, 1.1) }); const [Vx, Vy] = m.raSan(p, [v * 21, doi(-28, -28, -19)]); vd += cham(f(Vx - v * 8), f(Vy), f(38 * kep(k * 1.6)), M.muc)
          }
          sua1(vaiDen, vd)
          // Trời lạnh: nền xanh xám, đất phủ tuyết, bông tuyết viền xanh cho rõ.
          const t1 = 1 - 0.3 * len(ta, 4, 2); let d = hop(-60, -60, 1084, 1090, 0, '#b4cbdb') + mien('M-60 926Q180 896 420 922T1084 904V1090H-60Z', '#eef3f4') + vach('M80 978h80M760 968h96M300 1000h54', '#c3d6e2', 9)
          for (const u0 of TUYET) { const u = (ta / 3.6 + u0.o) % 1; d += cham(f(u0.x + 28 * S(ta * 1.3 + u0.o * 9)), f(-20 + 960 * u), f(u0.r * kep((1 - u) * 8)), M.trang, `opacity="${r2(t1)}" stroke="#6f97b5" stroke-width="3"`) }
          if (nen.cu !== d) nen.innerHTML = nen.cu = d; nen.setAttribute('opacity', r2(k))
          let h = ''
          // Run lập cập: thở ra hơi trắng, hai bên người có vạch rung.
          for (const a of [0.4, 1.0]) { const u = (ta - a) / 0.75; if (u > 0 && u < 1) h += cham(f(KX + 130 + 120 * u), f(744 - 40 * u), f(16 + 28 * u), M.trang, `opacity="${r2(0.9 * (1 - u))}"`) }
          const lanh = khoang(ta, 0.2, 1.3, 0.15); if (lanh > 0.05) { const l = Math.floor(ta * 14) % 2 ? 10 : 0; h += vach([-1, 1].map((s) => `M${KX + s * (236 + l)} 560q${s * 28} 26 0 54M${KX + s * (262 - l)} 650q${s * 28} 26 0 54`).join(''), M.muc, f(12 * lanh)) }
          // Vạch chuyển động theo chiều trượt.
          if (xoa > 0.1) { const c = C(ta * 23); for (const s of [-1, 1]) { const manh = kep(0.5 + s * c * 0.8), Y0 = 848 - s * c * 26; h += vach(`M${KX + s * 80} ${f(Y0 - 24 - 20 * manh)}v${f(48 + 40 * manh)}M${KX + s * 104} ${f(Y0 - 8 - 12 * manh)}v${f(16 + 24 * manh)}`, M.trang, f(11 * xoa)) + vach(`M${KX + s * 232} ${f(806 + s * c * 30)}v${f(58)}M${KX + s * 262} ${f(826 + s * c * 30)}v34`, M.muc, f(11 * xoa)) } }
          const ap = khoang(ta, 4.9, 7.8, 0.4)
          sua1(g, h + hoiAm24(KX, 836, ta, khoang(ta, 1.7, 4.5, 0.5)) + [-1, 1].map((s) => Array.from({ length: 2 }, (_, i) => { const u = (ta * 0.75 + i / 2 + (s > 0 ? 0.23 : 0)) % 1, a = S(u * PI) * ap; return a < 0.06 ? '' : vach(`M${f(KX + s * (214 + i * 34 + 24 * u))} ${f(700 - 210 * u)}q${s * 24}-22 0-44t0-44`, '#ee9a45', f(17 * a)) }).join('')).join(''))
        }
      },
    },
  })

  /* ================= 刺: gai hoa hồng ================= */
  const DAM_GAI = [1.6, 5.15], GAI = [[640, 596, -1, 1.25], [640, 742, -1, 1.1], [668, 520, 1, 0.9], [664, 668, 1, 1]], muiGai = (i) => [GAI[i][0] - 72 * GAI[i][3] - 8, GAI[i][1] - 16 * GAI[i][3]]
  const veGai = (x, y, s, k, m) => G(x, y, 0, k, `<g transform="scale(${s} 1)">${mien('M-6-32C18-26 44-20 72-16C44-4 20 14-6 26Z', m, `stroke="${m}" stroke-width="5" stroke-linejoin="round"`)}</g>`)
  Object.assign(CANH, {
    刺: {
      lon: 5.2, dat: 900, D: 9, vai: { muc: { ai: 'muctinh', x: 256, them: ['mieng -35:1.2 0.7 cuoi 1.6 hato 2.7 khoc 3.3 hau 4.5 ngang 5.15 hato 6.2 khoc 8.6 0', 'nuocmat 2.6 4.4 long 13 -50', 'nuocmat 6.2 8.5 long 13 -50'] } },
      dien: ['0.6 muc mat tim 0.8', '1.6 muc mat hoang 0.22', '1.82 muc mat chat 0.9', '2.75 muc mat buon 1.6', '5.15 muc mat hoang 0.2', '5.35 muc mat chat 0.9', '6.25 muc mat buon 2.4'],
      sua(the, ta) { const p = the.muc; giau(p, 'P'); p.nhinRot = 0; for (const a of DAM_GAI) { p.rot += 6 * khoang(ta, a - 0.6, a + 0.12, 0.35) - 5 * khoang(ta, a + 0.12, a + 1.1, 0.1); p.dy -= 26 * xung(ta, a + 0.12, a + 0.52); p.tay.T = phaTay(p.tay.T, { c: [-38, -84], k: 1, dai: 56 }, khoang(ta, a + 0.12, a + 1, 0.1)) } const xem = khoang(ta, 3.9, 5.25, 0.25); p.gx = tron(p.gx, tron(0.7, 0.9, xem), khoang(ta, 0.5, 8.5, 0.25)); p.gy = tron(p.gy, tron(-0.3, 0.4, xem), khoang(ta, 0.5, 8.5, 0.25)) },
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

  /* ================= 杀: vợt muỗi ================= */
  DO_THEM.votdien = (k, tay = 'P') => camTay(tay, VOT.replaceAll(M.cam, M.ngoc).replace('#f3ecd9', '#e3eee8'))
  /** Con muỗi quay trái, tâm (x, y), dài khoảng 100. chet: 1 thì ngửa bụng, chân co, mắt chữ x. */
  const muoi = (x, y, t, k = 1, g = 0, chet = 0) => G(x, y, g, k, '<g transform="scale(-1 1)">' + vach(chet ? 'M-12 8L-20 24L-10 30M0 10L-4 28L6 32M10 8L16 26L6 32' : 'M-12 8L-26 32L-34 30M0 10L-4 36L-12 38M10 8L16 34L24 36', '#6e6459', 4) + [-1, 1].map((q) => `<g transform="translate(-4 -8) rotate(${f(q * 22 - 26 + (chet ? q * 26 : S(t * 74 + q) * 24))})">${E(0, -26, 10, 25, '#eef3f2', 'stroke="#a9b8bb" stroke-width="2.500"')}</g>`).join('') + E(-22, 4, 28, 10, '#82766a', 'transform="rotate(-12 -22 4)"') + vach('M-34-1L-31 14M-22-4L-19 11', '#4a423a', 4.5) + E(6, 0, 14, 13, '#6e6459') + vach('M30-2L56 12', '#6e6459', 4.2) + cham(25, -7, 16, '#6e6459') + (chet ? vach('M19-16L32-2M32-16L19-2', M.trang, 4.4) : cham(28, -10, 9, M.trang) + cham(31, -9.500, 4, M.muc)) + '</g>')
  const HUT = 1.85, TRUNG = 3.75, CHO_CHET = [676, 430], SAN_MUOI = 872
  const bayMuoi = (t) => { if (t >= TRUNG) { const u = kep((t - TRUNG - 0.5) / 0.5), n = kep((t - TRUNG - 1) / 0.3); return [CHO_CHET[0] + 120 * u, tron(CHO_CHET[1], SAN_MUOI, u * u) - 44 * S(n * PI)] }
    let X = 700 + 170 * S(t * 2.7) + 34 * S(t * 7), Y = 330 + 90 * C(t * 3.4) + 32 * S(t * 8.3); const a = khoang(t, HUT - 0.4, HUT, 0.25), b = muot((t - 3.2) / 0.5), v = xung(t, HUT - 0.06, HUT + 0.6); X = tron(X, 690, a); Y = tron(Y, 440, a) - 230 * v; return [tron(X, CHO_CHET[0], b), tron(Y, CHO_CHET[1], b)] }
  Object.assign(CANH, {
    杀: {
      lon: 5.2, dat: 892, D: 8.2, vai: { muc: { ai: 'muctinh', x: 310, them: ['votdien P', 'mieng -35:1.15 0.8 bi 1.85 ha 2.3 rang 3.75 hato 4.6 cuoito 7.8 0'] } },
      dien: ['0.6 muc mat lo 0.8', '2.3 muc mat gian 1.4', '4.8 muc mat vui 2.6'],
      sua(the, ta, vai) {
        const p = the.muc; noiVat(vai, the, 'muc'); p.nhinRot = 0
        const [X, Y, g, r] = khoa(ta, [[0, 500, 742, 18, 0], [1.2, 500, 742, 18, 0], [1.62, 486, 556, -44, -9], [HUT, 608, 640, 24, 7, 'v'], [2.1, 604, 800, 98, 12, 'r'], [2.8, 500, 740, 16, 0], [3.1, 500, 740, 16, 0], [3.55, 476, 530, -58, -13], [TRUNG, 600, 636, 20, 8, 'v'], [TRUNG + 0.5, 602, 640, 22, 8], [4.8, 520, 650, 10, 0], [7.4, 520, 650, 10, 0], [7.9, 500, 742, 18, 0]])
        const vui = khoang(ta, 5, 6.8, 0.2), n = Math.abs(S((ta - 5) * 6)), giat = khoang(ta, TRUNG, TRUNG + 0.5, 0.04); p.rot += r; p.dy -= 9 * n * vui; tayToi(vai, the, 'muc', 'P', [X + 4 * S(ta * 90) * giat, Y - 40 * n * vui], 1, { k: 0.8, dai: 48 }); p.tay.P.vat = g - p.rot
        p.tay.T = phaTay(p.tay.T, { c: [-44, -60], k: 1, dai: 54 }, Math.max(khoang(ta, 1.3, 2.3, 0.25), khoang(ta, 3.2, 4.4, 0.25), vui)); ngam(vai, the, 'muc', ...bayMuoi(ta), khoang(ta, 0.5, 7.2, 0.3))
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => {
          const k = Math.min(kep(hien), muot((8.05 - ta) / 0.25)), [X, Y] = bayMuoi(ta), chet = ta >= TRUNG ? 1 : 0, dien = ta > TRUNG && ta < TRUNG + 0.5; let d = ''
          if (!chet) { let v = ''; for (let i = 1; i < 9; i++) { const [a, b] = bayMuoi(Math.max(0, ta - i * 0.075)); v += cham(f(a), f(b), 5.5 - 0.4 * i, '#8f8a80', `opacity="${r2(k * (1 - i / 10))}"`) } d += v }
          if (chet) d += E(X, 900, 66, 8, '#c9b893', `opacity="${r2(k * len(ta, TRUNG + 0.8, 0.2))}"`)
          d += muoi(X + (dien ? 5 * S(ta * 100) : 0), Y, ta, 1.5 * k, chet ? tron(0, 180, muot((ta - TRUNG - 0.5) / 0.4)) : 7 * S(ta * 5), chet)
          // Tia điện chớp quanh con muỗi, rồi một sợi khói.
          if (dien) for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * PI + Math.floor(ta * 16) * 0.5, q = (R, b) => `${f(CHO_CHET[0] + C(a + b) * R)} ${f(CHO_CHET[1] + S(a + b) * R)}`; d += vach(`M${q(66, 0)}L${q(100, 0.18)}L${q(110, -0.1)}L${q(158, 0.06)}`, VANG, 12) }
          d += toe(...CHO_CHET, (ta - TRUNG) / 0.35, { r: 120, d: 90, n: 10, w: 16 }); const w = khoang(ta, 4.9, 7, 0.4); if (w > 0.02) d += [0, 1, 2].map((i) => { const u = (ta / 1.6 + i / 3) % 1; return cham(f(X + 14 * S(u * 7 + i)), f(Y - 60 - 130 * u), f((8 + 12 * u) * w), '#b7b0a2', `opacity="${r2(0.7 * (1 - u))}"`) }).join(''); sua1(g, d)
        }
      },
    },
  })

  /* ================= 射: bắn cung ================= */
  const BUONG = 2.75, TRUNG_TAO = 3.02, CUNG = [548, 610]
  Object.assign(CANH, {
    射: {
      lon: 5.2, dat: 900, D: 7.8, vai: { muc: { ai: 'muctinh', x: 236, them: ['mieng -35:1.15 0.9 ngang 2 rang 2.75 hau 3.3 cuoito 7.4 0'] }, qua: { ai: 'tao', x: 866, y: 664, lon: 0.4, rieng: 1 } },
      dien: ['1.2 muc mat gian 1.55', '3.3 muc mat vui 2.8', '0.6 qua nhin muc', '1.3 qua mat hoang 1.7', '3.02 qua mat chat 0.8', '3.82 qua mat xoay 2.6'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.qua, keo = len(ta, 1.05, 1) * (ta < BUONG ? 1 : 0), run = khoang(ta, 1.9, BUONG, 0.15) * (ta < 2.45 ? 1 : 0.15); p.nhinRot = 0; p.gx = 0.9 * khoang(ta, 0.5, 6.6, 0.3); p.gy = 0
        p.rot += -5 * keo + 5 * khoang(ta, BUONG, BUONG + 0.4, 0.06); const vui = khoang(ta, 3.5, 5.6, 0.2), n = Math.abs(S((ta - 3.5) * 6)); p.dy -= 13 * n * vui
        const co = khoang(ta, 0.45, 7.75, 0.3); tayToi(vai, the, 'muc', 'P', [CUNG[0], CUNG[1] - 60 * n * vui], co, { k: 0.35 }); tayToi(vai, the, 'muc', 'T', [CUNG[0] - 44 - 128 * keo + 2.5 * S(ta * 70) * run, CUNG[1]], khoang(ta, 0.6, BUONG + 0.04, 0.2), { k: 0.4 }); p.tay.T = phaTay(p.tay.T, { c: [-38, -92 - 6 * n], k: 1, dai: 58 }, vui)
        q.hien = khoang(ta, 0.3, 7.65, 0.3); q.dat = 0; q.rot += 13 * rung(ta, TRUNG_TAO, 13, 2.6) + (ta < BUONG ? 1.4 * S(ta * 50) * khoang(ta, 1.4, BUONG, 0.2) : 0); q.dx += 6 * xung(ta, TRUNG_TAO, TRUNG_TAO + 0.3)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), ten = (X, Y, a) => G(X, Y, a, 1, vach('M-206 0H0', GO, 10) + mien('M34 0L-10-19L-2 0L-10 19Z', '#6c7370', `stroke="#6c7370" stroke-width="5" stroke-linejoin="round"`) + mien('M-206 0L-230-20H-194L-172 0L-194 20H-230Z', M.trang, `stroke="${M.lam}" stroke-width="5" stroke-linejoin="round"`))
        return (ta, the, { hien }) => {
          const k = kep(hien), p = the.muc, keo = len(ta, 1.05, 1) * (ta < BUONG ? 1 : 0), run = khoang(ta, 1.9, BUONG, 0.15) * (ta < 2.45 ? 1 : 0.15) * 2.5 * S(ta * 70), n = Math.abs(S((ta - 3.5) * 6)) * khoang(ta, 3.5, 5.6, 0.2), Y = CUNG[1] - 60 * n, day = -44 - 128 * keo + run + 26 * rung(ta, BUONG, 60, 5), lui = 26 * keo, cao = 214 - 20 * keo
          const cung = vach(`M${-44 - lui} ${-cao}L${f(day)} 0L${-44 - lui} ${cao}`, M.trang, 7) + vach(`M${-44 - lui} ${-cao}C${-24 - lui * 0.4} -168 14-104 6 0C14 104 ${-24 - lui * 0.4} 168 ${-44 - lui} ${cao}`, GO_DAM, 20) + vach('M9-36V36', M.son, 24)
          let d = E(866, 902, 84, 8, '#c9b893', `opacity="${r2(k)}"`) + G(866, 900, 0, 1, hop(-27, -232, 27, 0, 8, GO) + hop(-60, -244, 60, -214, 9, GO_DAM) + vach('M-8-190V-70M10-150V-30', GO_DAM, 5), k); d += G(CUNG[0], Y, 0, k, cung)
          if (ta < BUONG) d += k > 0.5 ? ten(CUNG[0] + day + 212, Y, 0) : ''; sua1(s, d); let t = ''
          if (ta >= BUONG && ta < TRUNG_TAO) { const u = (ta - BUONG) / (TRUNG_TAO - BUONG), X = tron(CUNG[0] + 70, 780, u); t += vach(`M${f(X - 262 - 110 * u)} ${CUNG[1] - 18}H${f(X - 262)}M${f(X - 262 - 90 * u)} ${CUNG[1] + 18}H${f(X - 262)}`, M.trang, 9) + ten(X, CUNG[1], 0) }
          // Ghim vào táo: đầu tên ló ra bên kia, đuôi tên còn rung.
          if (ta >= TRUNG_TAO) { const z = muot((7.6 - ta) / 0.25), [X, Y1] = x.vai.qua.m.raSan(the.qua, [-36, -47]), gq = the.qua.rot * 0.6 + 6 * rung(ta, TRUNG_TAO, 48, 4); t += mo(z, G(X, Y1, gq, 1, vach('M-140 0H6', GO, 10) + mien('M-140 0L-166-21H-128L-106 0L-128 21H-166Z', M.trang, `stroke="${M.lam}" stroke-width="5" stroke-linejoin="round"`) + E(4, 0, 6, 12, '#8c2a22')) + G(X + 166, Y1 + gq * 2.4, gq, 1, mien('M26 0L-14-19V19Z', '#6c7370', `stroke="#6c7370" stroke-width="5" stroke-linejoin="round"`))) }
          sua1(g, t + toe(788, CUNG[1], (ta - TRUNG_TAO) / 0.36, { r: 70, d: 84, n: 9, w: 15, g0: 90, g1: 270 }))
        }
      },
    },
  })

  /* ================= 投: ném bóng rổ ================= */
  const NEM = 2, LOT = 3.05, RO = [770, 372], DUONG_NEM = [[312, 128], [550, -60], RO], bacHai = (u, i) => (1 - u) ** 2 * DUONG_NEM[0][i] + 2 * u * (1 - u) * DUONG_NEM[1][i] + u * u * DUONG_NEM[2][i]
  const bongRo = (mat) => cham(0, 0, 60, '#e0812f', vienGiay(9)) + vach('M-58 0Q0 14 58 0M0-59Q-12 0 0 59M-42-42C-14-22-14 22-42 42M42-42C14-22 14 22 42 42', '#8f4a1c', 5) + mat2(mat, 0, -8, 20, 3.4, { mau: M.trang })
  Object.assign(CANH, {
    投: {
      lon: 5, dat: 900, D: 7.8, vai: { muc: { ai: 'muctinh', x: 262, them: ['mieng -35:1.15 0.9 ngang 2 hau 3.05 hato 3.7 cuoito 7.4 0'] } },
      dien: ['3.3 muc mat vui 2.6'],
      BONG(t) { if (t < NEM) return null; if (t < LOT) { const u = (t - NEM) / (LOT - NEM); return [bacHai(u, 0), bacHai(u, 1)] } if (t < 3.45) return [RO[0], tron(RO[1], 560, (t - LOT) / 0.4)]; const D = 838, K = [[3.45, 560], [3.8, D], [4.25, 640], [4.7, D], [4.95, 770], [5.2, D]]; for (let i = 0; i < 5; i++) if (t < K[i + 1][0]) { const u = (t - K[i][0]) / (K[i + 1][0] - K[i][0]), xuong = K[i + 1][1] > K[i][1]; return [RO[0] - 90 * muot((t - 3.8) / 2), tron(K[i][1], K[i + 1][1], xuong ? u * u : 1 - (1 - u) ** 2)] } return [RO[0] - 90 * muot((t - 3.8) / 2), D] },
      sua(the, ta, vai) {
        const p = the.muc; p.nhinRot = 0; const nhun = khoang(ta, 1.25, 1.86, 0.28), vuon = khoang(ta, 1.84, 2.5, 0.12), vui = khoang(ta, 3.3, 5.5, 0.2), n = Math.abs(S((ta - 3.3) * 6)); p.q += 0.22 * nhun - 0.08 * vuon; p.dy -= 15 * xung(ta, 1.82, 2.4) + 13 * n * vui; p.rot += 4 * vuon
        const cam = khoang(ta, 0.4, 2.7, 0.35); for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * tron(23, 20, vuon) + 6 + 14 * vuon, tron(-133, -146, vuon)], k: 1.3, dai: 98, nghi: false }, cam); p.tay[t] = phaTay(p.tay[t], { c: [s * 48, -90 - 7 * n], k: 1, dai: 58, nghi: false }, vui) }
        const b = this.BONG(ta); ngam(vai, the, 'muc', ...(b ?? RO), khoang(ta, 0.55, 6.6, 0.3))
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), bg = x.el(x.sau, 'g'), tr = x.el(x.sau, 'g'), c = this; return (ta, the, { hien }) => {
          const k = kep(hien), rg = 9 * rung(ta, LOT + 0.02, 26, 3.4), phong = xung(ta, LOT + 0.05, LOT + 0.6), [rx, ry] = RO, net = (sau) => { let l = ''; for (let i = 0; i <= 5; i++) { const a = i / 5 * 2 - 1; l += `M${f(rx + a * 92)} ${ry + rg * 0.6}L${f(rx + (i < 5 ? a + 0.2 : 0.8) * (66 + 26 * phong))} ${f(ry + 74)}L${f(rx + a * (48 + 12 * phong))} ${f(ry + 136 + 14 * phong)}` } return vach(l, sau ? '#e9dfca' : M.trang, 6) }
          sua1(s, G(900, 900, 0, 1, `<g transform="translate(-900 -900)">${E(930, 902, 66, 8, '#c9b893')}${vach('M930 896V300', '#7b838a', 22)}${G(886, 280, 0.3 * rg, 1, hop(-14, -150, 22, 130, 8, M.trang, vienGiay(9)) + hop(-14, -20, 0, 84, 4, M.son))}<path d="M${rx - 92} ${f(ry + rg)}A92 20 0 0 1 ${rx + 92} ${f(ry)}" fill="none" stroke="#a32c22" stroke-width="13"/>${net(1)}</g>`, k) + mo(1 - len(ta, 5.2, 0.6), ta > NEM ? duongDut(`M${DUONG_NEM[0].join(' ')}Q${DUONG_NEM[1].join(' ')} ${RO.join(' ')}`, kep((ta - NEM) / (LOT - NEM)) * 0.98, { mau: M.trang, w: 11, net: 26, ho: 26 }) : ''))
          let b = c.BONG(ta), g = 0; if (!b) { const m = x.vai.muc.m, [a, y] = m.raSan(the.muc, [6 + 14 * khoang(ta, 1.84, 2.5, 0.12), 0]), t = the.muc.tay.P.c, Y = m.raSan(the.muc, [0, t[1]])[1]; b = [a, Math.min(Y - 30, m.raSan(the.muc, [0, -124])[1] - 50)] } else g = (ta - NEM) * 300 * (1 - len(ta, 4.6, 1)) 
          if (ta < NEM && ta > 1.95) b = [tron(b[0], DUONG_NEM[0][0], (ta - 1.95) / 0.05), tron(b[1], DUONG_NEM[0][1], (ta - 1.95) / 0.05)]
          const z = khoang(ta, 0.55, 7.6, 0.25); sua1(bg, (ta > 3.3 ? E(b[0], 902, 58, 7, '#c9b893', `opacity="${r2(kep(1 - (838 - b[1]) / 300) * z)}"`) : '') + G(b[0], b[1], ta < 5.2 ? g % 360 : 0, z, bongRo(ta < NEM ? 'cham' : ta < LOT ? 'tron' : 'vui')))
          sua1(tr, G(900, 900, 0, 1, `<g transform="translate(-900 -900)">${net(0)}<path d="M${rx - 92} ${f(ry + rg)}A92 20 0 0 0 ${rx + 92} ${f(ry)}" fill="none" stroke="${M.son}" stroke-width="13" stroke-linecap="round"/></g>`, k) + toe(rx, ry, (ta - LOT) / 0.4, { r: 120, d: 62, n: 7, w: 14, g0: 195, g1: 345 }))
        }
      },
    },
  })

  /* ================= 挡: thủ môn ================= */
  const CHAN = [1.6, 3.75], TAY_CHAN = [812, 372]
  const bongSut = (t) => { const b = [512, 800], c = [TAY_CHAN[0] + 10, TAY_CHAN[1]]
    if (t < CHAN[0]) { const u = kep((t - 1) / 0.6); return [tron(860, b[0], u), tron(1160, b[1], u) - 120 * S(u * PI), tron(2.1, 1, u)] } if (t < CHAN[0] + 0.1) return [...b, 1]; if (t < 3.1) { const u = (t - CHAN[0] - 0.1) / 0.75; return [tron(b[0], 130, u), tron(b[1], 1240, u) - 230 * S(kep(u) * PI), tron(1, 2.3, u)] }
    if (t < CHAN[1]) { const u = kep((t - 3.15) / 0.6); return [tron(240, c[0], u), tron(1180, c[1], u) - 60 * S(u * PI), tron(2.1, 1, u)] } if (t < CHAN[1] + 0.08) return [...c, 1]; if (t < 4.7) { const u = (t - CHAN[1] - 0.08) / 0.7; return [tron(c[0], 1180, u), tron(c[1], 700, u) - 190 * S(kep(u) * PI), tron(1, 1.5, u)] }
    const u = 1 - (1 - kep((t - 5) / 1)) ** 2; return [tron(1120, 856, u), 910, 1.05] }
  Object.assign(CANH, {
    挡: {
      lon: 5.2, dat: 906, D: 8, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -37:1.1 0.9 rang 1.6 hau 2.1 cuoi 3.15 rang 3.75 hato 4.4 cuoito 7.6 0'] }, bong: { ai: 'quabong', x: 860, y: 1100, lon: 0.36, rieng: 1 } },
      dien: ['0.8 muc mat gian 0.8', '1.6 muc mat chat 0.45', '3 muc mat gian 0.95', '4.4 muc mat vui 2.6', '1 bong mat gian 0.6', '1.6 bong mat xx 1.4', '3.1 bong mat gian 0.65', '3.75 bong mat xx 0.95', '5 bong mat buon 2.6'],
      sua(the, ta, vai) {
        const p = the.muc, b = the.bong, m = vai.bong.m, [X, Y, k] = bongSut(ta); giau(p); p.nhinRot = 0; const vui = khoang(ta, 4.5, 6.6, 0.2), n = Math.abs(S((ta - 4.5) * 6)), nhap = khoang(ta, 0.7, 3.8, 0.2) * (ta < 1.5 || (ta > 2.4 && ta < 3.5) ? 1 : 0)
        p.dx += 3 * S(ta * 9) * nhap + 7 * khoang(ta, CHAN[1] - 0.2, CHAN[1] + 0.5, 0.15); p.dy -= 11 * n * vui + 26 * xung(ta, CHAN[1] - 0.25, CHAN[1] + 0.35); p.q += 0.2 * khoang(ta, CHAN[0], CHAN[0] + 0.22, 0.08) + 0.09 * rung(ta, CHAN[0] + 0.2, 20, 5); p.rot += 7 * khoang(ta, CHAN[1] - 0.2, CHAN[1] + 0.5, 0.15); ngam(vai, the, 'muc', X, Y, khoang(ta, 0.7, 6.4, 0.2) * (ta < 1.6 || ta > 2.6 ? 0.9 : 0.3))
        b.hien = ta < 1 || (ta > 2.5 && ta < 3.1) ? 0.001 : k * muot((7.75 - ta) / 0.25); b.nhinRot = 0; b.dat = ta > 5 ? 1 : 0; b.xoay = ta < 5 ? 420 * S(ta * 1.4) : 0; b.rot = 0; b.q += 0.3 * CHAN.reduce((v, a) => Math.max(v, khoang(ta, a, a + 0.14, 0.05)), 0); m.x = X; m.y = Y - m.tam * m.s * b.hien
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), T = [0, 1, 2, 3].map(() => tayMem(x, 'muc')), g = x.el(x.truoc, 'g'); let luoi = ''; for (let i = 1; i < 14; i++) luoi += `M${112 + i * 57.2} 196V900`; for (let i = 1; i < 12; i++) luoi += `M112 ${196 + i * 58.6}H912`
        const khung = hop(-20, 890, 1044, 1044, 0, '#a5bd8f') + vach(luoi, '#f3ead6', 5) + vach('M112 902V196H912V902', M.trang, 28); return (ta, the, { hien }) => {
          const k = kep(hien); sua1(s, G(512, 900, 0, 1, `<g transform="translate(-512 -900)">${khung}</g>`, k)); const dang = khoang(ta, 0.45, 7.5, 0.35), v = khoang(ta, CHAN[1] - 0.22, CHAN[1] + 0.5, 0.14), w = 10 * S(ta * 7), vui = khoang(ta, 4.5, 6.6, 0.2) * 34 * S(ta * 12)
          for (const [i, [sx, V, X, Y, g0, g1]] of [[-1, [-18, -48], 226, 372, 200, 236], [1, [18, -48], 798, 372, -20, -56], [-1, [-22, -28], 226, 726, 172, 160], [1, [22, -28], 798, 726, 8, 20]].entries()) { const tren = i < 2, X1 = X + (tren ? vui : 0) * sx * 0.6 + (i === 1 ? (TAY_CHAN[0] - 6 - X) * v : 0), Y1 = Y + w * (i % 2 ? 1 : -1) + (tren ? vui : 0); T[i](the, V, [tron(512 + sx * 190, X1, dang), tron(840, Y1, dang)], { g0: tron(sx > 0 ? 20 : 160, g0, dang), g1: tron(sx > 0 ? 85 : 95, g1, dang), w: [28, 22], la: 0, xoe: dang, k: tren ? k : k * dang, cong: 0.42 }) }
          sua1(g, toe(512, 800, (ta - CHAN[0]) / 0.42, { r: 96, d: 120, n: 11, w: 20 }) + toe(...TAY_CHAN, (ta - CHAN[1]) / 0.38, { r: 84, d: 88, n: 10, w: 17 }))
        }
      },
    },
  })

  /* ================= 弹: chơi piano ================= */
  // Mỗi nốt: giờ nhấn, phím (0…9), tay (0…3 từ trái sang).
  const NOT = [[1.2, 1, 0], [1.45, 4, 1], [1.7, 6, 2], [1.95, 8, 3], [2.2, 0, 0], [2.4, 3, 1], [2.6, 5, 2], [2.8, 7, 3], [3.05, 2, 0], [3.25, 4, 1], [3.45, 6, 2], [3.65, 9, 3], [3.95, 1, 0], [4.1, 3, 1], [4.25, 5, 2], [4.4, 7, 3], [4.65, 8, 3], [4.8, 6, 2], [4.95, 4, 1], [5.1, 2, 0], [5.75, 1, 0], [5.75, 3, 1], [5.75, 6, 2], [5.75, 8, 3]], MAU_NOT = [M.hong, M.nghe, M.ngoc, M.cham, M.tia]
  const phimX = (i) => 92 + 84 * (i + 0.5), notNhac1 = (m, doi2) => (doi2 ? `<g transform="rotate(-20 -28 34)">${E(-28, 34, 17, 12.5, m)}</g><g transform="rotate(-20 32 24)">${E(32, 24, 17, 12.5, m)}</g>` + vach('M-13 30V-36L47-46V20', m, 7) + mien('M-16-38L50-49V-31L-16-20Z', m) : `<g transform="rotate(-20 -8 36)">${E(-8, 36, 19, 14, m)}</g>` + vach('M9 31V-46', m, 7) + mien('M6-48C10-28 36-24 32 6C28-10 18-14 6-18Z', m))
  const tayDan = (a, t) => { const L = NOT.filter((q) => q[2] === a); let i = L.findIndex((q) => q[0] > t); if (i < 0) i = L.length; const cu = L[i - 1], moi = L[i], cx = cu ? phimX(cu[1]) : phimX(L[0][1]), giu = a >= 0 && cu?.[0] === 5.75 ? 1.2 : 0.16; if (!moi) return [cx, 1 - muot((t - cu[0] - giu) / 0.25)]; const bd = cu ? cu[0] + giu : moi[0] - 0.4, u = muot((t - bd) / (moi[0] - bd)); return [tron(cx, phimX(moi[1]), u), t < bd ? (cu ? 1 : 0) : Math.max(1 - (t - bd) / 0.08, 1 - (moi[0] - t) / 0.08, 0)] }
  Object.assign(CANH, {
    弹: {
      lon: 5.8, dat: 764, D: 8, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -37:1.1 1 cuoi 5.75 cuoito 7.6 0', 'maHong 2 7.6 #ef7f93'] } },
      dien: ['0.9 muc nhin xuong', '2.2 muc mat ngu 3.4', '5.75 muc mat vui 1.8'],
      sua(the, ta) { const p = the.muc, c = khoang(ta, 1.1, 5.5, 0.3); giau(p); p.nhinRot = 0; p.rot += 5 * S(ta * 3.1) * c; p.q += 0.02 * Math.abs(S(ta * 6.2)) * c + 0.07 * rung(ta, 5.75, 18, 5) },
      dung(x) {
        const m = x.vai.muc.m, dan = x.el(x.truoc, 'g'), lop = x.el(x.truoc, 'g'), T = [0, 1, 2, 3].map(() => { const t = tayMem(x, 'muc', 1); lop.append(m.gCam.nextSibling); return t }), vai1 = x.el(lop, 'g'), g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => {
          const k = kep(hien), len1 = khoang(ta, 0.5, 7.6, 0.35), vao = (1 - muot(k)) * 460, p = the.muc, dangNhan = NOT.filter(([t]) => ta >= t && ta < t + (t === 5.75 ? 1.3 : 0.2)), lun = Array(10).fill(0); for (const [t, i] of dangNhan) lun[i] = 1
          let d = hop(52, 640, 972, 1100, 24, M.nau) + hop(76, 664, 948, 716, 10, '#5e3119') + hop(84, 700, 940, 906, 8, '#3a2014'); for (let i = 0; i < 10; i++) { const X = 92 + 84 * i, q = lun[i]; d += hop(X + 3, 700 + 6 * q, X + 81, 886 + 14 * q, 9, q ? MAU_NOT[i % 5] : M.trang) + (q ? '' : hop(X + 3, 872, X + 81, 890, 7, '#d9ccb0')) } for (const i of [1, 2, 4, 5, 6, 8, 9]) d += hop(92 + 84 * i - 24, 698, 92 + 84 * i + 24, 800, 7, M.muc)
          d += hop(52, 908, 972, 1100, 14, M.nau) + vach('M92 958H932', '#5e3119', 7); sua1(dan, `<g transform="translate(0 ${f(vao)})">${d}</g>`)
          lop.setAttribute('transform', `matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})`); lop.style.display = len1 > 0.02 && k > 0.5 ? '' : 'none'; let goc1 = ''
          for (const [i, V] of [[-23, -36], [-15, -29], [15, -29], [23, -36]].entries()) { const [X, n] = tayDan(i, ta), s1 = i < 2 ? -1 : 1, ngoai = i % 3 === 0; T[i](the, V, [X, tron(700, 806 - 74 * (1 - n), len1)], { g0: s1 > 0 ? (ngoai ? -24 : 6) : (ngoai ? 204 : 174), g1: 90, w: [22, 17], la: 7, k: len1, cong: ngoai ? 0.5 : 0.42 }); goc1 += cham(V[0], V[1], 6.4, 'var(--muc)') } sua1(vai1, goc1)
          let h = ''; for (const [j, [t, i]] of NOT.entries()) { const u = (ta - t) / 1.9; if (u <= 0 || u >= 1) continue; const X = phimX(i), ra = X < 512 ? -1 : 1, dich = 512 + ra * (250 + (j * 67) % 170); h += G(tron(X, dich, muot(u * 2.6)) + 16 * S(u * 9 + j), 660 - 540 * (1 - (1 - u) ** 1.6), 14 * S(u * 7 + j), nay(kep(u / 0.16)) * (1 - muot((u - 0.78) / 0.22)) * (t === 5.75 ? 1.15 : 0.92), notNhac1(MAU_NOT[i % 5], j % 3 === 1)) } sua1(g, h)
        }
      },
    },
  })
}
