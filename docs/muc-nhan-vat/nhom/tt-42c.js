/* CHỮ TRỪU TƯỢNG · 42. Số lượng, phần, khu vực, tiền   (giao-viec-19.md)
   Mẻ 3: 格 列 区 域 限 距 占 估 博 扩 展 整. Hàm nhỏ ở đầu chép từ tt-42b.js. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, nin, datChan } = DO_CANH.tien, { toe, duongDut, so } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const nhayDo = (a, b) => { const s = nhapDo(a, b); return (t) => kep((s(t) - 0.35) * 4) }
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const rad = (g) => (g * PI) / 180
  /** Nội suy theo mốc [[giây, giá trị], …], mỗi đoạn êm hai đầu. */
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const [a, x] = K[i], [b, y] = K[i + 1]; return tron(x, y, muot((t - a) / (b - a))) }
  const pha = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), kep(u))).toString(16).padStart(2, '0')).join('')
  const tiaLoe = (x, y, r, m = '#f2b632', w = 12) => net([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * PI) / 4; return `M${f(x + C(a) * r)} ${f(y + S(a) * r)}L${f(x + C(a) * (r + 34))} ${f(y + S(a) * (r + 34))}` }).join(''), m, w)
  const ngoiSao = (x, y, r, m = '#f2b632') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, m))
  const chot = ([x, y], m, k = 1) => cham(f(x), f(y), f(4.6 * m.s * k), 'var(--muc)', `stroke="${GIAY}" stroke-width="5"`)
  const toi = (m, p, t, X, Y, u = 1, o = {}) => buong(p, t, m.vaoRieng(p, [X, Y]), u, { k: 0.6, ...o })
  const giot = (x, y, k, m = '#3f7fb4') => (k <= 0.03 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0-22C10-6 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-6 0-22Z" fill="${m}" stroke="${GIAY}" stroke-width="4"/>`)
  const chanChay = (p, w, k) => { if (k < 0.01) return; p.chan = (i, c) => { const u = (((w + i * 0.4) % 1) + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] * tron(1, 0.72, k) + (x * 17 - 4) * k, c[1] - (tren ? S(v * PI) * 17 : 0) * k] } }


  /* ---------- Hàm riêng của mẻ 2 ---------- */
  const chop = (t, l = 0) => ((t + l) % 2.7 < 0.13 ? 'nham' : 'tron')
  /** Đôi mắt của đồ vật: tâm (x, y), cách nhau 2·dx, bán kính r. */
  const mat2 = (x, y, dx, r, { gx = 0, gy = 0, kieu = 'tron' } = {}) => [-1, 1].map((s) => {
    const X = x + s * dx
    if (kieu === 'vui') return vach(`M${f(X - r)} ${f(y + r * 0.35)}Q${f(X)} ${f(y - r * 1.1)} ${f(X + r)} ${f(y + r * 0.35)}`, M.muc, r * 0.45)
    if (kieu === 'nham') return vach(`M${f(X - r)} ${f(y)}H${f(X + r)}`, M.muc, r * 0.45)
    return cham(f(X), f(y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.34), f(y + gy * r * 0.34), f(r * 0.55), M.muc) + cham(f(X + gx * r * 0.34 - r * 0.2), f(y + gy * r * 0.34 - r * 0.22), f(r * 0.18), M.trang)
  }).join('')
  const matrix = (m) => `matrix(${m.map((n) => n.toFixed(3)).join(' ')})`
  /** Tua vẽ đè phía trước, mọc từ vai, chót tới điểm `toi` trên sân (z: mọc tới đâu). Tua của engine nằm sau thân và sau đồ nên nhiều cảnh cần cái này. */
  /** Độ hiện của cảnh đang vẽ: tua vẽ đè mờ theo cảnh khi mực chảy về chữ. */
  let MO = 1
  const tua = (x, cha = x.truoc) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(3.9, 2.7, 1.9)
    const ve = (m, p, ben, toiDiem, z = 1, lift = 14, ay = -40) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return; g.style.opacity = r2(MO)
      const s = ben === 'P' ? 1 : -1, A = [21 * s, ay], N = [32 * s, -22], T = m.vaoRieng(p, toiDiem), c = [tron(N[0], T[0], z), tron(N[1], T[1], z)], B = [(A[0] + c[0]) / 2 + s * 5, Math.min(A[1], c[1]) - lift]
      d.setAttribute('d', khucTua(A, B, c, w)); v.setAttribute('d', khucTua(A, B, c, w, 0.22, 1)); g.setAttribute('transform', matrix(m.maTran(p)))
    }
    ve.g = g
    return ve
  }
  const anTay = (p, t) => { p.tay[t] = { c: [t === 'P' ? 16 : -16, -38], k: 0.1, dai: 1, nghi: false } }
  const hopTron = (x0, y0, x1, y1, r) => goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]])
  const gach = (y, mau, vien) => hop(-20, y, 1044, 1044, 0, mau) + net(`M-20 ${y}H1044`, vien, 8)

  /* ---------- Hàm riêng của mẻ 3 ---------- */
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const duong = (pts) => 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')
  /** Đặt nhân vật có chân ở điểm (X, Y) trên sân. */
  const toiCho = (p, m, X, Y) => { p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s }

  /* ================= 格: sân lò cò bảy ô, đáp ô nào ô ấy sáng ================= */
  const G_Y = [1010, 862, 728, 608, 500, 402, 316, 240]
  const gW = (y) => 214 + (y - 240) * 0.44
  const gO = (i, c = 8) => { const b = G_Y[i] - c, t = G_Y[i + 1] + c, wb = gW(b) / 2 - c, wt = gW(t) / 2 - c; return `M${f(512 - wb)} ${f(b)}H${f(512 + wb)}L${f(512 + wt)} ${f(t)}H${f(512 - wt)}Z` }
  /** Chỗ chân đứng trên ô i (số lẻ: đang bay giữa hai ô) và cỡ người ở đó. */
  const gDung = (c) => { const i = Math.min(5, Math.floor(c)), u = c - i, o = (k) => ({ y: tron(G_Y[k], G_Y[k + 1], 0.42), k: Math.pow(gW(tron(G_Y[k], G_Y[k + 1], 0.5)) / gW(936), 0.66) }), a = o(i), b = o(i + 1); return { y: tron(a.y, b.y, u), k: tron(a.k, b.k, u) } }
  const gDen = [0, 1, 2, 3, 4, 5].map((k) => 0.8 + 0.6 * k), G_VE = 4.8
  const gBuoc = (t) => {
    if (t < G_VE) { const k = Math.floor((t - 0.8) / 0.6); if (k < 0) return { c: 0, cung: 0, u: 1 }; if (k > 5) return { c: 6, cung: 0, u: 1 }; const u = kep((t - gDen[k]) / 0.44); return { c: k + muot(u), cung: S(PI * u), u } }
    const k = Math.floor((t - G_VE) / 0.3); if (k > 5) return { c: 0, cung: 0, u: 1, ve: 1 }; const u = kep((t - G_VE - k * 0.3) / 0.24); return { c: 6 - k - muot(u), cung: S(PI * u), u, ve: 1 }
  }
  /** Lúc đáp xuống từng ô. */
  const G_DAP = [[], ...[1, 2, 3, 4, 5, 6].map((i) => [gDen[i - 1] + 0.44])]
  for (let k = 0; k < 6; k++) G_DAP[5 - k].push(G_VE + k * 0.3 + 0.24)
  CANH.格 = {
    lon: 1, dat: 932, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 512, lon: 2.75, them: ['mieng 0 cuoi 0.8 cuoito 4.3 cuoi 4.6 cuoito 6.8 cuoi 7.2 cuoito 8.4'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, b = gBuoc(ta), d = gDung(b.c), m = vai.muc.m
      toiCho(p, m, 512, d.y - b.cung * 120 * d.k); p.hien = d.k
      p.q += -0.08 * b.cung; p.dat = 0
      for (const L of G_DAP) for (const t of L) p.q += 0.13 * rung(ta, t, 20, 8)
      p.q += 0.1 * xung(ta, 0.55, 0.8)
      // Nhảy một chân: co các tua bên trái lên, đứng bằng tua bên phải.
      const co = khoang(ta, 0.6, 6.7, 0.2); if (co > 0.01) p.chan = (i, c) => (i < 3 ? [c[0] + 9 * co, c[1] - 14 * co] : c)
      p.gy = b.cung > 0.1 ? (b.ve ? 0.8 : -0.8) : 0; if (b.cung > 0.2) p.mat = 'vui'
      const xoay = kep((ta - 4.45) / 0.35); if (xoay > 0 && xoay < 1) { p.q += 0.1 * S(xoay * PI); p.gx = S(xoay * PI * 2); p.rot += 12 * S(xoay * PI * 2) }
      if (ta > 6.8) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        let s = nen('#c9785a')
        // Gạch sân nhìn chếch.
        let v = ''; for (let i = -12; i <= 12; i++) v += `M${f(512 + i * 22)} 180L${f(512 + i * 130)} 1044`
        for (let y = 180, b = 26; y < 1044; y += b, b *= 1.19) v += `M-20 ${f(y)}H1044`
        s += net(v, '#b4674b', 5) + hop(-20, -20, 1044, 180, 0, '#f3dfbd') + net('M-20 182H1044', '#8a5a34', 14)
        for (let i = 0; i < 13; i++) s += hop(i * 84 - 6, 40, i * 84 + 44, 178, 16, '#a8c58a', `stroke="#7fa066" stroke-width="6"`)
        // Bảy ô phấn.
        const nhay = ta > 6.75 && ta < 7.75 ? kep(S((ta - 6.75) * 2 * PI * 2) * 2.5) : 0
        for (let i = 0; i < 7; i++) {
          let a = nhay; for (const t of G_DAP[i]) if (ta >= t - 0.04) a = Math.max(a, kep(1 - (ta - t - 0.15) / 1.05))
          const y = (G_Y[i] + G_Y[i + 1]) / 2, co = (G_Y[i] - G_Y[i + 1]) * 0.66
          s += mien(gO(i), '#d98d6c') + mo(a, mien(gO(i), '#ffd84a')) + vach(gO(i), '#fffaf0', f(8 + (G_Y[i] - G_Y[i + 1]) * 0.05)) + mo(a, vach(gO(i, 17), M.son, f(7 + (G_Y[i] - G_Y[i + 1]) * 0.06))) + so(512, y, i + 1, f(co), a > 0.4 ? M.son : '#fffaf0')
        }
        const b = gBuoc(ta), d = gDung(b.c)
        if (ta > 0.3) s += `<ellipse cx="512" cy="${f(d.y + 2)}" rx="${f(92 * d.k * (1 - 0.35 * b.cung))}" ry="${f(17 * d.k)}" fill="#5a2a18" opacity=".28"/>`
        sau(mo(h, s))
      }
    },
  }

  /* ================= 列: mười hai quân domino dựng thẳng một dãy ================= */
  const L_W = 48, L_H = 420, L_S = 68, L_X0 = 214, L_Y = 742
  const L_CHAM = [[1, 2], [3, 1], [2, 2], [1, 3], [3, 2], [2, 1], [1, 1], [3, 3], [2, 3], [1, 2], [3, 1], [2, 2]]
  const lCham = (n, y) => (n === 1 ? [[0, y]] : n === 2 ? [[-9, y - 30], [9, y + 30]] : [[-10, y - 34], [0, y], [10, y + 34]]).map(([a, b]) => cham(a, b, 8.5, M.muc)).join('')
  const lDomino = (i) => () => [{ lop: 'than', thu: 0, goc: [0, -L_H / 2], ve: hop(-L_W / 2, -L_H, L_W / 2, 0, 9, '#fffdf4', `stroke="${M.muc}" stroke-width="6"`) + (i ? lCham(L_CHAM[i][0], -L_H * 0.72) : '') + net(`M-17 ${-L_H / 2}H17`, M.muc, 6) + lCham(L_CHAM[i][1], -L_H * 0.26),
    song: i ? undefined : (g, t) => { const q = g.lastChild?.tagName === 'g' ? g.lastChild : el(g, 'g'), so6 = t > 5.3, kieu = so6 && t < 7.2 ? 'tron' : t > 7.2 ? 'nham' : chop(t); sua1(q, mat2(0, -L_H * 0.82, 12, so6 ? 13 : 12, { gx: t > 2.3 && t < 4.2 ? tron(-0.6, 1, (t - 2.4) / 1.6) : t > 4.9 ? 1 : 0, gy: t > 5.3 ? -0.3 : 0, kieu }) + vach(so6 && t < 7.4 ? `M-7 ${-L_H * 0.735}a7 8 0 1 0 14 0a7 8 0 1 0-14 0` : `M-9 ${-L_H * 0.74}Q0 ${-L_H * 0.705} 9 ${-L_H * 0.74}`, M.muc, 4.5)) } }]
  const L_K = Array.from({ length: 12 }, (_, i) => `d${i}`)
  L_K.forEach((_, i) => { NHAN_VAT[`domino42_${i}`] = vat('Quân domino', L_W, L_H, hopTron(-L_W / 2, -L_H, L_W / 2, 0, 9), { x: 9, y: -340, to: 0 }, lDomino(i), { mau: { mau: '#fffdf4' } }) })
  /** Góc đổ (độ) của cả dãy ở giây t: quân cuối đổ trước, quân nào tựa lên quân bên trái. */
  const lGoc = (t) => {
    const a = []; for (let i = 0; i < 12; i++) {
      const s = 5.15 + (11 - i) * 0.14, u = kep((t - s) / 0.6); let g = 58 * u * u
      if (i === 0) g = Math.min(g, 26)
      else { const p = rad(a[i - 1]), v = (L_S * Math.cos(p) - L_W) / L_H; g = Math.min(g, a[i - 1] + (Math.asin(Math.max(-1, Math.min(1, v))) * 180) / PI) }
      a.push(g)
    }
    return a
  }
  const L_DAT = [[9, 0.45], [10, 1.0], [11, 1.5]]
  CANH.列 = {
    lon: 1, dat: L_Y, D: 8.4,
    vai: Object.assign(Object.fromEntries(L_K.map((k, i) => [k, { ai: `domino42_${i}`, x: L_X0 + i * L_S, lon: 1 }])), { muc: { ai: 'muctinh', x: 905, y: 1002, lon: 2.6, them: ['mieng 0 cuoi 2.0 cuoito 2.4 o 4.0 cuoi 4.95 o 5.6 ha 7.0 o 8.4'] } }),
    dien: [],
    sua(the, ta, vai) {
      const a = lGoc(ta)
      const tia = tron(120, 1010, kep((ta - 2.4) / 1.6))
      L_K.forEach((k, i) => {
        const p = the[k], g = a[i], c = Math.cos(rad(g)), sn = Math.sin(rad(g))
        p.rot = -g; p.nhinRot = 0; p.q = 0; p.dx = (L_W / 2) * (c - 1); p.dy = (-L_W / 2) * sn
        if (ta > 2.4 && ta < 4.1) { const n = kep(1 - Math.abs(L_X0 + i * L_S - tia) / 90); p.dy -= 22 * n; p.q -= 0.05 * n }
        const q = L_DAT.find((v) => v[0] === i)
        if (q) { const u = muot((ta - q[1]) / 0.4), lech = 1 - u; p.rot += (i % 2 ? 13 : -13) * lech + 5 * rung(ta, q[1] + 0.4, 18, 8); p.dy -= 46 * lech; p.dx += 16 * lech }
      })
      const m = vai.muc.m, p = the.muc, dat = L_DAT.findIndex((v) => ta < v[1] + 0.45), buoc = muot((ta - 4.4) / 0.55)
      let X = 905
      if (ta < 2.2) { X = moc(ta, [[0, 752], [0.9, 752], [1.05, 818], [1.45, 818], [1.55, 880], [1.95, 880], [2.2, 905]]) }
      else X = 905
      X += 40 * buoc * (1 - muot((ta - 5.0) / 0.3))
      toiCho(p, m, X, 1002)
      if (ta < 2.1) { p.gy = -1; p.gx = 0.6; anTay(p, 'P') }
      else if (ta < 4.3) { p.gy = -0.8; p.gx = Math.max(-1, Math.min(1, (tia - X) / 350)); p.mat = ta > 3 ? 'vui' : null }
      else if (ta < 5) { p.gy = 0; p.gx = 0.3; p.mat = 'vui'; p.rot += 6 * S(ta * 9) * khoang(ta, 4.3, 5, 0.2) }
      else { p.gy = -0.7; p.gx = -1; p.mat = ta < 7.3 ? 'hoang' : 'chat'; p.rot += -6 * rung(ta, 5.05, 14, 5) }
      if (ta > 4.85 && ta < 5.5) anTay(p, 'T')
      p.q += 0.09 * rung(ta, 5.0, 20, 7)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), M1 = x.vai.muc.m, tay = tua(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), dai = kep((ta - 2.4) / 1.6), tia = tron(120, 1010, dai)
        sau(mo(h, nen('#8fc4b7') + hop(-20, 640, 1044, 1044, 0, '#c98f55') + net('M-20 640H1044', '#8a5a34', 14) + net('M-20 800H1044M-20 900H1044', '#b57c46', 6) + (dai > 0 ? `<path d="M180 ${L_Y + 30}H${f(tron(180, 970, dai))}" fill="none" stroke="${M.son}" stroke-width="12" stroke-linecap="round" stroke-dasharray="26 22"/>` : '')))
        let o = ''
        const a = khoang(ta, 2.4, 4.05, 0.15)
        if (a > 0) o += mo(a, `<rect x="${f(tia - 48)}" y="290" width="96" height="490" rx="48" fill="${M.son}" opacity=".3"/><rect x="${f(tia - 12)}" y="290" width="24" height="490" rx="12" fill="${M.son}" opacity=".6"/>`)
        o += toe(L_X0 + 11 * L_S + 26, 600, (ta - 5.1) / 0.45, { n: 6, r: 40, d: 40, w: 11, mau: M.son, g0: -90, g1: 90 })
        ve(mo(h, o))
        const q = L_DAT.find((v) => ta > v[1] - 0.2 && ta < v[1] + 0.45), p = the.muc
        if (q) { const X = L_X0 + q[0] * L_S, u = muot((ta - q[1]) / 0.4); tay(M1, p, 'P', [X - 8, tron(590, 650, u)], muot((ta - q[1] + 0.2) / 0.2) * (1 - muot((ta - q[1] - 0.35) / 0.12)), 10, -26) }
        else if (ta > 4.8 && ta < 5.55) tay(M1, p, 'T', [L_X0 + 11 * L_S + 24, 660], muot((ta - 4.8) / 0.3) * (1 - muot((ta - 5.25) / 0.25)), 20, -28)
        else tay(M1, p, 'T', [0, 0], 0)
      }
    },
  }

  /* ================= 区: bản đồ sở thú chia ba khu ================= */
  const K_B = [
    'M524 60C500 180 470 230 490 310C510 390 560 440 530 520C500 600 460 660 478 760C496 860 520 880 500 964',
    'M530 520C600 470 660 480 720 510C780 540 880 550 964 506']
  const K_KHU = [
    { d: 'M60 60H524C500 180 470 230 490 310C510 390 560 440 530 520C500 600 460 660 478 760C496 860 520 880 500 964H60Z', mau: '#f3b35c' },
    { d: 'M524 60H964V506C880 550 780 540 720 510C660 480 600 470 530 520C560 440 510 390 490 310C470 230 500 180 524 60Z', mau: '#8fd0e6' },
    { d: 'M530 520C600 470 660 480 720 510C780 540 880 550 964 506V964H500C520 880 496 860 478 760C460 660 500 600 530 520Z', mau: '#a9d588' }]
  const K_T = [[[2.0, 3.05], [5.4, 6.25]], [[3.2, 4.25], [6.3, 7.15]], [[4.4, 5.35], [7.2, 8.4]]]
  const kSang = (i, t) => Math.max(...K_T[i].map(([a, b]) => khoang(t, a, b, 0.2)))
  const kDi = (t) => moc(t, [[0, 0], [6.0, 0], [6.55, 1], [6.95, 1], [7.5, 2], [9, 2]])
  const K_CHO = [[398, 945], [610, 478], [880, 940]]
  CANH.区 = {
    lon: 1, dat: 640, D: 8.2,
    vai: { khi: { ai: 'conkhi', x: 288, y: 690, lon: 3.3 }, ca: { ai: 'conca', x: 750, y: 400, lon: 2.6 }, chim: { ai: 'conchim', x: 700, y: 880, lon: 2.8 }, muc: { ai: 'muctinh', x: 398, y: 945, lon: 1.9, rieng: 1, them: ['mieng 0 cuoito 8.4'] } },
    dien: [],
    sua(the, ta) {
      ;['khi', 'ca', 'chim'].forEach((k, i) => {
        const p = the[k], s = kSang(i, ta)
        p.dy -= 9 * s; p.q += 0.07 * S(ta * 11) * s; if (s > 0.5) p.mat = 'vui'
      })
      const p = the.muc, u = kDi(ta), i = Math.min(1, Math.floor(u)), r = u - i, A = K_CHO[i], B = K_CHO[i + 1], nhay = Math.abs(S(r * PI * 3))
      p.hien = nay((ta - 5.25) / 0.35); p.dat = 0
      p.dx = (tron(A[0], B[0], r) - 398) / 1.9; p.dy = (tron(A[1], B[1], r) - nhay * 40 - 945) / 1.9
      p.rot += r > 0 && r < 1 ? 8 * S(ta * 14) : 0; if (r === 0 || r === 1) { p.mat = 'vui'; p.q += 0.06 * S(ta * 12) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), to = muot((ta - 1.15) / 0.7)
        let s = nen('#5d7f6a') + hop(44, 44, 980, 980, 26, '#8a6a46') + hop(60, 60, 964, 964, 14, '#f6efdc')
        K_KHU.forEach((q, i) => {
          const r = kSang(i, ta)
          let c = mien(q.d, pha('#f6efdc', q.mau, to), `stroke="#fffdf6" stroke-width="${f(14 * to)}" stroke-linejoin="round"`)
          let tri = ''
          if (i === 0) for (const [a, b] of [[140, 180], [370, 170], [130, 860]]) tri += hop(a - 10, b, a + 10, b + 60, 4, '#8a5a34') + cham(a, b - 14, 46, '#7fae58') + cham(a + 14, b - 28, 9, '#f2b632')
          if (i === 1) for (const [a, b, r2_] of [[588, 120, 18], [560, 190, 11], [918, 440, 16], [930, 380, 9], [600, 420, 8]]) tri += cham(a, f(b - 10 * S(ta * 2.4 + a)), r2_, 'none', `stroke="#fffdf6" stroke-width="5"`)
          if (i === 2) for (const [a, b] of [[585, 600], [900, 640], [580, 920], [770, 930]]) tri += [0, 1, 2, 3, 4].map((k) => cham(f(a + 14 * C(k * 1.2566)), f(b + 14 * S(k * 1.2566)), 11, '#fffdf6')).join('') + cham(a, b, 10, '#f2b632')
          c += mo(to, tri)
          if (r > 0) c = mo(r * 0.45, `<g transform="translate(10 18)">${mien(q.d, M.muc)}</g>`) + `<g transform="translate(0 ${f(-14 * r)})">${c + mo(r, vach(q.d, '#ffe04a', 16) + mo(0.25, mien(q.d, '#ffffff')))}</g>`
          s += c
        })
        K_B.forEach((d, i) => { const u = kep((ta - 0.6 - i * 0.5) / 0.6); if (u > 0) s += `<path d="${d}" fill="none" stroke="#fffdf6" stroke-width="22" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${f(100 - 100 * u)}"/>` + mo(to, `<path d="${d}" fill="none" stroke="${M.muc}" stroke-width="5" stroke-dasharray="16 16"/>`) })
        sau(mo(h, s))
        // Hai khu kia tối đi.
        const r = [0, 1, 2].map((i) => kSang(i, ta)), max = Math.max(...r)
        ve(mo(h, K_KHU.map((q, i) => mo(0.46 * max * (1 - r[i] / (max || 1)), mien(q.d, '#14202c'))).join('')))
      }
    },
  }

  /* ================= 域: con chó đi một vòng, trong vòng là đất của nó ================= */
  const V_C = [424, 624], V_R = [346, 254]
  const vDiem = (a, k = 1) => [V_C[0] + V_R[0] * k * C(a), V_C[1] + V_R[1] * k * S(a)]
  const vGoc = (t) => PI / 2 + 2 * PI * kep((t - 0.4) / 2.4)
  const vCo = (y) => 3.45 + ((y - V_C[1]) / V_R[1]) * 0.55
  CANH.域 = {
    lon: 1, dat: 800, D: 8.4,
    vai: { cho: { ai: 'cho', x: 424, y: 878, lon: 4 }, muc: { ai: 'muctinh', x: 1180, y: 700, lon: 1.85, rieng: 1, them: ['mieng 0 cuoi 4.0 o 5.3 hau 5.8 o 8.4'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.cho, m = vai.cho.m
      // Đi vòng: nửa trên đi sang phải nên quay mình lại.
      if (!m.lat) { m.lat = 1; const goc0 = m.maTran.bind(m); m.maTran = (q) => { const r = goc0(q); if (q.lat) { r[0] = -r[0]; r[1] = -r[1] } return r } }
      const vao = muot((ta - 2.8) / 0.45)
      const [X, Y] = vDiem(vGoc(ta)), di = ta > 0.4 && ta < 2.8
      const Xc = tron(X, 416, vao), Yc = tron(Y, 744, vao)
      toiCho(p, m, Xc, Yc - (di ? 16 * Math.abs(S(ta * 14)) : 0)); p.hien = tron(vCo(Y), 4.9, vao) / 4
      p.lat = di && S(vGoc(ta)) < -0.05 ? 1 : 0
      p.dat = 0
      if (di) p.rot += 5 * S(ta * 14)
      p.rot += 5 * muot((ta - 3.0) / 0.3) * (1 - muot((ta - 4.05) / 0.2))
      const gam = khoang(ta, 4.2, 5.0, 0.12)
      p.q += 0.07 * rung(ta, 3.2, 18, 7) - 0.08 * gam; p.dx += 2.2 * S(ta * 55) * gam
      if (gam > 0.2) { p.gx = 1; p.gy = 0 }
      else if (ta > 3.0 && ta < 3.7) p.mat = 'vui'
      else if (ta > 3.7) {
        const [mx, my] = vMuc(ta)
        p.gx = Math.max(-1, Math.min(1, (mx - 416) / 260)); p.gy = Math.max(-1, Math.min(1, (my - 744) / 200)); if (ta > 5.3) p.rot += 6 * p.gx
      }
      const q = the.muc, [mx, my] = vMuc(ta), k = vai.muc.m
      q.hien = 1; q.dx = (mx - 1180) / k.s; q.dy = (my - 700) / k.s; q.dat = 0; q.mo = ta > 3.55 ? 1 : 0
      if (ta < 4.2) { q.gx = -1; q.rot += -8 * khoang(ta, 3.7, 4.3, 0.2); q.q += 0.04 * S(ta * 14) * khoang(ta, 3.6, 4.05, 0.1) }
      else if (ta < 5.2) { q.mat = 'hoang'; q.gx = -1; q.dy -= 40 * xung(ta, 4.5, 5.05); q.rot += 14 * khoang(ta, 4.55, 4.95, 0.15); q.q += 0.12 * rung(ta, 5.05, 18, 7) }
      else { q.gx = -0.9; q.gy = -0.4; q.rot += 6 * S(ta * 9) * khoang(ta, 5.4, 8.2, 0.2) }
      if (ta > 3.7 && ta < 4.55) anTay(q, 'T')
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tay = tua(x), Mc = x.vai.cho.m, Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        let s = nen('#a9d588') + hop(-20, -20, 1044, 210, 0, '#cfeaf2') + mien('M-20 250V170Q130 90 300 170Q470 100 640 180Q830 90 1044 160V250Z', '#88bd6c') + hop(-20, 230, 1044, 260, 0, '#a9d588')
        s += cham(880, 96, 56, '#f8d24a')
        for (const [a, b] of [[90, 330], [930, 350], [70, 980], [930, 940], [830, 300], [230, 380], [620, 1000], [300, 620], [520, 700]]) s += net(`M${a - 16} ${b}l8-20l8 20l8-24l8 24`, '#7fae58', 7)
        const dong = muot((ta - 2.75) / 0.3), vien = []
        for (let i = 0; i <= 72; i++) vien.push(vDiem(PI / 2 + (i / 72) * 2 * PI))
        s += mo(dong, mien(duong(vien) + 'Z', '#6da64c'))
        const den = kep((ta - 0.4) / 2.4), n = Math.round(den * 72), nhay = ta > 4.2 && ta < 5.2 ? ((ta - 4.2) % 0.24 < 0.13 ? 1 : 0) : 0
        if (n > 0) s += (nhay ? vach(duong(vien.slice(0, n + 1)), '#ffd2c8', 44) : '') + `<path d="${duong(vien.slice(0, n + 1))}${den >= 1 ? 'Z' : ''}" fill="none" stroke="${nhay ? '#ff2d1a' : M.son}" stroke-width="${nhay ? 26 : 16}" stroke-linecap="round" stroke-dasharray="30 24"/>`
        { const p = the.cho, X = Mc.x + p.dx * Mc.s, Y = Mc.y + p.dy * Mc.s + (ta > 0.4 && ta < 2.8 ? 16 * Math.abs(S(ta * 14)) : 0), [mx, my] = vMuc(ta)
          if (ta > 0.25) s += `<ellipse cx="${f(X)}" cy="${f(Y + 2)}" rx="${f(42 * Mc.s * p.hien)}" ry="${f(6 * Mc.s * p.hien)}" fill="#2f4a20" opacity=".3"/>`
          if (ta > 3.6) s += `<ellipse cx="${f(mx)}" cy="${f(my + 2)}" rx="62" ry="11" fill="#2f4a20" opacity=".3"/>` }
        sau(mo(h, s))
        // Mõm gầm, mày chau, sóng tiếng.
        const gam = khoang(ta, 4.2, 5.0, 0.1), p = the.cho
        let o = ''
        if (gam > 0.05) {
          const mo_ = (1 + 0.12 * S(ta * 30)) * gam
          o += `<g transform="${matrix(Mc.maTran(p))}"><g transform="translate(${f(p.gx * 6.1)} ${f(p.gy * 5.8)})">${mien(`M-26-39Q-18-36.500-10-39Q-10.500-${f(39 - 15 * mo_)}-18-${f(39 - 16 * mo_)}Q-25.500-${f(39 - 15 * mo_)}-26-39Z`, '#6e1d18', `stroke="${M.muc}" stroke-width="1.600" stroke-linejoin="round"`)}${mo_ > 0.5 ? mien('M-23.500-37.600L-21-33L-18.800-37.200ZM-17.200-37.200L-15-33L-12.500-37.600ZM-22.500-27.500L-20.500-31L-18.800-26.200ZM-17.200-26.200L-15.500-31L-13.500-27.500Z', '#fffdf6') : ''}${vach('M-33-64L-22-59M-3-64L-14-59', M.muc, 2.8)}</g></g>`
          const [mx, my] = Mc.raSan(p, [-10, -40])
          for (let i = 0; i < 3; i++) { const u = ((ta - 4.2) * 2.2 + i / 3) % 1, r = 70 + u * 190; o += mo(gam * (1 - u), vach(`M${f(mx + r * C(-0.55))} ${f(my + r * S(-0.55))}A${f(r)} ${f(r)} 0 0 1 ${f(mx + r * C(0.55))} ${f(my + r * S(0.55))}`, M.son, 16)) }
        }
        o += toe(752, 690, (ta - 4.2) / 0.4, { n: 8, r: 40, d: 46, w: 11, mau: M.son })
        ve(mo(h, o))
        const q = the.muc, cham_ = muot((ta - 3.85) / 0.35) * (1 - muot((ta - 4.35) / 0.2))
        tay(Mm, q, 'T', [748, 690], cham_, -6, -26)
      }
    },
  }
  /** Chân con mực ở giây t: rón rén vào, bật ra, đi men ngoài vạch. */
  const vMuc = (t) => {
    if (t < 3.6) return [1180, 700]
    if (t < 4.45) return [moc(t, [[3.6, 1180], [4.05, 872]]), 700 - 10 * Math.abs(S(t * 14)) * (t < 4.05 ? 1 : 0)]
    if (t < 5.4) return [moc(t, [[4.45, 872], [5.05, 926]]), 700]
    const a = moc(t, [[5.4, 0], [8.0, PI / 2 + 0.25]]), [X, Y] = [V_C[0] + V_R[0] * 1.4 * C(a), V_C[1] + V_R[1] * 1.5 * S(a)]
    const u = muot((t - 5.4) / 0.35)
    return [tron(926, X, u), tron(700, Y, u) - 10 * Math.abs(S(t * 10)) * (t < 8 ? 1 : 0)]
  }

  /* ================= 限: thang máy còn chỗ, nhưng quá số ================= */
  const H_CHO = [[350, 752, 1.55, 'cham'], [508, 752, 1.55, 'tia'], [272, 880, 1.7, 'ngoc'], [390, 880, 1.7, 'lam'], [508, 880, 1.7, 'luc']]
  const hLun = (t) => 16 * muot((t - 2.2) / 0.15) * (1 - muot((t - 4.45) / 0.2))
  const hX6 = (t) => moc(t, [[1.5, 868], [2.2, 628], [4.2, 628], [4.75, 862]])
  CANH.限 = {
    lon: 1, dat: 884, D: 8.4,
    vai: Object.assign(Object.fromEntries(H_CHO.map(([X, Y, l, c], i) => ['abcde'[i], { ai: 'muctinh', x: X, y: Y, lon: l, them: [`aomau ${c}`, 'mieng 0 cuoi 2.3 o 4.4 cuoi 8.4'] }])), { f: { ai: 'muctinh', x: 868, y: 884, lon: 1.85, them: ['aomau cam', 'mieng 0 cuoi 2.3 o 4.2 bi 8.4'] } }),
    dien: [],
    sua(the, ta, vai) {
      const lun = hLun(ta), nhin = khoang(ta, 2.6, 3.95, 0.2)
      'abcde'.split('').forEach((k, i) => {
        const p = the[k], m = vai[k].m
        p.dy += (lun + 7 * rung(ta, 2.2 + i * 0.02, 22, 6)) / m.s; p.q += 0.06 * xung(ta, 0.45 + i * 0.16, 0.8 + i * 0.16)
        if (nhin > 0.05) { p.gx = nhin; p.gy = 0.15; p.rot += 7 * nhin; p.mat = 'tron' }
        else if (ta > 0.8 && ta < 2.0) p.mat = 'vui'
        else if (ta > 5) { p.mat = 'vui'; p.gx = 0.5 }
      })
      const p = the.f, m = vai.f.m, di = (ta > 1.5 && ta < 2.2) || (ta > 4.2 && ta < 4.75)
      toiCho(p, m, hX6(ta), 884 + lun - (di ? 14 * Math.abs(S(ta * 14)) : 0))
      chanChay(p, ta * 3, di ? 1 : 0)
      if (ta < 1.5) { p.gx = -1; p.mat = 'vui'; p.q += 0.07 * S(ta * 9) * khoang(ta, 1.0, 1.5, 0.1) }
      else if (ta < 2.3) p.gx = -0.6
      else if (ta < 4.2) { p.gx = -1; p.mat = ta > 2.8 ? 'hoang' : 'tron'; p.q += -0.06 * khoang(ta, 2.35, 3.8, 0.2) }
      else if (ta > 5.2) { const x = muot((ta - 5.2) / 0.6); p.q += 0.16 * x; p.rot += -5 * x; p.gy = x; p.gx = -0.5; p.nham = 1; if (ta > 6.3) p.mat = 'tron' }
    },
    dung(x) {
      const sau = lop(x, x.sau), gS = el(x.sau, 'g'), gT = el(x.truoc, 'g'), tm = DO_CANH.thangMay({ sau: gS, truoc: gT }), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), lun = hLun(ta), do_ = ta > 2.2 && ta < 4.3, nhay = do_ && (ta - 2.2) % 0.4 < 0.24
        sau(mo(h, nen('#e8d9bd') + hop(-20, 916, 1044, 1044, 0, '#b59a72') + net('M-20 916H1044', '#8a7050', 10) + hop(760, 300, 990, 916, 8, '#d9c6a2') + net('M875 300V916', '#c3ad85', 8)))
        tm(h, { cua: muot((ta - 5.0) / 0.65) })
        for (const g of [gS, gT]) g.setAttribute('transform', `translate(0 ${f(lun + 4 * rung(ta, 2.2, 30, 5))})`)
        const qua = ta > 2.2 && ta < 4.45
        let o = hop(284, 128, 616, 248, 26, '#23303a', `stroke="${qua ? M.son : THEP_}" stroke-width="12"`)
        o += cham(340, 166, 20, '#fffdf6') + mien(hopTron(312, 191, 368, 230, 20), '#fffdf6')
        o += qua ? `<g transform="translate(492 188) scale(${r2(1 + 0.08 * xung(ta, 2.2, 2.6))})">${so(0, 0, '6/5', 80, nhay || ta > 4.2 ? '#ff5340' : '#ffd0c8')}</g>` : so(480, 188, 5, 96, '#ffd75a')
        for (const X of [236, 664]) o += cham(X, 188, 28, do_ ? (nhay ? '#ff3b28' : '#7a241c') : '#4fd06c', `stroke="${M.muc}" stroke-width="9"`)
        if (do_) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const u = ((ta - 2.2) * 1.8 + i / 3) % 1, r = 26 + u * 90, X = 450 + s * 252; o += mo(1 - u, vach(`M${f(X + s * r * C(0.7))} ${f(188 - r * S(0.7))}Q${f(X + s * r * 1.25)} 188 ${f(X + s * r * C(0.7))} ${f(188 + r * S(0.7))}`, M.son, 12)) }
        ve(mo(h, o))
      }
    },
  }
  const THEP_ = '#8f9aa2'

  /* ================= 距: cái thước dây đo quãng giữa hai bạn ================= */
  const C_XB = (t) => moc(t, [[3.1, 874], [3.6, 690], [4.5, 690], [5.0, 520], [5.8, 520], [6.55, 874]])
  CANH.距 = {
    lon: 1, dat: 872, D: 8,
    vai: { a: { ai: 'muctinh', x: 150, lon: 2.75, them: ['aomau cam', 'mieng 0 cuoi 3.2 cuoito 5.6 cuoi 8'] }, b: { ai: 'muctinh', x: 874, lon: 2.75, them: ['aomau lam', 'mieng 0 cuoi 3.2 cuoito 5.6 cuoi 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const a = the.a, b = the.b, m = vai.b.m
      toiCho(b, m, C_XB(ta), 872)
      const di = (ta > 3.1 && ta < 3.6) || (ta > 4.5 && ta < 5.0) || (ta > 5.8 && ta < 6.55)
      chanChay(b, ta * 3.2, di ? 1 : 0); if (di) b.dy -= 8 * Math.abs(S(ta * 13))
      a.gx = 0.9; b.gx = -0.9; a.gy = b.gy = ta > 0.8 && ta < 3 ? 0.6 : 0
      anTay(a, 'P'); anTay(b, 'T')
      if (ta > 4.9 && ta < 5.8) { a.mat = 'vui'; b.mat = 'vui' }
      if (ta > 6.8) { a.gx = 0; b.gx = 0; a.mat = b.mat = 'vui' }
      for (const t of [2.0, 3.6, 5.0, 6.55]) { a.q += 0.05 * rung(ta, t, 20, 8); b.q += 0.05 * rung(ta, t, 20, 8) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), Ma = x.vai.a.m, Mb = x.vai.b.m, tA = tua(x), tB = tua(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        sau(mo(h, nen('#f3ead3') + gach(874, '#dccb9f', '#b9a36f')))
        const u = muot((ta - 0.8) / 1.2), Y = 760, A = 266, B = C_XB(ta) - 116, E_ = tron(A, B, u)
        let o = ''
        if (ta > 0.8) {
          o += hop(A, Y - 34, E_, Y + 34, 4, '#ffd23c', `stroke="${M.muc}" stroke-width="7"`)
          const sang = ta > 2.0 ? 0.55 + 0.45 * (S(ta * 8) > 0 ? 1 : 0) : 0, w = B - A
          if (sang) o += mo(sang, hop(A + w * 0.3, Y - 34, B - w * 0.3, Y + 34, 0, '#ff5a45'))
          let v = ''; for (let i = 1, X = A + 24; X < E_ - 10; X += 24, i++) v += `M${f(X)} ${Y - 30}V${i % 4 ? Y - 12 : Y + 4}`
          o += net(v, M.muc, 5)
          o += hop(A - 34, Y - 46, A + 26, Y + 46, 18, M.ngoc, `stroke="${M.muc}" stroke-width="7"`) + cham(A - 4, Y, 17, '#ffd23c')
          o += net(`M${A + 4} ${Y - 92}V${Y + 92}`, M.son, 18) + (u >= 0.98 ? net(`M${f(B)} ${Y - 92}V${Y + 92}`, M.son, 18) : hop(E_ - 8, Y - 40, E_ + 10, Y + 40, 4, '#9aa3aa'))
        }
        // Số mét và mũi tên hai đầu.
        const hienSo = nay((ta - 2.05) / 0.35)
        if (hienSo > 0.01) {
          const so_ = ta < 3.35 ? 5 : ta < 4.75 ? 3 : ta < 6.15 ? 1 : 5, giua = (A + B) / 2, nh = 1 + 0.16 * (xung(ta, 3.35, 3.7) + xung(ta, 4.75, 5.1) + xung(ta, 6.15, 6.5))
          o += G(giua, 318, 0, hienSo * nh, mien(hopTron(-170, -108, 170, 108, 44), '#fffdf6', `stroke="${M.son}" stroke-width="14"`) + so(0, 4, `${so_} m`, 168, M.son))
          const y = 508
          o += net(`M${A + 8} ${y}H${f(B - 4)}M${A + 40} ${y - 26}L${A + 8} ${y}L${A + 40} ${y + 26}M${f(B - 36)} ${y - 26}L${f(B - 4)} ${y}L${f(B - 36)} ${y + 26}`, M.muc, 11)
          o += `<path d="M${A + 4} ${y - 30}V${Y - 96}M${f(B)} ${y - 30}V${Y - 96}" stroke="${M.xam}" stroke-width="7" stroke-dasharray="14 16" fill="none"/>`
        }
        ve(mo(h, o))
        tA(Ma, the.a, 'P', [A - 6, Y + 26], muot((ta - 0.45) / 0.3), -10, -26)
        tB(Mb, the.b, 'T', [ta < 2 ? Math.max(E_, B - 0) : B, Y + 26], muot((ta - 1.7) / 0.3), -10, -26)
      }
    },
  }

  /* ================= 占: một mình nằm hết cả cái ghế ================= */
  const Z_Y = 790, Z_MUC = [356, 614]
  const zBan = (t) => {
    // Chân bạn áo vàng: đi tới, ngồi ghé mép, bị lùa ra, ngồi bệt.
    if (t < 2.4) return [moc(t, [[1.75, 1150], [2.4, 850]]), 1004]
    if (t < 3.9) return [850, 1004]
    if (t < 4.45) { const u = muot((t - 3.9) / 0.4); return [tron(850, 902, u), tron(1004, 612, u) - 110 * S(u * PI)] }
    const u = muot((t - 4.55) / 0.4); return [tron(902, 848, u), tron(612, 1004, u) - 90 * S(u * PI)]
  }
  NHAN_VAT.ghe42 = { ...NHAN_VAT.ghedai, mon: (k) => NHAN_VAT.ghedai.mon(k).slice(0, 1) }
  CANH.占 = {
    lon: 1, dat: Z_Y, D: 8.2,
    vai: { ghe: { ai: 'ghe42', x: 512, lon: 4.6 }, muc: { ai: 'muctinh', x: Z_MUC[0], y: Z_MUC[1], lon: 2.75, them: ['mieng 0 cuoi 1.0 hau 1.7 cuoi 3.4 cuoito 5.6 o 8.2'] }, ban: { ai: 'muctinh', x: 1150, y: 1004, lon: 2.45, rieng: 1, them: ['aomau nghe', 'mieng 0 cuoi 2.9 o 3.9 cuoi 4.4 o 5.4 bi 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, nam = muot((ta - 0.9) / 0.7), ngu = muot((ta - 5.3) / 0.4)
      p.dy -= 46 * xung(ta, 0.45, 0.95); p.q += 0.08 * rung(ta, 0.95, 18, 6) + 0.3 * nam
      p.rot += -7 * nam
      anTay(p, 'T'); anTay(p, 'P')
      if (ta > 1.4 && ta < 2.6) p.mat = 'vui'
      else if (ta > 2.6 && ta < 4.0) { p.gx = 0.9; p.gy = 0.5 }
      else if (ta >= 4.0 && ta < 5.0) { p.gx = 1; p.mat = ta < 4.5 ? 'chat' : 'vui'; p.q -= 0.08 * xung(ta, 4.25, 4.7) }
      if (ngu > 0.5) { p.nham = 1; p.q += 0.035 * S(ta * 3.6); p.gx = 0 }
      const b = the.ban, m = vai.ban.m, [X, Y] = zBan(ta)
      toiCho(b, m, X, Y); b.hien = ta > 1.75 ? 1 : 0.001; b.dat = ta > 3.9 && ta < 4.9 ? 0 : 1
      const di = ta > 1.75 && ta < 2.4; chanChay(b, ta * 3.2, di ? 1 : 0); if (di) b.dy -= 8 * Math.abs(S(ta * 13))
      if (ta < 2.6) { b.gx = -0.8 }
      else if (ta < 3.6) { b.gx = ta < 3.1 ? -1 : 1; b.gy = -0.4; b.rot += ta < 3.1 ? -6 : 6 }
      else if (ta < 4.45) { b.gx = -0.6; b.mat = ta > 4.25 ? 'hoang' : 'vui' }
      else if (ta < 5.2) { b.mat = 'xoay'; b.rot += 20 * xung(ta, 4.5, 5.1); b.q += 0.2 * rung(ta, 4.95, 18, 6) }
      else { const u = muot((ta - 5.2) / 0.5); b.q += 0.2 * u; b.gx = -0.9; b.gy = -0.3; if (ta > 6.4) b.nham = 1; if (ta > 7.1) b.mat = 'tron' }
      const g = the.ghe; g.gx = ta < 2.4 ? -1 : ta < 5.2 ? 1 : -1; g.gy = 0; if (ta > 4.2 && ta < 4.9) g.mat = 'vui'
      g.q += 0.05 * rung(ta, 0.95, 16, 6)
    },
    dung(x) {
      const sau = lop(x, x.sau), Mb = x.vai.ban.m
      const gT = el(x.truoc, 'g'), w = rongTay(21, 13, 6)
      /** Tua nằm dài trên ghế: mọc từ dưới bụng, qua điểm B, chót ở C. */
      const TUA = [[[310, 560], [170, 480], [62, 540]], [[310, 600], [190, 610], [84, 700]], [[372, 604], [440, 730], [372, 832]], [[420, 560], [640, 470], [956, 532]], [[430, 590], [680, 600], [954, 632]], [[410, 612], [590, 730], [790, 716]]]
      const T = TUA.map(() => [el(gT, 'path', { stroke: 'var(--giay)', 'stroke-width': 7, 'stroke-linejoin': 'round' }), el(gT, 'path', { fill: 'var(--muc)' })]), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        sau(mo(h, nen('#cfeaf2') + may(210, 150, 1.5) + may(760, 230, 1.1) + cham(880, 100, 54, '#f8d24a') + hop(96, 120, 134, 800, 8, '#8a5a34') + cham(70, 150, 120, '#7fae58') + cham(190, 110, 90, '#8fbd66') + hop(-20, 760, 1044, 1044, 0, '#a9d588') + net('M-20 760H1044', '#7fae58', 10)))
        const u = muot((ta - 1.05) / 0.6), rut = 0
        gT.style.display = ta > 1.05 && h > 0.01 ? '' : 'none'
        const lua = khoang(ta, 4.15, 4.75, 0.14)
        TUA.forEach((q, i) => {
          const k = kep(u - rut); if (k <= 0.02) { T[i][0].style.display = T[i][1].style.display = 'none'; return }
          T[i][0].style.display = T[i][1].style.display = ''
          const A = q[0]; let B = q[1], c = q[2]
          const thở = ta > 5.4 ? 7 * S(ta * 3.6 + i * 1.3) : 4 * S(ta * 3 + i)
          B = [tron(A[0], B[0], k), tron(A[1], B[1], k) + thở]; c = [tron(A[0] + 8, c[0], k), tron(A[1] + 8, c[1], k)]
          if (i === 3 && lua > 0) { B = [tron(B[0], 700, lua), tron(B[1], 420, lua)]; c = [tron(c[0], 892, lua), tron(c[1], 556, lua)] }
          T[i][1].setAttribute('d', khucTua(A, B, c, w)); T[i][0].setAttribute('d', khucTua(A, B, c, w, 0.16, 1))
        })
        // Cả mặt ghế bị chiếm: viền đỏ nháy.
        const a = khoang(ta, 3.4, 4.05, 0.08) * (S((ta - 3.4) * 2 * PI * 3) > -0.2 ? 1 : 0.15)
        let o = a > 0 ? mo(a, mien(hopTron(36, 490, 990, 722, 50), M.son, `opacity=".16"`) + `<path d="${hopTron(36, 490, 990, 722, 50)}" fill="none" stroke="${M.son}" stroke-width="18" stroke-dasharray="44 24"/>`) : ''
        o += toe(905, 560, (ta - 4.45) / 0.4, { n: 9, r: 50, d: 60, w: 12, mau: M.son })
        // Bong bóng ngáy.
        if (ta > 5.5) { const m = x.vai.muc.m, [mx, my] = m.raSan(the.muc, [10, -38]), r = 16 + 36 * Math.max(0, S((ta - 5.5) * 2.4)); o += cham(f(mx + r * 0.8), f(my + r * 0.2), f(r), '#bfe3f2', `stroke="#3f7fb4" stroke-width="7" opacity=".85"`) + cham(f(mx + r * 0.8 - r * 0.35), f(my + r * 0.2 - r * 0.35), f(r * 0.18), '#fffdf6') }
        if (ta > 5.6 && ta < 8.2) { const [bx, by] = Mb.raSan(the.ban, [20, -92]); o += giot(bx + 8, by + 14 * ((ta - 5.6) % 1), 1.4) }
        tren(mo(h, o))
      }
    },
  }
  const may = (x, y, k) => G(x, y, 0, k, hop(-76, -12, 76, 30, 20, '#fffdf6') + cham(-30, -12, 38, '#fffdf6') + cham(22, -26, 50, '#fffdf6') + cham(60, -2, 28, '#fffdf6'))

  /* ================= 估: lọ kẹo đầy, ngắm bằng chót tua mà đoán ================= */
  const KEO_MAU = ['#e0533f', '#f2b632', '#4f9a6a', '#4f87c4', '#d4607f', '#8a5fb0', '#ef8a3a']
  const lKeo = () => {
    let o = hop(-112, -446, 112, -404, 12, '#cfe3e8', `stroke="#86a9b4" stroke-width="7"`)
      + mien(hopTron(-150, -392, 150, 0, 62), '#e6f4f6', `stroke="#86a9b4" stroke-width="9"`) + hop(-112, -410, 112, -380, 8, '#e6f4f6')
    for (let h = 0, y = -30; y > -300; y -= 37, h++) for (let i = 0; i < 7; i++) { const X = -114 + i * 38 + (h % 2 ? 8 : -4), Y = y + 6 * S(i * 2.3 + h); o += cham(f(X), f(Y), 21, KEO_MAU[(i * 3 + h * 2) % 7], `stroke="#fffdf6" stroke-width="3"`) + cham(f(X - 7), f(Y - 7), 5, '#fffdf6') }
    o += [[-78, -404], [-40, -416], [-2, -408], [36, -418], [74, -404]].map(([a, b], i) => cham(a, b + 0, 21, KEO_MAU[(i * 2 + 1) % 7], `stroke="#fffdf6" stroke-width="3"`)).join('')
    return o + vach('M-126-60V-300', '#fffdf6', 14, 'opacity=".7"')
  }
  NHAN_VAT.lokeo42 = vat('Lọ kẹo', 300, 440, hopTron(-150, -430, 150, 0, 40), { x: 40, y: -340, to: 0 }, () => [{ lop: 'than', thu: 0, goc: [0, -220], ve: lKeo() }], { mau: { mau: '#cfe3e8' } })
  CANH.估 = {
    lon: 1, dat: 946, D: 8,
    vai: { lo: { ai: 'lokeo42', x: 252, lon: 1.2 }, muc: { ai: 'muctinh', x: 776, lon: 3.05, them: ['mieng 0 cuoi 0.6 bi 2.7 o 3.8 cuoito 5.0 o 5.6 hato 6.0 o 8'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, ngam = khoang(ta, 0.6, 2.6, 0.25)
      p.rot += 7 * S((ta - 0.6) * 4) * ngam - 3 * ngam; p.q += 0.03 * ngam
      if (ta > 0.6 && ta < 3.7) anTay(p, 'T')
      if (ngam > 0.1) { p.gx = -1; p.gy = -0.3 }
      else if (ta < 3.7) { p.gx = 0.2; p.gy = -1 }
      else if (ta < 5.1) { p.mat = 'vui'; p.q += 0.06 * rung(ta, 3.95, 18, 7) }
      else { const u = muot((ta - 5.45) / 0.3); p.gx = tron(-1, 1, u); p.gy = tron(0.8, -0.7, u); p.rot += 8 * u; if (ta > 5.45) p.mat = 'tron' }
      if (ta > 3.7 && ta < 5.2) anTay(p, 'T')
      const g = the.lo; g.q += 0.02 * S(ta * 5) * ngam + 0.04 * rung(ta, 5.0, 18, 6)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), Ml = x.vai.lo.m, Mm = x.vai.muc.m, T = tua(x), sau2 = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, nen('#f6e3c4') + hop(-20, 946, 1044, 1044, 0, '#c98f55') + net('M-20 946H1044', '#8a5a34', 12)))
        let o = ''
        // Mắt của lọ, nằm trên khoảng cổ lọ.
        const lm = matrix(Ml.maTran(the.lo)), nhin = ta < 2.8 ? { gx: 1, gy: 0 } : ta < 4.9 ? { gx: 0.8, gy: -0.5 } : ta < 5.7 ? { gx: -0.4, gy: 1 } : { gx: 1, gy: 0 }
        o += `<g transform="${lm}">${mien(hopTron(-82, -374, 82, -312, 30), '#e6f4f6', 'opacity=".92"')}${mat2(0, -343, 36, 24, { ...nhin, kieu: ta > 3.9 && ta < 4.9 ? 'vui' : chop(ta, 0.7) })}</g>`
        // Nháy một mắt: che mắt bên phải.
        const ngam = khoang(ta, 0.85, 2.6, 0.08)
        if (ngam > 0.5) { const [ex, ey] = Mm.raSan(p, [12.5 + p.gx * 6.8, -52 + p.gy * 6.4]), r = 10.5 * Mm.s; o += cham(f(ex), f(ey), f(r), 'var(--muc)') + vach(`M${f(ex - r * 0.7)} ${f(ey + r * 0.15)}Q${f(ex)} ${f(ey - r * 0.6)} ${f(ex + r * 0.7)} ${f(ey + r * 0.15)}`, '#fffdf6', f(r * 0.28)) }
        ve(mo(h, o))
        // Chót tua dựng lên để ngắm, đường ngắm từ mắt qua chót tới lọ.
        const gio = muot((ta - 0.65) / 0.3) * (1 - muot((ta - 2.65) / 0.3)), lac = 16 * S((ta - 0.6) * 4)
        const tip = [566 + lac, 610]
        T.g.style.display = 'none'
        let q = ''
        if (gio > 0.02) {
          const A = Mm.raSan(p, [-20, -28]), c = [tron(A[0], tip[0], gio), tron(A[1], tip[1], gio)], B = [c[0] + 14 * gio, tron(A[1], 900, gio)], w = rongTay(15, 10, 3)
          q += `<path d="${khucTua(A, B, c, w, 0.2, 1)}" fill="var(--giay)" stroke="var(--giay)" stroke-width="7"/><path d="${khucTua(A, B, c, w)}" fill="var(--muc)"/>`
          if (ta > 1.05 && ta < 2.65) { const [ex, ey] = Mm.raSan(p, [-12.5 + p.gx * 6.8, -52 + p.gy * 6.4]), ux = tip[0] - ex, uy = tip[1] - ey; q += `<path d="M${f(ex - 22)} ${f(ey + (-22 * uy) / ux)}L${f(tip[0] + ux * 0.02)} ${f(tip[1])}M${f(tip[0])} ${f(tip[1])}L${f(ex + ux * 1.95)} ${f(ey + uy * 1.95)}" fill="none" stroke="${M.son}" stroke-width="12" stroke-linecap="round" stroke-dasharray="4 30" stroke-dashoffset="${f(-ta * 90)}"/>` }
        }
        // Bong bóng nghĩ.
        const bb = nay((ta - 2.8) / 0.3) * (1 - muot((ta - 3.75) / 0.2))
        if (bb > 0.01) { const so_ = Math.floor((ta - 2.8) / 0.34) % 2 ? '120?' : '80?'; q += cham(718, 556, 17, '#fffdf6') + cham(690, 510, 28, '#fffdf6') + G(636, 344, 0, bb, mien('M-190 0C-200-96-106-138-40-112C16-166 134-132 140-76C206-60 214 56 140 78C112 146 0 142-46 108C-124 140-204 90-190 0Z', '#fffdf6', `stroke="${M.muc}" stroke-width="10"`) + so(-12, 0, so_, 136, M.muc)) }
        // Bảng ≈ 100.
        const bang = nay((ta - 3.8) / 0.35) * (1 - muot((ta - 7.75) / 0.2))
        if (bang > 0.01) {
          const X = 668, Y = 392, A = Mm.raSan(p, [-20, -30]), w = rongTay(15, 10, 5), c = [X - 130, Y + 108], B = [A[0] - 130, A[1] - 40]
          q += mo(kep(bang), `<path d="${khucTua(A, B, c, w, 0.2, 1)}" fill="var(--giay)" stroke="var(--giay)" stroke-width="7"/><path d="${khucTua(A, B, c, w)}" fill="var(--muc)"/>`)
          const nhay = ta < 4.9 && (ta - 4.0) % 0.3 < 0.18
          q += G(X, Y, -3 + 2 * S(ta * 3), bang, mien(hopTron(-192, -100, 192, 100, 30), '#fffdf6', `stroke="#c8993f" stroke-width="16"`) + so(-110, -2, '≈', 156, nhay ? '#ff3b28' : M.muc) + so(58, 4, '100', 134, M.muc))
        }
        // Một viên kẹo rơi.
        const r = kep((ta - 5.0) / 0.75)
        if (ta > 5.0) { const X = 268 + 250 * r, Y = r < 1 ? 418 + 500 * r * r - 90 * S(Math.min(1, r * 2.2) * PI) : 918 - 40 * Math.abs(S((ta - 5.75) * 9)) * Math.exp(-(ta - 5.75) * 4); q += cham(f(X + 40 * muot((ta - 5.75) / 0.8)), f(Y), 34, '#e0533f', `stroke="#fffdf6" stroke-width="6"`) + cham(f(X + 40 * muot((ta - 5.75) / 0.8) - 11), f(Y - 11), 8, '#fffdf6') + toe(518, 946, (ta - 5.75) / 0.35, { n: 7, r: 36, d: 40, w: 9, mau: '#c8993f', g0: 190, g1: 350 }) }
        sau2(mo(h, q))
      }
    },
  }

  /* ================= 博: kệ sách mọc rộng mãi sau lưng ông tiến sĩ ================= */
  const muTS = (lac = 0) => hop(-30, -16, 30, 14, 8, '#34446b', `stroke="${GIAY}" stroke-width="6"`) + mien('M0-52L68-24L0 2L-68-24Z', '#42558a', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`) + net(`M0-25Q40-24 ${f(52 + lac)} 16`, '#f2b632', 6) + cham(f(52 + lac), 22, 10, '#f2b632') + cham(0, -26, 7, '#f2b632')
  const S_MAU = ['#c93a2e', '#2f5784', '#3b8279', '#dda033', '#8a4a7c', '#5b8a4c', '#d0703a', '#5a8fb8']
  /** Một khoang kệ rộng 160, sáu tầng cao 190, đáy tầng dưới ở y = 0. */
  const sCot = (k) => {
    let o = hop(-80, -1330, 80, 190, 0, '#8a5a34'), n = (k + 40) * 7
    for (let t = -1; t < 7; t++) {
      const y = -t * 190
      o += hop(-74, y - 172, 74, y, 0, '#a9774c')
      for (let X = -70; X < 62;) { n = (n * 31 + 17) % 101; const w = 18 + (n % 4) * 5, H = 112 + (n % 6) * 9, W = Math.min(w, 70 - X); if (W < 12) break; o += `<rect x="${X}" y="${y - H}" width="${W - 3}" height="${H}" rx="3" fill="${S_MAU[n % 8]}"/><rect x="${X + 3}" y="${y - H + 16}" width="${W - 9}" height="7" fill="#f8edd6"/>`; X += W }
      o += hop(-80, y, 80, y + 18, 0, '#b9824c')
    }
    return o
  }
  const sachBay = (mau) => mien('M-52-30Q-26-42 0-28Q26-42 52-30V30Q26 18 0 32Q-26 18-52 30Z', mau, `stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"`) + net('M0-26V28', '#fffdf6', 5) + net('M-38-12h24M-38 4h24M14-12h24M14 4h24', '#fffdf6', 5)
  CANH.博 = {
    lon: 1, dat: 940, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 512, lon: 3.7, them: ['aomau tia', 'mieng 0 cuoi 1.2 o 2.4 cuoi 3.0 cuoito 5.4 cuoi 6.6 cuoito 8.2'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, lui = muot((ta - 1.8) / 3.2)
      p.hien = 1 - 0.15 * lui
      anTay(p, 'T'); anTay(p, 'P')
      if (ta > 0.6 && ta < 2.2) { p.gy = 1; p.mat = ta > 1.3 ? 'vui' : null }
      else if (ta < 4.0) { p.gx = -S((ta - 2.2) * 2.6); p.gy = -0.3 }
      else if (ta < 5.4) p.mat = 'vui'
      else { p.gy = 0.9 * khoang(ta, 5.4, 7.0, 0.25); if (ta > 7.1) p.mat = 'vui' }
      p.q += 0.06 * rung(ta, 1.35, 18, 7) - 0.03 * khoang(ta, 4.2, 5.2, 0.3)
    },
    dung(x) {
      const nenL = lop(x, x.sau), ke = el(x.sau, 'g'), cot = [], M1 = x.vai.muc.m
      for (let k = -5; k <= 5; k++) { const g = el(ke, 'g'); g.innerHTML = sCot(k); cot.push([k, g]) }
      const truocKe = lop(x, x.sau), truocKe2 = lop(x, x.sau), ve = lop(x), T = [tua(x), tua(x)], tren = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, lui = muot((ta - 1.8) / 3.2), k = tron(1.2, 0.72, lui)
        nenL(mo(h, nen('#e9d3ac')))
        ke.style.display = h > 0.01 && ta > 1.7 ? '' : 'none'; ke.style.opacity = r2(h)
        ke.setAttribute('transform', `translate(512 860) scale(${r2(k)})`)
        // Kệ mọc từ giữa ra hai bên, nửa bề rộng tính theo sân.
        const rong = moc(ta, [[1.75, 0], [2.3, 240], [3.4, 450], [5.0, 600], [8.2, 740]]) / k
        for (const [i, g] of cot) { const X = i * 160, u = kep((rong - Math.abs(X) + 130) / 130); g.style.display = u > 0 ? '' : 'none'; if (u > 0) g.setAttribute('transform', `translate(${X} 0) scale(1 ${r2(nay(u))})`) }
        truocKe(mo(h, hop(-20, 932, 1044, 1044, 0, '#c98f55') + net('M-20 932H1044', '#8a5a34', 12)))
        // Quyển sách trên tay, ánh vàng hắt lên mặt.
        const vao = nay((ta - 0.35) / 0.3), mo1 = muot((ta - 0.65) / 0.65), [cx, cy] = M1.raSan(p, [0, -9])
        let o = ''
        const [fx, fy] = M1.raSan(p, [0, -52])
        // Quầng sáng sau đầu để thân đen nổi trên kệ, ánh vàng hắt lên mặt.
        o += mo(muot((ta - 1.7) / 0.5), `<ellipse cx="${f(fx)}" cy="${f(fy)}" rx="262" ry="250" fill="#fff0b8" opacity=".72"/>`)
        if (mo1 > 0.05) for (let i = -3; i <= 3; i++) o += mo(mo1 * (0.6 + 0.3 * S(ta * 7 + i)), net(`M${f(cx + i * 40)} ${f(cy - 50)}L${f(cx + i * 66)} ${f(cy - 86)}`, '#ffc928', 13))
        let s = ''
        if (vao > 0.01) {
          if (mo1 < 0.12) s += G(cx, cy, 0, vao * 0.8, hop(-86, -88, 86, 80, 16, M.son, `stroke="#fffdf6" stroke-width="9"`) + hop(-52, -54, 52, -22, 8, '#f8edd6') + ngoiSao(0, 24, 34, '#f2b632'))
          else {
            const w = 148 * mo1, lat = ta > 5.4 ? ((ta - 5.4) % 0.62) / 0.62 : -1
            const trang = (s_) => mien(`M0-50Q${f(s_ * w * 0.5)}-84 ${f(s_ * w)}-58V66Q${f(s_ * w * 0.5)} 44 0 76Z`, '#fffdf6', `stroke="#c8993f" stroke-width="6" stroke-linejoin="round"`) + net([0, 1, 2, 3].map((i) => `M${f(s_ * w * 0.2)} ${-30 + i * 24}H${f(s_ * w * 0.8)}`).join(''), '#b7a57a', 7)
            s += G(cx, cy, 0, 0.78, mien(`M0-40Q${f(-w * 0.5)}-76 ${f(-w - 18)}-48V84Q${f(-w * 0.5)} 64 0 96Q${f(w * 0.5)} 64 ${f(w + 18)} 84V-48Q${f(w * 0.5)}-76 0-40Z`, M.son, `stroke="#fffdf6" stroke-width="7"`) + trang(-1) + trang(1))
            if (lat >= 0) { const q = C(lat * PI) * w; s += G(cx, cy, 0, 0.78, mien(`M0-50Q${f(q * 0.5)}-${f(84 + 40 * S(lat * PI))} ${f(q)}-${f(58 + 30 * S(lat * PI))}V${f(66 - 30 * S(lat * PI))}Q${f(q * 0.5)} 44 0 76Z`, '#fff6dc', `stroke="#c8993f" stroke-width="6" stroke-linejoin="round"`)) }
          }
        }
        truocKe2(mo(h, o))
        ve(mo(h, s))
        const bm = 72 + 60 * mo1
        T.forEach((t, i) => t(M1, p, i ? 'P' : 'T', [cx + (i ? 1 : -1) * bm, cy + 44], muot((ta - 0.2) / 0.3), -20, -24))
        const [mx, my] = M1.raSan(p, [0, -101])
        let m = G(mx, my + 3, 0, (M1.s * p.hien) / 2.44, muTS(6 * S(ta * 3)))
        // Vài quyển bay vòng quanh.
        ;[['#2f5784', 0], ['#3b8279', 1], ['#dda033', 2], ['#8a4a7c', 3]].forEach(([mau, i]) => {
          const v = nay((ta - 5.5 - i * 0.18) / 0.35); if (v <= 0.01) return
          const a = (ta - 5.5) * 1.6 + (i * PI) / 2
          m += G(512 + 390 * C(a), 300 + 160 * S(a), 14 * S(ta * 6 + i), v * 1.15, sachBay(mau))
        })
        tren(mo(h, m))
      }
    },
  }

  /* ================= 扩: chống bốn tua, đẩy tường ra cho rộng ================= */
  const R_Y = 528, rCanh = (t) => moc(t, [[0, 400], [2.0, 400], [2.4, 388], [3.6, 884], [8, 870]])
  const rDat = (t) => R_Y + rCanh(t) / 2 - 30
  const R_DO = [
    { k: 'tu', ten: 'Tủ', w: 100, h: 158, mau: '#8a5a34', ve: () => hop(-50, -158, 50, -10, 12, '#a8703c', VN) + net('M0-146V-22', '#7d4f28', 6) + cham(-12, -64, 7, '#f2b632') + cham(12, -64, 7, '#f2b632') + net('M-36-10V0M36-10V0', '#7d4f28', 14), mat: -120, chat: [-108, -6], rong: [-350, -10], cao: 1.45 },
    { k: 'den', ten: 'Đèn', w: 80, h: 168, mau: '#f2b632', ve: () => net('M0-100V-8', '#6f7a82', 12) + hop(-30, -14, 30, 0, 6, '#6f7a82') + mien('M-26-168H26L42-96H-42Z', '#ffd75a', VN), mat: -130, chat: [-62, -4], rong: [-222, -8], cao: 1.55 },
    { k: 'ghe', ten: 'Ghế bành', w: 140, h: 110, mau: '#3b8279', ve: () => hop(-58, -110, 58, -30, 30, '#3b8279', VN) + hop(-70, -66, -40, -12, 14, '#4f9a90', VN) + hop(40, -66, 70, -12, 14, '#4f9a90', VN) + hop(-48, -44, 48, -12, 10, '#4f9a90', VN) + net('M-52-12V0M52-12V0', '#7d4f28', 12), mat: -80, chat: [100, -4], rong: [270, -8], cao: 1.5 },
    { k: 'cay', ten: 'Chậu cây', w: 90, h: 140, mau: '#d0703a', ve: () => mien('M0-60C-60-70-50-130-10-100C-20-160 40-160 22-100C56-134 66-70 8-60Z', '#5b8a4c', VN) + mien('M-36-62H36L26 0H-26Z', '#d0703a', VN), mat: -32, chat: [68, -40], rong: [356, -14], cao: 1.5 }]
  R_DO.forEach((q) => { NHAN_VAT[`do42_${q.k}`] = vat(q.ten, q.w, q.h, hopTron(-q.w / 2 + 8, -q.h + 8, q.w / 2 - 8, 0, 20), { x: 13, y: q.mat, to: 0 }, () => [{ lop: 'than', thu: 0, goc: [0, -q.h / 2], ve: q.ve(), song: (g, t) => { const e = g.lastChild?.tagName === 'g' ? g.lastChild : el(g, 'g'), chat = t < 2.5; sua1(e, mat2(0, q.mat, 14, chat ? 11 : 12.5, { gx: t > 2.5 && t < 4 ? 0 : q.chat[0] < 0 ? 0.8 : -0.8, kieu: (chat && t > 0.6) ? 'nham' : t > 4.2 ? 'vui' : chop(t, q.mat * 0.01) })) } }], { mau: { mau: q.mau } }) })
  CANH.扩 = {
    lon: 1, dat: 698, D: 8,
    vai: Object.assign(Object.fromEntries(R_DO.map((q, i) => [q.k, { ai: `do42_${q.k}`, x: 512 + q.chat[0], y: 698 + q.chat[1], lon: 1 }])), { muc: { ai: 'muctinh', x: 512, lon: 1.95, them: ['mieng 0 bi 2.4 ha 3.8 cuoi 4.4 cuoito 8'] } }),
    dien: [],
    sua(the, ta, vai) {
      const u = muot((ta - 2.4) / 1.2), day = rDat(ta), gian = muot((ta - 4.1) / 0.6), chat = 1 - muot((ta - 2.4) / 0.4)
      R_DO.forEach((q, i) => {
        const p = the[q.k], m = vai[q.k].m
        toiCho(p, m, 512 + tron(q.chat[0], q.rong[0], gian), day + tron(q.chat[1], q.rong[1], gian))
        p.hien = tron(1, q.cao, gian); p.dat = 0
        p.q += 0.07 * S(ta * 13 + i * 1.7) * chat * khoang(ta, 0.45, 2.2, 0.15) + 0.1 * rung(ta, 4.7, 18, 6); p.rot += 5 * S(ta * 9 + i * 2) * chat * khoang(ta, 0.45, 2.3, 0.2)
      })
      const p = the.muc, m = vai.muc.m
      toiCho(p, m, 512 + 9 * S(ta * 7) * khoang(ta, 0.5, 1.9, 0.2), day + 6)
      p.hien = tron(1, 1.48, u); p.dat = 0
      p.q += 0.06 * S(ta * 12) * khoang(ta, 0.5, 1.8, 0.2) - 0.14 * khoang(ta, 2.0, 3.6, 0.2) + 0.14 * rung(ta, 3.65, 16, 5)
      if (ta > 1.9 && ta < 3.7) anTay(p, 'T'), anTay(p, 'P')
      if (ta < 1.9) p.mat = 'chat'
      else if (ta < 3.7) p.mat = 'chat'
      else if (ta < 5) { p.gx = S((ta - 3.7) * 5); p.mat = 'vui' }
      else p.mat = 'vui'
      const xoay = muot((ta - 5.1) / 1.3); if (xoay > 0 && xoay < 1) p.xoay = 360 * xoay
      if (ta > 6.5) { p.rot += 7 * S((ta - 6.5) * 6) * khoang(ta, 6.5, 8, 0.2); anTay(p, 'T'); p.tay.T = { c: [-58, -52], k: 0.6, dai: 52, nghi: false }; p.tay.P = { c: [58, -52], k: 0.6, dai: 52, nghi: false } }
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, T = [0, 1, 2, 3].map(() => tua(x, x.sau)), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), s = rCanh(ta), x0 = 512 - s / 2, y0 = R_Y - s / 2, x1 = 512 + s / 2, y1 = R_Y + s / 2, to = muot((ta - 2.4) / 1.2)
        let o = nen('#4d5568')
        o += hop(x0 - 34, y0 - 34, x1 + 34, y1 + 34, 16, '#a8703c', VN) + hop(x0, y0, x1, y1, 4, '#f8e3b8') + hop(x0, y1 - 46, x1, y1, 0, '#c98f55') + net(`M${f(x0)} ${f(y1 - 46)}H${f(x1)}`, '#8a5a34', 8)
        // Phòng rộng ra thì lộ thêm cửa sổ, đèn trần, tranh.
        if (to > 0.3) { const v = nay((to - 0.3) / 0.7); o += G(260, 300, 0, v, hop(-100, -100, 100, 100, 10, '#bfe3f2', `stroke="#fffdf6" stroke-width="16"`) + net('M0-96V96M-96 0H96', '#fffdf6', 10) + cham(48, -46, 24, '#f8d24a')) + G(752, 290, 0, v, hop(-92, -70, 92, 70, 6, '#fffdf6', `stroke="#c8993f" stroke-width="14"`) + mien('M-78 56L-20-24L14 26L34 0L78 56Z', '#5b8a4c') + cham(44, -32, 18, '#e0533f')) + G(512, y0, 0, v, net('M0 0V70', M.muc, 7) + mien('M-58 116C-52 58 52 58 58 116Z', '#e0533f', VN) + cham(0, 122, 16, '#ffd75a')) }
        // Khung cũ còn lại bằng nét đứt.
        if (ta > 2.5) o += `<path d="${hopTron(312, 328, 712, 728, 4)}" fill="none" stroke="#a8895f" stroke-width="7" stroke-dasharray="18 18" opacity="${r2(kep((ta - 2.5) / 0.3))}"/>`
        if (ta > 0.2) { const day = rDat(ta), gian = muot((ta - 4.1) / 0.6); for (const [X, r] of [[512, 90], ...R_DO.map((q) => [512 + tron(q.chat[0], q.rong[0], gian), q.w * 0.45 * tron(1, q.cao, gian)])]) o += `<ellipse cx="${f(X)}" cy="${f(day + 2)}" rx="${f(r)}" ry="11" fill="#5a3a1c" opacity=".3"/>` }
        sau(mo(h, o))
        // Bốn tua chống bốn bức tường.
        const p = the.muc, z = muot((ta - 1.95) / 0.35) * (1 - muot((ta - 3.75) / 0.3))
        const dich = [['T', [x0 + 6, Mm.y + p.dy * Mm.s - 110]], ['P', [x1 - 6, Mm.y + p.dy * Mm.s - 110]], ['T', [x0 + s * 0.24, y0 + 6]], ['P', [x1 - s * 0.24, y0 + 6]]]
        dich.forEach(([b, d], i) => T[i](Mm, p, b, d, z, i > 1 ? 30 : -16, i > 1 ? -40 : -30))
        let a = ''
        const hienA = khoang(ta, 2.35, 3.95, 0.15)
        if (hienA > 0) {
          const nhun = 14 * S(ta * 14)
          for (const [X, Y, g] of [[x0, R_Y, 180], [x1, R_Y, 0], [512, y0, -90], [512, y1, 90]]) a += G(X, Y, g, hienA, `<g transform="translate(${f(-34 + nhun)} 0)">${mien('M-52-22H6V-48L66 0L6 48V22H-52Z', M.son, `stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"`)}</g>`)
        }
        a += toe(x0 + 10, y1 - 10, (ta - 3.62) / 0.4, { n: 6, r: 30, d: 50, w: 12, mau: '#c8993f', g0: 180, g1: 300 }) + toe(x1 - 10, y1 - 10, (ta - 3.62) / 0.4, { n: 6, r: 30, d: 50, w: 12, mau: '#c8993f', g0: 240, g1: 360 })
        ve(mo(h, a))
      }
    },
  }

  /* ================= 展: con công xoè đuôi ================= */
  const cLong = (mau, to) => mien('M0 0C-12-240-70-430-62-560C-54-690 54-690 62-560C70-430 12-240 0 0Z', mau, `stroke="#fffaf0" stroke-width="8" stroke-linejoin="round"`)
    + net('M0-40V-520', '#bfe8c8', 5) + `<g transform="translate(0 -572) scale(${to})">${E(0, 0, 46, 56, '#f2b632', 'stroke="#c8842a" stroke-width="5"')}${E(0, 4, 32, 39, '#23a39a')}${E(0, 10, 21, 25, '#1f3f8f')}${cham(-7, 1, 7, '#fffdf6')}</g>`
  const C_LONG = []
  for (let i = 0; i < 12; i++) { const g = -82.5 + i * 15; C_LONG.push({ g, L: 1.0 - 0.12 * (Math.abs(g) / 96), mau: '#2f9e6e', tre: 2.05 + (Math.abs(g) / 90) * 0.8, lop: 0 }) }
  for (let i = 0; i < 13; i++) { const g = -96 + i * 16; C_LONG.push({ g, L: 1.0 - 0.17 * (Math.abs(g) / 96), mau: '#35b183', tre: 2.0 + (Math.abs(g) / 96) * 0.85, lop: 1 }) }
  C_LONG.forEach((q) => { if (q.lop === 0) q.L *= 0.66 })
  C_LONG.sort((a, b) => b.lop - a.lop || Math.abs(b.g) - Math.abs(a.g))
  const lCong = () => net('M-18-14V-2M18-14V-2M-30 0H-6M6 0H30', '#e59a2c', 8)
    + mien('M-34-12C-54-24-52-62-28-76C-16-84-14-98-16-116C-30-126-30-150-8-158C16-166 32-146 24-126C20-116 12-112 16-98C18-86 24-78 34-72C56-56 50-20 30-10C12-2-18-2-34-12Z', '#1f6fb2', `stroke="#fffaf0" stroke-width="4"`)
    + mien('M-30-56C-50-44-44-22-20-20C-26-30-28-44-30-56ZM32-56C52-44 46-22 22-20C28-30 30-44 32-56Z', '#2f8fd0') + net('M-10-44q10 9 20 0M-16-28q9 8 18 0M0-28q9 8 18 0', '#7cc4ea', 3)
    + net('M0-158V-182M-6-156L-18-176M6-156L18-176', '#1f6fb2', 3.5) + cham(0, -185, 6, '#23a39a') + cham(-20, -179, 6, '#23a39a') + cham(20, -179, 6, '#23a39a')
    + mien('M-11-132H11L0-113Z', '#f2b632', `stroke="#c8842a" stroke-width="2" stroke-linejoin="round"`)
  NHAN_VAT.cong42 = vat('Con công', 100, 180, hopTron(-44, -150, 44, -8, 40), { x: 10, y: -142, to: 0 }, () => [{ lop: 'than', thu: 0, goc: [0, -90], ve: lCong(),
    song: (g, t) => { const q = g.lastChild?.tagName === 'g' ? g.lastChild : el(g, 'g'); const liec = t > 0.55 && t < 1.7; sua1(q, mat2(0, -143, 9.5, 8.4, { gx: liec ? -1 : 0, gy: liec ? 0.7 : 0, kieu: t > 1.75 && t < 2.3 ? 'nham' : t > 3.3 && t < 7.6 ? 'vui' : chop(t) })) } }], { mau: { mau: '#1f6fb2' } })
  CANH.展 = {
    lon: 1, dat: 960, D: 8,
    vai: { cong: { ai: 'cong42', x: 530, lon: 2.3 }, muc: { ai: 'muctinh', x: 132, y: 996, lon: 1.75, them: ['mieng 0 cuoi 0.7 hau 1.6 cuoi 2.3 o 3.4 ha 5.4 ha 8'] } },
    dien: [],
    sua(the, ta) {
      const p = the.cong
      p.q += 0.02 * S(ta * 3); p.dx += 3 * S(ta * 48) * khoang(ta, 1.75, 2.15, 0.08)
      p.q += -0.07 * khoang(ta, 2.0, 3.0, 0.25) + 0.05 * rung(ta, 3.1, 18, 6); if (ta > 0.55 && ta < 1.7) p.rot += -5 * khoang(ta, 0.55, 1.7, 0.2)
      const q = the.muc
      if (ta < 0.8) q.mat = null
      else if (ta < 1.9) { q.nham = 1; q.rot += -8 * khoang(ta, 0.8, 1.8, 0.25); q.q -= 0.06 * khoang(ta, 0.8, 1.8, 0.25) }
      else if (ta < 5.4) { q.gx = 0.9; q.gy = -0.9; q.mat = ta < 2.6 ? 'tron' : null; q.dy -= 26 * xung(ta, 2.1, 2.55) }
      else { q.mat = 'sao'; q.dy -= 12 * Math.abs(S((ta - 5.4) * 6)) * khoang(ta, 5.4, 8, 0.2) }
    },
    dung(x) {
      const nenL = lop(x, x.sau), duoi = lop(x, x.sau), quat = el(x.sau, 'g')
      const long = C_LONG.map((q) => { const g = el(quat, 'g'); g.innerHTML = cLong(q.mau, q.lop ? 1 : 1.1); const sang = el(g, 'g'); sang.innerHTML = `<g transform="translate(0 -572)">${E(0, 0, 52, 62, 'none', 'stroke="#fff4a8" stroke-width="14"')}${E(0, 4, 32, 39, '#ffe36a', 'opacity=".85"')}</g>`; return { q, g, sang } })
      const ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        nenL(mo(h, nen('#f6e9c8') + hop(-20, 952, 1044, 1044, 0, '#a9c97e') + net('M-20 952H1044', '#7fae58', 10)))
        // Đuôi cụp thon phía sau, xoè ra thì biến vào quạt.
        const cup = 1 - muot((ta - 2.0) / 0.5)
        duoi(mo(h * cup, [[99, 0.5], [119, 0.46], [109, 0.6]].map(([g, k]) => G(542, 790, g + 4 * S(ta * 2.2), k, `<g transform="scale(.55 1)">${cLong('#2f9e6e', 1)}</g>`)).join('')))
        quat.style.display = h > 0.01 ? '' : 'none'; quat.style.opacity = r2(h)
        const chop_ = ta > 3.4 && ta < 5.2
        long.forEach(({ q, g, sang }, i) => {
          const u = muot((ta - q.tre) / 0.42), k = q.L * u * (1 + 0.05 * rung(ta, q.tre + 0.42, 16, 6))
          g.style.display = u > 0.02 ? '' : 'none'
          const rung_ = 1.4 * S(ta * 17 + i * 1.3) * khoang(ta, 3.4, 5.1, 0.25) + 0.5 * S(ta * 2 + i)
          if (u > 0.02) g.setAttribute('transform', `translate(512 736) rotate(${f(q.g * (0.55 + 0.45 * u) + rung_)}) scale(${r2(k * (0.5 + 0.5 * u))} ${r2(k)})`)
          const j = Math.round((q.g + 96) / 16), a = chop_ && q.lop && Math.floor((ta - 3.4) / 0.13) % 13 === j ? 1 : chop_ && !q.lop && Math.floor((ta - 3.4) / 0.13 + 6) % 13 === j ? 1 : 0
          sang.style.display = a ? '' : 'none'
        })
        let o = ''
        for (let i = 0; i < 12; i++) { const u = (ta - 3.35 - i * 0.14) / 0.5; if (u > 0 && u < 1) o += ngoiSao(80 + ((i * 331) % 880), 60 + ((i * 173) % 520), 48 * S(u * PI), '#f2a81a') }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 整: ba miếng cắt, đối lại một cái bánh còn nguyên ================= */
  const Z3 = [['a', 96, 'cam'], ['b', 246, 'ngoc'], ['c', 396, 'tia']]
  const banhVe = () => cham(0, -170, 168, '#c9803c', `stroke="#fffaf0" stroke-width="7"`) + cham(0, -170, 142, '#fff2d8')
    + Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * PI + 0.3, X = 106 * C(a), Y = -170 + 106 * S(a); return cham(f(X), f(Y), 23, '#e0533f', `stroke="#a8322a" stroke-width="4"`) + cham(f(X - 7), f(Y - 8), 5, '#fffdf6') }).join('')
    + net(Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * PI; return `M${f(155 * C(a))} ${f(-170 + 155 * S(a))}l${f(6 * C(a + 1.6))} ${f(6 * S(a + 1.6))}` }).join(''), '#f2b060', 9)
  NHAN_VAT.banh42 = vat('Bánh tròn', 336, 338, 'M-168-170C-168-263-93-338 0-338C93-338 168-263 168-170C168-77 93-2 0-2C-93-2-168-77-168-170Z', { x: 40, y: -190, to: 0 }, () => [{ lop: 'than', thu: 0, goc: [0, -170], ve: banhVe(),
    song: (g, t) => {
      const q = g.lastChild?.tagName === 'g' ? g.lastChild : el(g, 'g'), so_ = t > 5.15
      sua1(q, mat2(0, -188, 38, so_ ? 30 : 25, { gx: so_ ? 1 : t > 3.8 && t < 5 ? -0.9 : 0, gy: so_ ? 0.1 : 0, kieu: t > 2.5 && t < 3.6 ? 'vui' : chop(t, 0.4) })
        + (so_ ? mien('M-24-126Q0-160 24-126Q12-112 0-124Q-12-112-24-126Z', '#8a2f24') + giot(62, -232, 1.3) : vach('M-28-138Q0-112 28-138', '#8a4a1c', 10)))
    } }], { mau: { mau: '#fff2d8' } })
  const mieng6 = () => mien('M0-70L66 36Q0 62-66 36Z', '#fff2d8', `stroke="#fffaf0" stroke-width="7" stroke-linejoin="round"`) + mien('M66 36Q0 62-66 36V56Q0 84 66 56Z', '#c9803c', `stroke="#c9803c" stroke-width="6" stroke-linejoin="round"`) + cham(0, 8, 23, '#e0533f', `stroke="#a8322a" stroke-width="4"`) + cham(-7, 0, 5, '#fffdf6')
  CANH.整 = {
    lon: 1, dat: 776, D: 8,
    vai: Object.assign(Object.fromEntries(Z3.map(([k, X, c]) => [k, { ai: 'muctinh', x: X, lon: 2.0, them: [`aomau ${c}`, 'mieng 0 cuoi 0.6 cuoito 2.4 o 4.6 mep 8'] }])), { banh: { ai: 'banh42', x: 660, y: 784, lon: 1 }, muc: { ai: 'muctinh', x: 906, y: 780, lon: 2.3, them: ['mieng 0 cuoi 2.4 cuoito 5.0 o 8'] } }),
    dien: [],
    sua(the, ta, vai) {
      Z3.forEach(([k], i) => {
        const p = the[k], khoe = khoang(ta, 0.55 + i * 0.12, 2.3, 0.2)
        p.dy -= 20 * Math.abs(S((ta - 0.55 - i * 0.2) * 6)) * khoe; anTay(p, 'P'); anTay(p, 'T')
        if (khoe > 0.3) p.mat = 'vui'
        if (ta > 2.4 && ta < 3.8) { p.gx = 1; p.gy = -0.5; p.rot += 5 * muot((ta - 2.4) / 0.3) }
        else if (ta >= 3.8) { const u = (ta - 3.9 - i * 0.05); if (u < 0.55) { p.gx = 0; p.gy = 1 } else { p.gx = 1; p.gy = -0.1; p.rot += 6 } if (ta > 4.7) p.mat = 'tron' }
      })
      const b = the.banh, len_ = muot((ta - 2.4) / 0.45) * (1 - muot((ta - 4.9) / 0.35))
      b.dy -= 150 * len_; b.q += 0.05 * rung(ta, 2.85, 18, 6); b.dx += 6 * S(ta * 50) * khoang(ta, 5.3, 7.9, 0.15)
      const p = the.muc; anTay(p, 'T')
      if (ta < 2.4) p.mat = 'vui'
      else if (ta < 5) { p.gx = -0.9; p.gy = -0.3 * len_; p.q -= 0.05 * len_; if (ta > 3) p.mat = 'vui' }
      else { p.gx = -1; p.gy = 0; p.rot += -9 * muot((ta - 5.05) / 0.35); p.q += -0.06 * muot((ta - 5.05) / 0.35) + 0.02 * S(ta * 12) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ban = lop(x), ve = lop(x), Mm = x.vai.muc.m, T = tua(x), MA = Z3.map(([k]) => x.vai[k].m), TA = MA.map(() => tua(x)), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        let co = net('M-20 96Q256 190 512 120T1044 100', '#8a7a66', 6)
        for (let i = 0; i < 13; i++) { const X = 30 + i * 80, u = X / 1024, Y = 100 + 52 * S(u * PI * 2) * (u < 0.5 ? 1 : 0.5) + 14; co += mien(`M${X - 26} ${f(Y)}L${X + 28} ${f(Y + 4)}L${X} ${f(Y + 66)}Z`, ['#e0533f', '#f2b632', '#4f9a6a', '#4f87c4', '#d4607f'][i % 5]) }
        sau(mo(h, nen('#fbe7c6') + co))
        ban(mo(h, hop(70, 850, 112, 1010, 6, '#7d4f28') + hop(912, 850, 954, 1010, 6, '#7d4f28') + hop(-20, 778, 1044, 832, 8, '#d9a066') + hop(-20, 830, 1044, 872, 8, '#a8703c') + net('M-20 832H1044', '#8a5a34', 8)))
        let o = ''
        Z3.forEach(([k, X], i) => { const vao = nay((ta - 0.3 - i * 0.1) / 0.35), nhac = 26 * khoang(ta, 0.55 + i * 0.12, 2.3, 0.2); o += G(X, 758 - nhac, -6 + 12 * S(ta * 8 + i) * khoang(ta, 0.6, 2.2, 0.2), vao * 1.15, mieng6()) })
        ve(mo(h, o))
        Z3.forEach(([k, X], i) => { const nhac = 26 * khoang(ta, 0.55 + i * 0.12, 2.3, 0.2); TA[i](MA[i], the[k], 'P', [X + 34, 800 - nhac], muot((ta - 0.2) / 0.3), -8, -24) })
        const b = x.vai.banh.m, p = the.banh, [bx, by] = b.raSan(p, [0, -170]), [dx, dy] = b.raSan(p, [128, -70])
        T(Mm, the.muc, 'T', [dx, dy], muot((ta - 0.2) / 0.3), -30, -24)
        // Vòng đỏ khép kín quanh viền.
        let q = ''
        const vong = muot((ta - 2.75) / 0.65)
        if (ta > 2.75 && ta < 4.9) { const nhay = ta < 3.5 || (ta - 3.5) % 0.4 < 0.26; q += mo(nhay ? 1 : 0.3, `<circle cx="${f(bx)}" cy="${f(by)}" r="190" fill="none" stroke="${M.son}" stroke-width="20" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${f(100 - 100 * vong)}" transform="rotate(-90 ${f(bx)} ${f(by)})"/>`) }
        q += toe(bx, by, (ta - 3.4) / 0.45, { n: 12, r: 200, d: 40, w: 13, mau: '#f2b632' })
        // Há miệng thật to.
        const ha = muot((ta - 5.05) / 0.3)
        if (ha > 0.02) { const m = Mm.maTran(the.muc); q += `<g transform="${matrix(m)}">${E(-4, -29, f(17 * ha), f(14 * ha), '#7a1f18', `stroke="#fffdf6" stroke-width="2.200"`)}${ha > 0.6 ? E(-4, -20.500, 9, 5, '#e8707a') + mien('M-16-39L-12-33.500L-8-41.500ZM0-41.500L4-33.500L8-39Z', '#fffdf6') : ''}</g>` }
        tren(mo(h, q))
      }
    },
  }
}
