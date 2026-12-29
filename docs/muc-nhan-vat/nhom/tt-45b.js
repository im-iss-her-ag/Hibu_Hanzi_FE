/* CHỮ TRỪU TƯỢNG · 45. Lời nói, đánh giá, dạy dỗ   (giao-viec-20.md)
   Mẻ 7: 释 译 辞 训 授 戒 励 赏 默. Mỗi chữ một bối cảnh riêng; hiệu ứng nền nằm ở x.sau, đồ dựng trong dung mờ theo hien. */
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


  /** Vẽ theo toạ độ riêng của một nhân vật, đi theo người. */
  const theoNguoi = (m, p, s) => `<g transform="matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})">${s}</g>`
  /** Một khúc xúc tu trơn thon (vẽ lớp trước): cong Bézier từ A qua B tới C, bề dày w0 → w1. */
  const thon = (A, B, C1, w0, w1) => {
    const T = [], P = []
    for (let i = 0; i <= 16; i++) {
      const u = i / 16, v = 1 - u, x = v * v * A[0] + 2 * v * u * B[0] + u * u * C1[0], y = v * v * A[1] + 2 * v * u * B[1] + u * u * C1[1]
      const dx = v * (B[0] - A[0]) + u * (C1[0] - B[0]), dy = v * (B[1] - A[1]) + u * (C1[1] - B[1]), L = Math.hypot(dx, dy) || 1, w = tron(w0, w1, u) / 2
      T.push(`${f(x - (dy / L) * w)} ${f(y + (dx / L) * w)}`); P.unshift(`${f(x + (dy / L) * w)} ${f(y - (dx / L) * w)}`)
    }
    const d = `M${T.join('L')}L${P.join('L')}Z`
    return mien(d, 'var(--muc)', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`) + cham(f(C1[0]), f(C1[1]), f(w1 / 2), 'var(--muc)')
  }
  /** Bong bóng thoại: tâm (x, y), rộng w, cao h, đuôi chỉ về (tx, ty), phóng k, trong là hình quanh (0, 0). */
  const bong = (x, y, w, h, tx, ty, k, trong, vien = '#9fb2bd') => {
    if (k <= 0.02) return ''
    const bx = kep((tx - x) / 2, -w * 0.25, w * 0.25), by = ty > y ? h / 2 - 8 : -h / 2 + 8
    return G(x, y, 0, k, mien(`M${f(bx - 26)} ${f(by)}L${f(tx - x)} ${f(ty - y)}L${f(bx + 26)} ${f(by)}Z`, '#fffdf6', `stroke="${vien}" stroke-width="8" stroke-linejoin="round"`) + hop(-w / 2, -h / 2, w / 2, h / 2, Math.min(56, h / 2), '#fffdf6', `stroke="${vien}" stroke-width="8"`) + mien(`M${f(bx - 22)} ${f(by - (ty > y ? 8 : -8))}L${f(bx)} ${f(by + (ty > y ? 10 : -10))}L${f(bx + 22)} ${f(by - (ty > y ? 8 : -8))}Z`, '#fffdf6') + trong)
  }
  const AO_THAN = 'M-25-36Q0-29 25-36L30-8Q0 0-30-8Z'
  const ao = (mau) => mien(AO_THAN, mau) + net('M-9-33L0-26L9-33', '#fffdf6', 2.6)
  const qua = (x, y, r, mau) => cham(x, y, r, mau, `stroke="${GIAY}" stroke-width="6"`)
  /* Hình nhỏ trong bong bóng. */
  const tao = (s = 1) => G(0, 0, 0, s, mien('M0-30C-22-52-58-34-50 2C-44 34-22 48 0 36C22 48 44 34 50 2C58-34 22-52 0-30Z', '#d0392d') + net('M0-32Q2-50 14-56', '#6b4424', 8) + mien('M8-46Q30-64 40-44Q22-34 8-46Z', '#4f9246'))
  const matTroi = () => cham(0, 0, 26, '#f0bd28') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * PI) / 4; return net(`M${f(36 * C(a))} ${f(36 * S(a))}L${f(52 * C(a))} ${f(52 * S(a))}`, '#ef8a22', 9) }).join('')
  const caNho = (mau = '#3d77b8') => mien('M44 0C30-34-20-36-40-10L-60-28L-54 0L-60 28L-40 10C-20 36 30 34 44 0Z', mau) + cham(20, -8, 7, '#fffdf6') + cham(21, -8, 3.4, M.muc)
  const cayNho = () => hop(-9, 4, 9, 50, 3, '#8a5630') + cham(0, -14, 32, '#4f9246') + cham(-24, 4, 22, '#4f9246') + cham(24, 4, 22, '#4f9246')
  const dua = () => net('M6 52Q14 10 -4-22', '#8a5630', 13) + mien('M-4-24Q-40-52-58-20Q-30-30-4-24ZM-4-24Q-20-62 16-54Q4-42-4-24ZM-4-24Q34-54 52-20Q24-32-4-24ZM-4-24Q28-18 30 10Q14-10-4-24ZM-4-24Q-36-20-40 8Q-22-12-4-24Z', '#4f9246') + cham(-6, -18, 9, '#6b4424') + cham(10, -20, 9, '#6b4424')
  const nui = () => mien('M-60 40L-14-42L8-4L24-26L62 40Z', '#4a8a7a') + mien('M-26-20L-14-42L-2-20L-10-24L-15-16L-20-23Z', '#fffdf6') + mien('M15-12L24-26L34-10L27-12L23-6L20-12Z', '#fffdf6')

  const noiChu = DO_CANH.noiChu
  /** Tua vẽ bằng thon luôn có chấm tròn che gốc cho liền vào thân. */
  const tua = (A, B, C1, w0 = 30, w1 = 22) => thon(A, B, C1, w0, w1) + cham(f(A[0]), f(A[1]), f(w0 * 0.6), 'var(--muc)')
  const hoi = (x, y, co, mau = M.son) => so(x, y, '?', co, mau, `stroke="${GIAY}" stroke-width="10" paint-order="stroke"`)
  const sao = (x, y, r, mau = '#f3bf3f', vien = '#b57c1f') => { let d = ''; for (let i = 0; i < 10; i++) { const a = -PI / 2 + (i * PI) / 5, R = i % 2 ? r * 0.46 : r; d += `${i ? 'L' : 'M'}${f(x + C(a) * R)} ${f(y + S(a) * R)}` } return mien(d + 'Z', mau, `stroke="${vien}" stroke-width="${f(r * 0.09)}" stroke-linejoin="round"`) }
  const bongDen = () => cham(0, -10, 30, '#f3bf3f', `stroke="${GIAY}" stroke-width="7"`) + cham(-9, -20, 8, '#fffdf6') + hop(-14, 16, 14, 40, 5, '#8e98a3') + [0, 1, 2, 3, 4].map((j) => { const a = -PI + (j * PI) / 4; return net(`M${f(44 * C(a))} ${f(-10 + 44 * S(a))}L${f(62 * C(a))} ${f(-10 + 62 * S(a))}`, '#f3bf3f', 9) }).join('')

  /* ================= 释: gỡ cái nút rối thành ba bước ================= */
  /** Nút ba lá để hở hai đầu: điểm theo u từ 0 tới 1, kèm chỗ nào đè lên trên. */
  const NUT = (() => {
    const P = [[-178, 150], [-118, 138], [-62, 122]], N = 120
    for (let i = 0; i <= N; i++) { const t = PI + 0.42 + (i / N) * (2 * PI - 0.84); P.push([(S(t) + 2 * S(2 * t)) * 48, -(C(t) - 2 * C(2 * t)) * 44]) }
    P.push([62, 122], [118, 138], [178, 150])
    const tren = []
    const cat = (a, b, c, d) => { const x = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return x(a, b, c) * x(a, b, d) < 0 && x(c, d, a) * x(c, d, b) < 0 }
    const ds = []; for (let i = 0; i < P.length - 1; i++) for (let j = i + 4; j < P.length - 1; j++) if (cat(P[i], P[i + 1], P[j], P[j + 1])) ds.push(i, j)
    ds.sort((a, b) => a - b); ds.forEach((i, k) => k % 2 === 0 && tren.push(i))
    return { P, tren }
  })()
  const day = (pts, w) => { const d = 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L'); return net(d, '#8a5a24', w + 10) + net(d, '#e8b35c', w) }
  /** Nút vẽ tới phần u của sợi dây. */
  const veNut = (u = 1, w = 26) => {
    const n = Math.max(2, Math.round(u * NUT.P.length)); let s = day(NUT.P.slice(0, n), w)
    for (const i of NUT.tren) if (i + 4 < n) s += day(NUT.P.slice(Math.max(0, i - 4), i + 5), w)
    const [x, y] = NUT.P[n - 1]; if (u < 0.999) s += cham(f(x), f(y), w * 0.8, M.son, `stroke="${GIAY}" stroke-width="6"`)
    return s
  }
  const BUOC = [0.4, 0.68, 1], T_BUOC = [1.8, 2.8, 3.8], THE_X = [184, 512, 840]
  CANH.释 = {
    lon: 2.65, dat: 964, D: 8.2,
    vai: { ban: { ai: 'muctinh', x: 178, lon: 1.25, them: ['aomau lam', 'mieng 0.2 meo 1.6 o 4.9 cuoito 6 ngang 7.2 cuoito 8.2'] }, muc: { ai: 'muctinh', x: 846, lon: 1.25, them: ['mieng 0.2 cuoi 1.8 ha 2.3 cuoi 2.8 ha 3.3 cuoi 3.8 ha 4.3 cuoi 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const b = the.ban, p = the.muc
      b.nhinRot = 0; p.nhinRot = 0; b.gx = 0.7; b.gy = -0.6; p.gx = -0.8; p.gy = -0.7
      b.rot += 6 * S(ta * 7) * khoang(ta, 0.5, 1.5, 0.2)
      const chi = khoang(ta, 1.6, 4.6, 0.25); buong(p, 'T', [-60, -112 + 6 * S(ta * 6)], chi, { k: 0.6 })
      T_BUOC.forEach((t) => (p.q -= 0.05 * xung(ta, t, t + 0.35)))
      if (ta > 5 && ta < 5.8) { b.mat = 'vui'; b.dy -= 14 * xung(ta, 5.0, 5.4) }
      const gio = muot((ta - 5.75) / 0.3); buong(b, 'P', [40, -132], gio, { k: 0.5 }); buong(b, 'T', [-40, -132], gio, { k: 0.5 }); if (ta > 5.9) b.gy = -1
      if (ta > 7.2) { b.mat = 'vui'; p.mat = 'vui' }
      if (ta > 6 && ta < 7.2) p.gy = -0.4
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mb = x.vai.ban.m
      return (ta, the, { hien }) => {
        const h = kep(hien), b = the.ban
        let s = nen('#cfe8f2') + hop(-20, 660, 1044, 1044, 0, '#5a9fc4')
        for (let i = 0; i < 9; i++) { const X = ((i * 137 + ta * 24) % 1100) - 40, Y = 700 + (i % 3) * 60; s += net(`M${f(X)} ${Y}q18-14 36 0t36 0`, '#a9d6ec', 8) }
        s += gach(906, '#b9854e', '#8a5630') + net('M80 906V1044M330 906V1044M600 906V1044M860 906V1044', '#8a5630', 8)
        s += hop(486, 560, 538, 930, 10, '#8a5630', `stroke="#6b4424" stroke-width="6"`) + hop(476, 540, 548, 566, 10, '#6b4424')
        s += G(512, 552, 0, 1.1, veNut(1, 28))
        sau(mo(h, s))
        let o = ''
        T_BUOC.forEach((t0, i) => {
          const u = muot((ta - t0) / 0.45); if (u <= 0) return
          const X = tron(512, THE_X[i], u), Y = tron(552, 175, u) - 50 * S(u * PI), k = tron(0.3, 0.88, u) + 0.08 * xung(ta, t0 + 0.4, t0 + 0.65)
          let t = hop(-146, -152, 146, 138, 30, '#fffdf6', `stroke="#b9975f" stroke-width="10"`) + G(0, -14, 0, 0.66, veNut(BUOC[i], 30))
          t += cham(-108, -114, 34, i === 2 && ta > 5 ? '#2fae4a' : M.son) + so(-108, -114, String(i + 1), 48, '#fffdf6')
          o += G(X, Y, 0, k, t)
          if (i < 2 && ta > t0 + 0.55) o += G((THE_X[i] + THE_X[i + 1]) / 2, 175, 0, nay((ta - t0 - 0.55) / 0.3), mien('M-12-18L14 0L-12 18Z', '#56616b', `stroke="${GIAY}" stroke-width="5"`))
        })
        // Ba dấu hỏi quanh đầu, mỗi bước tan một dấu.
        ;[[68, 548], [178, 496], [290, 548]].forEach(([X, Y], i) => {
          const t1 = T_BUOC[i] + 0.3, k = nay((ta - 0.6 - i * 0.18) / 0.3)
          if (ta < t1) o += G(X, Y + 7 * S(ta * 5 + i * 2), 8 * S(ta * 4 + i), k, hoi(0, 0, 84))
          else o += khoi(X, Y, (ta - t1) / 0.45, 66)
        })
        // Mắt xoắn.
        const xo = khoang(ta, 0.55, 1.6, 0.12)
        if (xo > 0.01) { let t = ''; for (const q of [-1, 1]) { let d = ''; for (let i = 0; i <= 30; i++) { const a = i * 0.45 + ta * 9 * q, r = (i / 30) * 9; d += `${i ? 'L' : 'M'}${f(q * 13 + C(a) * r)} ${f(-52 + S(a) * r)}` } t += cham(q * 13, -52, 11, '#fffdf6') + net(d, M.muc, 2.6) } o += mo(xo, theoNguoi(mb, b, t)) }
        // À! rồi tự thắt.
        const den = nay((ta - 5.05) / 0.3) * (1 - muot((ta - 5.65) / 0.2)); if (den > 0.01) o += G(178, 530, 0, den, bongDen())
        const that = muot((ta - 5.95) / 1.2)
        if (that > 0) {
          const [ax, ay] = mb.raSan(b, b.tay.T.c), [bx, by] = mb.raSan(b, b.tay.P.c), cx = (ax + bx) / 2, cy = Math.min(ay, by) - 76
          o += G(cx, cy, 0, 0.66, veNut(tron(0.12, 1, that), 30)) + net(`M${f(ax)} ${f(ay)}L${f(cx - 117)} ${f(cy + 99)}`, '#e8b35c', 17) + (that > 0.98 ? net(`M${f(bx)} ${f(by)}L${f(cx + 117)} ${f(cy + 99)}`, '#e8b35c', 17) : '')
          o += toe(cx, cy, (ta - 7.2) / 0.45, { n: 10, r: 130, d: 40, w: 11, mau: '#d98a1e' })
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 译: Hello chui vào tai này, 你好 chui ra miệng kia ================= */
  const chu = (t, co, mau) => so(0, 0, t, co, mau)
  CANH.译 = {
    lon: 2.6, dat: 964, D: 8.4,
    vai: {
      muc: { ai: 'muctinh', x: 512, y: 590, lon: 1.18, them: [`mieng 0.2 cuoi 1.8 meo 2.55 ha 3.1 cuoi 4.4 meo 4.75 hato 5.2 cuoi 8.4`] },
      a: { ai: 'muctinh', x: 172, lon: 1.1, them: ['mieng 0.2 cuoi 0.8 ha 1.3 cuoi 4.9 cuoito 8.4'] },
      b: { ai: 'muctinh', x: 852, lon: 1.1, them: ['mieng 0.2 cuoi 3.0 cuoito 3.6 ha 4.1 cuoi 5.0 cuoito 8.4'] },
    },
    dien: [],
    gan(ta) { return muot((ta - 5.45) / 0.55) },
    sua(the, ta, vai) {
      const p = the.muc, a = the.a, b = the.b, g = this.gan(ta)
      for (const k in the) the[k].nhinRot = 0
      p.dat = 0; a.dx += (222 * g) / vai.a.m.s; b.dx -= (222 * g) / vai.b.m.s
      a.dy -= 13 * Math.abs(S(ta * 11)) * khoang(ta, 5.45, 6.0, 0.1); b.dy -= 13 * Math.abs(S(ta * 11)) * khoang(ta, 5.45, 6.0, 0.1)
      a.gx = 0.8; a.gy = -0.5; b.gx = -0.8; b.gy = -0.5
      const nghi = khoang(ta, 1.75, 2.5, 0.1) + khoang(ta, 4.35, 4.75, 0.1); if (nghi > 0.5) { p.gy = -1; p.rot += 4 * S(ta * 13) * nghi }
      p.gx = ta < 1.8 ? -0.9 : ta > 2.6 && ta < 3.5 ? 0.9 : ta > 3.6 && ta < 4.3 ? 0.9 : ta > 4.75 && ta < 5.4 ? -0.9 : 0
      if (ta > 3.2 && ta < 3.6) b.mat = 'vui'; if (ta > 5.3) a.mat = 'vui'
      if (ta > 6.2) {
        const lac = 8 * S(ta * 12) * khoang(ta, 6.2, 7.8, 0.2)
        buong(a, 'P', [(512 - 6 - (vai.a.m.x + 222)) / vai.a.m.s, -38 + lac], muot((ta - 6.1) / 0.25), { k: 0.5 }); buong(b, 'T', [(512 + 6 - (vai.b.m.x - 222)) / vai.b.m.s, -38 + lac], muot((ta - 6.1) / 0.25), { k: 0.5 })
        a.mat = 'vui'; b.mat = 'vui'; a.gx = 0.6; b.gx = -0.6; a.gy = 0; b.gy = 0
      }
      const uong = khoang(ta, 5.8, 7.9, 0.3); buong(p, 'P', [22, -38], uong, { k: 1.1 }); if (uong > 0.5) { p.mat = 'vui'; p.rot -= 7 * muot(Math.sin((ta - 6.2) * 3)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, ma = x.vai.a.m, mb = x.vai.b.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = hop(-20, -20, 512, 1044, 0, '#fbe3bf') + hop(512, -20, 1044, 1044, 0, '#f5d3d0') + gach(964, '#c9a878', '#a8895f')
        s += net('M430 620L398 962M594 620L626 962M414 800H610', '#8a5630', 22) + hop(384, 590, 640, 630, 16, '#a86f3c', vienGiay(8))
        sau(mo(h, s))
        let o = ''
        o += theoNguoi(ma, the.a, ao('#ef8a22') + mien('M-38-92Q-44-132 0-132T38-92Q34-108 20-108Q16-96 6-106Q-4-96-14-108Q-28-94-38-92Z', '#f3cf55', 'stroke="#c99a1e" stroke-width="2"'))
        o += theoNguoi(mb, the.b, ao('#d0392d'))
        // Tai nghe.
        o += theoNguoi(m, p, net('M-40-70Q-52-142 0-142T40-70', '#56616b', 9) + hop(-50, -80, -31, -48, 9, '#3d77b8', `stroke="${GIAY}" stroke-width="3"`) + hop(31, -80, 50, -48, 9, '#3d77b8', `stroke="${GIAY}" stroke-width="3"`))
        const tai = (q) => m.raSan(p, [q * 42, -64]), mieng1 = m.raSan(p, [0, -43])
        const ma1 = khoang(ta, 1.75, 2.55, 0.12) + khoang(ta, 4.35, 4.8, 0.1)
        if (ma1 > 0.02) {
          o += mo(ma1, theoNguoi(m, p, E(-23, -42, 9 + 2 * S(ta * 14), 7, '#ef7f93') + E(23, -42, 9 - 2 * S(ta * 14), 7, '#ef7f93')))
          const banh = (X, Y, r, q, mau) => G(X, Y, ta * 190 * q, ma1, Array.from({ length: 8 }, (_, i) => net(`M${f(r * C((i * PI) / 4))} ${f(r * S((i * PI) / 4))}L${f(r * 1.36 * C((i * PI) / 4))} ${f(r * 1.36 * S((i * PI) / 4))}`, mau, r * 0.42)).join('') + cham(0, 0, r, mau) + cham(0, 0, r * 0.38, '#fffdf6'))
          o += banh(452, 150, 38, 1, '#8e98a3') + banh(562, 130, 28, -1.3, '#d98a1e')
        }
        const noi = (X, Y, w, t, co, mau, tx, ty, k) => bong(X, Y, w, 156, tx, ty, k, chu(t, co, mau), mau)
        /** Bong bóng bay: từ A chui vào B, bé dần. */
        const bay = (A, B, u, w, t, co, mau) => (u <= 0 || u >= 1 ? '' : G(tron(A[0], B[0], muot(u)), tron(A[1], B[1], muot(u)) - 80 * S(u * PI), 14 * S(u * PI), tron(1, 0.16, u * u), hop(-w / 2, -78, w / 2, 78, 66, '#fffdf6', `stroke="${mau}" stroke-width="9"`) + chu(t, co, mau)))
        const CAM = '#d9731a', DO = '#c22f24'
        if (ta < 1.3) o += noi(196, 544, 320, 'Hello', 108, CAM, 172, 690, nay((ta - 0.8) / 0.3))
        o += bay([196, 544], tai(-1), (ta - 1.3) / 0.45, 320, 'Hello', 108, CAM)
        // Ra miệng sang phải.
        const u1 = (ta - 2.6) / 0.5
        if (u1 > 0 && ta < 3.6) { const k = muot(u1); o += G(tron(mieng1[0], 816, k), tron(mieng1[1], 530, k), 0, tron(0.2, 1, k) * (1 - muot((ta - 3.4) / 0.18)), hop(-150, -82, 150, 82, 70, '#fffdf6', `stroke="${DO}" stroke-width="9"`) + chu('你好', 108, DO)) }
        if (ta > 3.62 && ta < 4.05) o += noi(820, 530, 300, '你好', 108, DO, 852, 690, nay((ta - 3.62) / 0.25))
        o += bay([820, 530], tai(1), (ta - 4.05) / 0.4, 300, '你好', 108, DO)
        const u2 = (ta - 4.75) / 0.5
        if (u2 > 0 && ta < 5.8) { const k = muot(u2); o += G(tron(mieng1[0], 200, k), tron(mieng1[1], 530, k), 0, tron(0.2, 1, k) * (1 - muot((ta - 5.55) / 0.2)), hop(-166, -82, 166, 82, 70, '#fffdf6', `stroke="${CAM}" stroke-width="9"`) + chu('Hello', 108, CAM)) }
        // Hai bạn bắt tua.
        o += toe(512, 872, (ta - 6.35) / 0.45, { n: 8, r: 46, d: 40, w: 11, mau: '#d98a1e' })
        if (ta > 6.5) for (const [X, Y, d] of [[428, 760, 0], [596, 752, 0.3], [512, 720, 0.6]]) o += lapLanh(X, Y, 26 * muot((ta - 6.5 - d * 0.4) / 0.3) * (0.7 + 0.3 * S((ta + d) * 9)))
        // Cốc nước.
        const uong = khoang(ta, 5.8, 7.9, 0.3)
        if (uong > 0.01) { const [tx, ty] = m.raSan(p, p.tay.P.c); o += G(tx - 8, ty - 6, -34 * muot(Math.sin((ta - 6.2) * 3)), uong, mien('M-30-38H30L22 34H-22Z', '#eef8fb', `stroke="#8fb0b8" stroke-width="7" stroke-linejoin="round"`) + mien('M-24-10H24L19 29H-19Z', '#6db4dc') + net('M8-34L22-68', M.son, 9)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 辞: đặt đơn, ôm thùng đồ, ra cửa đầy nắng ================= */
  CANH.辞 = {
    lon: 2.6, dat: 934, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 372, lon: 1.3, them: ['mieng 0.2 ngang 2.4 cuoi 4.4 o 4.9 cuoi 6.2 cuoito 8.2'] }, sep: { ai: 'muctinh', x: 852, y: 820, lon: 1.15, them: ['mieng -32:1 0.2 ngang 3 o 3.6 ngang 4.6 meo 6.6 cuoi 8.2'] } },
    dien: [],
    mucX(ta) { return moc(ta, [[0, 372], [0.5, 372], [1.4, 520], [3.9, 520], [4.2, 486], [5.6, 168], [9, 168]])[0] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, c = the.sep, di = khoang(ta, 0.5, 1.4, 0.15) + khoang(ta, 4.2, 5.6, 0.15)
      p.nhinRot = 0; c.nhinRot = 0; c.dat = 0; p.dx += (this.mucX(ta) - m.x) / m.s
      p.dy -= 13 * Math.abs(S(ta * 10)) * di; p.rot += 4 * S(ta * 10) * di
      p.gx = ta < 3.7 ? 0.8 : ta < 5.9 ? -0.9 : 0.8
      // Ôm đơn, đặt xuống, cúi chào.
      const om = khoang(ta, 0.25, 1.65, 0.2); buong(p, 'P', [30, -24], om, { k: 1.2 }); buong(p, 'T', [-30, -24], om, { k: 1.2 })
      const dat = khoang(ta, 1.6, 2.2, 0.2), v = muot((ta - 1.7) / 0.3); toi(m, p, 'P', tron(560, 688, v), tron(850, 790, v), dat, { k: 0.6 })
      const cui = khoang(ta, 2.3, 2.95, 0.18); p.rot += 21 * cui; p.q += 0.07 * cui; if (cui > 0.5) { p.mat = 'ngu' }
      const thung = muot((ta - 3.5) / 0.3); buong(p, 'P', [41, -22], thung * (1 - muot((ta - 6.0) / 0.25)), { k: 0.9 }); buong(p, 'T', [-41, -22], thung, { k: 0.9 })
      const vay = muot((ta - 6.2) / 0.25); buong(p, 'P', [54, -112 + 16 * S(ta * 9)], vay, { k: 0.7 })
      if (ta > 6.3) p.mat = 'vui'
      // Sếp đọc, ria rung, giơ khăn.
      c.gx = ta < 2.9 ? -0.8 : ta < 3.7 ? -0.3 : -1; c.gy = ta > 2.9 && ta < 3.7 ? 0.15 : 0
      const doc = khoang(ta, 2.9, 3.9, 0.2); buong(c, 'T', [-46, -34], doc, { k: 0.8 })
      const khan = muot((ta - 6.45) / 0.3); buong(c, 'T', [-56, -108 + 12 * S(ta * 8)], khan, { k: 0.6 })
      if (ta > 6.8) c.mat = 'ngu'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mc = x.vai.sep.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, c = the.sep, mc1 = muot((ta - 4.35) / 0.55)
        let s = nen('#e3e8ee') + gach(930, '#b49a80', '#8a705a')
        // Cửa sổ, đồng hồ.
        s += hop(420, 190, 690, 420, 10, '#cfe5ef', `stroke="#fffdf6" stroke-width="14"`) + net('M555 190V420M420 305H690', '#fffdf6', 10) + cham(880, 250, 60, '#fffdf6', `stroke="#56616b" stroke-width="9"`) + net('M880 250V212M880 250L908 262', '#56616b', 9)
        // Cửa ra, nắng.
        s += hop(36, 380, 296, 934, 8, '#8a5630')
        s += hop(56, 400, 276, 930, 0, mc1 > 0.02 ? '#ffe9a0' : '#c98d50')
        if (mc1 > 0.02) { s += cham(214, 476, 42, '#ffc93c') + mien('M56 930Q120 840 170 880T276 850V930Z', '#a9d18a') + mo(mc1 * 0.55, mien('M276 400L520 932H276Z', '#fff2b8')); s += mien(`M56 400L${f(tron(276, 90, mc1))} ${f(400 + 26 * mc1)}V${f(930 + 26 * mc1)}L56 930Z`, '#c98d50', `stroke="#8a5630" stroke-width="7" stroke-linejoin="round"`) + cham(f(tron(250, 80, mc1)), 690, 9, '#f3d37a') }
        else s += hop(86, 440, 246, 620, 8, '#b4763e') + hop(86, 660, 246, 870, 8, '#b4763e') + cham(250, 660, 12, '#f3d37a')
        // Ghế sếp.
        s += hop(754, 540, 950, 830, 50, '#56616b')
        sau(mo(h, s))
        let o = ''
        // Ria, cà vạt của sếp.
        const rg = 5 * S(ta * 38) * khoang(ta, 3.05, 3.7, 0.1)
        o += theoNguoi(mc, c, net(`M0 ${f(-44 + rg * 0.3)}Q-11 ${f(-49 + rg)}-24 ${f(-36 - rg)}M0 ${f(-44 + rg * 0.3)}Q11 ${f(-49 - rg)} 24 ${f(-36 + rg)}`, '#cfc8bb', 6.5) + mien('M-5-23H5L8-7L0 0L-8-7Z', M.son))
        o += hop(646, 796, 1020, 828, 10, '#a86f3c', vienGiay(8)) + hop(668, 826, 998, 934, 8, '#8a5630') + hop(700, 848, 966, 906, 8, '#a86f3c') + net('M806 876H860', '#f3d37a', 9) + E(942, 788, 26, 10, '#3d77b8') + net('M942 786V748', '#3d77b8', 10) + mien('M912 752Q942 720 972 752Z', '#3d77b8')
        const don = (X, Y, g, k, ky) => G(X, Y, g, k, hop(-44, -56, 44, 56, 6, '#fffdf6', `stroke="#b9975f" stroke-width="6"`) + hop(-26, -36, 4, 22, 3, '#8a5630') + cham(-3, -5, 3.6, '#f3d37a') + net('M4-6H32M20-19L33-6L20 7', M.son, 8) + net('M-26 36H26', '#a8895f', 6), ky)
        // Đơn: ôm, đặt lên bàn, sếp cầm đọc.
        if (ta < 1.7) { const [ax, ay] = m.raSan(p, [0, -18]); o += mo(muot((ta - 0.25) / 0.2), don(ax, ay, 0, 0.95, 0.95)) }
        else if (ta < 2.95) { const v = muot((ta - 1.7) / 0.3), [ax, ay] = m.raSan(p, [0, -18]); o += don(tron(ax, 700, v), tron(ay, 790, v), tron(0, -8, v), 1, tron(1, 0.38, v)) }
        else { const u = muot((ta - 2.95) / 0.25), v = muot((ta - 3.75) / 0.25); o += don(tron(tron(700, 708, u), 720, v), tron(tron(790, 738, u), 790, v), tron(-8, -6, u), 1, tron(tron(0.38, 1, u), 0.38, v)) }
        o += toe(700, 784, (ta - 2.0) / 0.35, { n: 5, r: 40, d: 30, w: 8, mau: '#8a705a', g0: -160, g1: -20 })
        if (ta > 3.05 && ta < 3.75) for (const q of [-1, 1]) o += net(`M${f(852 + q * 76)} 744l${q * 24}-8M${f(852 + q * 80)} 766h${q * 26}`, '#56616b', 8)
        // Thùng đồ.
        const thung = muot((ta - 3.5) / 0.3)
        if (thung > 0.01) {
          const ha = muot((ta - 6.0) / 0.25), [ax, ay] = m.raSan(p, [-12 * ha, -9]), X = ax, Y = ay
          o += G(X, Y, 0, thung, G(-18, 0, 0, 1, net('M-46-34V-66', '#4d8a3c', 9) + mien('M-46-62Q-78-62-80-90Q-52-92-46-62ZM-46-68Q-40-104-14-100Q-16-74-46-68Z', '#6cab4e') + hop(-64, -44, -30, -18, 6, '#b4623a')) + hop(22, -58, 58, -22, 7, '#3d77b8') + net('M58-48q18 6 0 18', '#3d77b8', 7) + mien('M-92-30H92L80 42H-80Z', '#d9a05b', `stroke="#8a5630" stroke-width="7" stroke-linejoin="round"`) + net('M-86-10H86', '#8a5630', 6))
        }
        // Khăn của sếp.
        const khan = muot((ta - 6.45) / 0.3)
        if (khan > 0.01) { const [ax, ay] = mc.raSan(c, c.tay.T.c), bay = S(ta * 8); o += G(ax, ay, 14 * bay, khan, mien(`M0 0L-62${f(-34 + 8 * bay)}Q-80-4 -66 30Q-30 ${f(20 - 8 * bay)} 0 0Z`, '#fffdf6', `stroke="#8e98a3" stroke-width="5" stroke-linejoin="round"`) + net('M-20 6L-60-20', '#8fd0ee', 6)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 训: ra lệnh bằng tua, chó làm theo, rồi đòi ba khúc xương ================= */
  const xuong = (s = 1) => G(0, 0, -18, s, net('M-30 0H30', '#8a7a5a', 26) + [[-34, -12], [-34, 12], [34, -12], [34, 12]].map(([a, b]) => cham(a, b, 15, '#8a7a5a')).join('') + net('M-30 0H30', '#fffdf6', 17) + [[-34, -12], [-34, 12], [34, -12], [34, 12]].map(([a, b]) => cham(a, b, 10.5, '#fffdf6')).join(''))
  const muiTen = (d, x, y, g) => net(d, '#fffdf6', 20) + net(d, M.son, 12) + G(x, y, g, 1, mien('M-14-18L18 0L-14 18Z', M.son, `stroke="#fffdf6" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`))
  CANH.训 = {
    lon: 2.5, dat: 930, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 190, lon: 1.45, them: ['mieng 0.2 cuoi 0.8 ha 1.2 cuoi 1.8 cuoito 2.8 ha 3.1 cuoi 3.8 cuoito 4.8 ha 5.2 cuoi 6.2 o 7 cuoito 8.2'] }, cho: { ai: 'cho', x: 700, lon: 1.82 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, c = the.cho, mc = vai.cho.m
      p.nhinRot = 0; c.nhinRot = 0; p.gx = 0.9; p.gy = -0.1; c.gx = -0.6; c.gy = -0.3
      const l1 = khoang(ta, 0.75, 1.55, 0.15); buong(p, 'P', [44, -140], l1, { k: 0.4 })
      const l2 = khoang(ta, 2.75, 3.45, 0.15); buong(p, 'P', [58 + 20 * C(ta * 16), -110 + 20 * S(ta * 16)], l2, { k: 0.5 })
      const l3 = khoang(ta, 4.75, 5.75, 0.2); buong(p, 'P', [76, -40], l3, { k: 0.4 })
      for (const t of [1.75, 3.75]) buong(p, 'T', [-54, -96], khoang(ta, t, t + 0.4, 0.15), { k: 0.6 })
      // Ngồi phịch.
      const ngoi = muot((ta - 1.1) / 0.18) * (1 - muot((ta - 2.9) / 0.2)) + muot((ta - 4.1) / 0.2) * (1 - muot((ta - 5.9) / 0.25))
      if (ngoi > 0) { const g = 17 * ngoi, a = (g * PI) / 180; c.rot += g; c.dx += 26 - 26 * C(a); c.dy += -26 * S(a) }
      c.q += 0.14 * xung(ta, 1.22, 1.55)
      // Lăn một vòng.
      const lan = muot((ta - 3.1) / 0.6); if (lan > 0 && lan < 1) { c.xoay = 360 * lan; c.dy -= 10 * S(lan * PI); c.dx += 22 * S(lan * PI) }
      for (const t of [1.85, 3.85]) if (ta > t + 0.3 && ta < t + 0.9) { c.mat = 'vui'; c.q += 0.06 * Math.abs(S((ta - t) * 20)) }
      c.dx -= (100 * muot((ta - 4.85) / 0.25) * (1 - muot((ta - 5.85) / 0.25))) / mc.s
      if (ta > 6.0) { c.dy -= 7 * Math.abs(S((ta - 6) * 7)); c.gy = -0.8 }
      if (ta > 6.3) { p.gy = -0.7; p.q += 0.05 * muot((ta - 6.3) / 0.3) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mc = x.vai.cho.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, c = the.cho
        let s = nen('#d9eef5') + gach(880, '#a9d18a', '#7fae62')
        for (let X = 20; X < 1024; X += 92) s += hop(X, 640, X + 30, 882, 10, '#e9d3a8')
        s += hop(-20, 690, 1044, 718, 8, '#dcc08c') + hop(-20, 790, 1044, 818, 8, '#dcc08c') + E(512, 946, 560, 70, '#c2e0a0')
        sau(mo(h, s))
        let o = ''
        const [tx, ty] = m.raSan(p, p.tay.P.c)
        const l1 = khoang(ta, 0.85, 1.55, 0.12); if (l1 > 0.02) o += mo(l1, muiTen(`M${f(tx + 66)} ${f(ty - 40)}V${f(ty + 80)}`, tx + 66, ty + 96, 90))
        const l2 = khoang(ta, 2.82, 3.5, 0.12); if (l2 > 0.02) o += mo(l2, muiTen(`M${f(tx - 58)} ${f(ty - 20)}A62 62 0 1 1 ${f(tx - 18)} ${f(ty + 60)}`, tx - 30, ty + 56, 195))
        const l3 = khoang(ta, 4.82, 5.7, 0.12); if (l3 > 0.02) o += mo(l3, muiTen(`M${f(tx - 30)} ${f(ty - 62)}h96`, tx + 80, ty - 62, 0))
        const [hx, hy] = mc.raSan(c, [-20, -40]), [hmx, hmy] = mc.raSan(c, [-20, -28])
        // Ngồi: đùi sau to chống xuống đất.
        const ngoi = muot((ta - 1.1) / 0.18) * (1 - muot((ta - 2.9) / 0.2)) + muot((ta - 4.1) / 0.2) * (1 - muot((ta - 5.9) / 0.25))
        if (ngoi > 0.05) { const [dx, dy] = mc.raSan(c, [34, -14]); o += G(dx, Math.min(dy, 884), 0, ngoi, E(0, 0, 82, 64, '#c07f35', `stroke="#f4d29a" stroke-width="9"`) + E(-22, 50, 74, 25, '#f4d29a', `stroke="#a86a26" stroke-width="6"`) + net('M-68 44v16M-44 46v18', '#a86a26', 6)) }
        for (const t of [1.8, 3.8]) {
          const u = (ta - t) / 0.45
          if (u > 0 && ta < t + 0.95) o += G(tron(230, hmx, muot(u)), tron(620, hmy, muot(u)) - 150 * S(kep(u) * PI), 420 * kep(u), 1 - muot((ta - t - 0.7) / 0.25), xuong(1))
          o += toe(hx, hy - 40, (ta - t - 0.45) / 0.4, { n: 7, r: 66, d: 36, w: 11, mau: '#d98a1e', g0: -175, g1: -5 })
        }
        // Đặt chân lên tua.
        const chan = muot((ta - 5.0) / 0.25) * (1 - muot((ta - 5.8) / 0.25))
        if (chan > 0.01) {
          const [ax, ay] = mc.raSan(c, [-8, -20]), X = tron(ax, tx + 6, chan), Y = tron(ay, ty - 16, chan), d = `M${f(ax)} ${f(ay)}Q${f((ax + X) / 2)} ${f(Math.max(ay, Y) + 20)} ${f(X)} ${f(Y)}`
          o += net(d, GIAY, 62) + net(d, '#c07f35', 48) + E(X, Y, 36, 27, '#f4d29a', `stroke="${GIAY}" stroke-width="6"`) + net(`M${f(X - 12)} ${f(Y - 18)}v17M${f(X + 8)} ${f(Y - 20)}v18`, '#c07f35', 6)
          o += toe(tx, ty - 30, (ta - 5.2) / 0.4, { n: 6, r: 50, d: 34, w: 10, mau: '#d98a1e', g0: -170, g1: -10 })
        }
        // Đòi ba khúc.
        const doi = nay((ta - 6.05) / 0.35)
        if (doi > 0.01) o += bong(700, 362, 430, 190, 660, 560, doi, [0, 1, 2].map((i) => G(-134 + i * 134, 0, 0, nay((ta - 6.3 - i * 0.28) / 0.3), xuong(1.25))).join(''))
        if (ta > 6.2) for (const t of [6.3, 6.9, 7.5]) { const u = (ta - t) / 0.35; if (u > 0 && u < 1) o += mo(1 - u * 0.6, net(`M${f(hx - 84 - 20 * u)} ${f(hy - 40)}l-32-16M${f(hx - 90 - 20 * u)} ${f(hy)}h-36M${f(hx - 84 - 20 * u)} ${f(hy + 40)}l-32 16`, '#56616b', 11)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 授: cuộn bằng đi từ tua thầy sang tua trò ================= */
  const MU_CU = (tua1) => mien('M-24-102Q0-112 24-102L23-116H-23Z', '#24232b') + mien('M-48-119L0-137L48-119L0-103Z', '#24232b', `stroke="${GIAY}" stroke-width="3" stroke-linejoin="round"`) + net(`M0-120Q${f(tua1 * 0.7)}-126 ${tua1}-112V-92`, '#f3bf3f', 3.6) + mien(`M${tua1 - 5}-93h10l2 13h-14Z`, '#f3bf3f') + cham(0, -120, 4, '#f3bf3f')
  const AO_CU = (mau, vien) => mien('M-29-37Q0-28 29-37L41-2Q0 8-41-2Z', mau) + mien('M-14-35L0-12L14-35L8-36L0-24L-8-36Z', vien)
  CANH.授 = {
    lon: 2.6, dat: 862, D: 8,
    vai: { thay: { ai: 'muctinh', x: 270, lon: 1.25, them: ['mieng 0.2 cuoi 1.6 cuoito 8'] }, tro: { ai: 'muctinh', x: 754, lon: 1.18, them: ['mieng 0.2 cuoi 2.6 o 3.3 cuoito 8'] } },
    dien: [],
    troCho(ta) { return moc(ta, [[0, 884, 966], [0.6, 884, 966], [1.6, 754, 862], [9, 754, 862]]) },
    thayX(ta) { return moc(ta, [[0, 270], [3.45, 270], [3.8, 424], [4.55, 424], [4.95, 276], [9, 276]])[0] },
    /** Chỗ cuộn bằng: 0 ở thầy, 1 ở giữa, 2 ở trò. */
    cuon(ta) { return muot((ta - 2.0) / 0.45) + muot((ta - 3.0) / 0.35) },
    sua(the, ta, vai) {
      const p = the.thay, q = the.tro, mp = vai.thay.m, mq = vai.tro.m, [qx, qy] = this.troCho(ta), di = khoang(ta, 0.6, 1.6, 0.15), c = this.cuon(ta), chup = muot((ta - 4.75) / 0.3)
      p.nhinRot = 0; q.nhinRot = 0; p.dat = 0.6; q.dat = 0.6
      p.dx += (this.thayX(ta) - mp.x) / mp.s; q.dx += (qx - mq.x) / mq.s; q.dy += (qy - mq.y) / mq.s - 22 * Math.abs(S((ta - 0.6) * 9)) * di
      p.gx = 0.8 * (1 - chup); q.gx = -0.8 * (1 - chup)
      // Tua hai bên cùng đỡ cuộn bằng.
      if (c <= 1) { const u = c; buong(p, 'P', [tron(34, (427 - mp.x) / mp.s, u), tron(-22, -38, u)], 1 - muot((ta - 3.0) / 0.3), { k: 0.8 }); buong(p, 'T', [-34, -22], 1 - muot(u * 2.2), { k: 0.8 }) }
      else buong(p, 'P', [tron((427 - mp.x) / mp.s, 36, c - 1), tron(-38, -24, c - 1)], 1 - (c - 1), { k: 0.8 })
      const t1 = muot((ta - 1.85) / 0.25); buong(q, 'T', [c <= 1 ? (597 - mq.x) / mq.s : tron((597 - mq.x) / mq.s, -34, c - 1), c <= 1 ? -40 : tron(-40, -22, c - 1)], t1, { k: 0.8 }); buong(q, 'P', [34, -22], muot((c - 1) * 1.6), { k: 0.8 })
      // Chỉnh tua mũ.
      const chinh = khoang(ta, 3.75, 4.55, 0.2), [mx, my] = mq.raSan(q, [-30, -104]); if (chinh > 0.01) toi(mp, p, 'P', mx - 8, my + 6 * S(ta * 18), chinh, { k: 0.5 })
      q.rot -= 9 * chinh
      if (ta > 5) { p.mat = 'vui'; q.mat = 'vui'; const v = muot((ta - 5) / 0.3); buong(p, 'T', [-54, -96], v, { k: 0.6 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mp = x.vai.thay.m, mq = x.vai.tro.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.thay, q = the.tro, c = this.cuon(ta)
        let s = nen('#cfe6f6') + mien('M120 240L512 90L904 240Z', '#e8dcc4') + hop(130, 240, 894, 300, 8, '#f3ead6')
        for (let i = 0; i < 5; i++) s += hop(158 + i * 170, 300, 218 + i * 170, 800, 8, '#f3ead6') + hop(148 + i * 170, 300, 228 + i * 170, 326, 4, '#e8dcc4')
        s += cham(512, 182, 34, '#f3bf3f') + gach(930, '#9cc487', '#7fae62') + hop(96, 858, 928, 900, 10, '#c98d50') + hop(60, 896, 964, 940, 8, '#a86f3c')
        for (const [X, mau] of [[60, '#e8577a'], [110, '#f3bf3f'], [920, '#e8577a'], [968, '#f3bf3f']]) s += net(`M${X} 862V800`, '#4d8a3c', 9) + [0, 1, 2, 3, 4].map((j) => cham(f(X + 17 * C(j * 1.26)), f(792 + 17 * S(j * 1.26)), 13, mau)).join('') + cham(X, 792, 10, '#fffdf6')
        sau(mo(h, s))
        let o = theoNguoi(mp, p, AO_CU('#b7322a', '#fffdf6') + MU_CU(30)) + theoNguoi(mq, q, AO_CU('#2f64a0', '#fffdf6') + MU_CU(tron(-20, -36, muot((ta - 4.0) / 0.4))))
        // Cuộn bằng thắt nơ.
        const [ax, ay] = mp.raSan(p, [0, -20]), [bx, by] = mq.raSan(q, [0, -20])
        const X = c <= 1 ? tron(ax, 512, c) : tron(512, bx, c - 1), Y = c <= 1 ? tron(ay, 784, c) : tron(784, by, c - 1)
        const giua = khoang(ta, 2.4, 3.05, 0.12)
        if (giua > 0.02) { let t = ''; for (let i = 0; i < 12; i++) { const a = (i * PI) / 6 + ta * 0.8; t += net(`M${f(120 * C(a))} ${f(82 * S(a))}L${f((168 + 18 * (i % 2)) * C(a))} ${f((124 + 14 * (i % 2)) * S(a))}`, '#f0ac1c', 14) } o += mo(giua, G(512, 784, 0, 1, t)) + lapLanh(400, 668, 34 * giua) + lapLanh(636, 676, 28 * giua) }
        o += G(X, Y, -6, 1, hop(-92, -30, 92, 30, 26, '#fdf3d3', `stroke="#b9975f" stroke-width="7"`) + E(-88, 0, 10, 26, '#e2c98f') + hop(-14, -34, 14, 34, 5, M.son) + mien('M0-22Q-38-62-46-28Q-30-16 0-22ZM0-22Q38-62 46-28Q30-16 0-22Z', M.son, `stroke="#8c2a22" stroke-width="4"`) + cham(0, -23, 11, '#8c2a22'))
        // Tua đỡ hiện lên trên cuộn bằng.
        const chot = (m, p1, t, dau) => { const [cx, cy] = m.raSan(p1, p1.tay[t].c); return cuon(cx, cy, 17, 17, dau) }
        if (ta < 3.2) o += chot(mp, p, 'P', 1); if (ta < 2.2) o += chot(mp, p, 'T', -1); if (ta > 2.05) o += chot(mq, q, 'T', -1); if (ta > 3.25) o += chot(mq, q, 'P', 1)
        // Máy ảnh chớp.
        const may = muot((ta - 4.6) / 0.3)
        if (may > 0.01) {
          o += G(512, tron(1100, 930, may), 0, 1, net('M-30 30L-52 80M30 30L52 80', '#56616b', 12) + hop(-66, -40, 66, 40, 14, '#3c3a42', vienGiay(7)) + cham(0, 2, 28, '#cfe5ef', `stroke="#8e98a3" stroke-width="9"`) + hop(24, -58, 58, -38, 6, '#3c3a42'))
          for (const t of [5.35, 6.15, 6.95]) { const u = (ta - t) / 0.35; if (u > 0 && u < 1) o += G(553, 880, 0, 1, mo(1 - u, mien('M0-74Q10-10 74 0Q10 10 0 74Q-10 10-74 0Q-10-10 0-74Z', '#fffdf6', `stroke="#f0ac1c" stroke-width="8"`))) + toe(553, 880, u, { n: 10, r: 80, d: 60, w: 9, mau: '#f0ac1c' }) }
        }
        o += giayMau(ta, 5.4, 22)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 戒: bẻ điếu thuốc, trời trong lại ================= */
  CANH.戒 = {
    lon: 2.9, dat: 946, D: 8,
    vai: { muc: { ai: 'muctinh', x: 330, lon: 1.16, them: ['mieng -31:1 0.2 ngang 0.7 o 0.9 ngang 1.1 o 1.3 ngang 2.9 rang 3.5 cuoi 5.6 o 6.4 cuoito 8'] } },
    dien: [],
    trong(ta) { return muot((ta - 4.2) / 1.2) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.nhinRot = 0
      const ho = khoang(ta, 0.55, 1.65, 0.15), nhip = Math.abs(S(ta * 9)); p.q += 0.07 * nhip * ho; p.rot += 6 * nhip * ho; if (nhip * ho > 0.6) p.mat = 'ngu'
      p.gx = ta < 1.9 ? 0.7 : ta < 2.9 ? 0.9 : 0.6; p.gy = ta > 1.9 && ta < 2.9 ? -0.9 : 0.1
      const cam = 1 - muot((ta - 2.9) / 0.15); buong(p, 'P', [66, -48], cam, { k: 0.6 })
      const be = muot((ta - 2.7) / 0.25) * (1 - muot((ta - 3.5) / 0.2)), tach = muot((ta - 3.0) / 0.12)
      buong(p, 'P', [56 + 14 * tach, -12], be, { k: 0.9 }); buong(p, 'T', [-56 - 6 * tach, -12], be, { k: 0.9 })
      const nem = khoang(ta, 3.55, 3.95, 0.12); buong(p, 'P', [72, -98], nem, { k: 0.5 })
      if (ta > 3 && ta < 3.5) p.mat = 'ngu'
      const hit = khoang(ta, 5.6, 6.7, 0.35); p.q -= 0.12 * hit; if (hit > 0.5) p.mat = 'ngu'
      if (ta > 6.8) { p.mat = 'vui'; const v = muot((ta - 6.8) / 0.3); buong(p, 'P', [46, -112], v, { k: 0.7 }); buong(p, 'T', [-46, -112], v, { k: 0.7 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, tr = this.trong(ta)
        const pha = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('')
        let s = nen(pha('#a9a59e', '#cdeaf8', tr)) + gach(946, pha('#8d877d', '#b6d196', tr), pha('#726c62', '#86ac68', tr))
        if (tr > 0) s += mo(tr, cham(150, 170, 66, '#ffd23c') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => net(`M${f(150 + 86 * C(i * 0.785 + ta * 0.4))} ${f(170 + 86 * S(i * 0.785 + ta * 0.4))}L${f(150 + 118 * C(i * 0.785 + ta * 0.4))} ${f(170 + 118 * S(i * 0.785 + ta * 0.4))}`, '#ffd23c', 13)).join('') + E(460, 150, 90, 34, '#fffdf6') + E(510, 126, 52, 34, '#fffdf6'))
        // Khói xám.
        if (tr < 1) for (let i = 0; i < 12; i++) { const u = (ta * 0.42 + i / 12) % 1, X = 120 + ((i * 263) % 800) + 46 * S(ta * 1.4 + i), Y = 900 - 700 * u; s += mo((1 - tr) * muot(u * 4) * 0.85, cham(f(X), f(Y), f(30 + 46 * u), '#8f8b85') + cham(f(X + 40), f(Y + 14), f(20 + 30 * u), '#8f8b85')) }
        // Biển cấm.
        const nhay = ta > 2 && ta < 2.75 && (ta - 2) % 0.28 < 0.16
        s += hop(826, 300, 850, 946, 8, '#8e98a3') + G(838, 222, 0, 1 + 0.13 * khoang(ta, 2, 2.75, 0.15), cham(0, 0, 136, nhay ? '#ffd7d2' : '#fffdf6', `stroke="${M.son}" stroke-width="30"`) + G(0, 0, -20, 1, hop(-78, -17, 40, 17, 6, '#e9e4da', 'stroke="#56616b" stroke-width="5"') + hop(40, -17, 80, 17, 6, '#e2a14a', 'stroke="#56616b" stroke-width="5"')) + net('M-96-96L96 96', M.son, 30))
        if (nhay) s += toe(838, 222, (ta - 2) % 0.28 / 0.28, { n: 10, r: 165, d: 40, w: 12, mau: M.son })
        sau(mo(h, s))
        let o = theoNguoi(m, p, net('M0-42Q-9-47-17-40Q-22-37-25-43M0-42Q9-47 17-40Q22-37 25-43', '#cfc8bb', 5.5))
        // Thùng rác có nắp.
        const nap = muot((ta - 3.5) / 0.2) * (1 - muot((ta - 4.0) / 0.12))
        o += mien('M606 790H752L736 946H622Z', '#5d6873', `stroke="${GIAY}" stroke-width="8" stroke-linejoin="round"`) + net('M646 818V920M679 818V920M712 818V920', '#8e98a3', 11)
        o += G(752, 786, 62 * nap, 1, hop(-164, -20, 8, 10, 10, '#8e98a3', vienGiay(7)) + hop(-100, -42, -56, -20, 8, '#5d6873'))
        o += toe(679, 772, (ta - 4.08) / 0.35, { n: 8, r: 70, d: 40, w: 11, mau: '#56616b', g0: -175, g1: -5 })
        // Điếu thuốc.
        const thuoc = (dai, dau) => hop(0, -36, dai, 36, 9, '#fffdf6', `stroke="#8e98a3" stroke-width="6"`) + (dau ? hop(dai - 4, -36, dai + 30, 36, 9, '#ef6a2a') + hop(dai + 18, -36, dai + 34, 36, 7, '#8f8b85') : '')
        const loc = hop(0, -36, 100, 36, 9, '#e2a14a', `stroke="#a86f2a" stroke-width="6"`) + [24, 50, 76].map((X) => cham(X, 0, 5, '#a86f2a')).join('')
        const [ax, ay] = m.raSan(p, p.tay.P.c), [bx, by] = m.raSan(p, p.tay.T.c)
        const mat1 = (x0, kieu) => doiMat(x0, -4, 24, 13, kieu, -0.8, 0.3)
        if (ta < 3.0) {
          const v = muot((ta - 2.7) / 0.25), g = tron(-62, 0, v), X = tron(ax + 4, 236, v), Y = tron(ay + 4, ay - 4, v)
          o += G(X, Y, g, 1, loc + G(100, 0, 0, 1, thuoc(190, true) + mat1(100, ta > 2 ? 'mo' : 'mo') + (ta > 2.1 ? net('M82 24q18-12 36 0', M.muc, 6) : net('M82 20q18 12 36 0', M.muc, 6))))
          if (ta < 2.7 && tr < 0.5) { const tipX = X + C((g * PI) / 180) * 320, tipY = Y + S((g * PI) / 180) * 320; for (let i = 0; i < 5; i++) { const u = (ta * 0.9 + i / 5) % 1; o += mo((1 - u) * 0.9, cham(f(tipX + 30 * S(u * 7 + i) + 26 * u), f(tipY - 190 * u), f(14 + 30 * u), '#dedad3', 'stroke="#8f8b85" stroke-width="4"')) } }
        } else if (ta < 4.05) {
          const u = muot((ta - 3.55) / 0.35), roi = muot((ta - 3.0) / 0.12)
          const m1 = [tron(236 + 0, 640, u), tron(ay, 830, u) - 130 * S(u * PI)], m2 = [tron(ax - 20 + 40 * roi, 680, u), tron(ay, 840, u) - 170 * S(u * PI)]
          if (ta < 3.9) o += G(ta < 3.55 ? bx - 40 : m1[0], ta < 3.55 ? by : m1[1], -14 * roi + 200 * u, 1 - 0.45 * u, loc + G(100, 0, 0, 1, hop(0, -36, 60, 36, 6, '#fffdf6', 'stroke="#8e98a3" stroke-width="6"') + net('M60-36l-14 18 14 18-14 18 14 18', '#8e98a3', 6))) + G(ta < 3.55 ? ax + 10 : m2[0], ta < 3.55 ? ay : m2[1], 16 * roi - 190 * u, 1 - 0.45 * u, thuoc(120, true) + doiMat(56, -2, 22, 12, 'nham') + net('M38 24q18-10 36 0', M.muc, 6))
          o += toe((ax + bx) / 2 + 20, ay + 14, (ta - 3.0) / 0.4, { n: 10, r: 34, d: 44, w: 12, mau: '#d98a1e' })
        }
        // Khói tạt ra khi ho.
        const ho = khoang(ta, 0.6, 1.65, 0.1); if (ho > 0.02) { const [mx, my] = m.raSan(p, [-26, -34]); for (let i = 0; i < 3; i++) { const u = (ta * 2.2 + i / 3) % 1; o += mo(ho * (1 - u), cham(f(mx - 30 - 90 * u), f(my + 10 + 30 * u * (i - 1)), f(12 + 26 * u), '#dedad3', 'stroke="#8f8b85" stroke-width="4"')) } }
        // Phổi khoẻ.
        const phoi = nay((ta - 6.1) / 0.35), tho = 1 + 0.07 * S(ta * 5)
        if (phoi > 0.01) o += G(132, 424, 0, phoi, cham(0, 0, 108, '#fffdf6', `stroke="#2fae4a" stroke-width="11"`) + G(0, 4, 0, tho, net('M0-64V-16M0-16L-20 4M0-16L20 4', '#c4566a', 11) + mien('M-16-34C-58-30-72 30-66 56Q-42 66-16 46Z', '#ef8b98', 'stroke="#c4566a" stroke-width="6" stroke-linejoin="round"') + mien('M16-34C58-30 72 30 66 56Q42 66 16 46Z', '#ef8b98', 'stroke="#c4566a" stroke-width="6" stroke-linejoin="round"')))
        // Cây xanh mọc bên cạnh.
        const cay = muot((ta - 5.8) / 0.9)
        if (cay > 0.01) { const la = (y, q, t0) => { const k = nay((ta - t0) / 0.35); return k > 0.01 ? G(930, y, 0, k, mien(`M0 0Q${q * 30}-52 ${q * 80}-34Q${q * 60} 14 0 0Z`, '#5bab4e', 'stroke="#35692f" stroke-width="5" stroke-linejoin="round"')) : '' }; o += net(`M930 946V${f(946 - 240 * cay)}`, '#35692f', 15) + la(880, -1, 6.1) + la(830, 1, 6.3) + la(770, -1, 6.5) + la(712, 1, 6.7) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 励: khán đài bật dậy, người chạy đứng thẳng rồi về đích ================= */
  const KD = [224, 512, 800], KD_AO = ['#e7b416', '#4f9246', '#8a55a6']
  const tim = (s = 1, mau = '#e8456a') => G(0, 0, 0, s, mien('M0 30C-50-2-44-42-18-42C-8-42 0-34 0-24C0-34 8-42 18-42C44-42 50-2 0 30Z', mau, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`))
  CANH.励 = {
    lon: 2.6, dat: 965, D: 8.4,
    vai: {
      muc: { ai: 'muctinh', x: 318, lon: 1.3, them: ['mieng 0.2 leluoi 3.1 o 3.6 cuoi 4 cuoito 8.4'] },
      ...Object.fromEntries(KD.map((X, i) => [`k${i}`, { ai: 'muctinh', x: X, y: 440, lon: 0.7, them: ['mieng 0.2 o 2.2 cuoito 8.4'] }])),
    },
    dien: [],
    xa(ta) { return moc(ta, [[0, 318], [4.0, 318], [6.4, 600], [7.3, 750], [9, 750]])[0] },
    /** Quãng đường đã chạy, để vạch sân trôi theo. */
    troi(ta) { const a = kep(ta, 0, 0.6) * 70, b = Math.max(0, Math.min(ta, 7.2) - 4); return a + 190 * b + 55 * b * b },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, met = muot((ta - 0.5) / 0.6) * (1 - muot((ta - 3.55) / 0.3)), chay = muot((ta - 4) / 0.4) * (1 - muot((ta - 7.3) / 0.3))
      p.nhinRot = 0; p.dx += (this.xa(ta) - m.x) / m.s
      p.q += 0.2 * met + 0.04 * S(ta * 9) * met; p.rot += 13 * met; if (met > 0.5 && ta < 2.3) { p.gy = 0.9; p.mat = 'ngu' } else p.gy = ta < 3.6 ? -0.9 : -0.1
      p.gx = ta < 3.6 ? 0.1 : 0.9
      p.dy -= 8 * Math.abs(S(ta * 4)) * (1 - muot((ta - 0.6) / 0.5))
      buong(p, 'P', [34, -8], met, { k: 1.2 }); buong(p, 'T', [-34, -8], met, { k: 1.2 })
      p.q -= 0.09 * xung(ta, 3.55, 4.0)
      if (chay > 0) {
        const nhip = ta * 13
        p.dy -= 9 * Math.abs(S(nhip)) * chay; p.rot += 10 * chay
        p.chan = (i, c) => [c[0] + 16 * S(nhip + i * 1.6) * chay, c[1] - 9 * Math.abs(C(nhip + i * 1.6)) * chay]
        buong(p, 'P', [46, -52 + 24 * S(nhip)], chay, { k: 0.8 }); buong(p, 'T', [-46, -52 - 24 * S(nhip)], chay, { k: 0.8 })
      }
      if (ta > 7.3) { p.mat = 'vui'; const v = muot((ta - 7.3) / 0.3); buong(p, 'P', [48, -120], v, { k: 0.6 }); buong(p, 'T', [-48, -120], v, { k: 0.6 }) }
      KD.forEach((X, i) => {
        const q = the[`k${i}`], len1 = nay((ta - 2.2 - i * 0.08) / 0.35); q.nhinRot = 0; q.dat = 0; q.gx = kep((this.xa(ta) - X) / 400); q.gy = 0.9
        q.dy -= (14 * len1 + 14 * Math.abs(S(ta * 8 + i * 1.3)) * muot((ta - 2.6) / 0.3)) / vai[`k${i}`].m.s
        const gio = muot((ta - 2.3 - i * 0.08) / 0.25)
        buong(q, 'P', [34, -126], gio, { k: 0.5 }); buong(q, 'T', [-44 - 14 * Math.abs(S(ta * 12 + i)), -52], gio, { k: 0.9 })
        if (ta > 3.4) q.mat = 'vui'
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, MK = KD.map((_, i) => x.vai[`k${i}`].m)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, d = this.troi(ta)
        let s = nen('#cfe8f5') + hop(40, 120, 984, 490, 20, '#c9a878') + hop(60, 168, 964, 198, 6, '#b08657') + net('M60 120V80M964 120V80', '#8a5630', 14)
        for (let i = 0; i < 9; i++) s += mien(`M${60 + i * 102} 82l40 14-40 14Z`, i % 2 ? M.son : '#3d77b8')
        s += hop(-20, 590, 1044, 1044, 0, '#c96a4a') + net('M-20 590H1044', '#fffdf6', 12) + net('M-20 1000H1044', '#fffdf6', 12) + hop(-20, 488, 1044, 590, 0, '#8fbf6a')
        for (let i = 0; i < 8; i++) { const X = ((((i * 170 - d) % 1360) + 1360) % 1360) - 160; s += net(`M${f(X)} 988h84`, '#fffdf6', 12) }
        // Sóng âm ấm.
        if (ta > 2.4 && ta < 4.2) for (const X of KD) for (let i = 0; i < 2; i++) { const u = (ta * 1.6 + i / 2) % 1; s += mo((1 - u) * khoang(ta, 2.4, 4.2, 0.3), net(`M${f(X - 70 - 50 * u)} ${f(462 + 46 * u)}Q${X} ${f(540 + 90 * u)} ${f(X + 70 + 50 * u)} ${f(462 + 46 * u)}`, '#f5a13a', 13)) }
        sau(mo(h, s))
        let o = ''
        KD.forEach((X, i) => (o += theoNguoi(MK[i], the[`k${i}`], ao(KD_AO[i]))))
        KD.forEach((X, i) => {
          const q = the[`k${i}`], k = nay((ta - 2.35 - i * 0.08) / 0.3); if (k <= 0.01) return
          const [tx, ty] = MK[i].raSan(q, q.tay.P.c), Y = ty - 74
          o += net(`M${f(tx)} ${f(ty)}L${f(tx + 6)} ${f(Y + 30)}`, '#8a5630', 11) + G(tx + 8, Y, 7 * S(ta * 8 + i), k, hop(-66, -54, 66, 54, 16, '#fffdf6', `stroke="#8a5630" stroke-width="8"`) + tim(1))
        })
        // Lan can khán đài.
        o += hop(30, 408, 994, 434, 10, '#e2ab63', vienGiay(8)) + hop(40, 432, 984, 490, 8, '#8a5630')
        for (let i = 0; i < 12; i++) o += hop(66 + i * 80, 442, 90 + i * 80, 482, 5, '#a86f3c')
        // Tim bay tới người chạy.
        const [mx, my] = m.raSan(p, [0, -30])
        for (let i = 0; i < 9; i++) { const t0 = 2.75 + i * 0.09, u = (ta - t0) / 0.55; if (u <= 0 || u >= 1) continue; const X0 = KD[i % 3], k = muot(u); o += G(tron(X0, mx + ((i % 3) - 1) * 30, k), tron(280, my, k * k), 20 * S(u * 6 + i), 0.75 * (1 - 0.6 * u * u), tim(1)) }
        o += toe(mx, my - 20, (ta - 3.45) / 0.5, { n: 12, r: 140, d: 56, w: 12, mau: '#e8456a' })
        // Số áo.
        o += mo(p.mo, theoNguoi(m, p, hop(-17, -34, 17, -8, 4, '#fffdf6', `stroke="${M.son}" stroke-width="3"`) + so(0, -21, '7', 23, M.muc)))
        // Giọt mồ hôi lúc đuối, mắt rực lúc bật dậy.
        const met = khoang(ta, 0.6, 2.6, 0.2); if (met > 0.02) for (let i = 0; i < 3; i++) { const u = (ta * 1.4 + i / 3) % 1, [ax, ay] = m.raSan(p, [(i - 1) * 40 + 6, -104]); o += mo(met * (1 - u), mien(`M${f(ax)} ${f(ay + 60 * u - 16)}q13 20 0 28q-13-8 0-28Z`, '#8fd0ee', `stroke="#4a9cc4" stroke-width="3"`)) }
        const ruc = khoang(ta, 3.6, 4.4, 0.15); if (ruc > 0.02) for (const q of [-1, 1]) { const [ax, ay] = m.raSan(p, [q * 50, -66]); o += lapLanh(ax, ay, 40 * ruc) }
        // Vạch đích.
        const dich = muot((ta - 5.6) / 0.8)
        if (dich > 0) {
          const X = tron(1140, 932, dich), dut = ta > 6.95, u = muot((ta - 6.95) / 0.35)
          o += hop(X - 11, 620, X + 11, 990, 7, '#fffdf6', `stroke="#56616b" stroke-width="6"`) + cham(f(X), 616, 18, M.son)
          if (!dut) o += net(`M${f(X)} 790L${f(X - 120)} 880`, '#f3bf3f', 17)
          else o += net(`M${f(X)} 790Q${f(X - 20)} ${f(850 + 90 * u)} ${f(X - 44)} ${f(890 + 90 * u)}M${f(X - 120 + 190 * u)} ${f(880 + 80 * u)}q30 14 70 6`, '#f3bf3f', 17)
        }
        o += giayMau(ta, 7.05, 30)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 赏: phòng sạch bong, mẹ thưởng ngôi sao to ================= */
  const DO_BUA = [[150, 946, 'tat', -20], [330, 966, 'khoi', 14], [700, 956, 'bong', 0], [590, 978, 'sach', -12], [860, 968, 'tat', 40], [250, 978, 'giay', 0], [782, 972, 'khoi', -24], [96, 978, 'sach', 18]]
  const monDo = (l) => l === 'tat' ? mien('M-16-34H16V6Q44 8 42 26Q40 40 12 36Q-18 32-16 10Z', '#3d77b8') + net('M-16-22H16', '#fffdf6', 7)
    : l === 'khoi' ? hop(-28, -28, 28, 28, 7, '#e7b416', `stroke="#b57c1f" stroke-width="5"`) + mien('M-12 12L0-14L12 12Z', M.son)
      : l === 'bong' ? cham(0, 0, 36, '#d0392d') + net('M-36 0Q0 20 36 0M0-36Q-20 0 0 36', '#fffdf6', 7)
        : l === 'sach' ? hop(-36, -24, 36, 24, 5, '#4f9246') + hop(-28, -16, 36, 16, 2, '#fffdf6') + net('M-36-24V24', '#35692f', 9)
          : mien('M-30-6L-10-30L16-20L32 4L14 26L-22 22Z', '#fffdf6', 'stroke="#b5ab98" stroke-width="5" stroke-linejoin="round"') + net('M-12-8L6 2L18-8', '#b5ab98', 4)
  CANH.赏 = {
    lon: 2.9, dat: 916, D: 8,
    vai: { con: { ai: 'mucbe', x: 392, lon: 0.98, them: ['mieng -46:1 0.2 cuoi 2.2 o 3 cuoito 8'] }, me: { ai: 'me', x: 1180, lon: 1.05, rieng: 1, them: ['mieng -40:1 2.2 o 2.9 cuoito 8'] } },
    dien: [],
    meX(ta) { return moc(ta, [[0, 1180], [2.0, 1180], [2.55, 790], [2.8, 722], [3.45, 722], [3.8, 812], [9, 812]])[0] },
    sua(the, ta, vai) {
      const p = the.con, q = the.me, mp = vai.con.m, mq = vai.me.m, don = khoang(ta, 0.35, 1.9, 0.2)
      p.nhinRot = 0; q.nhinRot = 0
      p.dx += (190 * S((ta - 0.4) * 4.4) * don) / mp.s; p.dy -= 9 * Math.abs(S(ta * 9)) * don; p.rot += 8 * S((ta - 0.4) * 4.4) * don
      if (don > 0.02) { toi(mp, p, 'P', 392 + 190 * S((ta - 0.4) * 4.4) * don + 150 + 40 * S(ta * 13), 862, don, { k: 0.5 }); p.gy = 0.9; p.gx = 0.6 }
      q.hien = ta > 2.0 ? 1 : 0; q.dx += (this.meX(ta) - mq.x) / mq.s; q.dy -= 10 * Math.abs(S(ta * 11)) * khoang(ta, 2.0, 2.8, 0.1); q.gx = -0.8
      if (ta > 2.2 && ta < 2.9) { q.mat = 'tron'; q.q -= 0.05 * xung(ta, 2.2, 2.6) } if (ta > 3.3) q.mat = 'vui'
      const dan = khoang(ta, 2.8, 3.45, 0.14), v = muot((ta - 2.95) / 0.12); toi(mq, q, 'T', tron(580, 440, v), tron(760, 866, v), dan, { k: 0.4 })
      if (ta > 2.1 && ta < 3.8) { p.gx = 0.9; p.gy = -0.3 }
      p.q += 0.14 * xung(ta, 3.07, 3.4)
      const uon = muot((ta - 3.75) / 0.3) * (1 - muot((ta - 5.55) / 0.25)); p.q -= 0.1 * uon; buong(p, 'P', [30, -16], uon, { k: 1.4 }); buong(p, 'T', [-30, -16], uon, { k: 1.4 }); if (uon > 0.5) p.mat = 'vui'
      const ao1 = muot((ta - 5.65) / 0.35); buong(p, 'T', [-62, -88], ao1, { k: 0.5 }); if (ao1 > 0.5) { p.mat = 'vui'; p.gx = -0.7 }
      if (ta > 6.4) { q.mat = 'tron'; q.gx = -1 } if (ta > 7.2) q.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mp = x.vai.con.m, mq = x.vai.me.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.con, sach = muot((ta - 1.85) / 0.3)
        let s = nen('#f7e7cf') + gach(906, '#d3a978', '#b08657') + hop(330, 210, 600, 440, 16, '#cfe8f5', `stroke="#fffdf6" stroke-width="16"`) + net('M465 210V440M330 325H600', '#fffdf6', 10) + cham(540, 270, 30, '#ffd23c')
        s += hop(830, 300, 1000, 910, 10, '#a86f3c') + hop(850, 322, 980, 908, 4, ta > 2 ? '#fff0c4' : '#c98d50') + (ta > 2 ? '' : cham(874, 620, 11, '#f3d37a'))
        s += hop(36, 480, 250, 510, 6, '#8a5630') + hop(36, 650, 250, 680, 6, '#8a5630')
        // Kệ: đồ đã xếp ngay ngắn.
        DO_BUA.forEach(([X0, Y0, l, g], i) => {
          const t0 = 0.55 + i * 0.16, u = muot((ta - t0) / 0.4), O = [[72, 450], [136, 450], [206, 444], [76, 624], [142, 624], [210, 624], [66, 884], [190, 884]][i]
          if (i < 6) s += G(tron(X0, O[0], u), tron(Y0, O[1], u) - 190 * S(u * PI), tron(g, 0, u) + 360 * u, tron(1, 0.82, u), monDo(l))
          else if (u < 0.98) s += G(tron(X0, 140, u), tron(Y0, 800, u) - 200 * S(u * PI), g + 360 * u, tron(1, 0.6, u), monDo(l))
        })
        s += mien('M44 788H236L222 912H58Z', '#3d77b8', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`) + net('M70 830H210', '#8fc0d4', 11)
        if (sach > 0) for (const [X, Y, d] of [[120, 340, 0], [280, 760, 0.3], [700, 220, 0.6], [640, 700, 0.15], [960, 210, 0.45]]) s += lapLanh(X, Y, 34 * sach * Math.max(0, S((ta - d) * 5)) * (1 - muot((ta - 3) / 0.4)))
        sau(mo(h, s))
        let o = ''
        const don = khoang(ta, 0.35, 1.9, 0.2)
        if (don > 0.01) { const [tx, ty] = mp.raSan(p, p.tay.P.c); o += mo(don, net(`M${f(tx - 16)} ${f(ty - 66)}L${f(tx + 36)} ${f(ty + 48)}`, '#8a5630', 15) + mien(`M${f(tx + 14)} ${f(ty + 38)}L${f(tx + 58)} ${f(ty + 28)}L${f(tx + 98)} ${f(ty + 96)}L${f(tx + 20)} ${f(ty + 108)}Z`, '#e7b416', `stroke="#b57c1f" stroke-width="6" stroke-linejoin="round"`) + net(`M${f(tx + 40)} ${f(ty + 56)}L${f(tx + 46)} ${f(ty + 96)}M${f(tx + 60)} ${f(ty + 54)}L${f(tx + 74)} ${f(ty + 92)}`, '#b57c1f', 5)); o += khoi(tx + 70, 940, (ta * 2.4) % 1, 60, '#fffdf6') }
        // Ngôi sao trên ngực.
        const k = ta < 2.8 ? 0 : muot((ta - 2.8) / 0.15)
        if (k > 0.01) {
          const v = muot((ta - 2.95) / 0.13)
          if (v < 1) { const [ax, ay] = mq.raSan(the.me, the.me.tay.T.c); o += G(ax - 30, ay, -20, k, sao(0, 0, 72)) }
          else { const nay1 = 1 + 0.3 * (1 - muot((ta - 3.08) / 0.3)); o += theoNguoi(mp, p, G(0, -12, 0, nay1, sao(0, 0, 26))) }
          const [sx, sy] = mp.raSan(p, [0, -12])
          o += toe(sx, sy, (ta - 3.08) / 0.5, { n: 12, r: 110, d: 76, w: 14, mau: '#e09c1c' })
          if (ta > 3.8 && ta < 5.6) for (const [dx, dy, d] of [[-84, -34, 0], [92, -12, 0.35], [64, 62, 0.7]]) o += lapLanh(sx + dx, sy + dy, 36 * Math.max(0, S((ta - 3.8 - d * 0.5) * 7)), '#f3bf3f')
        }
        // Tấm áo đã dán đầy sao.
        const ao1 = muot((ta - 5.65) / 0.35)
        if (ao1 > 0.01) {
          const [ax, ay] = mp.raSan(p, p.tay.T.c), X = ax - 46, Y = ay + 92
          let t = mien('M-58-92L-112-62L-90-16L-70-26V104H70V-26L90-16L112-62L58-92Q0-60-58-92Z', '#6fa8d8', `stroke="${GIAY}" stroke-width="8" stroke-linejoin="round"`)
          for (const [sx, sy, r] of [[-38, -40, 24], [22, -48, 20], [44, -2, 25], [-14, 4, 28], [-44, 54, 22], [8, 62, 24], [48, 58, 19], [-92, -44, 16], [92, -46, 16]]) t += sao(sx, sy, r)
          o += G(X, Y, 6 * S(ta * 6), ao1, t) + cuon(ax, ay, 18, 18, -1)
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 默: bạn nói tới hết hơi, mực chỉ ba chấm ================= */
  const O_NOI = [[812, 344, 'hoi'], [636, 298, 'tao'], [880, 212, 'than'], [690, 176, 'ca'], [522, 268, 'mt'], [528, 126, 'hoi'], [832, 84, 'cay'], [384, 152, 'than'], [656, 366, 'tao'], [460, 372, 'ca']]
  const hinhNoi = (l) => l === 'hoi' ? so(0, 0, '?', 100, M.cham) : l === 'than' ? so(0, 0, '!', 100, M.son) : l === 'tao' ? tao(0.9) : l === 'ca' ? caNho() : l === 'mt' ? matTroi() : cayNho()
  CANH.默 = {
    lon: 2.8, dat: 872, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 216, lon: 1.3 }, ban: { ai: 'muctinh', x: 806, lon: 1.3, them: ['aomau cam', `mieng 0.3 cuoi ${noiChu(0.45, 4.9, 'o', 0.14)} 5.1 leluoi 5.8 ngang 6.4 cuoi 8.4`] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, q = the.ban, noi = khoang(ta, 0.45, 4.9, 0.2), het = muot((ta - 5.0) / 0.3) * (1 - muot((ta - 5.8) / 0.4))
      p.nhinRot = 0; q.nhinRot = 0; p.dat = 0; q.dat = 0
      p.q += 0.012 * S(ta * 2.4); p.gx = ta > 2.6 && ta < 3.2 ? 0.9 : ta > 4.2 && ta < 4.7 ? 0.9 : ta > 5 && ta < 5.8 ? 0.9 : 0; p.gy = 0
      if (ta > 6.3) { p.mat = 'ngu'; }
      q.gx = ta < 5.9 ? -0.9 : 0; q.q += 0.05 * S(ta * 13) * noi; q.rot += (-6 + 5 * S(ta * 5.3)) * noi
      buong(q, 'T', [-54, -76 + 36 * S(ta * 9)], noi, { k: 0.6 }); buong(q, 'P', [50, -76 - 36 * S(ta * 7.4)], noi, { k: 0.6 })
      q.q += 0.13 * het + 0.05 * S(ta * 17) * het; q.rot += 8 * het; if (het > 0.5) q.mat = 'ngu'
      if (ta > 6.6) q.mat = 'ngu'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#f7c98f') + hop(-20, 520, 1044, 700, 0, '#f4b183') + cham(512, 660, 110, '#ffe39a') + hop(-20, 660, 1044, 800, 0, '#8d6f9e') + gach(930, '#7d9a63', '#5f7a4a')
        for (let i = 0; i < 6; i++) s += net(`M${f(380 + ((i * 97) % 260))} ${f(690 + i * 17)}h${f(40 + 20 * S(ta * 2 + i))}`, '#ffe39a', 8)
        // Ghế dài.
        s += hop(60, 726, 964, 760, 12, '#8a5630') + hop(96, 760, 120, 866, 4, '#6b4424') + hop(904, 760, 928, 866, 4, '#6b4424')
        sau(mo(h, s))
        let o = hop(40, 862, 984, 904, 14, '#a86f3c', vienGiay(8)) + hop(96, 900, 130, 966, 6, '#6b4424') + hop(894, 900, 928, 966, 6, '#6b4424')
        // Bong bóng của bạn: chồng lên nhau, lấn sang trái, rồi rơi.
        O_NOI.forEach(([X, Y, l], i) => {
          const t0 = 0.5 + i * 0.42, u = (ta - t0) / 0.3; if (u <= 0) return
          const roi = Math.max(0, ta - 5.02 - (i % 5) * 0.09), k = nay(u), Yr = Y + 1300 * roi * roi, mat = 1 - muot((roi - 0.45) / 0.3)
          if (mat <= 0) return
          const Ys = Math.min(Yr, 900), bep = Yr > 900 ? 0.45 : 1
          const vao = muot(roi / 0.3), Xr = tron(X, 512 + ((i % 4) - 1.5) * 66, vao)
          o += mo(mat, G(tron(806, Xr, muot(kep(u))), tron(500, Ys, muot(kep(u))) + (roi ? 0 : 6 * S(ta * 6 + i)), (i % 2 ? 1 : -1) * 90 * roi, k * (1 - 0.4 * vao), hop(-92, -68, 92, 68, 56, '#fffdf6', `stroke="#d9731a" stroke-width="8"`) + hinhNoi(l), k * (1 - 0.4 * vao) * bep))
        })
        // Ba chấm sáng lần lượt, chậm rãi.
        const baCham = (X, Y, tx, ty, k, t0, mau) => { if (k <= 0.01) return ''; const n = Math.floor(Math.max(0, ta - t0) / 0.45) % 4; return bong(X, Y, 236, 132, tx, ty, k, [-58, 0, 58].map((dx, i) => cham(dx, i === n - 1 ? -6 : 0, i < n ? 21 : 17, i < n ? M.muc : '#cbc6bb')).join(''), mau) }
        o += baCham(208, 318, 216, 452, nay((ta - 1.6) / 0.35), 1.6, '#9fb2bd')
        o += baCham(810, 318, 806, 452, nay((ta - 6.2) / 0.35), 6.2, '#d9731a')
        // Hơi thở hổn hển.
        const het = khoang(ta, 5.1, 5.9, 0.15); if (het > 0.02) for (let i = 0; i < 3; i++) { const u = (ta * 2.4 + i / 3) % 1; o += mo(het * (1 - u), cham(f(650 - 80 * u), f(730 - 26 * u + i * 12), f(10 + 20 * u), '#fffdf6')) }
        ve(mo(h, o))
      }
    },
  }
}
