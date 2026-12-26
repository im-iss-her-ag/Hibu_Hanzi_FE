/* 22 (phần sau). KÍCH THƯỚC, HÌNH DÁNG: 深浅远近重轻胖瘦肥圆圈直弯曲斜平.
   Mỗi cặp đối nhau dùng chung một khung: BEN_NUOC (深 浅), CHO_DO (远 近), SAN_TA (重 轻), BAN_BAO (胖 瘦), GAY (直 弯), nền đất DOC (斜 平). Hai chữ chỉ khác một điểm. */
{
  const { goc, tuyen, dai, matNuoc, giotNho, cuDong } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, datChan } = DO_CANH.tien
  const TROI = '#a9d0e4', CO = '#a5bd8f', CO_DAM = '#5d7a4c', DAT = '#9a6b45', DAT_DAM = '#7a5233', CAT = '#e6c27a', CAT_DAM = '#cda25a', GO = '#a8703c', GO_DAM = '#7d4f28', VANG = '#e6b23a', DOM = '#b9dcf0', NEN = '#d3bf98', NEN_DAM = '#b99f72', NUT = '#6b5233'
  const vong = (v, n) => ((v % n) + n) % n, deg = 180 / PI
  /** Đổi viền thân, nhớ luôn vào m.D để mực chảy vào đúng dáng giây 0 và chảy ra từ đúng dáng cuối. */
  const doiThan = (m, d) => { if (m.dD !== d) { m.than.setAttribute('d', (m.dD = d)); m.D = d } }
  const boVien = (m) => { m.gVien.style.display = 'none' }
  /** Bóng dưới chân ngả sang màu cỏ đậm khi cỏ đã hiện ra tới mức h. */
  const bongCo = (h, ...M1) => { for (const m of M1) m.bong.style.fill = `color-mix(in srgb, #8aa673 ${Math.round(h * 100)}%, var(--bong))` }
  const chu = (s, x, y, co, m, them = '') => `<text x="${f(x)}" y="${f(y)}" font-size="${co}" fill="${m}" text-anchor="middle" ${them}>${s}</text>`
  /** Đặt vai sao cho giữa thân nằm ở (X, Y) trên sân, quay g độ quanh đó. */
  const datGiua = (m, p, X, Y, g) => { p.nhinRot = 0; p.xoay = g; m.x = X; m.y = Y - m.tam * m.s * (1 - p.q) }
  /** Chùm giọt nước bắn lên từ (x, y) lúc t0. */
  const banNuoc = (ta, t0, x, y, { n = 9, cao = 210, rong = 200, r = 15, lau = 0.8, mau = M.trang } = {}) => { const u = (ta - t0) / lau; if (u <= 0 || u >= 1.2) return ''; let d = ''; for (let i = 0; i < n; i++) { const k = (i / (n - 1)) * 2 - 1, h = cao * (0.6 + 0.4 * C(k * 1.3) + 0.12 * S(i * 5.1)), v = u / (0.82 + 0.18 * C(i * 2.3)); if (v < 1) d += giotNho(x + k * rong * v + k * 30, y - 4 * h * v * (1 - v), r * (0.7 + 0.35 * Math.abs(S(i * 2.7))) * kep((1 - v) / 0.15), mau, k * 60 * (1 - 2 * v)) } return d }

  Object.assign(DO_THEM, {
    /** Kính bơi: mắt kính xanh gọng cam, dây vòng quanh đầu. Dùng cho mắt ở y = -52. */
    kinhboi: () => [{ lop: 'ao', thu: 0, goc: [0, -54], ve: mien('M-60-58Q0-52 60-58V-50Q0-44-60-50Z', M.cam) }, { lop: 'mat', thu: 0, goc: [0, -52], theo: 1, duoiMat: 1, ve: vach('M-3-53H4', M.cam, 4) + [-12.2, 12.8].map((x) => `<circle cx="${x}" cy="-52" r="9.800" fill="#3f6f9e" stroke="${M.cam}" stroke-width="3.400"/>`).join('') }],
  })

  /* ================= 深 浅: cùng bến, cùng cái thước. Một bên không thấy đáy, một bên đáy ngay dưới chân ================= */
  const MN = 560, CAU = 452, DAY = 628, VAO = 1.42, XV = 500
  const LOP_NUOC = [[1120, '#79b0cf'], [1800, '#548fb6'], [2560, '#3a6d95'], [3340, '#284f73'], [4120, '#17304a']]
  const BEN_NUOC = {
    lon: 3.4, dat: CAU,
    /** Bầu trời, mặt nước, cầu gỗ, thước đo. sauNuoc: thứ vẽ thêm dưới nước. */
    dung(x, dayNuoc, them) {
      const g = x.el(x.sau, 'g'), nen = x.el(g, 'g'); nen.innerHTML = hop(-20, -20, 1044, 700, 0, TROI); const nuoc = matNuoc(g, { y: MN, a: 7, buoc: 290, mau: '#9ccbe0', toc: -36, day: 1240 }), duoi = x.el(g, 'g')
      const song = (y, i) => { let d = `M-20 ${y}`; for (let X = -20; X <= 1060; X += 40) d += `L${X} ${f(y + 26 * S(X / 118 + i * 2.1) + 10 * S(X / 51 + i))}`; return d }
      const sauDay = dayNuoc > 2000 ? LOP_NUOC.map(([y, m], i) => mien(`${song(y, i)}V${(LOP_NUOC[i + 1]?.[0] ?? 6400) + 60}H-20Z`, m)).join('') : ''
      let v = '', so = ''; for (let y = MN - 224, i = -8; y < Math.min(dayNuoc + 40, 5900); y += 28, i++) { const to = i % 5 === 0; v += `M784 ${y}h${to ? 26 : 15}`; if (to && i >= 0) so += chu(i * 2, 858, y + 13, 37, GO_DAM) }
      const thuoc = hop(778, MN - 270, 910, Math.min(dayNuoc + 60, 6000), 14, VANG) + vach(v, GO_DAM, 6) + so
      const cau = hop(58, CAU + 20, 88, MN + 90, 4, GO_DAM) + hop(262, CAU + 20, 292, MN + 90, 4, GO_DAM) + hop(-30, CAU - 6, 336, CAU + 26, 8, GO) + vach(`M40 ${CAU - 4}v26M124 ${CAU - 4}v26M208 ${CAU - 4}v26M290 ${CAU - 4}v26`, GO_DAM, 4)
      duoi.innerHTML = sauDay + thuoc + cau + (them ?? '')
      const mat = matNuoc(x.truoc, { y: MN + 6, a: 7, buoc: 250, mau: '#8cbfd8', toc: 44, day: dayNuoc > 2000 ? 1200 : dayNuoc }), toe = x.el(x.truoc, 'g')
      return (ta, hien, Q = 0, mo = 0.5) => { const h = kep(hien), T = `translate(0 ${f(-Q)})`; g.style.opacity = f(h * 100) / 100; g.setAttribute('transform', T); nuoc(ta); mat(ta, -Q, h * mo); toe.innerHTML = banNuoc(ta, VAO, XV, MN + 8 - Q, { n: 11, cao: 230, rong: 190, r: 18 }) }
    },
    /** Lấy đà rồi lao đầu xuống nước. Trả về true khi còn trên không. */
    nhay(m, p, ta) {
      p.q += 0.13 * xung(ta, 0.72, 1.02); const u = (ta - 0.98) / (VAO - 0.98); if (u <= 0) { m.x = 206; m.y = CAU; return true } if (u >= 1) return false
      datGiua(m, p, tron(206, XV, u), 262 + 298 * u * u - 54 * S(u * PI), 164 * muot(u * 1.05)); p.dat = 0; p.bong = kep(u * 4); this.tay(p, kep(u * 3), 0); return true
    },
    /** Hai tay: k 1 là chụm trên đầu, quat 0…1 là quạt nước một nhịp. */
    tay(p, k, quat) { const q = vong(quat, 1), a = q < 0.45 ? muot(q / 0.45) : 1 - muot((q - 0.45) / 0.55); for (const [t, s] of [['T', -1], ['P', 1]]) { const c = q < 0.45 ? [s * (9 + 66 * S(a * 2.1)), tron(-132, -8, a)] : [s * (9 + 28 * a), tron(-132, -8, a)]; p.tay[t] = phaTay(p.tay[t], { c, k: 0.35, dai: 40 }, k) } },
  }
  Object.assign(NHAN_VAT, {
    calongden: vat('Cá lồng đèn', 124, 92, outline([[46, -30], [36, -62], [6, -78], [-26, -68], [-42, -46], [-62, -66, 0.6], [-58, -38], [-64, -10, 0.6], [-42, -26], [-22, -8], [10, -3], [38, -12]]), { giua: 16, x: 12.5, y: -48, to: 1.7 }, () => [
      { lop: 'sau', thu: 0, goc: [10, -76], ve: '<circle r="62" fill="#5f8fa8" opacity=".55"/>' + vach('M4-74C8-104 34-118 52-100', '#4f7899', 5) + cham(54, -94, 11, '#f7d47c'), song: (g, t) => { const e = g.firstChild, k = SANG_DEN(t); e.setAttribute('cx', 54); e.setAttribute('cy', -94); e.setAttribute('r', f(66 * k + 3 * S(t * 3) * k)); g.lastChild.setAttribute('fill', k > 0.4 ? '#fbe39a' : '#8fa3ad') } },
      { lop: 'than', thu: 1, goc: [16, -26], ve: vach('M32-26Q16-16-2-27', M.trang, 3.2) + mien('M26-24L22-15L18-21ZM10-21L7-14L3-23Z', M.trang) + mien('M-14-34C-24-40-34-34-32-24C-24-20-16-24-14-34Z', '#4f7899') }], { mau: { mau: '#66909f' } }),
  })
  const SANG_DEN = (t) => nay((t - 6.95) / 0.3) * (1 - 0.7 * xung(t, 7.05, 7.16))
  Object.assign(CANH, {
    深: {
      lon: BEN_NUOC.lon, dat: BEN_NUOC.dat, D: 9.8, vai: { ca: { ai: 'calongden', x: 186, y: 780, lon: 0.6, rieng: 1 }, muc: { x: 206, them: ['kinhboi'] } },
      dien: ['0.45 muc nhin xuongphai', '1.3 muc nhin len', '6.25 muc nhin ta', '6.6 muc nhin xuong', '6.9 ca nhin phai', '7.12 muc nhin trai', '7.15 muc mat tron 0.8', '7.6 ca nhin muc', '8.05 ca mat vui 1.2', '8.1 muc mat vui 1', '9.15 muc nhin ta', '9.2 ca nhin ta'],
      /** Đã xuống sâu bao nhiêu: lao nhanh rồi chậm dần. */
      sau: (t) => 4260 * (1 - (1 - kep((t - VAO + 0.04) / 5.1)) ** 1.55),
      giua(t) { const u = len(t, VAO, 0.9); return [tron(XV, 480, u) + 46 * len(t, 5.8, 0.9) + 26 * S((t - VAO) * 1.5) * u * (1 - len(t, 5.8, 0.8)), 560 - 70 * u + 9 * S(t * 1.8) * u] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, c = the.ca; this.Q = this.sau(ta)
        if (!BEN_NUOC.nhay(m, p, ta)) {
          const [X, Y] = this.giua(ta), dung1 = len(ta, 5.95, 0.85), boi = 1 - len(ta, 5.7, 0.5), g = tron(164, 176, len(ta, VAO, 0.6)) + 5 * S((ta - VAO) * 2.4) * boi; p.q += 0.05 * S((ta - VAO) * 2 * PI / 0.95) * boi
          datGiua(m, p, X, Y, tron(g, 360, dung1)); if (ta > 6.85) p.xoay = 0; p.dat = 0; p.bong = 1; if (ta > 1.75) BEN_NUOC.tay(p, boi, (ta - 1.75) / 0.95); else BEN_NUOC.tay(p, 1, 0)
          for (const [t, s] of [['T', -1], ['P', 1]]) if (boi < 1) p.tay[t] = phaTay(p.tay[t], { c: [s * (50 + 3 * S(ta * 2.2)), -40 + 9 * S(ta * 2.2 + 1)], k: 0.8 }, 1 - boi)
          p.chan = (i, [a, b]) => [a * tron(1, 0.62, boi) + S(ta * tron(3, 13, boi) + i * 1.1) * tron(2.5, 4.5, boi), b + 6 * boi]
        }
        c.hien = nay((ta - 6.5) / 0.5) * (1 - muot((ta - 9.35) / 0.35)); c.dat = 0; c.dx += -8 * (1 - len(ta, 6.5, 1)); c.dy += 3 * S(ta * 1.7); c.nhinRot *= 0.6
      },
      dung(x) {
        const nen = BEN_NUOC.dung(x, 9000), g = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          nen(ta, hien, this.Q, 0.5 * (1 - len(ta, 1.5, 0.5)))
          // Bong bóng thở ra, ở lại phía sau khi mực lặn tiếp.
          let d = ''; for (let i = 0; i < 24; i++) { const t0 = 1.5 + i * 0.32, a = ta - t0; if (a <= 0 || a > 3) continue; const [X, Y] = this.giua(t0), y = Y + this.sau(t0) - 60 - 95 * a - this.Q; if (y < -30) continue; d += `<circle cx="${f(X + 46 * S(i * 2.4) + 9 * S(a * 4 + i))}" cy="${f(y)}" r="${f((8 + 6 * Math.abs(S(i * 1.7))) * nay(a / 0.25) * kep((3 - a) / 0.4))}" fill="${DOM}" opacity=".75"/>` } g.innerHTML = `<g opacity="${kep(hien)}">${d}</g>`
        }
      },
    },
    浅: {
      lon: BEN_NUOC.lon, dat: BEN_NUOC.dat, D: 9.2, vai: { muc: { x: 206, them: ['kinhboi'] }, ca: { ai: 'conca', x: 300, y: DAY - 4, lon: 0.25, rieng: 1 } },
      dien: ['0.45 muc nhin xuongphai', '1.3 muc nhin len', '1.42 muc mat ngu 1.15', '2.6 muc nhin ta', '3.95 muc nhin xuong', '5.05 muc nhin xuongphai', '5.15 muc mat tron 0.7', '5.4 ca nhin muc', '6.2 ca mat vui 1', '6.35 muc mat vui 0.9', '7.3 muc nhin ta', '7.5 muc tay T nhunvai 0.3', '7.5 muc tay P nhunvai 0.3', '7.9 muc mat vui 0.8', '8.6 muc tay T nghi 0.3', '8.6 muc tay P nghi 0.3'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, s = m.s
        if (!BEN_NUOC.nhay(m, p, ta)) {
          // Cắm đầu trúng đáy, bẹp một cái, đổ kềnh, nằm dài, rồi chống dậy.
          const dam = kep((ta - VAO) / 0.1) * (1 - muot((ta - 1.58) / 0.2)), do1 = muot((ta - 1.6) / 0.38), day1 = len(ta, 3.05, 0.62), nam = do1 * (1 - day1); p.q += 0.42 * dam - 0.2 * nam + 0.1 * rung(ta, 1.95, 17, 6) + 0.09 * rung(ta, 3.6, 16, 5)
          const g = tron(tron(164, 88, do1), 0, day1), a = Math.abs(C(g / deg)), Y = DAY - s * (62 * (1 - p.q) * a + 41 * (1 + p.q * 0.8) * (1 - a)) - 40 * xung(ta, 3.05, 3.6)
          datGiua(m, p, tron(tron(XV + 18, 470, do1), 480, day1), ta < 1.6 ? Math.max(Y, tron(560, Y, kep((ta - VAO) / 0.08))) : Y, g); p.dat = 0
          if (ta < 1.7) BEN_NUOC.tay(p, 1 - do1, 0); for (const [t, z] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: z < 0 ? [-46, -98] : [20, -128], k: z < 0 ? 0.5 : 0.12, dai: 40 }, nam)
          p.chan = (i, [b, c]) => [b * (1 - 0.25 * nam) - 3 * nam + 2.5 * S(ta * 9 + i * 2) * nam * (ta < 2.4 ? 1 : 0), c + 5 * nam]
        }
        const c = the.ca, X = tron(770, 694, len(ta, 4, 1.35)); vai.ca.m.x = X; c.hien = nay((ta - 4) / 0.3) * (1 - muot((ta - 8.75) / 0.3)); c.dat = 0; c.nhinRot = 0; c.dy += 1.5 * S(ta * 5)
      },
      dung(x) {
        const day = mien(`M-20 ${DAY}H1044V1044H-20Z`, CAT) + [[96, 720, 16], [250, 846, 20], [420, 742, 14], [560, 910, 20], [700, 770, 16], [930, 860, 18], [840, 960, 14], [120, 960, 16]].map(([a, b, r]) => E(a, b, r * 1.5, r * 0.55, CAT_DAM)).join('')
        const nen = BEN_NUOC.dung(x, DAY, day), g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          nen(ta, hien, 0, 0.45); let d = ''
          for (const [t, X, r] of [[1.6, 480, 260], [3.62, 480, 200], [3.95, 480, 170]]) { const u = (ta - t) / 1.1; if (u > 0 && u < 1) for (const s of [-1, 1]) d += vach(`M${f(X + s * (60 + r * u))} ${MN + 2}q${s * 26}-12 ${s * 52} 0`, M.trang, 8 * (1 - u) + 1, `opacity="${f((1 - u) * 10) / 10}"`) }
          g.innerHTML = d + banNuoc(ta, 1.72, 480, MN + 6, { n: 8, cao: 110, rong: 260, r: 13 })
        }
      },
    },
  })

  /* ================= 重 轻: cùng chỗ đứng, bên phải là quả tạ hay cái lông vũ ================= */
  const YT = 834, XM = 326, XT = 686, LT = 4.2, sanTa = hop(-20, 772, 1044, 1044, 0, NEN)
  const KEO = [[1.0, 2.55], [3.3, 5.05]], ROI = 5.05, LUN = 5.12
  const MA_UNG = (t) => 0.85 * (0.55 * len(t, 1, 1.4) + 0.45 * len(t, 3.3, 1.2)) * (1 - 0.75 * len(t, 6.6, 1.2))
  Object.assign(DO_THEM, { maung: () => [{ lop: 'mat', thu: 0, goc: [0, -42], theo: 1, duoiMat: 1, ve: E(-21, -41, 7.5, 5, '#e0503f') + E(21.6, -41.5, 7.5, 5, '#e0503f'), sang: MA_UNG }] })
  Object.assign(NHAN_VAT, {
    quata: vat('Quả tạ', 100, 104, goc([[-7, -66, 2], [-19, -72, 6], [-21, -92, 11], [-10, -104, 11], [10, -104, 11], [21, -92, 11], [19, -72, 6], [7, -66, 2], [33, -66, 9], [50, 0, 8], [-50, 0, 8], [-33, -66, 9]]), { y: -47, x: 13, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [0, -84], ve: mien(goc([[-10, -72, 5], [-12, -88, 6], [-5, -94, 6], [5, -94, 6], [12, -88, 6], [10, -72, 5]]), GIAY) },
      { lop: 'ao', thu: 1, goc: [40, 0], ve: mien('M26-70L60-70V4H40Z', '#4a525d') + vach('M-31-58L-38-28', '#8a939d', 4) },
      { lop: 'than', thu: 1, goc: [0, -18], ve: chu('100 kg', -1, -12, 20, M.trang) }], { mau: { mau: '#5e6773' } }),
  })
  Object.assign(CANH, {
    重: {
      lon: LT, dat: YT, D: 9, vai: { ta: { ai: 'quata', x: XT }, muc: { x: XM, them: ['maung'] } },
      dien: ['0.6 muc nhin ta', '0.62 muc nhin trenphai', '1.1 ta nhin muc', '1.05 muc mat ngu 1.45', '1.75 ta nhin ta', '2.05 ta mat ngu 2.9', '2.6 muc nhin ta', '3.1 muc nhin phai', '3.55 muc mat ngu 1.45', '5 muc mat tron 0.95', '5.1 ta mat tron 0.6', '5.8 ta nhin muc', '6.2 muc nhin phai', '6.4 muc mat ngu 0.9', '6.6 ta mat vui 1.1', '7.35 muc nhin ta', '7.4 muc nhun 1.2', '7.9 ta mat ngu 1'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.ta, m = vai.muc.m; nin(vai.ta.m, q, ta, this.D, 0.15); q.dat = 0.6; const lun = len(ta, LUN, 0.1); q.dy += 5 * lun; q.q += 0.06 * rung(ta, LUN + 0.05, 22, 7); q.dat *= 1 - lun
        const k1 = khoang(ta, ...KEO[0], 0.2), k2 = khoang(ta, 3.42, ROI + 0.02, 0.22), run = 0.75 * S(ta * 47) * (k1 * (0.4 + 0.6 * len(ta, 1, 1.2)) + k2 * (0.5 + 0.5 * len(ta, 3.6, 1.2)))
        // Hiệp một: đứng dưới đất, ngả người kéo. Hiệp hai: đạp chân lên quả tạ mà kéo, tuột tay văng ra.
        p.rot += -9 * k1; p.q -= 0.06 * k1 * (1 + 0.4 * S(ta * 8)); p.dx += run - 2 * k1; p.dat = ta < ROI ? 1 - muot((ta - 3.05) / 0.1) : muot((ta - ROI - 0.3) / 0.2)
        const leo = muot((ta - 3.12) / 0.32), vang = kep((ta - ROI) / 0.48), dap = [512, 742]
        if (ta < ROI) { m.x = tron(XM, dap[0], leo); m.y = tron(YT, dap[1], leo) - 40 * S(leo * PI); p.rot += -52 * leo; p.nhinRot *= 1 - leo; p.q -= 0.07 * k2 * (1 + 0.5 * S(ta * 9)) }
        else { m.x = tron(dap[0], 300, vang); m.y = tron(dap[1], YT + 6, vang * vang) - 60 * S(vang * PI); p.rot += tron(-52, -9, muot(vang)) - 7 * rung(ta, ROI + 0.48, 14, 5) + 9 * len(ta, 7.1, 0.5); p.q += 0.2 * rung(ta, ROI + 0.46, 17, 5) + 0.13 * (1 - len(ta, 7, 0.4)) * len(ta, ROI + 0.4, 0.15); m.x += 26 * len(ta, 7.1, 0.5) }
        const ngoi = len(ta, ROI + 0.15, 0.3) * (1 - len(ta, 7, 0.45)), tho = xung(vong(ta, 0.62), 0, 0.62) * khoang(ta, 5.7, 7, 0.3); p.q -= 0.035 * tho
        p.chan = (i, [a, b]) => [a * (1 - 0.35 * leo * (ta < ROI ? 1 : 0)) + ngoi * (16 + i * 5), b - ngoi * (3 + (i % 2) * 3)]
        const nam = muot((ta - 0.66) / 0.3) * (1 - khoang(ta, 2.55, 3.2, 0.22)) * (ta < ROI ? 1 : 0), R = vai.ta.m.raSan(q, [0, -99]); if (nam > 0) { tayToi(vai, the, 'muc', 'P', [R[0] - 30, R[1] + 2], nam, { k: 0.25, dai: 30 }); tayToi(vai, the, 'muc', 'T', [R[0] + 14, R[1] - 2], nam, { k: 0.2, dai: 30 }) }
        if (ta > ROI) for (const [t, z] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], vang < 1 ? { c: [z * 56, -74], k: 0.6 } : { c: [z * 47, -5], k: 0.9 }, vang < 1 ? 1 : ngoi)
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), mo = x.el(x.truoc, 'g'); const net = (d, w) => vach(d, NUT, w, 'pathLength="1" stroke-dasharray="1 2"')
        const VET = [[1.42, 'M520 842L470 872L452 858L398 900', 9], [1.5, 'M640 846L622 890L650 914L628 968', 10], [2.1, 'M850 842L894 868L916 856L972 892', 9], [2.2, 'M650 914L700 938L716 980', 7], [3.9, 'M398 900L352 896L318 926', 7], [LUN, 'M740 846L768 886L752 912L812 962', 11], [LUN + 0.04, 'M560 850L540 896L496 922L488 972', 10], [LUN + 0.06, 'M916 856L960 846L994 856', 7], [LUN + 0.08, 'M768 886L842 902', 7]]
        g.innerHTML = sanTa + `<g>${VET.map(([, d, w]) => net(d, w)).join('')}</g><ellipse cx="${XT}" cy="${YT + 6}" rx="236" ry="22" fill="${NUT}"/>`; const vet = [...g.children[1].children], ho = g.lastChild
        return (ta, the, { hien }) => {
          const h = kep(hien); g.style.opacity = h; vet.forEach((e, i) => { const k = kep((ta - VET[i][0]) / 0.16); e.style.display = k > 0 ? '' : 'none'; e.setAttribute('stroke-dashoffset', f((1 - k) * 100) / 100) }); const l = len(ta, LUN, 0.1); ho.setAttribute('rx', f(222 + 14 * l)); ho.style.opacity = l
          let d = ''; for (const [t0, X0] of [[1.35, 0], [1.75, 1], [2.15, 0], [3.7, 1], [4.05, 0], [4.4, 1], [4.75, 0]]) { const u = (ta - t0) / 0.6; if (u <= 0 || u >= 1) continue; const m = x.vai.muc.m, [X, Y] = m.raSan(the.muc, [X0 ? 26 : -26, -92]), s = X0 ? 1 : -1; d += giotNho(X + s * 76 * u, Y - 70 * S(u * PI * 0.8) + 50 * u, 12 * kep((1 - u) / 0.3), '#5b9fd0', s * 40) }
          const v = (ta - LUN) / 0.55; if (v > 0 && v < 1) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) d += cham(f(XT + s * (225 + (50 + i * 26) * v)), f(YT - (70 + i * 34) * S(v * PI) + 6), f((12 - i * 2) * (1 - v * 0.5)), NEN_DAM)
          mo.innerHTML = d
        }
      },
    },
    轻: {
      lon: LT, dat: YT, D: 9, vai: { muc: { x: XM }, long: { ai: 'longvu', x: 520, y: 540, lon: 0.5 } }, THOI: [1.45, 4.35],
      dien: ['0.6 muc nhin long', '0.9 long mat vui 0.6', '1.55 long mat tron 0.5', '2.1 long mat vui 1.6', '1.75 muc nhin trenphai', '2.4 muc mat vui 0.9', '3.6 muc nhin long', '4.45 long mat tron 0.5', '4.6 muc nhin trenphai', '5 long mat vui 1.3', '5.5 muc nhin len', '6.6 long nhin xuong', '6.7 muc mat vui 1.1', '7.6 long nhin ta', '7.8 muc nhin ta', '7.9 long mat vui 0.9'],
      /** Gốc lông vũ ở đâu, nghiêng bao nhiêu: đứng trên đầu ngón tay, bay lên hai lần, lần sau đáp xuống đầu mực. */
      cho(t, tay, dau) {
        const [a, b] = this.THOI, dua = 5 * S(t * 2.1); if (t < a + 0.12) return [...tay, dua]
        const bay = (u, A, B, cao, lac) => { const l = u < 0.24 ? nay(u / 0.24) * 1 : 1 - muot((u - 0.24) / 0.76), q = kep((u - 0.12) / 0.88), k = S(kep(u) * PI) ** 0.6; return [tron(A[0], B[0], muot(u)) + 120 * S(kep(u) * PI) + lac * S(q * PI * 3) * k, tron(A[1], B[1], muot(kep((u - 0.24) / 0.76))) - cao * l, 26 * C(q * PI * 3) * k * (u > 0.1 ? 1 : u / 0.1)] }
        if (t < b + 0.12) { const u = kep((t - a - 0.12) / 2.35), [X, Y, g] = bay(u, tay, tay, 160, 74); return [X, Y, g + dua * len(t, a + 2.3, 0.4)] }
        const u = kep((t - b - 0.12) / 2.05), [X, Y, g] = bay(u, tay, dau, 160, 66); return [X, Y, g + 38 * muot(u)]
      },
      sua(the, ta, vai) {
        const p = the.muc, q = the.long, m = vai.muc.m, L = vai.long.m, het = len(ta, 5.1, 0.5) ; p.tay.T = phaTay(p.tay.T, THE_TAY.hong(-1), len(ta, 0.4, 0.4)); p.rot -= 2.5 * khoang(ta, 0.6, 8.4, 0.5)
        p.tay.P = phaTay(p.tay.P, { c: [54, -76 + 1.2 * S(ta * 2.1)], k: 0.8, chi: 1, dai: 56 }, 1 - het); for (const t of this.THOI) { p.q -= 0.06 * xung(ta, t - 0.42, t + 0.08); p.rot += -4 * xung(ta, t - 0.45, t + 0.05) + 5 * xung(ta, t, t + 0.5); p.q += 0.06 * xung(ta, t + 0.02, t + 0.45) }
        // Vắt chân thảnh thơi.
        p.chan = (i, c) => (i === 4 ? [c[0] - 15, c[1] - 5] : c)
        const tay = m.raSan(p, [55, -80]), dau = m.raSan(p, [2, -121]), [X, Y, g] = this.cho(ta, tay, dau); L.x = X; L.y = Y; q.nhinRot *= 0.3; q.rot += g; q.dat = 0; p.q += 0.05 * rung(ta, 6.5, 15, 6)
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), w = x.el(x.truoc, 'g'); g.innerHTML = sanTa
        return (ta, the, { hien }) => {
          g.style.opacity = kep(hien); let d = ''; const m = x.vai.muc.m, [X, Y] = m.raSan(the.muc, [22, -74])
          for (const t of this.THOI) [[-34, 0], [0, 0.05], [34, 0.1]].forEach(([o, tre], i) => { const u = (ta - t - tre) / 0.55; if (u <= 0 || u >= 1) return; const a = muot(u) * 96; d += `<g transform="translate(${f(X + 14 + a * 0.7 + o * 0.7)} ${f(Y - 12 - a * 0.75 + o * 0.7)}) rotate(-46)">${vach(`M0 0q18-12 36 0t${f(38 - Math.abs(o) * 0.3)} 0`, M.trang, 10, `opacity="${f(S(u * PI) * 10) / 10}"`)}</g>` }); w.innerHTML = d
        }
      },
    },
  })

  /* ================= 圆: mực vuông lăn mòn hết góc ================= */
  const AV = 47, YV = -AV - 9, LV = 3.9, LAN = 0.85, NHIP = [0.52, 0.48, 0.42, 0.36, 0.3]
  /** Hình vuông bo góc bán kính r, tâm (0, YV). r = AV là hình tròn. */
  const vuongTron = (r) => { let d = ''; for (let k = 0; k < 4; k++) for (let i = 0; i <= 14; i++) { const a = ((k + i / 14) * PI) / 2, x = C(a + PI / 4 - PI / 4), n = [[1, 1], [-1, 1], [-1, -1], [1, -1]][k]; d += `${d ? 'L' : 'M'}${f(n[0] * (AV - r) + r * x)} ${f(YV + n[1] * (AV - r) + r * S(a))}` } return d + 'Z' }
  const MON = (g) => tron(5, AV, muot(kep(g / 420)) * 0.55 + 0.45 * kep(g / 420)), CAO_V = (g) => { const r = MON(g), a = g / deg; return (AV - r) * (Math.abs(C(a)) + Math.abs(S(a))) + r }
  const QUANG = [0]; for (let g = 1; g <= 1800; g++) QUANG.push(QUANG[g - 1] + CAO_V(g - 0.5) / deg)
  const T_CHAM = []; NHIP.reduce((a, b) => (T_CHAM.push(a + b), a + b), LAN)
  /** Góc đã lăn ở giây t: năm cú lật giật cục rồi lăn trơn tru, dừng đúng lúc mắt thẳng đứng. */
  const GOC_V = (t) => {
    if (t <= LAN) return 0; let a = LAN; for (let k = 0; k < 5; k++) { const u = (t - a) / NHIP[k]; if (u < 1) { const s = [1, 0.85, 0.6, 0.35, 0.12][k], v = 2 * u - 1, e = 0.5 + 0.5 * Math.sign(v) * Math.abs(v) ** 1.9; return 90 * (k + tron(u, e, s)) } a += NHIP[k] }
    const T1 = 3.5, u = kep((t - a) / T1), v0 = (90 / NHIP[4]) * T1 / 990; return 450 + 990 * (v0 * u * (1 - u) ** 2 + u * u * (3 - 2 * u))
  }
  Object.assign(NHAN_VAT, { mucvuong: { ten: 'Mực vuông', cao: 0.9, than: { w: 1.35, h: 1, seed: 7, D: vuongTron(5), tam: YV }, mat: { y: YV - 3, x: 14, to: 1.35 }, vai: [31, -44], mon: () => [] } })
  Object.assign(CANH, {
    圆: {
      lon: LV, dat: 812, D: 9.2, vai: { muc: { ai: 'mucvuong', x: 400 } },
      dien: ['0.5 muc nhin phai', '1.3 muc mat tron 0.25', '1.8 muc mat tron 0.2', '2.25 muc mat tron 0.2', '3.1 muc mat vui 1.7', '6.35 muc nhin ta', '6.9 muc nhin trai', '7.5 muc mat vui 1.2', '8.75 muc nhin ta'],
      sanX: (t) => tron(400, 690, len(t, 0.95, 2.9)),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, s = m.s, g = (this.g = GOC_V(ta)), an = muot((ta - 0.55) / 0.25) * (1 - nay((ta - 6.3) / 0.4)), gi = Math.round(kep(g, 0, 1800) * 10) / 10, i = Math.floor(gi)
        this.X = tron(QUANG[i], QUANG[Math.min(1800, i + 1)], gi - i) * s; doiThan(m, vuongTron(Math.min(AV, MON(g)))); m.x = this.sanX(ta); p.nhinRot = 0; p.q = 0
        // Thu tua vào rồi mới lăn; đứng lại thì tua mọc ra, nhấc người lên.
        const cao = tron(AV + 9, CAO_V(g), an); m.y = 812 - cao * s - YV * s; p.xoay = g % 360; p.dat = 0; if (ta < 0.6) { p.q += 0.06 * xung(ta, 0.3, 0.75) }
        if (ta > 6.3) p.q += 0.07 * rung(ta, 6.55, 15, 5) - 0.03 * xung(ta, 7.5, 8.2)
        const thoi = khoang(ta, 5.9, 6.35, 0.2); p.xoay += 3 * S((ta - 5.9) * 7) * thoi
        p.chan = (j, c) => [c[0] * tron(1.12, 0.5, an), tron(c[1], -34, an)]; for (const [t, z] of [['T', -1], ['P', 1]]) p.tay[t] = { c: [z * tron(66, 26, an), tron(-26 - 26 * khoang(ta, 7.4, 8.5, 0.25), YV + 8, an)], k: 0.8, dai: an > 0.5 ? 1 : 42, nghi: false }
      },
      dung(x) {
        const s0 = x.el(x.sau, 'g'), con = x.el(x.truoc, 'g'); s0.innerHTML = hop(-20, 800, 1044, 1044, 0, NEN) + '<g></g><g></g>'; const [, vet, bong] = s0.children, R = 27
        return (ta, the, { hien }) => {
          const h = kep(hien), s = x.vai.muc.m.s, X = this.X, X0 = this.sanX(ta) - X; s0.style.opacity = h
          let d = ''; for (let i = 0; i < 6; i++) d += `M${f(vong(i * 236 + 90 + X0, 1416) - 190)} ${[866, 930, 990][i % 3]}h${70 + (i % 3) * 26}`; vet.innerHTML = vach(d, NEN_DAM, 8)
          const m = x.vai.muc.m; let b = E(m.x, 814, 128 + 0.0 * s, 13, NEN_DAM), k = ''
          // Bốn góc rơi ra thành bốn viên mực con, lăn theo sau.
          for (let i = 0; i < 4; i++) {
            const t0 = T_CHAM[i], a = ta - t0; if (a <= 0 || ta > this.D) continue
            const g0 = 90 * (i + 1), wx = QUANG[g0] * s + AV * s, dich = QUANG[Math.floor(Math.min(1799, GOC_V(ta - 0.1 * i)))] * s - (244 + i * 66), u = len(ta, t0 + 0.2, 1), W = tron(wx + 60 * kep(a / 0.5), dich, u), nhayC = a < 0.55 ? 120 * S((a / 0.55) * PI) : 26 * Math.abs(S((ta * 2.6 + i * 0.7) * PI)) * (1 - len(ta, 5.6, 0.5)) + 46 * xung(ta, 7.3 + i * 0.14, 7.75 + i * 0.14), to = kep(a / 0.12) * kep((this.D - 0.15 - ta) / 0.3), sx = Math.max(R + 36, W + X0), goc1 = ta > 6.1 ? 0 : (((W - QUANG[1440] * s + 244 + i * 66) / R) * deg) * (1 - len(ta, 5.9, 0.2)), tr = kep((a - 0.1) / 0.4), y = 812 - R - nhayC
            const nh = xung(vong(ta + i * 0.7, 2.6), 0, 0.16), vui = ta > 7.4 + i * 0.1 && ta < 8.6; b += E(sx, 814, R * (1 - nhayC / 300) * to, 5, NEN_DAM)
            k += `<g transform="translate(${f(sx)} ${f(y)}) rotate(${f(goc1)}) scale(${f(to * 100) / 100})">${tr < 1 ? mien(goc([[-R, R, 3 + 20 * tr], [-R + 8, -R, 5 + 20 * tr], [R, -R + 4, 3 + 22 * tr], [R - 6, R, 4 + 20 * tr]]), M.muc) : cham(0, 0, R, M.muc)}<g opacity="${tr}">${vui ? vach('M-14-1q5-7 10 0M4-1q5-7 10 0', M.trang, 4) : E(-8, -3, 4.6, 4.6 * (1 - 0.9 * nh), M.trang) + E(9, -3, 4.6, 4.6 * (1 - 0.9 * nh), M.trang)}</g></g>`
          }
          bong.innerHTML = b; con.innerHTML = k
        }
      },
    },
  })

  /* ================= 远 近: cùng lá cờ, cùng bạn mực, cùng cái thước dây. Cờ ở tít đỉnh núi hay ngay trước mặt ================= */
  const LC = 3.7, YC = 866, XA_CO = { x: 792, y: 322, k: 0.2 }, GAN_CO = { x: 566, y: YC, k: 1 }
  /** Cột cờ và lá cờ đỏ bay, chân cột ở (0, 0), cao 560. */
  const laCo = (t, w = 1) => { const A = [], B = []; for (let i = 0; i <= 8; i++) { const u = i / 8, y = 15 * S(u * 5 - t * 4.6) * u; A.push([8 + 178 * u, -556 + y + 8 * u, i % 8 ? 1 : 0.2]); B.unshift([8 + 178 * u - 6 * u, -438 + y - 4 * u, i % 8 ? 1 : 0.2]) } return E(0, 1, 40, 8, '#8fa978') + vach('M0 0V-560', GO_DAM, 15 * w) + cham(0, -566, 13, VANG) + mien(outline([...A, ...B]), M.son) }
  /** Thước dây: vỏ tròn góc màu ngọc ở A, dây vàng kéo tới B, nửa bề rộng a ở đầu gần và b ở đầu xa. */
  const thuocDay = (A, B, a, b, z) => {
    const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, q = (u, k) => { const w = tron(a, b, u) * k; return `${f(A[0] + dx * u + nx * w)} ${f(A[1] + dy * u + ny * w)}` }; let d = '', v = ''
    if (l > 30) { d = mien(`M${q(0, -1)}L${q(1, -1)}L${q(1, 1)}L${q(0, 1)}Z`, VANG); for (let i = 1, s = 0; i < 60; i++) { s += tron(26, 26 * (b / a), s / l); if (s > l - 6) break; const u = s / l; v += `M${q(u, -1)}L${q(u, i % 3 ? -0.3 : 0.3)}` } d += vach(v, GO_DAM, 3.5) }
    return `${d}<g transform="translate(${f(A[0])} ${f(A[1])}) scale(${f(z * 100) / 100})">${hop(-38, -36, 38, 38, 18, M.ngoc, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`)}${cham(0, 1, 19, VANG)}${cham(0, 1, 7, GO_DAM)}</g>`
  }
  const theChu = (s, x, y, z, rong) => (z < 0.02 ? '' : `<g transform="translate(${f(x)} ${f(y)}) scale(${f(z * 100) / 100})">${hop(-rong / 2, -46, rong / 2, 46, 24, M.trang, `stroke="${GIAY}" stroke-width="8" paint-order="stroke"`)}${chu(s, 0, 21, 60, M.muc)}</g>`)
  /** co: chỗ cắm cờ. o.toi: [giây kéo, giây chạm cờ]. o.so: chữ trên thẻ theo mức kéo. o.the: chỗ đặt thẻ số. */
  const CHO_DO = (co, o) => ({
    lon: LC, dat: YC, D: 9, TOI: o.toi, THU: 6.5,
    vai: { ban: { ai: 'muc', x: co.x + (co.k < 1 ? -44 : 246), y: co.y + (co.k < 1 ? 2 : 0), lon: co.k, ...(co.k < 1 ? { rieng: 1 } : {}) }, muc: { x: 226 } },
    dien: o.dien,
    keo(t) { return len(t, this.TOI[0], this.TOI[1] - this.TOI[0]) * (1 - kep((t - this.THU) / o.thu) ** 1.6) },
    sua(the, ta, vai) {
      const p = the.muc, b = the.ban, z = khoang(ta, 0.4, 8.75, 0.35); p.tay.T = phaTay(p.tay.T, { c: [25, -31], k: 1.1, dai: 64, tr: 1 }, z); if (co.k < 1) { b.hien = nay((ta - 0.55) / 0.35) * (1 - muot((ta - 8.65) / 0.25)); b.dat = 0 }
      p.rot += -3 * khoang(ta, this.TOI[0], this.TOI[1] + 0.2, 0.15); o.sua(p, b, ta, vai)
    },
    dung(x) {
      const nen = x.el(x.sau, 'g'), c = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g')
      nen.innerHTML = hop(-20, -20, 1044, 800, 0, TROI) + mien(outline([[430, 760, 0.3], [560, 610], [660, 450], [716, 352, 0.6], [752, 320, 0.7], [830, 318, 0.7], [866, 352, 0.6], [930, 470], [1060, 640], [1060, 800, 0.2], [430, 800, 0.2]]), '#7f9fae') + mien('M-20 700C150 610 330 640 520 690S880 720 1044 640V860H-20Z', '#c0d2a8') + mien('M-20 800Q260 768 540 790T1044 782V1044H-20Z', CO) + vach('M94 944h60M356 976h54M640 930h66M880 968h52', '#8faa79', 8)
      return (ta, the, { hien }) => {
        const h = kep(hien), m = x.vai.muc.m, k = this.keo(ta), z = Math.min(nay((ta - 0.45) / 0.35), 1 - muot((ta - 8.6) / 0.3)); nen.style.opacity = h; bongCo(h, m, x.vai.ban.m)
        c.innerHTML = z < 0.02 ? '' : `<g transform="translate(${co.x} ${co.y}) scale(${f(co.k * 1000) / 1000} ${f(co.k * kep(z, 0, 1.1) * 1000) / 1000})">${laCo(ta, co.k < 1 ? 1.7 : 1)}</g>`
        const A = m.raSan(the.muc, the.muc.tay.T.c), B0 = o.dau, B = [tron(A[0], B0[0], k), tron(A[1], B0[1], k)], a = 17, b = tron(17, 17 * Math.max(0.3, co.k), k)
        g.innerHTML = thuocDay(A, B, a, b, Math.min(nay((ta - 0.35) / 0.3), 1 - muot((ta - 8.6) / 0.25))) + theChu(o.so(k), o.the[0], o.the[1], Math.min(nay((ta - this.TOI[0] - 0.05) / 0.3), 1 - muot((ta - this.THU - o.thu * 0.7) / 0.2)) * (1 + 0.09 * xung(ta, this.TOI[1], this.TOI[1] + 0.35)), o.rong)
      }
    },
  })
  Object.assign(CANH, {
    远: CHO_DO(XA_CO, {
      toi: [0.85, 1.85], thu: 0.6, the: [560, 566], rong: 262, so: (k) => `${[1, 3, 8, 20, 40, 60, 80, 100][Math.min(7, Math.floor(k * 7.6))]} km`, dau: [XA_CO.x - 40, XA_CO.y - 24],
      dien: ['0.55 muc nhin trenphai', '2.6 muc mat vui 0.7', '4.5 muc mat vui 1.2', '6.5 muc mat tron 0.7', '7.1 muc mat ngu 0.35', '7.45 muc nhin ta', '7.7 muc mat vui 0.8', '3.7 muc nhin trenphai', '1.9 ban nhay 3 22'],
      sua(p, b, ta) {
        // Che mắt ngóng, rồi vẫy; bạn mực bé tí trên đỉnh núi vẫy lại.
        p.tay.P = phaTay(p.tay.P, { c: [30, -76], k: 1.2, dai: 66, tr: 1 }, khoang(ta, 2.05, 3.55, 0.3)); const v = khoang(ta, 3.75, 6.1, 0.3); p.tay.P = phaTay(p.tay.P, { c: [56 + 11 * S(ta * 12.5), -90], k: 0.9, dai: 60 }, v)
        const w = khoang(ta, 2, 6.2, 0.2); for (const [t, s] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(b.tay[t], { c: [s * (56 + 14 * S(ta * 12 + s)), -96], k: 0.7, dai: 70 }, w)
        // Dây cuộn phắt về, giật cả người.
        p.rot -= 11 * rung(ta, 7.08, 13, 4.5); p.dx -= 4 * xung(ta, 7.05, 7.5)
      },
    }),
    近: CHO_DO(GAN_CO, {
      toi: [0.85, 1.05], thu: 0.12, the: [440, 936], rong: 176, so: () => '1 m', dau: [GAN_CO.x + 4, 742],
      dien: ['0.55 muc nhin ban', '0.9 ban nhin muc', '1.2 muc mat tron 0.5', '1.75 muc nhin phai', '2.5 muc mat vui 1.2', '2.7 ban mat vui 1.1', '2.4 ban gat', '4.1 muc nhin ban', '5.05 muc mat vui 1', '5.1 ban mat vui 1', '6.55 muc nhun 1', '7.3 muc nhin ta', '7.4 ban nhin ta', '7.7 muc mat vui 0.8', '7.8 ban mat vui 0.7'],
      sua(p, b, ta, vai) {
        // Với tay là chạm tới cột cờ, vỗ vỗ hai cái; bạn mực bên kia cũng chạm vào.
        const the = { muc: p, ban: b }, u = khoang(ta, 1.95, 7, 0.32), vo = 16 * (xung(ta, 2.9, 3.2) + xung(ta, 3.25, 3.55)); p.rot += 5 * u; tayToi(vai, the, 'muc', 'P', [GAN_CO.x - 4 - vo, 590], u, { k: 0.5 })
        const w = khoang(ta, 3.9, 7.1, 0.32); b.rot -= 4 * w; tayToi(vai, the, 'ban', 'T', [GAN_CO.x + 8 + 16 * (xung(ta, 4.6, 4.9) + xung(ta, 4.95, 5.25)), 640], w, { k: 0.5 })
      },
    }),
  })

  /* ================= 胖 瘦: cùng áo, cùng quần, cùng đĩa bánh bao ================= */
  const LB = 4.5, YB = 868, XB = 356, XG = 790, YG = 622
  /** Nửa bề ngang của mực: [độ cao, thường, thêm bao nhiêu khi béo, lúc gầy]. */
  const COT = [[-118.5, 12, 0, 7], [-108, 23, 0, 12], [-96, 32, 1, 16], [-87.5, 32.5, 2, 16], [-82.5, 23.5, 3, 12.5], [-76, 24, 5, 12.5], [-68, 26, 8, 12.5], [-60, 28.5, 17.5, 12.5], [-52, 31, 22.5, 12.5], [-44, 31.5, 25.5, 12.5], [-36, 31, 26, 12.5], [-29, 29, 25.5, 12], [-22, 23, 24.5, 10.5]]
  /** k: 1 là béo tròn, 0 là thường, -1 là gầy như que tăm. phinh: [độ cao, thêm bao nhiêu] chỗ phồng riêng. */
  const ngang = (y, k, phinh) => { let i = 1; while (i < COT.length - 1 && COT[i][0] < y) i++; const a = COT[i - 1], b = COT[i], u = kep((y - a[0]) / (b[0] - a[0])), w = tron(a[1], b[1], u); return (k >= 0 ? w + tron(a[2], b[2], u) * k : tron(w, tron(a[3], b[3], u), -k)) + (phinh ? phinh[1] * Math.exp(-(((y - phinh[0]) / 9) ** 2)) : 0) }
  const thanBung = (k, phinh) => { const Y = [...COT.slice(0, 5).map((q) => q[0]), -76, -70, -64, -58, -52, -46, -40, -34, -28, -22], P = Y.map((y, i) => [ngang(y, k, phinh) + (i % 2 ? 0.5 : -0.3) * (k < 0 ? 0.2 : 1), y, y === -82.5 ? 0.5 : y === -87.5 ? 0.8 : 1]), d = -18 + 5 * Math.max(0, k); return outline([[0, -124, 1], ...P, [tron(2, 26, kep(k)), tron(d, -14, kep(k)), 1], [0, d, 1], [-tron(2, 26, kep(k)), tron(d, -14, kep(k)), 1], ...P.map(([x, y, m]) => [-x + 0.6, y - 0.4, m]).reverse()]) }
  const mucBung = (ten, k, them) => ({ ten, cao: 0.9, than: { w: 1, h: 1, seed: 7, D: thanBung(k) }, mat: { y: -66, x: 12.5 }, mon: () => [], ...them })
  Object.assign(NHAN_VAT, { mucbeo: mucBung('Mực béo', 0.3, { vai: [23, -52] }), mucgay: mucBung('Mực gầy', -1, { cao: 0.94, than: { w: 0.42, h: 1, seed: 7, D: thanBung(-1) }, mat: { y: -66, x: 6.2 }, vai: [21, -46] }) })
  /** Áo cộc vàng ba cúc ôm theo người. bat: cúc giữa đã bật chưa, ho: khe áo hở tới đâu. */
  const aoCuc = (k, phinh, bat, ho) => {
    const b = Math.max(0, k), Y = [-54, -51, -48, -45, -42, -39, -36, -33, -30, -27, -25 + 4 * b], r = Y.map((y) => ngang(y, k, phinh) + 1.2), P = r.map((x, i) => `${f(x)} ${Y[i]}`), Q = r.map((x, i) => `${f(-x)} ${Y[i]}`).reverse(), c = r[0] * 0.42, nut1 = (y) => cham(0, y, 2.7, M.trang)
    const khe = (y0, y1, w) => (w > 0.3 ? mien(`M0 ${y0}Q${f(w)} ${(y0 + y1) / 2} 0 ${y1}Q${f(-w)} ${(y0 + y1) / 2} 0 ${y0}Z`, M.muc) : '')
    return mien(`M${f(-c)} -55L${P.join('L')}Q0 ${f(-17 + 9 * b)} ${Q.join('L')}Z`, M.nghe) + mien(`M${f(-c)}-56Q0-46 ${f(c)}-56Z`, M.muc) + vach('M0-50V-20', '#b9811f', 1.8) + (bat ? khe(-48, -28, 9 * ho) : khe(-46, -38, 4 * ho) + khe(-38, -29, 4 * ho)) + nut1(-47.5) + (bat ? '' : nut1(-38)) + nut1(-28)
  }
  /** Quần xanh. w: nửa bề ngang lưng quần, tut: tụt xuống tới đâu (0…1). */
  const lungQuan = (tut) => tron(-29, -9, tut)
  const quan = (w, tut, beo = 0) => { const y = lungQuan(tut) + 8 * beo, d = tron(-5, 1, tut), x = w + 5 * tut - 7 * beo, n = tron(1, 0.35, tut); return mien(outline([[-w, y, 0.3], [-(w + x) / 2 - 2, tron(y, d, 0.6)], [-x - 1, d, 0.3], [-x * 0.18, d, 0.3], [0, d - 7 * n, 0.5], [x * 0.18, d, 0.3], [x + 1, d, 0.3], [(w + x) / 2 + 2, tron(y, d, 0.6)], [w, y, 0.3], [0, y + 4.6, 1]]), M.cham) + vach(`M${f(-w + 1 + 5 * beo)} ${f(y + 3.4)}Q0 ${f(y + 8.4)} ${f(w - 1 - 5 * beo)} ${f(y + 3.4)}`, M.chamDam, 2.4) }
  /** Bánh bao, đáy giữa ở (x, y), rộng 96k. */
  const banhBao = (x, y, k = 1) => (k < 0.02 ? '' : `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k * 100) / 100})">${mien(outline([[-49, -12, 0.8], [-44, -38], [-20, -60], [0, -68, 0.7], [20, -60], [44, -38], [49, -12, 0.8], [32, 0], [-32, 0]]), M.trang, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`)}${vach('M0-64Q-4-50-18-42M0-64Q2-50 0-40M0-64Q8-52 20-43', '#d8cbb0', 4)}</g>`)
  const CHO_BANH = [[-86, 0], [0, 4], [86, 0], [-44, -56], [44, -56]]
  const CHAN_BAN = E(0, 846, 92, 12, NEN_DAM) + vach('M0 660V838', GO_DAM, 26) + hop(-78, 828, 78, 850, 10, GO_DAM) + hop(-150, YG + 18, 150, YG + 50, 14, GO), DIA_BB = mien(`M-146 ${YG - 8}H146Q132 ${YG + 22} 88 ${YG + 22}H-88Q-132 ${YG + 22}-146 ${YG - 8}Z`, '#8fb7c4')
  /** Khung chung: nền, bàn, đĩa. con(i): bánh thứ i còn trên đĩa không. */
  const BAN_BAO = (x) => {
    const s = x.el(x.sau, 'g'), b = x.el(x.sau, 'g'); s.innerHTML = hop(-20, 800, 1044, 1044, 0, NEN)
    return (ta, hien, con) => { const h = kep(hien), z = kep(hien, 0, 1.1); s.style.opacity = h; b.setAttribute('transform', `translate(${XG} 850) scale(${f((0.6 + 0.4 * z) * 100) / 100} ${f(z * 100) / 100}) translate(0 -850)`); const k = CHO_BANH.map((_, i) => con(i)).join(); if (b.k !== k) { b.k = k; b.innerHTML = CHAN_BAN + CHO_BANH.map(([X, Y], i) => (con(i) ? banhBao(X, YG - 4 + Y, 1) : '')).join('') + DIA_BB } }
  }
  const AN = [[4, 0.85], [3, 1.3], [2, 1.75], [1, 2.2], [0, 2.65]], BAT = 3.95, ROIC = 0.95
  const BEO = (t) => 0.3 + AN.reduce((a, [, b]) => a + 0.14 * nay((t - b - 0.36) / 0.32), 0) + 0.03 * S(t * 24) * khoang(t, 3.45, BAT, 0.15) + 0.07 * khoang(t, 3.3, BAT, 0.3)
  /** Một cái bánh từ đĩa lên miệng: trả về [điểm, cỡ] hoặc null. */
  const duaBanh = (t, t0, i, mieng) => { const u = (t - t0) / 0.38; if (u < 0 || u > 1) return null; const A = [XG + CHO_BANH[i][0], YG - 4 + CHO_BANH[i][1]], w = muot(u); return [[tron(A[0], mieng[0], w), tron(A[1], mieng[1] + 30, w) - 70 * S(w * PI)], 1 - 0.75 * muot((u - 0.72) / 0.28)] }
  Object.assign(CANH, {
    胖: {
      lon: LB, dat: YB, D: 9.2, vai: { muc: { ai: 'mucbeo', x: XB } },
      dien: ['0.4 muc nhin phai', '3.2 muc nhin xuong', '3.5 muc mat tron 0.45', '3.98 muc mat tron 0.95', '4 muc nhin trenphai', '4.8 muc nhin phai', '5.35 muc nhin ta', '5.55 muc mat vui 2.5', '8.4 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, rungB = 0.05 * rung(ta, BAT, 19, 3.2) + 0.022 * S(ta * 8.4) * khoang(ta, 5.6, 8, 0.3), k = (this.k = BEO(ta) + rungB); doiThan(m, thanBung(k)); p.nhinRot *= 0.6; p.q += 0.05 * rung(ta, BAT, 17, 4)
        const mieng = m.raSan(p, [6, -50]); this.banh = null; for (const [i, t0] of AN) { const b = duaBanh(ta, t0, i, mieng); if (b) this.banh = b; p.q += 0.05 * rung(ta, t0 + 0.38, 18, 7) }
        const xuoi = (s) => ({ c: [s * (42 + 19 * k), -18], k: 0.9, dai: 40 }); p.tay.T = xuoi(-1); p.tay.P = xuoi(1)
        // Tay phải đi lấy bánh, đưa lên miệng, năm lần liền; rồi hai tay xoa bụng.
        if (ta > 0.45 && ta < 3.4) {
          const ds = AN.map(([i, t0]) => [t0, [XG + CHO_BANH[i][0] - 20, YG - 34 + CHO_BANH[i][1]]]), j = ds.findIndex(([t]) => ta < t), MI = [mieng[0] - 8, mieng[1] + 10], o = { k: 0.4, tr: 1 }
          if (this.banh) tayToi(vai, the, 'muc', 'P', [this.banh[0][0] - 30 * this.banh[1], this.banh[0][1] - 20], 1, o)
          else if (j >= 0) { const t1 = j ? ds[j - 1][0] + 0.38 : 0.45, u = len(ta, t1, ds[j][0] - t1), A = j ? MI : m.raSan(p, p.tay.P.c), B = ds[j][1]; tayToi(vai, the, 'muc', 'P', [tron(A[0], B[0], u), tron(A[1], B[1], u) - 40 * S(u * PI)], 1, o) } else tayToi(vai, the, 'muc', 'P', MI, 1 - len(ta, 3.03, 0.35), o)
        }
        const xoa = khoang(ta, 5.3, 8.5, 0.35); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (27 + 8 * C(ta * 4.2)), -37 + s * 8 * S(ta * 4.2)], k: 1.25, dai: 58, tr: 1 }, xoa)
        p.chan = (i, c) => [c[0] * 1.15, c[1] + 0.5]
      },
      dung(x) {
        const nen = BAN_BAO(x), m = x.vai.muc.m, ao = el(m.gThan, 'g'), g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const z = kep(nay((ta - 0.25) / 0.4)) * kep((9.1 - ta) / 0.25), bat = ta >= BAT, k = this.k
          nen(ta, hien, (i) => ta < AN.find((a) => a[0] === i)[1]); ao.style.opacity = z; ao.innerHTML = quan(ngang(-29 + 8 * k, k) + 1, 0, k) + aoCuc(k, null, bat, kep((k - 0.45) / 0.55) * (bat ? 1 + 0.3 * rung(ta, BAT, 18, 4) : 1))
          let d = this.banh ? banhBao(this.banh[0][0], this.banh[0][1] + 20, this.banh[1]) : ''
          // Cái cúc bật tung, vẽ một vòng cung, rơi leng keng vào đĩa không.
          if (bat) {
            const A = m.raSan(the.muc, [0, -38]), u = (ta - BAT) / ROIC, B = [XG - 20, YG + 2], v = kep((u - 1) / 0.32), X = u < 1 ? tron(A[0], B[0], u) : B[0] + 34 * v, Y = u < 1 ? tron(A[1], B[1], u) - 1120 * u * (1 - u) : B[1] - 46 * S(v * PI), xoay = ta < BAT + ROIC * 1.32 ? ta * 1100 : 0, det = u < 1.32 ? Math.max(0.5, Math.abs(C(ta * 13))) : 0.46, o = kep((9 - ta) / 0.2)
            d += `<g transform="translate(${f(X)} ${f(Y)}) scale(${f(o * 100) / 100} ${f(det * o * 100) / 100}) rotate(${f(xoay % 360)})">${cham(0, 0, 19, M.trang, `stroke="${GO}" stroke-width="4"`)}${[[-5, -5], [5, -5], [-5, 5], [5, 5]].map(([a, b]) => cham(a, b, 2.8, '#a4977c')).join('')}</g>`
            const w = (ta - BAT) / 0.32; if (w < 1) d += vach([[-1, -0.7], [-0.2, -1.1], [0.7, -0.9]].map(([a, b]) => `M${f(A[0] + a * (30 + 30 * w))} ${f(A[1] + b * (30 + 30 * w))}l${f(a * 28 * (1 - w))} ${f(b * 28 * (1 - w))}`).join(''), M.trang, 8)
            const e = (ta - BAT - ROIC) / 0.35; if (e > 0 && e < 1) d += vach(`M${f(B[0] - 50 - 20 * e)} ${B[1] - 30}l-16-14M${B[0]} ${f(B[1] - 48 - 20 * e)}v-20M${f(B[0] + 60 + 20 * e)} ${B[1] - 30}l16-14`, M.trang, 7, `opacity="${f((1 - e) * 10) / 10}"`)
          }
          g.innerHTML = d
        }
      },
    },
    瘦: {
      lon: LB, dat: YB, D: 9.6, vai: { muc: { ai: 'mucgay', x: XB } }, TUT: [0.95, 3.35], KEO: [1.8, 4.0], LAY: 5.15,
      dien: ['0.6 muc nhin ta', '1.02 muc mat tron 0.6', '1.35 muc nhin xuong', '2.15 muc nhin ta', '2.4 muc mat vui 0.8', '3.4 muc mat tron 0.55', '3.6 muc nhin xuong', '4.35 muc nhin ta', '4.7 muc nhin phai', '5.5 muc mat vui 0.6', '6.1 muc nhin xuong', '7.05 muc mat tron 0.45', '7.5 muc mat vui 1.3', '7.55 muc nhin ta', '8.9 muc nhin ta'],
      tut(t) { return this.TUT.reduce((a, b, i) => a + kep((t - b) / 0.26) ** 2 * (1 - nay((t - this.KEO[i]) / 0.28)), 0) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, tut = (this.t = kep(this.tut(ta), 0, 1.05)), xuong = muot((ta - 5.62) / 1.15), ve = 1 - muot((ta - 9.2) / 0.3); p.nhinRot *= 0.7
        // Miếng bánh trôi từ miệng xuống bụng thành một cục tròn, đúng chỗ lưng quần.
        const co = ta > 5.53 ? 18 * nay((ta - 5.53) / 0.2) * tron(0.62, 1, xuong) * ve : 0; this.phinh = co > 0.1 ? [tron(-58, -35, xuong), co] : null; doiThan(m, thanBung(-1, this.phinh)); this.co = ta > 6.75 ? 1 : 0
        const mieng = m.raSan(p, [3, -54]); this.banh = duaBanh(ta, this.LAY, 3, mieng)
        for (const b of this.KEO) p.q -= 0.08 * xung(ta, b, b + 0.3); p.q += 0.05 * rung(ta, 6.77, 17, 6); p.rot += 1.6 * S(ta * 1.7)
        // Giữ quần: hai tay kéo lên, buông ra là tụt, rồi một tay giữ một tay lấy bánh.
        const lung = (s) => ({ c: [s * 31, lungQuan(tut) + 2], k: 0.75, dai: 46 }), g1 = khoang(ta, 1.6, 3.25, 0.2), g2 = khoang(ta, 3.8, 7.25, 0.2)
        p.tay.T = phaTay(p.tay.T, lung(-1), Math.max(g1, g2)); p.tay.P = phaTay(p.tay.P, lung(1), Math.max(g1, g2 * (1 - khoang(ta, 4.75, 5.95, 0.25))))
        tayToi(vai, the, 'muc', 'P', this.banh ? [this.banh[0][0] - 26, this.banh[0][1] - 16] : ta < this.LAY ? [XG + CHO_BANH[3][0] - 26, YG - 76] : [mieng[0] + 20, mieng[1] + 10], khoang(ta, 4.8, 5.85, 0.25), { k: 0.4, tr: 1 })
        const mung = khoang(ta, 7.3, 8.9, 0.3); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 46, -84 + 3 * S(ta * 7 + s)], k: 0.8, dai: 54 }, mung)
      },
      dung(x) {
        const nen = BAN_BAO(x), m = x.vai.muc.m, ho = el(m.gSau, 'g'), ao = el(m.gThan, 'g'), g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const z = kep(nay((ta - 0.25) / 0.4)) * kep((9.5 - ta) / 0.25), D = `translate(${f(1.2 * S(ta * 3.1) * (1 - this.co))} 0)`; nen(ta, hien, (i) => i !== 3 || ta < this.LAY)
          ho.style.opacity = ao.style.opacity = z; ho.innerHTML = E(0, lungQuan(this.t) + 0.6, 31, 4.6, M.chamDam); ho.setAttribute('transform', D); ao.innerHTML = aoCuc(-1, this.phinh, 0, 0) + `<g transform="${D}">${quan(31, this.t)}</g>`
          g.innerHTML = this.banh ? banhBao(this.banh[0][0], this.banh[0][1] + 20, this.banh[1]) : ''
        }
      },
    },
  })

  /* ================= 肥: lợn béo múp, mỡ rung rung ================= */
  const BUOC_L = 5.4, DUNG_L = 4.2, TAO_R = [5.15, 5.95]
  /** Mỡ rung: theo từng bước chân, dừng rồi vẫn còn sóng sánh, táo rơi trúng thì rung mạnh. */
  const LAC_MO = (t) => 0.9 * S(t * 2 * BUOC_L - 0.9) * khoang(t, 0.6, DUNG_L + 0.1, 0.3) + 1.9 * rung(t, DUNG_L, 13, 2.6) + 2.2 * rung(t, TAO_R[0], 15, 3.4) + 1.3 * rung(t, TAO_R[1], 15, 3.4)
  Object.assign(DO_THEM, { ngannmo: () => [{ lop: 'than', thu: 2, goc: [12, -30], ve: '<path fill="#f3bcbd"/>', P: [[[-7, -25], [10, -33], [32, -32], [45, -23], [39, -13], [20, -8], [2, -9], [-9, -16]]] }, { lop: 'than', thu: 2, goc: [20, -50], ve: '', song: (g, t) => { const k = LAC_MO(t); g.innerHTML = vach(`M9-60Q${f(16 + 1.2 * k)}-51 ${f(11 + k)}-41M${f(52 + 1.6 * k)}-36Q${f(56 + 1.6 * k)}-27 ${f(50 + 1.2 * k)}-19`, '#d77f88', 2.8) } }] })
  Object.assign(CANH, {
    肥: {
      lon: 6.1, dat: 838, D: 9.2, vai: { conlon: { x: 470, them: ['ngannmo'] } },
      dien: ['0.8 conlon mat vui 0.9', '2.3 conlon nhin ta', '2.7 conlon mat vui 0.9', '4.3 conlon nhin ta', '5.15 conlon mat tron 0.7', '6.2 conlon nhin xuongtrai', '6.7 conlon mat vui 1.1', '7.9 conlon nhin ta', '8 conlon mat vui 0.8'],
      sua(the, ta, vai) {
        const p = the.conlon, di = khoang(ta, 0.6, DUNG_L, 0.3), a = ta * BUOC_L, k = LAC_MO(ta), lun = TAO_R.reduce((s, b, i) => s + [15, 8][i] * Math.exp(-Math.abs(ta - b - 0.05) * 16), 0)
        // Phồng ra quanh bụng, đáy bụng xệ xuống, cả khối mỡ đưa theo nhịp.
        cuDong(vai.conlon, { chan: di > 0.01 ? { pha: a, A: 6 * di, L: 8 * di } : undefined, them: [{ f: (X, Y, x, y) => {
          const b = muot((x + 34) / 26), tr = y < -13 ? 1 : 0, l = kep((y + 13) / -40), r = kep((x - 20) / 30), U = X + b * tr * (13 * r + k * 1.5 * (0.4 + r)); let V = Y - b * tr * 17 * l * (1 - 0.5 * r) + b * tr * k * 1.7 * (0.5 + 0.5 * S(x / 14)); V += lun * tr * l * Math.exp(-(((x - 26) / 19) ** 2)); if (Math.abs(y + 13) < 0.5 && x > -12) V += 5.5 + k * 0.9; return [U, V] } }] })
        p.rot += 3.4 * S(a) * di; p.dy -= 2.2 * Math.abs(S(a)) * di; p.q += 0.022 * S(2 * a - 0.5) * di; p.nhinRot *= 0.3
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), L1 = x.vai.conlon.m; L1.mon.find((q) => q.lop === 'sau').dong = (t) => `translate(${f(9 + LAC_MO(t))} 0)`; s.innerHTML = hop(-20, 790, 1044, 1044, 0, CO) + '<g></g>'
        const QU = (t) => 215 * (t < 0.9 ? 0 : t < DUNG_L - 0.3 ? t - 0.9 : DUNG_L - 1.2 + 0.3 * len(t, DUNG_L - 0.3, 0.6))
        const taoS = `<g transform="translate(0 6)">${mien(outline([[0, -34, 0.5], [18, -40], [36, -24], [34, 6], [16, 30], [0, 26, 0.6], [-16, 30], [-34, 6], [-36, -24], [-18, -40]]), M.son)}${vach('M0-34Q0-48 6-56', GO_DAM, 6)}${mien('M6-44Q22-62 36-50Q24-36 6-44Z', M.luc)}</g>`
        return (ta, the, { hien }) => {
          const q = QU(ta); s.style.opacity = kep(hien); bongCo(kep(hien), L1); let d = '', t = ''; for (let i = 0; i < 7; i++) { const X = vong(i * 207 + q, 1449) - 200, Y = [880, 946, 992][i % 3]; d += `M${f(X)} ${Y}l-10-20m10 20v-26m0 26l10-20` } s.lastChild.innerHTML = vach(d, '#7f9c66', 6)
          // Quả táo rơi trúng lưng, lún xuống, nảy hai cái rồi nằm ngay trước mõm.
          const L = x.vai.conlon.m.raSan(the.conlon, [26, -82]), [a, b] = TAO_R, sau1 = (t0) => Math.exp(-Math.abs(ta - t0 - 0.05) * 16); if (ta > a - 0.5 && ta < 9.05) {
            let X, Y, G; if (ta < a) { const u = (ta - a + 0.5) / 0.5; X = L[0]; Y = tron(-60, L[1] - 24, u * u); G = 20 } else if (ta < b) { const u = kep((ta - a - 0.1) / (b - a - 0.1)); X = L[0] - 12 * u; Y = L[1] - 24 + 60 * sau1(a) - 250 * S(u * PI); G = 20 - 200 * u } else { const u = kep((ta - b - 0.08) / 0.62), v = kep((ta - b - 0.7) / 0.3); X = tron(L[0] - 12, 120, u) - 8 * v; Y = tron(L[1] - 20, 858, u * u) - 150 * S(u * PI) * (1 - u * 0.3) - 30 * S(v * PI) + 34 * sau1(b); G = -180 - 170 * u - 10 * v }
            t = (ta > b + 0.4 ? E(X, 894, 44, 8, '#8aa673') : '') + `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(G)}) scale(${f(kep((9.05 - ta) / 0.2) * 100) / 100})">${taoS}</g>` } g.innerHTML = t
        }
      },
    },
  })

  /* ================= 圈: vẽ một vòng tròn đỏ quanh chân ================= */
  const TV = { x: 512, y: 806, rx: 338, ry: 104 }, VE_V = [0.85, 3.45], DONG = VE_V[1]
  const oVong = (g, k = 1) => [TV.x + TV.rx * k * C(g), TV.y + TV.ry * k * S(g)]
  Object.assign(CANH, {
    圈: {
      lon: 4.2, dat: 822, D: 8.8, vai: { muc: { x: 512 } },
      dien: ['0.5 muc nhin xuong', '3.55 muc nhin ta', '3.7 muc mat vui 0.8', '4.35 muc nhin xuong', '5.1 muc nhay 1 30', '5.75 muc nhin ta', '5.8 muc mat vui 1.4', '7.4 muc nhin trai', '7.8 muc nhin phai', '8.3 muc nhin ta'],
      goc: (t) => PI / 2 + 2 * PI * (0.35 * kep((t - VE_V[0]) / (VE_V[1] - VE_V[0])) + 0.65 * len(t, VE_V[0], VE_V[1] - VE_V[0])),
      sua(the, ta, vai) {
        // Tay trái vẽ nửa vòng từ trước ra sau lưng, chuyền phấn, tay phải vẽ nốt nửa kia về trước.
        const p = the.muc, g = (this.g = this.goc(ta)), a = khoang(ta, 0.45, 3.8, 0.35), trai = g < 1.5 * PI, P = (this.P = oVong(g)), c = C(g), s = S(g); p.rot += 8 * c * a; p.nhinRot *= 1 - a; if (ta < 3.5 && !p.mat) { p.gx = tron(p.gx, c * 1.05, a); p.gy = tron(p.gy, 0.25 + 0.75 * s, a) } p.q += 0.05 * a * Math.max(0, s)
        const t = trai ? 'T' : 'P', gan = khoang(g, 1.5 * PI - 0.75, 1.5 * PI + 0.75, 0.5); tayToi(vai, the, 'muc', t, [P[0], P[1] - 40], a, { k: 0.45, tr: s > 0.25 ? 1 : 0, dai: 40 }); const u = trai ? 'P' : 'T'; tayToi(vai, the, 'muc', u, [TV.x + (trai ? 50 : -50), 700], gan * a, { k: 0.8 }); this.a = a
        const h = khoang(ta, 5.8, 8.3, 0.3); for (const [q, z] of [['T', -1], ['P', 1]]) p.tay[q] = phaTay(p.tay[q], { c: [z * 56, -46 + 2 * S(ta * 2.4)], k: 0.9 }, h)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), sau = x.el(x.sau, 'g'); s.innerHTML = hop(-20, 640, 1044, 1044, 0, NEN) + '<g></g>'; const v = s.lastChild
        const cung = (a, b, k = 1) => { let d = ''; const n = Math.max(2, Math.ceil((b - a) * 14)); for (let i = 0; i <= n; i++) d += `${i ? 'L' : 'M'}${oVong(tron(a, b, i / n), k).map(f).join(' ')}`; return d }, LAN = 5.74
        return (ta, the, { hien }) => {
          s.style.opacity = kep(hien); const g1 = this.g, xong = ta >= DONG, nh = 0.02 * rung(ta, DONG, 14, 5) + 0.035 * rung(ta, LAN, 14, 4.5); let d = ''
          if (g1 > PI / 2 + 0.01) d += xong ? vach(cung(0, 2 * PI, 1 + nh) + 'Z', M.son, 22) : vach(cung(PI / 2, g1), M.son, 22)
          for (const t0 of [DONG, LAN, LAN + 0.22]) { const u = (ta - t0) / 0.9; if (u > 0 && u < 1) d += vach(cung(0, 2 * PI, 1 + 0.26 * muot(u)) + 'Z', M.son, 9 * (1 - u) + 1, `opacity="${f((1 - u) * 10) / 10}"`) }
          v.innerHTML = d
          // Viên phấn trong tay, bụi phấn rơi lả tả. Lúc ở sau lưng thì khuất sau người.
          let q = ''; const [X, Y] = this.P, z = muot((this.a - 0.75) / 0.25) * (ta > 3.4 ? 1 - muot((ta - 3.5) / 0.25) : 1); if (z > 0.02) { q = `<g transform="translate(${f(X)} ${f(Y)}) scale(${f(z * 100) / 100}) rotate(${f(24 * C(g1))})">${hop(-13, -78, 13, 4, 7, '#e2675a', `stroke="${GIAY}" stroke-width="6" paint-order="stroke"`)}</g>`; if (!xong && ta > VE_V[0]) for (let i = 0; i < 5; i++) { const a = vong(ta * 2.2 + i / 5, 1); q += cham(f(X + 34 * S(i * 2.6) * a), f(Y - 6 + 26 * a), f(6 * (1 - a)), '#e2857a') } }
          const truoc = S(g1) > 0.1; g.innerHTML = truoc ? q : ''; sau.innerHTML = truoc ? '' : q
        }
      },
    },
  })

  /* ================= 直 弯: cùng cây gậy. Thẳng đơ, hay cong như cầu vồng ================= */
  const LG = 4, YCG = 858, XMG = 252, XCG = 548, CAO_G = 140
  /** Uốn điểm (x, y) sang phải: chân đứng yên, cả thân cao H cong thành một cung g radian. */
  const uon = (g, H) => ([x, y, k]) => { if (Math.abs(g) < 1e-3) return [x, y, k]; const v = Math.max(0, -y), a = (g * v) / H, R = H / g; return [R * (1 - C(a)) + x * C(a), -R * S(a) + x * S(a) + (y > 0 ? y : 0), k] }
  const gayD = (g) => { const T = []; for (let i = 0; i <= 13; i++) T.push([9.5, -4 - i * 9.8]); const D = [[9, 0, 0.6], ...T, [6, -138.5], [0, -CAO_G], [-6, -138.5], ...T.map(([x, y]) => [-x, y]).reverse(), [-9, 0, 0.6]]; return outline(D.map(uon(g, CAO_G))) }
  const mucCong = (g) => { const Y = [-118.5, -108, -96, -87.5, -82.5, -76, -68, -58, -48, -39, -31, -20], P = Y.map((y, i) => [ngang(y, 0) + (i % 2 ? 0.4 : -0.4), y, y === -82.5 ? 0.5 : y === -87.5 ? 0.8 : 1]); return outline([[0, -124, 1], ...P, [0, -18, 1], ...P.map(([x, y, m]) => [-x + 0.7, y - 0.4, m]).reverse()].map(uon(g, 124))) }
  Object.assign(NHAN_VAT, {
    caygay: vat('Cây gậy', 19, CAO_G, gayD(0), { x: 5.2, y: -98, to: 1.15 }, () => [{ lop: 'than', thu: 0, goc: [0, -10], ve: '' }], { mau: { mau: GO } }),
    muccong: { ten: 'Mực dẻo', cao: 0.9, than: { w: 1, h: 1, seed: 7, D: mucCong(0) }, mat: { y: -52, x: 12.5 }, mon: () => [] },
  })
  /** Đặt mặt theo chỗ cong. */
  const congMat = (m, g, H) => { const y = m.m.y, [X, Y] = uon(g, H)([0, y]); m.gMat.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(((g * -y) / H) * deg)}) translate(0 ${-y})`) }
  /** cong(t): [gậy cong, mực cong] tính bằng radian. */
  const GAY = (o) => ({
    lon: LG, dat: YCG, D: o.D, vai: { gay: { ai: 'caygay', x: XCG }, muc: { ai: 'muccong', x: XMG } }, dien: o.dien,
    sua(the, ta, vai) {
      const p = the.muc, q = the.gay, [a, b] = (this.c = o.cong(ta)); doiThan(vai.gay.m, gayD(a)); doiThan(vai.muc.m, mucCong(b)); nin(vai.gay.m, q, ta, o.D, 0); q.dat = 0.9; q.gx *= 0.35; q.gy *= 0.5; p.nhinRot *= 0.25; o.sua(p, q, ta, vai, the, a, b)
    },
    dung(x) {
      const s = x.el(x.sau, 'g'), G = x.vai.gay.m, m = x.vai.muc.m, vong1 = G.mon[0].g; s.innerHTML = hop(-20, 800, 1044, 1044, 0, NEN); G.bong.style.fill = m.bong.style.fill = NEN_DAM; const bong = x.el(s, 'ellipse', { cy: YCG + 1, ry: 9, fill: NEN_DAM })
      return (ta, the, { hien }) => {
        const [a, b] = this.c, U = uon(a, CAO_G), h = kep(hien); s.style.opacity = h; congMat(G, a, CAO_G); congMat(m, b, 124)
        // Hai vòng sơn vàng và mũ gậy, cong theo thân.
        vong1.innerHTML = [[-128, -121], [-114, -110], [-20, -13]].map(([y0, y1]) => mien('M' + [[9.2, y0], [9.2, y1], [-9.2, y1], [-9.2, y0]].map((q) => U(q).map(f).slice(0, 2).join(' ')).join('L') + 'Z', '#f0c457')).join('')
        const [X] = U([0, -CAO_G]), k = muot((a - 1.2) / 1.9); bong.setAttribute('cx', f(XCG + X * LG)); bong.setAttribute('rx', f(46 * k))
      }
    },
  })
  Object.assign(CANH, {
    直: GAY({
      D: 8.6, dien: ['0.5 muc nhin gay', '0.7 gay nhin muc', '1.15 muc nhin ta', '1.2 gay nhin ta', '3.3 muc mat ngu 1.35', '3.95 gay nhin muc', '4.5 gay mat tron 0.4', '4.66 muc mat tron 0.4', '5.4 gay nhin ta', '5.6 gay mat vui 1', '6.3 muc nhin gay', '6.7 muc nhin ta', '6.9 muc mat vui 0.9'],
      /** Mực đang đứng oằn, thấy gậy thì bật thẳng đơ. Mỏi quá lại oằn, gậy liếc một cái, thẳng ngay. */
      cong: (t) => [0, 0.42 * (1 - nay((t - 0.95) / 0.22)) * nay(t / 0.4) + 0.5 * len(t, 3.05, 1.1) * (1 - nay((t - 4.62) / 0.2)) + 0.03 * rung(t, 1.12, 34, 5) + 0.035 * rung(t, 4.78, 34, 5)],
      sua(p, q, ta) {
        const th = Math.max(0, nay((ta - 0.95) / 0.22) * (1 - len(ta, 3.05, 1)) + (ta > 4.6 ? nay((ta - 4.62) / 0.2) : 0)) * (1 - len(ta, 8.1, 0.4)); p.q -= 0.075 * th; p.nhinRot *= 1 - kep(th)
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 33, -3], k: 0.12, dai: 30 }, kep(th)); p.chan = (i, c) => [c[0] * (1 - 0.2 * kep(th)), c[1]]
        q.q -= 0.02 * xung(ta, 4.45, 4.75)
      },
    }),
    弯: GAY({
      D: 9, dien: ['0.5 muc nhin gay', '0.7 gay nhin muc', '1.05 gay nhin phai', '1.5 muc mat tron 0.6', '2.3 muc nhin phai', '3.2 gay nhin ta', '3.6 gay mat vui 1.3', '3.9 muc mat vui 1.2', '5.4 muc nhin gay', '5.6 gay nhin trai', '6.3 muc mat vui 1.1', '6.4 gay mat vui 1.1', '7.9 muc nhin ta', '8 gay nhin ta'],
      cong(t) { const du = 0.05 * S(t * 2.3) * khoang(t, 3.2, 8.4, 0.4); return [PI * 0.985 * (0.9 * len(t, 0.95, 1.75) + 0.1 * nay((t - 2.3) / 0.6)) + 0.05 * rung(t, 2.75, 13, 3.5), 1.24 * len(t, 1.15, 1.8) + 0.07 * rung(t, 2.95, 12, 3.2) + du] },
      sua(p, q, ta, vai, the, a, b) {
        // Tay phải chống xuống đất cho khỏi ngã, tay trái vắt lên theo chiều cong.
        const k = len(ta, 1.7, 1); p.tay.P = phaTay(p.tay.P, { c: [57, -1], k: 0.55, dai: 48 }, k); p.tay.T = phaTay(p.tay.T, { c: [-30, -66 + 2.5 * S(ta * 2.3)], k: 0.7, dai: 52 }, k); p.dx -= 5 * k
      },
    }),
  })

  /* ================= 曲: con đường chữ S nối nhau, đạp xe lượn theo ================= */
  const TC = tuyen([[1090, 92], [860, 80], [560, 84], [450, 104], [350, 122], [350, 142], [470, 156], [600, 172], [680, 178], [770, 196], [880, 220], [880, 262], [750, 286], [600, 312], [450, 318], [310, 350], [150, 388], [150, 462], [330, 494], [520, 528], [640, 530], [770, 570], [868, 624], [860, 742], [740, 784], [560, 822], [430, 826], [290, 874], [130, 930], [110, 1010], [90, 1120]])
  const RC = (s) => { const y = TC(kep(s)).y; return tron(7, 74, kep((y - 90) / 900) ** 1.15) }, CC = (y) => tron(0.06, 1, kep((y - 90) / 800) ** 1.1), rC = ([x, y]) => [(x - 512) / 4, (y - 1000) / 4]
  Object.assign(NHAN_VAT, { duongchus: vat('Đường chữ S', 250, 250, dai(TC, 0, 1, RC, rC, 170), { giua: (362 - 512) / 4, x: 13, y: (849 - 1000) / 4, to: 1.75 }, () => [], { mau: { mau: '#56606b' } }) })
  const QC = (t) => 0.33 + 0.468 * (0.55 * kep((t - 0.9) / 6) + 0.45 * muot((t - 0.9) / 6))
  Object.assign(CANH, {
    曲: {
      lon: 4, dat: 1000, D: 9.2, vai: { duong: { ai: 'duongchus', x: 512 }, muc: { x: 512, lon: 0.76, rieng: 1 } },
      dien: ['1 duong nhin trenmuc', '7.6 duong mat vui 1.1', '1 muc nhin xuong', '3 muc mat vui 0.8', '5.2 muc mat vui 0.8', '7.1 muc nhin ta', '7.4 muc mat vui 1.3'],
      sua(the, ta, vai) {
        const d = the.duong, p = the.muc, m = vai.muc.m, D = vai.duong.m; nin(D, d, ta, this.D, 0); d.dat = 0; const s = QC(ta), P = TC(s), k = CC(P.y), dung1 = khoang(ta, 1, 6.8, 0.3), huong = kep(P.tx * 2.4, -1, 1), nga = kep((TC(s + 0.03).tx - TC(s - 0.03).tx) * -26 * Math.sign(P.ty || 1), -13, 13); this.o = { ...P, k, huong, nga }
        if (d.mat !== 'vui') { const a = P.x - 362, b = P.y - 120 - 849, l = Math.hypot(a, b) || 1; d.gx = (a / l) * 0.9; d.gy = (b / l) * 0.9 }
        // Xe nhìn ngang, sang khúc quanh thì quay đầu: bề ngang xe co về 0 rồi mở ra phía kia.
        const B = 4 * k, a = (s * TC.dai) / (15 * Math.max(0.35, k)), X = P.x, Y = P.y + 6 * k, g = (nga * huong * 0 + 9 * huong * dung1 + nga) * PI / 180; this.a = a; this.B = B; this.goc1 = nga
        const den = ([u, v]) => { const x1 = u * B * huong, y1 = v * B, r = (nga * PI) / 180; return [X + x1 * C(r) - y1 * S(r), Y + x1 * S(r) + y1 * C(r)] }
        p.hien = k * nay((ta - 0.55) / 0.35) * (1 - muot((ta - 8.85) / 0.25)); p.dat = 0; p.nhinRot = 0; const yen = den([-17, -45]); m.x = yen[0]; m.y = yen[1]; p.rot += (g * 180) / PI
        const len1 = kep(p.hien / Math.max(0.01, k)); if (p.hien > 0.02) {
          const ban = (z) => den([2 + 7 * C(a + z * PI), -17 + 7 * S(a + z * PI)]); p.chan = (i, c) => { if (i !== 1 && i !== 3) return [c[0] * 0.9, c[1] - 3]; const r = m.vaoRieng(p, ban(i === 1 ? 0 : 1)); return [tron(c[0], r[0], len1), tron(c[1], r[1], len1)] }
          const L = den([13, -53]); for (const [t, o] of [['T', -6], ['P', 5]]) tayToi(vai, the, 'muc', t, [L[0] + o * k, L[1]], 1, { k: 0.55, tr: 1 }); const v = khoang(ta, 7.4, 8.8, 0.3); p.tay.T = phaTay(p.tay.T, { c: [-56 - 10 * S(ta * 12), -90], k: 0.8, dai: 60 }, v)
        }
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), m = x.vai.duong.m, vk = el(m.gThan, 'g'), xe = document.createElementNS(NS, 'g'); boVien(m); x.vai.muc.m.g.before(xe)
        s.innerHTML = hop(-20, -20, 1044, 120, 0, TROI) + mien('M-20 78Q200 40 470 66T1044 50V1044H-20Z', '#b7cb9d') + mien('M-20 250Q300 196 620 236T1044 214V1044H-20Z', CO) + mien(dai(TC, 0, 1, (q) => RC(q) * 1.24 + 3, (q) => q, 170), '#e9dcb8')
        let v = ''; for (let i = 0; i < 46; i++) { const a = 0.02 + i * 0.0214, b = a + 0.0105, A = TC(a), w = RC(a) * 0.075; if (Math.hypot(A.x - 362, A.y - 849) > 88) v += vach('M' + [0, 0.5, 1].map((u) => { const q = TC(tron(a, b, u)); return rC([q.x, q.y]).map(f).join(' ') }).join('L'), '#f3dfa0', f(Math.max(0.5, w * 0.5) * 10) / 10) } vk.innerHTML = v
        const BUI = [[120, 250, 0.3], [620, 440, 0.55], [470, 652, 0.75], [96, 690, 0.9], [560, 960, 1.1], [900, 900, 1.05]].map(([X, Y, k], i) => `<g transform="translate(${X} ${Y}) scale(${k})">${mien('M-58 0C-74-34-44-58-22-46C-12-76 34-72 36-44C62-52 74-20 56 0Z', i % 2 ? '#6f9a56' : M.luc)}</g>`).join(''); s.insertAdjacentHTML('beforeend', BUI)
        return (ta, the, { hien }) => {
          const h = kep(hien), o = this.o, z = kep(the.muc.hien / Math.max(0.01, o.k), 0, 1.1); s.style.opacity = vk.style.opacity = h
          xe.innerHTML = z < 0.02 ? '' : E(o.x, o.y + 8 * o.k, 200 * o.k * Math.max(0.25, Math.abs(o.huong)), 13 * o.k, '#434c56') + `<g transform="translate(${f(o.x)} ${f(o.y + 6 * o.k)}) rotate(${f(this.goc1)}) scale(${(this.B * o.huong * z || 0.001).toFixed(3)} ${(this.B * z).toFixed(3)})">${DO_CANH.xeDap(this.a * deg)}</g>`
        }
      },
    },
  })

  /* ================= 斜 平: cùng dải đất, cùng con mực, cùng quả bóng. Đất nghiêng đi, hay đất được là phẳng ================= */
  const YD = 716, LD = 4, rD = ([x, y]) => [(x - 512) / LD, (y - 1000) / LD], GX = 500, RB = 36 * 2.1
  const datD = (Y) => { let d = ''; for (let X = -60; X <= 1084; X += 12) d += `${d ? 'L' : 'M'}${rD([X, Y(X)]).map(f).join(' ')}`; return `${d}L${rD([1084, 1120]).map(f).join(' ')}L${rD([-60, 1120]).map(f).join(' ')}Z` }
  /** Lồi lõm lúc đầu. */
  const GO_GHE = (X) => -34 * S(X / 47 + 0.6) - 17 * S(X / 21.5) + 6
  /** Góc nghiêng (độ) của 斜 ở giây t, và mặt đất nghiêng có gờ cuốn lên ở góc thấp. */
  const NGHIENG = (t) => 16.5 * (0.86 * len(t, 0.85, 1.35) + 0.14 * nay((t - 1.9) / 0.6)) + 0.7 * rung(t, 2.3, 11, 3)
  const doc = (t) => { const k = Math.tan(NGHIENG(t) / deg), z = kep(NGHIENG(t) / 14); return (X) => YD + k * (X - 512) - 150 * z * kep((X - 872) / 170) ** 1.7 }
  const TX = (t) => tron(332, 896, 0.75 * kep((t - 0.8) / 3) + 0.25 * muot((t - 0.8) / 3)), RL2 = 76
  const phang = (t) => { const X0 = TX(t), het = len(t, 3.3, 0.6); return (X) => YD + GO_GHE(X) * muot((X - X0 + 12) / 74) * (1 - het) }
  Object.assign(NHAN_VAT, {
    daidat: vat('Dải đất nghiêng', 280, 100, datD(doc(0)), { x: 15, y: (890 - 1000) / LD, to: 2 }, () => [], { mau: { mau: DAT } }),
    datlom: vat('Dải đất lồi lõm', 280, 100, datD(phang(0)), { x: 15, y: (890 - 1000) / LD, to: 2 }, () => [], { mau: { mau: DAT } }),
    xelu: vat('Xe lu', 122, 104, outline([[-60, -6, 0.6], [-42, 0], [-20, -8, 0.6], [6, -14, 0.4], [24, -5, 0.6], [37, -1], [59, -17], [56, -40], [36, -51, 0.6], [14, -60, 0.4], [10, -96, 0.3], [16, -104, 0.4], [-42, -104, 0.4], [-38, -94, 0.3], [-38, -62, 0.4], [-62, -58, 0.5], [-66, -34]]), { giua: -23, x: 11, y: -47, to: 1.45 }, () => [
      { lop: 'than', thu: 0, goc: [-14, -62], ve: hop(-36, -98, 11, -60, 2, GIAY) + hop(-36, -98, 11, -60, 2, '#cfe4ea') + vach('M-34-60V-98M9-60V-98', '#c08a1e', 5) + hop(-45, -108, 19, -97, 5, M.cam) },
      { lop: 'than', thu: 1, goc: [36, -26], ve: '', song: (g, t) => { const q = (((TX(t) - TX(0)) / RL2) * deg) % 360, nan = (x, y, r, m) => `<g transform="translate(${x} ${y}) rotate(${f(q * (26 / r))})">${vach(`M${-r * 0.52} 0H${r * 0.52}M0 ${-r * 0.52}V${r * 0.52}`, m, 3)}</g>`; g.innerHTML = cham(-42, -20, 20, '#3b3a3a') + cham(-42, -20, 10.5, '#8d999c') + nan(-42, -20, 18, '#6f7674') + cham(36, -26, 26, '#8d999c') + cham(36, -26, 20.5, '#b4bfc1') + nan(36, -26, 26, '#8d999c') + vach('M8-50L36-46V-26', '#c08a1e', 6) + cham(36, -26, 4.5, '#6f7674') } },
    ], { mau: { mau: VANG }, mauMat: M.muc }),
  })
  /** Lớp mặt đường sáng màu và vài viên sỏi, đi theo mặt đất. */
  const LOP_DAT = (m) => { const g = el(m.gThan, 'g'), q = (X, Y) => rD([X, Y]).map(f).join(' '); return (Y, h) => { let a = '', b = ''; for (let X = -60; X <= 1084; X += 12) { a += `${a ? 'L' : 'M'}${q(X, Y(X) - 1)}`; b = `L${q(X, Y(X) + (26 + 5 * S(X / 40)) * h)}` + b } g.innerHTML = mien(a + b + 'Z', '#cf9f6c') + `<g opacity="${h}">${[[110, 70, 15], [260, 190, 20], [700, 86, 16], [820, 180, 20], [330, 80, 11], [930, 96, 13]].map(([X, y, r]) => { const [x1, y1] = rD([X, Y(X) + y]); return E(x1, y1, (r * 1.5) / LD, (r * 0.8) / LD, DAT_DAM) }).join('')}</g>` } }
  /** Quả bóng lăn: đặt tâm bóng trên mặt đất Y ở X, đã lăn quãng q. */
  const datBong = (m, p, X, Y, q) => { p.nhinRot = 0; m.x = X; m.y = Y + 3; p.xoay = (q / RB) * deg }
  Object.assign(CANH, {
    斜: {
      lon: LD, dat: 1000, D: 9.4, vai: { dat: { ai: 'daidat', x: 512 }, bong: { ai: 'quabong', x: GX, y: YD, lon: 2.1 / LD }, muc: { x: 292, y: YD, lon: 0.8 } },
      dien: ['0.6 muc nhin bong', '0.95 dat mat tron 0.6', '1 muc mat tron 0.9', '1.5 bong mat tron 0.9', '1.9 muc nhin phai', '2 muc mat tron 1.1', '1.7 dat nhin phai', '3.5 muc mat ngu 0.35', '3.55 bong mat ngu 0.4', '3.9 muc nhin bong', '4.2 bong nhin muc', '4.35 muc nhin trai', '5.75 muc mat tron 0.9', '6.75 bong nhin trai', '7 muc nhin ta', '7.1 muc mat vui 1.2', '7.2 bong mat vui 1.1', '7.4 dat nhin phai', '7.5 dat mat vui 1'],
      bongX: (t) => { const u = kep((t - 1.2) / 1.1); return GX + 376 * u * u + 20 * rung(t, 2.3, 7, 2.4) * -1 },
      mucX(t) { return 292 + 450 * kep((t - 1.75) / 1.45) ** 1.9 - 12 * rung(t, 3.2, 12, 4) - 230 * (len(t, 4.4, 1.25) - kep((t - 5.7) / 0.75) ** 2) },
      sua(the, ta, vai) {
        const d = the.dat, p = the.muc, b = the.bong, a = NGHIENG(ta), Y = (this.Y = doc(ta)), m = vai.muc.m; nin(vai.dat.m, d, ta, this.D, 0); d.dat = 0; doiThan(vai.dat.m, datD(Y)); vai.dat.m.gMat.setAttribute('transform', `translate(0 ${f((Y(512) - YD) / LD)}) rotate(${f(a)} 0 ${(890 - 1000) / LD})`)
        const day1 = Math.max(0, this.mucX(ta) - 742) , X = this.bongX(ta) + 14 * xung(ta, 3.18, 3.5) + 12 * xung(ta, 6.42, 6.7) + day1 * 0.3, XC = X - RB * S(a / deg) * 0; datBong(vai.bong.m, b, XC, Y(X), X - GX); b.dat = 0; b.q += 0.12 * rung(ta, 3.2, 17, 7)
        // Mực gồng lại được một lúc rồi trượt; trèo ngược lên, lại trượt xuống.
        const x1 = this.mucX(ta), truot = khoang(ta, 1.75, 3.15, 0.2) + khoang(ta, 5.65, 6.45, 0.12), treo = khoang(ta, 4.35, 5.65, 0.2), gong = khoang(ta, 0.95, 1.85, 0.3); p.nhinRot *= 0.4; datChan(vai, the, 'muc', x1, Y(x1) + 4, treo > 0.02 ? -230 * len(ta, 4.4, 1.25) : 0, treo, 26); p.dat = 0
        p.rot += a * 0.92 - 15 * gong - 17 * truot + 15 * treo * -0.4 + 6 * rung(ta, 3.2, 14, 5) + 2 * S(ta * 30) * gong; p.q += 0.1 * truot + 0.1 * rung(ta, 3.2, 16, 6) + 0.1 * rung(ta, 6.45, 16, 6); if (truot > 0.05) p.chan = (i, c) => [c[0] + 13 * truot + i * 1.5 * truot, c[1] - (i % 2) * 2 * truot]
        const vung = Math.max(gong, truot); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 54, -72 + 13 * S(ta * 15 + s * 1.2)], k: 0.7, dai: 56 }, vung)
        const om = khoang(ta, 6.65, 9.1, 0.35); p.tay.P = phaTay(p.tay.P, { c: m.vaoRieng(p, [X - 20, Y(X) - 2 * RB + 14]), k: 0.8, dai: 50, tr: 1 }, om)
      },
      dung(x) { const m = x.vai.dat.m, lop = LOP_DAT(m); boVien(m); return (ta, the, { hien }) => lop(this.Y, kep(hien)) },
    },
    平: {
      lon: LD, dat: 1000, D: 9.6, vai: { dat: { ai: 'datlom', x: 512 }, lu: { ai: 'xelu', x: 226, y: YD, lon: RL2 / 26 / LD }, bong: { ai: 'quabong', x: GX, y: YD, lon: 2.1 / LD, rieng: 1 }, muc: { x: -130, y: YD, lon: 0.8, rieng: 1 } },
      dien: ['0.4 dat nhin len', '0.7 lu nhin phai', '1.3 dat mat ngu 0.5', '2 dat mat vui 1.6', '4.05 lu nhin trai', '4.2 muc nhin bong', '4.6 dat nhin len', '5.3 bong nhin xuong', '5.7 bong nhin ta', '6 muc nhin bong', '7.1 muc mat vui 1.3', '7.2 bong mat vui 1.2', '7.3 lu mat vui 1.2', '7.4 dat mat vui 1.2', '8.7 muc nhin ta', '8.7 lu nhin ta'],
      sua(the, ta, vai) {
        const d = the.dat, l = the.lu, p = the.muc, b = the.bong, Y = (this.Y = phang(ta)), chay = khoang(ta, 0.8, 3.8, 0.25), X = TX(ta); nin(vai.dat.m, d, ta, this.D, 0); d.dat = 0; doiThan(vai.dat.m, datD(Y))
        nin(vai.lu.m, l, ta, this.D, 0); const kl = RL2 / 26; vai.lu.m.x = X - 36 * kl; const tr = Y(X), sau1 = Y(X - 78 * kl); vai.lu.m.y = (tr + sau1) / 2 + 3 + 2.2 * S(ta * 41) * chay; l.rot = Math.atan2(tr - sau1, 78 * kl) * deg - 1.8 * xung(ta, 0.62, 1.1) + 2 * rung(ta, 3.8, 14, 5); l.dat = 0
        // Mực bưng bóng đi vào trên mặt đất đã phẳng, đặt xuống, buông tay, cúi nhìn: bóng không nhúc nhích.
        const q = tron(-130, 292, muot((ta - 3.05) / 1.75)), di = khoang(ta, 3.05, 4.8, 0.2), dat1 = len(ta, 4.95, 0.45), m = vai.muc.m; p.hien = ta > 2.9 ? 1 - muot((ta - 9.2) / 0.25) : 0; b.hien = p.hien; p.nhinRot *= 0.4; datChan(vai, the, 'muc', q, YD + 4, q + 130, di, 32); p.dat = 0; p.rot += 11 * xung(ta, 4.85, 5.75) + 13 * khoang(ta, 6, 6.95, 0.25); p.q += 0.12 * khoang(ta, 5.95, 7, 0.25) + 0.04 * xung(ta, 4.9, 5.6)
        const tay = m.raSan(p, [40, -42]), BX = tron(tay[0] + RB * 0.75, GX, dat1), BY = tron(tay[1] + RB * 0.75, YD, dat1); datBong(vai.bong.m, b, BX, BY, 0); b.dat = 0; b.q += 0.05 * rung(ta, 5.4, 17, 8)
        const om = khoang(ta, 2.8, 5.55, 0.2), B0 = [BX, BY - RB]; tayToi(vai, the, 'muc', 'P', [B0[0] - 8, B0[1] + RB - 8], om, { k: 0.7, tr: 0 }); tayToi(vai, the, 'muc', 'T', [B0[0] - RB + 8, B0[1] - 6], om, { k: 0.7, tr: 1, dai: 56 }); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 47, -84], k: 0.8, dai: 54 }, khoang(ta, 7.05, 8.6, 0.3))
      },
      dung(x) {
        const m = x.vai.dat.m, lop = LOP_DAT(m), g = x.el(x.truoc, 'g'); boVien(m)
        return (ta, the, { hien }) => {
          lop(this.Y, kep(hien)); let d = ''
          for (let i = 0; i < 6; i++) { const u = vong(ta * 1.1 + i / 6, 1), k = khoang(ta - u / 1.1, 0.8, 3.5, 0.1); if (k > 0) d += cham(f(Math.max(40, TX(ta - u / 1.1) - 270 - 20 * u)), f(YD - 14 - 46 * u), f((8 + 14 * u) * k), '#d9c3a0', `opacity="${f((1 - u) * 8) / 10}"`) } g.innerHTML = d
        }
      },
    },
  })
}
