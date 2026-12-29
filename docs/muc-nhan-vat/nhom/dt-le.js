/* ĐỘNG TỪ · Lễ phép, sợi dây: 请 邀 迎 敬 握 拜 抱 贴 裹 断 连 结 振 震 闭   (giao-viec-11.md, V24)
   Đã vẽ: 握 拜 抱 贴 裹 (khối này); 断 连 结 振 震 闭 请 邀 迎 敬 (khối mẻ 1 ở dưới).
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

  /** Như muctinh, mắt to hơn nữa (裹: chỉ còn hở đôi mắt). */
  NHAN_VAT.muctinh24 = { ten: 'Mực mắt rất to', cao: 0.9, than: { w: 1, h: 1, seed: 7 }, mat: { y: -52, x: 13, to: 1.9 }, mon: () => [] }
  /** Chăn quấn em bé (toạ độ riêng của bé): duoi 0…1 lớp dưới dâng từ chân lên, tren 0…1 mũ chăn trùm từ đỉnh đầu xuống, chừa khuôn mặt. */
  const chan24 = () => (duoi, tren) => {
    const VANG = '#f9e8a8', DAM = '#f2d886', VIEN = '#d3ad52', g = (s, y, k) => (k < 0.02 ? '' : `<g transform="translate(0 ${y}) scale(1 ${f(k * 100) / 100}) translate(0 ${-y})">${s}</g>`), net = `stroke="${GIAY}" stroke-width="6" stroke-linejoin="round" paint-order="stroke"`
    const mu = `<path fill-rule="evenodd" fill="${VANG}" d="M-43-12C-48-50-38-87 0-99C38-87 48-50 43-12Q20-6 0-9Q-20-6-43-12ZM-28-37C-28-52-15-61 0-61S28-52 28-37S15-14 0-14S-28-22-28-37Z" ${net}/>` + vach('M-29-37C-29-53-15-62 0-62S29-53 29-37S15-13 0-13S-29-21-29-37Z', VIEN, 4) + vach('M-28-81Q0-70 28-81', VIEN, 2.6)
    const boc = mien('M-43-16Q0-8 43-16C44 2 31 13 0 15C-31 13-44 2-43-16Z', VANG, net) + mien('M43-16C26-7 4 4-31 7C-20 13-10 15 0 15C31 13 44 2 43-16Z', DAM) + vach('M43-16C26-7 4 4-31 7', VIEN, 3.4) + vach('M-43-16Q-22-7-8-8', VIEN, 3)
    return g(boc, 15, duoi) + g(mu, -99, tren)
  }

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
      lon: 5.5, dat: 936, D: 9.2, NHAC: 1.55, vai: { me: { ai: 'mecam', x: 440, them: ['mieng -55:1.15 0.6 cuoi 8.6 0'] }, be: { ai: 'embeha', x: 776, lon: 0.86, them: ['mieng -28:1.5 0.5 ha 1.6 cuoito 2.8 cuoi 3.5 hato 4.45 hau 4.7 0'] } }, net: { me: [0, 1, 2, 3, 4], be: [5, 6, 7] },
      dien: ['0.25 me nhin be', '0.3 be nhin me', '1.75 be mat vui 1.1', '3.5 be mat chat 0.95', '4.45 be mat ngu 4.6', '2.6 me mat vui 0.9', '4.5 me mat ngu 1.2', '5.75 me mat vui 2.4'],
      sua(the, ta, vai) {
        const p = the.me, b = the.be, m = vai.me.m, B = vai.be.m, z = muot((ta - this.NHAC) / 0.75), ve = len(ta, this.D - 0.4, 0.3), ru = khoang(ta, 2.35, this.D - 0.35, 0.6), lac = S((ta - 2.35) * 2.15) * ru
        p.nhinRot *= 0.4; p.rot += 11 * khoang(ta, 0.75, this.NHAC + 0.45, 0.4) - 3 * xung(ta, 1.7, 2.5) + 5.2 * lac; p.dx += 2.2 * lac + 13 * muot((ta - 0.7) / 0.5); p.q += 0.05 * khoang(ta, 1.05, 1.6, 0.2) + 0.016 * Math.cos((ta - 2.35) * 4.3) * ru; p.gx = tron(p.gx, -0.05, z); p.gy = tron(p.gy, 0.95, z); giuChan(p)
        // Bé giơ hai tay đòi bế, được nhấc theo đường vòng rồi nằm nghiêng trong lòng mẹ.
        const doi1 = khoang(ta, 0.25, 1.9, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(phaTay(b.tay[t], { c: [s * 30, -14], k: 0.6, dai: 32 }, z), { c: [s * 42, -72 + 5 * S(ta * 13 + s)], k: 0.8, dai: 52 }, doi1)
        const long = m.raSan(p, [-5, -21]), dat0 = [776, 936 + B.tam * B.s], X = tron(dat0[0], long[0], z), Y = tron(dat0[1], long[1], z) - 120 * S(z * PI), g = -38 * z + (p.rot + p.nhinRot) * z
        b.nhinRot *= 1 - z; b.xoay = g; B.x = X; B.y = Y - B.tam * B.s; b.dat = 1 - kep(z * 4); b.dy -= 7 * Math.abs(S(ta * 9)) * khoang(ta, 0.4, 1.35, 0.2); if (z > 0) { b.gx = 0; b.gy = 0 }
        b.chan = (i, c) => [c[0] * 0.95 + 2 * S(ta * 3 + i) * z * (1 - 0.7 * len(ta, 4.6, 0.5)), c[1] + z]
        this.z = z; this.tay = { P: phaTay(phaTay(p.tay.P, { c: [82, -18], k: 0.9, dai: 78 }, khoang(ta, 0.8, 9, 0.4)), { c: [-4, 10], k: 1.15, dai: 92 }, z), T: phaTay(phaTay(p.tay.T, { c: [50, -12], k: 0.35, dai: 80 }, khoang(ta, 0.95, 9, 0.4)), { c: [-28, 3 + 1.6 * Math.max(0, S(ta * 4.3)) * ru], k: 1.1, dai: 66 }, z) }; if (ta > 0.55 && ta < this.D - 0.02) giauTay(p, 'T', 'P'); if (ta > 2.05 && ta < this.D - 0.45) giauTay(b, 'T', 'P')
        if (ve > 0) { b.hien = 1 }
      },
      dung(x) {
        const g = el(x.truoc, 'g'), z1 = el(x.truoc, 'g'), v = x.vai.me, gs = el(null, 'g'), bl = el(null, 'g'); x.vai.be.m.g.before(gs); x.vai.be.m.g.after(bl); const chan = chan24()
        return (ta, the) => {
          const an = ta > 0.55 && ta < this.D - 0.02; for (const t of ['T', 'P']) anTay(v, t, an); const tp = an ? tayDe(v, the.me, 'P', this.tay.P) : '', truoc = this.z > 0.35; viet(g, truoc ? tp : ''); viet(gs, (truoc ? '' : tp) + (an ? tayDe(v, the.me, 'T', this.tay.T) : ''))
          // Chăn quấn lên từ chân, mũ chăn trùm xuống từ đỉnh đầu, chỉ chừa khuôn mặt.
          const het = 1 - len(ta, this.D - 0.62, 0.3), duoi = muot((ta - 1.75) / 0.55) * het, tren = muot((ta - 2.05) / 0.55) * het; bl.setAttribute('transform', `matrix(${x.vai.be.m.maTran(the.be).map((n) => n.toFixed(3)).join(' ')})`); viet(bl, chan(duoi, tren))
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
      lon: 6.15, dat: 934, D: 9, T0: 1.05, VONG: 0.92, vai: { muc: { ai: 'muctinh24', x: 512, them: ['mieng -36:1.35 0.4 rang 2.7 0'] } },
      dien: ['5.35 muc mat vui 1.6', '7 muc nhin trai', '7.4 muc nhin phai', '7.8 muc nhin ta', '7.95 muc mat vui 0.75'],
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
      DAI: [[5, -24], [-15, -40], [-66, -92], [-83, -132]],
      cuon(L) { const [a, b] = this.DAI[L.i], [c, d] = this.DAI[Math.min(3, L.i + 1)], n = muot((L.g - PI) / PI), y = (tron(a, c, n) + tron(b, d, n)) / 2; return [-C(L.g) * (47 - 7 * kep((-y - 40) / 60)), y + 3 * S(L.g), Math.abs(tron(a - b, c - d, n))] },
      dung(x) {
        const g = el(x.truoc, 'g'), gs = el(x.sau, 'g'), tuyet = el(x.sau, 'g'), m = x.vai.muc.m, mauGoc = m.g.style.getPropertyValue('--muc'),
          // Người tái xanh vì lạnh: đổi thẳng màu mực của cả người, không phủ lớp mờ nào.
          nh = (d) => { if (d > 0.01) m.g.style.setProperty('--muc', `color-mix(in srgb, #7fa9cb ${Math.round(100 * d)}%, #1d1a16)`); else if (mauGoc) m.g.style.setProperty('--muc', mauGoc); else m.g.style.removeProperty('--muc') }, id = maId('ch'), MAU_CH = ['#e6b24a', '#dba33b'], DAM = '#bf8427', KEM = '#fbeecb'
        // Dáng cái kén: đầu chăn đi theo viền đầu mực (có hai vây), dưới phình ôm lấy chân.
        const KEN = `<path d="${m.D}" transform="translate(0 -60) scale(1.16 1.085) translate(0 60)"/><path d="${outline([[0, -62], [30, -58], [39, -44], [44, -20], [42, 2, 0.7], [22, 6], [-22, 6], [-42, 2, 0.7], [-44, -20], [-39, -44], [-30, -58]])}"/>`
        const dai = (i, X) => { // một vòng trước mặt, quấn tới hoành độ X
          const [a, b0] = this.DAI[i], b = i > 2 ? b0 - 22 : b0, n = 14, T = [], R = [], W = 46; for (let j = 0; j <= n; j++) { const q = tron(-W, X, j / n), v = (q / W) ** 2, cong = 4.5 * (1 - v), xeo = -q * 0.05; const o = i === 1 ? -22 * v ** 2 : 0, o2 = i === 2 ? 22 * v ** 2 : 0; T.push([q, b + cong * (i === 1 ? 0.4 : 1) + xeo + o]); R.unshift([q, a + cong * (i === 2 ? 0.2 : 1) + xeo + o2]) }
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
          const ken = s && `<g transform="${T}"><clipPath id="${id}">${KEN}</clipPath><g clip-path="url(#${id})" ${tan > 0 ? `transform="translate(0 6) scale(1 ${f((1 - tan) * 1000) / 1000}) translate(0 -6)"` : ''}>${s}</g></g>`, cu = this.co ? `<g transform="${T}">${hinhCuon}</g>` : ''
          viet(gs, this.co && !truoc ? cu : ''); viet(g, (vaiTren ? tay : '') + ken + (truoc ? (vaiTren ? '' : tay) + cu + quap : ''))
          let t = ''; const k = kep(hien) * (1 - 0.0 * ret); if (k > 0.02) for (let i = 0; i < 14; i++) { const u = (ta / (3.6 + (i % 4) * 0.5) + i * 0.381) % 1, X = 60 + ((i * 0.618) % 1) * 904 + 26 * S(u * 9 + i); t += cham(f(X), f(-20 + 960 * u), f((6 + (i % 3) * 3) * kep((1 - u) / 0.1)), M.trang, `opacity="${f(k * 10) / 10}"`) } viet(tuyet, t)
        }
      },
    },
  })
}

