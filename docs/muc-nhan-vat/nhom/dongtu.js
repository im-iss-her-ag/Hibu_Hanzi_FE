/* ĐỘNG TỪ: đồ dùng chung từ nhóm 28 trở đi. Gọi:  const { toe, duongDut, muiTenTheo, bongThoai, nhayNguoi, nhayTay, tayTo, vetGio, so, buoc } = DO_CANH.dt
   Trừ nhayNguoi, nhayTay (gọi một lần trong dung) và buoc (gọi trong sua), hàm nào cũng trả về chuỗi SVG, tính từ giờ nên kéo tới kéo lui đều được. Toạ độ là của sân 1024. */
{
  const { goc } = DO_CANH, { E, len, datChan } = DO_CANH.tien, KE = '#7a6648'
  /** Độ dài và điểm trên một đường SVG, nhớ lại cho lần sau. */
  const nho = new Map(), do1 = (d) => { let q = nho.get(d); if (!q) { if (nho.size > 300) nho.clear(); const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); const L = p.getTotalLength(); q = { L, tai: (l) => { const a = p.getPointAtLength(kep(l, 0, L)); return [a.x, a.y] } }; nho.set(d, q) } return q }

  /** Tia toé ở chỗ chạm (x, y), u chạy 0…1 trong khoảng 0,3 giây. Chạm nhẹ: r 24, d 30, n 5. Đánh mạnh: r 60, d 100, n 10. g0, g1: chỉ toé trong cung ấy (độ, 0 là sang phải, 90 là xuống). */
  const toe = (x, y, u, { n = 8, r = 44, d = 64, w = 13, mau = MAU_SAC.trang, g0 = 0, g1 = 360 } = {}) => {
    if (u <= 0 || u >= 1) return ''; const kin = g1 - g0 >= 360, q = 1 - (1 - u) ** 2.4; let s = ''
    for (let i = 0; i < n; i++) { const a = ((g0 + ((g1 - g0) * i) / (kin ? n : Math.max(1, n - 1))) * PI) / 180, l = d * (i % 2 ? 0.7 : 1), b = r + l * q, c = r + l * q * q * 0.9; s += `M${f(x + C(a) * c)} ${f(y + S(a) * c)}L${f(x + C(a) * b)} ${f(y + S(a) * b)}` }
    return vach(s, mau, f(w * (1 - u * 0.75)))
  }
  /** Đường nét đứt theo d (đường nhìn, dấu vết đã đi, chỗ cũ), hiện dần theo k 0…1. chay: giây, để nét trôi về phía cuối đường. */
  const duongDut = (d, k = 1, { mau = KE, w = 9, net = 24, ho = 22, chay = 0 } = {}) => {
    if (k <= 0.005) return ''; const L = do1(d).L * Math.min(1, k), b = net + ho, le = ((chay * 60) % b + b) % b, D = []; let l = le - b
    while (l < L) { const a = Math.max(0, l), c = Math.min(L, l + net); if (c > a) D.push([a, c]); l += b }
    let o = [], cu = 0; for (const [a, c] of D) { o.push(f(a - cu), f(c - a)); cu = c } return `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="0 ${o.join(' ')} 99999"/>`
  }
  /** Mũi tên đỏ chạy theo một đường cong d (quay về, xoay vòng, đổi chỗ), dài ra theo k 0…1. s: cỡ, 1 thì dày bằng DO_CANH.muiTen. */
  const muiTenTheo = (d, k = 1, { mau = MAU_SAC.son, s = 0.8 } = {}) => {
    if (k <= 0.02) return ''; const q = do1(d), L = q.L * Math.min(1, k), h = 66 * s, l = Math.max(1, L - h * 0.8), [x, y] = q.tai(L), [a, b] = q.tai(Math.max(0, L - h * 0.9)), g = (Math.atan2(y - b, x - a) * 180) / PI, z = Math.min(1, L / h)
    const than = (m, w) => `<path d="${d}" fill="none" stroke="${m}" stroke-width="${f(w)}" stroke-linecap="round" stroke-dasharray="${f(l)} 99999"/>`, dau = (them) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(s * z * 100) / 100})">${mien(goc([[0, 0, 10], [-69, -52, 9], [-66, 52, 9]]), mau, them)}</g>`
    return than(GIAY, 38 * s + 16) + dau(`stroke="${GIAY}" stroke-width="${f(18 / s)}" stroke-linejoin="round"`) + than(mau, 38 * s) + dau('')
  }
  /** Bong bóng thoại tâm (x, y), đuôi chỉ về miệng (mx, my). k: phồng ra 0…1. trong: SVG vẽ quanh (0, 0). kieu: 'noi' (bo tròn), 'gao' (gai nhọn, giận hoặc quát), 'tham' (viền đứt, nói thầm). mau: nền. */
  const bongThoai = (x, y, mx, my, k, trong = '', { rong = 250, cao = 180, kieu = 'noi', mau = kieu === 'gao' ? MAU_SAC.son : MAU_SAC.trang, t = 0 } = {}) => {
    if (k <= 0.02) return ''; const a = rong / 2, b = cao / 2, g = Math.atan2(my - y, mx - x), xa = Math.hypot(mx - x, my - y), ra = Math.min(xa * 0.8, Math.hypot(a, b) + 90), z = nay(k)
    const mep = [C(g) * a * 0.62, S(g) * b * 0.62], v = 27, duoi = `M${f(mep[0] - S(g) * v)} ${f(mep[1] + C(g) * v)}L${f(C(g) * ra)} ${f(S(g) * ra)}L${f(mep[0] + S(g) * v)} ${f(mep[1] - C(g) * v)}Z`
    const than = kieu === 'gao' ? goc(Array.from({ length: 30 }, (_, i) => { const u = (i / 30) * 2 * PI, r = i % 2 ? 0.93 : 1.26 + 0.07 * S(i * 5 + Math.floor(t * 9)); return [C(u) * a * r, S(u) * b * r, 3] })) : outline([[-a, 0], [-a * 0.86, -b * 0.86], [0, -b], [a * 0.86, -b * 0.86], [a, 0], [a * 0.86, b * 0.86], [0, b], [-a * 0.86, b * 0.86]])
    const net = kieu === 'tham' ? `stroke="${KE}" stroke-width="7" stroke-dasharray="16 15" stroke-linecap="round" stroke-linejoin="round"` : ''
    return `<g transform="translate(${f(tron(mx, x, muot(k * 1.6)))} ${f(tron(my, y, muot(k * 1.6)) + 2.5 * S(t * 1.7))}) scale(${f(z * 100) / 100})">${mien(duoi, mau, net || `stroke="${mau}" stroke-width="10" stroke-linejoin="round"`)}${mien(than, mau, net)}${net ? mien(than, mau, 'transform="scale(.965 .955)"') : ''}${trong}</g>`
  }
  /** Con số hoặc chữ ngắn, tâm (x, y), cao khoảng co. */
  const so = (x, y, s, co = 90, mau = MAU_SAC.muc, them = '') => `<text x="${f(x)}" y="${f(y + co * 0.36)}" font-family="Be Vietnam Pro" font-weight="800" font-size="${f(co)}" text-anchor="middle" fill="${mau}" ${them}>${s}</text>`
  /** Vệt gió khi lao nhanh: n vệt trong vùng [x, x + w] × [y, y + h], trôi ngược hướng đi (huong 1: đang đi sang phải). k: đậm 0…1. */
  const vetGio = (x, y, w, h, t, k = 1, { huong = 1, n = 6, mau = MAU_SAC.trang, day = 9 } = {}) => {
    if (k <= 0.02) return ''; let s = ''
    for (let i = 0; i < n; i++) { const u = (t * 1.9 + i * 0.381) % 1, l = w * (0.24 + 0.2 * ((i * 7) % 5) / 4) * S(u * PI), X = huong > 0 ? x + w - u * w : x + u * w, Y = y + (h * (i + 0.5)) / n; if (l > 4) s += `M${f(X)} ${f(Y)}h${f(-huong * l)}` }
    return `<g opacity="${f(k * 100) / 100}">${vach(s, mau, day)}</g>`
  }
  /** Tay cận cảnh: một cái tua to đi từ mép khung P0 tới chỗ chạm P1. Tay mực là tua, không có ngón như tay người.
      hinh: 'thuon' (đầu tua thuôn: ấn, chạm, chỉ), 'xoe' (ba thuỳ tròn xoè: vỗ, đẩy, đỡ, chặn), 'quan' (đầu tua quấn quanh vật ở P1, bán kính r: cầm cán, cầm dây, cầm bút).
      cong: độ cong, dương là phồng sang trái hướng đi. day: [bề dày ở gốc, ở đầu]. Trả về { sau, truoc }: vật nằm giữa hai lớp ấy (chỉ 'quan' có lớp truoc). */
  const tayTo = ([x0, y0], [x1, y1], { hinh = 'thuon', cong = 0.18, day = [104, 62], r = 44, mau = MAU_SAC.muc, xoe = 1 } = {}) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, cx = (x0 + x1) / 2 + dy * cong * 1.6, cy = (y0 + y1) / 2 - dx * cong * 1.6, n = 26, T = [], P = [], vienG = `stroke="${GIAY}" stroke-width="16" stroke-linejoin="round"`
    const dinh = hinh === 'quan' ? r + day[1] * 0.42 : 0
    for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u, x = v * v * x0 + 2 * u * v * cx + u * u * x1, y = v * v * y0 + 2 * u * v * cy + u * u * y1, a = 2 * v * (cx - x0) + 2 * u * (x1 - cx), b = 2 * v * (cy - y0) + 2 * u * (y1 - cy), h = Math.hypot(a, b) || 1, w = tron(day[0], day[1], u) / 2 * (hinh === 'thuon' ? 1 - 0.22 * u ** 6 : 1); if (hinh === 'quan' && Math.hypot(x - x1, y - y1) < dinh * 0.9) break; T.push([x - (b / h) * w, y + (a / h) * w]); P.push([x + (b / h) * w, y - (a / h) * w]) }
    const A = T.at(-1), B = P.at(-1), tx = (A[0] + B[0]) / 2, ty = (A[1] + B[1]) / 2, w = Math.hypot(A[0] - B[0], A[1] - B[1]) / 2, g = Math.atan2(y1 - cy, x1 - cx), g1 = Math.atan2(B[1] - A[1], B[0] - A[0]), mu = Array.from({ length: 9 }, (_, i) => { const a = g1 + PI - ((i + 1) / 10) * PI; return [tx + C(a) * w, ty + S(a) * w] })
    const noi = (Q) => 'M' + Q.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z', ong = noi([...T, ...mu, ...P.reverse()]); let dau = '', truoc = ''
    if (hinh === 'xoe') dau = [-52, 0, 52].map((q) => { const a = g + (q * xoe * PI) / 180, l = day[1] * (q ? 0.86 : 1.02); return [x1 + C(a) * l, y1 + S(a) * l, day[1] * 0.45] }).map(([x, y, q]) => (m, v) => `<path d="M${f(x1)} ${f(y1)}L${f(x)} ${f(y)}" stroke="${m}" stroke-width="${f(q * 2 + v)}" stroke-linecap="round" fill="none"/>`)
    if (hinh === 'quan') { // vòng quấn: nửa sau nằm dưới vật, nửa trước nằm trên vật, chót tua thon lại
      const cung = (a, b, w0, w1) => { const N = 16, O = [], I = []; for (let i = 0; i <= N; i++) { const u = i / N, q = tron(a, b, u), h = tron(w0, w1, u) / 2, R = r + day[1] * 0.3 - u * 5; O.push([x1 + C(q) * (R + h), y1 + S(q) * (R + h)]); I.push([x1 + C(q) * (R - h), y1 + S(q) * (R - h)]) } const e = I.at(-1), o = O.at(-1), c = [(e[0] + o[0]) / 2, (e[1] + o[1]) / 2]; return mien(noi([...O, ...I.reverse()]), mau) + cham(f(c[0]), f(c[1]), f(w1 / 2), mau) }
      const q0 = Math.atan2(ty - y1, tx - x1), v = day[1] * 0.9; return { sau: mien(ong, mau, vienG) + cung(q0 - 0.35, q0 + PI * 0.75, v, v * 0.82) + mien(ong, mau), truoc: cung(q0 + 0.3, q0 - PI * 1.12, v, v * 0.42) }
    }
    return { sau: (dau ? dau.map((q) => q(GIAY, 16)).join('') : '') + mien(ong, mau, vienG) + mien(ong, mau) + (dau ? dau.map((q) => q(mau, 0)).join('') : ''), truoc }
  }

  /** Cả con mực nhấp nháy đỏ (nó là con làm động từ), áo quần giữ màu. Trong dung(): const nd = nhayNguoi(x, 'muc', 1.4, 5); mỗi khung hình nd(ta). */
  const nhayNguoi = (x, ten, a, b) => { const n = DO_CANH.nhuom(x, ten, MAU_SAC.son), s = nhapDo(a, b); return (ta) => n(s(ta)) }
  /** Chỉ một cánh tay nhấp nháy đỏ. t: 'T' hoặc 'P'. */
  const nhayTay = (x, ten, t, a, b) => { const da = x.vai[ten].m.tay[t].da, s = nhapDo(a, b), e = document.createElementNS(NS, 'use'); e.setAttribute('href', '#' + da.id); e.style.setProperty('--muc', MAU_SAC.son)
    return (ta) => { const k = s(ta); if (da.nextSibling !== e) da.after(e); e.style.display = k > 0.01 ? '' : 'none'; e.style.opacity = f(k * 100) / 100 } }

  /** Đi bộ theo mốc: buoc(vai, the, 'muc', ta, [[giây, X, Y?, cỡ?], …]). Chân bước khớp quãng đường, mặt hướng theo chiều đi, tới mốc thì chậm lại rồi dừng. cỡ: 1 là cỡ khai trong vai (đi ra xa thì nhỏ dần). o.dai: sải chân, o.nhanh: 1 là chạy (người đổ về trước, nảy cao). Trả về { X, Y, dang (đang đi 0…1), huong }. Hai mốc cùng X, Y là đứng chờ. */
  const buoc = (vai, the, ten, ta, K, { dai = 30, nhanh = 0, nhin = 1 } = {}) => {
    const m = vai[ten].m, p = the[ten], Q = K.map(([t, X, Y = K[0][2] ?? m.o.y, c = 1]) => ({ t, X, Y, c })); m.s0 ??= m.s; let i = 0; while (i < Q.length - 2 && ta >= Q[i + 1].t) i++
    const a = Q[i], b = Q[i + 1] ?? a, T = b.t - a.t || 1, w = kep((ta - a.t) / T), e = Math.min(0.22 / T, 0.4), v = w < e ? (w * w) / (2 * e) : w > 1 - e ? 1 - e - ((1 - w) ** 2) / (2 * e) : w - e / 2, u = v / (1 - e)
    const X = tron(a.X, b.X, u), Y = tron(a.Y, b.Y, u), c = tron(a.c, b.c, u), xa = Math.hypot(b.X - a.X, b.Y - a.Y), dang = xa < 2 ? 0 : kep(Math.min(w, 1 - w) * T / 0.16), h = Math.abs(b.X - a.X) < 12 ? 0 : Math.sign(b.X - a.X)
    m.s = m.s0 * c; datChan(vai, the, ten, X, Y, (h || 1) * xa * u, dang, dai); if (nhin && h) p.gx = tron(p.gx, h * 0.85, dang)
    if (nhanh && dang) { p.rot += h * 9 * nhanh * dang; p.dy -= 5 * nhanh * dang * Math.abs(S((xa * u / m.s / dai) * PI)) } return { X, Y, dang, huong: h }
  }
  DO_CANH.dt = { toe, duongDut, muiTenTheo, bongThoai, nhayNguoi, nhayTay, tayTo, vetGio, so, buoc, doDuong: do1 }
}
