/* ĐỘNG TỪ · Mua bán, cho nhận: 买 卖 购 售 付 借 贷 欠 挣 给 送 赠 献 骗   (giao-viec-11.md, V21)
   Khung chung: hai bên và một món đồ đi từ bên này sang bên kia. Con làm động từ nháy đỏ, mũi tên đỏ theo món đồ, nên đồ vật ở đây không món nào sơn đỏ.
   Dùng chung được: DO_CANH.muaBan = { hinh, doVat, deTay, kem }, NHAN_VAT.nganhang, heodat, vuatim. */
{
  const M = MAU_SAC, { goc, theo } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, datChan } = DO_CANH.tien, { khoa } = DO_CANH.may
  const { toe, muiTenTheo, bongThoai, nhayNguoi, buoc, so, tayTo } = DO_CANH.dt
  const DAT = '#d6c6a0', GO = '#a8703c', GO_DAM = '#7d4f28', GO_SANG = '#c48f56', VANG = '#e6b23a', VANG_DAM = '#b57c1f', VIEN = vienGiay(9)
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const cung = (A, B, u, h = 0) => [tron(A[0], B[0], u), tron(A[1], B[1], u) - 4 * h * u * (1 - u)]
  /** Đi qua các mốc [giây, [x, y]], mỗi quãng một nhịp êm. */
  const di = (t, K) => khoa(t, K)
  const phong = (ta, a, b, d = 0.35) => Math.min(nay((ta - a) / d), muot((b - ta) / 0.3))
  const doMau = (s, D) => { for (const k in D) s = s.replaceAll(k, D[k]); return s }
  /** Một món đồ dựng sẵn một lần, mỗi khung hình chỉ đổi chỗ: dat(X, Y, cỡ, góc, cỡ dọc). */
  const doVat = (cha, ve = '') => { const g = el(cha, 'g'); g.innerHTML = ve; g.dat = (X, Y, k = 1, r = 0, ky = k) => { const co = k > 0.01 && ky > 0.01; g.style.display = co ? '' : 'none'; if (co) g.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(r)}) scale(${k.toFixed(3)} ${ky.toFixed(3)})`) }; return g }
  /** Hình một nhân vật đồ vật đã có, không mắt, chân ở (0, 0). doi: { màu cũ: màu mới }. */
  const hinh = (ten, doi = {}) => { const d = NHAN_VAT[ten], q = d.mon('mau').filter((o) => !o.song && o.lop !== 'mat'), id = maId('mb'), lop = (n) => q.filter((o) => o.lop === n).map((o) => o.ve).join(''); return doMau(`${lop('sau')}${mien(d.than.D, d.mau.mau ?? d.mau, vienGiay(5))}<clipPath id="${id}"><path d="${d.than.D}"/></clipPath><g clip-path="url(#${id})">${lop('ao')}</g>${lop('than')}`, doi) }
  /** Vẽ lại hai tay của một vai lên trên món đồ đang ôm. do1: hàm nhấp nháy đang dùng cho con ấy. Trả về (ta, the, D, k). */
  const deTay = (x, ten, do1, cha = x.truoc, tays = 'TP') => {
    const m = x.vai[ten].m, g = el(cha, 'g', { 'stroke-linejoin': 'round' }); for (const t of tays) { const h = '#' + m.tay[t].da.id; el(g, 'use', { href: h, stroke: 'var(--giay)', 'stroke-width': f(9 / m.s) }); el(g, 'use', { href: h }) }
    return (ta, the, D, k = 1) => { g.style.display = k > 0.5 ? '' : 'none'; if (k <= 0.5) return; theo(g, m, the[ten], ta, D); const d = do1?.(ta) ?? 0; g.style.setProperty('--muc', d > 0.01 ? `color-mix(in srgb, ${M.son} ${Math.round(d * 100)}%, ${M.muc})` : M.muc) }
  }
  /** Mặt đất dâng lên từ đáy khung. */
  const matDat = (x, y = 800, mau = DAT) => { const e = el(x.sau, 'path', { d: `M-40 ${y}Q512 ${y - 8} 1064 ${y + 2}V1080H-40Z`, fill: mau }); return (h) => e.setAttribute('transform', `translate(0 ${f((1060 - y) * (1 - kep(h)))})`) }
  /** Mũi tên đỏ to, dài L, cỡ 1,4 lần loại thường. */
  const muiTo = (x, y, g, L, k) => DO_CANH.muiTen(x, y, g, L / 1.4, 1.4 * k)
  const tayNhay = (p, t, c, u, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.8, ...o }, u) }

  /* ---------- Vài món nhỏ ---------- */
  const xu = () => cham(0, 0, 40, VANG, VIEN) + `<circle r="31" fill="none" stroke="${VANG_DAM}" stroke-width="4"/>` + mien('M-9-12L2-19H8V19H-3V-7L-9-4Z', VANG_DAM, `stroke="${VANG_DAM}" stroke-width="2" stroke-linejoin="round"`) + vach('M-24-20Q-18-28-9-31', '#f7dc8c', 5)
  /** Cây kem ốc quế, gốc ở chỗ tay cầm. an 0…1: đã ăn tới đâu, phia1: ăn từ bên nào. */
  const kem = (mau, sang, dam, an = 0, phia1 = 1) => {
    const n = 26, P = Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, g = Math.atan2(S(a + PI / 2 - phia1 * 0.75), C(a + PI / 2 - phia1 * 0.75)), r = 50 * (1 - 0.72 * an * Math.exp(-((g / 1.25) ** 2)) * (1 + 0.1 * S(a * 9) * kep(an * 3))); return [C(a) * r, -66 + S(a) * r + 8 * an, 1] })
    return mien('M-37-36Q0-28 37-36L7 62Q0 72-7 62Z', '#d9a05a', VIEN) + vach('M-25-14L13 38M-8-31L22 12M25-14L-13 38M8-31L-22 12', '#b97e3a', 4) + mien(outline(P), mau, VIEN) + mien('M-43-46C-40-34-31-42-26-34C-20-26-12-36-4-32C4-24 12-36 20-34C28-28 34-36 43-46Q0-38-43-46Z', dam) + (an < 0.25 ? vach('M-30-84Q-24-98-10-103', sang, 7) : '')
  }

  Object.assign(DO_THEM, {
    /** Áo thun trơn không hở cổ: con mặc áo nháy đỏ thì không còn mảng cổ đen trông như cái miệng. */
    aoban: (k, mau = 'ngoc') => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-45, M[mau]) }],
    /** Mũ chóp sinh nhật. */
    muchop: () => [{ lop: 'truoc', thu: 1, goc: [0, -104], lac: 0.6, vien: 1, ve: mien('M-23-101L1-152L24-102Q0-94-23-101Z', M.lam, `stroke="${M.lam}" stroke-width="3" stroke-linejoin="round"`) + vach('M-15-117L17-111M-7-133L9-129', M.trang, 4) + cham(1, -154, 6.5, M.nghe) }],
  })

  /* ================= 买 卖: một sạp dưa, một cuộc mua bán. Con nháy đỏ là con mở lời trước, mũi tên chỉ thứ nó nhận về ================= */
  const XB = 330, XK = 800, QUAY = 668, CHONG = [170, QUAY - 158], TRAO = [592, 610], HOP_TIEN = [512, QUAY]
  const mai = () => { const x0 = 46, x1 = 604, n = 8, w = (x1 - x0) / n; return Array.from({ length: n }, (_, i) => { const a = x0 + i * w, b = a + w, k = (v) => 325 + (v - 325) * 0.88; return mien(`M${f(k(a))} 78L${f(k(b))} 78L${f(b)} 190V206Q${f(b)} 238 ${f(a + w / 2)} 238Q${f(a)} 238 ${f(a)} 206V190Z`, i % 2 ? M.trang : M.ngoc) }).join('') }
  const sapSau = () => mien('M78 200H572V700H78Z', '#efdcb4') + vach('M76 200V850M574 200V850', GO_DAM, 24)
  const sapTruoc = () => hop(56, QUAY, 594, QUAY + 34, 9, GO_SANG) + hop(70, QUAY + 34, 580, 868, 6, GO) + vach('M196 724V846M325 724V846M454 724V846', GO_DAM, 7)
  const hopTien = () => hop(-62, -74, 62, 0, 10, M.cham, VIEN) + hop(-62, -74, 62, -52, 8, M.chamDam) + hop(-24, -68, 24, -59, 4, M.muc) + cham(0, -26, 15, VANG)
  const sapDua = (ban) => {
    // Hai lượt trao, mỗi lượt giống hệt nhau từng nhịp, chỉ đổi thứ tự: mua thì đưa tiền trước, bán thì đưa dưa trước.
    const T0 = ban ? 3.75 : 1.5, D0 = ban ? 1.85 : 3.1, toi = ban ? 'ban' : 'khach', kia = ban ? 'khach' : 'ban', D = 8.8, NH = [1.2, 5.7], MT = ban ? T0 + 0.45 : D0 + 0.45
    const dua = (t) => di(t, [[D0 + 0.25, CHONG], [D0 + 0.62, [CHONG[0] + 60, QUAY - 14]], [D0 + 1.05, [440, QUAY - 20]], [D0 + 1.4, TRAO], [D0 + 1.6, TRAO], [D0 + 2.05, [XK - 6, 800]]])
    const tien = (t) => { const a = di(t, [[T0, [XK - 136, 792]], [T0 + 0.45, [TRAO[0] + 24, 600]], [T0 + 0.75, [TRAO[0] + 24, 600]], [T0 + 1.15, [HOP_TIEN[0], QUAY - 156]]]); return t > T0 + 1.2 ? [a[0], a[1] + 116 * kep((t - T0 - 1.2) / 0.22) ** 2] : a }
    return {
      lon: 4.4, dat: 884, D, T0, D0, vai: { ban: { ai: 'muctinh', x: XB, y: 742, them: ['aoban'] }, khach: { ai: 'muctinh', x: XK } },
      dien: [`0.45 ${toi} nhin ${kia}`, `0.95 ${kia} nhin ${toi}`, `1.0 ${kia} nhun`, `${D0 + 0.15} ban nhin trai`, `${D0 + 0.9} ban nhin khach`, `${D0 + 1} khach nhin ban`, `${D0 + 1.75} khach nhin xuong`, `${T0 + 0.9} ban nhin xuong`, `${T0 + 1.55} ban nhin khach`, `${D0 + 2.15} khach mat vui 1.1`, `${T0 + 1.5} ban mat vui 1`,
        `6.5 khach nhin ta`, `6.6 ban nhin ta`, `6.75 ${toi} mat vui 1.7`, `6.75 ${toi} nhay 2 ${ban ? 6 : 16}`, `7.2 ${kia} mat vui 1`],
      sua(the, ta, vai) {
        const b = the.ban, k = the.khach, [dx, dy] = dua(ta), [tx, ty] = tien(ta)
        const moi = khoang(ta, 0.55, ban ? 1.8 : 1.45, 0.22) // con mở lời: khách chỉ vào dưa, người bán vẫy tay rao
        if (ban) { tayNhay(b, 'P', [50 + 9 * S(ta * 13), -92], moi, { dai: 58 }); b.q += 0.05 * Math.max(0, S(ta * 13)) * moi } else tayToi(vai, the, 'khach', 'T', [632 - 14 * S(kep((ta - 0.8) / 0.5) * 2 * PI), 520], moi, { k: 0.5, chi: 1 })
        // Đưa tiền.
        tayToi(vai, the, 'khach', 'T', [tx + 22, ty + 22], khoang(ta, T0 - 0.3, T0 + 1.05, 0.25), { k: 0.6 }); k.rot -= 5 * khoang(ta, T0 + 0.1, T0 + 1, 0.3); tayToi(vai, the, 'ban', 'P', [tx - 22, ty + 20], khoang(ta, T0 + 0.35, T0 + 1.6, 0.25), { k: 0.6, tr: 1 })
        // Trao dưa: người bán nhấc khỏi chồng, bưng ngang quầy, khách đỡ lấy ôm vào bụng.
        tayToi(vai, the, 'ban', 'T', [dx - 52, dy + 28], khoang(ta, D0, D0 + 1.12, 0.22), { k: 0.6, tr: 1 }); tayToi(vai, the, 'ban', 'P', [dx + 34, dy + 48], khoang(ta, D0 + 0.55, D0 + 1.8, 0.25), { k: 0.6, tr: 1 }); b.rot += 5 * khoang(ta, D0 + 0.95, D0 + 1.8, 0.3) - 5 * khoang(ta, D0, D0 + 0.7, 0.25)
        const om = len(ta, D0 + 1.1, 0.3) * (1 - len(ta, D - 0.45, 0.35)); tayToi(vai, the, 'khach', 'T', [dx - 56, dy + 24], om, { k: 0.9, tr: 1 }); tayToi(vai, the, 'khach', 'P', [dx + 56, dy + 26], om * len(ta, D0 + 1.65, 0.3), { k: 0.9, tr: 1 }); k.rot -= 5 * khoang(ta, D0 + 1, D0 + 1.75, 0.3); k.q += 0.07 * rung(ta, D0 + 2.05, 18, 6)
        b.q += 0.07 * rung(ta, T0 + 1.42, 18, 6); if (ban) { const vo = len(ta, 6.1, 0.35) * (1 - len(ta, D - 0.5, 0.35)); tayToi(vai, the, 'ban', 'P', [HOP_TIEN[0] - 30, QUAY - 84 - 10 * Math.max(0, S(ta * 12)) * khoang(ta, 6.4, 7.4, 0.1)], vo, { k: 0.8, tr: 1 }) }
        this.om = [k.dx * vai.khach.m.s, k.dy * vai.khach.m.s]
      },
      dung(x) {
        const dat = matDat(x, 806), sau = doVat(x.sau, sapSau() + mai()), qt = el(null, 'g'); x.vai.ban.m.g.after(qt); const quay = doVat(qt, sapTruoc()), H = hinh('duahau'), qua = `<g transform="translate(0 60) scale(1.18)">${H}</g>`
        const c1 = doVat(qt, qua), c2 = doVat(qt, qua), hopT = doVat(qt, hopTien()), xu1 = doVat(qt, xu()), xu0 = doVat(x.truoc, xu()), hopTr = doVat(qt, hop(-62, -52, 62, 0, 10, M.cham) + cham(0, -26, 15, VANG)), nd = nhayNguoi(x, toi, ...NH), sang = nhapDo(...NH), d1 = doVat(x.truoc, qua), g = el(x.truoc, 'g'), tk = deTay(x, 'khach', ban ? null : sang), tb = deTay(x, 'ban', ban ? sang : null, x.truoc, 'P'), tb1 = deTay(x, 'ban', ban ? sang : null, x.truoc, 'T')
        const lat = `<g transform="translate(0 34) scale(1.05)">${hinh('duahau')}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien); dat(h); nd(ta); sau.dat(0, 900 * (1 - hien), 1, 0, Math.max(0.02, hien)); quay.dat(0, 868 * (1 - hien), 1, 0, Math.max(0.02, hien)); c1.dat(112, QUAY - 58, hien); c2.dat(230, QUAY - 58, hien, 14)
          const nh = 0.12 * rung(ta, T0 + 1.42, 20, 6); hopT.dat(HOP_TIEN[0], HOP_TIEN[1], hien * (1 + nh), 0, hien * (1 - nh)); hopTr.dat(HOP_TIEN[0], HOP_TIEN[1], hien * (1 + nh), 0, hien * (1 - nh))
          const [X, Y] = dua(ta), o = len(ta, D0 + 1.8, 0.25); d1.dat(X + this.om[0] * o, Y + this.om[1] * o, hien, 14 * khoang(ta, D0 + 0.3, D0 + 1.2, 0.3) + the.khach.rot * o)
          const [a, b] = tien(ta); const sauQ = ta > T0 + 1.15; xu1.dat(a, b, sauQ && ta < T0 + 1.43 ? hien : 0); xu0.dat(a, b, sauQ ? 0 : hien * nay((ta - T0 + 0.3) / 0.3)); tk(ta, the, D, ta > D0 + 1.25 && ta < D - 0.25 ? 1 : 0); tb(ta, the, D, ta > D0 + 0.6 && ta < D0 + 1.7 ? 1 : 0); tb1(ta, the, D, ta > D0 + 0.12 && ta < D0 + 1.02 ? 1 : 0)
          viet(g, bongThoai(806, 208, ban ? 420 : 800, ban ? 330 : 400, khoang(ta, 0.5, ban ? 2.05 : 1.75, 0.28), lat.replace('translate(0 34)', 'translate(0 56)'), { rong: 220, cao: 180, t: ta })
            + muiTo(610, 312, ban ? 180 : 0, 236, phong(ta, MT, 7.9)) + toe(HOP_TIEN[0], QUAY - 86, (ta - T0 - 1.38) / 0.32, { r: 26, d: 44, n: 5, g0: 200, g1: 340, mau: VANG }))
        }
      },
    }
  }

  /* ================= 给: hai cây kem, cho bạn một ================= */
  const KEM_HONG = ['#eba0ae', '#f7ccd3', '#d98496'], KEM_BAC = ['#9fcfb8', '#cfe9dc', '#7fb89e']
  Object.assign(CANH, {
    买: sapDua(0), 卖: sapDua(1),
    给: {
      lon: 5.2, dat: 872, D: 8.8, NH: [1.15, 4.75], vai: { muc: { ai: 'muctinh', x: 290, them: ['mieng -37:1.2 4.35 leluoi 6.7 cuoi 8.4 0'] }, ban: { ai: 'muctinh', x: 772, lon: 0.9, them: ['aomau cham', 'mieng -37:1.2 0.6 bi 2.5 0 4.5 leluoi 6.75 cuoi 8.4 0'] } },
      dien: ['0.4 ban nhin muc', '0.55 ban mat long 2', '0.75 muc nhin ban', '1.15 muc mat vui 0.7', '2.6 ban mat sao 1', '3.7 ban mat vui 0.6', '3.75 muc nhun', '4.4 muc mat vui 2.2', '4.55 ban mat vui 2.1', '6.75 muc nhin ban', '6.85 ban nhin muc', '7.4 muc mat vui 1.2', '7.5 ban mat vui 1.1', '7.45 ban nhun'],
      /** Cây kem của mình và cây kem cho bạn: chỗ tay cầm và độ nghiêng. */
      a(t) { return di(t, [[3.75, [112, 652, -8]], [4.3, [196, 812, 30]], [6.6, [196, 812, 30]], [7.1, [112, 690, -6]]]) },
      b(t) { return di(t, [[1.2, [474, 652, 8]], [1.45, [456, 676, 0]], [2.0, [566, 600, 6]], [2.65, [566, 600, 6]], [3.2, [606, 712, -6]], [3.9, [606, 712, -6]], [4.45, [694, 822, 28]], [6.6, [694, 822, 28]], [7.1, [622, 712, -6]]]) },
      liem: (t, a) => khoang(t, a, 6.6, 0.2) * Math.max(0, S((t - a) * 8.4)), an: (t, a) => [0, 0.9, 1.65].reduce((s, d) => s + 0.27 * len(t, a + d, 0.3), 0),
      sua(the, ta, vai) {
        const p = the.muc, q = the.ban, A = this.a(ta), B = this.b(ta), z = muot(ta / 0.5), l1 = this.liem(ta, 4.4), l2 = this.liem(ta, 4.55); tayToi(vai, the, 'muc', 'T', [A[0], A[1] + 14], z, { k: 0.7, tr: 1 }); tayToi(vai, the, 'muc', 'P', [B[0] - 6, B[1] + 24], z * (1 - len(ta, 2.62, 0.3)), { k: 0.6 }); tayToi(vai, the, 'ban', 'T', [B[0] + 8, B[1] + 12], len(ta, 2.15, 0.35), { k: 0.6, tr: 1 })
        p.rot += 7 * khoang(ta, 1.5, 2.8, 0.35) - 3 * xung(ta, 1.15, 1.6) - 5 * khoang(ta, 4.2, 6.6, 0.3) - 2.5 * l1; p.q += 0.03 * l1; q.rot += -6 * khoang(ta, 2.2, 3.1, 0.3) - 5 * khoang(ta, 4.4, 6.6, 0.3) - 2.5 * l2; q.q += 0.05 * khoang(ta, 0.6, 2.4, 0.4) + 0.03 * l2 - 0.06 * rung(ta, 2.75, 16, 5); q.dy -= 5 * Math.abs(S((ta - 2.7) * 9)) * khoang(ta, 2.7, 3.7, 0.15)
        for (const [w, u] of [[p, khoang(ta, 4.2, 6.7, 0.3)], [q, khoang(ta, 4.4, 6.75, 0.3)]]) { w.gx = tron(w.gx, -0.45, u); w.gy = tron(w.gy, 0.5, u) }
        p.gx = tron(p.gx, 0.8, khoang(ta, 1.4, 2.6, 0.2)); p.gy = tron(p.gy, 0.1, khoang(ta, 1.4, 2.6, 0.2))
      },
      dung(x) {
        const dat = matDat(x), nd = nhayNguoi(x, 'muc', ...this.NH), k1 = doVat(x.truoc), k2 = doVat(x.truoc), t1 = deTay(x, 'muc', nhapDo(...this.NH), x.truoc, 'T'), t2 = deTay(x, 'ban', null, x.truoc, 'T'), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          dat(hien); nd(ta); const A = this.a(ta), B = this.b(ta); viet(k1, kem(...KEM_BAC, this.an(ta, 4.6), 1)); viet(k2, kem(...KEM_HONG, this.an(ta, 4.75), 1)); k1.dat(A[0], A[1], hien * 1.12, A[2]); k2.dat(B[0], B[1], hien * 1.12, B[2]); t1(ta, the, this.D, ta > 0.4 ? 1 : 0); t2(ta, the, this.D, ta > 2.5 && ta < this.D - 0.3 ? 1 : 0)
          viet(g, muiTo(548, 256, 0, 280, phong(ta, 1.6, 4.3)) + toe(566, 530, (ta - 2.68) / 0.32, { r: 60, d: 40, n: 7, g0: 190, g1: 350, w: 10 }))
        }
      },
    },

    /* ================= 送: hộp quà giấu sau lưng, chìa ra tặng bạn đội mũ sinh nhật ================= */
    送: {
      lon: 5, dat: 872, D: 8.6, NH: [1.95, 4.65], vai: { muc: { ai: 'muctinh', x: 252 }, ban: { ai: 'muctinh', x: 812, lon: 0.9, them: ['aomau luc', 'muchop', 'mieng -37:1.2 2.75 ha 3.6 cuoi 8 0'] } },
      dien: ['0.5 muc nhin ban', '0.9 ban nhin muc', '1.1 muc nhin ta', '1.15 muc mat nhayP 0.55', '1.7 muc nhin ban', '2.75 ban mat tron 0.55', '3.35 ban mat tim 1.5', '3.1 muc mat vui 1.2', '4.9 ban mat vui 1.2', '5 ban nhay 2 14', '6.3 muc nhin ta', '6.4 ban nhin muc', '6.6 muc mat vui 1.3', '6.8 ban mat vui 1.2'],
      hop(t, X) { return di(t, [[1.95, [X - 126, 716]], [2.35, [X + 10, 750]], [2.75, [598, 640]], [3.3, [598, 640]], [3.6, [676, 800]], [3.95, [806, 790]]]) },
      sua(the, ta, vai) {
        const p = the.muc, q = the.ban, r = buoc(vai, the, 'muc', ta, [[0.5, 252], [1.8, 372], [9, 372]], { dai: 26, nhin: 0 }); this.X = r.X; p.dy -= 2.5 * r.dang; const [X, Y] = this.hop(ta, r.X)
        tayToi(vai, the, 'muc', 'T', [X - 46, Y + 30], muot(ta / 0.4) * (1 - len(ta, 2.1, 0.25)), { k: 1 }); const ra = khoang(ta, 2.35, 3.55, 0.25); tayToi(vai, the, 'muc', 'P', [X - 66, Y + 46], ra, { k: 0.6 }); tayToi(vai, the, 'muc', 'T', [X - 74, Y + 8], ra * len(ta, 2.5, 0.25), { k: 0.5, tr: 1 }); p.rot += 3 * khoang(ta, 2.35, 3.5, 0.3) - 5 * xung(ta, 1.85, 2.45); p.q -= 0.05 * khoang(ta, 2.45, 3.4, 0.2)
        const om = len(ta, 3.0, 0.3) * (1 - len(ta, 8.15, 0.3)); tayToi(vai, the, 'ban', 'T', [X - 74 + 4, Y + 22], om, { k: 0.8, tr: 1 }); tayToi(vai, the, 'ban', 'P', [X + 72, Y + 22], om * len(ta, 3.4, 0.3), { k: 0.9, tr: 1 }); const no1 = khoang(ta, 2.7, 3.15, 0.12); tayNhay(q, 'P', [39, -88], no1); q.dy -= 8 * xung(ta, 2.72, 3.0); q.rot -= 5 * khoang(ta, 3, 3.6, 0.25); q.q += 0.08 * rung(ta, 3.85, 18, 6)
        const vo = khoang(ta, 4.95, 6.1, 0.2), z = Math.abs(S(ta * 11)); if (vo) { tayNhay(p, 'T', [-8 - 14 * z, -26], vo, { tr: 1, k: 1.2 }); tayNhay(p, 'P', [8 + 14 * z, -26], vo, { tr: 1, k: 1.2 }) }
        this.om = [q.dx * vai.ban.m.s, q.dy * vai.ban.m.s]
      },
      dung(x) {
        const dat = matDat(x), sau = el(null, 'g'); x.vai.muc.m.g.before(sau)
        const qua = `<g transform="translate(0 78) scale(1.36)">${hinh('hopqua', { [M.son]: M.cham, '#d95144': M.lam, '#a93327': M.chamDam })}</g>`, h1 = doVat(sau, qua), h2 = doVat(x.truoc, qua), giay = el(x.sau, 'g'), nd = nhayNguoi(x, 'muc', ...this.NH), tm = deTay(x, 'muc', nhapDo(...this.NH), x.truoc, 'T'), tb = deTay(x, 'ban', null), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          dat(hien); nd(ta); const [X, Y] = this.hop(ta, this.X), truoc = ta > 2.62, o = len(ta, 3.7, 0.2), lac = 5 * S(ta * 14) * khoang(ta, 0.6, 1.8, 0.2); h1.dat(X, Y, truoc ? 0 : hien, lac - 6); h2.dat(X + this.om[0] * o, Y + this.om[1] * o, truoc ? hien * (1 + 0.1 * rung(ta, 2.75, 18, 5)) : 0, the.ban.rot * o)
          tm(ta, the, this.D, ta > 2.7 && ta < 3.4 ? 1 : 0); tb(ta, the, this.D, ta > 3.15 && ta < this.D - 0.35 ? 1 : 0); viet(giay, ta > 3.3 ? DO_CANH.hoaGiay(ta, { x: 800, y: 560, t0: 3.35, n: 26 }) : '')
          viet(g, muiTo(562, 236, 0, 250, phong(ta, 2.4, 5)) + toe(598, 630, (ta - 2.72) / 0.35, { r: 104, d: 60, n: 9, g0: 180, g1: 360, mau: VANG }))
        }
      },
    },

    /* ================= 借: mượn quyển sách, đọc xong trả lại đúng quyển ấy ================= */
    借: {
      lon: 5, dat: 884, D: 9, NH: [1.15, 4.75], vai: { muc: { ai: 'muctinh', x: 284 }, ban: { ai: 'muctinh', x: 790, lon: 0.9, them: ['aomau nghe'] } },
      dien: ['0.45 muc nhin ban', '0.9 ban nhin muc', '1.3 ban gat', '2.4 muc mat vui 0.6', '2.6 ban nhin ta', '3.3 ban nhin len', '4.2 muc mat vui 0.5', '4.75 muc nhin ban', '4.85 ban nhin muc', '5.8 ban mat vui 1', '6 muc cui P 14 0.35', '7.2 muc nhin ta', '7.25 ban nhin ta', '7.4 muc mat vui 0.9', '7.45 ban mat vui 0.8'],
      sach(t) { return di(t, [[1.7, [614, 680, 6]], [2.05, [430, 776, 3]], [2.4, [284, 788, 0]], [4.7, [284, 788, 0]], [5.0, [330, 776, 0]], [5.4, [596, 680, 6]], [5.65, [596, 680, 6]], [6.15, [764, 798, -4]]]) }, mo: (t) => muot((t - 2.5) / 0.4) * (1 - muot((t - 4.3) / 0.28)),
      sua(the, ta, vai) {
        const p = the.muc, q = the.ban, [X, Y] = this.sach(ta), o = this.mo(ta), w = 58 + 54 * o, giu = ta < 1.75 ? 1 : 0
        tayToi(vai, the, 'ban', 'T', [X + 44, Y + 34], Math.max(muot(ta / 0.4) * (1 - len(ta, 1.85, 0.25)), len(ta, 5.2, 0.3) * (1 - len(ta, 8.5, 0.3))), { k: 0.7, tr: 1 }); tayToi(vai, the, 'ban', 'P', [X + 50, Y + 44], khoang(ta, 5.85, 8.7, 0.3), { k: 1, tr: 1 })
        tayToi(vai, the, 'muc', 'P', giu ? [556, 706] : [X + w * (ta < 4.85 ? 1 : -1), Y + 40], khoang(ta, 0.75, 5.8, 0.35), { k: 0.7, tr: 1 }); tayToi(vai, the, 'muc', 'T', [X - w, Y + 40], khoang(ta, 2, 5.15, 0.3), { k: 0.9, tr: 1 }); p.rot += 7 * khoang(ta, 0.9, 1.9, 0.35) + 7 * khoang(ta, 5, 5.8, 0.3); q.rot -= 5 * khoang(ta, 0.3, 1.8, 0.3)
        // Đọc: mắt chạy theo từng dòng, lật ba trang.
        const doc = khoang(ta, 2.75, 4.25, 0.2), d = ((ta - 2.75) / 0.5) % 1; p.gx = tron(p.gx, d < 0.8 ? tron(-0.75, 0.75, d / 0.8) : tron(0.75, -0.75, (d - 0.8) / 0.2), doc); p.gy = tron(p.gy, 0.75, doc); p.nhinRot *= 1 - doc; p.q += 0.06 * rung(ta, 4.56, 20, 6)
        q.rot += 3 * S(ta * 3.4) * khoang(ta, 3, 4.6, 0.4); q.q += 0.07 * rung(ta, 6.15, 18, 6)
      },
      dung(x) {
        const dat = matDat(x), nd = nhayNguoi(x, 'muc', ...this.NH), s = doVat(x.truoc), tb = deTay(x, 'ban', null), tm = deTay(x, 'muc', nhapDo(...this.NH)), g = el(x.truoc, 'g'), W = 108, H = 150, NAU = '#5a3f8a'
        const DI = 'M762 352C710 110 380 80 304 268', VE = 'M408 340C464 208 622 200 706 324'
        const quyen = (o, ta) => {
          const bia = mien(goc([[0, -H / 2, 3], [W, -H / 2, 9], [W, H / 2, 9], [0, H / 2, 3]]), M.lam) + hop(0, -H / 2, 14, H / 2, 2, M.cham) + `<g transform="translate(62 0)">${ngoiSao(30)}</g>`
          let d = ''; if (o > 0.02) { d += mien(goc([[-W * o + 5, -H / 2 - 9, 5], [0, -H / 2 - 2, 2], [W - 5, -H / 2 - 9, 5], [W - 5, 0, 1], [-W * o + 5, 0, 1]]), M.trang, VIEN); for (const a of [3.05, 3.5, 3.95]) { const u = (ta - a) / 0.42; if (u > 0 && u < 1) { const c = C(u * PI), b = S(u * PI); d += mien(`M0 ${-H / 2 - 4}Q${f(c * W * 0.5)} ${f(-H / 2 - 40 * b - 14)} ${f(c * (W - 6))} ${f(-H / 2 - 62 * b - 8)}V${-H / 2 + 20}H0Z`, '#f3ead6', `stroke="#d9ccb0" stroke-width="3" stroke-linejoin="round"`) } } }
          return `<g transform="translate(${f((-W / 2) * (1 - o))} 0)">${o > 0.02 ? d + `<g transform="scale(${f(-o * 100) / 100} 1)">${mien(goc([[0, -H / 2, 3], [W, -H / 2, 9], [W, H / 2, 9], [0, H / 2, 3]]), M.lam) + hop(0, -H / 2, 14, H / 2, 2, M.cham)}</g>` : mien(goc([[0, -H / 2 - 7, 3], [W - 6, -H / 2 - 7, 4], [W + 7, H / 2 - 8, 6], [W, H / 2, 6], [0, H / 2, 3]]), M.trang, VIEN)}${bia}</g>`
        }
        return (ta, the, { hien }) => {
          dat(hien); nd(ta); const [X, Y, r] = this.sach(ta), o = this.mo(ta); viet(s, quyen(o, ta)); s.dat(X, Y, 1.14 * hien * (1 + 0.05 * rung(ta, 4.56, 20, 6)), r); tm(ta, the, this.D, (ta > 2 && ta < 5.65) ? 1 : 0); tb(ta, the, this.D, (ta > 0.35 && ta < 1.8) || (ta > 5.45 && ta < this.D - 0.35) ? 1 : 0)
          const het = muot((8.75 - ta) / 0.25); viet(g, muiTenTheo(DI, len(ta, 1.6, 0.7) * (het > 0.5 ? 1 : het), { s: 0.8 }) + muiTenTheo(VE, len(ta, 4.95, 0.6) * (het > 0.5 ? 1 : het), { s: 0.8 })); g.style.opacity = f(het * 100) / 100
        }
      },
    },
  })

  /* ================= 购: đẩy xe dọc kệ siêu thị, món nào cũng bỏ vào xe ================= */
  const KE_MAU = ['#c9a98f', '#a9bfa0', '#c7b27e', '#9fb4bf', '#bfa3ab']
  const hangKe = (i, y) => { const m = KE_MAU[(i * 3 + (y > 300 ? 1 : 0) + (y > 440 ? 2 : 0)) % 5], X = i * 86 + 14; return [
    () => hop(X, y - 84, X + 58, y, 5, m) + hop(X + 10, y - 58, X + 48, y - 28, 4, M.kem), () => hop(X + 4, y - 62, X + 50, y, 12, m) + hop(X + 4, y - 44, X + 50, y - 20, 1, M.kem), () => mien(outline([[X + 18, y - 98, 0.4], [X + 36, y - 98, 0.4], [X + 37, y - 72], [X + 50, y - 50], [X + 50, y - 4, 0.5], [X + 4, y - 4, 0.5], [X + 4, y - 50], [X + 17, y - 72]]), m) + hop(X + 5, y - 38, X + 49, y - 16, 1, M.kem)][(i * 2 + Math.round(y / 100)) % 3]() }
  const GIO_X = 650, GIO_Y = 636
  /** Từng món trong xe: [nhân vật, x lệch so với giữa xe, đáy y, cỡ, góc]. */
  const HANG = [['baogao', -84, 756, 1.0, -4], ['duahau', 26, 758, 0.98, 6], ['bapcai', 118, 748, 0.8, 8], ['hopqua', -92, 652, 0.86, -5], ['chaingot', -8, 668, 0.98, 4], ['banhmi', 88, 662, 1.0, -8], ['quabong', -84, 546, 0.88, 0], ['thungnho', 60, 566, 0.98, 5], ['chaidau', -14, 480, 0.86, -6], ['banhkem', 48, 474, 0.86, 4], ['tuirac', 0, 0, 0, 0], ['conrua', 12, 372, 0.72, 0], ['taoxanh', 14, 306, 0.62, 0]].filter((q) => q[3])
  const GIOHANG = HANG.map((_, i) => 1.0 + i * 0.62 - 0.001 * i * i)

  /* ---------- Quán ăn, dùng chung cho 付 và 欠: quầy, chủ quán, chồng bát đã ăn sạch ---------- */
  const QY = 652
  const quayAn = () => hop(536, QY, 1000, QY + 32, 9, GO_SANG) + hop(552, QY + 32, 984, 874, 6, GO) + vach('M660 708V852M768 708V852M876 708V852', GO_DAM, 7)
  const batKhong = (n) => { let s = ''; for (let i = 0; i < n; i++) s += `<g transform="translate(${[0, 5, -4, 3, -3][i]} ${-i * 27})">${mien('M-52-46Q0-34 52-46C50-22 36-8 20-5V0H-20V-5C-36-8-50-22-52-46Z', i % 2 ? M.lam : M.cham, VIEN)}${E(0, -46, 52, 11, M.trang)}${E(0, -44, 43, 7, '#ddd0b4')}</g>`; return s + `<g transform="translate(0 ${-(n - 1) * 27})">${vach('M-30-52L58-66M-34-48L60-56', '#b8773d', 7)}</g>` }
  const CHU = { ai: 'muctinh', x: 836, y: 744, lon: 0.86, the: { T: 'ep', P: 'ep' }, them: ['aoban nghe', 'mudaubep'] }
  const dungQuan = (x, n) => { const dat = matDat(x, 806), q = el(null, 'g'); x.vai.chu.m.g.after(q); const quay = doVat(q, quayAn()), bat = doVat(q, batKhong(n)); return { q, ve: (hien) => { dat(kep(hien)); quay.dat(0, 874 * (1 - hien), 1, 0, Math.max(0.02, hien)); bat.dat(940, QY, hien) } } }
  const maQR = () => { const o = [[0, 0], [5, 0], [0, 5]].map(([a, b]) => hop(a * 14, b * 14, a * 14 + 42, b * 14 + 42, 3, M.muc) + hop(a * 14 + 8, b * 14 + 8, a * 14 + 34, b * 14 + 34, 2, M.trang) + hop(a * 14 + 15, b * 14 + 15, a * 14 + 27, b * 14 + 27, 1, M.muc)).join(''); let s = ''; for (const [a, b] of [[3, 0], [4, 1], [3, 2], [4, 3], [0, 3], [1, 4], [2, 3], [3, 4], [5, 3], [6, 4], [7, 3], [4, 5], [5, 5], [7, 5], [6, 6], [3, 7], [5, 7], [7, 7], [4, 6]]) s += `M${a * 14} ${b * 14}h14v14h-14Z`; return `<g transform="translate(-56 -56)">${o}${mien(s, M.muc)}</g>` }
  /** Điện thoại, tâm (0, 0). trong: hình trên màn. */
  const dienThoai = (trong) => hop(-60, -104, 60, 104, 18, M.chamDam, VIEN) + hop(-50, -90, 50, 90, 8, '#eef4f2') + trong

  /* ---------- Toà ngân hàng ---------- */
  Object.assign(NHAN_VAT, {
    nganhang: { ...vat('Toà ngân hàng', 124, 134, goc([[-60, 0, 2], [-60, -10, 2], [-53, -10, 1], [-53, -80, 1], [-62, -80, 2], [-62, -93, 2], [0, -134, 4], [62, -93, 2], [62, -80, 2], [53, -80, 1], [53, -10, 1], [60, -10, 2], [60, 0, 2]]), { x: 12, y: -60, to: 2.1 }, () => [
      { lop: 'than', thu: 0, goc: [0, -80], ve: mien(goc([[-62, -93, 2], [0, -134, 4], [62, -93, 2]]), '#547a97') + hop(-62, -93, 62, -80, 2, '#e9e1cd') + hop(-60, -10, 60, 0, 2, '#e9e1cd') + cham(0, -108, 11, VANG) + mien('M-3-113.500L1.500-115.500H3.500V-101H-1V-110L-3-109Z', VANG_DAM) },
      { lop: 'than', thu: 1, goc: [0, -10], ve: [-46, -30, 30, 46].map((x) => hop(x - 5, -76, x + 5, -13, 1, '#f4eeDf'.toLowerCase()) + hop(x - 7, -80, x + 7, -75, 1, '#e9e1cd') + hop(x - 7, -15, x + 7, -10, 1, '#e9e1cd')).join('') + mien('M-13-10V-32C-13-44 13-44 13-32V-10Z', M.chamDam) + vach('M0-40V-11', '#547a97', 2) + cham(-4, -24, 1.8, VANG) + cham(4, -24, 1.8, VANG) }],
      { mau: { mau: '#7296b0' } }), tay: { mau: { da: '#547a97' } }, vai: [30, -46] },
  })
  const NGHI_NH = (s) => ({ c: [s * 46, -44], k: 0, dai: 2, nghi: false })
  const giayKy = (k) => hop(-66, -86, 66, 86, 6, M.trang, VIEN) + vach('M-44-58H20M-44-34H44M-44-10H36', '#b9ad95', 7) + vach('M-44 56H44', '#b9ad95', 4) + (k > 0.01 ? `<path d="M-38 42C-26 8-16 14-22 42C-10 14 2 20-4 42C8 18 16 26 14 40Q28 44 42 24" fill="none" stroke="${M.cham}" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(k * 100)} 200"/>` : '')
  const but = () => `<g transform="rotate(32)">${mien('M-6-12L0 4L6-12V-92H-6Z', VANG, VIEN) + mien('M-6-12L0 4L6-12Z', M.muc)}</g>`

  Object.assign(DO_THEM, {
    /** Râu bạc và lông mày bạc mọc dần: 'raubac 7 1.2'. */
    raubac: (k, a, d) => [{ lop: 'mat', thu: 0, theo: 0.8, goc: [0, -40], ve: `<g>${mien(outline([[-15, -39], [0, -42], [15, -39], [18, -27], [9, -13], [1, -5], [-8, -13], [-18, -27]]), M.trang)}${vach('M-7-32Q-6-22-2-16M7-32Q6-22 3-16', M.bac, 1.8)}</g><g>${vach('M-20-61Q-14-66-7-62M7-62.500Q14-66.500 21-61', M.trang, 4)}</g>`, song: (g, t) => { const u = nay((t - a) / d); g.style.display = u > 0.01 ? '' : 'none'; g.firstChild.setAttribute('transform', `translate(0 -40) scale(${f((0.5 + 0.5 * kep(u)) * 100) / 100} ${f(Math.max(0, u) * 100) / 100}) translate(0 40)`) } }],
  })

  /* ---------- Kệ bánh của 售 ---------- */
  const BANH = [5, 0, 10, 3, 8, 6, 1, 11, 4, 9, 2, 7].map((o, i) => ({ X: 118 + (o % 4) * 124, Y: [322, 534, 746][Math.floor(o / 4)], hang: Math.floor(o / 4), t: 1.05 + i * 0.42 - 0.009 * i * i, m: [M.nghe, M.luc, M.lam, M.hong, M.cam, M.tia][i % 6] }))
  const LO = [640, 884]

  Object.assign(CANH, {
    购: {
      lon: 4.7, dat: 884, D: 9.4, NH: [1.15, 4.75], vai: { muc: { ai: 'muctinh', x: 236 } },
      dien: ['0.5 muc nhin phai', '2.6 muc nhin len', '3.6 muc nhin phai', '5 muc nhin len', '6.5 muc nhin len', '7.4 muc nhin phai', '7.7 muc mat tron 0.55', '8.25 muc mat chat 1.0'],
      q: (t) => { const u = kep((t - 0.6) / 8.3), e = 0.08, v = u < e ? (u * u) / (2 * e) : u > 1 - e ? 1 - e - ((1 - u) ** 2) / (2 * e) : u - e / 2; return (v / (1 - e)) * 1900 },
      /** Đống hàng lắc: càng cao càng lệch. */
      lac(t, y) { const h = Math.max(0, (GIO_Y - y) / 300); return h * h * (7 * S(t * 7) * khoang(t, 1.5, 7.6, 0.4) + 36 * S((t - 7.6) * 6) * khoang(t, 7.6, 9.2, 0.35)) },
      sua(the, ta, vai) {
        const p = the.muc, dang = khoang(ta, 0.6, 8.7, 0.25), giu = khoang(ta, 7.5, 9.1, 0.3); datChan(vai, the, 'muc', 236 + 58 * giu, 884, this.q(ta), dang, 30); p.rot += 5 * dang + 4 * giu + 2.5 * S(ta * 12) * giu; p.q -= 0.1 * giu; p.nhinRot *= 0.4
        tayToi(vai, the, 'muc', 'P', [454, 642], muot(ta / 0.45), { k: 0.7 }); tayNhay(p, 'T', [-38 + 6 * S(this.q(ta) / 40), -18], dang); for (const a of GIOHANG) p.q += 0.02 * rung(ta, a + 0.5, 22, 8)
        // Cuối cảnh: xe cao ngất lung lay, mực rướn lên giữ.
        tayToi(vai, the, 'muc', 'P', [GIO_X - 112 + this.lac(ta, 480), 500], giu, { k: 1.4, tr: 1, dai: 74 }); tayNhay(p, 'T', [-54, -74 + 5 * S(ta * 12)], giu)
      },
      dung(x) {
        const ke = el(x.sau, 'g'), K = 35, dat = matDat(x, 806); let s = ''; for (const y of [262, 402, 542]) { for (let i = 0; i < K; i++) s += hangKe(i, y); s += hop(-40, y, K * 86 + 40, y + 20, 3, '#b58a5c') }
        const cot = Array.from({ length: 7 }, (_, i) => hop(i * 516 - 12, 128, i * 516 + 8, 806, 3, '#9a7048')).join(''); ke.innerHTML = hop(-40, 128, K * 86 + 40, 806, 4, '#ead9b8') + hop(-40, 562, K * 86 + 40, 806, 2, '#c9a472') + s + cot
        const nhay = nhapDo(...this.NH), KHUNG_XE = 'M452 632H500L532 764H784L816 610H496M532 764L520 822H798M438 632H472', sau = doVat(x.truoc, vach('M500 610H812L784 764H532Z', '#8d999c', 8)), G = HANG.map(([ten]) => doVat(x.truoc, hinh(ten, { [M.son]: M.lam, '#d95144': '#7fb0d3', '#a93327': M.cham }))), xe = doVat(x.truoc), vien = doVat(x.truoc, vach(KHUNG_XE, M.son, 11)), tm = deTay(x, 'muc', null, x.truoc, 'P'), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), q = this.q(ta), n = GIOHANG.reduce((v, a) => v + 5 * rung(ta, a + 0.5, 24, 9), 0); dat(h); ke.style.opacity = f(h * 100) / 100; ke.setAttribute('transform', `translate(${f(-q - 30)} ${f(40 * (1 - h))})`)
          sau.dat(0, n * 0.4 + 500 * (1 - h), 1, 0, 1)
          HANG.forEach(([, dx, y, k, r], i) => { const a = GIOHANG[i], u = (ta - a) / 0.5, co = 1.32 * k * hien; if (u <= 0) return G[i].dat(0, 0, 0); const [X, Y] = cung([GIO_X + 60 + (i % 3) * 60, [262, 402][i % 2]], [GIO_X + dx, y], kep(u) ** 1.2, 130), l = this.lac(ta, y); G[i].dat(X + (u >= 1 ? l : 0), Y + (u >= 1 ? n * 0.5 : 0), co * (u < 1 ? 0.6 + 0.4 * kep(u * 2) : 1), r + (u < 1 ? (1 - u) * -200 : l * 0.16), co * (u < 1 ? 0.6 + 0.4 * kep(u * 2) : 1 - 0.12 * rung(ta, a + 0.5, 24, 8))) })
          if (!xe.w) { xe.w = 1; xe.innerHTML = vach('M452 632H500L532 764H784L816 610H496M500 660H806M514 712H796M560 612L574 762M622 612L628 762M684 612L682 762M746 612L738 762', '#6d7a80', 7) + vach('M532 764L520 822H798', '#6d7a80', 10) + vach('M438 632H472', M.cham, 20) + [552, 768].map((X) => cham(X, 850, 30, M.muc) + `<g class="b">${cham(0, 0, 19, '#b4bfc1') + vach('M-15 0H15M0-15V15', '#6d7a80', 4)}</g>`).join(''); xe.b = [...xe.querySelectorAll('.b')] }
          xe.b.forEach((e, i) => e.setAttribute('transform', `translate(${[552, 768][i]} 850) rotate(${f(q / 0.52)})`)); xe.dat(0, n * 0.4 + 500 * (1 - h), 1); vien.dat(0, n * 0.4 + 500 * (1 - h), 1); vien.style.display = nhay(ta) > 0.5 || (ta > 7.8 && ta < 9 && S(ta * 16) > 0) ? '' : 'none'; tm(ta, the, this.D, ta > 0.4 && ta < this.D - 0.35 ? 1 : 0)
          let d = ''; GIOHANG.forEach((a, i) => { d += toe(GIO_X + HANG[i][1], HANG[i][2] - 20, (ta - a - 0.48) / 0.28, { r: 50, d: 34, n: 6, g0: 190, g1: 350, w: 9 }) }); viet(g, d)
        }
      },
    },

    /* ================= 售: kệ bánh vơi dần tới trống trơn, lật tấm biển ================= */
    售: {
      lon: 4.5, dat: 884, D: 9.4, NH: [1.15, 4.75], LAT: 6.75, vai: { muc: { ai: 'muctinh', x: 830, the: { T: 'ep', P: 'ep' }, them: ['aoban'] } },
      dien: ['0.5 muc nhin trai', '1.9 muc mat vui 0.6', '3.2 muc nhin xuong', '3.7 muc nhin trai', '4.4 muc mat vui 0.6', '5.7 muc nhin trai', '5.75 muc mat tron 0.5', '6.4 muc nhin len', '7.2 muc nhin ta', '7.3 muc mat vui 1.6', '7.35 muc nhay 2 6'],
      sua(the, ta, vai) {
        const p = the.muc, moi = khoang(ta, 0.6, 1.5, 0.25), lat = khoang(ta, 6.4, 7.2, 0.22); p.nhinRot *= 0.4; tayNhay(p, 'T', [-54, -60 + 4 * S(ta * 9)], moi)
        for (const b of BANH) p.q += 0.022 * rung(ta, b.t + 1.12, 22, 8); tayToi(vai, the, 'muc', 'T', [LO[0] + 62, 742], khoang(ta, 1.7, 6.1, 0.35), { k: 0.8 }); tayToi(vai, the, 'muc', 'P', [944 - 26 * len(ta, this.LAT, 0.2), 316], lat, { k: 0.9 })
      },
      dung(x) {
        const dat = matDat(x, 806), ke = doVat(x.sau, hop(44, 128, 572, 860, 12, GO) + hop(64, 152, 552, 836, 6, '#5f3b22') + [330, 542, 754].map((y) => hop(52, y, 564, y + 22, 4, GO_SANG)).join('') + hop(60, 860, 100, 884, 3, GO_DAM) + hop(516, 860, 556, 884, 3, GO_DAM)), nd = nhayNguoi(x, 'muc', ...this.NH), B = hinh('banhmi'), ds = BANH.map(() => doVat(x.sau, B))
        const lo0 = doVat(x.truoc), lo1 = doVat(x.truoc, hop(-62, -150, 62, 0, 20, '#dfeeee', 'opacity=".32"') + `<path d="M-60-148V-20Q-60-2-42-2H42Q60-2 60-20V-148" fill="none" stroke="${M.trang}" stroke-width="8" stroke-linecap="round"/>` + vach('M-42-120V-60', M.trang, 7)), bien = doVat(x.sau), day = el(x.sau, 'g'), g = el(x.truoc, 'g'), tay = el(x.truoc, 'g'), banh1 = `<g transform="translate(0 46) scale(1.16)">${B}</g>`
        const mat1 = hop(-128, -82, 128, 82, 18, M.ngoc, VIEN) + hop(-112, -66, 112, 66, 10, M.trang) + banh1, mat2 = hop(-128, -82, 128, 82, 18, GO_DAM, VIEN) + hop(-112, -66, 112, 66, 10, '#ead9b8') + `<g transform="translate(0 46) scale(1.16)"><path d="${NHAN_VAT.banhmi.than.D}" fill="none" stroke="#a88a5f" stroke-width="6" stroke-dasharray="13 12" stroke-linecap="round"/></g>` + vach('M-78 48L78-48', GO_DAM, 15)
        return (ta, the, { hien }) => {
          dat(hien); nd(ta); ke.dat(0, 884 * (1 - hien), 1, 0, Math.max(0.02, hien)); let d = '', xuG = '', roi = 0
          BANH.forEach((b, i) => {
            const u = ta - b.t, vao = muot(u / 0.42), ra = muot((u - 0.55) / 0.5), k = vao - ra, P0 = [[b.X - 30, -90], [-90, b.Y + 40], [b.X - 60, 1110]][b.hang], P1 = [b.X, b.Y - 42], Q = [tron(P0[0], P1[0], k), tron(P0[1], P1[1], k)], cam = u > 0.5
            ds[i].dat(b.X, b.Y, !cam && hien > 0 ? 0.86 * hien : 0); if (u > 0 && u < 1.05) { const T = tayTo(P0, Q, { hinh: 'xoe', cong: 0, day: [92, 58] }), A = [tron(P0[0], Q[0], 0.62), tron(P0[1], Q[1], 0.62)]; d += T.sau + (Math.hypot(Q[0] - P0[0], Q[1] - P0[1]) > 60 ? `<path d="M${f(P0[0])} ${f(P0[1])}L${f(A[0])} ${f(A[1])}" stroke="${b.m}" stroke-width="112" stroke-linecap="butt"/>` : '') + (cam ? `<g transform="translate(${f(Q[0])} ${f(Q[1] + 30)}) scale(.86)">${B}</g>` : `<g transform="translate(${f(Q[0])} ${f(Q[1])}) scale(.72)">${xu()}</g>`) }
            const v = (u - 0.52) / 0.6; if (v > 0 && v < 1) { const [X, Y] = cung(P1, [LO[0], 770], v, 170); xuG += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(v * 380)}) scale(.72)">${xu()}</g>` } if (v >= 1) roi++
          })
          viet(tay, d); viet(lo0, Array.from({ length: roi }, (_, i) => `<g transform="translate(${[-30, 26, -4][i % 3]} ${-24 - Math.floor(i / 3) * 27 - (i % 3 === 2 ? 14 : 0)}) scale(.62 .4)">${xu()}</g>`).join('')); lo0.dat(...LO, hien); lo1.dat(...LO, hien)
          const l = kep((ta - this.LAT) / 0.42), c = C(l * PI), qua = l > 0.5; viet(bien, qua ? mat2 : mat1); bien.dat(836, 226 + 700 * 0, hien * Math.max(0.03, Math.abs(c)), 3 * rung(ta, this.LAT + 0.42, 14, 3) * 3, hien); viet(day, hien > 0.5 ? vach('M760 146L836 62L912 146', GO_DAM, 7) + cham(836, 60, 9, GO_DAM) : ''); viet(g, xuG)
        }
      },
    },

    /* ================= 付: ăn xong, giơ điện thoại quét mã, ting, xu bay sang quầy ================= */
    付: {
      lon: 5, dat: 884, D: 8.8, NH: [1.15, 4.75], TING: 2.75, vai: { chu: { ...CHU, rieng: 1 }, muc: { ai: 'muctinh', x: 238, them: ['mieng -37:1.2 0.35 luoi 1.05 0 5.9 cuoi 8.3 0'] } },
      dien: ['0.3 muc mat vui 0.75', '1.1 muc nhin phai', '2.85 muc mat vui 0.7', '3.55 muc nhin chu', '5.8 muc nhin ta', '6.7 muc mat vui 1.3', '0.5 chu nhin muc', '3.1 chu nhin xuong', '4.9 chu mat vui 1.3', '5 chu cui T 12 0.5', '6.9 chu nhin ta'],
      dt(t) { return di(t, [[0.9, [330, 800, 30]], [1.5, [458, 590, 6]], [5.2, [458, 590, 6]], [5.8, [428, 690, 12]]]) },
      sua(the, ta, vai) {
        const p = the.muc, [X, Y] = this.dt(ta), z = Math.max(0, S(ta * 15)); the.chu.hien = nay((ta - 0.2) / 0.5) * muot((this.D - 0.15 - ta) / 0.35); tayNhay(p, 'T', [-4, -26 + 5 * z], khoang(ta, 0.3, 1.05, 0.2) + khoang(ta, 6, 7.8, 0.25), { tr: 1, k: 1.2 }); tayToi(vai, the, 'muc', 'P', [X - 26, Y + 92], len(ta, 0.85, 0.4) * (1 - len(ta, this.D - 0.5, 0.3)), { k: 0.8 }); p.rot += 2 * khoang(ta, 1.3, 5.2, 0.3); p.q += 0.06 * rung(ta, this.TING, 22, 6); tayToi(vai, the, 'chu', 'P', [950, 590], khoang(ta, 5.6, 7, 0.3), { k: 0.8 })
      },
      dung(x) {
        const quan = dungQuan(x, 1), nd = nhayNguoi(x, 'muc', ...this.NH), tia = el(quan.q, 'g'), bang = doVat(quan.q, hop(-16, -40, 16, 0, 4, GO_DAM) + hop(-78, -190, 78, -34, 12, M.trang, VIEN) + `<g transform="translate(0 -112) scale(1.12)">${maQR()}</g>`), h0 = doVat(quan.q, hopTien()), xuG = el(quan.q, 'g'), h1 = doVat(quan.q, hop(-62, -52, 62, 0, 10, M.cham) + cham(0, -26, 15, VANG)), song = el(x.truoc, 'g'), dt = doVat(x.truoc), tm = deTay(x, 'muc', nhapDo(...this.NH), x.truoc, 'P'), g = el(x.truoc, 'g'), CO = [836, QY], T = this.TING
        return (ta, the, { hien }) => {
          quan.ve(hien); nd(ta); const [X, Y, r] = this.dt(ta), quet = khoang(ta, 1.6, T, 0.15), xong = nay((ta - T) / 0.3), y1 = 540 + 62 * S((ta - 1.6) * 5.6); bang.dat(640, QY, hien); const nh = [0, 1, 2, 3].reduce((s, i) => s + 0.09 * rung(ta, T + 1.02 + i * 0.32, 22, 7), 0); h0.dat(...CO, hien * (1 + nh), 0, hien * (1 - nh)); h1.dat(...CO, hien * (1 + nh), 0, hien * (1 - nh))
          viet(tia, quet > 0.02 ? mien(`M${f(X + 56)} ${f(Y - 60)}L716 470V612L${f(X + 56)} ${f(Y + 10)}Z`, '#8fce9b', `opacity="${f(0.5 * quet * 100) / 100}"`) : ''); viet(dt, dienThoai(ta < T ? `<g transform="scale(.74)">${maQR()}</g>` + vach('M-46-34V-56H-26M46-34V-56H26M-46 34V56H-26M46 34V56H26', M.ngoc, 7) : cham(0, 0, f(42 * xong), '#4f9450') + DO_CANH.dauTich(0, 2, len(ta, T + 0.05, 0.25), 0.3, M.trang))); dt.dat(X, Y, hien * nay((ta - 0.85) / 0.35) * (1 + 0.12 * rung(ta, T, 26, 6)), r + 5 * rung(ta, T, 40, 5)); tm(ta, the, this.D, ta > 1 && ta < this.D - 0.4 ? 1 : 0)
          let d = ''; for (let i = 0; i < 4; i++) { const v = (ta - T - 0.35 - i * 0.32) / 0.68; if (v > 0 && v < 1) { const [a, b] = v < 0.85 ? cung([X, Y - 80], [CO[0], CO[1] - 128], v / 0.85, 190) : [CO[0], CO[1] - 128 + 90 * ((v - 0.85) / 0.15)]; d += `<g transform="translate(${f(a)} ${f(b)}) rotate(${f(v < 0.85 ? v * 420 : 357)}) scale(${f(Math.min(1, v * 6) * 90) / 100})">${xu()}</g>` } } viet(xuG, d)
          const s1 = khoang(ta, T, T + 0.9, 0.12); viet(song, [-1, 1].map((s) => DO_CANH.songAm(X, Y - 92, ta, s1, s > 0 ? -45 : -135, VANG, 2)).join('') + (quet > 0.02 ? hop(562, y1 - 4, 718, y1 + 4, 4, '#4f9450') : '')); viet(g, muiTo(520, 218, 0, 270, phong(ta, T + 0.4, 6.2)))
        }
      },
    },

    /* ================= 欠: ví lộn ra rỗng không, chủ quán ghi sổ, số âm đeo trên đầu ================= */
    欠: {
      lon: 5, dat: 884, D: 9.8, SO: [3.6, 4.7, 5.8], vai: { chu: { ...CHU, rieng: 1 }, muc: { ai: 'muctinh', x: 240, the: { T: 'ep', P: 'ep' }, them: ['mieng -37:1.2 0.35 luoi 1.0 0 1.95 hau 2.8 luon 3.6 meo 9.3 0', 'mohoi 2.1 9.2'] } },
      dien: ['0.3 muc mat vui 0.7', '1.1 muc nhin xuong', '1.95 muc mat hoang 0.85', '2.7 muc nhin chu', '3.7 muc nhin len', '4.4 muc mat buon 4.9', '0.5 chu nhin muc', '2.2 chu mat tron 0.5', '2.75 chu mat gian 0.6', '3.2 chu nhin trai', '3.25 chu nhin xuong', '6.6 chu nhin muc', '6.7 chu mat gian 1.3'],
      vi(t) { return di(t, [[0.95, [236, 830, 0]], [1.4, [236, 750, 0]], [1.6, [236, 750, 0]], [1.95, [236, 748, 180]], [3.2, [236, 760, 180]]]) }, xoc: (t) => 13 * S((t - 2.05) * 21) * khoang(t, 2.05, 2.75, 0.08), keo(t) { return this.SO.reduce((s, a) => s + len(t, a, 0.3), 0) },
      sua(the, ta, vai) {
        const p = the.muc, c = the.chu, [X, Y] = this.vi(ta), z = Math.max(0, S(ta * 15)), n = this.keo(ta), xl = this.xoc(ta); c.hien = nay((ta - 0.2) / 0.5) * muot((this.D - 0.15 - ta) / 0.35)
        tayNhay(p, 'T', [-4, -26 + 5 * z], khoang(ta, 0.3, 0.95, 0.2), { tr: 1, k: 1.2 }); const cam = khoang(ta, 0.95, this.D - 0.5, 0.3), tha = len(ta, 3.6, 0.4); for (const [t, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, 'muc', t, [X + s * 78, Y + xl + 6], cam * (t === 'P' ? 1 - tha : 1 - tha), { k: 0.9, tr: 1 })
        p.q += 0.035 * n + this.SO.reduce((s, a) => s + 0.09 * rung(ta, a + 0.12, 18, 5), 0); p.rot += 3.2 * n + 1.2 * S(ta * 2.6) * kep(n)
        // Chủ quán ghi ba dòng, mỗi dòng con số nặng thêm.
        const ghi = khoang(ta, 3.05, 6.5, 0.3), i = this.SO.findIndex((a) => ta < a + 0.05), j = i < 0 ? 2 : i, u = kep((ta - this.SO[j] + 0.6) / 0.6); this.but = [598 + 66 * u + 5 * S(ta * 26) * (u > 0 && u < 1 ? 1 : 0), 524 + j * 34 + 5 * C(ta * 31) * (u > 0 && u < 1 ? 1 : 0)]; tayToi(vai, the, 'chu', 'T', [this.but[0] + 26, this.but[1] + 6], ghi, { k: 0.7, tr: 1 }); c.rot -= 5 * ghi
      },
      dung(x) {
        const quan = dungQuan(x, 5), so1 = doVat(quan.q), viG = doVat(x.truoc), tm = deTay(x, 'muc', null), tc = deTay(x, 'chu', null, x.truoc, 'T'), ngoi1 = doVat(x.truoc, but()), g = el(x.truoc, 'g'), GHI = ['M596 0', 'M596 0', 'M596 0']
        return (ta, the, { hien }) => {
          quan.ve(hien); const S1 = this.SO
          viet(so1, hop(-78, -176, 78, 0, 9, M.chamDam, VIEN) + hop(-66, -160, 66, -10, 4, M.trang) + [-52, -26, 0, 26, 52].map((v) => vach(`M${v}-186V-166`, '#8d999c', 7)).join('') + [0, 1, 2].map((i) => { const k = kep((ta - S1[i] + 0.6) / 0.6); return vach(`M-50 ${-108 + i * 34}H50`, '#d9ccb0', 3) + (k > 0 ? `<path d="M-46 ${-118 + i * 34}h20m12-10q14-6 14 9t-14 9t0-18m34 0q14-6 14 9t-14 9t0-18" fill="none" stroke="${M.muc}" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(k * 100)} 200"/>` : '') }).join('')); so1.dat(632, QY, hien, -3)
          const [X, Y, r] = this.vi(ta), lon = len(ta, 1.75, 0.3), v = DO_CANH, da = '#9a6b45'; viet(viG, `${lon > 0.02 ? mien(outline([[-50, -34, 0.3], [50, -34, 0.3], [46, -34 - 62 * lon], [20, -34 - 78 * lon], [0, -34 - 60 * lon], [-22, -34 - 80 * lon], [-46, -34 - 60 * lon]]), M.kem, VIEN) + vach(`M-22-40V${f(-34 - 50 * lon)}M20-40V${f(-34 - 48 * lon)}`, '#d3c4a2', 4) : ''}${hop(-76, -46, 76, 48, 12, da, VIEN)}${hop(-76, -46, 76, -28, 8, '#7a5233')}${vach('M-60 36H60', '#c08d62', 4, 'stroke-dasharray="10 9"')}${hop(44, -14, 84, 16, 9, '#7a5233')}${cham(66, 1, 6, VANG)}`); viG.dat(X, Y + this.xoc(ta), hien * nay((ta - 0.9) / 0.35) * (1 - len(ta, 3.55, 0.35)), r); tm(ta, the, this.D, ta > 1.2 && ta < 3.6 ? 1 : 0)
          ngoi1.dat(this.but[0], this.but[1], hien * khoang(ta, 3, 6.7, 0.25)); tc(ta, the, this.D, ta > 3.15 && ta < 6.4 ? 1 : 0)
          // Con bướm đêm bay ra khỏi ví rỗng, rồi con số âm rơi xuống, treo lủng lẳng trên cái cần mọc từ chóp đầu.
          let d = ''; const w = (ta - 2.1) / 2.2; if (w > 0 && w < 1) { const a = 200 + 40 * S(w * 9) * w - 110 * w, b = 890 - 590 * w + 30 * S(w * 17), c1 = Math.abs(C(ta * 24)) * 0.8 + 0.2; d += `<g transform="translate(${f(a)} ${f(b)}) rotate(-14) scale(${f(1.6 * kep(w * 8) * kep((1 - w) * 6) * 100) / 100})">${[-1, 1].map((s) => `<g transform="scale(${f(s * c1 * 100) / 100} 1)">${E(17, -9, 17, 14, '#b7a98c', VIEN)}${E(13, 10, 11, 10, '#cdbf9f')}</g>`).join('')}${E(0, 0, 5, 15, '#6f6250')}</g>` }
          const m = x.vai.muc.m, [hx, hy] = m.raSan(the.muc, [0, -122]), z = nay((ta - S1[0] + 0.25) / 0.4) * nay((this.D - 0.2 - ta) / 0.35), n = this.keo(ta), lac = 7 * S(ta * 3.1) * Math.exp(-kep(ta - 6.4, 0, 9) * 0.35) + S1.reduce((s, a) => s + 9 * rung(ta, a + 0.1, 11, 3), 0)
          if (z > 0.02) { const cx = hx + 170 * z, cy = hy - 196 + 34 * n, L = 60, co = 78 + 18 * n, a = (lac * PI) / 180, chu = ['−20', '−60', '−100'][Math.max(0, S1.filter((q) => ta >= q + 0.05).length - 1)]; d += vach(`M${f(hx - 4)} ${f(hy + 6)}C${f(hx - 6)} ${f(cy - 40 * z)} ${f(cx - 50)} ${f(cy - 84 * z)} ${f(cx)} ${f(cy)}`, M.muc, 13) + vach(`M${f(cx)} ${f(cy)}l${f(-S(a) * L)} ${f(C(a) * L)}`, GO_DAM, 6) + `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(lac)}) translate(0 ${L + co * 0.42}) scale(${f(z * 100) / 100})">${so(0, 0, chu, co, M.son, `stroke="${GIAY}" stroke-width="14" stroke-linejoin="round" paint-order="stroke"`)}</g>` }
          viet(g, d)
        }
      },
    },

    /* ================= 贷: ngân hàng đưa túi tiền to, ký giấy, rồi trả từng xu tới bạc râu ================= */
    贷: {
      lon: 4.7, dat: 884, D: 11, NH: [1.15, 3.85], TRA: Array.from({ length: 10 }, (_, i) => 5.1 + i * 0.47), vai: { nha: { ai: 'nganhang', x: 262, lon: 0.79 }, muc: { ai: 'muctinh', x: 804, lon: 0.96, the: { P: 'ep' }, them: ['mohoi 6.4 10.3', 'raubac 8 1.1'] } },
      dien: ['0.45 nha nhin muc', '0.6 muc nhin nha', '1.5 muc mat sao 1.5', '2.7 nha mat vui 0.6', '3.1 muc nhin trai', '4.35 muc nhin ta', '4.4 muc mat vui 0.6', '5.1 muc nhin trai', '5.05 nha nhin phai', '6.6 muc mat lo 1.4', '8 muc mat buon 2.4', '6.2 nha mat vui 0.4', '7.6 nha mat vui 0.4', '9 nha mat vui 1.2'],
      tui(t) { return di(t, [[0.75, [254, 868]], [1.1, [300, 800]], [1.75, [560, 730]], [2.2, [560, 730]], [2.65, [602, 896]]]) }, co(t) { return tron(0.4, 1.95, len(t, 0.75, 0.9)) * (1 - 0.062 * this.TRA.reduce((s, a) => s + len(t, a, 0.2), 0)) },
      sua(the, ta, vai) {
        const p = the.muc, n = the.nha, [X, Y] = this.tui(ta); n.nhinRot = 0; n.gx *= 0.7; for (const t of 'TP') n.tay[t] = NGHI_NH(phia(t)); tayToi(vai, the, 'nha', 'P', [X - 30, Y - 10], khoang(ta, 0.95, 2.6, 0.3), { k: 0.6, dai: 30 }); this.giay = nay((ta - 2.95) / 0.35) * (1 - muot((ta - 4.45) / 0.3)); tayToi(vai, the, 'nha', 'P', [500, 560], khoang(ta, 2.85, 4.75, 0.25), { k: 0.6, dai: 30 })
        tayToi(vai, the, 'muc', 'T', [X + 74, Y - 90], khoang(ta, 1.7, 2.9, 0.3), { k: 0.8 }); tayNhay(p, 'P', [40, -88], khoang(ta, 1.5, 2.7, 0.25)); p.q += 0.08 * rung(ta, 2.65, 18, 6); p.rot -= 5 * khoang(ta, 1.6, 2.5, 0.3)
        const u = kep((ta - 3.45) / 0.75); this.k = u; this.but = [532 + 84 * u, 600 + 12 * S(ta * 22) * (u > 0 && u < 1 ? 1 : 0)]; tayToi(vai, the, 'muc', 'T', [this.but[0] + 34, this.but[1] - 26], khoang(ta, 3, 4.5, 0.25), { k: 0.6 }); p.rot -= 6 * khoang(ta, 3, 4.5, 0.3)
        // Trả từng xu: mỗi lần cúi nhặt rồi ném, càng về sau càng còng.
        const met = muot((ta - 5) / 5); for (const a of this.TRA) { const v = khoang(ta, a - 0.2, a + 0.22, 0.12); if (v > 0) tayToi(vai, the, 'muc', 'T', [646, tron(846, 650, muot((ta - a + 0.06) / 0.2))], Math.max(v, 0.01), { k: 0.7 }); p.rot -= 3 * xung(ta, a - 0.1, a + 0.3); n.q += 0.03 * rung(ta, a + 0.62, 22, 8) } p.rot -= 9 * met * (1 - len(ta, 10.5, 0.4)); p.q += 0.13 * met * (1 - len(ta, 10.5, 0.4))
      },
      dung(x) {
        const troi = [doVat(x.sau, cham(0, 0, 50, '#f2b632')), doVat(x.sau, mien('M20-50A54 54 0 1 0 20 50A62 62 0 0 1 20-50Z', '#f7e2a4', 'stroke="#e3c877" stroke-width="5" stroke-linejoin="round"'))], dat = matDat(x, 806), nd = nhayNguoi(x, 'muc', ...this.NH), t = doVat(x.truoc, hinh('tuitien')), giay = doVat(x.truoc), bt = doVat(x.truoc, but()), tm = deTay(x, 'muc', nhapDo(...this.NH), x.truoc, 'T'), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const ngay = Math.max(0, ta - 5.05) / 0.86; troi.forEach((e, i) => { const u = (ngay % 2) - i; e.dat(tron(40, 984, u), 520 - 1660 * u * (1 - u), u > 0 && u < 1 && ta < 10.3 ? hien * kep(u * 8) * kep((1 - u) * 8) : 0) }) // ngày rồi đêm nối nhau trôi qua, nợ vẫn chưa hết
          dat(hien); nd(ta); const [X, Y] = this.tui(ta), k = this.co(ta), nh = 0.1 * rung(ta, 2.65, 18, 6); t.dat(X, Y, hien * k * (1 + nh) * (ta > 0.72 ? 1 : 0), 0, hien * k * (1 - nh)); viet(giay, giayKy(this.k)); giay.dat(562, 556, this.giay, -3); bt.dat(this.but[0], this.but[1], khoang(ta, 3.05, 4.45, 0.2)); tm(ta, the, this.D, ta > 3.15 && ta < 4.4 ? 1 : 0)
          let d = muiTo(536, 306, 0, 270, phong(ta, 1.2, 2.95)); for (const a of this.TRA) { const v = (ta - a) / 0.62; if (v > 0 && v < 1) { const [a1, b] = cung([628, 690], [256, 838], v, 200); d += `<g transform="translate(${f(a1)} ${f(b)}) rotate(${f(-v * 400)}) scale(${f(0.86 * kep((1 - v) * 6) * 100) / 100})">${xu()}</g>` } } viet(g, d)
        }
      },
    },
  })

  /* ---------- 挣: heo đất, máy tính, khay, chậu rửa ---------- */
  Object.assign(NHAN_VAT, {
    heodat: { ...NHAN_VAT.conlon, ten: 'Heo đất', mon: (k) => [...NHAN_VAT.conlon.mon(k), { lop: 'ao', thu: 1, goc: [24, -66], ve: hop(8, -64.5, 34, -60, 2, '#8f4350') + cham(30, -36, 7, '#f7ccd3') + cham(40, -30, 4, '#f7ccd3') + vach('M-50-14H60', '#d97f88', 3) }] },
    /** Mực vua mặc áo choàng tím: dùng khi trong cảnh đã có con khác nháy đỏ. */
    vuatim: { ...NHAN_VAT.vua, ten: 'Mực vua áo tím', mon: (k, w) => NHAN_VAT.vua.mon(k, w).map((q) => ({ ...q, ve: q.ve.replaceAll(M.son, M.tia) })) },
  })
  const banNho = () => hop(-214, 0, 214, 26, 8, GO_SANG, VIEN) + hop(-196, 26, -168, 112, 4, GO) + hop(168, 26, 196, 112, 4, GO)
  const latop = () => hop(-112, -118, 112, -6, 14, '#b4bfc1', VIEN) + hop(-138, -12, 138, 4, 6, '#8d999c') + cham(0, -62, 20, M.trang) + mien('M-7-72L11-62L-7-52Z', '#8d999c')
  const khayAn = (i) => mien('M-84-10H84Q80 6 60 6H-60Q-80 6-84-10Z', '#8d999c', VIEN) + (i ? hop(-56, -84, -14, -12, 6, '#dfeeee') + hop(-52, -58, -18, -14, 4, M.cam) + hop(8, -74, 50, -12, 6, '#dfeeee') + hop(12, -50, 46, -14, 4, M.luc) : mien('M-54-56Q0-44 54-56C50-30 34-14 20-12H-20C-34-14-50-30-54-56Z', M.cham) + E(0, -56, 54, 12, M.trang) + E(0, -57, 44, 8, '#e6b87a') + vach('M-16-78q8-10 0-20t0-20M16-78q8-10 0-20t0-20', M.trang, 7))
  const chauRua = () => mien('M-132-70Q0-54 132-70L108-6Q100 2 84 2H-84Q-100 2-108-6Z', M.lam, VIEN) + E(0, -70, 132, 17, '#cfe3ee')
  const diaTron = () => cham(0, 0, 62, M.trang, VIEN) + `<circle r="42" fill="none" stroke="${M.lam}" stroke-width="5"/>`

  /** Hộp sữa mái nhọn, đáy ở (0, 0), rộng 130 cao 230. */
  const hopSua = () => mien(goc([[-65, 0, 6], [-65, -160, 3], [-48, -206, 3], [-48, -228, 4], [48, -228, 4], [48, -206, 3], [65, -160, 3], [65, 0, 6]]), M.trang, VIEN) + mien('M-65-160L-48-206H48L65-160Z', M.lam) + hop(-48, -230, 48, -206, 4, M.cham) + mien('M-65-46Q-32-66 0-46T65-46V-6Q65 0 59 0H-59Q-65 0-65-6Z', M.lam) + mien('M0-136C16-112 22-102 22-90A22 22 0 0 1-22-90C-22-102-16-112 0-136Z', '#a9d0e4')
  const noBuoc = () => vach('M-65-84H65M0-160V0', VANG, 15) + `<g transform="translate(0 -84) scale(1.5)">${mien('M-3-2C-14-22-36-22-34-4C-34 12-14 12-3 2ZM3-2C14-22 36-22 34-4C34 12 14 12 3 2Z', VANG) + mien('M-4 2L-18 30L-6 26L0 4L6 26L18 30L4 2Z', VANG_DAM) + cham(0, 0, 7, VANG_DAM)}</g>`

  /** Thỏi vàng giả: cục đá cùng khổ, ngoài phủ tám mảnh sơn. Tâm (0, 0), rộng 190. */
  const daTrong = () => mien(outline([[-88, 48, 0.5], [-92, 20], [-72, -34], [-46, -50], [-8, -46], [30, -54], [62, -40], [80, -2], [90, 30], [84, 48, 0.5], [0, 51]]), '#8f9592', VIEN) + mien(outline([[62, -40], [80, -2], [90, 30], [84, 48, 0.4], [52, 49, 0.4], [60, 10]]), '#737a78') + vach('M-62-8L-44 6L-50 22M-10-28L6-14M22 18L38 26', '#6a706e', 6)
  const MANH = [[[-96, 50], [-83, 12], [-44, 4], [-30, 50]], [[-83, 12], [-70, -26], [-22, -26], [-44, 4]], [[-70, -26], [-54, -56], [-6, -56], [2, -26]], [[-6, -56], [54, -56], [70, -26], [2, -26]], [[-22, -26], [30, -26], [22, 8], [-44, 4]], [[-44, 4], [22, 8], [30, 50], [-30, 50]], [[30, -26], [70, -26], [84, 14], [22, 8]], [[22, 8], [84, 14], [96, 50], [30, 50]]]
  const mauManh = (i) => (i === 2 || i === 3 ? '#f7dc8c' : i >= 6 ? '#d9a42e' : VANG)
  const ria0 = (w = 9) => mien('M0-3C-8-13-24-12-30-1C-34 6-42 5-44-3C-48 10-36 17-24 13C-14 11-5 8 0 4C5 8 14 11 24 13C36 17 48 10 44-3C42 5 34 6 30-1C24-12 8-13 0-3Z', '#a8703c', vienGiay(w))
  Object.assign(DO_THEM, {
    /** Ria mép giả cong vút, giây a thì rời khỏi mặt (cảnh tự vẽ tiếp lúc rơi). */
    riagia: (k, a) => [{ lop: 'mat', thu: 0, theo: 0.9, lac: 0.4, goc: [0, -40], ve: `<g transform="translate(0 -38) scale(.42)">${ria0(6)}</g>`, sang: (t) => (t < a ? 1 : 0) }],
  })

  Object.assign(CANH, {
    挣: {
      lon: 5, dat: 884, D: 9.8, NH: [1.15, 3.85], XM: 340, XH: 776, VIEC: [[0.85, 2.6], [2.95, 4.75], [5.1, 6.85]], XU: [2.35, 4.5, 6.6], vai: { muc: { ai: 'muctinh', x: 340, them: ['mohoi 3.4 7.2'] }, heo: { ai: 'heodat', x: 776, y: 890, lon: 0.36 } },
      dien: ['0.4 heo nhin muc', '0.75 muc nhin xuong', '2.4 muc nhin heo', '2.95 muc nhin phai', '3.6 muc nhin trai', '4.1 muc nhin phai', '5.1 muc nhin xuong', '6.65 muc nhin heo', '3.02 heo mat vui 0.7', '5.17 heo mat vui 0.7', '7.27 heo mat vui 0.9', '7.5 muc mat vui 1.8', '8.2 heo nhin ta', '8.3 heo mat vui 1.1'],
      beo(t) { return this.XU.reduce((s, a) => s + nay((t - a - 0.62) / 0.35), 0) / 3 }, viec(t, i) { const [a, b] = this.VIEC[i]; return Math.max(0, Math.min(nay((t - a) / 0.35), muot((b - t) / 0.25))) },
      sua(the, ta, vai) {
        const p = the.muc, h = the.heo, hm = vai.heo.m, [v1, v2, v3] = [0, 1, 2].map((i) => kep(this.viec(ta, i))), cuoi = 1 - len(ta, this.D - 0.5, 0.4); hm.s0 ??= hm.s; hm.s = hm.s0 * (1 + 0.74 * this.beo(ta)); hm.x = this.XH - 26 * this.beo(ta); h.q += 0.14 * this.beo(ta) + this.XU.reduce((s, a) => s + 0.12 * rung(ta, a + 0.62, 20, 6), 0); h.nhinRot = 0
        // 1. Gõ phím lia lịa.
        for (const [t, s, o] of [['T', -1, 0], ['P', 1, PI]]) if (v1 > 0) tayToi(vai, the, 'muc', t, [this.XM + s * 112, 774 - 26 * Math.max(0, S(ta * 24 + o))], v1, { k: 0.9, tr: 1 }); p.q += 0.025 * S(ta * 24) * v1; p.gy *= 1 - 0.85 * Math.max(v1, v3)
        // 2. Hai tay hai khay, chạy bàn.
        const di2 = 46 * S((ta - 2.95) * 3.6) * v2, dang = v2 * Math.abs(C((ta - 2.95) * 3.6)); this.di = di2; if (v2 > 0) { DO_CANH.diBo(p, di2 / vai.muc.m.s, dang, 24); tayToi(vai, the, 'muc', 'P', [this.XM + 178 + di2, 512 + 6 * S(ta * 15)], v2, { k: 0.7 }); tayToi(vai, the, 'muc', 'T', [this.XM - 178 + di2, 566 - 6 * S(ta * 15)], v2, { k: 0.7 }) }
        // 3. Cọ đĩa.
        this.co = [this.XM + 14 + 34 * C(ta * 14), 748 + 24 * S(ta * 14)]; tayToi(vai, the, 'muc', 'T', [this.XM - 66, 764], v3, { k: 0.8, tr: 1 }); tayToi(vai, the, 'muc', 'P', this.co, v3, { k: 0.8, tr: 1 }); p.rot += 2 * S(ta * 14) * v3
        for (const a of this.XU) { p.dy -= 9 * xung(ta, a - 0.12, a + 0.25); p.q += 0.07 * rung(ta, a + 0.25, 18, 7) }
        const lau = khoang(ta, 7.3, 8.1, 0.25); tayNhay(p, 'T', [-18 + 10 * S(ta * 9), -78], lau, { tr: 1, k: 1.3, dai: 62 }); const vo = len(ta, 8.1, 0.35) * cuoi; tayToi(vai, the, 'muc', 'P', [hm.x - 124, 720 - 18 * Math.max(0, S(ta * 11)) * khoang(ta, 8.4, 9.2, 0.1)], vo, { k: 0.5 }); p.rot += 5 * vo
      },
      dung(x) {
        const dat = matDat(x, 806), nd = nhayNguoi(x, 'muc', ...this.NH), ban = doVat(x.truoc, banNho()), may = doVat(x.truoc, latop()), k0 = doVat(x.truoc, khayAn(0)), k1 = doVat(x.truoc, khayAn(1)), dia = doVat(x.truoc, diaTron()), bot = el(x.truoc, 'g'), chau = doVat(x.truoc, chauRua()), tm = deTay(x, 'muc', nhapDo(...this.NH)), mieng1 = doVat(x.truoc, hop(-26, -17, 26, 17, 8, VANG, VIEN)), xuG = el(null, 'g'), g = el(x.truoc, 'g'); x.vai.heo.m.g.before(xuG)
        return (ta, the, { hien }) => {
          dat(hien); nd(ta); const [v1, v2, v3] = [0, 1, 2].map((i) => this.viec(ta, i)), X = this.XM, b = Math.max(v1, v3); ban.dat(X, 790 + 120 * (1 - kep(b)), b); may.dat(X, 790, v1); k0.dat(X + 178 + this.di, 498 + 6 * S(ta * 15), v2, 5 * S(ta * 7.2)); k1.dat(X - 178 + this.di, 552 - 6 * S(ta * 15), v2, -5 * S(ta * 7.2)); chau.dat(X, 808, v3); dia.dat(X - 24, 750, v3); mieng1.dat(this.co[0], this.co[1] - 6, v3, 10 * S(ta * 14)); tm(ta, the, this.D, (v1 > 0.6 && ta < 2.45) || (v3 > 0.6 && ta < 6.75) ? 1 : 0)
          viet(bot, v3 > 0.05 ? Array.from({ length: 13 }, (_, i) => { const u = (ta * 0.8 + i * 0.37) % 1, bay = i > 7; return cham(f(X + (bay ? -150 + ((i * 97) % 300) + 14 * S(ta * 4 + i) : -112 + i * 32)), f(bay ? 724 - 250 * u : 736 - 8 * S(ta * 5 + i)), f(v3 * (bay ? (9 + (i % 3) * 5) * S(u * PI) : 22 + (i % 3) * 6)), bay ? '#cfe3ee' : M.trang) }).join('') : '')
          // Mỗi việc xong, một xu nảy lên khỏi đầu rồi rơi vào khe trên lưng heo.
          const m = x.vai.heo.m, [sx, sy] = m.raSan(the.heo, [21, -64]); let d = '', d1 = ''; this.XU.forEach((a) => { const u = (ta - a) / 0.62; if (u > 0 && u < 1) { const [cx, cy] = cung([X + 60, 300], [sx, sy - 10], u, 130); d1 += `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(360 * u)}) scale(${f(kep(u * 5) * 110) / 100})">${xu()}</g>` } d += toe(sx, sy, (ta - a - 0.6) / 0.3, { r: 34, d: 46, n: 6, g0: 190, g1: 350, mau: VANG }) }); viet(xuG, d1); viet(g, d)
        }
      },
    },

    /* ================= 赠: mua hộp sữa to, được tặng kèm hộp nhỏ thắt nơ ================= */
    赠: {
      lon: 4.2, dat: 884, D: 9.2, NH: [3.9, 8.2], vai: { nv: { ai: 'muctinh', x: 872, y: 752, lon: 0.86, them: ['aoban'] }, muc: { ai: 'muctinh', x: 238, them: ['aomau nghe', 'mieng -37:1.2 3.65 ha 4.6 cuoito 8.5 0'] } },
      dien: ['0.4 muc nhin nv', '0.6 nv nhin muc', '1.75 nv nhin xuong', '2.1 nv nhin muc', '2.75 muc mat vui 0.5', '2.95 nv mat nhayP 0.5', '3.4 nv nhin trai', '3.6 muc mat tron 0.75', '4.5 muc mat sao 1.6', '4.7 nv mat vui 1.3', '6.4 muc nhin xuong', '7 muc nhin ta', '7.1 muc mat vui 1.3', '7.3 nv nhin ta', '7.4 nv mat vui 1'],
      xu(t) { return di(t, [[1.0, [360, 760]], [1.4, [560, 600]], [1.65, [560, 600]], [1.95, [720, 620]]]) }, to(t) { return di(t, [[1.95, [688, 660]], [2.7, [500, 660]]]) }, be(t) { return di(t, [[3.0, [740, 900]], [3.45, [720, 540]], [3.9, [688, 660]]]) },
      sua(the, ta, vai) {
        const p = the.muc, n = the.nv, [a, b] = this.xu(ta), T = this.to(ta), B = this.be(ta), cuoi = 1 - len(ta, this.D - 0.45, 0.3)
        tayToi(vai, the, 'muc', 'P', [a - 22, b + 20], khoang(ta, 0.75, 1.8, 0.25), { k: 0.6 }); tayToi(vai, the, 'nv', 'T', [a + 26, b + 14], khoang(ta, 1.3, 2.0, 0.2), { k: 0.6, tr: 1 })
        tayToi(vai, the, 'nv', 'T', [T[0] + 66, T[1] - 96], khoang(ta, 1.9, 2.8, 0.2), { k: 0.8, tr: 1, dai: 60 }); tayToi(vai, the, 'nv', 'T', [B[0] + 40, B[1] - 6], khoang(ta, 3.0, 4.3, 0.22), { k: 0.5, tr: 1, dai: 24 })
        tayToi(vai, the, 'muc', 'P', [428, 636], len(ta, 4.6, 0.35) * cuoi, { k: 1.3, tr: 1, dai: 52 })
        n.rot -= 4 * khoang(ta, 3.4, 4.5, 0.3); p.rot += 4 * khoang(ta, 0.9, 1.7, 0.3) + 3 * len(ta, 4.6, 0.3) * cuoi; p.q += 0.06 * rung(ta, 2.7, 18, 6) + 0.09 * rung(ta, 4.55, 18, 6) - 0.05 * khoang(ta, 3.6, 4.4, 0.2)
        tayNhay(p, 'T', [-52, -72 + 4 * S(ta * 11)], khoang(ta, 4.7, 6.2, 0.25)); tayNhay(n, 'P', [36, -92 + 4 * S(ta * 13)], khoang(ta, 5.0, 6.6, 0.25), { dai: 52 })
      },
      dung(x) {
        // Hộp tặng: hộp nhỏ hơn hộp mua, thắt dải vàng, nơ to đội trên nắp.
        const NO = vach('M-65-84H65M0-160V0', VANG, 18) + `<g transform="translate(0 -250) scale(2.1)">${mien('M-3-2C-14-22-36-22-34-4C-34 12-14 12-3 2ZM3-2C14-22 36-22 34-4C34 12 14 12 3 2Z', VANG, `stroke="${VANG_DAM}" stroke-width="3"`) + mien('M-4 2L-14 16L-4 14L0 4L4 14L14 16L4 2Z', VANG_DAM) + cham(0, 0, 7, VANG_DAM)}</g>`
        const dat = matDat(x, 806), q = el(null, 'g'); x.vai.nv.m.g.after(q); const be = doVat(q, hopSua() + NO), do1 = doVat(q, doMau(hopSua(), { [M.trang]: M.son, [M.lam]: M.son, [M.cham]: M.son, '#a9d0e4': '#e58a78' }) + doMau(NO, { [VANG]: M.trang, [VANG_DAM]: '#eadfca' })), quay = doVat(q, hop(424, 660, 1000, 692, 9, GO_SANG) + hop(440, 692, 984, 874, 6, GO) + vach('M560 716V852M712 716V852M864 716V852', GO_DAM, 7)), to = doVat(q, hopSua()), xu1 = doVat(x.truoc, xu()), tm = deTay(x, 'muc', null, x.truoc, 'P'), tn = deTay(x, 'nv', null, x.truoc, 'T'), g = el(x.truoc, 'g'), nhay = nhapDo(...this.NH)
        return (ta, the, { hien }) => {
          dat(hien); quay.dat(0, 874 * (1 - hien), 1, 0, Math.max(0.02, hien)); const [a, b] = this.xu(ta), T = this.to(ta), B = this.be(ta)
          xu1.dat(a, b, hien * nay((ta - 0.8) / 0.3) * (1 - len(ta, 1.95, 0.2))); to.dat(T[0], T[1], 1.16 * hien * (1 + 0.05 * rung(ta, 2.7, 20, 6)))
          const k = ta < 3.0 ? 0 : 0.88 * hien * (1 + 0.1 * rung(ta, 3.9, 20, 5) + 0.06 * S(ta * 12) * khoang(ta, 4.0, 8.2, 0.3)); be.dat(B[0], B[1], k); const bat = nhay(ta) > 0.5; do1.dat(B[0], B[1], bat ? k : 0)
          tm(ta, the, this.D, ta > 4.75 && ta < this.D - 0.35 ? 1 : 0); tn(ta, the, this.D, (ta > 2.0 && ta < 2.75) || (ta > 3.1 && ta < 4.2) ? 1 : 0)
          viet(g, muiTo(560, 270, 180, 250, phong(ta, 4.1, 7)) + toe(B[0], B[1] - 110, (ta - 3.9) / 0.35, { r: 80, d: 44, n: 8, g0: 180, g1: 360, mau: VANG }) + (ta > 4.05 ? `<g transform="translate(595 ${f(540)}) scale(${f(nay((ta - 4.05) / 0.35) * hien * 140) / 100})">${cham(0, 0, 23, '#4f9450', VIEN) + vach('M-12 0H12M0-12V12', M.trang, 8)}</g>` : ''))
        }
      },
    },

    /* ================= 献: quỳ một gối, hai tay dâng viên ngọc sáng lên vua ================= */
    献: {
      lon: 4.6, dat: 890, D: 8.8, NH: [1.15, 4.75], vai: { vua: { ai: 'vuatim', x: 744, y: 792, lon: 0.72 }, muc: { ai: 'muctinh', x: 256 } },
      dien: ['0.4 muc nhin vua', '0.55 vua nhin muc', '1.9 vua nhin trai', '2.35 vua mat sao 2.6', '2.4 vua nhun 1.4', '5.1 vua nhin muc', '5.2 vua mat vui 1.2', '5.3 vua gat', '6 vua gat', '7.3 vua mat vui 1'],
      quy: (t) => len(t, 0.75, 0.5) * (1 - len(t, 7.9, 0.4)), ngoc(t) { return di(t, [[0.6, [330, 800]], [1.2, [352, 826]], [1.75, [352, 826]], [2.45, [352, 398]], [7.3, [352, 398]], [7.95, [330, 800]]]) },
      sua(the, ta, vai) {
        const p = the.muc, v = the.vua, k = this.quy(ta), cao = khoang(ta, 1.75, 7.6, 0.5), [X, Y] = this.ngoc(ta); p.dy += 13 * k; p.q += 0.13 * k + 0.05 * xung(ta, 1.35, 1.9) + 0.008 * S(ta * 2.4) * k; p.rot += 9 * k - 4 * xung(ta, 1.2, 1.9); p.nhinRot *= 0.3
        p.chan = (i, [a, b]) => [a + (i === 4 ? 17 : -11 - (4 - i) * 3) * k, b - 14 * k + (i === 4 ? 0 : 3 * k)]; p.gy = tron(p.gy, 0.8, k * (1 - cao)); p.gx = tron(p.gx, 0.15, cao); p.gy = tron(p.gy, -0.7, cao)
        const y = Y + 5 * S(ta * 2.2) * cao; this.Q = [X, y]; const cam = muot(ta / 0.4) * (1 - len(ta, this.D - 0.45, 0.3)); tayToi(vai, the, 'muc', 'T', [X - 44, y + 26], cam, { k: 0.5, tr: 1 }); tayToi(vai, the, 'muc', 'P', [X + 40, y + 30], cam, { k: tron(0.6, 1.5, cao), tr: 1 })
        v.rot -= 6 * khoang(ta, 2.3, 5, 0.4); tayNhay(v, 'P', [44, -70], khoang(ta, 2.45, 4.8, 0.25)); this.sang = khoang(ta, 1.9, 7.6, 0.4)
      },
      dung(x) {
        const dat = matDat(x, 830), bac = doVat(x.sau, hop(478, 852, 1000, 896, 6, '#b9a27a') + hop(504, 812, 974, 856, 6, '#cdb78c')), ngai = doVat(x.sau, doMau(DO_CANH.ngai('mau'), { '#a8412f': M.cham, '#c96a50': M.lam, '#f3d3c8': '#d9cfe4' })), rong = el(x.sau, 'g'), nd = nhayNguoi(x, 'muc', ...this.NH), soi = DO_CANH.nhuom(x, 'vua', '#8a7440'), vien1 = doVat(x.truoc, cham(0, 0, 48, '#eafaf4', VIEN) + mien('M-46 14A48 48 0 0 0 46 14Q0 34-46 14Z', '#a9d9cf') + E(-16, -18, 12, 8, M.trang) + `<circle r="48" fill="none" stroke="#6fb8ab" stroke-width="5"/>`), tm = deTay(x, 'muc', nhapDo(...this.NH)), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          dat(hien); nd(ta); bac.dat(0, 896 * (1 - hien), 1, 0, Math.max(0.02, hien)); ngai.dat(738, 816, 2.55 * hien); const [X, Y] = this.Q, sg = this.sang * kep(hien); soi(0.55 * sg * (0.85 + 0.15 * S(ta * 5)))
          viet(rong, sg > 0.02 ? `<g transform="translate(${f(X)} ${f(Y)})">` + cham(0, 0, f(108 * sg), '#f7eebc') + Array.from({ length: 12 }, (_, i) => { const a = (i * PI) / 6 + ta * 0.22, l = (i % 2 ? 170 : 204) * sg * (1 + 0.05 * S(ta * 5 + i)); return mien(`M${f(C(a - 0.1) * 84)} ${f(S(a - 0.1) * 84)}L${f(C(a) * l)} ${f(S(a) * l)}L${f(C(a + 0.1) * 84)} ${f(S(a + 0.1) * 84)}Z`, '#f7eebc') }).join('') + '</g>' : ''); vien1.dat(X, Y, hien * (1 + 0.12 * rung(ta, 2.45, 20, 5))); tm(ta, the, this.D, ta > 0.35 && ta < this.D - 0.35 ? 1 : 0); viet(g, muiTo(536, 236, 14, 210, phong(ta, 2.5, 7)))
        }
      },
    },

    /* ================= 骗: bán thỏi vàng sơn, chuồn mất, lớp sơn tróc ra lộ cục đá ================= */
    骗: {
      lon: 4.8, dat: 884, D: 10.8, NH: [1.15, 3.85], CHUON: 3.6, TROC: [4.75, 5.15, 5.45, 5.7, 5.9, 6.05, 6.2, 6.35], NGA: 7.05, vai: { muc: { ai: 'muctinh', x: 250, them: ['riagia 3.55', 'mieng -31:0.9 2.6 cuoi 3.3 0 4.2 cuoito 10.3 0'] }, khach: { ai: 'muctinh', x: 610, lon: 0.92, them: ['aomau cham', 'mieng -37:1.2 1.7 cuoi 4.75 0 6.4 hato 7.6 meo 10.3 0'] } },
      dien: ['0.4 muc nhin trai', '0.85 muc nhin phai', '1.25 muc nhin khach', '1.6 muc mat nhayT 0.5', '2.75 muc mat gian 1.2', '3.9 muc nhin khach', '4.3 muc mat vui 6.4', '0.6 khach nhin muc', '1.55 khach mat sao 1.4', '3.5 khach nhin xuong', '3.7 khach mat vui 0.9', '4.8 khach nhin xuong', '5.2 khach mat tron 1.1', '6.35 khach mat hoang 0.95', '7.35 khach mat xoay 1.7', '9.1 khach mat buon 1.4'],
      vang(t) { const a = di(t, [[0.9, [350, 800]], [1.3, [430, 640]], [2.15, [430, 640]], [2.7, [604, 822]]]), u = kep((t - this.NGA) / 0.55); return u > 0 ? [tron(604, 468, u), 822 + 72 * u * u - 26 * xung(t, this.NGA + 0.55, this.NGA + 0.8), -200 * u] : [...a, 0] }, tien(t) { return di(t, [[1.9, [530, 840]], [2.3, [440, 760]], [2.45, [440, 760]], [2.9, [174, 838]]]) },
      sua(the, ta, vai) {
        const p = the.muc, k = the.khach, G = this.vang(ta), c = this.CHUON, nga = ta < this.NGA ? 0 : kep((ta - this.NGA) / 0.5) ** 2, day = len(ta, 9.35, 0.6)
        // Mực gian lén bỏ đi chậm, ôm túi tiền, ngoái lại cười.
        buoc(vai, the, 'muc', ta, [[c, 250], [c + 4.2, 164, 884, 0.76], [11, 164, 884, 0.76]], { dai: 14 }); p.nhinRot *= 0.4; const lui = khoang(ta, c, 10.3, 0.3); p.gx = tron(p.gx, 1, lui); p.rot -= 6 * lui; p.q += 0.025 * Math.abs(S(ta * 6)) * khoang(ta, c, c + 4.2, 0.2)
        const T = this.tui(ta, vai)
        tayToi(vai, the, 'muc', 'P', [G[0] - 84, G[1] + 40], khoang(ta, 0.8, 2.5, 0.3), { k: 0.7 }); tayToi(vai, the, 'khach', 'T', [G[0] - 60, G[1] + 40], khoang(ta, 2.2, this.NGA, 0.25), { k: 0.8, tr: 1 }); tayToi(vai, the, 'khach', 'P', [G[0] + 84, G[1] + 26], khoang(ta, 2.5, this.NGA, 0.25), { k: 0.9, tr: 1 })
        tayToi(vai, the, 'muc', 'T', [T[0] + 26 * T[2], T[1] - 70 * T[2]], len(ta, 2.35, 0.3), { k: 0.8, tr: 1 }); tayToi(vai, the, 'khach', 'T', [T[0] + 30, T[1] - 60], khoang(ta, 1.75, 2.45, 0.2), { k: 0.6 }); p.rot += 5 * khoang(ta, 1.1, 2.4, 0.3) - 4 * khoang(ta, 0.45, 1.05, 0.2); p.q += 0.06 * khoang(ta, c - 0.35, c + 0.1, 0.12)
        // Khách mừng, rồi sững người, rồi ngã ngửa, chân chổng lên giật giật.
        k.q += 0.05 * Math.max(0, S(ta * 9)) * khoang(ta, 3.6, 4.6, 0.2) - 0.05 * khoang(ta, 6.35, 7, 0.15) + 0.12 * rung(ta, this.NGA + 0.5, 20, 6); k.dx += 0.9 * S(ta * 46) * khoang(ta, 6.4, this.NGA, 0.1); const g = nga * (1 - day); k.rot += 34 * g; k.dy -= 8 * g; k.dx += 6 * g; k.dat = 1 - g
        if (g > 0.02) { k.chan = (i, [a, b]) => [a * (1 + 0.35 * g), b + (3 + 5 * S(ta * 12 + i * 1.7) * khoang(ta, this.NGA + 0.5, 9.2, 0.3)) * g]; tayNhay(k, 'T', [-46, -78], g); tayNhay(k, 'P', [30, -88], g) }
      },
      /** Túi tiền [x, y, cỡ]: đưa qua đưa lại, rồi đi theo mực gian. */
      tui(t, vai) { if (t < 2.9) return [...this.tien(t), 1]; const m = vai.muc.m, k = m.x < 250 ? 1 - 0.24 * kep((250 - m.x) / 86) : 1; return [m.x - 76 * k, 884 - 46 * k, k] },
      dung(x) {
        const MAT_DA = [-22, 22].map((X) => cham(X, -2, 15, M.trang) + cham(X + 4, -6, 7, M.muc)).join('') + vach('M-16 26Q0 34 16 24', M.muc, 5), tam = MANH.map((m) => [(m[0][0] + m[2][0]) / 2, (m[0][1] + m[2][1]) / 2]), dat = matDat(x, 806), nd = nhayNguoi(x, 'muc', ...this.NH), v = doVat(x.truoc, daTrong() + MAT_DA), son = MANH.map((m, i) => doVat(x.truoc, `<g transform="translate(${f(-tam[i][0])} ${f(-tam[i][1])})">${mien('M' + m.map((q) => q.join(' ')).join('L') + 'Z', mauManh(i), `stroke="${mauManh(i)}" stroke-width="3" stroke-linejoin="round"`)}</g>`)), lap = doVat(x.truoc, vach('M-64-14L-78 26', '#f7dc8c', 8)), tui = doVat(x.truoc, hinh('tuitien')), ria = doVat(x.truoc, ria0()), tk = deTay(x, 'khach', null), tm = deTay(x, 'muc', nhapDo(...this.NH), x.truoc, 'T'), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          dat(hien); nd(ta); const [X, Y, r] = this.vang(ta), h = hien * nay((ta - 0.85) / 0.35), run = 4 * S(ta * 40) * khoang(ta, 4.55, 6.4, 0.15); v.dat(X + run, Y, h * 0.94, r)
          son.forEach((e, i) => { const a = this.TROC[i], u = ta - a; if (u < 0) return e.dat(X + run + tam[i][0] * h, Y + tam[i][1] * h, h); const n = 0.55 + 0.05 * (i % 3), w = Math.min(1, u / n), s1 = i % 2 ? 1 : -1; e.dat(X + tam[i][0] + s1 * (26 + i * 11) * w - (ta > this.NGA ? X - 604 : 0), tron((ta > this.NGA ? 822 : Y) + tam[i][1], 896 + (i % 3) * 14, w * w) - 40 * S(w * PI), hien, s1 * 150 * w, hien * (1 - 0.55 * w)) }); lap.dat(X + run, Y, ta < this.TROC[0] ? h : 0)
          const T = this.tui(ta, x.vai); tui.dat(T[0], T[1] + 30 * T[2], 1.15 * T[2] * hien * nay((ta - 1.7) / 0.3)); tk(ta, the, this.D, ta > 2.45 && ta < this.NGA ? 1 : 0); tm(ta, the, this.D, ta > 2.6 && ta < this.D - 0.35 ? 1 : 0)
          const w = kep((ta - 3.55) / 1.15); ria.dat(tron(250, 328, w) + 42 * S(w * 9) * (1 - w), tron(735, 896, w), ta > 3.55 ? 1.7 * Math.min(1, hien) : 0, 24 * S(w * 9) * (1 - w) - 8 * w)
          let d = ''; if (ta > 1.2 && ta < 4.7) for (const [a, b, o] of [[-104, -52, 0], [98, -70, 1.7], [112, 30, 3.1]]) { const z = Math.max(0, S(ta * 5 + o)); d += `<g transform="translate(${f(X + a)} ${f(Y + b)}) scale(${f(z * kep((ta - 1.2) * 4) * kep((4.7 - ta) * 4) * 100) / 100})">${mien('M0-24Q3-3 24 0Q3 3 0 24Q-3 3-24 0Q-3-3 0-24Z', M.trang)}</g>` }
          d += DO_CANH.bui(640, 884, (ta - this.NGA - 0.42) / 0.7, 1.5) + toe(830, 850, (ta - this.NGA - 0.52) / 0.3, { r: 80, d: 50, n: 7, g0: 180, g1: 360 }) + muiTo(512, 296, 0, 270, phong(ta, 1.5, 3.3)); viet(g, d)
        }
      },
    },
  })
  function ngoiSao(r) { return mien(goc(Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + (i * PI) / 5, q = i % 2 ? r * 0.45 : r; return [C(a) * q, S(a) * q, r * 0.1] })), VANG) }

  DO_CANH.muaBan = { hinh, doVat, deTay, kem }
}
