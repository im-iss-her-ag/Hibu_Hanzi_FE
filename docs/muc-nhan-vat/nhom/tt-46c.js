/* CHỮ TRỪU TƯỢNG · 46. Quan hệ, đối xử, an nguy   (giao-viec-21.md)
   Mẻ 3: 安 宁 舒 享 幸 福 伤 害 毒. Hàm nhỏ ở đầu chép từ tt-46b.js. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung } = DO_CANH.tien, { toe, so, buoc, vetGio } = DO_CANH.dt, { dauTich, muiTen, bui } = DO_CANH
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

  /* Bọc một vai vào nhóm riêng để bóp, lật cả con mà không đụng tư thế. Trả về hàm (kx, ky, X, Y): co quanh điểm (X, Y). */
  const boc = (m) => { const w = document.createElementNS(NS, 'g'); m.g.before(w); w.append(m.g); return (kx, ky, X, Y) => (Math.abs(kx - 1) < 0.002 && Math.abs(ky - 1) < 0.002 ? w.removeAttribute('transform') : w.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${r2(kx)} ${r2(ky)}) translate(${f(-X)} ${f(-Y)})`)) }
  /** Xúc tu mọc từ vai tới đích P, võng theo (vx, vy). */
  const vuon = (A, P, vx = 0, vy = 30, k = 1, w = [14, 11]) => tua([A, [tron(A[0], P[0], 0.35) + vx, tron(A[1], P[1], 0.35) + vy], [tron(A[0], P[0], 0.72) + vx * 0.8, tron(A[1], P[1], 0.72) + vy * 0.7], P], k, w, 0.25)

  /* ================= 安: ngoài bão sét, trong nhà đèn vàng, mực con ngủ ================= */
  const tiaSet = (x, y, k) => (k < 0.05 ? '' : G(x, y, 0, 1, mien('M10 0L-60 150H-4L-44 300L78 112H18L66 0Z', '#ffe76a', 'stroke="#fffdf6" stroke-width="10" stroke-linejoin="round"')))
  const sao4 = (X, Y, r, mau = '#fffdf6') => (r < 3 ? '' : mien(`M${f(X)} ${f(Y - r)}Q${f(X)} ${f(Y)} ${f(X + r)} ${f(Y)}Q${f(X)} ${f(Y)} ${f(X)} ${f(Y + r)}Q${f(X)} ${f(Y)} ${f(X - r)} ${f(Y)}Q${f(X)} ${f(Y)} ${f(X)} ${f(Y - r)}Z`, mau))
  const SET46 = [0.8, 2.6, 4.6]
  CANH.安 = {
    lon: 4.2, dat: 890, D: 8,
    vai: { muc: { ai: 'muctinh', x: 612, lon: 0.96, them: ['aomau cam', 'mieng 0 cuoi 5.6 cuoito 6.4 cuoi 8'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, tro = len(ta, 5.55, 0.55)
      p.mat = 'ngu'; p.q += 0.028 * S(ta * 2.4); p.rot += 7 - 13 * tro; p.dy -= 5 * xung(ta, 5.55, 6.1)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), set = SET46.reduce((a, t) => Math.max(a, khoang(ta, t, t + 0.4, 0.04)), 0), tanh = muot((ta - 6.4) / 0.6)
        const giat = SET46.reduce((a, t) => a + khoang(ta, t, t + 0.9, 0.25), 0)
        // Trời đêm: chớp chỉ làm sáng bên ngoài.
        let s = nen(set > 0.5 && (ta * 14) % 2 < 1.4 ? '#8d9bd0' : '#2f3a63') + gach(930, '#27304f', '#1b2240')
        if (tanh > 0.01) {
          s += mo(tanh, cham(150, 150, 62, '#f7e2a4') + cham(178, 132, 52, '#2f3a63') + [[300, 90, 26], [90, 340, 20], [250, 270, 16], [950, 100, 22], [860, 200, 15], [420, 80, 18]].map(([X, Y, r], i) => sao4(X, Y, r * (1 + 0.25 * S(ta * 5 + i * 2)))).join(''))
        }
        s += tiaSet(190, 30, set)
        // Cây ngoài trời: gió quật, mỗi tiếng sét vẹo hẳn.
        const nghieng = (1 - tanh) * (5 + 3 * S(ta * 5) + 13 * Math.min(1, giat))
        s += `<g transform="rotate(${f(nghieng)} 140 930)">` + mien('M118 930Q136 720 130 520H160Q154 720 176 930Z', '#4a3524') + cham(96, 500, 68, '#2f6650') + cham(188, 490, 72, '#2f6650') + cham(142, 430, 86, '#3d7d5f') + cham(130, 520, 58, '#3d7d5f') + '</g>'
        // Mưa xiên.
        if (tanh < 0.99) {
          let mua = ''
          for (let i = 0; i < 46; i++) { const u = (ta * 1.5 + i * 0.137) % 1, X = ((i * 97) % 1100) - 40 + 110 * u, Y = -60 + 1040 * u; mua += `M${f(X)} ${f(Y)}l12 44` }
          s += mo(1 - tanh, net(mua, '#a9c4ee', 7))
        }
        // Ngôi nhà bổ đôi: vỏ đỏ, trong vàng.
        s += hop(312, 400, 1000, 940, 10, '#c93a2e', VN) + mien('M280 424L646 128Q656 120 666 128L1000 400V448L656 172L300 458Z', '#8c2a22', `stroke="#fffdf6" stroke-width="10" stroke-linejoin="round"`) + mien('M340 424L656 168L972 424Z', '#c93a2e') + cham(656, 318, 48, '#ffdf8e', 'stroke="#8c2a22" stroke-width="12"') + net('M656 272v92M610 318h92', '#8c2a22', 8)
        s += hop(340, 424, 972, 912, 8, '#ffdf8e') + hop(340, 884, 972, 912, 0, '#c99257')
        // Cửa sổ trong nhà: bão ở ngoài, rung nhẹ.
        const rr = 5 * S(ta * 40) * khoang(ta, 5.55, 6.1, 0.1) + 3 * S(ta * 30) * set
        s += G(424 + rr, 540, 0, 1, hop(-52, -66, 52, 66, 8, tanh > 0.5 ? '#2f3a63' : '#4a5a8a', 'stroke="#8d5a2e" stroke-width="14"') + (tanh > 0.5 ? sao4(-14, -20, 16) + sao4(22, 22, 11) : net('M-28-44l8 26M10-20l8 26M-18 14l8 26M24 16l6 20', '#a9c4ee', 6)) + net('M0-66v132M-52 0h104', '#8d5a2e', 8))
        // Đèn tường: đứng yên.
        s += cham(898, 560, 66, '#fff3bd') + net('M966 600H930Q898 598 898 574', '#8d5a2e', 12) + mien('M868 528H928L946 586H850Z', '#f2b632', VN)
        // Đầu giường, gối, chân giường.
        s += hop(440, 612, 494, 912, 20, '#8d5a2e', VN) + E(540, 712, 92, 70, '#fffdf6', 'stroke="#c4bba6" stroke-width="7" transform="rotate(-16 540 712)"') + hop(856, 716, 898, 912, 16, '#8d5a2e', VN)
        sau(mo(h, s))
        // Chăn: phập phồng theo nhịp thở.
        const tho = 6 * S(ta * 2.4)
        let o = hop(468, 848, 866, 900, 14, '#fffdf6', VN) + mien(`M478 ${f(792 - tho * 0.4)}Q560 ${f(774 - tho)} 640 ${f(786 - tho)}Q760 ${f(772 - tho)} 866 ${f(800 - tho * 0.4)}V884Q672 898 478 884Z`, '#d4607f', VN) + net(`M486 ${f(822 - tho * 0.5)}Q672 ${f(806 - tho)} 858 ${f(826 - tho * 0.5)}`, '#fffdf6', 14)
        o += cham(560, 862, 9, '#fbe3a0') + cham(672, 856, 9, '#fbe3a0') + cham(784, 864, 9, '#fbe3a0')
        for (let i = 0; i < 2; i++) { const u = (ta * 0.45 + i / 2) % 1; o += mo(Math.min(1, (1 - u) * 2.5, u * 4), so(740 + 60 * u + 8 * S(u * 6), 660 - 120 * u, 'z', 40 + 34 * u, '#8d5a2e')) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 宁: hiên chiều, trà, mèo ngủ, chuông gió khẽ đưa ================= */
  const veChen = () => mien('M-34-26H34Q32 30 0 30Q-32 30-34-26Z', '#fffdf6', 'stroke="#3f7fb4" stroke-width="7" stroke-linejoin="round"') + E(0, -25, 31, 7, '#9a6b32') + net('M-24 0Q0 12 24 0', '#3f7fb4', 6)
  CANH.宁 = {
    lon: 3.6, dat: 876, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 316, them: ['aomau luc', 'mieng 0 cuoi 4.6 ngang 5.4 cuoi 8.4'] } },
    dien: [],
    /** Chén trà: [x, y]. */
    chen(ta) { return moc(ta, [[4.1, 572, 760], [4.6, 420, 752], [5.2, 420, 752], [5.7, 572, 760]]) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.q += 0.06 + 0.012 * S(ta * 1.5); p.rot += 2 * S(ta * 0.8)
      p.chan = (i, [x, y]) => [x * 1.45, y]
      p.gx = ta < 2.0 ? 0.4 : ta < 3.0 ? 0.8 : ta < 4.3 ? 0.9 : 0; p.gy = ta > 2.0 && ta < 3.0 ? -0.2 : ta >= 3.0 && ta < 4.3 ? -0.3 + 0.5 * kep((ta - 3) / 1.3) : 0
      if (ta > 4.55 && ta < 5.3) p.mat = 'ngu'
      if (ta > 5.6) p.mat = 'ngu'
      if (ta > 4.0 && ta < 5.75) { const [cx, cy] = this.chen(ta); toi(m, p, 'P', cx + 8, cy + 30, khoang(ta, 4.0, 5.75, 0.2), { k: 0.7 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#f8cd85')
        // Mặt trời chiều, đồi xa.
        s += cham(700, 610, 150, '#f08f4c') + mien('M-20 720Q200 560 440 690Q600 600 800 660Q920 600 1044 640V860H-20Z', '#d99155')
        // Hiên: sàn gỗ, cột, xà.
        s += gach(836, '#a8693c', '#7a4a2a') + net('M-20 900H1044M-20 972H1044', '#8d5630', 7)
        s += hop(34, -20, 80, 900, 8, '#8d5a2e', VN) + hop(944, -20, 990, 900, 8, '#8d5a2e', VN) + hop(-20, -20, 1044, 100, 0, '#7a4a2a') + net('M-20 100H1044', '#5c361e', 12)
        // Đệm ngồi, bàn trà, gối mèo.
        s += E(316, 884, 180, 36, '#c93a2e', VN) + hop(496, 794, 660, 822, 10, '#8d5a2e', VN) + hop(510, 822, 530, 884, 6, '#7d4f28') + hop(626, 822, 646, 884, 6, '#7d4f28') + E(800, 884, 172, 36, '#5a8fb8', VN)
        // Chuông gió.
        const lac = 11 * S((ta - 0.8) * 3.4) * khoang(ta, 0.8, 2.6, 0.5) + 9 * S((ta - 5.8) * 3.4) * khoang(ta, 5.8, 7.8, 0.5)
        s += G(590, 100, lac, 1, net('M0 0V96', '#5c361e', 6) + mien('M-50 164Q-48 92 0 90Q48 92 50 164Q0 180-50 164Z', '#7cc0e4', VN) + E(-18, 122, 8, 16, '#fffdf6', 'transform="rotate(24 -18 122)"') + net('M0 172V226', '#5c361e', 5) + G(0, 226, lac * 1.3, 1, hop(-22, 0, 22, 100, 6, '#fffdf6', 'stroke="#c93a2e" stroke-width="6"') + cham(0, 34, 10, '#c93a2e')))
        // Mèo cuộn tròn.
        const tho = 1 + 0.035 * S(ta * 1.7), C1 = '#f0a04a', C2 = '#c9762a', V = 'stroke="#fffdf6" stroke-width="8"'
        s += G(806, 876, 0, 1, E(0, -66, 138, 76 * tho, C1, V) + net('M-10-134q-12 26 2 46M40-128q-6 24 10 42M84-108q-4 18 14 32', C2, 14), tho)
        s += mien('M668 790L660 728L708 764ZM746 764L792 730L786 794Z', C1, 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"') + cham(726, 820, 66, C1, V) + net('M692 814q14 14 28 0M736 814q14 14 28 0', '#5c361e', 8) + mien('M720 836h14l-7 9Z', '#c93a2e') + net('M727 845q-8 12-18 4M727 845q8 12 18 4', '#5c361e', 5)
        s += net('M930 846Q950 898 870 900Q800 902 758 886', '#fffdf6', 44) + net('M930 846Q950 898 870 900Q800 902 758 886', C2, 30)
        sau(mo(h, s))
        let o = ''
        const [cx, cy] = this.chen(ta)
        // Khói trà: lên thẳng, rất chậm.
        const khoi = muot((ta - 2.0) / 1.2) * (1 - khoang(ta, 4.2, 5.8, 0.3))
        if (khoi > 0.02) for (const [dx, pha] of [[-10, 0], [14, 1.6]]) o += mo(0.95, net(`M${f(cx + dx)} ${f(cy - 44)}q${f(9 * S(ta * 1.2 + pha))} ${f(-46 * khoi)} 0 ${f(-92 * khoi)}t0 ${f(-92 * khoi)}`, '#fffdf6', 10))
        o += G(cx, cy, -18 * khoang(ta, 4.6, 5.2, 0.2), 1, veChen())
        if (ta > 4.05 && ta < 5.7) { const [ax, ay] = m.raSan(p, p.tay.P.c); o += cuon(ax, ay, 16, 17, 1) }
        // Lá rơi thật chậm, đậu lên lưng mèo.
        if (ta > 2.7) { const u = kep((ta - 2.8) / 1.7), X = tron(900, 838, u) + 56 * S(u * PI * 3) * (1 - u), Y = tron(130, 732, u); o += G(X, Y, 50 * S(u * PI * 4) * (1 - u) + 12, 1, mien('M-42 0Q0-34 42 0Q0 34-42 0Z', '#c8561f', 'stroke="#fffdf6" stroke-width="6"') + net('M-36 0H50', '#8d3a14', 6)) }
        // Một nốt nhạc mỗi lần chuông đưa.
        for (const t of [1.0, 6.0]) { const u = (ta - t) / 1.8; if (u > 0 && u < 1) o += mo(Math.min(1, u * 5, (1 - u) * 3), G(676 + 40 * u, 290 - 90 * u, 8 * S(u * 6), 1.4, E(-12, 26, 20, 15, '#8d3a14', 'transform="rotate(-20 -12 26)"') + net('M5 24V-40Q24-34 32-14', '#8d3a14', 10))) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 舒: ghế mát xa, mực mềm dần như kẹo dẻo ================= */
  CANH.舒 = {
    lon: 3.5, dat: 906, D: 8,
    vai: { muc: { ai: 'muctinh', x: 172, them: ['aomau tia', 'mieng 0 rang 1.5 o 2.0 ngang 2.8 cuoi 3.6 cuoito 4.8 hato 8', 'maHong 3.0 8.4'] } },
    dien: [],
    /** Mức mềm: 0 cứng đơ, 1…3 từng nấc. */
    mem(ta) { return muot((ta - 2.0) / 0.5) + muot((ta - 2.8) / 0.5) + muot((ta - 3.6) / 0.6) },
    cho(ta) { const u = kep((ta - 1.3) / 0.45); return [tron(172, 540, muot(u)), tron(906, 790, muot(u)) - 150 * S(u * PI)] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, k = this.mem(ta), tan = muot((ta - 4.7) / 0.6)
      const rungGhe = ta > 1.75 ? 1 : 0
      ;[m.x, m.y] = this.cho(ta); m.x += 4 * S(ta * 55) * rungGhe
      p.dat = 1 - muot((ta - 1.3) / 0.15)
      p.gx = ta < 1.2 ? 0.9 : 0
      if (ta < 1.75) {
        p.q -= 0.09; p.mat = 'tron'; p.rot += 2.5 * S(ta * 34) * (ta < 1.2 ? 1 : 0)
        for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 40, -62], 1, { k: 0.15 })
      } else {
        p.mat = ta < 2.0 ? 'tron' : ta < 2.9 ? 'chat' : 'vui'
        for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * (44 + 6 * k), tron(-44, -2, k / 3) + 2 * S(ta * 40)], 1, { k: 0.5 + 0.2 * k, dai: 44 + 8 * k })
        p.rot += 4 * S(ta * 2.2) * (k / 3); p.q += 0.015 * S(ta * 55)
      }
      // Chân mềm ra, chảy dài khỏi mép ghế như kẹo dẻo.
      const chay = muot((ta - 2.5) / 2.6)
      if (chay > 0.01) p.chan = (j, [a, b]) => [a * (1 + 0.55 * chay) + 2.4 * S(ta * 2.2 + j * 1.3) * chay, b + 40 * chay]
      if (ta > 1.7 && ta < 2.0) p.q += 0.12 * xung(ta, 1.7, 2.0)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, bop = boc(m)
      return (ta, the, { hien }) => {
        const h = kep(hien), k = this.mem(ta), tan = muot((ta - 4.7) / 0.6), rg = ta > 1.75 ? 4 * S(ta * 55) : 0
        bop(1 + 0.05 * k + 0.04 * tan, 1 - 0.045 * k - 0.04 * tan, m.x, m.y)
        let s = nen('#ddd0f3') + gach(906, '#b9a6da', '#9883c0')
        // Ghế mát xa to có mắt.
        const V = 'stroke="#fffdf6" stroke-width="10"'
        let g = hop(316, 110, 764, 800, 120, '#8c3f5c', V) + hop(362, 330, 718, 750, 80, '#b95c7c') + net('M400 470Q540 494 680 470M400 610Q540 634 680 610', '#a34c6b', 14)
        g += [470, 610].map((X) => cham(X, 212, 44, '#fffdf6', 'stroke="#5c2339" stroke-width="10"') + (ta > 2.9 ? net(`M${X - 22} 220q22-26 44 0`, '#1d1a16', 11) : cham(f(X + (ta < 1.3 ? -18 : 0)), f(212 + (ta < 1.3 ? 8 : 16)), 18, '#1d1a16'))).join('') + net('M504 282Q540 310 576 282', '#fffdf6', 11)
        g += hop(312, 778, 768, 862, 34, '#7d3450', V) + hop(352, 852, 728, 914, 14, '#3b4046') + hop(236, 628, 344, 880, 48, '#a34c6b', V) + hop(736, 628, 844, 880, 48, '#a34c6b', V)
        g += cham(790, 690, 18, '#f2b632') + cham(790, 746, 18, ta > 1.75 && (ta * 6) % 1 < 0.5 ? '#7ee08a' : '#3d8a48')
        s += `<g transform="translate(${f(rg)} 0)">${g}</g>`
        sau(mo(h, s))
        let o = ''
        // Vạch căng khi còn cứng.
        const cang = 1 - muot((ta - 1.2) / 0.25)
        if (cang > 0.02) { const Y = m.y - 250; o += mo(cang, net(`M${f(m.x - 116)} ${f(Y - 40)}l-18-24 30-4-16-28M${f(m.x + 116)} ${f(Y - 40)}l18-24-30-4 16-28M${f(m.x - 130)} ${f(Y + 50)}h-30M${f(m.x + 130)} ${f(Y + 50)}h30`, M.son, 11)) }
        // Sóng rung hai bên ghế.
        if (ta > 1.75) for (const sg of [-1, 1]) for (let i = 0; i < 2; i++) { const X = 540 + sg * (330 + i * 36), Y = 400 + 8 * S(ta * 30 + i); o += mo(0.5 + 0.5 * Math.abs(S(ta * 8 + i)), net(`M${f(X)} ${f(Y - 70)}q${sg * 26} 35 0 70t0 70`, '#7a5cb0', 12)) }
        if (ta > 4.9) for (let i = 0; i < 3; i++) { const u = (ta * 0.6 + i / 3) % 1; o += mo(Math.min(1, u * 5, (1 - u) * 3), sao4(f(i % 2 ? 870 - 30 * u : 210 + 30 * u), f(520 - 260 * u - i * 20), 30, '#f2b632')) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 享: ngâm bồn hoa, dưa đắp mắt, nước quả, ngân nga ================= */
  const veDua = () => cham(0, 0, 40, '#4f9450', 'stroke="#fffdf6" stroke-width="6"') + cham(0, 0, 31, '#c5e59a') + [0, 60, 120, 180, 240, 300].map((a) => G(C((a * PI) / 180) * 15, S((a * PI) / 180) * 15, a, 1, E(0, 0, 8, 4, '#f4f8d8'))).join('')
  const lyNuoc = () => mien('M-34-44H34L24 46H-24Z', '#fffdf6', 'stroke="#fffdf6" stroke-width="8"') + mien('M-29-22H29L22 40H-22Z', '#f58a3c') + net('M-34-44H34L24 46H-24Z', '#3f7fb4', 6) + net('M14-30L34-96', '#8d5a2e', 6) + mien('M2-92Q30-136 70-94Q52-98 36-92Q20-98 2-92Z', '#d4607f', 'stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"')
  const vitVang = () => E(0, 0, 62, 40, '#f8c83c', 'stroke="#fffdf6" stroke-width="7"') + cham(-30, -42, 34, '#f8c83c', 'stroke="#fffdf6" stroke-width="7"') + mien('M-60-46L-92-36L-60-28Z', '#ee8434') + cham(-38, -50, 7, '#1d1a16') + net('M-4-6Q24 14 44-8', '#d9a11c', 8)
  CANH.享 = {
    lon: 3.8, dat: 764, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng 0 cuoi 1.6 o 2.6 ha 3.2 cuoito 3.8 ha 4.4 cuoito 5.3 cuoi 5.75 o 6.2 hato 6.9 cuoi 8', 'maHong 2.0 8.4'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc
      p.mat = 'vui'; p.rot += ta > 2.6 && ta < 5.2 ? 7 * S((ta - 2.6) * PI * 2 / 1.2) : 1.5 * S(ta * 2)
      p.q += 0.015 * S(ta * 3)
      if (ta > 5.3 && ta < 6.4) p.mat = null
      anTay(p, 'T'); anTay(p, 'P')
    },
    /** Lát dưa bên trái và bên phải: [x, y, cỡ]. */
    dua(ta) {
      const L = ta < 5.3 ? moc(ta, [[0.3, 250, 470, 1], [0.8, 469, 582, 1]]) : ta < 6.35 ? moc(ta, [[5.3, 469, 582, 1], [5.6, 372, 530, 1], [5.95, 508, 622, 0.9], [6.35, 512, 624, 0]]) : moc(ta, [[6.4, 250, 560, 1], [6.95, 469, 582, 1]])
      return [L, moc(ta, [[0.7, 780, 470, 1], [1.2, 555, 582, 1]])]
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#c6eae6')
        let gachMen = ''
        for (let i = 1; i < 8; i++) gachMen += `M${i * 128} -20V880M-20 ${i * 128}H1044`
        s += net(gachMen, '#a9d9d4', 7) + gach(880, '#7fbab3', '#5f9c95')
        // Rèm và giá khăn.
        s += net('M660 190H900', '#8d5a2e', 14) + mien('M690 190H870V360Q826 344 780 360Q734 376 690 360Z', '#f7a8bd', VN) + net('M690 320H870', '#fffdf6', 14)
        sau(mo(h, s))
        let o = ''
        // Chân gõ nhịp trên thành bồn.
        const go = khoang(ta, 2.5, 5.2, 0.3)
        for (let i = 0; i < 2; i++) { const nh = Math.max(0, S((ta - 2.6) * PI * 2 / 0.6 + i * PI)) * go, X = 214 + i * 76; o += tua([[X + 34, 706], [X + 6, 650], [X - 10, 600 - 56 * nh - 20 * go], [X - 30 - 10 * nh, 574 - 70 * nh - 20 * go]], 0.3 + 0.7 * muot((ta - 2.3) / 0.4), [20, 13], 0.3) }
        // Bồn tắm chân cong.
        for (const [X, sg] of [[232, -1], [800, 1]]) o += mien(`M${X - 34} 830Q${X - 50} 880 ${X + sg * 30 - 16} 912H${X + sg * 30 + 26}Q${X + 24} 880 ${X + 34} 830Z`, '#e6b23a', VN)
        o += mien('M126 676H898Q900 854 748 866H276Q124 854 126 676Z', '#fffdf6', 'stroke="#8fbab5" stroke-width="9"') + net('M168 742Q190 828 290 838', '#dff0ee', 22) + hop(100, 652, 924, 696, 22, '#fffdf6', 'stroke="#8fbab5" stroke-width="9"')
        // Bọt và cánh hoa hồng.
        for (const [X, Y, r] of [[152, 646, 34], [196, 632, 26], [344, 650, 32], [388, 664, 24], [640, 660, 26], [676, 644, 34], [722, 660, 26], [868, 648, 36]]) o += cham(X, f(Y + 3 * S(ta * 3 + X)), r, '#fffdf6', 'stroke="#b9dcd8" stroke-width="5"')
        for (const [X, Y, g] of [[360, 682, -20], [458, 678, 25], [586, 684, -35], [748, 678, 15], [240, 682, 40], [840, 682, -15], [520, 750, 30], [700, 790, -25], [330, 780, 10]]) o += G(X, Y + 2 * S(ta * 3 + X), g + 6 * S(ta * 2 + Y), 1, mien('M-24 6Q-14-18 12-14Q28-8 22 6Q4 20-24 6Z', '#d9486a', 'stroke="#fffdf6" stroke-width="4" stroke-linejoin="round"'))
        o += G(826 + 8 * S(ta * 1.3), 618 + 6 * S(ta * 2.6), 6 * S(ta * 2.6), 0.95, vitVang())
        // Hai tua: đắp dưa, cầm ly.
        const [L, R] = this.dua(ta), A = goVai(m, p, 'T'), B = goVai(m, p, 'P')
        const trai = Math.max(khoang(ta, 0.25, 0.95, 0.15), khoang(ta, 5.15, 6.05, 0.15), khoang(ta, 6.35, 7.1, 0.15))
        if (trai > 0.04) o += vuon(A, [L[0] - 40 * Math.max(0.4, L[2]), L[1] + 14], -86, 26, trai)
        const phai = khoang(ta, 0.65, 1.35, 0.15)
        if (phai > 0.04) o += vuon(B, [R[0] + 40, R[1] + 14], 86, 26, phai)
        // Ly nước quả: đưa tới hút, rồi để bên cạnh.
        const ly = muot((ta - 1.45) / 0.35), ra = muot((ta - 2.4) / 0.4)
        if (ta > 1.4) {
          const X = tron(tron(840, 664, ly), 712, ra), Y = tron(628, 618, ra)
          if (ta < 2.5) o += net(`M${f(X - 14)} ${f(Y - 26)}Q600 648 ${f(tron(X - 20, 532, ly))} ${f(tron(Y - 26, 624, ly))}`, '#d4607f', 8)
          o += vuon(B, [X + 6, Y + 36], 46, 30, ly) + G(X, Y, 8 * S(ta * 3) * ra, nay((ta - 1.4) / 0.3), lyNuoc()) + cuon(X + 4, Y + 24, 17, 18, 1)
        }
        // Dưa chuột đắp mắt.
        if (ta > 0.3) o += G(L[0], L[1], 0, L[2], veDua())
        if (ta > 0.7) o += G(R[0], R[1], 0, R[2], veDua())
        if (ta > 0.3 && ta < 0.95) o += cuon(L[0] - 36, L[1] + 14, 15, 17, -1)
        if (ta > 0.7 && ta < 1.3) o += cuon(R[0] + 36, R[1] + 14, 15, 17, 1)
        o += toe(440, 640, (ta - 5.95) / 0.4, { n: 7, r: 40, d: 46, w: 12, mau: '#6c9f56', g0: 130, g1: 230 })
        // Nốt nhạc.
        if (ta > 2.6) for (let i = 0; i < 4; i++) { const u = (ta - 2.6 - i * 0.55) / 1.6; if (u > 0 && u < 1) { const sg = i % 2 ? 1 : -1; o += mo(Math.min(1, u * 5, (1 - u) * 3), G(512 + sg * (170 + 90 * u) + 18 * S(u * 9), 480 - 250 * u, 10 * S(u * 7), 1.3, E(-12, 26, 20, 15, sg > 0 ? '#3f7fb4' : '#d9486a', 'transform="rotate(-20 -12 26)"') + net('M5 24V-40Q24-34 32-14', sg > 0 ? '#3f7fb4' : '#d9486a', 10))) } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 幸: cúi nhặt xu, chậu hoa rơi sượt trên đầu ================= */
  const veChau = () => mien('M-44-24H44L32 52H-32Z', '#c8663a', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + hop(-52, -40, 52, -18, 6, '#a94f2a', 'stroke="#fffdf6" stroke-width="6"') + net('M-18-40Q-30-66-42-70M0-40V-82M18-40Q28-64 44-66', '#4f9450', 9) + [[-44, -74, '#d23c2c'], [0, -88, '#f2b632'], [46, -70, '#d23c2c']].map(([X, Y, mau]) => cham(X, Y, 19, mau, 'stroke="#fffdf6" stroke-width="5"') + cham(X, Y, 7, '#fffdf6')).join('')
  const veXuDat = (r = 40) => cham(0, 0, r, '#f2b632', `stroke="#a8741c" stroke-width="8"`) + hop(-r * 0.26, -r * 0.26, r * 0.26, r * 0.26, 4, '#a8741c')
  const co4 = () => net('M0 6Q6 40 22 58', '#3d7d3a', 10) + [45, 135, 225, 315].map((a) => G(0, 0, a, 1, mien('M0 0C-34-14-40-58-14-58Q-3-58 0-46Q3-58 14-58C40-58 34-14 0 0Z', '#52a84a', 'stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"'))).join('') + cham(0, 0, 8, '#bfe58f')
  CANH.幸 = {
    lon: 3.7, dat: 884, D: 8,
    vai: { muc: { ai: 'muctinh', x: 226, them: ['aomau cam', 'mieng 0 cuoi 1.15 o 1.5 cuoi 2.45 rang 2.9 o 3.9 cuoi 5.2 hato 6.3 cuoito 8', 'mohoi 5.3 8.4'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      buoc(vai, the, 'muc', ta, [[0.35, 226, 884], [1.2, 462, 884]], { nhin: 0 })
      p.gx = ta < 1.15 ? 0.5 : ta < 2.45 ? 0.9 : ta < 3.7 ? -0.9 : ta < 5.2 ? 0.6 : 0; p.gy = ta > 1.15 && ta < 2.45 ? 0.7 : ta > 3.7 && ta < 5.2 ? 0.7 : 0
      const cui = len(ta, 1.45, 0.3) * (1 - len(ta, 2.65, 0.3))
      p.q += 0.3 * cui; p.rot += 22 * cui
      if (ta > 2.4 && ta < 2.9) { p.mat = 'chat'; p.dy -= 14 * xung(ta, 2.4, 2.75) }
      else if (ta >= 2.9 && ta < 3.8) { p.mat = 'tron'; p.rot -= 5 * len(ta, 2.9, 0.3) }
      else if (ta >= 4.0 && ta < 5.2) p.mat = 'sao'
      else if (ta >= 5.2) { p.mat = 'vui'; p.q += 0.06 * xung(ta, 5.25, 5.8) + 0.03 * S(ta * 5) }
      if (cui > 0.05) toi(m, p, 'P', 640, 862, cui, { k: 0.4 })
      const gio = len(ta, 5.2, 0.3)
      if (ta > 1.75) { if (ta < 5.2) buong(p, 'P', [50, -56], len(ta, 2.5, 0.3), { k: 0.8 }); else buong(p, 'P', [50, -58], gio, { k: 0.8 }) }
      if (ta > 5.2) buong(p, 'T', [-50, -58], gio, { k: 0.8 })
    },
    /** Chậu hoa: [x, y, nghiêng]. */
    chau(ta) { return moc(ta, [[1.35, 640, 146, 0], [1.55, 604, 160, -24], [1.82, 500, 420, -78], [2.25, 452, 450, -96], [2.45, 250, 832, -165]]) },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, troi = 120 * muot(kep((ta - 0.3) / 1.0))
        let s = nen('#c3e5f7')
        // Phố xa trôi chậm.
        for (const [X, W, H, mau] of [[40, 190, 330, '#a9cde3'], [270, 150, 250, '#bdd9ea'], [450, 210, 390, '#a9cde3'], [700, 170, 280, '#bdd9ea'], [900, 190, 350, '#a9cde3']]) { const a = X - troi; s += hop(a, 884 - H, a + W, 884, 8, mau); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += hop(a + 26 + c * (W - 72) / 2, 914 - H + r * 66, a + 46 + c * (W - 72) / 2, 950 - H + r * 66, 4, '#e8f4fb') }
        s += gach(884, '#c2bbae', '#8f887b') + net('M-20 954H1044', '#aaa294', 7)
        // Nhà bên phải có ban công.
        s += hop(786, -20, 1044, 884, 0, '#e8a96f') + net('M786-20V884', '#c4814a', 10) + hop(846, 70, 970, 196, 10, '#8fc3dc', 'stroke="#fffdf6" stroke-width="12"') + net('M908 70v126', '#fffdf6', 8) + hop(852, 640, 968, 884, 10, '#8d5a2e', VN) + cham(872, 764, 9, '#f2b632')
        s += hop(560, 196, 800, 232, 10, '#8d5a2e', VN) + net('M722 196V112M766 196V112M700 112H790', '#5c361e', 11)
        sau(mo(h, s))
        let o = ''
        // Đồng xu dưới đất.
        if (ta < 1.75) o += G(636, 866, 0, 1, E(0, 0, 42, 24, '#f2b632', 'stroke="#a8741c" stroke-width="8"') + hop(-9, -6, 9, 6, 3, '#a8741c')) + (ta > 1.1 ? sao4(676, 826, 26 * S(kep((ta - 1.1) / 0.45) * PI), '#f2b632') : '')
        // Chậu hoa rơi (đứng trên ban công trước đó).
        if (ta < 2.45) {
          const [cx, cy, g] = this.chau(ta)
          if (ta > 1.55 && ta < 1.85 || ta > 2.27) o += net(`M${f(cx + 30)} ${f(cy - 100)}l22-60M${f(cx + 82)} ${f(cy - 70)}l34-52`, '#fffdf6', 11)
          o += G(cx, cy, g, 1, veChau())
          // Khoảng hở giữa chậu và đầu: chậm lại cho thấy.
          const cach = khoang(ta, 1.83, 2.27, 0.08)
          if (cach > 0.02) { const Y0 = cy + 66, Y1 = m.raSan(p, [0, -124])[1] - 18, X = cx + 62; if (Y1 - Y0 > 30) o += mo(cach, net(`M${f(X - 26)} ${f(Y0)}h52M${f(X - 26)} ${f(Y1)}h52`, M.son, 12) + net(`M${f(X)} ${f(Y0 + 12)}L${f(X)} ${f(Y1 - 12)}`, M.son, 10) + net(`M${f(X - 14)} ${f(Y0 + 30)}L${f(X)} ${f(Y0 + 12)}l14 18M${f(X - 14)} ${f(Y1 - 30)}L${f(X)} ${f(Y1 - 12)}l14-18`, M.son, 10)) }
        } else {
          // Vỡ choang sau lưng.
          const u = kep((ta - 2.45) / 0.35)
          o += mien('M170 884Q190 852 232 862Q266 846 292 884Z', '#6b4a32', 'stroke="#fffdf6" stroke-width="6"')
          for (const [X, Y, g, d] of [[150, 868, -30, 'M-40 14L-8-30L30 6Z'], [240, 846, 40, 'M-30 24L-24-20L26-8L34 22Z'], [312, 872, 15, 'M-30 14L4-26L30 16Z']]) o += G(tron(232, X, u), tron(840, Y, u) - 70 * S(u * PI), g * u, 1, mien(d, '#c8663a', 'stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"'))
          for (const [X, Y, mau] of [[136, 902, '#d23c2c'], [262, 908, '#f2b632'], [332, 902, '#d23c2c']]) o += G(tron(232, X, u), tron(830, Y, u) - 120 * S(u * PI), 0, 1, cham(0, 0, 19, mau, 'stroke="#fffdf6" stroke-width="5"') + cham(0, 0, 7, '#fffdf6'))
          o += toe(232, 846, (ta - 2.45) / 0.45, { n: 11, r: 70, d: 90, w: 18, mau: M.son, g0: 170, g1: 370 })
        }
        // Cỏ bốn lá: sáng lên dưới chân, rồi mực cầm lên.
        const moc4 = nay((ta - 3.8) / 0.4), nhac = muot((ta - 5.2) / 0.35)
        const ph = m.raSan(p, p.tay.P.c), tr = m.raSan(p, p.tay.T.c)
        if (moc4 > 0.01) {
          const X = tron(716, ph[0] + 22, nhac), Y = tron(846, ph[1] - 46, nhac)
          if (nhac < 0.3) o += cham(716, 848, f(96 * moc4 * (1 + 0.06 * S(ta * 8))), '#fff1a8', 'opacity=".9"')
          o += G(X, Y, 8 * S(ta * 2.4), moc4 * 1.05, co4())
          for (let i = 0; i < 4; i++) { const a = ta * 1.6 + (i * PI) / 2; o += sao4(f(X + C(a) * 104), f(Y + S(a) * 74), 20 * moc4 * Math.abs(S(ta * 5 + i)), '#f2b632') }
          if (nhac > 0.9) o += cuon(ph[0], ph[1], 16, 17, 1)
        }
        // Xu trong tua.
        if (ta >= 1.75) {
          if (ta < 5.2) o += G(ph[0] + 10, ph[1] - 8, 0, 1, veXuDat(36)) + (moc4 > 0.5 ? '' : cuon(ph[0], ph[1] + 8, 16, 17, 1))
          else o += G(tron(ph[0], tr[0] - 16, nhac), tron(ph[1], tr[1] - 24, nhac) - 90 * S(nhac * PI), 360 * nhac, 1, veXuDat(36)) + (nhac > 0.9 ? cuon(tr[0], tr[1], 16, 17, -1) : '')
        }
        for (let i = 0; i < 2; i++) { const u = (ta - 5.35 - i * 0.7) / 0.8; if (u > 0 && u < 1) o += bui(560 + i * 20, 760, u, 1, 1) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 福: dán chữ 福, cửa mở, cả nhà quây quần bên mâm cơm ================= */
  const bat = () => mien('M-40-12H40Q36 30 0 30Q-36 30-40-12Z', '#fffdf6', 'stroke="#3f7fb4" stroke-width="7" stroke-linejoin="round"') + E(0, -14, 36, 13, '#fffdf6', 'stroke="#3f7fb4" stroke-width="5"') + net('M-22 6H22', '#3f7fb4', 6)
  CANH.福 = {
    lon: 3.3, dat: 918, D: 8.4,
    vai: {
      bo: { ai: 'bo', x: 344, y: 726, lon: 0.86, rieng: 1, them: ['mieng 0 cuoi 3.2 cuoito 4.4 cuoi 5.2 cuoito 8.4'] },
      me: { ai: 'me', x: 684, y: 726, lon: 0.86, rieng: 1, them: ['mieng 0 cuoi 3.4 cuoito 4.6 cuoi 5.4 cuoito 8.4'] },
      be: { ai: 'mucbe', x: 196, y: 908, lon: 0.7, rieng: 1, them: ['mieng -37:1.3 0 cuoi 3.0 cuoito 4.0 cuoi 4.6 cuoito 8.4'] },
      muc: { ai: 'muctinh', x: 726, lon: 1, them: ['aomau cam', 'mieng 0 cuoi 1.4 cuoito 2.0 cuoi 3.0 o 4.0 cuoito 8.4'] },
    },
    dien: [],
    /** Cửa mở tới đâu. */
    mo46(ta) { return muot((ta - 2.05) / 0.75) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      for (const ten of ['bo', 'me', 'be']) { the[ten].hien = ta > (ten === 'be' ? 2.5 : 1.9) ? 1 : 0; the[ten].mat = ta > 3.0 ? 'vui' : null }
      // Mực dán giấy đỏ, lùi sang bên, rồi chạy vào chỗ trống.
      const lui = muot((ta - 1.6) / 0.45), vao = muot((ta - 4.0) / 0.55)
      m.x = tron(tron(726, 850, lui), 836, vao); m.y = tron(918, 908, vao) - 90 * S(lui * PI) * (lui < 1 ? 1 : 0) - 130 * S(vao * PI) * (vao < 1 ? 1 : 0)
      p.gx = ta < 1.6 ? 0 : -0.9; p.gy = ta < 1.6 ? -0.7 : 0
      if (ta < 1.55) { if (ta > 0.45) { anTay(p, 'T'); anTay(p, 'P') } if (ta > 1.2) p.mat = 'vui' }
      if (ta > 4.0 && ta < 4.55) p.mat = 'vui'
      if (ta > 4.55) p.mat = 'vui'
      p.q += 0.1 * xung(ta, 4.5, 4.85)
      // Cả nhà cùng cười nhún; 6,6 nâng bát.
      const nang = muot((ta - 6.6) / 0.4)
      for (const [ten, i] of [['bo', 0], ['me', 1], ['be', 2], ['muc', 3]]) {
        const c = the[ten]; if (ta > 3.0) c.dy -= 7 * Math.abs(S(ta * 4.4 + i * 1.3)) * (ten === 'muc' ? muot((ta - 4.7) / 0.3) : 1)
        const sg = ten === 'bo' || ten === 'be' ? -1 : 1
        if (nang > 0.01) buong(c, sg < 0 ? 'T' : 'P', [sg * 41, -68], nang, { k: 0.8 })
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mbo = x.vai.bo.m, mme = x.vai.me.m, mbe = x.vai.be.m
      const chen = (truocCon) => { const g = document.createElementNS(NS, 'g'); truocCon.before(g); return (s) => sua1(g, s) }
      // Mâm cơm nằm trước bố mẹ, cửa nằm trước cả nhà, mực đứng ngoài cửa.
      const veMam = chen(mbe.g), veCua = chen(mbe.g)
      return (ta, the, { hien }) => {
        const h = kep(hien), mo46 = this.mo46(ta)
        let s = nen('#b23a30') + gach(918, '#7d2620', '#e6b23a')
        s += hop(60, 108, 964, 918, 16, '#e6b23a', VN) + hop(88, 136, 936, 918, 6, '#ffd98a')
        // Đèn lồng trong nhà.
        for (const X of [236, 788]) s += net(`M${X} 136v${f(52 + 4 * S(ta * 2 + X))}`, '#8c2a22', 6) + E(X, 220, 40, 34, '#d23c2c', VN) + net(`M${X} 254v30`, '#f2b632', 9)
        sau(mo(h, s))
        // Mâm cơm bốc khói.
        let t = hop(232, 726, 792, 772, 22, '#a8703c', VN) + hop(268, 772, 756, 870, 8, '#8d5a2e', VN) + hop(290, 870, 326, 918, 6, '#7d4f28') + hop(698, 870, 734, 918, 6, '#7d4f28')
        // Nồi canh, cá, bát cơm.
        t += mien('M448 690H576Q570 748 512 748Q454 748 448 690Z', '#3f7fb4', VN) + E(512, 690, 66, 17, '#f2b632', 'stroke="#fffdf6" stroke-width="6"')
        t += E(346, 724, 72, 18, '#fffdf6', 'stroke="#3f7fb4" stroke-width="6"') + mien('M296 714Q340 682 388 714Q340 740 296 714Z', '#ee8434') + mien('M388 714L416 694V734Z', '#ee8434') + cham(314, 710, 5, '#1d1a16')
        for (const X of [650, 724]) t += G(X, 714, 0, 0.8, E(0, -20, 30, 17, '#fffdf6', 'stroke="#d9d0bc" stroke-width="5"') + bat())
        if (ta > 2.4) for (const [X, Y, p0] of [[488, 668, 0], [536, 668, 0.5]]) { const u = (ta * 0.6 + p0) % 1; t += mo(Math.min(1, u * 4, (1 - u) * 2), net(`M${X} ${f(Y - 50 * u)}q-16-22 0-44t0-44`, '#fffdf6', 10)) }
        // Đệm chỗ trống cho mực.
        t += E(836, 910, 84, 22, '#c93a2e', VN)
        veMam(mo(h, t))
        // Hai cánh cửa gỗ, mở sang hai bên.
        const rong = tron(424, 52, mo46), V = 'stroke="#fffdf6" stroke-width="8"'
        let c = ''
        for (const [x0, sg] of [[88, 1], [936, -1]]) {
          const xa = x0, xb = x0 + sg * rong, a = Math.min(xa, xb), b = Math.max(xa, xb), co = rong / 424
          c += hop(a, 136, b, 918, 6, '#96602f', V) + (co > 0.25 ? hop(a + 38 * co, 186, b - 38 * co, 500, 10, 'none', 'stroke="#7a4a22" stroke-width="12"') + hop(a + 38 * co, 560, b - 38 * co, 868, 10, 'none', 'stroke="#7a4a22" stroke-width="12"') : '') + cham(f(x0 + sg * (rong - 30 * co - 6)), 540, f(8 + 12 * co), '#f2b632', 'stroke="#a8741c" stroke-width="5"')
        }
        // Giấy đỏ hình thoi chữ 福, dán trên cánh phải.
        const dan = muot((ta - 0.75) / 0.55), hienGiay = nay((ta - 0.45) / 0.3), co = rong / 424
        if (hienGiay > 0.01) {
          const X = tron(726, 512, mo46), Y = tron(tron(486, 342, dan), 150, mo46) - 60 * S(mo46 * PI)
          c += `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(hienGiay * tron(1, 0.6, mo46))})">${mien('M0-140L140 0L0 140L-140 0Z', '#d23c2c', 'stroke="#f2b632" stroke-width="12" stroke-linejoin="round"')}${DO_CANH.chuHan('福', { x: 0, y: 0, lon: 152, mau: '#ffd76a' })}</g>`
        }
        veCua(mo(h, c))
        let o = ''
        // Hai tua đỡ hai cạnh dưới tờ giấy, đẩy lên cửa.
        if (ta > 0.45 && ta < 1.6) { const Y = tron(486, 342, muot((ta - 0.75) / 0.55)), k = muot((ta - 0.45) / 0.2) * (1 - muot((ta - 1.4) / 0.2)); for (const [t2, sg] of [['T', -1], ['P', 1]]) { const A = goVai(m, the.muc, t2), B = [726 + sg * 92, Y + 62]; o += tua([A, [726 + sg * 158, tron(A[1], B[1], 0.3)], [726 + sg * 152, tron(A[1], B[1], 0.75)], B], k, [15, 12], 0.25) } }
        o += toe(726, 342, (ta - 1.28) / 0.45, { n: 10, r: 150, d: 56, w: 15, mau: '#fff1a8' })
        // Nâng bát.
        if (ta > 6.6) for (const [ten, mm, sg] of [['bo', mbo, -1], ['me', mme, 1], ['be', mbe, -1], ['muc', m, 1]]) { const [bx, by] = mm.raSan(the[ten], the[ten].tay[sg < 0 ? 'T' : 'P'].c), k = nay((ta - 6.6) / 0.35); o += G(bx + sg * 6, by - 18, sg * 8 * S(ta * 4), 0.95 * k, bat()) + cuon(bx, by + 4, 15, 16, sg) }
        if (ta > 3.2) for (let i = 0; i < 4; i++) { const u = (ta * 0.5 + i / 4) % 1; o += mo(Math.min(1, u * 5, (1 - u) * 3), G([250, 790, 512, 600][i] + 14 * S(u * 7), [420, 420, 330, 370][i] - 110 * u, 0, 0.7, timVe('#e2554a'))) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 伤: vết xước đỏ, thổi phù, quấn băng, cà nhắc ================= */
  const vanTruot = (quay) => hop(-108, -16, 108, 12, 14, '#3f8fb4', 'stroke="#fffdf6" stroke-width="7"') + net('M-108-14q-22 0-30-22M108-14q22 0 30-22', '#3f8fb4', 18) + [-66, 66].map((X) => cham(X, 34, 22, '#f2b632', 'stroke="#fffdf6" stroke-width="6"') + G(X, 34, quay, 1, net('M-12 0H12M0-12V12', '#8d5a2e', 6))).join('')
  CANH.伤 = {
    lon: 3.9, dat: 884, D: 8,
    vai: { muc: { ai: 'muctinh', x: 372, them: ['aomau lam', 'mieng 0 rang 0.5 meo 1.1 rang 1.7 meo 2.2 o 2.95 meo 4.0 ngang 5.0 cuoi 5.8 cuoito 8', 'nuocmat 0.4 2.1'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, dung = muot((ta - 5.8) / 0.4)
      m.x = 372
      p.gx = ta < 5.0 ? 0.9 : ta < 5.8 ? 0.4 : 0; p.gy = ta < 5.0 ? 0.6 : 0
      p.chan = (i, [x, y]) => [x * tron(1.35, 1, dung), y]
      p.q += 0.06 * (1 - dung)
      if (ta < 2.2) { p.mat = ta < 0.45 ? 'chat' : ta % 0.6 < 0.36 ? 'chat' : 'buon'; p.q += 0.02 * S(ta * 19); p.rot += 4 * S(ta * 6) }
      else if (ta < 3.0) { p.mat = 'ngu'; p.rot += 17 * khoang(ta, 2.2, 2.95, 0.2) }
      else if (ta < 5.0) { p.mat = null; p.rot += 8 * len(ta, 3.0, 0.3) * (1 - len(ta, 4.8, 0.3)) }
      else p.mat = 'vui'
      const quan = khoang(ta, 2.9, 4.9, 0.2)
      if (quan > 0.01) { const a = (ta - 3.0) * PI * 2 / 0.55, xoay = khoang(ta, 3.0, 4.45, 0.1); toi(m, p, 'P', 648 + 26 * C(a) * xoay, 824 + 30 * S(a) * xoay, quan, { k: 0.6 }) }
      // Đứng lên, cà nhắc.
      if (ta > 5.8) {
        const nhip = (ta - 6.1) / 0.66, u = nhip > 0 ? nhip % 1 : 0, di = muot((ta - 6.1) / 1.4)
        m.x = 372 + 70 * di; p.dy -= 26 * xung(u, 0.55, 1) / 1; p.rot += 9 * xung(u, 0, 0.55) - 3 * xung(u, 0.55, 1); p.q += 0.06 * xung(u, 0, 0.3)
        for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 50, -52 + 8 * S(ta * 9 + s)], dung, { k: 0.8 })
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      /** Băng trắng quấn quanh chân ở (X, Y). */
      const bang = (X, Y, k, g = 0) => (k < 0.02 ? '' : G(X, Y, g - 12, 1, hop(-17, -34 * k, 17, 34 * k, 9, '#fffdf6', 'stroke="#b9ad93" stroke-width="5"')))
      const no = (X, Y, k) => G(X, Y, 0, k, mien('M0 0L-40-28Q-52-6-36 8ZM0 0L40-28Q52-6 36 8Z', '#fffdf6', 'stroke="#b9ad93" stroke-width="5" stroke-linejoin="round"') + net('M-4 4l-18 34M4 4l20 32', '#fffdf6', 11) + cham(0, 0, 11, '#fffdf6', 'stroke="#b9ad93" stroke-width="5"'))
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, dung = muot((ta - 5.8) / 0.4)
        let s = nen('#f8d9ca') + gach(886, '#cbb29c', '#9f8570') + net('M80 960h120M430 940h90M760 964h140M240 1000h80', '#b69a84', 9)
        s += cham(150, 180, 70, '#fffdf6') + cham(228, 190, 52, '#fffdf6') + cham(96, 200, 44, '#fffdf6') + cham(820, 290, 46, '#fffdf6') + cham(876, 300, 34, '#fffdf6')
        // Ván trượt lăn đi.
        const lan = muot(kep((ta - 0.1) / 1.5))
        s += G(tron(560, 850, lan), tron(852, 846, lan), 0, 0.95, vanTruot(lan * 620))
        sau(mo(h, s))
        let o = ''
        const goc = [m.x + 80, m.y - 30]
        // Chân đau duỗi ra trước.
        if (dung < 0.98) {
          const ra = muot((ta - 0.0) / 0.3) * (1 - dung)
          o += tua([goc, [560, 862], [670, 856], [806, 872]], Math.max(0.05, ra), [27, 21], 0.25)
          if (ra > 0.9) {
            // Vết xước nháy rồi bị băng che.
            const nhay = ta < 5.0 ? 0.82 + 0.3 * Math.abs(S(ta * 9)) : 0, het = muot((ta - 4.55) / 0.3)
            if (het < 0.98) o += G(690, 854, 8, nhay * (1 - het), E(0, 0, 50, 27, '#e8574a', 'stroke="#fffdf6" stroke-width="7"') + net('M-26-12L-6 14M-6-16L14 12M16-14L32 8', '#8c1f18', 8))
            if (ta < 3.0) o += mo(khoang(ta, 0.3, 3.0, 0.2) * (0.4 + 0.6 * Math.abs(S(ta * 9))), net('M660 796l-14-36M700 788v-40M740 796l18-34', M.son, 12))
            o += bang(664, 857, nay((ta - 3.15) / 0.3)) + bang(694, 855, nay((ta - 3.7) / 0.3)) + bang(724, 857, nay((ta - 4.25) / 0.3))
            o += no(696, 822, nay((ta - 4.6) / 0.35))
          }
        }
        // Thổi phù.
        if (ta > 2.3 && ta < 2.95) for (let i = 0; i < 3; i++) { const u = ((ta - 2.3) * 2.6 + i / 3) % 1; o += mo(1 - u * 0.6, net(`M${f(560 + 70 * u)} ${f(752 + 56 * u + i * 26 - 26)}q28 2 40 ${f(20 + i * 5)}`, '#fffdf6', 12)) }
        // Cuộn băng trong tua.
        if (ta > 3.0 && ta < 4.5) { const [ax, ay] = m.raSan(p, p.tay.P.c); o += net(`M${f(ax)} ${f(ay)}Q${f(ax + 30)} ${f(ay + 40)} 694 856`, '#fffdf6', 18) + G(ax, ay, ta * 500, 1, cham(0, 0, 30, '#fffdf6', 'stroke="#b9ad93" stroke-width="6"') + cham(0, 0, 9, '#b9ad93')) + cuon(ax - 6, ay + 14, 15, 17, 1) }
        o += toe(694, 856, (ta - 4.75) / 0.45, { n: 9, r: 80, d: 50, w: 13, mau: '#fffdf6' })
        const tim = nay((ta - 5.0) / 0.35) * (1 - muot((ta - 6.4) / 0.4))
        if (tim > 0.01) o += G(700, 720 - 40 * kep((ta - 5.0) / 1.6), 0, tim, timVe('#e2554a'))
        // Chân băng khi đứng.
        if (dung > 0.02) {
          const u = ((ta - 6.1) / 0.66) % 1, nhac = ta > 6.1 ? 14 * xung(u, 0.55, 1) : 0, X = m.x, Y = 874 - nhac
          o += mo(dung, tua([[X + 44, m.y - 58], [X + 108, m.y - 54], [X + 140, m.y - 16], [X + 176, Y]], 1, [27, 20], 0.25) + G(X + 130, m.y - 30 - nhac * 0.4, -44, 1, hop(-30, -28, 30, 28, 9, '#fffdf6', 'stroke="#b9ad93" stroke-width="5"') + net('M-10-28V28M10-28V28', '#d9d0bc', 5)) + no(X + 142, m.y - 62 - nhac * 0.4, 0.85))
          if (ta > 6.3 && u < 0.45) o += net(`M${f(X + 214)} ${f(Y - 26)}l32-18M${f(X + 218)} ${f(Y)}h36`, M.son, 11)
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 害: sâu ăn trụi lá, cây xơ xác mếu máo ================= */
  const pha = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('')
  /* Lá: [x, y, góc, giây bị ăn]. Lá cuối rụng chứ không bị ăn. */
  const LA46 = [[140, 372, -20, 1.5], [222, 330, 30, 2.3], [306, 340, -35, 3.1], [228, 430, 20, 3.9], [884, 352, 25, 1.75], [806, 312, -30, 2.55], [720, 312, 35, 3.35], [800, 412, -15, 4.15], [214, 560, -25, 2.0], [300, 516, 30, 2.8], [386, 210, -40, 3.6], [470, 122, 10, 99], [662, 178, 35, 4.35], [578, 236, -20, 3.45], [372, 322, 15, 4.55]]
  /* Mỗi con sâu: các chỗ đứng [giây, x đầu, y đầu]; lat: 1 quay mặt trái, -1 quay mặt phải. */
  const SAU46 = [
    { lat: -1, duong: [[0.5, 160, 852], [1.0, 372, 620], [1.45, 176, 392], [2.0, 190, 392], [2.25, 254, 356], [2.85, 270, 356], [3.05, 340, 364], [3.65, 340, 364], [3.85, 262, 448], [4.35, 262, 448], [4.9, 232, 578]] },
    { lat: 1, duong: [[0.6, 884, 854], [1.1, 660, 620], [1.7, 850, 378], [2.2, 850, 378], [2.5, 772, 340], [3.0, 772, 340], [3.3, 686, 336], [3.8, 686, 336], [4.1, 766, 434], [5.0, 766, 434]] },
    { lat: -1, duong: [[0.7, 300, 872], [1.3, 424, 710], [1.95, 252, 580], [2.4, 252, 580], [2.75, 340, 540], [3.2, 340, 540], [3.55, 352, 246], [4.2, 340, 320], [4.5, 340, 342], [5.0, 340, 342]] },
  ]
  CANH.害 = {
    lon: 3.5, dat: 906, D: 8,
    vai: {
      s1: { ai: 'consau', x: 150, y: 880, lon: 0.42 },
      s2: { ai: 'consau', x: 880, y: 880, lon: 0.42 },
      s3: { ai: 'consau', x: 300, y: 900, lon: 0.42 },
    },
    dien: [],
    /** Góc cây nghiêng. */
    nghieng(ta) { return 5 * muot((ta - 4.8) / 0.7) },
    sua(the, ta, vai) {
      const g = (this.nghieng(ta) * PI) / 180
      SAU46.forEach((d, i) => {
        const p = the['s' + (i + 1)], m = vai['s' + (i + 1)].m, s = m.s ?? 1.3
        const [hx, hy] = moc(ta, d.duong), an = LA46.some(([X, Y, , t]) => Math.abs(X - hx) < 80 && Math.abs(Y - hy) < 70 && ta > t - 0.3 && ta < t + 0.05)
        // Đầu sâu cách gốc một đoạn (37, 37) theo đơn vị của nó.
        let X = hx + d.lat * 40 * s, Y = hy + 36 * s
        const dx = X - 512, dy = Y - 900
        if (ta > 4.8) [X, Y] = [512 + dx * C(g) - dy * S(g), 900 + dx * S(g) + dy * C(g)]
        m.x = X; m.y = Y
        p.dat = hy > 780 ? 1 : 0
        p.q += 0.05 * S(ta * 9 + i) + (an ? 0.16 * Math.abs(S(ta * 26)) : 0); p.mat = an ? 'vui' : null
        if (ta > 5.8) { p.mat = ta < 6.6 ? 'vui' : 'ngu'; p.q += 0.14 * xung(ta, 5.85 + i * 0.3, 6.25 + i * 0.3) }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), M3 = [1, 2, 3].map((i) => x.vai['s' + i].m), bop = M3.map((m) => boc(m))
      return (ta, the, { hien }) => {
        const h = kep(hien), xam = muot((ta - 1.6) / 3.6), buon = muot((ta - 2.2) / 2.2), g = this.nghieng(ta)
        const beo = 0.82 + 0.2 * muot((ta - 1.8) / 0.5) + 0.2 * muot((ta - 2.8) / 0.5) + 0.22 * muot((ta - 3.8) / 0.6)
        M3.forEach((m, i) => bop[i](SAU46[i].lat * beo, beo, m.x, m.y))
        let s = nen('#f7efc4') + gach(906, '#a9c776', '#7d9c50')
        const than = pha('#8d5a2e', '#8f877e', xam), laMau = pha('#4fa24a', '#9a9c62', xam), V = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
        // Cành, rồi thân.
        const canh = 'M476 520Q360 420 140 414M420 420Q320 360 226 372M250 414L190 570M250 500L320 540M548 500Q660 390 884 390M620 420Q700 340 806 350M720 400L800 430M512 470Q520 300 470 150M506 300Q440 250 390 242M518 340Q580 250 668 210M580 270L580 250M476 420Q420 360 372 350M250 414L228 450'
        let c = net(canh, '#fffdf6', 34) + net(canh, than, 22)
        c += mien('M410 906Q450 870 452 760L466 440Q512 410 558 440L572 760Q574 870 614 906Z', than, V)
        // Lá: còn thì đung đưa, bị ăn thì co mất dần.
        LA46.forEach(([X, Y, goc, t], i) => {
          let k = 1, x0 = X, y0 = Y, gg = goc + 5 * S(ta * 2.4 + i)
          if (t < 90) k = 1 - muot((ta - t) / 0.18)
          else if (ta > 6.0) { const u = kep((ta - 6.0) / 1.3); x0 = X + 90 * S(u * PI * 2.2) + 200 * u; y0 = Y + 760 * u; gg += 240 * u }
          if (k > 0.02) c += G(x0, y0, gg, k, mien('M-56 0Q-4-52 56 0Q4 52-56 0Z', t < 90 ? laMau : pha('#4fa24a', '#b98a3c', muot((ta - 4) / 1.5)), 'stroke="#fffdf6" stroke-width="6"') + net('M-46 0H40', '#fffdf6', 5))
        })
        // Táo trên cành rụng dần.
        for (const [X, Y, t] of [[414, 300, 3.0], [624, 290, 3.9], [330, 440, 2.4], [700, 440, 4.6]]) { const u = kep((ta - t) / 0.5); c += G(X, Y + (880 - Y) * u * u, 90 * u, 1, cham(0, 0, 30, pha('#d23c2c', '#8a5a44', u), 'stroke="#fffdf6" stroke-width="6"') + net('M0-28q2-12 12-16', '#6b4a26', 7)) }
        // Mặt cây: cười rồi mếu.
        for (const X of [478, 546]) c += E(X, 636, 23, 27, '#fffdf6') + cham(f(X + 3 * (1 - buon)), f(638 + 7 * buon), 12, '#1d1a16') + cham(X + 7, f(632 + 7 * buon), 4, '#fffdf6')
        c += mo(buon, net('M448 606L494 588M576 606L530 588', '#3b2a1c', 11))
        c += buon < 0.5 ? mien(`M470 698Q512 ${f(700 + 2 * buon)} 554 698Q512 ${f(752 - 60 * buon)} 470 698Z`, '#5a241c', 'stroke="#fffdf6" stroke-width="5"') : net(`M472 ${f(726)}Q512 ${f(726 - 52 * (buon - 0.45))} 552 ${f(726)}`, '#3b2a1c', 13)
        if (ta > 4.9) for (const [X, sg] of [[452, -1], [572, 1]]) { const u = (ta * 1.3 + (sg > 0 ? 0.4 : 0)) % 1; c += giot(X + sg * 8, 660 + 120 * u, 1.5 * (1 - u * 0.4)) }
        s += g > 0.01 ? `<g transform="rotate(${f(g)} 512 900)">${c}</g>` : c
        sau(mo(h, s))
        let o = ''
        for (const [X, Y, , t] of LA46) if (t < 90) { const u = (ta - t) / 0.55; if (u > 0 && u < 1) { for (let i = 0; i < 4; i++) o += G(X + (i - 1.5) * 40 * u, Y + 160 * u * u + (i % 2) * 18, 200 * u * (i - 1.5), 1 - u, mien('M-14 0L4-12L12 8Z', '#6c9f56')); o += toe(X, Y, u * 1.4, { n: 7, r: 34, d: 34, w: 11, mau: M.son }) } }
        // Sâu ợ.
        M3.forEach((m, i) => { const u = (ta - 5.9 - i * 0.3) / 0.7; if (u > 0 && u < 1) o += bui(m.x - SAU46[i].lat * 90, m.y - 80, u, 0.8, -SAU46[i].lat) })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 毒: nấm độc, ruồi đậu vào là rơi ================= */
  const veRuoi = (mau, dap) => [-1, 1].map((s) => E(s * 20, -24 - 6 * dap, 15, 24 * (0.4 + 0.6 * dap), '#e6f2f6', `stroke="#7a9fb0" stroke-width="5" transform="rotate(${s * 34} ${s * 20} -24)"`)).join('') + E(0, 4, 34, 26, mau, 'stroke="#fffdf6" stroke-width="6"') + cham(22, -8, 14, '#d23c2c', 'stroke="#fffdf6" stroke-width="4"') + net('M-14 28l-8 16M4 30v18M20 26l10 16', mau, 6)
  const bienDauLau = () => mien('M0-130L130 100H-130Z', '#f2c230', 'stroke="#fffdf6" stroke-width="30" stroke-linejoin="round"') + mien('M0-130L130 100H-130Z', '#f2c230', 'stroke="#1d1a16" stroke-width="13" stroke-linejoin="round"') + net('M-58 34L58 82M58 34L-58 82', '#fffdf6', 17) + mien('M-44-4C-44-64 44-64 44-4Q44 16 26 22V46H-26V22Q-44 16-44-4Z', '#fffdf6', 'stroke="#1d1a16" stroke-width="7" stroke-linejoin="round"') + E(-19, -8, 13, 15, '#1d1a16') + E(19, -8, 13, 15, '#1d1a16') + mien('M0 8L-8 22H8Z', '#1d1a16') + net('M-10 34v12M10 34v12', '#1d1a16', 6)
  CANH.毒 = {
    lon: 3.35, dat: 884, D: 8,
    vai: { muc: { ai: 'muctinh', x: 250, them: ['aomau nghe', 'mieng 0 cuoi 1.85 o 3.0 ngang 3.5 meo 4.0 rang 5.7 meo 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const lui = muot((ta - 4.0) / 0.5)
      m.x = tron(250, 172, lui); p.dy -= 16 * xung(ta, 4.0, 4.45) / 1
      p.gx = 0.9; p.gy = ta < 1.0 ? -0.6 : ta < 1.8 ? -0.5 : ta < 2.4 ? 0.5 : ta < 2.95 ? -0.7 : 0
      if (ta > 1.85 && ta < 2.6) p.mat = 'tron'
      if (ta > 3.15 && ta < 4.0) { p.mat = 'tron'; p.q -= 0.07 * xung(ta, 3.15, 3.55) }
      if (ta >= 4.0) p.mat = 'chat'
      // Thò tua tới, khựng, rụt lại.
      const thoi = muot((ta - 2.55) / 0.55) * (1 - muot((ta - 3.45) / 0.25))
      if (thoi > 0.01) toi(m, p, 'P', 440 + (ta > 3.15 && ta < 3.45 ? 5 * S(ta * 60) : 0), 760, thoi, { k: 0.5 })
      if (ta > 3.2) p.rot -= 9 * len(ta, 3.45, 0.3) * (1 - lui * 0.4)
      // Kẹp mũi, phẩy khói.
      if (ta > 4.3 && ta < 5.1) buong(p, 'P', [27, -45], khoang(ta, 4.3, 5.1, 0.22), { k: 1.4, tr: 1, dai: 46 })
      if (ta >= 5.1) buong(p, 'P', [50, -52 + 16 * S(ta * 13)], len(ta, 5.1, 0.2), { k: 0.8 })
      if (ta > 4.3) buong(p, 'T', [-44, -30 + 6 * S(ta * 9)], len(ta, 4.3, 0.2), { k: 0.8 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, cuoi = muot((ta - 5.6) / 0.3)
        let s = nen('#2e4c54') + gach(884, '#43633f', '#2b4429')
        for (const [X, Y, r] of [[90, 260, 9], [330, 130, 7], [940, 180, 10], [120, 520, 6], [450, 330, 7], [970, 620, 8]]) s += cham(X, Y, f(r * (1 + 0.4 * S(ta * 3 + X))), '#8fb8a0')
        s += net('M40 884q10-60 0-96M74 884q4-44 24-70M960 884q-6-50 6-90M930 884q-6-34-24-54', '#5f8a52', 12)
        sau(mo(h, s))
        let o = ''
        // Khói tím bốc lên từ mũ nấm.
        for (let i = 0; i < 9; i++) { const u = (ta * 0.45 + i / 9) % 1, X = 560 + ((i * 89) % 260) + 26 * S(u * 6 + i), Y = 330 - 280 * u; o += mo(0.85 * Math.min(1, u * 5, (1 - u) * 1.8), cham(f(X), f(Y), f(16 + 34 * u), '#9d6cc4')) }
        // Cây nấm: thân, mặt gian, mũ đỏ đốm trắng.
        const tho = 1 + 0.02 * S(ta * 2.6) + 0.06 * xung(ta, 5.6, 6.0) + 0.04 * cuoi * Math.abs(S(ta * 9))
        let n = mien('M-112 0Q-84-110-92-270Q0-300 92-270Q84-110 112 0Q0 30-112 0Z', '#f4e8cf', 'stroke="#fffdf6" stroke-width="10"')
        for (const [X, sg] of [[-44, -1], [44, 1]]) n += cuoi > 0.5 ? net(`M${X - 24} -170q24-30 48 0`, '#1d1a16', 12) : E(X, -176, 26, 22, '#fffdf6', 'stroke="#1d1a16" stroke-width="5"') + cham(X - 10, -170, 11, '#1d1a16') + mien(`M${X - 34} ${-178 - sg * 26}L${X + 34} ${-178 + sg * 26}V-214H${X - 34}Z`, '#f4e8cf') + net(`M${X - 30} ${-178 - sg * 22}L${X + 30} ${-178 + sg * 22}`, '#5c2a63', 12)
        n += cuoi > 0.5 ? mien(`M-54-116Q0-104 54-116Q40-44 0-44Q-40-44-54-116Z`, '#5c1a22') + net('M-38-108H38', '#fffdf6', 11) : net('M-48-104Q0-64 52-122', '#1d1a16', 12) + mien('M18-94L28-72L34-103Z', '#fffdf6')
        n += mien('M-250-262C-250-440-140-590 0-590C140-590 250-440 250-262Q130-226 0-232Q-130-226-250-262Z', '#d23c2c', 'stroke="#fffdf6" stroke-width="12" stroke-linejoin="round"')
        for (const [X, Y, r] of [[-150, -360, 34], [-60, -490, 40], [70, -420, 52], [170, -330, 32], [-40, -310, 26], [100, -530, 22]]) n += E(X, Y, r, r * 0.82, '#fffdf6')
        o += G(676, 884, 0, 1, n, tho)
        // Ruồi bay tới, đậu, tím tái, rơi.
        const bayR = muot((ta - 0.5) / 1.0), tim = muot((ta - 1.7) / 0.25), roi = kep((ta - 2.0) / 0.3)
        if (ta > 0.5) {
          let X = tron(70, 476, bayR) + 40 * S(ta * 11) * (1 - bayR), Y = tron(160, 430, bayR) + 36 * S(ta * 15) * (1 - bayR), g = 0
          if (roi > 0) { X = tron(476, 456, roi); Y = tron(430, 858, roi * roi); g = 180 * roi }
          if (tim > 0.3 && roi === 0) X += 6 * S(ta * 50)
          o += G(X, Y, g, 1.15, veRuoi(pha('#4a4a55', '#8d4fc0', tim), ta < 1.5 ? Math.abs(S(ta * 34)) : 0.25))
          if (roi >= 1) o += net('M434 812l-10-20M456 806v-24M478 812l10-20', '#c9a0e8', 8)
        }
        o += toe(456, 874, (ta - 2.3) / 0.4, { n: 9, r: 46, d: 56, w: 14, mau: '#fffdf6', g0: 180, g1: 360 })
        // Biển đầu lâu.
        const bien = nay((ta - 2.4) / 0.35)
        if (bien > 0.01) o += G(214, 290 + 6 * S(ta * 3), 4 * S(ta * 5) * khoang(ta, 2.5, 3.6, 0.2), bien, bienDauLau()) + toe(214, 300, (ta - 2.5) / 0.45, { n: 10, r: 160, d: 60, w: 16, mau: '#f2c230' })
        // Kẹp gỗ kẹp mũi.
        const kepMui = muot((ta - 4.6) / 0.15)
        if (ta > 4.4) { const [kx, ky] = m.raSan(p, [0, -48.5]); const [ax, ay] = m.raSan(p, p.tay.P.c); o += G(tron(ax, kx, kepMui), tron(ay, ky, kepMui), 0, 1, hop(-10, -13, -2, 11, 3, '#e6c07c', 'stroke="#8d5a2e" stroke-width="3"') + hop(2, -13, 10, 11, 3, '#e6c07c', 'stroke="#8d5a2e" stroke-width="3"') + net('M-12-3H12', '#8f8a80', 5)) + (ta < 4.75 ? cuon(ax, ay, 12, 14, 1) : '') }
        if (ta > 5.2) { const [ax, ay] = m.raSan(p, p.tay.P.c); o += net(`M${f(ax + 24)} ${f(ay - 40)}q22 34 4 72M${f(ax + 54)} ${f(ay - 50)}q28 44 6 94`, '#fffdf6', 10) }
        ve(mo(h, o))
      }
    },
  }
}
