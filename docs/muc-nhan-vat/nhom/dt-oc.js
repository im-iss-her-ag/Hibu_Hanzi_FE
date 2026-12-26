/* ĐỘNG TỪ · Trong đầu, âm thanh: 想 思 猜 懂 知 认 识 记 忆 感 声 音 响 迷   (giao-viec-11.md, V18)
   Việc trong đầu thì cho thấy ngay trên đầu: bong bóng nghĩ, cuộn chỉ rối, ngăn kéo, bánh răng. Tiếng động thì là vòng sóng. */
{
  const { goc, tho, sao, bongNghi, truocTay, quyen, bui } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin } = DO_CANH.tien, { toe, duongDut, buoc, doDuong } = DO_CANH.dt
  const GO = '#a8703c', GO_DAM = '#7d4f28', VANG = '#e6b23a', SANG_VANG = '#f7e2a4', DEM = '#54708f', DEM_DAM = '#46607d', SAN = '#d3bf98'
  const n3 = (n) => (+n).toFixed(3)
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const G = (x, y, r, k, trong, ky = k) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${n3(k)} ${n3(ky)})">${trong}</g>`)
  /** Bung ra ở giây a, thu lại trước khi hết màn. */
  const bung = (ta, D, a = 0.3, d = 0.4) => Math.max(0, Math.min(nay((ta - a) / d), nay((D - 0.15 - ta) / 0.3)))
  /** Đi theo mốc [[giây, số, số…], …], mềm giữa hai mốc. */
  const moc = (t, L) => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const a = L[i], b = L[i + 1], u = muot((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => tron(v, b[j + 1], u)) }
  /** Đổi nhóm nằm trong một con mực về toạ độ sân, để vật cầm nằm giữa thân và cánh tay. */
  const raNgoai = (g, m, p, ta, D) => { const [a, b, c, q, X, Y] = m.maTran(tho(m, p, ta, D)), z = a * q - b * c || 1e-6; g.setAttribute('transform', `matrix(${[q / z, -b / z, -c / z, a / z, (c * Y - q * X) / z, (b * X - a * Y) / z].map((v) => v.toFixed(5)).join(' ')})`) }
  /** Nền kín khung và dải đất, hiện dần theo h. */
  const nenKin = (cha, mau, y, dat) => { const g = el(cha, 'g'); g.innerHTML = mien('M-60-60H1084V1084H-60Z', mau) + (dat ? mien(`M-60 ${y}Q512 ${y - 10} 1084 ${y + 2}V1100H-60Z`, dat) : ''); return (h) => { g.style.opacity = f(kep(h) * 100) / 100 } }
  const matDat = (cha, y, mau = SAN) => { const e = el(cha, 'path', { d: `M-60 ${y}Q512 ${y - 9} 1084 ${y + 2}V1100H-60Z`, fill: mau }); return (h) => e.setAttribute('transform', `translate(0 ${f((1084 - y) * (1 - kep(h)))})`) }
  const khongVien = (...v) => { for (const q of v) { q.m.gVien.style.display = 'none'; q.m.bong.style.fill = '#3d556f' } }
  /** Giấu món đang cầm sẵn trong tay (kẹo mút của em gái, gậy của ông). */
  const boCam = (v) => { for (const q of v.m.mon) if (q.lop === 'cam') q.sang = () => 0 }
  /** Ngồi bệt: chân xoè ra phía trước. */
  const ngoiBet = (p, k = 1) => { p.q += 0.1 * k; p.chan = (i, [x, y]) => [x * (1 + 0.55 * k), y + (Math.abs(i - 2) < 2 ? 4 : 0) * k] }

  /** mecam: mực mẹ, mắt to và cao hơn, chừa chỗ cho miệng ở -54. */
  NHAN_VAT.mecam = { ...NHAN_VAT.me, ten: 'Mực mẹ mắt to', mat: { y: -70, x: 12, to: 1.55 } }

  /* ================= 想: ba chấm "...", rồi hiện ra mẹ ================= */
  const BB = { x: 656, y: 270, s: 2.06 }, CHAM3 = [1.1, 1.6, 2.1], ME = 2.95
  Object.assign(CANH, {
    想: {
      lon: 4.75, dat: 958, D: 8.8,
      vai: { muc: { ai: 'mucxuc', x: 236, them: ['mieng -42:1.5 0.7 ngang 3.35 cuoi 4.6 cuoito 8.3 0', 'maHong 3.5 8.4'] }, me: { ai: 'mecam', x: BB.x + 4, y: BB.y + 154, lon: 2.75 / 4.75, rieng: 1 } },
      dien: ['3.75 me vay P 3', '3.4 me nhin muc', '4.2 me mat vui 1', '5.9 me nghieng -6 0.8', '6.1 me mat vui 1.2', '4.7 muc mat vui 1.1', '5.2 muc vay T 3 0.95', '6.5 muc mat vui 1.7'],
      sua(the, ta) {
        const p = the.muc, z = khoang(ta, 0.55, 8.4, 0.4); ngoiBet(p, z); p.gx = tron(p.gx, 0.5, z); p.gy = tron(p.gy, -0.9, z); p.rot += 5 * z + 1.6 * S(ta * 2.1) * khoang(ta, 3.6, 8.2, 0.6); p.nhinRot = 0
        for (const t of CHAM3) p.q += 0.02 * xung(ta, t, t + 0.35); p.q -= 0.06 * rung(ta, ME + 0.15, 15, 4)
        const q = the.me; q.hien = Math.min(nay((ta - ME) / 0.45), muot((8.25 - ta) / 0.3)); q.dat = 0; q.dy += 1.6 * S(ta * 1.6)
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), m = x.vai.muc.m, tim = x.el(x.truoc, 'g')
        return (ta, the) => {
          const k = kep((ta - 0.7) / 0.6) * muot((8.6 - ta) / 0.3), [dx, dy] = m.raSan(the.muc, [22, -122]); let c = ''
          CHAM3.forEach((t, i) => { const v = nay((ta - t) / 0.28) * (1 - muot((ta - ME + 0.25) / 0.25)), nhun = 22 * xung(ta, t, t + 0.4) + 10 * xung(ta, 2.45 + i * 0.09, 2.75 + i * 0.09); if (v > 0.02) c += cham((i - 1) * 62, f(-6 - nhun), f(19 * v), M.muc) })
          viet(g, k < 0.02 ? '' : `<g transform="translate(${BB.x} ${BB.y}) scale(${BB.s})">${bongNghi(0, 0, (dx - BB.x) / BB.s, (dy - BB.y) / BB.s, k, c, ta)}</g>`)
          // Nhớ thương: một trái tim nhỏ từ bong bóng trôi về phía mực.
          let d = ''; for (const a of [5.1, 6.3]) { const u = (ta - a) / 1.5; if (u > 0 && u < 1) d += G(tron(520, 372, u) + 14 * S(u * 7), tron(400, 540, u), -10 + 14 * S(u * 6), 5.2 * nay(u / 0.25) * (1 - muot((u - 0.75) / 0.25)), '<path d="M0 5.400C-8.200-.600-6.500-6.200-3-6C-1.200-5.900 0-4.400 0-3.500C0-4.400 1.200-5.900 3-6C6.500-6.200 8.200-.600 0 5.400Z" fill="#e5493c"/>') } viet(tim, d)
        }
      },
    },
  })

  /* ================= 懂: mỗi cái gật, cuộn chỉ rối trên đầu lại thẳng ra một khúc ================= */
  const GAT = [1.35, 2.55, 3.75], NCHI = 230, YC = 190
  const ROI = Array.from({ length: NCHI + 1 }, (_, i) => { const a = (i / NCHI) * 17 + 0.6; return [0.62 * S(1.9 * a) + 0.4 * S(4.3 * a + 1.1), 0.58 * C(2.3 * a + 0.4) + 0.42 * S(5.1 * a)] })
  const goRoi = (t) => 0.36 * muot((t - GAT[0] - 0.15) / 0.55) + 0.3 * muot((t - GAT[1] - 0.15) / 0.55) + 0.34 * muot((t - GAT[2] - 0.12) / 0.4)
  /** Sợi chỉ lúc t: một đầu buộc vào chóp đầu T, đầu kia là bóng đèn. Thẳng dần từ phía bóng đèn. */
  const DEN = [806, 246], chiGo = (t, T, k) => {
    const u = goRoi(t), r = 1 - 0.42 * u, P = ROI.map(([x, y], i) => {
      const s = i / NCHI, w = muot(u * 1.95 - (1 - s) * 0.95), goc0 = 1 - muot(s / 0.05), g = 0.16 * S(t * 1.7) + 0.02 * S(t * 21) * (1 - u), a = x * C(g) - y * S(g), b = x * S(g) + y * C(g), v = 40 * S(s * PI) * rung(t, GAT[2] + 0.5, 30, 3.2)
      const X = tron(T[0] + a * 178 * r * k, T[0], goc0), Y = tron(YC + 14 + b * 128 * r * k, T[1], goc0); return [tron(X, tron(T[0], DEN[0], s) + v * 0.4, w), tron(Y, tron(T[1], DEN[1], s) + v, w)]
    })
    let d = `M${f(P[0][0])} ${f(P[0][1])}`; for (let i = 1; i < NCHI; i++) d += `Q${f(P[i][0])} ${f(P[i][1])} ${f((P[i][0] + P[i + 1][0]) / 2)} ${f((P[i][1] + P[i + 1][1]) / 2)}`; return { d: d + `L${f(P[NCHI][0])} ${f(P[NCHI][1])}`, P }
  }
  /** Tia sáng quanh bóng đèn, tâm (0, 0). */
  const tiaDen = (t) => Array.from({ length: 9 }, (_, i) => { const a = ((-205 + i * 28.75) * PI) / 180, l = (i % 2 ? 34 : 54) * (1 + 0.07 * S(t * 6)); return vach(`M${f(C(a) * 134)} ${f(S(a) * 134)}L${f(C(a) * (134 + l))} ${f(S(a) * (134 + l))}`, '#efa92e', 13) }).join('')
  /** Bóng đèn không thân phận, đuôi ở (0, 0), cao 92. sang 0…1. */
  const bongDen = (sang, vui) => mien(NHAN_VAT.bongden.than.D, sang > 0.5 ? '#f7cf5e' : '#cfc8b8', 'stroke="var(--giay)" stroke-width="5" stroke-linejoin="round" paint-order="stroke"') + mien('M-15-21Q0-18 15-21L14-6Q10 1 5 1H-5Q-10 1-14-6Z', '#8d8a84') + vach('M-13-15Q0-12 13-15M-12.500-8Q0-5 12.500-8', '#66625b', 2.6) + (vui ? vach('M-16-54Q-11-62-6-54M6-54Q11-62 16-54', M.muc, 4) : '')
  const TRANG_SACH = quyen(1, { mau: M.cham, dam: M.chamDam, trangT: vach('M-52-76H-14M-52-60H-18M-52-44H-12M-52-28H-24', '#a79a80', 5), trangP: vach('M13-76H50M13-28H42', '#a79a80', 5) + cham(31, -52, 13, VANG) }).v
  Object.assign(CANH, {
    懂: {
      lon: 5.2, dat: 936, D: 8.4, vai: { muc: { ai: 'mucxuc', x: 372, them: [`mieng -46:1.25 0.7 meo 2.1 ngang 3.4 hau ${GAT[2] + 0.5} hato 5.35 cuoito 7.9 0`, 'maHong 4.6 7.9'] } },
      dien: ['0.6 muc mat lo 1.9', '2.55 muc mat ngu 0.4', `${GAT[2] + 0.45} muc mat sao 1.35`, '5.65 muc mat vui 1.9'],
      sua(the, ta) {
        const p = the.muc, doc = khoang(ta, 0.6, GAT[2] + 0.4, 0.3), a = GAT[2] + 0.45; p.gy = tron(p.gy, 0.85, doc); p.gx += 0.5 * S(ta * 3.4) * doc; p.nhinRot = 0
        GAT.forEach((t, i) => { const u = kep((ta - t) / 0.62), z = S(u * PI); p.q += (0.05 + 0.012 * i) * z; p.dau += 0; p.gy += 0.5 * z; p.rot += (i % 2 ? -2.5 : 2.5) * z })
        // "À!": bật thẳng người lên.
        p.q -= 0.085 * khoang(ta, a, 5.5, 0.12); p.dy -= 13 * xung(ta, a, a + 0.42); p.gy = tron(p.gy, -0.5, khoang(ta, a, 5.5, 0.2)); p.q += 0.09 * rung(ta, a + 0.42, 18, 5)
        const ha = len(ta, a - 0.1, 0.2); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 32, -12 + 2 * p.gy + 6 * ha], k: 1.15, dai: 48, tr: 1 }, khoang(ta, 0.4, 8.1, 0.35))
      },
      dung(x) {
        const D = this.D, m = x.vai.muc.m, sach = truocTay(x, 'muc'), chi = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), dat = matDat(x.sau, 836)
        chi.innerHTML = '<path fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="12"/>'; const day = chi.firstChild; day.setAttribute('stroke', M.cham); sach.innerHTML = '<g></g>'
        return (ta, the, { hien }) => {
          dat(hien); const p = the.muc, k = bung(ta, D, 0.45, 0.5), a = GAT[2] + 0.45; viet(sach.firstChild, G(0, 6 + 1.5 * p.gy + 6 * len(ta, a - 0.1, 0.2), 0, 0.44 * bung(ta, D, 0.35), TRANG_SACH))
          const T = m.raSan(tho(m, p, ta, D), [0, -122]), { d, P } = chiGo(ta, T, Math.max(k, 0.01)); day.setAttribute('d', d); chi.style.display = k > 0.02 ? '' : 'none'
// Bóng đèn ở đầu dây: chui ra khỏi cuộn rối, dây thẳng thì đốm sáng chạy từ đầu mực lên và đèn bật.
          const u = (ta - a) / 0.5, sang = nay((ta - a - 0.42) / 0.3) * muot((D - 0.35 - ta) / 0.2), Z = P[NCHI], ra = muot((goRoi(ta) - 0.08) / 0.25) * k; let s = G(Z[0], Z[1] - 78, 0, sang * 0.86, tiaDen(ta)) + G(Z[0], Z[1] + 4, 24 * (1 - goRoi(ta)) + 7 * rung(ta, a, 18, 3), 1.65 * ra, bongDen(sang, sang > 0.5)); if (u > 0 && u < 1) { const q = P[Math.round(muot(u) * NCHI)]; s += sao(q[0], q[1], 50 * S(u * PI) + 16, '#f7cf5e') } viet(tr, s)
        }
      },
    },
  })

  /* ================= 记: vẽ quả trứng lên giấy nhớ, cất vào ngăn kéo trong đầu ================= */
  const TRUNG = 'M0-86C41-86 69-19 69 19C69 61 39 86 0 86C-39 86-69 61-69 19C-69-19-41-86 0-86Z', GIAY_NHO = [768, 520], VE = [1.15, 2.35], BAY = [2.8, 3.85], CACH = 4.3
  /** Tờ giấy nhớ vàng, u: đã vẽ được bao nhiêu quả trứng, mat: 1 thì quả trứng mở mắt. */
  const giayNho = (u, mat = 0, nham = 0) => mien('M-122-122H122V84L86 122H-122Z', '#f5cf5a', 'stroke="var(--giay)" stroke-width="10" stroke-linejoin="round" paint-order="stroke"') + mien('M122 84L86 122L82 80Z', '#d9ac35') + (u >= 1 ? mien(TRUNG, M.trang) : '') + (u > 0.01 ? `<path d="${TRUNG}" fill="none" stroke="${M.muc}" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(u * 100)} 300"/>` : '') + (mat > 0.05 ? [-21, 21].map((X) => E(X, 10, 9.5 * mat, 9.5 * mat * (1 - 0.88 * nham), M.muc)).join('') : '')
  /** Ngăn kéo trên trán, toạ độ riêng của mực. o: kéo ra 0…1. nhan: nhãn quả trứng hiện ra. trong: thứ nằm trong lòng ngăn. */
  const nganKeo = (o, nhan, trong = '') => hop(-24.5, -106, 24.5, -77, 3, GO_DAM) + hop(-21.5, -103.5, 21.5, -80, 1.5, '#3c2414') + (o > 0.05 ? [[-17, -8, M.hong, 0], [-6, 5, M.lam, 2], [8, 18, '#7fae72', 1]].map(([a, b, m, h]) => hop(a, -98 - h * o, b, -80, 1.5, m)).join('') : '') + trong
    + G(0, -91.8 + 11 * o, 0, 1 + 0.1 * o, hop(-21.5, -11.7, 21.5, 11.7, 2.2, GO) + vach('M-17-8H17', '#c08a52', 1.4) + (nhan > 0.02 ? G(0, -1.6, 0, nhan, hop(-9.5, -8.5, 9.5, 8.2, 1.5, '#f5cf5a') + G(0, 0, 0, 0.084, `<path d="${TRUNG}" fill="${M.trang}" stroke="${M.muc}" stroke-width="12"/>`)) : '') + E(0, nhan > 0.5 ? 9.2 : 2.6, 4.2, 2.7, VANG))
  Object.assign(CANH, {
    记: {
      lon: 5.75, dat: 966, D: 8.9, vai: { muc: { ai: 'muctinh', x: 300, them: ['mieng -33:1.7 0.8 luoi 2.4 cuoi 3.5 hau 4.35 meo 4.75 cuoito 8.4 0'] } },
      dien: ['4.28 muc mat chat 0.38', '5.75 muc mat nhayP 1.1', '7.5 muc mat vui 0.95'],
      tip: (t) => { const u = kep((t - VE[0]) / (VE[1] - VE[0])), q = doDuong(TRUNG), [a, b] = q.tai(q.L * u); return [GIAY_NHO[0] + a, GIAY_NHO[1] + b, u] },
      mo: (t) => 1.0 * nay((t - 2.7) / 0.35) * (1 - kep((t - CACH + 0.16) / 0.16) ** 2) + 0.95 * khoang(t, 6.95, 7.95, 0.2),
      sua(the, ta, vai) {
        const p = the.muc; buoc(vai, the, 'muc', ta, [[4.75, 300], [5.55, 512], [9, 512]], { nhin: 0 }); p.nhinRot = 0
        const [X, Y] = this.tip(ta), v = khoang(ta, 0.6, 2.72, 0.3); p.gx = tron(p.gx, 0.95, v); p.gy = tron(p.gy, 0.1 + (Y - 520) / 260, v); p.rot += 4 * v; tayToi(vai, the, 'muc', 'P', [X - 62, Y + 74], v, { k: 0.8, dai: 56, tr: 1 })
        // Mắt theo tờ giấy bay lên đầu mình, rụt cổ khi ngăn kéo đóng.
        const b = khoang(ta, BAY[0], CACH - 0.02, 0.25), u = kep((ta - BAY[0]) / (BAY[1] - BAY[0])); p.gx = tron(p.gx, 0.9 * (1 - u), b); p.gy = tron(p.gy, tron(-0.4, -1.1, u), b)
        p.q += 0.11 * rung(ta, CACH, 20, 6) + 0.05 * xung(ta, CACH - 0.18, CACH + 0.1); p.rot += 5 * rung(ta, CACH, 24, 6)
        // Gõ gõ lên đầu: nhớ rồi.
        const g = khoang(ta, 5.6, 6.8, 0.25), go = Math.max(0, S((ta - 5.85) * 13)) * khoang(ta, 5.85, 6.55, 0.08); p.tay.P = phaTay(p.tay.P, { c: [34 + 8 * go, -89 - 4 * go], k: 1.35, dai: 78 }, g); p.gy -= 0.5 * khoang(ta, 6.9, 7.5, 0.15)
      },
      dung(x) {
        const D = this.D, m = x.vai.muc.m, tuong = x.el(x.sau, 'g'), but = truocTay(x, 'muc'), g = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g'), dat = matDat(x.sau, 846)
        return (ta, the, { hien }) => {
          dat(hien); const p = the.muc, o = this.mo(ta), [X, Y, uv] = this.tip(ta), kb = bung(ta, D, 0.35), q = tho(m, p, ta, D), bay = kep((ta - BAY[0]) / (BAY[1] - BAY[0])), w = muot(bay)
          // Bút chì trong tay, vẽ xong thì cất đi.
          raNgoai(but, m, p, ta, D); const kbut = Math.min(kb, 1 - muot((ta - 2.5) / 0.2)); viet(but, G(X, Y, 40, kbut, mien('M0 0L-13 34H13Z', '#ecd2a4') + mien('M0 0L-5 13H5Z', M.muc) + hop(-13, 33, 13, 158, 2, M.cham) + hop(-13, 150, 13, 176, 5, M.hong)))
          const nhay = xung(ta, 2.45, 2.75), nho = giayNho(uv, nay((ta - 2.4) / 0.2), xung(ta, 3.0, 3.16)); viet(tuong, bay > 0 ? '' : G(GIAY_NHO[0], GIAY_NHO[1] - 12 * nhay, -3 + 5 * nhay + 1.2 * S(ta * 2), kb, nho))
          // Bay vòng lên trên đầu rồi chui xuống lòng ngăn, nằm sau tấm mặt ngăn.
          g.setAttribute('transform', `matrix(${m.maTran(q).map((v) => v.toFixed(4)).join(' ')})`); const A = m.vaoRieng(q, GIAY_NHO), B = [0, -96], K = [30, -186], s0 = 1 / m.s, c = 1 - w; let trong = ''
          if (bay > 0 && ta < CACH) trong = G(c * c * A[0] + 2 * c * w * K[0] + w * w * B[0], c * c * A[1] + 2 * c * w * K[1] + w * w * B[1] + 5 * muot((ta - BAY[1]) / 0.2), -3 + 22 * S(w * PI) - 360 * 0 * w, tron(s0, 0.118, w ** 1.4) * kb, nho); else if (ta > 6.9) trong = o < 0.06 ? '' : G(0, -87 - 14 * o, 0, 0.118, giayNho(1, 1, xung(ta, 7.3, 7.46)))
          viet(g, G(0, -91, 0, Math.min(1, kb * 1.0), `<g transform="translate(0 91)">${nganKeo(o, nay((ta - 4.62) / 0.3), trong)}</g>`))
          const T = m.raSan(q, [0, -92]); viet(tr, toe(T[0], T[1], (ta - CACH) / 0.38, { n: 5, r: 160, d: 78, w: 15, g0: 142, g1: 218 }) + toe(T[0], T[1], (ta - CACH) / 0.38, { n: 5, r: 160, d: 78, w: 15, g0: -38, g1: 38 }) + (ta > 5.8 ? [5.95, 6.43].map((a) => toe(...m.raSan(q, [34, -96]), (ta - a) / 0.25, { n: 4, r: 24, d: 36, w: 9, g0: -80, g1: 20 })).join('') : ''))
        }
      },
    },
  })

  /* ================= 声: đêm yên, "cạch", tai dựng lên ================= */
  const TIENG = [1.3, 3.7], NGUON = [1096, 610]
  /** Một chùm vòng sóng từ nguồn lan sang trái, tới gần tai thì tan. */
  const song1 = (u, manh) => { let s = ''; for (let i = 0; i < 3; i++) { const r = 70 + 900 * (u - i * 0.15), k = kep((r - 70) / 60) * kep((690 - r) / 170); if (r > 72 && k > 0.02) { const a = 0.52; s += `<path d="M${f(NGUON[0] - r * C(a))} ${f(NGUON[1] - r * S(a))}A${f(r)} ${f(r)} 0 0 0 ${f(NGUON[0] - r * C(a))} ${f(NGUON[1] + r * S(a))}" fill="none" stroke="${SANG_VANG}" stroke-width="${f((20 - i * 4) * manh * k)}" stroke-linecap="round"/>` } } return s }
  /** Tai mực: gốc ở (0, 0), chĩa lên. */
  const TAI = mien(outline([[-8, 3], [-10, -10], [-3, -25], [2, -28], [8, -14], [8, 3]]), M.muc) + mien(outline([[-4, -2], [-5, -10], [-1, -20], [1, -21], [4, -12], [4, -2]]), '#d98a92')
  Object.assign(CANH, {
    声: {
      lon: 5.3, dat: 944, D: 8.6, vai: { muc: { ai: 'muctinh', x: 372, them: ['mieng -33:1.7 0.7 ngang 1.95 hau 3.2 ngang 4.35 hau 5.6 ngang 8.1 0'] }, trang: { ai: 'mattrang', x: 700, y: 300, lon: 1.75 / 5.3 } },
      net: { muc: [0, 1, 2, 3, 4], trang: [5, 6] },
      dien: ['0.5 muc mat ngu 1.42', '1.95 muc mat tron 1.0', '4.3 muc mat tron 1.35', '0.5 trang mat ngu 1.4', '1.9 trang mat tron 0.7', '1.9 trang nhin phai', '3 trang mat ngu 1.3', '4.3 trang mat tron 1', '4.3 trang nhin phai', '5.8 trang nhin muc', '6.6 trang mat ngu 1.6'],
      sua(the, ta) {
        const p = the.muc; the.trang.dat = 0; the.trang.nhinRot = 0; p.nhinRot = 0; const ngu = 1 - len(ta, 1.9, 0.1); p.q += 0.045 * ngu * khoang(ta, 0.4, 9, 0.3) + 0.02 * S(ta * 2.4) * ngu
        TIENG.forEach((t, i) => { const a = t + 0.62; p.dy -= (9 + 4 * i) * xung(ta, a, a + 0.26); p.q -= 0.12 * rung(ta, a, 17, 5) })
        // Lần hai: ngả người về phía có tiếng, khum tay bên tai. Hết tiếng rồi vẫn nín thở nghe.
        const nghe = khoang(ta, 2.2, 8.1, 0.3), nga = khoang(ta, 4.75, 7.9, 0.35); p.gx = tron(p.gx, 0.95, nghe); p.gy = tron(p.gy, -0.1, nghe); p.rot += 3 * nghe + 6 * nga; const ngo = khoang(ta, 6.2, 7.1, 0.25); p.gx = tron(p.gx, -0.9, ngo); p.rot -= 7 * ngo
        p.tay.P = phaTay(p.tay.P, { c: [45, -69], k: 1.3, dai: 60 }, nga * (1 - ngo))
      },
      tai: (t) => { const a = TIENG[0] + 0.6, b = TIENG[1] + 0.6; return 0.72 * nay((t - a) / 0.22) - 0.22 * khoang(t, 3, b, 0.4) + 0.28 * nay((t - b) / 0.2) - 1 * muot((t - 8.05) / 0.35) + 0.08 * rung(t, a, 40, 5) + 0.1 * rung(t, b, 40, 5) },
      dung(x) {
        khongVien(x.vai.muc, x.vai.trang); const nen = nenKin(x.sau, DEM, 838, DEM_DAM), g = x.el(x.sau, 'g'), m = x.vai.muc.m, tai = [-1, 1].map((s) => { const e = el(m.gSau, 'g'); e.innerHTML = TAI; return [s, e] }), D = this.D, SAO = [[110, 150, 15], [300, 96, 10], [498, 190, 13], [905, 130, 13], [936, 372, 9], [92, 392, 9]]
        return (ta, the, { hien }) => {
          nen(hien); viet(g, SAO.map(([X, Y, r], i) => sao(X, Y, r * kep(hien) * (1 + 0.18 * S(ta * 1.7 + i * 2)), SANG_VANG)).join('') + TIENG.map((t, i) => { const u = ta - t; return u > 0 && u < 1.3 ? toe(1010, NGUON[1], u / 0.4, { n: 5, r: 40, d: 92, w: 20, mau: SANG_VANG, g0: 125, g1: 235 }) + song1(u, i ? 1.35 : 1) : '' }).join(''))
          const d = this.tai(ta), k = bung(ta, D, 0.25); for (const [s, e] of tai) { const nhay = 9 * S(ta * 19 + s) * khoang(ta, s > 0 ? 5.3 : 6.3, s > 0 ? 5.8 : 6.8, 0.1); e.setAttribute('transform', `translate(${s * 22} -76) scale(${n3(s * k * (0.78 + 0.62 * d))} ${n3(k * (0.78 + 0.62 * d))}) rotate(${f(tron(112, 34, d) + nhay)})`) }
        }
      },
    },
  })

  /* ================= 感: tấm thiệp vẽ nguệch ngoạc, trái tim trong ngực mẹ sáng lên ================= */
  const TIM = 'M0 5.400C-8.200-.600-6.500-6.200-3-6C-1.200-5.900 0-4.400 0-3.500C0-4.400 1.200-5.900 3-6C6.500-6.200 8.200-.600 0 5.400Z', DAP = [3.35, 4.2, 5.05, 5.9, 6.75]
  /** Tấm thiệp trẻ con vẽ bằng bút sáp: mẹ, con nắm tay nhau, trái tim, mặt trời. Tâm (0, 0), rộng 250, cao 196. */
  const THIEP = hop(-125, -98, 125, 98, 6, M.trang, 'stroke="var(--giay)" stroke-width="9" paint-order="stroke"') + vach('M-112-76L-86-70M-108-50L-86-56M-84-84L-80-66', '#efa92e', 7) + cham(-104, -72, 13, '#efa92e')
    + vach('M-46-18C-52-50-20-66-4-44C6-24 0-4-2 10M-38-20L-10-26M-40-8L-8-14M-40 4L-6-2M-44-42L-14-54', M.muc, 9) + vach('M-52 12L6 8L18 56L-64 60ZM-48 24L6 20M-54 36L10 32M-58 48L14 46', M.tia, 8) + vach('M-50-46C-66-30-62-14-68 0M2-48C16-34 12-16 20-4', M.nau, 9) + cham(-32, -30, 4.5, M.trang) + cham(-14, -32, 4.5, M.trang)
    + vach('M52 22C48-4 80-6 78 20M54 16L76 12M54 26L78 22', M.muc, 9) + vach('M46 34L84 32L90 60L42 62ZM48 46L86 44', M.hong, 7) + vach('M16 34L48 42', M.muc, 7) + G(66, -48, 8, 1, vach('M0 26C-40-4-26-32-2-14C16-36 42-10 0 26M-16-8L10 10M-6-12L16-2', '#e5493c', 8)) + vach('M-104 82Q-60 74-10 82T104 78', '#7fae72', 7)
  Object.assign(CANH, {
    感: {
      lon: 5.0, dat: 938, D: 9, vai: { me: { ai: 'mecam', x: 734, lon: 0.98, them: ['mieng -54:1.15 0.8 cuoi 2.1 hau 3.5 luon 4.75 cuoi 8.4 0', 'nuocmat 3.9 8.4 long 12 -70'] }, em: { ai: 'emgai', x: 206, y: 946, lon: 1, the: { T: 'nghi' } } },
      dien: ['0.6 em nhin me', '0.7 me nhin em', '1.9 me mat tron 0.55', '2.95 em mat vui 0.9', '3.55 me mat long 4.95', '4.7 em nhun', '5.1 em nhay 2 13', '5.1 em mat vui 1.5'],
      thiep: (t) => moc(t, [[1.0, 300, 800, 14, 0.4], [1.6, 402, 640, -5, 0.8], [2.2, 408, 634, -4, 0.82], [3.0, 430, 500, 4, 1.06], [9, 430, 500, 4, 1.06]]),
      sua(the, ta, vai) {
        const p = the.me, e = the.em, [X, Y, g, s] = this.thiep(ta), c = (a, b) => { const r = (g * PI) / 180; return [X + (a * C(r) - b * S(r)) * s, Y + (a * S(r) + b * C(r)) * s] }; p.nhinRot *= 0.4
        const dua = khoang(ta, 0.95, 2.95, 0.25); tayToi(vai, the, 'em', 'P', c(-70, 92), dua, { k: 0.5, dai: 50, tr: 1 }); e.dy -= 6 * xung(ta, 1.25, 1.75); e.q -= 0.05 * khoang(ta, 1.4, 2.9, 0.2)
        const cam = khoang(ta, 2.05, 8.5, 0.35); tayToi(vai, the, 'me', 'T', c(70, 96), cam, { k: 0.7, dai: 46, tr: 1 }); p.gx = tron(p.gx, -0.85, khoang(ta, 1.4, 8.3, 0.3)); p.gy = tron(p.gy, 0.25, khoang(ta, 1.4, 8.3, 0.3)); p.rot -= 4 * khoang(ta, 1.8, 3.4, 0.4)
        // Tay kia đặt lên ngực, ngay dưới trái tim. Mỗi nhịp tim, người mẹ khẽ phồng lên.
        p.tay.P = phaTay(p.tay.P, { c: [14, -9], k: 1.2, dai: 52, tr: 1 }, khoang(ta, 4, 8.4, 0.4)); for (const t of DAP) p.q -= 0.026 * xung(ta, t, t + 0.36); p.rot += 1.8 * S((ta - 4.8) * 2.3) * khoang(ta, 4.8, 8.3, 0.5)
      },
      dung(x) {
        boCam(x.vai.em); const D = this.D, m = x.vai.me.m, lop = truocTay(x, 'me'), tim = truocTay(x, 'me'), dat = matDat(x.sau, 840)
        return (ta, the, { hien }) => {
          dat(hien); raNgoai(lop, m, the.me, ta, D); const [X, Y, r, s] = this.thiep(ta), k = Math.min(nay((ta - 0.95) / 0.3), nay((D - 0.2 - ta) / 0.3)); viet(lop, G(X, Y, r + 1.2 * S(ta * 1.8), s * k, THIEP))
          // Trái tim sáng lên: quầng vàng nở theo từng nhịp đập.
          const a = nay((ta - DAP[0]) / 0.35) * muot((8.55 - ta) / 0.3), n = DAP.reduce((q, t) => q + xung(ta, t, t + 0.4), 0), timTo = (k, mau, them = '') => G(0, -24, 0, k, `<path d="${TIM}" fill="${mau}" ${them}/>`)
          const nhip = DAP.map((t) => { const u = (ta - t) / 0.85; return u > 0 && u < 1 ? timTo(1.8 + 2 * u, 'none', `stroke="#ffd978" stroke-width="${f(2.2 * (1 - u) * 10) / 10}"`) : '' }).join('')
          viet(tim, a < 0.02 ? '' : nhip + timTo((2.15 + 0.3 * n) * a, '#ffe08a', 'stroke="#ffe08a" stroke-width="1.6" stroke-linejoin="round"') + timTo((1.7 + 0.3 * n) * a, '#e5493c') + G(-4.4, -30, -38, a, E(0, 0, 2.4, 1.3, '#ffd9d0')))
        }
      },
    },
  })

  const { tayMem, vien } = DO_CANH
  /** Giấu tay thường khi đã có cánh tay to thay. */
  const giauTay = (p, t = 'TP') => { for (const k of t) p.tay[k] = { c: [phia(k) * 14, -38], k: 0.1, dai: 1, nghi: false } }
  const dauHoi = (x, y, k, co, g = 0, mau = M.son) => G(x, y, g, k, `<text text-anchor="middle" y="${f(co * 0.35)}" font-size="${co}" fill="${mau}" stroke="var(--giay)" stroke-width="10" paint-order="stroke" stroke-linejoin="round">?</text>`)

  /* ================= 思: chống cằm đi đi lại lại, bánh răng khựng rồi trơn ================= */
  /** Bánh răng n răng, bán kính vòng chia r, tâm (0, 0). */
  const banhRang = (n, r, mau, dam) => { const P = [], b = PI / n; for (let i = 0; i < n; i++) { const a = i * 2 * b; for (const [u, R] of [[-0.5, r - 15], [-0.3, r + 17], [0.3, r + 17], [0.5, r - 15]]) P.push([C(a + u * b) * R, S(a + u * b) * R, 5]) } return mien(goc(P), mau, 'stroke="var(--giay)" stroke-width="8" stroke-linejoin="round" paint-order="stroke"') + cham(0, 0, f(r * 0.62), dam) + cham(0, 0, f(r * 0.5), mau) + [0, 1, 2, 3].map((i) => cham(f(C(i * PI / 2 + 0.4) * r * 0.74), f(S(i * PI / 2 + 0.4) * r * 0.74), 6, dam)).join('') + cham(0, 0, f(r * 0.17), M.trang) }
  const RANG_A = banhRang(12, 104, VANG, '#b57c1f'), RANG_B = banhRang(8, 69.3, M.ngoc, '#2b655e'), KET = [2.55, 3.55]
  /** Góc quay của bánh lớn (độ): nhích từng nấc, kẹt, rồi trơn và nhanh dần. */
  const gocRang = (t) => { const a = kep(t - 0.95, 0, 1.6) / 0.4, i = Math.floor(a), v = Math.max(0, t - KET[1]); return 15 * (i + muot((a - i) / 0.45)) + 5 * S(t * 34) * khoang(t, KET[0], KET[1], 0.12) + (v < 2 ? 55 * v * v : 220 + 220 * (v - 2)) }
  Object.assign(CANH, {
    思: {
      lon: 4.95, dat: 936, D: 8.8, vai: { muc: { ai: 'mucxuc', x: 512, them: ['mieng -42:1.4 0.7 ngang 2.6 meo 3.7 ngang 6.75 cuoito 8.3 0'] } },
      dien: ['2.6 muc mat lo 0.95', '6.75 muc mat vui 1.5'],
      sua(the, ta, vai) {
        const p = the.muc; buoc(vai, the, 'muc', ta, [[0.95, 512], [2.35, 668], [3.65, 668], [4.75, 356], [4.9, 356], [5.75, 668], [5.85, 668], [6.4, 512], [9, 512]], { dai: 26 }); p.nhinRot *= 0.4
        const z = khoang(ta, 0.55, 6.6, 0.35), ket = khoang(ta, KET[0], KET[1], 0.15); p.tay.P = phaTay(p.tay.P, { c: [11, -27], k: 1.55, dai: 68, tr: 1 }, z); p.tay.T = phaTay(p.tay.T, { c: [-17, -15], k: 1.3, dai: 56, tr: 1 }, z); p.gy = tron(p.gy, 0.45, z * (1 - ket)); p.gy = tron(p.gy, -0.9, ket); p.rot += 0.9 * S(ta * 34) * ket + 3 * z
        // Nghĩ thông: đứng lại, giơ một tay lên.
        const xong = khoang(ta, 6.65, 8.3, 0.25); p.tay.P = phaTay(p.tay.P, { c: [49, -100], k: 0.7, dai: 70, chi: 1 }, xong); p.dy -= 8 * xung(ta, 6.65, 7); p.gy = tron(p.gy, -0.3, xong)
      },
      dung(x) {
        const D = this.D, m = x.vai.muc.m, dat = matDat(x.sau, 838), mon = x.el(x.sau, 'g'), g = x.el(x.sau, 'g')
        g.innerHTML = `<g>${RANG_A}</g><g>${RANG_B}</g>`; const [A, B] = g.children
        return (ta, the, { hien }) => {
          // Đi mãi nên mặt đất mòn thành một vệt.
          dat(hien); const mo = 0.2 * len(ta, 1.2, 1.2) + 0.35 * len(ta, 3.7, 1) + 0.45 * len(ta, 4.9, 0.9); viet(mon, mo * hien < 0.02 ? '' : E(512, 946, 330 * (0.45 + 0.55 * mo), 24 * mo * kep(hien), '#bda677') + E(512, 951, 300 * (0.45 + 0.55 * mo), 14 * mo * kep(hien), '#ab9465'))
          const k = Math.max(0.01, bung(ta, D, 0.5)), T = m.raSan(the.muc, [0, -124]), q = gocRang(ta), ket = khoang(ta, KET[0], KET[1], 0.12), x0 = T[0] - 48 + 3 * S(ta * 41) * ket, y0 = Math.min(236, T[1] - 146), a = -0.42, d = 173.3, g0 = (a * 180) / PI
          A.setAttribute('transform', `translate(${f(x0)} ${f(y0)}) scale(${n3(k)}) rotate(${f(q)})`)
          // Bánh nhỏ ăn khớp với bánh lớn: răng này nằm đúng vào kẽ răng kia.
          B.setAttribute('transform', `translate(${f(x0 + C(a) * d * k)} ${f(y0 + S(a) * d * k)}) scale(${n3(k)}) rotate(${f(g0 + 180 + 22.5 - (q - g0) * 1.5)})`); g.style.display = k > 0.02 ? '' : 'none'
        }
      },
    },
  })

  /* ================= 猜: kẹo nằm trong nắm tua nào ================= */
  const NAM_TREN = [520, 356], NAM_DUOI = [536, 640], CHI_VAO = 4.75, MO_RA = 5.35
  /** Nắm tua: đầu tua cuộn tròn, mo từ 0 tới 1 thì tan ra thành lòng tay. */
  const namTua = (X, Y, mo, k) => { const l = (1 - kep(mo * 1.3)) * k; return l > 0.02 ? cham(f(X), f(Y), f(50 * l), 'var(--giay)') + cham(f(X), f(Y), f(43 * l), M.muc) + G(X, Y, 0, l, vach('M4-26C-22-30-34-4-20 14C-6 30 20 22 20 4C20-10 4-14-3-4', 'var(--giay)', 5)) : '' }
  Object.assign(CANH, {
    猜: {
      lon: 4.6, dat: 928, D: 9, vai: { giau: { ai: 'mucban', x: 186, lon: 0.96, them: ['aothap lam', 'mieng -50:1.5 0.7 cuoito 2.1 cuoi 5.4 hau 6.3 cuoito 8.5 0'] }, muc: { ai: 'muctinh', x: 818, lon: 1.04, them: ['mieng -33:1.7 0.7 ngang 2.2 hau 2.8 ngang 5.5 hato 6.2 cuoito 8.5 0', 'maHong 5.8 8.5'] } },
      dien: ['0.6 giau nhin muc', '0.7 muc nhin giau', '1.35 giau mat nhayP 0.6', '5.5 muc mat sao 1.1', '6.65 muc mat vui 1.7', '6.4 giau mat vui 1.8', '5.4 giau mat tron 0.9'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.giau; p.nhinRot = 0; q.nhinRot *= 0.4; giauTay(q)
        // Giấu sau lưng rồi tráo qua tráo lại.
        const trao = khoang(ta, 1.15, 2.05, 0.15); q.rot += 6 * S((ta - 1.15) * 15) * trao; q.dy -= 4 * Math.abs(S((ta - 1.15) * 15)) * trao; q.q -= 0.05 * rung(ta, 2.1, 16, 5)
        // Nhìn nắm trên, nắm dưới, lại nắm trên. Tay suýt chỉ nhầm rồi mới đổi.
        const [n] = moc(ta, [[2.35, -0.2], [2.6, -1], [3.1, -1], [3.35, 0.9], [3.8, 0.9], [4.1, -0.9], [9, -0.9]]), z = khoang(ta, 2.2, 8.5, 0.25); p.gx = tron(p.gx, -1, z); p.gy = tron(p.gy, n, z); p.rot -= 4 * z + 3 * n * khoang(ta, 2.4, 5, 0.3)
        p.tay.P = phaTay(p.tay.P, { c: [13, -24], k: 1.4, dai: 62, tr: 1 }, khoang(ta, 2.3, 4.3, 0.3))
        const Q = moc(ta, [[3.5, 700, 690], [4.0, 656, 640], [4.2, 656, 640], [CHI_VAO - 0.1, 628, 372], [CHI_VAO + 0.08, 606, 362], [CHI_VAO + 0.25, 628, 368], [9, 628, 368]]); tayToi(vai, the, 'muc', 'T', Q, khoang(ta, 3.5, 5.75, 0.25), { k: 0.5, dai: 50, chi: 1 })
        p.dy -= 26 * xung(ta, 5.6, 5.95) + 18 * xung(ta, 6.05, 6.35); p.q += 0.08 * rung(ta, 6.35, 18, 5); const mung = khoang(ta, 5.65, 6.6, 0.2); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 44, -92], k: 0.8, dai: 62 }, mung)
      },
      dung(x) {
        const dat = matDat(x.sau, 826), t1 = tayMem(x, 'giau'), t2 = tayMem(x, 'giau'), nam = x.el(x.truoc, 'g'), keo = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g'), KEO = vien(M.hong)
        return (ta, the, { hien }) => {
          dat(hien); const cuoi = khoang(ta, 0.4, 8.7, 0.3)
          // Tay đang giơ viên kẹo khoe, giấu ra sau, rồi chìa hai nắm.
          const khoe = khoang(ta, 0.3, 1.25, 0.25), chia = khoang(ta, 2.05, 8.6, 0.28), lac = 7 * S(ta * 5) * khoang(ta, 2.4, 4.7, 0.3), mo1 = nay((ta - MO_RA) / 0.35), mo2 = nay((ta - 6.15) / 0.35)
          const A = [tron(tron(270, 420, khoe), NAM_TREN[0], chia), tron(tron(720, 420, khoe), NAM_TREN[1] + lac, chia)], B = [tron(270, NAM_DUOI[0], chia), tron(760, NAM_DUOI[1] - lac, chia)], ka = Math.max(khoe, chia) * cuoi
          t1(the, [17, -44], A, { g0: -35, g1: 0, w: [19, 16], la: 5, k: ka, xoe: mo1 * chia }); t2(the, [17, -34], B, { g0: 25, g1: 0, w: [19, 16], la: 5, k: chia * cuoi, xoe: mo2 * chia })
          viet(nam, chia > 0.5 ? namTua(A[0] + 12, A[1], mo1, kep(chia * 2 - 1)) + namTua(B[0] + 12, B[1], mo2, kep(chia * 2 - 1)) : '')
          const k1 = khoe * (ta < 1.6 ? 1 : 0), k2 = ta > MO_RA ? nay((ta - MO_RA - 0.05) / 0.3) * muot((8.7 - ta) / 0.3) : 0; viet(keo, k1 > 0.02 ? G(A[0] + 14, A[1] - 46, -14 + 6 * S(ta * 6), 1.15 * k1, KEO) : G(A[0] + 38, A[1] - 36 - 46 * xung(ta, MO_RA + 0.05, MO_RA + 0.5), -10 + 5 * S(ta * 3), 1.35 * k2, KEO))
          viet(tr, toe(A[0] + 38, A[1] - 34, (ta - MO_RA - 0.05) / 0.45, { n: 10, r: 84, d: 74, w: 13, mau: VANG }) + bui(B[0] + 40, B[1] - 16, (ta - 6.2) / 0.6, 0.9))
        }
      },
    },
  })

  /* ================= 知: hai con lắc đầu, một con giơ tay, đèn sáng ================= */
  const HIEN_HOI = 0.95, BIET = 2.95
  Object.assign(CANH, {
    知: {
      lon: 4.9, dat: 936, D: 8.6,
      vai: { a: { ai: 'mucban', x: 178, y: 922, lon: 0.76, them: ['aothap nghe', 'mieng -50:1.6 0.7 ngang 1.6 meo 3.6 hau 5 cuoi 8.1 0'] }, b: { ai: 'mucban', x: 846, y: 922, lon: 0.76, them: ['aothap lam', 'mieng -50:1.6 0.7 ngang 1.75 meo 3.7 hau 5.1 cuoi 8.1 0'] }, muc: { ai: 'muctinh', x: 512, them: [`mieng -33:1.8 0.7 ngang ${BIET} hato ${BIET + 0.7} cuoito 8.1 0`] }, den: { ai: 'bongden', x: 512, y: 334, lon: 2.35 / 4.9, rieng: 1 } },
      net: { a: [0, 1], b: [5, 6, 7], muc: [2, 3, 4] },
      dien: ['1.05 a nhin len', '1.1 b nhin len', '1.05 muc nhin len', '1.65 a mat lo 1.5', '1.8 b mat lo 1.4', '3.6 a nhin muc', '3.65 b nhin muc', '3.6 a mat tron 1', '3.65 b mat tron 1', `${BIET} muc mat tron 0.5`, `${BIET + 0.55} muc mat vui 1.7`, '5.6 muc mat vui 2.4', '3.35 den mat vui 1.6', '5.6 a mat vui 1.6', '5.7 b mat vui 1.6'],
      sua(the, ta) {
        // Hai con hai bên: lắc đầu, nhún vai.
        for (const [t, a] of [['a', 1.6], ['b', 1.75]]) { const p = the[t], z = khoang(ta, a, a + 1.6, 0.2), l = S((ta - a) * 11); p.gx = tron(p.gx, l, z); p.gy = tron(p.gy, 0.1, z); p.rot += 5 * l * z; p.nhinRot *= 0.4; for (const k of ['T', 'P']) p.tay[k] = phaTay(p.tay[k], THE_TAY.nhunvai(phia(k)), khoang(ta, a, a + 1.75, 0.25)) }
        // Con giữa: gật lia lịa, giơ tay thật cao.
        const p = the.muc, z = khoang(ta, BIET + 0.35, 5.0, 0.15) + khoang(ta, 5.7, 6.9, 0.2), n = Math.max(0, S((ta - BIET) * 13)); p.nhinRot = 0; p.q += 0.07 * n * z; p.gy = tron(p.gy, 0.1 + 1.0 * n, z); p.dy -= 16 * xung(ta, BIET, BIET + 0.35)
        const gio = khoang(ta, BIET + 0.05, 8.1, 0.22); p.tay.P = phaTay(p.tay.P, { c: [53 + 4 * S(ta * 9), -112 + 3 * Math.abs(S(ta * 9))], k: 0.55, dai: 86 }, gio)
        const d = the.den; d.hien = Math.min(nay((ta - BIET - 0.22) / 0.35), muot((8.15 - ta) / 0.3)); d.dat = 0; d.q += 0.1 * rung(ta, BIET + 0.4, 20, 5); d.dy -= 2 * S(ta * 2)
      },
      dung(x) {
        const dat = matDat(x.sau, 838), g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          dat(hien); const k = Math.min(nay((ta - HIEN_HOI) / 0.4), 1 - muot((ta - BIET - 0.08) / 0.2)); viet(tr, dauHoi(512, 210 - 26 * xung(ta, HIEN_HOI, HIEN_HOI + 0.5), k, 330, 7 * S(ta * 2.6)))
          viet(g, G(512, 212, 0, the.den.hien, tiaDen(ta)))
        }
      },
    },
  })

  /* ================= 认: gỡ bộ râu giả, hoá ra là bạn ================= */
  const GO_RAU = 4.0, LO = GO_RAU + 0.55, OM = 5.55
  const RAU = mien(outline([[0, -10], [14, -14], [27, -8], [30, 6], [24, 24], [12, 36], [0, 41], [-12, 35], [-25, 24], [-30, 6], [-27, -8], [-14, -14]]), M.de) + mien('M0 3C-3.500-3-12-5-18 1C-21 4-25 4-29 1C-27 11-16 15-8 11C-4 9-1 6 0 5C1 6 4 9 8 11C16 15 27 11 29 1C25 4 21 4 18 1C12-5 3.500-3 0 3Z', M.nau) + vach('M-14 18L-10 29M0 18V33M14 18L10 29', M.nau, 2)
  const MU_NI = mien(outline([[-47, 2, 0.6], [-30, -3], [0, -1], [30, -3], [47, 2, 0.6], [30, 9], [0, 11], [-30, 9]]), '#5f6b52') + mien(goc([[-27, 4, 3], [-24, -26, 8], [0, -22, 6], [24, -27, 8], [27, 4, 3]]), '#5f6b52') + mien('M-26.500-8Q0-3 26.500-8L27 2Q0 7-27 2Z', M.son)
  const KINH_DEN = vach('M-29-3L-22-2M22-2L29-3M-5-3Q0-6 5-3', '#3f4a55', 3.4) + doi(() => mien('M3-6H25C27 6 21 12 14 12C7 12 2 6 3-6Z', '#3f4a55', 'stroke="#aeb9bf" stroke-width="2.4" stroke-linejoin="round"') + vach('M9-2L14 5', '#9fb0ba', 2.4))
  Object.assign(CANH, {
    认: {
      lon: 5.0, dat: 930, D: 9.2, vai: { ban: { ai: 'mucban', x: 836, lon: 0.98, them: ['aothap cam', `mieng -50:1.6 ${GO_RAU} hau ${LO + 0.25} cuoito 8.6 0`] }, muc: { ai: 'muctinh', x: 236, them: [`mieng -33:1.8 0.7 ngang 2.2 meo ${GO_RAU + 0.1} hato ${GO_RAU + 1.1} cuoito 8.6 0`] } },
      dien: ['0.6 ban nhin muc', '0.9 muc nhin ban', '2.1 muc mat lo 1.35', '3.5 muc mat lo 0.45', `${GO_RAU + 0.05} muc mat tron 1`, `${LO + 0.1} ban mat tron 0.6`, `${LO + 0.8} ban mat vui 2.9`, `${GO_RAU + 1.15} muc mat vui 3`],
      sua(the, ta, vai) {
        const p = the.muc, q = the.ban; buoc(vai, the, 'ban', ta, [[0.75, 836], [2.05, 690], [OM - 0.15, 690], [OM + 0.3, 614], [10, 614]], { nhin: 0 }); buoc(vai, the, 'muc', ta, [[2.2, 236], [2.75, 316], [OM - 0.15, 316], [OM + 0.3, 398], [10, 398]], { nhin: 0 }); p.nhinRot *= 0.4; q.nhinRot *= 0.4
        // Dí mặt lại gần soi: nghiêng bên này, nghiêng bên kia.
        const soi = khoang(ta, 2.2, GO_RAU - 0.5, 0.3); p.rot += (8 + 7 * S((ta - 2.2) * 5)) * soi; p.gy = tron(p.gy, -0.35, khoang(ta, 0.9, 8.6, 0.3)); q.gx = tron(q.gx, -0.6 + 0.9 * khoang(ta, 2.6, 3.4, 0.2), khoang(ta, 0.7, OM, 0.2))
        // Nắm râu, kéo giãn, bật ra.
        const R = vai.ban.m.raSan(q, [-24, -34]), keo = kep((ta - 3.55) / (GO_RAU - 3.55)) ** 2, X = tron(R[0] - 60 * keo, 500, len(ta, GO_RAU, 0.16)), Y = tron(R[1], 520, len(ta, GO_RAU, 0.16)); tayToi(vai, the, 'muc', 'P', [X, Y], khoang(ta, 3.15, 4.95, 0.22), { k: 0.6, dai: 46, tr: 1 })
        q.rot -= 9 * keo * (1 - len(ta, GO_RAU, 0.1)); p.rot -= 5 * keo * khoang(ta, 3.5, 4.5, 0.2); q.q += 0.1 * rung(ta, GO_RAU, 20, 5); p.dy -= 20 * xung(ta, GO_RAU + 0.12, GO_RAU + 0.5); q.dy -= 14 * xung(ta, LO + 0.25, LO + 0.6)
        // Ôm nhau, lắc lư.
        const o = khoang(ta, OM, 8.6, 0.35), l = 2.6 * S((ta - OM) * 3) * o; p.rot += (5 + l) * o; q.rot += (-5 + l) * o; tayToi(vai, the, 'muc', 'P', vai.ban.m.raSan(q, [12, -40]), o, { k: 0.7, dai: 62, tr: 1 }); tayToi(vai, the, 'ban', 'T', vai.muc.m.raSan(p, [-10, -26]), o, { k: 0.7, dai: 62, tr: 1 })
        const mung = khoang(ta, LO + 0.1, OM - 0.05, 0.2); for (const [t, s] of [['T', -1], ['P', 1]]) q.tay[t] = phaTay(q.tay[t], { c: [s * 46, -84], k: 0.8, dai: 60 }, mung)
      },
      dung(x) {
        const D = this.D, dat = matDat(x.sau, 830), m = x.vai.ban.m, g = truocTay(x, 'ban'), roi = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          dat(hien); const q = the.ban, k = bung(ta, D, 0.3), gx = q.gx * 6.8, gy = q.gy * 6.4, keo = kep((ta - 3.55) / (GO_RAU - 3.55)) ** 2, het = muot((D - 0.2 - ta) / 0.3)
          viet(g, (ta >= GO_RAU ? '' : G(gx - 12 * keo, -46 + gy, 5 * keo, k, `<g stroke="var(--giay)" stroke-width="2" paint-order="stroke" stroke-linejoin="round"><g transform="scale(${n3(1 + 0.4 * keo)} 1)">${RAU}</g></g>`)) + (ta >= LO ? '' : G(gx, -67 + gy, 0, k, KINH_DEN) + G(0, -99, -5 + 5 * rung(ta, GO_RAU, 22, 5), k, MU_NI)))
          // Râu theo tay mực, rồi rơi xuống đất. Mũ và kính tự văng ra.
          let s = ''; if (ta >= GO_RAU) { const u = kep((ta - 4.75) / 0.5), [X, Y] = x.vai.muc.m.raSan(the.muc, the.muc.tay.P.c), a = u > 0 ? [500, 520] : [X, Y]; s += G(tron(a[0], 512, u), tron(a[1] + 20, 950, u * u), -30 + 8 * S(ta * 14) * (1 - u) + 26 * u, m.s * 0.86 * het, `<g transform="translate(6 -4)">${RAU}</g>`) }
          if (ta >= LO) { const v = kep((ta - LO) / 0.8); s += G(690 + 190 * v, tron(430, 938, v) - 1320 * v * (1 - v) * 0.8 - 14 * Math.abs(rung(ta, LO + 0.8, 14, 6)), 366 * v, m.s * 0.9 * het, MU_NI) + G(690 + 60 * v, tron(560, 968, v) - 1100 * v * (1 - v), -350 * v, m.s * 0.86 * het, KINH_DEN) } viet(roi, s)
          viet(tr, toe(...m.raSan(q, [-6, -46]), (ta - GO_RAU) / 0.35, { n: 9, r: 90, d: 86, w: 14 }))
        }
      },
    },
  })

  /* ================= 识: đường nối mờ đứt thành đường liền sáng ================= */
  const MOI = 1.9, NHAN = 4.0, GHE_LON = 4.35, NGOI_Y = 918 - 40 * GHE_LON
  Object.assign(CANH, {
    识: {
      lon: 4.2, dat: 918, D: 9, vai: { ghe: { ai: 'ghedai', x: 512, lon: GHE_LON / 4.2 }, b: { ai: 'mucban', x: 836, y: NGOI_Y, lon: 0.98, them: ['aothap lam', `mieng -50:1.6 0.7 ngang ${MOI + 0.9} hau ${NHAN + 0.2} cuoi ${NHAN + 1.2} cuoito 8.4 0`] }, muc: { ai: 'muctinh', x: 188, y: NGOI_Y, lon: 1.04, them: [`mieng -33:1.8 0.7 ngang ${MOI} cuoi ${NHAN + 0.5} cuoito 8.4 0`, 'maHong 5 8.4'] } },
      net: { ghe: [2, 3], b: [4, 5, 6], muc: [0, 1] },
      dien: ['0.5 muc nhin trai', '0.55 b nhin phai', '1.2 muc nhin b', '2.6 b nhin muc', '2.7 b mat tron 0.8', `${NHAN + 0.65} muc mat vui 1.6`, `${NHAN + 0.9} b mat vui 1.5`, '6.7 muc mat vui 1.6', '6.8 b mat vui 1.5', `${NHAN + 0.6} ghe mat vui 3.6`, '1.3 ghe nhin trai', '2.8 ghe nhin phai', '3.6 ghe nhin ta'],
      sua(the, ta, vai) {
        nin(vai.ghe.m, the.ghe, ta, this.D, 0); const p = the.muc, q = the.b
        // Nhích lại gần từng nhịp trên ghế.
        const xich = (a) => muot((ta - a) / 0.3), d1 = 62 * xich(MOI - 0.45) + 62 * xich(MOI + 0.05), d2 = 44 * xich(NHAN - 0.7) + 40 * xich(NHAN + 0.9), ve = 1 - len(ta, 8.6, 0.35); p.dx += (d1 * ve) / vai.muc.m.s; q.dx -= (d2 * ve) / vai.b.m.s; p.dy -= 5 * (xung(ta, MOI - 0.45, MOI - 0.15) + xung(ta, MOI + 0.05, MOI + 0.35)); q.dy -= 5 * (xung(ta, NHAN - 0.7, NHAN - 0.4) + xung(ta, NHAN + 0.9, NHAN + 1.2))
        for (const [v, k] of [[p, 0], [q, 2]]) { v.dat = 0; v.nhinRot *= 0.4; v.chan = (i, [x, y]) => [x * 0.86 + 3.5 * S(ta * 3.2 + i * 0.5 + k) * khoang(ta, NHAN + 0.6, 8.6, 0.4), y + 7] }
        // Viên kẹo từ tay này sang tay kia.
        const K = this.keo(ta), dua = khoang(ta, MOI + 0.35, NHAN + 0.55, 0.35), lay = khoang(ta, NHAN - 0.45, 8.5, 0.35); tayToi(vai, the, 'muc', 'P', [K[0] - 46, K[1] + 14], dua, { k: 0.7, dai: 48, tr: 1 }); tayToi(vai, the, 'b', 'T', [K[0] + 46, K[1] + 14], lay, { k: 0.7, dai: 48, tr: 1 }); p.rot += 5 * dua
        p.tay.P = phaTay(p.tay.P, { c: [50 + 9 * S(ta * 11), -84], k: 0.9, dai: 58 }, khoang(ta, 5.6, 7.3, 0.25))
      },
      keo: (t) => { const [a, b] = moc(t, [[MOI + 0.35, 396, 640], [MOI + 0.9, 498, 604], [NHAN, 498, 604], [NHAN + 0.65, 618, 610], [9, 618, 610]]); return [a, b + 3 * S(t * 3)] },
      dung(x) {
        const g = x.el(x.truoc, 'g'), keo = truocTay(x, 'muc'), m = x.vai.muc.m, dat = matDat(x.sau, 836), KEO = vien(M.hong)
        return (ta, the, { hien }) => {
          dat(hien); raNgoai(keo, m, the.muc, ta, this.D); const [X, Y] = this.keo(ta), kk = nay((ta - MOI - 0.3) / 0.35) * muot((8.6 - ta) / 0.3); viet(keo, G(X, Y, -8 + 4 * S(ta * 4), 1.2 * kk, KEO))
          const A = m.raSan(the.muc, [2, -129]), B = x.vai.b.m.raSan(the.b, [-2, -129]), d = `M${f(A[0])} ${f(A[1])}Q512 ${f(Math.min(A[1], B[1]) - 210)} ${f(B[0])} ${f(B[1])}`, k = kep((ta - 0.6) / 0.6) * muot((8.6 - ta) / 0.35), u = muot((ta - NHAN - 0.35) / 0.8)
          let s = k < 0.02 ? '' : `<g opacity="${f((1 - u) * 60) / 100}">${duongDut(d, k, { mau: '#9c8763', w: 9, net: 20, ho: 26 })}</g>`
          if (u > 0.01 && k > 0.02) { const day = (mau, w) => `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${f(w * k)}" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(u * 100)} 200"/>`; s += day('#f7dc8c', 38 * (1 + 0.16 * S(ta * 5))) + day('#efa92e', 17); const q = doDuong(d), w = ((ta - NHAN) * 0.55) % 1; if (u >= 1) for (const o of [w, (w + 0.5) % 1]) { const P = q.tai(q.L * o); s += sao(P[0], P[1], 34 * S(o * PI) * k, M.trang) } }
          viet(g, s)
        }
      },
    },
  })
}
