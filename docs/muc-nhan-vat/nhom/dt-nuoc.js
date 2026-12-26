/* ĐỘNG TỪ · Nước, đêm: 游 泳 随 救 沉 流 漏 涨 冻 照 望 喷 泼 闪   (giao-viec-11.md, V5)
   Dùng chung được: NHAN_VAT.thuyengiay (thuyền giấy có mắt), haidang (hải đăng có mắt); DO_THEM.muboi (mũ bơi đỏ);
   DO_CANH.duoiNuoc: { boi (đặt con mực bơi, thân uốn lượn), caBoi (đặt con cá bơi theo một hướng bất kỳ, tự lật cho lưng ở trên), bot (bong bóng), bongTheo (bong bóng nhả dọc đường bơi), rong (rong biển), thuyTung (chùm giọt bắn) }. */
{
  const { goc, tuyen, dai, giotNho, matNuoc, cuDong, mieng, bui, dam } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, datChan } = DO_CANH.tien, { toe, duongDut, vetGio } = DO_CANH.dt, { doiDang } = DO_CANH.may
  const TROI = '#a9d0e4', DEM = '#54708f', NHAT = '#7fb3d0', NUOC = M.lam, DAM = '#477ba3', LOANG = '#cfe7f2', GIOT = '#5b9fd0', CAT = '#e6c27a', CAT_DAM = '#cda25a', CO = '#a5bd8f', CO_DAM = '#5d7a4c', DAT = '#9a6b45', DAT_DAM = '#7a5233', DA = '#8f9592', DA_DAM = '#6f7674', GO = '#a8703c', GO_DAM = '#7d4f28', TRE = '#8fae5a', TRE_DAM = '#6b8a3e'
  const vong = (v, n) => ((v % n) + n) % n, deg = 180 / PI, tram = (v) => Math.round(v * 100) / 100
  const boVien = (m) => { m.gVien.style.display = 'none' }
  /** Đi mềm qua các mốc [[giây, số, số…], …]. */
  const moc = (t, L) => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const a = L[i], b = L[i + 1], u = muot((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => tron(v, b[j + 1], u)) }
  /** Nhóm nằm ngay dưới, ngay trên một vai. */
  const duoiVai = (m) => { const g = document.createElementNS(NS, 'g'); (m.boc ?? m.g).before(g); return g }, trenVai = (m) => { const g = document.createElementNS(NS, 'g'); (m.boc ?? m.g).after(g); return g }
  const hienG = (g, h) => { g.style.display = h > 0.01 ? '' : 'none'; g.style.opacity = tram(kep(h)) }

  /* ================= Đồ dùng chung dưới nước ================= */
  /** Con mực đang bơi: giữa thân ở (X, Y), đầu hướng g độ (0 là lên, 90 là sang phải). uon: thân lượn sóng mạnh tới đâu, pha: nhịp sóng. Gọi trong sua(). */
  const boi = (m, p, X, Y, g, { uon = 0, pha = 0 } = {}) => {
    p.nhinRot = 0; p.dat = 0; p.xoay = g; m.x = X; m.y = Y - m.tam * m.s * (1 - p.q) * (p.hien || 1)
    const lech = (y) => uon * (0.22 + 0.78 * muot((y + 118) / 110)) * S(pha - (y + 124) * 0.05), k = `${f(uon * 5)} ${tram(pha)}`; m.bGoc ??= m.D; if (m.bNho === k) return lech; m.bNho = k
    const d = uon < 0.05 ? m.bGoc : 'M' + (m.bDiem ??= duoi(m.bGoc)).map(([x, y]) => `${f(x + lech(y))} ${f(y)}`).join('L') + 'Z'; doiDang(m, d); m.D = d; m.gMat.setAttribute('transform', uon < 0.05 ? '' : `translate(${f(lech(-52))} 0)`); return lech
  }
  /** Tay quạt nước kiểu ếch: k mức theo, quat 0…1 là một nhịp (lấy từ 深). */
  const quatEch = (p, k, quat) => { const q = vong(quat, 1), a = q < 0.45 ? muot(q / 0.45) : 1 - muot((q - 0.45) / 0.55); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: q < 0.45 ? [s * (26 + 34 * S(a * 2.3)), tron(-108, 2, a)] : [s * (26 + 22 * S(a * PI)), tron(-108, 2, a)], k: 0.5, dai: 46 }, k) }
  /** Con cá (conca) bơi: giữa thân ở (X, Y), đầu hướng g độ (-90 trái, 0 lên, 90 phải). lat: 1 lưng ở trên khi quay trái, -1 khi quay phải, số ở giữa là đang trở mình. vay: quẫy đuôi mạnh tới đâu. */
  const caBoi = (v, p, ta, X, Y, g, { lat = g > 0 ? -1 : 1, vay = 1, nhanh = 9, pha = 0, co = 1 } = {}) => {
    const m = v.m; if (!m.boc) { m.boc = document.createElementNS(NS, 'g'); m.g.before(m.boc); m.boc.append(m.g) }
    m.x = 0; m.y = 0; p.dat = 0; p.nhinRot = 0; const a = S(ta * nhanh + pha) * 17 * vay
    cuDong(v, { them: [{ f: (x, y) => { const w = muot((x - 10) / 38), z = 1 - 0.16 * Math.abs(a / 17) * w; return [28 + (x - 28) * z, y + a * 0.55 * w * ((x - 28) / 38) - a * 0.1 * muot((-10 - x) / 40)] } }] })
    m.boc.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(${tram((Math.abs(lat) < 0.12 ? 0.12 * (lat < 0 ? -1 : 1) : lat) * co)} ${tram(co)}) rotate(90) translate(0 ${f(50 * m.s)})`)
  }
  const bot = (x, y, r) => (r < 0.8 ? '' : cham(f(x), f(y), f(r), LOANG) + cham(f(x - r * 0.32), f(y - r * 0.34), f(r * 0.26), M.trang))
  /** Bong bóng nhả đều từ một chỗ đang đi: cho(τ) trả về [x, y] lúc nhả, nổi tới y0 thì vỡ. */
  const bongTheo = (ta, a, b, cho, { cach = 0.3, r = 13, vt = 150, y0 = 130, k = 1 } = {}) => { let d = ''; for (let i = 0, n = Math.floor((b - a) / cach); i <= n; i++) { const t0 = a + i * cach, u = ta - t0; if (u <= 0 || u > 5) continue; const [x, y] = cho(t0), Y = y - vt * u * (0.8 + 0.4 * ((i * 0.37) % 1)); if (Y > y0) d += bot(x + 12 * S(u * 4 + i * 2), Y, r * (0.55 + 0.75 * ((i * 0.618) % 1)) * kep(u / 0.2) * kep((Y - y0) / 24) * k) } return d }
  const rong = (X, Y, H, ta, pha, mau, w = 26) => { let d = ''; for (let i = 0; i <= 9; i++) { const v = i / 9; d += `${i ? 'L' : 'M'}${f(X + S(v * 4 - ta * 1.6 + pha) * 20 * v)} ${f(Y - H * v)}` } return H < 6 ? '' : vach(d, mau, w) }
  /** Chùm giọt bắn lên từ (x, y) lúc t0. lech: ngả cả chùm sang phải (dương) hay trái. */
  const thuyTung = (ta, t0, x, y, { n = 9, cao = 200, rong = 200, r = 15, lau = 0.8, mau = GIOT, lech = 0 } = {}) => { const u = (ta - t0) / lau; if (u <= 0 || u >= 1.2) return ''; let d = ''; for (let i = 0; i < n; i++) { const k = (i / (n - 1)) * 2 - 1, h = cao * (0.6 + 0.4 * C(k * 1.3) + 0.12 * S(i * 5.1)), v = u / (0.82 + 0.18 * C(i * 2.3)); if (v < 1) d += giotNho(x + k * rong * v + k * 24 + lech * v, y - 4 * h * v * (1 - v), r * (0.7 + 0.35 * Math.abs(S(i * 2.7))) * kep((1 - v) / 0.15), mau, k * 60 * (1 - 2 * v)) } return d }
  DO_CANH.duoiNuoc = { boi, quatEch, caBoi, bot, bongTheo, rong, thuyTung }
  /** Nền dưới nước nhìn cắt ngang: trời, mặt nước lượn sóng ở y, đáy cát. */
  const nenNuoc = (x, { y = 110, day = 940, mau = NHAT, sau = '#6ba3c5', troi = TROI } = {}) => {
    const g = x.el(x.sau, 'g'); g.innerHTML = hop(-10, -10, 1034, y + 60, 0, troi); const n1 = matNuoc(g, { y, a: 8, buoc: 300, mau, toc: -40 }), n2 = matNuoc(g, { y: y + (day - y) * 0.6, a: 14, buoc: 420, mau: sau, toc: 26 }), c = x.el(g, 'g')
    c.innerHTML = mien(outline([[-40, day, 0.3], [180, day - 22], [460, day + 4], [760, day - 16], [1064, day + 6, 0.3], [1064, 1060, 0], [-40, 1060, 0]]), CAT) + E(250, day + 38, 40, 7, CAT_DAM) + E(690, day + 46, 54, 7, CAT_DAM)
    return (ta, h) => { hienG(g, h); n1(ta); n2(ta) }
  }

  Object.assign(DO_THEM, {
    /** Mũ bơi đỏ ôm chóp đầu, một vạch trắng. */
    muboi: () => [{ lop: 'ao', thu: 1, goc: [0, -112], ve: mien('M-60-140H60V-82Q0-70-60-82Z', M.son) + vach('M-60-96Q0-84 60-96', M.trang, 5) }],
  })

  /* ================= 游: bơi chữ S cùng đàn cá ================= */
  const TS = tuyen([[326, 776], [420, 806], [520, 752], [620, 776], [806, 806], [816, 556], [630, 550], [550, 542], [480, 570], [400, 544], [216, 488], [226, 268], [404, 288], [480, 298], [560, 322], [650, 300]])
  Object.assign(CANH, {
    游: {
      lon: 3.9, dat: 800, D: 8.8, vai: { ca3: { ai: 'conca', x: 0, y: 0, lon: 0.31, rieng: 1 }, ca2: { ai: 'conca', x: 0, y: 0, lon: 0.35, rieng: 1, mau: '#e8b33c' }, ca1: { ai: 'conca', x: 0, y: 0, lon: 0.4, rieng: 1 }, muc: { ai: 'muctinh', x: 322, them: ['mieng 1 cuoi 6.9 cuoito 8.6 0'] } },
      dien: ['6.9 muc mat vui 1.6', '7 ca1 mat vui 1.4', '7.1 ca2 mat vui 1.3', '7.2 ca3 mat vui 1.2'],
      /** Đã bơi tới đâu trên chữ S, 0…1, mỗi nhịp quạt thì vọt lên một chút. */
      s: (t) => { const u = kep((t - 0.6) / 6.1), a = 0.09, e = u < a ? (u * u) / (2 * a) : u > 1 - a ? 1 - a - (1 - u) ** 2 / (2 * a) : u - a / 2; return e / (1 - a) - 0.006 * S((t - 0.6) * 2 * PI / 0.95) * khoang(t, 0.9, 6.4, 0.4) },
      dau: (s) => { const q = TS(s); return { ...q, g: Math.atan2(q.tx, -q.ty) * deg } },
      sua(the, ta, vai) {
        const p = the.muc, s = this.s(ta), q = this.dau(s), bo = len(ta, 0.45, 0.6) * (1 - 0.75 * len(ta, 6.3, 0.6)), ve = len(ta, 6.45, 0.7)
        p.bong = 1; p.gx = 0; p.gy = -0.7 * bo; const lech = boi(vai.muc.m, p, q.x, q.y + 7 * S(ta * 2) * ve, tron(q.g, 16 + 5 * S(ta * 2), ve), { uon: 8.5 * bo, pha: ta * 8.2 })
        quatEch(p, kep(bo * 1.3) * (1 - ve), (ta - 0.6) / 0.95); for (const [t, z] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [z * 48, -44 + 10 * S(ta * 3.4)], k: 0.9 }, ve)
        p.chan = (i, [a, b]) => [a * tron(1.05, 0.6, bo) + lech(12) * 1.15 + S(ta * 8.2 + i * 0.7) * 2.4, b + 9 * bo]
        const L = TS.dai
        for (const [i, k] of ['ca1', 'ca2', 'ca3'].entries()) {
          const u = s - (330 + i * 165) / L, c = this.dau(u), le = 22 * S(ta * 1.7 + i * 2.2), cho = [[330, 250], [232, 372], [352, 452]][i], w = len(ta, 6.2 + i * 0.12, 1); c.x = tron(c.x, cho[0], w); c.y = tron(c.y, cho[1], w); c.g = tron(c.g, 90 - 6 * i, w); the[k].hien = ta > 0.5 ? 1 : 0; the[k].mo = kep((8.7 - ta) / 0.35)
          caBoi(vai[k], the[k], ta, c.x + (c.ty * le), c.y - c.tx * le, c.g, { lat: -kep(c.g / 11, -1, 1), nhanh: 11, pha: i * 1.9, vay: 1 - 0.4 * ve })
        }
      },
      dung(x) {
        const nen = nenNuoc(x, { y: 96 }), s = x.el(x.sau, 'g'), g = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien); nen(ta, h)
          s.innerHTML = rong(66, 960, 250 * h, ta, 0, '#4f8a5b') + rong(118, 966, 170 * h, ta, 1.3, '#5b9a66', 22) + rong(948, 962, 330 * h, ta, 2.6, '#4f8a5b') + rong(896, 968, 180 * h, ta, 0.8, '#5b9a66', 22) + (h > 0.02 ? mien(outline([[760, 968, 0.4], [776, 918], [820, 896], [866, 912], [880, 968, 0.4]]), DA) + mien(outline([[828, 898], [866, 912], [880, 968, 0.4], [838, 968, 0.4], [846, 930]]), DA_DAM) : '')
          g.innerHTML = bongTheo(ta, 0.9, 7.6, (t) => { const q = TS(this.s(t)); return [q.x + q.tx * 180 * (1 - len(t, 6.4, 0.6)) + 40 * len(t, 6.4, 0.6), q.y + q.ty * 180 - 60] }, { cach: 0.32, y0: 112, k: h })
        }
      },
    },
  })

  /* ================= 泳: bơi sải hết làn, chạm tay vào thành bể ================= */
  const MB = 600, THANH = 884, CHAM = 5.2, NHIP = 0.98
  Object.assign(CANH, {
    泳: {
      lon: 4.9, dat: 800, D: 8.8, vai: { muc: { ai: 'muctinh', x: 384, them: ['kinhboi', 'muboi', 'mieng -34:1.1 5.3 hato 6 cuoito 8.5 0'] } },
      dien: ['5.25 muc mat tron 0.55', '6.05 muc mat vui 2.3'],
      /** Quãng nước đã bơi (đơn vị sân), và chỗ con mực trên khung. */
      Q: (t) => 1500 * (() => { const u = kep((t - 0.55) / (CHAM - 0.55)); return u < 0.12 ? (u * u) / 0.24 / 0.94 : (u - 0.06) / 0.94 })(),
      X: (t) => 384 + 30 * len(t, 1, 2) + 88 * len(t, CHAM - 1.1, 1.1),
      q: (t) => (t - 0.55) / NHIP,
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, bo = len(ta, 0.35, 0.4), dung = len(ta, 5.65, 0.75), sai = bo * (1 - len(ta, CHAM - 0.12, 0.2)), q = this.q(ta), nhun = S(q * 2 * PI * 2)
        p.bong = 1 - 0.7 * dung; p.gy = -0.75 * (1 - dung); p.gx = 0; const X = this.X(ta) + 104 * dung - 10 * rung(ta, CHAM, 22, 7), Y = MB + 6 + (5 * nhun * sai) - 78 * dung + 8 * S(ta * 2.3) * dung
        const lech = boi(m, p, X, Y, tron(87 + 3.5 * S(q * 2 * PI) * sai, 0, nay((ta - 5.65) / 0.8)), { uon: 2.6 * sai, pha: ta * 9 })
        // Sải: một tay vung vòng cao ra trước thì tay kia kéo nước về sau.
        for (const [t, z, le] of [['T', -1, 0], ['P', 1, 0.5]]) {
          const v = vong(q + le, 1); let c, d = 60; if (v < 0.5) { const a = muot(v / 0.5) * PI; c = [z * (30 + (z < 0 ? 72 : 46) * S(a)), -38 + (C(a) > 0 ? 44 : 106) * C(a)]; d = 66 } else { const a = muot((v - 0.5) / 0.5); c = [z * (30 + 20 * S(a * PI)), tron(-144, 6, a)] }
          p.tay[t] = phaTay(p.tay[t], { c, k: 0.45, dai: d }, sai)
        }
        if (ta > CHAM - 0.35) { // với tay chạm thành, rồi bám vào mép bể
          const u = len(ta, CHAM - 0.35, 0.35), [a, b] = [tron(THANH - 6, THANH + 16, dung), tron(MB - 34, 452, dung)]; tayToi(vai, the, 'muc', dung > 0.5 ? 'P' : 'T', [a, b], u, { k: 0.35, dai: 50 })
          if (dung > 0.5) p.tay.T = { c: [-50 - 7 * S(ta * 9), -96 + 3 * C(ta * 18)], k: 0.9, dai: 60 }
        }
        p.chan = (i, [a, b]) => [a * tron(1.05, 0.62, bo * (1 - dung)) + lech(10) + (S(ta * 19 + i * PI) * 5.5 * sai) + S(ta * 3 + i) * 2 * dung, b + 8]
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), nen = x.el(g, 'g'), xa = x.el(g, 'g'), d1 = x.el(g, 'g'), d2 = x.el(g, 'g'), day = x.el(g, 'g'), thS = x.el(x.sau, 'g'), nuoc = x.el(x.truoc, 'g'), n1 = matNuoc(nuoc, { y: MB, a: 7, buoc: 250, mau: '#8fcbe2', toc: -190, day: 1100 }), giot = x.el(x.truoc, 'g'), th = x.el(x.truoc, 'g')
        nen.innerHTML = hop(-10, -10, 1034, 370, 0, '#e9e2d2') + hop(-10, 332, 1034, 374, 0, '#c9bfa9') + hop(-10, 374, 1034, 1034, 0, '#9fd3e6') + hop(-10, MB + 10, 1034, 1034, 0, '#6db4d6') + hop(-10, 936, 1034, 1034, 0, '#5a9fc4')
        const phao = (y, r, b) => { let s = vach(`M-20 ${y}H1400`, '#3f6f8e', 4); for (let i = 0; i < 46; i++) s += E(i * b - 10, y, b * 0.46, r, Math.floor(i / 4) % 2 ? M.trang : M.son); return s }
        d1.innerHTML = phao(390, 8, 26); d2.innerHTML = phao(436, 15, 40)
        day.innerHTML = Array.from({ length: 8 }, (_, i) => vach(`M${i * 200} 940L${i * 200 - 60} 1030`, '#8cc4dd', 6)).join('') + hop(-300, 966, 1700, 990, 0, '#2f5f86')
        // Thành bể lát gạch trắng, mép trên lồi ra.
        th.innerHTML = `${hop(THANH, 446, 1100, 1040, 4, '#f3efe4')}${vach([540, 620, 700, 780, 860, 940].map((y) => `M${THANH + 4} ${y}H1030`).join('') + `M${THANH + 74} 440V1030`, '#cfd8d4', 5)}${hop(THANH - 18, 420, 1100, 460, 12, '#d9b98a')}`
        return (ta, the, { hien }) => {
          const h = kep(hien), Q = this.Q(ta); hienG(g, h); hienG(nuoc, h * 0.26); n1(ta); d1.setAttribute('transform', `translate(${f(-vong(Q * 0.72, 208))} 0)`); d2.setAttribute('transform', `translate(${f(-vong(Q, 320))} 0)`); day.setAttribute('transform', `translate(${f(-vong(Q, 200))} 0)`)
          const W = 1500 - Q; th.setAttribute('transform', `translate(${f(W + 300 * (1 - h))} 0)`); th.style.display = W < 260 && h > 0.01 ? '' : 'none'
          // Nước bắn ở chỗ tay cắm xuống và ở chân đạp.
          let d = ''; const X = this.X(ta), chan = khoang(ta, 0.75, CHAM, 0.2) * h
          for (let i = 0; i < 5; i++) { const t0 = 0.55 + NHIP * (i + 0.5); if (t0 < CHAM - 0.2 && t0 > 0.8) d += thuyTung(ta, t0, this.X(t0) + 356 - (Q - this.Q(t0)) * 0.8, MB, { n: 6, cao: 70, rong: 60, r: 13, lau: 0.5, mau: M.trang }) }
          if (chan > 0.02) for (let i = 0; i < 9; i++) { const u = vong(ta * 2.6 + i / 9, 1), z = ((i * 0.618) % 1) - 0.4; d += giotNho(X - 286 - 30 * u + z * 70, MB - 4 * (50 + 60 * ((i * 0.37) % 1)) * u * (1 - u), (9 + 8 * ((i * 0.77) % 1)) * chan * kep((1 - u) / 0.2), M.trang, -40 + 80 * u) }
          d += toe(THANH - 8, MB - 34, (ta - CHAM) / 0.4, { n: 7, r: 26, d: 74, w: 15, g0: 100, g1: 260 }) + thuyTung(ta, 5.72, 640, MB, { n: 10, cao: 130, rong: 150, r: 15, mau: M.trang })
          giot.innerHTML = d
        }
      },
    },
  })

  /* ================= 沉: thuyền giấy thấm nước, chìm từ từ ================= */
  const LT = 3.5, MT = 372, DAYT = 926
  Object.assign(NHAN_VAT, {
    thuyengiay: vat('Thuyền giấy', 166, 115, goc([[-83, -53, 5], [-34, -31, 3], [2, -115, 4], [40, -30, 3], [84, -55, 5], [50, 0, 10], [0, 4, 30], [-50, 0, 10]]), { giua: -4, x: 17, y: -14, to: 1.75 }, () => [
      { lop: 'ao', thu: 0, san: 1, goc: [0, 0], ve: mien('M2-120L44-28L10-29Z', '#dcd7ca') + mien('M36-33L90-60L52 10H4Q30 8 36-33Z', '#e6e1d4') + vach('M-36-31H38', '#c9c4b6', 3) },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    沉: {
      lon: LT, dat: 430, D: 10.4, vai: { thuyen: { ai: 'thuyengiay', x: 470 }, ca: { ai: 'conca', x: 0, y: 0, lon: 0.76, rieng: 1 } },
      dien: ['1.1 thuyen nhin xuong', '1.7 thuyen mat tron 0.55', '2.2 thuyen nhin xuong', '2.75 thuyen mat buon 3.2', '5.95 thuyen mat ngu 1.7', '7.65 thuyen nhin phai', '8.9 thuyen mat vui 1.3', '7.3 ca mat tron 1.1', '8.9 ca mat vui 1.3'],
      Y: (t) => 432 + 26 * len(t, 1.2, 1.2) + (DAYT - 458) * (0.6 * muot((t - 2.3) / 4.1) + 0.4 * kep((t - 2.3) / 4.1) ** 1.3),
      sua(the, ta, vai) {
        const p = the.thuyen, m = vai.thuyen.m, noi = 1 - len(ta, 2.1, 0.8), roi = khoang(ta, 2.5, 6.4, 0.6); nin(m, p, ta, this.D); p.dat = 0; p.nhinRot = 0
        p.rot = 3.5 * S(ta * 2.4) * noi * muot(ta / 0.5) - 13 * len(ta, 1.9, 1.5) - 6 * S((ta - 2.5) * 1.9) * roi + 5 * len(ta, 6.2, 0.5); m.x = 470 + 34 * S((ta - 2.5) * 1.9) * roi; m.y = this.Y(ta) + 7 * S(ta * 2.4 + 1) * noi * muot(ta / 0.5) - 6 * xung(ta, 6.38, 6.7)
        const u = len(ta, 6.7, 1.1), v = len(ta, 9.3, 0.9); the.ca.hien = ta > 6.6 ? 1 : 0; the.ca.mo = kep((10.25 - ta) / 0.35); caBoi(vai.ca, the.ca, ta, 1190 - 396 * u + 6 * S(ta * 2), 610 + 7 * S(ta * 2.3) - 40 * S(u * PI), -90 - 16 * u, { vay: 0.5 + 0.5 * (1 - u) + 0 * v, nhanh: 7 })
      },
      dung(x) {
        const m = x.vai.thuyen.m, nen = nenNuoc(x, { y: MT + 8, day: DAYT }), r = x.el(x.sau, 'g'), tham = el(m.gAo, 'g'), t = x.el(x.truoc, 'g'), n1 = matNuoc(t, { y: MT, a: 9, buoc: 310, mau: NHAT, toc: 38 }), g = x.el(x.truoc, 'g'); boVien(x.vai.thuyen.m)
        return (ta, the, { hien }) => {
          const h = kep(hien), Y = this.Y(ta); nen(ta, h); hienG(t, h * 0.2); n1(ta)
          r.innerHTML = rong(76, 950, 230 * h, ta, 0, '#4f8a5b') + rong(130, 956, 150 * h, ta, 1.3, '#5b9a66', 22) + rong(960, 954, 190 * h, ta, 2.6, '#4f8a5b')
          // Vệt ướt loang dần từ đáy thuyền lên tới buồm.
          const w = 4 - 122 * (0.42 * len(ta, 0.95, 1.4) + 0.58 * len(ta, 2.3, 1.7)) * h; let e = `M-100 30`; for (let X = -100; X <= 100; X += 10) e += `L${X} ${f(w + 4 * S(X * 0.16 + ta * 1.1) + 2.4 * S(X * 0.37 - ta))}`; tham.innerHTML = w < 3.5 ? mien(e + 'L100 30Z', '#a9c3cf', 'opacity=".6"') : ''
          let d = ''; for (const [a, X] of [[2.35, -150], [2.8, 120]]) d += thuyTung(ta, a, 470 + X, MT + 6, { n: 5, cao: 60, rong: 60, r: 12, lau: 0.6, mau: M.trang })
          // Vòng sóng lan ra ở chỗ thuyền vừa chìm khuất.
          for (const a of [3.9, 4.35, 4.8]) { const u = (ta - a) / 1.3; if (u > 0 && u < 1) d += vach(`M${f(470 - 60 - 150 * u)} ${MT + 4}H${f(470 - 20 - 100 * u)}M${f(470 + 20 + 100 * u)} ${MT + 4}H${f(470 + 60 + 150 * u)}`, M.trang, 8 * (1 - u)) }
          d += bongTheo(ta, 2.5, 6.6, (q) => [470 + 34 * S((q - 2.5) * 1.9) + 120 * S(q * 7.1), this.Y(q) - 90], { cach: 0.19, r: 17, vt: 170, y0: MT + 14, k: h }) + bongTheo(ta, 6.9, 9.6, (q) => [420 + 30 * S(q * 5), DAYT - 250], { cach: 0.85, r: 12, vt: 130, y0: MT + 14, k: h })
          d += bui(330, DAYT + 4, (ta - 6.36) / 0.9, 1.9, -1, CAT_DAM) + bui(600, DAYT + 4, (ta - 6.4) / 0.9, 1.9, 1, CAT_DAM); g.innerHTML = d
        }
      },
    },
  })

  /* ================= 照: hải đăng quét đèn trên biển đêm ================= */
  const LD = 2.95, XD = 196, YD = 838, DEN_Y = YD - 197 * LD, CHAN_D = 560
  Object.assign(NHAN_VAT, {
    haidang: vat('Hải đăng', 104, 252, goc([[-48, 0, 5], [-31, -170, 2], [-41, -171, 3], [-41, -181, 3], [-25, -182, 2], [-25, -213, 2], [-33, -214, 3], [-27, -232, 10], [-5, -243, 5], [-4, -252, 4], [4, -252, 4], [5, -243, 5], [27, -232, 10], [33, -214, 3], [25, -213, 2], [25, -182, 2], [41, -181, 3], [41, -171, 3], [31, -170, 2], [48, 0, 5]]), { x: 13, y: -98, to: 1.7 }, () => [
      { lop: 'ao', thu: 0, san: 1, goc: [0, 0], ve: mien('M-60-160H60V-124H-60Z', M.son) + mien('M-60-70H60V-34H-60Z', M.son) + mien('M14-168H60V4H20Z', '#1d1a16', 'opacity=".1"') + mien('M-60-186H60V-168H-60Z', '#3d4a58') + mien('M-60-262H60V-212H-60Z', M.son) + mien('M-30-213H30V-182H-30Z', '#3d4a58') },
      { lop: 'than', thu: 1, goc: [0, -10], ve: mien('M-11 0V-17C-11-29 11-29 11-17V0Z', '#7d4f28') },
      { lop: 'than', thu: 1, san: 1, goc: [0, -197], ve: '<g></g>', song: (g, t) => { const k = DEN_SANG(t); g.innerHTML = hop(-21, -210, 21, -185, 3, k > 0.5 ? '#fff3c4' : '#8b95a0') + vach('M-8-212V-183M8-212V-183', '#3d4a58', 2.4) } },
    ], { mau: { mau: '#f6eedd' }, mauMat: M.muc }),
  })
  const DEN_SANG = (t) => (t > 0.95 && t < 1.05 ? 1 : t > 1.15 && t < 9.05 ? 1 : 0)
  /** Luồng đèn từ (x0, y0) tới đĩa sáng tâm (x, y). Trả về đường viền gộp cả hai. */
  const luong = (x0, y0, x, y, rx, ry) => {
    const P = Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 2 * PI; return [x + C(a) * rx, y + S(a) * ry] }), A = P.map(([a, b]) => Math.atan2(b - y0, a - x0)), i0 = A.indexOf(Math.min(...A)), i1 = A.indexOf(Math.max(...A)), n = (Q) => 'M' + Q.map((q) => q.map(f).join(' ')).join('L') + 'Z', d = Math.atan2(y - y0, x - x0), w = 26
    return n(P) + n([[x0 + S(d) * w, y0 - C(d) * w], P[i0], P[i1], [x0 - S(d) * w, y0 + C(d) * w]])
  }
  Object.assign(CANH, {
    照: {
      lon: LD, dat: YD, D: 9.4, vai: { den: { ai: 'haidang', x: XD }, be: { ai: 'muctinh', x: 716, y: 760, lon: 0.72, rieng: 1, the: { T: 'xoe', P: 'xoe' } }, thuyen: { ai: 'thuyennho', x: 730, y: 790, lon: 0.66, rieng: 1 } },
      dien: ['0.6 den mat ngu 0.42', '1.05 den nhin phai', '2.55 be mat tron 1.9', '1.6 be nhin den', '4.6 be nhin ta', '4.55 den mat tron 0.5', '5.05 den mat vui 1.6', '5.1 be mat vui 1.7', '7.1 den nhin phai', '7.2 be mat vui 1.6', '7.9 den mat vui 1'],
      /** Tâm đĩa sáng: quét từ bờ ra khơi, lướt quá con thuyền, quay lại tìm, rồi dừng. */
      dich: (t) => moc(t, [[1.15, 356, 740], [2.85, 900, 640], [3.15, 900, 640], [4.35, 712, 690], [9.4, 728, 690]]),
      sua(the, ta, vai) {
        const p = the.den, [X] = this.dich(ta); nin(vai.den.m, p, ta, this.D); p.dat = 0; p.nhinRot = 0; if (ta > 1.15 && ta < 7.8) { p.gx = tron(0.25, 1, (X - 356) / 500); p.gy = 0.35 } p.q += 0.02 * rung(ta, 1.15, 20, 5)
        const nhap = 7 * S(ta * 2.1), lac = 3.2 * S(ta * 2.1 + 1); for (const k of ['be', 'thuyen']) { the[k].hien = 1; the[k].dat = 0; the[k].nhinRot = 0; the[k].rot += lac; vai[k].m.y = (k === 'be' ? 772 : 800) + nhap }
        const b = the.be, v = khoang(ta, 4.65, 8.9, 0.3); b.q -= 0.05 * xung(ta, 4.6, 5); b.tay.P = phaTay(b.tay.P, { c: [54 + 11 * S(ta * 10), -96 + 3 * C(ta * 20)], k: 0.95, dai: 62 }, v); b.tay.T = phaTay(b.tay.T, { c: [-54 + 11 * S(ta * 10 + 0.8), -92 + 3 * C(ta * 20)], k: 0.95, dai: 62 }, v * khoang(ta, 5.1, 7.2, 0.3))
      },
      dung(x) {
        const v = x.vai, id = maId('kd'), g = x.el(x.sau, 'g'), toi = x.el(g, 'g'), bien = matNuoc(g, { y: CHAN_D, a: 5, buoc: 230, mau: '#3f5b7a', toc: -30 }), bong = x.el(g, 'g'), cl = x.el(x.el(x.sau, 'clipPath', { id }), 'path'), khoi = x.el(g, 'path', { fill: '#f7e2a4', opacity: 0.3 }), sang = x.el(x.sau, 'g', { 'clip-path': `url(#${id})` }), bs = x.el(sang, 'g'), bien2 = matNuoc(bs, { y: CHAN_D, a: 5, buoc: 230, mau: '#8cc4dc', toc: -30 }), gon = x.el(bs, 'g'), da = x.el(x.sau, 'g'), gan = matNuoc(x.truoc, { y: 930, a: 10, buoc: 340, mau: '#34506e', toc: 44 })
        toi.innerHTML = hop(-10, -10, 1034, 1034, 0, DEM) + [[430, 120, 5], [560, 70, 4], [690, 170, 5], [860, 92, 6], [950, 230, 4], [352, 250, 4], [60, 150, 5], [90, 330, 4]].map((q) => cham(...q, '#f3ead0')).join('')
        da.innerHTML = mien(outline([[-60, 1000, 0.3], [-60, 860, 0.5], [40, 822], [150, 816], [270, 820], [352, 862], [398, 930], [420, 1000, 0.3]]), '#6c747a') + mien(outline([[270, 820], [352, 862], [398, 930], [420, 1000, 0.3], [300, 1000, 0.3], [310, 890]]), '#565f68')
        sang.append(v.be.m.g, v.thuyen.m.g)
        bong.innerHTML = `<g fill="#33496380">${mien('M-104-60L-70-34H70L106-66L76 6H-74Z', '#30455e')}${mien(mantle({ seed: 7 }), '#30455e', 'transform="translate(-16 -28) scale(1.8)"')}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien), [X, Y] = this.dich(ta), k = DEN_SANG(ta) * h, r = nay((ta - 1.15) / 0.3), d = luong(XD, DEN_Y, tron(XD + 60, X, r), tron(DEN_Y + 40, Y, r), 232 * Math.max(0.2, r), 205 * Math.max(0.2, r)); hienG(g, h); hienG(da, h); bien(ta); bien2(ta); gan(ta, 120 * (1 - h))
          khoi.setAttribute('d', d); cl.setAttribute('d', d); khoi.style.display = sang.style.display = k > 0.01 && ta > 1.15 ? '' : 'none'; sang.style.opacity = h
          bong.setAttribute('transform', `translate(730 ${f(800 + 7 * S(ta * 2.1))}) rotate(${f(3.2 * S(ta * 2.1 + 1))})`)
          gon.innerHTML = vach([[470, 640, 60], [600, 610, 50], [860, 640, 70], [540, 740, 70], [900, 760, 60], [470, 830, 80], [640, 866, 90], [840, 850, 70]].map(([a, b, l], i) => `M${f(a + 14 * S(ta * 1.1 + i * 1.8))} ${b}q${l / 4}-11 ${l / 2} 0t${l / 2} 0`).join(''), '#e8f3f2', 7)
        }
      },
    },
  })

  /* ================= 喷: phun mực vào mặt cá to rồi chuồn ================= */
  const PHUN = 2.45, HET = 3.45, CHUON = 4.75, TC = tuyen([[250, 565], [176, 420], [176, 170], [370, 156], [520, 142], [620, 180], [762, 226]])
  Object.assign(CANH, {
    喷: {
      lon: 4.2, dat: 800, D: 9, vai: { ca: { ai: 'conca', x: 0, y: 0, lon: 0.98, rieng: 1, them: ['hamca', 'mucphu'] }, muc: { ai: 'muctinh', x: 250 } },
      dien: ['0.4 muc nhin phai', '0.75 muc mat hoang 0.75', '1.55 muc mat chat 0.8', '2.45 muc mat gian 1.1', '3.6 muc nhin phai', '3.7 muc mat vui 0.9', '6 muc nhin ta', '6.2 muc mat vui 2.6', '0.3 ca mat gian 2.4'],
      /** Cá lao tới, bị phun thì khựng, dạt ra, rồi quờ quạng tìm. */
      ca(t) { const q = khoang(t, 4.2, 8.8, 0.5); return [...moc(t, [[0.35, 1440, 600], [1.5, 880, 606], [2.45, 826, 604], [2.8, 868, 612], [4.6, 790, 650], [9, 520, 690]]), 14 * S(t * 2.6) * q] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, hit = khoang(ta, 1.55, PHUN, 0.3), ph = khoang(ta, PHUN - 0.05, HET, 0.12), so = khoang(ta, 0.75, 1.5, 0.15); p.dat = 0; p.nhinRot *= 0.4
        DO_CANH.nanMuc?.(m, { maT: 1.05 * hit - 0.4 * ph, maP: 1.05 * hit - 0.2 * ph, bung: 0.8 * hit, mo: 1.1 * khoang(ta, PHUN - 0.12, HET + 0.1, 0.12) })
        const u = kep((ta - CHUON) / 1.05), s = u * u * (3 - 2 * u); this.u = u
        if (u <= 0) { p.rot += -9 * hit + 13 * ph; p.q += -0.06 * hit + 0.05 * ph + 0.14 * xung(ta, CHUON - 0.35, CHUON); p.dx += 1.1 * S(ta * 44) * (so + 0.8 * khoang(ta, 2, PHUN, 0.2)) - 3 * ph + 5 * len(ta, 1.5, 0.3) * (1 - len(ta, PHUN, 0.1)); p.dy += 3 * S(ta * 2.2) - 6 * hit; p.xoay = 0; m.x = 250; m.y = 800; for (const [t, z] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(phaTay(p.tay[t], { c: [z * 46, -22], k: 1.5, dai: 56 }, hit), { c: [z * (z > 0 ? 40 : 58), -20 + 14 * z], k: 0.8 }, ph) }
        else { const q = TC(s), g = Math.atan2(q.tx, -q.ty) * deg, ve = len(ta, CHUON + 0.85, 0.4); p.hien = tron(1, 0.7, s); boi(m, p, q.x, q.y + 6 * S(ta * 2.4) * ve, tron(g, 0, ve)); for (const [t, z] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [z * 26, 4], k: 0.3, dai: 40 }, 1 - ve); if (ve) p.tay.P = phaTay(p.tay.P, { c: [54 + 9 * S(ta * 10), -92], k: 0.95, dai: 60 }, ve * khoang(ta, 6.2, 8.2, 0.3)) }
        p.bong = kep(u * 6) * 0.6; p.chan = (i, [a, b]) => [a * tron(1, 0.6, S(u * PI)) + 2.5 * S(ta * 5 + i), b + 3]
        const [X, Y, r] = this.ca(ta); the.ca.hien = ta > 0.3 && ta < 8.95 ? 1 : 0; the.ca.mo = kep((8.85 - ta) / 0.35); caBoi(vai.ca, the.ca, ta, X + 5 * S(ta * 47) * khoang(ta, PHUN + 0.15, HET + 0.2, 0.1), Y + 5 * S(ta * 2), -90 + r + 16 * rung(ta, PHUN + 0.15, 17, 2.4), { vay: 0.55 + 0.45 * (1 - len(ta, 1.6, 0.6)), nhanh: 10 }); the.ca.gx = -0.6
      },
      dung(x) {
        const nen = nenNuoc(x, { y: 60 }), r = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m, mo = el(m.gTruoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc; nen(ta, h); r.innerHTML = rong(60, 960, 220 * h, ta, 0, '#4f8a5b') + rong(108, 966, 140 * h, ta, 1.3, '#5b9a66', 22) + rong(958, 962, 200 * h, ta, 2.6, '#4f8a5b')
          // Miệng: mím chặt lúc nín, chu tròn lúc phun, cười lúc thoát.
          const nin1 = ta > 1.45 && ta < PHUN - 0.05, ph = khoang(ta, PHUN - 0.08, HET + 0.08, 0.08), cuoi = nay((ta - 3.7) / 0.25) * (1 - len(ta, 8.6, 0.25)); mo.innerHTML = nin1 ? `<g transform="translate(6 -40)">${mieng('meo', 0.9)}</g>` : ph > 0.02 ? `<g transform="translate(33 -43)">${E(0, 0, 4.2 * ph, 6.6 * ph, '#8c2a22')}</g>` : cuoi > 0.02 ? `<g transform="translate(${f(5 * (1 - len(ta, 6, 0.3)))} -34)">${mieng(ta > 6.1 ? 'cuoito' : 'cuoi', cuoi * 1.15)}</g>` : ''
          const [x0, y0] = m.raSan(p, [35, -43]), [cx, cy] = this.ca(ta), x1 = cx - 150, y1 = cy - 12; let d = ''
          // Luồng mực: đi vọt tới mặt cá, giữ căng một giây, rồi đứt ở miệng.
          const a = kep((ta - HET) / 0.22), b = kep((ta - PHUN) / 0.16); if (b > 0 && a < 1) { const T = [], B = []; for (let i = 0; i <= 14; i++) { const v = tron(a, b, i / 14), w = tron(17, 100, v ** 0.9) * (1 + 0.1 * S(v * 13 - ta * 40)), X = tron(x0, x1 + 50, v), Y = tron(y0, y1, v) + 5 * S(v * 9 - ta * 30); T.push([X, Y - w]); B.unshift([X, Y + w]) } d += mien(outline([...T, ...B]), M.muc) + vach(`M${f(tron(x0, x1, tron(a, b, 0.12)))} ${f(y0 - 5)}L${f(tron(x0, x1, tron(a, b, 0.62)))} ${f(tron(y0, y1, 0.6) - 26)}`, '#4a4650', 8) }
          // Mực vỡ ra quanh mặt cá: đám mây đen rồi tan dần.
          const c = len(ta, PHUN + 0.12, 0.35), tan = len(ta, 3.7, 1.7); if (c > 0 && tan < 1) for (let i = 0; i < 13; i++) { const g1 = (i / 13) * 2 * PI + 0.4, q = (44 + 56 * ((i * 0.618) % 1)) * c + 46 * tan, r1 = (40 + 30 * ((i * 0.37) % 1)) * c * (1 - tan) * (1 + 0.07 * S(ta * 9 + i)); d += cham(f(x1 + 34 + C(g1) * q * 0.95), f(y1 + S(g1) * q * 1.15 - 26 * tan), f(r1), M.muc) }
          for (let i = 0; i < 10; i++) { const u = (ta - PHUN - 0.14 - (i % 5) * 0.16) / 0.55, g1 = ((i * 47) % 200) - 100; if (u > 0 && u < 1) d += cham(f(x1 + 20 - 20 * u + C((g1 * PI) / 180 + PI) * 190 * u), f(y1 + S((g1 * PI) / 180) * 210 * u), f(15 * (1 - u)), M.muc) }
          // Chuồn: bọt nước nối theo sau.
          d += bongTheo(ta, CHUON, CHUON + 0.66, (q) => { const v = TC(muot((q - CHUON) / 1.05)); return [v.x, v.y] }, { cach: 0.06, r: 19, vt: 46, y0: 70, k: h * (1 - len(ta, 6.6, 0.8)) }); g.innerHTML = d
        }
      },
    },
  })
  Object.assign(DO_THEM, {
    /** Cái hàm của con cá to: há ra lúc rượt, méo đi lúc bị phun. */
    hamca: () => [{ lop: 'mat', thu: 0, san: 1, goc: [-44, -38], theo: 0.5, ve: '<g></g>', song: (g, t) => { const k = len(t, 0.3, 0.3) * (1 - len(t, PHUN + 0.1, 0.15)), n = 0.75 + 0.25 * S(t * 11); g.innerHTML = k > 0.03 ? `<g transform="translate(-38 -36) scale(${tram(1.15 * k)} ${tram(k * n * 1.1)})">${mien(outline([[-13, -4, 0.6], [0, -7], [14, -3, 0.6], [8, 8], [-6, 9]]), '#8c2a22')}${mien('M-11-5L-7 0L-3-6L1-1L5-6.500L8-1L12-4Q0-9-11-5Z', M.trang)}</g>` : `<g transform="translate(-36 -34)">${mieng('luon', 0.9 * len(t, PHUN + 0.3, 0.2), t)}</g>` } }],
    /** Mảng mực dính kín hai mắt con cá, chảy dài xuống. */
    mucphu: () => [{ lop: 'truoc', thu: 0, san: 1, goc: [-30, -54], ve: '<g></g>', song: (g, t) => { const k = nay((t - PHUN - 0.16) / 0.25), c = 12 * len(t, PHUN + 0.5, 2.6); g.innerHTML = k > 0.02 ? `<g transform="translate(-30 -54) scale(${tram(k)}) ">${mien(outline([[-25, -3], [-19, -13], [-8, -12], [0, -17], [11, -13], [22, -12], [27, -1], [22, 8], [19, 10 + c, 0.7], [14.5, 9], [6, 10], [2, 13 + c * 1.3, 0.7], [-3, 10], [-12, 11], [-15, 12 + c * 0.7, 0.7], [-20, 8]]), M.muc)}${cham(-34, 8, 2.6, M.muc)}${cham(31, -13, 3, M.muc)}${cham(8, -23, 2.2, M.muc)}</g>` : '' } }],
  })

  /* ================= 随: nằm trên lá, nước lượn đâu lượn theo đó (nhìn từ trên xuống) ================= */
  const songY = (X) => 512 + 138 * S((X / 1420) * 2 * PI - 0.5), songG = (X) => Math.atan(((138 * 2 * PI) / 1420) * C((X / 1420) * 2 * PI - 0.5)) * deg, RS = 262, XS = 500
  Object.assign(CANH, {
    随: {
      lon: 3.9, dat: 700, D: 9, vai: { muc: { ai: 'muctinh', x: XS, them: ['mieng -36:1 0.9 cuoi 8.7 0'] } },
      dien: ['0.9 muc nhin trai', '1.5 muc nhin phai', '2 muc mat vui 2.2', '4.2 muc mat ngu 1.5', '5.7 muc nhin ta', '6.2 muc mat vui 2.2'],
      Q: (t) => 262 * (Math.max(0, t - 0.35) - 0.2 * muot((t - 0.35) / 0.8)),
      /** Chiếc lá quay theo dòng, trễ một nhịp. Con mực trễ thêm nhịp nữa. */
      la(t) { return { Y: songY(XS + this.Q(t)), g: songG(XS + this.Q(t - 0.3)) * len(t, 0.2, 0.7) * 1.05 } },
      sua(the, ta, vai) {
        const p = the.muc, L = this.la(ta), g = songG(XS + this.Q(ta - 0.62)) * len(ta, 0.2, 0.7) * 1.3, gn = songG(XS + this.Q(ta)); this.L = L; p.gy *= 0.4; p.bong = 0.5
        const a = (L.g * PI) / 180, le = (g - L.g) * -1.5, lech = boi(vai.muc.m, p, XS - 26 * C(a) - le * S(a), L.Y - 26 * S(a) + le * C(a), 78 + g, { uon: 3.2, pha: ta * 2.2 })
        // Hai tay gối đầu, tua chân đung đưa theo dòng.
        p.tay.T = { c: [-47, -88 + 2 * S(ta * 2)], k: 1.1, dai: 72, nghi: false }; p.tay.P = { c: [48 + 3 * S(ta * 2), -20 - gn * 0.35], k: 0.8, dai: 48, nghi: false }
        p.chan = (i, [b, c]) => [b * 0.95 + lech(10) - (gn - g) * 0.35 + 1.6 * S(ta * 2.4 + i), c + 4]
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), bo = x.el(g, 'path', { fill: '#d9c48f' }), nuoc = x.el(g, 'path', { fill: NUOC }), van = x.el(g, 'g'), cay = x.el(g, 'g'), la = x.el(g, 'g'), lx = NHAN_VAT.laxanh, hoa = x.el(g, 'g'); bo.before(x.el(g, 'path', { d: 'M-10-10H1034V1034H-10Z', fill: CO }))
        la.innerHTML = `<g transform="rotate(90) scale(5.1) translate(0 70)">${mien(lx.than.D, '#477ba3', 'transform="translate(4 3)"')}${mien(lx.than.D, '#6d9c4e')}${lx.mon('mau').map((q) => q.ve).join('')}</g>`
        hoa.innerHTML = [0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a})">${E(0, -19, 11, 16, M.trang)}</g>`).join('') + cham(0, 0, 10, M.nghe)
        const bang = (Q, r) => { let a = '', b = ''; for (let X = -40; X <= 1064; X += 46) { const y = songY(X + Q), w = 1 / C((songG(X + Q) * PI) / 180); a += `${a ? 'L' : 'M'}${X} ${f(y - r * w)}`; b = `L${X} ${f(y + r * w)}` + b } return a + b + 'Z' }
        // Cây, đá trên hai bờ: mốc đứng yên, trôi lùi dần khi lá đi tới.
        const MOC = [[120, -1, 0], [560, 1, 1], [820, -1, 2], [1240, 1, 0], [1500, -1, 1], [1860, 1, 2], [2180, -1, 0], [2560, 1, 1], [2900, -1, 2], [3200, 1, 0]]
        return (ta, the, { hien }) => {
          const h = kep(hien), Q = this.Q(ta), L = this.L; hienG(g, h); bo.setAttribute('d', bang(Q, RS + 24)); nuoc.setAttribute('d', bang(Q, RS)); la.setAttribute('transform', `translate(${XS} ${f(L.Y)}) rotate(${f(L.g)}) scale(${tram(0.4 + 0.6 * kep(hien, 0, 1.05))})`)
          let d = ''; for (const [i, o] of [-212, -148, 158, 216, -182].entries()) { const n = i > 3 ? 1 : 2; for (let j = 0; j < n + 1; j++) { const X0 = vong(ta * 330 - Q * 0 + i * 277 + j * 560, 1500) - 200, l = 90 + 24 * i; let s = ''; for (let k = 0; k <= 5; k++) { const X = X0 + (l * k) / 5; s += `${k ? 'L' : 'M'}${f(X)} ${f(songY(X + Q) + o / C((songG(X + Q) * PI) / 180))}` } d += s } } van.innerHTML = vach(d, LOANG, 8)
          cay.innerHTML = MOC.map(([W, z, k]) => { const X = W - Q, Y = songY(W) + z * (RS + 92); return X < -110 || X > 1134 ? '' : k === 2 ? mien(outline([[X - 44, Y + 4], [X - 22, Y - 30], [X + 20, Y - 26], [X + 44, Y + 6], [X + 14, Y + 30], [X - 26, Y + 28]]), DA) + vach(`M${f(X - 18)} ${f(Y - 8)}L${f(X + 10)} ${f(Y - 12)}`, '#b4bab4', 6) : [[0, 0, 56], [-40, 24, 34], [40, 20, 38], [12, -42, 34]].map(([a, b, r]) => cham(f(X + a), f(Y + b), r, k ? '#6f9257' : CO_DAM)).join('') + cham(f(X - 14), f(Y - 14), 15, k ? '#8aab70' : '#76955f') }).join('')
          const X = 884 + 16 * S(ta * 1.3); hoa.setAttribute('transform', `translate(${f(X)} ${f(songY(X + Q) + 40 * S(ta * 0.9))}) rotate(${f(ta * 40)}) scale(1.5)`)
        }
      },
    },
  })

  /* ================= 望: đứng đồi cao, che trán nhìn cánh buồm tít chân trời ================= */
  const CTR = 486
  Object.assign(CANH, {
    望: {
      lon: 5, dat: 820, D: 8.8, vai: { muc: { ai: 'muctinh', x: 290, them: ['mieng -34:1 5.2 cuoi 8.5 0'] } },
      dien: ['0.5 muc nhin phai', '1.15 muc mat tron 3.7', '5.3 muc mat vui 0.9', '6.2 muc mat tron 2.2'],
      sua(the, ta) {
        const p = the.muc, u = nay((ta - 0.75) / 0.45) * (1 - len(ta, 8.35, 0.35)), kieng = khoang(ta, 3, 5, 0.35); p.gx = 0.5 * len(ta, 0.5, 0.3) * (1 - len(ta, 8.4, 0.3)); p.gy = -0.15; p.nhinRot *= 0.5; p.rot += 5 * u + 4 * kieng; p.q += 0.1 * xung(ta, 0.5, 0.85) - 0.05 * kieng; p.dat = 0.6
        p.tay.P = phaTay(p.tay.P, { c: [2, -72], k: 1.5, dai: 100, tr: 1 }, kep(u)); p.tay.T = phaTay(p.tay.T, { c: [-46, -30], k: 1.3, dai: 50 }, kep(u))
      },
      dung(x) {
        const m = x.vai.muc.m, g = x.el(x.sau, 'g'), troi = x.el(g, 'g'), may = x.el(g, 'g'), bien = matNuoc(g, { y: CTR, a: 2, buoc: 200, mau: NHAT, toc: -14 }), bien2 = matNuoc(g, { y: CTR + 130, a: 7, buoc: 300, mau: NUOC, toc: -30 }), buom = x.el(g, 'g'), doi1 = x.el(g, 'g'), t = x.el(x.truoc, 'g'); m.bong.style.fill = '#88a273'
        troi.innerHTML = hop(-10, -10, 1034, 620, 0, TROI)
        buom.innerHTML = mien('M-24-5H24L15 7H-15Z', GO_DAM) + mien('M-2-10V-54L-24-10Z', M.trang) + mien('M3-10V-60L30-10Z', M.son)
        doi1.innerHTML = mien(outline([[-60, 1100, 0], [-60, 850, 0.5], [90, 812], [290, 804], [430, 826], [560, 900], [690, 990], [800, 1100, 0]]), CO) + mien(outline([[430, 826, 0.4], [560, 900], [690, 990], [800, 1100, 0], [600, 1100, 0], [530, 960]]), '#8ea878') + [[70, 900], [190, 960], [410, 900], [480, 990], [320, 1000]].map(([X, Y]) => vach(`M${X} ${Y}l-9-24M${X + 8} ${Y}v-30M${X + 16} ${Y}l9-24`, CO_DAM, 6)).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien), X = 918 - 5 * ta, Y = CTR + 6 + 2 * S(ta * 2), [x0, y0] = m.raSan(the.muc, [24, -53.5]), x1 = X - 46, y1 = Y - 28; hienG(g, h); bien(ta); bien2(ta); may.innerHTML = dam(640 + 6 * ta, 196, 0.8, M.trang) + dam(890 + 4 * ta, 300, 0.42, M.trang)
          buom.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(3 * S(ta * 1.7))})`)
          // Ánh nhìn: nét đứt dài đi từ mắt ra tới chân trời.
          t.innerHTML = duongDut(`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`, len(ta, 1.3, 1.9) * (1 - len(ta, 8.2, 0.35)), { mau: M.trang, w: 10, net: 26, ho: 24, chay: ta * 0.9 }) + toe(X, Y - 26, (ta - 3.15) / 0.5, { n: 9, r: 46, d: 34, w: 9 })
        }
      },
    },
  })

  /* ================= 泼: hắt cả chậu nước ================= */
  const HAT = 1.72, TRUNG = 2.12
  Object.assign(CANH, {
    泼: {
      lon: 5.2, dat: 900, D: 8.6,
      vai: { ban: { ai: 'muctinh', x: 800, lon: 0.86, them: ['aomau nghe'] }, muc: { ai: 'muctinh', x: 262, them: ['mieng -34:1 0.9 cuoi 1.55 ha 2.3 hato 2.9 cuoito 8.3 0'] }, chau: { x: 330, y: 890, lon: 0.37, rieng: 1 }, ca: { ai: 'conca', x: 0, y: 0, lon: 0.24, rieng: 1 } },
      dien: ['0.4 muc nhin phai', '0.6 ban nhin phai', '1.3 ban nhin muc', '1.62 ban mat tron 0.5', '2.12 ban mat chat 0.85', '2.97 ban mat do 1.9', '4.9 ban nhin len', '5.7 ban nhin ta', '5.8 ban mat lo 2.4', '1.3 muc mat gian 0.7', '2.7 muc mat vui 3', '6.2 muc mat vui 2', '1 chau nhin phai', '1.65 chau mat chat 0.6', '2.6 chau mat xoay 1.3', '4 chau nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, c = the.chau, b = the.ban, C1 = vai.chau.m, da = khoang(ta, 0.95, HAT - 0.08, 0.35) * (ta < HAT ? 1 : 0), v = nay((ta - HAT + 0.14) / 0.26), ve = len(ta, 2.6, 0.6), cuoi = khoang(ta, 2.8, 5.8, 0.3)
        p.rot += -13 * da + 15 * v * (1 - ve) + 2 * S(ta * 11) * cuoi; p.q += 0.07 * da - 0.05 * v * (1 - ve) + 0.02 * S(ta * 22) * cuoi; p.nhinRot *= 0.4
        const [X, Y, g] = moc(ta, [[0, 330, 890, 0], [0.9, 330, 890, 0], [1.42, 236, 878, -16], [1.56, 236, 878, -16], [1.86, 452, 712, 80], [2.5, 446, 726, 76], [3.2, 400, 888, 9], [9, 400, 888, 9]]); C1.x = X; C1.y = Y; c.xoay = g; c.hien = nay((ta - 0.3) / 0.35) * (1 - len(ta, 8.25, 0.25)); c.dat = 0; c.nhinRot = 0
        const u = len(ta, 0.3, 0.3) * (1 - len(ta, 8.2, 0.3)); for (const [t, q] of [['T', [-66, -58]], ['P', [66, -58]]]) tayToi(vai, the, 'muc', t, C1.raSan({ ...c, hien: 1 }, q), u, { k: t === 'T' ? 0.8 : 0.5, dai: 50, tr: t === 'P' || ta < 1.5 || ta > 2.95 ? 1 : 0 })
        // Bị cả mảng nước táp vào: ngả ra sau, co người, rồi đứng đờ.
        const n = khoang(ta, TRUNG, 2.75, 0.14); b.rot += 9 * n + 1.3 * S(ta * 38) * khoang(ta, 3, 4.3, 0.2); b.dx -= 3 * n; b.q += 0.07 * n + 0.05 * len(ta, 2.7, 0.4); for (const [t, z] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(phaTay(b.tay[t], { c: [z * 54, -70], k: 0.8, dai: 56 }, n), { c: [z * 43, -9], k: 0.6 }, len(ta, 2.75, 0.4))
        // Con cá nhỏ trong chậu bay theo, rơi trúng đầu.
        const w = kep((ta - HAT) / 0.95), [hx, hy] = vai.ban.m.raSan(b, [0, -128]); the.ca.hien = ta > HAT ? 1 : 0; the.ca.mo = kep((8.4 - ta) / 0.3); caBoi(vai.ca, the.ca, ta, tron(570, hx, w), tron(660, hy, w) - 4 * 190 * w * (1 - w) - 34 * Math.abs(S((ta - 5) * 7)) * khoang(ta, 5, 5.9, 0.1), -90 + 360 * w, { lat: 1, nhanh: w < 1 ? 22 : 13, vay: 0.9 })
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), b = x.vai.ban.m, C1 = x.vai.chau.m, uot = el(b.gTruoc, 'g'); C1.mon[1].song = (e, t) => { e.innerHTML = t < HAT ? E(0, -66 + 0.8 * S(t * 6), 66, 9.2, GIOT) + E(-14, -67.5, 24, 2.4, '#b9dcf0') : '' }
        const cung = (v) => [tron(540, 850, v), tron(690, 640, v) - 170 * v * (1 - v)]
        return (ta, the, { hien }) => {
          const h = kep(hien), k = len(ta, TRUNG + 0.1, 0.9) * (1 - len(ta, 8.1, 0.35)); s.innerHTML = (k > 0.01 ? E(794, 906, 196 * k, 30 * k, '#7cb8dc') + E(770, 902, 90 * k, 9 * k, '#b9dcf0') : '')
          let d = ''; const a = kep((ta - HAT) / 0.4), t0 = kep((ta - HAT - 0.24) / 0.34)
          if (a > 0 && t0 < 0.62) { // cả mảng nước liền khối, mép trước xoè thành múi
            const n = 9, T = [], B = [], r = (v) => tron(84, 215, v) * (0.35 + 0.65 * S(Math.min(1, 0.22 + (v - t0) / Math.max(0.15, a - t0)) * PI / 2)); for (let i = 0; i <= n; i++) { const v = tron(t0, a, i / n), [X, Y] = cung(v), w = r(v); T.push([X, Y - w + 12 * (a - t0) * S(i * 1.4 + ta * 20)]); B.unshift([X, Y + w * 0.92 + 12 * (a - t0) * S(i * 1.2 - ta * 20)]) }
            const [X, Y] = cung(a), w = r(a), M1 = [-0.72, -0.42, -0.12, 0.16, 0.46, 0.74].map((q, i) => [X + (i % 2 ? 34 : 104) * a * (1 - q * q * 0.5), Y + q * w, 0.9]); d += mien(outline([...T, ...M1, ...B]), GIOT) + vach([-0.45, 0.05, 0.5].map((q) => { const [x0, y0] = cung(tron(t0, a, 0.2)), [x1, y1] = cung(tron(t0, a, 0.8)); return `M${f(x0)} ${f(y0 + q * 60)}Q${f((x0 + x1) / 2)} ${f((y0 + y1) / 2 + q * 90 - 14)} ${f(x1)} ${f(y1 + q * w)}` }).join(''), '#b9dcf0', 11)
          }
          d += thuyTung(ta, TRUNG, 800, 600, { n: 13, cao: 270, rong: 160, r: 25, lau: 0.85 }) + thuyTung(ta, TRUNG + 0.08, 800, 750, { n: 11, cao: 130, rong: 175, r: 20, lau: 0.7 }) + toe(800, 620, (ta - TRUNG) / 0.36, { n: 11, r: 150, d: 90, w: 16 })
          for (let i = 0; i < 3; i++) { const u = vong(ta * 0.8 + i / 3, 1), z = khoang(ta, 2.6, 4.4, 0.2); const [X, Y] = C1.raSan(the.chau, [72, -60]); d += giotNho(X, Y + 20 + (880 - Y) * u * u, 11 * z * kep((1 - u) / 0.2)) } g.innerHTML = `<g opacity="${tram(h)}">${d}</g>`
          // Ướt sũng: nước lăn thành giọt khắp người, nhỏ từ hai vây.
          const w = len(ta, TRUNG + 0.25, 0.4) * (1 - len(ta, 8, 0.3)); uot.innerHTML = w < 0.02 ? '' : [[-14, -100, 0.1], [9, -84, 0.55], [-25, -58, 0.8], [26, -66, 0.3], [-9, -26, 0.4], [16, -22, 0.9], [-32, -88, 0.65], [32, -90, 0.2]].map(([X, Y, o], i) => { const u = vong(ta / 1.4 + o, 1); return giotNho(X, Y + (i > 5 ? 74 : 20) * u * u, (i > 5 ? 4.4 : 3.9) * w * kep(u / 0.15) * kep((1 - u) / 0.15), '#7cc0e4') }).join('')
        }
      },
    },
  })
}
