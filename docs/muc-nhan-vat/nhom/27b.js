/* 27 (phần sau). TÍNH CÁCH: 聪笨傻呆疯狂忙闲勤富穷严恶善巧.
   Mỗi cặp đối nhau dùng chung một khung: HOP_KHOI (聪 笨), BAN_LAM (忙 闲), NHA_MUA (富 穷), THAP (恶 善). Hai chữ chỉ khác một điểm.
   Dùng chung được: NHAN_VAT.hopkhoi (hộp thả khối ba lỗ), thaynghiem (Mực thầy giáo nghiêm). */
{
  const { goc, sao, quayNguoi, bongNghi, songAm, bui } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, datChan } = DO_CANH.tien
  const NEN = '#d3bf98', NEN_DAM = '#b99f72', GO = '#a8703c', GO_DAM = '#7d4f28', GO_NHAT = '#d0a15c', VANG = '#e6b23a'
  const deg = 180 / PI, r2 = (v) => Math.round(v * 100) / 100
  /** Bọc chuỗi SVG: dời, quay, phóng. */
  const G = (x, y, g, k, s, them = '') => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})" ${them}>${s}</g>`)
  const mo = (a, s) => (a <= 0.01 ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  /** Dải sàn. */
  const san = (y, h, m = NEN) => mo(kep(h), hop(-20, y, 1044, 1060, 0, m))
  const bongSan = (...M1) => { for (const m of M1) m.bong.style.fill = NEN_DAM }
  /** Đi dần từ điểm này sang điểm kia, vồng lên cao h. */
  const cung = (A, B, u, h = 0) => [tron(A[0], B[0], u), tron(A[1], B[1], u) - h * 4 * u * (1 - u)]
  /** Vòng toả lúc va chạm: n nét ngắn bắn ra quanh (x, y). */
  const toe = (t, a, x, y, r = 90, m = VANG, n = 8, w = 11, d = 0.32) => { const u = (t - a) / d; if (u <= 0 || u >= 1) return ''; const q = 1 - (1 - u) ** 2; let s = ''; for (let i = 0; i < n; i++) { const g = (i / n) * 2 * PI + 0.3, r0 = r * (0.55 + 0.5 * q), r1 = r0 + r * 0.42 * (1 - u); s += `M${f(x + C(g) * r0)} ${f(y + S(g) * r0)}L${f(x + C(g) * r1)} ${f(y + S(g) * r1)}` } return vach(s, m, f(w * (1 - u * 0.6))) }
  /** Một cánh tay thêm, toạ độ sân: gốc a, bàn tay c, phồng ra p (đơn vị sân, dấu là phía). Khúc ngoài có viền giấy, gốc liền với thân. */
  const tayThem = (a, c, p, s = 4.6, t0 = 0.4) => { const dx = c[0] - a[0], dy = c[1] - a[1], d = Math.hypot(dx, dy) || 1, b = [(a[0] + c[0]) / 2 - (dy / d) * p, (a[1] + c[1]) / 2 + (dx / d) * p], w = (t) => rongTay(4.1, 2.9, 2.5)(t) * s; return `<path d="${khucTua(a, b, c, w, t0, 1)}" fill="none" stroke="var(--giay)" stroke-width="15" stroke-linejoin="round"/><path d="${khucTua(a, b, c, w)}" fill="var(--muc)"/>` }
  /** Giấu tay sẵn có của vai (đã vẽ tay khác thay). */
  const giauTay = (p, ...k) => { for (const t of k) p.tay[t] = { c: [phia(t) * 14, -38], k: 0.1, dai: 1, nghi: false } }

  /* ================= 聪 笨: cùng cái hộp ba lỗ, cùng ba khối ================= */
  const HX = 716, HL = 4.3, MX = 262, YS = 884, KMAU = [M.nghe, M.lam, M.hong], KDAM = ['#b57f1f', '#3f6f94', '#a83f5f'], LO = '#1f4a45'
  /** Hình khối i (0 tròn, 1 vuông, 2 tam giác), k: phóng so với cỡ thật (nửa bề ngang khoảng 50). */
  const hinhKhoi = (i, k, m, them = '') => (i === 0 ? cham(0, 0, f(52 * k), m, them) : mien(i === 1 ? goc([[-48 * k, -48 * k, 9], [48 * k, -48 * k, 9], [48 * k, 48 * k, 9], [-48 * k, 48 * k, 9]]) : goc([[0, -62 * k, 10], [60 * k, 44 * k, 10], [-60 * k, 44 * k, 10]]), m, them))
  const matKhoi = (kieu, y, gx = 0, gy = 0) => { const X = [-15 + gx * 6, 15 + gx * 6], Y = y + gy * 6; return kieu === 'chat' ? vach(X.map((x, i) => { const s = i ? 1 : -1; return `M${f(x + s * 7)} ${Y - 7}L${f(x - s * 6)} ${Y}L${f(x + s * 7)} ${Y + 7}` }).join(''), M.trang, 5) : kieu === 'vui' ? vach(X.map((x) => `M${f(x - 8)} ${Y + 3}Q${f(x)} ${Y - 9} ${f(x + 8)} ${Y + 3}`).join(''), M.trang, 5) : X.map((x) => cham(f(x), f(Y), kieu === 'tron' ? 8 : 6, M.trang)).join('') }
  const khoi = (i, { x, y, g = 0, k = 1, q = 0, mat = 'cham', gx = 0, gy = 0 }) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k * (1 + q))} ${r2(k * (1 - q))})">${hinhKhoi(i, 1, KMAU[i], `stroke="var(--giay)" stroke-width="10" paint-order="stroke" stroke-linejoin="round"`)}${matKhoi(mat, i === 2 ? 12 : -4, gx, gy)}</g>`
  const XLO = [-34, 0, 34], YLO = -31, NGHI = [[526, 944], [646, 946], [404, 946]]
  Object.assign(NHAN_VAT, {
    /* Hộp thả khối: ba lỗ tròn, vuông, tam giác. */
    hopkhoi: vat('Hộp thả khối', 110, 88, goc([[-51, -80, 5], [-55, -80, 3], [-55, -88, 3], [55, -88, 3], [55, -80, 3], [51, -80, 5], [51, 0, 5], [-51, 0, 5]]), { x: 14, y: -63, to: 1.7 }, () => [
      { lop: 'than', thu: 0, goc: [0, -84], ve: hop(-56, -88.5, 56, -78.5, 3, '#5aa79b') },
      { lop: 'than', thu: 1, goc: [0, YLO], ve: XLO.map((X, i) => `<g transform="translate(${X} ${YLO}) scale(${f(1000 / HL) / 1000})">${hinhKhoi(i, 1.06, LO, 'stroke="#7cc0b4" stroke-width="13" paint-order="stroke" stroke-linejoin="round"')}</g>`).join('') },
    ], { mau: { mau: M.ngoc } }),
  })
  const LUI = 2.0, CONG = [[1.42, 1.86], [1.5, 2.02], [1.58, 2.18]], NHA = 4.75, BAN = 5.95
  const hopKhoi = (o) => ({ lon: 5, dat: YS, ...o, vai: { hop: { ai: 'hopkhoi', x: HX, lon: HL / 5 }, muc: { x: MX, them: o.them } } })
  Object.assign(CANH, {
    聪: hopKhoi({
      D: 8.9, them: ['mieng -38:1.25 2.5 cuoi 4.2 0 6.25 cuoito 7.6 cuoi 8.3 0'],
      dien: ['0.55 muc nhin xuong', '0.95 muc nhin hop', '1.0 hop nhin xuong', '1.7 hop mat tron 0.8', '2.5 muc nhin ta', '2.6 muc mat nhayP 1.25', '2.6 hop nhin muc', '3.9 hop mat gian 0.95', '3.95 muc nhin hop', '4.45 hop mat chat 0.35', '4.95 muc nhin len', '5.2 muc mat ngu 1.2', '6.05 hop mat hoang 0.5', '6.55 hop mat sao 1.7', '6.4 muc nhin ta', '6.5 muc mat vui 1.5', '7.1 muc nhun', '8.3 hop nhin ta'],
      /** Đầu ngón tay làm phép: ba khối bay vòng quanh đây lúc bị hộp nhả ra. */
      ngon: [430, 330],
      sua(the, ta, vai) {
        const p = the.muc, h = the.hop; nin(vai.hop.m, h, ta, this.D, 0.3)
        h.q += CONG.reduce((s, c) => s + 0.075 * rung(ta, c[1], 24, 8), 0) + 0.13 * rung(ta, BAN + 0.16, 22, 6) + 0.12 * xung(ta, 4.35, NHA) - 0.14 * xung(ta, NHA, NHA + 0.3); h.dx += 1.4 * S(ta * 48) * khoang(ta, 4.3, NHA, 0.1); h.dy -= 5 * xung(ta, BAN + 0.16, BAN + 0.5)
        // Vung tay một cái, ba khối bay đi. Xong thì chống nạnh.
        const g1 = muot((ta - 1.15) / 0.18), g2 = muot((ta - 1.38) / 0.16), P1 = [tron(404, 470, g2), tron(850, 560, g2)]; tayToi(vai, the, 'muc', 'P', P1, g1 * (1 - muot((ta - 2.35) / 0.35)), { k: 0.6, dai: 46 })
        const nanh = khoang(ta, 2.45, 4.6, 0.35); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], THE_TAY.hong(phia(t)), nanh); p.rot += 3 * nanh - 5 * xung(ta, 1.15, 1.45) + 7 * xung(ta, 1.4, 1.9)
        // Lần hai: chẳng thèm nhìn, ngón tay ngoáy một vòng rồi trỏ.
        const z = khoang(ta, 4.8, 6.55, 0.25), v = muot((ta - BAN + 0.05) / 0.14), a = (ta - 5) * 9; tayToi(vai, the, 'muc', 'P', [tron(this.ngon[0] + 16 * C(a), 520, v), tron(this.ngon[1] + 70 + 12 * S(a), 610, v)], z, { k: 0.5, dai: 56, chi: 1 }); p.rot -= 5 * khoang(ta, 5.2, BAN, 0.25); p.gy -= 0.5 * khoang(ta, 5.2, 6.3, 0.25)
      },
      /** Khối i ở đâu lúc t. H: tâm lỗ của nó. */
      o(i, t, H, rot) {
        const [a, b] = CONG[i], R = NGHI[i], u = (t - a) / (b - a)
        if (u <= 0) return { x: R[0], y: R[1] - 10 * Math.abs(S((t - 0.7 - i * 0.1) * 7)) * khoang(t, 0.7 + i * 0.1, 1.55, 0.05), gy: -0.8, gx: -0.5, mat: 'cham' }
        if (u < 1) { const [x, y] = cung(R, H, u, 250 - i * 20); return { x, y, g: (i - 1.2) * 300 * (1 - u), mat: 'tron', k: 1 + 0.12 * S(u * PI) } }
        if (t < NHA) return { x: H[0], y: H[1], g: rot, k: 0.99 - 0.1 * rung(t, b, 26, 9), mat: t < b + 1.6 ? 'vui' : 'cham' }
        const g = i * 2.094 + (t - NHA) * 7.5, Q = [this.ngon[0] + 120 * C(g), this.ngon[1] - 20 + 92 * S(g)], v = kep((t - NHA - i * 0.03) / 0.42), w = kep((t - BAN - i * 0.02) / 0.16)
        if (w <= 0) { const [x, y] = cung(H, Q, muot(v), 80); return { x, y, g: 260 * v * (i - 1) + S(t * 6 + i) * 10, mat: v < 1 ? 'tron' : 'vui', k: 0.98 } }
        return w < 1 ? { x: tron(Q[0], H[0], w), y: tron(Q[1], H[1], w), mat: 'chat' } : { x: H[0], y: H[1], g: rot, k: 0.99 - 0.12 * rung(t, BAN + 0.18, 26, 8), mat: 'vui' }
      },
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'); bongSan(x.vai.muc.m, x.vai.hop.m)
        return (ta, the, { hien }) => {
          s.innerHTML = san(790, hien); const m = x.vai.hop.m, h = the.hop, H = XLO.map((X) => m.raSan(h, [X, YLO])); let d = ''
          for (const i of [2, 0, 1]) { const q = this.o(i, ta, H[i], h.rot); q.k = (q.k ?? 1) * nay(hien); d += khoi(i, q) }
          CONG.forEach((c, i) => { d += toe(ta, c[1], ...H[i], 100, M.trang, 8, 12) }); if (ta > BAN) H.forEach((q) => { d += toe(ta, BAN + 0.17, ...q, 112, VANG, 9, 13, 0.4) })
          for (const [t0, X, Y, r] of [[2.25, 520, 470, 34], [2.4, 930, 430, 26], [2.55, 726, 420, 22], [6.3, 500, 440, 38], [6.45, 938, 420, 30], [6.6, 716, 380, 26], [6.8, 610, 410, 20]]) d += sao(X, Y, r * xung(ta, t0, t0 + 0.9), VANG)
          g.innerHTML = d
        }
      },
    }),
    笨: hopKhoi({
      D: 9.8, them: ['mieng -38:1.25 1.35 ngang 3.5 rang 4.55 hau 5 rang 6.45 hau 7.05 0 8.55 cuoi 9.3 0', 'maHong 3.5 6.4', 'mohoi 3 6.4'],
      dien: ['0.55 muc nhin xuong', '1.15 muc nhin hop', '1.3 hop nhin muc', '2.5 hop nhin xuong', '3.45 muc mat chat 1.05', '3.5 hop mat gian 1', '4.6 hop nhin muc', '4.95 muc mat gian 1.35', '4.95 hop mat hoang 1.45', '6.4 hop mat xx 0.75', '6.45 muc nhin len', '6.95 muc mat xx 0.5', '7.45 muc nhin hop', '7.5 muc mat do 1', '7.5 hop mat vui 1.3', '8.5 muc nhin ta', '8.55 muc mat vui 0.9', '9 hop nhin muc'],
      day: [1.38, 1.8, 2.22], dap: [5.35, 5.85, 6.35], dau: 6.95, roi: 7.5,
      /** Độ lún của cú đẩy: 0 là đang lùi, 1 là áp sát hộp. */
      ep(t) { return this.day.reduce((s, a) => s + khoang(t, a - 0.1, a + 0.22, 0.1), 0) },
      sua(the, ta, vai) {
        const p = the.muc, h = the.hop, e = this.ep(ta), xoay = khoang(ta, 2.55, 3.35, 0.12), xo = khoang(ta, 3.5, 4.5, 0.16), run = S(ta * 47); nin(vai.hop.m, h, ta, this.D, 0.3)
        h.rot += this.day.reduce((s, a) => s + 4 * rung(ta, a, 15, 5), 0) + 3.2 * xo + this.dap.reduce((s, a) => s + 6 * rung(ta, a, 20, 5), 0); h.q += this.dap.reduce((s, a) => s + 0.15 * rung(ta, a, 24, 6), 0) + 0.1 * rung(ta, this.roi, 22, 7); h.dx += (0.7 * run + 3) * xo
        p.rot += 5 * e + 17 * xo + 3 * xoay * S(ta * 16); p.dx += 7 * e + 17 * xo + 0.8 * run * xo + 4 * xoay; p.q += -0.03 * e + 0.05 * xo - 0.06 * xung(ta, 3.35, 3.55); if (xo > 0) p.chan = (i, [a, b]) => [a - xo * (9 - i * 2 - 5 * Math.max(0, S(ta * 14 + i * 1.7))), b]
        const Q = this.khoiO = this.o(ta, XLO.map((X) => vai.hop.m.raSan(h, [X, YLO])), h.rot), cam = khoang(ta, 0.85, 4.62, 0.2)
        tayToi(vai, the, 'muc', 'P', [Q.x - 34, Q.y + 16], cam, { k: 0.45, dai: 46, tr: 1 }); tayToi(vai, the, 'muc', 'T', [Q.x - 44, Q.y - 34], xo, { k: 0.5, dai: 60, tr: 1 })
        // Búa: giơ cao, bổ xuống ba nhát.
        const b = this.bua(ta); tayToi(vai, the, 'muc', 'P', b.P, b.u, { k: 0.5, dai: 60, tr: 1 }); p.rot += b.u * tron(-9, 8, b.h); p.dy -= 5 * b.u * (1 - b.h) * (ta > 5 ? 1 : 0)
        p.q += 0.16 * rung(ta, this.dau, 20, 5); const gai = khoang(ta, 8.4, 9.5, 0.3); tayToi(vai, the, 'muc', 'T', [MX - 96 - 9 * S(ta * 14), 420], gai, { k: 1.1, dai: 66 }); p.rot -= 4 * gai
      },
      bua(t) { const u = khoang(t, 4.72, 6.85, 0.2), h = this.dap.reduce((s, a) => s + (t < a - 0.13 ? 0 : t < a ? ((t - a + 0.13) / 0.13) ** 2 : 1 - muot((t - a - 0.07) / 0.2)), 0); return { u, h, P: [tron(424, 398, h), tron(456, 672, h)], g: tron(-26, 86, h) } },
      o(t, H, rot) {
        const [x0, y0] = H[0], R = NGHI[1]
        if (t < 1.28) { const u = muot((t - 0.95) / 0.33), [x, y] = cung(R, [x0 - 74, y0], u, 40); return { x, y, g: -8 * S(u * PI), gx: -0.5, gy: -0.8 } }
        if (t < 2.5) { const e = this.ep(t); return { x: x0 - 74 * (1 - e), y: y0, q: -0.09 * e, mat: e > 0.4 ? 'chat' : 'cham', gx: 1 } }
        if (t < 3.42) { const u = muot((t - 2.5) / 0.18); return { x: x0 - 74 * (1 - u), y: y0, g: 45 * muot((t - 2.6) / 0.3) + 13 * S(t * 17) * khoang(t, 2.75, 3.4, 0.1), mat: 'chat' } }
        const lun = this.dap.reduce((s, a) => s + rung(t, a, 26, 6), 0), n = this.dap.filter((a) => t >= a).length
        if (t < 6.42) return { x: x0 + (t < 4.5 ? S(t * 47) * 2 : 0), y: y0, g: 45 - 26 * muot((t - 3.42) / 0.3) + rot + n * 9 + 12 * lun, k: 1 - 0.03 * n, q: 0.1 * n + 0.14 * lun, mat: t < 4.55 || n ? 'chat' : 'tron', gx: -1, gy: -0.6 }
        const D1 = [MX + 6, 286]; if (t < this.dau) { const u = (t - 6.42) / (this.dau - 6.42), [x, y] = cung([x0, y0], D1, u, 130); return { x, y, g: 46 - 406 * u, mat: 'tron' } }
        const u = kep((t - this.dau) / (this.roi - this.dau)); if (u < 1) { const [x, y] = cung(D1, H[1], u, 110); return { x, y, g: 360 * u, mat: 'tron' } }
        return { x: H[1][0], y: H[1][1], g: rot, k: 0.99 - 0.1 * rung(t, this.roi, 26, 8), mat: 'vui' }
      },
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'), nhap = nhapDo(1.2, 5); bongSan(x.vai.muc.m, x.vai.hop.m)
        return (ta, the, { hien }) => {
          s.innerHTML = san(790, hien); const m = x.vai.hop.m, h = the.hop, H = XLO.map((X) => m.raSan(h, [X, YLO])), k = nay(hien); let d = ''
          // Lỗ vuông ngay bên cạnh nháy đỏ: chỗ đúng ở đấy mà không thấy.
          d += mo(nhap(ta), G(...H[1], h.rot, 1, hinhKhoi(1, 1.12, 'none', `stroke="${M.son}" stroke-width="13" stroke-linejoin="round"`)))
          for (const i of [2, 0]) d += khoi(i, { x: NGHI[i][0], y: NGHI[i][1], k, gx: 0.6, gy: -0.8, mat: ta > 6.4 && ta < 7.2 ? 'tron' : ta > this.roi && ta < 9 ? 'vui' : 'cham' })
          d += khoi(1, { ...this.khoiO, k: (this.khoiO.k ?? 1) * k })
          for (const a of this.day) d += toe(ta, a, H[0][0] - 10, H[0][1], 86, M.trang, 7, 9, 0.24); for (const a of this.dap) d += toe(ta, a, H[0][0], H[0][1] - 40, 120, VANG, 10, 15, 0.34)
          const b = this.bua(ta); if (b.u > 0.05) { const m1 = x.vai.muc.m, P = m1.raSan(the.muc, the.muc.tay.P.c); d += G(...P, b.g, nay(b.u), hop(-11, -190, 11, 26, 8, GO, `stroke="var(--giay)" stroke-width="9" paint-order="stroke"`) + hop(-58, -218, 58, -158, 9, '#5c676b', `stroke="var(--giay)" stroke-width="9" paint-order="stroke"`) + hop(40, -218, 58, -158, 7, '#8d999c') + hop(-11, -14, 11, 26, 8, M.nau)) + tayNam(m1, the.muc) }
          d += toe(ta, this.dau, MX, 336, 100, VANG, 9, 13, 0.4) + toe(ta, this.roi, ...H[1], 104, M.trang, 8, 12)
          g.innerHTML = d
        }
      },
    }),
  })
  /** Vẽ lại đầu bàn tay đè lên cán, để thấy đang nắm. */
  function tayNam(m, p, k = 'P') { const [x, y] = m.raSan(p, p.tay[k].c); return E(x, y, 5.6 * m.s, 4.6 * m.s, 'var(--muc)') }

  /* ================= 忙 闲: cùng cái bàn, cùng cái ghế xoay ================= */
  const YB = 716, BY = 838, BL = 5.3
  const banLam = (h) => mo(kep(h), hop(96, YB + 20, 928, 948, 10, '#8f5a30') + hop(130, YB + 62, 420, 906, 8, '#a06838') + hop(604, YB + 62, 894, 906, 8, '#a06838') + cham(396, 830, 9, VANG) + cham(628, 830, 9, VANG)) + mo(kep(h), hop(56, YB, 968, YB + 38, 9, GO_NHAT) + hop(56, YB + 27, 968, YB + 38, 6, GO))
  /** Ghế xoay: lưng ghế hẹp lại khi quay cạnh. a: góc quay (độ). */
  const gheXoay = (a, h) => { const k = 0.42 + 0.58 * Math.abs(C(a / deg)), w = 208 * k; return mo(kep(h), hop(512 - 16, 640, 512 + 16, 800, 6, '#5e6773') + hop(512 - w, 420, 512 + w, 770, 46, M.cham) + hop(512 - w + 20 * k, 440, 512 + w - 20 * k, 750, 34, '#3f6a9c')) }
  const VIEC5 = [['tinh', -0.95, 0.75], ['be', 0.95, -0.95], ['thoai', -1, -0.1], ['chao', 1, 0.6], ['giay', 0, 1]]
  // Mắt đảo: lúc đầu mỗi việc 0,46 giây, về sau nhanh dần.
  const LIEC = (() => { const L = []; let t = 0.95, i = 0; while (t < 8.6) { L.push([t, VIEC5[[0, 3, 2, 1, 4, 3, 0, 1][i % 8]]]); t += t < 3 ? 0.46 : t < 5.4 ? 0.36 : 0.27; i++ } return L })()
  const REO = 5.35, DAP = 6.55
  Object.assign(CANH, {
    忙: {
      lon: BL, dat: BY, D: 9, vai: { muc: { x: 512, them: ['mieng -39:1.15 1.2 ha 2.1 ngang 3 ha 3.9 ngang 4.6 ha 5.35 hau 6.6 rang 7.4 ha 8.4 0', 'mohoi 1.4 8.5 ban'] }, be: { ai: 'embe', x: 806, y: 352, lon: 0.74, rieng: 1 } },
      dien: ['1.2 be mat chat 1.4', '3 be mat vui 1.6', '5.4 be mat tron 1.2', '6.9 be mat vui 1.6', '5.45 muc mat hoang 1.15', '1 muc mat tron 4.35', '6.65 muc mat tron 1.9'],
      lac: (t) => 15 * S((t - 0.8) * 5.2) * khoang(t, 0.8, 8.4, 0.4),
      sua(the, ta, vai) {
        const p = the.muc, b = the.be; giauTay(p, 'T', 'P'); p.dat = 0; let x = 0, y = 0; for (const [t, [, a, c]] of LIEC) { const u = muot((ta - t) / 0.11); x = tron(x, a, u); y = tron(y, c, u) } const z = khoang(ta, 0.9, 8.55, 0.2), r = khoang(ta, REO, DAP - 0.2, 0.12)
        p.gx = tron(x * z, -0.35, r); p.gy = tron(y * z, 0.95, r); p.nhinRot = p.gx * 4.5; p.nham = 0; p.dx += (1 + 0.6 * len(ta, 4, 2)) * S(ta * 13) * z * 0.8; p.q += 0.018 * S(ta * 26) * z - 0.07 * r; p.rot += 1.6 * S(ta * 6.5) * z
        const l = this.lac(ta); b.hien = Math.min(nay((ta - 0.45) / 0.35), nay((this.D - 0.25 - ta) / 0.25)); b.dat = 0; b.rot = l; b.nhinRot = 0; vai.be.m.x = 806 + l * 1.7; vai.be.m.y = 352 + Math.abs(l) * 0.5; b.chan = null; for (const t of ['T', 'P']) b.tay[t] = { c: [phia(t) * 30, -16], k: 0.8 }
      },
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'), g2 = el(x.truoc, 'g'), m = x.vai.muc.m; x.vai.be.m.g.parentNode.append(x.vai.be.m.g)
        const THOAI = mien('M-24-86C-46-80-52-46-46-6C-42 38-28 66-8 72C6 74 14 60 10 44C6 34-8 34-14 28C-26 8-26-26-16-44C-10-50 4-46 10-56C16-72-6-90-24-86Z', M.son, vienGiay(9))
        const TINH = (t) => hop(-118, -12, 108, 0, 4, '#5e6773') + `<path d="M-112-8L-164-150" stroke="#3d4448" stroke-width="15" stroke-linecap="round"/><path d="M-103-22L-151-146" stroke="#9fd0e4" stroke-width="7" stroke-linecap="round" opacity="${r2(0.75 + 0.25 * S(t * 30))}"/>` + vach('M-60-15H70', '#3d4448', 6)
        const CHAO = hop(-150, -10, -30, 10, 9, GO_DAM) + mien('M-40-12H132C128 26 104 32 84 32H8C-14 32-36 26-40-12Z', '#3d4448') + E(46, -12, 86, 11, '#5b6468')
        return (ta, the, { hien }) => {
          const h = kep(hien), z = (i) => Math.min(nay((ta - 0.3 - i * 0.07) / 0.3), nay((this.D - 0.15 - ta) / 0.28)), p = the.muc, A = (X, Y) => m.raSan(p, [X, Y]), nhanh = 1.2, T = ta * nhanh, tay = (a, c, ph, w, t0) => (h < 0.03 ? '' : tayThem(a, [tron(a[0], c[0], h), tron(a[1], c[1], h)], ph * h, w, t0))
          s.innerHTML = gheXoay(0, h) + tay(A(20, -46), [838 + this.lac(ta) * 1.5, 356 + Math.abs(this.lac(ta)) * 0.5], -96, 5.2, 0.3) // tay ru em bé đi sau lưng bé
          // Tua thứ sáu thò lên từ sau mặt bàn, đập nút chuông, xong lại rụt xuống.
          const k6 = kep(Math.min(nay((ta - 5.95) / 0.35), nay((7.35 - ta) / 0.3))), u6 = ta < DAP - 0.14 ? 0 : kep((ta - DAP + 0.14) / 0.14) ** 2, c6 = [tron(300, 384, u6), tron(560 + 12 * S(ta * 16), YB - 80, u6)]
          let d = (k6 > 0.02 ? tayThem([330, YB + 40], [tron(330, c6[0], k6), tron(YB + 40, c6[1], k6)], tron(26, 74, u6) * k6, 4.8, 0.02) : '') + banLam(h)
          // 1. Gõ máy tính
          const go = Math.max(0, S(T * 25)); d += G(250, YB, 0, z(0), TINH(ta)); for (let i = 0; i < 4; i++) { const u = (T * 2.2 + i / 4) % 1; if (h > 0.9 && ta > 1 && ta < 8.5) d += mo(S(u * PI), G(300 + S(i * 2.4) * 34 - 20 * u, YB - 40 - 92 * u, (i - 1.5) * 22 * u, 1, hop(-10, -10, 10, 10, 4, M.trang))) }
          d += tay(A(-24, -34), [292 + 24 * S(T * 9), YB - 20 - 22 * go], 40, 4.8)
          // 2. Điện thoại kẹp bên đầu, bên kia nói không ngớt
          const rgT = 3 * S(T * 17); d += tay(A(-29, -47), [318, 494 + rgT], 40, 4.8) + G(334, 470 + rgT, -8 + rgT, z(1), THOAI) + mo(h, `<g transform="translate(262 440)">${songAm(0, 0, ta, 0.72 * khoang(ta, 1, 8.5, 0.3), 180, M.trang)}</g>`)
          // 3. Xào chảo: hất lên, rau và trứng lộn vòng
          const cu = (T * 1.15) % 1, hat = xung(cu, 0, 0.3), CX = 770, CY = 604 - 34 * hat
          d += G(818, YB, 0, z(2), hop(-78, -40, 78, 0, 9, '#5e6773') + hop(-60, -52, 60, -38, 4, '#3d4448') + cham(-44, -18, 8, M.nghe) + cham(0, -18, 8, M.trang) + cham(44, -18, 8, M.trang)); if (h > 0.5) for (let i = 0; i < 5; i++) { const X = 766 + i * 26, L = (24 + 10 * S(ta * 17 + i * 2)) * h; d += mien(`M${X - 10} 666Q${X - 12} ${f(666 - L * 0.6)} ${f(X + 3 * S(ta * 13 + i))} ${f(666 - L)}Q${X + 12} ${f(666 - L * 0.6)} ${X + 10} 666Z`, i % 2 ? '#f3bf3f' : '#e8622c') }
          for (const [i, m1, w] of [[0, M.luc, 17], [1, '#7fa765', 15], [2, M.cam, 13], [3, M.luc, 15], [4, M.trang, 18]]) { const u = kep((cu - 0.12 - i * 0.02) / 0.66), Y = 588 - 190 * 4 * u * (1 - u) * (0.72 + 0.09 * i), X = CX + 4 + i * 21 + 12 * S(u * PI) * (i - 2); d += mo(h, G(X, Math.min(Y, CY - 14), 360 * u + i * 40, 1, i === 4 ? E(0, 0, 26, 13, M.trang) + cham(0, -2, 9, M.nghe) : hop(-w, -8, w, 8, 7, m1))) }
          d += G(CX, CY, -7 * hat + 3 * S(ta * 22), z(2), CHAO) + tay(A(28, -37), [CX - 104, CY + 2 + 8 * hat], -30, 4.8)
          // 4. Ký giấy: mỗi tờ một chữ ký rồi bay đi
          const nk = 1.05 / nhanh, tk = Math.max(0, ta - 1), n = Math.floor(tk / nk), v = (tk - n * nk) / nk, ky = kep(v / 0.62), bay1 = kep((v - 0.72) / 0.28), to = (them = '') => hop(-74, -92, 74, 92, 5, M.trang, vienGiay(8)) + vach('M-50-62H44M-50-38H50M-50-14H30', '#cdbf9f', 7) + them, KY = `<path d="M-46 46C-30 8-18 14-26 44C-30 66-8 20 2 34C8 50 18 24 26 34C32 44 40 34 54 30" fill="none" stroke="${M.cham}" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(ky * 100)} 200"/>`
          d += G(512, 836, 2, z(3), to()); if (h > 0.9) d += mo(1 - bay1 * 0.6, G(512 + (n % 2 ? 1 : -1) * 250 * bay1 * bay1, 832 + 120 * bay1 * bay1 - 60 * S(bay1 * PI), (n % 2 ? 60 : -60) * bay1, 1, to(KY)))
          const bt = [512 - 46 + 100 * ky + (1 - ky) * 0, 866 - 12 + 15 * S(ky * 19) - 30 * xung(v, 0.62, 1)], nb = [bt[0] + 38, bt[1] - 44]; d += tay(A(6, -26), nb, -46, 4.8, 0.5) + mo(h, vach(`M${f(bt[0])} ${f(bt[1])}L${f(bt[0] + 60)} ${f(bt[1] - 74)}`, M.nghe, 13) + vach(`M${f(bt[0])} ${f(bt[1])}l7-9`, M.muc, 8)) + mo(h, E(nb[0], nb[1], 24, 19, 'var(--muc)'))
          // 5. Đồng hồ báo thức réo: hết tay, mọc luôn tua thứ sáu
          const rg = khoang(ta, REO, DAP, 0.05), dep = nay((ta - DAP) / 0.12), kd = Math.min(nay((ta - REO + 0.25) / 0.25), nay((8.5 - ta) / 0.25)); g.innerHTML = d; d = ''
          if (kd > 0.02) { const X = 384 + 5 * S(ta * 70) * rg, Y = YB - 10 * Math.abs(S(ta * 24)) * rg; d += mo(rg, songAm(X, Y - 54, ta * 1.6, 0.8, -90, M.son)) + `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(9 * S(ta * 60) * rg)}) scale(${r2(0.86 * kd * (1 + 0.22 * dep))} ${r2(0.86 * kd * (1 - 0.3 * dep))})">${vach('M-26-8L-36 0M26-8L36 0', '#5e6773', 9) + cham(-26, -88, 15, M.nghe) + cham(26, -88, 15, M.nghe) + cham(0, -48, 45, M.son, vienGiay(8)) + cham(0, -48, 34, M.trang) + (dep > 0.5 ? vach('M-20-56L-8-50L-20-44M20-56L8-50L20-44', M.muc, 5) : cham(-12, -52, 5.5, M.muc) + cham(12, -52, 5.5, M.muc)) + vach('M-9-34Q0-30 9-34', M.muc, 4)}</g>` + toe(ta, DAP, X, YB - 60, 92, VANG, 9, 13) }
          g2.innerHTML = d
        }
      },
    },
    闲: {
      lon: BL, dat: BY, D: 10, vai: { muc: { x: 512, them: ['mieng -39:1.15 0.85 cuoi 4.75 hau 6 cuoi 8 hau 8.4 cuoi 9.4 0'] } },
      dien: ['0.7 muc mat lo 2.1', '2.8 muc mat vui 1.9', '4.75 muc nhin phai', '6 muc nhin len', '7.95 muc mat tron 0.6', '8.6 muc mat lo 1.1'],
      /** Góc ghế: hai vòng, mặt hướng về ta thì chậm, quay lưng thì lướt nhanh. */
      goc: (t) => { const u = kep((t - 2.75) / 1.85), v = 4 * PI * (0.3 * u + 0.7 * (1 - (1 - u) ** 1.8)); return (v - 0.72 * S(v)) * deg },
      quay: (t) => khoang(t, 2.7, 4.65, 0.3),
      sua(the, ta, vai) {
        const p = the.muc, a = this.goc(ta), z = this.quay(ta); p.dat = 0; if (z > 0.01) { p.gx = p.gy = 0; p.nhinRot = 0 } p.q += 0.035 + 0.012 * S(ta * 1.7); p.rot += 2.5 * S(ta * 1.3) * (1 - z) - 3 * S(a / deg) * z
        // Tay buông thõng vắt qua mép bàn; ghế quay thì tay văng ra ngoài; rồi một tay cầm que thổi bong bóng.
        for (const t of ['T', 'P']) { const s = phia(t), vang = 1 - 0.5 * Math.abs(S(a / deg)); tayToi(vai, the, 'muc', t, [512 + s * 236, YB + 78 + 5 * S(ta * 1.6 + s)], Math.min(nay((ta - 0.35) / 0.4), 1 - muot((this.D - ta) / -0.3)), { k: 0.75, dai: 60, tr: 1 }); if (z > 0.01) p.tay[t] = phaTay(p.tay[t], { c: [s * 62 * vang, -52 + 6 * S(ta * 4 + s)], k: 0.35, dai: 40 }, z) }
        tayToi(vai, the, 'muc', 'P', this.que(ta).P, this.que(ta).u, { k: 0.8, dai: 62, tr: 1 }); p.rot += 4 * khoang(ta, 4.8, 6, 0.3); if (ta > 6 && ta < 8) { const b = this.bong(ta); p.gx = kep((b[0] - 512) / 220, -1, 1); p.gy = kep((b[1] - 590) / 200, -1, 0.6) }
      },
      que: (t) => ({ u: khoang(t, 4.6, 8.9, 0.3), P: [tron(700, 744, muot((t - 6) / 0.5)), tron(640, 700, muot((t - 6) / 0.5))] }),
      /** Quả bong bóng to: phồng ở đầu que, bay lên, lượn về đậu đúng chóp đầu mực rồi vỡ. */
      bong: (t) => { const u = muot((t - 6) / 1.95), a = [640, 650], b = [760, 240], c = [520, 176], w = 1 - u; return [w * w * a[0] + 2 * w * u * (b[0] + 260) + u * u * c[0], w * w * a[1] + 2 * w * u * b[1] + u * u * c[1]] },
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m, mg = m.mon.find((q) => q.lop === 'mat'), goc1 = (t) => (this.quay(t) > 0.01 ? this.goc(t) / deg : 0)
        mg.dong = (t) => `translate(${f(27 * S(goc1(t)))} 0)`; mg.sang = (t) => (C(goc1(t)) > 0.25 ? 1 : 0)
        const bb = (X, Y, r, t) => (r < 1 ? '' : `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(1 + 0.03 * S(t * 7))} ${r2(1 - 0.03 * S(t * 7))})"><circle r="${f(r)}" fill="#d9eef0" opacity=".5"/><circle r="${f(r)}" fill="none" stroke="${M.trang}" stroke-width="${f(3 + r * 0.05)}"/><path d="M${f(-r * 0.62)} ${f(-r * 0.2)}A${f(r * 0.66)} ${f(r * 0.66)} 0 0 1 ${f(-r * 0.1)} ${f(-r * 0.64)}" fill="none" stroke="${M.trang}" stroke-width="${f(3 + r * 0.09)}" stroke-linecap="round"/>${cham(f(r * 0.46), f(r * 0.4), f(r * 0.09), M.hongNhat)}</g>`)
        const vo = (t, a, X, Y, r) => toe(t, a, X, Y, r, M.trang, 9, 8, 0.3)
        return (ta, the, { hien }) => {
          const h = kep(hien), a = this.goc(ta), z = this.quay(ta); quayNguoi(m, z > 0.01 ? a % 360 : 0); const lung = z > 0.01 && C(a / deg) < 0; s.innerHTML = lung ? '' : gheXoay(a, h); let d = (lung ? gheXoay(a, h) : '') + banLam(h)
          // Cốc nước xà phòng: món duy nhất trên bàn
          d += G(846, YB, 0, nay(hien), hop(-44, -78, 44, 0, 10, M.trang) + hop(-44, -54, 44, -34, 0, '#8fc4d4') + E(0, -78, 44, 9, '#d9eef0'))
          for (let i = 0; i < 9; i++) { const t0 = i < 5 ? 0.7 + i * 0.55 : 5.1 + (i - 5) * 0.62, u = (ta - t0) / 3.4, X = 846 - 30 + ((i * 97) % 90) - (i > 4 ? 190 : 0) + S(ta * 1.7 + i) * 24 - u * (60 + (i % 3) * 60) , Y = 610 - 500 * u, r = (15 + ((i * 13) % 17)) * nay(u / 0.12); if (u > 0 && u < 0.93) d += bb(X, Y, r, ta + i); else if (u >= 0.93) d += vo(ta, t0 + 3.4 * 0.93, X, 610 - 465, r) }
          const q = this.que(ta); if (q.u > 0.3) { const P = m.raSan(the.muc, the.muc.tay.P.c); d += mo(kep(q.u * 2 - 0.6), `<g transform="translate(${f(P[0])} ${f(P[1])}) rotate(${f(tron(-58, -20, muot((ta - 6) / 0.5)))})">${vach('M0 26V-44', M.nghe, 9)}<circle cy="-66" r="23" fill="none" stroke="${M.nghe}" stroke-width="8"/></g>`) + tayNam(m, the.muc) }
          if (ta > 4.95 && ta < 8) { const r = 88 * muot((ta - 4.95) / 1.05), B = this.bong(ta); d += bb(B[0] + (88 - r) * 0.2, B[1], r, ta) } d += vo(ta, 8, ...this.bong(8), 110)
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 严: cạch một tiếng, ba học trò thẳng như thước ================= */
  const THUOC = 1.62, THUOC2 = 5.05, XTR = [606, 758, 896], YG = 872
  /** Tay cầm thước: 0 là giơ cao, 1 là chạm mặt bàn, -1 là buông thường. */
  const goThuoc = (t) => { const g = (a, l) => { const len1 = muot((t - a + 0.62) / 0.35), xuong = t < a - 0.12 ? 0 : kep((t - a + 0.12) / 0.12) ** 2; return { giu: len1, xuong } }, h = t < 3.9 ? g(THUOC) : g(THUOC2); return h }
  Object.assign(NHAN_VAT, {
    thaynghiem: {
      ten: 'Mực thầy giáo nghiêm', cao: 0.98, than: { w: 1, h: 1.04, seed: 91 }, mat: { y: -65, x: 12.5, to: 1.15 }, vai: [22, -44], tay: { mau: { ao: '#46505c', cuon: M.trang } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-48, '#46505c') + mien('M-13-45L0-10L13-45Z', M.trang) + vach('M-15-46L-0.500-9L15-46', '#323a44', 2.8) }, { lop: 'than', thu: 1, goc: [0, -41], ve: coAo(-42, M.trang) }, { lop: 'than', thu: 1, goc: [0, -41], lac: 1.2, ve: caVat(-41, M.nau, M.trang) },
        { lop: 'truoc', thu: 1, goc: [0, -110], vien: 1, ve: mien('M-24-100C-29-112-18-126-3-131C12-132 25-119 26-101C22-97 20-101 17-105C6-113-6-113-13-117C-13-109-18-104-20-99C-21-97-23-97-24-100Z', '#7d776d') + vach('M-13-117C-9-122-3-125 3-126M-2-113C8-114 16-110 21-104', '#5f5a52', 2) },
        { lop: 'mat', thu: 2, goc: [0, -65], theo: 0.9, ve: kinh(12.5, -65, 9.6, M.nghe) },
        { lop: 'mat', thu: 2, goc: [0, -78], theo: 1, ve: mien(goc([[-24, -83.5, 2], [-22.5, -87.5, 2], [-3.5, -77, 2], [-5, -73, 2]]), '#8f8a80') + mien(goc([[24.5, -84, 2], [23, -88, 2], [4, -77.5, 2], [5.5, -73.5, 2]]), '#8f8a80') },
      ],
    },
  })
  DO_THEM.thuocgo = (k, tay = 'P') => [{ lop: 'cam', thu: 3, tay, vien: 1, ve: mien(goc([[-5, 12, 2], [5, 12, 2], [5, -39, 2], [-5, -39, 2]]), '#e2b45c') + vach([-34, -28, -22, -16, -10].map((y, i) => `M5 ${y}H${i % 2 ? 1.5 : -0.5}`).join(''), '#8f6230', 1.6), dong: (t) => { const g = goThuoc(t); return `rotate(${f(tron(26, tron(-8, 97, g.xuong), g.giu) - 40 * muot((t - 8.1) / 0.5))})` } }]
  Object.assign(CANH, {
    严: {
      lon: 4.95, dat: 880, D: 9.3, vai: {
        a: { ai: 'hoctro', x: XTR[0], y: YG, lon: 0.74, the: { T: 'khep', P: 'khep' }, them: ['mieng -42:1.2 6.55 bi 7.9 0'] }, b: { ai: 'hoctro2', x: XTR[1], y: YG, lon: 0.74, the: { T: 'khep', P: 'khep' }, them: ['mieng -42:1.2 0.8 cuoito 1.62 0 6.6 bi 7.9 0'] }, c: { ai: 'hoctro3', x: XTR[2], y: YG, lon: 0.74, the: { T: 'khep', P: 'khep' }, them: ['mieng -42:1.2 0.8 cuoito 1.62 0 6.5 bi 7.9 0'] },
        thay: { ai: 'thaynghiem', x: 224, them: ['thuocgo P', 'mieng -46:1.2 0.9 ngang 1.62 rang 2.3 meo 8.6 0'] },
      },
      dien: ['0.4 thay nhin a', '0.5 thay mat gian 8.5', '0.5 a mat ngu 1.12', '0.6 b nhin phai', '0.6 c nhin trai', '0.8 b mat vui 0.8', '1.62 a mat hoang 1.6', '1.62 b mat hoang 1.6', '1.62 c mat hoang 1.6', '1.62 a nhin ta', '1.62 b nhin ta', '1.62 c nhin ta', '2.6 thay nhin b', '3.4 thay nhin c', '3.6 c nhin trai', '3.95 c nhin ta', '4.3 thay nhin a', '4.15 a mat ngu 0.9', '5.05 a mat hoang 1.2', '5.05 b mat hoang 0.9', '5.05 c mat hoang 0.9', '5.9 a nhin thay', '5.95 b nhin thay', '6 c nhin thay', '6.55 a mat chat 1.3', '6.6 b mat chat 1.3', '6.5 c mat chat 1.3', '6.5 thay nhin len', '7.3 thay nhin a', '7.95 a nhin ta', '7.95 b nhin ta', '7.95 c nhin ta', '7.95 a mat tron 0.9', '7.95 b mat tron 0.9', '7.95 c mat tron 0.9', '8 thay nhin ta'],
      sua(the, ta, vai) {
        const p = the.thay, g = goThuoc(ta), bat = (a) => nay((ta - a) / 0.1), z1 = 1 - bat(THUOC), gat2 = khoang(ta, 4.05, THUOC2, 0.06) * len(ta, 4.05, 0.7)
        p.tay.P = phaTay(p.tay.P, { c: [tron(50, 25, g.xuong), tron(-90, -45, g.xuong)], k: tron(1, 1.1, g.xuong), dai: 52, nghi: false, tr: 1 }, g.giu * (1 - muot((ta - 8.1) / 0.5))); p.tay.T = { c: [-35, -13], k: 0.8 }
        p.rot += -5 * g.giu * (1 - g.xuong) + 5 * g.xuong * (1 - len(ta, ta < 3.9 ? 2.2 : 5.6, 0.5)) + 3.5 * khoang(ta, 2.5, 4.2, 0.4); p.q -= 0.03; p.q += 0.05 * rung(ta, THUOC, 22, 7)
        // Trước tiếng thước: đứa ngủ gục, đứa nghiêng ngả tán chuyện. Sau tiếng thước: cả ba bật thẳng cùng một khung hình.
        const L = { a: [-10, 0.16], b: [6, 0.07], c: [-7, 0.07] }; for (const k in L) { const q = the[k], [r, n] = L[k], cuoi = k === 'a' ? 0 : 0.05 * Math.max(0, S(ta * 19)), thang = 1 - z1, run = khoang(ta, 6.55, 7.9, 0.1); q.nhinRot *= 0.4 * z1; q.rot += (r + 3 * S(ta * (k === 'a' ? 2.4 : 8))) * z1; q.q += (n + cuoi) * z1 - 0.075 * thang; q.dy -= 13 * xung(ta, THUOC, THUOC + 0.3) + (k === 'a' ? 9 : 5) * xung(ta, THUOC2, THUOC2 + 0.26); q.dx += 0.9 * S(ta * 50) * (run + 0.5 * khoang(ta, THUOC + 0.3, 2.6, 0.2)); q.dat = 0; if (k === 'a') { q.rot -= 11 * gat2; q.q += 0.2 * gat2 } q.chan = (i, [x, y]) => [x, y + 5 * z1 * S(ta * 6 + i)] }
        the.c.tay.T = phaTay(the.c.tay.T, { c: [-46, -78], k: 0.8, dai: 48 }, khoang(ta, 0.75, 1.5, 0.15)) // tay vừa phóng máy bay giấy
      },
      /** Máy bay giấy của trò thứ ba: lượn khắp lớp rồi đậu đúng đầu thầy. */
      bay(t, dau) { const P = [[850, 520], [700, 330], [800, 180], [900, 270], [690, 350], [440, 210], [250, 130], [110, 190], dau], u = kep((t - 1.1) / 5.2) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(u)), v = u - i, q = (k) => P[kep(k, 0, P.length - 1)], cr = (j) => 0.5 * (2 * q(i)[j] + (q(i + 1)[j] - q(i - 1)[j]) * v + (2 * q(i - 1)[j] - 5 * q(i)[j] + 4 * q(i + 1)[j] - q(i + 2)[j]) * v * v + (3 * q(i)[j] - q(i - 1)[j] - 3 * q(i + 1)[j] + q(i + 2)[j]) * v ** 3); return [cr(0), cr(1)] },
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.thay.m; bongSan(m)
        const bang1 = hop(478, 128, 972, 446, 10, GO_DAM) + hop(496, 146, 954, 428, 4, '#35594f') + hop(520, 440, 930, 460, 5, GO), chu1 = `<text x="725" y="318" text-anchor="middle" font-size="92" fill="${M.trang}" class="phan">1 + 1 = 2</text>`, ghe1 = hop(480, 864, 988, 888, 7, GO_NHAT) + hop(520, 886, 544, 960, 4, GO_DAM) + hop(924, 886, 948, 960, 4, GO_DAM)
        const ban1 = hop(366, 700, 386, 930, 4, GO_DAM) + hop(478, 700, 498, 930, 4, GO_DAM) + hop(346, 688, 518, 716, 7, GO_NHAT) + hop(346, 708, 518, 716, 4, GO)
        const mayBay = mien('M-50 4L46-16L-14 16Z', '#bfe0ea', vienGiay(7)) + mien('M-50 4L46-16L-34-20Z', '#8fc4d4') + mien('M-14 16L46-16L-22 4Z', '#6fa8c9')
        return (ta, the, { hien }) => {
          const h = kep(hien), rg = 6 * (rung(ta, THUOC, 40, 9) + rung(ta, THUOC2, 40, 9)), dau = m.raSan(the.thay, [2, -132]); s.innerHTML = san(800, hien) + mo(h, bang1 + chu1) + mo(h, ghe1)
          let d = mo(h, `<g transform="translate(0 ${f(rg)})">${ban1}</g>`); const cham1 = [440, 668]
          for (const a of [THUOC, THUOC2]) { d += toe(ta, a, cham1[0] + 30, cham1[1], 120, M.son, 11, 16, 0.42); const u = (ta - a) / 0.5; if (u > 0 && u < 1) d += mo(1 - u, songAm(480, 620, ta, 1.25, -40, M.son)) }
          const bz = khoang(ta, 0.55, 1.6, 0.1) + 0.9 * khoang(ta, 4.4, THUOC2, 0.1); if (bz > 0.02) for (let i = 0; i < 2; i++) { const u = (ta * 0.8 + i / 2) % 1; d += mo(bz * S(u * PI), G(XTR[0] - 50 - 24 * u, 606 - 90 * u, 10 * S(u * 6), 0.5 + 0.5 * u, vach('M-19-22H19L-19 22H19', M.trang, 11))) }
          if (ta > 1.1) { const A = this.bay(ta, dau), B = this.bay(ta + 0.03, dau), dx = B[0] - A[0], dy = B[1] - A[1], dau1 = muot((ta - 6.1) / 0.2), sx = dx < 0 && dau1 < 1 ? -1 : dau1 ? -1 : 1; d += mo(Math.min(1, (ta - 1.1) / 0.1) * h, `<g transform="translate(${f(A[0])} ${f(A[1] - 12 * dau1)}) scale(${sx} 1) rotate(${f(kep(Math.atan2(dy, Math.abs(dx) + 0.5) * deg, -50, 50) * (1 - dau1) + 4 * dau1 + 12 * rung(ta, 6.3, 14, 4))}) scale(1.5)">${mayBay}</g>`) }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 巧: tờ giấy gấp từng bước thành con hạc, hạc vỗ cánh bay ================= */
  const GX = 512, GY = 790, GK = 1.25, DO1 = M.son, DO2 = '#a32c22', DO3 = '#dd6a58', GAP = [1.0, 1.5, 2.0, 2.5, 3.0, 3.5], GD = 0.4, HA = 3.95, BAY = 4.75
  const da = (P, m) => `<path d="M${P.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}Z" fill="${m}" stroke="${m}" stroke-width="5" stroke-linejoin="round"/>`
  const nep = (d) => vach(d, 'rgba(0,0,0,.16)', 3.5)
  const pho = (A, B, u) => A.map((p, i) => [tron(p[0], B[i][0], u), tron(p[1], B[i][1], u)])
  /** Con hạc giấy, tâm ở thân. v: cánh vỗ từ -1 (hạ) tới 1 (giơ). mo: cánh xoè tới đâu, co: cổ và đuôi vươn tới đâu, dau: đầu đã bẻ chưa. mat: mắt mở. */
  const hac = (v, { xoe = 1, co = 1, dau = 1, mat = 1 } = {}) => {
    const g = (a, l, w, y0 = 26) => { const c = C(a), s = S(a); return [[-w * -s * 0 + -w * c * 0 - w, y0 - 6], [w, y0], [c * l, y0 + s * l]] }
    const gCo = tron(PI / 2 + 0.12, PI + 0.98, co), gDu = tron(PI / 2 - 0.12, -0.72, co), cay = g(gCo, 168, 20), dd = g(gDu, 150, 18), mui = cay[2], y1 = -26 - 128 * v * xoe, x1 = 62 * xoe
    const canh = (lech, k, m) => da([[-46 + lech, 12], [44 + lech, 8], [lech + x1 * k + 18, tron(20, y1 * k, xoe)]], m)
    return canh(-26, 0.96, DO2) + da(dd, DO2) + da([[cay[0][0] - 6, 34], [cay[1][0] + 4, 4], [mui[0], mui[1]]], DO1) + (dau > 0.02 ? da([[mui[0] + 9, mui[1] - 2], [mui[0] + 14, mui[1] + 21], [mui[0] - 46 * dau, mui[1] + 27 * dau]], DO3) : '') + da([[-54, 14], [0, -26], [54, 10], [0, 48]], DO1) + nep('M0-22V44') + canh(6, 1, DO3) + (mat > 0.02 ? cham(f(mui[0] + 4), f(mui[1] + 14), f(5 * mat), M.trang) : '')
  }
  Object.assign(CANH, {
    巧: {
      lon: 5.4, dat: 752, D: 9.6, vai: { muc: { x: 512, them: ['mieng -39:1.2 0.95 luoi 3.85 0 4 hau 4.6 0 4.9 cuoito 8.9 0', 'maHong 5 9'] } },
      dien: ['0.5 muc nhin xuong', '4.75 muc nhin ta', '4.8 muc mat tron 0.6', '5.4 muc mat sao 3.2', '8.7 muc mat vui 0.6'],
      /** Hạc bay: từ mặt bàn lên, một vòng quanh đầu, rồi lơ lửng ở góc trên bên trái. */
      duong(t) { const P = [[GX, GY], [780, 660], [838, 440], [700, 226], [440, 196], [212, 300], [196, 500], [330, 250], [620, 204], [800, 270], [800, 270]], u = muot(kep((t - BAY) / 3.4)) * 0.35 * 9 + kep((t - BAY) / 3.4) * 0.65 * 9, i = Math.min(8, Math.floor(u)), v = u - i, q = (k) => P[kep(k, 0, 10)], cr = (j) => 0.5 * (2 * q(i)[j] + (q(i + 1)[j] - q(i - 1)[j]) * v + (2 * q(i - 1)[j] - 5 * q(i)[j] + 4 * q(i + 1)[j] - q(i + 2)[j]) * v * v + (3 * q(i)[j] - q(i - 1)[j] - 3 * q(i + 1)[j] + q(i + 2)[j]) * v ** 3); return [1024 - cr(0), cr(1)] },
      /** Hai bàn tay lúc t: chỗ giữ và chỗ đang gấp. */
      tay(t) {
        const n = [[[-150, 0], [150, -110]], [[-30, 110], [150, 6]], [[-120, 20], [110, -60]], [[-112, 6], [112, 6]], [[-74, 40], [74, 40]], [[-126, -40], [120, -60]], [[-150, 40], [150, 40]]], d = [[-150, 0], [150, 110]]
        let A = n[0]; for (let i = 0; i < 6; i++) { const u = muot((t - GAP[i]) / GD); if (u > 0) A = pho(A, i === 0 ? d : n[i], 1); if (u > 0 && u < 1 && i < 6) { const e = [[[-150, 0], [150, 110]], [[-120, 60], [-30, 26]], [[-110, 0], [110, 0]], [[-46, -20], [46, -20]], [[-128, -84], [118, -84]], [[-150, 40], [150, 40]]][i]; A = pho(n[i], e, u) } else if (u >= 1) { const w = muot((t - GAP[i] - GD) / 0.1); const e = [[[-150, 0], [150, 110]], [[-120, 60], [-30, 26]], [[-110, 0], [110, 0]], [[-46, -20], [46, -20]], [[-128, -84], [118, -84]], [[-150, 40], [150, 40]]][i]; A = pho(e, n[i + 1], w) } }
        return A
      },
      sua(the, ta, vai) {
        const p = the.muc, z = khoang(ta, 0.6, 4.7, 0.3), [A, B] = this.tay(ta), dien = khoang(ta, 0.95, 3.95, 0.1); p.dat = 0
        this.ban = [z, [GX + A[0] * 1.32 - 12, GY + A[1] * 1.32], [GX + B[0] * 1.32 + 12, GY + B[1] * 1.32]]; if (z > 0.02) giauTay(p, 'T', 'P')
        p.rot += 2.2 * S(ta * 12.5) * dien; p.q += 0.02 * S(ta * 25) * dien + 0.07 * khoang(ta, 4, 4.6, 0.15) - 0.05 * khoang(ta, 4.6, 5, 0.2); if (ta < 4.7) { p.gy = tron(p.gy, 0.95, khoang(ta, 0.6, 4.7, 0.2)); p.nham *= 0.3 }
        if (ta > BAY && ta < 8.7) { const [X, Y] = this.duong(ta), k = khoang(ta, BAY, 8.7, 0.25); p.gx = kep((X - 512) / 260, -1, 1) * k; p.gy = kep((Y - 560) / 260, -1, 0.7) * k; p.nhinRot = p.gx * 6 }
        for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 50, -84 + 4 * S(ta * 9)], k: 1, dai: 56 }, khoang(ta, 5, 8.6, 0.4)); p.q -= 0.03 * Math.abs(S(ta * 5)) * khoang(ta, 5, 8.6, 0.3)
      },
      giay(t) {
        const u = GAP.map((a) => muot((t - a) / GD)), R = 142
        if (t < GAP[1]) { const y = -R * C(u[0] * PI); return da([[-R, 0], [R, 0], [0, R]], u[0] < 1 ? M.trang : DO1) + (u[0] < 1 ? da([[-R, 0], [R, 0], [0, y]], y < 0 ? '#fff' : DO1) : '') + (u[0] <= 0 ? vach(`M${-R} 0H${R}`, '#e4dccb', 3) : nep(`M${-R} 0H${R}`)) }
        if (t < GAP[2]) { const X = R * C(u[1] * PI), d = 36 * u[1]; return `<g transform="translate(${f(d)} 0)">${da([[-R, 0], [0, 0], [0, R]], DO1)}${da([[0, 0], [0, R], [X, 0]], X > 0 ? DO1 : DO3)}</g>` }
        const Q = [[0, -112], [112, 0], [0, 112], [-112, 0]]
        if (t < GAP[3]) { const P = pho([[36, 0], [36, 0], [36, R], [36 - R, 0]], Q, nay(u[2])); return da(P, DO3) + da([P[0], P[1], P[2]], DO1) + nep(`M${f(P[0][0])} ${f(P[0][1])}L${f(P[2][0])} ${f(P[2][1])}`) }
        if (t < GAP[4]) { const w = 112 * tron(1, 0.42, u[3]), y = -38 * u[3], b = 112 + 34 * u[3], x = 112 * C(u[3] * PI) * (u[3] > 0.5 ? 0.42 : 1); return da([[0, -112], [w, y], [0, b], [-w, y]], DO1) + (u[3] > 0 ? da([[0, -112], [w, y], [w * C(u[3] * PI), y + 26]], DO3) + da([[0, -112], [-w, y], [-w * C(u[3] * PI), y + 26]], DO3) : '') + nep(`M0-112V${f(b)}`) }
        const lon = u[5]; return hac(0.25 * lon, { xoe: nay(lon), co: nay(u[4]), dau: u[5], mat: nay((t - 4.5) / 0.2) })
      },
      dung(x) {
        const s = el(x.truoc, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m
        const ban2 = (h) => mo(kep(h), hop(-20, 690, 1044, 1060, 0, '#d9b27c') + hop(-20, 690, 1044, 704, 0, '#c99b60'))
        return (ta, the, { hien }) => {
          s.innerHTML = ban2(hien); let d = ''; const k = nay((hien - 0.1) / 0.9), bay = ta > BAY
          if (!bay) { const n = GAP.reduce((q, a) => q + xung(ta, a, a + GD), 0), th = xung(ta, 4.05, 4.7); d += `<g transform="translate(${GX} ${f(GY - 14 * n - 60 * khoang(ta, 2.75, 3.75, 0.3))}) rotate(${f(3 * S(ta * 25) * n + 4 * S(ta * 34) * th)}) scale(${r2(k * GK)})">${this.giay(ta)}</g>` }
          else { const [X, Y] = this.duong(ta), [X2] = this.duong(ta + 0.05), re = this.huong(ta), kb = muot((ta - BAY) / 0.3), z = Math.min(1, nay((this.D - 0.2 - ta) / 0.3)); d += `<g transform="translate(${f(X)} ${f(Y - 10 * S(ta * 15) * kb)}) scale(${r2(tron(1, re, kb) * z)} ${r2(z)}) rotate(${f((-7 + 5 * S(ta * 3)) * kb)}) scale(${r2(tron(GK, 1.08, kb))})">${hac(tron(0.25, 0.1 + 0.95 * S(ta * 15), kb), {})}</g>`
            for (let i = 1; i < 7; i++) { const t0 = ta - i * 0.13; if (t0 > BAY + 0.1 && ta < 8.6) { const [a, b] = this.duong(t0); d += sao(a + S(i * 2.3) * 26, b + 30 + i * 7, (22 - i * 2.6) * Math.abs(S(ta * 6 + i)), i % 2 ? VANG : M.trang) } } }
          for (let i = 0; i < 6; i++) { const a = GAP[i]; for (const q of [-1, 1]) { const u = (ta - a) / 0.34; if (u > 0 && u < 1) d += vach(`M${f(GX + q * (236 + 20 * u))} ${GY - 40 + (i % 3) * 30}q${q * 26} 26 ${q * 4} 62`, M.trang, f(9 * (1 - u))) } }
          for (let i = 0; i < 3; i++) { const u = (ta - 4.05 - i * 0.12) / 0.5; if (u > 0 && u < 1) d += mo(S(u * PI), vach(`M${f(GX - 26 + i * 26)} ${f(596 + 90 * u)}q${i * 8 - 8} 20 0 44`, M.trang, 7)) }
          d += toe(ta, 4.5, GX, GY - 20, 190, VANG, 12, 14, 0.5); const [z, A, B] = this.ban, q0 = (t, C1) => { const a = m.raSan(the.muc, [phia(t) * 22, -36]); return tayThem(a, [tron(a[0], C1[0], z), tron(a[1], C1[1], z)], phia(t) * -58 * z, 4.8, 0.3) }; if (z > 0.02) d += q0('T', A) + q0('P', B); g.innerHTML = d
        }
      },
      /** Hạc quay đầu về phía đang bay: 1 là đầu bên trái (dáng gốc), -1 là bên phải. */
      huong(t) { const h = kep((this.duong(t - 0.22)[0] - this.duong(t + 0.22)[0]) / 46, -1, 1); return tron(Math.abs(h) < 0.2 ? 0.2 : h, -1, muot((t - 7.7) / 0.3)) },
    },
  })

  /* ================= 傻: tìm kính khắp nơi, kính ở ngay trên đầu ================= */
  const pha = (a, b, u) => `color-mix(in srgb, ${b} ${Math.round(kep(u) * 100)}%, ${a})`
  const KINH = (k = 1) => `<g transform="scale(${k})">${[-12.6, 13.2].map((X) => `<circle cx="${X}" r="10.600" fill="#cfe4ea" fill-opacity=".38" stroke="${M.son}" stroke-width="4"/><path d="M${X - 5.5}-2.500Q${X - 4.5}-6 ${X - 1}-6.500" fill="none" stroke="${M.trang}" stroke-width="2.200" stroke-linecap="round"/>`).join('')}${vach('M-2-1.500Q0.300-4 2.600-1.500M-23-2L-29-5M23.600-2L29.600-5', M.son, 4)}</g>`
  const ROT_KINH = 6.75
  DO_THEM.kinhdau = () => [{ lop: 'truoc', thu: 0, goc: [0, -98], lac: 0.35, vien: 1, ve: KINH(), dong: (t) => { const u = kep((t - ROT_KINH) / 0.26) ** 2, l = t < ROT_KINH ? 5 * rung(t, 5.35, 22, 4) + 4 * rung(t, 1.0, 20, 5) : 0; return `translate(0 ${f(tron(-99, -52, u) - 5 * Math.abs(rung(t, ROT_KINH + 0.26, 16, 6)))}) rotate(${f(-5 * (1 - u) + l)})` } }]
  Object.assign(NHAN_VAT, {
    /* Tủ ba ngăn, mắt ở nóc. Ngăn kéo do cảnh kéo ra. */
    tungan: vat('Tủ ngăn kéo', 100, 128, goc([[-46, -121, 3], [-51, -121, 3], [-51, -128, 3], [51, -128, 3], [51, -121, 3], [46, -121, 3], [46, -7, 2], [40, 0, 3], [30, 0, 3], [28, -7, 2], [-28, -7, 2], [-30, 0, 3], [-40, 0, 3], [-46, -7, 2]]), { x: 14, y: -107, to: 1.75 }, () => [{ lop: 'than', thu: 0, goc: [0, -124], ve: hop(-52, -128.5, 52, -120.5, 3, GO_NHAT) }], { mau: { mau: '#8f5a30' } }),
  })
  const DOTU = { tat: mien('M-16-44H12L14-6C22 2 40 4 44 14C46 30 30 34 18 32C2 30-12 24-14 12Z', M.lam) + mien('M-16-44H12L12.500-30H-15.500Z', M.trang), chuoi: mien('M-46-14C-30 24 14 34 46 2L52-10L44-14C20 8-14 4-34-22Z', '#f0c743') + mien('M44-14L52-10L56-20L49-23Z', GO_DAM), sach: hop(-38, -26, 38, 26, 5, M.ngoc) + hop(-26, -26, -20, 26, 0, M.trang) + vach('M-6-8H24M-6 6H16', M.trang, 5), bong: cham(0, 0, 32, M.cam) + vach('M-31-6Q0 10 31-6M-6-31Q10 0-6 31', M.trang, 6), thia: vach('M-34 22L10-10', '#8d999c', 9) + E(24, -20, 22, 15, '#b4bfc1', 'transform="rotate(-36 24 -20)"'), non: mien('M-34 12C-34-26 34-26 34 12Z', M.nghe) + hop(-46, 8, 46, 20, 6, '#b57f1f'), no: `<g transform="scale(1.7)">${no(1, M.hong, M.trang)}</g>` }
  /** [món, lúc văng ra, chỗ rơi x, y, góc nằm]. */
  const VANG_RA = [['tat', 1.45, 110, 946, -20], ['sach', 1.75, 292, 962, 8], ['chuoi', 2.05, 484, 956, 6], ['bong', 2.35, 600, 962, 0], ['non', 3.35, 924, 962, 4], ['thia', 3.65, 196, 968, 10], ['no', 3.95, 392, 940, -12]]
  Object.assign(CANH, {
    傻: {
      lon: 5.3, dat: 896, D: 9.3, vai: { tu: { ai: 'tungan', x: 768, lon: 3.45 / 5.3 }, muc: { x: 318, them: ['kinhdau', 'mieng -38:1.25 0.95 ngang 4.4 meo 5.3 hau 6.4 meo 6.85 hau 7.35 cuoito 8.8 0', 'maHong 7.2 9', 'mohoi 2.4 6.4'] } },
      dien: ['0.7 muc mat lo 6.1', '0.5 muc nhin trai', '1.0 muc nhin tu', '0.9 tu nhin len', '1.4 tu mat tron 0.5', '2.6 tu nhin muc', '3.3 tu mat hoang 0.5', '4.4 tu mat lo 1.2', '4.4 muc nhin trai', '4.9 muc nhin phai', '5.6 muc nhin len', '6.76 tu mat tron 0.8', '7 muc nhin ta', '6.98 muc mat tron 0.5', '7.5 muc mat vui 1.3', '7.6 tu mat vui 1.2', '8.8 tu nhin ta'],
      ngan: [0, 0, 0],
      sua(the, ta, vai) {
        const p = the.muc, t = the.tu; nin(vai.tu.m, t, ta, this.D, 0.3); this.ngan = [khoang(ta, 1.2, 8.6, 0.18), khoang(ta, 3.1, 8.6, 0.18), 0]
        t.q += 0.06 * rung(ta, 1.25, 22, 7) + 0.06 * rung(ta, 3.15, 22, 7); t.rot += 1.5 * S(ta * 30) * (khoang(ta, 1.4, 2.6, 0.1) + khoang(ta, 3.3, 4.2, 0.1)); if (ta > 2.55 && ta < 6.7) { t.gx = -0.8; t.gy = -0.95 } // cái tủ biết kính ở đâu, cứ nhìn lên đầu mực
        const luc = khoang(ta, 1.05, 2.75, 0.2) + khoang(ta, 2.95, 4.25, 0.2), n = khoang(ta, 2.85, 4.25, 0.2), w = ta * 21, D0 = vai.tu.m.raSan(t, [-24, n > 0.5 ? -46 : -78])
        p.rot += 11 * luc + 1.6 * S(w) * luc + 4 * n; p.dx += 11 * luc; p.q += 0.05 * luc + 0.09 * n; p.gy = tron(p.gy, 0.8, luc)
        tayToi(vai, the, 'muc', 'P', [D0[0] + 22 * S(w), D0[1] - 18 - 26 * Math.max(0, C(w))], luc, { k: -0.25, dai: 50, tr: 1 })
        // Khum tay che trán ngó quanh, rồi gãi đầu ngay sát cặp kính.
        const ngo = khoang(ta, 4.4, 5.25, 0.2); p.tay.P = phaTay(p.tay.P, { c: [31, -66], k: 1.2, dai: 60, tr: 1 }, ngo); p.rot += 7 * S((ta - 4.4) * 7) * ngo
        const gai = khoang(ta, 5.3, 6.6, 0.22), X = vai.muc.m.raSan(p, [-38 + 2.5 * S(ta * 19), -96 + 2 * C(ta * 19)]); tayToi(vai, the, 'muc', 'T', X, gai, { k: 1.1, dai: 66, tr: 1 }); p.rot -= 4 * gai
        p.q += 0.1 * rung(ta, ROT_KINH + 0.2, 20, 6); const ngo2 = khoang(ta, 7.4, 8.8, 0.3); for (const k of ['T', 'P']) p.tay[k] = phaTay(p.tay[k], THE_TAY.nhunvai(phia(k)), ngo2); p.q -= 0.03 * Math.max(0, S(ta * 14)) * ngo2
      },
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'), nt = el(null, 'g'), m = x.vai.tu.m; m.g.after(nt); bongSan(m, x.vai.muc.m)
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.tu; s.innerHTML = san(792, hien)
          // Ngăn kéo: đóng thì phẳng, kéo ra thì mặt ngăn hạ xuống, to lên, lộ lòng ngăn tối.
          nt.innerHTML = [2, 1, 0].map((i) => { const y0 = [-83, -50, -18][i], [X, Y] = m.raSan(p, [0, y0]), o = this.ngan[i] ?? 0, k = nay(hien) * 3.45; return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(p.rot)}) scale(${r2(k)})">${o > 0.02 ? hop(-40, -14, 40, 10, 2, '#4b2c17') : ''}<g transform="translate(0 ${f(8 * o)}) scale(${r2(1 + 0.09 * o)})">${hop(-40, -14 + 6 * o, 40, 14, 3, GO)}${cham(0, f(3 * o), 4.2, VANG)}</g></g>` }).join('')
          let d = ''; for (const [ten, a, X, Y, gc] of VANG_RA) { const u = (ta - a) / 0.75; if (u <= 0) continue; const v = Math.min(1, u), het = nay((8.95 - ta) / 0.3), T = a < 3 ? 610 : 730, x1 = tron(700, X, v), y1 = tron(T, Y, v) - 4 * (a < 3 ? 400 : 480) * v * (1 - v), n = u > 1 ? -16 * Math.abs(rung(ta, a + 0.75, 14, 5)) : 0; d += G(x1, y1 + n, gc + (1 - v) * (X < 600 ? -520 : 420), Math.min(1.15, 0.5 + v) * het, `<g stroke="var(--giay)" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${DOTU[ten]}</g>`) }
          // Bong bóng nghĩ: đang tìm đúng cái thứ ở trên đầu.
          const kb = Math.max(Math.min(kep((ta - 0.75) / 0.55), kep((2.9 - ta) / 0.25)), Math.min(kep((ta - 4.6) / 0.5), kep((6.6 - ta) / 0.25))); d += bongNghi(596, 178, 412, 330, kb, `<g transform="translate(6 -6) rotate(${f(5 * S(ta * 3))})">${KINH(2.7)}</g>`, ta)
          const M1 = x.vai.muc.m, K = M1.raSan(the.muc, [22, -108]); for (const t0 of [0.9, 1.35, 2.7, 4.3, 5.9]) d += sao(K[0], K[1], 46 * xung(ta, t0, t0 + 0.5), M.trang); d += toe(ta, ROT_KINH + 0.24, ...M1.raSan(the.muc, [0, -52]), 170, VANG, 11, 13, 0.4)
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 呆: chim làm tổ trên đầu, trứng nở, vẫn không hay ================= */
  /** Chim nhỏ, chân ở (x, y), s: cỡ, h: hướng nhìn (-1 trái, 1 phải), v: đập cánh 0…1, cui: cúi đầu. */
  const chimNho = (x, y, s, h, v, t, cui = 0, ngam = 0) => { const k = S(t * 34); return `<g transform="translate(${f(x)} ${f(y)}) scale(${r2(-h * s)} ${r2(s)}) rotate(${f(-cui)})"><g stroke="var(--giay)" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${vach('M-10-8V0M4-7V0', M.cam, 4.6)}${v > 0.05 ? `<path transform="translate(-16 -46) rotate(${f(v * (46 + 46 * k))})" d="M4-6C-14-20-34-14-46 10C-30 18-8 14 2 6Z" fill="#33698f"/>` : ''}<path d="${outline([[-32, -84], [-16, -93], [2, -86], [11, -70], [24, -56], [44, -48], [66, -47, 0.5], [64, -35, 0.5], [44, -27], [26, -12], [4, -4], [-18, -7], [-35, -22], [-42, -44], [-42, -68]])}" fill="#4a90c2"/></g>${E(-20, -24, 17, 17, M.trang)}${ngam ? vach('M-62-44L-6-56M-54-62L-20-44', GO, 5) : ''}${mien('M-36-62L-56-55L-35-49Z', M.nghe)}${cham(-22, -68, 4.4, M.trang) + cham(-23, -68, 2, M.muc)}<path transform="translate(6 -44) rotate(${f(-v * (46 + 46 * k))})" d="M-4-8C14-18 38-6 48 18C32 26 8 22-2 8Z" fill="#33698f"/></g>` }
  const NO = [5.35, 5.6, 5.85]
  const dgBay = (P, u) => { const w = 1 - u; return [w * w * P[0][0] + 2 * w * u * P[1][0] + u * u * P[2][0], w * w * P[0][1] + 2 * w * u * P[1][1] + u * u * P[2][1]] }
  Object.assign(CANH, {
    呆: {
      lon: 5.3, dat: 918, D: 9.6, vai: { muc: { x: 512, them: ['mieng -37:1.25 0.65 ha 9.05 0'] } }, dien: ['0.6 muc mat do 8.45'],
      sua(the, ta) { const p = the.muc; p.nham = 0.75 * xung(ta, 7.95, 8.7); p.gx = p.gy = 0; p.nhinRot = 0; p.rot += -3.5 * muot((ta - 0.6) / 1.2) * muot((9.2 - ta) / 0.4) + 0.9 * S(ta * 0.9); p.q += 0.045 + 0.05 * rung(ta, 1.72, 18, 6) + 0.03 * rung(ta, 3.02, 18, 6) + 0.03 * rung(ta, 4.02, 18, 6); for (const k of ['T', 'P']) p.tay[k] = { c: [phia(k) * 36, -7], k: 0.6, dai: 42 } },
      /** Chim ở đâu lúc t (so với chóp đầu [X, Y]): bay tới, ngó mặt mực, tha cành hai chuyến, ấp, bón cho con. */
      chim(t, X, Y, day) {
        if (t < 1.05) return null; const ngoai = [1120, 200], trai = [-110, 220], D1 = [X, Y - day], chuyen = [[1.05, 1.7, ngoai, D1, 0], [2.42, 2.68, D1, ngoai, 0], [2.7, 3.02, ngoai, D1, 1], [3.24, 3.5, D1, trai, 0], [3.52, 4.02, trai, D1, 1]]
        for (const [a, b, A, B, n] of chuyen) if (t >= a && t < b) { const u = (t - a) / (b - a), q = dgBay([A, [(A[0] + B[0]) / 2, Math.min(A[1], B[1]) - 60], B], A === D1 ? u * u : 1 - (1 - u) ** 2); return { x: q[0], y: q[1], h: B[0] > A[0] ? 1 : -1, v: 1, n } }
        const ngoMat = khoang(t, 1.8, 2.4, 0.12), tr = khoang(t, 4.95, 9, 0.3); return { x: D1[0] - 6 + 118 * tr, y: D1[1] - 9 * Math.abs(S(t * 9)) * khoang(t, 5.6, 8.6, 0.2) + 16 * tr, h: -1, v: 0.55 * ngoMat + 0.5 * khoang(t, 6.2, 7, 0.1), cui: 34 * ngoMat + 14 * khoang(t, 4.2, 4.9, 0.2) + 12 * tr * Math.max(0, S(t * 5)), n: 0 }
      },
      dung(x) {
        const g = el(x.truoc, 'g'), m = x.vai.muc.m; m.mat.forEach((e, i) => e.parentNode.setAttribute('transform', `translate(${i ? 14 : -14} -53) scale(1.55)`)) // mắt to hơn cho thấy rõ là đờ ra
        return (ta, the) => {
          const [X, Y] = m.raSan(the.muc, [0, -110]), R = the.muc.rot, het = nay((9.3 - ta) / 0.3), tang = [nay((ta - 3.02) / 0.25), nay((ta - 4.02) / 0.25)], day = 10 + 34 * tang[0] + 22 * tang[1]; let d = '', to = ''
          // Nước dãi: đọng, dài ra, rơi tõm.
          const c = (ta - 1.6) % 2.5, [a, b] = m.raSan(the.muc, [7.5, -33]); if (ta > 1.6 && ta < 9) { const u = kep(c / 1.7), v = kep((c - 1.7) / 0.5), Z = b + 300 * v * v; if (v < 1) d += mien(`M${f(a - 5)} ${f(Z)}Q${f(a - 13)} ${f(Z + 20 + 34 * u)} ${f(a)} ${f(Z + 24 + 36 * u)}Q${f(a + 13)} ${f(Z + 20 + 34 * u)} ${f(a + 5)} ${f(Z)}Z`, '#8fcbe8') }
          const q = this.chim(ta, X, Y, day), cc = q ? mo(het, chimNho(q.x, q.y, 1.5, q.h, q.v, ta, q.cui, q.n)) : ''
          if (tang[0] > 0.02) {
            to += E(0, -26, 128 * tang[0], 25, '#6b4426'); if (ta > 4.5) [-52, 0, 52].forEach((ex, i) => { const n = nay((ta - NO[i]) / 0.28), l = 4 * S(ta * 46) * khoang(ta, NO[i] - 0.45, NO[i], 0.1)
              if (n < 0.02) to += `<g transform="translate(${ex} -46) rotate(${f(l)}) scale(${r2(nay((ta - 4.5 - i * 0.08) / 0.25))})">${E(0, 0, 25, 32, M.trang)}${E(-7, -10, 4, 5, '#cfc0a0')}${E(9, 4, 4, 5, '#cfc0a0')}${ta > NO[i] - 0.35 ? vach('M-22 2L-10-7L-1 4L10-6L22 2', '#8b8375', 4) : ''}</g>`
              else { const keu = Math.max(0, S(ta * 13 + i * 2.1)) * khoang(ta, 6, 8.8, 0.2); to += `<g transform="translate(${ex} ${f(-40 - 24 * n - 9 * keu)}) rotate(${f(5 * S(ta * 5 + i * 2))}) scale(${r2(0.6 + 0.4 * n)})">${cham(0, 0, 28, '#f3c94b')}${vach('M-4-27Q-8-40 0-43M3-27Q6-36 11-37', '#f3c94b', 5)}${cham(-10, -4, 4.6, M.muc) + cham(10, -4, 4.6, M.muc)}${mien(`M-9 6L0 ${f(1 - 7 * keu)}L9 6Z`, M.cam) + mien(`M-9 6L0 ${f(10 + 9 * keu)}L9 6Z`, '#b5532a')}${mien('M-26 8L-13 1L-2 10L10 1L26 8C26 34-26 34-26 8Z', M.trang)}</g>` } })
            to += mien(outline([[-136 * tang[0], -30], [-60, -14], [0, -10], [60, -14], [136 * tang[0], -30], [112, 8 + 10 * tang[1]], [46, 30 + 12 * tang[1]], [-46, 30 + 12 * tang[1]], [-112, 8 + 10 * tang[1]]]), GO, 'stroke="var(--giay)" stroke-width="8" paint-order="stroke"') + vach('M-118-10L-70 12L-20 2L30 16L84-2L122-12M-96 14L-40 28L10 18L62 30L100 10', GO_DAM, 6) + vach('M-130-22L-158-36M126-22L156-40M-84 22L-112 34M80 24L108 36', GO, 6) + vach('M-66-2L-28 14M34 0L70 14', GO_NHAT, 5)
            to = `<g transform="translate(${f(X)} ${f(Y + 4)}) rotate(${f(R)}) scale(${r2(het)})">${to}</g>` }
          d += ta > 4.05 ? cc + to : to + cc
          for (let i = 0; i < 5; i++) { const u = (ta - 6.1 - i * 0.5) / 1.1; if (u > 0 && u < 1) d += mo(S(u * PI), G(X - 90 + i * 44 + S(u * 7) * 14, Y - 130 - 90 * u, 8 * S(u * 8), 1, E(-9, 14, 10, 7.5, M.cham) + vach('M0 13V-20Q14-16 14-4', M.cham, 5))) }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 疯: nồi trên đầu, cưỡi chổi, cười ha hả ================= */
  DO_THEM.noidau = () => [{ lop: 'truoc', thu: 1, goc: [0, -92], lac: 0.5, vien: 1, ve: `<g transform="rotate(-6 0 -92)">${vach('M-36-98C-52-100-52-86-37-87M36-98C52-100 52-86 37-87', '#3f6f94', 6)}${mien(goc([[-35, -84, 3], [-34, -122, 13], [34, -122, 13], [35, -84, 3]]), M.lam)}${hop(-39, -90, 39, -81, 4, '#8db9d9')}${vach('M-23-112V-98', '#a9cfe6', 5)}</g>` }]
  /** Chạy qua chạy lại: [giây, chỗ]. */
  const PHI = [[0.85, 405], [1.95, 600], [2.2, 600], [3.55, 445], [3.8, 445], [5.1, 600], [5.35, 600], [6.0, 510], [20, 510]]
  const phiX = (t) => { if (t < 0.85) return 405; for (let i = 1; i < PHI.length; i++) if (t < PHI[i][0]) { const [a, x0] = PHI[i - 1], [b, x1] = PHI[i], u = kep((t - a) / (b - a)); return tron(x0, x1, 0.75 * u + 0.25 * muot(u)) } return 510 }
  const phiH = (t) => 1 - 2 * muot((t - 1.98) / 0.2) + 2 * muot((t - 3.58) / 0.2) - 2 * muot((t - 5.13) / 0.2) + 2 * muot((t - 6.05) / 0.22), GO_NOI = [6.55, 6.95, 7.35, 7.75]
  Object.assign(CANH, {
    疯: {
      lon: 5, dat: 878, D: 9.2, vai: { ho: { ai: 'muc', x: 888, y: 806, lon: 0.46, them: ['mieng -38:1.6 1.3 hau 3 ngang 5 hau 6.4 meo 8.6 0'] }, muc: { x: 405, them: ['noidau', 'mieng -38:1.25 0.8 hato 8.8 0'] } },
      dien: ['0.8 muc mat xoay 7.9', '1.2 ho mat tron 7.4'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, X = phiX(ta), v = (phiX(ta + 0.05) - phiX(ta - 0.05)) / 0.1, ph = kep(Math.abs(v) / 200), h = phiH(ta), w = (ta - 0.85) * 11.5, cuoi = khoang(ta, 0.8, 8.7, 0.2)
        m.x = X; m.y = 878; const nhay1 = Math.abs(S(w / 2)); p.dy -= 15 * nhay1 * ph; p.rot += h * (5 + 6 * S(w)) * ph; p.q += 0.05 * C(w) * ph + 0.035 * S(ta * 27) * cuoi * (1 - ph * 0.6); p.dat = 1 - 0.45 * nhay1 * ph; p.nhinRot = 0; p.gx = 0.35 * h * ph
        p.chan = (i, [a, b]) => [a + S(w + i * 1.5) * 9 * ph, b - Math.max(0, C(w + i * 1.5)) * 10 * ph]
        const dung = khoang(ta, 6.15, 8.5, 0.25); p.rot += -11 * h * xung(ta, 5.95, 6.6) + 3.5 * S(ta * 9) * dung
        // Một tay giữ cán chổi. Tay kia vung cái muôi, cuối màn gõ nồi keng keng.
        const s = h >= 0 ? 'P' : 'T', s2 = h >= 0 ? 'T' : 'P', e = phia(s); p.tay[s] = { c: [e * 42 * Math.max(0.55, Math.abs(h)), -28], k: 0.6, dai: 44, tr: 1, nghi: false }
        const go1 = GO_NOI.reduce((q, a) => q + khoang(ta, a - 0.12, a + 0.1, 0.09), 0); p.tay[s2] = phaTay({ c: [-e * (56 + 4 * S(w)), -72 + 12 * S(w * 0.5)], k: 0.9, dai: 58, nghi: false }, { c: [-e * tron(58, 50, go1), tron(-96, -98, go1)], k: 0.9, dai: 64, nghi: false }, dung); this.go = go1; this.tayMuoi = s2; p.q += GO_NOI.reduce((q, a) => q + 0.07 * rung(ta, a, 26, 8), 0)
        // Người qua đường nhìn theo, né sang một bên.
        const o = the.ho; o.gx = kep((X - 896) / 330, -1, 0) * khoang(ta, 0.9, 8.7, 0.2); o.gy = 0.1; o.nhinRot = 3 * o.gx; const gan = kep((X - 480) / 160) * khoang(ta, 1.2, 5.9, 0.2); o.rot += 9 * gan; o.dx += 3 * gan + 0.6 * S(ta * 45) * gan; o.q += 0.05 * gan
      },
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m; bongSan(m, x.vai.ho.m)
        const CHOI = `<g transform="translate(3 9)">` + vach('M-34-18L62-42', 'var(--giay)', 11) + vach('M-34-18L62-42', GO, 6.4) + mien(goc([[-32, -26, 3], [-28, -10, 3], [-64, 6, 3], [-76, 0, 3], [-75, -14, 3], [-66, -25, 3]]), '#e2b45c', `stroke="var(--giay)" stroke-width="2.600" paint-order="stroke"`) + vach('M-40-19L-71-6M-40-14L-62 1M-42-23L-67-17', '#b57f1f', 2.2) + vach('M-34-27L-29-10', M.son, 4.6) + '</g>'
        const MUOI = vach('M0 10V-30', 'var(--giay)', 9) + vach('M0 10V-30', '#8d999c', 5) + E(0, -38, 11, 9.5, '#b4bfc1', 'stroke="var(--giay)" stroke-width="2.400" paint-order="stroke"')
        return (ta, the, { hien }) => {
          s.innerHTML = san(790, hien); const p = the.muc, h = phiH(ta), z = nay(hien), hs = Math.abs(h) < 0.12 ? 0.12 : h, M1 = m.maTran(p).map((v) => v.toFixed(3)).join(' '); let d = ''
          for (let i = 0; i < 16; i++) { const a = 0.95 + i * 0.29, u = (ta - a) / 0.5, v = phiX(a + 0.05) - phiX(a - 0.05); if (u > 0 && u < 1 && Math.abs(v) > 12) d += bui(phiX(a), 884, u, 1.15, -Math.sign(v), '#e6d8b6') }
          d += `<g transform="matrix(${M1})"><g transform="scale(${r2(hs * z)} ${r2(z)})">${CHOI}</g>${[1, 3].map((i) => `<use href="#${m.chan[i].id}" stroke="var(--giay)" stroke-width="2.200"/><use href="#${m.chan[i].id}" fill="var(--muc)"/>`).join('')}</g>`
          const e = phia(this.tayMuoi), T = p.tay[this.tayMuoi].c, dung = khoang(ta, 6.15, 8.5, 0.25), gm = tron(e * (22 + 16 * S(ta * 9)), e * tron(20, -52, this.go), dung); d += `<g transform="matrix(${M1})"><g transform="translate(${f(T[0])} ${f(T[1])}) rotate(${f(gm)}) scale(${r2(z)})">${MUOI}<circle r="4.600" fill="var(--muc)"/></g></g>`
          const N = m.raSan(p, [e * 38, -112]); for (const a of GO_NOI) d += toe(ta, a, ...N, 90, VANG, 8, 13, 0.3) + (ta > a && ta < a + 0.38 ? mo(1 - (ta - a) / 0.38, songAm(N[0], N[1] - 10, ta, 1.05, e < 0 ? 200 : -20, M.son)) : '')
          const K = m.raSan(p, [0, -132]); for (let i = 0; i < 3; i++) { const a = ta * 4.4 + i * 2.094; d += mo(khoang(ta, 0.9, 8.6, 0.2), sao(K[0] + 128 * C(a), K[1] - 8 + 26 * S(a), 24 + 6 * S(a), i % 2 ? M.trang : VANG)) }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 狂: đêm rock ================= */
  const NHIP = (2 * PI) / 0.84, NHAY_R = 5.45, DAP_R = 6.15 // hai cú lắc đầu trong 0,84 giây
  Object.assign(CANH, {
    狂: {
      lon: 4.9, dat: 806, D: 9.4, vai: { muc: { x: 512, them: ['mieng -40:1.2 0.95 hato 2.6 leluoi 3.9 hato 5.3 rang 5.6 hato 8.9 0'] } },
      dien: ['0.9 muc mat chat 4.4', '5.3 muc mat lua 1.3', '6.6 muc mat chat 2.3'],
      goc: (t) => 15 * S(NHIP * t) * khoang(t, 0.8, 8.9, 0.3) * (1 - khoang(t, 5.1, 6.2, 0.15)),
      sua(the, ta, vai) {
        const p = the.muc, z = khoang(ta, 0.8, 8.9, 0.3), nh = Math.abs(S(NHIP * ta)), bay1 = kep((ta - NHAY_R) / (DAP_R - NHAY_R)), kk = S(bay1 * PI); p.nhinRot = 0; p.rot += this.goc(ta); p.dx += -this.goc(ta) * 0.35 + this.rung(ta) / vai.muc.m.s; p.q += (0.075 * nh - 0.03) * z * (1 - kk) + 0.13 * xung(ta, 5.15, NHAY_R) - 0.06 * kk + 0.16 * rung(ta, DAP_R, 18, 5); p.gy += 0.35 * nh * z
        p.dy -= 26 * kk; p.dat = 1 - 0.6 * kk; p.bong = kk; if (kk > 0) p.chan = (i, [a, b]) => [a * (1 + 0.7 * kk), b - 6 * kk * (i % 2)]
        // Tay trái bấm cần, tay phải quạt dây; lúc nhảy thì vung tay cả vòng như cối xay gió.
        const a = -1.2 + bay1 * 2 * PI * 1.5, quat = { c: [13 + 4 * S(ta * 30), -22 + 12 * S(ta * 30)], k: 1.5, dai: 58, tr: 1, nghi: false }, vung = { c: [22 + 52 * C(a), -52 + 48 * S(a)], k: 0.4, dai: 60, tr: 1, nghi: false }
        p.tay.T = phaTay(p.tay.T, { c: [-52, -49 + 3 * S(ta * 9)], k: 0.7, dai: 50, tr: 1, nghi: false }, z); p.tay.P = phaTay(phaTay(p.tay.P, quat, z), vung, khoang(ta, 5.2, 6.2, 0.12))
      },
      rung: (t) => 6 * S(t * 61) * (0.35 * khoang(t, 1, 8.8, 0.3) * Math.abs(S(NHIP * t)) + (t > DAP_R ? 1.6 * Math.exp(-(t - DAP_R) * 3.2) : 0)),
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'), dan = el(null, 'g'), m = x.vai.muc.m, DAU = Array.from({ length: 7 }, (_, i) => mantle({ seed: 40 + i * 3, w: 1, h: 0.94 })); m.gTruoc.append(dan) // đàn nằm giữa thân và hai bàn tay
        const GUI = `<g stroke="var(--giay)" stroke-width="2.600" stroke-linejoin="round" paint-order="stroke">${mien(goc([[-4, -5, 1], [-66, -4.5, 1], [-66, 4.5, 1], [-4, 5, 1]]), '#5c301a')}${mien(goc([[-64, -7, 2], [-84, -11, 2], [-88, 0, 3], [-80, 8, 2], [-64, 7, 2]]), M.son)}${mien(outline([[-8, -9, 0.4], [6, -20], [24, -28, 0.6], [20, -12], [36, 0], [22, 13], [28, 27, 0.6], [6, 21], [-8, 9, 0.4]]), M.nghe)}</g>` + hop(2, -8, 7, 8, 1, M.muc) + hop(13, -8, 18, 8, 1, M.muc) + vach('M-64-2H20M-64 2H20', M.trang, 1) + cham(25, 9, 2.4, M.trang) + vach('M-22-4V4M-34-4V4M-46-4V4', VANG, 1.6)
        const loa = (X, t) => { const k = 1 + 0.13 * Math.abs(S(NHIP * t)) * khoang(t, 0.8, 9, 0.2); return hop(X - 96, 424, X + 96, 786, 12, '#241b2e', 'stroke="#6f568c" stroke-width="6"') + [[668, 74], [508, 48]].map(([Y, r]) => cham(X, Y, r, '#4b3a5e') + cham(X, Y, f(r * 0.8 * k), '#8d999c') + cham(X, Y, f(r * 0.34 * k), '#2b2530')).join('') }
        const NOT = (m1) => E(-9, 14, 10, 7.5, m1) + vach('M0 13V-20Q14-16 14-4', m1, 5)
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc, rg = this.rung(ta), nh = Math.abs(S(NHIP * ta)), no1 = khoang(ta, DAP_R, 9, 0.12), M1 = m.maTran(p).map((v) => v.toFixed(3)).join(' ')
          let d = hop(-40, -40, 1064, 1064, 0, '#3b2a4a'); [['#f7d47c', 200, 0], ['#eba0ae', 420, 1.7], ['#7fc4bb', 620, 3.1], ['#8fc4e8', 830, 4.4]].forEach(([c, X, ph]) => { const a = 0.42 * S(ta * 1.9 + ph), X1 = X + 900 * Math.tan(a); d += `<path d="M${X - 14} -20H${X + 14}L${f(X1 + 130)} 880H${f(X1 - 130)}Z" fill="${c}" opacity="${r2(0.3 + 0.16 * nh)}"/>` }); d += [200, 420, 620, 830].map((X) => hop(X - 34, 18, X + 34, 56, 9, '#241b2e') + cham(X, 58, 17, '#fff3d0')).join('') + hop(-40, 772, 1064, 1064, 0, '#6b4a5c') + hop(-40, 772, 1064, 790, 0, '#93708a') + loa(134, ta) + loa(890, ta)
          s.innerHTML = `<g opacity="${r2(h)}"><g transform="translate(${f(rg)} ${f(rg * 0.6)})">${d}${E(512, 812, 230, 24, '#a98aa0')}${toe(ta, DAP_R, 512, 690, 330, M.trang, 16, 20, 0.45)}</g></g>`; d = ''
          // Tóc dài: gốc đứng yên trên đầu, ngọn văng trễ một nhịp.
          const tr = this.goc(ta - 0.13) - this.goc(ta), v = -0.9 * (this.goc(ta + 0.02) - this.goc(ta - 0.02)), bay1 = 42 * S(kep((ta - NHAY_R) / (DAP_R - NHAY_R)) * PI); let toc = ''
          for (let i = 0; i < 11; i++) { const k = (i - 5) / 5, a = [k * 17, -118 + 11 * Math.abs(k)], b = [k * 44 - tr * 0.4, -112 + 6 * Math.abs(k) - 14 * nh], c = Math.abs(k) < 0.35 ? [k * 60 + tr * 1.6 + v * 4, -86 - 24 * nh - bay1 * 0.6] : [k * 46 + tr * 2.2 + v * 5 + 3 * S(ta * 11 + i), -62 + 14 * Math.abs(k) - 26 * nh * h - bay1 + 5 * S(i * 2.3)]; toc += `<path d="${khucTua(a, b, c, (t) => 6.4 * (1 - t * 0.78))}" fill="${i % 2 ? '#e8622c' : '#d0482a'}"/>` }
          d += `<g transform="matrix(${M1})"><g transform="translate(0 -118) scale(${r2(nay((hien - 0.1) / 0.9))}) translate(0 118)">${toc}</g></g>`
          dan.innerHTML = `<g transform="translate(9 -13) rotate(${f(27 + 4 * S(NHIP * ta))}) scale(${r2(nay(hien))})">${GUI}</g>`
          const ta1 = khoang(ta, 0.95, 8.9, 0.2); if (ta1 > 0.02) { d += mo(ta1, songAm(210, 640, ta * 1.5, 0.95, -20, M.trang) + songAm(814, 640, ta * 1.5, 0.95, 200, M.trang)); for (let i = 0; i < 6; i++) { const u = (ta * 0.75 + i / 6) % 1, e = i % 2 ? 1 : -1; d += mo(ta1 * S(u * PI), G(512 + e * (190 + 130 * u + (i % 3) * 24), 560 - 330 * u, e * 14 * S(u * 9), 1.5, NOT(i % 3 ? '#f7d47c' : '#eba0ae'))) } }
          // Pháo lửa phụt lên sau cú nhảy
          if (no1 > 0.02) for (const X of [282, 742]) for (let i = 0; i < 12; i++) { const u = (ta * 1.5 + i / 12) % 1, k = ((i * 7) % 11) / 5 - 1; d += sao(X + k * 86 * u, 790 - 420 * u * (1.35 - u * 0.75) * (0.75 + 0.25 * C(i * 3)), 30 * S(Math.min(1, u * 1.2 + 0.1) * PI) * no1, i % 3 ? VANG : M.trang) }
          // Hàng khán giả đầu tiên, quay lưng về phía ta
          for (let i = 0; i < 7; i++) {
            const X = 44 + i * 156, n2 = Math.abs(S(NHIP * ta + i * 0.5)), Y = 1118 - 30 * n2 * ta1 - 70 * khoang(ta, DAP_R - 0.35, DAP_R + 0.35, 0.3) + 120 * (1 - h), sw = 14 * S(NHIP * 0.5 * ta + i)
            for (const e of [-1, 1]) { if (i % 3 === (e < 0 ? 1 : 0)) continue; const c = [X + e * 64 + sw, Y - 268 - 14 * n2], w = (t) => rongTay(4.1, 3, 2.6)(t) * 2.7; if (i % 2 === (e > 0 ? 0 : 1)) d += vach(`M${f(c[0])} ${f(c[1])}l${f(sw * 0.8)} -54`, ['#7fe0d0', '#f7d47c', '#f08aa6'][i % 3], 13); d += `<path d="${khucTua([X + e * 40, Y - 90], [X + e * 82, Y - 170], c, w)}" fill="#1d1a16" stroke="#8a6fae" stroke-width="7" paint-order="stroke" stroke-linejoin="round"/>` }
            d += `<path transform="translate(${f(X)} ${f(Y)}) scale(2)" d="${DAU[i]}" fill="#1d1a16" stroke="#8a6fae" stroke-width="3.600" paint-order="stroke"/>`
          }
          g.innerHTML = mo(h, d)
        }
      },
    },
  })

  /* ================= 勤: học từ lúc trăng lên tới lúc mặt trời mọc ================= */
  const CS = [552, 96, 926, 436], CX2 = 846, YH = 760, SACHX = [[1.25, M.son], [1.95, M.lam], [2.65, M.nghe], [4.75, M.ngoc], [5.25, M.tia], [5.75, M.cam], [6.25, M.luc]], SANG = 4.55
  Object.assign(CANH, {
    勤: {
      lon: 5.1, dat: 886, D: 9.4, vai: { muc: { x: 372, them: ['bangdau son', 'mieng -39:1.25 3.1 hato 3.85 0 6.95 cuoi 8 0', 'maHong 4.05 5.2'] } },
      dien: ['0.6 muc nhin xuong', '2.85 muc mat lo 0.3', '3.1 muc mat chat 0.75', '3.95 muc mat hoang 0.6', '4.6 muc nhin xuong', '6.85 muc nhin phai', '6.95 muc mat vui 0.95', '8 muc nhin xuong'],
      sua(the, ta) {
        const p = the.muc, viet = khoang(ta, 0.75, 2.8, 0.2) + khoang(ta, 4.6, 6.8, 0.2) + khoang(ta, 8, 9.2, 0.2), ngap = khoang(ta, 3, 3.85, 0.25), vo = khoang(ta, 3.88, 4.5, 0.12), ngu1 = khoang(ta, 2.6, 3.1, 0.2); p.dat = 0; if (viet > 0.5) { p.gy = 0.9; p.gx = 0.25; p.nhinRot = 1.5; p.nham *= 0.5 }
        p.q += 0.012 * S(ta * 22) * viet - 0.06 * ngap + 0.08 * ngu1 + 0.05 * rung(ta, 4.06, 26, 7) + 0.05 * rung(ta, 4.28, 26, 7); p.rot += 1.5 * S(ta * 5) * viet - 5 * ngap + 6 * ngu1; this.viet = viet; this.vo = vo
        // Buồn ngủ thì tự vỗ má hai cái rồi học tiếp.
        const c = Math.abs(S((ta - 3.95) * 14)); for (const t of ['T', 'P']) p.tay[t] = phaTay({ c: [phia(t) * 14, -38], k: 0.1, dai: 1, nghi: false }, { c: [phia(t) * tron(27, 40, c), -44], k: 1.1, dai: 58, tr: 1, nghi: false }, vo)
      },
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m, id = maId('cs'), [x0, y0, x1, y1] = CS
        return (ta, the, { hien }) => {
          const h = kep(hien), dem = 1 - muot((ta - SANG) / 1.7), binh = muot((ta - 4.2) / 1.1) * (1 - muot((ta - 5.5) / 1.3)), troi = pha(pha('#a9d0e4', '#3f5a7c', dem), '#f0b48c', binh * 0.85), tu = kep((ta - 0.4) / 4), mt = [tron(630, 866, tu), 210 - 90 * S(tu * PI) + 330 * tu ** 3], mtr = [646, tron(540, 262, nay((ta - 5) / 1.7))], den = dem > 0.45 ? 1 : 0, DX = 128
          let d = mo(0.62 * dem, hop(-20, -20, 1044, 1044, 0, '#54708f')) + `<clipPath id="${id}">${hop(x0, y0, x1, y1, 6, '#000')}</clipPath><g clip-path="url(#${id})">${hop(x0, y0, x1, y1, 0, troi)}`
          for (const [X, Y, r, i] of [[600, 150, 11, 0], [700, 130, 9, 1], [812, 176, 12, 2], [884, 134, 9, 3], [664, 262, 9, 4], [880, 250, 10, 5], [780, 320, 8, 6]]) d += mo(dem, sao(X, Y, r * 1.5 * (0.7 + 0.3 * S(ta * 2.4 + i * 2)), '#f8edd6'))
          d += cham(f(mt[0]), f(mt[1]), 50, '#f7e2a4') + cham(f(mt[0] - 14), f(mt[1] - 10), 9, '#e8cd85') + cham(f(mt[0] + 16), f(mt[1] + 14), 7, '#e8cd85')
          if (ta > 5) { let tia = ''; for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI + ta * 0.35; tia += `M${f(mtr[0] + C(a) * 76)} ${f(mtr[1] + S(a) * 76)}L${f(mtr[0] + C(a) * 94)} ${f(mtr[1] + S(a) * 94)}` } const vui1 = ta > 6.9 && ta < 8.2; d += vach(tia, '#f7d47c', 11) + cham(mtr[0], f(mtr[1]), 62, '#f2b632') + (vui1 ? vach(`M${mtr[0] - 32} ${f(mtr[1] + 5)}q10-17 20 0M${mtr[0] + 12} ${f(mtr[1] + 5)}q10-17 20 0`, M.muc, 7) : [-22, 20].map((q) => cham(f(mtr[0] + q - 7), f(mtr[1] + 5), ta > 5.9 && ta < 6.8 ? 11 : 8, M.muc)).join('')) }
          d += mien(`M${x0} ${y1}V${y1 - 52}Q${x0 + 90} ${y1 - 104} ${x0 + 190} ${y1 - 58}T${x1} ${y1 - 70}V${y1}Z`, pha('#8fb07a', '#2f4a58', dem)) + '</g>' + `<path d="M${x0} ${y0}H${x1}V${y1}H${x0}ZM${(x0 + x1) / 2 + 40} ${y0}V${y1}" fill="none" stroke="${M.trang}" stroke-width="17" stroke-linejoin="round"/>` + hop(x0 - 26, y1 + 4, x1 + 26, y1 + 28, 6, M.trang)
          // Nắng sớm hắt vào phòng
          s.innerHTML = mo(h, d + mo(0.4 * muot((ta - 5.6) / 1), mien(`M${x0} ${y1 + 28}H${x1}L${x1 - 210} 1044H${x0 - 330}Z`, '#fbe9b4')) + mo(0.6 * den, mien(`M${DX + 20} 502L${DX + 96} 548L${DX + 470} ${YH + 6}H${DX - 90}Z`, '#fbe39a'))); d = ''
          // Bàn: mặt bàn nhìn chếch, trên có quyển vở mở
          d += mo(h, hop(-20, YH + 80, 1044, 1060, 0, GO_DAM) + hop(-20, YH, 1044, YH + 92, 0, GO_NHAT) + hop(-20, YH + 80, 1044, YH + 98, 0, GO))
          d += G(DX, YH + 22, 0, nay(hien), E(0, 0, 62, 15, '#23446a') + vach('M0-6L-30-150L34-262', M.cham, 14) + cham(-30, -150, 12, VANG) + `<g transform="translate(38 -262) rotate(34)">${den ? cham(16, 34, 21, '#fff3d0') : cham(16, 34, 17, '#cdbf9f')}${mien(goc([[-14, -26, 10], [46, -26, 10], [74, 30, 5], [-42, 30, 5]]), M.cham)}</g>`)
          const VX = 392, VY = YH + 42, v = Math.max(0, (ta - 0.8) / 0.62) % 1; let vo1 = mien(`M-138-26Q-70-46 0-24Q70-46 138-26L162 38Q80 16 0 42Q-80 16-162 38Z`, M.trang, vienGiay(8)) + vach('M0-24V42', '#cdbf9f', 5) + vach('M-120-14Q-70-26-22-10M-126 4Q-74-8-22 8M-134 22Q-78 10-22 26', '#a9b7c2', 5) + `<path d="M24-10Q72-26 118-14M24 8Q76-8 126 4M24 26Q80 10 134 22" fill="none" stroke="${M.cham}" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(100 * v)} 200"/>`
          const lat = kep(SACHX.reduce((q, [a]) => q + khoang(ta, a - 0.3, a, 0.14), 0)); if (lat > 0.02) { const a = lat * PI; vo1 += mien(`M0-24Q${f(60 * C(a))} ${f(-46 - 50 * S(a))} ${f(136 * C(a))} ${f(-28 - 74 * S(a))}L${f(156 * C(a))} ${f(34 - 70 * S(a))}Q${f(70 * C(a))} ${f(14 - 40 * S(a))} 0 42Z`, '#f3ead6') } d += G(VX, VY, 0, nay(hien), vo1)
          // Học xong quyển nào, quyển ấy bay lên chồng
          SACHX.forEach(([a, mau], i) => { if (ta < a) return; const u = kep((ta - a) / 0.5), w = [88, 80, 84, 74, 82, 76, 70][i], [X1, Y1] = cung([VX, VY - 30], [CX2 + [0, 10, -8, 6, -10, 8, -2][i], YH + 26 - i * 37], u, 150); d += G(X1, Y1 - 6 * Math.abs(rung(ta, a + 0.5, 18, 7)), (1 - u) * -80, nay((9.1 - ta) / 0.3), hop(-w, -34, w, 0, 6, mau, 'stroke="var(--giay)" stroke-width="6" paint-order="stroke"') + hop(-w + 16, -28, w + 1, -6, 2, M.trang) + vach(`M${-w + 24}-20H${w - 6}M${-w + 24}-13H${w - 6}`, '#d8cfbd', 2.5)) })
          // Hai tay: tay trái giữ vở, tay phải cầm bút viết theo dòng
          const kt = h * (1 - this.vo), hang = Math.floor(v * 3), vv = (v * 3) % 1, but = this.viet > 0.1 ? [VX + 26 + 100 * vv, VY - 12 + hang * 18 + 5 * S(ta * 40) * this.viet] : [VX + 70, VY + 10]; if (kt > 0.03) { const A = (X, Y) => m.raSan(the.muc, [X, Y]), t1 = (a, c, ph) => tayThem(a, [tron(a[0], c[0], kt), tron(a[1], c[1], kt)], ph * kt, 4.7, 0.3); d += t1(A(-23, -36), [VX - 132, VY + 6], 46) + mo(kt, vach(`M${f(but[0])} ${f(but[1])}l58-82`, M.nghe, 13) + vach(`M${f(but[0])} ${f(but[1])}l6-9`, M.muc, 9)) + t1(A(24, -36), [but[0] + 36, but[1] - 50], -46) }
          for (const a of [4.06, 4.28]) d += toe(ta, a, ...m.raSan(the.muc, [0, -46]), 170, M.trang, 10, 11); g.innerHTML = d
        }
      },
    },
  })

  /* ================= 富 穷: nhà ở sau lưng, mực ở giữa. Một bên biệt thự, một bên lều dột ================= */
  const DOI1 = '#6d2f55', YP = 930
  Object.assign(NHAN_VAT, {
    mucgiau: {
      ten: 'Mực nhà giàu', cao: 0.94, than: { w: 1.04, h: 1.02, seed: 95 }, mat: { y: -64, x: 12, to: 1.15 }, vai: [22, -43], vayGoc: [54, -86], tay: { mau: { ao: DOI1, cuon: M.trang } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-47, DOI1) + mien('M-14-45L0-9L14-45Z', M.trang) + vach('M-16-46L-0.500-8L16-46', '#4d1f3c', 3) + mien('M17-34L26-37L25-30L18-29Z', VANG) }, { lop: 'than', thu: 1, goc: [0, -40], ve: coAo(-42, M.trang) + `<g transform="translate(0 -37) scale(.5)">${no(1, VANG, '#b57f1f')}</g>` },
        { lop: 'than', thu: 2, goc: [0, -36], lac: 0.8, ve: vach('M-15-42Q-12-19 0-17Q12-19 15-42', VANG, 3.6) + cham(0, -15, 7, VANG, 'stroke="#b57f1f" stroke-width="1.600"') + vach('M-2.500-18L0-15L2.500-18M0-15V-11M-2.500-13.500H2.500', '#8a5d14', 1.3) },
      ],
    },
    mucngheo: {
      ten: 'Mực nhà nghèo', cao: 0.9, than: { w: 0.96, h: 1, seed: 97 }, mat: { y: -62, x: 12, to: 1.2 }, vai: [21, -41], tay: { mau: { ao: '#9a8f7c', ngan: 27, rong: [5.6, 6] } },
      mon: () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, '#9a8f7c') + mien('M-9-49Q0-38 9-49Z', M.muc) + vach('M-40-14L-28-20L-20-13L-10-19L0-12L10-18L20-13L30-20L40-14', '#7d7363', 2.4) }, { lop: 'than', thu: 1, goc: [-13, -29], ve: `<g transform="rotate(-9 -13 -30)">${hop(-21, -38, -5, -23, 1.5, M.lam)}${vach('M-23-34H-19M-23-28H-19M-7-34H-3M-7-28H-3M-17-40V-36M-10-40V-36M-17-25V-21M-10-25V-21', M.trang, 1.5)}</g>` }, { lop: 'than', thu: 2, goc: [14, -27], ve: `<g transform="rotate(11 14 -28)">${hop(8, -35, 21, -22, 1.5, '#c98d56')}${vach('M6-31H10M6-26H10M19-31H23M19-26H23M12-37V-33M17-37V-33M12-24V-20M17-24V-20', M.muc, 1.5)}</g>` }],
    },
    /* Xe sang: mui dài, nẹp vàng. */
    xesang: vat('Xe sang', 200, 78, outline([[-96, -22, 0.5], [-98, -38], [-90, -47, 0.6], [-60, -51, 0.4], [-44, -72, 0.6], [-26, -78], [10, -77], [26, -70, 0.6], [42, -51, 0.4], [84, -47, 0.7], [99, -36], [98, -18, 0.6], [88, -13, 0.4], [-88, -13, 0.4]]), { giua: 6, x: 14, y: -37, to: 1.7 }, () => [
      { lop: 'than', thu: 0, goc: [0, -60], ve: mien(outline([[-50, -52, 0.3], [-39, -68, 0.6], [-25, -72], [-12, -72, 0.4], [-12, -52, 0.3]]), '#cfe4ea') + mien(outline([[-5, -52, 0.3], [-5, -72, 0.4], [9, -71], [21, -65, 0.6], [32, -52, 0.3]]), '#cfe4ea') },
      { lop: 'than', thu: 1, goc: [0, -20], ve: hop(-98, -25, 98, -19, 3, VANG) + E(95, -36, 5, 7, '#fff3d0') + E(-95.5, -36, 3.5, 6, M.cam) + vach('M96-29V-24', VANG, 5) + vach('M78-49L84-57L90-49', VANG, 3) },
      ...[-58, 58].map((x) => ({ lop: 'than', thu: 2, goc: [x, -17], ve: cham(x, -17, 21, '#4b1622') + cham(x, -17, 17, M.muc) + cham(x, -17, 10.5, VANG) + vach(`M${x - 8}-17H${x + 8}M${x}-25V-9`, '#b57f1f', 2.4) })),
    ], { mau: { mau: '#8c2a3a' } }),
  })
  const NHANV = `<g>${vach('M-6 1Q0 5 6 1', VANG, 4.4)}<g transform="translate(0 -5)">${mien('M-7 0L-4.500-5H4.500L7 0L0 8Z', '#9fe0e8', `stroke="${M.trang}" stroke-width="1.500" stroke-linejoin="round"`)}</g></g>`
  /** Biệt thự: gốc giữa chân tường, rộng khoảng 470. */
  const BIETTHU = (() => {
    const so = (x, y, w, h) => hop(x - w - 5, y - h - 5, x + w + 5, y + h + 5, 4, VANG) + hop(x - w, y - h, x + w, y + h, 2, '#8fc0d4') + vach(`M${x} ${y - h}V${y + h}M${x - w} ${y}H${x + w}`, M.trang, 4), cot = (x) => hop(x - 11, -196, x + 11, 0, 3, M.trang) + hop(x - 17, -204, x + 17, -192, 3, VANG) + hop(x - 17, -12, x + 17, 0, 3, VANG)
    return hop(-228, -330, 228, 0, 4, '#f4e6c8') + mien(goc([[-250, -326, 4], [-196, -412, 6], [196, -412, 6], [250, -326, 4]]), M.cham) + hop(-240, -334, 240, -318, 4, VANG) + hop(-228, -196, 228, -184, 0, '#dcc79c') + [-176, -100, 100, 176].map((x) => so(x, -258, 22, 36)).join('') + [-176, 176].map((x) => so(x, -94, 24, 44)).join('')
      + hop(-92, -200, 92, 0, 0, '#e8d5aa') + mien(goc([[-122, -200, 3], [0, -300, 5], [122, -200, 3]]), M.trang) + mien(goc([[-92, -210, 3], [0, -284, 4], [92, -210, 3]]), '#f4e6c8') + cham(0, -238, 15, VANG) + hop(-40, -152, 40, 0, 4, '#5c301a') + hop(-34, -146, -3, 0, 2, GO_DAM) + hop(3, -146, 34, 0, 2, GO_DAM) + cham(-9, -70, 5, VANG) + cham(9, -70, 5, VANG) + cot(-84) + cot(84) + hop(-112, -8, 112, 10, 3, M.trang) + hop(-128, 8, 128, 26, 3, '#ece2cc') + cham(0, -424, 15, VANG)
      + [-206, -140, 146, 210].map((x) => cham(x, -30, 32, '#5d7a4c') + cham(x - 7, -37, 18, '#7a9a62')).join('')
  })()
  const TIEN = (m) => hop(-34, -96, 34, 0, 6, m, `stroke="${M.trang}" stroke-width="5" paint-order="stroke"`) + `<circle cy="-52" r="19" fill="none" stroke="${M.trang}" stroke-width="4"/>` + vach('M-8-63L0-52L8-63M0-52V-40M-7-49H7', M.trang, 4)
  const XU = (k) => `<g transform="scale(${r2(Math.max(0.12, Math.abs(k)))} 1)">${cham(0, 0, 24, VANG, 'stroke="#b57f1f" stroke-width="5"')}${hop(-6, -9, 6, 9, 1, '#b57f1f')}</g>`
  const DI_RA = [0.85, 2.15]
  Object.assign(CANH, {
    富: {
      lon: 5, dat: YP, D: 9.4, vai: { xe: { ai: 'xesang', x: 784, y: 886, lon: 0.385 }, muc: { ai: 'mucgiau', x: 500, them: ['mieng -45:1.15 2.25 cuoi 4.2 cuoito 5.4 cuoi 8.6 0'] } },
      dien: ['0.8 xe nhin muc', '2.3 muc nhin phai', '2.5 xe mat vui 0.9', '3.5 muc nhin ta', '3.55 muc mat vui 0.9', '4.6 muc mat lo 2.5', '5 xe nhin muc', '7.2 muc nhin ta', '7.3 muc mat nhayP 0.9', '7.4 xe mat vui 1'],
      sua(the, ta, vai) {
        const p = the.muc, u = muot((ta - DI_RA[0]) / (DI_RA[1] - DI_RA[0])), di = khoang(ta, ...DI_RA, 0.15); nin(vai.xe.m, the.xe, ta, this.D, 0.2); the.xe.q += 0.07 * rung(ta, 2.5, 26, 6) + 0.06 * rung(ta, 2.75, 26, 6) + 0.05 * rung(ta, 7.4, 24, 6)
        // Bước từ cửa biệt thự ra, càng gần càng to.
        vai.muc.m.x = tron(266, 500, u); vai.muc.m.y = tron(842, YP, u); p.hien *= tron(0.4, 1, u); const w = (ta - DI_RA[0]) * 13; p.dy -= 5 * Math.abs(S(w)) * di; p.rot += 4 * S(w) * di; if (di > 0.01) p.chan = (i, [a, b]) => [a + 7 * S(w + i * 1.6) * di, b - 7 * Math.max(0, C(w + i * 1.6)) * di]
        const nhan = khoang(ta, 2.3, 4.1, 0.3) + khoang(ta, 7.1, 8.5, 0.3), quat = khoang(ta, 4.35, 7, 0.3); p.tay.P = phaTay(phaTay(p.tay.P, THE_TAY.hong(1), khoang(ta, 4.2, 7.1, 0.3)), { c: [47 + 2 * S(ta * 6), -70], k: 1.1, dai: 58, nghi: false }, nhan)
        p.tay.T = phaTay(phaTay(p.tay.T, THE_TAY.hong(-1), khoang(ta, 2.2, 4.3, 0.3)), { c: [-51, -62 + 3 * S(ta * 10)], k: 1, dai: 56, nghi: false }, quat); p.rot += 3 * nhan - 3 * quat + 1.5 * S(ta * 5) * quat; p.q -= 0.03 * nhan
      },
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m; bongSan(m, x.vai.xe.m)
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc, z = nay(hien); s.innerHTML = san(800, hien) + `<g transform="translate(266 826) scale(${r2(0.96 * (0.6 + 0.4 * z))} ${r2(1.08 * z)})">${BIETTHU}</g>` + mo(h * muot((ta - 0.4) / 0.4), mien(`M226 852H306L${620} 1044H${330}Z`, '#a93327') + vach('M226 852L330 1044M306 852L620 1044', VANG, 7)); let d = ''
          // Nhẫn kim cương trên tay phải, lấp lánh
          const ve = (t, s1) => { const [X, Y] = m.raSan(p, p.tay[t].c), k = m.s * p.hien; return h < 0.05 ? '' : `<g transform="translate(${f(X)} ${f(Y - 2 * k)}) rotate(${s1 * 14}) scale(${r2(k * 0.95 * z)})">${NHANV}</g>` }
          const q = khoang(ta, 4.35, 7, 0.3), [qx, qy] = m.raSan(p, p.tay.T.c); if (q > 0.02) { const ph = 13 * S(ta * 10); for (let i = 0; i < 6; i++) d += `<g transform="translate(${f(qx)} ${f(qy + 6)}) rotate(${f((-22 + ph * 0.5 + (i - 2.5) * 23) * kep(q) + 8)}) scale(${r2(1.35 * nay(q))}) translate(0 -14)">${TIEN(i % 2 ? '#7fae7c' : '#5f9468')}</g>`; d += E(qx, qy + 4, 26, 22, 'var(--muc)') }
          d += ve('P', 1); const [nx, ny] = m.raSan(p, p.tay.P.c); for (const [t0, a, b, r] of [[2.6, 18, -34, 62], [3.05, -26, -60, 34], [3.4, 34, -56, 44], [7.4, 18, -34, 62], [7.85, 40, -60, 34]]) d += sao(nx + a, ny + b, r * xung(ta, t0, t0 + 0.7), M.trang)
          // Xe nháy đèn chào chủ
          for (const a of [2.5, 2.78, 7.4]) { const u = xung(ta, a, a + 0.24); if (u > 0.02) { const L = x.vai.xe.m.raSan(the.xe, [95, -36]); d += cham(f(L[0] - 4), f(L[1]), f(26 * u), '#fff3d0') + toe(ta, a, L[0] - 8, L[1], 34, '#fff3d0', 7, 9, 0.24) } }
          // Tiền vàng rơi như mưa, nảy trên đất
          for (let i = 0; i < 16; i++) { const a = 4.7 + i * 0.21, u = (ta - a) / 0.62; if (u <= 0) continue; const X = 60 + ((i * 0.618034 + 0.07) % 1) * 900, Y1 = 946 + ((i * 29) % 34), n = kep((ta - a - 0.62) / 0.34), Y = u < 1 ? tron(-40, Y1, u * u) : Y1 - 54 * 4 * n * (1 - n), het = nay((this.D - 0.35 - ta) / 0.3); if (Math.abs(X - 500) < 175 && u >= 1 && i % 2) continue; d += G(X, Y, 0, het, n >= 1 ? E(0, 8, 25, 9, VANG, 'stroke="#b57f1f" stroke-width="4"') : XU(C(ta * 9 + i))) }
          g.innerHTML = d
        }
      },
    },
    穷: {
      lon: 4.9, dat: 912, D: 9.6, vai: { muc: { ai: 'mucngheo', x: 500, them: ['mieng -44:1.1 1 meo 5.3 hau 6 meo 7.3 cuoi 8.9 0'] } },
      dien: ['0.6 muc mat buon 1.9', '2.55 muc mat tron 0.35', '2.9 muc mat buon 2.2', '5.2 muc mat chat 0.35', '5.6 muc mat buon 1.4', '7.3 muc mat vui 1.4'],
      /** Bát ở đâu lúc t: hứng bên trái, sang phải, chạy qua chạy lại, cuối cùng đội lên đầu. */
      LO: [[338, 1.0], [662, 2.45], [500, 5.0]],
      bat(t, dau) { const B = [[338, 772], [662, 772]]; let u = muot((t - 2.75) / 0.3) - muot((t - 3.5) / 0.26) + muot((t - 4.05) / 0.24) - muot((t - 4.55) / 0.22); const q = [tron(B[0][0], B[1][0], u), 772 - 26 * S(u * PI)], v = muot((t - 5.95) / 0.55); return { P: [tron(q[0], dau[0], v), tron(q[1], dau[1], v) - 60 * S(v * PI)], v } },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m; p.q += 0.03; p.dat = 0.7; const b0 = this.bat(ta, m.raSan(p, [0, -118])), e = kep((b0.P[0] - 500) / 162, -1, 1) * (1 - b0.v); p.rot += 6 * e; p.dx += 4 * e; p.gx = e * 0.8 * khoang(ta, 0.8, 8.9, 0.2); if (ta < 6 && ta > 0.8) p.gy = -0.35 + 0.6 * khoang(ta, 0.9, 5, 0.2)
        if (ta > 5.0 && ta < 6.4) p.gy = -0.9; p.q += [5.35, 5.8].reduce((q, a) => q + 0.09 * rung(ta, a, 24, 7), 0); const z = khoang(ta, 0.55, 6.7, 0.3); this.b = this.bat(ta, m.raSan(p, [0, -118])); const [X, Y] = this.b.P
        tayToi(vai, the, 'muc', 'T', [X - 58, Y + 6], z, { k: 0.7, dai: 50, tr: 1 }); tayToi(vai, the, 'muc', 'P', [X + 58, Y + 6], z, { k: 0.7, dai: 50, tr: 1 })
        // Bát đội trên đầu rồi thì hai tay khum hứng hai bên: ba chỗ dột, chỗ nào cũng có thứ hứng.
        const k = khoang(ta, 6.6, 9.1, 0.35); tayToi(vai, the, 'muc', 'T', [336, 690], k, { k: 0.9, dai: 50 }); tayToi(vai, the, 'muc', 'P', [664, 690], k, { k: 0.9, dai: 50 }); p.rot += 1.6 * S(ta * 3) * k
      },
      dung(x) {
        const s = el(x.sau, 'g'), mg = el(x.sau, 'g'), g = el(x.truoc, 'g'), DINH = [500, 150], mai = (X) => (X < 500 ? 150 + (500 - X) * 1.62 : 150 + (X - 500) * 1.62), mua1 = DO_CANH.mua(mg, { y1: 905, n: 44, mau: '#7fa9c9', che: (X) => (X > 56 && X < 944 ? mai(X) - 14 : 905) }); bongSan(x.vai.muc.m)
        const VAI1 = '#b59b6a', VAI2 = '#97804f', VA = (X, Y, g1, m1, w = 44) => `<g transform="translate(${X} ${Y}) rotate(${g1})">${hop(-w, -30, w, 30, 4, m1)}${vach(`M${-w - 7}-14H${-w + 7}M${-w - 7} 12H${-w + 7}M${w - 7}-14H${w + 7}M${w - 7} 12H${w + 7}M-18-37V-23M16-37V-23M-18 23V37M16 23V37`, M.trang, 5)}</g>`
        const LEU = mien(goc([[500, 176, 4], [936, 890, 4], [64, 890, 4]]), '#6e5d49') + vach('M500 160V240', GO_DAM, 16)
        const VIEN = (sx) => { const P = (u, d) => [500 + sx * (u * 440 - d * 0.85), 146 + u * 713 + d * 0.52]; const R = (a, k) => [-14, 6, 24, 42, 58, 74].map((d, i) => [...P(a + k * (i % 2 ? 0.035 : 0), d), 3]), tam = (q) => mien(goc(q), VAI1); return tam([[...P(0, 74), 5], [...P(0, -14), 5], ...R(0.31, 1)]) + tam([[...P(1.02, 74), 5], [...P(1.02, -14), 5], ...R(0.44, -1)]) + vach(`M${P(0.02, 62).map(f).join(' ')}L${P(0.29, 62).map(f).join(' ')}M${P(0.45, 62).map(f).join(' ')}L${P(1, 62).map(f).join(' ')}`, VAI2, 6) }
        const BAT = mien('M-62-22H62C60 14 38 36 20 38H-20C-38 36-60 14-62-22Z', M.trang, vienGiay(8)) + mien('M-59-4H59C57 4 55 10 51 16H-51C-55 10-57 4-59-4Z', M.lam) + E(0, -22, 62, 13, '#d9ccb0') + E(0, -20, 54, 9, '#7cc0e4') + mien('M34-36L50-34L44-14L36-18Z', '#6e5d49')
        const giot = (X, Y, r) => mien(`M${f(X)} ${f(Y - r * 2)}C${f(X + r * 1.2)} ${f(Y - r * 0.2)} ${f(X + r)} ${f(Y + r)} ${f(X)} ${f(Y + r)}C${f(X - r)} ${f(Y + r)} ${f(X - r * 1.2)} ${f(Y - r * 0.2)} ${f(X)} ${f(Y - r * 2)}Z`, '#7cc0e4')
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), m = x.vai.muc.m, p = the.muc; s.innerHTML = mo(h * 0.55, hop(-20, -20, 1044, 1044, 0, '#8b979f')) + san(812, hien, '#b9a782') + mo(h, E(130, 962, 104, 17, '#8fb4c9') + E(866, 974, 120, 18, '#8fb4c9')) + `<g transform="translate(500 890) scale(${r2(z)}) translate(-500 -890)">${LEU}</g>`; mua1(ta, h * 0.85)
          let d = `<g transform="translate(500 890) scale(${r2(z)}) translate(-500 -890)">${VIEN(-1) + VIEN(1)}${mien(goc([[462, 212, 6], [500, 134, 8], [538, 212, 6]]), VAI2)}${VA(236, 604, -58, '#8fae8a')}${VA(806, 660, 58, M.lam, 40)}${VA(588, 318, 58, '#c98d56', 30)}</g>`
          const [bx, by] = this.b.P, dau = m.raSan(p, [0, -122])
          // Ba chỗ dột: giọt đọng ở mép rách, rơi xuống bát, xuống tay hoặc xuống đất.
          this.LO.forEach(([X, a], i) => { const T = 0.62, Y0 = [430, 430, 226][i]; for (let j = 0; j < 14; j++) { const t0 = a + j * T, u = (ta - t0) / 0.5; if (u < -0.35 || t0 > 8.8) continue; const hung = this.b.v > 0.9 ? (i === 2 ? by - 24 : 676) : i === 2 ? dau[1] : Math.abs(bx - X) < 50 ? by - 24 : 906, den = Math.sqrt(kep((hung - Y0) / 480, 0.05, 1)); if (u < 0) d += giot(X, Y0 + 6, 15 * (1 + u / 0.35)); else if (u < den) d += giot(X, Y0 + 480 * u * u, 15); else if (u < den + 0.5) { const v = (u - den) / 0.5; for (const e of [-1, 0, 1]) d += cham(f(X + e * 40 * v), f(hung - 74 * v * (1 - v) * (e ? 2.4 : 4) - 2), f(8 * (1 - v)), '#7cc0e4') } } })
          const kb = nay((ta - 0.4) / 0.35) * nay((9.2 - ta) / 0.3); d += G(bx, by - 8 * this.b.v, 0, kb, BAT); if (this.b.v < 0.9) for (const t of ['T', 'P']) { const [X, Y] = m.raSan(p, p.tay[t].c); d += mo(khoang(ta, 0.7, 6.5, 0.2), E(X + (t === 'T' ? 8 : -8), Y + 3, 23, 20, 'var(--muc)')) }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 恶 善: cùng tháp đồ chơi, cùng mực con ================= */
  const XC = 226, XT2 = 466, XB = 746, YD = 884, HONGT = '#b5496b'
  /** Khối: [hình, chỗ đứng x y, chỗ đổ x y góc]. */
  const KX = (() => { const v = 'stroke="var(--giay)" stroke-width="8" paint-order="stroke" stroke-linejoin="round"', cn = (w, h, m, d) => hop(-w, -h, w, h, 8, m, v) + d; return [
    [cn(98, 30, M.lam, vach('M-70 0H70', '#8db9d9', 7)), [XT2, 853], [424, 946, -4]], [cn(32, 34, M.nghe, cham(0, 0, 13, '#f3d27a')), [XT2 - 54, 788], [318, 952, 24]], [cn(32, 34, M.luc, cham(0, 0, 13, '#a5c98f')), [XT2 + 54, 788], [574, 950, -17]],
    [cn(94, 23, M.cam, vach('M-66 0H66', '#eba06a', 7)), [XT2, 730], [596, 868, 31]], [cham(0, 0, 41, HONGT, v) + cham(0, 0, 18, M.hongNhat), [XT2, 666], [690, 941, 200]], [mien(goc([[0, -48, 9], [62, 38, 9], [-62, 38, 9]]), M.tia, v) + cham(0, 10, 12, '#c79abb'), [XT2, 586], [500, 862, 168]],
  ] })()
  const DA = 1.72, GAI = 6.55
  Object.assign(DO_THEM, {
    /** Hai cái sừng đỏ và cái đuôi mũi tên của con mực ác. */
    sungquy: () => [{ lop: 'sau', thu: 1, goc: [28, -26], lac: 0.25, vien: 1, ve2: (t) => S(t * 4.2) * 7 - 6, ve: vach('M20-22C36-13 47-24 44-42C42-52 45-58 49-62', M.son, 5) + mien(goc([[41, -61, 1], [54, -80, 2], [58, -56, 1]]), M.son) }, { lop: 'truoc', thu: 0, goc: [0, -108], vien: 1, ve: mien('M-29-99C-41-107-46-123-38-140C-33-128-25-120-14-116Z', M.son) + mien('M29-99C41-107 46-123 38-140C33-128 25-120 14-116Z', M.son) }],
    /** Vầng hào quang nhẹ của con mực hiền. */
    vanghao: () => [{ lop: 'truoc', thu: 1, goc: [0, -140], lac: 0.5, ve: `<ellipse cx="0" cy="-139" rx="27" ry="7.500" fill="none" stroke="var(--giay)" stroke-width="10"/><ellipse cx="0" cy="-139" rx="27" ry="7.500" fill="none" stroke="${VANG}" stroke-width="5.600"/>`, dong: (t) => `translate(0 ${f(2 * S(t * 2.4))})` }],
  })
  const thapDo = (o) => ({ lon: 5, dat: YD, ...o, vai: { be: { ai: 'hoctro2', x: XC, lon: 1.06, them: o.be }, lon: { ai: 'muc', x: XB, them: o.them } } })
  const veKhoi = (i, [X, Y, g1 = 0], k = 1) => G(X, Y, g1, k, KX[i][0])
  Object.assign(CANH, {
    恶: thapDo({
      D: 9.2, them: ['sungquy', 'mieng -37:1.3 0.75 cuoi 1.95 cuoito 6.55 ha 7.1 rang 8.5 0'], be: ['mieng -42:1.35 0.75 cuoi 1.7 ha 2.4 khoc 8.7 0', 'nuocmat 2.6 8.7 dong 12 -55'],
      dien: ['0.6 be nhin len', '0.85 be mat vui 0.75', '0.55 lon mat gian 6', '0.6 lon nhin be', '1.7 be mat hoang 0.75', '2.45 be mat chat 6.2', '6.55 lon mat xx 0.6', '7.15 lon mat gian 1.4', '7.1 lon nhin len'],
      sua(the, ta, vai) {
        const p = the.lon, b = the.be, xoa = khoang(ta, 0.7, 1.35, 0.15), da1 = khoang(ta, 1.32, 1.66, 0.14), da2 = khoang(ta, DA - 0.1, 2.05, 0.09), cuoi = khoang(ta, 2.1, 6.45, 0.25), dau = rung(ta, GAI, 18, 5)
        // Xoa tay rình, co chân lấy đà, đá, rồi ôm bụng cười.
        for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * 5 - 6 + 3 * S(ta * 22 + (s > 0 ? PI : 0)), -27], k: 1.3, dai: 50, tr: 1, nghi: false }, xoa); if (t === 'P') p.tay[t] = phaTay(p.tay[t], THE_TAY.hong(1), khoang(ta, 1.4, 6.4, 0.2)) }
        p.rot += 3.5 * da1 - 10 * da2 - 4 * cuoi; p.dx += 2 * da1 - 9 * da2 - 5 * cuoi; p.q += 0.06 * da1 - 0.03 * da2 + 0.055 * Math.max(0, S(ta * 19)) * cuoi; p.dy -= 3 * Math.max(0, S(ta * 19)) * cuoi
        const F = vai.lon.m.vaoRieng(p, [XT2 + 84, 800]); p.chan = (i, c) => (i === 0 ? [tron(tron(c[0], 4, da1), F[0], da2), tron(tron(c[1], -14, da1), F[1], da2)] : c)
        const chi = khoang(ta, 3, 5.9, 0.3); p.tay.T = phaTay(p.tay.T, { c: [-63 - 3 * S(ta * 9), -58], k: 0.5, dai: 56, chi: 1, nghi: false }, chi); p.q += 0.17 * dau; p.dx += 0.8 * S(ta * 45) * khoang(ta, 7.2, 8.4, 0.2); p.q -= 0.05 * khoang(ta, 7.2, 8.4, 0.2)
        b.tay.P = phaTay(b.tay.P, { c: [50, -78], k: 0.7, dai: 58, nghi: false }, khoang(ta, 0.4, 1.15, 0.2)); b.q += -0.05 * xung(ta, 0.9, 1.4) + 0.05 * khoang(ta, 2.4, 8.7, 0.3) + 0.035 * S(ta * 15) * khoang(ta, 2.5, 8.7, 0.3); b.dy -= 10 * xung(ta, 1.72, 2.05); b.dx -= 3 * khoang(ta, 1.72, 8.7, 0.2); for (const t of ['T', 'P']) b.tay[t] = phaTay(b.tay[t], { c: [phia(t) * 42, -66 + 5 * S(ta * 15)], k: 0.9, dai: 48, nghi: false }, khoang(ta, 2.5, 8.6, 0.3))
      },
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.lon.m; bongSan(m, x.vai.be.m)
        return (ta, the, { hien }) => {
          s.innerHTML = san(792, hien); const k = nay(hien), H = m.raSan(the.lon, [-38, -141]); let d = ''
          KX.forEach(([, A, B], i) => {
            if (ta < DA) { const lac1 = i === 5 ? 1 - nay((ta - 0.72) / 0.3) : 0; d += veKhoi(i, [A[0], A[1] - 70 * lac1 * (ta > 0.2 ? 1 : 0), 0], k); return }
            // Khối tam giác bay vút lên khỏi khung, lâu sau mới rơi xuống cắm vào sừng.
            if (i === 5) { const u = (ta - DA) / 0.75, v = (ta - GAI + 0.42) / 0.42; if (u < 1) d += veKhoi(i, [A[0] + 150 * u, A[1] - 760 * (1 - (1 - u) ** 2), 420 * u]); else if (v > 0 && v < 1) d += veKhoi(i, [tron(690, H[0], v), tron(-90, H[1], v * v), 260 * (1 - v)]); else if (v >= 1) d += veKhoi(i, [H[0], H[1] - 4, the.lon.rot - 13 + 12 * rung(ta, GAI, 15, 4)], nay((8.95 - ta) / 0.3)); return }
            const L = 0.62 + i * 0.07, u = kep((ta - DA - i * 0.015) / L), [X, Y] = cung(A, B, u, 90 + i * 46), n = u >= 1 ? 20 * Math.abs(rung(ta, DA + L, 13, 5)) : 0; d += veKhoi(i, [X, Y - n, B[2] * u + 360 * (i % 2 ? 1 : -1) * u * (1 - u) * 1.2], k)
          })
          d += toe(ta, DA, XT2 + 70, 800, 130, M.trang, 11, 16, 0.36) + toe(ta, GAI, ...H, 100, VANG, 9, 14, 0.4); for (let i = 0; i < 3; i++) d += bui(XT2 + 40 - i * 90, 892, (ta - 2.2 - i * 0.08) / 0.55, 1.2, 0, '#e6d8b6')
          g.innerHTML = d
        }
      },
    }),
    善: thapDo({
      D: 10, them: ['vanghao', 'mieng -37:1.2 1.9 cuoi 9.2 0', 'maHong 2 9.3'], be: ['mieng -42:1.35 0.5 khoc 2.7 meo 4 0 6.5 cuoito 9.2 0', 'nuocmat 0.5 2.9 dong 12 -55', 'maHong 4 9.3'],
      dien: ['0.5 be mat chat 1.9', '0.7 lon nhin be', '2.4 be mat long 1.9', '2.3 lon mat vui 1.1', '2.6 be nhin lon', '4.3 be nhin phai', '4.1 lon nhin xuong', '6.1 be nhin len', '6.55 be mat vui 2.2', '6.4 lon nhin be', '6.7 lon mat vui 2.2'],
      XEP: [[4.05, 0], [4.45, 1], [4.85, 2], [5.25, 3], [5.65, 4], [6.05, 5]],
      sua(the, ta, vai) {
        const p = the.lon, b = the.be, toi = muot((ta - 0.85) / 0.85), ve = muot((ta - 3.25) / 0.7), di = khoang(ta, 0.85, 1.7, 0.12) + khoang(ta, 3.25, 3.95, 0.12), X = tron(tron(XB, 560, toi), XB, ve); vai.lon.m.x = X; const w = ta * 12; if (di > 0.01) { p.chan = (i, [a, c]) => [a + 8 * S(w + i * 1.6) * di, c - 8 * Math.max(0, C(w + i * 1.6)) * di]; p.dy -= 3 * Math.abs(S(w)) * di }
        // Ngồi thụp xuống, xoa đầu em.
        const ngoi = khoang(ta, 1.65, 3.3, 0.35), xoa = khoang(ta, 1.7, 3.25, 0.3); p.q += 0.13 * ngoi; p.rot -= 6 * ngoi; p.nhinRot *= 0.5; const D0 = vai.be.m.raSan(b, [2 + 15 * S((ta - 1.9) * 7.5), -95]); tayToi(vai, the, 'lon', 'T', D0, xoa, { k: 0.8, dai: 62, tr: 1 })
        const khoc1 = khoang(ta, 0.45, 2.7, 0.3); b.q += 0.06 * khoc1 + 0.035 * S(ta * 15) * khoc1 + 0.035 * xoa * Math.abs(S((ta - 1.9) * 7.5)); b.rot += 3.5 * S((ta - 1.9) * 7.5) * xoa; for (const t of ['T', 'P']) b.tay[t] = phaTay(b.tay[t], { c: [phia(t) * 42, -66 + 5 * S(ta * 15)], k: 0.9, dai: 48, nghi: false }, khoang(ta, 0.4, 1.8, 0.25))
        // Xếp lại: khối lẻ em đặt, khối chẵn anh đặt, khối cuối em đặt lên nóc.
        this.XEP.forEach(([a, i]) => { const u = khoang(ta, a - 0.12, a + 0.42, 0.13), [bx, by] = this.o(i, ta), em = i % 2 === 1; tayToi(vai, the, em ? 'be' : 'lon', em ? 'P' : 'T', [bx + (em ? -40 : 44), by + 4], u, { k: 0.5, dai: 50, tr: 1 }) })
        const vui = khoang(ta, 6.6, 9, 0.2); b.dy -= 13 * Math.abs(S((ta - 6.6) * 6.4)) * vui; b.q += 0.05 * C((ta - 6.6) * 12.8) * vui; p.rot += 2.5 * S((ta - 6.6) * 3.2) * vui; for (const t of ['T', 'P']) b.tay[t] = phaTay(b.tay[t], { c: [phia(t) * 46, -84], k: 1, dai: 56, nghi: false }, vui)
      },
      o(i, t) { const [, A, B] = KX[i], u = muot((t - this.XEP[i][0]) / 0.36), [X, Y] = cung(B, A, u, 40 + i * 14); return [X, Y, B[2] * (1 - u)] },
      dung(x) {
        const s = el(x.sau, 'g'), g = el(x.truoc, 'g'), tim = mien('M0 40C-62-4-49-46-23-45C-9-44 0-33 0-26C0-33 9-44 23-45C49-46 62-4 0 40Z', M.son, vienGiay(9)); bongSan(x.vai.lon.m, x.vai.be.m)
        return (ta, the, { hien }) => {
          const [qx, qy] = x.vai.lon.m.raSan(the.lon, [0, -74]), th = 1 + 0.035 * S(ta * 2.2); s.innerHTML = san(792, hien) + mo(kep(hien) * 0.75, E(qx, qy, 236 * th, 316 * th, '#fbeec2')); let d = ''; const k = nay(hien) // vầng sáng ở sau cả hai
          for (const i of [3, 5, 0, 1, 2, 4]) { const q = this.o(i, ta), a = this.XEP[i][0]; d += veKhoi(i, [q[0], q[1] + 6 * rung(ta, a + 0.36, 24, 8), q[2]], k) }
          for (const [a, i] of this.XEP) d += toe(ta, a + 0.36, ...KX[i][1], i === 5 ? 120 : 76, i === 5 ? VANG : M.trang, 8, 10, 0.3)
          const z = Math.min(nay((ta - 6.75) / 0.4), nay((9.4 - ta) / 0.3)); d += G(486, 352 + 8 * S(ta * 2.6), 0, z * (1.35 + 0.12 * Math.max(0, S(ta * 6.2))), tim); for (const [a, X, Y] of [[6.6, 330, 520], [6.9, 590, 500], [7.3, 370, 640], [7.7, 560, 640]]) d += sao(X, Y, 32 * xung(ta, a, a + 0.8), VANG)
          g.innerHTML = d
        }
      },
    }),
  })
}
