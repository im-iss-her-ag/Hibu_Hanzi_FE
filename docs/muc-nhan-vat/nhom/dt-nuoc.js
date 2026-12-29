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
/* ĐỘNG TỪ · Nước, đêm (tiếp): 救 流 漏 涨 冻 闪   (giao-viec-16.md, mẻ 1)
   DO_CANH.tuaNuoc: { cong, tuaVai, deLen, toOng, TUA, giauTay } — tua ống trơn kiểu ở dt-nang.js, chép lại để 根 (7.js) dùng chung. */
{
  const { goc, matNuoc, giotNho } = DO_CANH, { E, hop, len, khoang, xung, nin } = DO_CANH.tien, { toe, doDuong } = DO_CANH.dt
  const RAD = PI / 180, GIOT = '#5b9fd0', NHAT = '#7fb3d0', SAU = '#6ba3c5', LOANG = '#cfe7f2', CAT = '#e6c27a', GO = '#a8703c', GO_DAM = '#7d4f28', TRE = '#8fae5a', TRE_DAM = '#6b8a3e', DA = '#8f9592', DA_DAM = '#6f7674', DAT = '#9a6b45', CO = '#a5bd8f'
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const tram = (v) => Math.round(v * 100) / 100, vg = (v, n) => ((v % n) + n) % n
  const nua = (a, b, u) => [tron(a[0], b[0], u), tron(a[1], b[1], u)]
  const khoa = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return tron(K[i - 1][1], K[i][1], muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K.at(-1)[1] }
  const nhay = (t, ph = 0) => ((t + ph) % 3.1 < 0.13 ? 'nham' : 'mo')
  /** Đôi mắt của đồ vật, tâm (X, Y). kieu: mo, tron, vui, nham. */
  const mk = (X, Y, cach, r, kieu = 'mo', gx = 0, gy = 0) => '<g class="mk">' + [-1, 1].map((s) => {
    const a = X + s * cach, R = kieu === 'tron' ? r * 1.2 : r
    if (kieu === 'vui' || kieu === 'nham') { const d = kieu === 'vui' ? `M${f(a - r)} ${f(Y + r * 0.45)}Q${f(a)} ${f(Y - r * 1.25)} ${f(a + r)} ${f(Y + r * 0.45)}` : `M${f(a - r)} ${f(Y)}Q${f(a)} ${f(Y + r * 0.7)} ${f(a + r)} ${f(Y)}`; return vach(d, M.muc, r * 0.95) + vach(d, M.trang, r * 0.45) }
    return cham(f(a), f(Y), f(R), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.28)}"`) + cham(f(a + gx * R * 0.4), f(Y + gy * R * 0.4), f(R * (kieu === 'tron' ? 0.4 : 0.55)), M.muc) + cham(f(a + gx * R * 0.4 - R * 0.18), f(Y + gy * R * 0.4 - R * 0.2), f(R * 0.17), M.trang)
  }).join('') + '</g>'

  /* ---------------- tua: ống trơn to dần từ chót về vai ---------------- */
  const doDai = (P) => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return L }
  const cong = (A, g0, T, g1, c = 0.45, n = 24) => { const L = Math.hypot(T[0] - A[0], T[1] - A[1]) * c, B = [A[0] + C(g0 * RAD) * L, A[1] + S(g0 * RAD) * L], D = [T[0] - C(g1 * RAD) * L, T[1] - S(g1 * RAD) * L]; return Array.from({ length: n + 1 }, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * A[j] + 3 * v * v * u * B[j] + 3 * v * u * u * D[j] + u * u * u * T[j]) }) }
  const cung = (O, r, a0, quet, r1 = r) => { const n = Math.ceil(Math.abs(quet) / 8); return Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (quet * i) / n) * RAD, R = tron(r, r1, i / n); return [O[0] + R * C(a), O[1] + R * S(a)] }) }
  const TUA = {
    quan: (A, g0, O, { r = 27, tu = 90, chieu = 1, vong = 295, c = 0.5 } = {}) => { const a0 = tu - chieu * 90, T = [O[0] + r * C(a0 * RAD), O[1] + r * S(a0 * RAD)]; return [...cong(A, g0, T, tu, c), ...cung(O, r, a0, chieu * vong, r * 0.9).slice(1)] },
    ap: (A, g0, T, g1, { c = 0.45 } = {}) => cong(A, g0, T, g1, c),
  }
  const ong = (P, { w = [30, 15], k = 1, la = 0 } = {}) => {
    if (k < 0.02) return null
    const L = doDai(P), het = L.at(-1) * Math.min(1, k); let n = P.length - 1; while (n > 1 && L[n - 1] >= het) n--
    const Q = P.slice(0, n).map((q) => [...q]); Q.push(nua(P[n - 1], P[n], kep((het - L[n - 1]) / (L[n] - L[n - 1] || 1))))
    for (let luot = 0; ; luot++) {
      const d0 = doDai(Q), dai = d0.at(-1) || 1, T = [], R = []
      for (let i = 0; i < Q.length; i++) { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / h, ty = (b[1] - a[1]) / h, W = tron(w[0], w[1], d0[i] / dai) + la * Math.exp(-(((dai - d0[i] - 12) / 30) ** 2)); T.push([Q[i][0] - ty * W, Q[i][1] + tx * W, tx, ty, W]); R.push([Q[i][0] + ty * W, Q[i][1] - tx * W]) }
      const gap = []; if (luot < 220) for (let i = 0; i + 1 < Q.length; i++) { const tx = Q[i + 1][0] - Q[i][0], ty = Q[i + 1][1] - Q[i][1], l = Math.hypot(tx, ty) || 1; for (const M2 of [T, R]) if (((M2[i + 1][0] - M2[i][0]) * tx + (M2[i + 1][1] - M2[i][1]) * ty) / l < -0.6) { gap.push(i); break } }
      if (!gap.length) return { Q, T, R }
      for (const i of gap) for (let j = Math.max(1, i - 4); j <= Math.min(Q.length - 2, i + 5); j++) Q[j] = nua(Q[j], nua(Q[j - 1], Q[j + 1], 0.5), 0.6)
    }
  }
  const vien = ({ Q, T, R }, i0 = 0) => { const mu = (i, s) => { const [, , tx, ty, W] = T[i], e = Q[i]; return Array.from({ length: 7 }, (_, j) => { const a = PI / 2 - ((j + 1) / 8) * PI; return [e[0] + s * (tx * C(a) - ty * S(a)) * W, e[1] + s * (ty * C(a) + tx * S(a)) * W] }) }; return 'M' + [...T.slice(i0), ...mu(Q.length - 1, 1), ...R.slice(i0).reverse(), ...mu(i0, -1)].map((p) => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z' }
  const VIEN = `stroke="${GIAY}" stroke-width="14" stroke-linejoin="round"`
  const toOng = (o) => (o ? mien(vien(o), GIAY, VIEN) + mien(vien(o), 'var(--muc)') : '')
  /** Vẽ lại khúc tua từ phần tu (0…1) tới chót ở một lớp khác, để khúc ấy nằm đè lên đồ. */
  const deLen = (o, tu) => { if (!o) return ''; const i = Math.min(o.Q.length - 2, Math.floor(o.Q.length * tu)); return mien(vien(o, i), GIAY, VIEN) + mien(vien(o, Math.max(0, i - 8)), 'var(--muc)') }
  /** Tua liền khối với thân vai ten (dưới lớp thân). Trả về (the, đường tim toạ độ sân, {w, k, la}) => ống. */
  const tuaVai = (x, ten) => {
    const m = x.vai[ten].m, g = x.el(null, 'g'); m.ink.before(g)
    return (the, P, o) => { const u = P && ong(P, o); if (u) { const [a, b, c, q, X, Y] = m.maTran(the[ten]), z = a * q - b * c; g.setAttribute('transform', `matrix(${[q / z, -b / z, -c / z, a / z, (c * Y - q * X) / z, (b * X - a * Y) / z].map((v) => v.toFixed(5)).join(' ')})`) } viet(g, toOng(u)); return u }
  }
  const giauTay = (p, t = 'TP', u = 1) => { for (const k of t) p.tay[k] = phaTay(p.tay[k], { c: [phia(k) * 14, -38], k: 0.1, dai: 1 }, u) }
  const maTran = (m, p) => `matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})`
  DO_CANH.tuaNuoc = { cong, tuaVai, deLen, toOng, ong, TUA, giauTay }

  /* ================= 救: ném phao, kéo bốn nhịp vào bờ ================= */
  const WL = 720, NHIP = [3.2, 3.9, 4.6, 5.3]
  /** Cái phao tròn đỏ trắng tâm (cx, cy). nuaVe: 'sau' (nửa trên), 'truoc' (nửa dưới), 'ca'. */
  const phao = (cx, cy, rx, ry, nuaVe = 'ca') => {
    const cungE = (a0, a1) => 'M' + Array.from({ length: 13 }, (_, i) => { const a = tron(a0, a1, i / 12) * RAD; return `${f(cx + rx * C(a))} ${f(cy + ry * S(a))}` }).join('L'), [a0, a1] = nuaVe === 'sau' ? [180, 360] : nuaVe === 'truoc' ? [0, 180] : [0, 360]
    const net = (d, m, w) => `<path d="${d}" fill="none" stroke="${m}" stroke-width="${w}" stroke-linecap="${nuaVe === 'ca' ? 'round' : 'butt'}" stroke-linejoin="round"/>`, than = nuaVe === 'ca' ? `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 1 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 1 ${f(cx - rx)} ${f(cy)}Z` : cungE(a0, a1) + cungE((a0 + a1) / 2, a1)
    let s = net(than, GIAY, 54) + net(than, M.son, 40); for (const [u, v] of [[30, 60], [120, 150], [210, 240], [300, 330]]) if (u >= a0 && v <= a1) s += `<path d="${cungE(u, v)}" fill="none" stroke="${M.trang}" stroke-width="40"/>`; return s
  }
  const nanX = (t) => 822 - NHIP.reduce((s, t0) => s + 50 * muot((t - t0 - 0.16) / 0.38), 0)
  Object.assign(CANH, {
    救: {
      lon: 4.13, dat: 660, D: 9,
      vai: { nan: { ai: 'muctinh', x: 840, y: 800, lon: 0.78, them: ['aomau nghe', 'mieng -38:1.15 0.4 ha 3.1 hau 4.6 cuoi 6.15 meo 6.85 hau 7.2 cuoito 8.75 0', 'maHong 7.4 8.6'] }, cuu: { ai: 'muctinh', x: 214, them: ['aomau son', 'mieng -38:1.15 0.95 ha 1.9 bi 3.15 rang 6.15 cuoi 7.35 cuoito 8.75 0', 'mohoi 3.4 6', 'maHong 7.5 8.6'] } },
      dien: ['0.4 cuu nhin ta', '0.95 cuu nhin phai', '1.05 cuu giatminh', '0.6 nan mat hoang 2.2', '2.95 nan mat tron 0.4', '3.4 nan mat long 1.4', '3.2 nan nhin trai', '6.9 nan mat chat 0.4', '7.4 nan mat vui 1.6', '7.5 cuu mat vui 1.5', '7.3 cuu nhin phai', '7.4 nan nhin trai', '8.2 cuu nhin ta', '8.2 nan nhin ta'],
      /** Tâm, bán kính phao lúc t. */
      phaoLuc(t) {
        if (t < 2.05) { const u = muot((t - 1.55) / 0.4); return { x: tron(422, 442, u), y: tron(566, 372, u), rx: 62, ry: 62 } }
        const u = kep((t - 2.05) / 0.85), v = 1 - u
        if (u < 1) return { x: v * v * 442 + 2 * u * v * 660 + u * u * 822, y: v * v * 372 + 2 * u * v * 80 + u * u * (WL + 6), rx: tron(62, 128, u), ry: tron(62, 36, muot(u * 1.3)) }
        return { x: nanX(Math.min(t, 6.2)), y: WL + 6 + 5 * S(t * 3), rx: 128, ry: 36 }
      },
      sua(the, ta, vai) {
        const p = the.nan, m = vai.nan.m, c = the.cuu, chim = 1 - muot((ta - 2.85) / 0.3), keo = khoang(ta, 3.15, 6.05, 0.2), u = kep((ta - 6.2) / 0.55)
        m.x = nanX(ta) + 12 * S(ta * 3.3) * chim; m.y = WL + 84 + 24 * S(ta * 6.2) * chim + 6 * S(ta * 3) * (1 - chim); p.dat = 0; p.rot += 10 * S(ta * 4.7) * chim - 7 * keo
        for (const [t, s, ph] of [['T', -1, 0], ['P', 1, 2.2]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * (44 + 8 * S(ta * 10 + ph)), -106 + 24 * S(ta * 10 + ph)], k: 0.75, dai: 62 }, khoang(ta, 0.4, 2.9, 0.2)); p.tay[t] = phaTay(p.tay[t], { c: [s * 36, -29], k: 0.9 }, khoang(ta, 2.9, 6.2, 0.2)); p.tay[t] = phaTay(p.tay[t], { c: [s * 26, -20], k: 1.1 }, khoang(ta, 6.2, 6.85, 0.1)) }
        if (u > 0) { m.x = tron(622, 466, muot(u)); m.y = tron(WL + 84, this.dat, muot(u)) - 140 * S(u * PI); p.q -= 0.07 * S(u * PI) } p.q += 0.14 * xung(ta, 6.72, 6.98); p.dat = u >= 1 ? 1 : 0
        // Lên bờ: rùng mình, rồi nghiêng vào ôm.
        const om = muot((ta - 7.3) / 0.35); p.rot += 4 * S(ta * 30) * khoang(ta, 6.75, 7.0, 0.08) - 3 * om; c.rot += 3 * om
        const nem = xung(ta, 1.6, 2.02), da = xung(ta, 2.02, 2.45); c.rot += -11 * nem + 9 * da; c.q += 0.04 * nem
        for (const t0 of NHIP) { const v = xung(ta, t0 + 0.1, t0 + 0.64); c.rot += -7 * v; c.q += 0.05 * v; c.dx -= 1.5 * v }
        giauTay(c, 'P'); giauTay(p, 'T', muot((ta - 7.3) / 0.2))
      },
      dung(x) {
        const nen = x.el(x.sau, 'g'), xa = matNuoc(x.sau, { y: WL - 22, a: 17, buoc: 300, mau: SAU, toc: 44 }), bo = x.el(x.sau, 'g')
        const sauPhao = x.el(null, 'g'); x.vai.nan.m.g.before(sauPhao)
        const nuoc = x.el(x.truoc, 'g'), gan = matNuoc(nuoc, { y: WL + 4, a: 15, buoc: 340, mau: NHAT, toc: -52 }), sauHon = matNuoc(nuoc, { y: 850, a: 13, buoc: 420, mau: SAU, toc: 30 }), day = x.el(nuoc, 'g'), cot = x.el(x.truoc, 'g'), g = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g')
        nen.innerHTML = hop(-10, -10, 1034, WL, 0, '#cfe3ee')
        day.innerHTML = mien(outline([[-40, 956, 0.3], [260, 938], [600, 962], [880, 942], [1064, 960, 0.3], [1064, 1060, 0], [-40, 1060, 0]]), CAT)
        cot.innerHTML = [44, 268, 482].map((X) => hop(X, 690, X + 34, 958, 6, GO_DAM)).join('')
        bo.innerHTML = hop(-20, 660, 550, 694, 9, GO) + vach('M-10 672H538', '#c98d56', 5) + [108, 240, 372, 490].map((X) => vach(`M${X} 662V692`, GO_DAM, 5)).join('')
        const T1 = tuaVai(x, 'cuu'), T2 = tuaVai(x, 'cuu'), N = tuaVai(x, 'nan'), mc = x.vai.cuu.m, mn = x.vai.nan.m, { thuyTung } = DO_CANH.duoiNuoc
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.cuu, q = the.nan, P = this.phaoLuc(ta); for (const e of [nen, bo]) e.setAttribute('opacity', tram(h)); nuoc.setAttribute('transform', `translate(0 ${f(330 * (1 - h))})`); cot.setAttribute('opacity', tram(h)); xa(ta); gan(ta); sauHon(ta)
          const roi = ta >= 2.9, thaDay = muot((ta - 6.22) / 0.2)
          // Tua phải cầm phao, ném, rồi nắm dây kéo; kéo xong thì buông để ôm.
          const A = mc.raSan(p, [25, -52]), A2 = mc.raSan(p, [23, -30]), om = muot((ta - 7.25) / 0.45)
          let H = [P.x - P.rx, P.y]; if (ta > 2.02) { const v = muot((ta - 2.02) / 0.22), w = muot((ta - 2.75) / 0.4), K = [412 + 24 * C((2 * PI * (ta - 3.2)) / 0.7) * khoang(ta, 3.2, 6, 0.2), 522]; H = nua(nua(H, [486, 414], v), K, w) }
          const neo = [P.x - P.rx - 4, P.y], huong = Math.atan2(neo[1] - H[1], neo[0] - H[0]), H2 = [H[0] + 66 * C(huong), H[1] + 66 * S(huong)], nam = muot((ta - 2.95) / 0.3) * (1 - thaDay)
          const o1 = T1(the, TUA.quan(A, 5, H, { r: 21, c: 0.45 }), { w: [23, 11], k: h * (1 - thaDay) }), o2 = T2(the, nam > 0.02 ? TUA.quan(A2, 45, H2, { r: 19, c: 0.5 }) : null, { w: [21, 10], k: h * nam })
          let s = ''
          if (ta >= 2.05) { const vong = (1 - muot((ta - 2.9) / 0.3)) * 150 + 130 * thaDay + 22 * (1 - khoang(ta, 3.15, 6.2, 0.2)) + 9 * S(ta * 34) * NHIP.reduce((a, t0) => a + xung(ta, t0 + 0.12, t0 + 0.45), 0), duoi = thaDay > 0 ? nua(H, [520, 668], thaDay) : H
            const d = `M${f(duoi[0])} ${f(duoi[1])}Q${f((duoi[0] + neo[0]) / 2)} ${f((duoi[1] + neo[1]) / 2 + vong)} ${f(neo[0])} ${f(neo[1])}`; s += vach(d, GIAY, 16) + vach(d, '#c99a5e', 8) }
          viet(sauPhao, roi ? phao(P.x, P.y, P.rx, P.ry, 'sau') : '')
          if (h > 0.02) s += roi ? phao(P.x, P.y, P.rx, P.ry, 'truoc') : phao(P.x, P.y, P.rx, P.ry)
          s += deLen(o1, 0.82)
          // Dây buộc còi trên cổ cứu hộ.
          let c = vach('M-17-41Q-11-25-1-21M17-41Q11-25 4-21', M.trang, 2) + mien('M-8-23h11a6.500 6.500 0 1 1-6.500 6.500v-1.500h-4.500Z', M.nghe, `stroke="${M.muc}" stroke-width="1.400"`); s += `<g transform="${maTran(mc, p)}">${c}</g>`
          for (const z of [-1, 1]) s += thuyTung(ta, 2.9, P.x + z * 150, WL, { n: 6, cao: 90, rong: 40, r: 17, mau: LOANG }); s += thuyTung(ta, 6.2, 636, WL, { n: 11, cao: 110, rong: 120, r: 17, mau: LOANG }) + toe(P.x, 640, (ta - 2.9) / 0.34, { n: 7, r: 70, d: 46, g0: 190, g1: 350 })
          for (const t0 of [0.6, 1.1, 1.65, 2.3]) for (const z of [-1, 1]) s += thuyTung(ta, t0, mn.x + z * 134, WL, { n: 4, cao: 56, rong: 40, r: 14, mau: LOANG, lau: 0.55 })
          // Ôm nhau: tua của hai con vòng qua nhau ở ngang bụng.
          const kc = om, AN = mn.raSan(q, [-23, -42]), on = N(the, ta > 7.25 ? TUA.ap(AN, 150, mc.raSan(p, [19, -24]), 195, { c: 0.5 }) : null, { w: [20, 10], k: kc, la: 3 })
          const oc = ta > 7.2 ? T2(the, TUA.ap(A2, 40, mn.raSan(q, [-15, -14]), -10, { c: 0.6 }), { w: [22, 11], k: om, la: 3 }) : null
          s += deLen(on, 0.55) + deLen(oc, 0.6)
          // Nhổ một tia nước, rồi nước còn nhỏ giọt.
          const nho = (ta - 6.92) / 0.5; if (nho > 0 && nho < 1.3) { const [X, Y] = mn.raSan(q, [6, -38]); for (let i = 0; i < 9; i++) { const v = nho * 1.25 - i * 0.07; if (v > 0 && v < 1) s += giotNho(X + 8 + 200 * v, Y - 90 * v + 200 * v * v, 13 - i * 0.6, GIOT, 70) } }
          const uot = khoang(ta, 6.55, 9, 0.25); if (uot > 0.02) for (const [lx, ly, o] of [[-30, -92, 0.1], [31, -90, 0.45], [-33, -38, 0.8], [33, -30, 0.3], [-24, -8, 0.62], [22, -6, 0.95]]) { const v = vg(ta / 0.9 + o, 1), [X, Y] = mn.raSan(q, [lx, ly]); s += giotNho(X, Y + 34 * v * v, 9 * uot * kep(v / 0.2) * kep((1 - v) / 0.2), '#8cccf0') }
          viet(g, `<g opacity="${tram(h)}">${s}</g>`)
        }
      },
    },
  })

  /* ================= 流: nước chảy qua ba máng tre ================= */
  NHAN_VAT.khoinuoc = vat('Khối nước có mắt', 130, 110, goc([[0, -110, 9], [34, -88, 14], [62, -46, 16], [52, -12, 14], [0, 2, 40], [-52, -12, 14], [-62, -46, 16], [-34, -88, 14]]), { x: 19, y: -48, to: 1.9 }, () => [{ lop: 'than', thu: 0, goc: [0, -50], ve: vach('M-40-44C-40-62-30-76-16-86', '#b9dcf0', 8) }], { mau: { mau: GIOT }, mauMat: M.muc })
  const DUONG = 'M100 232L712 291Q752 295 752 335L752 438Q752 465 712 469L312 510Q268 515 268 556L268 648Q268 672 308 675L712 717Q752 721 752 762L752 908'
  const CHAM_DAY = [[752, 460], [268, 668], [752, 906]]
  Object.assign(CANH, {
    流: {
      lon: 1, dat: 940, D: 8.5,
      vai: { nuoc: { ai: 'khoinuoc', x: 196, y: 248, lon: 2.1 } },
      dien: ['0.45 nuoc nhin phai', '1.1 nuoc nhin trai', '1.75 nuoc nhin phai', '2.5 nuoc mat vui 0.9', '3.6 nuoc nhin len', '4.6 nuoc nhin trai', '5.6 nuoc nhin len', '6.6 nuoc nhin trai', '7.4 nuoc mat vui 1.1'],
      dau(t) { const d = doDuong(DUONG); return d.tai(khoa(t, [[0.4, 96], [0.9, 0.2 * d.L], [1.4, 0.45 * d.L], [1.9, 0.72 * d.L], [2.4, d.L]])) },
      sua(the, ta, vai) {
        const p = the.nuoc, m = vai.nuoc.m, [X, Y] = this.dau(ta), u = muot((ta - 0.4) / 0.35), ao = muot((ta - 2.4) / 0.45)
        m.x = tron(tron(196, X, u), 892, ao); m.y = tron(tron(248, Y + 18, u), 930, ao) - 110 * S(kep((ta - 2.4) / 0.45) * PI); p.hien = tron(tron(1, 0.52, u), 0.68, ao); p.dat = 0; p.q += 0.07 * S(ta * 9) * khoang(ta, 0.5, 2.4, 0.2) + 0.04 * S(ta * 3.5) * ao + 0.2 * xung(ta, 2.8, 3.1)
      },
      dung(x) {
        const nen = x.el(x.sau, 'g'), mang = x.el(x.sau, 'g'), dong = x.el(x.sau, 'g'), sang = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g')
        const coc = (X, y) => vach(`M${X} ${y}V958`, TRE_DAM, 26) + [y + 70, y + 200, y + 340, y + 480].filter((v) => v < 930).map((v) => vach(`M${X - 15} ${v}h30`, '#56702f', 8)).join('')
        const ong = ([x0, y0], [x1, y1]) => vach(`M${x0} ${y0}L${x1} ${y1}`, GIAY, 70) + vach(`M${x0} ${y0}L${x1} ${y1}`, TRE, 54) + vach(`M${x0} ${y0 + 15}L${x1} ${y1 + 15}`, TRE_DAM, 14) + [0.16, 0.5, 0.84].map((u) => vach(`M${f(tron(x0, x1, u))} ${f(tron(y0, y1, u) - 25)}l-4 50`, TRE_DAM, 9)).join('')
        nen.innerHTML = hop(-20, 948, 1044, 1060, 0, CO) + vach('M-20 950H1044', '#7f9a68', 8) + coc(140, 270) + coc(600, 310) + coc(890, 476) + coc(400, 530) + coc(140, 690) + coc(580, 730) + E(712, 920, 268, 42, SAU) + E(712, 914, 244, 30, GIOT)
        mang.innerHTML = ong([80, 256], [724, 318]) + ong([946, 468], [296, 540]) + ong([88, 678], [724, 744])
        const la = (X, Y, r, mo = 'mo', gy = 0) => `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(r)}) scale(1.3)">${mien('M-66 0C-40-40 24-44 70-8C30 28-36 30-66 0Z', '#4f8a3c', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`)}${vach('M-84 8L-58 1M-52 6Q0 18 52-4', '#33602a', 6)}${mk(8, -12, 17, 11, mo, 0.5, gy)}</g>`
        const thuyen = (X, Y, r, mo = 'mo') => `<g transform="translate(${f(X)} ${f(Y - 6)}) rotate(${f(r)}) scale(1.3)">${mien('M-56-8L56-8L34 24H-34Z', M.trang, `stroke="${M.muc}" stroke-width="3" stroke-linejoin="round"`)}${mien('M-24-8L2-60L26-8Z', '#f4efe2', `stroke="${M.muc}" stroke-width="3" stroke-linejoin="round"`)}${mk(0, 7, 15, 9.500, mo, 0.5)}</g>`
        const d = () => doDuong(DUONG)
        return (ta, the, { hien }) => {
          const h = kep(hien), q = d(), L = q.L; nen.setAttribute('opacity', tram(h)); mang.setAttribute('opacity', tram(h))
          const l = khoa(ta, [[0.4, 96], [0.9, 0.2 * L], [1.4, 0.45 * L], [1.9, 0.72 * L], [2.4, L]]) * (h > 0.3 ? 1 : 0)
          const net = (m, w) => `<path d="${DUONG}" fill="none" stroke="${m}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f(l)} 99999"/>`
          viet(dong, l > 4 ? net('#3f7fae', 52) + net(GIOT, 40) : '')
          let s = ''; for (let a = vg(ta * 230, 92); a < l - 30; a += 92) { const P0 = q.tai(a), P1 = q.tai(a + 15), P2 = q.tai(a + 30); s += vach(`M${f(P0[0])} ${f(P0[1] - 7)}L${f(P1[0])} ${f(P1[1] - 7)}L${f(P2[0])} ${f(P2[1] - 7)}`, '#d8effa', 9) }
          CHAM_DAY.forEach(([X, Y], i) => { if (l < [0.3, 0.66, 1][i] * L - 8) return; for (let k = 0; k < 7; k++) { const v = vg(ta * 2.3 + k / 7, 1), z = k % 2 ? 1 : -1; s += cham(f(X + z * (14 + 58 * v) * (0.6 + 0.4 * (k % 3) / 2)), f(Y - 46 * S(v * PI) + 4), f(13 * (1 - v)), M.trang) } s += E(X, Y + 4, 40 + 5 * S(ta * 13 + i), 11, M.trang) })
          viet(sang, s)
          // Lá trôi hai lượt, lượt sau có thuyền giấy theo cùng.
          let g = ''; const troi = (t0, dich, ve) => { const u = (ta - t0) / 2.4; if (u < 0 || h < 0.02) return; if (u <= 1) { const a = 20 + (L - 20) * u, [X, Y] = q.tai(a), [X2, Y2] = q.tai(Math.min(L, a + 40)), [X0, Y0] = q.tai(Math.max(0, a - 40)); let g1 = (Math.atan2(Y2 - Y0, X2 - X0) / RAD); if (g1 > 90) g1 -= 180; const roi = muot((Math.abs(g1) - 20) / 55); g += ve(X, Y - 16 * (1 - roi), tron(g1, Math.sign(g1) * 34, roi), 'tron') } else { const w = muot((u - 1) / 0.28); g += ve(tron(752, dich, w), 896 - 40 * S(w * PI) + 4 * S(ta * 3 + dich), 6 * S(ta * 2.4 + dich), 'vui') } }
          if (ta < 5.35) troi(2.6, 590, la); else { g += ''; troi(5.3, 640, la); troi(5.85, 470, thuyen) }
          viet(tr, `<g opacity="${tram(h)}">${g}${E(892, 936, 92, 13, '#3f7fae')}${vach('M830 936q62 14 124 0', '#d8effa', 6)}</g>`)
        }
      },
    },
  })

  /* ================= 漏: bịt lỗ này, nước phun lỗ kia ================= */
  /** Bốn lỗ trên xô (toạ độ xô), hướng phun, giây thủng, giây bịt, vai tua của mực, hướng rời vai, hướng vào lỗ, độ cong. */
  const LO = [
    { o: [-36, -45], s: -1, mo: 0.55, bit: 1.45, vai: [-27, -60], g0: 186, g1: 40, c: 0.62 },
    { o: [37, -47], s: 1, mo: 1.7, bit: 2.4, vai: [27, -60], g0: -6, g1: 140, c: 0.62 },
    { o: [-33, -16], s: -1, mo: 2.8, bit: 3.35, vai: [-16, -20], g0: 160, g1: -28, c: 0.72, chan: 1 },
    { o: [33, -20], s: 1, mo: 3.6, bit: 4.05, vai: [16, -20], g0: 20, g1: 208, c: 0.72, chan: 1 },
  ]
  Object.assign(CANH, {
    漏: {
      lon: 4.45, dat: 900, D: 8.8,
      vai: { muc: { ai: 'muctinh', x: 512, y: 764, them: ['mieng -38:1.15 0.3 cuoi 0.8 hau 1.6 cuoi 1.85 hau 2.5 cuoi 2.95 ha 4.15 rang 5.45 cuoi 6.1 hau 6.6 ngang 8.6 0', 'mohoi 2.9 5.4'] }, xo: { ai: 'xonuoc', x: 512, lon: 0.944 } },
      dien: ['0.5 xo mat tron 0.8', '0.6 muc nhin trai', '1.7 muc nhin phai', '1.75 xo mat tron 0.6', '2.8 muc nhin trai', '2.85 xo mat tron 0.6', '2.9 muc mat hoang 0.8', '3.65 muc nhin phai', '3.7 xo mat tron 1.1', '3.75 muc mat hoang 0.6', '4.4 muc mat chat 0.8', '5.4 muc mat vui 0.65', '5.45 muc nhin ta', '5.45 xo mat vui 0.65', '6.1 xo mat tron 0.6', '6.1 muc mat chat 0.65', '6.75 muc mat do 2.1', '6.75 xo mat buon 2.1'],
      sua(the, ta, vai) {
        const p = the.muc; giauTay(p, 'TP', muot((ta - 0.95) / 0.2))
        for (const l of LO) { const v = xung(ta, l.bit - 0.06, l.bit + 0.28); p.q += 0.045 * v; p.rot += 4.5 * l.s * v }
        p.q += 0.015 * S(ta * 30) * khoang(ta, 4.2, 5.35, 0.1); p.q -= 0.05 * khoang(ta, 5.4, 5.75, 0.15); p.q += 0.1 * khoang(ta, 5.75, 6.05, 0.15) + 0.07 * xung(ta, 6.15, 6.6) + 0.05 * len(ta, 6.6, 0.3)
        the.xo.q += 0.05 * S(ta * 24) * (ta > 5.95 && ta < 6.15 ? 1 : 0) + 0.06 * xung(ta, 5.4, 6)
      },
      dung(x) {
        const vung = x.el(x.sau, 'g'), duoi = x.el(null, 'g'); x.vai.xo.m.g.before(duoi)
        const tren = x.el(x.truoc, 'g'), tuaTr = x.el(x.truoc, 'g'), nuoc = x.el(x.truoc, 'g'), T = LO.map(() => tuaVai(x, 'muc')), mm = x.vai.muc.m, mx = x.vai.xo.m, uot = x.el(mm.gTruoc, 'g')
        const tia = ([X, Y], s, k, ta, i) => { if (k <= 0.02) return ''; const roi = i < 2 ? 330 : 205, P = (v) => [X + s * 228 * v, Y - 120 * v + roi * v * v], Tr = [], Du = []; for (let j = 0; j <= 14; j++) { const v = (j / 14) * k, [a, b] = P(v), [c, d] = P(v + 0.03), h = Math.hypot(c - a, d - b) || 1, w = tron(13, 21, v) * (1 + 0.1 * S(v * 22 - ta * 30 + i)); Tr.push([a - ((d - b) / h) * w, b + ((c - a) / h) * w]); Du.unshift([a + ((d - b) / h) * w, b - ((c - a) / h) * w]) }
          const d = 'M' + [...Tr, ...Du].map((q) => `${f(q[0])} ${f(q[1])}`).join('L') + 'Z'; let s2 = mien(d, GIAY, `stroke="${GIAY}" stroke-width="10" stroke-linejoin="round"`) + mien(d, GIOT) + vach('M' + [0.08, 0.22, 0.36, 0.5].map((v) => P(v * k).map((n) => f(n)).join(' ')).join('L'), LOANG, 7)
          for (let j = 0; j < 4; j++) { const v = vg(ta * 2.4 + j / 4, 1), [a, b] = P(k * (0.9 + 0.3 * v)); if (k > 0.8) s2 += giotNho(a + (j - 1.5) * 14, b + 10, 13 * (1 - v), GIOT) } return s2 }
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc, q = the.xo; let dg = '', tr = '', tt = '', nc = ''
          const rong = khoa(ta, [[0.55, 0], [1.6, 90], [4.2, 200], [6.1, 230], [7.2, 390]])
          viet(vung, rong > 4 ? E(512, 908, rong, 18 + rong * 0.075, '#7cb8dc') + E(512 - rong * 0.4, 904, rong * 0.3, 4 + rong * 0.018, '#c4e4f5') : '')
          LO.forEach((l, i) => {
            const H = mx.raSan(q, l.o), A = mm.raSan(p, l.vai), k = muot((ta - (l.bit - 0.36)) / 0.36), o = T[i](the, k > 0.02 ? TUA.ap(A, l.g0, [H[0] - l.s * 2, H[1]], l.g1, { c: l.c }) : null, { w: l.chan ? [23, 11] : [22, 11], k: k * h, la: 11 })
            const thung = muot((ta - l.mo) / 0.14), con = 1 - muot((ta - l.bit + 0.06) / 0.1)
            if (thung > 0.01 && h > 0.02) tr += cham(f(H[0]), f(H[1]), f(19 * thung), '#1d4a6c', `stroke="${GIAY}" stroke-width="5"`) + vach(`M${f(H[0] - 26)} ${f(H[1] - 16)}l12 8M${f(H[0] + 27)} ${f(H[1] + 14)}l-12-8M${f(H[0] + 8)} ${f(H[1] - 29)}l-4 13`, '#2f6d9c', 6)
            nc += tia(H, l.s, thung * con, ta, i); if (k > 0.82) tt += deLen(o, l.chan ? 0.55 : 0.62); if (ta >= l.bit) nc += toe(H[0], H[1], (ta - l.bit) / 0.3, { n: 7, r: 30, d: 34, w: 11, mau: LOANG })
          })
          viet(duoi, ''); const mieng = mx.raSan(q, [0, -62]); if (h > 0.02) tr += E(mieng[0], mieng[1] + 2, 190 * h, 15, '#a6dbf5', `stroke="#2f6d9c" stroke-width="9"`)
          // Nước phụt thẳng lên từ miệng xô, tạt vào cằm rồi toé hai bên, rơi xuống đầu.
          const ph = muot((ta - 6.12) / 0.16) * tron(1, 0.34, muot((ta - 7.1) / 0.7))
          if (ph > 0.02) {
            const va = xung(ta, 6.1, 6.62), cao = 56 * ph + 78 * va, T1 = [], P1 = []; for (let j = 0; j <= 6; j++) { const v = j / 6, w = tron(58, tron(30, 17, va), Math.sqrt(v)) * (1 + 0.1 * S(v * 9 - ta * 24)); T1.push([512 - w, 648 - cao * v]); P1.unshift([512 + w, 648 - cao * v]) }
            nc += mien(outline([...T1, [488, 640 - cao], [512, 652 - cao - 22 * ph, 0.6], [536, 640 - cao], ...P1]), GIOT) + vach(`M506 640V${f(648 - cao)}`, LOANG, 8) + E(512, 646, 96 * ph, 22 * ph, GIOT) + toe(512, 640 - cao, (ta - 6.24) / 0.34, { n: 7, r: 26, d: 62, w: 13, g0: 215, g1: 325, mau: LOANG })
            for (let j = 0; j < 14; j++) { const v = vg(ta * 1.5 + j * 0.137, 1), z = j % 2 ? 1 : -1, xa = 90 + ((j * 53) % 110), cao2 = 90 + ((j * 37) % 100), a = 512 + z * (132 + xa * v), b = 638 - 4 * cao2 * v * (1 - v) * 0.8 + 150 * v * v; nc += giotNho(a, b, (20 - (j % 3) * 3) * ph * kep((1 - v) / 0.2) * kep(v / 0.06), GIOT, z * (40 - 140 * v)) }
          }
          // Mực ướt: giọt lăn hai bên đầu.
          const w = len(ta, 6.3, 0.4) * h; viet(uot, w < 0.02 ? '' : [[-24, -99, 0.1], [23, -103, 0.55], [-27, -72, 0.8], [27, -70, 0.3], [-9, -108, 0.4], [10, -96, 0.92], [-26, -52, 0.22], [26, -48, 0.68]].map(([X, Y, o]) => { const v = vg(ta / 1.2 + o, 1); return giotNho(X, Y + 22 * v * v, 5.6 * w * kep(v / 0.15) * kep((1 - v) / 0.15), '#8cccf0') }).join(''))
          // Thở phào.
          for (const [t0, X, Y] of [[5.45, 566, 618], [5.6, 640, 790]]) { const u = (ta - t0) / 0.55; if (u > 0 && u < 1) { const r = 12 + 16 * u; tr += `<g opacity="${tram(1 - u)}">${[[0, 0, 1], [r, -5, 0.8], [r * 1.7, 3, 0.6]].map(([a, b, c]) => cham(f(X + 30 * u + a), f(Y + b + 20 * u), f(r * c), GIAY, `stroke="${M.muc}" stroke-width="4"`)).join('')}</g>` } }
          viet(tren, `<g opacity="${tram(h)}">${tr}</g>`); viet(tuaTr, tt); viet(nuoc, `<g opacity="${tram(h)}">${nc}</g>`)
        }
      },
    },
  })

  /* ================= 涨: nước dâng, mực lên từng bậc ================= */
  const MUC_NUOC = [[0.8, 992], [1.8, 938], [3.4, 846], [5, 722], [6, 612], [6.35, 596], [7.45, 500]]
  const nuocY = (t) => khoa(t, MUC_NUOC)
  const BAC = [[1.8, [356, 940], [486, 850], 84], [3.4, [486, 850], [642, 725], 76], [5, [642, 725], [800, 600], 52]]
  Object.assign(CANH, {
    涨: {
      lon: 4.6, dat: 940, D: 8.6,
      vai: { muc: { ai: 'muctinh', x: 356, them: ['mieng -38:1.15 0.4 cuoi 1.7 hau 2.5 cuoi 3.3 ha 4.3 meo 4.85 hato 5.7 meo 6.4 cuoi 7.6 cuoito 8.4 0', 'mohoi 3.5 6.4', 'maHong 7.2 8.3'] } },
      dien: ['0.5 muc nhin trai', '1.2 muc nhin xuong', '1.75 muc mat tron 0.6', '2.4 muc nhin trai', '3 muc nhin xuong', '3.35 muc mat tron 0.9', '4.4 muc nhin trai', '4.9 muc nhin xuong', '4.95 muc mat hoang 1.1', '6.3 muc mat buon 0.5', '7.1 muc nhin ta', '7.25 muc mat vui 1.3'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m; let X = 356, Y = 940
        for (const [t0, a, b, cao] of BAC) { const u = kep((ta - t0) / 0.48); if (u > 0) { X = tron(a[0], b[0], u); Y = tron(a[1], b[1], u) - cao * S(u * PI); if (u < 1) { p.q -= 0.09 * S(u * PI); p.dat = 0 } } p.q += 0.11 * xung(ta, t0 - 0.1, t0 + 0.05) + 0.12 * xung(ta, t0 + 0.46, t0 + 0.68) }
        const noi = muot((ta - 6.5) / 0.4), ph = muot((ta - 6.55) / 0.5)
        m.x = X; m.y = tron(Y, Math.min(600, nuocY(ta) + 50 + 8 * S(ta * 3.4) * muot((ta - 7.3) / 0.4)), noi); p.dat *= 1 - noi; p.rot += 3 * S(ta * 2.6) * noi
        const co = muot((ta - 5.95) / 0.3); if (co > 0) p.chan = (i, [a, b]) => [a * (1 + 0.25 * co), b - 17 * co]
        for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * 45, -92], k: 0.9, dai: 56 }, khoang(ta, 4.95, 6.2, 0.2)); p.tay[t] = phaTay(p.tay[t], { c: [s * 35, -20], k: 1.1, dai: 46 }, muot((ta - 6.3) / 0.3)) }
      },
      dung(x) {
        const troi = x.el(x.sau, 'g'), sauVit = x.el(null, 'g'); x.vai.muc.m.g.before(sauVit)
        const nc = x.el(x.truoc, 'g'), cot = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g'), mm = x.vai.muc.m, { muiTen } = DO_CANH, { so } = DO_CANH.dt
        const da = (X, y) => hop(X, y, 1060, 946, 8, DA) + hop(X, y, 1060, y + 26, 8, '#adb3b0') + vach(`M${X + 36} ${y + 62}h60M${X + 120} ${y + 90}h50`, DA_DAM, 7)
        troi.innerHTML = da(404, 850) + da(562, 725) + da(722, 600) + hop(-20, 936, 1044, 1060, 0, DAT) + vach('M-20 940H1044', '#7a5233', 8)
        const vit = (cx, cy, k) => { const hx = cx - 170, hy = cy - 44, vang = '#f6c445'; return `<g transform="translate(${f(hx)} ${f(hy)}) scale(${tram(k)})">${cham(0, 0, 54, vang, `stroke="${GIAY}" stroke-width="7"`)}${mien('M-44 8Q-88 6-82 24Q-60 36-36 26Z', M.cam, `stroke="${GIAY}" stroke-width="5" stroke-linejoin="round"`)}${mk(-6, -12, 19, 13, ta_ > 7.2 ? 'vui' : 'mo')}</g>` }
        let ta_ = 0
        const vong = (cx, cy, k, nua) => { const rx = 164 * k, ry = 44 * k, a = nua === 'sau' ? 0 : 1, d = `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 0 ${nua === 'sau' ? 1 : 0} ${f(cx + rx)} ${f(cy)}`; return vach(d, GIAY, 60 * k) + vach(d, '#f6c445', 46 * k) }
        return (ta, the, { hien }) => {
          ta_ = ta; const h = kep(hien), y = nuocY(ta), p = the.muc; troi.setAttribute('opacity', tram(h))
          const song = (yy, a, ph) => { let d = `M-20 1050L-20 ${f(yy + a * S(ph))}`; for (let X = 20; X <= 1060; X += 40) d += `L${X} ${f(yy + a * S(X / 52 + ph))}`; return d + 'L1060 1050Z' }
          viet(nc, h < 0.02 ? '' : `<g opacity="${tram(h)}">${`<path d="${song(y, 9, ta * 3.2)}" fill="${GIOT}" opacity="0.72"/>`}${`<path d="${song(y + 74, 11, -ta * 2.2)}" fill="#3f7fae" opacity="0.34"/>`}${vach(song(y, 9, ta * 3.2).replace('M-20 1050L', 'M').replace('L1060 1050Z', ''), '#d8effa', 9)}</g>`)
          let c = hop(100, 420, 150, 952, 9, M.trang, `stroke="${M.muc}" stroke-width="5"`); for (let v = 450; v < 930; v += 25) c += vach(`M102 ${v}h${v % 50 ? 18 : 12}`, '#8a8478', 4)
          ;[850, 725, 600, 500].forEach((yy, i) => { const on = y <= yy + 4; c += hop(100, yy - 7, 150, yy + 7, 3, on ? M.son : M.muc) + cham(188, yy, 31, on ? M.son : M.trang, `stroke="${on ? GIAY : M.muc}" stroke-width="5"`) + so(188, yy, i + 1, 46, on ? M.trang : M.muc) })
          c += muiTen(58, 700, -90, 300, muot((ta - 1) / 0.35))
          viet(cot, h < 0.02 ? '' : `<g opacity="${tram(h)}">${c}</g>`)
          // Phao vịt: nửa sau nằm dưới mực, nửa trước và đầu vịt nằm trên.
          const k = nay((ta - 6.2) / 0.35) * (ta > 6.2 ? 1 : 0) * h, cx = mm.x, cy = Math.min(mm.y - 54, y - 6)
          viet(sauVit, k > 0.02 ? vong(cx, cy, k, 'sau') : ''); let s = ''
          if (k > 0.02) s += vong(cx, cy, k, 'truoc') + vit(cx, cy, k)
          for (const [t0, a, b, cao] of BAC) { s += toe(a[0], a[1] - 6, (ta - t0) / 0.34, { n: 7, r: 70, d: 50, mau: LOANG, g0: 190, g1: 350 }) }
          const phao = (ta - 7.4) / 0.6; if (phao > 0 && phao < 1) { const [X, Y] = mm.raSan(p, [34, -34]), r = 13 + 16 * phao; s += `<g opacity="${tram(1 - phao)}">${[[0, 0, 1], [r, -5, 0.8]].map(([a, b, q]) => cham(f(X + 30 * phao + a), f(Y + b), f(r * q), GIAY, `stroke="${M.muc}" stroke-width="4"`)).join('')}</g>` }
          viet(tr, s)
        }
      },
    },
  })

  /* ================= 冻: băng bò từ hai bờ, cá cụng đầu ================= */
  const BANG = [1.8, 2.5, 3.2, 3.9, 4.55], MEP = [96, 178, 264, 350, 432, 530]
  const mep = (t) => BANG.reduce((s, t0, i) => tron(s, MEP[i + 1], muot((t - t0) / 0.17)), MEP[0])
  const YB = 470, DAY_BANG = 526
  /** Đường cá bơi: [giây, X, Y, hướng]. */
  const CA = [[0.3, 700, 730, -90], [1.05, 500, 700, -82], [1.3, 420, 640, -30], [1.5, 350, 650, -100], [1.85, 300, 730, -100], [2.1, 330, 752, 90], [2.9, 640, 762, 90], [3.15, 690, 760, -90], [3.9, 500, 744, -90], [4.2, 512, 780, -20], [4.56, 512, 668, -12], [4.72, 512, 702, -26], [5.2, 512, 679, -42], [8.8, 512, 679, -42]]
  const caLuc = (t) => { let i = 0; while (i < CA.length - 2 && t >= CA[i + 1][0]) i++; const a = CA[i], b = CA[i + 1], w = kep((t - a[0]) / (b[0] - a[0])), u = t > 4.2 && t < 4.56 ? w * w : muot(w); return [tron(a[1], b[1], u), tron(a[2], b[2], u), tron(a[3], b[3], muot(w * 1.4))] }
  Object.assign(CANH, {
    冻: {
      lon: 1, dat: 800, D: 8.8,
      vai: { ca: { ai: 'conca', x: 700, y: 870, lon: 3.15 }, muc: { ai: 'muctinh', x: 1180, y: 452, lon: 2.85, rieng: 1 } },
      dien: ['1 ca mat vui 0.6', '4 ca mat tron 0.55', '4.56 ca mat chat 0.45', '5.05 ca mat tron 3.6', '6.4 muc mat vui 2.3', '6.9 muc nhin xuong'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, u = muot((ta - 5.5) / 2.9)
        p.hien = ta > 5.45 ? 1 : 0; m.x = tron(1170, 232, u); m.y = 452; p.dat = 0; p.rot += -9 + 4 * S(ta * 5.2) * (1 - muot((ta - 7.8) / 0.6)); p.q += 0.03 * S(ta * 10.4) * (1 - u)
        const nhip = S(ta * 5.2); p.chan = (i, [a, b]) => [a + (i - 2) * 2 + 9 * (i % 2 ? nhip : -nhip) * (1 - muot((ta - 7.9) / 0.5)), b - Math.max(0, (i % 2 ? nhip : -nhip)) * 7]
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 52, -48 + s * 10 * S(ta * 5.2)], k: 0.55, dai: 48 }, 1)
      },
      dung(x) {
        const nen = x.el(x.sau, 'g'), n1 = matNuoc(x.sau, { y: YB, a: 11, buoc: 260, mau: NHAT, toc: -58 }), n2 = matNuoc(x.sau, { y: 752, a: 13, buoc: 420, mau: SAU, toc: 24 }), day = x.el(x.sau, 'g')
        const sauMuc = x.el(null, 'g'); x.vai.muc.m.g.before(sauMuc)
        const hoaTuyet = x.el(null, 'g'), tr = x.el(x.truoc, 'g'), ca = x.vai.ca, mm = x.vai.muc.m, { caBoi, bot, thuyTung } = DO_CANH.duoiNuoc
        sauMuc.before(hoaTuyet)
        day.innerHTML = mien(outline([[-40, 944, 0.3], [240, 922], [560, 950], [830, 928], [1064, 946, 0.3], [1064, 1060, 0], [-40, 1060, 0]]), CAT) + vach('M150 940q10-60-8-110M178 942q-4-40 12-70M868 934q-12-50 6-100', '#4f8a5b', 20)
        const bo = (s) => { const X = (v) => (s < 0 ? v : 1024 - v); return mien(outline([[X(-40), 396, 0.3], [X(66), 404], [X(118), 456], [X(98), 570], [X(112), 700], [X(150), 860], [X(200), 1060, 0], [X(-40), 1060, 0]]), '#8a6a4c') + mien(outline([[X(-40), 362, 0.3], [X(50), 368], [X(136), 446], [X(118), 484], [X(84), 456], [X(52), 478], [X(30), 440], [X(-40), 446, 0.3]]), M.trang) }
        const tang = (x0, x1, dau) => { // tảng băng từ x0 tới x1, dau: phía mép lởm chởm (1 phải, -1 trái)
          const rang = dau > 0 ? [[x1 + 14, 440], [x1 - 12, 468], [x1 + 22, 496], [x1 - 4, DAY_BANG]] : [[x0 - 14, 440], [x0 + 12, 468], [x0 - 22, 496], [x0 + 4, DAY_BANG]]
          const P = dau > 0 ? [[x0, 432], ...rang, [x0, DAY_BANG]] : [[x1, 432], ...rang, [x1, DAY_BANG]], d = 'M' + P.map((q) => q.map(f).join(' ')).join('L') + 'Z'
          let s = mien(d, '#cbe9fa', `stroke="${M.trang}" stroke-width="9" stroke-linejoin="round"`) + vach(`M${f(x0)} ${DAY_BANG}H${f(x1)}`, '#7fb6da', 12) + vach(`M${f(x0)} 444H${f(x1 - 8)}`, M.trang, 20)
          for (let X = x0 + 50; X < x1 - 36; X += 92) s += vach(`M${f(X)} 508l40-44M${f(X + 24)} 512l18-20`, M.trang, 9); return s }
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.ca; viet(nen, hop(-10, -10, 1034, YB + 20, 0, '#d3e2ea', `opacity="${tram(h)}"`)); n1(Math.min(ta, 4.6)); n2(ta)
          const [X, Y, g] = caLuc(ta), bop = xung(ta, 4.56, 4.82); p.q += 0.02; caBoi(ca, p, ta, X, Y + 4 * S(ta * 2.2) * muot((ta - 5.3) / 0.4), g + 12 * khoang(ta, 6.2, 8.2, 0.8), { lat: ta < 4.2 ? -kep(g / 40, -1, 1) : 1, vay: ta > 4.6 ? 0.12 : 1, nhanh: ta > 4.2 && ta < 4.6 ? 24 : 9, co: 1 - 0.07 * bop })
          const L = mep(ta), R = 1024 - mep(ta); let s = ''
          if (h > 0.02) { if (L >= R) s += tang(-20, 1044, 0 + 1); else s += tang(-20, L, 1) + tang(R, 1044, -1); s += bo(-1) + bo(1) }
          BANG.forEach((t0, i) => { const u = (ta - t0) / 0.5; if (u <= 0) return; const a = MEP[i + 1] - 40
            for (const [X0, z] of [[a, 1], [1024 - a, -1]]) { s += vach(`M${f(X0 - 30 * z)} 450l${18 * z} 17l${-14 * z} 13l${20 * z} 19`, '#7fb6da', 5); if (u < 1 && !(i === 4 && z < 0)) s += toe(i === 4 ? 512 : X0 + 46 * z, 446, u / 0.75, { n: 6, r: 24, d: 44, w: 11, g0: 190, g1: 350 }) } })
          s += thuyTung(ta, 1.3, 390, YB - 8, { n: 9, cao: 90, rong: 110, r: 15, mau: LOANG }) + toe(470, DAY_BANG + 4, (ta - 4.56) / 0.4, { n: 4, r: 54, d: 60, w: 14, g0: 140, g1: 190, mau: M.trang }) + toe(554, DAY_BANG + 4, (ta - 4.56) / 0.4, { n: 4, r: 54, d: 60, w: 14, g0: -10, g1: 40, mau: M.trang })
          const sao = (ta - 4.58) / 0.9; if (sao > 0 && sao < 1) for (let i = 0; i < 3; i++) { const a = sao * 7 + (i * 2 * PI) / 3, cx = 512 + 170 * C(a), cy = 494 + 20 * S(a); s += mien('M0-16L5-5L16-4L7 4L10 15L0 9L-10 15L-7 4L-16-4L-5-5Z', M.nghe, `transform="translate(${f(cx)} ${f(cy)})"`) }
          for (const t0 of [0.7, 1.9, 2.7, 3.5, 5.6, 7.3]) { const u = (ta - t0) / 1.2; if (u > 0 && u < 1) { const [fx, fy] = caLuc(t0), top = t0 > 4.6 ? 530 : 540, yy = Math.max(top, fy - 90 - 170 * u); const lech = t0 > 4.6 ? 130 : 0; s += bot(fx - 40 + lech + 10 * S(u * 9), yy, 13 * kep((1 - u) / 0.25)) + bot(fx - 70 + lech, yy + 36, 8 * kep((1 - u) / 0.25)) } }
          const tuyet = muot((ta - 5.3) / 0.5) * h; let bong = ''; if (tuyet > 0.02) for (let i = 0; i < 18; i++) { const v = vg(ta * (0.16 + (i % 4) * 0.025) + i * 0.137, 1); bong += cham(f(40 + vg(i * 173, 944) + 14 * S(ta * 1.7 + i)), f(30 + 400 * v), f((7 + (i % 3) * 3) * tuyet * kep(v / 0.1) * kep((1 - v) / 0.08)), M.trang) }
          viet(hoaTuyet, bong)
          // Người trượt băng: khăn đỏ bay phía sau, đôi lưỡi trượt, vệt xước trên mặt băng.
          const q = the.muc; let kh = ''
          if (q.hien > 0.01 && h > 0.02) { const a = 7 * S(ta * 9), mt = maTran(mm, q)
            viet(sauMuc, `<g transform="${mt}">${mien(`M16-31C34-36 44-${28 - a * 0.4} 66-${38 + a}L70-${22 + a}C48-${12 + a * 0.5} 34-18 18-19Z`, M.son, `stroke="${GIAY}" stroke-width="2.500"`)}</g>`)
            kh = `<g transform="${mt}">${mien('M-30-32Q0-22 30-32L31-21Q0-9-31-21Z', M.son, `stroke="${GIAY}" stroke-width="2.200" stroke-linejoin="round"`)}${mien('M12-19L24-21L27 0L17 2Z', M.son, `stroke="${GIAY}" stroke-width="2" stroke-linejoin="round"`)}</g>`
            const Xm = mm.x; kh += [-52, 52].map((d) => vach(`M${f(Xm + d - 30)} 455h58q14 0 14-12`, '#5d6b75', 9)).join('') + vach(`M${f(Xm + 100)} 460h${f(90 * (1 - muot((ta - 8) / 0.5)) + 4)}`, '#9fcbe6', 8)
          } else viet(sauMuc, '')
          viet(tr, `<g opacity="${tram(h)}">${s}${kh}</g>`)
        }
      },
    },
  })

  /* ================= 闪: đom đóm loé lên rồi tắt ================= */
  const CHO = [[150, 250], [330, 170], [560, 130], [760, 210], [900, 330], [120, 430], [280, 330], [720, 350], [870, 520], [200, 560], [800, 660], [110, 700], [920, 740], [290, 760], [730, 790], [450, 220], [640, 270], [130, 130], [890, 130], [310, 480], [730, 500], [240, 190], [820, 420], [180, 820]]
  const BAT = [{ t: 1.5, p: [224, 470], vai: [-25, -62], g0: 186, chieu: -1 }, { t: 2.9, p: [800, 440], vai: [25, -62], g0: -6, chieu: 1 }, { t: 4.3, p: [222, 664], vai: [-26, -46], g0: 168, chieu: -1 }]
  Object.assign(CANH, {
    闪: {
      lon: 4.6, dat: 906, D: 8.8,
      vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -38:1.15 0.4 cuoi 1.05 hau 1.45 0 1.6 hau 2.35 cuoi 2.55 hau 3 0 3.1 meo 3.9 hau 4.4 0 4.5 meo 6.15 hau 6.8 cuoi 7.5 cuoito 8.6 0', 'maHong 7.4 8.6'] } },
      dien: ['1.05 muc nhin trai', '1.62 muc mat tron 0.65', '2.45 muc nhin phai', '3.02 muc mat tron 0.65', '3.85 muc nhin trai', '4.42 muc mat tron 0.55', '5 muc nhin ta', '5.55 muc mat lo 0.65', '6.3 muc nhin len', '6.3 muc mat tron 0.45', '7.55 muc mat vui 1.3', '7.9 muc nhin ta'],
      sua(the, ta) {
        const p = the.muc
        for (const b of BAT) { const v = xung(ta, b.t - 0.3, b.t + 0.25); p.rot += 7 * b.chieu * v; p.q -= 0.05 * v; if (ta > b.t - 0.34 && ta < b.t + 0.72) giauTay(p, b.chieu < 0 ? 'T' : 'P') }
        const ngoi = khoang(ta, 5.45, 6.3, 0.22); p.q += 0.14 * ngoi + 0.03 * S(ta * 9) * ngoi; if (ngoi > 0.01) p.chan = (i, [a, b]) => [a * (1 + 0.6 * ngoi), b - 3 * ngoi * (i % 2)]
        p.q += 0.06 * xung(ta, 6.2, 6.45); for (const t0 of [6.82, 7.55]) p.q -= 0.05 * xung(ta, t0, t0 + 0.35)
      },
      dung(x) {
        const nen = x.el(x.sau, 'g'), dom = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), T = BAT.map(() => tuaVai(x, 'muc')), mm = x.vai.muc.m
        const bui = (X, Y, w, h, m) => mien(outline([[X - w, 1050, 0.2], [X - w * 0.9, Y - h * 0.3], [X - w * 0.6, Y - h * 0.8], [X - w * 0.36, Y - h * 0.4], [X - w * 0.06, Y - h], [X + w * 0.26, Y - h * 0.45], [X + w * 0.62, Y - h * 0.78], [X + w * 0.9, Y - h * 0.26], [X + w, 1050, 0.2]]), m)
        nen.innerHTML = hop(-10, -10, 1034, 1034, 0, '#54708f') + [[90, 70, 6], [420, 66, 5], [700, 80, 6], [970, 220, 5], [50, 300, 4]].map(([a, b, r]) => cham(a, b, r, '#f8edd6')).join('') + bui(120, 930, 170, 170, '#31503f') + bui(900, 926, 180, 200, '#31503f') + bui(330, 958, 150, 100, '#3d6049') + bui(700, 962, 160, 110, '#3d6049') + bui(512, 985, 190, 80, '#31503f') + bui(40, 975, 130, 90, '#3d6049') + bui(990, 975, 130, 100, '#3d6049')
        /** Một con đom đóm: sáng 0…1, tia: bốn tia ngắn lúc mới loé. */
        const con = (X, Y, sang, tia = 0, co = 1) => (sang <= 0.02 ? '' : `<g opacity="${tram(kep(sang))}">${cham(f(X), f(Y), f(46 * co), '#f6d488', 'opacity="0.26"')}${cham(f(X), f(Y), f(29 * co), '#f8df7e', 'opacity="0.55"')}${cham(f(X), f(Y), f(17 * co), '#fff1a6')}${tia > 0 ? vach([0, 90, 180, 270].map((a) => `M${f(X + C(a * RAD) * 40 * co)} ${f(Y + S(a * RAD) * 40 * co)}l${f(C(a * RAD) * 20 * tia)} ${f(S(a * RAD) * 20 * tia)}`).join(''), '#fff1a6', 8) : ''}</g>`)
        const gan = (u) => (u < 0 || u > 0.34 ? 0 : u < 0.04 ? u / 0.04 : u < 0.24 ? 1 : (0.34 - u) / 0.1)
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc; nen.setAttribute('opacity', tram(h)); let s = ''
          const chung = gan((ta - 6.82) * 0.9) + gan((ta - 7.55) * 0.9), lang = khoang(ta, 6.55, 6.82, 0.05) + khoang(ta, 7.15, 7.55, 0.05)
          // Mười hai con thường: mỗi con loé ngắn rồi tắt hẳn, lần sau ở chỗ khác. Lúc cả đàn loé thì cùng sáng.
          for (let i = 0; i < 12; i++) {
            const t = ta + i * 0.1, n = Math.floor(t / 1.2), u = t - n * 1.2
            if (ta > 6.55 && ta < 7.9) { const c = CHO[(i * 2 + (ta > 7.3 ? 1 : 0)) % 24]; s += con(c[0], c[1], chung * (1 - lang), chung > 0.9 ? 1 : 0, 0.9); continue }
            const c = CHO[vg(i * 5 + n * 7, 24)]; s += con(c[0] + 8 * S(ta * 3 + i), c[1] + 8 * C(ta * 2.6 + i), gan(u), kep(1 - u / 0.16))
          }
          for (const [i, b] of BAT.entries()) {
            const A = mm.raSan(p, b.vai), k = khoa(ta, [[b.t - 0.34, 0], [b.t, 1], [b.t + 0.42, 1], [b.t + 0.72, 0]])
            T[i](the, k > 0.02 ? TUA.quan(A, b.g0, b.p, { r: 34, tu: b.chieu < 0 ? 180 : 0, chieu: b.chieu, vong: 300, c: 0.5 }) : null, { w: [25, 11], k: k * h })
            if (ta < b.t) s += con(b.p[0], b.p[1], gan((ta - b.t + 0.6) * 0.45), kep(1 - (ta - b.t + 0.6) / 0.2), 1.15)
          }
          viet(dom, `<g opacity="${tram(h)}">${s}</g>`); let g = ''
          // Con cuối đậu lên chóp đầu.
          const u = kep((ta - 6.12) / 0.2); if (ta > 6.12) { const [hx, hy] = mm.raSan(p, [0, -131]); g += con(tron(hx + 130, hx, muot(u)), tron(hy - 90, hy, muot(u)), 1, ta < 6.6 ? 1 : chung > 0.5 ? 1 : 0.55, 1.05 + 0.12 * S(ta * 5)) }
          viet(tr, `<g opacity="${tram(h)}">${g}</g>`)
        }
      },
    },
  })
}
