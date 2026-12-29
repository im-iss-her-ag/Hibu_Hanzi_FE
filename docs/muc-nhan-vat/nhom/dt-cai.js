/* ĐỘNG TỪ · Cãi, tranh, trộm, an ủi: 骂 吵 辩 斗 战 争 偷 抢 丢 拾 守 劝 慰 谢   (giao-viec-11.md, V23)
   Đã có 骂 吵 辩 丢 拾. Mẻ 2 (斗 战 争 偷 抢 守 劝 慰 谢) ở khối cuối tệp.
   Dùng chung được: NHAN_VAT.cavi (cái ví da có mắt).
   丢 拾 dùng chung con đường, cái cây, cái ví nằm đúng một chỗ, cùng người đánh rơi (áo vàng nghệ): 拾 mở màn đúng lúc 丢 kết thúc. */
{
  const { goc, bui, quayLung, datLung } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi } = DO_CANH.tien, { khoa } = DO_CANH.may
  const { toe, bongThoai, nhayNguoi, so, buoc } = DO_CANH.dt, { doVat, deTay } = DO_CANH.muaBan
  const SAN = '#d6c6a0', SAN_DAM = '#bfab80', DO_DAM = '#97271d', VANG = '#f2b632', GO = '#a8703c', GO_DAM = '#7d4f28', GO_SANG = '#c98d56', RAD = PI / 180, HALO = '#f1e7d2'
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  /** Đặt hình (vẽ quanh 0, 0) vào sân: chỗ, góc, cỡ. */
  const G = (x, y, g, k, s) => (Math.abs(k) <= 0.004 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${k.toFixed(3)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${f(a * 100) / 100}">${s}</g>`)
  /** Mặt đất dâng lên từ đáy khung. */
  const matDat = (x, y = 800, mau = SAN) => { const e = el(x.sau, 'path', { d: `M-40 ${y}Q512 ${y - 8} 1064 ${y + 2}V1090H-40Z`, fill: mau }); return (h) => e.setAttribute('transform', `translate(0 ${f((1070 - y) * (1 - kep(h)))})`) }
  const tay = (p, t, c, u, o = {}) => { if (u > 0) p.tay[t] = phaTay(p.tay[t], { c, k: 1, ...o }, u) }
  /** Hai tay cùng một dáng: fn(s) trả về [x, y] cho bên s. */
  const hai = (p, fn, u, o = {}) => { for (const [t, s] of [['T', -1], ['P', 1]]) tay(p, t, fn(s), u, o) }
  /** Mắt vai ten nhìn về điểm P trên sân. */
  const ngo = (vai, the, ten, P, u = 1) => { const m = vai[ten].m, p = the[ten], [x, y] = m.raSan(p, [0, m.m.y]), d = Math.hypot(P[0] - x, P[1] - y) || 1; p.gx = tron(p.gx, (P[0] - x) / d, u); p.gy = tron(p.gy, (P[1] - y) / d, u) }
  /** Miệng mấp máy liên tục từ giây a tới giây b: chuỗi cho DO_THEM.mieng. */
  const gao = (a, b, to = 'hato', nho = 'ha', d = 0.2) => { let s = ''; for (let t = a, i = 0; t < b - 0.05; t += d, i++) s += ` ${t.toFixed(2)} ${i % 2 ? nho : to}`; return s }

  /* ================= Cái ví ================= */
  const VI = '#a5622f', VI_DAM = '#7c4421', VI_SANG = '#cf8f55'
  const viD = goc([[-50, -70, 12], [50, -70, 12], [53, -8, 12], [44, 0, 8], [-44, 0, 8], [-53, -8, 12]])
  const viTrong = mien('M-50-58Q0-50 50-58V-68Q0-74-50-68Z', VI_DAM) + `<path d="${goc([[-44, -52, 7], [44, -52, 7], [46, -8, 7], [-46, -8, 7]])}" fill="none" stroke="${VI_SANG}" stroke-width="2.6" stroke-dasharray="7 5"/>` + hop(32, -48, 62, -28, 8, VI_DAM) + cham(50, -38, 5, VANG)
  const viTien = mien('M-34-66L-30-90L20-94L24-66Z', '#7fae6c') + mien('M-14-66L-8-84L38-82L34-66Z', '#a9cf95') + cham(-4, -81, 5, '#5b8a4c')
  Object.assign(NHAN_VAT, { cavi: vat('Cái ví', 106, 74, viD, { x: 17, y: -30, giua: -7, to: 2.1 }, () => [{ lop: 'sau', thu: 0, goc: [0, -60], ve: viTien }, { lop: 'than', thu: 0, goc: [0, -35], ve: viTrong }], { mau: { mau: VI } }) })

  /* ================= 骂: một con quát, con kia co rúm ================= */
  const CHUI = [['@', -168, M.trang], ['#', -84, '#f8cf55'], ['$', -4, M.trang], ['%', 86, '#f8cf55'], ['!', 162, M.trang]]
  const chuChui = (t, k) => CHUI.map(([c, x, m], i) => G(x * k, 9 * S(t * 15 + i * 1.9), 9 * S(t * 11 + i * 2.6), k * (1 + 0.1 * S(t * 17 + i)), so(0, 0, c, 104, m))).join('')
  /* 辩: đề tài là mèo hay chó, hai cái mặt vẽ quanh (0, 0) */
  const matMeo = () => mien('M-50-14L-46-62L-18-40H18L46-62L50-14Q52 38 0 42Q-52 38-50-14Z', '#6f6a70') + mien('M-40-48L-24-38L-38-26ZM40-48L24-38L38-26Z', M.hongNhat) + cham(-20, -6, 6, M.trang) + cham(20, -6, 6, M.trang) + mien('M-7 8H7L0 16Z', M.hongNhat) + vach('M0 16Q-6 26-14 22M0 16Q6 26 14 22M-34 10L-60 4M-34 18L-58 22M34 10L60 4M34 18L58 22', M.trang, 4)
  const matCho = () => E(0, 0, 46, 44, '#d99a55') + mien(outline([[-34, -38], [-58, -30], [-64, 6], [-48, 22], [-38, -4]]), GO_DAM) + mien(outline([[34, -38], [58, -30], [64, 6], [48, 22], [38, -4]]), GO_DAM) + E(0, 16, 24, 19, M.kem) + cham(-17, -8, 6.5, M.muc) + cham(17, -8, 6.5, M.muc) + E(0, 8, 9, 6.5, M.muc) + mien('M-7 24H7V34Q0 44-7 34Z', M.hong)
  const LUOT = [[-1, 1.15, 2.55], [1, 2.85, 4.25], [-1, 4.55, 5.85], [1, 6.15, 7.45]], roiCan = (b) => b - 0.05

  Object.assign(CANH, {
    骂: {
      lon: 5.3, dat: 906, D: 8.8, L1: [1.25, 3.3], L2: [3.95, 6.5],
      vai: { ban: { ai: 'muctinh', x: 770, lon: 0.76, them: ['aomau cham', 'mieng -36:1.2 1.3 luon 6.9 0', 'nuocmat 2 6.8 giot 13 -52'] }, muc: { ai: 'muctinh', x: 264, them: [`mieng -31:1.6${gao(1.25, 3.3)} 3.35 hau${gao(3.95, 6.5)} 6.55 meo 8.3 0`, 'khoitai 6.5 8.2'] } },
      dien: ['0.4 muc nhin ban', '0.7 muc mat gian 7.6', '0.5 ban nhin muc', '1.2 ban mat hoang 0.35', '1.5 ban mat chat 1.9', '3.4 ban mat motT 0.5', '3.95 ban mat chat 2.95', '6.95 ban mat motT 0.55', '7.5 ban mat long 1'],
      /** Mức quát của hai lượt, lượt sau to hơn. */
      quat(t) { return [khoang(t, ...this.L1, 0.22), khoang(t, ...this.L2, 0.22)] },
      sua(the, ta) {
        const p = the.muc, q = the.ban, [a, b] = this.quat(ta), k = a + b, nhip = Math.max(0, S(ta * 15.7)), vao = khoang(ta, 0.55, 8.4, 0.3)
        // Chống nạnh một tay, tay kia chỉ thẳng, dí tới từng tiếng. Giữa hai lượt thì ngửa người lấy hơi.
        hai(p, (s) => [s * 28, -24], vao, { k: 1.4, dai: 54 }); tay(p, 'P', [66 + 6 * nhip, -56 - 3 * nhip], khoang(ta, 0.95, 6.7, 0.25), { k: 0.35, dai: 60, chi: 1 })
        const hoi = khoang(ta, 0.85, 1.25, 0.18) + khoang(ta, 3.35, 3.95, 0.25); p.rot += 4 * a + 5 * b + 2 * nhip * k - 8 * hoi; p.q += -0.05 * k + 0.035 * nhip * k - 0.07 * hoi; p.hien *= 1 + 0.05 * b; p.nhinRot *= 0.3
        // Con kia ôm đầu, lùn dần theo tiếng quát, run.
        const co = khoang(ta, 1.35, 7, 0.3); q.q += 0.18 * a + 0.28 * b + 0.07 * co; q.dx += 3 * a + 6 * b + 0.9 * S(ta * 47) * k; q.rot += 5 * k; hai(q, (s) => [s * 21, -98], co, { k: 1.1, dai: 74 }); q.nhinRot *= 0.3
      },
      dung(x) {
        const dat = matDat(x, 826), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          dat(hien); const [a, b] = this.quat(ta), k = Math.max(a, b), to = b > 0 ? 1.06 + 0.1 * len(ta, 4, 2.2) : 1, X = 652, Y = 226, n = to * (1 + 0.03 * S(ta * 15.7)), o = (w, m) => ({ rong: 380 * n + w, cao: 214 * n + w, kieu: 'gao', t: ta, ...(m && { mau: m }) })
          viet(g, k > 0.02 ? bongThoai(X, Y, 440, 660, k, '', o(32, HALO)) + bongThoai(X, Y, 440, 660, k, chuChui(ta, 0.84 * to), o(0)) : '')
        }
      },
    },

    /* ================= 吵: hai con cùng gào, hai bong bóng đỏ húc nhau tới vỡ ================= */
    吵: {
      lon: 4.65, dat: 926, D: 9, HUC: [1.75, 2.75, 3.75], VO: 5.35,
      vai: { muc: { ai: 'muctinh', x: 250, them: [`mieng -32:1.55${gao(1.2, 5.35)} 5.4 hau 5.9 meo 8.7 0`, 'khoitai 5.9 7.4'] }, ban: { ai: 'muctinh', x: 774, them: ['aomau cham', `mieng -32:1.55${gao(1.3, 5.35)} 5.4 hau 5.9 meo 8.7 0`, 'khoitai 6 7.4'] } },
      dien: ['0.35 muc nhin ban', '0.45 ban nhin muc', '0.6 muc mat gian 4.75', '0.7 ban mat gian 4.65', '5.35 muc mat hoang 0.5', '5.35 ban mat hoang 0.5', '5.85 muc mat gian 2.9', '5.9 ban mat gian 2.85'],
      /** Mỗi bong bóng còn cách chỗ húc bao xa. */
      xa(t) { const [a, b, c] = this.HUC, r = (t0, h) => h * Math.abs(S((t - t0) * PI)); return t < a ? 90 * (1 - kep((t - a + 0.35) / 0.35) ** 2) : t < b ? r(a, 60) : t < c ? r(b, 72) : 0 },
      sua(the, ta) {
        const keu = khoang(ta, 1.15, this.VO, 0.2), day = khoang(ta, 3.75, this.VO, 0.2), quay = khoang(ta, 6.05, 8.6, 0.35), liec = khoang(ta, 7.2, 7.75, 0.14)
        for (const [ten, s, ph] of [['muc', 1, 0], ['ban', -1, 1.5]]) {
          const p = the[ten], n = Math.max(0, S(ta * 15.7 + ph)); p.nhinRot *= 0.3
          // Vươn cổ chồm tới; bong bóng húc một cái thì người dội lại.
          p.q -= (0.1 - 0.03 * n) * keu; p.rot += s * (9 * keu + 2.5 * n * keu + 3 * day * S(ta * 9)); hai(p, (h) => [h * 52, h === s ? -66 - 12 * n : -30], keu, { k: 0.9, dai: 56 })
          for (const t0 of this.HUC) p.rot -= s * 7 * xung(ta, t0, t0 + 0.35); p.rot -= s * 8 * xung(ta, this.VO, this.VO + 0.6); p.q += 0.1 * rung(ta, this.VO, 16, 4)
          // Vỡ rồi thì quay lưng hừ một tiếng, liếc trộm, bắt gặp nhau, quay đi ngay.
          quayLung(p, quay * (1 - liec), -s); if (liec) p.gx = tron(p.gx, s * 0.95, liec); p.rot -= s * 5 * quay * (1 - liec); hai(p, (h) => [h * 28, -24], quay, { k: 1.4, dai: 54 }); p.dy -= 7 * xung(ta, 6, 6.3) + 6 * xung(ta, 7.72, 8)
        }
      },
      dung(x) {
        const dat = matDat(x, 846), g = el(x.truoc, 'g'), YB = 240; datLung(x.vai.muc.m); datLung(x.vai.ban.m)
        const MANH = Array.from({ length: 18 }, (_, i) => ({ s: i % 2 ? 1 : -1, x: 30 + ((i * 61) % 250), y: -80 + ((i * 47) % 160), g: (i * 73) % 360, r: 22 + ((i * 13) % 20) }))
        return (ta, the, { hien }) => {
          dat(hien); const k = ta < this.VO ? khoang(ta, 1.1, 99, 0.24) : 0, xa = this.xa(ta), ep = len(ta, 3.75, 0.15), cx = 512 + ep * (26 * S((ta - 3.75) * 7.5) + 5 * S(ta * 60)); let d = ''
          if (k > 0.02) for (const [s, m, c] of [[-1, M.son, '!!'], [1, DO_DAM, '?!']]) {
            const to = 1 + 0.1 * len(ta, 1.75, 0.3) + 0.1 * len(ta, 2.75, 0.3) + 0.12 * len(ta, 3.75, 1.4), n = to * (1 + 0.03 * S(ta * 15.7 + s)), W = 232 * n * (1 - 0.1 * ep), H = 186 * n * (1 + 0.05 * ep), X = cx + s * (W * 0.6 + xa), mx = 512 + s * 66, o = (w, mau) => ({ rong: W + w, cao: H + w, kieu: 'gao', mau, t: ta + s })
            d += bongThoai(X, YB, mx, 640, k, '', o(26, HALO)) + bongThoai(X, YB, mx, 640, k, so(0, 0, c, 124 * to, M.trang), o(0, m))
          }
          // Vết nứt lan ra từ chỗ húc.
          const nu = kep((ta - 3.8) / 1.4); if (nu > 0 && k > 0) for (const s of [-1, 1]) ['M0 0L40-34L74-20L120-66L150-52', 'M0 14L34 40L80 30L112 76', 'M0-8L26-60L60-78'].forEach((e, i) => { d += `<path transform="translate(${f(cx)} ${YB}) scale(${s} 1)" d="${e}" fill="none" stroke="${M.trang}" stroke-width="8" stroke-linejoin="round" pathLength="1" stroke-dasharray="${f(kep(nu * 1.5 - i * 0.2) * 100) / 100} 2"/>` })
          this.HUC.forEach((t0, i) => { d += toe(512, YB, (ta - t0) / 0.34, { n: 10, r: 60 + 20 * i, d: 90 + 20 * i, w: 16 }) })
          const v = ta - this.VO; d += toe(512, YB, v / 0.4, { n: 14, r: 80, d: 100, w: 20 })
          if (v > 0 && v < 1.9) for (const q of MANH) { const X = 512 + q.s * (q.x + 150 * (1 - Math.exp(-v * 2.4))), Y0 = YB + q.y - 90 * v + 470 * v * v, Y = Math.min(Y0, 900 + (q.r % 5) * 9); d += mo(kep((1.9 - v) / 0.4), G(X, Y, q.g + v * 200 * q.s, q.r, mien('M-1-1L.9-.55L.35 1Z', q.s < 0 ? M.son : DO_DAM))) }
          viet(g, d)
        }
      },
    },

    /* ================= 辩: hai bục, micro, cái cân ngả về phía người vừa nói ================= */
    辩: {
      lon: 4.2, dat: 846, D: 9.6,
      vai: { muc: { ai: 'muctinh', x: 212, them: [`mieng -34:1.35${LUOT.filter((l) => l[0] < 0).map(([, a, b]) => gao(a, b, 'ha', 'cuoito', 0.17) + ` ${b} cuoi`).join('')} 9.2 0`] }, ban: { ai: 'muctinh', x: 812, them: ['aomau cham', `mieng -34:1.35${LUOT.filter((l) => l[0] > 0).map(([, a, b]) => gao(a, b, 'ha', 'cuoito', 0.17) + ` ${b} cuoi`).join('')} 9.2 0`] } },
      dien: ['0.4 muc nhin ban', '0.5 ban nhin muc', '2.6 muc nhin ban', '2.95 muc mat lo 1.2', '5.9 muc nhin ban', '6.25 muc mat lo 1.1', '1.3 ban mat lo 1.2', '4.65 ban mat lo 1.1', '2.5 ban mat tron 0.35', '4.2 muc mat tron 0.35', '7.9 muc mat vui 1', '7.9 ban mat vui 1'],
      /** Cân nghiêng: âm là ngả sang trái. Mỗi lời rơi xuống đĩa thì ngả hẳn sang bên ấy. */
      can(t) { let g = 0; for (const [s, , b] of LUOT) { const t0 = roiCan(b) + 0.42; g = tron(g, s * 17, nay((t - t0) / 0.5)); g += 4 * rung(t, t0 + 0.4, 10, 3) * s } return tron(g, 0, len(t, 8, 0.8)) + 5 * rung(t, 8.4, 7, 2.5) },
      sua(the, ta) {
        for (const [ten, s] of [['muc', -1], ['ban', 1]]) {
          const p = the[ten], t = s < 0 ? 'T' : 'P', k2 = s < 0 ? 'P' : 'T'; p.nhinRot *= 0.4; p.dat = 0; let noi = 0, nghe = 0; for (const [h, a, b] of LUOT) { if (h === s) noi += khoang(ta, a, b, 0.2); else nghe += khoang(ta, a, b, 0.25) }
          const n = Math.max(0, S(ta * 12)); tay(p, t, [s * (40 + 3 * n), -98 - 9 * n], noi, { k: 0.8, dai: 70, chi: 1 }); tay(p, k2, [-s * 40, -46], nghe, { k: 1.2, dai: 50 })
          p.rot += -s * (5 * noi - 3 * nghe); p.q += -0.05 * noi + 0.03 * n * noi + 0.035 * nghe
        }
      },
      dung(x) {
        const dat = matDat(x, 830), B = 480, L = 116, can0 = el(x.sau, 'g'), don = el(x.sau, 'g'), g = el(x.truoc, 'g'), dau = el(x.truoc, 'g')
        can0.innerHTML = hop(-13, B, 13, 880, 6, GO_DAM) + mien(goc([[-70, 896, 8], [-50, 868, 10], [50, 868, 10], [70, 896, 8]]), GO)
        const buc = (s) => doVat(x.truoc, hop(-122, 34, 122, 62, 8, GO_SANG, vienGiay(9)) + mien(goc([[-106, 60, 3], [106, 60, 3], [92, 232, 8], [-92, 232, 8]]), GO, vienGiay(9)) + mien(goc([[-106, 60, 3], [106, 60, 3], [105, 74, 2], [-105, 74, 2]]), GO_DAM) + cham(0, 146, 38, s < 0 ? M.muc : M.cham) + `<g transform="translate(0 146) scale(.62)">${s < 0 ? matMeo() : matCho()}</g>`
          + vach(`M${-s * 60} 36Q${-s * 66} 16 ${-s * 82} 8`, '#6f6a62', 8) + `<g transform="translate(${-s * 86} 0) rotate(${s * 30})">${hop(-11, -4, 11, 22, 5, M.nghe)}${cham(0, -14, 19, '#dfe3e2', vienGiay(5))}${vach('M-14-20H14M-17-10H17M-6-30V2M6-30V2', '#9aa5a6', 2.4)}</g>`), b1 = buc(-1), b2 = buc(1)
        return (ta, the, { hien }) => {
          dat(hien); const h = Math.max(0.001, hien), a = this.can(ta), c = C(a * RAD), s1 = S(a * RAD); can0.setAttribute('transform', `translate(512 ${f(520 * (1 - kep(h)))})`); b1.dat(212, 714 + 330 * (1 - kep(h)), 1); b2.dat(812, 714 + 330 * (1 - kep(h)), 1)
          let d = '', tr = ''; const dia = (s) => [512 + s * L * c, B + s * L * s1 + 128]
          for (const s of [-1, 1]) {
            const [X, Y] = dia(s), y0 = Y - 128; d += vach(`M${f(X)} ${f(y0)}L${f(X - 56)} ${f(Y)}M${f(X)} ${f(y0)}L${f(X + 56)} ${f(Y)}`, '#6f6a62', 5); let i = 0
            // Lời nói xong thu thành hình bé, rơi từ bong bóng xuống đĩa cân.
            for (const [h1, , b] of LUOT) if (h1 === s) { const t0 = roiCan(b), u = kep((ta - t0) / 0.42), X1 = X + (i ? 22 : -20), Y1 = Y - 24 - i * 6, P = [tron(512 + s * 176, X1, u), tron(196, Y1, u * u)], hh = s < 0 ? matMeo() : matCho(); if (ta > t0) (u < 1 ? (tr += G(P[0], P[1], 200 * s * u, tron(1.2, 0.5, u), hh)) : (d += G(P[0], P[1], 0, 0.5, hh))); i++ }
            d += mien(`M${f(X - 66)} ${f(Y - 4)}H${f(X + 66)}Q${f(X + 50)} ${f(Y + 34)} ${f(X)} ${f(Y + 34)}Q${f(X - 50)} ${f(Y + 34)} ${f(X - 66)} ${f(Y - 4)}Z`, M.nghe)
          }
          viet(don, mo(kep(h * 1.4 - 0.4), d)); for (const [s, a1, b] of LUOT) tr += bongThoai(512 + s * 176, 196, 512 + s * 236, 560, khoang(ta, a1, b, 0.2), G(0, 6, 6 * S(ta * 9), 1.25 + 0.06 * S(ta * 14), s < 0 ? matMeo() : matCho()), { rong: 250, cao: 206, t: ta }); viet(g, tr)
          const chong = khoang(ta, 8, 9.3, 0.2), nh = kep(a / 17, -1, 1); viet(dau, G(512, B, 0, kep(h), G(0, 0, a, 1, hop(-L - 12, -10, L + 12, 10, 9, GO_SANG, vienGiay(7))) + cham(0, 0, 44, GO, vienGiay(8)) + [-17, 17].map((e) => cham(e, -4, 12.5, M.trang) + cham(e + 5.5 * (chong ? C(ta * 11) : nh), -4 + (chong ? 5.5 * S(ta * 11) : 2), 5.5, M.muc)).join('') + vach(chong ? 'M-10 22Q-5 16 0 22T10 22' : 'M-7 21H7', M.trang, 4)))
        }
      },
    },
  })

  /* ================= 丢 拾: cùng con đường, cùng cái ví, nằm đúng một chỗ ================= */
  const VX = 380, VY = 936, SV = 2.05, XA = [804, 866, 0.86]
  const nenPho = (x, ds) => { const g = el(x.sau, 'g'); g.innerHTML = mien('M-60 742Q300 726 560 736T1084 734V1100H-60Z', '#b7c99a') + mien('M-60 846Q400 832 1084 842V1100H-60Z', SAN) + vach('M70 1000h70M560 880h50M640 996h82M470 1008h40', SAN_DAM, 8); for (const t of ds) x.vai[t].m.bong.style.fill = '#b9a679'; return (h) => g.setAttribute('transform', `translate(0 ${f(330 * (1 - kep(h)))})`) }
  const CAY_VI = (lon) => ({ ai: 'caymua', x: 336, y: 776, lon: 3.4 / lon })
  const NOT = (g, m) => `<g transform="rotate(${f(g)})">${vach('M14 0V-54Q20-40 34-36', m, 8)}${E(3, 2, 14, 10, m, 'transform="rotate(-18)"')}</g>`
  /** Nốt nhạc huýt sáo bay lên từ miệng vai m. */
  const huytSao = (m, p, ta, a, b) => { let d = ''; const [X, Y] = m.raSan(p, [16, -40]); for (let i = 0; i < 9; i++) { const t0 = a + i * 0.8, u = (ta - t0) / 1.7; if (t0 < b && u > 0 && u < 1) d += mo(kep((1 - u) / 0.3), G(Math.min(X + 50, 900) + 40 * u + 14 * S(u * 7 + i), Y - 50 - 200 * u, 0, kep(u / 0.15) * 0.9, NOT(10 * S(ta * 4 + i), [M.cham, M.ngoc, M.tia][i % 3]))) } return d }
  /** Dáng đi thong thả, vung tay. */
  const thongTha = (p, ta, k) => { p.nhinRot *= 0.3; p.dy -= 3 * Math.abs(S(ta * 6)) * k; p.rot += 3 * S(ta * 3) * k; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = { ...p.tay[t], c: [s * 45, -22 - s * 8 * S(ta * 6) * k], nghi: false } }
  Object.assign(CANH, {
    丢: {
      lon: 4.9, dat: 906, D: 9, ROI: 2.55,
      vai: { cay: CAY_VI(4.9), muc: { ai: 'muctinh', x: 300, them: ['aomau nghe', 'mieng -37:1.5 0.7 hau 8.5 0', 'maHong 0.8 8.6 #ee7f92'], cuoi: { x: XA[0], y: XA[1] } }, vi: { ai: 'cavi', x: VX, y: VY, lon: SV / 4.9, rieng: 1 } },
      dien: ['0.6 muc mat vui 8', '3.1 vi mat hoang 0.7', '3.85 vi mat long 4.8'],
      sua(the, ta, vai) {
        const p = the.muc, v = the.vi, R = this.ROI, r = buoc(vai, the, 'muc', ta, [[0.4, 300], [2.7, 490], [7.3, ...XA], [99, ...XA]], { dai: 26 }); thongTha(p, ta, 1)
        // Ví tuột khỏi túi, rơi, nảy hai cái, rồi nhảy tưng tưng nhìn theo.
        const u = kep((ta - R) / 0.4), s = vai.vi.m.s, z = tron(0.62, 1, u); v.hien = ta > R && ta < this.D - 0.05 ? z : 0; v.dx = (tron(364, VX, u) - VX) / s; v.dy = (tron(846, VY, u * u) - VY) / s; v.dat = u; v.rot = -30 * (1 - u) + 14 * rung(ta, R + 0.42, 15, 4); v.dy -= 24 * xung(ta, R + 0.42, R + 0.74) + 9 * xung(ta, R + 0.74, R + 0.94); v.q += 0.16 * rung(ta, R + 0.42, 22, 6)
        for (let t0 = 4.3; t0 < 8; t0 += 0.9) v.dy -= 26 * xung(ta, t0, t0 + 0.4); v.nhinRot = 0; if (ta > 3.2) { v.gx = 0.9; v.gy = -0.35 }
        const xem = ta > R + 0.2 && ta < 5; the.cay.nhinRot = 0; ngo(vai, the, 'cay', xem ? [VX, 900] : [r.X, 600]); if (ta > R + 0.35 && ta < 3.7) the.cay.mat = 'tron'
      },
      dung(x) {
        const dat = nenPho(x, ['cay', 'muc', 'vi']), m = x.vai.muc.m, g = el(x.truoc, 'g'), nd = nhayNguoi(x, 'vi', this.ROI + 0.7, 8.7), R = this.ROI, D = this.D, tui = el(null, 'g'); m.g.after(tui)
        const vTui = viTien + mien(viD, VI, vienGiay(5)) + viTrong + cham(-24, -38, 9, M.trang) + cham(10, -38, 9, M.trang)
        return (ta, the, { hien }) => {
          dat(hien); nd(ta); const ra = len(ta, 0.9, 1.6), h = Math.min(1, hien); DO_CANH.theo(tui, m, the.muc, ta, D)
          viet(tui, h < 0.05 ? '' : G(-21, -19, 0, h * 0.92, (ta < R ? G(-1 - 5 * ra, 5 - 15 * ra, -8 - 22 * ra + 5 * S(ta * 9) * ra, 0.29, vTui) : '') + mien(goc([[-14, -8, 3], [13, -8, 3], [12, 10, 4], [0, 13, 4], [-12, 10, 4]]), '#b57c1f', vienGiay(1.6)) + vach('M-10-4H9', '#f0c063', 1.6)))
          viet(g, toe(VX, VY - 8, (ta - R - 0.4) / 0.32, { n: 7, r: 70, d: 40, g0: 180, g1: 360, w: 11 }) + bui(VX, VY, (ta - R - 0.4) / 0.6, 1.3, 0, '#efe3c4') + huytSao(m, the.muc, ta, 0.8, 7.4))
        }
      },
    },
    拾: {
      lon: 4.9, dat: 906, D: 9.6, CHAM: 1.95, TRAO: 5.75,
      vai: { cay: CAY_VI(4.9), ban: { ai: 'muctinh', x: 706, y: XA[1], lon: XA[2], them: ['aomau nghe', 'mieng -37:1.5 0.6 hau 4.6 0 4.85 ha 5.5 cuoi 6.3 cuoito 9.2 0', 'maHong 6.3 9.2 #ee7f92'] }, muc: { ai: 'muctinh', x: 196, lon: 0.76, them: ['mieng -36:1.2 0.95 hau 1.35 0 3.3 ha 3.7 cuoito 4.1 ha 4.5 cuoito 9.2 0', 'maHong 6.2 9.2 #ee7f92'], cuoi: { x: 352 } }, vi: { ai: 'cavi', x: VX, y: VY, lon: SV / 4.9, cuoi: { x: 588, y: 904 } } },
      dien: ['0.3 vi mat long 1.2', '0.6 ban mat vui 3.9', '0.95 muc mat tron 0.5', '2.7 muc mat vui 0.6', '2.5 vi mat vui 1.5', '4.75 ban mat tron 0.9', '6.2 ban mat vui 2.8', '6.2 muc mat vui 2.8', '6 vi mat vui 3'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.ban, v = the.vi, A = this.CHAM, B = this.TRAO, r = buoc(vai, the, 'muc', ta, [[0.3, 196], [1, 190], [3.45, 190], [4.75, 352], [99, 352]], { dai: 34, nhanh: ta > 3 ? 1 : 0 }); buoc(vai, the, 'ban', ta, [[0.3, 706, XA[1], 1], [3.9, 858, 850, 0.8], [4.75, 858, 850, 0.8], [5.5, 812, 866, 0.86], [99, 812, 866, 0.86]], { dai: 26 }); thongTha(q, ta, 1 - len(ta, 3.9, 0.3)); p.nhinRot *= 0.3; the.cay.nhinRot = 0
        // Cúi hẳn xuống, chạm vào ví, nhấc lên ngang bụng, ngó quanh, thấy người đánh rơi.
        const cui = khoang(ta, 1.35, 2.65, 0.4); p.rot += 12 * cui; p.q += 0.06 * cui; if (cui > 0) { const g = p.rot * RAD, c = C(g), s = S(g); p.chan = (i, [a, b]) => [a * c + b * s, b * c - a * s] }
        const cam = [r.X + 170, 802 - 10 * Math.abs(S(ta * 9)) * r.dang], nhan = [588, 836], P = ta < A + 0.1 ? [VX, VY - 76] : ta < B ? khoa(ta, [[A + 0.1, [VX, VY - 76]], [2.75, cam], [B - 0.35, cam], [B - 0.05, [548, 800]]]) : khoa(ta, [[B, [548, 800]], [B + 0.5, nhan]]), k = tron(1, 0.76, len(ta, 2.1, 0.6)); this.P = P
        const s = vai.vi.m.s, nhay1 = 14 * xung(ta, 7, 7.35) + 14 * xung(ta, 7.4, 7.75); v.hien *= k; v.nhinRot = 0; v.rot = 8 * S(ta * 9) * r.dang * len(ta, 3, 0.3) - 10 * khoang(ta, A, 2.7, 0.3); v.dx = (P[0] - VX) / s; v.dy = (P[1] + 76 * k - nhay1 - VY) / s; v.dat = 1 - len(ta, A + 0.1, 0.1); if (ta < 3) ngo(vai, the, 'vi', [r.X, 500]); else ngo(vai, the, 'vi', [900, 600])
        tayToi(vai, the, 'muc', 'P', [P[0] - 72 * k, P[1] + 22 * k], khoang(ta, 1.5, B + 0.25, 0.3), { k: 0.7, dai: 36 }); tay(p, 'T', [-50, -92 + 9 * S(ta * 15)], khoang(ta, 3.3, 5, 0.25), { k: 1, dai: 58 })
        ngo(vai, the, 'muc', ta < 2.9 ? P : [vai.ban.m.x + q.dx * vai.ban.m.s, 640], khoang(ta, 0.9, 9, 0.2)); p.dy -= 9 * xung(ta, 0.95, 1.25)
        // Bạn nghe gọi, giật mình quay lại, nhận ví, nhảy cẫng.
        q.dy -= 12 * xung(ta, 4.75, 5.05) + nhay1 / vai.ban.m.s * 1.2; if (ta > 4.6) ngo(vai, the, 'ban', P, len(ta, 4.6, 0.2)); tayToi(vai, the, 'ban', 'T', [P[0] + 80 * k, P[1] + 20 * k], len(ta, B - 0.4, 0.35) * (1 - len(ta, 9.2, 0.3)), { k: 0.8, dai: 36, tr: 1 }); tay(q, 'P', [40, -94 + 9 * S(ta * 13)], khoang(ta, B + 0.7, 8.9, 0.3), { dai: 58 }); q.rot -= 5 * khoang(ta, B - 0.4, B + 0.4, 0.25)
        ngo(vai, the, 'cay', ta < 2.6 ? [VX, 900] : [r.X, 700]); tay(p, 'T', [-48, -90 + 9 * S(ta * 12)], khoang(ta, 6.7, 8.9, 0.3), { k: 1, dai: 58 })
      },
      dung(x) {
        const dat = nenPho(x, ['cay', 'muc', 'ban', 'vi']), g = el(x.truoc, 'g'), tm = deTay(x, 'muc', null, x.truoc, 'P'), tb = deTay(x, 'ban', null), A = this.CHAM, B = this.TRAO, D = this.D
        return (ta, the, { hien }) => {
          dat(hien); tm(ta, the, D, ta > 1.6 && ta < B + 0.2 ? 1 : 0); tb(ta, the, D, ta > B - 0.3 && ta < D - 0.35 ? 1 : 0)
          const gt = (X, Y, k, c) => (k > 0.01 ? G(X, Y, 0, nay(k), so(0, 0, c, 130, M.son, vienGiay(10))) : ''), dm = x.vai.muc.m.raSan(the.muc, [0, -124]), db = x.vai.ban.m.raSan(the.ban, [0, -124])
          viet(g, gt(dm[0] + 8, dm[1] - 74, khoang(ta, 0.95, 1.6, 0.2), '!') + toe(VX - 62, VY - 84, (ta - A) / 0.32, { n: 6, r: 30, d: 34, w: 10 }) + (ta < 4.6 ? huytSao(x.vai.ban.m, the.ban, ta, 0.8, 3.2) : '') + gt(db[0], db[1] - 70, khoang(ta, 4.75, 5.4, 0.2), '!'))
        }
      },
    },
  })

  /* ================= Mẻ 2: 斗 战 争 偷 抢 守 劝 慰 谢 ================= */
  {
    const { datChan } = DO_CANH.tien, { vetGio } = DO_CANH.dt
    /* Như G nhưng hình đứng trước: (x, y, hình, góc, cỡ). */
    const H = (x, y, s, g = 0, k = 1) => G(x, y, g, k, s)
    const VN = vienGiay(9), THEP = '#cfd8d8', DA = '#8f9592', DA_DAM = '#70766f'
    const nen = (cha, mau) => { const e = el(cha, 'rect', { x: -60, y: -60, width: 1144, height: 1144, fill: mau }); return (k) => { e.style.opacity = f(kep(k) * 100) / 100 } }
    const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => viet(g, s) }
    const san = (m, p, c) => m.raSan(p, c)
    const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
    const bon = (x, y, r, k = 1, mau = VANG) => (k > 0.01 ? H(x, y, goc([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const a = (i * PI) / 5 - PI / 2, d = i % 2 ? r * 0.46 : r; return [C(a) * d, S(a) * d, 2] })) ? mien(goc([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const a = (i * PI) / 5 - PI / 2, d = i % 2 ? r * 0.46 : r; return [C(a) * d, S(a) * d, 2] })), mau) : '', 0, k) : '')
    /* Tua vẽ riêng (đường tim đi qua các điểm trên sân), đè lên đồ, có viền giấy. */
    const qua = (Q, n = 9) => { const P = [Q[0]]; for (let i = 0; i < Q.length - 1; i++) { const a = Q[i - 1] ?? Q[i], b = Q[i], c = Q[i + 1], d = Q[i + 2] ?? c; for (let j = 1; j <= n; j++) { const u = j / n; P.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u))) } } return P }
    const tua = (Q, k = 1, w = [26, 15]) => {
      if (k < 0.04) return ''
      const P = qua(Q), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
      const het = L.at(-1) * Math.min(1, k), Qs = P.filter((_, i) => L[i] <= het), T = [], R = []
      if (Qs.length < 2) return ''
      Qs.forEach((q, i) => { const a = Qs[Math.max(0, i - 1)], b = Qs[Math.min(Qs.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / h, ty = (b[1] - a[1]) / h, W = tron(w[0], w[1], L[i] / (het || 1)); T.push([q[0] - ty * W, q[1] + tx * W]); R.push([q[0] + ty * W, q[1] - tx * W]) })
      const d = 'M' + [...T, ...R.reverse()].map(([a, b]) => `${f(a)} ${f(b)}`).join('L') + 'Z', dau = (q, r, mau, them = '') => cham(f(q[0]), f(q[1]), r, mau, them)
      const vien = `stroke="${GIAY}" stroke-width="12" stroke-linejoin="round"`
      return mien(d, GIAY, vien) + dau(Qs.at(-1), w[1] + 6, GIAY) + mien(d, 'var(--muc)') + dau(Qs.at(-1), w[1], 'var(--muc)') + dau(Qs[0], w[0], 'var(--muc)')
    }
    const giauTay = (p, ...l) => { for (const t of l) p.tay[t] = { c: [phia(t) * 14, -38], k: 0.1, dai: 1, nghi: false } }
    const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, ...o }, u) }

    Object.assign(DO_THEM, {
      /** Mũ sắt có chỏm màu: 'musat son'. */
      musat: (k, mau = 'son') => [{ lop: 'truoc', thu: 1, goc: [0, -96], lac: 0.3, vien: 1, ve: mien(outline([[-4, -122, 0.5], [-7, -138], [2, -146], [12, -136], [6, -122, 0.5]]), M[mau]) + mien(outline([[-25, -90, 0.4], [-23, -108], [-12, -121], [0, -125], [12, -121], [23, -108], [25, -90, 0.4]]), DA) + mien('M-31-94Q0-102 31-94L30-86Q0-94-30-86Z', DA_DAM) }],
    })

    /* ---------- 斗 ---------- */
    const buiVe = (cx, cy, k, t) => {
      if (k <= 0.01) return ''
      const P = [[0, 0, 210], [-190, 30, 112], [190, 36, 116], [-135, -112, 122], [8, -160, 128], [145, -104, 120], [-92, 128, 112], [96, 130, 116], [-4, 150, 100]]
      const Q = P.map(([x, y, r], i) => [f(x + 9 * S(t * 9 + i * 2)), f(y + 9 * C(t * 8 + i * 3)), f(r * (1 + 0.07 * S(t * 11 + i * 1.7)))])
      const xoay = (x, y, r, a) => net(`M${f(x + C(a) * r)} ${f(y + S(a) * r)}A${r} ${r} 0 0 1 ${f(x + C(a + 1.7) * r)} ${f(y + S(a + 1.7) * r)}`, '#c3ad80', 13)
      return `<g transform="translate(${f(cx)} ${f(cy)}) scale(${k.toFixed(3)})">${Q.map(([x, y, r]) => cham(x, y, r + 11, '#c3ad80')).join('')}${Q.map(([x, y, r]) => cham(x, y, r, '#f3e9d0')).join('')}${xoay(-80, -20, 92, t * 6) + xoay(96, 30, 70, t * 6 + 2.6) + xoay(-10, 80, 56, t * 6 + 4.4)}</g>`
    }
    /** Những thứ thò ra khỏi đám bụi: gốc ở (0, 0), chĩa sang phải. */
    const THO = {
      tua: (t) => net(`M0 0C40-10 62 ${f(18 * S(t * 14))} 96-26`, M.muc, 36),
      chan: () => net('M0 0Q34 6 56-6M0 34Q30 48 54 44', M.muc, 34),
      sao: () => bon(52, 0, 44),
      giayD: () => net('M0 0H26', M.muc, 30) + mien(outline([[20, -28], [52, -32], [74, -6], [98, 2], [104, 24, 0.6], [22, 26, 0.6]]), M.son, VN) + net('M24 18H100', M.trang, 9),
      giayX: () => net('M0 0H26', M.muc, 30) + mien(outline([[20, -28], [52, -32], [74, -6], [98, 2], [104, 24, 0.6], [22, 26, 0.6]]), M.cham, VN) + net('M24 18H100', M.trang, 9),
      aoD: (t) => net(`M0 0Q46 ${f(-20 + 10 * S(t * 12))} 80 4`, M.muc, 38) + net('M14 -5L40 -10', M.son, 42),
      aoX: (t) => net(`M0 0Q46 ${f(20 + 10 * S(t * 12))} 80 -4`, M.muc, 38) + net('M14 5L40 10', M.cham, 42),
    }
    const NHIP = [['aoD', -160], ['chan', 25], ['sao', -75], ['giayX', -18], ['aoX', 200], ['tua', -115], ['sao', 160], ['giayD', 208], ['aoX', -40], ['chan', 150], ['sao', -105], ['tua', -5], ['aoD', 30], ['giayX', -150]]
    const thoRa = (cx, cy, t, tu) => { let s = ''; for (let j = 0; j < 4; j++) { const q = (t - tu) / 0.42 + j / 4, i = Math.floor(q), u = q - i, [ten, g] = NHIP[(((i * 3 + j * 4) % NHIP.length) + NHIP.length) % NHIP.length], a = (g + (i % 3) * 14) * RAD, k = S(kep(u) * PI); s += H(cx + C(a) * (232 + 44 * k), cy + S(a) * (196 + 36 * k), THO[ten](t), (a / RAD), 0.35 + 0.65 * nay(kep(k * 1.4))) } return s }
    const matLo = (x, y) => [-1, 1].map((s) => cham(f(x + s * 30), f(y), 27, M.trang) + cham(f(x + s * 24), f(y + 4), 13, M.muc) + net(`M${f(x + s * 54)} ${f(y - 34)}L${f(x + s * 8)} ${f(y - 18)}`, M.muc, 11)).join('')

    Object.assign(CANH, {
      斗: {
        lon: 4.4, dat: 872, D: 8.6,
        vai: { do: { ai: 'muctinh', x: 300, them: ['aomau son', 'mieng .9 rang 1.5 0 3.6 ngang 4.45 0 6 meo'] }, xanh: { ai: 'muctinh', x: 724, them: ['aomau cham', 'mieng .9 rang 1.5 0 3.6 ngang 4.45 0 6 meo'] } },
        dien: ['0.35 do nhin phai', '0.35 xanh nhin trai', '0.45 do mat gian 1.1', '0.45 xanh mat gian 1.1', '3.5 do nhin ta', '3.5 xanh nhin ta', '3.55 do mat tron 0.8', '3.55 xanh mat tron 0.8', '4.4 do mat gian 0.5', '4.4 xanh mat gian 0.5', '5.95 do mat xoay 2.7', '5.95 xanh mat xoay 2.7'],
        sua(the, ta, vai) {
          const vao = len(ta, 0.55, 0.5), lao = len(ta, 1.36, 0.2), om = ta > 3.45 && ta < 4.62, nam = ta >= 5.9
          for (const [ten, s] of [['do', 1], ['xanh', -1]]) {
            const p = the[ten], X0 = 512 - s * 212
            let X = tron(X0, 512 - s * 176, vao), dang = xung(ta, 0.55, 1.05)
            if (ta >= 1.36) X = tron(512 - s * 176, 512 - s * 60, lao)
            if (om) X = 512 - s * 134; if (ta >= 4.48 && ta < 5.9) X = tron(512 - s * 134, 512 - s * 50, len(ta, 4.48, 0.18))
            if (nam) X = 512 + s * 24
            datChan(vai, the, ten, X, 872, X * 1, dang)
            p.rot += s * 10 * vao * (1 - lao); p.dx += 1.1 * khoang(ta, 0.9, 1.3, 0.1) * S(ta * 44 + s); p.q += 0.12 * xung(ta, 1.08, 1.42)
            if (ta >= 1.36 && ta < 3.45) p.rot += s * 22 * lao
            p.mo = ta >= 1.56 && ta < 3.45 ? 0 : ta >= 4.62 && ta < 5.9 ? 0 : 1
            if (om) { p.rot += s * 7; p.q += 0.04 * rung(ta, 3.5, 20, 5); p.dy -= 2 * xung(ta, 3.5, 3.8); giauTay(p, s > 0 ? 'P' : 'T') }
            if (nam) { const u = len(ta, 5.9, 0.3); p.hien *= 0.95; p.rot = -s * 74; p.nhinRot = 0; p.dx = 0; p.dy = -31 - 20 * (1 - u) + 1.2 * S(ta * 3 + s); p.q = 0.03 * S(ta * 3.4 + s); p.dat = 0
              buong(p, 'T', [-44, -16], 1, { k: 0.3 }); buong(p, 'P', [44, -16], 1, { k: 0.3 }) }
          }
        },
        dung(x) {
          const dat = matDat(x, 868), ve = lop(x), sau = lop(x, x.nam)
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h); let s = '', n = ''
            const dot = (a, b) => Math.min(nay(kep((ta - a) / 0.28)), 1 + 0.3 * muot((ta - b) / 0.3)) * (ta > a ? 1 - muot((ta - b) / 0.3) : 0)
            for (const [a, b] of [[1.38, 3.4], [4.5, 5.86]]) { const k = Math.min(nay(kep((ta - a) / 0.3)), 1) * (1 - muot((ta - b) / 0.2)); if (ta > a && k > 0.01) { const cx = 512 + 62 * S((ta - a) * 3.6) * len(ta, a, 0.5), cy = 646 - 26 * Math.abs(S((ta - a) * 7)); s += buiVe(cx, cy, k, ta) + thoRa(cx, cy, ta, a) + (((ta - a) % 1.1) > 0.55 && ta > a + 0.35 && ta < b - 0.1 ? matLo(cx + 40 * S(ta * 2), cy - 40) : '') } }
            /* Bụi hé: hai nửa dạt ra rồi tan */
            for (const [a, r] of [[3.4, 1], [5.86, 1.25]]) { const u = (ta - a) / 0.55; if (u > 0 && u < 1) for (let i = 0; i < 9; i++) { const g = (i / 9) * 2 * PI + 0.3, d = 260 + 170 * r * muot(u * 0.9); n += cham(f(512 + C(g) * d), f(660 + S(g) * d * 0.62), f(92 * (1 - u)), '#f3e9d0', `stroke="#c3ad80" stroke-width="${f(10 * (1 - u))}"`) } }
            const om = khoang(ta, 3.55, 4.5, 0.15)
            if (om > 0.01) {
              for (const [ten, k] of [['do', 1], ['xanh', -1]]) { const m = x.vai[ten].m, p = the[ten], A = san(m, p, [k * 22, -34]), B = san(x.vai[k > 0 ? 'xanh' : 'do'].m, the[k > 0 ? 'xanh' : 'do'], [k * 10, k > 0 ? -16 : -28]); s += tua([A, [(A[0] + B[0]) / 2, Math.max(A[1], B[1]) + 26], B], om)
                const [a, b] = san(m, p, [-k * 20, -39]), [c, d] = san(m, p, [-k * 30, -84]); s += H(a, b, E(0, 0, 25, 13, '#e2736a'), 0, om) + H(c, d + 14 * len(ta, 3.6, 0.6), mien('M0-22Q14 0 14 8A14 14 0 0 1-14 8Q-14 0 0-22Z', '#8cc3e8', VN), 0, om * 1.3) }
            }
            const kq = nay(kep((ta - 6.15) / 0.3))
            if (ta > 6.1) {
              for (const [ten, k] of [['do', 1], ['xanh', -1]]) { const m = x.vai[ten].m, p = the[ten], bang = (c, g, c2) => { const [X, Y] = san(m, p, c); return H(X, Y, hop(-44, -15, 44, 15, 13, '#e8c08c', VN) + hop(-14, -13, 14, 13, 4, '#f7ead0'), g, kq * c2) }
                s += bang([k * 16, -88], 35 * k - p.rot, 1) + bang([-k * 16, -88], -40 * k - p.rot, 0) + bang([k * 6, -18], p.rot + 60, 0.9)
                const [a, b] = san(m, p, [0, -112]); for (let i = 0; i < 3; i++) { const g = ta * 3.2 + (i * 2 * PI) / 3 + k; s += bon(a + C(g) * 70, b - 30 + S(g) * 28, 26, kq) } }
            }
            ve(mo(h, s)); sau(mo(h, n))
          }
        },
      },
    })

    /* ---------- 战 ---------- */
    const TUONG_Y = 752
    const tuong = (x0, co) => {
      const x1 = x0 + 360
      let s = hop(x0, TUONG_Y, x1, 948, 8, DA, VN) + [[0, 44], [160, 198], [316, 360]].map(([a, b]) => hop(x0 + a, TUONG_Y - 40, x0 + b, TUONG_Y + 8, 7, DA)).join('')
      for (let h = 0; h < 4; h++) { const y = TUONG_Y + 26 + h * 46; s += net(`M${x0 + 8} ${y}H${x1 - 8}`, DA_DAM, 6); for (let v = (h % 2 ? 40 : 96); v < 350; v += 112) s += net(`M${x0 + v} ${y}v40`, DA_DAM, 6) }
      return s + mien(goc([[x0 + 144, 948, 1], [x0 + 144, 896, 1], [x0 + 180, 868, 16], [x0 + 216, 896, 1], [x0 + 216, 948, 1]]), GO_DAM) + cham(x0 + 180, TUONG_Y + 66, 17, co)
    }
    const coBay = (cx, y, chieu, mau, t) => { const P = [], Q = []; for (let i = 0; i <= 8; i++) { const u = i / 8, X = cx + chieu * u * 190, lac = 16 * u * S(u * 6 - t * 8); P.push(`${f(X)} ${f(y + lac)}`); Q.unshift(`${f(X)} ${f(y + 112 - 18 * u + lac)}`) } return net(`M${cx} ${TUONG_Y}V${f(y - 12)}`, GO_DAM, 17) + cham(cx, f(y - 16), 15, VANG) + mien(`M${P.join('L')}L${Q.join('L')}Z`, mau, VN) }
    /** Một cục mực đang bay: đầu ở (0, 0), đuôi phía sau theo hướng g. */
    const cucMuc = (X, Y, g, r = 27) => H(X, Y, mien(outline([[r, 0], [r * 0.5, r * 0.85], [-r * 0.6, r * 0.8], [-r * 2.3, 0, 0.3], [-r * 0.6, -r * 0.8], [r * 0.5, -r * 0.85]]), M.muc, VN) + cham(-r * 2.7, 3, r * 0.22, M.muc), g)
    const bepMuc = (X, Y, k, i, r = 40) => H(X, Y, mien(outline(Array.from({ length: 16 }, (_, j) => { const a = (j / 16) * 2 * PI, d = j % 2 ? r * 0.72 : r * (1.15 + 0.3 * S(j * 2.7 + i)); return [C(a) * d, S(a) * d * 0.9, 1] })), M.muc) + net(`M-9 ${r * 0.5}v${f(20 + 10 * S(i))}M14 ${r * 0.4}v${f(12 + 6 * C(i))}`, M.muc, 10), 0, k)
    /* Đạn: [giây bắn, người bắn, đích X, đích Y] */
    const DAN = [[1.05, 'd2', 690, 812], [1.7, 'x1', 318, 800], [2.3, 'd1', 850, 800], [2.75, 'x2', 130, 826], [3.15, 'd2', 930, 850], [3.45, 'x1', 236, 866], [3.75, 'd1', 744, 874], [4.0, 'x2', 366, 846], [4.2, 'd2', 802, 858], [4.4, 'x1', 84, 888], [4.6, 'd1', 952, 782], [4.78, 'x2', 250, 778], [4.95, 'd2', 660, 896]]
    const CHO = { d1: 140, d2: 318, x1: 706, x2: 884 }, CUOI = [5.95, 7.05]

    Object.assign(CANH, {
      战: {
        lon: 3.25, dat: 884, D: 9.1,
        vai: Object.fromEntries(Object.entries(CHO).map(([ten, X]) => [ten, { ai: 'muctinh', x: X, y: 808, them: [`musat ${ten[0] === 'd' ? 'son' : 'cham'}`, `aomau ${ten[0] === 'd' ? 'son' : 'cham'}`] }])),
        dien: ['0.3 d1 nhin phai', '0.3 d2 nhin phai', '0.3 x1 nhin trai', '0.3 x2 nhin trai', '0.6 d1 mat gian 4.6', '0.6 d2 mat gian 4.6', '0.6 x1 mat gian 4.6', '0.6 x2 mat gian 4.6', '5.75 d1 mat tron 1.2', '5.75 d2 mat tron 1.2', '5.75 x1 mat tron 1.25', '5.75 x2 mat tron 1.2', '7.05 x1 mat xoay 2', '7.15 d1 mat vui 1.8', '7.15 d2 mat vui 1.8', '7.3 x2 nhin trai'],
        sua(the, ta, vai) {
          for (const ten in CHO) {
            const p = the[ten], s = ten[0] === 'd' ? 1 : -1, tay = s > 0 ? 'P' : 'T'; p.dat = 0; buong(p, s > 0 ? 'T' : 'P', [-s * 24, -16], 1, { k: 0.3 })
            for (const [t0, ai] of DAN) if (ai === ten) { const nga = khoang(ta, t0 - 0.34, t0 + 0.02, 0.16), vung = khoang(ta, t0 - 0.02, t0 + 0.3, 0.1); buong(p, tay, [-s * 12, -108], nga, { k: 0.5 }); buong(p, tay, [s * 52, -84], vung, { k: 0.4 }); p.rot += s * (-6 * nga + 9 * vung) }
            if (ten === 'd2') { const nga = khoang(ta, CUOI[0] - 0.34, CUOI[0] + 0.02, 0.16), vung = khoang(ta, CUOI[0], CUOI[0] + 0.35, 0.1); buong(p, tay, [-12, -108], nga, { k: 0.5 }); buong(p, tay, [52, -84], vung) }
            /* Đối phương bắn trúng tường mình thì thụp xuống. */
            for (const [t0, ai, X] of DAN) if (ai[0] !== ten[0] && Math.abs(X - CHO[ten]) < 150) p.dy += 9 * xung(ta, t0 + 0.72, t0 + 1.12)
            p.dy += 17 * khoang(ta, 5.4, 5.85, 0.2)
            const ngo = khoang(ta, 5.85, 6.7, 0.25); p.gx = tron(p.gx, s * (ta < 6.3 ? -0.4 : 1.1), ngo)
            if (ten === 'x1') { p.dy += 13 * rung(ta, CUOI[1], 17, 2.6) + 8 * len(ta, CUOI[1], 0.2); p.rot += 9 * rung(ta, CUOI[1], 11, 1.8) } else p.dy -= 4 * khoang(ta, 7.3, 9, 0.2) * Math.abs(S(ta * 6))
          }
        },
        dung(x) {
          const dat = matDat(x, 902), ve = lop(x), sau = lop(x, x.sau)
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h); const keo = 700 * (1 - h)
            let s = `<g transform="translate(0 ${f(keo * 0.5)})">${tuong(36, M.son) + tuong(628, M.cham)}</g>`, bay = ''
            const len1 = len(ta, 0.45, 0.6), cy = tron(640, 292, len1)
            sau(mo(h, coBay(66, cy, 1, M.son, ta) + coBay(958, cy, -1, M.cham, ta)))
            DAN.forEach(([t0, ai, X, Y], i) => {
              const s0 = ai[0] === 'd' ? 1 : -1, A = [CHO[ai] + s0 * 90, 630], u = (ta - t0) / 0.9, P = (v) => [tron(A[0], X, v), tron(A[1], Y, v) - 4 * 240 * v * (1 - v)]
              if (u > 0 && u < 1) { const [a, b] = P(u), [c, d] = P(Math.max(0, u - 0.03)); bay += cucMuc(a, b, Math.atan2(b - d, a - c) / RAD) }
              else if (u >= 1) s += bepMuc(X, Y, nay(kep((u - 1) * 3.5)), i) + toe(X, Y, (u - 1) / 0.36, { n: 8, r: 50, d: 40, w: 10 })
            })
            const [a, b] = san(x.vai.x1.m, the.x1, [-3, -124]), u = (ta - CUOI[0]) / (CUOI[1] - CUOI[0]), A = [CHO.d2 + 90, 630]
            if (u > 0 && u < 1) { const P = (v) => [tron(A[0], a, v), tron(A[1], b, v) - 4 * 330 * v * (1 - v)], [c, d] = P(u), [e, g] = P(Math.max(0, u - 0.03)); bay += cucMuc(c, d, Math.atan2(d - g, c - e) / RAD, 32) }
            else if (u >= 1) { bay += bepMuc(a, b + 4, nay(kep((ta - CUOI[1]) * 4)), 5, 36) + toe(a, b - 8, (ta - CUOI[1]) / 0.45, { n: 9, r: 70, d: 66, w: 14, mau: VANG })
              for (let i = 0; i < 2; i++) { const v = ((ta - CUOI[1]) * 1.3 + i * 0.5) % 1; if (ta < 8.5) for (const k of [-1, 1]) bay += `<g opacity="${f((1 - v) * 10) / 10}">${net(`M${f(a + k * (58 + 60 * v))} ${f(b - 26)}q${k * 18} 28 0 56`, VANG, 10)}</g>` } }
            ve(mo(h, s + bay))
          }
        },
      },
    })

    /* ---------- 争 ---------- */
    const GAU = '#b9783f', GAU_DAM = '#94592c', GAU_NHAT = '#ecd0a0'
    const gau = (cx, cy, d, o = {}) => {
      const { lid = 0.4, liec = 0, nham = 0, tron: oTron = 0, nghieng = 0, tay = 1 } = o
      const P = (s) => [cx + s * (140 + 66 * d) * tay, cy + 22]
      let s = [-1, 1].map((k) => E(cx + k * (58 + 34 * d), cy + 112, 42, 34, GAU, VN) + E(cx + k * (60 + 36 * d), cy + 116, 21, 17, GAU_NHAT)).join('')
      s += [-1, 1].map((k) => { const [X, Y] = P(k); return net(`M${f(cx + k * (50 + 30 * d))} ${f(cy - 24)}Q${f(cx + k * (100 + 56 * d))} ${f(cy - 18 + 8 * d)} ${f(X)} ${f(Y)}`, GIAY, f(62 - 18 * d)) + net(`M${f(cx + k * (50 + 30 * d))} ${f(cy - 24)}Q${f(cx + k * (100 + 56 * d))} ${f(cy - 18 + 8 * d)} ${f(X)} ${f(Y)}`, GAU, f(48 - 18 * d)) + cham(f(X), f(Y), 31, GAU, VN) }).join('')
      s += E(cx, cy + 18, 92 + 62 * d, 116 - 40 * d, GAU, VN) + E(cx, cy + 34, 52 + 36 * d, 72 - 26 * d, GAU_NHAT)
      const hy = cy - 156 + 18 * d, mat = (k) => { const X = cx + k * 37, Y = hy - 14; if (nham) return net(`M${X - 17} ${f(Y - 6 * k)}L${X + 14 * k * -1 + 0} ${f(Y)}L${X - 17} ${f(Y + 6 * k)}`, M.muc, 9); if (nham === 0 && oTron) return cham(X, f(Y), 24, M.trang, VN) + cham(X, f(Y), 9, M.muc); return cham(X, f(Y), 21, M.trang) + cham(f(X + liec * 8), f(Y + 5), 10, M.muc) + mien(`M${X - 22} ${f(Y)}A22 22 0 0 1 ${X + 22} ${f(Y)}L${X + 22} ${f(Y - 22 + 44 * lid)}H${X - 22}Z`, GAU) + net(`M${X - 21} ${f(Y - 22 + 44 * lid)}h42`, M.muc, 7) }
      s += `<g transform="rotate(${f(nghieng)} ${f(cx)} ${f(hy + 90)})">${[-1, 1].map((k) => cham(f(cx + k * 76), f(hy - 72), 36, GAU, VN) + cham(f(cx + k * 76), f(hy - 72), 19, GAU_NHAT)).join('')}${cham(f(cx), f(hy), 98, GAU, VN)}${E(cx, hy + 36, 46, 36, GAU_NHAT)}${E(cx, hy + 20, 18, 13, M.muc)}${net(`M${f(cx)} ${f(hy + 30)}v13M${f(cx - 17)} ${f(hy + 52 - 6 * oTron)}q17 ${f(-9 + 4 * oTron)} 34 0`, M.muc, 7)}${mat(-1)}${mat(1)}</g>`
      return { s, P }
    }
    /* Bốn nhịp giật: [giây, lệch (âm: về bên trái), độ dãn] */
    const GIAT = [[1.1, 0, 0.1], [1.55, -40, 0.42], [1.95, -14, 0.28], [2.4, 40, 0.68], [2.85, 14, 0.5], [3.3, -40, 0.86], [3.75, -14, 0.7], [4.25, 34, 1], [5.3, 18, 1.04]]
    const theGau = (ta) => {
      const lech = khoa(ta, GIAT.map(([t, a]) => [t, a])), d = ta < 5.32 ? khoa(ta, GIAT.map(([t, , a]) => [t, a])) * len(ta, 0.9, 0.25) : 0.22 * rung(ta, 5.32, 18, 4)
      const u = kep((ta - 5.32) / 0.62), cx = ta < 5.32 ? 512 + lech : tron(542, 512, muot(u)), cy = ta < 5.32 ? 742 + 6 * S(ta * 17) * len(ta, 1.2, 0.3) : tron(742, 756, u) - 150 * S(u * PI) - 34 * xung(ta, 5.94, 6.3)
      return { cx, cy, d, lech }
    }

    Object.assign(CANH, {
      争: {
        lon: 3.5, dat: 884, D: 8.6,
        vai: { a: { ai: 'muctinh', x: 196, them: ['aomau luc', 'mieng .9 rang 5.3 ha 6 0 7 cuoito'] }, b: { ai: 'muctinh', x: 828, them: ['aomau cham', 'mieng .9 rang 5.3 ha 6 0 7 cuoito'] } },
        dien: ['0.35 a nhin phai', '0.35 b nhin trai', '0.4 a mat vui 0.7', '0.4 b mat vui 0.7', '1.2 a mat chat 4.1', '1.2 b mat chat 4.1', '5.35 a mat tron 0.7', '5.35 b mat tron 0.7', '6.1 a nhin b', '6.1 b nhin a', '6.95 a nhin phai', '6.95 b nhin trai', '7 a mat gian 1.6', '7 b mat gian 1.6'],
        sua(the, ta, vai) {
          const { cx, d } = theGau(ta), nam = len(ta, 0.55, 0.4), tha = len(ta, 5.32, 0.25), lai = len(ta, 7.05, 0.3)
          for (const [ten, k] of [['a', -1], ['b', 1]]) {
            const p = the[ten], tayT = k < 0 ? 'P' : 'T', tayS = k < 0 ? 'T' : 'P'
            let X = ta < 5.32 ? cx + k * (140 + 66 * d + 104) : tron(512 + k * 260 + 30, 512 + k * 322, muot((ta - 5.32) / 0.3))
            if (ta < 0.9) X = tron(512 + k * 316, X, len(ta, 0.55, 0.35))
            X = tron(X, 512 + k * 292, lai)
            datChan(vai, the, ten, X, 884, X, Math.max(xung(ta, 0.55, 0.95), xung(ta, 7.05, 7.35)))
            const keo = len(ta, 1.1, 0.3) * (1 - tha)
            p.rot += k * (9 * keo + 9 * xung(ta, 5.32, 6)) - k * 12 * lai; p.q += 0.05 * keo * S(ta * 14 + k) + 0.1 * xung(ta, 6.85, 7.1) - 0.04 * lai; p.dx += 0.9 * keo * S(ta * 41 + k)
            const [gx, gy] = [theGau(ta).cx + k * (140 + 66 * theGau(ta).d), theGau(ta).cy + 22]
            const giu = nam * (1 - tha); tayToi(vai, the, ten, tayT, [gx + k * -16, gy + 4], Math.max(giu, lai), { k: 0.25, tr: 1 })
            tayToi(vai, the, ten, tayS, [gx + k * 12, gy + 30], giu * 0, { k: 0.5 })
            buong(p, tayS, [k * 30, -16], keo, { k: 0.3 })
            if (lai > 0) buong(p, tayS, [-k * 30, -74], lai)
          }
        },
        dung(x) {
          const dat = matDat(x, 880), ve = lop(x, x.nam), ta2 = deTay(x, 'a', null, x.truoc, 'P'), tb2 = deTay(x, 'b', null, x.truoc, 'T'), tren = lop(x)
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h); const { cx, cy, d, lech } = theGau(ta)
            const q = gau(cx, cy, d, { lid: 0.34 + 0.24 * kep(d) - 0.1 * len(ta, 6.2, 0.3), liec: ta < 1 ? 0 : ta < 5.3 ? kep(lech / 28 + 1) * 2 - 1 : ta < 7 ? (ta < 6.6 ? -1 : 1) : 0, nham: ta > 7.35 ? 1 : 0, tron: ta > 5.35 && ta < 5.95 ? 1 : 0, nghieng: ta < 5.3 ? lech * 0.17 : 0 })
            ve(mo(h, q.s))
            const k = h > 0.5 && ((ta > 0.75 && ta < 5.36) || ta > 7.2) ? 1 : 0; ta2(ta, the, this.D, k); tb2(ta, the, this.D, k)
            tren(mo(h, toe(q.P(-1)[0] - 30, 764, (ta - 5.3) / 0.4, { n: 7, r: 36, d: 40, w: 11 }) + toe(q.P(1)[0] + 30, 764, (ta - 5.3) / 0.4, { n: 7, r: 36, d: 40, w: 11 }) + toe(512, 884, (ta - 5.94) / 0.35, { n: 5, r: 120, d: 60, w: 12, g0: 180, g1: 360 })
              + (ta > 1.2 && ta < 5.3 ? [-1, 1].map((s) => `<g opacity="${f(0.5 + 0.5 * S(ta * 20))}">${net(`M${f(cx + s * 118)} ${f(cy - 76)}l${s * 16} -34M${f(cx + s * 150)} ${f(cy - 58)}l${s * 30} -22`, M.trang, 10)}</g>`).join('') : '')))
          }
        },
      },
    })

    /* ---------- 偷 ---------- */
    const laXanh = (X, Y, g, k) => H(X, Y, mien('M0 0C10-30 40-38 62-30C56-2 30 12 0 0Z', '#6e9a52', VN) + net('M4-2Q30-14 52-24', '#4d7040', 5), g, k)
    Object.assign(CANH, {
      偷: {
        lon: 4.65, dat: 902, D: 9.2,
        vai: { nan: { ai: 'muctinh', x: 744, y: 842, lon: 0.9, them: ['aomau cham'] }, vi: { ai: 'cavi', x: 616, y: 806, lon: 0.33 }, trom: { ai: 'tromkeo', x: 184, lon: 0.98, them: ['mieng .7 0 5.8 cuoi'] } },
        dien: ['0.2 nan nhin xuong', '0.2 vi mat ngu 9', '0.4 trom nhin phai', '1.5 trom nhin trai', '1.9 trom nhin phai', '2.62 trom mat tron 0.6', '2.62 trom nhin ta', '3.2 trom nhin vi', '3.3 nan mat vui 1.2', '5.45 trom nhin phai', '6 nan mat vui 3', '7.9 trom nhin ta', '7.9 trom mat vui 1.3'],
        sua(the, ta, vai) {
          const p = the.trom, q = the.nan, v = vai.vi.m
          const X = ta < 2.5 ? khoa(ta, [[0.5, 184], [0.95, 222], [1.4, 260], [1.85, 298], [2.3, 334]]) : ta < 5.4 ? 334 : khoa(ta, [[5.45, 334], [5.95, 306], [6.45, 278], [6.95, 252], [7.5, 226]])
          datChan(vai, the, 'trom', X, 902, X * 1.6, Math.max(khoang(ta, 0.5, 2.3, 0.15), khoang(ta, 5.45, 7.5, 0.15)))
          const nhon = Math.max(khoang(ta, 0.45, 2.45, 0.15), khoang(ta, 5.4, 7.7, 0.15)), buoc1 = Math.abs(S((ta < 3 ? ta - 0.5 : ta - 5.45) * (PI / 0.47)))
          p.dy -= nhon * 15 * buoc1; p.q -= nhon * 0.06 * buoc1
          const rinh = Math.max(nhon, khoang(ta, 2.3, 2.62, 0.1)); buong(p, 'T', [-27, -52 + 4 * buoc1], rinh); buong(p, 'P', [27, -52 - 4 * buoc1], rinh)
          const cay = khoang(ta, 2.6, 3.3, 0.14); buong(p, 'T', [-52, -98], cay, { k: 0.3 }); buong(p, 'P', [52, -104], cay, { k: 0.3 }); p.q -= 0.08 * cay
          if (cay > 0.5) { p.rot = 0; p.dy = 0 }
          q.dat = 0; q.q += 0.03; q.rot -= 1.5 * xung(ta, 2.55, 3.05)
          buong(q, 'T', [-18, -17], 1, { k: 0.5 }); buong(q, 'P', [46, -17], 1, { k: 0.5 })
          /* Cái ví: nằm trong túi, bị rút ra từng nấc, rồi theo tên trộm đi. */
          const rut = khoa(ta, [[3.75, 0], [4.0, 0.22], [4.2, 0.22], [4.45, 0.55], [4.65, 0.55], [4.95, 1]])
          let vx = tron(616, 510, rut), vy = tron(806, 776, rut) - 30 * S(rut * PI)
          const theo = len(ta, 5.4, 0.4); vx = tron(vx, X + 172, theo); vy = tron(vy, 782 + p.dy * 4, theo)
          v.x = vx; v.y = vy; the.vi.rot += 8 * rut * (1 - theo) + (ta > 3.8 && ta < 5 ? 3 * S(ta * 30) * xung((ta - 3.75) % 0.45, 0, 0.25) : 0); the.vi.dat = 0
          const vuon = len(ta, 3.2, 0.45); tayToi(vai, the, 'trom', 'P', [vx - 46, vy - 34], vuon * (1 - cay), { k: 0.15, tr: 1 })
        },
        dung(x) {
          const dat = matDat(x, 898), ghe = lop(x, x.sau), bao = lop(x, x.nam), tn = deTay(x, 'nan', null), tt = deTay(x, 'trom', null, x.truoc, 'P'), ve = lop(x)
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h)
            ghe(mo(h, [604, 884].map((a) => net(`M${a} 500V900`, GO_DAM, 36)).join('') + hop(580, 484, 908, 556, 28, GO, VN) + hop(572, 836, 916, 876, 14, GO, VN) + net('M596 874V904M892 874V904', GO_DAM, 36)))
            const m = x.vai.nan.m, p = the.nan, at = (c) => san(m, p, c), [ax, ay] = at([-19, -34]), [bx, by] = at([48, -34]), [cx, cy] = at([48, 2]), [ex, ey] = at([-19, 2]), [gx, gy] = at([14.5, -32]), [ix, iy] = at([14.5, 3])
            const giay = '#f4f0e4', chu = '#a39d8e'
            const trang = (x0, y0, x1, ky) => { let s = ''; for (let i = 0; i < 4; i++) s += net(`M${f(x0 + 16)} ${f(y0 + 40 + i * 18)}H${f(x1 - 16)}`, chu, 7); return s + net(`M${f(x0 + 16)} ${f(y0 + 19)}H${f(x1 - 30 - ky)}`, M.muc, 12) }
            const lat = kep((ta - 2.55) / 0.45), rong = (bx - gx) * C(lat * PI)
            let s = mien(`M${f(ax)} ${f(ay)}Q${f((ax + gx) / 2)} ${f(ay - 8)} ${f(gx)} ${f(gy)}Q${f((gx + bx) / 2)} ${f(gy - 14)} ${f(bx)} ${f(by)}L${f(cx)} ${f(cy)}L${f(ix)} ${f(iy)}L${f(ex)} ${f(ey)}Z`, giay, VN) + trang(ax, ay, gx, 0) + trang(gx, gy, bx, 12) + net(`M${f(gx)} ${f(gy)}L${f(ix)} ${f(iy)}`, chu, 6)
            if (lat > 0 && lat < 1) s += mien(`M${f(gx)} ${f(gy)}Q${f(gx + rong / 2)} ${f(gy - 46 * S(lat * PI))} ${f(gx + rong)} ${f(by - 24 * S(lat * PI))}L${f(gx + rong)} ${f(cy - 24 * S(lat * PI))}L${f(ix)} ${f(iy)}Z`, M.trang, `stroke="${chu}" stroke-width="5" stroke-linejoin="round"`)
            const [px, py] = at([-30, -13]), tui = H(px - 12, py, hop(-52, -8, 56, 48, 16, '#36507f', `stroke="${GIAY}" stroke-width="7"`) + net('M-42 6H46', '#9fb4da', 6))
            bao(mo(h, tui + s))
            const k = h > 0.5 ? 1 : 0; tn(ta, the, this.D, k); tt(ta, the, this.D, ta > 3.35 ? k : 0)
            const cay = khoang(ta, 2.66, 3.3, 0.12); let v = ''
            if (cay > 0.01) { const tm = x.vai.trom.m, tp = the.trom; for (const [c, g] of [[[-52, -98], -150], [[-52, -98], -80], [[52, -104], -30], [[52, -104], -100], [[0, -118], -90], [[0, -118], -35], [[0, -118], -145]]) { const [a, b] = san(tm, tp, c); v += laXanh(a, b, g, nay(cay)) } }
            const [vx, vy] = [x.vai.vi.m.x, x.vai.vi.m.y]
            for (let i = 0; i < 3; i++) { const u = (ta * 0.6 + i / 3) % 1; if (ta > 0.6 && ta < 8.8) v += `<g opacity="${f(Math.min(1, (1 - u) * 2.4) * 10) / 10}">${so(vx - 10 - 34 * u, vy - 100 - 90 * u, 'z', 34 + 26 * u, M.muc)}</g>` }
            ve(mo(h, v))
          }
        },
      },
    })

    /* ---------- 抢 ---------- */
    const no = (x, y, g, k) => H(x, y, [-1, 1].map((s) => mien(outline([[s * 6, -6, 0.4], [s * 50, -30], [s * 58, 2], [s * 48, 26], [s * 6, 8, 0.4]]), '#d96a8c', VN)).join('') + cham(0, 0, 16, '#b84a6c', VN), g, k)
    const giatNen = (ta) => {
      const chuX = ta < 1.45 ? khoa(ta, [[0.25, 858], [1.25, 690]]) : khoa(ta, [[1.45, 690], [1.8, 650], [2.1, 730], [2.9, 760]])
      const cuopX = ta < 1.45 ? khoa(ta, [[0.95, -190], [1.45, 338]]) : ta < 5.2 ? khoa(ta, [[1.45, 338], [1.8, 286], [2.45, 296], [4.9, 236]]) : khoa(ta, [[5.2, 236], [5.42, 280], [5.62, 236], [5.86, 312], [6.2, 254]])
      return { chuX, cuopX }
    }
    Object.assign(CANH, {
      抢: {
        lon: 3.9, dat: 886, D: 8.9,
        vai: { chu: { ai: 'muctinh', x: 858, them: ['aomau nghe', 'mieng 1.5 ha 2.3 0 2.9 hato 5.1 ha 6.7 cuoito'] }, cuop: { ai: 'tromkeo', x: 112, rieng: 1, them: ['mieng 1.45 cuoi 5.2 ha 6 meo'] }, tui: { ai: 'tuixach', x: 560, y: 846, lon: 0.34 } },
        dien: ['0.3 chu nhin trai', '0.5 chu mat vui 0.7', '1.45 chu mat tron 0.5', '1.0 cuop nhin phai', '1.45 tui mat tron 1', '1.85 chu nhin ta', '3 chu mat gian 2.2', '3 chu nhin cuop', '2.6 cuop nhin trai', '2.5 tui mat lo 2.6', '2.5 tui nhin phai', '4.3 cuop mat vui 0.8', '5.15 tui mat gian 0.8', '5.2 cuop mat tron 0.7', '5.2 cuop nhin phai', '6.2 cuop mat xoay 2.6', '6.7 tui mat vui 2.2', '6.7 chu mat vui 2.2'],
        sua(the, ta, vai) {
          const p = the.chu, q = the.cuop, b = the.tui, bm = vai.tui.m, { chuX, cuopX } = giatNen(ta)
          datChan(vai, the, 'chu', chuX, 886, chuX, khoang(ta, 0.25, 1.25, 0.15))
          datChan(vai, the, 'cuop', cuopX, 886, cuopX * 1.3, Math.max(khoang(ta, 0.95, 1.5, 0.1), khoang(ta, 2.45, 4.95, 0.15)), 42)
          /* Chủ túi quay hai vòng rồi ngã bệt. */
          const u = kep((ta - 1.8) / 1.05)
          if (u > 0 && u < 1) { const a = (u * 4) % 2; p.gx = a < 1 ? tron(0, 6.6, a) : tron(-6.6, 0, a - 1); p.gy = 0; p.nhinRot = 0; p.dy -= 16 * Math.abs(S(u * PI * 4)); p.rot += 9 * S(u * PI * 4); buong(p, 'T', [-52, -66], 1, { k: 0.2 }); buong(p, 'P', [52, -66], 1, { k: 0.2 }) }
          const bet = len(ta, 2.82, 0.22) * (1 - len(ta, 6.55, 0.35)); p.q += 0.17 * bet + 0.12 * rung(ta, 2.9, 17, 4); p.rot += 11 * bet
          const chi = khoang(ta, 3.0, 5.15, 0.25); buong(p, 'T', [-58, -74 + 4 * S(ta * 13)], chi, { k: 0.25, dai: 58 }); buong(p, 'P', [36, -12], bet, { k: 0.5 })
          /* Kẻ cướp chạy rồi bị kéo ngã. */
          const chay = khoang(ta, 0.95, 1.5, 0.1), mang = khoang(ta, 2.4, 5.1, 0.2); q.rot += 16 * chay - 9 * mang; q.dy -= 6 * mang * Math.abs(S(ta * 11))
          const nga = len(ta, 5.9, 0.22); q.rot += -17 * nga; q.q += 0.2 * nga + 0.14 * rung(ta, 6.1, 17, 4); q.dx -= 2 * nga
          q.hien = ta > 0.9 ? 1 : 0
          /* Cái túi. */
          const tayChu = [chuX - 138, 690]
          let bx, by, keo = 0, br = 0
          if (ta < 1.45) { bx = chuX - 142; by = 846 - 6 * Math.abs(S(ta * 9)) * khoang(ta, 0.3, 1.25, 0.2) }
          else if (ta < 1.82) { const w = (ta - 1.45) / 0.37; bx = tron(690 - 142, 478, muot(w)); by = 828; keo = 0.75 * muot(w) }
          else if (ta < 5.2) { const w = len(ta, 1.82, 0.3); bx = tron(478, cuopX + 196, w); by = 828 - 46 * w - 12 * Math.abs(S(ta * 11)) * mang; keo = 0.75 * rung(ta, 1.82, 20, 6); br = 12 * mang + 5 * S(ta * 11) * mang }
          else if (ta < 5.9) { const g = xung(ta, 5.22, 5.55) * 0.5 + len(ta, 5.55, 0.3); bx = tron(cuopX + 196, 516, g * 0.8); by = 782; keo = 0.6 * g; br = -16 * g }
          else { const w = kep((ta - 5.9) / 0.85), h = chuX - 152; bx = tron(498, h, w); by = tron(782, 852, w) - 190 * Math.abs(S(w * PI * 2)) * (1 - w * 0.55); br = -360 * muot(w) * 0 - 14 * S(w * PI * 4) * (1 - w) }
          bm.x = bx; bm.y = by; b.rot += br; b.dat = 0; b.q += keo * 0.38
          const c = [bx, by - 138]
          if (ta < 1.82) tayToi(vai, the, 'chu', 'T', [c[0] + 26 * (1 + keo), c[1] + 8], 1, { k: 0.3 })
          else tayToi(vai, the, 'chu', 'T', tayChu, 0)
          if (ta >= 6.7) { const om = len(ta, 6.7, 0.25); tayToi(vai, the, 'chu', 'T', [bx - 44, by - 40], om, { k: 0.6, tr: 1 }); tayToi(vai, the, 'chu', 'P', [bx + 52, by - 22], om, { k: 0.6, tr: 1 }); p.rot += 3 * S((ta - 6.7) * 3.4) * om }
          const cam = len(ta, 1.22, 0.22) * (1 - len(ta, 5.88, 0.1)); tayToi(vai, the, 'cuop', 'P', [c[0] - 30 * (1 + keo), c[1] + 6], cam, { k: 0.2 })
          if (nga > 0) { buong(q, 'T', [-30, -10], nga); buong(q, 'P', [46, -70], nga) }
        },
        dung(x) {
          const dat = matDat(x, 882), DC = DO_CANH.datLung, tu = x.vai.tui.m, g0 = tu.g; DC?.(x.vai.chu.m)
          const sau = lop(x, x.sau), tc = deTay(x, 'chu', null, x.truoc, 'TP'), tk = deTay(x, 'cuop', null, x.truoc, 'P'), ve = lop(x)
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h); const { chuX, cuopX } = giatNen(ta), m = x.vai.chu.m, p = the.chu
            sau(mo(h, vetGio(cuopX - 420, 520, 360, 330, ta, khoang(ta, 1.0, 1.55, 0.1), { n: 6, day: 13 }) + vetGio(cuopX + 80, 500, 320, 200, ta, khoang(ta, 2.5, 4.9, 0.2), { huong: -1, n: 4, day: 12 }) + vetGio(chuX - 190, 470, 380, 340, ta, khoang(ta, 1.85, 2.8, 0.1), { n: 5, day: 11 })))
            const k = h > 0.5 ? 1 : 0; tc(ta, the, this.D, k && (ta < 1.82 || ta > 6.72) ? 1 : 0); tk(ta, the, this.D, k && ta > 1.35 && ta < 5.9 ? 1 : 0)
            const [nx, ny] = san(m, p, [19, -104])
            let s = no(nx, ny, 14 + p.rot, 1)
            const bb = khoang(ta, 3.05, 5.15, 0.2)
            const gk = Math.max(khoang(ta, 5.22, 5.5, 0.08), khoang(ta, 5.56, 5.9, 0.08))
            if (gk > 0.01) for (const [dx, dy] of [[30, -200], [96, -170], [40, 20]]) s += mo(gk, net(`M${f(x.vai.tui.m.x + dx)} ${f(x.vai.tui.m.y + dy)}h64`, M.muc, 11))
            if (bb > 0.01) s += bongThoai(696, 252, chuX - 20, 500, bb, so(0, 0, '!!!', 124, M.trang), { kieu: 'gao', rong: 320, cao: 210, t: ta })
            s += toe(chuX - 118, 700, (ta - 1.8) / 0.35, { n: 8, r: 34, d: 44, w: 12 }) + toe(330, 700, (ta - 5.88) / 0.35, { n: 8, r: 34, d: 44, w: 12 })
            if (ta > 6.15) { const [a, b] = san(x.vai.cuop.m, the.cuop, [0, -118]); for (let i = 0; i < 3; i++) { const g = ta * 3.6 + (i * 2 * PI) / 3; s += bon(a + C(g) * 74, b - 14 + S(g) * 24, 24, len(ta, 6.15, 0.2)) } }
            ve(mo(h, s))
          }
        },
      },
    })

    /* ---------- 守 ---------- */
    const trangLiem = (X, Y) => H(X, Y, cham(0, 0, 76, '#f7e2a4') + cham(-22, -18, 15, '#e8cf8a') + cham(22, 20, 21, '#e8cf8a') + cham(26, -30, 9, '#e8cf8a'))
    const matTroi = (X, Y, t) => H(X, Y, Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * PI + t * 0.4; return net(`M${f(C(a) * 90)} ${f(S(a) * 90)}L${f(C(a) * 116)} ${f(S(a) * 116)}`, VANG, 16) }).join('') + cham(0, 0, 70, VANG))
    const troiDi = (a) => [512 - 396 * C(a * RAD), 560 - 392 * S(a * RAD)]
    const cuDau = (X, Y, t, bay) => {
      const vo = bay * 46 * S(t * 18), mo2 = (((t * 0.9) % 2.3) + 2.3) % 2.3 < 0.14
      const canh = [-1, 1].map((s) => `<g transform="translate(${s * 40} -58) rotate(${f(s * (bay * -70 + vo))})">${mien(outline([[0, -18], [s * (20 + bay * 62), -6], [s * (14 + bay * 46), 24], [s * 4, 46, 0.4], [-s * 8, 20]]), '#6e4a2e', VN)}</g>`).join('')
      const than = mien(outline([[-50, -62], [-46, -112, 0.3], [-24, -96], [0, -100], [24, -96], [46, -112, 0.3], [50, -62], [42, -20], [0, -2], [-42, -20]]), '#8a5c38', VN) + E(0, -34, 27, 26, '#d8b888') + [-1, 1].map((s) => cham(s * 21, -68, 21, M.tia ?? '#f7e2a4') + (mo2 ? net(`M${s * 21 - 15} -68h30`, M.muc, 7) : cham(s * 19, -68, 10, M.muc))).join('') + mien('M-9-52H9L0-34Z', '#e8952c') + net('M-18-4v10M18-4v10', '#e8952c', 9)
      return H(X, Y, canh + than, 0, 1.22)
    }
    Object.assign(CANH, {
      守: {
        lon: 4.8, dat: 884, D: 9.2,
        vai: { linh: { ai: 'muctinh', x: 424, them: ['musat son', 'mieng 0 0 4.05 ha 4.72 ngang 5.3 0 6.9 cuoi'] }, ruong: { ai: 'ruong', x: 778, y: 884, lon: 0.44 } },
        dien: ['0.9 linh nhin trai', '1.6 linh nhin phai', '2.3 linh nhin ta', '2.8 linh nhin trai', '3.45 linh mat buon 1.1', '3.4 ruong mat ngu 3.4', '4.05 linh mat chat 0.65', '4.72 linh mat tron 1.2', '4.75 linh nhin ta', '5.1 linh nhin trai', '5.5 linh nhin phai', '6.3 linh nhin ta', '7.4 linh mat vui 1.8'],
        sua(the, ta, vai) {
          const p = the.linh, q = the.ruong; p.q *= 0.4; p.rot = 0; p.dy = 0; p.nhinRot = 0
          const buon = khoang(ta, 3.35, 4.7, 0.35), ngap = khoang(ta, 4.05, 4.68, 0.14); p.q += 0.05 * buon - 0.13 * ngap + 0.1 * rung(ta, 4.72, 16, 5)
          p.q -= 0.045 * len(ta, 6.9, 0.3); p.rot -= 2 * len(ta, 6.9, 0.4); q.dat = 0
          tayToi(vai, the, 'linh', 'T', [196, 716], 1, { k: 0.45, tr: 1 }); buong(p, 'P', [30, -16], 1, { k: 0.4 })
        },
        dung(x) {
          const chieu = nen(x.sau, '#e9a96a'), toi = nen(x.sau, '#54708f'), som = nen(x.sau, '#f3c48c'), ngay = nen(x.sau, '#b5dbe8')
          const nenNgay = nen(x.sau, '#a9d0e4'); x.sau.insertBefore(x.sau.lastChild, x.sau.firstChild)
          const troi = lop(x, x.sau), dat = matDat(x, 880), giao = lop(x, x.sau), khoaG = lop(x, x.nam), tl = deTay(x, 'linh', null, x.truoc, 'T'), ve = lop(x)
          for (const q of x.vai.ruong.m.mon) if (q.song) { const s0 = q.song; q.song = (g) => s0(g, 0) } // rương khoá thì không mở
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h)
            nenNgay(h); chieu(h * khoang(ta, 1.5, 3.3, 0.6)); toi(h * khoang(ta, 2.6, 6.2, 0.55)); som(h * khoang(ta, 5.65, 7.0, 0.45)); ngay(h * len(ta, 6.55, 0.6))
            let s = ''
            if (ta < 3.0) { const [a, b] = troiDi(ta < 0.5 ? 68 : khoa(ta, [[0.5, 68], [2.9, 196]])); s += matTroi(a, b, ta) }
            if (ta > 2.75 && ta < 6.15) { const [a, b] = troiDi(khoa(ta, [[2.8, 32], [3.9, 80], [6.0, 172]])); s += `<g opacity="${f(khoang(ta, 2.8, 6.1, 0.3) * 10) / 10}">${trangLiem(a, b)}</g>` }
            if (ta > 5.8) { const [a, b] = troiDi(khoa(ta, [[5.85, 8], [7.1, 58]])); s += matTroi(a, b, ta) }
            const dem = khoang(ta, 3.0, 5.9, 0.5)
            if (dem > 0.01) s += [[120, 110], [330, 70], [640, 120], [890, 90], [960, 250], [700, 250], [90, 420], [920, 470], [590, 300]].map(([a, b], i) => cham(a, b, f((7 + (i % 3) * 3) * dem * (0.75 + 0.25 * S(ta * 4 + i))), '#f7e2a4')).join('')
            troi(mo(h, s))
            const gy = 330 + 500 * (1 - h)
            giao(mo(h, `<g transform="translate(0 ${f(gy - 330)})">${net('M196 884V330', GIAY, 36) + net('M196 884V330', GO, 24) + mien(outline([[196, 236, 0.2], [228, 292], [214, 334, 0.5], [178, 334, 0.5], [164, 292]]), THEP, VN) + net('M196 260V326', '#9aa8a8', 6) + mien(outline([[176, 336, 0.5], [216, 336, 0.5], [228, 372], [212, 366], [196, 382], [180, 366], [164, 372]]), M.son)}</g>`))
            tl(ta, the, this.D, h > 0.5 ? 1 : 0)
            const [kx, ky] = san(x.vai.ruong.m, the.ruong, [0, -58])
            khoaG(mo(h, H(kx, ky, net('M-19-6V-20A19 19 0 0 1 19-20V-6', '#5f6663', 13) + hop(-33, -10, 33, 40, 12, '#b9c2c2', VN) + cham(0, 10, 9, M.muc) + net('M0 12v14', M.muc, 8))))
            let v = ''
            const uc = ta < 4 ? kep((ta - 3.45) / 0.55) : ta > 5.6 ? 1 - kep((ta - 5.6) / 0.6) : 1
            if (ta > 3.45 && ta < 6.2) v += cuDau(tron(-80, 196, muot(uc)), tron(70, 238, muot(uc)) - 40 * S(uc * PI), ta, uc < 0.98 ? 1 : 0)
            const m = x.vai.linh.m, p = the.linh, quang = len(ta, 6.6, 0.4)
            if (quang > 0.01) for (const k of [-1, 1]) { const [a, b] = san(m, p, [k * 13.5, -39]); v += `<g opacity="${f(quang * 10) / 10}">${net(`M${f(a - 27)} ${f(b - 2)}q27 22 54 0`, '#8d6f9e', 11)}</g>` }
            const tuhao = len(ta, 7.3, 0.3)
            if (tuhao > 0.01) for (const [a, b, d] of [[600, 420, 0], [268, 500, 0.3], [640, 560, 0.55]]) { const k = nay(kep((ta - 7.3 - d) / 0.3)) * (1 + 0.14 * S(ta * 5 + d * 9)); v += H(a, b, mien('M0-38L9-9L38 0L9 9L0 38L-9 9L-38 0L-9-9Z', M.trang), 0, k) }
            ve(mo(h, v))
          }
        },
      },
    })

    /* ---------- 劝 ---------- */
    const dongHo = (X, Y, k) => H(X, Y, cham(0, 0, 92, GO_DAM, VN) + cham(0, 0, 76, '#f7ecd2') + Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * PI; return i ? cham(f(62 * S(a)), f(-62 * C(a)), i % 3 ? 3.5 : 6, M.muc) : '' }).join('') + so(0, -52, '12', 36, M.muc) + net('M0 0V-30', M.muc, 15) + net('M0 0V-62', M.son, 8) + cham(0, 0, 9, M.muc), 0, k)
    const giuong = (dx) => `<g transform="translate(${f(dx)} 0)">${net('M482 842V934M968 842V934', GO_DAM, 30) + hop(944, 640, 992, 884, 20, GO, VN) + hop(462, 832, 992, 884, 16, GO, VN) + hop(478, 800, 946, 842, 20, '#f4f0e4', VN) + mien(outline([[800, 808, 0.5], [806, 750], [870, 736], [944, 748], [950, 808, 0.5]]), M.trang, VN)}</g>`
    const BAN_GIUONG = 5.25
    Object.assign(CANH, {
      劝: {
        lon: 4.2, dat: 888, D: 9.4,
        vai: { muc: { ai: 'muctinh', x: 236, them: ['mieng .9 ha 1.5 0 2.2 cuoi 3.2 0 3.6 cuoi'] }, ban: { ai: 'muctinh', x: 710, lon: 0.9, them: ['aomau cham', 'mieng 1.1 ngang 2.9 0 4.1 cuoi 9.4'] } },
        dien: ['0.2 ban nhin phai', '0.5 muc nhin phai', '1.05 ban nhin muc', '2.45 ban nhin len', '2.95 ban nhin phai', '3.25 ban nhin muc', '4.15 ban mat vui 1', '4.95 ban nhin phai', '5.9 ban mat ngu 3.5', '5.9 muc mat vui 1.2', '7.3 muc mat vui 2'],
        sua(the, ta, vai) {
          const p = the.muc, q = the.ban
          const X = ta < 4.8 ? khoa(ta, [[3.05, 236], [3.65, 408]]) : khoa(ta, [[5.0, 408], [5.8, 300]])
          datChan(vai, the, 'muc', X, 888, X, Math.max(khoang(ta, 3.05, 3.65, 0.12), khoang(ta, 5.0, 5.8, 0.12)))
          const chi = khoang(ta, 0.75, 2.0, 0.22); buong(p, 'P', [68, -106], chi, { k: 0.3, dai: 80 }); p.rot += 3 * chi
          p.q += 0.02 * S(ta * 2)
          /* Bạn: bấm máy, lắc đầu, lưỡng lự, gật. */
          const lac = khoang(ta, 1.15, 2.05, 0.15); q.gx += 1.5 * lac * S(ta * 14); q.rot += 6 * lac * S(ta * 14)
          q.dy += 11 * (xung(ta, 4.15, 4.45) + xung(ta, 4.5, 4.8)); q.q += 0.06 * (xung(ta, 4.15, 4.45) + xung(ta, 4.5, 4.8)); q.rot += 4 * xung(ta, 2.4, 3.4)
          const nam = len(ta, BAN_GIUONG, 0.6)
          if (nam <= 0) {
            vai.ban.m.x = 710; vai.ban.m.y = 888; q.dat = 0; const choi = 1 - len(ta, 4.95, 0.2), bam = choi * (1 - khoang(ta, 2.3, 3.4, 0.2))
            buong(q, 'T', [-17 + 2 * S(ta * 19) * bam, -23 - 3 * Math.max(0, S(ta * 17)) * bam], 1, { k: 0.5 }); buong(q, 'P', [17 + 2 * S(ta * 23) * bam, -23 - 3 * Math.max(0, S(ta * 21 + 2)) * bam], 1, { k: 0.5 })
          } else {
            const u = muot(nam), m = vai.ban.m; m.x = tron(710, 500, u); m.y = tron(888, 724, u) - 120 * S(u * PI)
            q.rot = tron(q.rot, 90, u); q.nhinRot *= 1 - u; q.dy *= 1 - u; q.dat = 0; q.q = 0.025 * S(ta * 2.4) * u; q.gx *= 1 - u
            buong(q, 'T', [-24, -14], 1, { k: 0.3 }); buong(q, 'P', [24, -14], 1, { k: 0.3 })
          }
          const dap = len(ta, 6.05, 0.3), mep = khoa(ta, [[6.35, 520], [7.15, 604]])
          tayToi(vai, the, 'muc', 'P', [mep - 6, 672], dap * (1 - 0.6 * len(ta, 7.6, 0.4)), { k: 0.35, tr: 1 })
          const tay3 = khoang(ta, 3.6, 4.95, 0.2); tayToi(vai, the, 'muc', 'P', san(vai.ban.m, q, [-20, -28]), tay3, { k: 0.45, tr: 1 })
        },
        dung(x) {
          const toi = nen(x.sau, '#54708f'), diu = nen(x.sau, '#6d6f93'), sau = lop(x, x.sau), dat = matDat(x, 884, '#b39a78'), ban = lop(x, x.truoc), tb = deTay(x, 'ban', null), tm = deTay(x, 'muc', null, x.truoc, 'P'), ve = lop(x)
          return (ta, the, { hien }) => {
            const h = kep(hien); toi(h); diu(h * len(ta, 5.0, 0.7)); dat(h)
            const sang = 1 - len(ta, 5.0, 0.12), ra = 560 * muot((ta - 5.05) / 0.5), vao = 640 * (1 - muot((ta - 5.05) / 0.55))
            const m = x.vai.ban.m, p = the.ban
            let s = dongHo(500, 168, 1 + 0.12 * khoang(ta, 0.95, 1.9, 0.2) * Math.abs(S(ta * 7)))
            const lx = 902 + ra
            if (ta < 5.25 && sang > 0.01) { const [a, b] = san(m, p, [10, -70]), [c, d] = san(m, p, [18, -20]); s += `<g opacity="${f((0.34 + 0.08 * S(ta * 13)) * sang * 100) / 100}">${mien(`M${f(lx)} 646L${f(a)} ${f(b)}L${f(c)} ${f(d)}L${f(lx)} 810Z`, '#dff4ff')}</g>` }
            if (ta > 5.0) s += giuong(vao)
            sau(mo(h, s))
            let t = ''
            if (ta < 5.65) t += `<g transform="translate(${f(ra)} 0)">${net('M620 850V930M962 850V930', GO_DAM, 30) + hop(590, 830, 1000, 864, 12, GO, VN) + net('M932 830V780', '#3d4446', 22) + hop(896, 634, 946, 802, 12, '#3d4446', VN) + hop(894, 648, 912, 788, 8, sang > 0.5 ? ['#a8e6ff', '#d9f6ff', '#bfe0ff'][Math.floor(ta * 7) % 3] : '#22282a')}</g>`
            const [gx, gy] = san(m, p, [0, -23])
            if (ta < 5.25) t += H(gx + ra, gy, mien(outline([[-74, -20], [-44, -34], [0, -26], [44, -34], [74, -20], [84, 22], [62, 36], [34, 14], [-34, 14], [-62, 36], [-84, 22]]), '#d5443a', VN) + net('M-46-18v24M-58-6h24', M.trang, 9) + cham(40, -12, 8, M.trang) + cham(58, 2, 8, sang > 0.5 && Math.sin(ta * 17) > 0 ? '#7ed07e' : '#fbe27a'))
            const mep = khoa(ta, [[6.35, 520], [7.15, 604]])
            if (ta > 5.6) { const cao = 600 + 40 * (1 - len(ta, 5.9, 0.3)), k = len(ta, 5.85, 0.25); t += `<g opacity="${f(k * 10) / 10}">${mien(outline([[466, 846, 0.5], [462, cao + 40], [500, cao + 8], [mep - 14, cao], [mep + 6, cao + 40], [mep + 4, 846, 0.5]]), '#d07a5c', VN) + net(`M${f(mep - 12)} ${f(cao + 14)}Q${f(mep + 4)} ${f(cao + 110)} ${f(mep - 8)} 836`, '#f4f0e4', 24) + [[500, 700], [540, 770], [498, 806]].map(([a, b]) => cham(a, b, 11, '#e9a58c')).join('')}</g>` }
            ban(mo(h, t))
            const k = h > 0.5 ? 1 : 0; tb(ta, the, this.D, ta < 5.2 ? k : 0); tm(ta, the, this.D, ((ta > 3.75 && ta < 4.9) || ta > 6.15) ? k : 0)
            let v = ''
            const quang = 1 - len(ta, 5.5, 0.3)
            if (quang > 0.01) for (const c of [-1, 1]) { const [a, b] = san(m, p, [c * 13.5, -43.5]); v += `<g opacity="${f(quang * 10) / 10}">${net(`M${f(a - 22)} ${f(b - 1)}q22 17 44 0`, '#8d6f9e', 10)}</g>` }
            const b1 = khoang(ta, 2.15, 3.5, 0.2)
            if (b1 > 0.01) v += bongThoai(212, 236, 250, 476, b1, net('M-80-46V50M80 6V50', GO_DAM, 17) + hop(-80, 0, 80, 32, 8, GO) + hop(-70, -18, -22, 4, 10, '#8cc3e8') + hop(-18, -14, 80, 8, 9, '#d07a5c'), { rong: 290, cao: 200, t: ta })
            const b2 = khoang(ta, 3.65, 4.95, 0.2)
            if (b2 > 0.01) v += bongThoai(216, 224, 400, 476, b2, Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * PI; return net(`M${f(C(a) * 56)} ${f(S(a) * 56)}L${f(C(a) * 74)} ${f(S(a) * 74)}`, VANG, 12) }).join('') + cham(0, 0, 46, VANG) + net('M-24-8q8-10 16 0M8-8q8-10 16 0M-20 14q20 20 40 0', M.muc, 7), { rong: 270, cao: 210, t: ta })
            if (ta > 6.3) for (let i = 0; i < 3; i++) { const u = ((ta - 6.3) * 0.55 + i / 3) % 1; v += `<g opacity="${f(Math.min(1, u * 4, (1 - u) * 2.4) * 10) / 10}">${so(826 + 60 * u, 590 - 190 * u, 'z', 40 + 46 * u, M.trang)}</g>` }
            ve(mo(h, v))
          }
        },
      },
    })

    /* ---------- 慰 ---------- */
    Object.assign(CANH, {
      慰: {
        lon: 4.4, dat: 872, D: 9.2,
        vai: { muc: { ai: 'muctinh', x: 212, them: ['mieng 2.3 cuoi 9.2'] }, ban: { ai: 'muctinh', x: 704, lon: 0.92, them: ['aomau cham', 'mieng 0 meo 4.9 ngang 6.1 cuoi 9.2'] } },
        dien: ['0 ban mat buon 4.6', '0.3 ban nhin xuong', '0.7 muc nhin phai', '0.8 muc mat lo 2', '3.1 ban nhin muc', '3.75 ban mat ngu 0.9', '4.7 ban mat buon 1.3', '6.3 ban mat vui 2.9', '6.3 muc mat vui 2.9'],
        sua(the, ta, vai) {
          const p = the.muc, q = the.ban
          datChan(vai, the, 'muc', khoa(ta, [[0.8, 212], [2.05, 350]]), 872, khoa(ta, [[0.8, 212], [2.05, 350]]), khoang(ta, 0.8, 2.05, 0.18))
          const ngoi = len(ta, 1.95, 0.35); p.q += 0.09 * ngoi; p.rot += 3 * ngoi
          const khoc = 1 - len(ta, 4.0, 1.6); q.q += 0.11 - 0.05 * len(ta, 4.6, 1.2); q.dy -= 4 * khoc * Math.abs(S(ta * 7.5)) * khoang((ta % 1.5), 0.1, 0.9, 0.15); q.rot += 3 * (1 - len(ta, 3, 0.5))
          const dua = len(ta, 5.9, 0.7), lac = len(ta, 6.6, 0.6) * S((ta - 6.6) * 2.3)
          q.rot += -10 * dua + 2.6 * lac; p.rot += -3 * dua + 2.6 * lac; vai.ban.m.x = 704 + 24 * dua
          if (ta > 2.1) giauTay(p, 'P')
          /* Bạn đưa tua nhận khăn, lau má, rồi ôm khăn vào ngực. */
          const nhan = len(ta, 3.45, 0.35)
          const lau = len(ta, 3.85, 0.35) * (1 - len(ta, 4.8, 0.4))
          if (nhan > 0) tayToi(vai, the, 'ban', 'T', [tron(584, 588, lau), tron(808, 712 + 13 * S(ta * 11), lau)], nhan, { k: 0.8, tr: 1 })
        },
        dung(x) {
          const dat = matDat(x, 868), vung = lop(x, x.sau), om = lop(x), gChoang = el(null, 'g'), tb = deTay(x, 'ban', null, x.truoc, 'T'), ve = lop(x); x.vai.ban.m.g.before(gChoang)
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h)
            const m = x.vai.muc.m, p = the.muc, b = x.vai.ban.m, q = the.ban
            const to = muot(ta / 4.8)
            vung(mo(h, E(b.x, 884, f(70 + 120 * to), f(10 + 17 * to), '#8cc3e8') + E(b.x - 40 * to, 881, f(24 + 36 * to), f(4 + 5 * to), '#cbe7f6')))
            let s = ''
            const k1 = muot((ta - 2.2) / 0.7), A = san(m, p, [20, -40]), Bx = san(b, q, [31, -38])
            viet(gChoang, mo(h, tua([A, [A[0] + 62, A[1] - 4], san(b, q, [-12, -60]), san(b, q, [16, -62]), san(b, q, [30, -52]), Bx], k1, [25, 17])))
            const k2 = muot((ta - 3.0) / 0.4) * (1 - muot((ta - 3.75) / 0.3)), C0 = san(m, p, [15, -18])
            if (k2 > 0.02) s += tua([C0, [C0[0] + 60, 834], [588, 816]], k2, [21, 14])
            om(mo(h, s))
            const co = h > 0.5 && ta > 3.55 ? 1 : 0; tb(ta, the, this.D, co)
            let v = ''
            const [tx, ty] = ta < 3.7 ? [582, 808] : san(b, q, [(q.tay.T.c?.[0] ?? -20), (q.tay.T.c?.[1] ?? -18)])
            const hienKhan = muot((ta - 3.05) / 0.3)
            if (ta > 3.0) v += H(tx - 6, ty - 8, mien(outline([[-34, -20, 0.6], [-6, -32], [30, -22, 0.6], [36, 14], [14, 30, 0.6], [-28, 22, 0.6]]), M.trang, `stroke="#8cc3e8" stroke-width="5" stroke-linejoin="round"`) + net('M-12-12Q2 2 16 8', '#b9d8ea', 5), 6 * S(ta * 3), hienKhan)
            /* Nước mắt: thưa dần rồi hết. */
            for (const c of [-1, 1]) for (let i = 0; i < 3; i++) {
              const nhip = (ta - i * 0.3 - (c > 0 ? 0.15 : 0)) / 0.9, lan = Math.floor(nhip), u = nhip - lan, sinh = lan * 0.9 + i * 0.3
              const con = sinh < 3.4 || (sinh < 4.4 && i < 2) || (sinh < 5.4 && i < 1)
              if (!con) continue
              const [a, bb] = san(b, q, [c * 19, -48]), Y = tron(bb, 866, u * u)
              v += H(a + c * 30 * u, Y, mien('M0-24Q14-2 14 7A14 14 0 0 1-14 7Q-14-2 0-24Z', '#6fb2e0', `stroke="${GIAY}" stroke-width="5"`), 0, Math.min(1, u * 5))
              if (u > 0.9) v += toe(a + c * 30, 872, (u - 0.9) / 0.1, { n: 3, r: 14, d: 16, w: 6, mau: '#6fb2e0', g0: 210, g1: 330 })
            }
            const tim = len(ta, 6.9, 0.3)
            if (tim > 0.01) v += H(540 + 8 * S(ta * 2), 300 - 30 * len(ta, 6.9, 2), mien('M0 34C-46 4-44-36-18-36C-6-36 0-26 0-20C0-26 6-36 18-36C44-36 46 4 0 34Z', '#e2736a', VN), 0, nay(tim) * 1.15)
            ve(mo(h, v))
          }
        },
      },
    })

    /* ---------- 谢 ---------- */
    const muRom = () => mien(outline([[-106, 4], [-60, -18], [0, -22], [60, -18], [106, 4], [60, 20], [0, 24], [-60, 20]]), '#d9a94f', VN) + mien(outline([[-62, -4, 0.5], [-54, -58], [0, -80], [54, -58], [62, -4, 0.5], [0, 6]]), '#e8c070', VN) + mien('M-61-20Q0-4 61-20L62-4Q0 14-62-4Z', M.son)
    const tim = (k) => mien('M0 40C-54 6-52-42-21-42C-7-42 0-30 0-23C0-30 7-42 21-42C52-42 54 6 0 40Z', '#e2736a', VN)
    Object.assign(CANH, {
      谢: {
        lon: 4.2, dat: 884, D: 9,
        vai: { muc: { ai: 'muctinh', x: 262, them: ['mieng 0 0 .8 ha 1.4 0 2.3 cuoi 3.9 cuoito 4.8 cuoi 9'] }, ban: { ai: 'muctinh', x: 790, lon: 0.9, them: ['aomau luc', 'mieng 0 0 1.9 cuoi 3.9 cuoito 4.8 cuoi 6.9 cuoito 9'] } },
        dien: ['0.3 ban nhin trai', '0.7 muc mat tron 0.7', '0.8 muc nhin phai', '1.3 ban nhin xuong', '2.2 ban nhin muc', '2.9 muc mat ngu 1', '3.95 muc mat vui 0.9', '3.95 ban mat vui 0.9', '5.6 muc mat ngu 1.6', '6.9 ban mat vui 2.1', '7.4 muc mat vui 1.6'],
        sua(the, ta, vai) {
          const p = the.muc, q = the.ban
          const cui = Math.max(khoang(ta, 3.0, 4.15, 0.38), khoang(ta, 5.55, 7.6, 0.4))
          p.rot += 36 * cui; p.nhinRot *= 1 - cui; if (cui > 0.01) { const g = (p.rot * PI) / 180, c = C(g), d = S(g); p.chan = (i, [x, y]) => [x * c + y * d, y * c - x * d] } else p.chan = undefined; p.gy += 0.5 * cui; p.q += 0.04 * cui
          if (cui > 0.02) { buong(p, 'T', [-28, -14], cui, { k: 0.3 }); buong(p, 'P', [28, -14], cui, { k: 0.3 }) }
          const cuoi = khoang(ta, 4.0, 4.85, 0.15); p.dy -= 9 * cuoi * Math.abs(S(ta * 11)); q.dy -= 9 * cuoi * Math.abs(S(ta * 11 + 1.3))
          /* Bạn: cúi nhặt, phủi, đưa. */
          const nhat = khoang(ta, 1.3, 1.85, 0.25); q.rot -= 22 * nhat; q.q += 0.08 * nhat
          const A = hatQ(ta), cam = len(ta, 1.4, 0.25) * (1 - len(ta, 2.6, 0.2))
          tayToi(vai, the, 'ban', 'T', [A[0] + 74, A[1] + 12], cam, { k: 0.6, tr: 1 })
          const phui = khoang(ta, 1.85, 2.25, 0.12); tayToi(vai, the, 'ban', 'P', [A[0] + 40 + 24 * S(ta * 30), A[1] + 46], phui, { k: 0.7, tr: 1 })
          const vay = khoang(ta, 6.9, 9.4, 0.25); buong(q, 'P', [48 + 9 * S(ta * 13), -80 + 3 * C(ta * 13)], vay, { k: 0.7 }); q.rot += 2.5 * S(ta * 13) * vay
          /* Mực: nhận mũ, đội; lần sau nhặt mũ rơi đội lại. */
          const nhan = khoang(ta, 2.25, 2.62, 0.2); tayToi(vai, the, 'muc', 'P', [A[0] - 76, A[1] + 12], nhan, { k: 0.5, tr: 1 })
          const doi = khoang(ta, 2.62, 2.92, 0.14); buong(p, 'P', [44, -104], doi * (1 - cui), { k: 0.9 })
          const nhat2 = khoang(ta, 4.8, 5.05, 0.15); p.rot += 16 * khoang(ta, 4.75, 5.15, 0.2); tayToi(vai, the, 'muc', 'P', [A[0] - 76, A[1] + 6], nhat2, { k: 0.4, tr: 1 })
          const doi2 = khoang(ta, 5.1, 5.5, 0.14); buong(p, 'P', [44, -104], doi2, { k: 0.9 })
        },
        dung(x) {
          const dat = matDat(x, 880), sau = lop(x, x.sau), mu = lop(x, x.nam), tb = deTay(x, 'ban', null), tm = deTay(x, 'muc', null, x.truoc, 'P'), ve = lop(x)
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h)
            const m = x.vai.muc.m, p = the.muc
            const tren = () => { const [a, b] = san(m, p, [0, -101]); return [a, b, p.rot + p.nhinRot] }
            const [hx, hy, hg] = tren()
            const giua = (A, B, u, cao = 0) => [tron(A[0], B[0], u), tron(A[1], B[1], u) - cao * S(u * PI), tron(A[2], B[2], u)]
            let o
            if (ta < 0.62) o = [hx, hy, hg]
            else if (ta < 1.4) { const u = kep((ta - 0.62) / 0.72); o = giua([hx, hy, 0], [612, 856, 360 + 8], u, 250) }
            else if (ta < 2.62) o = [...hatQ(ta), khoang(ta, 1.85, 2.25, 0.1) * 6 * S(ta * 30) + 8 * (1 - len(ta, 1.45, 0.3))]
            else if (ta < 3.32) o = giua([524, 716, 0], [hx, hy, hg], len(ta, 2.62, 0.3), 90)
            else if (ta < 5.05) { const u = kep((ta - 3.34) / 0.42); o = giua([hx, hy, hg], [590, 858, 190 * 0 + 14], u * u * 0.4 + u * 0.6, 60) }
            else if (ta < 5.55) o = giua([590, 858, 14], [hx, hy, hg], len(ta, 5.08, 0.42), 130)
            else o = [hx, hy, hg]
            mu(mo(h, H(o[0], o[1], muRom(), o[2])))
            sau(mo(h, vetGio(40, 250, 620, 330, ta, khoang(ta, 0.45, 1.2, 0.15), { n: 5, day: 13 })))
            const k = h > 0.5 ? 1 : 0; tb(ta, the, this.D, k && ta > 1.45 && ta < 2.62 ? 1 : 0); tm(ta, the, this.D, k && ((ta > 2.3 && ta < 2.95) || (ta > 4.9 && ta < 5.5)) ? 1 : 0)
            let v = ''
            for (let i = 0; i < 4; i++) { const u = (ta - 1.9 - i * 0.08) / 0.4; if (u > 0 && u < 1) v += cham(f(o[0] - 90 + i * 62 + (i - 1.5) * 50 * u), f(o[1] - 46 - 50 * u), f(17 * (1 - u)), '#e9dcc0') }
            const bay = kep((ta - 6.15) / 0.95)
            if (ta > 6.15) v += H(tron(470, 828, muot(bay)) + 7 * S(ta * 3), tron(640, 318, muot(bay)) - 120 * S(bay * PI), tim(), 8 * S(ta * 4), nay(kep((ta - 6.15) / 0.3)) * (1 + 0.1 * S(ta * 8) * len(ta, 7.1, 0.3)))
            ve(mo(h, v))
          }
        },
      },
    })
    /* Mũ lúc ở trong tay: nằm đất, được nhặt lên, đưa sang. */
    function hatQ(ta) { return ta < 4 ? [khoa(ta, [[1.55, 612], [1.95, 660], [2.2, 660], [2.55, 524]]), khoa(ta, [[1.55, 856], [1.95, 712], [2.2, 712], [2.55, 716]])] : [590, 858] }
  }
}
