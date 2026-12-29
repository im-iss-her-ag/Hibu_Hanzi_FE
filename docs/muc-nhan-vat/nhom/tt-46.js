/* CHỮ TRỪU TƯỢNG · 46. Quan hệ, đối xử, an nguy   (giao-viec-21.md)
   Mẻ 1: 互 谊 媒 约 遵 违 禁 拒 阻 碍. Hàm nhỏ ở đầu chép từ tt-44.js, tua và anTay chép từ dt-dong.js. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, khuat } = DO_CANH.tien, { toe, duongDut, muiTenTheo, so, buoc, vetGio } = DO_CANH.dt, { dauTich, dauSai, songAm } = DO_CANH
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s, ky = k) => (k <= 0.01 || ky <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const toi = (m, p, t, X, Y, u = 1, o = {}) => buong(p, t, m.vaoRieng(p, [X, Y]), u, { k: 0.6, ...o })
  const anTay = (p, t) => { p.tay[t] = { c: [phia(t) * 14, -38], k: 0.1, dai: 1, nghi: false } }
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], u = muot((t - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => tron(v, B[j + 1], u)) }
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const gach = (y, mau, vien) => hop(-20, y, 1044, 1044, 0, mau) + net(`M-20 ${y}H1044`, vien, 8)
  const qua = (Q, n = 9) => { const P = [Q[0]]; for (let i = 0; i < Q.length - 1; i++) { const a = Q[i - 1] ?? Q[i], b = Q[i], c = Q[i + 1], d = Q[i + 2] ?? c; for (let j = 1; j <= n; j++) { const u = j / n; P.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u))) } } return P }
  /** Một xúc tu trơn thon đi qua các điểm Q trên sân (gốc ở vai), k: mọc ra tới đâu, w: [nửa bề dày ở gốc, ở chót].
      vien: phần đầu (0…1) không viền giấy, để gốc tua liền vào thân. */
  const tua = (Q, k = 1, w = [15, 11], vien = 0.3, mau = 'var(--muc)') => {
    if (k < 0.04) return ''
    const P = qua(Q), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    const het = L.at(-1) * Math.min(1, k), Qs = P.filter((_, i) => L[i] <= het), T = [], R = []
    if (Qs.length < 3) return ''
    Qs.forEach((q, i) => { const a = Qs[Math.max(0, i - 1)], b = Qs[Math.min(Qs.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / h, ty = (b[1] - a[1]) / h, W = tron(w[0], w[1], L[i] / (het || 1)); T.push([q[0] - ty * W, q[1] + tx * W]); R.push([q[0] + ty * W, q[1] - tx * W]) })
    const ve = (A, B) => 'M' + [...A, ...[...B].reverse()].map(([a, b]) => `${f(a)} ${f(b)}`).join('L') + 'Z', d = ve(T, R), dau = (q, r, m) => cham(f(q[0]), f(q[1]), r, m)
    const j = Math.floor((Qs.length - 1) * vien), dv = ve(T.slice(j), R.slice(j))
    return mien(dv, GIAY, `stroke="${GIAY}" stroke-width="11" stroke-linejoin="round"`) + dau(Qs.at(-1), w[1] + 5.5, GIAY) + mien(d, mau) + dau(Qs.at(-1), w[1], mau) + dau(Qs[0], w[0], mau)
  }
  /** Chót tua vắt ngang cán hay vật đang cầm: một khúc xúc tu trơn, tâm (X, Y), nửa dài r, bề dày w. */
  const cuon = (X, Y, r, w, s = X < 512 ? -1 : 1) => { const d = `M${f(X - s * r * 1.15)} ${f(Y + r * 0.75)}Q${f(X - s * r * 0.1)} ${f(Y - r * 0.35)} ${f(X + s * r * 1.1)} ${f(Y - r * 0.15)}`; return net(d, GIAY, w + 9) + net(d, 'var(--muc)', w) }
  /** Vai của một con (toạ độ sân). t: 'T' hay 'P'. */
  const goVai = (m, p, t, x = 20, y = -25) => m.raSan(p, [phia(t) * x, y])
  const timVe = (mau = M.son) => mien('M0 40C-54 6-52-42-21-42C-7-42 0-30 0-23C0-30 7-42 21-42C52-42 54 6 0 40Z', mau, VN) + E(-22, -24, 8, 11, '#f08a76', 'transform="rotate(40 -22 -24)"')
  const bangPhang = (cx, cy, r, mau = '#fbe3a0') => (r < 3 ? '' : cham(f(cx), f(cy), f(r), mau))
  const giot = (x, y, k, mau = '#7cc0e4') => G(x, y, 0, k, mien('M0-22C10-4 14 4 14 10C14 28-14 28-14 10C-14 4-10-4 0-22Z', mau, vienGiay(6)))

  /* ================= 互: gãi lưng cho nhau cùng lúc, hai mũi tên thành một vòng ================= */
  CANH.互 = {
    lon: 4.0, dat: 846, D: 7.8,
    vai: {
      cam: { ai: 'muctinh', x: 318, them: ['aomau cam', 'mieng 0 cuoi 1.4 cuoito 2.0 cuoi 2.4 cuoito 6.2 ha 6.8 cuoito 7.8', 'maHong 2.4 8.6'] },
      lam: { ai: 'muctinh', x: 706, them: ['aomau lam', 'mieng 0 cuoi 0.9 cuoito 1.5 cuoi 2.4 cuoito 6.2 ha 6.8 cuoito 7.8', 'maHong 1.0 8.6'] },
    },
    dien: [],
    /** Mức vươn tua: [cam gãi lam, lam gãi cam]. */
    vuon(ta) {
      const tan = muot((ta - 6.25) / 0.5)
      return [Math.max(khoang(ta, 0.45, 1.5, 0.3), len(ta, 2.05, 0.35)) * (1 - tan), Math.max(khoang(ta, 1.3, 2.15, 0.3), len(ta, 2.05, 0.35)) * (1 - tan)]
    },
    sua(the, ta, vai) {
      const [a, b] = this.vuon(ta), tan = muot((ta - 6.2) / 0.9)
      const suong = [len(ta, 1.5, 0.3), len(ta, 0.75, 0.3)]
      ;['cam', 'lam'].forEach((ten, i) => {
        const p = the[ten], s = i ? -1 : 1, duoc = i ? (ta > 0.75 && ta < 1.45) || ta > 2.35 : (ta > 1.55 && ta < 2.1) || ta > 2.35, lam = i ? b : a
        p.chan = (j, [x, y]) => [x * (1.5 - 0.3 * tan), y]
        p.q += 0.06 + 0.28 * tan
        p.dy += (18 * tan) / vai[ten].m.s
        p.rot += -3 * s * lam * (1 - tan)
        p.gx = s * 0.8 * lam * (1 - suong[i])
        if (duoc) { p.mat = 'vui'; p.rot += 2.2 * S(ta * 15 + i) * (1 - tan); p.q += 0.015 * S(ta * 15) * (1 - tan) }
        if (tan > 0.3) p.mat = 'vui'
        if (i === 0 && a > 0.04) anTay(p, 'P'); if (i === 1 && b > 0.04) anTay(p, 'T')
        buong(p, i ? 'P' : 'T', [-s * (38 + 8 * tan), -8 + 6 * tan], tan, { k: 0.8 })
        buong(p, i ? 'T' : 'P', [s * (38 + 8 * tan), -8 + 6 * tan], tan, { k: 0.8 })
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mc = x.vai.cam.m, ml = x.vai.lam.m
      return (ta, the, { hien }) => {
        const h = kep(hien), [a, b] = this.vuon(ta), tan = muot((ta - 6.2) / 0.9), cao = 846
        let s = nen('#f2dfc0') + gach(856, '#d8b98c', '#b9935f') + E(512, 862, 430, 62, '#c97b5a') + E(512, 854, 392, 44, '#dc9470')
        const cx = mc.raSan(the.cam, [0, 0])[0], lx = ml.raSan(the.lam, [0, 0])[0]
        const gai = (pha) => 34 * S(ta * 15 + pha)
        // Phần tua đi sau lưng nằm ở lớp sau.
        const hi = [lx + 158, 612 + gai(0) * 0.5 + 220 * tan], lo = [cx - 158, 716 + gai(2) * 0.5 + 100 * tan]
        if (a > 0.04) s += tua([goVai(mc, the.cam, 'P'), [430, 644], [532, 622], [lx - 30, 590], hi], Math.min(1, a * 1.02), [15, 12], 0.05)
        if (b > 0.04) s += tua([goVai(ml, the.lam, 'T'), [594, 760], [492, 776], [cx + 30, 752], lo], Math.min(1, b * 1.02), [15, 12], 0.05)
        sau(mo(h, s))
        let o = ''
        // Chót tua vòng từ ngoài vào, gãi trên sườn.
        const chot = (P, s1, dy, k) => tua([P, [P[0] + s1 * 8, P[1] + 22], [P[0] - s1 * 6, P[1] + 40 + dy * 0.5], [P[0] - s1 * 34, P[1] + 44 + dy]], k, [12, 9], 0.15) + cham(f(P[0]), f(P[1]), 12, 'var(--muc)')
        const ka = kep((a - 0.72) / 0.28), kb = kep((b - 0.72) / 0.28)
        if (ka > 0.02) o += chot(hi, 1, gai(1), ka)
        if (kb > 0.02) o += chot(lo, -1, gai(3), kb)
        // Vạch gãi.
        const vg = (X, Y, s1, k) => (k < 0.9 ? '' : net(`M${f(X + s1 * 22)} ${f(Y - 4)}l${s1 * 30} -14M${f(X + s1 * 30)} ${f(Y + 30)}h${s1 * 34}M${f(X + s1 * 22)} ${f(Y + 60)}l${s1 * 30} 14`, '#a8703c', 10))
        if (Math.floor(ta * 7) % 2) o += vg(hi[0], hi[1], 1, a) + vg(lo[0], lo[1], -1, b); else o += vg(hi[0], hi[1] + 9, 1, a) + vg(lo[0], lo[1] + 9, -1, b)
        // Hai mũi tên đỏ chạy ngược chiều thành một vòng.
        const k1 = muot((ta - 2.5) / 0.6), k2 = muot((ta - 2.8) / 0.6)
        const ph = 1 + 0.025 * S(ta * 6)
        o += `<g transform="translate(512 600) scale(${r2(ph)}) translate(-512 -600)">` + muiTenTheo('M236 318C356 148 668 148 788 318', k1, { s: 0.95 }) + muiTenTheo('M788 920C668 1008 356 1008 236 920', k2, { s: 0.95 }) + '</g>'
        // Vũng mực dâng quanh chân: người chảy nhão vào vũng.
        if (tan > 0.02) for (const X of [cx, lx]) o += G(X, 866, 0, tan, mien('M-188 6C-178-18-140-8-112-22C-70-30 70-30 112-22C140-8 184-20 190 4C196 28 120 34 0 34C-130 34-194 32-188 6Z', 'var(--muc)') + E(-108, 8, 28, 7, '#4a453c') + E(212, 20, 22, 9, 'var(--muc)') + E(-204, 26, 16, 7, 'var(--muc)'))
        // Tim bay lên lúc tan.
        for (let i = 0; i < 3; i++) { const u = (ta - 6.4 - i * 0.28) / 1.4; if (u > 0 && u < 1) o += G(512 + (i - 1) * 46 + 14 * S(u * 7 + i), 620 - 220 * u, 6 * S(u * 9), 0.7 * nay(u * 3), timVe('#e2736a')) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 谊: đeo vòng tết cho nhau, hai vòng cùng sáng, cụng chót tua ================= */
  const VONG_C = ['#d0703a', '#fbd966'], VONG_L = ['#2f8fc4', '#bfe6f2']
  /** Vòng tết tâm (0, 0), bán kính ngang rx, dọc ry. nua: -1 nửa sau, 1 nửa trước, 0 cả vòng. */
  const vongTet = (rx, ry, mau, nua = 0) => {
    const d = nua === 0 ? `M0 ${f(-ry)}A${f(rx)} ${f(ry)} 0 1 1 -.1 ${f(-ry)}Z` : `M0 ${f(-ry)}A${f(rx)} ${f(ry)} 0 0 ${nua > 0 ? 1 : 0} 0 ${f(ry)}`
    return net(d, GIAY, 36) + net(d, mau[0], 25) + `<path d="${d}" fill="none" stroke="${mau[1]}" stroke-width="13" stroke-linecap="round" stroke-dasharray="3 25"/>`
  }
  CANH.谊 = {
    lon: 4.0, dat: 872, D: 7.8,
    vai: {
      cam: { ai: 'muctinh', x: 276, them: ['aomau cam', 'mieng 0 cuoi 2.8 cuoito 4.0 cuoi 5.0 cuoito 7.8', 'maHong 2.9 8.4'] },
      lam: { ai: 'muctinh', x: 748, them: ['aomau lam', 'mieng 0 cuoi 2.8 cuoito 4.0 cuoi 5.0 cuoito 7.8', 'maHong 2.9 8.4'] },
    },
    dien: [],
    xa(ta) { return muot((ta - 4.3) / 0.6) },
    sua(the, ta, vai) {
      const g = this.xa(ta), dua = 5 * S((ta - 4.9) * PI * 2 / 1.7) * khoang(ta, 4.9, 6.8, 0.3)
      ;['cam', 'lam'].forEach((ten, i) => {
        const p = the[ten], m = vai[ten].m, s = i ? -1 : 1
        m.x = tron(i ? 748 : 276, i ? 684 : 340, g)
        anTay(p, i ? 'T' : 'P')
        p.gx = s * 0.85 * (1 - 0.6 * len(ta, 4.9, 0.4)); p.gy = 0.4 * khoang(ta, 0.7, 2.7, 0.3) - 0.5 * khoang(ta, 4.6, 5.4, 0.3)
        p.rot += s * 4 * khoang(ta, 0.7, 3.9, 0.3) + dua + s * 2 * g
        p.dy -= 9 * xung(ta, 3.45, 3.8)
        if (ta > 3.45) p.mat = 'vui'
        if (ta > 2.85 && ta < 3.45) p.mat = 'tron'
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mc = x.vai.cam.m, ml = x.vai.lam.m
      return (ta, the, { hien }) => {
        const h = kep(hien), g = this.xa(ta)
        let s = nen('#efe3ee') + gach(872, '#cdb0c4', '#a98aa3')
        const A = goVai(mc, the.cam, 'P'), B = goVai(ml, the.lam, 'T')
        // Chót tua: giơ vòng → chìa ra nhận → cụng nhau → cùng giơ cao.
        const lac = 8 * S(ta * 9)
        // Cam đeo trước: lam giơ cao tua (vẫn cầm vòng của mình) để nhận vòng ở cổ tua, rồi đổi lại.
        const Pc = moc(ta, [[0, 446, 600], [0.6, 446, 600], [1.08, 566, 700], [1.45, 566, 700], [1.75, 500, 500], [2.05, 500, 500], [2.6, 486, 610], [3.0, 455, 650], [3.45, 500, 672], [3.9, 500, 672], [4.45, 500, 712], [4.95, 505, 750]])
        const Pl = moc(ta, [[0, 578, 600], [0.6, 578, 600], [1.05, 520, 500], [1.5, 520, 500], [2.05, 458, 700], [2.45, 458, 700], [2.8, 566, 660], [3.0, 569, 650], [3.45, 524, 672], [3.9, 524, 672], [4.45, 524, 712], [4.95, 519, 750]])
        const dx = S((ta - 4.9) * PI * 2 / 1.7) * 18 * khoang(ta, 4.9, 6.8, 0.3)
        Pc[0] += dx; Pl[0] += dx
                const duong = (Q0, P, s1) => [Q0, [Q0[0] + s1 * 58, Q0[1] + 30], [(Q0[0] + P[0]) / 2 + s1 * 24, (Q0[1] + P[1]) / 2 + 26], P]
        const Dc = duong(A, Pc, 1), Dl = duong(B, Pl, -1)
        /* Chỗ và hướng trên tua, cách chót một đoạn lui. */
        const tren = (Q, lui) => { const P = qua(Q); let i = P.length - 1, L = 0; while (i > 1 && L < lui) { L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); i-- } const a = P[Math.max(0, i - 2)], b = P[Math.min(P.length - 1, i + 2)]; let g1 = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / PI; if (g1 > 90) g1 -= 180; if (g1 < -90) g1 += 180; return [P[i][0], P[i][1], g1] }
        /* Vòng màu cam: cam giơ, rồi đeo vào tua của lam. Vòng màu lam ngược lại. */
        const vong = (deo, dangCam, tuaNhan, mau, lui) => {
          const u = muot((ta - deo) / 0.3)
          if (u <= 0) { const [X, Y] = dangCam; return { X, Y, rx: 58, ry: 58, g: lac * khoang(ta, 0.05, 0.8, 0.2), u: 0, mau } }
          const [X, Y, g1] = tren(tuaNhan, lui)
          return { X: tron(dangCam[0], X, u), Y: tron(dangCam[1], Y, u) - 40 * S(u * PI), rx: tron(58, 27, u), ry: tron(58, 50, u), g: g1 * u, u, mau }
        }
        const Vc = vong(1.08, [Pc[0] - 4, Pc[1] - 58], Dl, VONG_C, tron(100, 56, muot((ta - 2.5) / 0.4))), Vl = vong(2.05, [Pl[0] + 4, Pl[1] - 58], Dc, VONG_L, 58)
        const sang = len(ta, 2.8, 0.25), nhay = 1 + 0.14 * S((ta - 2.8) * 7) * sang
        for (const V of [Vc, Vl]) if (sang > 0.01) s += mo(0.9 * sang, bangPhang(V.X, V.Y, 66 * nay((ta - 2.8) / 0.35) * nhay, '#fff1a8'))
        sau(mo(h, s))
        const ve1 = (V, nua) => G(V.X, V.Y, V.g, 1, vongTet(V.rx, V.ry, V.mau, V.u > 0.6 ? nua : 0))
        let o = ''
        for (const V of [Vc, Vl]) if (V.u > 0.6) o += ve1(V, -1)
        o += tua(Dc, 1, [15, 11], 0.3) + tua(Dl, 1, [15, 11], 0.3)
        for (const V of [Vc, Vl]) o += ve1(V, 1)
        // Đang cầm vòng thì chót tua vắt ngang mép dưới.
        if (Vc.u < 0.5) o += cuon(Pc[0], Pc[1] - 4, 20, 20, 1)
        if (Vl.u < 0.5) o += cuon(Pl[0], Pl[1] - 4, 20, 20, -1)
        o += toe(Vc.X, Vc.Y, (ta - 2.8) / 0.45, { n: 9, r: 74, d: 66, w: 15, mau: '#f2b632' }) + toe(Vl.X, Vl.Y, (ta - 2.8) / 0.45, { n: 9, r: 74, d: 66, w: 15, mau: '#f2b632' })
        // Cụng: tia và tim.
        o += toe(512 + dx, 672, (ta - 3.45) / 0.4, { n: 10, r: 46, d: 80, w: 16, mau: '#e58a2a' })
        const tim = nay((ta - 3.5) / 0.35)
        if (tim > 0.01) { const Y = tron(520, 440, muot((ta - 4.3) / 0.65)); o += G(512 + dx, Y - 6 * S(ta * 3), 0, tim * (1.25 + 0.08 * S(ta * 7)), timVe()) }
        for (let i = 0; i < 3; i++) { const u = (ta - 4.9 - i * 0.45) / 1.2; if (u > 0 && u < 1) o += G(512 + (i - 1) * 110, 380 - 130 * u, 0, 0.5 * nay(u * 3) * (1 - kep((u - 0.7) / 0.3)), timVe('#e2736a')) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 媒: bà mối kéo hai chót tua đặt vào nhau ================= */
  DO_THEM.bamoi46 = () => [
    { lop: 'truoc', thu: 1, goc: [0, -100], vien: 1, ve: mien('M-34-84C-42-110-24-130 0-130C24-130 42-110 34-84C22-96 10-99 0-99C-10-99-22-96-34-84Z', '#b23a4a') + mien('M28-108Q50-116 52-100Q40-96 30-99ZM29-104Q48-96 44-82Q34-90 27-96Z', '#b23a4a') + cham(29, -103, 5.5, '#8c2a3a') + [[-16, -114], [2, -120], [17, -111], [-4, -106]].map(([X, Y]) => cham(X, Y, 2.6, '#fbd966')).join('') },
    { lop: 'mat', thu: 0, goc: [0, -40], theo: 1, ve: cham(18, -39, 3.4, '#6b3a22', 'stroke="#c97b5a" stroke-width="1.2"') },
  ]
  DO_THEM.hoa46 = () => [{ lop: 'truoc', thu: 1, goc: [22, -100], vien: 1, ve: [0, 72, 144, 216, 288].map((a) => cham(22 + 9 * C((a * PI) / 180), -101 + 9 * S((a * PI) / 180), 7.5, '#e0607f')).join('') + cham(22, -101, 6, '#fbd966') }]
  const quatGiay = mien('M0 0L-82-64Q-60-106 0-112Q60-106 82-64Z', '#f6e2b8', vienGiay(8)) + net('M0 0L-58-90M0 0L-22-108M0 0L22-108M0 0L58-90', '#b5654a', 6) + mien('M-52-80Q0-116 52-80L40-64Q0-90-40-64Z', '#d4607f') + cham(0, 0, 10, '#8d5a2e')
  CANH.媒 = {
    lon: 3.45, dat: 866, D: 8,
    vai: {
      ba: { ai: 'muctinh', x: 512, lon: 1.14, them: ['aomau tia', 'bamoi46', 'mieng 0 cuoi 1.9 cuoito 2.3 cuoi 3.6 cuoito 4.0 cuoi 4.4 cuoito 4.8 cuoi 5.3 cuoito 8'] },
      trai: { ai: 'muctinh', x: 176, them: ['aomau lam', 'mieng 0 ngang 2.75 o 3.6 cuoi 6.2 cuoito 8', 'maHong 0 9', 'mohoi 0.5 2.4'] },
      gai: { ai: 'muctinh', x: 848, them: ['aomau hong', 'hoa46', 'mieng 0 ngang 2.75 o 3.6 cuoi 6.2 cuoito 8', 'maHong 0 9'] },
    },
    dien: [],
    /** Lùi: bà ra sau, hai đứa xích lại. */
    lui(ta) { return muot((ta - 5.55) / 0.8) },
    sua(the, ta, vai) {
      const L = this.lui(ta), ba = the.ba, bm = vai.ba.m
      bm.s0 ??= bm.s; bm.s = bm.s0 * (1 - 0.28 * L); bm.y = tron(866, 726, L)
      ;['trai', 'gai'].forEach((ten, i) => {
        const p = the[ten], m = vai[ten].m, s = i ? -1 : 1
        m.x = tron(i ? 848 : 176, i ? 758 : 266, L)
        const keo = len(ta, i ? 1.6 : 0.8, 0.4), ngo = len(ta, 3.5, 0.35)
        p.gx = tron(-s * 0.95, s * 0.95, ngo); p.gy = tron(0.3, 0, ngo)
        if (ta < 3.5) p.gy = 0.55
        p.rot += -s * 5 * (1 - keo) + s * 5 * khoang(ta, i ? 1.6 : 0.8, 3.4, 0.3) + s * 3 * L + 1.5 * S(ta * 7) * (1 - len(ta, 0.8, 0.2))
        p.dy -= 10 * xung(ta, 2.65, 3.0)
        if (ta < 0.8 + 0.8 * i) p.mat = 'ngu'
        if (ta > 2.65 && ta < 3.5) p.mat = 'tron'
        if (ta > 6.4) p.mat = 'vui'
        if (ta > (i ? 1.45 : 0.65)) anTay(p, i ? 'T' : 'P')
      })
      ba.gx = moc(ta, [[0.4, 0], [0.75, -0.9], [1.3, -0.9], [1.6, 0.9], [2.1, 0.9], [2.4, 0], [3.2, 0], [3.7, -0.8], [4.3, -0.8], [4.7, 0.8], [5.3, 0.8], [5.7, 0]].map(([a, b]) => [a, b]))[0]
      ba.gy = 0.6 * khoang(ta, 2.0, 3.0, 0.3)
      ba.rot += 3 * S(ta * 8) * khoang(ta, 3.6, 5.4, 0.3)
      if (ta > 2.9 && ta < 3.6) ba.mat = 'vui'
      if (ta > 4.4) ba.mat = 'vui'
      const cam = 1 - len(ta, 3.35, 0.35)
      if (ta > 0.45 && cam > 0.02) anTay(ba, 'T'); if (ta > 1.25 && cam > 0.02) anTay(ba, 'P')
      if (ta >= 3.7) toi(bm, ba, 'P', tron(656, 586, L), tron(690, 560, L), len(ta, 3.6, 0.25), { k: 1 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mb = x.vai.ba.m, mt = x.vai.trai.m, mg = x.vai.gai.m
      return (ta, the, { hien }) => {
        const h = kep(hien), L = this.lui(ta)
        let s = nen('#f6dccb') + gach(866, '#d9a882', '#b98260')
        const denLong = (X) => net(`M${X} -20V92`, '#8d5a2e', 8) + E(X, 150, 56, 60, M.son, VN) + hop(X - 30, 82, X + 30, 100, 6, '#dda033') + hop(X - 30, 200, X + 30, 218, 6, '#dda033') + net(`M${X} 218v46`, '#dda033', 9)
        s += denLong(100) + denLong(924)
        const tim = nay((ta - 2.75) / 0.35)
        if (tim > 0.01) s += bangPhang(512, 250, 132 * tim * (1 + 0.05 * S(ta * 5)), '#fdeacb')
        sau(mo(h, s))
        let o = ''
        // Hai tua của đôi trẻ, được kéo dần tới giữa.
        const den = (i) => { const a = i ? 1.6 : 0.8, m = i ? mg : mt, p = the[i ? 'gai' : 'trai'], s1 = i ? -1 : 1, X0 = m.raSan(p, [0, 0])[0]
          const A = goVai(m, p, i ? 'T' : 'P'), nghi = [X0 + s1 * 140, 790], ra = [512 - s1 * tron(96, 110, L), tron(778, 790, L)], vao = [512 - s1 * 9, tron(766, 776, L)]
          const u = muot((ta - a) / 0.4), v = muot((ta - 2.45) / 0.3)
          const P = [tron(tron(nghi[0], ra[0], u), vao[0], v), tron(tron(nghi[1], ra[1], u), vao[1], v)]
          return { A, P, Q: [A, [A[0] + s1 * 52, A[1] + 36], [(A[0] + P[0]) / 2 + s1 * 18, Math.max(A[1], P[1]) + 24], P], k: len(ta, a - 0.15, 0.25) }
        }
        const T = den(0), Ga = den(1)
        if (ta > 0.65) o += tua(T.Q, 1, [12, 10], 0.3)
        if (ta > 1.45) o += tua(Ga.Q, 1, [12, 10], 0.3)
        // Tua bà mối: vươn ra, nắm lấy chót tua hai đứa, rồi buông.
        const nam = (i, D) => {
          const s1 = i ? -1 : 1, a = i ? 1.6 : 0.8, k = khoang(ta, a - 0.35, 3.62, 0.3); if (k < 0.04) return ''
          const A = goVai(mb, the.ba, i ? 'P' : 'T'), Pn = [D.P[0] - s1 * tron(40, 98, muot((ta - 2.45) / 0.3)), D.P[1] + 6]
          const Q = [A, [A[0] - s1 * 74, A[1] + 6], [Pn[0] - s1 * 40, Pn[1] - 52], [Pn[0], Pn[1] - 14]]
          return tua(Q, k, [13, 11], 0.3) + (k > 0.93 ? cuon(Pn[0] + s1 * 2, Pn[1] - 2, 18, 20, -s1) : '')
        }
        o += nam(0, T) + nam(1, Ga)
        o += toe(512, tron(766, 776, L) - 10, (ta - 3.0) / 0.4, { n: 7, r: 26, d: 50, w: 12, mau: M.son, g0: 200, g1: 340 })
        // Quạt của bà.
        if (ta > 3.8) { const [X, Y] = mb.raSan(the.ba, the.ba.tay.P.c), k = nay((ta - 3.8) / 0.3), pq = 24 + 26 * S((ta - 3.8) * PI * 2 / 0.55) * (1 - 0.6 * L); o += G(X, Y, pq, k * (1 - 0.15 * L), quatGiay) + cuon(X, Y - 2, 17, 17, 1) }
        // Tim.
        o += toe(512, tron(766, 776, L) + 6, (ta - 2.72) / 0.4, { n: 9, r: 40, d: 70, w: 14, mau: M.son, g0: 20, g1: 160 })
        if (tim > 0.01) o += G(512, 244 - 8 * S(ta * 3), 0, tim * (2.1 + 0.12 * S(ta * 8) * (ta < 3.8 ? 1 : 0.4)), timVe())
        o += toe(512, 250, (ta - 2.8) / 0.5, { n: 12, r: 110, d: 80, w: 16, mau: '#f2b632' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 约: ngoắc tua hẹn nhau, khoanh ngày trên lịch, tới ngày thì gặp ================= */
  CANH.约 = {
    lon: 3.95, dat: 902, D: 8,
    vai: {
      cam: { ai: 'muctinh', x: 204, them: ['aomau cam', 'mieng 0 cuoi 2.0 cuoito 2.6 cuoi 3.8 cuoito 4.6 cuoi 6.4 cuoito 8'] },
      lam: { ai: 'muctinh', x: 820, them: ['aomau lam', 'mieng 0 cuoi 2.0 cuoito 2.6 cuoi 3.8 cuoito 4.6 cuoi 6.4 cuoito 8'] },
    },
    dien: [],
    /** Ngoắc: mức vươn tua vào móc. */
    ngoac(ta) { return khoang(ta, 0.5, 2.52, 0.3) },
    an(ta) { return muot((ta - 5.15) / 0.3) * (1 - muot((ta - 6.05) / 0.35)) },
    sua(the, ta, vai) {
      const u = this.ngoac(ta), an = this.an(ta)
      ;['cam', 'lam'].forEach((ten, i) => {
        const p = the[ten], s = i ? -1 : 1
        p.hien = 1 - an
        p.gx = s * 0.85 * khoang(ta, 0.3, 2.3, 0.3); p.gy = 0.3 * khoang(ta, 0.6, 2.3, 0.3)
        if (ta > 2.45 && ta < 3.8) { p.gx = s * 0.9; p.gy = -0.8 }
        p.rot += s * 6 * u
        if (ta > 1.3 && ta < 2.2) p.mat = 'vui'
        const gat = xung(ta, 3.9, 4.25) + xung(ta, 4.4, 4.75)
        p.q += 0.09 * gat; p.gy += 0.8 * gat; if (gat > 0.2) p.mat = 'vui'
        if (u > 0.04) anTay(p, i ? 'T' : 'P')
        if (i === 1 && ta > 2.5 && ta < 3.95) anTay(p, 'T')
        const vay = len(ta, 6.35, 0.3)
        if (vay > 0) { buong(p, i ? 'P' : 'T', [-s * (41 + 6 * S(ta * 11)), -96], vay, { k: 0.8 }); p.dy -= 14 * Math.abs(S((ta - 6.3) * 6.5)) * khoang(ta, 6.35, 7.6, 0.2); p.mat = 'vui'; p.rot += s * 3 * S(ta * 6) * vay }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mc = x.vai.cam.m, ml = x.vai.lam.m
      /* Lịch: khung x 300…724, lưới 4 cột 3 hàng. */
      const oX = (i) => 352 + (i % 4) * 106.7, oY = (i) => 264 + Math.floor(i / 4) * 108
      const DAU = 'M564 331C620 328 634 366 628 392C618 426 532 432 508 392C494 350 540 326 586 340'
      const khungLich = hop(300, 96, 724, 540, 26, '#fffdf6', `stroke="#8d5a2e" stroke-width="12"`) + hop(306, 102, 718, 204, 18, M.son) + [380, 644].map((X) => net(`M${X} 74V136`, '#8f9592', 24) + net(`M${X} 74V136`, '#c9c5bc', 9)).join('') + [448, 512, 576].map((X) => cham(X, 154, 13, '#fffdf6')).join('')
      return (ta, the, { hien }) => {
        const h = kep(hien), u = this.ngoac(ta), an = this.an(ta)
        let s = nen('#dfe9d4') + gach(902, '#bfcd9f', '#94a876') + khungLich
        const lat = ta >= 5.3
        if (!lat) {
          const nh = Math.max(xung(ta, 3.95, 4.25), xung(ta, 4.4, 4.7), xung(ta, 4.8, 5.1))
          if (ta > 3.9) s += hop(oX(6) - 48, oY(6) - 48, oX(6) + 48, oY(6) + 48, 14, nh > 0.3 ? '#fbd966' : '#fdeeb4')
          for (let i = 0; i < 12; i++) s += so(oX(i), oY(i), i + 1, i === 6 ? 70 : 50, i === 6 ? M.muc : '#7a6f5c')
          const k = muot((ta - 2.75) / 0.7)
          if (k > 0.01) s += `<path d="${DAU}" fill="none" stroke="${M.son}" stroke-width="15" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(k * 100)} 200"/>`
        } else {
          // Lật từng tờ tới đúng ngày 7.
          const TO = [[5.3, 3], [5.48, 4], [5.66, 5], [5.84, 6], [6.02, 7]]
          let i = 0; while (i < TO.length - 1 && ta >= TO[i + 1][0]) i++
          const u1 = kep((ta - TO[i][0]) / 0.18), n = TO[i][1]
          s += so(512, 376, n, 230, n === 7 ? M.son : '#7a6f5c')
          if (n === 7) { const k = muot((ta - 6.1) / 0.4); s += `<path d="M560 226C700 232 712 516 512 520C320 524 300 248 494 230C530 226 560 232 590 250" fill="none" stroke="${M.son}" stroke-width="24" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(k * 100)} 200"/>` }
          if (u1 < 1) s += G(512, 204, 0, 1, hop(-200, 0, 200, 322, 10, '#f4ead2', 'stroke="#c9b893" stroke-width="6"') + so(0, 172, n - 1, 230, '#a89c85'), Math.max(0.02, 1 - u1))
          s += toe(512, 372, (ta - 6.06) / 0.45, { n: 12, r: 190, d: 80, w: 18, mau: '#f2b632' })
        }
        sau(mo(h, s))
        let o = ''
        // Ngoắc tua: hai chót tua bắt chéo, cong lên, lắc hai cái.
        if (u > 0.04) {
          const lac = 26 * S((ta - 1.35) * PI * 2 / 0.42) * khoang(ta, 1.35, 2.19, 0.1)
          const A = goVai(mc, the.cam, 'P'), B = goVai(ml, the.lam, 'T'), d = lac
          const trai = [A, [348, 812], [440, 806 + d * 0.5], [518, 768 + d], [560, 696 + d]]
          const phai = [B, [676, 812], [584, 806 + d * 0.5], [506, 768 + d], [464, 696 + d]]
          const k = Math.min(1, u * 1.04)
          o += tua(trai, k, [16, 12], 0.25) + tua(phai, k, [16, 12], 0.25)
          o += toe(512, 766, (ta - 0.95) / 0.4, { n: 9, r: 92, d: 60, w: 14, mau: '#e58a2a' })
        }
        // Bút đỏ của lam khoanh ngày.
        const kb = khoang(ta, 2.5, 3.95, 0.3)
        if (kb > 0.04) {
          const k = muot((ta - 2.75) / 0.7), dp = DO_CANH.dt.doDuong(DAU), [px, py] = dp.tai(dp.L * k)
          const B = goVai(ml, the.lam, 'T'), mui = [tron(B[0] - 90, px, muot(kb * 1.3)), tron(B[1] - 40, py, muot(kb * 1.3))], tay = [mui[0] + 96, mui[1] + 76]
          o += tua([B, [B[0] - 62, B[1] - 14], [tay[0] + 6, tay[1] + 92], tay], Math.min(1, kb * 1.05), [15, 12], 0.25)
          if (kb > 0.6) o += net(`M${f(mui[0] + 14)} ${f(mui[1] + 11)}L${f(tay[0] + 26)} ${f(tay[1] + 20)}`, GIAY, 40) + net(`M${f(mui[0] + 14)} ${f(mui[1] + 11)}L${f(tay[0] + 26)} ${f(tay[1] + 20)}`, M.son, 28) + mien(`M${f(mui[0])} ${f(mui[1])}L${f(mui[0] + 30)} ${f(mui[1] + 8)}L${f(mui[0] + 10)} ${f(mui[1] + 32)}Z`, '#f2ddb6') + cham(f(mui[0] + 4), f(mui[1] + 4), 8, M.son) + cuon(tay[0], tay[1], 17, 20, 1)
        }
        if (ta > 6.35 && ta < 7.3) o += toe(204, 420, (ta - 6.35) / 0.45, { n: 7, r: 60, d: 50, w: 12, mau: '#f2b632', g0: 200, g1: 340 }) + toe(820, 420, (ta - 6.35) / 0.45, { n: 7, r: 60, d: 50, w: 12, mau: '#f2b632', g0: 200, g1: 340 })
        for (let i = 0; i < 3; i++) { const u1 = (ta - 6.5 - i * 0.22) / 1.3; if (u1 > 0 && u1 < 1) o += G(512 + (i - 1) * 90, 760 - 120 * u1, 0, 0.8 * nay(u1 * 3), timVe('#e2736a')) }
        if (an > 0.02) for (const X of [204, 820]) o += toe(X, 700, an, { n: 10, r: 60, d: 90, w: 18, mau: '#fffdf6' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 遵 违: cùng một ngã tư đêm, đèn đỏ ================= */
  /** Ngã tư nhìn thẳng. den: 'tat' | 'do' | 'xanh'. nhin: hướng mắt của cột đèn (-1…1). k: đèn vừa bật (0…1). */
  const ngaTu = (den, nhin, k = 1, chop = 0) => {
    let s = nen('#54708f') + cham(150, 150, 66, '#f7e2a4') + cham(178, 132, 56, '#54708f')
    s += [[60, 200], [300, 110], [396, 250], [700, 90], [850, 170]].map(([X, Y]) => net(`M${X - 9} ${Y}h18M${X} ${Y - 9}v18`, '#f7e2a4', 5)).join('')
    s += mien('M-20 640V500H90V440H190V540H300V478H392V640ZM700 640V470H770V520H850V420H960V500H1044V640Z', '#45607d')
    s += [[120, 480], [150, 520], [330, 520], [730, 500], [880, 470], [920, 540]].map(([X, Y]) => hop(X, Y, X + 22, Y + 28, 3, '#f2d98a')).join('')
    s += hop(-20, 622, 1044, 1044, 0, '#a8a294')
    // Mặt đường chạy thẳng vào xa, vạch qua đường, vạch dừng bên lề trái.
    s += mien('M270 1044L506 622H664L930 1044Z', '#5d6368')
    s += net('M585 640v26M585 694v44', '#e6c65a', 9)
    const x = (y, u) => tron(tron(506, 270, (y - 622) / 422), tron(664, 930, (y - 622) / 422), u)
    for (let i = 0; i < 6; i++) { const a = 0.07 + i * 0.152, b = a + 0.082; s += mien(`M${f(x(790, a))} 790L${f(x(790, b))} 790L${f(x(950, b))} 950L${f(x(950, a))} 950Z`, '#f4efe0') }
    s += net('M262 1044L501 622', '#fffdf6', 24) + net('M938 1044L670 622', '#d9d3c4', 14)
    // Cột đèn có mắt.
    s += hop(874, 500, 914, 900, 12, '#3b4046', VN) + E(894, 898, 62, 20, '#2f3338') + hop(820, 196, 968, 520, 40, '#2f3338', VN) + hop(826, 86, 962, 206, 56, '#4a525a', VN)
    const DEN = [['do', 264, '#e0392b', '#f08a76'], ['vang', 358, '#f2b632', '#fbe3a0'], ['xanh', 452, '#46b36a', '#a8e8b8']]
    for (const [ten, Y, mau, nhat] of DEN) {
      const bat = den === ten
      if (bat) s += cham(894, Y, f(80 * nay(k)), mau, 'opacity=".42"')
      s += cham(894, Y, 40, bat ? mau : '#565c62', `stroke="#1d1a16" stroke-width="6"`) + (bat ? cham(882, Y - 13, 11, nhat) : '')
    }
    s += [-32, 32].map((d) => cham(894 + d, 142, 24, '#fffdf6') + (chop ? net(`M${894 + d - 16} 142h32`, '#1d1a16', 9) : cham(f(894 + d + nhin * 10), 146, 12, '#1d1a16'))).join('')
    return s
  }
  const laKho = (X, Y, g, k = 1) => G(X, Y, g, k, mien('M-30 0Q-8-28 30-8Q12 24-30 0Z', '#c4772e', vienGiay(5)) + net('M-28 0Q0-6 22-7', '#8d5a2e', 4))
  CANH.遵 = {
    lon: 3.55, dat: 888, D: 8,
    vai: { muc: { ai: 'muctinh', x: 190, them: ['aomau lam', 'mieng 0 ngang 4.7 cuoi 6.5 cuoito 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc
      buoc(vai, the, 'muc', ta, [[4.95, 190, 888], [6.65, 648, 888]])
      const dung = khoang(ta, 0.55, 4.75, 0.3)
      p.q -= 0.045 * dung
      for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 33, -9], dung, { k: 0.5 })
      // Nhìn trái, nhìn phải.
      if (ta > 0.6 && ta < 4.6) { p.gx = moc(ta, [[0.6, 0.6], [1.0, 0.9], [1.3, -1], [1.95, -1], [2.25, 1], [2.9, 1], [3.2, 0], [4.6, 0]])[0]; p.gy = ta > 0.6 && ta < 1.1 ? -0.9 : 0 }
      // Nhấp nhổm: rướn tới rồi rụt chân về.
      const nhip = xung(ta, 3.35, 3.85) + 0.7 * xung(ta, 3.9, 4.3)
      p.dx += 8 * nhip; p.rot += 6 * nhip
      if (nhip > 0.01) p.chan = (i, [x, y]) => (i === 4 ? [x + 20 * nhip, y - 14 * nhip] : [x, y])
      if (ta > 3.35 && ta < 4.3) { p.gx = 0.8; p.gy = 0.9 }
      if (ta > 4.6 && ta < 4.95) { p.gx = 0.9; p.gy = -0.9; p.mat = 'tron' }
      if (ta > 6.65) { p.mat = 'vui'; p.dy -= 10 * xung(ta, 6.75, 7.05) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        const den = ta < 0.5 ? 'tat' : ta < 4.6 ? 'do' : 'xanh'
        sau(mo(h, ngaTu(den, -0.9, den === 'xanh' ? (ta - 4.6) / 0.3 : (ta - 0.5) / 0.3, ta > 6.6 && ta < 7.1)))
        let o = toe(894, den === 'xanh' ? 452 : 264, (ta - (den === 'xanh' ? 4.6 : 0.5)) / 0.45, { n: 10, r: 62, d: 60, w: 14, mau: den === 'xanh' ? '#c6f2d0' : '#ffd0c4' })
        // Lá khô lăn qua đường vắng.
        for (const [t0, Y, k] of [[1.7, 962, 1.25], [2.25, 996, 0.95], [2.6, 944, 0.8]]) { const u = (ta - t0) / 2.2; if (u > 0 && u < 1) o += laKho(1070 - 1150 * u, Y - 30 * Math.abs(S(u * 11)), -720 * u, k) }
        o += dauTich(648, 372, muot((ta - 6.65) / 0.45), 1.45, '#8ae08a')
        o += toe(648, 372, (ta - 7.05) / 0.4, { n: 10, r: 130, d: 56, w: 14, mau: '#fffdf6' })
        ve(mo(h, o))
      }
    },
  }

  const veCoi = (k, t) => G(0, 0, -12 + 7 * S(t * 55), k, net('M-84-22C-120-40-122 26-88 26', '#8f9592', 12) + hop(-10, -44, 96, -4, 10, '#c9ccd0', VN) + cham(-22, 6, 54, '#c9ccd0', VN) + E(-24, 8, 22, 22, '#8f9592') + hop(16, -52, 46, -42, 3, '#5f6b73'))
  const vePhat = (k, g) => G(0, 0, g, k, hop(-44, -58, 44, 58, 8, '#fffdf6', `stroke="#8d5a2e" stroke-width="7"`) + hop(-44, -58, 44, -30, 6, M.son) + net('M-26-8H26M-26 14H26M-26 36H6', '#7a6f5c', 9))
  CANH.违 = {
    lon: 3.55, dat: 888, D: 8,
    vai: {
      muc: { ai: 'muctinh', x: 190, them: ['aomau cam', 'mieng 0 cuoi 2.1 cuoito 3.2 o 3.9 meo 8', 'mohoi 3.3 5.2 ban'] },
      cs: { ai: 'canhsat', x: 1180, lon: 0.94, rieng: 1, them: ['mieng -52:1 0 ngang 3.3 ha 3.8 ngang 8'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, c = the.cs, mc = vai.cs.m
      const Q = ta < 5.7 ? [[1.5, 190, 888], [2.75, 540, 888]] : [[5.8, 540, 888], [7.0, 190, 888]]
      buoc(vai, the, 'muc', ta, Q, { nhanh: ta < 2.8 ? 1.3 : 0 })
      // Liếc quanh rồi chạy.
      if (ta > 0.7 && ta < 1.5) { p.gx = moc(ta, [[0.7, 0], [0.9, -1], [1.1, -1], [1.3, 1]])[0]; p.q += 0.08 * khoang(ta, 1.15, 1.55, 0.15); p.rot -= 4 * khoang(ta, 1.2, 1.55, 0.15) }
      const chay = khoang(ta, 1.55, 2.8, 0.15)
      for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [t === 'T' ? -58 : 40, t === 'T' ? -62 + 10 * S(ta * 22) : -30 - 16 * S(ta * 22)], chay, { k: 0.5 })
      if (ta > 1.6 && ta < 2.9) p.mat = 'vui'
      const khung = xung(ta, 3.25, 3.65)
      p.rot -= 12 * khung; p.q -= 0.07 * khung; p.dx -= 6 * khung
      if (ta > 3.2 && ta < 4.0) { p.mat = 'tron'; p.gx = 0.9; p.gy = -0.3 }
      const cui = khoang(ta, 4.15, 5.7, 0.35)
      p.q += 0.11 * cui; p.rot += 8 * cui
      if (ta > 4.15) { p.mat = 'buon'; p.gy = 0.8 * cui; p.gx = ta > 5.75 && ta < 7.0 ? -0.8 : 0.3 }
      if (ta > 7.05) { p.gx = 0.8; p.gy = -0.8 }
      // Cảnh sát bước ra chặn.
      c.hien = ta > 3.0 ? 1 : 0
      mc.x = 1180; buoc(vai, the, 'cs', ta, [[3.0, 1130, 888], [3.45, 816, 888]], { nhin: 0 })
      c.gx = -0.9; if (ta > 5.9) c.gx = -1
      const dua = len(ta, 3.9, 0.35)
      if (ta > 3.3) buong(c, 'T', [-52, -58], khoang(ta, 3.3, 3.95, 0.2), { k: 0.5 })
      if (dua > 0) {
        const roi = len(ta, 4.55, 0.3), [X, Y] = [tron(690, 662, dua), 690]
        toi(mc, c, 'T', X + 60 * roi, Y + 50 * roi, dua * (1 - len(ta, 5.0, 0.4)), { k: 0.4 })
      }
      if (ta > 4.25) { const n = len(ta, 4.25, 0.3); toi(m, p, 'P', 662, 700, n * (1 - len(ta, 5.75, 0.25)), { k: 0.5 }) }
      if (ta > 5.75) { const n = len(ta, 5.75, 0.25); buong(p, 'P', [48, -40], n, { k: 0.6 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mc = x.vai.cs.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = ngaTu(ta < 0.5 ? 'tat' : 'do', ta < 3.0 ? -0.9 : -1, (ta - 0.5) / 0.3)
        const X = m.raSan(p, [0, 0])[0]
        if (ta > 1.55 && ta < 2.95) s += vetGio(X - 330, 520, 250, 320, ta, khoang(ta, 1.6, 2.85, 0.2), { huong: 1, n: 6, day: 13 })
        sau(mo(h, s))
        let o = toe(894, 264, (ta - 0.5) / 0.45, { n: 10, r: 62, d: 60, w: 14, mau: '#ffd0c4' })
        // Còi thổi rung.
        const coi = nay((ta - 2.1) / 0.25) * (1 - muot((ta - 3.35) / 0.25))
        if (coi > 0.01) o += `<g transform="translate(${f(190 + 6 * S(ta * 70))} ${f(372 + 4 * S(ta * 57))})">` + veCoi(coi, ta) + '</g>' + songAm(305, 352, ta, coi, -12, '#fbd966', 3)
        // Dấu X đỏ to trên đầu.
        const k = muot((ta - 2.2) / 0.3), phong = 1 + 0.12 * S(ta * 13) * khoang(ta, 2.4, 3.3, 0.2), tat = 1 - muot((ta - 5.6) / 0.3)
        if (k > 0.01 && tat > 0.01) o += mo(tat, `<g transform="translate(${f(tron(X, 540, len(ta, 2.75, 0.2)))} 300) scale(${r2(1.55 * phong)})">${cham(0, 0, 96, '#fffdf6')}${dauSai(0, 0, k)}</g>`)
        o += toe(540, 300, (ta - 2.35) / 0.4, { n: 10, r: 170, d: 70, w: 18, mau: M.son })
        // Vé phạt.
        const dua = len(ta, 3.9, 0.35)
        if (dua > 0.01) {
          const nhan = len(ta, 4.55, 0.25), [cx, cy] = mc.raSan(the.cs, the.cs.tay.T.c), [mx, my] = m.raSan(p, p.tay.P.c)
          const vx = tron(cx - 30, mx + 24, nhan), vy = tron(cy - 34, my - 32, nhan)
          o += G(vx, vy, 0, 1, vePhat(nay((ta - 3.9) / 0.3), -10 + 6 * nhan)) + (nhan > 0.5 ? cuon(mx, my, 17, 17, 1) : cuon(cx, cy, 17, 17, -1))
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 禁: biển cấm kem hạ xuống chắn đường ================= */
  const veKem = (con = 1) => mien('M-40 6L0 118L40 6Z', '#d9a65c', vienGiay(8)) + net('M-24 34L18 76M24 34L-18 76M-31 18L30 74M31 18L-30 74', '#a8703c', 5) + cham(-24, -12, 42, '#f0a0b4', vienGiay(8)) + cham(24, -12, 42, '#fbe3a0', vienGiay(8)) + cham(0, -52, 46, '#f0a0b4', vienGiay(8)) + cham(-18, -66, 10, '#ffd3dd') + cham(8, -102, 15, M.son, vienGiay(5))
  /** Biển cấm tâm (0, 0), bán kính 140, có mắt nhô trên vành. */
  const bienCam = (nhin, nheo) => {
    let s = [-48, 48].map((d) => cham(d, -142, 36, '#fffdf6', `stroke="${M.son}" stroke-width="12"`)).join('')
    s += cham(0, 0, 140, '#fffdf6', `stroke="${GIAY}" stroke-width="44"`) + G(0, 18, 0, 0.98, veKem()) + `<circle r="128" fill="none" stroke="${M.son}" stroke-width="30"/>` + net('M-90-90L90 90', M.son, 30)
    s += [-48, 48].map((d) => cham(f(d + nhin * 12), -140, 15, '#1d1a16') + cham(f(d + nhin * 12 + 5), -146, 4.5, '#fffdf6')).join('')
    if (nheo > 0.01) s += net(`M-86 ${f(-190 + 8 * nheo)}L-22 ${f(-182 + 10 * nheo)}M86 ${f(-190 + 8 * nheo)}L22 ${f(-182 + 10 * nheo)}`, '#1d1a16', 13)
    return s
  }
  CANH.禁 = {
    lon: 3.45, dat: 872, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 160, them: ['aomau luc', 'mieng 0 leluoi 1.9 o 2.5 ngang 2.8 ha 3.4 ngang 4.4 bi 5.0 hato 5.75 cuoi 6.6 cuoito 8.2'] } },
    dien: [],
    /** Chỗ biển: [x, y]. */
    bien(ta) { return moc(ta, [[1.9, 798, 204], [2.15, 694, 668], [2.8, 694, 668], [3.1, 694, 420], [3.45, 694, 420], [3.75, 686, 728], [4.25, 686, 728], [4.45, 694, 668], [6.35, 694, 668], [6.75, 798, 204]]) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      buoc(vai, the, 'muc', ta, ta < 6.6 ? [[0.6, 160, 872], [1.95, 330, 872]] : [[6.75, 330, 872], [7.6, 798, 872]])
      const nhay1 = xung(ta, 2.82, 3.42), cui = khoang(ta, 3.55, 4.4, 0.22)
      p.dy -= (250 * nhay1) / m.s
      p.q += 0.24 * cui - 0.07 * nhay1; p.rot += 4 * cui
      if (ta < 1.95) { p.gx = 0.8; p.gy = 0.1; if (ta > 0.6) p.mat = 'vui'; p.rot += 4 * Math.max(0, S((ta - 0.7) * 11)) * khoang(ta, 0.6, 1.9, 0.2) }
      if (ta > 2.0 && ta < 2.8) { p.mat = 'tron'; p.gx = 1; p.gy = -0.4; p.rot -= 9 * khoang(ta, 2.05, 2.75, 0.12) }
      if (ta > 2.8 && ta < 4.4) { p.gx = 0.9; p.gy = ta < 3.5 ? -0.6 : 0.3 }
      if (ta > 4.45 && ta < 5.0) { p.gx = ta < 4.75 ? 0.9 : 0.9; p.gy = ta < 4.75 ? -0.7 : 0.6; p.rot += ta < 4.75 ? -3 : 3 }
      if (ta > 5.0 && ta < 5.7) p.mat = 'tron'
      if (ta > 5.75 && ta < 6.4) { p.mat = 'vui'; p.q += 0.04 * S(ta * 22) }
      if (ta > 6.4) { p.mat = 'vui'; p.gx = ta < 6.75 ? 0.9 : p.gx; p.gy = ta < 6.75 ? -0.9 : 0 }
      if (ta > 7.6) p.gx = -0.2
      // Tua cầm kem, đưa ngang má.
      const an = muot((ta - 5.05) / 0.45), [kx, ky] = this.kem(ta)
      if (ta < 5.75) toi(m, p, 'P', kx, ky + 66, 1, { k: 0.7 })
      else { const [mx, my] = m.raSan(p, [0, -43]); const ve = len(ta, 5.75, 0.35); toi(m, p, 'P', tron(mx + 100, mx + 140, ve), tron(my + 40, my + 90, ve), 1 - len(ta, 6.3, 0.4), { k: 0.7 }) }
    },
    /** Tâm cây kem trên sân. */
    kem(ta) {
      const X = moc(ta, [[0.6, 160], [1.95, 330]])[0], liem = Math.max(0, S((ta - 0.7) * 11)) * khoang(ta, 0.6, 1.9, 0.2)
      const nhay1 = xung(ta, 2.82, 3.42), cui = khoang(ta, 3.55, 4.4, 0.22), an = muot((ta - 5.05) / 0.45)
      const dua = khoang(ta, 4.55, 5.2, 0.2)
      return [tron(X + 146 - 30 * liem + 8 * dua, 330 + 18, an), tron(668 - 250 * nhay1 + 100 * cui, 744, an)]
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#cfe6ee') + gach(872, '#c4b9a3', '#9a8f78')
        // Cửa hàng.
        s += hop(588, 300, 1010, 874, 16, '#e3a583', VN) + hop(690, 440, 908, 874, 14, '#8d5a2e') + hop(706, 456, 892, 874, 8, '#fbe3a0')
        s += hop(724, 640, 874, 662, 4, '#d9b470') + [748, 798, 848].map((X, i) => mien(`M${X - 15} 608L${X} 642L${X + 15} 608Z`, '#c99257') + cham(X, 600, 19, ['#f0a0b4', '#fffdf6', '#a5bd8f'][i])).join('')
        s += [0, 1, 2, 3, 4, 5].map((i) => mien(`M${576 + i * 74} 372H${650 + i * 74}V428Q${613 + i * 74} 462 ${576 + i * 74} 428Z`, i % 2 ? '#fffdf6' : '#d4607f')).join('')
        s += net('M798 312V92', '#5f6b73', 16)
        const [bx, by] = this.bien(ta)
        const roi = nay((ta - 2.15) / 0.3), lenh = xung(ta, 2.15, 2.4)
        sau(mo(h, s))
        let o = ''
        o += net(`M798 92H798L${f(bx)} ${f(by - 150)}`, '#5f6b73', 14)
        const nheo = khoang(ta, 2.15, 6.3, 0.2), nhin = ta < 1.9 ? -0.8 : -1
        o += G(bx, by, 0, 1 + 0.07 * rung(ta, 2.15, 30, 7) + 0.05 * rung(ta, 3.1, 30, 8) + 0.05 * rung(ta, 3.75, 30, 8), bienCam(ta > 6.4 ? -0.6 : nhin, ta > 6.35 ? 0 : nheo))
        o += toe(694, 812, (ta - 2.15) / 0.35, { n: 11, r: 60, d: 110, w: 17, mau: '#fffdf6', g0: 90, g1: 270 }) + toe(694, 668, (ta - 2.15) / 0.3, { n: 8, r: 190, d: 60, w: 16, mau: M.son, g0: 130, g1: 230 })
        if (ta > 2.1 && ta < 2.6) o += net('M520 430v-90M600 450v-70M720 450v-70M800 430v-90', '#fffdf6', 11)
        // Kem.
        const an = muot((ta - 5.45) / 0.35), [kx, ky] = this.kem(ta), [mx, my] = m.raSan(p, [0, -43]), tay = m.raSan(p, p.tay.P.c)
        if (ta < 5.82) {
          const vao = muot((ta - 5.5) / 0.3), X = tron(kx, mx, vao), Y = tron(ky, my, vao), k = 1 - 0.85 * vao
          o += G(X, Y, 8 * (1 - vao), k, veKem()) + (vao < 0.3 ? cuon(tay[0], tay[1], 18, 19, 1) : '')
          if (ta > 0.8 && ta < 2.0) o += giot(kx + 34, ky + 14 + 90 * ((ta * 1.6) % 1), 0.8, '#f0a0b4')
        } else {
          const u = (ta - 5.82) / 0.6
          if (u < 1) o += toe(mx, my, u, { n: 8, r: 80, d: 60, w: 14, mau: '#f0a0b4' })
          if (ta < 6.8) o += cham(f(mx + 34), f(my + 12), 9, '#f0a0b4') + cham(f(mx + 22), f(my + 24), 6, '#f0a0b4')
        }
        o += dauTich(560, 330, muot((ta - 6.7) / 0.4), 1.1) + toe(798, 660, (ta - 7.55) / 0.45, { n: 10, r: 150, d: 60, w: 15, mau: '#f2b632', g0: 180, g1: 360 })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 拒: chủ nhà đẩy món đồ trả lại, đóng cửa ================= */
  const veNoi = () => hop(-70, -30, 70, 56, 28, '#e6b23a', VN) + hop(-82, -44, 82, -24, 9, '#c4881a', vienGiay(7)) + E(0, -52, 56, 16, '#e6b23a', `stroke="${GIAY}" stroke-width="7"`) + cham(0, -70, 14, '#7d4f28', vienGiay(5)) + net('M-70 0Q-100 2-72 24M70 0Q100 2 72 24', '#c4881a', 14) + E(-38, 4, 9, 22, '#fbe08a')
  const veChao = () => net('M-40 8L-118 30', GIAY, 36) + net('M-40 8L-118 30', '#7d4f28', 24) + E(14, 0, 76, 38, '#3b4046', VN) + E(14, -7, 62, 27, '#5f6b73') + E(-6, -14, 18, 8, '#8f9592')
  CANH.拒 = {
    lon: 3.4, dat: 872, D: 8,
    vai: {
      ban: { ai: 'laiban', x: 192, them: ['mieng -52:1.1 0 cuoito 1.7 o 2.2 cuoi 3.0 cuoito 3.55 o 3.9 cuoito 4.75 o 5.4 cuoi 6.4 meo 8'] },
      chu: { ai: 'muctinh', x: 716, lon: 0.96, them: ['aomau lam', 'mieng 0 ngang 8'] },
    },
    dien: [],
    /** Cửa: bề rộng cánh đã khép (0 mở hết … 1 đóng). */
    cua(ta) { return tron(0.24, 1, muot((ta - 4.68) / 0.14)) },
    /** Chỗ cái nồi [x, y], cái chảo [x, y]. */
    do(ta) {
      const noi = moc(ta, [[0.55, 424, 724], [0.85, 506, 706], [1.1, 476, 716], [1.35, 512, 706], [1.62, 512, 706], [1.9, 408, 718], [3.6, 408, 718], [3.85, 512, 690], [4.05, 512, 690], [4.35, 396, 696], [5.2, 410, 700], [5.85, 512, 528], [6.15, 512, 528], [6.55, 440, 746]])
      const chao = moc(ta, [[2.75, 380, 830], [3.05, 522, 824], [3.25, 522, 824], [3.45, 420, 834], [3.6, 420, 834], [3.85, 512, 818], [4.05, 512, 818], [4.35, 396, 822]])
      return { noi, chao }
    },
    sua(the, ta, vai) {
      const p = the.ban, m = vai.ban.m, c = the.chu, mc = vai.chu.m
      // Người bán dời tới cửa sổ.
      buoc(vai, the, 'ban', ta, [[5.0, 192, 872], [5.8, 318, 872]])
      const { noi, chao } = this.do(ta)
      toi(m, p, 'P', noi[0] - 82, noi[1] + 8, 1, { k: 0.45 })
      const coChao = khoang(ta, 2.7, 4.85, 0.25)
      buong(p, 'T', [-38, -14], 1, { k: 0.9 })
      if (coChao > 0.01) toi(m, p, 'T', chao[0] - 112, chao[1] + 36, coChao, { k: 1.05 })
      p.gx = 0.85; p.gy = ta > 5.4 ? -0.6 : 0
      p.rot += 7 * khoang(ta, 0.55, 1.6, 0.2) * (0.6 + 0.4 * S(ta * 9)) + 4 * khoang(ta, 2.75, 3.3, 0.15) + 6 * khoang(ta, 3.65, 4.1, 0.12)
      // Bị đẩy thì chúi ra sau.
      const lui = xung(ta, 1.66, 2.3) + 0.7 * xung(ta, 3.3, 3.75) + 1.5 * xung(ta, 4.12, 4.75)
      p.rot -= 8 * lui; p.dx -= 5 * lui
      if ((ta > 1.75 && ta < 2.4) || (ta > 4.15 && ta < 4.75)) p.mat = 'tron'
      if (ta > 0.55 && ta < 1.6) p.mat = 'vui'
      if (ta > 6.35) { p.mat = 'buon'; p.gy = 0.3; p.q += 0.06 * len(ta, 6.35, 0.5) }
      // Chủ nhà.
      c.gx = -0.9
      if (ta > 1.55 && ta < 4.65) c.mat = 'gian'
      const lac = khoang(ta, 0.75, 1.55, 0.2); c.rot += 4.5 * S(ta * 12) * lac; if (lac > 0.5) c.mat = 'chat'
      c.rot -= 10 * Math.max(khoang(ta, 1.57, 2.95, 0.14), khoang(ta, 3.28, 3.6, 0.1), khoang(ta, 4.14, 4.7, 0.12))
      const day = Math.max(khoang(ta, 1.55, 3.1, 0.16), khoang(ta, 3.22, 3.62, 0.12), khoang(ta, 4.1, 4.72, 0.14))
      if (day > 0.02) anTay(c, 'T')
      if (khoang(ta, 4.1, 4.72, 0.14) > 0.02) anTay(c, 'P')
      c.hien = ta > 4.85 ? 0 : 1
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.ban.m, mc = x.vai.chu.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.ban, c = the.chu, rg = rung(ta, 4.8, 42, 6)
        let s = nen('#dce7dd') + gach(872, '#c4a67c', '#9c7f58')
        s += mien(goc([[400, 260, 8], [640, 90, 12], [1060, 250, 8], [1060, 300, 6], [400, 300, 6]]), '#a8432f', VN)
        s += hop(430, 280, 1044, 876, 4, '#e6c58f', VN)
        // Khung cửa sổ và khung cửa.
        s += hop(438, 392, 596, 604, 12, '#8d5a2e') + hop(452, 406, 582, 590, 6, '#f7d77c')
        s += hop(608, 386, 838, 876, 14, '#8d5a2e') + hop(622, 400, 824, 876, 6, '#f7d77c') + hop(590, 866, 858, 892, 6, '#9c7f58')
        sau(mo(h, s))
        let o = ''
        const [nx, ny] = this.do(ta).noi, [cx, cy] = this.do(ta).chao
        // Rèm cửa sổ kéo xuống trước mặt người bán.
        const rem = muot((ta - 5.95) / 0.35)
        // Cánh cửa, bản lề bên phải.
        const k = this.cua(ta), rong = 202 * k, x0 = 824 - rong + 5 * rg
        o += mien(`M${f(x0)} ${f(400 - 14 * (1 - k))}H824V876H${f(x0)}Z`, '#a8432f', VN) + (k > 0.5 ? hop(x0 + 22, 430, 802, 590, 10, '#8c3526') + hop(x0 + 22, 640, 802, 840, 10, '#8c3526') : '') + cham(f(x0 + 20 * Math.max(k, 0.5)), 616, 12, '#e6b23a')
        o += toe(622, 640, (ta - 4.8) / 0.4, { n: 9, r: 40, d: 110, w: 17, mau: '#fffdf6', g0: 90, g1: 270 })
        if (ta > 4.8 && ta < 5.5) o += net('M690 362l-22-44M740 352v-52M790 362l22-44', M.son, 14)
        // Tua chủ nhà duỗi thẳng đẩy trả.
        const tua1 = (t, dich, k1) => { if (k1 < 0.04 || c.hien < 0.5) return ''; const A = goVai(mc, c, t, t === 'T' ? 20 : -6, t === 'T' ? -27 : -15); return tua([A, [tron(A[0], dich[0], 0.4), tron(A[1], dich[1], 0.4) - 6], [tron(A[0], dich[0], 0.72), tron(A[1], dich[1], 0.72) - 4], dich], k1, [15, 12], 0.25) }
        const k1 = Math.max(khoang(ta, 1.55, 3.1, 0.16), khoang(ta, 3.22, 3.62, 0.12), khoang(ta, 4.1, 4.72, 0.14))
        const trong = ta < 3.0 || ta > 3.62
        // Món đồ.
        if (ta > 2.7 && ta < 4.85) o += G(cx, cy, 0, nay((ta - 2.72) / 0.25), veChao())
        o += G(nx, ny, ta > 1.7 && ta < 2.3 ? -12 * xung(ta, 1.7, 2.3) : 0, 1, veNoi())
        if (rem > 0.01) o += hop(446, 400, 588, 400 + 196 * rem, 6, '#5a8fb8', vienGiay(7)) + net(`M486 406v${f(176 * rem)}M536 406v${f(176 * rem)}`, '#3f6f96', 11) + hop(438, 386, 596, 410, 9, '#8d5a2e')
        // Chót tua người bán đỡ đồ.
        const [ax, ay] = m.raSan(p, p.tay.P.c)
        o += cuon(ax, ay, 18, 19, -1)
        if (khoang(ta, 2.7, 4.85, 0.25) > 0.9) { const [bx, by] = m.raSan(p, p.tay.T.c); o += cuon(bx, by, 17, 18, -1) }
        const dayNoi = ta < 3.25 || ta > 3.6
        o += tua1('T', ta > 3.22 && ta < 3.62 ? [cx + 92, cy - 4] : ta > 3.62 ? [nx + 88, ny + 2] : [nx + 88, ny + 2], k1)
        o += tua1('P', [cx + 92, cy], khoang(ta, 4.1, 4.72, 0.14))
        o += toe(nx + 90, ny, (ta - 1.66) / 0.35, { n: 8, r: 26, d: 70, w: 14, mau: M.son }) + toe(cx + 90, cy, (ta - 3.3) / 0.35, { n: 8, r: 26, d: 70, w: 14, mau: M.son }) + toe(nx + 88, ny, (ta - 4.14) / 0.35, { n: 10, r: 40, d: 100, w: 18, mau: M.son })
        // Dấu X nhỏ trên món đồ bị trả.
        const x1 = muot((ta - 1.85) / 0.25) * (1 - muot((ta - 2.85) / 0.2)), x2 = muot((ta - 4.35) / 0.25) * (1 - muot((ta - 5.3) / 0.25))
        const dx1 = (X, Y, v) => (v > 0.01 ? cham(f(X), f(Y), f(62 * kep(v * 3)), '#fffdf6') + dauSai(X, Y, v, 0.66) : '')
        o += dx1(470, 560, x1) + dx1(470, 540, x2)
        const x3 = muot((ta - 6.5) / 0.3); o += dx1(512, 318, x3)
        if (ta > 6.4) o += giot(m.raSan(p, [-34, -90])[0], m.raSan(p, [-34, -90])[1] + 24 * ((ta * 0.8) % 1), 0.9)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 阻: nhảy vào giữa, dang hai tua chặn cả hai ================= */
  DO_THEM.aosoc46 = () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, '#fffdf6') + mien('M-70-36Q0-28 70-36V-29Q0-21-70-29ZM-70-22Q0-14 70-22V-15Q0-7-70-15ZM-70-8H70V-2H-70Z', M.son) + mien('M-11-48Q0-34 11-48Z', M.muc) }]
  CANH.阻 = {
    lon: 3.3, dat: 868, D: 8,
    vai: {
      cam: { ai: 'muctinh', x: 134, them: ['aomau cam', 'mieng 0 rang 1.75 o 2.4 rang 4.9 ha 5.6 meo 8', 'mohoi 3.0 6.4 ban'] },
      lam: { ai: 'muctinh', x: 890, them: ['aomau lam', 'mieng 0 rang 1.75 o 2.4 rang 4.9 ha 5.6 meo 8', 'mohoi 3.0 6.4 ban'] },
      giua: { ai: 'muctinh', x: 512, lon: 1.12, rieng: 1, them: ['aosoc46', 'mieng 0 ngang 1.7 rang 4.8 cuoi 6.0 ha 7.0 cuoito 8'] },
    },
    dien: [],
    /** Mức dang tua chặn. */
    dang(ta) { return muot((ta - 1.58) / 0.2) * (1 - muot((ta - 5.0) / 0.45)) },
    sua(the, ta, vai) {
      const g = the.giua, mg = vai.giua.m, moi = len(ta, 5.1, 0.5)
      g.hien = ta > 1.2 ? 1 : 0
      const roi = kep((ta - 1.25) / 0.4)
      mg.y = 868 - 760 * (1 - roi * roi)
      g.q += -0.1 * xung(ta, 1.25, 1.62) + 0.22 * rung(ta, 1.65, 17, 5) + 0.03 * S(ta * 22) * khoang(ta, 2.6, 4.6, 0.2)
      if (ta > 1.7 && ta < 4.9) g.mat = 'gian'
      ;['cam', 'lam'].forEach((ten, i) => {
        const p = the[ten], m = vai[ten].m, s = i ? -1 : 1, x0 = i ? 890 : 134, x1 = i ? 790 : 234
        const lao = muot((ta - 0.75) / 0.85) ** 1.3, ngoi = len(ta, 5.0, 0.45)
        const truot = 10 * S(ta * 21 + i * 2) * khoang(ta, 2.5, 4.7, 0.2)
        m.x = tron(tron(x0, x1, lao), x0 + s * 44, ngoi) + truot - s * 26 * xung(ta, 1.62, 2.1)
        const chay = Math.max(khoang(ta, 0.75, 1.55, 0.12), khoang(ta, 2.5, 4.75, 0.2))
        if (chay > 0.05) p.chan = (j, [x, y]) => { const a = ta * 19 + j * 2.1 + i; return [x + 13 * C(a) * chay, y - Math.max(0, S(a)) * 13 * chay] }
        if (ngoi > 0.05) p.chan = (j, [x, y]) => [x * (1 + 0.18 * ngoi), y]
        p.gx = s * 0.95; p.gy = 0
        p.rot += s * (12 * khoang(ta, 0.6, 1.62, 0.2) - 7 * xung(ta, 0.45, 0.8) + 9 * khoang(ta, 2.4, 4.8, 0.25))
        // Má bẹp vào chót tua.
        const bep = rung(ta, 1.68, 18, 4) * 0.1 + 0.11 * khoang(ta, 1.65, 4.9, 0.12)
        p.q -= bep
        p.q += 0.17 * ngoi
        p.mat = ta < 5.1 ? 'long' : 'ngu'
        if (ta > 1.68 && ta < 2.3) p.mat = 'chat'
        const giang = Math.max(khoang(ta, 0.65, 1.62, 0.15), khoang(ta, 2.4, 4.8, 0.2))
        buong(p, i ? 'P' : 'T', [-s * 54, -56 + 16 * S(ta * 15 + i)], giang, { k: 0.8 })
        buong(p, i ? 'T' : 'P', [-s * 26, -10], khoang(ta, 0.6, 4.9, 0.2), { k: 0.8 })
        for (const t of ['T', 'P']) buong(p, t, [phia(t) * 44, -7], ngoi, { k: 0.7 })
        if (ta > 6.1) { p.gx = s * 0.6; p.gy = 0.6 }
      })
      const d = this.dang(ta)
      if (d > 0.03) { anTay(g, 'T'); anTay(g, 'P') }
      if (moi > 0) {
        const lau = muot((ta - 6.1) / 0.4)
        const quet = -20 + 40 * muot((ta - 6.55) / 0.7)
        buong(g, 'P', [tron(46, 36 - quet * 0.3, lau), tron(-20, -100 - quet * 0.2, lau)], moi, { k: 1.1, dai: tron(44, 80, lau) })
        buong(g, 'T', [-42, -16], moi, { k: 0.8 })
        if (ta > 6.3) g.mat = ta < 7.3 ? 'vui' : 'cham'
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mg = x.vai.giua.m, mc = x.vai.cam.m, ml = x.vai.lam.m
      return (ta, the, { hien }) => {
        const h = kep(hien), d = this.dang(ta)
        let s = nen('#eadfc8') + gach(868, '#cdb48a', '#a98d60')
        // Sóng va đập hai bên.
        for (const [X, s1] of [[150, -1], [874, 1]]) for (let i = 0; i < 3; i++) { const u = (ta - 1.68 - i * 0.16) / 0.7; if (u > 0 && u < 1) { const x0 = X + s1 * (6 + 70 * u), r = 80 + 110 * u; s += net(`M${f(x0 - s1 * 34)} ${f(700 - r)}Q${f(x0 + s1 * 52)} 700 ${f(x0 - s1 * 34)} ${f(700 + r * 0.8)}`, M.son, 18 * (1 - u) + 4) } }
        sau(mo(h, s))
        let o = ''
        if (d > 0.03) {
          const g = the.giua
          for (const [t, s1, q, m] of [['T', -1, the.cam, mc], ['P', 1, the.lam, ml]]) {
            const A = goVai(mg, g, t), C1 = m.raSan(q, [-s1 * 27, -23])
            const cham1 = d > 0.6 && ta > 1.66
            const dich = [tron(A[0] + s1 * 40, cham1 ? C1[0] : 512 + s1 * 190, d), tron(A[1] + 20, C1[1], d)]
            o += tua([A, [tron(A[0], dich[0], 0.35), tron(A[1], dich[1], 0.35) - 10], [tron(A[0], dich[0], 0.7), tron(A[1], dich[1], 0.7) - 7], dich], 1, [16, 13], 0.28)
          }
        }
        o += toe(322, 732, (ta - 1.68) / 0.4, { n: 10, r: 40, d: 100, w: 18, mau: M.son }) + toe(702, 732, (ta - 1.68) / 0.4, { n: 10, r: 40, d: 100, w: 18, mau: M.son })
        // Bụi khi lao và khi quạt chân.
        const bui = (X, s1, k) => { if (k < 0.05) return ''; let r = ''; for (let i = 0; i < 4; i++) { const u = (ta * 2.2 + i / 4) % 1; r += cham(f(X - s1 * (60 + 110 * u)), f(866 - 34 * u + (i % 2) * 8), f(26 * (1 - u) * k + 3), '#fffdf6') } return r }
        const chay = Math.max(khoang(ta, 0.75, 1.6, 0.12), khoang(ta, 2.55, 4.7, 0.2))
        o += bui(mc.raSan(the.cam, [0, 0])[0], 1, chay) + bui(ml.raSan(the.lam, [0, 0])[0], -1, chay)
        o += toe(512, 866, (ta - 1.65) / 0.4, { n: 10, r: 70, d: 100, w: 17, mau: '#fffdf6', g0: 150, g1: 390 })
        if (ta > 1.2 && ta < 1.65) o += net(`M440 ${f(mg.y - 560)}v-90M512 ${f(mg.y - 600)}v-110M584 ${f(mg.y - 560)}v-90`, '#a98d60', 12)
        // Lau mồ hôi, giọt văng ra.
        for (let i = 0; i < 3; i++) { const u = (ta - 6.7 - i * 0.18) / 0.55; if (u > 0 && u < 1) o += giot(640 + 80 * u + i * 16, 470 + i * 26 + 90 * u * u - 30 * u, 1.1 * (1 - u * 0.5)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 碍: bạn đứng chắn ngay trước màn hình ================= */
  /** Tivi nhìn chếch: mặt trước, hông dày bên phải, màn hình sáng. */
  const tiViTo = (t) => {
    let s = mien('M700 860L716 776H910L946 848L940 872H710Z', '#7d4f28', VN) + hop(770, 700, 850, 790, 8, '#5f6b73')
    s += mien(goc([[940, 196, 14], [1000, 238, 16], [1000, 682, 16], [940, 726, 14]]), '#2f3338', VN)
    s += mien(goc([[610, 236, 22], [944, 190, 22], [944, 730, 22], [610, 690, 22]]), '#3b4046', VN)
    s += mien(goc([[636, 262, 10], [918, 224, 10], [918, 694, 10], [636, 664, 10]]), '#9ed4ec')
    // Cảnh trên màn: trận bóng.
    s += mien('M636 540Q760 500 918 530V694L636 664Z', '#6cae5c') + cham(690, 320, 34, '#f7d45a') + net('M870 560V440H918', '#fffdf6', 12)
    const bx = 776 + 74 * S(t * 3.4), by = 430 - 76 * Math.abs(S(t * 5))
    s += G(bx, by, t * 190, 1, cham(0, 0, 38, '#fffdf6', 'stroke="#1d1a16" stroke-width="6"') + mien('M0-13L12-4L8 11H-8L-12-4Z', '#1d1a16') + [0, 72, 144, 216, 288].map((a) => G(0, 0, a, 1, mien('M-10-36H10L6-27H-6Z', '#1d1a16') + net('M0-13V-28', '#1d1a16', 4))).join(''))
    s += net('M650 280L700 272', '#fffdf6', 10) + cham(760, 712, 9, '#f2b632')
    return s
  }
  const veBap = (t) => {
    let s = [[-44, -52], [-16, -64], [16, -58], [42, -48], [0, -44], [-30, -38], [28, -36]].map(([X, Y]) => cham(X, Y, 20, '#fbe9a8', 'stroke="#c99a3a" stroke-width="4"')).join('')
    s += mien('M-62-36H62L46 66H-46Z', '#fffdf6', VN) + mien('M-34-36H-12L-9 66H-26ZM14-36H36L28 66H11Z', M.son)
    return s
  }
  NHAN_VAT.bantobeo46 = { ten: 'Bạn to béo', cao: 0.9, than: { w: 1.5, h: 1, seed: 9 }, mat: { y: -54, x: 15, to: 1.3 }, vai: [31, -38], mon: () => [] }
  CANH.碍 = {
    lon: 3.2, dat: 884, D: 8.2,
    vai: {
      muc: { ai: 'muctinh', x: 238, them: ['aomau lam', 'mieng 0 cuoito 1.6 o 2.2 meo 3.9 rang 5.2 ha 5.6 cuoi 6.6 cuoito 8.2'] },
      ban: { ai: 'bantobeo46', x: 1220, lon: 1.24, rieng: 1, them: ['aomau cam', 'mieng 0 cuoi 8.2'] },
    },
    dien: [],
    /** Nghiêng: -1 trái, 1 phải. Nhảy 0…1. Leo 0…1. */
    nghieng(ta) { return moc(ta, [[2.2, 0], [2.5, -1], [2.95, -1], [3.35, 1], [3.85, 1], [4.1, 0]])[0] },
    nhayLen(ta) { return xung(ta, 4.15, 4.85) },
    leo(ta) { return muot((ta - 5.35) / 0.75) },
    /** Chỗ bạn đứng. */
    ban(ta) { return moc(ta, [[1.15, 1220], [1.75, 704]])[0] + 56 * this.nghieng(ta - 0.14) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, b = the.ban, mb = vai.ban.m
      const ng = this.nghieng(ta), nh = this.nhayLen(ta), leo = this.leo(ta)
      // Bạn béo, to.
      b.hien = ta > 1.05 ? 1 : 0
      b.q += -0.02
      mb.x = this.ban(ta)
      b.xoay = 0
      const di = khoang(ta, 1.15, 1.75, 0.15)
      if (di > 0.05) b.chan = (j, [x, y]) => { const a = ta * 17 + j * 2.4; return [x + 10 * C(a) * di, y - Math.max(0, S(a)) * 9 * di] }
      b.rot += 6 * this.nghieng(ta - 0.14) + 4 * S(ta * 8) * di
      const nhN = this.nhayLen(ta - 0.1)
      b.q -= 0.16 * nhN; b.dy -= (40 * nhN) / mb.s
      b.q += 0.2 * rung(ta, 6.08, 16, 4) + 0.05 * len(ta, 6.1, 0.2)
      const nhai = khoang(ta, 1.8, 8.4, 0.3)
      b.q += 0.012 * S(ta * 11) * nhai
      b.mat = 'vui'
      if (ta > 6.1 && ta < 6.6) { b.mat = 'tron'; b.gy = -1 }
      // Mực.
      const [sx, sy] = [238, 884], dinh = mb.raSan(b, [0, -112])
      p.rot += 16 * ng
      p.dx += (ng * 40) / m.s
      p.dy -= (170 * nh) / m.s
      p.q += 0.1 * xung(ta, 4.05, 4.22) - 0.08 * nh + 0.1 * xung(ta, 5.22, 5.4)
      m.x = tron(sx, dinh[0] - 4, leo); m.y = tron(sy, dinh[1] + 22, leo) - 210 * S(leo * PI)
      p.q += 0.14 * rung(ta, 6.1, 18, 5) + 0.03 * len(ta, 6.1, 0.2)
      p.gx = 0.95; p.gy = ta > 1.9 && ta < 5.3 ? 0.1 : 0
      if (ta < 1.55) { p.mat = 'vui'; p.dy -= 7 * Math.abs(S(ta * 8)) }
      if (ta > 1.65 && ta < 2.2) p.mat = 'tron'
      if (ta > 4.85 && ta < 5.3) p.mat = 'gian'
      if (ta > 6.4) { p.mat = 'vui'; p.gy = 0.3; p.dy -= 6 * Math.abs(S(ta * 7)) * khoang(ta, 6.5, 8.4, 0.3) }
      const vui = khoang(ta, 0.35, 1.55, 0.2)
      for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 50, -74 + 8 * S(ta * 9 + s)], vui, { k: 0.8 })
      for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 52, -96], nh, { k: 0.8 })
      if (leo > 0.02) { p.chan = (j, [x, y]) => [x * (1 + 0.7 * leo), y + 4 * leo]; for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 42, -10], len(ta, 6.1, 0.3), { k: 0.8 }) }
      // Bạn cầm hộp bắp, đưa bắp lên miệng.
      const an = Math.max(0, S((ta - 1.9) * 4.6)) * nhai
      buong(b, 'T', [-56, -24], 1, { k: 0.7, tr: 1 })
      buong(b, 'P', [tron(48, 14, an), tron(-16, -36, an)], 1, { k: 0.9, tr: 1 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mb = x.vai.ban.m
      /* Mực vẽ sau bạn: lên đầu thì nằm trên. */
      mb.g.after(m.g)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, b = the.ban, leo = this.leo(ta)
        let s = nen('#efe0c6') + gach(884, '#c9a577', '#a47f52') + E(420, 952, 340, 46, '#c97b5a')
        s += tiViTo(ta)
        // Ghế đẩu.
        s += hop(142, 868, 174, 978, 8, '#7d4f28') + hop(304, 868, 336, 978, 8, '#7d4f28') + hop(122, 860, 358, 902, 14, '#a8703c', VN)
        sau(mo(h, s))
        let o = ''
        // Bắp rang.
        const [bx, by] = mb.raSan(b, b.tay.T.c)
        o += G(bx + 6, by - 26, -6 + 3 * S(ta * 8), 1, veBap(ta)) + cuon(bx - 4, by + 4, 20, 22, 1)
        const an = Math.max(0, S((ta - 1.9) * 4.6))
        const [tx, ty] = mb.raSan(b, b.tay.P.c)
        if (ta > 1.9) o += cham(f(tx), f(ty - 6), 15, '#fbe9a8', 'stroke="#c99a3a" stroke-width="4"')
        // Tia nhìn đứt ở lưng bạn.
        const tia = len(ta, 2.0, 0.35) * (1 - muot((ta - 5.25) / 0.2))
        if (tia > 0.02) {
          const g = 6.8 * p.gx, [ex, ey] = m.raSan(p, [34 + g, -55]), [bx0, by0] = mb.raSan(b, [-41, -58])
          const dich = [bx0 - 4, by0]
          o += duongDut(`M${f(ex + 8)} ${f(ey)}L${f(dich[0])} ${f(dich[1])}`, tia, { mau: M.son, w: 14, net: 30, ho: 24, chay: ta })
          if (tia > 0.9) o += dauSai(dich[0] - 6, dich[1], 1, 0.46)
        }
        const sang = len(ta, 6.3, 0.35)
        if (sang > 0.02) { const [ex, ey] = m.raSan(p, [30, -55]); o += duongDut(`M${f(ex + 10)} ${f(ey + 6)}L${f(880)} ${f(470)}`, sang, { mau: '#3d8a48', w: 14, net: 30, ho: 24, chay: ta }) }
        // Ngơ ngác và tiếng nhai.
        for (let i = 0; i < 4; i++) { const u = (ta - 2.1 - i * 0.7) / 0.6; if (u > 0 && u < 1 && ta < 5.3) o += cham(f(mb.x + (i % 2 ? 1 : -1) * (40 + 120 * u)), f(by - 110 - 110 * u + 180 * u * u), 13, '#fbe9a8', 'stroke="#c99a3a" stroke-width="4"') }
        o += toe(dinhX(mb, b), dinhY(mb, b), (ta - 6.08) / 0.4, { n: 9, r: 90, d: 60, w: 15, mau: '#fffdf6', g0: 160, g1: 380 })
        ve(mo(h, o))
      }
    },
  }
  function dinhX(m, p) { return m.raSan(p, [0, -118])[0] }
  function dinhY(m, p) { return m.raSan(p, [0, -118])[1] }
}
