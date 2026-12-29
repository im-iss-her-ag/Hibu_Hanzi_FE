/* CHỮ TRỪU TƯỢNG · 45. Lời nói, đánh giá, dạy dỗ   (giao-viec-20.md)
   Mẻ 6: 言 论 讨 议 评 批 判 称 宣 述. Mỗi chữ một bố cục; hiệu ứng nền nằm ở x.sau, đồ dựng trong dung mờ theo hien. */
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


  const mieng = DO_CANH.mieng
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

  /* ================= 言: mỗi lần mở miệng bật ra một khối ================= */
  const KHOI = ['#d0392d', '#ef8a22', '#e7b416', '#4f9246', '#3d77b8', '#8a55a6'], O_LOI = [[560, 800], [680, 704], [772, 588], [846, 464], [902, 330], [916, 180]], T_LOI = [0.8, 1.5, 2.2, 2.9, 3.6, 4.3]
  const LUON = ['M-40 6q10-30 20 0t20 0t20 0t20 0', 'M-40-12q20 30 40 0t40 0M-30 24h50', 'M-38 16l18-34 18 34 18-34 18 34', 'M-40-14h80M-40 8q13-20 26 0t26 0t26 0', 'M-36-18q50-6 16 18q-34 24 52 14', 'M-40 0c14-34 34-34 26 0s18 34 30 0s18-20 24 0']
  CANH.言 = {
    lon: 5.15, dat: 972, D: 8,
    vai: { muc: { ai: 'mucmieng', x: 252 } },
    dien: [],
    ha(ta) { let u = 0; for (const t of T_LOI) u = Math.max(u, xung(ta, t - 0.16, t + 0.34)); return u },
    sua(the, ta) {
      const p = the.muc, h = this.ha(ta)
      p.nhinRot = 0; p.q += -0.05 * h; p.rot += -3 * h; p.gx = 0.7; p.gy = -0.3
      if (ta > 4.3 && ta < 6) { p.gy = -0.8 }
      if (ta > 6.1 && ta < 6.75) { p.gx = 1; p.gy = tron(-0.8, 1, muot((ta - 6.1) / 0.5)) }
      if (ta > 6.75) { p.gx = 0.9; p.gy = 0.8 }
      if (ta > 7.1) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        sau(mo(h, nen('#f4ead2') + gach(972, '#d9c29a', '#b9975f') + E(876, 972, 112, 24, '#6db4dc', `stroke="#3d77b8" stroke-width="7"`)))
        // Miệng.
        const u = this.ha(ta), hinh = u > 0.05 ? [7 + 4 * u, 0, -3 - 7 * u, 4 + 9 * u, 1, 0, 0] : ta > 6 ? [8, -3, 2.4, 2.4, 0, 0, 0] : ta > 0.5 ? [7.5, -2.2, 2.6, 2.6, 0, 0, 0] : [4.5, 0, 0.4, 0.4, 0, 0, 0]
        let o = theoNguoi(m, p, `<g transform="translate(${f(p.gx * 4)} ${f(-36 + p.gy * 3)}) scale(1.7)">${mieng(hinh, 1, ta)}</g>`)
        const mx = m.raSan(p, [p.gx * 4, -36])
        const khoi1 = (i, X, Y, g, k) => G(X, Y, g, k, G(0, 0, 0, 1.12, hop(-62, -62, 62, 62, 22, KHOI[i], `stroke="${GIAY}" stroke-width="9"`) + net(LUON[i], '#fffdf6', 12)))
        T_LOI.forEach((t0, i) => {
          const v = (ta - t0) / 0.45; if (v <= 0) return
          const k = kep(v), [X1, Y1] = O_LOI[i]
          let X = tron(mx[0], X1, muot(k)), Y = tron(mx[1], Y1, muot(k)) - 90 * S(k * PI), g = tron(-40, [6, -8, 7, -7, 8, -6][i], k), s = tron(0.25, 1, k) + 0.18 * xung(ta, t0 + 0.4, t0 + 0.62)
          const song = khoang(ta, 5.05, 6.0, 0.2); Y -= 30 * S(ta * 10 - i * 0.95) * song
          if (i === 5 && ta > 6.1) { const r = kep((ta - 6.1) / 0.5); X = tron(X1, 876, r); Y = tron(Y1, 926, r * r) - 60 * S(r * PI); g = tron(g, 190, r); s = tron(s, 0.84, r); if (r >= 1) { Y = 926 + 7 * S((ta - 6.6) * 7) * Math.max(0, 1 - (ta - 6.6) / 1.4); g = 190 + 8 * S(ta * 4) } }
          o += khoi1(i, X, Y, g, s)
          if (v < 1) o += toe(mx[0] + 80, mx[1], v, { n: 5, r: 20, d: 44, w: 10, mau: KHOI[i], g0: -60, g1: 60 })
        })
        if (ta > 6.6) { o += mien('M764 972Q876 1000 988 972Q960 996 876 998T764 972Z', '#6db4dc'); o += toe(876, 940, (ta - 6.6) / 0.45, { n: 8, r: 80, d: 56, w: 14, mau: '#3d77b8', g0: -165, g1: -15 }); for (const d of [0, 0.45, 0.9]) { const w = (ta - 6.65 - d) / 0.8; if (w > 0 && w < 1) o += `<ellipse cx="876" cy="972" rx="${f(60 + 90 * w)}" ry="${f(12 + 18 * w)}" fill="none" stroke="#3d77b8" stroke-width="${f(8 * (1 - w))}"/>` } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 论: bốn bóng đèn góp lại thành một ánh trắng ================= */
  const MAU4 = ['#d0392d', '#3d77b8', '#4f9246', '#ef8a22'], T_LUAN = [0.8, 1.8, 2.8, 3.8], DEN = [[428, 768], [452, 694], [574, 694], [598, 768]]
  const LUAN = ['a', 'b', 'c', 'd']
  CANH.论 = {
    lon: 2.55, dat: 844, D: 8.2,
    vai: { a: { ai: 'muctinh', x: 126, them: ['aomau son', 'mieng 0.2 cuoi 0.8 ha 1.4 cuoi 4.8 cuoito 8.2'] }, b: { ai: 'muctinh', x: 364, y: 660, them: ['aomau lam', 'mieng 0.2 cuoi 1.8 ha 2.4 cuoi 4.8 cuoito 8.2'] }, c: { ai: 'muctinh', x: 660, y: 660, them: ['aomau luc', 'mieng 0.2 cuoi 2.8 ha 3.4 cuoi 4.8 cuoito 6.2 ha 6.9 cuoito 8.2'] }, d: { ai: 'muctinh', x: 898, them: ['aomau cam', 'mieng 0.2 cuoi 3.8 ha 4.4 cuoi 4.8 cuoito 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      LUAN.forEach((k, i) => {
        const p = the[k], t0 = T_LUAN[i], trai = i < 2
        p.nhinRot = 0; p.gx = [0.9, 0.5, -0.5, -0.9][i]; p.gy = [0.1, 0.6, 0.6, 0.1][i]
        const noi = khoang(ta, t0, t0 + 0.7, 0.12); p.q += 0.04 * S((ta - t0) * 14) * noi
        const nem = khoang(ta, t0 + 0.15, t0 + 0.6, 0.15); buong(p, trai ? 'P' : 'T', [(trai ? 1 : -1) * 56, -62], nem, { k: 0.5 })
        const gat = khoang(ta, 5.4, 6.3, 0.15); p.dy += 14 * Math.abs(S((ta - 5.4) * 8)) * gat; p.q += 0.05 * Math.abs(S((ta - 5.4) * 8)) * gat
        if (ta > 4.7) p.mat = ta > 5.3 ? 'vui' : null
        if (i === 2 && ta > 6.2) { p.dy -= 12 * xung(ta, 6.2, 6.6); p.mat = null; p.gy = -0.8; buong(p, 'P', [52, -108], muot((ta - 6.2) / 0.25), { k: 0.6 }) }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = LUAN.map((k) => x.vai[k].m)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = muot((ta - 4.6) / 0.25)
        sau(mo(h, nen(sang > 0.5 ? '#5d6580' : '#8a90a8') + gach(846, '#6f6158', '#584b44')))
        let o = hop(482, 826, 542, 956, 8, '#7a4a24') + E(512, 962, 130, 24, '#7a4a24') + E(512, 748, 262, 120, '#8a5630') + E(512, 728, 262, 118, '#c98d50', `stroke="${GIAY}" stroke-width="8"`) + E(512, 728, 214, 92, '#d9a05b')
        // Bong bóng của từng con.
        const O = [[132, 412, 190, 136, 132, 540, matTroi()], [286, 214, 196, 142, 350, 352, tao()], [738, 214, 196, 142, 674, 352, caNho()], [892, 412, 190, 136, 892, 540, cayNho()]]
        O.forEach(([X, Y, w, hh, tx, ty, hinh], i) => { const k = nay((ta - T_LUAN[i]) / 0.3) * (1 - muot((ta - 4.45 - i * 0.03) / 0.2)); o += bong(X, Y, w, hh, tx, ty, k, hinh, MAU4[i]) })
        // Bóng đèn: bay từ chót tua xuống giữa bàn.
        const bongDen = (mau, sg) => (sg > 0.01 ? G(0, -18, 0, sg, [0, 1, 2, 3, 4, 5, 6].map((j) => { const a = -PI + (j * PI) / 6; return net(`M${f(44 * C(a))} ${f(44 * S(a))}L${f(66 * C(a))} ${f(66 * S(a))}`, mau, 9) }).join('')) : '') + cham(0, -18, 32, mau, `stroke="#fffdf6" stroke-width="7"`) + cham(-10, -28, 8, '#fffdf6') + hop(-15, 9, 15, 34, 5, '#8e98a3', `stroke="#fffdf6" stroke-width="4"`) + net('M-12 17H12M-12 26H12', '#5d6873', 4)
        const tat = 1
        T_LUAN.forEach((t0, i) => {
          const v = (ta - t0 - 0.3) / 0.45; if (v <= 0) return
          const k = kep(v), p = the[LUAN[i]], [ax, ay] = MM[i].raSan(p, p.tay[i < 2 ? 'P' : 'T'].c), [bx, by] = DEN[i]
          o += G(tron(ax, bx, muot(k)), tron(ay, by, k * k) - 80 * S(k * PI), 0, 1 + 0.2 * xung(ta, t0 + 0.75, t0 + 0.95), bongDen(MAU4[i], sang * tat))
        })
        // Bốn màu hoà thành một ánh trắng.
        if (sang > 0.01) {
          let t = ''; DEN.forEach(([X, Y], i) => (t += net(`M${X} ${Y - 30}L${f(tron(X, 512, sang))} ${f(tron(Y - 30, 640, sang))}`, MAU4[i], 16)))
          const nh = 1 + 0.08 * S(ta * 7)
          t += G(512, 634, ta * 20, sang * nh, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((j) => { const a = (j * PI) / 5; return net(`M${f(60 * C(a))} ${f(60 * S(a))}L${f(90 * C(a))} ${f(90 * S(a))}`, '#fffdf6', 12) }).join(''))
          t += G(512, 634, 0, sang * nh * 0.74, mien('M0-86Q14-14 86 0Q14 14 0 86Q-14 14-86 0Q-14-14 0-86Z', '#fffdf6', `stroke="#f0bd28" stroke-width="7"`) + cham(0, 0, 30, '#fffdf6'))
          o += t
        }
        // Ý thêm.
        if (ta > 6.3) { const k = nay((ta - 6.3) / 0.3), nhay = (ta - 6.3) % 0.5 < 0.32; o += G(724, 312, 12, k * 0.95, bongDen('#f0bd28', nhay ? 1 : 0)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 讨: chụm đầu trên bản đồ, cãi qua cãi lại rồi nối hai chỗ ================= */
  const CHO_A = [268, 800], CHO_B = [756, 776], NOI = [[CHO_A[0] + 70, CHO_A[1] - 6], [512, 612], [CHO_B[0] - 70, CHO_B[1] + 6]]
  const tren = (u) => [0, 1].map((j) => (1 - u) ** 2 * NOI[0][j] + 2 * (1 - u) * u * NOI[1][j] + u * u * NOI[2][j])
  /** Lượt nói qua lại từ giây 2.4: nhịp nhanh dần. Trả về 0 (trái) hoặc 1 (phải), và -1 ngoài khoảng. */
  const LUOT = [2.4, 2.9, 3.35, 3.72, 4.02, 4.26, 4.45, 4.62]
  const luot = (t) => { if (t < 2.4 || t >= LUOT[7]) return -1; let i = 0; while (t >= LUOT[i + 1]) i++; return i % 2 }
  CANH.讨 = {
    lon: 2.7, dat: 592, D: 8.2,
    vai: { a: { ai: 'muctinh', x: 228, them: ['mieng 0.2 cuoi 0.6 ha 1.5 cuoi 2.4 ha 2.9 cuoi 3.35 ha 3.72 cuoi 4.02 ha 4.26 cuoi 4.62 o 5.6 cuoito 8.2'] }, b: { ai: 'muctinh', x: 512, y: 566, them: ['mieng 0.2 o 4.8 cuoi 5.6 cuoito 8.2'] }, c: { ai: 'muctinh', x: 796, them: ['mieng 0.2 cuoi 1.6 ha 2.5 cuoi 2.9 ha 3.35 cuoi 3.72 ha 4.02 cuoi 4.26 ha 4.62 o 5.6 cuoito 8.2'] } },
    dien: [],
    sua(the, ta) {
      const a = the.a, b = the.b, c = the.c, l = luot(ta)
      for (const k in the) { the[k].nhinRot = 0; the[k].dat = 0 }
      a.rot += 7; c.rot -= 7; a.gx = 0.7; a.gy = 0.8; c.gx = -0.7; c.gy = 0.8; b.gy = 0.9
      if (l === 0) { a.dy -= 8; a.q -= 0.05; b.gx = -1; b.gy = 0.2; b.rot -= 9 } if (l === 1) { c.dy -= 8; c.q -= 0.05; b.gx = 1; b.gy = 0.2; b.rot += 9 }
      if (ta > 0.6 && ta < 1.6) { b.gx = -0.8; b.rot -= 6 * khoang(ta, 0.7, 1.55, 0.2) } if (ta >= 1.6 && ta < 2.4) { b.gx = 0.8; b.rot += 6 * khoang(ta, 1.65, 2.35, 0.2) }
      if (ta > 4.8 && ta < 5.55) b.gx = tron(-0.8, 0.8, kep((ta - 4.85) / 0.6))
      if (ta > 5.6) { for (const k in the) { the[k].mat = 'vui'; the[k].dy -= 16 * xung(ta, 5.6, 6.0) } }
      for (const k in the) { buong(the[k], 'P', [30, -20], 1); buong(the[k], 'T', [-30, -20], 1) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = x.vai
      return (ta, the, { hien }) => {
        const h = kep(hien), l = luot(ta)
        sau(mo(h, nen('#cfe0dc') + hop(-20, 640, 1044, 1044, 0, '#8a5630') + net('M-20 640H1044', '#6b4424', 10)))
        let o = mien('M96 556H928L996 1000H28Z', '#f1dfae', `stroke="#b9975f" stroke-width="14" stroke-linejoin="round"`) + net('M388 560L370 996M640 560L660 996', '#dcc58c', 6)
        o += mien('M40 890Q120 830 200 900T330 970L320 993H35Z', '#b5d6df') + mien('M990 870Q900 850 860 920T760 993H990Z', '#b5d6df')
        o += E(CHO_A[0], CHO_A[1] + 58, 76, 22, '#e2c074') + G(CHO_A[0], CHO_A[1], 0, 1.15, dua()) + G(CHO_B[0], CHO_B[1] + 6, 0, 1.3, nui())
        // La bàn.
        o += G(512, 916, 0, 1, cham(0, 0, 48, '#fffdf6', `stroke="#b9975f" stroke-width="7"`) + mien('M0-42L11 0H-11Z', M.son) + mien('M0 42L11 0H-11Z', '#56616b'))
        // Chỗ đang chỉ nháy đỏ.
        const nhay = (ta % 0.3) < 0.18, choA = (ta > 0.75 && ta < 1.6) || l === 0 ? 1 : 0, choB = (ta > 1.75 && ta < 2.4) || l === 1 ? 1 : 0
        for (const [on, [X, Y]] of [[choA, CHO_A], [choB, CHO_B]]) if (on) o += `<ellipse cx="${X}" cy="${Y + 6}" rx="96" ry="84" fill="none" stroke="${M.son}" stroke-width="${nhay ? 14 : 7}"/>`
        // Đường nối và dấu X.
        const u = muot((ta - 4.85) / 0.6)
        if (u > 0) { let d = ''; const n = Math.floor(u * 26); for (let i = 0; i < n; i += 2) d += `M${tren(i / 26).map(f).join(' ')}L${tren((i + 1) / 26).map(f).join(' ')}`; if (d) o += net(d, M.son, 13) }
        const kx = nay((ta - 5.5) / 0.3); if (kx > 0.01) o += G(512, 715, 0, kx, net('M-34-34L34 34M34-34L-34 34', '#fffdf6', 34) + net('M-34-34L34 34M34-34L-34 34', M.son, 20))
        // Tua chỉ bản đồ, mọc từ sau mép giấy.
        const tuaTren = (goc0, dich, u1) => { if (u1 <= 0.02) return ''; const C1 = [tron(goc0[0], dich[0], u1), tron(goc0[1], dich[1], u1)], B = [tron(goc0[0], C1[0], 0.2) + (C1[0] > goc0[0] ? 46 : -46), tron(goc0[1], C1[1], 0.35)]; return thon(goc0, B, C1, 32, 24) + cham(f(goc0[0]), f(goc0[1]), 19, 'var(--muc)') + cham(f(C1[0]), f(C1[1]), 12, 'var(--muc)') }
        const ua = muot((ta - 0.55) / 0.25), uc = muot((ta - 1.55) / 0.25)
        o += tuaTren([276, 530], [CHO_A[0] + 92, CHO_A[1] - 62 + (l === 0 ? 10 * S(ta * 40) : 0)], ua * (1 - muot((ta - 5.55) / 0.25)))
        o += tuaTren([748, 530], [CHO_B[0] - 96, CHO_B[1] - 64 + (l === 1 ? 10 * S(ta * 40) : 0)], uc * (1 - muot((ta - 5.55) / 0.25)))
        const ub = muot((ta - 4.65) / 0.2) * (1 - muot((ta - 5.7) / 0.25)); if (ub > 0) { const P = tren(u); o += tuaTren([560, 510], [P[0], P[1]], ub) }
        // Hai bong bóng.
        const to = (ben) => (l === ben ? 1.18 : l === 1 - ben ? 0.82 : 1) + (l === ben ? 0.08 * S(ta * 26) : 0), tat = 1 - muot((ta - 5.55) / 0.2)
        o += bong(172, 124, 206, 168, 206, 246, nay((ta - 0.6) / 0.3) * tat * to(0), G(0, 4, 0, 1.25, dua()), l === 0 ? M.son : '#9fb2bd')
        o += bong(852, 124, 206, 168, 818, 246, nay((ta - 1.6) / 0.3) * tat * to(1), G(0, 0, 0, 1.3, nui()), l === 1 ? M.son : '#9fb2bd')
        if (ta > 5.65) for (const [X, Y, d] of [[228, 176, 0], [512, 146, 0.1], [796, 176, 0.2]]) { const k = nay((ta - 5.65 - d) / 0.3); o += G(X, Y, 0, k, net('M0-52V6', M.son, 26) + cham(0, 38, 15, M.son)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 议: biểu quyết, đến phiếu thứ tư thì quá nửa ================= */
  const NGHI_V = [[150, 724], [392, 724], [634, 724], [876, 724], [270, 1008], [512, 1008], [752, 1008]]
  const AO7 = ['#d0392d', '#3d77b8', '#e7b416', '#4f9246', '#8a55a6', '#ef8a22', '#2a9d8f']
  const PHIEU = [[4, 1.6], [1, 2.15], [6, 2.7], [2, 3.25], [5, 5.0]]
  const cau = () => net('M-62 26H62', '#8a5630', 12) + net('M-52 26Q0-46 52 26', '#d0392d', 14) + net('M-28-2V26M0-12V26M28-2V26', '#d0392d', 9) + net('M-60 46q15-12 30 0t30 0t30 0t30 0', '#3d77b8', 8)
  CANH.议 = {
    lon: 2.45, dat: 724, D: 8,
    vai: { ...Object.fromEntries(NGHI_V.map(([X, Y], i) => [`v${i}`, { ai: 'muctinh', x: X, y: Y, them: ['mieng 0.2 cuoi 8'] }])), chu: { ai: 'muctinh', x: 442, y: 344, lon: 0.84, them: ['mieng 0.2 cuoi 0.8 ha 1.5 cuoi 4.2 cuoito 8'] } },
    dien: [],
    sua(the, ta, vai) {
      NGHI_V.forEach((_, i) => {
        const p = the[`v${i}`]; p.nhinRot = 0; p.gy = -0.8; p.gx = i === 0 || i === 4 ? 0.5 : i === 3 || i === 6 ? -0.5 : 0; p.dat = 0
        const j = PHIEU.findIndex(([k]) => k === i); if (j < 0) return
        const [, t0] = PHIEU[j], cham1 = j === 4, u = cham1 ? muot((ta - t0) / 0.9) : nay((ta - t0) / 0.3), s = i === 0 || i === 1 || i === 4 ? -1 : 1
        buong(p, s < 0 ? 'T' : 'P', [s * (cham1 ? 46 : 42), cham1 ? -116 : -132], u, { k: 0.45 })
        if (!cham1) p.dy -= 7 * xung(ta, t0, t0 + 0.35)
        else if (ta > t0) { p.q += 0.07 * muot((ta - t0) / 0.4); p.gy = ta > 5.9 ? 0.6 : -0.5; p.gx = ta > 5.9 ? -0.7 : 0.7; if (ta > 6.4) p.mat = 'vui' }
      })
      // Cả hội quay sang nhìn con giơ muộn.
      if (ta > 5.4) for (const [i, g] of [[1, 0.9], [4, 1], [6, -1], [2, -0.4], [0, 1], [3, -1]]) { const p = the[`v${i}`]; p.gx = g; p.gy = i < 4 ? 0.7 : 0 }
      const c = the.chu; c.nhinRot = 0; c.dat = 0
      buong(c, 'P', [52, -74], 1, { k: 0.5 })
      c.dy += 14 * xung(ta, 4.2, 4.5); const bua = khoang(ta, 4.15, 4.8, 0.15), go = xung(ta, 4.42, 4.62)
      buong(c, 'T', [tron(-50, -44, go), tron(-92, -52, go)], bua, { k: 0.5 }); if (ta > 4.5) c.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = NGHI_V.map((_, i) => x.vai[`v${i}`].m), mc = x.vai.chu.m
      return (ta, the, { hien }) => {
        const h = kep(hien), dem = PHIEU.slice(0, 4).filter(([, t]) => ta > t).length + (ta > 5.9 ? 1 : 0), qua = ta > PHIEU[3][1]
        let s = nen('#efe3c6') + hop(-20, 372, 1044, 1044, 0, '#d9b98a') + net('M-20 372H1044', '#b08657', 10)
        for (const [X, Y] of NGHI_V) s += E(X, Y + 8, 76, 14, '#c29a68')
        // Cột đếm phiếu, vạch quá nửa.
        s += hop(862, 24, 990, 352, 26, '#fffdf6', `stroke="#b9975f" stroke-width="8"`)
        for (let i = 0; i < 7; i++) s += hop(882, 304 - i * 43, 970, 340 - i * 43, 9, i < dem ? '#4f9246' : '#e4ddd0', i === dem - 1 ? `stroke="#2f6a2c" stroke-width="5"` : '')
        s += net('M842 190H1010', qua ? '#2fae4a' : '#8e98a3', qua ? 18 + 4 * S(ta * 9) : 10)
        if (qua) for (const [X, d] of [[832, 0], [1002, 0.4]]) s += lapLanh(X, 150, 28 * (0.6 + 0.4 * S((ta + d) * 9)), '#2fae4a')
        sau(mo(h, s))
        let o = ''
        NGHI_V.forEach((_, i) => (o += theoNguoi(MM[i], the[`v${i}`], mien(AO_THAN, AO7[i]) + net('M-9-33L0-26L9-33', '#fffdf6', 2.6))))
        // Bục chủ toạ.
        o += hop(304, 290, 580, 318, 10, '#8a5630') + hop(322, 314, 562, 396, 8, '#a86f3c') + hop(350, 330, 534, 380, 8, '#c98d50')
        // Biển hình cây cầu.
        const [sx, sy] = mc.raSan(the.chu, the.chu.tay.P.c), k = nay((ta - 0.45) / 0.35)
        if (k > 0.01) o += net(`M${f(sx)} ${f(sy)}L${f(sx + 36)} ${f(sy - 60)}`, '#8a5630', 14) + G(sx + 62, sy - 118, 4, k, hop(-92, -70, 92, 70, 18, '#fffdf6', `stroke="#8a5630" stroke-width="10"`) + G(0, 4, 0, 1.15, cau()))
        // Búa.
        const bua = khoang(ta, 4.15, 4.8, 0.15)
        if (bua > 0.01) { const [bx, by] = mc.raSan(the.chu, the.chu.tay.T.c), go = xung(ta, 4.42, 4.62); o += mo(bua, G(bx, by, tron(-20, -125, go), 1, net('M0 0V-58', '#8a5630', 14) + hop(-32, -82, 32, -50, 9, '#6b4424', vienGiay(6)))) }
        o += toe(392, 292, (ta - 4.52) / 0.4, { n: 7, r: 40, d: 50, w: 11, mau: '#d98a1e', g0: -175, g1: -5 })
        const tk = nay((ta - 4.62) / 0.3); if (tk > 0.01) o += G(300, 190, 0, tk, cham(0, 0, 62, '#2fae4a', vienGiay(8)) + net('M-28 2L-8 24L30-22', '#fffdf6', 18))
        // Số đếm to.
        if (dem > 0) { const t0 = dem === 5 ? 5.9 : PHIEU[dem - 1][1]; o += G(128, 158, 0, 1 + 0.35 * (1 - muot((ta - t0) / 0.25)), so(0, 0, String(dem), 210, qua ? '#2f8f3a' : M.muc)) }
        // Con giơ muộn đỏ mặt.
        if (ta > 5.3) { const k2 = muot((ta - 5.3) / 0.4); o += mo(k2 * 0.9, theoNguoi(MM[5], the.v5, E(-22, -42, 8, 5, '#ef7f93') + E(22, -42, 8, 5, '#ef7f93'))) + mo(k2, theoNguoi(MM[5], the.v5, mien('M30-96Q38-82 30-78Q22-82 30-96Z', '#8fd0ee'))) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 评: múa xong, ba giám khảo giơ điểm ================= */
  const GK = [190, 512, 834], DIEM = ['8', '9', '10'], T_DIEM = [2.6, 3.4, 4.2], GK_AO = ['#3d77b8', '#8a55a6', '#ef8a22']
  CANH.评 = {
    lon: 2.25, dat: 896, D: 8,
    vai: { mua: { ai: 'muctinh', x: 512, y: 470, lon: 1.34, them: ['mieng 0.2 cuoito 2 ngang 4.3 o 4.8 khocto 8'] }, g0: { ai: 'muctinh', x: GK[0], them: ['mieng 0.2 cuoi 2.6 cuoito 5.3 o 6 meo 8'] }, g1: { ai: 'muctinh', x: GK[1], them: ['mieng 0.2 cuoi 3.4 cuoito 5.3 ngang 8'] }, g2: { ai: 'muctinh', x: GK[2], them: ['mieng 0.2 cuoi 4.2 cuoito 5.3 ngang 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.mua, m = vai.mua.m, mua = khoang(ta, 0.4, 1.95, 0.25), w = (ta - 0.4) * 7.5
      p.nhinRot = 0; p.dat = ta > 0.3 ? 0 : 1
      p.dx += (170 * S(w * 0.55) * mua) / m.s; p.dy -= (46 * Math.abs(S(w)) * mua) / m.s; p.rot += 17 * S(w) * mua
      buong(p, 'P', [54, -76 - 40 * S(w * 1.4)], mua, { k: 1 }); buong(p, 'T', [-54, -76 + 40 * S(w * 1.4)], mua, { k: 1 })
      const dang = muot((ta - 1.95) / 0.25) * (1 - muot((ta - 4.6) / 0.25)); buong(p, 'P', [46, -128], dang, { k: 0.6 }); buong(p, 'T', [-58, -44], dang, { k: 0.4 }); p.rot += 7 * dang
      if (ta > 2.1 && ta < 4.3) { p.gy = 1; p.q += 0.015 * S(ta * 30) }
      const vui = muot((ta - 4.75) / 0.25); if (vui > 0) { p.dy -= (26 * Math.abs(S(ta * 7)) * vui) / m.s; buong(p, 'P', [52, -100 + 14 * S(ta * 11)], vui); buong(p, 'T', [-52, -100 - 14 * S(ta * 11)], vui); if (ta > 4.9) p.mat = 'vui' }
      GK.forEach((_, i) => {
        const q = the[`g${i}`], t0 = T_DIEM[i]; q.nhinRot = 0; q.dat = 0; q.gy = ta < t0 ? -1 : 0; q.gx = ta < t0 ? (512 - GK[i]) / 500 : 0
        const gio = nay((ta - t0) / 0.3); buong(q, i === 2 ? 'T' : 'P', [i === 2 ? -36 : 36, -122], gio, { k: 0.6 }); q.dy += 9 * xung(ta, t0 - 0.2, t0 + 0.05)
        if (ta > 5.3) { if (i) { q.gx = -1; q.gy = 0.1; q.rot -= 7 * muot((ta - 5.3) / 0.3) } else { const s = muot((ta - 5.7) / 0.3); q.gx = 0.9 * S((ta - 5.3) * 3) * (1 - s) - 0.6 * s; q.gy = s * 0.8; q.q += 0.06 * s } }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = ['g0', 'g1', 'g2'].map((k) => x.vai[k].m), mm = x.vai.mua.m
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#3c3550') + mien('M262-20L404 480H620L762-20Z', '#5b5274') + hop(40, 468, 984, 520, 14, '#c98d50') + hop(40, 514, 984, 548, 8, '#8a5630')
        s += mien('M-20-20H190Q170 200 90 330Q120 420 60 520H-20Z', '#a93327') + mien('M1044-20H834Q854 200 934 330Q904 420 964 520H1044Z', '#a93327')
        for (let i = 0; i < 9; i++) s += cham(120 + i * 98, 546, 10, (Math.floor(ta * 3) + i) % 2 ? '#ffe58a' : '#d98a1e')
        sau(mo(h, s))
        let o = ''
        GK.forEach((X, i) => (o += theoNguoi(MM[i], the[`g${i}`], ao(GK_AO[i]))))
        // Bảng điểm.
        GK.forEach((X, i) => {
          const t0 = T_DIEM[i], k = nay((ta - t0) / 0.3); if (k <= 0.02) return
          const q = the[`g${i}`], [tx, ty] = MM[i].raSan(q, q.tay[i === 2 ? 'T' : 'P'].c), Y = 596
          o += net(`M${f(tx)} ${f(ty)}L${X} ${Y + 40}`, '#8a5630', 14) + G(X, Y, 0, k * (1 + 0.12 * xung(ta, t0 + 0.2, t0 + 0.45)), hop(-84, -66, 84, 66, 18, '#fffdf6', `stroke="${M.son}" stroke-width="12"`) + so(0, 0, DIEM[i], 108, M.son))
          o += toe(X, Y, (ta - t0 - 0.12) / 0.35, { n: 9, r: 100, d: 36, w: 9, mau: '#ffe58a' })
        })
        // Bàn giám khảo.
        o += hop(36, 852, 988, 886, 12, '#e2ab63') + hop(56, 884, 968, 1044, 0, '#8a5630') + GK.map((X) => hop(X - 100, 908, X + 100, 1010, 14, '#a86f3c')).join('')
        // Lườm con cho 8.
        const lu = muot((ta - 5.35) / 0.25)
        if (lu > 0) for (const i of [1, 2]) o += mo(lu, theoNguoi(MM[i], the[`g${i}`], net('M-22-67L-6-61M22-67L6-61', '#f2e8d8', 4)))
        if (ta > 5.6) o += mo(muot((ta - 5.6) / 0.3), theoNguoi(MM[0], the.g0, mien('M31-90Q39-76 31-72Q23-76 31-90Z', '#8fd0ee')))
        // Oà khóc vui.
        const vui = muot((ta - 4.85) / 0.25)
        if (vui > 0) {
          let t = ''; for (const s1 of [-1, 1]) { t += net(`M${s1 * 15}-45Q${s1 * 34}-44 ${s1 * 37}-4`, '#8fd0ee', 7); for (let j = 0; j < 3; j++) { const u = (ta * 1.8 + j / 3) % 1; t += cham(f(s1 * (30 + 30 * u)), f(-40 + 56 * u * u), 4.2, '#cdeafa', 'stroke="#5fb6e0" stroke-width="1.4"') } }
          o += mo(vui, theoNguoi(mm, the.mua, t))
        }
        for (let i = 0; i < 34; i++) { const u = (ta - 4.7 - (i % 7) * 0.09) * (0.55 + (i % 5) * 0.06); if (u <= 0 || u >= 1) continue; o += G(196 + ((i * 197) % 632) + 24 * S(ta * 4 + i), -20 + 500 * u, (ta * 220 + i * 47) % 360, kep((1 - u) * 4), hop(-13, -7, 13, 7, 3, [M.son, '#f3bf3f', '#5a8fb8', '#5b8a4c'][i % 4])) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 批: khoanh đỏ từng chỗ sai, rồi trò sửa ================= */
  const DONG_Y = [248, 370, 492, 614, 736], PHEP = [['2', '+', '3', '5'], ['4', '+', '4', '9'], ['3', '×', '2', '5'], ['7', '−', '2', '5'], ['9', '−', '4', '3']]
  const KHOANH = [[1, 0.8], [2, 1.8], [4, 2.8]], TX5 = [336, 410, 484, 556, 644]
  CANH.批 = {
    lon: 2.75, dat: 956, D: 8.2,
    vai: { tro: { ai: 'muctinh', x: 136, lon: 0.84, them: ['mieng 0.2 cuoi 0.8 o 1.3 meo 1.8 o 2.3 meo 2.8 o 3.4 meo 5.6 ngang 6.7 cuoi 8.2'] }, thay: { ai: 'thaynghiem', x: 890, y: 812, lon: 0.94, them: ['mieng -46:1.2 0.6 ngang 3.6 ha 4.3 ngang 7 cuoi 8.2'] } },
    dien: [],
    /** Chỗ ngòi bút đỏ. */
    ngoi(ta) {
      const R = (i, u) => [644 + 56 * C(-0.5 + u * PI * 2.15), DONG_Y[i] + 50 * S(-0.5 + u * PI * 2.15)]
      for (const [i, t] of KHOANH) if (ta >= t && ta < t + 0.45) return R(i, muot((ta - t) / 0.45))
      return moc(ta, [[0, 720, 300], [0.5, 720, 300], [0.8, ...R(1, 0)], [1.25, ...R(1, 1)], [1.8, ...R(2, 0)], [2.25, ...R(2, 1)], [2.8, ...R(4, 0)], [3.25, ...R(4, 1)], [3.7, 730, 560], [9, 730, 560]])
    },
    sua(the, ta, vai) {
      const p = the.tro, c = the.thay, mt = vai.thay.m
      p.nhinRot = 0; c.nhinRot = 0; p.gx = 0.9; p.gy = -0.3; c.gx = -0.9
      const lun = KHOANH.reduce((a, [, t]) => a + muot((ta - t - 0.3) / 0.25), 0) * (1 - muot((ta - 5.7) / 0.4))
      p.q += 0.055 * lun; p.rot -= 2.5 * lun
      const cui = khoang(ta, 4.4, 5.5, 0.25); p.q += 0.06 * cui; p.rot += 10 * cui; if (cui > 0.5) { p.gy = 1; p.mat = 'ngu' } p.dy += 8 * Math.abs(S((ta - 4.5) * 7)) * cui
      const tay = khoang(ta, 5.55, 6.85, 0.2); buong(p, 'P', [48, -52 + 5 * S(ta * 28)], tay, { k: 0.4 }); if (tay > 0.5) { p.gy = 0; p.gx = 1 }
      if (ta > 6.9) p.mat = 'vui'
      const [X, Y] = this.ngoi(ta), but = 1 - muot((ta - 3.6) / 0.3)
      if (ta < 3.9) toi(mt, c, 'T', X + 128, Y + 78, muot((ta - 0.4) / 0.3) * but, { k: 0.5 })
      const chi = khoang(ta, 3.6, 4.4, 0.2); toi(mt, c, 'T', 790, 640, chi, { k: 0.5 })
      c.q -= 0.04 * chi; if (ta > 6.9) c.mat = 'vui'
      if (ta > 1 && ta < 3.3) c.gy = 0.2
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mtro = x.vai.tro.m, mt = x.vai.thay.m
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#dfe9dc') + gach(956, '#c9a878', '#a8895f') + net('M292 900L250 1000M732 900L774 1000', '#8a5630', 22)
        s += hop(262, 160, 762, 902, 20, '#fffdf6', `stroke="#b9975f" stroke-width="12"`) + hop(452, 126, 572, 184, 14, '#8e98a3', vienGiay(8))
        sau(mo(h, s))
        const sua = muot((ta - 5.85) / 0.6), moi = muot((ta - 6.5) / 0.25)
        let o = ''
        PHEP.forEach((P, i) => {
          const Y = DONG_Y[i]
          o += so(TX5[0], Y, P[0], 86) + so(TX5[1], Y, P[1], 86, '#56616b') + so(TX5[2], Y, P[2], 86) + so(TX5[3], Y, '=', 86, '#56616b')
          if (i === 4) { if (sua < 1) o += mo(1 - sua, so(TX5[4], Y, P[3], 86)); if (moi > 0) o += G(TX5[4], Y, 0, nay((ta - 6.5) / 0.3), so(0, 0, '5', 86, '#2f8f3a')) }
          else o += so(TX5[4], Y, P[3], 86)
        })
        // Khoanh đỏ, chỗ sửa hoá tích xanh.
        for (const [i, t] of KHOANH) {
          const u = muot((ta - t) / 0.45); if (u <= 0) continue
          if (i === 4 && ta > 6.6) continue
          let d = ''; const n = Math.max(2, Math.ceil(u * 40)); for (let j = 0; j <= n; j++) { const a = -0.5 + (u * PI * 2.15 * j) / n; d += `${j ? 'L' : 'M'}${f(644 + 56 * C(a) * (1 + 0.03 * j / n))} ${f(DONG_Y[i] + 50 * S(a))}` }
          o += net(d, M.son, 12)
          o += toe(644, DONG_Y[i], (ta - t - 0.4) / 0.3, { n: 6, r: 66, d: 28, w: 9, mau: M.son, g0: -70, g1: 70 })
        }
        const tk = nay((ta - 6.6) / 0.3); if (tk > 0.01) o += G(716, DONG_Y[4], 0, tk, net('M-28 0L-8 24L30-30', '#fffdf6', 30) + net('M-28 0L-8 24L30-30', '#2fae4a', 18))
        // Bục của thầy.
        o += hop(806, 806, 984, 956, 12, '#a86f3c', vienGiay(8)) + net('M826 850H964M826 912H964', '#8a5630', 10)
        // Bút đỏ to.
        const but = muot((ta - 0.4) / 0.3) * (1 - muot((ta - 4.45) / 0.3))
        if (but > 0.01) {
          const [tx, ty] = mt.raSan(the.thay, the.thay.tay.T.c), [X, Y] = ta < 3.6 ? this.ngoi(ta) : [tx - 120, ty - 70], a = (Math.atan2(ty - Y, tx - X) * 180) / PI, L = Math.max(150, Math.hypot(tx - X, ty - Y))
          o += mo(but, G(X, Y, a, 1, mien('M0 0L34-15V15Z', '#f4d29a', vienGiay(5)) + mien('M0 0L13-6V6Z', M.son) + hop(32, -19, L + 46, 19, 9, M.son, vienGiay(6)) + hop(L + 26, -19, L + 46, 19, 8, '#8c2a22')))
        }
        o += bong(880, 320, 150, 150, 880, 458, nay((ta - 3.65) / 0.3) * (1 - muot((ta - 5.3) / 0.2)), net('M0-44V10', M.son, 24) + cham(0, 42, 14, M.son), M.son)
        // Tẩy cán dài của trò.
        const tay = khoang(ta, 5.55, 6.85, 0.2)
        if (tay > 0.01) {
          const [ax, ay] = mtro.raSan(the.tro, the.tro.tay.P.c), ex = tron(ax + 60, TX5[4] + 30 * S(ta * 22) * khoang(ta, 5.85, 6.4, 0.1), tay), ey = tron(ay, DONG_Y[4] + 12, tay)
          o += mo(tay, net(`M${f(ax)} ${f(ay)}L${f(ex - 24)} ${f(ey + 8)}`, '#8a5630', 13) + G(ex, ey, -14, 1, hop(-34, -24, 34, 24, 9, '#ef9aa8', vienGiay(6)) + hop(-34, -24, -8, 24, 9, '#3d77b8')))
          if (ta > 5.85 && ta < 6.45) for (let j = 0; j < 4; j++) { const u = (ta * 3 + j / 4) % 1; o += cham(f(TX5[4] - 40 + j * 28), f(DONG_Y[4] + 40 + 60 * u), f(7 * (1 - u)), '#ef9aa8') }
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 判: cân táo lê rồi gõ búa ================= */
  const TAO = '#d0392d', LE = '#b9c83a'
  CANH.判 = {
    lon: 2.65, dat: 512, D: 8,
    vai: { toa: { ai: 'muctinh', x: 512, them: ['mieng 0.2 ngang 3.8 ha 4.3 ngang 4.8 cuoi 8'] } },
    dien: [],
    /** Độ nghiêng đòn cân, độ: dương là đầu trái (táo) thấp. */
    nghieng(ta) { if (ta < 0.6) return 0; if (ta < 3.0) { const u = (ta - 0.6) / 2.4; return 15 * (1 - 0.6 * u) * S(u * PI * 5.5) } return tron(15 * 0.4 * S(PI * 5.5), 13, nay((ta - 3.0) / 0.35)) },
    sua(the, ta, vai) {
      const p = the.toa, m = vai.toa.m, g = this.nghieng(ta)
      p.nhinRot = 0; p.dat = 0; p.gy = 0.9; p.gx = ta < 3.2 ? kep(-g / 12) : -0.7
      if (ta > 3.6 && ta < 4.4) p.gx = 0
      const bua = khoang(ta, 3.55, 4.4, 0.18), go = xung(ta, 3.85, 4.1)
      toi(m, p, 'T', tron(352, 388, go), tron(330, 452, go), bua, { k: 0.5 }); p.dy += 8 * xung(ta, 3.9, 4.2)
      if (ta > 4.8) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.toa.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.toa, g = this.nghieng(ta), a = (g * PI) / 180
        let s = nen('#efe6d3') + gach(960, '#b9854e', '#8a5630') + hop(56, -20, 156, 960, 0, '#dccdb0') + hop(868, -20, 968, 960, 0, '#dccdb0')
        s += hop(372, 116, 652, 560, 110, '#8a5630') + hop(396, 140, 628, 560, 90, '#a86f3c')
        sau(mo(h, s))
        // Áo quan toà và tóc giả.
        let o = theoNguoi(m, p, mien('M-28-38Q0-30 28-38L36-4H-36Z', '#2c3f6e') + mien('M-11-37L0-10L11-37Q0-30-11-37Z', '#fffdf6') + net('M-6-27H6M-5-20H5', '#c9d3d6', 1.8))
        const VT = `fill="#fffdf6" stroke="#b5ab98" stroke-width="2.4"`
        let toc = `<path d="M-33-86Q-36-108-18-112Q-14-126 0-120Q14-126 18-112Q36-108 33-86Q20-100 0-90Q-20-100-33-86Z" ${VT} stroke-linejoin="round"/>` + net('M0-118V-92', '#b5ab98', 2)
        for (const s1 of [-1, 1]) [[34, -81], [37, -66], [39, -51], [40, -36]].forEach(([X, Y]) => (toc += `<rect x="${f(s1 * X - 12)}" y="${Y - 8}" width="24" height="15" rx="7.5" ${VT}/>` + net(`M${f(s1 * X - 5)} ${Y}h10`, '#b5ab98', 2)))
        o += theoNguoi(m, p, toc)
        // Bàn quan toà.
        o += hop(314, 456, 710, 494, 12, '#e2ab63', vienGiay(8)) + hop(344, 490, 680, 592, 8, '#8a5630') + hop(380, 508, 644, 572, 10, '#a86f3c')
        const bua = khoang(ta, 3.55, 4.4, 0.18)
        if (bua > 0.01) { const [bx, by] = m.raSan(p, p.tay.T.c), go = xung(ta, 3.85, 4.1); o += mo(bua, G(bx, by, tron(-30, 96, go), 1, net('M0 6V-52', '#8a5630', 15) + hop(-34, -78, 34, -44, 9, '#6b4424', vienGiay(6)))) }
        o += toe(420, 452, (ta - 3.98) / 0.45, { n: 8, r: 40, d: 70, w: 13, mau: '#d98a1e', g0: -180, g1: 0 })
        // Cân.
        o += net('M512 660V940', '#c9912a', 30) + mien('M420 962Q430 916 512 916T604 962Z', '#c9912a', vienGiay(8))
        const P = [-1, 1].map((q) => [512 + q * 300 * C(a), 668 - q * 300 * S(a)])
        o += net(`M${f(P[0][0])} ${f(P[0][1])}L${f(P[1][0])} ${f(P[1][1])}`, '#e3ab34', 26) + cham(512, 668, 30, '#e3ab34', vienGiay(8)) + cham(512, 668, 10, '#8a5630')
        const cai = ta < 3.0, vui = muot((ta - 4.6) / 0.25)
        P.forEach(([X, Y], i) => {
          const py = Y + 196
          o += net(`M${f(X)} ${f(Y)}L${f(X - 108)} ${f(py)}M${f(X)} ${f(Y)}L${f(X + 108)} ${f(py)}`, '#8a7a5a', 7) + cham(f(X), f(Y), 13, '#c9912a')
          // Quả.
          const noi = cai && Math.floor(ta / 0.35) % 2 === i && ta > 0.5, nhay = i === 0 ? 30 * Math.abs(S((ta - 4.6) * 7)) * vui : 0, xiu = i === 1 ? vui : 0
          let q = i === 0 ? mien('M0-58C-40-92-104-62-90 6C-80 62-40 84 0 66C40 84 80 62 90 6C104-62 40-92 0-58Z', TAO, vienGiay(8)) + net('M0-60Q2-86 18-96', '#6b4424', 10) + mien('M12-80Q46-108 62-76Q34-62 12-80Z', '#4f9246')
            : mien('M0-100C-34-100-30-52-48-30C-96 0-86 76 0 76C86 76 96 0 48-30C30-52 34-100 0-100Z', LE, vienGiay(8)) + net('M0-100Q0-118 14-126', '#6b4424', 10)
          const kieu = i === 0 ? (vui > 0.5 ? 'vui' : 'mo') : xiu > 0.5 ? 'ngu' : 'mo'
          q += doiMat(0, -12, 30, 16, kieu, i === 0 ? (cai ? 0.9 : 0.3) : cai ? -0.9 : -0.3, ta > 3.1 && !vui ? -0.8 : 0)
          if (cai) q += net(`M-46-40L-14-28M46-40L14-28`, M.muc, 8)
          q += noi ? E(0, 30, 24, 20, '#5f1d18') : net(xiu > 0.5 ? 'M-24 40Q0 16 24 40' : vui > 0.5 && i === 0 ? 'M-30 20Q0 58 30 20' : 'M-18 30H18', M.muc, 9)
          if (xiu > 0.5) q += mien('M-40 2Q-30 20-40 26Q-50 20-40 2Z', '#8fd0ee')
          o += G(X, py - 72 - nhay + 14 * xiu, i === 0 ? (noi ? 6 : 0) : noi ? -6 : -8 * xiu, 1, q, 1 - 0.1 * xiu)
          if (noi) o += net(`M${f(X + (i ? -1 : 1) * 104)} ${f(py - 130)}l${i ? -34 : 34}-18M${f(X + (i ? -1 : 1) * 112)} ${f(py - 90)}h${i ? -38 : 38}`, M.son, 11)
          o += mien(`M${f(X - 124)} ${f(py)}H${f(X + 124)}Q${f(X + 92)} ${f(py + 40)} ${f(X)} ${f(py + 40)}T${f(X - 124)} ${f(py)}Z`, '#e3ab34', vienGiay(8))
        })
        // Dấu đỏ.
        const dk = muot((ta - 4.0) / 0.18); if (dk > 0) o += G(752, 236, -12, tron(1.8, 1, dk), mo(dk, cham(0, 0, 86, '#fffdf6', `stroke="${M.son}" stroke-width="14"`) + cham(0, 0, 62, 'none', `stroke="${M.son}" stroke-width="6"`) + net('M-36 2L-10 30L38-28', M.son, 20)))
        if (vui > 0) for (const [X, Y, d] of [[96, 700, 0], [320, 630, 0.3], [130, 560, 0.55]]) o += lapLanh(X, Y, 30 * vui * (0.6 + 0.4 * S((ta + d) * 8)))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 称: đeo thẻ tên cho con vật lạ rồi gọi ================= */
  const LONG = '#8e6cc4'
  const LONG_P = Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * PI * 2 - PI / 2, r = i % 3 === 0 ? 1.1 : i % 3 === 1 ? 0.99 : 0.97; return [f(62 * r * C(a)), f(Math.min(-2, -66 + 64 * r * S(a))), i % 3 === 0 ? 0.4 : 1] })
  NHAN_VAT.longxu45 = vat('Con lông xù ba mắt', 136, 136, outline(LONG_P), { y: -78, x: 22, to: 0.02 }, () => [
    { lop: 'than', thu: 0, goc: [0, -30], ve: E(0, -30, 34, 24, '#c3abe6') },
    { lop: 'than', thu: 1, goc: [0, -8], ve: E(-26, -5, 17, 9, '#6b4d9c') + E(26, -5, 17, 9, '#6b4d9c') },
  ], { mau: { mau: LONG }, mauMat: M.muc })
  const the3 = (s = 1, n = 3) => [[-22, 6], [0, -14], [22, 6]].slice(0, n).map(([X, Y]) => cham(X * s, Y * s, 11 * s, '#fffdf6', `stroke="${M.muc}" stroke-width="${f(3.4 * s)}"`) + cham(X * s, Y * s, 4.8 * s, M.muc)).join('')
  CANH.称 = {
    lon: 2.75, dat: 946, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 196, them: ['mieng 0.2 o 1.6 cuoi 4.2 ha 4.7 cuoi 5.4 ha 5.9 cuoito 8.2'] }, long: { ai: 'longxu45', x: 724, lon: 1.18 } },
    dien: [],
    /** Con vật xê lại gần để liếm. */
    gan(ta) { return muot((ta - 5.95) / 0.45) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.long, mq = vai.long.m
      p.nhinRot = 0; q.nhinRot = 0; p.gx = 0.9; p.gy = -0.1
      p.dx -= 6 * xung(ta, 0.5, 1.4); p.q += 0.05 * xung(ta, 0.5, 1.4)
      const viet = khoang(ta, 1.9, 3.1, 0.2); buong(p, 'P', [48 + 6 * S(ta * 19), -40 + 5 * S(ta * 27)], viet, { k: 0.4 }); if (viet > 0.5) p.gy = 0.8
      const deo = khoang(ta, 3.2, 3.9, 0.2), v = muot((ta - 3.3) / 0.45); toi(m, p, 'P', tron(330, 520, v), tron(800, 800, v), deo, { k: 0.5 })
      for (const t of [4.2, 5.4]) { p.q += -0.08 * xung(ta, t, t + 0.3); p.dy -= 10 * xung(ta, t, t + 0.35) }
      q.q += 0.02 * S(ta * 2.4)
      const quay = khoang(ta, 0.3, 4.55, 0.3); q.rot += 7 * muot((ta - 0.7) / 0.3) * (1 - muot((ta - 1.6) / 0.3)); q.rot += -8 * muot((ta - 4.55) / 0.25) * (1 - muot((ta - 5.2) / 0.2))
      q.dy += 12 * Math.abs(S((ta - 4.8) * 9)) * khoang(ta, 4.75, 5.4, 0.1)
      const g = this.gan(ta); q.dx -= (168 * g) / mq.s; q.rot -= 9 * g
      if (ta > 6.3) { p.mat = 'vui'; p.rot -= 9 * muot((ta - 6.4) / 0.25) + 3 * S(ta * 12) * khoang(ta, 6.5, 8.2, 0.2) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mq = x.vai.long.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, q = the.long, g = this.gan(ta)
        let s = nen('#d3ecd9') + mien('M-20 640Q150 520 330 620T700 590T1044 610V900H-20Z', '#9cc487') + gach(930, '#7fae62', '#5f8f46')
        for (const [X, Y, r] of [[60, 300, 110], [150, 220, 80], [978, 260, 120], [880, 180, 80]]) s += cham(X, Y, r, '#5f9a50') + hop(X - 14, Y + r - 20, X + 14, 700, 6, '#8a5630')
        for (const [X, Y] of [[60, 990], [430, 975], [980, 985]]) s += net(`M${X} ${Y}l-18-36M${X} ${Y}v-46M${X} ${Y}l18-36`, '#4d7a38', 10)
        // Ba lô.
        s += theoNguoi(m, p, hop(-46, -70, -16, -20, 12, '#b4623a') + hop(-48, -52, -34, -32, 5, '#8a4828'))
        sau(mo(h, s))
        // Mũ thám hiểm.
        let o = theoNguoi(m, p, E(0, -103, 47, 9, '#c9a25a') + mien('M-30-104Q-28-138 0-138T30-104Z', '#d9b56e') + net('M-28-110H28', '#8a5630', 6) + net('M-22-35Q-32-28-30-16', '#8a4828', 4))
        // Ba mắt, miệng của con vật.
        const vui = ta > 3.75, liem = muot((ta - 6.35) / 0.3)
        let mat = ''
        for (const [X, Y, r] of [[-23, -76, 13], [23, -76, 13], [0, -108, 13]]) mat += vui && (ta < 4.5 || (ta > 6.3 && ta < 9)) ? net(`M${X - 10} ${Y + 3}q10-14 20 0`, M.muc, 5) : cham(X, Y, r, '#fffdf6', `stroke="#4a3270" stroke-width="3"`) + cham(f(X - 4.6), Y + (ta < 0.5 ? 0 : 1), 6.6, M.muc) + cham(f(X - 6.6), Y - 2, 2.2, '#fffdf6')
        mat += liem > 0 ? E(-4, -50, 14, 11, '#5a2f5c') : net('M-14-53Q0-40 14-53', M.muc, 4.6)
        o += theoNguoi(mq, q, mat)
        // Dấu hỏi hoá dấu tích.
        const [hx, hy] = mq.raSan(q, [0, -160]), tick = ta > 3.75
        const k = tick ? nay((ta - 3.75) / 0.3) : nay((ta - 0.6) / 0.35)
        if (k > 0.01 && ta < 6.0) o += G(hx, hy, tick ? 0 : 6 * S(ta * 5), k, cham(0, 0, 56, tick ? '#2fae4a' : '#fffdf6', `stroke="${tick ? '#fffdf6' : '#8a5630'}" stroke-width="9"`) + (tick ? net('M-26 2L-8 22L28-20', '#fffdf6', 16) : so(0, 0, '?', 84, '#8a5630')))
        // Tấm thẻ: viết rồi đeo vào cổ.
        const hien1 = nay((ta - 1.85) / 0.3), v = muot((ta - 3.3) / 0.45)
        if (hien1 > 0.01) {
          const [cx, cy] = mq.raSan(q, [0, -30]), X = tron(372, cx, v), Y = tron(806, cy, v) + 14 * S(v * PI)
          const n = Math.max(0, Math.min(3, Math.floor((ta - 2.1) / 0.3) + 1))
          let t = hop(-66, -46, 66, 46, 14, '#f4d29a', `stroke="#8a5630" stroke-width="8"`) + the3(1.45, n)
          if (v >= 1) { const [ax, ay] = mq.raSan(q, [-38, -54]), [bx, by] = mq.raSan(q, [38, -54]); o += net(`M${f(ax)} ${f(ay)}L${f(X - 52)} ${f(Y - 40)}M${f(bx)} ${f(by)}L${f(X + 52)} ${f(Y - 40)}`, M.son, 9) }
          o += G(X, Y, v < 1 ? 0 : -9 * g + 3 * S(ta * 6) * xung(ta, 3.75, 5.2), hien1, t)
          if (v < 0.05 && ta > 2.0 && ta < 3.1) { const [tx, ty] = m.raSan(p, p.tay.P.c), bx = 344 + ((ta - 2.1) / 0.9) * 60 + 8 * S(ta * 27), by = 806 + 10 * S(ta * 19); o += net(`M${f(tx)} ${f(ty)}L${f(bx)} ${f(by)}`, '#e7b416', 13) + cham(f(bx), f(by), 8, M.muc) }
        }
        // Tiếng gọi mang đúng hình trong thẻ.
        for (const t0 of [4.2, 5.4]) for (let i = 0; i < 2; i++) {
          const u = (ta - t0 - i * 0.2) / 0.6; if (u <= 0 || u >= 1) continue
          const X = tron(262, 560 - 100 * g, u), Y = 760 - 190 * S(u * PI * 0.8)
          o += G(X, Y, 0, 0.55 + 0.55 * u, cham(0, 0, 56, '#fffdf6', 'stroke="#d98a1e" stroke-width="9"') + the3(1.25) + net('M-78-30Q-94 0-78 30M-98-44Q-122 0-98 44', '#d98a1e', 9))
        }
        // Lưỡi liếm.
        if (liem > 0) {
          const [a1, b1] = mq.raSan(q, [-6, -48]), [sx, sy] = m.raSan(p, [34, -34]), nhip = 12 * S(ta * 9)
          const C1 = [tron(a1, sx, liem), tron(b1, sy, liem) + nhip * liem], B = [(a1 + C1[0]) / 2, Math.max(b1, C1[1]) + 70], d = `M${f(a1)} ${f(b1)}Q${f(B[0])} ${f(B[1])} ${f(C1[0])} ${f(C1[1])}`
          o += net(d, GIAY, 62) + net(d, '#ee7f95', 48) + net(`M${f(a1)} ${f(b1)}Q${f(B[0])} ${f(B[1])} ${f((B[0] + C1[0]) / 2)} ${f((B[1] + C1[1]) / 2 - 4)}`, '#c8566f', 7)
          if (ta > 6.7) for (const [X, Y, d2] of [[70, 700, 0], [330, 690, 0.35]]) o += lapLanh(X, Y, 28 * (0.6 + 0.4 * S((ta + d2) * 8)), '#e8577a')
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 宣: ban công, kèn đồng, cuộn giấy dài tới đất ================= */
  const DAN = [88, 228, 370, 716, 896], DAN_AO = ['#3d77b8', '#e7b416', '#4f9246', '#8a55a6', '#ef8a22']
  CANH.宣 = {
    lon: 2.3, dat: 958, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, y: 442, lon: 1.02, them: ['mieng 0.2 cuoi 2.2 ha 2.45 cuoi 2.6 hato 2.95 ha 3.15 cuoi 3.3 hato 3.7 ha 3.9 cuoi 4.05 hato 4.5 ha 4.8 cuoito 8'] }, ...Object.fromEntries(DAN.map((X, i) => [`d${i}`, { ai: 'muctinh', x: X, lon: 0.72, them: ['mieng 0.2 cuoi 2 o 5.2 cuoito 8'] }])) },
    dien: [],
    dai(ta) { return tron(0, 1, muot((ta - 1.45) / 0.8)) },
    sua(the, ta, vai) {
      const p = the.muc; p.nhinRot = 0; p.dat = 0
      p.dy -= 22 * xung(ta, 1.1, 1.45); p.q += 0.06 * xung(ta, 1.4, 1.65)
      const cam = muot((ta - 1.2) / 0.25); buong(p, 'P', [44, -34], cam, { k: 0.8 }); buong(p, 'T', [-44, -34], cam, { k: 0.8 })
      const doc = khoang(ta, 2.2, 5.0, 0.2); p.q -= 0.04 * doc + 0.03 * S(ta * 11) * doc; p.gy = -0.6 * doc
      if (ta > 5.2) p.mat = 'vui'
      DAN.forEach((X, i) => { const q = the[`d${i}`]; q.nhinRot = 0; q.gx = (512 - X) / 450; q.gy = ta < 5.2 ? -1 : -0.6; q.q -= 0.04 * khoang(ta, 2.2, 5, 0.3); if (ta > 5.4) { q.mat = 'vui'; q.dy -= 26 * Math.abs(S(ta * 7 + i * 1.4)) * muot((ta - 5.4) / 0.2) } })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, MM = DAN.map((_, i) => x.vai[`d${i}`].m)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#cfe5ef') + hop(190, 60, 834, 1044, 0, '#d8cdb8')
        for (let X = 190; X < 820; X += 92) s += hop(X, 20, X + 56, 74, 6, '#d8cdb8')
        for (let j = 0; j < 10; j++) for (let i = 0; i < 6; i++) if ((i * 7 + j * 3) % 4 === 0) s += hop(204 + i * 104 + (j % 2) * 36, 90 + j * 92, 268 + i * 104 + (j % 2) * 36, 122 + j * 92, 5, '#c4b69c')
        s += mien('M392 444V250Q392 136 512 136T632 250V444Z', '#4d3560')
        s += theoNguoi(m, p, mien('M-26-58Q0-48 26-58L60-6Q0 8-60-6Z', '#c93a2e', `stroke="#e7b416" stroke-width="4"`))
        // Hai kèn dài.
        const thoi = khoang(ta, 0.5, 1.2, 0.15) + khoang(ta, 5.25, 8, 0.2)
        for (const q of [-1, 1]) {
          const rung1 = 3 * S(ta * 40) * thoi, X0 = 512 + q * 150, X1 = 512 + q * 400
          s += G(0, rung1, 0, 1, net(`M${X0} 340L${X1} 218`, '#c9912a', 26) + mien(`M${X1 - q * 12} 196Q${X1 + q * 46} 176 ${X1 + q * 62} 130Q${X1 + q * 90} 200 ${X1 + q * 64} 262Q${X1 + q * 30} 236 ${X1 + q * 8} 240Z`, '#e3ab34', vienGiay(7)) + mien(`M${512 + q * 232} 312L${512 + q * 330} 265V345Q${512 + q * 300} 326 ${512 + q * 270} 372Q${512 + q * 256} 340 ${512 + q * 232} 364Z`, M.son))
          if (thoi > 0.05) for (let i = 0; i < 3; i++) { const u = (ta * 2.2 + i / 3) % 1, X = X1 + q * (70 + 56 * u); s += mo(thoi * (1 - u), net(`M${f(X)} ${f(170 - 30 * u - 26 * u)}Q${f(X + q * 24)} ${f(196 - 40 * u)} ${f(X)} ${f(222 - 40 * u + 26 * u)}`, '#d98a1e', 11)) }
        }
        // Sóng âm vàng khi đọc.
        const doc = khoang(ta, 2.3, 5.0, 0.2)
        if (doc > 0.02) for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const u = (ta * 1.5 + i / 3) % 1, r = 70 + 150 * u; s += mo(doc * (1 - u), net(`M${f(512 + q * r * 0.9)} ${f(350 - r * 0.45)}Q${f(512 + q * (r + 34))} 350 ${f(512 + q * r * 0.9)} ${f(350 + r * 0.45)}`, '#f0bd28', 16)) }
        sau(mo(h, s))
        let o = ''
        // Lan can.
        for (let X = 340; X <= 660; X += 40) o += hop(X, 426, X + 20, 478, 6, '#b9a888')
        o += hop(318, 414, 706, 434, 8, '#efe6d3', vienGiay(6)) + hop(300, 470, 724, 508, 10, '#efe6d3', vienGiay(8)) + mien('M340 506H420L380 556ZM604 506H684L644 556Z', '#b9a888')
        // Cuộn giấy.
        const u = this.dai(ta), cam = muot((ta - 1.2) / 0.25)
        if (cam > 0.01) {
          const Y0 = 402, Y1 = Y0 + 20 + 560 * u
          if (u > 0) { o += hop(444, Y0, 580, Y1, 3, '#fdf3d3', `stroke="#c9a96a" stroke-width="6"`); for (let Y = Y0 + 34, j = 0; Y < Y1 - 30; Y += 34, j++) o += net(`M466 ${f(Y)}q12-10 24 0t24 0t24 0${j % 3 === 2 ? '' : 't16 0'}`, '#a8895f', 6) }
          if (ta > 5.9) { const rx = tron(512, 1120, kep((ta - 6.0) / 1.5) ** 1.1); o += hop(444, 958, Math.max(580, rx), 1000, 3, '#fdf3d3', `stroke="#c9a96a" stroke-width="6"`); for (let X = 600; X < rx - 40; X += 64) o += net(`M${X} 979q10-9 20 0t20 0`, '#a8895f', 6); o += G(rx, 968, (ta - 6) * 520, 1, cham(0, 0, 34, '#e2b45c', vienGiay(7)) + net('M0 0A14 14 0 1 1-12 8M0 0H0', '#8a5630', 7)) }
          else o += hop(428, Y1 - 4, 596, Y1 + 30, 17, '#e2b45c', vienGiay(7)) + cham(428, Y1 + 13, 14, '#8a5630') + cham(596, Y1 + 13, 14, '#8a5630')
          o += hop(428, Y0 - 16, 596, Y0 + 14, 15, '#e2b45c', vienGiay(7)) + cham(428, Y0 - 1, 12, '#8a5630') + cham(596, Y0 - 1, 12, '#8a5630')
          for (const t of ['T', 'P']) { const [X, Y] = m.raSan(p, p.tay[t].c); o += cuon(X, Y, 20, 18, t === 'P' ? 1 : -1) }
        }
        DAN.forEach((_, i) => (o += theoNguoi(MM[i], the[`d${i}`], ao(DAN_AO[i]))))
        // Bồ câu và hoa giấy.
        if (ta > 5.2) for (const [i, Y] of [[0, 120], [1, 232], [2, 84]]) { const v = (ta - 5.2 - i * 0.22) / 2.1; if (v > 0 && v < 1) { const q = i === 1 ? -1 : 1, X = q > 0 ? -90 + 1200 * v : 1114 - 1200 * v, fl = S(ta * 15 + i * 2); o += G(X, Y + 20 * S(v * 8), 0, q, mien(`M-46 0Q-20-22 8-12Q20-32 40-22L56-18L40-10Q38 16 4 18Q-22 18-46 0ZM-40 0L-70-12L-66 12Z`, '#fffdf6', `stroke="#8e98a3" stroke-width="5" stroke-linejoin="round"`) + mien(`M-10-8Q-22 ${f(-52 * fl - 10)} ${-48} ${f(-60 * fl - 6)}Q${-4} ${f(-40 * fl - 6)} 18-6Z`, '#eef2f4', `stroke="#8e98a3" stroke-width="5" stroke-linejoin="round"`) + cham(30, -15, 4, M.muc) + mien('M54-18L68-14L54-10Z', '#ef8a22')) } }
        o += giayMau(ta, 5.2, 34)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 述: kể chuyện câu cá, bong bóng chiếu đúng như mực diễn ================= */
  const conCa = (nhay) => mien('M150 0C118-84-40-96-102-30L-168-74L-146 0L-168 74L-102 30C-40 96 118 84 150 0Z', '#ef8a22', `stroke="${GIAY}" stroke-width="8"`) + net('M36-56Q4 0 36 56M-40-26q22 24 0 50M-78-20q20 20 0 40', '#c4641a', 9) + mien('M-20-62Q10-108 56-64Z', '#c4641a') + cham(96, -18, 22, '#fffdf6') + cham(100, -18, 11, M.muc) + net(nhay ? 'M150 4Q120 34 96 22' : 'M148 8Q126 22 108 18', '#8c3d12', 8)
  CANH.述 = {
    lon: 2.85, dat: 966, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 224, them: ['mieng 0.2 cuoi 0.8 ha 1.2 cuoi 1.5 ha 2.2 cuoi 2.6 hato 3.6 cuoito 4.2 o 5.3 cuoi 5.6 cuoito 8.4'] }, a: { ai: 'muctinh', x: 600, lon: 0.64, them: ['aomau lam', 'mieng 0.2 cuoi 2.6 o 5.6 cuoito 8.4'] }, b: { ai: 'muctinh', x: 772, lon: 0.64, them: ['aomau tia', 'mieng 0.2 cuoi 3.0 o 5.7 cuoito 8.4'] } },
    dien: [],
    nga(ta) { return muot((ta - 4.35) / 0.3) * (1 - muot((ta - 5.25) / 0.3)) },
    keo(ta) { return khoang(ta, 0.8, 2.3, 0.2) },
    rong(ta) { return khoang(ta, 2.55, 3.95, 0.2) },
    sua(the, ta, vai) {
      const p = the.muc; p.nhinRot = 0
      p.gx = 0.8; p.gy = -0.2
      const k = this.keo(ta), giat = S((ta - 0.8) * 8)
      buong(p, 'P', [50, -66 - 14 * giat], k, { k: 0.5 }); buong(p, 'T', [24, -26 - 8 * giat], k, { k: 1.4 }); p.rot -= (9 + 6 * giat) * k; if (k > 0.5) { p.gy = -0.9 }
      const r = this.rong(ta); buong(p, 'P', [68, -92], r, { k: 0.25, dai: 64 }); buong(p, 'T', [-68, -92], r, { k: 0.25, dai: 64 }); p.q -= 0.06 * r
      const n = this.nga(ta); p.rot -= 24 * n; p.dy += 9 * n; p.dx += (30 * n) / vai.muc.m.s; buong(p, 'P', [54, -112 + 12 * S(ta * 19)], n); buong(p, 'T', [-52, -62 - 12 * S(ta * 19)], n); if (n > 0.3) { p.mat = 'tron'; p.chan = (i, c) => [c[0] + 12 + 6 * S(ta * 18 + i), c[1] - 6 * Math.abs(S(ta * 15 + i))] }
      if (ta > 5.7) { p.mat = 'vui'; const v = muot((ta - 5.7) / 0.3); buong(p, 'P', [38, -34], v); buong(p, 'T', [-38, -34], v); p.q -= 0.05 * v }
      for (const [ten, i] of [['a', 0], ['b', 1]]) {
        const q = the[ten]; q.nhinRot = 0; q.gx = -0.7; q.gy = -0.9
        q.rot += -6 * xung(ta, 4.4 + i * 0.1, 5.3); q.dy -= 20 * xung(ta, 2.9 + i * 0.12, 3.4 + i * 0.12)
        if (ta > 5.7 + i * 0.1) { const v = muot((ta - 5.7 - i * 0.1) / 0.3), c = S(ta * 13 + i); buong(q, 'P', [26 + 20 * c, -40], v, { k: 1.2 }); buong(q, 'T', [-26 - 20 * c, -40], v, { k: 1.2 }) }
        if (ta > 6.9) { q.gx = i ? 0.9 : 1; q.gy = 0.5 }
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, MB = [x.vai.a.m, x.vai.b.m]
      return (ta, the, { hien }) => {
        const h = kep(hien)
        sau(mo(h, nen('#47507a') + gach(966, '#8a6a58', '#6b4f42') + [[70, 620], [950, 640], [520, 600], [880, 700], [360, 660]].map(([X, Y], i) => lapLanh(X, Y, 11 + 4 * S(ta * 3 + i * 2), '#ffe58a')).join('')))
        let o = ''
        const k = nay((ta - 0.45) / 0.4)
        if (k > 0.01) {
          let t = mien('M-300 240L-348 322L-228 258Z', '#fffdf6') + hop(-452, -262, 452, 262, 120, '#cdeafa', `stroke="#fffdf6" stroke-width="18"`)
          const n = this.nga(ta), giat = S((ta - 0.8) * 8) * this.keo(ta), ca = muot((ta - 2.6) / 0.4), quay = khoang(ta, 4.2, 5.25, 0.15)
          // Thuyền, người câu.
          const bx = -190 + 8 * S(ta * 2.4) + 16 * quay * S(ta * 17), by = 122 + 6 * S(ta * 3)
          t += cham(300, -160, 46, '#ffe58a')
          const nguoi = mien('M0-112C22-112 44-86 34-72C30-66 26-64 28-52C36-36 40-8 30 6H-30C-40-8-36-36-28-52C-26-64-30-66-34-72C-44-86-22-112 0-112Z', 'var(--muc)') + (n > 0.3 ? net('M-18-52l10 8-10 8M18-52l-10 8 10 8', '#fffdf6', 4.4) : cham(-11, -46, 6, '#fffdf6') + cham(13, -46, 6, '#fffdf6'))
          const cg = -12 * giat - 38 * n
          t += G(bx - 30, by - 8, cg, 1.05, nguoi)
          const dau = [bx + 116 - 24 * giat - 30 * n, by - 142 - 26 * Math.abs(giat) - 36 * n], tayc = [bx + 16 - 10 * giat, by - 46 - 10 * n]
          const cuoiDay = ca > 0 ? [tron(bx + 190, 14, ca) + 150, tron(by + 60, -40, ca)] : [bx + 190, by + 70]
          t += thon([bx - 10, by - 34], [bx + 6, by - 20], tayc, 14, 7) + net(`M${f(tayc[0] - 14)} ${f(tayc[1] + 16)}Q${f(bx + 80)} ${f(by - 110)} ${f(dau[0] + 40 * Math.abs(giat) + 40 * quay)} ${f(dau[1] + 20 * Math.abs(giat) + 40 * quay)}`, '#8a5630', 11)
          t += net(`M${f(dau[0] + 40 * Math.abs(giat) + 40 * quay)} ${f(dau[1] + 20 * Math.abs(giat) + 40 * quay)}L${f(cuoiDay[0])} ${f(cuoiDay[1])}`, '#56616b', 5)
          t += mien(`M${f(bx - 126)} ${f(by - 14)}H${f(bx + 116)}L${f(bx + 74)} ${f(by + 50)}H${f(bx - 92)}Z`, '#a86f3c', `stroke="#6b4424" stroke-width="7" stroke-linejoin="round"`) + net(`M${f(bx - 106)} ${f(by + 12)}H${f(bx + 92)}`, '#c98d50', 9)
          // Cá to bằng thuyền.
          if (ca > 0) t += G(tron(bx + 260, 180, ca) + 20 * quay * S(ta * 13), tron(by + 110, -20, ca) - 40 * quay * Math.abs(S(ta * 9)), -16 * ca + 26 * S(ta * 14) * quay, -tron(0.3, 1.35, ca), conCa(quay > 0.5), tron(0.3, 1.35, ca))
          // Nước.
          let d = 'M-448 150'; for (let X = -448; X < 440; X += 112) d += `q28 ${f(-22 - 26 * quay)} 56 0t56 0`
          t += mien(`${d}Q452 200 380 236Q300 262 0 262H-330Q-452 250-448 150Z`, '#4a90c4') + net('M-330 206q20-12 40 0t40 0M120 222q20-12 40 0t40 0', '#a9d6ec', 8)
          if (quay > 0.1) for (let i = 0; i < 5; i++) { const u = (ta * 2.4 + i / 5) % 1, X = 60 + i * 62; t += mo(quay * (1 - u), cham(f(X + (i - 2) * 20 * u), f(150 - 130 * S(u * PI * 0.8)), f(13 * (1 - u * 0.5)), '#a9d6ec', 'stroke="#4a90c4" stroke-width="4"')) }
          o += G(512, 310, 0, k, t)
        }
        MB.forEach((mm, i) => (o += ''))
        // Cá thật bé tí trong xô.
        const xo = nay((ta - 0.3) / 0.35), nho = muot((ta - 6.6) / 0.4)
        if (xo > 0.01) {
          let t = E(0, -64, 46, 12, '#4a90c4')
          t += G(0, -74 - 12 * nho - 3 * S(ta * 4), -90 + 8 * S(ta * 6), 0.19 + 0.03 * nho, conCa(false))
          t += mien('M-48-64Q0-50 48-64L38 0H-38Z', '#8e98a3', vienGiay(7)) + net('M-44-42Q0-30 44-42', '#5d6873', 8)
          o += G(936, 964, 0, xo, t)
        }
        if (nho > 0) o += `<circle cx="936" cy="882" r="${f(74 + 4 * S(ta * 8))}" fill="none" stroke="#ffe58a" stroke-width="${f(10 * nho)}"/>`
        if (ta > 5.8) for (const [X, Y, d] of [[540, 690, 0], [690, 660, 0.3], [846, 700, 0.6]]) o += lapLanh(X, Y, 26 * muot((ta - 5.8) / 0.3) * (0.6 + 0.4 * S((ta + d) * 8)), '#ffe58a')
        ve(mo(h, o))
      }
    },
  }
}
