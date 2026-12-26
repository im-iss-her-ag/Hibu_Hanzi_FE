/* 26: 喜乐欢兴爱恋怕恐惊慌. Xem giao-viec-10.md. */
{
  const { E, hop, len, khoang, xung, rung, tayToi, nin, can } = DO_CANH.tien, { goc, sao } = DO_CANH
  const CO = '#a5bd8f', CO_DAM = '#5d7a4c', DEM = '#54708f', GO = '#b8773d', GO_DAM = '#7d4f28', SAN = '#d5c49f'
  const vaoRa = (hien) => kep(hien)
  /** Mắt trừng, mắt sao thì không chớp dẹt lúc đổi hướng nhìn. */
  const trung = (p) => { if (p.mat === 'hoang' || p.mat === 'sao') p.nham = 0 }
  /** Trái tim tâm (x, y), nửa bề ngang r. */
  const tim = (x, y, r, m = M.son, g = 0, trong = '') => (r < 1 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${(r / 100).toFixed(3)})">${mien('M0 92C-150-12-116-94-56-92C-24-91-4-70 0-50C4-70 24-91 56-92C116-94 150-12 0 92Z', m)}${trong}</g>`)
  /** Nhảy một cái: khuỵu lấy đà trước giây t0, bay cao (đơn vị của mực) trong bay giây, chạm đất thì lún rồi nảy. */
  const bat = (p, ta, t0, cao, bay = 0.45, da = 0.2) => {
    p.q += 0.17 * xung(ta, t0 - da, t0 + 0.03) + 0.17 * rung(ta, t0 + bay, 17, 6.5); const u = (ta - t0) / bay
    if (u > 0 && u < 1) { p.dy -= 4 * cao * u * (1 - u); p.q -= 0.1 * Math.abs(1 - 2 * u); p.bong = S(u * PI) }
    return kep(u)
  }
  /** Gói cả cảnh lại để rung hoặc phóng khung. Gọi cuối dung(). Trả về (dx, dy, k, x, y): lệch dx, dy rồi phóng k lần quanh điểm (x, y). */
  const mayQuay = (x) => { const L = [x.sau, Object.values(x.vai)[0].m.g.parentNode, x.truoc].map((c) => { const g = el(null, 'g'); g.append(...c.children); c.append(g); return g }); return (dx = 0, dy = 0, k = 1, X = 512, Y = 512) => { const t = Math.abs(dx) + Math.abs(dy) < 0.1 && k === 1 ? '' : `translate(${f(X * (1 - k) + dx)} ${f(Y * (1 - k) + dy)}) scale(${k.toFixed(4)})`; for (const g of L) g.setAttribute('transform', t) } }
  /** Nền đất: từ độ cao y trở xuống, mép lượn mềm. */
  const dat = (y, m, l = 8) => mien(`M-60 ${y}C200 ${y - l} 380 ${y + l} 560 ${y}C740 ${y - l} 900 ${y + l} 1090 ${y - 2}V1090H-60Z`, m)
  /** Bông hoa mọc từ (X, Y), thân cao h, cánh r, k: mọc tới đâu, lac: nghiêng (độ). mat: 1 là có mắt cười, 2 là mắt chấm. */
  const hoaMoc = (X, Y, h, r, k, mau, lac = 0, mat = 0, nhuy = M.nghe) => {
    if (k <= 0.02) return ''; const t = kep(k / 0.55, 0, 1), n = nay((k - 0.42) / 0.58), H = h * (nay(t)), c = h * 0.12
    return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(lac)})">${vach(`M0 0Q${f(c)} ${f(-H * 0.5)} 0 ${f(-H)}`, CO_DAM, r * 0.2)}${mien(`M2 ${f(-H * 0.24)}C${f(r * 0.3)} ${f(-H * 0.24 - r * 0.62)} ${f(r)} ${f(-H * 0.24 - r * 0.72)} ${f(r * 1.12)} ${f(-H * 0.24 - r * 0.62)}C${f(r)} ${f(-H * 0.24 - r * 0.1)} ${f(r * 0.4)} ${f(-H * 0.24 + r * 0.08)} 2 ${f(-H * 0.24)}Z`, CO_DAM)}${h > 200 ? mien(`M4 ${f(-H * 0.4)}C${f(-r * 0.3)} ${f(-H * 0.4 - r * 0.6)} ${f(-r * 0.9)} ${f(-H * 0.4 - r * 0.62)} ${f(-r)} ${f(-H * 0.4 - r * 0.5)}C${f(-r * 0.9)} ${f(-H * 0.4 - r * 0.06)} ${f(-r * 0.3)} ${f(-H * 0.4 + r * 0.08)} 4 ${f(-H * 0.4)}Z`, CO_DAM) : ''}${n > 0.02 ? `<g transform="translate(0 ${f(-H)}) scale(${(n * r / 60).toFixed(3)})">${[0, 1, 2, 3, 4, 5].map((i) => `<g transform="rotate(${i * 60 + 12})">${E(0, -37, 21, 26, mau)}</g>`).join('')}${cham(0, 0, 27, nhuy)}${mat === 1 ? vach('M-15 1Q-9-9-3 1M3 1Q9-9 15 1', M.muc, 4) : mat === 2 ? cham(-9, -1, 4, M.muc) + cham(9, -1, 4, M.muc) : ''}</g>` : ''}</g>`
  }

  /* ================= 喜: bông hoa mọc lên, mặt bừng sáng, nhảy tới đâu hoa nở tới đó ================= */
  const XH = 470, CU = [[2.05, 26, 0.42], [2.72, 30, 0.44], [3.5, 46, 0.78], [4.62, 28, 0.44]], CHAM = CU.map(([a, , b]) => a + b)
  const VUON = [[128, 950, 170, 46, CHAM[0], M.hongNhat], [905, 966, 120, 40, CHAM[0] + 0.05, M.trang], [230, 978, 96, 38, CHAM[1], M.trang], [676, 980, 88, 36, CHAM[1] + 0.05, '#e9a24a'], [70, 984, 84, 34, CHAM[2], '#8fb6dc'], [332, 990, 60, 32, CHAM[2] + 0.06, '#e9a24a'], [820, 990, 66, 32, CHAM[2] + 0.1, M.hongNhat], [938, 930, 190, 42, CHAM[3], '#8fb6dc'], [208, 916, 236, 46, CHAM[3] + 0.06, '#e9a24a']]
  Object.assign(CANH, {
    喜: {
      lon: 5.5, dat: 918, D: 8.6, vai: { muc: { ai: 'mucngam', x: XH, them: ['mieng -37:1.35 1.22 cuoi 1.5 cuoito 5.35 hau 5.75 cuoito 8.1 0', 'maHong 1.5 8.3'] } },
      dien: ['0.72 muc nhin hoaP', '0.98 muc mat tron 0.38', '1.36 muc mat long 0.3', '1.66 muc mat vui 3.62', '5.28 muc mat tron 0.5', '5.3 muc nhin len', '5.8 muc nhin ta', '5.8 muc mat vui 2.35'],
      sua(the, ta) {
        const p = the.muc; p.q -= 0.05 * khoang(ta, 1.25, 1.85, 0.25) // hít một hơi, rướn lên khi mặt bừng sáng
        CU.forEach(([a, c, b], i) => { const u = bat(p, ta, a, c, b); if (i === 2 && u > 0) p.xoay = 360 * muot(kep((u - 0.06) / 0.88)) })
        const n = CU.reduce((s, [a, , b]) => s + khoang(ta, a - 0.02, a + b + 0.08, 0.12), 0), om = khoang(ta, 5.95, 8.05, 0.35), vui = khoang(ta, 1.45, 5.3, 0.3)
        p.rot += 5 * S(ta * 5.2) * om + 3 * S((ta - 2) * 4.7) * vui * (1 - n)
        for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * 49, -52], k: 1, dai: 50 }, vui); p.tay[t] = phaTay(p.tay[t], { c: [s * 50, -98 - 4 * S(ta * 20 + s)], k: 0.9, dai: 60 }, kep(n)); p.tay[t] = phaTay(p.tay[t], { c: [s * 25, -40], k: 1.5, dai: 60, tr: 1 }, om) }
        p.dx += (512 - XH) / 5 * len(ta, 3.4, 0.9) * (1 - 0)
      },
      dung(x) {
        const g = el(x.sau, 'g'), h = el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          const v = vaoRa(hien), b = nay((ta - 1.42) / 0.5) * v, X = m.x + the.muc.dx * m.s, lac = S(ta * 5.2) * 4 * len(ta, 1.6, 0.5)
          let s = b > 0.02 ? cham(f(X), 560, f(405 * b + 9 * S(ta * 5.2)), '#f3e2ab') : ''
          if (b > 0.5) s += `<g transform="translate(${f(X)} 560) rotate(${f(ta * 10)})">${Array.from({ length: 16 }, (_, i) => { const a = (i * PI) / 8, u = nay((ta - 1.6 - (i % 2) * 0.08) / 0.45) * v, r1 = 432, r2 = 432 + (i % 2 ? 26 : 48) * u; return u > 0.02 ? `M${f(C(a) * r1)} ${f(S(a) * r1)}L${f(C(a) * r2)} ${f(S(a) * r2)}` : '' }).join('') && vach(Array.from({ length: 16 }, (_, i) => { const a = (i * PI) / 8, u = nay((ta - 1.6 - (i % 2) * 0.08) / 0.45) * v, r1 = 430, r2 = 430 + (i % 2 ? 24 : 46) * u; return `M${f(C(a) * r1)} ${f(S(a) * r1)}L${f(C(a) * r2)} ${f(S(a) * r2)}` }).join(''), '#f0cf6e', 15)}</g>`
          s += `<g transform="translate(0 ${f(190 * (1 - v))})">${dat(872, CO, 12)}</g>`
          // Bông hoa đầu tiên có mắt, nhún theo nhịp nhảy của mực.
          const nh = CU.reduce((q, [a, , c]) => q + 0.1 * rung(ta, a + c, 17, 6), 0), k0 = kep((ta - 0.5) / 0.62) * v
          s += `<g transform="translate(812 912) scale(${f((1 + nh) * 100) / 100} ${f((1 - nh) * 100) / 100})">${hoaMoc(0, 0, 330, 74, k0, M.trang, lac + 5 * xung(ta, 1.1, 1.7), ta > 1.35 && ta < 8 ? 1 : 2)}</g>`
          if (ta > 0.5 && ta < 1.1) s += DO_CANH.bui(812, 915, (ta - 0.5) / 0.6, 0.9, 0, '#9a7a4f')
          g.innerHTML = s + VUON.filter((q) => q[1] < 940).map(([X1, Y, c, r, t, mau], i) => hoaMoc(X1, Y, c, r, kep((ta - t) / 0.5) * v, mau, S(ta * 3 + i) * 3)).join('')
          let o = VUON.filter((q) => q[1] >= 940).map(([X1, Y, c, r, t, mau], i) => hoaMoc(X1, Y, c, r, kep((ta - t) / 0.5) * v, mau, S(ta * 3 + i * 1.7) * 3)).join('')
          // Câu chốt: một bông mọc ngay trên đầu.
          const kd = kep((ta - CHAM[3] - 0.12) / 0.45) * kep((8.35 - ta) / 0.2); if (kd > 0) { const [a, b1] = m.raSan(the.muc, [0, -120]); o += `<g transform="translate(${f(a)} ${f(b1)}) rotate(${f(the.muc.rot)}) scale(${f(kep((8.35 - ta) / 0.2) * 100) / 100})">${hoaMoc(0, 0, 58, 44, kep((ta - CHAM[3] - 0.12) / 0.45), M.hongNhat, S(ta * 5.2 - 0.6) * 9)}</g>` }
          h.innerHTML = o
        }
      },
    },
  })
  NHIN.hoaP ??= [1, -0.05]

  /* ================= 爱: chạy lại ôm nhau, trái tim lớn dần theo nhịp đập ================= */
  const OM = 1.28, NHIP = Array.from({ length: 7 }, (_, i) => 1.5 + i * 0.82), dap = (t) => NHIP.reduce((s, a) => s + xung(t, a, a + 0.2) + 0.7 * xung(t, a + 0.24, a + 0.46), 0)
  Object.assign(CANH, {
    爱: {
      lon: 4.65, dat: 936, D: 8.4, vai: { a: { ai: 'mucngam', x: 236, them: ['maHong 1.4 8.6'] }, b: { ai: 'mucngam', x: 788, them: ['maHong 1.4 8.6'] } },
      dien: ['0.5 a nhin b', '0.5 b nhin a', '0.62 a mat long 0.6', '0.62 b mat long 0.6', '1.26 a mat vui 7.2', '1.26 b mat vui 7.2'],
      sua(the, ta, vai) {
        const { a, b } = the, k = kep((ta - 0.78) / 0.5), di = 143 * k * k * (2 - k), hom = len(ta, OM - 0.08, 0.22), d = dap(ta)
        for (const [p, h, m] of [[a, 1, vai.a.m], [b, -1, vai.b.m]]) {
          const chay = k > 0 && k < 1 ? kep(k / 0.15) : 0; if (chay) DO_CANH.diBo(p, (h * di) / m.s, chay, 40); else p.dx += (h * di) / m.s
          p.rot += h * (9 * chay + 5.5 * hom) + 2.6 * S(ta * 3.83 - 0.6) * hom; p.nhinRot *= 1 - hom; p.gx = h * (0.3 * hom + (1 - hom) * Math.abs(p.gx)); p.dy -= 13 * xung(ta, OM - 0.02, OM + 0.34)
          p.q += -0.06 * xung(ta, 0.6, 0.8) - 0.09 * xung(ta, OM, OM + 0.3) + 0.1 * rung(ta, OM + 0.3, 16, 6) - 0.028 * d * hom
          const vuon = khoang(ta, 0.7, OM + 0.1, 0.2); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * h > 0 ? h * 56 : h * 34, -66], k: 0.6, dai: 56 }, vuon)
        }
        if (hom > 0) { a.tay.P = phaTay(a.tay.P, { c: vai.a.m.vaoRieng(a, vai.b.m.raSan(b, [34, -36])), k: 0.4, nghi: false }, hom); b.tay.T = phaTay(b.tay.T, { c: vai.b.m.vaoRieng(b, vai.a.m.raSan(a, [-14, -34])), k: 0.55, tr: 1, nghi: false }, hom) }
      },
      dung(x) {
        const g = el(x.truoc, 'g'), n = el(x.sau, 'g'), nb = el(x.truoc, 'g'), D = this.D // cái nơ vẽ riêng để còn nguyên tới lúc mực chảy về chữ
        return (ta, the, { hien }) => {
          const ra = nay((ta - 1.36) / 0.3) * kep((8.4 - ta) / 0.14), i = NHIP.filter((a) => ta >= a).length, to = NHIP.reduce((s, a) => s + nay((ta - a) / 0.22), 0), R = (84 + 11.5 * to) * (1 + 0.13 * dap(ta)) * ra, Y = tron(402, 236, muot((ta - 1.3) / 0.6)) + 5 * S(ta * 2)
          const cuoi = ta > 5.1; let s = ''
          // Từ nhịp thứ ba, mỗi nhịp thả ra vài trái tim con.
          NHIP.forEach((a, j) => { if (j < 2) return; for (const [h, l] of [[-1, 0], [1, 0.12], [j % 2 ? -1 : 1, 0.3]]) { const u = (ta - a - l) / 1.7; if (u > 0 && u < 1) s += tim(512 + h * (120 + 250 * (1 - (1 - u) ** 2) + 14 * S(u * 9 + j)), 270 - 30 * h * (j % 3 - 1) - 150 * u + (l ? 110 : 40), (17 + (j % 3) * 5) * kep(u / 0.15) * kep((1 - u) / 0.35), l === 0.3 ? M.hongNhat : '#e0705f', h * 14) } })
          s += tim(512, Y, R, M.son, 2.5 * S(ta * 3.8), mien('M-74-44C-70-66-52-74-40-72C-52-64-62-54-64-38C-68-36-74-38-74-44Z', '#ea8473') + (cuoi ? vach('M-37-8Q-26-24-15-8M15-8Q26-24 37-8', M.trang, 7.5) + vach('M-9 14Q0 23 9 14', M.trang, 6) : cham(-25, -10, 7.5, M.trang) + cham(25, -10, 7.5, M.trang)))
          g.innerHTML = s
          const kn = nay((ta - 0.3) / 0.4) * kep((D - ta) / 0.14); nb.style.display = kn > 0.02 ? '' : 'none'; DO_CANH.theo(nb, x.vai.b.m, the.b, ta, D); nb.innerHTML = `<g transform="translate(1 -115) rotate(${f(-4 - 7 * S(ta * 3.83 - 1.4) * len(ta, 1.5, 0.4))}) scale(${f(kn * 100) / 100})">${no(1.12, M.hongNhat, M.trang, vienGiay(4))}</g>`
          // Vòng sóng lan ra theo mỗi nhịp.
          n.innerHTML = NHIP.map((a) => { const u = (ta - a) / 0.8; return u > 0 && u < 1 ? `<circle cx="512" cy="${f(Y)}" r="${f(R + 30 + 150 * u)}" fill="none" stroke="#efc4b0" stroke-width="${f(20 * (1 - u))}"/>` : '' }).join('')
        }
      },
    },
  })

  /* ================= 恋: ghế dài đêm trăng, nhích lại, chạm tay, đỏ mặt ================= */
  const LG = 4.35, YG = 918, YN = YG - 17 * LG, NHICH_A = [1.1, 3.3, 4.25], NHICH_B = [1.85, 3.75, 4.32], CHAMTAY = 5.55
  NHAN_VAT.ghetinh = { ...NHAN_VAT.ghedai, ten: 'Ghế dài dưới trăng', mon: (k) => NHAN_VAT.ghedai.mon(k).slice(0, 1).map((q) => ({ ...q, ve: q.ve.replaceAll('var(--giay)', DEM) })) }
  const SAO_DEM = [[88, 120, 11], [212, 236, 8], [300, 88, 9], [716, 104, 10], [842, 226, 8], [946, 116, 11], [640, 292, 6], [372, 292, 7], [120, 384, 7], [918, 372, 8]]
  Object.assign(CANH, {
    恋: {
      lon: LG, dat: YG, D: 10.2, vai: { trang: { ai: 'mattrang', x: 512, y: 318, lon: 0.56 }, ghe: { ai: 'ghetinh', x: 512 }, a: { ai: 'mucngam', x: 214, y: YN, lon: 0.98, them: ['maHong 5.7 9.8', 'mieng -37:1.1 1.35 hau 1.8 0 7.2 cuoi 9.5 0'] }, b: { ai: 'mucngam', x: 810, y: YN, lon: 0.98, them: ['notoc hongNhat -115', 'maHong 5.8 9.8', 'mieng -37:1.1 2.05 hau 2.45 0 7.3 cuoi 9.5 0'] } },
      dien: [
        '0.7 a nhin b', '1.32 a nhin trentrai', '0.9 b nhin trenphai', '1.5 b nhin a', '2.05 b nhin trenphai', '2.6 a nhin b', '2.6 b nhin a', '2.95 a giatminh', '2.95 b giatminh', '2.98 a nhin trai', '2.98 b nhin phai', '1 trang nhin a', '1.9 trang nhin b', '2.7 trang nhin xuong',
        '4 a nhin tayP', '4.3 b nhin tayT', '5.57 a giatminh', '5.57 b giatminh', '5.8 a nhin trai', '5.85 b nhin phai', '6.3 trang nhin ta', '6.5 trang mat nhayP 0.75', '6.7 a nhin b', '6.8 b nhin a', '7.2 a mat vui 2.4', '7.25 b mat vui 2.4', '7.7 trang mat vui 1.9',
      ],
      sua(the, ta, vai) {
        const { a, b, trang: tr } = the, D = this.D; nin(vai.ghe.m, the.ghe, ta, D); tr.dat = 0; tr.nhinRot *= 0.4;
        for (const [p, h, N, m, t] of [[a, 1, NHICH_A, vai.a.m, 'P'], [b, -1, NHICH_B, vai.b.m, 'T']]) {
          const ngai = len(ta, 5.6, 0.2); p.gx = tron(p.gx, kep(p.gx, -0.3, 0.3), ngai); p.gy = tron(p.gy, 0.7, khoang(ta, 5.85, 6.75, 0.2)); p.dat = 0; let q = 0; for (const u of N) { q += muot((ta - u) / 0.28); p.dy -= 5 * xung(ta, u, u + 0.28); p.q += 0.07 * xung(ta, u - 0.16, u + 0.04) + 0.08 * rung(ta, u + 0.26, 18, 7); p.rot += h * 5 * xung(ta, u, u + 0.34) }
          const tua = len(ta, 6.95, 0.5); p.dx += (h * (40 * q + 59 * tua)) / m.s; p.rot += h * (5.5 * tua * (1 - len(ta, 9.5, 0.4)) - 6 * khoang(ta, 5.62, 6.6, 0.25)) + 1.6 * S(ta * 2.4) * tua
          const c0 = p.chan, kd = muot((ta - 0.4) / 0.4) * muot((D - ta) / 0.3); p.chan = (i, c) => { const [X, Y] = c0 ? c0(i, c) : c; return [X + 2.6 * S(ta * 3 + i * 0.9 + h) * kd, Y - 1.5 * kd] }
          // Bàn tay bò trên mặt ghế bằng hai ngón, từng nấc một, chạm nhau ở giữa.
          const bo = khoang(ta, 4.55, 9.6, 0.35), u = kep((ta - 4.75) / (CHAMTAY - 4.75)), nac = (Math.floor(u * 4) + muot(((u * 4) % 1) / 0.6)) / 4, gi = 1 - 0.9 * xung(ta, 5.58, 6.15), toi = tron(58, 5, kep(nac * (ta < CHAMTAY ? 1 : gi === 1 ? 1 : 1)))
          const rut = 46 * xung(ta, CHAMTAY + 0.04, 6.35) * (h > 0 ? 1 : 0.8); tayToi(vai, the, h > 0 ? 'a' : 'b', t, [512 - h * (toi + rut), YG - 41 * LG - (u < 1 ? 12 * Math.abs(S(u * 4 * PI)) : 0) - 26 * xung(ta, CHAMTAY + 0.04, 6.35)], bo, { k: -0.25, dai: 30, tr: 1 })
        }
      },
      dung(x) {
        for (const k in x.vai) { const m = x.vai[k].m; if (k === 'ghe' || k === 'trang') m.gVien.style.display = 'none'; else m.g.style.setProperty('--giay', '#6480a0'); m.bong.style.display = 'none' }
        const g = el(x.sau, 'g'), h = el(x.truoc, 'g'); x.vai.ghe.m.gMat.style.display = 'none'; const may = mayQuay(x)
        return (ta, the, { hien }) => {
          const v = vaoRa(hien); g.setAttribute('opacity', f(v * 100) / 100); const q = 1 + 0.02 * S(ta * 1.5)
          g.innerHTML = hop(-60, -60, 1084, 1084, 0, DEM) + cham(512, 196, f(178 * q), '#6480a0') + cham(512, 196, f(240 * q), '#6480a0', 'opacity=".45"') + SAO_DEM.map(([X, Y, r], i) => sao(X, Y, r * (0.8 + 0.3 * S(ta * 2.2 + i * 1.9)), '#f8edd6')).join('') + dat(YG - 46, '#5a7a72', 10) + E(512, YG + 4, 440, 17, '#4b6962')
          let s = ''; const c = (ta - CHAMTAY) / 0.5, YT = YG - 44 * LG
          if (c > 0 && c < 1) s += vach(Array.from({ length: 7 }, (_, i) => { const a = PI + (i * PI) / 6, r1 = 26 + 40 * c, r2 = r1 + 30 * (1 - c); return `M${f(512 + C(a) * r1)} ${f(YT + S(a) * r1)}L${f(512 + C(a) * r2)} ${f(YT + S(a) * r2)}` }).join(''), '#f7d47c', 8)
          for (let i = 0; i < 3; i++) { const u = (ta - 7.2 - i * 0.75) / 1.9; if (u > 0 && u < 1) s += tim([352, 764, 306][i] + 16 * S(u * 8 + i), 410 - 200 * u, (24 + i * 4) * nay(u / 0.18) * kep((1 - u) / 0.3), '#e0503f', 10 * S(u * 7)) }
          h.setAttribute('opacity', f(v * 100) / 100); h.innerHTML = s; const z = khoang(ta, 4.35, 6.55, 0.75); may(0, 0, 1 + 0.42 * z, 512, 800) // ghé máy quay lại gần hai bàn tay, rồi lùi ra cho thấy mặt trăng
        }
      },
    },
  })
  NHIN.trentrai ??= [-0.8, -0.75]; NHIN.trenphai ??= [0.8, -0.75]; NHIN.tayP = [0.8, 0.6]; NHIN.tayT = [-0.8, 0.6]

  /* ================= 恐: cái bóng khổng lồ trùm lên, hoá ra là bóng mèo con ================= */
  const BONG = can([[0, -735, 20], [70, -748, 14], [140, -915, 5], [196, -742, 14], [216, -630, 40], [150, -535, 26], [250, -520, 40], [352, -590, 40], [372, -742, 18], [352, -842, 4], [404, -778, 7], [410, -888, 4], [448, -782, 7], [478, -868, 4], [494, -740, 20], [492, -590, 50], [446, -420, 60], [392, -260, 60], [430, 60, 0]])
  const MO_DEN = 6.05
  Object.assign(CANH, {
    恐: {
      lon: 4.75, dat: 915, D: 9.8, vai: { muc: { ai: 'mucngam', x: 512, them: ['mieng -36:1.35 1.75 ha 2.5 hato 7.05 luon 7.7 hau 8.35 cuoi 9.35 0'] }, meo: { ai: 'conmeo', x: 776, y: 952, lon: 0.44, rieng: 1 } },
      dien: ['0.85 muc nhin trai', '1.18 muc nhin phai', '1.5 muc nhin len', '1.5 muc mat hoang 6.17', '6.35 muc nhin meo', '7.7 muc mat lo 0.75', '8.45 muc mat vui 0.95', '6.1 meo nhin muc', '6.75 meo nghengdau 16 0.8', '7.6 meo mat vui 1.6', '7.7 meo nhay 2 12'],
      sua(the, ta, vai) {
        const p = the.muc; trung(p); const q = the.meo, so = khoang(ta, 1.6, 7.1, 0.25), ngoi = len(ta, 7.2, 0.28) * (1 - len(ta, 9.2, 0.4)), m = vai.muc.m
        // Chết trân: người rướn cứng, chân tay thẳng đuơ, chỉ còn run rất khẽ.
        p.q -= 0.06 * so; p.nhinRot *= 1 - so; p.dx += 0.9 * S(ta * 47) * so * (0.6 + 0.4 * S(ta * 3)); p.dy -= 7 * xung(ta, 1.58, 1.86)
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 47, -15], k: 0.05, dai: 34, nghi: false }, so)
        // Đèn sáng: chân nhũn ra, ngồi phịch.
        p.q += 0.19 * ngoi + 0.1 * rung(ta, 7.42, 18, 6) - 0.05 * khoang(ta, 7.75, 8.3, 0.2); m.x = 512 - 118 * len(ta, 7.05, 0.45) * (1 - 0); p.rot += -8 * xung(ta, 7.05, 7.5) - 3 * ngoi
        p.chan = (i, [a, b]) => [a * (1 + 0.62 * ngoi - 0.16 * so), b - 2 * ngoi * (i % 2)]; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 50, -5], k: 0.9 }, ngoi)
        const di = len(ta, 6.7, 0.75); q.hien = ta > 4.85 ? Math.min(1, nay((this.D - 0.42 - ta) / 0.32)) : 0; if (di > 0 && di < 1) DO_CANH.diBo(q, 0, 0); q.dx -= (128 * di) / vai.meo.m.s; q.dy -= 5 * Math.abs(S(di * 3 * PI)); if (ta > 8.4) q.rot -= 7 * khoang(ta, 8.4, 9.3, 0.25)
      },
      dung(x) {
        const g = el(x.sau, 'g'), toi = el(x.truoc, 'g'), m = x.vai.muc.m, nh = DO_CANH.nhuom(x, 'muc', '#bfbab0'), dMeo = x.vai.meo.m.D, may = mayQuay(x)
        return (ta, the, { hien }) => {
          const v = vaoRa(hien), k = muot((ta - 0.75) / 1.6), k2 = muot((ta - 2.7) / 3), u0 = 1 - muot((ta - MO_DEN) / 0.35), nenToi = 0.62 * len(ta, 0.85, 1.5) * u0, dam = 0.985 * len(ta, 3.5, 1.25) * u0
          let s = hop(-60, 862, 1084, 1090, 0, SAN)
          if (nenToi > 0.01) s += hop(-60, -60, 1084, 1090, 0, '#3f3947', `opacity="${f(nenToi * 100) / 100}"`)
          if (ta < MO_DEN - 0.1 && k > 0) s += `<g transform="translate(${f(512 + 5 * S(ta * 1.7))} ${f(1010 + 700 * (1 - k))}) scale(${f((0.86 + 0.14 * k + 0.12 * k2) * 1000) / 1000} ${f((0.8 + 0.2 * k + 0.1 * k2) * 1000) / 1000}) rotate(${f(1.6 * S(ta * 2.1))} 0 -300)">${mien(BONG, '#241f2a')}</g>`
          const den = ta > 4.85 ? 1 : 0; if (den) {
            const di = the.meo.dx * x.vai.meo.m.s, lon = tron(7.3, 3.1, len(ta, 6.62, 0.85)), Xm = 776 + di
            s += mien('M866 700L-60 230V1090H560L866 768Z', '#f3e2ab', 'opacity=".6"') + `<g transform="translate(${f(Xm - 34 * lon + 4)} 900) scale(${f(lon * 100) / 100})">${mien(dMeo, '#8b8078', 'opacity=".9"')}</g>`
            s += E(934, 952, 62, 10, 'var(--bong)') + vach('M940 940V800L914 744', '#6f7a7c', 13) + E(940, 944, 48, 13, '#59666a') + mien(goc([[858, 690, 14], [936, 700, 14], [950, 780, 14], [862, 776, 20]]), M.nghe) + E(858, 733, 12, 40, '#fff6d8')
          }
          g.innerHTML = `<g opacity="${f(v * 100) / 100}">${s}</g>`
          nh(ta < 7 ? len(ta, 1.75, 0.6) : 1, ta < 7 ? 1 : 1 - muot((ta - 7.2) / 0.65)) // tái từ từ, hoàn hồn thì màu rút xuống
          let o = dam > 0.01 ? hop(-60, -60, 1084, 1084, 0, '#17141d', `opacity="${f(dam * v * 100) / 100}"`) : ''
          // Trong bóng tối chỉ còn hai con mắt.
          if (dam > 0.4) { const nham = 1 - 0.95 * (xung(ta, 4.72, 4.9) + xung(ta, 5.0, 5.18)), a = kep((dam - 0.4) / 0.25); for (const z of [-1, 1]) { const [X, Y] = m.raSan(the.muc, [z * 13 + 0.3 + the.muc.gx * 6.8, -53 + the.muc.gy * 6.4]), r = 5.4 * 1.6 * m.s; o += `<g opacity="${f(a * 100) / 100}" transform="translate(${f(X)} ${f(Y)}) scale(1 ${f(nham * 100) / 100})">${cham(0, 0, f(r), M.trang)}${cham(0, 0, f(r * 0.25), M.muc)}</g>` } }
          toi.innerHTML = o
          may(3 * S(ta * 31) * khoang(ta, 1.7, 3.2, 0.4), 0)
        }
      },
    },
  })

  /* ================= 惊: hộp quà, chú hề lò xo, bắn lên khỏi mặt đất ================= */
  const BUNG = 1.95, XQ = 746, YQ = 912, SQ = 2.55, hopMo = goc([[-57, -71, 3], [57, -71, 3], [56, 0, 6], [-56, 0, 6]]), napHe = () => hop(-64, -13, 64, 12.5, 5, '#a865a0') + mien('M-10-13H10V12.500H-10Z', M.nghe) + vach('M-60 12.500H60', '#6b3660', 3)
  const DONGLAI = 8.35
  NHAN_VAT.hophe = { ...NHAN_VAT.hopqua, ten: 'Hộp chú hề', mau: { mau: M.tia }, mon: () => [
    { lop: 'than', thu: 0, goc: [0, -35], ve: mien('M-10-70H10V-0.500H-10Z', M.nghe) + cham(-34, -14, 5, '#a865a0') + cham(34, -56, 5, '#a865a0') + cham(-38, -56, 5, '#a865a0') + cham(36, -13, 5, '#a865a0') },
    { lop: 'than', thu: 1, goc: [0, -83], ve: `<g transform="translate(0 -83.500)">${napHe()}</g>`, sang: (t) => (t < BUNG || t > DONGLAI ? 1 : 0) },
    { lop: 'than', thu: 2, goc: [0, -97], ve: `<g transform="translate(0 -111)">${no(1.75, M.nghe, '#c98a22')}</g>`, sang: (t) => (t < BUNG || t > DONGLAI ? 1 : 0) },
  ] }
  /** Chú hề lò xo: chân lò xo ở (x0, y0), đầu ở (x1, y1), r: nửa bề ngang mặt. */
  const heLoXo = (x0, y0, x1, y1, r, g, t, cuoi, bop = 0) => {
    const n = 7, P = []; for (let i = 0; i <= n * 2; i++) { const u = i / (n * 2), s = i % 2 ? 1 : -1; P.push([tron(x0, x1, u * u * (3 - 2 * u) * 0.7 + u * 0.3) + s * 46 * (i && i < n * 2 ? 1 : 0), tron(y0, y1, u)]) }
    let d = `M${P[0].map(f).join(' ')}`; for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], dy = (b[1] - a[1]) * 0.5; d += `C${f(a[0] + (i % 2 ? 1 : -1) * 6)} ${f(a[1] + dy * 0.1)} ${f(b[0])} ${f(b[1] - dy)} ${f(b[0])} ${f(b[1])}` }
    const k = r / 60
    return vach(d, '#7f8d92', 15) + vach(d, '#b4bfc1', 7) + `<g transform="translate(${f(x1)} ${f(y1)}) rotate(${f(g)}) scale(${f(k * 100) / 100})">` + [-52, -26, 0, 26, 52].map((X, i) => cham(X, 62 - Math.abs(X) * 0.1, 19, i % 2 ? M.trang : M.lam)).join('')
      + doi(() => cham(56, -10, 25, '#e08a3c') + cham(68, 12, 20, '#e08a3c') + cham(50, -32, 20, '#e08a3c')) + cham(0, 0, 60, '#fbeedd') + mien('M-40-42L4-128L42-40Q0-62-40-42Z', M.lam) + vach('M-40-42Q0-62 42-40', M.trang, 9) + cham(4, -128, 13, M.trang) + E(-31, 14, 11, 8, '#f0b3a2') + E(31, 14, 11, 8, '#f0b3a2')
      + (cuoi ? vach('M-29-8Q-21-20-13-8M13-8Q21-20 29-8', M.muc, 5.5) : cham(-21, -10, 6.5, M.muc) + cham(21, -10, 6.5, M.muc)) + mien('M-28 22Q0 32 28 22Q22 48 0 48Q-22 48-28 22Z', '#8c2a22') + mien('M-24 24Q0 33 24 24L22 30Q0 38-22 30Z', M.trang) + `<g transform="translate(0 6) scale(${f((1 + 0.35 * bop) * 100) / 100} ${f((1 - 0.4 * bop) * 100) / 100})">${cham(0, 0, 14, M.son)}${cham(-4, -5, 4, '#ee8f80')}</g></g>`
  }
  const BOP = 6.6
  /** Mặt chú hề đang ở đâu, nghiêng bao nhiêu, mũi bẹp tới đâu. */
  const choHe = (ta) => { const miHop = YQ - 72 * SQ; const t = ta - BUNG, thu = muot((ta - DONGLAI + 0.6) / 0.32), len1 = (1 - Math.exp(-t * 9) * C(t * 13)) * (1 - thu), lac = S(t * 6.5) * Math.exp(-t * 0.55) + 0.12 * S(t * 3), bop = khoang(ta, BOP - 0.02, BOP + 0.16, 0.08), nay2 = rung(ta, BOP + 0.14, 15, 3); const X = XQ - 46 * khoang(ta, 6, BOP + 0.3, 0.35) + 62 * lac + 40 * nay2, Y = tron(miHop + 60, 396, len1) + 16 * Math.abs(S(t * 6.5)) * Math.exp(-t * 0.4) - 60 * nay2; return { X, Y, g: 12 * lac + 14 * nay2, bop } }
  Object.assign(CANH, {
    惊: {
      lon: 4.9, dat: YQ, D: 9.2, vai: { muc: { ai: 'mucngam', x: 292, them: ['mieng -36:1.4 1.95 hato 3.7 luon 4.9 hau 5.5 cuoi 6.68 ha 7.3 cuoito 8.6 0', 'mohoi 2.05 3.6 ban'] }, hop: { ai: 'hophe', x: XQ, lon: SQ / 4.9 } },
      dien: ['0.5 muc nhin hopQ', '0.95 hop nhin muc', '1.3 hop mat vui 0.6', '1.95 muc mat hoang 2.6', '1.95 hop mat tron 0.6', '2.7 hop nhin muc', '3 hop mat vui 1.4', '4.55 muc mat tron 0.35', '4.9 muc mat lo 0.55', '4.6 muc nhin len', '5.45 muc nhin mui', '5.6 muc mat vui 0.7', '6.62 muc mat hoang 0.6', '7.3 muc mat vui 1.3', '7.3 hop mat vui 1.1', '8.6 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc; trung(p); const h = the.hop, u = kep((ta - BUNG) / 1.1), D = this.D; h.nhinRot *= 0.3; nin(vai.hop.m, h, ta, D)
        // Hai nhịp yên tĩnh: rón rén cúi lại gần, ngó xuống nắp hộp.
        const ngo = len(ta, 0.62, 0.45) * (1 - len(ta, BUNG, 0.05)); p.rot += 9 * ngo + 3 * xung(ta, 1.35, 1.7); p.dx += 9 * ngo; p.gy = tron(p.gy, 0.75, ngo); p.gx = tron(p.gx, 0.85, ngo)
        p.tay.P = phaTay(p.tay.P, { c: [54, -52], k: 0.9 }, len(ta, 1.1, 0.35) * (1 - len(ta, BUNG, 0.05)))
        h.rot += S(ta * 40) * 1.7 * khoang(ta, 1.62, BUNG, 0.12); h.q += 0.16 * khoang(ta, 1.72, BUNG + 0.04, 0.12) - 0.12 * xung(ta, BUNG, BUNG + 0.25) + 0.07 * rung(ta, BUNG + 0.25, 20, 6)
        // Bùng: vọt lên rất nhanh, lơ lửng giữa trời, đạp chân loạn xạ, rồi mới rơi bịch xuống.
        if (u > 0 && u < 1) { const c = u < 0.16 ? nay(u / 0.16) : u < 0.68 ? 1 - 0.1 * ((u - 0.16) / 0.52) : 0.9 * (1 - ((u - 0.68) / 0.32) ** 2); p.dy -= 39 * c; p.bong = 1; p.dat = 1 - 0.55 * c; p.rot += -8 * c + 3 * S(ta * 30) * c; p.q -= 0.17 * xung(u, 0, 0.3) + 0.05 * c; p.dx += 14 * c
          p.chan = (i, [a, b]) => [a * 1.65 * c + a * (1 - c) + 5 * S(ta * 34 + i * 2.1) * c, b - (8 + 6 * S(ta * 34 + i * 1.7)) * c] ; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 46, -94 + 5 * S(ta * 36 + s)], k: 0.35, dai: 62 }, kep(u / 0.08)) }
        const sau = ta - BUNG - 1.1, ngoi = len(ta, BUNG + 1.08, 0.08) * (1 - len(ta, 5.25, 0.4)); if (sau > 0) { p.q += 0.2 * rung(ta, BUNG + 1.1, 15, 5) + 0.09 * ngoi; p.rot += -7 * ngoi; p.dx += 3 * ngoi; p.dx += 0.8 * S(ta * 47) * khoang(ta, 3.1, 4.6, 0.3); p.q -= 0.06 * khoang(ta, 4.9, 5.35, 0.2) }
        if (ngoi > 0 && u >= 1) p.chan = (i, [a, b]) => [a * (1 + 0.5 * ngoi) + 6 * ngoi, b]
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 45, -6], k: 0.9 }, ngoi * (sau > 0 ? 1 : 0))
        // Hoàn hồn, thò một ngón bóp mũi chú hề: lại giật mình lần nữa.
        const cham1 = khoang(ta, 5.95, BOP + 0.26, 0.18); p.rot += 6 * cham1; p.dx += 14 * cham1; const he = choHe(ta), v1 = muot((ta - 6.15) / 0.4), ngon = [tron(540, he.X - 13, v1), tron(500, he.Y + 9, v1)]; if (cham1 > 0) tayToi(vai, the, 'muc', 'P', ngon, cham1, { k: 0.4, chi: 1 }); const u2 = bat(p, ta, BOP + 0.16, 17, 0.34, 0.02); if (u2 > 0 && u2 < 1) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = { c: [s * 50, -84], k: 0.6, dai: 56 }
      },
      dung(x) {
        const n = el(x.sau, 'g'), g = el(x.truoc, 'g'), h = x.vai.hop.m, m = x.vai.muc.m, may = mayQuay(x), miHop = YQ - 72 * SQ, D = this.D
        return (ta, the, { hien }) => {
          const mo = ta > BUNG && ta < DONGLAI, v = vaoRa(hien); const d = mo ? hopMo : h.D; if (h.dD !== d) h.than.setAttribute('d', (h.dD = d))
          let s = `<g opacity="${f(v * 100) / 100}">${hop(-60, 866, 1084, 1090, 0, SAN)}</g>`, o = ''
          const b = (ta - BUNG) / 0.55; if (b > 0 && b < 1) { const R = 430 * (1 - (1 - b) ** 4), q = Array.from({ length: 28 }, (_, i) => { const a = (i * PI) / 14 + 0.1, r = R * (i % 2 ? 0.62 : 1 - 0.12 * (i % 3)); return `${f(XQ - 40 + C(a) * r)} ${f(470 + S(a) * r)}` }); s += `<g opacity="${f(kep((1 - b) / 0.4) * 100) / 100}">${mien('M' + q.join('L') + 'Z', '#f4cf62')}${cham(XQ - 40, 470, f(R * 0.45), M.trang)}</g>` }
          if (mo) {
            s += mien(`M${XQ - 57 * SQ} ${miHop + 4}L${XQ - 47 * SQ} ${miHop - 34}H${XQ + 47 * SQ}L${XQ + 57 * SQ} ${miHop + 4}Z`, '#4d2645')
            const { X, Y, g, bop } = choHe(ta); s += heLoXo(XQ, miHop + 10, X, Y, 82, g, ta, ta > 2.9, bop)
          }
          n.innerHTML = s + DO_CANH.hoaGiay(ta, { x: XQ - 30, y: 560, t0: BUNG, n: 30, dat: 960 })
          // Nắp hộp bay vèo rồi rơi đúng lên đầu mực, đội như cái mũ.
          if (mo) { const w = kep((ta - BUNG) / 1.62), ve = muot((ta - DONGLAI + 0.55) / 0.5), dau = m.raSan(DO_CANH.tho(m, the.muc, ta, D), [0, -110]), A = [XQ, YQ - 84 * SQ], dich = ve > 0 ? [tron(dau[0], XQ, ve), tron(dau[1], A[1], ve) - 200 * S(ve * PI)] : [tron(A[0], dau[0], w), tron(A[1], dau[1], w) - 1250 * w * (1 - w)]; if (w < 1 && dich[1] < 206) dich[1] = 206 - 60 * (1 - Math.exp((dich[1] - 206) / 60))
            const g0 = ve > 0 ? the.muc.rot * (1 - ve) + 360 * ve : 720 * w + (w < 1 ? 0 : the.muc.rot + 6 * rung(ta, BUNG + 1.62, 16, 4)); o += `<g transform="translate(${f(dich[0])} ${f(dich[1])}) rotate(${f(g0)}) scale(${SQ})">${napHe()}</g>` }
          if (ta > BUNG + 1.08) o += DO_CANH.bui(m.x + the.muc.dx * m.s, 925, (ta - BUNG - 1.08) / 0.6, 1.7, 0, '#c3ad80')
          g.innerHTML = o; const r = Math.exp(-(ta - BUNG) * 5) * (ta > BUNG ? 1 : 0); may(22 * r * S(ta * 70), 18 * r * S(ta * 57 + 1) + 14 * rung(ta, BUNG + 1.1, 40, 9), 1 + 0.05 * r, 512, 560)
        }
      },
    },
  })

  /* ================= 乐: tai nghe, nhắm mắt lắc lư theo nhịp, nốt nhạc bay quanh ================= */
  const PH = 0.56, NH = 1.05, nhipT = (t) => (t - NH) / PH, MAU_NOT = [M.son, M.cham, M.ngoc, M.tia, '#d98324']
  /** Nốt nhạc, chân nốt ở (x, y), r: cỡ (1 là cao khoảng 100). doi2: hai nốt nối nhau. mat: có mắt. */
  const not = (x, y, r, g, m, doi2 = 0, mat = '') => (r < 0.02 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(r * 100) / 100})">${doi2 ? vach('M16-6V-86L80-100V-20', m, 9) + mien('M12-88L84-104V-80L12-64Z', m) + `<g transform="rotate(-18)">${E(-2, 0, 21, 16, m)}</g><g transform="translate(64 -14) rotate(-18)">${E(-2, 0, 21, 16, m)}</g>` : vach('M18-6V-92', m, 9) + mien('M14-98C26-78 58-76 48-38C46-58 30-62 16-66Z', m) + `<g transform="rotate(-18)">${E(-2, 0, 23, 18, m)}</g>`}${mat}</g>`)
  Object.assign(DO_THEM, {
    /** Tai nghe chụp to: 'tainghe #màu'. Vòng qua đầu, hai chụp ở hai bên má. */
    tainghe: (k, mau = M.son) => [
      { lop: 'truoc', thu: 0, goc: [0, -70], ve: vach('M-35-62C-47-98-42-131 0-131C42-131 47-98 35-62', '#4a5559', 6.5) + vach('M-22-126.500Q0-135 22-126.500', mau, 8.5) },
      { lop: 'truoc', thu: 0, goc: [0, -58], ve: '', song: (g, t) => { const b = nhipT(t), z = 1 + (b > 0 ? 0.13 * Math.exp(-((b % 1) + 1) % 1 * 5) : 0); g.innerHTML = [-1, 1].map((s) => `<g transform="translate(${s * 34} -57) rotate(${s * 5}) scale(${f(z * 100) / 100})">${hop(-7, -17, 7, 17, 6, '#4a5559')}${hop(s > 0 ? 1 : -13, -15, s > 0 ? 13 : -1, 15, 6, mau)}</g>`).join('') } },
    ],
    /** Nón giấy dự tiệc: 'nontiec #màu'. */
    nontiec: (k, mau = M.nghe) => [{ lop: 'truoc', thu: 1, goc: [0, -112], lac: 0.7, vien: 1, ve: mien('M-20-108L2-158L21-109Q0-100-20-108Z', mau) + vach('M-12-124Q0-117 13-125M-7-137Q1-132 8-137', M.trang, 4) + cham(2, -159, 7, M.trang) }],
    /** Ba lô căng phồng có cuộn chiếu trên nóc, hai quai trước ngực. */
    balodi: () => [
      { lop: 'sau', thu: 0, goc: [0, -50], lac: 0.5, vien: 1, ve: hop(-49, -84, 49, -16, 17, M.ngoc) + hop(-55, -46, -40, -20, 6, '#2b655e') + hop(40, -46, 55, -20, 6, '#2b655e') + vach('M-47-62H-34M34-62H47', '#2b655e', 4) },
      { lop: 'sau', thu: 1, goc: [0, -84], lac: 0.8, ve: hop(-52, -100, 52, -81, 9, '#e9a24a') + cham(-47, -90.5, 9.5, '#c98232') + cham(47, -90.5, 9.5, '#c98232') + cham(-47, -90.5, 4, '#e9a24a') + cham(47, -90.5, 4, '#e9a24a') },
      { lop: 'ao', thu: 1, goc: [0, -50], ve: vach('M-22-84C-26-66-26-44-33-24M22-84C26-66 26-44 33-24', M.ngoc, 7.5) },
    ],
    /** Vé đi chơi cầm trong tay: vòng quay, chữ VÉ. */
    vechoi: (k, tay = 'P') => [{ lop: 'cam', thu: 2, tay, vien: 1, ve: `<g transform="translate(6 -17) rotate(-9) scale(.62)">${mien('M-42-26H42Q47-26 47-21V-8C39-8 39 8 47 8V21Q47 26 42 26H-42Q-47 26-47 21V8C-39 8-39-8-47-8V-21Q-47-26-42-26Z', '#e9a24a')}<text x="-15" y="11" text-anchor="middle" font-size="29" fill="${M.trang}">VÉ</text><circle cx="24" cy="-3" r="12" fill="none" stroke="${M.trang}" stroke-width="3.6"/>${vach('M24-15V9M12-3H36M24-3L17 17M24-3L31 17', M.trang, 2.6)}</g>` }],
    /** Đồng hồ đeo ở cổ tay. */
    dongho26: (k, tay = 'T') => [{ lop: 'cam', thu: 2, tay, ve: `<g transform="translate(${tay === 'T' ? 1 : -1} -9)">${hop(-9, -4.5, 9, 4.5, 2, M.cham)}${cham(0, 0, 8.4, M.nghe)}${cham(0, 0, 6.3, M.trang)}${vach('M0-4V0L3 1.500', M.muc, 1.7)}</g>` }],
  })
  Object.assign(CANH, {
    乐: {
      lon: 5.6, dat: 916, D: 8.6, vai: { muc: { ai: 'mucngam', x: 512, them: ['tainghe', 'mieng -37:1.25 1.15 cuoi 4.2 cuoito 6.3 cuoi 8.1 0'] } },
      dien: ['0.75 muc mat tron 0.3', '1.05 muc mat vui 5.4', '6.45 muc mat tron 0.55', '6.45 muc nhin len', '7 muc nhin ta', '7 muc mat vui 1.2'],
      sua(the, ta) {
        const p = the.muc, b = nhipT(ta), u = khoang(ta, NH - 0.1, 8.1, 0.3), s1 = S(b * PI), n = Math.abs(s1), cao = khoang(ta, 4.15, 6.3, 0.3)
        // Lắc trái phải mỗi phách một bên, nhún ở giữa hai phách. Đoạn giữa quẩy to hơn, trượt cả người sang hai bên.
        p.rot += (9.5 + 3 * cao) * s1 * u; p.q += (0.075 * (1 - n) - 0.035 * n) * u; p.dx += (4 + 11 * cao) * s1 * u; p.dy -= 7 * n * cao; p.nhinRot = 0; p.dau -= 5 * s1 * u
        p.chan = (i, [x, y]) => { const k = i - 2, l = Math.max(0, S(b * PI + (k < 0 ? PI : 0))) * u * (k ? 1 : 0); return [x - 2.5 * s1 * u, y - 9 * l] }
        for (const [t, s] of [['T', -1], ['P', 1]]) { const w = Math.max(0, s * s1); p.tay[t] = phaTay(p.tay[t], { c: [s * (47 - 3 * w), tron(-24, -66, w)], k: 1.1, dai: 52 }, u * (1 - cao)); p.tay[t] = phaTay(p.tay[t], { c: [s * (49 + 5 * S(b * PI * 2)), -78 - 20 * S(b * PI + (s > 0 ? 0.9 : 0))], k: 0.9, dai: 60 }, u * cao) }
      },
      dung(x) {
        const g = el(x.sau, 'g'), h = el(x.truoc, 'g'), m = x.vai.muc.m, D = this.D, X9 = Array.from({ length: 9 }, (_, i) => 88 + i * 106)
        return (ta, the, { hien }) => {
          const v = vaoRa(hien), b = nhipT(ta), cao = khoang(ta, 4.15, 6.3, 0.3), ph = b > 0 ? Math.exp(-(((b % 1) + 1) % 1) * 3.2) : 0
          // Cột âm thanh sau lưng nhảy theo nhịp.
          g.innerHTML = X9.map((X, i) => { const c = (70 + 210 * Math.abs(S(i * 1.9 + Math.floor(Math.max(0, b)) * 2.3)) * (0.35 + 0.65 * ph) * (1 + 0.45 * cao) + 60 * S(i * 0.8 + ta * 3)) * nay((ta - 0.75 - Math.abs(i - 4) * 0.05) / 0.4) * v; return c > 4 ? hop(X - 37, 884 - c, X + 37, 884, 14, ['#e8c98f', '#e3bd9f', '#c9cba6', '#b9cbd0'][i % 4]) : '' }).join('') + `<g opacity="${f(v * 100) / 100}">${hop(-60, 880, 1084, 1090, 0, SAN)}</g>`
          let s = ''; for (let i = 0; i < 13; i++) { const t0 = NH + i * PH, u = (ta - t0) / 2.4; if (u <= 0 || u >= 1 || t0 > 7) continue; const d = i % 2 ? 1 : -1, X = 512 + d * (272 + 92 * (1 - (1 - u) ** 2) + 18 * S(u * 9 + i)) - (d > 0 ? 40 : 34), Y = 600 - 400 * u + 26 * S(i * 2.1); s += not(X, Y, 1.3 * nay(u / 0.14) * kep((1 - u) / 0.2) * kep((8.2 - ta) / 0.3), d * 8 + 14 * S(ta * 5.6 + i), MAU_NOT[i % 5], i % 3 === 1) }
          // Câu chốt: một nốt nhạc có mắt đáp xuống đỉnh đầu, lắc theo.
          const w = kep((ta - 5.75) / 0.75), z = kep((ta - 5.75) / 0.2) * kep((8.25 - ta) / 0.25); if (z > 0) { const [a, c] = m.raSan(the.muc, [-3, -136]), vui = ta > 6.6; s += not(tron(820, a, muot(w)), tron(250, c, muot(w)) - 50 * S(w * PI), 1.4 * z, (1 - w) * 40 + the.muc.rot * 1.5, '#d98324', 0, vui ? vach('M-13 0Q-9-7-5 0M2-2Q6-9 10-2', M.trang, 3.4) : cham(-8, 0, 3.6, M.trang) + cham(6, -3, 3.6, M.trang)) }
          h.innerHTML = s
        }
      },
    },
  })

  /* ================= 欢: bốn con tung một con lên trời, lần sau cao hơn lần trước ================= */
  const TUNG = [[1.2, 0.72, 135], [2.42, 0.94, 230], [3.88, 1.16, 316]], YB = 556, HA = 5.55
  const NEM = { c: [348, 846, 0], d: [676, 846, 0], a: [184, 938, 1], b: [840, 938, 1] }
  Object.assign(CANH, {
    欢: {
      lon: 3.3, dat: 938, D: 9, vai: {
        c: { ai: 'mucngam', x: 348, y: 846, them: ['aomau ngoc', 'nontiec #e9a24a'] }, d: { ai: 'mucngam', x: 676, y: 846, them: ['aomau tia', 'nontiec #5b9fd0'] },
        e: { ai: 'mucngam', x: 512, y: YB + 62 * 3.24, lon: 1.09, them: ['aomau nghe', 'mieng -37:1.35 1.2 ha 5 cuoito 8.5 0', 'maHong 1.3 8.6'] },
        a: { ai: 'mucngam', x: 184, them: ['aomau son', 'nontiec #4f9450'] }, b: { ai: 'mucngam', x: 840, them: ['aomau cham', 'nontiec #d4607f'] },
      },
      dien: ['1.2 e mat vui 7.3', ...['a', 'b', 'c', 'd'].flatMap((k, i) => [`${0.6 + i * 0.05} ${k} nhin e`, ...TUNG.map(([t, d]) => `${t + 0.1} ${k} nhin len`), ...TUNG.map(([t, d]) => `${t + d - 0.05} ${k} nhin e`), `${5.6 + i * 0.05} ${k} nhin ta`, `${1.45 + i * 0.04} ${k} mat vui 0.6`, `${2.8 + i * 0.04} ${k} mat vui 0.7`, `${4.2 + i * 0.04} ${k} mat vui 0.9`, `${5.9 + i * 0.05} ${k} mat vui 2.5`])],
      bay(t) { for (const [a, d, h] of TUNG) { const u = (t - a) / d; if (u >= 0 && u <= 1) return { u, h, a, d } } return null },
      sua(the, ta, vai) {
        const e = the.e, me = vai.e.m, w = this.bay(ta), ha = kep((ta - HA) / 0.6), ga = TUNG.reduce((s, [a]) => s + khoang(ta, a - 0.3, a - 0.02, 0.14), 0), nhan = TUNG.reduce((s, [a, d]) => s + rung(ta, a + d, 13, 5), 0), vut = TUNG.reduce((s, [a]) => s + xung(ta, a - 0.04, a + 0.3), 0)
        // Con ở giữa: nằm trên tay cả bọn, văng lên thì bung người ra, lần cuối lộn một vòng.
        const Yc = YB + 46 * ga + 42 * nhan - (w ? 4 * w.h * w.u * (1 - w.u) : 0), nam = -84
        me.y = tron(Yc + 62 * me.s, 962, muot(ha)) - 210 * S(ha * PI) * (ha < 1 ? 1 : 0); e.dat = ha >= 1 ? 1 : 0; e.nhinRot = 0; e.gx = e.gy = 0
        e.xoay = ha > 0 ? tron(nam, 0, muot(ha)) : w ? (w.h > 300 ? nam - 360 * muot(w.u) : nam + 80 * S(w.u * PI) ** 1.2) : nam + 5 * S(ta * 9) * ga
        const bung = w ? S(w.u * PI) ** 0.5 : 0; for (const [t, s] of [['T', -1], ['P', 1]]) e.tay[t] = phaTay(e.tay[t], { c: [s * 54, -80 + 7 * S(ta * 22 + s)], k: 0.5, dai: 60 }, Math.max(bung, 0.5 * (1 - ha), khoang(ta, HA + 0.5, 8.4, 0.25)))
        if (w) { e.chan = (i, [a, b]) => [a * (1 + 0.5 * bung) + 5 * S(ta * 19 + i * 2) * bung, b - 3 * bung]; e.q -= 0.07 * xung(w.u, 0, 0.4) } else e.q += 0.06 * nhan * (1 - ha)
        // Bốn con đỡ: khuỵu xuống lấy đà, hất lên, giơ tay chờ, đỡ lấy thì lún theo.
        for (const k in NEM) { const [X, Y, tr] = NEM[k], p = the[k], h = X < 512 ? 1 : -1, tha = kep((ta - HA) / 0.3), giu = w ? Math.max(0, 1 - w.u * w.d / 0.12, 1 - (1 - w.u) * w.d / 0.14) : 1 - tha
          p.q += 0.15 * ga + 0.1 * nhan - 0.09 * vut; p.dy -= 9 * vut; p.nhinRot = 0; p.rot += h * 3 * (1 - tha); if (w) p.gx = h * 0.35
          for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * 43 + h * 7, -101 + 4 * S(ta * 17 + s + X)], k: 0.7, dai: 62 }, kep((ta - 0.1) / 0.3) * (1 - tha)); const trong = s === h, dich = [512 - h * (tr ? (trong ? 105 : 190) : trong ? 24 : 120), Yc + (tr ? 74 : 92)]; if (giu > 0) tayToi(vai, the, k, t, dich, giu * kep((ta - 0.05) / 0.35), { k: 0.5, dai: 58 }) } }
        // Đặt bạn xuống đất rồi cả năm con cùng nhảy.
        if (ta > HA + 0.6) for (const k of ['a', 'b', 'c', 'd', 'e']) { const i = 'acedb'.indexOf(k); for (const t0 of [6.4, 7.05, 7.7]) { const u = bat(the[k], ta, t0 + Math.abs(i - 2) * 0.05, k === 'e' ? 26 : 17, 0.42, 0.16); if (k !== 'e' && u > 0 && u < 1) for (const [t, s] of [['T', -1], ['P', 1]]) the[k].tay[t] = phaTay(the[k].tay[t], { c: [s * 48, -92], k: 0.8, dai: 60 }, S(u * PI) ** 0.5) } }
        if (ha >= 1) e.q += 0.14 * rung(ta, HA + 0.6, 17, 6)
      },
      dung(x) {
        const g = el(x.sau, 'g'), h = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const v = vaoRa(hien), tan = f(kep((8.85 - ta) / 0.4) * 100) / 100; g.innerHTML = `<g opacity="${f(v * 100) / 100}">${hop(-60, 838, 1084, 1090, 0, SAN)}</g><g opacity="${tan}">` + TUNG.map(([a, , c], i) => DO_CANH.hoaGiay(ta, { x: 512, y: 520, t0: a + 0.05, n: 16 + i * 5, dat: 960 })).join('') + DO_CANH.hoaGiay(ta, { kieu: 'roi', t0: 1.3, t1: 8.7, n: 40, dat: 1000 }) + '</g>'; h.style.opacity = tan
          h.innerHTML = [6.42, 7.72].map((t) => DO_CANH.hoaGiay(ta, { x: 180, y: 620, t0: t, n: 14, dat: 980 }) + DO_CANH.hoaGiay(ta, { x: 844, y: 620, t0: t + 0.1, n: 14, dat: 980 })).join('')
        }
      },
    },
  })

  /* ================= 兴: ba lô, tấm vé, mắt ngôi sao, nhảy không đứng yên được ================= */
  const XV = 372, NHAY = [[3.05, 24, 0.4, 372, 440], [3.62, 28, 0.42, 440, 510], [4.22, 34, 0.44, 510, 548], [6.02, 26, 0.38, 548, 470], [6.55, 32, 0.42, 470, 400], [7.12, 40, 0.52, 400, 485], [7.86, 24, 0.38, 485, 485]]
  const vongQuay = (t) => { const g = t * 40, R = 52; return vach('M0 0L-30 72M0 0L30 72', '#8d999c', 7) + `<circle r="${R}" fill="none" stroke="${M.cham}" stroke-width="6"/>` + vach([0, 45, 90, 135].map((a) => { const b = ((a + g) * PI) / 180; return `M${f(C(b) * R)} ${f(S(b) * R)}L${f(-C(b) * R)} ${f(-S(b) * R)}` }).join(''), M.lam, 3) + Array.from({ length: 8 }, (_, i) => { const b = ((i * 45 + g) * PI) / 180, X = C(b) * R, Y = S(b) * R; return hop(X - 9, Y - 2, X + 9, Y + 13, 4, [M.son, M.nghe, M.ngoc, M.hong][i % 4]) }).join('') + cham(0, 0, 8, M.cham) }
  Object.assign(CANH, {
    兴: {
      lon: 5, dat: 912, D: 9, vai: { muc: { ai: 'mucngam', x: XV, the: { P: 'cam' }, them: ['balodi', 'vechoi P', 'dongho26 T', 'mieng -36:1.3 1.2 cuoito 4.75 hau 5.9 cuoito 8.5 0', 'maHong 1.35 8.6'] } },
      dien: ['0.6 muc nhin veP', '1.15 muc nhin ta', '1.12 muc mat sao 3.55', '1.5 muc nhin trenphai', '2.75 muc nhin ta', '4.85 muc nhin dhT', '4.72 muc mat tron 0.4', '5.5 muc nhin phai', '5.85 muc nhin ta', '5.9 muc mat sao 2.65'],
      sua(the, ta, vai) {
        const p = the.muc; trung(p); const m = vai.muc.m, u0 = khoang(ta, 1.05, 2.9, 0.2); let X = XV, bay = 0; for (const [a, c, b, x0, x1] of NHAY) { if (ta > a) X = tron(x0, x1, kep((ta - a) / b)); const u = bat(p, ta, a, c, b, 0.17); if (u > 0 && u < 1) { bay = S(u * PI) ** 0.6; p.rot += (x1 > x0 ? 5 : x1 < x0 ? -5 : 0) * S(u * PI) } } m.x = X
        // Chưa nhảy thì cũng nhấp nhổm: gót chân nện liên hồi.
        const nh = u0 + khoang(ta, 4.75, 5.95, 0.15), z = Math.abs(S(ta * 12)); p.dy -= 5 * z * nh; p.q += 0.045 * (0.5 - z) * nh; p.rot += 2.2 * S(ta * 6) * nh; p.chan = (i, [a, b]) => [a, b + (i % 2 ? 4 * z : 4 * z - 3 * (1 - z)) * nh]
        const gio1 = khoang(ta, 0.45, 4.6, 0.3) + khoang(ta, 5.85, 8.5, 0.25), xem = khoang(ta, 4.7, 5.85, 0.22)
        p.tay.P = phaTay(p.tay.P, { c: [53, -76 - 12 * bay + 5 * S(ta * 14) * nh], k: 0.9, dai: 58 }, gio1); p.tay.P = phaTay(p.tay.P, { c: [48, -30], k: 1 }, xem)
        p.tay.T = phaTay(p.tay.T, { c: [-49, -40 - 52 * bay], k: 0.9, dai: 58 }, 1 - xem); p.tay.T = phaTay(p.tay.T, { c: [-43, -62 + 1.5 * S(ta * 12)], k: 1.2, dai: 58 }, xem)
      },
      dung(x) {
        const g = el(x.sau, 'g'), h = el(x.truoc, 'g'), m = x.vai.muc.m, D = this.D
        return (ta, the, { hien }) => {
          const v = vaoRa(hien); g.innerHTML = `<g opacity="${f(v * 100) / 100}">${hop(-60, 866, 1084, 1090, 0, SAN)}</g>` + NHAY.map(([a, , b, , x1]) => DO_CANH.bui(x1, 918, (ta - a - b) / 0.45, 1.3, 0, '#c3ad80')).join('')
          const [a, b] = m.raSan(DO_CANH.tho(m, the.muc, ta, D), [0, -104]), len2 = NHAY.reduce((s, [t0, c, d]) => s + (c * 1.75) * S(kep((ta - t0 - d * 0.42) / (d * 0.58 + 0.16)) * PI), 0), k = nay((ta - 0.45) / 0.35) * Math.min(1, v)
          // Cái mũ chưa buộc quai, mỗi lần nhảy lại tung lên rồi rơi về đầu.
          let s = k > 0.02 ? `<g transform="translate(${f(a)} ${f(b - len2 * 1.15)}) rotate(${f(the.muc.rot + the.muc.nhinRot + len2 * 0.16 * S(ta * 9))}) scale(${f(m.s * k * 100) / 100})">${E(0, 0, 41, 9, '#f0d58a')}${mien('M-22 0C-22-26-12-32 0-32C12-32 22-26 22 0Q0 7-22 0Z', '#f0d58a')}${mien('M-22.500-8Q0-1 22.500-8V-1Q0 6-22.500-1Z', M.son)}</g>` : ''
          const n = Math.min(kep((ta - 1.25) / 0.55), kep((3 - ta) / 0.3)); s += `<g transform="translate(772 232) scale(1.28)">${DO_CANH.bongNghi(0, 0, -215, 135, n, `<g transform="translate(-6 -8) scale(1.12)">${vongQuay(ta)}</g>`, ta)}</g>`
          // Tia sáng lấp lánh quanh người lúc mắt hoá ngôi sao.
          for (let i = 0; i < 7; i++) { const u = (ta - 3.1 - i * 0.72) / 0.8; if (u > 0 && u < 1 && !(ta > 4.75 && ta < 5.9)) s += sao(m.x + (i % 2 ? 1 : -1) * (250 + 40 * S(i * 3)), 300 + 90 * S(i * 1.7), 36 * S(u * PI), '#e8a93a') }
          h.innerHTML = s
        }
      },
    },
  })
  NHIN.veP = [0.95, -0.5]; NHIN.dhT = [-0.85, -0.1]

  /* ================= 怕: con nhện bé tí, mực nhảy phắt lên ghế ôm gối run ================= */
  const XG = 385, SG = 4.15, YG2 = 908, MATGHE = YG2 - 63 * SG, LEO = 1.42
  /** Con nhện con, bụng chạm đất ở (x, y). k: cỡ, di: đang bò, vay: giơ một chân vẫy từ 0 tới 1, cuoi: mắt cười. */
  const nhen = (x, y, k, t, di = 0, vay = 0, cuoi = 0) => {
    let c = ''; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { if (vay > 0.02 && s < 0 && i === 0) continue; const w = S(t * 26 + i * 1.6 + (s > 0 ? PI : 0)) * di, X = s * (34 + [2, 17, 27, 20][i]), Y = -3 - Math.max(0, w) * 9, xa = X + w * 5 + (i === 0 ? s * -14 : 0); c += `M${s * 17} ${-30 + i * 4}Q${f(s * (30 + i * 7))} ${-56 + i * 8} ${f(xa)} ${f(Y)}` }
    if (vay > 0.02) { const a = S(t * 13) * 9; c += `M-17-32Q${f(tron(-32, -46, vay))} ${f(tron(-54, -46, vay))} ${f(tron(-28, -56 + a, vay))} ${f(tron(-3, -92, vay))}` }
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${k})">${vach(c, '#4d3560', 6.2)}${E(0, -30, 27, 24, '#7a5a94')}${E(-7, -42, 9, 5, '#9a7cb3')}${cuoi ? vach('M-17-31Q-10-41-4-31M5-31Q11-41 18-31', M.trang, 4) : cham(-10, -32, 8, M.trang) + cham(10, -32, 8, M.trang) + cham(-11.5, -32, 3.6, M.muc) + cham(8.500, -32, 3.6, M.muc)}${vach('M-5-19Q0-14 5-19', M.trang, 3)}</g>`
  }
  Object.assign(DO_THEM, {
    /** Cái gối ôm trước bụng, hiện từ giây a. */
    gomom: (k, a = 0) => [{ lop: 'truoc', thu: 0, goc: [0, -24], vien: 1, sang: (t) => (t > +a ? 1 : 0), ve: '', song: (g, t) => { const [y, r] = CANH.怕.goi(t); g.innerHTML = `<g transform="translate(0 ${f(y)}) rotate(${f(r)})">${GOI}</g>` } }],
  })
  const GOI = mien(outline([[-37, -21, 0.5], [0, -17], [37, -21, 0.5], [33, 0], [37, 21, 0.5], [0, 17], [-37, 21, 0.5], [-33, 0]]), '#8fbccf') + vach('M-29-12Q0-8 29-12M-29 12Q0 8 29 12', '#5a8fb8', 2.6) + [-16, 0, 16].map((X) => cham(X, 0, 3.4, M.trang)).join('')
  Object.assign(CANH, {
    怕: {
      lon: 4.35, dat: YG2, D: 9, vai: { ghe: { x: XG, lon: SG / (134 / 124) / 4.35 * (134 / 124) }, muc: { ai: 'mucngam', x: 664, them: [`gomom ${LEO + 0.42}`, 'mieng -38:1.25 1.12 hau 1.42 ha 1.95 luon 6.75 ha 7.1 luon 8.5 0', 'mohoi 1.2 5.3 ban', 'mohoi 6.7 8.5 ban'] } },
      dien: ['0.75 muc nhin nhenP', '1.08 muc mat hoang 4.1', '1.9 muc nhin nhenX', '5.18 muc nhin nhenX', '6.72 muc mat hoang 0.35', '7.05 muc mat chat 1.4'],
      /** Gối ở đâu trước bụng (đơn vị của mực): bình thường ở ngực, sợ quá thì kéo lên che mặt. */
      goi: (t) => { const che = khoang(t, 3.2, 5.2, 0.25) * 0.22 + len(t, 7, 0.2) * (1 - len(t, 8.45, 0.3)); return [-21 - 15 * che + 6 * khoang(t, 5.4, 6.7, 0.3), 3 * S(t * 41) * khoang(t, 1.9, 8.4, 0.2) * 0.5] },
      nhen(t) { const d = (a, b) => muot((t - a) / b); return { x: 1120 - 252 * d(0.35, 0.75) - 120 * d(2.55, 0.9) + 260 * d(8.2, 0.7) * 1.4, di: khoang(t, 0.35, 1.1, 0.05) + khoang(t, 2.55, 3.45, 0.05) + khoang(t, 8.2, 8.95, 0.05), vay: khoang(t, 3.75, 6.5, 0.25), nhay: [6.55, 6.95, 7.35].reduce((s, a) => s + xung(t, a, a + 0.32), 0) } },
      sua(the, ta, vai) {
        const p = the.muc; trung(p); const m = vai.muc.m, u = kep((ta - LEO) / 0.42), g = the.ghe, D = this.D; nin(vai.ghe.m, g, ta, D, 0.2); m.x = tron(664, XG + 6, muot(u)); m.y = tron(YG2, MATGHE, u) - 170 * S(u * PI) * (1 - 0.3 * u); p.dat = u < 1 ? 1 - u : 0
        p.q += 0.16 * xung(ta, LEO - 0.2, LEO + 0.03) - 0.09 * xung(u, 0, 0.7) + 0.13 * rung(ta, LEO + 0.42, 18, 6); p.dy -= 8 * xung(ta, 1.06, 1.28); p.rot += -14 * S(u * PI) * (u < 1 ? 1 : 0); g.rot += -3.5 * rung(ta, LEO + 0.4, 14, 4); g.q += 0.06 * rung(ta, LEO + 0.4, 20, 6)
        const run = khoang(ta, 1.95, 8.45, 0.2) * (1 - 0.55 * khoang(ta, 5.35, 6.65, 0.3)), co = khoang(ta, 1.9, 8.5, 0.25), nho = khoang(ta, 5.35, 6.65, 0.35); p.dx += 1.5 * S(ta * 47) * run; g.dx += 0.35 * S(ta * 47) * run; p.rot += -5 * co + 9 * nho; p.nhinRot *= 1 - co; p.q += 0.05 * co - 0.07 * khoang(ta, 2.7, 4.2, 0.3) + 0.07 * khoang(ta, 7, 8.45, 0.2)
        p.chan = (i, [a, b]) => [a * (1 - 0.32 * co) + 7 * S(ta * 30 + i * 2) * S(u * PI) * (u < 1 ? 1 : 0), b - (5 + 4 * (i % 2)) * co * khoang(ta, 2.6, 5, 0.3)]
        if (u > 0 && u < 1) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 52, -88], k: 0.5, dai: 60 }, S(u * PI))
        const [gy] = this.goi(ta), om = len(ta, LEO + 0.36, 0.18) * (1 - len(ta, 8.5, 0.3)), chao = khoang(ta, 5.75, 6.6, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 18, gy + 3 - s * 3], k: 1.5, dai: 58, tr: 1, nghi: false }, om * (s > 0 ? 1 - chao : 1)); p.tay.P = phaTay(p.tay.P, { c: [51 + 4 * S(ta * 22), -62], k: 1.1, dai: 50 }, chao)
      },
      dung(x) {
        const g = el(x.sau, 'g'), h = el(x.truoc, 'g'), G = el(null, 'g'), D = this.D; x.vai.ghe.m.g.after(G)
        return (ta, the, { hien }) => {
          const v = vaoRa(hien); g.innerHTML = `<g opacity="${f(v * 100) / 100}">${hop(-60, 862, 1084, 1090, 0, SAN)}</g>`
          G.innerHTML = (ta < LEO + 0.42 || ta > 8.6) && v > 0.02 ? `<g transform="translate(${XG + 4} ${MATGHE - 84}) rotate(-6) scale(${f(3.9 * v * 100) / 100})">${GOI}</g>` : ''
          const n = this.nhen(ta), xa = n.x; let s = ta > 0.3 && xa < 1090 ? E(xa, 950, 64, 8, 'var(--bong)') + nhen(xa, 948 - 58 * n.nhay, 1.2, ta, n.di, n.vay, ta > 3.7 && ta < 8.1) : ''
          // Dấu run hai bên người.
          const r = khoang(ta, 2, 5.2, 0.25) + khoang(ta, 7.05, 8.4, 0.2); if (r > 0.02) { const m = x.vai.muc.m; s += [-1, 1].map((d) => [0, 1].map((i) => { const [X, Y] = [m.x + d * (196 + i * 26 + 5 * S(ta * 40 + i)), m.y - 205 - i * 14]; return vach(`M${f(X)} ${f(Y - 46 + i * 12)}q${d * 13} 15 0 30q${-d * 13} 15 0 30`, '#b39d72', 7, `opacity="${f(r * 100) / 100}"`) }).join('')).join('') }
          h.innerHTML = s
        }
      },
    },
  })
  NHIN.nhenP = [1, 0.35]; NHIN.nhenX = [0.8, 0.75]

  /* ================= 慌: nồi bốc cháy, chạy loạn, va vách bật lại, nắp nồi rơi xuống là tắt ================= */
  const SB = 3.75, YBEP = 868, MIENG_NOI = YBEP - 104 * SB, CHAY = [[1.32, 236, 818, 0.5], [2.08, 818, 206, 0.6], [2.92, 206, 818, 0.56], [3.72, 818, 206, 0.56], [4.52, 206, 818, 0.5]], VA = CHAY.map(([a, , , d]) => a + d), VACUOI = VA[4], TAT = VACUOI + 0.86, NAP0 = [796, 196]
  const napNoi = () => mien('M-41-1Q0 8 41-1C40-15 24-24 0-24C-24-24-40-15-41-1Z', '#7b8a90') + vach('M-40-1.500Q0 8 40-1.500', '#cdd6d8', 3.4) + mien(goc([[-7, -33, 4], [7, -33, 4], [5, -23, 1], [-5, -23, 1]]), M.muc) + vach('M-26-13Q-19-18-11-19.500', '#b9c5c9', 3.2)
  NHAN_VAT.bepnoi = vat('Bếp và cái nồi', 104, 112, goc([[-37, -104, 3], [37, -104, 3], [37, -94, 1], [50, -94, 3], [50, -84, 3], [37, -84, 1], [34, -66, 5], [52, -65, 3], [52, 0, 4], [-52, 0, 4], [-52, -65, 3], [-34, -66, 5], [-37, -84, 1], [-50, -84, 3], [-50, -94, 3], [-37, -94, 1]]), { x: 13, y: -86, to: 1.9 }, () => [
    { lop: 'than', thu: 0, goc: [0, -30], ve: hop(-52, -65, 52, 0, 4, M.ngoc) + hop(-55, -66, 55, -57, 3, M.trang) + hop(-36, -44, 36, -8, 5, '#2b655e') + vach('M-26-37H26', M.trang, 3.6) + [-40, -28, 28, 40].map((X) => cham(X, -51, 3.4, M.trang)).join('') },
    { lop: 'than', thu: 0, goc: [0, -100], ve: E(0, -104, 37, 6.5, '#3d484c') },
  ], { mau: { mau: '#5f6d73' } })
  /** Ngọn lửa bập bùng, chân lửa ở (x, y), nửa bề ngang w, cao h. */
  const luaChay = (x, y, w, h, t, m, pha = 0) => { const L = [[-0.98, 0.42], [-0.52, 0.76], [0.02, 1], [0.5, 0.72], [0.96, 0.46]], P = [[-0.72, 0.02, 0.7]]; L.forEach(([a, c], i) => { const z = 0.86 + 0.16 * S(t * (13 + i * 2.3) + i * 2 + pha), l = 0.1 * S(t * 9 + i * 1.7 + pha); P.push([a * 0.98 + l * 0.5, c * z * 0.55, 0.8], [a * 0.9 + l * 1.6, c * z, 0.15]); if (i < 4) P.push([(a + L[i + 1][0]) / 2, 0.36 + 0.07 * S(t * 11 + i), 0.6]) }); P.push([0.72, 0.02, 0.7], [0, -0.05, 0.8]); return mien(outline(P.map(([a, b, r]) => [x + a * w, y - b * h, r])), m) }
  Object.assign(CANH, {
    慌: {
      lon: 4.05, dat: 954, D: 9.6, vai: { bep: { ai: 'bepnoi', x: 512, y: YBEP, lon: SB / 4.05 }, muc: { ai: 'mucngam', x: 236, them: ['mieng -37:1.35 1.02 hau 1.3 hato 5.1 luon 6.5 hau 7.2 cuoi 9.2 0', `mohoi 1.2 ${VACUOI} ban`, 'maHong 7.3 9.2'] } },
      dien: ['0.6 muc nhin bep', '0.95 muc mat hoang 4.1', `${VACUOI} muc mat xoay 0.95`, '5.98 muc mat tron 0.75', '5.95 muc nhin bep', '6.75 muc mat lo 0.6', '7.3 muc nhin ta', '7.35 muc mat vui 1.7', '0.95 bep mat hoang 4.9', '5.95 bep mat tron 0.5', '6.6 bep nhin muc', '7.2 bep mat vui 1.8'],
      sua(the, ta, vai) {
        const p = the.muc; trung(p); const m = vai.muc.m, b = the.bep; nin(vai.bep.m, b, ta, this.D, 0); b.dx += 0.6 * S(ta * 43) * khoang(ta, 1, TAT, 0.2); b.q += 0.06 * rung(ta, TAT, 22, 7)
        let X = 236, di = 0, h = 1; CHAY.forEach(([a, x0, x1, d], i) => { const u = kep((ta - a) / d); if (ta >= a) { X = tron(x0, x1, u * (0.55 + 0.45 * u)); h = Math.sign(x1 - x0); di = u < 1 ? 1 : 0 } const v = ta - a - d; if (v >= 0 && (i === 4 || ta < CHAY[i + 1][0])) X -= h * (i === 4 ? 128 * nay(v / 0.4) : 46 * S(kep(v / 0.24) * PI)) ; p.q -= 0.24 * xung(ta, a + d - 0.04, a + d + 0.12); p.q += 0.12 * rung(ta, a + d + 0.1, 20, 8); p.rot -= Math.sign(x1 - x0) * 13 * xung(ta, a + d, a + d + 0.26) }); m.x = X
        const loan = khoang(ta, 1.12, VACUOI, 0.12), chay = di * loan; if (chay) { p.rot += h * 11; p.dy -= 7 * Math.abs(S(ta * 19)); p.chan = (i, [a, c]) => [a + 15 * S(ta * 38 + i * 2.4), c - Math.max(0, C(ta * 38 + i * 2.4)) * 13]; p.gx = h * 0.7 } p.dy -= 9 * xung(ta, 1.0, 1.25); p.nhinRot = 0
        // Hai tay khua loạn trên đầu, mỗi tay một nhịp.
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (44 + 9 * S(ta * 23 + s * 1.3)), -84 + 24 * S(ta * 27 + s * 2)], k: 0.8, dai: 60 }, loan)
        const ngoi = len(ta, VACUOI + 0.16, 0.2) * (1 - len(ta, 6.95, 0.35)); p.q += 0.17 * ngoi + 0.08 * rung(ta, VACUOI + 0.32, 15, 5); p.rot += 5 * S(ta * 6) * khoang(ta, VACUOI + 0.2, 5.95, 0.2); const c0 = p.chan; p.chan = (i, c) => { const [a, y] = c0 ? c0(i, c) : c; return [a * (1 + 0.55 * ngoi), y] }; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 47, -6], k: 0.9 }, ngoi)
        // Hoàn hồn: thở phào, quệt trán.
        const phao = khoang(ta, 7.05, 8.4, 0.3); p.tay.T = phaTay(p.tay.T, { c: [-14 + 11 * S(ta * 5), -74], k: 1.2, dai: 62, tr: 1 }, phao); p.q -= 0.05 * khoang(ta, 6.6, 7.1, 0.2)
      },
      dung(x) {
        const g = el(x.sau, 'g'), G = el(null, 'g'), h = el(x.truoc, 'g'); x.vai.bep.m.g.after(G); const may = mayQuay(x)
        return (ta, the, { hien }) => {
          const v = vaoRa(hien), l = nay((ta - 0.42) / 0.65) * (1 - muot((ta - TAT + 0.06) / 0.1)), manh = 0.45 + 0.55 * len(ta, 0.85, 0.4)
          g.innerHTML = `<g opacity="${f(v * 100) / 100}">${hop(-60, 838, 1084, 1090, 0, SAN)}${cham(NAP0[0], NAP0[1] - 134, 11, M.nau)}</g>`
          let s = ''; const day = MIENG_NOI + 10
          // Khói đen cuộn lên trên ngọn lửa.
          for (let i = 0; i < 9; i++) { const u = (((ta * 0.62 + i / 9) % 1) + 1) % 1; if (l > 0.05) s += cham(f(512 + 46 * S(i * 2.4) + 70 * S(u * 3 + i) * u), f(day - 140 - 200 * u), f((20 + 28 * u) * l * kep(u / 0.15) * kep((1 - u) / 0.3)), i % 2 ? '#8b8178' : '#a59a8c') }
          if (l > 0.02) s += luaChay(512, day, 118 * (0.75 + 0.25 * manh), 236 * l * manh, ta, '#dd4b2a') + luaChay(512, day + 2, 84, 162 * l * manh, ta * 1.1, '#f08a34', 2) + luaChay(512, day + 3, 52, 96 * l * manh, ta * 1.2, '#f8cf55', 4)
          // Nắp nồi treo trên vách: mỗi cú va lại lắc mạnh hơn, cú cuối thì rơi xuống trúng miệng nồi.
          const roi = VACUOI + 0.12, w = kep((ta - roi) / (TAT - roi)), lac = [0, 2, 4].reduce((q, i, j) => q + (9 + 9 * j) * rung(ta, VA[i], 11, 2.2), 0), ve = muot((ta - 8.9) / 0.35), dx = tron(NAP0[0], 512, w), dy = tron(NAP0[1], MIENG_NOI + 4, w * w) + 60 * w * (1 - w) - 34 * Math.abs(rung(ta, TAT, 16, 6)), k = Math.min(1, v) * SB
          const nap = `<g transform="translate(${f(dx)} ${f(dy)}) rotate(${f(w > 0 ? 360 * w + 7 * rung(ta, TAT, 24, 6) : lac)} 0 ${w > 0 ? -45 : -130}) scale(${f(k * 100) / 100})">${napNoi()}</g>`
          s += w >= 1 || w === 0 ? nap : ''; const u = (ta - TAT) / 1.3; if (u > 0 && u < 1) for (const d of [-1, 1]) for (let i = 0; i < 4; i++) { const q = kep(u * 1.25 - i * 0.07); if (q > 0 && q < 1) s += cham(f(512 + d * (120 + 170 * (1 - (1 - q) ** 2) + i * 16)), f(MIENG_NOI - 20 - 100 * q - i * 24), f((16 + 30 * q) * kep((1 - q) / 0.4)), i % 2 ? '#cfc6b6' : M.trang) }
          G.innerHTML = s; let o = w > 0 && w < 1 ? nap : ''
          // Sao toé ra chỗ va vào mép khung.
          VA.forEach((t, i) => { const z = (ta - t) / 0.42; if (z > 0 && z < 1) { const d = CHAY[i][2] > 512 ? 1 : -1, X = 512 + d * 456; for (let j = 0; j < 5; j++) { const a = (j - 2) * 0.62, R = 40 + 130 * (1 - (1 - z) ** 2); o += sao(X - d * C(a) * R, 700 + S(a) * R * 1.5, 34 * (1 - z) + 6, '#eeb52f') } } })
          if (ta > VACUOI + 0.3) o += DO_CANH.bui(x.vai.muc.m.x, 958, (ta - VACUOI - 0.3) / 0.55, 1.5, 0, '#c3ad80')
          h.innerHTML = o; let rx = 0; VA.forEach((t, i) => { rx += (CHAY[i][2] > 512 ? 1 : -1) * (i === 4 ? 26 : 15) * rung(ta, t, 34, 9) }); may(rx, 10 * rung(ta, TAT, 40, 10))
        }
      },
    },
  })
  NHIN.hopQ = [0.8, 0.7]; NHIN.mui = [0.95, -0.1]
}
