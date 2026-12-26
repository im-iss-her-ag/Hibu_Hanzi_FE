/* ĐỘNG TỪ · Lễ phép, sợi dây: 请 邀 迎 敬 握 拜 抱 贴 裹 断 连 结 振 震 闭   (giao-viec-11.md, V24)
   Đã vẽ: 握 拜 抱 贴 裹. Các chữ còn lại đang tạm dừng.
   Dùng chung được: DO_CANH.cuiGap(m, g) (mực trơn gập người sang phải g radian, chân đứng yên; trả về hàm đổi một điểm của dáng thẳng sang dáng gập),
   DO_CANH.luHuong(ta, k) (bàn thờ thấp, lư hương ba nén, khói bay; gốc ở giữa chân bàn). */
{
  const { E, hop, len, khoang, xung, rung, tayToi, datChan } = DO_CANH.tien, { goc } = DO_CANH, { toe } = DO_CANH.dt, DO = 180 / PI
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const bung = (ta, D, a = 0.25) => Math.min(nay((ta - a) / 0.45), muot((D - 0.1 - ta) / 0.35))
  const dat = (s, x, y, g = 0, k = 1) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${k.toFixed(3)})">${s}</g>`)
  /** Ống tua theo dãy điểm P trên sân, w(u) là nửa bề dày. Trả về { d, T, R }: viền kín và hai mép. */
  const ong = (P, w, tronDau = 1) => {
    const n = P.length - 1, T = [], R = []; let tx, ty, W
    P.forEach(([x, y], i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; tx = (b[0] - a[0]) / l; ty = (b[1] - a[1]) / l; W = w(i / n); T.push([x - ty * W, y + tx * W]); R.push([x + ty * W, y - tx * W]) })
    const e = P[n], mu = tronDau ? Array.from({ length: 7 }, (_, i) => { const a = PI / 2 - ((i + 1) / 8) * PI; return [e[0] + (tx * C(a) - ty * S(a)) * W, e[1] + (ty * C(a) + tx * S(a)) * W] }) : [], noi = (Q) => 'M' + Q.map((q) => q.map(f).join(' ')).join('L')
    return { d: noi([...T, ...mu, ...R.slice().reverse()]) + 'Z', mep: noi(T) + noi(R) }
  }
  /** Cánh tay vẽ đè lên vật (cùng công thức khuỷu tay với khung.js). A, B: tư thế { c, dai, k } theo toạ độ riêng của mực, hoà theo u. */
  const tayDe = (v, p, t, q, { mau = 'var(--muc)', w = rongTay(4.1, 3.1, 2.4), tu = 0.14 } = {}) => {
    const m = v.m, s = phia(t), va = m.d.vai ?? [21, -38], a = [s * va[0] * m.w, va[1]], c = q.c, dx = c[0] - a[0], dy = c[1] - a[1], d = Math.hypot(dx, dy) || 1, L = Math.max(q.dai ?? 44, d * 1.045), cung = Math.sqrt(L * L - d * d) / 2
    let nx = -dy / d, ny = dx / d; if (nx * s + ny * 0.3 < 0) { nx = -nx; ny = -ny } const b = [(a[0] + c[0]) / 2 + nx * cung * 1.35 * (q.k ?? 1), (a[1] + c[1]) / 2 + ny * cung * 1.35 * (q.k ?? 1)]
    return `<g transform="matrix(${m.maTran(p).map((n) => n.toFixed(3)).join(' ')})"><path d="${khucTua(a, b, c, w, tu, 1)}" fill="none" stroke="${GIAY}" stroke-width="2.6"/>${mien(khucTua(a, b, c, w), mau)}</g>`
  }
  const anTay = (v, t, an) => { v.m.tay[t].g.style.display = an ? 'none' : '' }
  /** Rút tay thường vào trong thân, khi đã vẽ tay riêng ở lớp trên. */
  const giauTay = (p, ...l) => { for (const t of l) p.tay[t] = { c: [phia(t) * 14, -36], k: 0.1, dai: 1, nghi: false } }
  /** Thân nghiêng mà chân vẫn đứng nguyên trên đất. */
  const giuChan = (p) => { const g = (p.rot + p.nhinRot) / DO, c = C(g), s = S(g); p.chan = (i, [x, y]) => [x * c + y * s, y * c - x * s] }

  /* ================= 握: hai bộ vest, hai tua quấn vào nhau, lắc ba nhịp ================= */
  const VL = 5.5, VY = 944, VX = [234, 790], NAM = 1.42, LAC = [[1.95, 3], [4.75, 2]]
  /** Độ cao của cái bắt tay theo giờ: ba nhịp dài, nghỉ, rồi hai nhịp nữa. */
  const lacTay = (t) => { let y = 0; LAC.forEach(([a, n], i) => { const u = (t - a) / 0.58; if (u > 0 && u < n) y += -S(u * 2 * PI) * (i ? 34 : 52) }); return y }
  Object.assign(CANH, {
    握: {
      lon: VL, dat: VY, D: 8.2, vai: { a: { ai: 'vestxanh', x: VX[0], the: { T: 'ep' }, them: ['mieng -51:1.5 0.5 ngang 1.5 cuoi 3.7 cuoito 7.7 0'] }, b: { ai: 'vestnau', x: VX[1], the: { P: 'ep' }, them: ['mieng -51:1.5 0.5 ngang 1.6 cuoi 3.8 cuoito 7.7 0'] } },
      dien: ['0.3 a nhin b', '0.4 b nhin a', '3.75 a mat vui 0.95', '3.85 b mat vui 0.85', '6.1 a nhin ta', '6.2 b nhin ta', '6.45 a mat vui 1.1', '6.5 b mat vui 1.1'],
      sua(the, ta) {
        const y = lacTay(ta), o = khoang(ta, 0.75, 7.5, 0.5)
        for (const [t, s] of [['a', 1], ['b', -1]]) { const p = the[t]; p.rot += s * (3.2 * o - 0.03 * y); p.nhinRot *= 0.5; p.q += y * 0.0006 + 0.03 * xung(ta, 0.55, 1); giuChan(p); if (ta > 0.02 && ta < this.D - 0.02) giauTay(p, s > 0 ? 'P' : 'T') }
      },
      dung(x) {
        const g = el(x.truoc, 'g'), nd = nhapDo(NAM + 0.1, 7), N = 44, X0 = 424, X1 = 600
        return (ta, the) => {
          const h = khoang(ta, 0.02, this.D, 0.22), vuon = nay((ta - 0.8) / 0.55) * (1 - len(ta, 7.35, 0.4)), quan = nay((ta - NAM + 0.1) / 0.4) * (1 - len(ta, 7.15, 0.25)), do_ = nd(ta), cy = 722 + lacTay(ta)
          for (const [t, k] of [['a', 'P'], ['b', 'T']]) anTay(x.vai[t], k, h > 0.02); if (h <= 0.02) return viet(g, '')
          const duong = [['a', 1], ['b', -1]].map(([t, s]) => {
            const A = x.vai[t].m.raSan(the[t], [s * 21, -39]), co = s > 0 ? X0 : X1, ngon = s > 0 ? X1 : X0, P = []
            for (let i = 0; i <= N; i++) {
              const u = i / N, v = 1 - u, z = kep((u - 0.45) / 0.55), y0 = u < 0.45 ? tron(A[1], cy, muot(u / 0.45)) + 34 * S((u / 0.45) * PI) : cy - 33 * quan * S(z * 2 * PI) // khúc sau xoắn quanh tua kia
              const T = [u < 0.45 ? tron(A[0], co, u / 0.45) : tron(co, tron(co + s * 88, ngon, quan), z), y0], R = [v * v * A[0] + 2 * u * v * (A[0] + s * 86) + u * u * (A[0] + s * 52), v * v * A[1] + 2 * u * v * (A[1] + 34) + u * u * (A[1] + 168)]
              P.push([tron(R[0], T[0], vuon), tron(R[1], T[1], vuon)])
            }
            const m = x.vai[t].m, ao = m.d.tay.mau.ao, i0 = Math.round(N * 0.45), w = (u) => (tron(26, 20, u) + 5 * Math.exp(-(((u - 0.95) / 0.1) ** 2))) * h, ca = ong(P, w), xoan = ong(P.slice(i0), (z) => w(0.45 + 0.55 * z)), giua = ong(P.slice(i0 + 6, N - 5), (z) => w(0.6 + 0.26 * z), 0)
            const iT = Math.round(N * 0.33), tay = ong(P.slice(0, iT + 1), (u) => 32 * h - 3 * u, 0), gau = ong(P.slice(iT, iT + 3), () => 30 * h, 0), to = (d) => mien(d, M.muc) + (do_ > 0.01 ? mien(d, M.son, `opacity="${f(do_ * 100) / 100}"`) : '')
            return { than: `<path d="${ca.d}" fill="none" stroke="${GIAY}" stroke-width="13" stroke-linejoin="round"/>` + mien(ca.d, M.muc) + to(xoan.d), de: vach(giua.mep, GIAY, 7, 'style="stroke-linecap:butt"') + to(giua.d), ao: mien(tay.d, ao, `stroke="${ao}" stroke-width="3" stroke-linejoin="round"`) + mien(gau.d, M.trang, `stroke="${M.trang}" stroke-width="3"`) }
          })
          viet(g, duong[0].than + duong[1].than + (quan > 0.4 ? duong[0].de : '') + duong[0].ao + duong[1].ao + toe(512, cy, (ta - NAM - 0.05) / 0.35, { n: 8, r: 70, d: 46 }))
        }
      },
    },
  })

  /* ================= 拜: ba lạy trước lư hương ================= */
  /** Gập người: từ chân tới bụng đứng yên, lưng cong thành cung, đầu cúi theo. */
  const uonLung = (g) => ([x, y]) => { const v = -y, V0 = 28, L = 48; if (v <= V0 || Math.abs(g) < 0.004) return [x, y]; const a = g * kep((v - V0) / L), R = L / g, r = Math.max(0, v - V0 - L); return [R * (1 - C(a)) + r * S(a) + x * C(a), -V0 - R * S(a) - r * C(a) + x * S(a)] }
  const cuiGap = (m, g) => { const U = uonLung(g), y = m.m.y, [X, Y] = U([0, y]), k = f(g * 100); if (m.gapCu !== k) { m.gapCu = k; m.than.setAttribute('d', k ? 'M' + (m.diemGap ??= duoi(m.D)).map((q) => U(q).map(f).join(' ')).join('L') + 'Z' : m.D); m.gMat.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(g * kep((-y - 28) / 48) * DO)}) translate(0 ${-y})`) } return U }
  const DONG = '#a5762f', DONG_DAM = '#7f571f', DONG_SANG = '#cfa04e'
  const luHuong = (ta, k = 1) => {
    const nen = (X, i) => vach(`M${X} -262V${-372 + 6 * i}`, '#b5473a', 8) + cham(X, -374 + 6 * i, 6 + S(ta * 5 + i * 2), '#f08a3c')
    const khoi = [-26, 0, 26].map((X, i) => { let d = ''; const n = 16, y0 = -384 + 6 * i; for (let j = 0; j <= n; j++) { const u = j / n; d += `${j ? 'L' : 'M'}${f(X * (1 + u * 0.8) + (6 + 30 * u) * u * S(u * 7 - ta * 2.1 + i * 1.7))} ${f(y0 - 236 * u)}` } return vach(d, M.trang, 9 - i, `opacity="${f(0.8 * k)}"`) }).join('')
    return khoi + `<ellipse class="dat" cx="0" cy="4" rx="150" ry="15"/>` + hop(-112, -140, -88, 2, 5, '#7c4326') + hop(88, -140, 112, 2, 5, '#7c4326') + hop(-94, -104, 94, -84, 4, '#8f5230') + hop(-136, -164, 136, -134, 10, '#a8673a')
      + nen(-26, 0) + nen(0, 1) + nen(26, 2) + vach('M-44-186L-52-168M44-186L52-168', DONG_DAM, 17) + vach('M-66-236C-96-262-96-284-82-292M66-236C96-262 96-284 82-292', DONG_DAM, 13) + mien(outline([[-78, -266, 0.5], [78, -266, 0.5], [74, -214], [40, -180], [-40, -180], [-74, -214]]), DONG) + hop(-86, -276, 86, -256, 8, DONG_SANG) + vach('M-52-226Q0-208 52-226', DONG_SANG, 7)
  }
  Object.assign(DO_CANH, { cuiGap, luHuong })
  const LAY = [1.15, 3.1, 5.05], GAP = 1.16
  Object.assign(CANH, {
    拜: {
      lon: 5.7, dat: 916, D: 8.8, vai: { muc: { ai: 'muctinh', x: 290 } },
      dien: ['0.2 muc nhin phai', '7.1 muc mat ngu 0.8'],
      gap: (t) => GAP * LAY.reduce((s, a) => s + muot((t - a) / 0.7) * (1 - muot((t - a - 1) / 0.7)), 0),
      sua(the, ta) {
        const p = the.muc, g = (this.g = this.gap(ta)), k = g / GAP, chap = khoang(ta, 0.45, this.D - 0.25, 0.4), U = uonLung(g), len1 = LAY.reduce((s, a) => s + xung(ta, a - 0.4, a + 0.35), 0)
        p.nhinRot = 0; p.q += 0.05 * k - 0.025 * len1; p.rot += 3 * k; giuChan(p); if (k > 0.3) p.mat = 'ngu'; p.gx = tron(p.gx, 0.9, chap); p.gy = 0.15 * k
        // Hai đầu tua chắp vào nhau phía trước ngực, đưa lên trán lấy đà rồi hạ theo lưng.
        const [X, Y] = U([48 + 10 * k, -37 + 9 * k - 7 * len1]); for (const [t, d] of [['T', -2.6], ['P', 2.6]]) p.tay[t] = { ...phaTay(p.tay[t], { c: [X + d * C(g), Y + d * S(g) - (t === 'P' ? 0 : 1)], k: t === 'T' ? 0.5 : 0.7, dai: t === 'T' ? 76 : 40, tr: 1 }, chap), nghi: false }
      },
      dung(x) { const g = el(x.sau, 'g'), m = x.vai.muc.m; return (ta) => { cuiGap(m, this.g); const k = bung(ta, this.D); viet(g, dat(luHuong(ta, kep(k)), 842, 916, 0, 1.04 * k)) } },
    },

    /* ================= 抱: mẹ bế em bé lên, ôm trong lòng, đung đưa cho ngủ ================= */
    抱: {
      lon: 5.5, dat: 936, D: 9.2, NHAC: 1.55, vai: { me: { ai: 'mecam', x: 440, them: ['mieng -55:1.15 0.6 cuoi 5.5 hato 6.35 cuoi 8.6 0'] }, be: { ai: 'embeha', x: 776, lon: 0.95, them: ['mieng -28:1.5 0.5 ha 1.6 cuoito 2.8 cuoi 3.5 hato 4.45 hau 4.7 0'] } }, net: { me: [0, 1, 2, 3, 4], be: [5, 6, 7] },
      dien: ['0.25 me nhin be', '0.3 be nhin me', '1.75 be mat vui 1.1', '3.5 be mat chat 0.95', '4.45 be mat ngu 4.6', '2.6 me mat vui 0.9', '4.5 me mat ngu 0.95', '5.5 me mat chat 0.8', '6.4 me mat ngu 1.8'],
      sua(the, ta, vai) {
        const p = the.me, b = the.be, m = vai.me.m, B = vai.be.m, z = muot((ta - this.NHAC) / 0.75), ve = len(ta, this.D - 0.4, 0.3), ru = khoang(ta, 2.35, this.D - 0.35, 0.6), lac = S((ta - 2.35) * 2.15) * ru
        p.nhinRot *= 0.4; p.rot += 11 * khoang(ta, 0.75, this.NHAC + 0.45, 0.4) - 3 * xung(ta, 1.7, 2.5) + 5.2 * lac; p.dx += 2.2 * lac + 13 * muot((ta - 0.7) / 0.5); p.q += 0.05 * khoang(ta, 1.05, 1.6, 0.2) + 0.016 * Math.cos((ta - 2.35) * 4.3) * ru; p.gx = tron(p.gx, -0.05, z); p.gy = tron(p.gy, 0.95, z); giuChan(p)
        // Bé giơ hai tay đòi bế, được nhấc theo đường vòng rồi nằm nghiêng trong lòng mẹ.
        const doi1 = khoang(ta, 0.25, 1.9, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(phaTay(b.tay[t], { c: [s * 30, -14], k: 0.6, dai: 32 }, z), { c: [s * 42, -72 + 5 * S(ta * 13 + s)], k: 0.8, dai: 52 }, doi1)
        const long = m.raSan(p, [-7, -25]), dat0 = [776, 936 + B.tam * B.s], X = tron(dat0[0], long[0], z), Y = tron(dat0[1], long[1], z) - 120 * S(z * PI), g = -38 * z + (p.rot + p.nhinRot) * z
        b.nhinRot *= 1 - z; b.xoay = g; B.x = X; B.y = Y - B.tam * B.s; b.dat = 1 - kep(z * 4); b.dy -= 7 * Math.abs(S(ta * 9)) * khoang(ta, 0.4, 1.35, 0.2); if (z > 0) { b.gx = 0; b.gy = 0 }
        b.chan = (i, c) => [c[0] * 0.95 + 2 * S(ta * 3 + i) * z * (1 - 0.7 * len(ta, 4.6, 0.5)), c[1] + z]
        this.z = z; this.tay = { P: phaTay(phaTay(p.tay.P, { c: [82, -18], k: 0.9, dai: 78 }, khoang(ta, 0.8, 9, 0.4)), { c: [-2, -3], k: 1.15, dai: 88 }, z), T: phaTay(phaTay(p.tay.T, { c: [50, -12], k: 0.35, dai: 80 }, khoang(ta, 0.95, 9, 0.4)), { c: [-22, -10 + 1.6 * Math.max(0, S(ta * 4.3)) * ru], k: 1.1, dai: 62 }, z) }; if (ta > 0.55 && ta < this.D - 0.02) giauTay(p, 'T', 'P')
        if (ve > 0) { b.hien = 1 }
      },
      dung(x) {
        const g = el(x.truoc, 'g'), z1 = el(x.truoc, 'g'), v = x.vai.me, gs = el(null, 'g'); x.vai.be.m.g.before(gs)
        return (ta, the) => {
          const an = ta > 0.55 && ta < this.D - 0.02; for (const t of ['T', 'P']) anTay(v, t, an); const tp = an ? tayDe(v, the.me, 'P', this.tay.P) : '', truoc = this.z > 0.35; viet(g, truoc ? tp : ''); viet(gs, (truoc ? '' : tp) + (an ? tayDe(v, the.me, 'T', this.tay.T) : ''))
          let s = ''; const k = khoang(ta, 5, this.D - 0.3, 0.4), [X, Y] = x.vai.be.m.raSan(the.be, [0, -92]); if (k > 0) for (let i = 0; i < 2; i++) { const u = (ta * 0.34 + i / 2) % 1; s += `<g opacity="${f(k * kep(u / 0.15) * kep((1 - u) / 0.3) * 100) / 100}">${dat(vach('M-20-22H20L-20 22H20', M.trang, 12), X - 60 - 60 * u + 9 * S(u * 9), Y - 30 - 190 * u, 8 * S(u * 7), 0.6 + 0.7 * u)}</g>` } viet(z1, s)
        }
      },
    },

    /* ================= 贴: dán băng cá nhân lên vết xước, miết cho dính ================= */
    贴: {
      lon: 5.2, dat: 930, D: 9.2, DAN: 2.75, vai: { me: { ai: 'mecam', x: 288, the: { T: 'nghi' }, them: ['mieng -55:1.15 0.6 ngang 2.8 cuoi 4.85 hau 5.75 cuoi 8.6 0'] }, con: { ai: 'emtrai', x: 768, y: 924, lon: 1.04, the: { P: 'ep' }, them: ['mieng -41:0.95 0.4 khoc 2.7 rang 3.3 meo 5.7 cuoi 6.3 cuoito 8.6 0', 'nuocmat 0.5 4.6 giot 13 -50'] } },
      dien: ['0.3 me nhin con', '0.35 con mat buon 2.35', '2.7 con mat chat 0.55', '3.3 con mat buon 1.4', '4.75 con nhin trai', '6 con nhin me', '6.35 con mat vui 1.5', '6.5 me mat vui 1.2'],
      sua(the, ta, vai) {
        const p = the.me, c = the.con, m = vai.me.m, w = kep((ta - 3.2) / 1.35), miet = khoang(ta, 3.15, 4.6, 0.12), D = this.D
        p.nhinRot *= 0.5; const cui1 = khoang(ta, 2, D - 0.5, 0.5), thoi = khoang(ta, 4.8, 5.75, 0.25); p.rot += 7 * cui1 + 6 * thoi; p.dx += 4 * cui1; p.q += 0.03 * cui1 - 0.03 * xung(ta, 4.6, 5); p.gx = tron(p.gx, 0.8, khoang(ta, 0.8, 6, 0.3)); p.gy = tron(p.gy, 0.85, khoang(ta, 0.8, 6, 0.3)); giuChan(p)
        c.nhinRot *= 0.4; c.rot += 5 * khoang(ta, 0.3, 6, 0.4) + 4 * xung(ta, 2.7, 3.2); c.q += 0.05 * khoang(ta, 0.3, 5.8, 0.4) + 0.012 * S(ta * 15) * khoang(ta, 0.4, 2.6, 0.3) - 0.05 * rung(ta, 6.1, 13, 4); if (ta < 5.8 && ta > 0.3) { c.gx = -0.7; c.gy = 0.8 } giuChan(c)
        // Đường đi của miếng băng: bóc ở trước ngực mẹ, đưa vòng xuống chỗ xước.
        this.chanVui = khoang(ta, 6.3, 8.2, 0.3) * S(ta * 9); const v = this.vet(), u = muot((ta - 2.05) / (this.DAN - 2.05)), X = tron(446, v[0], u), Y = tron(742, v[1], u) - 40 * S(u * PI); this.bang = [X, Y, tron(-10, v[2], u)]
        const bam = [v[0] + 52 * S(w * 3 * 2 * PI) * miet, v[1] - 8], roi = len(ta, 4.6, 0.4), ch = (P, o) => ({ c: m.vaoRieng(p, P), k: 0.6, dai: 62, ...o }), a = khoang(ta, 0.6, D, 0.35)
        this.tP = phaTay(phaTay(phaTay(p.tay.P, ch([X + 34, Y + 30]), a), ch(bam), len(ta, this.DAN, 0.2)), { c: [56, -34], k: 0.9, dai: 48 }, roi)
        const boc = muot((ta - 1.15) / 0.55); this.boc = boc; this.tT = phaTay(phaTay(p.tay.T, ch([X - 60 - 50 * boc, Y + 14 - 10 * boc], { k: 0.4, dai: 60 }), a), { c: [-50, -26], k: 1, dai: 46 }, len(ta, 1.95, 0.45)); if (ta > 0.4 && ta < D - 0.02) giauTay(p, 'T', 'P')
      },
      /** Cái chân đau duỗi ra phía mẹ (toạ độ sân), chỗ xước ở giữa. */
      chan() { const l = this.chanVui ?? 0, A = [734, 850], B = [620, 886], C1 = [510, 880], E1 = [446, 786 - 16 * l]; return Array.from({ length: 25 }, (_, i) => { const u = i / 24, v = 1 - u; return [0, 1].map((j) => v * v * v * A[j] + 3 * v * v * u * B[j] + 3 * v * u * u * C1[j] + u * u * u * E1[j]) }) },
      vet() { const P = this.chan(), a = P[11], b = P[14]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 5, Math.atan2(a[1] - b[1], a[0] - b[0]) * DO] },
      dung(x) {
        const g = el(x.truoc, 'g'), v = x.vai.me, DA = '#e9b98c', DA_DAM = '#d79c69'
        const bang = hop(-66, -25, 66, 25, 24, DA, `stroke="${GIAY}" stroke-width="5" paint-order="stroke"`) + hop(-24, -19, 24, 19, 6, '#f8e2c6') + [-50, -38, 38, 50].map((X) => cham(X, -7, 2.8, DA_DAM) + cham(X, 7, 2.8, DA_DAM)).join('')
        return (ta, the) => {
          const D = this.D, h = Math.min(nay((ta - 0.02) / 0.3), muot((D - ta) / 0.25)), an = ta > 0.4 && ta < D - 0.02; for (const t of ['T', 'P']) anTay(v, t, an); if (h <= 0.02) return viet(g, '')
          const P = this.chan().map(([a, b]) => [tron(734, a, kep(h)), tron(850, b, kep(h))]), o = ong(P, (u) => tron(37, 25, u) + 5 * Math.exp(-(((u - 0.95) / 0.12) ** 2))), [X, Y, q] = this.vet()
          let s = `<path d="${ong(P.slice(4), (u) => tron(35, 25, u) + 5 * Math.exp(-(((u - 0.94) / 0.14) ** 2))).d}" fill="none" stroke="${GIAY}" stroke-width="13" stroke-linejoin="round"/>` + mien(o.d, M.muc)
          if (ta < this.DAN + 0.1) s += dat(vach('M-34-13L-14 11M-10-17L10 13M14-14L32 9', M.son, 8) + cham(-2, 20, 4.5, M.son), X, Y, q, 1.3 * bung(ta, D, 0.15) * (1 + 0.08 * S(ta * 8)))
          const [bx, by, bg] = this.bang, hien = Math.min(nay((ta - 0.75) / 0.3), h), dan = ta > this.DAN, ep = 1 - 0.12 * xung(ta, this.DAN, this.DAN + 0.35)
          s += dat(bang, dan ? X : bx, dan ? Y : by, dan ? q : bg, 1.22 * hien * ep)
          // Giấy lót: bóc dần sang trái rồi chao xuống đất.
          const b = this.boc, r = kep((ta - 1.95) / 1.3); if (hien > 0.02 && r < 1) s += `<g opacity="${f(kep((1 - r) / 0.15) * 10) / 10}">${dat(hop(-64, -23, 64, 23, 8, M.trang) + vach('M-40-6H40M-40 8H24', '#d8cfbd', 4), bx * (1 - 0) - (r > 0 ? bx - 446 : 0) - 62 * b - 44 * S(r * 9) * r, (r > 0 ? 742 : by) - 26 * b + 4 + 150 * r * r, -10 - 34 * b + 40 * S(r * 9) * r, hien * (b > 0.02 ? 1 - 0.25 * b : 0.001))}</g>`
          if (an) s += tayDe(v, the.me, 'T', this.tT) + tayDe(v, the.me, 'P', this.tP)
          // Thổi phù một cái cho đỡ đau.
          const th = khoang(ta, 4.95, 5.7, 0.12); if (th > 0) { const [mx, my] = v.m.raSan(the.me, [the.me.gx * 7 + 7, -50]), dx = X - mx, dy = Y - 30 - my; let d = ''; for (let i = 0; i < 5; i++) { const u = (ta * 1.9 + i * 0.37) % 1, k = (i - 2) * 15, a = 0.2 + 0.6 * u, e = Math.min(0.94, a + 0.15 * S(u * PI)); d += `M${f(mx + dx * a - k * a * 0.5)} ${f(my + dy * a + k * a)}L${f(mx + dx * e - k * e * 0.5)} ${f(my + dy * e + k * e)}` } s += vach(d, M.trang, 9 * th) }
          viet(g, s + toe(X, Y, (ta - this.DAN) / 0.35, { n: 8, r: 72, d: 34, w: 9 }))
        }
      },
    },

    /* ================= 裹: quấn chăn từng vòng, chỉ còn hở đôi mắt ================= */
    裹: {
      lon: 6.15, dat: 934, D: 9, T0: 1.05, VONG: 0.92, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -36:1.35 0.4 rang 2.7 0'] } },
      dien: ['5.75 muc mat ngu 1.15', '7 muc nhin trai', '7.4 muc nhin phai', '7.8 muc nhin ta', '7.95 muc mat vui 0.75'],
      /** Vòng thứ mấy, và cuộn chăn đang ở góc nào: 0 bên trái, PI bên phải (đi trước mặt), rồi vòng ra sau lưng. */
      luc(t) { const u = kep((t - this.T0) / this.VONG, 0, 3.52), i = Math.min(3, Math.floor(u)); return { u, i, g: (u - i) * 2 * PI } },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, L = this.luc(ta), ret = 1 - len(ta, 4.5, 0.9), run = S(ta * 46) * ret * kep(ta / 0.3), quan1 = khoang(ta, this.T0 - 0.1, 4.45, 0.2), D = this.D; this.ret = ret * kep(ta / 0.5); this.L = L
        p.dx += 0.75 * run; p.q += 0.045 * ret + 0.05 * rung(ta, 4.4, 13, 4); p.rot += 3.5 * -C(L.g) * quan1; p.nhinRot *= 0.4; if (quan1 > 0) { p.gx = tron(p.gx, -0.8 * C(L.g), quan1); p.gy = tron(p.gy, 0.7 - 0.45 * L.i, quan1 * 0.7) } giuChan(p)
        if (ta < this.T0 && ta > 0.35) p.mat = ta < 0.95 ? 'chat' : p.mat
        const om = kep(ta / 0.4) * (1 - len(ta, this.T0 - 0.35, 0.3)); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 25, -21], k: 1.5, dai: 58 }, om)
        // Cuộn chăn: đi trước mặt thì tay trái chuyền sang tay phải, ra sau lưng thì tay với theo.
        const c = this.cuon(L), sauLung = L.g > PI, co = ta > this.T0 - 0.4 && ta < 4.35; this.tay = null; this.c = c; this.co = co
        if (co) { const t = C(L.g) > 0 ? 'T' : 'P', q = { c: [c[0], c[1]], k: 0.8, dai: 56, tr: 0 }, k = ta < this.T0 ? muot((ta - this.T0 + 0.4) / 0.3) : muot((4.35 - ta) / 0.15); p.tay[t] = { ...phaTay(p.tay[t], q, k), nghi: false }; if (!sauLung) this.tay = [t, p.tay[t]] ; if (L.i >= 1) { const n = t === 'T' ? 'P' : 'T'; p.tay[n] = { c: [phia(n) * 16, -34], k: 0.1, dai: 1, nghi: false } } }
        else if (ta >= 4.35) for (const t of ['T', 'P']) p.tay[t] = { c: [phia(t) * 16, -34], k: 0.1, dai: 1, nghi: false }
      },
      /** Bốn vòng: [mép dưới, mép trên]. Vòng 2 dừng dưới mắt, vòng 3 bắt đầu trên mắt. */
      DAI: [[5, -24], [-15, -43], [-62, -92], [-83, -132]],
      cuon(L) { const [a, b] = this.DAI[L.i], [c, d] = this.DAI[Math.min(3, L.i + 1)], n = muot((L.g - PI) / PI), y = (tron(a, c, n) + tron(b, d, n)) / 2; return [-C(L.g) * (47 - 7 * kep((-y - 40) / 60)), y + 3 * S(L.g), Math.abs(tron(a - b, c - d, n))] },
      dung(x) {
        const g = el(x.truoc, 'g'), gs = el(x.sau, 'g'), tuyet = el(x.sau, 'g'), nh = DO_CANH.nhuom(x, 'muc', '#7fa9cb'), m = x.vai.muc.m, id = maId('ch'), MAU_CH = ['#e6b24a', '#dba33b'], DAM = '#bf8427', KEM = '#fbeecb'
        // Dáng cái kén: ôm quanh thân, phình ở chân, thu tròn trên đầu.
        const KEN = outline([[0, -130], [18, -124], [31, -108], [36, -90], [36, -68], [39, -44], [44, -20], [42, 2, 0.7], [22, 6], [-22, 6], [-42, 2, 0.7], [-44, -20], [-39, -44], [-36, -68], [-36, -90], [-31, -108], [-18, -124]])
        const dai = (i, X) => { // một vòng trước mặt, quấn tới hoành độ X
          const [a, b0] = this.DAI[i], b = i > 2 ? b0 - 22 : b0, n = 14, T = [], R = [], W = 46; for (let j = 0; j <= n; j++) { const q = tron(-W, X, j / n), v = (q / W) ** 2, cong = 4.5 * (1 - v), xeo = -q * 0.05; const o = i === 1 ? -11 * v ** 2 : 0, o2 = i === 2 ? 11 * v ** 2 : 0; T.push([q, b + cong * (i === 1 ? 0.4 : 1) + xeo + o]); R.unshift([q, a + cong * (i === 2 ? 0.2 : 1) + xeo + o2]) }
          const duong = (Q, d) => 'M' + Q.map(([q, y]) => `${f(q)} ${f(y + d)}`).join('L'), k = 'style="stroke-linecap:butt"'
          return mien(duong([...T, ...R], 0) + 'Z', MAU_CH[i % 2]) + vach(duong(T, 6), KEM, 3, k) + vach(duong(R, 0), DAM, 1.6, k)
        }
        return (ta, the, { hien }) => {
          const p = the.muc, L = this.L, ret = this.ret, D = this.D, tan = len(ta, D - 0.45, 0.35), T = `matrix(${m.maTran({ ...p, q: p.q - S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7) }).map((v) => v.toFixed(3)).join(' ')})`; nh(0.85 * ret)
          let s = ''; for (let i = 0; i < 4; i++) { const k = L.i > i ? 47 : L.i < i || L.u <= 0 ? -99 : L.g >= PI ? 47 : -47 * C(L.g); if (k > -46) s += dai(i, k) }
          const [cx, cy, cao] = this.c, day = tron(9, 4.5, L.u / 3.52), hinhCuon = `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(3 - 6 * C(L.g))}) scale(${f(muot((ta - this.T0 + 0.45) / 0.3) * 100) / 100})">${hop(-day, -cao / 2 - 1, day, cao / 2 + 1, Math.min(day, 5), '#f0c46a', `stroke="${GIAY}" stroke-width="2.4" paint-order="stroke"`)}${vach(`M${f(-day)} ${f(-cao / 2 + 6)}H${f(day)}`, KEM, 3)}${vach(`M0 ${f(-cao / 2 + 9)}V${f(cao / 2 - 3)}`, DAM, 1.6)}</g>`, truoc = L.g <= PI
          const mauTay = `color-mix(in srgb, #7fa9cb ${Math.round(85 * ret)}%, #1d1a16)`
          const vaiTren = this.tay && L.i >= 2, tay = this.co && this.tay ? tayDe(x.vai.muc, { ...p }, this.tay[0], this.tay[1], { mau: mauTay }) : ''
          // Chót tua quặp lên mặt cuộn chăn cho thấy đang nắm.
          const quap = this.co && truoc && this.tay ? `<g transform="${T}">${vach(`M${f(cx + (this.tay[0] === 'T' ? -1 : 1) * (day + 1))} ${f(cy + 1)}Q${f(cx)} ${f(cy - 5)} ${f(cx - (this.tay[0] === 'T' ? -1 : 1) * day * 0.5)} ${f(cy + 2)}`, mauTay, 5.4)}</g>` : ''
          const ken = s && `<g transform="${T}"><clipPath id="${id}"><path d="${KEN}"/></clipPath><g clip-path="url(#${id})" ${tan > 0 ? `transform="translate(0 6) scale(1 ${f((1 - tan) * 1000) / 1000}) translate(0 -6)"` : ''}>${s}</g></g>`, cu = this.co ? `<g transform="${T}">${hinhCuon}</g>` : ''
          viet(gs, this.co && !truoc ? cu : ''); viet(g, (vaiTren ? tay : '') + ken + (truoc ? (vaiTren ? '' : tay) + cu + quap : ''))
          let t = ''; const k = kep(hien) * (1 - 0.0 * ret); if (k > 0.02) for (let i = 0; i < 14; i++) { const u = (ta / (3.6 + (i % 4) * 0.5) + i * 0.381) % 1, X = 60 + ((i * 0.618) % 1) * 904 + 26 * S(u * 9 + i); t += cham(f(X), f(-20 + 960 * u), f((6 + (i % 3) * 3) * kep((1 - u) / 0.1)), M.trang, `opacity="${f(k * 10) / 10}"`) } viet(tuyet, t)
        }
      },
    },
  })
}
