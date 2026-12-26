/* ĐỘNG TỪ · Rửa dọn, sửa, xây: 洗 澡 擦 扫 刷 卷 修 装 拆 拼 造 建 筑 干   (giao-viec-11.md, V13)
   Dùng chung được:
     DO_CANH.roBot(phần, o)     một phần của con robot đồ chơi: 'dau' 'than' 'tayT' 'tayP' 'chanT' 'chanP', gốc ở khớp nối (đầu và thân: ở giữa).
     DO_CANH.tenLua             các mảnh tên lửa đỏ trắng, tâm x = 0, chân ở y = 0. */
{
  const { goc, sao, giotNho, bui, tayMem, luaBep, hoiCuon, xeDap } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, khuat, datChan } = DO_CANH.tien, { toe, duongDut, vetGio, buoc } = DO_CANH.dt
  const SAN = '#d6c6a0', SAN_DAM = '#bfab80', GO = '#c98d56', GO_SANG = '#e0b078', GO_DAM = '#8a5029', NUOC = '#5b9fd0', NUOC_NHAT = '#a9d3ea', THEP = '#aab4b7', THEP_DAM = '#78868c', BUN = '#6f4c30', BUN_NHAT = '#8d6846', BOT_BONG = '#d3e6ee', RAD = PI / 180
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const dat = (s, X, Y, g = 0, kx = 1, ky = kx) => (Math.abs(kx) <= 0.01 ? '' : `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(${kx.toFixed(3)} ${ky.toFixed(3)})">${s}</g>`)
  const lat = (a, b, u) => a.map((v, i) => tron(v, b[i], u))
  const pha = (a, b, u) => (u <= 0 ? a : u >= 1 ? b : `color-mix(in srgb, ${b} ${Math.round(u * 100)}%, ${a})`)
  const du = (v, n = 1) => ((v % n) + n) % n
  /** Số lẻ cố định 0…1 của hạt thứ i. */
  const le = (i, k = 1) => { const v = S(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v) }
  /** Khoá theo giờ: [[giây, giá trị hoặc mảng], …], đi mượt giữa hai mốc. */
  const khoa = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), a = K[i - 1][1], b = K[i][1]; return Array.isArray(a) ? lat(a, b, u) : tron(a, b, u) } return K.at(-1)[1] }
  const san = (x, y = 800, mau = SAN) => { const e = el(x.sau, 'path', { d: `M-20 ${y}Q512 ${y - 7} 1044 ${y}V1060H-20Z`, fill: mau }); for (const v of Object.values(x.vai)) v.m.g.style.setProperty('--bong', SAN_DAM); return (h) => e.setAttribute('transform', `translate(0 ${f((1070 - y) * (1 - kep(h)))})`) }
  const nhomTruoc = (m) => { const g = document.createElementNS(NS, 'g'); m.g.before(g); return g }
  /** Mắt vai ten hướng về điểm P trên sân, u: mức theo. */
  const ngo = (vai, the, ten, P, u = 1) => { if (u <= 0) return; const m = vai[ten].m, p = the[ten], [x, y] = m.raSan(p, [0, m.m.y]), d = Math.hypot(P[0] - x, P[1] - y) || 1, z = Math.min(1, d / 160); p.gx = tron(p.gx, ((P[0] - x) / d) * z, u); p.gy = tron(p.gy, ((P[1] - y) / d) * z, u) }
  const giauTay = (p, t = 'TP') => { for (const k of t) p.tay[k] = { c: [phia(k) * 14, -38], k: 0.1, dai: 1, nghi: false } }
  /** Chân đứng yên trên đất dù thân nghiêng: gọi sau khi đã đặt p.rot. */
  const chanDung = (p) => { const g = (p.rot + p.nhinRot) * RAD, c = C(g), s = S(g); p.chan = (i, [x, y]) => [x * c + y * s, y * c - x * s] }
  /** Tay mọc ra lúc thành hình, rút vào lúc hết màn. */
  const moc = (ta, D) => Math.min(nay(ta / 0.36), muot((D - 0.02 - ta) / 0.3))
  /** Các điểm dọc theo sống của cánh tay tayMem, để bám bùn, bọt, ánh loé. */
  const song = (A, En, g0, g1, cong = 0.42) => { const L = Math.hypot(En[0] - A[0], En[1] - A[1]) * cong, B = [A[0] + C(g0 * RAD) * L, A[1] + S(g0 * RAD) * L], D = [En[0] - C(g1 * RAD) * L, En[1] - S(g1 * RAD) * L]; return (u) => { const v = 1 - u, p = [0, 1].map((j) => v * v * v * A[j] + 3 * v * v * u * B[j] + 3 * v * u * u * D[j] + u * u * u * En[j]), a = 3 * v * v * (B[0] - A[0]) + 6 * v * u * (D[0] - B[0]) + 3 * u * u * (En[0] - D[0]), b = 3 * v * v * (B[1] - A[1]) + 6 * v * u * (D[1] - B[1]) + 3 * u * u * (En[1] - D[1]), h = Math.hypot(a, b) || 1; return [p[0], p[1], -b / h, a / h] } }
  /** Một cụm bọt xà phòng tròn. */
  const bot = (X, Y, r, i = 0) => (r < 1 ? '' : cham(f(X), f(Y), f(r), i % 3 === 1 ? BOT_BONG : M.trang))
  const bongXa = (X, Y, r) => (r < 1 ? '' : `<circle cx="${f(X)}" cy="${f(Y)}" r="${f(r)}" fill="#dcecf0" fill-opacity=".55" stroke="${M.trang}" stroke-width="5"/>` + cham(f(X - r * 0.36), f(Y - r * 0.38), f(r * 0.18), M.trang))

  /* ================= 洗: hai tua lấm bùn dưới vòi nước ================= */
  const R1 = { voi: 725, tay: 556, Y: 78 }, DIA = [936, 782]
  /** Các vết bùn bám trên tua: [tua nào, chỗ dọc theo tua, lệch ngang, bán kính, giây trôi hết]. */
  const BUNTUA = Array.from({ length: 22 }, (_, i) => { const u = 0.5 + 0.5 * ((i >> 1) / 10); return [i % 2, u, (le(i, 2) - 0.5) * 26, 37 + 11 * le(i, 3) - (u < 0.55 ? 12 : 0), 1.75 + 2.1 * du(i * 0.618)] })
  Object.assign(CANH, {
    洗: {
      lon: 7.1, dat: 1052, D: 8.8, vai: { muc: { ai: 'muctinh', x: 258, them: ['mieng -37:1.2 0.35 meo 1.5 ngang 2.95 cuoi 4.5 hau 5.35 cuoi 6.5 cuoito 8.5 0', 'maHong 6.5 8.5'] } },
      dien: ['0.2 muc mat buon 0.95', '2.95 muc mat vui 1.5', '4.52 muc mat tron 0.85', '5.4 muc mat vui 0.5', '6.45 muc mat vui 2'],
      /** Hai đầu tua ở giây t: [x, y, hướng rời vai, hướng tới]. */
      hai(t) {
        const r = S(t * 12.5) * khoang(t, 1.5, 5.75, 0.25), v = 7 * S(t * 5.2) * khoang(t, 6.7, 8.4, 0.3)
        const T1 = khoa(t, [[0.95, [585, 420, -40, -62]], [1.4, [R1.voi + 14, R1.tay - 34, -32, 14]], [6.05, [R1.voi + 14, R1.tay - 34, -32, 14]], [6.5, [520, 268, -44, -84]]]), T2 = khoa(t, [[0.95, [662, 566, -14, -30]], [1.4, [R1.voi + 22, R1.tay + 36, -8, -12]], [2.15, [R1.voi + 22, R1.tay + 36, -8, -12]], [2.42, [DIA[0] - 26, DIA[1] - 34, -24, 40]], [2.52, [DIA[0] - 26, DIA[1] - 34, -24, 40]], [2.85, [R1.voi + 22, R1.tay + 36, -8, -12]], [6.05, [R1.voi + 22, R1.tay + 36, -8, -12]], [6.5, [650, 420, -26, -62]]])
        const g = khoang(t, 2.12, 2.88, 0.1); return [[T1[0] + 30 * r + v, T1[1] + 5 * C(t * 12.5) * Math.abs(r) + 5 * S(t * 2.1), T1[2], T1[3]], [T2[0] - 30 * r * (1 - g) - v, T2[1] - 5 * C(t * 12.5) * Math.abs(r) + 5 * S(t * 2.1 + 1), T2[2], T2[3]]]
      },
      xaPhong(t) { const [, b] = this.hai(t), giua = [R1.voi + 12 + 10 * S(t * 12.5), R1.tay + 2]; if (t < 2.47) return [...DIA, 0]; if (t < 2.85) return [...lat([b[0] + 26, b[1] + 34], giua, len(t, 2.6, 0.25)), 0]; if (t < 4.52) return [...giua, 8 * S(t * 12.5)]; const u = kep((t - 4.52) / 0.72); return [tron(giua[0], DIA[0], u), tron(giua[1], DIA[1], u) - 4 * 330 * u * (1 - u) - 26 * xung(t, 5.24, 5.46), 720 * u] },
      sua(the, ta, vai) {
        const p = the.muc, [a, b] = this.hai(ta), r = S(ta * 12.5) * khoang(ta, 1.5, 5.75, 0.25); nin(vai.muc.m, p, ta, this.D, 0.5); giauTay(p)
        p.q += 0.07 * (1 - len(ta, 1, 0.35)) + 0.012 * Math.abs(r) + 0.06 * rung(ta, 6.45, 16, 5); p.rot += 3.4 * khoang(ta, 1.2, 6.1, 0.35) + 0.9 * r - 2 * khoang(ta, 6.4, 8.4, 0.3) + 2 * S(ta * 5.2) * khoang(ta, 6.7, 8.4, 0.3); p.dy -= 5 * xung(ta, 4.5, 4.8)
        ngo(vai, the, 'muc', ta > 4.5 && ta < 5.4 ? this.xaPhong(ta) : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + R1.Y], khoang(ta, 0.3, 6.6, 0.25))
      },
      dung(x) {
        const t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), s = el(x.sau, 'g', { transform: `translate(0 ${R1.Y})` }), g = el(x.truoc, 'g', { transform: `translate(0 ${R1.Y})` }), roi = nhomTruoc(x.vai.muc.m), id = maId('rt'), m = x.vai.muc.m, chau = goc([[486, 634, 6], [964, 634, 6], [936, 736, 70], [838, 806, 60], [612, 806, 60], [514, 736, 70]])
        return (ta, the, { hien }) => {
          const h = kep(hien), H = this.hai(ta), k = moc(ta, this.D), len2 = 1 - h, sach = len(ta, 4.7, 1.1), chay = khoang(ta, 1.08, 6.05, 0.16), duc = kep(1 - len(ta, 3.6, 2.1)), n = pha(NUOC_NHAT, '#9c7a55', duc), y0 = 640 * len2
          const D1 = [], V = [[22, -50], [27, -31]], w = [[40, 33], [40, 33]], xo = 0.9 * khoang(ta, 6.35, 8.5, 0.25), tay = [t1, t2].map((t, i) => { D1[i] = t(the, V[i], [H[i][0], H[i][1] + R1.Y], { g0: H[i][2], g1: H[i][3], w: w[i], la: 5 * (1 - xo), xoe: xo * 0.8, k }); const A = m.raSan(the.muc, V[i]); return song([A[0], A[1] - R1.Y], H[i], H[i][2], H[i][3]) }); roi.setAttribute('transform', `translate(0 ${R1.Y})`)
          // Vòi nước cổ ngỗng, dòng nước trong phía trên tay.
          const lac = 3 * S(ta * 30) * chay; let v = vach('M884 806V430C884 300 725 300 725 392', THEP_DAM, 50) + vach('M884 806V430C884 300 725 300 725 392', THEP, 40) + vach('M873 760V440C873 398 862 368 842 352', '#dfe6e6', 8) + hop(692, 384, 758, 414, 8, THEP_DAM) + dat(hop(-52, -14, 52, 14, 14, THEP) + cham(0, 0, 20, THEP_DAM) + cham(0, 0, 11, M.son), 884, 560, 90 * len(ta, 0.98, 0.2) * (1 - len(ta, 6.02, 0.2)))
          if (chay > 0.02) { const T = Math.min(H[0][1] - 22, 700); v = `<path d="M${f(725 - 21 * chay)} 410H${f(725 + 21 * chay)}L${f(725 + 27 * chay + lac)} ${f(ta < 6.02 ? tron(410, Math.max(T, 430), kep((ta - 1.06) / 0.12)) : 720)}H${f(725 - 27 * chay + lac)}Z" fill="${NUOC_NHAT}"/>` + vach(`M${f(722 + lac * 0.5)} 420V${f(tron(420, T, kep((ta - 1.06) / 0.12)))}`, M.trang, 7 * chay) + v } viet(s, `<g transform="translate(0 ${f(y0)})">${v}</g>`)
          // Bàn đá, chậu thuỷ tinh, nước đục dâng lên rồi rút đi.
          const L = khoa(ta, [[1.2, 0], [3, 0.55], [4.8, 0.62], [6.7, 0.18]]), yL = tron(806, 672, L); let q = '', dong = ''
          if (chay > 0.02 && ta > 1.25) { // nước đổ khỏi tay, đục như bùn, trong dần
            const X = (H[0][0] + H[1][0]) / 2, Y = Math.min(H[1][1], 610) + 6; dong = [[-42, 26, 0], [6, 34, 2], [48, 22, 4]].map(([dx, r, o]) => { const e = 5 * S(ta * 17 + o); return mien(`M${f(X + dx - r)} ${f(Y - 10)}C${f(X + dx - r * 0.7 + e)} ${f(Y + 40)} ${f(X + dx * 0.8 - r * 0.5)} ${f(yL - 30)} ${f(X + dx * 0.8 - r * 0.5 + e)} ${f(yL + 8)}H${f(X + dx * 0.8 + r * 0.6 + e)}C${f(X + dx * 0.8 + r * 0.6)} ${f(yL - 30)} ${f(X + dx + r * 0.8 + e)} ${f(Y + 40)} ${f(X + dx + r)} ${f(Y - 10)}Z`, o === 2 ? n : pha(n, M.trang, 0.25)) }).join('') }
          viet(roi, dong); q += `<clipPath id="${id}"><path d="${chau}"/></clipPath><path d="${chau}" fill="#eef6f7" fill-opacity=".5"/><g clip-path="url(#${id})">${L > 0.01 ? mien(`M470 ${f(yL + 5 * S(ta * 5))}Q600 ${f(yL - 9 * S(ta * 5))} 725 ${f(yL)}T980 ${f(yL + 5 * S(ta * 5))}V820H470Z`, n, 'opacity=".92"') : ''}${chay > 0.1 && ta > 1.3 ? Array.from({ length: 7 }, (_, i) => { const u = du(ta * 1.5 + i / 7); return cham(f(725 + (le(i, 4) - 0.5) * 210), f(yL + 34 * (1 - u)), f(9 * S(u * PI)), pha(n, M.trang, 0.5)) }).join('') : ''}</g>${vach('M480 634H970', M.trang, 15)}${vach('M520 672Q532 736 582 768', M.trang, 9)}`
          const ban = mien('M-20 806H1044V1060H-20Z', GO) + mien('M-20 800H1044V822H-20Z', GO_SANG), dia = E(DIA[0], 803, 62, 9, '#5a8fb8') + E(DIA[0], 800, 52, 6, '#7fb0d2'); let tr = `<g transform="translate(0 ${f(y0)})">${ban}${q}${dia}</g>`, so = ''
          // Bùn bám thành găng, từng mảng trôi đi; bùn rơi lách tách.
          if (ta < 4.6) for (const a of [1, 0]) { // tua dưới trước, tua trên đè lên
            let c = '', nh = ''; for (const [i, u, d, r, t0] of BUNTUA) { if (i !== a) continue; const z = 1 - len(ta, t0, 0.5), P = tay[i](u), X = P[0] + P[2] * d, Y = P[1] + P[3] * d + 20 * (1 - z), q = r * z * kep(k * 1.4 - 0.4); if (z < 0.02) continue; c += cham(f(X), f(Y), f(q), BUN); if (r > 36) nh += E(X + 5, Y - 9, q * 0.34, q * 0.17, BUN_NHAT); if (r > 41) so += vach(`M${f(P[0])} ${f(P[1] + 18)}v${f((24 + 13 * S(ta * 2 + d)) * z)}`, BUN, f(15 * z)) }
            for (const [u, d, r] of [[0.33, 9, 9], [0.4, -12, 12], [0.44, 13, 8]]) { const P = tay[a](u), z = 1 - len(ta, 1.8 + u, 0.4); c += cham(f(P[0] + P[2] * d), f(P[1] + P[3] * d), f(r * z * kep(k)), BUN) }
            const b = c && tay[a](0.62); so += c && `<clipPath id="${id}t${a}"><path d="${D1[a]}" transform="translate(0 ${-R1.Y})"/></clipPath><g clip-path="url(#${id}t${a})">${c}${nh}</g>` }
          if (ta < 1.9) for (let i = 0; i < 7; i++) { const u = du(ta * 0.95 + i * 0.29), P = tay[i % 2](0.62 + 0.36 * le(i, 9)); so += giotNho(P[0], P[1] + 26 + 300 * u * u, 11 * kep(u / 0.12) * kep((1 - u) / 0.1) * h * kep((1.9 - ta) / 0.3), BUN) }
          // Bánh xà phòng hồng, trơn tuột khỏi tay rồi rơi đúng cái đĩa.
          const [sx, sy, sg] = this.xaPhong(ta); if (ta > 2.47 && ta < 5.24) so += dat(hop(-46, -27, 46, 27, 22, '#e88fa6') + hop(-28, -14, 28, 12, 11, '#f2b3c2'), sx, sy, sg); else tr += `<g transform="translate(0 ${f(y0)})">${dat(hop(-46, -27, 46, 27, 22, '#e88fa6') + hop(-28, -14, 28, 12, 11, '#f2b3c2'), sx, sy - 6, sg)}</g>`
          // Bọt nở kín hai đầu tua, rồi trôi theo nước.
          const no = nay((ta - 2.95) / 0.9), xa = len(ta, 4.95, 0.85); if (no > 0.01 && xa < 1) for (let i = 0; i < 19; i++) { const P = tay[i % 2](0.7 + 0.32 * du(i * 0.618)), a = i * 2.4, R = 16 + 30 * le(i, 12), c = kep((no * 1.25 - le(i, 13) * 0.25)), x1 = kep((xa - le(i, 14) * 0.45) / 0.55); so += bot(P[0] + C(a) * R + 4 * S(ta * 9 + i), P[1] + S(a) * R * 0.9 + 190 * x1 * x1, (19 + 21 * le(i, 15)) * c * (1 - x1) * (1 + 0.07 * S(ta * 13 + i * 2)), i) }
          for (let i = 0; i < 9; i++) { const u = (ta - 3.1 - i * 0.27) / 2.1; if (u > 0 && u < 1) so += bongXa(740 + 250 * (le(i, 17) - 0.42) * u + 18 * S(u * 9 + i), 500 - 330 * u, (13 + 17 * le(i, 18)) * nay(u * 5) * kep((1 - u) * 14)) }
          // Sạch bóng: ánh loé chạy dọc hai tua, sao lấp lánh.
          const bong = khoang(ta, 6.45, 8.45, 0.25); if (bong > 0.02) for (const P of tay) { const D = [0.5, 0.58, 0.66, 0.74, 0.82].map((u) => P(u)); so += vach('M' + D.map((c) => `${f(c[0] - 15)} ${f(c[1] - 4)}`).join('L'), M.trang, f(9 * bong)) }
          for (const [a, i, dx, dy, r] of [[6.5, 0, 66, -50, 46], [6.75, 1, 78, 8, 54], [7.1, 0, -66, 30, 40], [7.35, 1, 30, -84, 44], [7.7, 0, 70, -10, 48]]) { const w = xung(ta, a, a + 0.65); if (w) so += sao(H[i][0] + dx, H[i][1] + dy, r * w, M.trang) }
          viet(g, tr + so)
        }
      },
    },
  })

  /* ================= 擦: lau tới đâu trong tới đó, bên kia có bạn đang vẫy ================= */
  const KI = { x0: 404, y0: 128, x1: 944, y1: 706 }, HANG = [204, 344, 486, 628], BUI1 = '#b9ab8c', LAU = `M470 ${HANG[0]}H878` + HANG.slice(1).map((y, i) => (i % 2 ? `C478 ${HANG[i]} 420 ${y} 480 ${y}`.replace('478', '430') + 'H878' : `C930 ${HANG[i]} 930 ${y} 868 ${y}H470`)).join('')
  Object.assign(CANH, {
    擦: {
      lon: 5.6, dat: 912, D: 8.8, vai: { ban: { ai: 'muctinh', x: 676, y: 752, lon: 0.68, rieng: 1, them: ['aomau nghe', 'mieng -36:1.2 4.5 cuoito 8.5 0'] }, muc: { ai: 'muctinh', x: 216, the: { T: 'ep' }, them: ['mieng -36:1.2 0.4 ngang 4.9 hau 6 cuoito 8.5 0'] } },
      dien: ['4.95 muc mat tron 0.8', '5.95 muc mat vui 2.6', '6.05 ban mat vui 2.5', '2.6 ban vay P 13', '1.1 muc mat chat 0.35'],
      /** Đã lau được bao nhiêu phần đường, rồi vòng tròn chùi nốt vết cuối. */
      di: (t) => { let k = 0; for (const [i, a] of [1.2, 2.15, 3.1, 4.05].entries()) k += muot((t - a) / 0.86) / 4; return k },
      khan(t) { const q = DO_CANH.dt.doDuong(LAU), k = this.di(t), P = q.tai(q.L * k), v = khoang(t, 5.1, 5.95, 0.2), a = (t - 5.1) * 15; let R = lat(P, [676 + 44 * C(a), 578 + 30 * S(a)], v); if (t > 5.8) R = lat([676 + 44 * C(10.5), 578 + 30 * S(10.5)], [452 + 34 * S((t - 5.9) * 9) * khoang(t, 6.1, 7.7, 0.25), 352 + 10 * Math.abs(C((t - 5.9) * 9))], len(t, 5.8, 0.45)); if (t < 1.2) R = lat([392, 520], P, len(t, 0.6, 0.45)); return [...R, q.L * k] },
      sua(the, ta, vai) {
        const p = the.muc, [X, Y] = this.khan(ta), lam = khoang(ta, 0.7, 5.9, 0.3); nin(vai.muc.m, p, ta, this.D, 0.4); giauTay(p, 'P'); p.rot += lam * (3 + (X - 660) / 70); p.dx += lam * (X - 620) / 60; p.q -= lam * (0.07 * (1 - kep((Y - 200) / 420)) - 0.03 * kep((Y - 400) / 230)); chanDung(p)
        ngo(vai, the, 'muc', [X, Y], khoang(ta, 0.4, 5.9, 0.25)); ngo(vai, the, 'muc', [676, 580], len(ta, 5.95, 0.2) * (1 - len(ta, 8.2, 0.3)))
        p.dy -= 5 * Math.abs(S((ta - 6) * 6)) * khoang(ta, 6, 7.1, 0.1); const b = the.ban; b.hien = ta > 0.95 && ta < this.D - 0.62 ? 1 : 0; b.gx = -0.75 * khoang(ta, 4.4, 8.4, 0.3); b.gy = 0.15; b.dy -= 6 * Math.abs(S((ta - 6) * 6)) * khoang(ta, 6, 7.4, 0.1)
      },
      dung(x) {
        const nen = san(x, 846), m = x.vai.muc.m, ngoai = el(x.sau, 'g'), kinh = nhomTruoc(m), id = maId('mk'), O = goc([[KI.x0, KI.y0, 10], [KI.x1, KI.y0, 10], [KI.x1, KI.y1, 10], [KI.x0, KI.y1, 10]]); khuat(x, ['ban'], O); const t = tayMem(x, 'muc'), tr = el(x.truoc, 'g')
        ngoai.innerHTML = `<g>${mien(O, '#a9d0e4')}<clipPath id="${id}o"><path d="${O}"/></clipPath><g clip-path="url(#${id}o)">${cham(842, 216, 46, '#f2b632') + mien('M470 238C452 238 452 206 482 208C488 178 534 176 542 204C570 198 576 238 552 238Z', M.trang) + mien('M390 610Q540 548 700 590T960 572V720H390Z', '#a5bd8f') + mien('M390 668Q620 628 960 660V720H390Z', '#8dab74')}</g></g>`
        // Lớp bụi có mặt nạ khoét theo đường khăn đã đi; vết cuối nằm đúng chỗ mặt bạn, che riêng.
        kinh.innerHTML = `<mask id="${id}" maskUnits="userSpaceOnUse" x="380" y="100" width="600" height="640"><rect x="380" y="100" width="600" height="640" fill="#fff"/><path d="${LAU}" fill="none" stroke="#000" stroke-width="166" stroke-linecap="round" stroke-linejoin="round"/></mask><g><g mask="url(#${id})">${mien(O, BUI1)}${Array.from({ length: 34 }, (_, i) => E(KI.x0 + 24 + 492 * le(i, 41), KI.y0 + 24 + 530 * le(i, 42), 8 + 22 * le(i, 43), 5 + 9 * le(i, 44), i % 3 ? '#a89a7a' : '#cabd9f')).join('')}</g><g></g></g><g></g><g></g><g></g>`
        const khoet = kinh.querySelector('mask path'), L = DO_CANH.dt.doDuong(LAU).L, [lopBui, khung, loe, vai] = [...kinh.children].slice(1), vet = lopBui.children[1], canh = ngoai.firstChild
        return (ta, the, { hien }) => {
          const h = kep(hien, 0, 1.05), bung = `translate(674 430) scale(${h.toFixed(3)}) translate(-674 -430)`; nen(hien); for (const g of [canh, lopBui, khung]) { g.style.display = h > 0.01 ? '' : 'none'; g.setAttribute('transform', bung) }
          const [X, Y, q] = this.khan(ta), k = this.di(ta), dang = xung(ta, 1.2, 2.06) + xung(ta, 2.15, 3.01) + xung(ta, 3.1, 3.96) + xung(ta, 4.05, 4.91), hg = [1, -1, 1, -1][Math.min(3, Math.floor(k * 4 - 0.001 < 0 ? 0 : k * 4 - 0.001))]
          khoet.setAttribute('stroke-dasharray', `${f(q)} 99999`); khoet.style.display = ta > 1.12 ? '' : 'none'
          const z = 1 - len(ta, 5.25, 0.6); viet(vet, z > 0.02 ? mien(outline(Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * 2 * PI, r = 0.9 + 0.2 * le(i, 45); return [676 + 92 * r * z * C(a), 574 + 80 * r * z * S(a)] })), BUI1) + E(650, 556, 22 * z, 8 * z, '#a89a7a') + E(712, 596, 18 * z, 7 * z, '#cabd9f') : '')
          viet(khung, vach(`M${KI.x0} ${KI.y0}H${KI.x1}V${KI.y1}H${KI.x0}Z`, '#d8cdb6', 46) + vach(`M${KI.x0} ${KI.y0}H${KI.x1}V${KI.y1}H${KI.x0}Z`, M.trang, 36) + hop(362, 722, 986, 762, 8, M.trang) + hop(362, 750, 986, 766, 6, '#d8cdb6'))
          // Khăn vàng miết trên kính, xô về phía sau hướng lau, càng lau càng bẩn.
          const o = 20 * hg * dang + 14 * S((ta - 5.1) * 15) * khoang(ta, 5.1, 5.9, 0.1), ban = kep(k * 1.1), kh = outline([[-74 - o, -44], [-20 - o * 0.6, -62], [46, -56], [80 - o * 0.4, -30], [70 - o, 26], [84 - o * 1.4, 62, 0.5], [22 - o * 1.2, 50], [-30 - o * 1.3, 72, 0.5], [-66 - o, 40]])
          const hK = kep(hien); viet(vai, dat(mien(kh, '#e8b545') + E(-8, 26, 46 * ban, 14 * ban, '#b98f45') + E(30, -18, 26 * ban, 10 * ban, '#c79a42') + vach(`M${f(-52 - o)} 22Q${f(-26 - o)} 38 ${f(-4 - o)} 30`, '#cf9a30', 6), X, Y, 4 * hg * dang, hK))
          t(the, [21, -42], [X - 4, Y + 4], { g0: khoa(ta, [[0.5, -10], [1, -48], [4, -20]]), g1: Math.atan2(Y - 640, X - 300) / RAD * 0.7, w: [27, 19], la: 0, xoe: 0.9, k: moc(ta, this.D) })
          let s = ''; for (let i = 0; i < 16; i++) { const a = 1.3 + i * 0.235, u = (ta - a) / 0.8; if (u > 0 && u < 1) { const P = this.khan(a); s += cham(f(P[0] + (le(i, 46) - 0.5) * 110), f(P[1] + 50 + 210 * u * u), f((7 + 7 * le(i, 47)) * (1 - u)), i % 2 ? '#a89a7a' : BUI1) } }
          for (const [a, X1, Y1, r] of [[6.05, 500, 240, 54], [6.35, 872, 330, 62], [6.75, 470, 470, 44], [7.2, 846, 620, 52], [7.6, 610, 200, 46]]) { const w = xung(ta, a, a + 0.7); if (w) s += sao(X1, Y1, r * w, M.trang) } const lo = (ta - 5.95) / 0.8; viet(loe, lo > 0 && lo < 1 ? `<clipPath id="${id}k"><path d="${O}"/></clipPath><g clip-path="url(#${id}k)"><path transform="translate(${f(tron(180, 1100, lo))} 0)" d="M40 100H110L-60 740H-130ZM140 100H160L-10 740H-30Z" fill="#fffdf6" opacity=".55"/></g>` : '')
          viet(tr, s)
        }
      },
    },
  })

  /* ================= 拆 拼: cùng một con robot, cùng chỗ bày, 拼 là 拆 chạy ngược ================= */
  const RL = M.lam, RL_DAM = '#41739b', RV = '#e2a23e', RV_DAM = '#c0842c', TAM = '#edf3f2'
  /** Mắt của đồ vật: hai mắt cách nhau 2x, cỡ r. kieu: 'cham' 'tron' 'vui' 'chat' 'do'. nham 0…1. */
  const matVat = (x, y, r, kieu = 'cham', nham = 0, gx = 0, gy = 0, mau = M.muc) => [-1, 1].map((s) => { const X = x * s + gx * r * 0.7, Y = y + gy * r * 0.7, d = kieu === 'vui' ? `M${f(X - r * 1.35)} ${f(Y + r * 0.5)}Q${f(X)} ${f(Y - r * 1.5)} ${f(X + r * 1.35)} ${f(Y + r * 0.5)}` : kieu === 'chat' ? `M${f(X + s * r * 1.2)} ${f(Y - r)}L${f(X - s * r)} ${f(Y)}L${f(X + s * r * 1.2)} ${f(Y + r)}` : `M${f(X - r * 1.2)} ${f(Y)}H${f(X + r * 1.2)}`; return kieu === 'cham' || kieu === 'tron' ? E(X, Y, r * (kieu === 'tron' ? 1.4 : 1), Math.max(2.4, r * (kieu === 'tron' ? 1.4 : 1) * (1 - 0.88 * nham)), mau) : vach(d, mau, f(r * 0.72)) }).join('')
  /** Chớp mắt đều đặn. */
  const chopNhe = (t, lech = 0) => { const u = du(t + lech, 1.55); return u < 0.17 ? S((u / 0.17) * PI) : 0 }
  const roBot = (phan, { mat = 'cham', nham = 0, gx = 0, gy = 0, den = 1, kep: kp = 0, mieng: mg = 0 } = {}) => {
    if (phan === 'dau') return hop(-28, 62, 28, 92, 6, THEP_DAM) + vach('M0-70V-108', THEP_DAM, 9) + cham(0, -114, 15, den > 0.5 ? '#f0913c' : '#b3aca0') + (den > 0.5 ? cham(-4, -118, 5, '#fbd9a8') : '') + hop(-122, -28, 122, 28, 10, RV) + hop(-106, -74, 106, 74, 30, RL) + hop(-84, -50, 84, 48, 24, TAM) + matVat(37, -8, 13, mat, nham, gx, gy) + (mg > 0.05 ? mien(`M-22 20H22Q20 ${f(20 + 24 * mg)} 0 ${f(20 + 24 * mg)}Q-20 ${f(20 + 24 * mg)}-22 20Z`, M.muc) : vach('M-16 26H16', M.muc, 6))
    if (phan === 'than') return hop(-112, -104, 112, 104, 34, RL) + E(0, -98, 34, 8, '#2d5272') + [-1, 1].map((s) => cham(s * 104, -58, 21, '#2d5272') + E(s * 52, 99, 25, 7, '#2d5272')).join('') + hop(-70, -50, 70, 56, 18, TAM) + cham(-30, -12, 21, RL_DAM) + vach('M-30-12L-20-24', M.trang, 6) + [[22, M.son], [50, RV]].map(([x, m]) => cham(x, -14, 11, m)).join('') + vach('M-44 32H44', RL_DAM, 8)
    if (phan[0] === 't') { const o = 7 * kp; return hop(-17, 6, 17, 108, 14, RV) + vach('M-17 58H17', RV_DAM, 6) + vach(`M${f(-22 - o)} 160C${f(-38 - o)} 134-20 118 0 118C20 118 ${f(38 + o)} 134 ${f(22 + o)} 160`, THEP_DAM, 18) + hop(-22, 98, 22, 122, 7, RL) + cham(0, 0, 24, THEP) + cham(0, 0, 10, THEP_DAM) }
    return hop(-17, -10, 17, 26, 6, THEP) + hop(-23, 12, 23, 112, 14, RV) + vach('M-23 60H23', RV_DAM, 6) + mien(goc([[-36, 102, 14], [36, 102, 14], [54, 150, 12], [-54, 150, 12]]), RL) + vach('M-44 143H44', RL_DAM, 8)
  }
  const RK = 1.1, RX = 604, RY = 846
  /** Từng phần: chỗ lắp [x, y, góc], chỗ bày, chỗ tay nắm (toạ độ của phần ấy), hướng rút ra. Thứ tự là thứ tự tháo. */
  const PHAN = [
    { p: 'dau', o: [0, -438, 0], b: [862, 668, 7], tay: [-136, 6], ra: [0, -26] },
    { p: 'tayT', o: [-124, -304, 7], b: [414, 872, -90], tay: [-6, 56], ra: [-24, 0] },
    { p: 'tayP', o: [124, -304, -7], b: [604, 948, 90], tay: [-6, 56], ra: [26, 0] },
    { p: 'chanT', o: [-52, -150, 0], b: [716, 796, 0], tay: [-16, 46], ra: [-22, 10] },
    { p: 'chanP', o: [52, -150, 0], b: [862, 796, 0], tay: [-16, 46], ra: [22, 10] },
  ].map((q, i) => ({ ...q, o: [RX + q.o[0] * RK, RY + q.o[1] * RK, q.o[2]], a: 1.2 + i * 0.94 }))
  const RHET = PHAN.at(-1).a + 0.76
  /** Phần i ở giờ tháo t: [x, y, góc, đã rời 0…1]. */
  const viTri = (q, t) => { const w = t - q.a, lac = khoang(w, 0, 0.32, 0.08), r = kep(w / 0.3), u = kep((w - 0.3) / 0.42), e = muot(u); const A = [q.o[0] + q.ra[0] * r * r, q.o[1] + q.ra[1] * r * r, q.o[2] + 6 * S(w * 42) * lac]; return [tron(A[0], q.b[0], e), tron(A[1], q.b[1], e) - (q.p === 'dau' ? 120 : 90) * 4 * u * (1 - u) * 0.8 - (w > 0.72 ? 13 * xung(w, 0.72, 0.9) : 0), tron(A[2], q.b[2], e), u] }
  const thanRB = (t) => { const [c, d] = [PHAN[3], PHAN[4]], u1 = kep((t - c.a - 0.3) / 0.22), v = kep((t - d.a - 0.3) / 0.2); return [RX, tron(RY - 246 * RK, 656, v * v) - 16 * xung(t, d.a + 0.5, d.a + 0.68), (-7 * nay(u1) - 3 * rung(t, c.a + 0.5, 14, 4)) * (1 - v)] }
  const tayPhan = (q, P) => { const g = P[2] * RAD, x = q.tay[0] * RK, y = q.tay[1] * RK; return [P[0] + x * C(g) - y * S(g), P[1] + x * S(g) + y * C(g)] }
  /** Bàn tay ở giờ tháo t; trước và sau thì nghỉ ở N. */
  const tayThao = (t, N) => { const D = PHAN[0], Z = PHAN.at(-1); if (t < D.a) return lat(N, tayPhan(D, viTri(D, D.a)), len(t, D.a - 0.42, 0.4)); if (t > Z.a + 0.76) return lat(tayPhan(Z, viTri(Z, 99)), N, len(t, Z.a + 0.8, 0.4)); let i = 0; while (i < 4 && t >= PHAN[i + 1].a) i++; const q = PHAN[i], w = t - q.a, X = tayPhan(q, viTri(q, t)); return w < 0.74 || i > 3 ? X : lat(X, tayPhan(PHAN[i + 1], viTri(PHAN[i + 1], t)), muot((w - 0.74) / 0.2)) }
  /** nguoc: 0 là 拆, 1 là 拼. */
  const canhRobot = (nguoc) => {
    const D = nguoc ? 9.4 : 8.6, TT = RHET + 1.35, gio1 = (t) => (nguoc ? TT - t : t), XONG = nguoc ? TT - PHAN[0].a + 0.05 : RHET
    return {
      lon: 5.4, dat: 880, D, vai: { muc: { ai: 'muctinh', x: 210, the: { T: 'ep' }, them: [nguoc ? `mieng -36:1.2 ${f(XONG)} hau ${f(XONG + 0.55)} cuoito ${D - 0.3} 0` : `mieng -36:1.2 1.2 ngang ${f(XONG + 0.1)} cuoito ${D - 0.3} 0`] } },
      dien: [...(nguoc ? [`${XONG} muc mat tron 0.5`, `${XONG + 0.55} muc mat vui 2.6`] : ['1.55 muc mat tron 0.35', `${XONG + 0.15} muc mat vui 1.7`])],
      sua(the, ta, vai) {
        const p = the.muc, t = gio1(ta), dang = khoang(ta, 0.9, XONG + 0.2, 0.3), H = tayThao(t, [330, 760]); nin(vai.muc.m, p, ta, D, 0.4); giauTay(p, 'P'); let k = 0; for (const q of PHAN) k += khoang(t, q.a, q.a + 0.3, 0.08) - 1.2 * xung(t, q.a + 0.28, q.a + 0.55)
        p.rot += dang * (2 + (H[0] - 420) / 80) - 4 * k; p.dx += dang * (H[0] - 420) / 70 - 3 * k; p.q += 0.03 * k; chanDung(p); ngo(vai, the, 'muc', H, dang); ngo(vai, the, 'muc', nguoc ? [RX, 400] : [660, 800], khoang(ta, XONG + 0.2, D - 0.6, 0.25)); p.dy -= 8 * Math.abs(S((ta - XONG - 0.5) * 6.4)) * khoang(ta, XONG + 0.5, XONG + 1.5, 0.1)
      },
      dung(x) {
        const nen = san(x, 742), g = nhomTruoc(x.vai.muc.m), t1 = tayMem(x, 'muc'), tr = el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          nen(hien); const t = gio1(ta), h = hien, B = thanRB(t), V = PHAN.map((q) => viTri(q, t)), vay = nguoc ? khoang(ta, XONG + 0.5, D - 0.6, 0.35) : 0, w = S((ta - XONG) * 9), nhun = nguoc ? 0.045 * rung(ta, XONG + 0.02, 20, 5) - 0.02 * Math.abs(S((ta - XONG) * 6.4)) * vay : 0, song1 = nguoc ? ta > XONG : t < PHAN[0].a + 0.3
          const dau = V[0], tren = [V[1][3] <= 0, V[2][3] <= 0], ve = (i, them = {}) => { const [X, Y, g1] = V[i], q = PHAN[i], ty = i > 2 && V[i][3] <= 0 ? 0 : 1; return dat(roBot(q.p, them), X, Y - (Y < 700 ? 60 * nhun * ty * 6 : 0), g1, RK * kep(h, 0, 1.05)) }
          const mat = nguoc ? (ta < XONG ? 'cham' : ta < XONG + 0.55 ? 'tron' : ta < D - 0.7 ? 'vui' : 'cham') : khoang(t, 1.2, 1.9, 0.02) > 0.5 ? 'tron' : 'cham', xa = V[0][3] >= 1
          const O = { mat, nham: ta > 1.2 ? chopNhe(ta, 0.6) : 0, den: song1 ? 1 : 0, gx: xa ? -0.95 * (nguoc ? 1 : len(ta, 2.2, 0.2)) : -0.5 * (1 - vay), gy: xa ? 0.35 : 0, mieng: nguoc ? nay((ta - XONG - 0.55) / 0.3) * (ta < D - 0.7 ? 1 : 0) : 0 }
          let s = ''; const bong = (X, Y, r) => E(X, Y, r * h, 8 * h, SAN_DAM); s += bong(RX, tron(RY + 2, 772, kep((t - PHAN[4].a - 0.3) / 0.2)), 124); if (xa) s += bong(862, 772, 108); for (const i of [1, 2]) if (V[i][3] >= 1) s += bong(i < 2 ? 508 : 510, PHAN[i].b[1] + 24, 96); for (const i of [3, 4]) if (V[i][3] >= 1) s += bong(PHAN[i].b[0], 962, 62)
          const than = dat(roBot('than'), B[0], B[1] - 120 * nhun, B[2], RK * kep(h, 0, 1.05)), kepT = khoang(ta, XONG + 0.5, D - 0.8, 0.2) * Math.abs(S((ta - XONG) * 5)) * (nguoc ? 0 : 1)
          if (vay > 0.01) V[2] = [V[2][0], V[2][1], tron(-7, -146 + 20 * w, vay), 0]
          // Phần còn gắn thì nằm sau thân, phần đang bay hoặc đã bày thì nằm trước.
          const gan = [3, 4, 0, 1, 2].filter((i) => V[i][3] <= 0), roi = [0, 1, 2, 3, 4].filter((i) => V[i][3] > 0).sort((a, b) => V[a][1] - V[b][1])
          viet(g, s + gan.filter((i) => i !== 1 && i !== 2).map((i) => ve(i, i ? {} : O)).join('') + than + gan.filter((i) => i === 1 || i === 2).map((i) => ve(i, { kep: i === 2 ? vay : 0 })).join('') + roi.map((i) => ve(i, i ? { kep: i === 2 ? kepT : 0 } : O)).join(''))
          const nghi = m.raSan(the.muc, [40, -13]); let H = tayThao(t, nghi), xoe = khoang(ta, 0.95, XONG + 0.15, 0.2), g0 = -22, g1 = tron(90, Math.atan2(H[1] - 640, H[0] - 320) / RAD * 0.6, xoe); if (nguoc) { const v = khoang(ta, XONG + 0.55, D - 0.5, 0.3); H = lat(H, m.raSan(the.muc, [43 + 5 * w, -92]), v); g1 = tron(g1, -70 + 14 * w, v); xoe = Math.max(xoe, v) }
          t1(the, [21, -40], H, { g0, g1, w: [25, 17], la: 7 * (1 - xoe), xoe: xoe * 0.85, k: moc(ta, D) })
          let o = ''; for (const [i, q] of PHAN.entries()) { const c = ta - (nguoc ? TT - q.a - 0.3 : q.a + 0.3); o += toe(q.o[0], q.o[1] + (i ? 0 : 84) - (i > 2 ? 4 : 0), c / 0.3, { n: 9, r: i ? 34 : 56, d: 56, w: 12 }); if (!nguoc) o += bui(q.b[0], i > 2 ? 962 : i ? q.b[1] + 22 : 772, (ta - q.a - 0.72) / 0.4, 0.75) }
          if (nguoc) { for (const [a, X, Y, r] of [[XONG + 0.1, 470, 300, 46], [XONG + 0.3, 770, 260, 58], [XONG + 0.75, 800, 520, 40]]) { const z = xung(ta, a, a + 0.7); if (z) o += sao(X, Y, r * z, M.nghe) } } else o += bui(RX, 772, (ta - PHAN[4].a - 0.5) / 0.5, 1.5)
          viet(tr, o)
        }
      },
    }
  }
  DO_CANH.roBot = roBot
  Object.assign(CANH, { 拆: canhRobot(0), 拼: canhRobot(1) })

  /* ================= 造: tên lửa thật khớp dần vào bản vẽ nét đứt rồi phóng lên ================= */
  const TL = { than: 'M-78-400H78C112-292 112-152 76-56H-76C-112-152-112-292-78-400Z', mui: 'M-78-400H78C66-472 38-540 0-576C-38-540-66-472-78-400Z', canhT: 'M-98-190C-142-156-166-94-168 2L-140-22C-120-40-96-50-76-56C-88-92-96-132-98-190Z', canhP: 'M98-190C142-156 166-94 168 2L140-22C120-40 96-50 76-56C88-92 96-132 98-190Z', ong: 'M-50-58H50L64-8H-64Z', cua: 'M-42-314a42 42 0 1 0 84 0a42 42 0 1 0-84 0Z' }
  const veTL = { than: () => mien(TL.than, M.trang) + mien('M44-400H78C112-292 112-152 76-56H40C74-152 74-292 44-400Z', '#dbe1e1') + vach('M-88-112H88', M.son, 15), mui: () => mien(TL.mui, M.son) + mien('M46-400H78C66-472 38-540 0-576C28-524 42-470 46-400Z', '#a32c22'), canhT: () => mien(TL.canhT, M.son), canhP: () => mien(TL.canhP, '#a32c22'), ong: () => mien(TL.ong, THEP_DAM) + vach('M-56-26H56', '#5d6a70', 7), cua: () => mien(TL.cua, THEP_DAM) + cham(0, -314, 29, NUOC_NHAT) + vach('M-16-322Q-12-334 0-336', M.trang, 6) }
  DO_CANH.tenLua = { D: TL, ve: veTL }
  const PHONG = 6.75, BV = { x: 700, y: 818, x0: 470, x1: 930, y0: 118, y1: 884 }
  /** Từng mảnh: giây tay bưng tới, giây khớp vào, chỗ tay cầm (toạ độ tên lửa). */
  const MANH = [['than', 1.4, 1.86, [-96, -230]], ['ong', 1.4, 1.86, null], ['mui', 2.98, 3.4, [-58, -470]], ['canhT', 4.3, 4.68, [-138, -80]], ['canhP', 4.3, 4.68, [130, -100]], ['cua', 4.98, 5.3, [-30, -314]]]
  Object.assign(CANH, {
    造: {
      lon: 5.4, dat: 900, D: 9.4, vai: { muc: { ai: 'muctinh', x: 212, the: { T: 'ep' }, them: ['mieng -36:1.2 1.4 ngang 5.4 cuoi 6.05 hau 6.95 cuoito 9.1 0'] } },
      dien: ['2.02 muc mat chat 0.9', '3.62 muc mat chat 0.16', '3.98 muc mat chat 0.16', '5.45 muc mat vui 0.65', '6.1 muc mat tron 0.9', '7.75 muc mat vui 1.35'],
      bay: (t) => (t < PHONG ? 0 : 560 * (t - PHONG) ** 2 + 40 * (t - PHONG)),
      /** Hai tay: A bưng mảnh, B cầm đồ nghề. Mỗi tay [x, y, hướng rời vai, hướng tới]. */
      tayA(t, N) { const L = [[1.02, [470, 170, -60, -20]]]; for (const [ten, a, b, q] of MANH) if (q && ten !== 'canhP') { L.push([a - 0.04, [400, 600, -20, 0]], [b, [BV.x + q[0], BV.y + q[1], -34, 0]], [b + 0.08, [BV.x + q[0], BV.y + q[1], -34, 0]]) } L.push([5.75, [...N, 10, 90]]); const cu = [[0.3, [...N, 10, 90]], [0.62, [470, 170, -60, -20]]]; return khoa(t, [...cu, ...L]) },
      tayB(t, N) {
        const n = [...N, 20, 95], han = tron(-70, 78, len(t, 2.08, 0.82)) + 3 * S(t * 31)
        if (t > 1.9 && t < 3.3) return lat(n, [BV.x + han - 96, BV.y - 56 + 60, -4, -18], khoang(t, 1.9, 3.25, 0.2)); if (t > 3.3 && t < 4.24) return lat(n, [548, 196, -64, -30], khoang(t, 3.3, 4.24, 0.2))
        if (t > 4.24 && t < 5) return lat(n, lat([420, 660, 0, 0], [BV.x + 128, BV.y - 92, -4, -10], len(t, 4.36, 0.32)), khoang(t, 4.24, 5, 0.12)); return n
      },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, A = this.tayA(ta, [330, 780]), v = khoang(ta, 0.4, 5.6, 0.3); nin(m, p, ta, this.D, 0.4); giauTay(p, 'P'); p.rot += v * (2 + (A[0] - 480) / 60) + 3 * khoang(ta, 1.95, 2.9, 0.2); p.dx += v * (A[0] - 480) / 60; for (const a of [3.62, 3.98]) p.rot += 3 * xung(ta, a - 0.05, a + 0.2) - 4 * xung(ta, a - 0.3, a - 0.02)
        const so = khoang(ta, 6.05, 7.3, 0.2); p.dx += 0.8 * S(ta * 55) * so; p.rot -= 3 * so; p.q += 0.05 * so - 0.05 * len(ta, 7.3, 0.4) * (1 - len(ta, 8.7, 0.4)); p.dy -= 9 * Math.abs(S((ta - 7.6) * 6)) * khoang(ta, 7.6, 8.7, 0.1); chanDung(p)
        ngo(vai, the, 'muc', ta < 1.1 ? [700, 500] : ta > 1.95 && ta < 2.95 ? [700, 762] : [A[0] + 60, A[1]], khoang(ta, 0.3, 5.5, 0.25)); ngo(vai, the, 'muc', [BV.x, Math.max(-900, 560 - this.bay(ta))], khoang(ta, 5.5, 8.6, 0.25))
      },
      dung(x) {
        const m = x.vai.muc.m, nen = san(x, 806), to = nhomTruoc(m), tl = nhomTruoc(m), tb = tayMem(x, 'muc'), ta1 = tayMem(x, 'muc'), tr = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), mo = Math.min(len(ta, 0.62, 0.42) * 0.94 + 0.06, 1) * (ta > this.D - 0.6 ? 1 - len(ta, this.D - 0.55, 0.4) : 1), y1 = tron(BV.y0 + 10, BV.y1, mo), tren = kep(ta / 0.3) * h, rg = khoang(ta, 6.05, 7.5, 0.25)
          // Tờ bản vẽ xanh trải từ trên xuống, tên lửa vẽ nét đứt.
          const id = (to.idc ??= maId('bv')), net = len(ta, 0.85, 0.55), xo = 5 * S(ta * 21) * rg, D1 = (d, w = 7) => `<path d="${d}" fill="none" stroke="${M.trang}" stroke-width="${w}" stroke-dasharray="20 15" stroke-linecap="round" stroke-linejoin="round"/>`
          viet(to, h < 0.02 ? '' : `<g transform="translate(${f(xo)} 0) scale(1 1)" opacity="${f(tren * 100) / 100}"><clipPath id="${id}"><path d="M${BV.x0} ${BV.y0 - 6}H${BV.x1}V${f(y1)}H${BV.x0}Z"/></clipPath><g clip-path="url(#${id})">${hop(BV.x0, BV.y0 - 10, BV.x1, BV.y1 + 30, 0, '#4577a8')}${vach([1, 2, 3, 4].map((i) => `M${BV.x0 + 92 * i} ${BV.y0}V${BV.y1}`).join('') + [1, 2, 3, 4, 5, 6, 7].map((i) => `M${BV.x0} ${BV.y0 + 96 * i}H${BV.x1}`).join(''), '#5a89b6', 3)}<g opacity="${f(net * 100) / 100}" transform="translate(${BV.x} ${BV.y})">${D1(TL.than + TL.mui + TL.canhT + TL.canhP + TL.ong + TL.cua)}${vach('M-200-576V2M-212-576H-188M-212 2H-188', '#a9c9e4', 5)}</g></g>${hop(BV.x0 - 22, BV.y0 - 22, BV.x1 + 22, BV.y0 + 8, 14, '#7d4f28')}${hop(BV.x0 - 6, y1 - 13, BV.x1 + 6, y1 + 15, 13, '#35618d')}</g>`)
          // Các mảnh thật bay vào đúng nét.
          const bay = this.bay(ta), rx = 5 * S(ta * 62) * khoang(ta, 6.05, 7.2, 0.15), k0 = kep((this.D - ta) / 0.3); let s = ''
          if (bay < 1300) { const l = ta < 5.95 ? 0 : tron(0.35, 1, len(ta, 6.4, 0.4)); if (l) s += `<g transform="translate(0 -14) scale(1 -1)">${luaBep(0, 0, 60 * kep((ta - 5.95) / 0.15), 270 * l * kep((ta - 5.95) / 0.15), ta, { n: 5 })}</g>`
            for (const n of ['ong', 'canhT', 'canhP', 'than', 'mui', 'cua']) { const [, a, b, q] = MANH.find((z) => z[0] === n), u = kep((ta - a) / (b - a)); if (u <= 0) continue; const e = muot(u), c = n === 'cua' ? [0, -314] : n === 'mui' ? [0, -480] : n === 'canhT' ? [-120, -90] : n === 'canhP' ? [120, -90] : [0, -230], X = tron(n === 'canhP' ? 60 : -300, 0, e), Y = tron(n === 'mui' ? 220 : n === 'cua' ? 90 : 10, 0, e) - 60 * S(u * PI), z = (0.35 + 0.65 * e) * (1 + 0.1 * rung(ta, b, 22, 8)); s += `<g transform="translate(${f(X)} ${f(Y)}) translate(${c.join(' ')}) rotate(${f(-26 * (1 - e))}) scale(${z.toFixed(3)}) translate(${-c[0]} ${-c[1]})">${veTL[n]()}</g>` }
            if (ta > 2.15) s += vach(`M-74-58H${f(tron(-74, 74, len(ta, 2.08, 0.82)))}`, pha('#f7c948', THEP_DAM, len(ta, 2.9, 0.8)), 9)
            const mt = nay((ta - 5.42) / 0.25); if (mt > 0.02) s += dat(matVat(29, 0, 11.5, ta < 5.75 ? 'tron' : ta < 6.2 ? 'vui' : ta < PHONG + 0.1 ? 'chat' : 'vui') + (ta > PHONG ? DO_CANH.mieng('cuoi', 2.2) : '').replace('<g', '<g style="--mat:#1d1a16"').replace(/^(.*)$/, (q) => (q ? `<g transform="translate(0 34)">${q}</g>` : '')), 0, -204, 0, 1, mt) }
          viet(tl, s && `<g transform="translate(${f(BV.x + rx)} ${f(BV.y - bay)})" opacity="${f(k0 * 100) / 100}">${s}</g>`)
          const N = m.raSan(the.muc, [40, -13]), N2 = m.raSan(the.muc, [34, -10]), A = this.tayA(ta, N), B = this.tayB(ta, N2), k = moc(ta, this.D), xa = khoang(ta, 0.4, 5.6, 0.15), reo = khoang(ta, 7.5, 8.95, 0.25), A1 = lat(A, [...m.raSan(the.muc, [52 + 4 * S(ta * 12), -92]), -20, -70], reo)
          ta1(the, [21, -42], [A1[0], A1[1]], { g0: A1[2], g1: A1[3], w: [25, 17], la: 7 * (1 - xa), xoe: 0.85 * Math.max(xa, reo), k }); tb(the, [25, -28], [B[0], B[1]], { g0: B[2], g1: B[3], w: [22, 15], la: 8, k: k * khoang(ta, 1.85, 5.1, 0.12) })
          // Mỏ hàn toé lửa, cái búa gõ hai nhát.
          let o = ''; const mh = khoang(ta, 1.98, 3.16, 0.12); if (mh > 0.02) { const X = B[0] + 96, Y = B[1] - 60; o += dat(vach('M0 0L-30 18', '#d0a15c', 13) + vach('M-28 17L-104 62', '#4a5257', 25) + vach('M-60 36L-46 62', '#c93a2e', 13), X, Y, 0, 1.3 * mh); if (ta > 2.06 && ta < 2.94) { o += sao(X, Y, 66 + 22 * S(ta * 47), '#fff2b8') + cham(f(X), f(Y), f(15 + 5 * S(ta * 61)), M.trang); for (let i = 0; i < 18; i++) { const u = du(ta * 2.6 + i * 0.618), a = (-165 + 150 * le(i, 51)) * RAD, v = 130 + 170 * le(i, 52); o += cham(f(X + C(a) * v * u), f(Y + S(a) * v * u + 170 * u * u), f(11 * (1 - u)), i % 3 ? '#f7c948' : '#f0913c') } } }
          const bu = khoang(ta, 3.32, 4.22, 0.12); if (bu > 0.02) { const g = khoa(ta, [[3.38, 40], [3.5, 30], [3.62, 90], [3.7, 78], [3.86, 26], [3.98, 91], [4.1, 60]]); o += dat(vach('M0 26V-112', GO_DAM, 21) + mien(goc([[-52, -152, 8], [36, -152, 8], [46, -146, 4], [46, -102, 4], [36, -96, 8], [-52, -96, 8]]), '#5f6d73') + hop(30, -150, 47, -98, 5, THEP), B[0] + 4, B[1], g, bu) }
          for (const a of [3.62, 3.98]) o += toe(BV.x, BV.y - 582, (ta - a) / 0.28, { n: 7, r: 34, d: 74, w: 13, g0: -170, g1: -10 }); for (const [n, , b] of MANH) if (n !== 'ong') { const c = { than: [-92, -230], mui: [0, -400], canhT: [-140, -120], canhP: [140, -120], cua: [0, -314] }[n]; o += toe(BV.x + c[0], BV.y + c[1], (ta - b) / 0.28, { n: 8, r: n === 'cua' ? 48 : 40, d: 48, w: 11 }) }
          // Khói cuộn dưới đuôi, ở lại sau khi tên lửa đi.
          const kk = khoang(ta, 5.95, 8.9, 0.5); if (kk > 0.02) for (let i = 0; i < 20; i++) { const v = le(i, 53), a = 6 + 0.09 * i, w = (ta - a) / (1.6 + v); if (w <= 0 || w >= 1) continue; const s1 = i % 2 ? 1 : -1, q = 1 - (1 - w) ** 2.4; o += cham(f(BV.x + s1 * (20 + 230 * le(i, 54)) * q), f(852 + 26 * le(i, 55) - 70 * w * v), f((30 + 40 * v) * nay(w * 4) * (1 - w * w)), i % 4 ? M.trang : '#e3e0d6') }
          viet(tr, o)
        }
      },
    },
  })
}
