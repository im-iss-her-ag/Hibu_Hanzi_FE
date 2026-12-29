/* CHỮ TRỪU TƯỢNG · 43. Mong muốn, ý chí, suy xét   (giao-viec-19.md)
   Mẻ 5: 努 奋 劲 忍 耐 决 豫 虑 敏. Hàm nhỏ ở đầu chép từ tt-43.js. */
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

  /* ---------- Hàm riêng của mẻ 5 ---------- */
  /** Tua vẽ tự do trong toạ độ của một nhân vật: gốc A, điểm uốn B, chót c. */
  const tuTua = (x, cha = x.truoc, rong = [4, 2.7, 1.8]) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(...rong)
    const ve = (m, p, A, B, c, z = 1) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return; g.style.opacity = r2(MO)
      const t = (q) => [tron(A[0], q[0], z), tron(A[1], q[1], z)], C_ = t(c), B_ = t(B)
      d.setAttribute('d', khucTua(A, B_, C_, w)); v.setAttribute('d', khucTua(A, B_, C_, w, 0.2, 1)); g.setAttribute('transform', matrix(m.maTran(p)))
    }
    ve.d = d
    return ve
  }
  const may = (x, y, k) => G(x, y, 0, k, hop(-76, -12, 76, 30, 20, '#fffdf6') + cham(-30, -12, 38, '#fffdf6') + cham(22, -26, 50, '#fffdf6') + cham(60, -2, 28, '#fffdf6'))

  /* ================= 努: ba lần leo dây, lần sau cao hơn ================= */
  const NO_H = [940, 790, 638, 540]
  const noY = (t) => moc(t, [[0.5, 940], [1.1, 790], [1.3, 790], [1.55, 940], [2.0, 940], [2.75, 638], [2.95, 638], [3.2, 940], [3.8, 940], [4.15, 862], [4.35, 862], [4.7, 748], [4.9, 748], [5.2, 655], [5.35, 655], [5.65, 540]])
  const noTuot = (t) => (t > 1.3 && t < 1.57) || (t > 2.95 && t < 3.22)
  CANH.努 = {
    lon: 1, dat: 940, D: 8.8,
    vai: { muc: { ai: 'muctinh', x: 512, lon: 2.8, them: ['mieng 0 cuoi 1.3 o 1.9 cuoi 2.95 o 3.4 rang 5.8 cuoito 8.8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, Y = noY(ta), tren = Y < 930, du = muot((ta - 6.0) / 0.4)
      toiCho(p, m, 512, Y); p.dat = 0
      anTay(p, 'T'); anTay(p, 'P')
      if (noTuot(ta)) { p.mat = 'hoang'; p.q -= 0.14; p.gy = -1 }
      for (const t of [1.55, 3.2]) p.q += 0.2 * rung(ta, t, 17, 6)
      const phong = khoang(ta, 3.22, 3.75, 0.12); p.q += 0.13 * phong
      if (phong > 0.3) { p.mat = 'chat'; p.chan = (i, c) => [c[0] * (1 + 0.35 * phong), c[1]] }
      if (ta > 3.6 && ta < 3.8) p.mat = 'chat'
      if (ta > 3.8 && ta < 5.75) { p.mat = (ta % 0.55) < 0.3 ? 'chat' : null; p.gy = -0.8; p.q += 0.04 * S(ta * 11); p.rot += 3 * S(ta * 8) }
      if ((ta > 0.5 && ta < 1.3) || (ta > 2 && ta < 2.95)) { p.gy = -1; p.q += 0.05 * S(ta * 18); p.rot += 4 * S(ta * 14) }
      if (ta >= 5.75) p.mat = 'vui'
      if (du > 0) { const a = S((ta - 6.0) * 3.4) * du; p.dx += (70 * a) / m.s; p.dy -= (14 * a * a) / m.s; p.rot += -12 * a }
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, T = [tuTua(x), tuTua(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, Y = noY(ta)
        let s = nen('#e9d7b4') + hop(-20, 940, 1044, 1044, 0, '#b98a58') + net('M-20 942H1044', '#8a5a34', 10)
        for (let y = 130, i = 0; y < 900; y += 110, i++) s += net(`M-20 ${y}H1044`, '#d6bf96', 7) + [0, 1, 2, 3, 4, 5].map((k) => net(`M${k * 200 + (i % 2) * 100} ${y}v110`, '#d6bf96', 7)).join('')
        s += hop(150, 926, 874, 990, 24, '#3b8279') + hop(-20, -20, 1044, 56, 0, '#7d4f28') + net('M-20 58H1044', '#5c3a1c', 10)
        // Vạch đỏ đánh dấu độ cao từng lần leo.
        for (const [t, y, so_] of [[1.1, 476, 1], [2.75, 324, 2], [5.65, 226, 3]]) { const u = kep((ta - t) / 0.25); if (u > 0) s += `<path d="M360 ${y}H${f(360 - 240 * u)}" fill="none" stroke="${M.son}" stroke-width="14" stroke-linecap="round" stroke-dasharray="26 22"/>` + G(78, y, 0, nay((ta - t) / 0.3), cham(0, 0, 40, '#fffdf6', `stroke="${M.son}" stroke-width="9"`) + so(0, 0, so_, 56, M.son)) }
        // Dây thừng.
        const lac = ta > 6 ? 70 * S((ta - 6.0) * 3.4) * muot((ta - 6) / 0.4) : 0
        const day = `M512 58Q${f(512 + lac * 0.4)} ${f(Y - 240)} ${f(512 + lac)} ${f(Math.min(960, Y - 60))}Q${f(512 + lac * 0.8)} 920 512 966`
        s += net(day, '#a8763c', 28) + `<path d="${day}" fill="none" stroke="#e0b878" stroke-width="12" stroke-dasharray="10 14"/>`
        s += bong(512, 940, 130 * muot(ta / 0.5) * kep(1 - (940 - Y) / 700), '#3a2a10', 0.3)
        for (let i = 0; i < 3; i++) { const u = (ta - 5.85 - i * 0.22) / 0.9; if (u > 0 && u < 1) { const r = 90 + 330 * u; s += mo(1 - u, `<path d="M${f(512 - r)} 130A${f(r)} ${f(r)} 0 0 0 ${f(512 + r)} 130" fill="none" stroke="#f2b632" stroke-width="${f(26 * (1 - u * 0.5))}" stroke-linecap="round"/>`) } }
        sau(mo(h, s))
        // Chuông vàng.
        const boong = ta > 5.8 ? 22 * S((ta - 5.8) * 13) * Math.exp(-(ta - 5.8) * 1.1) : 0
        let o = G(512, 60, boong, 1, net('M0 0V22', M.muc, 10) + mien('M-58 112C-58 36-34 18 0 18C34 18 58 36 58 112L74 126H-74Z', '#f2b632', `stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"`) + net('M-52 108H52', '#c8842a', 10) + cham(0, 136, 17, '#c8842a', `stroke="#fffdf6" stroke-width="5"`) + net('M-28 60Q-26 40-6 36', '#fffdf6', 9))
        // Tua bám dây: hai tua vòng ngoài đầu, không qua mặt.
        const bam = (ta > 0.4 && ta < 1.33) || (ta > 1.9 && ta < 2.98) || (ta > 3.7), cham_ = muot((ta - 5.6) / 0.2), k = (i) => (Math.floor(ta * (ta > 3.7 ? 3.2 : 6)) % 2 === i ? 8 : -8) * (ta < 5.6 ? 1 : 0)
        const xaRoi = [1.33, 2.98].map((t) => khoang(ta, t, t + 0.3, 0.07)).reduce((a, b) => a + b, 0)
        for (const [i, b] of [[0, -1], [1, 1]]) {
          const A = [21 * b, -38]
          if (xaRoi > 0.05) T[i](Mm, p, A, [48 * b, -74], [52 * b, -112 + 6 * S(ta * 30 + i)], xaRoi)
          else if (i === 1 && cham_ > 0) T[i](Mm, p, A, [tron(76, 72, cham_), tron(-92, -104, cham_)], [tron(2, 4, cham_), tron(-136 + k(i), Math.max(-148, (170 - Y) / Mm.s), cham_)], 1)
          else T[i](Mm, p, A, [76 * b, -92], [2 * b, -136 + k(i)], bam ? muot((ta - (ta < 1.5 ? 0.4 : ta < 3.1 ? 1.9 : 3.7)) / 0.15) : 0)
        }
        // Vệt tuột, mồ hôi, tiếng boong.
        if (noTuot(ta)) for (const X of [390, 430, 594, 634]) o += net(`M${X} ${f(Y - 380)}v${f(90 + (X % 70))}`, '#fffdf6', 12)
        o += toe(512, 940, (ta - 1.55) / 0.3, { n: 8, r: 90, d: 60, w: 12, mau: '#a8895f', g0: 180, g1: 360 }) + toe(512, 940, (ta - 3.2) / 0.3, { n: 8, r: 90, d: 60, w: 12, mau: '#a8895f', g0: 180, g1: 360 })
        if (ta > 3.9 && ta < 5.7) for (let i = 0; i < 4; i++) { const u = (ta * 1.7 + i / 4) % 1, b = i % 2 ? 1 : -1; const [hx, hy] = Mm.raSan(p, [b * 36, -80]); o += giot(hx + b * 60 * u, hy + 90 * u, 1.4 * (1 - u * 0.5)) }
        o += toe(512, 205, (ta - 5.8) / 0.4, { n: 10, r: 90, d: 70, w: 15, mau: '#f2a81a' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 奋: buộc băng trán, lửa bùng sau lưng ================= */
  const F_DINH = [[-380, -420], [-330, -250], [-260, -560], [-170, -400], [-80, -760], [30, -520], [130, -700], [210, -420], [290, -590], [350, -280], [400, -400]]
  const lua = (t, k, cao, rong, mau, pha_) => {
    let d = `M${f(512 - 390 * rong)} 1000`
    F_DINH.forEach(([x, y], i) => { const n = 1 + 0.1 * S(t * 11 + i * 2.1 + pha_), X = 512 + x * rong + 22 * S(t * 7 + i + pha_), Y = 960 + y * cao * n * k; d += `Q${f(X - 60 * rong)} ${f(960 + y * cao * k * 0.34)} ${f(X)} ${f(Y)}Q${f(X + 10)} ${f(960 + y * cao * k * 0.45)} ${f(512 + (x + 40) * rong)} ${f(960 + y * cao * k * 0.55)}` })
    return mien(d + `L${f(512 + 420 * rong)} 1000Z`, mau)
  }
  CANH.奋 = {
    lon: 1, dat: 944, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 512, lon: 5.1, them: ['mieng 0 bi 1.5 cuoi 2.9 cuoito 3.2 ha 4.4 cuoito 5.0 ha 5.6 cuoito 7.8'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, u = 1 - muot((ta - 1.2) / 0.35), nhun = khoang(ta, 3.2, 5.7, 0.15)
      anTay(p, 'T'); anTay(p, 'P')
      if (ta < 1.2) { p.gy = 1; p.nham = 0.55 }
      p.q += 0.14 * u; p.rot += -6 * u
      p.q += 0.1 * rung(ta, 1.6, 20, 7)
      for (const t of [2.2, 2.5]) { p.q += 0.1 * xung(ta, t, t + 0.22); p.dy += 3 * xung(ta, t, t + 0.22) }
      if (ta > 2.85) { p.mat = 'sao'; p.q -= 0.04 * muot((ta - 2.9) / 0.2) }
      p.q += 0.08 * S((ta - 3.2) * 11) * nhun; p.dy -= 9 * Math.abs(S((ta - 3.2) * 5.5)) * nhun
      if (ta >= 5.7) { p.q += -0.05 * xung(ta, 5.9, 6.4) + 0.015 * S(ta * 9) }
    },
    dung(x) {
      const nenL = lop(x, x.sau), Mm = x.vai.muc.m, bang = lop(x), T = [tuTua(x), tuTua(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, no = nay((ta - 2.9) / 0.45), am = muot((ta - 2.85) / 0.3)
        let s = nen(pha(pha('#b9c0c8', '#cfd8d8', muot((ta - 1.3) / 0.4)), '#8a2f20', am))
        if (ta > 2.9) s += lua(ta, no, 1.12, 1.12, '#e8542a', 0) + lua(ta, no, 0.86, 0.92, '#f8932a', 2) + lua(ta, no, 0.6, 0.72, '#ffd23c', 4)
        s += hop(-20, 944, 1044, 1044, 0, pha('#8f969e', '#5a2318', am)) + bong(512, 944, 200 * muot(ta / 0.5), '#000', 0.3)
        nenL(mo(h, s))
        // Băng đỏ trên trán, cao hơn mắt.
        const buoc = muot((ta - 1.35) / 0.25)
        let b = ''
        if (ta > 1.35) {
          const phat = ta > 3 ? 1 : 0.35, w1 = S(ta * (ta > 3 ? 17 : 6)) * 7 * phat, w2 = S(ta * (ta > 3 ? 15 : 5) + 2) * 8 * phat, duoi = muot((ta - 1.6) / 0.25)
          let g = ''
          if (duoi > 0.05) g += mien(`M26-74Q${f(38 * duoi + 10)} ${f(-84 + w1)} ${f(26 + 34 * duoi)} ${f(-82 - w1)}L${f(26 + 30 * duoi)} ${f(-72 - w1)}Q${f(34 * duoi + 14)} ${f(-74 + w1)} 26-68Z`, M.son, `stroke="#fffdf6" stroke-width="1.400"`) + mien(`M26-70Q${f(36 * duoi + 10)} ${f(-64 + w2)} ${f(26 + 30 * duoi)} ${f(-56 + w2)}L${f(26 + 22 * duoi)} ${f(-50 + w2)}Q${f(30 * duoi + 14)} ${f(-60 + w2)} 25-64Z`, '#a8271c', `stroke="#fffdf6" stroke-width="1.400"`)
          g += mien(`M-28-79Q0-73 28-79L29-68Q0-62-29-68Z`, M.son, `stroke="#fffdf6" stroke-width="1.400" stroke-linejoin="round"`) + cham(27, -72, 6, M.son, `stroke="#fffdf6" stroke-width="1.400"`)
          b = `<g transform="${matrix(Mm.maTran(p))}"><g transform="translate(0 ${f(-44 * (1 - buoc))})">${mo(buoc, g)}</g></g>`
        }
        bang(mo(h, b))
        // Hai tua: buộc băng, vỗ ngực, giơ cao.
        const buocT = khoang(ta, 1.25, 1.75, 0.1), vo = [xung(ta, 2.05, 2.35), xung(ta, 2.35, 2.65)], len1 = muot((ta - 2.85) / 0.2), len2 = muot((ta - 5.9) / 0.25), no_ = khoang(ta, 2.0, 2.7, 0.1)
        for (const [i, b_] of [[0, -1], [1, 1]]) {
          const A = [21 * b_, -36], cao = i === 1 ? len1 : len2
          if (buocT > 0.05) T[i](Mm, p, A, [52 * b_, -58], [28 * b_, -74], buocT)
          else if (no_ > 0.05) { const u = vo[i]; T[i](Mm, p, A, [tron(46, 36, u) * b_, -18], [tron(40, 7, u) * b_, tron(-34, -22, u)], no_) }
          else if (cao > 0.02) T[i](Mm, p, A, [52 * b_, -58], [(46 + 3 * S(ta * 12 + i)) * b_, -118 - 5 * Math.abs(S(ta * 5.5))], cao)
          else T[i](Mm, p, A, [34 * b_, -20], [36 * b_, -6], 1)
        }
        let o = ''
        o += toe(...Mm.raSan(p, [27, -74]), (ta - 1.6) / 0.35, { n: 8, r: 50, d: 70, w: 13, mau: M.son })
        for (const t of [2.2, 2.5]) o += toe(512, 830, (ta - t) / 0.28, { n: 8, r: 110, d: 60, w: 13, mau: '#f2b632' })
        if (ta > 3) for (let i = 0; i < 16; i++) { const u = (ta * 0.9 + i / 16) % 1, X = 90 + ((i * 263) % 860); o += cham(f(X + 24 * S(u * 9 + i)), f(940 - 800 * u), f(11 * (1 - u)), '#ffd23c') }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 劲: gồng hết sức vặn nắp lọ ================= */
  const J_X = 728
  const lLo = () => mien(hopTron(-146, -318, 146, 0, 50), '#d9eef0', `stroke="#7fa4ae" stroke-width="10"`) + hop(-112, -344, 112, -306, 8, '#d9eef0', `stroke="#7fa4ae" stroke-width="8"`) + mien(hopTron(-126, -236, 126, -14, 32), '#d8e79a')
    + [[-84, -12], [-30, 8], [30, -6], [86, 10]].map(([X, g], i) => `<g transform="translate(${X} -108) rotate(${g})">${mien(hopTron(-24, -100, 24, 96, 24), i % 2 ? '#4f8a3c' : '#5f9e46', `stroke="#38662c" stroke-width="5"`)}${[[-6, -60], [8, -20], [-8, 30], [6, 66]].map(([a, b]) => cham(a, b, 5, '#38662c')).join('')}</g>`).join('') + net('M-122-60V-264', '#fffdf6', 14)
  NHAN_VAT.lodua43 = vat('Lọ dưa', 292, 344, hopTron(-146, -340, 146, 0, 40), { x: 30, y: -270, to: 0 }, () => [{ lop: 'than', thu: 0, goc: [0, -160], ve: lLo(),
    song: (g, t) => { const e = g.lastChild?.tagName === 'g' ? g.lastChild : el(g, 'g'); sua1(e, mien(hopTron(-88, -306, 88, -238, 30), '#fffdf6') + mat2(0, -272, 36, 23, { gx: -0.9, gy: t > 3.8 && t < 4.4 ? -1 : 0, kieu: t > 1.7 && t < 3.6 ? 'tron' : t > 4.5 && t < 5.4 ? 'vui' : chop(t) })) } }], { mau: { mau: '#d9eef0' } })
  const nap = () => hop(-132, -42, 132, 36, 16, M.son, `stroke="#fffdf6" stroke-width="7"`)
  const lDo = (t) => muot((t - 1.6) / 1.7) * (1 - muot((t - 3.9) / 1.0))
  CANH.劲 = {
    lon: 1, dat: 940, D: 8,
    vai: { muc: { ai: 'muctinh', x: 290, lon: 5.1, them: ['mieng 0 cuoi 0.5 bi 1.6 rang 3.8 o 4.4 bi 5.0 ha 5.5 cuoi 5.9 ha 6.4 cuoi 6.9 ha 7.4 cuoito 8'] } , lo: { ai: 'lodua43', x: J_X, lon: 1.45 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, g = muot((ta - 1.6) / 0.4) * (1 - muot((ta - 3.8) / 0.12))
      anTay(p, 'T'); anTay(p, 'P')
      if (ta < 1.6) { p.gx = 1; p.gy = -0.4; p.rot += 3 * S(ta * 9) * khoang(ta, 0.5, 1.4, 0.1) }
      if (g > 0.2) { p.mat = 'chat'; p.dx += 2.2 * S(ta * 48) * lDo(ta); p.q += 0.05 * lDo(ta); p.rot += -7 * g }
      if (ta >= 3.8 && ta < 4.9) { p.gy = -1; p.gx = ta < 4.2 ? 0.8 : 0; p.mat = ta > 4.4 ? null : 'tron' }
      p.q += 0.16 * rung(ta, 4.4, 17, 5) + 0.03 * S(ta * 5) * khoang(ta, 4.6, 5.2, 0.2)
      if (ta > 5.4) p.mat = (ta % 1) < 0.55 ? 'vui' : null
      const l = the.lo; l.q += 0.05 * rung(ta, 3.8, 18, 6) + 0.012 * S(ta * 40) * g
    },
    dung(x) {
      const defs = el(x.sau, 'g'), idg = maId('gong'), sau = lop(x, x.sau), Mm = x.vai.muc.m, Ml = x.vai.lo.m, om = tuTua(x), van = tuTua(x), dua = lop(x), an = tuTua(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, do_ = lDo(ta)
        // Người đỏ dần từ chân lên.
        const muc = do_ > 0.01 ? `url(#${idg})` : 'var(--muc)'
        sua1(defs, do_ > 0.01 ? `<linearGradient id="${idg}" gradientUnits="userSpaceOnUse" x1="0" y1="6" x2="0" y2="-124"><stop offset="0" stop-color="#e2321f"/><stop offset="${r2(do_ * 0.95)}" stop-color="#e2321f"/><stop offset="${r2(Math.min(1, do_ * 0.95 + 0.14))}" stop-color="#1d1a16"/></linearGradient>` : '')
        if (Mm.ink.cuF !== muc) { Mm.ink.cuF = muc; Mm.ink.setAttribute('fill', muc); for (const t of [om, van, an]) t.d.setAttribute('fill', muc) }
        sau(mo(h, nen('#f8e6c6') + hop(-20, 940, 1044, 1044, 0, '#c98f55') + net('M-20 940H1044', '#8a5a34', 12) + bong(290, 940, 205 * muot(ta / 0.5), '#5a3a1c', 0.25) + bong(J_X, 940, 250 * muot(ta / 0.5), '#5a3a1c', 0.25)))
        // Hai tua: một ôm thân lọ ở dưới miệng, một vặn nắp.
        const [ax, ay] = Ml.raSan(the.lo, [-118, -76]), [nx, ny] = Ml.raSan(the.lo, [-102, -362]), nac = Math.floor(kep((ta - 1.8) / 1.9) * 6)
        const vao = muot((ta - 0.35) / 0.3)
        om(Mm, p, [-16, -30], [14, 4], Mm.vaoRieng(p, [ax, ay]), vao * (1 - muot((ta - 4.6) / 0.3)))
        const vx = nx + 12 * S(ta * (ta > 1.6 ? 44 : 9)) * khoang(ta, 0.6, 3.7, 0.1)
        const buong = muot((ta - 3.8) / 0.15), dich = Mm.vaoRieng(p, [vx, ny])
        van(Mm, p, [21, -38], [tron(62, 44, buong), tron(-52, -18, buong)], [tron(dich[0], 38, buong), tron(dich[1], -4, buong)], vao * (1 - muot((ta - 4.0) / 0.2)))
        // Nắp: nhích từng nấc, "póc" bay lên, rơi úp lên đầu.
        let o = ''
        const [cx, cy] = Ml.raSan(the.lo, [0, -374])
        if (ta < 3.8) o += G(cx + 3 * S(ta * 44) * kep((ta - 1.8) * 3), cy - nac * 2.5, 0, 1.38, nap() + net([0, 1, 2, 3, 4, 5, 6].map((i) => { const X = -112 + (((i * 36 + nac * 13) % 224)); return `M${f(X)}-26V22` }).join(''), '#f08a80', 8))
        else {
          const u = kep((ta - 3.8) / 0.6), [hx, hy] = Mm.raSan(p, [0, -106])
          o += u < 1 ? G(tron(J_X, hx, u), tron(398, hy, u) - 220 * S(PI * u), 540 * u, tron(1.38, 1.15, u), nap()) : G(hx, hy, 180 + 9 * rung(ta, 4.4, 14, 4), 1.15, nap())
        }
        o += toe(cx, cy, (ta - 3.8) / 0.4, { n: 10, r: 120, d: 80, w: 15, mau: '#f2a81a' })
        // Hơi phụt hai bên đầu.
        if (ta > 2.0 && ta < 3.8) for (const b of [-1, 1]) for (let i = 0; i < 2; i++) { const u = (ta * 2.4 + i / 2 + (b + 1) / 8) % 1, [sx, sy] = Mm.raSan(p, [b * 36, -74]); o += mo((1 - u) * kep(do_ * 1.6), cham(f(sx + b * (16 + 90 * u)), f(sy - 30 * u), f(16 + 26 * u), '#fffdf6', `stroke="#b9ab93" stroke-width="5"`)) }
        if (ta > 4.7 && ta < 5.4) { const u = (ta - 4.7) / 0.7, [mx, my] = Mm.raSan(p, [-30, -38]); o += mo(1 - u, cham(f(mx - 60 * u), f(my), f(20 + 26 * u), '#fffdf6', `stroke="#b9ab93" stroke-width="5"`)) }
        ve(mo(h, o))
        // Quả dưa: lấy từ lọ, đưa ngang tới khoé miệng.
        const lay = muot((ta - 5.0) / 0.45)
        let d = ''
        if (ta > 5.0) {
          const [mx, my] = Mm.raSan(p, [11, -39]), X = tron(J_X - 40, mx, lay), Y = tron(410, my, lay) - 90 * S(PI * lay), dai = 214 - 24 * [5.6, 6.6, 7.5].filter((t) => ta > t).length
          d = G(X, Y, 6 + 8 * (1 - lay), 1, mien(hopTron(0, -32, dai, 32, 31), '#5f9e46', `stroke="#fffdf6" stroke-width="7"`) + (dai < 214 ? net('M4-22q16 12 0 22q16 12 0 22', '#d8e79a', 11) : '') + [[40, -10], [80, 12], [118, -8]].map(([a, b]) => cham(a, b, 5, '#38662c')).join(''))
          an(Mm, p, [21, -34], [tron(40, 68, lay), -4], Mm.vaoRieng(p, [X + dai - 34, Y + 22]), 1)
        } else an(Mm, p, [21, -34], [40, -10], [50, -30], 0)
        dua(mo(h, d))
      }
    },
  }

  /* ================= 忍: muỗi chích giữa mặt, vẫn đứng nghiêm ================= */
  const muoi = (x, y, k, no = 0, vay = 0, lat = 1) => G(x, y, 0, k, `<g transform="scale(${lat} 1)">` + net('M-8 8L-26 34M2 12L-2 40M10 10L24 34', M.muc, 4) + `<g transform="rotate(${f(vay)} 6 -4)">${mien('M4-4C10-44 46-52 44-30C42-14 20-4 4-4Z', '#cfe8ee', `stroke="${M.muc}" stroke-width="3" opacity=".92"`)}</g>`
    + E(12 + 6 * no, 2 + 6 * no, f(20 + 11 * no), f(11 + 9 * no), pha('#6f6a62', '#d8332a', no), `stroke="${M.muc}" stroke-width="3"`) + cham(-10, -2, 11, '#4a4640') + cham(-13, -5, 5, '#e2321f') + net('M-18 2L-34 20', M.muc, 5) + '</g>')
  /** Muỗi đậu chích: vòi cắm xuống (x, y), thân dựng lên, gọn giữa hai mắt. */
  const muoiDau = (x, y, k, no, vay) => G(x, y, 0, k, net('M-4-20L-18-4M0-18L-8 4M4-20L18-4', M.muc, 4) + [-1, 1].map((b) => `<g transform="rotate(${f(b * vay)} 0 -38)">${mien(`M0-36C${b * 26}-52 ${b * 24}-84 ${b * 12}-82C${b * 2}-76 0-52 0-36Z`, '#cfe8ee', `stroke="${M.muc}" stroke-width="3" opacity=".92"`)}</g>`).join('') + E(0, -48, f(10 + 7 * no), f(20 + 8 * no), pha('#6f6a62', '#d8332a', no), `stroke="${M.muc}" stroke-width="3"`) + cham(0, -24, 10, '#4a4640') + cham(-4, -26, 4, '#e2321f') + cham(4, -26, 4, '#e2321f') + net('M0-16V4', M.muc, 4))
  const nBay = (t) => moc(t, [[0.8, 0], [2.2, 1]])
  const NB = [[1090, 380], [800, 250], [250, 380], [200, 640], [420, 520], [760, 560], [830, 790], [620, 880], [512, 700]]
  /** Điểm trên đường bay của muỗi, u từ 0 tới 1 (đường cong qua các mốc). */
  const nDiem = (u) => { const n = NB.length - 1, x = kep(u) * n, i = Math.min(n - 1, Math.floor(x)), t = x - i, P = (k) => NB[Math.max(0, Math.min(n, k))]; return [0, 1].map((c) => { const p0 = P(i - 1)[c], p1 = P(i)[c], p2 = P(i + 1)[c], p3 = P(i + 2)[c]; return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t) }) }
  CANH.忍 = {
    lon: 1, dat: 988, D: 8,
    vai: { muc: { ai: 'linhgac', x: 512, lon: 4.5, them: ['mieng -43:0.9 0 cuoi 0.9 bi 5.7 o 6.2 bi 8'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, chiu = khoang(ta, 2.25, 5.55, 0.12)
      p.gx = 0; p.gy = 0; p.rot = 0
      if (ta > 0.9 && ta < 2.2) { const [mx] = nDiem(nBay(ta)); p.gx = Math.max(-1, Math.min(1, (mx - 512) / 300)) }
      if (chiu > 0.3) { p.mat = ta > 3.4 ? 'long' : 'hoang'; p.gx = 0.14 * S(ta * 41); p.gy = 0.5 + 0.1 * S(ta * 53); p.chan = (i, c) => [c[0] * (1 - 0.35 * chiu) + 2 * S(ta * 30 + i) * chiu, c[1] - 7 * chiu * (i % 2 ? 1 : 0.4)] }
      if (ta > 5.6 && ta < 6.2) { p.gx = 1; p.gy = -1 }
      p.q += -0.05 * xung(ta, 2.2, 2.6) - 0.03 * chiu
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#c9dbe4') + hop(-20, 560, 1044, 1044, 0, '#c4ae86') + net('M-20 560H1044', '#9c8660', 10)
        for (let y = 640, i = 0; y < 990; y += 90, i++) s += net(`M-20 ${y}H1044`, '#b09a72', 6) + [0, 1, 2, 3, 4, 5].map((k) => net(`M${k * 210 + (i % 2) * 105} ${y - 80}v80`, '#b09a72', 6)).join('')
        // Cổng thành hai bên.
        for (const X of [40, 844]) s += hop(X, 330, X + 140, 988, 6, '#b5503a') + hop(X - 26, 300, X + 166, 346, 10, '#3b8279') + mien(`M${X - 46} 306Q${X + 70} 200 ${X + 186} 306Z`, '#2f6a62')
        s += bong(512, 988, 240 * muot(ta / 0.5), '#3a2a10', 0.28)
        sau(mo(h, s))
        let o = ''
        const bay1 = ta > 0.8 && ta < 2.2, bay2 = ta > 5.6
        // Đường bay nét đứt.
        if (ta > 0.8 && ta < 2.6) { const u = nBay(ta), pts = []; for (let v = Math.max(0, u - 0.42); v <= u; v += 0.012) pts.push(nDiem(v)); if (pts.length > 2) o += mo(1 - muot((ta - 2.2) / 0.35), `<path d="M${pts.map((q) => `${f(q[0])} ${f(q[1])}`).join('L')}" fill="none" stroke="${M.muc}" stroke-width="7" stroke-linecap="round" stroke-dasharray="6 20"/>`) }
        // Chỗ chích sưng đỏ ở giữa mặt.
        const [bx, by] = Mm.raSan(p, [0, -58]), sung = muot((ta - 2.35) / 2.2)
        if (ta > 2.3) { const r = 8 + 13 * sung + 1.4 * S(ta * 9) * sung; o += `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(r)}" fill="#e2483c" stroke="#fffdf6" stroke-width="4"/>` + cham(f(bx - r * 0.3), f(by - r * 0.3), f(r * 0.18), '#ffd0c8') }
        // Muỗi.
        const vay = 24 * S(ta * 70), r = 8 + 13 * sung
        if (bay1) { const [mx, my] = nDiem(nBay(ta)), [nx] = nDiem(nBay(ta) + 0.02); o += muoi(mx, my, 1.35, 0, vay, nx < mx ? 1 : -1) }
        else if (ta >= 2.2 && !bay2) o += muoiDau(bx, by - r * 0.55 - 4, 0.95 + 0.1 * sung, sung, ta < 2.4 ? vay : 4 * S(ta * 3))
        else if (bay2) { const u = muot((ta - 5.6) / 1.1); if (u < 1) o += muoi(tron(bx, 1140, u * u), tron(by - 70, 200, Math.sqrt(u)) + 40 * S(u * 12) * u, 1.4, 1, vay, -1) }
        // Nước mắt trào hai bên má, mồ hôi hai bên trán.
        if (ta > 3.3 && ta < 5.8) for (const b of [-1, 1]) { const [ex, ey] = choMat(Mm, p, b), l = muot((ta - 3.3) / 1.2); o += net(`M${f(ex + b * 26)} ${f(ey + 20)}q${b * 20} ${f(60 * l)} ${b * 10} ${f(130 * l)}`, '#7cc4ea', 17); const u = (ta * 1.5 + (b + 1) / 4) % 1; o += giot(ex + b * (36 + 12 * u), ey + 40 + 150 * u, 1.6 * (1 - u * 0.4)) }
        if (ta > 2.8 && ta < 5.8) for (let i = 0; i < 4; i++) { const b = i % 2 ? 1 : -1, u = (ta * 0.9 + i / 4) % 1, [hx, hy] = Mm.raSan(p, [b * 30, -82]); o += mo(1 - u * u, giot(hx + b * (10 + 30 * u), hy + 130 * u, 1.3)) }
        // Giọt cuối.
        if (ta > 6.4) { const [ex, ey] = choMat(Mm, p, 1), u = muot((ta - 6.5) / 1.2); o += giot(ex + 24 + 10 * u, ey + 26 + 100 * u, 2.1 * nay((ta - 6.4) / 0.3)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 耐: ngồi câu qua nắng, trăng, tuyết ================= */
  const N_X = 238, N_Y = 728
  CANH.耐 = {
    lon: 1, dat: N_Y, D: 9,
    vai: { muc: { ai: 'muctinh', x: N_X, lon: 3.2, them: ['mieng 0 bi 5.4 o 5.9 ha 7.0 cuoito 9'] }, ca: { ai: 'conca', x: 560, y: 1300, lon: 3.3, rieng: 1 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc
      anTay(p, 'P'); if (ta > 7.0) anTay(p, 'T')
      p.q += 0.08
      if (ta < 5.4) { p.gx = 0.8; p.gy = 0.35; if ((ta + 0.9) % 2.3 < 0.12) p.nham = 1 }
      else if (ta < 5.8) { p.mat = 'tron'; p.gx = 1; p.gy = 0.5 }
      else if (ta < 7.0) { p.mat = 'chat'; p.rot += -12 * khoang(ta, 5.8, 6.6, 0.25); p.q += 0.06 * S(ta * 30) * khoang(ta, 5.8, 6.4, 0.1) }
      else { p.mat = 'vui'; p.q += 0.03 * S(ta * 8) }
      const c = the.ca, m = vai.ca.m, u = muot((ta - 5.8) / 0.8)
      toiCho(c, m, tron(820, 556, u), tron(1330, N_Y + 6, u) - 400 * S(PI * u)); c.hien = ta > 5.8 ? 1 : 0.001; c.dat = 0
      c.rot += u < 1 ? -60 * (1 - u) : 8 * S(ta * 13) * Math.exp(-(ta - 6.6) * 1.2)
      c.gx = -1; if (ta > 6.6 && ta < 7.4) c.mat = 'tron'; else if (ta > 7.4) c.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, Mc = x.vai.ca.m, can = lop(x), T = [tuTua(x), tuTua(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        // Trời đổi: trưa, hoàng hôn, đêm trăng, tuyết, nắng lại.
        const troi = moc(ta, [[0, 0], [1.3, 0], [1.75, 1], [2.3, 2], [2.9, 2], [3.3, 3], [4.1, 3], [4.6, 0], [9, 0]]), MAU = ['#bfe6f5', '#f4a45c', '#2c3562', '#b7c2d0'], i = Math.min(2, Math.floor(troi)), bau = pha(MAU[i], MAU[i + 1], troi - i)
        let s = nen(bau)
        const nang = (t0, t1, x0, y0, x1, y1) => { const u = kep((ta - t0) / (t1 - t0)); return ta >= t0 && ta <= t1 ? [tron(x0, x1, u), tron(y0, y1, u)] : null }
        const mt = nang(0.3, 2.0, 480, 160, 930, 620) ?? nang(4.2, 9.1, 520, 330, 700, 150)
        if (mt) s += cham(f(mt[0]), f(mt[1]), 74, pha('#ffd23c', '#ef6b32', kep((mt[1] - 250) / 300))) + [0, 1, 2, 3, 4, 5, 6, 7].map((k) => net(`M${f(mt[0] + 98 * C(k * PI / 4 + ta * 0.3))} ${f(mt[1] + 98 * S(k * PI / 4 + ta * 0.3))}L${f(mt[0] + 130 * C(k * PI / 4 + ta * 0.3))} ${f(mt[1] + 130 * S(k * PI / 4 + ta * 0.3))}`, '#ffd23c', 13)).join('')
        const trang = nang(2.0, 3.25, 520, 330, 780, 170)
        if (trang) s += cham(f(trang[0]), f(trang[1]), 74, '#fff4c2') + cham(f(trang[0] + 32), f(trang[1] - 20), 62, bau) + [[120, 100], [330, 220], [620, 90], [900, 300], [440, 360]].map(([a, b], k) => ngoiSao(a, b, 18 + 7 * S(ta * 9 + k), '#fff4c2')).join('')
        const tuyet = khoang(ta, 3.2, 4.4, 0.25)
        s += mien('M-20 700Q200 600 420 690Q700 590 1044 680V760H-20Z', pha(pha('#8fbf82', '#3c5a5e', kep(troi === 2 ? 1 : 0)), '#eef2f4', muot((ta - 3.3) / 0.5) * (1 - muot((ta - 4.3) / 0.4))))
        s += hop(-20, 744, 1044, 1044, 0, pha('#5a9fc8', '#27406e', kep(1 - Math.abs(troi - 2)))) + net([[520, 830], [880, 900], [700, 990], [120, 960], [330, 880]].map(([a, b], k) => `M${f(a + 16 * S(ta * 1.6 + k))} ${b}q22-14 44 0t44 0`).join(''), '#cfe8f4', 8)
        // Cầu gỗ.
        for (const X of [60, 300, 560]) s += hop(X, N_Y + 20, X + 40, 1044, 4, '#6d431f')
        s += hop(-20, N_Y - 4, 660, N_Y + 46, 10, '#b8773d', VN) + net([80, 200, 320, 440, 560].map((X) => `M${X} ${N_Y - 2}v44`).join(''), '#8a5a34', 7) + bong(N_X, N_Y, 130 * muot(ta / 0.5), '#3a2a10', 0.3)
        sau(mo(h, s))
        // Cần câu, dây, phao.
        const [hx, hy] = Mm.raSan(p, [46, -30]), keo = ta > 5.8 && ta < 6.7, giat = ta > 5.4 && ta < 5.8
        let c = ''
        if (ta < 7.0) {
          const tipX = 700 - (keo ? 90 * khoang(ta, 5.8, 6.7, 0.2) : 0), tipY = 330 - (keo ? 70 * khoang(ta, 5.8, 6.7, 0.2) : 0) + (giat ? 30 * S(ta * 40) : 0), gx = hx - 30, gy = hy + 14
          c += net(`M${f(gx)} ${f(gy)}Q${f((gx + tipX) / 2 + 30)} ${f((gy + tipY) / 2 - 60 + (keo ? -50 : 0))} ${f(tipX)} ${f(tipY)}`, '#8a5a34', 15)
          if (ta < 5.8) { const py = 790 + 5 * S(ta * 2.4) + (giat ? 44 * Math.abs(S((ta - 5.4) * 16)) : 0); c += net(`M${f(tipX)} ${f(tipY)}L790 ${f(py - 20)}`, '#fffdf6', 5) + cham(790, f(py), 30, M.son, `stroke="#fffdf6" stroke-width="7"`) + net('M790 ' + f(py - 30) + 'v-24', M.muc, 7) + mien(`M752 ${f(py + 8)}Q790 ${f(py + 26)} 828 ${f(py + 8)}V${f(py + 40)}H752Z`, pha('#5a9fc8', '#27406e', kep(1 - Math.abs(troi - 2)))) }
          else { const [cx, cy] = Mc.raSan(the.ca, [-58, -34]); c += net(`M${f(tipX)} ${f(tipY)}L${f(cx)} ${f(cy)}`, '#fffdf6', 5) }
        }
        can(mo(h, c))
        const cam = muot((ta - 0.2) / 0.3)
        T[0](Mm, p, [21, -36], [40, -18], [46, -30], cam * (1 - muot((ta - 7.0) / 0.2)))
        // Ôm cá: hai tua vòng quanh mình cá, đều ở dưới mặt mực.
        if (ta > 7.0) { const om = muot((ta - 7.0) / 0.3), [a1, b1] = Mc.raSan(the.ca, [-6, -26]), [a2, b2] = Mc.raSan(the.ca, [20, -48]); T[0](Mm, p, [21, -34], [44, -6], Mm.vaoRieng(p, [a1, b1 + 40]), om); T[1](Mm, p, [-12, -28], [6, 8], Mm.vaoRieng(p, [a1 - 60, b1 + 78]), om) } else T[1](Mm, p, [-12, -28], [6, 8], [30, -10], 0)
        let o = ''
        // Tuyết rơi, đọng thành mũ trên đầu.
        if (tuyet > 0) for (let k = 0; k < 40; k++) { const u = (ta * 0.55 + ((k * 37) % 40) / 40) % 1; o += mo(tuyet, cham(f((k * 263) % 1024 + 22 * S(ta * 2 + k)), f(u * 900 - 20), 9 + (k % 3) * 3, '#fffdf6')) }
        const mu = muot((ta - 3.35) / 0.8) * (1 - muot((ta - 4.35) / 0.3))
        if (mu > 0.02) { const [mx, my] = Mm.raSan(p, [0, -108]); o += G(mx, my + 8, 0, 1, `<g transform="scale(${r2(0.5 + 0.5 * mu)} ${r2(mu)})">${mien('M-76 30C-92-6-52-24-30-30C-26-66 30-70 36-32C62-28 92-8 74 30C50 14 30 40 6 24C-22 44-48 14-76 30Z', '#fffdf6', `stroke="#c3d2e0" stroke-width="7" stroke-linejoin="round"`)}</g>`) }
        // Chim đậu trên đầu.
        const den = muot((ta - 4.4) / 0.5), di = muot((ta - 5.4) / 0.35)
        if (ta > 4.4 && di < 1) { const [mx, my] = Mm.raSan(p, [2, -108]), X = tron(tron(1080, mx, den), 700, di), Y = tron(tron(160, my, den), -60, di), vo = den < 1 || di > 0 ? S(ta * 30) : 0
          o += G(X, Y, 0, 1, mien('M-34-22C-34-58 18-66 30-34C52-32 60-16 66-12C40 0-4 4-20-4C-30-10-34-16-34-22Z', '#e9822f', `stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"`) + mien('M-34-32L-56-24L-32-18Z', '#f2b632') + cham(-18, -34, 6, M.muc) + mien(`M-4-30Q22 ${f(-30 + 34 * vo)} 44-22Q22-6-4-30Z`, '#b9561f') + net('M-4 0v12M14 0v12', '#8a5a34', 5)) }
        o += toe(790, 800, (ta - 5.8) / 0.4, { n: 10, r: 40, d: 90, w: 13, mau: '#fffdf6', g0: 180, g1: 360 }) + toe(560, N_Y - 10, (ta - 6.6) / 0.35, { n: 8, r: 150, d: 60, w: 13, mau: '#f2b632', g0: 180, g1: 360 })
        for (let k = 0; k < 6; k++) { const u = (ta - 7.2 - k * 0.22) / 1.1; if (u > 0 && u < 1) o += tim(200 + 90 * k + 20 * S(u * 6 + k), 400 - 240 * u, 0.9 * Math.min(1, u * 4, (1 - u) * 3)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 决 / 豫: chung một ngã ba ================= */
  const NG_X = 512, NG_Y = 850
  /** Mũi tên chỉ đường: ben = -1 trái, 1 phải; sang 0…1 thì đỏ rực. */
  const bienDuong = (ben, y, sang) => `<g transform="translate(512 ${y}) scale(${ben} 1)">` + (sang > 0 ? mo(sang, mien('M-6-62H170V-98L290 0L170 98V62H-6Z', '#ffd23c')) : '') + mien('M6-42H166V-70L252 0L166 70V42H6Z', pha('#f8edd6', '#e2321f', sang), `stroke="${M.muc}" stroke-width="9" stroke-linejoin="round"`) + net('M40 0H170M150-18L174 0L150 18', pha('#8a5a34', '#fffdf6', sang), 14) + '</g>'
  /** Nền ngã ba. o: { trai, phai: độ sáng hai biển; mo: nhánh trái mờ đi 0…1 } */
  const ngaBa = ({ trai = 0, phai = 0, mo: moTrai = 0 } = {}) => nen('#cfe9f3') + may(150, 120, 1.1) + may(880, 90, 0.9) + mien('M-20 520Q180 420 420 500Q700 410 1044 490V1044H-20Z', '#8fc56a')
    + [[60, 560], [190, 500], [930, 540], [820, 600], [90, 760], [960, 800]].map(([a, b]) => hop(a - 8, b, a + 8, b + 46, 4, '#8a5a34') + cham(a, b - 12, 44, '#5f9448')).join('')
    + mien('M300 1044C360 930 392 860 396 790C330 700 200 600 40 500L150 466C300 540 440 640 512 712C584 640 724 540 874 466L984 500C824 600 694 700 628 790C632 860 664 930 724 1044Z', '#e3cd9c', `stroke="#c3a56c" stroke-width="10" stroke-linejoin="round"`)
    + mo(moTrai * 0.72, mien('M396 790C330 700 200 600 40 500L150 466C300 540 440 640 512 712Z', '#8fc56a'))
    + hop(496, 180, 528, 790, 8, '#8a5a34', `stroke="#fffdf6" stroke-width="6"`) + mo(1 - moTrai * 0.6, bienDuong(-1, 222, trai)) + bienDuong(1, 330, phai) + cham(512, 174, 24, '#f2b632', `stroke="#fffdf6" stroke-width="6"`)
  /** Dấu chân: hai vết tròn lệch nhau theo hướng đi g (độ). */
  const dauChan = (x, y, g, k, ben) => G(x, y, g, k, E(ben * 20, 0, 13, 20, M.son) + cham(ben * 20 - 8, -26, 6, M.son) + cham(ben * 20 + 6, -28, 6, M.son))
  const Q_DUONG = [[512, 850], [586, 752], [672, 660], [790, 562], [868, 506]]
  const qDiem = (u) => { const n = Q_DUONG.length - 1, x = kep(u) * n, i = Math.min(n - 1, Math.floor(x)), t = x - i; return [tron(Q_DUONG[i][0], Q_DUONG[i + 1][0], t), tron(Q_DUONG[i][1], Q_DUONG[i + 1][1], t)] }
  const qDi = (t) => moc(t, [[3.5, 0], [4.0, 0.22], [4.5, 0.46], [5.0, 0.7], [5.6, 0.86], [6.6, 1], [9, 1]])
  CANH.决 = {
    lon: 1, dat: NG_Y, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: NG_X, lon: 3.3 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, u = qDi(ta), [X, Y] = qDiem(u), di = ta > 3.5 && ta < 6.6
      toiCho(p, m, X, Y - (di ? 26 * Math.abs(S((ta - 3.5) * 6.3)) : 0)); p.hien = 1 - 0.6 * u; p.dat = 0
      if (ta > 0.5 && ta < 2.45) { const g = moc(ta, [[0.5, 0], [0.7, -1], [1.0, -1], [1.2, 1], [1.5, 1], [1.7, -1], [1.95, -1], [2.15, 1], [2.45, 0]]); p.gx = g; p.rot += 6 * g }
      if (ta > 2.8 && ta < 3.1) p.nham = 1
      if (ta >= 3.1 && ta < 4.0) { p.mat = 'tron'; p.gx = 0.8; p.gy = -0.3; p.q += 0.1 * rung(ta, 3.12, 20, 7) }
      if (di) { chanChay(p, ta * 2.2, 1); p.rot += 5 * S((ta - 3.5) * 6.3) }
      if (ta > 1.0 && ta < 2.45) p.q += 0.02
      if (ta > 2.75 && ta < 3.5) anTay(p, 'T'), anTay(p, 'P')
      // Đi rồi thì quay lưng: không còn thấy mắt, không ngoái lại.
      m.matG.style.display = ta > 4.05 && ta < 8.15 ? 'none' : ''
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, chapT = chapTua(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, sang = muot((ta - 3.1) / 0.12), u = qDi(ta)
        let s = ngaBa({ phai: sang * (ta > 3.6 && ta < 6 && (ta - 3.6) % 0.6 > 0.4 ? 0.7 : 1), mo: muot((ta - 6.0) / 0.6) })
        for (let i = 0; i < 8; i++) { const v = 0.08 + i * 0.115; if (u > v + 0.05) { const [a, b] = qDiem(v), [c, d] = qDiem(v + 0.05); s += dauChan(a, b, (Math.atan2(c - a, b - d) * 180) / PI, 1.25 - 0.7 * v, i % 2 ? 1 : -1) } }
        const [mx, my] = qDiem(u); s += bong(mx, my, (120 - 66 * u) * muot(ta / 0.5), '#3a3a1c', 0.3)
        sau(mo(h, s))
        chapT(Mm, p, muot((ta - 2.8) / 0.25) * (1 - muot((ta - 3.3) / 0.15)), -22)
        const [cx, cy] = Mm.raSan(p, [0, -22])
        ve(mo(h, toe(cx, cy, (ta - 3.1) / 0.35, { n: 10, r: 46, d: 80, w: 14, mau: '#f2a81a' })))
      }
    },
  }
  /** Bước chân do dự: [giây, lệch trái phải]. */
  const DU = [[0.6, -1], [1.4, 0], [2.0, 1], [2.8, 0], [3.4, -1], [3.9, 0], [4.3, 1], [4.8, 0]]
  const duX = (t) => { let x = 0; for (const [a, b] of DU) x = tron(x, b, muot((t - a) / (a < 3 ? 0.35 : 0.25))); return x }
  const OC_D = [[-110, 1010], [420, 1008], [700, 964], [690, 830], [800, 620]]
  const ocDiem = (u) => { const n = OC_D.length - 1, x = kep(u) * n, i = Math.min(n - 1, Math.floor(x)), t = x - i; return [tron(OC_D[i][0], OC_D[i + 1][0], t), tron(OC_D[i][1], OC_D[i + 1][1], t)] }
  CANH.豫 = {
    lon: 1, dat: NG_Y, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: NG_X, lon: 3.3 }, oc: { ai: 'ocsen', x: -110, y: 1010, lon: 1.6, rieng: 1 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, x_ = duX(ta), di = DU.some(([a]) => ta > a && ta < a + (a < 3 ? 0.35 : 0.25))
      toiCho(p, m, NG_X + 170 * x_, NG_Y - (di ? 34 * Math.abs(S((ta - 0.6) * 9)) : 0) - 16 * Math.abs(x_)); p.dat = 0
      chanChay(p, ta * 3, di ? 1 : 0)
      if (ta > 0.5 && ta < 5.2) { p.gx = x_ || 0.001; p.rot += 8 * x_; if (ta > 3.3) p.mat = 'tron' }
      const ngoi = muot((ta - 5.6) / 0.3); p.q += 0.2 * ngoi + 0.1 * rung(ta, 5.9, 16, 6)
      // Ngồi thụp rồi: hai mắt nhìn hai phía (vẽ lấy).
      m.matG.style.display = ta > 5.75 && ta < 8.5 ? 'none' : ''
      const o = the.oc, mo_ = vai.oc.m, u = kep((ta - 6.3) / 2.2), [X, Y] = ocDiem(u)
      toiCho(o, mo_, X, Y); o.hien = ta > 6.3 ? 1 - 0.45 * muot((u - 0.6) / 0.4) : 0.001; o.dat = 0; o.q += 0.05 * S(ta * 9)
      o.rot += -30 * muot((u - 0.66) / 0.14)
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, x_ = duX(ta)
        const lac = ta > 0.6 && ta < 5.6
        let s = ngaBa({ trai: lac ? kep(-x_) : 0, phai: lac ? kep(x_) : 0 })
        // Dấu chân rối quanh một chỗ.
        DU.forEach(([a, b], i) => { if (ta > a + 0.15) { const ben = b || DU[i - 1][1]; for (let k = 0; k < 2; k++) s += dauChan(NG_X + ben * (70 + 66 * k) + ((i * 37) % 30) - 15, NG_Y + 6 + ((i * 53 + k * 29) % 50) - (i % 2) * 14, (b ? ben : -ben) * (70 + ((i * 41) % 50)), 0.8, k ? 1 : -1) } })
        s += bong(NG_X + 170 * x_, NG_Y, 120 * muot(ta / 0.5), '#3a3a1c', 0.3)
        sau(mo(h, s))
        let o = ''
        if (ta > 5.75 && ta < 8.5) for (const b of [-1, 1]) { const [ex, ey] = choMat(Mm, p, b), r = 9 * Mm.s, lech = muot((ta - 5.8) / 0.2); o += cham(f(ex + b * 4), f(ey), f(r), '#fffdf6') + cham(f(ex + b * 4 + b * r * 0.45 * lech), f(ey), f(r * 0.48), M.muc) }
        if (ta > 2.4 && ta < 6.4) for (let i = 0; i < 4; i++) { const b = i % 2 ? 1 : -1, u = (ta * 1.5 + i / 4) % 1, [hx, hy] = Mm.raSan(p, [b * 32, -84]); o += mo((1 - u) * kep((ta - 2.4) / 1.5), giot(hx + b * (14 + 56 * u), hy + 90 * u * u - 20 * u, 1.5)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 虑: nằm trằn trọc, lo chồng lên đầu ================= */
  const R_X = 408, R_Y = 778
  const bongLo = (w, h, ruot) => mien(hopTron(-w / 2, -h / 2, w / 2, h / 2, h * 0.4), '#fffdf6', `stroke="${M.muc}" stroke-width="10"`) + ruot
  const LO = [
    // Hoá đơn dài.
    mien('M-92-78H92V74L69 60L46 74L23 60L0 74L-23 60L-46 74L-69 60L-92 74Z', '#e8f1f4', `stroke="${M.muc}" stroke-width="7" stroke-linejoin="round"`) + net('M-68-48H30M-68-20H12M-68 8H36M52-48H68M52-20H68M52 8H68', M.muc, 11) + so(0, 40, '999', 46, M.son),
    // Bài thi điểm thấp.
    mien(hopTron(-112, -76, 112, 76, 10), '#fff2d0', `stroke="${M.muc}" stroke-width="7"`) + net('M-86-44H0M-86-10H-16M-86 24H-6M-86 52H-30', '#8a7a66', 10) + cham(54, -6, 52, '#fffdf6', `stroke="${M.son}" stroke-width="12"`) + so(54, -6, '2', 78, M.son),
    // Mái nhà dột.
    mien('M-118-8L0-82L118-8H92V66H-92V-8Z', '#e8c99a', `stroke="${M.muc}" stroke-width="8" stroke-linejoin="round"`) + mien('M-132-2L0-86L132-2L118 14L0-60L-118 14Z', '#c0503a', `stroke="${M.muc}" stroke-width="7" stroke-linejoin="round"`) + mien('M22-56L48-40L36-30L44-18L26-30L16-24Z', M.muc) + mien('M-26 58Q-30 40 0 34Q30 40 26 58Z', '#8f9aa2', `stroke="${M.muc}" stroke-width="5"`)]
  const R_T = [0.8, 1.8, 2.8]
  CANH.虑 = {
    lon: 1, dat: 962, D: 8.4,
    vai: { giuong: { ai: 'giuong', x: 512, lon: 4.7 }, muc: { ai: 'muctinh', x: R_X, y: R_Y, lon: 3.3 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, lun = R_T.reduce((a, t) => a + muot((ta - t) / 0.25), 0), minh = khoang(ta, 3.8, 5.4, 0.3)
      p.xoay = -90 + 13 * S((ta - 3.8) * 6.5) * minh; p.dat = 0
      p.q += 0.02 * lun + 0.07 * R_T.reduce((a, t) => a + rung(ta, t + 0.05, 17, 5), 0); p.dy += (3 * lun) / 3.3
      anTay(p, 'T'); anTay(p, 'P')
      p.mat = ta > 5.8 ? 'long' : 'hoang'; p.gy = ta > 3.8 && ta < 5.4 ? S(ta * 7) * 0.8 : -0.6; p.gx = 0
      const g = the.giuong; g.mat = ta > 6.6 ? 'cham' : null; g.nham = ta > 6.6 ? 1 : 0; g.gy = -1
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, chan = lop(x), T = tuTua(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#2b3154') + hop(690, 440, 960, 660, 14, '#3f4a7a', `stroke="#8a93bd" stroke-width="14"`) + net('M825 446V654M696 550H954', '#8a93bd', 10) + cham(890, 496, 34, '#fff4c2') + cham(906, 486, 29, '#3f4a7a') + ngoiSao(745, 488, 15 + 5 * S(ta * 5), '#fff4c2') + ngoiSao(760, 610, 11, '#fff4c2')
        s += hop(-20, 962, 1044, 1044, 0, '#4a3550') + bong(512, 962, 420 * muot(ta / 0.5), '#000', 0.3)
        sau(mo(h, s))
        // Chăn đắp nửa dưới, mép chăn không qua mặt.
        const keo = 26 * khoang(ta, 4.1, 5.3, 0.25) * (0.6 + 0.4 * S(ta * 9)), x0 = 492 - keo, phong = 10 * S(ta * 2.2)
        const c = `M${f(x0)} 700Q${f(x0 - 8)} 560 ${f(x0 + 50)} ${f(500 - phong)}Q660 ${f(470 - phong)} 760 560Q830 590 836 716Q670 748 ${f(x0)} 700Z`
        chan(mo(h, ta < 0.1 ? '' : mien(c, '#5a8fb8', `stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"`) + net(`M${f(x0 + 22)} 704Q${f(x0 + 14)} 586 ${f(x0 + 60)} ${f(522 - phong)}`, '#fffdf6', 26) + net('M590 520Q600 620 580 716M700 520Q720 620 700 722', '#4a7aa0', 10)))
        const cam = muot((ta - 3.85) / 0.3) * (1 - muot((ta - 5.3) / 0.3))
        if (cam > 0.02) T(Mm, p, [20, -26], [34, -6], Mm.vaoRieng(p, [x0 + 30, 660]), cam); else T(Mm, p, [20, -26], [34, -6], [20, -10], 0)
        let o = ''
        // Bong bóng lo, cái sau chồng lên, cả đống lún xuống.
        const lun = R_T.map((t) => muot((ta - t) / 0.25))
        const CHO = [[300, 300 + 36 * lun[1] + 36 * lun[2]], [664, 232 + 40 * lun[2]], [344, 138]]
        if (ta > 0.8) o += cham(316, 466, 16 * lun[0], '#fffdf6', `stroke="${M.muc}" stroke-width="7"`)
        R_T.forEach((t, i) => {
          const k = nay((ta - t) / 0.35); if (k <= 0.01) return
          const [X, Y] = CHO[i], lac = 8 * S(ta * 2.4 + i * 2) + 26 * S((ta - 3.8) * 6.5 - 0.7 - i * 0.3) * khoang(ta, 3.9, 5.5, 0.3)
          let r = LO[i]
          if (i === 2) r += [0, 1].map((n) => { const u = (ta * 1.4 + n / 2) % 1; return giot(32 - 26 * u * (n ? 0.2 : 1), -26 + 68 * u * u, 1.2) }).join('')
          o += G(X + lac, Y + 16 * rung(ta, t + 0.3, 14, 6), 0, k * (i === 1 ? 1 : 1.02), bongLo(316, 198, r))
        })
        // Quầng mắt, dưới mắt chứ không đè mắt.
        const quang = muot((ta - 5.8) / 0.5)
        if (quang > 0.02) o += `<g transform="${matrix(Mm.maTran(p))}" opacity="${r2(quang)}">${net('M-20-41q7 5.500 14 0M6-41q7 5.500 14 0', '#9a7fd0', 3.6)}</g>`
        // Đồng hồ ba giờ sáng.
        const dh = nay((ta - 6.0) / 0.35)
        if (dh > 0.01) o += G(860, 456, 3 * S(ta * 30) * khoang(ta, 6.4, 7.2, 0.1), dh, mien(hopTron(-138, -74, 138, 74, 24), '#23303a', `stroke="#fffdf6" stroke-width="12"`) + so(0, 0, '3:00', 100, '#ff5340'))
        // Một bong bóng bé nữa, "póc".
        const be = nay((ta - 6.9) / 0.4)
        if (ta > 6.9 && ta < 7.9) o += cham(612, 500, 58 * be, '#fffdf6', `stroke="${M.muc}" stroke-width="9"`) + so(612, 500, '?', 70 * be, M.muc)
        o += toe(612, 500, (ta - 7.9) / 0.35, { n: 8, r: 50, d: 44, w: 11, mau: '#fffdf6' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 敏: chẳng cần nhìn, tua bắt gọn ================= */
  const M_X = 512, M_Y = 940
  const tao = () => mien('M0-30C24-56 62-34 58 6C54 44 26 58 0 44C-26 58-54 44-58 6C-62-34-24-56 0-30Z', '#e0362a', `stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"`) + net('M0-32q-2-20 12-30', '#6d431f', 9) + mien('M10-48Q38-72 56-50Q34-32 10-48Z', '#5ea24a') + net('M-34-8Q-32-26-16-28', '#fffdf6', 9)
  const mayBay = () => mien('M-86-10L86-46L18 54L2 14Z', '#fffdf6', `stroke="${M.muc}" stroke-width="7" stroke-linejoin="round"`) + mien('M2 14L86-46L18 54Z', '#cfe0ea', `stroke="${M.muc}" stroke-width="5" stroke-linejoin="round"`)
  CANH.敏 = {
    lon: 1, dat: M_Y, D: 8,
    vai: { muc: { ai: 'muctinh', x: M_X, lon: 4.2, them: ['mieng 0 cuoi 5.6 cuoito 8'] }, bong: { ai: 'quabong', x: 100, y: 330, lon: 2.2, rieng: 1 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, nham_ = khoang(ta, 0.9, 1.7, 0.15) + khoang(ta, 2.7, 3.8, 0.2)
      anTay(p, 'P'); anTay(p, 'T')
      p.gx = 0; p.gy = 0
      if (nham_ > 0.5) p.mat = 'vui'; else if (ta < 5.6) { p.gy = 0.15 }
      p.q += -0.03 * khoang(ta, 1.9, 2.3, 0.08) + 0.04 * rung(ta, 2.2, 20, 7) + 0.04 * rung(ta, 4.2, 20, 7) + 0.04 * rung(ta, 4.8, 20, 7)
      if (ta > 5.8) { p.q += 0.02 * S(ta * 9); p.rot += 5 * muot((ta - 5.8) / 0.3) }
      const b = the.bong, m = vai.bong.m, u = kep((ta - 1.7) / 0.5), v = u * u
      toiCho(b, m, tron(70, 196, v), tron(330, 742, v)); b.hien = ta > 1.7 ? tron(0.3, 1, v) : 0.001; b.dat = 0
      b.rot += ta < 2.2 ? 700 * u : 0
      if (ta > 2.2) { b.mat = ta < 3.2 ? 'hoang' : 'tron'; b.gx = 1; b.q += 0.16 * rung(ta, 2.2, 22, 8) }
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, Mb = x.vai.bong.m, S1 = tuTua(x, x.sau), S2 = tuTua(x, x.sau), do2 = lop(x), chen = tuTua(x), chanT = tuTua(x), do_ = lop(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#d9ecd9') + hop(-20, 660, 1044, 1044, 0, '#b7dc9a') + net('M-20 660H1044', '#8fbd72', 10) + may(240, 130, 1.1) + may(800, 200, 0.9) + hop(-20, 930, 1044, 1044, 0, '#c8a875') + net('M-20 932H1044', '#9c7c4c', 10)
        s += bong(M_X, M_Y, 150 * muot(ta / 0.5), '#3a3a1c', 0.3)
        sau(mo(h, s))
        const L = (q) => Mm.vaoRieng(p, q)
        // Tua vung ra sau lưng bắt bóng, tua sau bên phải bắt táo.
        const b1 = muot((ta - 1.95) / 0.25), [bx, by] = Mb.raSan(the.bong, [0, -16])
        S1(Mm, p, [-12, -46], [-52, -30], L([bx + 30, by + 34]), b1)
        const t2 = kep((ta - 3.75) / 0.45), taoX = tron(1090, 800, t2), taoY = tron(230, 560, t2) - 60 * S(PI * t2)
        S2(Mm, p, [12, -46], [56, -44], L([taoX - 26, taoY + 32]), muot((ta - 4.0) / 0.2))
        do2(mo(h, ta > 3.75 ? G(taoX, taoY, t2 < 1 ? 400 * t2 : 5 * rung(ta, 4.2, 18, 6), 1.3, tao()) : ''))
        // Cốc trà: tua phải giữ, nhấp ở khoé miệng, không che mắt.
        const nhap = Math.max(khoang(ta, 0.8, 1.7, 0.25), khoang(ta, 2.6, 3.8, 0.25), khoang(ta, 6.3, 7.6, 0.25))
        const [mx, my] = Mm.raSan(p, [13, -34]), X = tron(720, mx + 42, nhap), Y = tron(850, my + 8, nhap), ng = -14 * nhap
        chen(Mm, p, [21, -30], [48, -12], L([X + 56, Y + 30]), muot((ta - 0.15) / 0.3))
        // Tua chân bắt máy bay giấy.
        const t3 = kep((ta - 4.35) / 0.45), px = tron(-100, 226, t3), py = tron(720, 872, t3) - 90 * S(PI * t3)
        chanT(Mm, p, [-12, -16], [-32, 6], L([px + 24, py + 8]), muot((ta - 4.55) / 0.25))
        let o = ''
        if (ta > 0.15) o += G(X, Y, ng, muot((ta - 0.15) / 0.25), net('M42-14C78-20 78 30 36 28', '#fffdf6', 17) + mien('M-44-32H44L36 34Q0 50-36 34Z', '#fffdf6', `stroke="#3b8279" stroke-width="8" stroke-linejoin="round"`) + E(0, -32, 44, 10, '#b9772f', 'stroke="#3b8279" stroke-width="7"') + net('M-30 4Q0 16 30 4', '#3b8279', 8))
        if (nhap < 0.3 && ta > 0.3) for (let i = 0; i < 2; i++) { const u = (ta * 0.8 + i / 2) % 1; o += mo(1 - u, net(`M${f(X - 14 + i * 28)} ${f(Y - 46 - 40 * u)}q14-14 0-28t0-28`, '#fffdf6', 8)) }
        if (ta > 4.35) o += G(px, py, t3 < 1 ? -14 + 24 * t3 : 8 * rung(ta, 4.8, 18, 6), 1.15, mayBay())
        do_(mo(h, o))
        let q = ''
        // Hai vây đầu vểnh lên, vạch cảm nhận.
        const vay = nay((ta - 1.9) / 0.25) * (1 - muot((ta - 2.6) / 0.3))
        if (vay > 0.02) q += `<g transform="${matrix(Mm.maTran(p))}">${[-1, 1].map((b) => mien(`M${b * 15}-98Q${f(b * (22 + 16 * vay))} ${f(-104 - 22 * vay)} ${f(b * (20 + 22 * vay))} ${f(-100 - 16 * vay)}Q${f(b * (24 + 10 * vay))}-90 ${b * 22}-80Z`, 'var(--muc)', `stroke="${GIAY}" stroke-width="2"`) + net(`M${b * 46}-112l${b * 9}-8M${b * 50}-98l${b * 12}-1M${b * 34}-124l${b * 4}-11`, M.son, 2.8)).join('')}</g>`
        // Bóng bay tới: vệt gió.
        if (ta > 1.75 && ta < 2.25) q += net(`M${f(bx - 90)} ${f(by - 140)}l60 90M${f(bx - 140)} ${f(by - 90)}l56 70`, '#fffdf6', 13)
        for (const [t, a, b] of [[2.2, 196, 700], [4.2, taoX, 560], [4.8, 226, 872]]) q += toe(a, b, (ta - t) / 0.3, { n: 8, r: 80, d: 46, w: 12, mau: '#f2a81a' })
        // Nháy một mắt.
        if (ta > 5.75) q += nhayMat(Mm, p, 1)
        for (let i = 0; i < 4; i++) { const u = (ta - 6.0 - i * 0.3) / 0.8; if (u > 0 && u < 1) q += ngoiSao(700 + i * 50, 520 - i * 40, 36 * S(u * PI), '#f2a81a') }
        ve(mo(h, q))
      }
    },
  }
}
