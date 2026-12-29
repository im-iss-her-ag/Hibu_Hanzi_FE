/* CHỮ TRỪU TƯỢNG · 41. Thời gian, thứ tự (第 tới 历)   (giao-viec-18.md)
   Mẻ 3: 第 序 初 始 终 原 现 久 永 迟 · Mẻ 4: 预 继 续 延 止 毕 完 成 史 历 */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, nin, datChan } = DO_CANH.tien, { toe, duongDut, so, vetGio } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const dut = (d, mau, w, a, b) => net(d, mau, w).replace('stroke-linecap="round"', `stroke-linecap="round" stroke-dasharray="${a} ${b}"`)
  const nhayDo = (a, b) => { const s = nhapDo(a, b); return (t) => kep((s(t) - 0.35) * 4) }
  const anTay = (p, t) => { p.tay[t] = { c: [phia(t) * 14, -38], k: 0.1, dai: 1, nghi: false } }
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const qua = (Q, n = 9) => { const P = [Q[0]]; for (let i = 0; i < Q.length - 1; i++) { const a = Q[i - 1] ?? Q[i], b = Q[i], c = Q[i + 1], d = Q[i + 2] ?? c; for (let j = 1; j <= n; j++) { const u = j / n; P.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u))) } } return P }
  /** Một xúc tu vẽ tay qua các điểm Q (toạ độ sân), có viền giấy. Dùng nó thì phải anTay() tua gốc trong sua(). */
  const tua = (Q, k = 1, w = [25, 15], mau = 'var(--muc)', vien = 12) => {
    if (k < 0.04) return ''
    const P = qua(Q), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    const het = L.at(-1) * Math.min(1, k), Qs = P.filter((_, i) => L[i] <= het), T = [], R = []
    if (Qs.length < 2) return ''
    Qs.forEach((q, i) => { const a = Qs[Math.max(0, i - 1)], b = Qs[Math.min(Qs.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / h, ty = (b[1] - a[1]) / h, W = tron(w[0], w[1], L[i] / (het || 1)); T.push([q[0] - ty * W, q[1] + tx * W]); R.push([q[0] + ty * W, q[1] - tx * W]) })
    const d = 'M' + [...T, ...R.reverse()].map(([a, b]) => `${f(a)} ${f(b)}`).join('L') + 'Z', dau = (q, r, m) => cham(f(q[0]), f(q[1]), r, m)
    return (vien ? mien(d, GIAY, `stroke="${GIAY}" stroke-width="${vien}" stroke-linejoin="round"`) + dau(Qs.at(-1), w[1] + vien / 2, GIAY) : '') + mien(d, mau) + dau(Qs.at(-1), w[1], mau) + dau(Qs[0], w[0], mau)
  }
  const tronD = (A, B, u) => A.map((a, i) => [tron(a[0], B[i][0], u), tron(a[1], B[i][1], u)])
  const rad = (g) => (g * PI) / 180
  /** Nội suy theo mốc [[giây, giá trị], …], mỗi đoạn êm hai đầu. */
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const [a, x] = K[i], [b, y] = K[i + 1]; return tron(x, y, muot((t - a) / (b - a))) }
  const pha = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), kep(u))).toString(16).padStart(2, '0')).join('')
  const tiaLoe = (x, y, r, m = '#f2b632', w = 12) => net([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * PI) / 4; return `M${f(x + C(a) * r)} ${f(y + S(a) * r)}L${f(x + C(a) * (r + 34))} ${f(y + S(a) * (r + 34))}` }).join(''), m, w)
  const ngoiSao = (x, y, r, m = '#f2b632') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, m))

  /* ================= 第: ba bậc bằng nhau, huy chương số 1, 2, 3 ================= */
  const BUC = [216, 512, 808], BUC_Y = 786, TRAO = [1.2, 2.6, 4.0], DEM = [5.5, 6.15, 6.8], TEN = ['mot', 'hai', 'ba']
  const lenBuc = (i, t) => kep((t - 0.2 - i * 0.28) / 0.45)
  CANH.第 = {
    lon: 3.6, dat: 978, D: 8.2,
    vai: Object.fromEntries(TEN.map((k, i) => [k, { ai: 'muctinh', x: BUC[i], them: [`aomau ${['cam', 'ngoc', 'cham'][i]}`, `mieng 0 cuoi ${TRAO[i] + 0.2} cuoito ${TRAO[i] + 1.3} cuoi 8.2`] }])),
    dien: ['1.0 hai nhin mot', '1.0 ba nhin mot', '2.4 mot nhin hai', '2.4 ba nhin hai', '3.8 mot nhin ba', '3.8 hai nhin ba', '4.9 mot nhin ta', '4.9 hai nhin ta', '4.9 ba nhin ta'],
    sua(the, ta, vai) {
      TEN.forEach((k, i) => {
        const p = the[k], m = vai[k].m, u = lenBuc(i, ta); m.y = tron(978, BUC_Y, u) - 110 * S(u * PI)
        p.q += 0.14 * rung(ta, 0.65 + i * 0.28, 19, 6) - 0.07 * S(u * PI)
        // Nhận huy chương: nhún, mắt cười.
        p.q += 0.13 * rung(ta, TRAO[i] + 0.3, 20, 6); if (ta > TRAO[i] + 0.3 && ta < TRAO[i] + 1.3) p.mat = 'vui'
        if (ta > TRAO[i] - 0.5 && ta < TRAO[i] + 0.25) { p.gx = 0; p.gy = -1; p.mat = 'tron' }
        const n = xung(ta, DEM[i], DEM[i] + 0.5); p.dy -= 30 * n; p.q += 0.1 * rung(ta, DEM[i] + 0.5, 20, 7); if (n > 0.1) p.mat = 'vui'
        if (ta > 7.45) p.mat = 'vui'
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), nd = TEN.map((k) => DO_CANH.nhuom(x, k, M.son))
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = hop(-20, 986, 1044, 1044, 0, '#c9b08a')
        BUC.forEach((X, i) => {
          const sang = (ta > TRAO[i] + 0.3 && ta < TRAO[i] + 1.3) || (ta > DEM[i] && ta < DEM[i] + 0.55)
          s += hop(X - 138, BUC_Y, X + 138, 988, 16, sang ? '#f6cf5a' : '#cfae7c', VN) + hop(X - 138, BUC_Y, X + 138, BUC_Y + 30, 12, sang ? '#ffe28a' : '#e6cc9c') + so(X, BUC_Y + 116, String(i + 1), 132, '#5b3a1c')
        })
        sau(mo(h, s))
        let o = ''
        TEN.forEach((k, i) => {
          nd[i](nhayDo(TRAO[i] + 0.32, TRAO[i] + 1.3)(ta))
          const m = x.vai[k].m, p = the[k], roi = kep((ta - TRAO[i]) / 0.32); if (ta < TRAO[i]) return
          const [cx, cy] = m.raSan(p, [0, -12]), nhun = 24 * S(kep((ta - TRAO[i] - 0.32) / 0.25) * PI), X = cx, Y = roi < 1 ? tron(-90, cy, roi * roi) : cy - nhun
          if (roi >= 1) for (const q of [-1, 1]) { const [a, b] = m.raSan(p, [q * 25, -38]); o += net(`M${f(a)} ${f(b)}L${f(X + q * 24)} ${f(Y - 44)}`, M.trang, 24) + net(`M${f(a)} ${f(b)}L${f(X + q * 24)} ${f(Y - 44)}`, M.son, 11) }
          o += cham(f(X), f(Y), 66, '#f2b632', `stroke="${GIAY}" stroke-width="10"`) + `<circle cx="${f(X)}" cy="${f(Y)}" r="50" fill="none" stroke="#c8851c" stroke-width="7"/>` + so(X, Y, String(i + 1), 86, '#5b3a1c')
          o += toe(X, Y, (ta - TRAO[i] - 0.3) / 0.4, { n: 9, r: 76, d: 66, w: 14, mau: '#f2b632' })
          if (ta > DEM[i] && ta < DEM[i] + 0.55) o += tiaLoe(X, Y, 82)
        })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 序: bốn thẻ số tự xếp thành 1 2 3 4 ================= */
  const O_THE = [137, 387, 637, 887], SO_THE = ['3', '1', '4', '2']
  const theSo = (so0, mau) => vat(`Thẻ số ${so0}`, 96, 108, goc([[-48, 0, 14], [-48, -108, 14], [48, -108, 14], [48, 0, 14]]), { x: 15, y: -86, to: 1.7 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -36], ve: hop(-38, -68, 38, -8, 10, M.trang) + so(0, -38, so0, 60, M.muc) },
  ], { mau: { mau } })
  const MAU_THE = [M.cam, M.ngoc, M.cham, '#86599c']
  SO_THE.forEach((s, i) => { NHAN_VAT[`theso41_${s}`] = theSo(s, MAU_THE[i]) })
  /** Ba lần đổi chỗ: [giây bắt đầu, thẻ đi sang phải, thẻ đi sang trái]. */
  const DOI = [[1.7, 0, 1], [2.75, 0, 3], [3.8, 2, 0]]
  /** Thẻ thứ i ở đâu: [x, lệch dọc, đang chạy]. */
  const choThe = (i, t) => {
    const o = [0, 1, 2, 3]; let X = O_THE[i], Y = 0, chay = 0
    for (const [t0, a, b] of DOI) {
      const u = (t - t0) / 0.85, oa = o[a], ob = o[b]
      if (u <= 0) break
      const e = muot(u)
      if (i === a) { X = tron(O_THE[oa], O_THE[ob], e); Y = u < 1 ? -290 * S(e * PI) : 0; chay = u < 1 ? 1 : 0 }
      if (i === b) { X = tron(O_THE[ob], O_THE[oa], e); Y = u < 1 ? 262 * S(e * PI) : 0; chay = u < 1 ? 1 : 0 }
      o[a] = ob; o[b] = oa
    }
    return [X, Y, chay]
  }
  const THU_TU = [1, 3, 0, 2], DIEM = [5.6, 6.0, 6.4, 6.8]
  CANH.序 = {
    lon: 2.3, dat: 652, D: 8,
    vai: Object.fromEntries(SO_THE.map((s, i) => ['s' + s, { ai: `theso41_${s}`, x: O_THE[i] }])),
    dien: ['0.5 s3 nhin s1', '0.6 s1 nhin s3', '0.7 s4 nhin s2', '0.8 s2 nhin s4', '1.05 s1 nhin s4', '1.15 s4 nhin s1', '1.1 s3 nhin trai', '1.2 s2 nhin trai', '0.55 s1 mat tron 0.9', '0.75 s4 mat cham 0.9', '4.7 s1 nhin ta', '4.7 s2 nhin ta', '4.7 s3 nhin ta', '4.7 s4 nhin ta', '4.75 s1 mat vui 3.2', '4.75 s2 mat vui 3.2', '4.75 s3 mat vui 3.2', '4.75 s4 mat vui 3.2'],
    sua(the, ta, vai) {
      SO_THE.forEach((s, i) => {
        const k = 's' + s, p = the[k], m = vai[k].m, [X, Y, chay] = choThe(i, ta); nin(m, p, ta, this.D, 0); m.x = X; p.dat = 0; p.nhinRot = 0
        m.y = 652 + Y - 26 * chay * Math.abs(S(ta * 17)); if (chay) { p.gx = Y < 0 ? 1 : -1; p.gy = 0; p.rot += Y < 0 ? 8 : -8 }
        // Dậm chân khi đã thẳng hàng, rồi điểm danh.
        p.q += 0.11 * (rung(ta, 4.82, 20, 6) + rung(ta, 5.12, 20, 6))
        const j = THU_TU.indexOf(i), n = xung(ta, DIEM[j], DIEM[j] + 0.45); m.y -= 96 * n; p.q -= 0.06 * n; p.q += 0.11 * rung(ta, DIEM[j] + 0.45, 20, 7)
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = hop(-20, 728, 1044, 1044, 0, '#d9c6a2') + net('M-20 728H1044', '#b79c74', 8)
        SO_THE.forEach((v, i) => {
          const m = x.vai['s' + v].m, [X, Y, chay] = choThe(i, ta), y = m.y, day = xung(ta, 4.7, 5.0) + xung(ta, 5.0, 5.3)
          s += E(f(X), 728 + Math.max(0, Y), f(70 - Math.min(30, (652 + Math.max(0, Y) - y) * 0.3)), 11, '#b79c74')
          const buoc = chay ? S(ta * 17) : 0
          for (const q of [-1, 1]) { const chan = q * buoc * 30, nhac = chay ? Math.max(0, q * C(ta * 17)) * 26 : (q < 0 ? day * 16 : 0); s += net(`M${f(X + q * 44)} ${f(y - 8)}Q${f(X + q * 56 + chan * 0.4)} ${f(y + 30)} ${f(X + q * 42 + chan)} ${f(y + 68 - nhac)}h${q * 24}`, M.muc, 19) }
        })
        sau(mo(h, s))
        let o = ''
        const k = muot((ta - 4.95) / 0.55)
        if (k > 0.01) { const den = tron(90, 934, k); o += net(`M90 868H${f(den)}`, M.son, 15) + net(`M${f(den - 40)} 836L${f(den + 6)} 868L${f(den - 40)} 900`, M.son, 15) }
        SO_THE.forEach((v, i) => { const j = THU_TU.indexOf(i); if (ta > DIEM[j] && ta < DIEM[j] + 0.5) { const m = x.vai['s' + v].m; o += tiaLoe(m.x, m.y - 124, 160, '#f2b632', 14) } })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 初: ô đầu tiên của tờ lịch, trăng non ================= */
  const LI = { x: 356, y: 946, w: 612, h: 690, cot: 84, hang: 100 }
  const o1 = [LI.x - 3.5 * LI.cot + LI.cot / 2, LI.y - 530 + LI.hang / 2]
  NHAN_VAT.lich41 = vat('Tờ lịch tháng trống', LI.w, LI.h, goc([[-306, 0, 18], [-306, -690, 18], [306, -690, 18], [306, 0, 18]]), { x: 62, y: -612, to: 4.2 }, () => [
    { lop: 'sau', thu: 0, goc: [0, -700], ve: [-190, 190].map((X) => hop(X - 14, -722, X + 14, -664, 14, '#5d6670', VN)).join('') },
    { lop: 'ao', thu: 0, goc: [0, -280], ve: hop(-300, -550, 300, -8, 8, M.trang) + net(Array.from({ length: 8 }, (_, i) => `M${-294 + i * 84} -530V-30`).join('') + Array.from({ length: 6 }, (_, j) => `M-294 ${-530 + j * 100}H294`).join(''), '#b7ae9c', 6) },
  ], { mau: { mau: M.cham } })
  CANH.初 = {
    lon: 2.9, dat: 946, D: 7.8,
    vai: { lich: { ai: 'lich41', x: LI.x, lon: 1 / 2.9 }, muc: { ai: 'muctinh', x: 852, y: 950, them: ['mieng 0 cuoi 3.5 hau 4.4 cuoito 6 cuoi 7.8'] } },
    dien: ['0.75 lich nhin xuongtrai', '2.0 lich nhin trenphai', '0.8 muc nhin trai', '2.1 muc nhin len', '6.0 muc nhin trai', '6.1 lich nhin xuongtrai', '6.9 muc nhin ta', '7.0 lich nhin ta', '0.9 lich mat vui 0.9', '3.6 lich mat vui 1.6'],
    sua(the, ta, vai) {
      const p = the.muc, l = the.lich; nin(vai.lich.m, l, ta, this.D, 0); l.dat = 0; l.nhinRot = 0
      l.q += 0.025 * rung(ta, 0.82, 20, 6)
      const ng = khoang(ta, 2.2, 6.0, 0.4); p.gy = tron(p.gy, -1, ng); p.gx = tron(p.gx, 0.1, ng); p.rot -= 4 * ng; p.q -= 0.03 * ng; if (ta > 3.4 && ta < 5.9) p.mat = ta > 4.4 && ta < 5.9 ? 'sao' : 'tron'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = hop(-20, 952, 1044, 1044, 0, '#c9b08a')
        s += hop(706, 70, 998, 500, 40, '#34446b') + [[748, 130, 9], [962, 176, 7], [760, 420, 7], [952, 402, 10], [920, 108, 6]].map(([a, b, r], i) => ngoiSao(a, b, r * (1.6 + 0.5 * S(ta * 3 + i)), M.trang)).join('')
        // Trăng non: đĩa mờ, rồi một vệt cong mảnh vẽ dần từ trên xuống.
        s += cham(846, 282, 112, '#3f507a')
        const k = muot((ta - 2.0) / 1.3)
        if (k > 0.02) {
          const N = 30, ng = [], tr = []
          for (let i = 0; i <= N * k; i++) { const u = i / N, a = rad(-84 + 168 * u), w = 36 * S(u * PI) + 3; ng.push(`${f(846 + C(a) * 112)} ${f(282 + S(a) * 112)}`); tr.unshift(`${f(846 + C(a) * (112 - w))} ${f(282 + S(a) * (112 - w * 0.2))}`) }
          s += mien(`M${[...ng, ...tr].join('L')}Z`, '#fff1b8')
          if (k < 0.99) { const a = rad(-84 + 168 * k); s += ngoiSao(846 + C(a) * 102, 282 + S(a) * 108, 30, M.trang) }
        }
        sau(mo(h, s))
        let o = ''
        const [a, b] = o1, z = nay((ta - 0.8) / 0.4)
        if (z > 0.01) {
          const n = 1 + 0.4 * z, nh = nhayDo(0.85, 2.0)(ta)
          o += G(a, b, 0, n, hop(-40, -48, 40, 48, 10, nh > 0.5 || ta > 2 ? M.son : '#e06a55', `stroke="${GIAY}" stroke-width="9"`) + so(0, 0, '1', 82, M.trang))
          if (ta < 3.2) { const u = ((ta - 0.85) % 0.5) / 0.5; o += `<rect x="${f(a - 56 - 40 * u)}" y="${f(b - 66 - 40 * u)}" width="${f(112 + 80 * u)}" height="${f(132 + 80 * u)}" rx="24" fill="none" stroke="${M.son}" stroke-width="${f(12 * (1 - u))}"/>` }
          o += toe(a, b, (ta - 0.82) / 0.45, { n: 9, r: 74, d: 74, w: 14, mau: M.son })
        }
        // Ô thứ hai chỉ hé một dấu mờ.
        const m2 = muot((ta - 6.15) / 0.6)
        if (m2 > 0.01) o += mo(0.34 * m2, so(a + LI.cot + 9, b + 1, '2', 72, M.muc)) + mo(0.6 * m2, `<rect x="${f(a + LI.cot - 28)}" y="${f(b - 40)}" width="74" height="82" rx="10" fill="none" stroke="#8f8a80" stroke-width="6" stroke-dasharray="14 14"/>`)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 始 và 终: rạp phim, thanh tiến trình ================= */
  /** Viền tròn tâm (0, cy) bán kính r, chỉ dùng C. */
  const tron4 = (r, cy) => { const k = r * 0.5523; return `M0 ${cy - r}C${k} ${cy - r} ${r} ${cy - k} ${r} ${cy}C${r} ${cy + k} ${k} ${cy + r} 0 ${cy + r}C${-k} ${cy + r} ${-r} ${cy + k} ${-r} ${cy}C${-r} ${cy - k} ${-k} ${cy - r} 0 ${cy - r}Z` }
  NHAN_VAT.nutchay41 = vat('Nút phát có mắt', 196, 196, tron4(98, -98), { x: 34, y: -146, to: 2.6 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -74], ve: mien(goc([[-30, -112, 9], [52, -68, 9], [-30, -24, 9]]), M.trang) },
  ], { mau: { mau: M.ngoc }, mauMat: M.trang })
  const BAR = { x0: 190, x1: 846, y: 892 }
  const manh = { x0: 260, x1: 920, y0: 204, y1: 548 }
  /** Cuộn phim quay góc g. */
  const cuon = (x, y, g) => G(x, y, g, 1, cham(0, 0, 92, '#43505a', `stroke="${GIAY}" stroke-width="9"`) + cham(0, 0, 68, '#8d999c') + [0, 72, 144, 216, 288].map((a) => cham(f(C(rad(a)) * 42), f(S(rad(a)) * 42), 19, '#43505a')).join('') + cham(0, 0, 13, M.trang))
  /** Hình đang chiếu: trời, mặt trời, đồi trôi, chim bay. u: giây phim. */
  const phim = (u) => {
    const { x0, x1, y0, y1 } = manh, d = (u * 90) % 360
    let s = hop(x0, y0, x1, y1, 6, '#bfe0ee') + cham(x0 + 130, y0 + 96, 48, '#f2b632')
    for (let i = -1; i < 3; i++) { const X = x0 + i * 360 + 360 - d; const a = Math.max(x0, X - 230), b = Math.min(x1, X + 230); if (b - a > 40) s += `<path d="M${f(a)} ${y1 - 6}Q${f((a + b) / 2)} ${f(y1 - 230 * Math.min(1, (b - a) / 460) - 40)} ${f(b)} ${y1 - 6}Z" fill="#7fae6a"/>` }
    s += hop(x0, y1 - 74, x1, y1, 0, '#5b8a4c')
    const bx = x0 + 70 + ((u * 120) % (x1 - x0 - 140)), by = y0 + 130 + 18 * S(u * 3), v = 20 * S(u * 11)
    s += net(`M${f(bx - 34)} ${f(by - v)}Q${f(bx - 16)} ${f(by - 12)} ${f(bx)} ${f(by)}Q${f(bx + 16)} ${f(by - 12)} ${f(bx + 34)} ${f(by - v)}`, M.muc, 10)
    return s
  }
  const rap = (x, ta, goc0, trong) => {
    const { x0, x1, y0, y1 } = manh
    let s = hop(-20, 768, 1044, 1044, 0, '#cbb28a') + hop(-20, 760, 1044, 786, 0, '#8a5a30')
    s += net(`M380 130L${x0 + 30} ${y0}M800 130L${x1 - 30} ${y0}`, '#2c2622', 24) + dut(`M380 130L${x0 + 30} ${y0}M800 130L${x1 - 30} ${y0}`, '#e8e0d0', 9, 8, 20)
    s += cuon(380, 114, goc0) + cuon(800, 114, goc0 * 0.9 + 30)
    s += hop(x0 - 26, y0 - 26, x1 + 26, y1 + 26, 20, '#2c2622', VN) + trong
    return s
  }
  /** Thanh tiến trình, chấm ở p (0..1); vach: 0 vạch đầu hay 1 vạch cuối đang nháy đỏ (do: độ đỏ). */
  const thanh = (p, vach, doDam) => {
    const { x0, x1, y } = BAR, X = tron(x0, x1, p)
    let s = hop(x0 - 22, y - 30, x1 + 22, y + 30, 30, M.trang, `stroke="#8a7a62" stroke-width="7"`) + (p > 0.005 ? hop(x0 - 4, y - 14, X, y + 14, 14, M.cam) : '')
    for (const [i, v] of [[0, x0], [1, x1]]) { const d = vach === i ? doDam : 0; s += hop(v - 13 - 5 * d, y - 68 - 8 * d, v + 13 + 5 * d, y + 68 + 8 * d, 10, d > 0.5 ? M.son : M.muc, `stroke="${GIAY}" stroke-width="6"`) }
    s += cham(f(X), y, 50, '#f2b632', `stroke="${M.muc}" stroke-width="10"`) + cham(f(X), y, 18, M.trang)
    return s
  }
  const BAM0 = 1.6
  CANH.始 = {
    lon: 2.9, dat: 768, D: 8,
    vai: { muc: { ai: 'muctinh', x: 152 }, nut: { ai: 'nutchay41', x: 478, y: 756, lon: 1 / 2.9 } },
    dien: ['0.3 muc nhin nut', '0.4 nut nhin muc', '1.75 muc nhin trenphai', '1.9 nut nhin len', '3.5 muc mat sao 0.9', '5.0 muc nhin xuongphai', '5.2 nut nhin xuong', '6.4 muc nhin ta', '6.5 nut nhin ta', '6.4 muc mat vui 1.6', '6.5 nut mat vui 1.5'],
    sua(the, ta, vai) {
      const p = the.muc, b = the.nut; nin(vai.nut.m, b, ta, this.D, 0); b.nhinRot = 0
      // Nút háo hức nhấp nhổm trước khi được bấm.
      const hau = khoang(ta, 0.4, 1.35, 0.2), nh = Math.abs(S(ta * 9)) * hau; b.dy -= 6 * nh; b.q -= 0.05 * nh - 0.03 * hau; if (hau > 0.5) b.mat = 'tron'
      b.q += 0.2 * khoang(ta, BAM0, BAM0 + 0.18, 0.05) + 0.14 * rung(ta, BAM0 + 0.2, 20, 7); if (ta > BAM0 && ta < BAM0 + 0.6) b.mat = 'chat'
      const v = muot((ta - 1.3) / 0.3) * (1 - muot((ta - 2.2) / 0.4)); if (v > 0.02) anTay(p, 'P')
      p.rot += 7 * khoang(ta, BAM0, 2.0, 0.12); p.q += 0.08 * rung(ta, BAM0, 19, 6)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, B = x.vai.nut.m
      return (ta, the, { hien }) => {
        const h = kep(hien), { x0, x1, y0, y1 } = manh, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
        const tien = 0.2 * muot((ta - 1.8) / 3.2) + 0.025 * kep((ta - 5) / 3)
        let trong = hop(x0, y0, x1, y1, 6, '#4a4550')
        if (ta >= 1.8 && ta < 3.45) {
          const k = Math.floor((ta - 1.8) / 0.55), u = (ta - 1.8) / 0.55 - k
          trong = hop(x0, y0, x1, y1, 6, '#f3ead6') + `<circle cx="${cx}" cy="${cy}" r="150" fill="none" stroke="#5d5348" stroke-width="12"/>` + `<path d="M${cx} ${cy}V${cy - 150}" stroke="#5d5348" stroke-width="12" stroke-linecap="round" transform="rotate(${f(360 * u)} ${cx} ${cy})"/>` + G(cx, cy, 0, 0.7 + 0.3 * nay(u * 2.4), cham(0, 0, 104, '#f3ead6') + so(0, 0, String(Math.max(1, 3 - k)), 200, M.muc))
        } else if (ta >= 3.45) trong = phim(ta - 3.45)
        const quay = 320 * (Math.max(0, ta - 1.8) - 0.25 * (1 - Math.exp(-Math.max(0, ta - 1.8) * 4)))
        let s = rap(x, ta, quay, trong) + thanh(tien, 0, nhayDo(1.8, 4.2)(ta)) + so(84, BAR.y, '0', 120, nhayDo(1.8, 4.2)(ta) > 0.5 ? M.son : M.muc)
        sau(mo(h, s))
        let o = ''
        const v = muot((ta - 1.3) / 0.3) * (1 - muot((ta - 2.2) / 0.4)), p = the.muc
        if (v > 0.02) {
          const lun = 30 * khoang(ta, BAM0, 2.0, 0.08), dich = [B.x - 96, 594 + lun]
          const nghi = [m.raSan(p, [23, -37]), m.raSan(p, [34, -38]), m.raSan(p, [42, -31]), m.raSan(p, [43, -22]), m.raSan(p, [41, -13])]
          const bam = [m.raSan(p, [23, -37]), m.raSan(p, [42, -50]), m.raSan(p, [56, -66]), [dich[0] - 14, dich[1] - 40], [dich[0] + 40, dich[1] - 6 - 70 * xung(ta, 1.3, BAM0)]]
          o += tua(tronD(nghi, bam, v), 1, [23, 17])
        }
        const tach = (ta - BAM0) / 0.4
        o += toe(B.x - 56, 588, tach, { n: 8, r: 40, d: 70, w: 14, mau: '#f2b632', g0: 160, g1: 380 })
        if (ta > 1.8 && ta < 3) o += toe(BAR.x0, BAR.y, (ta - 1.8) / 0.5, { n: 9, r: 66, d: 70, w: 14, mau: M.son, g0: 180, g1: 360 })
        ve(mo(h, o))
      }
    },
  }

  const CHAM_CUOI = 2.9
  CANH.终 = {
    lon: 2.9, dat: 768, D: 8,
    vai: { muc: { ai: 'muctinh', x: 152 }, nut: { ai: 'nutchay41', x: 854, y: 756, lon: 1 / 2.9 } },
    dien: ['0.3 muc nhin trenphai', '0.3 nut nhin trai', '2.1 muc nhin xuongphai', '2.9 nut nhin xuong', '3.5 muc nhin len', '3.6 nut nhin len', '5.4 muc nhin ta', '5.5 nut nhin trai', '2.9 nut mat tron 0.6', '7.0 nut mat ngu 1'],
    sua(the, ta, vai) {
      const p = the.muc, b = the.nut; nin(vai.nut.m, b, ta, this.D, 0); b.nhinRot = 0
      b.q += 0.12 * rung(ta, CHAM_CUOI, 19, 6) + 0.05 * len(ta, 6.9, 0.6)
      // Đi ra giữa sân khấu, cúi chào hai cái.
      const x = moc(ta, [[4.3, 152], [5.5, 476]]), di = khoang(ta, 4.3, 5.5, 0.15)
      datChan(vai, the, 'muc', x, 768, x - 152, di, 26); p.nhinRot *= 0.3
      if (di > 0.1) p.dy -= 6 * Math.abs(S(ta * 9)) * di
      p.q += 0.08 * rung(ta, CHAM_CUOI, 18, 6)
      const cui = khoang(ta, 5.75, 6.45, 0.26) + khoang(ta, 6.95, 7.75, 0.3)
      p.q += 0.22 * cui; p.rot += 16 * cui; p.dx += 5 * cui; p.gy = tron(p.gy, 1, cui); if (cui > 0.25) p.mat = 'vui'
      if (ta > 5.5) { const u = len(ta, 5.5, 0.3); buong(p, 'T', [-58, -46 - 18 * cui], u, { k: 0.7, dai: 54 }); buong(p, 'P', [44, -4], u, { k: 0.8, dai: 48 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), { x0, x1, y0, y1 } = manh
        const tien = tron(0.8, 1, kep((ta - 0.3) / (CHAM_CUOI - 0.3)))
        // Bánh quay đều rồi chậm dần, dừng hẳn.
        const u = Math.max(0, Math.min(1.5, ta - CHAM_CUOI)), quay = 320 * Math.min(ta, CHAM_CUOI) + 320 * (u - (u * u) / 3)
        let trong = phim(Math.min(ta, CHAM_CUOI) + 0.9 * (1 - Math.exp(-u * 2)))
        const trang = muot((ta - CHAM_CUOI - 0.25) / 0.35)
        if (trang > 0) trong += mo(trang, hop(x0, y0, x1, y1, 6, '#efe9dc'))
        let s = rap(x, ta, quay, trong)
        // Đầu phim tuột, phất phơ ở cuộn phải.
        const tu = muot((ta - CHAM_CUOI) / 0.3) * (1 - muot((ta - 3.9) / 0.5))
        if (tu > 0.02) { const w = S(ta * 13) * 34 * (1 - 0.6 * muot((ta - 4) / 1)), d = `M884 134Q${f(956 + w)} ${f(146 + 30 * tu)} ${f(962 + w * 0.6)} ${f(146 + 110 * tu)}T${f(980 - w * 0.4)} ${f(156 + 200 * tu)}`; s += net(d, '#2c2622', 24) + dut(d, '#e8e0d0', 9, 8, 20) }
        // Hai cánh màn khép từ hai bên.
        const khep = muot((ta - 3.4) / 2.0), mep = [tron(56, 516, khep), tron(968, 508, khep)]
        for (const [i, e] of mep.entries()) {
          const a = i ? 1060 : -36, chieu = i ? 1 : -1, w = Math.abs(e - a), n = Math.max(2, Math.round(w / 92))
          let d = `M${a} 20H${f(e)}`; d += `C${f(e + chieu * 16)} 260 ${f(e - chieu * 8)} 500 ${f(e + chieu * (6 + 8 * S(ta * 4 + i) * (1 - khep)))} 760`; d += `H${a}Z`
          s += mien(d, '#a93327', `stroke="${GIAY}" stroke-width="7"`)
          for (let j = 1; j < n; j++) { const X = a + ((e - a) * j) / n; s += net(`M${f(X)} 40Q${f(X + chieu * 14)} 400 ${f(X)} 746`, '#7f231a', 16) }
        }
        s += hop(-20, -20, 1044, 34, 0, '#8a271e') + Array.from({ length: 9 }, (_, i) => cham(i * 128, 30, 40, '#8a271e')).join('')
        s += thanh(tien, 1, nhayDo(CHAM_CUOI, 5.6)(ta)) + G(954, BAR.y, 0, 1.3, hop(-40, -40, 40, 40, 14, nhayDo(CHAM_CUOI, 5.6)(ta) > 0.5 ? M.son : M.muc, `stroke="${GIAY}" stroke-width="7"`) + hop(-17, -17, 17, 17, 4, M.trang))
        sau(mo(h, s))
        let o = toe(BAR.x1, BAR.y, (ta - CHAM_CUOI) / 0.5, { n: 9, r: 66, d: 80, w: 15, mau: M.son, g0: 180, g1: 360 })
        // Hoa giấy mừng lúc cúi chào.
        for (let i = 0; i < 16; i++) { const u2 = (ta - 6.0 - (i % 5) * 0.12) / 1.7; if (u2 > 0 && u2 < 1) { const X = 210 + ((i * 197) % 620) + 30 * S(u2 * 9 + i), Y = 120 + 560 * u2; o += `<rect x="${f(X)}" y="${f(Y)}" width="18" height="26" rx="4" fill="${['#f2b632', M.ngoc, M.hong, M.trang][i % 4]}" transform="rotate(${f(u2 * 500 + i * 40)} ${f(X + 9)} ${f(Y + 13)})" opacity="${r2(kep((1 - u2) * 4))}"/>` } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 原: đồng hồ quay ngược, ghế trở về cái cây ================= */
  const BIEN = [1.15, 2.7, 4.2]
  CANH.原 = {
    lon: 4, dat: 936, D: 8.4,
    vai: { ghe: { ai: 'ghe', x: 468, hoa: [{ ai: 'tamvan', t: BIEN[0], giay: 0.65 }, { ai: 'khucgo', t: BIEN[1], giay: 0.65 }, { ai: 'caychat', t: BIEN[2], giay: 0.8 }] }, chim: { ai: 'conchim', x: 1150, y: 300, lon: 0.4, rieng: 1 } },
    dien: ['0.4 ghe nhin trenphai', '1.9 ghe mat tron 0.6', '3.4 ghe mat tron 0.6', '5.1 ghe mat vui 0.7', '5.9 ghe mat vui 2.5', '5.3 ghe nhin trenphai', '6.3 ghe nhin ta', '6.2 chim mat vui 2.2'],
    sua(the, ta, vai) {
      const g = the.ghe, c = the.chim; for (const q of [vai.ghe.m, ...vai.ghe.chuoi.map((h) => h.m)]) nin(q, g, ta, this.D, 0)
      g.nhinRot = 0; nin(vai.chim.m, c, ta, this.D, 0); c.nhinRot = 0
      for (const t of BIEN) g.q += 0.09 * xung(ta, t - 0.22, t) - 0.04 * xung(ta, t + 0.1, t + 0.5)
      // Cây rung lá.
      const rung0 = khoang(ta, 5.7, 7.8, 0.3); g.rot += 3.2 * S(ta * 8.5) * rung0; g.q += 0.025 * S(ta * 17) * rung0
      // Chim bay tới đậu trên tán.
      const u = muot((ta - 4.95) / 0.75), C0 = vai.chim.m
      c.hien = ta > 4.95 ? 1 - muot((ta - 8.2) / 0.2) : 0; c.dat = 0; C0.x = tron(1120, 648, u); C0.y = tron(150, 396, u) - 130 * S(u * PI) + 8 * Math.abs(S(ta * 14)) * (1 - u)
      c.q += 0.12 * rung(ta, 5.7, 20, 6) + 0.05 * S(ta * 8.5) * rung0; c.gx = -0.8
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = hop(-20, 930, 1044, 1044, 0, '#a5bd8f') + net('M-20 930H1044', '#7f9a68', 8)
        // Đồng hồ quay ngược, vòng mũi tên đỏ ngược chiều kim.
        const quay = -430 * Math.min(ta, 5.0) - 430 * 0.25 * (1 - Math.exp(-Math.max(0, ta - 5) * 4)), X = 846, Y = 186
        s += cham(X, Y, 104, M.trang, `stroke="${M.cham}" stroke-width="18"`) + Array.from({ length: 12 }, (_, i) => { const a = rad(i * 30); return net(`M${f(X + C(a) * 78)} ${f(Y + S(a) * 78)}L${f(X + C(a) * 88)} ${f(Y + S(a) * 88)}`, M.muc, 7) }).join('')
        s += net(`M${X} ${Y}L${f(X + S(rad(quay)) * 72)} ${f(Y - C(rad(quay)) * 72)}`, M.muc, 11) + net(`M${X} ${Y}L${f(X + S(rad(quay / 12)) * 46)} ${f(Y - C(rad(quay / 12)) * 46)}`, M.muc, 16) + cham(X, Y, 11, M.muc)
        const vg = (g, r) => [X + C(rad(g)) * r, Y + S(rad(g)) * r], R = 144, g0 = -ta * 110
        const [a0, b0] = vg(g0 + 250, R), [a1, b1] = vg(g0, R)
        s += `<path d="M${f(a0)} ${f(b0)}A${R} ${R} 0 1 0 ${f(a1)} ${f(b1)}" fill="none" stroke="${M.son}" stroke-width="19" stroke-linecap="round"/>` + G(a1, b1, g0 - 90, 1, mien('M-32 -6L34-6L2 40Z', M.son))
        sau(mo(h, s))
        let o = ''
        for (const t of BIEN) { const u = (ta - t) / 0.8; if (u > 0 && u < 1) for (let i = 0; i < 8; i++) { const a = rad(i * 45 + 20), r = 240 + 130 * u; o += ngoiSao(468 + C(a) * r * 1.15, 700 + S(a) * r * 0.75, 34 * S(u * PI)) } }
        // Lá rụng khi cây rung.
        for (let i = 0; i < 9; i++) { const u = (ta - 5.85 - i * 0.16) / 1.4; if (u > 0 && u < 1) { const a = 230 + ((i * 113) % 480) + 34 * S(u * 8 + i), b = 540 + (i % 3) * 36 + 360 * u; o += G(a, b, 60 * S(u * 7 + i), kep((1 - u) * 4), mien('M-22 0Q0-18 22 0Q0 18-22 0Z', i % 2 ? '#7fae6a' : M.luc, `stroke="${GIAY}" stroke-width="4"`)) } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 现: bụp một cái là hiện ra ngay đây ================= */
  NHAN_VAT.khoi41 = vat('Cụm khói', 112, 96, outline([[0, -96], [30, -84, 0.3], [52, -66], [56, -36, 0.3], [46, -8], [20, -4, 0.3], [0, 0], [-22, -5, 0.3], [-46, -8], [-56, -38, 0.3], [-52, -68], [-28, -82, 0.3]]), { x: 14, y: -52, to: 0.01 }, () => [], { mau: { mau: '#c9c2b4' } })
  /** Các lần bụp: [giây, khói tan sau bao lâu]. */
  const BUP = [1.1, 4.2, 4.8, 7.6]
  const HX = 484
  CANH.现 = {
    lon: 5.3, dat: 926, D: 8,
    vai: { khoi: { ai: 'khoi41', x: HX, lon: 4.6 / 5.3 }, muc: { ai: 'muctinh', x: HX, rieng: 1, them: ['mieng 1.2 cuoito 2.5 cuoi 3.3 cuoito 4.2 cuoi 5.3 cuoito 6.4 cuoi 8 0'] } },
    dien: ['2.55 muc nhin xuongphai', '3.3 muc nhin ta', '5.15 muc nhin xuongphai', '5.9 muc nhin ta', '6.7 muc nhin xuongphai', '7.2 muc nhin ta'],
    sua(the, ta, vai) {
      const p = the.muc, k = the.khoi, K0 = vai.khoi.m; nin(K0, k, ta, this.D, 0); k.dat = 0; K0.s0 ??= K0.s
      // Khói của chữ tan ngay; mỗi lần bụp khói lại loé lên; lần cuối ở lại để chảy về chữ.
      let dam = 1 - muot((ta - 0.08) / 0.3), to = 1 + 0.25 * muot((ta - 0.08) / 0.3)
      for (const [i, t] of BUP.entries()) if (ta >= t) { const giu = i === 3; dam = giu ? 1 : 1 - muot((ta - t - 0.14) / 0.3); to = giu ? nay((ta - t) / 0.25) : 0.5 + 0.6 * nay((ta - t) / 0.2) + 0.2 * len(ta, t + 0.14, 0.3) }
      k.mo = dam; K0.s = K0.s0 * Math.max(0.05, to)
      const co = (ta > 1.18 && ta < 4.28) || (ta > 4.88 && ta < 7.75)
      p.hien = co ? 1 : 0; p.dat = 1
      p.q += -0.14 * xung(ta, 1.18, 1.45) + 0.14 * rung(ta, 1.45, 18, 5) + 0.14 * rung(ta, 4.95, 18, 5)
      // Ta đa: hai tua dang lên.
      const tada = muot((ta - 1.3) / 0.25) * (1 - muot((ta - 2.4) / 0.25))
      buong(p, 'T', [-62, -82], tada, { k: 0.9, dai: 62 }); buong(p, 'P', [62, -82], tada, { k: 0.9, dai: 62 }); if (tada > 0.6) p.mat = 'vui'
      // Chỉ một tua xuống đúng chỗ mình đứng.
      const chi = Math.max(muot((ta - 2.55) / 0.3) * (ta < 4.4 ? 1 : 0), muot((ta - 5.15) / 0.3))
      if (chi > 0) { const n = 5 * Math.abs(S(ta * 6.5)) * chi; buong(p, 'P', [47, -3 + n], chi, { k: 0.55, dai: 50 }); p.rot += 6 * chi; p.dx -= 2 * chi }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      const phut = (ta, t) => {
        const u = (ta - t) / 0.55; if (u <= 0 || u >= 1) return ''
        let s = ''; for (let i = 0; i < 11; i++) { const a = rad(i * 33 + 8), r = 70 + 330 * Math.sqrt(u), R = (78 - 14 * (i % 3)) * (1 - u * u); s += cham(f(HX + C(a) * r), f(640 + S(a) * r * 0.85), f(R), i % 2 ? '#e8e3d8' : '#c9c2b4', `stroke="${GIAY}" stroke-width="7"`) }
        return s + toe(HX, 640, u * 1.4, { n: 12, r: 300, d: 120, w: 18, mau: '#f2b632' })
      }
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = hop(-20, 932, 1044, 1044, 0, '#c9b08a') + net('M-20 932H1044', '#a8895f', 8)
        const vong = (ta > 2.7 && ta < 4.2) || (ta > 5.3 && ta < 7.65)
        if (vong) { const t0 = ta < 4.5 ? 2.7 : 5.3, z = nay((ta - t0) / 0.35), sang = nhayDo(t0, t0 + 1.6)(ta); s += `<ellipse cx="${HX}" cy="936" rx="${f(300 * z)}" ry="${f(62 * z)}" fill="${M.son}" fill-opacity="${r2(0.14 + 0.3 * sang)}" stroke="${M.son}" stroke-width="${f(17 + 7 * sang)}" stroke-dasharray="52 34" stroke-linecap="round"/>` }
        sau(mo(h, s))
        let o = ''
        // Lấp lánh gom lại trước cú bụp.
        for (let i = 0; i < 9; i++) { const u = (ta - 0.4 - (i % 3) * 0.08) / 0.55; if (u > 0 && u < 1) { const a = rad(i * 40 + 15), r = 380 * (1 - muot(u)) + 24; o += ngoiSao(HX + C(a + u * 1.6) * r, 640 + S(a + u * 1.6) * r * 0.85, 40 * S(u * PI)) } }
        for (const t of BUP) o += phut(ta, t)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 久: ngồi mãi, hạt thành cây, râu chạm đất ================= */
  const CAY = 768, DATC = 938
  const lon0 = (t) => kep((t - 0.6) / 5.3)
  /** Số lượt mặt trời, mặt trăng đã lướt qua vòm. */
  const luot = (t) => { const u = Math.max(0, Math.min(5.4, t - 0.6)); return 0.6 * u + 0.16 * u * u }
  const TAN = [[0, -70, 170], [-190, -30, 140], [-340, -30, 108], [170, -40, 142], [-90, -150, 118], [100, -160, 108], [230, 46, 88], [-270, -108, 92], [-440, -8, 84], [-540, 24, 66], [-420, -108, 88]]
  const BAC = '#f4f0e6'
  CANH.久 = {
    lon: 4.1, dat: DATC, D: 8.8,
    vai: { muc: { ai: 'muctinh', x: 296, them: ['mieng 0 cuoi 2 0 4 ngang 6.55 hau 7.4 cuoi 8.8 0'] } },
    dien: ['0.4 muc nhin phai', '1.6 muc nhin trenphai', '2.8 muc nhin ta', '7.3 muc nhin len', '8.0 muc nhin ta'],
    sua(the, ta, vai) {
      const p = the.muc
      // Ngồi yên một chỗ: chân xoè trên đất, không đung đưa.
      p.q += 0.05 * len(ta, 0.2, 0.3); p.chan = (i, [a, b]) => [a * 1.5, b + (i === 2 ? 2 : 0)]
      if (ta > 4 && ta < 6.5) { p.gx *= 0.2; p.gy = 0.2; p.mat = 'cham'; p.nham = 0 }
      p.q += 0.2 * rung(ta, 6.55, 19, 5)
      if (ta > 6.55 && ta < 7.3) { p.mat = 'tron'; p.nham = 0 } else if (ta >= 7.3) p.nham = Math.max(xung(ta, 7.9, 8.1), 0)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), g = lon0(ta), n = luot(ta), p = the.muc
        const toi = ta > 0.6 && ta < 6 ? (1 - C(PI * n)) / 2 : 0, tat = 1 - muot((ta - 5.4) / 0.6)
        let s = hop(-20, -20, 1044, 1044, 0, pha('#cfe4ee', '#a7b4d6', toi * tat))
        // Mặt trời, mặt trăng thay nhau lướt qua vòm trời.
        const luotCuoi = luot(6), frac = ta >= 6 ? luotCuoi % 1 : n % 1, mtr = Math.floor(ta >= 6 ? luotCuoi : n) % 2 === 0
        if (ta > 0.6) { const a = PI + PI * frac, X = 512 + 448 * C(a), Y = 500 + 410 * S(a), d = kep(frac * 7) * kep((1 - frac) * 7) * tat; s += mo(d, mtr ? tiaLoe(X, Y, 62, '#f2b632', 14) + cham(f(X), f(Y), 54, '#f2b632') : cham(f(X), f(Y), 50, '#f7e9b0') + cham(f(X + 20), f(Y - 12), 40, pha('#cfe4ee', '#a7b4d6', toi * tat))) }
        s += hop(-20, DATC - 6, 1044, 1044, 0, '#a5bd8f') + net(`M-20 ${DATC - 6}H1044`, '#7f9a68', 8)
        // Cái cây lớn lên.
        const cao = tron(14, 640, Math.pow(g, 0.85)), day = tron(8, 66, g), ngon = DATC - cao, tan = kep((g - 0.1) / 0.9)
        s += E(CAY, DATC + 2, f(46 + 60 * g), 16, '#8a6844')
        if (g < 0.02) s += E(CAY, DATC - 14, 20, 15, '#7d4f28', `stroke="${GIAY}" stroke-width="5"`)
        else s += mien(`M${f(CAY - day)} ${DATC}C${f(CAY - day * 0.45)} ${f(DATC - cao * 0.2)} ${f(CAY - day * 0.4)} ${f(DATC - cao * 0.6)} ${f(CAY - day * 0.3)} ${f(ngon)}H${f(CAY + day * 0.3)}C${f(CAY + day * 0.4)} ${f(DATC - cao * 0.6)} ${f(CAY + day * 0.45)} ${f(DATC - cao * 0.2)} ${f(CAY + day)} ${DATC}Z`, g < 0.18 ? '#5b8a4c' : '#7d4f28')
        const mam = kep(g / 0.12) * (1 - muot((g - 0.2) / 0.12))
        if (mam > 0.02) for (const q of [-1, 1]) s += G(CAY, ngon, q * -28, mam, mien(`M0 0Q${q * 34}-34 ${q * 74}-8Q${q * 40} 20 0 0Z`, M.luc))
        if (tan > 0.01) {
          s += net(`M${CAY} ${f(ngon + 150 * tan)}Q${f(CAY - 120 * tan)} ${f(ngon + 30 * tan)} ${f(CAY - 260 * tan)} ${f(ngon - 20 * tan)}M${CAY} ${f(ngon + 100 * tan)}Q${f(CAY + 90 * tan)} ${f(ngon + 40 * tan)} ${f(CAY + 170 * tan)} ${f(ngon - 20 * tan)}`, '#7d4f28', 30 * tan)
          const vong = TAN.map(([a, b, r]) => [CAY + a * tan, ngon + b * tan, r * tan])
          s += vong.map(([a, b, r]) => cham(f(a), f(b), f(r + 8), '#4a7440')).join('') + vong.map(([a, b, r], i) => cham(f(a + 1.6 * S(ta * 3 + i)), f(b), f(r), i % 3 === 1 ? '#6a9a55' : '#5b8a4c')).join('')
          if (g > 0.75) for (const [a, b] of [[-270, -40], [-120, -100], [60, -30], [190, -110], [-390, 0]]) s += cham(f(CAY + a * tan), f(ngon + b * tan), f(22 * kep((g - 0.75) / 0.2)), '#d9503f', `stroke="${GIAY}" stroke-width="4"`)
        }
        sau(mo(h, s))
        let o = ''
        // Mạng nhện giăng từ đầu mực sang thân cây.
        const nh = muot((ta - 3.9) / 1.7)
        if (nh > 0.02) {
          const A = m.raSan(p, [10, -108]), B = [CAY - 36, 452], C1 = [CAY - 46, 664]
          const tia = [[A, B], [A, C1], [A, [CAY - 40, 556]], [B, C1]].map(([a, b]) => `M${f(a[0])} ${f(a[1])}L${f(tron(a[0], b[0], nh))} ${f(tron(a[1], b[1], nh))}`).join('')
          let vg = ''; for (const u of [0.32, 0.54, 0.76, 0.96]) { if (nh < u) break; const q = [B, [CAY - 40, 556], C1].map((b) => [tron(A[0], b[0], u), tron(A[1], b[1], u)]); vg += `M${f(q[0][0])} ${f(q[0][1])}Q${f(q[1][0] - 40 * u)} ${f(q[0][1] * 0.5 + q[1][1] * 0.5)} ${f(q[1][0])} ${f(q[1][1])}Q${f(q[2][0] - 40 * u)} ${f(q[1][1] * 0.5 + q[2][1] * 0.5)} ${f(q[2][0])} ${f(q[2][1])}` }
          o += net(tia + vg, '#6d7688', 9) + net(tia + vg, M.trang, 4)
          if (nh > 0.9) { const nx = A[0] * 0.35 + (CAY - 40) * 0.65, ny = A[1] * 0.35 + 556 * 0.65 + 10 * S(ta * 3); o += cham(f(nx), f(ny), 15, M.muc, `stroke="${GIAY}" stroke-width="4"`) + net([-1, 1].map((q) => `M${f(nx)} ${f(ny)}l${q * 26}-14m${-q * 26} 14l${q * 28} 4m${-q * 28}-4l${q * 22} 20`).join(''), M.muc, 5) }
        }
        // Râu bạc dài dần tới chạm đất.
        const rau = muot((ta - 1.0) / 4.8)
        if (rau > 0.01) {
          const R = (a, b) => m.raSan(p, [a, b]).map(f).join(' '), day2 = tron(-34, 2, rau), rg = tron(12, 34, rau), giua = tron(-36, -18, rau)
          let d = `M${R(0, -43)}C${R(-8, -47)} ${R(-20, -46)} ${R(-22, -40)}C${R(-rg, giua)} ${R(-rg * 1.1, day2 - 8)} ${R(-rg * 0.8, day2)}L${R(-rg * 0.4, day2 - 6)}L${R(-rg * 0.15, day2 + 1)}L${R(rg * 0.15, day2 - 6)}L${R(rg * 0.45, day2)}L${R(rg * 0.6, day2 - 7)}L${R(rg * 0.9, day2 - 1)}C${R(rg * 1.15, day2 - 10)} ${R(rg, giua)} ${R(22, -40)}C${R(20, -46)} ${R(8, -47)} ${R(0, -43)}Z`
          o += mien(d, BAC, `stroke="#b9b09c" stroke-width="5" stroke-linejoin="round"`) + net(`M${R(-8, -37)}Q${R(-12, day2 * 0.5 - 20)} ${R(-7, day2 - 10)}M${R(8, -37)}Q${R(13, day2 * 0.5 - 20)} ${R(9, day2 - 11)}M${R(0, -40)}Q${R(-2, day2 * 0.5 - 20)} ${R(1, day2 - 12)}`, '#d3cbb9', 6)
          // Lông mày bạc.
          if (rau > 0.25) { const k = kep((rau - 0.25) / 0.3); o += mo(k, net([-1, 1].map((q) => `M${R(q * 6, -61)}Q${R(q * 14, -66)} ${R(q * 23, -57)}`).join(''), BAC, 13)) }
        }
        // Mí mắt sụp dần; quả rụng thì mở.
        const mi = 0.66 * muot((ta - 1.6) / 4.4) * (1 - muot((ta - 6.55) / 0.08))
        if (mi > 0.03) for (const q of [-1, 1]) { const [a, b] = m.raSan(p, [q * 13 + p.gx * 6.8, -52 + p.gy * 6.4]), r = 4.6 * m.s; o += hop(a - r, b - r, a + r, b - r + 2 * r * mi, 1, MUC) + net(`M${f(a - r)} ${f(b - r + 2 * r * mi)}h${f(2 * r)}`, '#8d857a', 6) }
        // Quả rụng trúng đầu.
        if (ta > 6.15) {
          const [hx, hy] = m.raSan(p, [4, -116]), roi = kep((ta - 6.15) / 0.4), u = kep((ta - 6.55) / 0.6)
          const a = u > 0 ? tron(hx, hx + 250, u) : hx, b = u > 0 ? tron(hy, DATC - 34, u * u) - 130 * S(u * PI) : tron(330, hy, roi * roi)
          o += G(a, b, u * 300, 1, cham(0, 0, 36, '#d9503f', `stroke="${GIAY}" stroke-width="7"`) + net('M0-32q2-18 14-24', '#7d4f28', 9) + mien('M6-48q26-18 40 2q-22 16-40-2z', M.luc) + cham(-12, -10, 9, M.trang))
          o += toe(hx, hy + 10, (ta - 6.55) / 0.4, { n: 7, r: 40, d: 60, w: 13, mau: '#f2b632', g0: 190, g1: 350 })
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 永: đạp xe mãi trên đường số 8 ================= */
  const SO8 = { x: 506, y: 660, a: 372, b: 176, t0: PI / 4, T: 4.5 }
  const diem8 = (q) => [SO8.x + SO8.a * S(q), SO8.y + SO8.b * S(2 * q)]
  /** Bảng độ dài cung để xe chạy đều. */
  const CUNG = (() => { const N = 480, L = [0]; let cu = diem8(SO8.t0); for (let i = 1; i <= N; i++) { const q = diem8(SO8.t0 + (i / N) * 2 * PI); L.push(L[i - 1] + Math.hypot(q[0] - cu[0], q[1] - cu[1])); cu = q } return L })()
  const goc8 = (s) => { const L = CUNG.at(-1), v = ((s % L) + L) % L; let i = 1; while (CUNG[i] < v) i++; return SO8.t0 + ((i - 1 + (v - CUNG[i - 1]) / (CUNG[i] - CUNG[i - 1])) / (CUNG.length - 1)) * 2 * PI }
  const doan = (a, b, n = 60) => 'M' + Array.from({ length: n + 1 }, (_, i) => diem8(tron(a, b, i / n)).map(f).join(' ')).join('L')
  const CAU = [PI - 0.34, PI + 0.34]
  const xe8 = (t) => {
    const s = (CUNG.at(-1) * t) / SO8.T, q = goc8(s), [X, Y] = diem8(q), huong = Math.tanh(C(q) * 7), doc = Math.atan2(2 * SO8.b * C(2 * q), SO8.a * Math.abs(C(q)) + 60) * (180 / PI)
    return { s, q, X, Y, huong: Math.abs(huong) < 0.08 ? 0.08 * (C(q) < 0 ? -1 : 1) : huong, doc: doc * 0.4 }
  }
  const BX = 2.5
  CANH.永 = {
    lon: 2.05, dat: 830, D: 9,
    vai: { muc: { ai: 'muctinh', x: diem8(PI / 4)[0], y: diem8(PI / 4)[1] - 100, them: ['aomau cam', 'mieng 0 cuoi 2 cuoito 3.2 cuoi 6.5 cuoito 7.7 cuoi 9 0'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, e = xe8(ta), lan = (e.s / (17 * BX)) % (2 * PI)
      m.x = e.X - 8 * e.huong; m.y = e.Y - 100; p.dat = 0; p.nhinRot = e.huong * 2; p.gx = 0.9 * e.huong; p.gy = 0.1; p.rot = e.doc * e.huong + 3 * e.huong
      p.dy = -2.5 * Math.abs(S(lan * 1.5)); p.q = 0; if (ta % 4.5 > 3 && ta % 4.5 < 3.7) p.mat = 'vui'
      // Chân đạp vòng tròn, hai tua nắm ghi đông.
      p.chan = (i, [a, b]) => { const g = lan * 2 + (i % 2 ? PI : 0); return [a * 0.55 + C(g) * 9, b + 6 + S(g) * 7] }
      const d = e.huong >= 0 ? 'P' : 'T', k = e.huong >= 0 ? 'T' : 'P', sg = e.huong >= 0 ? 1 : -1
      buong(p, d, [sg * 44, -28], 1, { k: 0.5 }); buong(p, k, [-sg * 34, -12], 1, { k: 0.9 })
    },
    dung(x) {
      const sau = lop(x, x.sau), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), toi = (1 - C((ta / 3) * 2 * PI)) / 2, e = xe8(ta)
        let s = hop(-20, -20, 1044, 1044, 0, pha('#cfe8f2', '#5c6c9e', muot(toi)))
        // Sao đêm, mặt trời rồi mặt trăng lướt qua.
        const dem = muot((toi - 0.45) / 0.4)
        if (dem > 0.02) s += mo(dem, [[90, 120], [230, 300], [356, 96], [548, 210], [694, 92], [842, 296], [958, 130], [130, 420]].map(([a, b], i) => ngoiSao(a, b, 15 + 4 * S(ta * 4 + i), M.trang)).join(''))
        const u = ((ta / 3 + 0.25) % 1) * 2, v = u % 1, X = 70 + 884 * v, Y = 236 - 130 * S(v * PI), ro = kep(v * 6) * kep((1 - v) * 6)
        s += mo(ro, u < 1 ? tiaLoe(X, Y, 60, '#f2b632', 14) + cham(f(X), f(Y), 52, '#f2b632') : cham(f(X), f(Y), 50, '#fff1b8') + cham(f(X - 14), f(Y - 8), 9, '#e6d28a') + cham(f(X + 16), f(Y + 14), 12, '#e6d28a'))
        // Đường số 8: nhánh dưới trước, cầu vượt đè lên sau.
        const ca = doan(SO8.t0, SO8.t0 + 2 * PI, 180)
        const vien = (d, mau, w) => `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="butt" stroke-linejoin="round"/>`
        s += vien(ca, GIAY, 100) + vien(ca, '#6f767a', 84) + dut(ca, M.trang, 6, 18, 34)
        // Vệt đỏ: phần đã đi qua.
        const tu = SO8.t0, den = ta >= SO8.T ? tu + 2 * PI : e.q < tu ? e.q + 2 * PI : e.q
        const vet = (a, b) => (b - a > 0.02 ? net(doan(a, b, Math.ceil((b - a) * 30)), M.son, 22) : '')
        s += vet(tu, den)
        // Cầu vượt: bóng đổ, trụ, mặt cầu.
        const cau = doan(CAU[0], CAU[1], 30), [p0x, p0y] = diem8(CAU[0]), [p1x, p1y] = diem8(CAU[1])
        s += `<g transform="translate(14 26)" opacity=".34">${vien(cau, M.muc, 90)}</g>`
        for (const [a, b] of [[p0x, p0y], [p1x, p1y]]) s += hop(a - 17, b + 20, a + 17, b + 118, 8, '#8d857a', `stroke="${GIAY}" stroke-width="6"`)
        s += vien(cau, '#e2d6bb', 118) + vien(cau, '#6f767a', 84) + dut(cau, M.trang, 6, 18, 34)
        for (const q0 of [CAU[0] + 2 * PI, CAU[0]]) if (q0 >= tu - 0.01 && den > q0) s += vet(q0, Math.min(den, q0 + CAU[1] - CAU[0]))
        // Xe đạp dưới mông mực.
        s += `<g transform="translate(${f(e.X)} ${f(e.Y)}) rotate(${f(e.doc * e.huong)}) scale(${r2(BX * e.huong)} ${BX})">${DO_CANH.xeDap(((e.s / (17 * BX)) * 180) / PI % 360)}</g>`
        sau(mo(h, s))
      }
    },
  }

  /* ================= 迟: vào lớp muộn, cả lớp quay nhìn ================= */
  const HS = [['h1', 322, 'nghe'], ['h2', 524, 'ngoc']]
  const CUA = { x0: 842, x1: 1010, y0: 372, y1: 934 }
  const MO_CUA = 2.0
  CANH.迟 = {
    lon: 2.95, dat: 900, D: 8.6,
    vai: {
      tre: { ai: 'muctinh', x: 930, y: 940, lon: 1.14, rieng: 1, them: ['aomau cam', 'mieng 2 hato 2.6 meo 4.0 rang 8.6', 'maHong 4.0 8.6', 'mohoi 2.0 4.6'] },
      h1: { ai: 'muctinh', x: 322, them: ['aomau nghe'] }, h2: { ai: 'muctinh', x: 524, them: ['aomau ngoc'] },
      co: { ai: 'cogiao', x: 116, y: 940, lon: 0.9 },
    },
    dien: ['0.4 co nhin h2', '2.95 co mat tron 0.9', '4.6 co mat buon 1.4', '2.45 h1 mat tron 1.6', '2.4 h2 mat tron 1.6'],
    /** Đứa đi muộn đứng ở đâu. */
    xTre: (t) => moc(t, [[0, 950], [2.0, 950], [2.3, 905], [4.1, 905], [4.8, 862], [5.3, 862], [6.0, 820], [6.5, 820], [7.2, 778], [8.6, 774]]),
    sua(the, ta, vai) {
      const t = the.tre, x = this.xTre(ta), di = khoang(ta, 4.1, 7.4, 0.15)
      t.hien = ta < MO_CUA ? 0 : 1 - muot((ta - 8.35) / 0.2); t.dat = 1
      datChan(vai, the, 'tre', x, 940, ta < 4 ? 0 : 960 - x, Math.max(di, khoang(ta, 2.0, 2.35, 0.08)), 24); t.nhinRot *= 0.2
      if (ta < 4) { t.rot += -16 * khoang(ta, 2.0, 2.45, 0.1) - 4 * len(ta, 2.45, 0.2); t.gx = -0.9; t.mat = ta > 2.4 ? 'tron' : 'chat'; t.q += 0.12 * rung(ta, 2.32, 20, 5) }
      else { const nhon = Math.abs(S((ta - 4.1) * 5.6)) * di; t.dy -= 9 * nhon; t.q -= 0.05 * di; t.rot += 5 * S((ta - 4.1) * 5.6) * di; t.gx = -0.75; t.gy = 0; if (ta > 4.6) t.mat = ta % 1.5 > 1.1 ? 'vui' : 'cham' }
      // Cả lớp: cúi viết, rồi quay phắt lại, đứng hình, dõi theo.
      const quay = muot((ta - 2.4) / 0.1), theo = muot((ta - 4.1) / 0.4)
      for (const [i, [k]] of HS.entries()) {
        const p = the[k], viet = (1 - muot((ta - 2.3) / 0.1)) * muot((ta - 0.3) / 0.2)
        anTay(p, 'P'); p.gx = tron(0.15, 1.15, quay); p.gy = tron(0.85 * viet, 0, quay); p.nhinRot = 2.4 * quay; p.rot = 1.6 * S(ta * 6 + i * 2) * viet + 4 * quay; if (ta > 2.4 && ta < 4) p.nham = 0
        p.q += 0.14 * rung(ta, 2.42, 24, 8); p.dy -= 5 * quay * (1 - theo)
        if (theo > 0) p.gx = tron(1.15, kep((x - vai[k].m.x) / 260, 0.5, 1.15), theo)
      }
      const c = the.co; if (ta > 2.4) { c.gx = tron(c.gx, 1.1, quay); c.gy = 0; c.nhinRot = 2 * quay } c.q += 0.1 * rung(ta, 2.45, 22, 8)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), { x0, x1, y0, y1 } = CUA
        let s = hop(-20, 928, 1044, 1044, 0, '#c9b08a') + net('M-20 928H1044', '#a8895f', 8)
        // Đồng hồ: vạch đỏ ở số 12, kim đã vượt qua.
        const cx = 630, cy = 222, R = 138, qua0 = 108, sang = nhayDo(3.0, 4.6)(ta), to = 1 + 0.08 * sang
        const [ex, ey] = [cx + S(rad(qua0)) * 112, cy - C(rad(qua0)) * 112]
        let dh = cham(cx, cy, R, M.trang, `stroke="${M.muc}" stroke-width="18"`) + `<path d="M${cx} ${cy}V${cy - 112}A112 112 0 0 1 ${f(ex)} ${f(ey)}Z" fill="${M.son}" opacity="${r2(0.32 + 0.66 * sang)}"/>`
        dh += Array.from({ length: 12 }, (_, i) => { const a = rad(i * 30); return net(`M${f(cx + C(a) * 112)} ${f(cy + S(a) * 112)}L${f(cx + C(a) * 123)} ${f(cy + S(a) * 123)}`, M.muc, 9) }).join('')
        dh += net(`M${cx} ${cy - 66}V${cy - 130}`, M.son, 17)
        dh += net(`M${cx} ${cy}L${f(cx + S(rad(qua0 + ta * 1.2)) * 96)} ${f(cy - C(rad(qua0 + ta * 1.2)) * 96)}`, M.muc, 13) + net(`M${cx} ${cy}L${f(cx + S(rad(249)) * 62)} ${f(cy - C(rad(249)) * 62)}`, M.muc, 20) + cham(cx, cy, 14, M.muc)
        s += G(cx, cy, 0, to, `<g transform="translate(${-cx} ${-cy})">${dh}</g>`)
        if (ta > 3 && ta < 4.6) s += tiaLoe(cx, cy, 166, M.son, 14)
        // Khung cửa và khoảng tối sau cửa.
        s += hop(x0 - 18, y0 - 18, x1 + 18, y1, 10, '#7d4f28') + hop(x0, y0, x1, y1, 4, '#f3e7c4')
        sau(mo(h, s))
        let o = ''
        // Cánh cửa bật mở, bản lề bên phải.
        const k = muot((ta - MO_CUA) / 0.16), rong = (x1 - x0) * (1 - 0.88 * k) + 10 * rung(ta, MO_CUA + 0.16, 24, 7)
        o += mien(`M${f(x1 - rong)} ${f(y0 - 30 * k)}H${x1}V${y1}H${f(x1 - rong)}Z`, '#a8703c', `stroke="${GIAY}" stroke-width="7"`) + (k < 0.5 ? hop(x1 - rong + 24, y0 + 40, x1 - 26, y0 + 230, 10, '#8f5b2c') + hop(x1 - rong + 24, y0 + 290, x1 - 26, y1 - 40, 10, '#8f5b2c') : '') + cham(f(x1 - rong + 18), y0 + 262, 13, '#f2b632')
        if (ta > MO_CUA && ta < MO_CUA + 0.6) o += net('M810 420l-56-22M802 500h-62M810 580l-50 22', M.son, 15)
        // Cặp đeo lệch.
        const t = the.tre
        if (t.hien > 0.5) { const T = x.vai.tre.m, [a, b] = T.raSan(t, [31, -25]), [c, d] = T.raSan(t, [-20, -54]); o += net(`M${f(c)} ${f(d + 34)}L${f(a - 8)} ${f(b - 26)}`, '#7d4f28', 13) + G(a, b, 28 + 8 * rung(ta, 2.32, 14, 3), 1, hop(-36, -34, 36, 36, 16, M.son, `stroke="${GIAY}" stroke-width="7"`) + hop(-36, -34, 36, -2, 14, '#8a271e') + cham(0, -2, 8, '#f2b632')) }
        // Bàn, vở và bút của ba đứa ngồi học.
        for (const [i, [k2, X]] of HS.entries()) {
          const p = the[k2], m = x.vai[k2].m, viet = ta < 2.3 && ta > 0.3 ? 1 : 0
          const bx = X + 66 + 14 * S(Math.min(ta, 2.3) * 11 + i * 2), by = 810
          o += hop(X - 94, 820, X + 98, 846, 7, '#c98d56', `stroke="${GIAY}" stroke-width="6"`) + hop(X - 82, 846, X + 86, 944, 6, '#a8703c') + hop(X - 16, 807, X + 80, 822, 4, M.trang, `stroke="#b7ae9c" stroke-width="3"`)
          o += tua([m.raSan(p, [21, -36]), m.raSan(p, [36, -33]), [bx + 14, by - 14]], 1, [13, 10])
          o += net(`M${f(bx + 6)} ${f(by + 2)}L${f(bx + 34)} ${f(by - 46)}`, '#f2b632', 14) + net(`M${f(bx + 6)} ${f(by + 2)}l-4 7`, M.muc, 9)
          if (viet) o += net(`M${X - 20} 815h${f(10 + 40 * ((ta * 0.7 + i * 0.2) % 1))}`, '#8d857a', 4)
          if (ta > 2.42 && ta < 2.9) { const [a, b] = m.raSan(p, [0, -122]); o += net(`M${f(a - 26)} ${f(b)}l-12-30M${f(a)} ${f(b - 8)}v-34M${f(a + 26)} ${f(b)}l12-30`, M.son, 11) }
        }
        ve(mo(h, o))
      }
    },
  }

  /* ################################ MẺ 4: 预 继 续 延 止 毕 完 成 史 历 ################################ */
  /** Chót tua vẽ đè lên đồ đang cầm, để thấy tua đang giữ. P: điểm trên sân. */
  const chot = ([x, y], m, k = 1) => cham(f(x), f(y), f(4.6 * m.s * k), 'var(--muc)', `stroke="${GIAY}" stroke-width="5"`)
  /** Đưa chót tua t tới điểm (X, Y) trên sân. */
  const toi = (m, p, t, X, Y, u = 1, o = {}) => buong(p, t, m.vaoRieng(p, [X, Y]), u, { k: 0.6, ...o })

  /* ================= 预: xem dự báo, cầm sẵn ô ================= */
  NHAN_VAT.tv41 = vat('Ti vi dự báo mưa', 130, 128, goc([[-65, 0, 10], [-65, -128, 16], [65, -128, 16], [65, 0, 10]]), { x: 22, y: -22, to: 2.2 }, () => [
    { lop: 'sau', thu: 0, goc: [0, -128], ve: vach('M-18-126L-42-170M18-126L40-166', '#5d6670', 5) + cham(-42, -170, 7, '#5d6670') + cham(40, -166, 7, '#5d6670') },
    { lop: 'ao', thu: 0, goc: [0, -80], ve: '', song(g, t) {
      let s = hop(-54, -117, 54, -44, 9, '#d8ecf6') + mien('M-30-78C-48-78-46-100-28-98C-24-116 6-116 12-102C24-112 44-102 38-90C50-86 44-76 32-78Z', '#5d6b80')
      for (let i = 0; i < 5; i++) { const u = (t * 1.6 + i * 0.37) % 1; s += vach(`M${-28 + i * 15} ${f(-74 + 22 * u)}l-2 8`, '#3f7fb4', 4.4) }
      g.innerHTML = s
    } },
  ], { mau: { mau: M.ngoc }, mauMat: M.trang })
  const MO_O = 4.36, MUA0 = 4.42
  CANH.预 = {
    lon: 3.45, dat: 934, D: 8.8,
    vai: {
      tv: { ai: 'tv41', x: 154, y: 920, lon: 2.05 / 3.45 },
      ban: { ai: 'muctinh', x: 1150, lon: 0.96, rieng: 1, them: ['aomau nghe', 'mieng 0 cuoi 3.15 cuoito 3.95 cuoi 4.5 meo 6.1 cuoi 7 cuoito 8.8'] },
      muc: { ai: 'muctinh', x: 474, them: ['mieng 0 cuoi 3.9 ngang 4.4 cuoi 6 cuoito 8.8'] },
    },
    dien: ['0.4 muc nhin tv', '1.75 muc nhin ta', '2.6 muc nhin ban', '4.0 muc nhin len', '4.7 muc nhin ban'],
    sua(the, ta, vai) {
      const p = the.muc, b = the.ban, t = the.tv, m = vai.muc.m, B = vai.ban.m
      nin(vai.tv.m, t, ta, this.D, 0); t.nhinRot = 0; t.gx = 0.6; t.q += 0.03 * rung(ta, 0.6, 18, 5)
      // Gật đầu khi xem dự báo.
      const gat = khoang(ta, 0.75, 1.55, 0.15); p.q += 0.08 * Math.abs(S((ta - 0.75) * 8)) * gat; p.dy += 4 * Math.abs(S((ta - 0.75) * 8)) * gat
      // Bạn áo vàng đi ngang, nhìn ô, nhìn trời, cười; ướt rồi được kéo vào.
      const X = moc(ta, [[1.9, 1150], [3.0, 800], [5.5, 800], [6.15, 752]]), di = Math.max(khoang(ta, 1.9, 2.95, 0.1), khoang(ta, 5.5, 6.15, 0.1))
      b.hien = ta < 1.85 ? 0 : 1; b.dat = 1; datChan(vai, the, 'ban', X, 934, 1200 - X, di, 26); b.nhinRot *= 0.2
      if (di > 0.1) b.dy -= 6 * Math.abs(S(ta * 9)) * di
      if (ta < 3.0) b.gx = -0.8; else if (ta < 3.3) { b.gx = -1; b.gy = -0.4 } else if (ta < 4.0) { b.gx = 0.5; b.gy = -1; if (ta > 3.4) b.mat = 'vui' }
      const uot = muot((ta - 4.5) / 0.25) * (1 - muot((ta - 6.1) / 0.3))
      if (uot > 0) { b.mat = ta < 5.4 ? 'chat' : 'buon'; b.q += 0.1 * uot; b.dx += 1.6 * S(ta * 40) * uot; buong(b, 'T', [-24, -22], uot, { k: 1 }); buong(b, 'P', [24, -22], uot, { k: 1 }); b.gx = -0.8 * muot((ta - 5) / 0.3); b.gy = 0 }
      if (ta > 6.3) { b.mat = ta > 6.9 ? 'vui' : null; b.gx = -0.7 }
      // Tua trái cầm ô, tua phải kéo bạn.
      const cam = muot((ta - 1.75) / 0.25)
      buong(p, 'T', [-46, -54], cam, { k: 0.6, dai: 48 }); if (ta > 2.6 && ta < 3.6) { p.gx = 0.8; p.mat = ta > 3.1 ? 'vui' : null }
      if (ta > MO_O && ta < MO_O + 0.5) p.mat = 'vui'
      p.q += 0.1 * rung(ta, MO_O, 20, 6)
      const keo = muot((ta - 5.2) / 0.3) * (1 - muot((ta - 6.3) / 0.3))
      if (keo > 0) { const [bx, by] = B.raSan(b, [-30, -34]); toi(m, p, 'P', bx, by, keo, { k: 0.5 }) }
      if (ta > 6.4) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      let cx = 520, W = 230
      const ymai = (X) => (Math.abs(X - cx) < W && che ? 470 - 150 * Math.sqrt(1 - ((X - cx) / W) ** 2) : 936)
      let che = 0
      const gTroi = el(x.sau, 'g'), mua = DO_CANH.mua(x.sau, { y1: 940, n: 64, mau: '#3f7fb4', che: ymai }), gCan = el(x.sau, 'g')
      return (ta, the, { hien }) => {
        const h = kep(hien), toiTroi = muot((ta - 3.6) / 0.8)
        let s = hop(-20, -20, 1044, 1044, 0, pha('#cfe9f5', '#98a6bb', toiTroi))
        // Mặt trời nắng rồi bị mây che.
        let tia = ''; for (let i = 0; i < 10; i++) { const a = rad(i * 36 + ta * 9); tia += `M${f(868 + C(a) * 86)} ${f(130 + S(a) * 86)}L${f(868 + C(a) * 114)} ${f(130 + S(a) * 114)}` }
        s += mo(1 - muot((ta - 3.9) / 0.4), net(tia, '#f2b632', 18) + cham(868, 130, 68, '#f2b632'))
        const may = (X, Y, k) => G(X, Y, 0, k, mien('M-100 30C-150 30-140-30-92-26C-86-78-2-86 20-40C52-76 126-48 108-6C150-4 146 34 100 30Z', '#5d6b80', `stroke="${GIAY}" stroke-width="7"`))
        const v = muot((ta - 3.6) / 0.75)
        if (v > 0) s += may(tron(1180, 860, v), 140, 1.05) + may(tron(1420, 570, v), 96, 0.95) + may(tron(1650, 300, v), 150, 0.85)
        s += hop(-20, 926, 1044, 1044, 0, '#b9ab8c') + net('M-20 926H1044', '#94846a', 8)
        sua1(gTroi, mo(h, s))
        const moO = nay((ta - MO_O) / 0.22), vao = muot((ta - 5.3) / 0.8)
        cx = tron(436, 548, vao); W = tron(250, 334, vao) * Math.max(0.3, Math.min(1.05, moO)); che = ta >= MO_O ? 1 : 0
        mua(ta, muot((ta - MUA0 + 0.1) / 0.15) * h)
        let o = '', can = ''
        const p = the.muc, cam = muot((ta - 1.75) / 0.25)
        if (cam > 0.02) {
          const [hx, hy] = m.raSan(p, p.tay.T.c)
          if (ta < MO_O) {
            // Ô khép, dựng như cây gậy.
            o += G(hx, hy, 6, nay((ta - 1.75) / 0.3), net('M0-44V150', '#5d6670', 9) + net('M0-44q0-20-18-18', '#7d4f28', 15) + mien('M-4 0C-30 10-24 104-3 140L3 140C24 104 30 10 4 0Z', M.son, `stroke="${GIAY}" stroke-width="6"`) + net('M-16 52H16', '#f2b632', 9))
          } else {
            const H = 150 * Math.min(1.08, moO), Y = 470
            let d = `M${f(cx - W)} ${Y}C${f(cx - W)} ${f(Y - H * 0.75)} ${f(cx - W * 0.56)} ${f(Y - H)} ${f(cx)} ${f(Y - H)}C${f(cx + W * 0.56)} ${f(Y - H)} ${f(cx + W)} ${f(Y - H * 0.75)} ${f(cx + W)} ${Y}`
            for (let i = 0; i < 4; i++) { const a = cx + W - (i * W) / 2, b = a - W / 2; d += `Q${f((a + b) / 2)} ${Y - 34} ${f(b)} ${Y}` }
            const doc = [(cx - hx) / (hy - Y + H), 1]; can = net(`M${f(hx - doc[0] * 44)} ${f(hy + 44)}L${f(cx)} ${f(Y - H)}`, '#5d6670', 13)
            o += `<g transform="rotate(${f(tron(4, 7, vao))} ${f(cx)} ${f(Y - H)})">` + net(`M${f(cx)} ${f(Y - H)}v-20`, '#5d6670', 13) + mien(d + 'Z', M.son, `stroke="${GIAY}" stroke-width="8"`) + net(`M${f(cx)} ${f(Y - H)}Q${f(cx - W * 0.3)} ${f(Y - H * 0.7)} ${f(cx - W * 0.5)} ${Y - 14}M${f(cx)} ${f(Y - H)}Q${f(cx + W * 0.3)} ${f(Y - H * 0.7)} ${f(cx + W * 0.5)} ${Y - 14}`, '#8a271e', 7)
            o += [-1, 1].map((q) => cham(f(cx + q * 40), f(Y - H * 0.52), 17, M.trang) + cham(f(cx + q * 40), f(Y - H * 0.52 + 6), 8.5, M.muc)).join('') + '</g>'
            for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const u = (ta * 1.8 + i / 3 + (q > 0 ? 0.17 : 0)) % 1; o += giot(cx + q * (W + 4), Y + 30 + 420 * u * u, 0.8 * kep(u * 6)) }
          }
          o += chot([hx, hy], m)
        }
        const b = the.ban, uot = muot((ta - 4.55) / 0.3)
        if (uot > 0.02) {
          const B = x.vai.ban.m, het = 1 - muot((ta - 8.0) / 0.5)
          for (const [a, c, i] of [[-30, -84, 0], [31, -70, 1], [-38, -46, 2], [38, -38, 3], [8, -112, 4], [-14, -24, 5]]) { const u = (ta * 1.1 + i * 0.37) % 1, [X, Y] = B.raSan(b, [a, c + 18 * u]); o += giot(X, Y, uot * kep(u * 5) * kep((1 - u) * 5) * (ta < 6.2 ? 1 : 0.7) * het) }
          o += mo(uot * (ta < 6.2 ? 1 : 1 - muot((ta - 6.2) / 0.5)), E(B.x, 942, 130, 15, '#5b9fd0'))
        }
        sua1(gCan, mo(h, can)); ve(mo(h, o))
      }
    },
  }
  /** Giọt nước tâm (x, y), cỡ k. */
  const giot = (x, y, k, m = '#3f7fb4') => (k <= 0.03 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0-22C10-6 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-6 0-22Z" fill="${m}" stroke="${GIAY}" stroke-width="4"/>`)

  /* ================= 继: ngủ dậy đọc tiếp đúng trang ================= */
  /** Trang sách: trang đầu (thuyền) giống hệt nhau trước và sau khi ngủ. n: trang thứ mấy. */
  const trang = (n) => {
    const trai = n === 0 ? net('M-168 26H-44L-66 58H-146Z M-106 26V-62L-58 8H-106', M.cham, 10) + net('M-180 74q18-14 36 0t36 0t36 0t36 0', '#5b9fd0', 9) + cham(-160, -46, 18, '#f2b632')
      : n === 1 ? cham(-106, 0, 46, '#f2b632') + net([0, 1, 2, 3, 4, 5, 6, 7].map((i) => `M${f(-106 + C((i * PI) / 4) * 58)} ${f(S((i * PI) / 4) * 58)}L${f(-106 + C((i * PI) / 4) * 76)} ${f(S((i * PI) / 4) * 76)}`).join(''), '#f2b632', 9)
      : mien('M-106-66L-44 46H-168Z', '#7fae6a') + net('M-106 46V76', '#7d4f28', 14)
    const phai = [-52, -18, 16, 50].map((y, i) => net(`M36 ${y}q14-10 28 0t28 0t28 0t28 0${i === 3 ? '' : 't28 0'}`, '#8d857a', 7)).join('')
    return [trai, phai]
  }
  /** Quyển sách mở, tâm (X, Y). lat: trang phải đang lật 0…1, n: đang ở trang nào. */
  const sachMo = (X, Y, n, lat = 0) => {
    const [t0, p0] = trang(n), [t1, p1] = trang((n + 1) % 3)
    const to = (x0, x1) => hop(x0, -94, x1, 92, 12, '#fffdf6', `stroke="#b7ae9c" stroke-width="4"`)
    let s = hop(-230, -106, 230, 108, 18, M.cham, `stroke="${GIAY}" stroke-width="8"`) + to(-214, -4) + to(4, 214) + t0 + (lat > 0 ? p1 : p0)
    if (lat > 0 && lat < 1) { const k = C(lat * PI), la = k >= 0; s += `<g transform="scale(${r2(Math.max(0.03, Math.abs(k)))} 1)">${la ? to(4, 214) + p0 : hop(-214, -94, -4, 92, 12, '#f6f1e4', `stroke="#b7ae9c" stroke-width="4"`)}</g>`; if (!la) s += `<g transform="scale(${r2(Math.abs(k))} 1)">${t1}</g>` }
    if (lat >= 1) s += t1
    return G(X, Y, 0, 1, s + net('M0-92V90', '#b7ae9c', 6))
  }
  const sachGap = (X, Y, g) => G(X, Y, g, 1, hop(-84, -32, 84, 32, 9, M.cham, `stroke="${GIAY}" stroke-width="7"`) + hop(-74, 14, 80, 26, 3, '#fffdf6') + hop(-60, -16, 40, 0, 5, '#4a7ab0'))
  const nDoc = (t) => (t < 5.9 ? 0 : t < 7.3 ? 1 : 2)
  CANH.继 = {
    lon: 3.7, dat: 778, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng 0 cuoi 0.85 hato 1.55 cuoi 2.4 0 4.4 hau 4.8 cuoi 6.8 cuoito 8.6'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const ngu = muot((ta - 2.35) / 0.4) * (1 - muot((ta - 4.25) / 0.3))
      p.dat = 0; p.nhinRot = 0; p.q += 0.08 * khoang(ta, 0.85, 1.55, 0.2); p.q += 0.06 * ngu * (0.6 + 0.4 * S(ta * 3.4))
      p.rot = -17 * ngu; p.dy += 13 * ngu; p.dx -= 8 * ngu
      p.gy = 0.8; p.gx = 0.5 * S(ta * 2.6) * (ta < 1.6 || ta > 5.3 ? 1 : 0)
      if (ta > 0.9 && ta < 1.55) p.mat = 'chat'
      if (ngu > 0.5) { p.mat = 'ngu'; p.gy = 0; p.nham = 0 }
      else if (ta > 4.2 && ta < 4.8) p.mat = 'tron'; else if (ta > 6.8) p.mat = 'sao'; else if (ta > 5.0 && ta < 6.8) p.mat = 'vui'
      // Hai tua đỡ hai mép sách.
      const cam = (1 - muot((ta - 2.05) / 0.3)) + muot((ta - 4.55) / 0.3)
      if (cam > 0) { toi(m, p, 'T', 296, 778, cam, { k: 0.7 }); toi(m, p, 'P', 728, 778, cam, { k: 0.7 }) }
      const lat = xung(ta, 5.65, 6.15) + xung(ta, 7.05, 7.55)
      if (lat > 0.05) toi(m, p, 'P', 728 - 200 * muot(ta < 6.5 ? (ta - 5.65) / 0.5 : (ta - 7.05) / 0.5), 706 - 20 * lat, 1, { k: 0.7 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, toiT = muot((ta - 2.45) / 0.3) * (1 - muot((ta - 3.9) / 0.5))
        let s = hop(-20, -20, 1044, 1044, 0, pha('#ecdfc2', '#4a5578', toiT)) + hop(-20, 940, 1044, 1044, 0, pha('#c9a97a', '#38405c', toiT))
        // Cửa sổ: mặt trời, trăng, rồi mặt trời mọc lại.
        const dem = muot((ta - 2.45) / 0.3) * (1 - muot((ta - 3.9) / 0.4))
        s += hop(76, 90, 330, 344, 20, '#8a4f22') + hop(96, 110, 310, 324, 8, pha('#bfe3f2', '#27335a', dem))
        const moc1 = muot((ta - 3.95) / 0.6)
        if (ta < 3.9) { s += mo(1 - dem, cham(256, 170, 34, '#f2b632')) + (dem > 0.02 ? mo(dem, cham(f(tron(130, 250, muot((ta - 2.6) / 1.3))), 184, 38, '#f7e9b0') + cham(f(tron(146, 266, muot((ta - 2.6) / 1.3))), 170, 32, '#27335a') + ngoiSao(150, 270, 14, M.trang) + ngoiSao(272, 262, 11, M.trang)) : '') }
        else { const Y = tron(350, 190, moc1); s += cham(203, f(Y), 46, '#f2b632') + (moc1 > 0.5 ? tiaLoe(203, Y, 58, '#f2b632', 10) : '') + mien('M96 324V290Q180 250 310 296V324Z', '#7fae6a') }
        s += net('M203 110V324M96 217H310', '#8a4f22', 12)
        // Đèn cây bên phải: tắt khi ngủ.
        const den = ta < 2.45 || ta > 4.45
        if (den) s += mien('M820 306L696 640H1000L902 306Z', '#fdeeba', 'opacity=".5"')
        s += net('M861 300V880', '#5d6670', 14) + mien('M818 214H904L940 312H782Z', den ? '#f2b632' : '#8d8578', `stroke="${GIAY}" stroke-width="7"`)
        // Đầu giường, đệm, gối.
        s += hop(128, 560, 896, 960, 46, '#a8703c') + hop(164, 596, 860, 900, 30, '#8a5a30') + hop(188, 660, 836, 830, 60, '#fffaf0', `stroke="#d8cfbd" stroke-width="6"`)
        sau(mo(h, s))
        let o = ''
        // Chăn che nửa dưới người.
        o += `<path d="M150 828Q330 786 512 812T874 824V952H150Z" fill="${M.lam ?? '#5f86b0'}" stroke="${GIAY}" stroke-width="8"/>` + net('M178 874Q340 846 512 868T846 872', M.trang, 10) + hop(128, 930, 896, 984, 18, '#a8703c', `stroke="${GIAY}" stroke-width="6"`)
        const n = nDoc(ta)
        const gap = muot((ta - 1.95) / 0.22), mo2 = muot((ta - 4.62) / 0.3), dua = muot((ta - 2.15) / 0.3) * (1 - muot((ta - 4.4) / 0.3))
        const ruy = (X, Y, L, sang = 0) => mien(`M${f(X - 15 - 3 * sang)} ${f(Y)}H${f(X + 15 + 3 * sang)}V${f(Y + L)}L${f(X)} ${f(Y + L - 24)}L${f(X - 15 - 3 * sang)} ${f(Y + L)}Z`, sang > 0.5 ? '#ff5a3c' : M.son, `stroke="${GIAY}" stroke-width="6"`)
        if (ta < 1.95) {
          o += sachMo(512, 778, 0)
          const tha = muot((ta - 1.62) / 0.28)
          if (ta > 1.62) o += ruy(512, tron(560, 690, tha), 230)
        } else if (mo2 <= 0) {
          // Sách gấp, dấu đỏ thò ra.
          const X = tron(512, 724, dua), Y = tron(778, 838, dua), sx = 1 - 0.55 * (1 - gap)
          o += ruy(X + 30, Y + 6, 106) + G(X, Y, 0, 1, `<g transform="scale(${r2(2 - sx)} 1)">${sachGap(0, 0, -6 * dua)}</g>`)
        } else {
          const lat = ta < 6.6 ? muot((ta - 5.65) / 0.5) : muot((ta - 7.05) / 0.5), nn = ta < 6.6 ? 0 : 1
          o += `<g transform="translate(512 778) scale(${r2(0.45 + 0.55 * mo2)} 1) translate(-512 -778)">${sachMo(512, 778, nn, ta < 5.65 ? 0 : lat)}</g>`
          const sang = nhayDo(4.95, 5.6)(ta)
          if (mo2 > 0.9 && ta < 5.62) o += ruy(512, 690, 232, sang) + (sang > 0.5 ? toe(512, 684, ((ta - 4.95) % 0.3) / 0.3, { n: 7, r: 26, d: 56, w: 12, mau: M.son, g0: 180, g1: 360 }) : '')
        }
        // Chót tua đè lên mép sách.
        const cam = (1 - muot((ta - 2.05) / 0.3)) + muot((ta - 4.55) / 0.3)
        if (cam > 0.6) o += chot(m.raSan(p, p.tay.T.c), m) + chot(m.raSan(p, p.tay.P.c), m)
        // Chữ z khi ngủ, bay lên bên phải đầu.
        for (let i = 0; i < 3; i++) { const u = (ta - 2.7 - i * 0.38) / 1.1; if (u > 0 && u < 1 && ta < 4.3) o += `<g transform="translate(${f(650 + 90 * u + 14 * S(u * 8))} ${f(550 - 210 * u)}) scale(${r2((0.6 + 0.8 * u) * kep((1 - u) * 4) * kep(u * 5))})">${net('M-22-22H22L-22 22H22', '#fff1b8', 12)}</g>` }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 续: chuyền gậy tiếp sức ================= */
  const CUON = 210
  const XA = [[0, 268], [2.45, 362], [3.0, 364], [4.3, 228], [5.0, 160], [6.5, 132], [8.4, 118]]
  const XB = [[1.4, 680], [2.45, 688], [3.0, 688], [3.9, 790], [5.2, 724], [6.6, 520], [8.4, 486]]
  const XC = [[6.35, 1180], [7.3, 846], [8.4, 812]]
  const xB = (t) => (t < 1.4 ? tron(890, 680, t / 1.4) : moc(t, XB))
  /** Chân chạy: w là pha (vòng), k là sức (0 đứng, 1 chạy hết). */
  const chanChay = (p, w, k) => { if (k < 0.01) return; p.chan = (i, c) => { const u = (((w + i * 0.4) % 1) + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] * tron(1, 0.72, k) + (x * 17 - 4) * k, c[1] - (tren ? S(v * PI) * 17 : 0) * k] } }
  const phaA = (t) => (t < 3 ? 2.6 * t : 7.8 + 2.6 * (t - 3) - 0.4 * Math.min(2, t - 3) ** 2 - 1.6 * Math.max(0, t - 5))
  CANH.续 = {
    lon: 3.3, dat: 806, D: 8.4,
    vai: {
      sau: { ai: 'mucdua', x: 280, them: ['aomau cam', 'mieng 0 rang 3.1 hato 5.4 cuoito 6.6 cuoi 8.4', 'mohoi 0.3 5.2'] },
      truoc: { ai: 'mucdua', x: 890, them: ['aomau lam', 'mieng 0 cuoi 1.4 rang 3.2 cuoito 8.4'] },
      ba: { ai: 'mucdua', x: 1180, rieng: 1, them: ['aomau ngoc', 'mieng 6.4 cuoito 8.4'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const a = the.sau, b = the.truoc, c = the.ba, A = vai.sau.m, B = vai.truoc.m
      A.x = moc(ta, XA); B.x = xB(ta); vai.ba.m.x = moc(ta, XC)
      const met = muot((ta - 3.1) / 0.6), kA = 1 - 0.55 * met, kB = muot((ta - 1.4) / 0.3)
      a.dat = 1; b.dat = 1
      chanChay(a, phaA(ta), kA * (1 - 0.8 * muot((ta - 5.6) / 0.6))); a.dy -= (3 + 5 * Math.abs(S(phaA(ta) * 2 * PI))) * kA; a.rot += 10 - 9 * met; a.nhinRot = 0.6; a.gx = 0.9
      chanChay(b, 2.9 * ta, kB); b.dy -= (3 + 6 * Math.abs(S(2.9 * ta * 2 * PI))) * kB; b.rot += 10 * kB; b.nhinRot = -1 + 2 * muot((ta - 3.0) / 0.3); b.gx = tron(-0.9, 0.9, muot((ta - 3.0) / 0.3))
      if (ta > 3.3) b.mat = ta > 4 ? 'vui' : null
      // Con đỏ thở, rồi vẫy.
      a.q += 0.07 * S(ta * 9) * met * (1 - muot((ta - 5.4) / 0.4)); if (ta > 3.3 && ta < 5.4) a.mat = 'chat'; if (ta >= 5.4) a.mat = 'vui'
      const vay = muot((ta - 5.4) / 0.35)
      // Điểm chuyền gậy trên sân.
      const s = 6 * S(phaA(ta) * 2 * PI), CG = [524, 672]
      const giu = muot((ta - 2.25) / 0.2) * (1 - muot((ta - 2.98) / 0.12))
      // Con sau cầm gậy phía trước mặt, tua kia đánh ra sau.
      const truoc = 1 - muot((ta - 3.0) / 0.3)
      buong(a, 'T', [-40 - 2 * s, -26 + s], 1 - vay, { k: 0.8 })
      if (truoc > 0.02) toi(A, a, 'P', tron(A.x + 138, CG[0] - 26, giu), tron(678 + s * 3, CG[1], giu), truoc, { k: 0.5 })
      else buong(a, 'P', [42 + 2 * s, -26 - s], kA * (1 - vay), { k: 0.9 })
      if (vay > 0) buong(a, 'P', [46 + 14 * S(ta * 11), -92], vay, { k: 0.8, dai: 62 })
      // Con trước chìa tua ra sau chờ gậy, rồi ôm gậy chạy.
      const chia = muot((ta - 0.9) / 0.4), doi = muot((ta - 3.45) / 0.35), ra = muot((ta - 3.9) / 0.35)
      if (ra > 0) buong(b, 'T', [-42 + 2 * s, -28 - s], ra, { k: 0.8 })
      toi(B, b, 'T', tron(tron(B.x - 140, CG[0] + 26, giu), B.x + 6, doi), tron(678 + (ta > 3 ? 18 * S(2.9 * ta * 2 * PI) : 0), CG[1], giu), chia * (1 - ra), { k: 0.5 })
      buong(b, 'P', [42 - 2 * s, -30 + s], kB * (1 - doi), { k: 0.9 })
      // Đổi gậy sang tua trước, chìa về phía bạn kế tiếp.
      if (doi > 0) toi(B, b, 'P', tron(B.x + 40, B.x + 142, ra), 678 + 12 * S(2.9 * ta * 2 * PI) * ra, doi, { k: 0.5 })
      // Con thứ ba chờ phía trước.
      c.hien = ta < 6.35 ? 0 : 1; c.dat = 1; chanChay(c, 1.4 * ta, 0.45); c.gx = -0.9; c.nhinRot = -1
      toi(vai.ba.m, c, 'T', vai.ba.m.x - 160, 668, 1, { k: 0.5 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), A = x.vai.sau.m, B = x.vai.truoc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), c = CUON * ta
        sau(mo(h, hop(-20, -20, 1044, 420, 0, '#cfe9f5') + DO_CANH.duongDua(1, { cuon: c })))
        const a = the.sau, b = the.truoc
        let gx, gy, g = 0
        if (ta < 2.98) [gx, gy] = A.raSan(a, a.tay.P.c); else [gx, gy] = B.raSan(b, b.tay.T.c)
        if (ta >= 2.25 && ta < 3.2) { const u = muot((ta - 2.9) / 0.3); gx = tron(524, B.raSan(b, b.tay.T.c)[0], u); if (ta < 2.45) gx = tron(A.raSan(a, a.tay.P.c)[0], 524, muot((ta - 2.25) / 0.2)); gy = tron(672, B.raSan(b, b.tay.T.c)[1], u) }
        const sg = muot((ta - 3.75) / 0.15); if (sg > 0) { const q = B.raSan(b, b.tay.P.c); gx = tron(gx, q[0], sg); gy = tron(gy, q[1], sg) }
        const sang = nhayDo(2.45, 3.7)(ta)
        g = -16 * (1 - muot((ta - 2.2) / 0.3))
        let o = G(gx, gy, g, 1 + 0.2 * sang, hop(-62, -17, 62, 17, 16, sang > 0.5 ? M.son : '#f2b632', `stroke="${GIAY}" stroke-width="7"`) + net('M-30-14V14M30-14V14', M.trang, 8))
        if (ta < 3.02) o += chot(A.raSan(a, a.tay.P.c), A)
        if (ta > 2.4 && ta < 3.95) o += chot(B.raSan(b, b.tay.T.c), B)
        if (ta > 3.8) o += chot(B.raSan(b, b.tay.P.c), B)
        o += toe(gx, gy, (ta - 2.45) / 0.5, { n: 10, r: 80, d: 80, w: 15, mau: M.son })
        o += vetGio(B.x - 190, 620, 150, 190, ta, khoang(ta, 3.15, 4.6, 0.2), { n: 4, day: 11 })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 延: kéo sợi mì dài ra ================= */
  const DAI_MI = [[0, 210], [0.8, 210], [1.45, 410], [2.0, 410], [2.3, 196], [2.45, 196], [3.0, 690], [3.8, 690], [4.45, 924], [8.2, 924]]
  const daiMi = (t) => moc(t, DAI_MI)
  CANH.延 = {
    lon: 4.2, dat: 888, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['mudaubep', 'mieng 0 cuoi 0.8 rang 1.45 cuoi 2.45 rang 3.0 cuoito 3.8 rang 4.45 cuoito 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, L = daiMi(ta), u = kep((L - 196) / 728)
      p.q += 0.1 * (khoang(ta, 2.05, 2.45, 0.2)) - 0.04 * u + 0.08 * (rung(ta, 1.45, 18, 6) + rung(ta, 3.0, 18, 6) + rung(ta, 4.45, 18, 6))
      for (const [t, s] of [['T', -1], ['P', 1]]) toi(m, p, t, 512 + s * (L / 2 - 8), 812, 1, { k: tron(0.9, 0.12, kep((L - 196) / 300)), dai: 24 })
      p.gx = ta > 5 ? 0.5 * S(ta * 2.2) : 0; p.gy = ta > 5 ? 0.6 : 0.3
      if ((ta > 1.0 && ta < 1.45) || (ta > 2.55 && ta < 3.0) || (ta > 3.95 && ta < 4.45)) p.mat = 'chat'; else if (ta > 4.5 && ta < 5.2) p.mat = 'tron'; else if (ta > 5.2) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, L = daiMi(ta), u = kep((L - 196) / 728)
        sau(mo(h, hop(-20, 894, 1044, 1044, 0, '#c9b08a') + net('M-20 894H1044', '#a8895f', 8)))
        const [ax, ay] = m.raSan(p, p.tay.T.c), [bx, by] = m.raSan(p, p.tay.P.c)
        const vong = 54 * u * u, run = ta > 4.6 ? 22 * S(ta * 34) * (0.25 + 0.75 * Math.exp(-(ta - 4.6) * 0.9)) : 0
        const day = Math.max(20, 80 * Math.pow(196 / L, 0.95)), giua = Math.max(day, 52)
        const N = 40, tren = [], duoi1 = [], diem = (v) => [tron(ax, bx, v), tron(ay, by, v) + (vong + run) * S(v * PI)]
        for (let i = 0; i <= N; i++) { const v = i / N, [X, Y] = diem(v), w = tron(day, giua, Math.exp(-(((v - 0.5) / 0.13) ** 2))) / 2; tren.push(`${f(X)} ${f(Y - w)}`); duoi1.unshift(`${f(X)} ${f(Y + w)}`) }
        let o = mien(`M${[...tren, ...duoi1].join('L')}Z`, '#f7e3b6', `stroke="#c8993f" stroke-width="7" stroke-linejoin="round"`)
        // Mắt sợi mì bẹt dài ra.
        const [ex, ey] = diem(0.5), rx = 11 + 16 * u, ry = 13 - 6 * u, xa = 25 + 34 * u
        for (const q of [-1, 1]) o += E(f(ex + q * xa), f(ey - 3), f(rx), f(ry), M.muc) + cham(f(ex + q * xa - rx * 0.35), f(ey - 3 - ry * 0.35), f(ry * 0.32), M.trang)
        if (ta > 4.6) for (const s of [-1, 1]) { const [X, Y] = diem(0.5 + s * 0.27); o += net(`M${f(X - 34)} ${f(Y - 40)}q34-16 68 0M${f(X - 34)} ${f(Y + 40)}q34 16 68 0`, '#8d857a', 7) }
        o += chot([ax, ay], m) + chot([bx, by], m)
        // Mũi tên đỏ hai đầu chỉ ra ngoài.
        const mt = muot((ta - 4.45) / 0.45)
        if (mt > 0.02) for (const s of [-1, 1]) { const den = 512 + s * (60 + 380 * mt); o += net(`M${512 + s * 56} 954H${f(den)}`, M.son, 19) + net(`M${f(den - s * 40)} 922L${f(den + s * 6)} 954L${f(den - s * 40)} 986`, M.son, 19) }
        for (const t of [1.45, 3.0, 4.45]) for (const s of [-1, 1]) o += toe(s < 0 ? ax : bx, ay - 10, (ta - t) / 0.35, { n: 6, r: 44, d: 44, w: 11, mau: '#f2b632' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 止: chặn quả bóng đang lăn ================= */
  const DOC = { y0: 420, k: 510 / 720, x1: 700, dat: 930 }
  const THETA = Math.atan(DOC.k), R_BONG = 115
  const yDoc = (x) => DOC.y0 + (x + 20) * DOC.k
  const X0 = 46, X1 = 468, QUANG = (X1 - X0) / Math.cos(THETA)
  /** Bóng đã lăn được bao xa dọc dốc. */
  const lan = (t) => QUANG * kep((t - 0.4) / 1.88) ** 2 + 15 * (xung(t, 5.35, 5.75) + xung(t, 6.0, 6.5) + 0.7 * xung(t, 6.8, 7.2))
  const tamBong = (s) => { const x = X0 + s * Math.cos(THETA); return [x + R_BONG * Math.sin(THETA), yDoc(x) - R_BONG * Math.cos(THETA)] }
  CANH.止 = {
    lon: 3.4, dat: 930, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 862, them: ['mieng 0 cuoi 1.3 ngang 2.3 rang 2.9 cuoi 5.35 rang 6.6 cuoito 7.8'] }, bong: { ai: 'quabong', x: tamBong(0)[0], y: tamBong(0)[1] + R_BONG, lon: R_BONG / 36 / 3.4 } },
    dien: ['0.3 muc nhin bong', '0.3 bong nhin muc', '1.2 bong mat vui 1'],
    sua(the, ta, vai) {
      const p = the.muc, b = the.bong, m = vai.muc.m, B = vai.bong.m, s = lan(ta), [cx, cy] = tamBong(s)
      const im = ta > 2.3 && ta < 5.2
      nin(B, b, ta, this.D, 0); B.x = cx; B.y = cy + R_BONG; b.dat = 0; b.nhinRot = 0; b.rot = 0; b.xoay = ((s - QUANG) / R_BONG) * (180 / PI)
      b.q += 0.12 * rung(ta, 2.28, 22, 7)
      if (ta > 2.3) { b.mat = ta < 3.2 ? 'tron' : ta > 5.3 && ta < 6.6 ? 'gian' : null; const l = muot((ta - 2.7) / 0.3); b.gx = 0.9 * l; b.gy = -0.7 * l }
      if (im) { p.nham = 0; p.q += nhipDung(ta, m, this.D); b.nham = 0 }
      const ra = muot((ta - 1.85) / 0.42)
      // Một tua đưa ra chặn: từ vai, cong thoải, chạm đúng mặt bóng.
      const [qx, qy] = tamBong(QUANG), day = s - QUANG
      toi(m, p, 'T', qx + R_BONG * 0.9 + Math.max(0, day) * 0.82, qy + R_BONG * 0.44 + Math.max(0, day) * 0.5, ra, { k: 0.55, dai: 30 })
      p.rot += -5 * ra + 7 * rung(ta, 2.28, 18, 6); p.q += 0.1 * rung(ta, 2.28, 20, 6) + 0.05 * Math.max(0, day) / 15
      if (ta > 1.3 && ta < 2.3) p.mat = 'tron'; else if (ta > 2.3 && ta < 2.9) p.mat = 'chat'; else if (ta > 6.7) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = mien(`M-20 ${DOC.y0}L${DOC.x1} ${DOC.dat}H-20Z`, '#a5bd8f') + net(`M-20 ${DOC.y0}L${DOC.x1} ${DOC.dat}`, '#6f8f5a', 12) + hop(-20, DOC.dat, 1044, 1044, 0, '#c9b08a') + net(`M-20 ${DOC.dat}H1044`, '#a8895f', 8)
        const k = muot((ta - 2.35) / 0.25), [qx, qy] = tamBong(QUANG)
        if (k > 0.01) { const X = qx + R_BONG + 20; s += duongDut(`M${f(X)} ${f(qy - 230)}V${DOC.dat - 6}`, k, { mau: M.son, w: 18, net: 34, ho: 30 }) }
        sau(mo(h, s))
        let o = ''
        const v = khoang(ta, 0.75, 2.3, 0.15)
        if (v > 0.02) { const [cx, cy] = tamBong(lan(ta)), nx = -Math.cos(THETA), ny = -Math.sin(THETA); let d = ''; for (let i = -1; i <= 1; i++) { const a = cx + nx * (R_BONG + 24) - ny * i * 56, b2 = cy + ny * (R_BONG + 24) + nx * i * 56; d += `M${f(a)} ${f(b2)}l${f(nx * (50 + 30 * kep(ta - 1)))} ${f(ny * (50 + 30 * kep(ta - 1)))}` } o += mo(v, net(d, '#8f8a80', 13)) }
        const [tx, ty] = m.raSan(p, p.tay.T.c)
        o += toe(tx, ty, (ta - 2.28) / 0.55, { n: 11, r: 50, d: 90, w: 18, mau: '#f2b632' })
        for (let i = 0; i < 6; i++) { const u = (ta - 2.28 - i * 0.02) / 0.5; if (u > 0 && u < 1) o += cham(f(520 + (i - 2.5) * 50 * u), f(yDoc(500) + 60 - 50 * u), f(20 * (1 - u)), '#d8ccb4') }
        ve(mo(h, o))
      }
    },
  }
  /** Bù nhịp thở của máy để thân đứng im. */
  const nhipDung = (t, m, D) => S(t * 1.9 + m.ph) * 0.011 * muot(t / 0.7) * muot((D - t) / 0.7)

  /* ================= 毕: tung mũ tốt nghiệp ================= */
  const TN = [['a', 400, 1.2, 'cham'], ['b', 132, 0.84, 'ngoc'], ['c', 660, 0.84, 'tia'], ['d', 892, 0.84, 'luc']]
  /** Mũ vuông tâm đáy (0, 0), rộng 2 × 62; tua rua màu vàng. */
  const muTN = (lac = 0) => hop(-30, -16, 30, 14, 8, '#34446b', `stroke="${GIAY}" stroke-width="6"`) + mien('M0-52L68-24L0 2L-68-24Z', '#42558a', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`) + net(`M0-25Q40-24 ${f(52 + lac)} 16`, '#f2b632', 6) + cham(f(52 + lac), 22, 10, '#f2b632') + cham(0, -26, 7, '#f2b632')
  /** Mũ rơi xuống đầu ai, lúc nào. */
  const DAP = { a: ['a', 4.35], b: ['b', 3.95], c: ['d', 4.75], d: ['d', 4.15] }
  CANH.毕 = {
    lon: 2.9, dat: 906, D: 8.4,
    vai: Object.fromEntries(TN.map(([k, X, l, c]) => [k, { ai: 'muctinh', x: X, lon: l, them: [`aomau ${c}`, `mieng 0 cuoi 1.8 cuoito 3.2 hau 4.9 cuoito 8.4`] }])),
    dien: ['0.4 b nhin a', '0.4 c nhin a', '0.4 d nhin a', '1.6 b nhin ta', '1.6 c nhin ta', '1.6 d nhin ta'],
    sua(the, ta, vai) {
      TN.forEach(([k], i) => {
        const p = the[k]
        const nhun = xung(ta, 0.5, 0.8) + xung(ta, 0.9, 1.2) + xung(ta, 1.3, 1.6); p.q += 0.09 * nhun; p.dy += 4 * nhun
        const nhay = xung(ta, 1.76, 2.3); p.dy -= 22 * nhay; p.q += -0.08 * nhay + 0.1 * rung(ta, 2.3, 20, 6)
        const tung = muot((ta - 1.7) / 0.14) * (1 - muot((ta - 2.5) / 0.3))
        buong(p, 'T', [-50, -92], tung, { k: 0.7, dai: 62 }); buong(p, 'P', [50, -92], tung, { k: 0.7, dai: 62 })
        if (ta > 1.8 && ta < DAP[k][1]) { p.gy = -1; p.gx = 0 }
        const trung = DAP.c[1]; if (k === 'd') { p.q += 0.2 * rung(ta, trung, 20, 5); if (ta > trung && ta < trung + 0.8) p.mat = 'xoay' } else p.q += 0.12 * rung(ta, DAP[k][1], 20, 6)
        if (k === 'c' && ta > 4.8) { p.gx = 0.95; p.mat = ta < 5.6 ? 'tron' : 'vui' }
        if (ta > 5.6 && k !== 'd') p.mat = 'vui'
      })
      // Con giữa: cầm cuộn bằng, rồi mở ra khoe.
      const a = the.a, m = vai.a.m, mo1 = muot((ta - 5.25) / 0.4)
      if (ta < 1.65 || ta > 2.6) buong(a, 'P', [46, -28], ta < 2 ? 1 - muot((ta - 1.5) / 0.15) : muot((ta - 2.6) / 0.3), { k: 0.8 })
      if (mo1 > 0) { const s = m.s; toi(m, a, 'T', m.x - tron(20, 118, mo1), 880 - 20 * mo1, mo1, { k: 0.9 }); toi(m, a, 'P', m.x + tron(60, 118, mo1), 880 - 20 * mo1, mo1, { k: 0.9 }); a.gy = 0; a.q -= 0.05 * mo1 }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        sau(mo(h, hop(-20, 912, 1044, 1044, 0, '#c9b08a') + net('M-20 912H1044', '#a8895f', 8)))
        let o = ''
        // Hoa giấy.
        for (let i = 0; i < 34; i++) { const u = (ta - 2.7 - (i % 7) * 0.09) / 2.6; if (u > 0 && u < 1) { const X = ((i * 211) % 960) + 30 + 34 * S(u * 9 + i), Y = 90 + ((i * 67) % 180) + 640 * u * u; o += `<rect x="${f(X)}" y="${f(Y)}" width="18" height="26" rx="4" fill="${['#f2b632', M.ngoc, M.hong, M.son, M.cham][i % 5]}" transform="rotate(${f(u * 600 + i * 40)} ${f(X + 9)} ${f(Y + 13)})" opacity="${r2(kep((1 - u) * 4))}"/>` } }
        TN.forEach(([k], i) => {
          const m = x.vai[k].m, p = the[k], k0 = m.s / 2.44, dau = m.raSan(p, [0, -101])
          const [ai, t1] = DAP[k], M1 = x.vai[ai].m, P1 = the[ai]
          let X = dau[0], Y = dau[1], g = 0
          if (ta > 1.8) {
            const T = M1.raSan(P1, [0, -101]), chong = k === 'c' ? 1 : 0, dich = [T[0] + (chong ? 6 : 0), T[1] - (chong ? 40 : 0)]
            if (ta < t1) { const u = (ta - 1.8) / (t1 - 1.8), dinh = [230, 290, 180, 250][i], cao = u < 0.42 ? 1 - (1 - u / 0.42) ** 2 : 1 - ((u - 0.42) / 0.58) ** 2; const nen = [tron(dau[0], dich[0], u), tron(dau[1], dich[1], u)]; X = nen[0] + [30, -20, 24, -16][i] * S(u * PI); Y = tron(nen[1], dinh, cao); g = 720 * muot(u) * (i % 2 ? -1 : 1) }
            else { X = dich[0]; Y = dich[1]; g = chong ? 12 : 0; Y -= 26 * xung(ta, t1, t1 + 0.25) }
          }
          o += G(X, Y, g, k0 * (ai === k || ta < 2 ? 1 : 1), muTN(6 * S(ta * 8 + i)))
          o += toe(X, Y - 20, (ta - t1) / 0.35, { n: 6, r: 60, d: 40, w: 11, mau: '#f2b632', g0: 180, g1: 360 })
        })
        const a = the.a, m = x.vai.a.m, mo1 = muot((ta - 5.25) / 0.4)
        if (mo1 <= 0) {
          const cam = ta < 2 ? 1 - muot((ta - 1.5) / 0.15) : muot((ta - 2.6) / 0.3)
          if (cam > 0.3) { const [hx, hy] = m.raSan(a, a.tay.P.c); o += G(hx + 6, hy, -34, 1, hop(-20, -70, 20, 70, 14, '#fff7e2', `stroke="#c8993f" stroke-width="6"`) + hop(-23, -9, 23, 9, 5, M.son) + mien('M-4 0L-34-24V22ZM4 0L34-24V22Z', M.son)) + chot([hx, hy], m) }
        } else {
          const [ax, ay] = m.raSan(a, a.tay.T.c), [bx, by] = m.raSan(a, a.tay.P.c), cx = m.x, cy = (ay + by) / 2 + 6, W = tron(30, 122, mo1)
          o += hop(cx - W, cy - 68, cx + W, cy + 72, 12, '#fff7e2', `stroke="#d99a22" stroke-width="12"`)
          if (mo1 > 0.6) o += net(`M${f(cx - 66)} ${f(cy - 24)}H${f(cx + 66)}M${f(cx - 78)} ${f(cy + 6)}H${f(cx + 20)}M${f(cx - 78)} ${f(cy + 34)}H${f(cx - 4)}`, '#b7a57a', 9) + cham(f(cx + 70), f(cy + 34), 26, M.son) + ngoiSao(cx + 70, cy + 34, 20, '#ffd75a') + mien(`M${f(cx + 54)} ${f(cy + 52)}l-8 40l18-12l12 16l2-40z`, '#8a271e')
          o += chot([ax, ay], m) + chot([bx, by], m) + toe(cx, cy - 40, (ta - 5.6) / 0.6, { n: 9, r: 150, d: 70, w: 14, mau: '#f2b632', g0: 190, g1: 350 })
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 完: ghép mảnh cuối ================= */
  const XH = { x: 344, y: 128, o: 202 }
  /** Cạnh răng cưa từ a tới b; s: núm lồi về bên nào (0 là cạnh ngoài, phẳng). */
  const canhGhep = (a, b, s) => {
    if (!s) return `L${b[0]} ${b[1]}`
    const q = (u, v) => `${f(a[0] + (b[0] - a[0]) * u + (b[1] - a[1]) * v * s)} ${f(a[1] + (b[1] - a[1]) * u - (b[0] - a[0]) * v * s)}`
    return `L${q(0.37, 0)}C${q(0.47, 0.01)} ${q(0.31, 0.2)} ${q(0.5, 0.2)}C${q(0.69, 0.2)} ${q(0.53, 0.01)} ${q(0.63, 0)}L${b[0]} ${b[1]}`
  }
  const NGANG = [[1, -1, 1], [-1, 1, -1]], DOCG = [[-1, 1], [1, -1], [-1, 1]]
  const manhGhep = (i, j) => {
    const x0 = XH.x + i * XH.o, y0 = XH.y + j * XH.o, x1 = x0 + XH.o, y1 = y0 + XH.o
    return `M${x0} ${y0}` + canhGhep([x0, y0], [x1, y0], j > 0 ? NGANG[j - 1][i] : 0) + canhGhep([x1, y0], [x1, y1], i < 2 ? DOCG[j][i] : 0) + canhGhep([x1, y1], [x0, y1], j < 2 ? -NGANG[j][i] : 0) + canhGhep([x0, y1], [x0, y0], i > 0 ? -DOCG[j][i - 1] : 0) + 'Z'
  }
  const tranhGhep = (mat) => {
    const { x, y, o } = XH, W = 3 * o
    let s = hop(x, y, x + W, y + W, 0, '#bfe0ee')
    let tia = ''; for (let i = 0; i < 10; i++) { const a = rad(i * 36); tia += `M${f(x + 418 + C(a) * 100)} ${f(y + 160 + S(a) * 100)}L${f(x + 418 + C(a) * 128)} ${f(y + 160 + S(a) * 128)}` }
    s += net(tia, '#f2b632', 18) + cham(x + 418, y + 160, 80, '#f2b632')
    s += mat ? [-1, 1].map((q) => cham(x + 418 + q * 28, y + 148, 13, M.muc) + cham(x + 414 + q * 28, y + 144, 5, M.trang)).join('') + net(`M${x + 392} ${y + 184}q26 26 52 0`, M.muc, 9) : net([-1, 1].map((q) => `M${x + 404 + q * 28} ${y + 150}h28`).join(''), M.muc, 8)
    s += mien(`M${x} ${y + 470}L${x + 190} ${y + 190}L${x + 370} ${y + 450}L${x + 470} ${y + 320}L${x + W} ${y + 480}V${y + W}H${x}Z`, '#3b8378') + mien(`M${x + 134} ${y + 272}L${x + 190} ${y + 190}L${x + 246} ${y + 272}L${x + 214} ${y + 256}L${x + 190} ${y + 282}L${x + 164} ${y + 256}Z`, M.trang)
    s += mien(`M${x} ${y + 470}Q${x + 160} ${y + 400} ${x + 330} ${y + 476}T${x + W} ${y + 462}V${y + W}H${x}Z`, '#5b8a4c') + mien(`M${x + 40} ${y + W}C${x + 120} ${y + 540} ${x + 260} ${y + 560} ${x + 240} ${y + 478}C${x + 300} ${y + 540} ${x + 220} ${y + 580} ${x + 250} ${y + W}Z`, '#7cc0e4')
    for (const [a, b] of [[70, 520], [140, 470], [420, 540], [520, 560], [350, 580]]) s += cham(x + a, y + b, 12, M.trang) + cham(x + a, y + b, 5, '#f2b632')
    return s
  }
  CANH.完 = {
    lon: 3.15, dat: 952, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 168, them: ['mieng 0 cuoi 1.55 meo 2.1 ngang 3.0 cuoito 3.9 cuoi 4.6 cuoito 7.8'] } },
    dien: ['0.3 muc nhin trenphai', '2.0 muc nhin xuongphai', '2.5 muc nhin trenphai', '4.7 muc nhin ta', '5.7 muc nhin trenphai'],
    /** Mảnh cuối đang ở đâu, xoay bao nhiêu độ. */
    manh(t) {
      const lo = [XH.x + XH.o / 2, XH.y + XH.o * 2.5]
      const x = moc(t, [[0.9, 420], [1.45, lo[0] + 34], [1.85, lo[0] + 34], [2.2, 424], [2.55, 424], [2.98, lo[0]]])
      const y = moc(t, [[0.9, 854], [1.45, lo[1] - 22], [1.85, lo[1] - 22], [2.2, 854], [2.55, 854], [2.98, lo[1]]])
      return [x + 12 * S(t * 40) * khoang(t, 1.5, 1.85, 0.08), y, 90 * (1 - muot((t - 2.15) / 0.4))]
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, [x, y, g] = this.manh(ta)
      const cam = 1 - muot((ta - 3.25) / 0.35)
      if (cam > 0) toi(m, p, 'P', x - 100, y + 26, cam, { k: 0.45 })
      p.q += 0.06 * xung(ta, 2.82, 3.0) + 0.09 * rung(ta, 3.0, 20, 6); p.rot += 5 * khoang(ta, 1.0, 1.9, 0.25) + 7 * khoang(ta, 2.0, 2.5, 0.2) * -1
      if (ta > 1.5 && ta < 2.1) p.mat = 'tron'; else if (ta > 3.0 && ta < 3.6) p.mat = 'vui'
      // Phủi tua rồi ngắm.
      const phui = khoang(ta, 4.6, 5.8, 0.2), s = S(ta * 17)
      if (phui > 0) { buong(p, 'T', [-46 + 7 * s, -46 - 7 * s], phui, { k: 0.8 }); buong(p, 'P', [46 + 7 * s, -46 + 7 * s], phui, { k: 0.8 }); p.mat = 'vui' }
      const ngam = muot((ta - 5.8) / 0.4); p.rot += -6 * ngam; p.q -= 0.03 * ngam; if (ta > 6.2) p.mat = 'sao'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, id = maId('ghep')
      const { x: gx, y: gy, o } = XH, W = 3 * o
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, xong = ta >= 3.0, mat = ta > 3.45, noi = 1 - muot((ta - 3.25) / 1.1)
        const [px, py, g] = this.manh(ta), lo = manhGhep(0, 2)
        let s = hop(-20, 956, 1044, 1044, 0, '#c9b08a') + hop(gx - 30, gy - 30, gx + W + 30, gy + W + 30, 22, '#8a5a30', VN)
        s += tranhGhep(mat)
        // Đường nối giữa các mảnh mờ dần.
        let noiD = ''; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) noiD += manhGhep(i, j)
        if (noi > 0.01) s += mo(noi, `<path d="${noiD}" fill="none" stroke="${GIAY}" stroke-width="9" stroke-linejoin="round"/>`)
        if (!xong) { const d1 = nhayDo(0.6, 2.9)(ta); s += `<path d="${lo}" fill="#e9ddc2" stroke="${M.son}" stroke-width="${f(13 + 7 * d1)}" stroke-linejoin="round"/>` }
        const loe = xung(ta, 3.15, 3.75)
        if (loe > 0.01) s += `<rect x="${gx}" y="${gy}" width="${W}" height="${W}" fill="#fff6d0" opacity="${r2(0.6 * loe)}"/>`
        const vet = (ta - 3.5) / 0.9
        if (vet > 0 && vet < 1) { const a = -260 + (W + 520) * vet; s += `<svg x="${gx}" y="${gy}" width="${W}" height="${W}" viewBox="0 0 ${W} ${W}"><path d="M${f(a)} 0h130l-220 ${W}h-130z" fill="${M.trang}" opacity=".55"/></svg>` }
        sau(mo(h, s))
        let q = ''
        // Mảnh cuối: cắt đúng phần tranh của nó.
        const cx = gx + o / 2, cy = gy + o * 2.5, to = 1 + 0.08 * xung(ta, 2.7, 3.05)
        const manh = `<g transform="translate(${f(px)} ${f(py)}) rotate(${f(g)}) scale(${r2(to)}) translate(${-cx} ${-cy})"><clipPath id="${id}"><path d="${lo}"/></clipPath><g clip-path="url(#${id})">${tranhGhep(mat)}</g><path d="${lo}" fill="none" stroke="${GIAY}" stroke-width="${f(xong ? 9 * noi : 11)}" stroke-linejoin="round" opacity="${r2(xong ? noi : 1)}"/></g>`
        q += xong && noi < 0.02 ? '' : manh
        const cam = 1 - muot((ta - 3.25) / 0.35)
        if (cam > 0.7) q += chot(m.raSan(p, p.tay.P.c), m)
        q += toe(cx, cy, (ta - 3.0) / 0.5, { n: 12, r: 120, d: 80, w: 17, mau: '#f2b632' })
        if (ta > 1.5 && ta < 1.85) q += net(`M${cx + 150} ${cy - 90}l34-30M${cx + 160} ${cy - 40}l44-10`, M.son, 13)
        for (let i = 0; i < 8; i++) { const u = (ta - 3.4 - (i % 4) * 0.18) / 0.8; if (u > 0 && u < 1) q += ngoiSao(gx + 40 + ((i * 173) % 540), gy + 30 + ((i * 97) % 520), 34 * S(u * PI), M.trang) }
        const phui = khoang(ta, 4.7, 5.7, 0.15)
        if (phui > 0) for (let i = 0; i < 6; i++) { const u = (ta * 2.4 + i / 6) % 1, sg = i % 2 ? 1 : -1, [a, b] = m.raSan(p, [sg * 52, -48]); q += cham(f(a + sg * 46 * u), f(b - 30 * u + (i % 3) * 14), f(11 * (1 - u) * phui), '#d8ccb4') }
        ve(mo(h, q))
      }
    },
  }

  /* ================= 成: nòng nọc thêm chân, thành ếch ================= */
  const NOC = '#4f7f6e'
  NHAN_VAT.nongnoc41 = vat('Nòng nọc to', 104, 100, tron4(52, -50), { x: 22, y: -62, to: 2.3 }, () => [
    { lop: 'sau', thu: 0, goc: [-30, -40], ve: '', song(g, t) {
      const L = 1 - muot((t - 3.25) / 0.6), w = S(t * 9) * (t < 1.7 ? 1 : 0.4)
      g.innerHTML = L < 0.03 ? '' : `<g transform="translate(-36 -40) scale(${r2(L)})">${mien(`M0-26C-30-30 -56 ${f(-10 + 18 * w)} -96 ${f(-22 + 30 * w)}C-108 ${f(-20 + 30 * w)}-108 ${f(-6 + 30 * w)}-94 ${f(-8 + 30 * w)}C-60 ${f(12 + 18 * w)} -34 24 4 24Z`, NOC, `stroke="${GIAY}" stroke-width="2.4"`)}</g>`
    } },
    { lop: 'ao', thu: 0, goc: [0, -30], ve: E(0, -28, 34, 22, '#9cc4ae') + vach('M-12-36Q0-28 12-36', '#20362f', 4) },
  ], { mau: { mau: NOC }, mauMat: M.trang })
  CANH.成 = {
    lon: 3.45, dat: 850, D: 8.2,
    vai: { noc: { ai: 'nongnoc41', x: 512, hoa: [{ ai: 'conech', t: 3.8, giay: 0.6 }] } },
    dien: ['0.3 noc nhin trai', '0.9 noc nhin phai', '1.6 noc nhin xuong', '2.6 noc nhin ta', '1.85 noc mat tron 0.6', '2.85 noc mat tron 0.6', '4.5 noc nhin trenphai', '5.6 noc mat vui 1.6', '7.2 noc nhin ta', '7.3 noc mat vui 0.9'],
    sua(the, ta, vai) {
      const p = the.noc; for (const q of [vai.noc.m, ...vai.noc.chuoi.map((h) => h.m)]) nin(q, p, ta, this.D, 0); p.nhinRot = 0; p.dat = 0
      const boi = khoang(ta, 0.45, 1.65, 0.2)
      const bay = muot((ta - 5.0) / 0.55)
      const X = tron(512 + 70 * S((ta - 0.45) * 4.6) * boi, 712, bay), Y = tron(866 + 14 * S(ta * 2.2) * (1 - bay), 590, bay) - 250 * S(bay * PI)
      for (const q of [vai.noc.m, ...vai.noc.chuoi.map((h) => h.m)]) { q.x = X; q.y = Y }
      p.rot = 9 * C((ta - 0.45) * 4.6) * boi + 4 * S(ta * 16) * boi
      p.q += 0.14 * (rung(ta, 1.82, 20, 6) + rung(ta, 2.82, 20, 6)) - 0.1 * xung(ta, 5.0, 5.3) + 0.2 * rung(ta, 5.55, 20, 6)
      // Ộp, rồi phồng má.
      p.q += -0.1 * xung(ta, 5.85, 6.25) + 0.05 * S(ta * 7) * muot((ta - 6.4) / 0.3)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.noc.m, E2 = x.vai.noc.chuoi[0].m
      const MAT_NUOC = 560
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.noc
        let s = hop(-20, -20, 1044, MAT_NUOC, 0, '#dcecee') + hop(-20, MAT_NUOC, 1044, 1044, 0, '#8fc3d6') + net(`M-20 ${MAT_NUOC}H1044`, M.trang, 9)
        for (let i = 0; i < 6; i++) { const a = 90 + i * 170, b = MAT_NUOC + 70 + ((i * 127) % 330); s += net(`M${f(a + 16 * S(ta * 1.4 + i))} ${b}h70`, '#b9dde8', 9) }
        const la = (X, Y, rx, hoa) => `<path d="M${f(X + rx * 0.3)} ${Y}L${f(X + rx * 0.9)} ${f(Y - rx * 0.113)}A${rx} ${f(rx * 0.26)} 0 1 0 ${f(X + rx * 0.97)} ${f(Y + rx * 0.063)}Z" fill="#5b8a4c" stroke="#3f6b35" stroke-width="7" stroke-linejoin="round"/>` + (hoa ? G(X - rx * 0.62, Y - 14, 0, 1, mien('M0 6C-50 4-54-34-34-36C-30-8-16-6-8-6C-22-30-8-62 0-62C8-62 22-30 8-6C16-6 30-8 34-36C54-34 50 4 0 6Z', M.hong, `stroke="${GIAY}" stroke-width="5"`)) : '')
        const nhun = 12 * rung(ta, 5.55, 14, 4)
        s += la(236, MAT_NUOC + 6, 148, 1) + la(712, MAT_NUOC + 24 + nhun, 216, 0)
        const b2 = (ta - 5.55) / 0.5
        if (b2 > 0 && b2 < 1) s += `<ellipse cx="712" cy="${MAT_NUOC + 30}" rx="${f(226 + 80 * b2)}" ry="${f(52 + 24 * b2)}" fill="none" stroke="${M.trang}" stroke-width="${f(14 * (1 - b2))}"/>`
        sau(mo(h, s))
        let o = ''
        // Chân mọc thêm: hai chân sau rồi hai chân trước.
        const an = 1 - muot((ta - 3.8) / 0.18)
        const chan = (k, d, ban) => mo(an, k <= 0.02 ? '' : net(d, GIAY, 34 * Math.min(1, k)) + net(d, NOC, 22 * Math.min(1, k)) + ban)
        if (an > 0.01) for (const q of [-1, 1]) {
          const R = (a, b) => m.raSan(p, [a, b]).map(f).join(' ')
          const s2 = nay((ta - 1.8) / 0.3), s1 = nay((ta - 2.8) / 0.3)
          if (s2 > 0.02) { const [bx, by] = m.raSan(p, [q * (34 + 36 * s2), -16 + 26 * s2]); o += chan(s2, `M${R(q * 32, -16)}Q${R(q * (44 + 44 * s2), -30)} ${f(bx)} ${f(by)}`, G(bx, by, q * -8, Math.min(1, s2), mien(`M${-q * 10} -10Q${q * 46} -18 ${q * 52} 6Q${q * 36} 0 ${q * 30} 16Q${q * 14} 6 ${-q * 4} 14Z`, NOC, `stroke="${GIAY}" stroke-width="6" stroke-linejoin="round"`))) }
          if (s1 > 0.02) { const [bx, by] = m.raSan(p, [q * (44 + 26 * s1), -40 + 10 * s1]); o += chan(s1, `M${R(q * 42, -42)}Q${R(q * (54 + 14 * s1), -44)} ${f(bx)} ${f(by)}`, G(bx, by, 0, Math.min(1, s1), mien(`M${-q * 8} -12Q${q * 30} -22 ${q * 32} -2Q${q * 20} -4 ${q * 20} 12Q${q * 4} 4 ${-q * 8} 10Z`, NOC, `stroke="${GIAY}" stroke-width="6" stroke-linejoin="round"`))) }
        }
        for (const t of [1.8, 2.8]) { const u = (ta - t) / 0.4; if (u > 0 && u < 1) for (const q of [-1, 1]) { const [a, b] = m.raSan(p, [q * (t < 2 ? 76 : 70), t < 2 ? 6 : -32]); o += toe(a, b, u, { n: 7, r: 40, d: 46, w: 12, mau: M.trang }) } }
        // Bong bóng khi bơi.
        for (let i = 0; i < 8; i++) { const u = (ta * 0.7 + i * 0.13) % 1; if (ta < 5) o += `<circle cx="${f(250 + ((i * 89) % 460) + 12 * S(u * 9))}" cy="${f(960 - 380 * u)}" r="${f(8 + (i % 3) * 5)}" fill="none" stroke="${M.trang}" stroke-width="5" opacity="${r2(kep((1 - u) * 3) * kep(u * 4))}"/>` }
        if (ta > 3.8 && ta < 4.6) for (let i = 0; i < 7; i++) { const u = (ta - 3.8) / 0.8, a = rad(i * 51 + 10); o += ngoiSao(512 + C(a) * (200 + 90 * u), 750 + S(a) * (150 + 60 * u), 32 * S(u * PI)) }
        // "Ộp": vòng âm thanh; phồng má.
        for (const t of [5.85, 6.15, 7.3]) { const u = (ta - t) / 0.55; if (u > 0 && u < 1) for (const q of [-1, 1]) o += net(`M${f(712 + q * (222 + 66 * u))} ${f(390 - 30 * u)}q${q * 26} 44 0 88`, M.muc, 14 * (1 - u * 0.6)) }
        const ph = muot((ta - 6.35) / 0.25) * (0.75 + 0.25 * S(ta * 7))
        if (ph > 0.02) { const [a, b] = E2.raSan(p, [0, -18]); o += E(f(a), f(b), f(86 * ph), f(64 * ph), '#e4f0a8', `stroke="#5b8a4c" stroke-width="9"`) + E(f(a - 32 * ph), f(b - 24 * ph), f(20 * ph), f(13 * ph), M.trang) }
        // Miệng ếch: cười rộng, há ra khi kêu.
        const mi = muot((ta - 4.45) / 0.25)
        if (mi > 0.02) {
          const R = (a, b) => E2.raSan(p, [a, b]).map(f).join(' '), ha = Math.min(1, xung(ta, 5.85, 6.1) + xung(ta, 6.15, 6.4) + xung(ta, 7.3, 7.6))
          o += mo(mi, net(`M${R(-26, -47)}Q${R(0, -34)} ${R(26, -47)}`, '#2f4a1f', 13))
          if (ha > 0.05) o += mien(`M${R(-22, -46)}Q${R(0, -46)} ${R(22, -46)}Q${R(0, -46 + 30 * ha)} ${R(-22, -46)}Z`, '#8a271e', `stroke="#2f4a1f" stroke-width="9" stroke-linejoin="round"`)
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 史: cuộn phim lịch sử, ô cuối là chính mình ================= */
  const O_PHIM = { w: 340, h: 320, b: 372, y: 144 }
  const TRUOT = [[0, 0], [1.05, 0], [1.6, 1], [2.35, 1], [2.9, 2], [3.65, 2], [4.2, 3], [4.95, 3], [5.45, 4], [6.05, 4], [6.6, 5], [9.2, 5]]
  const HINH_SU = [
    (t) => hop(0, 0, 340, 320, 0, '#d9a86c') + mien('M16 320C10 90 90 28 176 34C280 40 330 130 326 320Z', '#4a2f22') + G(170, 268, 0, 1 + 0.07 * S(t * 17), mien('M-46 8C-54-34-16-50 2-104C12-58 52-42 44 4C36 34-38 34-46 8Z', '#f08a2c') + mien('M-22 14C-24-12-4-22 4-52C10-24 26-14 22 12C16 30-18 30-22 14Z', '#ffd75a')) + net('M116 292L226 304M120 306L222 288', '#7d4f28', 18),
    () => hop(0, 0, 340, 320, 0, '#bfe0ee') + cham(266, 66, 36, '#f2b632') + hop(0, 236, 340, 320, 0, '#e6c47e') + mien('M20 262L136 84L252 262Z', '#d9a44c') + mien('M136 84L252 262H136Z', '#b8842f') + mien('M182 268L258 150L334 268Z', '#d9a44c') + mien('M258 150L334 268H258Z', '#b8842f'),
    (t) => hop(0, 0, 340, 320, 0, '#cfe4ee') + mien('M0 320V276Q170 226 340 280V320Z', '#7fae6a') + hop(96, 148, 244, 276, 4, '#b8b0a2') + [48, 244].map((X) => hop(X, 108, X + 52, 276, 4, '#a39a8c') + mien(`M${X - 10} 110L${X + 26} 44L${X + 62} 110Z`, '#c8392b') + hop(X + 18, 140, X + 34, 172, 7, '#4a4038')).join('') + hop(146, 204, 194, 276, 22, '#5b3a1c') + net('M170 148V88', '#5b3a1c', 7) + mien(`M172 90q24 ${f(-6 + 6 * S(t * 6))} 52 4q-26 8-52 24z`, '#f2b632'),
    (t) => hop(0, 0, 340, 320, 0, '#f3e2c4') + hop(0, 254, 340, 320, 0, '#b9a98a') + net('M0 262H340', '#5d5348', 8) + G(178, 228, 0, 1, hop(-124, -58, -36, 14, 10, M.ngoc) + hop(-112, -42, -86, -18, 4, M.trang) + hop(-76, -42, -50, -18, 4, M.trang) + hop(-26, -40, 72, 14, 12, '#43505a') + hop(-26, -88, 16, -34, 8, '#2f3a42') + hop(40, -84, 62, -36, 4, '#2f3a42') + hop(32, -96, 70, -80, 5, '#c8392b') + mien('M72-10L112 16H72Z', '#c8392b') + [-104, -60, -6, 46].map((X) => cham(X, 24, 20, '#2f3a42') + cham(X, 24, 7, M.trang)).join('')) + [0, 1, 2].map((i) => { const u = (t * 0.9 + i / 3) % 1; return cham(f(228 - 90 * u), f(118 - 60 * u), f(16 + 24 * u), '#d8d2c6', `opacity="${r2(1 - u)}"`) }).join(''),
    (t) => hop(0, 0, 340, 320, 0, '#2c3760') + [[50, 60], [290, 40], [70, 230], [300, 190], [240, 270], [130, 30]].map(([a, b], i) => ngoiSao(a, b, 10 + 4 * S(t * 5 + i), M.trang)).join('') + G(176 + 4 * S(t * 31), 150 - 20 * S(t * 3), 24, 1, mien('M-34 70C-44-20-26-86 0-118C26-86 44-20 34 70Z', M.trang) + mien('M-32 20L-66 84L-32 70ZM32 20L66 84L32 70Z', '#c8392b') + cham(0, -36, 22, '#7cc0e4', `stroke="#c8392b" stroke-width="8"`) + mien('M-24 74Q0 160 24 74Z', '#f08a2c') + mien('M-11 76Q0 126 11 76Z', '#ffd75a')),
  ]
  CANH.史 = {
    lon: 3.2, dat: 986, D: 9.2,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng 0 cuoi 1.6 hau 2.3 cuoi 4.2 hau 4.8 cuoi 6.75 hato 7.8 ngang 8.4 cuoito 9.2'] } },
    dien: ['8.3 muc nhin ta', '8.95 muc nhin len'],
    truot(t) { return moc(t, TRUOT) * O_PHIM.b },
    sua(the, ta, vai) {
      const p = the.muc, giat = muot((ta - 6.72) / 0.14)
      p.q += 0.04 * len(ta, 0.2, 0.4); p.chan = (i, [a, b]) => [a * 1.5, b + 1]
      if (ta < 8.3 || ta > 8.95) { p.gy = -1; p.gx = 0.75 * (xung(ta, 1.05, 1.6) + xung(ta, 2.35, 2.9) + xung(ta, 3.65, 4.2) + xung(ta, 4.95, 5.45) + xung(ta, 6.05, 6.6)) }
      p.nhinRot = 0; p.rot = -2 * S(ta * 1.7)
      // Giật mình khi thấy chính mình.
      p.dy -= 24 * xung(ta, 6.74, 7.1); p.q += -0.1 * xung(ta, 6.74, 7.1) + 0.14 * rung(ta, 7.1, 20, 6)
      if (giat > 0 && ta < 8.2) { p.mat = 'tron'; buong(p, 'T', [-52, -66], giat, { k: 0.8 }); buong(p, 'P', [52, -66], giat, { k: 0.8 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, S0 = this.truot(ta), { w, h: H, b, y } = O_PHIM
        let s = hop(-20, 940, 1044, 1044, 0, '#c9b08a') + net('M-20 940H1044', '#a8895f', 8)
        s += hop(-20, y - 70, 1044, y + H + 70, 0, '#2c2622')
        const lech = (((-S0 % 68) + 68) % 68) - 68
        for (let X = lech; X < 1070; X += 68) s += hop(X + 14, y - 52, X + 50, y - 22, 7, '#e8e0d0') + hop(X + 14, y + H + 22, X + 50, y + H + 52, 7, '#e8e0d0')
        for (let k = -1; k <= 6; k++) {
          const X = 512 - w / 2 + k * b - S0
          if (X > 1040 || X + w < -20) continue
          let nd
          if (k >= 0 && k < 5) nd = HINH_SU[k](ta)
          else if (k === 5) {
            // Ô cuối: chính con mực đang ngồi xem cuộn phim.
            const gxm = p.gx * 6, gym = p.gy * 5, tr = p.mat === 'tron'
            let mm = hop(0, 0, 340, 320, 0, '#ecdfc2') + hop(0, 34, 340, 130, 0, '#2c2622') + [0, 1, 2, 3].map((i) => hop(14 + i * 82, 52, 80 + i * 82, 112, 6, ['#d9a86c', '#bfe0ee', '#cfe4ee', '#f3e2c4'][i])).join('') + hop(0, 286, 340, 320, 0, '#c9b08a')
            mm += `<g transform="translate(170 ${f(292 - 30 * xung(ta, 6.74, 7.1))}) scale(1.55)">${[-2, -1, 0, 1, 2].map((i) => net(`M${i * 9} -24Q${i * 12} -10 ${i * 14} -3`, MUC, 9)).join('')}<path d="${m.D}" fill="${MUC}"/>${[-1, 1].map((q) => net(`M${q * 21}-36Q${q * (tr ? 48 : 40)}${tr ? '-44' : '-30'} ${q * (tr ? 50 : 40)}${tr ? '-64' : '-14'}`, MUC, 9) + cham(f(q * 13 + gxm), f(-52 + gym), tr ? 7 : 5, M.trang)).join('')}</g>`
            nd = mm
          } else nd = hop(0, 0, 340, 320, 0, '#6d665c')
          s += `<svg x="${f(X)}" y="${y}" width="${w}" height="${H}" viewBox="0 0 340 320">${nd}</svg>` + `<rect x="${f(X)}" y="${y}" width="${w}" height="${H}" rx="10" fill="none" stroke="#e8e0d0" stroke-width="9"/>`
        }
        // Ô cuối viền đỏ.
        const d5 = nhayDo(6.75, 8.3)(ta)
        if (ta > 6.7) s += `<rect x="${f(512 - w / 2 - 8)}" y="${y - 8}" width="${w + 16}" height="${H + 16}" rx="16" fill="none" stroke="${M.son}" stroke-width="${f(12 + 10 * d5)}"/>`
        sau(mo(h, s))
        let o = ''
        if (ta > 6.74 && ta < 7.6) { const [a, c] = m.raSan(p, [0, -126]); o += net(`M${f(a - 66)} ${f(c + 16)}l-26-24M${f(a)} ${f(c - 4)}v-34M${f(a + 66)} ${f(c + 16)}l26-24`, M.son, 15) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 历: qua mưa, tuyết, nắng ================= */
  const DUNG_LAI = 6.0
  const di0 = (t) => (t < DUNG_LAI - 0.4 ? t : DUNG_LAI - 0.4 + (Math.min(t, DUNG_LAI + 0.4) - DUNG_LAI + 0.4) - (Math.min(t, DUNG_LAI + 0.4) - DUNG_LAI + 0.4) ** 2 / 1.6)
  CANH.历 = {
    lon: 3.5, dat: 884, D: 9,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng 0 cuoi 0.6 ngang 3.8 hato 5.3 cuoi 7.2 cuoito 9'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, di = 1 - muot((ta - 5.7) / 0.5)
      const sang = muot((ta - 5.9) / 0.6); const X = tron(512, 752, sang)
      datChan(vai, the, 'muc', X, 884, di0(ta) * 300 + (X - 512), Math.max(di, khoang(ta, 5.9, 6.5, 0.1)), 32)
      p.dy -= 7 * Math.abs(S(ta * 7.6)) * di; p.rot += (6 + 3 * S(ta * 3.8)) * di; p.gx = 0.8 * di; p.nhinRot = 0.5 * di
      // Mưa và tuyết thì co ro, nắng thì rũ.
      const lanh = khoang(ta, 2.4, 3.8, 0.3), nong = khoang(ta, 4.0, 5.3, 0.3)
      p.q += 0.06 * lanh + 0.09 * nong; p.dx += 1.5 * S(ta * 38) * lanh
      // Đứng lại, ngoái nhìn đường đã qua.
      const ngoai = muot((ta - 6.3) / 0.4); p.gx = tron(p.gx, -1.15, ngoai); p.gy = tron(p.gy, -0.25, ngoai); p.rot += -10 * ngoai; p.nhinRot = tron(p.nhinRot, -2, ngoai)
      if (ta > 7.9) { const u = muot((ta - 7.9) / 0.35); p.gx = tron(-1.15, 0, u); p.gy = tron(-0.25, 0, u); p.rot = tron(-10, 0, u); p.nhinRot *= 1 - u; if (ta > 8.2) p.mat = 'vui' }
      buong(p, 'T', [-42, -16], 1, { k: 0.8 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      const DOAN = [[0.4, '#a9bccb'], [2.2, '#cbd6e4'], [3.8, '#f6dfa6'], [5.4, '#cfe9f5']]
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, q = di0(ta) * 300
        const mua = khoang(ta, 0.4, 2.2, 0.35), tuyet = khoang(ta, 2.2, 3.8, 0.35), nang = khoang(ta, 3.8, 5.4, 0.35)
        let troi = '#cfe9f5'; for (const [t, c] of DOAN) troi = pha(troi, c, muot((ta - t + 0.2) / 0.4))
        let s = hop(-20, -20, 1044, 1044, 0, troi)
        if (nang > 0.02) { let tia = ''; for (let i = 0; i < 12; i++) { const a = rad(i * 30 + ta * 12); tia += `M${f(720 + C(a) * 130)} ${f(190 + S(a) * 130)}L${f(720 + C(a) * 184)} ${f(190 + S(a) * 184)}` } s += mo(nang, net(tia, '#f08a2c', 24) + cham(720, 190, 108, '#f2b632')) }
        if (mua + tuyet > 0.05) s += mo(Math.min(1, mua + tuyet), [[190, 150, 1], [560, 110, 0.85], [880, 170, 1.1]].map(([a, b, k]) => G(a + 14 * S(ta + a), b, 0, k, mien('M-100 30C-150 30-140-30-92-26C-86-78-2-86 20-40C52-76 126-48 108-6C150-4 146 34 100 30Z', mua > tuyet ? '#6d7b8e' : '#f4f6f9'))).join(''))
        // Đất và cây trôi qua.
        const sang0 = muot((ta - 5.9) / 0.6)
        const dat = pha(pha(pha('#a5bd8f', '#eef2f6', muot((ta - 2.3) / 0.6)), '#d9b26c', muot((ta - 3.9) / 0.5)), '#a5bd8f', muot((ta - 5.4) / 0.5))
        s += hop(-20, 820, 1044, 1044, 0, dat) + hop(-20, 884, 1044, 968, 0, '#c9b08a') + net('M-20 884H1044', '#a8895f', 8)
        for (let i = 0; i < 6; i++) { const X = (((i * 260 + 120 - q * 0.75) % 1560) + 1560) % 1560 - 200; if (sang0 < 0.99) s += mo(1 - sang0, G(X, 826, 0, 0.8 + (i % 3) * 0.14, i % 3 === 2 ? mien('M-52 6Q-56-52-6-54Q48-56 56 6Z', '#9d9484') : hop(-9, -70, 9, 4, 3, '#7d4f28') + mien('M0-200C62-180 82-112 52-66C30-44-30-44-52-66C-82-112-62-180 0-200Z', i % 2 ? '#7f9f68' : '#6a9a55') + (tuyet > 0.3 ? mien('M0-200C34-190 52-162 58-138Q30-156 12-140Q-12-164-58-138C-52-164-34-190 0-200Z', M.trang) : ''))) }
        for (let i = 0; i < 8; i++) { const X = (((i * 170 - q) % 1360) + 1360) % 1360 - 170; s += net(`M${f(X)} 996h60`, '#8a7a5c', 9) }
        // Dấu chân nét đứt đỏ dài mãi phía sau.
        const sang = muot((ta - 5.9) / 0.6)
        for (let i = 0; i < 16; i++) { const X = 440 - i * 74 + ((q % 74) - 37); if (X < -30 || i * 74 > q + 40) continue; s += mo(1 - sang, E(f(X), 926 + (i % 2 ? 14 : -10), 24, 11, M.son)) }
        // Ngoái lại: con đường nhỏ dần, có đủ mưa, tuyết, nắng.
        if (sang > 0.01) {
          let d = mien('M640 884C420 846 560 720 330 700C190 688 250 600 150 566L172 560C300 590 230 660 400 672C660 690 540 800 800 884Z', '#d9c39a', `stroke="#a8895f" stroke-width="7"`)
          d += dut('M712 878C480 830 560 706 360 686C220 672 260 596 168 566', M.son, 11, 26, 30)
          d += G(474, 578, 0, 1 + 0.04 * S(ta * 5), tiaLoe(0, 0, 62, '#f2b632', 14) + cham(0, 0, 52, '#f2b632'))
          d += G(302, 545, 0, 1.1, cham(0, 0, 54, '#f4f6f9', `stroke="#9fb0c4" stroke-width="7"`) + net([0, 60, 120].map((a) => `M${f(-C(rad(a)) * 36)} ${f(-S(rad(a)) * 36)}L${f(C(rad(a)) * 36)} ${f(S(rad(a)) * 36)}`).join(''), '#6f8fb8', 10))
          d += G(136, 440, 0, 1.12, mien('M-64 20C-96 20-90-20-58-16C-54-50 0-54 14-26C34-48 80-30 68-4C96-2 92 24 64 20Z', '#6d7b8e') + net('M-40 34l-8 30M-6 36l-8 30M28 34l-8 30', '#3f7fb4', 10))
          s += mo(sang, d)
        }
        let o = ''
        // Áo choàng: từ cổ, vạt bay về sau, sờn dần.
        const son = muot((ta - 3.9) / 1.0), R = (a, b) => m.raSan(p, [a, b]).map(f).join(' ')
        const mau = pha(pha('#7a4f96', '#5a3a72', muot((ta - 0.8) / 0.8)), '#b7a3bd', son)
        const bay = 8 * S(ta * 7) * (1 - muot((ta - 5.9) / 0.5))
        let d = `M${R(14, -44)}Q${R(-6, -46)} ${R(-20, -46)}C${R(-48, -46)} ${R(-64 - bay, -28)} ${R(-82 - bay, -4 - bay)}`
        const rach = 4 + 11 * son
        d += `L${R(-66 - bay / 2, -rach - 2)}L${R(-52, 0)}L${R(-40, -rach * 1.3)}L${R(-26, -1)}L${R(-10, -rach)}L${R(6, -2)}C${R(14, -16)} ${R(16, -30)} ${R(14, -44)}Z`
        const choang = mien(d, mau, `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`)
        let va = choang + net(`M${R(-24, -40)}Q${R(-44, -24)} ${R(-58 - bay, -10)}`, pha(mau, '#2c2622', 0.3), 7)
        const miengVa = muot((ta - 4.7) / 0.2)
        if (miengVa > 0.02) { const [a, b] = m.raSan(p, [-46 - bay / 2, -21]); va += G(a, b, -14, nay((ta - 4.7) / 0.3), hop(-24, -22, 24, 22, 5, '#e3a14d') + net('M-24-10h10M-24 10h10M14-10h10M14 10h10M-10-22v10M10-22v10M-10 12v10M10 12v10', M.muc, 5)) }
        if (ta > 2.4 && ta < 4.4) { const k = muot((ta - 2.5) / 0.6) * (1 - muot((ta - 3.9) / 0.4)); for (const [a, b, r] of [[-22, -38, 12], [22, -38, 12], [0, -113, 16]]) { const [X, Y] = m.raSan(p, [a, b]); va += k > 0.02 ? E(f(X), f(Y), f(r * 2.3 * k), f(r * k), M.trang, `stroke="#c4cfdd" stroke-width="4"`) : '' } }
        sau(mo(h, s + va))
        o += net(`M${R(-21, -38)}Q${R(0, -29)} ${R(21, -38)}`, mau, 4.6 * m.s) + cham(...m.raSan(p, [0, -33]).map(f), f(3.6 * m.s), '#f2b632')
        const uot = khoang(ta, 0.8, 2.5, 0.4)
        if (uot > 0.02) for (const [a, b, i] of [[-30, -84, 0], [31, -70, 1], [-48, -14, 2], [38, -38, 3], [8, -112, 4]]) { const u = (ta * 1.1 + i * 0.37) % 1, [X, Y] = m.raSan(p, [a, b + 18 * u]); o += giot(X, Y, uot * kep(u * 5) * kep((1 - u) * 5)) }
        if (mua > 0.02) { let r = ''; for (let i = 0; i < 40; i++) { const u = (ta * 1.7 + i * 0.271) % 1, X = ((i * 0.618) % 1) * 1180 - 60 - 70 * u; r += `M${f(X)} ${f(-20 + 900 * u)}l-6 46` } o += mo(mua, net(r, '#3f7fb4', 7)) }
        if (tuyet > 0.02) { for (let i = 0; i < 38; i++) { const u = (ta * 0.45 + i * 0.173) % 1; o += cham(f(((i * 0.618) % 1) * 1060 + 24 * S(u * 9 + i) - 20), f(-20 + 900 * u), 7 + (i % 3) * 3, M.trang, `opacity="${r2(tuyet)}" stroke="#aebbd0" stroke-width="3"`) } }
        if (nang > 0.02) { let r = ''; for (let i = 0; i < 4; i++) { const X = 130 + i * 250, Y = 800 - 30 * ((ta * 1.3 + i * 0.3) % 1); r += `M${X} ${f(Y)}q22-24 44 0t44 0` } o += mo(nang * 0.8, net(r, '#d9772f', 9)); const [a, b] = m.raSan(p, [30, -84]); o += giot(a, b + 30 * ((ta * 1.4) % 1), nang * 0.9, '#7cc0e4') }
        // Mắt vẫn sáng: đốm sáng nhỏ trong mắt.
        if (ta > 4.6) { const u = (ta - 4.6) % 1.4; if (u < 0.6) { const [a, b] = m.raSan(p, [22, -62]); o += ngoiSao(a, b, 30 * S((u / 0.6) * PI)) } }
        ve(mo(h, o))
      }
    },
  }
}
