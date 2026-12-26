/* 21. MÀU SẮC: 红黄蓝绿青紫黑白灰彩色颜.
   Dùng chung được: DO_CANH.son (sơn chảy phủ dần một con mực), DO_CANH.giotSon (giọt sơn đọng ở mép trên khung rồi rơi trúng đầu mực); DO_CANH.trungSon (mực bẹp người, nhắm mắt khi trúng sơn), DO_CANH.vungSon; NHAN_VAT.otdo, lomuctau, mucbaymau, bangpha. */
{
  const { goc } = DO_CANH, { E, len, khoang, xung, rung, tayToi } = DO_CANH.tien
  const DO = M.son, CAM = '#dd7a34', VANG = '#efb52f', LA = '#4f9450', LAM = '#2f6fb0', TIM = '#7d4f9e', THANH = '#2f8f86', XAM = '#8d8a84', TRANG = M.trang, DEN = M.muc

  /* ================= Sơn chảy =================
     Mép sơn là một hàng dòng chảy dài ngắn. Mỗi dòng: [chỗ, nửa bề ngang, chậm bao nhiêu]; kẽ giữa hai dòng tới sau cả hai. */
  const DONG = [[-50, 14.8, 0.84], [-28.5, 5.2, 0.72], [-15.5, 4.2, 0.94], [-3, 6.2, 0.62], [10, 4.4, 0.88], [22.5, 5.4, 0.68], [49, 16.4, 0.8]]
  /** Vùng đã phủ sơn khi chảy được u (0…1), trong toạ độ riêng của mực. huong: 0 từ đầu xuống, 1 từ trái sang, -1 từ phải sang, 2 từ chân lên. */
  const vungSon = (u, huong = 0) => {
    if (huong === 2) { const y = tron(26, -150, u); return outline([[-90, 60, 0.2], [-90, y + 6], ...[-50, -30, -10, 10, 30, 50].map((x, i) => [x, y + (i % 2 ? 7 : -7) * (0.7 + 0.3 * S(i * 2 + u * 9))]), [90, y + 6], [90, 60, 0.2]]) }
    if (huong) { const X = tron(-74, 74, u), P = Array.from({ length: 9 }, (_, i) => [huong * (X + (i % 2 ? 8 : -8) * (0.75 + 0.35 * S(i * 1.9 + u * 7)) - Math.abs(i - 5) * 3 * (1 - u)), -140 + i * 20]); return outline([[huong * -110, -140, 0.2], ...P, [huong * -110, 20, 0.2]]) }
    const A = -130, B = 20, di = (cham) => { const e = kep(u / cham); return A + (B - A) * (1 - (1 - e) ** 1.35) }
    const ds = DONG, P = [], day = ds.map(([x, w, c]) => di(c) - Math.abs(x) * 0.75 * (1 - u) ** 2), kIn = ds.slice(1).map((d, i) => Math.min(di(1.0) - 9 * (1 - u) - 5 * (i % 3) * S(u * PI), Math.min(day[i], day[i + 1]) - 1))
    P.push([-90, A - 40, 0], [-90, day[0] - 14, 4])
    ds.forEach(([x, w], i) => { const y = day[i], a = i ? kIn[i - 1] : y - 12, b = i < ds.length - 1 ? kIn[i] : y - 12; P.push([x - w, a, 2.6], [x - w * 0.86, tron(a, y, 0.5), 9], [x - w, y, w], [x + w, y, w], [x + w * 0.86, tron(b, y, 0.5), 9], [x + w, b, 2.6]) })
    P.push([90, day.at(-1) - 14, 4], [90, A - 40, 0])
    return goc(P)
  }
  /** Cho sơn chảy phủ vai ten, nhiều lần liền nhau cũng được. nhip: [{ t: giây bắt đầu, giay, mau, mat: màu mắt sau đó, che: 1 thì sơn phủ luôn cả mắt, huong }].
      goc0: màu thân lúc đầu. Trả về hàm (ta) gọi trong dung(). Cảnh cần thêm hoa: { ai: 'muc', mau: màu cuối, t: D - 0.3017, giay: 1e-6 } (đổi tức thì, giay phải thật bé) để cuối cảnh màu ấy chảy về chữ. */
  const son = (x, ten, nhip, goc0 = DEN, mat0 = null) => {
    const m = x.vai[ten].m, id = maId('son'), cat = el(el(m.g, 'clipPath', { id }), 'path'), tam = () => { const g = document.createElementNS(NS, 'g'); g.setAttribute('clip-path', `url(#${id})`); g.setAttribute('stroke-linejoin', 'round'); return g }, duoi = tam(), tren = tam(), nuoc = document.createElementNS(NS, 'g')
    m.gMat.before(duoi); m.gCam.before(tren); tren.after(nuoc); for (const e of [...m.chan, m.than]) el(duoi, 'use', { href: '#' + e.id }); const phu = el(tren, 'use', { href: '#' + m.than.id }); for (const t of Object.values(m.tay)) el(tren, 'use', { href: '#' + t.da.id })
    // Vệt bóng ướt trên đầu, khô dần thì mất.
    nuoc.innerHTML = vach('M-24.500-94C-22-102-16-109-9-114', '#fff', 4) + cham(-26.5, -85.5, 2.1, '#fff')
    for (const h of x.vai[ten].chuoi) { const q = nhip.at(-1); if (q.mat) h.m.g.style.setProperty('--mat', q.mat) }
    return (ta) => {
      let n = -1; while (n + 1 < nhip.length && ta >= nhip[n + 1].t) n++
      const q = nhip[n], s = q ? ta - q.t : 0, G = q?.giay ?? 1.55, u = q ? kep(s / G) : 0, chay = q && u < 1, truoc = nhip[n - 1], nen = chay ? truoc?.mau ?? goc0 : q?.mau ?? goc0
      m.g.style.setProperty('--muc', nen); const daQua = q && (q.che ? !chay : u > 0.42), matMau = (daQua ? q.mat : truoc ? truoc.mat : mat0) ?? 'var(--mat0)'; m.g.style.setProperty('--mat', matMau === 'var(--mat0)' ? TRANG : matMau)
      for (const g of [duoi, tren]) g.style.display = chay ? '' : 'none'; phu.style.display = q?.che ? '' : 'none'
      nuoc.style.display = q && q.che && s < G + 1.1 ? '' : 'none'; nuoc.style.opacity = q ? f(0.62 * kep((s - 0.36) / 0.2) * kep((G + 1.1 - s) / 0.7) * 100) / 100 : 0
      if (!chay) return
      for (const g of [duoi, tren]) { g.style.setProperty('--muc', q.mau); g.setAttribute('fill', q.mau); g.setAttribute('stroke', q.mau); g.setAttribute('stroke-width', f((q.day ?? 5) * (0.55 + 0.9 * Math.exp(-s * 5)) * kep((1 - u) / 0.25))) }
      cat.setAttribute('d', vungSon(u, q.huong))
    }
  }
  /** Giọt sơn: đọng ở mép trên khung, dài ra, đứt, rơi trúng đầu vai ten lúc giây T, bắn tung vài giọt con; cuối cùng đọng thành vũng dưới chân. */
  const giotSon = (x, ten, T, mau, { X, R = 56, vung = 1, giay = 1.55, dau = [0, -123] } = {}) => {
    const g = x.el(x.truoc, 'g'), v = x.el(x.sau, 'g'), m = x.vai[ten].m, giot = (X, Y, r, dai = 1, cao = 1) => `<path fill="${mau}" transform="translate(${f(X)} ${f(Y)}) scale(${f(r * 10) / 10} ${f(r * dai * 10) / 10})" d="M0 ${-1.45 * cao}C.3-.85 1-.3 1 .25C1 .82 .56 1.18 0 1.18C-.56 1.18-1 .82-1 .25C-1-.3-.3-.85 0 ${-1.45 * cao}Z"/>`
    v.innerHTML = mien(outline([[-49, 1], [-40, -4.5], [-20, -6.5], [4, -7], [26, -6.5], [43, -5], [53, 0.5], [43, 5.5], [27, 6], [12, 8.5], [-8, 7], [-24, 8.5], [-40, 5.5]]), mau)
    return (ta, the) => {
      const p = the[ten], [hx, hy] = m.raSan(p, dau), X0 = X ?? hx, T1 = T - 0.24, a = kep((ta - T + 1.05) / 0.8), s = ta - T; let d = ''
      if (ta > T - 1.05 && ta < T1) { const z = muot(a), y = tron(-R * 1.3, R * 1.45, z) + S(ta * 9) * 2 * z, w = tron(R * 1.5, R * 1.2, z), c = tron(R * 0.9, R * 0.13, muot(a * 1.05)); d = mien(`M${f(X0 - w)}-12C${f(X0 - w * 0.5)}-6 ${f(X0 - c)} ${f(Math.max(0, y - R * 1.3))} ${f(X0 - c)} ${f(y - R * 0.7)}L${f(X0 + c)} ${f(y - R * 0.7)}C${f(X0 + c)} ${f(Math.max(0, y - R * 1.3))} ${f(X0 + w * 0.5)}-6 ${f(X0 + w)}-12Z`, mau) + giot(X0, y, R * (0.75 + 0.25 * z)) }
      else if (s < 0 && ta >= T1) { const u = (ta - T1) / 0.24, y0 = R * 1.45, y = tron(y0, hy - R * 0.9, u * u * 0.75 + u * 0.25), k = (1 - u) * 26; d = (k > 1 ? mien(`M${f(X0 - R * 1.2)}-12Q${f(X0)} ${f(k * 2 - 12)} ${f(X0 + R * 1.2)}-12Z`, mau) : '') + giot(X0, y, R * (1 - 0.1 * u), 1 + 0.28 * u) }
      if (ta > T - 1.05 && ta < T1) d += `<g opacity=".6">${vach(`M${f(X0 - R * 0.56)} ${f(tron(-R * 1.3, R * 1.45, muot(a)) + R * 0.2)}Q${f(X0 - R * 0.52)} ${f(tron(-R * 1.3, R * 1.45, muot(a)) - R * 0.2)} ${f(X0 - R * 0.3)} ${f(tron(-R * 1.3, R * 1.45, muot(a)) - R * 0.5)}`, '#fff', 8)}</g>`
      // Bẹp: vũng sơn loe ra trên chóp đầu rồi ôm xuống, bảy giọt con văng theo hình quạt.
      if (s >= 0 && s < 0.42) { const k = nay(kep(s / 0.13)) * (1 - muot((s - 0.13) / 0.29)), w = R * (0.8 + 1.15 * k); d += mien(outline([[hx - w, hy + 10 + 30 * k], [hx - w * 0.7, hy - 4], [hx, hy - 8 - 10 * k], [hx + w * 0.7, hy - 4], [hx + w, hy + 10 + 30 * k], [hx + w * 0.74, hy + 30 + 26 * k], [hx, hy + 48], [hx - w * 0.74, hy + 30 + 26 * k]]), mau) }
      if (s > 0 && s < 0.7) for (let i = 0; i < 7; i++) { const g0 = (-164 + i * 24.7) * PI / 180, V = R * (9.5 + 2.6 * S(i * 2.3)), r = R * (0.2 + 0.1 * Math.abs(S(i * 1.7 + 0.6))) * kep((0.7 - s) / 0.25), xx = hx + C(g0) * V * s, yy = hy + S(g0) * V * s + 0.5 * R * 40 * s * s; d += giot(xx, yy, r, 1.1) }
      g.innerHTML = d
      const w = vung * len(ta, T + giay * 0.72, 0.7) * muot((x.D - 0.15 - ta) / 0.4); v.style.display = w > 0.01 ? '' : 'none'; v.setAttribute('transform', `translate(${f(m.x + p.dx * m.s)} ${f(m.y + 3)}) scale(${f(m.s * tron(0.5, 1, w) * w ** 0.4 * 100) / 100} ${f(m.s * w * 100) / 100})`)
    }
  }
  /** Mực khi bị sơn rơi trúng: ngước chờ, bẹp người, nhắm tịt, rùng mình, rồi mở to mắt. T: lúc trúng, G: sơn chảy bao lâu. */
  const trungSon = (p, ta, T, G = 1.55) => {
    const s = ta - T; p.q += 0.2 * xung(ta, T - 0.02, T + 0.22) + 0.1 * rung(ta, T + 0.16, 15, 4.5); p.rot += 2.4 * S(s * 21) * khoang(ta, T + 0.45, T + G - 0.05, 0.25)
    const co = khoang(ta, T, T + G - 0.05, 0.22); for (const t of ['T', 'P']) { const h = phia(t); p.tay[t] = phaTay(p.tay[t], { c: [h * (46 + S(s * 21) * 1.2), -22], k: 1.1 }, co) }
    if (s > -0.03 && s < G) { p.mat = 'ngu'; p.gx = p.gy = 0 } else if (s >= G) { const u = s - G; p.nham = Math.max(p.nham, 1 - nay((u - 0.08) / 0.26)); if (u < 0.85) p.mat = 'tron'; if (u < 0.5) p.gy *= u / 0.5 }
  }
  /** Tám giọt nhỏ văng ra quanh (X, Y) kể từ giây t0, màu xen kẽ theo danh sách. */
  const vang = (ta, t0, X, Y, maus, { n = 8, xa = 260, r = 15, lau = 0.75 } = {}) => {
    const u = (ta - t0) / lau; if (u <= 0 || u >= 1) return ''; let d = ''
    for (let i = 0; i < n; i++) { const g = (i / n) * 2 * PI - PI / 2 + 0.2 + 0.25 * S(i * 3.1), l = xa * (1 - (1 - u) ** 2.4) * (0.85 + 0.2 * S(i * 2.2)); d += cham(f(X + C(g) * l * 0.9), f(Y + S(g) * l * 1.05 + 50 * u * u), f(r * (0.75 + 0.35 * S(i * 1.9)) * kep((1 - u) / 0.45)), maus[i % maus.length]) }
    return d
  }
  Object.assign(DO_CANH, { son, giotSon, trungSon, vungSon })

  /* ================= Khung chung: một con mực to giữa khung, giọt sơn rơi, rồi cầm ra một thứ cùng màu ================= */
  const LON = 5.8, DAT = 900, T0 = 1.2, G0 = 1.55
  /** Vai it nằm trong tay phía tay của vai muc: đặt điểm nam (toạ độ riêng của món) vào bàn tay, quay g độ, cỡ k. Gọi cuối sua(). */
  const camVat = (the, vai, it, tay, nam, k, g = 0, ten = 'muc') => {
    const p = the[it], m = vai[it].m, M0 = vai[ten].m, [hx, hy] = M0.raSan(the[ten], the[ten].tay[tay].c); p.hien = k; p.dat = 0; p.rot += g; m.x = m.y = 0; const [ax, ay] = m.raSan(p, nam); m.x = hx - ax; m.y = hy - ay
  }
  /** Con mực vai muc mặc áo sơn màu mau. */
  const vaiMuc = (mau, D, them = {}) => ({ ai: 'muc', x: 512, hoa: { ai: 'muc', mau, t: D - 0.3017, giay: 1e-6 }, ...them })
  /** Chỗ đứng cuối lệch một chút xíu so với lúc đầu, để khung biết mà cho đúng màu mới chảy về chữ. */
  const lechCuoi = (p, ta, D) => { p.dx += 0.6 * muot((ta - 3) / 1) }
  const NHIN_SON = [`${T0 - 0.72} muc nhin len`, `${T0 + G0 + 0.42} muc nhin trai`, `${T0 + G0 + 0.82} muc nhin phai`]

  /* ---------- Quả ớt ---------- */
  Object.assign(NHAN_VAT, {
    otdo: vat('Quả ớt đỏ', 56, 132, outline([[-4, -112], [14, -113], [25, -100], [27, -78], [21, -52], [10, -28], [-6, -8], [-22, 0, 0.35], [-16, -14], [-10, -34], [-12, -56], [-20, -78], [-20, -99]]), { giua: 3.5, x: 10.5, y: -84, to: 1.35 }, () => [
      { lop: 'than', thu: 0, goc: [4, -108], ve: vach('M6-114C5-124 8-132 16-136', '#4c7a3c', 7) + mien(outline([[-19, -101, 0.6], [-12, -114], [4, -119], [20, -114], [27, -101, 0.6], [18, -104], [12, -97, 0.6], [4, -104], [-5, -97, 0.6], [-11, -104]]), M.luc) },
      { lop: 'than', thu: 1, goc: [16, -60], ve: vach('M19-66C16-52 10-39 2-27', '#e88274', 4) },
    ], { mau: { mau: DO } }),
  })

  /** Sót một đầu tua (tay trái) chưa đổi màu, từ giây t1; tới giây t2 thì một giọt nữa rơi trúng, thế là đủ. */
  const sotTua = (x, t1, t2, cu, moi) => {
    const m = x.vai.muc.m, g = x.el(x.truoc, 'g'), e = el(m.gCam, 'path', { fill: cu }); let the0
    m.mon.push({ g: e, goc: [0, 0], i: 0, song: (_, t) => { const q = the0?.muc.tay.T; e.setAttribute('d', !q?.o || t < t1 || t > t2 + 0.1 ? '' : khucTua(q.a, q.b, q.o, (z) => rongTay(3.7, 2.7, 2.5)(z) + 0.2, 0.7, 1)) } })
    return (ta, the) => {
      the0 = the; const [X, Y] = m.raSan(the.muc, the.muc.tay.T.c), u = (ta - t2 + 0.32) / 0.32, z = Math.min(nay((ta - t2) / 0.1), 1 - muot((ta - t2 - 0.12) / 0.3)); let d = ''
      if (u > 0 && u < 1) d = `<path fill="${moi}" transform="translate(${f(X)} ${f(tron(-50, Y - 40, u * u))}) scale(30 36)" d="M0-1.45C.3-.85 1-.3 1 .25C1 .82 .56 1.18 0 1.18C-.56 1.18-1 .82-1 .25C-1-.3-.3-.85 0-1.45Z"/>`
      if (ta >= t2 && z > 0) d += E(X, Y + 6, 46 * z, 40 * z, moi)
      g.innerHTML = d + vang(ta, t2, X, Y, [moi], { n: 7, xa: 120, r: 12, lau: 0.55 })
    }
  }
  /** Mực thấy đầu tua còn sót, giơ lên xem, chờ giọt rơi trúng, rồi giơ cả hai tay mừng. t2: giây giọt rơi trúng. */
  const dienSot = (p, ta, t2) => {
    p.tay.T = phaTay(p.tay.T, { c: [-55, -62 + 9 * rung(ta, t2, 16, 6)], k: 0.9, dai: 54, nghi: false }, nay((ta - t2 + 0.75) / 0.35) * (1 - len(ta, t2 + 0.6, 0.35)))
    if (ta > t2 - 0.95 && ta < t2 - 0.35) { p.gx = -0.95; p.gy = 0.1; p.mat = 'tron' }
    const v = nay((ta - t2 - 0.95) / 0.35) * (1 - len(ta, t2 + 2.55, 0.4)); for (const t of ['T', 'P']) { const h = phia(t); p.tay[t] = phaTay(p.tay[t], { c: [h * (52 + 5 * S(ta * 9)), -80], k: 1, dai: 58, nghi: false }, v) }
  }
  const SAU = [DO, CAM, VANG, LA, LAM, TIM]
  /** Hai con mực hai màu chạy lại ôm nhau, màu thứ ba loang ra từ chỗ chạm, rồi hai con nhập thành một. m1, m2: màu mắt lúc đầu. */
  const homMau = (A, B, K, { m1 = TRANG, m2 = TRANG, m3 = TRANG, sau, dien = [], them } = {}) => ({
    lon: 4.9, dat: DAT, D: 8.4, vai: { a: { ai: 'muc', x: 296, mau: A, hoa: { ai: 'muc', mau: K, t: 8.0983, giay: 1e-6 } }, b: { ai: 'muc', x: 728, mau: B, hoa: { ai: 'muc', mau: K, t: 8.0983, giay: 1e-6 } } },
    dien: ['0.75 a nhin b', '0.8 b nhin a', '1.55 a mat vui 2.3', '1.55 b mat vui 2.3', ...dien],
    sua(the, ta, vai) {
      const { a, b } = the, m = vai.a.m, k = len(ta, 1.05, 0.55), n = len(ta, 3.1, 0.5), hom = len(ta, 1.4, 0.35) * (1 - len(ta, 3.0, 0.3)), M1 = nay((ta - 3.55) / 0.45)
      for (const [p, h] of [[a, 1], [b, -1]]) { p.dx += (h * tron(79 * k, 216, n)) / m.s; p.rot += h * (7 * xung(ta, 1, 1.6) + 5 * hom + 1.6 * S(ta * 4) * hom); p.q += 0.07 * rung(ta, 1.58, 15, 6) - 0.08 * xung(ta, 3.05, 3.55); p.nhinRot *= 1 - n; p.gx *= 1 - hom; if (ta > 1 && ta < 1.6) DO_CANH.diBo(p, 0, 0) ; p.dy -= 9 * xung(ta, 1.05, 1.33) + 7 * xung(ta, 1.33, 1.6) }
      if (hom > 0) { a.tay.P = phaTay(a.tay.P, { c: m.vaoRieng(a, vai.b.m.raSan(b, [35, -37])), k: 0.4, nghi: false }, hom); b.tay.T = phaTay(b.tay.T, { c: vai.b.m.vaoRieng(b, m.raSan(a, [-13, -34])), k: 0.55, tr: 1, nghi: false }, hom) }
      if (ta > 3.55) {
        a.hien = tron(1, 1.19, M1); a.q += 0.12 * rung(ta, 3.55, 14, 4.5); if (ta < 4.3) a.mat = 'tron'; a.nham = Math.max(a.nham, 1 - nay((ta - 3.72) / 0.22)); if (ta < 3.72) a.mat = 'vui', a.nham = 0
        a.gx = -0.9 * khoang(ta, 4.25, 4.75, 0.14) + 0.9 * khoang(ta, 4.75, 5.25, 0.14); a.gy = 0.5 * khoang(ta, 4.25, 5.25, 0.14)
        sau?.(a, ta)
        const lech = (m.x - vai.b.m.x) / m.s; for (const q of ['dy', 'rot', 'q', 'nhinRot']) b[q] = a[q]; b.dx = a.dx + lech; b.hien = ta < this.D - 0.01 ? 0 : a.hien; b.tay = { ...a.tay }
      }
    },
    dung(x) {
      x.D = this.D; const { a, b } = x.vai, sa = son(x, 'a', [{ t: 1.75, giay: 1.3, mau: K, mat: m3, huong: -1, day: 0 }], A, m1), sb = son(x, 'b', [{ t: 1.75, giay: 1.3, mau: K, mat: m3, huong: 1, day: 0 }], B, m2), g = x.el(x.sau, 'g'), th = them?.(x); for (const v of [a, b]) v.m.gVien.style.fill = 'none'
      return (ta, the) => { sa(ta); sb(ta); th?.(ta, the); for (const v of [a, b]) v.m.gVien.style.strokeOpacity = f(kep((3.15 - ta) / 0.25) * 100) / 100; g.innerHTML = vang(ta, 3.52, 512, 560, [A, B, K], { n: 12, xa: 360, r: 20, lau: 0.8 }) }
    },
  })

  const BAY = [DO, CAM, VANG, LA, '#4b9ad0', '#2f5fa6', TIM]
  /** Giọt bắn tung lên rồi rơi, từ (X, Y) lúc t0. */
  const tung = (ta, t0, X, Y, mau, { n = 9, cao = 300, rong = 360, r = 20, lau = 0.9 } = {}) => { const u = (ta - t0) / lau; if (u <= 0 || u >= 1) return ''; let d = ''; for (let i = 0; i < n; i++) { const k = (i / (n - 1)) * 2 - 1 + 0.12 * S(i * 4.7), h = cao * (0.35 + 0.65 * Math.abs(S(i * 2.4 + 0.9))) * (1.1 - 0.4 * k * k), z = kep((1 - u) / 0.2) * kep(u / 0.08); d += E(X + k * rong * (0.12 + 0.88 * u), Y - 4 * h * u * (1 - u) + 200 * u * u, r * (0.65 + 0.4 * Math.abs(S(i * 2.7))) * z, r * (0.8 + 0.4 * Math.abs(S(i * 2.7))) * z, mau) } return d }
  /* Sáu đốm màu trên bảng pha (toạ độ riêng của bảng) và sáu vệt cọ ở nửa trên khung. */
  const DOM = [[-55, -46], [-47, -73], [-21, -88], [8, -90], [35, -78], [52, -56]]
  const VET = (i, u) => { const X = 166 + i * 138; return [X + 42 - 84 * u + 22 * S(u * PI), 136 + 170 * u] }
  Object.assign(NHAN_VAT, {
    /* Lọ mực tàu: lọ thuỷ tinh thấp, bụng đầy mực, hai mắt nằm trên nhãn giấy. */
    lomuctau: vat('Lọ mực tàu', 88, 52, goc([[-37, -52, 3], [37, -52, 3], [37, -42, 4], [32, -40, 3], [44, -30, 12], [44, 0, 10], [-44, 0, 10], [-44, -30, 12], [-32, -40, 3], [-37, -42, 4]]), { x: 11, y: -17, to: 1.35 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -14], ve: mien('M-39-26Q0-22 39-26V-9Q39-4 34-4H-34Q-39-4-39-9Z', DEN) }, { lop: 'than', thu: 0, goc: [0, -44], ve: vach('M-33-41H33', '#8fb3bb', 2.6) + vach('M-40-20V-12', '#f1f7f7', 2.6) }, { lop: 'than', thu: 0, goc: [0, -16], ve: mien(goc([[-23, -28, 4], [23, -28.5, 4], [23, -6, 4], [-23, -5.5, 4]]), M.kem) },
    ], { mau: { mau: '#bcd8de' }, mauMat: M.muc }),
    /* Mực sọc bảy màu, bảy dải từ đầu xuống chân. */
    mucbaymau: { ...NHAN_VAT.muc, ten: 'Mực bảy màu', daiMau: BAY.map((c, i) => [-126 + (i * 128) / 7, c]) },
    /* Bảng pha màu của hoạ sĩ: gỗ, có lỗ xỏ ngón, sáu đốm màu viền quanh. */
    bangpha: vat('Bảng pha màu', 146, 110, outline([[-20, -108], [12, -110], [48, -99], [70, -72], [73, -40], [58, -12], [30, 0], [12, -4], [2, -16], [-12, -20], [-26, -10], [-46, -8], [-66, -24], [-73, -50], [-66, -80], [-46, -100]]), { giua: 2, x: 15, y: -50, to: 1.6 }, () => [
      ...DOM.map(([x, y], i) => ({ lop: 'than', thu: i, goc: [x, y], ve: mien(outline([[x - 11, y + 1], [x - 6, y - 9], [x + 4, y - 10], [x + 11.5, y - 2], [x + 8, y + 9], [x - 3, y + 10]]), SAU[i]) })),
      { lop: 'than', thu: 0, goc: [44, -22], ve: E(43, -24, 11, 8, '#a8763f') + E(43, -23, 9.5, 6.6, GIAY) },
    ], { mau: { mau: '#d2a062' }, mauMat: M.muc }),
  })

  Object.assign(CANH, {
    /* ================= 红: sơn đỏ, quả ớt cay xì khói ================= */
    红: {
      lon: LON, dat: DAT, D: 8.4, vai: { ot: { ai: 'otdo', x: 780, lon: 0.42, rieng: 1 }, muc: vaiMuc(DO, 8.4) },
      dien: [...NHIN_SON, '3.75 muc nhin phai', '3.95 muc nhay 1 12', '4.3 muc mat vui 0.8', '4.1 ot nhin trai', '5.5 muc mat tron 1.1', '5.5 muc giatminh', '5.75 ot mat vui 1', '5.6 muc nhin ta', '6.9 ot nhin ta', '7 muc mat vui 0.9'],
      sua(the, ta, vai) {
        const p = the.muc, k = len(ta, 3.55, 0.4) * (1 - len(ta, 7.95, 0.3)); trungSon(p, ta, T0); p.dat *= 1 - len(ta, T0 + 1.2, 0.5) * (1 - len(ta, 7.9, 0.4)); lechCuoi(p, ta)
        p.tay.P = phaTay(p.tay.P, { c: [53, -52 + S(ta * 2.2) * 1.5], k: 1, dai: 50, nghi: false }, k)
        camVat(the, vai, 'ot', 'P', [-3, -42], nay((ta - 3.6) / 0.38) * (1 - len(ta, 7.9, 0.28)), 8 + 5 * S(ta * 2.2)); p.dx += S(ta * 46) * 0.7 * khoang(ta, 5.2, 6.5, 0.15); p.q -= 0.05 * khoang(ta, 5.5, 6.4, 0.2)
      },
      dung(x) {
        x.D = this.D; const a = son(x, 'muc', [{ t: T0, giay: G0, mau: DO, che: 1 }]), b = giotSon(x, 'muc', T0, DO), k = x.el(x.sau, 'g'), m = x.vai.muc.m
        return (ta, the) => {
          a(ta); b(ta, the)
          // Cay quá: khói xì ra hai bên đầu, từng cụm một.
          let d = ''; for (let i = 0; i < 7; i++) { const u = (ta - 5.5 - i * 0.11) / 0.7; if (u > 0 && u < 1) for (const h of [-1, 1]) { const [X, Y] = m.raSan(the.muc, [h * 27, -93]), l = 1 - (1 - u) ** 2; d += cham(f(X + h * (190 * l)), f(Y - 26 * l - 60 * u * u + 14 * S(i * 2.4) * u), f((13 + 30 * l) * kep((1 - u) / 0.4)), TRANG) } }
          k.innerHTML = d
        }
      },
    },
    /* ================= 黄: sơn vàng, mắt hoá đen, quả chuối ================= */
    黄: {
      lon: LON, dat: DAT, D: 8.4, vai: { chuoi: { ai: 'quachuoi', x: 780, lon: 0.36, rieng: 1, mau: VANG }, muc: vaiMuc(VANG, 8.4) },
      dien: [...NHIN_SON, '3.75 muc nhin phai', '3.95 muc nhay 1 12', '4.3 muc mat vui 0.8', '4.1 chuoi nhin trai', '5.2 muc nhin ta', '5.3 chuoi nhin ta', '5.55 muc mat vui 1.3', '5.65 chuoi mat vui 1.2', '7.1 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, k = len(ta, 3.55, 0.4) * (1 - len(ta, 7.95, 0.3)); trungSon(p, ta, T0); p.dat *= 1 - len(ta, T0 + 1.2, 0.5) * (1 - len(ta, 7.9, 0.4)); lechCuoi(p, ta)
        p.tay.P = phaTay(p.tay.P, { c: [53, -50 + S(ta * 2.2) * 1.5], k: 1, dai: 50, nghi: false }, k)
        // Quả chuối cong thế nào thì mực cũng nghiêng cong theo thế ấy.
        const g = 9 * khoang(ta, 5.4, 7, 0.35) * S((ta - 5.4) * 3.9); p.rot += g
        camVat(the, vai, 'chuoi', 'P', [2, -34], nay((ta - 3.6) / 0.38) * (1 - len(ta, 7.9, 0.28)), 8 + 5 * S(ta * 2.2) + g * 1.6)
      },
      dung(x) { x.D = this.D; const a = son(x, 'muc', [{ t: T0, giay: G0, mau: VANG, mat: DEN, che: 1 }]), b = giotSon(x, 'muc', T0, VANG); return (ta, the) => { a(ta); b(ta, the) } },
    },
    /* ================= 白: mực đen mắt trắng thành mực trắng mắt đen. Sơn chảy sót một đầu tua, phải xin thêm một giọt ================= */
    白: {
      lon: LON, dat: DAT, D: 8.6, vai: { muc: vaiMuc(TRANG, 8.6) }, T2: 4.35,
      dien: [`${T0 - 0.72} muc nhin len`, '3.2 muc nhin phai', '4.0 muc nhin len', '4.9 muc nhin ta', '5.15 muc nhay 2 12', '5.2 muc mat vui 1.2', '7.2 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, T2 = this.T2; trungSon(p, ta, T0); p.dat *= 1 - len(ta, T0 + 1.2, 0.5) * (1 - len(ta, 8.1, 0.4)); lechCuoi(p, ta)
        dienSot(p, ta, T2)
      },
      dung(x) {
        x.D = this.D; const a = son(x, 'muc', [{ t: T0, giay: G0, mau: TRANG, mat: DEN, che: 1 }]), b = giotSon(x, 'muc', T0, TRANG), c = sotTua(x, T0, this.T2, DEN, TRANG)
        return (ta, the) => { a(ta); b(ta, the); c(ta, the) }
      },
    },
    /* ================= 蓝: vũng sơn dưới chân loang ra thành biển, mực trốn trong màu của mình ================= */
    蓝: {
      lon: LON, dat: DAT, D: 9, vai: { muc: vaiMuc(LAM, 9) },
      dien: [...NHIN_SON, '3.9 muc nhin ta', '4.05 muc mat vui 0.9', '5.05 muc nhin len', '7.2 muc nhin ta', '7.45 muc mat vui 1', '7.4 muc nhay 1 12'],
      /** Biển dâng ngập đầu từ giây 5 tới 7: mực cùng màu nước nên chỉ còn thấy hai con mắt. */
      ngap: (ta) => len(ta, 4.95, 0.7) * (1 - len(ta, 6.75, 0.6)),
      sua(the, ta) {
        const p = the.muc, a = this.ngap(ta); trungSon(p, ta, T0); lechCuoi(p, ta); p.dat *= 1 - len(ta, T0 + 1.2, 0.5)
        if (ta > 5.6 && ta < 6.8) { p.gy = 0; const u = ta - 5.7; p.gx = u < 0.35 ? -0.9 * muot(u / 0.12) : u < 0.75 ? tron(-0.9, 0.9, muot((u - 0.35) / 0.14)) : 0.9 * (1 - muot((u - 0.75) / 0.14)); p.nham = Math.max(p.nham, xung(ta, 6.55, 6.7)); p.nhinRot = 0 }
        p.dy -= 5 * a + 2.5 * S(ta * 2.4) * khoang(ta, 3.6, 8.4, 0.5); p.rot += 2 * S(ta * 1.7) * khoang(ta, 3.6, 8.4, 0.5)
      },
      dung(x) {
        x.D = this.D; const D = this.D, m = x.vai.muc.m, { matNuoc } = DO_CANH, troi = matNuoc(x.sau, { y: 0, a: 12, buoc: 420, mau: '#a3cbe8', toc: 30 }), xa = matNuoc(x.sau, { y: 0, a: 7, buoc: 210, mau: '#5c96cd', toc: 34 }), bien = matNuoc(x.sau, { y: 0, a: 11, buoc: 300, mau: LAM, toc: -52 }), a = son(x, 'muc', [{ t: T0, giay: G0, mau: LAM, che: 1 }]), b = giotSon(x, 'muc', T0, LAM)
        m.gVien.style.fill = 'none'
        return (ta, the) => {
          a(ta); b(ta, the); const z = (t, d) => nay((ta - t) / d) * (1 - muot((ta - D + 0.5) / 0.4)), n = this.ngap(ta), y = tron(1060, 640, z(2.85, 0.7)), y2 = tron(1080, 566, z(2.98, 0.7))
          troi(ta, tron(1100, -60, z(3.1, 0.75)), ta > 3.05 ? 1 : 0); xa(ta, Math.min(y2, tron(y2, 90, n)), ta > 2.9 ? 1 : 0); bien(ta, tron(y, 100, n) + 5 * S(ta * 1.8), ta > 2.8 ? 1 : 0); m.gVien.style.strokeOpacity = f((1 - muot((n - 0.55) / 0.4)) * 100) / 100
        }
      },
    },
    /* ================= 绿: ếch xanh nhảy lên đầu mực xanh ================= */
    绿: {
      lon: LON, dat: DAT, D: 8.8, vai: { muc: vaiMuc(LA, 8.8), ech: { ai: 'conech', x: 512, lon: 0.37, rieng: 1 } }, NHAY: [[2.95, 0.36, 1130, 940, 905, 905, 130], [3.45, 0.4, 940, 842, 905, 905, 90], [4.05, 0.52, 842, 0, 905, 0, 250]], LEN: 4.57,
      dien: [...NHIN_SON.slice(0, 2), '3.05 muc nhin phai', '4.15 muc nhin len', '4.57 muc mat tron 0.7', '5.75 muc nhin ta', '5.9 muc mat vui 0.9', '4.75 ech nhin xuong', '5.7 ech nhin ta', '5.95 ech mat vui 0.85', '3 ech nhin trai'],
      sua(the, ta, vai) {
        const p = the.muc, e = the.ech, m = vai.ech.m, L = this.LEN; trungSon(p, ta, T0); lechCuoi(p, ta); p.dat *= 1 - len(ta, T0 + 1.2, 0.5) * (1 - len(ta, 8.3, 0.4))
        p.q += 0.11 * xung(ta, L - 0.02, L + 0.2) + 0.07 * rung(ta, L + 0.14, 15, 5); e.dat = ta < 4.05 ? 1 : 0; e.nhinRot = 0
        // Ếch kêu ộp ộp thì phồng người, mực bắt chước phồng theo, lệch một nhịp.
        for (const t of [6.95, 7.45]) { e.q += 0.17 * xung(ta, t, t + 0.3); p.q += 0.075 * xung(ta, t + 0.2, t + 0.5) }
        e.hien = ta < 2.95 ? 0 : 1 - muot((ta - 8.35) / 0.3); const dinh = vai.muc.m.raSan(p, [0, -115]); let X = 1130, Y = 905; e.bay = 0
        for (const [t, l, a, b, ya, yb, h] of this.NHAY) { if (ta < t) continue; const u = kep((ta - t) / l), X1 = b || dinh[0], Y1 = yb || dinh[1]; X = tron(a, X1, u); Y = tron(ya, Y1, u) - 4 * h * u * (1 - u); if (u < 1) { e.bay = S(u * PI); e.q -= 0.15 * e.bay; e.rot += 14 * (0.5 - u) * (yb ? 1 : 1.6) } e.q += 0.2 * xung(ta, t - 0.14, t + 0.03) + 0.16 * rung(ta, t + l, 14, 6) }
        if (ta > L) e.rot += p.rot + p.nhinRot; m.x = X; m.y = Y
      },
      dung(x) {
        x.D = this.D; const a = son(x, 'muc', [{ t: T0, giay: G0, mau: LA, che: 1 }]), b = giotSon(x, 'muc', T0, LA), chan = x.el(x.vai.ech.m.gSau, 'path', { fill: 'none', stroke: '#5f8d38', 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
        return (ta, the) => { a(ta); b(ta, the); const e = the.ech.bay; chan.setAttribute('d', e > 0.05 ? `M-26-8L${f(-40 - 8 * e)} ${f(-8 + 22 * e)}L${f(-26 - 6 * e)} ${f(-8 + 40 * e)}M26-8L${f(40 + 8 * e)} ${f(-8 + 22 * e)}L${f(26 + 6 * e)} ${f(-8 + 40 * e)}` : '') }
      },
    },
    /* ================= 紫: sơn tím, chùm nho tím, một quả nhảy lên đầu mực ================= */
    紫: {
      lon: LON, dat: DAT, D: 8.8, vai: { muc: vaiMuc(TIM, 8.8), nho: { x: 780, lon: 0.4, rieng: 1, mau: '#623c80' } }, NAY: 5.15,
      dien: [...NHIN_SON, '3.75 muc nhin phai', '3.95 muc nhay 1 12', '4.3 muc mat vui 0.75', '4.1 nho nhin trai', '5.15 muc nhin len', '5.2 nho mat tron 0.8', '5.2 nho nhin len', '6.9 muc nhin ta', '7 nho nhin ta', '7.1 muc mat vui 0.9', '7.15 nho mat vui 0.9'],
      sua(the, ta, vai) {
        const p = the.muc, k = len(ta, 3.55, 0.4) * (1 - len(ta, 8.35, 0.3)), T = this.NAY + 0.62; trungSon(p, ta, T0); lechCuoi(p, ta); p.dat *= 1 - len(ta, T0 + 1.2, 0.5) * (1 - len(ta, 8.3, 0.4))
        p.tay.P = phaTay(p.tay.P, { c: [60, -78 + S(ta * 2.2) * 1.5], k: 0.9, dai: 60, nghi: false }, k); p.q += 0.05 * xung(ta, T, T + 0.18); p.rot += 2.6 * S((ta - T) * 4) * khoang(ta, T, 8, 0.3)
        camVat(the, vai, 'nho', 'P', [8, -119], nay((ta - 3.6) / 0.38) * (1 - len(ta, 8.3, 0.28)), 5 * S(ta * 2.2) - 7 * rung(ta, this.NAY, 9, 3))
      },
      dung(x) {
        x.D = this.D; const T = this.NAY, m = x.vai.muc.m, n = x.vai.nho.m, a = son(x, 'muc', [{ t: T0, giay: G0, mau: TIM, che: 1 }]), b = giotSon(x, 'muc', T0, TIM), g = x.el(x.truoc, 'g'), DOI = { '#8a4a7c': '#9163b4', '#75406f': '#6d438c', '#7f4676': TIM, '#b987ae': '#c9aee0' }
        for (const q of n.mon) q.g.innerHTML = q.g.innerHTML.replace(/#8a4a7c|#75406f|#7f4676|#b987ae/g, (c) => DOI[c]); g.innerHTML = cham(0, 0, 34, '#9163b4', vienGiay(7)) + vach('M-18-4Q-15-17-3-20', '#c9aee0', 6)
        return (ta, the) => {
          a(ta); b(ta, the); const u = kep((ta - T) / 0.62), A = n.raSan(the.nho, [-26, -74]), [bx, by] = m.raSan(the.muc, [0, -122]), k = (ta < T ? 0 : 1) * (1 - len(ta, 8.35, 0.25)), s = ta - T - 0.62, nhay = s > 0 ? 70 * Math.abs(S(kep(s / 0.36) * PI)) + (s > 0.36 ? 24 * Math.abs(S(kep((s - 0.36) / 0.24) * PI)) : 0) : 0, lan = s > 0.6 ? 9 * S((s - 0.6) * 4) : 0
          g.style.display = k > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(${f(tron(A[0], bx + lan, u))} ${f(tron(A[1], by - 28, u) - 4 * 170 * u * (1 - u) - nhay)}) scale(${f(k * tron(0.75, 1, u) * 100) / 100}) rotate(${f(lan * 2 - 300 * (1 - u))})`)
        }
      },
    },
    /* ================= 黑: ngược hẳn với 白: mực trắng mắt đen nhảy vào lọ mực tàu, chui ra đen thui mắt trắng ================= */
    黑: {
      lon: LON, dat: DAT, D: 9.6, vai: { muc: { ai: 'muc', x: 512, mau: TRANG, hoa: { ai: 'muc', mau: DEN, t: 9.2983, giay: 1e-6 } }, lo: { ai: 'lomuctau', x: 512, y: 908, lon: 0.9, rieng: 1 } }, VAO: 1.72, RA: 2.75, T2: 6,
      dien: ['0.55 muc nhin phai', '0.95 muc nhin xuong', '2.95 muc mat tron 0.5', '3.1 muc nhin trai', '3.4 muc nhin phai', '3.65 muc nhin ta', '4.35 lo mat vui 0.9', '1.0 lo nhin len', '1.72 lo mat tron 0.8', '2.55 lo nhin len', '4.75 muc nhin phai', '5.65 muc nhin len', '6.55 muc nhin ta', '6.8 muc nhay 2 12', '6.85 muc mat vui 1.2'],
      /** Chân mực cao hơn mặt đất bao nhiêu đơn vị sân (âm là đang lún trong lọ). */
      cao(t) {
        if (t < 1.02) return 0; if (t < this.VAO) { const u = (t - 1.02) / (this.VAO - 1.02); return u < 0.55 ? 150 * (1 - (1 - u / 0.55) ** 2) : 150 - 720 * ((u - 0.55) / 0.45) ** 2 }
        if (t < this.RA) return -570; if (t < 3.9) return -570 + 615 * nay((t - this.RA) / 0.5) - 40 * xung(t, 3.68, 3.95); const u = (t - 3.9) / 0.5; return u < 1 ? tron(45, 0, u) + 4 * 120 * u * (1 - u) : 0
      },
      sua(the, ta, vai) {
        const p = the.muc, l = the.lo, m = vai.muc.m, V = this.VAO, c = this.cao(ta); p.dy -= c / m.s; lechCuoi(p, ta); p.dat = kep(1 - c / 200) * (ta < 1.02 || ta > 4.2 ? 1 : 0)
        const bay = ta > 1.02 && ta < V + 0.02 ? 1 : 0, trong = len(ta, 1.12, 0.25) * (1 - len(ta, 4.25, 0.25)); p.nhinRot *= 1 - trong; p.q += 0.16 * xung(ta, 0.78, 1.05) - 0.1 * trong + 0.15 * xung(ta, 4.38, 4.62) + 0.09 * rung(ta, 4.56, 14, 5) + 0.05 * rung(ta, 3.0, 14, 5)
        for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * (ta < 2.5 ? 26 : 21), ta < 2.5 ? -112 : -20], k: 0.5, dai: 60, nghi: false }, trong); if (bay) { p.bong = 1; p.mat = 'vui' } if (ta > 3.9 && ta < 4.4) p.bong = S(((ta - 3.9) / 0.5) * PI)
        // Lọ trượt vào đúng dưới chân lúc mực đang ở trên không, xong việc thì trượt đi.
        const vao = kep((ta - 0.45) / 0.95), ra = kep((ta - 4.02) / 0.75), a = 1 - (1 - vao) ** 3; l.hien = ta > 0.4 && ra < 1 ? 1 : 0; l.nhinRot = 0; l.dx += ((1 - a) * 860 - 860 * ra * ra) / vai.lo.m.s; l.rot += -9 * (1 - vao) * vao * 2 + 3 * rung(ta, 1.3, 12, 5) + 3.5 * rung(ta, V, 17, 3.2) + 2.2 * S(ta * 22) * khoang(ta, 2.1, 2.8, 0.2) + 8 * ra; l.q += 0.12 * xung(ta, V - 0.02, V + 0.2) + 0.05 * rung(ta, V + 0.15, 15, 5) - 0.05 * rung(ta, 3.95, 14, 5)
        dienSot(p, ta, this.T2)
      },
      dung(x) {
        x.D = this.D; const m = x.vai.muc.m, l = x.vai.lo.m, V = this.VAO, s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), cat = DO_CANH.tien.khuat(x, ['muc'], 'M-400-600H1400V1400H-400Z'), c = sotTua(x, this.RA, this.T2, TRANG, DEN), h = x.vai.muc.chuoi[0].m
        m.g.after(h.g); h.g.style.setProperty('--mat', TRANG)
        return (ta, the) => {
          const den = ta >= V + 0.1, p = the.lo, trong = this.cao(ta) < 0; m.g.style.setProperty('--muc', den ? DEN : TRANG); m.g.style.setProperty('--mat', den ? TRANG : DEN); c(ta, the)
          // Miệng lọ phía sau nằm dưới mực, thành lọ phía trước che mực; phần chìm quá miệng thì cắt đi.
          s.innerHTML = p.hien ? `<g transform="matrix(${l.maTran(p).map((v) => v.toFixed(3)).join(' ')})">${E(0, -50, 40, 9, '#8fb3bb') + E(0, -49, 35, 6.6, DEN)}</g>` + tung(ta, this.RA + 0.04, 512, 640, DEN, { n: 7, cao: 150, rong: 330, r: 17, lau: 0.7 }) + tung(ta, 3.95, 512, 640, DEN, { n: 7, cao: 170, rong: 350, r: 17, lau: 0.7 }) : ''
          const [, Y] = l.raSan(p, [0, -46]); cat.setAttribute('d', trong ? `M-400-600H1400V${f(Y)}Q512 ${f(Y + 50)}-400 ${f(Y)}Z` : 'M-400-600H1400V1400H-400Z')
          g.innerHTML = tung(ta, V, 512, 640, DEN, { n: 11, cao: 330, rong: 400, r: 24, lau: 0.95 })
        }
      },
    },
    /* ================= 灰: đen ôm trắng, hoà thành xám, rồi hắt xì ra một đám bụi ================= */
    灰: homMau(DEN, TRANG, XAM, {
      m2: DEN, dien: ['5.6 a mat ngu 0.75', '6.95 a mat vui 1'],
      sau(p, ta) { p.q -= 0.09 * khoang(ta, 5.55, 6.34, 0.35); p.rot -= 5 * khoang(ta, 5.5, 6.36, 0.4); p.q += 0.24 * xung(ta, 6.3, 6.6) + 0.1 * rung(ta, 6.5, 15, 5); if (ta > 6.33 && ta < 6.9) p.mat = 'tron' },
      them(x) { const g = x.el(x.sau, 'g'); return (ta) => { let d = ''; for (let i = 0; i < 20; i++) { const u = (ta - 6.34 - 0.015 * (i % 4)) / (0.72 + 0.2 * S(i * 1.7) ** 2); if (u <= 0 || u >= 1) continue; const h = i % 2 ? 1 : -1, l = 1 - (1 - u) ** 2.6, a = (i * 0.618) % 1, b = (i * 0.377 + 0.1) % 1; d += cham(f(512 + h * (130 + (50 + 165 * a) * l)), f(850 - 200 * b * (1 - 0.35 * a) - 60 * l * (1 - l) + 40 * u * u), f((16 + 27 * l) * (1.1 - 0.5 * a) * kep((1 - u) / 0.6)), i % 3 ? '#a9a59d' : '#c4c0b6') } g.innerHTML = d } },
    }),
    /* ================= 彩: cưỡi cầu vồng lên đỉnh, trượt xuống, người thành sọc bảy màu ================= */
    彩: {
      lon: 3.35, dat: 906, D: 9.2, vai: { muc: { ai: 'muc', x: 176, hoa: { ai: 'mucbaymau', t: 8.8983, giay: 1e-6 }, cuoi: { x: 512 } } },
      dien: ['0.6 muc nhin phai', '1.1 muc mat tron 0.8', '1.95 muc nhin xuong', '2.3 muc nhin phai', '2.75 muc mat vui 1.1', '4.2 muc nhin xuong', '4.6 muc nhin trai', '4.95 muc nhin phai', '5.4 muc nhin ta', '5.65 muc nhay 2 12', '5.7 muc mat vui 1.3', '7.6 muc nhin ta', '7.8 muc mat vui 0.8'],
      R: 350, X0: 512, Y0: 906,
      /** Góc đứng trên cầu vồng (độ): 180 là chân trái, 90 là đỉnh, 0 là chân phải. */
      goc(t) { return t < 1.9 ? tron(128, 90, muot((t - 1.15) / 0.75)) : 90 - 49 * kep((t - 2.6) / 0.85) ** 1.9 - 3 * muot((t - 2.3) / 0.3) + 0 },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, { R, X0, Y0 } = this, a = (this.goc(ta) * PI) / 180, X = X0 + C(a) * (R - 4), Y = Y0 - S(a) * (R - 4), u0 = muot((ta - 0.98) / 0.34), NH = 3.45, u1 = kep((ta - NH) / 0.42), u2 = kep((ta - 4.0) / 0.45), g = tron(0, 90 - this.goc(ta), u0)
        let x = tron(176, X, u0), y = tron(906, Y, u0) - 60 * S(u0 * PI); if (ta >= NH) { x = tron(X, 760, u1); y = tron(Y, 906, u1 * u1) - 70 * S(u1 * PI) } if (ta >= 4.0) { x = tron(760, 512, muot(u2)); y = 906 - 170 * S(u2 * PI) }
        p.dx += (x - m.x) / m.s; p.dy += (y - m.y) / m.s; p.rot += g * (g < 0 ? 0.5 : 0.2) * (1 - u1); p.hien = tron(1, 1.36, muot(u2)); p.dat = ta < 0.95 ? 1 : ta > NH ? kep(1 - (906 - y) / 120) : 0
        p.q += 0.12 * xung(ta, 0.7, 0.98) + 0.14 * xung(ta, 2.35, 2.72) + 0.14 * xung(ta, NH + 0.4, NH + 0.6) + 0.13 * xung(ta, 4.43, 4.65) + 0.07 * rung(ta, 4.6, 14, 5) - 0.06 * khoang(ta, 2.7, 3.5, 0.2)
        const h = khoang(ta, 1.05, 1.9, 0.25) * 0.55 + khoang(ta, 2.65, 3.75, 0.2); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 43, -86 + 5 * S(ta * 13 + phia(t))], k: 0.9, dai: 58, nghi: false }, kep(h))
        const v = khoang(ta, 5.75, 7.4, 0.35); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * (52 + 4 * S(ta * 8)), -78], k: 1, dai: 58, nghi: false }, v); if (ta > this.D - 0.01) { p.dx = (512 - m.x) / m.s; p.dy = 0 }
      },
      dung(x) {
        const m = x.vai.muc.m, h = x.vai.muc.chuoi[0].m, id = maId('bay'), gr = x.el(x.sau, 'linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: -126, y2: 2 }), g = x.el(x.sau, 'g', { fill: 'none', 'stroke-width': 25 }), s = x.el(x.truoc, 'g'), { R, X0, Y0, D } = this
        BAY.forEach((c, i) => { for (const k of [i, i + 1]) el(gr, 'stop', { offset: (k / 7).toFixed(4), 'stop-color': c }) }); h.g.style.setProperty('--muc', `url(#${id})`)
        const dai = BAY.map((c, i) => x.el(g, 'path', { stroke: c })), a = son(x, 'muc', [{ t: 2.7, giay: 0.95, mau: `url(#${id})`, huong: 2, day: 0 }])
        return (ta) => {
          a(ta); const u = tron(0, 180, kep((ta - 0.7) / 1.1) ** 0.9 * 1.1), v = 180 * muot((ta - D + 0.55) / 0.45)
          dai.forEach((e, i) => { const r = R - 12.5 - i * 24, t0 = kep(180 - v, 0.01, 180), t1 = kep(180 - (u - i * 2.2), 0, 180); if (t0 - t1 < 0.2) return e.setAttribute('d', ''); const P = (d) => `${f(X0 + C((d * PI) / 180) * r)} ${f(Y0 - S((d * PI) / 180) * r)}`; e.setAttribute('d', `M${P(t0)}A${r} ${r} 0 0 1 ${P(t1)}`) })
          s.innerHTML = [[250, 420, 4.6], [800, 360, 5.1], [690, 250, 5.8], [330, 270, 6.4]].map(([X, Y, t]) => DO_CANH.sao(X, Y, 34 * xung(ta, t, t + 0.8), TRANG)).join('')
        }
      },
    },
    /* ================= 颜: bảng pha màu có mắt, mực chấm từng đốm rồi quệt thành sáu vệt ================= */
    颜: {
      lon: 3.7, dat: 908, D: 10.4, vai: { bang: { ai: 'bangpha', x: 330, y: 900, lon: 0.92 }, muc: { x: 800, the: { T: 'cam' } } }, T1: 1.15, BUOC: 1.05,
      dien: ['0.8 muc nhin bang', '0.9 bang nhin muc', '7.7 muc nhin ta', '7.7 bang nhin len', '8 muc mat vui 1.2', '8.4 bang nhin ta', '8.5 bang mat vui 1.2', '8 muc nhay 1 12'],
      /** Đầu cọ ở giây t: { p: chỗ, mau, quet: vệt thứ i đã kéo tới đâu }. */
      co(t, V) {
        const B = this.BUOC, w = (t - this.T1) / B, i = Math.floor(w), s = (w - i) * B, nghi = [628, 486]; if (w < 0) return { p: nghi, i: -1 }; if (i >= 6) { const u = muot((t - this.T1 - 6 * B) / 0.4), q = VET(5, 1); return { p: [tron(q[0], nghi[0], u), tron(q[1], nghi[1], u)], i: 5, s: 9 } }
        const truoc = i ? VET(i - 1, 1) : nghi, d = V[i], a = VET(i, 0), cong = (P, Q, u, h) => [tron(P[0], Q[0], u), tron(P[1], Q[1], u) - h * S(u * PI)]
        if (s < 0.3) return { p: cong(truoc, d, muot(s / 0.3), 40), i, s }; if (s < 0.44) return { p: [d[0] + 5 * S((s - 0.3) * 45), d[1]], i, s, cham: 1 }; if (s < 0.68) return { p: cong(d, a, muot((s - 0.44) / 0.24), 30), i, s }
        return { p: VET(i, muot((s - 0.68) / 0.3)), i, s }
      },
      dom: (v) => DOM.map(([x, y]) => v.m.raSan(v.m.the(), [x, y])),
      sua(the, ta, vai) {
        const p = the.muc, b = the.bang; b.nhinRot = 0; b.dat = 0.9; b.rot += 1.2 * S(ta * 1.5); const V = this.dom(vai.bang), q = this.co(ta, V), k = len(ta, 0.4, 0.4) * (1 - len(ta, 9.7, 0.35)); this.q = q
        const z = q.i < 0 ? 0 : q.i ? 1 - (q.s === 9 ? muot((ta - this.T1 - 6 * this.BUOC) / 0.4) : 0) : muot(q.s / 0.3), T = [q.p[0] + tron(18, tron(92, -34, kep((q.p[0] - 560) / 320)), z), q.p[1] + tron(116, tron(74, 112, kep((q.p[0] - 560) / 320)), z)]; tayToi(vai, the, 'muc', 'T', T, k, { k: 0.5 }); p.rot -= 4 * khoang(ta, 1.2, 7.4, 0.4); b.q += q.cham ? 0.035 * S(((q.s - 0.3) / 0.14) * PI) : 0
        if (ta > 1.1 && ta < 7.6) { const dx = q.p[0] - 800, dy = q.p[1] - 700, d = Math.hypot(dx, dy); p.gx = dx / d; p.gy = dy / d; const ex = q.p[0] - 330, ey = q.p[1] - 700, l = Math.max(160, Math.hypot(ex, ey)); b.gx = ex / l; b.gy = ey / l }
      },
      dung(x) {
        const v = x.el(x.sau, 'g', { fill: 'none', 'stroke-linecap': 'round' }), g = x.el(x.truoc, 'g'), vet = SAU.map((c) => x.el(v, 'path', { stroke: c, 'stroke-width': 68 })), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          const q = this.q, h = kep(hien) * (1 - len(ta, 9.7, 0.3)), [X, Y] = q.p, [hx, hy] = m.raSan(the.muc, the.muc.tay.T.c), g0 = (Math.atan2(hy - Y, hx - X) * 180) / PI, mau = q.i < 0 || (q.s < 0.3 && !q.i) ? '#e9dcc0' : SAU[q.s < 0.32 ? q.i - 1 : q.i]
          vet.forEach((e, i) => { const u = i < q.i ? 1 : i === q.i ? muot((q.s - 0.68) / 0.3) : 0, k = 1 - len(ta, 9.75 + i * 0.03, 0.3); e.style.display = u > 0.01 && k > 0.01 ? '' : 'none'; const A = VET(i, 0), B = VET(i, u * k), Mi = VET(i, (u * k) / 2); e.setAttribute('d', `M${f(A[0])} ${f(A[1])}Q${f(Mi[0] + (Mi[0] - (A[0] + B[0]) / 2))} ${f(Mi[1] + (Mi[1] - (A[1] + B[1]) / 2))} ${f(B[0])} ${f(B[1])}`) })
          g.style.display = h > 0.02 ? '' : 'none'; g.innerHTML = `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g0)}) scale(${f(h * 100) / 100})">${vach('M66 0L214 0', '#c8923f', 13) + vach('M52 0L78 0', '#aab2b3', 24) + mien('M0 0C10-17 34-22 56-14L56 14C34 22 10 17 0 0Z', '#5b4030') + mien('M-4 0C6-17 22-21 38-18C32-6 33 6 38 18C22 21 6 17-4 0Z', mau)}</g>`
        }
      },
    },
    /* ================= 青: lam ôm lá, hoà thành một con xanh ngả lục ================= */
    青: homMau(LAM, LA, THANH, {
      // Hai tay cong lên thành hình trái tim trên đầu: hai đứa giờ là một.
      sau(p, ta) { const o = khoang(ta, 5.4, 7.5, 0.55); p.tim = o; if (o > 0.5) p.mat = 'vui'; p.rot += 3.4 * S((ta - 5.5) * 3.4) * o; if (o > 0) for (const t of ['T', 'P']) p.tay[t] = { c: [phia(t) * 16, -38], k: 0.1, dai: 1, nghi: false } },
      them: (x) => {
        const m = x.vai.a.m, w = rongTay(3.7, 2.7, 2.5), DICH = [[21, -38], [64, -60], [62, -154], [28, -153], [11, -152], [3, -143], [1.5, -131]], e = [-1, 1].map(() => el(m.ink, 'path'))
        return (ta, the) => {
          const o = the.a.tim ?? 0; e.forEach((g, i) => {
            g.style.display = o > 0 ? '' : 'none'; if (o <= 0) return
            // Tay đang buông (đường cong bậc hai, tách làm hai khúc) biến dần thành nửa trái tim.
            const s = i ? 1 : -1, c = [40 + s * S(ta * 1.4 + s + m.ph) * 1.2, -14], dx = c[0] - 21, dy = 24, d = Math.hypot(dx, dy), q = Math.sqrt(44 * 44 - d * d) / 2 * 1.35, b = [(21 + c[0]) / 2 + (dy / d) * q, -26 - (dx / d) * q], g1 = (P, Q, u) => [tron(P[0], Q[0], u), tron(P[1], Q[1], u)]
            const a = [21, -38], ab = g1(a, b, 0.5), bc = g1(b, c, 0.5), gi = g1(ab, bc, 0.5), GOC = [a, g1(a, ab, 2 / 3), g1(gi, ab, 2 / 3), gi, g1(gi, bc, 2 / 3), g1(c, bc, 2 / 3), c], K = GOC.map((P, k) => g1(P, DICH[k], o)), L = [], R = []; let x0, y0, tx, ty
            for (let k = 0; k <= 22; k++) { const z = k / 22, n = z < 0.5 ? 0 : 3, u = Math.min(1, z * 2 - (n ? 1 : 0)), v = 1 - u, [A, B, C1, D1] = K.slice(n, n + 4), P = (j) => v * v * v * A[j] + 3 * v * v * u * B[j] + 3 * v * u * u * C1[j] + u * u * u * D1[j], T = (j) => v * v * (B[j] - A[j]) + 2 * v * u * (C1[j] - B[j]) + u * u * (D1[j] - C1[j]); x0 = P(0); y0 = P(1); tx = T(0); ty = T(1); const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l; const r = w(z); L.push([s * (x0 - ty * r), y0 + tx * r]); R.unshift([s * (x0 + ty * r), y0 - tx * r]) }
            const r = w(1), mui = [-0.7, 0, 0.7].map((k) => [s * (x0 + (tx * C(k * 1.5) + ty * S(k * 1.5)) * r), y0 + (ty * C(k * 1.5) - tx * S(k * 1.5)) * r]); g.setAttribute('d', outline([...L, ...mui, ...R]))
          })
        }
      },
    }),
    /* ================= 色: đứng yên, sáu màu lần lượt quét từ đầu xuống ================= */
    色: {
      lon: LON, dat: DAT, D: 8.2, vai: { muc: vaiMuc(TIM, 8.2) }, BUOC: 1, dien: ['7.05 muc nhin trai', '7.35 muc nhin phai', '7.65 muc nhin ta'],
      sua(the, ta) {
        const p = the.muc, i = Math.floor(ta - 1), s = ta - 1 - i; lechCuoi(p, ta); p.nhinRot = 0
        if (i >= 0 && i < 6) { p.gy = tron(-0.9, 1, muot((s - 0.05) / 0.6)) * kep((1 - s) / 0.2); p.q += 0.05 * xung(s, 0, 0.3) + 0.04 * rung(s, 0.25, 16, 6); p.nham = Math.max(p.nham, xung(s, 0.24, 0.42)) } else if (ta < 1) p.gy = -0.9 * muot((ta - 0.6) / 0.3)
      },
      dung(x) { x.D = this.D; return son(x, 'muc', SAU.map((mau, i) => ({ t: 1 + i, giay: 0.92, mau, mat: mau === VANG ? DEN : TRANG, day: 3 }))) },
    },
  })
}
