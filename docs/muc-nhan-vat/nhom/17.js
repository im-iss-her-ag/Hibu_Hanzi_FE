/* Nhóm 17, phần nhà và bên trong nhà: 房 屋 室 楼 厅 堂 馆 店 院 库 厂 司 局.
   Dùng chung được: NHAN_VAT.ngoinha (nhà đỏ của 家 có mắt, đứng một mình), DO_CANH.cuaNgoiNha(m, u) mở cửa nhà ấy từ 0 tới 1. */
{
  const { goc, sao, tho, theo, dam, diBo } = DO_CANH, GO = '#a8703c', GO_DAM = '#7d4f28', GO_NHAT = '#d3a468', TOI = '#543628', KINH = '#cfe4ea', DAT = '#d3c5a6'
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`, hop = (x0, y0, x1, y1, r, m, them = '') => mien(goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]]), m, them)
  /** xung: một nhịp lên rồi xuống. len: lên từ giây a. giu: lên ở a, xuống ở b. rung: rung tắt dần từ giây a. */
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), len = (t, a, d) => muot((t - a) / d), giu = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r), rung = (t, a, w = 20, k = 6) => (t < a ? 0 : Math.exp(-(t - a) * k) * S((t - a) * w)), vong = (v, n) => ((v % n) + n) % n
  const doiThan = (m, d) => { if (m.dD !== d) m.than.setAttribute('d', (m.dD = d)) }
  /** Nhà cửa là đồ cứng: không phập phồng theo nhịp thở, không quay đầu, chỉ đưa mắt. */
  const nin = (m, p, ta, D) => { p.q += S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7); p.nhinRot = 0; p.dat = 0 }
  /** Nhà đưa mắt theo điểm X trên sân, mức u. */
  const ngo = (p, X, u, y = 0.75, tam = 512) => { p.gx = tron(p.gx, kep((X - tam) / 300, -1, 1), u); p.gy = tron(p.gy, y, u) }
  /** Bước tới chỗ X, huong là 1 (sang phải) hoặc -1. Chân bước liền nhịp dù đổi chiều. */
  const buoc = (p, m, X, huong, nhanh, dai = 30) => { const d = p.dx; diBo(p, (huong > 0 ? X + 3000 : X - 4000) / m.s, nhanh, dai); p.dx = d + (X - m.x) / m.s }
  /** Nhiều chặng đi: [[giây, X], …]. Trả về { X, di, huong }. */
  const chang = (ta, L) => { if (ta <= L[0][0]) return { X: L[0][1], di: 0, huong: 1 }; for (let i = 1; i < L.length; i++) if (ta < L[i][0]) { const [a, x0] = L[i - 1], [b, x1] = L[i], u = (ta - a) / (b - a); return { X: tron(x0, x1, x0 === x1 ? 0 : u * 0.6 + muot(u) * 0.4), di: x0 === x1 ? 0 : kep((ta - a) / 0.15) * kep((b - ta) / 0.15), huong: x1 >= x0 ? 1 : -1 } } return { X: L.at(-1)[1], di: 0, huong: 1 } }
  /** Vai phụ hiện ra ở giây a, thu lại trước khi hết màn. */
  const hienRa = (ta, a, D) => Math.max(0, Math.min(nay((ta - a) / 0.42), nay((D - 0.42 - ta) / 0.32)))
  /** Lồng một con mực vào khung cắt theo toạ độ sân, để nó khuất sau khung cửa. Trả về { w, cat(d) }, d rỗng là không cắt. */
  const khungCat = (x, m) => { const id = maId('kn'), c = x.el(x.el(x.truoc, 'clipPath', { id }), 'path'), w = x.el(null, 'g'); m.g.replaceWith(w); w.append(m.g); return { w, cat(d) { if (w.dD === d) return; w.dD = d; if (d) { c.setAttribute('d', d); w.setAttribute('clip-path', `url(#${id})`) } else w.removeAttribute('clip-path') } } }
  /** Dải đất phẳng chạy hết khung. */
  const dat = (y, h) => `<g opacity="${kep(h)}">${hop(-20, y, 1044, 1050, 0, DAT)}</g>`
  const O = (x0, y0, x1, y1) => `M${f(x0)} ${f(y0)}H${f(x1)}V${f(y1)}H${f(x0)}Z`

  /* ================= 房: ngôi nhà đỏ cười bằng cửa ================= */
  const NHA = { rong: 230, cua: 112 }
  Object.assign(NHAN_VAT, {
    ngoinha: vat('Ngôi nhà đỏ', 272, 295, goc([[-135, -122, 3], [-136, -149, 3], [0, -295, 6], [44.5, -247, 1], [44.5, -293, 2], [79.5, -293, 2], [79.5, -209, 1], [134, -148, 3], [136, -121, 3], [114, -142, 1], [115.5, 0, 1], [-115, 0, 1], [-113, -142, 1]]), { x: 23, y: -186, to: 2.5 }, () => {
      const q = el(null, 'g'); q.innerHTML = DO_CANH.nha('mau', NHA); const c = [...q.children].map((e) => e.outerHTML)
      return [{ lop: 'than', thu: 0, goc: [62, -210], ve: c[1] + c[2] + c[3] }, { lop: 'than', thu: 1, goc: [0, -200], ve: c[4] }, { lop: 'than', thu: 2, goc: [0, 0], ve: c[6] + c[7], song: (g) => { if (!g.querySelector('.canh path').getAttribute('d')) DO_CANH.moCua(g, 0) } }]
    }, { mau: { mau: M.son } }),
  })
  DO_CANH.cuaNgoiNha = (m, u) => { if (m.moCua !== u) DO_CANH.moCua(m.g, (m.moCua = u)) }
  const CUOI = [3.3, 5.1]
  Object.assign(CANH, {
    房: {
      lon: 2.72, dat: 916, D: 8.2, vai: { nha: { ai: 'ngoinha', x: 512 } },
      dien: ['0.9 nha nhin trai', '1.45 nha nhin phai', '1.95 nha nhin ta', '2.35 nha mat vui 0.8', '3.2 nha mat vui 2.2', '5.75 nha nhin xuong', '6.3 nha nhin ta', '6.9 nha mat vui 0.8'],
      mo(ta) { return nay((ta - 2.1) / 0.45) * (1 - 0.72 * Math.abs(S(((ta - CUOI[0]) / 0.45) * PI)) * (ta > CUOI[0] && ta < CUOI[1] ? 1 : 0)) * (1 - muot((ta - 6.25) / 0.35)) },
      sua(the, ta, vai) {
        const p = the.nha, c = ta > CUOI[0] && ta < CUOI[1] ? Math.abs(S(((ta - CUOI[0]) / 0.45) * PI)) : 0; nin(vai.nha.m, p, ta, this.D)
        p.q += 0.035 * c - 0.03 * xung(ta, 2.1, 2.5) + 0.03 * rung(ta, 6.6, 20, 6); p.dat = 0
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.nha.m
        return (ta, the, { hien }) => {
          const h = kep(hien), a = the.nha; DO_CANH.cuaNgoiNha(m, this.mo(ta)); let k = ''
          // Khói bếp: lững lờ lúc thường, mỗi tiếng cười phụt ra một cụm.
          const phut = (t0, r, lau) => { const u = (ta - t0) / lau; if (u <= 0 || u >= 1) return; const [X, Y] = m.raSan(a, [62, -297]), v = 1 - (1 - u) ** 2, z = kep(u / 0.2) * kep((1 - u) / 0.45); k += cham(f(X + 34 * v * v + S(u * 6 + t0) * 7), f(Y - 78 * v), f(r * (0.6 + 0.8 * v) * z), '#cbbd9f') }
          for (let i = 0; i < 9; i++) phut(0.9 + i * 0.85, 15, 1.7); for (let i = 0; i < 4; i++) phut(CUOI[0] + 0.12 + i * 0.45, 25, 1.1)
          s.innerHTML = `<g opacity="${h}">${E(512, 918, 354, 22, DAT)}${k}</g>`
          // Tấm thảm thè ra khỏi cửa như cái lưỡi.
          const u = nay((ta - 2.5) / 0.4) * (1 - muot((ta - 5.85) / 0.32)); g.innerHTML = ''; if (u > 0.02) { theo(g, m, a, ta, this.D); const y = -13 + 31 * u; g.innerHTML = mien(`M-27-13L${f(-27 - 7 * u)} ${f(y - 8)}Q${f(-27 - 8 * u)} ${f(y)} ${f(-18 - 7 * u)} ${f(y)}H${f(18 + 7 * u)}Q${f(27 + 8 * u)} ${f(y)} ${f(27 + 7 * u)} ${f(y - 8)}L27-13Z`, '#e58b84') + vach(`M0-12V${f(y - 7)}`, '#cf6f6c', 3) }
        }
      },
    },
  })

  /* ================= 屋: nhà gỗ bé xíu ================= */
  const VG = 62, LG = 3.9, dayG = (s) => Array.from({ length: 4 }, (_, i) => [[s * 53, -VG + i * 15.5, 6.5], [s * 53, -VG + (i + 1) * 15.5, 6.5]]).flat()
  Object.assign(NHAN_VAT, {
    vachgo: vat('Vách nhà gỗ', 106, 62, goc([...dayG(1), ...dayG(-1).reverse()]), { x: 0, y: -100, to: 0 }, () => [
      { lop: 'than', thu: 0, goc: [0, -30], ve: vach([1, 2, 3].map((i) => `M-50 ${-VG + i * 15.5}H50`).join(''), GO_DAM, 2.4) + [-1, 1].map((s) => [0, 1, 2, 3].map((i) => cham(s * 46.5, -VG + 7.8 + i * 15.5, 4.2, GO_NHAT)).join('')).join('') },
      { lop: 'than', thu: 1, goc: [0, 0], ve: hop(-24, -54, 24, 0, 3, GO_DAM) + hop(-20, -50, 20, 0, 2, TOI) },
      { lop: 'than', thu: 1, goc: [0, 0], ve: '', song: (g, t) => { // cánh cửa mở sang phải
        const a = 1.9 * (nay((t - 1.05) / 0.4) - muot((t - 4.22) / 0.16)), c = C(a) * 40, k = S(a) * 5; g.innerHTML = mien(goc([[20, -50, 1.5], [20 - c, -50 - k, 1.5], [20 - c, k * 0.8, 1.5], [20, 0, 1.5]]), '#c98d50', `stroke="${GO_DAM}" stroke-width="1.6"`) + cham(20 - c * 0.82, -24, 2.4, GO_DAM) } },
    ], { mau: { mau: GO } }),
    maigo: vat('Mái nhà gỗ', 150, 66, goc([[-75, 3, 4], [-68, -8, 3], [0, -64, 5], [22, -46, 1], [22, -66, 2], [36, -66, 2], [36, -34.5, 1], [68, -8, 3], [75, 3, 4]]), { x: 13.5, y: -19, to: 1.65 }, () => [
      { lop: 'than', thu: 0, goc: [29, -50], ve: hop(19, -69, 39, -62, 2, M.muc) },
      { lop: 'than', thu: 0, goc: [0, -30], ve: vach('M-70-1L0-59L70-1', '#c98d50', 7.5) + vach('M-60 0.5H60', '#c98d50', 5) },
    ], { mau: { mau: '#8f5429' } }),
  })
  const CHUI = 4.02, TROI = 4.95
  Object.assign(CANH, {
    屋: {
      lon: LG, dat: 880, D: 9.4, NX: 690, vai: { vach: { ai: 'vachgo', x: 690 }, mai: { ai: 'maigo', x: 690, y: 880 - 60 * LG }, muc: { x: 218, lon: 1.18 } },
      dien: ['0.85 muc nhin phai', '1 mai nhin trai', '1.5 mai mat tron 0.5', '2.75 mai nhin xuong', '3 mai mat tron 1.2', '4.3 mai nhin ta', '4.55 mai nhin xuong', '4.95 mai mat tron 0.6', '5.1 muc nhin ta', '5.6 muc nhin len', '5.75 mai nhin xuong', '6.1 muc mat vui 0.9', '6.15 mai mat vui 0.9', '7.15 muc nhin ta', '7.2 mai nhin ta', '7.9 muc mat vui 1.1', '7.95 mai mat vui 1.1'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, a = the.vach, r = the.mai, D = this.D; m.D0 ??= m.D; m.D = ta >= D - 0.01 ? goc([[-26, -72, 3], [26, -72, 3], [32, -37, 2], [-32, -37, 2]]) : m.D0; nin(vai.vach.m, a, ta, D); nin(vai.mai.m, r, ta, D)
        if (ta < TROI - 0.15) {
          // Đi tới, đổ người nằm ngang, chúc đầu vào cửa, mắc kẹt ngang bụng rồi "bụp" lọt vào.
          const u = kep((ta - 1.25) / 0.75), n = len(ta, 2, 0.45), vao = ta < 2.45 ? 0 : muot((ta - 2.45) / 0.35), ket = giu(ta, 2.85, CHUI, 0.15), lot = kep((ta - CHUI) / 0.26) ** 1.5
          const X = tron(218, 330, muot(u)) + 60 * n + 64 * vao + 34 * kep((ta - 2.8) / 1.2) + 14 * S(ta * 15) * ket + 760 * lot; if (n <= 0) buoc(p, m, X, 1, giu(ta, 1.25, 2, 0.15)); else p.dx += (X - m.x) / m.s
          p.xoay = 90 * n + 5 * S(ta * 15 + 1) * ket; p.q += 0.3 * n - 0.02 * S(ta * 30) * ket; p.dy -= (tron(0, 98, n) - 62 * m.s * n * (1 - 0.3)) / m.s * 1 - 0; p.dat = 1 - 0.6 * n; if (n > 0.5) { p.nhinRot = 0; p.bong = 0 }
          if (n > 0) { const d = kep(n) ; p.chan = (i, c) => [c[0] + 9 * S(ta * 17 + i * 1.9) * d * (0.35 + ket), c[1] + 5 * C(ta * 17 + i * 1.9) * d]; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 26, -16], k: 0.6, dai: 34 }, n) }
          p.hien = lot >= 1 ? 0 : 1; this.trong = 0; a.q += 0.02 * S(ta * 15) * ket + 0.1 * rung(ta, CHUI + 0.1, 24, 7); r.q += 0.03 * S(ta * 15 + 1) * ket; r.rot += 2.2 * S(ta * 15) * ket; r.dy -= 3.5 * Math.abs(S(ta * 15)) * ket + 7 * xung(ta, CHUI + 0.08, CHUI + 0.4)
          const lay = giu(ta, 4.5, TROI, 0.12); r.rot += 3 * S(ta * 34) * lay; r.dy -= 2.5 * Math.abs(S(ta * 34)) * lay; a.q += 0.025 * S(ta * 30) * lay
        } else {
          // Trong nhà đứng dậy: đầu đội mái lên, rồi nhảy lò cò mang cả căn nhà ra giữa sân.
          const v = nay((ta - TROI) / 0.38), n = [6.45, 6.85].map((t) => xung(ta, t, t + 0.4)), nh = n[0] + n[1], X = 690 - 170 * (0.5 * len(ta, 6.45, 0.4) + 0.5 * len(ta, 6.85, 0.4)), q0 = 0.06 + 0.07 * rung(ta, 7.25, 20, 6)
          this.trong = 1; p.q += q0; p.dx += (X - m.x) / m.s; p.dy -= (tron(-30, 82, v) + 34 * nh) / m.s; p.nhinRot = 0; p.dat = 0; p.bong = 0; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = { c: [s * 20, -14], k: 0.4, dai: 26, nghi: false }
          a.dx += (X - 690) / LG; a.dy -= (30 * nh) / LG; a.q += 0.05 * rung(ta, 7.25, 20, 6) - 0.04 * xung(ta, TROI, TROI + 0.3)
          const nhac = xung(ta, 7.95, 8.4) // nhấc mái chào như nhấc mũ
          r.dx += (X - 690) / LG; r.dy -= (tron(0, 122, v) + 34 * n[0] + 34 * n[1] + 40 * nhac + 26 * xung(ta, TROI + 0.2, TROI + 0.6)) / LG; r.rot += 5 * rung(ta, TROI + 0.1, 15, 4) - 8 * nhac + 2 * rung(ta, 7.25, 18, 5)
        }
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), k = khungCat(x, x.vai.muc.m), V = x.vai.vach.m
        return (ta, the, { hien }) => {
          s.innerHTML = dat(866, hien); const sau = this.trong ? V.g : null; if (k.w.nextSibling !== sau) V.g.parentNode.insertBefore(k.w, sau)
          const c = V.raSan(the.vach, [-20, -50]); k.cat(!this.trong && ta > 2.1 ? `M-60-60H${f(c[0])}V1100H-60ZM${f(c[0] - 1)} ${f(c[1])}H${f(c[0] + 40 * LG)}V882H${f(c[0] - 1)}Z` : '')
        }
      },
    },
  })

  /* ================= 楼: nhà mọc tầng ================= */
  const T1 = 54, TN = 33, RL = 62, MOC = [1.7, 2.55, 3.4, 4.25], VANG = '#e2aa45', VANG_DAM = '#b9812a'
  const caoL = (t) => T1 + TN * MOC.reduce((s, a) => s + nay((t - a) / 0.42), 0)
  const hinhL = (h) => goc([[-RL, 0, 1], [-RL, -h, 1], [-RL - 7, -h, 2], [-RL - 7, -h - 8, 2], [15, -h - 8, 1], [15, -h - 12, 1], [11, -h - 13, 3], [11, -h - 27, 5], [51, -h - 27, 5], [51, -h - 13, 3], [47, -h - 12, 1], [47, -h - 8, 1], [RL + 7, -h - 8, 2], [RL + 7, -h, 2], [RL, -h, 1], [RL, 0, 1]])
  const cuaL = (X, y, z, m = '#fbe4a6') => (z <= 0.01 ? '' : `<g transform="translate(${X} ${f(y)}) scale(${z.toFixed(3)})">${hop(-13, -9.500, 13, 9.500, 1.5, M.ngoc)}${hop(-7.500, -9.500, 7.500, 9.500, 1, m)}${vach('M0-9V9', M.ngoc, 1.8)}</g>`)
  Object.assign(NHAN_VAT, {
    nhalau: vat('Nhà lầu', 124, 74, hinhL(T1), { x: 14.5, y: -T1 + 15, to: 1.65 }, () => [
      { lop: 'than', thu: 0, goc: [0, -T1], ve: '', song: (g, t) => { const h = caoL(t); let d = hop(-RL - 7, -h - 8, RL + 7, -h, 2, M.trang) + hop(14, -h - 15, 48, -h - 8, 0, '#7f8b90') + hop(11, -h - 27, 51, -h - 12, 6, '#a9b4b8') + vach(`M17 ${f(-h - 22.5)}H45`, M.trang, 2.4)
        MOC.forEach((a, i) => { const z = nay((t - a - 0.02) / 0.3); if (z > 0.01) d += hop((-RL - 5) * kep(z), -T1 - i * TN - 2.4, (RL + 5) * kep(z), -T1 - i * TN + 2.4, 1.5, M.trang) + (i ? [-36, 0, 36].map((X, j) => cuaL(X, -T1 - (i - 0.5) * TN - 0.5, nay((t - a - 0.16 - j * 0.06) / 0.3))).join('') : [-40, 40].map((X, j) => cuaL(X, -28, nay((t - a - 0.16 - j * 0.06) / 0.3))).join('')) }); g.innerHTML = d } },
      { lop: 'than', thu: 1, goc: [0, 0], ve: hop(-15, -27, 15, 0, 2, M.trang) + hop(-12, -24, 12, 0, 1.5, GO_DAM) + cham(7, -11, 1.8, VANG) },
    ], { mau: { mau: VANG } }),
  })
  Object.assign(CANH, {
    楼: {
      lon: 4, dat: 890, D: 8.8, vai: { nha: { ai: 'nhalau', x: 512 } },
      dien: ['0.8 nha nhin trai', '1.2 nha nhin ta', '1.7 nha mat tron 0.35', '2.55 nha mat tron 0.35', '3.4 nha mat tron 0.35', '4.25 nha mat tron 0.4', '5.1 nha mat tron 1', '6.55 nha mat vui 1.7'],
      sua(the, ta, vai) {
        const p = the.nha, m = vai.nha.m, h = caoL(ta); nin(m, p, ta, this.D); doiThan(m, hinhL(h)); m.D = hinhL(ta >= this.D - 0.01 ? caoL(9) : T1)
        // Lấy đà trước mỗi tầng, tầng mọc xong thì dập dềnh một nhịp.
        for (const a of MOC) p.q += 0.045 * xung(ta, a - 0.22, a + 0.04) + 0.035 * rung(ta, a + 0.25, 20, 7)
        const cao = giu(ta, 4.95, 6.5, 0.4); p.gy = tron(p.gy, 0.9, giu(ta, 5.05, 6.3, 0.2)); p.gx += 0.5 * S((ta - 5) * 4) * cao; p.rot += 1.5 * S((ta - 5) * 4.2) * cao; p.gy -= (h - T1) / 6.4
      },
      dung(x) {
        const s = x.el(x.sau, 'g')
        return (ta, the, { hien }) => { const h = kep(hien), z = nay((ta - 4.3) / 0.5) * kep((8.5 - ta) / 0.3); s.innerHTML = dat(880, hien) + (z > 0.01 ? dam(236 + (ta - 4.3) * 9, 330, 0.95 * z) + dam(836 - (ta - 4.3) * 7, 226, 0.75 * z) : '') + (h ? '' : '') }
      },
    },
  })

  /* ================= 厅: phòng khách ================= */
  const tuong = '#f1dfb6', LAU = '#c9a06a'
  Object.assign(NHAN_VAT, {
    nhakhach: vat('Nhà có phòng khách', 236, 206, goc([[-108, 0, 2], [-108, -136, 1], [-118, -136, 4], [-84, -204, 12], [84, -205, 12], [118, -136, 4], [108, -136, 1], [108, 0, 2]]), { x: 17, y: -168, to: 1.9 }, () => [
      { lop: 'than', thu: 0, goc: [0, -70], ve: mien('M-108-137H108V0H-108Z', M.kem) + hop(-100, -128, 100, -8, 2, tuong) + mien('M-100-26H100V-8H-100Z', LAU) },
      { lop: 'than', thu: 1, goc: [0, -137], ve: hop(-118, -142, 118, -132, 3, '#6b3660') + vach('M-78-198H78', '#a86c9a', 4) },
      // Ghế sofa
      { lop: 'than', thu: 2, goc: [-46, -12], ve: vach('M-84-14V-8M-6-14V-8', GO_DAM, 5) + hop(-90, -80, 0, -22, 11, '#b8472f') + hop(-80, -47, -10, -34, 6, '#e07f60') + hop(-88, -38, -2, -13, 4, '#a33c27') },
      // Tủ và ti vi xoay về phía ghế
      { lop: 'than', thu: 2, goc: [74, -10], ve: mien(goc([[46, -36, 2], [97, -36, 2], [97, -10, 2], [46, -10, 2]]), GO) + vach('M71.500-33V-13', GO_DAM, 2) + cham(66.500, -23, 1.8, GO_DAM) + cham(76.500, -23, 1.8, GO_DAM) + hop(64, -42, 82, -36, 1, '#2c2a27') + mien(goc([[48, -84, 3], [95, -95, 4], [95, -38, 4], [48, -46, 3]]), '#2c2a27') },
      { lop: 'than', thu: 3, goc: [72, -66], ve: '', song: (g, t) => { const k = t > 1.05 ? 1 : 0, i = Math.floor(t * 1.6), X = 58 + 26 * Math.abs(S(t * 1.5)), Y = -58 - 14 * Math.abs(S(t * 4.6)); g.innerHTML = mien(goc([[52, -80, 2], [91, -89, 2], [91, -45, 2], [52, -51, 2]]), k ? ['#8fd0e0', '#a9dcc0', '#f3d48a'][i % 3] : '#4a5560') + (k ? mien('M52-57L91-54V-45L52-51Z', '#5b9c5c') + cham(f(X), f(Y), 5.5, M.son) : '') } },
    ], { mau: { mau: M.tia } }),
  })
  Object.assign(CANH, {
    厅: {
      lon: 4, dat: 916, D: 8.8, vai: { nha: { ai: 'nhakhach', x: 512 }, muc: { x: 332, y: 790, lon: 0.72, rieng: 1 } },
      dien: ['0.9 nha nhin trai', '1.35 muc nhin phai', '1.6 nha nhin ta', '3.95 muc mat tron 0.7', '3.95 nha mat tron 0.7', '4.7 muc mat vui 1.7', '4.8 nha mat vui 1.6', '7.5 muc nhin ta', '7.55 muc mat vui 0.8', '7.4 nha nhin ta'],
      sua(the, ta, vai) {
        const n = the.nha, p = the.muc, D = this.D; nin(vai.nha.m, n, ta, D); const xem = giu(ta, 2.1, 7.2, 0.3); ngo(n, 760, xem, 0.8); p.hien = hienRa(ta, 0.95, D); p.dat = 0; p.nhinRot *= 0.6; if (ta > 1.3 && ta < 7.5) { p.gx = 0.95; p.gy = 0.1 }
        // Chân buông trên mép ghế, đung đưa so le.
        p.q += 0.07; p.chan = (i, c) => { const d = S(ta * 4.2 + (i % 2) * PI); return [c[0] * 1.05 + 9 * d, c[1] + 17 - 8 * Math.abs(d) - (i % 4 ? 0 : 3)] }; const cuoi = giu(ta, 4.7, 6.3, 0.2); p.q += 0.03 * Math.abs(S(ta * 11)) * cuoi; p.dy -= 9 * xung(ta, 3.95, 4.3); p.rot += 1.8 * S(ta * 2.5) * (1 - cuoi); n.dy -= 1.6 * xung(ta, 3.95, 4.25); n.q += 0.012 * Math.abs(S(ta * 11)) * cuoi
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 38, -70 - 5 * S(ta * 18)], k: 1, dai: 50, tr: 1 }, giu(ta, 4, 5.4, 0.22)); if (ta < 4 || ta > 5.4) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = { c: [s * 43, -38], k: 1, dai: 46, tr: 1, nghi: false }
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), a = x.el(null, 'g'), M1 = x.vai.muc.m
        // Hai tay ghế nằm trước thân, sau bàn tay: con mực lọt giữa ghế, tay gác lên.
        M1.g.insertBefore(a, M1.tayTr)
        const tayGhe = [[-101, -79], [-11, 11]].map(([a, b]) => hop(a, -57, b, -12, 8, '#c8553a')).join(''), H = x.vai.nha.m
        return (ta, the, { hien }) => {
          const A = M1.maTran(tho(M1, the.muc, ta, this.D)), B = H.maTran(tho(H, the.nha, ta, this.D)), d = A[0] * A[3] - A[1] * A[2], v = (p, q) => [(A[3] * p - A[2] * q) / d, (A[0] * q - A[1] * p) / d]; a.setAttribute('transform', `matrix(${[...v(B[0], B[1]), ...v(B[2], B[3]), ...v(B[4] - A[4], B[5] - A[5])].map((n) => n.toFixed(4)).join(' ')})`); a.innerHTML = tayGhe
          const h = kep(hien), z = hienRa(ta, 0.85, this.D); s.innerHTML = `<g opacity="${h}">${E(512, 918, 470, 20, DAT)}</g>`; theo(g, x.vai.nha.m, the.nha, ta, this.D)
          // Bàn trà trước ghế, ấm và chén.
          g.innerHTML = z < 0.01 ? '' : `<g transform="translate(17 -4) scale(${z.toFixed(3)}) translate(-17 4)">${vach('M4-15L1-1M44-15L47-1', GO_DAM, 4.2)}${hop(-5, -20, 53, -14, 3, GO_NHAT)}<g transform="translate(12 -1.5) scale(0.72)">${mien(outline([[2, -26, 0.4], [-2, -34], [4, -42], [14, -43], [24, -42], [30, -34], [26, -26, 0.4]]), M.trang)}${vach('M28-37Q34-38 35-43', M.trang, 4)}${vach('M1-39Q-8-40-6-33T1-30', M.trang, 2.6)}${cham(14, -45, 2.4, M.lam)}${vach('M4-34H25', M.lam, 2.4)}${mien('M39-34H49Q49-26 44-25.500Q39-26 39-34Z', M.trang)}</g></g>`
        }
      },
    },
  })

  /* ================= 店: cửa hàng ================= */
  const gau = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${doi(() => cham(7, -31, 4, '#b57a45') + E(8, -9, 4.4, 6, '#b57a45') + E(5.5, -2.5, 5, 3.8, '#b57a45'))}${E(0, -10, 9, 10, '#b57a45')}${cham(0, -24, 10, '#b57a45')}${E(0, -9, 5.5, 6.5, '#e8c795')}${E(0, -21, 4.2, 3.2, '#e8c795')}${cham(-3.600, -26, 1.3, M.muc)}${cham(3.600, -26, 1.3, M.muc)}${cham(0, -22, 1.4, M.muc)}</g>`
  const bongchoi = (x, y, r = 10) => `<g transform="translate(${x} ${y})">${cham(0, -r, r, M.nghe)}${vach(`M${-r * 0.92} ${-r * 1.3}Q0 ${-r * 0.5} ${r * 0.92} ${-r * 1.3}`, M.trang, r * 0.32)}</g>`
  const tui = (s, m, dam1, do1) => `<g transform="rotate(${s * -4})">${do1}${vach('M-7 6C-7-3 7-3 7 6', dam1, 2.2)}${mien(goc([[-15, 6, 1.5], [15, 6, 1.5], [17, 41, 2.5], [-17, 41, 2.5]]), m)}${mien(goc([[-15, 6, 1.5], [15, 6, 1.5], [15.500, 13, 0], [-15.500, 13, 0]]), dam1)}</g>`
  const MUA = 4.5
  DO_THEM.haitui = () => [['T', -1, M.nghe, '#b57f1f', gau(0, 21, 0.98)], ['P', 1, M.hong, '#a9405e', bongchoi(0, 9, 10)]].map(([t, s, m, d, v]) => ({ lop: 'cam', thu: 0, tay: t, lac: 0.7, vien: 1, sang: (ta) => (ta > MUA ? 1 : 0), ve: tui(s, m, d, v) }))
  const HIEN = Array.from({ length: 10 }, (_, i) => { const a = -100 + i * 20, b = -112 + i * 22.4; return mien(`M${a} -120H${a + 20}L${f(b + 22.4)} -92V-88Q${f(b + 22.4)}-79 ${f(b + 11.2)}-79Q${f(b)}-79 ${f(b)}-88V-92Z`, i % 2 ? M.trang : M.son) }).join('')
  Object.assign(NHAN_VAT, {
    cuahang: vat('Cửa hàng', 224, 192, goc([[-100, 0, 2], [-100, -79, 1], [-112, -79, 6], [-112, -92, 2], [-100, -120, 1], [-100, -156, 5], [-58, -156, 6], [-46, -192, 14], [46, -192, 14], [58, -156, 6], [100, -156, 5], [100, -120, 1], [112, -92, 2], [112, -79, 6], [100, -79, 1], [100, 0, 2]]), { x: 16, y: -154, to: 1.85 }, () => [
      { lop: 'than', thu: 0, goc: [0, -160], ve: vach('M-98-153H-57Q-54-153-52-160L-45-183Q-43-189-36-189H36Q43-189 45-183L52-160Q54-153 57-153H98', '#6fb0a5', 4) },
      { lop: 'than', thu: 1, goc: [-44, -40], ve: hop(-92, -82, 8, -14, 3, M.trang) + hop(-86, -84, 2, -20, 2, KINH) + hop(-86, -26, 2, -20, 0, '#a9c8d2') + hop(-94, -15, 10, 0, 2, '#2b655e') },
      { lop: 'than', thu: 2, goc: [-44, -24], ve: '', song: (g, t) => { const z = (a) => 1 - muot((t - a) / 0.22), k = (a, X, d) => (z(a) > 0.01 ? `<g transform="translate(${X} -26) scale(${z(a).toFixed(2)})">${d}</g>` : ''); g.innerHTML = k(3.75, -66, gau(0, 0, 1.12)) + k(4.05, -36, bongchoi(0, 0, 11.5)) + `<g transform="translate(-12 -26)">${vach('M0 0V-14M-6 0H6', GO_DAM, 2.6)}${E(0, -14, 13, 3.6, M.lam)}${mien('M-8-14C-9-28 9-28 8-14Z', M.lam)}${vach('M-7.500-16H7.500', M.trang, 2.6)}</g>` + vach('M-80-62L-66-78M-78-50L-56-76', M.trang, 2.6, 'opacity="0.75"') } },
      { lop: 'than', thu: 1, goc: [54, 0], ve: hop(20, -86, 88, 0, 2, M.trang) + hop(25, -84, 83, 0, 1, TOI) },
      { lop: 'than', thu: 3, goc: [0, -120], ve: HIEN },
    ], { mau: { mau: M.ngoc } }),
  })
  Object.assign(CANH, {
    店: {
      lon: 4, dat: 872, D: 9.6, CX: 728, vai: { nha: { ai: 'cuahang', x: 512 }, muc: { x: -120, y: 940, lon: 0.68, rieng: 1, them: ['haitui'] } },
      dien: ['1.9 muc nhin trai', '2 muc mat tron 0.5', '5.55 muc nhin ta', '5.7 muc mat vui 1.8', '5.8 muc nhay 2 14', '5.85 nha mat vui 1.6', '8.6 nha nhin ta', '8.65 nha mat vui 0.6'],
      mo: (ta) => muot((ta - 2.75) / 0.28) - muot((ta - 3.6) / 0.25) + muot((ta - 4.55) / 0.28) - muot((ta - 5.6) / 0.3),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, n = the.nha, D = this.D; nin(vai.nha.m, n, ta, D)
        const c = chang(ta, [[0.75, -120], [1.95, 560], [2.5, 560], [3.15, this.CX], [7.35, this.CX], [8.7, 1170]]), vao = len(ta, 3.15, 0.35) - len(ta, 4.85, 0.4), an = ta > 3.85 && ta < 4.6
        buoc(p, m, c.X, 1, Math.max(c.di, giu(ta, 3.15, 3.5, 0.08), giu(ta, 4.85, 5.25, 0.08))); p.dy -= (62 * vao) / m.s; p.hien = ta > 0.7 && ta < 8.75 && !an ? 1 - 0.1 * vao : 0; p.dat = 1 - vao; if (c.di > 0) { p.gx = 0.9; p.gy = 0 }
        if (ta > MUA) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = { c: [s * tron(33, 52, len(ta, 4.95, 0.4)), -46 - (p.dy < -4 ? 4 : 0)], k: 0.9, nghi: false }
        ngo(n, an || vao > 0.5 ? 700 : c.X, giu(ta, 0.9, 8.6, 0.3), 0.85); if (ta > 5.5 && ta < 7.3) n.gx *= 0.8; n.q += 0.03 * rung(ta, 3.75, 22, 5) + 0.03 * rung(ta, 4.05, 22, 5) + 0.012 * Math.abs(S(ta * 9)) * giu(ta, 5.8, 7.2, 0.2); this.trong = vao > 0.6
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), m = x.vai.nha.m, k = khungCat(x, x.vai.muc.m), g = x.el(null, 'g')
        return (ta, the, { hien }) => {
          s.innerHTML = dat(862, hien); const sau = this.trong ? null : k.w; if (g.parentNode !== k.w.parentNode || g.nextSibling !== sau) k.w.parentNode.insertBefore(g, sau)
          const [a, b] = m.raSan(the.nha, [25, -84]), [c, d] = m.raSan(the.nha, [83, 0]); k.cat(this.trong ? O(a, b, c, d + 6) : '')
          // Hai cánh cửa kính trượt vào tường.
          theo(g, m, the.nha, ta, this.D); const z = nay((ta - 0.75) / 0.35) * kep((this.D - 0.25 - ta) / 0.2), u = kep(this.mo(ta)); g.style.opacity = kep(z); g.innerHTML = z < 0.01 ? '' : [-1, 1].map((s) => { const p = tron(0, 26, u); return `<g transform="translate(54 0) scale(${s} 1)">${hop(p, -84, 29, 0, 1, '#a9cdd6')}${vach(`M${f(p + 1.5)}-83V-1`, M.trang, 3)}${u < 0.4 ? vach(`M${f(p + 6)}-48V-36`, '#2b655e', 3) : ''}</g>` }).join('')
        }
      },
    },
  })

  /** Đưa bàn tay của một vai tới điểm trên sân. u: mức theo từ 0 tới 1. */
  const tayToi = (vai, the, ten, tay, P, u = 1, o = {}) => { if (u <= 0) return; const p = the[ten]; p.tay[tay] = { ...phaTay(p.tay[tay], { c: vai[ten].m.vaoRieng(p, P), k: 0.7, ...o }, u), nghi: u < 0.5 ? undefined : false } }

  /* ================= 室: một phòng trong bốn phòng ================= */
  const PHONG = [1.95, 5.6]
  Object.assign(NHAN_VAT, {
    nhaphong: vat('Nhà bốn phòng', 236, 212, goc([[-108, 0, 2], [-108, -142, 1], [-118, -142, 4], [-101, -180, 8], [-62, -212, 10], [62, -212, 10], [101, -180, 8], [118, -142, 4], [108, -142, 1], [108, 0, 2]]), { x: 17, y: -180, to: 1.9 }, () => [
      { lop: 'than', thu: 0, goc: [0, -70], ve: mien('M-108-143H108V0H-108Z', M.trang) },
      { lop: 'than', thu: 1, goc: [0, -142], ve: hop(-118, -147, 118, -138, 3, '#3f6d90') + vach('M-58-206H58', '#8fb8d3', 4) },
      // Phòng ngủ
      { lop: 'than', thu: 1, goc: [-52, -74], ve: hop(-101, -133, -3.5, -74, 1.5, '#b9cfe0') + mien('M-101-80H-3.500V-74H-101Z', LAU) + hop(-92, -106, -85, -76, 2, GO_DAM) + hop(-90, -93, -18, -80, 3, GO) + hop(-85, -99, -64, -90, 4, M.trang) + mien(goc([[-66, -100, 6], [-20, -99, 6], [-18, -84, 2], [-66, -84, 2]]), M.cham) + hop(-22, -96, -15, -76, 2, GO_DAM) + mien('M-40-133H-30L-26-123H-44Z', M.nghe) },
      // Phòng tắm
      { lop: 'than', thu: 2, goc: [52, -74], ve: hop(3.5, -133, 101, -74, 1.5, '#bfe0d3') + mien('M3.500-80H101V-74H3.500Z', '#8fbfae') + vach('M88-96V-121Q88-127 82-127H76', '#7f8b90', 3.4) + mien('M69-125H83L86-119H66Z', '#7f8b90') + mien(goc([[18, -99, 3], [94, -99, 3], [86, -79, 9], [26, -79, 9]]), M.trang) + [[34, -101, 6], [44, -104, 7], [55, -101, 6], [25, -100, 4]].map((q) => cham(...q, '#f1f8f6')).join('') + vach('M18-99H94', '#d6dfe0', 3) },
      // Bếp
      { lop: 'than', thu: 2, goc: [-52, -8], ve: hop(-101, -67, -3.5, -8, 1.5, '#f4e0a4') + mien('M-101-14H-3.500V-8H-101Z', LAU) + hop(-94, -36, -14, -10, 2, M.ngoc) + hop(-97, -40, -11, -34, 2, M.kem) + hop(-60, -30, -38, -14, 2, '#24504a') + vach('M-57-26H-41', M.kem, 2) + mien(goc([[-62, -55, 2], [-37, -55, 2], [-39, -40, 4], [-60, -40, 4]]), '#7f8b90') + vach('M-66-52H-33', '#7f8b90', 3) + vach('M-63-56.500H-36', '#69757a', 3) + cham(-49.5, -59.5, 2, '#69757a') + hop(-90, -52, -80, -40, 2, M.nghe) },
      // Căn phòng được gọi tên
      { lop: 'than', thu: 3, goc: [52, -8], ve: hop(3.5, -67, 101, -8, 1.5, '#eadcf0') + mien('M3.500-14H101V-8H3.500Z', LAU) },
      { lop: 'than', thu: 3, goc: [52, -8], sang: nhapDo(...PHONG), ve: hop(3.5, -67, 101, -8, 1.5, M.son) },
      { lop: 'than', thu: 4, goc: [88, -14], ve: hop(82, -23, 94, -11, 2, M.trang) + mien('M88-22C76-30 76-42 79-46C84-42 87-34 88-28C88-38 92-46 98-48C101-38 98-28 88-22Z', M.luc) },
    ], { mau: { mau: M.lam } }),
  })
  Object.assign(CANH, {
    室: {
      lon: 4, dat: 916, D: 8.2, vai: { nha: { ai: 'nhaphong', x: 512 }, muc: { x: 700, y: 868, lon: 0.5, rieng: 1 } },
      dien: ['0.8 nha nhin trai', '1.2 nha nhin len', '2 muc vay T 5', '2.6 muc mat vui 1.3', '4.2 nha mat vui 1.2', '4.9 muc mat vui 0.8', '5.9 muc nhin len', '6.3 muc nhun', '6.3 nha mat vui 1', '7 muc nhin ta', '7 nha nhin ta'],
      sua(the, ta, vai) { const n = the.nha, p = the.muc, D = this.D; nin(vai.nha.m, n, ta, D); ngo(n, 760, giu(ta, 1.75, 6.9, 0.25), 0.95); p.hien = hienRa(ta, 1.05, D); p.dat = 0; p.dy -= 7 * xung(ta, 2.05, 2.4) },
      dung(x) { const s = x.el(x.sau, 'g'); return (ta, the, { hien }) => { s.innerHTML = `<g opacity="${kep(hien)}">${E(512, 918, 470, 20, DAT)}</g>` } },
    },
  })

  /* ================= 堂: nhà ăn rộng, đông người ================= */
  const NGOI = [172, 332, 492], GHE4 = 652, MAT_BAN = 742
  /** duagap P 4.9: đôi đũa trong tay phải, hiện từ giây 4.9 (bỏ trống là có ngay). */
  DO_THEM.duagap = (k, tay = 'P', tu = 0) => [{ lop: 'cam', thu: 3, tay, sang: (t) => kep((t - tu) / 0.15 + (tu ? 0 : 1)), ve: vach('M4 4L-15-15M7 1L-12-19', '#c98d50', 2.6) }]
  const bat = (X, Y, m, day = 1) => `<g transform="translate(${f(X)} ${f(Y)})">${day > 0.05 ? mien(`M-30-34C-26 ${f(-34 - 22 * day)} 26 ${f(-34 - 22 * day)} 30-34Z`, M.trang) : ''}${mien('M-37-36H37C36-14 24-3 14 0H-14C-24-3-36-14-37-36Z', m)}${vach('M-31-28H31', '#fffdf680', 4)}</g>`
  Object.assign(NHAN_VAT, {
    nhaan: vat('Nhà ăn', 240, 206, goc([[-112, 0, 2], [-112, -122, 1], [-121, -122, 4], [-104, -170, 8], [-23, -170, 1], [-23, -190, 1], [-29, -190, 2], [0, -208, 4], [29, -190, 2], [23, -190, 1], [23, -170, 1], [104, -170, 8], [121, -122, 4], [112, -122, 1], [112, 0, 2]]), { x: 17, y: -146, to: 1.85 }, () => [
      { lop: 'than', thu: 0, goc: [0, -60], ve: mien('M-112-123H112V0H-112Z', M.kem) + hop(-105, -115, 105, -8, 2, '#dfe3bd') + mien('M-105-30H105V-8H-105Z', LAU) },
      { lop: 'than', thu: 1, goc: [0, -122], ve: hop(-121, -127, 121, -118, 3, '#a24a26') + vach('M-98-164H98', '#e29468', 4) },
      { lop: 'than', thu: 2, goc: [0, -190], ve: hop(-17, -190, 17, -171, 1, '#f6dfae') + mien('M-32-189L0-209L32-189Z', '#a24a26') },
      { lop: 'than', thu: 2, goc: [0, -190], ve: '', song: (g, t) => { const r = 24 * S((t - 0.9) * 13) * giu(t, 0.9, 2.1, 0.25); g.innerHTML = `<g transform="rotate(${f(r)} 0 -190)">${mien('M-8-175C-6-177-6-181-5-184C-4-190 4-190 5-184C6-181 6-177 8-175Z', M.nghe)}${cham(f(-r * 0.1), -173.500, 2, GO_DAM)}</g>` } },
      { lop: 'than', thu: 3, goc: [0, -115], ve: [-70, 0, 70].map((X) => vach(`M${X}-116V-104`, GO_DAM, 1.8) + mien(`M${X - 9}-96Q${X - 8}-105 ${X}-105T${X + 9}-96Z`, M.ngoc) + E(X, -96, 6, 2, '#fbe4a6')).join('') },
    ], { mau: { mau: '#c8663a' } }),
  })
  Object.assign(CANH, {
    堂: {
      lon: 4, dat: 916, D: 9, vai: { nha: { ai: 'nhaan', x: 512 }, a: { ai: 'anhay', x: NGOI[0], y: 792, lon: 0.62, rieng: 1, them: ['duagap P'] }, b: { ai: 'coay', x: NGOI[1], y: 792, lon: 0.62, rieng: 1, them: ['duagap P'] }, c: { ai: 'chu', x: NGOI[2], y: 792, lon: 0.6, rieng: 1, them: ['duagap P'] }, muc: { x: 868, y: 896, lon: 0.64, rieng: 1, them: ['duagap P 4.9'] } },
      dien: ['1 nha nhin len', '1.7 nha nhin xuong', '2.3 c nhin phai', '2.9 c nhin ta', '3 muc nhin trai', '4.35 muc nhin ta', '4.5 muc mat vui 1', '4.2 c nhin phai', '4.3 b nhin phai', '4.5 c mat vui 0.9', '4.6 b mat vui 0.8', '5.2 b nhin ta', '5.2 c nhin ta', '6.9 a mat vui 1.2', '7 muc mat vui 1.2', '7.1 b mat vui 1', '7.2 c mat vui 1', '5 nha mat vui 1', '6 nha nhin ta', '7 nha mat vui 1.2'],
      an(ta, i) { const t = ta * 0.95 + i * 0.37, u = vong(t, 1); return u < 0.3 ? S((u / 0.3) * PI * 0.5) : u < 0.55 ? 1 : 1 - muot((u - 0.55) / 0.3) },
      sua(the, ta, vai) {
        const n = the.nha, D = this.D; nin(vai.nha.m, n, ta, D); const c = chang(ta, [[2.5, 868], [3.85, GHE4]]), ngoi = len(ta, 2.45, 0.65), datKhay = len(ta, 4, 0.35); ngo(n, c.X, giu(ta, 2.2, 5, 0.3), 0.95)
        // Ăn: đũa gắp từ bát lên miệng, cúi xuống một chút, mỗi người một nhịp.
        ;['a', 'b', 'c', 'muc'].forEach((k, i) => { const p = the[k], an = k === 'muc' ? len(ta, 5, 0.3) : 1 - giu(ta, 4.2, 5.2, 0.25) * (k === 'a' ? 0 : 1), u = this.an(ta, i) * an; p.hien = hienRa(ta, 0.85 + i * 0.12, D); p.dat = 0; p.nhinRot *= 0.5
          if (k !== 'muc' || ta > 4.6) { p.tay.P = { c: [tron(27, 15, u), tron(-36, -47, u)], k: 0.9, dai: 46, tr: 1, nghi: false }; p.tay.T = { c: [-22, -30], k: 1, dai: 40, nghi: false }; if (u > 0.85) p.q += 0.02 * S(ta * 20); p.gy = Math.max(p.gy, 0.5 * an * (1 - u)) } })
        const p = the.muc, m = vai.muc.m; buoc(p, m, c.X, -1, c.di); p.dy -= (104 * ngoi) / m.s; p.dat = 1 - ngoi; if (c.di > 0) { p.gx = -0.8; p.gy = 0 }
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay({ c: [s * 30, -19], k: 1.1, dai: 46, tr: 1, nghi: false }, p.tay[t], datKhay); this.datKhay = datKhay; this.cX = c.X
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          s.innerHTML = `<g opacity="${kep(hien)}">${E(512, 918, 480, 20, DAT)}</g>`; const z = hienRa(ta, 0.75, this.D), p = the.muc; if (z < 0.01) return void (g.innerHTML = '')
          const [X, Y] = m.raSan(p, [0, -17]), u = this.datKhay, kx = tron(X, GHE4, u), ky = tron(Y, MAT_BAN + 12, u) - 26 * S(u * PI)
          const khay = p.hien < 0.02 ? '' : `<g transform="translate(${f(kx)} ${f(ky)}) scale(${f(p.hien * 100) / 100})">${bat(-22, -6, M.lam)}${mien('M30-42H60L56-6H34Z', M.trang)}${vach('M32-32H58', M.cam, 5)}${hop(-72, -10, 72, 4, 6, '#b9713c')}</g>`
          const ban = `<g transform="translate(400 916) scale(1 ${z.toFixed(3)}) translate(-400 -916)">${hop(118, 760, 140, 906, 4, GO_DAM)}${hop(694, 760, 716, 906, 4, GO_DAM)}${mien('M98 760H736V806' + Array.from({ length: 11 }, () => 'q-29 26-58 0').join('') + 'Z', M.trang)}${hop(88, MAT_BAN, 746, 772, 8, GO)}</g>`
          g.innerHTML = ban + (z > 0.6 ? NGOI.map((a, i) => bat(a, MAT_BAN + 6, [M.nghe, M.ngoc, M.cham][i], 1 - 0.75 * kep((ta - 1.5) / 6))).join('') : '') + khay
        }
      },
    },
  })

  /* ================= 馆: thư viện ================= */
  const SACH = [M.son, M.nghe, M.cham, M.trang, M.luc, M.tia, M.ngoc, M.cam, M.kem, M.lam, M.hong]
  const ke = (x0) => hop(x0, -124, x0 + 44, -8, 2, GO) + [0, 1, 2, 3].map((j) => { const y = -96 + j * 28.5; let X = x0 + 4, d = hop(x0 + 3, y - 25, x0 + 41, y, 1, '#5f3118'); for (let i = 0; i < 6; i++) { const w = 4.6 + ((i * 7 + j * 3) % 3), h = 17 + ((i * 5 + j * 7) % 4) * 1.9; if (X + w > x0 + 40.5) break; d += hop(X, y - h, X + w, y, 0.8, SACH[(i * 3 + j * 4 + (x0 > 0 ? 5 : 0)) % 11]); X += w + 0.7 } return d }).join('')
  const thuthu = { ten: 'Mực thủ thư', cao: 0.9, than: { w: 1, h: 1, seed: 117 }, mat: { y: -66, x: 12, to: 1.35 }, vai: [22, -42], tay: { mau: { ao: M.ngoc, cuon: M.trang } }, mon: () => [
    { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-42, M.ngoc) + mien('M-9-46L0-24L9-46Z', M.trang) + vach('M0-24V0', '#2b655e', 2) + [-17, -9].map((y) => cham(4.5, y, 1.7, M.nghe)).join('') },
    { lop: 'mat', thu: 1, goc: [0, -66], theo: 0.8, ve: kinh(12, -66, 9.2, M.nghe) }] }
  Object.assign(NHAN_VAT, {
    thuthu,
    thuvien: vat('Thư viện', 240, 208, goc([[-112, 0, 1], [-112, -10, 1], [-106, -10, 1], [-106, -130, 1], [-114, -130, 1], [-114, -144, 1], [-120, -144, 2], [0, -210, 5], [120, -144, 2], [114, -144, 1], [114, -130, 1], [106, -130, 1], [106, -10, 1], [112, -10, 1], [112, 0, 1]]), { x: 17, y: -164, to: 1.9 }, () => [
      { lop: 'than', thu: 0, goc: [0, -66], ve: hop(-104, -131, 104, -6, 0, '#f1dfb6') },
      { lop: 'than', thu: 2, goc: [-70, -8], ve: ke(-84) }, { lop: 'than', thu: 2, goc: [70, -8], ve: ke(40) },
      { lop: 'than', thu: 1, goc: [0, -140], ve: vach('M-104-147L0-203L104-147Z', '#8fa2bb', 4) + hop(-115, -145, 115, -130, 1, M.trang) + vach('M-108-134H108', '#d6cfbd', 2.4) },
      { lop: 'than', thu: 1, goc: [0, 0], ve: [-1, 1].map((s) => hop(s * 97 - 8.5, -126, s * 97 + 8.5, -10, 0, M.trang) + vach(`M${s * 97 - 3}-120V-15M${s * 97 + 3}-120V-15`, '#d6cfbd', 2) + hop(s * 97 - 11.5, -131, s * 97 + 11.5, -123, 2, M.trang) + hop(s * 97 - 11.5, -15, s * 97 + 11.5, -8, 2, M.trang)).join('') + hop(-114, -9, 114, 0, 1.5, M.trang) },
    ], { mau: { mau: '#64789a' } }),
  })
  Object.assign(CANH, {
    馆: {
      lon: 4, dat: 916, D: 8.8, vai: { nha: { ai: 'thuvien', x: 512 }, tt: { ai: 'thuthu', x: 648, y: 884, lon: 0.76, rieng: 1 }, muc: { x: 366, y: 884, lon: 0.76, rieng: 1 } },
      dien: ['1.2 tt nhin trai', '1.2 muc nhin xuong', '2.35 muc mat vui 1.35', '2.7 nha mat tron 0.7', '3.2 tt nhin muc', '3.7 muc mat tron 0.7', '3.75 muc nhin phai', '4.7 muc nhin xuong', '5.5 tt nhin ta', '5.55 tt mat vui 0.7', '6.4 tt nhin trai', '6.6 nha nhin ta', '6.7 nha mat vui 1', '6.9 muc nhin ta', '7.7 muc nhin xuong'],
      sua(the, ta, vai) {
        const n = the.nha, t = the.tt, p = the.muc, D = this.D; nin(vai.nha.m, n, ta, D); p.hien = hienRa(ta, 0.9, D); t.hien = hienRa(ta, 1.05, D); p.dat = t.dat = 0; ngo(n, ta < 3.3 ? 366 : 640, giu(ta, 1.7, 6.5, 0.25), 0.9); p.nhinRot *= 0.5; p.gy = Math.min(p.gy, 0.6)
        const cuoi = giu(ta, 2.35, 3.65, 0.12); p.q += 0.045 * Math.abs(S(ta * 14)) * cuoi; p.rot += 2.2 * S(ta * 14) * cuoi; p.dy -= 5 * xung(ta, 3.7, 3.95); if (ta > 4.7 && ta < 6.9) p.gy = 0.2
        // "Suỵt": một ngón tay dựng trước miệng.
        const su = giu(ta, 3.35, 5.6, 0.22); t.tay.P = phaTay(t.tay.P, { c: [5, -40], k: 1.15, dai: 58, tr: 1 }, su); if (su > 0.5) t.tay.P.nghi = false; t.rot -= 5 * su; t.dy -= 2 * xung(ta, 3.35, 3.65); this.su = su
        this.nang = 0.17 * len(ta, 3.75, 0.25) * (1 - len(ta, 6.6, 0.5)); this.cuoi = cuoi
        const m = vai.muc.m; for (const [q, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, 'muc', q, m.raSan(p, [s * 27, -22 - 40 * this.nang]), 1, { tr: 1, k: 1 })
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.vai.muc.m.g, 'g'), n = x.el(x.vai.tt.m.g, 'g'), b = new Thoai(x.truoc, x.vai.tt, { t: 3.5, a: ['Suỵt!', 1.95, { co: 62, x: 700, cao: 4, duoi: 30 }] })
        // Quyển sách mở nằm trước ngực, dưới hai bàn tay.
        x.vai.muc.m.g.insertBefore(g, x.vai.muc.m.tayTr)
        return (ta) => {
          s.innerHTML = `<g opacity="${kep((ta - 0.25) / 0.4) * kep((this.D - 0.2 - ta) / 0.3)}">${E(512, 918, 480, 20, DAT)}</g>`; b.ve(ta)
          const y = -40 * this.nang; g.innerHTML = `<g transform="translate(0 ${f(y)}) rotate(${f(3 * S(ta * 14) * this.cuoi)} 0 -20)">${mien(goc([[-29, -39, 2], [0, -35, 0], [29, -39, 2], [29, -4, 2], [0, 0, 0], [-29, -4, 2]]), M.son, `stroke="${GIAY}" stroke-width="3" paint-order="stroke"`)}${mien('M-26-41Q-12-42 0-36Q12-42 26-41V-37Q12-39 0-33Q-12-39-26-37Z', M.trang)}${vach('M0-34V-1', '#9c2b21', 2.4)}${vach('M8-26L21-28M8-20L17-21.500', '#eab3a0', 2.4)}</g>`
          n.innerHTML = this.su > 0.4 ? `<g transform="translate(0 -44) scale(1 ${f(nay((this.su - 0.4) / 0.6) * 100) / 100})">${mien('M-2.900 0V-11C-2.900-15 2.900-15 2.900-11V0Z', M.muc, `stroke="${GIAY}" stroke-width="3.4" paint-order="stroke"`)}</g>` : ''
        }
      },
    },
  })

  /* ================= 院: bệnh viện ================= */
  const KHOI = 4.75, LUC_Y = '#4f9a5b'
  /** Băng trắng quấn quanh đầu. */
  DO_THEM.bangthuong = () => [{ lop: 'ao', thu: 0, goc: [0, -76], sang: (t) => (t < KHOI ? 1 : 0), ve: mien('M-50-92Q0-76 50-94V-62Q0-50-50-66Z', M.trang) + vach('M-50-83Q0-67 50-84M-50-74Q0-58 50-74M-34-92L-8-60M-6-86L30-61', '#d6cfbd', 2) }]
  const CO = [[6.5, -170], [6.5, -180], [16.5, -180], [16.5, -193], [6.5, -193], [6.5, -203]], THAP = [...CO.map(([a, b]) => [-a, b, 1.5]), ...CO.map(([a, b]) => [a, b, 1.5]).reverse()]
  Object.assign(NHAN_VAT, {
    benhvien: vat('Bệnh viện', 232, 210, goc([[-114, 0, 2], [-114, -112, 4], [-50, -112, 1], [-50, -162, 5], [-27, -162, 1], [-27, -213, 9], [27, -213, 9], [27, -162, 1], [50, -162, 5], [50, -112, 1], [114, -112, 4], [114, 0, 2]]), { x: 17, y: -128, to: 1.95 }, () => [
      { lop: 'than', thu: 0, goc: [0, -190], ve: hop(-27, -213, 27, -157, 9, LUC_Y) + hop(-22.5, -208.5, 22.5, -164, 6, M.trang) + mien(goc(THAP), LUC_Y) },
      { lop: 'than', thu: 0, goc: [0, -160], ve: hop(-52, -164, 52, -157, 2, LUC_Y) + hop(-116, -114, -50, -107, 2, LUC_Y) + hop(50, -114, 116, -107, 2, LUC_Y) + vach('M-50-106V-1M50-106V-1', '#ddd5c2', 2.4) },
      { lop: 'than', thu: 2, goc: [0, -50], ve: [-98, -72, 72, 98].map((X) => [-84, -42].map((y) => hop(X - 10, y - 13, X + 10, y + 13, 2, '#a9cdd6') + vach(`M${X} ${y - 13}V${y + 13}`, M.trang, 2.4)).join('')).join('') },
      { lop: 'than', thu: 1, goc: [0, 0], ve: hop(-31, -84, 31, 0, 1, '#8fb0b8') + hop(-27, -80, 27, 0, 0, TOI) },
      { lop: 'than', thu: 3, goc: [0, -86], ve: hop(-40, -93, 40, -83, 3, LUC_Y) },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    院: {
      lon: 4, dat: 880, D: 9.6, vai: { nha: { ai: 'benhvien', x: 512 }, muc: { x: -110, y: 944, lon: 0.66, rieng: 1, them: ['bangthuong'] } },
      dien: ['2.4 muc nhin len', '4.2 nha mat ngu 0.7', '5.8 muc nhin ta', '5.9 muc nhay 3 30', '5.9 muc mat vui 2', '6 nha mat vui 1.8', '8.7 nha nhin ta', '8.8 nha mat vui 0.6'],
      mo: (ta) => muot((ta - 2.45) / 0.28) - muot((ta - 3.6) / 0.25) + muot((ta - 4.9) / 0.28) - muot((ta - 5.95) / 0.3),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, n = the.nha, D = this.D; nin(vai.nha.m, n, ta, D)
        const c = chang(ta, [[0.7, -110], [2.55, 512], [7.95, 512], [8.85, 1150]]), dau = 1 - len(ta, 3, 0.2), vao = len(ta, 2.95, 0.4) - len(ta, 5.2, 0.4), an = ta > 3.84 && ta < 4.92
        buoc(p, m, c.X, 1, Math.max(c.di, giu(ta, 2.95, 3.35, 0.08), giu(ta, 5.2, 5.6, 0.08)), ta < 3 ? 22 : 34); p.dy -= (66 * vao) / m.s; p.hien = ta > 0.6 && ta < 8.95 && !an ? 1 - 0.1 * vao : 0; p.dat = 1 - vao
        // Lúc tới thì đi khập khiễng, tay ôm đầu, mắt lim dim.
        if (ta < 2.9) { p.rot += 5 * S(ta * 9) * c.di + 4; p.nham = Math.max(p.nham, 0.45); p.tay.P = { c: [31, -84], k: 1.1, dai: 58, tr: 1, nghi: false } } else if (ta < 3.3) p.tay.P = phaTay({ c: [31, -84], k: 1.1, dai: 58, tr: 1 }, p.tay.P, 1 - dau)
        if (c.di > 0 && ta > 0.7) { p.gx = 0.85; p.gy = ta < 3 ? 0.5 : 0 } const vui = giu(ta, 5.95, 7.8, 0.2); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 49, -86 + 4 * S(ta * 16)], k: 1, dai: 56 }, vui)
        ngo(n, an ? 512 : c.X, giu(ta, 0.9, 8.7, 0.3), 0.85); if (ta > 5.9 && ta < 7.8) n.gy *= 0.6; n.q += 0.03 * xung(ta, 4.2, 4.5) + 0.03 * xung(ta, 4.5, 4.8); this.trong = vao > 0.6
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), m = x.vai.nha.m, k = khungCat(x, x.vai.muc.m), g = x.el(null, 'g'), l = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          s.innerHTML = dat(870, hien); const sau = this.trong ? null : k.w; if (g.parentNode !== k.w.parentNode || g.nextSibling !== sau) k.w.parentNode.insertBefore(g, sau)
          const [a, b] = m.raSan(the.nha, [-27, -80]), [c, d] = m.raSan(the.nha, [27, 0]); k.cat(this.trong ? O(a, b, c, d + 6) : '')
          theo(g, m, the.nha, ta, this.D); const z = nay((ta - 0.75) / 0.35) * kep((this.D - 0.25 - ta) / 0.2), u = kep(this.mo(ta)); g.style.opacity = kep(z); g.innerHTML = z < 0.01 ? '' : [-1, 1].map((s) => { const p = tron(0, 25, u); return `<g transform="scale(${s} 1)">${hop(p, -80, 27, 0, 0, '#c3dde3')}${vach(`M${f(p + 1.2)}-79V-1`, M.trang, 2.6)}</g>` }).join('')
          // Chữa xong: vài dấu cộng xanh bay lên từ cửa.
          l.innerHTML = [[4.15, -46], [4.4, 40], [4.65, -6]].map(([t, X]) => { const u = (ta - t) / 0.95; if (u <= 0 || u >= 1) return ''; const w = 13 * nay(u / 0.3) * kep((1 - u) / 0.3), Y = 760 - 150 * u; return vach(`M${f(512 + X * 1.6 - w)} ${f(Y)}h${f(w * 2)}M${f(512 + X * 1.6)} ${f(Y - w)}v${f(w * 2)}`, LUC_Y, 11) }).join('')
        }
      },
    },
  })

  /* ================= 库: nhà kho ================= */
  const CUA_K = { r: 74, h: 126 }, MAU_T = [['#c9985c', '#e6c998'], [M.lam, '#8fb8d3'], [M.nghe, '#c98a22'], ['#c8553f', '#eab3a0']]
  const thungVe = (X, y, w, c, i) => { const [m, d] = MAU_T[i % 4]; return hop(X, y - c, X + w, y, 2, m) + hop(X + w / 2 - w * 0.11, y - c, X + w / 2 + w * 0.11, y - c + c * 0.24, 0, d) + vach(`M${f(X + 2.5)} ${f(y - c + 1)}H${f(X + w - 2.5)}`, d, 2) }
  const DAY_CUA = [0.95, 1.85, 6.25, 8]
  Object.assign(NHAN_VAT, {
    nhakho: vat('Nhà kho', 232, 206, 'M-114 0L-114 -112C-114 -172 -62 -207 0 -207C62 -207 114 -172 114 -112L114 0Z', { x: 18, y: -161, to: 2 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -150], ve: vach('M-103 4V-110C-103-164-56-196 0-196S103-164 103-110V4', '#a9bcc2', 5) + vach('M-120-138H-74M74-138H120', '#66808a', 3) },
      { lop: 'than', thu: 1, goc: [0, 0], ve: hop(-80, -132, 80, 0, 2, '#56707a') + hop(-CUA_K.r, -CUA_K.h, CUA_K.r, 0, 0, '#3f2c22') + [0, 1, 2, 3].map((j) => [0, 1, 2, 3, 4].map((i) => thungVe(-73 + [0, 27.4, 60.8, 86.2, 117.4][i], -8 - j * 30, [27, 33, 25, 31, 28.5][i], 29.4, i * 3 + j * 2 + (i > 2 ? 1 : 0))).join('')).join('') + `<path d="M-74-126H74V0H-74Z" fill="#3f2c22" opacity="0.28"/>` },
      { lop: 'than', thu: 1, goc: [0, 0], ve: thungVe(-68, 0, 42, 38, 2) + thungVe(-24, 0, 36, 32, 3) },
    ], { mau: { mau: '#7f9aa3' } }),
  })
  Object.assign(CANH, {
    库: {
      lon: 4, dat: 884, D: 10, vai: { nha: { ai: 'nhakho', x: 512 }, hang: { ai: 'thunghang', x: -60, y: 880, lon: 0.86, rieng: 1 }, muc: { x: -260, y: 944, lon: 0.68, rieng: 1 } },
      dien: ['1 nha nhin xuong', '3.9 hang nhin ta', '4 hang mat vui 0.8', '4.5 muc nhin ta', '6.05 muc nhin len', '6.3 muc mat tron 0.4', '6.9 muc mat vui 0.7', '8.1 nha mat vui 1.3', '8.1 muc nhin len', '8.5 muc nhin ta', '8.55 muc mat vui 1'],
      /** Mép dưới cửa cuốn, tính từ mặt đất lên (đơn vị của nhà). */
      mep(ta) { const [a, b, c, d] = DAY_CUA, u = kep((ta - c) / (d - c)); return CUA_K.h * (muot((ta - a) / (b - a)) - (ta < c ? 0 : 0.42 * muot(u * 2.3) + 0.58 * muot((u - 0.45) / 0.55))) * 0.97 },
      sua(the, ta, vai) {
        const n = the.nha, p = the.muc, h = the.hang, m = vai.muc.m, H = vai.hang.m, D = this.D; nin(vai.nha.m, n, ta, D)
        // Đẩy xe từ trái vào, đặt thùng vào chỗ trống cuối, lùi xe ra.
        const c = chang(ta, [[1.35, -80], [3.5, 648], [4.35, 648], [5.35, 280], [5.75, 480]]), vao = len(ta, 2.55, 0.8) - len(ta, 4.4, 0.6), X = ta < 5.35 ? c.X - 184 : tron(96, 480, (c.X - 280) / 200), Y0 = 944 - 50 * vao
        this.xe = { X: ta < 5.35 ? c.X : 280, Y: Y0, hien: ta > 1.3 && ta < 9.5 }; const hx = ta < 3.75 ? c.X : 648, tha = len(ta, 3.55, 0.25)
        h.hien = ta > 1.3 ? hienRa(ta, 1, D) : 0; h.dx += (hx - H.x) / H.s; h.dy += (tron(Y0 - 34, 886, tha) - H.y) / H.s; h.dat = 0; h.nhinRot = 0; h.q += 0.1 * rung(ta, 3.8, 20, 7)
        buoc(p, m, X, ta > 4.35 && ta < 5.35 ? -1 : 1, c.di); p.dy += (Y0 - 944) / m.s; p.hien = ta > 1.3 ? hienRa(ta, 1, D) : 0; if (ta < 4.3) { p.gx = 0.8; p.gy = 0.15; p.rot += 5 * c.di } else if (ta < 5.7) p.gx = ta < 5.35 ? -0.3 : 0.7
        if (ta < 5.3) for (const [t, dy] of [['T', 14], ['P', -4]]) tayToi(vai, the, 'muc', t, [this.xe.X - 116, Y0 - 128 + dy], 1 - len(ta, 5.1, 0.2), { tr: t === 'P', dai: 50, k: 0.5 })
        // Nhảy lên bám mép cửa, đu cả người cho cửa tụt xuống.
        const mepY = 884 - this.mep(ta) * 4, bam = giu(ta, 6.12, 8.05, 0.1), bung = len(ta, 5.98, 0.24), chanY = Math.min(944, mepY + 326); if (ta > 5.9 && ta < 8.1) { p.dy += (tron(944, chanY, bung) - 944) / m.s; p.dat = 0.4 + 0.6 * kep(1 - (944 - chanY) / 200); const treo = kep((944 - chanY) / 60); p.rot += 4 * S((ta - 6.2) * 7) * bam * treo; p.bong = Math.max(p.bong, bam * treo); p.q -= 0.05 * bam * treo }
        p.q += 0.09 * xung(ta, 5.75, 6.02); for (const [t, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, 'muc', t, [480 + s * 92, mepY - 4], bam, { dai: 84, tr: 1, k: 0.6 })
        ngo(n, X, giu(ta, 1.5, 8, 0.3), 0.95); n.q += 0.035 * rung(ta, 8, 20, 5) - 0.03 * xung(ta, 8, 8.35)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), m = x.vai.nha.m, g = x.el(null, 'g'), id = maId('kc'), xe = x.el(null, 'g'), H = x.vai.hang.m.g, P = x.vai.muc.m.g, L = P.parentNode; x.el(x.el(x.truoc, 'clipPath', { id }), 'path', { d: `M${-CUA_K.r} ${-CUA_K.h}H${CUA_K.r}V2H${-CUA_K.r}Z` }); g.setAttribute('clip-path', `url(#${id})`); L.insertBefore(xe, H)
        return (ta, the, { hien }) => {
          // Cửa cuốn: lúc đầu nằm sau xe hàng, lúc kéo xuống thì che thùng hàng, ở sau con mực.
          s.innerHTML = dat(874, hien); theo(g, m, the.nha, ta, this.D); const sau = ta < 5 ? xe : P; if (g.nextSibling !== sau) L.insertBefore(g, sau); const sauXe = ta < 5 ? H : P; if (xe.nextSibling !== sauXe) L.insertBefore(xe, sauXe)
          const z = nay((ta - 0.42) / 0.35) * kep((this.D - 0.25 - ta) / 0.2), y = -this.mep(ta); g.style.opacity = kep(z * 4); let d = hop(-CUA_K.r, y - 140, CUA_K.r, y, 1, '#dfe4e2'); for (let i = 1; i < 13; i++) d += `<path d="M${-CUA_K.r} ${f(y - i * 10.5)}H${CUA_K.r}" stroke="#b7c2c3" stroke-width="2.2"/>`; g.innerHTML = z < 0.01 ? '' : d + hop(-CUA_K.r, y - 6, CUA_K.r, y, 1, '#56707a')
          const q = this.xe, k = q.hien ? hienRa(ta, 1, this.D) : 0; xe.innerHTML = k < 0.01 ? '' : `<g transform="translate(${f(q.X)} ${f(q.Y)}) scale(${k.toFixed(2)})">${vach('M-92-26L-106-132H-122', '#6f6a62', 11)}${hop(-104, -36, 108, -20, 4, M.son)}${[-70, 74].map((a) => cham(a, -14, 15, M.muc) + cham(a, -14, 6, M.bac)).join('')}</g>`
        }
      },
    },
  })

  /* ================= 厂: nhà máy ================= */
  const GACH_M = '#b5654a', GACH_D = '#7d4032', NHIP = 0.82, BAN0 = 1.3, V_BANG = 150, HOP = 104, raHop = (i) => BAN0 + i * NHIP
  Object.assign(NHAN_VAT, {
    nhamay: vat('Nhà máy', 212, 214, goc([[-114, 0, 2], [-114, -160, 1], [-97, -146.4, 0], [-97, -196, 2], [-73, -196, 2], [-73, -127.2, 0], [-54, -112, 0], [-54, -160, 1], [-38, -147.2, 0], [-38, -180, 2], [-14, -180, 2], [-14, -128, 0], [6, -112, 0], [6, -160, 1], [66, -112, 1], [92, -112, 3], [92, 0, 2]]), { giua: 8, x: 18, y: -84, to: 2 }, () => [
      { lop: 'than', thu: 0, goc: [-60, -130], ve: '', song: (g, t) => { g.innerHTML = [[-85, -196, 0], [-26, -180, 1]].map(([X, y, i]) => { const k = CANH.厂.phut(t, i); return `<g transform="translate(${X} -130) scale(${f((1 + 0.16 * k) * 100) / 100} 1) translate(${-X} 130)">${hop(X - 12, y, X + 12, -118, 1, '#e9e2d2')}${hop(X - 12.5, y + 12, X + 12.5, y + 24, 0, M.son)}${hop(X - 12.5, y + 34, X + 12.5, y + 46, 0, M.son)}${hop(X - 14, y - 2, X + 14, y + 5, 1.5, GACH_D)}</g>` }).join('') } },
      { lop: 'than', thu: 1, goc: [0, -112], ve: mien(goc([[-114, 0, 2], [-114, -160, 1], [-54, -112, 0], [-54, -160, 1], [6, -112, 0], [6, -160, 1], [66, -112, 1], [92, -112, 3], [92, 0, 2]]), GACH_M) + [-114, -54, 6].map((X) => mien(goc([[X + 7, -145, 1], [X + 40, -118.500, 1], [X + 7, -118.500, 1]]), '#f6dfae') + vach(`M${X}-160L${X + 60}-112`, GACH_D, 5)).join('') },
    ], { mau: { mau: GACH_M } }),
  })
  Object.assign(CANH, {
    厂: {
      lon: 4, dat: 890, D: 9, vai: { nha: { ai: 'nhamay', x: 512 } },
      dien: ['0.9 nha nhin xuong', '3 nha nhin phai', '3.9 nha nhin ta', '4.2 nha mat vui 1.2', '5.7 nha nhin xuong', '6.6 nha nhin phai', '7.5 nha nhin ta', '7.6 nha mat vui 0.9'],
      /** Mỗi nhịp: cả nhà máy nén xuống, ống khói phụt một cụm, một hộp chui ra. */
      phut: (t, i) => { if (t < BAN0 - 0.2 || t > 8.2) return 0; return xung(vong(t - BAN0 + 0.12, NHIP * 2) - (i ? NHIP : 0), 0, 0.34) },
      sua(the, ta, vai) { const n = the.nha; nin(vai.nha.m, n, ta, this.D); if (ta > BAN0 - 0.3 && ta < 8.3) { const u = vong(ta - BAN0 + 0.3, NHIP); n.q += 0.034 * xung(u, 0, 0.3) - 0.03 * xung(u, 0.3, 0.55) } n.gx *= 0.8 },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.nha.m, KHOI_M = '#c4baa7', Y = 800
        return (ta, the, { hien }) => {
          const h = kep(hien); let k = '', b = ''
          for (let i = 0; i < 10; i++) { const t0 = raHop(i) - 0.05, u = (ta - t0) / 1.9; if (u <= 0 || u >= 1 || t0 > 8) continue; const [X0, y0] = m.raSan(the.nha, i % 2 ? [-26, -182] : [-85, -198]), v = 1 - (1 - u) ** 2, r = kep(u / 0.12) * kep((1 - u) / 0.4) * kep((8.9 - ta) / 0.5); if (r < 0.01) continue; k += cham(f(X0 + 150 * v), f(y0 - 10 - 44 * v), f((22 + 26 * v) * r), KHOI_M) + cham(f(X0 + 112 * v), f(y0 - 2 - 26 * v), f((14 + 20 * v) * r), '#d0c7b6') }
          s.innerHTML = dat(878, hien) + k
          // Băng chuyền chạy từ miệng máy ra ngoài khung, hộp nào cũng như hộp nào.
          const chay = V_BANG * Math.max(0, ta - BAN0 + 0.4); for (let i = 0; i < 12; i++) { const X = 286 + (ta - raHop(i)) * V_BANG; if (X < 286 || X > 1100) continue; b += `<g transform="translate(${f(X)} ${Y})">${hop(-HOP / 2, -92, HOP / 2, 0, 6, M.nghe)}${hop(-12, -92, 12, -66, 0, '#f3cf80')}${vach(`M${-HOP / 2 + 8}-89H${HOP / 2 - 8}`, '#f3cf80', 5)}${hop(-30, -46, 30, -16, 3, M.trang)}${vach('M-18-31H18', '#c98a22', 6)}</g>` }
          let l = ''; for (let i = 0; i < 9; i++) l += `<g transform="translate(${290 + i * 92} ${Y + 24}) rotate(${f(chay * 3)})">${cham(0, 0, 14, M.bac)}${vach('M-8 0H8', '#6f6a62', 5)}</g>`
          const [mx, my] = m.raSan(the.nha, [-57, 0]), u = xung(vong(ta - BAN0 + 0.12, NHIP), 0, 0.34) * (ta > BAN0 - 0.2 && ta < 8.2 ? 1 : 0)
          g.innerHTML = `<g opacity="${h}">${vach(`M330 ${Y + 40}V912M620 ${Y + 40}V912M900 ${Y + 40}V912`, '#4d5a60', 16)}${hop(230, Y, 1060, Y + 48, 24, '#4d5a60')}${l}<g>${b}</g><g transform="translate(${f(mx)} ${f(my)}) scale(${f((1 + 0.05 * u) * 100) / 100} ${f((h - 0.06 * u) * 100) / 100})">${hop(-88, -224, 88, 0, 14, '#64798a')}${hop(-88, -224, 88, -190, 14, '#4f6271')}${hop(50, -196, 88, -52, 0, '#2c3a44')}${cham(-34, -120, 30, M.trang)}<g transform="translate(-34 -120) rotate(${f(-120 + 240 * u)})">${vach('M0 0V-20', M.son, 7)}</g>${cham(-34, -120, 5, M.muc)}</g></g>`
        }
      },
    },
  })

  /* ================= 司: công ty ================= */
  const BAN_S = [232, 512, 792], SEP = [3.1, 6.1]
  const vanPhong = (ten, m, seed) => ({ ten, cao: 0.9, than: { w: 1, h: 1, seed }, mat: { y: -63, x: 12, to: 1.4 }, vai: [22, -42], tay: { mau: { ao: M.trang } }, mon: () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, M.trang) }, { lop: 'than', thu: 1, goc: [0, -42], ve: coAo(-43, M.trang, 'style="stroke:#d8cfbd"') }, { lop: 'than', thu: 2, goc: [0, -42], lac: 1.2, ve: caVat(-42, m, M.trang) }] })
  DO_THEM.capda = (k, tay = 'P') => [{ lop: 'cam', thu: 3, tay, lac: 0.6, vien: 1, ve: vach('M-7 5C-7-3 7-3 7 5', GO_DAM, 3.4) + hop(-20, 5, 20, 33, 4, GO) + vach('M-20 17H20', GO_DAM, 2.4) + hop(-4, 13, 4, 21, 1.5, M.nghe) }]
  Object.assign(NHAN_VAT, {
    vanphong1: vanPhong('Mực văn phòng (cà vạt xanh)', M.lam, 119), vanphong2: vanPhong('Mực văn phòng (cà vạt vàng)', M.nghe, 121), vanphong3: vanPhong('Mực văn phòng (cà vạt lục)', M.luc, 123),
    congty: vat('Toà công ty', 232, 216, goc([[-114, 0, 2], [-114, -190, 3], [-66, -190, 1], [-66, -200, 2], [40, -200, 2], [40, -190, 1], [82, -190, 1], [82, -218, 1.5], [88, -218, 1.5], [88, -190, 1], [114, -190, 3], [114, 0, 2]]), { x: 18, y: -168, to: 2 }, () => [
      { lop: 'than', thu: 0, goc: [0, -70], ve: hop(-106, -146, 106, -8, 2, '#cbdbe2') + mien('M-106-44H106V-8H-106Z', '#b7a98d') },
      { lop: 'than', thu: 1, goc: [0, -190], ve: vach('M-110-186H110', '#4f7aa8', 4) + vach('M78-206H92M80-212H90', M.bac, 2.4) },
      { lop: 'than', thu: 2, goc: [0, -120], ve: hop(-38, -140, 38, -100, 2, M.trang) + [[-26, 9], [-12, 15], [2, 21], [16, 29]].map(([X, h]) => hop(X, -104 - h, X + 9, -104, 1, M.lam)).join('') + [-80, 80].map((X) => hop(X - 21, -140, X + 21, -100, 2, '#a9cdd6') + vach(`M${X}-140V-100`, M.trang, 3)).join('') },
    ], { mau: { mau: M.cham } }),
  })
  Object.assign(CANH, {
    司: {
      lon: 4, dat: 916, D: 9.4, vai: { nha: { ai: 'congty', x: 512 }, sep: { ai: 'ngai', x: -160, y: 732, lon: 0.84, rieng: 1, them: ['capda P'] }, a: { ai: 'vanphong1', x: BAN_S[0], y: 770, lon: 0.56, rieng: 1 }, b: { ai: 'vanphong2', x: BAN_S[1], y: 770, lon: 0.56, rieng: 1 }, c: { ai: 'vanphong3', x: BAN_S[2], y: 770, lon: 0.56, rieng: 1 } },
      dien: ['1 nha nhin xuong', '3.2 a nhin trai', '3.2 a mat tron 0.5', '3.45 a nhin xuong', '3.8 b nhin trai', '3.8 b mat tron 0.5', '4.1 b nhin xuong', '4.6 c nhin trai', '4.6 c mat tron 0.5', '4.9 c nhin xuong', '6.2 c nhin phai', '6.25 b nhin phai', '6.3 a nhin phai', '6.75 a nhin ta', '6.75 b nhin ta', '6.75 c nhin ta', '6.85 a mat ngu 1.1', '6.85 b mat ngu 1.1', '6.85 c mat ngu 1.1', '8 a mat vui 0.8', '8.05 b mat vui 0.8', '8.1 c mat vui 0.8', '6.9 nha nhin ta', '7 nha mat vui 1'],
      go: (ta) => 1 - giu(ta, 6.2, 7.9, 0.15), pha: (ta) => 8.5 * ta + 11 * (kep(ta, SEP[0] + 0.2, SEP[1]) - SEP[0]),
      sua(the, ta, vai) {
        const n = the.nha, D = this.D; nin(vai.nha.m, n, ta, D); const s = the.sep, u = kep((ta - SEP[0] + 0.2) / (SEP[1] - SEP[0] + 0.2)), X = tron(-140, 1170, u), nhanh = giu(ta, SEP[0] + 0.1, SEP[1], 0.2); buoc(s, vai.sep.m, X, 1, 1, 34); s.tay.P = { c: [43, -55 + 2 * S(ta * 8)], k: 1, nghi: false }; s.hien = u > 0 && u < 1 ? 1 : 0; s.dat = 0; s.nhinRot = 0
        // Sếp liếc xuống từng bàn khi đi qua.
        const gan = BAN_S.reduce((a, b) => (Math.abs(b - X) < Math.abs(a - X) ? b : a)); s.gx = kep((gan - X) / 120, -1, 1); s.gy = 0.75; ngo(n, X, giu(ta, SEP[0], SEP[1] + 0.2, 0.3), 0.9)
        const g = this.go(ta), w = this.pha(ta), tho1 = giu(ta, 6.7, 7.95, 0.35)
        ;['a', 'b', 'c'].forEach((k, i) => { const p = the[k]; p.hien = hienRa(ta, 0.85 + i * 0.1, D); p.dat = 0; p.nhinRot *= 0.4; if (ta < 3 || (ta > 8.6 && ta < 9)) p.gy = 0.55
          for (const [t, sg, l] of [['T', -1, 0], ['P', 1, PI]]) p.tay[t] = { c: [sg * 27, -15 - (7 + 5 * nhanh) * Math.max(0, S(w + l + i * 1.3)) * g], k: 1.1, dai: 44, tr: 1, nghi: false }
          p.q += 0.012 * Math.abs(S(w + i)) * g + 0.012 * nhanh * S(w) - 0.05 * xung(ta, 6.45, 6.85) + 0.075 * tho1; p.rot += 1.2 * S(w * 0.5 + i) * nhanh })
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), k = khungCat(x, x.vai.sep.m), m = x.vai.nha.m
        return (ta, the, { hien }) => {
          s.innerHTML = `<g opacity="${kep(hien)}">${E(512, 918, 480, 20, DAT)}</g>`; const [a, b] = m.raSan(the.nha, [-106, -146]), [c, d] = m.raSan(the.nha, [106, -8]); k.cat(O(a, b, c, d)); const w = this.pha(ta), nh = giu(ta, SEP[0] + 0.1, SEP[1], 0.2)
          // Bàn và máy tính xách tay, lưng máy quay ra ngoài.
          g.innerHTML = BAN_S.map((X, i) => { const z = hienRa(ta, 0.7 + i * 0.1, this.D); if (z < 0.01) return ''; const r = nh * 2.5 * S(w + i), v = nh > 0.3 ? [-1, 1].map((q) => vach(`M${q * 74} ${f(-172 - 5 * S(w + q))}l${q * 14}-13M${q * 80}-152h${q * 18}`, M.muc, 5)).join('') : ''
            const u = (ta - 6.95 - i * 0.05) / 0.9, th = u > 0 && u < 1 ? cham(f(62 + 42 * u), f(-232 - 14 * u), f(15 * nay(u / 0.3) * kep((1 - u) / 0.4)), M.trang) + cham(f(80 + 58 * u), f(-240 - 26 * u), f(9 * nay(u / 0.3) * kep((1 - u) / 0.4)), M.trang) : ''
            return `<g transform="translate(${X} 900) scale(1 ${z.toFixed(3)})">${hop(-112, -120, -94, 0, 3, GO_DAM)}${hop(94, -120, 112, 0, 3, GO_DAM)}${hop(-94, -124, 94, -62, 0, GO_DAM)}${hop(-122, -136, 122, -112, 6, GO)}<g transform="translate(0 ${f(-136 - Math.abs(r))})">${hop(-42, -32, 42, 0, 5, '#8d999c')}${cham(0, -17, 6, M.trang)}${hop(-50, -5, 50, 2, 3, '#6f7b7f')}</g>${v}${th}</g>` }).join('')
        }
      },
    },
  })

  /* ================= 局: quầy bưu điện ================= */
  const LUC = '#3f7a52', LUC_DAM = '#2f5f40', DONG = 4.3
  NHAN_VAT.giaodich = { ...NHAN_VAT.duathu, ten: 'Mực giao dịch viên', mon: (k) => NHAN_VAT.duathu.mon(k).filter((q) => q.thu !== 2) }
  Object.assign(NHAN_VAT, {
    buudien: vat('Bưu điện', 236, 212, goc([[-110, 0, 2], [-110, -118, 1], [-118, -118, 3], [-118, -152, 5], [-42, -152, 1], [-42, -212, 4], [42, -212, 4], [42, -152, 1], [118, -152, 5], [118, -118, 3], [110, -118, 1], [110, 0, 2]]), { x: 18, y: -134, to: 1.85 }, () => [
      { lop: 'than', thu: 0, goc: [0, -60], ve: mien('M-110-119H110V0H-110Z', M.kem) + hop(-103, -112, 103, -8, 2, '#f1dfb6') + mien('M-103-26H103V-8H-103Z', LAU) },
      { lop: 'than', thu: 1, goc: [0, -118], ve: hop(-118, -121, 118, -114, 2, LUC_DAM) },
      { lop: 'than', thu: 2, goc: [0, -182], ve: hop(-41, -211, 41, -154, 4, M.trang) + mien('M-38-209H38L4-178Q0-175-4-178Z', '#ecdcb8') + vach('M-38-208L-4-178Q0-175 4-178L38-208M-37-157L-13-180M37-157L13-180', '#cbb98f', 2.6) + cham(0, -178, 6.5, M.son) },
    ], { mau: { mau: LUC } }),
  })
  Object.assign(CANH, {
    局: {
      lon: 4, dat: 916, D: 9, vai: { nha: { ai: 'buudien', x: 512 }, khach: { ai: 'coay', x: 228, y: 898, lon: 0.82, rieng: 1 }, nv: { ai: 'giaodich', x: 796, y: 898, lon: 0.8, rieng: 1 } },
      dien: ['1.2 khach nhin nv', '1.35 nv nhin khach', '1.7 nv gat', '2.3 khach nhin xuong', '2.6 nv nhin xuong', '3.4 khach nhin nv', '3.6 nv mat tron 0.3', '4.3 khach giatminh', '4.3 nha mat tron 0.5', '4.4 nv mat vui 0.8', '5.3 nv nhin ta', '5.4 nv mat vui 1.2', '5.4 khach nhin phai', '5.6 khach mat vui 1.3', '5.8 nha mat vui 1.2', '7.3 khach nhin ta', '7.4 khach mat vui 0.7', '7.3 nha nhin ta'],
      /** Lá thư: chỗ, độ dẹt (nằm trên quầy hay giơ lên), góc. */
      thu(ta) { const a = len(ta, 2, 0.75), b = len(ta, 5.05, 0.45); return { x: tron(tron(376, 486, a), 540, b), y: tron(tron(690, 700, a) - 40 * S(a * PI), 560, b), k: tron(tron(1, 0.42, len(ta, 2.45, 0.35)), 1, b), r: tron(-6 * (1 - a), 4 + 2 * S(ta * 2), b) } },
      dau(ta) { const l1 = len(ta, 3.2, 0.5), xuong = kep((ta - 4.14) / 0.16) ** 2, ve = len(ta, 4.6, 0.45), lay = [640, 690], cao = [526, 580], dong = [526, 694], p = [0, 1].map((i) => tron(tron(tron(lay[i], cao[i], l1), dong[i], xuong), lay[i], ve)); p[1] -= 60 * S(ve * PI); return p },
      sua(the, ta, vai) {
        const n = the.nha, a = the.khach, b = the.nv, D = this.D; nin(vai.nha.m, n, ta, D); a.hien = hienRa(ta, 0.85, D); b.hien = hienRa(ta, 1, D); a.dat = b.dat = 0; ngo(n, 560, giu(ta, 1.6, 5.7, 0.3), 0.95); a.nhinRot *= 0.5; b.nhinRot *= 0.5
        const L = this.thu(ta), d = this.dau(ta), r = rung(ta, DONG, 26, 7); tayToi(vai, the, 'khach', 'P', [L.x - 74 * (1 - len(ta, 2.7, 0.3)), L.y + 6], giu(ta, 0.4, 2.95, 0.3), { dai: 62, tr: 1 }); a.rot += 6 * giu(ta, 2.1, 2.9, 0.3)
        tayToi(vai, the, 'nv', 'T', [d[0] + 6, d[1] - 92], giu(ta, 2.95, 5.05, 0.2), { dai: 64, tr: 1 }); tayToi(vai, the, 'nv', 'T', [L.x + 72, L.y + 20], giu(ta, 5.05, D - 0.35, 0.2), { dai: 62, tr: 1 })
        b.rot += 5 * giu(ta, 3.4, 4.2, 0.3) - 13 * giu(ta, 4.16, 4.6, 0.1); b.q += 0.06 * r - 0.05 * giu(ta, 3.5, 4.15, 0.3); n.q += 0.02 * r; n.dy += 1.5 * Math.max(0, r); this.rq = r
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          s.innerHTML = `<g opacity="${kep(hien)}">${E(512, 918, 480, 20, DAT)}</g>`; const z = hienRa(ta, 0.7, this.D); if (z < 0.01) return void (g.innerHTML = '')
          const L = this.thu(ta), d = this.dau(ta), y = 8 * Math.max(0, this.rq), zl = hienRa(ta, 1.1, this.D), dong = ta > DONG - 0.02
          const quay = `<g transform="translate(512 ${f(910 + y)}) scale(1 ${z.toFixed(3)})">${hop(-160, -196, 160, 0, 4, LUC)}${hop(-136, -160, 136, -28, 4, '#5f9a6d')}${mien(goc([[-176, -226, 8], [176, -226, 8], [188, -188, 6], [-188, -188, 6]]), M.kem)}${hop(-188, -194, 188, -178, 4, GO)}</g>`
          const muc = hop(598, 680, 682, 704, 8, M.muc)
          const la = `<g transform="translate(${f(L.x)} ${f(L.y + y)}) rotate(${f(L.r)}) scale(${zl.toFixed(2)} ${f(zl * L.k * 100) / 100})">${mien(goc([[-86, -56, 6], [86, -56, 6], [86, 56, 6], [-86, 56, 6]]), M.trang, 'stroke="#cbb98f" stroke-width="4"')}${vach('M-66 8H6M-66 30H-18', '#b9ad92', 7)}${hop(44, -42, 72, -8, 2, M.lam)}${dong ? `<g transform="translate(38 -18) rotate(-10)"><circle r="29" fill="none" stroke="${M.son}" stroke-width="6"/>${vach('M-15 0H15M-10-10H10M-10 10H10', M.son, 5)}</g>` : ''}</g>`
          const dau = `<g transform="translate(${f(d[0])} ${f(d[1] + y)}) scale(${zl.toFixed(2)})">${mien(outline([[0, -112], [17, -106], [20, -90], [11, -72], [9, -46, 0.6], [14, -30, 0.5], [36, -25, 0.5], [40, -8, 0.4], [-40, -8, 0.4], [-36, -25, 0.5], [-14, -30, 0.5], [-9, -46, 0.6], [-11, -72], [-20, -90], [-17, -106]]), M.de, `stroke="${GIAY}" stroke-width="6" paint-order="stroke"`)}${hop(-38, -11, 38, 0, 2, M.son)}</g>`
          const u = (ta - DONG) / 0.4, cop = u > 0 && u < 1 ? [-1, 1].map((q) => [0, 1, 2].map((i) => { const a = -0.25 - i * 0.5, r0 = 62 + 34 * u, r1 = r0 + 40 * (1 - u); return `M${f(526 + q * C(a) * r0)} ${f(690 + S(a) * r0)}L${f(526 + q * C(a) * r1)} ${f(690 + S(a) * r1)}` }).join('')).join('') : ''
          g.innerHTML = quay + (z > 0.7 ? muc : '') + (ta > 5.05 ? dau + la : la + dau) + (cop ? vach(cop, M.son, 9) : '')
        }
      },
    },
  })
}
