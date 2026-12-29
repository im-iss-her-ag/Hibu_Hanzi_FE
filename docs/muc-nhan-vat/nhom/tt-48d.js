/* CHỮ TRỪU TƯỢNG · 48. Tính chất   (giao-viec-22.md)
   Mẻ 4: 杂 麻 坦 润 私 欣 同 像 准. Hàm nhỏ ở đầu chép từ tt-48c.js. */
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


  /* ---------- Hàm chép từ mẻ trước ---------- */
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
  /* ---------- Hàm riêng của mẻ 4 ---------- */
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const toiCho = (p, m, X, Y) => { p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s }
  /** Cho một nhân vật quay mình: p.lat lật trái phải, p.hep bóp ngang (nhìn nghiêng). Chỉ bọc đúng con ấy. */
  const quayDuoc = (m) => { if (m.quay) return; m.quay = 1; const g = m.maTran.bind(m); m.maTran = (q) => { const r = g(q), k = (q.lat ? -1 : 1) * (q.hep ?? 1); if (k !== 1) { r[0] *= k; r[1] *= k } return r } }
  const bong = (X, Y, r, mau = '#000', a = 0.2) => (r < 2 ? '' : `<ellipse cx="${f(X)}" cy="${f(Y + 2)}" rx="${f(r)}" ry="${f(r * 0.16)}" fill="${mau}" opacity="${a}"/>`)
  /** Chỗ con mắt trên sân; s = -1 bên trái màn hình, 1 bên phải. */
  const choMat = (m, p, s) => m.raSan(p, [s * m.d.mat.x + p.gx * 6.8, m.d.mat.y + p.gy * 6.4])
  /** Che một mắt bằng mí nhắm. */
  const nhayMat = (m, p, s) => { const [x, y] = choMat(m, p, s), r = 10.5 * m.s; return cham(f(x), f(y), f(r), 'var(--muc)') + vach(`M${f(x - r * 0.7)} ${f(y + r * 0.15)}Q${f(x)} ${f(y - r * 0.6)} ${f(x + r * 0.7)} ${f(y + r * 0.15)}`, '#fffdf6', f(r * 0.28)) }
  const tim = (x, y, k, mau = '#e2486a') => (k <= 0.02 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0 34C-52 0-44-40-22-40C-8-40 0-28 0-20C0-28 8-40 22-40C44-40 52 0 0 34Z" fill="${mau}" stroke="#fffdf6" stroke-width="7"/>`)
  const tichXanh = (x, y, k) => G(x, y, 0, k, cham(0, 0, 92, '#2fa85a', `stroke="#fffdf6" stroke-width="12"`) + net('M-46 4L-14 36L48-30', '#fffdf6', 28))
  const bongNghi = (x, y, w, h, k, ruot, [dx, dy]) => (k <= 0.01 ? '' : cham(f(x + dx * 0.95), f(y + dy * 0.95), f(14 * k), '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + cham(f(x + dx * 0.72), f(y + dy * 0.72), f(23 * k), '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + G(x, y, 0, k, mien(hopTron(-w / 2, -h / 2, w / 2, h / 2, Math.min(w, h) * 0.42), '#fffdf6', `stroke="${M.muc}" stroke-width="9"`) + ruot))
  const muiTen = (d, mau = M.son, w = 26) => `<path d="${d}" fill="none" stroke="#fffdf6" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`

  /** Hai tua chắp trước ngực: mỗi tua phình về phía mình, hai chót chạm nhau ở (0, y). */
  const chapTua = (x) => {
    const g = el(x.truoc, 'g'), w = rongTay(4, 2.6, 1.6), T = [-1, 1].map((s) => ({ s, v: el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d: el(g, 'path', { fill: 'var(--muc)' }) }))
    return (m, p, z, y = -22) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return; g.style.opacity = r2(MO)
      g.setAttribute('transform', matrix(m.maTran(p)))
      for (const { s, v, d } of T) { const A = [21 * s, -32], c = [tron(34 * s, 2.6 * s, z), tron(-16, y, z)], B = [34 * s, -9]; d.setAttribute('d', khucTua(A, B, c, w)); v.setAttribute('d', khucTua(A, B, c, w, 0.22, 1)) }
    }
  }

  /* ---------- Hàm riêng của mẻ 6 ---------- */
  /** Tua vẽ tự do trong toạ độ của một nhân vật: gốc A, điểm uốn B, chót c. */
  /** Độ hiện của cảnh ở khung đang vẽ: tua vẽ đè phải mờ theo lúc mực chảy về chữ. */
  const tuTua = (x, cha = x.truoc, rong = [4.4, 3.2, 2]) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(...rong)
    const ve = (m, p, A, B, c, z = 1) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return
      g.style.opacity = r2(MO)
      const t = (q) => [tron(A[0], q[0], z), tron(A[1], q[1], z)], C_ = t(c), B_ = t(B)
      d.setAttribute('d', khucTua(A, B_, C_, w)); v.setAttribute('d', khucTua(A, B_, C_, w, 0.2, 1)); g.setAttribute('transform', matrix(m.maTran(p)))
    }
    return ve
  }
  /** Tua từ vai A (toạ độ mực), điểm uốn và chót tính trên sân. */
  const voi = (T, m, p, A, B, C_, z = 1) => T(m, p, A, m.vaoRieng(p, B), m.vaoRieng(p, C_), z)
  /** Bọc nét vẽ trong toạ độ riêng của một nhân vật. */
  const theo = (m, p, s) => `<g transform="${matrix(m.maTran(p))}">${s}</g>`
  const tron2 = (A, B, u) => [tron(A[0], B[0], u), tron(A[1], B[1], u)]

  /* ---------- Hàm riêng của phần 48 ---------- */
  const DAY = [4.9, 3.9, 0.8]
  const tay2 = (x, cha = x.truoc) => tuTua(x, cha, DAY)
  /** Gốc tua ở thân, ngang áo (y = -26): b = -1 bên trái, 1 bên phải. */
  const vaiT = (b) => [22 * b, -26]
  /** Tua tới điểm C_ trên sân, khuỷu B trên sân. */
  const den = (T, m, p, b, B, C_, z = 1) => voi(T, m, p, vaiT(b), B, C_, z)
  /** Tua buông: khuỷu cong ra, chót nằm ngoài thân. */
  const thaTua = (T, m, p, b, z = 1) => T(m, p, vaiT(b), [50 * b, -30], [42 * b, -6], z)
  /** Tua từ tư thế buông chuyển dần sang tới điểm (B, C_) trên sân, u từ 0 tới 1. */
  const chuyen = (T, m, p, b, u, B, C_) => { const B0 = m.raSan(p, [50 * b, -30]), C0 = m.raSan(p, [42 * b, -6]); den(T, m, p, b, tron2(B0, B, u), tron2(C0, C_, u)) }
  const tron1 = (a) => muot(kep(a))
  /** Sao loé thành chùm, chớp nhẹ. */
  const chumSao = (ds, t, u, mau = '#ffc933') => ds.map(([x, y, r], i) => ngoiSao(x, y, r * u * (0.75 + 0.35 * S(t * 8 + i * 2.3)), mau)).join('')
  /** Khúc chót tua vắt ngang cán đang cầm, tâm (X, Y), nghiêng g độ. */
  const cuon = (X, Y, g, m, k = 1) => { const r = 11 * m.s * k, d = 'M' + f(-r) + ' ' + f(r * 0.5) + 'Q' + f(0) + ' ' + f(-r * 0.6) + ' ' + f(r) + ' ' + f(-r * 0.05); return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)})">${net(d, GIAY, 6.4 * m.s * k + 9)}${net(d, 'var(--muc)', 6.4 * m.s * k)}</g>` }
  const may = (X, Y, k, m = '#fffdf6') => `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(k)})">${mien('M-110 30Q-150 24-136-8Q-124-34-88-26Q-74-70-24-60Q14-92 56-52Q98-66 106-26Q150-22 140 10Q134 34 100 30Z', m)}</g>`
  const VT = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'

  /* ================= 杂: ngăn kéo lộn xộn, tìm mãi không ra chìa khoá ================= */
  const MX_Z = 470
  NHAN_VAT.matngan48 = vat('Mặt ngăn kéo', 800, 124, 'M-388 -120L388 -120Q402 -120 402 -106L402 -14Q402 0 388 0L-388 0Q-402 0-402 -14L-402 -106Q-402 -120-388 -120Z', { x: 0, y: -60, to: 0 }, () => [], { mau: { mau: '#c48a4e' } })
  /** Đồ lặt vặt trong ngăn kéo, món nào cũng có mắt. */
  const MON48 = {
    tat: mien('M-26-70H22V6Q22 22 40 22H58Q78 30 70 48Q62 60 40 58H4Q-26 54-26 24Z', '#e2554a', VT) + net('M-24-50H20M-24-32H20', '#fffdf6', 9) + mat2(-2, -4, 13, 10, { gx: 0.4 }),
    keo: net('M-22 28L44-52M22 28L-44-52', '#fffdf6', 26) + net('M-22 28L44-52M22 28L-44-52', '#8fa0ad', 16) + [-1, 1].map((s) => cham(s * 30, 42, 20, 'none', 'stroke="#fffdf6" stroke-width="20"') + cham(s * 30, 42, 20, 'none', 'stroke="#2f9a8f" stroke-width="12"')).join('') + mat2(0, -4, 13, 10),
    but: hop(-78, -18, 44, 18, 12, '#3f7fc4', VT) + mien('M44-18L80 0L44 18Z', '#f2d3a0', VT) + mien('M66-7L80 0L66 7Z', M.muc) + hop(-78, -18, -54, 18, 8, '#2b5a94') + mat2(-10, -2, 14, 10, { gx: 0.6 }),
    chuoi: mien('M-70-30Q-30 34 50 8Q72 0 78-22L66-30Q52-4 16-4Q-28-4-52-42Z', '#ffd23c', VT) + net('M66-30L74-42', '#8a6a2a', 10) + mat2(-8, 2, 13, 9.5, { gy: -0.3 }),
    pin: hop(-52, -30, 46, 30, 10, '#3fa05a', VT) + hop(14, -30, 46, 30, 6, '#e8b23a') + hop(46, -14, 62, 14, 4, '#c9c4ba', VT) + mat2(-18, -2, 14, 11),
    thia: net('M-6 4L72 4', '#fffdf6', 28) + net('M-6 4L72 4', '#b9c2ca', 17) + `<ellipse cx="-34" cy="4" rx="42" ry="30" fill="#cfd8de" stroke="#fffdf6" stroke-width="7"/>` + mat2(-34, 2, 13, 10),
    day: net('M-70 20Q-40-50 0-6T50-10Q76 4 54 30Q20 44 18 6', '#fffdf6', 27) + net('M-70 20Q-40-50 0-6T50-10Q76 4 54 30Q20 44 18 6', '#f08a2e', 16) + hop(-92, 8, -66, 36, 6, '#4a453c', VT) + mat2(-24, -26, 12, 10),
    cuc: cham(0, 0, 40, '#9a78d6', 'stroke="#fffdf6" stroke-width="7"') + cham(0, 0, 27, 'none', 'stroke="#6d4fae" stroke-width="5"') + mat2(0, -4, 12, 10, { gy: 0.3 }),
  }
  /** Chỗ nằm khi ngăn mở hết: [x, y, nghiêng]. */
  const CHO48 = { but: [652, 588, -22], tat: [236, 640, -14], keo: [792, 632, 26], cuc: [482, 612, 0], chuoi: [746, 718, -12], pin: [404, 668, 18], day: [586, 702, -6], thia: [304, 716, 24] }
  /** [giây, món, bên, chỗ rơi]. */
  const NEM48 = [[1.2, 'tat', -1, [86, 950]], [2.1, 'chuoi', 1, [940, 958]], [3.0, 'thia', -1, [236, 978]], [3.9, 'keo', 1, [800, 978]]]
  const chiaKhoa = (mat) => cham(-52, 0, 34, '#ffc61f', 'stroke="#fffdf6" stroke-width="8"') + net('M-24 0H66M40 4V28M62 4V24', '#fffdf6', 32) + net('M-24 0H66M40 4V28M62 4V24', '#ffc61f', 18) + (mat ? mat2(-52, -1, 14, 10.5, mat) : cham(-52, 0, 12, '#c4901a'))
  CANH.杂 = {
    lon: 1, dat: 966, D: 8,
    vai: { muc: { ai: 'muctinh', x: MX_Z, y: 600, lon: 4.1, them: ['mieng 0 cuoi 0.5 o 1.2 ngang 1.8 meo 2.1 ngang 2.7 meo 3.0 ngang 3.6 meo 3.9 ngang 4.55 meo 5.1 rang 5.85 ngang 6.35 cuoito'] }, ngan: { ai: 'matngan48', x: 512, y: 880, lon: 1 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, n = the.ngan; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; n.dat = 0
      for (const [t0, , b] of NEM48) {
        const u = (ta - t0) / 0.9
        if (u > 0 && u < 1) { const nhin = xung(ta, t0, t0 + 0.55); p.gx = b * 0.9 * nhin; p.gy = 0.8 * xung(ta, t0, t0 + 0.3); p.rot += 7 * S((ta - t0 - 0.55) * 22) * xung(ta, t0 + 0.55, t0 + 0.9) }
      }
      const boi = tron1((ta - 4.9) / 0.25) * (1 - tron1((ta - 5.75) / 0.25))
      p.dy += 4 * boi; p.rot += 6 * boi * S(ta * 14); p.gy = Math.max(p.gy, boi)
      if (ta > 6.3) { p.gy = -1; p.gx = 0; p.mat = ta > 7.0 ? 'vui' : 'long' }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), khay = lop(x), do_ = lop(x), T = [tay2(x), tay2(x)], cam_ = lop(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, mo_ = muot((ta + 0.15) / 0.4), y = (Y) => 760 - (760 - Y) * mo_
        sau(mo(h, nen('#cfe9e3') + net('M80 150h120M820 420h110M110 380h80', '#b3d8d0', 16) + hop(92, 756, 932, 940, 16, '#8a5630', 'stroke="#fffdf6" stroke-width="7"') + gach(940, '#d8b98c', '#b08f64')))
        // Lòng ngăn kéo trượt ra.
        const tren = y(516)
        khay(mo(h, mo_ > 0.02 ? mien(goc([[172, tren, 18], [852, tren, 18], [914, 772, 14], [110, 772, 14]]), '#c48a4e', VT) + mien(goc([[196, tren + 22 * mo_, 12], [828, tren + 22 * mo_, 12], [880, 752, 10], [144, 752, 10]]), '#7a4a2a') : ''))
        // Đồ trong ngăn.
        let d = '', cam = null
        const bay = []
        for (const k in CHO48) {
          let [X, Y, g] = CHO48[k], k_ = 1
          Y = y(Y)
          const nem = NEM48.find((e) => e[1] === k)
          if (nem) {
            const [t0, , b, roi] = nem, u = (ta - t0) / 0.9, nang = tron1((ta - t0 - 0.28) / 0.28), vang = kep((ta - t0 - 0.6) / 0.4), cao = [MX_Z + b * 232, 408]
            if (ta > t0 + 0.28) { X = tron(X, cao[0], nang); Y = tron(Y, cao[1], nang) }
            if (vang > 0) { X = tron(cao[0], roi[0], vang); Y = tron(cao[1], roi[1], vang) - 200 * S(PI * vang); g += b * 340 * vang }
            if (u > 0 && u < 0.95) cam = { b, u, X, Y }
            if (ta > t0 + 0.6) { bay.push(G(X, Y, g, 1, MON48[k])); continue }
          } else if (ta > 4.9 && ta < 5.8) { const i = Object.keys(CHO48).indexOf(k); Y -= 30 * Math.abs(S(ta * 9 + i * 2)); g += 10 * S(ta * 13 + i) }
          d += G(X, Y, g, k_ * tron(0.5, 1, mo_), MON48[k])
        }
        do_(mo(h, (mo_ > 0.3 ? mo((mo_ - 0.3) / 0.4, d) : '') + bay.join('')))
        // Hai tua lục tìm.
        const boi = tron1((ta - 4.9) / 0.25) * (1 - tron1((ta - 5.75) / 0.25))
        let c = ''
        for (const [i, b] of [[0, -1], [1, 1]]) {
          const B = [MX_Z + b * (210 - 30 * boi), 540 + 20 * boi]
          if (boi > 0.01) { const d_ = [MX_Z + b * (205 + 48 * S(ta * 11 + i * 2)), 668 + 40 * C(ta * 13 + i)]; chuyen(T[i], Mm, p, b, boi, B, d_); }
          else if (cam && cam.b === b) {
            const u = cam.u * 0.9, voi_ = tron1(u / 0.28), ve_ = tron1((u - 0.6) / 0.25)
            const dich = u < 0.6 ? [cam.X - (u > 0.28 ? b * 34 : 0), cam.Y + (u > 0.28 ? 16 : 0)] : [MX_Z + b * 200, 400]
            chuyen(T[i], Mm, p, b, voi_ * (1 - ve_), [MX_Z + b * 232, tron(560, 500, tron1((u - 0.28) / 0.3))], dich)
            if (u > 0.26 && u < 0.6) c += cuon(dich[0], dich[1], b * 40, Mm)
          } else thaTua(T[i], Mm, p, b)
        }
        cam_(mo(h, c))
        let o = ''
        // Ý nghĩ: chìa khoá đâu?
        const nghi = tron1((ta - 1.0) / 0.3) * (1 - tron1((ta - 5.7) / 0.2))
        o += bongNghi(836, 190, 250, 170, nghi, G(12, 0, -18, 0.95, chiaKhoa(null)), [-222, 96])
        // Chìa khoá nằm ngay trên đầu.
        const ra = nay((ta - 5.85) / 0.45)
        if (ta > 5.85) { const [X, Y] = Mm.raSan(p, [0, -114]); o += G(X + 8, Y - 14, -10, 1.2 * ra, chiaKhoa({ gy: ta > 6.5 ? 0.9 : 0, kieu: ta > 7.0 ? 'vui' : chop(ta, 0.6) })) + chumSao([[X - 150, Y + 4, 30], [X + 150, Y - 20, 38], [X + 118, Y + 74, 22], [X - 110, Y - 74, 24]], ta, tron1((ta - 6.1) / 0.3), '#f2a81a') }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 麻: ngồi lâu tê chân, chân nhấp nháy như nhiễu ================= */
  const SAN_M = 938
  const saoNho = (X, Y, r, m) => (r < 3 ? '' : mien(`M${f(X)} ${f(Y - r)}L${f(X + r * 0.3)} ${f(Y - r * 0.3)}L${f(X + r)} ${f(Y)}L${f(X + r * 0.3)} ${f(Y + r * 0.3)}L${f(X)} ${f(Y + r)}L${f(X - r * 0.3)} ${f(Y + r * 0.3)}L${f(X - r)} ${f(Y)}L${f(X - r * 0.3)} ${f(Y - r * 0.3)}Z`, m))
  const chop48 = (X, Y, k) => (k <= 0.02 ? '' : net([-160, -130, -95, -50, -20].map((a) => `M${f(X + 64 * C(rad(a)))} ${f(Y + 46 * S(rad(a)))}L${f(X + (64 + 50 * k) * C(rad(a)))} ${f(Y + (46 + 38 * k) * S(rad(a)))}`).join(''), '#f2a81a', 13))
  CANH.麻 = {
    lon: 1, dat: SAN_M, D: 8,
    vai: { muc: { ai: 'muctinh', x: 372, lon: 4.3, them: ['mieng 0 cuoi 1.9 o 2.25 rang 5.4 hato 5.95 luon'] }, ban: { ai: 'muctinh', x: 872, lon: 2.9, rieng: 1, them: ['mieng 0 cuoi 6.0 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, b = the.ban; anTay(p, 'T'); anTay(p, 'P'); anTay(b, 'T'); anTay(b, 'P')
      const ngoi = ta < 4 ? 1 - tron1((ta - 1.9) / 0.35) : tron1((ta - 5.95) / 0.3)
      const X = moc(ta, [[2.8, 372], [3.35, 424], [3.9, 472], [4.45, 518], [5.0, 560]])
      toiCho(p, vai.muc.m, X, SAN_M)
      p.q += 0.11 * ngoi
      if (ngoi > 0.02) p.chan = (i, c) => [c[0] * (1 + 0.75 * ngoi), c[1] * (1 - 0.55 * ngoi)]
      if (ta < 1.9) { p.gx = -0.9; p.gy = 0.2 }
      if (ta > 2.2) { p.mat = 'hoang'; p.dx += 1.3 * S(ta * 58) }
      if (ta > 2.8) p.mat = 'chat'
      if (ta > 2.8 && ta < 5.0) { const u = (ta - 2.8) / 0.55, b_ = Math.floor(u) % 2 ? -1 : 1, s = S(PI * (u % 1)); p.rot += 8 * b_ * s; p.dy -= 8 * s; chanChay(p, u * 0.5, 0.8) }
      const giat = xung(ta, 5.42, 5.95)
      p.dy -= 26 * S(PI * kep((ta - 5.42) / 0.5)); p.q -= 0.08 * giat
      if (ta > 5.4 && ta < 5.95) p.mat = 'lo'
      toiCho(b, vai.ban.m, moc(ta, [[4.5, 1180], [5.15, 868]]), SAN_M); b.hien = ta > 4.5 ? 1 : 0.001
      if (ta > 4.5 && ta < 5.15) chanChay(b, ta * 2.6, 1)
      b.gx = -0.8; b.gy = 0.3; if (ta > 6.0) b.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), sach = lop(x), T = [tay2(x), tay2(x), tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.ban
        let s = nen('#e4dcf5') + gach(SAN_M, '#d6b488', '#a9855a') + net('M90 988h170M420 1010h130M760 984h180', '#b99668', 9)
        // Đồng hồ quay tít: ngồi lâu lắm rồi.
        const q = Math.min(ta, 1.9) * 330
        s += cham(800, 250, 112, '#fffdf6', `stroke="#6d5a9e" stroke-width="18"`) + net('M800 160v18M800 322v18M710 250h18M872 250h18', '#6d5a9e', 11) + G(800, 250, q, 1, net('M0 0V-80', '#e2402f', 13)) + G(800, 250, q / 12 + 70, 1, net('M0 0V-52', M.muc, 17)) + cham(800, 250, 14, M.muc)
        sau(mo(h, s))
        const ngoi = 1 - tron1((ta - 1.9) / 0.35)
        // Cuốn sách: cầm bên trái rồi đặt xuống sàn.
        const giu = Mm.raSan(p, [-52, -40]), bo_ = tron1((ta - 1.85) / 0.4), SX = tron(giu[0], 122, bo_), SY = tron(giu[1], 912, bo_)
        sach(mo(h, G(SX, SY, tron(8, -6, bo_), tron(1, 0.86, bo_), mien('M-96-64Q-50-84 0-60Q50-84 96-64V52Q50 34 0 56Q-50 34-96 52Z', '#3b8279', VT) + mien('M-82-58Q-42-72-4-52V40Q-42 24-82 38Z', '#fffdf6') + mien('M82-58Q42-72 4-52V40Q42 24 82 38Z', '#fffdf6') + net('M-66-34Q-42-40-20-30M-66-8Q-42-14-20-4M66-34Q42-40 20-30M66-8Q42-14 20-4', '#a9a398', 8))))
        if (ta < 2.3) { den(T[0], Mm, p, -1, tron2(Mm.raSan(p, [-52, -14]), Mm.raSan(p, [-50, -30]), bo_), tron2([giu[0] - 8, giu[1] + 46], Mm.raSan(p, [-42, -6]), bo_)) } else thaTua(T[0], Mm, p, -1)
        const gio = ta > 2.25 && ta < 5.4
        if (gio) den(T[1], Mm, p, 1, Mm.raSan(p, [54, -44]), Mm.raSan(p, [60 + 4 * S(ta * 9), -26 + 6 * S(ta * 11)])); else thaTua(T[1], Mm, p, 1)
        // Bạn chọc chót tua vào chân.
        const choc = tron1((ta - 5.15) / 0.25) * (1 - tron1((ta - 5.55) / 0.3)), co = b.hien > 0.5 ? 1 : 0
        const dich = [686, 898]
        if (co && choc > 0.01) chuyen(T[2], Mb, b, -1, choc, [760, 868], dich); else thaTua(T[2], Mb, b, -1, co)
        thaTua(T[3], Mb, b, 1, co)
        let o = ''
        if (b.hien > 0.5) o += theo(Mb, b, mien('M-25-33Q0-28 25-33L29-10Q0-3-29-10Z', '#f08a2e', 'stroke="#fffdf6" stroke-width="2.400" stroke-linejoin="round"'))
        // Chân nhấp nháy như nhiễu sóng.
        if (ta > 2.2) {
          const no = tron1((ta - 2.2) / 0.25), buoc = Math.floor(ta * 11)
          const DS = [[-38, -6], [-22, -16], [-6, -5], [12, -17], [28, -7], [40, -18], [-30, -25], [2, -24], [24, -26], [-14, -2], [18, -2], [-48, -16], [50, -8]]
          DS.forEach(([X, Y], i) => { const r = ((i * 7 + buoc * 5) % 9) / 8; const [a, c] = Mm.raSan(p, [X * (1 + 0.35 * tron1((ta - 5.95) / 0.3)) + (((buoc + i) % 3) - 1) * 3, Y]); o += saoNho(a, c, (8 + 20 * r) * no, i % 3 ? '#ffe14a' : '#fffdf6') })
          const [fx, fy] = Mm.raSan(p, [0, -8])
          for (const s_ of [-1, 1]) { const X = fx + s_ * 190 * (1 + 0.2 * tron1((ta - 5.95) / 0.3)), j = (buoc % 2) * 10; o += mo(no, net(`M${f(X)} ${f(fy - 66 + j)}l${s_ * 26} 14l${-s_ * 18} 20l${s_ * 28} 16M${f(X - s_ * 14)} ${f(fy + 8 - j)}l${s_ * 30} 2l${-s_ * 10} 18l${s_ * 30} 4`, '#f2a81a', 12)) }
          for (const t0 of [3.3, 3.85, 4.4, 4.95]) { const u = (ta - t0) / 0.22; if (u > 0 && u < 1) o += chop48(fx, fy + 4, 1 - u * 0.5) }
          if (ta > 5.42 && ta < 5.8) o += chumSao([[dich[0], dich[1] - 30, 56], [dich[0] + 40, dich[1] - 110, 30], [dich[0] - 20, dich[1] + 10, 34]], ta, 1, '#f2a81a')
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 坦: đồng phẳng lì, bóng lăn mãi không vấp ================= */
  const TR = 868, RB = 138
  NHAN_VAT.bongtron48 = vat('Quả bóng', 2 * RB, 2 * RB, 'M0 -276C76 -276 138 -214 138 -138C138 -62 76 0 0 0C-76 0-138 -62-138 -138C-138 -214-76 -276 0 -276Z', { x: 0, y: -150, to: 0 }, () => [], { mau: { mau: '#ee6a4c' } })
  const cuonDat = (t) => (t < 0.9 ? 0 : t < 1.5 ? 230 * (t - 0.9) * (t - 0.9) / 1.2 : 230 * (t - 1.2))
  CANH.坦 = {
    lon: 1, dat: TR, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 144, lon: 3.3, them: ['mieng 0 cuoi 0.5 o 0.95 cuoi 6.4 cuoito'] }, bong: { ai: 'bongtron48', x: 408, y: TR, lon: 1 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.bong; anTay(p, 'T'); anTay(p, 'P')
      const X = moc(ta, [[0.62, 408], [1.0, 444], [1.9, 610]])
      toiCho(q, vai.bong.m, X, TR); q.dat = 0
      p.dx += 14 * xung(ta, 0.45, 0.95) / 2
      p.rot += 5 * xung(ta, 0.45, 0.95)
      if (ta > 1.6) { const u = tron1((ta - 1.6) / 0.6); p.dx += 14 * u / 3.3; p.dy -= 3 * Math.abs(S(ta * 4.4)) * u; chanChay(p, ta * 1.1, 0.6 * u) }
      p.gx = 0.9; if (ta > 6.3) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mq = x.vai.bong.m, sau = lop(x, x.sau), ao = lop(x), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.bong, off = cuonDat(ta), [X] = Mq.raSan(q, [0, 0])
        let s = nen('#cdeafc') + may(230, 420, 0.7) + may(800, 360, 0.9) + cham(130, 150, 62, '#ffc933') + hop(-20, 540, 1044, 1044, 0, '#cfe489') + net('M-20 540H1044', '#6f9a3c', 12)
        s += hop(-20, 846, 1044, 912, 0, '#f1e3b4') + net('M-20 846H1044M-20 912H1044', '#c9b476', 7)
        // Nền trôi: vạch đường và cỏ thấp.
        for (let i = 0; i < 6; i++) { const a = ((((i * 230 - off) % 1380) + 1380) % 1380) - 150; s += net(`M${f(a)} 880h90`, '#fffdf6', 12) }
        for (let i = 0; i < 8; i++) { const a = ((((i * 172 - off * 0.55) % 1376) + 1376) % 1376) - 150, b = [604, 660, 730, 626, 690, 750, 640, 708][i]; s += net(`M${f(a)} ${b}l8 -20M${f(a + 16)} ${b}v-25M${f(a + 32)} ${b}l-8 -20`, '#8ab04a', 8) }
        for (let i = 0; i < 5; i++) { const a = ((((i * 270 - off) % 1350) + 1350) % 1350) - 150; s += net(`M${f(a)} 972l8 -22M${f(a + 18)} 972v-28M${f(a + 36)} 972l-8 -22`, '#8ab04a', 9) }
        // Bảng chỉ đường bị bỏ lại phía sau.
        const bx = 610 + 230 * (5.55 - ta)
        if (ta > 3.3 && bx > -200) s += net(`M${f(bx)} 846V470`, '#fffdf6', 34) + net(`M${f(bx)} 846V470`, '#8a5a3a', 20) + mien(`M${f(bx - 100)} 420H${f(bx + 70)}L${f(bx + 130)} 485L${f(bx + 70)} 550H${f(bx - 100)}Z`, '#3f7fc4', VT) + net(`M${f(bx - 70)} 486H${f(bx + 70)}`, '#fffdf6', 18)
        // Thước bọt nước: bọt nằm đúng giữa.
        const th = nay((ta - 0.9) / 0.5)
        s += G(512, 212, 0, th, hop(-230, -52, 230, 52, 20, '#f2b632', VT) + hop(-108, -30, 108, 30, 30, '#c9f2c4', 'stroke="#8a6a1a" stroke-width="7"') + net('M-40-30V30M40-30V30', '#2f6b3a', 8) + `<ellipse cx="0" cy="0" rx="29" ry="19" fill="#fffdf6" stroke="#3b8a4c" stroke-width="7"/>` + cham(-182, 0, 16, '#8a6a1a') + cham(182, 0, 16, '#8a6a1a'))
        sau(mo(h, s))
        // Bóng: hoa văn quay, mắt đứng yên.
        const g = ((X - 408 + off) / RB) * (180 / PI), ngu = ta > 6.2
        let o = bong(X, TR, 130, '#000', 0.18)
        const trong = G(0, -RB, g, 1, mien('M-132-38Q0-6 132-38Q138-18 138-6Q0 30-138-6Q-138-22-132-38Z', '#fffdf6') + cham(0, -96, 25, '#ffd23c') + cham(-52, 88, 19, '#ffd23c') + cham(68, 74, 24, '#ffd23c'))
        o += theo(Mq, q, trong + cham(0, -150, 76, '#ee6a4c') + mat2(0, -166, 34, 25, { gx: 0.6, kieu: ngu ? 'nham' : ta > 2.4 && ta < 3.4 ? 'vui' : chop(ta, 0.4) }) + (ngu ? `<ellipse cx="4" cy="-118" rx="11" ry="${f(12 + 3 * S(ta * 5))}" fill="${M.muc}"/>` : net('M-20-124Q2-106 24-124', M.muc, 8)))
        ao(mo(h, o))
        // Đẩy nhẹ một cái.
        const day = tron1((ta - 0.4) / 0.22) * (1 - tron1((ta - 0.95) / 0.3))
        if (day > 0.01) chuyen(T[1], Mm, p, 1, day, [248, 802], [X - RB + 12, 742]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let z = ''
        if (ta > 1.3 && !ngu) { const a = tron1((ta - 1.3) / 0.3); z += mo(a, [0, 1, 2].map((i) => net(`M${f(X - 190 - 22 * ((ta * 3 + i) % 1))} ${640 + i * 66}h${-60 + i * 8}`, '#fffdf6', 13)).join('')) }
        if (ngu) for (let i = 0; i < 3; i++) { const u = ((ta - 6.2) * 0.8 + i / 3) % 1, a = X + 96 + 100 * u, b = TR - 270 - 170 * u, k = 18 + 22 * u; z += mo(Math.min(1, (1 - u) * 2.5) * kep((ta - 6.2 - i * 0.25) / 0.2), net(`M${f(a - k)} ${f(b - k)}h${f(2 * k)}l${f(-2 * k)} ${f(2 * k)}h${f(2 * k)}`, '#2f5f9e', 12)) }
        ve(mo(h, z))
      }
    },
  }

  /* ================= 润: môi nứt nẻ được son dưỡng, căng mọng ================= */
  const MOI_X = 440
  const MOI_TREN = 'M-150 0C-118-52-52-80 0-50C52-80 118-52 150 0C80 12-80 12-150 0Z', MOI_DUOI = 'M-150 0C-80 12 80 12 150 0C112 62 62 84 0 84C-62 84-112 62-150 0Z'
  /** Thỏi son: đầu son ở (0,0), thân chạy xuống. */
  const SON48 = mien('M-30 10Q-30-16 0-16Q30-10 30 14V64H-30Z', '#ff8fa8', VT) + hop(-38, 56, 38, 86, 8, '#f2b632', 'stroke="#fffdf6" stroke-width="6"') + hop(-44, 82, 44, 196, 16, '#2f9a8f', VT) + mat2(0, 122, 18, 13, { gy: -0.4 }) + net('M-14 154Q0 168 14 154', M.muc, 7)
  CANH.润 = {
    lon: 1, dat: 1062, D: 7.6,
    vai: { muc: { ai: 'muctinh', x: MOI_X, y: 1062, lon: 8 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      if (ta > 0.35 && ta < 1.8) { p.mat = 'chat'; p.dx += 0.5 * S(ta * 40) * xung(ta, 0.6, 1.5) }
      else if (ta < 3.7) { p.gx = 0.7 * S((ta - 1.8) * 3.4); p.gy = 0.9 }
      else if (ta < 5.7) p.mat = 'vui'
      else if (ta < 6.5) { p.gx = 1; p.gy = -0.2 }
      else p.mat = 'vui'
      p.dy -= 2 * xung(ta, 4.8, 5.1)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), moi = lop(x), son = lop(x), T = [tay2(x), tuTua(x, x.truoc, [6, 4.4, 1])], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, [mx, my] = Mm.raSan(p, [0, -30])
        // Nền và cây khô bên cạnh.
        const xanh = tron1((ta - 6.15) / 0.4)
        let s = nen('#d9f2ea') + net('M70 130h130M760 110h170M110 320h90', '#bfe6da', 16) + gach(990, '#c9b79a', '#a5906e')
        const than_ = pha('#8d7868', '#8a5a3a', xanh)
        s += net('M866 1000V520M866 700L790 600M866 620L952 520M866 540L822 440M866 520L916 420', '#fffdf6', 52) + net('M866 1000V520', than_, 36) + net('M866 700L790 600M866 620L952 520M866 540L822 440M866 520L916 420', than_, 24)
        for (const [a, b, r, t0] of [[790, 588, 60, 0.1], [952, 506, 58, 0.2], [822, 424, 70, 0], [920, 404, 66, 0.15], [868, 500, 76, 0.25]]) { const k = nay((ta - 6.2 - t0) / 0.45); if (k > 0.02) s += G(a, b, 0, k, cham(0, 0, r, t0 > 0.12 ? '#5fae52' : '#74c062', 'stroke="#fffdf6" stroke-width="7"')) }
        sau(mo(h, s))
        // Đôi môi.
        const u = kep((ta - 1.9) / 1.7), chut = xung(ta, 4.7, 5.35), cang = tron1((ta - 3.3) / 0.5)
        const kx = 1 - 0.46 * chut, ky = 0.94 + 0.12 * cang + 0.2 * chut
        const mau = pha('#b4a5a0', '#f4607f', u), mau2 = pha('#c3b6b0', '#ff7b95', u)
        let m = mien(MOI_DUOI, mau2, VT) + mien(MOI_TREN, mau, VT) + net('M-148 0Q-80 14 0 6Q80 14 148 0', pha('#6e605c', '#b8304f', u), 8)
        const NUT = [['M-108-14l14 12l-10 16l12 14', 0.14], ['M-68-48l-6 18l14 14', 0.28], ['M-46 24l14 16l-12 18l10 14', 0.4], ['M-10-40l8 14l-10 14', 0.52], ['M26 18l-12 20l16 14l-6 20', 0.64], ['M66-50l-10 20l12 16', 0.76], ['M92 14l16 14l-12 18', 0.88]]
        for (const [d, t0] of NUT) m += mo(kep((t0 - u) / 0.08), net(d, '#5f524e', 9))
        if (cang > 0.01) m += mo(cang, net('M-92 34Q-70 54-42 58M-84-28Q-66-46-44-48', '#ffd0da', 13))
        moi(mo(h, G(mx, my, 0, 1, `<g transform="scale(${r2(kx)} ${r2(ky)})">${m}</g>`)))
        // Vảy môi khô rụng.
        let o = ''
        for (let i = 0; i < 9; i++) { const v = (ta - 0.55 - i * 0.11) / 0.6; if (v > 0 && v < 1) { const b = i % 2 ? 1 : -1, a = mx + b * (30 + ((i * 41) % 110)); o += `<path d="M-13-6L10-10L13 8L-8 11Z" fill="#b4a5a0" stroke="#6e605c" stroke-width="4" opacity="${r2(kep((1 - v) * 3))}" transform="translate(${f(a + b * 70 * v)} ${f(my + 20 + 180 * v * v)}) rotate(${f(v * 300 * b)})"/>` } }
        // Thỏi son to lướt qua lại, rồi quệt sang cây.
        const vao = tron1((ta - 1.45) / 0.35), ra = tron1((ta - 3.6) / 0.35), cay = tron1((ta - 5.6) / 0.35), ve_ = tron1((ta - 6.55) / 0.35)
        const luot = mx + 105 * C((ta - 1.8) * PI * 1.65)
        let tx = tron(790, luot, vao), ty = tron(770, my + 6 + 8 * S(ta * 10), vao)
        tx = tron(tx, 700, ra); ty = tron(ty, 770, ra)
        const quet = ta > 5.9 && ta < 6.5 ? 46 * S((ta - 5.9) * 16) : 0
        tx = tron(tx, 850, cay); ty = tron(ty, 640 + quet, cay); tx = tron(tx, 700, ve_); ty = tron(ty, 770, ve_)
        const coSon = ta > 1.1 ? tron1((ta - 1.1) / 0.3) : 0
        son(mo(h * coSon, G(tx, ty, -36, 1.12, SON48)))
        const cam = [tx + 100, ty + 137]
        if (ta > 1.1) { den(T[1], Mm, p, 1, [Math.max(cam[0] + 60, 756), Math.min(cam[1] + 70, 990)], [cam[0] - 4, cam[1] + 6]); o += mo(coSon, cuon(cam[0] - 4, cam[1] + 4, -36, Mm, 0.72)) } else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        // Giọt nước lăn, ánh bóng, chụt và tim.
        const gi = (ta - 3.95) / 0.85
        if (gi > 0 && ta < 4.75) o += giot(mx + 78 + 16 * kep(gi), my + tron(18, 66, muot(gi)), 2 * nay(gi * 2.5), '#6fc4ee')
        if (ta > 3.7) o += chumSao([[mx - 176, my - 30, 34], [mx + 186, my - 20, 28]], ta, tron1((ta - 3.7) / 0.3) * (1 - tron1((ta - 5.6) / 0.3)), '#f2a81a')
        for (let i = 0; i < 4; i++) { const v = (ta - 4.9 - i * 0.16) / 1.0; if (v > 0 && v < 1) o += mo(Math.min(1, (1 - v) * 3), tim(mx + 150 + 90 * v + i * 28, my - 30 - 300 * v + 24 * S(v * 9 + i), 0.9 + i * 0.12)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 私: giấu điện thoại, kéo rèm kín, có người nhìn trộm thì lườm ================= */
  const SAN_P = 930, AO48 = 'M-25-33Q0-28 25-33L29-10Q0-3-29-10Z'
  const aoMau = (m, extra = '') => mien(AO48, m, 'stroke="#fffdf6" stroke-width="2.400" stroke-linejoin="round"') + extra
  /** Mắt thò dài: từ hốc mắt A tới chỗ nhìn B (toạ độ sân), u từ 0 tới 1. */
  const matDai = (A, B, u, nhin) => {
    const X = tron(A[0], B[0], u), Y = tron(A[1], B[1], u), d = `M${f(A[0])} ${f(A[1])}Q${f((A[0] + X) / 2)} ${f(Math.min(A[1], Y) - 46 * u)} ${f(X)} ${f(Y)}`
    return net(d, GIAY, 25) + net(d, 'var(--muc)', 15) + cham(f(X), f(Y), 31, '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + cham(f(X + nhin * 11), f(Y + 7), 15, M.muc) + cham(f(X + nhin * 11 - 5), f(Y + 2), 5, '#fffdf6')
  }
  /** Điện thoại dựng đứng, tâm (0,0), rộng 104 cao 166. */
  const DT48 = (lung, t) => hop(-52, -83, 52, 83, 20, '#3b8279', VT) + (lung ? cham(-26, -56, 12, '#14352f', 'stroke="#fffdf6" stroke-width="4"') : hop(-40, -66, 40, 62, 8, '#eaf6ff') + [[-32, -54, 44, '#ffffff'], [-6, -24, 38, '#8fd07a'], [-32, 6, 50, '#ffffff'], [-10, 36, 42, '#8fd07a']].map(([a, b, w, m], i) => { const k = nay((t - 0.55 - i * 0.22) / 0.3); return G(a + w / 2, b + 11, 0, k, hop(-w / 2, -11, w / 2, 11, 10, m, 'stroke="#7aa6b8" stroke-width="3"')) }).join('') + cham(0, 72, 5, '#fffdf6'))
  CANH.私 = {
    lon: 1, dat: SAN_P, D: 8,
    vai: { muc: { ai: 'muctinh', x: 372, lon: 3.6, them: ['mieng 0 cuoi 1.95 o 2.4 ngang 3.3 meo 4.0 0'] }, ban: { ai: 'muctinh', x: 818, lon: 3.2, rieng: 1, them: ['mieng 0 cuoi 1.9 o 2.6 ngang 4.55 o 5.3 meo 6.2 ngang'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, b = the.ban; anTay(p, 'T'); anTay(p, 'P'); anTay(b, 'T'); anTay(b, 'P')
      p.gx = ta < 1.9 ? 0.9 : 1; p.gy = ta < 2.4 ? 0.6 : 0
      if (ta > 0.9 && ta < 1.9) p.mat = 'vui'
      if (ta > 2.4) { p.mat = 'gian'; p.gx = 0.9 }
      if (ta > 3.9) p.hien = 0.001
      const X = moc(ta, [[1.1, 1190], [1.75, 828], [2.45, 828], [2.8, 880], [4.3, 880], [4.75, 742], [5.2, 742], [5.55, 868]])
      toiCho(b, vai.ban.m, X, SAN_P); b.hien = ta > 1.1 ? 1 : 0.001
      if ((ta > 1.1 && ta < 1.75) || (ta > 4.3 && ta < 4.75)) chanChay(b, ta * 2.6, 1)
      b.rot = -15 * tron1((ta - 1.7) / 0.3) * (1 - tron1((ta - 2.45) / 0.25)) - 12 * tron1((ta - 4.55) / 0.2) * (1 - tron1((ta - 5.2) / 0.2)) + 8 * xung(ta, 5.2, 5.6)
      b.gx = -0.9; b.gy = 0.3
      if (ta > 5.2 && ta < 5.9) b.mat = 'lo'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), ao = lop(x), dt = lop(x), T = [tay2(x), tay2(x), tay2(x), tay2(x)], nam_ = lop(x), rem = lop(x), mat = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.ban
        sau(mo(h, nen('#fbe2c6') + hop(96, 130, 316, 330, 12, '#bfe0f0', 'stroke="#c08a5a" stroke-width="16"') + net('M206 134V326M100 230H312', '#c08a5a', 10) + hop(660, 190, 860, 320, 10, '#e9a0a8', 'stroke="#fffdf6" stroke-width="10"') + gach(SAN_P, '#c99a72', '#9c7049') + `<ellipse cx="385" cy="952" rx="250" ry="38" fill="#e7778a"/>`))
        const coBan = b.hien > 0.5
        ao(mo(h, coBan ? theo(Mb, b, aoMau('#f08a2e')) : ''))
        // Điện thoại: cầm bên phải, rồi áp vào ngực.
        const ap = tron1((ta - 2.35) / 0.25), [bx, by] = Mm.raSan(p, [52, -40]), [cx, cy] = Mm.raSan(p, [3, -18])
        const PX = tron(bx, cx, ap), PY = tron(by, cy, ap) + 76 * S(PI * ap), k = tron(1, 0.86, ap), coDT = ta > 0.3 && ta < 3.9
        dt(mo(h * tron1((ta - 0.3) / 0.25), coDT ? G(PX, PY, tron(8, -4, ap), k, DT48(ap > 0.5, ta)) : ''))
        const cam = [PX + 46 * k, PY + 40 * k]
        if (coDT) { chuyen(T[0], Mm, p, 1, tron1((ta - 0.3) / 0.25), [cam[0] + 46, cam[1] + 64], cam); thaTua(T[1], Mm, p, -1) } else { thaTua(T[0], Mm, p, 1, 0); thaTua(T[1], Mm, p, -1, 0) }
        nam_(mo(h, coDT && ta > 0.55 ? cuon(cam[0], cam[1], -20, Mm) : ''))
        const co = coBan ? 1 : 0; thaTua(T[2], Mb, b, -1, co); thaTua(T[3], Mb, b, 1, co)
        // Rèm kéo kín quanh mình.
        const vao = tron1((ta - 3.0) / 0.25), dong = tron1((ta - 3.25) / 0.6)
        let r = ''
        if (ta > 3.0) {
          const nua = (s_) => { const ngoai = s_ < 0 ? 168 : 596, trong = tron(ngoai - s_ * 46, 382 - s_ * 4, dong), w = trong - ngoai, q = (i) => f(ngoai + (w * i) / 4)
            return mien(`M${f(ngoai)} 438L${f(trong)} 438L${f(trong)} 884Q${q(3.5)} 912 ${q(3)} 884Q${q(2.5)} 912 ${q(2)} 884Q${q(1.5)} 912 ${q(1)} 884Q${q(0.5)} 912 ${f(ngoai)} 884Z`, '#8d62b8', VT) + net(`M${q(1.4)} 462V872M${q(2.9)} 462V872`, '#74499f', 14) }
          r += mo(vao, nua(-1) + nua(1) + net('M140 436H624', '#fffdf6', 34) + net('M140 436H624', '#8a5a3a', 20) + cham(140, 436, 18, '#f2b632', VT) + cham(624, 436, 18, '#f2b632', VT))
          // Biển ổ khoá.
          const khoa = nay((ta - 3.75) / 0.35)
          r += G(382, 752, 0, khoa, hop(-70, -62, 70, 66, 18, '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + net('M-24-4V-22Q-24-44 0-44Q24-44 24-22V-4', M.muc, 13) + hop(-38, -8, 38, 46, 10, '#f2b632', `stroke="${M.muc}" stroke-width="7"`) + cham(0, 14, 9, M.muc) + net('M0 16V30', M.muc, 8))
        }
        rem(mo(h, r))
        // Rèm mở mắt lườm; bạn thò mắt dài ra.
        let o = ''
        const luom = tron1((ta - 4.9) / 0.18), em = ta > 5.75
        if (luom > 0.01) { const k_ = em ? 1 : luom; o += mat2(382, 560, 62, 34 * k_, { gx: 1, gy: 0.2, kieu: em ? 'vui' : 'tron' }) + (em ? '' : net(`M286 ${f(498)}L356 524M478 498L408 524`, M.muc, 17)) }
        const thoa = tron1((ta - 1.9) / 0.28) * (1 - tron1((ta - 2.45) / 0.18)), thob = tron1((ta - 4.75) / 0.22) * (1 - tron1((ta - 5.15) / 0.15)), u = Math.max(thoa, thob)
        Mb.matG.style.display = u > 0.04 ? 'none' : ''
        if (u > 0.04 && coBan) {
          const dich = thoa >= thob ? [[566, 648], [642, 612]] : [[602, 620], [634, 694]]
          o += [-1, 1].map((s_, i) => matDai(Mb.raSan(b, [s_ * 13, -52]), dich[i], u, -1)).join('')
        }
        mat(mo(h, o))
      }
    },
  }

  /* ================= 欣: mở thư thấy tin vui, mừng nhảy cẫng ================= */
  const SAN_X = 912
  const THU48 = (mo_) => mien('M-115-75H115V75H-115Z', '#f3b86a', VT) + (mo_ ? mien('M-115-75L0-118L115-75Z', '#e39a48', VT) : '') + mien('M-115 75L0-14L115 75Z', '#ffd08a', 'stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"') + (mo_ ? '' : mien('M-115-75L0 18L115-75Z', '#e39a48', VT) + cham(0, 14, 22, '#e2402f', 'stroke="#fffdf6" stroke-width="5"'))
  const GIAY48 = hop(-106, -130, 106, 130, 14, '#fffdf6', 'stroke="#8a7a5a" stroke-width="6"') + cham(0, -26, 68, '#2fa85a') + net('M-34-26L-10-2L36-52', '#fffdf6', 22) + mien('M0 52L11 80L42 82L18 101L26 122L0 108L-26 122L-18 101L-42 82L-11 80Z', '#ffc61f', 'stroke="#b8860b" stroke-width="4" stroke-linejoin="round"')
  const hoa48 = (X, Y, k, m) => (k <= 0.02 ? '' : net(`M${X} ${Y}v${f(-52 * k)}`, '#4f8a3c', 11) + G(X, Y - 52 * k, 0, k, [0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * PI * 2 - PI / 2; return cham(f(C(a) * 24), f(S(a) * 24), 19, m, 'stroke="#fffdf6" stroke-width="4"') }).join('') + cham(0, 0, 15, '#ffd23c')))
  CANH.欣 = {
    lon: 1, dat: SAN_X, D: 7.6,
    vai: { muc: { ai: 'muctinh', x: 512, lon: 5, them: ['mieng 0 ngang 0.5 luon 1.8 o 2.6 cuoito 5.65 hau 6.4 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P')
      let X = tron(512, 420, tron1((ta - 1.7) / 0.35)) + tron(0, 92, tron1((ta - 3.95) / 0.3)) - 92 * tron1((ta - 5.4) / 0.3)
      let Y = SAN_X
      const NHAY = [[2.6, 0.45, 62], [3.05, 0.5, 112], [3.55, 0.55, 172], [6.5, 0.42, 48], [6.95, 0.42, 48]]
      for (const [t0, d, H] of NHAY) { const u = (ta - t0) / d; if (u > 0 && u < 1) { Y -= H * S(PI * u); p.q -= 0.07 * S(PI * u) } else if (u >= 1 && u < 1.3) p.q += 0.1 * S(PI * (u - 1) / 0.3) }
      const xoay = kep((ta - 4.25) / 1.15)
      if (xoay > 0 && xoay < 1) { X += 56 * S(xoay * PI * 4); p.rot = 11 * S(xoay * PI * 4); p.dy = 0; Y -= 24 * Math.abs(S(xoay * PI * 4)) }
      toiCho(p, vai.muc.m, X, Y)
      if (ta > 0.5 && ta < 1.8) { p.dx += 0.7 * S(ta * 46); p.gy = 1; p.mat = 'tron' }
      else if (ta < 2.6) { p.gx = 0.9; p.gy = -0.2; if (ta > 1.95) p.mat = 'long' }
      else if (ta < 4.0) p.mat = 'vui'
      else if (ta < 5.6) p.mat = 'vui'
      else if (ta < 6.45) p.mat = 'vui'
      else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), thu = lop(x), T = [tay2(x), tay2(x)], nam_ = lop(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, rung_ = ta > 0.5 && ta < 1.8 ? 5 * S(ta * 40) : 0
        let s = nen('#ffe6a8') + gach(936, '#f4cd7c', '#d9a94e')
        const HOA = [[92, 960, '#e2486a'], [210, 1000, '#9a78d6'], [846, 992, '#f26b4f'], [944, 952, '#4f8fd0'], [320, 970, '#f08a2e'], [712, 964, '#e2486a'], [60, 1016, '#f08a2e'], [970, 1018, '#9a78d6']]
        HOA.forEach(([X, Y, m], i) => { s += hoa48(X, Y, nay((ta - 4.2 - i * 0.14) / 0.4), m) })
        sau(mo(h, s))
        const moThu = ta > 1.75
        // Phong bì: cầm trước ngực, mở xong thì rơi xuống.
        const [ex, ey] = Mm.raSan(p, [0, -15]), roi = tron1((ta - 1.95) / 0.3), EX = tron(ex, 150, roi), EY = tron(ey + rung_, 962, roi), coThu = ta > 0.3
        let v = coThu ? G(EX, EY, -14 * roi, tron(1, 0.72, roi), THU48(moThu)) : ''
        // Tờ thư.
        const rut = tron1((ta - 1.78) / 0.35), om = tron1((ta - 4.0) / 0.3), hon = tron1((ta - 5.5) / 0.3)
        let LX = 0, LY = 0, LK = 0, G_ = 6
        if (ta > 1.75) {
          const ben = Mm.raSan(p, [66, -52]), giua = Mm.raSan(p, [0, -16]), moi = Mm.raSan(p, [43, -46])
          LX = tron(ex, ben[0], Math.sqrt(rut)); LY = tron(ey - 30, ben[1], rut * rut); LK = tron(0.5, 1, rut)
          LX = tron(LX, giua[0], om); LY = tron(LY, giua[1], om); LK = tron(LK, 0.62, om); G_ = tron(6, 0, om)
          LX = tron(LX, moi[0], hon); LY = tron(LY, moi[1], hon); LK = tron(LK, 0.6, hon); G_ = tron(G_, 12, hon)
          v += G(LX, LY, G_, LK, GIAY48)
        }
        thu(mo(h * tron1((ta - 0.3) / 0.25), v))
        // Tua: hai bên phong bì; rồi tua phải cầm thư, tua trái giơ mừng; lúc ôm thì cả hai.
        let c = ''
        const len_ = tron1((ta - 2.55) / 0.3) * (1 - tron1((ta - 3.95) / 0.25))
        const trai = [ex - 108, ey + 26 + rung_], phai = [ex + 108, ey + 26 + rung_]
        const camThu = [LX - 92 * LK, LY + 96 * LK], omT = [LX - 100 * LK, LY + 40], omP = [LX + 100 * LK, LY + 40]
        const tronA = (A, B, u) => tron2(A, B, u)
        if (ta < 0.3) { thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1) }
        else {
          const vaoP = tron1((ta - 0.3) / 0.3)
          let CP = tronA(phai, camThu, rut), BP = tronA(Mm.raSan(p, [54, -14]), Mm.raSan(p, [42, -6]), rut)
          CP = tronA(CP, omP, om); BP = tronA(BP, Mm.raSan(p, [50, -30]), om)
          CP = tronA(CP, camThu, hon); BP = tronA(BP, Mm.raSan(p, [54, -20]), hon)
          chuyen(T[1], Mm, p, 1, vaoP, BP, CP)
          let CT = tronA(trai, Mm.raSan(p, [-58, -96 + 8 * S(ta * 15)]), len_), BT = tronA(Mm.raSan(p, [-54, -14]), Mm.raSan(p, [-60, -44]), len_)
          const tha = tron1((ta - 1.8) / 0.25) * (1 - tron1((ta - 2.5) / 0.2))
          CT = tronA(CT, Mm.raSan(p, [-42, -6]), tha); BT = tronA(BT, Mm.raSan(p, [-50, -30]), tha)
          CT = tronA(CT, omT, om); BT = tronA(BT, Mm.raSan(p, [-50, -30]), om)
          CT = tronA(CT, Mm.raSan(p, [-58, -74]), hon); BT = tronA(BT, Mm.raSan(p, [-56, -36]), hon)
          chuyen(T[0], Mm, p, -1, vaoP, BT, CT)
          if (vaoP > 0.9) { if (rut > 0.6 && (om < 0.5 || hon > 0.5)) c += cuon(camThu[0], camThu[1], -35, Mm, 0.8) }
        }
        nam_(mo(h, c))
        let o = ''
        if (ta > 2.0 && ta < 2.6) o += chumSao([[LX - 160, LY - 120, 34], [LX + 140, LY - 140, 44], [LX + 160, LY + 100, 26]], ta, tron1((ta - 2.0) / 0.25), '#f2a81a')
        if (ta > 2.6 && ta < 4.2) o += chumSao([[150, 330, 36], [880, 300, 46], [220, 560, 24], [840, 560, 30]], ta, tron1((ta - 2.6) / 0.2), '#f2a81a')
        if (ta > 4.3 && ta < 5.4) { const [a, b_] = Mm.raSan(p, [0, -56]); o += net(`M${f(a - 320)} ${f(b_ - 20)}q-30 80 30 150M${f(a + 320)} ${f(b_ + 90)}q30-80-30-150`, '#f2a81a', 16) }
        for (let i = 0; i < 3; i++) { const u = (ta - 5.8 - i * 0.3) / 1.0; if (u > 0 && u < 1) { const [a, b_] = Mm.raSan(p, [36, -76]); o += mo(Math.min(1, (1 - u) * 3), tim(a + 90 * u + i * 24, b_ - 40 - 260 * u, 1 + i * 0.15)) } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 同: hai đứa giống nhau từng ly, như soi gương ================= */
  const SAN_D = 912
  const hatMu = (dy, do_) => G(0, -101 + dy, 0, 1, mien('M-22 0Q-22-30 0-30Q22-30 22 0Z', '#ffc61f', 'stroke="#fffdf6" stroke-width="2.600"') + hop(-33, -4, 33, 6, 5, '#e8a514', 'stroke="#fffdf6" stroke-width="2.400"') + hop(-22, -10, 22, -4, 1, '#2f5f9e') + (do_ > 0.02 ? mo(do_, net('M-25 1Q-27-35 0-35Q27-35 25 1M-37-1V4Q-37 10-31 10H31Q37 10 37 4V-1', '#e2231a', 5.4)) : ''))
  const aoSoc = (do_) => aoMau('#2f9a8f', net('M-27-24Q0-19 27-24M-28-15Q0-9 28-15', '#fffdf6', 3.4) + (do_ > 0.02 ? mo(do_, `<path d="${AO48}" fill="none" stroke="#e2231a" stroke-width="5.400" stroke-linejoin="round"/>`) : ''))
  const tuiDeo = (x, y, do_) => G(x, y, 0, 1, hop(-13, -9, 13, 12, 5, '#c9772e', 'stroke="#fffdf6" stroke-width="2.600"') + mien('M-13-9H13V0Q0 7-13 0Z', '#a85c1c') + cham(0, 2, 2.8, '#ffd23c') + (do_ > 0.02 ? mo(do_, hop(-16, -12, 16, 15, 6, 'none', 'stroke="#e2231a" stroke-width="5.400"')) : ''))
  const nhayCap = (t, a) => { const u = (t - a) / 0.34; return u > 0 && u < 1 ? (S(u * PI * 3) > -0.2 ? 1 : 0.25) : 0 }
  CANH.同 = {
    lon: 1, dat: SAN_D, D: 7.8,
    vai: { a: { ai: 'muctinh', x: 300, lon: 3.4, them: ['mieng 0 cuoi 1.62 o 2.45 cuoi 2.9 cuoito'] }, b: { ai: 'muctinh', x: 724, lon: 3.4, them: ['mieng 0 cuoi 1.62 o 2.45 cuoi 2.9 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const X = moc(ta, [[0.35, 140], [1.6, 292], [5.75, 292], [6.35, 408]])
      for (const [p, m, s] of [[the.a, vai.a.m, 1], [the.b, vai.b.m, -1]]) {
        anTay(p, 'T'); anTay(p, 'P'); quayDuoc(m); p.lat = s < 0
        toiCho(p, m, s > 0 ? X : 1024 - X, SAN_D)
        if (ta > 0.35 && ta < 1.6) { chanChay(p, ta * 1.9, 1); p.dy -= 4 * Math.abs(S(ta * 6)) }
        p.dy -= 13 * S(PI * kep((ta - 1.7) / 0.4)); p.q -= 0.09 * xung(ta, 1.65, 2.15)
        p.q += 0.16 * tron1((ta - 4.0) / 0.25) * (1 - tron1((ta - 4.55) / 0.25))
        if (ta > 6.4) { chanChay(p, ta * 1.5, 0.7); p.dy -= 3 * Math.abs(S(ta * 4.7)); p.mat = 'vui' }
        p.gx = ta < 5.9 ? 0.9 * s : 0
        if (ta > 3.9 && ta < 4.6) p.gy = 1
        if (ta > 1.62 && ta < 2.4) p.mat = 'lo'
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), do_ = lop(x), T = [tay2(x), tay2(x), tay2(x), tay2(x)], mu = lop(x), ve = lop(x)
      const Ms = [x.vai.a.m, x.vai.b.m]
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), P = [the.a, the.b]
        // Phố đối xứng.
        const nha = hop(-20, 390, 190, 830, 10, '#f2a58a', VT) + mien('M-30 396L85 292L200 396Z', '#b8543e', VT) + [0, 1, 2].map((i) => hop(24, 440 + i * 120, 82, 510 + i * 120, 8, '#fff1c8') + hop(106, 440 + i * 120, 164, 510 + i * 120, 8, '#fff1c8')).join('') + hop(214, 540, 360, 830, 10, '#8fc3d8', VT) + [0, 1].map((i) => hop(244, 578 + i * 110, 330, 640 + i * 110, 8, '#fff1c8')).join('')
        const s = nen('#d6eefc') + may(512, 170, 1) + nha + `<g transform="translate(1024 0) scale(-1 1)">${nha}</g>` + gach(830, '#e3d6bd', '#b8a582') + net('M40 970h150M300 1000h120M604 1000h120M834 970h150', '#cbbb98', 10)
        sau(mo(h, s))
        const moMu = tron1((ta - 3.4) / 0.3) * (1 - tron1((ta - 4.0) / 0.3))
        const roiT = tron1((ta - 3.6) / 0.22), nhat = tron1((ta - 4.2) / 0.4)
        const tuiX = tron(tron(-35, -56, roiT), -35, nhat), tuiY = tron(tron(-14, -2, roiT), -14, nhat)
        const doMu = nhayCap(ta, 4.8), doAo = nhayCap(ta, 5.16), doTui = nhayCap(ta, 5.52)
        const khoac = tron1((ta - 5.95) / 0.4), chi = tron1((ta - 2.4) / 0.25) * (1 - tron1((ta - 3.2) / 0.2))
        let a = '', m_ = '', o = ''
        for (let i = 0; i < 2; i++) {
          const p = P[i], m = Ms[i]
          a += theo(m, p, aoSoc(doAo) + (roiT > 0.5 && nhat < 0.5 ? '' : net('M17-32L-33-18', '#8a4a18', 4)) + tuiDeo(tuiX, tuiY, doTui))
          m_ += theo(m, p, hatMu(-24 * moMu, doMu))
          // Tua ngoài (-1) nhấc mũ rồi nhặt túi; tua trong (+1) chỉ vào nhau rồi khoác.
          const ngoai = [T[0], T[2]][i], trong = [T[1], T[3]][i]
          const nhatTay = tron1((ta - 4.05) / 0.2) * (1 - tron1((ta - 4.65) / 0.25))
          if (moMu > 0.01) chuyen(ngoai, m, p, -1, moMu, m.raSan(p, [-66, -66]), m.raSan(p, [-34, -101 - 24 * moMu]))
          else if (nhatTay > 0.01) chuyen(ngoai, m, p, -1, nhatTay, m.raSan(p, [-60, -30]), m.raSan(p, [tuiX - 4, tuiY - 6]))
          else thaTua(ngoai, m, p, -1)
          if (khoac > 0.01) { const dich = [i ? 498 : 526, SAN_D - (i ? 64 : 84)]; chuyen(trong, m, p, 1, khoac, m.raSan(p, [40, -4]), dich) }
          else if (chi > 0.01) chuyen(trong, m, p, 1, chi, m.raSan(p, [42, -16]), m.raSan(p, [58, -44]))
          else thaTua(trong, m, p, 1)
          if (ta > 1.65 && ta < 2.35) { const [cx, cy] = m.raSan(p, [0, -154]); o += G(cx, cy, 0, nay((ta - 1.65) / 0.25), net('M0-48V6', '#fffdf6', 40) + net('M0-48V6', '#e2402f', 24) + cham(0, 44, 15, '#e2402f', 'stroke="#fffdf6" stroke-width="8"')) }
          if (roiT > 0.6 && nhat < 0.3 && ta < 4.0) { const [cx, cy] = m.raSan(p, [-60, 0]); o += net(`M${f(cx - 26)} ${f(cy - 8)}l-22 -16M${f(cx + 26)} ${f(cy - 8)}l22 -16`, '#a89268', 10) }
        }
        do_(mo(h, a))
        mu(mo(h, m_))
        if (ta > 6.5) o += chumSao([[512, 420, 34], [430, 340, 22], [600, 350, 26]], ta, tron1((ta - 6.5) / 0.3), '#f2a81a')
        ve(mo(h, o))
      }
    },
  }

  /* ================= 像: bố con giống như đúc ================= */
  const GHE = 800
  CANH.像 = {
    lon: 1, dat: GHE, D: 8,
    vai: { bo: { ai: 'bo', x: 352, y: GHE, lon: 4.3, them: ['mieng -35:0.9 0 cuoi 0.8 hato 1.55 cuoi 6.1 o 8 o'] }, con: { ai: 'muctinh', x: 752, y: GHE, lon: 3.1, them: ['mieng 0 cuoi 1.2 hato 1.95 cuoi 6.1 o 8 o'] } },
    dien: [],
    sua(the, ta) {
      for (const [p, tre] of [[the.bo, 0], [the.con, 0.4]]) {
        anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
        const t = ta - tre, ngap = xung(t, 0.8, 1.6)
        if (t > 0.85 && t < 1.55) p.mat = 'chat'
        p.q -= 0.07 * ngap
        if (t > 2.4 && t < 3.15) { p.mat = 'vui' }
        if (ta > 5.0 && ta < 6.0) { p.gx = 0; p.gy = 0; p.q -= 0.02 }
        if (ta > 6.05) { p.mat = 'chat'; const g = tron1((ta - 6.05) / 0.5); p.rot = 9 * g + 1.5 * g * S(ta * 3.4); p.q += 0.05 * g }
      }
    },
    dung(x) {
      const Mb = x.vai.bo.m, Mc = x.vai.con.m, sau = lop(x, x.sau), ao = lop(x), T = [tay2(x), tay2(x), tay2(x), tay2(x)], chan = [tuTua(x, x.truoc, [7.4, 5.6, 2.6]), tuTua(x, x.truoc, [7.4, 5.6, 2.6])], toc = lop(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        let s = nen('#f7dcc4') + hop(420, 130, 610, 300, 12, '#bfe0f0', 'stroke="#c08a5a" stroke-width="16"') + net('M515 134V296', '#c08a5a', 10) + gach(930, '#cf9d73', '#a8764e')
        // Ghế dài.
        s += net('M150 640V930M874 640V930', '#8a5a3a', 34) + [628, 700].map((Y) => hop(112, Y - 26, 912, Y + 26, 14, '#c4813f', VT)).join('') + hop(96, GHE - 26, 928, GHE + 30, 16, '#a9672e', VT) + net(`M178 ${GHE + 32}V944M846 ${GHE + 32}V944`, '#8a5a3a', 40)
        sau(mo(h, s))
        ao(mo(h, theo(Mc, the.con, aoMau(M.cham, mien('M-9-32L0-21L9-32Z', '#fffdf6') + mien('M-3-27H3L5-12L0-7L-5-12Z', M.son)))))
        const nhay = ta > 5.15 && ta < 6.0 ? (S((ta - 5.15) * 18) > 0 ? 1 : 0) : 0
        let c = '', o = ''
        ;[[the.bo, Mb, -128, 0, 0], [the.con, Mc, -108, 0.4, 2]].forEach(([p, m, dinh, tre, k], i) => {
          const t = ta - tre
          // Sợi tóc vểnh và nốt ruồi.
          const lac = 3 * S(t * 3), d = `M1 ${dinh + 5}C-2 ${dinh - 7} ${f(6 + lac)} ${dinh - 17} ${f(13 + lac)} ${dinh - 11}C${f(17 + lac)} ${dinh - 6} ${f(11 + lac)} ${dinh - 2} ${f(8 + lac)} ${dinh - 6}`
          c += theo(m, p, net(d, nhay ? '#fffdf6' : GIAY, nhay ? 9 : 6.6) + net(d, nhay ? '#e2231a' : 'var(--muc)', nhay ? 5 : 3.6) + cham(17, i ? -38 : -41, 3.8, '#e8a06a', 'stroke="#fffdf6" stroke-width="1.200"'))
          // Gãi bụng, vắt chân.
          const gai = tron1((t - 2.4) / 0.2) * (1 - tron1((t - 3.2) / 0.2))
          if (gai > 0.01) chuyen(T[k + 1], m, p, 1, gai, m.raSan(p, [48, -12]), m.raSan(p, [12 + 2 * S(t * 26), -20 + 6 * S(t * 26)])); else thaTua(T[k + 1], m, p, 1)
          thaTua(T[k], m, p, -1)
          const vat_ = tron1((t - 4.0) / 0.35)
          chan[i](m, p, [20, -14], tron2([30, -2], [6, 8], vat_), tron2([24, -2], [-30, -20], vat_), vat_ > 0.02 ? 1 : 0)
        })
        toc(mo(h, c))
        // Khung ảnh nối hai mặt.
        const kh = nay((ta - 5.0) / 0.3) * (1 - tron1((ta - 5.95) / 0.2))
        if (kh > 0.02) {
          const F = [[Mb, the.bo, -52], [Mc, the.con, -44]].map(([m, p, y]) => { const [X, Y] = m.raSan(p, [0, y]); return [X, Y, 37 * m.s, 28 * m.s] })
          for (const [X, Y, w, hh] of F) o += G(X, Y, 0, kh, hop(-w, -hh, w, hh, 30, 'none', 'stroke="#fffdf6" stroke-width="24"') + hop(-w, -hh, w, hh, 30, 'none', 'stroke="#e8a514" stroke-width="14"'))
          const d = `M${f(F[0][0] + F[0][2])} ${f(F[0][1])}L${f(F[1][0] - F[1][2])} ${f(F[1][1])}`
          o += mo(kh, net(d, '#fffdf6', 24) + net(d, '#e8a514', 14))
        }
        if (ta > 6.3) for (const [m, p] of [[Mb, the.bo], [Mc, the.con]]) { const [X, Y] = m.raSan(p, [32, -110]); for (let i = 0; i < 2; i++) { const u = ((ta - 6.3) * 0.75 + i / 2) % 1, a = X + 20 + 70 * u, b = Y - 130 * u, k = 14 + 20 * u; o += mo(Math.min(1, (1 - u) * 2.5) * kep((ta - 6.3 - i * 0.4) / 0.2), net(`M${f(a - k)} ${f(b - k)}h${f(2 * k)}l${f(-2 * k)} ${f(2 * k)}h${f(2 * k)}`, '#2f5f9e', 12)) } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 准: cưa đúng vạch, tấm ván khít không hở một ly ================= */
  const VAN_W = 320, VAN_H = 112, KHE = [660, 822]
  NHAN_VAT.tamvan48 = vat('Tấm ván', VAN_W, VAN_H, `M${-VAN_W / 2} ${-VAN_H}L${VAN_W / 2} ${-VAN_H}L${VAN_W / 2} 0L${-VAN_W / 2} 0Z`, { x: 0, y: -60, to: 0 }, () => [], { mau: { mau: '#e3a95c' } })
  const vanGo = (x0, x1) => net(`M${x0 + 26} -80Q${(x0 + x1) / 2} -96 ${x1 - 30} -78M${x0 + 40} -44Q${(x0 + x1) / 2} -28 ${x1 - 24} -42`, '#b87a34', 7) + cham(x0 + 30, -26, 9, '#8a5a2a')
  const kien = (X, Y, k, t) => G(X, Y, 0, k, net('M-30 14l-12 16M-6 16l-2 18M18 14l12 16M38-26q10-26 28-22M22-30q-4-24 12-32', M.muc, 7) + `<ellipse cx="-34" cy="2" rx="26" ry="21" fill="#c9402e" stroke="#fffdf6" stroke-width="5"/>` + cham(-4, 4, 17, '#c9402e', 'stroke="#fffdf6" stroke-width="5"') + cham(28, -8, 27, '#c9402e', 'stroke="#fffdf6" stroke-width="5"') + mat2(30, -12, 11, 9, { gx: 0.8, kieu: t }))
  CANH.准 = {
    lon: 1, dat: 800, D: 8,
    vai: { muc: { ai: 'muctinh', x: 226, y: 752, lon: 3.4, them: ['mieng 0 ngang 1.8 bi 3.0 ngang 3.85 cuoito 4.9 cuoi 5.3 ha 5.9 cuoi'] }, van: { ai: 'tamvan48', x: 262, y: 958, lon: 1 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, v = the.van; anTay(p, 'T'); anTay(p, 'P'); v.dat = 0
      const u = tron1((ta - 3.05) / 0.7)
      toiCho(v, vai.van.m, tron(262, KHE[0], u), tron(958, KHE[1] + VAN_H / 2, u) - 190 * S(PI * u))
      v.q += 0.1 * rung(ta, 3.76, 26, 9)
      p.gx = ta < 3.1 ? 0.7 : 0.9; p.gy = ta < 5.8 ? 0.8 : -0.4
      if (ta > 1.8 && ta < 3.0) p.dy += 1.6 * S(ta * 22)
      if (ta > 3.85 && ta < 4.9) p.mat = 'vui'
      if (ta > 6.6) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mv = x.vai.van.m, sau = lop(x, x.sau), tren = lop(x), cua = lop(x), T = [tay2(x), tay2(x)], nam_ = lop(x), ve = lop(x)
      const idc = maId('k'), cp = el(x.truoc, 'clipPath', { id: idc }); el(cp, 'circle', { cx: 0, cy: 0, r: 176 })
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, v = the.van, [X0, X1, Y0, Y1] = [KHE[0] - VAN_W / 2, KHE[0] + VAN_W / 2, KHE[1] - VAN_H / 2, KHE[1] + VAN_H / 2]
        // Sàn gỗ có một ô hở.
        let s = nen('#cfe4ee') + net('M90 180h140M720 140h160M400 280h100', '#b6d4e2', 16) + hop(-20, 660, 1044, 1044, 0, '#d69d5e') + net('M-20 660H1044', '#8a5a30', 12)
        s += net(`M-20 ${Y0}H1044M-20 ${Y1}H1044M-20 ${Y1 + 112}H1044`, '#a9723c', 7) + net(`M250 660v106M930 660v106M110 ${Y0}v112M${X0 - 2} ${Y0}v112M${X1 + 2} ${Y0}v112M470 ${Y1}v112M820 ${Y1}v112`, '#a9723c', 7)
        s += hop(X0, Y0, X1, Y1, 0, '#2a1d14') + net(`M${X0} ${Y0 + 12}H${X1}`, '#4a3626', 16)
        sau(mo(h, s))
        const daCua = ta > 2.95, khit = ta > 3.75
        // Đoạn ván thừa rơi ra, vạch đỏ, hai cục kê.
        const [vx, vy] = Mv.raSan(v, [0, 0])
        let t_ = theo(Mv, v, vanGo(-VAN_W / 2, VAN_W / 2))
        const roi = tron1((ta - 2.95) / 0.4)
        t_ += `<g transform="translate(${f(262 + VAN_W / 2 + 50 * roi)} ${f(958 + 34 * roi)}) rotate(${f(24 * roi)})">${hop(0, -VAN_H, 88, 0, 0, '#e3a95c', VT)}${net('M14-76H70M22-38H66', '#b87a34', 7)}</g>`
        if (!daCua) t_ += net(`M${262 + VAN_W / 2} ${958 - VAN_H - 8}V${966}`, '#e2231a', 11)
        tren(mo(h * tron1((ta - 0.2) / 0.25), t_))
        // Thước dây đo ô hở.
        const keo = tron1((ta - 0.55) / 0.4), thu = tron1((ta - 1.6) / 0.25), dai = keo * (1 - thu)
        let o = ''
        if (dai > 0.01) {
          const den_ = X0 + VAN_W * dai
          o += hop(X0, Y0 - 62, den_, Y0 - 14, 6, '#ffd23c', VT) + net([1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (X0 + i * 32 < den_ - 8 ? `M${X0 + i * 32} ${Y0 - 58}v${i % 2 ? 14 : 24}` : '')).join('') || 'M0 0', M.muc, 6) + net(`M${X0} ${Y0 - 76}V${Y0 + 4}M${f(den_)} ${Y0 - 76}V${Y0 + 4}`, '#e2231a', 9)
        }
        const soRa = nay((ta - 0.98) / 0.3) * (1 - tron1((ta - 1.7) / 0.2))
        o += G(KHE[0], Y0 - 152, 0, soRa, hop(-78, -52, 78, 52, 18, '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + so(0, 0, '32', 76))
        // Cưa theo vạch đỏ.
        const cuaV = tron1((ta - 1.7) / 0.25) * (1 - tron1((ta - 3.0) / 0.2)), len_ = 34 * S(ta * 15), CX = 262 + VAN_W / 2 + 2, CY = 884 + len_ + 36 * tron1((ta - 2.0) / 0.9)
        cua(mo(h * cuaV, G(CX, CY, -62, 1, mien('M-22-30L20-30L12 130L-14 130Z', '#c9d2d8', VT) + net([0, 1, 2, 3, 4, 5, 6].map((i) => `M20 ${-22 + i * 21}l12 10l-13 9`).join(''), '#8d9aa4', 7) + hop(-34, -84, 30, -28, 18, '#c0442e', VT) + cham(-2, -56, 11, '#8a2f1f'))))
        const cam = [CX - 56, CY - 40]
        const coThuoc = tron1((ta - 0.4) / 0.25) * (1 - tron1((ta - 1.65) / 0.15))
        const bung = xung(ta, 4.95, 5.55), cham_ = [X1 - 60 + 40 * (1 - bung), Y0 + 40 - 90 * (1 - bung)]
        let c = ''
        if (cuaV > 0.01) { chuyen(T[1], Mm, p, 1, cuaV, [430, 760], cam); c += mo(cuaV, cuon(cam[0], cam[1], 40, Mm)) }
        else if (coThuoc > 0.01) chuyen(T[1], Mm, p, 1, coThuoc, [392, 712], [X0 + VAN_W * dai * 0 + 6, Y0 - 40])
        else if (ta > 4.85 && ta < 5.75) chuyen(T[1], Mm, p, 1, tron1((ta - 4.85) / 0.15) * (1 - tron1((ta - 5.55) / 0.2)), [440, 690], [X0 + 36 + 26 * (1 - bung), Y0 - 6 - 50 * (1 - bung)])
        else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        nam_(mo(h, c))
        if (ta > 2.0 && ta < 2.95) for (let i = 0; i < 8; i++) { const u = (ta * 3 + i / 8) % 1; o += cham(f(CX - 20 + (i % 2 ? 1 : -1) * 60 * u + 20), f(956 - 20 + 76 * u * u - 26 * u), f(9 * (1 - u) + 3), '#f2c98a', 'stroke="#a9723c" stroke-width="3"') }
        // Khít "cạch": viền sáng, tích xanh.
        if (khit) {
          const u = tron1((ta - 3.78) / 0.3)
          o += mo(u * (0.8 + 0.2 * S(ta * 6)), hop(X0, Y0, X1, Y1, 4, 'none', 'stroke="#fff6a0" stroke-width="16"'))
          if (ta < 4.15) { const a = kep((4.15 - ta) / 0.25); o += mo(a, net(`M${X0 - 26} ${Y0 - 20}l-38 -30M${X1 + 26} ${Y0 - 20}l38 -30M${X0 - 26} ${Y1 + 20}l-38 30M${X1 + 26} ${Y1 + 20}l38 30M${KHE[0]} ${Y0 - 26}v-46`, '#f2a81a', 17)) }
          o += tichXanh(KHE[0], Y0 - 170, 0.82 * nay((ta - 3.95) / 0.35) * (1 - tron1((ta - 5.6) / 0.2)))
          o += chumSao([[X0 - 40, Y0 - 70, 32], [X1 + 50, Y0 - 40, 40]], ta, tron1((ta - 4.0) / 0.3) * (1 - tron1((ta - 5.6) / 0.2)), '#f2a81a')
        }
        if (ta > 5.05 && ta < 5.55) o += net(`M${X0 + 80} ${Y0 - 30}v-26M${X0 + 116} ${Y0 - 20}l18 -20`, M.muc, 9)
        // Phóng to đường ghép: con kiến không chui lọt.
        const pt = nay((ta - 5.8) / 0.4)
        if (pt > 0.02) {
          const LX = 668, LY = 350
          o += mo(kep(pt), net(`M${X0} ${Y0}L${LX - 160} ${LY + 90}M${X0 + 6} ${Y0 + 6}L${LX + 130} ${LY + 132}`, '#fffdf6', 10)) + cham(X0, KHE[1], 34 * kep(pt), 'none', 'stroke="#fffdf6" stroke-width="10"')
          const buoc = moc(ta, [[6.0, -148], [6.5, -30], [6.68, -68], [6.95, -30], [7.15, -54], [8, -52]]), cham_2 = xung(ta, 6.45, 6.7) + xung(ta, 6.9, 7.1)
          let r = hop(-200, -200, 0, 200, 0, '#d69d5e') + hop(0, -200, 200, 200, 0, '#e3a95c') + net('M-180-90Q-90-116-16-88M-170 110Q-90 90-14 112M18-104Q100-80 182-110M16 96Q96 124 180 92', '#a9723c', 11) + net('M0-190V190', '#6b4320', 9)
          r += kien(buoc, 24 - 6 * Math.abs(S(ta * 18)), 1.12, ta > 7.1 ? 'nham' : 'tron') + (cham_2 > 0.1 ? net('M6-20l26-18M8 14h30M6 46l26 18', '#e2231a', 10) : '')
          o += G(LX, LY, 0, pt, `<g clip-path="url(#${idc})">${r}</g>` + cham(0, 0, 176, 'none', 'stroke="#fffdf6" stroke-width="30"') + cham(0, 0, 176, 'none', 'stroke="#2f5f9e" stroke-width="16"'))
        }
        ve(mo(h, o))
      }
    },
  }
}
