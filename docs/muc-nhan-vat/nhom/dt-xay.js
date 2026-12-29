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
  /** Lớp đồ (toạ độ sân) nằm trên thân mực, dưới cánh tay tayMem vẽ trước mặt. Gọi SAU tayMem; gọi sau thì nằm dưới. */
  const nhomSan = (x, ten) => { const m = x.vai[ten].m, g = el(null, 'g'), ve = m.ve; m.gCam.after(g); m.ve = function (p, o) { ve.call(m, p, o); const [a, b, c, q, X, Y] = m.maTran({ ...p, q: p.q - S((o?.t ?? 0) * 1.9 + m.ph) * 0.011 * (o?.tho ?? 1) }), z = a * q - b * c; g.setAttribute('transform', `matrix(${[q / z, -b / z, -c / z, a / z, (c * Y - q * X) / z, (b * X - a * Y) / z].map((v) => v.toFixed(5)).join(' ')})`) }; return g }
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
  const BUNTUA = Array.from({ length: 22 }, (_, i) => { const u = 0.5 + 0.5 * ((i >> 1) / 10); return [i % 2, u, (le(i, 2) - 0.5) * 50, [44, 24, 38, 18, 46, 30][i % 6] - (u < 0.55 ? 8 : 0), 1.75 + 2.1 * du(i * 0.618)] })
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
            let c = '', nh = ''; for (const [i, u, d, r, t0] of BUNTUA) { if (i !== a) continue; const z = 1 - len(ta, t0, 0.5), P = tay[i](u), X = P[0] + P[2] * d, Y = P[1] + P[3] * d + 20 * (1 - z), q = r * z * kep(k * 1.4 - 0.4); if (z < 0.02) continue; c += cham(f(X), f(Y), f(q), BUN); if (r > 45) nh += E(X + 5, Y - 9, q * 0.34, q * 0.17, BUN_NHAT); if (r > 41) so += vach(`M${f(P[0])} ${f(P[1] + 18)}v${f((24 + 13 * S(ta * 2 + d)) * z)}`, BUN, f(15 * z)) }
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
      tayA(t, N) { const L = [[1.02, [470, 170, -60, -20]]]; for (const [ten, a, b, q] of MANH) if (q && ten !== 'canhP') { L.push([a - 0.04, [400, 600, -20, 0]], [b, [BV.x + q[0], BV.y + q[1], -34, 0]], [b + 0.08, [BV.x + q[0], BV.y + q[1], -34, 0]]) } L.push([5.62, [...N, 10, 90]]); const cu = [[0.3, [...N, 10, 90]], [0.62, [470, 170, -60, -20]]]; return khoa(t, [...cu, ...L]) },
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
          if (bay < 1300) { const l = ta < 5.95 ? 0 : tron(0.35, 1, len(ta, 6.4, 0.4)); if (l) s += `<g transform="translate(0 -14) scale(1 -1)">${luaBep(0, 0, 60 * kep((ta - 5.95) / 0.15), Math.min(270 * l, 44 + bay) * kep((ta - 5.95) / 0.15), ta, { n: 5 })}</g>`
            for (const n of ['ong', 'canhT', 'canhP', 'than', 'mui', 'cua']) { const [, a, b, q] = MANH.find((z) => z[0] === n), u = kep((ta - a) / (b - a)); if (u <= 0) continue; const e = muot(u), c = n === 'cua' ? [0, -314] : n === 'mui' ? [0, -480] : n === 'canhT' ? [-120, -90] : n === 'canhP' ? [120, -90] : [0, -230], X = tron(n === 'canhP' ? 60 : -300, 0, e), Y = tron(n === 'mui' ? 220 : n === 'cua' ? 90 : 10, 0, e) - 60 * S(u * PI), z = (0.35 + 0.65 * e) * (1 + 0.1 * rung(ta, b, 22, 8)); s += `<g transform="translate(${f(X)} ${f(Y)}) translate(${c.join(' ')}) rotate(${f(-26 * (1 - e))}) scale(${z.toFixed(3)}) translate(${-c[0]} ${-c[1]})">${veTL[n]()}</g>` }
            if (ta > 2.15) s += vach(`M-74-58H${f(tron(-74, 74, len(ta, 2.08, 0.82)))}`, pha('#f7c948', THEP_DAM, len(ta, 2.9, 0.8)), 9)
            const mt = nay((ta - 5.58) / 0.22); if (mt > 0.02) s += dat(matVat(29, 0, 11.5, ta < 5.85 ? 'tron' : ta < 6.2 ? 'vui' : ta < PHONG + 0.1 ? 'chat' : 'vui') + (ta > PHONG ? DO_CANH.mieng('cuoi', 2.2) : '').replace('<g', '<g style="--mat:#1d1a16"').replace(/^(.*)$/, (q) => (q ? `<g transform="translate(0 34)">${q}</g>` : '')), 0, -204, 0, 1, mt) }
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

  /* ================= 澡: cả con đứng dưới vòi sen, bọt làm mũ, kéo khăn kỳ lưng ================= */
  const MU = Array.from({ length: 17 }, (_, i) => { const u = i / 16; return [-34 + 68 * u, -92 - 34 * S(u * PI) + 9 * (le(i, 61) - 0.5), 8.5 + 6 * le(i, 62)] }).concat(Array.from({ length: 6 }, (_, i) => [-15 + 6 * i, -128 - 9 * S(((i + 0.5) / 6) * PI), 8 + 4 * le(i, 63)]))
  Object.assign(CANH, {
    澡: {
      lon: 6, dat: 912, D: 8.6, vai: { vit: { ai: 'convit', x: 846, y: 930, lon: 0.42, rieng: 1 }, muc: { ai: 'muctinh', x: 462, them: ['mieng -36:1.2 0.4 ngang 1.35 hau 2 cuoi 4.6 cuoito 8.3 0', 'maHong 2.4 8.3'] } },
      dien: ['0.4 muc nhin len', '1.15 muc mat chat 0.8', '2 muc nhin ta', '2.1 muc mat vui 6.1', '3 vit mat vui 1', '5 vit mat vui 3'],
      sua(the, ta, vai) {
        const p = the.muc, k = khoang(ta, 2.1, 8, 0.4), w = S(ta * 6.2); nin(vai.muc.m, p, ta, this.D, 0.4); giauTay(p); p.q += 0.09 * rung(ta, 1.15, 20, 5) + 0.018 * Math.abs(w) * k; p.rot += 6 * w * k; p.dx += 3 * w * k; chanDung(p)
        const v = the.vit; v.hien = Math.min(nay((ta - 0.45) / 0.4), muot((this.D - 0.15 - ta) / 0.35)); v.rot += -7 * w * k; v.dy -= 3 * Math.abs(w) * k
      },
      dung(x) {
        const s = el(x.sau, 'g'), khan = nhomTruoc(x.vai.muc.m), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), g = el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          const h = kep(hien), nuoc = khoang(ta, 1.05, 8.1, 0.16), Y = (1 - h) * -420; let o = E(500, 926, 440 * h, 46 * h, '#c3dbe3') + E(500, 922, 400 * h, 36 * h, '#d8e9ee')
          o += `<g transform="translate(0 ${f(Y)})">${vach('M930 880V160C930 96 880 84 820 84H462V120', THEP_DAM, 34) + vach('M930 880V160C930 96 880 84 820 84H462V120', THEP, 24) + mien('M340 168C348 116 400 108 462 108S576 116 584 168Z', THEP) + hop(330, 160, 594, 180, 9, THEP_DAM)}${dat(hop(-44, -12, 44, 12, 12, THEP) + cham(0, 0, 17, THEP_DAM), 930, 560, 90 * len(ta, 0.92, 0.2))}</g>`
          // Tia nước rơi thẳng từ vòi, chỗ có người thì đậu trên đầu.
          let tia = '', truoc = ''; if (nuoc > 0.02) for (let i = 0; i < 26; i++) { const X = 344 + 236 * ((i * 0.618) % 1), u = du(ta * 1.9 + i * 0.37), X1 = X + (X - 462) * 0.5 * u, day = Math.abs(X1 - 462) < 116 ? 282 + Math.abs(X1 - 462) * 0.7 : 905, y = tron(186, 960, u); if (y < day && y - 186 < 2600 * (ta - 1.05)) tia += `M${f(X1)} ${f(y)}l${f((X - 462) * 0.03)} ${f(Math.min(54, day - y))}` }
          viet(s, o + (tia && vach(tia, NUOC, 8)))
          for (let i = 0; i < 9 && nuoc > 0.5; i++) { const u = du(ta * 2.2 + i / 9), d = i % 2 ? 1 : -1; truoc += cham(f(462 + d * (70 + 150 * u)), f(262 - 60 * S(u * PI) + 110 * u * u), f(8 * (1 - u)), NUOC_NHAT) }
          // Khăn hồng vắt sau lưng, hai tay kéo chéo qua lại.
          const k = khoang(ta, 1.95, 8.05, 0.35), w = S(ta * 12.4) * k, N = [m.raSan(the.muc, [-42, -13]), m.raSan(the.muc, [42, -13])], A = lat(N[0], [214 - 34 * w, 762 + 34 * w], k), B = lat(N[1], [712 - 34 * w, 420 + 34 * w], k)
          viet(khan, k > 0.05 ? vach(`M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}`, '#d4607f', 62 * k) + vach(`M${f(A[0] - 8)} ${f(A[1] - 18)}L${f(B[0] - 8)} ${f(B[1] - 18)}`, '#eba0ae', 9 * k) + dat(hop(-34, -36, 8, 36, 8, '#eba0ae'), A[0], A[1], -34, k) + dat(hop(-8, -36, 34, 36, 8, '#eba0ae'), B[0], B[1], -34, k) : '')
          const q = moc(ta, this.D); t1(the, [-21, -38], A, { g0: tron(160, 175, k), g1: tron(95, 120, k), w: [25, 18], la: 9, k: q }); t2(the, [21, -40], B, { g0: tron(20, -10, k), g1: tron(85, -75, k), w: [25, 18], la: 9, k: q })
          // Bọt làm mũ, bọt trên mình, bọt trên đầu vịt; bong bóng bay.
          const no = kep((ta - 1.7) / 1.5) * muot((this.D - 0.2 - ta) / 0.35), bam = [...MU, [-26, -22, 8], [-19, -14, 6.5], [27, -26, 7], [22, -17, 9], [8, -13, 5.5], [-31, -31, 5]]; bam.forEach(([X, Y1, r], i) => { const z = nay(kep((no * 1.5 - le(i, 64) * 0.5))), P = m.raSan(the.muc, [X, Y1]); truoc += bot(P[0], P[1], r * m.s * z * (1 + 0.05 * S(ta * 7 + i * 2)), i) })
          const V = x.vai.vit.m; for (const [i, [X, Y1, r]] of [[-40, -100, 11], [-27, -106, 14], [-13, -100, 10]].entries()) { const P = V.raSan(the.vit, [X, Y1]); truoc += bot(P[0], P[1], r * V.s * nay((ta - 3 - i * 0.12) / 0.3) * the.vit.hien, i) }
          for (let i = 0; i < 9; i++) { const u = du(ta * 0.36 + i * 0.29), c = khoang(ta, 2.5, 8.1, 0.4); if (c > 0.02) truoc += bongXa((i % 2 ? 650 : 60) + 190 * le(i, 65) + 16 * S(u * 9 + i), 850 - 600 * u, (12 + 18 * le(i, 66)) * c * nay(u * 6) * kep((1 - u) * 10)) }
          viet(g, truoc)
        }
      },
    },
  })

  /* ================= 扫: quét gom thành đống, hót đi; một mẩu giấy trốn ================= */
  const NHAT = [[1.15, 1.6, 400, 575], [2, 2.45, 470, 690], [2.85, 3.3, 540, 775], [3.7, 4.3, 350, 815], [5, 5.45, 690, 905], [6.95, 7.4, 400, 905]]
  const RAC = Array.from({ length: 26 }, (_, i) => ({ x: 415 + 370 * du(i * 0.618), y: 838 + 74 * le(i, 71), r: i % 4 ? 7 + 8 * le(i, 72) : 25 + 7 * le(i, 72), g: i % 4 === 0, px: 800 + 150 * (le(i, 73) - 0.5), py: 890 - 88 * le(i, 74) * (1 - Math.abs(le(i, 73) - 0.5) * 1.5) }))
  const vien = (r, i = 0) => mien(goc(Array.from({ length: 8 }, (_, j) => { const a = (j / 8) * 2 * PI, k = r * (0.84 + 0.3 * le(j, i + 75)); return [C(a) * k, S(a) * k, 3] })), M.trang) + vach(`M${f(-r * 0.5)} ${f(-r * 0.2)}L${f(r * 0.1)} ${f(r * 0.25)}L${f(r * 0.45)} ${f(-r * 0.35)}`, '#d8cdb6', f(r * 0.13))
  Object.assign(CANH, {
    扫: {
      lon: 5.3, dat: 880, D: 9.4, vai: { muc: { ai: 'muctinh', x: 200, them: ['mieng -36:1.2 0.9 ngang 5.5 cuoi 6 hau 6.75 rang 7.5 cuoito 9.1 0'] } },
      dien: ['5.5 muc mat vui 0.5', '6.02 muc mat tron 0.7', '6.72 muc mat gian 0.75', '7.55 muc mat vui 1.5'],
      /** Chân chổi: [x, nhấc cao, đang miết 0…1, mép trước]. */
      choi(t) { let i = 0; while (i < 5 && t > NHAT[i][1] + 0.05) i++; const [a, b, x0, x1] = NHAT[i], cu = i ? NHAT[i - 1][3] - 60 : 330, u = kep((t - a) / (b - a)), v = i ? muot((t - NHAT[i - 1][1] - 0.05) / (a - NHAT[i - 1][1] - 0.1)) : len(t, 0.7, 0.4); if (t > b) return [tron(x1 - 60, 700, len(t, b + 0.1, 0.5)), 0, 0]; return [u > 0 ? tron(x0, x1, muot(u)) - 60 : tron(cu, x0 - 60, v), 80 * S(v * PI) * (u > 0 ? 0 : 1), xung(t, a - 0.05, b + 0.05)] },
      /** Mép rác bị đẩy tới đâu. */
      day(x0, t) { let x = x0; for (const [a, b, s, e] of NHAT.slice(0, 5)) if (t > a && s <= x + 8) x = Math.max(x, tron(s, e, muot((t - a) / (b - a)))); return x },
      hot: (t) => [tron(1240, 902, nay((t - 4.4) / 0.5)), -110 * nay((t - 7.7) / 0.5), -16 * len(t, 7.7, 0.4)],
      sua(the, ta, vai) { const p = the.muc, m = vai.muc.m, [cx, , mi] = this.choi(ta), X = kep(cx - 250, 200, 390); nin(m, p, ta, this.D, 0.4); giauTay(p); const u = khoang(ta, 0.6, 9, 0.3); m.x = tron(200, X, u); p.rot += 7 * mi + 3 * u; chanDung(p); ngo(vai, the, 'muc', ta > 5.75 && ta < 7.4 ? [this.tron(ta)[0], 880] : [cx + 60, 880], khoang(ta, 0.4, 7.6, 0.25)); p.dy -= 7 * Math.abs(S((ta - 7.7) * 6)) * khoang(ta, 7.7, 8.9, 0.1) },
      /** Mẩu giấy bướng: nhảy qua chổi, rón rén chuồn, rồi vẫn bị quét. */
      tron(t) { const u = kep((t - 3.85) / 0.4), v = kep((t - 5.7) / 0.9); let x = tron(560, 470, u), y = 884 - 150 * S(u * PI); if (v > 0) { x = tron(470, 545, v); y -= 24 * Math.abs(S(v * PI * 3)) } const w = kep((t - 6.95) / 0.45); if (w > 0) { x = Math.max(x, tron(400, 905, muot(w))); y -= 60 * xung(w, 0.55, 1) } return [x, y] },
      dung(x) {
        const nen = san(x, 760), g = el(x.truoc, 'g'), tr = nhomTruoc(x.vai.muc.m), t2 = tayMem(x, 'muc', 1), t1 = tayMem(x, 'muc', 1), doCam = nhomSan(x, 'muc'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), [cx, cy, mi] = this.choi(ta), [hx, hy, hg] = this.hot(ta), P = [cx, 902 - cy], ng = -9 + 17 * mi * (cx > 300 ? 1 : 0) - 8 * (cy / 80), R = ng * RAD, tay = [P[0] + S(R) * 330, P[1] - C(R) * 330], dau = [P[0] + S(R) * 500, P[1] - C(R) * 500]
          // Chổi rơm to: cán gỗ, đai đỏ sẫm, túm rơm xoè theo hướng miết.
          const xe = 26 * mi, ch = vach(`M${f(P[0] + S(R) * 110)} ${f(P[1] - C(R) * 110)}L${f(dau[0])} ${f(dau[1])}`, GO_DAM, 20) + dat(mien(goc([[-26, -128, 8], [26, -128, 8], [74 - xe, -4, 8], [-78 - xe, -4, 8]]), '#e2b04a') + vach(`M-12-96L${f(-42 - xe)}-12M0-96L${f(-2 - xe)}-10M12-96L${f(40 - xe)}-12`, '#b9832b', 6) + hop(-32, -138, 32, -108, 8, '#3b8279'), P[0], P[1], ng, h)
          let o = '', trongHot = ''; for (const [i, q] of RAC.entries()) { const X0 = this.day(q.x, ta), d = kep((X0 - 690) / 100), vao = X0 > 838, X = vao ? tron(X0, hx - 20 + (q.px - 800) * 0.55, kep((X0 - 838) / 50)) : tron(X0, q.px, d), Y = tron(q.y, vao ? 888 - (890 - q.py) * 0.8 : q.py, d), s = q.g ? dat(vien(q.r, i), X - hx * vao, Y - 900 * vao, X0 * 1.3, h) : cham(f(X - hx * vao), f(Y - 900 * vao), f(q.r * h), i % 3 ? '#96825c' : '#7f8a72'); if (vao) trongHot += s; else o += s }
          const [vx, vy] = this.tron(ta), tv = ta > 7.36, be = dat(vien(27, 4) + matVat(9, -3, 4.6, ta > 6.75 ? 'tron' : 'cham', 0, ta > 5.6 && ta < 6.7 ? S(ta * 6) : 0), tv ? -30 : vx, tv ? -76 : vy, tv ? 20 : ta > 6.95 ? 14 * S(ta * 40) : 0, h); if (tv) trongHot += be; else o += be
          for (const [a, b, , e] of NHAT) o += bui(e, 896, (ta - b + 0.1) / 0.6, 1.1, 1)
          // Hót rác cán dài màu xanh ngọc.
          const hot = ta > 4.35 ? `<g transform="translate(${f(hx)} ${f(900 + hy)}) rotate(${f(hg)})" opacity="${f(h * 100) / 100}">${vach('M58-60L66-400', GO_DAM, 17) + mien(goc([[-92, 0, 4], [62, 0, 10], [78, -112, 12], [48, -112, 8]]), '#2b655e')}${trongHot}${mien(goc([[-96, 4, 4], [66, 4, 12], [80, -112, 12], [66, -112, 6], [44, -34, 16], [-90, -20, 4]]), M.ngoc)}</g>` : ''
          viet(tr, o)
          const q = moc(ta, this.D), u = khoang(ta, 0.5, 9, 0.25), H1 = lat(m.raSan(the.muc, [40, -13]), tay, u), G = [hx + 64 * 1, 900 + hy - 330], u2 = khoang(ta, 4.42, 9, 0.3), H2 = lat(m.raSan(the.muc, [30, -20]), G, u2)
          viet(doCam, hot + ch); t1(the, [22, -38], H1, { g0: -10, g1: -25, w: [24, 17], la: 9, k: q }); t2(the, [19, -47], H2, { g0: -45, g1: 12, w: [21, 15], la: 8, k: q * u2 })
          viet(g, xung(ta, 7.9, 8.7) ? sao(520, 860, 52 * xung(ta, 7.9, 8.5), M.trang) + sao(690, 890, 44 * xung(ta, 8.1, 8.7), M.trang) : '')
        }
      },
    },
  })

  /* ================= 刷: đánh răng, bọt trắng đầy miệng, răng sáng lấp lánh ================= */
  Object.assign(CANH, {
    刷: {
      lon: 8.7, dat: 1046, D: 8.6, vai: { muc: { ai: 'muctinh', x: 438 } },
      dien: ['1.3 muc nhin ta', '2.3 muc mat vui 1', '3.9 muc mat chat 0.9', '5.75 muc mat vui 2.5'],
      sua(the, ta, vai) { const p = the.muc, c = khoang(ta, 1.3, 5, 0.25); nin(vai.muc.m, p, ta, this.D, 0.3); giauTay(p, 'P'); p.dy += 1 * S(ta * 15) * c; p.rot += 1.6 * S(ta * 7.5) * c - 3 * khoang(ta, 5.7, 8.2, 0.3); p.q -= 0.04 * khoang(ta, 5.75, 8.2, 0.3) - 0.05 * rung(ta, 5.75, 17, 5); ngo(vai, the, 'muc', [560, 800], khoang(ta, 0.3, 1.3, 0.2)) },
      dung(x) {
        const m = x.vai.muc.m, t = tayMem(x, 'muc', 1), lopChai = nhomSan(x, 'muc'), rg = nhomSan(x, 'muc'), g = el(x.truoc, 'g'), D = this.D
        return (ta, the, { hien }) => {
          const h = kep(hien), P = m.raSan(DO_CANH.tho(m, the.muc, ta, D), [0, -33]), S0 = m.s, sach = len(ta, 1.6, 3), ngoac = len(ta, 5.65, 0.3), W = 118 + 16 * ngoac, H = 50 + 8 * ngoac, y0 = -34 * ngoac
          // Hàm răng to: ố vàng, dính cọng rau, trắng dần.
          const mR = `M${-W} ${f(y0)}Q0 ${f(-H * 0.5 + 34 * ngoac)} ${W} ${f(y0)}C${f(W + 8)} ${f(H * 0.9)} ${f(W * 0.6)} ${f(H * 1.25)} 0 ${f(H * 1.25)}C${f(-W * 0.6)} ${f(H * 1.25)} ${f(-W - 8)} ${f(H * 0.9)} ${-W} ${f(y0)}Z`, id = (rg.idc ??= maId('ra')), mau = pha('#e5c866', M.trang, sach)
          viet(rg, dat(`<clipPath id="${id}"><path d="${mR}"/></clipPath>${mien(mR, mau, 'stroke="#8c2a22" stroke-width="11" stroke-linejoin="round"')}<g clip-path="url(#${id})">${vach(`M-140 ${f(H * 0.42)}Q0 ${f(H * 0.42 + 26 * ngoac)} 140 ${f(H * 0.42)}M-76-60V90M-38-60V90M0-60V90M38-60V90M76-60V90`, '#c9a99b', 5)}${sach < 0.98 ? vach('M-58 4q10 10 4 22', '#5b8a4c', f(12 * (1 - sach))) + cham(54, 38, f(8 * (1 - sach)), '#5b8a4c') : ''}</g>`, P[0], P[1], the.muc.rot, h))
          // Bàn chải to, lên xuống; hết thì đưa ra ngoài.
          const c = khoang(ta, 1.3, 5.05, 0.2), xa = len(ta, 0.55, 0.65) * (1 - len(ta, 5.05, 0.45)), B = [tron(760, P[0] + 26 + 54 * S(ta * 3.1) * c, xa), tron(560, P[1] + 22 + 42 * S(ta * 15) * c, xa)], g1 = tron(-58, 14, xa), a = g1 * RAD, tay = [B[0] + 300 * C(a), B[1] + 300 * S(a)]
          const chai = dat(hop(-62, -13, 344, 15, 14, M.ngoc) + hop(180, -13, 344, 15, 14, '#2b655e') + hop(-54, -52, 54, -10, 6, '#e8f1f2') + hop(-18, -52, 18, -10, 2, NUOC_NHAT) + (ta < 1.5 ? mien('M-50-52C-52-78-24-70-18-80C-6-66 8-84 20-72C38-78 54-70 48-52Z', '#7fc4b4') : ''), B[0], B[1], g1, h)
          let b = ''; const no = len(ta, 1.6, 2.4), tan = len(ta, 5.1, 0.6); if (no > 0.01 && tan < 1) for (let i = 0; i < 24; i++) { const q = (i / 24) * 2 * PI, k = kep(no * 1.6 - le(i, 81) * 0.6), roi = tan * tan * 230 * (0.5 + le(i, 82)); b += bot(P[0] + C(q) * (118 + 20 * le(i, 83)) + 4 * S(ta * 15 + i), P[1] + 24 + S(q) * (52 + 20 * le(i, 84)) + roi + 9 * S(ta * 15) * c, (20 + 20 * le(i, 85)) * k * (1 - tan), i) } if (no > 0.3) for (let i = 0; i < 6; i++) { const u = du(ta * 0.8 + i / 6); if (c > 0.3) b += cham(f(P[0] + (i % 2 ? 1 : -1) * (120 + 90 * u)), f(P[1] + 10 - 60 * S(u * PI) + 190 * u * u), f(14 * (1 - u) * c), M.trang) }
          for (const [a0, dx, dy, r] of [[5.85, 74, 6, 74], [6.35, -70, 22, 58], [6.85, 30, 34, 66], [7.4, -92, -10, 54]]) { const z = xung(ta, a0, a0 + 0.7); if (z) b += sao(P[0] + dx, P[1] + dy, r * z, '#fff') + toe(P[0] + dx, P[1] + dy, (ta - a0) / 0.6, { n: 6, r: 50, d: 40, w: 9 }) }
          viet(lopChai, chai); viet(g, b + (h > 0.02 ? mien(`M-20 ${f(1060 - 116 * h)}H1044V1070H-20Z`, '#a9cfd6') + mien(`M-20 ${f(1060 - 116 * h)}H1044V${f(1082 - 116 * h)}H-20Z`, '#d3e6ea') : ''))
          const n = m.raSan(the.muc, [44, -20]), H1 = lat(n, tay, kep(hien)); t(the, [25, -30], H1, { g0: 25, g1: tron(-80, -60, xa), w: [36, 27], la: 11, k: moc(ta, D) })
        }
      },
    },
  })

  /* ================= 卷: đẩy một đầu, thảm lăn thành cuộn ================= */
  const TH = { x0: 210, x1: 900, y: 916, s: [70, -118], r: 116 }
  Object.assign(CANH, {
    卷: {
      lon: 5.2, dat: 884, D: 8.6, vai: { muc: { ai: 'muctinh', x: 168, them: ['mieng -36:1.2 1.2 rang 5.1 hau 5.9 cuoito 8.3 0', 'mohoi 2 5'] } },
      dien: ['1.3 muc mat chat 0.8', '2.7 muc mat chat 0.7', '4 muc mat chat 0.9', '5.05 muc mat tron 0.8', '5.95 muc mat vui 2.3'],
      lan: (t) => 0.02 + (0.32 * muot((t - 1.2) / 1) + 0.32 * muot((t - 2.55) / 1) + 0.34 * muot((t - 3.9) / 1.05)) * 1, 
      cuon(t) { const k = this.lan(t), r = TH.r * Math.sqrt(0.09 + 0.91 * kep(k / 0.98)), X = tron(TH.x0, 800, k); return [X, r, (X - TH.x0) / r * 57.3 * 0.9] },
      sua(the, ta, vai) { const p = the.muc, m = vai.muc.m, [X, r] = this.cuon(ta), k = khoang(ta, 0.9, 5.3, 0.3), d = [1.2, 2.55, 3.9].reduce((a, b) => a + xung(ta, b, b + 1), 0); nin(m, p, ta, this.D, 0.4); giauTay(p, 'P'); const c = Math.max(168, X - r - 168); datChan(vai, the, 'muc', tron(168, c, len(ta, 0.7, 0.3)), 884, c - 168, d, 26); p.rot += k * (6 + 12 * d); p.q += 0.03 * d; ngo(vai, the, 'muc', [X, 830], khoang(ta, 0.3, 5.9, 0.2)); p.dy -= 8 * Math.abs(S((ta - 6) * 6)) * khoang(ta, 6, 7.2, 0.1) },
      dung(x) {
        const nen = san(x, 742), g = nhomTruoc(x.vai.muc.m), m = x.vai.muc.m, tr = el(x.truoc, 'g'), t2 = tayMem(x, 'muc', 1), t1 = tayMem(x, 'muc', 1)
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), [X, r, q] = this.cuon(ta), [sx, sy] = TH.s, xe = tron(TH.x0, TH.x1, h), con = this.lan(ta) < 0.97, D = '#8a4a7c', D2 = '#b978a8', KEM = '#f3dfb4'; let o = ''
          // Phần thảm còn trải: mặt tím, ba sọc kem, tua hai đầu.
          const o1 = (a, b, u0 = 0, u1 = 1) => `M${f(a + sx * u0)} ${f(TH.y + sy * u0)}L${f(b + sx * u0)} ${f(TH.y + sy * u0)}L${f(b + sx * u1)} ${f(TH.y + sy * u1)}L${f(a + sx * u1)} ${f(TH.y + sy * u1)}Z`
          if (con && xe > X) { let tua = ''; for (let i = 0; i <= 8; i++) tua += `M${f(xe + sx * i / 8)} ${f(TH.y + sy * i / 8)}h20`; o += vach(tua, KEM, 7) + mien(`M${f(X)} ${TH.y}H${f(xe)}v13H${f(X)}Z`, '#6d3862') + mien(o1(X, xe), D) + mien(o1(X, xe, 0.12, 0.2), KEM) + mien(o1(X, xe, 0.8, 0.88), KEM); for (let i = 0; i < 6; i++) { const a = 290 + i * 112; if (a - 34 > X && a + 34 < xe) o += mien(`M${f(a - 34 + sx / 2)} ${f(TH.y + sy / 2)}L${f(a + sx / 2 + 8)} ${f(TH.y + sy / 2 - 26)}L${f(a + 34 + sx / 2)} ${f(TH.y + sy / 2)}L${f(a + sx / 2 - 8)} ${f(TH.y + sy / 2 + 26)}Z`, i % 2 ? '#e2a23e' : KEM) } }
          // Cuộn thảm: mặt tròn xoáy trôn ốc quay theo quãng lăn.
          const lac = 26 * rung(ta, 5, 7, 1.6), R = r * h, Y = TH.y + 6 - R, Xc = X + lac, vong = R / 34; let xo = ''; for (let i = 0; i <= 60; i++) { const a = (i / 60) * vong * 2 * PI, b = (i / 60) * R * 0.93; xo += `${i ? 'L' : 'M'}${f(C(a) * b)} ${f(S(a) * b)}` }
          const L = Math.hypot(sx, sy), nx = -sy / L, ny = sx / L, tru = `M${f(Xc + nx * R)} ${f(Y + ny * R)}L${f(Xc + nx * R + sx)} ${f(Y + ny * R + sy)}A${f(R)} ${f(R)} 0 0 0 ${f(Xc - nx * R + sx)} ${f(Y - ny * R + sy)}L${f(Xc - nx * R)} ${f(Y - ny * R)}Z`
          o += E(Xc + 30, TH.y + 8, R * 1.05, 13 * h, SAN_DAM) + mien(tru, '#6d3862') + [[0.16, 14], [0.82, 14]].map(([u, w]) => `<path d="M${f(Xc + nx * R + sx * u)} ${f(Y + ny * R + sy * u)}A${f(R)} ${f(R)} 0 0 0 ${f(Xc - nx * R + sx * u)} ${f(Y - ny * R + sy * u)}" fill="none" stroke="${KEM}" stroke-width="${w}"/>`).join('') + cham(f(Xc), f(Y), f(R), D2) + dat(vach(xo, D, 11 * h), Xc, Y, q + lac * 0.5)
          const mo = nay((ta - 5.1) / 0.3) * muot((this.D - 0.25 - ta) / 0.25), chong = ta < 6.9; if (mo > 0.02) o += [-1, 1].map((s) => dat(cham(0, 0, 31, M.trang) + (chong ? dat(vach('M0 0C5-7 13 0 8 8C1 17-14 10-13-3C-11-20 13-22 20-6', M.muc, 6), 0, 0, -ta * 300 * s) : cham(-7, 2, 13, M.muc)), Xc + s * 40, Y - 14, 0, mo)).join('') + dat(chong ? vach('M-22 0Q-11-11 0 0T22 0', M.muc, 7) : vach('M-18-3Q0 14 18-3', M.muc, 7), Xc, Y + 42, 0, mo)
          viet(g, o); const k = khoang(ta, 0.75, 5.3, 0.25), q1 = moc(ta, this.D), N = m.raSan(the.muc, [41, -13]), v = khoang(ta, 5.9, 8.2, 0.3), A = lat(lat(N, [Xc - R * 0.9, Y - R * 0.42], k), [Xc - R * 0.45, Y - R - 4 - 26 * Math.abs(S((ta - 6) * 6)) * khoang(ta, 6, 7.4, 0.1)], v), B = lat(N, [Xc - R * 0.98, Y + R * 0.18], k)
          t1(the, [21, -42], A, { g0: -20, g1: tron(tron(90, 0, k), 45, v), w: [24, 17], la: 7 * (1 - k), xoe: 0.8 * Math.max(k, v), k: q1 }); t2(the, [24, -28], B, { g0: 5, g1: 0, w: [22, 16], la: 0, xoe: 0.8 * k, k: q1 * k })
          let s = ''; for (const a of [1.35, 2.7, 4.05]) s += bui(X - r, 916, (ta - a) / 0.6, 1, -1); if (ta > 5.1 && ta < 6.9) for (let i = 0; i < 3; i++) { const a = ta * 5 + i * 2.1; s += sao(Xc + 30 + 92 * C(a), Y - R - 66 + 22 * S(a), 20 * mo, M.nghe) } viet(tr, s)
        }
      },
    },
  })

  /* ================= 修: cái tivi của chữ 坏, mở nắp sau, vặn, vỗ một cái, sáng hình ================= */
  const SU = { X: 642, sang: 5.25, vo: 5.05, q1: 1.1, q2: 4.15 }
  Object.assign(CANH, {
    修: {
      lon: 5, dat: 868, D: 9, vai: { tivi: { ai: 'tivi', x: SU.X }, muc: { ai: 'muctinh', x: 192, y: 896, lon: 1.06, the: { T: 'ep' }, them: ['mieng -36:1.2 0.3 meo 1 ngang 5.3 hau 5.8 cuoito 8.7 0'] } },
      dien: ['0.3 muc mat buon 0.7', '0 tivi mat xx 5.25', '5.25 tivi mat tron 0.55', '5.8 tivi mat vui 2.4', '5.3 muc mat tron 0.5', '5.8 muc mat vui 2.7'],
      /** Mặt nào quay ra: 1 là mặt trước, -1 là lưng, 0 là đang nghiêng cạnh. */
      quay: (t) => C(PI * (muot((t - SU.q1) / 0.5) - muot((t - SU.q2) / 0.5))),
      sua(the, ta, vai) { const v = the.tivi, p = the.muc; nin(vai.tivi.m, v, ta, this.D); v.dau = 0; v.nhinRot = 0; v.gx = v.gy = 0; v.rot += 3 * rung(ta, SU.vo, 26, 6); v.q += 0.1 * rung(ta, SU.vo, 24, 6) + 0.03 * S(ta * 9) * khoang(ta, 5.9, 7.6, 0.3); nin(vai.muc.m, p, ta, this.D, 0.4); giauTay(p, 'P'); p.rot += 7 * khoang(ta, 1, 5.2, 0.3) + 1.6 * S(ta * 15) * khoang(ta, 2.65, 3.6, 0.1); chanDung(p); ngo(vai, the, 'muc', [560, 620], khoang(ta, 1, 5.3, 0.25)); p.dy -= 8 * Math.abs(S((ta - 5.9) * 6)) * khoang(ta, 5.9, 7.4, 0.1) },
      dung(x) {
        const nen = san(x, 790), v = x.vai.tivi.m, m = x.vai.muc.m, boc = el(null, 'g'), lung = el(null, 'g'); v.g.before(boc); boc.append(v.g); boc.after(lung); const t = tayMem(x, 'muc'), tr = el(x.truoc, 'g')
        // Tivi chạy theo giờ của chữ 坏: hỏng hẳn trước khi sửa, sáng hình sau khi sửa.
        for (const q of v.mon) if (q.song) { const cu = q.song; q.song = (g, ta, k) => cu(g, ta < SU.sang ? 7 : ta < SU.sang + 0.45 ? 1.05 : 0.35, k) }
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), c = this.quay(ta), kx = Math.max(0.03, Math.abs(c)), qX = `translate(${SU.X} 0) scale(${kx.toFixed(3)} 1) translate(${-SU.X} 0)`; v.g.style.setProperty('--mat', ta > SU.sang ? M.muc : '#e9e6d8'); const giua = ta > SU.q1 && ta < SU.q2 + 0.5 && c < 0; boc.style.display = giua ? 'none' : ''; boc.setAttribute('transform', qX); lung.style.display = giua ? '' : 'none'; lung.setAttribute('transform', qX)
          const mo = len(ta, 1.95, 0.35) * (1 - len(ta, 3.8, 0.3)), van = khoa(ta, [[2.65, 0], [2.9, 160], [3, 150], [3.25, 330], [3.33, 320], [3.58, 520]]), lanh = len(ta, 3.5, 0.15)
          if (giua) viet(lung, dat(hop(-66, -104, 66, -8, 11, '#2b655e') + hop(-60, -98, 60, -14, 9, M.ngoc) + mien('M-48-8L-52 0H-40L-34-8ZM48-8L52 0H40L34-8Z', '#2b655e') + hop(-44, -88, 44, -24, 6, '#263335') + vach('M-34-78C-18-86-20-58-4-64S16-84 34-74M-36-34C-20-44-8-30 6-38S24-30 36-40', '#e2a23e', 3) + vach('M-36-52H-20M20-54H36', M.son, 3.4) + hop(20, -52, 36, -36, 2, '#5a8fb8') + dat(cham(0, 0, 13, THEP) + vach('M-8 0H8M0-8V8', '#4a5257', 3.6), -6, -54, van) + (lanh > 0.5 ? cham(30, -80, 4.500, '#8fd06a') : cham(30, -80, 4.500, '#b0453a')) + dat(hop(0, -36, 96, 36, 6, '#4f978d') + vach('M20-18H76M20-6H76M20 6H76M20 18H76', '#2b655e', 4) + [[8, -28], [88, -28], [8, 28], [88, 28]].map(([a, b]) => cham(a, b, 3, '#d6dfe0')).join(''), -48, -56, 0, 1 - 1.55 * mo, 1 + 0.12 * S(mo * PI)), SU.X, 868, 0, 5))
          // Tay: xoay tivi, bật nắp, cầm tua vít to, xoay lại, vỗ nóc.
          const N = m.raSan(the.muc, [41, -13]), OC = [SU.X - 30, 868 - 54 * 5], canh = [SU.X - 330 * kx + 10, 640], vo = [SU.X - 200, 868 - 522], tv = khoang(ta, 2.45, 3.72, 0.15), lac = 7 * S(van * 0.05), H = khoa(ta, [[0.75, N], [1.05, canh], [1.62, canh], [1.9, [SU.X - 230, 600]], [2.3, [SU.X - 330, 600]], [2.62, [OC[0] - 158, OC[1] + 62 + lac]], [3.6, [OC[0] - 158, OC[1] + 62 + lac]], [3.85, [SU.X - 330, 600]], [4.15, canh], [4.62, canh], [4.88, [vo[0] - 20, vo[1] - 130]], [SU.vo, vo], [5.3, [vo[0] - 20, vo[1] - 60]], [5.75, N]]), xo = khoang(ta, 0.85, 5.6, 0.2) * (1 - tv), v2 = khoang(ta, 5.95, 8.6, 0.3), H1 = lat(H, m.raSan(the.muc, [46 + 4 * S(ta * 11), -92]), v2), xe = Math.max(xo, v2)
          t(the, [21, -40], H1, { g0: -25, g1: tron(tron(90, 0, khoang(ta, 0.8, 5.6, 0.2)), -72, v2), w: [25, 17], la: 8 * (1 - xe), xoe: 0.8 * xe, k: moc(ta, this.D) })
          let s = ''; if (tv > 0.02) s += dat(vach('M0 0H-92', '#c5cfd1', 13) + hop(-190, -23, -84, 23, 16, '#e2a23e') + vach('M-172-8H-104M-172 8H-104', '#c0842c', 5) + vach(`M-172 ${f(-14 * C(van * RAD))}H-104`, '#f3cf85', 6), OC[0], OC[1], -21, tv)
          if (ta > 2.65 && ta < 3.58) for (let i = 0; i < 8; i++) { const u = du(ta * 2.4 + i / 8), a = i * 2.4; s += sao(OC[0] + C(a) * (30 + 110 * u), OC[1] + S(a) * (30 + 110 * u), 15 * (1 - u), M.nghe) }
          if (ta < SU.sang) for (let i = 0; i < 7; i++) { const u = du(ta * 0.4 + i / 7); s += cham(f(SU.X + 90 + 40 * S(u * 6 + i)), f(330 - 210 * u), f((9 + 26 * u) * kep((1 - u) / 0.4) * h * khoang(ta, 0.3, 4.6, 0.3) * 0.8), i % 2 ? '#8f8a80' : '#aaa497') }
          s += toe(vo[0] + 6, vo[1] + 14, (ta - SU.vo) / 0.3, { n: 8, r: 40, d: 80, w: 14, g0: -170, g1: -10 }); const l = khoang(ta, SU.sang, 7.4, 0.2); if (l > 0.02) s += vach([-150, -120, -90, -60, -30].map((g) => { const a = g * RAD, r = 330 + 12 * S(ta * 9); return `M${f(700 + C(a) * r)} ${f(600 + S(a) * r)}l${f(C(a) * 44 * l)} ${f(S(a) * 44 * l)}` }).join(''), '#f2b632', 13)
          viet(tr, s)
        }
      },
    },
  })

  /* ================= 装: lắp bánh trước vào xe đạp kê trên thùng gỗ, siết ốc, quẹt cho quay ================= */
  /** Xe quay đầu sang trái: S cỡ, (X, Y) đường chân hai bánh, (hx, hy) trục bánh trước còn trống. */
  const XE = { S: 6.6, X: 690, FL: 914, Y: 882, hx: 690 - 30 * 6.6, hy: 882 - 17 * 6.6 }, LAP = 1.45, VAN = [2.1, 2.62, 3.14], QUET = 4.32
  /** Nắp tròn che gốc cánh tay vẽ trước mặt, để viền giấy không lộ góc vuông ở vai. */
  const napVai = (m, p, V, r = 37) => { const [X, Y] = m.raSan(p, V); return cham(f(X), f(Y), r, 'var(--muc)') }
  Object.assign(CANH, {
    装: {
      lon: 5.3, dat: 914, D: 9.2, vai: { muc: { ai: 'muctinh', x: 214, the: { T: 'ep' }, them: ['mieng -36:1.2 0.4 ngang 1.55 cuoi 2.05 ngang 3.55 cuoi 4.7 cuoito 8.9 0'] } },
      dien: ['1.5 muc mat tron 0.35', '2.14 muc mat chat 0.26', '2.66 muc mat chat 0.26', '3.18 muc mat chat 0.26', '4.75 muc mat vui 2.1', '7.6 muc mat vui 1.3'],
      /** Tâm bánh trước ở giây t. */
      banh(t) { const A = [532, 516 + 8 * S(t * 7) * (1 - len(t, 0.6, 0.2))], B = [526, 488]; if (t < 0.98) return lat(A, B, len(t, 0.6, 0.34)); const u = kep((t - 0.98) / (LAP - 0.98)); return [tron(B[0], XE.hx, u * u) - 9 * rung(t, LAP, 26, 9), tron(B[1], XE.hy, muot(u * 1.25))] },
      /** Góc quay (độ, âm là ngược kim đồng hồ) và độ nhanh 0…1. */
      quay(t) { const a = QUET, b = a + 0.45, c = 6.55, d = 7.65, W = 820; const g = t < a ? 0 : t < b ? (W * (t - a) ** 2) / (2 * (b - a)) : t < c ? W * ((b - a) / 2 + t - b) : W * ((b - a) / 2 + c - b + (Math.min(t, d) - c) - (Math.min(t, d) - c) ** 2 / (2 * (d - c))); return [g, t < a ? 0 : t < b ? (t - a) / (b - a) : t < c ? 1 : kep((d - t) / (d - c))] },
      /** Góc cán cờ lê (180 là chỉ sang trái) và độ ốc đã xoay. */
      coLe(t) { let a = 336, oc = 0; for (const v of VAN) { const xuong = muot((t - v) / 0.22), len1 = muot((t - v - 0.32) / 0.18); a += 15 * (xuong - len1); oc += 60 * xuong } return [a, oc] },
      /** Đầu tay ở giây t. */
      tay(t, N, cao) {
        const B = this.banh(t), giu = [B[0] - 20, B[1] + 128], a = this.coLe(t)[0] * RAD, van = [XE.hx + 168 * C(a) + 18, XE.hy + 168 * S(a) - 4], F = XE.FL
        if (t < LAP + 0.1) return giu
        if (t < 3.7) return t < LAP + 0.44 ? khoa(t, [[LAP + 0.1, giu], [LAP + 0.26, [508, F - 168]], [LAP + 0.44, van]]) : van
        const q = khoa(t, [[3.7, van], [4.12, [462, F - 330]], [QUET - 0.04, [456, F - 324]], [QUET + 0.12, [530, F - 290]], [QUET + 0.24, [588, F - 224]]]); if (t < QUET + 0.24) return q
        return khoa(t, [[QUET + 0.24, [588, F - 224]], [4.95, cao]])
      },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, lam = khoang(ta, 0.6, 4.55, 0.3); nin(m, p, ta, this.D, 0.4); giauTay(p, 'P')
        p.rot += lam * 2 - 2.5 * khoang(ta, 1.85, 3.6, 0.25) - 4 * xung(ta, 0.62, 1.14) + 2 * xung(ta, 1.12, 1.75) - 5 * xung(ta, 3.85, 4.32) + 4 * xung(ta, QUET, QUET + 0.45); p.dx += lam - khoang(ta, 1.85, 3.6, 0.25)
        for (const v of VAN) { p.q += 0.075 * xung(ta, v, v + 0.34); p.rot -= 2 * xung(ta, v, v + 0.34) }
        const vui = khoang(ta, 4.8, 7.1, 0.25); p.dy -= 9 * Math.abs(S((ta - 4.8) * 6.4)) * vui; p.q += 0.03 * rung(ta, LAP, 20, 5) - 0.05 * rung(ta, 7.66, 17, 5)
        chanDung(p); ngo(vai, the, 'muc', this.banh(ta), khoang(ta, 0.3, 4.6, 0.25)); ngo(vai, the, 'muc', [XE.hx, XE.hy], len(ta, 7.0, 0.3) * (1 - len(ta, 8.4, 0.3)))
      },
      dung(x) {
        const nen = san(x, 824), m = x.vai.muc.m, sau = el(x.sau, 'g'), nap = nhomSan(x, 'muc'), t = tayMem(x, 'muc', 1), giua = nhomSan(x, 'muc'), tr = el(x.truoc, 'g'), S0 = XE.S
        // Vẽ lại mặt mực lên trên bánh xe, để lốp đen không che mất mắt.
        m.gMat.id ||= maId('mm'); giua.after(el(null, 'use', { href: '#' + m.gMat.id }))
        const XICH = '#8d999c', cang = vach('M30-17L20-43L18-52', M.ngoc, 3.8)
        const nanHoa = (g, o) => (o < 0.03 ? '' : `<g transform="rotate(${f(g)})" opacity="${f(o * 100) / 100}">${vach('M-14 0H14M0-14V14M-10-10L10 10M-10 10L10-10', XICH, 1.4)}</g>`)
        const lop = '<circle r="15.500" fill="none" stroke="' + M.muc + '" stroke-width="3.400"/>'
        /* Xe đạp của DO_CANH.xeDap, tách bánh trước ra: phần này là khung và bánh sau, vẽ quay sang trái. */
        const khungXe = `<g transform="translate(-29 -17)">${lop}${nanHoa(0, 1)}</g>` + cham(-29, -17, 2.6, '#6f6a62') + vach('M-29-17L-12-41L20-43L2-17ZM-12-41L2-17M-14-46L-12-41', M.ngoc, 3.8) + cang + vach('M18-52H11', '#6f6a62', 3.6) + mien(outline([[-23, -49], [-10, -50], [-6, -47], [-14, -45], [-23, -45]]), GO_DAM) + hop(20, -58, 38, -44, 3, '#d0a15c') + vach('M22-51H36', '#a8703c', 1.8) + cham(30, -17, 2.8, THEP_DAM)
        const thung = hop(-78, -138, 78, 0, 10, GO) + vach('M-60-118L60-20', GO_DAM, 15) + hop(-78, -140, 78, -112, 8, GO_SANG) + hop(-78, -26, 78, 0, 8, GO_SANG) + [-60, 60].map((X) => cham(X, -126, 6, GO_DAM) + cham(X, -13, 6, GO_DAM)).join('')
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien, 0, 1.05), [g, nhanh] = this.quay(ta), [BX, BY] = this.banh(ta), lapRoi = ta >= LAP
          const lac = 5 * S(ta * 44) * nhanh * (ta < 7 ? 1 : 0), nhun = 8 * rung(ta, LAP, 24, 7)
          const bong = (X, r) => E(X, XE.FL + 2, r * 1.1 * h, 11 * h, SAN_DAM)
          viet(sau, bong(XE.hx, 92) + bong(XE.X + 29 * S0, 100) + bong(XE.X - 2 * S0, 100) + dat(thung, XE.X - 2 * S0, XE.FL, 0, 1.05 * h) + dat(khungXe, XE.X + lac * 0.5, XE.FL - (XE.FL - XE.Y) * h + nhun, 0, -S0 * h, S0 * h))
          // Bánh trước: lốp, nan (quay nhanh thì nhoè thành vòng), mặt ở giữa, ốc trục làm mũi.
          const R = S0 * h, X = BX + lac * 0.4, Y = BY + (lapRoi ? nhun : 0)
          let w = dat(lop + nanHoa(g, 1 - nhanh) + (nhanh > 0.03 ? `<g opacity="${f(nhanh * 100) / 100}"><circle r="11.600" fill="none" stroke="#c9d0ce" stroke-width="4.600"/><g transform="rotate(${f(g)})">${vach('M12.400 0A12.400 12.400 0 0 1 6.200 10.740M-12.400 0A12.400 12.400 0 0 1-6.200-10.740', M.trang, 1.8)}${vach('M-4.500 9.800A10.800 10.800 0 0 1-10.700 1.500', XICH, 1.3)}</g></g>` : ''), X, Y, 0, R)
          if (lapRoi) w += dat(cang.replace('M30-17L20-43L18-52', 'M30-17L24-32.500'), XE.X + lac * 0.5, XE.Y + nhun, 0, -S0 * h, S0 * h)
          const kieu = ta < LAP ? 'cham' : ta < 1.95 ? 'tron' : VAN.some((v) => ta > v && ta < v + 0.34) ? 'chat' : ta < 4.45 ? 'cham' : ta < 7.3 ? 'xoay' : ta < 7.68 ? 'tron' : ta < this.D - 0.35 ? 'vui' : 'cham'
          const mat = kieu === 'xoay' ? [-1, 1].map((s) => cham(f(s * 33), -49, 17, M.trang) + dat(vach('M0 0C4-6 11 0 7 7C1 14-12 8-11-3C-9-17 11-19 17-5', M.muc, 5), s * 33, -49, g * 0.55 * s)).join('') : matVat(32, -50, 10, kieu, ta > 2 && ta < LAP + 3 ? chopNhe(ta, 0.5) : 0, ta < LAP ? 0.7 : -0.7 * (1 - len(ta, 7.6, 0.3)), ta < LAP ? 0.2 : 0)
          const mieng = ta < LAP ? vach('M-13 34Q0 27 13 34', M.muc, 6) : ta < 1.95 ? E(0, 32, 9, 11, M.muc) : ta < 4.45 ? vach('M-12 32H12', M.muc, 6) : ta < 7.68 ? vach('M-20 32Q-10 24 0 32T20 32', M.muc, 6) : mien('M-21 23H21Q19 47 0 47Q-19 47-21 23Z', M.muc)
          const oc = this.coLe(ta)[1]
          w += dat(cham(0, 0, 70, '#e6ecea') + `<circle r="70" fill="none" stroke="#c9d0ce" stroke-width="6"/>` + mat + dat(mieng, 0, 20) + dat(mien(goc(Array.from({ length: 6 }, (_, i) => [18 * C((i * PI) / 3), 18 * S((i * PI) / 3), 3])), THEP_DAM) + cham(0, 0, 6.500, '#d6dfe0'), 0, 0, oc), X, Y, 0, h)
          // Cờ lê mở miệng chữ C ngậm ốc, cán thép một màu, đuôi có vòng.
          const cl = khoang(ta, LAP + 0.22, 3.85, 0.16), cung = 'M-19.3-23A30 30 0 1 1-19.3 23'
          if (cl > 0.02) w += dat(vach(cung, GIAY, 38) + hop(29, -23, 238, 23, 14, GIAY) + cham(244, 0, 34, GIAY) + hop(32, -17, 236, 17, 10, THEP) + cham(244, 0, 28, THEP) + cham(246, 0, 11, GIAY) + vach(cung, THEP, 26), X, Y, this.coLe(ta)[0], cl)
          viet(giua, w)
          // Tay: đỡ bánh, nắm cờ lê, quẹt lốp, giơ lên reo.
          const N = m.raSan(the.muc, [41, -13]), V = lat([21, -38], [26, -28], len(ta, LAP, 0.2)), cao = [432 + 24 * S(ta * 12) * (khoang(ta, 4.8, 6.9, 0.2) + khoang(ta, 7.6, 8.9, 0.2)), XE.FL - 500], H = lat(N, this.tay(ta, N, cao), h), vui = len(ta, 4.8, 0.25), cam = khoang(ta, LAP + 0.2, 3.8, 0.2), xoe = 1 - cam
          const g1 = khoa(ta, [[0.5, -12], [1.45, 22], [1.95, 88], [3.6, 88], [4.12, -20], [4.42, 70], [4.95, -72]])
          t(the, V, H, { g0: khoa(ta, [[0.5, 42], [1.45, 40], [1.95, -68], [3.6, -68], [4.2, -20], [4.95, -20]]), g1, vong: 130 * khoang(ta, LAP + 0.42, 3.8, 0.15), r: 19, cong: 0.42 + 0.08 * cam, w: [27, 18], la: 7 * (1 - xoe), xoe: 0.8 * Math.max(vui, (ta < LAP + 0.2 || (ta > 3.9 && ta < 4.55)) ? 1 : 0), k: moc(ta, this.D) })
          viet(nap, moc(ta, this.D) > 0.6 ? napVai(m, the.muc, V) : '')
          // Tia "cạch", tia siết, vệt quẹt, vòng gió, chuông xe.
          let s = toe(XE.hx, XE.hy, (ta - LAP) / 0.34, { n: 10, r: 136, d: 70, w: 16, g0: -110, g1: 80 })
          for (const v of VAN) s += toe(XE.hx, XE.hy, (ta - v - 0.18) / 0.3, { n: 4, r: 62, d: 52, w: 11, g0: -110, g1: -40, mau: M.nghe })
          const vg = khoang(ta, 4.5, 7.2, 0.2) * nhanh
          if (vg > 0.03) s += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g * 0.45)})" opacity="${f(vg * 100) / 100}">${[0, 1, 2].map((i) => `<g transform="rotate(${i * 120})">${vach('M147 0A147 147 0 0 1 73.500 127', M.trang, 11)}${vach('M163 43A169 169 0 0 1 130 108', M.trang, 7)}</g>`).join('')}</g>` + vetGio(540, XE.FL - 500, 390, 120, ta, vg, { huong: 1, n: 4, day: 10 })
          const ch = [XE.X - 14 * S0, XE.Y - 56 * S0]; s += toe(ch[0], ch[1], (ta - 7.75) / 0.4, { n: 7, r: 34, d: 56, w: 11, mau: M.nghe, g0: 150, g1: 390 })
          for (const [a, X1, Y1, r] of [[7.7, 604, XE.FL - 196, 50], [8.05, 420, XE.FL - 330, 40]]) { const z = xung(ta, a, a + 0.7); if (z) s += sao(X1, Y1, r * z, M.trang) }
          viet(tr, s)
        }
      },
    },
  })

  /* ================= 筑: trát vữa, đặt gạch, gõ cộc cộc, tường cao dần ================= */
  const TG = { W: 232, H: 84, Y: 960, F: [404, 884], x: (i) => (i % 2 ? 512 : 456) }, LOT = '#d9d4c8', LOT_DAM = '#bcb6a8', GACH = ['#d9503f', '#c43d30', '#b83427']
  /** Bảy viên đặt nhanh dần: [hàng, viên, giây bắt đầu, lâu]. */
  const XEP = (() => { let a = 2.92; return [0.66, 0.58, 0.52, 0.48, 0.45, 0.42, 0.4].map((d, i) => { const q = [2 + ((i + 1) >> 1), (i + 1) % 2, a, d]; a += d; return q }) })()
  /** Chỗ nằm của viên gạch: tâm [x, y]. */
  const oGach = (i, k) => [TG.x(i) + TG.W * (k + 0.5), TG.Y - TG.H * (i + 0.5) + 5]
  const vienGach = (i, k) => { const w = TG.W / 2 - 5, h = TG.H / 2 - 5, m = GACH[(i * 2 + k * 1 + (i >> 1)) % 3]; return hop(-w, -h, w, h, 9, m) + hop(-w + 9, -h + 8, w - 26, -h + 17, 4, '#e8705c') + vach(`M${w - 46} ${h - 13}h24M${-w + 18} ${h - 20}h9`, '#8f241b', 6) }
  Object.assign(CANH, {
    筑: {
      lon: 5, dat: 958, D: 9.8, vai: { muc: { ai: 'muctinh', x: 212, the: { T: 'ep' }, them: ['mieng -36:1.2 0.4 ngang 2.95 cuoi 4.3 hau 6.45 ngang 6.6 cuoi 9.4 0', 'mohoi 4.6 7'] } },
      dien: ['2.34 muc mat chat 0.2', '2.64 muc mat chat 0.2', '5.3 muc mat chat 0.7', '6.55 muc mat vui 0.7', '7.6 muc mat tron 1', '8.65 muc mat vui 0.9'],
      /** Chỗ viên gạch đang được bưng ở giây t: [x, y, hàng, viên], hoặc null. */
      bung(t) {
        if (t >= 1.36 && t < 2.08) { const [X, Y] = oGach(2, 0), u = kep((t - 1.42) / 0.62); return [tron(TG.F[0], X, muot(u)), tron(TG.F[1], Y, muot(u)) - 110 * S(u * PI), 2, 0] }
        for (const [i, k, a, d] of XEP) if (t >= a && t < a + d * 0.74) { const [X, Y] = oGach(i, k), u = kep((t - a) / (d * 0.74)); return [tron(TG.F[0], X, muot(u)), tron(TG.F[1], Y, muot(u)) - 70 * S(u * PI), i, k] }
        return null
      },
      /** Bay: [x, y, góc, hiện]. Trát ở 0,5…1,3, gõ ở 2,2…2,8. */
      bay(t) {
        if (t < 1.36) { const u = muot((t - 0.68) / 0.62); return [tron(566, 868, u), TG.Y - TG.H * 2 + 2 + 3 * S(t * 30) * khoang(t, 0.7, 1.3, 0.05), 0, khoang(t, 0.3, 1.38, 0.14)] }
        const [X, Y] = oGach(2, 0); let nang = 62; for (const a of [2.36, 2.66]) nang *= 1 - xung(t, a - 0.14, a + 0.14) ** 0.6
        return [X + 6, Y - 44 - 165 - nang, -115, khoang(t, 2.1, 2.92, 0.12)]
      },
      tay(t) {
        const [bx, by, g] = this.bay(t), trat = [bx - 118, by - 56], go = [bx + 1, by + 121], [X0, Y0] = oGach(2, 0)
        if (t < 1.3) return trat
        if (t < 2.06) { const q = this.bung(t), d = q ? [q[0] - 74, q[1] + 34] : [X0 - 74, Y0 + 34]; return lat(trat, d, len(t, 1.3, 0.14)) }
        if (t < 2.9) return lat([X0 - 74, Y0 + 34], go, len(t, 2.08, 0.16))
        for (let n = 0; n < XEP.length; n++) {
          const [i, k, a, d] = XEP[n], [X, Y] = oGach(i, k), dau = [TG.F[0] - 74, TG.F[1] + 34], cuoi = [X - 74, Y + 34]
          if (t < a) return dau
          if (t < a + d * 0.74) { const q = this.bung(t); return [q[0] - 74, q[1] + 34] }
          if (t < a + d) { const ke = XEP[n + 1] ? dau : [cuoi[0] - 60, cuoi[1] + 10]; return lat(cuoi, ke, muot((t - a - d * 0.74) / (d * 0.26))) }
        }
        const [X, Y] = oGach(XEP.at(-1)[0], XEP.at(-1)[1]); return [X - 134, Y + 44]
      },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, lam = khoang(ta, 0.4, 6.5, 0.3), nhon = len(ta, 7.15, 0.4); nin(m, p, ta, this.D, 0.4); giauTay(p, 'P')
        const B = this.tay(ta); p.rot += lam * (3 + (B[0] - 600) / 90); p.dx += lam * (B[0] - 560) / 90
        for (const a of [2.36, 2.66]) { p.q += 0.05 * xung(ta, a - 0.04, a + 0.18); p.rot += 3 * xung(ta, a - 0.06, a + 0.16) }
        for (const [, , a, d] of XEP) p.q += 0.04 * xung(ta, a + d * 0.6, a + d)
        const cao = kep((660 - B[1]) / 340) * lam; p.q -= 0.06 * cao
        // Đi ra sau tường rồi vươn người cho mắt nhô qua mép, hết màn thì tụt xuống.
        const sang = len(ta, 7.12, 0.5), troi = nay((ta - 7.55) / 0.45) * (1 - len(ta, 9.3, 0.35)); p.dx += (724 - m.x) / m.s * sang; p.dy -= 73 * troi + 3 * Math.abs(S((ta - 7.1) * 13)) * khoang(ta, 7.12, 7.6, 0.08)
        chanDung(p)
        const q = this.bung(ta), bay = this.bay(ta), [Xc, Yc] = oGach(5, 1)
        ngo(vai, the, 'muc', q ? [q[0], q[1]] : ta < 2.95 ? [bay[0], ta < 1.36 ? bay[1] : oGach(2, 0)[1]] : [B[0] + 60, B[1]], khoang(ta, 0.3, 6.45, 0.2)); const nhin = khoang(ta, 7.8, 9.2, 0.2); p.gx = tron(p.gx, -0.8 + 1.6 * len(ta, 8.2, 0.35), nhin); p.gy = tron(p.gy, 0.35, nhin)
      },
      dung(x) {
        const nen = san(x, 880), m = x.vai.muc.m, tuong = nhomTruoc(m), t1 = tayMem(x, 'muc'), nap = nhomSan(x, 'muc'), t2 = tayMem(x, 'muc', 1), che = el(x.truoc, 'g'), tr = el(x.truoc, 'g')
        const bay = mien(goc([[-62, -48, 8], [98, 0, 6], [-62, 16, 8]]), THEP, `stroke="${GIAY}" stroke-width="9" paint-order="stroke" stroke-linejoin="round"`) + vach('M-52-30L58 1', '#d6dfe0', 8) + vach('M-52-14L-66-28L-84-38', THEP_DAM, 13) + vach('M-88-40L-146-68', GIAY, 40) + vach('M-88-40L-146-68', '#a8703c', 29) + vach('M-94-49L-136-69', GO_SANG, 7)
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien, 0, 1.04), q = this.bung(ta), [bx, by, bg, bk] = this.bay(ta)
          let w = E(714, TG.Y + 2, 290 * h, 14 * h, SAN_DAM)
          /* Viên gạch đã nằm vào tường, at: giây đặt xuống (âm là có sẵn). */
          const nam = (i, k, at, mat = '') => { const [X, Y] = oGach(i, k), v = ta - at, lun = at < 0 ? 0 : -9 * (1 - (i === 2 && !k ? 0.5 * len(ta, 2.36, 0.06) + 0.5 * len(ta, 2.66, 0.06) : len(ta, at + 0.05, 0.15))), phoi = at < 0 ? 0 : nay(v / 0.2); const w2 = TG.W / 2 - 5
            const trai = k ? -w2 - 14 : -w2 + 8, phai = k ? w2 - 8 : w2 + 14
            let s = i ? hop(trai, -TG.H / 2 + 12, phai, TG.H / 2 + 10, 6, LOT) : hop(trai, -TG.H / 2 + 12, phai, TG.H / 2 - 8, 6, LOT)
            if (at >= 0 && phoi > 0.02) s += [-1, 1].map((d) => cham(f(d * (w2 - 3)), TG.H / 2 - 2, f(11 * phoi), LOT)).join('')
            return dat(s + dat(vienGach(i, k) + mat, 0, lun), X, Y) }
          let s = ''; for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) s += nam(i, k, -1)
          // Dải vữa trát dọc mặt hàng trên.
          const vx = ta < 0.7 ? 0 : kep((bx + 100 - TG.x(1)) / (TG.W * 2 - 4), 0, 1); const vw = ta > 1.34 ? TG.W * 2 - 14 : vx * (TG.W * 2 - 14)
          if (vw > 6) { const x0 = TG.x(1) + 2, Y = TG.Y - TG.H * 2 + 10; let d = `M${x0} ${Y + 4}V${Y - 16}`; for (let X = x0 + 34; X < x0 + vw; X += 34) d += `Q${X - 17} ${Y - 32} ${X} ${Y - 17}`; s += mien(d + `L${f(x0 + vw)} ${Y - 16}V${Y + 4}Z`, LOT) + vach(`M${x0 + 14} ${Y - 6}H${f(x0 + Math.max(16, vw - 18))}`, LOT_DAM, 5) }
          // Viên đầu tiên có mắt, gõ thì nhắm tịt.
          if (ta >= 2.04) { const k = ta < 2.3 ? 'tron' : ta < 2.82 ? 'chat' : ta < 3.5 ? 'vui' : ta > 7.6 ? 'vui' : 'cham'; s += nam(2, 0, 2.04, matVat(34, -2, 11, k, chopNhe(ta, 0.2), ta > 3.5 ? 0.5 : -0.4, ta > 3.5 ? -0.8 : 0, M.trang)) }
          XEP.forEach(([i, k, a, d], n) => { const at = a + d * 0.74; if (ta < at) return; let mat = ''; if (n === XEP.length - 1) { const mo = ta > 7.75; mat = mo ? matVat(36, -6, 12, ta < 8 ? 'tron' : ta < 9.4 ? 'vui' : 'cham', 0, -0.2, -0.6, M.trang) + (ta > 8 ? mien('M-20 12H20Q18 35 0 35Q-18 35-20 12Z', M.trang) : vach('M-10 20H10', M.trang, 6)) : matVat(36, -6, 12, 'cham', 1, 0, 0, M.trang) } s += nam(i, k, at, mat) })
          w += s; const ve1 = `<g transform="translate(714 ${TG.Y}) scale(${h.toFixed(3)}) translate(-714 ${-TG.Y})">${w}</g>`, truoc1 = ta >= 7.12; viet(tuong, truoc1 ? '' : ve1); viet(che, truoc1 ? ve1 : '')
          // Tay: cầm bay, bưng gạch, lau trán.
          const N = m.raSan(the.muc, [40, -13]); let H = lat(N, this.tay(ta), len(ta, 0.28, 0.3))
          const lau = len(ta, 6.45, 0.35), quet = muot((ta - 6.82) / 0.3), k = moc(ta, this.D) * (1 - len(ta, 7.02, 0.12))
          const tran = m.raSan(the.muc, [22 - 40 * quet, m.m.y - 27 - 5 * S(quet * PI)])
          H = lat(H, tran, lau)
          const nhanh = ta < 6.45 ? t1 : t2, V = [21 + 2 * lau, -40]; viet(nap, ta >= 6.45 && k > 0.6 ? napVai(m, the.muc, V, 36) : ''); (ta < 6.45 ? t2 : t1)(the, V, H, { k: 0 })
          const g1 = khoa(ta, [[1.25, 18], [1.45, -12], [2.05, -12], [2.2, 36], [2.85, 36], [3, -10]])
          nhanh(the, V, H, { g0: tron(-25, -12, lau), g1: tron(g1, -160, lau), w: [25, 17], la: 8, xoe: 0.75 * khoang(ta, 1.36, 2.1, 0.12) + 0.75 * khoang(ta, 2.95, 6.45, 0.15), k })
          // Gạch đang bưng, bay trát, tia gõ, bụi đặt, sao lúc xong.
          let o = ''
          if (q) { const [X, Y, i, kk] = q, z = i === 2 && !kk ? nay((ta - 1.36) / 0.16) : nay((ta - XEP.find((v) => v[0] === i && v[1] === kk)[2]) / 0.09), mat = i === 2 && !kk ? matVat(34, -2, 11, 'cham', 0, -0.8, 0.2, M.trang) : i === 6 && kk === 1 ? matVat(36, -6, 12, 'cham', 1, 0, 0, M.trang) : ''; o += dat(hop(-TG.W / 2 + 3, -TG.H / 2 + 3, TG.W / 2 - 3, TG.H / 2 - 3, 11, GIAY) + vienGach(i, kk) + mat, X, Y, -5 * S(kep((Y - 200) / 300) * PI), kep(z)) }
          if (bk > 0.02) { const [gx, gy] = ta < 1.36 ? [-118, -56] : [0, 121]; o += dat(bay + (ta > 0.4 && ta < 1.25 ? mien('M-46-12Q-30-34-4-22Q18-30 30-8Z', LOT) : ''), H[0] - gx * bk, H[1] - gy * bk, bg, bk) }
          for (const a of [2.36, 2.66]) { const [X, Y] = oGach(2, 0); o += toe(X + 6, Y - 44, (ta - a) / 0.26, { n: 7, r: 30, d: 66, w: 13, g0: -175, g1: -5 }) }
          for (const [i, kk, a, d] of XEP) { const [X, Y] = oGach(i, kk); o += bui(X, Y + 30, (ta - a - d * 0.74) / 0.32, 0.9, 0, LOT) }
          for (const [a, X, Y, r] of [[8, 520, 130, 46], [8.35, 955, 240, 46], [8.7, 940, 100, 36]]) { const z = xung(ta, a, a + 0.75); if (z) o += sao(X, Y, r * z, M.trang) }
          // Hai đầu tua bám mép tường.
          const bam = nay((ta - 7.85) / 0.22) * (1 - len(ta, 9.25, 0.12))
          if (bam > 0.02) { const Y = TG.Y - TG.H * 6 + 10; for (const d of [-1, 1]) { const X = 724 + d * 206, tua = `M${724 + d * 140} ${Y - 36}Q${X + d * 4} ${Y - 66} ${X} ${Y - 8}Q${X - d * 3} ${Y + 20} ${X - d * 12} ${Y + 40}`; o += `<g transform="translate(${X} ${Y}) scale(${f(bam * 100) / 100}) translate(${-X} ${-Y})">${vach(tua, GIAY, 60) + vach(tua, 'var(--muc)', 46)}</g>` } }
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 建 干: mực đội mũ bảo hộ vàng ================= */
  const VANG = '#f2b632', VANG_DAM = '#d9952a'
  const MU_BH = mien('M-30-87C-31-117-16-126 0-126.500C16-126 31-117 30-87Z', VANG, `stroke="${GIAY}" stroke-width="2" paint-order="stroke"`) + mien(outline([[-43, -81, 0.5], [-30, -92], [0, -93], [30, -92], [43, -81, 0.5], [25, -80], [0, -82], [-25, -80]]), VANG_DAM) + vach('M0-124V-96M-15-119Q-19-108-18-96M15-119Q19-108 18-96', '#f7cf6a', 4.2)
  /** Mũ bám theo đầu mực (đã gọi nin). k: phồng 0…1; dy, r: nảy lên và nghiêng, theo đơn vị của mực. */
  const doiMu = (m, p, ta, k, dy = 0, r = 0) => (k <= 0.02 ? '' : `<g transform="matrix(${m.maTran({ ...p, q: p.q - S(ta * 1.9 + m.ph) * 0.011 }).map((v) => v.toFixed(4)).join(' ')})"><g transform="translate(0 ${f(dy - 96)}) rotate(${f(r)}) scale(${(0.74 * k).toFixed(3)}) translate(0 88)">${MU_BH}</g></g>`)

  /* ----- 建: mực ra hiệu, móc cẩu thả tường rồi mái, nhà mở mắt ----- */
  const NH = { x0: 486, x1: 950, y0: 590, y1: 940, X: 718 }
  Object.assign(CANH, {
    建: {
      lon: 5, dat: 940, D: 9.2, vai: { muc: { ai: 'muctinh', x: 232, the: { T: 'ep' }, them: ['mieng -36:1.2 0.4 ngang 3 cuoi 3.4 ngang 4.75 cuoi 5.25 hau 5.85 cuoito 8.9 0'] } },
      dien: ['5.25 muc mat tron 0.55', '5.85 muc mat vui 3'],
      /** Đầu tay phải (toạ độ sân): giơ lên ra hiệu trước, rồi hạ dần theo món đang xuống. */
      tay(t, N) {
        const len1 = [424, 468], ngang = [452, 640], ha = [438, 780]
        let q = khoa(t, [[0.15, N], [0.38, len1], [1.55, len1], [1.72, [430, 440]], [1.9, len1], [3, ha], [3.12, ngang], [3.2, ngang], [3.42, len1], [3.55, len1], [4.66, ha], [4.8, ngang], [5.45, ngang], [5.92, [440, 420]]])
        for (const a of [0.45, 0.7, 0.95, 1.2, 1.4]) q = [q[0], q[1] + 62 * xung(t, a - 0.04, a + 0.2)]
        const vay = khoang(t, 1.9, 2.95, 0.15) + khoang(t, 3.55, 4.6, 0.15) + khoang(t, 6.1, 8.6, 0.25); return [q[0] + 20 * S(t * 11) * vay, q[1]]
      },
      /** Mảng tường và mái còn cách chỗ lắp bao xa (âm là còn ở trên). */
      tuongY: (t) => -960 * (1 - muot((t - 1.82) / 1.18)),
      maiY: (t) => -640 * (1 - muot((t - 3.52) / 1.18)),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m; nin(m, p, ta, this.D, 0.4); giauTay(p, 'P')
        p.rot += 2 * khoang(ta, 0.3, 5.3, 0.3) - 3 * khoang(ta, 1.6, 1.85, 0.12) - 3 * khoang(ta, 3.3, 3.55, 0.12)
        for (const a of [0.45, 0.7, 0.95, 1.2, 1.4]) p.q += 0.035 * xung(ta, a, a + 0.22)
        const vui = khoang(ta, 5.85, 8.8, 0.25); p.dy -= 7 * Math.abs(S((ta - 6.9) * 6.4)) * khoang(ta, 6.95, 7.9, 0.1); p.q += 0.08 * rung(ta, 6.9, 18, 6) - 0.04 * xung(ta, 6.1, 6.35)
        chanDung(p); const nhin = ta < 1.75 ? [NH.X, 760] : ta < 3.15 ? [NH.X, Math.max(260, 760 + this.tuongY(ta))] : ta < 3.45 ? [NH.X, 300] : ta < 5 ? [NH.X, Math.max(260, 520 + this.maiY(ta))] : [NH.X, 700]
        ngo(vai, the, 'muc', nhin, khoang(ta, 0.3, 5.75, 0.2))
      },
      dung(x) {
        const nen = san(x, 862), m = x.vai.muc.m, sau = el(x.sau, 'g'), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), tr = el(x.truoc, 'g')
        const { x0, x1, y0, y1, X } = NH, TUONG = '#f3e2bd', TUONG_DAM = '#dcc597', NGOI = '#c93a2e', NGOI_DAM = '#a32c22'
        const tuong = hop(x0, y0, x1, y1, 6, TUONG) + hop(x0, y1 - 46, x1, y1, 4, TUONG_DAM) + hop(x0 - 6, y0 - 4, x1 + 6, y0 + 22, 6, GO)
        const mai = hop(x1 - 112, y0 - 196, x1 - 56, y0 - 80, 6, '#8a4a3a') + hop(x1 - 122, y0 - 212, x1 - 46, y0 - 190, 6, '#6d382c') + mien(goc([[x0 - 34, y0 + 8, 10], [X, y0 - 226, 20], [x1 + 30, y0 + 8, 10]]), NGOI) + mien(goc([[X, y0 - 222, 8], [x1 + 30, y0 + 8, 6], [x1 - 84, y0 + 8, 6]]), NGOI_DAM) + hop(x0 - 34, y0 - 8, x1 + 30, y0 + 14, 9, '#8c251d')
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien, 0, 1.04), lun = 1 - 0.035 * rung(ta, 3, 22, 7) - 0.07 * rung(ta, 4.7, 17, 5) - 0.03 * xung(ta, 5.85, 6.2)
          let w = E(X, y1 + 2, 270 * h, 14 * h, SAN_DAM) + hop(x0 - 20, y1 - 14, x1 + 20, y1 + 4, 6, '#a8a398')
          // Khung gỗ dựng từng thanh.
          const moc1 = (a, d = 0.24) => nay((ta - a) / d)
          if (ta < 3.05) {
            for (const [X1, a] of [[x0 + 16, 0.45], [X, 0.7], [x1 - 16, 0.95]]) { const k = moc1(a); if (k > 0.02) w += hop(X1 - 15, y1 - 12 - (y1 - y0 - 12) * k, X1 + 15, y1 - 12, 6, GO) + vach(`M${X1} ${f(y1 - 24)}V${f(y1 - (y1 - y0 - 24) * k)}`, GO_DAM, 5) }
            const b = moc1(1.2); if (b > 0.02) w += hop(x0, y0, x0 + (x1 - x0) * b, y0 + 30, 7, GO_SANG)
            const c = moc1(1.4); if (c > 0.02) w += vach(`M${x0 + 34} ${y1 - 26}L${f(tron(x0 + 34, X - 22, c))} ${f(tron(y1 - 26, y0 + 40, c))}M${x1 - 34} ${y1 - 26}L${f(tron(x1 - 34, X + 22, c))} ${f(tron(y1 - 26, y0 + 40, c))}`, GO, 18)
          }
          // Mảng tường và mái, đung đưa quanh móc.
          const dT = this.tuongY(ta), dM = this.maiY(ta), lac = (a, b) => 5 * S((ta - a) * 5.6) * (1 - muot((ta - a) / (b - a))), gT = lac(1.82, 3), gM = lac(3.52, 4.7)
          if (ta >= 1.82) w += `<g transform="rotate(${f(gT)} ${X} ${f(y0 - 100 + dT)}) translate(0 ${f(dT)})">${tuong}</g>`
          // Cửa sổ làm mắt, cửa ra vào, miệng cười.
          const cua = nay((ta - 5.2) / 0.28); if (cua > 0.02) {
            w += dat(hop(-66, -154, 66, 0, 26, GO_DAM) + hop(-52, -140, 52, 0, 18, '#b0703c') + cham(30, -70, 10, VANG), X, y1 - 4, 0, cua)
            const mat = ta < 5.45 ? 'nham' : ta < 5.85 ? 'tron' : 'vui', chop = ta > 5.45 && ta < 5.85 ? xung(ta, 5.55, 5.72) : 0
            for (const d of [-1, 1]) w += dat(hop(-62, -60, 62, 60, 16, M.trang) + hop(-50, -48, 50, 48, 9, NUOC_NHAT) + (mat === 'nham' ? vach('M-24 0H24', M.muc, 11) : matVat(0, 0, mat === 'vui' ? 20 : 19, mat === 'vui' ? 'vui' : 'cham', chop, mat === 'vui' ? 0 : -0.5).replace(/.*/, (s) => s) ) + hop(-70, 56, 70, 76, 8, GO), X + d * 140, y0 + 112, 0, cua)
            w += dat(ta < 5.85 ? vach('M-22 0H22', M.muc, 10) : mien('M-40-14H40Q36 30 0 30Q-36 30-40-14Z', M.muc) + mien('M-20 16Q0 4 20 16Q10 29 0 29Q-10 29-20 16Z', '#e0717f'), X, y0 + 150, 0, cua)
          }
          if (ta >= 3.52) w += `<g transform="rotate(${f(gM)} ${X} ${f(y0 - 300 + dM)}) translate(0 ${f(dM)})">${mai}</g>`
          // Móc cẩu: dây thẳng từ mép trên, hai sợi quàng vào món đang thả.
          let cx = X, cy = khoa(ta, [[1.5, 150 + 8 * S(ta * 2)], [1.8, -260]]), day = ''
          if (ta >= 1.82 && ta < 3.45) { cy = y0 - 104 + dT + (ta > 3.08 ? 0 : 0); if (ta < 3.1) day = `M${x0 + 50} ${f(y0 + 6 + dT)}L${X} ${f(cy + 26)}L${x1 - 50} ${f(y0 + 6 + dT)}`; else cy = tron(y0 - 104, -220, len(ta, 3.1, 0.34)) }
          else if (ta >= 3.45) { cy = y0 - 296 + dM; if (ta < 4.8) day = `M${x0 + 80} ${f(y0 - 66 + dM)}L${X} ${f(cy + 26)}L${x1 - 80} ${f(y0 - 66 + dM)}`; else cy = tron(y0 - 296, -200, len(ta, 4.8, 0.4)) }
          let c = ''; if (cy > -90 && h > 0.02) c = (day && `<g transform="rotate(${f(ta < 3.45 ? gT : gM)} ${X} ${f(cy)})">${vach(day, '#5d6a70', 7)}</g>`) + vach(`M${cx} -60V${f(cy - 30)}`, '#4a5257', 9) + hop(cx - 26, cy - 44, cx + 26, cy + 2, 12, VANG) + cham(cx, f(cy - 22), 8, VANG_DAM) + vach(`M${cx} ${f(cy)}v12a15 15 0 1 1-17 17`, '#4a5257', 12)
          viet(sau, `<g transform="translate(${X} ${y1}) scale(${h.toFixed(3)} ${(h * lun).toFixed(3)}) translate(${-X} ${-y1})">${w}</g>${c}`)
          // Tay ra hiệu, mũ.
          const p = the.muc, N = m.raSan(p, [41, -13]), H = lat(N, this.tay(ta, N), kep(hien)), k = moc(ta, this.D), gio = khoang(ta, 0.3, 8.8, 0.2)
          t1(the, [23, -40], H, { g0: -10, g1: tron(90, -74, kep(gio)), w: [24, 17], la: 7 * (1 - kep(gio)), xoe: 0.85 * kep(gio), k })
          const hai = len(ta, 5.85, 0.3) * (1 - len(ta, 8.75, 0.3)), L = lat(m.raSan(p, [-36, -20]), [84 - 18 * S(ta * 11), 452], hai); t2(the, [-23, -40], L, { g0: 195, g1: tron(120, 266, hai), w: [24, 17], la: 0, xoe: 0.85 * hai, k: k * kep(hai * 3) })
          const nhay = xung(ta, 6.15, 6.9), mu = doiMu(m, p, ta, Math.min(nay((ta - 0.02) / 0.3), muot((this.D - ta) / 0.3)), -40 * nhay, 24 * S(kep((ta - 6.15) / 0.75) * PI * 2))
          let o = mu
          for (const a of [3, 3.04]) o += bui(x0, y1 - 6, (ta - a) / 0.6, 1.4, -1) + bui(x1, y1 - 6, (ta - a) / 0.6, 1.4, 1)
          o += toe(x0 - 20, y0 + 6, (ta - 4.7) / 0.34, { n: 7, r: 24, d: 60, w: 13, g0: 100, g1: 260 }) + toe(x1 + 16, y0 + 6, (ta - 4.7) / 0.34, { n: 7, r: 24, d: 60, w: 13, g0: -80, g1: 80 })
          for (const [a, X1, Y1, r] of [[5.95, 500, 400, 44], [6.3, 950, 330, 56], [7.1, 540, 300, 36], [7.6, 930, 440, 42]]) { const z = xung(ta, a, a + 0.75); if (z) o += sao(X1, Y1, r * z, M.trang) }
          viet(tr, o)
        }
      },
    },
  })

  /* ----- 干: khoan bê tông, cả người rung, tắt máy rồi vẫn còn rung ----- */
  const KH = { X: 512, Y: 784, dat: 950 }
  /** Đường nứt từ mũi khoan: các khúc gãy. */
  const NUT = [[[0, 0], [-70, -18], [-118, 6], [-196, -10], [-262, 12], [-330, 2]], [[0, 0], [62, -14], [128, 10], [190, -16], [268, 0], [340, -20]], [[-10, 4], [-46, 24], [-106, 30], [-150, 52], [-214, 50]], [[10, 4], [52, 28], [118, 24], [160, 50], [232, 46]], [[-118, 6], [-150, -30], [-212, -38]], [[128, 10], [170, -34], [226, -44]]]
  const nutDai = NUT.map((P) => P.slice(1).reduce((a, [x, y], i) => a + Math.hypot(x - P[i][0], y - P[i][1]), 0))
  Object.assign(CANH, {
    干: {
      lon: 5.6, dat: 890, D: 9.4, vai: { muc: { ai: 'muctinh', x: KH.X, them: ['mieng -36:1.2 0.45 ngang 0.85 rang 3.2 hau 3.95 rang 6.3 0 6.5 hau 7.95 cuoi 9.2 0', 'mohoi 3.2 4.1', 'mohoi 4.3 6.4 ban', 'maHong 4.5 9'] } },
      dien: ['0.5 muc mat chat 0.4', '4.15 muc mat chat 2.1', '6.75 muc mat tron 1.1', '8 muc mat vui 1.3'],
      /** Độ rung của máy và của người. */
      may: (t) => khoang(t, 0.95, 3.2, 0.1) + 1.5 * khoang(t, 4.15, 6.3, 0.1),
      rungNguoi(t) { return this.may(t) + (t > 6.3 ? 1.2 * Math.exp(-(t - 6.3) * 1.25) * (1 - len(t, 7.7, 0.4)) : 0) },
      /** Vết nứt đã lan tới đâu (0…1). */
      nut: (t) => 0.52 * muot((t - 1) / 2.1) + 0.48 * muot((t - 4.2) / 2),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, a = this.rungNguoi(ta); nin(m, p, ta, this.D, 0.3); giauTay(p)
        p.q += 0.06 * xung(ta, 0.45, 0.95) + 0.016 * a * S(ta * 61) + 0.035 * S((ta - 3.2) * 9) * khoang(ta, 3.25, 4, 0.15); p.dx += 1.5 * a * S(ta * 67); p.dy += 0.9 * a * S(ta * 53 + 1); p.rot += 0.8 * a * S(ta * 43)
        p.gx += 0.55 * a * S(ta * 39 + 2); p.gy += 0.4 * a * C(ta * 33)
        const nhin = khoang(ta, 6.75, 7.85, 0.2); p.gx = tron(p.gx, 0.25 * S(ta * 30) * a, nhin); p.gy = tron(p.gy, 0.6, nhin)
        p.q += 0.05 * len(ta, 8, 0.4) * (1 - len(ta, 9, 0.3))
        chanDung(p)
      },
      dung(x) {
        const nen = san(x, 846, '#c3bdaf'), m = x.vai.muc.m, mat = el(x.sau, 'g'), nap = nhomSan(x, 'muc'), tq = tayMem(x, 'muc', 1), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), may = nhomSan(x, 'muc'), tr = el(x.truoc, 'g')
        const CAM = '#e8783a', CAM_DAM = '#c4561f', DA = ['#8f9592', '#a8a398', '#77807c']
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), p = the.muc, a = this.may(ta), k = this.nut(ta), { X, dat: D } = KH
          // Vết nứt lan trên nền.
          let v = ''; if (k > 0.01) NUT.forEach((P, i) => { const l = nutDai[i] * (i > 3 ? kep((k - 0.4) / 0.6) : k); if (l > 2) v += vach('M' + P.map(([x1, y1]) => `${X + x1} ${D + y1}`).join('L'), '#6f675a', f((i > 3 ? 7 : 8) + 5 * len(ta, 4.2, 1.2)), `stroke-dasharray="${f(l)} 9999"`) })
          viet(mat, v && `<g opacity="${f(h * 100) / 100}">${v}</g>`)
          // Máy khoan trước bụng: tay ngang, thân cam có mắt, mũi thép cắm xuống.
          const rk = 10 * Math.min(1, a) * S(ta * 58), Y = KH.Y + rk + 10 * xung(ta, 0.6, 0.95), vao = 14 * k
          const kieu = a > 0.2 ? 'chat' : ta < 0.95 ? 'cham' : ta < 4.15 ? 'tron' : ta < 6.3 ? 'cham' : ta < 7.95 ? 'xoay' : 'vui'
          const matK = kieu === 'xoay' ? [-1, 1].map((s) => cham(s * 29, 60, 15, M.trang) + dat(vach('M0 0C4-6 11 0 7 7C1 14-12 8-11-3C-9-17 11-19 17-5', M.muc, 4.500), s * 29, 60, (ta * 260 * s) % 360, 0.8)).join('') : matVat(28, 61, 11, kieu, ta > 3.2 && ta < 4.15 ? 0.5 : 0, 0, 0, M.muc)
          const mieng = a > 0.2 ? vach('M-18 88l9-7 9 7 9-7 9 7', M.muc, 6) : ta < 7.95 ? E(0, 87, 10, 9, M.muc) : vach('M-18 82Q0 100 18 82', M.muc, 6)
          const bit = mien(goc([[-21, 126, 3], [21, 126, 3], [15, 160 + vao, 3], [0, 178 + vao, 2], [-15, 160 + vao, 3]]), THEP_DAM)
          const than = bit + hop(-48, 106, 48, 130, 9, '#4a5257') + hop(-36, -4, 36, 34, 8, THEP) + hop(-290, -15, 290, 15, 15, THEP_DAM) + [-1, 1].map((s) => hop(s * 258 - 44, -21, s * 258 + 44, 21, 18, '#3c4347')).join('') + hop(-94, 20, 94, 114, 32, CAM, `stroke="${GIAY}" stroke-width="9" paint-order="stroke"`) + hop(-94, 28, 94, 39, 4, CAM_DAM) + matK + mieng
          const veMay = dat(than, X, Y, 1.2 * Math.min(1, a) * S(ta * 47), h)
          // Hai tay nắm tay cầm, hết màn thì buông, tay phải đi vòng ngoài lên quệt trán.
          const nam = len(ta, 0.25, 0.3), buong = len(ta, 6.45, 0.3), N = [m.raSan(p, [-42, -13]), m.raSan(p, [42, -13])], G = [-1, 1].map((s, i) => lat(N[i], [X + s * 246, Y - 4], nam)), quet = muot((ta - 6.95) / 0.5), k0 = moc(ta, this.D)
          const L = lat(G[0], N[0], buong), tran = m.raSan(p, [24 - 44 * quet, m.m.y - 31 - 4 * S(quet * PI)]), ngoai = [X + 262, KH.dat - 380]
          const R = ta < 6.45 ? G[1] : khoa(ta, [[6.45, G[1]], [6.7, ngoai], [6.95, tran], [7.45, tran], [7.7, ngoai], [8, N[1]]]), om = 1 - buong
          // Cánh tay đi từ sau thân ra; riêng lúc quệt trán tay phải vòng ra trước mặt.
          const truoc = ta >= 6.45 && ta < 7.75, VT = [-22, -43], VP = truoc ? [26, -36] : [22, -43], o1 = { w: [26, 19], la: 6, k: k0, cong: 0.5 }
          t1(the, VT, L, { ...o1, g0: tron(205, 150, buong), g1: tron(tron(90, 70, nam), 90, buong) })
          const oR = { ...o1, g0: tron(-25, 8, buong), cong: tron(0.5, 0.64, buong), g1: khoa(ta, [[0.25, 90], [0.55, 110], [6.45, 110], [6.7, 270], [6.95, 196], [7.45, 196], [7.75, 90]]) }
          ;(truoc ? t2 : tq)(the, VP, R, { k: 0 }); (truoc ? tq : t2)(the, VP, R, oR)
          viet(nap, truoc && k0 > 0.6 ? napVai(m, p, VP, 34) : '')
          // Đầu tua quấn quanh hai đầu tay cầm: một khoanh trơn.
          const ban = (X1, Y1) => dat(hop(-30, -34, 30, 34, 28, 'var(--muc)', `stroke="${GIAY}" stroke-width="13" paint-order="stroke"`), X1, Y1, 0, k0)
          viet(may, veMay + (nam > 0.9 && buong < 0.1 ? G.map(([X1, Y1]) => ban(X1, Y1 + rk)).join('') : ''))
          // Mũ nảy, đá vụn văng, đá đọng quanh mũi khoan.
          const na = this.rungNguoi(ta), o0 = doiMu(m, p, ta, Math.min(nay((ta - 0.02) / 0.3), muot((this.D - ta) / 0.3)), -7 * Math.min(1.6, na) * Math.abs(S(ta * 29)), 5 * na * S(ta * 23) - 9 * len(ta, 7.2, 0.3) * (1 - len(ta, 8.9, 0.3)))
          let o = ''; const dong = kep(k * 2) * h
          if (dong > 0.02) for (let i = 0; i < 9; i++) { const d = i % 2 ? 1 : -1, r = (11 + 12 * le(i, 91)) * dong * kep(k * 9 - i * 0.6); if (r > 2) o += dat(mien(goc([[-r, r * 0.5, 3], [-r * 0.5, -r * 0.6, 3], [r * 0.6, -r * 0.5, 3], [r, r * 0.5, 3]]), DA[i % 3]), X + d * (18 + 84 * le(i, 92)), D + 4 + 16 * le(i, 93), 0, 1) }
          for (let i = 0; i < 24; i++) { const lau1 = 0.42 + 0.2 * le(i, 94), t0 = Math.floor((ta - i * 0.037) / lau1) * lau1 + i * 0.037, u = (ta - t0) / lau1, q = this.may(t0); if (q < 0.5 || u <= 0 || u >= 1) continue; const d = i % 2 ? 1 : -1, v1 = (90 + 210 * le(i, 95)) * Math.min(1.4, q), r = (8 + 10 * le(i, 96)) * kep((1 - u) * 4) * (q > 1.2 ? 1.2 : 1); o += dat(mien(goc([[-r, r * 0.4, 2], [-r * 0.2, -r * 0.8, 2], [r, -r * 0.2, 2], [r * 0.3, r * 0.8, 2]]), DA[i % 3]), X + d * (30 + v1 * u), D - 4 - (150 + 130 * le(i, 97)) * Math.min(1.3, q) * 4 * u * (1 - u) * 0.6, u * 400 * d) }
          if (a > 0.3) { o += bui(X - 30, D + 10, (ta * 2.2) % 1, 0.9, -1, '#e4e0d4') + bui(X + 30, D + 10, (ta * 2.2 + 0.5) % 1, 0.9, 1, '#e4e0d4'); for (const d of [-1, 1]) o += vach([0, 1, 2].map((i) => { const Y1 = KH.Y - 40 + i * 52, X1 = X + d * (330 + 16 * S(ta * 40 + i)); return `M${f(X1)} ${f(Y1)}q${d * 22} 14 0 30` }).join(''), M.trang, f(8 * Math.min(1, a))) }
          for (const [a1, X1, Y1, r] of [[8.1, 240, 300, 40], [8.5, 790, 360, 48]]) { const z = xung(ta, a1, a1 + 0.7); if (z) o += sao(X1, Y1, r * z, M.trang) }
          viet(tr, o0 + o)
        }
      },
    },
  })
}
