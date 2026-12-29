/* CHỮ TRỪU TƯỢNG · 42. Số lượng, phần, khu vực, tiền   (giao-viec-19.md)
   Mẻ 1: 些 总 均 余 增 积 繁 丰 充 尽. Hàm nhỏ ở đầu chép từ tt-41b.js. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, nin, datChan } = DO_CANH.tien, { toe, duongDut, so } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const nhayDo = (a, b) => { const s = nhapDo(a, b); return (t) => kep((s(t) - 0.35) * 4) }
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const rad = (g) => (g * PI) / 180
  /** Nội suy theo mốc [[giây, giá trị], …], mỗi đoạn êm hai đầu. */
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const [a, x] = K[i], [b, y] = K[i + 1]; return tron(x, y, muot((t - a) / (b - a))) }
  const pha = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), kep(u))).toString(16).padStart(2, '0')).join('')
  const tiaLoe = (x, y, r, m = '#f2b632', w = 12) => net([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * PI) / 4; return `M${f(x + C(a) * r)} ${f(y + S(a) * r)}L${f(x + C(a) * (r + 34))} ${f(y + S(a) * (r + 34))}` }).join(''), m, w)
  const ngoiSao = (x, y, r, m = '#f2b632') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, m))
  const chot = ([x, y], m, k = 1) => cham(f(x), f(y), f(4.6 * m.s * k), 'var(--muc)', `stroke="${GIAY}" stroke-width="5"`)
  const toi = (m, p, t, X, Y, u = 1, o = {}) => buong(p, t, m.vaoRieng(p, [X, Y]), u, { k: 0.6, ...o })
  const giot = (x, y, k, m = '#3f7fb4') => (k <= 0.03 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0-22C10-6 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-6 0-22Z" fill="${m}" stroke="${GIAY}" stroke-width="4"/>`)
  const chanChay = (p, w, k) => { if (k < 0.01) return; p.chan = (i, c) => { const u = (((w + i * 0.4) % 1) + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] * tron(1, 0.72, k) + (x * 17 - 4) * k, c[1] - (tren ? S(v * PI) * 17 : 0) * k] } }

  const kep1 = (v) => Math.max(-1, Math.min(1, v))
  /** Viên kẹo gói giấy, tâm (0, 0), dài 112 (theo viên kẹo ở 23). */
  const keo = (m) => mien('M-24 0L-55-21Q-47-9-57 0Q-47 9-54 21ZM24 0L55-21Q47-9 57 0Q47 9 54 21Z', m, vienGiay(6)) + E(0, 0, 35, 28, m, vienGiay(6)) + vach('M-11-23Q-21 0-11 23M11-23Q21 0 11 23', M.trang, 7)
  const MAU_KEO = [M.hong, M.nghe, M.ngoc, M.lam, M.cam, '#9a6a9c']
  const gach = (y, mau, vien) => hop(-20, y, 1044, 1044, 0, mau) + net(`M-20 ${y}H1044`, vien, 8)

  /* ================= 些: rổ đầy ụ, chỉ bốc ra bốn viên ================= */
  /* Đống kẹo trong rổ: ba hàng ngoài cùng ở đỉnh đống là chỗ bốn viên bị bốc đi. */
  const DONG_KEO = []
  for (const [y, n, x0, dx] of [[742, 7, 86, 62], [704, 7, 92, 61], [664, 7, 80, 64], [622, 6, 108, 64], [578, 5, 134, 64], [532, 4, 158, 66], [488, 3, 190, 66], [450, 2, 222, 66]])
    for (let i = 0; i < n; i++) DONG_KEO.push([x0 + i * dx + ((i * 37 + y) % 17) - 8, y + ((i * 53 + y) % 13) - 6, ((i * 71 + y) % 60) - 30, MAU_KEO[(i * 5 + DONG_KEO.length * 7) % 6]])
  const BON = [[-60, -42, -12], [60, -46, 14], [-54, 30, 10], [58, 26, -16]], BON_MAU = [M.hong, M.ngoc, M.nghe, M.lam]
  CANH.些 = {
    lon: 3.4, dat: 934, D: 8,
    vai: { muc: { ai: 'muctinh', x: 832, them: ['mieng 0 cuoi 2.0 cuoito 2.6 cuoi 5.05 ha 5.45 rang 5.75 cuoi 6.0 cuoito 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      // Tua thò vào rổ, bốc một nhúm, đưa ra giữa khoảng trống; 4,6 đưa lại gần miệng.
      const [x, y] = choNhum(ta)
      toi(m, p, 'T', x, y + 66, muot((ta - 0.6) / 0.6), { k: 0.55 })
      p.gx = -0.9 * muot((ta - 0.2) / 0.3); p.gy = ta < 1.9 ? 0.2 : ta < 4.7 ? -0.6 : 0.1
      if (ta > 1.9 && ta < 2.3) p.mat = 'tron'
      if (ta > 5.5) { p.mat = 'vui'; p.q += 0.05 * S(ta * 16) * muot((6.6 - ta) / 0.3) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = hop(-20, -20, 1044, 1044, 0, '#f3e2c0') + gach(930, '#c9b08a', '#a8895f')
        // Rổ: đống kẹo, thân rổ đan, hai mắt trên thân.
        const mo1 = 0.45 * khoang(ta, 2.2, 4.4, 0.3)
        s += hop(52, 752, 476, 790, 18, '#8a5a32')
        for (const [X, Y, g, mau] of DONG_KEO) s += G(X, Y, g, 0.78, keo(mau))
        s += mien('M40 752H488L440 932H88Z', '#c48f56', `stroke="${GIAY}" stroke-width="8" stroke-linejoin="round"`)
        for (const y of [800, 848, 896]) s += net(`M${f(52 + (y - 752) * 0.26)} ${y}H${f(476 - (y - 752) * 0.26)}`, '#9c6a34', 10)
        for (let i = 0; i < 8; i++) s += net(`M${92 + i * 49} 764L${116 + i * 42} 924`, '#9c6a34', 8)
        s += hop(32, 736, 496, 772, 18, '#a8703c', VN)
        for (const q of [-1, 1]) s += cham(264 + q * 56, 836, 30, M.trang, `stroke="#7d4f28" stroke-width="5"`) + cham(f(264 + q * 56 + 9 * muot((ta - 1.5) / 0.3)), f(836 - 6 * muot((ta - 1.9) / 0.4)), 15, M.muc)
        s += net('M240 884q24 18 48 0', '#5b3a1c', 9)
        if (mo1 > 0.01) s += `<path d="M28 420H508V946H28Z" fill="#f3e2c0" opacity="${r2(mo1)}"/>`
        sau(mo(h, s))
        let o = ''
        const [cx, cy] = choNhum(ta), lay = ta > 1.2, an = muot((ta - 5.1) / 0.36)
        // Chót tua cuộn thành muỗng đỡ nhúm kẹo.
        if (ta > 1.1) { const [tx, ty] = m.raSan(p, p.tay.T.c), k = muot((ta - 1.1) / 0.4); const d = `M${f(tx)} ${f(ty)}Q${f(tx - 90 * k)} ${f(ty + 8)} ${f(tx - 92 * k)} ${f(ty - 50 * k)}M${f(tx)} ${f(ty)}Q${f(tx + 40 * k)} ${f(ty + 4)} ${f(tx + 66 * k)} ${f(ty - 26 * k)}`; o += net(d, GIAY, 42) + net(d, 'var(--muc)', 28) }
        // Vòng đỏ ôm bốn viên, nháy ba nhịp.
        const nh = khoang(ta, 2.2, 4.2, 0.15), nhip = Math.max(xung(ta, 2.25, 2.75), xung(ta, 2.85, 3.35), xung(ta, 3.45, 3.95))
        if (nh > 0.01) o += mo(nh, E(f(cx), f(cy - 8), f(174 + 12 * nhip), f(136 + 10 * nhip), '#e8634f', `fill-opacity="${r2(0.1 + 0.45 * nhip)}" stroke="${M.son}" stroke-width="13" stroke-dasharray="40 28"`))
        if (lay) BON.forEach(([dx, dy, g], i) => {
          let X = cx + dx, Y = cy + dy, k = 1
          if (i === 3 && an > 0) { const [mx, my] = m.raSan(p, [-4, -38]); X = tron(X, mx, an); Y = tron(Y, my + 4, an) + 0 * an; k = 1 - 0.75 * muot((an - 0.6) / 0.4) }
          if (i !== 3 || ta < 5.46) o += G(X, Y - 10 * nhip, g, (1.0 + 0.1 * nhip) * k, keo(BON_MAU[i]))
        })
        o += toe(cx, cy - 10, (ta - 1.85) / 0.45, { n: 10, r: 120, d: 50, w: 12, mau: '#f2b632' })
        ve(mo(h, o))
      }
    },
  }
  /** Chỗ nhúm kẹo: nằm trên đỉnh đống, được rút ra giữa, đưa xuống gần miệng rồi trả lại. */
  const choNhum = (t) => {
    const K = [[0, [700, 800]], [0.6, [700, 800]], [1.35, [278, 486]], [1.75, [278, 486]], [2.25, [590, 452]], [4.55, [590, 452]], [5.05, [600, 800]], [5.5, [600, 800]], [6.1, [590, 470]], [8, [590, 470]]]
    let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++
    const [a, P] = K[i], [b, Q] = K[i + 1], u = muot((t - a) / (b - a))
    return [tron(P[0], Q[0], u), tron(P[1], Q[1], u) - (i === 3 ? 90 * S(u * PI) : 0)]
  }

  /* ================= 总: ba heo đất đổ chung một đống: 2 + 3 + 4 = 9 ================= */
  const heoMau = (ten, than, dam, sang) => ({ ...NHAN_VAT.heodat, ten, mau: { mau: than }, mon: (k, w) => NHAN_VAT.heodat.mon(k, w).map((q) => ({ ...q, ve: q.ve.replaceAll('#d77f88', dam).replaceAll('#d97f88', dam).replaceAll('#f7ccd3', sang) })) })
  Object.assign(NHAN_VAT, { heolam42: heoMau('Heo đất xanh', '#9cc6e6', '#6c9cc6', '#d6ebf8'), heovang42: heoMau('Heo đất vàng', '#f2cd6a', '#d0a038', '#fdeeb8') })
  const HEO_X = [176, 512, 848], SO_XU = [2, 3, 4], DO_T = [0.6, 1.3, 2.0]
  /* Chín đồng xếp tháp 4, 3, 2 cho dễ đếm. */
  const O_XU = [[362, 896], [462, 896], [562, 896], [662, 896], [412, 808], [512, 808], [612, 808], [462, 720], [562, 720]]
  const XU = [], dongXu = (r = 47) => cham(0, 0, r, '#f2b632', `stroke="#b7801c" stroke-width="7"`) + cham(0, 0, r * 0.66, '#ffd75a', `stroke="#d0992a" stroke-width="5"`)
  SO_XU.forEach((n, i) => { for (let j = 0; j < n; j++) XU.push([i, DO_T[i] + 0.12 + j * 0.13]) })
  CANH.总 = {
    lon: 2.3, dat: 486, D: 8,
    vai: { a: { ai: 'heodat', x: HEO_X[0] }, b: { ai: 'heolam42', x: HEO_X[1] }, c: { ai: 'heovang42', x: HEO_X[2] } },
    dien: ['0.3 b nhin a', '0.3 c nhin a', '1.2 a nhin b', '1.9 a nhin c', '1.9 b nhin c', '2.9 a nhin ta', '2.9 b nhin ta', '2.9 c nhin ta', '3.3 a mat vui 1', '3.3 b mat vui 1', '3.3 c mat vui 1'],
    sua(the, ta, vai) {
      ;['a', 'b', 'c'].forEach((k, i) => {
        const p = the[k], n = khoang(ta, DO_T[i], DO_T[i] + 0.2 + SO_XU[i] * 0.13, 0.18)
        p.rot += [24, 16, -24][i] * n; p.dy -= 14 * n; p.q += 0.02 * S(ta * 30) * n
        // Cúi nhìn đống xu.
        const cui = muot((ta - 4.6) / 0.5); p.rot += [13, 0, -13][i] * cui; p.q += (i === 1 ? 0.12 : 0.03) * cui
        if (cui > 0.5) { p.gx = [0.9, 0, -0.9][i]; p.gy = 1 }
        p.q += 0.1 * rung(ta, 5.2 + i * 0.12, 18, 6)
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = ['a', 'b', 'c'].map((k) => x.vai[k].m)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = hop(-20, -20, 1044, 1044, 0, '#efe3c6') + gach(946, '#c9b08a', '#a8895f')
        const kq = muot((ta - 3.2) / 0.2)
        HEO_X.forEach((X, i) => { s += G(X, 148, 0, 1 + 0.2 * xung(ta, DO_T[i], DO_T[i] + 0.4), so(0, 0, String(SO_XU[i]), 150, M.muc)) })
        const v = muot((ta - 2.9) / 0.3)
        if (v > 0.01) s += net(`M80 248H${f(80 + 864 * v)}`, M.son, 16)
        // Dấu cộng giữa ba số.
        for (const [i, X] of [344, 680].entries()) s += G(X, 148, 0, nay((ta - 2.65 - i * 0.12) / 0.3), net('M-30 0H30M0-30V30', M.son, 18))
        sau(mo(h, s))
        let o = ''
        XU.forEach(([i, t], j) => {
          const u = (ta - t) / 0.5; if (u <= 0) return
          const k = kep(u), [ax, ay] = MM[i].raSan(the['abc'[i]], [[30, -12, -30][i], -18]), [bx, by] = O_XU[j]
          o += G(tron(ax, bx, muot(k)), tron(ay, by, k * k) + (u > 1 ? -14 * rung(ta, t + 0.5, 20, 8) : 0), 0, tron(0.6, 1, k), dongXu())
        })
        // Đống xu mở mắt.
        const mm = muot((ta - 4.6) / 0.3)
        if (mm > 0.01) { for (const q of [-1, 1]) o += G(512 + q * 46, 806, 0, mm, E(0, 0, 24, 27, M.trang, `stroke="${M.muc}" stroke-width="5"`) + cham(0, -7, 13, M.muc) + cham(-5, -13, 4, M.trang)); o += mo(mm, net('M486 848q26 22 52 0', M.muc, 10)) }
        // Dấu bằng và tổng.
        if (ta > 3.0) o += G(748, 786, 0, nay((ta - 3.0) / 0.3), net('M-28-22H28M-28 22H28', M.son, 20))
        if (kq > 0.01) { const sang = ta < 4.4 && (ta - 3.2) % 0.4 < 0.22; o += G(902, 786, 0, nay((ta - 3.2) / 0.35), cham(0, 0, 96, sang ? M.son : '#fff3d6', `stroke="${M.son}" stroke-width="14"`) + so(0, 0, '9', 150, sang ? M.trang : M.son)) + toe(902, 786, (ta - 3.2) / 0.55, { n: 10, r: 108, d: 50, w: 14, mau: M.son, g0: -130, g1: 130 }) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 均: ba cốc thông đáy, nước tự bằng nhau ================= */
  const COC_X = [190, 512, 834], COC_Y = 716, COC_K = 2.45
  const nuaRong = (y) => 44 + (13 * y) / 128 // nửa bề ngang cốc ở độ cao y (đơn vị cốc)
  const theTich = (h) => 88 * h + (13 * h * h) / 128
  const caoNuoc = (V) => (-88 + Math.sqrt(88 * 88 + (4 * 13 * V) / 128)) / (26 / 128)
  const V0 = [104, 26, 62].map(theTich), VDEU = (V0[0] + V0[1] + V0[2]) / 3, H_DEU = caoNuoc(VDEU)
  /** Lượng nước mỗi cốc; tổng ba cốc lúc nào cũng như nhau. */
  const nuocCoc = (i, t) => { const u = Math.max(0, t - 1.6), d = Math.exp(-1.15 * u) * C(3.9 * u) * (1 - muot((t - 3.0) / 0.6)); return VDEU + (V0[i] - VDEU) * d }
  CANH.均 = {
    lon: COC_K, dat: COC_Y, D: 8,
    vai: { a: { ai: 'coclon', x: COC_X[0] }, b: { ai: 'coclon', x: COC_X[1] }, c: { ai: 'coclon', x: COC_X[2] } },
    dien: ['0.3 a nhin b', '0.3 c nhin b', '0.5 b nhin len', '0.5 a mat vui 1', '1.6 a mat tron 0.6', '1.6 b mat tron 0.6', '2.0 b nhin ta', '3.8 a nhin b', '3.8 c nhin b', '4.6 a nhin ta', '4.6 c nhin ta', '4.6 a mat vui 3', '4.6 b mat vui 3', '4.6 c mat vui 3'],
    sua(the, ta, vai) {
      ;['a', 'b', 'c'].forEach((k) => { const p = the[k]; p.dat = 0; p.q += 0.035 * S((ta - 4.6) * 6.5) * muot((ta - 4.6) / 0.4) })
      if (ta < 1.6) { the.b.q += 0.08 * muot((ta - 0.4) / 0.3); the.a.q -= 0.05 * muot((ta - 0.4) / 0.3); the.b.mat = 'buon' }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = ['a', 'b', 'c'].map((k) => x.vai[k].m)
      // Nước và miệng nằm trong cốc, ngay dưới đôi mắt.
      const NUOC = MM.map((m) => { const g = el(m.g, 'g'); m.gMat.before(g); return g })
      return (ta, the, { hien }) => {
        const h = kep(hien)
        NUOC.forEach((g, i) => {
          const hn = caoNuoc(nuocCoc(i, ta)), song = (ta > 1.6 ? 5 * Math.exp(-(ta - 1.6) * 1.1) : 0) + 2.2 * muot((ta - 4.6) / 0.4) + 0.6
          const w = nuaRong(hn) - 3, y = (j) => -hn + song * S((j / 8) * PI * 2 + ta * 6.5)
          let d = `M${-(nuaRong(4) - 3)}-4`; for (let j = 0; j <= 8; j++) d += `L${f(-w + (w * j) / 4)} ${f(y(j))}`; d += `L${nuaRong(4) - 3}-4Z`
          let s = `<path d="${d}" fill="#7cc0e4"/>` + `<path d="${d.slice(d.indexOf('L'), d.lastIndexOf('L')).replace('L', 'M')}" fill="none" stroke="#3f7fb4" stroke-width="2.6"/>`
          const vui = ta > 4.6 || (i === 0 && ta < 1.6), buon = i === 1 && ta < 1.6
          s += buon ? net('M-8-27q8-8 16 0', M.muc, 2.8) : vui ? mien('M-9-34Q0-20 9-34Z', M.muc) : net('M-7-31q7 6 14 0', M.muc, 2.8)
          sua1(g, mo(h, s))
        })
        let s = hop(-20, -20, 1044, 1044, 0, '#e6eef0') + gach(880, '#c9b08a', '#a8895f')
        // Ống nối đáy và hai van.
        s += net(`M${COC_X[0]} ${COC_Y - 6}V800H${COC_X[2]}V${COC_Y - 6}M${COC_X[1]} ${COC_Y - 6}V800`, '#8d999c', 46) + net(`M${COC_X[0]} ${COC_Y - 6}V800H${COC_X[2]}V${COC_Y - 6}M${COC_X[1]} ${COC_Y - 6}V800`, '#7cc0e4', 24)
        const mo2 = muot((ta - 1.3) / 0.35)
        for (const X of [351, 673]) s += G(X, 800, 90 * mo2, 1, cham(0, 0, 40, M.son, VN) + net('M-28 0H28M0-28V28', M.trang, 9)) + (mo2 < 0.5 ? hop(X - 8, 776, X + 8, 824, 3, '#5d6670') : '')
        sau(mo(h, s))
        let o = toe(351, 800, (ta - 1.6) / 0.4, { n: 8, r: 48, d: 36, w: 10, mau: M.son }) + toe(673, 800, (ta - 1.6) / 0.4, { n: 8, r: 48, d: 36, w: 10, mau: M.son })
        const v = muot((ta - 3.6) / 0.4)
        if (v > 0.01) { const Y = COC_Y - H_DEU * COC_K, nh = ta < 4.8 && (ta - 3.6) % 0.4 < 0.22; o += net(Array.from({ length: Math.ceil(v * 19) }, (_, i) => `M${30 + i * 51} ${f(Y)}h30`).join(''), M.son, nh ? 19 : 12) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 余: chia bảy viên, thừa một ================= */
  const BAN_X = [180, 512, 844], KEO_X = [176, 288, 400, 512, 624, 736, 848], Y_HANG = 846
  /* [viên, con nhận, chỗ trên đĩa, giây bắt đầu kéo] */
  const CHIA = [[0, 0, -1, 0.7], [2, 1, -1, 1.0], [6, 2, 1, 1.3], [1, 0, 1, 1.85], [4, 1, 1, 2.15], [5, 2, -1, 2.45]]
  const viTriKeo = (i, t) => {
    const c = CHIA.find((q) => q[0] === i); if (!c) return [KEO_X[i], Y_HANG]
    const [, a, q, t0] = c, u = muot((t - t0) / 0.38)
    return [tron(KEO_X[i], BAN_X[a] + q * 52, u), tron(Y_HANG, 744, u) - 50 * S(u * PI)]
  }
  CANH.余 = {
    lon: 3.15, dat: 700, D: 8.4,
    vai: {
      a: { ai: 'muctinh', x: BAN_X[0], them: ['aomau cam', 'mieng 0 cuoi 3.0 o 5.4 cuoi 8.4'] },
      b: { ai: 'muctinh', x: BAN_X[1], them: ['aomau ngoc', 'mieng 0 cuoi 3.0 o 5.4 cuoi 8.4'] },
      c: { ai: 'muctinh', x: BAN_X[2], them: ['aomau cham', 'mieng 0 cuoi 3.0 o 5.4 cuoi 8.4'] },
    },
    dien: [],
    sua(the, ta, vai) {
      ;['a', 'b', 'c'].forEach((k, a) => {
        const p = the[k], m = vai[k].m
        // Lượt của mình: kéo viên kẹo về đĩa.
        for (const [i, ai, , t0] of CHIA) if (ai === a) {
          const u = khoang(ta, t0 - 0.2, t0 + 0.42, 0.14); if (u <= 0.001) continue
          const [X, Y] = viTriKeo(i, ta), phai = X > m.x + 8 || (a === 1 && i > 3)
          toi(m, p, phai ? 'P' : 'T', X, Y - 20, u, { k: 0.6 })
        }
        const [kx] = [512]
        p.gy = 0.8; p.gx = kep1((kx - m.x) / 260)
        if (ta > 4.0 && ta < 4.45) { p.gx = a === 0 ? 1 : a === 2 ? -1 : -1; p.gy = 0 }
        if (ta >= 4.45 && ta < 4.9) { p.gx = a === 0 ? 1 : a === 2 ? -1 : 1; p.gy = 0 }
        if (ta > 3.05 && ta < 3.5) p.mat = 'tron'
        // Ba chót tua rón rén nhích tới, rồi khựng.
        const ron = muot((ta - 5.4) / 1.4), nhip = ron < 1 ? 0.04 * S(ta * 17) : 0
        const dich = [[404, 830], [560, 776], [620, 830]][a], tu = [[250, 720], [590, 706], [774, 720]][a]
        toi(m, p, a === 2 ? 'T' : 'P', tron(tu[0], dich[0], ron + nhip), tron(tu[1], dich[1], ron + nhip), muot((ta - 5.3) / 0.3), { k: 0.55 })
        if (ta > 6.9) { p.mat = 'tron'; p.gx = a === 0 ? 1 : a === 2 ? -1 : ta < 7.5 ? -1 : 1; p.gy = 0; p.q += 0.06 * rung(ta, 6.9, 20, 5) }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = ['a', 'b', 'c'].map((k) => x.vai[k].m)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = hop(-20, -20, 1044, 1044, 0, '#f1e6cc') + gach(980, '#c9b08a', '#a8895f')
        // Bàn: mặt bàn, mép trước, chân; ba đĩa.
        s += hop(40, 892, 84, 990, 4, '#7d4f28') + hop(940, 892, 984, 990, 4, '#7d4f28') + hop(8, 690, 1016, 900, 26, '#c48f56', VN) + hop(8, 884, 1016, 924, 14, '#a8703c', VN)
        for (const X of BAN_X) s += E(X, 752, 112, 40, M.trang, `stroke="#c8b890" stroke-width="7"`) + E(X, 752, 76, 25, '#f1ebdc')
        sau(mo(h, s))
        let o = ''
        const du = ta > 3.0
        if (du) { const nh = ta < 4.6 && (ta - 3.0) % 0.4 < 0.22; o += cham(512, Y_HANG, f(84 + 14 * xung(ta, 3.0, 3.4)), M.son, `fill-opacity="${nh ? 0.6 : 0.22}" stroke="${M.son}" stroke-width="10"`) }
        for (let i = 0; i < 7; i++) {
          const [X, Y] = viTriKeo(i, ta)
          o += G(X, Y - (i === 3 ? 10 * xung(ta, 3.0, 3.4) : 0), ((i * 47) % 24) - 12 + (i === 3 ? 0 : 0), i === 3 && du ? 1.25 : 0.86, keo(MAU_KEO[(i + 4) % 6]))
        }
        // Viên thừa ngơ ngác ngó quanh.
        if (du) { const lx = ta < 3.5 ? -1 : ta < 4.0 ? 1 : ta < 4.6 ? -1 : ta < 5.4 ? 1 : S(ta * 4), k = nay((ta - 3.0) / 0.3); for (const q of [-1, 1]) o += G(512 + q * 21, Y_HANG - 6, 0, k, cham(0, 0, 18, M.trang, `stroke="${M.muc}" stroke-width="3"`) + cham(f(lx * 8), 0, 9.5, M.muc)); o += mo(k, net(`M500 ${Y_HANG + 24}q12-8 24 0`, M.muc, 5)) }
        // Chót tua đặt trên viên đang kéo.
        for (const [i, a, , t0] of CHIA) if (ta > t0 && ta < t0 + 0.4) { const p = the['abc'[a]], [X, Y] = viTriKeo(i, ta); const t = ['T', 'P'].reduce((b, k) => { const q = MM[a].raSan(p, p.tay[k].c), d = Math.hypot(q[0] - X, q[1] - Y); return !b || d < b[1] ? [q, d] : b }, null); o += chot(t[0], MM[a]) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 增: từng đồng rơi thêm, chồng cao dần ================= */
  const XU_W = 300, XU_H = 74, DAY = 966, ROI_T = [0.8, 1.5, 2.1, 2.6, 3.0, 3.4]
  /** Một đồng xu nhìn nghiêng, gốc ở giữa đáy (đơn vị xu: rộng 100, dày 25). */
  const xuNgang = (sang = 0) => `<path d="M-50-19V-6C-50 3 50 3 50-6V-19Z" fill="#d99c22" stroke="${GIAY}" stroke-width="2.4" stroke-linejoin="round"/>` + E(0, -19, 50, 7, '#ffd75a', `stroke="#b7801c" stroke-width="1.8"`) + vach('M-34-12V-2M-18-11V-1M18-11V-1M34-12V-2', '#b7801c', 2) + (sang > 0.01 ? `<path d="M-50-19V-6C-50 3 50 3 50-6V-19C50-28-50-28-50-19Z" fill="#fff6c8" opacity="${r2(sang)}"/>` : '')
  NHAN_VAT.xutren42 = vat('Đồng xu có mắt', 100, 25, 'M-50-19C-50-28 50-28 50-19L50-6C50 3-50 3-50-6Z', { x: 14, y: -14, to: 1.2 }, () => [
    { lop: 'than', thu: 0, goc: [0, -12], ve: vach('M-5-6q5 5 10 0', '#6a4a10', 2) },
    { lop: 'sau', thu: 0, goc: [0, -12], ve: '' },
  ], { mau: { mau: '#f2b632' }, mauMat: M.muc })
  const soXu = (t) => 3 + ROI_T.filter((a) => t >= a).length
  const lac = (i, t) => 26 * S((t - 4.2) * 4.6) * muot((t - 4.2) / 0.5) * (i / 8) ** 2
  CANH.增 = {
    lon: 3, dat: DAY - 2 * XU_H, D: 7.8,
    vai: { xu: { ai: 'xutren42', x: 468 } },
    dien: ['0.4 xu nhin len', '4.3 xu nhin ta', '4.6 xu mat vui 2.6'],
    sua(the, ta, vai) {
      const p = the.xu, m = vai.xu.m, n = soXu(ta)
      m.y = DAY - (n - 1) * XU_H; m.x = 468 + lac(n - 1, ta); p.dat = 0
      let q = 0; for (const t of ROI_T) q += rung(ta, t, 22, 7)
      p.q += 0.2 * q; p.rot += 3.4 * C((ta - 4.2) * 4.6) * muot((ta - 4.2) / 0.5)
      for (const t of ROI_T) if (ta > t - 0.35 && ta < t) { p.gy = -1; p.gx = 0 }
      for (const t of ROI_T) if (ta > t && ta < t + 0.22) p.mat = 'chat'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.xu.m
      return (ta, the, { hien }) => {
        const h = kep(hien), n = soXu(ta)
        let s = hop(-20, -20, 1044, 1044, 0, '#eae0c8') + gach(DAY + 6, '#c9b08a', '#a8895f')
        let nen = 0; for (const t of ROI_T) nen += rung(ta, t, 22, 7)
        for (let i = 0; i < n - 1; i++) { const moi = i >= 3 ? ROI_T[i - 3] : -9; s += `<g transform="translate(${f(468 + lac(i, ta) + ((i * 37) % 11) - 5)} ${f(DAY - i * XU_H * (1 - 0.02 * nen))}) scale(3 ${r2(3 * (1 - 0.06 * nen))})">${xuNgang(xung(ta, moi, moi + 0.5) * 0.85)}</g>` }
        // Mũi tên đỏ dài theo chiều cao chồng.
        let cao = 3 * XU_H; for (const t of ROI_T) cao += XU_H * muot((ta - t) / 0.25)
        const y1 = DAY - cao
        s += net(`M830 ${DAY}V${f(y1 + 24)}`, M.son, 44) + mien(`M770 ${f(y1 + 50)}L830 ${f(y1 - 40)}L890 ${f(y1 + 50)}Z`, M.son, `stroke="${M.son}" stroke-width="16" stroke-linejoin="round"`)
        sau(mo(h, s))
        let o = ''
        ROI_T.forEach((t, i) => {
          const u = (ta - t + 0.42) / 0.42, Y = DAY - (i + 3) * XU_H
          if (u > 0 && u < 1) o += `<g transform="translate(468 ${f(tron(-60, Y, u * u))}) scale(3) rotate(${f(8 * (1 - u) * (i % 2 ? 1 : -1))})">${xuNgang()}</g>`
          const v = (ta - t) / 0.75
          if (v > 0 && v < 1) o += `<g opacity="${r2(kep((1 - v) * 3))}">${G(196, Y - 60 - 60 * v, 0, nay(v / 0.35), net('M-36 0H36M0-36V36', M.son, 22))}</g>`
          o += toe(468, Y - 20, (ta - t) / 0.35, { n: 6, r: 170, d: 40, w: 11, mau: '#f2b632', g0: 160, g1: 380 })
        })
        for (let i = 0; i < 5; i++) { const u = (ta - 4.4 - i * 0.2) % 1.4; if (ta > 4.4 + i * 0.2 && u < 0.6) o += ngoiSao(270 + ((i * 131) % 420), 260 + ((i * 173) % 640), 34 * S((u / 0.6) * PI)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 积: lăn tuyết, quả cầu to đều không ngừng ================= */
  const DOC_T = 0.1, datT = (x) => 866 - (x - 512) * DOC_T, CAU_X = 644, VCAU = 150
  const banKinh = (t) => 27 + 173 * kep((t - 1) / 4)
  const quang = (t) => VCAU * Math.max(0, Math.min(t, 5) - 1)
  /** Góc đã xoay (độ): lăn đúng quãng đường trên chu vi đang lớn dần. */
  const gocCau = (t) => (VCAU / (173 / 4)) * Math.log(banKinh(t) / 27) * (180 / PI)
  CANH.积 = {
    lon: 2.5, dat: 866, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 530, them: ['mieng 0 cuoi 1.2 rang 5.0 ha 6.1 cuoi 6.8 cuoito 8.4', 'mohoi 2.2 6.0'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, R = banKinh(ta), day = khoang(ta, 1.0, 5.0, 0.25), lui = muot((ta - 5.1) / 0.5)
      m.x = CAU_X - R - tron(118, 92, lui); m.y = datT(m.x); p.dat = 1
      p.rot += -DOC_T * 57 * 0.5 + 15 * day - 0 * lui
      chanChay(p, 1.8 * ta, 0.75 * day)
      p.gx = 0.8; p.gy = ta < 1 ? 0.6 : -0.2 - 0.4 * kep((ta - 2) / 3)
      // Hai chót tua: vo nắm tuyết, rồi áp vào cầu mà đẩy.
      const vo = 1 - muot((ta - 0.95) / 0.2), bx = CAU_X - R * 0.72, by = datT(CAU_X) - R
      const w = 10 * S(ta * 14) * vo
      const ap = 1 - muot((ta - 5.05) / 0.3)
      toi(m, p, 'T', bx - 6 + w, by - 34, ap, { k: 0.6 }); toi(m, p, 'P', bx - 6 - w, by + 34, ap, { k: 0.6 })
      // Lau mồ hôi trên trán, rồi tựa vào cầu.
      const lau = khoang(ta, 5.4, 6.5, 0.2)
      if (lau > 0.01) p.tay.P = { c: [16, -38], k: 0.1, dai: 1, nghi: false }
      const tua1 = muot((ta - 6.55) / 0.4); p.rot += 9 * tua1; m.x -= 6 * tua1
      if (ta > 1.2 && ta < 4.9) p.mat = 'chat'; else if (ta > 5.4 && ta < 6.5) p.mat = 'vui'; else if (ta > 6.9) { p.gx = 0.9; p.gy = -0.9; p.mat = ta > 7.4 ? 'vui' : 'tron' }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      // Tua lau trán vẽ đè trước mặt (tua của engine nằm sau thân nên không thấy).
      const gl = el(x.truoc, 'g'), vl = el(gl, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), dl = el(gl, 'path', { fill: 'var(--muc)' })
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, R = banKinh(ta), d = quang(ta)
        const z = khoang(ta, 5.4, 6.5, 0.2)
        gl.style.display = z > 0.01 ? '' : 'none'
        if (z > 0.01) {
          const q = (a, b) => [tron(a[0], b[0], z), tron(a[1], b[1], z)], qua = 0.5 - 0.5 * C((ta - 5.5) * 7)
          const A = [21, -40], B = q([34, -38], [64, -74]), Cc = q([30, -30], [18 - 32 * qua, -80]), w = rongTay(3.9, 2.7, 1.9)
          dl.setAttribute('d', khucTua(A, B, Cc, w)); vl.setAttribute('d', khucTua(A, B, Cc, w, 0.3, 1)); gl.setAttribute('transform', `matrix(${m.maTran(p).map((n) => n.toFixed(3)).join(' ')})`)
        }
        let s = hop(-20, -20, 1044, 1044, 0, '#c4dcec')
        // Đồi xa trôi chậm.
        const xa = d * 0.25
        for (let i = 0; i < 4; i++) { const X = i * 420 - (xa % 420) - 100; s += mien(`M${f(X - 200)} 800Q${f(X + 60)} 560 ${f(X + 340)} 800Z`, '#dbe9f4') }
        s += mien(`M-20 ${f(datT(-20))}L1044 ${f(datT(1044))}V1044H-20Z`, '#f6f9fc', `stroke="#a9bfd4" stroke-width="9"`)
        // Rãnh tuyết rộng dần phía sau cầu.
        if (d > 4) { const tren = [], duoi = []; const bk = (X) => banKinh(1 + Math.max(0, X + d - CAU_X) / VCAU) * 0.2; for (let X = CAU_X - d; X < CAU_X + 1; X += 22) { const Xc = Math.max(-20, X), w = bk(Xc), gon = 4 * S((Xc + d) * 0.11); tren.push(`${f(Xc)} ${f(datT(Xc) + 22 + gon)}`); duoi.unshift(`${f(Xc)} ${f(datT(Xc) + 30 + w + gon)}`) } if (tren.length > 1) s += mien(`M${[...tren, ...duoi].join('L')}Z`, '#d3e2f0') + net(`M${tren.join('L')}`, '#8fabc6', 7) + net(`M${duoi.join('L')}`, '#b9cde0', 7) }
        // Mô tuyết nhỏ trôi ngược: thấy khung đang chạy theo.
        for (let i = 0; i < 6; i++) { const X = ((((i * 233 - d) % 1400) + 1400) % 1400) - 150, Y = datT(X) + 110 + ((i * 47) % 60); s += net(`M${f(X - 26)} ${f(Y)}q26-18 52 0`, '#a9bfd4', 9) }
        let o = ''
        const cy = datT(CAU_X) - R, g = gocCau(ta), moc1 = nay((ta - 0.3) / 0.35)
        if (moc1 > 0.01) {
          let b = cham(0, 0, R, '#ffffff', `stroke="#8fabc6" stroke-width="${f(6 + R * 0.02)}"`)
          b += `<g transform="rotate(${f(g)})">` + [[0, -0.62, 0.17], [0.6, 0.2, 0.13], [-0.45, 0.45, 0.2], [-0.62, -0.25, 0.09], [0.22, 0.66, 0.08]].map(([u, v, r]) => cham(f(u * R), f(v * R), f(r * R), '#dbe9f4')).join('') + '</g>'
          b += `<path d="M${f(-R * 0.72)} ${f(R * 0.4)}A${f(R * 0.84)} ${f(R * 0.84)} 0 0 0 ${f(R * 0.72)} ${f(R * 0.4)}" fill="none" stroke="#c4d8ea" stroke-width="${f(R * 0.1)}" stroke-linecap="round"/>`
          // Cầu mở mắt nhìn xuống.
          const mm = muot((ta - 6.0) / 0.3)
          if (mm > 0.01) { for (const q of [-1, 1]) b += G(q * 46, -24, 0, mm, cham(0, 0, 27, M.muc) + cham(-12, 6, 9, M.trang)); b += mo(mm, net('M-30 40q30 26 60 0', M.muc, 10)) }
          s += G(CAU_X, cy, 0, moc1, b)
        }
        sau(mo(h, s))
        // Bụi tuyết dưới chân cầu khi đang lăn.
        if (ta > 1 && ta < 5) for (let i = 0; i < 5; i++) { const u = (ta * 2.2 + i / 5) % 1; o += cham(f(CAU_X - R * 0.4 - 100 * u), f(datT(CAU_X) - 8 - 50 * S(u * PI) - (i % 3) * 8), f(12 * (1 - u) + 3), M.trang, `stroke="#a9bfd4" stroke-width="3"`) }
        // Nắm tuyết lúc đầu, vẽ nét đứt đỏ để so.
        const so1 = muot((ta - 5.1) / 0.35)
        if (so1 > 0.01) { const X = 920; o += mo(so1, cham(X, datT(X) - 27, 27, 'none', `stroke="${M.son}" stroke-width="9" stroke-dasharray="17 12"`)) + toe(X, datT(X) - 27, (ta - 5.1) / 0.5, { n: 8, r: 44, d: 36, w: 9, mau: M.son }) }
        for (let i = 0; i < 16; i++) { const u = (ta * 0.24 + i * 0.177) % 1; o += cham(f(((i * 0.618) % 1) * 1060 + 20 * S(u * 9 + i) - 20), f(-20 + 700 * u), 6 + (i % 3) * 2, M.trang, `stroke="#a9bfd4" stroke-width="2"`) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 繁: thỏ sinh sôi kín khung ================= */
  /* [x, chân y, cỡ, đợt (0: hai con đầu … 4: tràn kín), lớp trước mực?] */
  const DAN_THO = [
    [318, 884, 1.75, 0, 1], [706, 884, 1.75, 0, 1],
    [146, 866, 1.6, 1, 1], [878, 866, 1.6, 1, 1],
    [226, 700, 1.3, 2, 0], [798, 700, 1.3, 2, 0], [58, 1010, 1.95, 2, 1], [966, 1010, 1.95, 2, 1],
    [70, 700, 1.25, 3, 0], [954, 700, 1.25, 3, 0], [330, 590, 1.1, 3, 0], [694, 590, 1.1, 3, 0], [140, 520, 1.05, 3, 0], [884, 520, 1.05, 3, 0], [232, 1012, 1.9, 3, 1], [792, 1012, 1.9, 3, 1],
    [50, 350, 0.82, 4, 0], [180, 340, 0.85, 4, 0], [312, 356, 0.82, 4, 0], [446, 344, 0.86, 4, 0], [578, 356, 0.82, 4, 0], [712, 340, 0.85, 4, 0], [846, 352, 0.82, 4, 0], [974, 342, 0.85, 4, 0],
    [46, 488, 0.98, 4, 0], [250, 450, 0.95, 4, 0], [414, 476, 0.98, 4, 0], [610, 476, 0.98, 4, 0], [774, 450, 0.95, 4, 0], [978, 488, 0.98, 4, 0],
    [396, 724, 1.35, 4, 1], [628, 724, 1.35, 4, 1], [426, 624, 1.3, 4, 1], [598, 624, 1.3, 4, 1], [418, 1022, 1.95, 4, 1], [606, 1022, 1.95, 4, 1], [512, 912, 1.55, 4, 1], [512, 606, 1.15, 4, 1],
  ].sort((a, b) => a[1] - b[1])
  const BUP = [0, 0.8, 2.0, 3.0, 3.8]
  const THO_VE = (() => {
    const v = `stroke="#b9ab93" stroke-width="3.4"`
    const tai = (q) => `<g transform="rotate(${q * 9} ${q * 13} -80)">${E(q * 13, -106, 11, 32, '#fffdf7', v)}${E(q * 13, -104, 5, 22, '#f2b8bd')}</g>`
    return tai(-1) + tai(1) + E(0, -28, 36, 30, '#fffdf7', v) + E(-17, -5, 15, 8, '#fffdf7', v) + E(17, -5, 15, 8, '#fffdf7', v) + cham(0, -62, 30, '#fffdf7', v) + cham(-11, -66, 4.6, '#2c2622') + cham(11, -66, 4.6, '#2c2622') + mien('M-4-56H4L0-51Z', '#d95f86') + vach('M0-51v4M-6-45q6 4 6-2q0 6 6 2', '#8a7a66', 2)
  })()
  CANH.繁 = {
    lon: 3, dat: 800, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng 0 cuoi 0.8 o 3.0 ngang 5.6 cuoi 6.6 cuoito 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc
      p.gx = ta < 0.8 ? 0 : ta < 1.4 ? -0.9 : ta < 2 ? 0.9 : ta < 2.6 ? -0.9 : ta < 3.4 ? 0.9 : 0; p.gy = ta < 3.8 ? 0.6 : 0
      for (const t of BUP.slice(1)) if (ta > t && ta < t + 0.3) p.mat = 'tron'
      if (ta > 3.9) p.nhinRot = 0
      for (const t of [4.55, 4.95]) if (ta > t && ta < t + 0.14) p.nham = 1
      if (ta > 6.0) { p.gy = -1; p.gx = 0 }
      p.q += 0.14 * rung(ta, 5.95, 20, 5)
      if (ta > 7.0) p.mat = 'vui'
    },
    dung(x) {
      const id = maId('tho'), sau = el(x.sau, 'g'), truoc = el(x.truoc, 'g')
      sau.innerHTML = `<defs><g id="${id}">${THO_VE}</g></defs>` + hop(-20, -20, 1044, 1044, 0, '#cfe8d8') + hop(-20, 290, 1044, 1044, 0, '#a9cc8a')
      const con = DAN_THO.map((q) => ({ q, e: el(q[4] ? truoc : sau, 'use', { href: `#${id}` }) }))
      // Con sẽ nhảy lên đầu mực: con nằm ngay trên đôi mắt.
      const leo = con.find(({ q }) => q[0] === 512 && q[1] === 606)
      truoc.appendChild(leo.e)
      const khoi = el(truoc, 'g')
      return (ta, the, { hien }) => {
        const h = kep(hien)
        sau.style.opacity = truoc.style.opacity = r2(h)
        for (const c of con) {
          const [X0, Y0, k, dot] = c.q, t0 = BUP[dot]
          const hienRa = dot === 0 ? 1 : nay((ta - t0 - ((X0 * 7) % 100) / 900) / 0.35)
          let X = X0, Y = Y0
          const w = ta > 5.5 && !(X0 === 512 && Y0 === 912) ? Math.max(0, S((ta - 5.5) * 7 - X0 / 170)) * muot((ta - 5.5 - X0 / 1190) / 0.2) : 0
          Y -= 34 * w
          if (c === leo && ta > 5.55) { const u = muot((ta - 5.55) / 0.4); Y = tron(Y0, 488, u) - 130 * S(u * PI) }
          const d = hienRa <= 0.01 ? 'display:none' : ''
          if (c.e.cuD !== d) c.e.setAttribute('style', (c.e.cuD = d))
          c.e.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${r2(k * Math.max(0, hienRa))} ${r2(k * Math.max(0, hienRa) * (1 + 0.1 * w + 0.04 * S(ta * 5 + X0)))})`)
        }
        // Mỗi đợt một cụm khói.
        let o = ''
        BUP.slice(1).forEach((t, i) => { const u = (ta - t) / 0.45; if (u > 0 && u < 1) { const [X, Y] = [[512, 880], [240, 700], [800, 640], [512, 420]][i]; for (let j = 0; j < 7; j++) { const a = (j / 7) * PI * 2; o += cham(f(X + C(a) * 90 * u), f(Y + S(a) * 56 * u), f(62 * (1 - u) + 12), M.trang, `opacity="${r2(1 - u * u)}" stroke="#c4bba6" stroke-width="5"`) } } })
        sua1(khoi, o)
      }
    },
  }

  /* ================= 丰: xe chất đầy có ngọn ================= */
  NHAN_VAT.nongdan42 = { ...NHAN_VAT.nongdan, ten: 'Mực nông dân tay không', mon: (k, w) => NHAN_VAT.nongdan.mon(k, w).filter((q) => q.lop !== 'cam') }
  const V = `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`
  const NONG_SAN = {
    bi: E(0, 0, 66, 52, '#e8862a', V) + net('M-30-44Q-48 0-30 44M0-50V50M30-44Q48 0 30 44', '#c4661a', 7) + net('M0-52q2-18 18-22', '#4d7040', 13),
    ngo: mien('M0-72C30-66 34-8 22 42H-22C-34-8-30-66 0-72Z', '#f2c230', V) + net('M-12-44V30M4-56V34M17-36V26', '#d29a14', 5) + mien('M-24 52C-52 24-40-8-28-22C-20 8-10 30 2 44ZM24 52C52 24 40-8 28-22C20 8 10 30-2 44Z', '#7fae5a', V),
    carot: mien('M-24-40Q0-52 24-40Q12 20 0 66Q-12 20-24-40Z', '#e07a2c', V) + net('M-10-14h14M-4 8h12', '#b0551a', 6) + mien('M-4-46C-34-58-30-86-18-84C-10-72-6-62 0-52C2-70 10-90 22-84C26-70 16-52 6-46Z', '#5b8a4c', V),
    lua: net('M-10 60L-30-26M0 60L0-34M10 60L30-26', '#c8963a', 9) + [[-34, -40], [0, -52], [34, -40], [-18, -30], [18, -30]].map(([a, b], i) => `<g transform="translate(${a} ${b}) rotate(${a * 0.6})">${E(0, 0, 11, 30, i < 3 ? '#e8b640' : '#f2cd6a', V)}</g>`).join('') + hop(-22, 26, 22, 42, 6, M.son),
    cai: cham(0, 0, 54, '#a5c173', V) + net('M-38 26Q-44-22 0-44Q44-22 38 26M-18 40Q-24 0 4-18', '#7fa253', 8),
    tao: mien('M0-32C22-52 54-32 48 6C42 40 16 52 0 40C-16 52-42 40-48 6C-54-32-22-52 0-32Z', '#c8392b', V) + net('M0-32q0-18 12-24', '#7d4f28', 9) + mien('M10-52q22-16 34-2q-18 14-34 2z', '#5b8a4c'),
  }
  /* [loại, x, y, góc] theo thứ tự rơi vào: từ lòng xe lên ngọn. */
  const CHAT = [['bi', 168, 640, -6], ['cai', 278, 648, 0], ['bi', 388, 642, 8], ['cai', 498, 650, -4], ['lua', 92, 588, -38], ['lua', 574, 590, 40],
    ['ngo', 190, 562, -48], ['tao', 270, 562, 0], ['bi', 360, 558, -4], ['tao', 448, 566, 10], ['ngo', 512, 560, 46],
    ['carot', 214, 486, -30], ['cai', 298, 488, 6], ['lua', 392, 472, 8], ['carot', 472, 492, 34],
    ['bi', 262, 412, -10], ['ngo', 344, 404, 4], ['tao', 420, 424, 8], ['bi', 340, 338, 6], ['tao', 330, 268, -6]]
  const roiT = (i) => 0.4 + i * 0.11
  CANH.丰 = {
    lon: 2.85, dat: 972, D: 8,
    vai: { muc: { ai: 'nongdan42', x: 838, them: ['mieng 0 cuoi 2.9 o 3.4 cuoito 5.9 ha 6.4 cuoito 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      p.gx = -0.9 * muot((ta - 0.3) / 0.4) * (1 - muot((ta - 3.3) / 0.3)); p.gy = -0.3
      if (ta > 2.9 && ta < 3.3) p.mat = 'tron'
      // Ôm quả bí, tung lên, bắt lại.
      const om = khoang(ta, 3.25, 5.35, 0.25), [bx, by, cam] = biTung(ta)
      if (cam) { toi(m, p, 'T', bx - 66, by + 24, om, { k: 0.6 }); toi(m, p, 'P', bx + 66, by + 24, om, { k: 0.6 }) } else { toi(m, p, 'T', 716, 660, om, { k: 0.6 }); toi(m, p, 'P', 960, 660, om, { k: 0.6 }) }
      const nem = xung(ta, 3.65, 3.95) + xung(ta, 4.5, 4.8); p.dy -= 18 * nem; p.q += -0.07 * nem + 0.09 * (rung(ta, 4.35, 20, 7) + rung(ta, 5.2, 20, 7))
      if (ta > 3.4 && ta < 5.9) p.mat = 'vui'
      p.q += 0.2 * rung(ta, 6.05, 20, 5); if (ta > 6.05 && ta < 6.5) p.mat = 'chat'; else if (ta > 6.5) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = hop(-20, -20, 1044, 1044, 0, '#d3ebf4') + hop(-20, 760, 1044, 1044, 0, '#e8c25a') + net('M-20 760H1044', '#c8993f', 8)
        for (let i = 0; i < 26; i++) s += net(`M${i * 41 + ((i * 17) % 23)} ${f(990 - (i % 3) * 18)}q${f(6 * S(ta * 2 + i))}-22 ${f(10 + 8 * S(ta * 2 + i))}-38`, '#c8993f', 7)
        let lun = 0; for (let i = 0; i < CHAT.length; i++) lun += 0.9 * muot((ta - roiT(i) - 0.25) / 0.15)
        const nhun = 9 * rung(ta, 2.85, 18, 5)
        let xe = hop(40, 660, 620, 700, 10, '#7d4f28')
        CHAT.forEach(([k, X, Y, g], i) => {
          const u = (ta - roiT(i)) / 0.32; if (u <= 0) return
          const lan = i >= CHAT.length - 2 && ta > 3.0 + (i === CHAT.length - 1 ? 0 : 0.18)
          if (lan) return
          xe += G(X, tron(-80, Y, kep(u) ** 2), g, 1 + 0.12 * rung(ta, roiT(i) + 0.32, 20, 9), NONG_SAN[k])
        })
        xe += mien('M44 672H616L584 836H76Z', '#c48f56', `stroke="${GIAY}" stroke-width="9" stroke-linejoin="round"`) + net('M56 724H604M66 780H594', '#9c6a34', 11) + hop(30, 654, 630, 690, 12, '#a8703c', VN) + net('M594 760L686 708', '#7d4f28', 26)
        s += `<g transform="translate(0 ${f(lun + nhun)})">${xe}</g>`
        for (const X of [180, 480]) { s += cham(X, 872, 82, '#7d4f28', VN) + cham(X, 872, 58, '#c48f56') + [0, 45, 90, 135].map((a) => net(`M${f(X - 58 * C(rad(a)))} ${f(872 - 58 * S(rad(a)))}L${f(X + 58 * C(rad(a)))} ${f(872 + 58 * S(rad(a)))}`, '#7d4f28', 12)).join('') + cham(X, 872, 17, '#5d3a1c') }
        sau(mo(h, s))
        let o = ''
        // Hai quả trên ngọn lăn xuống đất.
        for (const [i, t0, dich, gy] of [[19, 3.0, 86, 946], [18, 3.18, 640, 940]]) {
          if (ta < t0) continue
          const [k, X, Y] = CHAT[i], u = kep((ta - t0) / 0.75), dy = lun
          o += G(tron(X, dich, u), tron(Y + dy, gy, u * u) - 60 * S(u * PI) - 26 * Math.abs(S((ta - t0 - 0.75) * 9)) * Math.max(0, 1 - (ta - t0 - 0.75) * 2.4) * (u >= 1 ? 1 : 0), (i === 19 ? -1 : 1) * 260 * u, k === 'bi' ? 0.82 : 1, NONG_SAN[k])
          o += toe(dich, gy + 24, (ta - t0 - 0.75) / 0.35, { n: 6, r: 46, d: 36, w: 9, mau: '#8a6038', g0: 180, g1: 360 })
        }
        // Quả bí được ôm tung.
        if (ta > 3.25) { const [bx, by, cam] = biTung(ta); o += G(bx, by, cam ? 0 : (ta - 3.7) * 300, nay((ta - 3.25) / 0.25), NONG_SAN.bi); if (cam && khoang(ta, 3.25, 5.35, 0.25) > 0.97) o += chot(m.raSan(p, p.tay.T.c), m) + chot(m.raSan(p, p.tay.P.c), m) }
        // Thêm một quả rơi trúng nón.
        if (ta > 5.55) { const [hx, hy] = m.raSan(p, [0, -140]), u = (ta - 5.55) / 0.5, v = kep((ta - 6.05) / 0.6)
          o += G(hx + 130 * v, u < 1 ? tron(-80, hy, u * u) : hy - 90 * S(v * PI) + 190 * v * v, 200 * v, 0.82, NONG_SAN.tao) + toe(hx, hy + 6, (ta - 6.05) / 0.4, { n: 9, r: 60, d: 50, w: 12, mau: '#f2b632' }) }
        ve(mo(h, o))
      }
    },
  }
  /** Quả bí mực tung: ôm trước bụng, bay lên bên trái, rơi về. Trả về [x, y, đang ôm]. */
  const biTung = (t) => {
    const om = [838, 962]
    for (const [a, b] of [[3.75, 4.35], [4.6, 5.2]]) if (t > a && t < b) { const u = (t - a) / (b - a); return [om[0] - 190 * S(u * PI), om[1] - 500 * S(u * PI), 0] }
    return [om[0], om[1], 1]
  }

  /* ================= 充: cắm sạc, năm vạch đầy dần ================= */
  NHAN_VAT.pin42 = vat('Cục pin trong', 62, 122, goc([[-31, -112, 9], [-12, -112, 2], [-12, -122, 4], [12, -122, 4], [12, -112, 2], [31, -112, 9], [31, 0, 9], [-31, 0, 9]]), { x: 12, y: -90, to: 1.6 }, () => [
    { lop: 'sau', thu: 0, goc: [0, -60], ve: '' },
  ], { mau: { mau: '#eef4f4' }, mauMat: M.muc })
  const DAY_T = [2.2, 2.75, 3.3, 3.85, 4.4]
  const soVach = (t) => (t < 2.2 ? 1 : 1 + DAY_T.slice(0, 4).filter((a) => t >= a + 0.3).length + 0)
  CANH.充 = {
    lon: 5.1, dat: 940, D: 8,
    vai: { pin: { ai: 'pin42', x: 368 }, muc: { ai: 'muctinh', x: 830, lon: 0.5, them: ['mieng 0 ngang 1.6 cuoi 4.6 cuoito 5.2 o 6.2 cuoi 8'] } },
    dien: ['0.3 muc nhin trai', '1.7 pin nhin phai', '2.6 pin nhin len', '4.6 pin nhin ta', '6.4 muc nhin trai'],
    sua(the, ta, vai) {
      const p = the.pin, q = the.muc, m = vai.muc.m, n = soVach(ta)
      const xep = 1 - muot((ta - 1.8) / 2.4)
      p.q += 0.1 * xep; p.rot += -5 * xep
      p.mat = ta < 1.65 ? 'ngu' : ta < 2.5 ? 'buon' : ta < 3.9 ? null : ta < 4.6 ? 'tron' : ta < 6.6 ? 'vui' : null
      for (const t of DAY_T) p.q += 0.05 * rung(ta, t + 0.3, 20, 7)
      p.q += 0.08 * rung(ta, 1.62, 24, 7)
      // Bật nhảy, gồng.
      const nhay = xung(ta, 5.05, 5.75); p.dy -= 16 * nhay; p.q += -0.08 * nhay + 0.09 * xung(ta, 5.75, 6.0) - 0.04 * muot((ta - 6.0) / 0.3)
      p.dx += 0.8 * S(ta * 36) * khoang(ta, 6.0, 6.8, 0.1)
      const lui = muot((ta - 5.15) / 0.35); m.x = 830 + 60 * lui; q.rot += 9 * lui * (1 - muot((ta - 6.6) / 0.5)); q.dy -= 30 * xung(ta, 5.1, 5.6)
      if (ta > 5.1 && ta < 6.4) q.mat = 'tron'; else if (ta > 6.4) q.mat = 'vui'
      // Tua cầm phích cắm vào hông pin.
      const [px] = phich(ta)
      toi(m, q, 'T', px + 56, 800, khoang(ta, 0.5, 2.05, 0.3), { k: 0.55 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), P = x.vai.pin.m, m = x.vai.muc.m
      const trong = el(P.g, 'g'); P.gMat.before(trong)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.pin, q = the.muc, n = soVach(ta)
        // Năm vạch và miệng nằm trong thân pin.
        let t = hop(-15, -120, 15, -110, 2, '#b9c2c4') + `<rect x="-27" y="-64" width="54" height="60" rx="6" fill="#d5e0e0"/>`
        for (let i = 0; i < 5; i++) {
          const y = -14 - i * 11.6
          const day = i === 0 ? 1 : muot((ta - DAY_T[i - 1]) / 0.3)
          if (day > 0.01) t += hop(-24, y, f(-24 + 48 * day), y + 9, 2.5, n === 1 && i === 0 ? ((ta % 0.7) < 0.45 ? M.son : '#e8857a') : '#4fae5c')
          t += `<rect x="-24" y="${y}" width="48" height="9" rx="2.5" fill="none" stroke="#8d999c" stroke-width="1.2"/>`
        }
        t += ta < 1.65 ? net('M-7-72q7-4 14 0', M.muc, 2.4) : ta < 3.3 ? net('M-6-73h12', M.muc, 2.4) : ta < 4.6 ? net('M-7-74q7 6 14 0', M.muc, 2.4) : mien('M-9-77Q0-62 9-77Z', M.muc)
        sua1(trong, mo(h, t))
        let s = hop(-20, -20, 1044, 1044, 0, ta > 4.6 && ta < 5.0 ? '#fdf3c4' : '#e3ecee') + gach(940, '#c9b08a', '#a8895f')
        // Ổ điện và dây.
        const [px, py, cam] = phich(ta)
        s += hop(958, 826, 1010, 894, 10, M.trang, VN) + cham(975, 860, 6, '#5d6670') + cham(993, 860, 6, '#5d6670')
        s += net(`M984 860C960 990 ${f(px + 190)} 1000 ${f(px + 46)} ${f(py)}`, '#3a3a40', 16)
        sau(mo(h, s))
        let o = ''
        o += G(px, py, 0, 1, hop(-6, -20, 8, -8, 2, '#c9ced0') + hop(-6, 8, 8, 20, 2, '#c9ced0') + hop(6, -34, 54, 34, 10, '#3a3a40', `stroke="${GIAY}" stroke-width="6"`) + mien('M36-16L20 4H30L24 20L42-4H32Z', '#f2d032'))
        if (ta < 1.9 && ta > 0.82) o += chot(m.raSan(q, q.tay.T.c), m)
        o += toe(px, py, (ta - 1.6) / 0.4, { n: 9, r: 46, d: 60, w: 13, mau: '#f2b632' })
        // Đầy: tia sét và 100%.
        if (ta > 4.6) {
          const k = nay((ta - 4.6) / 0.3)
          o += G(368, 150, 0, k * (1 + 0.04 * S(ta * 9)), hop(-190, -82, 190, 82, 40, '#fff3d6', `stroke="#4fae5c" stroke-width="14"`) + so(0, 0, '100%', 116, '#2f7d3a'))
          for (const [X, Y, g, t0] of [[126, 480, -18, 4.6], [624, 430, 18, 4.72], [150, 760, -30, 4.84], [630, 700, 28, 4.66]]) { const u = (ta - t0) % 1.1; if (ta > t0 && u < 0.6) o += G(X, Y, g, nay(u / 0.2), mien('M14-70L-34 8H-6L-20 70L36-14H6Z', '#f2c230', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`)) }
          o += toe(368, 560, (ta - 4.6) / 0.55, { n: 16, r: 230, d: 90, w: 17, mau: '#f2b632' })
        }
        if (ta > 6.0 && ta < 6.9) for (const s1 of [-1, 1]) o += net(`M${368 + s1 * 196} 560q${s1 * 54} 14 ${s1 * 44} 70M${368 + s1 * 196} 690q${s1 * 54}-14 ${s1 * 44}-70`, M.muc, 12)
        ve(mo(h, o))
      }
    },
  }
  /** Phích sạc: từ chỗ mực bưng tới ổ bên hông pin, "tách" lúc 1,6. */
  const phich = (t) => { const u = muot((t - 0.9) / 0.7); return [tron(690, 528, u), 800, u >= 1] }

  /* ================= 尽: nặn tới giọt cuối cùng ================= */
  const TUYP = { dau: 250, mieng: 742, y: 620 }
  const cuon = (t) => muot((t - 0.55) / 2.0) * 0.4
  CANH.尽 = {
    lon: 2.8, dat: 934, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 150, them: ['mieng 0 cuoi 0.6 rang 4.3 o 4.8 rang 5.5 ngang 6.4 cuoi 8.2', 'mohoi 1.8 4.3'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const ngoi = muot((ta - 3.35) / 0.4) * (1 - muot((ta - 4.45) / 0.35)), lac = khoang(ta, 4.8, 5.55, 0.15)
      const dx = TUYP.dau + (TUYP.mieng - TUYP.dau) * cuon(ta)
      m.x = tron(tron(dx - 118, 420, ngoi), 158, muot((ta - 4.45) / 0.35)); m.y = tron(934, TUYP.y - 8, ngoi) - 150 * (S(kep((ta - 3.35) / 0.4) * PI) * (ta < 3.8 ? 1 : 0))
      p.dat = ngoi > 0.5 ? 0 : 1
      // Cuộn đuôi, vặn, ngồi đè.
      const giu = 1 - muot((ta - 3.3) / 0.15), [rx, ry] = [dx - 16, TUYP.y]
      const q = ta < 2.8 ? 34 * S(ta * 8) * khoang(ta, 0.55, 2.55, 0.2) : 46 * S((ta - 2.8) * 13) * khoang(ta, 2.8, 3.3, 0.1)
      toi(m, p, 'P', rx + q * 0.4, ry - 42 + q, giu, { k: 0.6 }); toi(m, p, 'T', rx - 14 - q * 0.4, ry + 42 - q, giu, { k: 0.6 })
      p.gx = 0.9 * (1 - ngoi)
      if (ta > 1.6 && ta < 3.35) { p.mat = 'chat'; p.dx += 0.9 * S(ta * 40) * muot((ta - 2.7) / 0.2) }
      if (ngoi > 0.5) { p.mat = 'chat'; p.q += 0.11 * S(ta * 15) * 0.5 + 0.06; p.gx = 0 }
      if (ta > 4.25 && ta < 4.75) { p.mat = 'tron'; p.gx = 0.9; p.gy = 0.5 }
      // Lắc mạnh mà chẳng còn gì.
      const cam = muot((ta - 4.65) / 0.2) * (1 - muot((ta - 5.55) / 0.2))
      toi(m, p, 'P', rx - 6, ry + 46 * S(ta * 24) * lac, cam, { k: 0.5 })
      p.q += 0.07 * S(ta * 24) * lac
      if (ta > 4.8 && ta < 5.55) p.mat = 'chat'; else if (ta > 5.55 && ta < 6.4) { p.mat = 'buon'; p.gx = 0.9 } else if (ta >= 6.4) { p.mat = ta > 7.2 ? 'vui' : 'cham'; p.gx = 0.9 }
      const [mx, my] = [ta, 0]
      if (ta > 3.0 && ta < 4.4) p.q += 0
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      const do1 = DO_CANH.nhuom(x, 'muc', M.son)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        do1(0.75 * khoang(ta, 2.9, 4.6, 0.4) * h)
        const c = cuon(ta), dx = TUYP.dau + (TUYP.mieng - TUYP.dau) * c, xep = muot((ta - 0.6) / 2.2), de = khoang(ta, 3.7, 4.45, 0.15), het = muot((ta - 4.75) / 0.3)
        const lac = khoang(ta, 4.8, 5.55, 0.15)
        const dau = tron(108, 62, xep) - 22 * de - 16 * het, cuoi = tron(116, 74, xep) - 16 * de - 24 * het
        const rung1 = 26 * S(ta * 24) * lac
        const ngua = muot((ta - 4.75) / 0.35) // miệng tuýp ngóc lên, thấy lỗ tối.
        let s = hop(-20, -20, 1044, 1044, 0, '#dcecef') + gach(930, '#c9b08a', '#a8895f')
        sau(mo(h, s))
        let o = ''
        const Y = TUYP.y, E1 = TUYP.mieng
        const yT = (x1, q) => Y + q * tron(dau, cuoi, (x1 - dx) / (E1 - dx)) + rung1 * (1 - (x1 - dx) / (E1 - dx))
        // Thân tuýp: mép sau phẳng, hai vai, cổ và miệng.
        o += `<path d="M${f(dx)} ${f(yT(dx, -1))}Q${f((dx + E1) / 2)} ${f(Y - tron(dau, cuoi, 0.5) * tron(1.06, 0.7, xep))} ${E1} ${f(yT(E1, -1))}L${E1 + 50} ${f(Y - 34)}V${Y + 34}L${E1} ${f(yT(E1, 1))}Q${f((dx + E1) / 2)} ${f(Y + tron(dau, cuoi, 0.5) * tron(1.06, 0.7, xep))} ${f(dx)} ${f(yT(dx, 1))}Z" fill="#f4f7f8" stroke="#5d7f95" stroke-width="10" stroke-linejoin="round"/>`
        o += mien(`M${f(dx + 40)} ${f(yT(dx + 40, -0.5))}L${E1 - 14} ${f(Y - cuoi * 0.56)}V${f(Y - cuoi * 0.2)}L${f(dx + 40)} ${f(yT(dx + 40, -0.1))}Z`, '#3f7fb4') + mien(`M${f(dx + 40)} ${f(yT(dx + 40, 0.3))}L${E1 - 14} ${f(Y + cuoi * 0.46)}V${f(Y + cuoi * 0.68)}L${f(dx + 40)} ${f(yT(dx + 40, 0.62))}Z`, '#c8392b')
        // Vết nhăn khi vặn.
        const van = khoang(ta, 2.85, 5.9, 0.25) + het
        if (van > 0.01) o += mo(Math.min(1, van), net(`M${f(dx + 46)} ${f(yT(dx + 46, -0.8))}l30 26M${f(dx + 40)} ${f(yT(dx + 40, 0.8))}l34-28M${f(dx + 96)} ${f(yT(dx + 96, -0.7))}l20 20`, '#5d7f95', 8))
        // Cổ và miệng tuýp: ngóc lên thì thấy lỗ rỗng tối.
        o += G(E1 + 50, Y, -38 * ngua, 1, hop(-4, -36, 40, 36, 6, '#d5dee2', `stroke="#5d7f95" stroke-width="9"`) + net('M10-34V34M26-34V34', '#8fa6b4', 6) + E(40, 0, tron(10, 26, ngua), 36, tron(0, 1, ngua) > 0.5 ? '#2c2622' : '#8fa6b4', `stroke="#5d7f95" stroke-width="8"`))
        // Cuộn đuôi.
        const r = 24 + 60 * c, ry = Math.max(r, dau * 0.72) + 4
        if (c > 0.003) o += `<g transform="translate(${f(dx)} ${f(Y + rung1)})">` + E(0, 0, r, ry, '#e2eaee', `stroke="#5d7f95" stroke-width="10"`) + `<g transform="rotate(${f(c * 1800)}) scale(1 ${r2(ry / r)})">${net(`M0 0q${f(r * 0.3)} ${f(-r * 0.1)} ${f(r * 0.2)} ${f(r * 0.3)}q${f(-r * 0.2)} ${f(r * 0.3)} ${f(-r * 0.55)} ${f(r * 0.06)}q${f(-r * 0.24)} ${f(-r * 0.5)} ${f(r * 0.3)} ${f(-r * 0.72)}`, '#5d7f95', 7)}</g></g>`
        else o += hop(dx - 16, Y - dau - 8, dx + 10, Y + dau + 8, 5, '#c4d2da', `stroke="#5d7f95" stroke-width="9"`)
        // Mắt và miệng tuýp.
        const ex = E1 - 108, ey = Y - 12 + rung1 * 0.2, nham = ta > 1.6 && ta < 4.3 ? 1 : ta > 4.8 && ta < 5.55 ? 1 : ta > 6.2 ? 2 : 0
        for (const q of [-1, 1]) o += nham === 1 ? net(`M${f(ex + q * 44 - q * 13)} ${f(ey - 12)}L${f(ex + q * 44 + q * 9)} ${f(ey)}L${f(ex + q * 44 - q * 13)} ${f(ey + 12)}`, M.muc, 9) : nham === 2 ? net(`M${f(ex + q * 34 - 14)} ${f(ey)}q14 12 28 0`, M.muc, 9) : cham(f(ex + q * 34), f(ey), 18, M.trang, `stroke="${M.muc}" stroke-width="5"`) + cham(f(ex + q * 34 + 3), f(ey + (ta > 4.3 ? 6 : 0)), 9, M.muc)
        o += ta > 6.2 ? net(`M${ex - 18} ${f(ey + 34)}q18-8 36 0`, M.muc, 8) : ta > 1.6 && ta < 5.55 ? net(`M${ex - 20} ${f(ey + 36)}l10-8l10 8l10-8l10 8`, M.muc, 7) : net(`M${ex - 16} ${f(ey + 30)}q16 14 32 0`, M.muc, 8)
        // Bàn chải nằm chờ.
        o += hop(520, 872, 900, 908, 17, '#2f8f86', `stroke="${GIAY}" stroke-width="7"`) + hop(776, 850, 908, 880, 8, '#2f8f86') + Array.from({ length: 8 }, (_, i) => hop(782 + i * 15.5, 800, 793 + i * 15.5, 854, 4, '#f4f6f6', `stroke="#9fb4bc" stroke-width="3"`)).join('')
        // Giọt cuối cùng.
        const giotRa = muot((ta - 4.0) / 0.3), roi = kep((ta - 4.32) / 0.3), mx = E1 + 94
        if (ta > 4.0 && ta < 4.32) o += E(f(mx - 8), f(Y + 6 + 18 * giotRa), f(18 * giotRa), f(24 * giotRa), '#7fd8c8', `stroke="#2f8f86" stroke-width="5"`)
        else if (ta >= 4.32) { const Yg = tron(Y + 24, 788, roi * roi), bep = muot((ta - 4.62) / 0.15); o += E(f(tron(mx - 8, 840, roi)), f(Yg + 6 * bep), f(tron(18, 46, bep)), f(tron(24, 19, bep) + 7 * rung(ta, 4.66, 20, 6)), '#7fd8c8', `stroke="#2f8f86" stroke-width="6"`) }
        o += toe(mx, Y + 14, (ta - 4.3) / 0.4, { n: 9, r: 34, d: 46, w: 11, mau: '#2f8f86' }) + toe(840, 798, (ta - 4.62) / 0.4, { n: 7, r: 54, d: 34, w: 9, mau: '#2f8f86', g0: 180, g1: 360 })
        // Chót tua giữ đuôi tuýp.
        if (ta < 3.3) o += chot(m.raSan(p, p.tay.P.c), m) + chot(m.raSan(p, p.tay.T.c), m)
        if (ta > 4.75 && ta < 5.6) o += chot(m.raSan(p, p.tay.P.c), m)
        // Thở hắt ra một cụm khói bé.
        for (let i = 0; i < 3; i++) { const u = (ta - 5.75 - i * 0.16) / 0.9; if (u > 0 && u < 1) o += cham(f(mx + 10 + 90 * u), f(Y - 50 - 70 * u - i * 10), f(24 + 30 * u + i * 5), M.trang, `opacity="${r2(1 - u * u)}" stroke="#9fb4bc" stroke-width="5"`) }
        ve(mo(h, o))
      }
    },
  }
}