/* ĐỘNG TỪ · Lễ phép, sợi dây, mẻ 1 (giao-viec-17.md): 断 连 结 振 震 闭 请 邀 迎 敬
   断 连 dùng chung một sợi dây thừng có mắt, cùng chỗ, cùng cỡ: khung hình cuối của 断 là khung hình đầu của 连.
   Dùng chung được: NHAN_VAT.nuaday (nửa sợi dây, toạ độ sân; thân đổi dáng bằng m.D trong sua và doiThan trong dung). */
{
  const { E, hop, len, khoang, xung, rung, nin, datChan } = DO_CANH.tien, { goc } = DO_CANH, { toe, buoc, vetGio, bongThoai } = DO_CANH.dt, RAD = PI / 180
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const diem = (q) => `${f(q[0])} ${f(q[1])}`, noi = (P) => 'M' + P.map(diem).join('L')
  const giuChan = (p) => { const g = (p.rot + p.nhinRot) * RAD, c = C(g), s = S(g); p.chan = (i, [x, y]) => [x * c + y * s, y * c - x * s] }
  const giauTay = (p) => { for (const t of ['T', 'P']) p.tay[t] = { c: [phia(t) * 14, -38], k: 0.1, dai: 1, nghi: false } }

  const khoa = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return tron(K[i - 1][1], K[i][1], muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K.at(-1)[1] }

  /* ---------------- tua: ống trơn to dần về vai, chót tròn (cách vẽ của dt-nang.js) ---------------- */
  const qua = (Q, n = 9) => { const P = [Q[0]]; for (let i = 0; i < Q.length - 1; i++) { const a = Q[i - 1] ?? Q[i], b = Q[i], c = Q[i + 1], d = Q[i + 2] ?? c; for (let j = 1; j <= n; j++) { const u = j / n; P.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u))) } } return P }
  const ong = (P, { w = [26, 13], k = 1 } = {}) => {
    if (k < 0.02) return null
    const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    const het = L.at(-1) * Math.min(1, k); let n = P.length - 1; while (n > 1 && L[n - 1] >= het) n--
    const Q = P.slice(0, n), u = kep((het - L[n - 1]) / (L[n] - L[n - 1] || 1)); Q.push([tron(P[n - 1][0], P[n][0], u), tron(P[n - 1][1], P[n][1], u)])
    const T = [], R = []; let d = 0
    Q.forEach((q, i) => { if (i) d += Math.hypot(q[0] - Q[i - 1][0], q[1] - Q[i - 1][1]); const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / h, ty = (b[1] - a[1]) / h, W = tron(w[0], w[1], d / (het || 1)); T.push([q[0] - ty * W, q[1] + tx * W, tx, ty, W]); R.push([q[0] + ty * W, q[1] - tx * W]) })
    return { Q, T, R }
  }
  const vienOng = ({ Q, T, R }, i0 = 0) => { const mu = (i, s) => { const [, , tx, ty, W] = T[i], e = Q[i]; return Array.from({ length: 7 }, (_, j) => { const a = PI / 2 - ((j + 1) / 8) * PI; return [e[0] + s * (tx * C(a) - ty * S(a)) * W, e[1] + s * (ty * C(a) + tx * S(a)) * W] }) }; return noi([...T.slice(i0), ...mu(Q.length - 1, 1), ...R.slice(i0).reverse(), ...mu(i0, -1)]) + 'Z' }
  const VIEN = `stroke="${GIAY}" stroke-width="13" stroke-linejoin="round"`
  const toOng = (o, mau = 'var(--muc)') => (o ? mien(vienOng(o), GIAY, VIEN) + mien(vienOng(o), mau) : '')
  /** Vẽ lại khúc tua từ phần tu tới chót ở lớp trên, để khúc ấy đè lên đồ. */
  const deLen = (o, tu, mau = 'var(--muc)') => { if (!o) return ''; const i = Math.min(o.Q.length - 2, Math.floor(o.Q.length * tu)); return mien(vienOng(o, i), GIAY, VIEN) + mien(vienOng(o, Math.max(0, i - 6)), mau) }
  /** Tua liền khối với thân vai ten (dưới lớp thân). Trả về (p, đường tim toạ độ sân, {w, k}) => ống. */
  const tuaVai = (x, ten) => {
    const m = x.vai[ten].m, g = x.el(null, 'g'); m.ink.before(g)
    return (p, P, o) => { const u = P && ong(P, o); if (u) { const [a, b, c, q, X, Y] = m.maTran(p), z = a * q - b * c; g.setAttribute('transform', `matrix(${[q / z, -b / z, -c / z, a / z, (c * Y - q * X) / z, (b * X - a * Y) / z].map((v) => v.toFixed(5)).join(' ')})`) } viet(g, toOng(u)); return u }
  }
  /** Mắt của đồ vật: tâm (X, Y), bán kính r, kiểu mo buon chat nham vui tron; s: bên trái (-1) hay phải (1). */
  const mk = (X, Y, r, kieu, s, gx = 0, gy = 0) => {
    const net = (d) => vach(d, M.muc, r * 0.95) + vach(d, M.trang, r * 0.42)
    if (kieu === 'vui') return net(`M${f(X - r)} ${f(Y + r * 0.45)}Q${f(X)} ${f(Y - r * 1.25)} ${f(X + r)} ${f(Y + r * 0.45)}`)
    if (kieu === 'nham') return net(`M${f(X - r)} ${f(Y - r * 0.1)}Q${f(X)} ${f(Y + r * 0.85)} ${f(X + r)} ${f(Y - r * 0.1)}`)
    if (kieu === 'chat') return net(`M${f(X + s * r * 0.8)} ${f(Y - r * 0.8)}L${f(X - s * r * 0.6)} ${f(Y)}L${f(X + s * r * 0.8)} ${f(Y + r * 0.8)}`)
    if (kieu === 'xx') return cham(f(X), f(Y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.24)}"`) + vach(`M${f(X - r * 0.45)} ${f(Y - r * 0.45)}L${f(X + r * 0.45)} ${f(Y + r * 0.45)}M${f(X + r * 0.45)} ${f(Y - r * 0.45)}L${f(X - r * 0.45)} ${f(Y + r * 0.45)}`, M.muc, r * 0.32)
    const R = kieu === 'tron' ? r * 1.18 : r
    return cham(f(X), f(Y), f(R), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.24)}"`) + cham(f(X + gx * R * 0.4), f(Y + gy * R * 0.4), f(R * (kieu === 'tron' ? 0.4 : 0.54)), M.muc) + cham(f(X + gx * R * 0.4 - R * 0.18), f(Y + gy * R * 0.4 - R * 0.2), f(R * 0.16), M.trang)
      + (kieu === 'buon' ? vach(`M${f(X - s * R * 0.9)} ${f(Y - R * 1.75)}L${f(X + s * R * 0.9)} ${f(Y - R * 1.25)}`, M.muc, r * 0.38) : '')
  }

  /* ================= 断 连: sợi dây thừng có mắt ================= */
  const THUNG = '#c79a5b', THUNG_DAM = '#8f6430'
  const DAY = { Y: 736, R: 36, NEN: 828, NAM: 794, X0: 316, CAM: 348 } // độ cao khi căng, nửa bề dày, mặt đất, tâm dây khi nằm đất
  NHAN_VAT.nuaday = vat('Nửa sợi dây có mắt', 1, 124, 'M0 0Z', { x: 0, y: 0, to: 0.001 }, () => [], { mau: { mau: THUNG }, mauMat: M.muc })
  /** Đường tim một nửa dây (s = -1 nửa trái), u = 0 là đuôi ngoài, u = 1 là đầu đứt; q: { nga: 0 căng … 1 nằm đất, ngang: đầu trong tới đâu, len: đầu trong nhấc cao, lech: đầu trong lệch lên xuống, vong: đang văng, vong lên, vong: chùng, co: nhỏ lại ở khúc giữa, run }. */
  const tim = (s, u, q) => {
    const X = tron(DAY.X0, 513, u), v = (X - DAY.X0) / (2 * (513 - DAY.X0)), g = Math.exp(-(((X - 512) / 110) ** 2))
    const A = [X, DAY.Y + (q.vong ?? 0) * 4 * v * (1 - v) + (q.run ?? 0) * g]
    const dau = muot((u - 0.3) / 0.7), B = [tron(64, q.ngang ?? 340, u), DAY.NAM - 15 * S(u * PI * 2) * (1 - (q.len ?? 0) / 230) * (1 - dau * 0.3) - (q.len ?? 0) * dau + (q.lech ?? 0) * muot((u - 0.55) / 0.45)]
    const k = q.nga ?? 0, k1 = muot(k * 1.3 - (1 - u) * 0.3), P = [tron(A[0], B[0], k1), tron(A[1], B[1], k1) - (q.bat ?? 0) * u]
    return s < 0 ? P : [1024 - P[0], P[1]]
  }
  /** Nửa bề dày tại u. */
  const day = (u, q) => { const X = tron(DAY.X0, 513, u), k = q.nga ?? 0, co = DAY.R - (DAY.R - (q.co ?? DAY.R)) * Math.exp(-((Math.abs(X - 512) / 62) ** 4)); return tron(co, DAY.R - 9 * muot((u - 0.78) / 0.22) * (1 - (q.lien ?? 0)), k) }
  const doc = (s, q, n = 32) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [...tim(s, u, q), day(u, q), u] })
  const huongTai = (P, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / h, (b[1] - a[1]) / h] }
  /** Viền kín một nửa dây, đuôi ngoài tròn; đầu trong phẳng khi còn liền, tròn khi đã đứt. */
  const vienDay = (s, q) => {
    const P = doc(s, q), T = [], R = []
    P.forEach(([x, y, r], i) => { const [tx, ty] = huongTai(P, i); T.push([x - ty * r, y + tx * r]); R.push([x + ty * r, y - tx * r]) })
    const mu = (i, d) => { const [x, y, r] = P[i], [tx, ty] = huongTai(P, i); return Array.from({ length: 7 }, (_, j) => { const a = PI / 2 - ((j + 1) / 8) * PI; return [x + d * (tx * C(a) - ty * S(a)) * r, y + d * (ty * C(a) + tx * S(a)) * r] }) }
    return noi([...T, ...((q.nga ?? 0) > 0.02 && (q.lien ?? 0) < 0.5 ? mu(P.length - 1, 1) : []), ...R.reverse(), ...mu(0, -1)]) + 'Z'
  }
  /** Vân xoắn chạy chéo suốt sợi dây, chừa chỗ con mắt. */
  const van = (s, q, mat = 0.69) => {
    const P = doc(s, q, 44), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    let d = ''; const het = L.at(-1), mi = Math.round(mat * 44)
    for (let l = 14; l < het - 12; l += 32) {
      let i = 1; while (L[i] < l) i++; const u = (l - L[i - 1]) / (L[i] - L[i - 1] || 1), x = tron(P[i - 1][0], P[i][0], u), y = tron(P[i - 1][1], P[i][1], u), r = tron(P[i - 1][2], P[i][2], u), [tx, ty] = huongTai(P, i)
      if (r < 15 || Math.abs(l - L[mi]) < 33) continue
      const nx = -ty, ny = tx, k = s < 0 ? 1 : -1, a = r * 0.82
      d += `M${f(x + nx * a - k * tx * 13)} ${f(y + ny * a - k * ty * 13)}Q${f(x + k * tx * 7)} ${f(y + k * ty * 7)} ${f(x - nx * a + k * tx * 13)} ${f(y - ny * a + k * ty * 13)}`
    }
    return vach(d, THUNG_DAM, 9)
  }
  /** Một tao xoăn: từ (x, y) đi theo hướng a0 độ, dài l, cuộn thêm x độ về chót. */
  const tao = (x, y, a0, l, xoan, k = 1) => { if (k <= 0.02) return ''; const P = [[x, y]]; let a = a0; for (let i = 1; i <= 14; i++) { a = a0 + xoan * (i / 14) ** 1.7; x += C(a * RAD) * (l * k / 14); y += S(a * RAD) * (l * k / 14); P.push([x, y]) } return vach(noi(P), GIAY, 22) + vach(noi(P), THUNG_DAM, 15) + vach(noi(P), THUNG, 8) }
  /** Đầu dây tua ra bốn tao. */
  const tuaDau = (s, q, t, k) => { if (k <= 0.02) return ''; const P = doc(s, q), n = P.length - 1, [x, y] = P[n], [tx, ty] = huongTai(P, n), a = Math.atan2(ty, tx) / RAD
    return [[-52, 62, -90, -17], [-16, 72, 60, -6], [18, 66, -70, 7], [54, 54, 100, 18]].map(([g, l, xo, l0], i) => tao(x - tx * 8 - ty * l0, y - ty * 8 + tx * l0, a + g * (s < 0 ? 1 : -1) * (s < 0 ? 1 : -1) + 6 * S(t * 9 + i) * (t < 6 ? 1 : 0), l, xo, k)).join('') }
  /** Dựng hai nửa dây: thân là hai vai nuaday, trang trí (viền giấy, vân, mắt) vẽ vào trong vai. */
  const dungDay = (x) => {
    const T = x.vai.dayT.m, P = x.vai.dayP.m, vien = x.el(null, 'g'), tren = x.el(null, 'g'); T.g.prepend(vien); P.g.append(tren); for (const m of [T, P]) m.gVien.style.display = m.matG.style.display = 'none'
    return (ta, qT, qP, them = '') => {
      const d = [vienDay(-1, qT), vienDay(1, qP)]; [T, P].forEach((m, i) => { if (m.dD !== d[i]) m.than.setAttribute('d', (m.dD = d[i])) })
      vien.style.opacity = tren.style.opacity = kep(ta / 0.18); viet(vien, d.map((q) => mien(q, GIAY, VIEN)).join('')); viet(tren, them)
    }
  }
  const vaiDay = (lon) => ({ dayT: { ai: 'nuaday', x: 0, y: 0, lon: 1 / lon }, dayP: { ai: 'nuaday', x: 0, y: 0, lon: 1 / lon } })
  const suaDay = (the, ta, D, vai, qT, qP) => { for (const [k, s, q] of [['dayT', -1, qT], ['dayP', 1, qP]]) { const m = vai[k].m, p = the[k]; m.D = vienDay(s, q); p.q = 0; p.rot = 0; p.nhinRot = 0; p.dat = 0; nin(m, p, ta, D, 0) } }
  const nenDay = (x) => { const g = x.el(x.sau, 'g'); g.innerHTML = hop(-20, DAY.NEN - 4, 1044, 1060, 0, '#cdb98f') + vach(`M-20 ${DAY.NEN - 3}H1044`, '#a99466', 9) + [[90, 900], [268, 968], [600, 936], [872, 974], [960, 880]].map(([a, b]) => vach(`M${a - 30} ${b}h60`, '#a99466', 8)).join(''); return (hien) => g.setAttribute('opacity', f(kep(hien) * 100) / 100) }

  /* ---- 断: hai con kéo, dây sờn từng tao, nín, phựt ---- */
  const SON = [1.6, 2.4, 3.2], PHUT = 4.3
  const qDut = (ta) => {
    const cang = muot((ta - 0.5) / 0.55), co = DAY.R - 9 * len(ta, 1.6, 0.12) - 10 * len(ta, 2.4, 0.12) - 11.5 * len(ta, 3.2, 0.14), sau = ta - 4.93
    const run = khoang(ta, 3.3, PHUT, 0.15) * S(ta * 58) * 8 + SON.reduce((a, t) => a + 9 * rung(ta, t, 40, 9), 0)
    return { nga: kep((ta - PHUT) / 0.62), vong: 34 * (1 - cang), co, run, bat: 150 * xung(ta, PHUT, 4.98) + (sau > 0 ? 26 * Math.abs(S(sau * 13)) * Math.exp(-sau * 5) : 0) }
  }
  Object.assign(CANH, {
    断: {
      lon: 3.7, dat: DAY.NEN, D: 8.2,
      vai: { a: { ai: 'muctinh', x: 210, them: ['aomau lam', 'mieng -43:1.2 0.6 rang 3.25 ha 4.35 hau 5.7 meo 7.9 0', 'mohoi 1.7 4.3'] }, b: { ai: 'muctinh', x: 814, them: ['aomau luc', 'mieng -43:1.2 0.65 rang 3.3 ha 4.35 hau 5.75 meo 7.9 0', 'mohoi 2 4.3'] }, ...vaiDay(3.7) },
      dien: ['0.3 a nhin b', '0.3 b nhin a', '0.95 a mat chat 2.3', '1 b mat chat 2.25', '3.28 a mat tron 1.05', '3.3 b mat tron 1.05', '4.35 a mat xoay 1.35', '4.35 b mat xoay 1.35', '5.75 a mat tron 0.7', '5.8 b mat tron 0.7', '6.5 a mat buon 2', '6.55 b mat buon 2'],
      sua(the, ta, vai) {
        const q = qDut(ta); suaDay(the, ta, this.D, vai, q, q)
        const nga = muot((ta - PHUT) / 0.45), keo = muot((ta - 0.5) / 0.6), them = SON.reduce((a, t) => a + len(ta, t, 0.12), 0), giat = SON.reduce((a, t) => a + rung(ta, t, 22, 6), 0)
        for (const [k, s] of [['a', -1], ['b', 1]]) {
          const p = the[k], m = vai[k].m
          p.nhinRot *= 0.3 * (1 - nga); p.rot += s * ((6.5 * keo + 0.6 * them + 2 * giat) * (1 - nga) + 27 * nga + 4 * rung(ta, PHUT + 0.45, 17, 4))
          p.dx += (s * 0.6 * them + 0.7 * S(ta * 41 + s) * khoang(ta, 0.9, PHUT, 0.3)) * (1 - nga) - s * (124 / m.s) * nga; p.dy -= (84 * S(kep((ta - PHUT) / 0.5) * PI) + 30 * nga) / m.s; p.q += 0.035 * keo * (1 - nga) + 0.11 * rung(ta, PHUT + 0.5, 17, 6)
          p.gy = tron(p.gy, ta < PHUT ? 0.35 : 0.8, 0.8); if (ta > 3.3) p.gx = -s * 0.85
          if (ta < PHUT) {
            giuChan(p)
            // Một tua nắm đầu dây, tua kia vung ra sau lấy sức.
            if (ta > 0.22) { giauTay(p); const n = s < 0 ? 'T' : 'P'; p.tay[n] = { c: [s * (33 + 3 * S(ta * 21) * khoang(ta, 0.9, PHUT, 0.3)), tron(-22, -54, keo)], k: 0.9, dai: 50, nghi: false } }
          } else {
            const vung = 1 - len(ta, 5.2, 0.6), nghi = len(ta, 5.2, 0.6)
            // Tua phía trong hất lên, tua phía ngoài chống xuống đất phía sau.
            for (const [t, d] of [['T', -1], ['P', 1]]) { const trong = d !== s; p.tay[t] = { c: [tron(d * (trong ? 58 : 37), d * 43, nghi) + (trong ? 5 * S(ta * 19) * vung : 0), tron(trong ? -82 + 12 * S(ta * 17) * vung : -18, -16, nghi)], k: tron(trong ? 0.5 : 0.8, 0.8, nghi), dai: tron(trong ? 56 : 40, 46, nghi), nghi: false } }
            p.chan = (i, [x, y]) => [x * 1.12, y - 9 * vung - 6 * vung * S(ta * 18 + i * 2.1)]
          }
        }
      },
      dung(x) {
        const nen = nenDay(x), ve = dungDay(x), tr = x.el(x.truoc, 'g'), tua = { a: tuaVai(x, 'a'), b: tuaVai(x, 'b') }
        return (ta, the, { hien }) => {
          nen(hien)
          const q = qDut(ta), dut = ta >= PHUT, nga = muot((ta - PHUT) / 0.45); let them = ''
          for (const s of [-1, 1]) {
            them += van(s, q) + (dut ? tuaDau(s, q, ta, nay((ta - PHUT) / 0.25)) : '')
            const P = doc(s, q), i = Math.round(0.69 * 32), [X, Y] = P[i]
            const kieu = ta < 1.6 ? 'mo' : ta < 3.2 ? 'buon' : ta < PHUT ? 'chat' : ta < 5 ? 'tron' : 'xx'
            them += mk(X, Y - 8, 23, kieu, s, ta < 0.7 ? 0 : -s * 0.95, ta < 0.7 ? 0 : 0.1)
            if (ta > 2.4 && ta < PHUT) them += vach(`M${f(X - s * 34)} ${f(Y - 20)}q${f(-s * 8)} 8 0 16M${f(X - s * 45)} ${f(Y - 14)}q${f(-s * 6)} 6 0 11`, THUNG_DAM, 6)
          }
          // Từng tao sờn "tách", xoăn ra khỏi chỗ giữa.
          if (!dut) {
            them += tao(466, DAY.Y - 26 + q.run * 0.5, -12, 118, -215, nay((ta - 1.6) / 0.22)) + tao(560, DAY.Y + 26 + q.run * 0.5, 168, 112, -215, nay((ta - 2.4) / 0.22))
              + tao(562, DAY.Y - 14 + q.run * 0.7, 192, 100, 225, nay((ta - 3.2) / 0.22)) + tao(462, DAY.Y + 14 + q.run * 0.7, 12, 92, 220, nay((ta - 3.24) / 0.22))
          }
          ve(ta, q, q, them)
          let s = ''
          for (const [k, d] of [['a', -1], ['b', 1]]) {
            const p = the[k], m = x.vai[k].m, X = d < 0 ? DAY.CAM : 1024 - DAY.CAM, gy = tim(-1, (DAY.CAM - DAY.X0) / (513 - DAY.X0), q)[1], r = -d // r: hướng về giữa khung
            const A = m.raSan(p, [r * 22, -42]), Q = [A, [(A[0] + X) / 2, A[1] - 26], [X - r * 8, gy - 50], [X + r * 24, gy - 8], [X + r * 12, gy + 42], [X - r * 22, gy + 44]]
            const k1 = !dut ? muot((ta - 0.22) / 0.42) : 0, o = tua[k](p, k1 > 0 ? qua(Q) : null, { k: k1, w: [30, 17] }); s += deLen(o, 0.42)
          }
          for (const [i, [t, X, Y]] of [[1.6, 470, DAY.Y - 30], [2.4, 556, DAY.Y + 30], [3.2, 512, DAY.Y]].entries()) s += toe(X, Y, (ta - t) / 0.38, { n: 7, r: 46 + 6 * i, d: 46, w: 11 })
          s += toe(512, DAY.Y - 10, (ta - PHUT) / 0.5, { n: 12, r: 70, d: 110, w: 20 })
          viet(tr, s)
        }
      },
    },

    /* ---- 连: hai đầu ngẩng dậy tìm nhau, trượt nhau, chạm, xoắn lại, liền một sợi ---- */
    连: {
      lon: 3.7, dat: DAY.NEN, D: 8.4, vai: vaiDay(3.7), dien: [],
      q(s, ta) {
        const cao = 318 * muot((ta - 0.85) / 0.7), dx = 34 * S((ta - 5) * 2.6) * khoang(ta, 5, this.D - 0.25, 0.5)
        const ngang = khoa(ta, [[1.55, 340], [2.3, 566], [2.55, 566], [2.95, 456], [3.4, 513]]) - s * dx, lech = khoa(ta, [[1.65, 0], [2.1, s * 62], [2.6, s * 62], [3.1, 0]])
        const sau = ta - 4.8, dua = khoang(ta, 5, this.D - 0.25, 0.5), ngo = khoang(ta, 1.35, 1.7, 0.2) * 16
        return { nga: 1, ngang, len: cao + 12 * S(ta * 9 + s) * khoang(ta, 1.3, 1.8, 0.2) + (sau > 0 ? 26 * S(sau * 11) * Math.exp(-sau * 3.5) : 0) + 30 * S((ta - 5) * 5.2) * dua, lech: lech + s * ngo, lien: len(ta, 3.4, 0.3) }
      },
      sua(the, ta, vai) { suaDay(the, ta, this.D, vai, this.q(-1, ta), this.q(1, ta)) },
      dung(x) {
        const nen = nenDay(x), ve = dungDay(x), tr = x.el(x.truoc, 'g'), nd = nhapDo(3.6, 6.35)
        return (ta, the, { hien }) => {
          nen(hien)
          const Q = [this.q(-1, ta), this.q(1, ta)], lien = ta >= 3.4; let them = ''
          // Đầu nào đang nhô cao thì vẽ sau cùng.
          for (const [i, s] of [[0, -1], [1, 1]]) them += van(s, Q[i], tron(0.69, 0.82, len(ta, 4.35, 0.6))) + (lien ? '' : tuaDau(s, Q[i], ta, 1))
          if (ta >= 3.4) {
            const giua = (u) => { const v = u < 0.5 ? tim(-1, tron(0.83, 1, u * 2), Q[0]) : tim(1, tron(1, 0.83, u * 2 - 1), Q[1]); return v }, dai = Array.from({ length: 25 }, (_, i) => giua(i / 24))
            const do_ = nd(ta); if (do_ > 0.01) them += `<g opacity="${f(do_ * 100) / 100}">${vach(noi(dai), M.son, 2 * DAY.R - 2, 'style="stroke-linecap:butt"')}</g>`
            // Hai tao quấn nhau, xoắn dần từ giữa ra.
            const k = len(ta, 3.55, 1.1), tan = 1 - len(ta, 6.3, 0.5)
            if (k > 0.01 && tan > 0.01) { let a = '', b = ''; for (let i = 0; i <= 48; i++) { const u = 0.5 + (i / 48 - 0.5) * k, [X, Y] = giua(u), w = S(u * PI * 6 - ta * 7 * (1 - len(ta, 4.4, 0.5))) * (DAY.R - 7); a += `${i ? 'L' : 'M'}${f(X)} ${f(Y + w)}`; b += `${i ? 'L' : 'M'}${f(X)} ${f(Y - w)}` } them += `<g opacity="${f(tan * 100) / 100}">${vach(a, THUNG_DAM, 15) + vach(a, '#e8c78e', 8) + vach(b, THUNG_DAM, 15) + vach(b, THUNG, 8)}</g>` }
          }
          // Hai con mắt: nhắm, mở, tìm nhau, rồi về cạnh nhau mà cười.
          const gan = len(ta, 4.35, 0.6)
          for (const [i, s] of [[0, -1], [1, 1]]) {
            const [X, Y] = tim(s, tron(0.69, 0.82, gan), Q[i])
            const kieu = ta < 0.65 ? 'xx' : ta > 2.35 && ta < 2.75 ? 'tron' : ta > 3.4 && ta < 3.75 ? 'tron' : ta >= 4.9 ? 'vui' : 'mo'
            const gx = ta < 1.35 ? 0 : ta < 1.7 ? s : ta > 2.35 && ta < 2.9 ? s : -s, gy = ta < 1.35 ? -0.4 : ta > 2.35 && ta < 2.9 ? s * 0.7 : 0
            them += mk(X, Y - tron(8, 26, gan), tron(23, 28, gan), kieu, s, gx, gy)
          }
          const cuoi = nay((ta - 4.95) / 0.4); if (cuoi > 0) { const [, Y] = tim(-1, 1, Q[0]); them += `<g transform="translate(${f(tim(-1, 1, Q[0])[0])} ${f(Y + 13)}) scale(${f(cuoi * 165) / 100})">${mien('M-24-6Q0 0 24-6Q18 24 0 24Q-18 24-24-6Z', M.muc) + mien('M-11 17Q0 8 11 17Q6 23 0 23Q-6 23-11 17Z', M.hong)}</g>` }
          ve(ta, Q[0], Q[1], them)
          let s = toe(512, tim(-1, 1, Q[0])[1], (ta - 3.4) / 0.45, { n: 10, r: 62, d: 72, w: 15 })
          // Trượt qua nhau: hai vệt gió nhỏ.
          const tr_ = khoang(ta, 1.95, 2.4, 0.15); if (tr_ > 0) s += `<g opacity="${f(tr_ * 100) / 100}">${vetGio(230, 400, 130, 90, ta, 1, { n: 3 })}${vetGio(790, 600, 130, 90, ta, 1, { huong: -1, n: 3 })}</g>`
          viet(tr, s)
        }
      },
    },
  })

  /* ================= 结: đầu dây tự vòng, luồn xuống, chui qua, kéo chặt thành nút ================= */
  const NAU = '#b98a4e', NAU_DAM = '#7f571f', KR = 32
  /** Đường đi của đầu dây: đoạn vào nằm ngang, nút đơn (đường ba lá: x = t³ − 3t, y = t⁴ − 4t², cao thấp t⁵ − 10t, nên trên dưới luôn đúng), đoạn ra nằm ngang. */
  const RAY = (() => {
    const P = [], bz = (a, b, c, d, n, t) => { for (let i = 0; i < n; i++) { const u = i / n, v = 1 - u; P.push([...[0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * c[j] + u * u * u * d[j]), t]) } }
    bz([70, 820], [190, 820], [222, 721], [272, 650], 50, -3)
    for (let i = 0; i <= 300; i++) { const t = -2 + (4 * i) / 300; P.push([512 + 120 * (t ** 3 - 3 * t), 650 + 95 * (t ** 4 - 4 * t * t), t]) }
    bz([752, 650], [802, 721], [834, 820], [954, 820], 50, 3); P.push([954, 820, 3])
    const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    const tai = (s) => { let i = 1; while (i < P.length - 1 && L[i] < s) i++; const u = kep((s - L[i - 1]) / (L[i] - L[i - 1] || 1)); return [0, 1, 2].map((j) => tron(P[i - 1][j], P[i][j], u)) }
    const sCua = (t) => { let i = 0; while (i < P.length - 1 && P[i][2] < t) i++; return L[i] }
    return { tai, sCua, dai: L.at(-1) }
  })()
  const NK = 150, S1 = RAY.sCua(0.68)
  const siet = (x, y, t, g) => {
    if (g <= 0) return [x, y, t]
    const K = 0.54, vao = 512 - 240 * K, ra = 1024 - vao, yv = 600 + 180 * K
    let X, Y
    if (t <= -2.5 || t >= 2.5) { const trai = x < 512, u = kep(trai ? (x - 70) / 202 : (954 - x) / 202); X = trai ? tron(58, vao, u) : tron(966, ra, u); Y = tron(636, yv, muot(u)) }
    else { X = 512 + (x - 512) * K; Y = 600 + (y - 470) * K }
    return [tron(x, X, g), tron(y, Y, g), t]
  }
  const dayKet = (ta) => {
    const k = kep((ta - 0.6) / 1.9), sh = ta < 2.6 ? S1 : tron(S1, RAY.dai, muot((ta - 2.65) / 1.45)), g = muot((ta - 4.3) / 0.6) + 0.07 * rung(ta, 4.9, 24, 6)
    return Array.from({ length: NK + 1 }, (_, i) => {
      const v = i / NK, [x, y, t] = RAY.tai(v * sh)
      if (ta >= 2.5) return siet(x, y, t, g)
      const u = muot(k * 1.75 - (1 - v) * 0.75), X = tron(70, 954, v), Y = 820 + 9 * S(v * 9 - ta * 4) * (1 - kep(ta / 0.6)) * S(v * PI)
      return [tron(X, x, u), tron(Y, y, u) - 60 * S(u * PI) * v, t]
    })
  }
  const vienDayKet = (P) => { const n = P.length - 1, T = [], R = []; P.forEach(([x, y], i) => { const [tx, ty] = huongTai(P, i); T.push([x - ty * KR, y + tx * KR]); R.push([x + ty * KR, y - tx * KR]) }); const mu = (i, d) => { const [x, y] = P[i], [tx, ty] = huongTai(P, i); return Array.from({ length: 7 }, (_, j) => { const a = PI / 2 - ((j + 1) / 8) * PI; return [x + d * (tx * C(a) - ty * S(a)) * KR, y + d * (ty * C(a) + tx * S(a)) * KR] }) }; return noi([...T, ...mu(n, 1), ...R.reverse(), ...mu(0, -1)]) + 'Z' }
  NHAN_VAT.daynut = vat('Sợi dây thắt nút', 1, 124, 'M0 0Z', { x: 0, y: 0, to: 0.001 }, () => [], { mau: { mau: NAU }, mauMat: M.muc })
  NHAN_VAT.daydan = vat('Sợi dây đàn', 108, 124, goc([[-392, -38, 6], [392, -38, 6], [392, -22, 6], [-392, -22, 6]]), { x: 0, y: -31, to: 0.001 }, () => [], { mau: { mau: '#e8b443' } })
  Object.assign(CANH, {
    结: {
      lon: 3.7, dat: 828, D: 8.3, vai: { day: { ai: 'daynut', x: 0, y: 0, lon: 1 / 3.7 } }, dien: [],
      sua(the, ta, vai) { const m = vai.day.m, p = the.day; m.D = vienDayKet(dayKet(ta)); p.q = 0; p.rot = 0; p.nhinRot = 0; p.dat = 0; nin(m, p, ta, this.D, 0) },
      dung(x) {
        const m = x.vai.day.m, g = x.el(null, 'g'); m.g.append(g); m.gVien.style.display = m.matG.style.display = 'none'
        const nd = nhapDo(5.15, 7.95)
        return (ta) => {
          const P = dayKet(ta), d = vienDayKet(P); if (m.dD !== d) m.than.setAttribute('d', (m.dD = d))
          const doan = (a, b) => noi(P.slice(Math.max(0, a), Math.min(P.length, b + 1))), phang = 'style="stroke-linecap:butt"', do_ = nd(ta)
          /** Vân xoắn trên các mẫu a…b. */
          const van = (a, b) => { let s = '', l = 0; for (let i = 1; i < P.length - 3; i++) { l += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (l < 36) continue; l = 0; if (i < a || i > b || i > P.length - 12) continue; const [x0, y0] = P[i], [tx, ty] = huongTai(P, i), nx = -ty, ny = tx, r = KR * 0.78; s += `M${f(x0 + nx * r - tx * 12)} ${f(y0 + ny * r - ty * 12)}Q${f(x0 + tx * 7)} ${f(y0 + ty * 7)} ${f(x0 - nx * r + tx * 12)} ${f(y0 - ny * r + ty * 12)}` } return vach(s, NAU_DAM, 8) }
          let s = mien(d, GIAY, VIEN) + mien(d, NAU) + van(0, NK)
          // Ba chỗ bắt chéo: vẽ lại đoạn nằm trên, có viền giấy, để thấy đoạn kia luồn xuống dưới.
          const chiSo = (t) => { let best = -1, e = 0.06; P.forEach((q, i) => { if (Math.abs(q[2] - t) < e) { e = Math.abs(q[2] - t); best = i } }); return best }
          const khuc = []
          if (ta > 1.9) for (const t of [-1.732, 0.518, 1.932]) { const i = chiSo(t); if (i < 0) continue; const [x0, y0] = P[i]; let a = i, b = i; const xa = (j) => Math.hypot(P[j][0] - x0, P[j][1] - y0); const R = tron(70, 34, muot((ta - 4.3) / 0.6)); while (a > 0 && xa(a) < R) a--; while (b < NK && xa(b) < R) b++
            khuc.push([a, b]); s += vach(doan(a, b), GIAY, 2 * KR + 14, phang) + vach(doan(a - 4, b + 4), NAU, 2 * KR, phang) + van(a - 2, b + 2) }
          // Nút nháy đỏ.
          if (do_ > 0.01) { let a = 0, b = NK; while (a < NK && Math.abs(P[a][2]) > 2.05) a++; while (b > 0 && Math.abs(P[b][2]) > 2.05) b--
            s += `<g opacity="${f(do_ * 100) / 100}">${vach(doan(a, b), M.son, 2 * KR)}${khuc.map(([i, j]) => vach(doan(i, j), GIAY, 2 * KR + 10, phang) + vach(doan(i - 4, j + 4), M.son, 2 * KR, phang)).join('')}</g>` }
          // Đầu dây: hai con mắt, lúc xong thì cười.
          const n = P.length - 1, [hx, hy] = P[n - 5], [tx, ty] = huongTai(P, n - 4), cuoi = ta > 5.2
          const kieu = cuoi ? 'vui' : ta > 4.3 ? 'chat' : ta > 3.05 && ta < 3.7 ? 'chat' : ta > 4.1 ? 'tron' : 'mo', gx = ta < 0.6 ? (ta < 0.3 ? -0.8 : 0.3) : tx, gy = ta < 0.6 ? 0 : ty
          s += mk(hx - 29, hy - 24, 27, kieu, -1, gx, gy) + mk(hx + 29, hy - 24, 27, kieu, 1, gx, gy)
          if (cuoi) s += `<g transform="translate(${f(hx)} ${f(hy + 4)}) scale(${f(nay((ta - 5.2) / 0.35) * 135) / 100})">${mien('M-20-3Q0 2 20-3Q15 22 0 22Q-15 22-20-3Z', M.muc) + mien('M-9 16Q0 9 9 16Q5 20 0 20Q-5 20-9 16Z', M.hong)}</g>`
          s += toe(512, 590, (ta - 4.9) / 0.45, { n: 10, r: 180, d: 80, w: 18 })
          g.style.opacity = kep(ta / 0.18); viet(g, s)
        }
      },
    },

    /* ================= 振: gảy một sợi dây đàn, vệt rung hẹp dần ================= */
    振: {
      lon: 4, dat: 900, D: 8.2, Y: 500, vai: { day: { ai: 'daydan', x: 512, y: 500, lon: 0.25 } }, dien: [],
      /** Chóp tua: [giờ tới, giờ móc, giờ buông, độ kéo]. */
      GAY: [[0.3, 0.65, 1.3, 190], [3.75, 4.05, 4.45, 250]],
      keo(ta) { let y = 0; for (const [, a, b, s] of this.GAY) if (ta >= a && ta < b) y = s * muot((ta - a) / (b - a - 0.12)); return y },
      bien(ta) { let A = 0; for (const [i, [, , b, s]] of this.GAY.entries()) if (ta >= b) A = s * 0.86 * Math.exp(-(ta - b) * (i ? 1.15 : 1.35)) * (1 - muot((ta - b - (i ? 2.55 : 2.25)) / 0.45)); return A },
      sua(the, ta, vai) { const p = the.day, m = vai.day.m; p.q = 0; p.rot = 0; p.nhinRot = 0; p.dat = 0; p.mo = ta < 0.32 || ta > this.D - 0.2 ? 1 : 0; nin(m, p, ta, this.D, 0) },
      dung(x) {
        const sau = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), Y = this.Y, X0 = 120, X1 = 904, DAN = '#e8b443'
        const ngua = (X) => mien(goc([[X - 62, Y + 132, 14], [X - 34, Y - 2, 10], [X - 12, Y - 34, 8], [X + 12, Y - 34, 8], [X + 34, Y - 2, 10], [X + 62, Y + 132, 14]]), '#8f5230') + vach(`M${X - 30} ${Y + 40}H${X + 30}M${X - 42} ${Y + 84}H${X + 42}`, '#6b3a1e', 9) + hop(X - 82, Y + 122, X + 82, Y + 162, 16, '#6b3a1e')
        return (ta, the, { hien }) => {
          const h = kep(hien), keo = this.keo(ta), A = this.bien(ta)
          sau.setAttribute('opacity', f(h * 100) / 100)
          // Mặt đàn.
          viet(sau, hop(40, Y + 150, 984, Y + 250, 40, '#c98f58') + vach(`M90 ${Y + 205}H934`, '#b57a45', 9) + ngua(X0) + ngua(X1))
          const giua = (dy) => `M${X0} ${Y - 30}Q512 ${f(Y - 30 + 2 * dy)} ${X1} ${Y - 30}`, lech = A * S(ta * 63)
          let s = ''
          if (A > 3) {
            s += `<path d="${giua(A)}Q512 ${f(Y - 30 - 2 * A)} ${X0} ${Y - 30}Z" fill="${DAN}" opacity="0.45"/>` + vach(giua(A), DAN, 11, 'opacity="0.9"') + vach(giua(-A), DAN, 11, 'opacity="0.9"') + vach(giua(A * S(ta * 63 + 2.1)), DAN, 7, 'opacity="0.45"')
          }
          const duong = keo > 0 ? `M${X0} ${Y - 30}L512 ${f(Y - 30 + keo)}L${X1} ${Y - 30}` : giua(lech)
          s += vach(duong, GIAY, 26) + vach(duong, DAN, 16)
          // Mắt trên dây, lệch phải để khỏi bị tua che.
          const ex = 664, v = (ex - X0) / (X1 - X0), ey = Y - 30 + (keo > 0 ? keo * (1 - (ex - 512) / (X1 - 512)) : 4 * lech * v * (1 - v))
          const kieu = keo > 20 ? 'tron' : A > 45 ? 'chat' : A > 6 ? 'tron' : ta > 7.3 ? 'vui' : 'mo'
          s += mk(ex - 30, ey, 27, kieu, -1, -0.6, 0.4) + mk(ex + 30, ey, 27, kieu, 1, -0.6, 0.4)
          // Sóng âm toả lên trên và xuống dưới.
          for (const [i, [, , b]] of this.GAY.entries()) for (let j = 0; j < 4; j++) {
            const u = (ta - b - j * 0.34) / 1.1; if (u <= 0 || u >= 1) continue
            const r = 60 + 190 * u, dy = (i ? 280 : 225) + 60 * u
            s += `<g opacity="${f((1 - u) * (1 - j * 0.16) * 100) / 100}">${vach(`M${f(512 - r)} ${f(Y - 30 - dy + 46)}Q512 ${f(Y - 30 - dy - 46)} ${f(512 + r)} ${f(Y - 30 - dy + 46)}`, M.trang, i ? 18 : 14)}</g>`
          }
          // Tua mực từ dưới lên: móc dây, kéo xuống, buông.
          let tua = ''
          for (const [i, [t0, a, b]] of this.GAY.entries()) {
            if (ta < t0 || ta > b + 0.55) continue
            const vao = muot((ta - t0) / (a - t0)), ra = muot((ta - b) / 0.5), k0 = this.keo(Math.min(ta, b - 0.001))
            const tipY = tron(tron(1150, Y - 30, vao) + (ta >= a ? k0 : 0), 1150, ra) + (ta >= b && ta < b + 0.15 ? 40 * muot((ta - b) / 0.15) : 0), tx = 512 + (i ? -6 : 0)
            const Q = [[318, 1090], [346, tipY + 190], [412, tipY + 70], [tx - 10, tipY + 44], [tx + 28, tipY + 14], [tx + 16, tipY - 26], [tx - 16, tipY - 30]]
            tua += toOng(ong(qua(Q, 12), { w: [56, 19] }), 'var(--muc)')
          }
          viet(tr, `<g opacity="${f(h * 100) / 100}">${s}</g>${tua}${toe(512, Y + 170, (ta - 1.3) / 0.35, { n: 6, r: 50, d: 50, g0: 20, g1: 160 })}${toe(512, Y + 225, (ta - 4.45) / 0.4, { n: 8, r: 60, d: 70, g0: 0, g1: 180, w: 18 })}`)
        }
      },
    },
  })

  /* ================= 震: động đất, nhà lắc, đất nứt, mực chui gầm bàn ================= */
  Object.assign(CANH, {
    震: {
      lon: 3.5, dat: 860, D: 8.6, vai: { muc: { ai: 'muctinh', x: 330, them: ['mieng -38:1.15 0.4 cuoi 1.15 hau 2.1 meo 6.6 0', 'mohoi 2 5.8'] } },
      dien: ['0.3 muc mat ngu 0.75', '1.15 muc mat tron 0.55', '2.2 muc mat lo 3.2', '5.6 muc mat tron 2.6', '5.7 muc nhin trai', '6.5 muc nhin phai', '7.3 muc nhin trai', '7.9 muc nhin ta'],
      /** Độ rung theo giờ. */
      A: (t) => muot((t - 1.1) / 0.25) * (1 - 0.35 * muot((t - 3.8) / 0.8)) * (1 - muot((t - 4.7) / 1.1)),
      sua(the, ta) {
        const p = the.muc, a = this.A(ta), chui = muot((ta - 1.75) / 0.55), lo = muot((ta - 5.5) / 0.6), X = S(ta * 37) * 15 * a
        p.nhinRot *= 0.4 * (1 - chui); p.dx += (X + 362 * chui) / 3.15; p.dy -= (84 * S(chui * PI) + Math.abs(S(ta * 29)) * 7 * a * (1 - chui)) / 3.15
        p.q += 0.2 * chui - 0.05 * lo + 0.012 * S(ta * 41) * a; p.rot += 9 * S(chui * PI) + S(ta * 23) * 4 * a * (1 - chui)
        if (chui > 0.3) { if (ta < 5.5) { p.gy = 0.25; p.gx = 0.5 * S(ta * 9) } }
        const om = muot((ta - 2.15) / 0.35) * (1 - muot((ta - 6.4) / 0.6))
        const cam = 1 - muot((ta - 1.3) / 0.25), ho = muot((ta - 0.5) / 0.3) - muot((ta - 1.05) / 0.2)
        if (ta < 1.6) p.tay.P = phaTay(p.tay.P, { c: [tron(48, 30, ho), tron(-26, -40, ho)], k: 1, dai: 46, tr: 1 }, cam * muot(ta / 0.25))
        if (ta > 1.15 && om < 0.02 && ta < 2.6) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = { c: [s * 52, -70], k: 0.8, dai: 54 }
        if (om > 0) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 17, -103], k: 0.95, dai: 88, tr: 1 }, om)
      },
      dung(x) {
        const sau = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), A = this.A
        const TUONG = '#f4e8cb', DO_N = '#c04a3c', DO_D = '#97352a', GO1 = '#a8703c', GO2 = '#7d4f28'
        const nha = hop(150, 250, 874, 864, 6, TUONG) + mien(goc([[86, 286, 8], [512, 74, 26], [938, 286, 8], [900, 306, 6], [124, 306, 6]]), DO_N) + vach('M230 244H794M330 196H694M430 148H594', DO_D, 10)
          + hop(128, 290, 168, 864, 4, DO_N) + hop(856, 290, 896, 864, 4, DO_N) + hop(128, 286, 896, 318, 4, DO_D) + hop(196, 370, 300, 470, 8, '#a9d0e4', `stroke="${GO2}" stroke-width="14"`) + vach('M248 370V470M196 420H300', GO2, 8)
        const binh = mien(outline([[-18, -74, 0.5], [18, -74, 0.5], [14, -60], [34, -36], [28, -6], [14, 0, 0.5], [-14, 0, 0.5], [-28, -6], [-34, -36], [-14, -60]]), M.lam) + vach('M-26-34H26', M.trang, 7)
        const hoa = vach('M-6-72Q-14-98-28-110M5-72Q14-100 24-122', '#5b8a4c', 7) + cham(-30, -112, 15, M.hong) + cham(-30, -112, 6, M.nghe) + cham(26, -126, 17, M.nghe) + cham(26, -126, 7, M.cam)
        const ban = hop(520, 542, 872, 584, 12, GO1, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + hop(538, 580, 572, 862, 6, GO2) + hop(820, 580, 854, 862, 6, GO2) + vach('M540 556H852', '#c98f58', 7)
        const chen = (k) => mien('M-24-38H24L18-6Q16 0 8 0H-8Q-16 0-18-6Z', M.ngoc) + vach('M22-30Q40-28 34-16Q30-10 19-12', M.ngoc, 8) + hop(-22, -41, 22, -33, 4, '#c9973b') + (k > 0 ? `<g opacity="${f(k)}">${vach('M-8-52q-9-12 0-24t0-24M10-50q-9-12 0-24', M.trang, 6)}</g>` : '')
        return (ta, the, { hien }) => {
          const h = kep(hien), a = A(ta), X = S(ta * 37) * 15 * a, Y = S(ta * 29) * 6 * a, g = S(ta * 31 + 1) * 1.1 * a
          const tinh = muot((ta - 4.7) / 0.6), quay = (d) => S(ta * 5.6 + d) * 34 * a + S(ta * 4.2 + d) * 9 * tinh * Math.exp(-(ta - 5) * 0.35) * (ta > 4.7 ? 1 : 0)
          sau.setAttribute('opacity', f(h * 100) / 100); tr.setAttribute('opacity', f(h * 100) / 100)
          // Đất và đường nứt.
          let dat = hop(-30, 858, 1054, 1060, 0, '#9a6b45') + vach('M-20 920H170M300 990H390M700 935H860M900 1000H1000', '#7a5233', 10)
          const nut = muot((ta - 1.4) / 3)
          if (nut > 0.02) {
            const P = [[360, 858], [424, 884], [392, 912], [470, 930], [446, 958], [540, 972], [516, 1002], [600, 1030]], n = Math.max(1.01, nut * (P.length - 1)), Q = P.slice(0, Math.floor(n) + 1); if (n < P.length - 1) { const i = Math.floor(n), u = n - i; Q[i + 1] = [tron(P[i][0], P[i + 1][0], u), tron(P[i][1], P[i + 1][1], u)] }
            const w = 8 + 24 * nut; dat += mien(noi([...Q.map(([a0, b], i) => [a0 + w * (1 - i / Q.length), b - 1]), ...Q.map(([a0, b], i) => [a0 - w * (1 - i / Q.length), b + 1]).reverse()]) + 'Z', '#3a2415', `stroke="#3a2415" stroke-width="5" stroke-linejoin="round"`)
          }
          // Bình hoa trên kệ, rung rồi rơi vỡ.
          const roi = kep((ta - 2.9) / 0.55), truot = muot((ta - 1.5) / 1.4)
          let vo = ''
          if (ta < 3.45) vo = `<g transform="translate(${f(262 + 46 * truot + 30 * roi)} ${f(608 + 236 * roi * roi)}) rotate(${f(S(ta * 33) * 7 * a * (1 - roi) + 110 * roi)})">${binh}${hoa}</g>`
          else {
            const u = muot((ta - 3.45) / 0.25)
            vo = `<g transform="translate(${f(338)} 858)">${[[-56, -4, -38, 'M-24 0L-14-32L14-18L22 0Z'], [6, -2, 12, 'M-20 0L-8-26L20-12L14 0Z'], [52, -3, 48, 'M-16 0L0-30L20 0Z'], [-14, -10, 100, 'M-14 0L-4-18L14-4Z']].map(([a0, b, r, d]) => `<g transform="translate(${f(a0 * u)} ${f(b * u)}) rotate(${f(r * u * 0.3)})">${mien(d, M.lam)}</g>`).join('')}<g transform="translate(${f(40 * u)} -8) rotate(${f(95 * u)})">${hoa.replace(/-72/g, '-72')}</g></g>`
          }
          const ke = hop(186, 606, 344, 628, 6, GO2) + vach('M210 628L206 662M318 628L322 662', GO2, 10)
          // Đèn treo.
          const den = `<g transform="translate(420 318) rotate(${f(quay(0))})">${vach('M0 0V96', M.muc, 8)}${mien(outline([[-22, 92, 0.5], [22, 92, 0.5], [70, 156, 0.3], [-70, 156, 0.3]]), M.nghe)}${cham(0, 166, 20, '#fbeea8')}</g>`
          viet(sau, `${dat}<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)} 512 860)">${nha}${ke}${den}</g><g transform="translate(${f(X)} 0)">${vo}</g>`)
          // Bàn (trước mực) và chén trà: bưng trên tua rồi buông rơi lúc nhà rung.
          let s = `<g transform="translate(${f(-X * 0.7)} 0) rotate(${f(-g * 1.4)} 696 860)">${ban}</g>`
          const m = x.vai.muc.m
          if (ta < 1.15) { const [cx, cy] = m.raSan(the.muc, the.muc.tay.P.c); s += `<g transform="translate(${f(cx + 4)} ${f(cy + 12)})">${chen(1)}</g>` }
          else { const u = kep((ta - 1.15) / 0.55), [cx, cy] = [486, 700]; s += `<g transform="translate(${f(cx + 6 * u + X * 0.6)} ${f(cy + 158 * u * u)}) rotate(${f(104 * u)})">${chen(0)}</g>`; if (u >= 1) s += mien(outline([[452, 862], [478, 852], [530, 858], [548, 866], [496, 870]]), '#c9973b', 'opacity="0.75"') }
          // Bụi rơi từ trần, khói bụi dưới sàn, vạch rung ngoài tường.
          for (let i = 0; i < 16; i++) { const t0 = 1.3 + (i * 0.27) % 3.9, u = (ta - t0) / 1.1; if (u <= 0 || u >= 1) continue; s += cham(f(190 + (i * 211) % 660 + 12 * S(u * 7 + i)), f(326 + 300 * u * u), f((7 + (i % 3) * 4) * (1 - u * 0.5)), '#c9b48c', `opacity="${f((1 - u) * 10) / 10}"`) }
          if (a > 0.05) { const k = S(ta * 37) > 0 ? 1 : 0.6; s += `<g opacity="${f(a * k * 100) / 100}">${vach('M92 420q-22 26 0 52t0 52M58 440q-18 20 0 40t0 40M932 420q22 26 0 52t0 52M966 440q18 20 0 40t0 40', M.muc, 11)}</g>` }
          viet(tr, s)
        }
      },
    },
  })

  /* ================= 闭: cận mặt, hai mắt khép thật chậm, miệng kéo khoá ================= */
  const DAU = [[512, 66], [636, 150], [792, 296], [836, 392, 0.6], [756, 428, 0.6], [788, 560], [836, 790], [806, 960], [512, 1000], [218, 960], [188, 790], [236, 560], [268, 428, 0.6], [188, 392, 0.6], [232, 296], [388, 150]]
  NHAN_VAT.daucanmat = vat('Đầu mực cận cảnh', 620, 124, outline(DAU.map(([x, y, k]) => [x - 512, y - 1000, k])), { x: 0, y: 0, to: 0.001 }, () => [], {})
  Object.assign(CANH, {
    闭: {
      lon: 4, dat: 1000, D: 7.9, vai: { muc: { ai: 'daucanmat', x: 512, lon: 0.25 } }, dien: [],
      sua(the, ta, vai) { const p = the.muc, m = vai.muc.m; p.q = 0; p.rot = 0; p.nhinRot = 0; p.dat = 0; nin(m, p, ta, this.D, 0) },
      dung(x) {
        const m = x.vai.muc.m, g = x.el(null, 'g'), id = maId('mi'); m.g.append(g); m.matG.style.display = 'none'; g.setAttribute('transform', 'translate(-512 -1000)')
        const R = 118, EX = [378, 646], EY = 520, MI = '#4a4038'
        return (ta) => {
          const liec = khoa(ta, [[0.5, 0], [0.7, -1], [0.95, -1], [1.2, 1], [1.45, 1], [1.65, 0]]), chop = xung(ta, 1.62, 1.86)
          const k = Math.max(chop, khoa(ta, [[1.9, 0], [2.75, 0.62], [2.95, 0.66], [3.2, 0.34], [3.4, 0.34], [4.15, 1]]))
          let s = ''
          for (const [i, X] of EX.entries()) {
            const yT = tron(EY - R - 30, EY + 30, k), yD = tron(EY + R + 30, EY + 30, muot((k - 0.35) / 0.65))
            s += `<clipPath id="${id}${i}"><circle cx="${X}" cy="${EY}" r="${R}"/></clipPath>` + cham(X, EY, R, M.trang) + cham(f(X + liec * 46 + (i ? -8 : 8)), EY + 8, 60, M.muc) + cham(f(X + liec * 46 + (i ? -30 : -14)), EY - 16, 19, M.trang)
            s += `<g clip-path="url(#${id}${i})">${mien(`M${X - R - 6} ${EY - R - 20}H${X + R + 6}V${f(yT - 34)}Q${X} ${f(yT + 34)} ${X - R - 6} ${f(yT - 34)}Z`, MI)}${mien(`M${X - R - 6} ${EY + R + 40}H${X + R + 6}V${f(yD - 16)}Q${X} ${f(yD + 26)} ${X - R - 6} ${f(yD - 16)}Z`, MI)}${k > 0.03 ? vach(`M${X - R - 6} ${f(yT - 34)}Q${X} ${f(yT + 34)} ${X + R + 6} ${f(yT - 34)}`, M.trang, 14) : ''}</g>`
            const dong = muot((k - 0.93) / 0.07); if (dong > 0) s += `<g opacity="${f(dong * 100) / 100}">${vach(`M${X - 70} ${EY + 20}l-18 34M${X - 24} ${EY + 32}l-6 40M${X + 24} ${EY + 32}l6 40M${X + 70} ${EY + 20}l18 34`, M.trang, 13)}</g>`
            s += `<circle cx="${X}" cy="${EY}" r="${R}" fill="none" stroke="${MI}" stroke-width="8"/>`
          }
          // Má hồng khi đã yên.
          const ma = len(ta, 5.6, 0.6); if (ma > 0) s += `<g opacity="${f(ma * 0.85 * 100) / 100}">${E(282, 700, 56, 30, M.hong) + E(742, 700, 56, 30, M.hong)}</g>`
          // Miệng: há to, rồi khoá kéo từ trái sang phải.
          const MY = 766, W = 186, zx = tron(318, 712, muot((ta - 4.3) / 1.15)), thoN = 1 + 0.05 * S(ta * 3.1) * (ta < 4.2 ? 1 : 0)
          const bien = (d) => { let tren = '', duoi = []; for (let i = 0; i <= 40; i++) { const X = 512 - W + (2 * W * i) / 40, u = (X - 512) / W, mo = ta < 4.3 ? 1 : muot((X - zx) / 96), hh = Math.sqrt(Math.max(0, 1 - u * u)) * mo * thoN; tren += `${i ? 'L' : 'M'}${f(X)} ${f(MY - 46 * hh - d)}`; duoi.unshift(`L${f(X)} ${f(MY + 108 * hh + d)}`) } return tren + duoi.join('') + 'Z' }
          const bd = bien(0)
          s += mien(bd, '#7a2f27', `stroke="${M.hong}" stroke-width="20" stroke-linejoin="round"`) + `<clipPath id="${id}m"><path d="${bd}"/></clipPath><g clip-path="url(#${id}m)">${E(512, MY + 116, 120, 62, '#e07a85') + vach(`M512 ${MY + 66}v40`, '#c35f6c', 9)}${hop(424, MY - 50, 600, MY - 20, 10, M.trang)}</g>`
          if (ta >= 4.3) {
            const het = Math.min(zx, 512 + W); let rang = ''
            for (let X = 512 - W + 8, i = 0; X < het - 14; X += 21, i++) rang += hop(X - 8, MY + (i % 2 ? -2 : -20), X + 8, MY + (i % 2 ? 20 : 2), 4, '#d9d4c7', `stroke="${M.muc}" stroke-width="3"`)
            s += vach(`M${512 - W - 8} ${MY}H${f(het)}`, '#bfbab0', 10) + rang
            const lac = S(ta * 9) * 22 * Math.exp(-Math.max(0, ta - 5.45) * 2.2)
            s += `<g transform="translate(${f(zx)} ${MY}) rotate(${f(lac)})">${hop(-22, -24, 26, 24, 12, '#e6b23a', `stroke="${M.muc}" stroke-width="6"`)}${vach('M2 20V54', '#e6b23a', 12)}<ellipse cx="2" cy="76" rx="19" ry="26" fill="none" stroke="#e6b23a" stroke-width="12"/></g>`
          }
          s += toe(724, MY, (ta - 5.45) / 0.4, { n: 7, r: 46, d: 50, g0: -90, g1: 90, w: 15 })
          g.style.opacity = kep(ta / 0.25); viet(g, s)
        }
      },
    },
  })

  /** Đưa đầu tay thường của vai ten tới điểm P trên sân. */
  const toi = (vai, the, ten, t, P, u = 1, o = {}) => { if (u <= 0) return; const p = the[ten]; p.tay[t] = { ...phaTay(p.tay[t], { c: vai[ten].m.vaoRieng(p, P), k: 0.7, dai: 50, tr: 1, ...o }, kep(u)), nghi: false } }
  const vienG = (w = 9) => `stroke="${GIAY}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke"`

  /* ================= 请: chủ quán cúi mời khách vào ================= */
  const CUA = { x0: 236, x1: 500, y0: 470, dat: 884 }
  Object.assign(CANH, {
    请: {
      lon: 4.1, dat: CUA.dat, D: 9.4,
      vai: {
        an: { ai: 'muctinh', x: 872, y: 778, lon: 0.62, rieng: 1, them: ['aomau lam', 'mieng -40:1.2 4.9 ha 5.4 bi 5.9 ha 6.4 bi 6.9 ha 7.4 bi 8.2 cuoi 9.3 0'] },
        k1: { ai: 'muctinh', x: -150, y: 930, lon: 0.84, rieng: 1, them: ['aomau lam', 'mieng -40:1.2 2.2 hau 3.1 cuoito 4.6 0'] },
        k2: { ai: 'muctinh', x: -150, y: 930, lon: 0.84, rieng: 1, them: ['aomau cam', 'mieng -40:1.2 6.4 hau 7.1 cuoi 9.3 0'] },
        chu: { ai: 'muctinh', x: 660, lon: 0.94, them: ['tapde', 'mieng -40:1.2 0.5 cuoi 8.8 0'] },
      },
      dien: ['0.3 chu nhin trai', '1.2 chu mat vui 0.9', '3.4 chu mat vui 1.2', '4.8 chu nhin trai', '5.9 chu mat vui 1.4', '8 chu mat vui 1', '2.45 k1 mat tron 0.6', '3.15 k1 mat vui 1.3', '5 an mat vui 4', '6.5 k2 mat tron 0.6', '7.2 k2 mat vui 2'],
      sua(the, ta, vai) {
        const p = the.chu, D = this.D
        const cui = khoang(ta, 0.75, 1.9, 0.35) + 0.45 * khoang(ta, 2.1, 2.9, 0.3) + 1.35 * khoang(ta, 3.0, 4.2, 0.35) + 1.15 * khoang(ta, 5.5, 7.2, 0.4) + 0.5 * khoang(ta, 7.6, D - 0.2, 0.4)
        p.nhinRot *= 0.3; p.rot -= 11.5 * cui; p.q += 0.045 * cui; giuChan(p); if (cui > 0.3 && !p.mat) p.gx = -0.85
        const moi = khoang(ta, 0.9, 4.4, 0.35) + khoang(ta, 5.4, D - 0.3, 0.35), vay = S(ta * 7) * kep(moi)
        p.tay.T = phaTay(p.tay.T, { c: [-66 - 5 * vay, -52 + 7 * vay], k: 0.7, dai: 62, tr: 1 }, kep(moi))
        p.tay.P = phaTay(p.tay.P, { c: [16, -24], k: 1.2, dai: 44, tr: 1 }, khoang(ta, 0.7, D - 0.2, 0.3))
        // Hai vị khách: đi ngang, ngó vào, rồi rẽ qua cửa.
        for (const [ten, K] of [['k1', { a: 0.35, b: 2.0, c: 3.25, d: 4.5 }], ['k2', { a: 4.55, b: 6.4, c: 7.35, d: 8.6 }]]) {
          const q = the[ten], m = vai[ten].m
          buoc(vai, the, ten, ta, [[K.a, -150, CUA.dat + 40], [K.b, 150, CUA.dat + 40], [K.c, 150, CUA.dat + 40], [K.d, 370, CUA.dat - 34, 0.76]])
          q.hien = ta > K.a && ta < K.d ? 1 : 0; q.mo = 1 - len(ta, K.d - 0.3, 0.3)
          const ngo = khoang(ta, K.b - 0.15, K.c, 0.25); q.nhinRot *= 0.4; q.rot += 6 * ngo; q.gx = tron(q.gx, 0.9, ngo); q.gy = tron(q.gy, -0.2 + 0.25 * S((ta - K.b) * 6), ngo)
          q.dy -= (16 * xung(ta, K.c - 0.3, K.c)) / m.s
        }
        const a = the.an; a.hien = ta > 4.75 && ta < D - 0.12 ? nay((ta - 4.75) / 0.35) : 0; a.dat = 0; a.q += 0.04 * Math.abs(S(ta * 6.3)) * (ta > 5 && ta < 8.2 ? 1 : 0); a.rot += 3 * S(ta * 3.15); a.nhinRot *= 0.3
        a.tay.T = { c: [-20, -26], k: 1, dai: 40, tr: 1 }; a.tay.P = { c: [22 - 8 * Math.max(0, S(ta * 6.3)), -30 - 8 * Math.max(0, S(ta * 6.3))], k: 1, dai: 44, tr: 1 }
      },
      dung(x) {
        const sau = x.el(x.sau, 'g'), trong = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g')
        const W = { x0: 786, x1: 978, y0: 500, y1: 704 }
        const cat = DO_CANH.tien.khuat(x, ['an'], `M${W.x0} ${W.y0}H${W.x1}V${W.y1}H${W.x0}Z`)
        const TUONG = '#3b8279', TUONG_D = '#2b655e', AM = '#fbd27a', AM_D = '#eeb556'
        const den = (X, t, ph) => `<g transform="translate(${X} 392) rotate(${f(5 * S(t * 2.1 + ph))})">${vach('M0-20V8', M.muc, 6)}${hop(-24, 4, 24, 20, 5, M.nghe)}${E(0, 56, 44, 40, M.son, vienG(8))}${vach('M-22 26Q-34 56-22 86M22 26Q34 56 22 86M0 18V94', '#a32c22', 6)}${hop(-24, 92, 24, 108, 5, M.nghe)}${vach('M0 108V142M-12 108V132M12 108V132', M.nghe, 6)}</g>`
        const bat = (X, Y, k, ph) => `<g transform="translate(${X} ${Y}) scale(${k})">${vach(`M-10-34q-10-14 0-28t0-28M14-32q-10-12 0-26`, M.trang, 6, `opacity="${f(0.6 + 0.3 * S(ph))}"`)}${mien('M-46-22H46Q42 24 0 24T-46-22Z', M.trang)}${vach('M-38-6H38', M.son, 7)}${vach('M-6-28L44-64M8-26L58-54', GO_D, 7)}</g>`
        const GO_D = '#7d4f28'
        return (ta, the, { hien }) => {
          const h = kep(hien); sau.setAttribute('opacity', f(h * 100) / 100); trong.setAttribute('opacity', f(h * 100) / 100)
          let s = hop(-20, CUA.dat - 4, 1044, 1060, 0, '#cdb98f') + vach(`M-20 ${CUA.dat - 3}H1044`, '#a99466', 9)
          // Nhà quán.
          s += hop(196, 196, 998, CUA.dat, 14, TUONG) + hop(196, 196, 998, 244, 10, TUONG_D)
          s += hop(474, 150, 726, 268, 22, M.trang, vienG(10)) + `<g transform="translate(600 228)">${mien('M-52-14H52Q46 26 0 26T-52-14Z', M.son)}${vach('M-28-30q-8-12 0-22M0-28q-8-14 0-26M28-30q-8-12 0-22', M.son, 7)}</g>`
          // Cửa mở, sáng ấm.
          s += hop(CUA.x0 - 20, CUA.y0 - 20, CUA.x1 + 20, CUA.dat, 8, M.trang) + hop(CUA.x0, CUA.y0, CUA.x1, CUA.dat, 4, AM) + hop(CUA.x0, 794, CUA.x1, CUA.dat, 0, AM_D)
            + mien(`M${CUA.x0} ${CUA.y0}L${CUA.x0 + 46} ${CUA.y0 + 24}V${CUA.dat - 22}L${CUA.x0} ${CUA.dat}Z`, '#a8673a') + cham(CUA.x0 + 32, 690, 9, M.nghe)
          // Cửa sổ.
          s += hop(W.x0 - 18, W.y0 - 18, W.x1 + 18, W.y1 + 18, 10, M.trang) + hop(W.x0, W.y0, W.x1, W.y1, 4, AM)
          // Mái hiên sọc và đèn lồng.
          let mai = ''; for (let i = 0; i < 11; i++) { const a0 = 204 + i * 72, m = i % 2 ? M.trang : M.son; mai += mien(`M${a0} 300H${a0 + 72}L${a0 + 62} 384Q${a0 + 26} 414 ${a0 - 10} 384Z`, m) }
          s += mai + hop(186, 288, 1004, 310, 8, TUONG_D) + den(222, ta, 0) + den(514, ta, 1.7)
          viet(sau, s)
          // Khung cửa sổ vẽ trước người ngồi trong.
          let t = vach(`M${W.x0} ${W.y0}H${W.x1}V${W.y1}H${W.x0}Z`, M.trang, 14) + hop(W.x0 - 24, W.y1 + 6, W.x1 + 24, W.y1 + 34, 8, GO_D)
          const an = nay((ta - 4.9) / 0.35); if (an > 0) t += `<g opacity="${f(kep(an) * 100) / 100}">${bat(882, W.y1 - 14, 1, ta * 5)}</g>` + (ta > 5.3 ? vetTim(ta) : '')
          // Hơi thơm bay ra từ cửa.
          const thom = khoang(ta, 1.95, 3.5, 0.3) + 0.8 * khoang(ta, 6.2, 7.5, 0.3)
          if (thom > 0) for (let i = 0; i < 3; i++) { const u = (ta * 0.75 + i / 3) % 1, X = 330 - 130 * u, Y = 600 + i * 34 - 90 * u; t += `<g opacity="${f(kep(thom) * S(u * PI) * 100) / 100}">${vach(`M${f(X + 60)} ${f(Y)}q-24-30-50 0t-50 0`, M.trang, 13)}</g>` }
          viet(tr, `<g opacity="${f(h * 100) / 100}">${t}</g>`)
        }
        function vetTim(ta) { let s = ''; for (let i = 0; i < 3; i++) { const u = (ta * 0.6 + i / 3) % 1; s += `<g opacity="${f(S(u * PI) * 100) / 100}" transform="translate(${f(810 + 26 * i + 10 * S(u * 8 + i))} ${f(540 - 70 * u)}) scale(${f(0.6 + 0.5 * u)})">${mien('M0 14C-30-6-16-30 0-12C16-30 30-6 0 14Z', M.son, vienG(6))}</g>` } return s }
      },
    },
  })

  /* ================= 邀: chìa hai tấm vé, rủ bạn đi xem phim ================= */
  /** Tấm vé xem phim tâm (0, 0): nền đỏ, hộp bỏng ngô. */
  const ve = (m = M.son) => mien('M-92-56H92V-18A18 18 0 0 0 92 18V56H-92V18A18 18 0 0 0-92-18Z', m, vienG(12)) + vach('M38-44V44', M.trang, 6, 'style="stroke-dasharray:10 12"') + mien('M-48-8H4L-4 42H-40Z', M.trang) + vach('M-35-6L-32 40M-22-6V40M-9-6L-12 40', m, 8) + [[-44, -16], [-28, -26], [-12, -22], [1, -12], [-30, -12], [-16, -34]].map(([a, b]) => cham(a, b, 11, '#fbe27a')).join('') + mien(Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + (i * PI) / 5, r = i % 2 ? 7 : 17; return `${i ? 'L' : 'M'}${f(64 + C(a) * r)} ${f(S(a) * r)}` }).join('') + 'Z', '#fbe27a')
  Object.assign(CANH, {
    邀: {
      lon: 4.1, dat: 892, D: 9.2,
      vai: { a: { ai: 'muctinh', x: 236, them: ['mieng -38:1.2 0.4 cuoi 1.6 cuoito 3.2 cuoi 4.4 cuoito 9.1 0', 'maHong 0.5 9'] }, b: { ai: 'muctinh', x: 800, lon: 0.94, them: ['aomau lam', 'mieng -40:1.2 1.9 hau 3.15 cuoito 9.1 0'] } },
      dien: ['0.3 a nhin b', '0.4 b nhin ta', '0.6 a mat vui 0.55', '1.6 b nhin a', '3.0 b mat sao 1.35', '3.6 a mat vui 0.8', '4.45 a mat vui 0.6', '7.4 a nhin b', '7.45 b nhin a', '7.8 a mat vui 1.3', '7.85 b mat vui 1.3'],
      sua(the, ta, vai) {
        const a = the.a, b = the.b
        const di = khoang(ta, 4.6, 7.15, 0.2), ke = muot((ta - 4.5) / 2.4)
        // Đi cạnh nhau về phía rạp: chân bước, nền trôi ngược, bạn chậm lại cho kề vai.
        vai.a.m.x = tron(236, 264, ke); vai.b.m.x = tron(800, 590, ke)
        a.nhinRot *= 0.4; b.nhinRot *= 0.4
        if (di > 0.01) [a, b].forEach((p, j) => { const q = (ta - 4.55) * 9 + j * 1.3; p.gx = tron(p.gx, 0.9, di); p.gy = tron(p.gy, -0.2, di); p.dy -= 5 * Math.abs(S(q)) * di; p.rot += 5 * di + 2 * S(q) * di; p.chan = (i, [x, y]) => { const w = q + (i % 2) * PI; return [x + 8 * C(w) * di, y - Math.max(0, -S(w)) * 9 * di] } })
        if (ta > 0.55 && ta < this.D - 0.05) { a.tay.P = { c: [14, -38], k: 0.1, dai: 1, nghi: false }; if (ta > 3.2) b.tay.T = { c: [-14, -38], k: 0.1, dai: 1, nghi: false } }
        a.rot += 4 * khoang(ta, 1.8, 3.6, 0.35) - 3 * xung(ta, 0.6, 1.1); a.q += 0.04 * xung(ta, 0.6, 1.15); a.dx += (30 * khoang(ta, 1.85, 3.7, 0.4)) / vai.a.m.s
        const vui = khoang(ta, 3.05, 4.3, 0.2); b.dy -= (58 * Math.abs(S((ta - 3.05) * 7.5)) * vui) / vai.b.m.s; b.q -= 0.05 * vui - 0.05 * xung(ta, 2.95, 3.2)
        const gat = khoang(ta, 3.35, 4.25, 0.15); b.q += 0.07 * Math.max(0, S((ta - 3.35) * 14)) * gat; b.rot -= 9 * Math.max(0, S((ta - 3.35) * 14)) * gat
        b.rot -= 5 * khoang(ta, 2.2, 3.0, 0.3)
      },
      dung(x) {
        const sau = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), tua = { a: tuaVai(x, 'a'), b: tuaVai(x, 'b') }
        return (ta, the, { hien }) => {
          const h = kep(hien), a = the.a, b = the.b, ma = x.vai.a.m, mb = x.vai.b.m
          // Cửa rạp trôi từ mép phải vào theo bước chân: mặt tiền đỏ, biển đèn, cửa mở sáng đèn.
          const ke = muot((ta - 4.5) / 2.4), troi = 640 * ke; let bg = hop(-20, 888, 1044, 1060, 0, '#cdb98f') + vach('M-20 889H1044', '#a99466', 9)
          for (let i = 0; i < 6; i++) { const X = ((((i * 250 - troi) % 1500) + 1500) % 1500) - 200; bg += vach(`M${f(X)} ${940 + (i % 2) * 44}h96`, '#a99466', 11) }
          if (ta > 4.45) {
            let rap = hop(-190, -478, 190, 0, 14, '#8f2f26') + hop(-206, -516, 206, -470, 10, M.son) + hop(-190, -452, 190, -318, 16, M.muc) + hop(-166, -432, 166, -338, 8, '#f6ecd0')
            rap += mien('M-40-418L44-385L-40-352Z', M.son) + hop(-130, -404, -70, -366, 6, M.cham) + hop(74, -404, 134, -366, 6, M.cham)
            for (let i = 0; i < 13; i++) rap += cham(-180 + i * 30, -443, 8, (Math.floor(ta * 5) + i) % 2 ? '#fbe27a' : M.trang) + cham(-180 + i * 30, -327, 8, (Math.floor(ta * 5) + i) % 2 ? M.trang : '#fbe27a')
            rap += hop(-126, -282, 126, 0, 8, '#4a1f1a') + hop(-108, -266, 108, 0, 4, '#f6d98a') + mien('M-108-266H-52Q-60-130-100 0H-108Z', M.son) + mien('M108-266H52Q60-130 100 0H108Z', M.son) + vach('M-176-282H-140M140-282H176', '#fbe27a', 14)
            bg += `<g transform="translate(${f(1434 - troi)} 889)">${rap}</g>`
          }
          sau.setAttribute('opacity', f(h * 100) / 100); viet(sau, bg)
          // Hai tấm vé: giấu sau lưng, chìa ra, đưa một tấm sang bạn.
          let s = ''
          const ra = nay((ta - 1.0) / 0.45), dua = muot((ta - 2.0) / 0.55), nhan = muot((ta - 3.55) / 0.35), di = muot((ta - 4.55) / 0.5)
          if (ra > 0.01) {
            const A = ma.raSan(a, [22, -44]), B = mb.raSan(b, [-22, -42])
            const k = kep(ra)
            const V1 = [tron(tron(A[0] - 120, A[0] + 108, k), A[0] + 92, di), tron(tron(640, 560, k), 524, di) - 70 * S(k * PI)] // vé a giữ
            const gan = [A[0] + 150, 598], cua = [B[0] - 96, 610], giu = [B[0] - 85, 694]
            const V2 = ta < 2 ? [V1[0] + 34, V1[1] - 26] : [tron(tron(tron(V1[0] + 34, gan[0] + 62, dua), cua[0], nhan), giu[0], di), tron(tron(tron(V1[1] - 26, gan[1], dua), cua[1], nhan), giu[1], di)]
            const ve1 = (V, g, k) => `<g transform="translate(${f(V[0])} ${f(V[1])}) rotate(${f(g)}) scale(${f(k * (88 - 12 * di)) / 100})">${ve()}</g>`
            const cam1 = ta < 3.6, T2 = nhan < 0.5 ? [V2[0] - 62, V2[1] + 34] : [V2[0] + 62, V2[1] + 34]
            const giu1 = [V1[0] - 56, V1[1] + 30]
            const P1 = ta < 2 || nhan >= 0.5 ? giu1 : [tron(giu1[0], V2[0] - 66, dua), tron(giu1[1], V2[1] + 30, dua)]
            const oa = tua.a(a, qua([A, [(A[0] + P1[0]) / 2, Math.max(A[1], P1[1]) + 46], P1, [P1[0] + 26, P1[1] - 16]]), { k, w: [25, 14] })
            const kb = muot((ta - 3.2) / 0.4), Bm = [V2[0] + 56, V2[1] + 30]
            const ob = tua.b(b, kb > 0 ? qua([B, [(B[0] + Bm[0]) / 2, Math.max(B[1], Bm[1]) + 46], Bm, [Bm[0] - 26, Bm[1] - 14]]) : null, { k: kb, w: [24, 13] })
            const v1 = ve1(V1, -9 + 3 * S(ta * 6) * di, k), v2 = ve1(V2, tron(10, -4, dua) + 3 * S(ta * 6 + 2) * di, k)
            s += (ta < 2.2 ? v2 + v1 : v1 + v2) + deLen(oa, 0.76) + deLen(ob, 0.76)
            s += toe(V2[0], V2[1], (ta - 3.6) / 0.4, { n: 8, r: 110, d: 46 })
          } else tua.a(a, null), tua.b(b, null)
          // Lời rủ: hai con ngồi cạnh nhau xem phim, kèm dấu hỏi.
          const bong = Math.min(nay((ta - 2.05) / 0.4), muot((4.35 - ta) / 0.3))
          if (bong > 0.01) {
            const muc = (X, m) => `<g transform="translate(${X} 40)">${mien(outline([[0, -92], [28, -58], [22, -46], [30, 4], [-30, 4], [-22, -46], [-28, -58]]), M.muc)}${cham(-9, -36, 6.5, M.trang)}${cham(9, -36, 6.5, M.trang)}${m ? mien('M-27-14H27L30 4H-30Z', m) : ''}</g>`
            const trong = muc(-102, 0) + muc(-28, M.lam) + hop(-150, 30, 20, 62, 10, M.son) + vach('M88-44Q88-68 112-68T136-44Q136-30 120-20T112 6', M.son, 17) + cham(112, 36, 11, M.son)
            s += bongThoai(470, 196, 320, 420, bong, trong, { rong: 390, cao: 210, t: ta })
          }
          viet(tr, `<g opacity="${f(h * 100) / 100}">${s}</g>`)
        }
      },
    },
  })

  /* ================= 迎: đón bạn ở sân bay ================= */
  Object.assign(CANH, {
    迎: {
      lon: 4.1, dat: 890, D: 9.2,
      vai: {
        ban: { ai: 'muctinh', x: 800, lon: 0.9, rieng: 1, them: ['aomau luc', 'mieng -40:1.2 2.6 cuoi 4.6 cuoito 9.1 0'] },
        vali: { ai: 'vali', x: 850, lon: 0.68, rieng: 1 },
        muc: { ai: 'muctinh', x: 190, them: ['aomau cam', 'mieng -38:1.2 2.4 ha 3 cuoito 9.1 0', 'maHong 4.6 9'] },
      },
      dien: ['0.4 muc nhin phai', '1.15 muc nhin xuong', '1.7 muc nhin phai', '2.35 muc mat sao 0.8', '2.7 ban nhin muc', '2.9 vali nhin trai', '4.2 ban mat tron 0.55', '4.8 ban mat vui 4', '4.4 muc mat vui 1.2', '6.3 muc mat vui 3', '5.2 vali mat vui 3.8', '2.55 vali mat tron 0.5'],
      sua(the, ta, vai) {
        const p = the.muc, b = the.ban, v = the.vali
        // Nhón chân ngóng.
        const ngong = khoang(ta, 0.45, 2.3, 0.3), nhon = Math.max(0, S((ta - 0.45) * 7)) * ngong
        p.q -= 0.09 * nhon; p.dy -= (26 * nhon) / vai.muc.m.s
        if (ta > 0.2 && ta < this.D - 0.05) { giauTay(p); if (ta > 4.4) b.tay.T = { c: [-14, -38], k: 0.1, dai: 1, nghi: false }; const giang = muot((ta - 4.6) / 0.4); if (giang > 0) p.tay.T = phaTay(p.tay.T, { c: [-58, -84 + 6 * S(ta * 9)], k: 0.8, dai: 60, tr: 1 }, giang) }
        buoc(vai, the, 'muc', ta, [[2.8, 190], [3.95, 386]], { nhanh: 1 })
        buoc(vai, the, 'ban', ta, [[2.3, 820], [3.3, 664]]); b.hien = ta > 2.28 && ta < this.D - 0.08 ? 1 : 0
        const vm = vai.vali.m; vm.x = tron(880, 868, muot((ta - 2.45) / 1)); v.hien = ta > 2.45 && ta < this.D - 0.08 ? 1 : 0; v.nhinRot *= 0.3; v.dat = 1; nin(vm, v, ta, this.D, 0); v.rot += 4 * xung(ta, 2.6, 3.4) - 5 * xung(ta, 4.9, 5.4) + 5 * xung(ta, 5.4, 5.9)
        // Bạn vẫy khi vừa ra cửa.
        const vay = khoang(ta, 2.45, 3.8, 0.25); b.tay.P = phaTay(b.tay.P, { c: [52 + 8 * S(ta * 13), -84], k: 0.7, dai: 58, tr: 1 }, vay); b.rot += 3 * S(ta * 13) * vay * 0.5
        const om = muot((ta - 4.55) / 0.4), nhun = khoang(ta, 4.8, 8.8, 0.3)
        p.rot += 3 * om - 3 * S(ta * 5.4) * nhun; b.rot -= 2 * om + 3 * S(ta * 5.4) * nhun; p.nhinRot *= 0.4; b.nhinRot *= 0.4
        p.dy -= (10 * Math.abs(S(ta * 5.4)) * nhun) / vai.muc.m.s; b.dy -= (16 * Math.abs(S(ta * 5.4 + 0.5)) * nhun + 40 * xung(ta, 4.4, 4.9)) / vai.ban.m.s
      },
      dung(x) {
        const sau = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), tua = { hoa: tuaVai(x, 'muc'), om: tuaVai(x, 'muc'), ban: tuaVai(x, 'ban') }, D = this.D
        const bo = () => mien(goc([[-62, -96, 14], [62, -96, 14], [10, 66, 8], [-10, 66, 8]]), '#f3e1b8', vienG(10))
          + [[-44, -108, M.hong], [0, -138, M.son], [44, -110, M.nghe], [-18, -96, M.trang], [24, -86, M.hong]].map(([a, b, m]) => `<g transform="translate(${a} ${b})">${[0, 72, 144, 216, 288].map((g) => { const r = (g * PI) / 180; return cham(f(C(r) * 17), f(S(r) * 17), 16, m) }).join('')}${cham(0, 0, 12, m === M.nghe ? M.cam : M.nghe)}</g>`).join('')
          + mien('M-58-78Q0-56 58-78L18 40H-18Z', '#f3e1b8') + mien('M-30 2L0 14L30 2L30 28L0 16L-30 28Z', M.son)
        const dong = (X, Y) => `${hop(X - 34, Y - 12, X + 34, Y + 12, 8, '#59606c')}${cham(X, Y, 30, M.trang, `stroke="#59606c" stroke-width="10"`)}${vach(`M${X} ${Y}V${Y - 17}M${X} ${Y}L${X + 13} ${Y + 6}`, M.muc, 6)}`
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc, b = the.ban, ma = x.vai.muc.m, mb = x.vai.ban.m
          // Sân bay: tường, ô kính có máy bay, cửa kính trượt.
          let s = hop(-20, 886, 1044, 1060, 0, '#b9b4a8') + vach('M-20 887H1044', '#8f8a80', 9)
          s += hop(46, 118, 570, 396, 22, '#a9d0e4', `stroke="#59606c" stroke-width="18"`)
          const bx = tron(150, 430, kep(ta / D))
          s += `<g transform="translate(${f(bx)} ${f(250 - 40 * kep(ta / D))}) rotate(-8)">${mien('M-30-6L-64-52H-40L16-10Z', '#5a8fb8')}${mien('M-92-14Q-96-40-78-48L-60-18H56Q92-12 92 4Q90 20 56 20H-66Q-88 14-92-14Z', M.trang)}${mien('M-92-14L-112-56H-90L-60-18Z', M.son)}${mien('M-4 6L-44 64H-18L36 8Z', '#5a8fb8')}${[-36, -12, 12, 36].map((a) => cham(a, -2, 7, '#5a8fb8')).join('')}</g>`
          s += vach('M308 118V396', '#59606c', 10)
          // Cửa trượt.
          const mo = muot((ta - 2.15) / 0.45)
          s += hop(642, 196, 1012, 890, 8, '#59606c') + hop(668, 226, 986, 890, 2, '#f4e7c6') + vach('M668 800H986', '#d8c79c', 9)
          s += hop(642, 124, 1012, 196, 10, '#3f5a78') + mien('M760 160L800 136V150H860V170H800V184Z', '#fbe27a')
          // Hai cánh kính: cánh trái lùi sau khung trái, cánh phải sang phải. Mở xong thì nằm sau người.
          let t = ''
          const canh = (x0, x1) => (x1 - x0 < 6 ? '' : `${hop(x0, 226, x1, 888, 3, '#a9d0e4', `opacity="0.82" stroke="#59606c" stroke-width="9"`)}${vach(`M${f(x0 + (x1 - x0) * 0.28)} ${420}l${f((x1 - x0) * 0.3)}-70`, M.trang, 11)}`)
          const kinh = canh(668, tron(827, 676, mo)) + canh(tron(827, 978, mo), 986) + hop(642, 196, 668, 890, 3, '#59606c') + hop(986, 196, 1012, 890, 3, '#59606c')
          if (ta < 2.62) t += kinh
          viet(sau, `<g opacity="${f(h * 100) / 100}">${s}${ta < 2.62 ? '' : kinh}</g>`)
          // Đồng hồ đeo tay lúc đang đợi.
          const xem = khoang(ta, 0.95, 1.85, 0.25)
          if (xem > 0) { const A = ma.raSan(p, [-22, -42]), Q = [A, [A[0] - 46, A[1] + 26], [A[0] - 40, A[1] - 40], [tron(A[0], A[0] + 26, 1), A[1] - 58]]; const o = tua.om(p, qua(Q), { k: xem, w: [25, 13] }); if (xem > 0.85 && o) t += `<g opacity="${f((xem - 0.85) / 0.15)}">${dong(f(Q[2][0] + 16), f(Q[2][1] - 20))}</g>` }
          // Bó hoa: ôm bên mình, rồi trao sang tay bạn.
          const trao = muot((ta - 3.05) / 0.55), nhan = muot((ta - 4.4) / 0.35)
          const A = ma.raSan(p, [22, -42]), B = mb.raSan(b, [-22, -40])
          const giu = ma.raSan(p, [54, -38]), giua = [(A[0] + B[0]) / 2 - 6, 520], cua = [(A[0] + B[0]) / 2, 392]
          const H = [tron(tron(giu[0], giua[0], trao), cua[0], nhan), tron(tron(giu[1], giua[1], trao), cua[1], nhan)]
          const om = muot((ta - 4.55) / 0.4)
          const P1 = [tron(H[0] - 10, B[0] + 196, muot((om - 0.4) / 0.6)), tron(H[1] + 34, 838, muot(om * 2.2))]
          const o1 = tua.hoa(p, ta > 0.2 ? qua([A, [(A[0] + P1[0]) / 2, Math.max(A[1], P1[1]) + 44 - 44 * om], P1, [P1[0] + 22, P1[1] - 26]]) : null, { k: muot((ta - 0.2) / 0.3), w: [27, 14] })
          if (ta > 4.4) { const kb = muot((ta - 4.4) / 0.35), G = [H[0] - 6, H[1] + 34]; var o2 = tua.ban(b, qua([B, [G[0] + 26, (B[1] + G[1]) / 2 + 40], [G[0] + 4, G[1] + 40], [G[0] + 12, G[1] - 10]]), { k: kb, w: [25, 13] }) } else tua.ban(b, null)
          if (xem <= 0) tua.om(p, null)
          t += `<g transform="translate(${f(H[0])} ${f(H[1])}) rotate(${f(tron(14, -8, nhan) + 3 * S(ta * 5.4))})">${bo()}</g>` + deLen(o1, om > 0.5 ? 0.3 : 0.7) + deLen(o2, 0.68)
          t += vetGio(120, 690, 130, 190, ta, khoang(ta, 2.95, 3.9, 0.2), { n: 4 }) + toe(H[0], H[1] - 70, (ta - 4.4) / 0.45, { n: 10, r: 80, d: 70 })
          viet(tr, `<g opacity="${f(h * 100) / 100}">${t}</g>`)
        }
      },
    },
  })

  /* ================= 敬: học trò cúi dâng chén trà cho thầy ================= */
  Object.assign(CANH, {
    敬: {
      lon: 4.1, dat: 888, D: 9.4,
      vai: { thay: { ai: 'supu', x: 800, y: 852, lon: 0.98, the: { T: 'ep', P: 'ep' }, them: ['mieng -40:1 0.5 0'] }, tro: { ai: 'muctinh', x: 190, lon: 0.9, them: ['aomau cam', 'mieng -38:1.1 5.6 cuoi 9.3 0'] } },
      dien: ['0.4 thay nhin tro', '0.5 tro nhin thay', '2.9 thay mat ngu 0.55', '3.5 thay gat', '3.6 thay mat vui 0.9', '4.95 thay mat ngu 0.6', '5.65 thay mat vui 2.6', '6.6 tro mat vui 2.4'],
      sua(the, ta, vai) {
        const p = the.tro, q = the.thay
        if (ta > 0.2 && ta < 4.8) giauTay(p); if (ta > 3.75 && ta < this.D - 0.05) q.tay.T = { c: [-14, -38], k: 0.1, dai: 1, nghi: false }; if (ta > 5.75 && ta < this.D - 0.05) q.tay.P = { c: [14, -38], k: 0.1, dai: 1, nghi: false }
        buoc(vai, the, 'tro', ta, [[0.45, 176], [1.6, 262]], { dai: 17 })
        const cui = muot((ta - 1.75) / 0.75) * (1 - muot((ta - 4.9) / 0.6)) + 0.9 * muot((ta - 5.6) / 0.6) * (1 - muot((ta - 7.0) / 0.6))
        p.nhinRot *= 0.3 * (1 - kep(cui)); p.rot += 31 * cui; p.q += 0.05 * cui; p.dx -= (26 * cui) / vai.tro.m.s; giuChan(p)
        if (cui > 0.45 && !p.mat) p.mat = 'ngu'
        q.nhinRot *= 0.35; q.dat = 0; q.rot -= 6 * khoang(ta, 3.55, 5.0, 0.35) + 5 * khoang(ta, 5.9, 8.9, 0.4); q.chan = (i, [x, y]) => [x * 1.05, y - 2]
        q.q += 0.012 * S(ta * 6) * khoang(ta, 6.3, 8.6, 0.3)
      },
      dung(x) {
        const sau = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), tua = { a: tuaVai(x, 'tro'), b: tuaVai(x, 'tro'), t: tuaVai(x, 'thay'), x: tuaVai(x, 'thay') }, v = x.vai.thay
        const kiem = v.m.mon.find((q) => q.lop === 'cam'); if (kiem) kiem.sang = () => 0
        const chen = (k, t) => `${k > 0.01 ? `<g opacity="${f(k * 100) / 100}">${vach(`M-14-50q-13-18 0-36t0-36M18-48q-13-16 0-32t0-30`, M.trang, 9)}</g>` : ''}${mien('M-46-30H46L36 16Q34 30 18 30H-18Q-34 30-36 16Z', M.ngoc, vienG(12))}${hop(-42, -34, 42, -22, 5, '#c9973b')}${vach('M-37-2H37', M.trang, 9)}${hop(-24, 28, 24, 40, 4, M.trang)}`
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.tro, q = the.thay, m = x.vai.tro.m, mt = v.m
          // Ghế của thầy và bình phong phía sau.
          let s = hop(-20, 884, 1044, 1060, 0, '#cdb98f') + vach('M-20 885H1044', '#a99466', 9)
          s += '<g transform="translate(32 0)">' + hop(600, 330, 952, 700, 40, '#8f5230') + hop(628, 358, 924, 672, 24, '#b5473a') + cham(776, 444, 62, '#e6b23a') + cham(776, 444, 42, '#b5473a') + hop(584, 794, 966, 852, 18, '#7d4f28') + hop(610, 846, 646, 888, 6, '#6b3a1e') + hop(904, 846, 940, 888, 6, '#6b3a1e') + hop(580, 776, 970, 808, 14, '#a8673a') + '</g>'
          viet(sau, `<g opacity="${f(h * 100) / 100}">${s}</g>`)
          let t = ''
          // Chén trà: trò bưng tới, dâng cao, thầy nhận, uống, giữ trên tua.
          const dang = muot((ta - 1.95) / 0.75), nhan = muot((ta - 4.0) / 0.5), uong = muot((ta - 4.55) / 0.4) * (1 - muot((ta - 5.25) / 0.35)), ha = muot((ta - 5.4) / 0.5)
          const M0 = m.raSan(p, [62, -34]), M1 = [560, 500], C0 = [tron(M0[0], M1[0], dang), tron(M0[1], M1[1], dang)]
          const mieng = mt.raSan(q, [-14, -34]), cho = [634, 640]
          const T1 = [tron(M1[0] + 26, mieng[0] - 40, muot((ta - 4.5) / 0.45)), tron(M1[1], mieng[1] + 12, muot((ta - 4.5) / 0.45))]
          const cup = ta < 4.0 ? C0 : [tron(tron(C0[0], T1[0], nhan), cho[0] - 30, ha), tron(tron(C0[1], T1[1], nhan), cho[1], ha)]
          // Hai tua của trò: một tua phía sau vòng lên, một tua phía trước.
          const k = muot((ta - 0.2) / 0.3) * (1 - muot((ta - 4.45) / 0.35)), ve = muot((ta - 4.45) / 0.35)
          const A = m.raSan(p, [23, -34]), B = m.raSan(p, [21, -56]), G1 = [C0[0] + 30, C0[1] + 50], G2 = [C0[0] - 34, C0[1] + 44]
          // Cả hai tua đưa ra phía trước, võng dưới đáy chén: một trong một ngoài, không vắt qua đầu.
          const vong = (V, G, sau, d) => qua([V, [tron(V[0], G[0], 0.5), Math.max(V[1], G[1]) + sau], [G[0] - 12, G[1] + 12], [G[0] + d, G[1] - 4]])
          const o1 = tua.a(p, vong(A, [C0[0] + 6, C0[1] + 58], tron(34, 26, dang), 48), { k, w: [23, 13] })
          const o2 = tua.b(p, vong(B, [C0[0] - 40, C0[1] + 34], tron(26, -6, dang), 26), { k: k * dang, w: [21, 12] })
          // Tua thầy: nhận chén rồi xoa đầu trò.
          const xoa = muot((ta - 5.95) / 0.55), giuChen = muot((ta - 3.75) / 0.35)
          let o3 = null
          const vai3 = mt.raSan(q, [-25, -46])
          if (giuChen > 0) { const G = [cup[0] + 42, cup[1] + 26]; o3 = tua.t(q, qua([vai3, [(vai3[0] + G[0]) / 2, Math.max(vai3[1], G[1]) + 44], G, [G[0] - 26, G[1] - 18]]), { k: giuChen, w: [26, 13] }) } else tua.t(q, null)
          t += (k > 0.9 ? deLen(o1, 0.72) + (dang > 0.9 ? deLen(o2, 0.8) : '') : '') + (giuChen > 0.9 ? deLen(o3, 0.7) : '') + `<g transform="translate(${f(cup[0])} ${f(cup[1])}) rotate(${f(-32 * uong)}) scale(1.22)">${chen(1 - uong, ta)}</g>`
          // Vuốt râu bằng tua phải, rồi đưa tua ấy sang xoa đầu.
          const vuot = khoang(ta, 2.75, 3.75, 0.3)
          if (vuot > 0) { const y = -28 + 16 * Math.abs(S((ta - 2.75) * 4.2)); toi(x.vai, the, 'thay', 'P', mt.raSan(q, [12, y]), vuot) }
          if (ta >= 5.7) { const dau = m.raSan(p, [-4, -126]); const G = [dau[0] + 26 + 26 * S((ta - 6.4) * 7) * khoang(ta, 6.4, 8.4, 0.2), dau[1] - 18], V = mt.raSan(q, [-18, -82]); const o = tua.x(q, qua([V, [(V[0] + G[0]) / 2 + 20, Math.min(V[1], G[1]) - 44], [G[0] - 14, G[1] + 6]]), { k: xoa, w: [25, 15] }); t += deLen(o, 0.62) } else tua.x(q, null)
          viet(tr, `<g opacity="${f(h * 100) / 100}">${t}</g>`)
        }
      },
    },
  })
}
