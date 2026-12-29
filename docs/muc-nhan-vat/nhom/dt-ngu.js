/* ĐỘNG TỪ · Giường, ghế, nghỉ: 站 立 坐 躺 卧 靠 睡 眠 梦 醒 起 休 息 陪 候   (giao-viec-11.md, V6)
   Hai khung dùng chung: GHẾ DÀI (站 坐 cùng ghế, cùng bốn con, cùng con đổi) và CÁI GIƯỜNG (睡 眠 梦 醒 起 cùng giường, cùng chăn, cùng chỗ).
   Quy ước nhìn là biết: đứng thì chân duỗi dài, người nhấc cao; ngồi thì mông đặt xuống ghế, chân buông trước mép ghế; ngủ thì phòng ngả xanh đêm, thức thì sáng. */
{
  const { goc, sao, bui, songAm } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, datChan } = DO_CANH.tien, { toe, nhayNguoi, so } = DO_CANH.dt
  const NEN = '#d3bf98', GO = '#a8703c', GO_DAM = '#7d4f28', GO_NHAT = '#c98d56', DEM = '#5b7796', SAN_DEM = '#4c6685', CHAN = '#e6b24a', CHAN_DAM = '#cf9630'
  const vong = (v, n = 1) => ((v % n) + n) % n
  const pha = (a, b, u) => (u <= 0 ? a : u >= 1 ? b : `color-mix(in srgb, ${b} ${Math.round(u * 100)}%, ${a})`)
  /** Giữa hai mốc giờ [giờ, x, y, …], đi mềm. */
  const moc = (t, L) => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const a = L[i], b = L[i + 1], u = muot((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => tron(v, b[j + 1], u)) }
  /** Giữa thân nằm ở (X, Y), quay g độ. */
  const datGiua = (m, p, X, Y, g) => { p.nhinRot *= 1 - kep(Math.abs(g) / 20); p.xoay = g; m.x = X; m.y = Y - m.tam * m.s * (1 - p.q); p.dat = 0 }
  /** Nền phòng: đất từ độ cao y, toi 0…1 là ngả xanh đêm. Bóng dưới chân đổi sang màu trong để hợp mọi nền. */
  const bongTrong = (x) => { for (const v of Object.values(x.vai)) v.m.bong.style.fill = 'rgba(58,42,16,.17)' }
  const hoaNen = (x, y) => { bongTrong(x); const cha = x.sau, g = el(cha, 'g'), a = el(g, 'rect', { x: -20, y: -20, width: 1064, height: 1064 }), b = el(g, 'rect', { x: -20, y, width: 1064, height: 1064 - y }); return (h, toi = 0) => { a.setAttribute('fill', DEM); a.style.opacity = f(kep(toi) * kep(h) * 100) / 100; b.setAttribute('fill', pha(NEN, SAN_DEM, kep(toi))); b.style.opacity = kep(h) } }
  /** Chữ z bay lên từ (x, y) kể từ giây a tới giây b. */
  const zzz = (x, y, t, a, b, { mau = M.trang, n = 3, T = 2.9, dx = 70, dy = 250, co = 1 } = {}) => { let s = ''; for (let i = 0; i < n; i++) { const w = t - a - (i * T) / n; if (w < 0 || t > b) continue; const u = (w / T) % 1, k = (0.5 + 0.95 * u) * co; s += `<g transform="translate(${f(x + dx * u + S(u * 7) * 15)} ${f(y - dy * u)}) rotate(${f(S(u * 6) * 12)}) scale(${f(k * 100) / 100})" opacity="${f(kep(u / 0.14) * kep((1 - u) / 0.25) * kep((b - t) / 0.2) * 100) / 100}">${vach('M-22-25H22L-22 25H22', mau, 14)}</g>` } return s }

  /* ================= GHẾ DÀI: 站 坐 ================= */
  /** Đứng hay ngồi. k: 0 đứng, 1 ngồi. X: chỗ đứng, dat: mặt đất khi đứng, ghe: độ cao mặt ghế. cao: chân duỗi dài thêm bao nhiêu khi đứng. du: chân đung đưa khi ngồi. */
  const dungNgoi = (m, p, k, { X, dat, ghe, cao = 24, t = 0, du = 1 }) => {
    const e = cao * (1 - k); m.x = X; p.q += 0.1 * k; m.y = tron(dat, ghe + 19 * m.s * (1 - p.q), k); p.dy -= e; p.dat *= 1 - k; const nh = e / (1 - p.q)
    p.chan = (i, c) => [tron(c[0] * 0.86, c[0] * 1.3 + 3.2 * S(t * 2.6 + i * 1.1) * du, k), c[1] + nh + k * (-1 - 1.2 * S(t * 2.6 + i) * du)]
    for (const s of ['T', 'P']) p.tay[s] = phaTay({ c: [phia(s) * 34, -8], k: 0.7 }, { c: [phia(s) * 27, -21], k: 0.9, dai: 40 }, k); p.nhinRot *= 0.4
  }
  const GHE = { dat: 784, mat: 710, x0: 62, x1: 962 }
  /** Cái ghế dài, nhìn thẳng. dy: đang lún hay bật. */
  const veGhe = (dy = 0) => { const { x0, x1, mat, dat } = GHE, y = mat + dy; return E(512, dat + 4, 440, 15, 'rgba(58,42,16,.17)') + [x0 + 58, x1 - 58].map((X) => hop(X - 14, y - 190, X + 14, dat, 6, GO_DAM)).join('') + hop(x0, y - 196, x1, y - 146, 10, GO) + hop(x0, y - 128, x1, y - 78, 10, GO) + vach(`M${x0 + 22} ${y - 184}H${x1 - 22}M${x0 + 22} ${y - 116}H${x1 - 22}`, GO_NHAT, 6) + hop(x0 - 14, y - 8, x1 + 14, y + 24, 10, GO_NHAT) + hop(x0 - 4, y + 18, x1 + 4, y + 32, 6, GO_DAM) }
  const CHO4 = [164, 402, 644, 862]
  const bonCon = { a: { ai: 'muctinh', x: CHO4[0], them: ['aomau cham'] }, b: { ai: 'muctinh', x: CHO4[2], them: ['aomau nghe'] }, c: { ai: 'muctinh', x: CHO4[3], them: ['aomau luc'] }, muc: { ai: 'muctinh', x: CHO4[1], lon: 1.24 } }
  const X4 = { a: CHO4[0], b: CHO4[2], c: CHO4[3], muc: CHO4[1] }
  Object.assign(CANH, {
    /* Bốn con ngồi, một con bật dậy, đứng cao hẳn lên. */
    站: {
      lon: 3.26, dat: GHE.dat, D: 8.2, LEN: 1.3, vai: bonCon,
      dien: ['0.45 muc nhin len', '1.75 muc nhin ta', '1.75 a nhin muc', '1.85 b nhin muc', '2.05 c nhin muc', '3.2 a mat vui 1', '3.4 b mat vui 1', '5.9 muc mat vui 1.2', '6.4 a nhin ta', '6.6 b nhin ta', '6.7 c nhin ta'],
      sua(the, ta, vai) {
        const L = this.LEN, k = 1 - nay((ta - L) / 0.42)
        for (const q of ['a', 'b', 'c', 'muc']) { const p = the[q], t = ta + { a: 0, b: 1.7, c: 3.1, muc: 0.8 }[q], nho = q === 'muc' ? 0 : 1; const kk = nho ? 1 : k; if (nho) { const n = L + 0.12 + Math.abs(X4[q] - X4.muc) / 2600; p.dy -= 9 * xung(ta, n, n + 0.3); p.q += 0.07 * rung(ta, n + 0.3, 19, 6) } else { p.q += 0.13 * xung(ta, L - 0.4, L + 0.06) - 0.07 * xung(ta, L, L + 0.34) + 0.05 * rung(ta, L + 0.36, 18, 6); p.rot += 5 * xung(ta, L - 0.4, L + 0.1) } dungNgoi(vai[q].m, p, kk, { X: X4[q], dat: GHE.dat + 24, ghe: GHE.mat, t, du: (nho ? 1 : khoang(ta, 0.2, L - 0.2, 0.2)) * kep(ta / 0.6) * kep((this.D - ta) / 0.6) }) }
      },
      dung(x) { const nen = hoaNen(x, 736), g = el(x.sau, 'g'), nd = nhayNguoi(x, 'muc', 2.05, 5.65); return (ta, the, { hien }) => { const h = kep(hien, 0, 1.1); nen(hien); g.style.opacity = kep(hien * 3); g.setAttribute('transform', `translate(0 ${GHE.dat}) scale(1 ${f(h * 100) / 100}) translate(0 ${-GHE.dat})`); g.innerHTML = veGhe(-10 * rung(ta, this.LEN + 0.05, 20, 5)); nd(ta) } },
    },
    /* Bốn con đứng, một con với tay kéo cái ghế lại rồi ngồi xuống. */
    坐: {
      lon: 3.26, dat: GHE.dat, D: 8.6, KEO: 1.05, XUONG: 2, vai: bonCon,
      dien: ['0.55 muc nhin phai', '1.7 muc nhin ta', '2.55 a nhin muc', '2.6 b nhin muc', '2.8 c nhin muc', '2.5 muc mat vui 0.9', '6.2 muc mat vui 1.2', '6.7 a nhin ta', '6.8 b nhin ta', '6.9 c nhin ta'],
      sua(the, ta, vai) {
        const X = this.XUONG, k = ta < X ? 0 : muot((ta - X) / 0.34), keo = khoang(ta, 0.62, 1.75, 0.25), g = this.keoGhe(ta)
        for (const q of ['a', 'b', 'c', 'muc']) { const p = the[q], nho = q !== 'muc', t = ta + { a: 0, b: 1.7, c: 3.1, muc: 0.8 }[q]; if (!nho) { p.q += -0.05 * xung(ta, X - 0.25, X + 0.12) + 0.13 * rung(ta, X + 0.32, 17, 5.5); p.dy -= 11 * xung(ta, X - 0.05, X + 0.34); p.rot -= 7 * keo; p.dx -= 2 * keo } dungNgoi(vai[q].m, p, nho ? 0 : k, { X: X4[q], dat: GHE.dat + 24, ghe: GHE.mat, t, du: kep((ta - X - 0.7) / 0.6) * kep((this.D - ta) / 0.6) }) }
        tayToi(vai, the, 'muc', 'P', [CHO4[1] + 124, g.y + GHE.mat - 168], keo, { k: 0.6 })
      },
      /** Ghế đứng lùi phía sau, bị kéo tới sát chân làm hai nhịp. */
      keoGhe: (t) => { const u = 0.45 * muot((t - 1.05) / 0.25) + 0.55 * muot((t - 1.4) / 0.28); return { u, y: -74 * (1 - u) } },
      dung(x) { const nen = hoaNen(x, 676), g = el(x.sau, 'g'), nd = nhayNguoi(x, 'muc', 2.75, 6.1); return (ta, the, { hien }) => { const h = kep(hien, 0, 1.1), { u, y } = this.keoGhe(ta), z = tron(0.93, 1, u); nen(hien); g.style.opacity = kep(hien * 3); g.setAttribute('transform', `translate(512 ${f(GHE.dat + y)}) scale(${f(z * 1000) / 1000} ${f(z * h * 1000) / 1000}) translate(-512 ${-GHE.dat})`); g.innerHTML = veGhe(9 * rung(ta, this.XUONG + 0.3, 20, 5)); nd(ta) } },
    },
  })

  /* ================= CÁI GIƯỜNG: 睡 眠 梦 醒 起 ================= */
  const GG = { x: 512, y: 996, s: 5.3 }, NEM = GG.y - 56 * GG.s, LM = 4.4, NAM = [436, NEM - 116], SAN_G = 912
  const giuongSVG = () => `<g transform="translate(${GG.x} ${GG.y}) scale(${GG.s})">${E(0, 2, 92, 6, 'rgba(60,45,20,.16)')}${mien(NHAN_VAT.giuong.than.D, M.de)}${NHAN_VAT.giuong.mon('mau').map((q) => q.ve).join('')}${vach('M-60-20H60', '#8c5229', 2.6)}</g>`
  /** Giường mọc lên theo hien, lun: nệm nhún (đơn vị sân). */
  const datGiuong = (x) => { const g = el(x.sau, 'g'); g.innerHTML = giuongSVG(); return (hien, lun = 0) => { const h = kep(hien, 0, 1.1); g.style.opacity = kep(hien * 3); g.setAttribute('transform', `translate(0 ${GG.y}) scale(1 ${f((h - lun / 300) * 1000) / 1000}) translate(0 ${-GG.y})`) } }
  /** Nằm nghiêng, đầu gối bên trái, mặt quay ra. */
  const nam = (m, p, t, { X = NAM[0], Y = NAM[1], g = -87, tho = 1 } = {}) => { p.q += 0.028 * S(t * 2.4) * tho; p.rot = 0; datGiua(m, p, X, Y, g); for (const s of ['T', 'P']) p.tay[s] = { c: [phia(s) * 22, -14], k: 0.4 } }
  /** Ngồi dậy trên nệm: xoay quanh hông, u = 0 nằm, 1 ngồi thẳng. Trả về { X, Y, g } để đưa vào nam(). */
  const day = (u, s = LM * 0.9) => { const g = -87 * (1 - u), a = (g * PI) / 180, L = 40 * s; return { X: NAM[0] + L - 30 * u + S(a) * L, Y: NAM[1] + tron(-0.05 * L, NEM - 14 * s - NAM[1], u) - C(a) * L + 0.05 * L, g } }
  /** Bề dày cái chăn phủ lên người tại x (tính từ mặt nệm). */
  const caoChan = (X, k, n = 0) => { const L = [[540, 246, 104], [610, 252, 116], [680, 214, 122], [750, 104, 96], [815, 74, 74], [880, 66, 66]].map(([a, b, c]) => [a, tron(b, c, n)]); let i = 0; while (i < L.length - 2 && X > L[i + 1][0]) i++; const u = muot(kep((X - L[i][0]) / (L[i + 1][0] - L[i][0]))); return tron(L[i][1], L[i + 1][1], u) * k }
  /** Chăn kéo tới đâu: u = 0 còn dồn ở cuối giường, 1 là đắp tới cổ. tho: nhịp phồng. */
  const veChan = (u, t = 0, z = 1, tho = 1, n = 0) => {
    if (z < 0.02) return ''; const xL = tron(776, 566 - 152 * n, u), don = 1 - u, k = 1 + 0.03 * S(t * 2.4) * tho, N = 7, T = []
    for (let i = 0; i <= N; i++) { const X = tron(xL, 868, i / N); T.push([X, NEM - caoChan(X, k, n) - 26 * don * S((i / N) * PI) - (i % 2 ? 7 * don : 0), 1]) }
    const D = outline([[xL - 5, NEM + 34, 0.4], [xL - 9, tron(NEM, T[0][1], 0.55), 0.8], [xL + 3, T[0][1] + 5, 0.6], ...T.slice(1), [880, NEM - 20, 0.8], [876, NEM + 52, 0.4], [790, NEM + 60], [tron(xL, 868, 0.4), NEM + 51]]), id = maId('ch'), w = 48
    const cham1 = [[0.3, 0.76], [0.3, 0.28], [0.52, 0.52], [0.52, 0.02], [0.72, 0.66], [0.74, 0.18], [0.92, 0.5]].map(([a, b]) => { const X = tron(xL, 868, a), Y = NEM + 34 - (caoChan(X, k, n) + 34) * b; return cham(f(X), f(Y), f(9.5 * (0.6 + 0.4 * u)), M.trang) }).join('')
    return `<g transform="translate(868 ${NEM + 40}) scale(${f(z * 100) / 100}) translate(-868 ${-NEM - 40})"><clipPath id="${id}"><path d="${D}"/></clipPath>${mien(D, CHAN)}<g clip-path="url(#${id})">${cham1}${mien(`M${f(xL - 30)} ${NEM + 80}V${NEM - 300}H${f(xL + w)}Q${f(xL + w - 18)} ${NEM - 100} ${f(xL + w - 6)} ${NEM + 80}Z`, M.trang)}${vach(`M${f(xL + w)} ${NEM - 300}Q${f(xL + w - 18)} ${NEM - 100} ${f(xL + w - 6)} ${NEM + 80}`, CHAN_DAM, 5)}</g></g>`
  }
  /** Vẽ lại một cánh tay của mực lên lớp trước (tay đang nắm mép chăn). */
  const tayTren = (m, p, t) => { const T = `matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})`, id = m.tay[t].da.id; return `<g transform="${T}" fill="var(--muc)"><use href="#${id}"/></g>` }
  /** Bong bóng mũi bán kính r, mọc từ lỗ mũi (X, Y). */
  const bongMui = (X, Y, r, g = -42) => { if (r < 2) return ''; const a = (g * PI) / 180, x = X + C(a) * r * 0.92, y = Y + S(a) * r * 0.92; return cham(f(x), f(y), f(r), '#cfeaf5', `opacity=".86" stroke="${M.trang}" stroke-width="5"`) + vach(`M${f(x - r * 0.58)} ${f(y - r * 0.1)}A${f(r * 0.6)} ${f(r * 0.6)} 0 0 1 ${f(x - r * 0.1)} ${f(y - r * 0.6)}`, M.trang, f(Math.max(3, r * 0.15))) }

  /* Bong bóng mơ: đám mây trắng, trong có mực cưỡi rồng bay qua mây kẹo bông. */
  const MO = { x: 540, y: 246 }, MAY = [[-300, 26, 78], [-236, -58, 82], [-130, -96, 80], [-14, -112, 76], [104, -100, 82], [222, -62, 84], [308, 14, 80], [238, 84, 74], [122, 106, 72], [4, 112, 70], [-118, 104, 74], [-228, 84, 72]].map(([a, b, c]) => [a * 1.05, b * 1.24, c])
  const keoBong = (x, y, k, m, dam1, que = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k * 100) / 100})">${que ? vach('M4 30L16 104', '#c98d56', 8) : ''}${mien('M-58 26C-86 22-86-14-60-18C-62-50-22-64-6-44C10-70 54-58 52-28C82-30 88 14 60 24C44 44 18 40 4 34C-16 46-44 42-58 26Z', m)}${vach('M-46 6Q-34-22-8-14M0 14Q30 18 40-8M-22 22Q-6 12 2-6', dam1, 6)}</g>`
  const HONG = '#f5b9c8', HONG_DAM = '#e896ab', XANHK = '#bcdff0', XANHK_DAM = '#93c4dd'
  /** Phần mây của giấc mơ. k: cỡ 0…1. t: giờ, mây kẹo trôi ngược chiều bay. */
  const veMo = (k, t) => {
    if (k < 0.02) return ''; const id = maId('mo'), tron1 = MAY.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${f(r + 3 * S(t * 1.5 + i * 1.3))}"/>`).join('') + '<ellipse rx="320" ry="140"/>', T = 5.2
    const keo = [[0, -84, 0.95, 0, 1], [0.5, 112, 1.05, 1, 0]].map(([o, y, z, m, que]) => keoBong(-450 + 900 * vong(t / T + o), y, z, m ? XANHK : HONG, m ? XANHK_DAM : HONG_DAM, que)).join('')
    return `<g transform="translate(${MO.x} ${f(MO.y + 4 * S(t * 1.3))}) scale(${f(k * 1000) / 1000})"><clipPath id="${id}">${tron1}</clipPath><g fill="${M.trang}">${tron1}</g><g clip-path="url(#${id})">${keo}</g></g>`
  }
  const chamMo = (k) => [[180, 512, 12, 0], [190, 456, 19, 0.25]].map(([x, y, r, o]) => { const z = nay((k * 3 - o) / 0.5); return z > 0.02 ? cham(x, y, f(r * z), M.trang) : '' }).join('')
  /** Rồng và người cưỡi, đặt trong bong bóng cỡ k. */
  const cuoiRong = (the, vai, ta, k, bay = 1) => {
    const r = the.rong, y = the.ky, mr = vai.rong.m, my = vai.ky.m; for (const p of [r, y]) { p.dat = 0; p.nhinRot = 0; p.hien = k }
    const a = 2.4 * ta, q = mr.d.than.duong(a); uon(mr, a); mr.x = MO.x + (-14 + 12 * S(ta * 0.9)) * k; mr.y = MO.y + (4 * S(ta * 1.3) + 188 + 6 * S(ta * 1.9)) * k; r.rot = 3 * S(ta * 1.9 + 1)
    const [X, Y] = mr.raSan(r, [q.P(0.45)[0], q.P(0.45)[1] - q.W(0.45)]); my.x = X; my.y = Y + 19 * my.s * k; y.rot = -9 + 5 * S(ta * 2.4 + 1) * bay; y.chan = (i, c) => [c[0] * 1.45, c[1] - 5 + (i % 2) * 5]
  }
  /** Rồng uốn mình: mượn nguyên đường uốn của cảnh 龙, giờ của nó chạy chậm lại cho khớp a. */
  const uon = (m, a) => { const t = (vong(a, 2 * PI) + 2 * PI) / 2.6 + 1.1; CANH.龙.sua({ conrong: { dx: 0, dy: 0 } }, t, { conrong: { m } }) }
  const VAI_MO = { rong: { ai: 'conrong', x: MO.x, y: 300, lon: 0.57, rieng: 1 }, ky: { ai: 'muctinh', x: MO.x, y: 200, lon: 0.36, rieng: 1, the: { T: 'cam', P: 'gio' } }, muc: { ai: 'muctinh', x: NAM[0] } }

  Object.assign(CANH, {
    /* Nhảy lên giường, kéo chăn, tối đèn, bong bóng mũi phồng xẹp. */
    睡: {
      lon: LM, dat: 988, D: 10.2, BAY: 1.05, vai: { muc: { ai: 'muctinh', x: 590, y: 988 } },
      dien: ['0.4 muc nhin trai', '1.75 muc nhin xuong', '3.05 muc nhin ta', '3.05 muc mat lo 0.5', '3.5 muc mat ngu 9'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, B = this.BAY, u = kep((ta - B) / 0.55), v = muot(u), ngu = len(ta, 3.4, 0.6); m.x = 590; m.y = 988
        if (u <= 0) { p.q += 0.14 * xung(ta, B - 0.38, B + 0.06); return }
        const g = -87 * v, X = tron(590, NAM[0], v), Y = tron(988 - 62 * m.s, NAM[1], v) - 150 * S(u * PI) * (1 - 0.3 * u); p.q += 0.12 * rung(ta, B + 0.55, 18, 6) - 0.05 * S(u * PI); nam(m, p, ta - 3.9, { X, Y, g, tho: ngu })
        for (const s of ['T', 'P']) p.tay[s] = phaTay({ c: [phia(s) * 48, -70], k: 0.8 }, p.tay[s], muot((u - 0.7) / 0.3))
        const k = this.keo(ta); if (k.tay > 0) tayToi(vai, the, 'muc', 'P', k.P, k.tay, { k: 0.55 })
      },
      keo: (t) => { const u = nay((t - 2.35) / 0.55), tay = khoang(t, 1.85, 3.3, 0.35), xL = tron(776, 566, u); return { u, tay, P: [xL + 26, NEM - caoChan(xL, 1) + 14 - 20 * xung(t, 2.35, 2.9)] } },
      dung(x) {
        const nen = hoaNen(x, SAN_G), gi = datGiuong(x), g = el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          const D = this.D, toi = len(ta, 3.2, 0.9), k = this.keo(ta), z = Math.min(nay((ta - 0.4) / 0.4), nay((D - 0.12 - ta) / 0.3)); nen(hien, toi); gi(hien, 26 * rung(ta, this.BAY + 0.5, 18, 5))
          let d = veChan(k.u, ta - 3.9, z, len(ta, 3.4, 0.6)); if (k.tay > 0.3 && ta > 2) d += tayTren(m, the.muc, 'P')
          const [X, Y] = m.raSan(the.muc, [2, -40]), tho = ta < 3.9 ? 0 : 0.5 - 0.5 * C((ta - 3.9) * 2.4), r = (10 + 58 * tho) * len(ta, 3.85, 0.4) * kep((D - 0.3 - ta) / 0.2); g.innerHTML = d + bongMui(X, Y, r) + zzz(262, 400, ta, 4.4, D - 0.3)
        }
      },
    },
    /* Đang ngủ, bong bóng mơ phồng dần theo ba hơi thở; trong mơ cưỡi rồng qua mây kẹo bông. */
    梦: {
      lon: LM, dat: 988, D: 10.4, vai: VAI_MO, no: (t) => 0.3 * nay((t - 1.15) / 0.5) + 0.3 * nay((t - 1.85) / 0.5) + 0.4 * nay((t - 2.6) / 0.6),
      dien: ['0 muc mat ngu 11', '3 ky nhin trai', '3.4 ky mat vui 1.2', '5.4 ky nhin ta', '5.6 ky mat vui 1.4', '7.4 ky nhin trai', '7.8 ky mat vui 1.6', '3 rong mat vui 0.1', '6.6 rong nhin ta', '6.8 rong mat vui 1.1'],
      sua(the, ta, vai) { const k = this.no(ta) * (1 - muot((ta - this.D + 0.5) / 0.3)); nam(vai.muc.m, the.muc, ta); the.muc.gx = the.muc.gy = 0; cuoiRong(the, vai, ta, k); const y = the.ky; y.tay.P = { c: [50 + 5 * S(ta * 9), -88 + 5 * C(ta * 9)], k: 0.9, dai: 58 } },
      dung(x) {
        const nen = hoaNen(x, SAN_G), gi = datGiuong(x), b = el(x.sau, 'g'), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => { const z = Math.min(nay((ta - 0.4) / 0.4), nay((this.D - 0.12 - ta) / 0.3)), k = the.rong.hien; nen(hien, 1); gi(hien); b.innerHTML = chamMo(k) + veMo(k, ta); g.innerHTML = veChan(1, ta, z) }
      },
    },
    /* Vẫn giấc mơ ấy: "póc", vỡ tan, mắt mở bừng, trời sáng, ngơ ngác nhìn quanh. */
    醒: {
      lon: LM, dat: 988, D: 9, VO: 1.4, vai: VAI_MO,
      dien: ['0 muc mat ngu 1.4', '1.4 muc mat hoang 0.95', '2.35 muc mat tron 5.9', '2.4 muc nhin trai', '3.3 muc nhin phai', '4.35 muc nhin len', '5.6 muc nhin ta', '2.9 muc chop', '3.85 muc chop', '6 muc chop', '6.3 muc chop', '0.4 ky mat vui 1'],
      sua(the, ta, vai) {
        const p = the.muc, V = this.VO, k = Math.min(1, nay((ta - 0.25) / 0.5)) * (ta < V ? 1 + 0.05 * muot((ta - V + 0.22) / 0.22) : kep(1 - (ta - V) / 0.09)), thuc = nay((ta - V - 0.02) / 0.4) * (1 - muot((ta - this.D + 0.7) / 0.5))
        p.q -= 0.08 * xung(ta, V, V + 0.3); const n = day(0.92 * thuc); nam(vai.muc.m, p, ta, { ...n, Y: n.Y - 30 * xung(ta, V, V + 0.34), tho: 1 - thuc }); tayToi(vai, the, 'muc', 'T', [396, NEM - 2], thuc, { k: 0.5 }); this.thuc = thuc; cuoiRong(the, vai, ta, k)
      },
      dung(x) {
        const nen = hoaNen(x, SAN_G), gi = datGiuong(x), b = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          const V = this.VO, z = Math.min(nay((ta - 0.4) / 0.4), nay((this.D - 0.12 - ta) / 0.3)), k = the.rong.hien, u = (ta - V) / 0.55; nen(hien, 1 - len(ta, V, 0.45)); gi(hien, 20 * rung(ta, V + 0.3, 18, 5)); let d = ''
          if (ta < V) d = chamMo(k) + veMo(k, ta)
          else if (u < 1) { const q = 1 - (1 - u) ** 2.4; d = vach(MAY.map(([a, c, r], i) => { const R = r * 0.9, g0 = Math.atan2(c, a), h = 0.75 * (1 - 0.6 * u), P = (g1) => `${f(MO.x + a * (1 + 0.3 * q) + C(g0 + g1) * R)} ${f(MO.y + c * (1 + 0.42 * q) + S(g0 + g1) * R)}`; return `M${P(-h)}A${f(R)} ${f(R)} 0 0 1 ${P(h)}` }).join(''), M.trang, 30 * (1 - u)) + [0, 1, 2, 3, 4].map((i) => cham(f(MO.x + (i - 2) * 96 * (1 + 0.5 * q)), f(MO.y + (i % 2 ? 40 : -36) * (1 + q)), f(26 * (1 - u)), i % 2 ? XANHK : HONG)).join('') + toe(MO.x, MO.y, u, { n: 12, r: 60, d: 120, w: 18 }) } b.innerHTML = d
          // Một nhúm mây kẹo còn sót lại, chao xuống đậu lên đầu.
          const w = kep((ta - V) / 2.7), [hx, hy] = m.raSan(the.muc, [8, -122]), zz = nay((ta - V) / 0.2) * kep((this.D - 0.3 - ta) / 0.25), e = w * w * (1.6 - 0.6 * w), mau = zz > 0 ? `<g transform="translate(${f(tron(640, hx, muot(w)) + 62 * S(w * 9) * (1 - w))} ${f(tron(170, hy, e))}) rotate(${f(18 * S(w * 9 + 1) * (1 - w) + 34 * w)})">${keoBong(0, 0, 0.62 * zz, HONG, HONG_DAM, 0)}</g>` : ''
          g.innerHTML = veChan(1, ta, z, 0, kep(this.thuc)) + mau
        }
      },
    },
  })

  /* ================= 立: đứng nhão như kem chảy, "tuýt", bật thẳng đơ ================= */
  const doiThan = (m, d) => { if (m.dD !== d) { m.than.setAttribute('d', (m.dD = d)); m.D = d } }
  /** Uốn thân: đẩy ngang a đơn vị ở chóp đầu, chân đứng yên. Mắt đi theo. */
  const uonNguoi = (m, p, a) => { m.D0 ??= duoi(m.d.than.D ?? mantle(m.d.than)); const w = (y) => a * (kep(-y - 18, 0, 200) / 106) ** 1.7; doiThan(m, 'M' + m.D0.map(([x, y]) => `${f(x + w(y))} ${f(y + Math.abs(w(y)) * 0.3)}`).join('L') + 'Z'); p.gx += w(m.m.y) / 6.8; p.dau += a * 0.3 }
  /** Cái còi vàng có mắt, miệng thổi ra bên trái. phong: phồng má. */
  const coi = (x, y, g, k, phong, t, mat = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(k * (1 + 0.1 * phong) * 100) / 100} ${f(k * (1 - 0.04 * phong) * 100) / 100})">${vach(`M66 34C110 ${f(70 + 8 * S(t * 2))} 96 128 ${f(60 + 8 * S(t * 2))} 150`, M.cham, 11)}<circle cx="66" cy="34" r="17" fill="none" stroke="#8f9592" stroke-width="9"/>${mien(goc([[-150, -66, 12], [20, -70, 30], [20, -10, 4], [-150, -14, 12]]), '#c98a22')}${mien('M-46-70H10C66-70 92-30 92 8C92 56 54 92 8 92C-40 92-76 54-74 8L-74-14H-150V-66Z', M.nghe, `stroke="${M.nghe}" stroke-width="8" stroke-linejoin="round"`)}${hop(-66, -74, -30, -34, 6, '#7d4f28')}${[-1, 1].map((s) => (mat ? vach(`M${f(6 + s * 25 - 13)} ${s > 0 ? -6 : 8}L${f(6 + s * 25 + 13)} ${s > 0 ? 6 : -4}`, M.muc, 9) + cham(f(6 + s * 25), 14, 10, M.muc) : cham(f(6 + s * 25), 8, 11, M.muc))).join('')}</g>`
  Object.assign(CANH, {
    立: {
      lon: 5.3, dat: 900, D: 8.4, TUYT: 1.55, vai: { muc: { ai: 'muctinh', x: 392 } },
      dien: ['0 muc mat lo 1.57', '1.57 muc mat hoang 0.6', '2.17 muc mat tron 6'],
      nhao: (t) => (1 - nay((t - 1.62) / 0.17)),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, T = this.TUYT + 0.07, k = this.nhao(ta), cao = 25 * (1 - k), lech = 2.4 * S(ta * 2.1) * k
        p.q = p.q * k + (0.13 + 0.012 * S(ta * 2.1)) * k - 0.1 * xung(ta, T, T + 0.24) + 0.05 * rung(ta, T + 0.16, 34, 7); p.rot = -7 * k + lech + 2.4 * rung(ta, T + 0.12, 40, 6); p.nhinRot = 0; p.nham *= k; p.dy -= cao + 16 * xung(ta, T, T + 0.22)
        uonNguoi(m, p, (37 + 6 * S(ta * 2.1 - 0.7)) * k + 9 * rung(ta, T + 0.1, 42, 6))
        p.chan = (i, c) => [tron(c[0] * 0.8, c[0] * 1.25 + (i - 1.5) * 2.2, k), c[1] + cao / (1 - p.q) + 0.5 * k]
        for (const s of ['T', 'P']) p.tay[s] = phaTay({ c: [phia(s) * 31, -3], k: 0.12, dai: 36, nghi: false }, { c: [s === 'T' ? -36 + lech : 45 + lech, 0], k: 0.35 }, k)
        // Đứng đơ một lúc, liếc trộm sang cái còi, bị trừng thì mắt về ngay.
        p.gx += 1.05 * khoang(ta, 4.35, 5.25, 0.14)
      },
      dung(x) {
        const nen = hoaNen(x, 800), g = el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          const T = this.TUYT, vao = nay((ta - 0.45) / 0.5) * (1 - muot((ta - this.D + 0.55) / 0.35)), lay = xung(ta, T - 0.42, T + 0.1), thoi = khoang(ta, T, T + 0.75, 0.08) + khoang(ta, 5.05, 5.4, 0.07), X = 1200 - 352 * vao, Y = 322 + 7 * S(ta * 2); nen(hien); let d = ''
          if (vao > 0.01) d += coi(X + 14 * lay - 16 * thoi, Y, 8 * lay - 7 * thoi + 2.5 * S(ta * 58) * thoi, 0.98, lay * 1.6 + thoi * 0.4, ta, ta > T - 0.3)
          if (thoi > 0.02) d += songAm(X - 142, Y - 48, ta * 1.25, 1.9 * thoi, 172, M.trang, 3) + (ta < 3 ? toe(X - 58, Y - 84, (ta - T) / 0.4, { n: 5, r: 24, d: 60, w: 12, g0: 215, g1: 325 }) : '')
          // Giật bật dậy: hai vệt bung bên hông, bụi dưới chân.
          const [a, b] = m.raSan(the.muc, [0, -66]); d += toe(a, b, (ta - T - 0.1) / 0.4, { n: 8, r: 210, d: 74, w: 14 }) + bui(392, 905, (ta - T - 0.22) / 0.5, 1.5)
          // Một giọt mồ hôi lăn dài, mực vẫn không dám động.
          const u = kep((ta - 3.05) / 1.5), z = kep(u * 8) * kep((1 - u) * 8); if (z > 0) { const [q, w] = m.raSan(the.muc, [27, -92 + 46 * u * u]); d += `<path transform="translate(${f(q)} ${f(w)}) scale(${f(z * 100) / 100})" d="M0-24C12-6 15 2 15 9A15 15 0 0 1-15 9C-15 2-12-6 0-24Z" fill="#7cc0e4"/>` }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 躺: ngả lưng xuống cỏ, tay gối đầu, ngắm mây đổi hình ================= */
  const CO = '#a5bd8f', CO_DAM = '#5d7a4c', TROI = '#a9d0e4'
  const cumCo = (x, y, k, t) => { const g = 3 * S(t * 1.6 + x * 0.02); return vach(`M${f(x - 10 * k)} ${y}Q${f(x - 14 * k)} ${f(y - 14 * k)} ${f(x - 20 * k + g)} ${f(y - 22 * k)}M${x} ${y}Q${x} ${f(y - 18 * k)} ${f(x + 1 + g)} ${f(y - 32 * k)}M${f(x + 10 * k)} ${y}Q${f(x + 14 * k)} ${f(y - 14 * k)} ${f(x + 22 * k + g)} ${f(y - 22 * k)}`, CO_DAM, 6 * k) }
  /** Ba dáng của cùng đám mây, mỗi dáng mười bốn cục [x, y, bán kính]. */
  const MAY_THUONG = [[-150, 10, 50], [-104, -26, 56], [-50, -50, 62], [14, -62, 66], [74, -40, 60], [124, -10, 54], [160, 18, 42], [96, 26, 46], [40, 24, 54], [-16, 22, 56], [-70, 26, 50], [-116, 24, 44], [0, -10, 66], [-60, 0, 60]]
  const MAY_THO = [[-126, -58, 52], [-160, -150, 21], [-150, -126, 23], [-140, -98, 24], [-92, -152, 21], [-98, -126, 23], [-106, -98, 24], [-66, -8, 58], [2, -22, 72], [64, 0, 66], [128, -14, 27], [70, 50, 26], [-60, 48, 24], [30, -8, 60]]
  const MAY_CA = [[-126, 0, 46], [-86, -16, 58], [-84, 18, 54], [-34, -18, 64], [-30, 20, 60], [22, -8, 56], [24, 14, 50], [66, 2, 40], [104, 2, 24], [140, -30, 32], [140, 34, 32], [164, -54, 20], [-22, -76, 26], [-50, 0, 60]]
  const mayDoi = (x, y, k, a, b) => { const P = MAY_THUONG.map((q, i) => q.map((v, j) => tron(tron(v, MAY_THO[i][j], a), MAY_CA[i][j], b))), m = Math.max(a * (1 - b), b); return k < 0.02 ? '' : `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k * 100) / 100})"><g fill="${M.trang}">${P.map(([X, Y, r]) => `<circle cx="${f(X)}" cy="${f(Y)}" r="${f(r)}"/>`).join('')}</g>${m > 0.5 ? cham(f(tron(-142, -132, b)), f(tron(-74, -8, b)), f(8.5 * nay((m - 0.5) * 2)), '#7fa9c4') : ''}</g>` }
  Object.assign(CANH, {
    躺: {
      lon: 5.1, dat: 824, D: 9.8, NGA: 1.05, vai: { muc: { ai: 'muctinh', x: 716 } },
      dien: ['0.5 muc nhin trai', '4 muc mat vui 1', '6.85 muc mat vui 1.1'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, N = this.NGA, u = kep((ta - N) / 0.62), v = u * u * (2.2 - 1.2 * u), yen = kep((ta - 2) / 0.5), s0 = m.s
        if (u <= 0) { m.x = 716; m.y = 824; p.q += 0.1 * xung(ta, N - 0.4, N + 0.05); p.rot -= 5 * muot((ta - N + 0.35) / 0.35); return }
        const g = -5 - 81 * v, a = (g * PI) / 180, L = 62 * s0; p.rot = p.nhinRot = 0; p.q += 0.11 * rung(ta, N + 0.62, 17, 6) + 0.022 * S(ta * 2) * yen; datGiua(m, p, 716 + S(a) * L * tron(1, 0.98, v), 824 - C(a) * L - 24 * s0 * v, g)
        // Hai tay vòng ra sau gáy, khuỷu tay chìa lên trời. Một chân vắt lên đung đưa.
        const t = nay((ta - 1.95) / 0.5); p.tay.P = phaTay({ c: [52, -62], k: 0.8 }, { c: [22, -103], k: 1.15, dai: 88 }, t); p.tay.T = phaTay({ c: [-46, -50], k: 0.8 }, { c: [-24, -104], k: 1, dai: 72 }, t)
        const c1 = nay((ta - 2.35) / 0.45); p.chan = (i, c) => (i === 4 ? [tron(c[0], 27 + 6 * S(ta * 3.2), c1), tron(c[1], 5, c1)] : [c[0], c[1]])
        const [X, Y] = this.may(ta), q = m.raSan(p, [0, -52]), dx = X - q[0], dy = Y - q[1], d = Math.hypot(dx, dy); p.gx = tron(p.gx, (-dy / d) * 1.15, yen); p.gy = tron(p.gy, dx / d, yen)
      },
      may: (t) => [330 + 40 * t, 244],
      dung(x) {
        bongTrong(x); const troi = el(x.sau, 'rect', { x: -20, y: -20, width: 1064, height: 1064, fill: '#c4dfea' }), sau = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          const h = kep(hien), [X, Y] = this.may(ta); troi.style.opacity = h; const a = len(ta, 2.9, 0.9), b = len(ta, 5.6, 1)
          sau.innerHTML = `<g opacity="${h}">${mayDoi(X, Y + 5 * S(ta), 1.1 * nay(hien), a, b)}${mien('M-40 772C200 700 420 716 640 736S900 752 1070 716V1100H-40Z', CO)}${[[86, 790, 1.1], [880, 782, 1.2], [960, 850, 1.3]].map((q) => cumCo(...q, ta)).join('')}</g>`
          let d = `<g opacity="${h}">${[[60, 930, 1.6], [226, 880, 1.2], [404, 944, 1.5], [610, 900, 1.3], [806, 950, 1.6], [936, 926, 1.2]].map((q) => cumCo(...q, ta)).join('')}</g>`
          const n = ta - this.NGA - 0.56; d += bui(470, 834, n / 0.6, 2, 0, '#e6efd6')
          // Cọng cỏ ngậm trên miệng, nhấp nhô.
          const c = nay((ta - 2.7) / 0.35) * kep((this.D - 0.35 - ta) / 0.25); if (c > 0.02) { const [A, B] = m.raSan(the.muc, [4, -37]), w = 9 * S(ta * 3.4); d += vach(`M${f(A)} ${f(B)}Q${f(A + 34 * c)} ${f(B - 40 * c)} ${f(A + 66 * c)} ${f(B - (96 + w) * c)}`, '#6f9a4e', 8) + `<g transform="translate(${f(A + 66 * c)} ${f(B - (96 + w) * c)}) rotate(${f(30 + w)}) scale(${f(c * 100) / 100})">${E(0, -20, 9, 26, '#dcbf62')}</g>` } g.innerHTML = d
        }
      },
    },
  })

  /* ================= 卧: toa tàu giường nằm, trèo thang lên giường tầng trên ================= */
  const TOA = { x0: 56, x1: 968, tren: 96, san: 846, g1: 508, g2: 770 }, KTOA = 3.15
  Object.assign(CANH, {
    卧: {
      lon: KTOA / 0.9, dat: TOA.san, D: 10.4, vai: { muc: { ai: 'muctinh', x: 806 } },
      dien: ['0.4 muc nhin len', '3.35 muc nhin ta', '3.9 muc mat vui 0.9', '6.6 muc mat lo 0.9', '7.4 muc mat ngu 4'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, y0 = TOA.san, y1 = TOA.g1 + 40; let s = 0; for (let i = 0; i < 5; i++) { const a = 0.75 + i * 0.32; s += muot((ta - a) / 0.24) / 5; p.q -= 0.06 * xung(ta, a, a + 0.24); p.rot += (i % 2 ? 6 : -6) * xung(ta, a, a + 0.32) }
        const lac = this.lac(ta), u = muot((ta - 2.4) / 0.7), g = -87 * u, a = (g * PI) / 180, L = 62 * m.s, Y = tron(y0, y1, s); p.nhinRot *= 0.4
        if (u <= 0) { m.x = 806; m.y = Y + lac; p.xoay = 0; p.dat = 1 - kep(s * 6); p.chan = (i, [cx, cy]) => [cx * 0.85, cy - (i % 2 ? 7 : 0) * kep(s * 6)]; for (const [q, k] of [['T', 0], ['P', 1]]) { p.tay[q] = phaTay(p.tay[q], { c: [phia(q) * 22, -130 + 9 * S(s * 5 * PI + k * PI)], k: 0.9, dai: 104 }, kep((ta - 0.45) / 0.3)) } return }
        p.rot = 0; p.q += 0.1 * rung(ta, 3.08, 18, 6) + 0.026 * S(ta * 2.2) * len(ta, 4, 0.5); datGiua(m, p, tron(806, 806 - 402, u), tron(y1 - L, TOA.g1 - 31 * m.s, u) - 74 * S(u * PI) + lac, g)
        for (const q of ['T', 'P']) p.tay[q] = phaTay({ c: [phia(q) * 44, -78], k: 0.8 }, { c: [phia(q) * 22, -14], k: 0.4 }, muot((u - 0.7) / 0.3)); const nh = khoang(ta, 4.7, 6.5, 0.3); p.gx = tron(p.gx, 1.1, nh); p.gy = tron(p.gy, -0.3, nh)
      },
      /** Tàu qua mối ray: cả toa nảy nhẹ hai cái "xình xịch". */
      lac: (t) => { const v = vong(t, 1.3); return -7 * (xung(v, 0.05, 0.2) + xung(v, 0.28, 0.43)) * kep(t / 0.6) * kep((10.2 - t) / 0.4) },
      dung(x) {
        bongTrong(x); const g = el(x.sau, 'g'), tr = el(x.truoc, 'g'), { x0, x1, tren, san, g1, g2 } = TOA, id = maId('cs'), CS = [150, 190, 676, 428]
        return (ta, the, { hien }) => {
          const h = kep(hien), l = this.lac(ta), q = ta * 330, D = this.D, day = (yy, b, m, v, w) => { let d = `M${CS[0]} ${CS[3]}`; for (let X = CS[0]; X <= CS[2]; X += 22) d += `L${X} ${f(yy - b * (0.5 + 0.5 * S((X + q * v) / w)) - b * 0.35 * S((X + q * v) / w / 0.43))}`; return mien(d + `V${CS[3]}Z`, m) }
          let c = ''; for (let i = 0; i < 4; i++) { const X = 790 - vong(q * 1.1 + i * 230, 920); c += `<g transform="translate(${f(X)} ${CS[3]})">${vach('M0 0V-46', '#7c4326', 15)}${cham(0, -78, 45, '#5b8a4c')}${cham(26, -54, 28, '#5b8a4c')}</g>` } for (let i = 0; i < 2; i++) { const X = 800 - vong(q * 2.2 + i * 690, 1380); c += vach(`M${f(X)} ${CS[1]}V${CS[3]}M${f(X - 34)} ${CS[1] + 34}H${f(X + 34)}`, '#6f6a62', 12) }
          const cua = `<clipPath id="${id}"><path d="${goc([[CS[0], CS[1], 26], [CS[2], CS[1], 26], [CS[2], CS[3], 26], [CS[0], CS[3], 26]])}"/></clipPath>${hop(CS[0] - 20, CS[1] - 20, CS[2] + 20, CS[3] + 20, 38, '#c9b790')}<g clip-path="url(#${id})">${hop(CS[0], CS[1], CS[2], CS[3], 0, '#bfe0ee')}${cham(570, 256, 34, '#f2b632')}${day(368, 58, '#8fb0a0', 0.25, 120)}${day(404, 34, CO, 0.6, 74)}${c}</g>`
          const giuong = (y) => hop(x0 + 24, y - 6, 716, y + 34, 10, '#8c5229') + hop(x0 + 24, y - 26, 716, y + 4, 12, M.trang)
          const banh = [190, 330, 700, 840].map((X) => `<g transform="translate(${X} 926) rotate(${f((q / 38) * 57.3)})">${cham(0, 0, 38, '#4a4c53')}${cham(0, 0, 25, '#8d999c')}${vach('M-24 0H24M0-24V24', '#4a4c53', 7)}</g>`).join('')
          g.innerHTML = `<g opacity="${h}">${vach('M-20 972H1044', '#6f6a62', 12)}${vach(Array.from({ length: 13 }, (_, i) => `M${f(1070 - vong(q * 1.2 + i * 92, 1196))} 992h46`).join(''), '#7d4f28', 20)}<g transform="translate(0 ${f(l)})">${banh}${mien(goc([[x0 - 34, tren - 34, 70], [x1 + 34, tren - 34, 70], [x1 + 34, 916, 16], [x0 - 34, 916, 16]]), M.ngoc)}${mien(goc([[x0, tren, 46], [x1, tren, 46], [x1, san + 24, 8], [x0, san + 24, 8]]), '#eee0c2')}${hop(x0, san - 4, x1, san + 24, 6, '#b08a5e')}${cua}${hop(x0 + 40, g2 - 92, x0 + 210, g2 - 26, 30, '#f8edd6')}${giuong(g2)}${hop(300, g2 - 116, 452, g2 - 28, 14, M.son) + hop(350, g2 - 140, 402, g2 - 112, 10, 'none', `stroke="#6f2a20" stroke-width="9"`) + vach(`M326 ${g2 - 114}V${g2 - 30}M426 ${g2 - 114}V${g2 - 30}`, '#a32c22', 8)}${giuong(g1)}${mien(outline([[96, g1 - 26], [104, g1 - 70], [170, g1 - 80], [230, g1 - 62], [238, g1 - 26]]), '#f8edd6')}${vach(`M96 ${g1}V${san}M704 ${g1}V${san}`, '#8c5229', 16)}${vach(`M762 ${g1 - 90}V${san}M850 ${g1 - 90}V${san}`, '#7f8c90', 13)}${vach([0, 1, 2, 3, 4, 5].map((i) => `M762 ${f(g1 - 40 + i * 66)}H850`).join(''), '#a9b4b6', 11)}</g></g>`
          // Chăn mỏng phủ chân.
          const z = nay((ta - 3.5) / 0.45) * kep((D - 0.3 - ta) / 0.25), k = 1 + 0.025 * S(ta * 2.2); tr.innerHTML = z > 0.02 ? `<g transform="translate(704 ${f(g1 - 20 + l)}) scale(${f(z * 100) / 100} ${f(z * k * 100) / 100})">${mien(outline([[-214, 14, 0.4], [-218, -110], [-206, -202, 0.7], [-130, -190], [-62, -116], [-6, -58], [2, 14, 0.4], [-100, 20]]), M.lam)}${mien(outline([[-214, 14, 0.4], [-218, -110], [-206, -200, 0.7], [-172, -202, 0.7], [-180, -110], [-176, 17, 0.4]]), M.trang)}${[[-134, -146], [-134, -66], [-88, -96], [-84, -30], [-38, -50]].map(([a, b]) => cham(a, b, 8, M.trang)).join('')}</g>` : ''
        }
      },
    },
  })

  /* ================= 靠: ngồi tựa lưng vào nhau; một con bỏ đi, con kia tựa vào không khí rồi đổ ================= */
  Object.assign(CANH, {
    靠: {
      lon: 4.75, dat: 806, D: 9.2, DI: 1.45, NGA: 3.25, vai: { ban: { ai: 'muctinh', x: 694, lon: 0.93, them: ['aomau nghe'] }, muc: { ai: 'muctinh', x: 304 } },
      dien: ['0.3 muc mat ngu 1.6', '0.3 ban mat ngu 0.9', '1.25 ban nhin phai', '1.95 muc mat tron 0.5', '3.25 muc mat hoang 0.62', '3.87 muc mat chat 0.6', '4.47 muc mat xoay 1.3', '4 ban giatminh', '3.95 ban nhin muc', '5.8 muc nhin len', '6.6 muc mat lo 1.9', '6.9 ban mat vui 0.9'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, b = the.ban, n = vai.ban.m, A = this.DI, N = this.NGA, tho = 1.4 * S(ta * 2)
        // Con bỏ đi: chống tay đứng dậy, bước ra sau, dừng lại ngoái nhìn.
        const d = nay((ta - A) / 0.4); b.nhinRot *= 0.4; if (ta < A + 0.5) { n.s0 ??= n.s; n.s = n.s0; n.x = 694; n.y = 806 } else DO_CANH.dt.buoc(vai, the, 'ban', ta, [[A + 0.5, 694, 806], [A + 2.15, 852, 612, 0.62]])
        b.rot += (-10.5 - tho * 0.4) * (1 - d); b.q += 0.1 * (1 - d) + 0.08 * xung(ta, A - 0.25, A + 0.1); b.dy -= 20 * d; { const c0 = b.chan; b.chan = (i, c) => { const q = c0 ? c0(i, c) : c; return [tron(c[0] * 1.2 + 15 + i * 2, q[0], d), tron(c[1] - 2 - i * 1.4, q[1] + 20 / (1 - b.q), d)] } }
        b.tay.P = phaTay(b.tay.P, { c: [30, -8], k: 0.8 }, 1 - d); b.tay.T = phaTay(b.tay.T, { c: [-28, -12], k: 0.5 }, 1 - d)
        // Con còn lại: giữ nguyên dáng tựa giữa khoảng không, chao một cái, rồi đổ như cây.
        const u = kep((ta - N) / 0.5), v = u ** 2.3, chao = S((ta - A - 1.2) * 13) * 1.6 * khoang(ta, A + 1.2, N, 0.25); p.nhinRot = 0; m.x = 304; m.y = 806; p.rot = (10.5 + tho * 0.5) * (1 - v) + 88 * v + chao - 3 * xung(ta, N - 0.25, N + 0.05) + 5 * rung(ta, N + 0.5, 20, 6); p.q += 0.1 * (1 - v) + 0.1 * rung(ta, N + 0.5, 18, 6); p.dy -= 29 * v + 8 * xung(ta, N + 0.52, N + 0.78); p.dat = 1 - v
        p.gx = tron(tron(-0.5, 1, khoang(ta, 1.95, N, 0.2)), p.gx, u)
        const vung = khoang(ta, N + 0.1, N + 1.7, 0.2); p.chan = (i, c) => [c[0] * 1.2 - (15 + (4 - i) * 2) * (1 - v) + 6 * S(ta * 17 + i * 1.4) * vung, c[1] - 2 - (4 - i) * 1.4 * (1 - v) + 5 * v]
        for (const s of ['T', 'P']) p.tay[s] = phaTay({ c: [phia(s) * 28, -12], k: 0.7 }, { c: [phia(s) * (50 + 5 * S(ta * 19) * vung), s === 'T' ? -70 : -30], k: 0.7, dai: 54 }, muot((ta - N) / 0.25) * (1 - 0.4 * len(ta, 5.4, 0.5)))
      },
      dung(x) {
        const nen = hoaNen(x, 560), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => { nen(hien); const n = ta - this.NGA - 0.47; g.innerHTML = bui(560, 822, n / 0.6, 2.6, 0, '#efe3c6') + toe(640, 700, n / 0.4, { n: 7, r: 150, d: 70, w: 15, g0: 200, g1: 340 }) }
      },
    },
  })

  /* ================= 眠: trằn trọc, đếm cừu 1, 2, 3; con thứ ba ngủ gật giữa cú nhảy ================= */
  const DAO = { x: 520, y: 352 }, RAO_Y = DAO.y - 6, CUU = [[1.75, 2.75, 1], [3.05, 4.1, 2], [4.4, 5.5, 3]], KC = 1.02
  Object.assign(CANH, {
    眠: {
      lon: LM, dat: 988, D: 10, vai: { c1: { ai: 'cuunho', x: 900, y: RAO_Y, lon: KC / LM, rieng: 1 }, c2: { ai: 'cuunho', x: 900, y: RAO_Y, lon: KC / LM, rieng: 1 }, c3: { ai: 'cuunho', x: 900, y: RAO_Y, lon: KC / LM, rieng: 1 }, muc: { ai: 'muctinh', x: NAM[0] } },
      dien: ['0 muc mat tron 3.6', '3.6 muc mat lo 1.75', '5.35 muc mat ngu 6', '4.98 c3 mat ngu 6'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, tr = khoang(ta, 0.35, 1.6, 0.15), ngu = len(ta, 5.5, 0.6), lan = S((ta - 0.35) * 10.5) * tr; p.nham *= ta < 3.6 ? 1 : 0; nam(m, p, ta, { tho: ngu, g: -87 + 8 * lan, Y: NAM[1] - 9 * Math.abs(lan) }); p.q += 0.03 * lan; p.gx = 0.9 * S(ta * 5) * tr; p.gy = 0
        let nh = null; CUU.forEach(([a, b, i]) => {
          const c = the['c' + i], n = vai['c' + i].m, u = (ta - a) / (b - a); c.nhinRot = 0; c.dat = 0; c.hien = ta < a - 0.5 ? 0 : 1
          // Vào từ mé phải, nhún, nhảy qua, chạy khuất ở mé trái. Con thứ ba lên tới đỉnh thì sụp mí, rơi vắt ngang hàng rào.
          const chay = muot((ta - a + 0.5) / 0.5), X0 = tron(960, 752, chay), N = kep(u); let X = tron(X0, 288, N), Y = RAO_Y - 172 * S(N * PI), g = 16 * C(N * PI) * (N > 0 && N < 1 ? 1 : 0), k = Math.min(1, nay(chay * 1.2))
          if (u < 0) Y -= 14 * Math.abs(S(chay * 3 * PI)); if (i < 3 && u > 1) { const w = kep((ta - b) / 0.5); X = 288 - 200 * w; Y = RAO_Y - 14 * Math.abs(S(w * 3 * PI)); k = 1 - muot((w - 0.35) / 0.65) }
          c.q += 0.14 * xung(ta, a - 0.12, a + 0.1) + (i < 3 ? 0.13 * rung(ta, b, 18, 7) : 0)
          if (i === 3 && u > 0.5) { const w = kep((ta - (a + b) / 2) / 0.62), v = w * w; X = tron(520, 536, w); Y = RAO_Y - 172 + 96 * v; g = 16 * C(PI / 2) - 13 * v + 4 * rung(ta, (a + b) / 2 + 0.62, 9, 2.2); c.q += 0.14 * rung(ta, (a + b) / 2 + 0.62, 16, 5) + 0.05 * v + 0.02 * S(ta * 2.4) * v; c.nham = 0 }
          c.hien *= k * (1 - muot((ta - this.D + 0.55) / 0.3)); n.x = X; n.y = Y; c.rot = g; if (ta > a - 0.4 && !(i < 3 && ta > CUU[i][0] - 0.4)) nh = [X, Y - 60]
        })
        if (nh && ta < 5.35) { const q = m.raSan(p, [0, -52]), dx = nh[0] - q[0], dy = nh[1] - q[1], d = Math.hypot(dx, dy); p.gx = (-dy / d) * 1.1; p.gy = (dx / d) * 1.1 }
      },
      dung(x) {
        const nen = hoaNen(x, SAN_G), gi = datGiuong(x), b = el(x.sau, 'g'), rao = el(x.sau, 'g'), g = el(x.truoc, 'g'); rao.innerHTML = DO_CANH.hangRao(0, 0, 150, { cao: 104 })
        return (ta, the, { hien }) => {
          const D = this.D, z = Math.min(nay((ta - 0.4) / 0.4), nay((D - 0.12 - ta) / 0.3)), k = nay((ta - 0.85) / 0.45) * (1 - muot((ta - D + 0.5) / 0.3)); nen(hien, 0.86 + 0.14 * len(ta, 5.3, 0.8)); gi(hien, 9 * S((ta - 0.35) * 10.5) * khoang(ta, 0.35, 1.6, 0.15))
          b.innerHTML = k < 0.02 ? '' : `<g transform="translate(${DAO.x} ${DAO.y}) scale(${f(k * 100) / 100})">${mien(outline([[-404, 0], [-330, -20], [-120, -24], [120, -22], [330, -20], [404, 0], [330, 28], [150, 40], [0, 34], [-160, 42], [-330, 28]]), CO)}${[[-300, 2], [-190, 12], [210, 10], [316, 0]].map(([a, c]) => cumCo(a, c, 0.75, ta)).join('')}</g>` + [[180, 500, 11, 0], [170, 444, 17, 0.2]].map(([a, c, r, o]) => cham(a, c, f(r * kep(nay((ta - 0.7 - o) / 0.3)) * kep(k * 2)), CO)).join('')
          rao.setAttribute('transform', `translate(${DAO.x} ${f(RAO_Y + 4)}) scale(${f(k * 100) / 100}) rotate(${f(3 * rung(ta, 5.57, 16, 5))})`); rao.style.display = k > 0.02 ? '' : 'none'
          let d = veChan(1, ta, z, len(ta, 5.5, 0.6)); for (const [a, c, i] of CUU) { const w = ta - (a + c) / 2 + 0.12, q = nay(w / 0.28) * (i < 3 ? 1 - muot((w - 0.95) / 0.25) : 1 - muot((ta - D + 0.6) / 0.3)); if (w > 0 && q > 0.02) d += `<g transform="translate(872 158) scale(${f(q * 100) / 100})">${so(0, 0, i, 104, '#f7e2a4')}</g>` }
          g.innerHTML = d + zzz(250, 440, ta, 6.1, D - 0.3, { dy: 170, dx: -60, co: 0.9 })
        }
      },
    },
  })

  /* ================= 起: cũng cái giường ấy, bật ngồi dậy, bước xuống đất, mũi tên chỉ lên ================= */
  Object.assign(CANH, {
    起: {
      lon: LM, dat: 988, D: 8.6, BAT: 1.2, XUONG: 2.75, vai: { muc: { ai: 'muctinh', x: NAM[0] } },
      dien: ['0 muc mat ngu 0.95', '0.95 muc mat tron 1.1', '2.2 muc nhin phai', '3.5 muc nhin ta', '4 muc mat vui 1.3', '6.6 muc mat vui 1.1'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, B = this.BAT, X = this.XUONG, u = nay((ta - B) / 0.34), w = kep((ta - X) / 0.5), v = muot(w); p.dat = 0; this.u = u; p.nham *= ta > 0.95 ? 1 : 0
        const n = day(0.95 * u); nam(m, p, ta, { ...n, Y: n.Y - 22 * xung(ta, B, B + 0.34), tho: 1 - u }); p.q += 0.07 * xung(ta, B - 0.3, B + 0.02) + 0.06 * rung(ta, B + 0.34, 18, 6); tayToi(vai, the, 'muc', 'T', [398, NEM - 2], u, { k: 0.5 })
        if (w <= 0) { p.q += 0.1 * xung(ta, X - 0.3, X + 0.05); return }
        // Nhảy xuống đất, chân duỗi dài đứng hẳn lên, hai tay vươn cao.
        const cao = 26 * nay((ta - X - 0.42) / 0.34), m0 = [m.x, m.y]; p.xoay *= 1 - v; m.x = tron(m0[0], 520, v); m.y = tron(m0[1], 988, v) - 120 * S(w * PI); p.q += 0.1 * rung(ta, X + 0.5, 18, 6); p.dy -= cao; p.dat = kep((w - 0.6) / 0.4)
        p.chan = (i, c) => [c[0] * 0.86, c[1] + cao / (1 - p.q)]; for (const s of ['T', 'P']) p.tay[s] = phaTay(phaTay(p.tay[s], { c: [phia(s) * 34, -8], k: 0.7 }, v), { c: [phia(s) * (46 + 3 * S(ta * 8)), -104], k: 0.6, dai: 74 }, khoang(ta, X + 0.5, X + 2.6, 0.35))
      },
      dung(x) {
        const nen = hoaNen(x, SAN_G), gi = datGiuong(x), sau = el(x.sau, 'g'), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const D = this.D, B = this.BAT, z = Math.min(nay((ta - 0.4) / 0.4), nay((D - 0.12 - ta) / 0.3)); nen(hien, 0.9 * (1 - len(ta, 0.75, 0.5))); gi(hien, 18 * rung(ta, B + 0.25, 18, 5) - 12 * rung(ta, this.XUONG + 0.1, 18, 5))
          // Chăn hất tung lên rồi rơi dồn xuống cuối giường.
          const X = this.XUONG, u = kep((ta - X + 0.42) / 0.6), h = S(u * PI), w = xung(ta, B, B + 0.42), c = `<g transform="translate(${f(-26 * h)} ${f(-120 * h - 18 * w)}) rotate(${f(20 * h + 7 * w)} 800 ${NEM})">${veChan(1 - muot(u * 1.15), ta, z, 1 - kep(this.u), kep(this.u) * (1 - muot(u * 1.6)))}</g>`; g.innerHTML = ta < X ? c : ''; sau.innerHTML = ta < X ? '' : c
          const k = nay((ta - B - 0.12) / 0.4) * (1 - muot((ta - D + 0.5) / 0.3)); g.innerHTML += DO_CANH.muiTen(842, 268 - 14 * Math.abs(S((ta - B) * 3.4)), -90, 270, k)
        }
      },
    },
  })

  /* ================= 休: nét người và nét cây. Cuốc đất, lau mồ hôi, ra gốc cây ngồi uống nước ================= */
  const DAT = '#9a6b45', DAT_DAM = '#7a5233', GOC = { x: 706, y: 800 }
  const cuoc = (x, y, g, k = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(k * 100) / 100})">${vach('M0 118V-250', GIAY, 32)}${vach('M0 118V-250', GO, 19)}${mien('M-16-272H20V-228H-16Z', '#7f8c90')}${mien('M-12-270L-62-262C-104-250-116-214-116-168L-84-164C-82-198-62-222-12-226Z', '#c3cfd2', `stroke="${GIAY}" stroke-width="6" stroke-linejoin="round" paint-order="stroke"`)}</g>`
  Object.assign(CANH, {
    休: {
      lon: 4, dat: GOC.y, D: 10.4, vai: { cay: { ai: 'caychat', x: GOC.x, lon: 4.2 / 4 }, muc: { ai: 'muctinh', x: 406, y: 860, them: ['mohoi 0.9 3.1'] } }, net: { muc: [0, 1], cay: [2, 3, 4, 5] },
      CUOC: [1.02, 1.86], dien: ['0.5 muc nhin xuong', '0.5 cay nhin muc', '2.2 muc mat ngu 0.95', '3.15 muc nhin cay', '3.5 cay mat vui 0.9', '5.25 muc nhin ta', '5.95 muc mat ngu 1.05', '7.15 muc mat vui 1.3', '7.4 cay mat vui 1.2', '8.7 muc mat ngu 2', '8.9 cay nhin ta'],
      /** Cái cuốc: [x, y, góc]. Giơ lên, bổ xuống hai nhát, rồi cắm lại giữa luống. */
      cuoc(t) { let k = 0; for (const a of this.CUOC) k = Math.max(k, muot((t - a + 0.62) / 0.42) * (1 - kep((t - a + 0.13) / 0.13) ** 2)); return { k, g: tron(-101, 6, k), X: tron(292, 274, k), Y: tron(762, 520, k) } },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, c = this.cuoc(ta), buong = len(ta, 3.02, 0.3), cam = kep((ta - 0.35) / 0.3) * (1 - buong), ng = nay((ta - 4.95) / 0.4), nh = this.CUOC.reduce((s, a) => s + rung(ta, a, 22, 7), 0); the.cay.nhinRot *= 0.3
        p.nhinRot *= 0.4; m.x = 406; m.y = 860
        if (ta < 3.4) { p.rot += (-9 + 13 * c.k) * cam; p.q += 0.07 * nh - 0.05 * c.k * cam; p.dy -= 14 * cam; const c0 = p.chan; p.chan = (i, [a, b]) => [a * 0.95, b + 14 * cam] }
        else { const D0 = [[3.4, 406, 860], [4.65, 566, 838]]; DO_CANH.dt.buoc(vai, the, 'muc', ta, D0); if (ng > 0) { m.x = 566; m.y = 838 + 8 * ng; p.q += 0.13 * ng; p.rot += 9 * ng + 0.8 * S(ta * 1.6) * ng; p.nhinRot = 0; p.chan = (i, [a, b]) => [a * 1.25 - 13 * ng - (4 - i) * 2 * ng, b - 1 - (4 - i) * 1.5 * ng + 1.5 * S(ta * 2.4 + i) * ng] } }
        if (cam > 0) { const a = (c.g * PI) / 180, P = (l) => [c.X - S(a) * l, c.Y + C(a) * l]; tayToi(vai, the, 'muc', 'T', P(6), cam, { k: 0.4 }); tayToi(vai, the, 'muc', 'P', P(74), cam * (1 - khoang(ta, 2.2, 3.05, 0.2)), { k: 0.5, dai: 58, tr: 1 }) }
        // Quệt mồ hôi trên trán.
        const q = khoang(ta, 2.2, 3.1, 0.2); p.tay.P = phaTay(p.tay.P, { c: [14 - 28 * muot((ta - 2.4) / 0.45), -76], k: 1.2, dai: 72, tr: 1 }, q)
        const uong = this.uong(ta); if (uong.k > 0) tayToi(vai, the, 'muc', 'T', uong.P(m, p), uong.k, { k: 0.8, dai: 58, tr: 1 }); p.q -= 0.045 * uong.u + 0.012 * S(ta * 13) * uong.u; p.gy -= 0.5 * uong.u
      },
      /** Bình nước: lấy ở giây 5.4, ngửa cổ uống, rồi đặt lên lòng. */
      uong: (t) => { const k = khoang(t, 5.3, 9.9, 0.3), u = khoang(t, 5.75, 7.05, 0.28); return { k, u, P: (m, p) => m.raSan(p, [tron(-44, -30, u), tron(-24, -34, u)]) } },
      dung(x) {
        bongTrong(x); const s = el(x.sau, 'g'), sau = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m
        s.innerHTML = mien('M-20 742C220 716 520 728 1044 736V1060H-20Z', CO) + mien(outline([[-30, 830, 0.4], [70, 806], [230, 812], [398, 848], [470, 910], [470, 1000], [380, 1060, 0.4], [-30, 1060, 0.3]]), DAT) + vach('M0 872Q160 838 330 884M0 936Q180 898 390 946M20 996Q200 966 392 1004', DAT_DAM, 9) + E(GOC.x - 30, GOC.y + 26, 290, 40, '#8dab78')
        return (ta, the, { hien }) => {
          const h = kep(hien), D = this.D, c = this.cuoc(ta), roi = len(ta, 3.02, 0.3); s.style.opacity = h; let d = '', z = Math.min(nay((ta - 0.3) / 0.35), nay((D - 0.15 - ta) / 0.3)); if (z < 0.02) z = 0
          const H = z ? cuoc(tron(c.X, 168, roi), tron(c.Y, 690, roi), tron(c.g, -176, roi) + 7 * rung(ta, 3.3, 20, 5), z * 0.8) : ''; sau.innerHTML = ta > 3.02 ? H : ''; if (ta <= 3.02) d += H
          for (const a of this.CUOC) { const u = (ta - a) / 0.6; if (u > 0 && u < 1) for (let i = 0; i < 7; i++) d += cham(f(172 + (i - 3) * 40 * u * (1 + (i % 2) * 0.5)), f(850 - (150 + (i % 3) * 46) * S(u * PI) + 26 * u), f((15 - (i % 3) * 3) * kep((1 - u) * 4)), i % 2 ? DAT_DAM : '#b07d52') }
          // Bình nước xanh, nước vơi dần theo từng ngụm.
          const w = this.uong(ta); if (w.k > 0.02) { const [X, Y] = w.P(m, the.muc), id = maId('bn'), voi = 0.86 - 0.6 * muot((ta - 5.95) / 1.05), g1 = tron(6, 101, w.u), D1 = goc([[-27, -58, 14], [-13, -76, 4], [-13, -92, 3], [13, -92, 3], [13, -76, 4], [27, -58, 14], [27, 52, 12], [-27, 52, 12]]), [Mx, My] = m.raSan(the.muc, [-2, -35]), A = [tron(X, Mx - 102, w.u), tron(Y - 6, My - 18, w.u)]
            d += `<g transform="translate(${f(A[0])} ${f(A[1])}) rotate(${f(g1)}) scale(${f(w.k * 118) / 100})"><clipPath id="${id}"><path d="${D1}"/></clipPath>${mien(D1, '#e6f1f3', `stroke="${GIAY}" stroke-width="8" paint-order="stroke"`)}<g clip-path="url(#${id})"><g transform="rotate(${f(-g1)})">${hop(-130, tron(52 - 144 * voi, 26 - 60 * voi, w.u), 130, 160, 0, '#5b9fd0')}</g></g>${w.u > 0.3 ? '' : hop(-15, -104, 15, -86, 4, M.nghe)}</g>` }
          // Gió mát và ba chiếc lá thả xuống lúc đã ngồi yên.
          for (let i = 0; i < 3; i++) { const u = (ta - 5 - i * 1.15) / 2.8; if (u > 0 && u < 1) d += `<g transform="translate(${f(520 + i * 150 - 90 * u + 34 * S(u * 9 + i))} ${f(330 + 480 * u)}) rotate(${f(50 * S(u * 9 + i + 1))}) scale(${f(kep(u * 8) * kep((1 - u) * 6) * 100) / 100})">${mien('M-22 0Q0-19 24 0Q0 17-22 0Z', '#7fa35c')}${vach('M-18 0H16', CO_DAM, 3)}</g>` }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 息: ngồi yên, thở vào, thở ra ================= */
  Object.assign(CANH, {
    息: {
      lon: 5.6, dat: 850, D: 10.4, vai: { muc: { ai: 'muctinh', x: 512 } }, dien: ['0.45 muc mat ngu 9.5'],
      /** Hơi thở: vào 1,5 giây, ra 1,5 giây. Trả về ngực phồng tới đâu 0…1. */
      tho: (t) => { const u = vong(t - 0.75, 3) / 3; return (0.5 - 0.5 * C(u * 2 * PI)) * kep((t - 0.75) / 0.05) * (1 - muot((t - 9.75) / 0.3)) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, k = this.tho(ta), D0 = (this.D0 ??= duoi(mantle(m.d.than))); p.nhinRot = 0; p.q = 0.055 - 0.06 * k; p.dat = 0; m.y = 836
        doiThan(m, 'M' + D0.map(([x, y]) => `${f(x * (1 + 0.46 * k * Math.exp(-(((y + 42) / 26) ** 2))))} ${f(y - 3 * k * kep((-y - 40) / 40))}`).join('L') + 'Z')
        p.chan = (i, c) => [c[0] * 1.5, c[1] - 1 + Math.abs(i - 2) * -1.2]; for (const s of ['T', 'P']) p.tay[s] = { c: [phia(s) * (39 + 6 * k), -9], k: 1.15 + 0.25 * k, dai: 47, nghi: false }; p.gy = -0.25 * k
      },
      dung(x) {
        const g0 = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m
        g0.innerHTML = E(512, 880, 300, 22, 'var(--bong)') + mien(outline([[-246, 0], [-226, -30], [0, -44], [226, -30], [246, 0], [222, 30], [0, 42], [-222, 30]]), M.ngoc, 'transform="translate(512 848)"') + vach('M284 854Q512 900 740 854', '#2d655e', 7)
        /** Một dải hơi thuôn hai đầu chạy trên đường cong P, đầu dải ở u. */
        const dai1 = (P, u, dai, w, mau, mo) => { const a = Math.max(0, u - dai), b = Math.min(1, u); if (b - a < 0.02) return ''; const L = [], R = [], n = 18; for (let i = 0; i <= n; i++) { const q = i / n, v = tron(a, b, q), A = P(v - 0.01), B = P(v + 0.01), c = P(v), d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, r = w * S(PI * q) ** 0.7 * tron(1.15, 0.7, v); L.push(`${f(c[0] - ((B[1] - A[1]) / d) * r)} ${f(c[1] + ((B[0] - A[0]) / d) * r)}`); R.unshift(`${f(c[0] + ((B[1] - A[1]) / d) * r)} ${f(c[1] - ((B[0] - A[0]) / d) * r)}`) } return `<path d="M${[...L, ...R].join('L')}Z" fill="${mau}" opacity="${mo}"/>` }
        const bz = (a, b, c, d) => (u) => { const v = 1 - u; return [0, 1].map((i) => v * v * v * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u * u * u * d[i]) }
        return (ta, the, { hien }) => {
          const h = kep(hien, 0, 1.1); g0.style.opacity = kep(hien * 2); g0.setAttribute('transform', `translate(512 860) scale(${f((0.6 + 0.4 * h) * 100) / 100}) translate(-512 -860)`)
          const [X, Y] = m.raSan(the.muc, [0, -43]), t = ta - 0.75, u = vong(t, 3), con = t > 0 && ta < 9.7; let d = ''
          if (con) for (let i = 0; i < 3; i++) { const o = i * 0.13
            if (u < 1.5) d += dai1(bz([44 + i * 22, 440 + i * 84], [190, 380 + i * 96], [270, 690 + i * 14], [X - 6, Y + 4 * i]), ((u - o) / 1.2) * 1.6, 0.6, 11, '#86bfdc', 0.8)
            else d += dai1(bz([X + 6, Y + 4 * i], [754, 690 + i * 14], [834, 380 + i * 96], [980 - i * 22, 440 + i * 84]), ((u - 1.5 - o) / 1.2) * 1.6, 0.6, 11, M.trang, 0.9) }
          g.innerHTML = d
        }
      },
    },
  })

  /* ================= 陪: bạn bó bột nằm viện, ngày qua đêm tới vẫn ngồi bên đọc truyện ================= */
  const BONG = '#fffdf6', BONG_DAM = '#dfe5e2'
  DO_THEM.bangtran = () => [{ lop: 'ao', thu: 0, goc: [0, -80], ve: mien('M-46-90Q0-76 46-90V-72Q0-58-46-72Z', BONG) + vach('M-40-80Q0-66 40-80', BONG_DAM, 2) }, { lop: 'than', thu: 1, goc: [14, -74], ve: vach('M9-73H19M14-78V-68', M.son, 4) }]
  Object.assign(CANH, {
    陪: {
      lon: 4.15, dat: 866, D: 10.8, vai: { ban: { ai: 'muctinh', x: 760, y: 700, lon: 0.8, them: ['bangtran'] }, muc: { ai: 'muctinh', x: 250 } },
      /** Đêm tới đâu 0…1: ngày, đêm, ngày, đêm. */
      dem: (t) => khoang(t, 2.3, 4.9, 0.6) + len(t, 6.6, 0.6),
      dien: ['0.6 ban nhin muc', '0.7 muc nhin xuong', '1.5 muc nhin ban', '2 muc nhin xuong', '1.6 ban mat vui 0.8', '2.7 ban mat lo 0.4', '3.1 ban mat ngu 1.9', '5 ban nhin muc', '5.1 muc nhin ban', '5.2 muc mat vui 0.7', '5.8 muc nhin xuong', '5.4 ban mat vui 0.9', '6.8 ban mat lo 0.5', '7.3 ban mat ngu 4', '8.1 muc nhin ban', '8.6 muc mat vui 1.2'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, b = the.ban, n = vai.ban.m, ngu = Math.max(khoang(ta, 3.1, 5, 0.3), len(ta, 7.3, 0.4)); p.nhinRot *= 0.5; dungNgoi(m, p, 1, { X: 250, dat: 866, ghe: 780, t: ta, du: 0.8 * kep(ta / 0.6) * kep((this.D - ta) / 0.6) })
        b.q += 0.025 * S(ta * 2.3) * ngu; const gx = b.gx, gy = b.gy; b.rot = 0; datGiua(n, b, 764, 546, 20); b.gx = gx * 0.94 + gy * 0.34; b.gy = -gx * 0.34 + gy * 0.94
        b.tay.T = { c: [-18, -28], k: 0.1, dai: 1, nghi: false }; b.tay.P = { c: [18, -28], k: 0.1, dai: 1, nghi: false }
        const s = this.sach(ta), dat1 = len(ta, 8.2, 0.5) * (1 - len(ta, 10.1, 0.3)); tayToi(vai, the, 'muc', 'T', [s.X - 96, s.Y + 6], kep((ta - 0.4) / 0.3), { k: 0.9, tr: 1 }); tayToi(vai, the, 'muc', 'P', [tron(s.X + 96, 508, dat1), tron(s.Y + 6, 664, dat1) - 40 * S(dat1 * PI)], kep((ta - 0.4) / 0.3), { k: tron(0.9, 0.4, dat1), tr: 1 })
      },
      sach: (t) => ({ X: 262, Y: 790 + 3 * S(t * 1.9) }),
      dung(x) {
        bongTrong(x); const nen = el(x.sau, 'g'), sau = el(x.sau, 'g'), chan = el(x.truoc, 'g'), g = el(x.truoc, 'g'), id = maId('cs'), W = [470, 92, 872, 356]
        const gh = E(250, 936, 120, 13, 'rgba(58,42,16,.17)') + vach('M206 790L188 930M294 790L312 930M196 876H304', GO_DAM, 15) + hop(150, 772, 350, 800, 10, GO_NHAT)
        const gi = E(712, 938, 296, 14, 'rgba(58,42,16,.17)') + [448, 962].map((X) => vach(`M${X} ${X > 700 ? 520 : 616}V912`, '#8d999c', 17) + cham(X, 920, 17, '#4a4c53')).join('') + hop(440, 736, 970, 772, 8, '#aebabd') + hop(456, 696, 958, 744, 16, BONG) + mien(outline([[690, 706], [712, 560], [780, 446], [890, 392], [962, 430], [968, 580], [956, 706]]), '#cfe0e6') + vach('M722 690C742 566 800 466 896 424', '#eef5f7', 14)
        return (ta, the, { hien }) => {
          const h = kep(hien), hg = kep(hien, 0, 1.1), k = kep(this.dem(ta)), D = this.D, z = Math.min(nay((ta - 0.35) / 0.4), nay((D - 0.15 - ta) / 0.3)); nen.innerHTML = `<g opacity="${h}">${hop(-20, -20, 1044, 900, 0, pha('#e4d8c2', '#c2c9cb', k))}${hop(-20, 838, 1044, 1044, 0, pha(NEN, '#b0ab9c', k))}</g>`
          // Mặt trời và mặt trăng lần lượt đi qua khung cửa sổ.
          const mt = (u, ve) => (u > 0 && u < 1 ? `<g transform="translate(${f(tron(W[0] - 40, W[2] + 40, u))} ${f(330 - 190 * S(u * PI))})">${ve}</g>` : '')
          sau.innerHTML = `<g opacity="${h}">${hop(W[0] - 18, W[1] - 18, W[2] + 18, W[3] + 18, 12, BONG)}<clipPath id="${id}"><path d="M${W[0]} ${W[1]}H${W[2]}V${W[3]}H${W[0]}Z"/></clipPath><g clip-path="url(#${id})">${hop(W[0], W[1], W[2], W[3], 0, pha('#a9d0e4', '#54708f', k))}${k > 0.3 ? [[520, 140, 9], [598, 206, 7], [742, 128, 8], [826, 190, 9], [668, 260, 6]].map(([X, Y, r], i) => sao(X, Y, r * 1.7 * kep((k - 0.3) * 2) * (0.8 + 0.2 * S(ta * 3 + i)), M.kem)).join('') : ''}${mt(ta < 6.7 ? (ta < 3.4 ? tron(0.2, 1, ta / 2.45) : (ta - 4.5) / 2.2) : 0, cham(0, 0, 46, '#f2b632'))}${mt(ta < 5 ? (ta - 2.45) / 2.1 : (ta - 6.7) / 6.4, cham(0, 0, 42, '#f7e2a4') + cham(-13, -11, 8, '#e6cf88') + cham(15, 12, 6, '#e6cf88'))}${mien(`M${W[0]} 330Q560 292 680 326T${W[2]} 312V${W[3]}H${W[0]}Z`, pha('#9dbb84', '#4f6b62', k))}</g>${vach(`M${(W[0] + W[2]) / 2} ${W[1]}V${W[3]}M${W[0]} 224H${W[2]}`, BONG, 13)}</g><g transform="translate(0 930) scale(1 ${f(hg * 100) / 100}) translate(0 -930)" opacity="${kep(hien * 3)}">${gh}${gi}</g>`
          // Chăn đắp từ dưới miệng; cái chân (tua) gãy bó bột trắng thò ra khỏi chăn, treo lên khung cuối giường.
          const tho = 1 + 0.02 * S(ta * 2.3), net = `stroke="${GIAY}" stroke-width="8" paint-order="stroke"`
          let c = ''
          if (z > 0.02) {
            const khungTreo = vach('M440 770V394Q440 378 456 378H562', '#8d999c', 17) + cham(562, 378, 15, '#4a4c53')
            const bot = 'M652 706C604 674 556 618 500 532'
            const chanBot = vach('M486 512C470 488 450 484 448 500', M.muc, 34) + vach(bot, GIAY, 98) + vach(bot, '#8ea1a6', 90) + vach(bot, BONG, 76) + vach('M610 662l-38 32M576 624l-40 30M544 582l-38 26', '#c9d2d0', 9) + mien('M566 634C554 622 538 638 566 662C594 638 578 622 566 634Z', M.hong)
            const day = vach('M562 384L540 586M562 384L482 566', '#7a5233', 8) + vach('M468 562Q512 618 562 576', '#d9824a', 28)
            c = khungTreo + chanBot + day
              + mien(outline([[586, 754, 0.4], [590, 700], [628, 668, 0.7], [690, 660], [748, 664], [806, 676], [868, 700], [898, 736, 0.6], [894, 784, 0.6], [740, 792], [596, 782, 0.6]]), '#7fb3a6', net)
              + vach('M600 704C632 668 690 656 750 660C808 668 858 690 886 718', BONG, 30) + vach('M640 736Q700 752 760 744M720 776Q780 768 840 772', '#66998d', 8)
          }
          chan.innerHTML = z > 0.02 ? `<g transform="translate(560 770) scale(${f(z * 100) / 100} ${f(z * tho * 100) / 100}) translate(-560 -770)">${c}</g>` : ''
          // Quyển truyện mở, thỉnh thoảng lật một trang.
          const s = this.sach(ta), lat = [1.3, 2.9, 4.1, 5.9, 7.2].map((t0) => kep((ta - t0) / 0.42)).find((u) => u > 0 && u < 1) ?? 0; let d = ''
          if (z > 0.02) { d += `<g transform="translate(${s.X} ${f(s.Y)}) scale(${f(z * 94) / 100})">${mien(goc([[-124, -40, 5], [0, -26, 2], [124, -40, 5], [124, 52, 5], [0, 64, 3], [-124, 52, 5]]), M.nghe, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`)}${vach('M0-24V62', '#b57f1f', 7)}${mien('M-62-6C-74-20-52-32-44-18C-36-32-14-20-26-6L-44 14Z', M.trang)}${sao(62, 6, 24, M.trang)}`; if (lat > 0) { const c = C(lat * PI), n = S(lat * PI); d += mien(`M0-30L${f(112 * c)} ${f(-38 - 24 * n)}L${f(112 * c)} ${f(12 - 24 * n)}L0-4Z`, M.trang, 'stroke="#d9cdb4" stroke-width="4" stroke-linejoin="round"') } d += '</g>' }
          const zz = zzz(918, 420, ta, 3.2, 4.8, { dx: 50, dy: 130, co: 0.7, T: 2, mau: '#4f6f8c' }) + zzz(918, 420, ta, 7.6, D - 0.3, { dx: 50, dy: 150, co: 0.7, mau: '#4f6f8c' }); g.innerHTML = d + zz
        }
      },
    },
  })

  /* ================= 候: phòng khám, phiếu số 5, bảng nhảy 3, 4, 5 ================= */
  const GK = { mat: 742, dat: 838 }, XK = { muc: 246, b: 536, a: 806 }, SO_NHAY = [[0.95, 3], [3.15, 4], [5.5, 5]]
  Object.assign(CANH, {
    候: {
      lon: 3.75, dat: 862, D: 10.4, vai: { a: { ai: 'muctinh', x: XK.a, lon: 0.88, them: ['aomau cham'], cuoi: { x: 1140, y: 876 } }, b: { ai: 'muctinh', x: XK.b, lon: 0.88, them: ['aomau luc'], cuoi: { x: 1250, y: 876 } }, muc: { ai: 'muctinh', x: XK.muc, lon: 1.12 } },
      dien: ['0.6 muc nhin len', '1 a nhin len', '1.1 a giatminh', '1.6 muc nhin xuong', '2.1 muc mat buon 0.9', '3.15 muc nhin len', '3.2 b nhin len', '3.3 b giatminh', '3.8 muc nhin xuong', '4.15 muc mat lo 1.3', '5.5 muc nhin len', '5.55 muc mat hoang 0.6', '6.4 muc nhin ta', '6.5 muc mat vui 1.6'],
      sua(the, ta, vai) {
        const D = this.D; for (const [q, T] of [['a', 1.35], ['b', 3.55], ['muc', 5.8]]) {
          const p = the[q], k = 1 - nay((ta - T) / 0.4), m = vai[q].m; p.nhinRot *= 0.4; m.s0 ??= m.s; m.s = m.s0; p.q += 0.12 * xung(ta, T - 0.28, T + 0.06) - 0.05 * xung(ta, T, T + 0.3)
          dungNgoi(m, p, k, { X: XK[q], dat: 876, ghe: GK.mat, t: ta + (q === 'a' ? 1 : q === 'b' ? 2.4 : 0), du: kep(ta / 0.6) * (q === 'muc' ? kep((T - ta) / 0.3) : 1) })
          if (q !== 'muc' && ta > T + 0.45) { const u = ta - T - 0.45, xa = 430 * (u + 0.12 * (Math.exp(-u * 8) - 1)), e = 24; p.chan = null; p.dy = 0; datChan(vai, the, q, XK[q] + xa, 876, xa, 1, 34); p.gx = 0.85; const c0 = p.chan; p.dy -= e * 0.7; p.chan = (i, c) => { const [a, b] = c0(i, c); return [a * 0.95, b + e * 0.7] }; p.hien = xa > 1180 - XK[q] && ta < D ? 0.001 : 1 }
        }
        const p = the.muc, P = this.phieu(ta); tayToi(vai, the, 'muc', 'P', [P.X, P.Y + 46], kep((ta - 0.35) / 0.3), { k: 0.8, tr: 1 }); if (ta > 6 && ta < 9.8) p.q += 0.02 * S(ta * 5) * khoang(ta, 6.3, 8, 0.2)
        // Nhịp chân sốt ruột và một hơi thở dài.
        p.q += 0.05 * khoang(ta, 4.2, 5.2, 0.4)
      },
      phieu: (t) => { const u = nay((t - 5.95) / 0.45); return { X: tron(322, 408, u), Y: tron(748, 470, u) + 3 * S(t * 2), g: tron(6, 10, u) + 5 * S(t * 9) * khoang(t, 6.2, 7.6, 0.2) } },
      dung(x) {
        const nen = hoaNen(x, 800), sau = el(x.sau, 'g'), bang = el(x.sau, 'g'), g = el(x.truoc, 'g')
        const mot = (X) => vach(`M${X - 62} ${GK.mat + 16}V${GK.dat + 14}M${X + 62} ${GK.mat + 16}V${GK.dat + 14}`, '#7f8c90', 13) + mien(goc([[X - 112, GK.mat - 196, 34], [X + 112, GK.mat - 196, 34], [X + 104, GK.mat - 16, 14], [X - 104, GK.mat - 16, 14]]), '#4f82ab') + mien(goc([[X - 34, GK.mat - 174, 8], [X + 34, GK.mat - 174, 8], [X + 34, GK.mat - 160, 7], [X - 34, GK.mat - 160, 7]]), '#3d6b91') + hop(X - 122, GK.mat - 12, X + 122, GK.mat + 20, 15, M.lam)
        sau.innerHTML = E(526, GK.dat + 18, 440, 15, 'rgba(58,42,16,.17)') + hop(140, GK.mat + 26, 912, GK.mat + 42, 6, '#7f8c90') + Object.values(XK).map(mot).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien, 0, 1.1), D = this.D; nen(hien); sau.style.opacity = kep(hien * 3); sau.setAttribute('transform', `translate(0 ${GK.dat}) scale(1 ${f(h * 100) / 100}) translate(0 ${-GK.dat})`)
          let n = 2, t0 = -9; for (const [t, v] of SO_NHAY) if (ta >= t) { n = v; t0 = t } const u = ta - t0, lat = kep(u / 0.16), sg = n === 5 ? 0.5 + 0.5 * S(u * 9) * kep((8 - ta) / 0.5) : 0
          bang.innerHTML = `<g transform="translate(664 ${f(190 - 460 * (1 - h))}) rotate(${f(2.2 * rung(ta, t0, 30, 6))})">${vach('M-120-104V-330M120-104V-330', '#7f8c90', 9)}${hop(-196, -112, 196, 112, 24, '#31414f')}${hop(-176, -92, 6, 92, 14, M.trang)}${hop(-104, -60, -66, 60, 5, M.son)}${hop(-145, -19, -25, 19, 5, M.son)}${mien(goc([[22, -92, 14], [176, -92, 14], [176, 92, 14], [22, 92, 14]]), n === 5 ? pha('#1f2b35', '#6b4c12', sg) : '#1f2b35')}<g transform="translate(99 0) scale(1 ${f(Math.max(0.05, lat) * 100) / 100})">${so(0, 0, n, 170, '#f7c948')}</g></g>` + (ta > 0.9 && u < 0.5 ? toe(664, 190, u / 0.5, { n: 12, r: 236, d: 50, w: 12 }) : '')
          const z = Math.min(nay((ta - 0.35) / 0.4), nay((D - 0.15 - ta) / 0.3)), P = this.phieu(ta); g.innerHTML = z > 0.02 ? `<g transform="translate(${f(P.X)} ${f(P.Y)}) rotate(${f(P.g)}) scale(${f(z * 100) / 100})">${mien(goc([[-50, -62, 6], [50, -62, 6], [50, 56, 2], ...[3, 2, 1, 0, -1, -2, -3].flatMap((i) => [[i * 14 + 5, 64, 1], [i * 14 - 5, 56, 1]]), [-50, 56, 2]]), M.trang, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`)}${vach('M-30-46H30', M.lam, 7)}${so(0, 8, 5, 92, M.muc)}</g>` : ''
        }
      },
    },
  })
}
