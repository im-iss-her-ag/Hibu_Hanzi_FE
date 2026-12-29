/* CHỮ TRỪU TƯỢNG · 52. Đơn vị đếm, đo   (giao-viec-23.md)
   Mẻ 2: 幅 封 款 斤 吨 寸 丈 厘 毫. Hàm đếm chép từ tt-52.js; 厘 毫 chung một hàm thước. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung } = DO_CANH.tien, { toe, so } = DO_CANH.dt
  const M = MAU_SAC, DA = '#dc9f6e', NEP = '#b5734a'
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s, ky = k) => (Math.abs(k) <= 0.01 || Math.abs(ky) <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const VT = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const bong = (X, Y, r, a = 0.18) => (r < 2 ? '' : `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="${f(r)}" ry="${f(r * 0.13)}" fill="#000" opacity="${r2(a)}"/>`)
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

  const SAN = 978
  const MUC = (x, mieng, lon = 3.25) => ({ ai: 'muctinh', x, y: SAN, lon, them: [mieng] })
  const canh = (D, them) => ({ lon: 1, dat: SAN, D, ...them })
  const tanCuoi = (ta, D) => kep((D - 0.1 - ta) / 0.4)
  /** Đoạn được đo: nháy đỏ ba nhịp rồi giữ đỏ tới hết. */
  const nhay = (ta, a) => (ta < a ? 0 : ta < a + 1.2 ? ((ta - a) % 0.4 < 0.24 ? 1 : 0.15) : 1)
  /** Nhãn số đo: viên đỏ, chữ giữa đúng tâm (x, y). */
  const nhanSo = (x, y, s, k, co = 92, mau = '#d93025') => { const w = s.length * co * 0.56 + co * 0.7; return G(x, y, 0, k, hop(-w / 2, -co * 0.72, w / 2, co * 0.72, co * 0.72, mau, 'stroke="#fffdf6" stroke-width="10"') + so(0, 0, s, co, '#fffdf6')) }
  /** Tua vươn về điểm (X, Y) trên sân, dài tối đa 58 đơn vị mực. */
  const voi = (p, m, t, X, Y, u = 1, k = 0.4) => {
    if (u <= 0.01) return
    const [cx, cy] = m.vaoRieng(p, [X, Y]), s = t === 'P' ? 1 : -1, dx = cx - 21 * s, dy = cy + 25, d = Math.hypot(dx, dy) || 1, z = Math.min(1, 58 / d)
    p.tay[t] = phaTay(p.tay[t], { c: [21 * s + dx * z, -25 + dy * z], k, dai: 62, nghi: false }, u)
  }
  const haiTua = (p, u, y = -62) => { for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 52, y], k: 0.7, nghi: false }, u) }

  /* ---------- Phép đếm, chép từ tt-52.js ---------- */
  const NHIP = [2, 3.35, 4.7], LAI = 5.65, DAI = 8
  const kieuMat = (ta, i) => ((ta > NHIP[i] && ta < NHIP[i] + 0.8) || ta > LAI + i * 0.3 ? 'vui' : chop(ta, i * 0.9))
  const nayLai = (ta, i) => xung(ta, LAI + i * 0.3, LAI + i * 0.3 + 0.34)
  const soDem = (ta, cho, mau, tia = '#fffdf6', r = 64) => cho.map(([X, Y], i) => {
    if (ta < NHIP[i]) return ''
    const u = (ta - NHIP[i]) / 0.35, n = nayLai(ta, i)
    return toe(X, Y, (ta - NHIP[i]) / 0.45, { n: 10, r: r + 16, d: 40, w: 14, mau: tia }) + toe(X, Y, (ta - LAI - i * 0.3 - 0.12) / 0.4, { n: 8, r: r + 18, d: 34, w: 12, mau: tia }) +
      G(X, Y - 20 * n, 0, nay(u) * (1 + 0.2 * n), cham(0, 0, r, mau, 'stroke="#fffdf6" stroke-width="10"') + so(0, 0, i + 1, r * 1.45, '#fffdf6'))
  }).join('')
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
    if (mung > 0) { haiTua(p, mung); p.mat = 'vui'; p.gx = 0; p.gy = 0; p.dy -= 14 * xung(ta, LAI + 1.05, LAI + 1.4) }
  }
  const MIENG_DEM = 'mieng 0 cuoi 1.1 o 1.5 cuoi 2.0 cuoito 2.5 o 2.85 cuoi 3.35 cuoito 3.85 o 4.2 cuoi 4.7 cuoito 8'

  /* ================= 幅: ba bức tranh tự nhảy lên đinh trong phòng tranh ================= */
  const CHO_FU = [190, 500, 800], SO_FU = CHO_FU.map((X) => [X, 122]), DINH = 232
  /** Mỗi bức vẽ quanh mép trên giữa (0, 0): [rộng, cao, khung, hình]. */
  const TRANH = [
    [270, 214, '#e0a82e', () => hop(-113, 22, 113, 192, 4, '#b8dcee') + cham(68, 60, 24, '#ffe07a') + mien('M-113 192L-30 62L18 130L52 96L113 176V192Z', '#3b8577') + mien('M-52 96L-30 62L-6 98L-22 90L-34 104Z', '#fffdf6'), [-30, 138]],
    [228, 268, '#8a5232', () => hop(-92, 22, 92, 246, 4, '#f7c9a0') + hop(-92, 158, 92, 246, 4, '#3f7fb8') + net('M-70 190q18-14 36 0t36 0M4 224q18-14 36 0', '#cfe6f5', 8) + mien('M-4 40V140H-66Z', '#fffdf6') + mien('M8 62L60 140H8Z', '#e4574c') + net('M2 40V150', '#5a3a24', 8) + mien('M-72 148H72L50 176H-48Z', '#8a5232'), [0, 204]],
    [256, 244, '#c4483c', () => hop(-106, 22, 106, 222, 4, '#cfe8c8') + net('M0 150V222M0 196q-40-6-52-30M0 204q40-6 52-34', '#4f8a3c', 11) + Array.from({ length: 10 }, (_, i) => `<ellipse cx="0" cy="-50" rx="19" ry="34" fill="#ffc933" transform="translate(0 112) rotate(${i * 36})"/>`).join('') + cham(0, 112, 48, '#7a4a26'), [0, 108]],
  ]
  CANH.幅 = canh(DAI, {
    vai: { muc: MUC(512, MIENG_DEM) },
    dien: [],
    sua(the, ta, vai) { mucDem(the.muc, vai.muc.m, ta, [300, 520, 720], SO_FU) },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#33675f') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => net(`M${70 + i * 130} -20V700`, '#3a7269', 30)).join('')
        s += hop(-20, 700, 1044, 900, 0, '#28534d') + net('M-20 700H1044', '#d9b46a', 16) + hop(-20, 888, 1044, 1044, 0, '#c08a55') + net('M-20 888H1044', '#8a5a30', 12) + net('M180 900L140 1044M440 900L424 1044M700 900L724 1044M920 900L966 1044', '#a9733f', 8)
        for (let i = 0; i < 3; i++) s += cham(CHO_FU[i], DINH, 12, '#d9b46a', 'stroke="#fffdf6" stroke-width="5"')
        // Đang chờ: ba bức dựng nghiêng cạnh tường bên phải.
        for (const i of [2, 1, 0]) if (ta < NHIP[i] - 0.72) { const [w, ht, khung] = TRANH[i], X = 900 + i * 22; s += bong(X, 892, 70, 0.25) + G(X, 890 - ht * 0.7, 3, 0.45, hop(-w / 2, 0, w / 2, ht, 10, khung, 'stroke="#fffdf6" stroke-width="14"') + hop(-w / 2 + 34, 34, w / 2 - 34, ht - 34, 4, '#e3c493') + net(`M${-w / 2 + 40} 40L${w / 2 - 40} ${ht - 40}M${w / 2 - 40} 40L${-w / 2 + 40} ${ht - 40}`, '#b78f5c', 14), 0.7) }
        for (let i = 0; i < 3; i++) {
          const t0 = NHIP[i] - 0.72; if (ta < t0) continue
          const u = kep((ta - t0) / 0.55), e = muot(u), [w, ht, khung, hinh, [ex, ey]] = TRANH[i], n = nayLai(ta, i)
          const X = tron(900 + i * 22, CHO_FU[i], e), Y = tron(890 - ht * 0.7, 276, e) - 70 * S(u * PI), kx = tron(0.45, 1, muot(u * 1.4)), ky = tron(0.7, 1, e)
          const lac = (u < 1 ? -10 * S(u * PI) : 8 * rung(ta, t0 + 0.55, 10, 2.8)) + 6 * n * S((ta - LAI) * 24)
          const treo = u >= 1 ? net(`M${-w * 0.3} 6L0 ${DINH - 276}L${w * 0.3} 6`, '#f0dcae', 7) : ''
          const hv = hop(-w / 2, 0, w / 2, ht, 12, khung, VT) + hinh() + mat2(ex, ey, 28, 19, { gx: u < 1 ? -0.8 : 0, gy: 0.3, kieu: kieuMat(ta, i) }) + net(`M${ex - 15} ${ey + 28}q15 12 30 0`, M.muc, 8)
          // Quay quanh đúng cái đinh.
          s += u < 1 ? G(X, Y, lac, kx, treo + hv, ky) : G(X, DINH - 20 * n, lac, 1 + 0.04 * n, G(0, 276 - DINH, 0, 1, treo + hv))
          s += toe(CHO_FU[i], DINH, (ta - t0 - 0.55) / 0.3, { n: 7, r: 24, d: 30, w: 10, mau: '#fffdf6', g0: 180, g1: 360 })
        }
        s += cham(CHO_FU[0], DINH, 7, '#8a5a30') + cham(CHO_FU[1], DINH, 7, '#8a5a30') + cham(CHO_FU[2], DINH, 7, '#8a5a30')
        sau(mo(h, s))
        tren(mo(h, soDem(ta, SO_FU, '#d9542b', '#ffe3a0', 60)))
      }
    },
  })

  /* ================= 封: ba lá thư dán sáp đỏ, có tem, rơi vào hòm thư ================= */
  const CHO_FENG = [232, 512, 792], SO_FENG = CHO_FENG.map((X) => [X, 165])
  const phongBi = (mat) => hop(-116, -84, 116, 84, 12, '#fff3d6', 'stroke="#c9a96a" stroke-width="7"') + net('M-110 -78L0 24L110 -78', '#c9a96a', 8) + net('M-110 78L-42 14M110 78L42 14', '#dcc592', 6) +
    // Tem răng cưa góc trên bên phải.
    hop(58, -76, 108, -18, 2, '#fffdf6', 'stroke="#3f7fb8" stroke-width="7" stroke-dasharray="1 10" stroke-linecap="round"') + hop(65, -69, 101, -25, 2, '#7cc0e4') + mien('M65-25L80-50L90-37L95-43L101-33V-25Z', '#3b8577') + mat +
    // Dấu sáp đỏ.
    mien(goc(Array.from({ length: 16 }, (_, i) => { const a = (i * PI) / 8, r = i % 2 ? 30 : 36; return [C(a) * r, 36 + S(a) * r, 8] })), '#c8262b') + cham(0, 36, 20, 'none', 'stroke="#f0787a" stroke-width="6"')
  CANH.封 = canh(DAI, {
    vai: { muc: MUC(512, MIENG_DEM) },
    dien: [],
    sua(the, ta, vai) { mucDem(the.muc, vai.muc.m, ta, [300, 530, 724], SO_FENG) },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#cfe9f7') + [[130, 120, 1], [850, 90, 0.8]].map(([X, Y, k]) => G(X, Y, 0, k, mien('M-90 24Q-120 22-108-4Q-98-24-70-18Q-58-58-14-48Q22-74 50-40Q90-48 96-12Q128-4 112 18Q104 28 84 24Z', '#fffdf6'))).join('')
        s += hop(-20, 900, 1044, 1044, 0, '#d9cdb8') + net('M-20 900H1044', '#b7a98a', 12)
        // Chân và lưng hòm, lòng hòm sau ô kính.
        s += bong(512, 912, 430, 0.2) + hop(150, 600, 208, 910, 8, '#8f221c', VT) + hop(816, 600, 874, 910, 8, '#8f221c', VT)
        s += '<g transform="translate(0 -70)">'
        s += hop(56, 420, 968, 690, 26, '#d8372d', VT) + hop(88, 434, 936, 658, 18, '#6e1a17')
        let la = ''
        for (let i = 0; i < 3; i++) {
          const t0 = NHIP[i] - 0.72; if (ta < t0) continue
          const u = kep((ta - t0) / 0.62), n = nayLai(ta, i), cham_ = t0 + 0.62
          const Y = tron(118, 558, u * u) - 26 * n, g = 14 * S(u * PI * 2) * (1 - u) + (i - 1) * -2 + 5 * rung(ta, cham_, 15, 5)
          const mat = mat2(0, -34, 27, 17, { gy: 0.4, kieu: u < 1 ? 'vui' : kieuMat(ta, i) })
          la += G(CHO_FENG[i], Y, g, muot((ta - t0) / 0.15) * (1 + 0.04 * n), phongBi(mat), muot((ta - t0) / 0.15) * (1 - 0.1 * xung(ta, cham_, cham_ + 0.2)))
          la += toe(CHO_FENG[i], 418, (ta - t0 - 0.4) / 0.3, { n: 8, r: 130, d: 34, w: 12, mau: '#fffdf6', g0: 180, g1: 360 })
        }
        s += la
        // Mũ hòm che lá thư đang chui qua khe; miệng khe ở trên cùng.
        s += mien('M40 452V392Q40 336 120 336H904Q984 336 984 392V452Z', '#e2483d', VT) + hop(96, 346, 928, 370, 12, '#5a120f') + hop(40, 436, 984, 462, 10, '#a92c24', VT)
        s += G(512, 404, 0, 1, hop(-44, -27, 44, 27, 5, '#fffdf6') + net('M-40-23L0 6L40-23', '#d8372d', 7))
        s += hop(56, 652, 968, 700, 14, '#a92c24', VT) + '</g>'
        sau(mo(h, s))
        tren(mo(h, soDem(ta, SO_FENG, '#2f78b5', '#2f78b5')))
      }
    },
  })

  /* ================= 款: xếp tiền thành cọc, quấn đai, tung lên quầy ngân hàng ================= */
  const toTien = () => hop(-118, -52, 118, 52, 8, '#8fd08a', 'stroke="#2f7d4f" stroke-width="8"') + hop(-102, -38, 102, 38, 4, 'none', 'stroke="#4f9a63" stroke-width="5"') + cham(0, 0, 30, '#e3f4d8', 'stroke="#2f7d4f" stroke-width="6"') + so(0, 0, '¥', 40, '#2f7d4f') + so(-68, 0, '100', 30, '#1f5c39') + so(68, 0, '100', 30, '#1f5c39')
  /** Cọc tiền: n tờ xếp chồng, mặt tờ trên cùng nhìn thẳng; dai: đai giấy quấn tới đâu. Gốc ở giữa đáy. */
  const cocTien = (n, dai) => {
    if (n <= 0) return ''
    const day = 17
    let s = ''
    for (let i = 0; i < n - 1; i++) s += hop(-118, -(i + 1) * day, 118, -i * day, 4, i % 2 ? '#7fc27c' : '#9fdc96', 'stroke="#2f7d4f" stroke-width="5"')
    const top = -(n - 1) * day
    s += G(0, top - 52, 0, 1, toTien())
    if (dai > 0.02) { const cao = -top + 108; s += hop(-44, top - 106, 44, top - 106 + cao * dai, 4, '#f7c948', 'stroke="#fffdf6" stroke-width="6"') + (dai > 0.9 ? net(`M-22 ${top - 100}V-4M22 ${top - 100}V-4`, '#d99a12', 7) : '') }
    return s
  }
  const ROI_LE = [[470, 400, -24], [690, 440, 18], [540, 320, -8], [730, 560, 12], [450, 500, 30], [620, 370, -15]]
  CANH.款 = canh(DAI, {
    vai: { gd: { ai: 'giaodich', x: 878, y: 700, lon: 2.3, rieng: 1 }, muc: MUC(300, 'mieng 0 cuoi 2.6 o 3.0 cuoi 3.7 ha 4.3 o 4.7 cuoito 8') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, g = the.gd
      g.hien = 1; g.dat = 0; g.mo = len(ta, 0.3, 0.4) * tanCuoi(ta, DAI); g.q += 0.1 * rung(ta, 4.45, 16, 5)
      g.mat = ta > 4.6 ? 'vui' : null; g.gx = -0.8; g.gy = ta < 4.45 ? 0.6 : 0.2
      // Hất từng tờ vào cọc, quấn đai, rồi tung cả cọc lên quầy.
      for (let i = 0; i < 6; i++) { const t0 = 0.8 + i * 0.3; voi(p, m, 'P', 530, 760 - i * 8, khoang(ta, t0 - 0.1, t0 + 0.2, 0.12)) }
      const quan = khoang(ta, 2.75, 3.6, 0.2)
      voi(p, m, 'P', 540, 750 + 50 * S((ta - 2.75) * PI * 3), quan); voi(p, m, 'T', 230, 800, quan * 0.6)
      const tung = khoang(ta, 3.75, 4.3, 0.18); voi(p, m, 'P', 520, tron(850, 640, len(ta, 3.8, 0.3)), tung)
      p.dy -= 20 * xung(ta, 3.85, 4.35) + 14 * xung(ta, 5.2, 5.55) + 10 * xung(ta, 5.55, 5.9); p.q += 0.14 * xung(ta, 3.65, 3.95)
      if (ta < 4.6) { p.gx = 0.8; p.gy = ta > 3.9 ? -0.8 : 0.2 } else { p.gx = 0.7; p.gy = -0.7 }
      if (ta > 4.7) { p.mat = 'vui'; haiTua(p, len(ta, 4.8, 0.25), -58) }
    },
    dung(x) {
      const sau = lop(x, x.sau), quay = truocVaiPhu(x), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#f2e2c4') + [0, 1, 2, 3, 4, 5].map((i) => net(`M${80 + i * 180} -20V640`, '#e9d5b0', 46)).join('')
        s += hop(-20, 900, 1044, 1044, 0, '#b9855a') + net('M-20 900H1044', '#8a5a30', 12)
        // Biển ngân hàng: mái tam giác, bốn cột.
        s += G(300, 170, 0, 1, mien('M-150-40L0-120L150-40Z', '#2f5f8f', VT) + [-105, -35, 35, 105].map((X) => hop(X - 18, -34, X + 18, 62, 4, '#2f5f8f', VT)).join('') + hop(-150, 62, 150, 90, 6, '#2f5f8f', VT) + cham(0, -68, 24, '#f7c948', VT) + so(0, -68, '¥', 34, '#7a5200'))
        // Ô giao dịch.
        s += mien('M756 640V300Q756 210 878 210Q1000 210 1000 300V640Z', '#bfe0ee', 'stroke="#7a5232" stroke-width="20"')
        sau(mo(h, s))
        let q = hop(430, 640, 1060, 900, 14, '#a8673a', VT) + hop(470, 690, 690, 860, 10, '#915529') + hop(770, 690, 990, 860, 10, '#915529') + hop(404, 612, 1060, 660, 12, '#d9a15f', VT)
        // Ghế thấp để xếp tiền.
        q += hop(440, 856, 470, 940, 6, '#6f4424') + hop(650, 856, 680, 940, 6, '#6f4424') + hop(420, 838, 700, 872, 10, '#c58a4c', VT)
        quay(mo(h, q))
        let o = ''
        let n = 0
        ROI_LE.forEach(([X0, Y0, g0], i) => {
          const t0 = 0.8 + i * 0.3, u = kep((ta - t0) / 0.3)
          if (u >= 1) { n++; return }
          const X = tron(X0, 560, muot(u)), Y = tron(Y0, 838 - i * 17 - 52, u * u) - 50 * S(u * PI)
          o += mo(kep((ta - 0.2 - i * 0.05) / 0.2), G(X, Y, g0 * (1 - u) + 200 * u * (1 - u), tron(0.8, 1, u), toTien(), tron(0.55, 1, u) * tron(0.8, 1, u)))
        })
        const dai = len(ta, 2.85, 0.6), u = kep((ta - 3.95) / 0.5)
        const X = tron(560, 612, muot(u)), Y = tron(838, 614, u) - 190 * S(u * PI), k = 1 + 0.32 * len(ta, 3.95, 0.6), be = xung(ta, 4.45, 4.68)
        const sang = nhay(ta, 4.8)
        if (sang > 0) o += mo(sang, G(X, Y, 0, k, hop(-136, -212, 136, 14, 26, 'none', 'stroke="#e2231a" stroke-width="20"'))) + toe(X, Y - 130, (ta - 4.8) / 0.45, { n: 12, r: 200, d: 60, w: 16, mau: '#e2231a' })
        o += bong(X, u > 0.7 ? 618 : 842, 150, 0.22) + G(X, Y, 10 * S(u * PI), k * (1 + 0.08 * be), cocTien(n, dai), k * (1 - 0.1 * be))
        if (dai > 0 && dai < 1) o += toe(560, 700, dai, { n: 8, r: 120, d: 40, w: 12, mau: '#d99a12' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 斤: bó rau lên cân đồng hồ, kim chỉ 0,5 kg ================= */
  const GOC_JIN = (kg) => -135 + 135 * kg, TAM = [668, 700], RD = 160
  const diem = (g, r) => [TAM[0] + r * S((g * PI) / 180), TAM[1] - r * C((g * PI) / 180)]
  const rau = () => [[-78, -34], [-46, 2], [-12, -8], [22, 6], [58, -4], [84, -32]].map(([X, g], i) => G(X * 0.5, 0, X * 0.42, 1, net(`M0 6Q${g * 0.2} -40 0 -70`, '#dfeec4', 22) + mien('M0-188C40-178 58-140 40-108C52-94 30-62 4-66C-30-62-50-92-40-110C-58-142-40-180 0-188Z', i % 2 ? '#4f9d45' : '#66b552', 'stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"') + net('M0-72V-160M0-108L-20-132M0-124L20-148', '#b9dd9a', 7))).join('') + hop(-56, -38, 56, 0, 10, '#e4574c', VT)
  CANH.斤 = canh(DAI, {
    vai: { muc: MUC(232, 'mieng 0 cuoi 1.5 o 2.2 cuoi 2.4 ngang 3.4 cuoito 8') },
    dien: [],
    kg: (ta) => (ta < 2.0 ? 0 : 0.5 * (1 - Math.exp(-(ta - 2.0) * 3.6) * C((ta - 2.0) * 10.5))),
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      // Cầm bó rau bên tua phải, tung lên đĩa cân, rồi trỏ vạch.
      const cam = 1 - len(ta, 1.6, 0.2)
      voi(p, m, 'P', 392, 828 - 40 * S(kep((ta - 1.2) / 0.5) * PI), cam * len(ta, 0.2, 0.3), 0.9)
      voi(p, m, 'P', 430, 640, khoang(ta, 1.55, 2.1, 0.15))
      p.dy -= 22 * xung(ta, 1.5, 2.0); p.q += 0.12 * xung(ta, 1.25, 1.55)
      voi(p, m, 'P', 500, 700, khoang(ta, 3.5, 7.9, 0.3))
      if (ta < 2.1) { p.gx = 0.9; p.gy = ta > 1.6 ? -0.8 : 0.2 } else if (ta < 3.4) { p.gx = 0.9; p.gy = 0.1; p.rot += 5 * len(ta, 2.2, 0.4) * (1 - len(ta, 3.3, 0.2)) } else { p.gx = 0.8; p.gy = -0.3; p.mat = 'vui' }
      p.dy -= 14 * xung(ta, 3.45, 3.8)
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), kgT = this.kg
      return (ta, the, { hien }) => {
        const h = kep(hien), kg = kgT(ta), lun = 14 * (ta < 2 ? 0 : kg / 0.5), sang = nhay(ta, 3.4)
        let s = nen('#fbe7c2') + [1, 2, 3, 4].map((i) => net(`M-20 ${i * 130}H1044`, '#f4dcae', 8)).join('') + [1, 2, 3, 4, 5, 6, 7].map((i) => net(`M${i * 130} -20V640`, '#f4dcae', 8)).join('')
        s += hop(-20, 930, 1044, 1044, 0, '#b9855a') + net('M-20 930H1044', '#8a5a30', 12)
        s += bong(668, 940, 250, 0.22) + hop(486, 908, 516, 960, 6, '#7a4a26') + hop(820, 908, 850, 960, 6, '#7a4a26') + hop(458, 884, 878, 918, 10, '#c58a4c', VT)
        // Cổ cân và đĩa cân.
        s += hop(642, 488 + lun, 694, 560, 6, '#8d95a1', VT)
        // Thân cân.
        s += mien('M528 540H808Q846 540 852 578L872 866Q874 886 852 886H484Q462 886 464 866L484 578Q490 540 528 540Z', '#d8473c', VT)
        s += cham(TAM[0], TAM[1], RD + 16, '#c3c9d1', VT) + cham(TAM[0], TAM[1], RD, '#fffdf6')
        for (let i = 0; i <= 20; i++) { const g = GOC_JIN(i / 10), to = i % 5 === 0, [a, b] = diem(g, RD - 8), [c, d] = diem(g, RD - (to ? 34 : 22)); s += net(`M${f(a)} ${f(b)}L${f(c)} ${f(d)}`, M.muc, to ? 9 : 4) }
        ;[['0', 0], ['0,5', 0.5], ['1', 1], ['1,5', 1.5], ['2', 2]].forEach(([chu, v]) => { const [X, Y] = diem(GOC_JIN(v), RD - 66); if (v !== 0.5) s += so(X, Y, chu, 38, M.muc) })
        const [vx, vy] = diem(GOC_JIN(0.5), RD - 70)
        if (sang > 0) { const [a, b] = diem(GOC_JIN(0.5), RD - 4), [c, d] = diem(GOC_JIN(0.5), RD - 40); s += mo(sang, cham(f(vx), f(vy), 40, '#e2231a') + net(`M${f(a)} ${f(b)}L${f(c)} ${f(d)}`, '#e2231a', 20)) }
        s += so(vx, vy, '0,5', 38, sang > 0.5 ? '#fffdf6' : M.muc) + so(TAM[0], TAM[1] + 100, 'kg', 40, '#7a6648')
        const [kx, ky] = diem(GOC_JIN(kg), RD - 30), [dx, dy] = diem(GOC_JIN(kg) + 180, 30)
        s += net(`M${f(dx)} ${f(dy)}L${f(kx)} ${f(ky)}`, '#d93025', 12) + cham(TAM[0], TAM[1], 20, M.muc) + cham(TAM[0], TAM[1], 7, '#fffdf6')
        s += mien(`M498 ${f(446 + lun)}H838Q830 ${f(496 + lun)} 782 ${f(496 + lun)}H554Q506 ${f(496 + lun)} 498 ${f(446 + lun)}Z`, '#c3c9d1', VT) + net(`M504 ${f(448 + lun)}H832`, '#e8ecf1', 12)
        sau(mo(h, s))
        const u = kep((ta - 1.55) / 0.45), X = tron(400, 668, u), Y = tron(826 - 40 * S(kep((ta - 1.2) / 0.5) * PI), 452 + lun, u) - 150 * S(u * PI), k = tron(0.62, 1.15, muot(u))
        let o = mo(len(ta, 0.25, 0.3), G(X, Y, tron(14, 0, u), k * (1 + 0.06 * xung(ta, 2.0, 2.2)), rau(), k * (1 - 0.1 * xung(ta, 2.0, 2.2))))
        o += toe(668, 450, (ta - 2.0) / 0.35, { n: 8, r: 150, d: 40, w: 12, mau: '#e0a82e', g0: 180, g1: 360 })
        o += nhanSo(668, 150, '0,5 kg', nay((ta - 3.4) / 0.35))
        o += toe(668, 150, (ta - 3.4) / 0.45, { n: 12, r: 200, d: 50, w: 14, mau: '#d93025' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 吨: cần cẩu đặt ô tô lên cân khổng lồ, kim đập tới 1000 kg ================= */
  const XE_X = 700, BAN_CAN = 846, T_DAT = 3.1, XE_LON = 2.9
  CANH.吨 = canh(8.4, {
    vai: { xe: { ai: 'xelam', x: XE_X, y: 470, lon: XE_LON, rieng: 1 }, muc: MUC(218, 'mieng 0 cuoi 1.0 o 2.9 ha 3.3 hato 4.6 o 5.4 cuoi 6.2 cuoito 8.4') },
    dien: [],
    cao: (ta) => (ta < 1.0 ? 470 : ta < T_DAT ? tron(470, BAN_CAN, muot((ta - 1.0) / (T_DAT - 1.0))) : BAN_CAN),
    lun: (ta) => (ta < T_DAT ? 0 : 36 * muot((ta - T_DAT) / 0.12) + 12 * rung(ta, T_DAT + 0.1, 20, 4)),
    sua(the, ta, vai) {
      const q = the.xe, p = the.muc, Y = this.cao(ta) + this.lun(ta)
      vai.xe.m.y = Y; q.hien = 1; q.dat = 0; q.mo = len(ta, 0.25, 0.4) * tanCuoi(ta, 8.4)
      q.rot += ta < T_DAT ? 3 * S(ta * 3.4) * (1 - len(ta, 2.6, 0.5)) : 1.6 * rung(ta, T_DAT, 22, 5)
      q.q += 0.08 * rung(ta, T_DAT, 18, 6)
      p.gx = 0.8; p.gy = ta < 2.2 ? -0.9 : ta < T_DAT ? -0.3 : 0
      p.dy -= 70 * xung(ta, T_DAT + 0.02, T_DAT + 0.45); p.q += 0.18 * xung(ta, T_DAT + 0.45, T_DAT + 0.75)
      if (ta > T_DAT && ta < 4.6) { haiTua(p, khoang(ta, T_DAT, 4.6, 0.15), -70); p.rot += -6 * khoang(ta, T_DAT, 4.6, 0.2) }
      if (ta > 4.6) { p.gx = -0.5; p.gy = -1 }
      if (ta > 6.2) { p.mat = 'vui'; haiTua(p, len(ta, 6.2, 0.3), -56); p.dy -= 14 * xung(ta, 6.25, 6.6) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = truocVaiPhu(x), tren = lop(x), X = x.vai.xe.m, caoT = this.cao, lunT = this.lun
      return (ta, the, { hien }) => {
        const h = kep(hien), lun = lunT(ta), yb = BAN_CAN + lun, sang = nhay(ta, 4.2)
        const kg = ta < T_DAT ? 0 : Math.min(1, muot((ta - T_DAT) / 0.75)) * 1000, gk = -90 + (kg / 1000) * 180 - (ta > T_DAT + 0.75 ? 7 * Math.abs(rung(ta, T_DAT + 0.75, 24, 5)) : 0)
        let s = nen('#cfe3ee') + [[0, 560, 130], [150, 640, 120], [330, 520, 150], [520, 610, 130], [690, 540, 120]].map(([x0, y, w]) => hop(x0, y, x0 + w, 920, 10, '#bcd3e0')).join('')
        s += hop(-20, 920, 1044, 1044, 0, '#c9bda6') + net('M-20 920H1044', '#9c8f76', 12)
        // Tháp và cần cẩu.
        s += hop(962, 36, 1012, 922, 6, '#f2a81c', VT) + Array.from({ length: 10 }, (_, i) => net(`M968 ${90 + i * 82}L1006 ${132 + i * 82}L968 ${174 + i * 82}`, '#c47f0e', 9)).join('') + hop(480, 30, 1012, 74, 10, '#f2a81c', VT) + net(Array.from({ length: 11 }, (_, i) => `M${500 + i * 46} 68L${523 + i * 46} 38L${546 + i * 46} 68`).join(''), '#c47f0e', 8)
        // Đồng hồ nửa vòng trên cột: hình khác hẳn cân đồng hồ tròn.
        const cx = 222, cy = 436, R = 190, P = (g, r) => [cx + r * S((g * PI) / 180), cy - r * C((g * PI) / 180)]
        s += hop(cx - 26, cy, cx + 26, 922, 8, '#7c8794', VT) + mien(`M${cx - R - 18} ${cy + 46}V${cy}A${R + 18} ${R + 18} 0 0 1 ${cx + R + 18} ${cy}V${cy + 46}Z`, '#3e4a53', VT) + mien(`M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}Z`, '#fffdf6')
        for (let i = 0; i <= 20; i++) { const g = -90 + i * 9, [a, b] = P(g, R - 8), [c, d] = P(g, R - (i % 5 ? 24 : 40)); s += net(`M${f(a)} ${f(b)}L${f(c)} ${f(d)}`, M.muc, i % 5 ? 4 : 9) }
        s += so(cx - 142, cy - 20, '0', 36, M.muc) + so(cx, cy - 120, '500', 36, M.muc)
        if (sang > 0) { const [a, b] = P(90, R - 4), [c, d] = P(90, R - 48); s += mo(sang, hop(cx + 74, cy - 46, cx + 180, cy - 2, 20, '#e2231a') + net(`M${f(a - 4)} ${f(b - 6)}L${f(c)} ${f(d - 6)}`, '#e2231a', 18)) }
        s += so(cx + 126, cy - 24, '1000', 38, sang > 0.5 ? '#fffdf6' : M.muc)
        const [kx, ky] = P(gk, R - 36); s += net(`M${cx} ${cy}L${f(kx)} ${f(ky)}`, '#d93025', 15) + cham(cx, cy, 20, M.muc) + cham(cx, cy, 7, '#fffdf6')
        s += so(cx, cy + 32, 'kg', 32, '#fffdf6')
        // Bàn cân trên lò xo.
        s += hop(420, 896, 980, 940, 10, '#5e6773', VT) + [480, 700, 920].map((X0) => { const a = yb + 34, b = 898, d = (b - a) / 6; return net(`M${X0} ${f(a)}` + [1, 2, 3, 4, 5, 6].map((i) => `L${X0 + (i % 2 ? 22 : -22)} ${f(a + d * i)}`).join(''), '#8d95a1', 10) }).join('')
        s += hop(412, yb, 988, yb + 40, 10, '#98a2ad', VT) + net(`M440 ${f(yb + 12)}H960`, '#c3c9d1', 8)
        s += bong(XE_X, yb + 3, 230 * (0.4 + 0.6 * len(ta, 1, 2)), 0.3)
        sau(mo(h, s))
        const q = the.xe, m = X; anMat(m)
        let o = ''
        const nha = len(ta, T_DAT + 0.25, 0.7), Ymoc = tron(Math.min(caoT(ta), BAN_CAN) + lun - 332, 112, nha)
        o += net(`M${XE_X} 72V${f(Ymoc)}`, '#3e4a53', 9) + net(`M${XE_X} ${f(Ymoc)}v18q-2 22 -22 20q-16-4-12-20`, '#3e4a53', 14) + hop(XE_X - 26, Ymoc - 30, XE_X + 26, Ymoc + 6, 8, '#f2a81c', VT)
        if (ta < T_DAT + 0.25) { const [ax, ay] = m.raSan(q, [-50, -62]), [bx, by] = m.raSan(q, [30, -96]); o += net(`M${f(ax)} ${f(ay)}L${XE_X - 6} ${f(Ymoc + 28)}L${f(bx)} ${f(by)}`, '#7a4a26', 11) }
        const lo = ta < T_DAT ? 'tron' : ta < 4.6 ? 'nham' : 'vui'
        o += theo(m, q, mat2(3, -43, 13.5, 10, { gx: -0.5, gy: ta < T_DAT ? 0.9 : 0.2, kieu: lo }) + (ta < T_DAT ? cham(3, -26, 4, M.muc) : net('M-5-28q8 7 16 0', M.muc, 3.5)))
        ve(mo(h, o))
        let t = ''
        // Cân kêu "ken két": các nét răng cưa ở hai đầu bàn cân.
        for (const t0 of [T_DAT, T_DAT + 0.35, T_DAT + 0.75]) { const u = (ta - t0) / 0.4; if (u > 0 && u < 1) t += mo(1 - u, net(`M${f(392 - 24 * u)} ${f(yb - 34)}l-22 16l22 16l-22 16M${f(994 + 4 * u)} ${f(yb + 44)}l18 14l-18 14l18 14`, '#fffdf6', 22) + net(`M${f(392 - 24 * u)} ${f(yb - 34)}l-22 16l22 16l-22 16M${f(994 + 4 * u)} ${f(yb + 44)}l18 14l-18 14l18 14`, '#d93025', 11)) }
        t += toe(XE_X, BAN_CAN + 40, (ta - T_DAT) / 0.4, { n: 10, r: 300, d: 46, w: 16, mau: '#fffdf6', g0: 180, g1: 360 })
        t += nhanSo(222, 150, '1000 kg', nay((ta - 4.2) / 0.35), 84) + toe(222, 150, (ta - 4.2) / 0.45, { n: 12, r: 190, d: 50, w: 14, mau: '#d93025' })
        tren(mo(h, t))
      }
    },
  })

  /* ================= 寸: đốt ngón cái của cậu bé đặt bên thước, dài 3,3 cm ================= */
  // Nắm tay giơ ngón cái, thước dựng đứng bên trái: số 0 ngang chót ngón, nếp đốt ngang vạch 3,3.
  const Y0 = 100, CM = 70, KHOP = Y0 + 3.3 * CM, TX = 352
  const D_CAI = 'M474 372C484 310 466 262 466 194C466 134 492 100 532 100C574 100 600 134 600 194C600 262 590 306 612 372Z'
  const D_DOT = `M481 ${KHOP}C483 290 466 252 466 194C466 134 492 100 532 100C574 100 600 134 600 194C600 252 592 290 598 ${KHOP}Z`
  const bienDa = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  CANH.寸 = canh(DAI, {
    vai: { be: { ai: 'bemat', x: 872, y: 556, lon: 3.3 }, muc: MUC(200, 'mieng 0 cuoi 2.2 o 3.4 cuoito 8') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, b = the.be
      b.dat = 0; b.gx = -0.9; b.gy = 0.8; b.mat = ta > 4.6 ? 'vui' : null; b.dy -= 3 * xung(ta, 4.6, 5.0)
      const soi = len(ta, 1.6, 0.4)
      p.gx = 0.8 * soi; p.gy = -soi
      voi(p, m, 'P', 420, 660, khoang(ta, 1.6, 7.9, 0.3))
      p.dx += 6 * khoang(ta, 1.8, 3.3, 0.3) * S(ta * 2)
      p.dy -= 14 * xung(ta, 3.5, 3.9); if (ta > 3.5) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ban = truocVaiPhu(x), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 3.4)
        let s = nen('#d6ecdf') + [0, 1, 2, 3, 4, 5, 6].map((i) => net(`M${60 + i * 160} -20V400`, '#c5e2d0', 40)).join('') + hop(-20, 900, 1044, 1044, 0, '#c9bda6') + net('M-20 900H1044', '#9c8f76', 12)
        sau(mo(h, s))
        const vao = muot((ta - 0.4) / 0.8), dx = (1 - vao) * 220, dy = -(1 - vao) * 60
        // Bàn: mặt bàn che nửa dưới cậu bé.
        let t = hop(60, 640, 110, 920, 8, '#8a5a30') + hop(914, 640, 964, 920, 8, '#8a5a30') + hop(-20, 390, 1044, 610, 6, '#e0ad6d', VT) + net('M20 436H300M680 560H1000M560 420H720', '#d29a57', 8) + hop(-20, 604, 1044, 668, 10, '#b87c42', VT)
        // Cẳng tay, nắm tay (bốn ngón gập) và ngón cái giơ lên của cậu bé.
        const D_TAY = 'M952 400Q1000 506 860 496L700 486'
        let tay = net(D_TAY, '#fffdf6', 118) + net(D_TAY, DA, 104)
        tay += mien(D_CAI, DA, bienDa)
        tay += mien('M520 352H676Q736 352 736 420V528Q736 596 670 596H520Z', DA, bienDa)
        for (let i = 0; i < 4; i++) tay += hop(452, 352 + i * 61, 640 - i * 6, 413 + i * 61, 30, DA, `stroke="${NEP}" stroke-width="7"`)
        // Móng và nếp gấp đốt.
        tay += hop(500, 120, 564, 200, 28, '#f2c3a0', `stroke="${NEP}" stroke-width="7"`) + net('M514 142Q532 130 548 138', '#fbe3d0', 9)
        tay += net(`M492 ${KHOP}Q536 ${KHOP + 16} 586 ${KHOP}`, NEP, 8)
        if (sang > 0) tay += mo(sang, `<path d="${D_DOT}" fill="#e2231a" fill-opacity="0.32" stroke="#e2231a" stroke-width="13" stroke-linejoin="round"/>`)
        t += G(dx, dy, 0, 1, tay)
        // Thước dựng sát ngón cái, chân thước đứng trên mặt bàn.
        t += hop(TX, Y0 - 26, TX + 92, Y0 + 7 * CM + 8, 10, '#ffd84a', VT)
        for (let i = 0; i <= 70; i++) { const w = i % 10 === 0 ? 34 : i % 5 === 0 ? 25 : 15; t += net(`M${TX + 88} ${f(Y0 + i * CM / 10)}h${-w}`, '#6b4e08', i % 10 === 0 ? 7 : 3) }
        for (let i = 0; i < 7; i++) t += so(TX + 28, Y0 + i * CM + 2, i, 38, '#4a3600')
        if (sang > 0) t += mo(sang, net(`M${TX + 84} ${Y0}V${KHOP}`, '#e2231a', 16) + net(`M${TX + 46} ${KHOP}H${TX + 104}`, '#e2231a', 9))
        ban(mo(h, t))
        let o = ''
        if (ta > 3.4) {
          const k = muot((ta - 3.4) / 0.3), B = TX - 34, GI = 160, GY = (Y0 + KHOP) / 2
          o += mo(k, net(`M${B - 22} ${Y0}h44M${B - 22} ${KHOP}h44M${B} ${Y0}V${KHOP}`, '#d93025', 11) + net(`M${B - 15} ${Y0 + 24}L${B} ${Y0 + 4}L${B + 15} ${Y0 + 24}M${B - 15} ${KHOP - 24}L${B} ${KHOP - 4}L${B + 15} ${KHOP - 24}`, '#d93025', 10))
          o += nhanSo(GI, GY, '3,3 cm', nay((ta - 3.4) / 0.35), 66) + toe(GI, GY, (ta - 3.4) / 0.45, { n: 12, r: 150, d: 40, w: 12, mau: '#d93025' })
        }
        tren(mo(h, o))
      }
    },
  })

  /* ================= 丈: sào 3,3 m bên tường, hai mực chồng lên nhau mới tới ngọn ================= */
  const DAT_Z = 970, M1 = (DAT_Z - 290) / 3.3, SAO_X = 684
  CANH.丈 = canh(8.4, {
    dat: DAT_Z,
    vai: { ban: { ai: 'muctinh', x: 1180, y: DAT_Z, lon: 3.2, rieng: 1, them: ['aomau cam', 'mieng 0 cuoi 3.0 o 3.8 cuoito 8.4'] }, muc: { ai: 'muctinh', x: 470, y: DAT_Z, lon: 3.2, them: ['mieng 0 cuoi 1.5 ngang 1.9 o 2.6 cuoi 3.8 o 4.3 cuoito 8.4'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.ban, b = vai.ban.m
      // Một mình thì với không tới: nhảy mấy cái.
      voi(p, m, 'P', SAO_X - 6, 720, khoang(ta, 0.4, 1.5, 0.2))
      voi(p, m, 'P', SAO_X - 40, 560, khoang(ta, 1.5, 2.5, 0.2))
      p.dy -= 26 * (xung(ta, 1.7, 2.05) + xung(ta, 2.1, 2.45)); if (ta > 1.5 && ta < 2.6) { p.gx = 0.6; p.gy = -1 }
      // Bạn chạy vào, nhảy lên đầu.
      const chay = muot((ta - 2.4) / 0.7), leo = kep((ta - 3.2) / 0.6), TREN = 640
      q.hien = ta > 2.4 ? 1 : 0; q.dat = leo > 0 ? 0 : 1; q.mo = tanCuoi(ta, 8.4)
      b.x = leo > 0 ? tron(866, 470, muot(leo)) : tron(1180, 866, chay); b.y = tron(DAT_Z, TREN, leo) - 210 * S(leo * PI)
      q.dy -= 10 * Math.abs(S(ta * 12)) * (chay > 0 && chay < 1 ? 1 : 0); q.q += 0.15 * xung(ta, 3.05, 3.2) + 0.12 * rung(ta, 3.8, 16, 5); q.rot += -14 * S(leo * PI)
      p.q += 0.2 * rung(ta, 3.8, 15, 4.5); if (ta > 3.8 && ta < 4.4) p.mat = 'chat'
      if (ta > 3.8) { haiTua(p, len(ta, 3.8, 0.25), -44); p.rot += 1.4 * S(ta * 5) * (1 - len(ta, 5, 1)); q.rot += 2 * S(ta * 5) * (1 - len(ta, 5, 1)) }
      if (ta > 3.3) p.gy = ta < 4.4 ? -1 : 0
      voi(q, b, 'P', SAO_X - 4, 330, len(ta, 4.0, 0.25), 0.5)
      if (ta > 4.0) { q.gx = 0.7; q.gy = -0.5 } else q.gx = -0.8
      if (ta > 4.6) { q.mat = 'vui'; p.mat = 'vui'; p.gx = 0; p.gy = 0 }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), muc = x.vai.muc.m, ban = x.vai.ban.m
      // Bạn đứng trên phải vẽ đè lên mực dưới.
      muc.g.after(ban.g)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 4.4)
        let s = nen('#bfe2f2') + hop(-20, 250, 800, 990, 6, '#e9b98a')
        for (let i = 0; i < 13; i++) { s += net(`M-20 ${300 + i * 56}H800`, '#dca672', 7); for (let j = 0; j < (i % 2 ? 6 : 7); j++) s += net(`M${f(j * 130 + (i % 2) * 65 - 10)} ${300 + i * 56}v56`, '#dca672', 7) }
        s += hop(-20, 250, 812, 286, 8, '#b86a44', VT) + hop(-20, DAT_Z - 8, 1044, 1044, 0, '#8fb865') + net(`M-20 ${DAT_Z - 8}H1044`, '#6f9648', 10)
        // Sào tre dựng lên.
        const dung = muot((ta - 0.4) / 0.9), goc_ = -34 * (1 - nay(dung))
        let sao = net(`M0 -8V${f(-3.3 * M1 + 8)}`, '#fffdf6', 40) + net(`M0 -8V${f(-3.3 * M1 + 8)}`, '#e3b23c', 28)
        for (let i = 1; i <= 6; i++) { const y = -i * 0.5 * M1; sao += net(`M-15 ${f(y)}H15`, '#8a6410', i % 2 ? 7 : 11) }
        if (sang > 0) sao += mo(sang, net(`M0 -8V${f(-3.3 * M1 + 8)}`, '#e2231a', 28))
        s += G(SAO_X, DAT_Z, goc_, 1, sao)
        sau(mo(h, s))
        let o = ''
        if (ta > 1.5 && ta < 2.6) { const [X, Y] = muc.raSan(the.muc, [-34, -104]); o += G(X, Y + 30 * ((ta * 1.6) % 1), 0, 1.3, mien('M0-22C10-4 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-4 0-22Z', '#4a9bd4', 'stroke="#fffdf6" stroke-width="4"')) }
        o += toe(470, 660, (ta - 3.8) / 0.35, { n: 8, r: 110, d: 40, w: 13, mau: '#fffdf6', g0: -30, g1: 210 })
        if (ta > 4.4) {
          const k = muot((ta - 4.4) / 0.3), y0 = DAT_Z, y1 = DAT_Z - 3.3 * M1
          o += mo(k, net(`M750 ${y0}V${f(y1)}M724 ${f(y1)}H776M724 ${y0}H776`, '#d93025', 13) + net(`M732 ${f(y1 + 30)}L750 ${f(y1 + 6)}L768 ${f(y1 + 30)}M732 ${y0 - 30}L750 ${y0 - 6}L768 ${y0 - 30}`, '#d93025', 11) + net(`M${SAO_X - 290} ${f(y1)}H${SAO_X + 20}`, '#d93025', 9))
          o += nhanSo(690, 150, '3,3 m', nay((ta - 4.4) / 0.35), 92) + toe(690, 150, (ta - 4.4) / 0.45, { n: 12, r: 170, d: 44, w: 13, mau: '#d93025' })
        }
        tren(mo(h, o))
      }
    },
  })

  /* ================= 厘 毫: chung một cây thước phóng to; kiến đi 1 cm, sợi lông lọt khe 1 mm ================= */
  const T0 = 200, CM_L = 560, T_Y = 440, T_H = 130
  const thuocTo = (o = '') => {
    let s = hop(T0 - 70, T_Y, T0 + CM_L + 200, T_Y + T_H, 14, '#ffd84a', VT)
    for (let i = 0; i <= 13; i++) { const X = T0 + i * (CM_L / 10), to = i % 10 === 0, giua = i % 5 === 0; s += net(`M${X} ${T_Y + 4}v${to ? 70 : giua ? 52 : 34}`, '#6b4e08', to ? 11 : giua ? 8 : 6) }
    return s + so(T0, T_Y + 103, '0', 48, '#4a3600') + so(T0 + CM_L, T_Y + 103, '1', 48, '#4a3600') + so(T0 + CM_L + 140, T_Y + 103, 'cm', 44, '#7a5d0a') + o
  }
  const banDo = (mat, ria) => hop(-20, 500, 1044, 660, 0, mat) + net('M-20 500H1044', ria, 10) + hop(60, 660, 116, 940, 8, ria) + hop(908, 660, 964, 940, 8, ria) + hop(-20, 648, 1044, 690, 6, ria)
  CANH.厘 = canh(DAI, {
    vai: { kien: { ai: 'kien44', x: T0, y: T_Y + 4, lon: 1.45, rieng: 1 }, muc: MUC(330, 'mieng 0 cuoi 1.2 o 2.0 cuoi 4.4 cuoito 8') },
    dien: [],
    di: (ta) => kep((ta - 1.1) / 3.1),
    sua(the, ta, vai) {
      const k = the.kien, p = the.muc, m = vai.muc.m, u = this.di(ta), X = T0 + CM_L * u
      // Đầu kiến đi đúng từ vạch 0 tới vạch 1.
      vai.kien.m.x = X - 66 * 1.45; vai.kien.m.y = T_Y + 6
      k.hien = 1; k.dat = 0; k.mo = tanCuoi(ta, DAI) * len(ta, 0.3, 0.3)
      k.dy -= 3 * Math.abs(S(ta * 14)) * (u > 0 && u < 1 ? 1 : 0) + 24 * xung(ta, 4.4, 4.8); k.q += 0.08 * rung(ta, 4.8, 18, 6)
      k.mat = ta > 4.4 ? 'vui' : null
      p.gy = -0.8; p.gx = kep((X - m.x) / 250, -1, 1)
      voi(p, m, 'P', X + 40, 560, khoang(ta, 1.0, 4.4, 0.3) * muot((X - m.x - 40) / 90))
      p.dy -= 18 * xung(ta, 4.45, 4.85); if (ta > 4.4) { p.mat = 'vui'; haiTua(p, len(ta, 4.6, 0.3), -56) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), di = this.di, K = x.vai.kien.m
      return (ta, the, { hien }) => {
        const h = kep(hien), u = di(ta), X = T0 + CM_L * u, sang = nhay(ta, 4.4)
        for (const q of K.mon) if (q.g) q.g.cu44 = u * 34
        let s = nen('#cfe6f7') + [[120, 130], [330, 70], [760, 120], [930, 250]].map(([a, b]) => cham(a, b, 14, '#bcd9ee')).join('') + hop(-20, 930, 1044, 1044, 0, '#c9a27a') + net('M-20 930H1044', '#9c7650', 12) + banDo('#d69a62', '#a86c38')
        let tr = ''
        if (u > 0.02) tr += mo(sang > 0 ? 0 : 0.55, hop(T0, T_Y + 4, X, T_Y + 40, 6, '#f28a5c'))
        if (sang > 0) tr += mo(sang, hop(T0, T_Y + 4, T0 + CM_L, T_Y + 72, 6, '#e2231a'))
        s += thuocTo(tr + (sang > 0 ? net(`M${T0} ${T_Y}v72M${T0 + CM_L} ${T_Y}v72`, '#8f120c', 12) : ''))
        sau(mo(h, s))
        let o = ''
        if (ta > 4.4) {
          const k = muot((ta - 4.4) / 0.3), GI = T0 + CM_L / 2
          o += mo(k, net(`M${T0} 224v60M${T0 + CM_L} 224v60M${T0} 254H${T0 + CM_L}`, '#d93025', 12) + net(`M${T0 + 30} 236L${T0 + 6} 254L${T0 + 30} 272M${T0 + CM_L - 30} 236L${T0 + CM_L - 6} 254L${T0 + CM_L - 30} 272`, '#d93025', 11))
          o += nhanSo(GI, 130, '1 cm', nay((ta - 4.4) / 0.35), 104) + toe(GI, 130, (ta - 4.4) / 0.45, { n: 12, r: 190, d: 50, w: 14, mau: '#d93025' })
        }
        tren(mo(h, o))
      }
    },
  })

  const KINH_X = 430, KINH_Y = 222, KINH_R = 200, MM = CM_L / 10
  CANH.毫 = canh(8.4, {
    vai: { muc: MUC(770, 'mieng 0 cuoi 1.4 o 2.4 ngang 3.6 hato 4.2 cuoito 8.4') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.gy = -0.9; p.gx = -0.7
      voi(p, m, 'T', 560, 690, khoang(ta, 1.0, 2.2, 0.3))
      // Nín thở lúc sợi lông rơi vào khe.
      p.q += 0.05 * khoang(ta, 2.4, 3.6, 0.3); p.rot += -5 * khoang(ta, 2.2, 3.7, 0.4)
      p.dy -= 20 * xung(ta, 3.75, 4.15); if (ta > 4.2) { p.mat = 'vui'; haiTua(p, len(ta, 4.4, 0.3), -56) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), maC = maId('kinh')
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 3.6), mk = nay((ta - 1.2) / 0.55)
        let s = nen('#e7dcf6') + [[860, 90], [940, 340], [90, 90]].map(([a, b]) => cham(a, b, 14, '#d8c9ee')).join('') + hop(-20, 930, 1044, 1044, 0, '#c9a27a') + net('M-20 930H1044', '#9c7650', 12) + banDo('#d69a62', '#a86c38')
        // Trên thước thật, 1 mm chỉ là một mẩu bé xíu.
        s += thuocTo(ta > 0.7 ? mo(ta < 3.6 ? muot((ta - 0.7) / 0.3) : sang, hop(T0, T_Y + 4, T0 + MM, T_Y + 58, 3, '#e2231a') + net(`M${T0} ${T_Y}v76M${T0 + MM} ${T_Y}v76`, '#8f120c', 9)) : '')
        // Kính lúp phóng to đúng khe ấy.
        if (mk > 0.02) {
          const cx = tron(T0 + MM / 2, KINH_X, kep(mk)), cy = tron(T_Y + 30, KINH_Y, kep(mk)), R = KINH_R * mk, k = R / KINH_R
          s += net(`M${T0} ${T_Y}L${f(cx - R * 0.98)} ${f(cy + R * 0.2)}M${T0 + MM} ${T_Y}L${f(cx - R * 0.42)} ${f(cy + R * 0.91)}`, '#6b5a8a', 8)
          s += net(`M${f(cx + R * 0.68)} ${f(cy + R * 0.73)}l${f(84 * k)} ${f(90 * k)}`, '#5a3a24', 44 * k) + cham(f(cx), f(cy), f(R), '#ffd84a')
          const V = 126, lot = muot((ta - 2.0) / 1.5), ly = -430 * (1 - lot), lac = 34 * (1 - lot) * S(ta * 5)
          let trong = ''
          if (sang > 0) trong += mo(sang * 0.9, hop(-V, -210, V, 210, 0, '#f0564a'))
          trong += net(`M${-V} -205V205M${V} -205V205`, '#6b4e08', 30)
          const long = `M${f(lac)} ${f(ly - 190)}C${f(-90 + lac)} ${f(ly - 100)} ${f(90 + lac)} ${f(ly - 30)} ${f(lac * 0.5 + 20)} ${f(ly + 50)}S-60 ${f(ly + 150)} 20 ${f(ly + 196)}`
          trong += net(long, '#fffdf6', 22) + net(long, '#3a2014', 10)
          s += `<clipPath id="${maC}"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}"/></clipPath><g clip-path="url(#${maC})"><g transform="translate(${f(cx)} ${f(cy)}) scale(${r2(k)})">${trong}</g></g>`
          s += cham(f(cx), f(cy), f(R), 'none', `stroke="#fffdf6" stroke-width="${f(34 * k)}"`) + cham(f(cx), f(cy), f(R), 'none', `stroke="#4f5d70" stroke-width="${f(20 * k)}"`)
        }
        sau(mo(h, s))
        let o = ''
        if (ta > 3.6) o += nhanSo(826, 210, '1 mm', nay((ta - 3.6) / 0.35), 92) + toe(826, 210, (ta - 3.6) / 0.45, { n: 12, r: 170, d: 46, w: 14, mau: '#d93025' }) + mo(muot((ta - 3.7) / 0.3), net('M712 222H650M674 204L650 222L674 240', '#d93025', 13))
        o += toe(KINH_X, KINH_Y, (ta - 3.5) / 0.4, { n: 14, r: KINH_R + 20, d: 34, w: 13, mau: '#fffdf6' })
        tren(mo(h, o))
      }
    },
  })
}
