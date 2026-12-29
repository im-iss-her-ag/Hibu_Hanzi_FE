/* ĐỘNG TỪ · Đi trên đường: 走 步 跑 来 去 到 过 离 追 跟 绕 逛 遇 碰 撞   (giao-viec-11.md, V2)
   Dùng chung được: NHAN_VAT.chanmuc (riêng phần chân tua to đùng, đầu ở ngoài khung), ghimdo (ghim bản đồ có mắt), vitcon (vịt con quay sang phải), dasuoi (tảng đá giữa suối).
   DO_THEM.balochay (ba lô đỏ đeo lưng, nhìn ngang), aolung (áo một màu nhìn từ sau lưng), kemcay (cây kem ốc quế).
   DO_CANH.duong: chanChay (chân tay lúc chạy), chanThang (đi thẳng về phía ta hoặc ra xa), vungTay, lat (lật con vật quay sang phải), datNen. */
{
  const { goc, macCay, bui, quayNguoi } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin } = DO_CANH.tien, { toe, duongDut, bongThoai, vetGio, so, buoc } = DO_CANH.dt
  const CO = '#b7c99a', CO_DAM = '#a5bd8f', LOI = '#d6c6a0', LOI_DAM = '#c4b182', TROI = '#a9d0e4', NHUA = '#8d9298'
  /** Nền có màu thì bóng dưới chân phải tối đi chứ không sáng lên: gọi một lần trong dung(), kèm nhat(the) trong sua(). */
  const bongToi = (vai) => { for (const k in vai) vai[k].m.bong.style.fill = '#1d1a16' }, nhat = (the) => { for (const k in the) the[k].dat *= 0.15 }
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const phan = (v) => ((v % 1) + 1) % 1

  /* ================= Đồ dùng chung của phần này ================= */
  DO_CANH.duong = {
    /** Chạy: q là quãng đường (đơn vị của mực), h: 1 sang phải, -1 sang trái, u: mức chạy 0…1. Người đổ về trước, hai chân sải dài, có lúc rời đất. */
    chanChay(p, q, h, u = 1, { sai = 19, cao = 17, do: g = 14 } = {}) {
      if (u <= 0.01) return; const a0 = (q / (sai * 4)) * 2 * PI
      p.chan = (i, c) => { const a = a0 + (i % 2) * PI + i * 0.12; return [c[0] + h * (sai * C(a) - 5) * u, c[1] - (Math.max(0, -S(a)) * cao + 2) * u] }
      p.dy -= 9 * Math.abs(S(a0 + 0.5)) * u; p.rot += h * g * u; p.q -= 0.035 * S(a0 * 2) * u; p.gx = tron(p.gx, h * 0.9, u)
      for (const [t, s] of [['T', -1], ['P', 1]]) { const w = 0.5 + 0.5 * S(a0 + (s > 0 ? PI : 0)); p.tay[t] = phaTay(p.tay[t], { c: [s * tron(52, 43, w), tron(-22, -62, w)], k: 1.5, dai: 50, nghi: false }, u) }
    },
    /** Đi thẳng về phía người xem hoặc đi ra xa: chân nhấc lên hạ xuống, người đánh qua đánh lại. */
    chanThang(p, pha, u = 1, L = 9) {
      if (u <= 0.01) return; const a = pha * 2 * PI, w = S(a)
      p.chan = (i, c) => [c[0], c[1] - Math.max(0, S(a + (i % 2) * PI)) * L * u]; p.rot += 4.2 * w * u; p.dx += 2.2 * w * u; p.dy -= 3 * Math.abs(w) * u
      for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (39 + 5 * w * s), -20 - 9 * w * s], k: 1, nghi: false }, u)
    },
    /** Tay đánh nhịp khi đi bộ ngang, q: quãng đường (đơn vị của mực). */
    vungTay(p, q, u = 1, dai = 34) { const w = S((q / dai) * 2 * PI) * u; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = { ...p.tay[t], c: [p.tay[t].c[0] + 9 * w, p.tay[t].c[1] - 7 * u - 6 * w * s], nghi: false } },
    /** Con vật vẽ quay sang một bên: gọi một lần trong dung(), rồi mỗi khung hình lat(h), h = -1 là lật gương quanh chỗ đứng. */
    lat(v) { const m = v.m, g = document.createElementNS(NS, 'g'); m.g.before(g); g.append(m.g); return (h) => g.setAttribute('transform', h < 0 ? `translate(${f(2 * m.x)} 0) scale(-1 1)` : '') },
    /** Mảng nền dâng lên từ đáy khung. Trả về hàm(hien). */
    datNen(x, s) { const g = x.el(x.sau, 'g'); g.innerHTML = s; return (h) => g.setAttribute('transform', `translate(0 ${f(420 * (1 - kep(h)))})`) },
  }
  const { chanChay, chanThang, vungTay, lat, datNen } = DO_CANH.duong
  const NOT = (x, y, k, g) => (k < 0.03 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(k * 100) / 100})">${vach('M14 0V-54Q20-40 34-36', M.cham, 8)}${E(3, 2, 14, 10, M.cham, 'transform="rotate(-18)"')}</g>`)

  /* ================= 走 跑: cùng con đường, cùng cái cây. 走 mất năm giây, 跑 vụt một cái ================= */
  const CAY = { ai: 'caymua', x: 620, y: 778, lon: 3.9 / 4.8 }, nenDuong = (x) => datNen(x, mien('M-60 740Q300 724 560 734T1084 732V1100H-60Z', CO) + mien('M-60 866Q400 852 1084 862V1100H-60Z', LOI) + vach('M70 996h70M330 890h50M640 990h82M860 896h56', LOI_DAM, 8))
  /** Mắt cây nằm trên tán, để người đi ngang không che mất. */
  const matCao = (v, y = -100) => v.m.mat.forEach((e, i) => e.parentNode.setAttribute('transform', `translate(${i ? 13.5 : -13} ${i ? y - 0.6 : y}) scale(2)`))
  /** Cây nhìn theo người đi qua. */
  const ngoTheo = (p, X, u = 1) => { p.nhinRot = 0; p.gx = tron(p.gx, kep((X - CAY.x) / 260, -1, 1) * 1.05, u); p.gy = tron(p.gy, 0.25, u) }

  DO_THEM.balochay = () => {
    const D = '#8f261d', dat = (g, t) => { const c = CANH.跑, h = c.huong(t), n = c.xoc(t); g.setAttribute('transform', `scale(${h} 1) translate(0 ${f(-7 * n)}) rotate(${f(-7 * n)} -20 -60)`) }
    return [
      { lop: 'sau', thu: 0, goc: [0, -50], vien: 1, ve: `<g>${hop(-60, -88, -8, -24, 15, M.son)}${hop(-68, -52, -46, -28, 7, D)}${mien(goc([[-61, -74, 13], [-50, -89, 6], [-10, -89, 4], [-10, -66, 4], [-61, -64, 5]]), '#b03126')}${vach('M-52-88C-54-99-38-99-38-88', D, 4.5)}${cham(-52, -66, 3, M.nghe)}</g>`, song: (g, t) => dat(g.firstChild, t) },
      { lop: 'ao', thu: 0, goc: [0, -50], ve: `<g>${vach('M2-88C-7-66-8-44-34-30', M.son, 7)}</g>`, song: (g, t) => g.firstChild.setAttribute('transform', `scale(${CANH.跑.huong(t)} 1)`) },
    ]
  }
  Object.assign(CANH, {
    走: {
      lon: 4.8, dat: 960, D: 7.9, vai: { cay: CAY, muc: { ai: 'muctinh', x: 226, them: ['mieng -36:1.25 1.3 hau 6.5 cuoi 7.6 0'] } },
      dien: ['0.8 muc nhin phai', '1.5 muc mat vui 0.9', '3.7 cay mat vui 1.2', '4.4 muc mat vui 1.2', '6.6 muc mat vui 0.9'],
      X: (t) => 226 + 76 * (t < 0.85 ? 0 : t < 1.35 ? (t - 0.85) ** 2 : t - 1.1),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, X = this.X(ta), q = (X - 226) / m.s, u = kep((ta - 0.85) / 0.35); m.x = X; DO_CANH.diBo(p, q, u, 25); p.dx -= q; vungTay(p, q, u, 25); p.nhinRot *= 0.5
        nin(vai.cay.m, the.cay, ta, this.D); ngoTheo(the.cay, X, khoang(ta, 0.6, 9, 0.4)); nhat(the)
      },
      dung(x) {
        bongToi(x.vai); matCao(x.vai.cay); const nen = nenDuong(x), g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          nen(hien); let s = ''
          // Vừa đi vừa huýt sáo: nốt nhạc bay lại phía sau.
          for (let i = 0; i < 6; i++) { const t0 = 1.5 + i * 0.8, u = (ta - t0) / 1.5; if (u <= 0 || u >= 1) continue; const X = this.X(t0) - 128; s += NOT(X - 30 * u + 14 * S(u * 7), 520 - 210 * u, nay(u / 0.2) * kep((1 - u) / 0.3) * 0.95, 10 * S(u * 6 + i)) }
          viet(g, s)
        }
      },
    },
    跑: {
      lon: 4.8, dat: 960, D: 7.7, T1: [1.15, 2.6], T2: [3.15, 4.7], X2: 292, vai: { cay: CAY, muc: { ai: 'muctinh', x: 336, them: ['balochay', 'mieng -36:1.2 1.1 cuoi 1.35 ha 4.75 hato 6.5 cuoito 7.45 0', 'mohoi 4.6 7.2'] } },
      dien: ['0.5 muc nhin phai', '1.6 cay mat hoang 0.8', '3.6 cay mat hoang 0.9', '4.85 muc nhin ta', '4.95 muc mat chat 1.4', '6.4 muc mat vui 1.1', '4.75 cay mat do 2.2'],
      X(t) { const [a, b] = this.T1, [c, d] = this.T2; if (t < a) return 336; if (t < b) return 336 + 888 * ((t - a) / (b - a)) ** 1.18; if (t < c) return 1224; const u = kep((t - c) / (d - c)); return 1224 - (1224 - this.X2) * (1 - (1 - u) ** 1.55) },
      huong(t) { return t < 2.85 ? 1 : -1 },
      chay(t) { return muot((t - 1.1) / 0.14) * (1 - muot((t - 4.4) / 0.25)) },
      xoc(t) { return Math.abs(S((this.X(t) / 4.4 / 76) * 2 * PI + 0.2)) * this.chay(t) + 0.35 * Math.max(0, S((t - 4.8) * 11)) * khoang(t, 4.8, 6.4, 0.2) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, X = this.X(ta), h = this.huong(ta), da = khoang(ta, 0.62, 1.18, 0.2), phanh = khoang(ta, 4.38, 4.95, 0.16), tho = khoang(ta, 4.85, 6.5, 0.2)
        m.x = X; p.nhinRot = 0; p.q += 0.13 * da + 0.05 * phanh + 0.05 * S((ta - 4.8) * 11) * tho; p.rot += -9 * da + 15 * phanh + -5 * tho; p.dx -= 5 * da; if (da) { p.tay.T = phaTay(p.tay.T, { c: [-50, -44], k: 1.2, nghi: false }, da); p.tay.P = phaTay(p.tay.P, { c: [46, -40], k: 1.2, nghi: false }, da) }
        chanChay(p, (h * X) / m.s, h, this.chay(ta)); if (phanh > 0.02) { const cu = p.chan; p.chan = (i, c) => { const q = cu ? cu(i, c) : c; return [tron(q[0], c[0] - 13 + i, phanh), tron(q[1], c[1], phanh)] } }
        nin(vai.cay.m, the.cay, ta, this.D); ngoTheo(the.cay, X, khoang(ta, 0.5, 6.3, 0.2)); the.cay.rot += 7 * rung(ta, 1.72, 13, 3.4) - 7 * rung(ta, 3.62, 13, 3.4); nhat(the)
      },
      dung(x) {
        bongToi(x.vai); macCay(x.vai.cay.m, (t) => [['xanh', 1 - muot((t - 3.5) / 0.5)]]); const nen = nenDuong(x), sau = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), LA = Array.from({ length: 30 }, (_, i) => { const e = x.el(x.truoc, 'path', { d: 'M-15 0C-8-12 8-12 16 0C8 11-8 11-15 0Z', fill: i % 3 ? '#548548' : '#7fb066' }); return e })
        return (ta, the, { hien }) => {
          nen(hien); const h = this.huong(ta), X = this.X(ta), c = this.chay(ta); let s = '', v = ''
          for (const [a, b] of [this.T1, this.T2]) for (let k = 0; k < 12; k++) { const t0 = a + k * 0.125, u = (ta - t0) / 0.5; if (t0 > b - 0.12 || u <= 0 || u >= 1) continue; s += bui(this.X(t0) - this.huong(t0) * 60, 962, u, 1.5, -this.huong(t0), '#c9b78a') }
          s += bui(this.X2 - 40, 962, (ta - 4.42) / 0.7, 2.3, -1, '#c9b78a')
          v = vetGio(h > 0 ? X - 620 : X + 170, 520, 450, 360, ta, c * khoang(ta, 1.3, 4.4, 0.12), { huong: h, n: 6, day: 11 }); viet(sau, v); viet(g, s)
          // Lần đầu lá rụng lác đác, lần quay lại thì cây bị thổi trụi.
          LA.forEach((e, i) => { const j = i < 6 ? 0 : 1, d = j ? -1 : 1, n = i % 6, t0 = [1.7, 3.5][j] + (j ? ((i * 7) % 24) * 0.018 : n * 0.05), u = (ta - t0) / (1.5 + (i % 4) * 0.22), k = kep(u * 8) * kep((1 - u) / 0.15) * (j ? 1.5 : 1.1); e.style.display = u > 0 && u < 1 ? '' : 'none'; if (u > 0 && u < 1) e.setAttribute('transform', `translate(${f(CAY.x - 190 + ((i * 61) % 380) + d * (190 + 9 * i) * (1 - (1 - u) ** 2))} ${f(230 + ((i * 47) % 230) + (650 - ((i * 47) % 230)) * u ** 1.6 + 24 * S(u * 11 + i))}) rotate(${f(i * 50 + 420 * u)}) scale(${f(k * 100) / 100})`) })
        }
      },
    },
  })

  /* ================= 步: chỉ thấy năm cái tua to đùng, mỗi bước in một dấu ================= */
  const DAI_CHAN = 42, CX = (i) => (i - 2) * 16.4
  Object.assign(NHAN_VAT, { chanmuc: { ten: 'Chân mực cận cảnh', cao: 1, tay: false, than: { w: 1.45, h: 1, seed: 7, n: 5, tam: -90, D: outline([[-29, -212, 0.3], [-30, -150], [-34, -86], [-35, -54], [-27, -39], [0, -34], [27, -38.5], [35, -53], [34, -87], [30, -150], [30, -212, 0.3]]) }, mat: { y: -157, x: 13, to: 2.1 }, mon: () => [] } })
  CANH.步 = {
    lon: 4.3, dat: 806, D: 8, T: [0.95, 2.2, 3.45, 4.7], BUOC: 162, X0: 180, vai: { chan: { ai: 'chanmuc', x: 180 } }, dien: [],
    than(t) { return this.X0 + this.BUOC * this.T.reduce((a, t0) => a + muot((t - t0 - 0.42) / 0.5), 0) },
    /** Tua i ở giây t: [chỗ đặt, độ nhấc]. Hai tua trước (3, 4) vươn ra trước, ba tua sau theo sau. */
    tua(i, t) { let X = this.X0 + CX(i) * this.lon, n = 0; const tre = i > 2 ? (4 - i) * 0.07 : 0.52 + (2 - i) * 0.08, d = i > 2 ? 0.44 : 0.36; for (const t0 of this.T) { const u = kep((t - t0 - tre) / d); X += this.BUOC * muot(u); if (u > 0 && u < 1) n = S(PI * u ** 0.8) } return [X, n] },
    sua(the, ta, vai) {
      const p = the.chan, m = vai.chan.m; m.x = this.than(ta); p.dat = 0; p.nhinRot = 0; p.q = 0; p.gx = 0.35; p.gy = 1
      for (const t of this.T) p.dy += 3 * xung(ta, t + 0.42, t + 0.62) - 3 * xung(ta, t, t + 0.42)
      p.chan = (i) => { const [X, n] = this.tua(i, ta); return [(X - m.x) / m.s, (i === 4 ? 1.6 : i % 2 ? -5.4 : -3.6) - 3.4 - n * (i > 2 ? 17 : 9) - p.dy] }
    },
    dung(x) {
      const nen = datNen(x, mien('M-60 650Q500 638 1084 648V1100H-60Z', LOI) + vach('M90 700h80M420 686h56M760 704h90M880 980h64M250 968h90M560 1000h60', LOI_DAM, 8)), g = x.el(x.sau, 'g'), m = x.vai.chan.m, tuaCu = m.tua
      // Tua dài và to hơn tua thường, mọc từ đáy thân bo tròn.
      m.tua = function (e, a, b, c, w0, w1, la, z) { const A = [a[0] * 0.92, -DAI_CHAN - 8], dx = c[0] - A[0], n = Math.max(0, -c[1] - 9) / 14, r = Math.sign(a[0]) || 0; tuaCu.call(this, e, A, [A[0] + dx * 0.25 - r * 2.5 + 9 * n, tron(-DAI_CHAN, c[1], 0.62) - 8 * n], [c[0] + r * 1.5, c[1]], 7.6, 4.4, 0, z) }
      const dauChan = (X, m, k) => `<g transform="translate(${f(X)} 848) scale(${f(k * 100) / 100})">${E(0, 0, 58, 27, m)}${[-1.5, -0.5, 0.5, 1.5].map((j) => E(j * 38, Math.abs(j) < 1 ? 49 : 38, 13, 9, m)).join('')}</g>`
      return (ta, the, { hien }) => {
        nen(hien); const h = kep(hien); let s = ''
        // Mỗi bước để lại một dấu ở đúng chỗ vừa đứng; dấu mới nhất nhấp nháy đỏ.
        this.T.forEach((t, k) => { const t0 = t + 0.28, u = kep((ta - t0) / 0.1), X = this.X0 + this.BUOC * k, sauT = this.T[k + 1] + 0.28, r = k === 3 ? nhapDo(t0, this.D)(ta) : ta < sauT ? nhapDo(t0, sauT + 0.3)(ta) : 1 - muot((ta - sauT) / 0.15); if (ta >= t + 0.86 && ta < t + 1.4) s += bui(X + this.BUOC, 812, (ta - t - 0.86) / 0.5, 1.5, 0, '#efe3c4'); if (u <= 0) return
          const z = h * (1 + 0.18 * xung(ta, t0, t0 + 0.3)); s += dauChan(X, '#94784f', z); if (r > 0.02) s += `<g opacity="${f(r * 100) / 100}">${dauChan(X, M.son, z)}</g>` })
        viet(g, s)
      }
    },
  }

  /* ================= 来 去: cùng con đường hút về chân trời, cùng bạn áo vàng đứng gần ================= */
  /** Áo một màu nhìn từ sau lưng, không có cổ. */
  DO_THEM.aolung = (k, mau = 'nghe') => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-47, M[mau]) + vach('M-30-14Q0-8 30-14', '#b57f1f', 2) }]
  const YH = 398, DUONG = (c) => [tron(566, 628, c), YH + 562 * c], RONG = 300
  /** Mũi tên nằm theo phối cảnh, toi: 1 hướng về người xem, -1 hướng ra xa. k phồng, d nhích. */
  const muiXa = (toi, k, d) => {
    if (k <= 0.01) return ''; const A = [806, 520], B = [866, 846], L = Math.hypot(B[0] - A[0], B[1] - A[1]), t = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], P = (u, w) => [A[0] + t[0] * (u * L + d) - t[1] * w, A[1] + t[1] * (u * L + d) + t[0] * w]
    const D = goc(toi > 0 ? [[...P(0, -12), 5], [...P(0.66, -27), 3], [...P(0.63, -80), 9], [...P(1, 0), 10], [...P(0.63, 80), 9], [...P(0.66, 27), 3], [...P(0, 12), 5]] : [[...P(1, -38), 9], [...P(0.32, -19), 3], [...P(0.35, -58), 8], [...P(0, 0), 8], [...P(0.35, 58), 8], [...P(0.32, 19), 3], [...P(1, 38), 9]])
    return `<g transform="translate(836 680) scale(${f(k * 100) / 100}) translate(-836 -680)">${mien(D, M.son, `stroke="${GIAY}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"`)}</g>`
  }
  const nenXa = (x) => {
    const g = x.el(x.sau, 'g'), L = (c, k) => { const [X, Y] = DUONG(c); return `${f(X + k * RONG * c)} ${f(Y)}` }
    let vet = ''; for (const c of [0.1, 0.17, 0.28, 0.45, 0.72]) vet += mien(`M${L(c, -0.045)}L${L(c, 0.045)}L${L(c * 1.28, 0.045)}L${L(c * 1.28, -0.045)}Z`, M.trang)
    g.innerHTML = hop(-60, -60, 1084, 560, 0, TROI) + mien(`M-60 ${YH + 6}Q140 ${YH - 74} 330 ${YH - 14}T700 ${YH - 26}T1084 ${YH - 46}V620H-60Z`, '#8fb0a4') + mien(`M-60 ${YH}H1084V1100H-60Z`, CO) + mien(`M${L(0.006, -1)}L${L(0.006, 1)}L${L(1.3, 1)}L${L(1.3, -1)}Z`, NHUA) + vet + vach('M60 520h40M900 470h36M170 690h54M960 640h40', CO_DAM, 8)
    return (h) => { g.style.opacity = f(kep(h) * 100) / 100 }
  }
  /** o: { D, co(t): cỡ người đi, 1 là đứng sát trước mặt, 0.15 là tít chân trời, quay(t): góc xoay người đi, dang(t): đang bước, dien, them, sua, mui: [hướng, từ, đến] } */
  const DUONG_XA = (o) => ({
    lon: 7.4, dat: 960, D: o.D, co: o.co,
    vai: { cay: { ai: 'caymua', x: 372, y: 566, lon: 1.45 / 7.4 }, muc: { ai: 'muctinh', x: 600, them: o.them }, ban: { ai: 'muctinh', x: 226, y: 1000, lon: 0.62, them: ['aolung nghe'] } },
    dien: o.dien,
    sua(the, ta, vai) {
      const m = vai.muc.m, p = the.muc, c = o.co(ta), [X, Y] = DUONG(c); m.s0 ??= m.s; m.s = m.s0 * c; m.x = X; m.y = Y; p.nhinRot = 0; chanThang(p, ta * 1.9, o.dang(ta), 11)
      const b = the.ban; b.nhinRot = 0; b.gx = 0; b.gy = -0.12; b.dat = 0.5; nin(vai.cay.m, the.cay, ta, this.D); the.cay.nhinRot = 0; o.sua(the, ta, vai, c); nhat(the); b.dat = 0.15
    },
    dung(x) {
      bongToi(x.vai); const nen = nenXa(x), g = x.el(x.sau, 'g')
      return (ta, the, { hien }) => { nen(hien); quayNguoi(x.vai.ban.m, o.quayBan(ta)); quayNguoi(x.vai.muc.m, o.quay(ta)); const [h, a, b] = o.mui; viet(g, muiXa(h, nay((ta - a) / 0.35) * (1 - muot((ta - b) / 0.25)), 14 * h * S((ta - a) * 6.5))) }
    },
  })
  Object.assign(CANH, {
    来: DUONG_XA({
      D: 8.2, mui: [1, 1.15, 4.75], quay: () => 0, quayBan: (t) => 70, dang: (t) => khoang(t, 1.4, 5.35, 0.2),
      co: (t) => { const u = kep((t - 1.4) / 3.9); return 0.55 / tron(6, 0.948, u) + 0.45 * tron(1 / 6, 1.055, u) },
      them: ['mieng -36:1.2 1.3 cuoi 4.9 cuoito 7.9 0'],
      dien: ['1 muc mat tron 0.5', '1.05 muc nhay 1 20', '2.6 muc mat vui 1', '5.4 muc mat vui 1.9', '5.45 muc nhun 1.4', '5.5 ban nhun 1.2'],
      sua(the, ta) {
        // Bạn đứng gần ngoắc tay: đầu tua cuộn về phía mình.
        const b = the.ban, u = khoang(ta, 0.45, 5, 0.3), w = phan((ta - 0.6) / 0.62), k = w < 0.45 ? muot(w / 0.45) : 1 - muot((w - 0.45) / 0.55); b.tay.P = phaTay(b.tay.P, { c: [tron(63, 40, k), tron(-98, -84, k)], k: tron(0.5, 1.5, k), dai: 66, tr: 1, nghi: false }, u); b.rot += (4 - 5 * k) * u
        const p = the.muc, v = khoang(ta, 5.6, 7.6, 0.3); p.tay.P = phaTay(p.tay.P, { c: [46 + 5 * S(ta * 12), -92], k: 1, dai: 64, tre: 3 * S(ta * 12 - 1), nghi: false }, v); p.rot -= 3 * v
        const c = khoang(ta, 5.5, 7.7, 0.3); for (const [t, s] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(b.tay[t], { c: [s * 39, -90 + 7 * S(ta * 15)], k: 1, dai: 58 }, c)
      },
    }),
    去: DUONG_XA({
      D: 8.4, mui: [-1, 1.45, 5.6], quay: (t) => 180 * muot((t - 1) / 0.45) + 180 * muot((t - 6) / 0.4), quayBan: (t) => 70, dang: (t) => khoang(t, 1.35, 5.95, 0.2),
      co: (t) => { const u = kep((t - 1.35) / 4.6); return 0.5 / tron(1.3, 8.5, u) + 0.5 * tron(0.77, 0.118, u) },
      dien: ['0.5 muc mat vui 0.5', '7.3 ban mat buon 0.9'],
      sua(the, ta) {
        const b = the.ban, u = khoang(ta, 0.8, 7.6, 0.35), w = S((ta - 0.8) * 9.5); b.tay.P = phaTay(b.tay.P, { c: [55 + 13 * w, -96 - 3 * C(ta * 19)], k: 0.8, dai: 62, tre: 4 * S(ta * 9.5 - 1.6), tr: 1, nghi: false }, u); b.rot += 1.6 * w * u
        const p = the.muc, v = khoang(ta, 6.3, 7.9, 0.25); p.tay.P = phaTay(p.tay.P, { c: [54 + 14 * S(ta * 13), -98], k: 0.8, dai: 66 }, v); p.tay.T = phaTay(p.tay.T, { c: [-54 + 14 * S(ta * 13), -98], k: 0.8, dai: 66 }, v)
      },
    }),
  })

  /* ================= 撞: vừa đi vừa nhìn điện thoại, đâm sầm vào cột đèn ================= */
  const TD = 2.75, COT_X = 706, sao5 = (x, y, r, g = 0) => mien('M' + Array.from({ length: 10 }, (_, i) => { const a = ((g + i * 36 - 90) * PI) / 180, q = i % 2 ? r * 0.45 : r; return `${f(x + C(a) * q)} ${f(y + S(a) * q)}` }).join('L') + 'Z', '#f3bf3f', 'stroke="#f3bf3f" stroke-width="4" stroke-linejoin="round"')
  /** Cột đèn oằn: b là độ lệch của ngọn (đơn vị của cột), càng lên cao càng lệch. */
  const COT_P = [[-31, 0, 5], [-27, -16, 5], [-15, -20, 3], ...[-45, -70, -95, -120].map((y) => [-14 + (y + 20) * -0.008, y, 1]), [-13, -146, 2], [-22, -150, 3], [-30, -190, 5], [-20, -196, 3], [0, -206, 6], [20, -196, 3], [30, -190, 5], [22, -150, 3], [13, -146, 2], ...[-120, -95, -70, -45].map((y) => [14 + (y + 20) * 0.008, y, 1]), [15, -20, 3], [27, -16, 5], [31, 0, 5]]
  const oan = (b, y) => b * (kep(-y / 170, 0, 1.25) ** 1.8), cotOan = (b) => goc(COT_P.map(([x, y, r]) => [x + oan(b, y), y, r]))
  CANH.撞 = {
    lon: 5, dat: 906, D: 8.8,
    vai: { cot: { ai: 'cotden', x: COT_X, y: 884, lon: 3.9 / 5 }, muc: { ai: 'muctinh', x: 228, them: ['cucu 3.9 8.6', `mieng -36:1.2 1 cuoi ${TD} rang 3.15 hau 4.2 luon 6.4 bi 8.4 0`] } },
    dien: ['0.6 muc nhin xuongphai', '1.3 cot nhin trai', '1.7 cot mat hoang 1.6', `${TD} muc mat chat 0.55`, '3.3 muc mat xoay 3', '6.3 muc mat buon 2.2', '3.6 cot mat xoay 1.4', '5 cot nhin xuongtrai', '5 cot mat lo 1.6', '6.6 cot nhin ta', '6.6 cot mat do 1.2'],
    X(t) { const u = kep((t - 0.85) / (TD - 0.85)); return t < TD ? 228 + 296 * u : t < TD + 0.13 ? 524 : 524 - 176 * (1 - (1 - kep((t - TD - 0.13) / 0.5)) ** 2) },
    /** Độ oằn của cột. */
    oan(t) { return t < TD ? 7 * khoang(t, 1.9, TD + 0.05, 0.4) : 36 * Math.exp(-(t - TD) * 1.7) * C((t - TD) * 17) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, X = this.X(ta), q = (X - 228) / m.s, di = khoang(ta, 0.8, TD, 0.12), dap = khoang(ta, TD - 0.02, TD + 0.16, 0.05), nga = muot((ta - TD - 0.13) / 0.42)
      m.x = X; if (ta < TD) { DO_CANH.diBo(p, q, di, 38); p.dx -= q } p.nhinRot = 0; p.rot += 5 * di
      // Tay cầm điện thoại giơ trước mặt, mắt dán vào màn hình.
      const cam = khoang(ta, 0.35, TD + 0.02, 0.3); if (ta < TD + 0.1) { p.gx = tron(p.gx, 0.95, cam); p.gy = tron(p.gy, 0.45, cam); p.tay.P = phaTay(p.tay.P, { c: [50, -50], k: 0.9, nghi: false }, cam) }
      // Bẹp dí vào cột, rồi bật ngửa ra, ngồi phịch.
      p.q -= 0.2 * dap; p.rot += 7 * dap; p.dy -= 34 * xung(ta, TD + 0.13, TD + 0.55); p.rot -= 13 * nga * (1 - 0.35 * muot((ta - 6.3) / 0.6)); p.q += 0.17 * nga + 0.1 * rung(ta, TD + 0.55, 18, 6)
      if (dap > 0) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s > 0 ? 42 : -20, s > 0 ? -94 : -96], k: 0.4, dai: 60, nghi: false }, dap)
      if (nga > 0) { const lac = S(ta * 5) * khoang(ta, 3.4, 6.3, 0.3); p.rot += 5 * lac; p.tay.T = phaTay(p.tay.T, { c: [-48, -6], k: 0.8, nghi: false }, nga); p.tay.P = phaTay(p.tay.P, { c: [44, -8], k: 0.8, nghi: false }, nga); p.chan = (i, c) => [c[0] * (1 + 0.35 * nga) + 9 * nga, c[1] + (i > 2 ? -5 * nga : 0)]
        const xoa = khoang(ta, 6.3, 8.3, 0.35); p.tay.P = phaTay(p.tay.P, { c: [24 + 4 * S(ta * 9), -103], k: 1.2, dai: 74, nghi: false, tr: 1 }, xoa) }
      const c = the.cot; nin(vai.cot.m, c, ta, this.D); c.nhinRot = 0; const b = this.oan(ta); c.gx = (c.gx * 0.6) + oan(b, -129) / 6.8; nhat(the)
    },
    dung(x) {
      bongToi(x.vai); const nen = datNen(x, mien('M-60 790Q500 780 1084 788V1100H-60Z', LOI) + vach('M70 968h70M360 984h60M640 966h82M880 940h56', LOI_DAM, 8)), m = x.vai.cot.m, g = x.el(x.truoc, 'g'), sau = x.el(x.sau, 'g')
      const den = m.mon[0], vong1 = m.mon[1], tat = (t) => (t < TD ? 1 : t < TD + 1.5 ? (S((t - TD) * 31) > -0.1 ? 1 : 0.12) : 1), B = (t) => this.oan(t); den.sang = tat
      den.dong = (t) => `translate(${f(oan(B(t), -170))} 0) rotate(${f(B(t) * 0.42)} 0 -170)`; vong1.dong = (t) => `translate(${f(oan(B(t), -104))} 0)`
      const may = `<g>${hop(-34, -62, 34, 62, 12, M.trang, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`)}${hop(-26, -50, 26, 44, 5, M.lam)}</g>`
      return (ta, the, { hien }) => {
        nen(hien); m.than.setAttribute('d', cotOan(B(ta))); let s = ''; const p = the.muc, mm = x.vai.muc.m, z = Math.min(1, nay((ta - 0.4) / 0.3)) * kep((this.D - 0.25 - ta) / 0.2)
        // Điện thoại: đang cầm, rồi văng lên, rơi xuống đất vỡ màn hình.
        if (z > 0.01) { const [hx, hy] = mm.raSan(p, p.tay.P.c), u = kep((ta - TD) / 0.85), bay = ta >= TD, X = bay ? tron(500, 838, u) : hx + 10, Y = bay ? tron(660, 944, u) - 620 * u * (1 - u) : hy - 34, r = bay ? 90 + 540 * u : 12, dat = u >= 1
          s += `<g transform="translate(${f(X)} ${f(Y - (dat ? 14 * xung(ta, TD + 0.85, TD + 1.05) : 0))}) ${dat ? 'scale(1 .5)' : ''} rotate(${f(dat ? 70 : r)}) scale(${f(z * 100) / 100})">${may}${dat ? vach('M-24-40L-2-12L-16 8L10 40M-2-12L24-26', M.trang, 5) : cham(0, -14, 11, M.trang) + vach('M-14 18H14', M.trang, 6)}</g>` }
        s += toe(628, 560, (ta - TD) / 0.42, { n: 12, r: 70, d: 150, w: 20, mau: M.trang }) + toe(628, 560, (ta - TD - 0.05) / 0.42, { n: 9, r: 40, d: 96, w: 16, mau: '#f3bf3f' })
        // Sao quay quanh đầu: nửa vòng sau nằm sau đầu.
        const [dx, dy] = mm.raSan(p, [2, -112]), k = khoang(ta, TD + 0.55, 6.6, 0.3); let a = '', b = ''; if (k > 0.01) for (let i = 0; i < 5; i++) { const w = ta * 3.6 + (i * 2 * PI) / 5, t = sao5(dx + 178 * C(w), dy + 44 * S(w), (22 + 7 * S(w)) * k, ta * 90 + i * 30); if (S(w) > 0) a += t; else b += t }
        viet(g, s + a); viet(sau, b + bui(348, 908, (ta - TD - 0.5) / 0.6, 2.4, 0, '#efe3c4'))
      }
    },
  }

  /* ================= 到: đi theo đường nét đứt tới cái ghim đỏ ================= */
  const TOI = 4.35, DUONG_BD = [[222, 872], [320, 985], [430, 960], [500, 880], [550, 822], [660, 800], [800, 806]], TB = DO_CANH.tuyen(DUONG_BD), dBD = 'M222 872C320 985 430 960 500 880C550 822 660 800 800 806'
  Object.assign(NHAN_VAT, {
    ghimdo: vat('Ghim bản đồ', 92, 140, outline([[0, 0, 0.3], [-14, -30, 0.8], [-38, -66], [-46, -96], [-33, -128], [0, -140], [33, -128], [46, -96], [38, -66], [14, -30, 0.8]]), { x: 15, y: -96, to: 1.95 }, () => [{ lop: 'ao', thu: 0, goc: [0, -90], ve: '', song: (g, t) => { const k = khoang(t, TOI, 7.6, 0.15) * (0.7 + 0.3 * S((t - TOI) * 7)); g.innerHTML = `<g opacity="${f(k * 100) / 100}">${E(0, -90, 60, 62, '#ff6a4d')}</g>` + vach('M-29-104Q-26-119-12-126', '#f3a397', 6) } }], { mau: { mau: M.son } }),
  })
  CANH.到 = {
    lon: 4.6, dat: 872, D: 8, vai: { muc: { ai: 'muctinh', x: 222, them: ['mieng -36:1.25 1.2 cuoi 4.45 cuoito 7.6 0'] }, ghim: { ai: 'ghimdo', x: 800, y: 806, lon: 2.05 / 4.6 } },
    dien: ['0.6 muc nhin phai', '0.8 ghim nhin trai', '4 muc nhin xuongphai', '4.5 muc nhin ghim', '4.5 muc mat vui 2.6', `${TOI} ghim mat tron 0.35`, '4.7 ghim mat vui 2.4', '4.75 ghim nhin ta', '7.2 muc nhin ta'],
    s: (t) => 0.64 * (0.8 * kep((t - 0.95) / 2.95) + 0.2 * muot((t - 0.95) / 2.95)),
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, u = this.s(ta), P = TB(u), di = khoang(ta, 0.92, 3.95, 0.12), q = (u * TB.dai) / m.s, g = the.ghim; m.x = P.x; m.y = P.y; DO_CANH.diBo(p, q, di, 36); p.dx -= q; vungTay(p, q, di, 36); p.nhinRot *= 0.4
      // Duỗi một chân ra, chấm đúng vào chân ghim.
      const c0 = khoang(ta, 4.02, 5.05, 0.24), cu = p.chan; if (c0 > 0) p.chan = (i, c) => { const a = cu ? cu(i, c) : c; if (i < 4) return a; const [X, Y] = m.vaoRieng(p, [788, 800]); return [tron(a[0], X, c0), tron(a[1], Y, c0) - 9 * S(c0 * PI)] }; p.rot -= 4 * c0
      for (const t of [5.1, 5.72]) { p.dy -= 20 * xung(ta, t, t + 0.42); p.q += 0.1 * xung(ta, t - 0.16, t) + 0.09 * rung(ta, t + 0.42, 18, 8) }
      const v = khoang(ta, 4.95, 7.4, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (44 + 4 * S(ta * 11)), -92], k: 1, dai: 60, nghi: false }, v)
      nin(vai.ghim.m, g, ta, this.D); g.nhinRot = 0; g.gx *= 0.8; g.dy -= 7 * Math.abs(S(ta * 5)) * khoang(ta, 2.2, 3.9, 0.3) + 30 * xung(ta, TOI + 0.05, TOI + 0.5); g.q += 0.12 * xung(ta, TOI - 0.08, TOI + 0.1) + 0.12 * rung(ta, TOI + 0.5, 20, 6); nhat(the)
    },
    dung(x) {
      bongToi(x.vai); const ban = x.el(x.sau, 'g'), g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g')
      // Bản đồ trải phẳng, ba nếp gấp, nhìn chếch từ trên xuống.
      const tren = [[170, 566], [342, 548], [512, 566], [682, 548], [854, 566]], duoiB = [[44, 968], [278, 946], [512, 968], [746, 946], [980, 968]], P4 = (i) => `M${tren[i]}L${tren[i + 1]}L${duoiB[i + 1]}L${duoiB[i]}Z`, id = maId('bd'), cay = (X, Y, k) => `<g transform="translate(${X} ${Y}) scale(${k})">${hop(-5, -4, 5, 13, 1, M.nau) + mien(goc([[-26, 0, 4], [0, -58, 5], [26, 0, 4]]), M.ngoc)}</g>`
      ban.innerHTML = `<clipPath id="${id}"><path d="${[0, 1, 2, 3].map(P4).join('')}"/></clipPath>` + mien('M170 566L342 548L512 566L682 548L854 566L980 968L746 946L512 968L278 946L44 968Z', '#c9b78a', 'transform="translate(0 14)"') + [0, 1, 2, 3].map((i) => mien(P4(i), i % 2 ? '#fff6df' : '#f6e8c3')).join('')
        + `<g clip-path="url(#${id})">${mien('M100 520H430C420 600 330 590 316 640C300 690 200 676 60 720Z', '#b5d6df')}${mien('M1000 700C900 700 880 660 800 640C740 620 700 560 720 520H1000Z', '#bcd3a2')}${mien('M600 990C620 930 720 900 800 910S960 900 1010 880V1000H600Z', '#a9d0e4')}${vach('M430 540C440 640 560 640 600 700S900 720 1000 780', M.trang, 16)}${vach('M342 548L278 946M512 566V968M682 548L746 946', '#dcc48e', 4)}</g>` + cay(640, 640, 0.9) + cay(716, 604, 0.65) + cay(150, 850, 0.9) + vach('M196 612q14-12 28 0t28 0M236 650q12-10 24 0t24 0', '#7fb0c4', 6)
      return (ta, the, { hien }) => {
        const h = kep(hien, 0, 1.05), k = kep(hien); ban.style.display = hien > 0.01 ? '' : 'none'; ban.setAttribute('transform', `translate(512 ${f(780 + 120 * (1 - h))}) scale(${f(h * 1000) / 1000}) translate(-512 -780)`)
        let s = duongDut(dBD, Math.min(muot((ta - 0.4) / 0.6), kep((this.D - 0.2 - ta) / 0.4)), { mau: M.nau, w: 11, net: 20, ho: 24 }) + E(800, 808, 30 * k, 11 * k, '#c9a96a'), d = ''
        for (let i = 0; i < 4; i++) { const u = (ta - TOI - i * 0.42) / 1.25; if (u > 0 && u < 1) s += `<ellipse cx="800" cy="808" rx="${f(30 + 190 * u)}" ry="${f(12 + 70 * u)}" fill="none" stroke="${i % 2 ? '#f3bf3f' : M.son}" stroke-width="${f(15 * (1 - u))}"/>` }
        // "Ting": tia vàng quanh đầu ghim.
        const [cx, cy] = x.vai.ghim.m.raSan(the.ghim, [0, -94]); d += toe(cx, cy, (ta - TOI - 0.04) / 0.5, { n: 12, r: 112, d: 66, w: 15, mau: '#f3bf3f' }); if (ta > 4.9) for (let i = 0; i < 4; i++) { const u = phan((ta - 4.9) * 0.9 + i * 0.27), K = khoang(ta, 4.9, 7.4, 0.3); d += DO_CANH.sao(cx + [-118, 124, -92, 96][i], cy + [-60, -46, -128, 70][i], 26 * S(u * PI) * K, '#f3bf3f') }
        viet(g, s); viet(tr, d)
      }
    },
  }

  /* ================= 过: bước qua từng tảng đá sang bờ bên kia ================= */
  const DA = [[352, 822], [466, 856], [580, 818], [694, 852]], LD = 1.62, NUOC = '#7fb6d6', NHAY_DA = [1.1, 1.9, 2.7, 3.75, 4.55], BAY = 0.42, LUN = [16, 16, 34, 16]
  Object.assign(NHAN_VAT, { dasuoi: vat('Tảng đá giữa suối', 72, 44, outline([[-35, 0, 0.5], [-36, -16], [-28, -34, 0.8], [-8, -43], [14, -42, 0.8], [30, -33, 0.8], [36, -15], [34, 0, 0.5]]), { x: 12, y: -20, to: 1.35 }, () => [{ lop: 'ao', thu: 0, goc: [0, -20], ve: mien('M-40-50H40V-33C20-39 6-33-10-34S-30-28-40-26Z', '#a9b0b3') + mien('M22-50C16-30 24-14 20 4H44V-50Z', '#757c81', 'opacity=".55"') }], { mau: { mau: '#8f9592' } }) })
  CANH.过 = {
    lon: 4.3, dat: 846, D: 8.4, vai: { cay: { ai: 'caymua', x: 806, y: 676, lon: 2.9 / 4.3 }, ...Object.fromEntries(DA.map(([X, Y], i) => ['d' + i, { ai: 'dasuoi', x: X, y: Y, lon: LD / 4.3 }])), muc: { ai: 'muctinh', x: 190, the: { T: 'ep', P: 'ep' }, them: ['mieng -36:1.2 2.95 khoc 3.7 bi 4.95 cuoito 8 0'] } },
    dien: ['0.6 muc nhin phai', '0.75 muc nhin xuongphai', ...DA.flatMap((_, i) => [`0.${6 + i} d${i} nhin trai`, `${NHAY_DA[i] + BAY - 0.04} d${i} mat chat ${NHAY_DA[i + 1] - NHAY_DA[i] - 0.05}`, `${NHAY_DA[i + 1] + 0.3} d${i} nhin phai`, `${6 + i * 0.1} d${i} mat vui 1.2`]), '2.95 muc mat hoang 0.75', '5.1 muc nhin phai', '5.9 muc nhin trai', '6.1 muc mat vui 1.6', '6 cay mat vui 1.4'],
    /** Tảng đá i lún xuống bao nhiêu ở giây t. */
    lun: (i, t) => LUN[i] * (nay((t - NHAY_DA[i] - BAY + 0.02) / 0.22) * (1 - nay((t - NHAY_DA[i + 1]) / 0.3))),
    cho(k, t) { return k === 0 ? [190, 846] : k === 5 ? [820, 846] : [DA[k - 1][0], DA[k - 1][1] - 39 * LD + this.lun(k - 1, t)] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m; let k = 0; while (k < 5 && ta >= NHAY_DA[k]) k++
      let [X, Y] = this.cho(k, ta), bay = 0; if (k) { const u = (ta - NHAY_DA[k - 1]) / BAY; if (u < 1) { const A = this.cho(k - 1, ta), v = muot(u) * 0.4 + u * 0.6; X = tron(A[0], X, v); Y = tron(A[1], Y, v) - 92 * S(u * PI); bay = S(u * PI) } }
      const di = khoang(ta, 5.05, 5.75, 0.1); m.x = X + 18 * muot((ta - 5.05) / 0.7); m.y = Y; p.nhinRot *= 0.4
      for (const t of NHAY_DA) p.q += 0.1 * xung(ta, t - 0.2, t) + 0.09 * rung(ta, t + BAY, 18, 8); p.q -= 0.06 * bay
      const tren = khoang(ta, NHAY_DA[0] + 0.1, NHAY_DA[4] + 0.35, 0.25), choi = khoang(ta, 3.12, 3.74, 0.12), w = S(ta * 26)
      // Đứng trên đá thì chụm chân, dang tay giữ thăng bằng; tảng thứ ba lún sâu nên chới với.
      p.rot += 3.5 * S(ta * 6) * tren + 9 * S(ta * 15) * choi + 5 * bay; p.chan = (i, c) => [c[0] * (1 - 0.52 * tren) + (i - 1) * 4 * bay, c[1] - 9 * bay * (i < 2 ? 1 : 0.2) - Math.max(0, S(ta * 18 + i * 2.5)) * 6 * di]
      for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (50 + 2 * choi), -46 - 8 * S(ta * 6 + s) * s - 16 * bay - 26 * w * s * choi], k: 0.9, dai: 52, nghi: false }, tren)
      p.dat = 1 - tren; const v = khoang(ta, 6.05, 7.7, 0.3); p.tay.T = phaTay(p.tay.T, { c: [-44 + 8 * S(ta * 12), -92], k: 0.9, dai: 60, nghi: false }, v)
      nin(vai.cay.m, the.cay, ta, this.D); the.cay.nhinRot = 0; the.cay.gx = -0.9 + 0.6 * kep((X - 176) / 650)
      DA.forEach((_, i) => { const d = the['d' + i]; nin(vai['d' + i].m, d, ta, this.D); d.nhinRot = 0; d.dy += this.lun(i, ta) / vai['d' + i].m.s; d.q += 0.007 * this.lun(i, ta); d.rot += 5 * rung(ta, NHAY_DA[i + 1] + 0.1, 24, 5); d.dat = 0 }); nhat(the)
    },
    dung(x) {
      bongToi(x.vai); const nen = datNen(x, mien('M-60 590Q500 574 1084 588V1100H-60Z', CO) + mien('M452 584C440 680 300 724 268 830S214 990 190 1100H856C838 990 796 940 776 836S640 690 610 580Z', '#94a97b') + mien('M464 582C456 684 318 734 288 836S236 990 214 1100H832C814 990 774 940 756 840S626 690 598 580Z', NUOC) + vach('M60 700h56M130 960h60M910 930h60M330 640h40M720 640h36', '#97ac80', 8)), g = x.el(x.sau, 'g'), tr = x.el(null, 'g'); x.vai.muc.m.g.before(tr); matCao(x.vai.cay, -113)
      return (ta, the, { hien }) => {
        nen(hien); const h = kep(hien); let s = '', d = ''
        // Nước trôi về phía người xem, càng gần càng rộng.
        for (let i = 0; i < 14; i++) { const u = phan(ta * 0.24 + i * 0.3819), k = 0.3 + 0.9 * u, l = (((i * 5) % 14) / 13 - 0.5) * 1.5, X = 526 + l * tron(56, 290, u ** 0.85), Y = 600 + 430 * u ** 1.15; s += vach(`M${f(X)} ${f(Y)}q${f(9 * k)} ${f(-9 * k)} ${f(18 * k)} 0t${f(18 * k)} 0`, '#d5e9f2', f(7 * k * S(u * PI) ** 0.5)) }
        DA.forEach(([X, Y], i) => { const n = this.lun(i, ta), t0 = NHAY_DA[i] + BAY; d += E(X, Y + 9, 64, 13, NUOC) + `<path d="M${X - 66} ${Y - 2}Q${X} ${Y + 24} ${X + 66} ${Y - 2}" fill="none" stroke="#d5e9f2" stroke-width="7" stroke-linecap="round"/>`; for (const a of [0, 0.22]) { const u = (ta - t0 - a) / 0.8; if (u > 0 && u < 1) s += `<ellipse cx="${X}" cy="${Y}" rx="${f(62 + 60 * u)}" ry="${f(17 + 17 * u)}" fill="none" stroke="#eaf5f9" stroke-width="${f(9 * (1 - u))}"/>` }
          const v = (ta - t0) / 0.5; if (v > 0 && v < 1) for (let j = 0; j < 6; j++) { const b = j % 2 ? 1 : -1; d += cham(f(X + b * (50 + (10 + j * 9) * v)), f(Y - 6 - (90 + 14 * j) * v * (1 - v) * (n > 20 ? 1.9 : 1.3)), f(8 * (1 - v)), '#5b9fd0') } })
        viet(g, `<g opacity="${f(h * 100) / 100}">${s}</g>`); viet(tr, `<g opacity="${f(h * h * 100) / 100}">${d}</g>`)
      }
    },
  }

  /* ================= 离: tay tuột khỏi tay, một con đi xa dần ================= */
  const BUONG = 2.35
  CANH.离 = {
    lon: 4.5, dat: 896, D: 8.2, vai: { ban: { ai: 'muctinh', x: 206, them: ['aomau cham', 'mieng -36:1.15 2.5 hau 3.4 meo 7.7 0', 'nuocmat 3.6 7.6 giot 13 -52'] }, muc: { ai: 'muctinh', x: 604 } },
    dien: ['0.5 muc nhin ban', '0.55 ban nhin muc', '0.7 muc mat vui 0.6', '0.7 ban mat vui 0.6', '1.45 muc nhin phai', `${BUONG - 0.5} ban mat hoang 0.9`, '3.3 ban mat buon 4.4'],
    X(t) { return 604 + 22 * muot((t - 1.45) / (BUONG - 1.45)) + 198 * (0.7 * kep((t - BUONG - 0.2) / 2.9) + 0.3 * muot((t - BUONG - 0.2) / 2.9)) },
    sua(the, ta, vai) {
      const p = the.muc, b = the.ban, m = vai.muc.m, X = this.X(ta), u = kep((X - 626) / 198), di = khoang(ta, 1.42, 5.5, 0.15); m.s0 ??= m.s; m.s = m.s0 * tron(1, 0.86, u); m.x = X; m.y = tron(896, 852, u); const q = (X - 604) / m.s; DO_CANH.diBo(p, q, di, 32); p.dx -= q; p.nhinRot *= 0.5; b.nhinRot *= 0.5; if (ta > 1.5 && ta < 5.6) p.gx = 0.9 * muot((ta - 1.45) / 0.3)
      // Hai tay nắm nhau, bị kéo căng, rồi tuột.
      const nam = ta < BUONG ? 1 : 0, keo = muot((ta - 1.45) / (BUONG - 1.45)), H = (this.H = [tron(404, 418, keo), 732 - 8 * keo])
      if (nam) { tayToi(vai, the, 'ban', 'P', [H[0] + 22, H[1] - 10], 1, { k: 1.1 - 0.85 * keo, dai: 46 }); tayToi(vai, the, 'muc', 'T', [H[0] - 22, H[1] + 12], 1, { k: 1.1 - 0.85 * keo, dai: 46 }) }
      else { b.tay.P = phaTay(b.tay.P, { c: [54 + 2 * S(ta * 3), -34 - 14 * xung(ta, BUONG, BUONG + 0.4)], k: 0.5, nghi: false }, 1 - muot((ta - 7) / 0.6)); p.tay.T = phaTay({ c: [-46, -44], k: 0.5, nghi: false }, p.tay.T, muot((ta - BUONG) / 0.3)) }
      b.rot += 5 * keo * (1 - muot((ta - BUONG) / 0.5)) + 4 * khoang(ta, 2.6, 7.2, 0.5); p.rot += 4 * keo * nam; b.q += 0.035 * khoang(ta, 3.3, 7.6, 0.6); const lac = 2 * S(ta * 5) * (1 - muot((ta - 1.2) / 0.25)) * muot(ta / 0.5); b.rot += lac; p.rot -= lac; nhat(the)
    },
    dung(x) {
      bongToi(x.vai); const nen = datNen(x, mien('M-60 800Q500 788 1084 798V1100H-60Z', LOI) + vach('M90 984h70M400 970h60M700 980h82M880 930h56', LOI_DAM, 8)), g = x.el(x.truoc, 'g'), nh = nhapDo(BUONG + 0.35, 7.7)
      const sau = x.el(x.sau, 'g')
      return (ta, the, { hien }) => {
        nen(hien); let s = toe(this.H[0], this.H[1], (ta - BUONG) / 0.3, { n: 7, r: 30, d: 44, w: 12 }), t = ''; const k = nh(ta)
        // Chỗ hai chót tua quấn lấy nhau: vạch sáng cho thấy rõ.
        const nam = muot((ta - 0.45) / 0.3) * (1 - muot((ta - BUONG + 0.25) / 0.2)); if (nam > 0.02) s += vach([[-34, -58, -16, -30], [0, -68, 0, -34], [34, -58, 16, -30]].map(([a, b, c, d]) => `M${f(this.H[0] + a)} ${f(this.H[1] + b - 6)}L${f(this.H[0] + c)} ${f(this.H[1] + d - 6)}`).join(''), M.son, f(13 * nam))
        // Quay lưng đi hẳn, không ngoái lại.
        quayNguoi(x.vai.muc.m, 180 * muot((ta - BUONG - 0.15) / 0.4) * (1 - muot((ta - 7.75) / 0.35)))
        // Khoảng trống giữa hai con: thước đo đỏ dài dần theo từng bước.
        const m = x.vai.muc.m, mB = x.vai.ban.m, a = mB.x + 34 * mB.s + 8, b = m.x - 34 * m.s - 8, hien1 = muot((ta - BUONG - 0.2) / 0.3) * (1 - muot((ta - 7.6) / 0.3)), y = 628
        if (hien1 > 0.02 && b - a > 24) {
          let v = ''; for (let X = a + 30; X < b - 14; X += 30) v += `M${f(X)} ${y - 25}v${Math.round((X - a) / 30) % 2 ? 20 : 32}`
          s += `<g opacity="${f(hien1 * 100) / 100}">${hop(a, y - 27, b, y + 27, 8, M.son, `stroke="${GIAY}" stroke-width="9" paint-order="stroke"`)}${vach(v, M.trang, 7)}${vach(`M${f(a)} ${y - 62}V${y + 62}M${f(b)} ${y - 62}V${y + 62}`, M.son, 20)}</g>`
        }
        viet(sau, t); viet(g, s)
      }
    },
  }

  /* ================= 追: gà chạy trước, mực đuổi sau, hai lần suýt bắt được ================= */
  const LG = 2.35, V = 550, HUT = [2.7, 4.9], CHAY = [1.05, 6.95], VONG = 1500
  /** Cảnh vật đã trôi về bên phải bao xa: hai con chạy tại chỗ, đất và cây lùi lại. Hết cuộc đuổi vừa đúng hai vòng nên cây về chỗ cũ. */
  const troiD = (t) => { const A = 0.45, T = CHAY[1] - CHAY[0], u = kep(t - CHAY[0], 0, T), v = (2 * VONG) / (T - A); return u < A ? (v * u * u) / (2 * A) : u > T - A ? 2 * VONG - (v * (T - u) ** 2) / (2 * A) : v * (u - A / 2) }
  const khoa1 = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return tron(K[i - 1][1], K[i][1], muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K.at(-1)[1] }
  const X_MUC = [[0, 812], [1.05, 812], [1.75, 728], [2.3, 742], [2.72, 690], [3.5, 738], [4.45, 744], [4.92, 690], [5.7, 738], [6.3, 728], [7.05, 768]]
  const X_GA = [[0, 352], [1.0, 352], [1.55, 292], [2.3, 306], [2.68, 297], [3.02, 196], [3.85, 298], [4.5, 308], [4.88, 297], [5.22, 196], [6.1, 290], [6.95, 236]]
  CANH.追 = {
    lon: 4.4, dat: 902, D: 9.4, vai: { cay: { ai: 'caymua', x: 512, y: 790, lon: 2.5 / 4.4 }, muc: { ai: 'muctinh', x: 812, them: ['mieng -36:1.2 1.1 cuoito 6.4 hato 9 0', 'mohoi 2.6 8.9 ban'] }, ga: { ai: 'conga', x: 352, lon: LG / 4.4 } },
    dien: ['0.5 muc nhin ga', '0.95 ga mat hoang 5.6', '6.85 muc mat chat 0.9', '7.8 muc mat buon 1.4', '7.35 ga mat vui 1.8'],
    XM(t) { return khoa1(t, X_MUC) },
    XG(t) { return khoa1(t, X_GA) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, g = the.ga, mg = vai.ga.m, d = troiD(ta), chay = khoang(ta, CHAY[0], CHAY[1], 0.14), da = khoang(ta, 0.6, 1.12, 0.2); m.x = this.XM(ta); p.nhinRot = 0
      p.q += 0.1 * da; p.rot -= 8 * da; chanChay(p, d / m.s, -1, chay); p.gx = tron(p.gx, -0.9, khoang(ta, 0.3, 8.8, 0.3))
      // Tua trái vươn ra chộp đuôi gà, hai lần vươn hết cỡ.
      const voi = khoang(ta, 1.0, CHAY[1], 0.2), sat = HUT.reduce((a, t) => a + khoang(ta, t - 0.32, t + 0.1, 0.16), 0); p.tay.T = phaTay(p.tay.T, { c: [-58 - 13 * sat, -55 + 2.5 * S(ta * 14) * (1 - sat)], k: 0.4 - 0.2 * sat, dai: 58, nghi: false }, voi); p.rot -= 6 * sat
      // Đuổi mãi không được: đứng lại, gập người thở dốc.
      const met = khoang(ta, CHAY[1] - 0.05, this.D - 0.25, 0.3); if (met > 0) { const tho = S(ta * 7.5); p.rot -= 12 * met; p.q += (0.07 + 0.05 * tho) * met; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 42, -9 + 2 * tho], k: 1.4, dai: 52, nghi: false }, met); p.gy = tron(p.gy, 0.2, met) }
      mg.x = this.XG(ta); g.nhinRot = 0; g.dy -= 13 * Math.abs(S(ta * 17)) * chay + 34 * HUT.reduce((a, t) => a + xung(ta, t - 0.02, t + 0.5), 0) + 7 * (xung(ta, 7.7, 7.95) + xung(ta, 8.05, 8.3)); g.rot -= 9 * chay; g.gx = 0.75 * khoang(ta, 0.7, 8.8, 0.2); g.q += 0.08 * rung(ta, 7.05, 18, 6)
      // Cây trôi theo đất, ra mép phải thì vòng lại từ mép trái.
      nin(vai.cay.m, the.cay, ta, this.D); the.cay.nhinRot = 0; vai.cay.m.x = ((((512 + d + 300) % VONG) + VONG) % VONG) - 300; the.cay.gx = kep((this.XG(ta) * 0.5 + this.XM(ta) * 0.5 - vai.cay.m.x) / 260, -1, 1); nhat(the)
    },
    dung(x) {
      bongToi(x.vai); const nen = datNen(x, mien('M-60 752Q400 736 1084 748V1100H-60Z', CO) + mien('M-60 826Q400 814 1084 822V1100H-60Z', LOI)), quay = lat(x.vai.ga), chanGa = x.vai.ga.m.mon[0].g, troiS = x.el(x.sau, 'g'), sau = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'); matCao(x.vai.cay)
      const long = (X, Y, r, k) => `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(r)}) scale(${f(k * 100) / 100})">${mien('M-26 0C-14-13 12-13 27-2C12 11-12 11-26 0Z', '#b9582d')}${vach('M-32 1L18-1', '#8f3d1f', 3)}</g>`
      return (ta, the, { hien }) => {
        nen(hien); const h = kep(hien), u = khoang(ta, CHAY[0], CHAY[1], 0.14), a = ta * 21, d = troiD(ta), vong = (X0, chu = 1200) => ((((X0 + d) % chu) + chu) % chu) - 90; quay(ta > 7.05 ? -1 : 1)
        // Đá cuội, bụi cỏ, mây: tất cả lùi về sau.
        let t = ''; for (let i = 0; i < 6; i++) t += vach(`M${f(vong(i * 200 + 40))} ${930 + (i % 3) * 30}h${56 + (i % 2) * 26}`, LOI_DAM, 10)
        for (let i = 0; i < 4; i++) { const X = vong(i * 300 + 130), Y = 800 - (i % 2) * 24; t += vach(`M${f(X - 22)} ${Y}l-8-30M${f(X)} ${Y}v-42M${f(X + 22)} ${Y}l8-30`, CO_DAM, 9) }
        for (let i = 0; i < 2; i++) { const X = ((((i * 700 + 160 + d * 0.16) % 1400) + 1400) % 1400) - 170; t += `<g transform="translate(${f(X)} ${230 + i * 90}) scale(${i ? 0.62 : 0.86})">${mien('M-104 0C-142-4-138-56-98-54C-96-96-42-108-22-78C2-116 72-104 74-60C112-70 142-6 100 0Z', M.trang)}</g>` }
        troiS.setAttribute('opacity', f(h * 100) / 100); viet(troiS, t)
        viet(chanGa, [[-9, a], [13, a + PI]].map(([X, w]) => { const dx = 13 * C(w) * u, dy = Math.max(0, -S(w)) * 11 * u; return vach(`M${X}-16L${f(X + dx * 0.4 + 3 * u)} ${f(-9 - dy * 0.6)}L${f(X + dx)} ${f(-3 - dy)}m-9 2l9-3l8 3`, M.nghe, 4.4) }).join(''))
        let s = '', v = ''
        for (let k = 0; k < 46; k++) { const t0 = 1.15 + k * 0.13, q = (ta - t0) / 0.45; if (t0 > CHAY[1] - 0.2 || q <= 0 || q >= 1) continue; const troi = d - troiD(t0); v += bui(this.XM(t0) + 92 + troi, 906, q, 1.3, 1, '#c9b78a') + bui(this.XG(t0) + 96 + troi, 906, q, 0.8, 1, '#c9b78a') }
        // Mỗi lần suýt chạm, rơi lại mấy sợi lông.
        HUT.forEach((t0) => { const X = this.XG(t0 - 0.05) + 120; for (let j = 0; j < 4; j++) { const q = (ta - t0) / (0.85 + j * 0.15); if (q > 0 && q < 1) s += long(X + (j - 2) * 30 + 40 * q + 20 * S(q * 9 + j), 660 - 150 * S(q * PI * 0.7) + 260 * q * q, 40 * S(q * 8 + j * 2), kep(q * 8) * kep((1 - q) / 0.2) * 1.25) } s += toe(X + 6, 700, (ta - t0) / 0.32, { n: 6, r: 20, d: 46, w: 12 }) })
        // Thở dốc: hơi phả ra từng đợt trước mặt.
        const met = khoang(ta, CHAY[1] + 0.1, this.D - 0.35, 0.25); if (met > 0.05) for (let i = 0; i < 2; i++) { const q = (ta * 1.2 + i / 2) % 1; s += cham(f(this.XM(ta) - 172 - 80 * q), f(722 + 24 * q + i * 16), f((10 + 22 * q) * met), M.trang, `opacity="${f((1 - q) * 100) / 100}"`) }
        viet(sau, v + vetGio(this.XM(ta) + 130, 520, 320, 320, ta, khoang(ta, 1.25, CHAY[1] - 0.2, 0.12), { huong: -1, n: 5, day: 10 })); viet(g, s)
      }
    },
  }

  /* ================= 跟: ba vịt con nối đuôi, mực dừng thì dừng, rẽ thì rẽ ================= */
  const TV = DO_CANH.tuyen([[-700, 776], [-300, 776], [200, 776], [600, 776], [720, 776], [812, 784], [812, 850], [812, 926], [720, 934], [600, 934], [300, 934], [-100, 934], [-400, 934]])
  Object.assign(NHAN_VAT, {
    /** Vịt con quay sang phải. Chân tự bước: đặt mon[0].buoc = quãng đường, mon[0].di = 0…1. */
    vitcon: vat('Vịt con', 72, 66, outline([[10, -66], [25, -60], [31, -46], [25, -33], [22, -26], [26, -15], [16, -5], [-6, -3], [-24, -10], [-33, -27, 0.5], [-20, -25], [-7, -28], [-3, -36], [-8, -48], [-2, -61]]), { giua: 13, x: 8.5, y: -49, to: 1.5 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -6], ve: '', buoc: 0, di: 0, song(g) { const w = (this.buoc / 26) * 2 * PI; g.innerHTML = [[-7, w], [8, w + PI]].map(([X, a]) => { const x1 = X + 6 * C(a) * this.di, y1 = -1 - Math.max(0, -S(a)) * 6 * this.di; return vach(`M${X}-7L${f(x1)} ${f(y1)}h7`, M.cam, 4.6) }).join('') } },
      { lop: 'mat', thu: 1, goc: [16, -38], theo: 0.9, ve: mien('M7-41Q16-46 26-41Q35-38 36-35Q26-31 15-32Q8-35 7-41Z', M.cam) },
      { lop: 'than', thu: 1, goc: [-4, -18], lac: 0.7, ve: mien('M12-23C2-29-13-27-18-20C-13-11 6-8 12-23Z', '#d9a02c') }], { mau: { mau: '#f2c94a' }, mauMat: M.muc }),
  })
  const GAN_V = [215, 345, 475], XA_V = [250, 400, 550], TRE = [1, 1.6, 2.2]
  CANH.跟 = {
    lon: 4.4, dat: 776, D: 9.2, vai: { cay: { ai: 'caymua', x: 470, y: 664, lon: 2.6 / 4.4 }, ...Object.fromEntries([2, 1, 0].map((i) => ['v' + i, { ai: 'vitcon', x: 690 - XA_V[i], lon: 2.45 / 4.4 }])), muc: { ai: 'muctinh', x: 690, them: ['mieng -36:1.2 1.1 cuoi 8.7 0'] } },
    dien: ['2.4 muc nhin trai', '2.75 muc mat vui 0.5', '7.05 muc nhin phai', '7.4 muc mat vui 1.3', ...[0, 1, 2].flatMap((i) => [`${2.5 + i * 0.15} v${i} mat tron 0.45`, `${7.5 + i * 0.12} v${i} nhin ta`, `${7.6 + i * 0.12} v${i} mat vui 1`])],
    /** Quãng đường của mực, theo đơn vị sân: đi, dừng, rẽ, đi, dừng. */
    S(t) { const e = (a, b) => { const u = kep((t - a) / (b - a)); return 0.75 * u + 0.25 * muot(u) }; return 1390 + 80 * e(0.95, 1.75) + 670 * e(3.15, 6.75) },
    Sv(i, t) { return Math.min(this.S(t) - GAN_V[i], Math.max(1390 - XA_V[i], this.S(t - TRE[i]))) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, dat1 = (m, s) => { const P = TV(s / TV.dai); m.s0 ??= m.s; m.s = m.s0 * tron(0.84, 1, kep((P.y - 776) / 158)); m.x = P.x; m.y = P.y; return P }, dang = (fn) => kep(Math.abs(fn(ta + 0.03) - fn(ta - 0.03)) / 0.06 / 90)
      const s = this.S(ta), P = dat1(m, s), di = dang((t) => this.S(t)), h = P.tx >= 0 ? 1 : -1, q = ((s - 1390) / m.s) * h; DO_CANH.diBo(p, q, di, 34); p.dx -= q; vungTay(p, q, di); p.nhinRot *= 0.4; if (di > 0.3) { p.gx = P.tx * 0.9; p.gy = Math.max(0, P.ty) * 0.6 }
      this.h = {}; for (let i = 0; i < 3; i++) { const k = 'v' + i, v = the[k], mv = vai[k].m, S1 = (t) => this.Sv(i, t), sv = S1(ta), Q = dat1(mv, sv), d = dang(S1), w = S((sv / mv.s / 26) * 2 * PI); this.h[k] = Q.tx >= -0.05 ? 1 : -1; mv.mon[0].buoc = sv / mv.s; mv.mon[0].di = d; v.nhinRot = 0; v.rot += 6 * w * d; v.dy -= 3 * Math.abs(w) * d; for (const t of [2.12, 6.92]) { const t1 = t + i * 0.17; v.q -= 0.14 * rung(ta, t1, 16, 5); v.rot += 9 * rung(ta, t1, 14, 5) } v.gy = -0.4 * (1 - muot((ta - 7.5) / 0.3)); if (ta < 7.5) v.gx = 0.4 }
      nin(vai.cay.m, the.cay, ta, this.D); the.cay.nhinRot = 0; the.cay.gx = kep((P.x - 470) / 330, -1, 1); the.cay.gy = 0.4; nhat(the)
    },
    dung(x) {
      bongToi(x.vai); const nen = datNen(x, mien('M-60 600Q400 584 1084 596V1100H-60Z', CO) + mien('M-60 726H705C935 726 935 990 705 990H-60V874H675C735 874 735 838 675 838H-60Z', LOI) + vach('M60 780h60M300 752h46M560 806h60M120 940h70M420 962h56M700 918h50', LOI_DAM, 7)), L = ['v0', 'v1', 'v2'].map((k) => [k, lat(x.vai[k])]); matCao(x.vai.cay)
      return (ta, the, { hien }) => { nen(hien); for (const [k, l] of L) l(this.h[k]) }
    },
  }

  /* ================= 绕: đi vòng quanh gốc cây hai vòng ================= */
  const VR = { X: 512, Y: 800, a: 300, b: 92, t0: 1, t1: 7.7, g0: 152 }, vongD = (k) => { const a = VR.a + 34 * k, b = VR.b + 15 * k, P = (g) => [VR.X + a * C((g * PI) / 180), VR.Y + b * S((g * PI) / 180)].map(f).join(' '); return `M${P(VR.g0)}A${a} ${b} 0 0 0 ${P(VR.g0 - 180)}A${a} ${b} 0 0 0 ${P(VR.g0 - 360)}` }
  CANH.绕 = {
    lon: 4.1, dat: 842, D: 10, vai: { cay: { ai: 'caymua', x: VR.X, y: VR.Y, lon: 4.1 / 4.1 }, muc: { ai: 'muctinh', x: 247, them: ['mieng -36:1.25 1 cuoi 7.75 luon 8.7 cuoi 9.6 0'] } },
    dien: ['7.75 muc mat xoay 1', '8.8 muc mat vui 0.9', '7 cay mat xoay 1.7', '8.75 cay mat vui 0.9'],
    /** Đã quay bao nhiêu độ quanh cây. */
    goc(t) { const u = kep((t - VR.t0) / (VR.t1 - VR.t0)); return 720 * (0.82 * u + 0.18 * muot(u)) },
    sua(the, ta, vai) {
      const g = this.goc(ta), a = ((VR.g0 - g) * PI) / 180, p = the.muc, m = vai.muc.m, sn = S(a), di = khoang(ta, VR.t0 - 0.05, VR.t1 + 0.1, 0.15), h = sn >= 0 ? 1 : -1; m.s0 ??= m.s; m.s = m.s0 * tron(0.86, 1.04, (sn + 1) / 2); m.x = VR.X + VR.a * C(a); m.y = VR.Y + VR.b * sn
      const q = ((g * PI) / 180) * 205 / m.s; DO_CANH.diBo(p, h * q, di, 44); p.dx -= h * q; vungTay(p, h * q, di, 44); p.rot += 4 * sn * di; p.nhinRot = 0; p.gx = p.gy = 0; const say = khoang(ta, VR.t1 + 0.05, 9, 0.25); p.rot += 8 * S(ta * 6) * say; p.dx += 3 * S(ta * 6) * say
      const c = the.cay; nin(vai.cay.m, c, ta, this.D); c.nhinRot = 0; if (ta < 7) { c.gx = 1.15 * C(a); c.gy = 0.75 * sn } c.rot += 1.6 * S(ta * 5) * khoang(ta, 7, 8.8, 0.3); nhat(the)
    },
    dung(x) {
      bongToi(x.vai); matCao(x.vai.cay); const nen = datNen(x, mien('M-60 640Q500 622 1084 636V1100H-60Z', CO) + vach('M70 720h60M900 700h54M110 980h70M480 1000h60M850 960h66', '#97ac80', 8)), g = x.el(x.sau, 'g'), A = x.vai.cay.m.g, B = x.vai.muc.m.g, d0 = vongD(0), d1 = vongD(1); let truoc
      return (ta, the, { hien }) => {
        nen(hien); const go = this.goc(ta), sn = S(((VR.g0 - go) * PI) / 180), het = kep((this.D - 0.2 - ta) / 0.3); if (truoc !== sn >= 0) { truoc = sn >= 0; if (truoc) A.after(B); else A.before(B) }
        quayNguoi(x.vai.muc.m, (() => { if (ta < VR.t0) return 0; const w = 180 - VR.g0 + go, v = w - 30 * S((w * PI) / 180); return ta > VR.t1 ? tron(v % 360, 0, muot((ta - VR.t1) / 0.3)) : v * muot((ta - VR.t0) / 0.3 + 0.01) })())
        viet(g, duongDut(d0, kep(go / 360 - 0.03) * het, { mau: M.trang, w: 13, net: 26, ho: 28 }) + duongDut(d1, kep(go / 360 - 1.03) * het, { mau: M.trang, w: 13, net: 26, ho: 28 }))
      }
    },
  }

  /* ================= 逛: cầm cây kem dạo phố, ngó từng tủ kính ================= */
  /** kemcay T: cây kem ốc quế hai viên cầm trong tay. */
  DO_THEM.kemcay = (k, tay = 'P') => [{ lop: 'cam', thu: 1, tay, lac: 0.4, vien: 1, ve: `<g transform="rotate(${tay === 'P' ? 7 : -7}) scale(.92)">${mien(goc([[-9, -19, 2], [9, -19, 2], [1, 9, 2], [-1, 9, 2]]), '#dc9f4e') + vach('M-6-17L3 1M0-18L5-5M6-17L-3 1M0-18L-5-5', '#b5762c', 1.3) + cham(0, -25, 10, M.hongNhat) + cham(1, -38, 8.5, M.trang) + cham(2, -47.5, 3, M.son) + mien('M-10-23C-9-15-5-14-4-19C-2-13 3-13 4-19C6-15 9-16 10-23Z', M.hongNhat)}</g>` }]
  const RP = 680, XCUA = 330, HANG_PHO = [['giayda', '#8fa37c', '#66795a', 2.2], ['vayxoe', '#c98193', '#9c5568', 2.05], ['banhkem', '#5a8fb8', '#3f6d90', 2.3], ['congau', '#d9a24a', '#ab7628', 1.95], ['muphot', '#6fa59b', '#477a70', 2.3]]
  const matTien = (m, d) => hop(0, 236, RP - 14, 830, 4, m) + hop(-8, 214, RP - 6, 252, 6, d) + hop(XCUA - 172, 404, XCUA + 172, 742, 8, M.trang) + hop(XCUA - 156, 420, XCUA + 156, 726, 4, '#d5e6ea') + mien(`M${XCUA - 100} 420H${XCUA - 40}L${XCUA - 156} 640V530Z`, '#e8f2f4') + hop(XCUA - 184, 726, XCUA + 184, 756, 5, d) + hop(XCUA + 212, 452, RP - 40, 830, 5, d) + cham(XCUA + 232, 650, 8, M.nghe)
    + Array.from({ length: 8 }, (_, i) => { const w = 432 / 8, a = XCUA - 216 + i * w; return mien(`M${a} 330H${a + w}V396A${w / 2} 24 0 0 1 ${a} 396Z`, i % 2 ? M.trang : d) }).join('') + hop(XCUA - 222, 318, XCUA + 222, 340, 6, d)
  CANH.逛 = {
    lon: 4.4, dat: 944, D: 9.4, W: [[1, -640], [2.15, -375], [3.6, -375], [5.2, 305], [6.7, 305], [9.6, 1290]],
    vai: { ...Object.fromEntries(HANG_PHO.map(([ai, , , l], i) => ['h' + i, { ai, x: 2000, y: 726, lon: l / 4.4, rieng: 1 }])), muc: { ai: 'muctinh', x: 262, them: ['kemcay P', 'mieng -36:1.25 1.2 cuoi 2.45 leluoi 3.1 cuoi 5.35 hau 6 cuoito 6.8 leluoi 7.4 cuoi 9 0'] } },
    dien: ['0.6 muc nhin phai', '2.5 muc mat vui 0.6', '5.3 muc mat sao 1.25', '7.4 muc mat vui 0.9', '2.35 h1 mat tron 0.4', '2.8 h1 mat vui 1', '5.4 h2 mat tron 0.4', '5.85 h2 mat vui 1.1'],
    w(t) { const K = this.W; if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return tron(K[i - 1][1], K[i][1], i === 5 ? (u < 0.12 ? (u * u) / 0.24 : u - 0.06) / 0.94 : muot(u) * 0.45 + u * 0.55) } return K.at(-1)[1] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, W = this.w(ta), q = (W + 640) / m.s, ngo = khoang(ta, 2.1, 3.6, 0.25) + khoang(ta, 5.15, 6.7, 0.25), di = khoang(ta, 1, 9.6, 0.15) * (1 - ngo); DO_CANH.diBo(p, q, di, 38); p.dx -= q; vungTay(p, q, di, 38); p.nhinRot *= 0.5
      // Dừng thì ghé người về phía tủ kính; kem giữ gần miệng.
      p.gx = tron(p.gx, 1, ngo); p.gy = tron(p.gy, -0.55, ngo); p.rot += 7 * ngo; const liem = khoang(ta, 2.5, 3.1, 0.2) + khoang(ta, 6.85, 7.4, 0.2); p.tay.P = phaTay({ c: [47, -40 + 2 * S(ta * 5)], k: 1, dai: 46, nghi: false }, { c: [34, -28], k: 1.2, dai: 48, nghi: false, tr: 1 }, liem); if (ta > 0.3) p.tay.P.tr = 1
      HANG_PHO.forEach((_, i) => { const h = the['h' + i], mh = vai['h' + i].m, X = (i - 1) * RP - W + XCUA; mh.x = X; h.hien = ta > 0.3 ? nay((ta - 0.45) / 0.35) * kep((this.D - 0.15 - ta) / 0.3) : 0; if (X < -260 || X > 1280) h.hien = 0; h.dat = 0; nin(mh, h, ta, this.D); h.nhinRot = 0; h.gx = kep((m.x - X) / 300, -1, 1); h.gy = 0.5; h.dy -= 6 * Math.abs(S((ta - 2.7) * 7)) * (i === 1 ? khoang(ta, 2.7, 3.6, 0.2) : i === 2 ? khoang(ta, 5.75, 6.7, 0.2) : 0) }); nhat(the)
    },
    dung(x) {
      bongToi(x.vai); const g = x.el(x.sau, 'g'), nha = HANG_PHO.map(([, m, d]) => { const e = x.el(g, 'g'); e.innerHTML = matTien(m, d); return e }), via = x.el(g, 'g'); via.innerHTML = hop(-60, 826, 1084, 1100, 0, '#cdbfa3') + hop(-60, 826, 1084, 848, 0, '#b5a688'); const vet = x.el(g, 'path', { fill: 'none', stroke: '#b5a688', 'stroke-width': 6 })
      return (ta, the, { hien }) => { const W = this.w(ta); g.style.opacity = f(kep(hien) * 100) / 100; nha.forEach((e, i) => { const X = (i - 1) * RP - W; e.style.display = X > -RP && X < 1030 ? '' : 'none'; e.setAttribute('transform', `translate(${f(X)} 0)`) }); let d = ''; for (let i = 0; i < 7; i++) { const X = ((((i * 190 - W) % 1330) + 1330) % 1330) - 150; d += `M${f(X)} 850L${f(X - 70)} 1040` } vet.setAttribute('d', d) }
    },
  }

  /* ================= 遇: hai con đường, một góc phố, bất ngờ chạm mặt ================= */
  const GAP = 3.05, chamThan = (x, y, k, g) => (k < 0.02 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${g}) scale(${f(k * 100) / 100})">${mien(goc([[-21, -78, 13], [21, -78, 13], [9, 18, 7], [-9, 18, 7]]), '#f3bf3f', 'stroke="#fffdf6" stroke-width="14" stroke-linejoin="round" paint-order="stroke"')}${cham(0, 46, 16, '#f3bf3f', 'stroke="#fffdf6" stroke-width="14" paint-order="stroke"')}</g>`)
  CANH.遇 = {
    lon: 4.25, dat: 936, D: 8.4, vai: { nha: { ai: 'ngoinha', x: 512, y: 790, lon: 1.92 / 4.25 }, muc: { ai: 'muctinh', x: 160, them: [`mieng -36:1.25 1 hau 2.9 ha 4.1 cuoito 8 0`] }, ban: { ai: 'muctinh', x: 864, them: ['aomau luc', `mieng -36:1.25 ${GAP} ha 4.2 cuoito 8 0`] } },
    dien: ['1.2 nha nhin trai', '1.9 nha nhin phai', '2.5 nha mat hoang 1', '3.6 nha nhin ta', '4.3 nha mat vui 2.6', `${GAP + 0.1} muc mat hoang 0.95`, `${GAP + 0.1} ban mat hoang 0.95`, `${GAP + 0.1} muc nhay 1 24`, `${GAP + 0.1} ban nhay 1 24`, '4.1 muc mat vui 3.6', '4.2 ban mat vui 3.5'],
    sua(the, ta, vai) {
      const p = the.muc, b = the.ban; buoc(vai, the, 'muc', ta, [[0.9, 160, 758, 0.74], [2, 190, 922, 0.97], [GAP, 350, 936, 1], [9, 350, 936, 1]], { dai: 34 }); buoc(vai, the, 'ban', ta, [[1.05, 864, 758, 0.74], [2.12, 834, 922, 0.97], [GAP + 0.04, 674, 936, 1], [9, 674, 936, 1]], { dai: 34 }); p.nhinRot = b.nhinRot = 0
      // Con thì ngó trời, con thì ngó xuống chân, nên không thấy nhau.
      if (ta < GAP) { p.gx = -0.35 * muot((ta - 0.8) / 0.3); p.gy = -0.85 * muot((ta - 0.8) / 0.3); b.gx = 0.3; b.gy = 0.85 * muot((ta - 0.8) / 0.3) } else { const z = muot((ta - GAP) / 0.12), ra = muot((ta - 7.6) / 0.4); p.gx = 0.95 * z * (1 - ra); b.gx = -0.95 * z * (1 - ra); p.gy = b.gy = 0 }
      const lui = khoang(ta, GAP + 0.05, 4.1, 0.12), cuoi = khoang(ta, 4.15, 7.7, 0.25); p.rot -= 7 * lui; b.rot += 7 * lui
      for (const [q, k, d] of [[p, 1, 0], [b, -1, 0.5]]) { q.q += 0.045 * S(ta * 17 + d) * cuoi; q.dy -= 4 * Math.abs(S(ta * 8.5 + d)) * cuoi; q.rot += k * 2.5 * S(ta * 4 + d) * cuoi; for (const [t, s] of [['T', -1], ['P', 1]]) { q.tay[t] = phaTay(q.tay[t], { c: [s * 50, -78], k: 1, dai: 56, nghi: false }, lui); q.tay[t] = phaTay(q.tay[t], s === k ? { c: [s * 40, -62], k: 0.9, nghi: false } : { c: [s * (45 + 5 * S(ta * 13)), -90], k: 1, dai: 58, nghi: false }, cuoi) } }
      const n = the.nha; nin(vai.nha.m, n, ta, this.D); n.nhinRot = 0; n.dat = 0.5; nhat(the)
      // Đập tay chào nhau.
      const v = khoang(ta, 4.9, 7.5, 0.25), dap = Math.max(0, S((ta - 5.15) * 5.2)) ** 0.7; for (const [k, s, t] of [['muc', -1, 'P'], ['ban', 1, 'T']]) tayToi(vai, the, k, t, [512 + s * (8 + 26 * (1 - dap)), 560 + 24 * (1 - dap)], v, { k: 0.6, dai: 50 })
    },
    dung(x) {
      bongToi(x.vai); const nen = datNen(x, mien('M-60 640Q500 626 1084 638V1100H-60Z', CO) + mien('M34 636H226C236 740 214 800 250 826Q290 850 512 850T774 826C810 800 788 740 798 636H990C1010 800 1040 900 1084 960V1100H-60V960C-16 900 14 800 34 636Z', LOI) + vach('M96 700h50M880 710h56M70 990h70M470 996h80M860 984h70', LOI_DAM, 8)), g = x.el(x.truoc, 'g')
      return (ta, the, { hien }) => {
        nen(hien); const k = nay((ta - GAP - 0.12) / 0.25) * (1 - muot((ta - 4.35) / 0.2)); let s = chamThan(262, 372 - 8 * Math.abs(S(ta * 9)), k, -9) + chamThan(762, 372 - 8 * Math.abs(S(ta * 9 + 1)), k, 9)
        for (let i = 0; i < 2; i++) s += toe(512, 552, (ta - 5.4 - i * 1.208) / 0.3, { n: 7, r: 26, d: 44, w: 10 }); viet(g, s)
      }
    },
  }

  /* ================= 碰: vai chạm nhẹ, cúi đầu xin lỗi, lại cụng đầu ================= */
  const CP = 2.25, CD = 4.02
  CANH.碰 = {
    lon: 4.75, dat: 906, D: 9, vai: { muc: { ai: 'muctinh', x: 224, them: [`mieng -36:1.2 1 cuoi ${CP} hau 3.2 0 ${CD} hau 4.7 cuoi 8.6 0`, 'maHong 2.6 8.5'] }, ban: { ai: 'muctinh', x: 800, them: ['aomau nghe', `mieng -36:1.2 1 cuoi ${CP} hau 3.2 0 ${CD} hau 4.7 cuoi 8.6 0`, 'maHong 2.6 8.5'] } },
    dien: ['0.6 muc nhin phai', '0.6 ban nhin trai', ...['muc', 'ban'].flatMap((k) => [`${CP} ${k} mat tron 0.75`, `${CD} ${k} mat chat 0.5`, `4.7 ${k} mat vui 1`, `6.2 ${k} mat ngu 1.1`, `7.55 ${k} mat vui 1`])],
    X(t) { return tron(224, 382, 0.75 * kep((t - 0.9) / (CP - 0.9)) + 0.25 * muot((t - 0.9) / (CP - 0.9))) - 44 * nay((t - CP - 0.04) / 0.4) - 92 * muot((t - CD - 0.05) / 0.5) },
    sua(the, ta, vai) {
      const X = this.X(ta), di = khoang(ta, 0.88, CP, 0.1); for (const [k, h] of [['muc', 1], ['ban', -1]]) {
        const p = the[k], m = vai[k].m, x = h > 0 ? X : 1024 - X, q = ((X - 224) / m.s) * h; m.x = x; if (di > 0) { DO_CANH.diBo(p, q, di, 34); p.dx -= q; vungTay(p, q, di) } p.nhinRot = 0; p.gx = h * 0.85 * khoang(ta, 0.6, 8.4, 0.25)
        // Cúi đầu cùng một lúc nên cụng nhau, rồi lùi ra cúi lại cho phải phép.
        const cu = 17 * muot((ta - 3.5) / (CD - 3.5)) * (1 - nay((ta - CD) / 0.22)), cu2 = 17 * khoang(ta, 5.95, 7.6, 0.45), nghieng = 6 * xung(ta, CP - 0.1, CP + 0.3); p.rot += h * (cu + cu2 - nghieng - 7 * xung(ta, CD, CD + 0.6)); if (cu + cu2 > 1) p.gy = 0.7
        const g = (p.rot * PI) / 180, c = C(g), s = S(g); if (cu + cu2 > 0.5) p.chan = (i, [a, b]) => [a * c + b * s, b * c - a * s]
        p.q += 0.05 * xung(ta, CP - 0.02, CP + 0.16) + 0.05 * rung(ta, CP + 0.1, 20, 6) + 0.06 * xung(ta, CD - 0.02, CD + 0.14); for (const [t, s1] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s1 * 33, -12], k: 0.7, nghi: false }, kep((cu + cu2) / 12))
        const xoa = khoang(ta, 4.35, 5.6, 0.25), t = h > 0 ? 'T' : 'P'; p.tay[t] = phaTay(p.tay[t], { c: [-h * 22 + 3 * S(ta * 13), -106], k: 1.1, dai: 72, nghi: false, tr: 1 }, xoa)
      } nhat(the)
    },
    dung(x) {
      bongToi(x.vai); const nen = datNen(x, mien('M-60 806Q500 794 1084 804V1100H-60Z', LOI) + vach('M90 992h70M400 980h60M700 990h82M880 940h56', LOI_DAM, 8)), nh = nhapDo(CP - 0.1, 3.9), g = x.el(x.truoc, 'g')
      // Mảng đỏ ở đúng chỗ vai chạm, nằm gọn trong thân.
      const vai1 = [['muc', 1], ['ban', -1]].map(([k, h]) => { const m = x.vai[k].m, w = document.createElementNS(NS, 'g'); w.setAttribute('clip-path', m.gAo.getAttribute('clip-path')); m.gAo.after(w); w.innerHTML = E(h * 28, -70, 12, 15, M.son); return w })
      return (ta, the, { hien }) => {
        nen(hien); const k = nh(ta), y = 906 - 58 * 4.275; vai1.forEach((w) => { w.style.opacity = f(k * 100) / 100 })
        viet(g, toe(512, y, (ta - CP) / 0.32, { n: 6, r: 30, d: 46, w: 11 }) + toe(512, 440, (ta - CD) / 0.32, { n: 7, r: 26, d: 50, w: 11 }))
      }
    },
  }
}
