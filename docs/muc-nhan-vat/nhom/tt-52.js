/* CHỮ TRỪU TƯỢNG · 52. Đơn vị đếm, đo   (giao-viec-23.md)
   Mẻ 1: 个 条 块 片 件 支 颗 辆 匹. Chín cảnh chung một phép đếm (mucDem + soDem), mỗi chữ một sân khấu, một cách vào, một màu số. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung } = DO_CANH.tien, { toe, so } = DO_CANH.dt
  const M = MAU_SAC
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s, ky = k) => (Math.abs(k) <= 0.01 || Math.abs(ky) <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const VT = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const bong = (X, Y, r, a = 0.18) => (r < 2 ? '' : `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="${f(r)}" ry="${f(r * 0.13)}" fill="#000" opacity="${r2(a)}"/>`)
  /** Vào êm: 0…1, nhanh lúc đầu, đứng êm lúc cuối. */
  const em = (u) => 1 - (1 - kep(u)) ** 3
  /** Vai phụ mờ đi cùng lúc với đồ vẽ đè ở cuối màn, để không còn lại món mất mắt. */
  const tanCuoi = (ta) => kep((DAI - 0.1 - ta) / 0.4)
  const chop = (t, l = 0) => ((t + l) % 2.7 < 0.13 ? 'nham' : 'tron')
  /** Đôi mắt của đồ vật: tâm (x, y), cách nhau 2·dx, bán kính r. */
  const mat2 = (x, y, dx, r, { gx = 0, gy = 0, kieu = 'tron', mau = M.muc } = {}) => [-1, 1].map((s) => {
    const X = x + s * dx, w = r * 0.76
    if (kieu === 'vui') return vach(`M${f(X - w)} ${f(y + r * 0.3)}Q${f(X)} ${f(y - r * 0.95)} ${f(X + w)} ${f(y + r * 0.3)}`, mau, r * 0.42)
    if (kieu === 'nham') return vach(`M${f(X - w)} ${f(y)}H${f(X + w)}`, mau, r * 0.42)
    return cham(f(X), f(y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.34), f(y + gy * r * 0.34), f(r * 0.55), M.muc) + cham(f(X + gx * r * 0.34 - r * 0.2), f(y + gy * r * 0.34 - r * 0.22), f(r * 0.18), M.trang)
  }).join('')
  const theo = (m, p, s) => `<g transform="matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})">${s}</g>`
  const anMat = (m) => m.mat.forEach((e) => { e.style.display = 'none' })
  /** Nhóm vẽ chèn ngay trước mực chính: che được vai phụ, không che mực. */
  const truocVaiPhu = (x) => { const g = el(x.truoc, 'g'); x.vai.muc.m.g.before(g); return (s) => sua1(g, s) }

  /* ---------- Phép đếm dùng chung ---------- */
  const NHIP = [2, 3.35, 4.7], LAI = 5.65, DAI = 8, SAN = 978
  /** Mắt đồ vật: cười khi vừa được đếm và từ lúc đếm lại. */
  const kieuMat = (ta, i) => ((ta > NHIP[i] && ta < NHIP[i] + 0.8) || ta > LAI + i * 0.3 ? 'vui' : chop(ta, i * 0.9))
  const nayLai = (ta, i) => xung(ta, LAI + i * 0.3, LAI + i * 0.3 + 0.34)
  /** Ba con số 1, 2, 3 nảy lên ngay trên món, kèm tia "tách". cho: [[x, y] × 3]. */
  const soDem = (ta, cho, mau, tia = '#fffdf6', r = 64) => cho.map(([X, Y], i) => {
    if (ta < NHIP[i]) return ''
    const u = (ta - NHIP[i]) / 0.35, n = nayLai(ta, i)
    return toe(X, Y, (ta - NHIP[i]) / 0.45, { n: 10, r: r + 16, d: 40, w: 14, mau: tia }) + toe(X, Y, (ta - LAI - i * 0.3 - 0.12) / 0.4, { n: 8, r: r + 18, d: 34, w: 12, mau: tia }) +
      G(X, Y - 20 * n, 0, nay(u) * (1 + 0.2 * n), cham(0, 0, r, mau, 'stroke="#fffdf6" stroke-width="10"') + so(0, 0, i + 1, r * 1.45, '#fffdf6'))
  }).join('')
  /** Mực đếm: nhảy tới dưới từng món (X[i]), ngước nhìn, trỏ chót tua lên, rồi về giữa điểm lại một lượt. cho: chỗ ba con số. */
  const mucDem = (p, m, ta, X, cho) => {
    const K = [[0, 512], [NHIP[0] - 0.95, 512], [NHIP[0] - 0.55, X[0]], [NHIP[1] - 0.8, X[0]], [NHIP[1] - 0.42, X[1]], [NHIP[2] - 0.8, X[1]], [NHIP[2] - 0.42, X[2]], [LAI - 0.4, X[2]], [LAI - 0.05, 512]]
    let mx = K[0][1]
    for (let i = 1; i < K.length; i++) {
      const [a, A] = K[i - 1], [b, B] = K[i]
      if (ta >= a) mx = tron(A, B, muot((ta - a) / (b - a)))
      if (Math.abs(B - A) > 20) p.dy -= 13 * xung(ta, a, b)
    }
    m.x = mx
    const tro = (i, u) => {
      if (u <= 0.01) return
      const [IX, IY] = cho[i], s = IX >= mx ? 1 : -1, t = s > 0 ? 'P' : 'T', e = kep(Math.atan2(SAN - 100 - IY, Math.max(1, Math.abs(IX - mx))), 0.35, 0.95)
      p.tay[t] = phaTay(p.tay[t], { c: [s * (24 + 50 * C(e)), -28 - 60 * S(e)], k: 0.35, dai: 62, nghi: false }, u)
    }
    for (let i = 0; i < 3; i++) {
      tro(i, khoang(ta, NHIP[i] - 0.2, NHIP[i] + 0.45, 0.18))
      if (ta > NHIP[i] - 0.8 && ta < NHIP[i] + 0.45) { p.gx = kep((cho[i][0] - mx) / 220, -1, 1); p.gy = -1 }
      const r = LAI + i * 0.3
      p.dy -= 9 * nayLai(ta, i); p.q += 0.06 * xung(ta, r + 0.3, r + 0.42)
      if (ta > r - 0.05 && ta < r + 0.3) { p.gx = kep((cho[i][0] - mx) / 260, -1, 1); p.gy = -0.9 }
      tro(i, khoang(ta, r - 0.08, r + 0.34, 0.1))
    }
    const mung = len(ta, LAI + 1, 0.25)
    if (mung > 0) {
      for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 52, -62 + 6 * S(ta * 9) * (1 - len(ta, 7.1, 0.4))], k: 0.7, nghi: false }, mung)
      p.mat = 'vui'; p.gx = 0; p.gy = 0; p.dy -= 14 * xung(ta, LAI + 1.05, LAI + 1.4)
    }
  }
  const MIENG = 'mieng 0 cuoi 1.1 o 1.5 cuoi 2.0 cuoito 2.5 o 2.85 cuoi 3.35 cuoito 3.85 o 4.2 cuoi 4.7 cuoito 8'
  const MUC_DEM = (x = 512) => ({ ai: 'muctinh', x, y: SAN, lon: 3.25, them: [MIENG] })
  const canhDem = (them) => ({ lon: 1, dat: SAN, D: DAI, ...them })

  /* ================= 个: trong hộp nhảy ra một mực con, một quả táo, một cái chuông ================= */
  const CHO_GE = [182, 414, 646], SO_GE = CHO_GE.map((X) => [X, 190]), BAN_GE = 548
  CANH.个 = canhDem({
    vai: { con: { ai: 'muctinh', x: 182, y: BAN_GE, lon: 2.05, rieng: 1, them: ['aomau luc', 'mieng 0 cuoito'] }, tao: { ai: 'tao', x: 414, y: BAN_GE, lon: 2.05, rieng: 1 }, chuong: { ai: 'chuong', x: 646, y: BAN_GE, lon: 1.72, rieng: 1 }, muc: MUC_DEM() },
    dien: [],
    sua(the, ta, vai) {
      mucDem(the.muc, vai.muc.m, ta, [290, 500, 690], SO_GE)
      ;['con', 'tao', 'chuong'].forEach((k, i) => {
        const q = the[k], m = vai[k].m, t0 = NHIP[i] - 0.75, u = kep((ta - t0) / 0.6)
        q.hien = ta < t0 ? 0 : 0.45 + 0.55 * muot(u * 2.2); q.dat = 0; q.mo = tanCuoi(ta)
        m.x = tron(876, CHO_GE[i], u); m.y = tron(530, BAN_GE, u) - 270 * S(u * PI)
        q.rot += -12 * S(u * PI) + (k === 'chuong' ? 9 * rung(ta, NHIP[i] - 0.15, 14, 3.5) + 12 * nayLai(ta, i) * S(ta * 30) : 0)
        q.q += -0.1 * S(u * PI) + 0.2 * xung(ta, t0 + 0.6, t0 + 0.82); q.dy -= (20 * nayLai(ta, i)) / m.s * 1.6
        q.gy = 0.2
        if (k === 'con') { q.mat = kieuMat(ta, i) === 'vui' ? 'vui' : null; const z = len(ta, t0 + 0.65, 0.2); q.tay.P = phaTay(q.tay.P, { c: [50, -70 + 7 * S(ta * 10)], k: 0.9, nghi: false }, z * khoang(ta, t0 + 0.6, 7.6, 0.2)) }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = truocVaiPhu(x), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#fbdc8b') + [0, 1, 2, 3, 4, 5, 6].map((i) => net(`M${80 + i * 160} -20V540`, '#f7d273', 44)).join('') + hop(-20, 900, 1044, 1044, 0, '#e7b777') + net('M-20 900H1044', '#b98448', 9)
        // Sân khấu: mặt bục, thành bục, màn đỏ hai bên.
        s += hop(12, 590, 1012, 920, 10, '#b4503c') + [0, 1, 2, 3, 4, 5].map((i) => hop(52 + i * 158, 640, 182 + i * 158, 872, 16, '#a3432f')).join('') + hop(-10, 545, 1034, 604, 14, '#d99c55', VT)
        for (const b of [-1, 1]) s += mien(`M${512 + b * 540} -20L${512 + b * 452} -20Q${512 + b * 478} 260 ${512 + b * 500} 330Q${512 + b * 470} 420 ${512 + b * 466} 548H${512 + b * 540}Z`, '#c23a34', VT) + net(`M${512 + b * 540} 332H${512 + b * 494}`, '#f2b632', 16)
        s += mien('M-20 -20H1044V34' + [6, 5, 4, 3, 2, 1, 0, -1].map((i) => `Q${i * 152 + 36} 96 ${i * 152 - 40} 34`).join('') + 'Z', '#c23a34', VT)
        for (let i = 0; i < 3; i++) if (ta > NHIP[i] - 0.15) s += bong(CHO_GE[i], 550, 105, 0.24)
        // Lưng hộp và nắp mở.
        s += G(742, 0, 0, 1, mien('M46 400L4 344L62 322L112 392Z', '#a77bd1', VT) + mien('M222 400L250 340L196 318L156 392Z', '#a77bd1', VT) + hop(44, 390, 224, 500, 8, '#5d3785', VT))
        sau(mo(h, s))
        let o = ''
        for (const [k, i, X, Y, d, r] of [['tao', 1, 0, -50, 17, 10], ['chuong', 2, 0, -66, 17, 11]]) {
          const m = x.vai[k].m, q = the[k]; anMat(m)
          if (q.hien > 0.01) o += theo(m, q, mat2(X, Y, d, r, { gy: 0.3, kieu: kieuMat(ta, i) }) + net(`M-9 ${Y + 19}Q0 ${Y + 27} 9 ${Y + 19}`, M.muc, 4.5))
        }
        const lac = 3 * (rung(ta, NHIP[0] - 0.75, 22, 6) + rung(ta, NHIP[1] - 0.75, 22, 6) + rung(ta, NHIP[2] - 0.75, 22, 6))
        o += G(876, 548, lac, 1, hop(-96, -112, 96, 0, 12, '#8a5ab8', VT) + net('M-96-82H96', '#f2b632', 18) + net('M0-112V0', '#f2b632', 18))
        ve(mo(h, o))
        tren(mo(h, soDem(ta, SO_GE, '#8a4bc0', '#c8641e')))
      }
    },
  })

  /* ================= 条: rắn, khăn, cá duỗi dài hết cỡ trên ba tầng kệ ================= */
  const KE_Y = [215, 390, 565], SO_TIAO = KE_Y.map((y) => [108, y - 66]), DAU = 196
  /** Thân thuôn dài nằm trên mặt kệ y, từ x0 tới x1; a: độ uốn lượn. */
  const conRan = (x0, x1, y, a, ta) => {
    const P = [], L = x1 - 56 - x0
    for (let i = 0; i <= 40; i++) { const u = i / 40; P.push([x0 + L * u, y - 30 - a * (1 + S(u * PI * 5 - ta * 2)) * (1 - u ** 4), 6 + 24 * Math.min(1, u * 2.4)]) }
    const d = 'M' + [...P.map(([X, Y, w]) => `${f(X)} ${f(Y - w)}`), ...P.map(([X, Y, w]) => `${f(X)} ${f(Y + w)}`).reverse()].join('L') + 'Z'
    let s = mien(d, '#66ad4c', VT)
    for (let i = 5; i < 36; i += 5) { const [X, Y, w] = P[i]; s += net(`M${f(X - 5)} ${f(Y - w + 6)}L${f(X + 5)} ${f(Y + w - 6)}`, '#3f7a35', 13) }
    const X = x1 - 58, Y = y - 46
    return s + `<ellipse cx="${f(X)}" cy="${Y}" rx="58" ry="46" fill="#66ad4c" ${VT}/>` + (S(ta * 9) > -0.2 ? net(`M${f(X + 56)} ${Y + 14}h24l13-10m-13 10l13 10`, '#e2402f', 7) : '') + net(`M${f(X + 12)} ${Y + 22}Q${f(X + 30)} ${Y + 32} ${f(X + 46)} ${Y + 18}`, M.muc, 6) + mat2(X + 6, Y - 12, 20, 16, { gx: -0.3, kieu: kieuMat(ta, 0) })
  }
  const khanDai = (x0, x1, y, a, ta) => {
    const L = x1 - x0 - 40, X0 = x0 + 20, song = (u) => -a * (1 + S(u * PI * 4 - ta * 2.4)) * 0.7
    const canh = (dy) => Array.from({ length: 25 }, (_, i) => `${f(X0 + (L * i) / 24)} ${f(y - dy + song(i / 24))}`)
    let s = ''
    for (const [u, sg] of [[0, -1], [1, 1]]) for (let j = 0; j < 5; j++) s += net(`M${f(X0 + L * u)} ${f(y - 68 + j * 15 + song(u))}h${sg * 24}`, '#c23a34', 9)
    s += mien('M' + [...canh(80), ...canh(2).reverse()].join('L') + 'Z', '#e2554a', VT)
    for (let i = 1; i < 8; i++) { const u = i / 9; s += net(`M${f(X0 + L * u)} ${f(y - 72 + song(u))}v62`, i % 2 ? '#fff0d0' : '#f2b632', Math.max(8, L * 0.028)) }
    const Y = y - 46 + song(0.9)
    return s + hop(x1 - 138, Y - 30, x1 - 28, Y + 34, 26, '#e2554a') + mat2(x1 - 82, Y - 8, 22, 16, { gx: -0.3, kieu: kieuMat(ta, 1) }) + net(`M${f(x1 - 94)} ${f(Y + 18)}q12 10 24 0`, M.muc, 6)
  }
  const caDai = (x0, x1, y, a, ta) => {
    const Y = y - 52, L = x1 - x0, v = 12 * S(ta * 8) * a * 0.12
    const d = `M${f(x0 + 62)} ${Y - 13}C${f(x0 + L * 0.3)} ${Y - 56} ${f(x1 - 110)} ${Y - 78} ${f(x1)} ${Y}C${f(x1 - 100)} ${Y + 72} ${f(x0 + L * 0.3)} ${Y + 50} ${f(x0 + 62)} ${Y + 13}Z`
    let s = mien(`M${f(x0 + 84)} ${Y}L${f(x0)} ${f(Y - 60 + v)}Q${f(x0 + 34)} ${Y} ${f(x0)} ${f(Y + 50 + v)}Z`, '#d9561f', VT) + mien(`M${f(x0 + L * 0.34)} ${Y - 34}Q${f(x0 + L * 0.42)} ${Y - 92} ${f(x0 + L * 0.66)} ${Y - 48}Z`, '#d9561f', VT) + mien(d, '#f58c36', VT)
    for (let i = 0; i < 3; i++) { const X = x0 + L * (0.26 + i * 0.13); s += net(`M${f(X)} ${Y - 26}q18 24 0 48`, '#fff0d0', Math.max(8, L * 0.02)) }
    s += net(`M${f(x1 - 138)} ${Y - 44}Q${f(x1 - 106)} ${Y} ${f(x1 - 138)} ${Y + 36}`, '#c8481a', 10) + mien(`M${f(x1 - 164)} ${Y + 6}Q${f(x1 - 216)} ${Y + 20} ${f(x1 - 214)} ${Y + 46}Q${f(x1 - 174)} ${Y + 40} ${f(x1 - 150)} ${Y + 20}Z`, '#d9561f')
    return s + mat2(x1 - 70, Y - 14, 19, 16, { gx: -0.3, kieu: kieuMat(ta, 2) }) + net(`M${f(x1 - 44)} ${Y + 20}q18 10 32-8`, M.muc, 7)
  }
  CANH.条 = canhDem({
    vai: { muc: MUC_DEM() },
    dien: [],
    sua(the, ta, vai) { mucDem(the.muc, vai.muc.m, ta, [300, 360, 420], SO_TIAO) },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#cfe6f5') + hop(-20, 900, 1044, 1044, 0, '#e3b579') + net('M-20 900H1044', '#a87a45', 9)
        s += hop(22, 30, 46, 910, 10, '#9a6535') + hop(978, 30, 1002, 910, 10, '#9a6535')
        for (const y of KE_Y) s += hop(30, y, 994, y + 24, 8, '#b9804c', VT)
        ;[conRan, khanDai, caDai].forEach((ve, i) => {
          const hien_ = NHIP[i] - 0.82, u = kep((ta - hien_) / 0.25); if (ta < hien_) return
          const k = (ta - NHIP[i] + 0.5) / 0.46, L = tron(170, 716, k <= 0 ? 0 : nay(kep(k))) + 22 * nayLai(ta, i), y = KE_Y[i] - 60 * (1 - u * u)
          s += bong(DAU + L / 2, KE_Y[i] + 3, L * 0.46) + mo(u * 2, ve(DAU, DAU + L, y - (i === 0 ? 0 : 2), tron(17, i === 0 ? 7 : i === 1 ? 5 : 3, muot(k)), ta))
          if (k > 0 && k < 1.3) { const X = Math.min(DAU + L + 14, 964); s += mo(1 - kep(k - 0.8) * 2, net(`M${f(X)} ${y - 70}h24M${f(X + 4)} ${y - 46}h32M${f(X)} ${y - 22}h24`, '#4a86ad', 9)) }
        })
        sau(mo(h, s))
        tren(mo(h, soDem(ta, SO_TIAO, '#1f8a70', '#1f6f9a', 58)))
      }
    },
  })

  /* ================= 块: đậu phụ, xà phòng, sô cô la rơi "bịch" xuống quầy ================= */
  const CHO_KUAI = [182, 500, 820], SO_KUAI = CHO_KUAI.map((X) => [X, 196]), QUAY = 560
  const cucVuong = (mt, mTren, mBen, hoa) => mien('M-112-176L-72-218H112L72-176Z', mTren, VT) + mien('M72-176L112-218V-42L72 0Z', mBen, VT) + hop(-112, -176, 72, 0, 16, mt, VT) + hoa
  const CUC = [
    () => cucVuong('#fdf7e6', '#fffdf6', '#e3d6b2', [[-84, -150, 6], [-60, -28, 8], [44, -136, 7], [48, -40, 5], [-92, -70, 5]].map(([a, b, r]) => cham(a, b, r, '#e6d9b6')).join('')),
    () => cucVuong('#f48fae', '#f9bccd', '#d0668a', `<ellipse cx="-20" cy="-86" rx="72" ry="68" fill="none" stroke="#fbc9d7" stroke-width="10"/>`) + [[60, -218, 24], [100, -244, 15], [28, -236, 11]].map(([a, b, r]) => cham(a, b, r, '#e8f7ff', 'stroke="#fffdf6" stroke-width="5"')).join(''),
    () => cucVuong('#6f4027', '#8e5a3a', '#4c2a19', net('M-20-168V-10M-104-88H64', '#4c2a19', 9) + net('M-98-162h62M-6-162h62', '#a4714f', 8)),
  ]
  CANH.块 = canhDem({
    vai: { muc: MUC_DEM() },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc
      mucDem(p, vai.muc.m, ta, [300, 530, 730], SO_KUAI)
      for (let i = 0; i < 3; i++) { const t = NHIP[i] - 0.36; p.dy -= 11 * xung(ta, t, t + 0.25); if (ta > t && ta < t + 0.22) p.mat = 'chat' }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), dap = [0, 1, 2].reduce((a, i) => a + rung(ta, NHIP[i] - 0.36, 34, 11), 0) * 9
        let s = nen('#86cbc0') + [1, 2, 3, 4, 5].map((i) => net(`M-20 ${i * 110 - 30}H1044`, '#95d3c9', 8)).join('') + [1, 2, 3, 4, 5, 6, 7].map((i) => net(`M${i * 130 - 10} -20V560`, '#95d3c9', 8)).join('')
        s += hop(-20, 900, 1044, 1044, 0, '#4f8f86') + hop(30, 590, 994, 930, 10, '#d79a5c') + net('M350 620V900M674 620V900', '#b57a40', 10) + cham(316, 750, 14, '#8a5a30') + cham(708, 750, 14, '#8a5a30')
        s += G(0, dap, 0, 1, hop(-10, QUAY, 1034, QUAY + 46, 14, '#b0713c', VT))
        for (let i = 0; i < 3; i++) {
          const t0 = NHIP[i] - 0.66, t = NHIP[i] - 0.36; if (ta < t0) continue
          const u = kep((ta - t0) / 0.3), roi = 310 * (1 - u * u), be = xung(ta, t, t + 0.2), n = nayLai(ta, i), Y = QUAY + dap - roi - 26 * n, X = CHO_KUAI[i]
          s += bong(X, QUAY + dap + 4, 60 + 60 * u)
          const net_ = i === 2 ? '#fff3e4' : M.muc, mat = ta < t ? mat2(-20, -96, 34, 20, { gy: 0.8 }) + cham(-20, -50, 13, net_) : mat2(-20, -96, 34, 20, { gy: 0.3, mau: net_, kieu: ta < t + 0.25 ? 'nham' : kieuMat(ta, i) }) + net('M-40-52Q-20-36 0-52', net_, 8)
          s += mo(u * 3, G(X, Y, 0, 1 + 0.16 * be + 0.02 * n, CUC[i]() + mat, 1 - 0.18 * be + 0.02 * n))
          if (ta > t && ta < t + 0.45) { const v = (ta - t) / 0.45; s += mo(1 - v, [-1, 1].map((b) => [0, 1, 2].map((j) => cham(f(X + b * (90 + j * 26 + v * 46)), f(QUAY - 14 - j * 9 - v * 22), f(26 - j * 6 + v * 8), '#fffdf6')).join('')).join('')) }
          if (ta > t && ta < t + 0.3) s += toe(X, QUAY - 6, (ta - t) / 0.3, { n: 6, r: 140, d: 36, w: 14, mau: '#fffdf6', g0: 190, g1: 350 })
        }
        sau(mo(h, s))
        tren(mo(h, soDem(ta, SO_KUAI, '#c2497a')))
      }
    },
  })

  /* ================= 片: lá, lát bánh mì, viên thuốc dẹt lượn xuống khăn trải ================= */
  const CHO_PIAN = [190, 512, 834], SO_PIAN = CHO_PIAN.map((X) => [X, 262]), DAT_PIAN = 502
  /** Mỗi món: [hình mặt nhìn thẳng (tâm 0, 0), màu mép dày]. */
  const PIAN = [
    { d: 'M-122 6C-70-92 40-112 124-4C50 104-66 100-122 6Z', mau: '#5fa54a', mep: '#3b7430', trong: net('M-156 14Q-138 6-116 6', '#3b7430', 17) + net('M-104 8H-54M54 6H108M-84 4l24-38M-84 8l24 34M72 2l-22-34M72 10l-22 30', '#a8d888', 9) },
    { d: 'M-90 88Q-106 88-104 70L-98-14Q-124-30-112-64Q-90-104 0-102Q90-104 112-64Q124-30 98-14L104 70Q106 88 90 88Z', mau: '#c8823a', mep: '#8f551f', trong: mien('M-82 68L-78-28Q-100-40-92-60Q-74-84 0-82Q74-84 92-60Q100-40 78-28L82 68Z', '#fbe6b4') },
    { d: 'M-92 0C-92-58-54-92 0-92C54-92 92-58 92 0C92 58 54 92 0 92C-54 92-92 58-92 0Z', mau: '#ffb3c4', mep: '#d9708c', trong: mien('M-11-80H11V-65H26V-43H11V-28H-11V-43H-26V-65H-11Z', '#fffdf6'), mat: 14 },
  ]
  CANH.片 = canhDem({
    vai: { muc: MUC_DEM() },
    dien: [],
    sua(the, ta, vai) { mucDem(the.muc, vai.muc.m, ta, [310, 540, 730], SO_PIAN) },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#c3e8f7') + mien('M-20 420Q180 340 420 392Q700 320 1044 396V1044H-20Z', '#a9d777') + hop(-20, 415, 1044, 1044, 0, '#94c862')
        s += [[92, 700], [930, 690], [180, 900], [860, 930], [70, 846], [958, 830]].map(([X, Y]) => net(`M${X - 16} ${Y - 16}L${X} ${Y}L${X + 2} ${Y - 26}M${X} ${Y}L${X + 18} ${Y - 14}`, '#6ea544', 8)).join('')
        s += mien('M84 424H940L1004 604H20Z', '#e9705f', VT)
        for (let i = 1; i < 6; i++) s += net(`M${84 + i * 143} 430L${20 + i * 164} 598`, '#f4a193', 15)
        s += net('M62 484H962M40 546H984', '#f4a193', 13)
        for (let i = 0; i < 3; i++) {
          const t0 = NHIP[i] - 1.05, u = kep((ta - t0) / 0.95); if (ta < t0) continue
          const P = PIAN[i], nam = muot((u - 0.82) / 0.18), sg = i % 2 ? -1 : 1, n = nayLai(ta, i)
          const X = CHO_PIAN[i] + 62 * sg * S(u * PI * 3) * (1 - nam), Y = tron(146, DAT_PIAN, u ** 1.15) - 46 * n
          // Đang bay thì lật qua lật lại, có lúc mỏng như một vạch; nằm xuống thì bẹt ra.
          const kx = tron(0.16 + 0.84 * Math.abs(C(u * PI * 2.5)), 1, muot((u - 0.7) / 0.2)), ky = tron(0.84, 0.66, nam), g = 26 * sg * C(u * PI * 3) * (1 - nam)
          s += bong(X, DAT_PIAN + 76, 40 + 76 * u, 0.2)
          const hinh = G(0, 24, 0, 1, mien(P.d, P.mep, VT)) + mien(P.d, P.mau, VT) + P.trong
          const mat = mat2(0, P.mat ?? -12, 34, 22, { gy: 0.3, kieu: u < 1 ? 'vui' : kieuMat(ta, i) }) + net(`M-18 ${P.mat ? 50 : 30}Q0 ${P.mat ? 66 : 46} 18 ${P.mat ? 50 : 30}`, M.muc, 9)
          s += mo(u * 5, G(X, Y, g, kx * 1.02, hinh + G(0, 0, 0, 1, mat), ky * 1.02))
        }
        sau(mo(h, s))
        tren(mo(h, soDem(ta, SO_PIAN, '#2f78b5')))
      }
    },
  })

  /* ================= 件: ba cái áo trên móc trượt theo sào ================= */
  const CHO_JIAN = [196, 488, 778], SO_JIAN = CHO_JIAN.map((X) => [X, 130]), SAO_Y = 252
  const thanAo = 'M-42-6Q0 30 42-6L124 26L118 98L78 88L84 250Q0 266-84 250L-78 88L-118 98L-124 26Z'
  const AO = [
    () => mien(thanAo, '#e4574c', VT) + net('M-42-4Q0 34 42-4', '#fff0d0', 11) + mien('M0 148L14 178L46 180L22 202L30 234L0 217L-30 234L-22 202L-46 180L-14 178Z', '#ffd23c'),
    () => mien('M-42-6Q0 30 42-6L106 18L130 190L92 200L76 84L82 250Q0 264-82 250L-76 84L-92 200L-130 190L-106 18Z', '#f2b632', VT) + net('M-76 148H76M-78 184H78M-80 220H80M-124 160l34-6M124 160l-34-6', '#2f8f7a', 14) + net('M-42-4Q0 34 42-4', '#b57f1f', 11),
    () => mien(thanAo, '#3f78bd', VT) + mien('M-42-6L-4 44L-48 58L-70 2ZM42-6L4 44L48 58L70 2Z', '#2c5a92', VT) + net('M0 44V254', '#2c5a92', 9) + [150, 190, 230].map((y) => cham(17, y, 9, '#fffdf6')).join('') + hop(-62, 170, -24, 208, 6, '#2c5a92'),
  ]
  CANH.件 = canhDem({
    vai: { muc: MUC_DEM() },
    dien: [],
    sua(the, ta, vai) { mucDem(the.muc, vai.muc.m, ta, [310, 520, 700], SO_JIAN) },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#f4e1c6') + [0, 1, 2, 3, 4, 5].map((i) => net(`M${90 + i * 170} -20V880`, '#eed6b4', 60)).join('') + hop(-20, 880, 1044, 1044, 0, '#b9804c') + net('M-20 880H1044', '#8a5a30', 10)
        s += [30, 994].map((X) => net(`M${X} ${SAO_Y}V930`, '#6d7480', 22) + net(`M${X - 20} 936h40`, '#6d7480', 20)).join('') + net(`M22 ${SAO_Y}H1002`, '#8d95a1', 20) + net(`M22 ${SAO_Y - 5}H1002`, '#c3c9d1', 5)
        for (const i of [2, 1, 0]) {
          const t0 = NHIP[i] - 0.62, u = kep((ta - t0) / 0.5), e = muot(u), X = tron(916 + i * 32, CHO_JIAN[i], e), kx = tron(0.15, 1, muot((u - 0.25) / 0.75))
          const lac = (ta < t0 + 0.5 ? (u > 0 ? 11 * S(u * PI) : 0) : -9 * rung(ta, t0 + 0.5, 11, 3.2)) + 9 * nayLai(ta, i) * S((ta - LAI) * 24), ky = 1 + 0.025 * nayLai(ta, i)
          const moc = net('M0 36V12Q22 8 20-10Q18-28 0-26Q-16-24-16-10', '#6d7480', 11) + net('M-78 62L0 34L78 62', '#8d5a2e', 15)
          const than = moc + G(0, 62, 0, 1, AO[i]() + (u > 0.55 ? mat2(0, 88, 33, 21, { gx: u < 1 ? -0.8 : 0, gy: 0.3, kieu: kieuMat(ta, i) }) + net('M-18 124Q0 138 18 124', M.muc, 9) : ''))
          s += G(X, SAO_Y, lac, kx, than, ky)
          if (u > 0.05 && u < 0.85) s += net(`M${f(X + 130 * kx + 6)} 390h44M${f(X + 130 * kx + 6)} 440h60M${f(X + 130 * kx + 6)} 490h44`, '#c29a68', 11)
        }
        sau(mo(h, s))
        tren(mo(h, soDem(ta, SO_JIAN, '#c04a2f', '#8a5a30')))
      }
    },
  })

  /* ================= 支: ba cây bút bật khỏi hộp, đứng thẳng hàng ================= */
  const CHO_ZHI = [152, 374, 596], SO_ZHI = CHO_ZHI.map((X) => [X, 132]), BAN_ZHI = 570
  const but = [
    () => mien('M-44-270L0-346L44-270Z', '#f1cf9b', VT) + mien('M-15-320L0-346L15-320Q0-312-15-320Z', M.muc) + hop(-44, -270, 44, -44, 4, '#f6bd2f', VT) + net('M-22-262V-52M22-262V-52', '#dc9d18', 7) + hop(-44, -58, 44, -34, 3, '#b9c2cc') + hop(-44, -36, 44, 0, 14, '#f2879f', VT),
    () => mien('M-30-296L-8-338H8L30-296Z', '#c9d0d9', VT) + hop(-42, -300, 42, -18, 26, '#e2483d', VT) + hop(-42, -96, 42, -40, 2, '#a92e27') + hop(16, -290, 34, -160, 9, '#f7c1ba') + hop(-20, -22, 20, 0, 6, '#8d95a1', VT),
    () => hop(-44, -224, 44, 0, 18, '#3f7fd0', VT) + hop(-44, -340, 44, -224, 26, '#2a5698', VT) + hop(18, -316, 36, -196, 9, '#bcd4f4') + hop(-44, -56, 44, -34, 2, '#2a5698'),
  ]
  CANH.支 = canhDem({
    vai: { muc: MUC_DEM() },
    dien: [],
    sua(the, ta, vai) { mucDem(the.muc, vai.muc.m, ta, [290, 470, 660], SO_ZHI) },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#cbead6') + [[120, 120], [262, 300], [96, 290]].map(([X, Y]) => cham(X, Y, 16, '#b4dfc4')).join('')
        s += hop(-20, 900, 1044, 1044, 0, '#7fb894') + hop(48, 600, 100, 930, 8, '#a06a36') + hop(924, 600, 976, 930, 8, '#a06a36') + hop(-10, BAN_ZHI, 1034, BAN_ZHI + 50, 14, '#cf9558', VT)
        // Hộp bút: nắp dựng phía sau, vài cây còn nằm trong hộp.
        s += G(712, 0, 0, 1, hop(40, 340, 272, 500, 24, '#d9674f', VT) + hop(62, 362, 250, 478, 14, '#e8826b') + [[96, -12, '#59b36b'], [160, 4, '#9b6bd1'], [216, 14, '#f0894a']].map(([X, g, m]) => G(X, 530, g, 1, hop(-17, -130, 17, 0, 8, m, VT) + mien('M-17-130L0-164L17-130Z', '#f1cf9b', VT))).join(''))
        let ngoai = ''
        for (let i = 0; i < 3; i++) {
          const t0 = NHIP[i] - 0.75, u = kep((ta - t0) / 0.56); if (ta < t0) continue
          const X = tron(866, CHO_ZHI[i], u), Y = tron(BAN_ZHI + 40, BAN_ZHI, u) - 120 * S(u * PI) - 34 * nayLai(ta, i)
          const g = -360 * muot(u) + 8 * rung(ta, t0 + 0.56, 15, 5), be = xung(ta, t0 + 0.56, t0 + 0.74), kb = 0.5 + 0.5 * muot(u * 2)
          const hinh = but[i]() + mat2(0, -176, 21, 18, { gy: 0.3, kieu: u < 1 ? 'vui' : kieuMat(ta, i) }) + net('M-15-134Q0-120 15-134', M.muc, 8)
          const v = G(X, Y - 172 * kb, g, kb * (1 + 0.14 * be), G(0, 172, 0, 1, hinh), kb * (1 - 0.1 * be))
          if (u >= 1) s += bong(X, BAN_ZHI + 4, 66)
          if (u < 0.28) s += v; else ngoai += v
          s += toe(866, 440, (ta - t0) / 0.3, { n: 7, r: 60, d: 46, w: 12, mau: '#fffdf6', g0: 200, g1: 340 })
        }
        s += G(712, 0, 0, 1, hop(32, 478, 280, BAN_ZHI + 2, 18, '#c4503a', VT) + net('M56 524H256', '#f2b632', 14) + cham(156, 524, 17, '#f2b632', VT))
        sau(mo(h, s + ngoai))
        tren(mo(h, soDem(ta, SO_ZHI, '#178a63', '#178a63', 58)))
      }
    },
  })

  /* ================= 颗: ngọc trai, hạt đậu, ngôi sao bé lăn từ túi ra ================= */
  const CHO_KE = [170, 390, 610], SO_KE = CHO_KE.map((X) => [X, 300]), KHAY = 562, RK = 84
  const SAO_D = (() => { const P = []; for (let i = 0; i < 10; i++) { const a = -PI / 2 + (i * PI) / 5, r = i % 2 ? 56 : 100; P.push([C(a) * r, S(a) * r, i % 2 ? 6 : 14]) } return goc(P) })()
  const KE_HAT = [
    () => cham(0, 0, RK, '#fdf4ee', VT) + mien(`M-72 36Q0 96 74 30Q56 82 0 ${RK - 2}Q-52 80-72 36Z`, '#eccbd8') + `<ellipse cx="-42" cy="-48" rx="22" ry="13" fill="#fff" transform="rotate(-42 -42 -48)"/>`,
    () => cham(0, 0, RK, '#86c94a', VT) + mien(`M-72 36Q0 96 74 30Q56 82 0 ${RK - 2}Q-52 80-72 36Z`, '#64a632') + net('M-58-42Q-34-68 0-68', '#c4ea98', 13),
    () => mien(SAO_D, '#ffcd2e', VT) + cham(-58, -28, 8, '#fff0a8') + cham(0, -68, 10, '#fff0a8'),
  ]
  CANH.颗 = canhDem({
    vai: { muc: MUC_DEM() },
    dien: [],
    sua(the, ta, vai) { mucDem(the.muc, vai.muc.m, ta, [300, 470, 640], SO_KE) },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#3b5b96') + [[76, 110], [300, 130], [512, 92], [760, 150], [930, 240], [88, 310]].map(([X, Y], i) => cham(X, Y, 7 + (i % 2) * 4, '#5c7cb6')).join('')
        s += hop(-20, 470, 1044, 1044, 0, '#2b4474') + net('M-20 470H1044', '#22385f', 9)
        // Mâm tre đặt trên sàn.
        s += bong(512, 668, 520, 0.3) + E(512, 572, 500, 100, '#8f5d2e', VT) + E(512, 552, 500, 100, '#d9a35c', VT) + E(512, 556, 462, 80, '#eac27e')
        s += [-3, -2, -1, 0, 1, 2, 3].map((i) => net(`M${512 + i * 122} ${f(556 - 76 * Math.sqrt(1 - ((i * 122) / 470) ** 2))}V${f(556 + 76 * Math.sqrt(1 - ((i * 122) / 470) ** 2))}`, '#dcb06a', 9)).join('') + net('M70 532H954M52 580H972', '#dcb06a', 9)
        // Túi vải đổ nghiêng, miệng quay sang trái.
        const lac = 4 * [0, 1, 2].reduce((a, i) => a + rung(ta, NHIP[i] - 0.82, 20, 6), 0)
        s += bong(876, KHAY, 120, 0.22) + G(850, KHAY, lac, 1, mien('M-70-150C20-206 140-180 144-92C150-30 110 0 40 0H-66Q-30-70-70-150Z', '#d8566e', VT) + `<ellipse cx="-62" cy="-74" rx="30" ry="78" fill="#8f2c44" ${VT}/>` + net('M-36-146Q-6-76-34-4', '#f2b632', 15) + cham(52, -96, 20, '#f2b632'))
        for (let i = 0; i < 3; i++) {
          const t0 = NHIP[i] - 0.82, u = kep((ta - t0) / 0.72); if (ta < t0) continue
          const dau = 794, X = tron(dau, CHO_KE[i], 1 - (1 - u) ** 2), g = (((X - CHO_KE[i]) / RK) * 180) / PI, n = nayLai(ta, i), cao = i === 2 ? RK * 0.83 : RK, be = xung(ta, t0 + 0.72, t0 + 0.9)
          const kb = 0.45 + 0.55 * muot(u * 3.5), Y = KHAY - cao * kb - 56 * n - 4 * Math.abs(S(u * PI * 3)) * (1 - u)
          s += bong(X, KHAY + 4, 58 * kb, 0.26)
          s += G(X, Y, g + 6 * rung(ta, t0 + 0.72, 13, 4.5), kb * (1 + 0.08 * be), KE_HAT[i]() + mat2(0, -10, 29, 20, { gy: 0.3, kieu: u < 1 ? 'vui' : kieuMat(ta, i) }) + net('M-17 26Q0 40 17 26', M.muc, 8), kb * (1 - 0.08 * be))
          if (i === 0 && ta > NHIP[i]) s += ['', ''].map((_, j) => { const r = (16 + 5 * j) * (0.6 + 0.4 * S(ta * 7 + j * 2)); const sx = X + (j ? 72 : -78), sy = Y - (j ? 66 : 40); return mien(`M${f(sx)} ${f(sy - r)}Q${f(sx)} ${f(sy)} ${f(sx + r)} ${f(sy)}Q${f(sx)} ${f(sy)} ${f(sx)} ${f(sy + r)}Q${f(sx)} ${f(sy)} ${f(sx - r)} ${f(sy)}Q${f(sx)} ${f(sy)} ${f(sx)} ${f(sy - r)}Z`, '#fffdf6') }).join('')
          if (u < 0.85) s += mo(1 - kep((u - 0.5) * 3), net(`M${f(X + RK + 16)} ${KHAY - 108}h40M${f(X + RK + 22)} ${KHAY - 70}h56M${f(X + RK + 16)} ${KHAY - 32}h40`, '#8ea8d8', 10))
        }
        sau(mo(h, s))
        tren(mo(h, soDem(ta, SO_KE, '#e0683c')))
      }
    },
  })

  /* ================= 辆: ô tô, xe buýt, xe đạp chạy vào đỗ thành hàng ================= */
  NHAN_VAT.oto52 = { ...NHAN_VAT.xeoto, mon: (k) => NHAN_VAT.xeoto.mon(k).filter((q) => !q.sang).map((q) => (q.song ? { ...q, song(g) { g.lastChild.firstChild.setAttribute('transform', `rotate(${f(this.tt?.lan ?? 0)})`) } } : q)) }
  const CHO_LIANG = [180, 516, 856], SO_LIANG = CHO_LIANG.map((X) => [X, 262]), DUONG = 578
  const quayDuoc = (m) => { if (m.quay) return; m.quay = 1; const g = m.maTran.bind(m); m.maTran = (q) => { const r = g(q); if (q.lat) { r[0] *= -1; r[1] *= -1 } return r } }
  /** Xe nào chạy tới đâu: từ ngoài mép phải vào chỗ đỗ. */
  const xeToi = (ta, i) => { const u = kep((ta - NHIP[i] + 1.15) / 1.05); return { u, X: CHO_LIANG[i] + (1240 - CHO_LIANG[i]) * (1 - u) ** 2.4 } }
  CANH.辆 = canhDem({
    vai: { oto: { ai: 'oto52', x: 1300, y: DUONG - 6, lon: 1.9, rieng: 1 }, buyt: { ai: 'xebuyt', x: 1300, y: DUONG, lon: 1.52, rieng: 1 }, muc: MUC_DEM() },
    dien: [],
    sua(the, ta, vai) {
      mucDem(the.muc, vai.muc.m, ta, [310, 540, 740], SO_LIANG)
      ;['oto', 'buyt'].forEach((k, i) => {
        const q = the[k], m = vai[k].m, { u, X } = xeToi(ta, i)
        quayDuoc(m); q.lat = k === 'buyt'
        q.hien = u > 0 ? 1 : 0; m.x = X; q.dat = 0; q.mo = tanCuoi(ta)
        const phanh = xung(ta, NHIP[i] - 0.22, NHIP[i] + 0.12)
        q.rot += -3 * phanh + 2.4 * rung(ta, NHIP[i] + 0.1, 17, 7); q.q += 0.012 * S(ta * 21) * (u < 1 ? 1 : 0) + 0.06 * nayLai(ta, i); q.dy -= (24 * nayLai(ta, i)) / m.s; q.gx = 0; q.gy = 0
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = truocVaiPhu(x), tren = lop(x), B = x.vai.buyt.m
      B.g.querySelectorAll('text').forEach((e) => { e.style.display = 'none' })
      return (ta, the, { hien }) => {
        const h = kep(hien), lan = (i, r) => (-(1240 - xeToi(ta, i).X) / r) * (180 / PI)
        DO_CANH.xe.dat(x.vai.oto.m, { lan: lan(0, 57) }); DO_CANH.xe.dat(B, { lan: -lan(1, 26), khach: 1, gx: 0, gy: 0 })
        let s = nen('#cdeafb') + [[30, 250, 190, '#b6cfe2'], [230, 330, 120, '#c3d8e8'], [390, 200, 230, '#b6cfe2'], [650, 310, 130, '#c3d8e8'], [800, 230, 200, '#b6cfe2']].map(([X, y, w, m]) => hop(X, y + 40, X + w, 470, 12, m)).join('')
        s += hop(-20, 440, 1044, 640, 0, '#77808d') + net('M-20 440H1044', '#f2efe6', 16) + net('M12 460L-2 612M350 460L342 612M690 460L694 612M1012 460L1026 612', '#f2efe6', 12) + hop(-20, 630, 1044, 1044, 0, '#e5dac4') + net('M-20 634H1044', '#b7a98a', 12) + net('M150 900h90M760 870h110', '#d5c8ac', 12)
        for (let i = 0; i < 3; i++) { const { u, X } = xeToi(ta, i); if (u > 0) s += bong(X, DUONG + 6, 150, 0.28); if (u > 0.45 && u < 1) s += mo(1 - kep((u - 0.8) * 5), [0, 1, 2].map((j) => cham(f(X + 176 + j * 42), f(DUONG - 22 - j * 14), f(24 - j * 4), '#f2efe6')).join('')) }
        sau(mo(h, s))
        let o = ''
        const mot = (k, i, X, Y, d, r) => { const m = x.vai[k].m, q = the[k]; anMat(m); return q.hien > 0.01 ? theo(m, q, mat2(X, Y, d, r, { gx: xeToi(ta, i).u < 1 ? (k === 'buyt' ? 0.8 : -0.8) : 0, gy: 0.3, kieu: kieuMat(ta, i) }) + net(`M${X - 7} ${Y + r + 4}q7 6 14 0`, M.muc, 3)) : '' }
        o += mot('oto', 0, 1, -43, 12.5, 10) + mot('buyt', 1, -32, -38, 12, 10)
        // Xe đạp: đầu xe quay sang trái, mắt ở giỏ trước.
        const { u, X } = xeToi(ta, 2)
        if (u > 0) {
          const n = nayLai(ta, 2), lac = 6 * rung(ta, NHIP[2] - 0.1, 15, 6) + 4 * n * S((ta - LAI) * 22)
          o += G(X, DUONG - 26 * n, lac, -3.05, DO_CANH.xeDap(-lan(2, 46)), 3.05) + G(X - 89, DUONG - 156 - 26 * n, lac, 1, hop(-42, -34, 42, 34, 12, '#e0ab58', VT) + mat2(0, -6, 17, 14, { gx: u < 1 ? -0.8 : 0, gy: 0.3, kieu: kieuMat(ta, 2) }) + net('M-9 17q9 8 18 0', M.muc, 5))
        }
        ve(mo(h, o))
        tren(mo(h, soDem(ta, SO_LIANG, '#e2554a')))
      }
    },
  })

  /* ================= 匹: ba con ngựa phi vào, dừng thành hàng, hí vang ================= */
  NHAN_VAT.nguavang52 = { ...NHAN_VAT.conngua, mau: { mau: '#d29441' } }
  NHAN_VAT.nguaxam52 = { ...NHAN_VAT.conngua, mau: { mau: '#9ea6b3' } }
  const CHO_PI = [202, 520, 838], SO_PI = CHO_PI.map((X) => [X, 142]), CO = 582, NGUA = ['ngua1', 'ngua2', 'ngua3']
  const phi = (ta, i) => { const u = kep((ta - NHIP[i] + 1.15) / 1.05); return { u, X: CHO_PI[i] + (1230 - CHO_PI[i]) * (1 - u) ** 1.9 } }
  CANH.匹 = canhDem({
    vai: { ngua1: { ai: 'conngua', x: 1300, y: CO, lon: 2.35, rieng: 1 }, ngua2: { ai: 'nguavang52', x: 1300, y: CO, lon: 2.35, rieng: 1 }, ngua3: { ai: 'nguaxam52', x: 1300, y: CO, lon: 2.35, rieng: 1 }, muc: MUC_DEM() },
    dien: [],
    sua(the, ta, vai) {
      mucDem(the.muc, vai.muc.m, ta, [300, 500, 720], SO_PI)
      NGUA.forEach((k, i) => {
        const q = the[k], m = vai[k].m, { u, X } = phi(ta, i), chay = u > 0 ? 1 - muot((u - 0.78) / 0.22) : 0, a = ta * 17 + i
        DO_CANH.cuDong(vai[k], { chan: { pha: a, A: 14 * chay, L: 12 * chay } })
        // Đứng lại thì ngẩng đầu chồm lên mà hí, lúc đếm lại hí lần nữa.
        const hi = khoang(ta, NHIP[i] - 0.05, NHIP[i] + 0.6, 0.18) + khoang(ta, LAI + i * 0.3, LAI + i * 0.3 + 0.55, 0.15), g = 9 * hi + S(a / 2 + 0.6) * 4 * chay
        q.hien = u > 0 ? 1 : 0; m.x = X - 39; q.dat = 0; q.mo = tanCuoi(ta)
        q.rot += g; q.dy -= 8 * Math.abs(S(a / 2)) * chay + 6 * hi; q.q += 0.06 * rung(ta, NHIP[i] - 0.1, 18, 6); q.gx = 0; q.gy = 0
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = truocVaiPhu(x), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#fde3b4') + cham(884, 330, 62, '#f7b955') + mien('M-20 440Q200 330 460 420Q720 320 1044 410V1044H-20Z', '#c3d27c')
        s += [60, 240, 420, 600, 780, 960].map((X) => hop(X - 12, 372, X + 12, 480, 8, '#b07a48')).join('') + net('M-20 400H1044M-20 448H1044', '#c9925c', 15) + hop(-20, 466, 1044, 1044, 0, '#a5c75e') + net('M-20 626H1044', '#8fb24a', 12)
        s += [[76, 760], [950, 740], [160, 912], [870, 900]].map(([X, Y]) => net(`M${X - 16} ${Y - 16}L${X} ${Y}L${X + 2} ${Y - 28}M${X} ${Y}L${X + 18} ${Y - 14}`, '#6f9338', 8)).join('')
        for (let i = 0; i < 3; i++) {
          const { u, X } = phi(ta, i)
          if (u > 0) s += bong(X, CO + 6, 130, 0.2)
          if (u > 0.2 && u < 1) s += mo(1 - kep((u - 0.75) * 4), [0, 1, 2].map((j) => cham(f(X + 160 + j * 44), f(CO - 14 - j * 16 - 6 * S(ta * 20 + j)), f(28 - j * 6), '#f6ecd0')).join(''))
        }
        sau(mo(h, s))
        let o = ''
        NGUA.forEach((k, i) => {
          const m = x.vai[k].m, q = the[k]; anMat(m); if (q.hien < 0.01) return
          o += theo(m, q, mat2(-26, -95, 11.5, 9, { gx: phi(ta, i).u < 1 ? -0.8 : -0.2, gy: 0.2, kieu: kieuMat(ta, i) }))
          // Tiếng hí: ba vòng âm toả ra trước mõm.
          for (const t0 of [NHIP[i], LAI + i * 0.3]) {
            const v = (ta - t0) / 0.55; if (v <= 0 || v >= 1) continue
            const [X, Y] = m.raSan(q, [-44, -70]), a = kep(v * 5) * kep((1 - v) * 3)
            o += mo(a, [0, 1].map((j) => { const r = 12 + j * 14 + v * 8; return net(`M${f(X - r * 0.5)} ${f(Y - r * 0.8)}Q${f(X - r * 1.1)} ${f(Y)} ${f(X - r * 0.5)} ${f(Y + r * 0.8)}`, '#a0521d', 8) }).join(''))
          }
        })
        ve(mo(h, o))
        tren(mo(h, soDem(ta, SO_PI, '#8a4b25', '#a0521d')))
      }
    },
  })
}
