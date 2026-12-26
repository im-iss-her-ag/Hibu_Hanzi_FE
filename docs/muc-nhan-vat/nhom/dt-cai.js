/* ĐỘNG TỪ · Cãi, tranh, trộm, an ủi: 骂 吵 辩 斗 战 争 偷 抢 丢 拾 守 劝 慰 谢   (giao-viec-11.md, V23)
   Đã có 骂 吵 辩 丢 拾. Chín chữ còn lại tạm dừng, chưa viết.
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
      vai: { cay: CAY_VI(4.9), ban: { ai: 'muctinh', x: 764, y: XA[1], lon: XA[2], them: ['aomau nghe', 'mieng -37:1.5 0.6 hau 4.6 0 4.85 ha 5.5 cuoi 6.3 cuoito 9.2 0', 'maHong 6.3 9.2 #ee7f92'] }, muc: { ai: 'muctinh', x: 200, them: ['mieng -36:1.2 0.95 hau 1.35 0 3.3 ha 3.7 cuoito 4.1 ha 4.5 cuoito 9.2 0', 'maHong 6.2 9.2 #ee7f92'], cuoi: { x: 440 } }, vi: { ai: 'cavi', x: VX, y: VY, lon: SV / 4.9, cuoi: { x: 688, y: 904 } } },
      dien: ['0.3 vi mat long 1.2', '0.6 ban mat vui 3.9', '0.95 muc mat tron 0.5', '2.7 muc mat vui 0.6', '2.5 vi mat vui 1.5', '4.75 ban mat tron 0.9', '6.2 ban mat vui 2.8', '6.2 muc mat vui 2.8', '6 vi mat vui 3'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.ban, v = the.vi, A = this.CHAM, B = this.TRAO, r = buoc(vai, the, 'muc', ta, [[0.3, 200], [1, 236], [3.45, 236], [4.75, 440], [99, 440]], { dai: 34, nhanh: ta > 3 ? 1 : 0 }); buoc(vai, the, 'ban', ta, [[0.3, 764], [4.4, XA[0]], [99, XA[0]]], { dai: 26 }); thongTha(q, ta, 1 - len(ta, 4.4, 0.3)); p.nhinRot *= 0.3; the.cay.nhinRot = 0
        // Cúi hẳn xuống, chạm vào ví, nhấc lên ngang bụng, ngó quanh, thấy người đánh rơi.
        const cui = khoang(ta, 1.35, 2.65, 0.4); p.rot += 24 * cui; p.q += 0.12 * cui; if (cui > 0) { const g = p.rot * RAD, c = C(g), s = S(g); p.chan = (i, [a, b]) => [a * c + b * s, b * c - a * s] }
        const cam = [r.X + 172, 748 - 10 * Math.abs(S(ta * 9)) * r.dang], nhan = [688, 846], P = ta < A + 0.1 ? [VX, VY - 76] : ta < B ? khoa(ta, [[A + 0.1, [VX, VY - 76]], [2.75, cam], [B - 0.35, cam], [B - 0.05, [632, 776]]]) : khoa(ta, [[B, [632, 776]], [B + 0.5, nhan]]), k = tron(1, 0.8, len(ta, 2.1, 0.6)); this.P = P
        const s = vai.vi.m.s, nhay1 = 14 * xung(ta, 7, 7.35) + 14 * xung(ta, 7.4, 7.75); v.hien *= k; v.nhinRot = 0; v.rot = 8 * S(ta * 9) * r.dang * len(ta, 3, 0.3) - 10 * khoang(ta, A, 2.7, 0.3); v.dx = (P[0] - VX) / s; v.dy = (P[1] + 76 * k - nhay1 - VY) / s; v.dat = 1 - len(ta, A + 0.1, 0.1); if (ta < 3) ngo(vai, the, 'vi', [r.X, 500]); else ngo(vai, the, 'vi', [900, 600])
        tayToi(vai, the, 'muc', 'P', [P[0] - 66 * k, P[1] + 8], khoang(ta, 1.5, B + 0.25, 0.3), { k: 0.7 }); tay(p, 'T', [-50, -92 + 9 * S(ta * 15)], khoang(ta, 3.3, 5, 0.25), { k: 1, dai: 58 })
        ngo(vai, the, 'muc', ta < 2.9 ? P : [q.dx + XA[0], 560], khoang(ta, 0.9, 9, 0.2)); p.dy -= 9 * xung(ta, 0.95, 1.25)
        // Bạn nghe gọi, giật mình quay lại, nhận ví, nhảy cẫng.
        q.dy -= 12 * xung(ta, 4.75, 5.05) + nhay1 / vai.ban.m.s * 1.2; if (ta > 4.6) ngo(vai, the, 'ban', P, len(ta, 4.6, 0.2)); tayToi(vai, the, 'ban', 'T', [P[0] - 30, P[1] + 44], len(ta, B - 0.4, 0.35) * (1 - len(ta, 9.2, 0.3)), { k: 0.8, tr: 1 }); tay(q, 'P', [40, -94 + 9 * S(ta * 13)], khoang(ta, B + 0.7, 8.9, 0.3), { dai: 58 }); q.rot -= 5 * khoang(ta, B - 0.4, B + 0.4, 0.25)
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
}
