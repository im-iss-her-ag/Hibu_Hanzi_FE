/* 22 (phần đầu). KÍCH THƯỚC: 大小巨微高低矮长短宽广厚薄粗细.
   Chữ đối nhau dùng chung đúng một khung cảnh, chỉ khác một điểm: 大小 (cùng con mực, cùng quả táo), 高矮 (cùng thước tường), 长短 (cùng con mực, cùng màu khăn), 厚薄 (cùng lát bánh mì), 粗细 (cùng tán lá). */
{
  const { len, khoang, xung, rung, tayToi, nin, hop, E } = DO_CANH.tien, { goc, diBo, dam, muiTen } = DO_CANH
  const NEN = '#d3c4a2', GO = '#a8703c', GO_DAM = '#7d4f28', CO = '#a5bd8f', CO_DAM = '#5d7a4c'
  const sua1 = (e, d) => { if (e.cu !== d) e.innerHTML = e.cu = d }
  const dat = (y, h, m = NEN) => `<g opacity="${kep(h)}">${hop(-20, y, 1044, 1050, 0, m)}</g>`
  /** Dải đất phẳng phía sau, hiện dần theo hien. */
  const nenDat = (x, y) => { const g = x.el(x.sau, 'g'); g.innerHTML = dat(y, 1); return (hien) => { g.style.opacity = kep(hien) } }
  /** Dời cặp mắt: [[x, y, xoay], [x, y, xoay]]. */
  const doiMat = (m, Q, to = m.m.to) => m.mat.forEach((e, i) => { const [x, y, g = 0] = Q[i]; e.parentNode.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(to * 100) / 100})`) })
  const doiThan = (m, d) => { if (m.dD !== d) m.than.setAttribute('d', (m.dD = d)) }
  /** Đi từng nấc: L = [[giây, tới mức], …], mỗi nấc bật quá tay một chút. */
  const nac = (t, v0, L, d = 0.42) => { let v = v0, truoc = v0; for (const [a, b] of L) { v += (b - truoc) * nay((t - a) / d); truoc = b } return v }

  /* ================= 大 小: cùng con mực, cùng quả táo ================= */
  const TO_NHO = { lon: 4.4, dat: 920, D: 8, vai: { tao: { x: 868, lon: 0.49 }, muc: { x: 388 } } }, NAC = [1, 1.8, 2.6]
  /** Bong bóng "Ê!", đuôi ở (x, y), cỡ k. */
  const bongE = (x, y, k) => (k < 0.02 ? '' : `<g transform="translate(${f(x)} ${f(y)}) scale(${k.toFixed(3)})"><path d="M0 0Q-8-26-22-44C-74-46-92-70-92-104C-92-146-58-168 0-168C58-168 92-146 92-104C92-70 70-46 20-44Q10-28 0 0Z" fill="var(--nen-bong)"/><text x="0" y="-78" text-anchor="middle" font-size="84" fill="var(--chu-bong)">Ê!</text></g>`)
  Object.assign(CANH, {
    大: {
      ...TO_NHO,
      dien: ['0.7 muc nhin ta', '1.05 tao nhin muc', '1.8 tao mat tron 1.9', '3.5 muc nhin tao', '3.9 muc mat vui 0.9', '4.9 tao mat ngu 0.75', '5.65 tao mat tron 0.6', '5.7 muc mat vui 1.3', '6.3 tao nhin ta', '6.4 tao mat vui 1', '7.05 muc nhin ta', '7.1 tao nhin muc'],
      sua(the, ta) {
        const p = the.muc, q = the.tao; p.hien = nac(ta, 1, [[NAC[0], 1.2], [NAC[1], 1.46], [NAC[2], 1.77]])
        for (const a of NAC) { p.q += 0.1 * xung(ta, a - 0.26, a + 0.05) + 0.05 * rung(ta, a + 0.3, 19, 6); q.dy -= (6 + 9 * NAC.indexOf(a)) * xung(ta, a + 0.12, a + 0.5); q.q += 0.08 * rung(ta, a + 0.5, 22, 7) }
        // Mỗi lần phồng thì hai tay dang ra; to rồi thì chống nạnh nhìn xuống.
        const n = NAC.reduce((s, a) => s + (a > 2 ? 0.45 : 1) * xung(ta, a - 0.05, a + 0.65), 0); for (const t of 'TP') { const s = phia(t); p.tay[t] = phaTay(p.tay[t], THE_TAY.xoe(s), n); p.tay[t] = phaTay(p.tay[t], { c: [s * 30, -23], k: 1.1, dai: 50 }, khoang(ta, 3.3, 7.5, 0.4)) }
        p.gy = tron(p.gy, 0.9, khoang(ta, 3.55, 7.05, 0.25)); q.gy -= 0.35 * khoang(ta, 1.2, 6.3, 0.3)
        // Táo cũng nín thở phồng theo, được một tẹo rồi xì hơi.
        const no = khoang(ta, 4.75, 5.66, 0.24); q.hien = 1 + 0.13 * no - 0.07 * rung(ta, 5.66, 16, 5); q.rot += 2.4 * S(ta * 46) * no
      },
      dung(x) { const n = nenDat(x, 880); return (ta, the, { hien }) => n(hien) },
    },
    小: {
      ...TO_NHO,
      dien: ['0.7 muc nhin ta', '1.05 tao nhin muc', '1.8 tao mat tron 1.6', '3.75 muc nhin tao', '5.2 muc nhin len', '5.5 tao mat vui 1.3', '5.6 muc mat vui 1.2', '7 muc nhin ta', '7.1 tao nhin ta'],
      co: (ta) => nac(ta, 1, [[NAC[0], 0.68], [NAC[1], 0.42], [NAC[2], 0.25]]),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, k = this.co(ta), q = the.tao; p.hien = k; doiMat(m, [[-12.2, -52], [12.8, -52.6]], tron(1.75, 1, kep((k - 0.25) / 0.75)))
        for (const a of NAC) { p.q += -0.09 * xung(ta, a - 0.24, a + 0.05) + 0.12 * rung(ta, a + 0.16, 20, 6); q.q += 0.04 * rung(ta, a + 0.3, 20, 7) }
        // Chạy lon ton tới chân quả táo, táo cúi xuống nhìn.
        const X = 296 * muot((ta - 3.95) / 1.15), u = X / (m.s * k), n = khoang(ta, 3.95, 5.1, 0.12); if (n > 0.01) { diBo(p, u, n, 26); p.dx -= u } p.dx += X / m.s
        const nh = Math.abs(S((ta - 5.5) * 5.2)) * khoang(ta, 5.5, 6.7, 0.05); p.dy -= 13 * nh; p.bong = nh; for (const t of 'TP') p.tay[t] = phaTay(p.tay[t], THE_TAY.gio(phia(t)), khoang(ta, 5.4, 6.8, 0.2))
        const cui = khoang(ta, 4.6, 7, 0.4); q.rot -= 11 * cui; q.gx = tron(q.gx, -0.75, cui); q.gy = tron(q.gy, 1, cui)
      },
      dung(x) {
        const n = nenDat(x, 880), g = x.el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => { n(hien); let d = ''; for (const [a, b, k] of [[0.45, 1, 1.15], [1.36, 1.86, 0.86], [2.16, 2.68, 0.6], [2.98, 3.8, 0.42]]) { const z = Math.min(nay((ta - a) / 0.24), muot((b - ta) / 0.12)); if (z > 0) { const [X, Y] = m.raSan(the.muc, [0, -124]); d += bongE(X + 4, Y - 12, k * z) } } sua1(g, d) }
      },
    },
  })

  /* ================= 高 矮: cùng thước đo chiều cao trên tường ================= */
  const DINH = 660, DAY = 283, SAN = 896 // vạch cao nhất và thấp nhất, tính từ mặt đất
  /** Một điểm của thân mực cao H, thân uốn cong a radian (dương là ngả sang phải). Trả về [x, y, góc]. */
  const uonThan = ([x, y], H, a) => {
    if (H < 124) y = y > -20 ? y : -20 + ((y + 20) * (H - 20)) / 104; else { const L = H - 124; y -= y < -80 ? L : L * kep((-y - 34) / 46) }
    const L = H - 30, s = -y - 30; if (Math.abs(a) < 0.002 || s <= 0) return [x, y, 0]; const o = (a * s) / L, R = L / a; return [R * (1 - C(o)) + x * C(o), -30 - R * S(o) + x * S(o), (o * 180) / PI]
  }
  const thanCao = (H, a = 0) => outline([[0, -124], [11.7, -118.2], [23.3, -107.8], [31.7, -96.3, 0.9], [32.8, -87.6, 0.8], [23.7, -82.3, 0.5], [25.6, -68], [31.3, -48], [30.7, -31], [19.8, -20.2], [0, -18], [-20.1, -19.8], [-30.4, -31], [-31.6, -48.2], [-26.2, -68], [-23.4, -82.6, 0.5], [-32.3, -87.3, 0.8], [-32.2, -95.8, 0.9], [-22.8, -108.2], [-12.2, -118.6]].map(([x, y, k = 1]) => [...uonThan([x, y], H, a).slice(0, 2), k]))
  const vachThuoc = [60, 80, 100, 120, 140].map((n) => [n, (DINH / 140) * n / 4.2])
  Object.assign(NHAN_VAT, {
    muccao: { ten: 'Mực vươn cao', cao: 0.9, than: { n: 5, D: thanCao(124) }, mat: { y: -52, x: 12.5 }, mon: () => [] },
    muclun: { ten: 'Mực lùn tịt', cao: 0.9, than: { n: 5, D: thanCao(62) }, mat: { y: -36, x: 12.5 }, vai: [24, -29], mon: () => [] },
    thuoctuong: vat('Thước đo chiều cao', 46, 184, goc([[-23, -184, 9], [23, -184, 9], [23, 0, 3], [-23, 0, 3]]), { x: 9.5, y: -173, to: 1.55 }, () => [
      { lop: 'than', thu: 0, goc: [22, -80], ve: vach(Array.from({ length: 17 }, (_, i) => 55 + i * 5.3).map((n, i) => `M23 ${f(-(14 + i * 9.1))}h-7`).join(''), '#8a6420', 1.7) },
      { lop: 'than', thu: 1, goc: [0, -80], ve: vachThuoc.map(([n, y]) => vach(`M23 ${f(-y)}H6`, '#6b4a16', 2.8) + `<text x="-7.500" y="${f(-y + 4.6)}" text-anchor="middle" font-size="13" fill="#6b4a16">${n}</text>`).join('') },
    ], { mau: { mau: '#e9b949' }, mauMat: M.muc }),
  })
  /** Phòng chung: thước tường, hai vạch gióng cao nhất và thấp nhất. */
  const phong = (x) => {
    const n = nenDat(x, 858), g = x.el(x.sau, 'g'); g.innerHTML = [DINH, DAY].map((c) => vach(`M404 ${SAN - c}H900`, '#b79a63', 6, 'stroke-dasharray="4 20"')).join(''); return (hien) => { n(hien); g.style.opacity = kep(hien) }
  }
  const CAO = [[0.85, 150], [1.32, 180], [1.8, 207]]
  Object.assign(CANH, {
    高: {
      lon: 4.45, dat: SAN, D: 8.7, vai: { thuoc: { ai: 'thuoctuong', x: 300, y: 890, lon: 4.2 / 4.45 }, muc: { ai: 'muccao', x: 668 } },
      dien: ['0.6 muc nhin thuoc', '0.85 muc nhin len', '0.9 thuoc nhin muc', '1.95 thuoc mat tron 1.4', '2.95 muc nhin ta', '3.1 muc mat vui 0.9', '5.1 thuoc nhin phai', '5.2 muc mat vui 0.8', '5.3 thuoc mat vui 1', '6.3 muc nhin ta', '6.5 thuoc nhin ta', '6.4 muc vay P 2'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, H = nac(ta, 124, CAO, 0.5), a = -0.4 * muot((ta - 4.15) / 0.6) * (1 - muot((ta - 5.85) / 0.55)) + 0.09 * S((ta - 2.7) * 3.4) * khoang(ta, 2.7, 4.1, 0.3) + 0.05 * rung(ta, 6.4, 12, 4), d = thanCao(H, a); nin(vai.thuoc.m, the.thuoc, ta, 8.7); the.thuoc.dat = 0
        doiThan(m, d); m.D = ta < 0.5 ? thanCao(124) : d; doiMat(m, [-12.2, 12.8].map((x) => uonThan([x, tron(-52, -74, kep((H - 124) / 80))], H, a)))
        for (const [b] of CAO) p.q += 0.08 * xung(ta, b - 0.2, b + 0.05) + 0.025 * rung(ta, b + 0.35, 18, 6)
        // Vươn xong thì cúi cổ xuống ngó cái thước từ trên cao.
        const ngo = khoang(ta, 4.3, 5.9, 0.35); p.gx = tron(p.gx, -0.9, ngo); p.gy = tron(p.gy, 0.7, ngo); p.nhinRot *= 0.4; the.thuoc.gy = tron(Math.min(the.thuoc.gy, 0.25), -0.8, khoang(ta, 1.7, 6.2, 0.3)); the.thuoc.gx *= 0.6
      },
      dung(x) { const n = phong(x); return (ta, the, { hien }) => n(hien) },
    },
    矮: {
      lon: 4.45, dat: SAN, D: 8, vai: { thuoc: { ai: 'thuoctuong', x: 300, y: 890, lon: 4.2 / 4.45 }, muc: { ai: 'muclun', x: 668 } },
      dien: ['0.6 muc nhin thuoc', '0.85 muc nhin len', '0.9 thuoc nhin muc', '3.05 muc mat tron 0.5', '3.6 muc nhin ta', '4.2 muc nhin len', '4.9 muc mat vui 1.6', '5.2 thuoc mat tron 0.7', '5.95 thuoc mat vui 1', '6.7 muc nhin ta', '6.9 thuoc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, k = 9.2 * (muot((ta - 1.15) / 0.4) * (1 - muot((ta - 2.95) / 0.14)) + muot((ta - 4.45) / 0.3) * (1 - muot((ta - 6.45) / 0.25))); nin(vai.thuoc.m, the.thuoc, ta, 8); the.thuoc.dat = 0
        p.q += 0.09 * xung(ta, 0.9, 1.25) + 0.13 * rung(ta, 3.08, 18, 6) + 0.09 * xung(ta, 4.2, 4.55); p.dy -= k; p.chan = (i, c) => [c[0] * (1 - k * 0.02), c[1] + k]; p.rot += 1.7 * S(ta * 15) * khoang(ta, 1.5, 2.95, 0.2) * kep(k / 9)
        // Kiễng hết cỡ chỉ vừa chạm vạch thấp nhất, bèn giơ tay lên ăn gian.
        for (const t of 'TP') p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 45, -10], k: 0.8 }, khoang(ta, 1.2, 3, 0.3)); p.tay.T = phaTay(p.tay.T, { c: [-46, -92], k: 0.5, dai: 66 }, khoang(ta, 4.5, 6.5, 0.3)); p.nhinRot *= 0.4
        const ngo = khoang(ta, 0.95, 6.8, 0.3); the.thuoc.gy = tron(Math.min(the.thuoc.gy, 0.25), 0.25, ngo); the.thuoc.gx *= 0.6
      },
      dung(x) { const n = phong(x); return (ta, the, { hien }) => n(hien) },
    },
  })

  /* ================= 厚 薄: cùng lát bánh mì ================= */
  const VO = '#b8742f', VO_DAM = '#cf8d45', RUOT = '#fbeecb', NGUA = 0.25
  const LAT = [[-150, 158, 0.7], [0, 163], [150, 158, 0.7], [163, 140, 0.7], [160, 20], [158, -40, 0.7], [180, -84], [165, -136], [96, -164], [0, -168], [-96, -164], [-165, -136], [-180, -84], [-158, -40, 0.7], [-160, 20], [-163, 140, 0.7]]
  /** Lát bánh mì, tâm mặt bánh ở (0, 0). k: mặt bánh ngửa tới đâu (0.4 nằm nghiêng, 1 đối diện ta). day: bề dày. trong: độ trong suốt của mặt bánh (1 là đặc). bay(x, y): độ lệch khi bay phất phơ. */
  const latBanh = ({ k = NGUA, day = 0, trong = 1, bay = () => [0, 0] }) => {
    const h = day * Math.sqrt(Math.max(0, 1 - k * k)), P = (z, dy = 0) => LAT.map(([x0, y, s = 1]) => { const x = y > -60 && y < 150 ? x0 * (1 + 0.1 * (1 - k)) : x0, [a, b] = bay(x * z, y * z); return [x * z + a, y * z * k + b + dy, s] })
    // Cạnh bánh dày: một dải vỏ nướng mềm, hông hơi phồng, có vệt sáng và vài vết nướng. Bánh mỏng thì chỉ là một đường vỏ.
    const mat = outline(P(1)), T = -84 * k, D = 152 * k + h; return (h > 40 ? mien(`M-180 ${f(T)}C-184 ${f(T + h * 0.4)}-184 ${f(D - 60)}-174 ${f(D - 26)}Q-166 ${f(D)}-134 ${f(D + 2)}Q0 ${f(D + 12)} 134 ${f(D + 2)}Q166 ${f(D)} 174 ${f(D - 26)}C184 ${f(D - 60)} 184 ${f(T + h * 0.4)} 180 ${f(T)}Z`, VO_DAM) + vach(`M-150 ${f(D - 26)}Q0 ${f(D - 12)} 150 ${f(D - 26)}`, '#b8742f', 9, 'opacity=".55"') + vach(`M-158 ${f(D - h + 34)}Q-162 ${f(D - h * 0.55)}-156 ${f(D - h * 0.4)}`, '#e6b06c', 10) + [[-92, 0.45], [-20, 0.6], [58, 0.42], [118, 0.62], [20, 0.36]].map(([x, v]) => E(x, D - h + h * v + 6, 10, 5, '#b8742f', 'opacity=".5"')).join('')
      : h > 1 ? mien(outline(P(1, h)), VO_DAM) + mien(`M-180 ${f(-84 * k)}H180V${f(-84 * k + h)}H-180Z`, VO_DAM) : '')
      + `<g opacity="${trong}">${mien(mat, VO)}${mien(outline(P(0.9)), RUOT)}${[[-70, -60, 13], [44, -96, 10], [86, 10, 14], [-20, 34, 10], [-96, 78, 11], [40, 104, 12]].map(([x, y, r]) => { const [a, b] = bay(x, y); return E(x + a, y * k + b, r, r * 0.62 * k + 1, '#ecd5a0') }).join('')}</g>`
  }
  /** Cánh tay vẽ ở lớp trên cùng, đè lên vật đang cầm (cách của nhóm 11); tay thật thì giấu bằng giauTay trong sua(). ve(the, [X, Y], u, [lệch khuỷu]). */
  const giauTay = (p, t) => { p.tay[t] = { c: [phia(t) * 14, -36], k: 0.1, dai: 1, nghi: false } }
  const tayTren = (x, ten, t) => {
    const g = x.el(x.truoc, 'g'), v = x.el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = x.el(g, 'path', { fill: 'var(--muc)' }), m = x.vai[ten].m, s = phia(t), w = rongTay(5, 3.4, 2.4)
    return (the, P, u, [cx, cy] = [0, 10]) => { g.style.display = u > 0.02 ? '' : 'none'; if (u <= 0.02) return; const p = the[ten], q = m.vaoRieng(p, P), a = [s * tron(21, 19, u), tron(-38, -27, u)], c = [tron(s * 40, q[0], u), tron(-14, q[1], u)], b = [(a[0] + c[0]) / 2 + tron(s * 16.6, cx, u), (a[1] + c[1]) / 2 + tron(-13, cy, u)]; d.setAttribute('d', khucTua(a, b, c, w)); v.setAttribute('d', khucTua(a, b, c, w, 0.3, 1)); g.setAttribute('transform', `matrix(${m.maTran(p).map((k) => k.toFixed(3)).join(' ')})`) }
  }
  const BANH = { lon: 4.9, dat: 910, vai: { muc: { x: 284 } } }, CHO = [676, 618]
  /** Mũi tên đỏ hai đầu chỉ bề dày, tâm (x, y), dài 156 nhân k, nháy như mọi phần cần chỉ. */
  const tenDay = (x, y, k, mo) => (mo < 0.01 || k < 0.01 ? '' : `<g opacity="${f(mo * 100) / 100}" transform="translate(${f(x)} ${f(y)}) scale(${k.toFixed(3)})">${mien(goc([[0, -78, 6], [38, -34, 6], [13, -36, 2], [13, 36, 2], [38, 34, 6], [0, 78, 6], [-38, 34, 6], [-13, 36, 2], [-13, -36, 2], [-38, -34, 6]]), M.son)}</g>`)
  Object.assign(CANH, {
    厚: {
      ...BANH, D: 8.8, DAY: 162,
      dien: ['0.6 muc nhin phai', '1.62 muc mat ngu 0.55', '2.7 muc nhin ta', '3.2 muc nhin phai', '4.3 muc mat ngu 1.2', '5.5 muc mat tron 0.55', '6.5 muc mat vui 1.2', '7.8 muc nhin ta'],
      // Hai lần cắn: lần sau lấy đà xa hơn, há to hơn. lao: người lao tới, ha: miệng mở, bi: bánh bị đẩy.
      nhip(ta) {
        const lao = -14 * khoang(ta, 0.95, 1.5, 0.25) + 66 * muot((ta - 1.42) / 0.2) * (1 - muot((ta - 2.25) / 0.4)) - 34 * khoang(ta, 3.2, 4.2, 0.4) + 78 * muot((ta - 4.12) / 0.17) * (1 - muot((ta - 5.45) / 0.35))
        const ha = Math.max(0.7 * khoang(ta, 0.85, 2.45, 0.3), khoang(ta, 3.25, 5.6, 0.4), 0.3 * khoang(ta, 6, 7.7, 0.2)), va = 0.6 * rung(ta, 1.6, 24, 5) + rung(ta, 4.27, 24, 4.5)
        return { lao, ha, bi: 14 * va, le: khoang(ta, 6.15, 7.6, 0.22) }
      },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, { lao, ha, bi, le } = this.nhip(ta); p.dx += lao / m.s; p.rot += lao * 0.1 + 5 * le; p.nhinRot *= 0.3; const u = khoang(ta, 0.5, 8.1, 0.3)
        p.gy -= 0.75 * ha; p.gx = tron(p.gx, 0.85, khoang(ta, 3.2, 7.8, 0.25)); p.q += 0.06 * rung(ta, 1.6, 22, 6) + 0.1 * rung(ta, 4.27, 22, 5) + 0.05 * khoang(ta, 4.4, 5.4, 0.2) + 0.012 * S(ta * 34) * khoang(ta, 4.5, 5.4, 0.2) - 0.05 * ha; this.B = [CHO[0] + bi + 10 * S(ta * 1.6) * 0.3, CHO[1] - 4 * le]
        this.u = u; if (u > 0.02) for (const t of 'TP') giauTay(p, t); this.TAY = [[this.B[0] - 78, this.B[1] + 204], [this.B[0] + 56, this.B[1] + 208]]
      },
      dung(x) {
        const n = nenDat(x, 872), mieng = x.el(x.truoc, 'g'), b = x.el(x.truoc, 'g'), luoi = x.el(x.truoc, 'g'), tay = ['P', 'T'].map((t) => tayTren(x, 'muc', t)), ten = x.el(x.truoc, 'g'), nhay = nhapDo(1.15, 7.8), m = x.vai.muc.m; b.innerHTML = latBanh({ day: this.DAY })
        return (ta, the, { hien }) => {
          n(hien); const { ha, le } = this.nhip(ta), h = kep(hien, 0, 1.1), [X, Y] = this.B; DO_CANH.theo(mieng, m, the.muc, ta, 8.8)
          sua1(mieng, ha < 0.03 ? '' : E(15.5, -40, 3 + 10.5 * ha, 15 * ha, '#8c2a22') + (le < 0.02 ? E(15, -40 + 7.5 * ha, 7 * ha, 5 * ha, '#d4607f') : ''))
          b.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${f(h * 100) / 100})`); b.style.display = h > 0.01 ? '' : 'none'
          const [lx, ly] = m.raSan(the.muc, [17, -40]), li = le * (0.86 + 0.14 * S(ta * 9)); sua1(luoi, li > 0.03 ? vach(`M${f(lx)} ${f(ly)}Q${f(lx + 60 * li)} ${f(ly - 6)} ${f(tron(lx, X - 158, li))} ${f(ly + 34 * S(ta * 9) * li)}`, '#d4607f', 24) : '')
          tay[0](the, this.TAY[1], this.u, [0, 9]); tay[1](the, this.TAY[0], this.u, [0, 9]); sua1(ten, tenDay(908, Y + 118, 1, nhay(ta) * h))
        }
      },
    },
  })
  Object.assign(CANH, {
    薄: {
      ...BANH, D: 9.6,
      dien: ['0.6 muc nhin phai', '2.55 muc nhin ta', '3.5 muc nhin trai', '3.85 muc nhin phai', '4.2 muc nhin ta', '4.3 muc mat vui 0.8', '5.4 muc nhin phai', '5.45 muc mat tron 0.6', '7.1 muc mat vui 0.9', '8.6 muc nhin ta'],
      sua(the, ta) {
        const p = the.muc, len1 = muot((ta - 2.5) / 0.6), gio = muot((ta - 5.25) / 0.55) * (1 - muot((ta - 8.4) / 0.5)), tha = muot((ta - 8.4) / 0.5); this.u = khoang(ta, 0.5, 9.1, 0.3); this.gio = gio; this.len1 = len1 * (1 - tha)
        p.nhinRot *= 0.3; p.rot += -5 * gio + 1.2 * S(ta * 9) * gio; const mat = [300, 640], bay = [736, 520 + 12 * S(ta * 5)], v = (i) => tron(tron(tron(CHO[i], mat[i], len1), bay[i], gio), CHO[i], tha); this.B = [v(0), v(1) - 70 * S(len1 * PI) * (1 - tha)]; if (this.u > 0.02) for (const t of 'TP') giauTay(p, t)
        const [X, Y] = this.B, q = (a, b, c) => [0, 1].map((i) => tron(tron(tron(a[i], b[i], len1), c[i], gio), a[i], tha)); this.TAY = [q([X - 78, Y + 52], [X - 158, Y + 96], [108, 850]), q([X + 56, Y + 56], [X + 160, Y + 96], [X - 166, Y + 20])]
      },
      dung(x) {
        const n = nenDat(x, 872), gioG = x.el(x.sau, 'g'), b = x.el(x.truoc, 'g'), tay = ['P', 'T'].map((t) => tayTren(x, 'muc', t)), ten = x.el(x.truoc, 'g'), nhay = nhapDo(1.15, 2.5)
        return (ta, the, { hien }) => {
          n(hien); const h = kep(hien, 0, 1.1), g = this.gio, [X, Y] = this.B, k = tron(NGUA, 1, this.len1)
          const bay = (a, c) => { const u = kep((a + 180) / 360), w = g * u; return [-26 * w * u + 8 * w * S(u * 5 - ta * 9), (46 * S(u * 4.6 - ta * 9.5) - 26 * u) * w + c * 0.1 * w * S(u * 3 - ta * 7)] }
          sua1(b, latBanh({ k, day: 7, trong: f(tron(1, 0.5, this.len1) * 100) / 100, bay })); b.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${f(h * 100) / 100})`); b.style.display = h > 0.01 ? '' : 'none'
          sua1(gioG, g < 0.03 ? '' : [[250, 0, 190], [402, 0.42, 250], [742, 0.7, 210]].map(([y, d, l]) => { const u = (((ta * 0.95 + d) % 1) + 1) % 1, a = -300 + u * 1400; return vach(`M${f(a)} ${y}q${l / 2}-22 ${l} 0`, M.trang, 8, `opacity="${f(g * 9) / 10}"`) }).join(''))
          tay[0](the, this.TAY[1], this.u, [0, 14]); tay[1](the, this.TAY[0], this.u, [-4, tron(12, 4, this.len1)]); sua1(ten, tenDay(908, CHO[1] + 24, 0.26, nhay(ta) * h))
        }
      },
    },
  })

  /* ================= 长 短: cùng con mực, cùng cái khăn len đỏ ================= */
  const LEN = '#c93a2e', SOC = '#f3dcb4', KHAN = { lon: 4.7, dat: 840, vai: { muc: { x: 560 } } }
  /** khanco: vòng khăn len đỏ quấn quanh cổ mực. */
  DO_THEM.khanco = () => [{ lop: 'truoc', thu: 0, goc: [0, -34], ve: mien('M-32-41Q0-33 32-41Q36-35 33.500-28Q0-19-33.500-28Q-36-35-32-41Z', LEN) + mien('M-14-37Q-9-36-4-36L-5-23Q-10-23-15-24.500ZM12-36.500Q17-37 22-38L23-25.500Q18-24 13-23.500Z', SOC) }]
  /** Dải khăn từ cổ (xn, yn) kéo về bên trái tới x0, sọc bám theo khăn nên thấy khăn đang trượt. */
  const daiKhan = (x0, xn, yn, t, song = 1) => {
    const y = (x) => { const d = xn - x; return yn + (10 * S(d / 105 + t * 4) * song + 16) * kep(d / 260) }, B = 25, tu = Math.max(x0, -40), den = Math.min(xn, 1070); if (den - tu < 4) return ''
    const dai1 = (a, b, m) => { const n = Math.max(1, Math.ceil((b - a) / 28)), P = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n); return mien('M' + P.map((x) => `${f(x)} ${f(y(x) - B)}`).join('L') + 'L' + P.reverse().map((x) => `${f(x)} ${f(y(x) + B)}`).join('L') + 'Z', m) }
    let d = dai1(tu, den, LEN); for (let i = Math.max(0, Math.floor((xn - den) / 124)); ; i++) { const b = xn - 70 - i * 124, a = b - 30; if (b < tu) break; if (a < den) d += dai1(Math.max(a, tu), Math.min(b, den), SOC) } return d
  }
  Object.assign(CANH, {
    长: {
      ...KHAN, D: 9.4, VONG: 1500, vai: { muc: { x: 560, them: ['khanco'] } },
      dien: ['0.8 muc nhin trai', '1.35 muc nhin phai', '6.75 muc nhin trai', '7.05 muc mat tron 0.7', '7.9 muc nhin ta', '7.95 muc tay T nhunvai 0.3', '7.95 muc tay P nhunvai 0.3', '8 muc mat vui 0.9', '8.85 muc tay T nghi 0.3', '8.85 muc tay P nghi 0.3'],
      // Quãng đường đã đi: đi hết khung bên phải thì vòng lại từ bên trái, khăn vòng trước vẫn chưa trôi hết.
      di(ta) { const a = 1.5, b = 6.7, r = 0.5, v = 1490 / (b - a - r), t = kep(ta, a, b) - a, T = b - a; return v * (t < r ? (t * t) / (2 * r) : t > T - r ? T - r - ((T - t) ** 2) / (2 * r) : t - r / 2) },
      sua(the, ta, vai) { const p = the.muc, m = vai.muc.m, q = this.di(ta), sau = q > 730; m.y = sau ? 956 : 840; const X = q - (sau ? this.VONG : 0); diBo(p, q / m.s, khoang(ta, 1.5, 6.7, 0.25), 30); p.dx += (X - q) / m.s; p.nhinRot *= 0.4; this.X1 = 560 + q; if (ta > 1.5 && ta < 6.7) p.rot += 2 },
      dung(x) {
        const n = nenDat(x, 786), k1 = x.el(x.sau, 'g'), k2 = x.el(x.sau, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          n(hien); const q = this.X1 - 560, [X, Y] = m.raSan(the.muc, [-26, -34]), z = ta < 5 ? muot((ta - 0.35) / 0.55) : muot((9.3 - ta) / 0.4), di = khoang(ta, 1.5, 6.7, 0.4)
          if (q <= 730) { sua1(k1, daiKhan(X - (X + 60) * z, X, Y, ta, 0.5 + 0.5 * di)); sua1(k2, '') }
          else { sua1(k1, daiKhan(-60, tron(-60, this.X1 - 110, z), 840 - 34 * m.s, ta, 0.5 + 0.5 * di)); sua1(k2, daiKhan(X - (X + 60) * z, X, Y, ta, 0.5 + 0.5 * di)) }
        }
      },
    },
    短: {
      ...KHAN, D: 8.4,
      dien: ['0.7 muc nhin xuong', '1.5 muc mat ngu 1.15', '2.75 muc mat tron 0.6', '3.4 muc nhin xuong', '3.6 muc nhin trai', '4.4 muc nhin phai', '5.2 muc mat tron 1.05', '5.3 muc nhin len', '6.4 muc nhin ta', '6.5 muc mat vui 1.1'],
      /** Mẩu khăn: tâm (x, y), nửa dài l, võng v, xoay g, tất cả theo đơn vị của mực. */
      mau(ta) {
        const k1 = khoang(ta, 1.35, 2.72, 0.3) * (ta < 2.72 ? 1 : 0), k2 = khoang(ta, 3.4, 5.1, 0.25), lech = 17 * (muot((ta - 4.1) / 0.35) * 2 - 1) * k2, u = kep((ta - 5.1) / 0.95), roi = u >= 1
        const y = u <= 0 ? -34 : roi ? -119 + 3 * rung(ta, 6.05, 20, 6) : tron(-34, -119, u) - 62 * 4 * u * (1 - u) * 0.62
        return { x: u > 0 ? 0 : lech + 0.8 * S(ta * 50) * k1, y, l: 20 + 6.5 * k1 + 3 * k2 - 2.5 * rung(ta, 2.72, 26, 6), v: roi ? 9 + 2 * rung(ta, 6.05, 18, 5) : tron(-3, 9, u), g: u > 0 && !roi ? 360 * muot(u) : 0, k1, k2, bay: u }
      },
      sua(the, ta) {
        const p = the.muc, q = this.mau(ta), c = khoang(ta, 0.6, 5.12, 0.25) * (ta < 5.12 ? 1 : 0); p.rot += 1.3 * S(ta * 44) * q.k1 + q.x * 0.25 * q.k2; p.q += 0.05 * q.k1 + 0.09 * rung(ta, 2.74, 20, 6) + 0.07 * rung(ta, 6.05, 20, 6); p.nhinRot *= 0.4
        this.c = c; if (c > 0.02) for (const t of 'TP') giauTay(p, t)
        for (const t of 'TP') p.tay[t] = phaTay(p.tay[t], THE_TAY.gio(phia(t)), khoang(ta, 5.2, 6.1, 0.2) * 0.7)
      },
      dung(x) {
        const n = nenDat(x, 786), g = x.el(x.truoc, 'g'), tay = ['T', 'P'].map((t) => tayTren(x, 'muc', t)), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          n(hien); const h = kep(hien, 0, 1.1), q = this.mau(ta), Y = (a) => q.v * (a / q.l) ** 2, B = 6, dai1 = (a, b, c) => { const P = Array.from({ length: 7 }, (_, i) => a + ((b - a) * i) / 6); return mien('M' + P.map((u) => `${f(u)} ${f(Y(u) - B)}`).join('L') + 'L' + P.reverse().map((u) => `${f(u)} ${f(Y(u) + B)}`).join('L') + 'Z', c, 'stroke-linejoin="round"') }
          DO_CANH.theo(g, m, the.muc, ta, 8.4)
          sua1(g, h < 0.02 ? '' : `<g transform="translate(${f(q.x)} ${f(q.y)}) rotate(${f(q.g)}) scale(${f(h * 100) / 100})">${[-1, 1].map((s) => vach([-4.4, -1.5, 1.5, 4.4].map((d) => `M${f(s * q.l)} ${f(Y(q.l) + d)}l${s * 4.6} ${f(1 + d * 0.2)}`).join(''), LEN, 1.8)).join('')}${dai1(-q.l, q.l, LEN)}${dai1(-q.l + 4, -q.l + 9, SOC)}${dai1(q.l - 9, q.l - 4, SOC)}</g>`)
          ;[-1, 1].forEach((s, i) => tay[i](the, m.raSan(the.muc, [q.x + s * (q.l + 1), q.y + Y(q.l) + 1]), this.c, [s * 20, 5]))
        }
      },
    },
  })

  /* ================= 宽: khung cửa giãn rộng ================= */
  const CUA = 4, SC = 878, LINH = '#2f6e66', hinhCua = (c) => goc([[-c - 11, 0, 2], [-c - 11, -170, 6], [c + 11, -170, 6], [c + 11, 0, 2], [c, 0, 1], [c, -142, 3], [-c, -142, 3], [-c, 0, 1]])
  Object.assign(NHAN_VAT, { cuarong: vat('Khung cửa co giãn', 80, 170, hinhCua(40), { x: 13, y: -156, to: 1.7 }, () => [], { mau: { mau: M.ngoc } }) })
  Object.assign(CANH, {
    宽: {
      lon: 3.45, dat: 872, D: 8.4, vai: { cua: { ai: 'cuarong', x: 512, y: SC, lon: CUA / 3.45 }, a: { ai: 'muc', x: 512 }, c: { ai: 'muc', x: 512 }, b: { ai: 'muc', x: 512 } },
      dien: ['0.7 a mat ngu 0.75', '0.75 c mat ngu 0.75', '0.65 cua nhin xuong', '0.8 b mat tron 0.6', '1.45 cua mat ngu 1.5', '2.9 a mat tron 0.5', '2.9 b mat tron 0.5', '2.9 c mat tron 0.5', '3.4 a nhin b', '3.4 c nhin b', '3.5 b nhin ta', '3.1 cua nhin ta', '3.9 a nhin ta', '3.9 c nhin ta', '5.9 a mat vui 1.3', '5.95 b mat vui 1.3', '6 c mat vui 1.3', '4.4 cua nhin xuong', '6 cua mat vui 1.3', '6.9 cua nhin ta'],
      rong: (ta) => nac(ta, 40, [[1.45, 54], [1.95, 69], [2.45, 87]], 0.4),
      sua(the, ta, vai) {
        const m = vai.cua.m, W = this.rong(ta), k = kep((W - 40) / 47, 0, 1.05), d = hinhCua(W); this.W = W; nin(m, the.cua, ta, 8.4); the.cua.dat = 0; doiThan(m, d); m.D = d; the.cua.rot += 0.5 * S(ta * 40) * khoang(ta, 1.3, 2.5, 0.1); the.cua.gy *= 0.6
        const ra = muot((ta - 4.3) / 1.5), n = khoang(ta, 4.3, 5.8, 0.15); this.ra = ra
        for (const [v, s, g] of [['a', -1, 0], ['b', 0, 0.5], ['c', 1, 0.2]]) {
          const p = the[v], M1 = vai[v].m; p.dx += (s * tron(113, 206 + 14 * ra, k)) / M1.s; p.dy += (62 * ra) / M1.s; p.hien = 1 + 0.14 * ra; p.q += tron(s ? -0.3 : -0.36, 0, k) + 0.07 * rung(ta, 2.7, 18, 5); p.rot += s * tron(-3, 0, k) + 3.4 * S(ta * 17 + s * 2) * khoang(ta, 0.6, 1.5, 0.12) * (1 - 0.5 * Math.abs(s)); p.nhinRot *= 0.4; p.gx += s * 0.7 * kep(1 - k); if (k < 0.5) p.dat = 0
          // Bước tới phía người xem: nhấp nhô theo nhịp, chân nhấc so le.
          const w = ta * 11 + g; p.dy -= Math.abs(S(w)) * 4 * n; p.rot += 2.2 * S(w) * n; if (n > 0.01) p.chan = (i, c) => [c[0], c[1] - Math.max(0, S(w + i * PI)) * 8 * n]
          for (const t of 'TP') { p.tay[t] = phaTay({ c: [phia(t) * 31, -8], k: 0.5 }, p.tay[t], k); p.tay[t] = phaTay(p.tay[t], THE_TAY.gio(phia(t)), khoang(ta, 5.85, 7.3, 0.25) * (phia(t) === s ? 1 : 0)) }
          if (!s) { const nh = Math.abs(S((ta - 5.9) * 6.5)) * khoang(ta, 5.9, 7.3, 0.05); p.dy -= 13 * nh; p.bong = nh }
        }
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), mt = x.el(x.truoc, 'g'), ng = x.el(x.truoc, 'g'), k = DO_CANH.tien.khuat(x, ['a', 'c', 'b'], '')
        return (ta, the, { hien }) => {
          const h = kep(hien), R = this.W * CUA, L = 512 - R, P = 512 + R, C1 = SC - 142 * CUA
          sua1(s, `<g opacity="${f(h * 100) / 100}">${hop(-20, -20, 1044, SC, 0, '#cfbb92')}${hop(L - 4, C1 - 4, P + 4, SC, 0, '#f6e3b0')}${hop(-20, SC, 1044, 1050, 0, '#bfa87c')}${mien(`M${f(L)} ${SC}H${f(P)}L${f(P + 34)} 1050H${f(L - 34)}Z`, '#f0d898')}</g>`)
          k.setAttribute('d', this.W < 82 ? `M${f(L)} ${C1}H${f(P)}V1050H${f(L)}Z` : 'M-50-50H1080V1080H-50Z')
          const bam = 1 - muot((ta - 2.2) / 0.3), b2 = bam * h; sua1(ng, b2 < 0.05 ? '' : [[L, -1], [P, 1]].map(([X, i]) => [0, 1].map((j) => `<path fill="var(--muc)" d="${outline([[X - i * 14, 640 + j * 36], [X + i * 18 * b2, 633 + j * 36], [X + i * 30 * b2, 647 + j * 36], [X + i * 18 * b2, 661 + j * 36], [X - i * 14, 662 + j * 36]])}"/>`).join('')).join(''))
          const z = khoang(ta, 1.5, 4.3, 0.25), xa = R * 0.52 + 8 * S(ta * 7); sua1(mt, z < 0.02 || R < 200 ? '' : muiTen(512 - xa, C1 + 92, 180, 190, z * kep((R - 200) / 90)) + muiTen(512 + xa, C1 + 92, 0, 190, z * kep((R - 200) / 90)))
        }
      },
    },
  })

  /* ================= 广: đồng cỏ mênh mông ================= */
  {
    const T = [512, 640], bui = (m) => vach('M-26 0Q-24-22-36-40M-9 0Q-10-32-14-56M9 0Q12-30 18-50M26 0Q26-18 40-34', m, 9), hoa = (m) => vach('M0 0V-44', CO_DAM, 7) + [0, 72, 144, 216, 288].map((a) => { const g = (a * PI) / 180; return cham(f(15 * S(g)), f(-52 - 15 * C(g)), 11, m) }).join('') + cham(0, -52, 8, '#dda033'), cay = E(0, 6, 220, 34, '#8faa7a') + hop(-34, -210, 34, 0, 8, '#7c4326') + cham(-120, -300, 150, '#5d7a4c') + cham(120, -290, 150, '#5d7a4c') + cham(0, -430, 180, '#688a55')
    // [x, y, loại, cỡ], tính từ chân mực khi khung hình còn ở gần. Càng xa càng to để lúc lùi ra vẫn thấy.
    const vong = (n, r0, r1, o, F) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996 + o, r = r0 * (r1 / r0) ** ((i + 0.5) / n); return [r * C(a), r * S(a) * 0.72, ...F(i)] })
    const VAT = [...vong(9, 2600, 13500, 0.6, (i) => [E(0, 0, 1000, 380, i % 2 ? '#b3c99c' : '#98b282'), 1.5 + i * 0.22]), ...vong(12, 430, 1700, 0.4, () => [bui('#6f9159'), 1.25]), ...vong(10, 620, 3600, 2.7, (i) => [hoa([M.trang, '#f0c0cb', '#f6e08a'][i % 3]), 1.3 + i * 0.12]), ...vong(10, 1500, 6000, 1.2, () => [bui('#6f9159'), 4]), ...vong(17, 3600, 15000, 3.4, (i) => [cay, 1.1 + (i % 4) * 0.18])].sort((a, b) => (a[2][1] === 'e' && a[2].length < 90 ? -1e9 : a[1]) - (b[2][1] === 'e' && b[2].length < 90 ? -1e9 : b[1]))
    Object.assign(CANH, {
      广: {
        lon: 5.1, dat: T[1] + 150, D: 9, vai: { muc: { x: 512 } },
        dien: ['0.4 muc nhin trai', '0.8 muc nhin phai', '1.2 muc nhin len', '1.3 muc mat tron 1.2'],
        xa: (ta) => Math.exp(-Math.log(23) * muot((ta - 0.75) / 5)),
        sua(the, ta) {
          const z = this.xa(ta), p = the.muc, u = kep((ta - 6) / 2.2), g = 2 * PI * muot(u), n = khoang(ta, 6, 8.2, 0.15); p.hien = z; for (const t of 'TP') p.tay[t] = phaTay(p.tay[t], THE_TAY.xoe(phia(t)), khoang(ta, 1, 2.6, 0.3))
          // Còn một chấm vẫn chạy một vòng cho đã, mà chẳng thấm vào đâu.
          this.P = [512 + 74 * S(g), T[1] + 150 - 108 * muot((ta - 0.75) / 5) + 34 * (C(g) - 1) - Math.abs(S(ta * 15)) * 7 * n]; p.dx += (this.P[0] - 512) / (5.1 * 0.9); p.dy += (this.P[1] - T[1] - 150) / (5.1 * 0.9); p.dat = 0
        },
        dung(x) {
          const g = x.el(x.sau, 'g'), nen = x.el(g, 'path', { d: 'M-20-20H1044V1044H-20Z', fill: CO }), troi = x.el(g, 'g'), bong = E(0, 0, 176, 23, '#8aa574'), e = VAT.map(([, , v]) => { const q = x.el(g, 'g'); q.innerHTML = v; return q })
          const nenB = x.el(g, 'g'); nenB.innerHTML = bong
          troi.innerHTML = `<path d="M-20-900H1044V0H-20Z" fill="#a9d0e4"/>${dam(230, -70, 0.8)}${dam(800, -96, 1)}${mien('M-20 6V-26Q120-74 260-34T560-40T820-52T1044-24V6Z', '#8fae86')}${mien('M-20 8V-8Q180-30 420-12T1044-14V8Z', '#9db98a')}`
          return (ta, the, { hien }) => {
            g.style.opacity = kep(hien); const z = this.xa(ta), cy = T[1] + 150 - 108 * muot((ta - 0.75) / 5)
            VAT.forEach(([X, Y, , k], i) => { const a = 512 + X * z, b = cy + Y * z, s = k * z, xa = a < -1600 * s - 20 || a > 1044 + 1600 * s || b < -20 - 700 * s || b > 1044 + 700 * s || s < 0.004; e[i].style.display = xa ? 'none' : ''; if (!xa) e[i].setAttribute('transform', `translate(${f(a)} ${f(b)}) scale(${s.toFixed(4)})`) })
            nenB.setAttribute('transform', `translate(${f(this.P[0])} ${f(this.P[1] + 3 * z)}) scale(${z.toFixed(4)})`)
            const ho = 196 - 520 * (1 - muot((ta - 3.6) / 2.1)); troi.setAttribute('transform', `translate(0 ${f(ho)})`); troi.style.display = ho > -10 ? '' : 'none'
          }
        },
      },
    })
  }

  /* ================= 巨: mực khổng lồ giữa thành phố ================= */
  const PHO = [['h1', 'nhaxanh', 86], ['h2', 'nhahong', 182], ['h4', 'nhado', 764], ['h5', 'nhavang', 852], ['h6', 'nhangoc', 942], ['h3', 'nhacu', 262]]
  Object.assign(CANH, {
    巨: {
      lon: 7.15, dat: 914, D: 8.6, vai: { muc: { x: 484 }, ...Object.fromEntries(PHO.map(([k, ai, x], i) => [k, { ai, x, y: 926 + (i % 2) * 6, lon: 2.1 / 7.15, rieng: 1 }])) },
      dien: ['1 muc nhin phai', '2.5 muc nhin xuong', '2.6 muc mat tron 0.8', '3.7 muc nhin trai', '5.6 muc nhin ta', '5.7 muc mat vui 1.2', ...PHO.flatMap(([k, , x], i) => [`${1.1 + i * 0.05} ${k} nhin muc`, `2.3 ${k} mat tron 1.2`, `${4.05 + i * 0.03} ${k} mat ngu 1.35`, `${5.55 + i * 0.06} ${k} mat vui 1.4`, `7.1 ${k} nhin ta`])],
      sua(the, ta, vai) {
        // Bước thứ nhất nện cái rầm; bước thứ hai nhón thật khẽ.
        const p = the.muc, n1 = S(kep((ta - 1.35) / 0.95) * PI) ** 0.8, q1 = muot((ta - 1.5) / 0.75), n2 = S(kep((ta - 3.95) / 1.5) * PI), q2 = muot((ta - 4.1) / 1.3), va = rung(ta, 2.28, 24, 5); this.va = va
        p.dx += 3.2 * q1 + 3 * q2 - 1.2 * n1; p.rot += -3.4 * n1 + 2.6 * n2; p.dy -= 1.6 * n1 + 2 * n2; p.q += 0.07 * rung(ta, 2.28, 18, 5); p.nhinRot *= 0.3
        p.chan = (i, c) => { const phai = i >= 3, x = c[0] - 3.2 * q1 - 3 * q2 + (phai ? 8.5 * q1 : 4 * q2); return [x + (phai ? 3 * n1 : 2 * n2), c[1] - (phai ? 21 * n1 : i < 2 ? 15 * n2 : 0) + 1.6 * n1 + 2 * n2] }
        for (const t of 'TP') p.tay[t] = phaTay(p.tay[t], THE_TAY.xoe(phia(t)), Math.max(khoang(ta, 1.35, 2.6, 0.3), khoang(ta, 3.9, 5.5, 0.4)))
        PHO.forEach(([k, , x], i) => { const h = the[k], xa = Math.abs(x - 640) / 460, a = 2.27 + xa * 0.13, cao = 27 - 9 * xa; h.hien = Math.min(nay((ta - 0.3 - i * 0.05) / 0.45), nay((8.5 - ta) / 0.35)); h.dy -= cao * xung(ta, a, a + 0.46) + 7 * xung(ta, a + 0.5, a + 0.72); h.rot += (k === 'h1' || k === 'h6' ? 1.8 : 5) * (i % 2 ? 1 : -1) * xung(ta, a, a + 0.5); h.q += 0.12 * rung(ta, a + 0.46, 20, 6) - 0.05 * xung(ta, a, a + 0.3); h.nhinRot *= 0.3; h.gx *= 0.4; h.q += 0.05 * Math.max(0, S((ta - 5.6) * 9)) * khoang(ta, 5.6, 7, 0.2) })
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), y = 5 * this.va, b = kep((ta - 2.27) / 0.6), c = b > 0 && b < 1 ? [-1, 1].map((i) => E(640 + i * (56 + 70 * b), 916 - 14 * b, 22 * (1 - b * 0.6), 13 * (1 - b * 0.6), M.trang, `opacity="${f((1 - b) * 10) / 10}"`)).join('') : ''
          sua1(s, `<g opacity="${f(h * 100) / 100}">${dam(196 + ta * 5, 286, 0.95)}${hop(-20, 868 + y, 1044, 962 + y, 0, '#cdc0a6')}${hop(-20, 956 + y, 1044, 1050, 0, '#a59c8b')}</g>`); sua1(t, `<g opacity="${f(h * 100) / 100}">${dam(772 - ta * 6, 372, 1.05)}${c}</g>`)
        }
      },
    },
  })

  /* ================= 微: chấm li ti dưới kính lúp ================= */
  Object.assign(CANH, {
    微: {
      lon: 0.23, dat: 566, D: 8.4, vai: { muc: { x: 532 } }, dien: [],
      sua(the, ta) { const n = Math.abs(S((ta - 7.35) * 9)) * khoang(ta, 7.35, 8.05, 0.05); the.muc.dy -= 60 * n; the.muc.dat = 0 },
      dung(x) {
        const R = 246, tay = x.el(x.truoc, 'g', { fill: 'var(--muc)' }), k = DO_CANH.kinhLup(x, R), ban = x.el(x.truoc, 'g', { fill: 'var(--muc)' }), g = x.el(k.phong, 'g'), nen = x.el(g, 'g'), m = new Muc(g, 'muc', 'mau', { x: 0, y: 176, lon: 3.35 })
        nen.innerHTML = E(0, 262, 420, 92, '#c5d8cf'); const nhip = [[1.75, 'mat', 'tron', 0.7], [1.85, 'giatminh'], [2.7, 'nhin', 'ta'], [2.8, 'vay', 'P', 5], [3.1, 'mat', 'vui', 1.1], [4.4, 'mat', 'vui', 0.9], [5.75, 'nhay', 2, 6], [5.9, 'mat', 'vui', 1.1]].map(([t, viec, ...a]) => ({ t, viec, a })), v = new Vai(m, nhip, {})
        return (ta, the, { hien }) => {
          const u = muot((ta - 0.6) / 0.85) * (1 - muot((ta - 6.95) / 0.75)), l = 9 * S(ta * 1.5) * u - 46 * S(kep((ta - 1.15) / 0.75) * 2 * PI) * 0.5, X = tron(-330, 532, u) + l, Y = tron(1290, 552, u) - l * 0.3, p = v.tinh(ta); k.dat(X, Y, u > 0.001 ? 1 : 0)
          g.setAttribute('transform', `translate(${f((532 - X) * 3)} ${f((552 - Y) * 3)})`); m.ve(p, { t: ta }); const an = u < 0.002, [cx, cy] = DO_CANH.canKinh(X, Y, R); tay.style.display = ban.style.display = an ? 'none' : ''; if (an) return
          const A = [cx - 190, cy + 330], B = [cx - 160, cy + 60], w = (t) => 44 - 10 * t; sua1(tay, `<path d="${khucTua(A, B, [cx, cy], w)}"/>`); sua1(ban, `<path d="${outline([[cx - 52, cy + 8], [cx - 34, cy - 34], [cx + 6, cy - 44], [cx + 34, cy - 22], [cx + 30, cy + 12], [cx + 4, cy + 34], [cx - 30, cy + 40]])}"/>`)
        }
      },
    },
  })

  /* ================= 低: khinh khí cầu hạ xuống sát đất ================= */
  const KHI = '#3f7fa8', hinhKhi = outline([[-11, -78, 0.5], [11, -78, 0.5], [26, -98], [42, -124], [37, -154], [16, -171], [0, -173.5], [-16, -171], [-37, -154], [-42, -124], [-26, -98]])
  Object.assign(NHAN_VAT, {
    khinhkhicau: vat('Khinh khí cầu', 84, 173, hinhKhi, { x: 13, y: -128, to: 1.8 }, () => [
      { lop: 'ao', thu: 1, goc: [0, -128], ve: `<g transform="translate(0 -58) scale(1 1)">${mien('M-60-104Q0-90 60-104V-93Q0-79-60-93Z', '#f3dcb4')}</g>` }, { lop: 'than', thu: 1, goc: [0, -78], ve: mien(goc([[-12, -82, 2], [12, -82, 2], [10, -75, 2], [-10, -75, 2]]), '#2c5f80') },
      { lop: 'sau', thu: 0, goc: [0, -50], san: 1, ve: vach('M-10-78L-17-27M10-78L17-27', '#8a6a45', 1.7) },
      { lop: 'truoc', thu: 0, goc: [0, -14], san: 1, ve: mien(goc([[-20, -28, 2], [20, -28, 2], [16.5, 0, 5], [-16.5, 0, 5]]), GO) + vach('M-17-17H17M-16-8.500H16M-7-24L-6-2M7-24L6-2', '#8b5a2c', 1.5) + hop(-22, -31, 22, -25, 3, '#c98f55') },
    ], { mau: { mau: KHI } }),
  })
  Object.assign(CANH, {
    低: {
      lon: 3.3, dat: 872, D: 8.4, TREN: 262, vai: { muc: { x: 470, lon: 0.6 }, khi: { ai: 'khinhkhicau', x: 470 } },
      dien: ['0.7 khi nhin xuong', '0.8 muc nhin xuong', '3.6 khi mat vui 0.9', '3.7 muc nhin phai', '5 muc mat vui 1.4', '5.2 khi nhin phai', '6.7 khi nhin ta', '6.7 muc nhin ta'],
      cao(ta) { return this.TREN * (1 - 0.94 * muot((ta - 0.8) / 2.7)) + 4 * S(ta * 2) },
      sua(the, ta, vai) {
        const c = this.cao(ta), k = the.khi, p = the.muc, K = vai.khi.m, m = vai.muc.m, D = khoang(ta, 0.9, 3.6, 0.5); k.dy -= c / K.s; k.nhinRot *= 0.2; k.rot += 1.6 * S(ta * 1.7); k.gy *= 0.8; k.q -= 0.03 * D - 0.03 * rung(ta, 3.4, 12, 4); k.dat = 0; this.gan = 1 - c / this.TREN
        const [X, Y] = K.raSan(k, [0, -7]); p.dx += (X - m.x) / m.s; p.dy += (Y - m.y) / m.s; p.rot += k.rot; p.nhinRot *= 0.5; p.dat = 0; doiMat(m, [[-12.5, -56], [13, -56.6]], 1.75); giauTay(p, 'P'); this.u = khoang(ta, 3.9, 7.4, 0.4); this.H = [646 + 5 * S(ta * 4), 840]
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), tay = tayTren(x, 'muc', 'P'), tayG = x.truoc.lastChild, co = (X, k) => `<g transform="translate(${X} 884) scale(${k})">${vach('M-13 0Q-12-12-19-22M0 0V-30M13 0Q13-10 21-19', CO_DAM, 7)}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien), l = 7 * S(ta * 4) * khoang(ta, 4.2, 7.2, 0.4) + 1.5 * S(ta * 1.6); sua1(s, `<g opacity="${f(h * 100) / 100}">${dam(176, 250, 0.9 * h)}${dam(860, 172, 0.72 * h)}${dat(876, 1, CO)}${E(470, 890, 60 + 30 * this.gan, 8 + 4 * this.gan, '#8fa87a')}${co(150, 1)}${co(302, 0.8)}${co(884, 1)}</g>`)
          const z = khoang(ta, 0.75, 4.2, 0.3), Y = 420 + 170 * muot((ta - 0.8) / 2.7) + 10 * S(ta * 7)
          sua1(g, `<g opacity="${f(h * 100) / 100}" transform="translate(684 890) rotate(${f(l)})">${vach('M0 0Q3-22 0-44', CO_DAM, 7)}${[0, 60, 120, 180, 240, 300].map((a) => `<g transform="translate(0 -52) rotate(${a})">${E(0, -14, 8.5, 12, M.trang)}</g>`).join('')}${cham(0, -52, 8.5, '#dda033')}</g>` + muiTen(800, Y, 90, 250, z)); tayG.style.display = this.u > 0.02 ? '' : 'none'; if (this.u > 0.02) tay(the, this.H, tron(0.3, 1, this.u), [12, -14])
        }
      },
    },
  })

  /* ================= 粗 细: cùng tán lá, khác thân cây ================= */
  const LA = '#5b8a4c', VOC = '#9a6b45', VOC_DAM = '#7a5233', CAY = 4, TAN = [[396, 330], [404, 200], [318, 96], [170, 56], [0, 44]]
  const hinhCay = (T) => { const P = [[T * 1.08 + 6, 0, 0.3], [T, 90, 0.8], [T, 372, 0.3], ...(T < 200 ? [[150, 392], [300, 398]] : [[368, 386]]), ...TAN.map(([x, y]) => [x, 850 - y])]; const Y = (y, i) => (i < 2 ? y : i === 2 ? 850 - 388 : y); const Q = P.map(([x, y, s = 1], i) => [x, i > 2 && i < P.length - TAN.length ? 850 - y : Y(y, i), s]); return outline([...Q, ...Q.slice(0, -1).reverse().map(([x, y, s]) => [-x, y + 0, s])].map(([x, y, s]) => [x / CAY, -y / CAY, s])) }
  const thanCay = (T) => outline([[T * 1.08 + 6, 0, 0.3], [T, 90, 0.8], [T, 500, 0.3], [-T, 500, 0.3], [-T, 90, 0.8], [-T * 1.08 - 6, 0, 0.3]].map(([x, y, s]) => [x / CAY, -y / CAY, s]))
  const tanLa = outline([...[[0, 398], [150, 404], [300, 398], ...TAN], ...[[300, 398], [150, 404]].concat(TAN.slice(0, 0)).reverse().slice(0, 0), ...TAN.slice(0, -1).reverse().map(([x, y]) => [-x, y]), [-300, 398], [-150, 404]].map(([x, y]) => [x / CAY, -(850 - y) / CAY]))
  const cayCo = (ten, T, net) => vat(ten, 200, 206, hinhCay(T), { x: 14, y: -150, to: 2.1 }, () => [{ lop: 'than', thu: 0, goc: [0, 0], san: 1, ve: mien(thanCay(T), VOC) + vach(net, VOC_DAM, 2.6) + mien(tanLa, LA) }, { lop: 'than', thu: 1, goc: [0, -150], ve: vach([[-66, -168], [-44, -128], [58, -176], [72, -136], [-20, -186], [24, -122]].map(([x, y]) => `M${x - 6} ${y}q6 6 12 0`).join(''), '#4a7440', 2.4) }], { mau: { mau: LA }, daiMau: [[-206, LA], [-452 / CAY, VOC]] })
  Object.assign(NHAN_VAT, {
    cayto: cayCo('Cây thân to đùng', 350, 'M-62-88V-60M-34-96V-76M-48-34V-10M2-92V-80M36-94V-66M60-84V-58M66-34V-12M22-26V-8M-72-40V-22'), caymanh: cayCo('Cây thân que', 11, ''),
  })
  const RUNG = { lon: 2.5, dat: 926, D: 8.2 }
  /** Chiếc lá rơi chao qua chao lại từ (x0, y0) xuống y1, giữa giây a và b. */
  const laRoi = (ta, a, b, x0, y0, y1) => { const u = kep((ta - a) / (b - a)); return ta < a ? '' : `<g transform="translate(${f(x0 + 34 * S(u * 9) * (1 - u))} ${f(tron(y0, y1, u))}) rotate(${f(30 * C(u * 9) * (1 - u) + 12)})">${mien('M-24 0Q-4-20 24-4Q4 16-24 0Z', '#7aa85f')}${vach('M-20 0Q0-5 18-4', '#4a7440', 3)}</g>` }
  Object.assign(CANH, {
    粗: {
      ...RUNG, vai: { cay: { ai: 'cayto', x: 512, y: 890, lon: CAY / 2.5 }, a: { ai: 'muc', x: 314 }, c: { ai: 'muc', x: 710 }, b: { ai: 'muc', x: 512 } }, nam: ['a P b T', 'c T b P'],
      dien: ['0.7 a nhin trai', '0.7 c nhin phai', '0.9 cay nhin xuong', '1.3 a mat ngu 1.4', '1.35 c mat ngu 1.4', '1.4 b mat ngu 1.3', '3.05 a nhin b', '3.1 c nhin b', '3.2 b nhin trai', '3.5 b nhin phai', '3.85 a nhin trai', '3.85 c nhin phai', '4.1 b nhin ta', '4.3 a mat ngu 1.3', '4.3 c mat ngu 1.3', '4.3 b mat tron 1.2', '4.5 cay mat vui 1.5', '6.1 a nhin ta', '6.1 c nhin ta', '6.2 a mat vui 1', '6.25 b mat vui 1', '6.3 c mat vui 1', '6.9 cay nhin ta'],
      sua(the, ta, vai) {
        const k = Math.max(khoang(ta, 0.9, 2.75, 0.35), khoang(ta, 4, 5.65, 0.35)), r = S(ta * 40) * k, cu = khoang(ta, 4.5, 6, 0.3); nin(vai.cay.m, the.cay, ta, 8.2); the.cay.dat = 0; the.cay.rot += 0.55 * S(ta * 16) * cu; the.cay.q += 0.008 * S(ta * 23) * cu; the.cay.gy *= 0.8
        for (const [v, s, t] of [['a', -1, 'T'], ['c', 1, 'P']]) { const p = the[v]; p.dx += s * (4 * k + 0.4 * r); p.rot += s * 7 * k; p.nhinRot *= 0.5; p.tay[t] = phaTay(p.tay[t], { c: [s * (55 + 0.8 * r), -56 - 6 * S(ta * 5) * k], k: 0.25, dai: 50 }, k); p.q += 0.08 * (rung(ta, 2.85, 18, 6) + rung(ta, 5.75, 18, 6)) }
        the.b.q += 0.1 * k + 0.09 * (rung(ta, 2.85, 18, 6) + rung(ta, 5.75, 18, 6))
      },
      dung(x) { const n = nenDat(x, 872), g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => { n(hien); sua1(g, ta < 4.8 || ta > 8.05 ? '' : laRoi(ta, 4.8, 6.1, 512, 380, 926 - 124 * 2.25 - 4)) } },
    },
    细: {
      ...RUNG, vai: { cay: { ai: 'caymanh', x: 512, y: 890, lon: CAY / 2.5 }, muc: { x: 386 } },
      dien: ['0.6 muc nhin cay', '0.9 cay nhin xuong', '2.2 muc nhin ta', '2.3 muc mat vui 0.8', '3.3 muc nhin len', '3.5 cay mat tron 1.2', '4.8 muc mat vui 1', '5.2 cay mat vui 1.1', '6.6 muc nhin ta', '6.9 cay nhin ta'],
      sua(the, ta, vai) {
        const c = the.cay, m = vai.cay.m, p = the.muc; nin(m, c, ta, 8.2); c.dat = 0; c.nhinRot = 0; c.rot += 0.7 * S(ta * 1.8) * khoang(ta, 0.8, 7.8, 0.5) + 4 * S((ta - 3.2) * 4.4) * khoang(ta, 3.2, 6.2, 0.4); c.gy *= 0.8
        this.u = khoang(ta, 0.75, 7.6, 0.35); this.P = m.raSan(c, [0, -46]); const k = khoang(ta, 3.2, 6.2, 0.4); p.rot += 4 * S((ta - 3.2) * 4.4 - 0.3) * k; p.nhinRot *= 0.5; tayToi(vai, the, 'muc', 'P', [this.P[0] - 40, this.P[1] + 4], this.u, { k: 0.8, chi: 1 }); p.tay.T = phaTay(p.tay.T, THE_TAY.hong(-1), khoang(ta, 1.6, 7.2, 0.35))
      },
      dung(x) {
        const n = nenDat(x, 872), g = x.el(x.truoc, 'g'), l = x.el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          n(hien); const z = kep((this.u - 0.85) / 0.15), [X, Y] = this.P; sua1(g, z < 0.05 ? '' : [[-1, 1], [1, 1]].map(([s]) => vach(`M${f(X - 44)} ${f(Y + 4)}Q${f(X - 12)} ${f(Y + 4 + s * 27)} ${f(tron(X - 20, X + 15, z))} ${f(Y + s * 7)}`, 'var(--muc)', 14)).join(''))
          const d = m.raSan(the.muc, [0, -124]); sua1(l, ta < 4.4 || ta > 8.05 ? '' : laRoi(ta, 4.4, 5.7, d[0] + 6, 400, d[1] - 4))
        }
      },
    },
  })
}
