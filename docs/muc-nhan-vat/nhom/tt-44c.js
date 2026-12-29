/* CHỮ TRỪU TƯỢNG · 44. Làm, xử lý, vận hành   (giao-viec-20.md)
   Mẻ 3: 供 配 合 协 辅 联 络 系 通 达. Hiệu ứng nền luôn nằm ở x.sau, sau lưng nhân vật. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung } = DO_CANH.tien, { toe, vetGio, so } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s, ky = k) => (Math.abs(k) <= 0.01 || Math.abs(ky) <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const toi = (m, p, t, X, Y, u = 1, o = {}) => buong(p, t, m.vaoRieng(p, [X, Y]), u, { k: 0.6, ...o })
  /** Nội suy theo mốc [[giây, x, y, …], …], mỗi đoạn êm hai đầu. */
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], u = muot((t - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => tron(v, B[j + 1], u)) }
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const gach = (y, mau, vien) => hop(-20, y, 1044, 1044, 0, mau) + net(`M-20 ${y}H1044`, vien, 8)
  const khoi = (x, y, u, r = 60, mau = '#fffdf6') => { if (u <= 0 || u >= 1) return ''; let s = ''; for (let i = 0; i < 6; i++) { const a = (i / 6) * PI * 2; s += cham(f(x + C(a) * r * u), f(y + S(a) * r * 0.6 * u), f(r * 0.45 * (1 - u) + 6), mau, `opacity="${r2(1 - u * u)}" stroke="#c4bba6" stroke-width="3"`) } return s }
  /** Chót tua vắt ngang cán đang cầm: một khúc xúc tu trơn, tâm (X, Y), nửa dài r, bề dày w. */
  const cuon = (X, Y, r, w, s = 1) => { const d = `M${f(X - s * r * 1.15)} ${f(Y + r * 0.75)}Q${f(X - s * r * 0.1)} ${f(Y - r * 0.35)} ${f(X + s * r * 1.1)} ${f(Y - r * 0.15)}`; return net(d, GIAY, w + 9) + net(d, 'var(--muc)', w) }
  const lapLanh = (x, y, r, mau = '#f3bf3f') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, mau, `stroke="${GIAY}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`))
  const giayMau = (t, t0, n = 26) => { let s = ''; if (t < t0) return s; for (let i = 0; i < n; i++) { const u = (t - t0 - (i % 7) * 0.07) * (0.42 + (i % 5) * 0.05); if (u <= 0 || u >= 1.1) continue; const X = 40 + ((i * 197) % 944) + 30 * S(t * 4 + i), Y = -20 + 900 * u; s += G(X, Y, (t * 220 + i * 47) % 360, 1, hop(-13, -7, 13, 7, 3, [M.son, '#f3bf3f', '#5a8fb8', '#5b8a4c'][i % 4])) } return s }
  /** Đôi mắt vẽ tay cho đồ vật dựng trong dung. kieu: 'mo', 'vui', 'nham' (> <), 'ngu'. */
  const doiMat = (x, y, cach, r, kieu = 'mo', gx = 0, gy = 0) => [-1, 1].map((s) => {
    const X = x + s * cach
    if (kieu === 'vui') return net(`M${f(X - r)} ${f(y + r * 0.3)}q${f(r)} ${f(-r * 1.3)} ${f(r * 2)} 0`, M.muc, r * 0.55)
    if (kieu === 'ngu') return net(`M${f(X - r)} ${f(y)}q${f(r)} ${f(r * 0.9)} ${f(r * 2)} 0`, M.muc, r * 0.5)
    if (kieu === 'nham') return net(`M${f(X + s * r * 0.8)} ${f(y - r * 0.8)}L${f(X - s * r * 0.6)} ${f(y)}L${f(X + s * r * 0.8)} ${f(y + r * 0.8)}`, M.muc, r * 0.5)
    return cham(f(X), f(y), f(r * 1.25), '#fffdf6', `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.5), f(y + gy * r * 0.5), f(r * 0.62), M.muc)
  }).join('')

  /* ================= 供: trụ xăng rót sang xe con, kim dâng từ cạn lên đầy ================= */
  Object.assign(NHAN_VAT, {
    truxang44: vat('Trụ xăng', 88, 146, goc([[-38, -146, 14], [38, -146, 14], [38, -11, 3], [44, -10, 3], [44, 0, 3], [-44, 0, 3], [-44, -10, 3], [-38, -11, 3]]), { x: 12, y: -108, to: 1.8 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -110], ve: hop(-29, -133, 29, -84, 9, '#fffdf6') },
      { lop: 'than', thu: 1, goc: [0, -48], ve: hop(-24, -70, 24, -26, 6, '#fffdf6') + mien('M0-64C9-52 14-45 14-39C14-31 8-28 0-28C-8-28-14-31-14-39C-14-45-9-52 0-64Z', '#f09a2c') },
    ], { mau: { mau: M.son, do: M.son }, mauMat: M.muc }),
    xecon44: vat('Xe con', 146, 84, goc([[-70, -46, 9], [-52, -48, 4], [-36, -84, 13], [30, -84, 15], [50, -48, 6], [72, -43, 13], [74, -14, 8], [-72, -14, 8]]), { giua: 0, x: 14, y: -63, to: 1.75 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -60], ve: mien(goc([[-28, -76, 8], [28, -76, 9], [41, -49, 4], [-39, -49, 4]]), '#eaf7fb') },
      { lop: 'truoc', thu: 1, goc: [0, -12], ve: [-42, 44].map((x) => cham(x, -13, 16, '#2f3438', `stroke="${GIAY}" stroke-width="3"`) + cham(x, -13, 6.5, '#cfd6da')).join('') + cham(66, -31, 6, '#f7d35a') + vach('M-12-28H16', '#fffdf6', 4) },
    ], { mau: { mau: '#3f86b8', do: '#3f86b8' }, mauMat: M.muc }),
  })
  CANH.供 = {
    lon: 3.15, dat: 900, D: 8,
    vai: { tru: { ai: 'truxang44', x: 170 }, xe: { ai: 'xecon44', x: 750 } },
    dien: [],
    day(ta) { return kep((ta - 2.15) / 3) },
    xeX(ta) { const z = kep((ta - 6.5) / 0.6); return tron(756, 750, muot((ta - 0.6) / 0.8)) + 700 * z * z },
    voi(ta) { const u = muot((ta - 1.45) / 0.35) * (1 - muot((ta - 5.45) / 0.4)); return [tron(300, this.xeX(ta) - 244, u), tron(650, 782, u) - 110 * S(u * PI)] },
    sua(the, ta, vai) {
      const xe = the.xe, tru = the.tru, d = this.day(ta), X = this.xeX(ta), lau = 1 - muot((ta - 1.3) / 0.2)
      xe.dx = (X - 750) / vai.xe.m.s; xe.dy -= 6 * Math.abs(S(ta * 9)) * khoang(ta, 0.6, 1.4, 0.15)
      xe.rot = 4.5 * (1 - muot(d * 1.4)) * (1 - 0) + (ta > 6.45 ? -7 * muot((ta - 6.45) / 0.2) : 0)
      xe.q = 0.14 * (1 - d) - 0.05 * d + 0.02 * S(ta * 14) * khoang(ta, 2.2, 5.2, 0.2) + 0.05 * S(ta * 40) * khoang(ta, 5.9, 6.5, 0.1)
      xe.hien = 1 + 0.07 * d
      xe.gx = -0.7 * khoang(ta, 0.6, 5, 0.3) + 0.7 * muot((ta - 5.9) / 0.3); xe.gy = 0.3 * lau
      xe.mat = ta < 2.6 ? 'ngu' : ta < 5.15 ? 'cham' : ta < 5.9 ? 'tron' : 'vui'
      tru.gx = 0.9; tru.gy = 0.4; tru.rot = 3 * khoang(ta, 2, 5.2, 0.3); tru.q = 0.03 * S(ta * 9) * khoang(ta, 2.1, 5.15, 0.2)
      if (ta > 5.3) tru.mat = 'vui'
      tru.dy -= 8 * xung(ta, 6.9, 7.25) + 8 * xung(ta, 7.3, 7.65)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), d = this.day(ta), X = this.xeX(ta)
        let s = nen('#e3eef0') + gach(906, '#b9b4a6', '#8f8a7c')
        // Đồng hồ xăng to.
        const cx = 512, cy = 366, cung = (a, b, R, mau, w) => { const P = (g) => `${f(cx + C((g * PI) / 180) * R)} ${f(cy + S((g * PI) / 180) * R)}`; return `<path d="M${P(a)}A${R} ${R} 0 0 1 ${P(b)}" fill="none" stroke="${mau}" stroke-width="${w}"/>` }
        let dh = mien(`M${cx - 236} ${cy + 34}V${cy}A236 236 0 0 1 ${cx + 236} ${cy}V${cy + 34}Z`, '#fffdf6', `stroke="#4a5258" stroke-width="18" stroke-linejoin="round"`)
        dh += cung(182, 232, 176, M.son, 58) + cung(232, 306, 176, '#f3bf3f', 58) + cung(306, 358, 176, '#4f9a55', 58)
        const g = ((190 + 160 * muot(d)) * PI) / 180 + (d >= 1 ? 0.03 * S(ta * 40) * khoang(ta, 5.15, 5.6, 0.1) : 0)
        dh += net(`M${cx} ${cy}L${f(cx + C(g) * 192)} ${f(cy + S(g) * 192)}`, M.muc, 22) + cham(cx, cy, 34, M.muc) + cham(cx, cy, 12, '#8f9592')
        s += G(cx, cy, 0, 1 + 0.05 * xung(ta, 5.15, 5.5), `<g transform="translate(${-cx} ${-cy})">${dh}</g>`)
        const nhay = xung(ta, 5.15, 5.7); if (nhay > 0) s += cham(cx + 236, cy - 190, f(46 * nhay), '#4f9a55') + toe(cx, cy - 120, (ta - 5.15) / 0.5, { n: 12, r: 190, d: 80, w: 18, mau: '#4f9a55' })
        // Khói và vệt gió khi xe vọt đi.
        if (ta > 6.45) { s += vetGio(360, 640, 440, 220, ta, khoang(ta, 6.5, 7.6, 0.2), { n: 6, mau: '#8f9a9e', day: 13 }); for (let i = 0; i < 5; i++) s += khoi(520 + 100 * i, 850 - (i % 2) * 40, (ta - 6.5 - i * 0.09) / 1.1, 100, '#fffdf6') }
        sau(mo(h, s))
        let o = ''
        // Ống trong suốt và vòi bơm.
        const [nx, ny] = this.voi(ta), dOng = `M300 782C372 882 ${f(tron(320, nx - 120, 0.8))} 898 ${f(nx - 34)} ${f(ny + 6)}`
        const ong = (m, w, them = '') => `<path d="${dOng}" fill="none" stroke="${m}" stroke-width="${w}" stroke-linecap="round" ${them}/>`
        o += ong(GIAY, 62) + ong('#5f7d8c', 50) + ong('#e8f5fa', 36)
        const vao = muot((ta - 1.95) / 0.45) * (1 - muot((ta - 5.25) / 0.2))
        if (vao > 0.02) { o += ong('#f09a2c', 36, `pathLength="100" stroke-dasharray="${f(vao * 100)} 200"`); if (vao > 0.9) o += ong('#ffd27a', 16, `pathLength="100" stroke-dasharray="4 11" stroke-dashoffset="${f(-((ta * 46) % 15))}"`) }
        o += G(nx, ny, 0, 1, hop(-42, -28, 6, 28, 10, '#4a5258', vienGiay(8)) + net('M4-6Q34-8 36 20', '#4a5258', 22) + hop(-40, -28, -26, 28, 5, '#8f9592'))
        o += toe(nx + 20, ny, (ta - 1.82) / 0.35, { n: 10, r: 46, d: 70, w: 16, mau: '#f3bf3f' })
        if (d >= 1) for (const [a, b, t0] of [[X - 140, 560, 5.2], [X + 150, 590, 5.45]]) o += lapLanh(a, b, 36 * xung(ta, t0, t0 + 0.7))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 配: khăn đỏ cự áo lam, khăn vàng hợp thì cùng lấp lánh ================= */
  /* Khăn treo trên móc: hai dải rủ, mắt ở khúc gập. Gốc ở móc. */
  const khanTreo = (mau, soc, mat) => net('M-34 12Q-52 150-44 262', GIAY, 70) + net('M22 12Q48 120 40 214', GIAY, 70) + net('M-34 12Q-52 150-44 262', mau, 56) + net('M22 12Q48 120 40 214', mau, 56) +
    (soc ? net('M-64 146h40M-68 196h44M24 138h40M22 178h38', '#fffdf6', 14) : net('M-60 214h38M22 166h38', '#b9801f', 10)) + net('M-60 266v30M-44 268v32M-28 266v30M26 218v28M40 220v30M54 218v28', mau, 9) +
    mien('M-62 62C-66-22 66-22 62 62C30 84-30 84-62 62Z', mau, vienGiay(8)) + mat
  CANH.配 = {
    lon: 4.2, dat: 938, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['aomau lam', 'mieng -40:1 0 ngang 0.75 meo 2.35 ngang 2.95 o 3.35 cuoito 4.3 cuoi 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, cu = khoang(ta, 0.7, 2.2, 0.2), hop2 = muot((ta - 2.95) / 0.3)
      p.nhinRot = 0
      if (cu > 0) { p.nhinRot = 11 * S(ta * 13) * khoang(ta, 1.05, 2.15, 0.2); p.gx = ta < 1.05 ? -0.9 : 0.8 * S(ta * 13 + 1); p.gy = ta < 1.05 ? 1 : 0; if (ta > 1.05) p.mat = 'chat' }
      if (ta > 3.2) p.mat = 'vui'
      p.dy -= 7 * (xung(ta, 3.35, 3.65) + xung(ta, 3.7, 4.0)); p.q += 0.1 * (xung(ta, 3.35, 3.65) + xung(ta, 3.7, 4.0))
      // Tạo dáng: nghiêng hai bên, tua giơ.
      const dang = khoang(ta, 4.2, 6.9, 0.3)
      if (dang > 0) { const n = S((ta - 4.2) * PI * 1.25); p.rot += 11 * n * dang; p.q += 0.05 * Math.abs(n) * dang }
      buong(p, 'T', [-46, tron(-40, -84, dang * kep(-S((ta - 4.2) * PI * 1.25)))], muot((ta - 0.3) / 0.3), { k: 0.8 })
      buong(p, 'P', [46, tron(-40, -84, dang * kep(S((ta - 4.2) * PI * 1.25)))], muot((ta - 0.3) / 0.3), { k: 0.8 })
      if (hop2 > 0 && ta > 6.9) p.gx = -0.8 * khoang(ta, 6.9, 8, 0.2)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#efe2cf') + gach(940, '#c9a878', '#9a7d52')
        s += E(512, 510, 300, 448, '#8d5a2e', vienGiay(10)) + E(512, 510, 266, 414, '#d5ecf3') + net('M320 330Q362 210 448 152M304 430q4-22 10-38', '#fffdf6', 22)
        for (const X of [126, 898]) s += cham(X, 300, 22, '#8d5a2e', VN)
        // Ghế.
        const ghe = hop(48, 700, 70, 936, 8, '#a5673a', VN) + hop(196, 700, 218, 936, 8, '#a5673a', VN) + hop(48, 724, 218, 752, 8, '#a5673a') + hop(36, 818, 230, 858, 12, '#b9784a', VN)
        s += G(0, 0, 0, 1, ghe)
        // Dấu tích xanh.
        const tich = nay((ta - 3.3) / 0.4) * (1 - muot((ta - 6.4) / 0.3))
        if (tich > 0) s += G(884, 150, 0, tich, cham(0, 0, 96, '#4f9a55', vienGiay(9)) + net('M-46 2L-12 36L50-30', '#fffdf6', 28))
        sau(mo(h, s))
        let o = ''
        // Khăn đeo ở cổ.
        const co = (mau, soc, mat) => {
          const P = (a, b) => m.raSan(p, [a, b]).map(f).join(' '), d = `M${P(-38, -28)}Q${P(0, -8)} ${P(38, -28)}`, duoi = `M${P(17, -19)}Q${P(27, -6)} ${P(24, 9)}`
          const [mx, my] = m.raSan(p, [22.5, -3])
          return net(duoi, GIAY, 86) + net(d, GIAY, 66) + net(duoi, mau, 72) + net(d, mau, 52) + (soc ? net(`M${P(-20, -20)}L${P(-24, -14)}M${P(2, -15)}L${P(0, -8)}`, '#fffdf6', 13) : '') + doiMat(mx, my - 8, 17, 11, mat)
        }
        // Khăn đỏ: móc trái → cổ → móc trái → ghế.
        const den = muot((ta - 0.35) / 0.32), ve1 = muot((ta - 2.2) / 0.3), ghe1 = muot((ta - 5.5) / 0.5)
        const matDo = ta > 0.7 && ta < 2.2 ? 'nham' : ta > 2.6 && ta < 5.9 ? 'ngu' : ta >= 5.9 ? 'vui' : 'mo'
        const bay = (A, B, u, mau, soc, mat) => G(tron(A[0], B[0], u), tron(A[1], B[1], u) - 130 * S(u * PI), 25 * S(u * PI * 2), 1 - 0.35 * S(u * PI), khanTreo(mau, soc, doiMat(0, 30, 25, 13, mat)))
        const treoDo = (u) => bay([126, 300], [532, 760], u, M.son, 1, matDo)
        if (ta < 0.35) o += treoDo(0)
        else if (ta < 0.67) o += treoDo(den)
        else if (ta < 2.2) o += co(M.son, 1, matDo)
        else if (ta < 2.5) o += treoDo(1 - ve1)
        else if (ta < 5.5) o += treoDo(0) + (ta > 3 && ta < 5.4 ? mien(`M80 ${f(340 + 40 * ((ta * 0.9) % 1))}q14 22 0 30q-14-8 0-30Z`, '#5b9fd0') : '')
        else o += G(tron(126, 133, ghe1), tron(300, 650, ghe1) - 140 * S(ghe1 * PI), 0, 1, khanTreo(M.son, 1, doiMat(0, 30, 25, 13, matDo)), tron(1, 0.72, ghe1))
        // Khăn vàng: móc phải → cổ.
        const den2 = muot((ta - 2.5) / 0.35), matV = ta > 3.2 ? 'vui' : 'mo'
        const treoV = (u) => bay([898, 300], [532, 760], u, '#eaa929', 0, matV)
        if (ta < 2.5) o += treoV(0)
        else if (ta < 2.85) o += treoV(den2)
        else o += co('#eaa929', 0, matV)
        // Cự nhau: vạch dích dắc giữa áo và khăn.
        const cu = khoang(ta, 0.72, 2.15, 0.12)
        if (cu > 0) { const n = S(ta * 40) > 0 ? 1.12 : 0.92; for (const s1 of [-1, 1]) o += mo(cu, G(512 + s1 * 232, 868, 0, n * s1, net('M-44-70L16-34L-18-6L44 30', GIAY, 36) + net('M-44-70L16-34L-18-6L44 30', M.son, 20))) }
        // Cùng lấp lánh một nhịp.
        if (ta > 2.95 && ta < 6.6) { const nhip = Math.abs(S((ta - 2.95) * PI * 1.6)); for (const [a, b] of [[336, 800], [690, 772], [330, 918], [700, 912]]) o += lapLanh(a, b, 52 * nhip) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 合: hai nửa trái tim khép khít, vết nối biến mất ================= */
  const RANG = [[0, -100], [11, -86], [-9, -70], [11, -54], [-9, -38], [8, -22], [-4, -10], [0, 0]], XUONG = RANG.map((q) => q.join(' ')).join('L'), LEN = [...RANG].reverse().map((q) => q.join(' ')).join('L')
  const nuaTim = (ten, D, giua, mon) => vat(ten, 140, 125, D, { giua, x: 0, y: -80, to: 2.3 }, mon, { mau: { mau: '#d8402f', do: '#d8402f' }, mauMat: M.muc })
  Object.assign(NHAN_VAT, {
    nuatim44T: nuaTim('Nửa tim trái', `M0 0C-20-16-70-50-70-86C-70-112-52-125-36-125C-18-125-4-114 0-100L${XUONG}Z`, -34, () => [{ lop: 'ao', thu: 0, goc: [-40, -100], ve: vach('M-57-92C-57-106-49-113-39-114', '#f4948a', 7) }]),
    nuatim44P: nuaTim('Nửa tim phải', `M0-100C4-114 18-125 36-125C52-125 70-112 70-86C70-50 20-16 0 0L${LEN}Z`, 34, () => []),
  })
  CANH.合 = {
    lon: 4.6, dat: 806, D: 7.6,
    vai: { t: { ai: 'nuatim44T', x: 360 }, p: { ai: 'nuatim44P', x: 664 } },
    dien: [],
    /** Hai nửa: [x trái, lệch đứng]. Nửa phải đối xứng. */
    cho(ta) { return moc(ta, [[0.5, 360, 0], [1.05, 344, -34], [1.6, 356, 30], [1.95, 508, 66], [2.2, 440, 40], [2.75, 446, 0], [3.38, 512, 0], [9, 512, 0]]) },
    nhip(ta) { if (ta < 4.2) return 0; const u = ((ta - 4.2) % 1.05) / 1.05; return ta < 5.4 ? xung(u, 0, 0.22) + 0.7 * xung(u, 0.26, 0.46) : 0.55 * (xung(u, 0, 0.3) + 0.6 * xung(u, 0.34, 0.6)) },
    sua(the, ta, vai) {
      const [x, le] = this.cho(ta), bop = xung(ta, 1.95, 2.2), lac = khoang(ta, 2.0, 2.6, 0.15)
      for (const [k, s] of [['t', -1], ['p', 1]]) {
        const p = the[k], m = vai[k].m, X = s < 0 ? x : 1024 - x
        p.dx = (X - m.x) / m.s; p.dy = (-s * le) / m.s
        p.rot = s * -5 * khoang(ta, 0.5, 1.7, 0.3) * S(ta * 3.3 + s) + s * 6 * lac * S(ta * 22)
        p.q = 0.1 * bop + 0.08 * xung(ta, 3.38, 3.62)
        p.gx = ta < 1.1 ? s * 0.9 * S(ta * 6) : ta < 4 ? -s * 0.9 : 0; p.gy = ta < 1.1 ? 0.6 * C(ta * 5) * s : 0
        p.mat = ta < 1.9 ? 'tron' : ta < 2.6 ? 'chat' : ta < 3.45 ? 'tron' : ta < 4.2 ? 'ngu' : 'vui'
        p.hien = 1 + 0.06 * this.nhip(ta)
        p.dat = 0
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.t.m
      return (ta, the, { hien }) => {
        const h = kep(hien), b = this.nhip(ta), p = the.t
        let s = nen('#f7e2d4') + E(512, 848, 250 + 20 * b, 28, '#e6c9b6')
        if (b > 0.05) s += mo(b * 0.8, E(512, 512, 390 + 60 * b, 350 + 50 * b, 'none', `stroke="#f0b7a6" stroke-width="26"`))
        sau(mo(h, s))
        let o = '', giu = ''
        const P = (a) => m.raSan(p, a).map(f).join(' ')
        // Vá kín vết nối từ trên xuống.
        const va = muot((ta - 3.62) / 0.62)
        if (va > 0 && ta < CANH.合.D - 0.05) giu += `<path d="M${RANG.map((q, i) => P(i === 0 ? [0, -99] : i === 7 ? [0, -3] : q)).join('L')}" fill="none" stroke="#d8402f" stroke-width="24" stroke-linejoin="round" stroke-linecap="butt" pathLength="100" stroke-dasharray="${f(va * 100)} 200"/>`
        if (va >= 1 && ta < CANH.合.D - 0.05) giu += mien(`M${P([-11, -11])}L${P([0, -2])}L${P([11, -11])}Z`, '#d8402f')
        if (va > 0 && va < 1) { const i = Math.min(6, Math.floor(va * 7)), u = va * 7 - i, q = [tron(RANG[i][0], RANG[i + 1][0], u), tron(RANG[i][1], RANG[i + 1][1], u)], [a, c] = m.raSan(p, q); o += lapLanh(a, c, 54) }
        if (ta > 4.2) o += net(`M${P([-13, -56])}Q${P([0, -40])} ${P([13, -56])}`, M.muc, 20 * nay((ta - 4.2) / 0.3))
        o += toe(512, 800, (ta - 3.38) / 0.4, { n: 10, r: 60, d: 90, w: 20, mau: '#f3bf3f', g0: 0, g1: 180 }) + toe(512, 345, (ta - 3.38) / 0.4, { n: 10, r: 50, d: 100, w: 20, mau: '#f3bf3f', g0: 180, g1: 360 })
        for (const [a, c, t0] of [[140, 250, 4.3], [890, 300, 4.9], [190, 700, 5.7], [850, 690, 6.4]]) o += lapLanh(a, c, 40 * xung(ta, t0, t0 + 0.8))
        o += toe(512, 560, (ta - 1.96) / 0.3, { n: 8, r: 30, d: 60, w: 16, mau: M.son })
        ve(giu + mo(h, o))
      }
    },
  }

  /* ================= 协: hai con buộc chung một chân, đếm 1 2 rồi chạy đều ================= */
  const XA = [358, 666], DAT_C = 872
  CANH.协 = {
    lon: 3.95, dat: DAT_C, D: 8.2,
    vai: {
      a: { ai: 'muctinh', x: XA[0], them: ['aomau cam', 'mieng -40:1 0 ngang 0.6 cuoi 1.2 o 1.7 cuoi 2.0 o 2.45 meo 2.8 ngang 3.0 o 3.3 cuoi 4.6 cuoito 8.2'] },
      b: { ai: 'muctinh', x: XA[1], them: ['aomau lam', 'mieng -40:1 0 ngang 0.6 rang 1.2 o 1.7 rang 2.0 o 2.45 meo 2.8 ngang 3.2 o 3.45 cuoi 4.6 cuoito 8.2'] },
    },
    dien: [],
    /** Quãng đường đã chạy, để đất trôi. */
    di(ta) { const u = kep(ta - 0.5, 0, 2.9), v = kep(ta - 3.4, 0, 3.4), w = kep(ta - 6.8, 0, 1.4); return u * 60 - 40 * (kep((ta - 1.2) / 0.5) + kep((ta - 2) / 0.5)) + v * 620 + w * 620 - (w * w * 620) / 2.8 },
    sua(the, ta, vai) {
      const nga = khoang(ta, 1.18, 1.72, 0.18) + khoang(ta, 1.98, 2.52, 0.18), deu = khoang(ta, 3.4, 7.0, 0.2), lon = khoang(ta, 0.5, 3.1, 0.2)
      for (const [k, i] of [['a', 0], ['b', 1]]) {
        const p = the[k], m = vai[k].m, s = i ? 1 : -1
        const ph = deu > 0.5 ? (ta - 3.4) * 12 : ta * (i ? 13.5 : 8.5) + i * 1.6, dang = Math.max(deu, lon * (1 - nga))
        p.nhinRot = 0
        p.dy -= (6 * lon * (1 - nga) + 9 * deu) * Math.abs(S(ph))
        p.q += 0.05 * deu * C(ph * 2)
        p.rot += s * 25 * nga + 7 * deu + s * 3 * S(ph) * lon * (1 - nga)
        p.dy += (nga * 8) / 1
        // Chân buộc kéo tới nút giữa, chân kia bước.
        const buoc1 = i ? 0 : 4
        p.chan = (j, [a, b]) => {
          if (j === buoc1) { const [X, Y] = this.nut(ta); return m.vaoRieng({ ...p, chan: null }, [X - s * -18, Y]) }
          return [a + 5.5 * S(ph + j * PI) * dang + s * 5 * nga, b - 7 * Math.max(0, C(ph + j * PI)) * dang]
        }
        if (nga > 0.4) { p.mat = 'xx' }
        if (ta > 2.55 && ta < 3.4) { p.mat = 'cham'; p.gx = -s * 0.95; p.gy = 0; p.dy += 5 * xung(ta, 2.85, 3.05) }
        if (ta > 3.4 && ta < 6.6) { p.gx = 0.9; p.mat = ta > 4.6 ? 'vui' : null }
        if (ta > 6.65) { p.mat = 'vui'; p.gx = 0 }
        // Tua ngoài đánh theo nhịp, tua trong ôm lưng bạn.
        const ngoai = i ? 'P' : 'T', trong = i ? 'T' : 'P', gio = muot((ta - 6.6) / 0.3)
        const quay = i ? (deu > 0.5 ? S((ta - 3.4) * 12) : S(ph)) : deu > 0.5 ? S((ta - 3.4) * 12) : S(ph)
        buong(p, ngoai, [s * tron(46, 40, gio), tron(-36 - 16 * quay * Math.max(lon, deu) - 30 * nga, -104, gio)], muot((ta - 0.3) / 0.3), { k: 0.8 })
        buong(p, trong, [-s * 30, -26], muot((ta - 0.3) / 0.3), { k: 0.4 })
      }
    },
    nut(ta) { const deu = khoang(ta, 3.4, 7.0, 0.2); return [512 + 14 * S((ta - 3.4) * 12) * deu, DAT_C - 14 - 16 * Math.abs(S((ta - 3.4) * 12)) * deu] },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), d = this.di(ta), deu = khoang(ta, 3.4, 7.0, 0.3)
        let s = nen('#cfe8f0') + gach(DAT_C - 40, '#d99a62', '#b9784a') + net(`M-20 ${DAT_C + 70}H1044`, '#fffdf6', 10)
        for (let i = 0; i < 6; i++) { const X = ((((i * 210 - d) % 1260) + 1260) % 1260) - 100; s += net(`M${f(X)} ${DAT_C + 30}h70M${f(X + 90)} ${DAT_C + 120}h90`, '#fffdf6', 12) }
        for (let i = 0; i < 4; i++) { const X = ((((i * 330 - d * 0.3) % 1320) + 1320) % 1320) - 140; s += E(X, 190 + (i % 2) * 90, 90, 34, '#fffdf6') + E(X + 50, 170 + (i % 2) * 90, 50, 34, '#fffdf6') }
        // Vạch đích trôi vào từ bên phải.
        const dich = 1500 - 1330 * muot((ta - 5.3) / 1.45)
        if (ta > 5.3) { for (let j = 0; j < 8; j++) s += hop(dich - 30, DAT_C - 36 + j * 28, dich, DAT_C - 8 + j * 28, 0, j % 2 ? M.muc : '#fffdf6') + hop(dich, DAT_C - 36 + j * 28, dich + 30, DAT_C - 8 + j * 28, 0, j % 2 ? '#fffdf6' : M.muc); s += hop(dich - 10, 300, dich + 10, DAT_C - 36, 8, '#8d6a44') + mien(`M${dich + 6} 306h170l-40 50l40 50h-170Z`, M.son, vienGiay(8)) }
        if (deu > 0) { s += vetGio(20, 540, 250, 300, ta, deu, { n: 5, day: 13 }); for (let i = 0; i < 3; i++) s += khoi(230 - ((ta * 1.8 + i / 3) % 1) * 190, DAT_C - 20, (ta * 1.8 + i / 3) % 1, 60, '#f2d3ae') }
        s += giayMau(ta, 6.65)
        sau(mo(h, s))
        let o = ''
        // Dải đỏ buộc hai chân.
        const [nx, ny] = this.nut(ta)
        o += G(nx, ny, 0, 1, hop(-62, -32, 62, 28, 24, M.son, vienGiay(10)) + net('M-28-30L-44 26M20-32L4 28', '#f08a76', 9) + mien(`M30 4q48 6 66 ${f(46 + 8 * S(ta * 14))}l-28-4q-8-26-46-24Z`, M.son, vienGiay(7)) + mien(`M20 12q10 40-6 ${f(56 + 8 * S(ta * 14 + 2))}l-18-16q14-16 2-36Z`, M.son, vienGiay(7)) + cham(30, 2, 20, M.son, `stroke="#8c2a22" stroke-width="7"`))
        // Sao choáng khi ngã.
        const nga = khoang(ta, 1.3, 1.75, 0.12) + khoang(ta, 2.1, 2.55, 0.12)
        if (nga > 0) for (const X of [176, 848]) for (let i = 0; i < 3; i++) { const a = ta * 8 + (i * PI * 2) / 3; o += lapLanh(X + 74 * C(a), 350 + 24 * S(a), 32 * nga) }
        // Đếm nhịp.
        for (const [k, X, n, t0] of [['a', XA[0], 1, 2.85], ['b', XA[1], 2, 3.12]]) { const b = nay((ta - t0) / 0.25) * (1 - muot((ta - 3.75) / 0.2)); if (b > 0) o += G(X, 270, 0, b, mien('M-22 74L-6 122L20 76Z', '#fffdf6') + cham(0, 0, 86, '#fffdf6', `stroke="${M.muc}" stroke-width="10"`) + so(0, 0, n, 110, M.son)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 辅: xe đạp hai bánh phụ, nghiêng bên nào bánh ấy đỡ ================= */
  const CHAM_D = 956, NGOI = 672, BX = 272, BY = 824
  const quay1 = (x, y, g) => { const a = (g * PI) / 180, dx = x - 512, dy = y - CHAM_D; return [512 + dx * C(a) - dy * S(a), CHAM_D + dx * S(a) + dy * C(a)] }
  CANH.辅 = {
    lon: 3.75, dat: NGOI, D: 8,
    vai: { muc: { ai: 'mucbe', x: 512, them: ['mieng -44:1.2 0 cuoi 1.1 o 1.85 cuoi 2.5 o 3.2 cuoi 3.95 o 4.9 rang 5.4 cuoi 6.0 cuoito 8'] } },
    dien: [],
    g(ta) { return moc(ta, [[0.6, 0], [0.95, 0], [1.3, -13.6], [1.55, -13.6], [2.0, 2.5], [2.3, 0], [2.68, 13.6], [2.92, 13.6], [3.35, -2.5], [3.65, 0], [4.0, -13.6], [4.18, -9], [4.34, -13.6], [4.75, 9], [5.05, -3], [5.4, 0], [9, 0]])[0] },
    dap(ta) { return ta * 7 },
    ban(ta, s) { const a = this.dap(ta) + (s > 0 ? PI : 0); return [512 + s * 130 + 9 * C(a), 800 + 34 * S(a)] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, g = this.g(ta), a = (g * PI) / 180, h = CHAM_D - NGOI
      p.nhinRot = 0; p.dat = 0
      p.dx += (h * S(a)) / m.s; p.dy += (h * (1 - C(a))) / m.s; p.rot = g * 1.0
      p.dy -= 3 * Math.abs(S(this.dap(ta)))
      p.chan = (i, c) => { const s = i < 2 ? -1 : 1, [X, Y] = quay1(...this.ban(ta, s), g); return m.vaoRieng({ ...p, chan: null }, [X + (i % 2 ? 16 : -16), Y]) }
      for (const [t, s] of [['T', -1], ['P', 1]]) { const [X, Y] = quay1(512 + s * 180, 624, g); toi(m, p, t, X, Y, muot((ta - 0.15) / 0.3), { k: 0.9 }) }
      if (Math.abs(g) > 8) { p.mat = 'tron'; p.gx = Math.sign(g) * 0.9; p.gy = 0.7 }
      else if (ta > 5.5) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), g = this.g(ta), Y0 = 452
        let s = nen('#cfe8f0') + mien(`M-20 ${Y0 + 10}Q160 ${Y0 - 60} 340 ${Y0}T720 ${Y0}T1044 ${Y0 - 20}V1060H-20Z`, '#a9c98a') + mien(`M448 ${Y0}H576L1000 1060H24Z`, '#8f9290') + net(`M448 ${Y0}L24 1060M576 ${Y0}L1000 1060`, '#fffdf6', 12)
        for (let i = 0; i < 5; i++) { const u = (ta * 0.75 + i / 5) % 1, k = u * u; s += mien(`M${f(512 - 4 - 14 * k)} ${f(Y0 + 590 * k)}h${f(8 + 28 * k)}l${f(4 + 6 * k)} ${f(20 + 110 * k)}h${f(-16 - 40 * k)}Z`, '#fffdf6') }
        for (let i = 0; i < 4; i++) { const u = (ta * 0.55 + i / 4) % 1, k = u * u; for (const sd of [-1, 1]) s += G(512 + sd * (130 + 620 * k), Y0 + 12 + 500 * k, 0, 0.2 + 1.4 * k, E(0, -26, 50, 36, '#6f9a55') + E(28, -12, 34, 24, '#5b8a4c')) }
        s += E(512, CHAM_D + 4, 340, 20, 'rgba(30,26,22,.16)')
        // Bàn đạp và khung sau.
        let kh = ''
        for (const sd of [-1, 1]) { const [X, Y] = this.ban(ta, sd); kh += net(`M512 800L${f(X)} ${f(Y)}`, '#4a5258', 18) + hop(X - 36, Y - 6, X + 36, Y + 18, 8, '#2f3438', vienGiay(6)) }
        s += `<g transform="rotate(${f(g)} 512 ${CHAM_D})">${kh}</g>`
        // Lóe đỏ quanh bánh đang đỡ.
        for (const sd of [-1, 1]) { const do1 = kep((sd * g - 9) / 4); if (do1 > 0) { const [X, Y] = quay1(512 + sd * BX, BY, g); s += cham(f(X), f(Y), f(92 + 12 * S(ta * 30)), M.son, `opacity="${r2(0.5 * do1)}"`) } }
        sau(mo(h, s))
        let o = ''
        // Bánh phụ: càng, bánh đỏ có mắt.
        for (const sd of [-1, 1]) {
          const X = 512 + sd * BX, Y = BY
          o += net(`M${512 + sd * 30} 760L${X} ${Y}`, GIAY, 46) + net(`M${512 + sd * 30} 760L${X} ${Y}`, '#5f6b73', 30)
          o += cham(X, Y, 62, M.son, `stroke="${GIAY}" stroke-width="9"`) + cham(X, Y, 45, '#f6e6cf')
          const cham1 = sd * g > 8
          o += doiMat(X, Y - 2, 18, 11.5, cham1 ? 'nham' : ta > 5.45 ? 'ngu' : 'mo', sd * 0.3, 0)
        }
        o += `<g transform="translate(512 956) scale(1.18) translate(-512 -940)">`
        // Bánh trước nhìn chếch, phuộc, ghi đông.
        o += E(512, 800, 58, 140, 'none', `stroke="${GIAY}" stroke-width="54"`) + E(512, 800, 58, 140, 'none', `stroke="#2f3438" stroke-width="38"`) + E(512, 800, 36, 118, 'none', 'stroke="#cfd6da" stroke-width="9"')
        for (let i = 0; i < 4; i++) { const a = this.dap(ta) * 0.9 + (i * PI) / 4; o += net(`M${f(512 - 34 * C(a))} ${f(800 - 115 * S(a))}L${f(512 + 34 * C(a))} ${f(800 + 115 * S(a))}`, '#cfd6da', 5) }
        o += net('M482 800L500 668M542 800L524 668', GIAY, 32) + net('M482 800L500 668M542 800L524 668', '#3f86b8', 20) + cham(512, 800, 24, '#5f6b73', vienGiay(6))
        o += net('M344 660Q430 652 512 672Q594 652 680 660', GIAY, 36) + net('M344 660Q430 652 512 672Q594 652 680 660', '#5f6b73', 22) + hop(326, 640, 392, 680, 18, M.son, vienGiay(7)) + hop(632, 640, 698, 680, 18, M.son, vienGiay(7)) + cham(512, 672, 22, '#3f86b8', vienGiay(6))
        o += '</g>'
        let dat = ''
        for (const sd of [-1, 1]) for (const t0 of sd < 0 ? [1.3, 4.0, 4.34] : [2.68]) dat += toe(512 + sd * (BX + 4), CHAM_D - 10, (ta - t0) / 0.35, { n: 10, r: 46, d: 70, w: 17, mau: '#fffdf6' })
        // Thở phào.
        for (const sd of [-1, 1]) { const u = (ta - 5.7) / 0.8; dat += khoi(512 + sd * 372, 790, u, 56, '#fffdf6') }
        ve(mo(h, `<g transform="rotate(${f(g)} 512 ${CHAM_D})">${o}</g>` + dat))
        let q = ''
        if (ta > 0.4) for (const sd of [-1, 1]) { const [X, Y] = quay1(512 + sd * 176, 624, g); q += G(X, Y, g, 1, cuon(0, 0, 36, 31, -sd)) }
        tren(mo(h, q))
      }
    },
  }

  /* ================= 联: bảy mắt xích móc nhau thành một sợi ================= */
  const DXICH = 'M-32-24C-32-40-18-48 0-48C18-48 32-40 32-24C32-8 18 0 0 0C-18 0-32-8-32-24Z'
  /* Xanh, cam xen kẽ để thấy rõ mắt nào móc vào mắt nào. */
  const XICH_MAU = [['#5f8fc4', '#3c6a9c'], ['#e2924a', '#b3672a']]
  XICH_MAU.forEach(([mau, dam], i) => { NHAN_VAT['matxich44' + (i ? 'b' : '')] = vat('Mắt xích', 64, 48, DXICH, { x: 0, y: -39.5, to: 1.9 }, () => [{ lop: 'ao', thu: 0, goc: [0, -18], ve: E(0, -18, 17, 10.5, '#f3e3c8', `stroke="${dam}" stroke-width="3"`) }], { mau: { mau, do: mau }, mauMat: M.muc }) })
  const RAI = [[150, 330], [760, 820], [330, 800], [840, 300], [520, 260], [190, 640], [700, 580]]
  CANH.联 = {
    lon: 3.3, dat: 570, D: 7.8,
    vai: {
      ...Object.fromEntries(RAI.map(([x, y], i) => ['m' + i, { ai: i % 2 ? 'matxich44b' : 'matxich44', x, y }])),
      muc: { ai: 'muctinh', x: 512, y: 936, lon: 0.9, rieng: 1, them: ['mieng -40:1 0 cuoito 8'] },
    },
    dien: [],
    /** Chỗ của mắt i (đáy mắt xích). */
    mat(i, ta) {
      const t0 = 0.7 + i * 0.53, u = muot((ta - t0) / 0.42), cang = muot((ta - 4.4) / 0.25), nang = muot((ta - 5.25) / 0.4)
      const lech = (1 - cang) * 20 * S(i * 1.9), du = 34 * nang * S((PI * (i + 0.5)) / 7) * (1 + 0.16 * S(ta * 4.4))
      const dich = [512 + (i - 3) * tron(125, 133, cang), 570 + lech + du], troi = [RAI[i][0] + 10 * S(ta * 2 + i), RAI[i][1] + 14 * S(ta * 2.6 + i * 2)]
      return [tron(troi[0], dich[0], u), tron(troi[1], dich[1], u) - 70 * S(u * PI), u]
    },
    sua(the, ta, vai) {
      for (let i = 0; i < 7; i++) {
        const k = 'm' + i, p = the[k], m = vai[k].m, [X, Y, u] = this.mat(i, ta)
        p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s; p.dat = 0
        p.rot = (1 - u) * 16 * S(ta * 3 + i * 1.7); p.q += 0.14 * xung(ta, 0.7 + i * 0.53 + 0.42, 0.7 + i * 0.53 + 0.66)
        p.gx = u > 0.9 ? 0 : S(ta * 2.4 + i); p.gy = u > 0.9 ? 0 : 0.5
        p.mat = ta > 4.6 ? 'vui' : u > 0.95 ? 'cham' : 'tron'
        if (ta > 5.3) p.mat = 'vui'
      }
      const p = the.muc, m = vai.muc.m
      if (ta < 4.9) return
      const roi = muot((ta - 4.9) / 0.45), du = S(ta * 4.4) * muot((ta - 5.4) / 0.3)
      p.hien = 1; p.mo = kep((ta - 4.9) / 0.15); p.dat = 0; p.nhinRot = 0
      p.dy -= (340 * (1 - roi)) / m.s; p.dx += (20 * du) / m.s; p.dy += (10 * Math.abs(du)) / m.s; p.rot = -4 * du
      p.q += 0.12 * xung(ta, 5.32, 5.6) - 0.1 * xung(ta, 4.95, 5.3)
      p.mat = 'vui'
      for (const [t, i] of [['T', 2], ['P', 4]]) { const [X, Y] = this.mat(i, ta); toi(m, p, t, X, Y - 18, muot((ta - 5.05) / 0.25), { k: 1.1 }) }
      p.chan = (j, [a, b]) => [a + 6 * S(ta * 5 + j), b]
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), xich = this
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#f3e3c8')
        const quet = kep((ta - 4.6) / 0.6)
        s += E(512, 966, 230 * muot((ta - 4.9) / 0.4), 18, '#e3cfae')
        sau(mo(h, s))
        let o = ''
        // Móc: nửa dưới đầu phải của mắt trước luồn qua mắt sau.
        for (let i = 0; i < 6; i++) {
          if (ta < 0.7 + (i + 1) * 0.53 + 0.4) continue
          const [X, Y] = xich.mat(i, ta), d = `M${f(X + 96)} ${f(Y - 84)}C${f(X + 96)} ${f(Y - 50)} ${f(X + 68)} ${f(Y - 19)} ${f(X + 29)} ${f(Y - 14)}`
          o += `<path d="${d}" fill="none" stroke="${GIAY}" stroke-width="42" stroke-linecap="butt"/>` + net(d, XICH_MAU[i % 2][0], 28)
        }
        for (let i = 1; i < 7; i++) { const [X, Y] = xich.mat(i, ta); o += toe(X - 72, Y - 79, (ta - 0.7 - i * 0.53 - 0.4) / 0.35, { n: 8, r: 34, d: 60, w: 17, mau: '#e0991e' }) }
        if (quet > 0 && quet < 1) for (let i = 0; i < 7; i++) { const [X, Y] = xich.mat(i, ta), gan = 1 - Math.abs(X - (-60 + 1140 * quet)) / 150; if (gan > 0) o += lapLanh(X - 50, Y - 140, 46 * gan, '#fffdf6') }
        if (ta > 5.15) for (const i of [2, 4]) { const [X, Y] = xich.mat(i, ta); o += cuon(X, Y - 16, 32, 25, i === 2 ? 1 : -1) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 络: thành phố đêm, tia sáng nối thành lưới ================= */
  const NUT = [[318, 778], [118, 560], [432, 584], [178, 262], [446, 226], [628, 424], [604, 792], [812, 606], [736, 172], [920, 372], [896, 854], [452, 946]]
  const SANG = [0.8, 1.45, 1.45, 2.2, 2.2, 2.85, 2.85, 3.5, 3.5, 4.05, 4.05, 2.2]
  const CANHNOI = [[0, 1], [0, 2], [0, 11], [1, 2], [1, 3], [2, 4], [3, 4], [2, 5], [4, 5], [4, 8], [5, 8], [2, 6], [5, 6], [5, 7], [6, 7], [11, 6], [8, 9], [5, 9], [7, 9], [7, 10], [6, 10], [9, 10]]
  CANH.络 = {
    lon: 2.2, dat: 958, D: 8,
    vai: { muc: { ai: 'muctinh', x: 140, them: ['mieng -40:1 0 cuoi 1.2 o 2.6 cuoito 4.8 o 5.5 cuoi 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.nhinRot = 0
      const cham1 = khoang(ta, 0.45, 1.25, 0.25)
      if (cham1 > 0) toi(m, p, 'P', NUT[0][0] - 30, NUT[0][1] + 16, cham1, { k: 0.5 })
      if (ta < 5) { p.gx = ta < 1.2 ? 0.9 : 0.8; p.gy = ta < 1.2 ? -0.5 : -0.9 }
      const nhay = muot((ta - 5.05) / 0.6)
      if (nhay > 0) {
        m.s = (m.s0 ??= m.s) * tron(1, 1.5, nhay)
        const X = tron(140, 610, nhay), Y = tron(958, 704, nhay) - 220 * S(nhay * PI) + 24 * xung(ta, 5.62, 6.0) + 7 * S(ta * 2.6) * muot((ta - 6) / 0.4)
        p.dx += (X - m.x) / m.s; p.dy += (Y - m.y) / m.s; p.dat = 1 - kep(nhay * 3); p.rot = -24 * muot((ta - 5.35) / 0.4) + 3 * S(ta * 2.6) * muot((ta - 6) / 0.4)
        p.q += 0.1 * xung(ta, 5.62, 5.9)
        const nam = muot((ta - 5.5) / 0.35)
        buong(p, 'T', [-56, -58], nam, { k: 1 }); buong(p, 'P', [50, -16], nam, { k: 0.8 })
        if (ta > 5.6) { p.mat = 'vui'; p.gx = 0; p.gy = 0 }
      } else if (m.s0) m.s = m.s0
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      const nha = (() => { let s = nen('#1d2f55'); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const X = i * 178 - 20 + ((j % 2) * 24), Y = j * 178 - 10, w = 116 + ((i * 7 + j * 3) % 3) * 16, hh = 112 + ((i * 3 + j * 5) % 3) * 18; s += hop(X, Y, X + w, Y + hh, 16, (i + j) % 3 ? '#2a4069' : '#324b79'); for (let k = 0; k < 3; k++) if ((i * 5 + j * 11 + k) % 3) s += hop(X + 20 + k * 36, Y + 22 + ((i + k) % 2) * 40, X + 34 + k * 36, Y + 38 + ((i + k) % 2) * 40, 4, '#8b8a63') } return s })()
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nha
        const xa = (i) => Math.hypot(NUT[i][0] - NUT[0][0], NUT[i][1] - NUT[0][1]), song = (i) => [4.8, 6.25, 7.15].reduce((v, t0) => v + Math.max(0, 1 - Math.abs(ta - t0 - xa(i) / 950) / 0.22), 0)
        for (const [a, b] of CANHNOI) {
          const [u, v] = SANG[a] <= SANG[b] ? [a, b] : [b, a], t0 = SANG[u], dt = Math.max(0.55, SANG[v] - t0), k = muot((ta - t0) / dt)
          if (k <= 0) continue
          const A = NUT[u], B = NUT[v], X = tron(A[0], B[0], k), Y = tron(A[1], B[1], k), sang = Math.min(1, (song(u) + song(v)) / 2), d = `M${A[0]} ${A[1]}L${f(X)} ${f(Y)}`
          s += net(d, '#4f7fb8', 17 + 14 * sang) + net(d, sang > 0.3 ? '#fffdf6' : '#9fd8f0', 7 + 8 * sang)
          if (k < 1) s += lapLanh(X, Y, 28, '#fffdf6')
        }
        // Võng: hai dây dày trĩu xuống đỡ mực.
        const vong = muot((ta - 5.4) / 0.4)
        if (vong > 0) { const tri = 50 * vong * (1 + 0.14 * S(ta * 2.6)) + 30 * xung(ta, 5.62, 6.1); for (const [dy, w] of [[0, 20], [52, 11]]) { const d = `M${NUT[2][0]} ${NUT[2][1]}Q600 ${f(720 + dy + 2 * tri)} ${NUT[7][0]} ${NUT[7][1]}`; s += mo(vong, net(d, '#4f7fb8', w + 16) + net(d, '#e6f6ff', w)) } }
        NUT.forEach(([X, Y], i) => {
          const b = nay((ta - SANG[i]) / 0.3), so1 = song(i)
          if (b <= 0) { s += cham(X, Y, 13, '#5a7099'); return }
          s += cham(X, Y, f((44 + 26 * so1) * b), '#ffd75e', 'opacity=".3"') + cham(X, Y, f((23 + 8 * so1) * b), '#ffd75e', `stroke="#fff3c4" stroke-width="7"`) + toe(X, Y, (ta - SANG[i]) / 0.4, { n: 8, r: 34, d: 46, w: 11, mau: '#fff3c4' })
        })
        // Quầng sáng khi xung chạy qua mực.
        const qua = Math.max(0, 1 - Math.abs(ta - 6.6) / 0.35) + Math.max(0, 1 - Math.abs(ta - 7.5) / 0.35)
        if (qua > 0) s += E(530, 560, 200 + 90 * qua, 220 + 90 * qua, '#9fd8f0', `opacity="${r2(0.25 * qua)}"`)
        else if (ta > 5.7) s += E(530, 560, 190, 210, '#9fd8f0', 'opacity=".14"')
        sau(mo(h, s))
        let o = ''
        if (vong > 0) {
          // Mép trước của võng vắt ngang chân mực, các dây đan xuống hai dây sau.
          const tri = 14 * S(ta * 2.6) + 40 * xung(ta, 5.62, 6.1), d = `M${NUT[2][0]} ${NUT[2][1]}Q600 ${f(752 + tri)} ${NUT[7][0]} ${NUT[7][1]}`
          let day = ''; for (let i = 1; i < 8; i++) { const u = i / 8, v = 1 - u, X = v * v * NUT[2][0] + 2 * u * v * 600 + u * u * NUT[7][0], Y = v * v * NUT[2][1] + 2 * u * v * (752 + tri) + u * u * NUT[7][1]; day += `M${f(X)} ${f(Y)}l${i % 2 ? 24 : -24} ${f(52 * S(u * PI))}` }
          o += mo(vong, net(day, '#e6f6ff', 8) + net(d, '#4f7fb8', 38) + net(d, '#e6f6ff', 20))
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 系: mặt trời mở mắt, năm hành tinh vào quỹ đạo ================= */
  const HT = [[200, 40, '#d0703a', 2.2, 0.6, 250, 250], [268, 52, '#5a8fb8', 1.7, 2.6, 800, 300], [330, 45, '#5b8a4c', 1.35, 4.4, 180, 800], [392, 66, '#8a5aa0', 1.1, 1.5, 850, 760], [446, 54, '#c8506a', 0.9, 3.6, 512, 900]]
  const TAM = [512, 556]
  CANH.系 = {
    lon: 2.2, dat: 666, D: 8.4,
    vai: {
      troi: { ai: 'mattroi', x: 512 },
      muc: { ai: 'muctinh', x: 100, y: 200, lon: 0.9, rieng: 1, them: ['mieng -40:1 0 cuoito 8.4'] },
    },
    dien: [],
    /** Hành tinh i: [x, y, cỡ, sâu (âm là sau mặt trời)]. */
    cho(i, ta) {
      const [a, , , w, g0, lx, ly] = HT[i], u = muot((ta - 1.65 - i * 0.04) / 0.45), g = g0 + w * Math.max(0, ta - 1.65), dp = S(g)
      const ox = TAM[0] + a * C(g), oy = TAM[1] + a * 0.45 * dp, rx = lx + 46 * S(ta * 3.1 + i * 2), ry = ly + 40 * C(ta * 2.3 + i)
      return [tron(rx, ox, u), tron(ry, oy, u), tron(1, 1 + 0.3 * dp, u), u > 0.5 ? dp : 1, u]
    },
    comet(ta) { const u = (ta - 6.0) / 1.8; return [-130 + 1290 * u, 352 - 44 * S(kep(u) * PI), u] },
    sua(the, ta, vai) {
      const t = the.troi
      t.mat = ta < 1.55 ? 'ngu' : ta < 2.4 ? 'tron' : 'vui'; t.dat = 0; t.q += 0.1 * xung(ta, 1.55, 1.95) + 0.03 * S(ta * 3)
      t.hien = 1 + 0.06 * xung(ta, 1.55, 2.0)
      if (ta > 6.2 && ta < 7.6) { const [X, Y] = this.comet(ta); t.mat = 'cham'; t.gx = kep((X - 512) / 400, -1, 1); t.gy = -1 }
      const p = the.muc, m = vai.muc.m
      if (ta < 6) return
      const [X, Y, u] = this.comet(ta)
      if (u >= 1) return
      p.hien = 1; p.dat = 0; p.nhinRot = 0; p.dx += (X - m.x) / m.s; p.dy += (Y - 30 - m.y) / m.s; p.rot = 9 + 3 * S(ta * 11); p.mat = 'vui'
      buong(p, 'P', [48, -96 - 8 * S(ta * 13)], 1); buong(p, 'T', [-40, -14], 1)
      p.chan = (j, [a, b]) => [a - 7 - 3 * S(ta * 17 + j), b]
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      const sao = [[60, 90], [240, 60], [700, 70], [950, 160], [70, 420], [965, 520], [90, 960], [330, 980], [720, 965], [960, 930], [520, 130]]
      return (ta, the, { hien }) => {
        const h = kep(hien), vao = muot((ta - 1.6) / 0.4)
        const veHT = (i) => {
          const [, r, mau] = HT[i], [X, Y, k, , u] = this.cho(i, ta)
          return G(X, Y, 0, k, cham(0, 0, r, mau, `stroke="${GIAY}" stroke-width="7"`) + net(`M${-r * 0.7} ${r * 0.45}Q0 ${r * 0.85} ${r * 0.7} ${r * 0.45}`, '#fffdf6', r * 0.16) + doiMat(0, -r * 0.12, r * 0.36, r * 0.22, u < 0.5 ? 'mo' : ta > 4.5 && ta < 6 ? 'vui' : 'mo', u < 0.5 ? S(ta * 7 + i) : C(HT[i][4] + HT[i][3] * ta) * -0.3, u < 0.5 ? C(ta * 6 + i) : 0))
        }
        let s = nen('#182a4d') + sao.map(([a, b], i) => lapLanh(a, b, 14 + 6 * S(ta * 3 + i), '#fff3c4')).join('')
        HT.forEach(([a, , mau], i) => {
          const chop = xung(ta, 4.6 + i * 0.22, 4.95 + i * 0.22)
          s += E(TAM[0], TAM[1], a, a * 0.45, 'none', `stroke="${vao < 0.5 ? '#3a5080' : '#8fb4e0'}" stroke-width="${f(4 + 3 * vao)}" opacity="${r2(0.35 + 0.65 * vao)}"`)
          if (chop > 0) s += E(TAM[0], TAM[1], a, a * 0.45, 'none', `stroke="${mau}" stroke-width="${f(24 * chop)}"`) + E(TAM[0], TAM[1], a, a * 0.45, 'none', `stroke="#fffdf6" stroke-width="${f(9 * chop)}"`)
        })
        s += cham(TAM[0], TAM[1], f(190 + 12 * S(ta * 3) + 40 * xung(ta, 1.55, 2.1)), '#f3bf3f', 'opacity=".18"')
        s += toe(TAM[0], TAM[1], (ta - 1.6) / 0.5, { n: 14, r: 180, d: 140, w: 20, mau: '#f7d35a' })
        // Đuôi sao chổi.
        const [cx, cy, u] = this.comet(ta)
        if (ta > 6 && u < 1) { for (const [dy, l, w] of [[-26, 300, 26], [6, 380, 36], [36, 260, 22]]) s += net(`M${f(cx - 40)} ${f(cy + dy * 0.6)}Q${f(cx - l * 0.6)} ${f(cy + dy)} ${f(cx - l)} ${f(cy + dy * 1.6 + 20)}`, '#7fc4e8', w) + net(`M${f(cx - 40)} ${f(cy + dy * 0.6)}Q${f(cx - l * 0.4)} ${f(cy + dy * 0.8)} ${f(cx - l * 0.6)} ${f(cy + dy * 1.3 + 10)}`, '#e6f6ff', w * 0.4) }
        for (let i = 0; i < 5; i++) if (this.cho(i, ta)[3] < 0) s += veHT(i)
        sau(mo(h, s))
        let o = ''
        const truoc = [0, 1, 2, 3, 4].filter((i) => this.cho(i, ta)[3] >= 0).sort((a, b) => this.cho(a, ta)[1] - this.cho(b, ta)[1])
        for (const i of truoc) o += veHT(i)
        if (ta > 6 && u < 1) o += cham(f(cx), f(cy + 6), 52, '#bfe6f7', `stroke="${GIAY}" stroke-width="8"`) + cham(f(cx - 16), f(cy - 4), 12, '#fffdf6') + cham(f(cx + 20), f(cy + 22), 8, '#7fc4e8')
        ve(mo(h, o))
      }
    },
  }

  /* ================= 通: thông cục tắc, nước ào suốt sang đầu kia ================= */
  const OY = 622, OR = 126, ODAU = 766
  CANH.通 = {
    lon: 2.8, dat: 958, D: 8,
    vai: { muc: { ai: 'muctinh', x: 892, them: ['mieng -40:1 0 ngang 1.0 o 2.0 cuoi 2.35 rang 3.55 o 4.3 cuoito 8', 'mohoi 2.3 3.6'] } },
    dien: [],
    /** Tâm cục tắc theo giây. */
    tac(ta) { return ta < 3.62 ? [420 - 16 * (len(ta, 2.4, 0.12) + len(ta, 2.9, 0.12) + len(ta, 3.4, 0.12)) + 3 * S(ta * 40) * khoang(ta, 1.1, 2.1, 0.2), OY] : ta < 3.82 ? [tron(372, ODAU + 40, ((ta - 3.62) / 0.2) ** 2), OY] : this.roi(ta) },
    /** Bay vòng lên rồi rơi xuống đậu trên lưng ống. */
    roi(ta) { const u = kep((ta - 3.82) / 0.8), v = kep((ta - 4.62) / 0.35); return [tron(ODAU + 40, 318, u), tron(OY, OY - OR - 98, u) - 250 * S(u * PI) - 46 * S(v * PI)] },
    than(ta) { return moc(ta, [[1.6, 1000], [2.15, 700], [2.3, 700], [2.42, 484], [2.6, 540], [2.8, 540], [2.92, 468], [3.1, 530], [3.3, 530], [3.42, 452], [3.55, 500], [3.75, 1100]])[0] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.nhinRot = 0
      p.gx = -0.9; p.gy = -0.6
      const cam = khoang(ta, 1.6, 3.6, 0.2)
      if (cam > 0) { const X = Math.min(830, Math.max(790, this.than(ta) + 300)); toi(m, p, 'T', X, 724, cam, { k: 0.5 }) }
      for (const t0 of [2.3, 2.8, 3.3]) { const k = xung(ta, t0, t0 + 0.28); p.dx -= (22 * k) / m.s; p.rot -= 9 * k; p.q += 0.07 * k }
      const uot = muot((ta - 3.85) / 0.2)
      if (ta > 3.6 && ta < 4.3) { p.mat = ta < 3.85 ? 'tron' : 'chat'; p.gx = ta < 4.05 ? 0.4 : 0; p.gy = ta < 4.05 ? -1 : 0; p.rot += 9 * xung(ta, 3.8, 4.3) }
      if (ta > 4.3) { p.mat = 'vui'; p.gx = -0.3; p.gy = 0 }
      p.q += 0.1 * xung(ta, 3.82, 4.1) + 0.04 * S(ta * 40) * khoang(ta, 4.35, 4.8, 0.1) * uot
      buong(p, 'P', [50, tron(-22, -46 - 8 * S(ta * 8), muot((ta - 4.6) / 0.3))], muot((ta - 4.4) / 0.3))
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), tren = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, [tx, ty] = this.tac(ta), thong = muot((ta - 3.68) / 0.3), cang = muot((ta - 0.5) / 1.3) * (1 - muot((ta - 3.62) / 0.15))
        let s = nen('#f1e7d3') + gach(958, '#c9b08a', '#9a8260')
        for (const X of [120, 640]) s += hop(X - 24, OY + 80, X + 24, 962, 8, '#8d8f8a', VN) + hop(X - 56, OY + OR - 12, X + 56, OY + OR + 18, 10, '#6f716c')
        // Vũng nước dưới đầu ống.
        if (ta > 3.8) s += E(830, 962, 190 * muot((ta - 3.8) / 0.7), 26, '#7fc0e4')
        // Ống trong suốt, phình bên trái cục tắc.
        const b = cang * (54 + 8 * S(ta * 16) * kep((ta - 1.2) * 2)), dOng = `M-30 ${OY - OR}H40C110 ${f(OY - OR - b)} 290 ${f(OY - OR - b)} 360 ${OY - OR}H${ODAU}V${OY + OR}H360C290 ${f(OY + OR + b)} 110 ${f(OY + OR + b)} 40 ${OY + OR}H-30Z`
        s += mien(dOng, '#fbfdfd', `stroke="${GIAY}" stroke-width="30" stroke-linejoin="round"`)
        const dau = thong > 0 ? tron(372, ODAU, thong) : tx - 40
        const lucNuoc = `M-30 ${OY - OR}H40C110 ${f(OY - OR - b)} 290 ${f(OY - OR - b)} 360 ${OY - OR}H${f(Math.max(360, dau))}V${OY + OR}H360C290 ${f(OY + OR + b)} 110 ${f(OY + OR + b)} 40 ${OY + OR}H-30Z`
        const muc = thong > 0 ? tron(0, 34, muot((ta - 4) / 0.5)) : 0
        s += `<g>${mien(lucNuoc, '#6fb8e0')}</g>` + (muc > 1 ? hop(-30, OY - OR + 2, ODAU - 2, OY - OR + muc, 0, '#e8f6fb') : '')
        // Bọt và sóng.
        const nhanh = ta > 3.68
        for (let i = 0; i < 9; i++) { const X = nhanh ? ((ta * 520 + i * 97) % 820) - 20 : 30 + ((i * 89) % 330) + 8 * S(ta * 5 + i), Y = OY - 56 + ((i * 47) % 130); if (X < dau - 20) s += nhanh ? net(`M${f(X)} ${f(Y)}h${30 + (i % 3) * 18}`, '#d8f0fc', 11) : cham(f(X), f(Y), 7 + (i % 3) * 4, '#c5e8fa') }
        // Mũi tên xanh chạy dọc ống.
        if (ta > 3.85) for (let i = 0; i < 4; i++) { const X = ((ta * 260 + i * 210) % 840) - 40; if (X < ODAU - 70) s += G(X, OY, 0, nay((ta - 3.85) / 0.3), mien('M-48-20H4V-46L58 0L4 46V20H-48Z', '#2f7fb8', `stroke="#fffdf6" stroke-width="10" stroke-linejoin="round"`)) }
        // Cá con bơi qua.
        const ca = kep((ta - 4.5) / 3.2)
        if (ta > 4.5) s += G(-80 + 760 * ca, OY + 36 + 18 * S(ta * 6), 7 * C(ta * 6), 1.1, mien(`M-44 0L-86 ${f(-30 + 12 * S(ta * 14))}V${f(30 + 12 * S(ta * 14))}Z`, '#e8852c', vienGiay(7)) + E(0, 0, 58, 38, '#f09a2c', `stroke="${GIAY}" stroke-width="8"`) + doiMat(22, -6, 15, 10, 'mo', 0.6, 0))
        s += mien(dOng, 'none', 'stroke="#5f7d8c" stroke-width="16" stroke-linejoin="round"') + net(`M420 ${OY - OR + 30}H720`, '#fffdf6', 14) + hop(ODAU - 30, OY - OR - 22, ODAU + 10, OY + OR + 22, 12, '#5f7d8c', VN)
        // Dòng nước đổ ra đầu ống, sau lưng mực.
        const do1 = muot((ta - 3.95) / 0.2)
        if (do1 > 0) { s += mien(`M${ODAU + 8} ${OY - 58}C${ODAU + 120} ${OY - 40} ${ODAU + 150} ${OY + 90} ${f(tron(ODAU + 30, ODAU + 158, do1))} ${f(tron(OY, 960, do1))}L${f(tron(ODAU + 20, ODAU + 46, do1))} ${f(tron(OY + 60, 960, do1))}C${ODAU + 76} ${OY + 150} ${ODAU + 70} ${OY + 106} ${ODAU + 8} ${OY + 96}Z`, '#6fb8e0'); for (let i = 0; i < 4; i++) { const u = (ta * 1.8 + i / 4) % 1; s += cham(f(ODAU + 30 + 120 * u), f(OY - 20 + 320 * u * u), 10, '#d8f0fc') } }
        s += toe(ODAU + 20, OY, (ta - 3.82) / 0.45, { n: 14, r: 100, d: 130, w: 22, mau: '#6fb8e0', g0: -130, g1: 60 })
        sau(mo(h, s))
        let o = ''
        // Cây thông ống.
        const dx = this.than(ta), roi = muot((ta - 3.62) / 0.35)
        if (ta > 1.6 && ta < 3.75) o += net(`M${f(dx)} 724H${f(Math.max(dx + 60, Math.min(818, dx + 320)))}`, GIAY, 32) + net(`M${f(dx)} 724H${f(Math.max(dx + 60, Math.min(818, dx + 320)))}`, '#a5673a', 20) + G(dx, 724, 0, 1, hop(-26, -40, 10, 24, 10, M.son, vienGiay(7)))
        if (ta >= 3.62) o += G(tron(700, 690, roi), tron(724, 990, roi), -8 * roi, 1, net('M0 0H170', GIAY, 32) + net('M0 0H170', '#a5673a', 20) + hop(-26, -38, 10, 26, 10, M.son, vienGiay(7)))
        // Cục tắc.
        {
          const bay = ta > 3.82, dau = muot((ta - 4.62) / 0.2), k = bay ? -720 * muot((ta - 3.82) / 0.8) : 0, ep = 1 - 0.07 * (xung(ta, 2.4, 2.7) + xung(ta, 2.9, 3.2) + xung(ta, 3.4, 3.62))
          const than = mien(outline([[-92, 4], [-70, -62], [-24, -94], [30, -82], [82, -52], [94, 14], [64, 74], [4, 92], [-60, 72]]), '#8d6a44', `stroke="${GIAY}" stroke-width="10" stroke-linejoin="round"`) + net('M-62-30q20-18 34-6M30 54q22-2 30-18M-48 48l22 10', '#6b4e30', 11)
          o += G(tx, ty, k, 1.18 * ep, than) + G(tx, ty, bay ? 14 * S(ta * 7) * dau : 0, 1.18 * ep, doiMat(0, -16, 32, 18, ta < 1.0 ? 'mo' : ta < 3.62 ? 'nham' : ta < 4.62 ? 'mo' : 'nham', 0.7, -0.5) + (ta > 3.62 ? E(0, 38, 20, 24, '#4a2f1c') : net('M-24 40q24-16 48 0', M.muc, 10)))
        }
        if (ta > 4.75) for (let i = 0; i < 3; i++) { const a = ta * 6 + (i * PI * 2) / 3; o += lapLanh(318 + 80 * C(a), OY - OR - 230 + 22 * S(a), 26) }
        for (const t0 of [2.42, 2.92, 3.42]) o += toe(tx + 96, 700, (ta - t0) / 0.28, { n: 6, r: 24, d: 44, w: 13, mau: M.son, g0: 90, g1: 270 })
        ve(mo(h, o))
        let q = ''
        // Ướt sũng: giọt nước trên đầu và quanh người, tránh mặt.
        if (ta > 3.9) {
          const P = (a, b) => m.raSan(p, [a, b])
          for (const [i, [a, b]] of [[-12, -108], [14, -92], [-33, -34], [34, -28], [4, -116]].entries()) { const u = (ta * 0.9 + i * 0.23) % 1, [X, Y] = P(a, b); q += G(X, Y + 36 * u * u, 0, 1 - 0.4 * u, mien('M0-22C9-8 13-2 13 5C13 13 7 17 0 17C-7 17-13 13-13 5C-13-2-9-8 0-22Z', '#8fd0f0', vienGiay(5))) }
          const [X, Y] = P(0, -112); q += toe(X, Y, (ta - 3.86) / 0.45, { n: 9, r: 50, d: 80, w: 20, mau: '#6fb8e0', g0: 180, g1: 360 })
        }
        if (ta > 1.75 && ta < 3.6) { const [X, Y] = m.raSan(p, p.tay.T.c); q += cuon(X - 4, Y + 4, 28, 22, -1) }
        tren(mo(h, q))
      }
    },
  }

  /* ================= 达: xếp hộp chạm đúng vạch đỏ thì cờ phất ================= */
  const VACH = 276, DAT_D = 926, CAO = (DAT_D - VACH) / 5, THAP = 560, MAUH = ['#d0703a', '#5a8fb8', '#5b8a4c', '#8a5aa0', '#eaa929'], XEP = [0.95, 1.8, 2.65, 3.45, 4.2]
  const hopQ = (mau) => hop(-104, -CAO / 2, 104, CAO / 2, 16, mau, vienGiay(9)) + hop(-104, -16, 104, 16, 0, '#fffdf6', 'opacity=".75"') + hop(-20, -CAO / 2, 20, CAO / 2, 0, '#fffdf6', 'opacity=".75"')
  CANH.达 = {
    lon: 2.3, dat: DAT_D, D: 8,
    vai: { muc: { ai: 'muctinh', x: 262, them: ['mieng -40:1 0 cuoi 0.8 rang 4.3 o 4.8 cuoito 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.nhinRot = 0
      XEP.forEach((t0) => {
        const ngam = khoang(ta, t0 - 0.72, t0 - 0.4, 0.14), nem = khoang(ta, t0 - 0.42, t0 - 0.12, 0.1)
        if (ngam > 0) { p.q += 0.1 * ngam; buong(p, 'T', [-44, -20], ngam); buong(p, 'P', [44, -20], ngam) }
        if (nem > 0) { buong(p, 'T', [-38, -108], nem, { k: 0.8 }); buong(p, 'P', [48, -104], nem, { k: 0.8 }); p.q -= 0.1 * nem; p.dy -= 9 * nem }
      })
      const n = XEP.filter((t) => ta > t).length
      p.gx = ta < 4.3 ? 0.9 : 0; p.gy = ta < 4.3 ? 0.2 - 0.3 * n : 0
      if (ta > 4.3) { p.mat = 'vui'; p.dy -= 16 * (xung(ta, 4.4, 4.75) + xung(ta, 4.75, 5.1)) }
      const leo = kep((ta - 5.25) / 0.75)
      if (leo > 0) {
        const u = muot(leo), X = tron(262, THAP, u), Y = tron(DAT_D, VACH, u) - 120 * S(u * PI) - 60 * S(leo * PI)
        p.dx += (X - m.x) / m.s; p.dy += (Y - m.y) / m.s; p.dat = 1 - kep(leo * 4); p.q += -0.12 * xung(ta, 5.3, 5.7) + 0.14 * xung(ta, 5.98, 6.3); p.rot = 8 * S(leo * PI)
        buong(p, 'P', [44, -92], muot(leo * 3))
        if (ta > 6.3) { toi(m, p, 'P', 756, 208, muot((ta - 6.3) / 0.35), { k: 0.8 }); buong(p, 'T', [-44, -90 - 10 * S(ta * 9)], muot((ta - 6.4) / 0.3)); p.chan = (i, [a, b]) => [a + 6 * S(ta * 5 + i * 1.6), b + 12]; p.gx = 0.5 }
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), xong = ta > XEP[4]
        let s = nen('#efe3cc') + gach(DAT_D, '#c9a878', '#9a7d52')
        const chop = khoang(ta, 4.2, 5.3, 0.15) * (0.5 + 0.5 * S(ta * 26))
        // Vạch đỏ.
        if (chop > 0) s += net(`M-20 ${VACH}H1044`, '#f7b5a8', 26 + 30 * chop)
        s += net(`M-20 ${VACH}H1044`, M.son, 18)
        // Thước đo.
        s += hop(398, VACH, 420, DAT_D, 6, '#fffdf6', vienGiay(6))
        for (let i = 0; i <= 5; i++) s += net(`M398 ${f(DAT_D - i * CAO)}h${i % 5 ? 36 : 50}`, '#6b5a4e', 9)
        const n = XEP.reduce((v, t) => v + nay((ta - t) / 0.22), 0), yn = DAT_D - n * CAO
        s += mien(`M392 ${f(yn)}l-46-30v60Z`, M.son, vienGiay(7))
        // Cột cờ và lá cờ đuôi nheo đỏ.
        s += hop(752, 96, 770, VACH, 8, '#8d6a44', vienGiay(6)) + cham(761, 92, 17, '#f3bf3f')
        const phat = nay((ta - 4.22) / 0.45), w = (k) => 16 * S(ta * 13 - k) * muot((ta - 4.4) / 0.3)
        const cup = [[770, 104], [800, 150], [806, 214], [786, 248], [776, 190], [770, 172]], bayCo = [[770, 104], [860, 112 + w(1)], [952, 140 + w(2.4)], [860, 162 + w(1.4)], [800, 176], [770, 182]]
        const P = cup.map((q, i) => [tron(q[0], bayCo[i][0], phat), tron(q[1], bayCo[i][1], phat)])
        s += mien(`M${P[0]}Q${P[1]} ${P[2]}Q${P[3]} ${P[4]}L${P[5]}Z`, M.son, vienGiay(8))
        // Chồng hộp chờ.
        const conLai = 5 - XEP.filter((t) => ta > t - 0.42).length
        for (let i = 0; i < conLai; i++) s += G(78 + (i % 2) * 14, DAT_D - 40 - i * 74, 0, 0.58, hopQ(MAUH[4 - i]))
        // Tháp.
        XEP.forEach((t0, i) => {
          const u = (ta - t0 + 0.42) / 0.42
          if (u <= 0) return
          const Y = DAT_D - CAO * (i + 0.5), cu = [78, DAT_D - 40 - (4 - i) * 74]
          if (u < 1) return
          const ep = xung(ta, t0, t0 + 0.24)
          s += G(THAP, Y + 8 * ep, 0, 1 + 0.08 * ep, hopQ(MAUH[i]), 1 - 0.1 * ep)
          for (const sd of [-1, 1]) s += toe(THAP + sd * 100, Y + CAO / 2 - 14, (ta - t0) / 0.35, { n: 4, r: 24, d: 54, w: 15, mau: '#b89b70', g0: sd < 0 ? 140 : -50, g1: sd < 0 ? 230 : 40 })
        })
        if (xong) { s += giayMau(ta, 4.25, 30); s += toe(761, 140, (ta - 4.25) / 0.45, { n: 12, r: 70, d: 90, w: 17, mau: '#f3bf3f' }) }
        sau(mo(h, s))
        let o = ''
        // Hộp đang bay.
        XEP.forEach((t0, i) => {
          const u = (ta - t0 + 0.42) / 0.42
          if (u <= 0 || u >= 1) return
          const Y = DAT_D - CAO * (i + 0.5), a = muot(u)
          o += G(tron(150, THAP, u), tron(DAT_D - 300, Y, u) - 170 * S(u * PI), 20 * S(u * PI), tron(0.58, 1, a), hopQ(MAUH[i]))
        })
        if (ta > 6.5) o += cuon(758, 206, 26, 20, 1)
        ve(mo(h, o))
      }
    },
  }
}
