/* ĐỘNG TỪ · Quần áo: 挂 夹 穿 戴 脱 披 织 编 补 染 晒 裁 试 缩 量   (giao-viec-11.md, V12)
   Dùng chung được:
     DO_CANH.dayPhoi(cha, { x0, x1, y, dat, vong })   dây phơi hai cọc gỗ. Trả về { Y(X, trĩu, xm), ve(hien, trĩu, xm, rung) }: Y là độ cao của dây tại X, trĩu là chỗ xm võng thêm bao nhiêu.
     DO_CANH.macAo(x, ten, KIEU_AO.bong)              áo dài tay mặc trên người vai ten (dáng mucmacao), ống tay ôm đúng cánh tay. Xem chú thích tại chỗ.
     DO_CANH.aoRoi(KIEU_AO.khoac, o, [hất trái, hất phải], t)   cũng cái áo ấy khi không ai mặc, cổ áo ở (0, T).
     NHAN_VAT: mucmacao (mực mắt cao để mặc áo), thomay (thợ may, thước dây trên cổ), emtoc (em gái xoã tóc, chưa có bím), kepgo (kẹp gỗ), aova (áo rách có mắt), aolenco (áo len xanh ngọc), aophoi (áo sọc phơi dây). */
{
  const { goc, sao, tho, theo, hinhKeo } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin } = DO_CANH.tien, { toe, duongDut } = DO_CANH.dt, { ao2, doiDang, khoa } = DO_CANH.may
  const SAN = '#d3c5a6', SAN_DAM = '#b8a883', GO = '#a8703c', GO_DAM = '#7d4f28', GO_NHAT = '#d9a35c', DO_DAM = '#a32c22', THEP = '#8d999c'
  const ghi = (g, s) => { if (g.s !== s) { g.s = s; g.innerHTML = s } }
  const san = (x, y = 800, mau = SAN) => { const e = el(x.sau, 'path', { d: `M-20 ${y}Q512 ${y - 6} 1044 ${y}V1050H-20Z`, fill: mau }); for (const v of Object.values(x.vai)) v.m.g.style.setProperty('--bong', SAN_DAM); return (h) => e.setAttribute('transform', `translate(0 ${f((1060 - y) * (1 - kep(h)))})`) }
  const dat = (s, X, Y, g = 0, kx = 1, ky = kx) => `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(${kx.toFixed(3)} ${ky.toFixed(3)})">${s}</g>`
  /** Đặt vật sao cho điểm q (toạ độ riêng) nằm đúng [X, Y] trên sân, cả vật nghiêng g độ. */
  const neo = (m, p, q, [X, Y], g) => { if (g !== undefined) { p.rot = g; p.nhinRot = 0 } const [a, b] = m.raSan(p, q); p.dx += (X - a) / m.s; p.dy += (Y - b) / m.s }
  const quay = ([x, y], g, [p, q] = [0, 0]) => { const a = (g * PI) / 180, c = C(a), s = S(a), u = x - p, v = y - q; return [p + u * c - v * s, q + u * s + v * c] }
  const vienMat = (s, x, y, r, nh) => (nh ? vach(`M${f(s * x - 4.5)} ${y}q4.500 4.500 9 0`, M.trang, 2.6) : cham(s * x, y, f(r), M.trang))
  /** Giấu cánh tay vào trong áo. */
  const giau = (p, t) => { p.tay[t] = { c: [phia(t) * 20, -40], k: 0.1, dai: 1, nghi: false } }
  const nhomTruoc = (moc) => { const g = document.createElementNS(NS, 'g'); moc.before(g); return g }, nhomSau = (moc) => { const g = document.createElementNS(NS, 'g'); moc.after(g); return g }

  /* ================= Dây phơi hai cọc ================= */
  DO_CANH.dayPhoi = (cha, { x0 = 92, x1 = 932, y = 262, dat: Y0 = 880, vong = 26 } = {}) => {
    const coc = [x0, x1].map((X, i) => { const g = el(cha, 'g'); g.innerHTML = E(0, 3, 52, 9, SAN_DAM) + mien(goc([[-13, y - Y0 - 40, 6], [12, y - Y0 - 42, 6], [14, 2, 4], [-15, 2, 4]]), GO) + vach(`M${i ? 4 : -4} ${y - Y0 + 60}V${y - Y0 + 210}M${i ? -5 : 5} -230V-90`, '#8d5c30', 4.5) + mien(goc([[-46, y - Y0 - 16, 6], [46, y - Y0 - 18, 6], [46, y - Y0 + 2, 6], [-46, y - Y0 + 4, 6]]), GO_DAM); return [g, X] }), day = el(cha, 'path', { fill: 'none', stroke: '#f4ecd8', 'stroke-width': 8, 'stroke-linecap': 'round' }), nut = el(cha, 'g')
    const Y = (X, triu = 0, xm = 512) => { const u = kep((X - x0) / (x1 - x0)), um = (xm - x0) / (x1 - x0); return y - 8 + vong * 4 * u * (1 - u) + triu * (u < um ? S((u / um) * PI / 2) : S(((1 - u) / (1 - um)) * PI / 2)) }
    return { Y, coc: coc.map((c) => c[0]), ve(hien, triu = 0, xm = 512, r = 0) {
      const h = kep(hien, 0, 1.06); for (const [g, X] of coc) { g.style.display = h > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(${X} ${Y0}) scale(1 ${f(h * 1000) / 1000})`) }
      const k = kep((hien - 0.6) / 0.4), n = 28; let d = ''; for (let i = 0; i <= n; i++) { const X = tron(x0, x1, i / n); d += `${i ? 'L' : 'M'}${f(X)} ${f(Y0 + (Y(X, triu, xm) + r * S((i / n) * PI * 3) - Y0) * h)}` } day.setAttribute('d', d); day.style.opacity = f(k * 100) / 100
      ghi(nut, k > 0.02 ? [x0, x1].map((X) => mien(goc([[X - 17, y - 16, 5], [X + 17, y - 16, 5], [X + 17, y, 5], [X - 17, y, 5]]), '#f4ecd8', `opacity="${f(k * 100) / 100}"`)).join('') : '')
    } }
  }

  /* ================= Áo mặc trên người =================
     macAo(x, ten, K) trả về ve(ta, p, o): vẽ áo theo tư thế p. o bỏ trống là không có áo.
     o: T mép cổ, B gấu (toạ độ riêng), ws nửa vai, wh nửa gấu, cn nửa cổ, sau cổ khoét sâu, trum: 1 là áo đang trùm trước mặt,
        tay: { T: u, P: u } cánh tay đã xỏ vào ống tới đâu (0 ống rỗng thõng xuống), vay: [T, P] ống rỗng hất ra ngoài bao nhiêu, dai: ống thừa ra quá bàn tay (đơn vị), ngan: ống hụt còn mấy phần, rong: [bề dày đầu, cuối], tf: transform thêm cho cả áo. */
  const KIEU_AO = {
    bong: { mau: M.son, dam: DO_DAM, ong: '#bb3429', vien: M.kem, phong: 5.5, rong: [9, 8.4], net: 1 },
    /** Áo khoác chàm mở cúc, ve áo gấp, ba cúc vàng. ho: vạt mở rộng bao nhiêu. */
    khoac: { mau: M.cham, dam: M.chamDam, ong: '#294c74', rong: [7.6, 7.6], hoa: ({ T, B, cn, sau, ho = 9 }) => mien(`M${-cn} ${f(T - 1)}Q${f(-cn * 0.6)} ${f(T + sau)} -2 ${f(T + sau + 9)}L${f(-ho)} ${f(B + 4)}H${f(ho)}L2 ${f(T + sau + 9)}Q${f(cn * 0.6)} ${f(T + sau)} ${cn} ${f(T - 1)}Z`, ho > 5 ? M.muc : M.chamDam) + doi(() => mien(goc([[cn - 1, T - 2, 2], [cn + 8, T + 5, 3], [cn + 1, T + 15, 3], [2.5, T + sau + 11, 1], [cn * 0.62, T + sau - 2, 3]]), '#4a78a8')) + [0.52, 0.72, 0.9].map((u) => cham(f(tron(3, ho, u) + 5), f(tron(T + 10, B, u)), 2.3, M.nghe)).join('') + vach(`M${f(ho + 13)} ${f(tron(T, B, 0.72))}h11M${f(-ho - 13)} ${f(tron(T, B, 0.72))}h-11`, M.chamDam, 2.4) },
    /** Ba cái áo của chữ 试: rộng thùng thình, chật cứng (cang: khe cúc căng, bat: cúc đã bật), vừa khít. */
    thung: { mau: M.lam, dam: '#41729a', ong: '#4f83ab', vien: M.trang, rong: [12, 13], gau: 3.4, co: 4.4, dayCuff: 3.4, hoa: ({ T, B, ws, wh }) => { const y = tron(T, B, 0.55), w = tron(ws, wh, 0.55) + 1; return vach(`M${f(-w)} ${f(y)}Q0 ${f(y + 6)} ${f(w)} ${f(y)}M${f(-w * 0.3)} ${f(y + 12)}Q${f(-w * 0.36)} ${f(B - 8)} ${f(-w * 0.42)} ${f(B - 1)}M${f(w * 0.36)} ${f(y + 11)}Q${f(w * 0.4)} ${f(B - 8)} ${f(w * 0.5)} ${f(B - 1)}`, '#41729a', 2.6) } },
    chat: { mau: M.nghe, dam: '#b97f22', ong: '#cf9128', vien: '#b97f22', rong: [6.6, 6], gau: 2, co: 2.6, dayCuff: 2.4, hoa: ({ T, B, sau, bat = 0, cang = 0 }) => { const y0 = T + sau + 1, y1 = B + 2, g = (y0 + y1) / 2, w = 2.6 * cang; return (bat ? mien(`M0 ${f(y0 - 1)}Q${f(9 * bat)} ${f(g)} ${f(5 * bat)} ${f(y1)}H${f(-5 * bat)}Q${f(-9 * bat)} ${f(g)} 0 ${f(y0 - 1)}Z`, M.muc) : mien(`M0 ${f(y0)}Q${f(w)} ${f((y0 + g) / 2)} 0 ${f(g)}Q${f(w)} ${f((g + y1) / 2)} 0 ${f(y1)}Q${f(-w)} ${f((g + y1) / 2)} 0 ${f(g)}Q${f(-w)} ${f((y0 + g) / 2)} 0 ${f(y0)}Z`, M.muc)) + vach(`M${f(-7 - 9 * bat)} ${f(g)}l-13-3M${f(7 + 9 * bat)} ${f(g)}l13-3M${f(-6 - 9 * bat)} ${f(g + 5)}l-12 3M${f(6 + 9 * bat)} ${f(g + 5)}l12 3`, '#b97f22', 1.7) + (bat ? '' : cham(0, f(g), 2.8, M.trang)) } },
    vua: { mau: M.son, dam: DO_DAM, ong: '#bb3429', vien: M.trang, rong: [7, 6.8], gau: 3.4, co: 4.4, dayCuff: 3.4, hoa: ({ T, B, ws, wh }) => { const y = tron(T, B, 0.6), w = tron(ws, wh, 0.6) + 1.5; return vach(`M${f(-w)} ${f(y)}Q0 ${f(y + 6)} ${f(w)} ${f(y)}`, M.trang, 5, 'style="stroke-linecap:butt"') } },
  }
  const dangAo = ({ T = -53, B = -10, ws = 33, wh = 43, cn = 15, sau: s = 14, ph = 0 }) => {
    const P = [[cn, T, 0.3], [ws - 3, T + 2.5, 0.6]], n = 3; if (ph) for (let i = 0; i < n; i++) { const y = (u) => tron(T + 6, B - 2, (i + u) / n), w = (u) => tron(ws, wh, (i + u) / n); P.push([w(0.5) + ph, y(0.5), 1]); if (i < n - 1) P.push([w(1) + ph * 0.25, y(1), 0.35]) } else P.push([ws + 3, T + 9, 0.8], [tron(ws, wh, 0.55) + 1, tron(T, B, 0.6), 1])
    P.push([wh, B - 1, 0.4], [wh * 0.5, B + 2.4, 1]); return outline([...P, [0, B + 3, 1], ...P.map(([x, y, k]) => [-x + 0.5, y - 0.4, k]).reverse(), [0, T + s, 1]])
  }
  const duongTay = (m, p, k, t) => { // y hệt cách Muc.ve uốn cánh tay
    const s = phia(k), q = p.tay[k], va = m.d.vai ?? [21, -38], a = [s * va[0] * m.w, va[1]], c = [q.c[0], q.c[1]]; if (q.nghi !== false && Math.abs(c[1] + 14) < 6) c[0] += S(t * 1.4 + s + m.ph) * 1.2
    const dx = c[0] - a[0], dy = c[1] - a[1], d = Math.hypot(dx, dy) || 1, L = Math.max(q.dai ?? 44, d * 1.045), cung = Math.sqrt(L * L - d * d) / 2; let nx = -dy / d, ny = dx / d; if (nx * s + ny * 0.3 < 0) { nx = -nx; ny = -ny }
    return [a, [(a[0] + c[0]) / 2 + nx * cung * 1.35 * (q.k ?? 1) + (q.tre ?? 0), (a[1] + c[1]) / 2 + ny * cung * 1.35 * (q.k ?? 1)], c]
  }
  const doDai = (a, b, c) => (Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.hypot(c[0] - b[0], c[1] - b[1]) + Math.hypot(c[0] - a[0], c[1] - a[1])) / 2, pha2 = (a, b, u) => [tron(a[0], b[0], u), tron(a[1], b[1], u)]
  /** Một ống tay theo ba điểm a, b, c. t1: cắt ở đâu trên đường ấy (1 là hết). */
  const ongTay = (K, a, b, c, t1, [r0, r1] = K.rong) => { const { dam, ong, vien, net } = K, L = doDai(a, b, c) || 1, r = (i) => tron(r0, r1, kep(i / t1)) * (K.phong ? 1 + 0.1 * S((i / t1) * PI * 2 - 0.6) : 1), cuoi = Math.min((K.dayCuff ?? 5) / L, 0.2)
    return cham(f(a[0]), f(a[1]), r0, ong) + mien(khucTua(a, b, c, r, 0, t1, 1), ong) + (net ? mien(khucTua(a, b, c, (i) => r(i) * 0.98, t1 * 0.52, t1 * 0.52 + 1.8 / L, 1), dam) : '') + (vien ? mien(khucTua(a, b, c, () => r1 + 1, t1 - cuoi, t1 + 1.5 / L, 1), vien, `stroke="${vien}" stroke-width="1.6" stroke-linejoin="round"`) : '') }
  const thanAo = (K, q) => { const { T, B, ws, wh, cn } = q, { mau, dam, vien, net } = K; return mien(dangAo(q), mau) + (net ? [1, 2].map((i) => { const y = tron(T + 6, B - 2, i / 3), w = tron(ws, wh, i / 3) + 0.5; return vach(`M${f(-w)} ${f(y)}Q0 ${f(y + 5.5)} ${f(w)} ${f(y)}`, dam, 2) }).join('') : '') + (K.hoa?.(q) ?? '') + (vien ? vach(`M${f(-wh + 1.5)} ${f(B - 1.5)}Q0 ${f(B + 5)} ${f(wh - 1.5)} ${f(B - 1.5)}`, vien, K.gau ?? 6) + vach(`M${f(-cn - 1)} ${f(T + 0.5)}Q0 ${f(T + q.sau * 2)} ${f(cn + 1)} ${f(T + 0.5)}`, vien, K.co ?? 6) : '') }
  /** Ba điểm của ống tay rỗng thõng xuống bên s. */
  const ongRong = (s, { T, ws, dt = 38 }, v = 0, lac = 0) => [[s * (ws - 6), T + 12], [s * (ws + 13 + v * 0.3), T + 12 + dt * 0.37], [s * (ws + 13 + v), T + 12 + dt - Math.abs(v) * 0.5 + lac]]
  /** Cả cái áo không người mặc (treo móc, cầm tay): chuỗi SVG, cổ áo ở (0, T). */
  const aoRoi = (K, o = {}, vay = [0, 0], t = 0) => { const q = { T: -53, B: -10, ws: 33, wh: 43, cn: 15, sau: 14, ph: K.phong ?? 0, ...o }; return E(0, q.T + 1, q.cn + 1, 5, K.dam) + thanAo(K, q) + [-1, 1].map((s, i) => ongTay(K, ...ongRong(s, q, vay[i], S(t * 5 + s) * 0.8), 1, o.rong)).join('') }
  const macAo = (x, ten, K) => {
    const m = x.vai[ten].m, gs = el(m.gSau, 'g'), gt = el(m.gThan, 'g'), gd = nhomTruoc(m.gMat), gc = nhomSau(m.tayTr), all = [gs, gt, gd, gc]
    return (ta, p, o, K1 = K) => {
      for (const g of all) g.style.display = o ? '' : 'none'; if (!o) { for (const t in m.tay) m.tay[t].g.style.display = ''; return }
      const q = { T: -53, B: -10, ws: 33, wh: 43, cn: 15, sau: 14, ph: K1.phong ?? 0, ...o }, { T, cn } = q, cha = o.trum ? m.gTruoc : m.gThan; if (gt.parentNode !== cha) cha.append(gt)
      for (const g of all) g.setAttribute('transform', o.tf ?? '')
      ghi(gt, thanAo(K1, q)); ghi(gs, E(0, T + 1, cn + 1, 5, K1.dam))
      const lop = { d: '', c: '' }
      for (const [t, s] of [['T', -1], ['P', 1]]) {
        const u = kep(o.tay?.[t] ?? 1); m.tay[t].g.style.display = u < 0.03 ? 'none' : ''; const A = duongTay(m, p, t, ta), [a0, b0, c0] = ongRong(s, q, (o.vay ?? [0, 0])[s > 0 ? 1 : 0], S(ta * 5 + s) * 1.2), C2 = o.dai ? [A[2][0] + s * 3, A[2][1] + o.dai + S(ta * 4 + s) * 1.5] : A[2]
        const a = pha2(a0, [A[0][0], Math.max(A[0][1], T + 9)], u), b = pha2(b0, A[1], u), c = pha2(c0, C2, u), L = doDai(a, b, c) || 1, toi = o.dai ? 1 : tron(1, kep(1 - (p.tay[t].tr ? 19 : 13) / L, 0.3, 1), u)
        lop[p.tay[t].tr ? 'c' : 'd'] += ongTay(K1, a, b, c, o.ngan ? toi * o.ngan : toi, o.rong)
      }
      ghi(gd, lop.d); ghi(gc, lop.c)
    }
  }
  Object.assign(DO_CANH, { macAo, KIEU_AO, aoRoi })
  NHAN_VAT.mucmacao = { ten: 'Mực mặc áo', cao: 0.94, than: { w: 1, h: 1, seed: 7 }, mat: { y: -66, x: 13, to: 1.4 }, vai: [24, -43], tayTruoc: 1, mon: () => [] }

  /* ================= 穿 脱: cùng mực, cùng áo bông đỏ, cùng cái ghế đẩu ================= */
  const XM = 384, YM = 886, LM = 4.9, XG = 812, YG = 722, MAC = { T: -53, B: -10 }
  const gheDau = (h) => (h < 0.02 ? '' : dat(E(0, 4, 118, 15, SAN_DAM) + vach('M-66-140L-82-4M66-140L82-4', GO_DAM, 19) + vach('M-74-62H74', GO_DAM, 11) + hop(-104, -164, 104, -136, 12, GO) + vach('M-84-139H84', GO_DAM, 5), XG, 886, 0, 0.7 + 0.3 * h, h))
  /** Áo từ trên người (0) ra tới ghế (1): cả áo co lại thành một nắm nằm trên mặt ghế. cao: nảy lên giữa đường. */
  const raGhe = (m, p, u, tam, cao, [kx, ky] = [0.56, 0.5], g = 0) => { if (u <= 0) return ''; const [a, b] = m.vaoRieng(p, [XG, YG]), w = kep(u), X = tron(0, a, w), Y = tron(0, b - 11 - tam, w) - cao * 4 * w * (1 - w); return `translate(${f(X)} ${f(Y + tam)}) rotate(${f(tron(0, g, w))}) scale(${tron(1, kx, w).toFixed(3)} ${tron(1, ky, w).toFixed(3)}) translate(0 ${f(-tam)})` }
  const khungAo = { lon: LM, dat: YM }
  const POC = 2.95
  Object.assign(CANH, {
    穿: {
      ...khungAo, D: 9.2, vai: { muc: { ai: 'mucmacao', x: XM, them: ['mieng -52:1 0.3 luon 1.05 0 3.0 hau 3.4 0 6.35 cuoito 8.9 0'] } },
      dien: ['0.15 muc mat lo 0.75', '0.4 muc nhin phai', '1.05 muc nhin len', '2.4 muc nhin ta', '2.95 muc mat tron 0.65', '3.7 muc nhin trai', '4.2 muc nhin phai', '4.75 muc nhin xuong', '6.2 muc nhin ta', '6.3 muc mat vui 2.4'],
      ao(ta, m, p) {
        const T = khoa(ta, [[1.15, -160], [1.58, -120], [1.95, -120], [2.1, -115], [2.3, -121], [2.5, -121], [2.62, -113], [2.8, -123], [POC, -121], [POC + 0.12, -47], [POC + 0.26, -55], [POC + 0.4, -53]]), B = khoa(ta, [[1.15, -104], [1.58, -48], [2.8, -46], [POC, -40], [POC + 0.12, -5], [POC + 0.26, -11], [POC + 0.4, -10]])
        const lay = 1 - muot((ta - 0.78) / 0.36), w = khoang(ta, 1.6, POC, 0.15), sang = S((ta - 1.6) * 8.2) * w
        return { T, B, trum: ta < POC + 0.05 ? 1 : 0, ws: tron(33, 37, w) + 0.8 * sang, wh: tron(43, 39, khoang(ta, 0, POC + 0.05, 0.1)), sau: 11, tay: { T: len(ta, 3.42, 0.3), P: len(ta, 3.98, 0.3) }, vay: [14 * w * (1 + sang), 14 * w * (1 - sang)].map((v) => v + 34 * xung(ta, POC, POC + 0.45)), tf: raGhe(m, p, lay, (T + B) / 2, 30) }
      },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; p.nhinRot *= 0.5
        // Run vì lạnh, với tay lấy áo trên ghế.
        const lanh = khoang(ta, 0.1, 0.85, 0.15); p.dx += 0.7 * S(ta * 46) * lanh; p.q += 0.03 * lanh
        const voi = khoang(ta, 0.42, 1.0, 0.24); p.rot += 5 * voi; tayToi(vai, the, 'muc', 'P', [XG - 70, YG - 34], voi, { k: 0.4 })
        // Trùm áo, giật qua giật lại.
        const w = khoang(ta, 1.6, POC, 0.15), n = S((ta - 1.6) * 8.2) * w, q = khoang(ta, 0.92, POC + 0.04, 0.16), a = this.ao(ta, m, p); p.rot += 6 * n; p.dx += 2.5 * n; p.q += 0.07 * Math.max(0, S((ta - 1.6) * 16.4)) * w - 0.05 * xung(ta, 1.05, 1.6)
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (39 + s * 2 * n), a.B - 5 + s * 7 * n], k: 0.8, dai: 46, tr: 1, nghi: false }, q)
        if (w) p.chan = (i, c) => [c[0], c[1] - 5 * Math.max(0, S((ta - 1.6) * 16.4 + (i % 2) * PI)) * w]
        // Póc! Đầu bật ra, tay còn nằm trong áo; tay trái chui ra, tay phải chui ra.
        p.q -= 0.16 * xung(ta, POC, POC + 0.22); p.q += 0.09 * rung(ta, POC + 0.2, 18, 6); if (ta > POC + 0.02) p.dy -= 7 * xung(ta, POC, POC + 0.3)
        for (const [t, s, t0] of [['T', -1, 3.42], ['P', 1, 3.98]]) if (ta > POC + 0.03 && ta < t0 + 0.75) { const b = { c: [s * 61, -84], k: 0.6, dai: 56, nghi: false }, cu = p.tay[t]; giau(p, t); p.tay[t] = phaTay(p.tay[t], b, nay((ta - t0) / 0.34)); p.tay[t] = phaTay(p.tay[t], cu, muot((ta - t0 - 0.42) / 0.33)); p.rot += s * 4 * xung(ta, t0, t0 + 0.6) }
        // Vuốt áo cho phẳng, hai lượt từ ngực xuống gấu.
        const v = khoang(ta, 4.85, 6.15, 0.2), u = kep(((ta - 4.95) / 0.58) % 1), y = tron(-43, -15, ta < 4.95 ? 0 : muot(kep(u / 0.75))); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (17 + 5 * u), y], k: 1.2, dai: 54, tr: 1, nghi: false }, v)
        // Chống nạnh, ưỡn ngực khoe áo.
        const kh = khoang(ta, 6.3, D - 0.15, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 41, -25], k: 1.65, dai: 60, nghi: false }, kh); p.q -= 0.035 * kh; p.rot += 3.2 * S((ta - 6.3) * 3.4) * kh
      },
      dung(x) {
        const s1 = san(x), ghe = el(x.sau, 'g'), ve = macAo(x, 'muc', KIEU_AO.bong), g = el(x.truoc, 'g'), m = x.vai.muc.m, D = this.D
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc; s1(hien); ghi(ghe, gheDau(kep(hien, 0, 1.08))); const o = this.ao(ta, m, tho(m, p, ta, D)), an = kep(nay((ta - 0.3) / 0.35), 0, 1.1) * kep((D - 0.05 - ta) / 0.25)
          if (an < 1 && ta < 2) o.tf += ` translate(0 -104) scale(${an.toFixed(3)}) translate(0 104)`; if (an < 1 && ta > 2) o.tf = `translate(0 -30) scale(${an.toFixed(3)}) translate(0 30)`
          ve(ta, p, an > 0.01 ? o : null)
          const [X, Y] = m.raSan(p, [0, -92]); let d = toe(X, Y, (ta - POC - 0.06) / 0.36, { n: 9, r: 175, d: 80, w: 15, g0: 180, g1: 360 }); for (const [t0, s] of [[3.6, -1], [4.16, 1]]) { const [a, b] = m.raSan(p, [s * 62, -88]); d += toe(a, b, (ta - t0) / 0.3, { n: 5, r: 34, d: 40, w: 10, g0: s > 0 ? -100 : 100, g1: s > 0 ? 30 : 280 }) }
          for (const [a, px, py, r] of [[6.5, 38, -44, 40], [6.95, -44, -20, 46], [7.5, 44, -16, 34], [8, -34, -48, 38]]) { const w = xung(ta, a, a + 0.8), [A, B] = m.raSan(p, [px, py]); if (w) d += sao(A, B, r * w, M.trang) } ghi(g, d)
        }
      },
    },
    脱: {
      ...khungAo, D: 9.6, NEM: [1.2, 2.15, 3.72],
      vai: { nang: { ai: 'mattroigat', x: 176, y: 236, lon: 0.38, rieng: 1 }, muc: { ai: 'mucmacao', x: XM, them: ['mohoi 0.35 4.1 ban', 'mohoi 0.35 3.9', 'maHong 0.3 4.8', 'mieng -52:1 0.35 luoi 1.0 bi 1.5 luoi 1.9 bi 2.7 0 4.35 hau 5.5 cuoito 9.3 0'] } },
      dien: ['0.2 muc mat lo 0.9', '1.1 muc mat chat 0.3', '1.45 muc nhin phai', '1.75 muc nhin xuong', '2 muc mat chat 0.35', '2.4 muc nhin phai', '3.55 muc nhin phai', '4.1 muc nhin ta', '4.3 muc mat ngu 1.2', '5.5 muc mat vui 3.7'],
      ao(ta, m, p) {
        const t2 = this.NEM[2], T = khoa(ta, [[2.85, -53], [2.98, -49], [3.28, -118], [3.42, -112], [3.6, -158]]), B = khoa(ta, [[2.85, -8], [2.98, -8], [3.28, -56], [3.42, -52], [3.6, -100]]), u = muot((ta - t2) / 0.5), w = khoang(ta, 2.95, 3.6, 0.1)
        return { T, B, trum: ta > 3.02 ? 1 : 0, ws: 35, wh: tron(50, 40, w), ph: 8, tay: { T: 1 - len(ta, 2.85, 0.22), P: 1 - len(ta, 2.85, 0.22) }, vay: [22 * w, 22 * w], tf: raGhe(m, p, u, (T + B) / 2, 30, [0.72, 0.52], 366) }
      },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D, [t0, t1, t2] = this.NEM, n = the.nang; p.nhinRot *= 0.5; n.hien = khoang(ta, 0.15, D - 0.2, 0.35); n.dat = 0; n.rot = 6 * S(ta * 1.3); n.nhinRot = 0
        const nong = khoang(ta, 0.2, 3.9, 0.3); p.q += 0.035 * nong + 0.02 * S(ta * 9) * nong; p.rot += 2 * S(ta * 2.3) * nong
        // Ba lần vung tay ném sang ghế.
        const nem = (t, a, c0) => { p.tay[t] = phaTay(p.tay[t], { c: c0, k: 0.9, dai: 58, tr: 1, nghi: false }, khoang(ta, a - 0.36, a + 0.04, 0.2)); const v = khoang(ta, a, a + 0.55, 0.13); p.tay[t] = phaTay(p.tay[t], { c: [68, -72], k: 0.4, dai: 50, nghi: false }, v); p.rot += -7 * xung(ta, a - 0.3, a) + 9 * xung(ta, a, a + 0.4) }
        nem('P', t0, [26, -116]); nem('P', t1, [24, -46])
        const a = this.ao(ta, m, p), q = khoang(ta, 2.72, t2 + 0.06, 0.18); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 41, a.B - 5], k: 0.8, dai: 46, tr: 1, nghi: false }, q); p.tay.P = phaTay(p.tay.P, { c: [68, -80], k: 0.4, dai: 50 }, khoang(ta, t2 + 0.04, t2 + 0.6, 0.14)); p.rot += 8 * xung(ta, t2, t2 + 0.5); p.q += 0.1 * xung(ta, 2.78, 3) - 0.12 * xung(ta, 3, 3.6)
        // Nhẹ bẫng: thở phào, xoè tay, bồng bềnh bay lên.
        const nhe = khoang(ta, 4.35, D - 0.35, 0.7); p.q += 0.06 * xung(ta, 4.15, 4.6) - 0.05 * nhe; p.dy -= (13 + 5 * S((ta - 4.6) * 2.5)) * nhe; p.bong = Math.max(p.bong, 0.9 * nhe); p.rot += 5 * S((ta - 4.6) * 1.7) * nhe
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (57 + 2 * S(ta * 3 + s)), -58 - 9 * S((ta - 4.6) * 2.5 - 0.7)], k: 0.8, dai: 52, nghi: false }, nhe)
      },
      dung(x) {
        const s1 = san(x), ghe = el(x.sau, 'g'), chong = el(x.truoc, 'g'), ve = macAo(x, 'muc', { ...KIEU_AO.bong, rong: [11, 10] }), m = x.vai.muc.m, D = this.D, g = el(x.truoc, 'g'), khanM = nhomTruoc(m.gTruoc), muM = nhomSau(m.tayTr), [mu1] = DO_THEM.mulenbong('mau', M.ngoc, '#2b655e'), MU = mu1.ve, [t0, t1, t2] = this.NEM
        const KHAN_DAM = '#b97f22', vong = mien(outline([[-31, -55], [0, -47], [31, -55], [36, -47], [31, -39], [0, -32], [-31, -39], [-36, -47]]), M.nghe) + vach('M-29-46Q0-36 29-46', KHAN_DAM, 2), duoi1 = mien(goc([[-22, -40, 3], [-7, -37, 3], [-9, -8, 3], [-25, -10, 3]]), M.nghe) + vach('M-23-16L-9-14', KHAN_DAM, 2.4)
        const khanNam = mien('M-98-10C-78-28-30-22 0-24C36-26 78-24 92-8C98 8 96 60 88 92L54 90C58 60 60 30 52 16C20 22-60 20-84 14C-98 10-104 0-98-10Z', M.nghe) + vach('M-80-4C-40-10 30-8 66-4M58 66H88M58 80H88', KHAN_DAM, 6)
        return (ta, the, { hien }) => {
          const p = tho(m, the.muc, ta, D), h = kep(hien), an = kep(nay((ta - 0.02) / 0.3), 0, 1.08), cuoi = kep((D - 0.1 - ta) / 0.3); s1(hien); ghi(ghe, gheDau(kep(hien, 0, 1.08)))
          const o = this.ao(ta, m, p); if (an < 1) o.tf = `translate(0 -30) scale(${an.toFixed(3)}) translate(0 30)`; if (cuoi < 1) o.tf += ` translate(0 -130) scale(${cuoi.toFixed(3)}) translate(0 130)`; ve(ta, the.muc, cuoi > 0.01 ? o : null)
          // Khăn, mũ: trên người, bay sang ghế, rồi áo rơi xuống hất cái mũ nảy lên nằm trên cùng.
          ghi(khanM, ta < t1 && an > 0.02 ? dat(vong + duoi1, 0, 0, 0, an) : ''); const nhac = kep((ta - t0 + 0.3) / 0.3); ghi(muM, ta < t0 && an > 0.02 ? dat(MU, 0, -9 - 14 * muot(nhac), 8 * nhac, 0.98 * an) : '')
          const bay = (t, a, d, A, B, cao) => { const u = kep((t - a) / d); return [tron(A[0], B[0], u), tron(A[1], B[1], u) - cao * 4 * u * (1 - u), u] }, roi = t2 + 0.5, L = m.s; let sau = '', tr = ''
          if (ta >= t1 && cuoi > 0) { const [X, Y, u] = bay(ta, t1, 0.5, m.raSan(p, [0, -46]), [XG, YG + 14], 150); sau += dat(khanNam, X, Y, 200 * (1 - u), cuoi * tron(0.6, 1, u)) }
          if (ta >= t0 && cuoi > 0) { const [X, Y, u] = bay(ta, t0, 0.5, m.raSan(p, [0, -118]), [XG - 8, YG - 62], 170), n = kep((ta - roi) / 0.55), Y1 = Y - 86 * muot(n) - 130 * S(n * PI); const q = u < 1 ? 1 : 1 + 0.1 * rung(ta, t0 + 0.5, 20, 7) - 0.1 * rung(ta, roi + 0.55, 20, 7); tr = dat(MU, X + 14 * n, Y1 + 104 * 2.9 * q, 0, 2.9 * cuoi * (2 - q), 2.9 * q * cuoi); if (u < 1 || (n > 0 && n < 1)) tr = `<g transform="rotate(${f(u < 1 ? 360 * u - 360 : 16 * S(n * PI))} ${f(X)} ${f(Y1)})">${tr}</g>` }
          ghi(chong, sau); if (chong.nextSibling) x.sau.append(chong)
          // Hơi nóng thoát ra, gió mát thổi qua.
          let d = tr; const k = khoang(ta, 4.7, D - 0.5, 0.5); if (k > 0.02) d += [[80, 330, 0], [70, 560, 0.45], [600, 300, 0.7], [610, 500, 0.2]].map(([X, Y, o1]) => { const u = (ta * 0.42 + o1) % 1, l = 150; return `<g transform="translate(${f(X + 90 * u)} ${Y})" opacity="${f(k * S(u * PI) * 100) / 100}">${vach(`M0 0C${l * 0.35} -26 ${l * 0.6} 22 ${l} -4C${l + 26} -20 ${l + 14} -46 ${l - 8} -36`, M.trang, 9)}</g>` }).join('')
          const [MX, MY] = m.raSan(p, [0, -50]); for (let i = 0; i < 4; i++) { const u = (ta - 4.45 - i * 0.12) / 0.9; if (u > 0 && u < 1) d += cham(f(MX + 60 + 150 * u), f(MY + 16 - 30 * u + 12 * S(i * 2)), f((12 + 14 * u) * S(u * PI) ** 0.6), M.trang) }
          ghi(g, d)
        }
      },
    },
  })

  /* ================= 夹: kẹp gỗ có mắt ngậm chiếc tất trên dây ================= */
  const CHOT = [0, -56]
  /** Nửa cái kẹp bên s, mở a độ. */
  const thanh = (s, a) => goc([[0.4, 0, 3], [12, 0, 4], [15, -24, 5], [16.500, -56, 6], [25.500, -98, 4], [13.500, -100, 4], [3, -62, 5], [0.4, -34, 2], [0.4, -21, 2], [4.500, -15.500, 4], [0.4, -10, 2]].map(([x, y, r]) => { const [X, Y] = quay([x, y], -a, CHOT); return [s * X, Y, r] })), haiThanh = (a) => thanh(-1, a) + thanh(1, a)
  const loXoKep = (a) => vach(`M${f(-14 - a * 0.1)}-60H${f(14 + a * 0.1)}`, '#6f7674', 3.4) + cham(0, -56, 7.6, '#6f7674') + cham(0, -56, 4.6, '#b4bfc1') + cham(0, -56, 1.8, '#6f7674')
  const kepNho = (a, mat = 1, nh = 0) => mien(haiThanh(a), GO_NHAT, `stroke="${GO}" stroke-width="1.6" stroke-linejoin="round"`) + loXoKep(a) + (mat ? [-1, 1].map((s) => { const [X, Y] = quay([8.6, -38], -a, CHOT); return nh ? vach(`M${f(s * X - 4)} ${f(Y + 1.5)}q4-6 8 0`, M.muc, 2.6) : cham(f(s * X), f(Y), 3.8, M.muc) }).join('') : '')
  NHAN_VAT.kepgo = vat('Cái kẹp gỗ', 52, 100, goc([[0, 0, 1], [12, 0, 4], [15, -24, 5], [16.500, -56, 6], [25.500, -98, 4], [13.500, -100, 4], [2, -62, 3], [-2, -62, 3], [-13.500, -100, 4], [-25.500, -98, 4], [-16.500, -56, 6], [-15, -24, 5], [-12, 0, 4]]), { x: 8.6, y: -38, to: 1.42 }, () => [], { mau: { mau: GO_NHAT }, mauMat: M.muc })
  const tatPhoi = mien(outline([[-52, 6, 0.4], [-20, 0], [20, 0], [52, 6, 0.4], [51, 60], [47, 150], [58, 206], [104, 232], [150, 262], [152, 306], [116, 326], [30, 326], [-30, 318], [-58, 270], [-50, 200], [-49, 110]]), M.son) + mien('M-53 8Q0-6 53 8L51 46Q0 34-51 46Z', M.trang) + vach('M-50 78Q0 68 49 78M-49 108Q0 98 48 108', M.trang, 11, 'style="stroke-linecap:butt"') + mien('M112 236C150 246 164 280 150 306C140 322 122 327 104 326C92 300 92 260 112 236Z', M.trang) + mien('M-52 232C-24 232-4 262-6 322C-30 322-50 300-57 272Z', M.trang)
  const X_KEP = 668, Y_DAY = 398, CAP = 1.36, MUI = 4.1
  CANH.夹 = {
    lon: 4.55, dat: 888, D: 9.4, vai: { kep: { ai: 'kepgo', x: X_KEP, y: 400, lon: 3.1 / 4.55 }, muc: { ai: 'muctinh', x: 262, them: [`nuocmat ${MUI + 0.15} 9 giot 13 -52`] } },
    dien: ['0.35 muc nhin kep', '0.3 kep nhin xuong', '1.36 kep mat chat 0.4', '1.9 kep nhin ta', '1.95 kep mat vui 1', '1.95 muc mat vui 0.6', '2.6 muc nhin len', '3 kep nhin muc', '3.5 muc nhin ta', `${MUI} muc mat chat 5`, `${MUI + 0.05} kep mat tron 0.7`, `${MUI + 0.9} kep mat vui 1.3`, '7.1 kep mat vui 1.8', '4.05 muc nhin ta'],
    ha: (t) => 15 * khoang(t, 0.42, CAP, 0.24) * (t < CAP ? 1 : 0) + 3 * Math.abs(rung(t, CAP, 26, 9)), ha2: (t) => 15 * (0.55 + 0.45 * S((t - 2.9) * 9)) * khoang(t, 2.8, 3.5, 0.2) + 15 * khoang(t, 3.5, MUI + 0.05, 0.12) * (t < MUI ? 1 : 0),
    // Cái kẹp nhỏ: từ tay phải đưa tới mũi rồi ngậm chặt.
    kep2(t, m, p) { const u = muot((t - 3.55) / (MUI - 3.6)), [a, b] = m.vaoRieng(p, m.raSan(p, [24, -84])), g = tron(16, 128, u) + (t > MUI ? 13 * S((t - MUI) * 7) * Math.exp(-(t - MUI) * 0.35) + 9 * rung(t, 6.9, 14, 3) : 0), keo = khoang(t, 6.1, 6.85, 0.3) * (t < 6.85 ? 1 : 0); const [hx, hy] = quay([0, -1], g); return { X: tron(a, 2, u) + 9 * keo * hx, Y: tron(b, -42, u) - 10 * S(u * PI) + 9 * keo * hy, g, keo } },
    sua(the, ta, vai) {
      const k = the.kep, p = the.muc, m = vai.muc.m; k.nhinRot = 0; k.dat = 0; p.nhinRot *= 0.6
      const Y = khoa(ta, [[0.4, 372], [0.95, 366], [1.2, 350], [CAP, 446], [9.4, 446]]), lac = 5 * rung(ta, CAP, 12, 2.6); neo(vai.kep.m, k, CHOT, [X_KEP, Y - 56 * 3.1 + 12 * rung(ta, CAP, 15, 4)], lac + 1.6 * S(ta * 13) * khoang(ta, MUI + 0.9, 6, 0.2))
      // Đỡ chiếc tất đang tuột, thả ra; nhấc cái kẹp thứ hai lên ngắm; đưa vào mũi.
      tayToi(vai, the, 'muc', 'P', [X_KEP - 66, 640 + 16 * S(ta * 9) * khoang(ta, 0.4, 1.3, 0.2)], khoang(ta, 0.2, 1.8, 0.24), { k: 0.4 }); p.rot += 4 * khoang(ta, 0.3, 1.7, 0.3); p.q += 0.05 * xung(ta, CAP, CAP + 0.35)
      const q = this.kep2(ta, m, p), c = khoang(ta, 2.45, MUI + 0.12, 0.22); if (c) { const [a, b] = quay([0, -46], q.g); p.tay.P = phaTay(p.tay.P, { c: [q.X + a + 2, q.Y + b + 4], k: 0.8, dai: 52, tr: 1, nghi: false }, c) }
      // Á! Nhảy dựng, lắc đầu, giật ra không được.
      const t = ta - MUI; p.dy -= 13 * xung(t, 0.02, 0.36) + 6 * xung(t, 0.4, 0.66); p.q -= 0.1 * xung(t, 0, 0.3); p.q += 0.07 * rung(t, 0.36, 18, 5); const dau = khoang(ta, MUI + 0.5, 6, 0.2); p.rot += 7 * S(t * 13) * dau
      for (const [T, s] of [['T', -1], ['P', 1]]) p.tay[T] = phaTay(p.tay[T], { c: [s * (50 + 3 * S(t * 24 + s)), -82 + 9 * S(t * 24)], k: 0.8, dai: 52, nghi: false }, khoang(ta, MUI + 0.08, 5.9, 0.12))
      const keo = khoang(ta, 5.95, 6.87, 0.2); for (const [T, l] of [['P', 50], ['T', 34]]) { const [a, b] = quay([0, -l], q.g); p.tay[T] = phaTay(p.tay[T], { c: [q.X + a, q.Y + b], k: 1, dai: 56, tr: 1, nghi: false }, keo) } p.q += 0.08 * q.keo + 0.08 * rung(ta, 6.87, 18, 4); p.dy -= 7 * xung(ta, 6.87, 7.15); if (ta > MUI + 0.4) p.rot += 2 * S(ta * 5) * khoang(ta, 6.9, 9.2, 0.3)
    },
    dung(x) {
      const s1 = san(x), day = DO_CANH.dayPhoi(x.sau, { x0: 408, x1: 936, y: Y_DAY, dat: 850, vong: 20 }), tat = el(x.sau, 'g'), k = x.vai.kep.m, m = x.vai.muc.m, D = this.D, g = el(x.truoc, 'g'), lx = nhomTruoc(k.gMat), D0 = NHAN_VAT.kepgo.than.D, kh = nhomTruoc(m.gTruoc), kn = nhomTruoc(m.gCam); k.gVien.style.display = 'none'
      return (ta, the, { hien }) => {
        const h = kep(hien), a = this.ha(ta), tr = 26 * len(ta, CAP - 0.04, 0.12) + 20 * rung(ta, CAP, 15, 4); s1(hien); day.ve(hien, tr * (ta > CAP - 0.05 ? 1 : 0) + 4, X_KEP, 5 * rung(ta, CAP, 40, 6))
        doiDang(k, ta < 0.03 || ta > D - 0.12 ? D0 : haiThanh(a)); const z = kep(ta / 0.25) * kep((D - ta) / 0.2); ghi(lx, vach('M.2 0V-62', GO, 1.8, `opacity="${f(z * (a < 0.5 ? 1 : 0))}"`) + `<g opacity="${f(z * 100) / 100}">${loXoKep(a)}</g>`)
        k.mat.forEach((e, i) => { const [X, Y] = quay([8.6, -38], -a, CHOT); e.parentNode.setAttribute('transform', `translate(${f((i ? 1 : -1) * X)} ${f(Y)}) scale(1.42)`) })
        // Chiếc tất: vắt hờ, tuột dần, bị ngậm lại thì cổ tất túm lại, đu đưa.
        const Y = day.Y(X_KEP, tr, X_KEP), tuot = 26 * len(ta, 0.3, 0.95) * (1 - len(ta, CAP - 0.12, 0.1)), w = ta < CAP ? 2.5 * S(ta * 5) : 13 * rung(ta, CAP + 0.05, 5, 0.9) + 1.6 * S(ta * 1.6)
        ghi(tat, h > 0.02 ? dat(tatPhoi, X_KEP, Y - 12 + tuot, w, h * tron(1, 0.9, len(ta, CAP - 0.05, 0.1)), h) : '')
        // Cái mũi đỏ sưng và cái kẹp nhỏ trên mặt mực (toạ độ riêng của mực).
        const p = the.muc, q = this.kep2(ta, m, p), c = kep(nay((ta - 2.5) / 0.3), 0, 1.1) * kep((D - 0.15 - ta) / 0.25), n = nay((ta - MUI) / 0.25) * kep((D - 0.1 - ta) / 0.2), gx = p.gx * 6.8, gy = p.gy * 6.4; ghi(kh, n > 0.02 ? E(gx + 0.5, -46 + gy + q.keo * 4, 7.5 * n * (1 - 0.15 * q.keo) + 0.6 * S(ta * 9), 7 * n + 4 * q.keo, '#e0503f') + E(gx - 2, -49 + gy, 2.2 * n, 1.5 * n, '#f4a093') : '')
        ghi(kn, c > 0.02 ? dat(kepNho(this.ha2(ta), 1, ta > MUI ? 1 : 0), q.X + (ta > MUI ? gx : 0), q.Y + (ta > MUI ? gy : 0), q.g, 0.7 * c) : '')
        let d = toe(X_KEP, 420, (ta - CAP) / 0.34, { n: 10, r: 70, d: 74, w: 14 }); const [NX, NY] = m.raSan(p, [0, -44]); d += toe(NX, NY, (ta - MUI) / 0.34, { n: 9, r: 74, d: 90, w: 15, mau: M.son }) + toe(NX, NY, (ta - 6.87) / 0.3, { n: 7, r: 70, d: 60, w: 12, mau: M.son }); ghi(g, d)
      }
    },
  }

  /* ================= 补: cái áo rách ở chữ 破, đặt miếng vá rồi khâu ================= */
  const AOV = '#e0a53a', AOV_DAM = '#b97f22', XA = 662, YA = 748, LAO = 5, LO = [0, -29], VA = 21, N_MUI = 14, KHAU = [2.1, 5.35]
  NHAN_VAT.aova = { ...NHAN_VAT.aorach, ten: 'Áo vá', mat: { x: 20, y: -61, to: 1.55 }, mauMat: M.muc }
  const loThung = outline([[-17, -6], [-10, -11, 0.3], [-5, -15], [2, -11, 0.3], [9, -15], [13, -7, 0.3], [18, 1], [12, 5, 0.3], [10, 13], [2, 9, 0.3], [-5, 14], [-10, 7, 0.3]].map(([a, b, k]) => [LO[0] + a, LO[1] + b, k ?? 0.35]))
  const mieng = goc([[-VA, -VA + 1, 5], [VA - 1, -VA, 5], [VA, VA - 1, 5], [-VA + 1, VA, 5]])
  /** Mũi khâu thứ i nằm trên viền miếng vá: chỗ đứng và hướng đi. */
  const muiKhau = (i) => { const u = ((i / N_MUI) % 1) * 4, k = Math.floor(u), v = (u - k) * 2 - 1, r = VA - 1.5; return [[[v * r, -r], [r, v * r], [-v * r, r], [-r, -v * r]][k], k * 90] }
  CANH.补 = {
    lon: 4.5, dat: 890, D: 9.4, DAP: 1.5, vai: { ao: { ai: 'aova', x: XA, y: YA, lon: LAO / 4.5, them: ['nuocmat 0.35 1.9 giot 20 -61'] }, muc: { ai: 'muctinh', x: 236 } },
    dien: ['0.05 ao mat buon 1.4', '0.3 muc nhin ao', '0.4 muc mat buon 0.5', '1.45 ao mat tron 0.6', '2.05 ao mat chat 0.45', '2.6 ao nhin xuong', '3.3 ao mat chat 0.28', '4.2 ao mat chat 0.25', '5.4 ao nhin ta', '5.75 ao mat vui 3.4', '5.9 muc mat vui 3', '6.9 muc nhin ta', '7.1 ao nhin muc'],
    mui: (t) => kep((t - KHAU[0]) / (KHAU[1] - KHAU[0])) * N_MUI,
    kim(t) { // [đầu mũi kim, góc] trong toạ độ của áo
      const n = this.mui(t), i = Math.min(N_MUI - 1, Math.floor(n)), v = n >= N_MUI ? 1 : n - i, [A, ga] = muiKhau(i), [B, gb] = muiKhau(i + 1), w = muot((v - 0.5) / 0.5), dg = ((gb - ga + 540) % 360) - 180; const P = pha2(A, B, w), dam = S(v * PI * 2); return { P: [LO[0] + P[0], LO[1] + P[1]], dam, g: ga + dg * w }
    },
    sua(the, ta, vai) {
      const a = the.ao, p = the.muc, D = this.D, m = vai.ao.m; a.nhinRot = 0; a.dat = 0; p.nhinRot *= 0.5
      const lac = 1.2 * S(ta * 1.5) + 4 * rung(ta, this.DAP, 14, 4) + 5 * S((ta - 5.8) * 6) * khoang(ta, 5.75, 7.4, 0.3), run = khoang(ta, KHAU[0], KHAU[1], 0.1) * 0.012 * S(this.mui(ta) * 2 * PI); neo(m, a, [0, -82], [XA, YA - 82 * LAO], lac); a.q += run + 0.05 * rung(ta, this.DAP, 18, 6) - 0.05 * rung(ta, 5.75, 15, 3)
      // Tay phải: cầm miếng vá áp lên lỗ, vỗ thêm một cái; rồi cầm kim khâu một vòng.
      const T = tho(m, a, ta, D), va = this.va(ta), V = m.raSan(T, [LO[0] - 13 + va[0], LO[1] + 5 + va[1]]); tayToi(vai, the, 'muc', 'P', V, khoang(ta, 0.45, 1.98, 0.25), { k: 0.35, dai: 50, tr: 1 })
      const k = khoang(ta, 1.9, 5.85, 0.2); if (k) { const [X, Y] = this.tayKim(ta, m, T); tayToi(vai, the, 'muc', 'P', [X, Y], k, { k: 0.4, dai: 50, tr: 1 }) } p.rot += 4 * khoang(ta, 0.6, 5.6, 0.3) + 0.8 * S(this.mui(ta) * 2 * PI) * k
      const mg = khoang(ta, 5.95, 8.9, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 42, -88 + 6 * S(ta * 8 + s)], k: 1, dai: 56, nghi: false }, mg * (1 - len(ta, 7.6, 0.4))); p.dy -= 7 * Math.abs(S((ta - 5.95) * 6)) * khoang(ta, 5.95, 7.5, 0.15)
    },
    va(t) { const u = kep((t - 0.55) / (this.DAP - 0.55)), w = muot(u); return [tron(-50, 0, w), tron(34, 0, w) - 26 * S(w * PI) - 9 * xung(t, 1.62, 1.86), u] },
    tayKim(t, m, T) { const q = this.kim(t), v = khoang(t, KHAU[0] - 0.1, KHAU[1] + 0.06, 0.12), [X, Y] = m.raSan(T, q.P), keo = kep((t - KHAU[1] - 0.05) / 0.3); return [X - 128 - 26 * q.dam * v - 40 * keo, Y + 66 + 18 * q.dam * v + 30 * keo] },
    dung(x) {
      const s1 = san(x), cay = el(x.sau, 'g'), m = x.vai.ao.m, lo = m.mon.find((q) => q.la === 'lo').g, g = el(x.truoc, 'g'), D = this.D
      cay.innerHTML = E(0, 0, 124, 16, SAN_DAM) + vach('M0-4V-606', GO_DAM, 20) + vach('M-84-2Q0-50 84-2', GO_DAM, 18) + cham(0, -618, 17, GO) + vach('M0-560C44-560 44-596 16-598', '#6f7674', 0)
      return (ta, the, { hien }) => {
        const h = kep(hien, 0, 1.05), T = tho(m, the.ao, ta, D), u = this.va(ta), n = this.mui(ta), z = kep((ta - 0.02) / 0.15) * kep((D - 0.1 - ta) / 0.2); s1(hien); cay.style.display = h > 0.01 ? '' : 'none'; cay.setAttribute('transform', `translate(${XA} 892) scale(1 ${f(h * 1000) / 1000})`)
        // Lỗ rách, miếng vá, từng mũi chỉ.
        let s = z > 0.01 ? `<g opacity="${f(z * 100) / 100}">${mien(loThung, '#7d5516')}${vach('M-17-35L-24-38M10-14L15-9M-6-13L-9-7', AOV_DAM, 1.6)}</g>` : '', d = ''
        if (ta > 0.5 && z > 0.01) { const k = nay((ta - 0.5) / 0.25) * z, ep = 1 + 0.09 * rung(ta, this.DAP, 18, 7); s += dat(mien(mieng, M.cham) + vach(`M${-VA + 5} ${VA - 6}L${-VA + 13} ${VA - 6}`, '#5a8fb8', 0) + [[-10, -9], [8, -10], [0, 1], [-10, 11], [10, 9]].map(([a, b]) => cham(a, b, 2.4, '#a9c6de')).join('') + Array.from({ length: Math.floor(n + 0.5) }, (_, i) => { const [[a, b], gg] = muiKhau(i), [c, e] = quay([0, 1], gg); return vach(`M${f(a - c * 4.4)} ${f(b - e * 4.4)}L${f(a + c * 4.4)} ${f(b + e * 4.4)}`, M.trang, 2.5) }).join(''), LO[0] + u[0], LO[1] + u[1], tron(-28, -3, u[2]), k * ep) }
        ghi(lo, s)
        // Kim to và sợi chỉ, theo tay mực.
        const kk = khoang(ta, 1.95, 5.95, 0.15); if (kk > 0.02 && ta > 1.9) { const [HX, HY] = this.tayKim(ta, m, T), q = this.kim(ta), [X, Y] = m.raSan(T, q.P), gk = (Math.atan2(Y - HY, X - HX) * 180) / PI, keo = kep((ta - KHAU[1] - 0.05) / 0.3), i = Math.floor(n + 0.5), [B] = muiKhau(Math.max(0, i - 1)), [BX, BY] = m.raSan(T, [LO[0] + B[0], LO[1] + B[1]]), l = 1 - keo, ex = HX - 26, ey = HY + 14
          if (i > 0 && ta < 5.72) d += vach(`M${f(BX)} ${f(BY)}Q${f(tron((BX + ex) / 2, BX, 0.2))} ${f((BY + ey) / 2 + 130 * l + 10 * S(ta * 9))} ${f(ex)} ${f(ey)}`, M.trang, 7)
          d += `<g opacity="${f(kk * 100) / 100}">` + dat(mien('M-46-9C-30-12 60-6 132 0C60 6-30 12-46 9C-54 6-54-6-46-9Z', '#eef1ef', `stroke="#6f7674" stroke-width="4" stroke-linejoin="round"`) + E(-32, 0, 10, 3.4, '#5f6a6c'), HX, HY, gk, 1.12, 1.3) + E(HX + 2, HY + 2, 21, 17, M.muc, `transform="rotate(${f(gk + 40)} ${f(HX)} ${f(HY)})"`) + '</g>' }
        const [CX, CY] = m.raSan(T, LO); d += toe(CX, CY, (ta - this.DAP) / 0.32, { n: 8, r: 130, d: 60, w: 12 }) + toe(CX, CY, (ta - 1.86) / 0.28, { n: 8, r: 130, d: 44, w: 10 })
        for (const [a, px, py, r] of [[5.7, 26, -52, 54], [5.95, -28, -8, 46], [6.4, 30, -12, 40], [7.2, -26, -50, 44], [7.9, 27, -46, 38]]) { const w = xung(ta, a, a + 0.8), [A, B] = m.raSan(T, [px, py]); if (w) d += sao(A, B, r * w, M.trang) } ghi(g, d)
      }
    },
  }

  /* ================= 缩: áo len to đùng co lại bé tí ================= */
  const LEN = M.ngoc, LEN_DAM = '#2b655e', AOL = ao2({ T: [56, 74], P: [56, 74] })
  NHAN_VAT.aolenco = vat('Áo len co', 128, 116, AOL.D, { x: 14, y: -82, to: 1.5 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -40], san: 1, ve: mien('M-36-62Q0-58 36-62V-34Q0-30-36-34Z', M.kem) + vach('M-35-46L-28-54L-21-46L-14-54L-7-46L0-54L7-46L14-54L21-46L28-54L35-46', M.son, 3.6) + mien('M-37-9Q0-5 37-9V6H-37Z', LEN_DAM) + mien('M-15-117Q0-103 15-117L12-122H-12Z', LEN_DAM) },
    { lop: 'than', thu: 0, goc: [0, -60], san: 1, ve: mien(AOL.T.cuff(-1, 9, 0.8), LEN_DAM) + mien(AOL.P.cuff(-1, 9, 0.8), LEN_DAM) + vach('M-14.500-115Q0-102 14.500-115', '#66a59a', 3.6) },
  ], { mau: { mau: LEN } })
  const CO = [1.55, 2.3, 3.05], XS = 640, YS = 846, LS = 5.05, NHO = 0.31
  const coLai = (t) => CO.reduce((k, a, i) => k * tron(1, [0.76, 0.66, NHO / 0.76 / 0.66][i], nay((t - a) / 0.4)), 1)
  CANH.缩 = {
    lon: 4.5, dat: 888, D: 10, vai: { may: { ai: 'maygiat', x: 176, y: 872, lon: 2.7 / 4.5 }, muc: { ai: 'muctinh', x: XS, them: ['mieng -39:1.2 2.9 hau 4.1 0 7.7 bi 9.7 0', 'mohoi 5.3 7.4 ban'] }, ao: { ai: 'aolenco', x: XS, y: YS, lon: LS / 4.5 } },
    dien: ['0.4 ao nhin ta', '0.3 may nhin phai', '1.3 ao mat tron 0.5', ...CO.map((t) => `${t} ao mat chat 0.36`), '1.95 ao nhin xuong', '2.7 ao mat hoang 0.35', '3.5 ao mat hoang 0.9', '1.4 muc nhin xuong', '2.35 muc mat tron 0.6', '3.05 muc mat hoang 1.2', '3.2 may mat tron 1', '4.3 muc nhin len', '4.4 ao nhin xuong', '5.35 muc mat chat 0.8', '5.35 ao mat chat 0.8', '6.45 muc mat chat 0.85', '6.45 ao mat chat 0.85', '7.4 muc nhin len', '7.45 ao nhin xuong', '7.6 ao mat do 2', '8.3 muc nhin ta', '8.35 muc mat do 1.5'],
    sua(the, ta, vai) {
      const a = the.ao, p = the.muc, w = the.may, ma = vai.ao.m, mm = vai.muc.m, D = this.D; nin(vai.may.m, w, ta, D); a.nhinRot = 0; p.nhinRot *= 0.4; a.dat = 0
      w.rot += 1.2 * S(ta * 40) * khoang(ta, 0.02, 0.6, 0.2)
      // Rút áo ra khỏi máy: áo từ sát cửa máy trượt sang phải, mực lùi theo.
      const ra = 1 - nay((ta - 0.3) / 0.65), k = coLai(ta), D1 = tho(mm, p, ta, D); p.dx += (-130 * ra) / mm.s
      const run = CO.reduce((q, t) => q + khoang(ta, t - 0.28, t + 0.06, 0.1), 0), lon = 5.05 * k
      // Áo treo ở hai tay mực, co dần quanh hai vai áo; rồi giơ lên, kéo chụp vào chóp đầu.
      const gio = len(ta, 4.25, 0.55), X0 = XS - 130 * ra, Yv = tron(YS - 108 * LS, 738, len(ta, CO[0], 1.9)), keo = khoang(ta, 5.3, 6.15, 0.14) * (ta < 6.15 ? 1 : 0) + khoang(ta, 6.4, 7.35, 0.14), dinh = mm.raSan(D1, [0, -124])
      a.hien = k; const Yg = tron(dinh[1] - 150, dinh[1] + 34 + 14 * keo, len(ta, 4.85, 0.35)), g = 7 * S(ta * 13) * keo + (ta > 7.4 ? 5 * S(ta * 2.2) * khoang(ta, 7.4, 9.6, 0.4) : 0)
      const A = [X0, Yv + 108 * lon], B = [dinh[0], Yg], u = gio; neo(ma, a, [0, 0], [tron(A[0], B[0], u), tron(A[1], B[1], u) - 60 * S(u * PI)], 1.6 * S(ta * 44) * run + 3 * S(ta * 2.2) * (1 - gio) * kep(ta - 0.6) + g); for (const t of CO) a.q += 0.12 * xung(ta, t, t + 0.18) + 0.08 * rung(ta, t + 0.18, 20, 6); a.q += 0.12 * keo * Math.abs(S(ta * 13)) + 0.1 * rung(ta, 7.36, 16, 4) - 0.1 * keo
      // Hai tay cầm hai bên.
      const tay = khoang(ta, 0.02, 7.42, 0.25), TA = tho(ma, a, ta, D); this.nam = [-1, 1].map((s) => ma.raSan(TA, gio < 0.5 ? [s * 33, -106] : [s * 31, -8])); [['T', 0], ['P', 1]].forEach(([t, i]) => tayToi(vai, the, 'muc', t, this.nam[i], ta < 0.1 ? 1 : tay, { k: 0.8, dai: 40 }))
      p.q += 0.09 * keo + 0.03 * S(ta * 26) * keo; p.rot += 4 * S(ta * 13) * keo; p.dy -= 6 * xung(ta, 3.05, 3.4); p.q += 0.06 * rung(ta, 7.36, 16, 4)
      const het = khoang(ta, 8.3, 9.8, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 52, -46], k: 1, dai: 50, nghi: false }, het)
    },
    dung(x) {
      const s1 = san(x), vet = el(x.sau, 'g'), g = el(x.truoc, 'g'), D = this.D, m = x.vai.ao.m, mm = x.vai.muc.m, cua = nhomTruoc(x.vai.may.m.gMat), D0 = AOL.D; m.g.style.setProperty('--bong', SAN_DAM)
      return (ta, the, { hien }) => {
        s1(hien); const T = tho(m, the.ao, ta, D), k = coLai(ta)
        // Cửa máy mở toang, lồng giặt trống.
        const mo = kep((ta - 0.02) / 0.25) * kep((D - 0.25 - ta) / 0.25); ghi(cua, mo > 0.02 ? `<g opacity="${f(mo * 100) / 100}">${cham(0, -45, 37.5, M.bac) + cham(0, -45, 30, '#3b4a57')}${[0, 1, 2, 3, 4].map((i) => cham(f(17 * C(i * 1.26 + 0.4)), f(-45 + 17 * S(i * 1.26 + 0.4)), 2.4, '#5f7282')).join('')}${mien(outline([[-37, -80], [-46, -84], [-52, -70], [-54, -45], [-52, -20], [-46, -7], [-37, -11], [-42, -45]]), '#8fb7cc', 'stroke="#bfbab0" stroke-width="5"')}</g>` : '')
        // Nét đứt giữ lại cỡ ban đầu.
        const n = khoang(ta, CO[0] + 0.05, 4.5, 0.3); ghi(vet, n > 0.02 ? `<g opacity="${f(n * 100) / 100}" transform="translate(${XS} ${YS}) scale(${LS})">${duongDut(D0, 1, { w: 1.7, net: 5, ho: 4.4, mau: '#8a7657' })}</g>` : '')
        let d = ''; if (ta > 0.03 && ta < D - 0.05 && khoang(ta, 0.02, 7.42, 0.25) > 0.5) for (const [i, [X, Y]] of this.nam.entries()) { const b = khoang(ta, 0.05, 7.36, 0.1); if (b > 0.05) d += E(X, Y, 19 * b, 24 * b, M.muc, `transform="rotate(${i ? 24 : -24} ${f(X)} ${f(Y)})"`) }
        // Mỗi lần co: tia chụm vào. Lúc mới ra khỏi máy: nước nhỏ giọt.
        for (const t0 of CO) { const u = (ta - t0) / 0.4; if (u > 0 && u < 1) { const [X, Y] = m.raSan(T, [0, -60]), R = 330 * coLai(t0 - 0.1) + 60; d += vach(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * PI + 0.3, r = R * (1 - 0.3 * u); return `M${f(X + C(a) * r)} ${f(Y + S(a) * r * 0.86)}l${f(-C(a) * 46 * (1 - u))} ${f(-S(a) * 46 * (1 - u))}` }).join(''), M.trang, f(11 * (1 - u * 0.6))) } }
        for (let i = 0; i < 9; i++) { const u = (ta - 0.35 - i * 0.16) / 0.5; if (u > 0 && u < 1) { const X = 420 + ((i * 197) % 430), r = 9 * kep(u * 6); d += mien(`M${X} ${f(846 - 60 + 74 * u * u - r * 1.9)}q${f(r)} ${f(r * 1.4)} ${f(r)} ${f(r * 2)}a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0q0 ${f(-r * 0.6)} ${f(r)} ${f(-2 * r)}Z`, '#5b9fd0') } }
        const [HX, HY] = mm.raSan(the.muc, [0, -118]); d += toe(HX, HY, (ta - 7.37) / 0.32, { n: 8, r: 120, d: 60, w: 12, g0: 180, g1: 360 }); ghi(g, d)
      }
    },
  }

  /* ================= 挂: cởi áo khoác, móc lên tường ================= */
  const MOC = [724, 306], TREO = 2.3, XQ = 330, LQ = 4.9
  CANH.挂 = {
    lon: LQ, dat: 888, D: 9, vai: { muc: { ai: 'mucmacao', x: XQ } },
    dien: ['0.3 muc nhin phai', '1.7 muc nhin len', '2.75 muc nhin phai', '3.4 muc mat vui 1.2', '6.3 muc nhin ta', '6.45 muc mat vui 1.8'],
    // 0: còn trên người. 1: đã cởi hẳn, tay phải xách cổ áo.
    coi: (t) => muot((t - 0.62) / 0.5),
    tay(t, m, p) { const A = m.raSan(p, [60, -80]), u = muot((t - 1.45) / (TREO - 1.45)); return [tron(A[0], MOC[0] - 2, u), tron(A[1], MOC[1] + 12, u) - 26 * xung(t, TREO - 0.3, TREO) - 40 * S(u * PI)] },
    lac: (t) => (t < TREO ? 0 : -15 * Math.exp(-(t - TREO) * 0.78) * S((t - TREO) * 4.6)),
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, D = this.D; p.nhinRot *= 0.6
      const lac = khoang(ta, 0.22, 1.0, 0.14); p.rot += 5 * S((ta - 0.22) * 15) * lac; p.q += 0.03 * lac
      // Rụt hai tay ra khỏi ống, tay phải xách cổ áo, kiễng chân đưa lên móc.
      const ra = khoang(ta, 0.3, 0.95, 0.2); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 50, -26], k: 1, dai: 50, nghi: false }, ra)
      tayToi(vai, the, 'muc', 'P', this.tay(ta, m, p), khoang(ta, 0.8, TREO + 0.35, 0.22), { k: 0.35, dai: 50, tr: 1 }); p.rot += 5 * khoang(ta, 1.4, TREO + 0.3, 0.3); const kieng = 9 * khoang(ta, 1.6, TREO + 0.25, 0.3); p.dy -= kieng; p.chan = (i, c) => [c[0], c[1] + kieng]
      // Phủi tay hai cái, xong việc.
      const phui = khoang(ta, 3.3, 4.55, 0.22), v = S((ta - 3.3) * 15) * 6; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 7, -33 - s * v], k: 1.25, dai: 54, tr: 1, nghi: false }, phui)
      const kh = khoang(ta, 6.35, D - 0.2, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 40, -26], k: 1.65, dai: 60, nghi: false }, kh); p.q -= 0.03 * kh + 0.05 * xung(ta, 6.35, 6.7)
    },
    dung(x) {
      const s1 = san(x), gia = el(x.sau, 'g'), sau = el(x.sau, 'g'), g = el(x.truoc, 'g'), K = KIEU_AO.khoac, ve = macAo(x, 'muc', K), m = x.vai.muc.m, D = this.D
      const moc = (X) => `<g transform="translate(${X} 0)">${cham(0, 0, 15, THEP) + vach('M0 0V26C0 46 34 46 34 20', '#6f7674', 11) + cham(34, 18, 8, '#6f7674') + cham(-4, -4, 4, '#d5dcdc')}</g>`
      gia.innerHTML = hop(-226, -38, 226, 38, 14, GO) + vach('M-206-24H150M-120 24H200', '#8d5c30', 5) + [-150, -17, 116].map(moc).join('')
      return (ta, the, { hien }) => {
        const p = tho(m, the.muc, ta, D), h = nay(kep((hien - 0.1) / 0.9)); s1(hien); gia.style.display = hien > 0.02 ? '' : 'none'; gia.setAttribute('transform', `translate(${MOC[0]} 272) scale(${f(h * 100) / 100})`)
        const an = kep(nay((ta - 0.02) / 0.3), 0, 1.08), u = this.coi(ta), cuoi = kep((D - 0.1 - ta) / 0.28), tx = 1 - len(ta, 0.42, 0.22), vy = 18 * khoang(ta, 0.42, 0.75, 0.12)
        ve(ta, the.muc, u < 0.01 && an > 0.01 ? { T: -52, B: -9, wh: 42, tay: { T: tx, P: tx }, vay: [vy, vy], tf: an < 1 ? `translate(0 -30) scale(${an.toFixed(3)}) translate(0 30)` : '' } : null)
        let d = ''
        if (u >= 0.01 && cuoi > 0) { // áo rời: từ vai trượt sang tay phải, rồi lên móc, từ đấy tự đung đưa
          const treo = ta >= TREO, H = treo ? [MOC[0], MOC[1] + 10] : this.tay(ta, m, p), A = m.raSan(p, [0, -52]), w = muot(u), lac = this.lac(ta), g1 = tron(p.rot, 0, u) + (treo ? lac : 6 * S(ta * 5) * u)
          const q = { T: 0, B: tron(43, 74, w), ws: tron(33, 27, w), wh: tron(42, 33, w), cn: tron(15, 11, w), sau: 14, ho: tron(9, 3, w), dt: tron(38, 52, w) }, v = [-1, 1].map((s) => -9 * w - s * 0.55 * this.lac(ta - 0.12)), mat = kep((ta - 2.9) / 0.2) * cuoi
          d = dat(vach('M-7 3Q0-13 7 3', M.chamDam, 3.4) + aoRoi(K, q, v, treo ? 0 : ta) + (mat > 0.02 ? [-1, 1].map((s) => vienMat(s, 14, 40, 3.8 * mat, ta > 5.1 && ta < 8.7)).join('') : ''), tron(A[0], H[0], u), tron(A[1], H[1], u) - 30 * S(u * PI), g1, LQ * 0.96 * cuoi)
        }
        const tay = khoang(ta, 0.95, TREO + 0.08, 0.1), [a, b] = this.tay(Math.min(ta, TREO), m, p)
        ghi(sau, ta >= TREO ? d : ''); ghi(g, (ta < TREO ? d : '') + (tay > 0.05 ? E(a, b, 19 * tay, 22 * tay, M.muc) : '') + toe(MOC[0], MOC[1] + 6, (ta - TREO) / 0.3, { n: 8, r: 46, d: 50, w: 11 }) + [0, 1].map((i) => toe(...m.raSan(p, [0, -33]), (ta - 3.52 - i * 0.42) / 0.26, { n: 6, r: 40, d: 34, w: 8 })).join(''))
      }
    },
  }

  /* ================= 戴 试: trước cùng một tấm gương đứng ================= */
  const GU = { x: 740, rong: 190, y0: 132, y1: 846 }, oGuong = (l) => { const w = GU.rong - l; return `M${GU.x - w} ${GU.y1 - l}V${GU.y0 + 120}C${GU.x - w} ${GU.y0 + l - 10} ${GU.x + w} ${GU.y0 + l - 10} ${GU.x + w} ${GU.y0 + 120}V${GU.y1 - l}Z` }
  /** Mực đứng trái, gương đứng phải, bóng trong gương làm theo. mac(x, ten) trả về ve(ta, p) mặc đồ cho người và cho bóng. */
  const truocGuong = ({ them = [], sua, mac, truoc, ...K }) => ({
    lon: 4.75, dat: 890, ...K, vai: { bong: { ai: 'mucmacao', x: GU.x, y: 826, lon: 0.74, rieng: 1, them }, muc: { ai: 'mucmacao', x: 292, them } },
    sua(the, ta, vai) {
      const p = the.muc, D = this.D; p.nhinRot *= 0.5; sua.call(this, the, ta, vai)
      Object.assign(the.bong, { dy: p.dy, dx: p.dx * 0.6, q: p.q, gx: p.gx, gy: p.gy, rot: p.rot, nhinRot: p.nhinRot, nham: p.nham, mat: p.mat, bong: p.bong, chan: p.chan, tay: { T: { ...p.tay.T }, P: { ...p.tay.P } }, hien: ta > 0.4 && ta < D - 0.2 ? 1 : 0, mo: khoang(ta, 0.4, D - 0.2, 0.2), dat: 0 })
    },
    dung(x) {
      const D = this.D, s1 = san(x), G = el(x.sau, 'g'), m = x.vai.bong.m, M1 = x.vai.muc.m, w = el(null, 'g'), lat = el(w, 'g', { transform: `translate(${2 * GU.x} 0) scale(-1 1)` }), id = maId('gd'); el(el(x.sau, 'clipPath', { id }), 'path', { d: oGuong(24) }); m.g.replaceWith(w); lat.append(m.g); w.setAttribute('clip-path', `url(#${id})`); m.gVien.style.display = 'none'
      const anh = el(w, 'g'); anh.innerHTML = vach(`M${GU.x - 118} 330L${GU.x - 40} 214M${GU.x - 118} 410L${GU.x + 16} 214`, M.trang, 13, 'opacity=".75"')
      G.innerHTML = E(GU.x, 884, 214, 18, SAN_DAM) + vach(`M${GU.x - 130} 830L${GU.x - 168} 880M${GU.x + 130} 830L${GU.x + 168} 880`, GO_DAM, 24) + mien(oGuong(0), '#c98a3c') + mien(oGuong(24), '#cfe2e6') + mien(`M${GU.x - 160} ${GU.y1 - 96}H${GU.x + 160}V${GU.y1 - 24}H${GU.x - 160}Z`, '#bccfce', `clip-path="url(#${id})"`)
      const v1 = mac.call(this, x, 'muc'), v2 = mac.call(this, x, 'bong'), g = el(x.truoc, 'g')
      return (ta, the, { hien }) => {
        s1(hien); const h = kep(hien, 0, 1.05); G.style.display = h > 0.01 ? '' : 'none'; G.setAttribute('transform', `translate(${GU.x} 884) scale(${f((0.7 + 0.3 * h) * 1000) / 1000} ${f(h * 1000) / 1000}) translate(${-GU.x} -884)`); anh.style.opacity = f(khoang(ta, 0.45, D - 0.25, 0.2) * 100) / 100
        const p = tho(M1, the.muc, ta, D); this.goc1 = [M1, p]; v1(ta, the.muc); v2(ta, the.bong); ghi(g, truoc.call(this, ta, M1, p))
      }
    },
  })
  const GU24 = { x: 752, rong: 200, y0: 132, y1: 846 }, oGuong24 = (l) => { const w = GU24.rong - l; return `M${GU24.x - w} ${GU24.y1 - l}V${GU24.y0 + 120}C${GU24.x - w} ${GU24.y0 + l - 10} ${GU24.x + w} ${GU24.y0 + l - 10} ${GU24.x + w} ${GU24.y0 + 120}V${GU24.y1 - l}Z` }
  /** Bản của truocGuong dành cho 试: gương rộng hơn, lùi sang phải, mực và bóng nhỏ lại. */
  const truocGuong24 = ({ them = [], sua, mac, truoc, ...K }) => ({
    lon: 4.3, dat: 890, ...K, vai: { bong: { ai: 'mucmacao', x: GU24.x, y: 830, lon: 0.57, rieng: 1, them }, muc: { ai: 'mucmacao', x: 318, them } },
    sua(the, ta, vai) {
      const p = the.muc, D = this.D; p.nhinRot *= 0.5; sua.call(this, the, ta, vai)
      Object.assign(the.bong, { dy: p.dy * 0.6, dx: p.dx * 0.4, q: p.q, gx: p.gx, gy: p.gy, rot: p.rot, nhinRot: p.nhinRot, nham: p.nham, mat: p.mat, bong: p.bong, chan: p.chan, tay: { T: { ...p.tay.T }, P: { ...p.tay.P } }, hien: ta > 0.4 && ta < D - 0.2 ? 1 : 0, mo: khoang(ta, 0.4, D - 0.2, 0.2), dat: 0 })
    },
    dung(x) {
      const D = this.D, s1 = san(x), G = el(x.sau, 'g'), m = x.vai.bong.m, M1 = x.vai.muc.m, w = el(null, 'g'), lat = el(w, 'g', { transform: `translate(${2 * GU24.x} 0) scale(-1 1)` }), id = maId('gd'); el(el(x.sau, 'clipPath', { id }), 'path', { d: oGuong24(24) }); m.g.replaceWith(w); lat.append(m.g); w.setAttribute('clip-path', `url(#${id})`); m.gVien.style.display = 'none'
      const anh = el(w, 'g'); anh.innerHTML = vach(`M${GU24.x - 128} 330L${GU24.x - 50} 214M${GU24.x - 128} 410L${GU24.x + 6} 214`, M.trang, 13, 'opacity=".75"')
      G.innerHTML = E(GU24.x, 884, 214, 18, SAN_DAM) + vach(`M${GU24.x - 140} 830L${GU24.x - 178} 880M${GU24.x + 140} 830L${GU24.x + 178} 880`, GO_DAM, 24) + mien(oGuong24(0), '#c98a3c') + mien(oGuong24(24), '#cfe2e6') + mien(`M${GU24.x - 170} ${GU24.y1 - 96}H${GU24.x + 170}V${GU24.y1 - 24}H${GU24.x - 170}Z`, '#bccfce', `clip-path="url(#${id})"`)
      const v1 = mac.call(this, x, 'muc'), v2 = mac.call(this, x, 'bong'), g = el(x.truoc, 'g')
      return (ta, the, { hien }) => {
        s1(hien); const h = kep(hien, 0, 1.05); G.style.display = h > 0.01 ? '' : 'none'; G.setAttribute('transform', `translate(${GU24.x} 884) scale(${f((0.7 + 0.3 * h) * 1000) / 1000} ${f(h * 1000) / 1000}) translate(${-GU24.x} -884)`); anh.style.opacity = f(khoang(ta, 0.45, D - 0.25, 0.2) * 100) / 100
        const p = tho(M1, the.muc, ta, D); this.goc1 = [M1, p]; v1(ta, the.muc); v2(ta, the.bong); ghi(g, truoc.call(this, ta, M1, p))
      }
    },
  })
  const muNi = mien(outline([[-55, 4], [-40, -7], [-26, -9, 0.4], [-28, -30], [-22, -46], [-6, -43], [0, -40, 0.6], [8, -45], [24, -44], [28, -28], [26, -9, 0.4], [42, -8], [55, 3], [36, 11], [0, 14], [-36, 11]]), M.de) + mien('M-27.500-20Q0-12 27.500-20L26.500-7Q0 1-26.500-7Z', M.son) + vach('M-50 4Q0 14 50 3', '#7d4a2a', 2.4)
  const kinhTron = [-1, 1].map((s) => `<circle cx="${s * 13}" cy="0" r="10.800" fill="#fffdf6" fill-opacity=".14" stroke="${M.nghe}" stroke-width="3.400"/>`).join('') + vach('M-2.500-1.500Q0-4 2.500-1.500M-23.500-2L-29-4M23.500-2L29-4', M.nghe, 3)
  const dongHoTay = (t) => vach('M-13 0H13', M.son, 9, 'style="stroke-linecap:butt"') + cham(0, 0, 8.6, M.trang, `stroke="${M.son}" stroke-width="2.4"`) + vach(`M0 0V-5M0 0L${f(3.4 * C(t))} ${f(3.4 * S(t))}`, M.muc, 1.6)
  const BAN = [508, 770], DEO = [[0.55, 1.35], [2.6, 3.4], [4.65, 5.5]]
  CANH.戴 = truocGuong({
    D: 10, them: ['mieng -50:0.95 6.35 cuoi 9.7 0'],
    dien: ['0.3 muc nhin phai', '1.75 muc mat vui 0.6', '3.55 muc mat tron 0.3', '3.9 muc mat vui 0.5', '5.0 muc nhin trai', '5.75 muc mat vui 0.4', '6.3 muc nhin phai', '7.0 muc mat nhayP 1', '8.3 muc nhin ta', '8.4 muc mat vui 1.2'],
    /** Chỗ của món i trong toạ độ riêng của mực: [x, y, góc, đã đeo tới đâu]. */
    mon(i, t, m, p) {
      const [a, b] = DEO[i], A = m.vaoRieng(p, [[BAN[0], BAN[1] - 18], [BAN[0] - 26, BAN[1] - 14], [BAN[0] + 30, BAN[1] - 10]][i]), u = muot((t - a - 0.12) / (b - a - 0.12)), T = duongTay(m, p, 'T', t), v = 0.7, w = 1 - v, tg = [0, 1].map((j) => w * w * T[0][j] + 2 * w * v * T[1][j] + v * v * T[2][j]), dir = (Math.atan2(T[2][1] - T[1][1], T[2][0] - T[1][0]) * 180) / PI + 90
      const B = [[1, -93 - 3 * rung(t, b, 18, 6)], [p.gx * 6.8, -66 + p.gy * 6.4 + 2 * rung(t, b, 20, 7)], tg][i]
      return [tron(A[0], B[0], u), tron(A[1], B[1], u) - [52, 16, 30][i] * S(u * PI), [-4 * u - 22 * S(u * PI), 14 * S(u * PI), dir * u][i], u]
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      // Giơ tay trái ra cho đồng hồ, rồi khoe.
      p.tay.T = phaTay(p.tay.T, { c: [-39 + 2 * S(ta * 2), -66], k: 1.1, dai: 60, nghi: false }, khoang(ta, 4.75, 9.6, 0.35))
      DEO.forEach(([a, b], i) => { const [X, Y] = this.mon(i, ta, m, p), [dx, dy] = [[34, 4], [27, -2], [9, 2]][i]; p.tay.P = phaTay(p.tay.P, { c: [X + dx * muot((ta - a) / 0.3), Y + dy], k: i === 2 ? 0.7 : 0.9, dai: 54, tr: 1, nghi: false }, khoang(ta, a - 0.32, b + 0.28, 0.24)); p.rot += [4, 3, -3][i] * xung(ta, a - 0.2, a + 0.35); p.q += 0.06 * rung(ta, b, 17, 6) })
      // Xong cả ba món: vuốt vành mũ, nghiêng người làm dáng.
      p.rot += -6 * khoang(ta, 6.4, 8.1, 0.35) + 3 * S(ta * 3) * khoang(ta, 8.2, 9.6, 0.3); p.tay.P = phaTay(p.tay.P, { c: [40, -92 + 2 * S(ta * 6)], k: 1.1, dai: 66, tr: 1, nghi: false }, khoang(ta, 6.5, 8.1, 0.25)); p.tay.P = phaTay(p.tay.P, { c: [40, -26], k: 1.6, dai: 60, nghi: false }, khoang(ta, 8.2, 9.7, 0.25)); p.q -= 0.02 * khoang(ta, 6.4, 9.6, 0.3)
    },
    mac(x, ten) { const g = nhomSau(x.vai[ten].m.tayTr), D = this.D; if (ten === 'muc') this.ghe = nhomTruoc(x.vai.muc.m.g); return (ta) => { const z = kep((ta - 0.3) / 0.25) * kep((D - 0.1 - ta) / 0.25); ghi(g, [2, 1, 0].map((i) => { const [X, Y, r, u] = this.mon(i, ta, ...this.goc1); return z < 0.02 || (ten === 'bong' && u <= 0) ? '' : dat([muNi, kinhTron, dongHoTay(ta * 0.8 - 1)][i], X, Y, r, z * (i ? 1 : 0.88)) }).join('')) } },
    truoc(ta, m, p) { const h = kep(nay((ta - 0.25) / 0.4), 0, 1.05) * kep((this.D - 0.1 - ta) / 0.3); ghi(this.ghe, h > 0.02 ? dat(E(0, 4, 84, 11, SAN_DAM) + vach('M-44-108L-56-2M44-108L56-2', GO_DAM, 15) + hop(-74, -124, 74, -102, 10, GO), BAN[0], 896, 0, 1, h) : ''); let d = ''; DEO.forEach(([, b], i) => { d += toe(...m.raSan(p, [[0, -106], [0, -66], [-46, -62]][i]), (ta - b) / 0.32, { n: 8, r: [170, 150, 62][i], d: [54, 44, 36][i], w: 11 }) }); for (const [a, px, py, r] of [[6.7, -40, -76, 44], [7.1, 30, -62, 40], [8.7, 44, -110, 38]]) { const w = xung(ta, a, a + 0.75); if (w) d += sao(...m.raSan(p, [px, py]), r * w, M.trang) } return d },
  })

  const DOI = [0.55, 3.2, 6.25], BAT = 5.0
  CANH.试 = truocGuong24({
    D: 10.4, them: ['mieng -52:0.95 1.1 bi 2.6 0 6.8 cuoi 7.5 cuoito 10.1 0'],
    dien: ['0.3 muc nhin phai', '0.95 muc nhin xuong', '1.55 muc nhin phai', '1.9 muc mat do 0.8', '3.6 muc mat chat 0.5', '4.15 muc nhin xuong', '4.6 muc mat chat 0.4', '5 muc mat hoang 0.8', '5.7 muc nhin phai', '6.95 muc mat long 0.6', '7.6 muc mat vui 0.9', '7.55 muc gat 0', '8.2 muc gat 0', '8.9 muc nhin ta', '9 muc mat vui 1.1'],
    ao(ta) {
      let i = -1; while (i + 1 < 3 && ta >= DOI[i + 1] - 0.05) i++; if (i < 0) return null
      const len1 = 1 - len(ta, DOI[i] - 0.05, 0.37), het = i < 2 ? kep((ta - DOI[i + 1] + 0.42) / 0.36) : 0, nayB = rung(ta, DOI[i] + 0.3, 17, 5), U = Math.max(len1, muot(het * 1.8)), cang = kep((ta - 3.5) / 0.3) * (1 + 0.25 * S(ta * 22) * khoang(ta, 4.5, BAT, 0.1)), bat = ta > BAT ? 1 + 0.4 * rung(ta, BAT, 18, 5) : 0, v = kep((het - 0.5) / 0.5)
      const o = [{ T: -45, B: -1, ws: 43 + 1.5 * nayB, wh: 63 + 4 * nayB, cn: 25, sau: 15, dai: 24 }, { T: -51, B: tron(-17, -22, kep(cang)), ws: 30.5 + 0.8 * bat, wh: 33 + 1.5 * bat, cn: 12, sau: 8, ngan: 0.62, cang, bat, dt: 22 }, { T: -53, B: -10 + 2 * nayB, ws: 33, wh: 42, cn: 15, sau: 14 }][i], cao = 108 * U, k = 1 - kep(U * 4)
      return { K: [KIEU_AO.thung, KIEU_AO.chat, KIEU_AO.vua][i], o: { ...o, T: o.T - cao, B: o.B - cao, trum: U > 0.25 ? 1 : 0, tay: { T: k, P: k }, tf: v > 0 ? `translate(${f(-150 * v ** 1.3)} ${f(-24 * v)}) rotate(${f(-50 * v)} 0 -140)` : len1 > 0.9 ? `translate(0 -150) scale(${f(kep((1 - len1) / 0.1 + 0.15) * 100) / 100}) translate(0 150)` : '' } }
    },
    sua(the, ta) {
      const p = the.muc, A = this.ao(ta)
      // Đổi áo: hai tay nắm gấu kéo xuống, hoặc giật áo cũ qua đầu ném đi.
      for (const t0 of DOI) { const k = khoang(ta, t0 - 0.42, t0 + 0.42, 0.14); if (A && k) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 38, Math.max(-128, A.o.B - 3)], k: 0.8, dai: 48, tr: 1, nghi: false }, k); p.q += -0.06 * xung(ta, t0 - 0.4, t0) + 0.07 * rung(ta, t0 + 0.3, 17, 6) }
      // Áo một: giơ hai ống tay dài thườn thượt lên ngó, vẩy vẩy.
      const r = khoang(ta, 1.1, 2.72, 0.25); p.rot += 4 * S(ta * 4.5) * r
      // Áo hai: nín thở, không cúi nổi, "tách".
      const c = khoang(ta, 3.6, BAT, 0.15), c2 = khoang(ta, 3.65, 5.8, 0.16); p.q += -0.07 * c + 0.14 * rung(ta, BAT, 16, 4); p.dx += 0.6 * S(ta * 50) * khoang(ta, 4.45, BAT, 0.15); p.dy -= 6 * xung(ta, BAT, BAT + 0.3)
      // Áo ba: vuốt nhẹ, xoay nghiêng hai bên ngắm, gật đầu, chống nạnh.
      const n = khoang(ta, 6.85, 7.5, 0.2), kh = khoang(ta, 7.5, 10.1, 0.22); p.rot += 5 * S((ta - 6.8) * 5) * n + 3 * S((ta - 8.7) * 3.4) * khoang(ta, 8.7, 10.1, 0.3)
      for (const [t, s] of [['T', -1], ['P', 1]]) for (const [b, k] of [[{ c: [s * 49, -52 + 9 * S(ta * 9)], k: 0.9, dai: 50 }, r], [{ c: [s * 55, -36 + 2 * S(ta * 20)], k: 0.4 }, c2], [{ c: [s * 50, -30], k: 0.9, dai: 48 }, n], [{ c: [s * 41, -25], k: 1.65, dai: 60 }, kh]]) if (k) p.tay[t] = phaTay(p.tay[t], { ...b, nghi: false }, k)
    },
    mac(x, ten) { const ve = macAo(x, ten, KIEU_AO.vua), D = this.D; return (ta, p) => { const A = this.ao(ta), z = kep((D - 0.08 - ta) / 0.25); if (A && z < 1) A.o.tf = `translate(0 -30) scale(${z.toFixed(3)}) translate(0 30)`; ve(ta, p, A && z > 0.02 ? A.o : null, A?.K) } },
    truoc(ta, m, p) {
      let d = ''; const u = (ta - BAT) / 0.26 // cái cúc bật tung, đập vào mặt gương "keng" rồi rơi xuống đất
      if (u > 0 && ta < 6.6) { const A = m.raSan(p, [0, -36]), B = [GU24.x - 70, 470], v = kep((u - 1) / 2.4), X = u < 1 ? tron(A[0], B[0], u) : tron(B[0], 556, v), Y = u < 1 ? tron(A[1], B[1], u) : tron(B[1], 896, v * v) - 60 * S(v * PI); d += dat(cham(0, 0, 17, M.trang, 'stroke="#b97f22" stroke-width="4"') + cham(-4, 0, 2.6, '#b97f22') + cham(4, 0, 2.6, '#b97f22'), X, Y, v < 1 ? ta * 900 : 0, kep((6.5 - ta) / 0.2)) + toe(...B, (u - 1) / 1.2, { n: 9, r: 26, d: 60, w: 11 }) + toe(...A, u / 1.2, { n: 9, r: 70, d: 70, w: 13 }) }
      for (const [a, px, py, r] of [[7.05, 40, -40, 42], [7.7, -40, -26, 46], [8.4, 38, -14, 36], [9.1, -36, -48, 40]]) { const w = xung(ta, a, a + 0.8); if (w) d += sao(...m.raSan(p, [px, py]), r * w, M.trang) }
      // Áo thứ ba vừa khít: tích xanh.
      const tich = nay((ta - 7.45) / 0.35) * kep((this.D - 0.1 - ta) / 0.25); if (tich > 0.02) d += `<g transform="translate(318 232) scale(${(tich * (1 + 0.1 * xung(ta, 8.3, 8.8))).toFixed(3)})">${cham(0, 0, 84, M.luc, 'stroke="#fffdf6" stroke-width="12"')}${vach('M-40 2L-12 30L42-28', M.trang, 24)}</g>`
      return d
    },
  })

  /* ================= 披: choàng tấm áo đỏ, buộc ở cổ, bay phấp phới ================= */
  const THAT = 2.45, GIO1 = 3.0
  CANH.披 = {
    lon: 4.95, dat: 890, D: 9.4, vai: { muc: { ai: 'mucmacao', x: 416, them: ['mieng -52:0.9 3.6 cuoi 9.1 0'] } },
    dien: ['0.3 muc nhin phai', '0.95 muc nhin ta', '1.75 muc nhin xuong', '2.55 muc nhin ta', '3.15 muc nhin trai', '3.5 muc mat gian 1.5', '3.5 muc nhin phai', '5.1 muc nhin ta', '5.15 muc mat vui 1.3', '6.6 muc nhin phai', '6.7 muc mat gian 1.4', '8.2 muc nhin ta', '8.2 muc mat vui 0.9'],
    /** Điểm (u ngang, v dọc) của tấm vải theo giờ, toạ độ riêng của mực: cầm bên tay, vung ngang ra sau lưng, rủ xuống vai, bay theo gió. */
    vai1(u, v, t) {
      const a = u - 0.5, P = [[62 + a * (12 + 26 * v), -62 + 62 * v + 3 * a], [a * (142 + 22 * v) + 12 * S(t * 7) * v, -104 - 9 * S(u * PI) + 66 * v + 5 * v * S(u * 9 - t * 12)], [a * (54 + 52 * v + 4 * S(t * 2 + v * 3)), -52 + 47 * v + 3 * S(u * 11 + t * 2) * v], [a * 54 * (1 - v) + v * (112 + 10 * S(t * 3.1)) + 10 * a * v, -52 + v * (4 + 60 * a) + 28 * v * v * a + 12 * v * S(v * 5.4 - t * 8.5 + u * 1.3) - 4 * v * S(t * 1.7)]]
      const k = [len(t, 0.55, 0.42), len(t, 1.25, 0.42), len(t, GIO1, 0.7) * (1 - len(t, this.D - 0.55, 0.4))]; let q = P[0]; for (let i = 0; i < 3; i++) q = pha2(q, P[i + 1], k[i]); return q
    },
    sua(the, ta) {
      const p = the.muc, D = this.D, rg = len(ta, 0.55, 0.42), Q = this.vai1(tron(0.5, 0.97, rg), 0.03, ta), Q0 = this.vai1(0.03, 0.03, ta); p.nhinRot *= 0.6
      p.tay.P = phaTay(p.tay.P, { c: [Q[0], Q[1] + 2], k: 0.7, dai: 54, tr: 1, nghi: false }, khoang(ta, 0.02, 1.62, 0.22)); p.rot += -6 * xung(ta, 0.4, 0.8) + 9 * xung(ta, 0.8, 1.5); p.q += 0.07 * xung(ta, 0.35, 0.75) - 0.06 * xung(ta, 0.8, 1.4); p.tay.T = phaTay(p.tay.T, { c: [Q0[0], Q0[1] + 2], k: 0.7, dai: 54, tr: 1, nghi: false }, khoang(ta, 0.72, 1.62, 0.22))
      // Buộc nút ở cổ: hai tay chụm lại, giật ra hai bên một cái. Gió tới thì chống nạnh, ưỡn ngực.
      const b = khoang(ta, 1.72, THAT + 0.3, 0.2), giat = xung(ta, THAT - 0.08, THAT + 0.3), h = khoang(ta, GIO1 + 0.15, D - 0.3, 0.3); p.q += 0.06 * rung(ta, THAT, 18, 6) - 0.05 * h
      for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * (8 + 3 * S(ta * 16) + 22 * giat), -39 + 2 * S(ta * 16 + s)], k: 1.3, dai: 58, tr: 1, nghi: false }, b); p.tay[t] = phaTay(p.tay[t], { c: [s * 41, -25], k: 1.65, dai: 60, nghi: false }, h) }
      const nhac = 3 * h * (1 + S(ta * 2.6)); p.rot += -3.5 * h + 1.2 * S(ta * 2.6) * h; p.dy -= nhac; p.chan = (i, c) => [c[0] * (1 + 0.18 * h), c[1] + nhac]
    },
    dung(x) {
      const s1 = san(x), m = x.vai.muc.m, sau = el(m.gSau, 'g'), tr = el(m.gTruoc, 'g'), co = nhomTruoc(m.gMat), g = el(x.sau, 'g'), D = this.D
      return (ta, the, { hien }) => {
        s1(hien); const z = kep(nay((ta - 0.02) / 0.3), 0, 1.06) * kep((D - 0.1 - ta) / 0.28); let d = ''
        if (z > 0.02) { const N = 9, P = [], Q = (u, v) => this.vai1(u, v, ta); for (let i = 0; i <= N; i++) P.push([...Q(0, i / N), 1]); for (let i = 1; i < 6; i++) { const [a, b] = Q(i / 6, 1); P.push([a, b + (i % 2 ? 1.6 : -1.6), 1]) } for (let i = N; i >= 0; i--) P.push([...Q(1, i / N), 1]); P[N][2] = 0.4; P[N + 6][2] = 0.4
          d = `<g transform="scale(${z.toFixed(3)})">` + mien(outline(P), M.son) + [0.3, 0.52, 0.74].map((u) => vach('M' + Array.from({ length: 8 }, (_, i) => Q(u, (i + 2) / 10).map(f).join(' ')).join('L'), DO_DAM, 2.4)).join('') + '</g>' }
        const sauLung = ta > 0.6; ghi(sau, sauLung ? d : ''); ghi(tr, sauLung ? '' : d)
        const k = kep((ta - 1.55) / 0.25) * z, n = nay((ta - THAT) / 0.3) * z; ghi(co, k > 0.02 ? `<g opacity="${f(k * 100) / 100}">${mien('M-29-52Q0-37 29-52L30-43Q0-27-30-43Z', M.son) + vach('M-28-46Q0-31 28-46', DO_DAM, 2)}</g>` + (n > 0.02 ? dat(vach('M0 2Q-6 10-8 17M0 2Q7 9 6 18', M.nghe, 4) + no(0.52, M.nghe, '#b97f22'), 0, -36, ta > GIO1 ? 3 * S(ta * 7) : 0, n) : '') : '')
        ghi(g, DO_CANH.dt.vetGio(40, 190, 940, 520, ta * 0.8, khoang(ta, GIO1 - 0.25, D - 0.5, 0.4), { huong: -1, n: 7, day: 8 }))
      }
    },
  }

  /* ================= 晒: áo ướt trên dây, nắng lên, áo khô bay phất phơ ================= */
  const UOT = [175, 196, 204], KHO = [255, 253, 246], XPH = 392, LPH = 3.95, YPH = 330, khoAo = (t) => len(t, 2.0, 3.3), phaMau = (a, b, k) => `rgb(${a.map((v, i) => Math.round(tron(v, b[i], k)))})`
  const theAoPhoi = (t) => { const k = khoAo(t), w = len(t, 4.7, 0.8), a = (o) => 0.5 + 0.5 * S(t * 4.6 - o); return { T: [tron(82, 58, k) - 26 * w * a(0), tron(91, 72, k) - 46 * w * a(0.9)], P: [tron(82, 58, k) - 30 * w * a(0.9), tron(91, 72, k) - 52 * w * a(1.9)] } }
  const coAoPhoi = (t) => { const k = khoAo(t); return { co: 14, dinh: -116, vai: [33, -108], nach: [tron(30, 33, k), -76], lai: tron(29, 38, k), l1: 30, l2: tron(37, 32, k), w0: tron(10.5, 13.5, k), w1: tron(8.5, 11.5, k) } }
  NHAN_VAT.aophoi = vat('Áo phơi', 128, 116, ao2(theAoPhoi(0), coAoPhoi(0)).D, { x: 13.5, y: -76, to: 1.5 }, () => [], { mau: { mau: `rgb(${UOT})` }, mauMat: M.muc })
  CANH.晒 = {
    lon: LPH, dat: 884, D: 10, vai: { sun: { ai: 'mattroi', x: 800, y: 268, lon: 0.4 }, ao: { ai: 'aophoi', x: XPH, y: YPH + 116 * LPH }, muc: { ai: 'muctinh', x: 852, y: 932, lon: 0.94 } },
    dien: ['0.1 ao mat buon 1.9', '0.5 sun nhin trai', '1.0 sun mat vui 1', '0.4 muc nhin ao', '2.0 ao nhin len', '2.6 ao nhin ta', '3.3 ao mat ngu 1.3', '4.75 ao mat tron 0.35', '5.1 ao mat vui 1.8', '5.4 muc mat vui 1.6', '7 ao nhin phai', '7.3 ao mat vui 2', '7.6 muc mat vui 1.7', '7.2 sun nhin ta', '9.3 muc nhin ta'],
    sua(the, ta, vai) {
      const a = the.ao, s = the.sun, p = the.muc, D = this.D, k = khoAo(ta), w = len(ta, 4.7, 0.8); for (const t of ['sun', 'ao']) { the[t].nhinRot = 0; the[t].dat = 0 } p.dat *= 0.3; p.nhinRot *= 0.6
      s.q += -0.05 * nay((ta - 0.95) / 0.4) * (1 - len(ta, D - 0.6, 0.4)) + 0.02 * S(ta * 6) * khoang(ta, 1, 5, 0.3); nin(vai.sun.m, s, ta, D)
      a.q += tron(-0.05, 0, k) * muot(ta / 0.3) + 0.035 * S(ta * 4.6 + 0.6) * w + 0.05 * rung(ta, 4.75, 16, 5); neo(vai.ao.m, a, [0, -110], [XPH, YPH - 2 + 14 * (1 - k)], 1.2 * S(ta * 1.8) * (1 - w) - (5 + 5 * S(ta * 2.3)) * w)
      // Che mắt nhìn trời, rồi vẫy với cái áo đang vẫy.
      p.tay.P = phaTay(p.tay.P, { c: [25, -70], k: 1.3, dai: 60, tr: 1, nghi: false }, khoang(ta, 1.0, 3.6, 0.3)); const v = khoang(ta, 5.35, 9.3, 0.3); p.tay.T = phaTay(p.tay.T, { c: [-46 - 7 * S(ta * 9), -92], k: 0.9, dai: 58, nghi: false }, v); p.dy -= 5 * Math.abs(S(ta * 4.6)) * v
    },
    dung(x) {
      const { sau } = x, troi = el(sau, 'path', { d: 'M0 0H1024V1024H0Z', fill: '#a9d0e4' }), tia = el(sau, 'g'), co = el(sau, 'g'), day = DO_CANH.dayPhoi(sau, { x0: 80, x1: 704, y: YPH - 4, dat: 872, vong: 10 }), nuoc = el(sau, 'g'), m = x.vai.ao.m, g = el(x.truoc, 'g'), kepAo = el(x.truoc, 'g'), D = this.D, soc = el(m.gAo, 'g'), vien = el(m.gThan, 'g'); for (const v of Object.values(x.vai)) { v.m.gVien.style.display = 'none'; v.m.g.style.setProperty('--bong', '#5d7a4c') }
      co.innerHTML = mien('M-20 786Q260 752 520 776T1044 762V1050H-20Z', '#a5bd8f') + vach('M60 940l8-22l8 22M560 962l8-22l8 22M330 978l8-22l8 22M948 968l8-22l8 22', '#5d7a4c', 6)
      const GIOT = Array.from({ length: 24 }, (_, i) => ({ t: 0.25 + 4 * (i / 24) ** 1.75, x: [-26, 14, -44, 27, -6, 44][i % 6], tay: i % 6 === 2 || i % 6 === 5 }))
      return (ta, the, { hien }) => {
        const h = kep(hien), k = khoAo(ta), A = ao2(theAoPhoi(ta), coAoPhoi(ta)), T = tho(m, the.ao, ta, D); troi.style.opacity = h; co.setAttribute('transform', `translate(0 ${f(300 * (1 - h))})`)
        doiDang(m, ta > 0.02 && ta < D - 0.02 ? A.D : ta < 1 ? m.D : ao2(theAoPhoi(D), coAoPhoi(D)).D); m.g.style.setProperty('--muc', phaMau(UOT, KHO, k)); const W = tron(29.5, 60, k * k), lam = phaMau([64, 104, 140], [90, 143, 184], k), n = phaMau([150, 172, 182], [216, 205, 182], k), z = kep((ta - 0.05) / 0.3) * kep((D - 0.1 - ta) / 0.25), an = (s) => (z > 0.02 ? `<g opacity="${f(z * 100) / 100}">${s}</g>` : '')
        ghi(soc, an(vach(`M${f(-W)}-54Q0-49 ${f(W)}-54M${f(-W)}-38Q0-33 ${f(W)}-38M${f(-W)}-22Q0-17 ${f(W)}-22`, lam, 7, 'style="stroke-linecap:butt"'))); ghi(vien, an(mien('M-14-117Q0-103 14-117L12-120H-12Z', n) + vach('M-14-115Q0-101 14-115', lam, 3.6) + [A.T, A.P].map((o) => mien(o.cuff(-1, 7, 0.6), lam)).join('') + (k < 0.75 ? vach('M-17-98Q-20-70-15-60M20-96Q24-70 19-10M-20-14Q-23-6-21-2M-30.500-78L-29.500-24M30.500-78L29.500-24', n, 2.4, `opacity="${f(1 - k)}"`) : '')))
        day.ve(hien, 24 * (1 - k), XPH, 3 * S(ta * 4.6) * len(ta, 4.7, 0.8))
        // Ba luồng nắng từ mặt trời xuống áo.
        const n1 = khoang(ta, 0.95, D - 0.45, 0.6); ghi(tia, n1 > 0.02 ? [[-46, 0], [10, 0.7], [70, 1.5]].map(([o, f0]) => mien(`M770 214L${f(tron(770, 210 + o * 3.1, n1))} ${f(tron(214, 890, n1))}H${f(tron(770, 330 + o * 3.1, n1))}Z`, '#fbeec2', `opacity="${f((0.42 + 0.16 * S(ta * 2.4 + f0)) * n1 * 100) / 100}"`)).join('') : '')
        ghi(kepAo, h > 0.4 && z > 0.02 ? [-1, 1].map((s) => { const [X, Y] = m.raSan(T, [s * 25, -109]); return dat(kepNho(0, 0), X, Y + 14, s * 3, 0.62 * z) }).join('') : '')
        // Giọt rơi: lúc đầu dồn dập, sau thưa dần. Vũng nước cạn dần theo áo.
        let d = '', v = ''; const vg = kep(ta / 0.6) * (1 - len(ta, 3.4, 2.4)); if (vg > 0.02) v = E(XPH, 872, 176 * vg, 20 * vg, '#5b9fd0') + E(XPH - 40, 867, 60 * vg, 6 * vg, '#9cc9e6')
        for (const c of GIOT) { const u = ta - c.t; if (u < 0 || u > 1.15) continue; const [X, Y] = m.raSan(T, c.tay ? (c.x < 0 ? A.T.h : A.P.h) : [c.x, 1]), y = u < 0.35 ? 0 : 950 * (u - 0.35) ** 2, r = 11 * kep(u / 0.3); if (Y + y < 866) d += mien(`M${f(X)} ${f(Y + y - r * 1.2)}c${f(r * 0.5)} ${f(r * 1.1)} ${f(r)} ${f(r * 1.5)} ${f(r)} ${f(r * 2.2)}a${f(r)} ${f(r)} 0 0 1 ${f(-2 * r)} 0c0 ${f(-r * 0.7)} ${f(r * 0.5)} ${f(-r * 1.1)} ${f(r)} ${f(-r * 2.2)}Z`, '#5b9fd0'); else { const w = kep((u - 0.35 - Math.sqrt((866 - Y) / 950)) / 0.22); if (w < 1) v += E(X, 870, 14 + 44 * w, 3 + 7 * w, 'none', `stroke="#dcecf4" stroke-width="${f(5 * (1 - w))}"`) } }
        // Hơi nước lượn lên khỏi áo.
        const hoi = khoang(ta, 2.2, 5.6, 0.6); if (hoi > 0.02) for (const [i, [px, py]] of [[-52, -84], [-26, -112], [0, -116], [28, -112], [54, -80]].entries()) { const u = (ta * 0.62 + i * 0.29) % 1, [X, Y] = m.raSan(T, [px, py]), a = 1 - Math.abs(u * 2 - 1); d += vach(`M${f(X)} ${f(Y - 24 - 120 * u)}q-20 -20 0 -40t0 -40t0 -36`, M.trang, f(12 * a), `opacity="${f(hoi * a * 90) / 100}"`) }
        for (const [a, px, py, r] of [[5.05, -30, -92, 40], [5.4, 30, -30, 48], [6.3, -22, -14, 38], [8.0, 26, -92, 42]]) { const w = xung(ta, a, a + 0.8); if (w) d += sao(...m.raSan(T, [px, py]), r * w, M.trang) }
        ghi(nuoc, v); ghi(g, d)
      }
    },
  }

  /* ================= 裁 量: cùng một thợ may, thước dây trên cổ ================= */
  const THUOC = '#f0c93f', THUOC_DAM = '#a87a1c'
  const vachThuoc = (x, y0, y1, r) => Array.from({ length: Math.floor((y1 - y0) / 4) }, (_, i) => `M${x} ${f(y0 + 3 + i * 4)}h${i % 2 ? r * 0.55 : r}`).join('')
  /** Thước dây vắt cổ. sang: để cất đi lúc đang đo. */
  const thuocCo = (an = () => 1) => [{ lop: 'than', thu: 0, goc: [0, -48], lac: 0.25, sang: an, ve: vach('M-22-51Q0-34 22-51', THUOC, 7.5) + mien(goc([[-27, -51, 2], [-18, -48, 2], [-17, -12, 1], [-26, -13, 1]]), THUOC) + mien(goc([[18, -48, 2], [27, -51, 2], [27, -20, 1], [18, -19, 1]]), THUOC) + vach(vachThuoc(-25.6, -46, -14, 4.6) + vachThuoc(22, -46, -21, 4.6), THUOC_DAM, 1.3) + mien('M-26.200-15L-16.900-14L-16.900-11L-26-12Z M18-22L27-23L27-19L18-18Z', '#8f9592') }]
  NHAN_VAT.thomay = { ...NHAN_VAT.mucmacao, ten: 'Mực thợ may', mon: () => thuocCo() }
  NHAN_VAT.thomaydo = { ...NHAN_VAT.mucmacao, ten: 'Mực thợ may (đang đo)', mon: () => thuocCo((t) => 1 - khoang(t, 0.5, 6.9, 0.12)) }

  const VAI_MAU = '#4a9187', VAI_DAM = '#37766d', CX = 512, CY = 706, PHAN = [0.45, 2.35], CAT = [2.85, 6.35], NHAC = 6.75
  const RAP = [[0, 122], [-80, 122], [-76, -26], [-134, 18], [-192, -48], [-92, -122], [-38, -122], [-20, -98], [0, -92], [20, -98], [38, -122], [92, -122], [192, -48], [134, 18], [76, -26], [80, 122]], RAP_D = 'M' + RAP.map((p) => p.join(' ')).join('L') + 'Z'
  CANH.裁 = {
    lon: 4.4, dat: 640, D: 10, vai: { muc: { ai: 'thomay', x: CX, them: ['mieng -52:0.9 7.5 cuoi 9.7 0'] } },
    dien: ['0.3 muc nhin xuong', '2.45 muc mat vui 0.35', '7.2 muc nhin ta', '7.6 muc mat vui 2'],
    /** Đầu mũi kéo (hay viên phấn) trên nét rập ở mức k 0…1: [x, y, góc hướng đi]. */
    diem(k) { const q = DO_CANH.dt.doDuong(RAP_D), l = q.L * kep(k), a = q.tai(Math.max(0, l - 22)), b = q.tai(Math.min(q.L, l + 22)), c = q.tai(l); return [CX + c[0], CY + c[1], (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / PI] },
    phan: (t) => muot((t - PHAN[0]) / (PHAN[1] - PHAN[0])), cat: (t) => { const u = kep((t - CAT[0]) / (CAT[1] - CAT[0])); return u + 0.012 * S(u * 7 * 2 * PI) * (u < 1 ? 1 : 0) },
    keo(t) { const [x, y, g] = this.diem(this.cat(t)), vao = nay((t - 2.45) / 0.35), ra = muot((t - 6.4) / 0.3), a = (g * PI) / 180, lui = 78; return { X: tron(790, x - C(a) * lui, vao) + 160 * ra, Y: tron(560, y - S(a) * lui, vao) - 40 * ra, g: g + 90, k: 1.5 * vao * (1 - ra), mo: t > CAT[0] && t < CAT[1] ? 0.5 + 0.5 * S((t - CAT[0]) * 14) : 0.2 } },
    sua(the, ta, vai) {
      const p = the.muc, D = this.D; p.nhinRot *= 0.5; p.dat = 0
      const [X, Y] = this.diem(this.phan(ta)), k = khoang(ta, 0.12, 2.5, 0.25); tayToi(vai, the, 'muc', 'P', [X + 16, Y - 16], k, { k: 0.35, dai: 54, tr: 1 })
      const q = this.keo(ta), [hx, hy] = quay([0, 44 * 1.5], q.g), c = khoang(ta, 2.45, 6.7, 0.22); tayToi(vai, the, 'muc', 'P', [q.X + hx, q.Y + hy], c, { k: 0.35, dai: 54, tr: 1 })
      // Tay trái giữ mép vải; đầu dõi theo tay làm.
      tayToi(vai, the, 'muc', 'T', [CX - 262, 580], khoang(ta, 0.2, NHAC - 0.1, 0.25), { k: 0.5, dai: 50, tr: 1 }); const dx = tron(X, q.X, len(ta, 2.4, 0.4)) - CX; const lam = khoang(ta, 0.4, 6.4, 0.3); p.gx = tron(p.gx, dx / 260, lam); p.gy = tron(p.gy, 0.9, lam); p.rot += (dx / 55) * lam; p.dy += 3 * lam
      const u = this.nhac(ta), n = khoang(ta, NHAC, D - 0.25, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, 'muc', t, [CX + s * 82 * 1.0 + u.lac * 2, u.Y - 116], n, { k: 0.7, dai: 50, tr: 1 }); p.q += 0.05 * xung(ta, NHAC, NHAC + 0.3) - 0.03 * khoang(ta, 7.4, 9.6, 0.3); p.rot += 2.5 * S(ta * 3.4) * khoang(ta, 7.6, 9.6, 0.3)
    },
    nhac(t) { const u = nay((t - NHAC - 0.15) / 0.55) * (1 - len(t, this.D - 0.35, 0.3)); return { u, Y: tron(CY, 566, u), lac: 5 * rung(t, NHAC + 0.55, 9, 2) + 1.4 * S(t * 2.2) * kep(u) } },
    dung(x) {
      const s1 = san(x, 840), ban = el(x.truoc, 'g'), m = x.vai.muc.m, D = this.D, g = el(x.truoc, 'g'), L = DO_CANH.dt.doDuong(RAP_D).L
      const w = nhomTruoc(m.g); w.append(ban); m.g.before(w); const tren = nhomSau(m.g) // mặt bàn che chân mực nhưng nằm dưới tay: vẽ mặt bàn trước mặt thân, tay vẽ lại phía trên
      tren.append(ban); const tayG = nhomSau(tren)
      return (ta, the, { hien }) => {
        const h = kep(hien, 0, 1.05), p = tho(m, the.muc, ta, D), u = this.nhac(ta), c = this.cat(ta), ph = this.phan(ta); s1(hien); if (!tayG.firstChild) tayG.append(m.tayTr); tayG.setAttribute('transform', `matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})`); tayG.style.display = hien > 0.05 ? '' : 'none'
        ban.style.display = h > 0.01 ? '' : 'none'; ban.setAttribute('transform', `translate(0 ${f(560 * (1 - h))})`)
        const rap = `translate(${CX} ${CY})`, vai0 = `M-298-176L300-180L304 172Q150 180 0 175T-302 178Z`
        let s = mien(goc([[104, 508, 16], [920, 508, 16], [976, 908, 18], [48, 908, 18]]), GO) + mien(goc([[48, 890, 8], [976, 890, 8], [970, 946, 10], [54, 946, 10]]), GO_DAM) + vach('M150 540H330M740 530H880M92 860H190M850 868H930', '#94602f', 5)
        s += `<g transform="${rap}"><path d="${vai0}" fill="${VAI_MAU}"/>` + vach('M-298-150L-262-176M304 146L270 172', VAI_DAM, 5)
        if (u.u > 0.01) s += mien(RAP_D, GO, `stroke="${GO_DAM}" stroke-width="5" stroke-linejoin="round"`) + vach('M-60 60H20M-30-60H70', '#94602f', 5); else { if (ph > 0.005) s += duongDut(RAP_D, ph, { mau: M.trang, w: 7, net: 17, ho: 12 }); if (c > 0) s += `<path d="${RAP_D}" fill="none" stroke="#6b4423" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${f(L * c)} 99999"/>` }
        ghi(ban, s + '</g>')
        // Phấn, kéo, và miếng áo vừa nhấc lên.
        let d = ''; const kp = khoang(ta, 0.2, 2.5, 0.15); if (kp > 0.02) { const [X, Y] = this.diem(ph); d += dat(hop(-15, -11, 15, 11, 5, M.trang, 'stroke="#d8cdb6" stroke-width="3"'), X + 5, Y - 5, 35, kp) + E(X + 22, Y - 20, 18, 16, M.muc) }
        const q = this.keo(ta); if (ta > 2.45 && q.k > 0.05) { const [hx, hy] = quay([0, 44 * q.k], q.g); d += dat(hinhKeo(q.mo, { mau: M.son }), q.X, q.Y, q.g, q.k) + E(q.X + hx, q.Y + hy, 20, 20, M.muc) }
        if (u.u > 0.01) { d += dat(mien(RAP_D, VAI_MAU, `stroke="${VAI_DAM}" stroke-width="4" stroke-linejoin="round"`) + vach('M-76-22Q-70 40-66 100M76-22Q70 40 66 100M-34-114Q0-70 34-114', VAI_DAM, 5), CX + u.lac * 2, u.Y, u.lac, 1); for (const s1 of [-1, 1]) d += E(CX + s1 * 84 + u.lac * 2, u.Y - 114, 19, 23, M.muc, `transform="rotate(${s1 * 20} ${CX + s1 * 84} ${f(u.Y - 114)})"`)
          for (let i = 0; i < 7; i++) { const v = (ta - NHAC - 0.3 - i * 0.07) / 0.8; if (v > 0 && v < 1) d += dat(mien('M-13-6L12-9L4 12Z', VAI_MAU), CX + [-150, -96, -40, 24, 70, 128, 170][i] + 14 * S(v * 9 + i), 600 + 260 * v * v, 300 * v + i * 50, 1 - v * v * 0.6) } }
        for (const [a, X, Y, r] of [[7.5, 372, 520, 48], [7.9, 660, 640, 54], [8.5, 380, 660, 42]]) { const z = xung(ta, a, a + 0.8); if (z) d += sao(X, Y, r * z, M.trang) } ghi(g, d)
      }
    },
  }

  /* 量: thước vòng quanh cái bụng, con số nhảy theo */
  const XTH = 238, XBE = 664, YBE = 888, LBE = 4.7, EO = -42, VONG = [0.75, 1.75]
  const COTB = [[-118.5, 12, 0], [-108, 23, 0], [-96, 32, 1], [-87.5, 32.5, 2], [-82.5, 23.5, 3], [-74, 24.5, 6], [-66, 26.5, 11], [-58, 29, 19], [-50, 31, 24], [-42, 31.5, 26.5], [-34, 30.5, 26], [-26, 26, 25]]
  const ngangB = (y, k) => { let i = 1; while (i < COTB.length - 1 && COTB[i][0] < y) i++; const a = COTB[i - 1], b = COTB[i], u = kep((y - a[0]) / (b[0] - a[0])); return tron(a[1], b[1], u) + tron(a[2], b[2], u) * k }
  const thanTron = (k) => { const P = COTB.map(([y], i) => [ngangB(y, k) + (i % 2 ? 0.5 : -0.3), y, i === 4 ? 0.5 : i === 3 ? 0.8 : 1]), x = 15 + 14 * k; return outline([[0, -124, 1], ...P, [x, -14, 1], [0, -14, 1], [-x, -14, 1], ...P.map(([a, b, c]) => [-a + 0.6, b - 0.4, c]).reverse()]) }
  const HOP = [2.7, 4.35]
  CANH.量 = {
    lon: LBE, dat: YBE, D: 10.4, vai: { beo: { ai: 'mucbeo', x: XBE, them: ['aomaubung', `maHong ${HOP[0] + 0.3} ${HOP[1]}`, `mieng -53:0.9 ${HOP[0]} hau ${HOP[0] + 0.25} bi ${HOP[1]} hato ${HOP[1] + 0.35} cuoi 5.6 0 8 cuoito 10.1 0`] }, muc: { ai: 'thomaydo', x: XTH, lon: 0.96 } },
    dien: ['0.3 muc nhin beo', '0.5 beo nhin muc', '1.9 beo nhin xuong', '2.0 muc nhin xuong', '2.75 beo mat chat 1.6', '2.9 muc nhin beo', '4.35 beo mat tron 0.4', '4.4 muc mat hoang 0.8', '4.8 beo mat vui 1', '5.4 muc nhin phai', '6.9 muc nhin xuong', '6.5 beo nhin muc', '8.0 muc nhin ta', '8.1 muc mat vui 1.8', '8.05 beo mat vui 2'],
    /** Bụng: hóp vào cho nhỏ, nín không nổi thì bung ra to hơn trước. */
    bung: (t) => 0.78 - 0.5 * len(t, HOP[0], 0.4) * (t < HOP[1] ? 1 : 0) + (t >= HOP[1] ? 0.3 + 0.3 * rung(t, HOP[1], 15, 3.2) - 0.5 * Math.exp(-(t - HOP[1]) * 22) * 1.6 : 0) - 0.3 * len(t, 9.95, 0.3) + 0.012 * S(t * 40) * khoang(t, 3.4, HOP[1], 0.2) + 0.035 * S(t * 8) * khoang(t, 8, 9.8, 0.3),
    so(t) { return Math.round((40 + 74 * this.bung(t)) * kep((t - VONG[0]) / (VONG[1] - VONG[0]))) },
    sua(the, ta, vai) {
      const p = the.muc, b = the.beo, k = (this.k = this.bung(ta)), mb = vai.beo.m; doiDang(mb, ta < 0.02 || ta > this.D - 0.02 ? mb.D : thanTron(k)); p.nhinRot *= 0.6; b.nhinRot *= 0.4
      b.chan = (i, c) => [c[0] * 1.15, c[1] + 0.5]; b.q += -0.05 * khoang(ta, HOP[0], HOP[1], 0.2) + 0.06 * rung(ta, HOP[1], 15, 4); b.dx += 0.5 * S(ta * 44) * khoang(ta, 3.5, HOP[1], 0.2)
      const xuoi = khoang(ta, 0.4, 7.6, 0.3); for (const [t, s] of [['T', -1], ['P', 1]]) { b.tay[t] = phaTay({ ...b.tay[t], c: [s * (42 + 14 * k), -20] }, { c: [s * 40, -98 + 2 * S(ta * 3 + s)], k: 1, dai: 58, nghi: false }, xuoi * (1 - len(ta, 5.6, 0.4))); b.tay[t] = phaTay(b.tay[t], { c: [s * (22 + 5 * C(ta * 5)), -38 + s * 5 * S(ta * 5)], k: 1.2, dai: 60, tr: 1, nghi: false }, khoang(ta, 7.95, 10.1, 0.3)) }
      // Thợ may: luồn đầu thước ra sau, kéo vòng về, giữ chỗ hai đầu gặp nhau.
      const M0 = this.mep(ta, vai, the), giu = khoang(ta, 0.4, 5.75, 0.25); tayToi(vai, the, 'muc', 'P', [M0[0] - 8, M0[1]], giu, { k: 0.4, dai: 52, tr: 1 }); p.rot += 6 * giu + 3 * S(ta * 8) * khoang(ta, VONG[0], VONG[1], 0.2) - 6 * xung(ta, HOP[1], HOP[1] + 0.5); p.dx += 5 * giu
      // Ghi vào sổ: tay trái cầm sổ, tay phải cầm bút.
      const g = khoang(ta, 6.2, 10.1, 0.3), v = khoang(ta, 6.95, 7.9, 0.12); p.tay.T = phaTay(p.tay.T, { c: [-24, -24], k: 1.1, dai: 50, tr: 1, nghi: false }, g); p.tay.P = phaTay(p.tay.P, { c: [31 + 7 * S(ta * 17) * v + 9 * kep((ta - 7) / 0.9) * v - 4, -24 + 4 * C(ta * 23) * v], k: 1, dai: 54, tr: 1, nghi: false }, khoang(ta, 6.3, 8.15, 0.25))
    },
    mep(ta, vai, the) { const m = vai.beo.m; return m.raSan(tho(m, the.beo, ta, this.D), [-ngangB(EO, this.k) * 0.66, EO + 6.5]) },
    dung(x) {
      const s1 = san(x), mb = x.vai.beo.m, m = x.vai.muc.m, D = this.D, bang = nhomSau(mb.gThan), day = nhomTruoc(m.g), g = el(x.truoc, 'g'), soTay = nhomTruoc(m.tayTr), id = maId('sg'), { so, bongThoai } = DO_CANH.dt
      return (ta, the, { hien }) => {
        s1(hien); const p = the.muc, B = tho(mb, the.beo, ta, D), k = this.k, u = kep((ta - VONG[0]) / (VONG[1] - VONG[0])), het = 1 - len(ta, 5.75, 0.3), z = khoang(ta, 0.45, 6.1, 0.12)
        // Dải thước trước bụng: ló ra từ mép phải, chạy về mép trái theo chiều cong của bụng.
        const w = ngangB(EO, k) + 1.2, N = 22, R = (v) => { const a = tron(0, PI, v); return [w * C(a), EO - 1 + 9.5 * S(a)] }, v1 = kep((u - 0.35) / 0.65) * 0.79 * kep((het - 0.1) / 0.9)
        let s = ''; if (v1 > 0.02 && z > 0) { const T0 = [], B0 = []; let t1 = ''; for (let i = 0; i <= N; i++) { const [X, Y] = R((v1 * i) / N); T0.push(`${f(X)} ${f(Y - 4.6)}`); B0.unshift(`${f(X)} ${f(Y + 4.6)}`) } for (let i = 1; i < 26; i++) { const v = i / 26; if (v > v1) break; const [X, Y] = R(v); t1 += `M${f(X)} ${f(Y + 4.6)}v${i % 3 ? -3 : -5.4}` } s = mien('M' + [...T0, ...B0].join('L') + 'Z', THUOC, `stroke="${THUOC_DAM}" stroke-width=".8"`) + vach(t1, THUOC_DAM, 1.2) } ghi(bang, s)
        // Đoạn thước từ tay thợ ra sau lưng khách.
        const [HX, HY] = this.mep(ta, x.vai, the), [LX, LY] = mb.raSan(B, [-w + 3, EO - 2]); ghi(day, z > 0.02 && het > 0.2 && ta < 5.8 ? vach(`M${f(HX - 14)} ${f(HY + 4)}L${f(LX + 4)} ${f(LY)}M${f(HX - 20)} ${f(HY + 6)}q${f(-16 + 4 * S(ta * 3))} 60 ${f(4 * S(ta * 3))} 118`, THUOC, 32) : '')
        // Con số trong bong bóng, nảy theo cái bụng.
        const n = khoang(ta, VONG[0] + 0.1, 6.35, 0.25), bat = 1 + 0.22 * xung(ta, HOP[1], HOP[1] + 0.4); let d = n > 0.02 ? bongThoai(366, 208, HX, HY - 40, n, dat(so(0, 2, this.so(ta), 112, ta > HOP[1] && ta < HOP[1] + 0.9 ? M.son : M.muc), 0, 0, 0, bat), { rong: 330, cao: 190, t: ta }) : ''
        const [CX1, CY1] = mb.raSan(B, [0, EO]); d += toe(CX1, CY1, (ta - HOP[1]) / 0.36, { n: 12, r: 285, d: 70, w: 15 })
        ghi(g, d)
        // Cuốn sổ mở trước ngực (toạ độ riêng của thợ may), con số hiện dần theo nét bút.
        const q = kep(nay((ta - 6.25) / 0.3), 0, 1.06) * kep((10.2 - ta) / 0.25), v = kep((ta - 6.95) / 0.9), but = khoang(ta, 6.4, 8.1, 0.15)
        ghi(soTay, q > 0.02 ? dat(hop(-29, -18, 29, 19, 3, M.son) + hop(-26, -16, 26, 16, 2, M.trang) + `<clipPath id="${id}"><path d="M-30-30H${f(-22 + 46 * v)}V30H-30Z"/></clipPath><g clip-path="url(#${id})">${so(1, 0, this.so(5.7), 23, M.muc)}</g>` + vach('M-26-19V-13M-16-19V-13M-6-19V-13M4-19V-13M14-19V-13M24-19V-13', '#6f7674', 2), 2, -23, -4, q) + (but > 0.02 ? dat(mien('M0 0L4-7H-4Z', '#e8c89a') + mien('M-4-7H4V-34H-4Z', M.nghe) + mien('M-4-34H4V-39H-4Z', M.hong) + cham(0, -1, 1.3, M.muc), p.tay.P.c[0] - 7, p.tay.P.c[1] + 6, 30, but) : '') : '')
      }
    },
  }
  DO_THEM.aomaubung = () => []

  /* ================= 染: áo trắng nhúng chậu nước tím ================= */
  const TIM = '#8a4a9c', TIM_DAM = '#6d3780', YN = 762, NHUNG = [[0.65, 1.0, 1.25, 1.6], [2.05, 2.4, 3.55, 4.0]]
  CANH.染 = {
    lon: 4.9, dat: 772, D: 10, vai: { muc: { ai: 'mucmacao', x: 512, them: ['mieng -52:0.9 6.25 hau 6.8 0 7.9 cuoi 9.7 0'] } },
    dien: ['0.3 muc nhin xuong', '1.6 muc mat tron 0.4', '2.0 muc nhin xuong', '4.05 muc mat long 0.8', '4.05 muc nhin xuong', '4.9 muc nhin trai', '5.75 muc nhin phai', '6.2 muc mat tron 0.7', '6.95 muc nhin ta', '7.9 muc nhin ta', '8 muc mat vui 1.6'],
    /** Cổ áo cao bao nhiêu: hai lần nhúng, lần đầu nửa áo, lần sau chìm hẳn cả tay. */
    cao(t) { const [a, b] = NHUNG, k = (q) => muot((t - q[0]) / (q[1] - q[0])) * (1 - muot((t - q[2]) / (q[3] - q[2]))); return 534 + 112 * k(a) + 234 * k(b) + 14 * S(t * 11) * khoang(t, 2.5, 3.5, 0.2) },
    sua(the, ta, vai) {
      const p = the.muc, Y = this.cao(ta), X = 512 + 30 * S(ta * 8) * khoang(ta, 2.45, 3.55, 0.2), ben = len(ta, 4.75, 0.45); p.dat = 0; p.nhinRot *= 0.4
      const chim = kep((Y - 534) / 234); p.dy += 9 * chim; p.q += 0.06 * chim; p.rot += (X - 512) * 0.09
      this.ao = { X: tron(X, 236, ben), Y: tron(Y, 486, ben), g: 9 * ben + (3 * S(ta * 2.4) + 6 * rung(ta, 5.15, 7, 1.6)) * ben, ben }
      const cam = khoang(ta, 0.05, 9.75, 0.2), H = (s) => { const [a, b] = quay([s * 27 * 4.5, 14], this.ao.g); return [this.ao.X + a, this.ao.Y + b] }; tayToi(vai, the, 'muc', 'T', ben > 0.02 ? pha2(H(-1), [this.ao.X, this.ao.Y + 8], ben) : H(-1), cam, { k: 0.5, dai: 50, tr: 1 }); tayToi(vai, the, 'muc', 'P', H(1), cam * (1 - len(ta, 4.7, 0.3)), { k: 0.5, dai: 50, tr: 1 })
      // Ơ, tay tím rồi! Giơ lên nhìn, lật qua lật lại, rồi chấm một cái lên má.
      const nhin = khoang(ta, 5.4, 9.6, 0.35), ma = khoang(ta, 7.35, 7.85, 0.2); p.tay.P = phaTay(p.tay.P, { c: [47 + 3 * S(ta * 8), -84 + 2 * S(ta * 4)], k: 0.9, dai: 58, nghi: false }, nhin); p.tay.P = phaTay(p.tay.P, { c: [25, -52], k: 1.4, dai: 62, tr: 1, nghi: false }, ma); p.rot += 4 * khoang(ta, 5.6, 7.2, 0.3) + 3 * S(ta * 3.2) * khoang(ta, 8, 9.6, 0.3)
    },
    dung(x) {
      const s1 = san(x), m = x.vai.muc.m, D = this.D, sauC = el(x.sau, 'g'), aoG = el(x.truoc, 'g'), nuoc = el(x.truoc, 'g'), g = el(x.truoc, 'g'), ma = nhomTruoc(m.matG), id = maId('nh'), id2 = maId('nh'), cp = el(el(x.sau, 'clipPath', { id }), 'path', { d: `M0 0H1024V${YN - 6}Q512 ${YN + 34} 0 ${YN - 6}Z` }), mucNuoc = el(el(x.sau, 'clipPath', { id: id2 }), 'path')
      const K = (mau, dam, ong) => ({ mau, dam, ong, rong: [9, 9], hoa: ({ T, sau, cn }) => vach(`M${-cn} ${T}Q0 ${T + sau * 2} ${cn} ${T}M-16 ${T + 28}Q-20 ${T + 42}-17 ${T + 52}M20 ${T + 30}Q18 ${T + 44} 21 ${T + 54}`, dam, 2.4) }), TRANG = K(M.trang, '#d8cdb6', '#f3ecdb'), TIMK = K(TIM, TIM_DAM, '#7f4391'), o = { T: 0, B: 58, ws: 30, wh: 37, cn: 13, sau: 9, dt: 24 }
      const [n1, n2] = NHUNG.map((q) => q[1]), RIM = 268
      return (ta, the, { hien }) => {
        const h = kep(hien, 0, 1.05), a = this.ao, p = the.muc, B = tho(m, p, ta, D), gn = (3 * S(ta * 6) + 14 * rung(ta, n1, 14, 4) + 14 * rung(ta, NHUNG[1][1], 14, 3)); s1(hien); if (!nuoc.parentNode) return
        const cl = `translate(512 912) scale(${f((0.6 + 0.4 * h) * 1000) / 1000} ${f(h * 1000) / 1000}) translate(-512 -912)`; for (const q of [sauC, nuoc]) { q.style.display = h > 0.01 ? '' : 'none'; q.setAttribute('transform', cl) }
        ghi(sauC, '')
        // Chậu gỗ hai đai: nửa sau của miệng chậu và mặt nước nằm sau tấm áo, thành trước che phần chìm.
        const than = mien(`M${512 - RIM} ${YN}Q512 ${YN + 78} ${512 + RIM} ${YN}L${512 + RIM - 42} 884Q512 940 ${512 - RIM + 42} 884Z`, GO) + vach(`M${512 - RIM + 12} ${YN + 44}Q512 ${YN + 122} ${512 + RIM - 12} ${YN + 44}M${512 - RIM + 34} ${YN + 100}Q512 ${YN + 172} ${512 + RIM - 34} ${YN + 100}`, '#6f7674', 12) + vach([-176, -92, 0, 92, 176].map((X) => `M${512 + X} ${f(YN + 38 - (X * X) / 1500 + 14)}L${f(512 + X * 0.86)} ${f(914 - (X * X) / 1400)}`).join(''), GO_DAM, 5)
        ghi(nuoc, '') ; const mieng1 = E(512, YN, RIM, 42, GO_DAM) + E(512, YN + 3, RIM - 18, 32, TIM) + vach(`M${f(400 + gn * 2)} ${YN + 14}q40 8 90 6M${f(560 - gn * 2)} ${YN - 10}q40-4 84 2`, '#b27cc2', 6)
        // Áo: mức nhuộm dâng theo lần nhúng sâu nhất tới giờ.
        const tim = ta < n1 ? 0 : ta < NHUNG[1][1] ? 0.56 * kep((ta - n1 + 0.25) / 0.25) : 1, S0 = 4.5 - 0.95 * a.ben, hienAo = kep(nay((ta - 0.08) / 0.3), 0, 1.06) * kep((D - 0.1 - ta) / 0.28), y0 = 62 * (1 - tim), v = [-3 + 2 * S(ta * 3), -3 + 2 * S(ta * 3 + 1)]
        mucNuoc.setAttribute('d', `M-90 ${f(y0)}Q-50 ${f(y0 - 5)}-20 ${f(y0)}T40 ${f(y0 - 1)}T90 ${f(y0)}V90H-90Z`)
        const ao1 = hienAo > 0.02 ? dat((tim < 1 ? aoRoi(TRANG, o, v, ta) : '') + (tim > 0 ? (tim < 1 ? `<g clip-path="url(#${id2})">${aoRoi(TIMK, o, v, ta)}</g>` : aoRoi(TIMK, o, v, ta)) : ''), a.X, a.Y, a.g, S0 * hienAo) : ''
        const trongChau = a.ben < 0.3
        // Tay nhuộm tím: vẽ lại khúc bàn tay của mực.
        let tay = ''; if (ta > NHUNG[1][1] && ta < D - 0.1) for (const t of ['T', 'P']) { const [A, B1, C1] = duongTay(m, p, t, ta), w = rongTay(3.9, 2.9, 2.6), [ta1, ta2] = [0.7, 1]; if (p.tay[t].nghi === false) tay += mien(khucTua(A, B1, C1, w, ta1, ta2), TIM) }
        const T1 = `matrix(${m.maTran(B).map((q) => q.toFixed(3)).join(' ')})`, bamTay = ta < 4.72 ? [-1, 1].map((s) => { const [X, Y] = quay([s * 27 * S0, 14], a.g); return E(a.X + X, a.Y + Y, 19, 23, ta > NHUNG[1][1] ? TIM : M.muc, `transform="rotate(${s * 20} ${f(a.X + X)} ${f(a.Y + Y)})"`) }).join('') : E(a.X, a.Y + 6, 22, 24, TIM)
        const tayAo = khoang(ta, 0.2, 9.7, 0.1) > 0.5 ? bamTay : ''
        ghi(aoG, `<g transform="${cl}" opacity="${f(kep(h * 3) * 100) / 100}">${mieng1}</g><g ${trongChau ? `clip-path="url(#${id})"` : ''}><g transform="${T1}">${ta > 4.6 ? '' : tay}</g>${ao1}${tayAo}</g><g transform="${cl}" opacity="${f(kep(h * 3) * 100) / 100}">${than}</g>` + (ta > 4.6 ? `<g transform="${T1}">${tay}</g>` : ''))
        // Vết tím trên má; bọt, giọt nhỏ từ gấu áo.
        ghi(ma, ta > 7.6 ? dat(cham(0, 0, 4.6, TIM) + cham(5, 3, 2.2, TIM) + cham(-3, 5, 1.8, TIM), 24 + p.gx * 6, -53 + p.gy * 6, 0, nay((ta - 7.6) / 0.2) * kep((D - 0.1 - ta) / 0.2)) : '')
        let d = ''; for (const [i, t0] of [...Array(10).keys()].map((i) => [i, 1.45 + i * 0.09]).concat([...Array(18).keys()].map((i) => [i + 3, 3.75 + i * 0.12]))) { const u = (ta - t0) / 0.42; if (u > 0 && u < 1) { const X = a.ben > 0.05 ? a.X - 120 + ((i * 97) % 230) : 512 - 140 + ((i * 97) % 280), y0 = a.Y + 58 * S0, y1 = a.ben > 0.05 ? 900 : YN + 8, r = 9 * kep(u * 5); if (y0 < y1 - 10) d += mien(`M${f(X)} ${f(tron(y0, y1, u * u) - r * 1.8)}q${r} ${f(r * 1.4)} ${r} ${f(r * 2)}a${r} ${r} 0 1 1 ${f(-2 * r)} 0q0 ${f(-r * 0.6)} ${r} ${f(-2 * r)}Z`, TIM) } }
        for (const t0 of [NHUNG[0][1] - 0.12, NHUNG[1][1] - 0.1]) for (let i = 0; i < 8; i++) { const u = (ta - t0 - (i % 3) * 0.03) / 0.55, s = i % 2 ? 1 : -1; if (u > 0 && u < 1) d += cham(f(512 + s * (90 + i * 22) + s * 60 * u), f(YN - (60 + i * 17) * 4 * u * (1 - u)), f((13 - i) * (1 - u * 0.5)), TIM) }
        const bot = khoang(ta, 2.45, 3.7, 0.2); if (bot > 0.02) for (let i = 0; i < 9; i++) { const u = (ta * 1.5 + i * 0.37) % 1; d += `<circle cx="${f(512 + ((i * 131) % 400) - 200)}" cy="${f(YN + 6 - 10 * u)}" r="${f((8 + (i % 3) * 6) * S(u * PI) * bot)}" fill="#c79ad4" stroke="${M.trang}" stroke-width="2.5"/>` }
        for (const [a1, X, Y, r] of [[4.05, 360, 540, 50], [4.35, 664, 660, 46]]) { const z = xung(ta, a1, a1 + 0.7); if (z) d += sao(X, Y, r * z, M.trang) } ghi(g, d)
      }
    },
  }

  /* ================= 织: con thoi qua lại, vải hoa dài dần ================= */
  /** Đưa hai cánh tay của một mực ra lớp ngoài cùng, đè lên khung cửi, lên tóc. Gọi mỗi khung với tư thế đã qua tho(). */
  const tayNgoai = (cha, m) => { const g = el(cha, 'g'); return (p, h) => { if (!g.firstChild) g.append(m.tayTr); g.setAttribute('transform', `matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})`); g.style.display = h > 0.05 ? '' : 'none' } }
  const chuoiGio = (t0, D) => D.reduce((a, d) => [...a, a[a.length - 1] + d], [t0]), LUOT = chuoiGio(0.6, [0.85, 0.8, 0.7, 0.62, 0.54, 0.5, 0.48, 0.48, 0.5, 0.56]), KEOVAI = 7.0
  /** Lượt thứ mấy, đang ở phần nào của lượt. */
  const lan = (moc, t) => { let i = 0; while (i < moc.length - 1 && t >= moc[i + 1]) i++; const n = moc.length - 1; return t < moc[0] ? [0, 0] : i >= n ? [n, 0] : [i, (t - moc[i]) / (moc[i + 1] - moc[i])] }
  const hoaVai = (X, Y, r, m1, m2) => [0, 1, 2, 3, 4].map((i) => { const a = (i * 72 - 90) * PI / 180; return cham(f(X + C(a) * r * 0.62), f(Y + S(a) * r * 0.62), f(r * 0.44), m1) }).join('') + cham(f(X), f(Y), f(r * 0.3), m2)
  CANH.织 = {
    lon: 4.7, dat: 690, D: 10, vai: { muc: { ai: 'mucmacao', x: 512, them: ['mieng -52:0.8 7.4 cuoi 9.7 0'] } },
    dien: ['0.3 muc nhin xuong', '7.0 muc nhin xuong', '7.5 muc mat vui 0.8', '8.4 muc nhin ta', '8.5 muc mat vui 1.3'],
    thoi(t) { const [i, u] = lan(LUOT, t), v = muot(kep((u - 0.06) / 0.56)), a = i % 2 ? 1 : -1; return 512 + 270 * (a - 2 * a * v) },
    dap: (t) => { const [, u] = lan(LUOT, t); return xung(u, 0.62, 1) },
    /** Vải thò ra khỏi xà trước bao nhiêu: mỗi lần dập lược dài thêm một khúc. */
    dai: (t) => { const [i, u] = lan(LUOT, t); return 10 + 18 * (i + (u > 0.72 ? nay((u - 0.72) / 0.28) : 0)) + 40 * nay((t - KEOVAI) / 0.4) },
    sua(the, ta, vai) {
      const p = the.muc, X = this.thoi(ta), lam = khoang(ta, 0.3, 6.85, 0.25), d = this.dap(ta) * lam; p.dat = 0; p.nhinRot *= 0.4; p.gx = tron(p.gx, (X - 512) / 270, lam); p.gy = tron(p.gy, 0.7, lam); p.rot += ((X - 512) / 80) * lam; p.dy += 5 * d; p.q += 0.03 * d
      for (const [t, s] of [['T', -1], ['P', 1]]) { const gan = kep(1 - Math.abs(X - (512 + s * 292)) / 190); tayToi(vai, the, 'muc', t, [512 + s * (356 - 36 * gan), 628 - 34 * (1 - gan) + 26 * d], lam, { k: 0.6, dai: 56, tr: 1 }) }
      // Xong: hai tay vuốt tấm vải trên xà, gật gù.
      const v = khoang(ta, 6.95, 9.7, 0.3); for (const [t, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, 'muc', t, [512 + s * (150 + 60 * S(ta * 4)), 690], v, { k: 0.6, dai: 56, tr: 1 }); p.rot += 3 * S(ta * 4) * v
    },
    dung(x) {
      const s1 = san(x, 850), m = x.vai.muc.m, D = this.D, ghe = el(x.sau, 'g'), sau = el(x.truoc, 'g'), thoiG = el(x.truoc, 'g'), tren = el(x.truoc, 'g'), tay = tayNgoai(x.truoc, m), g = el(x.truoc, 'g'), id = maId('vai')
      ghe.innerHTML = mien(goc([[352, 688, 8], [672, 688, 8], [672, 720, 8], [352, 720, 8]]), GO_NHAT) + vach('M392 720V880M632 720V880', GO_DAM, 20, 'style="stroke-linecap:butt"')
      const N = 30, soi = (le, lech) => { let d = ''; for (let i = le; i < N; i += 2) { const u = i / (N - 1) * 2 - 1; d += `M${f(512 + u * 236)} 566L${f(512 + u * 262)} ${f(606 + lech)}L${f(512 + u * 280)} 658` } return vach(d, M.trang, 3.4) }
      return (ta, the, { hien }) => {
        const h = kep(hien, 0, 1.05), p = tho(m, the.muc, ta, D), [i, u] = lan(LUOT, ta), X = this.thoi(ta), L = Math.max(6, this.dai(ta)) * kep(h), d = this.dap(ta), co = `translate(512 930) scale(${f((0.75 + 0.25 * h) * 1000) / 1000} ${f(h * 1000) / 1000}) translate(-512 -930)`; s1(hien); tay(p, hien)
        for (const q of [ghe, sau, thoiG, tren]) { q.style.display = h > 0.01 ? '' : 'none'; q.setAttribute('transform', co) }
        // Khung, xà sau, sợi dưới, vải đã dệt từ đường dệt tới xà trước.
        const lech = (i % 2 ? -1 : 1) * 9 * (u > 0.62 ? 1 - 2 * muot((u - 0.62) / 0.38) : 1), chay = L % 31
        ghi(sau, vach('M262 560L196 700M762 560L828 700', GO_DAM, 30) + soi(0, lech) + mien('M229 655H795L806 706H218Z', M.son) + [0, 1].map((k) => { const y = 655 + ((chay + k * 31) % 62) * 0.8; return y < 704 ? vach(`M${f(230 - (y - 655) * 0.2)} ${f(y)}H${f(794 + (y - 655) * 0.2)}`, k ? M.nghe : DO_DAM, 5, 'style="stroke-linecap:butt"') : '' }).join(''))
        const sx = i % 2 ? 794 : 230, so1 = ta > LUOT[0] && ta < 6.9 ? vach(`M${sx} 657Q${f((sx + X) / 2)} ${f(640 + 12 * kep(u * 2))} ${f(X)} 630`, M.son, 5) : ''
        ghi(thoiG, so1 + dat(mien('M-74 0Q-40-23 0-23Q40-23 74 0Q40 23 0 23Q-40 23-74 0Z', GO_NHAT, `stroke="${GO_DAM}" stroke-width="4"`) + hop(-32, -11, 32, 11, 11, GO_DAM) + hop(-25, -9, 25, 9, 7, M.son) + vach('M-12-8V8M0-8V8M12-8V8', DO_DAM, 3), X, 628 + 4 * S(ta * 30) * (u > 0.06 && u < 0.6 ? 1 : 0), 0, 1.75))
        // Sợi trên, lược dập, xà trước, tấm vải hoa rủ xuống.
        const yl = 588 + 56 * d, wl = 252 + (yl - 566) * 0.3, luoc = [...Array(24).keys()].map((k) => `M${f(512 - wl + 18 + k * (2 * wl - 36) / 23)} ${f(yl)}v20`).join('')
        const Y1 = 722 + L, song = 5 * S(ta * 3), khoe = (j) => khoang(ta, 7.5, 9.6, 0.3) * Math.max(0, S(ta * 6 - j * 0.9)), hang = (v, k) => { const y = Y1 - v; if (y < 690) return ''; const XX = [-228, -152, -76, 0, 76, 152, 228]
          return k === 0 ? XX.map((a, j) => hoaVai(512 + a, y, 25 * (1 + 0.24 * khoe(j)), j % 2 ? M.nghe : M.trang, j % 2 ? M.trang : M.nghe)).join('') : k === 1 ? [-190, -114, -38, 38, 114, 190].map((a) => dat(mien('M0-24C8-19 13-12 14-5L9-3C11 5 11 10 9 15L5 23L1 15L-3 23L-7 15C-11 10-11 5-9-3L-14-5C-13-12-8-19 0-24Z', M.trang) + cham(-4, 1, 1.9, M.son) + cham(4, 1, 1.9, M.son), 512 + a, y, 0, 1.25)).join('') : vach(`M224 ${f(y)}${'l24-13l24 13'.repeat(12)}`, k === 2 ? M.nghe : M.hongNhat, 6) }
        ghi(tren, soi(1, -lech) + vach(luoc, GO_DAM, 3.4) + hop(512 - wl, yl - 15, 512 + wl, yl + 5, 8, GO) + hop(512 - wl + 6, yl + 18, 512 + wl - 6, yl + 28, 5, GO) + mien(goc([[256, 548, 9], [768, 548, 9], [768, 574, 9], [256, 574, 9]]), GO)
          + vach('M196 690V924M828 690V924', GO, 34, 'style="stroke-linecap:butt"') + vach('M196 868H828', GO_DAM, 16)
          + `<clipPath id="${id}"><path d="M224 700H800V${f(Y1)}Q${f(660 + song * 3)} ${f(Y1 + 8 + song)} 512 ${f(Y1)}T224 ${f(Y1)}Z"/></clipPath><g clip-path="url(#${id})"><path d="M220 696H804V1000H220Z" fill="${M.son}"/>${hang(30, 2)}${hang(70, 0)}${hang(120, 1)}${hang(166, 3)}${hang(208, 0)}</g>` + vach([...Array(24).keys()].map((k) => `M${236 + k * 24} ${f(Y1 + 1 + 3 * S(k * 0.5 + ta * 3))}v13`).join(''), M.trang, 4) + mien(goc([[172, 694, 12], [852, 694, 12], [852, 728, 12], [172, 728, 12]]), GO_NHAT) + cham(196, 711, 9, GO_DAM) + cham(828, 711, 9, GO_DAM))
        let e = ''; for (const [a, X1, Y2, r] of [[7.2, 300, 800, 46], [7.5, 716, 850, 50], [8.4, 560, 770, 40]]) { const z = xung(ta, a, a + 0.8); if (z) e += sao(X1, Y2, r * z, M.trang) } ghi(g, e)
      }
    },
  }

  /* ================= 编: ba lọn tóc bện thành bím ================= */
  const TOC = ['#c67f36', '#dfa152', '#ab6728']
  NHAN_VAT.emtoc = { ...NHAN_VAT.emgai, ten: 'Mực em gái xoã tóc', tuThe: { T: 'xoe', P: 'xoe' }, mon: () => [{ lop: 'than', thu: 0, goc: [0, -34], vien: 1, ve: mien(vay(-38, 33.6, 46, -7), M.kem) + eo(-38, 33.6, M.hongNhat, 3) }, { lop: 'truoc', thu: 1, goc: [0, -80], vien: 1, ve: mien('M0-103C-14-102-26-90-33-80C-39-74-40-62-35-58C-30-56-26-62-24-68C-14-72-8-78 0-85C9-78 20-72 27-68C33-68 37-74 33-80C26-90 14-102 0-103Z', '#c67f36') }] }
  const BEN = chuoiGio(1.05, [0.62, 0.58, 0.52, 0.47, 0.42, 0.38, 0.35, 0.33, 0.32, 0.32, 0.33, 0.36, 0.42]), NO = 6.75, NB = BEN.length - 1
  CANH.编 = {
    lon: 5, dat: 890, D: 10.2, vai: { me: { x: 240, lon: 0.86, them: ['mieng -50:0.9 7.3 cuoi 9.9 0'] }, con: { ai: 'emtoc', x: 758, y: 800, lon: 1.34, them: ['mieng -38:0.9 1.2 0 7.2 cuoito 9.9 0'] } },
    dien: ['0.3 me nhin con', '0.4 con nhin ta', '1.0 me nhin xuong', '2.3 con mat chat 0.45', '2.9 con nhin me', '4.2 con nhin phai', '4.7 con mat vui 1', '5.9 con nhin me', '7.2 me nhin con', '7.3 me mat vui 1', '7.6 con nhin ta', '7.75 con mat vui 2', '8.6 me nhin con', '8.7 me mat vui 1.2'],
    goc(vai, the, ta) { const m = vai.con.m; return m.raSan(tho(m, the.con, ta, this.D), [-35, -63]) },
    /** Điểm và hướng trên bím ở mức u 0…1. Lúc bện: mẹ kéo chếch về mình; xong thì thả rủ xuống, đung đưa. */
    bim(A, ta, u) {
      const tha = muot((ta - 7.55) / 0.4), lac = 46 * rung(ta, 7.75, 6.5, 0.9) + 40 * S(ta * 5.2 - 0.9) * khoang(ta, 8.1, 9.7, 0.3), P = [A, pha2([A[0] - 54, A[1] + 52], [A[0] - 44, A[1] + 50], tha), pha2([A[0] - 98, A[1] + 120], [A[0] - 50 + lac * 0.5, A[1] + 160], tha), pha2([A[0] - 104, A[1] + 262], [A[0] - 36 + lac, A[1] + 280], tha)]
      const v = 1 - u, q = (i) => v ** 3 * P[0][i] + 3 * v * v * u * P[1][i] + 3 * v * u * u * P[2][i] + u ** 3 * P[3][i], d = (i) => v * v * (P[1][i] - P[0][i]) + 2 * v * u * (P[2][i] - P[1][i]) + u * u * (P[3][i] - P[2][i]); return [q(0), q(1), Math.atan2(d(1), d(0))]
    },
    /** Đầu ba lọn: khe -1 0 1 quanh hướng bím, cách chỗ bện s phần. */
    khe(A, ta, k, s) { const [i, u] = lan(BEN, ta), z = (i + muot(u)) / NB, [X, Y, a] = this.bim(A, ta, z), xoe = len(ta, 0.45, 0.45) * (1 - 0.72 * len(ta, BEN[NB], 0.3)), r = s * (124 - 52 * z), n = k * 58 * xoe * (0.35 + 0.65 * s); return [X + C(a) * r - S(a) * n, Y + S(a) * r + C(a) * n] },
    sua(the, ta, vai) {
      const p = the.me, c = the.con, [i, u] = lan(BEN, ta), v = i < NB ? muot(u) : 0, h = S(v * PI), le = i % 2; c.dat = 0; c.nhinRot *= 0.4; p.nhinRot *= 0.4
      // Mỗi nhịp bện đầu con bị kéo nhẹ về phía mẹ; lần thứ hai hơi đau, nhắm tịt mắt.
      const ben = khoang(ta, 0.95, 6.5, 0.2); c.rot -= 1.5 * ben + 2.2 * h * ben + 5 * xung(ta, 2.25, 2.75); c.rot += 9 * S(ta * 5.2) * khoang(ta, 8.05, 9.7, 0.3); p.rot += 5 * khoang(ta, 0.4, 7.4, 0.35) + 1.6 * (le ? 1 : -1) * h * ben
      const A = this.goc(vai, the, ta), giu = khoang(ta, 0.3, 7.6, 0.25), B = this.bim(A, ta, 1), n = len(ta, NO - 0.35, 0.25)
      for (const [t, k] of [['P', 1], ['T', -1]]) { const chinh = le ? k < 0 : k > 0, q = this.khe(A, ta, -k * (1 - (chinh ? 1 : 0.35) * h), 0.86), no1 = [B[0] + k * 34 * (1 + 0.5 * xung(ta, NO, NO + 0.5)), B[1] + 6 - 14 * xung(ta, NO - 0.2, NO + 0.4)]; const den = pha2(q, no1, n), m = vai.me.m, va = m.raSan(p, [-26, -47]); tayToi(vai, the, 'me', t, den, giu, { k: t === 'P' ? 0.5 : -0.75, dai: t === 'P' ? 56 : (Math.hypot(den[0] - va[0], den[1] - va[1]) / m.s) * 1.12, tr: 1 }) } // tay xa võng xuống để không che mắt mẹ
      p.tay.T = phaTay(p.tay.T, { c: [-33, -24], k: 0.9, nghi: false }, len(ta, 7.4, 0.3) * (1 - len(ta, 9.8, 0.3))); c.tay.T = phaTay(c.tay.T, { c: [-8, -27], k: 0.9, dai: 44, tr: 1, nghi: false }, khoang(ta, 0.2, 10, 0.25))
      p.tay.P = phaTay(p.tay.P, { c: [44, -92 + 3 * S(ta * 7)], k: 0.9, dai: 52, tr: 1, nghi: false }, khoang(ta, 8.2, 9.8, 0.3)); c.tay.P = phaTay(c.tay.P, { c: [36, -24], k: 0.9, dai: 40, nghi: false }, khoang(ta, 0.1, 10.1, 0.25)); for (const t of ['P']) c.tay[t] = phaTay(c.tay[t], { c: [phia(t) * 43, -52 + 5 * S(ta * 10.4 + phia(t))], k: 0.9, dai: 44, nghi: false }, khoang(ta, 7.8, 9.8, 0.25))
    },
    dung(x) {
      const s1 = san(x), D = this.D, ghe = el(x.sau, 'g'), m = x.vai.me.m, bim = el(x.truoc, 'g'), tay = tayNgoai(x.truoc, m), g = el(x.truoc, 'g'), khucLon = (A, P1, P2, w0, w1, mau) => mien(khucTua(A, P1, P2, (k) => tron(w0, w1, k) * (1 - 0.55 * kep((k - 0.8) / 0.2)), 0, 1), mau)
      ghe.innerHTML = E(758, 892, 150, 14, SAN_DAM) + mien(goc([[634, 792, 10], [882, 792, 10], [876, 826, 10], [640, 826, 10]]), GO_NHAT) + vach('M672 826L656 888M844 826L860 888', GO_DAM, 22)
      return (ta, the, { hien }) => {
        const h = kep(hien, 0, 1.05); s1(hien); ghe.style.display = h > 0.01 ? '' : 'none'; ghe.setAttribute('transform', `translate(758 890) scale(${h.toFixed(3)}) translate(-758 -890)`); tay(tho(m, the.me, ta, D), hien)
        const A = this.goc(x.vai, the, ta), [i, u] = lan(BEN, ta), v = i < NB ? muot(u) : 0; let s = ''
        // Ai đang ở khe nào sau i lượt: chẵn thì lọn khe phải bắt chéo vào giữa, lẻ thì lọn khe trái.
        const o = [0, 1, 2], mauO = []; for (let k = 0; k < i; k++) { const a = k % 2 ? 0 : 2; mauO.push(o[a]); [o[a], o[1]] = [o[1], o[a]] }
        const le = i % 2 ? 0 : 2, z = (i + v) / NB, goc0 = this.bim(A, ta, z), xong = i >= NB
        const lon1 = [0, 1, 2].map((b) => { let k = b - 1; if (!xong && b === le) k *= 1 - v; else if (!xong && b === 1) k = (le - 1) * v; return { b, k, tren: b === le ? 1 : 0 } }).sort((a, b) => a.tren - b.tren)
        for (const { b, k } of lon1) { const P1 = this.khe(A, ta, k * 1.15, 0.5), P2 = this.khe(A, ta, k * 0.9, xong ? 0.8 : 1.25); s += khucLon([goc0[0], goc0[1]], P1, P2, 19, 21 - 5 * z, TOC[o[b]]) }
        // Các mắt bím đã bện, mắt sau đè mắt trước.
        for (let k = 0; k <= i && k < NB; k++) { const e = k < i ? 1 : v; if (e < 0.05) continue; const [X, Y, a] = this.bim(A, ta, (k + 0.35) / NB), s2 = k % 2 ? -1 : 1, r = 1.12 - 0.3 * (k / NB); s += dat(mien('M-26 0C-22-15 0-19 18-11C27-6 28 4 20 10C4 19-18 15-26 0Z', TOC[k < i ? mauO[k] : o[le]]) + vach('M-14 1Q2-6 16-1', '#8a4f1c', 2.2), X + S(a) * s2 * 13 * r, Y - C(a) * s2 * 13 * r, (a * 180) / PI + s2 * 36, r * 1.42 * (0.4 + 0.6 * e)) }
        s = E(f(A[0]), f(A[1]), 27, 25, TOC[0]) + s
        const n = nay((ta - NO) / 0.35), B = this.bim(A, ta, 1); if (n > 0.02) s += dat(no(2, M.hong, M.trang), B[0], B[1] - 2, (B[2] * 180) / PI - 90 + 8 * rung(ta, NO + 0.3, 12, 3), n)
        const k0 = kep(h) * kep((D - 0.05 - ta) / 0.25); ghi(bim, k0 > 0.02 ? `<g transform="translate(${f(A[0])} ${f(A[1])}) scale(${k0.toFixed(3)}) translate(${f(-A[0])} ${f(-A[1])})">${s}</g>` : '')
        let d = toe(B[0], B[1], (ta - NO - 0.05) / 0.36, { n: 9, r: 96, d: 34, w: 10 }); for (const [a, X, Y, r] of [[2.35, A[0] - 20, A[1] - 90, 34], [7.9, 560, 470, 46], [8.6, 880, 560, 50]]) { const q = xung(ta, a, a + 0.7); if (q) d += sao(X, Y, r * q, a < 3 ? M.son : M.trang) } ghi(g, d)
      }
    },
  }
}
