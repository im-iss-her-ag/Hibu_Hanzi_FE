/* ĐỘNG TỪ · Cái miệng: 吃 喝 饮 含 吸 呼 吹 吐 咳 唱 笑 哈 哭 喂   (giao-viec-11.md, V15)
   Dùng chung được: DO_THEM.micro (micro cầm tay), NHAN_VAT.mucmieng (mực trơn, mắt nằm cao để chừa chỗ cho cái miệng to), DO_THEM.matdien (miệng, má vẽ theo hàm của cảnh),
   DO_CANH.nanMuc (nắn thân mực trơn: phồng má, hóp má, chu mỏ, no bụng), DO_CANH.truocTay (lớp vật cầm, nằm dưới cánh tay đang vẽ trước mặt).
   Vật cầm tay vẽ bằng toạ độ riêng của mực, nằm luôn trong nhóm của nó, nên người nghiêng, nhún, giật thì vật đi theo. */
{
  const { goc, giotNho, mieng, songAm, bui } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin } = DO_CANH.tien, { toe, duongDut, so } = DO_CANH.dt
  const vong = (v, n) => ((v % n) + n) % n, tram = (v) => Math.round(v * 100) / 100
  const NEN = '#d3bf98', NEN_DAM = '#b99f72', NUOC = '#6db4dc', NUOC_NHAT = '#a9d6ec', VO = '#e6f1f3', VO_DAM = '#8fb0b8', HONG = '#ef7f93'

  /* ---------- Thân mực nắn được ---------- */
  /** Nắn viền thân. bung: no bụng. maT, maP: má trái, má phải phồng (số âm là hóp vào). mo: chu mỏ sang phải, moY: mỏ ở độ cao nào. nuot, nuotY: ngụm nước đang trôi xuống. yMa: hai má ở độ cao nào.
      Gọi trong sua(), mọi số về 0 thì trả lại đúng dáng cũ. */
  const nanMuc = (m, { bung = 0, maT = 0, maP = 0, mo = 0, moY = -43, nuot = 0, nuotY = -30, yMa = -45 } = {}) => {
    m.D0 ??= m.D; const q = [bung, maT, maP, mo, moY, nuot, nuotY, yMa].map((v) => Math.round(v * 100) / 100), k = q.join(); if (m.nan === k) return; m.nan = k
    if (!q[0] && !q[1] && !q[2] && !q[3] && !q[5]) m.D = m.D0
    else {
      const G = (y, c, r) => Math.exp(-(((y - c) / r) ** 2))
      m.D = 'M' + (m.diem ??= duoi(m.D0)).map(([x, y]) => { const s = x < 0 ? -1 : 1, v = kep(Math.abs(x) / 16), ma = s < 0 ? q[1] : q[2]
        return `${f(x + v * s * (q[0] * 15 * G(y, -33, 13) + ma * (ma > 0 ? 14 : 9) * G(y, q[7], ma > 0 ? 9.5 : 10) + q[5] * 4.5 * G(y, q[6], 6)) + (s > 0 ? v * q[3] * 13 * G(y, q[4], 6.5) : 0))} ${f(y)}` }).join('L') + 'Z'
    }
    m.than.setAttribute('d', m.D)
  }
  /** Lớp vật cầm: nằm trên thân, dưới cánh tay có tr: 1. */
  const truocTay = (x, ten) => { const g = document.createElementNS(NS, 'g'), m = x.vai[ten].m; m.tayTr.before(g); return g }
  /** Tay vẽ trước mặt có viền giấy ở cả gốc tay; chấm một chấm mực lên vai cho tay liền vào thân. */
  const cheVai = (x, ten) => { const g = el(x.vai[ten].m.gCam, 'g', { fill: 'var(--muc)' }), o = { T: el(g, 'circle', { cx: -20.5, cy: -38, r: 6.6 }), P: el(g, 'circle', { cx: 20.5, cy: -38, r: 6.6 }) }; return (p, k = 1) => { for (const t in o) o[t].style.display = p.tay[t].tr && k > 0.5 ? '' : 'none' } }
  const trenTay = (x, ten) => el(x.vai[ten].m.gCam, 'g')

  /* ---------- Miệng to ---------- */
  /** Khuôn miệng: [nửa bề ngang, mép, môi trên, môi dưới, lưỡi, răng, lưỡi thè]. Cùng cách ghi với netmat.js. */
  const K = {
    kin: [4.5, 0, 0.4, 0.4, 0, 0, 0], cuoi: [7.5, -2.2, 2.6, 2.6, 0, 0, 0], cuoito: [10, -3.6, -2.2, 9, 1, 1, 0], meo: [6, 1.8, -2.2, -2.2, 0, 0, 0], mim: [3, 0.3, 0, 0, 0, 0, 0],
    ha: [6.5, 0, -6, 7, 0.8, 0, 0], hato: [9.5, 0.5, -9, 12, 1, 0, 0], hau: [3.2, 0, -3.6, 3.6, 0, 0, 0], khoc: [10, 5, -6, 7, 1, 0.8, 0], khocto: [11, 6, -8, 11, 1, 0.9, 0], liem: [6.5, -1.6, 1.6, 2.8, 0, 0, 10],
  }
  /** Miệng theo giờ: [[giây, khuôn hoặc tên khuôn, đổi trong bao lâu], …]. Trả về khuôn lưng chừng ở giây t. */
  const doiMieng = (t, L) => { let i = 0; while (i + 1 < L.length && t >= L[i + 1][0]) i++; const la = (q) => (typeof q === 'string' ? K[q] : q), B = la(L[i][1]); if (!i) return B; const A = la(L[i - 1][1]), u = nay((t - L[i][0]) / (L[i][2] ?? 0.18)); return B.map((v, j) => Math.max(j === 6 || j === 0 ? 0 : -99, tron(A[j], v, u))) }
  const veMieng = (hinh, x, y, co, t = 0, g = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${tram(co)})">${mieng(hinh, 1, t)}</g>`
  /** Hai má ửng. */
  const ma = (k, x = 23, y = -51, r = 6.5, mau = HONG) => (k < 0.02 ? '' : `<g opacity="${tram(k)}">${E(-x, y, r, r * 0.62, mau) + E(x + 0.6, y - 0.4, r, r * 0.62, mau)}</g>`)
  const MAT15 = {}
  Object.assign(NHAN_VAT, { mucmieng: { ...NHAN_VAT.muc, ten: 'Mực miệng to', mat: { x: 13.5, y: -65, to: 1.6 } } })
  Object.assign(MAT, { /** Mắt cười thành vầng trăng khuyết. */ trang: () => '<path d="M-5.6 2.4C-4.6-5.4 4.6-5.4 5.6 2.4C3.4-1.500-3.4-1.500-5.6 2.4Z" fill="var(--mat)" stroke="var(--mat)" stroke-width="1"/>' })
  Object.assign(DO_CANH, { nanMuc, truocTay })
  Object.assign(DO_THEM, {
    /** Mặt vẽ theo hàm của cảnh: 'matdien 吃' gọi MAT15.吃(t), trả về chuỗi SVG trong toạ độ riêng của mực, đi theo hướng nhìn. */
    matdien: (k, c) => [{ lop: 'mat', thu: 0, theo: 1.05, goc: [0, -42], ve: '', song: (g, t) => { g.innerHTML = MAT15[c](t) } }],
    /** micro cầm tay: 'micro P -30 cham' là tay nào, nghiêng mấy độ (0 là dựng đứng, âm là ngả sang trái), màu cán. Đầu micro cách bàn tay 24 đơn vị. */
    micro: (k, tay = 'P', g = 0, mau = 'cham') => [{ lop: 'cam', thu: 3, tay, lac: 0.3, vien: 1, ve: `<g transform="rotate(${g})">${
      mien(goc([[-4.6, -14, 1.5], [4.6, -14, 1.5], [3, 12, 2.6], [-3, 12, 2.6]]), k === 'mau' ? M[mau] : SON, vienGiay(2.4)) + vach('M-1.700-10L-1.100 6', '#ffffff', 1.3, 'opacity=".35"') + cham(0.2, -8.5, 1.3, M.trang)
      + cham(0, -23, 9.2, '#dfe3e2', vienGiay(2.4)) + vach('M-5.5-29C-2-25-2-20-5-16M0-31.500V-15M5.500-29C2-25 2-20 5-16M-8-26C-3-23.500 3-23.500 8-26M-8-20.500C-3-18.500 3-18.500 8-20.500', '#9aa5a6', 1.1) + cham(-3.4, -26.6, 1.9, M.trang) + hop(-6.4, -16.6, 6.4, -12.6, 2, M.nghe)
    }</g>` + mien(`M${tay === 'P' ? 5 : -5} 4.500C${tay === 'P' ? 6 : -6}-.500 1-2.600${tay === 'P' ? -3.6 : 3.6}-1.600C${tay === 'P' ? -6 : 6}-.600${tay === 'P' ? -5.400 : 5.4} 2.800${tay === 'P' ? -2.6 : 2.6} 2.800C0 2.800 1 5 ${tay === 'P' ? 1 : -1} 7Z`, 'var(--muc)') }],
  })
  const VAI1 = (c, o = {}) => ({ muc: { ai: 'mucmieng', x: 512, them: [`matdien ${c}`], ...o } })
  /** Bung ra lúc a, thu lại trước lúc hết màn. */
  const bung = (ta, D, a = 0.35) => Math.min(nay((ta - a) / 0.4), muot((D - 0.12 - ta) / 0.3))
  const co = (g, k, x = 0, y = 0) => { g.style.display = k > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(${f(x)} ${f(y)}) scale(${tram(Math.max(k, 0.01))}) translate(${f(-x)} ${f(-y)})`) }

  /* ================= 吃 ================= */
  /** Đường đi theo mốc: [[giây, số, số…], …], đi mềm giữa hai mốc. */
  const moc = (t, L) => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const a = L[i], b = L[i + 1], u = muot((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => tron(v, b[j + 1], u)) }
  const nhaiAn = (t) => khoang(t, 1.65, 2.75, 0.15) + khoang(t, 4.75, 6.45, 0.2)
  const vaCom = (t) => khoang(t, 3.45, 4.6, 0.12)
  MAT15.吃 = (t) => {
    const n = nhaiAn(t), s = S(t * 14), h = doiMieng(t, [[0, 'kin'], [1.12, 'ha'], [1.52, 'mim', 0.12], [2.75, 'kin'], [3.3, 'hato'], [4.65, 'mim', 0.14], [6.45, 'kin'], [7.05, 'liem', 0.22], [7.6, 'cuoito', 0.25], [8.55, 'cuoi']]).map((v, i) => (i === 0 ? v + 0.9 * s * n : v))
    // Hạt cơm dính mép từ lúc và cơm, tới khi lưỡi liếm mất.
    const hat = (x, y, g, k) => (k > 0.02 ? `<g transform="translate(${x} ${y}) rotate(${g}) scale(${tram(k)})">${E(0, 0, 4.4, 2.7, M.trang)}</g>` : '')
    return ma(0.9 * khoang(t, 1.6, 8.7, 0.4)) + veMieng(h, -1.2 * s * n, -40 + 1.1 * Math.abs(s) * n, 1.55, t) + hat(15.5, -32, -38, nay((t - 4) / 0.2) * (1 - kep((t - 7.45) / 0.08)))
  }
  const COM_LUOT = (r) => outline([[-19, 0.5, 0.6], [-17, -5 * r], [-9, -10.5 * r - 1], [1, -13 * r - 1], [11, -9.5 * r - 1], [18, -4 * r], [19, 0.5, 0.6]])
  const batCom = (r) => mien(COM_LUOT(r), M.trang, vienGiay(2.4)) + (r > 0.45 ? vach(`M-10 ${f(-6 * r)}l2.500-1.200M-2 ${f(-9 * r)}l2.500 .8M5 ${f(-6 * r)}l2.500-1.200M-5 ${f(-3 * r)}l2.500 .6M11 ${f(-3.4 * r)}l2.200 .8`, '#cfc3aa', 1.2) : '')
    + mien(outline([[-22, -1, 0.3], [0, 0.6], [22, -1, 0.3], [18.5, 10], [9, 17.5], [8.5, 21, 0.4], [-8.5, 21, 0.4], [-9, 17.5], [-18.5, 10]]), M.cham, vienGiay(2.4)) + vach('M-19 4.500Q0 7.500 19 4.500', M.trang, 1.8) + vach('M-14 13Q0 17 14 13', '#5b86b4', 1.6) + vach('M-15 19C-12 23-5 22-3 15.500', GIAY, 8.6) + vach('M-15 19C-12 23-5 22-3 15.500', 'var(--muc)', 6)
  const dua = (H, g, mieng1) => { const w = (g * PI) / 180, d = [C(w), S(w)], n = [-d[1], d[0]], p = (l, s) => `${f(H[0] + d[0] * l + n[0] * s)} ${f(H[1] + d[1] * l + n[1] * s)}`, tip = [H[0] + d[0] * 26, H[1] + d[1] * 26]
    const que = (s0, s1) => vach(`M${p(-19, s0)}L${p(28, s1)}`, GIAY, 4.6) + vach(`M${p(-19, s0)}L${p(28, s1)}`, '#c0442f', 2.7) + vach(`M${p(17, tron(s1, s0, 0.25))}L${p(28, s1)}`, M.nghe, 2.7)
    return que(-3, -1.3) + que(3, 1.3) + (H[0] >= 38 ? vach(`M${f(H[0] - 5)} ${f(H[1] + 3)}Q${f(H[0])} ${f(H[1] - 2)} ${f(H[0] + 4)} ${f(H[1] - 1)}`, GIAY, 7.8) + vach(`M${f(H[0] - 5)} ${f(H[1] + 3)}Q${f(H[0])} ${f(H[1] - 2)} ${f(H[0] + 4)} ${f(H[1] - 1)}`, 'var(--muc)', 5.6) : '') + (mieng1 > 0.02 ? `<g transform="translate(${f(tip[0])} ${f(tip[1])}) scale(${tram(mieng1)})">${mien(outline([[-7, 2], [-5, -4.5], [1, -6.5], [6.5, -3], [7, 3], [0, 5.5]]), M.trang) + vach('M-3-1l2-1M2 1l2-1M0-4l1.800 .6', '#cfc3aa', 1.1)}</g>` : '') }
  Object.assign(CANH, {
    吃: {
      lon: 6.2, dat: 900, D: 9.2, vai: VAI1('吃'),
      dien: ['0.45 muc nhin xuongtrai', '1.1 muc nhin ta', '1.6 muc mat vui 1.15', '2.8 muc nhin xuong', '3.4 muc mat chat 1.25', '4.68 muc mat tron 0.5', '5.2 muc mat vui 1.2', '4.68 muc nhin ta', '6.7 muc nhin xuongphai', '7.5 muc nhin ta', '7.6 muc mat vui 1.35'],
      bat: (t) => moc(t, [[0, -29, -30, 0], [2.85, -29, -30, 0], [3.35, -4, -32, -5], [4.6, -4, -32, -5], [5.05, -31, -29, 0], [9.2, -31, -29, 0]]),
      /** Đũa: chỗ tay cầm x y, góc chỉ của đầu đũa. */
      dua: (t) => moc(t, [[0, 47, -36, 262], [0.6, 47, -36, 262], [0.95, 3, -46, 163], [1.1, 2, -44, 163], [1.45, 25, -32, 198], [1.62, 25, -32, 198], [2.05, 47, -36, 262], [2.9, 47, -36, 262], [3.35, 24, -39, 176], [4.6, 24, -39, 176], [5.05, 47, -36, 262], [9.2, 47, -36, 262]]),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, n = nhaiAn(ta), s = S(ta * 7), va = vaCom(ta), to = khoang(ta, 4.55, 6.5, 0.2), nho = khoang(ta, 1.6, 2.8, 0.18)
        nanMuc(m, { maP: 0.62 * nho * (1 + 0.2 * s) + to * (0.95 + 0.24 * s), maT: to * (0.95 - 0.24 * s), bung: 0.22 * len(ta, 6.4, 0.3) * (1 - len(ta, 8.75, 0.3)), nuot: xung(ta, 6.42, 6.8), nuotY: tron(-36, -22, len(ta, 6.42, 0.36)) })
        p.nhinRot *= 0.4; p.q += 0.018 * S(ta * 14) * n + 0.02 * S(ta * 30) * va - 0.05 * xung(ta, 1.05, 1.5) + 0.07 * rung(ta, 6.7, 16, 6) - 0.05 * xung(ta, 7.55, 7.95); p.rot += 2.2 * S(ta * 7) * n
        const B = this.bat(ta), q = this.dua(ta), xuc = va * S(ta * 30), H = [q[0] - 3 * xuc, q[1] + 3.6 * xuc]; this.B = [B[0], B[1] + 0.7 * xuc, B[2]]; this.H = [H, q[2] - 7 * xuc]
        const u = len(ta, 0.3, 0.35) * (1 - len(ta, 8.85, 0.3))
        p.tay.T = phaTay(p.tay.T, { c: [B[0] - 6, B[1] + 19], k: 0.95, dai: 46 }, u); p.tay.P = phaTay(p.tay.P, { c: H, k: 0.9, dai: 46, tr: H[0] < 38 ? 1 : undefined }, u)
      },
      dung(x) {
        const g = truocTay(x, 'muc'), gd = truocTay(x, 'muc'), che = cheVai(x, 'muc')
        return (ta, the) => {
          che(the.muc);           const k = bung(ta, this.D), r = 1 - 0.2 * len(ta, 1, 0.12) - 0.75 * len(ta, 3.4, 1.15), B = this.B
          co(g, k, B[0], B[1]); g.innerHTML = `<g transform="translate(${f(B[0])} ${f(B[1])}) rotate(${f(B[2])})">${batCom(r)}</g>`
          co(gd, k, this.H[0][0], this.H[0][1]); gd.innerHTML = dua(this.H[0], this.H[1], len(ta, 0.98, 0.1) * (1 - len(ta, 1.48, 0.08)) + 0.75 * vaCom(ta) * kep(0.4 + S(ta * 30)))
        }
      },
    },
  })

  /* ================= 喝 ================= */
  /** Phần đa giác nằm dưới đường ngang y = y0. */
  const duoiNuoc = (P, y0) => { const R = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length]; if (a[1] >= y0) R.push(a); if ((a[1] - y0) * (b[1] - y0) < 0) { const u = (y0 - a[1]) / (b[1] - a[1]); R.push([tron(a[0], b[0], u), y0]) } }); return R }
  /** Cốc thuỷ tinh: gốc ở mép trái miệng cốc, nghiêng g độ về phía người uống. muc: mặt nước cách mép bao nhiêu, nghien: độ nghiêng của người, để mặt nước luôn nằm ngang. */
  const COC = [[1.6, 0], [28.4, 0], [25.6, 43], [4.4, 43]]
  const cocNuoc = (g, muc, nghien) => {
    const a = ((-g + nghien) * PI) / 180, q = COC.map(([x, y]) => [x * C(a) - y * S(a), x * S(a) + y * C(a)]), W = muc > 90 ? [] : duoiNuoc(q, muc), b = -a, w = W.map(([x, y]) => `${f(x * C(b) - y * S(b))} ${f(x * S(b) + y * C(b))}`)
    return `<g transform="rotate(${f(-g)})">${mien(goc([[0, -1, 1.5], [30, -1, 1.5], [27, 45, 3.5], [3, 45, 3.5]]), VO, vienGiay(2.4)) + (w.length > 2 ? mien(`M${w.join('L')}Z`, NUOC, `stroke="${NUOC}" stroke-width=".8" stroke-linejoin="round"`) : '')}${vach('M0-1L2.800 42Q3 45 6 45H24Q27 45 27.200 42L30-1', VO_DAM, 2) + vach('M23.800 7L22.300 31', '#ffffff', 2.4)}</g>`
  }
  const NGUM = [1.65, 2.25, 2.85, 3.45, 4.05, 4.65]
  const nuoc = (t) => NGUM.reduce((a, g) => a + muot((t - g) / 0.3), 0) / NGUM.length
  MAT15.喝 = (t) => {
    const uong = khoang(t, 1.35, 5.6, 0.15), nh = NGUM.reduce((a, g) => a + xung(t, g, g + 0.4), 0)
    const h = doiMieng(t, [[0, 'kin'], [1.1, [4.5, 0, -3.4, 4, 0, 0, 0]], [5.65, 'mim', 0.14], [6.25, [10, 0, -8, 13, 1, 0, 0], 0.22], [7.3, 'cuoito', 0.25], [9.2, 'cuoi']])
    return ma(0.85 * khoang(t, 6.2, 9.4, 0.4)) + veMieng(h.map((v, i) => (i === 3 ? v - 1.6 * nh * uong : v)), 10 * khoang(t, 0.9, 6, 0.3), -41 + 6 * khoang(t, 0.9, 6, 0.3), 1.6, t)
  }
  Object.assign(CANH, {
    喝: {
      lon: 6, dat: 908, D: 9.7, vai: VAI1('喝', { x: 440 }),
      dien: ['0.4 muc nhin phai', '1 muc nhin trenphai', '1.5 muc mat ngu 3.55', '5.1 muc mat tron 0.65', '5.8 muc nhin ta', '6.2 muc mat vui 1.05', '7.3 muc nhin phai', '7.9 muc nhin ta', '7.95 muc mat vui 1.4'],
      /** Mép cốc x y, góc nghiêng. */
      coc: (t) => { const [a, b, g] = moc(t, [[0, 42, -52, 0], [0.75, 42, -52, 0], [1.35, 20.5, -39, 28], [1.65, 20.5, -39, 36], [5.6, 20.5, -39, 36], [6.1, 47, -48, 0], [9.7, 47, -48, 0]]); return [a, b, g + khoang(t, 1.6, 6.1, 0.01) * 51 * nuoc(t) * (1 - len(t, 5.6, 0.5)) + 5 * S(t * 30) * khoang(t, 5.08, 5.55, 0.08)] },
      sua(the, ta, vai) {
        const p = the.muc, ng = khoang(ta, 1, 5.75, 0.4), n = NGUM.find((g) => ta >= g && ta < g + 0.45), u = n === undefined ? 0 : (ta - n) / 0.45
        nanMuc(vai.muc.m, { bung: (0.95 * nuoc(ta) + 0.05 * S(ta * 9) * khoang(ta, 7.7, 9.1, 0.3)) * (1 - len(ta, 9.3, 0.35)), nuot: S(u * PI), nuotY: tron(-38, -26, u), maP: 0.3 * xung(ta, 5.8, 6.3), maT: 0.3 * xung(ta, 5.8, 6.3) })
        p.nhinRot *= 0.4; p.rot += -13 * ng - 5 * xung(ta, 6.1, 7.3); p.gy = tron(p.gy, -0.75, ng); p.gx = tron(p.gx, 0.7, ng); p.q += 0.03 * S(u * PI) - 0.06 * xung(ta, 6.1, 6.6) + 0.05 * rung(ta, 6.65, 15, 5)
        const Q = (this.Q = this.coc(ta)), a = (-Q[2] * PI) / 180, h = [11, 29]; this.nghien = p.rot + p.nhinRot
        const T = [Q[0] + h[0] * C(a) - h[1] * S(a), Q[1] + h[0] * S(a) + h[1] * C(a)], z = len(ta, 0.3, 0.35) * (1 - len(ta, 9.4, 0.25)); p.tay.P = phaTay(p.tay.P, { c: T, k: 0.8, dai: 48, tr: 1 }, z)
        const v = ta * 7; p.tay.T = phaTay(p.tay.T, { c: [-20 + 6 * C(v), -30 + 5 * S(v)], k: 1, dai: 54, tr: 1 }, khoang(ta, 7.5, 9.3, 0.3)); p.tay.T = phaTay(p.tay.T, { c: [-46, -30], k: 0.9 }, ng)
      },
      dung(x) {
        const g = truocTay(x, 'muc'), hoi = x.el(x.truoc, 'g'), m = x.vai.muc.m, che = cheVai(x, 'muc')
        return (ta, the) => {
          che(the.muc, ta > 5.95 || ta < 0.8 ? 1 : 0)
          const Q = this.Q, muc = ta < 5.02 ? tron(8, 0.2, kep(Q[2] / 30)) : 99; co(g, bung(ta, this.D), Q[0] + 17, Q[1] + 24); g.innerHTML = `<g transform="translate(${f(Q[0])} ${f(Q[1])})">${cocNuoc(Q[2], muc, this.nghien)}</g>`
          // "Khà": một luồng hơi mát phả ra.
          let d = ''; const [X, Y] = m.raSan(the.muc, [2, -44]); for (let i = 0; i < 8; i++) { const u = (ta - 6.32 - i * 0.075) / 0.95; if (u > 0 && u < 1) d += cham(f(X + 50 + (210 + 16 * (i % 3)) * (1 - (1 - u) ** 2)), f(Y - 20 - 34 * (i % 3) - 190 * u), f((24 + 26 * u + (i % 2) * 7) * kep(u / 0.15) * kep((1 - u) / 0.45)), M.trang) } hoi.innerHTML = d
        }
      },
    },
  })

  /* ================= 唱 ================= */
  /** Nốt nhạc, tâm ở giữa, cao chừng 100. n: 0 móc đơn, 1 móc đôi hai nốt, 2 nốt đen. */
  const notNhac = (n, m) => (n === 1 ? `<g transform="rotate(-20 -28 34)">${E(-28, 34, 17, 12.5, m)}</g><g transform="rotate(-20 32 24)">${E(32, 24, 17, 12.5, m)}</g>` + vach('M-13 30V-36L47-46V20', m, 7) + mien('M-16-38L50-49V-31L-16-20Z', m) : `<g transform="rotate(-20 -8 36)">${E(-8, 36, 19, 14, m)}</g>` + vach('M9 31V-46', m, 7) + (n ? '' : mien('M6-48C10-28 36-24 32 6C28-10 18-14 6-18Z', m)))
  const NOT = Array.from({ length: 15 }, (_, i) => { const t0 = [1.05, 1.45, 1.85, 2.25, 2.65, 3.4, 3.72, 4.04, 4.36, 4.68, 5, 5.32, 6.3, 6.6, 6.9][i], cao = t0 > 3 && t0 < 6; return { t0, cao, loai: [0, 1, 2, 0, 1][i % 5], mau: ['#dda033', '#d4607f', '#3b8279', '#5a8fb8', '#8a4a7c'][i % 5], g: 12 * S(i * 2.3), cy: cao ? 1 : 0.35 + 0.14 * (i % 3), cx: 0.84 + 0.08 * (i % 3) } })
  const CAO = (t) => khoang(t, 3.3, 5.75, 0.35)
  MAT15.唱 = (t) => {
    const r = S(t * 38) * CAO(t) * khoang(t, 4, 5.6, 0.2), h = doiMieng(t, [[0, 'kin'], [1, 'ha'], [1.6, [9, 0, -6, 9, 1, 0, 0]], [2, 'ha'], [2.4, [9, 0, -7, 10, 1, 0, 0]], [2.95, 'mim'], [3.35, 'hato', 0.3], [5.8, 'kin'], [6.25, 'ha'], [6.9, 'cuoito', 0.25], [8.4, 'cuoi']])
    return ma(0.9 * khoang(t, 1.2, 8.3, 0.5)) + veMieng(h.map((v, i) => (i === 3 ? v + 1.2 * r : i === 0 ? v + 0.5 * r : v)), 0, -42, 1.65, t)
  }
  Object.assign(CANH, {
    唱: {
      lon: 5.9, dat: 920, D: 9, vai: VAI1('唱', { x: 400, them: ['matdien 唱', 'micro P -34 cham'] }),
      dien: ['0.5 muc nhin xuongphai', '0.95 muc nhin ta', '1 muc mat vui 2', '3 muc mat ngu 3', '6 muc mat vui 0.9', '6.9 muc nhin trenphai', '7.4 muc nhin ta', '7.5 muc mat vui 1.2'],
      sua(the, ta, vai) {
        const p = the.muc, c = CAO(ta), h = khoang(ta, 1, 7.6, 0.4), r = S(ta * 38) * khoang(ta, 4, 5.6, 0.2), nh = S(ta * 6.6)
        nanMuc(vai.muc.m, { maT: 0.18 * c, maP: 0.18 * c, bung: 0.25 * khoang(ta, 2.9, 3.6, 0.2) })
        // Đoạn thường thì lắc lư, đoạn cao thì nhón hẳn chân lên, rung cả người.
        p.gx = tron(p.gx, 0.35, h); p.gy = tron(p.gy, -0.55, c); p.nhinRot *= 0.5; p.rot += 3.6 * nh * h * (1 - c) - 5 * c + 0.4 * r; p.q += 0.02 * Math.abs(nh) * h * (1 - c) + 0.05 * khoang(ta, 2.95, 3.35, 0.15) - 0.055 * c + 0.006 * r; const nhon = 13 * c; p.dy -= nhon
        p.chan = (i, [a, b]) => [a * (1 - 0.16 * c), b + nhon * 0.94]
        p.tay.P = phaTay(p.tay.P, { c: [30, -17 + 0.4 * r], k: 1.25, dai: 46 }, len(ta, 0.3, 0.4) * (1 - len(ta, 8.5, 0.35)))
        p.tay.T = phaTay(p.tay.T, { c: [-48 - 5 * nh, -40 - 7 * nh], k: 0.9 }, h); p.tay.T = phaTay(p.tay.T, { c: [-52 + 2.5 * S(ta * 5), -108 + 0.8 * r], k: 0.6, dai: 72 }, c)
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), m = x.vai.muc.m, n = NOT.map((q) => { const e = el(g, 'g'); e.innerHTML = notNhac(q.loai, q.mau); return e })
        return (ta, the) => {
          const [X, Y] = m.raSan(m.the(), [14, -46])
          NOT.forEach((q, i) => { const u = (ta - q.t0) / (q.cao ? 2.5 : 2.4), e = n[i]; if (u <= 0 || u >= 1) { e.style.display = 'none'; return } e.style.display = ''; const v = u
            const xx = X + 30 + 400 * v, yy = Y - (q.cao ? 350 * v ** 0.75 : 170 * v) + (i % 2 ? -1 : 1) * 78 * muot(v * 2) + 16 * S(u * 9 + i), k = nay(kep(u / 0.14)) * kep((1 - u) / 0.12) * tron(0.6, q.cao ? 1.7 : 1.35, muot(v * 1.6))
            e.setAttribute('transform', `translate(${f(kep(xx, 0, 910))} ${f(Math.max(yy, 130))}) rotate(${f(q.g + 10 * S(ta * 5 + i))}) scale(${tram(k)})`) })
        }
      },
    },
  })

  /* ================= 笑 ================= */
  const CU = (t) => khoang(t, 1.15, 2.35, 0.12) + khoang(t, 3.5, 6.2, 0.14)
  MAT15.笑 = (t) => {
    const nin1 = khoang(t, 1.3, 2.5, 0.12), cuoi1 = khoang(t, 4.7, 7.5, 0.2), u = muot((t - 3.6) / 0.95), ru = S(t * 30)
    let h; if (t < 3.55) h = doiMieng(t, [[0, 'kin'], [1.2, [5.5, 0, 0.4, 0.4, 0, 0, 0]], [2.5, 'hau', 0.1], [2.85, 'kin']]).map((v, i) => (i === 0 ? v + 1.2 * ru * nin1 : i === 1 ? v + 0.8 * S(t * 23) * nin1 : v))
    // Mép miệng cong dần lên, tới lúc không nín được nữa thì bật ra cười.
    else { const a = [tron(4.5, 9.2, u), tron(1.2, -3.4, u), tron(-0.6, 2.4, u), tron(-0.6, 2.4, u), 0, 0, 0], v = nay((t - 4.6) / 0.22); h = a.map((q, i) => tron(q, [11, -5, -3.4, 11 + 1.6 * S(t * 19) * cuoi1, 1, 1, 0][i], v)); if (t > 7.5) h = h.map((q, i) => tron(q, [9.5, -3.4, 2.2, 2.2, 0, 0, 0][i], muot((t - 7.5) / 0.3))) }
    return ma(0.45 * nin1 + khoang(t, 3.9, 8.7, 0.6), 24, -50, 7) + veMieng(h, 0, -40, 1.6, t)
  }
  Object.assign(CANH, {
    笑: {
      lon: 6.3, dat: 918, D: 9.2, vai: { muc: { ai: 'mucmieng', x: 378, them: ['matdien 笑', 'mohoi 1.45 2.5'] }, long: { ai: 'longvu', x: 900, y: 850, lon: 0.4, rieng: 1 } },
      dien: ['0.6 muc nhin phai', '1.2 muc mat hoang 0.4', '1.5 muc mat chat 0.95', '1.2 muc nhin ta', '2.5 muc mat do 0.75', '2.45 long nhin ta', '2.7 long mat lo 0.55', '3.25 long nhin muc', '3.3 long mat gian 1', '3.4 muc nhin phai', '3.65 muc nhin ta', '4 muc mat trang 4.9', '0.6 long nhin muc', '6.3 long nhin muc', '6.5 long mat vui 1.8'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.long, c1 = khoang(ta, 1.2, 2.35, 0.15), c2 = khoang(ta, 3.55, 6.3, 0.2), vo = khoang(ta, 4.65, 7.4, 0.2), ru = S(ta * 19)
        nanMuc(vai.muc.m, { maT: 0.75 * khoang(ta, 1.35, 2.5, 0.2), maP: 0.75 * khoang(ta, 1.35, 2.5, 0.2) + 0 })
        p.nhinRot *= 0.4; p.dx += 0.7 * S(ta * 46) * c1 + 0.9 * S(ta * 34) * c2 * (1 - vo); p.rot += -6 * c1 - 6 * c2 * (1 - 0.6 * vo) + 3 * S(ta * 6.3) * vo; p.q += -0.05 * c1 + (0.035 * ru + 0.02) * vo - 0.07 * xung(ta, 4.5, 4.85) + 0.07 * rung(ta, 2.55, 16, 6); p.dy -= 5 * Math.abs(S(ta * 9.5)) * vo
        // Nín cười: hai tay ép sát người. Cười rồi: ôm bụng.
        for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * 38, -20], k: 0.6, dai: 40 }, c1); p.tay[t] = phaTay(p.tay[t], { c: [s * 9, -20 + 1.5 * ru], k: 1.2, dai: 56, tr: 1 }, khoang(ta, 4.7, 7.6, 0.25)) }
        // Cọng lông bay vào, ngả đầu cù vào mạn sườn, rút ra ngó, rồi cù tiếp.
        const cu1 = khoang(ta, 0.95, 2.45, 0.28), cu2 = khoang(ta, 3.3, 6.35, 0.3), cu = Math.max(cu1, cu2), vao = nay((ta - 0.35) / 0.5), m = vai.long.m; q.hien = vao > 0 ? Math.min(1, muot((9 - ta) / 0.3)) : 0; q.nhinRot = 0; q.dat = 0
        m.x = tron(1180, 806, vao) + tron(0, 98, cu) + 7 * S(ta * 2.3) * (1 - cu); m.y = tron(800, 712 - (cu2 > cu1 ? 14 : 0), cu) - 14 * Math.abs(S(ta * 2.6)) * (1 - cu); q.rot = tron(9 + 4 * S(ta * 2.1), -73, cu) + 13 * S(ta * 25) * CU(ta); q.q += 0.03 * S(ta * 25 + 1) * CU(ta)
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), m = x.vai.muc.m, che = cheVai(x, 'muc')
        return (ta, the) => { che(the.muc); const [X, Y] = m.raSan(the.muc, [36, -34]); let d = ''; const c = CU(ta), n = vong(ta, 0.42) / 0.42
          // Vạch rung nho nhỏ ở chỗ bị cù, và mấy vạch cười quanh đầu.
          if (c > 0.05) d += toe(X, Y - 18, n, { n: 4, r: 40, d: 42, w: 9 * c, g0: -110, g1: -20 }); const v = khoang(ta, 4.7, 7.4, 0.2), w = vong(ta, 0.66) / 0.66; if (v > 0.05) { const H = m.raSan(the.muc, [0, -84]); d += toe(H[0], H[1], w, { n: 4, r: 235, d: 48, w: 12 * v, g0: -168, g1: -128 }) + toe(H[0], H[1], w, { n: 4, r: 235, d: 48, w: 12 * v, g0: -52, g1: -12 }) }
          g.innerHTML = d }
      },
    },
  })

  /* ================= 哭 ================= */
  const VOI = (t) => Math.min(khoang(t, 1.35, 5.85, 0.3) + khoang(t, 7, 9.6, 0.25), 1)
  const VUNG = (t) => (0.16 * len(t, 1.8, 0.6) + 0.6 * muot((t - 2) / 3.6) + 0.24 * muot((t - 7.1) / 1.6)) * (1 - muot((t - 9.75) / 0.35))
  MAT15.哭 = (t) => {
    const k = VOI(t), nac = S(t * 17) * k
    const h = doiMieng(t, [[0, 'kin'], [0.55, [6, 1.6, -1.4, -1.4, 0, 0, 0]], [1.25, 'khocto', 0.2], [5.9, [5.5, 1.6, -1.4, -1.4, 0, 0, 0], 0.25], [6.45, 'hau', 0.12], [6.95, 'khocto', 0.2], [9.6, 'meo', 0.2]]).map((v, i) => (i === 3 ? v + 1.4 * nac : i === 1 && t > 0.5 && t < 1.3 ? v + 0.7 * S(t * 34) : v))
    return ma(0.8 * khoang(t, 1.2, 9.6, 0.5), 25, -47, 6, '#c9505f') + veMieng(h, 0, -40, 1.7, t)
  }
  /** Vòi nước cong từ (x0, y0), sang bên s, rơi tới y1. u: đã phun xa tới đâu, k: to nhỏ. */
  const voiNuoc = (x0, y0, s, xa, cao, y1, u, k, t) => {
    if (k < 0.02 || u < 0.02) return ''; const h = y1 - y0, b = -(cao * 2 + 2 * Math.sqrt(cao * (cao + h))), P = (v) => [x0 + s * xa * v, y0 + b * v + (h - b) * v * v], L = [], R = [], n = 18
    for (let i = 0; i <= n; i++) { const v = (i / n) * u, a = P(v), c = P(v + 0.01), l = Math.hypot(c[0] - a[0], c[1] - a[1]), w = (9 + 15 * v + 2.5 * S(v * 22 - t * 24)) * k, nx = -(c[1] - a[1]) / l, ny = (c[0] - a[0]) / l; L.push(`${f(a[0] + nx * w)} ${f(a[1] + ny * w)}`); R.unshift(`${f(a[0] - nx * w)} ${f(a[1] - ny * w)}`) }
    let g = ''; for (let i = 0; i < 5; i++) { const v = vong(t * 0.95 + i / 5, 1); if (v < u) { const a = P(v), c = P(Math.min(u, v + 0.07)); g += `M${f(a[0])} ${f(a[1])}L${f(c[0])} ${f(c[1])}` } }
    const e = P(u); return mien(`M${L.join('L')}L${R.join('L')}Z`, NUOC, `stroke="${NUOC}" stroke-width="4" stroke-linejoin="round"`) + vach(g, '#d3ecf7', 6 * k) + (u > 0.95 ? [0, 1, 2, 3].map((i) => { const v = vong(t * 2.1 + i / 4, 1), z = i % 2 ? 1 : -1; return giotNho(e[0] + z * (16 + 46 * v), y1 - 74 * v * (1 - v) * 2, 10 * k * (1 - v), NUOC) }).join('') : '')
  }
  /** Vịt giấy gấp, mũi quay sang trái, mớn nước ở y = 0. */
  const vitGiay = mien('M-62-22L34-30L74-62L58 4L30 26H-34Z', M.trang) + mien('M-62-22L-8-8L30 26H-34Z', '#e6e0d2') + mien('M34-30L74-62L58 4L-8-8Z', '#f3eee2') + mien('M-62-22L-46-78L-20-96L-24-58L-26-18Z', M.trang) + mien('M-46-78L-20-96L-24-58Z', '#e6e0d2') + mien('M-46-78L-20-96L-74-72Z', M.nghe) + cham(-35, -76, 4.6, M.muc)
  const MUC_NUOC = 900
  Object.assign(CANH, {
    哭: {
      lon: 6.6, dat: 892, D: 10.2, vai: VAI1('哭'),
      dien: ['0.4 muc mat long 0.9', '1.25 muc mat chat 4.65', '5.9 muc mat long 1.05', '6.1 muc nhin vit15', '6.9 muc nhin ta', '6.95 muc mat chat 2.75', '9.7 muc mat buon 0.4'],
      sua(the, ta, vai) {
        const p = the.muc, ng = len(ta, 0.4, 0.4) * (1 - len(ta, 9.75, 0.35)), k = VOI(ta), nac = S(ta * 17)
        nanMuc(vai.muc.m, { maT: 0.28 * k, maP: 0.28 * k, bung: 0.3 * ng })
        // Ngồi bệt: người lún xuống, chân xoè ra hai bên.
        p.nhinRot *= 0.5; p.q += 0.1 * ng + (0.02 + 0.02 * nac) * k - 0.05 * xung(ta, 1.05, 1.45) - 0.08 * xung(ta, 6.4, 6.62) + 0.012 * S(ta * 34) * khoang(ta, 0.6, 1.25, 0.1); p.rot += 2.6 * S(ta * 4.2) * k; p.gy = tron(p.gy, -0.45, k); p.dy += 3 * ng; p.dat = 1 - len(ta, 1.8, 0.4)
        p.chan = (i, [a, b]) => [a * (1 + 0.55 * ng) + 2.4 * S(ta * 13 + i * 2) * k, b + (Math.abs(i - 2) === 2 ? -1 : 1.5) * ng]
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (49 + 3 * S(ta * 12 + s)), -15 + 5 * S(ta * 12 + s)], k: 0.7, dai: 44 }, ng)
      },
      dung(x) {
        const sau = x.el(x.sau, 'g'), voi = x.el(x.truoc, 'g'), truoc = x.el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          const p = the.muc, v = VUNG(ta), k = VOI(ta), day = MUC_NUOC - 52 * v, rx = 452 * v ** 0.26 * kep(v / 0.03), ry = 74 * v ** 0.75, song = 3 * S(ta * 5) * k
          sau.innerHTML = v > 0.01 ? E(512, MUC_NUOC - 6 - 18 * v, rx, ry + song, '#8cc7e6') : ''
          let d = ''; const t0 = ta < 6.5 ? 1.35 : 7, u = len(ta, t0, 0.42) ** 1.4
          for (const s of [-1, 1]) { const [X, Y] = m.raSan(p, [p.gx * 6.8 + s * 19, -65 + p.gy * 6.4]); d += voiNuoc(X, Y, s, 222 + 10 * S(ta * 3 + s), 92 + 14 * S(ta * 8.5), MUC_NUOC - 14, u, k, ta) } voi.innerHTML = d
          // Nước dâng: lớp trước che chân, có vịt giấy nổi lềnh bềnh trôi qua.
          let n = ''; if (v > 0.01) { const y = day + 30, W = rx * 0.985; let q = ''; for (let i = 0; i <= 24; i++) { const a = -1 + i / 12; q += `${i ? 'L' : 'M'}${f(512 + W * a)} ${f(y - 8 * v + 34 * v * Math.sqrt(Math.max(0, 1 - a * a)) * 0 + 5 * S(a * 13 + ta * 5.5) * v * (1 - a * a))}` } q += `A${f(W)} ${f(ry * 0.86)} 0 0 1 ${f(512 - W)} ${f(y - 8 * v)}Z`
            const vx = 752 - 26 * S((ta - 4.6) * 0.9), z = nay((ta - 4.45) / 0.45) * muot((9.75 - ta) / 0.3), ngoi = 46 * (1 - nay((ta - 4.5) / 0.6))
            if (z > 0.01) n += `<g transform="translate(${f(vx)} ${f(y - 12 + ngoi + 5 * S(ta * 3.1))}) rotate(${f(6 * S(ta * 2.6))}) scale(${tram(z * 1.45)})">${vitGiay}</g>`
            n += mien(q, NUOC) + vach(`M${f(512 - W * 0.62)} ${f(y + 26 * v)}h${f(70 * v)}M${f(512 + W * 0.2)} ${f(y + 36 * v)}h${f(96 * v)}M${f(512 - W * 0.2)} ${f(y + 46 * v)}h${f(50 * v)}`, '#cbe8f5', 6 * v) } truoc.innerHTML = n
        }
      },
    },
  })
  /* ================= 饮 ================= */
  const san15 = (cha, y = 806) => { const g = el(cha, 'g'); g.innerHTML = hop(-20, y, 1044, 1044, 0, NEN); return (h) => { g.style.opacity = tram(kep(h)) } }
  /** Lon nước nhìn ngang: gốc ở mép phải miệng lon, thân nằm bên trái và bên dưới. mo: khoen đã bật chưa. */
  const LON_MAU = '#e08a3c'
  const lonNuoc = (mo) => mien(goc([[-16, 0, 2], [0, 0, 2], [2.5, 4, 2], [2.5, 26, 2], [0, 30, 2], [-16, 30, 2], [-18.500, 26, 2], [-18.500, 4, 2]]), LON_MAU, vienGiay(2.4)) + mien('M-18.500 13C-13 8-6 19 2.500 12V20C-6 27-13 16-18.500 21Z', M.trang) + hop(-16, -0.6, 0, 2.2, 1, '#d5dadb') + hop(-16, 28, 0, 30.4, 1, '#b9c0c2') + vach('M-14.500 6V24', '#f4bf84', 1.8) + (mo > 0 ? vach(`M-8-.500L${f(-8 - 5 * C(mo * 1.4))} ${f(-0.5 - 5.5 * S(mo * 1.4))}`, '#aeb7ba', 2) : vach('M-11-1.200H-5', '#aeb7ba', 1.8))
  /** Lon nhìn từ đáy, lúc nằm lăn: tâm ở (0, 0). */
  const lonLan = (g) => `<g transform="rotate(${f(g)})">${cham(0, 0, 48, LON_MAU, `stroke="${GIAY}" stroke-width="6" paint-order="stroke"`) + cham(0, 0, 40, '#d5dadb') + `<circle r="30" fill="none" stroke="#aeb7ba" stroke-width="4"/>` + E(0, -12, 9, 13, '#aeb7ba') + E(0, -12, 4, 7, '#d5dadb') + vach('M-10 14Q0 22 10 14', '#aeb7ba', 4)}</g>`
  /** Lon to cỡ một phần ba mực, có mắt: cùng gốc toạ độ với lonNuoc (mép phải miệng lon). */
  const lon24 = (mo) => `<g transform="scale(1.35)">${lonNuoc(mo) + [-12.5, -3.5].map((X) => cham(X, 8, 2.9, M.trang) + cham(X, 8.3, 1.7, M.muc)).join('') + vach('M-10.5 11.6Q-8 14 -5.5 11.6', M.muc, 1.1)}</g>`
  Object.assign(NHAN_VAT, {
    maynuoc: vat('Máy bán nước', 74, 130, goc([[-36, -130, 7], [36, -130, 7], [37, 0, 3], [-37, 0, 3]]), { x: 12, y: -113.5, to: 1.7 }, () => [
      { lop: 'than', thu: 0, goc: [0, -60], ve: hop(-31, -100, 14, -34, 3, '#dcebe6') + [[-24, '#e08a3c'], [-13.500, '#5a8fb8'], [-3, '#5b8a4c'], [7.500, '#d4607f']].map(([X, m], i) => [-80, -59, -38].map((Y, j) => { const c = ['#e08a3c', '#5a8fb8', '#5b8a4c', '#d4607f'][(i + j) % 4]; return hop(X - 3.6, Y - 13, X + 3.6, Y, 1.6, c) + hop(X - 2.8, Y - 14, X + 2.8, Y - 12.4, 0.6, '#aeb7ba') + (i ? '' : vach(`M-30 ${Y + 1.4}H13`, '#9fb9b6', 1.6)) }).join('')).join('') },
      { lop: 'than', thu: 1, goc: [25, -70], ve: hop(18.500, -96, 32, -72, 2.5, '#f3d9a4') + hop(23.800, -91, 26.600, -77, 1.2, M.muc) + [-63, -53, -43].map((y, i) => cham(25.2, y, 3.4, ['#f2b632', M.trang, '#7cc0e4'][i])).join('') },
      { lop: 'than', thu: 1, goc: [0, -16], ve: hop(-29, -27, 30, -8, 3.5, '#5c1a14') + hop(-29, -27, 30, -21, 2.5, '#8c2a22') },
    ], { mau: { mau: '#c93a2e' } }),
  })
  const TU = [4.75, 5.2, 5.65, 6.1], XL = [[2.12, 266], [3.05, 560]]
  MAT15.饮 = (t) => {
    const nh = TU.reduce((a, g) => a + xung(t, g, g + 0.38), 0), uong = khoang(t, 4.45, 6.6, 0.2)
    const h = doiMieng(t, [[0, 'kin'], [1.95, 'hau', 0.12], [2.7, 'cuoi'], [3.95, 'hau', 0.1], [4.35, [4.5, 0, -3.4, 4, 0, 0, 0]], [6.65, 'mim', 0.12], [7.05, [10, 0, -8, 13, 1, 0, 0], 0.2], [7.95, 'cuoito', 0.25], [8.9, 'cuoi']])
    return ma(0.85 * khoang(t, 7, 9.2, 0.3)) + veMieng(h.map((v, i) => (i === 3 ? v - 1.6 * nh * uong : v)), -10 * uong, -41 + 6 * uong, 1.5, t)
  }
  Object.assign(CANH, {
    饮: {
      lon: 5.25, dat: 892, D: 9.6, vai: { may: { ai: 'maynuoc', x: 268, y: 890, lon: 1.18 }, muc: { ai: 'mucmieng', x: 750, them: ['matdien 饮'] } },
      dien: ['0.4 muc nhin may', '0.5 may nhin muc', '1.25 may mat tron 0.35', '1.65 may mat vui 0.5', '2.1 muc nhin xuongtrai', '2.1 may nhin xuongphai', '3.6 muc nhin xuongtrai', '4 muc mat tron 0.35', '3.9 may nhin muc', '4.6 muc mat ngu 1.95', '6.65 muc mat tron 0.35', '7 muc nhin ta', '7.05 muc mat vui 0.95', '7.4 may mat vui 1.7', '8 muc nhin may', '8.3 muc nhin ta', '8.35 muc mat vui 1.1'],
      /** Lon trong tay: mép miệng lon x y, góc nghiêng. */
      lonTay: (t) => { const [a, b, g] = moc(t, [[0, -22, -45.5, 5], [3.2, -22, -45.5, 5], [3.65, -33, -43, 0], [4.35, -33, -43, 0], [4.7, -16, -34, 42], [6.55, -16, -33, 108], [7, -35, -54, 0], [9.6, -35, -54, 0]]); return [a, b, g] },
      sua(the, ta, vai) {
        const p = the.muc, q = the.may, ng = khoang(ta, 4.4, 6.8, 0.35), n = TU.find((g) => ta >= g && ta < g + 0.42), u = n === undefined ? 0 : (ta - n) / 0.42, no1 = TU.reduce((a, g) => a + muot((ta - g) / 0.4), 0) / 4
        nin(vai.may.m, q, ta, this.D, 0); q.dx += 0.5 * S(ta * 52) * khoang(ta, 1.45, 2.05, 0.1); q.q += 0.035 * rung(ta, 2.08, 19, 6) + 0.02 * rung(ta, 1.25, 22, 7); q.dat = 0
        nanMuc(vai.muc.m, { bung: 0.54 * no1 * (1 - len(ta, 9.15, 0.35)), nuot: S(u * PI), nuotY: tron(-38, -26, u) })
        p.nhinRot *= 0.4; p.rot += 9 * ng + 3 * xung(ta, 7, 8); p.gy = tron(p.gy, -0.75, ng); p.gx = tron(p.gx, -0.7, ng); p.q += 0.03 * S(u * PI) - 0.05 * xung(ta, 6.95, 7.4) + 0.07 * khoang(ta, 2.9, 3.5, 0.25); p.rot -= 7 * khoang(ta, 2.85, 3.5, 0.25)
        p.tay.P = phaTay(p.tay.P, THE_TAY.ep(1), khoang(ta, 4.3, 7, 0.3))
        // Đồng xu: tay trái đưa vào khe.
        const X = vai.may.m.x + 25 * vai.may.m.s, Y = vai.may.m.y - 84 * vai.may.m.s, o = len(ta, 0.72, 0.45), P0 = vai.muc.m.raSan(p, [-52, -46]); this.xu = [tron(P0[0], X + 16, o) + 6 * S(o * PI), tron(P0[1], Y, o) - 40 * S(o * PI)]
        p.tay.T = phaTay(p.tay.T, { c: [-49, -42], k: 0.9 }, khoang(ta, 0.25, 1.9, 0.3)); tayToi(vai, the, 'muc', 'T', [this.xu[0] + 14, this.xu[1] + 8], khoang(ta, 0.6, 1.75, 0.35), { k: 0.5 })
        // Nhặt lon, cầm lon.
        tayToi(vai, the, 'muc', 'T', [XL[1][1] + 6, 812], khoang(ta, 2.85, 3.3, 0.22), { k: 0.5 })
        const L = this.lonTay(ta), a = (L[2] * PI) / 180, uo = khoang(ta, 4.5, 6.7, 0.3), h = [tron(-12, 14, uo), tron(34, 31, uo)]; this.L = L; p.tay.T = phaTay(p.tay.T, { c: [L[0] + h[0] * C(a) - h[1] * S(a), L[1] + h[0] * S(a) + h[1] * C(a)], k: tron(0.8, -0.9, uo), dai: 46, tr: ta < 7 ? 1 : undefined }, len(ta, 3.18, 0.2) * (1 - len(ta, 9.2, 0.25)))
        p.q += 0.06 * xung(ta, 3.8, 4.05) - 0.05 * xung(ta, 4.02, 4.3)
      },
      dung(x) {
        const s = san15(x.sau), lan = x.el(x.truoc, 'g'), cam = truocTay(x, 'muc'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m, che = cheVai(x, 'muc'); for (const k of ['may', 'muc']) x.vai[k].m.bong.style.fill = NEN_DAM
        return (ta, the, { hien }) => {
          s(hien); che(the.muc, ta > 6.9 || ta < 4.3 ? 1 : 0); let d = ''
          // Đồng xu, rồi "ting" ở khe.
          const kx = nay((ta - 0.3) / 0.3) * (1 - kep((ta - 1.2) / 0.08)); if (kx > 0.02) d += `<g transform="translate(${f(this.xu[0])} ${f(this.xu[1])}) scale(${tram(kx * tron(1, 0.75, len(ta, 1.05, 0.12)))} ${tram(kx)})">${cham(0, 0, 30, '#e6b23a', `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + '<circle r="21" fill="none" stroke="#b57c1f" stroke-width="4"/>' + vach('M0-9V9', '#b57c1f', 6)}</g>`
          d += toe(this.xu[0] - 16, this.xu[1], (ta - 1.2) / 0.32, { n: 7, r: 26, d: 46, w: 9 })
          // Lon to bật ra khỏi khay, lộn một vòng rồi đứng dậy bên chân mực.
          const u = kep((ta - XL[0][0]) / (XL[1][0] - XL[0][0])), e = 1 - (1 - u) ** 1.8, K = m.s; let l = ''
          if (ta > 1.95 && ta < 3.2) { const r = nay((ta - 1.95) / 0.16), LX = tron(XL[0][1] + 20, XL[1][1], e), LY = tron(800, 796, kep(u * 3)) - 90 * Math.abs(S(u * 2 * PI)) * (1 - u * 0.6); l = E(LX, 896, 70 * r, 10, NEN_DAM) + `<g transform="translate(${f(LX)} ${f(LY)}) rotate(${f(360 * e)}) scale(${tram(K * r)}) translate(10.8 -20.25)">${lon24(0)}</g>` } lan.innerHTML = l
          d += toe(266, 800, (ta - 2.08) / 0.3, { n: 7, r: 62, d: 44, w: 10 })
          const kl = (ta >= 3.2 ? 1 : 0) * muot((this.D - 0.15 - ta) / 0.3), L = this.L; co(cam, kl, L[0] - 11, L[1] + 20); cam.innerHTML = `<g transform="translate(${f(L[0])} ${f(L[1])}) rotate(${f(L[2])})">${lon24(nay((ta - 4) / 0.12))}</g>`
          // Bật nắp "xì": bọt và giọt phun lên.
          const [MX, MY] = m.raSan(the.muc, [L[0] - 11, L[1] - 4]), xi = (ta - 4) / 0.6; d += toe(MX, MY, (ta - 4) / 0.35, { n: 6, r: 24, d: 66, w: 10, g0: -160, g1: -20 }); if (xi > 0 && xi < 1) for (let i = 0; i < 9; i++) { const a = (-90 + (i - 4) * 13) * PI / 180, v = 1 - (1 - xi) ** 2, R = (120 + 50 * ((i * 3) % 4)) * v; d += cham(f(MX + C(a) * R), f(MY + S(a) * R + 40 * xi * xi), f((13 + (i % 3) * 6) * kep((1 - xi) * 1.6)), i % 3 ? M.trang : NUOC_NHAT) }
          const [KX, KY1] = m.raSan(the.muc, [2, -44]); for (let i = 0; i < 7; i++) { const w = (ta - 7.1 - i * 0.07) / 0.8; if (w > 0 && w < 1) d += cham(f(KX + 178 + 36 * (1 - (1 - w) ** 2) + 8 * (i % 3)), f(KY1 - 20 - 30 * (i % 3) - 170 * w), f((18 + 22 * w) * kep(w / 0.15) * kep((1 - w) / 0.45)), M.trang) }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 含 ================= */
  /** Viên kẹo tròn bán kính r, có xoáy; toi: 1 là nhìn qua lớp da má. */
  const keoTron = (r, toi = 0, g = 0) => `<g transform="rotate(${f(g)}) scale(${tram(r / 10)})">${toi ? cham(0, 0, 10, '#8a3a56') + vach('M0 0C2-4 7-2 5 3C3 8-5 7-6 1C-7-5-1-9 5-7', '#c76a89', 2) : cham(0, 0, 10, HONG, vienGiay(2)) + vach('M0 0C2-4 7-2 5 3C3 8-5 7-6 1C-7-5-1-9 5-7', M.trang, 2.1)}</g>`
  /** Viên kẹo đang ở má nào: -1 má trái, 1 má phải. */
  const LANKEO = (t) => moc(t, [[0, 0], [1.42, 0], [1.72, -1], [3.2, -1], [3.72, 1], [5.05, 1], [5.35, -1], [5.65, 1], [5.95, -1], [6.25, 0], [7.55, 0], [7.85, -1], [9.6, -1]])[0]
  const HE = (t) => khoang(t, 6.3, 7.5, 0.2)
  MAT15.含 = (t) => {
    const u = LANKEO(t), trong = khoang(t, 1.42, 9.3, 0.1), h = doiMieng(t, [[0, 'kin'], [0.8, 'hato'], [1.4, 'mim', 0.12], [6.3, [9.5, -1, -7, 11, 1, 0, 0], 0.18], [7.5, 'mim', 0.12], [7.9, 'cuoi']]), giua = trong * (1 - kep(Math.abs(u) * 1.6)) * (1 - HE(t))
    return ma(0.8 * khoang(t, 7.7, 9.2, 0.3)) + veMieng(h, 5 * u * trong, -40 - 1.5 * giua, 1.6 + 0.25 * giua, t) + (HE(t) > 0.05 ? `<g transform="translate(0 -33.500) scale(${tram(HE(t))})">${keoTron(6.4, 0, 20)}</g>` : '')
  }
  Object.assign(CANH, {
    含: {
      lon: 6.6, dat: 916, D: 9.7, vai: VAI1('含'),
      dien: ['0.35 muc nhin phai', '0.8 muc nhin ta', '1.4 muc mat vui 0.35', '3.3 muc mat tron 0.35', '6.3 muc mat vui 1.05', '7.9 muc nhin ta', '7.95 muc mat vui 1.45'],
      sua(the, ta, vai) {
        const p = the.muc, u = LANKEO(ta), k = khoang(ta, 1.42, 9.35, 0.12), nhanh = khoang(ta, 5.05, 6.2, 0.1), d = khoang(ta, 1.65, 6.1, 0.2)
        nanMuc(vai.muc.m, { maT: 1.15 * kep(-u) * k, maP: 1.15 * kep(u) * k })
        p.gx = tron(p.gx, 0.75 * u, d); p.gy = tron(p.gy, 0.55, d * Math.abs(u)); p.nhinRot *= 0.3; p.rot += 4.5 * u * k * (1 - 0.4 * nhanh) ; p.q += -0.04 * xung(ta, 0.75, 1.3) + 0.06 * rung(ta, 1.42, 17, 6) + 0.03 * (1 - Math.abs(u)) * d
        const o = len(ta, 0.75, 0.5), P = (this.K = [tron(47, 6, o), tron(-46, -38, o) - 8 * S(o * PI)]); p.tay.P = phaTay(p.tay.P, { c: [P[0] + 7, P[1] + 5], k: 0.9, dai: 48, tr: 1 }, khoang(ta, 0.2, 1.75, 0.3))
        // Khoe viên kẹo còn nguyên: hai tay xoè ra.
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 52, -56 + 2 * S(ta * 9)], k: 0.9, dai: 50 }, HE(ta))
      },
      dung(x) {
        const g = truocTay(x, 'muc'), da = el(x.vai.muc.m.gThan, 'g'), che = cheVai(x, 'muc')
        return (ta, the) => {
          che(the.muc); const k = nay((ta - 0.3) / 0.3) * (1 - kep((ta - 1.34) / 0.08)); g.innerHTML = k > 0.02 ? `<g transform="translate(${f(this.K[0])} ${f(this.K[1])}) scale(${tram(k)})">${keoTron(9.4, 0, -20)}</g>` : ''
          const u = LANKEO(ta), v = khoang(ta, 1.5, 9.35, 0.12) * kep(Math.abs(u) * 2 - 0.5); da.innerHTML = v > 0.02 ? `<g opacity="${tram(v)}" transform="translate(${f(u * 32)} -45)">${keoTron(8.6, 1, u * 150)}</g>` + vach(`M${f(u * 21)}-55Q${f(u * 17)}-45 ${f(u * 21)}-35`, '#5a5248', 1.6 * v) : ''
        }
      },
    },
  })

  /* ================= 吸 ================= */
  const TC = 9, PHONG = Array.from({ length: TC }, (_, i) => 1.35 + i * 0.36), KET = 4.65, POC = 6.45, LY = { x: 756, y: 900 }
  /** Giây t, viên thứ i đang ở đâu trong ống: 0 là đáy cốc, 1 là tới miệng. Viên cuối kẹt lại giữa đường. */
  const viTri = (i, t) => (i < TC - 1 ? kep((t - PHONG[i]) / 0.72) : t < POC ? 0.7 * muot((t - PHONG[i]) / 0.7) + 0.012 * S(t * 40) * khoang(t, KET, POC, 0.2) + 0.05 * muot((t - 5.6) / 0.8) : 0.75 + 0.25 * kep((t - POC) / 0.1))
  const HUT = (t) => khoang(t, 1.2, POC, 0.25), SUA = '#d9b083', TRAN = '#33201a'
  MAT15.吸 = (t) => {
    const ng = khoang(t, 0.7, 6.9, 0.25), n = khoang(t, 6.95, 8, 0.15), s = S(t * 14)
    if (ng > 0.5) return E(12.5, -42, 5.4 * ng, 6.2 * ng, '#c9505f') + E(12.5, -42, 3.4 * ng, 4.2 * ng, '#5c1a14')
    return ma(0.85 * khoang(t, 7.8, 9.2, 0.3)) + veMieng(doiMieng(t, [[0, 'kin'], [6.9, 'mim'], [8, 'cuoito', 0.22], [9.1, 'cuoi']]).map((v, i) => (i === 0 ? v + 0.9 * s * n : v)), -1.2 * s * n, -40 + Math.abs(s) * n, 1.55, t)
  }
  Object.assign(CANH, {
    吸: {
      lon: 6.2, dat: 904, D: 9.5, vai: VAI1('吸', { x: 346 }),
      dien: ['0.4 muc nhin phai', '1.6 muc nhin ongtrai', '2.8 muc mat vui 1.7', '4.7 muc nhin ongtrai', '4.75 muc mat tron 0.55', '5.3 muc mat chat 1.15', '6.45 muc mat hoang 0.75', '7.2 muc nhin ta', '7.2 muc mat ngu 0.75', '8 muc mat vui 1.2'],
      sua(the, ta, vai) {
        const p = the.muc, h = HUT(ta), k = khoang(ta, KET, POC, 0.2), manh = k * (0.55 + 0.45 * muot((ta - 5.2) / 0.8)), poc = khoang(ta, POC + 0.06, 7.95, 0.08), s = S(ta * 7) * khoang(ta, 6.95, 8, 0.15), ng = khoang(ta, 0.6, 6.9, 0.35)
        nanMuc(vai.muc.m, { maT: -(0.75 * h + 0.75 * manh) * (1 - poc) + poc * (0.75 - 0.25 * s), maP: -(0.75 * h + 0.75 * manh) * (1 - poc) + poc * (0.75 + 0.25 * s) })
        p.nhinRot *= 0.4; p.gx = tron(p.gx, 0.8, ng); p.rot += 5 * ng - 9 * manh + 4 * S(ta * 27) * 0.25 * manh; p.q += -0.02 * h - 0.055 * manh + 0.012 * S(ta * 17) * h * (1 - k) + 0.12 * rung(ta, POC + 0.05, 16, 4.5); p.dx += 0.5 * S(ta * 44) * manh - 3 * xung(ta, POC, POC + 0.5); p.rot -= 6 * xung(ta, POC, POC + 0.7)
        tayToi(vai, the, 'muc', 'P', [LY.x - 100, 760], len(ta, 0.35, 0.4) * (1 - len(ta, 9, 0.3)), { k: 0.55 }); p.tay.T = phaTay(p.tay.T, { c: [-46, -32 - 6 * manh], k: 0.9 }, h)
      },
      dung(x) {
        const ly = x.el(x.truoc, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m, id = maId('ly'), pi = document.createElementNS(NS, 'path')
        ly.innerHTML = `<clipPath id="${id}"><path d="M-112-236L-84 0H84L112-236Z"/></clipPath>` + E(LY.x, LY.y + 4, 110, 12, '#d2c4a8') + '<g></g>'
        return (ta, the) => {
          const k = bung(ta, this.D), uong = 0.62 * muot((ta - 1.5) / 4.8) + 0.05 * len(ta, POC, 0.2), p = the.muc, h = khoang(ta, 1.3, POC + 0.05, 0.12), rungL = 2 * S(ta * 44) * khoang(ta, 5.2, POC, 0.2)
          // Ống hút: từ đáy cốc lên khỏi nắp, gập lại rồi vào miệng. Buông miệng ra thì đầu ống bật lên.
          const [mx, my] = m.raSan(p, [12.5 + p.gx * 7.1, -42 + p.gy * 6.7]), bo = Math.max(1 - len(ta, 0.5, 0.35), len(ta, 6.85, 0.3)), X = LY.x + rungL, Q = [tron(mx - 4, X - 130, bo), tron(my, 520, bo)]
          const d = `M${f(X - 26)} ${LY.y - 22}L${f(X + 4)} 590Q${f(X + 9)} 540 ${f(X - 40)} ${f(tron(545, 520, bo))}L${f(Q[0])} ${f(Q[1])}`; pi.setAttribute('d', d); const L = pi.getTotalLength(), tai = (u) => pi.getPointAtLength(u * L)
          const muc = -205 + 180 * uong, nhap = 3 * S(ta * 6); let tr = ''; PHONG.forEach((t0, i) => { if (ta < t0) { const a = [[-56, -15], [-28, -13], [0, -15], [28, -13], [56, -15], [-42, -38], [-14, -37], [14, -38], [42, -37]][TC - 1 - i]; tr += cham(a[0], a[1], 14, TRAN) } }); for (const a of [[-62, -34], [66, -36], [30, -58]]) tr += cham(a[0], a[1], 14, TRAN)
          co(ly, k, LY.x, LY.y); ly.children[2].innerHTML = `<g transform="translate(${f(X)} ${LY.y})">${mien('M-112-236L-84-6Q-83 0-76 0H76Q83 0 84-6L112-236Z', '#f3ece0', `stroke="${GIAY}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"`)}<g clip-path="url(#${id})">${mien(`M-130 ${f(muc + nhap)}Q-60 ${f(muc - 8 - nhap)} 0 ${f(muc)}T130 ${f(muc - nhap)}V20H-130Z`, SUA)}</g></g>`
          const kq = (w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="butt" stroke-linejoin="round"/>`
          let o = kq(46, GIAY) + kq(38, HONG) + kq(29, '#fff4ee'); if (h > 0.05) o += `<path d="${d}" fill="none" stroke="${SUA}" stroke-width="27" stroke-dasharray="${f(L * kep((ta - 1.2) / 0.3))} 9999"/>`
          PHONG.forEach((t0, i) => { if (ta < t0) return; const u = viTri(i, ta); if (u >= 1) return; const a = tai(u); o += cham(f(a.x), f(a.y), i === TC - 1 ? 14.5 : 13, TRAN) + cham(f(a.x - 4), f(a.y - 5), 3, '#8a6a58') })
          // Phần ống nằm trong trà nhìn mờ đi, nắp vòm và thân cốc đè lên trên.
          const nap = `<g transform="translate(${f(X)} ${LY.y})">${tr}${vach('M-112-236L-84-6Q-83 0-76 0H76Q83 0 84-6L112-236', '#c9bda6', 6) + vach('M86-196L68-48', '#ffffff', 11, 'opacity=".75"') + hop(-122, -252, 122, -228, 10, HONG)}</g>`
          g.innerHTML = o + nap + toe(Q[0], Q[1], (ta - POC - 0.06) / 0.4, { n: 9, r: 40, d: 74, w: 13 }); co(g, k, LY.x, LY.y)
        }
      },
    },
  })

  /* ================= 呼 ================= */
  const KINH = '#7ba6c2', O = [452, 214, 972, 772], SUONG = [712, 500]
  /** Nét vẽ trên kính: [đường, bắt đầu, xong]. */
  const NETVE = [['M640 440L640 468', 4.05, 4.25], ['M784 440L784 468', 4.55, 4.75], ['M606 536C640 622 784 622 818 536', 5, 5.75]]
  MAT15.呼 = (t) => ma(0.7 * khoang(t, 6.6, 8.7, 0.3)) + veMieng(doiMieng(t, [[0, 'kin'], [0.75, 'hau', 0.2], [1.15, 'hato', 0.16], [2, 'kin'], [2.3, 'hau', 0.15], [2.65, [10.5, 0.5, -10, 13.5, 1, 0, 0], 0.16], [3.75, 'kin'], [4.1, 'liem', 0.15], [5.85, 'cuoito', 0.2], [8.4, 'cuoi']]), 6 * khoang(t, 0.7, 3.8, 0.25), -40, 1.6, t)
  Object.assign(CANH, {
    呼: {
      lon: 6, dat: 916, D: 9, vai: VAI1('呼', { x: 294 }),
      dien: ['0.4 muc nhin phai', '1.15 muc mat ngu 0.8', '2.65 muc mat ngu 1.05', '3.75 muc nhin phai', '5.85 muc nhin phai', '6.9 muc nhin phai', '7.1 muc mat nhayP 0.75', '8 muc mat vui 0.75'],
      sua(the, ta, vai) {
        const p = the.muc, ha = khoang(ta, 1.12, 2, 0.14) + khoang(ta, 2.62, 3.72, 0.14), hit = xung(ta, 0.6, 1.2) + 1.3 * xung(ta, 2.05, 2.68)
        nanMuc(vai.muc.m, { bung: 0.4 * hit, maT: 0.3 * hit, maP: 0.3 * hit }); const ve = khoang(ta, 3.75, 5.95, 0.3)
        p.nhinRot *= 0.4; p.gy = tron(p.gy, -0.35, ha + ve); p.rot += 7 * ha - 3.5 * hit + 5 * ve; p.q += -0.045 * hit + 0.02 * ha
        let B = null; const cho = (d, u) => { const q = DO_CANH.dt.doDuong(d); return q.tai(q.L * u) }
        for (let i = 0; i < 3; i++) { const [d, a, b] = NETVE[i]; if (ta <= b || i === 2) { const u = muot((ta - a) / (b - a)), P1 = cho(d, u), T = i ? cho(NETVE[i - 1][0], 1) : [610, 560], v = muot((ta - (i ? NETVE[i - 1][2] : 3.7)) / (a - (i ? NETVE[i - 1][2] : 3.7))); B = ta < a ? [tron(T[0], P1[0], v), tron(T[1], P1[1], v) - 26 * S(v * PI)] : P1; break } }
        this.but = B; tayToi(vai, the, 'muc', 'P', [B[0] + 2, B[1] + 12], khoang(ta, 3.6, 6.15, 0.3), { k: 0.45, chi: 1, tr: 1 }); p.tay.T = phaTay(p.tay.T, { c: [-36, -18 - 4 * hit], k: 0.8 }, khoang(ta, 0.5, 3.9, 0.3)); if (ta > 6.9) p.tay.P = phaTay(p.tay.P, { c: [50 + 4 * S(ta * 9), -78], k: 0.9, dai: 52 }, khoang(ta, 6.95, 8.4, 0.3))
      },
      dung(x) {
        const s = san15(x.sau, 846), w = x.el(x.sau, 'g'), g = x.el(w, 'g'), hoi = x.el(x.truoc, 'g'), m = x.vai.muc.m, id = maId('ki'), che = cheVai(x, 'muc'), [x0, y0, x1, y1] = O; m.bong.style.fill = NEN_DAM
        return (ta, the, { hien }) => {
          s(hien); che(the.muc, 1); const k = kep(hien, 0, 1.06); w.style.opacity = tram(kep(hien * 2)); w.setAttribute('transform', `translate(712 500) scale(${tram(0.7 + 0.3 * k)}) translate(-712 -500)`)
          // Sương phủ: hơi đầu mờ một đốm, hơi sau phủ rộng.
          const r = 0.5 * nay((ta - 1.45) / 0.65) + 0.5 * nay((ta - 2.95) / 0.8), R = 212 * r, bien = r > 0.02 ? outline(Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * PI, q = R * (1 + 0.045 * S(a * 2 + 1) + 0.03 * S(a * 3) + 0.012 * S(a * 2 + ta * 1.5)); return [SUONG[0] + C(a) * q * 1.08, SUONG[1] + S(a) * q * 0.98] })) : ''
          let d = `<clipPath id="${id}"><path d="M${x0} ${y0}H${x1}V${y1}H${x0}Z"/></clipPath>` + hop(x0 - 30, y0 - 30, x1 + 30, y1 + 30, 14, M.trang) + hop(x0, y0, x1, y1, 4, KINH) + `<g clip-path="url(#${id})">`
          for (let i = 0; i < 12; i++) { const u = vong(ta / 6.5 + i * 0.618, 1); d += cham(f(x0 + 20 + ((i * 173) % 490) + 16 * S(ta * 1.3 + i)), f(y0 - 10 + (y1 - y0 + 20) * u), 5 + (i % 3) * 2, '#eaf3f7') }
          d += vach(`M${x0 + 40} ${y1 - 60}L${x0 + 130} ${y1 - 190}M${x0 + 90} ${y1 - 50}L${x0 + 130} ${y1 - 108}`, '#a5c5d8', 12) + (bien ? mien(bien, '#f4f8f9') : '')
          // Mặt cười: nét ngón tay lau sương, để lộ kính bên dưới. Vẽ xong thì nó sống dậy, nháy mắt.
          const song1 = len(ta, 6, 0.2), nh = khoang(ta, 6.35, 7, 0.08) + khoang(ta, 7.9, 8.6, 0.08), z = 1 + 0.1 * rung(ta, 6, 17, 5); let v = ''
          NETVE.forEach(([q, a, b], i) => { const u = muot((ta - a) / (b - a)); if (u <= 0) return; if (i === 1 && nh > 0.5) { v += vach('M760 464Q784 432 808 464', KINH, 22); return } if (i === 2 && song1 > 0.02) { v += mien(`M606 536C640 ${f(tron(622, 600, song1))} 784 ${f(tron(622, 600, song1))} 818 536C784 ${f(622 + 40 * song1)} 640 ${f(622 + 40 * song1)} 606 536Z`, KINH, `stroke="${KINH}" stroke-width="22" stroke-linejoin="round"`); return } v += `<path d="${q}" fill="none" stroke="${KINH}" stroke-width="${i === 2 ? 22 : 30}" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(u * 100 + 0.1)} 200"/>` })
          d += `<g transform="translate(712 510) rotate(${f(5 * S(ta * 5) * khoang(ta, 6.1, 8.6, 0.3))}) scale(${tram(z)}) translate(-712 -510)">${v}</g></g>` + hop(x0 - 46, y1 + 18, x1 + 46, y1 + 50, 8, '#e6dcc6'); g.innerHTML = d
          // Hơi thở: từng cụm trắng từ miệng bay tới mặt kính.
          let h = ''; const [X, Y] = m.raSan(the.muc, [18, -44]); for (const [a, b, n] of [[1.2, 1.95, 9], [2.7, 3.65, 12]]) for (let i = 0; i < n; i++) { const u = (ta - a - ((b - a) * i) / n) / 0.62; if (u > 0 && u < 1) h += cham(f(tron(X + 10, SUONG[0] - 40, u)), f(tron(Y, SUONG[1] + 20, u) + (S(i * 2.4) * 52) * u), f((20 + 32 * u) * kep(u / 0.12) * kep((1 - u) / 0.3)), M.trang, 'opacity=".9"') } hoi.innerHTML = h
        }
      },
    },
  })

  /* ================= 吹 ================= */
  /** Môi chu nằm ở đầu mỏ do nanMuc nắn ra (mo: 1). Vẽ vào lớp trước của mực. */
  const moiChu = (k, moY = -43) => (k < 0.3 ? '' : `<g transform="translate(${f(31 + 13 * k)} ${moY}) scale(${tram(k)})">${E(-1, 0, 4.8, 6.8, '#d4607f') + E(0.6, 0, 2.6, 4, '#5c1a14')}</g>`)
  const HOI = [[1.35, 1.95], [2.85, 3.5], [4.4, 5.3]], SOH = 25, CHU_MO = (t) => Math.min(1, khoang(t, 1.22, 2.05, 0.12) + khoang(t, 2.72, 3.6, 0.12) + khoang(t, 4.27, 5.4, 0.12) + 0.8 * khoang(t, 6.55, 7, 0.12))
  /** Một hạt bồ công anh: chân ở (0, 0), chùm lông ở trên, cao 46. */
  const hatBay = vach('M0 0V-30', '#a89a78', 2.6) + vach('M0-30L-17-41M0-30L-9-47M0-30V-50M0-30L9-47M0-30L17-41', M.trang, 4) + E(0, 2, 3.4, 6.5, '#8a6a42')
  const HAT = Array.from({ length: SOH + 1 }, (_, i) => { const cuoi = i === SOH, a = cuoi ? -1.95 : i * 2.39996, r = cuoi ? 36 : 12 + 30 * Math.sqrt((i + 0.5) / SOH), dot = i < 8 ? 0 : i < 16 ? 1 : 2, [t0, t1] = HOI[dot], n = [i, i - 8, i - 16][dot], so1 = [8, 8, 9][dot]; return { a, r, cuoi, t0: t0 + 0.05 + ((t1 - t0 - 0.1) * n) / so1, cao: 60 + ((i * 97) % 330), nh: 0.8 + 0.12 * (i % 4), lau: 1.5 + 0.12 * (i % 4) } })
  MAT15.吹 = (t) => (CHU_MO(t) > 0.3 ? '' : ma(0.8 * khoang(t, 8, 9.4, 0.3)) + veMieng(doiMieng(t, [[0, 'kin'], [0.75, 'hau', 0.2], [1.1, 'mim', 0.1], [2.1, 'kin'], [2.3, 'hau', 0.2], [2.6, 'mim', 0.1], [3.7, 'kin'], [3.8, 'ha', 0.25], [4.2, 'mim', 0.1], [5.4, 'ha', 0.15], [5.75, 'kin', 0.2], [7.1, 'hau'], [8.05, 'cuoito', 0.22]]), 4, -40, 1.5, t))
  Object.assign(CANH, {
    吹: {
      lon: 6, dat: 896, D: 9.7, vai: VAI1('吹', { x: 328 }),
      dien: ['0.4 muc nhin phai', '1.3 muc mat chat 0.7', '2 muc nhin trenphai', '2.35 muc nhin phai', '2.8 muc mat chat 0.8', '3.6 muc nhin trenphai', '3.85 muc nhin phai', '4.35 muc mat chat 1.05', '5.45 muc mat tron 0.35', '5.8 muc mat do 0.75', '6.5 muc mat ngu 0.45', '6.95 muc nhin trenphai', '7.45 muc nhin len', '8 muc mat vui 1.5'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, thoi = HOI.reduce((a, [b, c], i) => a + (1 + 0.25 * i) * khoang(ta, b, c, 0.12), 0), hit = xung(ta, 0.65, 1.35) + 1.1 * xung(ta, 2.2, 2.85) + 1.6 * xung(ta, 3.7, 4.42), nho = khoang(ta, 6.55, 7, 0.12), sat = khoang(ta, 5.9, 7.1, 0.35)
        const phong1 = Math.min(1.25, xung(ta, 0.9, 1.75) + xung(ta, 2.4, 3.3) + 1.3 * xung(ta, 3.9, 5.1)); nanMuc(m, { mo: CHU_MO(ta), maT: 0.75 * phong1, maP: 0.45 * phong1, bung: 0.36 * hit })
        p.gx = tron(p.gx, 0.75, 1 - len(ta, 7.4, 0.3)); p.nhinRot *= 0.4; p.rot += 7 * thoi - 4.5 * hit + 5 * nho + 5 * sat; p.q += -0.03 * hit + 0.03 * thoi; p.dx += 0.6 * S(ta * 40) * khoang(ta, 4.4, 5.3, 0.1)
        p.tay.T = phaTay(p.tay.T, { c: [-37, -20 - 10 * thoi], k: 0.8 }, khoang(ta, 0.5, 5.6, 0.3))
        // Bông hoa đứng yên trên sân, tay giữ cuống.
        this.H = [688, 566 + 3 * S(ta * 1.7)]; tayToi(vai, the, 'muc', 'P', [650, 748], len(ta, 0.3, 0.35) * (1 - len(ta, 9.25, 0.3)), { k: 0.7 })
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), cu = x.el(x.truoc, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m, moi1 = el(m.gTruoc, 'g'), hat = HAT.map(() => { const e = x.el(g, 'g'); e.innerHTML = `<g>${hatBay}</g>`; return e }), gio1 = x.el(x.truoc, 'g')
        s.innerHTML = mien('M-20 838Q250 806 520 826T1044 812V1044H-20Z', '#a5bd8f') + [70, 470, 560, 830, 940].map((X, i) => vach(`M${X} ${862 + (i % 2) * 60}l-9-24M${X + 8} ${862 + (i % 2) * 60}v-30M${X + 16} ${862 + (i % 2) * 60}l9-24`, '#5d7a4c', 6)).join(''); m.bong.style.fill = '#88a273'
        return (ta, the, { hien }) => {
          s.style.opacity = tram(kep(hien)); const k = bung(ta, this.D), [HX, HY] = this.H, nghieng = HOI.reduce((a, [b, c]) => a + khoang(ta, b, c, 0.12), 0), lac = 7 * nghieng + 2.5 * S(ta * 30) * nghieng, tam = [HX + 2.2 * lac, HY + 0.4 * lac]
          cu.innerHTML = `<g>${vach(`M640 838Q650 700 ${f(tam[0])} ${f(tam[1])}`, GIAY, 20) + vach(`M640 838Q650 700 ${f(tam[0])} ${f(tam[1])}`, '#7d9a55', 12) + mien(khucTua([612, 756], [640, 738], [668, 752], (u) => 15 - 3 * u), M.muc, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + cham(f(tam[0]), f(tam[1]), 15, '#7d9a55') + cham(f(tam[0]), f(tam[1]), 9, '#c9b98a')}</g>`; co(cu.firstChild, k, 640, 760)
          HAT.forEach((h, i) => {
            const e = hat[i], X0 = tam[0] + C(h.a) * h.r, Y0 = tam[1] + S(h.a) * h.r, g0 = (h.a * 180) / PI + 90; let X = X0, Y = Y0, q = g0, z = k * 1.35
            if (!h.cuoi) { const u = (ta - h.t0) / h.lau; if (u >= 1) { e.style.display = 'none'; return } if (u > 0) { const v = u ** 0.8; X = X0 + 330 * h.nh * v; Y = Y0 - h.cao * v + 26 * S(u * 9 + i); q = tron(g0, 24 + 24 * S(u * 7 + i), kep(u * 3)); z = 1.35 * kep((1 - u) / 0.15) } }
            else { // Hạt cứng đầu: thổi mạnh không đi, thổi khẽ lại bay, vòng lên đậu trên đỉnh đầu mực.
              q += 12 * S(ta * 34) * nghieng; const u = kep((ta - 6.75) / 1.25); if (u > 0) { const [DX, DY] = m.raSan(the.muc, [0, -111]), v = muot(u), a = 1 - v; X = a * a * a * X0 + 3 * a * a * v * 900 + 3 * a * v * v * 640 + v * v * v * DX; Y = a * a * a * Y0 + 3 * a * a * v * 380 + 3 * a * v * v * 60 + v * v * v * DY; q = tron(g0, 0, v) + 16 * S(u * 11) * (1 - v) + 5 * S(ta * 4) * v } z *= 1 + 0.25 * len(ta, 5.4, 0.3) }
            e.style.display = z > 0.01 ? '' : 'none'; e.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(q)}) scale(${tram(z)})`)
          })
          moi1.innerHTML = moiChu(CHU_MO(ta)); const [MX, MY] = m.raSan(the.muc, [49, -43]); let d = ''
          HOI.forEach(([b, c], j) => { const w = khoang(ta, b, c + 0.1, 0.12); if (w > 0.02) for (let i = 0; i < 4; i++) { const u = vong(ta * 2.6 + i * 0.29, 1), y = (i - 1.5) * (14 + 40 * u), l = 30 + 40 * S(u * PI); d += vach(`M${f(MX + 10 + 170 * u)} ${f(MY + y)}l${f(l)} ${f((i - 1.5) * 7)}`, M.trang, 9 * w * S(kep(u + 0.08) * PI)) } })
          const nh = (ta - 6.62) / 0.5; if (nh > 0 && nh < 1) d += cham(f(MX + 14 + 70 * nh), f(MY - 6 * nh), f(13 * S(nh * PI)), M.trang); gio1.innerHTML = d
        }
      },
    },
  })
  Object.assign(NHIN, { ongtrai: [0.8, 0.5] })

  /* ================= 吐 ================= */
  const PHUT = [2, 3.2, 4.4], ROI = [730, 830, 930], DATH = 884, HD = '#2a1a14'
  const hatDua = `<g>${mien(outline([[0, -17], [9, -3], [9.5, 8], [0, 15], [-9.5, 8], [-9, -3]]), HD, `stroke="${GIAY}" stroke-width="5" paint-order="stroke"`) + vach('M-3.500-4C-5 1-5 5-3.500 8', '#8a6a58', 3)}</g>`
  /** Miếng dưa hấu cầm tay, tâm ở (0, 0), rộng 40, mũi nhọn lên trên. can: đã cắn chưa. */
  const latDua = (can) => mien('M-21 9Q0 20 21 9L24 13.500Q0 27-24 13.500Z', '#4f8a45', vienGiay(2.4)) + mien('M-19.500 6.500Q0 17 19.500 6.500L21 9Q0 20-21 9Z', '#e9f0cf')
    + mien(can ? 'M-19.500 6.500L-10-9Q-8-3-4-5.500Q-1 1 3-3.500Q7-1.500 9.500-10L19.500 6.500Q0 17-19.500 6.500Z' : 'M-19.500 6.500L-2.500-21Q0-24 2.500-21L19.500 6.500Q0 17-19.500 6.500Z', '#e0503f') + [[-9, 4], [0, 7], [9, 4], ...(can ? [] : [[-3.5, -6], [4, -9]])].map(([x, y]) => E(x, y, 1.3, 2.1, HD)).join('')
  const CHUM = (t) => PHUT.reduce((a, b) => a + khoang(t, b - 0.14, b + 0.28, 0.08), 0)
  MAT15.吐 = (t) => {
    const n = khoang(t, 1.2, 1.7, 0.1), s = S(t * 14); if (CHUM(t) > 0.3) return ''
    return ma(0.7 * khoang(t, 6, 8.6, 0.3)) + veMieng(doiMieng(t, [[0, 'kin'], [0.7, 'hato'], [1.08, 'mim', 0.1], [5.1, 'kin'], [5.8, 'cuoito', 0.22], [7.9, 'cuoi']]).map((v, i) => (i === 0 ? v + 0.9 * s * n : v)), 3 - 1.2 * s * n, -40 + Math.abs(s) * n, 1.55, t)
  }
  Object.assign(CANH, {
    吐: {
      lon: 6.1, dat: 884, D: 9, vai: VAI1('吐', { x: 342 }),
      dien: ['0.35 muc nhin xuongtrai', '0.75 muc nhin ta', '1.5 muc nhin phai', ...PHUT.map((t) => `${t - 0.1} muc mat chat 0.4`), '2.45 muc nhin xuongphai', '2.95 muc nhin phai', '3.65 muc nhin xuongphai', '4.15 muc nhin phai', '4.85 muc nhin xuongphai', '5.8 muc nhin ta', '5.85 muc mat nhayP 0.8', '7 muc nhin xuongphai', '7.7 muc mat vui 1'],
      sua(the, ta, vai) {
        const p = the.muc, giat = PHUT.reduce((a, b) => a + xung(ta, b - 0.04, b + 0.34), 0), da = PHUT.reduce((a, b) => a + khoang(ta, b - 0.62, b + 0.02, ta < b - 0.1 ? 0.28 : 0.1), 0)
        nanMuc(vai.muc.m, { mo: CHUM(ta), maT: 0.85 * da + 0.4 * khoang(ta, 1.15, 1.7, 0.1), maP: 0.6 * da })
        p.nhinRot *= 0.4; p.rot += -5.5 * da + 13 * giat + 3 * khoang(ta, 5.8, 7, 0.25); p.q += -0.03 * da + 0.04 * giat + 0.05 * rung(ta, 1.08, 16, 6); p.dx += 3 * giat
        const o = khoang(ta, 0.68, 1.32, 0.3), L = (this.L = [tron(-9, 3, o), tron(-18, -25, o)]); p.tay.T = phaTay(p.tay.T, { c: [L[0] - 9, L[1] + 15], k: 1, dai: 46, tr: 1 }, len(ta, 0.25, 0.35) * (1 - len(ta, 8.6, 0.3)))
        p.tay.P = phaTay(p.tay.P, { c: [47, -30 - 6 * giat], k: 0.9 }, khoang(ta, 1.5, 5.4, 0.3)); p.tay.P = phaTay(p.tay.P, { c: [57, -50], k: 0.5, chi: 1 }, khoang(ta, 5.8, 7.8, 0.3))
      },
      dung(x) {
        const s = san15(x.sau), g = truocTay(x, 'muc'), b = x.el(x.truoc, 'g'), m = x.vai.muc.m, moi1 = el(m.gTruoc, 'g'), che = cheVai(x, 'muc'); m.bong.style.fill = NEN_DAM
        return (ta, the, { hien }) => {
          s(hien); che(the.muc); const k = bung(ta, this.D, 0.28); g.innerHTML = `<g transform="translate(${f(this.L[0])} ${f(this.L[1])}) rotate(${f(-6 + 3 * S(ta * 2))}) scale(${tram(Math.max(k, 0))})">${latDua(ta > 1.08)}</g>`
          moi1.innerHTML = moiChu(CHUM(ta)); const [MX, MY] = m.raSan(m.the(), [52, -44]); let d = '', bong = ''
          PHUT.forEach((t0, i) => {
            const u = (ta - t0) / 0.5; if (u <= 0) return; const X1 = ROI[i], cao = 120 + 20 * i, w = kep(u), e = kep((ta - t0 - 0.5) / 0.26), vet = `M${f(MX)} ${f(MY)}Q${f((MX + X1) / 2)} ${f(MY - cao * 1.6)} ${X1} ${DATH - 14}`
            // Đường bay để lại nét đứt một lúc rồi tan.
            const mo = kep((t0 + 1.05 - ta) / 0.3); if (mo > 0) d += `<g opacity="${tram(mo * 0.9)}">${duongDut(vet, w, { w: 7, net: 16, ho: 20, mau: '#a48c66' })}</g>`
            const q = DO_CANH.dt.doDuong(vet), [X, Y] = q.tai(q.L * w), z = 2.1 * kep(u / 0.12) * muot((this.D - 0.25 - ta) / 0.3); bong += E(X1, DATH + 20, 26 * w * kep(z), 6 * w * kep(z), NEN_DAM)
            d += `<g transform="translate(${f(X)} ${f(Y - 34 * S(e * PI))}) rotate(${f(w < 1 ? 60 + 660 * u : 14 * (i - 1))}) scale(${tram(Math.max(z, 0.01))})">${hatDua}</g>` + toe(MX, MY, (ta - t0) / 0.3, { n: 5, r: 20, d: 78, w: 12, g0: -48, g1: 34 }) + bui(X1, DATH + 10, (ta - t0 - 0.48) / 0.4, 0.75, 0, '#efe3c8')
          }); b.innerHTML = bong + d
        }
      },
    },
  })

  /* ================= 咳 ================= */
  const KHU = [1.2, 1.56, 2.8, 3.16, 4.35, 4.66, 4.97, 7.15]
  const HO = (t) => KHU.reduce((a, b, i) => a + (i === 7 ? 0.45 : i > 3 ? 1.2 : 1) * (t < b || t > b + 0.32 ? 0 : S((((t - b) / 0.32) ** 0.6) * PI)), 0), DOT = (t) => khoang(t, 1.1, 1.92, 0.12) + khoang(t, 2.7, 3.52, 0.12) + khoang(t, 4.25, 5.32, 0.12) + khoang(t, 7.05, 7.5, 0.1)
  MAT15.咳 = (t) => { const h = kep(HO(t)), n = DOT(t); return ma(0.35 + 0.55 * khoang(t, 1.1, 6.4, 0.6), 23.5, -50, 7, '#e0503f') + veMieng(n > 0.3 ? [tron(6, 10.5, h), tron(0, 1.5, h), tron(-3, -10, h), tron(2.5, 9, h), 1, 0, 0] : doiMieng(t, [[0, 'meo'], [1.95, 'ha', 0.15], [2.5, 'meo'], [3.55, 'ha', 0.15], [4.1, 'meo'], [5.4, 'ha', 0.2], [6.2, 'meo'], [7.55, 'meo'], [8, 'mim']]), 0, -43, 1.6, t) }
  Object.assign(CANH, {
    咳: {
      lon: 6.3, dat: 916, D: 9, vai: VAI1('咳', { them: ['khanco', 'matdien 咳', 'mohoi 4.4 6.6'] }),
      dien: ['0.4 muc mat buon 0.75', '1.12 muc mat chat 0.82', '1.95 muc mat lo 0.75', '2.72 muc mat chat 0.82', '3.55 muc mat lo 0.7', '4.27 muc mat chat 1.08', '5.4 muc mat buon 1.6', '7.05 muc mat chat 0.45', '7.55 muc mat lo 1.2'],
      sua(the, ta, vai) {
        const p = the.muc, h = HO(ta), n = DOT(ta), vo = khoang(ta, 1.95, 2.65, 0.15) + khoang(ta, 3.55, 4.2, 0.15) + khoang(ta, 5.4, 6.9, 0.2), dap = Math.abs(S(ta * 10.5))
        nanMuc(vai.muc.m, { maT: 0.35 * n * (1 - kep(h)), maP: 0.35 * n * (1 - kep(h)) })
        // Mỗi tiếng ho cả người giật nảy lên rồi gập xuống.
        p.nhinRot = 0; p.dy -= 11 * h; p.bong = 0.35 * kep(h); p.q += 0.05 * n - 0.1 * h + 0.03 * vo * (1 - dap); p.rot += (6 * h - 2) * n; p.gy = tron(p.gy, 0.35, n * (1 - 0.6 * kep(h))); p.dx += 0.6 * S(ta * 47) * n; p.q += 0.03 * S(ta * 7) * khoang(ta, 5.4, 6.9, 0.3)
        p.tay.P = phaTay(p.tay.P, { c: [-2 - 2 * h, -41 + 4 * h], k: 1.15, dai: 54, tr: 1 }, Math.max(khoang(ta, 0.75, 5.5, 0.3), khoang(ta, 6.95, 7.6, 0.12)))
        p.tay.T = phaTay(p.tay.T, { c: [-7 - 9 * dap * vo, -20], k: 1.25, dai: 52, tr: 1 }, khoang(ta, 1.75, 8.3, 0.25))
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), m = x.vai.muc.m, che = cheVai(x, 'muc')
        return (ta, the) => {
          che(the.muc); let d = ''; const [X, Y] = m.raSan(m.the(), [0, -44])
          // Tiếng ho: tia ngắn và cụm hơi bật ra hai bên bàn tay che miệng.
          KHU.forEach((t0, i) => { const u = (ta - t0 - 0.05) / 0.34, z = i === 7 ? 0.6 : i > 3 ? 1.15 : 1; for (const [a, b] of [[-32, 26], [154, 212]]) d += toe(X, Y, u, { n: 3, r: 190, d: 120 * z, w: 24 * z, mau: M.son, g0: a, g1: b }); const v = (ta - t0 - 0.05) / 0.7; if (v > 0 && v < 1) for (const s of [-1, 1]) for (let j = 0; j < 3; j++) d += cham(f(X + s * (215 + (80 + 40 * j) * (1 - (1 - v) ** 2))), f(Y + 44 - 34 * j - 50 * v), f((22 + 20 * v - 4 * j) * z * kep(v / 0.12) * kep((1 - v) / 0.5)), M.trang) }); g.innerHTML = d
        }
      },
    },
  })

  /* ================= 哈 ================= */
  const NGA = 2.15, CX = 505, CY = 630, LAN = (t) => len(t, 2.6, 0.4) * (1 - len(t, 7.2, 0.7)), HAHA = [1.15, 1.6, 2.05, 2.75, 3.2, 3.65, 4.1, 4.55, 5, 5.45, 5.9, 6.35, 6.8, 8.05]
  /** Tay đập đất: 0 là giơ lên, 1 là chạm đất. Mỗi nhịp 0,45 giây, chạm đất đúng lúc chữ HA bật ra. */
  const DAPDAT = (t) => { const u = vong(t - 2.75, 0.45) / 0.45; return u < 0.16 ? 1 : u < 0.6 ? 1 - muot((u - 0.16) / 0.44) : kep((u - 0.6) / 0.4) ** 2 }
  MAT15.哈 = (t) => {
    const c = khoang(t, 1.1, 7.2, 0.15), s = S(t * 14 + 1), h = doiMieng(t, [[0, 'kin'], [0.55, 'cuoi'], [0.85, 'mim', 0.1], [1.1, [11, -4.5, -5, 12, 1, 1, 0], 0.14], [7.25, 'cuoito', 0.3], [8.05, 'ha', 0.1], [8.35, 'cuoi']])
    return ma(0.95 * khoang(t, 0.7, 8.8, 0.4), 24.5, -51, 7) + veMieng(h.map((v, i) => (i === 3 ? v + 2.6 * s * c : i === 2 ? v - 1.3 * s * c : v)), 0, -40.5, 1.65, t)
  }
  Object.assign(CANH, {
    哈: {
      lon: 6, dat: 884, D: 9.2, vai: VAI1('哈', { x: 512, them: ['matdien 哈', 'nuocmat 3 8.9 long 16 -66'] }),
      dien: ['0.8 muc mat hoang 0.32', '1.1 muc mat trang 1.05', '2.15 muc mat chat 1.4', '3.55 muc mat trang 1.6', '5.15 muc mat chat 1.1', '6.25 muc mat trang 1.5', '7.75 muc mat ngu 0.3', '8.05 muc mat trang 1.05'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, c = khoang(ta, 1.1, 7.3, 0.15), l = LAN(ta), nga = kep((ta - NGA) / 0.42) ** 1.7, s = S(ta * 14)
        nanMuc(m, { maT: 0.7 * khoang(ta, 0.8, 1.12, 0.08), maP: 0.7 * khoang(ta, 0.8, 1.12, 0.08) }); p.nhinRot *= 0.3
        const v = S((ta - 2.7) * 2.8) * l, g = -60 * nga - 8 * v; p.rot += -9 * khoang(ta, 1.12, NGA + 0.1, 0.2); p.q += 0.03 * s * c - 0.07 * xung(ta, 0.98, 1.3) + 0.09 * rung(ta, NGA + 0.42, 16, 6) + 0.05 * khoang(ta, 0.75, 1.1, 0.12)
        p.dy -= 5 * Math.abs(S(ta * 7)) * khoang(ta, 1.12, NGA, 0.1)
        if (nga > 0) { p.xoay = g; m.x = tron(512, CX, nga); m.y = tron(884, CY - m.tam * m.s * (1 - p.q), nga) - 60 * S(kep((ta - NGA) / 0.42) * PI) - 4 * Math.abs(s) * c } else { m.x = 512; m.y = 884 } p.dat = 1 - kep(nga * 3)
        p.chan = (i, [a, b]) => [a + 7 * S(ta * 15 + i * 1.9) * nga * c, b + (5 * S(ta * 18 + i * 2.3) + 2) * nga * c]
        const D1 = DAPDAT(ta), dap = khoang(ta, 2.65, 7.15, 0.12)
        for (const [t, k] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [k * (46 + 3 * s), -58 + 7 * S(ta * 14 + k)], k: 0.9, dai: 50 }, khoang(ta, 1.1, 2.7, 0.15))
        tayToi(vai, the, 'muc', 'T', [858, tron(780, 884, D1)], dap, { k: 1, tr: 1 }); p.tay.P = phaTay(p.tay.P, { c: [47 + 5 * S(ta * 9), -62 + 6 * C(ta * 9)], k: 0.9, dai: 50 }, khoang(ta, 2.6, 7.4, 0.2)); p.tay.P = phaTay(p.tay.P, { c: [34, -57], k: 1, dai: 54, tr: 1 }, khoang(ta, 7.35, 7.95, 0.15)); p.tay.P = phaTay(p.tay.P, { c: [44, -30], k: 0.8 }, len(ta, 8, 0.3))
      },
      dung(x) {
        const s = san15(x.sau), bg = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m, che = cheVai(x, 'muc'); m.bong.style.fill = NEN_DAM
        return (ta, the, { hien }) => {
          s(hien); che(the.muc); const p = the.muc, nga = len(ta, NGA + 0.2, 0.25); let d = ''; bg.innerHTML = nga > 0 ? E(CX + 20, 896, 310 * nga * kep(hien), 22 * nga, NEN_DAM) : ''
          // Đập đất thình thịch.
          for (let i = 0; i < 10; i++) { const t0 = 2.75 + i * 0.45, u = (ta - t0) / 0.3; if (u > 0 && u < 1.2) { const [X, Y] = [862, 886]; d += toe(X, Y + 6, u, { n: 5, r: 34, d: 60, w: 12, g0: -10, g1: 190 }) + bui(X, Y + 16, (ta - t0) / 0.42, 0.8, 0, '#efe3c8') } }
          // Đứng: chữ bật ra hai bên, ngoài thân. Nằm: bật lên phía trên bên phải, trên lưng mực. Không chữ nào đè mặt.
          const M0 = m.raSan(p, [0, -42]); HAHA.forEach((t0, i) => {
            const u = (ta - t0) / (i === 13 ? 1 : 1.25); if (u <= 0 || u >= 1) return; const h = i % 2 ? 1 : -1, dung1 = t0 < 2.1, v = 1 - (1 - u) ** 1.9, k = nay(u / 0.16) * kep((1 - u) / 0.16) * (i === 13 ? 0.6 : 0.9 + 0.16 * (i % 3)) * (dung1 ? 1 - len(ta, NGA, 0.14) : 1)
            const X = dung1 ? M0[0] + h * (285 + (60 + 10 * (i % 3)) * v) : 690 + 75 * (i % 3) + 40 * v, Y = dung1 ? M0[1] - 40 - (210 + 80 * (i % 3)) * v : 430 - (260 + 40 * ((i + 1) % 3)) * v + 50 * (i % 3)
            d += `<g transform="translate(${f(kep(X, 130, 894))} ${f(Math.max(Y, 110))}) rotate(${f(h * 13 + 7 * S(ta * 13 + i))}) scale(${tram(Math.max(k, 0.01))})">${so(0, 0, 'HA', 118, i % 3 === 1 ? M.nghe : M.son, `stroke="${GIAY}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"`)}</g>` }); g.innerHTML = d
        }
      },
    },
  })

  /* ================= 喂 ================= */
  Object.assign(NHAN_VAT, { embeha: { ...NHAN_VAT.embe, ten: 'Mực em bé há miệng', mon: (...a) => NHAN_VAT.embe.mon(...a).slice(0, 3) } })
  const AP = [3.3, 6.35], CHAO = '#f3dfae'
  /** Đường bay của thìa: lần đầu lượn một vòng nhào lộn, lần hai là là rồi bổ nhào. */
  const BAYTHIA = ['M470 730C500 560 560 400 670 372C790 344 800 500 690 500C590 500 590 380 520 420C450 470 520 640 706 688', 'M470 730C440 590 470 470 550 500C620 526 580 610 640 560C690 516 660 640 706 688']
  /** Thìa máy bay: đầu thìa ở (0, 0), cán kéo sang trái 150, hai cánh giấy ở giữa cán. chao: còn cháo hay không. */
  const thiaBay = (chao) => vach('M-24 0H-150', GIAY, 21) + mien(outline([[-104, 0], [-124, -58, 0.4], [-104, -62, 0.4], [-70, -4], [-70, 4], [-104, 62, 0.4], [-124, 58, 0.4]]), '#5a8fb8', `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + vach('M-24 0H-150', '#cfd5d4', 13) + mien(outline([[-150, 0], [-168, -24, 0.4], [-154, -26, 0.4], [-134, -3], [-134, 3], [-154, 26, 0.4], [-168, 24, 0.4]]), '#5a8fb8') + E(4, 0, 36, 25, '#cfd5d4', `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + E(4, 1, 28, 18, '#aab4b5') + (chao > 0.02 ? `<g transform="translate(4 0) scale(${tram(chao)})">${mien(outline([[-28, 4], [-20, -14], [-2, -24], [18, -15], [28, 3], [14, 15], [-14, 15]]), CHAO) + cham(-7, -7, 3.6, '#d0703a') + cham(9, -1, 3.2, '#7f9a4c')}</g>` : '')
  const HAMIENG = (t) => khoang(t, 0.75, AP[0] + 0.04, 0.1) + khoang(t, 5.15, AP[1] + 0.04, 0.1), NHAIBE = (t) => khoang(t, AP[0] + 0.08, 4.85, 0.12) + khoang(t, AP[1] + 0.08, 8, 0.12)
  MAT15.喂 = (t) => {
    const n = NHAIBE(t), s = S(t * 14), h = doiMieng(t, [[0, 'kin'], [0.75, 'hato'], [AP[0], 'mim', 0.08], [4.85, 'kin'], [5.15, 'hato'], [AP[1], 'mim', 0.08], [8.05, 'cuoito', 0.2]]).map((v, i) => (i === 0 ? v + 0.9 * s * n : i === 3 ? v + 1.2 * S(t * 11) * HAMIENG(t) : v))
    return ma(0.9 * khoang(t, 1, 9.3, 0.4), 24, -30, 6) + veMieng(h, -1 * s * n, -22 + 0.8 * Math.abs(s) * n, 1.25, t) + (t > AP[1] && t < 9.2 ? E(9, -14.5, 3.6 * nay((t - AP[1]) / 0.2), 2.5, CHAO) : '')
  }
  const batChao = mien(outline([[-15, -1, 0.3], [-9, -5.5], [2, -6.5], [11, -4.5], [15, -1, 0.3], [0, 2]]), CHAO, vienGiay(2.4)) + mien(outline([[-18, -1.5, 0.3], [0, 0], [18, -1.5, 0.3], [14, 9], [7, 14.5], [-7, 14.5], [-14, 9]]), M.ngoc, vienGiay(2.4)) + vach('M-14 5Q0 8.500 14 5', M.trang, 2) + vach('M-13 15.500C-9 18.500-4 17-2.500 11.500', GIAY, 8.4) + vach('M-13 15.500C-9 18.500-4 17-2.500 11.500', 'var(--muc)', 5.8)
  Object.assign(CANH, {
    喂: {
      lon: 5.2, dat: 900, D: 9.6, vai: { me: { x: 302, the: { T: 'ep' }, them: ['mieng -46:1.2 0.6 cuoi 2.6 ha 3.4 cuoito 4.7 cuoi 5.7 ha 6.45 cuoito 8.9 cuoi'] }, be: { ai: 'embeha', x: 759, y: 806, lon: 1.42, them: ['matdien 喂'] } },
      dien: ['0.4 me nhin be', '3.42 me mat vui 1.2', '6.45 me mat vui 2.4', '3.4 be mat vui 1.35', '6.45 be mat tim 1.5', '8 be mat vui 1.3', '4.7 me nhin be'],
      /** Đầu thìa ở đâu, nghiêng bao nhiêu, đang bay tới đâu. */
      thia(t) {
        const i = t < 4.6 ? 0 : 1, [a, b] = [[1.05, 3.25], [5.05, 6.3]][i], q = DO_CANH.dt.doDuong(BAYTHIA[i]), v = kep((t - a) / (b - a)), u = tron(v, muot(v), 0.6), P = q.tai(q.L * u), Q = q.tai(q.L * u + 6), R = q.tai(q.L * u - 6), T = (Math.atan2(Q[1] - R[1], Q[0] - R[0]) * 180) / PI, ng = v > 0 && v < 1 ? kep(T, -60, 60) * 0.5 * S(v * PI) ** 0.5 : 0, lui = len(t, AP[i] + 0.14, 0.45), xuc = xung(t, a - 0.5, a)
        return { X: tron(P[0], i ? 560 : 470, lui) - 26 * xuc, Y: tron(P[1], i ? 640 : 730, lui) + 24 * xuc, g: tron(ng, i ? -28 : 6, lui) + 12 * xuc, u, i, bay: v > 0 && v < 1 ? 1 : 0 }
      },
      sua(the, ta, vai) {
        const p = the.me, b = the.be, T = (this.T = this.thia(ta)), n = NHAIBE(ta), s = S(ta * 7), ha = HAMIENG(ta), ap = AP.reduce((a, t) => a + xung(ta, t - 0.06, t + 0.26), 0), k = len(ta, 0.3, 0.35) * (1 - len(ta, 9.2, 0.3)), toi = AP.reduce((a, t) => a + khoang(ta, t - 0.7, t + 0.35, 0.35), 0)
        p.nhinRot *= 0.4; b.nhinRot *= 0.3; p.dx += 5 * toi; p.rot += 4 * toi + 2.2 * S(ta * 4) * khoang(ta, 1.1, 3, 0.4); p.gy = tron(p.gy, kep((T.Y - 600) / 300, -0.8, 0.7), T.bay)
        // Mắt em bé bám theo cái thìa, tay chân khua khoắng đòi ăn.
        const H = vai.be.m.raSan(b, [0, -44]), dx = T.X - H[0], dy = T.Y - H[1], l = Math.hypot(dx, dy) || 1, theo = khoang(ta, 0.6, AP[0], 0.2) + khoang(ta, 4.9, AP[1], 0.2); b.gx = tron(b.gx, dx / l, theo); b.gy = tron(b.gy, (dy / l) * 0.8, theo)
        nanMuc(vai.be.m, { yMa: -29, maT: n * (0.8 - 0.25 * s), maP: n * (0.8 + 0.25 * s) }); b.q += 0.03 * S(ta * 11) * ha - 0.07 * ap + 0.02 * S(ta * 14) * n + 0.04 * rung(ta, 8, 15, 4); b.rot += 2.5 * S(ta * 5.5) * ha + 2 * s * n - 5 * ap; b.dx -= 3 * ap; b.dat = 0
        for (const [t, d] of [['T', -1], ['P', 1]]) { b.tay[t] = phaTay(b.tay[t], { c: [d * (45 + 3 * S(ta * 12 + d)), -44 + 11 * S(ta * 12 + d * 1.4)], k: 0.8, dai: 40 }, ha); b.tay[t] = phaTay(b.tay[t], { c: [d * 41, -26 + 4 * S(ta * 9)], k: 0.8, dai: 36 }, n) }
        const vt = khoang(ta, 8, 9.3, 0.15), v = Math.abs(S(ta * 11)); for (const [t, d] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(b.tay[t], { c: [d * (2 + 13 * v), -11], k: 1.1, dai: 40, tr: 1 }, vt)
        this.B = [-9, -29]; p.tay.T = phaTay(p.tay.T, { c: [-22, -13], k: 1, dai: 46 }, k); const a = (T.g * PI) / 180, X = T.X - 168 * C(a), Y = T.Y - 168 * S(a); this.tay = [X, Y]; tayToi(vai, the, 'me', 'P', [X, Y], k, { k: 0.8, dai: 48, tr: 1 })
      },
      dung(x) {
        const sg = x.el(x.sau, 'g'), kh = x.el(x.truoc, 'g'), vet = x.el(x.truoc, 'g'), th = x.el(x.truoc, 'g'), b = truocTay(x, 'me'), GO = '#a8703c', GD = '#7d4f28'
        sg.innerHTML = E(778, 908, 170, 16, '#d2c4a8') + vach('M690 800L652 904M866 800L904 904', GD, 22) + vach('M672 860H884', GD, 14) + hop(646, 560, 910, 830, 60, GO) + hop(674, 588, 882, 830, 44, '#d9a86c'); kh.innerHTML = hop(610, 784, 946, 822, 17, GO, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + vach('M634 795H922', '#c98d56', 7)
        return (ta, the, { hien }) => {
          for (const e of [sg, kh]) { e.style.opacity = tram(kep(hien * 2)); e.setAttribute('transform', `translate(-10 ${f(140 * (1 - kep(hien, 0, 1.06)))})`) } const k = bung(ta, this.D), T = this.T; co(b, k, this.B[0], this.B[1]); b.innerHTML = `<g transform="translate(${this.B[0]} ${this.B[1]})">${batChao}</g>`
          const mo = T.i ? khoang(ta, 5.05, 6.8, 0.25) : khoang(ta, 1.05, 3.8, 0.3); vet.innerHTML = mo > 0.02 ? `<g opacity="${tram(mo)}">${duongDut(BAYTHIA[T.i], Math.max(0, T.u - 0.04), { w: 8, mau: '#b39b74' })}</g>` : ''
          const con = Math.max(khoang(ta, 0.8, AP[0] + 0.04, 0.06), khoang(ta, 4.8, AP[1] + 0.04, 0.06)); let d = `<g transform="translate(${f(T.X)} ${f(T.Y)}) rotate(${f(T.g)}) scale(${tram(Math.max(k * 1.2, 0.01))})">${thiaBay(con)}</g>`
          // Mẩu tua của mẹ quấn quanh cán.
          const [hx, hy] = this.tay; d += k > 0.5 ? `<g transform="translate(${f(hx)} ${f(hy)}) rotate(${f(T.g)})">${vach('M-6 17C-14 4-10-14 4-15', GIAY, 32) + vach('M-6 17C-14 4-10-14 4-15', M.muc, 23)}</g>` : ''
          const Q = x.vai.be.m.raSan(the.be, [0, -24]); for (const t of AP) d += toe(Q[0], Q[1], (ta - t) / 0.34, { n: 9, r: 96, d: 62, w: 12 }); th.innerHTML = d
        }
      },
    },
  })

  Object.assign(NHIN, { vit15: [0.85, 0.75], xuongtrai: NHIN.xuongtrai ?? [-0.6, 0.85] })
}
