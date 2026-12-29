/* CHỮ TRỪU TƯỢNG · 42. Số lượng, phần, khu vực, tiền   (giao-viec-19.md)
   Mẻ 2: 份 部 段 层 级 度 克 套 值 价 费. Hàm nhỏ ở đầu chép từ tt-42.js. */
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

  const gach = (y, mau, vien) => hop(-20, y, 1044, 1044, 0, mau) + net(`M-20 ${y}H1044`, vien, 8)

  /* ---------- Hàm riêng của mẻ 2 ---------- */
  const chop = (t, l = 0) => ((t + l) % 2.7 < 0.13 ? 'nham' : 'tron')
  /** Đôi mắt của đồ vật: tâm (x, y), cách nhau 2·dx, bán kính r. */
  const mat2 = (x, y, dx, r, { gx = 0, gy = 0, kieu = 'tron' } = {}) => [-1, 1].map((s) => {
    const X = x + s * dx
    if (kieu === 'vui') return vach(`M${f(X - r)} ${f(y + r * 0.35)}Q${f(X)} ${f(y - r * 1.1)} ${f(X + r)} ${f(y + r * 0.35)}`, M.muc, r * 0.45)
    if (kieu === 'nham') return vach(`M${f(X - r)} ${f(y)}H${f(X + r)}`, M.muc, r * 0.45)
    return cham(f(X), f(y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.34), f(y + gy * r * 0.34), f(r * 0.55), M.muc) + cham(f(X + gx * r * 0.34 - r * 0.2), f(y + gy * r * 0.34 - r * 0.22), f(r * 0.18), M.trang)
  }).join('')
  const matrix = (m) => `matrix(${m.map((n) => n.toFixed(3)).join(' ')})`
  /** Tua vẽ đè phía trước, mọc từ vai, chót tới điểm `toi` trên sân (z: mọc tới đâu). Tua của engine nằm sau thân và sau đồ nên nhiều cảnh cần cái này. */
  /** Độ hiện của cảnh đang vẽ: tua vẽ đè mờ theo cảnh khi mực chảy về chữ. */
  let MO = 1
  const tua = (x, cha = x.truoc) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(3.9, 2.7, 1.9)
    const ve = (m, p, ben, toiDiem, z = 1, lift = 14, ay = -40) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return; g.style.opacity = r2(MO)
      const s = ben === 'P' ? 1 : -1, A = [21 * s, ay], N = [32 * s, -22], T = m.vaoRieng(p, toiDiem), c = [tron(N[0], T[0], z), tron(N[1], T[1], z)], B = [(A[0] + c[0]) / 2 + s * 5, Math.min(A[1], c[1]) - lift]
      d.setAttribute('d', khucTua(A, B, c, w)); v.setAttribute('d', khucTua(A, B, c, w, 0.22, 1)); g.setAttribute('transform', matrix(m.maTran(p)))
    }
    ve.g = g
    return ve
  }
  const anTay = (p, t) => { p.tay[t] = { c: [t === 'P' ? 16 : -16, -38], k: 0.1, dai: 1, nghi: false } }
  const hopTron = (x0, y0, x1, y1, r) => goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]])

  /* ================= 份: bốn hộp cơm giống hệt, mỗi con đúng một hộp ================= */
  const P_X = [137, 387, 637, 887], P_AO = ['cam', 'ngoc', 'cham', 'tia'], P_T = [1.4, 2.2, 3.0, 3.8], P_Y0 = 800, P_Y1 = 710
  const hopCom = (vien) => mien(hopTron(-102, -74, 102, 74, 24), '#fffaf0', `stroke="${vien}" stroke-width="13" stroke-linejoin="round"`)
    + mien('M-84 50C-92-10-60-46-36-46C-8-46 8-10 4 50Z', '#ffffff', 'stroke="#d8d0bc" stroke-width="4"') + [[-62, -4], [-40, -22], [-22, 4], [-50, 24], [-24, 30]].map(([a, b]) => vach(`M${a} ${b}l10 5`, '#cfc6b0', 6)).join('')
    + E(46, -20, 38, 33, '#ffffff', 'stroke="#d8d0bc" stroke-width="4"') + cham(48, -20, 17, '#f5b02e') + cham(42, -26, 5, '#ffe08a')
    + [[22, 36], [46, 42], [70, 34]].map(([a, b], i) => E(a, b, 17, 20, i === 1 ? '#5b8a4c' : '#6fa35a', 'stroke="#46703a" stroke-width="3"')).join('')
  CANH.份 = {
    lon: 1, dat: 662, D: 8,
    vai: Object.fromEntries(P_X.map((X, i) => ['abcd'[i], { ai: 'muctinh', x: X, lon: 2.8, them: [`aomau ${P_AO[i]}`, `mieng 0 cuoi ${f(P_T[i] + 0.3)} cuoito ${f(P_T[i] + 1)} cuoi 5.2 ha 5.6 cuoi 6.0 ha 6.4 cuoi 6.8 ha 7.2 cuoito 8`] }])),
    dien: [],
    sua(the, ta, vai) {
      'abcd'.split('').forEach((k, i) => {
        const p = the[k], keo = khoang(ta, P_T[i] - 0.3, P_T[i] + 0.55, 0.22)
        p.gy = ta < 4.8 ? 1 : 0.6; p.gx = 0
        if (keo > 0.01) { anTay(p, 'T'); anTay(p, 'P') }
        p.dy += 7 * keo; p.q += 0.07 * rung(ta, P_T[i] + 0.4, 18, 7)
        if (ta > P_T[i] + 0.3 && ta < 4.8) p.mat = 'vui'
        if (ta > 5.2) { anTay(p, 'P'); const c = (ta - 5.2 + i * 0.07) % 0.8; if (c > 0.34 && c < 0.7) { p.mat = 'vui'; p.q += 0.04 * S(ta * 16) } }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ban = lop(x), hopL = lop(x), MM = ['a', 'b', 'c', 'd'].map((k) => x.vai[k].m)
      const T = MM.map(() => [tua(x), tua(x)]), nap = lop(x), an = MM.map(() => tua(x)), com = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        sau(mo(h, hop(-20, -20, 1044, 1044, 0, '#f1e4c8') + gach(1004, '#c9b08a', '#a8895f')))
        ban(mo(h, hop(56, 910, 104, 1010, 6, '#7d4f28') + hop(920, 910, 968, 1010, 6, '#7d4f28') + hop(-10, 598, 1034, 884, 18, '#c98f55', VN) + hop(-10, 876, 1034, 930, 12, '#a8703c', VN)))
        let o = '', n = '', c = ''
        P_X.forEach((X, i) => {
          const vao = muot((ta - 0.5 - i * 0.08) / 0.45), keo = muot((ta - P_T[i]) / 0.35), Y = tron(P_Y0, P_Y1, keo), Xh = X + (1 - vao) * 1100
          const mau = M[P_AO[i]], nhay = ta > P_T[i] + 0.3 && ta < P_T[i] + 0.9 && (ta - P_T[i] - 0.3) % 0.3 < 0.18
          o += G(Xh, Y, 0, 1 + 0.06 * xung(ta, P_T[i] + 0.3, P_T[i] + 0.55), hopCom(keo > 0.9 ? mau : '#b9ab93') + (nhay ? mien(hopTron(-108, -80, 108, 80, 28), M.son, `opacity=".3" stroke="${M.son}" stroke-width="16"`) : ''))
          // Nắp trong: lật xuống phía trước để mở.
          const u = muot((ta - 4.8) / 0.4), sy = 1 - 1.42 * u
          n += `<g transform="translate(${f(Xh)} ${f(Y + 76)}) scale(1 ${r2(sy)})">` + mien(hopTron(-108, -156, 108, 0, 28), '#bfe0ee', 'opacity=".45" stroke="#7fa9bd" stroke-width="7"') + vach('M-80-130L-40-130M-80-108L-64-108', M.trang, 9) + '</g>'
          const p = the['abcd'[i]], m = MM[i], keoTay = khoang(ta, P_T[i] - 0.3, P_T[i] + 0.55, 0.22)
          for (const [j, s] of [[0, -1], [1, 1]]) T[i][j](m, p, s < 0 ? 'T' : 'P', [X + s * 108, Y - 42], keoTay * h, 2, -28)
          // Ăn: tua phải đưa một miếng cơm từ hộp lên miệng.
          if (ta > 5.2) {
            const chu = (ta - 5.2 + i * 0.07) % 0.8, len1 = muot(chu / 0.34) * (1 - muot((chu - 0.56) / 0.22))
            const mi = m.raSan(p, [2, -41]), tu = [X + 30, Y - 36], q = [tron(tu[0], mi[0] + 8, len1), tron(tu[1], mi[1] + 6, len1)]
            an[i](m, p, 'P', q, muot((ta - 5.2) / 0.25) * h, -4, -28)
            if (chu < 0.5) c += cham(f(q[0] - 4), f(q[1] - 2), 15, '#ffffff', 'stroke="#c9bfa6" stroke-width="4"')
          } else an[i](m, p, 'P', [0, 0], 0)
        })
        hopL(mo(h, o)); nap(mo(h, n)); com(mo(h, c))
      }
    },
  }

  /* ================= 部: xe đạp tách từng bộ phận rồi ráp lại ================= */
  NHAN_VAT.giovai42 = vat('Giỏ xe có mắt', 170, 122, goc([[-86, -122, 12], [86, -122, 12], [66, 0, 16], [-66, 0, 16]]), { x: 30, y: -74, to: 0 }, () => [
    { lop: 'than', thu: 0, goc: [0, -60], ve: vach('M-72-32H72', '#8a5a34', 6) + vach('M-52-112L-42-8M-18-112L-14-8M18-112L14-8M52-112L42-8', '#a8703c', 5) + vach('M-80-116H80', '#8a5a34', 13) },
  ], { mau: { mau: '#d9a866' }, mauMat: M.muc })
  const R_B = 135, BS = [270, 700], FS = [770, 700], BB = [480, 710]
  const XANH = M.ngoc
  const ong = (d, w = 20) => vach(d, GIAY, w + 10) + vach(d, XANH, w)
  /** Bánh xe: quay g độ; do: đang được chỉ. */
  const banhXe = (g, doo) => cham(0, 0, R_B, 'none', `stroke="${GIAY}" stroke-width="34"`) + cham(0, 0, R_B, 'none', `stroke="${doo ? M.son : M.muc}" stroke-width="24"`) + cham(0, 0, R_B - 18, 'none', 'stroke="#aab4b8" stroke-width="8"')
    + `<g transform="rotate(${f(g)})">${[0, 30, 60, 90, 120, 150].map((a) => vach(`M${f(-C(rad(a)) * 112)} ${f(-S(rad(a)) * 112)}L${f(C(rad(a)) * 112)} ${f(S(rad(a)) * 112)}`, doo ? M.son : '#8d999c', 5)).join('')}</g>` + cham(0, 0, 18, doo ? M.son : '#6f6a62')
  /* Bộ phận: chỗ gốc, chỗ tách ra, lúc nháy đỏ, lúc ráp lại (từ trong ra). */
  const BP = [
    { ten: 'sau', goc: BS, ra: [172, 778], nhay: 2.2, ve: 5.85 },
    { ten: 'yen', goc: [400, 470], ra: [308, 290], nhay: 2.8, ve: 5.55 },
    { ten: 'lai', goc: [690, 432], ra: [632, 222], nhay: 3.4, ve: 5.7 },
    { ten: 'truoc', goc: FS, ra: [868, 778], nhay: 4.0, ve: 6.0 },
    { ten: 'pe', goc: BB, ra: [500, 874], nhay: 4.6, ve: 5.4 },
  ]
  const vePhan = (ten, g, doo) => {
    const mau = doo ? M.son : M.muc
    if (ten === 'sau' || ten === 'truoc') return banhXe(g, doo)
    if (ten === 'yen') return ong('M2 8L10 44', 14) + mien('M-58-18C-30-28 30-26 56-14C50 6 30 8 10 10C-20 14-52 4-58-18Z', doo ? M.son : '#7c4326', `stroke="${GIAY}" stroke-width="8"`)
    if (ten === 'lai') return ong('M10 52L0 0', 14) + vach('M-52-24Q-34 2 0 0Q36 0 46-32', GIAY, 28) + vach('M-52-24Q-34 2 0 0Q36 0 46-32', mau, 17) + vach('M-60-32L-44-12', doo ? M.son : '#7c4326', 25)
    return `<g transform="rotate(${f(g * 0.5)})">` + vach('M-62 30L62-30', GIAY, 24) + vach('M-62 30L62-30', mau, 14) + [-1, 1].map((s) => hop(s * 62 - 30, -s * 30 - 11, s * 62 + 30, -s * 30 + 11, 8, doo ? M.son : '#4a443c', `stroke="${GIAY}" stroke-width="6"`)).join('') + '</g>' + cham(0, 0, 40, '#c9d0d4', `stroke="${mau}" stroke-width="10"`) + cham(0, 0, 12, mau)
  }
  CANH.部 = {
    lon: 1, dat: 566, D: 8,
    vai: { gio: { ai: 'giovai42', x: 822 } },
    dien: [],
    sua(the, ta) {
      const p = the.gio; p.dat = 0
      p.q += 0.05 * rung(ta, 0.8, 18, 6) + 0.08 * rung(ta, 6.1, 18, 5) + 0.02 * S(ta * 14) * muot((ta - 6.3) / 0.3)
    },
    dung(x) {
      const sau = lop(x, x.sau), xe = lop(x, x.sau), ve = lop(x), m = x.vai.gio.m
      const tren = el(x.truoc, 'g')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        sau(mo(h, hop(-20, -20, 1044, 1044, 0, '#dcecef') + gach(960, '#c9b08a', '#a8895f')))
        // Khung xe: ở yên.
        xe(mo(h, ong(`M${BS}L${BB}`) + ong(`M${BS}L420 500`, 16) + ong(`M${BB}L414 492`) + ong('M424 512L702 500') + ong(`M${BB}L712 556`) + ong('M697 468L718 566', 26) + ong(`M716 562Q734 640 ${FS}`, 18) + ong('M706 520L752 540', 12) + cham(BS[0], BS[1], 13, XANH) + cham(FS[0], FS[1], 13, XANH)))
        const gQuay = ta > 6.2 ? (ta - 6.2) * 420 * muot((ta - 6.2) / 0.6) : 0
        let o = ''
        // Nét đứt nối bộ phận về chỗ cũ.
        for (const [i, q] of BP.entries()) {
          const u = muot((ta - 0.8 - i * 0.14) / 0.42) * (1 - muot((ta - q.ve) / 0.16))
          if (u > 0.05) o += duongDut(`M${q.goc}L${f(tron(q.goc[0], q.ra[0], u))} ${f(tron(q.goc[1], q.ra[1], u))}`, 1, { mau: M.muc, w: 7 })
        }
        for (const [i, q] of BP.entries()) {
          const u = muot((ta - 0.8 - i * 0.14) / 0.42) * (1 - muot((ta - q.ve) / 0.16))
          const chi = ta > q.nhay && ta < q.nhay + 0.55, doo = chi && (ta - q.nhay) % 0.3 < 0.2
          const k = 1 + 0.16 * xung(ta, q.nhay, q.nhay + 0.55) + 0.1 * rung(ta, q.ve + 0.16, 22, 8)
          o += G(tron(q.goc[0], q.ra[0], u), tron(q.goc[1], q.ra[1], u) + 7 * S(ta * 3 + i) * u, 0, k, vePhan(q.ten, q.ten === 'pe' ? gQuay : gQuay, doo))
          o += toe(q.goc[0], q.goc[1], (ta - q.ve - 0.14) / 0.35, { n: 8, r: 50, d: 50, w: 12, mau: '#f2b632' })
        }
        ve(mo(h, o))
        // Mắt trên giỏ, chuông trên tay lái.
        const [ex, ey] = m.raSan(the.gio, [0, -72])
        const kieu = ta > 6.2 ? 'vui' : chop(ta, 0.6)
        const nhin = BP.find((q) => ta > q.nhay && ta < q.nhay + 0.6)
        const gx = nhin ? Math.max(-1, Math.min(1, (nhin.ra[0] - ex) / 260)) : ta > 0.8 && ta < 2.1 ? -0.8 : 0, gy = nhin ? Math.max(-1, Math.min(1, (nhin.ra[1] - ey) / 200)) : 0
        let t = mat2(ex, ey, 34, 24, { gx, gy, kieu }) + vach(ta > 6.2 ? `M${f(ex - 18)} ${f(ey + 34)}q18 22 36 0` : `M${f(ex - 14)} ${f(ey + 38)}q14 10 28 0`, M.muc, 8)
        const rungC = 9 * S(ta * 40) * khoang(ta, 6.2, 7.9, 0.1)
        const lai = muot((ta - 1.08) / 0.42) * (1 - muot((ta - BP[2].ve) / 0.16)), bx = tron(690, BP[2].ra[0], lai) - 6, by = tron(432, BP[2].ra[1], lai) - 26
        t += G(bx + rungC, by, rungC, 1, mien('M-26 8C-26-30 26-30 26 8Z', '#f2b632', `stroke="${GIAY}" stroke-width="7"`) + vach('M-26 10H26', '#b7801c', 9) + cham(0, -23, 6, '#b7801c'))
        for (const [i, a] of [6.3, 6.75, 7.2, 7.65].entries()) { const u = (ta - a) / 0.5; if (u > 0 && u < 1) for (const s of [-1, 1]) { const r = 46 + 50 * u + (i % 2) * 8; t += mo(1 - u * u, vach(`M${f(bx + s * r * 0.8)} ${f(by - r * 0.55)}Q${f(bx + s * r * 1.15)} ${f(by)} ${f(bx + s * r * 0.8)} ${f(by + r * 0.4)}`, M.son, 10)) } }
        sua1(tren, mo(h, t))
      }
    },
  }

  /* ================= 段: chặt cây mía thành bốn khúc ================= */
  const MIA = '#74396f', MIA_SANG = '#96588f', MIA_TOI = '#532650'
  NHAN_VAT.mia42 = vat('Khúc mía', 222, 120, goc([[-111, -120, 10], [111, -120, 10], [111, 0, 10], [-111, 0, 10]]), { x: 16, y: -60, to: 0 }, () => [
    { lop: 'than', thu: 0, goc: [0, -60], ve: vach('M-100-100H100', MIA_SANG, 14) + vach('M-100-18H100', MIA_TOI, 10) + [-68, 70].map((X) => hop(X - 8, -119, X + 8, -1, 4, MIA_TOI) + vach(`M${X + 15}-114V-6`, '#d9c2d6', 5)).join('') },
  ], { mau: { mau: MIA }, mauMat: M.muc })
  const CHAT_T = [1.0, 1.9, 2.8], CAT_X = [290, 512, 734], DOAN_X = [179, 401, 623, 845]
  /* Mỗi nhát mở thêm khe: chỗ xê của từng khúc sau 0, 1, 2, 3 nhát. */
  const XE_KHUC = [[0, 0, 0, 0], [-32, 0, 0, 0], [-45, -13, 17, 17], [-45, -15, 15, 45]]
  CANH.段 = {
    lon: 1, dat: 640, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 215, y: 1190, lon: 2.9, rieng: 1, them: ['mieng 0 cuoi 5.6 ha 5.95 rang 6.2 ha 6.55 rang 6.8 ha 7.15 rang 7.4 cuoi 7.8'] }, a: { ai: 'mia42', x: DOAN_X[0] }, b: { ai: 'mia42', x: DOAN_X[1] }, c: { ai: 'mia42', x: DOAN_X[2] }, d: { ai: 'mia42', x: DOAN_X[3] } },
    dien: [],
    sua(the, ta, vai) {
      const so1 = CHAT_T.filter((t) => ta > t).length
      'abcd'.split('').forEach((k, i) => {
        const p = the[k], m = vai[k].m; p.dat = 0
        let X = DOAN_X[i] + XE_KHUC[0][i], Y = 640
        CHAT_T.forEach((t, j) => { X += (XE_KHUC[j + 1][i] - XE_KHUC[j][i]) * muot((ta - t) / 0.22) })
        for (const [j, t] of CHAT_T.entries()) { const gan = i === j || i === j + 1 ? 1 : 0.4; Y -= 34 * gan * xung(ta, t, t + 0.3); p.rot += (i <= j ? -4 : 4) * gan * xung(ta, t, t + 0.3); p.q += 0.06 * gan * rung(ta, t + 0.3, 22, 8) }
        if (ta > 3.4 && ta < 5.2) Y -= 9 * S((ta - 3.4) * 5 + i * 1.6) * khoang(ta, 3.4, 5.2, 0.3)
        // Khúc đầu được mực đem xuống gặm.
        if (i === 0) { const u = muot((ta - 5.15) / 0.45), gam = ta > 5.7 ? 12 * Math.max(0, S((ta - 5.7) * 10.5)) * khoang(ta, 5.7, 7.5, 0.1) : 0; X = tron(X, 344 - gam, u); Y = tron(Y, 1002, u) - 60 * S(u * PI) }
        m.x = X; m.y = Y
        void so1
      })
      const p = the.muc, m = vai.muc.m, len1 = muot((ta - 4.95) / 0.45)
      p.hien = ta > 4.9 ? 1 : 0; m.y = tron(1330, 990, len1); p.dat = ta > 5.4 ? 1 : 0; p.gx = 0.9; p.gy = 0.2
      if (ta > 5.6) { anTay(p, 'P'); p.q += 0.04 * S((ta - 5.7) * 10.5) * khoang(ta, 5.7, 7.5, 0.1); p.rot += 4; if ((ta > 6.15 && ta < 6.5) || (ta > 6.75 && ta < 7.1) || ta > 7.4) p.mat = 'vui' }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = ['a', 'b', 'c', 'd'].map((k) => x.vai[k].m), mm = x.vai.muc.m
      const giu = tua(x), dao = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        sau(mo(h, hop(-20, -20, 1044, 1044, 0, '#e3eed6') + gach(1000, '#c9b08a', '#a8895f')))
        let o = ''
        // Chỗ nối chưa chặt thì che mối ghép cho cây liền một thân.
        CAT_X.forEach((X, j) => { if (ta <= CHAT_T[j]) o += `<g transform="${matrix(MM[j].maTran(the['abc'[j]]))}">` + hop(91, -127, 131, 7, 0, GIAY) + hop(90, -120, 132, 0, 0, MIA) + vach('M88 -100H134', MIA_SANG, 14) + vach('M88 -18H134', MIA_TOI, 10) + '</g>' })
        'abcd'.split('').forEach((k, i) => {
          const p = the[k], m = MM[i]
          // Mặt cắt màu ruột mía ở đầu đã chặt.
          for (const [j, s] of [[i - 1, -1], [i, 1]]) if (j >= 0 && j < 3 && ta > CHAT_T[j]) {
            let cn = E(0, 0, 17, 57, '#e4ecb0', 'stroke="#8a9a4a" stroke-width="6"') + E(0, 0, 7, 32, 'none', 'stroke="#b9c673" stroke-width="4"')
            const [ex, ey] = m.raSan(p, [s * 108, -60]); o += G(ex, ey, p.rot, 1, cn)
          }
          // Lá ngọn ở khúc cuối.
          if (i === 3) { const [lx, ly] = m.raSan(p, [78, -116]); o += G(lx, ly, p.rot + 3 * S(ta * 3), 1, ['M-6 0C-44-44-48-96-30-134C-8-96 4-46 8 4Z', 'M-4 4C-6-50 10-84 26-100C32-66 24-28 12 8Z'].map((d) => mien(d, '#6fa35a', `stroke="${GIAY}" stroke-width="6"`)).join('')) }
          // Mặt của từng khúc.
          const co = i === 1 ? 1 : nay((ta - 3.4 - i * 0.05) / 0.3)
          if (co > 0.02) {
            const [ex, ey] = m.raSan(p, [0, -68])
            const truocDao = ta < 3.4, dx = truocDao ? Math.max(-1, Math.min(1, (CAT_X[Math.min(2, CHAT_T.filter((t) => ta > t + 0.3).length)] - ex) / 200)) : [1, -1, 1, -1][i] * ((ta * 1.3) % 2 < 1 ? 1 : -1)
            const gam = i === 0 && ta > 5.6
            let mat = mat2(0, 0, 25, 17, { gx: gam ? -1 : dx, gy: truocDao ? -0.8 : 0.2, kieu: gam && ((ta > 6.15 && ta < 6.5) || (ta > 6.75 && ta < 7.1)) ? 'nham' : truocDao ? chop(ta, 1.2) : 'tron' })
            mat += truocDao ? vach('M-12 32q12 8 24 0', M.muc, 7) : E(0, 34, 9, 11, M.muc)
            o += G(ex, ey, p.rot, Math.min(1, co), mat)
          }
          // Lần lượt nháy đỏ từng khúc.
          const t0 = 3.8 + i * 0.3
          if (ta > t0 && ta < t0 + 0.3) { const d = goc([[-116, -126, 16], [116, -126, 16], [116, 6, 16], [-116, 6, 16]]); o += `<g transform="${matrix(m.maTran(p))}">${mien(d, M.son, `opacity=".22" stroke="${M.son}" stroke-width="13"`)}</g>` }
        })
        // Vết cắn ở đầu khúc đang gặm.
        const can = [5.95, 6.55, 7.15].filter((t) => ta > t).length
        if (can) { const d = ['M-113-122H-76Q-78-98-96-94Q-104-92-113-94Z', 'M-113-122H-52Q-54-98-72-96Q-72-76-92-76Q-102-74-113-76Z', 'M-113-122H-30Q-32-96-52-96Q-50-72-70-70Q-70-50-90-52Q-102-50-113-52Z'][can - 1]; o += `<g transform="${matrix(MM[0].maTran(the.a))}">${mien(d, '#eef3bc', 'stroke="#8a9a4a" stroke-width="6" stroke-linejoin="round"')}</g>` }
        for (const t of [5.95, 6.55, 7.15]) { const u = (ta - t) / 0.45; if (u > 0 && u < 1) for (let j = 0; j < 4; j++) o += cham(f(MM[0].x - 110 - 70 * u * (0.4 + j * 0.3)), f(892 - 6 * j + 130 * u * u - 30 * u), f(9 - j), '#e4ecb0', 'stroke="#8a9a4a" stroke-width="3"') }
        ve(mo(h, o))
        // Tua mực đỡ khúc mía từ dưới.
        const p = the.muc
        giu(mm, p, 'P', [MM[0].x - 10, MM[0].y - 6], muot((ta - 5.45) / 0.25) * h, -34, -22)
        // Dao chặt: mặt dao vuông, có mắt, bổ thẳng xuống.
        let d = ''
        if (ta > 0.25 && ta < 3.6) {
          const j = CHAT_T.findIndex((t) => ta < t + 0.45), J = j < 0 ? 2 : j
          const cx = J === 0 ? CAT_X[0] : tron(CAT_X[J - 1], CAT_X[J], muot((ta - CHAT_T[J - 1] - 0.45) / 0.3))
          let day = 440
          for (const t of CHAT_T) { day += 26 * -1 * xung(ta, t - 0.45, t - 0.12); day += 214 * muot((ta - t + 0.12) / 0.12) * (1 - muot((ta - t - 0.14) / 0.24)) }
          day = tron(-60, day, muot((ta - 0.25) / 0.4)); day = tron(day, -80, muot((ta - 3.15) / 0.4))
          d += G(cx, day, 0, 1, hop(-26, -268, 26, -178, 16, '#7c4326', `stroke="${GIAY}" stroke-width="8"`) + cham(0, -240, 7, '#c9a070') + cham(0, -206, 7, '#c9a070') + mien(hopTron(-66, -186, 66, 0, 12), '#cdd5d9', `stroke="${GIAY}" stroke-width="9"`) + vach('M-58-13H58', '#f2f6f8', 14) + vach('M-60-172H60', '#9aa6ac', 9) + mat2(0, -108, 27, 18, { gy: 1, kieu: xung(ta, CHAT_T[J] - 0.1, CHAT_T[J] + 0.2) > 0.2 ? 'nham' : 'tron' }) + vach('M-14-68q14 12 28 0', M.muc, 7))
        }
        CHAT_T.forEach((t, j) => { const u = (ta - t) / 0.35; if (u > 0 && u < 1) d += mo(1 - u * u, vach(`M${CAT_X[j]} 470V690`, GIAY, 22) + vach(`M${CAT_X[j]} 470V690`, M.son, 10)) + toe(CAT_X[j], 650, u, { n: 8, r: 50, d: 60, w: 13, mau: M.son, g0: 0, g1: 360 }) })
        dao(mo(h, d))
      }
    },
  }

  /* ================= 层: bánh kem chồng từng lớp ================= */
  NHAN_VAT.dia42 = vat('Đĩa bánh', 600, 36, goc([[-300, -36, 14], [300, -36, 14], [248, 0, 12], [-248, 0, 12]]), { x: 0, y: -18, to: 0 }, () => [
    { lop: 'than', thu: 0, goc: [0, -18], ve: vach('M-272-24H272', '#a9c4cf', 7) },
  ], { mau: { mau: '#eef4f6' }, mauMat: M.muc })
  const LOP_T = [0.6, 1.2, 1.8, 2.4, 3.0, 3.6], LOP_K = ['banh', 'kem', 'dau', 'banh', 'kem', 'dau'], LOP_H = 80, BANH_Y = 818
  const veLop = (k) => {
    const d = hopTron(-250, -LOP_H, 250, 0, 14), v = `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`
    if (k === 'banh') return mien(d, '#d99a4e', v) + vach('M-240-70H240', '#b9772f', 12) + [[-205, -34], [-150, -46], [-96, -22], [-40, -40], [20, -20], [72, -44], [128, -26], [186, -42], [220, -18], [-180, -14]].map(([a, b]) => E(a, b, 9, 6, '#f0c583')).join('')
    if (k === 'kem') return mien(d, '#fff8e6', v) + mien('M-248-80H248V-66Q230-40 212-66Q180-72 150-66Q132-22 112-66Q70-74 30-66Q14-44-2-66Q-60-72-110-66Q-130-30-150-66Q-200-74-248-66Z', '#ffe9a8') + vach('M-200-24Q-160-36-120-24M40-24Q80-36 120-24', '#ecdfb8', 8)
    return mien(d, '#d8354f', v) + [-190, -95, 0, 95, 190].map((X) => mien(`M${X - 34}-62Q${X} -80 ${X + 34}-62Q${X + 26}-20 ${X}-10Q${X - 26}-20 ${X - 34}-62Z`, '#f47d8d') + mien(`M${X - 14}-56Q${X} -64 ${X + 14}-56Q${X + 8}-34 ${X}-28Q${X - 8}-34 ${X - 14}-56Z`, '#ffd9dc')).join('')
  }
  CANH.层 = {
    lon: 1, dat: 854, D: 8,
    vai: { muc: { ai: 'muctinh', x: 136, y: 1220, lon: 2.6, rieng: 1, them: ['mieng 0 cuoi 6.5 cuoito 8'] }, dia: { ai: 'dia42', x: 532 } },
    dien: [],
    sua(the, ta, vai) {
      const d = the.dia, p = the.muc, m = vai.muc.m; d.dat = 0
      for (const t of LOP_T) d.q += 0.14 * rung(ta, t + 0.3, 22, 8)
      d.q += 0.16 * rung(ta, 6.1, 20, 7)
      const u = muot((ta - 6.0) / 0.5); p.hien = ta > 5.95 ? 1 : 0; m.y = tron(1240, 918, u) - 18 * S(u * PI); p.dat = 0; p.gx = 0.9; p.gy = -0.3
      if (ta > 6.5) p.mat = ta > 7.4 ? 'vui' : null
    },
    dung(x) {
      const sau = lop(x, x.sau), mm = x.vai.muc.m, ve = lop(x)
      const ban = el(null, 'g'); mm.g.after(ban)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, hop(-20, -20, 1044, 1044, 0, '#f6e0e2')))
        sua1(ban, mo(h, hop(-20, 846, 1044, 1044, 0, '#b9814a') + hop(-20, 846, 1044, 880, 8, '#d4a06a', VN) + vach('M90 930H320M520 962H760M260 1000H430', '#9c6a34', 9)))
        let o = ''
        LOP_K.forEach((k, i) => {
          const t = LOP_T[i], u = (ta - t) / 0.3; if (u <= 0) return
          const Y = BANH_Y - LOP_H * i, roi = tron(-90, Y, kep(u) ** 2), bep = rung(ta, t + 0.3, 24, 7)
          let lopVe = veLop(k)
          const chiSo = ta > 4.2 + i * 0.23 && ta < 4.2 + i * 0.23 + 0.23
          if ((ta > t + 0.3 && ta < t + 0.72 && (ta - t - 0.3) % 0.28 < 0.19) || chiSo) lopVe += mien(hopTron(-254, -LOP_H - 2, 254, 2, 16), 'none', `stroke="${M.son}" stroke-width="13"`)
          o += `<g transform="translate(532 ${f(roi)}) scale(${r2(1 + 0.07 * bep)} ${r2(1 - 0.16 * bep)})">${lopVe}</g>`
          o += toe(532 - 270, Y, (ta - t - 0.3) / 0.3, { n: 3, r: 14, d: 40, w: 9, mau: '#b98a8e', g0: 150, g1: 210 }) + toe(532 + 270, Y, (ta - t - 0.3) / 0.3, { n: 3, r: 14, d: 40, w: 9, mau: '#b98a8e', g0: -30, g1: 30 })
        })
        // Đếm lớp từ dưới lên.
        for (let i = 0; i < 6; i++) { const u = (ta - 4.2 - i * 0.23) / 0.25; if (u <= 0) continue; const Y = BANH_Y - LOP_H * i - LOP_H / 2; o += G(832, Y, 0, nay(u), vach('M-30 0H10', M.son, 13) + so(54, 0, String(i + 1), 68, M.son)) }
        // Quả dâu to có mắt đáp lên đỉnh.
        const u = (ta - 5.75) / 0.35
        if (u > 0) {
          const dinh = BANH_Y - LOP_H * 6 + 6, Y = tron(-160, dinh, kep(u) ** 2), bep = rung(ta, 6.1, 20, 6)
          const la = [-70, -35, 0, 35, 70].map((a) => `<g transform="translate(0 -176) rotate(${a})">${mien('M0 4Q-20-24 0-52Q20-24 0 4Z', '#5b8a4c', `stroke="${GIAY}" stroke-width="6"`)}</g>`).join('')
          let dau = mien('M0 0C-50-18-108-84-100-138C-92-188-30-190 0-166C30-190 92-188 100-138C108-84 50-18 0 0Z', '#e0384a', `stroke="${GIAY}" stroke-width="9"`)
          dau += [[-70, -130], [-52, -74], [-20, -40], [22, -42], [54, -76], [70, -132], [0, -146], [-40, -156], [42, -156]].map(([a, b]) => E(a, b, 4.5, 7, '#ffd75a')).join('') + la
          dau += mat2(0, -106, 34, 23, { gx: ta > 6.6 ? -1 : 0, gy: ta > 6.6 ? 0.5 : 0, kieu: ta > 6.1 && ta < 6.7 ? 'vui' : chop(ta, 0.4) }) + (ta > 6.9 ? E(0, -62, 9, 11, M.muc) : vach('M-16-66q16 14 32 0', M.muc, 8))
          o += `<g transform="translate(532 ${f(Y)}) scale(${r2(1 + 0.1 * bep)} ${r2(1 - 0.14 * bep)})">${dau}</g>` + toe(532, dinh - 80, (ta - 6.1) / 0.45, { n: 12, r: 122, d: 50, w: 12, mau: '#f2b632' })
        }
        // Liếm mép.
        if (ta > 6.6 && ta < 7.9) { const [mx, my] = mm.raSan(p, [0, -41]), q = S((ta - 6.6) * 7.5); o += G(mx + 17 * q, my + 7, -28 * q, muot((ta - 6.6) / 0.2), E(0, 4, 10, 13, '#e0708a', 'stroke="#8c2a22" stroke-width="3"')) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 级: bốn bậc, bốn màu đai ================= */
  const DAI_MAU = ['#fffdf6', '#f2c230', '#2f6fc4', '#1d1a16']
  DO_THEM.vophuc42 = () => [
    { lop: 'ao', thu: 0, goc: [0, -22], ve: mien('M-70-40Q0-33 70-40V12H-70Z', M.trang) + mien('M-12-41L0-22L12-41Z', M.muc) + vach('M-14-40L5-14M14-40L-2-20', '#c9c1b0', 3) },
    { lop: 'ao', thu: 1, goc: [0, -18], ve: '<g>' + hop(-70, -23, 70, -12, 1, 'var(--dai, #fffdf6)', 'stroke="#6f685c" stroke-width="1.6"') + '</g>' },
    { lop: 'truoc', thu: 1, goc: [0, -18], vien: 1, ve: mien('M-4-16L-14 1L-6 4L2-13ZM4-16L15 0L8 4L-2-13Z', 'var(--dai, #fffdf6)', 'stroke="#6f685c" stroke-width="1.5"') + mien('M-7-25Q0-28 7-25Q9-18 7-11Q0-8-7-11Q-9-18-7-25Z', 'var(--dai, #fffdf6)', 'stroke="#6f685c" stroke-width="1.7"') + vach('M-6-22L6-13', '#6f685c', 1.4) },
  ]
  const DA_T = [1.4, 2.8, 4.2], BAC_X = (i) => 152 + 240 * i, BAC_Y = (i) => 900 - 118 * i
  CANH.级 = {
    lon: 1, dat: 900, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: BAC_X(0), lon: 2.55, them: ['vophuc42', 'mieng 0 cuoi 1.35 ha 1.75 cuoi 2.75 ha 3.15 cuoi 4.15 ha 4.55 cuoi 5.3 ngang 6.4 cuoito 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      let X = BAC_X(0), Y = BAC_Y(0), mau = 0, da = 0
      DA_T.forEach((t, i) => {
        const u = muot((ta - t - 0.36) / 0.48)
        X = tron(X, BAC_X(i + 1), u); Y = tron(Y, BAC_Y(i + 1), u); if (u > 0 && u < 1) Y -= 130 * S(u * PI)
        if (ta > t + 0.6) mau = i + 1
        da = Math.max(da, khoang(ta, t, t + 0.36, 0.1))
        p.q += 0.12 * rung(ta, t + 0.84, 20, 7) - 0.07 * xung(ta, t + 0.36, t + 0.6)
      })
      m.x = X; m.y = Y; m.g.style.setProperty('--dai', DAI_MAU[mau])
      if (da > 0.01) { p.rot -= 15 * da; p.chan = (i, c) => (i === 4 ? [tron(c[0], 66, da), tron(c[1], -44, da)] : c); p.tay.T = phaTay(p.tay.T, { c: [-36, -66], k: 0.8 }, da); p.tay.P = phaTay(p.tay.P, { c: [14, -32], k: 1.2 }, da) }
      // Đứng tấn trên bậc đen.
      const tan = muot((ta - 5.25) / 0.35)
      if (tan > 0.01) { p.q += 0.12 * tan + 0.008 * S(ta * 22) * tan; p.chan = (i, c) => [c[0] * (1 + 0.85 * tan), c[1] + (i === 2 ? 0 : -1) * tan]; p.tay.T = phaTay(p.tay.T, { c: [-49, -48], k: 1.1 }, tan); p.tay.P = phaTay(p.tay.P, { c: [49, -48], k: 1.1 }, tan); if (ta > 5.4) p.mat = 'vui' }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = hop(-20, -20, 1044, 1044, 0, '#e8e0cc')
        const vang = muot((ta - 5.2) / 0.3)
        if (vang > 0.01) { const [cx, cy] = [BAC_X(3), BAC_Y(3) - 150]; let t = ''; for (let i = 0; i < 16; i++) { const a = (i / 16) * PI * 2 + ta * 0.35; t += mien(`M${f(cx + C(a - 0.07) * 120)} ${f(cy + S(a - 0.07) * 120)}L${f(cx + C(a) * (330 + 30 * S(ta * 6 + i)))} ${f(cy + S(a) * (330 + 30 * S(ta * 6 + i)))}L${f(cx + C(a + 0.07) * 120)} ${f(cy + S(a + 0.07) * 120)}Z`, '#f7cf4a') } s += mo(vang, t) }
        for (let i = 0; i < 4; i++) {
          const x0 = 32 + 240 * i, y = BAC_Y(i), sang = i === 0 ? 1 : muot((ta - DA_T[i - 1] - 0.84) / 0.2)
          s += hop(x0, y, x0 + 240, 1060, 6, pha('#b9a888', '#d9b86a', sang), `stroke="${GIAY}" stroke-width="7"`) + hop(x0, y, x0 + 240, y + 22, 6, pha('#d6c8a8', '#ffe58a', sang))
          // Mẫu đai gắn trên mặt bậc: nhìn ra ngay bậc nào đai gì.
          s += hop(x0 + 62, y + 46, x0 + 178, y + 80, 6, DAI_MAU[i], 'stroke="#6f685c" stroke-width="5"')
          if (i) s += toe(BAC_X(i), y, (ta - DA_T[i - 1] - 0.84) / 0.45, { n: 9, r: 110, d: 50, w: 12, mau: '#f2b632', g0: 160, g1: 380 })
        }
        sau(mo(h, s))
        let o = ''
        DA_T.forEach((t) => {
          // Đá: vệt gió; nhảy: đai xoay một vòng quanh lưng.
          const u = (ta - t - 0.08) / 0.3; if (u > 0 && u < 1) { const [ax, ay] = m.raSan(p, [72, -46]); o += mo(1 - u, vach(`M${f(ax + 8)} ${f(ay - 36)}q34 30 12 76M${f(ax + 36)} ${f(ay - 22)}q22 22 8 50`, M.son, 11)) }
          const v = (ta - t - 0.36) / 0.55
          if (v > 0 && v < 1) { const [bx, by] = m.raSan(p, [0, -19]), a = -PI / 2 + v * PI * 2, moi = v > 0.44 ? DAI_MAU[DA_T.indexOf(t) + 1] : DAI_MAU[DA_T.indexOf(t)]; const cung = []; for (let j = 0; j <= 14; j++) { const g = a - (j / 14) * PI * 1.3; cung.push(`${f(bx + C(g) * 128)} ${f(by + S(g) * 40)}`) } o += vach(`M${cung.join('L')}`, '#6f685c', 27) + vach(`M${cung.join('L')}`, moi, 18) + cham(f(bx + C(a) * 128), f(by + S(a) * 40), 17, moi, 'stroke="#6f685c" stroke-width="6"') }
        })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 度: thước đo góc ================= */
  NHAN_VAT.thuocdo42 = vat('Thước đo góc', 780, 480, 'M-390 0L-390-90C-390-305 -215-480 0-480C215-480 390-305 390-90L390 0Z', { x: 60, y: -45, to: 0 }, () => [], { mau: { mau: '#f4dc8e' }, mauMat: M.muc })
  const TAM = [512, 760], KIM = [[0, 0], [0.8, 0], [2.0, 90], [2.8, 90], [4.0, 180], [4.6, 180], [5.6, 45], [8, 45]]
  const huong = (g, r) => [TAM[0] + C(rad(g)) * r, TAM[1] - S(rad(g)) * r]
  CANH.度 = {
    lon: 1, dat: 850, D: 8,
    vai: { thuoc: { ai: 'thuocdo42', x: 512 }, muc: { ai: 'muctinh', x: -300, lon: 1.35, rieng: 1, them: ['mieng 0 cuoi 4.55 hato 5.6 cuoito 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const th = the.thuoc, p = the.muc, m = vai.muc.m, g = moc(ta, KIM); th.dat = 0
      th.q += 0.03 * rung(ta, 2.0, 16, 6) + 0.04 * rung(ta, 4.0, 16, 6)
      const u = muot((ta - 4.15) / 0.35), truot = muot((ta - 4.6) / 1.0), r = tron(352, 262, truot), [X, Y] = huong(g, r)
      p.hien = ta > 4.1 ? 1 : 0; m.x = X; m.y = Y - 10 - 260 * (1 - u) * (1 - u); p.dat = 0
      p.rot += (90 - g) * 0.22 * u; p.q += 0.2 * rung(ta, 4.5, 20, 6) + 0.16 * rung(ta, 5.6, 20, 6)
      if (ta > 4.65 && ta < 5.6) { p.tay.T = phaTay(p.tay.T, { c: [-46, -84], k: 1, dai: 56 }, 1); p.tay.P = phaTay(p.tay.P, { c: [46, -84], k: 1, dai: 56 }, 1) }
      if (ta > 5.8) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), th = x.vai.thuoc.m
      const duoiMuc = el(null, 'g'); th.g.after(duoiMuc)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), g = moc(ta, KIM)
        sau(mo(h, hop(-20, -20, 1044, 1044, 0, '#d9ebf2')))
        let o = ''
        // Vạch chia độ quanh mép.
        for (let a = 0; a <= 180; a += 10) { const lon = a % 45 === 0 || a % 90 === 0, [x1, y1] = huong(a, 372), [x2, y2] = huong(a, a % 30 === 0 ? 326 : 348); o += vach(`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`, '#8a6a22', a % 30 === 0 ? 10 : 6); void lon }
        // Lòng cung để trống cho con số.
        o += mien(`M${TAM[0] - 226} ${TAM[1]}C${TAM[0] - 226} ${TAM[1] - 125} ${TAM[0] - 125} ${TAM[1] - 226} ${TAM[0]} ${TAM[1] - 226}C${TAM[0] + 125} ${TAM[1] - 226} ${TAM[0] + 226} ${TAM[1] - 125} ${TAM[0] + 226} ${TAM[1]}Z`, '#fffaf0', 'stroke="#c9a94e" stroke-width="7"')
        // Cung đỏ mở theo kim.
        if (g > 1) { const n = Math.max(2, Math.ceil(g / 6)), ngoai = [], trong = []; for (let i = 0; i <= n; i++) { const a = (g * i) / n; ngoai.push(huong(a, 312).map(f).join(' ')); trong.unshift(huong(a, 234).map(f).join(' ')) } o += mien(`M${ngoai.join('L')}L${trong.join('L')}Z`, M.son, 'opacity=".9"') }
        // Số giữa lòng cung.
        if (ta > 0.75) { const nhay = xung(ta, 2.0, 2.35) + xung(ta, 4.0, 4.35) + xung(ta, 5.6, 5.95); o += G(512, 660, 0, 1 + 0.24 * nhay, so(0, 0, `${Math.round(g)}°`, 128, nhay > 0.05 ? M.son : M.muc)) }
        // Kim chỉ: chạy ở vành ngoài, không cắt qua số.
        const [a1, b1] = huong(g, 228), [a2, b2] = huong(g, 404)
        o += vach(`M${f(a1)} ${f(b1)}L${f(a2)} ${f(b2)}`, GIAY, 34) + vach(`M${f(a1)} ${f(b1)}L${f(a2)} ${f(b2)}`, M.muc, 22) + cham(f(a1), f(b1), 17, M.muc, `stroke="${GIAY}" stroke-width="6"`)
        // Mắt ở đế thước.
        const kieu = ta > 6.2 ? 'vui' : chop(ta, 0.9), [kx, ky] = huong(g, 330)
        o += mat2(512, 806, 66, 27, { gx: Math.max(-1, Math.min(1, (kx - 512) / 250)), gy: Math.max(-1, (ky - 806) / 300), kieu }) + vach(ta > 4.6 && ta < 5.6 ? 'M498 834q14-12 28 0' : 'M492 828q20 18 40 0', M.muc, 9)
        for (const t of [2.0, 4.0]) o += toe(...huong(t < 3 ? 90 : 180, 404), (ta - t) / 0.4, { n: 8, r: 30, d: 46, w: 11, mau: M.son })
        sua1(duoiMuc, mo(h, o))
        ve('')
      }
    },
  }

  /* ================= 克: cân tiểu li, từng hạt vàng ================= */
  NHAN_VAT.cantl42 = vat('Cân tiểu li', 540, 264, goc([[-258, -264, 42], [258, -264, 42], [274, 0, 24], [-274, 0, 24]]), { x: 70, y: -218, to: 0 }, () => [
    { lop: 'than', thu: 0, goc: [0, -90], ve: hop(-206, -186, 206, -28, 20, '#33413a') + hop(-192, -172, 192, -42, 12, '#cfe8c4') + vach('M-252-16H252', '#aab6bc', 10) },
  ], { mau: { mau: '#dfe6ea' }, mauMat: M.muc })
  const HAT_T = [1.0, 1.85, 2.7, 3.55], HAT_CHO = [[-78, 0], [-20, 0], [38, 0], [-49, -36]], DIA_CAN = [312, 588], DIA_VANG = [668, 892]
  const hatVang = (x, y, k = 1) => G(x, y, 0, k, cham(0, 0, 27, '#f2b632', 'stroke="#a8751a" stroke-width="6"') + cham(-9, -9, 8, '#ffe58a'))
  CANH.克 = {
    lon: 1, dat: 912, D: 8.2,
    vai: { can: { ai: 'cantl42', x: 312 }, muc: { ai: 'muctinh', x: 838, lon: 2.75, them: ['kinhbe', 'mieng 0 cuoi 0.5 bi 3.6 bi 4.8 o 5.4 hato 6.6 meo 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const c = the.can, p = the.muc; c.dat = 0
      for (const t of HAT_T) c.q += 0.035 * rung(ta, t, 24, 8)
      c.q += 0.03 * rung(ta, 5.3, 24, 7)
      const nin1 = khoang(ta, 0.45, 4.8, 0.15), lam = khoang(ta, 0.45, 3.8, 0.2)
      if (lam > 0.01) anTay(p, 'T')
      p.gx = -0.9; p.gy = 0.2
      p.q += -0.02 * nin1 + 0.004 * S(ta * 34) * nin1 - 0.05 * xung(ta, 4.8, 5.3) + 0.06 * rung(ta, 5.3, 20, 6)
      p.rot -= 4 * lam
      if (ta > 5.35) { p.mat = 'tron'; p.q += -0.06 * khoang(ta, 5.35, 6.3, 0.2); p.tay.T = phaTay(p.tay.T, { c: [-46, -80], k: 0.9 }, khoang(ta, 5.4, 8, 0.2)); p.tay.P = phaTay(p.tay.P, { c: [46, -80], k: 0.9 }, khoang(ta, 5.4, 8, 0.2)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), cm = x.vai.can.m, m = x.vai.muc.m
      const gap = tua(x), nhip = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.can
        sau(mo(h, hop(-20, -20, 1044, 1044, 0, '#e7e3f1') + gach(922, '#c9b08a', '#a8895f')))
        let o = ''
        const [, tren] = cm.raSan(c, [0, -264]), dy = DIA_CAN[1]
        // Trụ và đĩa cân.
        o += hop(292, dy, 332, tren + 8, 4, '#aab6bc', `stroke="${GIAY}" stroke-width="6"`) + E(312, dy + 6, 172, 27, '#c9d3d8', `stroke="${GIAY}" stroke-width="8"`) + E(312, dy, 150, 19, '#e8eef1')
        // Đĩa vàng.
        o += E(DIA_VANG[0], DIA_VANG[1] + 8, 72, 20, '#8a5a34', `stroke="${GIAY}" stroke-width="6"`) + [[-30, -6], [2, -12], [28, -4], [-4, 2]].map(([a, b]) => hatVang(DIA_VANG[0] + a, DIA_VANG[1] + b, 0.66)).join('')
        const da = HAT_T.filter((t) => ta > t).length
        const bay = muot((ta - 5.15) / 0.7)
        HAT_CHO.forEach(([a, b], i) => {
          if (ta <= HAT_T[i]) return
          let X = DIA_CAN[0] + a, Y = dy - 24 + b
          if (i === 3 && bay > 0) { X -= 200 * bay; Y += -150 * S(bay * PI) + 320 * bay * bay; o += hatVang(X, Y, 1); return }
          o += hatVang(X, Y + 5 * rung(ta, HAT_T[i], 26, 9), 1)
        })
        // Màn hình số.
        const gia = ta > 5.3 ? '0,8' : ['0', '0,2', '0,5', '0,8', '1 g'][da]
        const nhay = ta > 3.55 && ta < 4.7 && (ta - 3.55) % 0.36 < 0.22
        const [sx, sy] = cm.raSan(c, [0, -107])
        if (nhay) o += hop(sx - 192, sy - 65, sx + 192, sy + 65, 12, M.son)
        o += G(sx, sy, 0, 1 + 0.2 * (HAT_T.reduce((v, t) => v + xung(ta, t, t + 0.25), 0) + xung(ta, 5.3, 5.6)), so(0, 0, gia, 116, nhay ? M.trang : ta > 5.3 ? M.son : '#1f3a22'))
        const [ex, ey] = cm.raSan(c, [0, -225])
        o += mat2(ex, ey, 72, 24, { gx: ta > 5.3 ? 0.9 : ta > 3.55 ? 0 : 0.4, gy: ta > 5.3 ? 0 : -0.8, kieu: ta > 3.55 && ta < 4.8 ? 'vui' : chop(ta, 1.5) })
        o += toe(sx, sy, (ta - 3.55) / 0.5, { n: 14, r: 236, d: 66, w: 15, mau: '#f2b632' })
        // Hơi thở phào thổi về phía đĩa cân.
        const [mx, my] = m.raSan(p, [-8, -40])
        for (let i = 0; i < 4; i++) { const u = (ta - 4.85 - i * 0.1) / 0.6; if (u > 0 && u < 1) o += cham(f(mx - 30 - (mx - 390) * u), f(my - (my - dy + 30) * u - i * 9), f(16 + 30 * u + i * 3), M.trang, `opacity="${r2(1 - u * u)}" stroke="#a9b8c4" stroke-width="5"`) }
        // Má phồng khi nín thở.
        const nin1 = khoang(ta, 0.55, 4.8, 0.15)
        if (nin1 > 0.01) for (const s of [-1, 1]) { const [a, b] = m.raSan(p, [s * 20, -41]); o += G(a, b, 0, nin1, E(0, 0, 17, 13, '#e0707a', 'opacity=".9"')) }
        ve(mo(h, o))
        // Tua gắp: đĩa vàng ➝ đĩa cân, đầu tua kẹp nhíp.
        let tx = DIA_VANG[0], ty = DIA_VANG[1] - 40, mang = false, sau1 = HAT_T.findIndex((t) => ta < t + 0.3)
        if (sau1 >= 0) {
          const t = HAT_T[sau1], di = muot((ta - t + 0.42) / 0.42), ve1 = muot((ta - t - 0.06) / 0.24), [a, b] = HAT_CHO[sau1]
          const den = [DIA_CAN[0] + a, dy - 64 + b]
          tx = tron(tron(DIA_VANG[0], den[0], di), DIA_VANG[0], ve1); ty = tron(tron(DIA_VANG[1] - 40, den[1], di), DIA_VANG[1] - 40, ve1) - 110 * S(di * PI) * (1 - ve1); mang = ta > t - 0.42 && ta < t
        }
        const z = khoang(ta, 0.45, 3.85, 0.2) * h
        gap(m, p, 'T', [tx + 46, ty - 34], z, -4, -25)
        sua1ve(nhip, z, tx, ty, mang)
      }
      function sua1ve(nhip, z, tx, ty, mang) {
        nhip(z < 0.95 ? '' : (mang ? hatVang(tx, ty + 34, 1) : '') + vach(`M${f(tx + 46)} ${f(ty - 34)}L${f(tx - 14)} ${f(ty + 28)}M${f(tx + 46)} ${f(ty - 34)}L${f(tx + 14)} ${f(ty + 30)}`, GIAY, 16) + vach(`M${f(tx + 46)} ${f(ty - 34)}L${f(tx - 14)} ${f(ty + 28)}M${f(tx + 46)} ${f(ty - 34)}L${f(tx + 14)} ${f(ty + 30)}`, '#7d8a90', 8))
      }
    },
  }

  /* ================= 套: một bộ bốn món cùng hoạ tiết ================= */
  /* Hình từng món theo toạ độ riêng của mực (mặc đúng chỗ), tâm c, góc treo trên sân, giây mặc. */
  const BO = [
    { ten: 'mu', t: 0.8, c: [0, -108], treo: [178, 262], d: 'M-25-96C-24-122-12-130 0-130C12-130 24-122 25-96L38-95Q42-88 34-87Q0-83-34-87Q-42-88-38-95Z' },
    { ten: 'ao', t: 1.6, c: [0, -25], treo: [812, 262], d: 'M-30-36L-10-36L0-30L10-36L30-36L47-28L41-17L31-22L31-13Q0-9-31-13L-31-22L-41-17L-47-28Z' },
    { ten: 'quan', t: 2.4, c: [0, -10], treo: [172, 770], d: 'M-30-15Q0-12 30-15L28 0L6 0L0-7L-6 0L-28 0Z' },
    { ten: 'giay', t: 3.2, c: [0, 1], treo: [852, 770], d: 'M-5-5C-14-7-19-2-28-1C-34 1-33 9-27 9L-6 9C-3 9-3-4-5-5ZM5-5C14-7 19-2 28-1C34 1 33 9 27 9L6 9C3 9 3-4 5-5Z' },
  ]
  CANH.套 = {
    lon: 1, dat: 880, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, lon: 4.05, them: ['mieng 0 cuoi 0.7 o 1.0 cuoi 1.5 o 1.8 cuoi 2.3 o 2.6 cuoi 3.1 o 3.4 cuoito 8'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc
      for (const q of BO) p.q += 0.11 * rung(ta, q.t, 22, 7)
      const nhin = BO.find((q) => ta > q.t - 0.45 && ta < q.t)
      if (nhin) { p.gx = nhin.treo[0] < 512 ? -0.9 : 0.9; p.gy = nhin.treo[1] < 500 ? -0.9 : 0.6 }
      if (ta > 3.55 && ta < 4.35) { const u = muot((ta - 3.55) / 0.75); p.xoay = 360 * u; p.dy -= 24 * S(u * PI) }
      const dang = muot((ta - 4.8) / 0.35)
      if (dang > 0.01) { p.rot -= 7 * dang; p.tay.P = phaTay(p.tay.P, { c: [50, -86], k: 0.9, dai: 58 }, dang); p.tay.T = phaTay(p.tay.T, { c: [-27, -28], k: 1.4 }, dang); if (ta > 5.0) p.mat = 'vui' }
    },
    dung(x) {
      const sau = lop(x, x.sau), m = x.vai.muc.m, ve = lop(x), id = BO.map(() => maId('bo'))
      const hoaTiet = (q, i) => {
        const [cx, cy] = q.c; let k = ''
        for (let X = -52; X <= 52; X += 12) k += hop(X - 2.6, cy - 30, X + 2.6, cy + 30, 0, '#2f6fc4')
        const cham1 = { mu: [[-14, -112], [8, -120], [14, -102], [-6, -100], [-28, -91], [28, -91]], ao: [[-18, -28], [18, -28], [-6, -19], [12, -16], [-38, -25], [38, -25], [-22, -16]], quan: [[-19, -9], [-7, -11], [8, -8], [20, -10], [-14, -3], [15, -3]], giay: [[-20, 3], [-9, 1], [11, 3], [23, 2]] }[q.ten]
        for (const [a, b] of cham1) k += cham(a, b, 3.1, '#ffd23a', 'stroke="#b7801c" stroke-width="0.7"')
        return `<path d="${q.d}" fill="#cfe2fa" stroke="${GIAY}" stroke-width="5" stroke-linejoin="round"/><clipPath id="${id[i]}"><path d="${q.d}"/></clipPath><g clip-path="url(#${id[i]})">${k}</g><path d="${q.d}" fill="none" stroke="#23446a" stroke-width="1.5" stroke-linejoin="round"/>`
      }
      const veBo = BO.map(hoaTiet)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, hop(-20, -20, 1044, 1044, 0, '#f3e6c6') + gach(886, '#d9c394', '#b99d66')))
        let o = ''
        const M0 = m.maTran(p), S0 = m.s
        BO.forEach((q, i) => {
          const u = muot((ta - q.t + 0.38) / 0.38), [cx, cy] = q.c, bong = (1 - u) * 12 * S(ta * 3.2 + i * 1.7)
          const treo = [S0 * 1.06, 0, 0, S0 * 1.06, q.treo[0] - S0 * 1.06 * cx, q.treo[1] - S0 * 1.06 * cy + bong]
          const tr = treo.map((v, j) => tron(v, M0[j], u)); tr[5] -= 90 * S(u * PI)
          let them = ''
          if (u < 0.05) {
            const [ex, ey] = { mu: [0, -104], ao: [0, -23], quan: [0, -10], giay: [0, 3] }[q.ten], dx = q.ten === 'giay' ? 16 : 8
            them = mat2(ex, ey, dx, 5.6, { gx: q.treo[0] < 512 ? 0.8 : -0.8, gy: q.treo[1] < 500 ? 0.6 : -0.6, kieu: chop(ta, i * 0.7) })
          }
          o += `<g transform="${matrix(tr)}">${veBo[i]}${them}</g>`
          if (u < 1) return
          o += toe(...m.raSan(p, q.c), (ta - q.t) / 0.4, { n: 10, r: 110, d: 60, w: 13, mau: '#f2b632' })
        })
        // Cả bộ nháy sáng cùng lúc.
        if (ta > 4.3 && ta < 4.85 && (ta - 4.3) % 0.28 < 0.17) o += `<g transform="${matrix(M0)}">${BO.map((q) => `<path d="${q.d}" fill="#fff7b0" opacity=".75" stroke="#f2b632" stroke-width="4"/>`).join('')}</g>`
        for (const [a, b, r] of [[-52, -112, 14], [56, -40, 12], [-58, -12, 10], [40, -124, 9]]) { const w = xung(ta, 4.35, 5.1); if (w > 0.05) o += ngoiSao(...m.raSan(p, [a, b]), r * m.s * w) }
        // Khung đỏ nét đứt ôm trọn cả người.
        const kh = muot((ta - 4.35) / 0.25)
        if (kh > 0.01) o += mo(kh, `<path d="${hopTron(212, 336, 812, 946, 40)}" fill="none" stroke="${M.son}" stroke-width="${ta < 5.3 && (ta - 4.35) % 0.32 < 0.2 ? 22 : 14}" stroke-dasharray="44 30" stroke-linecap="round"/>`)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 值: định giá bình cổ, con số tăng vọt ================= */
  const BUI = [[-28, -100, 13], [8, -112, 9], [30, -88, 12], [-10, -92, 8], [-38, -36, 15], [4, -30, 12], [34, -40, 14], [-14, -14, 11], [22, -12, 10], [-42, -68, 11], [40, -66, 12], [-4, -46, 9]]
  const BUI_T = [1.95, 2.02, 2.1, 2.18, 2.4, 2.48, 2.56, 2.64, 2.72, 2.84, 2.96, 2.52]
  /* Đường khăn lau trên mặt bình: [giây, x, y] theo toạ độ bình. */
  const LAU = [[1.75, 40, -106], [2.2, -34, -100], [2.38, -40, -34], [2.72, 36, -30], [2.82, 42, -66], [3.0, 36, -74]]
  CANH.值 = {
    lon: 1, dat: 856, D: 8.4,
    vai: { binh: { ai: 'binhgomsach', x: 556, lon: 3.3 }, muc: { ai: 'muctinh', x: 864, y: 948, lon: 2.55, them: ['kinhbe', 'mieng 0 cuoi 3.2 o 3.8 hato 5.0 meo 8.4'] } },
    dien: [],
    sua(the, ta, vai) {
      const b = the.binh, p = the.muc
      const lau = khoang(ta, 1.6, 3.1, 0.18), kinh = khoang(ta, 3.12, 3.85, 0.15)
      if (lau > 0.01) anTay(p, 'T')
      if (kinh > 0.01) anTay(p, 'T')
      p.gx = -0.9; p.gy = ta > 3.8 ? -0.5 : 0
      p.rot -= 5 * lau; b.q += 0.012 * S(ta * 20) * lau
      if (ta > 3.8 && ta < 5) p.mat = 'tron'
      const run = muot((ta - 5.0) / 0.3); if (run > 0.01) { p.dx += 1.3 * S(ta * 44) * run; p.rot += 1.6 * S(ta * 37) * run; p.tay.T = phaTay(p.tay.T, { c: [-14, -30], k: 1.3 }, run); p.tay.P = phaTay(p.tay.P, { c: [14, -30], k: 1.3 }, run); p.mat = 'tron' }
      // Bình vênh mặt.
      const venh = muot((ta - 4.9) / 0.4); if (venh > 0.01) { b.rot -= 8 * venh; b.q -= 0.045 * venh; b.dy -= 3 * venh }
      b.gx = ta < 1.6 ? 0.6 : ta < 3.8 ? 0.9 : ta < 4.9 ? -0.9 : 0.4; b.gy = ta > 4.9 ? -0.5 : 0
      b.mat = ta < 1.75 ? 'cham' : ta < 3.0 ? (lau > 0.5 ? 'vui' : null) : ta > 4.9 ? 'vui' : null
    },
    dung(x) {
      const sau = lop(x, x.sau), bm = x.vai.binh.m, m = x.vai.muc.m, ve = lop(x), khan = tua(x), tren = lop(x), cam = tua(x), kinh = lop(x)
      const hoa = el(bm.gAo, 'g')
      const vanHoa = hop(-70, -100, 70, -88, 0, '#2f5784') + vach('M-60-94H60', '#fff6e0', 3) + hop(-70, -30, 70, -12, 0, '#2f5784') + vach(Array.from({ length: 10 }, (_, i) => `M${-58 + i * 12}-17V-25H${-50 + i * 12}V-21H${-54 + i * 12}`).join(''), '#fff6e0', 2.4)
        + [[-36, -50], [36, -50], [0, -42]].map(([X, Y]) => [0, 72, 144, 216, 288].map((a) => E(f(X + C(rad(a - 90)) * 7), f(Y + S(rad(a - 90)) * 7), 4.6, 4.6, '#fff6e0', 'stroke="#2f5784" stroke-width="1.6"')).join('') + cham(X, Y, 3.6, '#dda033')).join('')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.binh
        let s = hop(-20, -20, 1044, 1044, 0, '#e4d8ee') + gach(952, '#c9b08a', '#a8895f')
        // Bệ bày.
        s += hop(372, 856, 740, 956, 10, '#8a3f3a', VN) + hop(354, 848, 758, 882, 10, '#a85248', VN)
        sau(mo(h, s))
        const sach = BUI.map(([a, c, r], i) => { const o = 1 - muot((ta - BUI_T[i]) / 0.22); return o < 0.02 ? '' : `<g opacity="${r2(o * 0.95)}">${E(a, c, r, r * 0.66, '#77705c')}${cham(a + r * 0.8, c + r * 0.3, r * 0.32, '#8c8570')}</g>` }).join('')
        sua1(hoa, vanHoa + sach)
        let o = ''
        // Bảng giá bên trái: số càng to bảng càng giãn.
        const buoc = ta < 3.8 ? 0 : ta < 4.2 ? 1 : 2, chu = ['10', '1000', '100000'][buoc]
        const rong = tron(tron(178, 250, nay((ta - 3.8) / 0.3)), 318, nay((ta - 4.2) / 0.3)), nhay = ta > 3.8 && ta < 4.9 && (ta - 3.8) % 0.3 < 0.19
        o += hop(172, 620, 200, 956, 6, '#8a5a34', VN) + hop(186 - rong / 2, 486, 186 + rong / 2, 636, 26, nhay ? M.son : '#fffaf0', `stroke="${M.son}" stroke-width="14"`)
        o += G(186, 562, 0, 1 + 0.1 * (xung(ta, 3.8, 4.1) + xung(ta, 4.2, 4.55)), so(0, 0, chu, [96, 78, 56][buoc], nhay ? M.trang : M.muc))
        o += cham(186, 480, 38, '#f2b632', `stroke="#a8751a" stroke-width="8"`) + cham(186, 480, 19, '#ffd75a')
        // Xu bắn ra.
        for (let i = 0; i < 12; i++) { const u = (ta - 4.2 - i * 0.04) / 0.8; if (u <= 0 || u >= 1) continue; const a = -PI * (0.12 + 0.76 * ((i * 0.37) % 1)); o += cham(f(180 + C(a) * (150 + 140 * u)), f(520 + S(a) * (80 + 300 * u) + 330 * u * u), 22, '#f2b632', 'stroke="#a8751a" stroke-width="6"') }
        o += toe(180, 560, (ta - 4.2) / 0.5, { n: 14, r: 190, d: 60, w: 15, mau: '#f2b632' })
        for (const [a, b1, r, t0] of [[386, 430, 34, 3.0], [724, 480, 28, 3.12], [700, 760, 24, 3.05], [410, 700, 22, 5.2], [720, 420, 30, 5.6]]) o += ngoiSao(a, b1, r * xung(ta, t0, t0 + 0.7))
        ve(mo(h, o))
        // Tua lau bình.
        let k = 0; while (k < LAU.length - 2 && ta > LAU[k + 1][0]) k++
        const [t0, a0, b0] = LAU[k], [t1, a1, b1] = LAU[k + 1], w = muot((ta - t0) / (t1 - t0))
        const [wx, wy] = bm.raSan(b, [tron(a0, a1, w) + 4 * S(ta * 30), tron(b0, b1, w)])
        const lau = khoang(ta, 1.6, 3.1, 0.18) * h
        khan(m, p, 'T', [wx, wy], lau, 0, -27)
        tren(lau < 0.9 ? '' : G(wx, wy, 12 * S(ta * 30), 1, mien('M-44-26Q0-38 42-24Q50 4 36 30Q0 42-38 28Q-52 0-44-26Z', '#5ab4c4', `stroke="${GIAY}" stroke-width="7"`) + vach('M-20-6q22 10 42 0', '#3b8292', 6)))
        // Kính lúp: con mắt trong kính to đùng.
        const z = khoang(ta, 3.12, 3.85, 0.15) * h, [ex, ey] = m.raSan(p, [-13, -52])
        const kx = tron(ex - 190, ex - 40, muot((ta - 3.15) / 0.25)), ky = tron(ey + 60, ey + 6, muot((ta - 3.15) / 0.25))
        cam(m, p, 'T', [kx - 50, ky + 82], z, -40, -26)
        kinh(z < 0.6 ? '' : vach(`M${f(kx - 50)} ${f(ky + 82)}L${f(kx - 38)} ${f(ky + 62)}`, '#8a5a34', 28) + cham(f(kx), f(ky), 74, '#dff2f8', `stroke="${GIAY}" stroke-width="26"`) + cham(f(kx), f(ky), 74, 'none', 'stroke="#8a5a34" stroke-width="15"')
          + cham(f(kx), f(ky), 49, M.trang, `stroke="${M.muc}" stroke-width="7"`) + cham(f(kx - 12), f(ky), 29, M.muc) + cham(f(kx - 22), f(ky - 11), 10, M.trang) + vach(`M${f(kx + 26)} ${f(ky - 58)}q26 14 34 40`, M.trang, 9))
      }
    },
  }

  /* ================= 价: quầy thu ngân, nhãn giá bật sáng ================= */
  const HANG_T = [1.0, 2.2, 3.4, 4.6], TIA_X = 794
  const HANG = [
    { gia: '5', cao: 126, ve: mien('M0-118C24-138 74-118 68-66C60-16 24 4 0-8C-24 4-60-16-68-66C-74-118-24-138 0-118Z', '#d93a2e', `stroke="${GIAY}" stroke-width="8"`) + vach('M0-116q0-22 14-32', '#7d4f28', 11) + mien('M12-132q26-20 42-4q-22 18-42 4z', '#5b8a4c') + E(-38, -86, 12, 20, '#f07a6a') },
    { gia: '12', cao: 160, ve: mien('M-52 0V-112L-30-150H30L52-112V0Z', '#fbfdff', `stroke="${GIAY}" stroke-width="8" stroke-linejoin="round"`) + vach('M-52 0V-112L-30-150H30L52-112V0ZM-52-112H52', '#7fa9c9', 6) + hop(-30, -163, 30, -149, 3, '#5a8fb8') + hop(-52, -84, 52, -26, 0, '#6fb0e0') + mien('M0-76C14-60 20-52 20-46A20 20 0 0 1-20-46C-20-52-14-60 0-76Z', M.trang) },
    { gia: '8', cao: 110, ve: mien('M-88 0C-96-30-98-62-80-70C-88-112-30-122-14-90C0-116 62-112 62-74C90-80 98-30 88 0Z', '#d99a4e', `stroke="${GIAY}" stroke-width="8" stroke-linejoin="round"`) + vach('M-56-82q14 18 10 38M-4-88q14 18 10 38M46-78q12 14 10 32', '#f4d59a', 13) },
    { gia: '30', cao: 144, ve: E(0, -72, 92, 72, '#3f7d3a', `stroke="${GIAY}" stroke-width="8"`) + vach('M-52-126Q-78-72-52-18M-12-140Q-28-72-12-4M32-136Q52-72 32-8M68-118Q92-72 68-26', '#8fc46a', 13) },
  ]
  CANH.价 = {
    lon: 1, dat: 664, D: 8,
    vai: { muc: { ai: 'muctinh', x: 404, lon: 2.85, them: ['aomau ngoc', 'mieng 0 cuoi 1.0 o 1.3 cuoi 2.2 o 2.5 cuoi 3.4 o 3.7 cuoi 4.6 o 4.9 cuoi 5.4 cuoito 8'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, t = Math.min(ta, 4.65)
      // Mắt theo món đang tới máy quét.
      const i = HANG_T.findIndex((v) => t < v + 0.3)
      if (ta < 5.2) { const X = TIA_X + 190 * (HANG_T[i < 0 ? 3 : i] - t); p.gx = Math.max(-1, Math.min(1, (X - 404) / 300)); p.gy = 0.8; p.rot += 4 * p.gx } else { p.gx = 0; p.gy = 0 }
      for (const v of HANG_T) p.q += 0.06 * rung(ta, v, 22, 8)
      if (ta > 5.4) p.mat = ta > 6.4 ? 'vui' : null
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), t = Math.min(ta, 4.65), di = 190 * t
        let s = hop(-20, -20, 1044, 1044, 0, '#dcebe4')
        for (let i = 0; i < 3; i++) s += hop(60 + i * 330, 150, 300 + i * 330, 172, 6, '#b9d2c8')
        sau(mo(h, s))
        // Quầy sau che thân dưới của mực, băng chuyền, mặt quầy.
        let o = hop(-20, 596, 1044, 708, 0, '#a8703c') + vach('M-20 598H1044', '#8a5a34', 14) + hop(-20, 696, 1044, 796, 0, '#565b60')
        for (let i = 0; i < 15; i++) { const X = ((((i * 80 - di) % 1200) + 1200) % 1200) - 80; o += vach(`M${f(X)} 704L${f(X - 22)} 788`, '#73797f', 12) }
        o += hop(-20, 792, 1044, 1044, 0, '#c48f56') + vach('M-20 794H1044', '#e8eef0', 13)
        // Máy quét.
        const bip = HANG_T.reduce((v, q) => v + xung(ta, q, q + 0.32), 0)
        o += hop(TIA_X + 56, 468, TIA_X + 90, 700, 8, '#6f7a82', VN) + hop(TIA_X - 50, 446, TIA_X + 96, 512, 16, '#8f9aa2', VN) + cham(TIA_X + 66, 479, 10, bip > 0.1 ? '#5fe07a' : '#3c4a50') + hop(TIA_X - 30, 506, TIA_X + 30, 522, 4, M.son)
        const tia = vach(`M${TIA_X} 524V786`, M.son, f(10 + 22 * bip)) + vach(`M${TIA_X} 524V786`, '#ffb0a6', f(3 + 6 * bip))
        // Món hàng và nhãn giá.
        let mon = '', nhan = ''
        HANG.forEach((q, i) => {
          const X = TIA_X + 190 * (HANG_T[i] - t); if (X > 1140) return
          const sang = ta > HANG_T[i], nh = 1 + 0.2 * xung(ta, HANG_T[i], HANG_T[i] + 0.35)
          mon += G(X, 762, 0, 1, q.ve)
          const nhin = ta > 5.4, kieu = sang && ta < HANG_T[i] + 0.4 ? 'vui' : chop(ta, i * 0.6)
          nhan += G(X, 870, nhin ? 0 : 2 * S(ta * 6 + i), nh, vach('M0-62V-96', '#8a7a66', 6) + mien(hopTron(-84, -66, 84, 70, 20), sang ? '#ffe9a0' : '#fffaf0', `stroke="${sang ? M.son : '#b9ab93'}" stroke-width="10" stroke-linejoin="round"`)
            + mat2(0, -34, 25, 16, { gx: nhin ? 0 : X > TIA_X ? -0.8 : 0.8, gy: nhin ? 0 : -0.3, kieu }) + (sang ? so(0, 26, q.gia, 76, M.son) : vach('M-30 30H30', '#d6ccb4', 10)))
        })
        o += mon + mo(0.82 * (1 - muot((ta - 5.0) / 0.3)), tia) + nhan
        for (const q of HANG_T) o += toe(TIA_X, 640, (ta - q) / 0.4, { n: 10, r: 80, d: 60, w: 12, mau: M.son })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 费: trạm thu phí, nộp xu mới được qua ================= */
  const TRUC = [736, 648]
  CANH.费 = {
    lon: 1, dat: 858, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 140, lon: 2.3, them: ['mieng 0 cuoi 1.4 ngang 1.8 cuoi 2.4 cuoito 4.9 ha 5.2 meo 8.2'] }, xe: { ai: 'xemui', x: 130, lon: 2.3 }, muc2: { ai: 'muctinh', x: -600, lon: 1.9, rieng: 1, them: ['aomau nghe', 'mieng 0 cuoi 5.6 o 6.4 ngang 8.2'] }, xe2: { ai: 'xemui', x: -600, lon: 2.3, rieng: 1, mau: '#3f7fb4' } },
    dien: [],
    sua(the, ta, vai) {
      const ngoi = (tm, tx, X, nhun) => {
        const xe = the[tx], xm = vai[tx].m; xm.x = X; xm.y = 858; xe.q += nhun; xe.dat = 1
        const [a, b] = xm.raSan(xe, [-1, -25]), m = vai[tm].m, p = the[tm]; m.x = a; m.y = b; p.rot += xe.rot; p.dat = 0
      }
      const toiNoi = 1 - (1 - kep((ta - 0.45) / 0.95)) ** 2, qua = kep((ta - 3.4) / 1.3) ** 1.7
      const X1 = tron(tron(130, 214, toiNoi), 842, qua)
      the.xe.rot += 3.5 * rung(ta, 1.4, 16, 6) - 2.4 * xung(ta, 3.4, 3.8)
      ngoi('muc', 'xe', X1, 0.05 * rung(ta, 1.4, 18, 5) + 0.01 * S(ta * 30) * (ta < 4.7 ? 1 : 0.4))
      const p = the.muc; p.gx = 0.9; p.gy = -0.2
      const giu = khoang(ta, 1.7, 2.55, 0.15); if (giu > 0.01) anTay(p, 'P')
      if (ta > 2.5 && ta < 3.4) p.mat = 'vui'
      if (ta > 5.0) { p.gx = -0.6; p.gy = 0.8; p.q += 0.04 * muot((ta - 5.1) / 0.3) }
      const u = 1 - (1 - kep((ta - 4.85) / 0.85)) ** 2, co = ta > 4.8 ? 1 : 0
      the.xe2.hien = co; the.muc2.hien = co
      the.xe2.rot += 3.5 * rung(ta, 5.7, 16, 6)
      ngoi('muc2', 'xe2', tron(-260, 214, u), 0.05 * rung(ta, 5.7, 18, 5))
      the.muc2.gx = 0.9; if (ta > 5.75) { the.muc2.mat = 'tron'; the.muc2.gy = -0.3 }
    },
    dung(x) {
      const sau = lop(x, x.sau), chan = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      const nem = tua(x), banhL = ['xe', 'xe2'].map((k) => [k, x.vai[k].m.mon.find((q) => q.song)])
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        for (const [k, q] of banhL) q.tt = { lan: ((x.vai[k].m.x + 260) / (18 * x.vai[k].m.s)) * (180 / PI) * 1 }
        let s = hop(-20, -20, 1044, 1044, 0, '#cfe6f2') + hop(-20, 790, 1044, 1044, 0, '#8f9498') + vach('M-20 794H1044', '#c9cdd0', 12)
        for (let i = 0; i < 6; i++) s += hop(i * 200 - 10, 940, i * 200 + 100, 962, 6, '#e8eaec')
        // Chòi thu phí có khe xu và đèn.
        const xanh = ta > 2.5 && ta < 5.55
        s += hop(806, 372, 1010, 792, 14, '#e8c25a', VN) + mien('M782 384L908 300L1034 384Z', '#c0503f', VN) + hop(836, 410, 980, 520, 14, '#9fd3e8', VN) + vach('M856 500L920 430', M.trang, 12)
        s += hop(830, 548, 920, 636, 12, '#8a5a34', VN) + hop(866, 562, 884, 622, 7, '#2a211a')
        s += cham(962, 590, 30, xanh ? '#48c05a' : '#e0392e', `stroke="${GIAY}" stroke-width="9"`) + (xung(ta, 2.45, 2.9) + xung(ta, 5.55, 6) > 0.05 ? cham(962, 590, f(30 + 24 * (xung(ta, 2.45, 2.9) + xung(ta, 5.55, 6))), 'none', `stroke="${xanh ? '#48c05a' : '#e0392e'}" stroke-width="9"`) : '')
        s += hop(716, 620, 758, 796, 8, '#6f7a82', VN)
        sau(mo(h, s))
        // Thanh chắn sọc đỏ trắng có mắt.
        const nang = muot((ta - 2.75) / 0.5) * (1 - kep((ta - 5.45) / 0.22) ** 2)
        const goc1 = 84 * nang + 7 * S(ta * 16) * khoang(ta, 0.6, 1.5, 0.15) - 7 * Math.abs(rung(ta, 5.67, 18, 6))
        let t = hop(-322, -27, 14, 27, 24, M.trang, `stroke="${GIAY}" stroke-width="9"`)
        for (let i = 0; i < 4; i++) t += mien(`M${-300 + i * 56} -25h28l-24 50h-28z`, M.son)
        const lac = khoang(ta, 0.6, 1.5, 0.15)
        t += `<g transform="translate(-62 0) rotate(${f(-goc1)})">` + hop(-56, -30, 56, 30, 24, M.trang) + mat2(0, -4, 24, 17, { gx: lac > 0.5 ? S(ta * 16) : -0.8, gy: ta > 2.75 && ta < 5.4 ? 0.6 : 0, kieu: ta > 2.75 && ta < 3.4 ? 'vui' : chop(ta, 0.8) }) + vach(lac > 0.3 ? 'M-10 22h20' : 'M-11 19q11 8 22 0', M.muc, 6) + '</g>'
        chan(mo(h, G(TRUC[0], TRUC[1], goc1, 1, t) + cham(TRUC[0], TRUC[1], 22, '#4b535a', `stroke="${GIAY}" stroke-width="7"`)))
        let o = ''
        // Túi tiền của mực: nộp xong thì xẹp đi.
        const xep = muot((ta - 5.05) / 0.45), [tx, ty] = x.vai.xe.m.raSan(the.xe, [-27, -33])
        o += `<g transform="translate(${f(tx)} ${f(ty)}) scale(${r2(0.82 * (1 + 0.1 * xep))} ${r2(0.82 * (1 - 0.36 * xep))})">` + mien('M-16-52L-28-72Q0-62 28-72L16-52C56-30 62 36 30 46Q0 54-30 46C-62 36-56-30-16-52Z', '#c48f56', `stroke="${GIAY}" stroke-width="8" stroke-linejoin="round"`) + vach('M-20-52H20', '#7d4f28', 10) + cham(0, 4, 23, '#f2b632', 'stroke="#a8751a" stroke-width="6"') + cham(0, 4, 10, '#ffd75a') + (xep > 0.5 ? vach('M-36-6q14 10 6 26M36-8q-14 12-4 26', '#8a5a34', 6) : '') + '</g>'
        // Đồng xu to: chìa ra rồi bay vào khe.
        const c0 = m.raSan(p, [52, -94]), bay = kep((ta - 2.1) / 0.36), ra = muot((ta - 1.75) / 0.25)
        const xu = bay > 0 ? [tron(c0[0], 875, bay), tron(c0[1], 592, bay) - 200 * S(bay * PI)] : [tron(tx, c0[0], ra), tron(ty, c0[1], ra)]
        if (ta > 1.75 && ta < 2.46) o += G(xu[0], xu[1], 0, 1, `<g transform="scale(${r2(bay > 0.85 ? tron(1, 0.2, (bay - 0.85) / 0.15) : 1)} 1)">` + cham(0, 0, 44, '#f2b632', 'stroke="#a8751a" stroke-width="9"') + cham(0, 0, 27, '#ffd75a', 'stroke="#d0992a" stroke-width="6"') + '</g>')
        o += toe(875, 592, (ta - 2.45) / 0.45, { n: 10, r: 52, d: 66, w: 13, mau: '#f2b632' })
        // Phanh và vệt bụi.
        for (const [t0, X] of [[1.3, 46], [5.55, 30], [3.55, 60]]) { const u = (ta - t0) / 0.5; if (u > 0 && u < 1) for (let j = 0; j < 4; j++) o += cham(f(X - 40 * u - j * 24), f(852 - 14 * j % 3 - 30 * u), f(12 + 22 * u - j * 2), M.trang, `opacity="${r2(1 - u)}"`) }
        ve(mo(h, o))
        const z = khoang(ta, 1.7, 2.55, 0.15) * h
        nem(m, p, 'P', bay > 0 ? m.raSan(p, [56, -90]) : xu, z, -2, -28)
      }
    },
  }
}
