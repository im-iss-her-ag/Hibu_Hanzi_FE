/* ĐỘNG TỪ · Thi đấu, sân khấu: 赛 赢 输 胜 败 庆 玩 舞 演 扮 摄 录 围   (giao-viec-11.md, V20)
   Dùng chung được: DO_THEM.gangdo (găng đấm, tự quay theo cánh tay), NHAN_VAT.mucdua (Mực chạy đua), trongtai (Mực trọng tài);
   DO_CANH.duongDua (đường đua ba làn, cuộn được), DO_CANH.sanDau (sàn đấm bốc). */
{
  const { goc, sao, bui, hoaGiay, quayNguoi, mieng } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, khuat, datChan } = DO_CANH.tien, { toe, nhayNguoi, so, vetGio, tayTo } = DO_CANH.dt
  const VANG = '#f2b632', GO = '#a8703c', GO_DAM = '#7d4f28', CO = '#a5bd8f', CO_DAM = '#5d7a4c'
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const qua = (A, B, u) => [tron(A[0], B[0], u), tron(A[1], B[1], u)]
  const diem = (vai, the, ten, q) => vai[ten].m.raSan(the[ten], q)
  /** Ai đứng gần ta hơn thì vẽ sau. Gọi mỗi khung hình trong dung(). */
  const xepLop = (x, ten) => { const L = ten.map((k) => x.vai[k].m).sort((a, b) => a.y - b.y), dau = L.map((m) => m.ten + m.x0).join(); L.forEach((m, i) => (m.x0 ??= i)); const s = L.map((m) => m.x0).join(); if (x.xepCu === s) return; x.xepCu = s; const cha = L[0].g.parentNode; for (const m of L) cha.append(m.g) }
  /** Vỗ tay trước ngực, k: mức 0…1. */
  const voTay = (p, ta, k, y = -34, v = 10) => { if (k <= 0) return; const n = Math.abs(S(ta * v)); for (const t of ['T', 'P']) p.tay[t] = { ...phaTay(p.tay[t], { c: [phia(t) * (4 + 15 * n), y], k: 1.2, dai: 56, tr: 1 }, k), nghi: false } }
  /** Lá cờ ca-rô, mép trái ở (0, 0), n cột m hàng, ô c. Cờ bay phần phật theo t. */
  const coCaro = (t, n, m, c, a = 7) => {
    const P = (i, j) => `${f(i * c)} ${f(j * c + a * (i / n) * S(t * 9 - i * 0.9))}`; let o = '', v = 'M'
    for (let i = 0; i <= n; i++) v += P(i, 0) + 'L'; for (let i = n; i >= 0; i--) v += P(i, m) + (i ? 'L' : 'Z')
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i + j) % 2) o += `M${P(i, j)}L${P(i + 1, j)}L${P(i + 1, j + 1)}L${P(i, j + 1)}Z`
    return mien(v, M.trang, vienGiay(9)) + mien(o, M.muc)
  }

  /* ================= Găng đấm, trọng tài, vận động viên ================= */
  Object.assign(DO_THEM, {
    /** gangdo P: găng đấm bốc ở tay phải. Thêm màu nếu cần: 'gangdo T cham'. Muốn găng quay theo cánh tay thì trong sua() gọi DO_CANH.theoTay(vai, the, 'tên'). */
    gangdo: (k, tay = 'P', mau = 'son') => { const s = tay === 'P' ? 1 : -1, c = M[mau] ?? mau; return [{ ten: 'gang', lop: 'cam', thu: 1, tay, ve: `<g transform="scale(${s} 1)">${mien(outline([[-9, -3, 0.6], [-14.5, -13], [-12, -26], [0, -31.5], [12, -27], [15.5, -14], [9, -3, 0.6]]), c, vienGiay(3.4))}${mien(outline([[-10, -5], [-18.5, -10], [-17.5, -19.5], [-10, -20], [-5.5, -12]]), c, vienGiay(2.6))}${vach('M-3-27Q4-29 9-23', '#fffdf6', 2.4, 'opacity=".55"')}${hop(-9.5, -5, 9.5, 5, 3, M.trang)}${vach('M-6 0H6', '#cfc6b4', 1.8)}</g>`,
      dong() { const q = this.the?.tay[tay]; if (!q?.o) return `rotate(${s * 20})`; return `rotate(${f((Math.atan2(q.o[0] - q.b[0], q.b[1] - q.o[1]) * 180) / PI)})` } }] },
  })
  DO_CANH.theoTay = (vai, the, ten) => { for (const q of vai[ten].m.mon) if (q.ten === 'gang') q.the = the[ten] }
  Object.assign(NHAN_VAT, {
    /* Vận động viên: mắt to, thêm áo bằng 'aomau …'. */
    mucdua: { ten: 'Mực chạy đua', cao: 0.9, than: { w: 1, h: 1, seed: 7 }, mat: { y: -61, x: 13, to: 1.45 }, mon: () => [] },
    /* Trọng tài: sơ mi trắng sọc xám, nơ đen. */
    trongtai: { ten: 'Mực trọng tài', cao: 0.9, than: { w: 0.96, h: 1, seed: 27 }, mat: { y: -63, x: 12.5, to: 1.4 }, vai: [22, -42], tay: { mau: { ao: M.trang, ngan: 24, rong: [5.6, 5.8] } },
      mon: () => [{ lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-47, M.trang) + vach('M-24-46V8M-12-44V8M12-44V8M24-46V8', '#8d99a2', 4.4) }, { lop: 'than', thu: 1, goc: [0, -42], ve: `<g transform="translate(0 -40)">${no(0.52, M.cham, M.trang, vienGiay(4))}</g>` }] },
  })

  /* ================= 赛 赢 输: cùng đường đua, cùng ba con ================= */
  const LAN = [540, 746, 944], TREN = 440, DUOI = 994, DUA = '#dba07a', DUA_NHAT = '#f8edd6'
  /** Vạch ngang đường đua chếch theo phối cảnh: X ở giữa đường, trả về x tại độ sâu y. */
  const xVach = (X, y) => X + (TREN + (DUOI - TREN) / 2 - y) * 0.5
  const vachNgang = (X, w, m) => mien(`M${f(xVach(X, TREN) - w / 2)} ${TREN}h${w}L${f(xVach(X, DUOI) + w / 2)} ${DUOI}h${-w}Z`, m)
  const vachCaro = (X) => { const n = 12, c = 30, h = (DUOI - TREN) / n; let d = ''; for (let j = 0; j < n; j++) for (let i = 0; i < 2; i++) if ((i + j) % 2) { const y0 = TREN + j * h, y1 = y0 + h, a = xVach(X, y0) + (i - 1) * c, b = xVach(X, y1) + (i - 1) * c; d += `M${f(a)} ${f(y0)}h${c}L${f(b + c)} ${f(y1)}h${-c}Z` } return vachNgang(X, c * 2, M.trang) + mien(d, M.muc) }
  const cay = (x, s) => G(x, 434, 0, s, hop(-9, -70, 9, 4, 3, GO_DAM) + mien(outline([[0, -210], [48, -180], [66, -120], [44, -62], [0, -52], [-46, -62], [-64, -122], [-46, -182]]), '#7f9f68'))
  /** Đường đua ba làn (chân đứng ở y = 540, 746, 944), chuỗi SVG. cuon: đường đã trôi sang trái bao nhiêu. xuatPhat, dich: chỗ đặt vạch (toạ độ lúc cuon = 0). */
  DO_CANH.duongDua = (h, { cuon = 0, xuatPhat, dich } = {}) => {
    if (h <= 0.01) return ''; const v = (x, n) => ((x % n) + n) % n; let d = ''
    for (const [x, s] of [[120, 1.1], [560, 1.35], [980, 1.05], [1330, 1.25]]) d += cay(v(x - cuon * 0.55 + 200, 1700) - 200, s)
    d += hop(-20, 408, 1044, 1064, 0, CO) + hop(-20, TREN, 1044, DUOI, 0, DUA)
    d += vach([TREN + 4, 604, 804, DUOI - 4].map((y) => `M-20 ${y}H1044`).join(''), DUA_NHAT, 8); let co = ''; for (let i = 0; i < 5; i++) co += `M${f(v(i * 280 - cuon + 90, 1400) - 150)} 1034l-10-26m10 26l2-32m-2 32l14-24`; d += vach(co, CO_DAM, 6)
    if (xuatPhat !== undefined && xuatPhat - cuon > -120) d += vachNgang(xuatPhat - cuon, 20, M.trang); if (dich !== undefined && dich - cuon < 1200) d += vachCaro(dich - cuon); return mo(h, d)
  }
  /** Chạy hết sức: đặt vai ten ở (X, Y), q: quãng đường đã chạy, k: đang chạy 0…1. */
  const chay = (vai, the, ten, X, Y, q, k = 1, pha = 0) => {
    const m = vai[ten].m, p = the[ten], w = q / m.s / 62 + pha, n = S(w * 2 * PI); m.x = X; m.y = Y; if (k < 0.01) return
    p.chan = (i, c) => { const u = (((w + i * 0.4) % 1) + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] * tron(1, 0.72, k) + (x * 17 - 4) * k, c[1] - (tren ? S(v * PI) * 17 : 0) * k] }
    p.dy -= (3 + 6 * Math.abs(n)) * k; p.q += 0.03 * n * k; p.rot += (10 + 2 * n) * k; p.gx = tron(p.gx, 0.85, k)
    for (const [t, s] of [['T', 1], ['P', -1]]) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 36 + 13 * s * n, -33 - 13 * s * n], k: 1.35, dai: 52, nghi: false }, k)
  }
  const AO = { a: 'nghe', b: 'ngoc', c: 'cham' }, LON_D = 2.65, CO_LAN = [0.95, 1, 1.03]
  const doiDua = (them = {}) => Object.fromEntries(['b', 'c', 'a'].map((k) => [k, { ai: 'mucdua', x: 512, ...them[k], them: ['aomau ' + AO[k], ...(them[k]?.them ?? [])] }]))
  /** Dây băng đích căng giữa hai cọc, đứt ở giây t0. X: chỗ vạch đích, dayX: ngực người về nhất đang ở đâu. */
  const bangDich = (ta, X, t0, keo) => {
    const A = [xVach(X, TREN - 6), 300], B = [xVach(X, DUOI + 8), 800], coc = (P, y) => vach(`M${f(P[0])} ${y}V${P[1] - 10}`, M.trang, 17) + cham(P[0], P[1] - 14, 15, VANG), u = ta - t0
    let day = ''; if (u < 0) { const g = keo ?? [xVach(X, LAN[2]), 744]; day = vach(`M${f(A[0])} ${A[1]}L${f(g[0])} ${f(g[1])}L${f(B[0])} ${B[1]}`, M.trang, 17) }
    else { const k = muot(u / 0.55); for (const [P, s, L] of [[A, 1, 110], [B, 1, 90]]) { let d = `M${f(P[0])} ${P[1]}`; for (let i = 1; i <= 8; i++) { const v = i / 8, a = tron(0.35, 1.45, k) + 0.5 * (1 - k) * S(v * 3 + u * 9), l = L * v; d += `L${f(P[0] + C(a) * l * s + 9 * S(v * 7 - u * 7) * v)} ${f(P[1] + S(a) * l)}` } day += vach(d, M.trang, 15) } }
    return { sau: coc(A, TREN - 6), truoc: day + coc(B, DUOI + 8) }
  }

  const PHAT = 1.3, V = 830, cuon = (t) => { const u = t - PHAT - 0.12; return u <= 0 ? 0 : V * (u < 0.7 ? (u * u) / 1.4 : u - 0.35) }
  Object.assign(CANH, {
    赛: {
      lon: LON_D, dat: LAN[1], D: 9.2,
      vai: doiDua({ b: { x: 424, y: LAN[0], lon: CO_LAN[0], them: ['mohoi 2.4 8.8 ban', 'mieng -47:1.05 1.4 rang 8.9 0'] }, c: { x: 298, y: LAN[1], them: ['mohoi 2.4 8.8 ban', 'mieng -47:1.05 1.4 rang 8.9 0'] }, a: { x: 172, y: LAN[2], lon: CO_LAN[2], them: ['mohoi 2.4 8.8 ban', 'mieng -47:1.05 1.4 rang 8.9 0'] } }),
      dien: [], X0: { b: 424, c: 298, a: 172 }, PHA: { a: 0, c: 2.094, b: 4.188 },
      cho(k, t) { const u = muot((t - PHAT - 0.05) / 1.5), w = 2.05; return tron(this.X0[k], 512 + (190 + 26 * S(t * 1.7 + this.PHA[k])) * S((t - 1.9) * w + this.PHA[k]) , u) },
      sua(the, ta, vai) {
        const c = cuon(ta), k = muot((ta - PHAT) / 0.25), da = khoang(ta, 0.55, PHAT, 0.22), X = Object.fromEntries(['a', 'b', 'c'].map((i) => [i, this.cho(i, ta)])), hang = Object.keys(X).sort((p, q) => X[q] - X[p])
        for (const i of ['a', 'b', 'c']) {
          const p = the[i], y = LAN['bca'.indexOf(i)], V1 = (this.cho(i, ta + 0.05) - X[i]) / 0.05; chay(vai, the, i, X[i], y, c + X[i], k, { a: 0, b: 0.33, c: 0.66 }[i])
          // Vào vạch: thu người, một chân trước một chân sau, mắt ngó lá cờ.
          p.q += 0.13 * da + 0.012 * S(ta * 30) * khoang(ta, 0.9, PHAT, 0.1); p.rot += 13 * da; if (k < 0.5) { p.gx = 0.9 * muot((ta - 0.45) / 0.2); p.gy = -0.35 * da; p.tay.T = phaTay(p.tay.T, { c: [-46, -44], k: 0.8 }, da); p.tay.P = phaTay(p.tay.P, { c: [40, -16], k: 1 }, da); const c0 = p.chan; p.chan = (j, q) => { const r = c0 ? c0(j, q) : q; return [r[0] + (j < 2 ? -9 : 2) * da, r[1]] } }
          p.rot += kep(V1 / 60, -4, 6) * k
          if (ta > PHAT + 0.5 && ta < this.D - 0.35) { const h = hang.indexOf(i); p.mat = h === 0 ? 'vui' : h === 1 ? 'gian' : 'chat'; if (h === 0 && X[i] - X[hang[1]] < 60) p.mat = 'gian' }
        }
      },
      dung(x) {
        const s = el(x.sau, 'g'), t = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), c = cuon(ta); let d = DO_CANH.duongDua(h, { cuon: c, xuatPhat: 492 }), k = muot((ta - PHAT - 0.7) / 0.5) * h
          for (const i of ['b', 'c', 'a']) { const m = x.vai[i].m; d += vetGio(m.x - 330, m.y - 250, 230, 190, ta + m.y, k * 0.9, { n: 3, day: 10 }) } sua1(s, d); d = ''
          // Bụi tung lên lúc bật khỏi vạch
          for (const i of ['b', 'c', 'a']) for (const j of [0, 0.14]) d += bui(this.X0[i] - 30 - c * 0.6, LAN['bca'.indexOf(i)] - 4, (ta - PHAT - 0.06 - j) / 0.6, 1.5, -1, '#f1dcc0')
          // Lá cờ xuất phát: giơ lên, run run, rồi phất xuống
          const vao = nay((ta - 0.3) / 0.45) * (1 - muot((ta - 2) / 0.5)); if (vao > 0.01) { const g = -8 + 4 * S(ta * 26) * khoang(ta, 0.95, PHAT - 0.05, 0.1) + 12 * xung(ta, PHAT - 0.3, PHAT + 0.05) - 122 * nay((ta - PHAT + 0.08) / 0.3), T = [tron(1200, 846, vao), tron(120, 262, vao)], tay = tayTo([T[0] + 330, T[1] - 150], T, { hinh: 'quan', r: 13, day: [70, 42], cong: -0.12 }); d += tay.sau + `<g transform="translate(${f(T[0])} ${f(T[1])}) rotate(${f(g)})">${vach('M0 40V-212', GO, 16)}<g transform="translate(-6 -208) scale(-1 1)">${coCaro(ta, 6, 4, 34)}</g></g>` + tay.truoc }
          sua1(t, d)
        }
      },
    },
  })

  /* ----- 赢: người về nhất ----- */
  const YC = 916, XD = 452, DUT = 1.28, BUC = [512, 902, 158], LEN_BUC = 2.25
  Object.assign(CANH, {
    赢: {
      lon: LON_D, dat: LAN[1], D: 9.6, vai: { ...doiDua({ b: { x: 236, y: LAN[0], lon: CO_LAN[0], them: ['mieng -47:1.05 0.5 rang 2.6 ha 3.9 cuoito 9 0'] }, c: { x: 158, y: LAN[1], them: ['mieng -47:1.05 0.5 rang 2.6 ha 4.1 cuoi 9 0', 'mohoi 0.6 3.8 ban'] }, a: { x: 236, y: LAN[2], lon: CO_LAN[2], them: ['mieng -47:1.15 0.5 rang 1.28 hato 2.2 cuoito 9.1 0'] } }), cup: { ai: 'cupvang', x: 512, lon: 0.62, rieng: 1 } },
      dien: ['0.4 a mat gian 0.9', '1.3 a mat vui 0.95', '2.3 a mat tron 0.5', '2.8 a nhin len', '3.45 a nhin ta', '3.5 a mat vui 4.9', '0.4 b mat gian 1.6', '0.4 c mat chat 1.8', '3 b nhin a', '3 c nhin a', '4.1 b mat vui 4.4', '5.2 c mat vui 3.3', '3.5 cup mat vui 1.8', '6.1 cup mat vui 2'],
      sua(the, ta, vai) {
        const { a, b, c, cup } = the
        // Con về nhất: lao qua dây, hãm lại giữa khung, rồi bục số 1 trồi lên dưới chân.
        const ua = kep((ta - 0.1) / 1.75), Xa = tron(236, BUC[0], 1 - (1 - ua) ** 1.5), ka = 1 - muot((ta - 1.6) / 0.3), buc = nay((ta - LEN_BUC) / 0.5) * BUC[2]
        chay(vai, the, 'a', Xa, tron(LAN[2], BUC[1], muot((ta - 1.6) / 0.4)) - buc, Xa * 1.35, ka * muot((ta + 0.1) / 0.3)); const gio = khoang(ta, DUT - 0.06, 2.3, 0.16) + muot((ta - 2.7) / 0.35), nhun = khoang(ta, 3.6, 8.6, 0.3) * Math.abs(S((ta - 3.6) * 4.2))
        a.hien = 1 + 0.2 * muot((ta - LEN_BUC) / 0.5); a.q += 0.12 * rung(ta, 1.85, 18, 6) + 0.16 * xung(ta, LEN_BUC - 0.1, LEN_BUC + 0.2) - 0.05 * xung(ta, LEN_BUC + 0.15, LEN_BUC + 0.5) + 0.14 * rung(ta, 3.42, 20, 6) + 0.05 * (1 - nhun) * khoang(ta, 3.6, 8.6, 0.3); a.dy -= 11 * nhun; a.rot *= 1 - 0.7 * kep(gio); a.rot += 3 * S((ta - 3.6) * 2.1) * khoang(ta, 3.6, 8.6, 0.4)
        for (const t of ['T', 'P']) a.tay[t] = phaTay(a.tay[t], { c: [phia(t) * 45, -104], k: 0.8, dai: 72, nghi: false }, kep(gio))
        // Chiếc cúp rơi xuống đúng hai tay
        const roi = muot((ta - 2.85) / 0.55), T = vai.a.m.raSan(a, [0, -133]); vai.cup.m.x = T[0]; vai.cup.m.y = tron(-60, T[1], roi * roi); cup.hien = ta > 2.8 ? 1 : 0; cup.dat = 0; cup.rot = a.rot; cup.nhinRot = 0; cup.q -= 0.1 * xung(ta, 2.85, 3.4) - 0.12 * rung(ta, 3.42, 22, 7)
        const om = muot((ta - 3.3) / 0.15); for (const [t, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, 'a', t, vai.cup.m.raSan(cup, [s * 46, -72]), om, { k: 1.15, dai: 142 })
        // Hai con kia về sau, đứng hai bên bục, vỗ tay
        const ub = kep((ta - 0.1) / 2.7), uc = kep((ta - 0.1) / 2.9), Xb = tron(236, 836, muot(ub) * 0.6 + ub * 0.4), Xc = tron(158, 190, uc), kb = 1 - muot((ta - 2.55) / 0.3)
        chay(vai, the, 'b', Xb, tron(LAN[0], 906, muot((ta - 1.7) / 1.1)), Xb * 1.2, kb, 0.3); chay(vai, the, 'c', Xc, tron(LAN[1], 906, muot((ta - 1.2) / 1.7)), ta * 330, 1 - muot((ta - 2.75) / 0.3), 0.6)
        for (const [p, t0] of [[b, 3.9], [c, 4.6]]) { p.q += 0.045 * S(ta * 9) * khoang(ta, 2.8, t0, 0.3); voTay(p, ta + t0, khoang(ta, t0, 8.9, 0.3), -30); p.dy -= 5 * Math.abs(S((ta - t0) * 5)) * khoang(ta, t0, 8.6, 0.3) }
      },
      dung(x) {
        const s = el(x.sau, 'g'), t = el(x.truoc, 'g'), ndA = DO_CANH.nhuom(x, 'a', M.son), sangA = nhapDo(3.7, 8.4), nd = (t) => ndA(sangA(t), 1.6), buc = el(null, 'g'); x.vai.a.m.g.before(buc); const [X, Y, H] = BUC
        return (ta, the, { hien }) => {
          nd(ta); const h = kep(hien), dich = 1 - muot((ta - 1.75) / 0.4), m = x.vai.a.m, keo = ta > 0.9 && ta < DUT ? m.raSan(the.a, [34, -52]) : null, g = xVach(XD, LAN[2]), B = bangDich(ta, XD, DUT, keo && keo[0] > g ? keo : null)
          sua1(s, DO_CANH.duongDua(h, { dich: XD }) + mo(h * dich, B.sau))
          const k = nay((ta - LEN_BUC) / 0.5) * nay((9.5 - ta) / 0.35), y = Y + 26 - (H + 26) * k; sua1(buc, k > 0.02 ? mien(goc([[X - 138, y, 6], [X + 138, y, 6], [X + 138, Y + 26, 4], [X - 138, Y + 26, 4]]), M.trang, vienGiay(10)) + hop(X - 150, y - 6, X + 150, y + 24, 6, VANG) + (k > 0.7 ? so(X, y + 104, '1', 136, M.cham) : '') : '')
          let d = mo(h * dich, B.truoc) + toe(...m.raSan(the.a, [30, -48]), (ta - DUT) / 0.34, { r: 70, d: 90, n: 9, w: 12 })
          d += toe(...x.vai.cup.m.raSan(the.cup, [0, -50]), (ta - 3.42) / 0.4, { r: 110, d: 70, n: 12, w: 11 }) + bui(X - 130, Y + 20, (ta - LEN_BUC) / 0.6, 1.6, -1, '#f1dcc0') + bui(X + 130, Y + 20, (ta - LEN_BUC) / 0.6, 1.6, 1, '#f1dcc0')
          d += mo(h, hoaGiay(ta, { kieu: 'roi', t0: 3.4, t1: 9.1, n: 30, dat: 900 })); sua1(t, d)
        }
      },
    },

    /* ----- 输: người về cuối (đứng ở y = YC) ----- */
    输: {
      lon: LON_D, dat: LAN[1], D: 10, vai: { b: { ai: 'mucdua', x: 700, y: LAN[0], lon: CO_LAN[0], them: ['aomau ngoc', 'mieng -47:1.05 0.8 cuoito 3.6 0 7.2 cuoi 9.5 0'] }, a: { ai: 'mucdua', x: 858, y: 760, them: ['aomau nghe', 'mieng -47:1.05 0.8 cuoito 3.8 0 7.4 cuoi 9.5 0'] }, c: { ai: 'mucdua', x: 172, y: YC, lon: 1.36, them: ['aomau cham', 'mieng -47:1.15 0.5 leluoi 2.75 meo 9.4 0', 'mohoi 0.5 2.9 ban', 'nuocmat 3.6 8.2 giot 13 -61'] } },
      dien: ['0.4 c mat lo 1.7', '2.1 c nhin xuong', '2.6 c mat chat 0.4', '3 c mat buon 4.6', '7.6 c mat long 1.9', '1 b mat vui 2.2', '1 a mat vui 2.4', '3.5 b nhin c', '3.7 a nhin c'],
      X: 470,
      sua(the, ta, vai) {
        const { a, b, c } = the
        // Lê về tới nơi, thò một chân chạm vạch, rồi ngồi bệt xuống.
        const u = kep((ta - 0.1) / 2.05), X = tron(172, 372, u), k = 1 - muot((ta - 2) / 0.25), w = ta * 1.5; chay(vai, the, 'c', X, YC, ta * 300, 0.55 * k); c.rot += (3 + 6 * S(w * 2 * PI)) * k; c.q += 0.035 * S(ta * 13) * khoang(ta, 0.3, 2.6, 0.2)
        const chamV = khoang(ta, 2.02, 9.9, 0.2), ngoi = nay((ta - 2.62) / 0.26), g0 = c.chan
        for (const t of ['T', 'P']) c.tay[t] = phaTay(c.tay[t], { c: [phia(t) * 41, -8], k: 1, nghi: false }, k < 0.6 ? 1 - ngoi * 0 : khoang(ta, 0.4, 2.2, 0.2) * 0.75)
        c.dx += 6 * ngoi; c.dy += 13 * ngoi - 7 * xung(ta, 2.42, 2.68); c.q += 0.15 * ngoi + 0.12 * rung(ta, 2.86, 20, 6) + 0.02 * S(ta * 2.6) * ngoi
        const guc = muot((ta - 3) / 0.7) * (1 - 0.75 * muot((ta - 7.5) / 0.5)); c.rot += 13 * guc; c.gy = tron(c.gy, 0.95, guc); c.gx = tron(c.gx, 0.35, guc)
        c.chan = (i, q) => { const r = g0 ? g0(i, q) : q, z = [r[0] + (i === 4 ? 17 : 0) * chamV, r[1]], n = [(i - 2) * 21 + 6, -10 - 5 * (i % 2)]; return [tron(z[0], n[0], kep(ngoi)), tron(z[1], n[1], kep(ngoi))] }
        // Hai con về trước đang mừng, thấy bạn buồn thì chạy lại vỗ vai.
        for (const [p, ph] of [[a, 0], [b, 1.3]]) { const z = khoang(ta, 0.9, 3.4, 0.25), n = Math.abs(S((ta + ph) * 5.4)); p.dy -= 13 * n * z; p.q += 0.06 * (1 - n) * z; for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 47, -92 - 6 * S(ta * 11 + phia(t))], k: 1, dai: 62, nghi: false }, z) }
        const di = (ten, t0, d, P) => { const v = muot((ta - t0) / d), i = v < 0.5 ? 0 : 1, w1 = kep(v * 2 - i), A = P[i], B = P[i + 1], m = vai[ten].m; m.s0 ??= m.s; m.s = m.s0 * tron(1, P.co, v); const x = tron(A[0], B[0], w1), y = tron(A[1], B[1], w1); datChan(vai, the, ten, x, y, x - P[0][0], v > 0 && v < 1 ? 1 : 0, 26); return v }
        const va = di('a', 4.3, 1.9, Object.assign([[858, 760], [380, 700], [178, 932]], { co: 1.12 })), vb = di('b', 4.6, 1.5, Object.assign([[700, LAN[0]], [760, 760], [716, 930]], { co: 1.2 }))
        const vo = (t, t0) => Math.abs(S((t - t0) * 6.2)) * khoang(t, t0, t0 + 1.5, 0.1); if (va >= 1) { a.gx = 0.8; a.gy = 0.1 } if (vb >= 1) { b.gx = -0.8; b.gy = 0.1 }
        tayToi(vai, the, 'a', 'P', diem(vai, the, 'c', [-24, -56 - 13 * vo(ta, 6.6)]), khoang(ta, 6.3, 9.6, 0.3), { k: 0.8, tr: 1 }); tayToi(vai, the, 'b', 'T', diem(vai, the, 'c', [25, -54 - 13 * vo(ta, 6.85)]), khoang(ta, 6.4, 9.6, 0.3), { k: 0.8, tr: 1 }); c.q += 0.025 * (vo(ta, 6.6) + vo(ta, 6.85))
      },
      dung(x) {
        const s = el(x.sau, 'g'), t = el(x.truoc, 'g'), nd = nhayNguoi(x, 'c', 3.0, 7.5)
        return (ta, the, { hien }) => {
          nd(ta); xepLop(x, ['b', 'a', 'c']); const h = kep(hien), B = bangDich(ta, this.X + 80, -1), m = x.vai.c.m, P = m.raSan(the.c, [30, -4])
          sua1(s, DO_CANH.duongDua(h, { dich: this.X + 80 }) + mo(h, B.sau) + bui(m.x - 60, YC + 6, (ta - 2.82) / 0.6, 1.8, -1, '#f1dcc0') + bui(m.x + 80, YC + 6, (ta - 2.82) / 0.6, 1.8, 1, '#f1dcc0'))
          let d = toe(P[0], P[1] - 6, (ta - 2.2) / 0.3, { r: 26, d: 34, n: 6, w: 9 })
          const H = m.raSan(the.c, [34, -40]); for (const t0 of [4.1, 5.6]) { const u = (ta - t0) / 1; if (u > 0 && u < 1) d += mo(0.9 * S(u * PI), cham(f(H[0] + 60 * u), f(H[1] + 4 - 14 * u), f(12 + 16 * u), M.trang) + cham(f(H[0] + 34 * u), f(H[1] + 16 - 8 * u), f(8 + 9 * u), M.trang)) } sua1(t, d)
        }
      },
    },
  })

  /* ================= 胜 败: cùng sàn đấm bốc, cùng ba con ================= */
  const TUONG = '#66839c', TUONG_DAM = '#54708f', SAN = '#f1e4c8', DAU = [[34, 372, 1], [128, 350, 1.1], [228, 376, 1], [322, 352, 1.05], [424, 374, 1], [520, 348, 1.1], [616, 376, 1], [712, 352, 1.05], [806, 374, 1], [902, 350, 1.1], [994, 374, 1]]
  /** Sàn đấm bốc: khán giả, hai cọc góc, ba sợi dây, mặt sàn (từ y = 700 xuống). Chuỗi SVG. nay1: khán giả đang nhún 0…1. */
  DO_CANH.sanDau = (h, t = 0, nay1 = 0) => {
    if (h <= 0.01) return ''; let d = hop(-20, -20, 1044, 1044, 0, TUONG)
    for (const [i, [x, y, s]] of DAU.entries()) { const n = Math.abs(S(t * 5 + i * 1.9)) * nay1; d += G(x, y + 214 - 26 * n, 0, s, mien('M0-190C-30-186-64-150-58-120C-48-108-46-96-52-60L-58 40H58L52-60C46-96 48-108 58-120C64-150 30-186 0-190Z', TUONG_DAM)) }
    const day = (y, m) => vach(`M92 ${y}Q512 ${y + 16} 932 ${y}`, m, 13), coc = (x) => hop(x - 24, 396, x + 24, 742, 8, M.cham) + hop(x - 32, 420, x + 32, 660, 12, M.trang)
    d += mien('M-20 1064V812L70 700H954L1044 812V1064Z', SAN) + mien('M-20 1064V1000H1044V1064Z', M.cham) + vach('M-20 1000H1044', M.trang, 9) + coc(82) + coc(942) + day(456, M.trang) + day(540, '#8fc0dc') + day(624, M.trang); return mo(h, d)
  }
  const FLASH = [[128, 330], [806, 340], [424, 300], [960, 250], [228, 220], [616, 318], [60, 190], [712, 210], [330, 330], [902, 344], [520, 210]]
  /** Đèn máy ảnh chớp trong đám đông từ giây a tới giây b, mỗi lần một chỗ. */
  const denChop = (t, a, b, nhip = 0.21) => { let d = ''; for (let i = Math.max(0, Math.floor((t - a) / nhip) - 2); i <= (t - a) / nhip; i++) { const t0 = a + i * nhip, u = (t - t0) / 0.36, [x, y] = FLASH[(i * 4) % FLASH.length]; if (t0 > b || u <= 0 || u >= 1) continue; const k = u < 0.2 ? u / 0.2 : 1 - (u - 0.2) / 0.8; d += mo(0.5 * k, cham(x, y, f(66 + 40 * u), M.trang)) + sao(x, y, 118 * k, M.trang) + G(x, y, 45, 1, sao(0, 0, 62 * k, M.trang)) } return d }
  const VO = (tay, ...them) => [`gangdo T ${tay}`, `gangdo P ${tay}`, ...them], GIO_TAY = 2.15
  Object.assign(CANH, {
    胜: {
      lon: 4, dat: 902, D: 9.4, vai: { thua: { ai: 'muctinh', x: 212, y: 886, lon: 0.86, them: VO('lam', 'mieng -36:1.1 2.5 meo 4.6 cuoi 8.9 0') }, tt: { ai: 'trongtai', x: 432, y: 880, lon: 0.95, them: ['mieng -50:0.9 2.15 cuoito 4.2 cuoi 8.9 0'] }, thang: { ai: 'muctinh', x: 720, lon: 1.13, them: VO('son', 'mieng -36:1.2 2.25 hato 3 cuoito 8.9 0') } },
      dien: ['0.6 tt nhin thua', '0.6 thang nhin tt', '0.7 thua nhin tt', '1.15 tt nhin thang', '1.7 tt nhin ta', '2.1 tt mat vui 1.6', '2.2 thang nhin ta', '2.3 thang mat vui 2.6', '5.3 thang mat vui 3.4', '2.4 thua nhin thang', '2.6 thua mat buon 1.8', '4.7 thua mat vui 1.4', '4.2 tt nhin thang', '5.6 tt nhin ta', '6.1 tt mat vui 1.2', '6.6 thua nhin ta'],
      sua(the, ta, vai) {
        const { thua, tt, thang } = the; for (const k of ['thua', 'thang']) DO_CANH.theoTay(vai, the, k); for (const p of [thua, tt, thang]) p.nhinRot *= 0.4
        const cam = khoang(ta, 0.3, 9.1, 0.25), hoi = khoang(ta, 1.3, 2.0, 0.2), g = nay((ta - GIO_TAY) / 0.34) * (1 - muot((ta - 8.6) / 0.4)), vui1 = khoang(ta, 2.5, 8.3, 0.3), n = Math.abs(S((ta - 2.5) * 4.6)), giat = 6 * S(ta * 34) * hoi
        thang.dy -= (15 * n * vui1 + 16 * xung(ta, GIO_TAY, GIO_TAY + 0.5)); thang.q += 0.12 * xung(ta, 1.85, GIO_TAY + 0.05) + 0.06 * (1 - n) * vui1 - 0.05 * g; thang.rot += 2.5 * S((ta - 2.5) * 2.3) * vui1; tt.q += 0.09 * xung(ta, 1.85, GIO_TAY + 0.05) - 0.05 * g; tt.rot += 3 * g
        // Trọng tài cầm cổ tay hai bên, dừng một nhịp, rồi giơ vọt tay con thắng.
        const R = qua([584, 752 + giat], [586, 366 - 40 * n * vui1], g); tayToi(vai, the, 'thang', 'T', R, cam, { k: 0.45, dai: 60 }); tayToi(vai, the, 'tt', 'P', [R[0] - 2, R[1] + 14], cam, { k: 0.45, dai: 60 })
        const buong = khoang(ta, 0.3, GIO_TAY + 0.35, 0.25), L = [312, 752 - giat]; tayToi(vai, the, 'thua', 'P', L, buong, { k: 0.6 }); tayToi(vai, the, 'tt', 'T', [L[0] + 4, L[1] + 8], buong, { k: 0.6 })
        thang.tay.P = phaTay(thang.tay.P, { c: [42, -20], k: 1 }, khoang(ta, 0.2, 9.2, 0.3)); thang.tay.P = phaTay(thang.tay.P, { c: [45 + 2 * S(ta * 9), -82 - 14 * n], k: 1.1, dai: 58 }, vui1); thua.tay.T = phaTay(thua.tay.T, { c: [-36, -20], k: 1 }, khoang(ta, 0.2, 9.2, 0.3))
        thua.q += 0.08 * khoang(ta, 2.5, 4.5, 0.3); thua.dy += 0; const vt = khoang(ta, 4.7, 8.6, 0.3), m1 = Math.abs(S(ta * 8)); if (vt > 0) for (const t of ['T', 'P']) thua.tay[t] = phaTay(thua.tay[t], { c: [phia(t) * (13 + 17 * m1), -20 - 4 * m1], k: 1.1, dai: 54, nghi: false }, vt)
      },
      dung(x) {
        const s = el(x.sau, 'g'), t = el(x.truoc, 'g'), nd = nhayNguoi(x, 'thang', 2.6, 8)
        return (ta, the, { hien }) => {
          nd(ta); const h = kep(hien), z = khoang(ta, GIO_TAY, 8.6, 0.3); sua1(s, DO_CANH.sanDau(h, ta, z) + mo(h, denChop(ta, GIO_TAY + 0.1, 8.4)))
          const R = the.thang.tay.T.c, P = x.vai.thang.m.raSan(the.thang, R); sua1(t, toe(P[0], P[1] - 70, (ta - GIO_TAY - 0.2) / 0.4, { r: 86, d: 80, n: 11, w: 12 }))
        }
      },
    },

    败: {
      lon: 4, dat: 902, D: 9.8, vai: { thang: { ai: 'muctinh', x: 840, y: 768, lon: 0.78, them: VO('son', 'mieng -36:1.1 0.9 rang 1.7 0 5.9 cuoito 9.2 0') }, tt: { ai: 'trongtai', x: 398, y: 776, lon: 0.92, them: ['mieng -50:1 2.75 ha 5.5 0'] }, thua: { ai: 'muctinh', x: 690, y: 834, lon: 1.13, them: VO('lam', 'mieng -36:1.2 1.12 hau 1.6 leluoi 9.3 0', 'cotrang') } },
      dien: ['0.6 thang nhin thua', '0.8 thang mat gian 0.8', '0.6 thua nhin thang', '1.1 thua mat xoay 5.05', '6.15 thua mat xx 0.8', '6.95 thua mat xoay 2.4', '1.2 tt giatminh', '1.6 tt nhin thua', '2 thang nhin thua', '5.9 thang mat vui 3.2'],
      DAM: 1.08, DEM: [2.75, 3.75, 4.75],
      sua(the, ta, vai) {
        const { thua, tt, thang } = the, T0 = this.DAM; for (const k of ['thua', 'thang']) DO_CANH.theoTay(vai, the, k); for (const p of [thua, tt, thang]) p.nhinRot *= 0.4
        // Một cú "bụp" nhẹ, lảo đảo, rồi đổ xuống như cây.
        const lao = khoang(ta, T0, 1.75, 0.1), do1 = kep((ta - 1.62) / 0.42), D1 = do1 * do1 * (1 - muot((ta - 9.4) / 0.35) * 0), day = xung(ta, 3.95, 4.7) * 0.22
        thua.rot += (-12 + 9 * S((ta - T0) * 13)) * lao * (1 - do1) - 90 * D1 + 9 * Math.abs(rung(ta, 2.04, 13, 5)) + 90 * day; thua.q += 0.07 * rung(ta, T0, 22, 5) - 0.12 * rung(ta, 2.04, 24, 6); thua.dat = 1 - D1 * 0.999
        const nam = kep(D1); for (const t of ['T', 'P']) { const s = phia(t); thua.tay[t] = phaTay(thua.tay[t], { c: [s * 38, -46], k: 1.1, dai: 52 }, khoang(ta, 0.2, T0 + 0.1, 0.25)); thua.tay[t] = phaTay(thua.tay[t], s < 0 ? { c: [-28, -94], k: 0.9, dai: 58, nghi: false } : { c: [54, -26 + 2 * S(ta * 3)], k: 0.5, dai: 40, nghi: false }, muot((ta - 1.7) / 0.35)) }
        thua.chan = (i, [a, b]) => [a * (1 + 0.35 * nam), b + 3 * nam + (ta > 6 ? 0 : 0)]
        const co1 = khoang(ta, 6.3, 9.4, 0.25); thua.tay.P = phaTay(thua.tay.P, { c: [66, -28 + 4 * S(ta * 7)], k: 0.5, dai: 50, nghi: false }, co1)
        // Con thắng: đấm một cái rồi nhún nhún chờ.
        const dam = khoang(ta, T0 - 0.09, T0 + 0.2, 0.09), nh = Math.abs(S(ta * 6)) * khoang(ta, 1.7, 5.6, 0.3); thang.dy -= 6 * nh + 14 * Math.abs(S((ta - 5.9) * 5)) * khoang(ta, 5.9, 9.2, 0.3); thang.rot += -9 * dam + 7 * xung(ta, 0.6, T0); for (const t of ['T', 'P']) thang.tay[t] = phaTay(phaTay(thang.tay[t], { c: [phia(t) * 36, -50 - 4 * nh], k: 1.2, dai: 54, nghi: false }, khoang(ta, 0.2, 5.9, 0.25)), { c: [phia(t) * 37, -98], k: 1, dai: 68, nghi: false }, khoang(ta, 5.8, 10.5, 0.25)); tayToi(vai, the, 'thang', 'T', diem(vai, the, 'thua', [30, -66]), dam, { k: 0.3 })
        // Trọng tài cúi xuống đếm, mỗi tiếng chém tay một cái.
        const cui = khoang(ta, 2.1, 5.8, 0.35); tt.rot -= 7 * cui; tt.q += 0.05 * cui; tt.gy = tron(tt.gy, 0.8, cui); let ch = 0; for (const a of this.DEM) { ch += khoang(ta, a - 0.32, a + 0.62, 0.16); tt.q += 0.09 * rung(ta, a, 22, 7) } tt.tay.T = phaTay(phaTay(tt.tay.T, { c: [-50, -46], k: 1, dai: 56, nghi: false }, cui), { c: [-54, -98], k: 0.8, dai: 66, chi: 1, nghi: false }, ch); tt.tay.P = phaTay(tt.tay.P, THE_TAY.hong(1), cui)
        const xong = khoang(ta, 5.85, 9, 0.3); for (const t of ['T', 'P']) tt.tay[t] = phaTay(tt.tay[t], { c: [phia(t) * (30 + 26 * Math.abs(S((ta - 5.9) * 5))), -52], k: 0.8, dai: 58, nghi: false }, xong * (ta < 7.6 ? 1 : 1 - muot((ta - 7.6) / 0.4)))
      },
      dung(x) {
        const s = el(x.sau, 'g'), t = el(x.truoc, 'g'), nd = nhayNguoi(x, 'thua', 2.3, 6.2), m = x.vai.thua.m
        return (ta, the, { hien }) => {
          nd(ta); const h = kep(hien), p = the.thua, K = m.raSan(p, [0, -100]), no1 = h * khoang(ta, 2.1, 9.5, 0.25), vong = (a) => [K[0] + 124 * C(a) * 0.55 - 20, K[1] - 14 + 150 * S(a)]
          let sau = '', tr = ''; for (let i = 0; i < 4; i++) { const a = ta * 3 + (i * PI) / 2, [X, Y] = vong(a), q = nay(no1) * (C(a) > 0 ? 1 : 0.84), z = `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(q * 0.9)}) rotate(${f(ta * 90)})">${mien(SAO5, VANG, vienGiay(9))}</g>`; if (C(a) > 0) tr += z; else sau += z }
          let d = DO_CANH.sanDau(h, ta, khoang(ta, 5.8, 9, 0.3)); this.DEM.forEach((a, i) => { const k = nay((ta - a) / 0.25) * (1 - muot((ta - (i < 2 ? a + 0.78 : 6.1)) / 0.2)); if (k > 0.02) d += G(180, 236, -5 + i * 5, k * (1 + 0.1 * rung(ta, a, 20, 6)), cham(0, 0, 116, M.trang) + so(0, 0, i + 1, 176, M.cham)) }); sua1(s, d + sau)
          const P = m.raSan(p, [30, -66]); sua1(t, tr + toe(...x.vai.thang.m.raSan(the.thang, the.thang.tay.T.c), (ta - this.DAM) / 0.34, { r: 60, d: 90, n: 9 }) + (ta < 2.9 ? bui(340, 984, (ta - 2.02) / 0.7, 2.2, 0, '#d9c9a8') + bui(590, 984, (ta - 2.02) / 0.7, 2, 1, '#d9c9a8') : ''))
        }
      },
    },
  })
  const SAO5 = goc(Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + (i * PI) / 5, r = i % 2 ? 15 : 34; return [r * C(a), r * S(a), 3] }))
  /** cotrang: lá cờ trắng xin thua nhô lên từ găng phải (cảnh 败). */
  DO_THEM.cotrang = () => [{ ten: 'co', lop: 'cam', thu: 2, tay: 'P', ve: `<g transform="translate(0 -14)">${vach('M0 14V-52', GO, 3.4)}<g class="la"></g></g>`, song(g, t) { const k = nay((t - 6.45) / 0.35) * (1 - muot((t - 9.2) / 0.25)); g.firstChild.setAttribute('transform', `rotate(${f(82 + 10 * S(t * 7))}) translate(0 -14) scale(${r2(Math.max(k, 0.001))})`); const w = (x) => f(3 * S(t * 8 - x)); g.querySelector('.la').innerHTML = mien(`M0-52Q12 ${-54 + +w(1)} 22 ${-52 + +w(2)}T44 ${-50 + +w(3)}V${-24 + +w(3)}Q32 ${-22 + +w(2)} 22 ${-25 + +w(2)}T0-26Z`, M.trang, vienGiay(2.6)) } }]

  /* ================= Vòng người: đi quanh một thứ ở giữa (庆 围) ================= */
  /** Đặt các vai lên một vòng bầu dục nhìn chếch. V = { x, y, rx, ry, co: chênh lệch cỡ trước sau }. goc0: góc của người đầu (90 độ là gần ta nhất), xoay: đã đi được bao nhiêu radian. Gọi trong sua(). */
  const datVong = (vai, the, ten, V, goc0, xoay) => ten.map((k, i) => { const a = goc0 + xoay + (i * 2 * PI) / ten.length, m = vai[k].m; m.s0 ??= m.s; m.x = V.x + V.rx * C(a); m.y = V.y + V.ry * S(a); m.s = m.s0 * (1 + V.co * S(a)); return a })
  /** Xếp trước sau cho cả người lẫn đồ: L = [[nhóm SVG, y], …]. */
  const xepSau = (x, L) => { L.forEach((q, i) => (q[0].x1 ??= i)); L.sort((a, b) => a[1] - b[1]); const s = L.map((q) => q[0].x1).join(); if (x.xepCu === s) return; x.xepCu = s; const cha = x.vai[Object.keys(x.vai)[0]].m.g.parentNode; for (const q of L) cha.append(q[0]) }
  /** Hai cánh tay nối nhau từ vai người A sang vai người B, chụm ở giữa. a, b: góc trên vòng. cao: vai cao bao nhiêu, ha: chỗ nắm trũng xuống. */
  const noiTay = (vai, the, A, B, a, b, k, cao = -40, ha = 17) => {
    if (k <= 0.02) return ''; const dx = C(b) - C(a), l = Math.hypot(dx, S(b) - S(a)) || 1, u = dx / l, m = vai[A].m, n = vai[B].m, P = m.raSan(the[A], [20 * u, cao]), Q = n.raSan(the[B], [-20 * u, cao]), H = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2 + (ha * (m.s + n.s)) / 2]
    const tua = (P, s, z) => { const c = qua([P[0] + 6 * z, P[1] + 30], H, k), b = [(P[0] + c[0]) / 2, Math.max(P[1], c[1]) + 5 * s]; return [khucTua(P, b, c, (t) => rongTay(4, 3, 2.2)(t) * s), khucTua(P, b, c, (t) => rongTay(4, 3, 2.2)(t) * s, 0.35, 1)] }, X = tua(P, m.s, u), Y = tua(Q, n.s, -u)
    return [X, Y].map((q) => `<path d="${q[1]}" stroke="var(--giay)" stroke-width="13" stroke-linejoin="round" fill="none"/>`).join('') + [X, Y].map((q) => `<path d="${q[0]}" fill="#1d1a16"/>`).join('')
  }
  Object.assign(DO_THEM, {
    /** aotron cham: áo một màu không cổ, nhìn trước hay nhìn sau đều đúng (người quay lưng, đi vòng tròn). */
    aotron: (k, mau = 'cham') => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-42, M[mau] ?? mau) }],
  })

  /* ================= 庆: bọt phun, cả đội nhảy quanh cúp ================= */
  const CHO24 = [[210, 930], [386, 968], [638, 968], [814, 930]]
  const NO_CHAI = 1.85, VQ = { x: 512, y: 796, rx: 306, ry: 122, co: 0.13 }, DOI = ['a', 'b', 'c', 'd'], BOT = '#fff8e6'
  /** Chai có ga, miệng chai ở (0, -96), tay cầm ở (0, 0). */
  const CHAI = mien(goc([[-19, -36, 10], [-9, -58, 6], [-8, -90, 2], [8, -90, 2], [9, -58, 6], [19, -36, 10], [19, 40, 6], [-19, 40, 6]]), M.luc, vienGiay(8)) + hop(-19, -18, 19, 18, 2, M.kem) + hop(-10, -92, 10, -70, 3, VANG)
  Object.assign(CANH, {
    庆: {
      lon: 2.5, dat: 930, D: 9.8, vai: { ...Object.fromEntries(DOI.map((k, i) => [k, { ai: 'mucdua', x: CHO24[i][0], y: CHO24[i][1], them: ['aomau cham', `mieng -47:1.1 ${[1.9, 2.0, 1.95, 2.05][i]} hato 3 cuoito 9.3 0`] }])), cup: { ai: 'cupvang', x: 512, y: 568, lon: 1.36 } },
      dien: ['0.6 a nhin phai', '0.8 a mat chat 1.05', '0.7 b nhin a', '0.7 c nhin a', '0.7 d nhin a', '0.9 cup nhin trai', '1.85 b mat tron 0.5', '1.85 c mat tron 0.5', '1.85 d mat tron 0.5', '1.9 cup mat tron 0.5', '2.35 b nhin cup', '2.35 c nhin cup', '2.35 d nhin cup', '2 a mat vui 7.2', '2.9 b mat vui 6.3', '2.9 c mat vui 6.3', '2.95 d mat vui 6.3', '2.5 cup nhin ta', '2.6 cup mat vui 6.4'],
      noi: (t) => khoang(t, 2.5, 9.2, 0.3),
      sua(the, ta, vai) {
        const nhay1 = khoang(ta, 2.2, 9.1, 0.3), lac = khoang(ta, 0.8, NO_CHAI, 0.12), vong = khoang(ta, 2.6, 9.0, 0.5), an = (p, t) => { p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 14, -38], k: 0.1, dai: 1, nghi: false }, this.noi(ta)) }
        DOI.forEach((k, i) => {
          const p = the[k], m = vai[k].m, pha = (ta - 2.6) * 2.5, n = Math.abs(S((ta - 2.2) * 5.2 + (i % 2) * 1.5))
          // Cả đội đi vòng: cùng lượn ngang một nhịp, con trước con sau nhấp nhô lệch nhau.
          m.x = CHO24[i][0] + 34 * S(pha) * vong; m.y = CHO24[i][1] + 16 * C(pha + i * 1.6) * vong
          p.dy -= 22 * n * nhay1; p.q += (0.09 * (1 - n) - 0.04 * n) * nhay1; p.bong = n * nhay1 * 0.7; p.rot += 4 * S((ta - 2.2) * 5.2 + i) * nhay1; p.nhinRot *= 0.3; p.gx *= 1 - nhay1
        })
        const a = the.a, w = S(ta * 44); a.rot += 5 * w * lac; a.q += 0.05 * Math.abs(w) * lac
        a.tay.T = phaTay(a.tay.T, { c: [-46 + 4 * w * lac, -74 + 14 * w * lac], k: 0.9, dai: 54, nghi: false }, khoang(ta, 0.4, 9.4, 0.3)); an(a, 'P')
        for (const k of ['b', 'c']) { an(the[k], 'T'); an(the[k], 'P') }
        an(the.d, 'T'); the.d.tay.P = phaTay(the.d.tay.P, { c: [44 + 4 * S(ta * 9), -86], k: 0.8, dai: 62, nghi: false }, khoang(ta, 2.4, 9.3, 0.3))
        the.cup.dy -= 4 * Math.abs(S((ta - 2.2) * 5.2 + 0.8)) * nhay1; the.cup.nhinRot *= 0.4
      },
      dung(x) {
        const s = el(x.sau, 'g'), giay = el(x.sau, 'g'), t = el(x.truoc, 'g'), noi = [0, 1, 2].map(() => el(null, 'g')), chai = el(null, 'g')
        // Bục cúp đứng giữa, cao hơn đầu cả đội.
        const buc = E(512, 938, 210, 22, '#bfa983') + hop(350, 878, 674, 936, 10, '#a8703c') + hop(402, 604, 622, 884, 6, '#c98d56') + hop(360, 564, 664, 610, 10, '#a8703c') + so(512, 746, 1, 150, '#fff3c4')
        return (ta, the, { hien }) => {
          const h = kep(hien), v = x.vai, m = v.a.m, H = m.raSan(the.a, the.a.tay.T.c), g = -10 + 12 * S(ta * 30) * khoang(ta, 0.8, NO_CHAI, 0.1) + 5 * S(ta * 9) * khoang(ta, 2, 9, 0.3), a = (g * PI) / 180, z = 0.95, R = [H[0] + S(a) * 96 * z, H[1] - C(a) * 96 * z]
          sua1(s, mo(h, E(512, 944, 470, 66, '#d6c7a4') + buc))
          sua1(giay, ta > 2.4 ? mo(h, hoaGiay(ta, { kieu: 'roi', t0: 2.4, t1: 8.6, n: 18, dat: 940 })) : '')
          const CAP = [[0, 1], [1, 2], [2, 3]]; CAP.forEach(([i, j], n) => sua1(noi[n], noiTay(v, the, DOI[i], DOI[j], PI, 0, this.noi(ta), -40, 6)))
          sua1(chai, G(H[0], H[1], g, z * nay(hien), CHAI))
          xepSau(x, [...DOI.map((k) => [v[k].m.g, v[k].m.y]), [v.cup.m.g, 0], ...CAP.map(([i, j], n) => [noi[n], Math.max(v[DOI[i]].m.y, v[DOI[j]].m.y) + 0.4]), [chai, m.y + 0.5]])
          // Bọt: phụt thành vòi, toé sang bên trái, không che cúp.
          let d = ''; const dam = khoang(ta, NO_CHAI, 9.2, 0.12)
          if (dam > 0.02) for (let i = 0; i < 34; i++) { const T = 1.1, u = ((ta - NO_CHAI) / T + i / 34) % 1, t0 = ta - u * T; if (t0 < NO_CHAI || t0 > 9) continue; const q = u * T, k = ((i * 7) % 19) / 9.5 - 1, X = R[0] + (k * 170 + 20) * q, Y = R[1] - (1120 - 280 * Math.abs(k)) * q + 960 * q * q; if (X > 40 && X < 322 && Y > 40) d += cham(f(X), f(Y), f((15 + ((i * 5) % 4) * 6) * kep(u / 0.12 + 0.35) * kep((1 - u) / 0.25)), i % 4 ? BOT : '#f7e3a6', 'stroke="#d9b96a" stroke-width="3"') }
          if (dam > 0.02) { const l = 150 * dam, w = 14 * S(ta * 21), tia = `M${f(R[0])} ${f(R[1])}Q${f(R[0] - 6 + w)} ${f(R[1] - l * 0.6)} ${f(R[0] + 14)} ${f(R[1] - l)}M${f(R[0])} ${f(R[1])}Q${f(R[0] - 30 - w)} ${f(R[1] - l * 0.5)} ${f(R[0] - 46)} ${f(R[1] - l * 0.82)}M${f(R[0])} ${f(R[1])}Q${f(R[0] + 36 + w)} ${f(R[1] - l * 0.5)} ${f(R[0] + 68)} ${f(R[1] - l * 0.7)}`; d = vach(tia, '#d9b96a', 26) + vach(tia, BOT, 18) + d }
          d += toe(R[0], R[1] - 8, (ta - NO_CHAI) / 0.32, { r: 30, d: 60, n: 9, w: 12 })
          for (const [a_, X, Y, r] of [[3.0, 300, 320, 40], [3.8, 744, 270, 46], [5.2, 724, 460, 34], [6.4, 300, 470, 38], [7.6, 740, 340, 42]]) { const z1 = xung(ta, a_, a_ + 0.8); if (z1) d += sao(X, Y, r * z1, VANG) }
          sua1(t, mo(h, d))
        }
      },
    },
  })

  /* ================= 玩: bập bênh ================= */
  const BB = { x: 512, y: 796, l: 392, g: 11.5 }, NHIP_B = 1.2, T0_B = 1.0
  const nghiengB = (t) => { const u = kep(t - T0_B, 0, NHIP_B * 6) / NHIP_B, i = Math.floor(u), v = u - i, w = muot(kep((v - 0.12) / 0.8)); return (i % 2 ? 1 - 2 * w : -1 + 2 * w) * BB.g }
  Object.assign(CANH, {
    玩: {
      lon: 5.5, dat: 860, D: 9, vai: { trai: { ai: 'emtrai', x: 200, them: ['mieng -34:1.3 1 cuoito 8.4 0'] }, gai: { ai: 'emgai', x: 824, them: ['mieng -33:1.3 1 cuoito 8.4 0'] }, chim: { ai: 'conchim', x: 520, y: 770, lon: 0.2, rieng: 1 } },
      dien: ['0.5 trai nhin gai', '0.7 gai nhin trai', '1.2 trai mat vui 1.7', '1.35 gai mat vui 2.7', '3 trai mat hoang 0.32', '3.3 trai mat vui 5', '4.15 gai mat hoang 0.32', '4.45 gai mat vui 4'],
      sua(the, ta, vai) {
        const g = nghiengB(ta), a = (g * PI) / 180, u = (ta - T0_B) / NHIP_B, i = Math.floor(u), v = u - i, chay1 = ta > T0_B && u < 6.05
        for (const [k, s] of [['trai', -1], ['gai', 1]]) {
          const p = the[k], m = vai[k].m, l = s * 268; m.x = BB.x + C(a) * l + S(a) * 20; m.y = BB.y + S(a) * l - C(a) * 20 + 34; p.dat = 0; p.rot += g * 0.8; p.nhinRot *= 0.3
          // Vừa tới đỉnh thì nảy khỏi ghế, vừa chạm đất thì lún xuống rồi đạp lên.
          const duoi = i % 2 ? s > 0 : s < 0, t0 = T0_B + i * NHIP_B; if (chay1 && i > 0) { if (duoi) p.q += 0.17 * rung(ta, t0 - 0.05, 15, 6); else p.dy -= (i >= 2 ? 15 : 9) * xung(ta, t0 - 0.06, t0 + 0.36) } if (duoi && chay1) p.q += 0.09 * xung(v, 0, 0.2)
          p.chan = (j, c) => [c[0] * 1.15 + 3 * S(ta * 5 + j) * (duoi ? 0.3 : 1), c[1] + (duoi ? 1 : 5)]
          const cao = kep((-s * g) / BB.g) * khoang(ta, 1.6, 8.4, 0.3), N = [BB.x + C(a) * s * 176 + S(a) * 78, BB.y + S(a) * s * 176 - C(a) * 78]; tayToi(vai, the, k, s < 0 ? 'P' : 'T', N, khoang(ta, 0.3, 8.8, 0.25), { k: 0.8 }); const t = s < 0 ? 'T' : 'P'; p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 37, -24], k: 0.9, dai: 46, nghi: false }, khoang(ta, 0.3, 8.8, 0.3)); p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 46, -78 - 5 * S(ta * 14)], k: 0.9, dai: 58, nghi: false }, cao)
        }
        const c = the.chim; c.hien = nay((ta - 0.7) / 0.35) * nay((8.7 - ta) / 0.3); c.dat = 0; c.rot = g * 0.9; c.gx = g / 14; c.dy -= 3 * Math.abs(rung(ta, T0_B + Math.max(1, i) * NHIP_B, 16, 6)); c.nhinRot = 0; if (ta > 5.8 && ta < 7.6) c.mat = 'ngu'
      },
      dung(x) {
        const s = el(x.sau, 'g'), t = el(x.truoc, 'g'), q = x.vai.gai.m.mon.find((e) => e.lop === 'cam'); if (q) q.sang = () => 0
        return (ta, the, { hien }) => {
          const h = kep(hien), g = nghiengB(ta), z = nay(hien), i = Math.floor((ta - T0_B) / NHIP_B), t0 = T0_B + i * NHIP_B
          let co = ''; for (let j = 0; j < 6; j++) co += `M${70 + j * 178} ${962 + (j % 2) * 26}l-10-26m10 26l2-32m-2 32l14-24`
          sua1(s, mo(h, hop(-20, 868, 1044, 1064, 0, CO) + vach(co, CO_DAM, 6)) + G(BB.x, 922, 0, z, E(0, 2, 120, 14, '#8ba673') + mien(goc([[-84, 0, 8], [-30, -118, 10], [30, -118, 10], [84, 0, 8]]), '#d0703a') + vach('M-34-46H34', '#a94f22', 9)))
          const tay = (X) => vach(`M${X} -14V-74M${X - 22} -76H${X + 22}`, VANG, 13)
          let d = G(BB.x, BB.y, g, z, tay(-176) + tay(176) + hop(-BB.l, -15, BB.l, 15, 13, '#4f9a90', vienGiay(8)) + vach(`M${-BB.l + 26} -5H${BB.l - 26}`, '#7cc0b4', 6) + cham(0, 0, 13, VANG))
          if (i > 0 && i < 7) { const e = i % 2 ? 1 : -1, X = BB.x + e * 372; d += bui(X, 896, (ta - t0 + 0.05) / 0.5, 1.4, 0, '#e2ecd2') } sua1(t, d)
        }
      },
    },
  })

  /* ================= 舞: một con mực, hai dải lụa, nền trống ================= */
  const LUA_N = 46, LUA_DO = M.son, LUA_TOI = '#9a2a22'
  Object.assign(CANH, {
    舞: {
      lon: 4.7, dat: 916, D: 10.4, vai: { muc: { ai: 'muctinh', x: 512, them: ['maHong 1.4 9.8', 'mieng -37:1.05 1.6 cuoi 9.8 0'] } },
      dien: ['0.6 muc nhin phai', '1.2 muc mat ngu 2.9', '6.7 muc mat ngu 1.2', '7.9 muc nhin ta', '8.1 muc mat vui 1.7'],
      /** Quãng đường tay đã múa, chậm dần rồi dừng hẳn ở thế cuối. */
      s: (t) => { const u = Math.max(0, t - 0.9), D1 = 7.2; return 2.55 * (u < 0.6 ? (u * u) / 1.2 : u < D1 ? u - 0.3 : D1 - 0.3 + 0.75 * (1 - Math.exp(-(u - D1) / 0.75))) },
      wB: (t) => khoang(t, 4.0, 6.5, 0.6), wC: (t) => muot((t - 6.1) / 0.8),
      /** Một điểm trên dải lụa: v = -1 tay trái, 1 tay phải; j từ 0 (bàn tay) tới 1 (đuôi lụa). Trả về [x, y, sâu]. */
      lua(t, v, j) {
        const tr = t - j * 0.42, s = this.s(t), l = s - j * 4.3, wB = this.wB(tr), wC = this.wC(tr), song = 13 * j * S(j * 9 - t * 4.2 + v)
        // A: mỗi tay vẽ những vòng cong ở bên mình
        const no1 = 1 + 0.3 * j; let x = 512 + v * (246 + 118 * S(l + (v < 0 ? 0.6 : 0)) * no1 + 30 * j), y = 520 + 205 * C(l + (v < 0 ? 0.6 : 0)) * no1 - 40 * S(l * 0.5)
        // B: xoay người, lụa cuốn thành lò xo quanh thân
        if (wB > 0) { const a = s * 1.75 + (v < 0 ? PI : 0) - j * 7.4, r = 104 + 236 * Math.sqrt(j), X = 512 + r * C(a), Y = 292 + 540 * j + (26 + 44 * j) * S(a); x = tron(x, X, wB); y = tron(y, Y, wB) }
        // C: hai dải khép lại thành một vòng tròn lớn, người ở giữa
        if (wC > 0) { const a = s + 1.25 + (v < 0 ? PI : 0) - j * 3.5, r = tron(300, 398, j), X = 512 + r * C(a), Y = 508 + r * 0.98 * S(a); x = tron(x, X, wC); y = tron(y, Y, wC) }
        return [x + song, y + song * 0.6, wB > 0.5 ? S(s * 1.75 + (v < 0 ? PI : 0) - j * 7.4) : -1]
      },
      sua(the, ta, vai) {
        const p = the.muc, z = khoang(ta, 0.45, 10, 0.4), s = this.s(ta), wB = this.wB(ta), wC = this.wC(ta), nh = khoang(ta, 1, 8.4, 0.5)
        p.nhinRot = 0; p.rot += 6 * S(s - 0.6) * nh * (1 - wB); p.dx += 5 * S(s - 0.6) * nh * (1 - wB); p.q -= 0.05 * nh + 0.035 * wB - 0.03 * S(s * 2) * nh; p.dy -= 6 * wB + 4 * wC * khoang(ta, 6, 8.4, 0.4); p.bong = 0.35 * wB
        for (const [t, v] of [['T', -1], ['P', 1]]) { const [X, Y] = this.lua(ta, v, 0); tayToi(vai, the, 'muc', t, [X, Y], z, { k: 0.75, dai: 62 }) }
        const c0 = 0.6 * S(s * 1.75); p.chan = (i, [a, b]) => [a * (1 - 0.35 * wB) + 3 * c0 * wB, b]
      },
      dung(x) {
        const s = el(x.sau, 'g'), t = el(x.truoc, 'g'), m = x.vai.muc.m
        const daiLua = (P, truoc, day) => { // dải lụa lật mặt sáng, mặt tối
          let A = '', B = ''; const n = P.length - 1
          for (let i = 0; i < n; i++) { if (P[i][2] > 0 !== truoc) continue; const c = [i, i + 1].map((k) => { const a = P[Math.max(0, k - 1)], b = P[Math.min(n, k + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = day * P[k][3]; return [P[k][0] - ((b[1] - a[1]) / h) * w, P[k][1] + ((b[0] - a[0]) / h) * w, P[k][0] + ((b[1] - a[1]) / h) * w, P[k][1] - ((b[0] - a[0]) / h) * w] }), q = `M${f(c[0][0])} ${f(c[0][1])}L${f(c[1][0])} ${f(c[1][1])}L${f(c[1][2])} ${f(c[1][3])}L${f(c[0][2])} ${f(c[0][3])}Z`; if (P[i][4] > 0) A += q; else B += q }
          return (B && mien(B, LUA_TOI, `stroke="${LUA_TOI}" stroke-width="3" stroke-linejoin="round"`)) + (A && mien(A, LUA_DO, `stroke="${LUA_DO}" stroke-width="3" stroke-linejoin="round"`))
        }
        return (ta, the) => {
          const k = muot((ta - 0.5) / 1.3) * muot((10.1 - ta) / 0.5); const go = 360 * 3 * muot((ta - 3.9) / 2.7), ro = C((go * PI) / 180) > 0.75 ? '' : 'hidden'; quayNguoi(m, go); for (const e of m.mon) e.g.style.visibility = ro; let a = '', b = ''
          if (k > 0.02) for (const v of [-1, 1]) { const T = m.raSan(the.muc, the.muc.tay[v < 0 ? 'T' : 'P'].c), P0 = this.lua(ta, v, 0), le = [T[0] - P0[0], T[1] - P0[1]], P = Array.from({ length: LUA_N + 1 }, (_, i) => { const j = i / LUA_N, q = this.lua(ta, v, j * k), g = (1 - j) ** 6, c = C(j * 7.5 - ta * 2.1 + v); return [q[0] + le[0] * g, q[1] + le[1] * g, q[2], tron(0.5, 1, Math.abs(c)) * tron(0.45, 1, kep(j * 9)) * tron(1, 0.62, j), c + 0.55] }); a += daiLua(P, false, 24); b += daiLua(P, true, 24) }
          sua1(s, a); sua1(t, b)
        }
      },
    },
  })

  /* ================= 演: ảo thuật lôi thỏ ================= */
  const KEO_T = [[1.2, 330], [2.05, 760], [2.85, 1230], [3.6, 1900]], RA_THO = 5.0, MUX = 716, MUY = 590
  const taiDai = (t) => KEO_T.reduce((s, [a, L], i) => s + (L - (KEO_T[i - 1]?.[1] ?? 0)) * nay((t - a) / 0.42), 0)
  /** Mũ ảo thuật lộn ngược: lòng mũ (vẽ sau thỏ) và thân mũ (vẽ trước thỏ). */
  const MU_SAU = E(0, 0, 92, 21, '#3a342b', vienGiay(8)), MU_TRUOC = mien('M-68 4Q0 26 68 4L56 124Q0 140-56 124Z', '#2b2620', vienGiay(8)) + mien('M-65 24Q0 46 65 24L62.500 52Q0 73-62.500 52Z', '#8a4a7c') + `<path d="M-92 0A92 21 0 0 0 92 0" fill="none" stroke="#4a4338" stroke-width="13" stroke-linecap="round"/>`
  Object.assign(CANH, {
    演: {
      lon: 4.35, dat: 838, D: 10.4, vai: { muc: { ai: 'muctinh', x: 372, them: ['aochoang', 'mieng -34:1.1 1.35 cuoi 2.1 hau 5 hato 5.8 cuoito 9.9 0', 'mohoi 2.9 5 ban'] } },
      dien: ['0.6 muc nhin phai', '1.3 muc nhin len', '1.75 muc nhin phai', '2.15 muc mat hoang 0.8', '2.95 muc mat hoang 0.65', '3.6 muc mat chat 0.75', '4.4 muc mat hoang 0.35', '4.75 muc mat chat 0.4', '5.15 muc mat tron 0.5', '5.8 muc nhin ta', '5.9 muc mat vui 3.7'],
      sua(the, ta, vai) {
        const p = the.muc; p.nhinRot *= 0.4; let giat = 0, K = [MUX, MUY - 26]
        // Mỗi lần kéo: tay thọc xuống miệng mũ, rồi giật vọt lên.
        let gan = 0; for (const a of [...KEO_T.map(([a]) => a), RA_THO]) { const v = khoang(ta, a - 0.32, a + 0.46, 0.16); if (v > gan) { gan = v; const u = nay((ta - a) / 0.32); K = [tron(MUX - 8, MUX - 40, u), tron(MUY - 28, 318, u)] } giat += xung(ta, a - 0.02, a + 0.42) }
        const giu = khoang(ta, 0.85, 5.7, 0.25); tayToi(vai, the, 'muc', 'P', qua([MUX - 14, 420], K, gan), giu, { k: 0.7, dai: 66, tr: 1 }); p.rot += -9 * kep(giat) + 5 * khoang(ta, 0.9, 5, 0.2) * (1 - kep(giat)); p.q -= 0.05 * kep(giat) - 0.06 * xung(ta, RA_THO - 0.4, RA_THO)
        p.tay.T = phaTay(p.tay.T, { c: [-52, -40], k: 0.9 }, khoang(ta, 0.8, 5.4, 0.3)); const tada = khoang(ta, 5.7, 9.9, 0.3); p.tay.P = phaTay(p.tay.P, { c: [55, -58 + 3 * S(ta * 4)], k: 0.6, dai: 56, nghi: false }, tada); p.tay.T = phaTay(p.tay.T, { c: [-53, -74 + 4 * S(ta * 4)], k: 0.8, dai: 60, nghi: false }, tada)
        const cui = khoang(ta, 7.4, 8.7, 0.4); p.rot += 17 * cui; p.dy -= 9 * xung(ta, 5.7, 6.1); const g = (p.rot * PI) / 180; if (cui > 0) p.chan = (i, [a, b]) => [a * C(g) + b * S(g), b * C(g) - a * S(g)]
      },
      dung(x) {
        const s = el(x.sau, 'g'), t = el(x.truoc, 'g'), DAU7 = Array.from({ length: 6 }, (_, i) => mantle({ seed: 60 + i * 3, w: 1, h: 0.94 })), GIOI = ['#5a8fb8', '#dda033', '#5b8a4c', '#d4607f', '#3b8279', '#d0703a']
        const rem = (e) => G(e < 0 ? 0 : 1024, 0, 0, 1, `<g transform="scale(${e < 0 ? 1 : -1} 1)">${mien('M-20-20H176C168 180 150 330 86 470C70 560 74 720 92 850H-20Z', '#a5352b')}${vach('M52-10C52 180 44 320 20 470M112-10C108 170 92 320 52 462M34 520C36 640 40 740 48 842', '#7f2820', 9)}${mien(goc([[-20, 452, 2], [96, 444, 8], [94, 486, 8], [-20, 494, 2]]), VANG)}</g>`)
        const mui = Array.from({ length: 8 }, (_, i) => `Q${f(1044 - (i + 0.5) * 133)} 150 ${f(1044 - (i + 1) * 133)} 74`).join(''), dien1 = mien(`M-20-20H1044V74${mui}Z`, '#8c2a22') + vach('M1044 74' + mui, VANG, 9)
        return (ta, the, { hien }) => {
          const h = kep(hien), L = taiDai(ta), ra1 = nay((ta - RA_THO) / 0.4), ru = 9 * KEO_T.reduce((q, [a]) => q + rung(ta, a + 0.1, 22, 5), 0), Oy = MUY - 6 - 104 * ra1, vo = khoang(ta, 5.4, 9.7, 0.3), z = nay(hien), an = khoang(ta, 0, 10.2, 0.2)
          let d = hop(-20, -20, 1044, 1064, 0, '#6d5570') + hop(-20, 772, 1044, 1064, 0, '#b98552') + vach('M-20 806H1044M-20 846H1044', '#a37142', 5) + mo(0.36, mien('M452-20H572L1000 850H60Z', '#fbe9b4')) + mo(0.6, E(530, 846, 440, 56, '#f3d596')) + rem(-1) + rem(1) + dien1
          sua1(s, mo(h, d) + G(MUX, 838, 0, z, E(0, 2, 110, 13, '#97683c') + vach('M-52-20L-66 0M52-20L66 0M0-116V-14M-52-18H52', M.nau, 13) + E(0, -120, 128, 20, M.cham, vienGiay(8)) + mien('M-128-120Q-126-70-116-58Q-98-74-82-52Q-62-72-42-48Q-20-70 0-48Q20-70 42-48Q62-72 82-52Q98-74 116-58Q126-70 128-120Q0-88-128-120Z', M.cham)))
          d = ''
          // Đôi tai: chui khỏi mũ, vắt qua đầu mực, thõng xuống rồi dồn đống dưới sàn.
          const tai = (e) => { const o = e * 19, w = 6 * S(ta * 2.4 + e); return `M${f(MUX + o)} ${f(Oy)}C${f(MUX + o)} ${f(Math.min(430, Oy - 40))} ${f(690 + o + ru)} ${f(252 - o * 0.6 + ru)} ${f(560 + ru)} ${f(220 - o)}C420 ${f(188 - o - ru * 0.6)} ${f(190 + o * 0.4)} ${f(226 - o * 0.9)} ${f(140 + o + w)} 420C${f(112 + o + w)} 560 ${f(128 + o - w)} 700 ${f(134 + o)} ${f(812 + o * 0.5)}C${f(150 + o)} ${f(880 + o * 0.5)} 300 ${f(884 + o * 0.7)} 312 ${f(846 + o * 0.7)}C318 ${f(808 + o * 0.7)} 150 ${f(806 + o * 0.7)} 160 ${f(766 + o * 0.6)}` }
          if (L > 6) for (const e of [-1, 1]) { const D1 = tai(e), net = (l) => `stroke-dasharray="${f(Math.max(0.1, l))} 9999" stroke-linecap="round" fill="none"`; d += `<path d="${D1}" stroke="var(--giay)" stroke-width="43" ${net(L)}/><path d="${D1}" stroke="#fffdf6" stroke-width="34" ${net(L)}/><path d="${D1}" stroke="#f0a9b4" stroke-width="13" ${net(L - 8)}/>` }
          if (ra1 > 0.02) { const mt = ta > 5.9 && ta < 9 ? vach('M-32-2q9-13 18 0M14-2q9-13 18 0', M.muc, 6) : cham(-22, -4, 8.5, M.muc) + cham(22, -4, 8.5, M.muc); d += G(MUX, Oy + 40, 4 * S(ta * 5) * vo, 1, mien(outline([[-44, 40], [-34, 96], [34, 96], [44, 40], [0, 20]]), M.trang) + mien(outline([[0, -52], [46, -38], [60, 6], [42, 42], [0, 52], [-42, 42], [-60, 6], [-46, -38]]), M.trang, vienGiay(8)) + mt + cham(-40, 17, 10, '#f6d5d6') + cham(40, 17, 10, '#f6d5d6') + hop(-7, 21, 7, 35, 3, '#e9dfcc') + mien('M-9 8H9L0 18Z', M.hong)) }
          const tuaVo = (X, Y, e, o, Ty) => `<path d="${khucTua([X + e * 34, Y - 96], [X + e * 84, Y - 170], [X + e * o, Ty], (q) => rongTay(4.1, 3, 2.6)(q) * 2.5)}" fill="#1d1a16" stroke="#c9b2c4" stroke-width="7" paint-order="stroke" stroke-linejoin="round"/>`
          sua1(t, G(MUX, MUY - 2, 0, z, MU_SAU) + mo(an, d) + G(MUX, MUY + 2 + 5 * kep(Math.abs(ru) / 9), 0.4 * ru, z, MU_TRUOC) + (ra1 > 0.02 ? mo(kep(ra1 * 2) * an, E(MUX - 44, MUY + 8, 19, 15, M.trang, vienGiay(7)) + E(MUX + 44, MUY + 8, 19, 15, M.trang, vienGiay(7))) : '')
            + toe(MUX, MUY - 80, (ta - RA_THO) / 0.42, { r: 100, d: 110, n: 12, w: 13 }) + [0, 1, 2, 3, 4].map((i) => { const u = (ta - RA_THO - 0.1 - i * 0.18) / 0.8; return u > 0 && u < 1 ? sao(MUX + [-150, 140, -96, 176, 60][i], MUY - [150, 180, 250, 60, 270][i], 34 * S(u * PI), i % 2 ? M.trang : VANG) : '' }).join('')
            // Khán giả vỗ tay
            + mo(h, DAU7.map((D2, i) => { const X = 78 + i * 174, n = Math.abs(S(ta * 11 + i * 0.8)), Y = 1122 - 14 * n * vo + 130 * (1 - h) - 40 * xung(ta, RA_THO, RA_THO + 0.6), Ty = Y - 268 - 6 * n, o = vo * (6 + 20 * n); return `<path transform="translate(${f(X)} ${f(Y)}) scale(1.55)" d="${D2}" fill="#1d1a16" stroke="#c9b2c4" stroke-width="4.500" paint-order="stroke"/>` + mien(`M${X - 48} ${f(Y - 70)}Q${X} ${f(Y - 58)} ${X + 48} ${f(Y - 70)}V${f(Y)}H${X - 48}Z`, GIOI[i]) + mo(vo, tuaVo(X, Y, -1, o, Ty) + tuaVo(X, Y, 1, o, Ty) + (n < 0.3 ? toe(X, Ty - 14, 0.45, { r: 16, d: 24, n: 5, w: 8, g0: 200, g1: 340 }) : '')) }).join('')))
        }
      },
    },
  })

  /* ================= 扮: trước gương hoá thành chú hề ================= */
  const PHAN = [1.15, 1.6, 2.05], MUI_T = 3.45, TOC_T = 4.75, QUAY_T = 5.75, HE_TOC = '#e8852e', HE_TOC_DAM = '#c9641c'
  const BUP = [[-31, -70, 12], [31, -70, 12], [-37, -86, 13], [37, -86, 13], [-30, -102, 14], [30, -102, 14], [-14, -113, 14], [14, -113, 14], [0, -119, 13]]
  Object.assign(DO_THEM, {
    /** matHe 1.2 1.6 2: mặt phấn trắng của chú hề, mỗi mốc giờ dặm thêm một lớp, thêm hai vệt xanh quanh mắt. */
    matHe: (k, ...T) => [{ lop: 'ao', thu: 0, goc: [0, -47], ve: E(0, -47, 26, 23.5, M.trang), dong: (t) => { const u = T.reduce((s, a) => s + nay((t - a) / 0.22) / T.length, 0); return `translate(0 -47) scale(${r2(Math.max(0.001, u))}) translate(0 47)` } },
      { lop: 'mat', thu: 0, goc: [0, -52], theo: 1, duoiMat: 1, ve: [-13, 13.3].map((x) => mien(`M${x} -65L${x + 3.4} -57H${x - 3.4}ZM${x} -39L${x + 3} -46H${x - 3}Z`, M.lam)).join(''), sang: (t) => muot((t - T.at(-1) - 0.25) / 0.25) }],
    /** muiHe 3.4: cái mũi đỏ gắn "bóp" vào mặt ở giây ấy. */
    muiHe: (k, t0) => [{ lop: 'mat', thu: 0, theo: 1.1, goc: [0, -43], ve: cham(0, -43, 7.6, M.son) + cham(-2.6, -45.8, 1.9, '#f0a08c'), dong: (t) => { const u = nay((t - t0) / 0.2), g = 0.35 * rung(t, +t0 + 0.08, 24, 6); return `translate(0 -43) scale(${r2(Math.max(0.001, u * (1 + g)))} ${r2(Math.max(0.001, u * (1 - g)))}) translate(0 43)` } }],
    /** tocHe 4.7: bộ tóc giả xoăn màu cam, rơi xuống đầu ở giây ấy. */
    tocHe: (k, t0) => { const dong = (t) => { const u = kep((t - t0 + 0.3) / 0.3), g = 0.16 * rung(t, +t0, 20, 6); return `translate(0 ${f(-52 * (1 - u * u))}) translate(0 -92) scale(${r2(1 + g)} ${r2(1 - g)}) translate(0 92)` }, sang = (t) => (t > t0 - 0.3 ? 1 : 0); return [{ lop: 'sau', thu: 0, vien: 1, goc: [0, -90], ve: BUP.slice(0, 4).map(([x, y, r]) => cham(x * 1.06, y + 6, r, HE_TOC_DAM)).join(''), dong, sang }, { lop: 'truoc', thu: 0, vien: 1, goc: [0, -90], ve: mien('M-30-84C-32-112-14-124 0-124C14-124 32-112 30-84Q0-100-30-84Z', HE_TOC) + BUP.map(([x, y, r]) => cham(x, y, r, HE_TOC)).join('') + vach(BUP.map(([x, y]) => `M${x - 4} ${y + 1}q0-6 5-5q5 2 2 6`).join(''), HE_TOC_DAM, 2), dong, sang }] },
    /** coHe 5.7: cổ áo xếp nếp của chú hề. */
    coHe: (k, t0) => [{ lop: 'than', thu: 0, goc: [0, -24], ve: Array.from({ length: 7 }, (_, i) => cham((i - 3) * 10.5, -17 + 4 * C((i - 3) * 0.55), 7.6, i % 2 ? M.nghe : M.lam, vienGiay(1.6))).join(''), dong: (t) => `translate(0 -24) scale(${r2(Math.max(0.001, nay((t - t0) / 0.3)))}) translate(0 24)` }],
  })
  const GU = [232, 60, 792, 640], BAN_H = 648
  Object.assign(CANH, {
    扮: {
      lon: 4.5, dat: 984, D: 10, vai: {
        guong: { ai: 'muctinh', x: 512, y: 612, lon: 0.98, rieng: 1, them: ['matHe ' + PHAN.join(' '), 'muiHe ' + MUI_T, 'mieng -31:1.15 2.4 cuoi 3.45 hau 4 cuoi 4.9 cuoito 9 0', 'tocHe ' + TOC_T] },
        muc: { ai: 'muctinh', x: 512, them: ['matHe 5.8', 'muiHe 5.85', 'mieng -30:1.5 5.95 cuoito 9.6 0', 'tocHe ' + TOC_T, 'coHe 6.05'] } },
      dien: ['1.05 guong mat ngu 1.35', '2.5 guong nhin ta', '3.5 guong mat tron 0.5', '4.2 guong nhin len', '4.9 guong nhin ta', '5 guong mat vui 0.75', '6.3 muc mat vui 1.3', '8 muc mat vui 1.5'],
      quay: (t) => 180 * muot((t - 0.05) / 0.4) + 180 * muot((t - QUAY_T) / 0.5),
      sua(the, ta, vai) {
        const p = the.muc, g = the.guong, dam = PHAN.reduce((s, a) => s + xung(ta, a - 0.24, a + 0.2), 0), i = PHAN.findIndex((a) => ta < a + 0.2), ben = i === 1 ? -1 : 1, z = khoang(ta, 0.7, 2.5, 0.25)
        p.nhinRot = g.nhinRot = 0; p.rot += 4 * ben * dam * -0.6
        // Dặm phấn hai bên má, vơ cái mũi đỏ trên bàn gắn vào, rồi hai tay đội tóc.
        p.tay.P = phaTay(p.tay.P, { c: [tron(58, ben > 0 ? 34 : 6, kep(dam)), -56 + (ben > 0 ? 0 : 10) + 4 * dam], k: 1.1, dai: 62, nghi: false }, z)
        const lay = khoang(ta, 2.55, MUI_T + 0.15, 0.3), v = muot((ta - 3.05) / 0.36); p.tay.P = phaTay(p.tay.P, { c: [tron(64, 8, v), tron(-74, -46, v)], k: 1, dai: 64, nghi: false }, lay)
        const doi1 = khoang(ta, 4.0, TOC_T + 0.4, 0.3), ha = muot((ta - TOC_T + 0.3) / 0.3); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * tron(34, 38, ha), tron(-140, -92, ha)], k: 1, dai: 84, nghi: false }, doi1); p.q += 0.09 * rung(ta, TOC_T, 20, 6) + 0.05 * rung(ta, MUI_T, 22, 7)
        for (const t of ['T', 'P']) g.tay[t] = { ...p.tay[t], c: [...p.tay[t].c] }; g.q = p.q; g.rot = p.rot; g.hien = ta > 0.3 && ta < 9.7 ? 1 : 0; g.dat = 0; g.mo = khoang(ta, 0.32, 9.65, 0.25)
        // Quay phắt ra: thành chú hề!
        const u = xung(ta, QUAY_T - 0.05, QUAY_T + 0.55), ra = khoang(ta, QUAY_T + 0.4, 9.5, 0.3); p.q += 0.13 * xung(ta, QUAY_T - 0.3, QUAY_T) + 0.15 * rung(ta, QUAY_T + 0.5, 17, 5); p.dy -= 20 * u; p.dat = 0.999; for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 56, -62 - 9 * S(ta * 9 + (t === 'T' ? 0 : PI))], k: 0.9, dai: 60, nghi: false }, ra); p.rot += 5 * S((ta - 6.2) * 4.5) * ra
      },
      dung(x) {
        const s = el(x.sau, 'g'), t = el(x.truoc, 'g'), kinh1 = el(x.sau, 'g'), truoc = el(null, 'g'), a = x.vai.muc.m, b = x.vai.guong.m, [x0, y0, x1, y1] = GU; khuat(x, ['guong'], `M${x0} ${y0}H${x1}V${y1}H${x0}Z`); a.g.before(truoc)
        const DEN = [...[0, 1, 2, 3].map((i) => [x0 - 26, y0 + 60 + i * 152]), ...[0, 1, 2, 3].map((i) => [x1 + 26, y0 + 60 + i * 152]), ...[0, 1, 2, 3, 4].map((i) => [x0 + 60 + i * 110, y0 - 22])]
        return (ta, the, { hien }) => {
          const h = kep(hien), q = this.quay(ta), z = nay(hien); quayNguoi(a, q); quayNguoi(b, ta < QUAY_T ? 0 : q - 180)
          // Mắt trên mặt phấn trắng thì phải sẫm màu
          b.g.style.setProperty('--mat', ta > PHAN[1] - 0.03 && ta < 9.75 ? M.muc : '#fffdf6'); a.g.style.setProperty('--mat', ta > 5.86 && ta < 9.9 ? M.muc : '#fffdf6')
          for (const e of b.mon) if (e.lop === 'mat' || e.lop === 'ao') e.g.style.visibility = ta > QUAY_T + 0.22 ? 'hidden' : ''
          const nh = (i) => 0.75 + 0.25 * S(ta * 3 + i * 2.1)
          sua1(s, mo(h, hop(x0 - 52, y0 - 48, x1 + 52, y1 + 20, 30, '#a8553a', vienGiay(8)) + hop(x0, y0, x1, y1, 8, '#cfe0dd') + DEN.map(([X, Y], i) => cham(X, Y, 27, '#f6d488', `opacity="${r2(0.45 * nh(i))}"`) + cham(X, Y, 15, '#fff3d0')).join('')))
          sua1(kinh1, ''); let d = mo(h, vach(`M${x0 + 40} ${y0 + 150}L${x0 + 130} ${y0 + 40}M${x0 + 44} ${y0 + 220}L${x0 + 196} ${y0 + 34}`, M.trang, 12, 'opacity=".6"') + hop(96, BAN_H, 928, BAN_H + 46, 10, GO) + hop(130, BAN_H + 46, 894, 1064, 0, GO_DAM) + hop(166, BAN_H + 84, 330, BAN_H + 170, 8, '#92603a') + hop(694, BAN_H + 84, 858, BAN_H + 170, 8, '#92603a') + cham(248, BAN_H + 127, 10, VANG) + cham(776, BAN_H + 127, 10, VANG))
          // Trên bàn: hộp phấn, cái mũi đỏ, bộ tóc trên giá
          d += G(196, BAN_H, 0, z, hop(-46, -44, 46, 2, 8, M.hongNhat, vienGiay(7)) + E(0, -46, 42, 13, M.trang)); if (ta < 3.02) d += G(800, BAN_H, 0, z, hop(-26, -14, 26, 2, 5, M.cham, vienGiay(6)) + cham(0, -34, 26, M.son, vienGiay(6)) + cham(-9, -43, 6, '#f0a08c'))
          const nhacT = muot((ta - 4.05) / 0.35); if (ta < TOC_T - 0.3) { const R = a.raSan(the.muc, [0, -144]), P = qua([306, BAN_H - 96], R, nhacT), bupT = BUP.map(([X, Y, r]) => cham(X, Y + 92, r, HE_TOC)).join('') + cham(0, -4, 27, HE_TOC); d += (nhacT < 0.02 ? G(306, BAN_H, 0, z, vach('M0 0V-60M-26 0H26', '#5c301a', 11)) : '') + G(P[0], P[1] - 90 * S(nhacT * PI), 0, z * tron(2.6, a.s, nhacT), bupT) } sua1(truoc, d)
          // Phấn bay, bông phấn, cái mũi đang cầm
          d = ''; PHAN.forEach((t0, i) => { const [X, Y] = b.raSan(the.guong, [i === 1 ? -20 : 20, -50]); for (let j = 0; j < 7; j++) { const u = (ta - t0) / 0.75; if (u > 0 && u < 1) d += mo(0.9 * (1 - u), cham(f(X + C(j * 0.9) * 130 * Math.sqrt(u)), f(Y + S(j * 0.9) * 96 * Math.sqrt(u) - 20 * u), f(17 + 19 * u), M.trang)) } })
          const [HX, HY] = a.raSan(the.muc, the.muc.tay.P.c), kp = khoang(ta, 0.75, 2.45, 0.2); d += G(HX, HY, 0, kp, cham(0, -6, 34, M.hongNhat, vienGiay(7)) + cham(0, -12, 20, M.trang)); if (ta >= 3.02 && ta < MUI_T) d += cham(f(HX), f(HY - 8), 27, M.son, vienGiay(6)) + cham(f(HX - 9), f(HY - 17), 6, '#f0a08c')
          d += toe(...b.raSan(the.guong, [0, -43]), (ta - MUI_T) / 0.34, { r: 50, d: 60, n: 9, w: 11 }) + toe(...a.raSan(the.muc, [0, -52]), (ta - QUAY_T - 0.38) / 0.45, { r: 210, d: 120, n: 14, w: 15 }) + mo(h, hoaGiay(ta, { x: 512, y: 520, t0: QUAY_T + 0.35, n: 24, dat: 1000 })); sua1(t, d)
        }
      },
    },
  })

  /* ================= 摄: máy ảnh chớp mắt, ảnh thò ra như cái lưỡi ================= */
  const TACH = 1.95, RA_ANH = [2.75, 5.0], MAX_ = 512, MAY_ = 470, MK = 4
  Object.assign(NHAN_VAT, {
    /* Máy ảnh chụp lấy ngay: mắt hai bên trên ống kính, khe ảnh ở đáy là cái miệng. Đổi độ khép của ống kính ở mon.khep (0…1), xoay vòng lấy nét ở mon.xoay. */
    mayanhcuoi: vat('Máy ảnh chụp lấy ngay', 152, 98, goc([[-76, -84, 14], [-46, -86, 5], [-38, -99, 7], [38, -99, 7], [46, -86, 5], [76, -84, 14], [76, 0, 14], [-76, 0, 14]]), { x: 48, y: -62, to: 2.3 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -10], ve: mien('M-90-24H90V12H-90Z', M.trang) + hop(-90, -24, 90, -20, 0, '#dda033') },
      { lop: 'than', thu: 1, goc: [0, -50], khep: 0, xoay: 0, ve: '<g></g>', song(g) { const id = (this.id ??= maId('mk')); g.innerHTML = cham(0, -52, 33, M.trang) + cham(0, -52, 28, '#33424e') + `<g transform="translate(0 -52) rotate(${f(this.xoay)})">${Array.from({ length: 12 }, (_, i) => `<path d="M0-26.500V-23" transform="rotate(${i * 30})" stroke="#8d99a2" stroke-width="2.200"/>`).join('')}</g>` + `<clipPath id="${id}"><circle cx="0" cy="-52" r="20"/></clipPath>` + cham(0, -52, 20, '#7fb2cc') + cham(0, -52, 12, '#1f2a33') + cham(-7, -59, 4.6, M.trang) + `<g clip-path="url(#${id})">${hop(-22, -73, 22, f(-73 + 21.5 * this.khep), 0, '#1f2a33')}${hop(-22, f(-31 - 21.5 * this.khep), 22, -31, 0, '#1f2a33')}</g>` } },
      { lop: 'than', thu: 1, goc: [0, -90], ve: hop(-16, -95, 16, -86, 3, '#fff3d0') + hop(50, -92, 66, -85, 3, M.son) + hop(-60, -13, 60, -6.5, 3, '#33424e') },
    ], { mau: { mau: M.lam } }),
  })
  Object.assign(CANH, {
    摄: {
      lon: MK, dat: MAY_, D: 10, vai: { may: { ai: 'mayanhcuoi', x: MAX_ }, bo: { x: 392, y: 818, lon: 0.5, rieng: 1 }, me: { x: 632, y: 818, lon: 0.5, rieng: 1 }, emtrai: { x: 468, y: 838, lon: 0.53, rieng: 1 }, emgai: { x: 556, y: 838, lon: 0.53, rieng: 1 } },
      dien: ['0.7 may nhin ta', `${TACH - 0.45} may mat tron 0.38`, `${TACH} may mat vui 0.42`, '2.5 may mat chat 0.4', '2.9 may nhin xuong', '5.3 may mat vui 1.1', '6.6 may nhin xuong', '8.1 may mat vui 1.3', '0 bo mat vui 6.9', '0 me mat vui 7', '0 emtrai mat vui 6.6', '0 emgai mat vui 7.1', '6.65 emtrai vay T 3', '6.9 emtrai mat vui 1.8'],
      anh: (t) => { const u = kep((t - RA_ANH[0]) / (RA_ANH[1] - RA_ANH[0])); return tron(0, 1, u + 0.018 * S(u * PI * 8) * (u < 1 ? 1 : 0)) },
      sua(the, ta, vai) {
        const p = the.may; nin(vai.may.m, p, ta, this.D, 0); p.dat = 0; p.gx *= 0.4; const m = vai.may.m.mon[1], tach = xung(ta, TACH - 0.03, TACH + 0.3)
        m.xoay = 150 * (muot((ta - 0.85) / 0.35) - 0.6 * muot((ta - 1.25) / 0.3)); m.khep = kep(tach * 1.6)
        p.q += 0.1 * khoang(ta, 1.5, TACH, 0.15) + 0.12 * rung(ta, TACH, 19, 6) - 0.05 * xung(ta, 2.5, 2.9) + 0.006 * S(ta * 40) * khoang(ta, ...RA_ANH, 0.1); p.rot += 1.6 * S(ta * 6.5) * khoang(ta, 5.2, 6.4, 0.3)
        for (const k of ['bo', 'me', 'emtrai', 'emgai']) { the[k].hien = ta > RA_ANH[0] && ta < 9.95 ? 1 : 0; the[k].dat = 0; the[k].q += S(ta * 1.9 + vai[k].m.ph) * 0.011; if (ta < 6.4) the[k].nham = 0 }
      },
      dung(x) {
        const s = el(x.sau, 'g'), t = el(x.truoc, 'g'), m = x.vai.may.m, id = maId('an'), cat = el(el(x.truoc, 'clipPath', { id }), 'rect', { x: 200, width: 640, y: MAY_ - 36, height: 700 }), ngoai = el(x.truoc, 'g', { 'clip-path': `url(#${id})` }), to = el(ngoai, 'g'), giay = el(to, 'g'), id2 = maId('an'), trong = el(to, 'g', { 'clip-path': `url(#${id2})` }), phu = el(to, 'g'), W = 230
        const Y0 = 536, Y1 = Y0 + 322, q = x.vai.emgai.m.mon.find((e) => e.lop === 'cam'); if (q) q.sang = () => 0
        el(el(x.truoc, 'clipPath', { id: id2 }), 'rect', { x: MAX_ - W + 26, width: 2 * W - 52, y: Y0, height: Y1 - Y0 }); giay.innerHTML = hop(MAX_ - W, 420, MAX_ + W, Y1 + 92, 8, M.trang, vienGiay(9)); const nen1 = el(trong, 'g'); nen1.innerHTML = hop(MAX_ - W, Y0, MAX_ + W, Y1, 0, '#bfe0ea') + hop(MAX_ - W, Y1 - 74, MAX_ + W, Y1, 0, CO)
        for (const k of ['bo', 'me', 'emtrai', 'emgai']) trong.append(x.vai[k].m.g)
        const loe = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), u = this.anh(ta), con = khoang(ta, 0, 9.9, 0.25)
          sua1(s, G(MAX_, 448, 0, z, vach('M0 0V486M-20 0L-236 502M20 0L236 502', '#5c4a3a', 24) + vach('M-108 230H108', '#7d6249', 12) + cham(0, 6, 40, '#5c4a3a')))
          ngoai.style.display = u > 0.002 && con > 0.01 ? '' : 'none'; ngoai.style.opacity = r2(con); to.setAttribute('transform', `translate(0 ${f(-(Y1 + 100 - MAY_) * (1 - u))}) rotate(${f(1.6 * S(ta * 2.2) * muot((ta - 5) / 0.4))} ${MAX_} ${MAY_ - 30})`)
          const mo1 = 1 - muot((ta - 4.0) / 1.7); sua1(phu, mo1 > 0.01 ? `<g opacity="${r2(mo1)}">${hop(MAX_ - W + 26, Y0, MAX_ + W - 26, Y1, 0, '#4d5d5c')}</g>` : '')
          // Đèn chớp
          const v = ta - TACH, F = m.raSan(the.may, [0, -91]); let d = ''; if (v > 0 && v < 0.6) d += mo(0.92 * kep(v / 0.04) * (1 - muot((v - 0.08) / 0.5)), hop(-20, -20, 1044, 1044, 0, M.trang)); d += toe(F[0], F[1], v / 0.5, { r: 70, d: 230, n: 14, w: 17, mau: VANG }); if (v > 0 && v < 0.5) d += sao(F[0], F[1], 120 * (1 - v / 0.5), M.trang)
          for (const [t0, X, Y, r] of [[5.05, 742, 560, 34], [5.25, 270, 700, 28], [5.4, 756, 830, 30]]) d += sao(X, Y, r * xung(ta, t0, t0 + 0.7), i2(X)); sua1(loe, d)
        }
      },
    },
  })
  const i2 = (x) => (x > 750 ? VANG : M.trang)

  /* ================= 录: vác máy quay ================= */
  const KHUNG_Q = [674, 480, 984, 934], NHUN_Q = 0.46
  Object.assign(CANH, {
    录: {
      lon: 5.2, dat: 906, D: 9.8, vai: { muc: { ai: 'muctinh', x: 212, them: ['mieng -34:1.1 1.8 cuoi 9.2 0'] }, be: { ai: 'emgai', x: 818, y: 896, lon: 0.86, them: ['mieng -33:1.3 1.2 cuoito 9 0'] } },
      dien: ['0.5 muc nhin be', '0.7 be nhin muc', '1.1 muc mat nhayT 8.1', '1.35 be mat vui 2.8', '4.6 be mat vui 4.3'],
      sua(the, ta, vai) {
        const p = the.muc, b = the.be, z = khoang(ta, 0.35, 9.3, 0.3), mua1 = khoang(ta, 1.2, 9, 0.25), w = (ta - 1.2) / NHUN_Q, n = Math.abs(S(w * PI)), ben = S((w * PI) / 2)
        p.nhinRot *= 0.3; p.rot += 1.5 + 1.2 * S(ta * 1.7); p.q += 0.02 * S(w * PI) * mua1; p.gx = tron(p.gx, 0.75, z); p.tay.P = phaTay(p.tay.P, { c: [54, -46], k: 0.9, dai: 54, nghi: false }, z); p.tay.T = { c: [-35, -12], k: 0.6, dai: 34 }
        // Em bé nhảy: nhún, lắc người, hai tay thay nhau giơ; giữa bài xoay một vòng trên không.
        b.nhinRot *= 0.4; b.dy -= 13 * n * mua1; b.q += (0.08 * (1 - n) - 0.03 * n) * mua1; b.rot += 8 * ben * mua1; b.dx += 3 * ben * mua1; b.bong = 0.5 * n * mua1; b.gx *= 1 - mua1
        for (const t of ['T', 'P']) { const k = 0.5 + 0.5 * ben * phia(t); b.tay[t] = phaTay(b.tay[t], { c: [phia(t) * tron(42, 40, k), tron(-22, -80, k)], k: 1, dai: 58, nghi: false }, mua1) }
        const x1 = kep((ta - 4.75) / 0.75); if (x1 > 0 && x1 < 1) { b.dy -= 30 * S(x1 * PI); b.rot *= 1 - S(x1 * PI); b.xoay = 360 * muot(x1) }
      },
      dung(x) {
        const s = el(x.sau, 'g'), t = el(x.truoc, 'g'), m = x.vai.muc.m, q = x.vai.be.m.mon.find((e) => e.lop === 'cam'); if (q) q.sang = () => 0
        const THAN_M = hop(-26, -20, 30, 16, 5, '#46525c', vienGiay(2)) + hop(-26, 4, 30, 9, 0, '#8d99a2') + hop(30, -13, 46, 11, 3, '#2f3a43', vienGiay(2)) + hop(45, -16, 52, 14, 2.5, '#8d99a2', vienGiay(1.6)) + E(52, -1, 2.6, 11.5, '#a9cfe0') + hop(-38, -13, -24, -2, 3, '#2f3a43', vienGiay(2)) + vach('M-14-20V-28H18V-20', '#2f3a43', 4.4) + hop(24, -33, 52, -24, 4.5, '#6f6a62', vienGiay(1.6)) + vach('M20-28H26', '#2f3a43', 3.6)
        const NOT = E(-9, 14, 10, 7.5, M.cham) + vach('M0 13V-20Q14-16 14-4', M.cham, 5)
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), quay = ta - 1.2, do2 = quay > 0 && ta < 9.2 && quay % 1 < 0.6 ? 1 : 0, giay = Math.floor(kep(quay, 0, 8)), [x0, y0, x1, y1] = KHUNG_Q, k = nay((ta - 0.9) / 0.35) * h, c = 58, M1 = m.maTran(the.muc).map((v) => v.toFixed(3)).join(' ')
          sua1(s, mo(h, hop(-20, 846, 1044, 1064, 0, '#d6c39c')))
          let d = `<g transform="matrix(${M1})"><g transform="translate(50 -63) scale(${r2(0.74 * z)})">${THAN_M}${cham(-18, -13, 4, do2 ? '#ff5a48' : '#7a3a34')}</g></g>`
          if (k > 0.02) { const X = (u) => f(tron((x0 + x1) / 2, u, k)), Y = (u) => f(tron((y0 + y1) / 2, u, k)); d += vach(`M${X(x0)} ${Y(y0 + c)}V${Y(y0)}H${X(x0 + c)}M${X(x1 - c)} ${Y(y0)}H${X(x1)}V${Y(y0 + c)}M${X(x1)} ${Y(y1 - c)}V${Y(y1)}H${X(x1 - c)}M${X(x0 + c)} ${Y(y1)}H${X(x0)}V${Y(y1 - c)}`, M.trang, 13) + G((x0 + x1) / 2, y0 - 66, 0, k, hop(-166, -46, 166, 46, 20, '#46525c', vienGiay(8)) + (do2 || quay < 0 ? cham(-112, 0, 25, '#e5402f') : cham(-112, 0, 25, '#6b4a4a')) + so(34, 0, `00:0${giay}`, 66, M.trang, 'style="font-variant-numeric:tabular-nums"')) }
          // Tiếng hát bay về phía máy
          for (let i = 0; i < 3; i++) { const u = (ta * 0.55 + i / 3) % 1, a = S(u * PI) * khoang(ta, 1.6, 9, 0.3); d += mo(a, G(tron(716, 590, u), 540 - 130 * S(u * 2.2) + 14 * S(ta * 6 + i), 10 * S(ta * 5 + i), 1.25, NOT)) } sua1(t, d)
        }
      },
    },
  })

  /* ================= 围: năm con nắm tay quanh lửa trại ================= */
  const VL = { x: 512, y: 752, rx: 344, ry: 160, co: 0.15 }, NAM = ['a', 'b', 'c', 'd', 'e'], AO5 = ['nghe', 'lam', 'hongNhat', 'luc', 'cam']
  const LUA3 = [['#e2602b', 1, 0], ['#f39a3b', 0.74, 0.5], ['#fbd668', 0.46, 1.1]], VIEN3 = [[0, 4], [-52, 0], [-74, -44], [-66, -96, 0.6], [-74, -150, 0.25], [-44, -128, 0.7], [-34, -190], [-6, -268, 0.2], [18, -204], [38, -146, 0.7], [66, -186, 0.25], [70, -110], [78, -50], [54, 0]]
  const lua3 = (t, k, ph) => outline(VIEN3.map(([x, y, e], i) => { const q = -y / 268, a = Math.max(0, q) ** 1.5; return [(x + a * (22 * S(t * 5.4 - q * 3 + ph) + 8 * S(t * 9.1 - q * 5 + ph * 2))) * k, (y - (e < 0.3 ? 12 * S(t * 7.3 + i * 2) : 0)) * k, e] }))
  Object.assign(CANH, {
    围: {
      lon: 2.95, dat: 752, D: 10, vai: Object.fromEntries(NAM.map((k, i) => [k, { ai: 'mucdua', x: 512, them: ['aotron ' + AO5[i]] }])),
      dien: NAM.flatMap((k, i) => [`${1.2 + i * 0.12} ${k} mat vui ${7.6 - i * 0.1}`]),
      di: (t) => 0.62 * (t < 1 ? 0 : t < 1.8 ? (t - 1) ** 2 / 1.6 : t < 8.8 ? t - 1.4 : 7.4 + 0.5 * (1 - Math.exp(-(t - 8.8) * 2))),
      sua(the, ta, vai) {
        const A = datVong(vai, the, NAM, VL, 1.88, this.di(ta)), z = khoang(ta, 1, 9.3, 0.35), w = (ta - 1) * 5.6, n = Math.abs(S(w)); this.A = A
        NAM.forEach((k, i) => {
          const p = the[k]; p.nhinRot = 0; p.dy -= 13 * n * z; p.q += (0.085 * (1 - n) - 0.03 * n) * z; p.bong = 0.5 * n * z; p.rot += -5 * S(A[i]) * z * 0.6 + 2.5 * S(w * 0.5) * z
          p.chan = (j, [a, b]) => { const u = S(w * 0.5 + j * 1.3); return [a + 6 * u * z, b - 7 * Math.max(0, C(w * 0.5 + j * 1.3)) * z] }
          for (const t of ['T', 'P']) p.tay[t] = { c: [phia(t) * tron(40, 14, this.noi(ta)), tron(-14, -38, this.noi(ta))], k: 0.1, dai: tron(44, 1, this.noi(ta)), nghi: false }
        })
      },
      noi: (t) => khoang(t, 0.35, 9.75, 0.25),
      dung(x) {
        const s = el(x.sau, 'g'), lua = el(null, 'g'), t = el(x.truoc, 'g'), noi = NAM.map(() => el(null, 'g')), SAO_ = [[96, 110, 13], [238, 214, 9], [392, 92, 10], [640, 128, 12], [802, 70, 9], [930, 190, 13], [150, 330, 8], [884, 330, 8]]
        const CUI = [[-14, 0], [12, 180]].map(([g, l]) => G(0, l ? -4 : 6, g, 1, hop(-104, -17, 104, 17, 15, l ? '#8a5530' : GO_DAM) + cham(l ? 92 : -92, 0, 13, '#d0a15c') + cham(l ? 92 : -92, 0, 6, GO))).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien), v = x.vai, A = this.A, b = 1 + 0.05 * S(ta * 6.3) + 0.03 * S(ta * 10.7), n = khoang(ta, 0.5, 9.7, 0.4)
          NAM.forEach((k, i) => quayNguoi(v[k].m, tron(0, (((270 - (A[i] * 180) / PI) % 360) + 540) % 360 - 180, n)))
          sua1(s, mo(h, hop(-20, -20, 1044, 1044, 0, '#54708f') + SAO_.map(([X, Y, r], i) => sao(X, Y, r * (1.3 + 0.4 * S(ta * 2.2 + i * 1.9)), '#f8edd6')).join('') + mien('M-20 560Q240 500 512 528T1044 540V1064H-20Z', '#5f7a62') + mo(0.4, E(512, 768, 470 * b, 214 * b, '#e3b25c')) + mo(0.55, E(512, 768, 300 * b, 128 * b, '#efc36a'))))
          sua1(lua, G(VL.x, VL.y + 16, 0, nay(hien), [-118, -76, -26, 26, 76, 118].map((X, i) => E(X, 26 + (i % 5 ? 12 : 0) - (i === 2 || i === 3 ? -6 : 0), 25, 17, i % 2 ? '#7d8683' : '#8f9592')).join('') + CUI + G(0, -10, 0, 1.36 * h * b, LUA3.map(([c, k, ph]) => mien(lua3(ta, k, ph), c)).join(''))))
          NAM.forEach((k, i) => { const j = (i + 1) % 5; sua1(noi[i], noiTay(v, the, k, NAM[j], A[i], A[j], this.noi(ta))) })
          xepSau(x, [...NAM.map((k) => [v[k].m.g, v[k].m.y]), [lua, VL.y], ...NAM.map((k, i) => [noi[i], Math.max(v[k].m.y, v[NAM[(i + 1) % 5]].m.y) - 0.5])])
          let d = ''; for (let i = 0; i < 14; i++) { const u = (ta * 0.42 + i / 14) % 1, k = ((i * 5) % 14) / 7 - 1; d += cham(f(512 + k * 60 + 46 * S(u * 6 + i) + k * 90 * u), f(560 - 470 * u), f(7 * S(u * PI)), i % 2 ? '#fbd668' : '#f39a3b') } sua1(t, mo(h, d))
        }
      },
    },
  })
}
