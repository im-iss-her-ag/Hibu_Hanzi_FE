/* Hai chữ H1 bị sót lúc chia nhóm: 很 (phần 40), 次 (phần 52).   (giao-viec-26.md)
   Hàm nhỏ ở đầu chép từ tt-49b.js. */
{
  const { E, hop, len, xung, rung, tayToi } = DO_CANH.tien, { toe, so } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const ngoiSao = (x, y, r, m = '#f2b632') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, m))
  const mat2 = (x, y, dx, r, { gx = 0, gy = 0, kieu = 'tron' } = {}) => [-1, 1].map((s) => {
    const X = x + s * dx
    if (kieu === 'vui') return vach(`M${f(X - r)} ${f(y + r * 0.35)}Q${f(X)} ${f(y - r * 1.1)} ${f(X + r)} ${f(y + r * 0.35)}`, M.muc, r * 0.45)
    if (kieu === 'nham') return vach(`M${f(X - r)} ${f(y)}H${f(X + r)}`, M.muc, r * 0.45)
    return cham(f(X), f(y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.34), f(y + gy * r * 0.34), f(r * 0.55), M.muc) + cham(f(X + gx * r * 0.34 - r * 0.2), f(y + gy * r * 0.34 - r * 0.22), f(r * 0.18), M.trang)
  }).join('')
  const matrix = (m) => `matrix(${m.map((n) => n.toFixed(3)).join(' ')})`
  const toiCho = (p, m, X, Y) => { p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s }
  const chanChay = (p, w, k) => { if (k < 0.01) return; p.chan = (i, c) => { const u = (((w + i * 0.4) % 1) + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] * tron(1, 0.72, k) + (x * 17 - 4) * k, c[1] - (tren ? S(v * PI) * 17 : 0) * k] } }

  /* ================= 很: bóng bay to dần ba nấc, to hơn cả người, mà không nổ ================= */
  /* 0.2 ngậm bóng · 0.9 thổi nấc một (quả cam) · 2.2 nấc hai (đầu mực) · 3.5–4.5 nấc ba (to hơn cả mực) · 4.8 buộc · 5.2–6.1 bóng bay lên, mực lùi ra ngước nhìn · 6.1–8.4 giữ. */
  const THOI = [[0.9, 1.45], [2.2, 2.85], [3.5, 4.5]], BUOC = 4.8, LEN = 5.2, DO = '#dd4433'
  const coBong = (t) => 24 + 30 * nay((t - 0.9) / 0.5) + 66 * nay((t - 2.2) / 0.6) + 162 * nay((t - 3.5) / 1.0)
  const phong = (t) => Math.max(...THOI.map(([a, b]) => muot((t - a + 0.14) / 0.16) * muot((b + 0.05 - t) / 0.2)))
  /** Hình quả bóng tâm (0, 0), nút ở đáy (0, b). */
  const vienBong = (a, b) => `M0 ${f(b)}C${f(-a * 0.5)} ${f(b * 0.9)} ${f(-a)} ${f(b * 0.48)} ${f(-a)} ${f(-b * 0.08)}C${f(-a)} ${f(-b * 0.62)} ${f(-a * 0.56)} ${f(-b)} 0 ${f(-b)}C${f(a * 0.56)} ${f(-b)} ${f(a)} ${f(-b * 0.62)} ${f(a)} ${f(-b * 0.08)}C${f(a)} ${f(b * 0.48)} ${f(a * 0.5)} ${f(b * 0.9)} 0 ${f(b)}Z`
  /** Chỗ bóng: tâm (X, Y), nghiêng g độ, bán kính R, nút N. */
  const choBong = (t, mx) => {
    const R = coBong(t), b = R * 1.08, to = kep((R - 54) / 220), K = [mx + tron(108, 152, to), 814 - to * 16]
    let g = tron(72, 52, to), X = K[0] + S((g * PI) / 180) * b, Y = K[1] - C((g * PI) / 180) * b
    const u = muot((t - LEN) / 0.95)
    if (u > 0) { const lac = muot((t - 6) / 0.5); g = tron(g, 26, u) + 3 * S(t * 2.4) * lac; X = tron(X, 626, u) + 7 * S(t * 2.4) * lac; Y = tron(Y, 390, u) - 26 * S(u * PI) }
    return { R, b, g, X, Y, N: [X - S((g * PI) / 180) * b, Y + C((g * PI) / 180) * b] }
  }
  const mucX = (t) => tron(250, 170, muot((t - LEN) / 0.8))
  CANH.很 = {
    lon: 3.35, dat: 940, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 250, them: ['mieng 0 0 4.75 cuoi 5.3 cuoito 6.1 hau 7.35 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      m.x = mucX(ta)
      const di = muot((ta - LEN) / 0.2) * muot((LEN + 0.8 - ta) / 0.2)
      chanChay(p, -(ta - LEN) * 2.6, di * 0.7)
      // Hít vào thì vươn người, thổi thì chúi tới.
      THOI.forEach(([a, b], i) => { const k = 0.6 + 0.3 * i; p.q -= 0.09 * k * xung(ta, a - 0.45, a - 0.02); p.q += 0.06 * k * xung(ta, a, b); p.rot += 6 * k * xung(ta, a - 0.1, b + 0.1) - 5 * k * xung(ta, a - 0.45, a) })
      if (ta < LEN) { p.gx = 0.9; p.gy = 0.1 }
      THOI.forEach(([a, b]) => { if (ta > a && ta < b - 0.1) p.mat = 'chat' })
      const c = choBong(ta, m.x)
      if (ta < BUOC - 0.15) tayToi(vai, the, 'muc', 'P', [c.N[0] - 4, c.N[1] + 12], muot(ta / 0.4), { k: 0.5, dai: 40 })
      else {
        const u = muot((ta - LEN) / 0.6), quan = ta < LEN ? 12 * S((ta - BUOC) * 22) : 0
        tayToi(vai, the, 'muc', 'P', [tron(c.N[0] - 4 + quan, m.x + 148, u), tron(c.N[1] + 12, 812, u)], 1, { k: 0.5, dai: 40 })
      }
      if (ta > LEN + 0.2) { const u = muot((ta - LEN - 0.2) / 0.6); p.gx = tron(0.9, 1, u); p.gy = tron(0.1, -1, u); p.rot -= 7 * u; p.q -= 0.05 * xung(ta, 5.9, 6.5) }
      if (ta > 6.05 && ta < 7.35) p.mat = 'hoang'
      p.q += 0.11 * rung(ta, 6.5, 19, 5) + 0.09 * rung(ta, 7.35, 19, 6)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, mx = mucX(ta), c = choBong(ta, mx), { R, b, g, X, Y, N } = c
        sau(mo(h, hop(-20, 940, 1044, 1044, 0, '#cdb98f') + net('M-20 940H1044', '#a8936a', 8) + E(tron(mx + 260, 420, muot((ta - LEN) / 0.9)), 962, R * 0.7 * tron(1, 0.6, muot((ta - LEN) / 0.9)), 15, '#b39d70')))
        let s = ''
        const mieng = m.raSan(p, [8, -42])
        // Má phồng khi thổi.
        const k = phong(ta)
        if (k > 0.02) s += `<g transform="${matrix(m.maTran(p))}">${[-1, 1].map((q) => E(q * (25 + 6 * k), -40, 12 * k + 1, 11 * k + 1, M.muc)).join('')}</g>`
        // Cổ bóng nối vào miệng mực.
        const noi = 1 - muot((ta - BUOC + 0.15) / 0.2)
        if (noi > 0.01) {
          const A = [tron(N[0], mieng[0], noi), tron(N[1], mieng[1], noi)], dx = N[0] - A[0], dy = N[1] - A[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, w = Math.min(17, 5 + R * 0.1)
          const co = mien(`M${f(A[0] + nx * 6)} ${f(A[1] + ny * 6)}Q${f((A[0] + N[0]) / 2 + nx * 4)} ${f((A[1] + N[1]) / 2 + ny * 4)} ${f(N[0] + nx * w)} ${f(N[1] + ny * w)}L${f(N[0] - nx * w)} ${f(N[1] - ny * w)}Q${f((A[0] + N[0]) / 2 - nx * 4)} ${f((A[1] + N[1]) / 2 - ny * 4)} ${f(A[0] - nx * 6)} ${f(A[1] - ny * 6)}Z`, DO, `stroke="${GIAY}" stroke-width="3" stroke-linejoin="round"`)
          s += co + cham(f(A[0]), f(A[1]), 8, '#a82d20')
        }
        // Dây: từ chót tua lên nút bóng, thừa một đoạn rủ xuống.
        const day = muot((ta - LEN) / 0.3)
        if (day > 0.01) {
          const T = m.raSan(p, p.tay.P.c), d = `M${f(N[0])} ${f(N[1] + 22)}Q${f((N[0] + T[0]) / 2 + 26)} ${f((N[1] + T[1]) / 2 + 34)} ${f(T[0])} ${f(T[1])}q22 20 8 ${f(52 * day)}t6 ${f(34 * day)}`
          s += mo(day, net(d, GIAY, 15) + net(d, M.muc, 7))
        }
        // Quả bóng.
        const vui = ta > 4.6, met = THOI.some(([a, z]) => ta > a && ta < z - 0.15)
        let mat = ''
        if (R > 40) {
          const r = Math.max(10, R * 0.12), y = -b * 0.06
          mat = mat2(0, y, R * 0.3, r, { gx: -0.7, gy: 0.5, kieu: met ? 'nham' : vui && !(ta > 6.05 && ta < 6.9) ? 'vui' : 'tron' })
          mat += net(`M${f(-r * 1.1)} ${f(y + r * 1.9)}Q0 ${f(y + r * (vui ? 3.4 : 2.7))} ${f(r * 1.1)} ${f(y + r * 1.9)}`, M.muc, r * 0.38)
        }
        const nut = mien(`M0 ${f(b - 2)}L-24 ${f(b + 30)}Q0 ${f(b + 20)} 24 ${f(b + 30)}Z`, DO, `stroke="${GIAY}" stroke-width="6" stroke-linejoin="round"`)
        s += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)})"><path d="${vienBong(R, b)}" fill="${DO}" stroke="${GIAY}" stroke-width="10"/>${noi < 0.99 ? nut : ''}${net(`M${f(-R * 0.74)} ${f(-b * 0.2)}Q${f(-R * 0.68)} ${f(-b * 0.66)} ${f(-R * 0.24)} ${f(-b * 0.78)}`, '#f49a8c', Math.max(5, R * 0.07))}<g transform="rotate(${f(-g * 0.85)})">${mat}</g></g>`
        // Buộc nút: hai vòng dây quấn quanh cổ.
        const bu = muot((ta - BUOC) / 0.3)
        if (bu > 0.01) s += G(N[0], N[1] + 6, g, nay((ta - BUOC) / 0.3), net('M-19-3Q0 9 19-3', M.muc, 11))
        s += toe(N[0], N[1] + 6, (ta - BUOC - 0.15) / 0.4, { n: 8, r: 46, d: 46, w: 11, mau: '#e0a020' })
        // Mỗi nấc phình xong: vạch bật quanh bóng.
        ;[[1.3, 9], [2.7, 11], [4.35, 13]].forEach(([t, n], i) => { const u = (ta - t) / 0.45; if (u > 0 && u < 1) s += toe(X, Y, u, { n, r: b + 16, d: 26 + 10 * i, w: 9 + 2 * i, mau: '#e0a020', g0: 200, g1: 390 }) })
        const lanh = muot((ta - 6.2) / 0.3)
        if (lanh > 0) s += [[950, 190, 34], [262, 190, 26], [330, 370, 18], [930, 640, 24]].map(([a, z, r], i) => ngoiSao(a, z, r * lanh * (0.75 + 0.25 * S(ta * 6 + i * 2))).replace(/^/, '')).join('')
        ve(mo(h, s))
      }
    },
  }

  /* ================= 次: nhảy qua vũng nước, ba lần: ùm, ùm, sang được ================= */
  /* 0.4 lấy đà · 1.25 ùm (số 1) · 1.8–2.3 nhảy về · 2.35 lấy đà · 3.2 ùm (số 2) · 3.75–4.25 về · 4.35 lấy đà · 5.5 sang bờ bên kia (số 3 nháy đỏ) · 5.8–8.6 mừng, giữ. */
  const BO = 836, XA = 184, GIUA = 520, XB = 848, SAU_ = 926
  const LAN = [0.4, 2.35], VAO = [LAN[0] + 0.85, LAN[1] + 0.85], DEN = 5.5, SO_X = [312, 512, 712]
  /** Đường bay từ (x0, y0) tới (x1, y1), cao thêm H. */
  const bay = (u, x0, y0, x1, y1, H) => [tron(x0, x1, u), tron(y0, y1, u) - 4 * H * u * (1 - u)]
  const viTri = (t) => {
    if (t >= 4.75) return t < DEN ? bay((t - 4.75) / (DEN - 4.75), XA, BO, XB, BO, 262) : [XB, BO]
    for (let i = 1; i >= 0; i--) {
      const u = t - LAN[i]
      if (u < 0.3) continue
      if (u < 0.85) return bay((u - 0.3) / 0.55, XA, BO, GIUA, SAU_, 250)
      if (u < 1.4) return [GIUA, SAU_ + 26 * rung(t, LAN[i] + 0.85, 13, 4)]
      if (u < 1.9) return bay((u - 1.4) / 0.5, GIUA, SAU_, XA, BO, 215)
      return [XA, BO]
    }
    return [XA, BO]
  }
  CANH.次 = {
    lon: 3.05, dat: BO, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: XA, them: ['mieng 0 cuoi 0.4 ngang 1.25 meo 2.3 ngang 3.2 meo 4.25 ngang 4.75 ha 5.5 cuoito 8.6'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, [X, Y] = viTri(ta)
      p.dat = 0; toiCho(p, m, X, Y)
      p.gx = ta < DEN + 0.3 ? 0.9 : 0; p.gy = 0
      // Lấy đà, bật, đáp: ba lần cùng một kiểu.
      for (const a of [...LAN, 4.35]) {
        const lau = a === 4.35 ? 0.4 : 0.3
        p.q += 0.2 * xung(ta, a, a + lau); p.rot -= 6 * xung(ta, a, a + lau)
        p.q -= 0.11 * xung(ta, a + lau, a + lau + 0.3); p.rot += 16 * xung(ta, a + lau, a + lau + (a === 4.35 ? 0.75 : 0.55))
        if (ta > a && ta < a + lau) p.mat = 'gian'
      }
      for (const a of LAN) {
        const u = ta - a
        if (u > 0.85 && u < 1.05) p.mat = 'chat'; else if (u >= 1.05 && u < 1.4) p.mat = 'buon'
        p.q += 0.14 * rung(ta, a + 1.9, 20, 7)
        if (u > 1.4 && u < 1.9) { p.rot -= 12 * xung(ta, a + 1.4, a + 1.9); p.gx = -0.6 }
      }
      p.q += 0.2 * rung(ta, DEN, 20, 6)
      if (ta > DEN) p.mat = 'vui'
      for (const a of [6.05, 6.55]) { const u = (ta - a) / 0.42; if (u > 0 && u < 1) { p.dy -= S(u * PI) * 16; p.q -= 0.05 * S(u * PI) } p.q += 0.08 * rung(ta, a + 0.42, 20, 8) }
      const gio = muot((ta - DEN - 0.1) / 0.3)
      if (gio > 0) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 43, -90 + 6 * S(ta * 9 + s)], k: 0.9, dai: 56, nghi: false }, gio)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      const ao = (y) => `M300 ${y}H736C734 930 704 990 640 992H396C332 990 302 930 300 ${y}Z`
      return (ta, the, { hien }) => {
        const h = kep(hien), [X, Y] = viTri(ta)
        let s = hop(-20, BO, 1044, 1044, 0, '#c4a270') + net(`M-20 ${BO}H1044`, '#7d9a58', 20) + `<path d="${ao(BO - 12)}" fill="#8a6a45"/>`
        // Vạch lấy đà.
        s += hop(XA - 62, BO - 9, XA + 62, BO + 13, 8, '#f2b632', `stroke="${GIAY}" stroke-width="6"`)
        // Bóng dưới chân khi ở trên không.
        if (X < 300 || X > 736) s += E(X, BO + 2, 70 * (1 - kep((BO - Y) / 500)), 9, '#000', 'opacity="0.18"')
        s += toe(XB, BO - 4, (ta - DEN) / 0.45, { n: 7, r: 128, d: 40, w: 13, mau: '#e0a020', g0: 180, g1: 360 })
        sau(mo(h, s))
        // Nước phía trước: che phần mực đã chìm.
        const gon = 5 + 10 * Math.max(...VAO.map((t) => (ta < t ? 0 : Math.exp(-(ta - t) * 2.4))))
        let song = `M302 ${BO + 10}`
        for (let i = 0; i < 8; i++) song += `q27 ${f((i % 2 ? 1 : -1) * gon * S(ta * 5 + 1.57))} 54 0`
        let o = `<path d="${song}C732 930 704 988 640 990H398C334 988 304 930 302 ${BO + 10}Z" fill="#5b9fd0"/>` + net(song, '#a9d4ee', 9) + net('M366 900h70M560 934h96M430 956h54', '#8cc0e2', 9)
        VAO.forEach((t) => {
          const d = ta - t
          if (d < 0 || d > 1) return
          // Ùm: nước toé thành hai chùm cánh ra hai bên, giọt văng rộng, không che mặt.
          const c = S(kep(d / 0.6) * PI)
          for (const q of [-1, 1]) {
            if (c > 0.05) { const a = GIUA + q * 138, y = BO + 8, P = (dx, dy, m) => [a + q * dx, y - dy * c, m]; o += mien(outline([P(-44, 0, 0.3), P(-42, 96, 1), P(-14, 58, 0.3), P(20, 158, 1), P(36, 62, 0.3), P(88, 100, 1), P(72, 38, 0.6), P(80, 0, 0.3)]), '#5b9fd0', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`) }
            for (let i = 0; i < 4; i++) { const gx = GIUA + q * (150 + 26 * i + d * (90 + 55 * i)), gy = BO - 150 + 36 * i - d * (400 - 60 * i) + 760 * d * d; if (gy < BO && d < 0.75) o += cham(f(gx), f(gy), f(17 - 2 * i), '#5b9fd0', `stroke="${GIAY}" stroke-width="5"`) }
          }
        })
        // Giọt rỏ khỏi người khi nhảy về.
        for (const a of LAN) { const u = ta - a - 1.5; if (u > 0 && u < 0.9) for (let i = 0; i < 5; i++) { const t0 = i * 0.08, d = u - t0; if (d > 0 && d < 0.4) { const [px, py] = viTri(a + 1.5 + t0); o += cham(f(px + (i - 2) * 38), f(py - 40 + 700 * d * d), 10, '#5b9fd0', `stroke="${GIAY}" stroke-width="4"`) } } }
        // Số đếm: nảy lên mỗi lần và ở lại thành hàng.
        ;[VAO[0], VAO[1], DEN].forEach((t, i) => {
          const k = nay((ta - t) / 0.32)
          // Ba ô trống có sẵn, để hàng số lúc nào cũng cân giữa.
          if (k < 1) o += cham(SO_X[i], 128, 62, 'none', `stroke="${M.muc}" stroke-width="8" stroke-dasharray="4 22" stroke-linecap="round" opacity="0.35"`)
          if (ta <= t) return
          const nhay = i === 2 && (ta > 7.9 || (ta - t) % 0.8 < 0.52), nen = nhay ? M.son : '#fff3d6'
          o += G(SO_X[i], 128, 0, k * (i === 2 ? 1.12 : 1), cham(0, 0, 72, nen, `stroke="${i === 2 ? M.son : M.muc}" stroke-width="12"`) + so(0, 0, String(i + 1), 100, nhay ? '#fffdf6' : i === 2 ? M.son : M.muc))
          o += toe(SO_X[i], 128, (ta - t) / 0.45, { n: 10, r: 88, d: 26, w: 10, mau: i === 2 ? M.son : '#e0a020' })
        })
        if (ta > 6) o += [[714, 420, 24], [978, 396, 30], [980, 640, 18]].map(([a, b, r], i) => ngoiSao(a, b, r * muot((ta - 6) / 0.3) * (0.75 + 0.25 * S(ta * 7 + i * 2)))).join('')
        ve(mo(h, o))
      }
    },
  }
}
