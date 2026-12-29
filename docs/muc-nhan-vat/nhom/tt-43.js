/* CHỮ TRỪU TƯỢNG · 43. Mong muốn, ý chí, suy xét   (giao-viec-19.md)
   Mẻ 4: 要 愿 希 求 许 让 使 令 能. Hàm nhỏ ở đầu chép từ tt-42c.js. */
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


  /* ---------- Hàm chép từ mẻ trước ---------- */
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
  const gach = (y, mau, vien) => hop(-20, y, 1044, 1044, 0, mau) + net(`M-20 ${y}H1044`, vien, 8)

  /* ---------- Hàm riêng của mẻ 4 ---------- */
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const toiCho = (p, m, X, Y) => { p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s }
  /** Cho một nhân vật quay mình: p.lat lật trái phải, p.hep bóp ngang (nhìn nghiêng). Chỉ bọc đúng con ấy. */
  const quayDuoc = (m) => { if (m.quay) return; m.quay = 1; const g = m.maTran.bind(m); m.maTran = (q) => { const r = g(q), k = (q.lat ? -1 : 1) * (q.hep ?? 1); if (k !== 1) { r[0] *= k; r[1] *= k } return r } }
  const bong = (X, Y, r, mau = '#000', a = 0.2) => (r < 2 ? '' : `<ellipse cx="${f(X)}" cy="${f(Y + 2)}" rx="${f(r)}" ry="${f(r * 0.16)}" fill="${mau}" opacity="${a}"/>`)
  /** Chỗ con mắt trên sân; s = -1 bên trái màn hình, 1 bên phải. */
  const choMat = (m, p, s) => m.raSan(p, [s * m.d.mat.x + p.gx * 6.8, m.d.mat.y + p.gy * 6.4])
  /** Che một mắt bằng mí nhắm. */
  const nhayMat = (m, p, s) => { const [x, y] = choMat(m, p, s), r = 10.5 * m.s; return cham(f(x), f(y), f(r), 'var(--muc)') + vach(`M${f(x - r * 0.7)} ${f(y + r * 0.15)}Q${f(x)} ${f(y - r * 0.6)} ${f(x + r * 0.7)} ${f(y + r * 0.15)}`, '#fffdf6', f(r * 0.28)) }
  const tim = (x, y, k, mau = '#e2486a') => (k <= 0.02 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0 34C-52 0-44-40-22-40C-8-40 0-28 0-20C0-28 8-40 22-40C44-40 52 0 0 34Z" fill="${mau}" stroke="#fffdf6" stroke-width="7"/>`)
  const tichXanh = (x, y, k) => G(x, y, 0, k, cham(0, 0, 92, '#2fa85a', `stroke="#fffdf6" stroke-width="12"`) + net('M-46 4L-14 36L48-30', '#fffdf6', 28))
  const bongNghi = (x, y, w, h, k, ruot, [dx, dy]) => (k <= 0.01 ? '' : cham(f(x + dx * 0.95), f(y + dy * 0.95), f(14 * k), '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + cham(f(x + dx * 0.72), f(y + dy * 0.72), f(23 * k), '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + G(x, y, 0, k, mien(hopTron(-w / 2, -h / 2, w / 2, h / 2, Math.min(w, h) * 0.42), '#fffdf6', `stroke="${M.muc}" stroke-width="9"`) + ruot))
  const muiTen = (d, mau = M.son, w = 26) => `<path d="${d}" fill="none" stroke="#fffdf6" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`

  /** Hai tua chắp trước ngực: mỗi tua phình về phía mình, hai chót chạm nhau ở (0, y). */
  const chapTua = (x) => {
    const g = el(x.truoc, 'g'), w = rongTay(4, 2.6, 1.6), T = [-1, 1].map((s) => ({ s, v: el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d: el(g, 'path', { fill: 'var(--muc)' }) }))
    return (m, p, z, y = -22) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return; g.style.opacity = r2(MO)
      g.setAttribute('transform', matrix(m.maTran(p)))
      for (const { s, v, d } of T) { const A = [21 * s, -32], c = [tron(34 * s, 2.6 * s, z), tron(-16, y, z)], B = [34 * s, -9]; d.setAttribute('d', khucTua(A, B, c, w)); v.setAttribute('d', khucTua(A, B, c, w, 0.22, 1)) }
    }
  }

  /* ================= 要: muốn con robot trong tủ kính ================= */
  const Y_K = 520, Y_RK = 1.02, Y_RX = 776, Y_SAN = 896
  const yRobot = () => {
    const R = (p, x, y, g = 0, o = {}) => `<g transform="translate(${x} ${y}) rotate(${g})">${DO_CANH.roBot(p, o)}</g>`
    return `<g transform="translate(${Y_RX} ${Y_SAN - 62}) scale(${Y_RK})">${R('chanT', -52, -150)}${R('chanP', 52, -150)}${R('than', 0, -246)}${R('tayT', -124, -304, 7)}${R('tayP', 124, -304, -7)}${R('dau', 0, -438)}</g>`
  }
  CANH.要 = {
    lon: 1, dat: Y_SAN, D: 8.2,
    vai: { muc: { ai: 'mucbe', x: 456, lon: 3.6, them: ['mieng 0 ha 0.5 cuoito 2.0 ha 2.7 khoc 5.0 o 6.2 khoc 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      const dam = khoang(ta, 2.75, 4.6, 0.15), nam = muot((ta - 4.9) / 0.45)
      p.gx = 0.9; p.gy = -0.3
      if (ta > 0.5 && ta < 1.85) p.mat = 'sao'
      p.q += 0.04 * rung(ta, 0.45, 16, 6)
      if (ta > 2.75 && ta < 4.7) { p.mat = 'chat'; p.dy -= 17 * Math.abs(S((ta - 2.75) * 9)) * dam; p.q += 0.08 * S((ta - 2.75) * 18) * dam; p.dx -= 9 * dam; p.rot += 3 * S(ta * 18) * dam }
      if (ta > 0.12 && ta < 2.75) anTay(p, 'P')
      if (ta > 2.7 && ta < 4.85) { anTay(p, 'P'); anTay(p, 'T') }
      if (nam > 0) {
        const lan = khoang(ta, 5.4, 7.9, 0.3)
        p.xoay = -90 * nam; p.dy += (16 - 20 * Math.abs(S(ta * 7)) * lan * 0.3) * nam; p.dx += (-13 + 6 * S(ta * 5) * lan) * nam
        p.chan = (i, c) => [c[0], c[1] - 9 * Math.max(0, S(ta * 13 + i * 2)) * lan]
        p.mat = 'chat'; p.gx = 0; p.gy = 0; if (ta > 6.3 && ta < 7.6) p.mat = 'tron'
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), tu = el(x.sau, 'g'), ray = lop(x, x.sau), Mm = x.vai.muc.m, kinh = lop(x), T = [tua(x), tua(x)], ve = lop(x)
      tu.innerHTML = hop(522, 190, 1010, Y_SAN, 14, '#a8703c', VN) + hop(548, 224, 1004, Y_SAN - 62, 4, '#cfe8ee') + hop(548, Y_SAN - 70, 1004, Y_SAN - 46, 0, '#7d4f28') + yRobot()
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f4e2c0') + hop(-20, Y_SAN, 1044, 1044, 0, '#c8a875') + net(`M-20 ${Y_SAN}H1044`, '#9c7c4c', 10)
        for (let i = 0; i < 6; i++) s += mien(`M${504 + i * 88} 100H${592 + i * 88}V176Q${548 + i * 88} 214 ${504 + i * 88} 176Z`, i % 2 ? '#fffdf6' : M.son)
        const nam = muot((ta - 4.9) / 0.45)
        s += bong(tron(456, 280, nam), Y_SAN, tron(120, 190, nam) * muot(ta / 0.5), '#5a3a1c', 0.25)
        sau(mo(h, s))
        tu.style.display = h > 0.01 ? '' : 'none'; tu.style.opacity = r2(h)
        // Vạch đỏ từ con bé sang robot, nằm sau nhân vật.
        const a = khoang(ta, 2.8, 4.65, 0.12)
        ray(a > 0 ? mo(a, `<path d="M390 490Q530 240 690 356" fill="none" stroke="${M.son}" stroke-width="20" stroke-linecap="round" stroke-dasharray="34 30" stroke-dashoffset="${f(-ta * 140)}"/>` + muiTen('M652 318L700 362L636 376', M.son, 20)) : '')
        // Tua chỉ rồi chìa ra đòi.
        const chi = muot((ta - 1.95) / 0.25) * (1 - muot((ta - 4.8) / 0.2)), doi = muot((ta - 2.75) / 0.2), lac = 30 * S(ta * 15) * doi
        const ap = muot((ta - 0.12) / 0.2) * (1 - muot((ta - 4.8) / 0.2))
        T[1](Mm, p, 'P', [tron(572, tron(640, 610, doi), chi), tron(596, tron(520, 500 + lac, doi), chi)], ap, 4, -30)
        T[0](Mm, p, 'P', [608, 690 - lac], chi * doi, -34, -20)
        // Kính, hơi thở mờ, má bẹp.
        let o = mo(0.7, net('M580 420L700 260M598 500L660 420M930 820L990 740', '#fffdf6', 18)) + net('M548 224V834M776 190V224', '#7d4f28', 12)
        const ep = khoang(ta, 0.15, 4.8, 0.2), [, my] = Mm.raSan(p, [30, -44])
        // Phần lấn qua mặt kính bị ép phẳng: che bằng đúng nền tủ, kẻ vệt tiếp xúc, má bẹp hồng.
        kinh(mo(h, ep > 0.5 && p.dx < 2 ? hop(556, 330, 604, Y_SAN - 70, 0, '#cfe8ee') + net(`M556 ${f(my - 120)}V${f(my + 130)}`, '#fffdf6', 16) : ''))
        if (ep > 0.01) o += mo(ep * (0.5 + 0.4 * Math.max(0, S(ta * 4.2))) * khoang(ta, 0.5, 2.6, 0.3), `<ellipse cx="604" cy="${f(my + 52)}" rx="${f(46 + 12 * S(ta * 4.2))}" ry="36" fill="#fffdf6"/>`) + G(532, my + 40, 0, ep, `<ellipse cx="0" cy="0" rx="17" ry="24" fill="#ee7f92"/>`)
        // Nước mắt bắn.
        if (ta > 2.85 && ta < 4.7) for (let i = 0; i < 6; i++) { const u = ((ta - 2.85) * 2.2 + i / 6) % 1, b = i % 2 ? 1 : -1, [ex, ey] = choMat(Mm, p, b); o += giot(ex + b * (40 + 130 * u), ey - 90 * u + 180 * u * u, 1.7 * (1 - u * 0.5)) }
        if (ta > 6.3 && ta < 7.6) o += nhayMat(Mm, p, -1)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 愿: chắp tua, nhắm mắt, ước ================= */
  const banh43 = () => [{ lop: 'than', thu: 0, goc: [0, -30], ve: E(0, -2, 76, 9, '#dfe8ee') + mien(hopTron(-60, -58, 60, 0, 14), '#f2c48a', `stroke="#fffdf6" stroke-width="3"`)
    + mien('M-60-44Q-60-60-46-58H46Q60-60 60-44C60-34 46-34 45-42C43-26 30-26 28-40C26-32 14-32 12-42C10-20-6-20-8-40C-10-32-22-32-24-42C-26-24-42-24-43-42C-46-34-60-34-60-44Z', '#f48fa8')
    + [-30, 0, 30].map((x_, i) => mien(`M${x_ - 5}-94h10v36h-10Z`, ['#4f87c4', '#f2b632', '#4f9a6a'][i], `stroke="#fffdf6" stroke-width="1.500"`) + net(`M${x_}-94v-7`, M.muc, 2)).join(''),
    song: (g, t) => { const e = g.lastChild?.tagName === 'g' ? g.lastChild : el(g, 'g'); sua1(e, mat2(0, -20, 15, 9, { gx: -0.8, gy: t > 1.6 && t < 4.6 ? -0.5 : 0, kieu: t > 4.9 && t < 5.5 ? 'vui' : t > 6 ? 'vui' : chop(t, 0.3) }) + vach('M-8-9Q0-2 8-9', M.muc, 2.6)) } }]
  NHAN_VAT.banh43 = vat('Bánh sinh nhật có ba nến', 122, 60, hopTron(-58, -58, 58, 0, 14), { x: 15, y: -20, to: 0 }, banh43, { mau: { mau: '#f2c48a' } })
  const V_TAT = 4.95
  CANH.愿 = {
    lon: 1, dat: 920, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 262, lon: 3.5, them: ['muchop', 'mieng 0 cuoi 1.6 cuoi 4.75 o 5.35 cuoi 5.8 cuoito 8.2'] }, banh: { ai: 'banh43', x: 706, y: 800, lon: 2.5 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc
      if (ta > 0.4 && ta < 1.6) { p.gx = 1; p.gy = 0.4; p.mat = 'sao' }
      else if (ta >= 1.6 && ta < 4.55) p.mat = 'vui'
      else if (ta >= 4.55 && ta < 5.4) { p.gx = 1; p.gy = 0.4; const u = khoang(ta, 4.75, 5.3, 0.15); p.rot += 13 * u; p.dx += 8 * u; p.q += 0.06 * u }
      else if (ta >= 5.4) { p.gx = 0.5; p.gy = -0.9; p.mat = ta > 6 ? 'sao' : null }
      p.q += -0.03 * khoang(ta, 4.45, 4.8, 0.2) + 0.012 * S(ta * 2.2) * khoang(ta, 1.7, 4.4, 0.3)
      if (ta > 1.5 && ta < 4.7) { anTay(p, 'T'); anTay(p, 'P') }
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, Mb = x.vai.banh.m, chapT = chapTua(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), lua = 1 - muot((ta - V_TAT) / 0.15), b = the.banh
        let s = nen(pha('#2e2640', '#4a3450', lua))
        if (lua > 0.02) s += mo(lua, `<ellipse cx="706" cy="${f(590 + 4 * S(ta * 9))}" rx="${f(290 + 8 * S(ta * 11))}" ry="270" fill="#7a5150"/>`)
        for (let i = 0; i < 9; i++) s += ngoiSao(70 + ((i * 263) % 900), 70 + ((i * 131) % 260), 10 + 5 * S(ta * 3 + i), '#8d80ab')
        s += hop(470, 814, 1044, 852, 10, '#a8703c') + hop(520, 850, 556, 1044, 4, '#6d431f') + hop(910, 850, 946, 1044, 4, '#6d431f') + hop(-20, 940, 1044, 1044, 0, '#2a2035')
        sau(mo(h, s))
        let o = ''
        // Ngọn nến.
        for (let i = 0; i < 3; i++) {
          const [nx, ny] = Mb.raSan(b, [-30 + i * 30, -101]), ng = 30 * khoang(ta, 4.8, 5.15, 0.1) + 6 * S(ta * 8 + i * 2)
          if (lua > 0.03) o += G(nx, ny, ng, lua * (1 + 0.1 * S(ta * 13 + i * 3)), mien('M0 2C-16 0-18-20-8-34C-3-42-1-48 0-58C10-44 18-30 16-16C14-4 8 2 0 2Z', '#ffa82e') + mien('M0 0C-8-2-8-14 0-28C8-14 8-2 0 0Z', '#fff0b8'))
          const v = (ta - V_TAT) / 1.6; if (v > 0 && v < 1) o += mo(1 - v, net(`M${f(nx)} ${f(ny - 4)}q${f(30 * v)}-${f(30 + 30 * v)} 0-${f(60 + 70 * v)}t${f(10 * v)}-${f(60 + 80 * v)}`, '#e8e2ee', 11))
        }
        // Chắp hai chót tua trước ngực, mỗi tua từ một bên.
        chapT(Mm, the.muc, muot((ta - 1.55) / 0.3) * (1 - muot((ta - 4.5) / 0.25)))
        // Gió thổi.
        const thoi = khoang(ta, 4.8, 5.25, 0.08)
        if (thoi > 0) { const [mx, my] = Mm.raSan(the.muc, [14, -38]); o += mo(thoi, [-40, 0, 40].map((d, i) => `<path d="M${f(mx + 20)} ${f(my + d * 0.3)}Q${f(mx + 130)} ${f(my + d * 1.4 - 30)} 620 ${f(560 + d)}" fill="none" stroke="#fffdf6" stroke-width="12" stroke-linecap="round" stroke-dasharray="70 40" stroke-dashoffset="${f(-ta * 700 + i * 30)}"/>`).join('')) }
        // Sao rơi vàng từ khói.
        for (let i = 0; i < 14; i++) { const u = (ta - 5.4 - (i % 7) * 0.14 - (i > 6 ? 0.5 : 0)) / 1.9; if (u > 0 && u < 1) o += ngoiSao(560 + ((i * 97) % 340) + 30 * S(u * 7 + i), 240 + 470 * u + ((i * 61) % 90), 44 * Math.min(1, u * 5, (1 - u) * 3) * (i % 3 ? 1 : 0.65), '#ffd23c') }
        // Bong bóng ước: cưỡi cá heo dưới cầu vồng.
        const k = nay((ta - 2.0) / 0.4) * (1 - muot((ta - 4.4) / 0.25))
        if (k > 0.01) {
          const nh = 14 * S(ta * 4)
          let r = ['#e0533f', '#f2b632', '#4f9a6a', '#4f87c4'].map((m, i) => net(`M${-228 + i * 30} 40C${-228 + i * 30}-${f(196 - i * 34)} ${228 - i * 30}-${f(196 - i * 34)} ${228 - i * 30} 40`, m, 29)).join('')
          r += `<g transform="translate(0 ${f(nh)}) rotate(${f(5 * S(ta * 4 + 1))})">${mien('M-170 60C-120-4-10-30 80 6C112 18 130 34 172 40C150 52 120 54 104 56C60 110-60 112-120 74L-164 112C-160 88-158 76-148 68L-190 40Z', '#4aa3d8', `stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"`)}${mien('M-110 72C-50 98 40 96 96 56C50 66-40 66-110 72Z', '#d8f0fa')}${mien('M-40-16Q-20-66 24-70Q10-46 14-8Z', '#3a86bb')}${cham(96, 30, 9, M.muc)}
            ${mien('M-34-24C-58-30-62-84-20-112L-8-134L6-112C48-84 40-30 18-22Z', M.muc, `stroke="#fffdf6" stroke-width="6"`)}${net('M-30-26q-20 8-24 28M-8-22q-4 14 4 30M16-24q18 10 22 26', M.muc, 13)}${vach('M-22-70q8-10 16 0M8-70q8-10 16 0', '#fffdf6', 6)}${vach('M-6-52q10 9 20 0', '#fffdf6', 6)}</g>`
          r += net('M-214 118q30-24 60 0t60 0t60 0t60 0t60 0t60 0', '#4aa3d8', 14) + tim(178, -80, 0.95 + 0.12 * S(ta * 8))
          o += bongNghi(678, 262, 540, 350, k, r, [-290, 220])
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 希: đốm sáng cuối hang ================= */
  const H_X = (t) => moc(t, [[0, 250], [3.6, 250], [6.2, 610]])
  CANH.希 = {
    lon: 1, dat: 892, D: 8.8,
    vai: { muc: { ai: 'muctinh', x: 250, lon: 3.3, them: ['mieng 0 bi 2.2 o 3.0 cuoi 5.4 cuoito 8.8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, guc = 1 - muot((ta - 2.9) / 0.5), di = ta > 3.6 && ta < 6.2
      toiCho(p, m, H_X(ta), 892 - (di ? 26 * Math.abs(S(ta * 8)) : 0)); p.dat = 0
      p.q += 0.2 * guc; p.rot += -9 * guc * (1 - muot((ta - 2.2) / 0.4)) + (di ? 4 * S(ta * 8) : 0)
      if (ta < 1.8) { p.gy = 1; p.gx = 0; p.nham = 0.62 }
      else if (ta < 2.2) { p.gx = 0.6; p.gy = 0.3 }
      else if (ta < 6.3) { p.gx = 1; p.gy = -0.4; if (ta > 5.2) p.mat = 'vui' }
      else { p.gx = 0; p.gy = 0; p.mat = 'vui'; p.q += -0.04 * khoang(ta, 6.4, 7.2, 0.25) }
      chanChay(p, ta * 2.6, di ? 1 : 0)
      p.q += -0.08 * xung(ta, 2.9, 3.4) + 0.08 * rung(ta, 3.35, 16, 6)
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), gan = muot((ta - 3.6) / 2.7), thay = muot((ta - 1.8) / 0.4), p = the.muc
        const R = tron(34, 470, gan * gan * 0.55 + gan * 0.45) * thay, X = tron(880, 640, gan), Y = tron(600, 560, gan)
        const dat = pha(pha('#14100e', '#6b4a30', gan), '#8a6440', muot((ta - 6) / 1)), vach_ = pha('#14100e', '#4a3022', gan)
        let s = nen(pha('#100d0c', '#2c1d17', gan))
        // Vách hang hiện dần khi lại gần.
        s += mien('M-20-20H1044V210Q930 150 860 230Q760 120 650 190Q560 90 430 170Q330 100 230 210Q120 130-20 260Z', vach_) + mien('M-20 250Q90 330 40 470Q150 560 70 700Q130 800-20 900Z', vach_) + hop(-20, 888, 1044, 1044, 0, dat) + mo(gan, net('M-20 890Q200 880 360 894T700 886T1044 892', pha('#2c1d17', '#c89456', gan), 10))
        if (thay > 0.01) {
          const nhap = 1 + 0.12 * S(ta * 7) * (1 - gan)
          const hinh = (k) => { const r = R * k; return `M${f(X - r)} ${f(Y + r * 0.75)}C${f(X - r * 1.12)} ${f(Y - r * 0.5)} ${f(X - r * 0.6)} ${f(Y - r * 1.15)} ${f(X)} ${f(Y - r * 1.1)}C${f(X + r * 0.7)} ${f(Y - r * 1.12)} ${f(X + r * 1.1)} ${f(Y - r * 0.4)} ${f(X + r)} ${f(Y + r * 0.75)}Q${f(X)} ${f(Y + r)} ${f(X - r)} ${f(Y + r * 0.75)}Z` }
          s += mien(hinh(1.28 * nhap), '#8a5a1c', 'opacity=".55"')
          const sang = pha('#ffd23c', '#bfe6f5', muot((gan - 0.35) / 0.45))
          s += `<clipPath id="hang43"><path d="${hinh(1)}"/></clipPath>` + mien(hinh(1), sang)
          const mo_ = muot((gan - 0.45) / 0.4)
          if (mo_ > 0.01) { let c = cham(f(X + R * 0.36), f(Y - R * 0.55), f(R * 0.19), '#ffd23c') + mien(`M${f(X - R * 1.2)} ${f(Y + R * 0.3)}Q${f(X - R * 0.4)} ${f(Y - R * 0.06)} ${f(X + R * 0.3)} ${f(Y + R * 0.3)}T${f(X + R * 1.3)} ${f(Y + R * 0.2)}V${f(Y + R * 1.3)}H${f(X - R * 1.2)}Z`, '#8fc56a'); s += mo(mo_, `<g clip-path="url(#hang43)">${c}</g>`) }
          s += vach(hinh(1), pha('#fff0b8', '#a8763c', gan), f(10 + 16 * gan))
          if (gan > 0.3) s += mo(gan, `<ellipse cx="${f(X - 60)}" cy="930" rx="${f(R * 0.9)}" ry="38" fill="#ffe59a" opacity=".45"/>`)
        }
        s += bong(H_X(ta), 892, 130 * muot(ta / 0.4), '#000', 0.4)
        sau(mo(h, s))
        let o = ''
        // Đốm phản chiếu trong mắt.
        const pc = khoang(ta, 2.15, 3.5, 0.15)
        if (pc > 0) for (const b of [-1, 1]) { const [ex, ey] = choMat(Mm, p, b); o += ngoiSao(ex + 9, ey - 9, 17 * pc * (1 + 0.2 * S(ta * 12)), '#ffd23c') }
        // Hoa đầu tiên.
        const no = nay((ta - 6.55) / 0.5)
        if (no > 0.01) o += net(`M872 952Q860 ${f(952 - 60 * no)} 874 ${f(952 - 118 * no)}`, '#4f8a3c', 13) + mien(`M866 914Q826 908 818 884Q852 880 866 914Z`, '#5ea24a') + G(874, 952 - 126 * no, 8 * S(ta * 3), no * 1.25, [0, 1, 2, 3, 4].map((i) => cham(f(34 * C(i * 1.2566 - PI / 2)), f(34 * S(i * 1.2566 - PI / 2)), 25, '#ee7f92', `stroke="#fffdf6" stroke-width="5"`)).join('') + cham(0, 0, 21, '#ffd23c'))
        for (let i = 0; i < 8; i++) { const u = (ta - 6.3 - i * 0.2) / 1.2; if (u > 0 && u < 1) o += ngoiSao(330 + ((i * 213) % 620), 250 + ((i * 101) % 300), 30 * S(u * PI), '#fff0a8') }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 求: chắp tua xin, mắt to long lanh ================= */
  const cX = (t) => moc(t, [[0, 236], [2.4, 236], [2.75, 280], [2.95, 280], [3.3, 330], [3.5, 330], [3.85, 382], [5.75, 382], [6.2, 236], [9, 236]])
  /** Miếng bánh to, mũi ở (0, 0); nua = -1 nửa trái, 1 nửa phải, 0 cả miếng. */
  const mieng43 = (nua = 0) => {
    const id = maId('mieng'), ve = mien('M0-104L112 52Q0 100-112 52Z', '#fff2d8', `stroke="#fffaf0" stroke-width="9" stroke-linejoin="round"`) + mien('M112 52Q0 100-112 52V88Q0 138 112 88Z', '#c9803c', `stroke="#c9803c" stroke-width="7" stroke-linejoin="round"`) + net('M-108 72Q0 118 108 72', '#f2b060', 11) + [[0, -16], [-44, 38], [44, 38]].map(([a, b]) => cham(a, b, 22, '#e0533f', `stroke="#a8322a" stroke-width="4"`) + cham(a - 7, b - 8, 5, '#fffdf6')).join('')
    return nua ? `<clipPath id="${id}"><path d="M0-140H${nua * 150}V160H0Z"/></clipPath><g clip-path="url(#${id})">${ve}</g>` + net('M0-92V112', '#c9803c', 7) : ve
  }
  const MIENG = [mieng43(-1), mieng43(1), mieng43(0)]
  CANH.求 = {
    lon: 1, dat: 912, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 236, lon: 3.3, them: ['mieng 0 cuoi 0.6 o 1.4 bi 4.8 cuoi 5.6 cuoito 8.2'] }, ban: { ai: 'muctinh', x: 778, lon: 3.4, them: ['aomau cam', 'mieng 0 cuoi 2.5 mep 4.1 o 4.8 hau 5.3 cuoi 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, xin = muot((ta - 1.4) / 0.3) * (1 - muot((ta - 5.15) / 0.3)), di = (ta > 2.4 && ta < 2.75) || (ta > 2.95 && ta < 3.3) || (ta > 3.5 && ta < 3.85) || (ta > 5.75 && ta < 6.2)
      toiCho(p, m, cX(ta), 912 - (di ? 12 * Math.abs(S(ta * 13)) : 0))
      p.q += 0.17 * xin; p.rot += 4 * S(ta * 8) * khoang(ta, 1.6, 4.7, 0.2); chanChay(p, ta * 3, di ? 1 : 0)
      if (ta < 1.4) { p.gx = 1; p.gy = 0.1; if (ta > 0.6) p.mat = 'tron' }
      else if (ta < 5.45) { p.gx = 0.75; p.gy = -0.45 }
      else { p.mat = 'vui'; p.q += 0.03 * S(ta * 6) }
      if (ta > 1.35) { anTay(p, 'P'); if (ta < 5.4) anTay(p, 'T') }
      const b = the.ban, ngo = muot((ta - 2.55) / 0.25) * (1 - muot((ta - 3.5) / 0.15)), he = muot((ta - 3.6) / 0.2)
      anTay(b, 'T')
      if (ta < 1.2) { b.mat = 'vui' }
      else if (ta < 2.55) { b.gx = -0.9; b.gy = 0.3 }
      else if (ta < 3.6) { b.gx = 1; b.gy = -0.3; b.rot += 8 * ngo; b.mat = 'vui' }
      else if (ta < 4.8) { b.gx = -he; b.gy = 0.3 }
      else if (ta < 5.35) { const u = khoang(ta, 4.8, 5.3, 0.2); b.q += 0.09 * u; b.gy = 0.9 * u; b.nham = u }
      else { b.gx = -0.8; if (ta > 5.8) b.mat = 'vui' }
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, Mb = x.vai.ban.m, banhSau = lop(x), tB = [tua(x)], banh = lop(x), chapT = chapTua(x), tA = [null, tua(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.ban
        sau(mo(h, nen('#f8e6c6') + hop(-20, 912, 1044, 1044, 0, '#c8a875') + net('M-20 912H1044', '#9c7c4c', 10) + bong(cX(ta), 912, 120 * muot(ta / 0.5), '#5a3a1c', 0.25) + bong(778, 912, 130 * muot(ta / 0.5), '#5a3a1c', 0.25) + hop(372, 190, 652, 400, 14, '#bfe3f2', `stroke="#c8993f" stroke-width="18"`) + net('M512 196V394M378 296H646', '#fffdf6', 12) + cham(590, 244, 30, '#f8d24a')))
        const tach = muot((ta - 5.0) / 0.25), dua = muot((ta - 5.45) / 0.3), vao = nay((ta - 0.3) / 0.35)
        const ax = cX(ta), Bx = 566, By = 738
        // Miếng bánh: cả miếng, tách đôi, nửa trái đưa sang.
        const L = [tron(Bx - 14 * tach, ax + 232, dua), By + 14 * dua], R = [Bx + 14 * tach + 20 * dua, By]
        banh(mo(h, ta < 5.0 ? G(Bx, By, -6 + 3 * S(ta * 3), vao, MIENG[2]) : G(R[0], R[1], 6 * tach, 1, MIENG[1]) + G(L[0], L[1], -10 * tach * (1 - dua), 1, MIENG[0])))
        tB[0](Mb, b, 'T', ta < 5.0 ? [Bx + 40, By + 66] : [R[0] + 34, R[1] + 70], vao, -6, -24)
        // Chắp hai chót tua; sau thì ôm nửa bánh.
        const om = muot((ta - 5.2) / 0.25)
        chapT(Mm, p, muot((ta - 1.4) / 0.3) * (1 - om))
        tA[1](Mm, p, 'P', [L[0] - 58, L[1] + 74], om, -6, -26)
        let o = ''
        // Mắt long lanh to gấp rưỡi.
        const to = nay((ta - 1.45) / 0.3) * (1 - muot((ta - 5.4) / 0.2))
        if (to > 0.05) for (const s of [-1, 1]) { const [ex, ey] = choMat(Mm, p, s), r = 8.6 * Mm.s * to, ru = 2 * S(ta * 19 + s); o += cham(f(ex + s * 5), f(ey), f(r), '#fffdf6') + cham(f(ex + s * 5 + 4), f(ey - 3), f(r * 0.76), M.muc) + cham(f(ex + s * 5 - r * 0.22 + ru), f(ey - r * 0.4), f(r * 0.27), '#fffdf6') + cham(f(ex + s * 5 + r * 0.38 - ru), f(ey + r * 0.3), f(r * 0.15), '#fffdf6')
          if (ta > 2.6) o += mien(`M${f(ex + s * 5 - r * 0.8)} ${f(ey + r * 0.95)}Q${f(ex + s * 5)} ${f(ey + r * (1.5 + 0.12 * S(ta * 9)))} ${f(ex + s * 5 + r * 0.8)} ${f(ey + r * 0.95)}Z`, '#7cc4ea', 'opacity=".9"') }
        if (ta > 3.0 && ta < 5.0) for (const s of [-1, 1]) { const u = (ta - 3.0 + (s + 1) * 0.3) % 0.9 / 0.9, [ex, ey] = choMat(Mm, p, s); o += giot(ex + s * (50 + 16 * u), ey + 10 + 90 * u, 1.3 * (1 - u * 0.5)) }
        // Bạn thở dài.
        const tho = (ta - 4.8) / 0.6
        if (tho > 0 && tho < 1) { const [mx, my] = Mb.raSan(b, [-22, -34]); o += mo(1 - tho, [[0, 0, 20], [-34, 8, 27], [-74, -2, 34]].map(([a, c, r]) => cham(f(mx + a * (0.4 + tho)), f(my + c), f(r * (0.5 + 0.5 * tho)), '#fffdf6', `stroke="#b9ab93" stroke-width="6"`)).join('')) }
        for (let i = 0; i < 7; i++) { const u = (ta - 5.8 - i * 0.22) / 1.3; if (u > 0 && u < 1) o += tim(cX(ta) + (i % 2 ? 1 : -1) * (80 + 40 * u) + 20 * S(u * 6 + i), 600 - 330 * u - (i % 3) * 30, 1.1 * Math.min(1, u * 4, (1 - u) * 3)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 许: mẹ gật, cổng mở, con được ra ================= */
  const CG = { x0: 640, x1: 908, y0: 420 }
  const con43 = (t) => {
    if (t < 4.0) return [178, 912]
    if (t < 4.7) return [moc(t, [[4.0, 178], [4.7, 700]]), 912]
    if (t < 5.6) { const u = muot((t - 4.7) / 0.8); return [tron(700, 790, u), tron(912, 930, u)] }
    return [moc(t, [[5.6, 790], [6.15, 790], [6.45, 812], [6.8, 790], [7.35, 790], [7.65, 812], [8.0, 790]]), 930]
  }
  CANH.许 = {
    lon: 1, dat: 912, D: 8.4,
    vai: { me: { ai: 'me', x: 452, lon: 3.15, them: ['mieng 0 cuoi 2.0 bi 3.0 cuoito 4.0 cuoi 8.4'] }, con: { ai: 'muctinh', x: 178, lon: 2.3, them: ['aomau cam', 'mieng 0 cuoi 0.5 o 1.7 cuoi 3.1 cuoito 8.4'] } },
    dien: [],
    sua(the, ta, vai) {
      const c = the.con, m = vai.con.m, [X, Y] = con43(ta), chay = ta > 4.0 && ta < 5.5
      toiCho(c, m, X, Y - (chay ? 30 * Math.abs(S(ta * 11)) : 0)); c.dat = 0
      chanChay(c, ta * 4, chay ? 1 : 0); if (chay) c.rot += 10
      if (ta < 0.5) { c.gx = 0.6 }
      else if (ta < 1.75) { c.gx = ta < 1.1 ? 1 : 0.9; c.gy = ta < 1.1 ? 0.1 : -0.9; anTay(c, 'P'); c.dy -= 9 * Math.abs(S((ta - 0.5) * 8)) }
      else if (ta < 3.0) { c.gx = 0.9; c.gy = -0.8; c.mat = 'tron' }
      else if (ta < 4.0) { c.mat = 'vui'; c.dy -= 36 * Math.abs(S((ta - 3.0) * 7)) * khoang(ta, 3.0, 3.9, 0.15) / m.s * 2 }
      else if (ta < 5.6) c.mat = 'vui'
      else { c.gx = 0.5; c.mat = 'vui'; for (const k of [6.3, 7.5]) { c.rot += 14 * xung(ta, k - 0.25, k + 0.25); c.dy -= 9 * xung(ta, k - 0.15, k + 0.3) } }
      const p = the.me
      if (ta < 0.6) p.gx = 0
      else if (ta < 2.0) { p.gx = -1; p.gy = 0.6; p.rot += -4 }
      else if (ta < 2.9) { p.gx = 0.5; p.gy = -0.9; p.rot += 5 * muot((ta - 2.0) / 0.3) }
      else if (ta < 4.0) { const g = xung(ta, 2.95, 3.35) + xung(ta, 3.35, 3.75); p.q += 0.11 * g; p.dy += 6 * g; p.mat = 'vui'; p.gx = -0.6 }
      else if (ta < 5.6) { p.gx = 1 }
      else { p.gx = 0.8; p.mat = 'vui'; anTay(p, 'P') }
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.me.m, Mc = x.vai.con.m, tC = tua(x), cong = lop(x), bongDa = lop(x), tM = tua(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), mo_ = muot((ta - 3.4) / 0.55), [X, Y] = con43(ta), ngoai = ta > 4.45
        // Bên ngoài: trời nắng, cỏ. Tường và khung cổng.
        let s = nen('#f4e2c0') + hop(CG.x0, -20, 1044, 912, 0, '#bfe6f5') + cham(930, 130, 66, '#ffd23c') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => net(`M${f(930 + 88 * C(i * PI / 4 + ta * 0.4))} ${f(130 + 88 * S(i * PI / 4 + ta * 0.4))}L${f(930 + 122 * C(i * PI / 4 + ta * 0.4))} ${f(130 + 122 * S(i * PI / 4 + ta * 0.4))}`, '#ffd23c', 12)).join('') + mien(`M${CG.x0} 760Q760 640 860 720Q960 640 1044 700V912H${CG.x0}Z`, '#8fc56a') + hop(CG.x0, 850, 1044, 912, 0, '#a9d588')
        s += hop(-20, 912, 1044, 1044, 0, '#c8a875') + hop(CG.x0, 912, 1044, 1044, 0, '#8fc56a') + net('M-20 912H1044', '#9c7c4c', 10)
        for (const [a, b] of [[700, 980], [880, 1000], [990, 950]]) s += net(`M${a - 14} ${b}l7-18l7 18l7-20l7 20`, '#5f9448', 7)
        // Cửa sổ trong nhà.
        s += hop(70, 250, 280, 430, 10, '#fffdf6', `stroke="#c8993f" stroke-width="16"`) + net('M175 258V422M78 340H272', '#c8993f', 8)
        sau(mo(h, s + bong(452, 912, 120 * muot(ta / 0.5), '#5a3a1c', 0.25) + bong(X, Y, 80 * muot(ta / 0.5), '#3a3a1c', 0.25)))
        // Cổng gỗ hai cánh, mở bằng cách quay quanh bản lề.
        const w = (CG.x1 - CG.x0) / 2, k = 1 - 0.84 * mo_
        const canh = () => [0, 1, 2].map((i) => hop(i * 45 + 2, CG.y0 + (i === 1 ? 0 : 14), i * 45 + 43, 904, 14, '#b8773d', `stroke="#7d4f28" stroke-width="5"`)).join('') + hop(0, 520, w, 556, 6, '#8a5a34') + hop(0, 780, w, 816, 6, '#8a5a34')
        const cg = `<g transform="translate(${CG.x0} 0) scale(${r2(k)} 1)">${canh()}${cham(w - 18, 670, 13, '#f2b632')}</g><g transform="translate(${CG.x1} 0) scale(${r2(-k)} 1)">${canh()}${cham(w - 18, 670, 13, '#f2b632')}</g>` + hop(CG.x0 - 36, 372, CG.x0, 912, 8, '#8a5a34') + hop(CG.x1, 372, CG.x1 + 36, 912, 8, '#8a5a34')
        // Con đã qua cổng thì cổng nằm sau con.
        const c = the.con
        cong(ngoai ? '' : mo(h, cg))
        if (ngoai) sau(mo(h, s + bong(452, 912, 120, '#5a3a1c', 0.25) + bong(X, Y, 80, '#3a3a1c', 0.25) + cg))
        // Quả bóng ngoài sân.
        const r = 52, da = (bx, by, g) => G(bx, by, g, 1, cham(0, 0, r, '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + mien('M0-20L19-6L12 17H-12L-19-6Z', M.muc) + net('M0-20V-50M19-6L48-16M12 17L30 42M-12 17L-30 42M-19-6L-48-16', M.muc, 7))
        let bx = 952, by = 872, g = 0
        for (const [t0, ben] of [[6.3, 1], [7.5, 1]]) { const u = kep((ta - t0) / 1.0); if (ta > t0) { by = 872 - 270 * S(PI * u) * (t0 < 7 ? 1 : 0.6); bx = 952 - (t0 < 7 ? 14 : 8) * S(PI * u); g = 360 * u } }
        bongDa(mo(h, da(bx, by, g)))
        tC(Mc, c, 'P', [300, 582], muot((ta - 0.55) / 0.25) * (1 - muot((ta - 1.6) / 0.2)), -30, -26)
        const vay = muot((ta - 5.7) / 0.3), [vx, vy] = Mm.raSan(the.me, [46 + 9 * S(ta * 9), -82])
        tM(Mm, the.me, 'P', [vx, vy], vay, -10, -36)
        let o = ''
        const b1 = nay((ta - 0.8) / 0.3) * (1 - muot((ta - 1.8) / 0.2))
        o += bongNghi(196, 470, 210, 180, b1, da(0, 0, 8 * S(ta * 5)), [0, 140])
        const b2 = nay((ta - 2.05) / 0.3) * (1 - muot((ta - 2.9) / 0.15))
        o += bongNghi(560, 230, 250, 150, b2, [0, 1, 2].map((i) => cham((i - 1) * 62, f(-16 * Math.max(0, S((ta - 2.1) * 9 - i * 1.1))), 19, M.muc)).join(''), [-90, 130])
        const tich = nay((ta - 3.0) / 0.35) * (1 - muot((ta - 4.85) / 0.25))
        if (tich > 0.01) o += tichXanh(452, 250, tich * (1 + 0.1 * xung(ta, 3.35, 3.7)))
        o += toe(452, 250, (ta - 3.05) / 0.45, { n: 10, r: 110, d: 60, w: 14, mau: '#2fa85a' })
        for (const t0 of [6.3, 7.5]) o += toe(900, 880, (ta - t0) / 0.3, { n: 7, r: 55, d: 45, w: 10, mau: '#f2b632' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 让: đứng dậy nhường ghế cho bà ================= */
  const N_X = (t) => moc(t, [[0, 532], [2.4, 532], [2.95, 210]])
  const bX = (t) => moc(t, [[0.6, 1190], [1.9, 838], [3.35, 838], [4.15, 540]])
  CANH.让 = {
    lon: 1, dat: 920, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 532, y: 856, lon: 3.1, them: ['mieng 0 cuoi 2.2 o 2.45 cuoito 3.4 cuoi 4.8 cuoito 8.2', 'maHong 5.0 8.2 #ee7f92'] }, ba: { ai: 'ba', x: 1190, y: 920, lon: 3.3, rieng: 1, them: ['mieng 0 cuoi 0.9 o 2.0 cuoi 4.2 cuoito 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, xoc = 9 * Math.abs(S(ta * 9)) * (khoang(ta, 1.0, 1.9, 0.1) + 0.12), dung_ = muot((ta - 2.4) / 0.35)
      toiCho(p, m, N_X(ta), tron(856, 920, dung_) - 60 * S(PI * kep((ta - 2.4) / 0.55)) - xoc * (1 - dung_)); p.dat = 0
      if (ta > 2.4 && ta < 2.95) chanChay(p, ta * 3.2, 1)
      if (ta < 2.0) { p.gx = -0.2; p.q += 0.08 }
      else if (ta < 2.4) { p.gx = 1; p.mat = 'tron'; p.q += 0.08 - 0.12 * xung(ta, 2.15, 2.45) }
      else if (ta < 4.6) { p.gx = 0.9; p.rot += -6 * khoang(ta, 2.9, 4.4, 0.25); p.mat = ta > 3.6 ? 'vui' : null }
      else { p.mat = 'vui'; const xoa = khoang(ta, 4.85, 6.6, 0.2); p.q += 0.06 * xoa + 0.02 * S(ta * 11) * xoa; p.gx = 0.5 }
      if (ta > 2.9) { anTay(p, 'T'); if (ta < 4.6) anTay(p, 'P') }
      const b = the.ba, mb = vai.ba.m, ngoi = muot((ta - 3.6) / 0.55), lao = khoang(ta, 0.9, 1.95, 0.2), di = (ta > 0.6 && ta < 1.9) || (ta > 3.35 && ta < 4.15)
      toiCho(b, mb, bX(ta), tron(920, 862, ngoi) - (di ? 10 * Math.abs(S(ta * 9)) : 0) - xoc * 0.6); b.hien = ta > 0.6 ? 1 : 0.001; b.dat = 0
      b.rot += 9 * S(ta * 10) * lao; b.q += 0.05 * lao; chanChay(b, ta * 2.4, di ? 1 : 0); b.q += 0.14 * rung(ta, 4.15, 16, 5)
      if (ta < 3.0) { b.gx = -0.7; if (lao > 0.4) b.mat = 'xoay' }
      else if (ta < 4.6) { b.gx = -0.8; b.mat = 'vui' }
      else { b.gx = -0.9; b.gy = 0.2; b.mat = 'vui' }
      anTay(b, 'T')
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, Mb = x.vai.ba.m, tGay = tua(x), tM = [tua(x), tua(x)], gay = lop(x), tB = tua(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.ba, xoc = 4 * S(ta * 9)
        let s = nen('#f0d9a8') + hop(-20, -20, 1044, 110, 0, '#e0533f') + net('M-20 112H1044', '#a8322a', 10)
        // Cửa sổ xe có cảnh trôi.
        s += `<clipPath id="xe43"><path d="${hopTron(330, 160, 990, 520, 40)}"/></clipPath>`
        let c = hop(330, 160, 990, 520, 0, '#bfe6f5') + mien('M330 440Q450 370 560 430Q700 360 830 430Q920 390 990 420V520H330Z', '#8fc56a')
        for (let i = 0; i < 6; i++) { const X = 1100 - (((ta * 270 + i * 190) % 1140)); c += hop(X - 8, 380, X + 8, 450, 4, '#8a5a34') + cham(f(X), 370, 44, '#5f9448') }
        s += `<g clip-path="url(#xe43)">${c}</g>` + `<path d="${hopTron(330, 160, 990, 520, 40)}" fill="none" stroke="#8a5a34" stroke-width="22"/>` + net('M660 168V512', '#8a5a34', 14)
        s += hop(-20, 920, 1044, 1044, 0, '#8a7a6a') + net('M-20 920H1044M-20 980H1044', '#6f6052', 8)
        // Ghế to.
        s += hop(398, 470, 690, 780, 56, '#2f5784', VN) + hop(424, 498, 664, 752, 40, '#3f6c9e') + hop(368, 560, 412, 850, 20, '#23446a') + hop(676, 560, 720, 850, 20, '#23446a') + hop(386, 778, 702, 862, 30, '#3f6c9e', VN) + hop(430, 860, 458, 924, 4, '#6f7a82') + hop(630, 860, 658, 924, 4, '#6f7a82')
        // Tay vịn.
        s += net('M30 250H310M60 110V250M280 110V250', '#f2b632', 24)
        s += bong(N_X(ta), 920, 110 * muot((ta - 2.5) / 0.3), '#2a1c10', 0.3) + bong(bX(ta), 920, ta < 3.7 ? 120 : 0, '#2a1c10', 0.3)
        // Mũi tên cong đỏ chỉ vào ghế trống, nằm sau nhân vật.
        const mt = khoang(ta, 2.8, 4.0, 0.15)
        if (mt > 0) { const n = 16 * S(ta * 11); s += mo(mt, muiTen(`M300 ${f(400 + n)}Q440 ${f(290 + n)} 532 ${f(440 + n)}M478 ${f(410 + n)}L532 ${f(446 + n)}L556 ${f(386 + n)}`, M.son, 28)) }
        sau(mo(h, s))
        // Tua mời; tua bám tay vịn.
        const moi = muot((ta - 2.8) / 0.25) * (1 - muot((ta - 4.3) / 0.25))
        tM[0](Mm, p, 'P', [414, 700 + 10 * S(ta * 8)], moi, -10, -26)
        const vin = muot((ta - 4.8) / 0.4)
        tM[1](Mm, p, 'T', [74, 262], vin, -6, -30)
        // Gậy của bà.
        const [gx, gy] = Mb.raSan(b, [-42, -28]), chong = ta > 0.6 && ta < 4.0
        gay(mo(h, !chong ? '' : net(`M${f(gx - 6)} 918L${f(gx)} ${f(gy)}q4-30 34-18`, '#8a5a34', 18)))
        tGay(Mb, b, 'T', [gx + 4, gy + 4], ta > 0.6 && ta < 4.0 ? 1 : 0, -20, -22)
        const xoa = muot((ta - 4.75) / 0.35), [dx, dy] = Mm.raSan(p, [6, -108])
        tB(Mb, b, 'T', ta < 4.0 ? [gx + 4, gy + 4] : [dx + 30 * S(ta * 9), dy + 6 * C(ta * 18)], ta < 4.0 ? 0 : xoa * (1 - muot((ta - 6.8) / 0.3)), 16, -18)
        let o = ''
        for (let i = 0; i < 5; i++) { const u = (ta - 5.3 - i * 0.4) / 1.2; if (u > 0 && u < 1) o += tim(380 + 30 * S(u * 7 + i), 520 - 260 * u, Math.min(1, u * 4, (1 - u) * 3)) }
        o += toe(540, 866, (ta - 4.15) / 0.4, { n: 6, r: 90, d: 45, w: 10, mau: '#fffdf6', g0: 180, g1: 360 })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 使: một nhúm tiêu khiến voi hắt xì, hắt xì khiến nhà bay ================= */
  const U_VX = 466, U_VL = 4.4, U_Y = 912
  const loTieu = (x, y, g) => G(x, y, g, 1, hop(-34, -44, 34, 46, 18, '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + hop(-24, -12, 24, 34, 8, '#e3d6c0') + [[-12, 0], [8, -4], [-2, 16], [14, 20], [-14, 24]].map(([a, b]) => cham(a, b, 6, M.muc)).join('') + hop(-38, -68, 38, -42, 9, M.son, `stroke="${M.muc}" stroke-width="6"`) + cham(-12, -58, 4, '#fffdf6') + cham(8, -58, 4, '#fffdf6'))
  CANH.使 = {
    lon: 1, dat: U_Y, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 92, lon: 2.0, them: ['mieng 0 cuoi 1.8 o 3.0 ha 3.8 cuoito 5.4 cuoi 8.4'] }, lon_: { ai: 'conlon', x: 892, y: 868, lon: 2.15, rieng: 1 }, nha: { ai: 'nhatranh', x: 910, lon: 2.1 }, voi: { ai: 'convoi', x: U_VX, lon: U_VL } },
    dien: [],
    sua(the, ta, vai) {
      const v = the.voi, m = vai.voi.m
      quayDuoc(m)
      const nin_ = khoang(ta, 1.75, 2.98, 0.2), hat = xung(ta, 2.98, 3.5), quay = kep((ta - 2.55) / 0.3)
      v.lat = quay > 0.5 ? 1 : 0; v.hep = 1 - 0.55 * S(quay * PI)
      v.dat = 0
      if (ta > 0.6 && ta < 1.7) { v.gx = -0.8; v.gy = 0.7 }
      if (nin_ > 0.4) { v.mat = 'chat'; v.q += -0.07 * nin_; v.rot += (v.lat ? 1 : -1) * 4 * nin_; v.dx += 1.6 * S(ta * 47) * nin_ }
      if (ta >= 2.98 && ta < 3.6) { v.mat = 'chat'; v.q += 0.16 * hat; v.dx += (-10) * hat; v.rot += 9 * hat }
      else if (ta >= 3.6 && ta < 5.2) { v.gx = v.lat ? -0.8 : 0.8 }
      else if (ta >= 5.2) v.mat = 'vui'
      v.q += 0.1 * rung(ta, 3.45, 16, 5)
      const n = the.nha; if (ta > 3.22) n.hien = 0.001; else { n.q += 0.04 * S(ta * 40) * khoang(ta, 3.05, 3.22, 0.05); n.rot += 8 * khoang(ta, 3.04, 3.3, 0.1) }
      n.dat = ta > 3.22 ? 0 : 1
      const l = the.lon_; l.hien = ta > 3.2 ? 1 : 0.001; l.dat = 0; l.q += 0.14 * rung(ta, 3.3, 17, 5); if (ta > 3.3 && ta < 4.4) { l.mat = 'hoang' } else if (ta >= 4.4) { l.gx = -1; l.mat = ta > 6 ? 'vui' : null }
      const p = the.muc
      anTay(p, 'P')
      if (ta < 1.6) { p.gx = 1; p.gy = 0.2; p.mat = 'vui'; p.rot += 5 * S(ta * 16) * khoang(ta, 0.6, 1.4, 0.1) }
      else if (ta < 4.6) { p.gx = 1; p.gy = -0.3; p.mat = ta > 3 && ta < 4 ? 'hoang' : null }
      else { p.gx = 0; p.gy = 0; p.mat = 'vui'; p.rot += -5 * muot((ta - 4.6) / 0.3) }
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, Mv = x.vai.voi.m, sauLo = lop(x, x.sau), ve = lop(x), T = tua(x), lo = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#cfe9f3') + may(200, 120, 1.2) + may(820, 160, 1) + cham(512, 96, 54, '#ffd23c') + mien('M-20 912V780Q200 700 420 790Q700 690 1044 780V912Z', '#b7dc9a') + hop(-20, 908, 1044, 1044, 0, '#c8a875') + net('M-20 910H1044', '#9c7c4c', 10)
        s += bong(92, U_Y, 70 * muot(ta / 0.5), '#5a3a1c', 0.25) + bong(U_VX, U_Y, 250 * muot(ta / 0.5), '#5a3a1c', 0.22) + (ta > 3.22 ? bong(910, U_Y + 18, 130, '#5a3a1c', 0.22) : '')
        // Hai mũi tên đỏ nối ba thứ, nằm sau nhân vật.
        const m1 = nay((ta - 1.6) / 0.35), m2 = nay((ta - 3.0) / 0.35), dap = 1 + 0.1 * xung(ta, 4.6, 5.0) + 0.1 * xung(ta, 5.6, 6.0)
        if (m1 > 0.01) s += G(196, 500, 0, m1 * dap, muiTen('M-112 118Q-60-96 100-30M46-70L104-28L40 4', M.son, 30))
        if (m2 > 0.01) s += G(786, 440, 0, m2 * dap, muiTen('M-104-24Q56-92 116 126M62 90L118 132L142 62', M.son, 30))
        sau(mo(h, s))
        sauLo(mo(h, ta > 4.6 ? loTieu(tron(150, 46, muot((ta - 4.6) / 0.35)), 792, -24) : ''))
        let o = ''
        // Chậu tắm che nửa dưới con lợn.
        if (ta > 3.2) o += `<g transform="translate(-22 0)">` + mien('M796 838H1036Q1032 922 978 924H854Q800 922 796 838Z', '#fffdf6', `stroke="#6f8ea6" stroke-width="10"`) + net('M786 838H1046', '#6f8ea6', 20) + net('M846 926l-10 22M986 926l10 22', '#c8993f', 16) + [[810, 822, 26], [848, 810, 34], [890, 828, 22], [975, 812, 32], [1016, 826, 24]].map(([a, b, r], i) => cham(a, f(b + 5 * S(ta * 5 + i)), r, '#fffdf6', `stroke="#9ec5da" stroke-width="5"`)).join('') + [0, 1, 2].map((i) => { const u = (ta * 0.8 + i / 3) % 1; return cham(f(860 + i * 55 + 12 * S(u * 7)), f(770 - 150 * u), f(14 * (1 - u * 0.5)), 'none', `stroke="#5a8fb8" stroke-width="5" opacity="${r2(1 - u)}"`) }).join('') + '</g>'
        // Nhà rơm bay tung.
        const u = (ta - 3.22) / 1.1
        if (u > 0 && u < 1) {
          const roi = (dx, dy, g, ve_) => G(910 + dx * u, 800 + dy * u + 520 * u * u, g * u, 1, ve_)
          o += roi(190, -940, 420, mien('M-130 0L0-120L130 0Z', '#e2b64a', `stroke="#a8761c" stroke-width="7" stroke-linejoin="round"`) + net('M-60-20L0-80L60-20', '#a8761c', 7)) + roi(40, -760, -300, hop(-80, -60, -4, 50, 6, '#efd9ab', `stroke="#a8884c" stroke-width="6"`)) + roi(220, -620, 260, hop(4, -60, 80, 50, 6, '#efd9ab', `stroke="#a8884c" stroke-width="6"`)) + roi(-60, -860, -500, hop(-34, -50, 34, 40, 4, '#7d4f28'))
          for (let i = 0; i < 12; i++) o += roi(-160 + ((i * 97) % 340), -500 - ((i * 143) % 500), 600 + i * 60, net('M-26 0H26', '#d9a52c', 9))
        }
        // Gió hắt xì.
        const gio = khoang(ta, 2.98, 3.6, 0.08), [tx, ty] = Mv.raSan(the.voi, [-70, -12])
        if (gio > 0) o += mo(gio, [-110, -55, 0, 40].map((d, i) => `<path d="M${f(tx)} ${f(ty)}Q${f(tx + 90)} ${f(ty + d * 1.6 - 40)} ${f(tx + 240)} ${f(ty + d * 2.1 - 40)}" fill="none" stroke="#5a8fb8" stroke-width="16" stroke-linecap="round" stroke-dasharray="90 44" stroke-dashoffset="${f(-ta * 900 + i * 37)}"/>`).join(''))
        o += toe(tx, ty, (ta - 2.98) / 0.45, { n: 9, r: 40, d: 90, w: 14, mau: '#5a8fb8' })
        // Voi ứa nước mắt.
        if (ta > 2.0 && ta < 3.0) for (const b of [-1, 1]) { const [ex, ey] = Mv.raSan(the.voi, [-38 + b * 12.5, -68]), v = ((ta - 2.0) * 1.7 + (b + 1) * 0.2) % 1; o += giot(ex + (the.voi.lat ? -b : b) * 22 * v, ey + 14 + 80 * v, 1.6 * (1 - v * 0.4)) }
        // Hạt tiêu bay từ lọ vào vòi.
        const [vx, vy] = Mv.raSan(the.voi, [-70, -10])
        for (let i = 0; i < 16; i++) { const v = (ta - 0.65 - i * 0.045) / 0.45; if (v > 0 && v < 1) o += cham(f(tron(178, vx, v)), f(tron(786, vy, v) - 150 * S(PI * v) + ((i * 29) % 40) - 20), 9, M.muc, `stroke="#fffdf6" stroke-width="3"`) }
        ve(mo(h, o))
        const cam = ta < 4.6, lac = 22 * khoang(ta, 0.6, 1.4, 0.1) * S(ta * 26), J = [tron(92, 160, muot((ta - 0.2) / 0.35)), tron(880, 786 + lac * 0.6, muot((ta - 0.2) / 0.35))]
        T(Mm, p, 'P', [J[0] - 16, J[1] + 42], cam ? muot((ta - 0.2) / 0.3) : 0, -6, -24)
        lo(mo(h, cam && ta > 0.25 ? loTieu(J[0], J[1], 40 * khoang(ta, 0.55, 1.5, 0.2) + lac) : ''))
      }
    },
  }
  const may = (x, y, k) => G(x, y, 0, k, hop(-76, -12, 76, 30, 20, '#fffdf6') + cham(-30, -12, 38, '#fffdf6') + cham(22, -26, 50, '#fffdf6') + cham(60, -2, 28, '#fffdf6'))

  /* ================= 令: tướng chỉ đâu, cả hàng quay đó ================= */
  NHAN_VAT.linh43 = { ...NHAN_VAT.linh, ten: 'Mực lính (tay không)', tuThe: {}, mon: (k) => NHAN_VAT.linh.mon(k).filter((q) => q.lop !== 'cam') }
  const L43 = [104, 238, 372, 506, 640]
  const lHuong = (t, i) => {
    // 0: nhìn ra người xem; -1 trái, 1 phải, 2 nhảy.
    if (t < 1.55) return 0
    if (t < 2.95) return -1
    if (t < 4.15) return 1
    if (t < 5.35) return 0
    if (t < 6.15) return i === 2 ? 1 : -1
    return -1
  }
  const L_DOI = [1.55, 2.95, 4.15, 5.35, 6.15]
  CANH.令 = {
    lon: 1, dat: 906, D: 8,
    vai: Object.assign(Object.fromEntries(L43.map((X, i) => ['abcde'[i], { ai: 'linh43', x: X, y: 930, lon: 2.25 }])), { tuong: { ai: 'linh43', x: 872, y: 700, lon: 2.9, them: ['mieng 0 bi 1.35 ha 1.8 bi 2.75 ha 3.2 bi 3.95 ha 4.4 bi 5.1 ha 5.5 o 6.3 cuoi 8'] } }),
    dien: [],
    sua(the, ta, vai) {
      'abcde'.split('').forEach((k, i) => {
        const p = the[k], m = vai[k].m, d = lHuong(ta, i)
        quayDuoc(m)
        if (d) { p.lat = d < 0 ? 1 : 0; p.hep = 0.74; p.gx = 2.1; p.rot += d * 9; p.gy = 0 } else { p.gx = 0; p.gy = 0 }
        for (const t of L_DOI) p.q += (i === 2 || t !== 6.15 ? 0.14 : 0) * rung(ta, t, 22, 8)
        p.q += 0.05 * xung(ta, 0.55, 0.9)
        const nhay = xung(ta, 4.15, 4.75); p.dy -= 62 * nhay / m.s * 2.2; if (nhay > 0.2) { p.gy = -0.6; chanChay(p, i * 0.2, 0.6) }
        if (i === 2 && ta > 5.7 && ta < 6.15) { p.mat = 'tron' }
        if (i === 2 && ta >= 6.15 && ta < 6.9) p.mat = 'hoang'
        if (ta > 7.0) p.mat = null
      })
      const g = the.tuong
      quayDuoc(vai.tuong.m)
      if (ta > 1.35 && ta < 2.75) { g.gx = -1.2; g.rot += -5 }
      else if (ta >= 2.75 && ta < 3.95) { g.gx = 1.2; g.rot += 5 }
      else if (ta >= 3.95 && ta < 5.1) { g.gy = -1; g.q -= 0.06 }
      else if (ta >= 5.1 && ta < 5.6) { g.gx = -1.2; g.rot += -5 }
      else if (ta >= 5.6 && ta < 6.5) { g.gx = -1.4; g.mat = 'cham'; g.nham = 0.45; g.q += 0.07; g.rot += -8 }
      else if (ta > 6.8) g.mat = 'vui'
      for (const t of [1.4, 2.8, 4.0, 5.15]) g.q += 0.09 * rung(ta, t, 20, 8)
      if (ta > 1.3 && ta < 2.75) anTay(g, 'T'); if ((ta > 2.75 && ta < 4.8) || (ta > 6.6)) anTay(g, 'P'); if (ta >= 5.1 && ta < 6.6) anTay(g, 'T')
    },
    dung(x) {
      const sau = lop(x, x.sau), Mt = x.vai.tuong.m, T = [tua(x), tua(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), g = the.tuong
        let s = nen('#cfe9f3') + cham(150, 120, 58, '#ffd23c')
        // Tường thành phía sau.
        s += hop(-20, 330, 1044, 690, 0, '#cdbb98') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => hop(i * 122 - 14, 270, i * 122 + 62, 336, 4, '#cdbb98')).join('') + net('M-20 420H1044M-20 540H1044M120 332V418M380 332V418M640 332V418M250 422V538M510 422V538M900 332V418M120 542V660M380 542V660', '#b5a17c', 8)
        for (const [X, i] of [[200, 0], [470, 1]]) { const w = 14 * S(ta * 5 + i * 2); s += net(`M${X} 270V90`, '#7d4f28', 12) + mien(`M${X + 4} 96Q${X + 60} ${f(84 + w)} ${X + 120} ${f(106 - w * 0.4)}V${f(176 - w * 0.4)}Q${X + 60} ${f(156 + w)} ${X + 4} 170Z`, M.son) }
        s += hop(-20, 690, 1044, 1044, 0, '#c8a875') + net('M-20 690H1044', '#9c7c4c', 8)
        // Bục tướng.
        s += hop(762, 700, 984, 934, 10, '#8a5a34', VN) + hop(744, 688, 1002, 722, 8, '#a8703c', VN) + net('M798 752V914M872 752V914M946 752V914', '#7d4f28', 8)
        // Áo choàng đỏ sau lưng tướng.
        const [vx, vy] = Mt.raSan(g, [0, -54]), w = 12 * S(ta * 4), k = Mt.s
        s += mien(`M${f(vx - 30 * k)} ${f(vy)}Q${f(vx - 56 * k)} ${f(vy + 30 * k)} ${f(vx - 50 * k + w)} ${f(712)}Q${f(vx)} 690 ${f(vx + 50 * k + w)} 712Q${f(vx + 56 * k)} ${f(vy + 30 * k)} ${f(vx + 30 * k)} ${f(vy)}Z`, '#b8271c', `stroke="#fffdf6" stroke-width="6"`)
        for (const X of L43) s += bong(X, 930, 70 * muot(ta / 0.5), '#5a3a1c', 0.3)
        sau(mo(h, s))
        // Tua chỉ huy.
        const trai = Math.max(khoang(ta, 1.35, 2.7, 0.1), khoang(ta, 5.1, 6.55, 0.1)), phai = khoang(ta, 2.75, 3.9, 0.1), len_ = khoang(ta, 3.95, 4.8, 0.1)
        const [sx, sy] = [Mt.x, Mt.y]
        T[0](Mt, g, 'T', [sx - 232, sy - 180], trai, 8, -28)
        if (phai > 0.02) T[1](Mt, g, 'P', [sx + 122, sy - 190], phai, 8, -28); else T[1](Mt, g, 'P', [sx + 104, sy - 390], len_, -26, -28)
        let o = ''
        // Ngù đỏ trên mũ tướng.
        const [mx, my] = Mt.raSan(g, [0, -130])
        o += G(mx, my, 6 * S(ta * 6) + g.rot, 1, cham(0, -6, 13, '#f2b632', `stroke="#fffdf6" stroke-width="5"`) + mien('M-6-14Q-40-40-22-78Q-8-52 6-86Q14-52 34-66Q34-30 6-14Z', '#e0362a', `stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"`))
        // Bụi chân mỗi lần quay.
        for (const t of [1.55, 2.95, 4.75, 5.35]) { const u = (ta - t) / 0.45; if (u > 0 && u < 1) for (const X of L43) for (const b of [-1, 1]) o += cham(f(X + b * (36 + 40 * u)), f(930 - 14 * u), f(19 * (1 - u)), '#fffdf6', `stroke="#b9a070" stroke-width="4"`) }
        // Lườm con quay nhầm.
        const lom = khoang(ta, 5.55, 6.25, 0.1)
        if (lom > 0) { const [ex, ey] = choMat(Mt, g, -1), [bx, by] = choMat(Mt, g, 1), r = 13 * Mt.s; o += mo(lom, vach(`M${f(ex - r)} ${f(ey - r * 1.5)}L${f(ex + r * 0.8)} ${f(ey - r * 0.7)}M${f(bx + r)} ${f(by - r * 1.5)}L${f(bx - r * 0.8)} ${f(by - r * 0.7)}`, '#fffdf6', 9) + `<path d="M${f(ex - 26)} ${f(ey + 20)}L420 ${f(930 - 300)}" fill="none" stroke="${M.son}" stroke-width="13" stroke-linecap="round" stroke-dasharray="4 30"/>`) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 能: thanh kiếm cắm trong đá, con bé nhất nhấc nhẹ là ra ================= */
  const kVe = () => mien('M-38-330V-52L0 0L38-52V-330Z', '#dbe6e9', `stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"`) + mien('M0-330V0L38-52V-330Z', '#a9bac0') + net('M0-310V-70', '#f4fafb', 8)
    + hop(-26, -470, 26, -380, 10, '#8a2a20', `stroke="#fffdf6" stroke-width="6"`) + net('M-24-448l48 14M-24-424l48 14M-24-400l48 14', '#f2b632', 6) + cham(0, -488, 27, '#f2b632', `stroke="#fffdf6" stroke-width="6"`) + cham(0, -488, 10, M.son)
    + hop(-108, -390, 108, -322, 30, '#f2b632', `stroke="#fffdf6" stroke-width="7"`) + cham(-106, -356, 19, '#d99a1e') + cham(106, -356, 19, '#d99a1e')
  NHAN_VAT.kiem43 = vat('Thanh kiếm cắm đá', 90, 510, goc([[-38, -330, 2], [-100, -330, 12], [-100, -390, 12], [-26, -390, 2], [-26, -500, 10], [26, -500, 10], [26, -390, 2], [100, -390, 12], [100, -330, 12], [38, -330, 2], [38, -52, 2], [0, 0, 1], [-38, -52, 2]]), { x: 30, y: -356, to: 0 }, () => [{ lop: 'than', thu: 0, goc: [0, -250], ve: kVe(),
    song: (g, t) => {
      const e = g.lastChild?.tagName === 'g' ? g.lastChild : el(g, 'g'), nguoc = t > 4.55
      const kieu = t > 4.0 && t < 4.6 ? 'tron' : t > 4.6 ? 'vui' : (t > 0.9 && t < 1.45) || (t > 2.3 && t < 2.8) ? 'nham' : chop(t)
      const o = mat2(0, -356, 36, 21, { gx: t < 1.8 ? -0.8 : t < 3.2 ? 0.8 : t < 4 ? -0.8 : 0, gy: 0.3, kieu })
      sua1(e, nguoc ? `<g transform="rotate(180 0 -356)">${o}</g>` : o)
    } }], { mau: { mau: '#dbe6e9' } })
  const DA = 'M322 940Q306 832 372 792Q384 716 466 726Q512 690 566 728Q650 712 662 792Q720 824 704 940Z'
  NHAN_VAT.da43 = vat('Tảng đá cắm kiếm', 400, 236, goc([[-190, 0, 8], [-196, -92, 50], [-134, -160, 50], [-46, -228, 50], [56, -224, 50], [148, -168, 50], [196, -96, 50], [192, 0, 8]]), { x: 20, y: -100, to: 0 }, () => [{ lop: 'than', thu: 0, goc: [0, -100], ve: `<g transform="translate(-512 -940)">${mien(DA, '#98928a', `stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"`) + net('M372 792Q420 830 410 900M662 792Q610 840 632 904M466 726L492 760', '#7d776f', 9)}</g>` }], { mau: { mau: '#98928a' } })
  const kX = 512, kY = 828
  CANH.能 = {
    lon: 1, dat: 940, D: 8.4,
    vai: { kiem: { ai: 'kiem43', x: kX, y: kY, lon: 1 }, da: { ai: 'da43', x: 512, y: 940, lon: 1 }, cam: { ai: 'muctinh', x: 262, y: 940, lon: 2.75, them: ['aomau cam', 'mieng 0 cuoi 0.6 bi 1.45 o 2.2 cuoi 4.1 ha 8.4'] }, lam: { ai: 'muctinh', x: 914, y: 866, lon: 2.75, them: ['aomau lam', 'mieng 0 cuoi 2.2 bi 2.9 khoc 3.4 cuoi 4.1 ha 8.4'] }, be: { ai: 'muctinh', x: 74, y: 1012, lon: 1.95, them: ['mieng 0 cuoi 3.9 cuoito 8.4'] } },
    dien: [],
    sua(the, ta, vai) {
      const k = the.kiem, mk = vai.kiem.m
      k.dat = 0
      const keo1 = khoang(ta, 0.75, 1.45, 0.15), keo2 = khoang(ta, 2.15, 2.85, 0.15)
      k.rot += 1.6 * S(ta * 34) * (keo1 + keo2)
      const ra = muot((ta - 4.0) / 0.45), gio = muot((ta - 4.55) / 0.5)
      toiCho(k, mk, tron(kX, 368, gio), tron(kY - 185 * ra, 716, gio)); if (gio > 0) k.xoay = 180 * gio
      // Con áo cam: kéo, đỏ mặt, trượt ngã, lùi ra.
      const c = the.cam, mc = vai.cam.m
      c.dat = 0
      {
        const truot = muot((ta - 1.45) / 0.2), dung_ = muot((ta - 1.9) / 0.35)
        toiCho(c, mc, tron(tron(262, 206, truot), 92, dung_), tron(940, 764, dung_)); c.hien = 1 - 0.2 * dung_
        c.rot += -12 * keo1 + 3 * S(ta * 30) * keo1 - 68 * truot * (1 - dung_)
        if (keo1 > 0.3) { c.mat = 'chat'; c.q += 0.05 * keo1 } else if (ta >= 1.45 && ta < 2.1) c.mat = 'xoay'
        if (ta > 0.5 && ta < 1.5) anTay(c, 'P')
        if (ta > 2.2) { c.gx = 1; c.gy = -0.2; if (ta > 4.1) c.mat = 'hoang' }
      }
      const l = the.lam, ml = vai.lam.m
      l.dat = 0
      {
        const vao = muot((ta - 1.6) / 0.4), ra_ = muot((ta - 3.0) / 0.35)
        toiCho(l, ml, tron(tron(914, 806, vao), 920, ra_), tron(tron(866, 940, vao), 846, ra_)); l.hien = 0.82 + 0.18 * vao * (1 - ra_)
        chanChay(l, ta * 3, (ta > 1.6 && ta < 2.0) || (ta > 3.0 && ta < 3.35) ? 1 : 0)
        l.rot += 12 * keo2 + 3 * S(ta * 30) * keo2
        if (ta < 2.0) { l.gx = -1 } else if (keo2 > 0.3) { l.mat = 'chat'; l.q += 0.05 * keo2 } else if (ta < 3.4) { l.gy = 0.8 } else { l.gx = -1; l.gy = -0.3; if (ta > 4.1) l.mat = 'hoang' }
        if (ta > 2.0 && ta < 2.9) anTay(l, 'T')
      }
      const b = the.be, mb = vai.be.m
      b.dat = 0
      {
        const vao = muot((ta - 3.35) / 0.45), toiK = muot((ta - 4.5) / 0.4)
        toiCho(b, mb, tron(74, 262, vao), tron(1010, 940, vao))
        chanChay(b, ta * 3, ta > 3.35 && ta < 3.8 ? 1 : 0)
        if (ta < 3.35) { b.gx = 1; b.gy = -0.4 }
        else if (ta < 4.0) { b.gx = 1; b.gy = -0.6; b.mat = 'vui' }
        else if (ta < 4.8) { b.gx = 0.6; b.gy = -1 }
        else { b.mat = 'vui'; b.q += -0.05 * xung(ta, 5.0, 5.5) + 0.02 * S(ta * 7) }
        if (ta > 3.8) anTay(b, 'P')
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), Mc = x.vai.cam.m, Ml = x.vai.lam.m, Mb = x.vai.be.m, Mk = x.vai.kiem.m, daL = lop(x), tC = tua(x), tL = tua(x), tB = tua(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), b = the.be, sang = muot((ta - 4.0) / 0.25)
        let s = nen('#d6e8ee') + mien('M-20 800Q180 660 380 780Q640 650 1044 790V1044H-20Z', '#a9d588') + hop(-20, 930, 1044, 1044, 0, '#8fc56a') + net('M-20 930H1044', '#6da64c', 8)
        const [gx, gy] = Mk.raSan(the.kiem, [0, -250])
        if (sang > 0) s += mo(sang, cham(f(gx), f(gy), f(300 * nay((ta - 4.0) / 0.4)), '#ffe679'))
        s += bong(512, 940, 210 * muot(ta / 0.5), '#1c2a10', 0.25)
        sau(mo(h, s))
        // Khe kiếm cắm trên đỉnh đá.
        daL(mo(h, net('M470 738L512 750L556 736', M.muc, ta > 4.3 ? 16 : 8)))
        // Tua kéo chuôi.
        const chuoi = (dy) => Mk.raSan(the.kiem, [0, -425 + dy])
        tC(Mc, the.cam, 'P', chuoi(8), muot((ta - 0.5) / 0.3) * (1 - muot((ta - 1.45) / 0.12)), -30, -24)
        tL(Ml, the.lam, 'T', chuoi(-8), muot((ta - 2.0) / 0.25) * (1 - muot((ta - 2.9) / 0.15)), -30, -24)
        tB(Mb, b, 'P', chuoi(0), muot((ta - 3.8) / 0.2), tron(-30, 10, muot((ta - 4.4) / 0.4)), -26)
        let o = ''
        // Mặt đỏ vì gắng sức.
        for (const [p, m, a] of [[the.cam, Mc, khoang(ta, 0.8, 1.45, 0.2)], [the.lam, Ml, khoang(ta, 2.2, 2.85, 0.2)]]) if (a > 0.05) { for (const s_ of [-1, 1]) { const [mx, my] = m.raSan(p, [s_ * 20 + p.gx * 5, -43]); o += `<ellipse cx="${f(mx)}" cy="${f(my)}" rx="24" ry="16" fill="#ff4a3a" opacity="${r2(0.9 * a)}"/>` } const [hx, hy] = m.raSan(p, [0, -112]); for (let i = 0; i < 3; i++) { const u = (ta * 2.6 + i / 3) % 1; o += mo(a * (1 - u), giot(hx + (i - 1) * (40 + 40 * u), hy - 10 - 20 * u, 1)) } }
        // Dấu X nhỏ khi kéo không được.
        for (const [a, X, Y] of [[1.55, 318, 250], [2.95, 712, 250]]) { const k = nay((ta - a) / 0.25) * (1 - muot((ta - a - 0.65) / 0.2)); if (k > 0.01) o += G(X, Y, 0, k, net('M-48-48L48 48M48-48L-48 48', '#fffdf6', 46) + net('M-48-48L48 48M48-48L-48 48', M.son, 30)) }
        const tich = nay((ta - 4.15) / 0.35)
        if (tich > 0.01) o += tichXanh(824, 230, tich * (1 + 0.1 * xung(ta, 5.4, 5.8) + 0.1 * xung(ta, 6.6, 7.0)))
        o += toe(512, 730, (ta - 4.02) / 0.5, { n: 10, r: 80, d: 100, w: 16, mau: '#f2a81a' })
        for (let i = 0; i < 9; i++) { const u = (ta - 4.3 - i * 0.28) / 0.8; if (u > 0 && u < 1) o += ngoiSao(gx + ((i * 173) % 440) - 220, gy + ((i * 111) % 400) - 200, 38 * S(u * PI), '#f2a81a') }
        ve(mo(h, o))
      }
    },
  }
}
